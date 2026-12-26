/* =====================================================================
 * BimMundo — o GLOBO do BIM na tela inicial do NativBIM (pedido do RT da RA, 26/12/2026)
 * ---------------------------------------------------------------------
 * Pedido: "um mapa no globo, onde a gente vai rotacionar, e dentro dele os
 * países que estão em primeiro lugar, com uma setinha puxando as diretrizes;
 * e o cenário no Brasil, os estados e as cidades mais avançados".
 *
 * Motor PURO (projeção, ordem, cor pelo ano, giro pelo lado mais curto) e a
 * fiação fina que desenha no canvas. Os contornos vêm de js/bimmundogeo.js e
 * os fatos, com a fonte de cada um, de js/bimmundodados.js.
 *
 * ⚠ A ORDEM é pelo ANO do primeiro ato público, que qualquer um confere na
 *   fonte. Não existe "nota de BIM" de país nem de estado aqui, de propósito:
 *   ranking sem método publicado seria invenção nossa.
 * ⚠ O quadro só corre enquanto há o que andar e o globo está à vista. Parado,
 *   não gasta processador: esta tela fica aberta o dia inteiro.
 * ===================================================================== */
(function (global) {
  "use strict";

  var RAD = Math.PI / 180;
  /* do amarelo da marca (saiu na frente) ao azul (chegou agora) */
  var CORES = ["#ffd528", "#8fd45a", "#2fc08a", "#3f9bff"], SEM = "#4b6a8f";

  /* ==================================================== PURO */
  function vetor(lon, lat) { var c = Math.cos(lat * RAD); return [c * Math.cos(lon * RAD), c * Math.sin(lon * RAD), Math.sin(lat * RAD)]; }
  /* os três eixos da tela para quem olha o ponto (lon, lat) bem de frente: direita, cima, para o olho */
  function eixos(lon, lat) {
    var a = lon * RAD, b = lat * RAD, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    return [-sa, ca, 0, -sb * ca, -sb * sa, cb, cb * ca, cb * sa, sb];
  }
  /* devolve [x, y, z] com o globo de raio 1: y cresce para BAIXO, como a tela; z > 0 está do lado de cá */
  function projetar(E, v) { return [E[0] * v[0] + E[1] * v[1], -(E[3] * v[0] + E[4] * v[1] + E[5] * v[2]), E[6] * v[0] + E[7] * v[1] + E[8] * v[2]]; }
  /* o caminho inverso: do ponto da tela (raio 1) para lon/lat; null fora do globo */
  function desprojetar(E, x, y) {
    var q = x * x + y * y; if (q > 1) return null;
    var z = Math.sqrt(1 - q), v = [E[0] * x - E[3] * y + E[6] * z, E[1] * x - E[4] * y + E[7] * z, -E[5] * y + E[8] * z];
    return [Math.atan2(v[1], v[0]) / RAD, Math.asin(Math.max(-1, Math.min(1, v[2]))) / RAD];
  }
  /* gira pelo lado mais curto: de 170° para -170° são 20°, não 340° */
  function meioCaminho(de, para, k) { var d = ((para[0] - de[0]) % 360 + 540) % 360 - 180; return [de[0] + d * k, de[1] + (para[1] - de[1]) * k]; }
  function suave(k) { k = k < 0 ? 0 : (k > 1 ? 1 : k); return k * k * (3 - 2 * k); }
  function abrir(anel, m) {
    /* [lon0, lat0, dlon, dlat, …] → vetores, prontos para girar */
    var x = 0, y = 0, o = new Float32Array(anel.length / 2 * 3), i, v;
    for (i = 0; i < anel.length; i += 2) { x += anel[i]; y += anel[i + 1]; v = vetor(x / m, y / m); o[i / 2 * 3] = v[0]; o[i / 2 * 3 + 1] = v[1]; o[i / 2 * 3 + 2] = v[2]; }
    return o;
  }
  function dentro(anel, m, lon, lat) {
    var x = 0, y = 0, px, py, ax = null, ay, s = false, i, x0, y0;
    for (i = 0; i < anel.length; i += 2) {
      x += anel[i]; y += anel[i + 1]; px = x / m; py = y / m;
      if (ax === null) { x0 = px; y0 = py; } else if ((py > lat) !== (ay > lat) && lon < (ax - px) * (lat - py) / (ay - py) + px) s = !s;
      ax = px; ay = py;
    }
    if ((y0 > lat) !== (ay > lat) && lon < (ax - x0) * (lat - y0) / (ay - y0) + x0) s = !s;
    return s;
  }
  /* quem saiu na frente: pelo ano; no mesmo ano, pelo nome; sem exigência, no fim */
  function ordenar(l) { return l.slice().sort(function (a, b) { return (a.desde || 9999) - (b.desde || 9999) || String(a.nome).localeCompare(String(b.nome), "pt-BR"); }); }
  /* as quatro faixas de anos que cobrem a lista; `cortes` = o último ano das três primeiras */
  function faixa(ano, cortes) { var i; if (!ano) return -1; for (i = 0; i < cortes.length; i++) if (ano <= cortes[i]) return i; return cortes.length; }
  function cor(ano, cortes) { var f = faixa(ano, cortes); return f < 0 ? SEM : CORES[f]; }
  function legenda(cortes) {
    return cortes.map(function (c, i) { return i ? (cortes[i - 1] + 1 === c ? String(c) : (cortes[i - 1] + 1) + " a " + c) : "até " + c; }).concat(["desde " + (cortes[cortes.length - 1] + 1)]).map(function (t, i) { return { texto: t, cor: CORES[i] }; });
  }

  /* ==================================================== NA TELA */
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* monta o globo dentro de `host`. dados = js/bimmundodados.js; geo = js/bimmundogeo.js. Devolve { ir, modo, parar, estado } */
  function globo(host, dados, geo) {
    var MODOS = {
      mundo: { nome: "No mundo", lista: ordenar(dados.paises), cortes: dados.cortes.mundo, zoom: 1, de: [-20, 18], nota: dados.notas.mundo },
      estados: { nome: "Estados do Brasil", lista: ordenar(dados.estados), cortes: dados.cortes.estados, zoom: 3.05, de: [-53, -15], nota: dados.notas.estados },
      cidades: { nome: "Cidades do Brasil", lista: ordenar(dados.cidades), cortes: dados.cortes.cidades, zoom: 3.05, de: [-53, -15], nota: dados.notas.cidades }
    };
    var TERRA = geo.paises.map(function (p) { return { id: p.id, r: p.r.map(function (a) { return abrir(a, 10); }) }; });
    var UFS = geo.estados.map(function (e) { return { uf: e.uf, r: e.r.map(function (a) { return abrir(a, 100); }) }; });
    var GRADE = [], i, j, g;
    for (i = -180; i < 180; i += 30) { g = []; for (j = -80; j <= 80; j += 5) g.push(vetor(i, j)); GRADE.push(g); }
    for (j = -60; j <= 60; j += 30) { g = []; for (i = -180; i <= 180; i += 5) g.push(vetor(i, j)); GRADE.push(g); }

    host.innerHTML = "";
    var cv = el("canvas", "bm-tela"), esq = el("div", "bm-esq"), dir = el("div", "bm-ficha"), abas = el("div", "bm-abas"), lista = el("ol", "bm-lista"), leg = el("div", "bm-legenda"), zoom = el("div", "bm-zoom");
    cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Globo com os países e estados que já exigem BIM. A lista ao lado traz os mesmos lugares.");
    abas.setAttribute("role", "tablist"); abas.setAttribute("aria-label", "O que o globo mostra");
    Object.keys(MODOS).forEach(function (k) { if (!MODOS[k].lista.length) return; var b = el("button", "bm-aba", MODOS[k].nome); b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("data-bm-modo", k); abas.appendChild(b); });
    zoom.innerHTML = '<button type="button" data-bm-zoom="1" aria-label="Aproximar">+</button><button type="button" data-bm-zoom="-1" aria-label="Afastar">−</button>';
    dir.setAttribute("aria-live", "polite");
    esq.appendChild(abas); esq.appendChild(lista); esq.appendChild(leg);
    host.appendChild(cv); host.appendChild(esq); host.appendChild(dir); host.appendChild(zoom);

    var modo = "mundo", sel = -1, olho = [-60, 10], esc0 = 0.86, alvo = null, raf = 0, puxa = 0, puxaEm = 0, aVista = false, tour = true, tTour = 0, arr = null, sobre = -1, quieto = false;
    var velo = 0;                                     /* 0 = mundo, 1 = Brasil de perto (os estados aparecem aos poucos) */
    try { quieto = !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches); } catch (e0) {}
    function agora() { return (global.performance && global.performance.now) ? global.performance.now() : Date.now(); }
    function M() { return MODOS[modo]; }

    function medida() {
      var W = cv.clientWidth, H = cv.clientHeight, estreito = W < 900;
      return { W: W, H: H, estreito: estreito, cx: estreito ? W / 2 : W * 0.445, cy: estreito ? H * 0.5 : H * 0.5, R: Math.min(H * 0.44, estreito ? W * 0.42 : W * 0.24) * esc0 };
    }
    function anel(c, E, r, R, cx, cy) {
      /* ponto do lado de lá vai para a borda do globo: o país que está nascendo aparece cortado na beira, e não atravessado */
      var k, x, y, z, q, perto = false, n = r.length;
      for (k = 0; k < n; k += 3) if (E[6] * r[k] + E[7] * r[k + 1] + E[8] * r[k + 2] > 0) { perto = true; break; }
      if (!perto) return false;
      for (k = 0; k < n; k += 3) {
        x = E[0] * r[k] + E[1] * r[k + 1]; y = -(E[3] * r[k] + E[4] * r[k + 1] + E[5] * r[k + 2]); z = E[6] * r[k] + E[7] * r[k + 1] + E[8] * r[k + 2];
        if (z < 0) { q = Math.sqrt(x * x + y * y) || 1; x /= q; y /= q; }
        if (k) c.lineTo(cx + x * R, cy + y * R); else c.moveTo(cx + x * R, cy + y * R);
      }
      c.closePath(); return true;
    }
    function pintar() {
      var m = medida(); if (!m.W || !m.H) return;
      var jan = (cv.ownerDocument && cv.ownerDocument.defaultView) || global, d = Math.min(2, jan.devicePixelRatio || 1);
      if (cv.width !== Math.round(m.W * d) || cv.height !== Math.round(m.H * d)) { cv.width = Math.round(m.W * d); cv.height = Math.round(m.H * d); }
      var c = cv.getContext("2d"); if (!c) return;
      var E = eixos(olho[0], olho[1]), R = m.R, cx = m.cx, cy = m.cy, L = M().lista, corte = M().cortes, porId = {}, k, p, gr, it;
      if (modo === "mundo") L.forEach(function (x, n) { porId[x.id] = n; }); else if (modo === "estados") L.forEach(function (x, n) { porId[x.uf] = n; });
      c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, m.W, m.H);
      /* a atmosfera */
      gr = c.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.16); gr.addColorStop(0, "rgba(88,168,255,.42)"); gr.addColorStop(0.35, "rgba(64,140,240,.16)"); gr.addColorStop(1, "rgba(40,110,220,0)");
      c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, R * 1.16, 0, 7); c.fill();
      /* o mar, com a luz vindo do alto à esquerda */
      gr = c.createRadialGradient(cx - R * 0.42, cy - R * 0.5, R * 0.08, cx, cy, R * 1.05); gr.addColorStop(0, "#1c5b9e"); gr.addColorStop(0.5, "#0e3767"); gr.addColorStop(1, "#061a36");
      c.fillStyle = gr; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.fill();
      c.save(); c.beginPath(); c.arc(cx, cy, R, 0, 7); c.clip();
      c.lineWidth = 0.6; c.strokeStyle = "rgba(140,190,245,.16)"; c.beginPath();
      GRADE.forEach(function (l) { var antes = false; l.forEach(function (v) { var q = projetar(E, v); if (q[2] > 0) { if (antes) c.lineTo(cx + q[0] * R, cy + q[1] * R); else c.moveTo(cx + q[0] * R, cy + q[1] * R); antes = true; } else antes = false; }); });
      c.stroke();
      /* as terras: quem não está na lista fica em azul apagado */
      c.lineJoin = "round";
      TERRA.forEach(function (t) {
        var n = porId[t.id], naLista = modo === "mundo" && n != null, brasil = t.id === "076";
        if (brasil && velo > 0.98) return;                 /* os estados tomam o lugar */
        c.beginPath(); var v = false; t.r.forEach(function (r) { v = anel(c, E, r, R, cx, cy) || v; }); if (!v) return;
        c.globalAlpha = naLista ? (n === sel ? 1 : 0.86) : (modo === "mundo" ? 1 : 0.62);
        c.fillStyle = naLista ? cor(L[n].desde, corte) : "#24507f"; c.fill();
        c.globalAlpha = 1; c.lineWidth = n === sel && naLista ? 2 : 0.6; c.strokeStyle = n === sel && naLista ? "#ffffff" : "rgba(6,22,46,.75)"; c.stroke();
      });
      if (velo > 0.02) UFS.forEach(function (u) {
        var n = porId[u.uf], tem = modo === "estados" && n != null;
        c.beginPath(); var v = false; u.r.forEach(function (r) { v = anel(c, E, r, R, cx, cy) || v; }); if (!v) return;
        c.globalAlpha = velo; c.fillStyle = tem ? cor(L[n].desde, corte) : "#33659c"; c.fill();
        c.lineWidth = tem && n === sel ? 2.4 : 0.8; c.strokeStyle = tem && n === sel ? "#ffffff" : "rgba(6,22,46,.8)"; c.stroke(); c.globalAlpha = 1;
      });
      if (modo === "estados" && sel >= 0) { it = L[sel]; UFS.forEach(function (u) { if (u.uf !== it.uf) return; c.beginPath(); u.r.forEach(function (r) { anel(c, E, r, R, cx, cy); }); c.lineWidth = 2.4; c.strokeStyle = "#ffffff"; c.stroke(); }); }
      /* o volume: a beira escurece */
      gr = c.createRadialGradient(cx - R * 0.3, cy - R * 0.36, R * 0.35, cx, cy, R); gr.addColorStop(0, "rgba(255,255,255,.07)"); gr.addColorStop(0.55, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(2,10,26,.62)");
      c.fillStyle = gr; c.fillRect(cx - R, cy - R, 2 * R, 2 * R);
      c.restore();
      c.lineWidth = 1; c.strokeStyle = "rgba(160,208,255,.5)"; c.beginPath(); c.arc(cx, cy, R, 0, 7); c.stroke();
      /* os pontos: todo lugar da lista tem o seu (Singapura é menor que um pixel no mapa) */
      for (k = 0; k < L.length; k++) {
        p = projetar(E, L[k]._v || (L[k]._v = vetor(L[k].lon, L[k].lat))); L[k]._t = p[2] > 0.03 ? [cx + p[0] * R, cy + p[1] * R] : null;
        if (!L[k]._t || k === sel) continue;
        c.beginPath(); c.arc(L[k]._t[0], L[k]._t[1], k === sobre ? 5 : (modo === "cidades" ? 4.4 : 2.6), 0, 7); c.fillStyle = modo === "cidades" ? cor(L[k].desde, corte) : "#ffffff"; c.fill(); c.lineWidth = 1.2; c.strokeStyle = "rgba(6,22,46,.9)"; c.stroke();
        if (modo === "estados" && R > 420) { c.font = "600 11px " + LETRA(); c.textAlign = "center"; c.textBaseline = "bottom"; c.lineWidth = 3; c.strokeStyle = "rgba(6,22,46,.75)"; c.strokeText(L[k].uf, L[k]._t[0], L[k]._t[1] - 4); c.fillStyle = "#fff"; c.fillText(L[k].uf, L[k]._t[0], L[k]._t[1] - 4); }
      }
      /* o lugar escolhido e a seta que puxa a diretriz dele até a ficha */
      it = L[sel];
      if (it && it._t) {
        var a = it._t, tom = cor(it.desde, corte), q = 1 - (agora() - puxaEm) / 900;
        if (q > 0) { c.beginPath(); c.arc(a[0], a[1], 6 + 22 * (1 - q), 0, 7); c.globalAlpha = q; c.lineWidth = 2; c.strokeStyle = tom; c.stroke(); c.globalAlpha = 1; }
        if (!m.estreito && puxa > 0) {
          var cr = cv.getBoundingClientRect(), fr = dir.getBoundingClientRect(), X = fr.left - cr.left - 5, Y = fr.top - cr.top + 30, mx = Math.max(a[0] + 10, X - Math.max(26, Math.abs(Y - a[1]) * 0.55)), l1 = Math.hypot(mx - a[0], Y - a[1]), l2 = X - mx, t = (l1 + l2) * puxa, u;
          c.beginPath(); c.moveTo(a[0], a[1]); u = Math.min(1, t / l1); c.lineTo(a[0] + (mx - a[0]) * u, a[1] + (Y - a[1]) * u); if (t > l1) c.lineTo(mx + Math.min(l2, t - l1), Y);
          c.lineWidth = 4; c.strokeStyle = "rgba(4,16,36,.6)"; c.stroke(); c.lineWidth = 1.8; c.strokeStyle = tom; c.stroke();
          if (puxa >= 1) { c.beginPath(); c.moveTo(X + 3, Y); c.lineTo(X - 7, Y - 5); c.lineTo(X - 7, Y + 5); c.closePath(); c.fillStyle = tom; c.fill(); }
        }
        c.beginPath(); c.arc(a[0], a[1], 5.5, 0, 7); c.fillStyle = tom; c.fill(); c.lineWidth = 2.2; c.strokeStyle = "#fff"; c.stroke();
        c.font = "600 13px " + LETRA(); c.textAlign = "right"; c.textBaseline = "middle"; c.lineWidth = 4; c.strokeStyle = "rgba(4,16,36,.8)"; c.strokeText(it.nome, a[0] - 12, a[1]); c.fillStyle = "#fff"; c.fillText(it.nome, a[0] - 12, a[1]);
      }
    }
    var letra = ""; function LETRA() { if (!letra) { try { letra = getComputedStyle(host).fontFamily; } catch (e) {} letra = letra || "sans-serif"; } return letra; }

    function quadro() {
      raf = 0; if (!aVista || document.hidden) return;
      var t = agora(), segue = false, k;
      if (alvo) {
        k = suave((t - alvo.t0) / alvo.dura); olho = meioCaminho(alvo.de, alvo.para, k); esc0 = alvo.z0 + (alvo.z1 - alvo.z0) * k; velo = alvo.v0 + (alvo.v1 - alvo.v0) * k;
        if (k < 1) segue = true; else { alvo = null; puxaEm = t; }
      }
      if (!alvo && !arr && sel >= 0 && puxa < 1) { puxa = quieto ? 1 : suave((t - puxaEm) / 520); segue = true; }
      if (!alvo && sel >= 0 && t - puxaEm < 950) segue = true;
      pintar(); if (segue) anda();
    }
    function anda() { if (!raf) raf = requestAnimationFrame(quadro); }
    function voar(para, z, v) { alvo = { de: olho.slice(), para: para, t0: agora(), dura: quieto ? 1 : 1150, z0: esc0, z1: z, v0: velo, v1: v }; puxa = 0; anda(); }

    function ficha(it) {
      var F = it.fontes || [], tom = cor(it.desde, M().cortes);
      dir.style.setProperty("--bm-cor", tom);
      dir.innerHTML = '<p class="bm-f-lugar">' + esc(it.nome) + (it.uf && modo === "cidades" ? " · " + esc(it.uf) : "") + "</p>" +
        '<div class="bm-f-ano">' + (it.desde ? "<b>" + it.desde + "</b><span>" + esc(it.marco || "primeira exigência") + "</span>" : "<b>Em uso</b><span>" + esc(it.marco || "não achamos exigência nacional") + "</span>") + "</div>" +
        "<h4>" + esc(it.titulo) + "</h4><p>" + esc(it.texto) + "</p>" + (it.situacao ? '<p class="bm-f-hoje"><strong>Hoje:</strong> ' + esc(it.situacao) + "</p>" : "") +
        (it.orgao ? '<p class="bm-f-org">' + esc(it.orgao) + "</p>" : "") +
        (F.length ? '<p class="bm-f-fontes">' + F.map(function (f) { return '<a href="' + esc(f.url) + '" target="_blank" rel="noopener noreferrer" data-bi-abre="' + esc(f.url) + '" data-bi-nome="' + esc(f.nome) + '">' + esc(f.nome) + "</a>"; }).join("") + "</p>" : "");
    }
    function escolher(n, daqui) {
      var L = M().lista; if (!L[n]) return; sel = n; ficha(L[n]);
      [].forEach.call(lista.children, function (li, k) { var b = li.firstChild; b.setAttribute("aria-pressed", k === n ? "true" : "false"); if (k === n && !daqui) { var a = li.offsetTop - lista.offsetTop; if (a < lista.scrollTop || a + li.offsetHeight > lista.scrollTop + lista.clientHeight) lista.scrollTop = Math.max(0, a - lista.clientHeight / 2 + li.offsetHeight / 2); var x = li.offsetLeft - lista.offsetLeft; if (x < lista.scrollLeft || x + li.offsetWidth > lista.scrollLeft + lista.clientWidth) lista.scrollLeft = Math.max(0, x - 20); } });
      var z = M().zoom, it = L[n];
      /* no Brasil a vista fica no país e só chega um pouco para o lado do estado: assim se vê onde ele está */
      voar(z > 1 ? [-53 + (it.lon + 53) * 0.45, -15 + (it.lat + 15) * 0.45] : [it.lon + 14, Math.max(-35, Math.min(42, it.lat * 0.72))], z * 0.95, z > 1 ? 1 : 0);
    }
    function trocarModo(k, semEscolher) {
      if (!MODOS[k]) return; modo = k; sel = -1; sobre = -1;
      [].forEach.call(abas.children, function (b) { var e = b.getAttribute("data-bm-modo") === k; b.setAttribute("aria-selected", e ? "true" : "false"); b.tabIndex = e ? 0 : -1; });
      var m = M();
      lista.innerHTML = m.lista.map(function (x, n) { return '<li><button type="button" class="bm-item" data-bm-item="' + n + '" aria-pressed="false"><i style="background:' + cor(x.desde, m.cortes) + '"></i><span>' + esc(x.nome) + "</span><b>" + (x.desde || "—") + "</b></button></li>"; }).join("");
      leg.innerHTML = "<p>" + esc(m.nota) + "</p>" + legenda(m.cortes).map(function (l) { return '<span><i style="background:' + l.cor + '"></i>' + l.texto + "</span>"; }).join("") + (m.lista.some(function (x) { return !x.desde; }) ? '<span><i style="background:' + SEM + '"></i>sem prazo</span>' : "");
      lista.scrollTop = 0; if (!semEscolher) escolher(0);
    }
    /* o passeio: um lugar por vez, até a pessoa mexer. Aí o globo é dela */
    function passeio() { clearTimeout(tTour); if (!tour || !aVista) return; tTour = setTimeout(function () { if (tour && aVista && !document.hidden) escolher((sel + 1) % M().lista.length); passeio(); }, 6500); }
    function mexeu() { tour = false; clearTimeout(tTour); }

    abas.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-bm-modo]") : null; if (b) { mexeu(); trocarModo(b.getAttribute("data-bm-modo")); } });
    abas.addEventListener("keydown", function (e) { var d = e.key === "ArrowRight" ? 1 : (e.key === "ArrowLeft" ? -1 : 0); if (!d) return; e.preventDefault(); var bs = [].slice.call(abas.children), n = 0; bs.forEach(function (b, k) { if (b.getAttribute("aria-selected") === "true") n = k; }); n = (n + d + bs.length) % bs.length; mexeu(); trocarModo(bs[n].getAttribute("data-bm-modo")); bs[n].focus(); });
    lista.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-bm-item]") : null; if (b) { mexeu(); escolher(+b.getAttribute("data-bm-item"), true); } });
    zoom.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest("[data-bm-zoom]") : null; if (!b) return; mexeu(); var z = Math.max(0.7, Math.min(5, (alvo ? alvo.z1 : esc0) * (b.getAttribute("data-bm-zoom") === "1" ? 1.35 : 1 / 1.35))); voar(alvo ? alvo.para : olho, z, modo === "mundo" ? 0 : 1); });
    function achar(e) {
      var r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, L = M().lista, m = medida(), E, q, b = -1, bd = 15, k, dd;
      for (k = 0; k < L.length; k++) if (L[k]._t) { dd = Math.hypot(L[k]._t[0] - x, L[k]._t[1] - y); if (dd < bd) { bd = dd; b = k; } }
      if (b >= 0 || modo === "cidades") return b;
      E = eixos(olho[0], olho[1]); q = desprojetar(E, (x - m.cx) / m.R, (y - m.cy) / m.R); if (!q) return -1;
      if (modo === "mundo") geo.paises.forEach(function (p) { if (b < 0 && p.r.some(function (a) { return dentro(a, 10, q[0], q[1]); })) L.forEach(function (i2, n) { if (i2.id === p.id) b = n; }); });
      else geo.estados.forEach(function (u) { if (b < 0 && u.r.some(function (a) { return dentro(a, 100, q[0], q[1]); })) L.forEach(function (i2, n) { if (i2.uf === u.uf) b = n; }); });
      return b;
    }
    cv.addEventListener("pointerdown", function (e) { if (e.button) return; var m = medida(), r = cv.getBoundingClientRect(); if (Math.hypot(e.clientX - r.left - m.cx, e.clientY - r.top - m.cy) > m.R * 1.05) return; arr = { x: e.clientX, y: e.clientY, o: olho.slice(), andou: false, id: e.pointerId }; alvo = null; try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
    cv.addEventListener("pointermove", function (e) {
      if (!arr) { var s = achar(e); if (s !== sobre) { sobre = s; anda(); } cv.style.cursor = s >= 0 ? "pointer" : "grab"; return; }
      var dx = e.clientX - arr.x, dy = e.clientY - arr.y, g2 = 57.3 / medida().R; if (Math.abs(dx) + Math.abs(dy) > 4) { arr.andou = true; mexeu(); }
      if (arr.andou) { cv.style.cursor = "grabbing"; olho = [arr.o[0] - dx * g2, Math.max(-80, Math.min(80, arr.o[1] + dy * g2))]; anda(); }
    });
    cv.addEventListener("pointerup", function (e) { var a = arr, n; arr = null; if (!a) return; if (!a.andou && (n = achar(e)) >= 0) { mexeu(); escolher(n); } else anda(); });
    cv.addEventListener("pointercancel", function () { arr = null; });
    cv.addEventListener("pointerleave", function () { if (sobre >= 0) { sobre = -1; anda(); } });
    if (global.IntersectionObserver) new global.IntersectionObserver(function (es) { var v = es[es.length - 1].isIntersecting; if (v === aVista) return; aVista = v; if (v) { anda(); passeio(); } else clearTimeout(tTour); }, { threshold: 0.12 }).observe(host); else aVista = true;
    if (global.ResizeObserver) { try { new global.ResizeObserver(function () { anda(); }).observe(cv); } catch (e2) {} }
    document.addEventListener("visibilitychange", function () { if (!document.hidden && aVista) anda(); });
    trocarModo("mundo");
    return { ir: escolher, modo: trocarModo, parar: mexeu, estado: function () { return { modo: modo, sel: sel, olho: olho.slice(), zoom: esc0, tour: tour, puxa: puxa, anda: !!raf, aVista: aVista }; } };
  }

  var BimMundo = { CORES: CORES, vetor: vetor, eixos: eixos, projetar: projetar, desprojetar: desprojetar, meioCaminho: meioCaminho, dentro: dentro, ordenar: ordenar, faixa: faixa, cor: cor, legenda: legenda, globo: globo };
  global.BimMundo = BimMundo;
  if (typeof module !== "undefined" && module.exports) module.exports = BimMundo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
