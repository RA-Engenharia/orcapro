/* ============================================================================
 * OrçaPRO — LETRA MÍNIMA DENTRO DO DESENHO DA FOLHA (28/12/2026)
 *
 * Na norma nova (js/folhanorma.js) todo texto impresso tem no mínimo 2,5 mm de altura. O carimbo já cumpria; dentro das vistas
 * a cota saía com 2,1 mm, o nível com 1,8, a medida da porta com 1,6 e o nome da viga com 1,4 (medidos no PDF).
 *
 * Quem põe a letra no tamanho é o js/desenho2d.js (estilo.letraMin): lá o balão, a distância entre cotas e a etiqueta crescem
 * junto. Este motor faz o que sobra, no SVG já pronto e por isso igual na tela, no PDF e no CAD, que saem do mesmo SVG:
 *   1) PISO: texto que ainda ficou menor (anotação da pessoa, legenda da alvenaria) sobe para o mínimo;
 *   2) LUGAR: letra maior ocupa mais papel. O rótulo que passou a cair em cima de outro anda até achar lugar livre; longe da
 *      peça dele, ganha uma linha de chamada. O que não coube sai em `restou`, para a conferência dizer em vez de esconder.
 *
 * ⚠ Só andam os rótulos que o programa coloca sozinho: nome da peça acima do corte, nome do ambiente e da tubulação. Cota, nível,
 *   marca de porta e o que a pessoa escreveu ou arrastou ficam parados e servem de obstáculo.
 * ⚠ Só roda com a norma ligada (js/bimfolhaui.js). Projeto antigo não passa por aqui.
 * Motor puro: sem DOM e sem Store.
 * ==========================================================================*/
(function (global) {
  "use strict";

  var ALT = 0.716;            /* altura da maiúscula da Arial, em corpo de letra */
  var MIN_MM = 2.5;
  /* ⚠ 3,58 e não 2,5 / 0,716 = 3,49: o CAD (js/bimdxf.js) converte corpo em altura por 0,7, e com 3,49 o DXF saía a 2,44 mm */
  var CORPO = 3.58;
  var FOLGA = 0.5;            /* mm de papel livres entre um texto e outro */

  function n4(v) { return Math.round(v * 10000) / 10000; }
  function num(v, p) { return isFinite(+v) ? +v : p; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function limpo(s) { return String(s).replace(/<[^>]*>/g, "").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&#160;/g, " ").replace(/&amp;/g, "&"); }
  function largura(s, h, negrito) { var P = dep("SvgPdf", "./svgpdf.js"); return P && P.largura ? P.largura(s, h, !!negrito) : s.length * h * 0.56; }
  function atr(at, nome) { var m = new RegExp("(?:^|\\s)" + nome + '="([^"]*)"').exec(at); return m ? m[1] : null; }
  function classes(at) { return " " + (atr(at, "class") || "") + " "; }

  /* matriz [a b c d e f] do atributo transform */
  function mult(m, n) { return [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]]; }
  function matriz(t) {
    var m = [1, 0, 0, 1, 0, 0];
    String(t || "").replace(/(translate|rotate|scale|matrix)\(([^)]*)\)/g, function (tudo, f, a) {
      var v = a.split(/[\s,]+/).filter(function (q) { return q !== ""; }).map(Number), r;
      if (f === "translate") m = mult(m, [1, 0, 0, 1, v[0], v[1] || 0]);
      else if (f === "scale") m = mult(m, [v[0], 0, 0, v.length > 1 ? v[1] : v[0], 0, 0]);
      else if (f === "matrix") m = mult(m, v);
      else { r = v[0] * Math.PI / 180; if (v.length > 2) m = mult(m, [1, 0, 0, 1, v[1], v[2]]); m = mult(m, [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0]); if (v.length > 2) m = mult(m, [1, 0, 0, 1, -v[1], -v[2]]); }
      return "";
    });
    return m;
  }

  /* todos os textos do desenho, com o retângulo da letra no lugar e no giro em que ela sai: { ini, fim (posição no SVG), at, s, cls, h (corpo, em metros), cx, cy, ux, uy, a, b } */
  function ler(svg) {
    var re = /<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>/g, m, pilha = [], M = [[1, 0, 0, 1, 0, 0]], textos = [], simbolos = [], defs = 0;
    svg = String(svg || "");
    while ((m = re.exec(svg))) {
      var tag = m[2], at = m[3], topo = M[M.length - 1];
      if (tag === "defs" || tag === "pattern") { if (m[1]) defs--; else if (!m[4]) defs++; continue; }
      if (defs > 0) continue;
      if (tag === "g") {
        if (m[1]) { pilha.pop(); M.pop(); }
        else if (!m[4]) { pilha.push({ cls: classes(at), at: at, ini: m.index, corpo: re.lastIndex }); M.push(mult(topo, matriz(atr(at, "transform")))); }
        continue;
      }
      if (m[1]) continue;
      if (tag === "text") {
        var fim = svg.indexOf("</text>", re.lastIndex); if (fim < 0) break;
        var s = limpo(svg.slice(re.lastIndex, fim)); fim += 7;
        var mt = mult(topo, matriz(atr(at, "transform"))), fs = num(atr(at, "font-size"), 0), ey = Math.sqrt(mt[2] * mt[2] + mt[3] * mt[3]), ex = Math.sqrt(mt[0] * mt[0] + mt[1] * mt[1]) || 1;
        var x = num(atr(at, "x"), 0), y = num(atr(at, "y"), 0), cls = classes(at), neg = /bold|700/.test(atr(at, "font-weight") || "") || /d2-(tit|marca|ident)-tx|d2-amb-nome/.test(cls);
        var w = largura(s, fs, neg), an = atr(at, "text-anchor") || "start", bl = atr(at, "dominant-baseline") === "central" ? fs * ALT / 2 : 0;
        var lx = x + (an === "middle" ? 0 : an === "end" ? -w / 2 : w / 2), ly = y + bl - fs * ALT / 2;
        if (s.trim() && fs > 0) textos.push({ ini: m.index, corpo: re.lastIndex, fim: fim, at: at, s: s, cls: cls, pais: pilha.slice(), h: fs * ey, neg: neg, fs: fs, ey: ey,
          cx: mt[0] * lx + mt[2] * ly + mt[4], cy: mt[1] * lx + mt[3] * ly + mt[5], ux: mt[0] / ex, uy: mt[1] / ex, a: w * ex / 2, b: fs * ALT * ey / 2, pai: topo });
        re.lastIndex = fim; continue;
      }
      /* balão de corte, eixo, elevação e porta: texto nenhum entra neles */
      if (/ (d2-marca-circ|d2-esq-c) /.test(classes(at))) {
        /* o balão do corte tem a seta por fora do círculo: sem a folga dela a medida da janela caía em cima do triângulo preto */
        var seta = / d2-marca-circ /.test(classes(at)) ? 1.75 : 0.9, r = num(atr(at, "r"), 0), q = tag === "circle" ? { cx: num(atr(at, "cx"), 0), cy: num(atr(at, "cy"), 0), a: r * seta, b: r * seta }
          : { cx: num(atr(at, "x"), 0) + num(atr(at, "width"), 0) / 2, cy: num(atr(at, "y"), 0) + num(atr(at, "height"), 0) / 2, a: num(atr(at, "width"), 0) / 2, b: num(atr(at, "height"), 0) / 2 };
        q.ux = 1; q.uy = 0; q.balao = true; q.grupo = pilha.length ? pilha[pilha.length - 1].ini : -1;
        if (topo[0] === 1 && topo[1] === 0) { q.cx += topo[4]; q.cy += topo[5]; simbolos.push(q); }
      }
    }
    return { textos: textos, simbolos: simbolos };
  }

  /* dois retângulos girados se tocam? (eixos separadores) f = folga em metros do desenho */
  function bate(p, q, f) {
    var dx = q.cx - p.cx, dy = q.cy - p.cy, eixos = [[p.ux, p.uy], [-p.uy, p.ux], [q.ux, q.uy], [-q.uy, q.ux]], i, e, rp, rq;
    for (i = 0; i < 4; i++) {
      e = eixos[i];
      rp = p.a * Math.abs(p.ux * e[0] + p.uy * e[1]) + p.b * Math.abs(-p.uy * e[0] + p.ux * e[1]);
      rq = q.a * Math.abs(q.ux * e[0] + q.uy * e[1]) + q.b * Math.abs(-q.uy * e[0] + q.ux * e[1]);
      if (Math.abs(dx * e[0] + dy * e[1]) >= rp + rq + (f || 0)) return false;
    }
    return true;
  }
  function raio(q) { return Math.sqrt(q.a * q.a + q.b * q.b); }
  /* o pedaço de reta entra no retângulo girado? */
  function segEntra(s, p) {
    function loc(x, y) { x -= p.cx; y -= p.cy; return [x * p.ux + y * p.uy, -x * p.uy + y * p.ux]; }
    var A = loc(s[0], s[1]), B = loc(s[2], s[3]), dx = B[0] - A[0], dy = B[1] - A[1], P = [-dx, dx, -dy, dy], Q = [A[0] + p.a, p.a - A[0], A[1] + p.b, p.b - A[1]], t0 = 0, t1 = 1, i, t;
    for (i = 0; i < 4; i++) {
      if (Math.abs(P[i]) < 1e-12) { if (Q[i] < 0) return false; continue; }
      t = Q[i] / P[i]; if (P[i] < 0) { if (t > t1) return false; if (t > t0) t0 = t; } else { if (t < t0) return false; if (t < t1) t1 = t; }
    }
    return true;
  }
  function dentro(pts, x, y) {
    var c = false, i, j;
    for (i = 0, j = pts.length - 1; i < pts.length; j = i++) if ((pts[i][1] > y) !== (pts[j][1] > y) && x < (pts[j][0] - pts[i][0]) * (y - pts[i][1]) / (pts[j][1] - pts[i][1]) + pts[i][0]) c = !c;
    return c;
  }

  /* quadrícula de traços: sem ela cada tentativa conferia as 18 mil linhas de uma planta de casa */
  function malha(lado) {
    var g = {};
    function quadros(x0, y0, x1, y1, fn) { var i, j, a = Math.floor(x0 / lado), b = Math.floor(x1 / lado), c = Math.floor(y0 / lado), d = Math.floor(y1 / lado); for (i = a; i <= b; i++) for (j = c; j <= d; j++) fn(i + ":" + j); }
    return {
      por: function (s) {
        /* a reta comprida entra em pedaços do tamanho do quadro: pela caixa dela inteira, a diagonal do lote ocuparia a planta toda */
        var dx = s[2] - s[0], dy = s[3] - s[1], n = Math.min(400, Math.max(1, Math.ceil(Math.sqrt(dx * dx + dy * dy) / lado))), i;
        for (i = 0; i < n; i++) (function (x0, y0, x1, y1) { quadros(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1), function (k) { var l = g[k] || (g[k] = []); if (l[l.length - 1] !== s) l.push(s); }); })(s[0] + dx * i / n, s[1] + dy * i / n, s[0] + dx * (i + 1) / n, s[1] + dy * (i + 1) / n);
      },
      conta: function (p, teto) {
        var ex = p.a * Math.abs(p.ux) + p.b * Math.abs(p.uy), ey = p.a * Math.abs(p.uy) + p.b * Math.abs(p.ux), vistos = [], n = 0;
        quadros(p.cx - ex, p.cy - ey, p.cx + ex, p.cy + ey, function (k) { if (n >= teto) return; (g[k] || []).forEach(function (s) { if (n < teto && vistos.indexOf(s) < 0 && segEntra(s, p)) { vistos.push(s); n++; } }); });
        return n;
      },
      corta: function (s, teto) {   /* quantos traços a reta s atravessa */
        var vistos = [], n = 0, dx = s[2] - s[0], dy = s[3] - s[1], L = Math.sqrt(dx * dx + dy * dy); if (!(L > 1e-9)) return 0;
        var cx = { cx: (s[0] + s[2]) / 2, cy: (s[1] + s[3]) / 2, ux: dx / L, uy: dy / L, a: L / 2, b: 1e-6 };
        quadros(Math.min(s[0], s[2]), Math.min(s[1], s[3]), Math.max(s[0], s[2]), Math.max(s[1], s[3]), function (k) { if (n >= teto) return; (g[k] || []).forEach(function (q) { if (n < teto && vistos.indexOf(q) < 0 && segEntra(q, cx)) { vistos.push(q); n++; } }); });
        return n;
      }
    };
  }
  function tracos(dados, lado) {
    /* o móvel, a louça e a escada pesam mais que uma linha qualquer: a 1:100 o "Estar" ficava em cima do sofá e o "Lavabo" em cima da bacia, porque passar por cima deles custava menos que andar 2 cm */
    var D2 = dep("Desenho2D", "./desenho2d.js"), DC = (D2 && D2.DENTRO_DO_COMODO) || null, movel = malha(lado);
    var forte = malha(lado), fraco = malha(lado), E = (dados && dados.p6Estilos) || {}, lk = (dados && dados.linhasK) || [];
    function some(k) { var s = E[k]; return !!(s && s.visivel === false); }
    ((dados && dados.cortes) || []).forEach(function (c) { var p = c.pts || [], i, a, b; if (some(c.k)) return; for (i = 0; i < p.length; i++) { a = p[i]; b = p[(i + 1) % p.length]; if (i + 1 < p.length || c.fechado) forte.por([a[0], a[1], b[0], b[1]]); } });
    ((dados && dados.linhas) || []).forEach(function (l, i) { if (some(lk[i])) return; (DC && DC.test(lk[i] || "") ? movel : fraco).por(l); });
    return { forte: forte, fraco: fraco, movel: movel };
  }

  /* os rótulos que andam, cada um com os textos dele: o nome e a área do ambiente andam juntos, o balão da porta anda com a medida */
  function unidades(L, amb) {
    var U = [], porGrupo = {};
    L.textos.forEach(function (t) {
      var g = null, i, id, tipo = "", v;
      for (i = t.pais.length - 1; i >= 0 && !g; i--) {
        if (/ d2-parado /.test(t.pais[i].cls)) return;   /* ⚠ arrastado pela pessoa: fica onde ela pôs */
        if (/ d2-amb-tag /.test(t.pais[i].cls)) { if (/ d2-amb-cad /.test(t.pais[i].cls)) return; g = t.pais[i]; tipo = "ambiente"; }
        else if (/ d2-esq-g /.test(t.pais[i].cls)) { g = t.pais[i]; tipo = "esquadria"; }
      }
      if (g) {
        if (!porGrupo[g.ini]) { id = atr(g.at, "data-d2-amb"); v = atr(g.at, "data-d2-vao"); porGrupo[g.ini] = { grupo: g, ts: [], tipo: tipo, poli: (amb && amb[id]) || null, vao: v ? v.split(" ").map(Number) : null }; U.push(porGrupo[g.ini]); }
        porGrupo[g.ini].ts.push(t); t.u = porGrupo[g.ini]; return;
      }
      if (/ d2-cota-tx /.test(t.cls)) tipo = "cota";
      else if (/ d2-acima-tx /.test(t.cls) && !/ d2-proj-seta-tx /.test(t.cls)) tipo = "peca";
      else if (/ d2-inst-tx /.test(t.cls)) tipo = "tubo";
      else if (/ d2-cad-tx /.test(t.cls)) tipo = "cad";
      if (!tipo) return;
      t.u = { ts: [t], tipo: tipo };
      if (tipo === "cota" && (v = atr(t.at, "data-d2-alvo"))) t.u.vao = v.split(" ").map(Number);
      if (tipo === "peca" && (v = atr(t.at, "data-d2-peca"))) { v = v.split(" ").map(Number); if (v.length === 6 && v.every(isFinite)) t.u.peca = { cx: v[0], cy: v[1], ux: v[2], uy: v[3], L: v[4], W: v[5] }; }
      U.push(t.u);
    });
    /* o balão faz parte do rótulo da porta */
    L.simbolos.forEach(function (q) { if (porGrupo[q.grupo]) { q.u = porGrupo[q.grupo]; q.u.ts.push(q); } });
    return U;
  }
  function movido(t, dx, dy) { return { cx: t.cx + dx, cy: t.cy + dy, ux: t.ux, uy: t.uy, a: t.a, b: t.b }; }

  /* as sobreposições de texto com texto (e com balão) que o desenho tem: [[a, b]]. Dois textos do mesmo rótulo não contam */
  function sobrepostos(svg, k, folga) {
    var L = ler(svg), f = (folga || 0) * (k || 0), out = [], i, j, T = L.textos.concat(L.simbolos);
    unidades(L);
    function mesmo(a, b) { return (a.u && a.u === b.u) || (a.balao && b.balao) || (b.balao && a.pais && a.pais.length && a.pais[a.pais.length - 1].ini === b.grupo); }
    for (i = 0; i < T.length; i++) for (j = i + 1; j < T.length; j++) if (!mesmo(T[i], T[j]) && bate(T[i], T[j], f)) out.push([T[i].s || "(balão)", T[j].s || "(balão)"]);
    return out;
  }

  /* os rótulos que ficam por cima do que foi CORTADO (parede, pilar): a letra cruza o traço grosso */
  function sobreParede(svg, k, dados, limite) {
    var L = ler(svg), T = tracos(dados, 8 * k), out = [];
    L.textos.forEach(function (t) { if (limite && !(t.cx > limite.x0 && t.cx < limite.x1 && t.cy > limite.y0 && t.cy < limite.y1)) return; if (T.forte.conta(t, 1)) out.push(t.s); });
    return out;
  }

  /* 1) PISO: nenhum texto menor que o mínimo. k = metros do desenho por mm de papel */
  function piso(svg, k, corpo) {
    var min = (corpo || CORPO) * k, L = ler(svg).textos, out = "", i0 = 0, n = 0;
    L.forEach(function (t) {
      if (t.h >= min * 0.999) return;
      var fs = t.fs * min / t.h, tag = String(svg).slice(t.ini, t.corpo);
      /* cresce no próprio font-size: o lugar, o giro e a âncora do texto ficam os mesmos */
      out += String(svg).slice(i0, t.ini) + tag.replace(/font-size="[^"]*"/, 'font-size="' + (Math.round(fs * 1e5) / 1e5) + '"'); i0 = t.corpo; n++;
    });
    return { svg: n ? out + String(svg).slice(i0) : String(svg || ""), cresceu: n };
  }

  /* o nome comprido em duas linhas ("V101 · fundo +2,70" → "V101" e "fundo +2,70"): no meio da parede cabe onde a linha inteira não cabe */
  function duasLinhas(t) {
    var i = t.s.indexOf(" \u00b7 "), a, b, m = t.s.length / 2, best = -1;
    if (i > 0) { a = t.s.slice(0, i); b = t.s.slice(i + 3); }
    else { if (t.s.length < 14) return null; t.s.replace(/ /g, function (x, p) { if (best < 0 || Math.abs(p - m) < Math.abs(best - m)) best = p; return x; }); if (best < 0) return null; a = t.s.slice(0, best); b = t.s.slice(best + 1); }
    return [a, b];
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  /* 2) LUGAR. o = { k, dados (o desenho 2D: cortes, linhas, ambientes), pena (px da linha de chamada), limite {x0,y0,x1,y1} (o que aparece na folha) }
        → { svg, movidos, chamadas, restou: [[a, b]] } */
  function arrumar(svg, o) {
    o = o || {}; svg = String(svg || "");
    var k = +o.k || 0.05, L = ler(svg), amb = {}, f = FOLGA * k, R = 0;
    (((o.dados || {}).ambientes || {}).itens || []).forEach(function (it) { if (it && it.pts && it.pts.length > 2) amb[String(it.id)] = it.pts; });
    var U = unidades(L, amb), T = tracos(o.dados, 8 * k), fixos = [], trocas = [], restou, chamadas = "", nCh = 0, nMov = 0, Q = o.limite || null;
    L.textos.concat(L.simbolos).forEach(function (t) { if (!t.u) fixos.push(t); R = Math.max(R, raio(t)); });
    function perto(d, q) { return Math.abs(d.cx - q.cx) < 2 * R + f && Math.abs(d.cy - q.cy) < 2 * R + f; }
    /* quem está no caminho: os parados e os outros rótulos, no lugar em que estão agora */
    function bateEm(cs, eu) {
      var i, j, q, l;
      for (j = 0; j < cs.length; j++) {
        for (i = 0; i < fixos.length; i++) if (perto(fixos[i], cs[j]) && bate(cs[j], fixos[i], f)) return fixos[i];
        for (q = 0; q < U.length; q++) if (U[q] !== eu && (l = U[q].em)) for (i = 0; i < l.cs.length; i++) if (perto(l.cs[i], cs[j]) && bate(cs[j], l.cs[i], f)) return l.cs[i];
      }
      return null;
    }
    /* o RECORTE da vista: o rótulo do que aparece fica inteiro dentro dele (cortado na borda ninguém lê), e o do que não aparece não entra pela metade */
    function naVista(x, y) { return x > Q.x0 && x < Q.x1 && y > Q.y0 && y < Q.y1; }
    function foraDaVista(cs, visivel) {
      var n = 0;
      cs.forEach(function (q) {
        var ex = q.a * Math.abs(q.ux) + q.b * Math.abs(q.uy), ey = q.a * Math.abs(q.uy) + q.b * Math.abs(q.ux), toca = q.cx + ex > Q.x0 && q.cx - ex < Q.x1 && q.cy + ey > Q.y0 && q.cy - ey < Q.y1;
        if (visivel ? q.cx - ex < Q.x0 || q.cx + ex > Q.x1 || q.cy - ey < Q.y0 || q.cy + ey > Q.y1 : toca) n++;
      });
      return n;
    }
    function apareceU(u) {
      var P = u.peca, i, n = 8;
      if (P) { for (i = 0; i <= n; i++) if (naVista(P.cx + P.ux * P.L * (i / n - 0.5), P.cy + P.uy * P.L * (i / n - 0.5))) return true; return false; }
      return u.vao ? naVista(u.vao[0], u.vao[1]) : naVista(u.ts[0].cx, u.ts[0].cy);
    }
    function linhaCruza(s, eu) {
      var n = 0, i, q;
      for (i = 0; i < fixos.length; i++) if (segEntra(s, fixos[i])) n++;
      for (q = 0; q < U.length; q++) if (U[q] !== eu && U[q].em) U[q].em.cs.forEach(function (c) { if (segEntra(s, c)) n++; });
      return n;
    }
    function chamadaDe(cs, alvo, meio) {
      /* da borda do rótulo até a peça */
      var a = alvo, u = cs[0], cx = meio[0], cy = meio[1], ha = 0, hb = 0;
      cs.forEach(function (q) { var dx = q.cx - cx, dy = q.cy - cy; ha = Math.max(ha, Math.abs(dx * u.ux + dy * u.uy) + q.a); hb = Math.max(hb, Math.abs(-dx * u.uy + dy * u.ux) + q.b); });
      var dx = a[0] - cx, dy = a[1] - cy, lu = Math.abs(dx * u.ux + dy * u.uy), lv = Math.abs(-dx * u.uy + dy * u.ux), e = Math.min(lu > 1e-9 ? (ha + 0.5 * k) / lu : 1e9, lv > 1e-9 ? (hb + 0.5 * k) / lv : 1e9);
      return e < 1 ? [cx + dx * e, cy + dy * e, a[0], a[1]] : null;
    }
    /* as formas do rótulo, centradas em (0,0): [{ dv: deslocamento na vertical da letra, a, b, s }] */
    function formasDe(u) {
      var t = u.ts[0], fs = [[{ dv: 0, a: t.a, b: t.b, s: null }]], d = u.tipo === "peca" ? duasLinhas(t) : null, p = t.b * 2 * 1.42;
      if (d) fs.push(d.map(function (s, i) { return { dv: (i - 0.5) * p, a: largura(s, t.fs, t.neg) / largura(t.s, t.fs, t.neg) * t.a, b: t.b, s: s }; }));
      return fs;
    }
    function candidatosPeca(u) {
      var t = u.ts[0], P = u.peca, ux = t.ux, uy = t.uy, nx = -uy, ny = ux, sg = P.ux * ux + P.uy * uy < 0 ? -1 : 1, out = [];
      formasDe(u).forEach(function (fo, nf) {
        var ha = 0, hb = 0; fo.forEach(function (q) { ha = Math.max(ha, q.a); hb = Math.max(hb, Math.abs(q.dv) + q.b); });
        function em(cx, cy, v, alvo) { out.push({ v: v + nf * 1.5, alvo: alvo, meio: [cx, cy], cs: function () { return fo.map(function (q) { return { cx: cx + nx * q.dv, cy: cy + ny * q.dv, ux: ux, uy: uy, a: q.a, b: q.b, s: q.s }; }); } }); }
        var meia = P.L / 2, lim = Math.max(0, meia - ha * 0.4), s, l, st = 2 * k, of = P.W / 2 + 1 * k + hb, i, j, alc = 34;
        /* encostado na peça, dos dois lados, ao longo dela */
        for (s = 0; s <= lim + 1e-9; s += st) [1, -1].forEach(function (z) { if (s === 0 && z < 0) return; [1, -1].forEach(function (l) { em(P.cx + (P.ux * s * z) * sg + nx * of * l, P.cy + (P.uy * s * z) * sg + ny * of * l, s / k * 0.12 + (l < 0 ? 0.5 : 0), null); }); });
        /* longe dela, com linha de chamada até o ponto mais perto do eixo da peça */
        for (i = -alc; i <= alc; i += 2) for (j = -alc; j <= alc; j += 2) {
          var cx = P.cx + i * k, cy = P.cy + j * k, q = (cx - P.cx) * P.ux + (cy - P.cy) * P.uy, per = Math.abs(-(cx - P.cx) * P.uy + (cy - P.cy) * P.ux);
          if (per < of + 1.5 * k && Math.abs(q) < meia) continue;
          q = Math.max(-meia * 0.85, Math.min(meia * 0.85, q)); l = [P.cx + P.ux * q, P.cy + P.uy * q];
          em(cx, cy, 9 + Math.sqrt((cx - l[0]) * (cx - l[0]) + (cy - l[1]) * (cy - l[1])) / k * 0.7, l);
        }
      });
      return out;
    }
    function candidatosVolta(u) {
      var t = u.ts[0], alc = { ambiente: 34, tubo: 24, esquadria: 18, cota: 14, cad: 14 }[u.tipo], st = u.tipo === "cota" ? 1 : 1.5, i, j, peso = u.tipo === "ambiente" ? 0.5 : 1, cy0 = 0, cx0 = 0, out = [];
      u.ts.forEach(function (q) { cx0 += q.cx / u.ts.length; cy0 += q.cy / u.ts.length; });
      function por(c0, c1) {
        var dx = (t.ux * c0 - t.uy * c1) * k, dy = (t.uy * c0 + t.ux * c1) * k, d = Math.sqrt(c0 * c0 + c1 * c1), v = d * peso, x = 0;
        function cs() { return u.ts.map(function (q) { var z = movido(q, dx, dy); z.s = q.s; return z; }); }
        if (u.poli) { cs().forEach(function (q) { [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (s) { if (!dentro(u.poli, q.cx + q.ux * q.a * s[0] - q.uy * q.b * s[1], q.cy + q.uy * q.a * s[0] + q.ux * q.b * s[1])) x++; }); }); v += x * 8; }
        var fora = u.tipo === "cad" ? false : u.tipo === "ambiente" ? !!(u.poli && !dentro(u.poli, cx0 + dx, cy0 + dy)) : d > { tubo: 9, esquadria: 7, cota: 3 }[u.tipo];
        out.push({ v: v, alvo: fora ? u.vao || [cx0, cy0] : null, meio: [cx0 + dx, cy0 + dy], d: [dx, dy], cs: cs });
      }
      por(0, 0); for (i = -alc; i <= alc; i += st) for (j = -alc; j <= alc; j += st) por(i, j);
      return out;
    }
    /* ⚠ marca de porta e cota já nascem no lugar certo (js/desenho2d.js): só saem dele se bateram em texto; a linha que passa por baixo não é motivo */
    var ANDA = { ambiente: 1, peca: 1, tubo: 1 };
    function achar(u) {
      var best = null, C = u.cand || (u.cand = (u.peca ? candidatosPeca(u) : candidatosVolta(u)).sort(function (a, b) { return a.v - b.v; })), i, c, v, cs, ch;
      if (Q && u.vis === undefined) u.vis = apareceU(u);
      for (i = 0; i < C.length; i++) {
        c = C[i]; v = c.v; if (best && v >= best.v) break;   /* em ordem de custo: daqui para a frente ninguém ganha */
        cs = c.cs();
        if (Q && (ANDA[u.tipo] || u.tipo === "esquadria")) { v += foraDaVista(cs, u.vis) * 300; if (best && v >= best.v) continue; }
        if (bateEm(cs, u)) { v += 1000; if (best && v >= best.v) continue; }
        if (ANDA[u.tipo] || v > 0) cs.forEach(function (q) { v += T.forte.conta(q, 8) * 10 + T.fraco.conta(q, 10) * (u.tipo === "ambiente" ? 0.4 : 0.6) + T.movel.conta(q, 8) * (u.tipo === "ambiente" ? 2.5 : 0.6); });
        if (best && v >= best.v) continue;
        ch = c.alvo ? chamadaDe(cs, c.alvo, c.meio) : null;
        /* a chamada curta e limpa: nem por cima de letra, nem atravessando parede para o cômodo do lado */
        if (ch) v += linhaCruza(ch, u) * 25 + T.forte.corta(ch, 6) * 4;
        if (!best || v < best.v) best = { v: v, cs: cs, ch: ch, d: c.d || null };
      }
      u.em = best;
    }
    /* Quem tem menos escolha primeiro: a cota e a porta (o lugar delas é aquele), o nome do ambiente (só o cômodo), a peça curta, a comprida. Na primeira volta cada
       um só vê os que já têm lugar; nas outras duas, quem escolheu cedo pode melhorar depois que os vizinhos saíram da frente */
    var ORDEM = { cad: 0, cota: 1, esquadria: 2, ambiente: 3, tubo: 4, peca: 5 }, volta;
    U.forEach(function (u, i) { u.i = i; u.em = null; });
    U.sort(function (a, b) { return ORDEM[a.tipo] - ORDEM[b.tipo] || ((a.peca ? a.peca.L : 0) - (b.peca ? b.peca.L : 0)) || a.i - b.i; });
    for (volta = 0; volta < 3; volta++) U.forEach(achar);

    U.forEach(function (u) {
      var t = u.ts[0], b = u.em, P;
      function no(dx, dy) { var P = t.pai, det = P[0] * P[3] - P[1] * P[2] || 1; return "translate(" + n4((P[3] * dx - P[2] * dy) / det) + " " + n4((-P[1] * dx + P[0] * dy) / det) + ") "; }   /* dentro de um grupo girado, o passo volta para o eixo do grupo */
      if (u.grupo) { if (!b.d[0] && !b.d[1]) return; nMov++; trocas.push({ em: u.grupo.ini, tam: 2, txt: '<g transform="translate(' + n4(b.d[0]) + " " + n4(b.d[1]) + ')"' }); }
      else {
        var orig = svg.slice(t.ini, t.fim), abre = svg.slice(t.ini, t.corpo);
        if (b.cs.length === 1 && Math.abs(b.cs[0].cx - t.cx) < 1e-6 && Math.abs(b.cs[0].cy - t.cy) < 1e-6) return;
        nMov++;
        trocas.push({ em: t.ini, tam: t.fim - t.ini, txt: b.cs.map(function (q) { return (q.s && b.cs.length > 1 ? abre + esc(q.s) + "</text>" : orig).replace(/transform="/, 'transform="' + no(q.cx - t.cx, q.cy - t.cy)); }).join("") });
      }
      if (b.ch) {
        nCh++; P = b.ch;
        chamadas += '<line x1="' + n4(P[0]) + '" y1="' + n4(P[1]) + '" x2="' + n4(P[2]) + '" y2="' + n4(P[3]) + '" stroke="#000000" stroke-width="' + (o.pena || 0.8) + '" vector-effect="non-scaling-stroke" class="d2-rotulo-chamada"/>' +
          '<circle cx="' + n4(P[2]) + '" cy="' + n4(P[3]) + '" r="' + n4(0.45 * k) + '" fill="#000000" class="d2-rotulo-ponto"/>';
      }
    });
    /* de trás para a frente: a posição de um pedaço não muda com a troca do seguinte */
    trocas.sort(function (a, b) { return b.em - a.em; }).forEach(function (t) { svg = svg.slice(0, t.em) + t.txt + svg.slice(t.em + t.tam); });
    if (chamadas) svg = svg.replace(/<\/svg>\s*$/, '<g class="d2-letra-chamadas">' + chamadas + "</g></svg>");
    /* o que ainda se toca, medido no desenho PRONTO (e não na conta de cima): é o que a conferência mostra */
    restou = sobrepostos(svg, k);
    return { svg: svg, movidos: nMov, chamadas: nCh, restou: restou };
  }

  /* ⚠ Quem lê o SVG para o PDF (js/svgpdf.js) e para o CAD (js/bimdxf.js) entende UM translate, UM rotate e UM scale por texto. O passo do rótulo entrava
     como um segundo translate na frente do primeiro: a tela mostrava certo e, no papel, o nome da viga caía fora da vista e sumia sem aviso. Aqui os dois viram um.
     O corpo 100 encolhido por scale fica: é ele que evita a letra espaçada na tela (js/desenho2d.js txt) */
  function plano(svg) {
    return String(svg).replace(/<text\b[^>]*>/g, function (tag) {
      var at = tag.slice(5, -1), tr = atr(at, "transform") || "", m, e, x, y, g; if (!/translate\([^)]*\)\s*(translate|rotate\(\s*[-\d.]+[\s,]+[-\d.])/.test(tr)) return tag;
      m = matriz(tr); e = Math.sqrt(m[0] * m[0] + m[1] * m[1]); x = num(atr(at, "x"), 0); y = num(atr(at, "y"), 0); g = n4(Math.atan2(m[1], m[0]) * 180 / Math.PI);
      return tag.replace(/(\s)x="[^"]*"/, '$1x="0"').replace(/(\s)y="[^"]*"/, '$1y="0"').replace(/(\s)transform="[^"]*"/, function (q, sp) {
        return sp + 'transform="translate(' + n4(m[0] * x + m[2] * y + m[4]) + " " + n4(m[1] * x + m[3] * y + m[5]) + ")" + (g ? " rotate(" + g + ")" : "") + " scale(" + Math.round(e * 1e7) / 1e7 + ')"'; });
    });
  }

  /* o que a folha chama: piso e lugar de uma vez */
  function naFolha(svg, o) { var p = piso(svg, o.k), r = arrumar(p.svg, o); r.cresceu = p.cresceu; r.svg = plano(r.svg); return r; }

  /* 3) TABELA da folha: a célula que não cabe na coluna quebra em mais linhas. ⚠ Antes a letra encolhia até caber (Prancha.fonteQueCabe), e na norma ela não pode
        passar de 2,5 mm para baixo. A MESMA conta para a tela, o PDF e o CAD. medir(texto, corpo, negrito) em mm; colunas(b, w, medir) = Prancha.colunasTabela
        → { corpo, passo, cws, linhas: [{ cab, h, cels: [[linha…]] }] } */
  var LINHA = 5, PASSO = 4.3;   /* mm: 5 é a altura de linha com que os blocos de tabela já nascem (js/prancha.js, js/bimvistasdisc.js) */
  function quebrar(t, larg, med, neg) {
    var out = [], at = "";
    function cabe(s) { return med(s, CORPO, neg) <= larg; }
    String(t == null ? "" : t).split(/\s+/).forEach(function (p) {
      var c = at ? at + " " + p : p; if (cabe(c)) { at = c; return; }
      if (at) out.push(at);
      while (p.length > 1 && !cabe(p)) { var n = p.length - 1; while (n > 1 && !cabe(p.slice(0, n))) n--; out.push(p.slice(0, n)); p = p.slice(n); }   /* palavra maior que a coluna: parte, nunca some */
      at = p;
    });
    out.push(at); return out;
  }
  function tabela(b, w, colunas, medir) {
    var med = medir || function (t, h, n) { return largura(String(t), h, n); }, cab = b.cabecalho || [], cws = colunas(b, w, function (t, h, n) { return med(String(t), CORPO, n); });
    function lin(l, ehCab) { var n = 1, cels = cws.map(function (cw, j) { var q = quebrar(l[j], Math.max(1, cw - 1.6), med, ehCab); n = Math.max(n, q.length); return q; }); return { cab: ehCab, h: LINHA + (n - 1) * PASSO, cels: cels }; }
    return { corpo: CORPO, passo: PASSO, cws: cws, linhas: (cab.length ? [lin(cab, true)] : []).concat((b.linhas || []).map(function (l) { return lin(l || [], false); })) };
  }

  var FolhaLetra = { tabela: tabela, MIN_MM: MIN_MM, CORPO: CORPO, ALT: ALT, ler: ler, piso: piso, arrumar: arrumar, sobrepostos: sobrepostos, sobreParede: sobreParede, naFolha: naFolha, plano: plano, bate: bate };
  global.FolhaLetra = FolhaLetra;
  if (typeof module !== "undefined" && module.exports) module.exports = FolhaLetra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
