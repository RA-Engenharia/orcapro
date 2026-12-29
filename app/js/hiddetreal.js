/* =====================================================================
 * hiddetreal.js — OS DETALHES DAS PRANCHAS DO HIDRO COM A PEÇA REAL (motor PURO, ES5, sem DOM). 27/12/2026.
 *
 * O Rogério, com dois desenhos riscados: "FEIO, TODOS FEIO"; "eu quero que mostre o detalhamento da peça real". A caixa de inspeção saía como
 * dois retângulos e um trapézio, e o reservatório redondo como uma caixa quadrada com a boia desenhada como bolinha.
 *
 * ⚠ REGRA DESTE MÓDULO: a peça só entra pela MALHA dela (js/hidcigeo.js, js/biminstgeo.js, a família avaliada), projetada por js/hidpecareal.js.
 *   Sem malha no modelo, a função devolve null e o detalhe não sai: nunca um desenho genérico no lugar. O que se desenha em volta (terreno, areia,
 *   nível d'água) é só o que a ficha manda fazer na obra, sem medida quando a ficha não dá medida.
 *
 *   HidDetReal.caixaTigre(c, q, H)   → { w, h, desenhar(D, x, y) } corte A-A, planta e conjunto separado da caixa de inspeção
 *   HidDetReal.reservatorio…         → cortes e planta da caixa d'água com o barrilete do modelo
 *   H = as ferramentas de desenho da prancha { AP (js/acopranchas.js), br, corSis(sistema) }
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — módulo de DESENHO: mm de papel, cores e proporção de vista. Medida de produto vem da ficha ou da malha; nenhuma norma aqui */
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function PR() { return dep("HidPecaReal", "./hidpecareal.js"); }
  function G() { return dep("HidGeo", "./biminstgeo.js"); }
  function CI() { return dep("HidCI", "./hidcigeo.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function n3(v) { return String(Math.round(v * 1000) / 1000); }
  function hip(a, b) { return Math.sqrt(a * a + b * b); }

  var K = {
    letra: 2.3, entre: 1.45, cota: 7, pena: { solo: 0.3, cota: 0.13, chamada: 0.13 },
    cor: { solo: "#ece5d8", soloTraco: "#9b8f7a", reaterro: "#f6f1e6", areia: "#f4e7b8", areiaPonto: "#a58d3d", cota: "#000000", chamada: "#4a4f55", texto: "#111111",
           pvc: "#93a0ae", pvcCorte: "#66727f", tampa: "#565b61", tampaCorte: "#6d7278", anel: "#26282b", agua: "#d3e8f6", aguaLinha: "#2f7fb5", concreto: "#d9dbde", parede: "#e3e3e3" },
    tubo: 0.29        /* m: até onde o tubo aparece, a partir do eixo da caixa */
  };

  /* ================================================================ FERRAMENTAS */
  function lin(D, x0, y0, x1, y1, cor, mm, cam, extra) { D.add('<line x1="' + n3(x0) + '" y1="' + n3(y0) + '" x2="' + n3(x1) + '" y2="' + n3(y1) + '" stroke="' + cor + '" stroke-width="' + mm + '"' + (extra || "") + ' data-cam="' + (cam || "HID-SIMBOLO") + '"/>'); }
  function poli(D, P, cor, traco, mm, cam) { D.add('<polygon points="' + P.map(function (p) { return n3(p[0]) + "," + n3(p[1]); }).join(" ") + '" fill="' + cor + '"' + (traco ? ' stroke="' + traco + '" stroke-width="' + mm + '" stroke-linejoin="round"' : ' stroke="none"') + ' data-cam="' + (cam || "HID-CONTEXTO") + '"/>'); }
  function dentro(P, x, y) { var d = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) d = !d; } return d; }
  function caixa2(P) { var a = [Infinity, Infinity, -Infinity, -Infinity]; P.forEach(function (p) { a[0] = Math.min(a[0], p[0]); a[1] = Math.min(a[1], p[1]); a[2] = Math.max(a[2], p[0]); a[3] = Math.max(a[3], p[1]); }); return a; }
  /* hachura a 45° recortada no polígono (qualquer forma): traços em grupos de `grupo`, com `salto` entre os grupos */
  function hachura(D, P, passo, cor, mm, grupo, salto) {
    var r = Math.SQRT1_2, ts = P.map(function (q) { return (q[0] + q[1]) * r; }), t0 = Math.min.apply(null, ts), t1 = Math.max.apply(null, ts), k = 0;
    for (var t = Math.ceil(t0 / passo) * passo; t < t1; t += passo) {
      k++; if (grupo && k % (grupo + salto) >= grupo) continue;
      var c = []; for (var i = 0; i < P.length; i++) { var j = (i + 1) % P.length; if ((ts[i] - t) * (ts[j] - t) < 0) { var f = (t - ts[i]) / (ts[j] - ts[i]); c.push([P[i][0] + (P[j][0] - P[i][0]) * f, P[i][1] + (P[j][1] - P[i][1]) * f]); } }
      c.sort(function (a, b) { return a[0] - b[0]; });
      for (i = 0; i + 1 < c.length; i += 2) lin(D, c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], cor, mm, "HID-CONTEXTO");
    }
  }
  /* pontilhado (areia, terra solta): sempre no mesmo lugar, num caminho só */
  function pontos(D, P, passo, r, cor) {
    var b = caixa2(P), d = "", s = 7, y, x, i = 0; function ale() { s = (s * 16807) % 2147483647; return s / 2147483647; }
    for (y = b[1] + passo / 2; y < b[3]; y += passo) for (x = b[0] + passo / 2 + (i++ % 2) * passo / 2; x < b[2]; x += passo) { var px = x + (ale() - 0.5) * passo * 0.7, py = y + (ale() - 0.5) * passo * 0.7, rr = r * (0.7 + ale() * 0.6); if (dentro(P, px, py) && dentro(P, px + r, py + r) && dentro(P, px - r, py - r)) d += "M" + n3(px - rr) + " " + n3(py) + "L" + n3(px) + " " + n3(py - rr) + "L" + n3(px + rr) + " " + n3(py) + "L" + n3(px) + " " + n3(py + rr) + "Z"; }
    if (d) D.add('<path d="' + d + '" fill="' + cor + '" stroke="none"/>');
  }
  /* cota simples: linha, tique a 45° e as linhas de chamada a partir da peça (deO = onde a chamada começa) */
  function tique(D, x, y) { lin(D, x - 0.75, y + 0.75, x + 0.75, y - 0.75, K.cor.cota, 0.25, "HID-COTA"); }
  /* ⚠ todo ponto leva o risco que marca onde a medida começa e termina, 2,5 mm para o lado da peça e 1,5 mm além da linha: o mesmo da planta (pedido 234, 28/12/2026) */
  function cotasH(D, xs, y, ts, h, deO) {
    lin(D, xs[0] - 1, y, xs[xs.length - 1] + 1, y, K.cor.cota, K.pena.cota, "HID-COTA");
    xs.forEach(function (x, i) { tique(D, x, y); var o = Array.isArray(deO) ? deO[i] : deO; if (o == null || Math.abs(y - o) < 2.5) o = o == null || y >= o ? y - 2.5 : y + 2.5; lin(D, x, o, x, y + (y > o ? 1.5 : -1.5), K.cor.cota, K.pena.cota, "HID-COTA"); });
    ts.forEach(function (t, i) { if (t) D.texto((xs[i] + xs[i + 1]) / 2, y - 0.7, t, h, { al: "C", attr: D._cotaAttr }); });
  }
  function cotasV(D, ys, x, ts, h, deO, larg) {
    lin(D, x, ys[0] - 1, x, ys[ys.length - 1] + 1, K.cor.cota, K.pena.cota, "HID-COTA");
    ys.forEach(function (y, i) { tique(D, x, y); var o = Array.isArray(deO) ? deO[i] : deO; if (o == null || Math.abs(x - o) < 2.5) o = o == null || x <= o ? x + 2.5 : x - 2.5; lin(D, o, y, x + (x > o ? 1.5 : -1.5), y, K.cor.cota, K.pena.cota, "HID-COTA"); });
    ts.forEach(function (t, i) { if (!t) return; var L = ys[i + 1] - ys[i], ym = (ys[i] + ys[i + 1]) / 2; if (L > larg(t, h) + 1.4) D.texto(x - 0.7, ym, t, h, { al: "C", rot: -90, attr: D._cotaAttr }); else D.texto(x - 1.3, ym + h * 0.36, t, h, { al: "D", attr: D._cotaAttr }); });
  }
  /* CHAMADAS: o ponto na peça, a linha fina e o texto numa coluna ao lado, na ordem da altura (as linhas não se cruzam) */
  function chamadas(D, its, xT, lado, yMin, yMax, h, w, quebrar) {
    var L = its.map(function (it) { return { p: it.p, ls: quebrar(it.t, h, w), sub: it.sub ? quebrar(it.sub, h * 0.88, w) : [] }; }), ent = h * 1.1;
    L.forEach(function (q) { q.a = q.ls.length * h * K.entre + q.sub.length * h * 0.88 * K.entre; }); L.sort(function (a, b) { return a.p[1] - b.p[1] || a.p[0] - b.p[0]; });
    var tot = L.reduce(function (s, q) { return s + q.a + ent; }, -ent), y = yMin, i; if (tot > yMax - yMin) ent = Math.max(0.6, ent - (tot - (yMax - yMin)) / Math.max(1, L.length - 1));
    L.forEach(function (q) { q.y = Math.max(y, q.p[1] - h * 0.8); y = q.y + q.a + ent; });
    /* a coluna que passou do fim sobe em bloco, sem um texto entrar no outro */
    var lim = yMax; for (i = L.length - 1; i >= 0; i--) { if (L[i].y + L[i].a > lim) L[i].y = lim - L[i].a; lim = L[i].y - ent; }
    L.forEach(function (q) {
      var s = lado === "E" ? -1 : 1, yl = q.y + h * 0.62, xj = xT - s * 4, al = s < 0 ? "D" : "E", yy = q.y;
      lin(D, q.p[0], q.p[1], xj, yl, K.cor.chamada, K.pena.chamada, "HID-COTA"); lin(D, xj, yl, xT - s * 1, yl, K.cor.chamada, K.pena.chamada, "HID-COTA"); D.ponto(q.p[0], q.p[1], 0.45, K.cor.chamada);
      q.ls.forEach(function (t) { D.texto(xT, yy + h, t, h, { al: al }); yy += h * K.entre; });
      q.sub.forEach(function (t) { D.texto(xT, yy + h * 0.88, t, h * 0.88, { al: al, cor: "#5b6470" }); yy += h * 0.88 * K.entre; });
    });
    return L.length ? L[L.length - 1].y + L[L.length - 1].a : yMin;
  }
  /* NÍVEIS À ESQUERDA, à moda do corte de obra: linha fina na altura exata, texto em cima da linha; as que levam cota seguem até a cadeia, que fica por fora (nenhuma linha passa sobre número) */
  function niveisEsq(D, its, xTxt, xCota, h) {
    var y = -Infinity; its.sort(function (a, b) { return a.p[1] - b.p[1]; }).forEach(function (n) {
      var yl = Math.max(n.p[1], y + h * 1.45); y = yl; var xi = n.cota ? xCota - 1 : xTxt;
      if (yl === n.p[1]) lin(D, xi, yl, n.p[0], yl, K.cor.cota, K.pena.cota, "HID-COTA"); else { lin(D, xi, yl, n.p[0] - 5, yl, K.cor.cota, K.pena.cota, "HID-COTA"); lin(D, n.p[0] - 5, yl, n.p[0], n.p[1], K.cor.cota, K.pena.cota, "HID-COTA"); }
      D.texto(xTxt, yl - 0.7, n.t, h, {}); n.yl = yl;
    });
  }
  function nivel(D, x, y, t, h, lado) {   /* o triângulo de nível com o texto ao lado */
    var s = lado === "E" ? -1 : 1; poli(D, [[x, y], [x - 1.1, y - 1.9], [x + 1.1, y - 1.9]], "#ffffff", K.cor.cota, 0.18, "HID-COTA"); poli(D, [[x, y], [x, y - 1.9], [x + 1.1, y - 1.9]], K.cor.cota, null, 0, "HID-COTA");
    D.texto(x + s * 1.9, y - 0.7, t, h, { al: s < 0 ? "D" : "E" });
  }
  function malhaDe(p, extra) { var m = { id: p.id || p.papel, pos: Array.prototype.slice.call(p.malha.pos), idx: Array.prototype.slice.call(p.malha.idx), cor: p.cor }; for (var k in extra || {}) m[k] = extra[k]; return m; }
  function clareia(cor, f) { var v = parseInt(String(cor).slice(1), 16), c = [(v >> 16) & 255, (v >> 8) & 255, v & 255].map(function (x) { return Math.max(0, Math.min(255, Math.round(f > 0 ? x + (255 - x) * f : x * (1 + f)))); }); return "#" + c.map(function (x) { return (x < 16 ? "0" : "") + x.toString(16); }).join(""); }

  /* ================================================================ CAIXA DE INSPEÇÃO TIGRE DN 100 */
  /* os tubos ligados à caixa, como o 3D os acha (ligações da rede) */
  function ligadosDe(c, q) {
    var porId = {}, R = c.rede || {}; arr(R.trechos).forEach(function (t) { porId[t.id] = t; });
    return arr(R.ligacoes).filter(function (l) { return l.tipo === "peca" && l.alvo === q.id; }).map(function (l) {
      var t = porId[l.trecho]; if (!t) return null;
      function dist(p) { return Math.sqrt((p.x - l.x) * (p.x - l.x) + (p.y - l.y) * (p.y - l.y) + (p.z - l.z) * (p.z - l.z)); }
      var lado = dist(t.p1) <= dist(t.p2) ? 0 : 1, e = lado ? t.p2 : t.p1, f = lado ? t.p1 : t.p2, dh = hip(f.x - e.x, f.z - e.z);
      if (!(dh > 0.05)) return null;
      return { t: t, trecho: t.id, lado: lado, dn: t.dn, ponto: e, fim: f, dir: [f.x - e.x, f.y - e.y, f.z - e.z], h: [(f.x - e.x) / dh, 0, (f.z - e.z) / dh], dh: dh, saida: f.y < e.y - 1e-4 };
    }).filter(Boolean);
  }
  function ang(a, b) { return a[0] * b[0] + a[2] * b[2]; }
  /* entre as caixas do projeto, a que melhor mostra o corte: entrada e saída no mesmo eixo e, entre elas, a mais funda */
  function escolheCaixa(c, caixas) {
    var melhor = null; arr(caixas).forEach(function (q) {
      var L = ligadosDe(c, q), s = L.filter(function (l) { return l.saida; })[0]; if (!s) return;
      var al = L.reduce(function (m, l) { return l === s ? m : Math.max(m, -ang(l.h, s.h)); }, -1), nota = (al > 0.97 ? 10 : al > -0.5 ? 5 : 0) + num(q.prof, 0);
      if (!melhor || nota > melhor.nota) melhor = { q: q, lig: L, saida: s, nota: nota };
    });
    return melhor;
  }
  function cenaCaixa(c, q, lig, saida, H) {
    var P = PR(), g = null, Ge = G(), HC = CI(); if (!P || !Ge || !HC) return null;
    try { g = HC.geo(q, lig, { lod: "perto", separado: true, detalhe: true }); } catch (e) { g = null; }
    if (!g || !arr(g.partes).some(function (p) { return p.id === "corpo"; })) return null;
    var F = HC.ficha("tigre"), por = {}; g.partes.forEach(function (p) { if (p.id) por[p.id] = p; });
    var cc = Ge.cotasConexao("pvc_esgoto", "luva", F.corpo.dnSaida), ri = (cc.de / 2 - num(cc.e, 1.8)) / 1000, ro = cc.de / 2000, Lb = F.corpo.bocaABoca / 2000, Ls = Lb - cc.pb / 1000, yc = saida.ponto.y, r = { ficha: F, geo: g, ri: ri, ro: ro, yEixo: yc, topo: q.y, fundo: q.y - num(q.prof, 0), Lb: Lb, tubos: [] };
    /* as ligações em volta: o lado do observador é o que não tem tubo de lado (o tubo que chega de lado aparece atrás do plano) */
    var u = saida.h, d = [-u[2], 0, u[0]], lat = lig.filter(function (l) { return l !== saida && Math.abs(ang(l.h, u)) < 0.7; });   /* d = u × (0,1,0) */
    if (lat.length && ang(lat[0].h, d) > 0) { u = [-u[0], 0, -u[2]]; d = [-d[0], 0, -d[2]]; }
    r.base = { u: u, v: [0, -1, 0], d: d }; r.centro = [q.x, q.z]; r.d0 = q.x * d[0] + q.z * d[2]; r.uc = q.x * u[0] + q.z * u[2];
    r.partes = por; r.prol = arr(g.extras);
    var ch = Math.round((cc.pb || 45)) / 1000;
    lig.forEach(function (l) {
      var i0 = Ls, i1 = Math.min(K.tubo, l.dh), k0 = i0 / l.dh, k1 = i1 / l.dh, e = l.ponto, a = { x: e.x + l.dir[0] * k0, y: e.y + l.dir[1] * k0, z: e.z + l.dir[2] * k0 }, b = { x: e.x + l.dir[0] * k1, y: e.y + l.dir[1] * k1, z: e.z + l.dir[2] * k1 }, tt = {};
      for (var k in l.t) tt[k] = l.t[k]; tt.p1 = a; tt.p2 = b;
      var tg = null; try { tg = Ge.tubo(tt, { recuo1: 0, recuo2: 0, livre2: true, lod: "perto" }); } catch (e2) { tg = null; } if (!tg) return;
      r.tubos.push({ l: l, malha: { pos: Array.prototype.slice.call(tg.partes[0].malha.pos), idx: Array.prototype.slice.call(tg.partes[0].malha.idx) } });
    });
    r.bolsa = ch; return r;
  }
  /* a PEÇA COM A COR DA FOTO (js/hidacabamento.js LUZ): corpo, tampa e o escuro dos sulcos e do fundo das bocas, com a mesma luz da miniatura */
  function peleCaixa(luz, id) { return { luz: luz, papel: id === "tampa" ? "tampa" : id === "furos" || id === "sulcos" ? "escuro" : "corpo" }; }
  /* a cor REAL do produto (js/biminstgeo.js aparencia): nos detalhes o tubo sai marrom, branco, cinza ou bege, como na obra; a planta e o isométrico seguem na cor do sistema */
  function corProduto(t, papel) { var Ge = G(), a = Ge && Ge.aparencia ? Ge.aparencia(t && t.material, t && t.sistema, papel) : null; return a && a.cor ? a.cor : "#9aa0a6"; }
  /* as malhas do corte e das vistas. A malha já é a peça oca (parede de 3,5 mm, furos e bocas abertos, meia-cana no fundo, porta-tampa com a abertura): o corte é a seção dela, sem remendo */
  function malhasCaixa(r, corTubo, corte) {
    var P = PR(), C = K.cor, out = [], g = r.partes, L = "caixa_inspecao";
    var topoCorpo = -Infinity; (function (ps) { for (var i = 1; i < ps.length; i += 3) topoCorpo = Math.max(topoCorpo, ps[i]); })(g.corpo.malha.pos); r.topoCorpo = topoCorpo; r.fundoReal = P.caixaDe([{ pos: g.corpo.malha.pos }]).y0;
    function longe(m) { var c = P.caixaDe([m]); return Math.abs(((c.x0 + c.x1) / 2) * r.base.d[0] + ((c.z0 + c.z1) / 2) * r.base.d[2] - r.d0) > 0.05; }
    Object.keys(g).forEach(function (id) {
      var o = { tinta: peleCaixa(L, id), ordem: { corpo: 3, bocais: 3, aneis: 6, "porta-tampa": 7, tampa: 8 }[id] || 2, corCorte: id === "tampa" ? C.tampaCorte : C.pvcCorte };
      if (id === "aneis") { o.tinta = null; o.cor = C.anel; o.corCorte = C.anel; o.soCorte = corte; }   /* no corte, só a seção do anel: a borracha comprimida atravessava o tubo e riscava ele de preto */
      if (corte && (id === "corpo" || id === "bocais")) o.grupo = "corpo";   /* injetados numa peça só: a seção é a da união */
      if (id === "sulcos" || id === "furos") { o.semSombra = true; o.semLinha = true; }
      if (id === "tampa") o.recebe = false;   /* a tampa da foto é lisa, de um tom só: com a sombra por vértice, dois cantos escuros pintavam um triângulo nela */
      if (id === "sulcos") o.porCima = true;   /* ranhura de 2 mm: na malha de pixels da folha saía tracejada */
      if (corte && id === "sulcos") return;
      var m = malhaDe(g[id], o);
      if (corte && id === "furos") { P.componentes(m).filter(longe).forEach(function (k) { out.push(P.abre(k, 1.07)); }); return; }   /* o fundo escuro só nas bocas que ficam atrás; nas do plano de corte o caminho da água está aberto */
      out.push(m);
    });
    r.prol.forEach(function (p) { out.push(malhaDe(p, { id: "prolongador", tinta: peleCaixa(L, "corpo"), corCorte: C.pvcCorte, ordem: 5 })); });
    r.tubos.forEach(function (t) { var cor = corTubo || corProduto(t.l.t); out.push({ id: "tubo", pos: t.malha.pos, idx: t.malha.idx, cor: cor, corCorte: clareia(cor, -0.25), ordem: 9, recebe: false, frente: 0.004 });   /* 4 mm à frente na conta de quem tapa quem: o tubo inclinado (1%) encosta na bolsa e as nervuras dela riscavam ele */ });
    return P.sombrear(out, r.base, corte ? r.d0 : null);
  }
  /* tabela simples: cab = [textos], ls = [[…]], w = largura; devolve o y de baixo */
  function tabela(D, x, y, w, cab, ls, h, larg) {
    var nC = cab.length, lg = cab.map(function (t, i) { return ls.reduce(function (m, l) { return Math.max(m, larg(txt(l[i]), h)); }, larg(t, h)) + 2.4; }), so = lg.reduce(function (a, b) { return a + b; }, 0), lh = h * 1.95, i, j, xs = [x];
    lg.forEach(function (v) { xs.push(xs[xs.length - 1] + v + (w - so) / nC); });
    poli(D, [[x, y], [x + w, y], [x + w, y + lh], [x, y + lh]], "#eef1f4", null, 0, "HID-TITULO");
    for (j = 0; j <= ls.length + 1; j++) lin(D, x, y + j * lh, x + w, y + j * lh, "#8a9097", 0.13, "HID-TITULO");
    for (i = 0; i <= nC; i++) lin(D, xs[i], y, xs[i], y + (ls.length + 1) * lh, "#8a9097", 0.13, "HID-TITULO");
    [cab].concat(ls).forEach(function (l, k) { l.forEach(function (t, q) { D.texto((xs[q] + xs[q + 1]) / 2, y + (k + 0.67) * lh, txt(t), h, { al: "C" }); }); });
    return y + (ls.length + 1) * lh;
  }
  /* o DETALHE: corte A-A na 1:5 com o assentamento, a planta e o conjunto separado na 1:10. Precisa de ~235 mm de largura */
  function caixaTigre(c, caixas, H, o) {
    var P = PR(), E = escolheCaixa(c, caixas); if (!E || !P) return null;
    var r = cenaCaixa(c, E.q, E.lig, E.saida, H); if (!r) return null;
    var h = o.h, F = r.ficha, br = H.br, larg = H.larg, corT = null, k = 200, kp = 100, W = o.w, wCota = 15, wCorte = 2 * K.tubo * k, wDir = 62, wTxt = W - wCota - wCorte - wDir - 8, soloL = 0.012;   // 1:5 e 1:10 em mm de papel por metro
    if (wTxt < 34) return null;
    var areia = 0.05, abaixo = 0.035, acima = 0.012, J = { u0: r.uc - K.tubo, u1: r.uc + K.tubo, v0: r.fundo - 0.004, v1: r.topo + 0.004 };
    var vc = P.vista(malhasCaixa(r, corT, true), { base: r.base, corteD: r.d0, k: k, px: 9, janela: J });
    var hSolo = (r.topo - r.fundo + areia + abaixo) * k, topoC = 12, yFim = topoC + acima * k + hSolo + 15;
    /* planta: a mesma peça vista de cima, com a saída para o mesmo lado do corte */
    var mp = malhasCaixa(r, corT, false), bP = { u: r.base.u, v: [-r.base.d[0] * -1, 0, -r.base.d[2] * -1], d: [0, 1, 0] }, jP = P.janelaDe(mp, { base: bP }, 0.004), vp = P.vista(mp, { base: bP, k: kp, px: 11, janela: jP });
    /* o conjunto separado, na ordem de montagem */
    var sep = 0.085, ax = P.axono(Math.PI / 5.2, Math.PI / 6.4), conj = [], marcas = [];
    function peca(ids, dy, nome) { var L = []; ids.forEach(function (m) { if (m) L.push(P.move(m, 0, dy, 0)); }); conj = conj.concat(L); marcas.push({ L: L, nome: nome }); }
    var np = r.prol.length, porId = {}, prolM = [];
    malhasCaixa(r, corT, false).forEach(function (m) { if (m.id === "tubo") return; if (r.partes[m.id]) porId[m.id] = m; else prolM.push(m); });
    /* cada parte leva a sombra de contato do SEU grupo (separadas, uma não escurece a outra) */
    function so(ids) { return P.sombrear(ids.map(function (id) { return porId[id]; }).filter(Boolean)); }
    peca(so(["corpo", "bocais", "aneis", "furos"]), 0, "Corpo");
    prolM.forEach(function (m, i) { peca(P.sombrear([m]), sep * (i + 1), "Prolongador"); });
    peca(so(["porta-tampa"]), sep * (np + 1), "Porta-tampa"); peca(so(["tampa", "sulcos"]), sep * (np + 2), "Tampa");
    conj.forEach(function (m, i) { m.ordem = i; });
    var jE = P.janelaDe(conj, { base: ax }, 0.004), kE = Math.min(kp, wDir / (jE.u1 - jE.u0)), ve = P.vista(conj, { base: ax, k: kE, px: 11, janela: jE });
    var hTot = Math.max(yFim, ve.h + vp.h + 24);
    function desenhar(D, x, y) {
      var X0 = x + wCota, Y0 = y + topoC + acima * k, Xc = X0 + K.tubo * k; function X(u) { return X0 + (u - J.u0) * k; } function Y(v) { return Y0 + (r.topo - v) * k; }
      /* terreno, vala com reaterro e a camada de areia */
      var yB = Y(r.fundo - areia - abaixo), xa = X(J.u0), xb = X(J.u1), vala = (r.Lb + 0.018), va = X(r.uc - vala), vb = X(r.uc + vala), yA = Y(r.fundo - areia), yF = Y(r.fundoReal), P0 = [[xa, Y0], [xb, Y0], [xb, yB], [xa, yB]];
      poli(D, P0, K.cor.solo, null, 0); hachura(D, [[xa, Y0], [va, Y0], [va, yA], [vb, yA], [vb, Y0], [xb, Y0], [xb, yB], [xa, yB]], 1.15, K.cor.soloTraco, 0.1, 3, 2);
      poli(D, [[va, Y0], [vb, Y0], [vb, yF], [va, yF]], K.cor.reaterro, null, 0); pontos(D, [[va, Y0], [vb, Y0], [vb, yF], [va, yF]], 2.6, 0.17, K.cor.soloTraco);
      poli(D, [[va, yF], [vb, yF], [vb, yA], [va, yA]], K.cor.areia, null, 0); pontos(D, [[va, yF], [vb, yF], [vb, yA], [va, yA]], 1.05, 0.15, K.cor.areiaPonto);
      lin(D, va, Y0, va, yA, K.cor.soloTraco, 0.2); lin(D, vb, Y0, vb, yA, K.cor.soloTraco, 0.2); lin(D, va, yA, vb, yA, K.cor.soloTraco, 0.2); lin(D, va, yF, vb, yF, K.cor.soloTraco, 0.13);
      lin(D, xa, Y0, X(r.uc - F.tampa.ladoTopo / 2000), Y0, "#111111", 0.4); lin(D, X(r.uc + F.tampa.ladoTopo / 2000), Y0, xb, Y0, "#111111", 0.4);
      P.desenhar(D, vc, X0, Y(J.v1), { penaCorte: 0.2, pena: 1, hachura: function (A) { hachura(D, A, 1.0, "#e8eaec", 0.1); } });
      /* eixo do tubo e o sentido do escoamento */
      var ye = Y(r.yEixo), sg = E.saida.h[0] * r.base.u[0] + E.saida.h[2] * r.base.u[2] > 0 ? 1 : -1;
      [[X(r.uc) - sg * (K.tubo * k - 4), 1], [X(r.uc) + sg * (r.Lb * k - 6), 1]].forEach(function (q) { lin(D, q[0], ye, q[0] + sg * 7, ye, "#ffffff", 0.35); poli(D, [[q[0] + sg * 9.4, ye], [q[0] + sg * 6.8, ye - 0.9], [q[0] + sg * 6.8, ye + 0.9]], "#ffffff", null, 0, "HID-SIMBOLO"); });
      /* cotas fora da peça */
      var A = F.tampa, D2 = F.corpo.diam / 2000, a2 = A.ladoBase / 2000, t2 = A.ladoTopo / 2000, yc1 = Y0 - acima * k - 3.6;
      cotasH(D, [X(r.uc - a2), X(r.uc + a2)], yc1 - 4.6, [String(A.ladoBase)], h, Y0 - 1.2); cotasH(D, [X(r.uc - t2), X(r.uc + t2)], yc1, [String(A.ladoTopo)], h, Y0 - 0.6);
      cotasH(D, [X(r.uc - D2), X(r.uc + D2)], yB + 5, ["Ø " + F.corpo.diam], h, yB + 0.8); cotasH(D, [X(r.uc - r.Lb), X(r.uc + r.Lb)], yB + 9.8, [String(F.corpo.bocaABoca)], h, yB + 0.8);
      var pr = Math.round((r.topo - r.fundo) * 1000), al = F.corpo.alt, tp = A.alt, meio = pr - al - tp, ys = [Y0, Y0 + tp / 1000 * k], ts = [String(tp)]; if (meio > 0.5) { ys.push(Y(r.topoCorpo)); ts.push(String(meio)); } ys.push(yF); ts.push(String(al));
      cotasV(D, ys, X0 - 3.2, ts, h, xa - 0.6, larg); cotasV(D, [Y0, yF], X0 - 9.6, [String(pr)], h, null, larg);
      /* chamadas à direita, na ordem da altura */
      var xT = X0 + wCorte + 9, u = r.uc, dir = sg > 0, saiD = br(-(E.saida.ponto.y - r.topo) + r.ri, 2), ent = E.lig.filter(function (l) { return l !== E.saida; })[0];
      function decl(l) { var d = l.dh > 0 ? Math.abs(l.dir[1]) / l.dh * 100 : 0; return d > 0.05 ? ", i = " + br(d, 1) + "%" : ""; }
      var its = [{ p: [X(u + t2 * 0.62), Y0 + 2.6], t: "Tampa reforçada " + A.ladoTopo + " x " + A.ladoTopo + " mm", sub: "cód. " + A.codigo + ", nivelada com o terreno" },
        { p: [X(u + a2) - 1.6, Y0 + 0.041 * k], t: "Porta-tampa " + A.ladoBase + " x " + A.ladoBase + " mm" }];
      if (r.prol.length) its.push({ p: [X(u + 0.1485), Y((r.topo - A.alt / 1000 + r.topoCorpo) / 2)], t: "Prolongador DN 300 cortado em " + meio + " mm", sub: "cód. " + F.prolongadores[0].codigo });
      its.push({ p: [X(u + vala - 0.02), Y(r.topo - 0.09)], t: "Reaterro bem compactado em volta" });
      var tD = dir ? E.saida : ent, tE = dir ? ent : E.saida;
      its.push({ p: [X(u + 0.2005), Y(r.yEixo + r.ro + 0.008)], t: "Bolsa DN 100 com anel de borracha" });
      if (tD) its.push({ p: [X(u + K.tubo) - 3, Y(r.yEixo - r.ro * 0.55)], t: (tD === E.saida ? "Saída" : "Entrada") + " DN " + tD.dn + decl(tD), sub: tD === E.saida ? "fundo do tubo a " + saiD + " m do terreno" : null });
      its.push({ p: [X(u + 0.08), Y(r.yEixo - r.ri * 0.72)], t: "Calha em meia-cana no fundo" }, { p: [X(u + D2 * 0.94), yF - 1.4], t: "Corpo Ø " + F.corpo.diam + " mm, 4 bocas DN " + F.corpo.dnSaida, sub: "cód. " + F.corpo.codigo }, { p: [X(u + 0.17), Y(r.fundo - areia * 0.55)], t: "Camada de areia compactada" }, { p: [xb - 5, yB - 2.6], t: "Terreno natural" });
      chamadas(D, its, xT, "D", y + 3, y + yFim - 2, h, wTxt - 4, H.quebrar);
      if (tE) {   /* a entrada: três linhas curtas no reaterro, entre a vala e o corpo */
        var yE = Y(r.yEixo + 0.066) - 5, xE = va + 1.4, lE = [tE === E.saida ? "Saída" : "Entrada", "DN " + tE.dn, decl(tE).replace(/^, /, "")].filter(Boolean);
        lE.forEach(function (t, i) { D.texto(xE, yE - (lE.length - 1 - i) * h * K.entre, t, h, {}); });
        lin(D, xE + 1, yE + 0.9, X0 + 5.5, Y(r.yEixo + r.ro * 0.6), K.cor.chamada, K.pena.chamada, "HID-COTA"); D.ponto(X0 + 5.5, Y(r.yEixo + r.ro * 0.6), 0.45, K.cor.chamada);
      }
      D.texto(Xc, y + yFim - 0.6, "CORTE A-A  " + txt(E.q.nome) + "  1:5  (mm)", h, { al: "C" });
      /* o conjunto separado e a planta */
      var xD = x + W - wDir, xe = xD + (wDir - ve.w) / 2; P.desenhar(D, ve, xe, y, { pena: 0.9 });
      D.texto(xD + wDir / 2, y + ve.h + 3.4, "CONJUNTO SEPARADO  1:" + Math.round(1000 / kE), h, { al: "C" });
      var yP = y + ve.h + 8, xP = xD + (wDir - vp.w) / 2; P.desenhar(D, vp, xP, yP, { pena: 0.9 });
      var yCt = yP + vp.Y(E.q.x * bP.v[0] + E.q.z * bP.v[2]); [[xP - 5.5, 1], [xP + vp.w + 5.5, -1]].forEach(function (q) { lin(D, q[0], yCt, q[0] + q[1] * 4, yCt, "#111111", 0.4); poli(D, [[q[0], yCt - 2.6], [q[0] - 1, yCt], [q[0] + 1, yCt]], "#111111", null, 0, "HID-SIMBOLO"); D.texto(q[0], yCt + h * 1.2, "A", h, { al: "C" }); });
      D.texto(xD + wDir / 2, yP + vp.h + 3.4, "PLANTA  1:10", h, { al: "C" });
    }
    return { w: W, h: hTot, caixa: E.q, ficha: F, desenhar: desenhar };
  }
  /* ================================================================ CAIXA SIFONADA DO PROJETO (28/12/2026) */
  /* O Rogério: "todo o detalhamento que tiver [...] que mostre o detalhamento da peça real". Aqui havia um esquema de retângulos com os ramais verdes. A peça que o 3D monta
     (js/biminstgeo.js, com o prolongador na cota da tubulação) é cortada no plano da saída: porta-grelha, grelha, prolongador, corpo, copo do sifão, a água parada e os ramais nos DN
     do projeto; em volta, o piso, o contrapiso e a laje do modelo (sem laje ali, o solo). Parede de `parede` mm no corte: proporção de desenho (o motor entrega o corpo cheio) */
  var CS = { escalas: [2, 2.5, 5, 10], estreita: 5, jan: 0.2, sobra: 0.04, parede: 2.5, acab: 0.01, contra: 0.05, agua: "#8ecbf0" };   // hid:ok denominadores de escala e mm/m de desenho (nenhuma cota de produto)
  function escolheSifonada(c) {
    var L = arr(c.rede && c.rede.pecas).filter(function (q) { return q.peca === "caixa_sifonada"; }), melhor = null;
    L.forEach(function (q) { var l = ligadosDe(c, q), nota = l.length + (l.some(function (x) { return x.saida; }) ? 10 : 0); if (!melhor || nota > melhor.nota) melhor = { q: q, lig: l, nota: nota }; });
    return melhor;
  }
  /* só o corpo do ramal fora da caixa: o motor começa cada boca no eixo (a haste fica escondida dentro do corpo no 3D); no corte ela atravessaria a água */
  function foraDoCorpo(m, cx, cz, r) {
    var P = PR(); return P.componentes(m).map(function (q) {
      var sx = 0, sz = 0, n = q.pos.length / 3, i; for (i = 0; i < n; i++) { sx += q.pos[i * 3] - cx; sz += q.pos[i * 3 + 2] - cz; }
      var L = hip(sx, sz) || 1, ux = sx / L, uz = sz / L, o = {}, k; for (k in q) o[k] = q[k]; o.pos = q.pos.slice();
      for (i = 0; i < n; i++) { var a = (o.pos[i * 3] - cx) * ux + (o.pos[i * 3 + 2] - cz) * uz; if (a < r) { o.pos[i * 3] += ux * (r - a); o.pos[i * 3 + 2] += uz * (r - a); } } return o;
    });
  }
  /* 29/12/2026 ("a planta dela está pequena, torta e confusa"): o corte passa PELA SAÍDA. Os ramais giram em torno do eixo da caixa até a saída ficar deitada para a
     direita — ela sai em verdadeira grandeza no corte, a planta fica em projeção direta embaixo dele, e o ângulo entre os ramais continua o do modelo */
  function girada(q, lig) {
    var sai = lig.filter(function (l) { return l.saida; })[0] || lig[0]; if (!sai) return lig;
    var co = sai.h[0], se = sai.h[2], n = hip(co, se) || 1; co /= n; se /= n;
    function g(x, z) { return [x * co + z * se, z * co - x * se]; }
    return lig.map(function (l) {
      var o = {}, k; for (k in l) o[k] = l[k]; var h = g(l.h[0], l.h[2]), d = g(l.dir[0], l.dir[2]), p = g(l.ponto.x - q.x, l.ponto.z - q.z);
      o.h = [h[0], l.h[1], h[1]]; o.dir = [d[0], l.dir[1], d[1]]; o.ponto = { x: q.x + p[0], y: l.ponto.y, z: q.z + p[1] }; return o;
    });
  }
  function cenaSifonada(c, q, lig, alc) {
    var P = PR(), Ge = G(); if (!P || !Ge || !Ge.peca) return null;
    var lg = lig.map(function (l) { return { trecho: l.trecho, lado: l.lado, dir: l.dir, dn: l.dn, ponto: l.ponto }; }), g = null, cp = null;
    try { g = Ge.peca(q, lg, { lod: "perto" }); cp = Ge.corpoPeca(q, lg); } catch (e) { g = null; }
    if (!g || !cp || !g.partes.length) return null;
    var H = cp.cotas.alt / 1000, D = cp.diam / 1000, rb = D / 2, par = CS.parede / 1000, saida = lig.filter(function (l) { return l.saida; })[0] || lig[0] || null;
    var hx = saida ? saida.h[0] : 1, hz = saida ? saida.h[2] : 0, eixo = Math.abs(hx) >= Math.abs(hz) ? "z" : "x";
    var r = { q: q, g: g, corpo: cp, lig: lig, saida: saida, eixo: eixo, H: H, D: D, rb: rb, par: par, base: cp.base, topo: q.y, desce: cp.desce, tubos: [] };
    r.u = function (p) { return eixo === "z" ? p.x : -p.z; }; r.uc = r.u(q); r.sg = saida && (eixo === "z" ? hx : -hz) < 0 ? -1 : 1;
    var porta = {}; arr(g.portas).forEach(function (p) { porta[p.trecho] = p; });
    lig.forEach(function (l) {
      var p = porta[l.trecho], ini = p && p.raio != null ? p.raio : rb, fim = Math.min((alc || CS.jan) - 0.002, l.dh); if (!(fim > ini)) return;
      var e = l.ponto, a = { x: e.x + l.h[0] * ini, y: e.y + l.dir[1] * ini / l.dh, z: e.z + l.h[2] * ini }, b = { x: e.x + l.h[0] * fim, y: e.y + l.dir[1] * fim / l.dh, z: e.z + l.h[2] * fim }, tt = {}, k;
      for (k in l.t) tt[k] = l.t[k]; tt.p1 = a; tt.p2 = b;
      var tg = null, cc = null; try { tg = Ge.tubo(tt, { recuo1: 0, recuo2: 0, livre2: true, lod: "perto" }); cc = Ge.cotasConexao("pvc_esgoto", "luva", l.dn); } catch (e2) { tg = null; } if (!tg) return;
      var od = cc && cc.od ? Math.min(cc.od, num(cc.de, l.dn)) : l.dn;
      r.tubos.push({ l: l, od: od / 1000, ri: (od / 2 - num(cc && cc.e, 1.6)) / 1000, y: a.y, decl: Math.abs(l.dir[1]) / l.dh * 100, malha: { pos: Array.prototype.slice.call(tg.partes[0].malha.pos), idx: Array.prototype.slice.call(tg.partes[0].malha.idx) } });
    });
    r.sai = r.tubos.filter(function (t) { return t.l === saida; })[0] || null;
    r.nivel = r.sai ? r.sai.y - r.sai.ri : null;   /* a água parada: até a geratriz de baixo da saída (a peça não segura mais do que isso) */
    return r;
  }
  function malhasSifonada(r, corte) {
    var P = PR(), cor = corProduto(r.saida ? r.saida.t : { material: "pvc", sistema: "esgoto" }, "conexao"), out = [], q = r.q, mm = function (v) { return v / 1000; };
    var ri = r.rb - r.par, yCorpo = r.topo - r.H + r.desce, topoCorpo = r.base + r.H - mm(12), topoG = r.topo - r.H, uc = r.uc;
    function ab(u0, u1, v0, v1) { return { u0: u0, u1: u1, v0: v0, v1: v1 }; }
    r.g.partes.forEach(function (p, i) {
      var papel = p.papel, m = { id: papel + i, pos: Array.prototype.slice.call(p.malha.pos), idx: Array.prototype.slice.call(p.malha.idx), cor: papel === "anel" ? K.cor.anel : papel === "fenda" ? "#3c4148" : papel === "grelha" ? "#d5d9de" : cor, corCorte: clareia(cor, -0.28), ordem: { corpo: 3, sifao: 5, grelha: 7, fenda: 8, anel: 6, prolongador: 4 }[papel] || 3 };
      if (papel === "anel") { m.corCorte = K.cor.anel; m.soCorte = corte; }
      if (i === 0) { if (corte) { m.casca = r.par; m.aberturas = [ab(uc - ri, uc + ri, topoCorpo - r.par - 0.001, topoCorpo + 0.001), ab(uc - ri, uc + ri, topoG + r.H - mm(12) - 0.001, r.topo + 0.001)]; } out.push(m); return; }
      if (i === 1 && corte) {   /* as bocas, sem a haste de dentro do corpo; no corte, ocas como na peça. Na planta e na isométrica o corpo já esconde a haste, e empurrar os vértices para fora deixava um dente torto na boca */
        foraDoCorpo(m, q.x, q.z, r.rb - 0.002).forEach(function (b, j) {
          b.id = "boca" + j; b.casca = r.par; b.aberturas = r.tubos.map(function (t) { var s = (r.u({ x: q.x + t.l.h[0], z: q.z + t.l.h[2] }) - uc); return Math.abs(s) < 0.7 ? null : ab(s > 0 ? uc + r.rb - 0.004 : uc - r.rb - 0.002, s > 0 ? uc + r.rb + 0.002 : uc - r.rb + 0.004, t.y - t.ri, t.y + t.ri); }).filter(Boolean); out.push(b);
        }); return;
      }
      out.push(m);
    });
    /* o furo da saída (e das entradas no plano) na parede do corpo */
    if (corte) r.tubos.forEach(function (t) { var s = r.u({ x: q.x + t.l.h[0], z: q.z + t.l.h[2] }) - uc; if (Math.abs(s) < 0.7) return; out[0].aberturas.push(s > 0 ? ab(uc + ri - 0.001, uc + r.rb + 0.001, t.y - t.ri, t.y + t.ri) : ab(uc - r.rb - 0.001, uc - ri + 0.001, t.y - t.ri, t.y + t.ri)); });
    r.tubos.forEach(function (t) { var ct = corProduto(t.l.t); out.push({ id: "tubo-" + t.l.trecho, pos: t.malha.pos, idx: t.malha.idx, cor: ct, corCorte: clareia(ct, -0.25), ordem: 9, recebe: false }); });
    return P.sombrear(out, P.axono ? { u: [1, 0, 0], v: [0, -1, 0], d: r.eixo === "z" ? [0, 0, 1] : [1, 0, 0] } : null, corte ? (r.eixo === "z" ? q.z : q.x) : null);
  }
  /* a arquitetura em volta: as lajes do modelo que o plano corta junto da caixa (m, na coordenada u da vista) */
  function lajesEm(c, r, H, u0, u1) {
    var dados = H.dadosArq ? H.dadosArq(c) : null, inv = r.eixo === "x", mc = dados ? corteArq(dados, r.eixo === "z" ? "x" : "z", r.eixo === "z" ? r.q.z : r.q.x, inv ? -u1 : u0, inv ? -u0 : u1) : null;
    return arr(mc && mc.lajes).map(function (l) { return { u0: inv ? -l.u1 : l.u0, u1: inv ? -l.u0 : l.u1, y0: l.y0, y1: l.y1 }; }).filter(function (l) { return l.y1 <= r.topo + 0.02 && l.y1 > r.base - 0.4 && l.u0 < r.uc + 0.05 && l.u1 > r.uc - 0.05; });
  }
  /* o DETALHE: corte na maior escala que cabe (1:2, 1:2,5 ou 1:5), a planta na MESMA escala, projetada embaixo, a isométrica ao lado dela e as chamadas à direita → { w, h, escala, peca, desenhar } */
  function caixaSifonada(c, H, o) {
    var P = PR(), E = escolheSifonada(c); if (!E || !P) return null;
    var lig = girada(E.q, E.lig), r = cenaSifonada(c, E.q, lig); if (!r) return null;
    var h = o.h, W = o.w, br = H.br, larg = H.larg, wCota = 17; function esc(kk) { var n = 1000 / kk; return br(n, n % 1 ? 1 : 0); }
    var yB = r.base - 0.035, yT = r.topo + 0.018, J = { u0: r.uc - CS.jan, u1: r.uc + CS.jan, v0: yB, v1: yT }, e, k, wC, hC, wTxt, vp, hTot, bP = { u: [1, 0, 0], v: [0, 0, 1], d: [0, 1, 0] };
    var mp = null;
    for (e = 0; e < CS.escalas.length; e++) {
      k = 1000 / CS.escalas[e]; wC = 2 * CS.jan * k; hC = (yT - yB) * k; wTxt = Math.min(72, W - wCota - wC - 7); if (wTxt < 38 && CS.escalas[e] < CS.estreita) continue;   // hid:ok mm de papel
      /* ⚠ 28/12/2026 (casa de um banheiro, célula de 112 mm): nem a 1:5 o corte cabia ao lado das chamadas, e a caixa saía ESQUEMÁTICA com a peça real
         disponível. Daqui para baixo quem cede primeiro é a JANELA (menos tubo para cada lado), nunca a peça; a escala só encolhe quando não cabe em altura */
      if (wTxt < 38) { var jn = Math.max(r.rb + CS.sobra, (W - wCota - 7 - 38) / (2 * k)); J.u0 = r.uc - jn; J.u1 = r.uc + jn; wC = 2 * jn * k; wTxt = Math.min(72, W - wCota - wC - 7); }   // hid:ok mm de papel
      mp = mp || malhasSifonada(r, false); var jM = P.janelaDe(mp, { base: bP }, 0.004), jP = { u0: J.u0, u1: J.u1, v0: jM.v0, v1: jM.v1 }; vp = P.vista(mp, { base: bP, k: k, px: 9, janela: jP }); vp.jan = jP;   /* a planta na MESMA escala e na mesma janela do corte: uma projetada da outra */
      hTot = hC + 14 + vp.h + 9; if (!o.hMax || hTot <= o.hMax || e === CS.escalas.length - 1) break;
    }
    if (wTxt < 30) return null;
    var vc = P.vista(malhasSifonada(r, true), { base: null, eixo: r.eixo, corte: r.eixo === "z" ? r.q.z : r.q.x, k: k, px: 9, janela: J }), lajes = lajesEm(c, r, H, J.u0, J.u1);
    aparaCortes(vc);
    var w = Math.min(W, wCota + wC + 7 + wTxt);
    /* a ISOMÉTRICA da peça, com os ramais mais curtos, ao lado da planta — só quando sobra largura para ela na mesma escala (ou na metade) */
    var iso = null, wIso = W - wCota - wC - 7, baseI = P.axono(Math.PI / 4, Math.atan(Math.SQRT1_2)), r2 = cenaSifonada(c, E.q, lig, Math.max(r.rb + 0.06, 0.11));
    if (r2 && wIso > 30) {
      var mi = malhasSifonada(r2, false), ji = P.janelaDe(mi, { base: baseI }, 0.003), ei, ki;
      for (ei = e; ei < CS.escalas.length && !iso; ei++) { ki = 1000 / CS.escalas[ei]; if ((ji.u1 - ji.u0) * ki <= wIso && (!o.hMax || 2 + hC + 13.5 + (ji.v1 - ji.v0) * ki + 9 <= o.hMax)) { if (P.sombrear) P.sombrear(mi, baseI); iso = { v: P.vista(mi, { base: baseI, k: ki, px: 9, janela: ji }), esc: esc(ki) }; } }   // hid:ok mm de papel
      if (iso) { w = Math.max(w, wCota + wC + 7 + Math.max(wTxt, iso.v.w)); }
    }
    function desenhar(D, x, y) {
      var X0 = x + wCota, Y0 = y + 2; function X(u) { return X0 + (u - J.u0) * k; } function Y(v) { return Y0 + (yT - v) * k; }
      var xa = X(J.u0), xb = X(J.u1), yP = Y(r.topo), yF = Y(yB), yAc = Y(r.topo - CS.acab), yCt = Y(r.topo - CS.acab - CS.contra);
      /* o solo, o contrapiso e o acabamento; a caixa e os tubos entram por cima */
      poli(D, [[xa, yAc], [xb, yAc], [xb, yF], [xa, yF]], K.cor.solo, null, 0); hachura(D, [[xa, yCt], [xb, yCt], [xb, yF], [xa, yF]], 1.6, K.cor.soloTraco, 0.1, 3, 2);
      poli(D, [[xa, yAc], [xb, yAc], [xb, yCt], [xa, yCt]], "#e9e7e2", null, 0); pontos(D, [[xa, yAc], [xb, yAc], [xb, yCt], [xa, yCt]], 2.2, 0.16, "#8f8a80"); lin(D, xa, yCt, xb, yCt, "#8f8a80", 0.13);
      lajes.forEach(function (l) { var P4 = [[X(Math.max(J.u0, l.u0)), Y(l.y1)], [X(Math.min(J.u1, l.u1)), Y(l.y1)], [X(Math.min(J.u1, l.u1)), Y(Math.max(yB, l.y0))], [X(Math.max(J.u0, l.u0)), Y(Math.max(yB, l.y0))]]; poli(D, P4, K.cor.concreto, "#111111", 0.25); hachura(D, P4, 1.1, "#8a9097", 0.1); });
      poli(D, [[xa, yP], [xb, yP], [xb, yAc], [xa, yAc]], "#cfd6dd", "#111111", 0.18);
      /* o vazio da caixa e do prolongador no terreno: branco por baixo da peça */
      poli(D, [[X(r.uc - r.rb), Y(r.base + r.H - 0.012)], [X(r.uc + r.rb), Y(r.base + r.H - 0.012)], [X(r.uc + r.rb), Y(r.base)], [X(r.uc - r.rb), Y(r.base)]], "#ffffff", null, 0);
      if (r.desce > 0) poli(D, [[X(r.uc - r.rb), Y(r.topo - 0.012)], [X(r.uc + r.rb), Y(r.topo - 0.012)], [X(r.uc + r.rb), Y(r.base + r.H - 0.012)], [X(r.uc - r.rb), Y(r.base + r.H - 0.012)]], "#ffffff", null, 0);
      P.desenhar(D, vc, X0, Y0, { penaCorte: 0.25, pena: 1, meio: function () {
        if (r.nivel == null || !(r.nivel > r.base + r.par)) return; var x0 = X(r.uc - r.rb + r.par), x1 = X(r.uc + r.rb - r.par), y0 = Y(r.nivel), y1 = Y(r.base + r.par);
        D.add('<path d="M' + n3(x0) + " " + n3(y0) + "H" + n3(x1) + "V" + n3(y1) + "H" + n3(x0) + 'Z" fill="' + CS.agua + '" fill-opacity="0.75" stroke="none" data-cam="HID-SIMBOLO"/>'); lin(D, x0, y0, x1, y0, "#2a7fb8", 0.25, "HID-SIMBOLO");
      } });
      /* entrada atrás do plano: o contorno dela tracejado, na altura do ramal */
      var tras = r.tubos.filter(function (t) { var s = r.u({ x: r.q.x + t.l.h[0], z: r.q.z + t.l.h[2] }) - r.uc, d = r.eixo === "z" ? t.l.h[2] : t.l.h[0]; return Math.abs(s) < 0.7 && d < 0; });
      tras.forEach(function (t) { var R = t.od / 2 * k; D.add('<circle cx="' + n3(X(r.uc)) + '" cy="' + n3(Y(t.y)) + '" r="' + n3(R) + '" fill="none" stroke="#15181c" stroke-width="0.25" stroke-dasharray="1.2 0.8" data-cam="HID-SIMBOLO"/>'); });
      /* cotas fora da peça: a cadeia de alturas à esquerda e o Ø do corpo embaixo */
      var ys = [yP], ts = [], mmD = Math.round(r.desce * 1000), alt = Math.round(r.H * 1000);
      if (mmD > 0) { ys.push(Y(r.base + r.H)); ts.push(String(mmD)); } ys.push(Y(r.base)); ts.push(String(alt));
      cotasV(D, ys, X0 - 4, ts, h, X(r.uc - r.rb) - 1, larg); if (mmD > 0) cotasV(D, [yP, Y(r.base)], X0 - 11, [String(mmD + alt)], h, null, larg);
      cotasH(D, [X(r.uc - r.rb), X(r.uc + r.rb)], Y(r.base) + 5.5, ["Ø " + br(r.D * 1000, 0)], h, Y(r.base) + 1);
      /* chamadas à direita, na ordem da altura */
      var xT = X0 + wC + 7, sg = r.sg, uS = r.uc + sg * r.rb, its = [];
      var lado2 = r.uc - sg * r.rb;
      its.push({ p: [X(r.uc + sg * r.rb * 0.45), Y(r.topo - 0.0015)], t: "Grelha e porta-grelha no nível do piso acabado" });
      its.push({ p: [xb - 6, yAc + (yCt - yAc) * 0.45], t: "Piso, contrapiso" + (lajes.length ? " e laje" : " e solo") });
      if (mmD > 0) its.push({ p: [X(r.uc + sg * r.rb), Y(r.base + r.H + r.desce * 0.45)], t: "Prolongador do Ø da caixa, cortado em " + mmD + " mm" });
      its.push({ p: [X(r.uc + sg * r.rb * 0.55), Y(r.base + r.H * 0.5)], t: "Copo do sifão mergulhado na água" });
      if (r.nivel != null) its.push({ p: [X(r.uc + sg * r.rb * 0.8), Y(r.nivel - 0.006)], t: "Fecho hídrico: água parada até o fundo da saída" });
      if (r.sai) its.push({ p: [Math.max(xa + 3, Math.min(xb - 3, X(uS + sg * 0.06))), Y(r.sai.y)], t: "Saída DN " + r.sai.l.dn + (r.sai.decl > 0.05 ? ", i = " + br(r.sai.decl, 1) + "%" : ""), sub: "fundo do tubo a " + br((r.topo - r.sai.y + r.sai.ri) * 1000, 0) + " mm do piso" });
      tras.forEach(function (t, i) { if (!i) its.push({ p: [X(r.uc) + t.od / 2 * k * 0.7, Y(t.y) + t.od / 2 * k * 0.7], t: "Entrada DN " + t.l.dn + " ao fundo (tracejada)" }); });
      its.push({ p: [X(r.uc + sg * r.rb * 0.6), Y(r.base + 0.004)], t: "Corpo " + txt(r.q.dn) + " mm" });
      chamadas(D, its, sg > 0 ? xT : xT, "D", y + 1, Y(yB) + 6, h, wTxt - 2, H.quebrar);
      var yL = Y(yB) + 8.5; D.texto(X(r.uc), yL, "CORTE  1:" + esc(k) + "  (mm)", h, { al: "C" });
      /* a planta: a peça vista de cima, projetada do corte, com o eixo de cada ramal em traço-ponto */
      var yPl = yL + 5, xPl = X(r.uc) - vp.X(r.uc), vc0 = vp.jan;
      P.desenhar(D, vp, xPl, yPl, { pena: 0.9 });
      function eixo(x0, y0, x1, y1) { D.add('<line x1="' + n3(x0) + '" y1="' + n3(y0) + '" x2="' + n3(x1) + '" y2="' + n3(y1) + '" stroke="#15181c" stroke-width="0.13" stroke-dasharray="4 0.8 0.5 0.8" data-cam="HID-EIXO"/>'); }
      var cxP = X(r.uc), cyP = yPl + vp.Y(r.q.z);
      eixo(cxP, y, cxP, yP - 1); eixo(cxP, Y(r.base) + 1, cxP, Y(r.base) + 2.6); eixo(cxP, yL + 1.2, cxP, yPl + vp.h + 1.5);   // hid:ok o eixo da caixa liga o corte à planta, interrompido onde há desenho, cota e título
      eixo(cxP - r.rb * k - 3, cyP, cxP + r.rb * k + 3, cyP);   // hid:ok mm de papel
      if (r.sai) eixo(X(r.uc), Y(r.sai.y), xb + 2, Y(r.sai.y - (xb - X(r.uc)) / k * r.sai.decl / 100));   // hid:ok mm de papel
      var postos = [];   /* na escala pequena os nomes de dois ramais caíam um em cima do outro: o segundo desce ou sobe até achar lugar */
      function nomear(x, y1, s2, al) {
        var wn = larg(s2, h), x0 = al === "D" ? x - wn : al === "C" ? x - wn / 2 : x, d = [0, 1, -1, 2, -2], i, yy = y1;
        for (i = 0; i < d.length; i++) { yy = y1 + d[i] * (h + 0.6); if (!postos.some(function (b) { return x0 < b[2] && x0 + wn > b[0] && Math.abs(yy - b[1]) < h; })) break; }   // hid:ok mm de papel
        postos.push([x0, yy, x0 + wn]); D.texto(x, yy, s2, h, al ? { al: al } : {});
      }
      r.tubos.forEach(function (t) {
        var du = t.l.h[0], dv = t.l.h[2], alc = Math.min(CS.jan, t.l.dh), ex = xPl + vp.X(Math.max(vc0.u0, Math.min(vc0.u1, r.q.x + du * alc))), ey = yPl + vp.Y(Math.max(vc0.v0, Math.min(vc0.v1, r.q.z + dv * alc))), nm = (t.l === r.saida ? "Saída DN " : "Entrada DN ") + t.l.dn;
        eixo(cxP, cyP, ex + du * 2, ey + dv * 2);   // hid:ok o eixo passa 2 mm da ponta do tubo
        /* o nome na ponta do ramal, ao lado do eixo: deitado vai por cima; os outros, ao lado, do lado de fora */
        if (Math.abs(du) > 0.9 && larg(nm, h) < Math.abs(ex - cxP) - r.rb * k - 2) nomear(ex, ey - t.od / 2 * k - 1.2, nm, du > 0 ? "D" : "E");   // hid:ok mm de papel
        else if (Math.abs(du) > 0.9) nomear(ex + (du > 0 ? 3 : -3), ey + h * 0.35, nm, du > 0 ? "E" : "D");   /* tubo curto no papel: o nome passa da ponta, senão caía em cima da grelha */
        else nomear(ex + (du < -0.1 ? -1 : 1) * (t.od / 2 * k + 1.4), ey + (dv < 0 ? h * 1.2 : -0.6), nm, du < -0.1 ? "D" : "E");   // hid:ok mm de papel
      });
      D.texto(X(r.uc), yPl + vp.h + 5, "PLANTA  1:" + esc(k), h, { al: "C" });
      if (iso) {
        var xi = X0 + wC + 7 + Math.max(0, (w - wCota - wC - 7 - iso.v.w) / 2), yi = yPl + Math.max(0, (vp.h - iso.v.h) / 2);
        P.desenhar(D, iso.v, xi, yi, {}); D.texto(xi + iso.v.w / 2, yi + Math.max(iso.v.h, 0) + 5, "ISOMÉTRICA  1:" + iso.esc, h, { al: "C" });
      }
    }
    hTot = 2 + hC + 8.5 + 5 + Math.max(vp.h, iso ? iso.v.h : 0) + 8;
    return { w: w, h: hTot, escala: "1:" + esc(k), peca: r.q, prolongador: r.desce, nivelAgua: r.nivel, fontes: r.g.fontes, desenhar: desenhar };
  }
  /* ================================================================ RESERVATÓRIO E BARRILETE */
  /* as malhas da rede dentro da caixa cx (m), as MESMAS do 3D (js/hidrender3d.js com js/biminstgeo.js); cor(t) = cor do trecho; quer(t) = entra no desenho.
     A cor é a do PRODUTO (marrom na água fria soldável, branco no esgoto — Rogério, 27/12/2026): quem é alimentação, extravasor ou limpeza está escrito no nome do tubo */
  function malhasRede(c, cx, cor, quer, pecas) {
    var R3 = dep("HidRender3D", "./hidrender3d.js"), Ge = G(), BI = dep("BimInst", "./biminst.js"), R = c.rede || {}, out = [], itens = [], usa = {}, eps = 1e-6; if (!R3 || !Ge) return out;
    function dentroP(p, f) { return p.x >= cx.x0 - f && p.x <= cx.x1 + f && p.y >= cx.y0 - f && p.y <= cx.y1 + f && p.z >= cx.z0 - f && p.z <= cx.z1 + f; }
    arr(R.trechos).forEach(function (t) {
      if (!t.p1 || !t.p2 || !quer(t)) return; var a = 0, b = 1, ok = true;
      [["x", "x0", "x1"], ["y", "y0", "y1"], ["z", "z0", "z1"]].forEach(function (e) {
        var p = t.p1[e[0]], d = t.p2[e[0]] - p, lo = cx[e[1]], hi = cx[e[2]];
        if (Math.abs(d) < eps) { if (p < lo || p > hi) ok = false; return; }
        var u = (lo - p) / d, v = (hi - p) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v));
      });
      if (!ok || b - a < 1e-4) return; usa[t.id] = t;
      function em(f) { return { x: t.p1.x + (t.p2.x - t.p1.x) * f, y: t.p1.y + (t.p2.y - t.p1.y) * f, z: t.p1.z + (t.p2.z - t.p1.z) * f }; }
      itens.push({ tipo: "tubo", t: t, q1: em(a), q2: em(b), ta: a, tb: b });
    });
    var dono = {}; /* ⚠ 28/12/2026: a rede traz o ramo da conexão como o id do trecho (texto), e aqui só se lia { trecho }: joelho, tê e luva sumiam de todos os detalhes */ arr(R.conexoes).forEach(function (k) { if (!dentroP(k, -0.01)) return; var rs = arr(k.ramos).map(function (r) { return usa[r && r.trecho != null ? r.trecho : r]; }).filter(Boolean); if (!rs.length) return; dono[k.id] = rs.sort(function (p, q) { return num(q.dn, 0) - num(p.dn, 0); })[0]; itens.push({ tipo: "conexao", cx: k }); });
    /* pecas(k) → verdadeiro = a caixa, o ralo ou o terminal também entra, com a malha dela (o corte do sanitário) */
    if (pecas) arr(R.pecas).forEach(function (k) { if (!dentroP(k, 0.02) || !pecas(k)) return; dono[k.id] = { id: k.id, sistema: k.sistema, material: k.material, dn: k.dn, peca: k }; itens.push({ tipo: "peca", k: k }); });
    var pz = { itens: itens, P: function (p) { return { u: p.x, v: -p.y, d: p.z }; }, b: { x0: cx.x0, x1: cx.x1, z0: cx.z0, z1: cx.z1 }, pv: { cota: cx.y0 }, yT: cx.y1, par3d: [], loucas: [], acess: [], vista: "" }, cn = null;
    try { cn = R3.cena({ rede: R }, pz, { lod: "perto" }); } catch (e) { return out; }
    cn.malhas.forEach(function (m) { var t = usa[m.id] || dono[m.id]; if (!t) return; var cr = cor(t); out.push({ id: m.id, papel: m.tipo, trecho: t, pos: m.pos, idx: m.idx, inteiro: true, cor: m.tipo === "peca" ? m.cor : m.tipo === "tubo" ? cr : m.cor === "#222222" ? K.cor.anel : clareia(cr, -0.22) }); });
    arr(R.acessorios).forEach(function (a) {
      if (!a.centro || !dentroP(a.centro, 0) || !(usa[a.trecho] || usa[a.novoId])) return;
      var V0 = BI && ((BI.ACESSORIOS[a.acessorio] || {}).variantes || {})[a.variante] || {}, rg = null;
      try { rg = Ge.registro({ centro: a.centro, dir: a.dir, comprimento: a.comprimento, dn: a.dn, material: a.material, variante: a.variante, acessorio: a.acessorio, varMaterial: V0.material, base: a.base }, { lod: "perto" }); } catch (e4) { rg = null; }
      arr(rg && rg.partes).forEach(function (p) { var Pp = Ge.PAPEL && (Ge.PAPEL[p.acab] || p.papel !== "corpo" && Ge.PAPEL[p.papel]); out.push({ id: a.id, papel: "registro", acess: a, trecho: usa[a.trecho] || usa[a.novoId], pos: Array.prototype.slice.call(p.malha.pos), idx: Array.prototype.slice.call(p.malha.idx), inteiro: true, cor: Pp ? Pp.cor : /pvc/.test(txt(a.material)) ? corProduto(a) : "#b08d57" }); });
    });
    return out;
  }
  /* a caixa d'água sai no azul-escuro do produto (28/12/2026, o Rogério: "mais um tom de azul nela, mais escuro"; a foto da Fortlev dá rgb 39,66,109), um pouco mais claro que a foto
     para a linha da tampa, da borda e do reforço continuar aparecendo no papel */
  var COR_FAM = { "Polietileno azul": "#34598f", "Plástico azul": "#24457f", "ABS azul": "#3488c7", "ABS branco": "#f1f1ee", "Polipropileno azul": "#1c3765", "Fibra de vidro": "#a9c8e2", "PVC marrom": "#a5806a", "PVC marrom polido": "#a5806a", "Alavanca laranja": "#e9704a", "Preto": "#26282b", "Plástico preto": "#26282b", "Branco": "#f1f3f5", "Azul": "#3a7fc4" };
  /* ⚠ A ARQUITETURA CORTADA vem do mesmo motor da prancha de arquitetura (js/arqcortes.js): parede, laje, telhado, viga e terreno que o plano atravessa. O que o modelo não tem não é inventado. */
  function corteArq(dados, eixo, coord, u0, u1) {
    var AC = dep("ArqCortes", "./arqcortes.js"); if (!dados || !AC) return null;
    try { return AC.modeloCorte({ dados: dados, op: {}, avisos: [] }, { eixo: eixo, coord: coord, u0: u0, u1: u1, letra: "A", semRua: true }); } catch (e) { return null; }
  }
  function recortaRet(P, b) {   /* polígono × retângulo [x0, y0, x1, y1] */
    [[0, b[0], 1], [0, b[2], -1], [1, b[1], 1], [1, b[3], -1]].forEach(function (q) { var o = [], i; for (i = 0; i < P.length; i++) { var A = P[i], C = P[(i + 1) % P.length], da = (A[q[0]] - q[1]) * q[2], db = (C[q[0]] - q[1]) * q[2]; if (da >= 0) o.push(A); if (da * db < 0) { var f = da / (da - db); o.push([A[0] + (C[0] - A[0]) * f, A[1] + (C[1] - A[1]) * f]); } } P = o; });
    return P;
  }
  /* desenha o que o plano corta, na janela b (papel); devolve os retângulos ocupados */
  function desenhaArq(D, mc, X, Y, b) {
    var oc = []; if (!mc) return oc;
    function peca(P, cor, hach, mm) { P = recortaRet(P, b); if (P.length < 3) return; poli(D, P, cor, null, 0); if (hach) hachura(D, P, hach[0], hach[1], 0.1, hach[2], hach[3]); P.forEach(function (p, i) { var q = P[(i + 1) % P.length]; if ((p[0] === q[0] && (Math.abs(p[0] - b[0]) < 1e-6 || Math.abs(p[0] - b[2]) < 1e-6)) || (p[1] === q[1] && (Math.abs(p[1] - b[1]) < 1e-6 || Math.abs(p[1] - b[3]) < 1e-6))) return; lin(D, p[0], p[1], q[0], q[1], "#15181c", mm || 0.35, "HID-CONTEXTO"); }); oc.push(caixa2(P)); }
    function ret(u0, u1, y0, y1) { return [[X(u0), Y(y1)], [X(u1), Y(y1)], [X(u1), Y(y0)], [X(u0), Y(y0)]]; }
    mc.lajes.forEach(function (l) { peca(ret(l.u0, l.u1, l.y0, l.y1), K.cor.concreto, [1.1, "#8a9097"]); });
    mc.paredes.forEach(function (w) {
      var ys = [w.yb, w.yt]; w.aberturas.forEach(function (a) { ys.push(a.y0, a.y1); }); ys = ys.filter(function (v) { return v >= w.yb && v <= w.yt; }).sort(function (p, q) { return p - q; });
      for (var i = 0; i + 1 < ys.length; i++) { if (ys[i + 1] - ys[i] < 1e-4) continue; var ym = (ys[i] + ys[i + 1]) / 2, ab = w.aberturas.filter(function (a) { return a.y0 < ym && a.y1 > ym && a.u1 - a.u0 > (w.u1 - w.u0) * 0.8; })[0]; if (!ab) peca(ret(w.u0, w.u1, ys[i], ys[i + 1]), K.cor.parede, [1.5, "#9aa0a6"]); }
    });
    arr(mc.pecas).forEach(function (p) { if (p.caixaDagua) return; var P = p.poli ? p.poli.map(function (q) { return [X(q[0]), Y(q[1])]; }) : ret(p.u0, p.u1, p.y0, p.y1); peca(P, p.cls === "madeira" ? "#e4cfae" : p.cls === "aco" ? "#9fb0c0" : p.cls === "alv" ? K.cor.parede : K.cor.concreto, p.cls === "conc" ? [1.1, "#8a9097"] : null, 0.25); });
    mc.telhado.forEach(function (t) { peca([[X(t.u0), Y(t.ya)], [X(t.u1), Y(t.yb)], [X(t.u1), Y(t.yb - t.esp)], [X(t.u0), Y(t.ya - t.esp)]], "#d8c2a6", null, 0.25); });
    return oc;
  }
  /* RÓTULOS SOLTOS: cada nome vai para o lugar livre mais perto da peça dele (nem sobre a peça, nem sobre outro texto, nem sobre a linha de outro) */
  function rotula(D, its, o) {
    var pts = its.map(function (it) { return [it.p[0] - 0.8, it.p[1] - 0.8, it.p[0] + 0.8, it.p[1] + 0.8]; }), h = o.h, falta = [], a = o.area; function toca(p, q, g) { return p[0] < q[2] + g && p[2] > q[0] - g && p[1] < q[3] + g && p[3] > q[1] - g; }
    function cruzaCx(l, r) { var P = recortaSeg(l, r); return !!P; }
    function recortaSeg(l, r) { var t0 = 0, t1 = 1, d = [l[2] - l[0], l[3] - l[1]], e = [[-d[0], l[0] - r[0]], [d[0], r[2] - l[0]], [-d[1], l[1] - r[1]], [d[1], r[3] - l[1]]]; for (var i = 0; i < 4; i++) { if (e[i][0] === 0) { if (e[i][1] < 0) return null; continue; } var q = e[i][1] / e[i][0]; if (e[i][0] < 0) t0 = Math.max(t0, q); else t1 = Math.min(t1, q); if (t0 > t1) return null; } return [t0, t1]; }
    function cruzaL(p, q) { function s(a0, b0, c0, d0, x, y) { return (c0 - a0) * (y - b0) - (d0 - b0) * (x - a0); } return s(p[0], p[1], p[2], p[3], q[0], q[1]) * s(p[0], p[1], p[2], p[3], q[2], q[3]) < 0 && s(q[0], q[1], q[2], q[3], p[0], p[1]) * s(q[0], q[1], q[2], q[3], p[2], p[3]) < 0; }
    /* 1) os lugares possíveis de cada nome, do melhor ao pior (o que não depende dos outros nomes) */
    var cands = its.map(function (it) {
      var out = [], mdn = !it.linhas && (it.t || "").length > 10 && /^(.+) (DN \d+)$/.exec(it.t || "");
      /* o nome numa linha; em lugar apertado, "nome / DN nn" em duas */
      [it.linhas || [it.t], mdn ? [mdn[1], mdn[2]] : null].concat(arr(it.alt)).forEach(function (ls, iv) {
        if (!ls) return; var w = Math.max.apply(null, ls.map(function (t) { return o.larg(t.t || t, h); })), al = ls.length * h * K.entre - h * 0.35;
        for (var r = it.rMin || 4; r <= (o.rMax || 48); r += 2) for (var k = 0; k < 24; k++) {
          var an = k / 24 * 2 * Math.PI, dx = Math.cos(an), dy = Math.sin(an), px = it.p[0] + dx * r, py = it.p[1] + dy * r, s = it.centro ? 0 : dx >= -0.01 ? 1 : -1, x0 = s > 0 ? px + 1 : s < 0 ? px - 1 - w : px - w / 2, bx = s ? [x0, py - al / 2, x0 + w, py + al / 2] : [x0, dy > 0 ? py + 0.6 : py - 0.6 - al, x0 + w, dy > 0 ? py + 0.6 + al : py - 0.6];
          if (it.baixo && dy < 0.5) continue; if (it.centro && Math.abs(dx) > 0.01) continue;   /* centro: o texto fica embaixo (ou em cima) da peça, com a chamada na vertical */
          if (bx[0] < a[0] || bx[2] > a[2] || bx[1] < a[1] || bx[3] > a[3]) continue;
          if (o.v.ocupado(bx[0] - o.x - 0.7, bx[1] - o.y - 0.7, bx[2] - o.x + 0.7, bx[3] - o.y + 0.7)) continue;
          if (arr(o.obst).concat(pts).some(function (q) { return toca(bx, q, 0.7); })) continue;
          /* a chamada que passa por cima de outra peça custa mais que a comprida */
          var pas = 0; for (var g = 2.5; g < r; g += 1) if (o.v.ocupado(it.p[0] + dx * g - o.x - 0.2, it.p[1] + dy * g - o.y - 0.2, it.p[0] + dx * g - o.x + 0.2, it.p[1] + dy * g - o.y + 0.2)) pas++;
          out.push({ c: r + (ls.perde || iv * (o.pDuas != null ? o.pDuas : 40)) + pas * 3 + (Math.abs(dy) < 0.3 ? 0 : 1.5) + (it.lado && it.lado !== s ? 8 : 0), ls: ls, bx: bx, ld: [it.p[0], it.p[1], px, py], s: s, x: s > 0 ? x0 : s < 0 ? x0 + w : px });
        }
      });
      return out.sort(function (p, q) { return p.c - q.c; });
    });
    /* 2) quem escolhe primeiro muda o resultado: várias ordens são tentadas (sempre as mesmas) e fica a de menor custo somado */
    function briga(q, z) { var b0 = q.bx; return toca(b0, z.bx, 0.7) || cruzaCx(z.ld, [b0[0] - 0.4, b0[1] - 0.4, b0[2] + 0.4, b0[3] + 0.4]) || cruzaL(z.ld, q.ld) || cruzaCx(q.ld, z.bx); }
    function tenta(ordem) {
      var pos = [], custo = 0; ordem.forEach(function (i) {
        var esc = null; for (var j = 0; j < cands[i].length && !esc; j++) { var q = cands[i][j]; if (!pos.some(function (z) { return z && briga(q, z); })) esc = q; }   // eslint-disable-line no-loop-func
        pos[i] = esc; custo += esc ? esc.c : 500;
      });
      return { pos: pos, c: custo };
    }
    var ord = its.map(function (q, i) { return i; }), melhor = tenta(ord), sem = 7; function ale(n) { sem = (sem * 16807) % 2147483647; return sem % n; }
    for (var v0 = 0; v0 < 80 && its.length > 1; v0++) { var od = ord.slice(); for (var i0 = od.length - 1; i0 > 0; i0--) { var j0 = ale(i0 + 1), tr = od[i0]; od[i0] = od[j0]; od[j0] = tr; } var R1 = tenta(od); if (R1.c < melhor.c - 1e-6) melhor = R1; }
    /* 3) o ajuste fino (28/12/2026: com um nome a mais no corte do banheiro, nenhuma das ordens sorteadas dava lugar bom a todos, e a chamada do "Registro de esfera DN 50" saía atravessando a caixa
       d'água): cada nome tenta um lugar melhor e, se outro nome está nele, os dois trocam quando a soma dos custos cai */
    /* teto: acima dele a troca não compensa, e a busca para (sem o teto a folha levava minutos) */
    function melhorLivre(i, pos, teto) { for (var j = 0; j < cands[i].length && cands[i][j].c < teto; j++) { var q = cands[i][j]; if (!pos.some(function (z, k) { return z && k !== i && briga(q, z); })) return q; } return null; }   // eslint-disable-line no-loop-func
    function custoDe(q) { return q ? q.c : 500; }
    for (var volta = 0, mudou = true; volta < 6 && mudou && its.length > 1; volta++) { mudou = false; its.forEach(function (it, i) {   // eslint-disable-line no-loop-func
      var pos = melhor.pos, at = custoDe(pos[i]); if (at < 9) return;   /* já está ao lado da peça */
      for (var j = 0; j < cands[i].length && j < 240 && cands[i][j].c < at - 1; j++) {
        var q = cands[i][j], quem = []; for (var k0 = 0; k0 < pos.length && quem.length < 3; k0++) if (pos[k0] && k0 !== i && briga(q, pos[k0])) quem.push(k0); if (quem.length > 2) continue;
        var novo = pos.slice(), antes = at, depois = q.c; novo[i] = q; quem.forEach(function (k) { antes += custoDe(pos[k]); novo[k] = null; });   // eslint-disable-line no-loop-func
        for (var k1 = 0; k1 < quem.length && depois < antes; k1++) { novo[quem[k1]] = melhorLivre(quem[k1], novo, antes - depois); depois += custoDe(novo[quem[k1]]); }
        if (depois < antes - 1) { melhor = { pos: novo, c: melhor.c - antes + depois }; mudou = true; return; }
      }
    }); }
    its.forEach(function (it, i) {
      var q = melhor.pos[i]; if (!q) { falta.push(it); return; }
      lin(D, q.ld[0], q.ld[1], q.ld[2], q.ld[3], it.cor || K.cor.chamada, K.pena.chamada, "HID-COTA"); D.ponto(it.p[0], it.p[1], 0.45, it.cor || K.cor.chamada);
      q.ls.forEach(function (t, k) { D.texto(q.x, q.bx[1] + h * 0.82 + k * h * K.entre, t.t || t, h, { al: q.s > 0 ? "E" : q.s < 0 ? "D" : "C", cor: t.cor || it.cor });   /* a linha pode ter cor própria: { t, cor } */ });
    });
    return falta;
  }
  var LIG_NOME = { alim: "Entrada", cons: "Saída", extr: "Extravasor", limp: "Limpeza" }, LIG_RE = { alim: /entrada|alimenta/i, cons: /^saida$|consumo/i, extr: /extravasor|ladrao/i, limp: /limpeza|dreno/i };
  var NOME_PARTE = { alimentacao: "Alimentação", saida: "Saída", tomada: "Descida do barrilete", barrilete: "Barrilete", coletor: "Interligação", ventilacao: "Ventilação do barrilete", respiro: "Respiro", extravasor: "Extravasor", limpeza: "Limpeza", coluna: "Coluna" };
  var NOME_REG = { registro_esfera: "Registro de esfera", registro_gaveta: "Registro de gaveta", registro_pressao: "Registro de pressão" };
  /* a CENA da caixa d'água: a malha da família, a boia (quando o orçamento do barrilete a tem), a rede do barrilete e a arquitetura do modelo */
  var NIVEL_BOIA = 0.15;   /* hid:ok m entre o eixo da entrada e a água com a boia fechada: torneira de boia Fortlev, cota A, haste de alumínio e de ABS (Mini Catálogo Fortlev, Rev. Out-25, pág. 13) */
  /* ⚠ quem fecha a água é a BOIA, não o extravasor (28/12/2026): o nível máximo é o dela, e nunca passa da geratriz de baixo do extravasor (NBR 5626:2020, 6.5.8.3). Só o extravasor dizia
     um nível que a caixa não atinge em uso normal. yE, yX = eixos da entrada e do extravasor; null = não há */
  function nivelMaximo(yE, yX, dnX) { var b = yE != null ? yE - NIVEL_BOIA : null, x = yX != null && dnX ? yX - dnX / 2000 : null; return b == null ? x : x == null ? b : Math.min(b, x); }   // hid:ok mm → raio em m
  function cenaReservatorio(c, q, H) {
    var P = PR(), est = c.modelo && c.modelo.estado, aval = c.modelo && c.modelo.avaliarFam, f = null, av = null; if (!P || typeof aval !== "function") return null;
    arr(est && est.familias).forEach(function (x) { if (txt(x.id) === q.id) f = x; }); if (!f) return null;
    try { av = aval(f.famId, f.tipoId, f.inst || {}); } catch (e) { av = null; }
    var ms = P.daFamilia(av, f, { cores: COR_FAM }).filter(function (m) { return m.pos.length && !/^gravação/.test(txt(m.material)) && arr(m.partes).indexOf("logo") < 0; }); if (!ms.length) return null;   /* a marca é pintada por fora: no corte, que mostra o lado de dentro, ela aparecia no meio da água */
    var r = { q: q, f: f, av: av, tanque: [], pecas: [], bar: H.barrilete(c, q), cons: arr(av.conectores), lig: H.ligacoes ? H.ligacoes(c, q) : null };
    /* o tubo lançado à mão não tem o id do barrilete: entra pela ponta que toca o conector da caixa e segue a rede até o alcance do detalhe (sem isto o tubo sumia da folha) */
    var tem = {}, PARTE = { alim: "alimentacao", cons: "saida", extr: "extravasor", limp: "limpeza" }; r.bar.tubos.forEach(function (t) { tem[t.id] = 1; });
    Object.keys(PARTE).forEach(function (k) {
      var fila = r.lig && r.lig[k] && r.lig[k].ponta ? [r.lig[k].ponta] : [], n = 0; function perto(a, b) { return Math.abs(a.x - b.x) + Math.abs(a.y - b.y) + Math.abs(a.z - b.z) < 0.05; }   // hid:ok folga de encosto entre pontas do modelo (m)
      while (fila.length && n++ < 60) { var p0 = fila.shift(); arr(c.rede && c.rede.trechos).forEach(function (t) {   // hid:ok teto da busca: o detalhe tem poucos tubos   // eslint-disable-line no-loop-func
        if (tem[t.id] || !t.p1 || !t.p2 || t.sistema !== "agua_fria" || /^bar-/.test(txt(t.id))) return; var a = perto(t.p1, p0), b = perto(t.p2, p0); if (!a && !b) return;
        tem[t.id] = 1; r.bar.tubos.push({ id: t.id, parte: PARTE[k], p1: t.p1, p2: t.p2, dn: r.lig[k].dn != null && n === 1 ? r.lig[k].dn : num(t.dn, null) }); var o = a ? t.p2 : t.p1; if (hip(o.x - f.x, o.z - f.z) < o_alc(H) + 1) fila.push(o); }); }
    });
    r.inter = H.interlig ? H.interlig(c, q, r.bar) : null;
    /* o corpo é a maior parte da maior malha; o resto da mesma malha (tampa, reforços) é da caixa também; as outras malhas são as ligações (adaptadores com flange) */
    var maior = null; ms.forEach(function (m) { P.componentes(m).forEach(function (k, i) { k.material = m.material; if (!maior || k.idx.length > maior.idx.length) maior = k; r.pecas.push(k); }); });
    var bM = P.caixaDe([maior]); r.pecas = r.pecas.filter(function (k) { if (k.material !== maior.material && k.material !== "Plástico preto") return true; r.tanque.push(k); return false; });   /* a tampa de inspeção do tanque é preta (outro material), mas é da caixa: sem ela o topo da tampa saía mais baixo */
    r.b = P.caixaDe(r.tanque); r.bCorpo = bM; void bM;
    var th = num(f.rotY, num(f.inst && f.inst.rotY, 0)), cs = Math.cos(th), sn = Math.sin(th);
    r.mundo = function (k) { return { x: f.x + k.x * cs + k.z * sn, y: f.y + num(k.y, 0), z: f.z - k.x * sn + k.z * cs }; };
    function con(re) { return r.cons.filter(function (k) { return re.test(txt(k.id)); })[0] || null; }
    var ext = con(/extravasor|ladrao/i), sai = con(/^saida$|consumo/i) || con(/saida/i), dnE = 0, dnS = 0;
    r.bar.tubos.forEach(function (t) { if (t.parte === "extravasor") dnE = Math.max(dnE, num(t.dn, 0)); if (t.parte === "saida") dnS = Math.max(dnS, num(t.dn, 0)); });
    /* N.A. máximo = nivelMaximo(); N.A. mínimo = a geratriz de cima da saída: os dois saem da posição das ligações no modelo */
    r.naMin = sai && dnS ? f.y + sai.y + dnS / 2000 : null;
    /* a torneira de boia: a malha da família da biblioteca, na ponta de dentro da entrada, só quando o barrilete a lançou no orçamento da caixa */
    var ent = con(/entrada|alimenta/i), naB = nivelMaximo(ent ? ent.y : null, ext && dnE ? ext.y : null, dnE); r.naMax = naB != null && naB > 0 ? f.y + naB : null;
    var HF = dep("HidFamilias", "./hidfamilias.js"), temBoia = arr(f.servicos).some(function (s) { return /boia/i.test(txt(s.rotulo)); }); r.boia = null;
    if (ent && temBoia && HF && HF.porId) {
      var fb = null; try { fb = HF.porId("hid-torneira-boia"); } catch (e2) { fb = null; }
      /* a boia que TEM a altura do nível na ficha (Fortlev), a mesma que dá o nível máximo do desenho; sem ela, a primeira da família */
      var tb = fb && (arr(fb.tipos).filter(function (t) { return t && t.id === "t-fortlev-1-670-013-1"; })[0] || arr(fb.tipos)[0]), ab = null; try { ab = tb ? aval(fb.id, tb.id, {}) : null; } catch (e3) { ab = null; }
      if (ab && ent.dir) {
        var W = r.mundo(ent), dx = -(ent.dir.x * cs + num(ent.dir.z, 0) * sn), dz = -(-ent.dir.x * sn + num(ent.dir.z, 0) * cs), px = W.x + dx * 0.105, pz = W.z + dz * 0.105;   // hid:ok da ponta do conector à porca de dentro do adaptador
        r.boia = P.daFamilia(ab, { x: px, y: W.y, z: pz, rotY: Math.atan2(-dz, dx) }, { cores: COR_FAM }).filter(function (m) { return !/^gravação/.test(txt(m.material)); }); r.boia.forEach(function (m) { m.inteiro = true; m.papel = "boia"; });
      }
    }
    var mx = { x0: r.b.x0, x1: r.b.x1, y0: r.b.y0, y1: r.b.y1, z0: r.b.z0, z1: r.b.z1 }, alc = o_alc(H);
    r.bar.tubos.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { mx.x0 = Math.min(mx.x0, Math.max(p.x, r.b.x0 - alc)); mx.x1 = Math.max(mx.x1, Math.min(p.x, r.b.x1 + alc)); mx.z0 = Math.min(mx.z0, Math.max(p.z, r.b.z0 - alc)); mx.z1 = Math.max(mx.z1, Math.min(p.z, r.b.z1 + alc)); mx.y1 = Math.max(mx.y1, Math.min(p.y, r.b.y1 + 0.6)); mx.y0 = Math.min(mx.y0, Math.max(p.y, r.b.y0 - 2.2)); }); });
    r.mx = mx; r.dados = H.dadosArq ? H.dadosArq(c) : null; return r;
  }
  function o_alc(H) { return num(H.alcance, 1.4); }   /* m: até onde o barrilete é seguido a partir da caixa */
  /* a BORDA da peça onde a coordenada a vale va: o maior b das arestas que passam ali (a chamada pousa na tampa inclinada e na parede cônica, não no canto da caixa envolvente) */
  function borda(ms, a, b, va, senao) {
    var mx = -Infinity; ms.forEach(function (m) { for (var i = 0; i < m.idx.length; i++) { var p = m.idx[i] * 3, q = m.idx[i % 3 === 2 ? i - 2 : i + 1] * 3, da = m.pos[p + a] - va, db = m.pos[q + a] - va; if (da * db > 0 || da === db) continue; mx = Math.max(mx, m.pos[p + b] + (m.pos[q + b] - m.pos[p + b]) * da / (da - db)); } });
    return isFinite(mx) ? mx : senao;
  }
  /* UM CORTE da caixa: eixo "x" (plano z = centro, olhando para −z) ou "z" (plano x = centro, olhando para +x), com a mesma convenção do corte de arquitetura */
  function corteCaixaDagua(c, r, eixo, letra, H, o) {
    var P = PR(), h = o.h, k = o.k, larg = H.larg, br = H.br, q = r.q, ez = eixo === "x", coord = ez ? r.f.z : r.f.x, mx = r.mx, mg = 0.12, base = ez ? "z" : "-x";
    var u0 = (ez ? mx.x0 : mx.z0) - mg, u1 = (ez ? mx.x1 : mx.z1) + mg, yT = Math.max(mx.y1 + 0.05, r.b.y1 + num(o.folgaT, 8) / k), partes = {}; r.bar.tubos.forEach(function (t) { partes[t.id] = t; });
    /* os dois cortes descem até a mesma altura (o topo do que está embaixo da caixa): lado a lado, o mesmo nível fica na mesma linha */
    var yB = o.yB != null ? o.yB : mx.y0 - 0.12;
    var mc = corteArq(r.dados, eixo, coord, u0 - 0.6, u1 + 0.6);
    if (mc) { mc.paredes.forEach(function (w) { if (w.yt < yB || w.yb > yT) { if (!(w.yt < yB && yB - w.yt < 0.5)) return; } if (w.u1 > u0 - 0.45 && w.u0 < u0) u0 = Math.min(u0, w.u0 - 0.05); if (w.u0 < u1 + 0.45 && w.u1 > u1) u1 = Math.max(u1, w.u1 + 0.05); }); if (o.yB == null) mc.paredes.concat(mc.lajes.map(function (l) { return { yt: l.y1 }; })).forEach(function (w) { if (w.yt < yB + 0.25 && w.yt > yB - 0.6 && w.yt < r.b.y0) yB = Math.min(yB, w.yt - 0.2); }); }
    var rede = malhasRede(c, { x0: mx.x0 - mg, x1: mx.x1 + mg, y0: yB, y1: yT, z0: mx.z0 - mg, z1: mx.z1 + mg }, corProduto, function (t) { return !!partes[t.id] || t.sistema === "agua_fria"; });
    var ax = { eixo: base }, bT = P.janelaDe(r.tanque, ax, 0), sinal = ez ? 1 : -1, d0 = coord * sinal;
    /* o que está na frente do plano e taparia a caixa fica para o outro corte */
    rede = rede.filter(function (m) { var b = P.janelaDe([m], ax, 0), s = 0; for (var i = ez ? 2 : 0; i < m.pos.length; i += 3) s += m.pos[i] * sinal; s /= m.pos.length / 3; return !(s > d0 + 0.05 && b.u0 < bT.u1 && b.u1 > bT.u0 && b.v0 < bT.v1 && b.v1 > bT.v0); });
    var J = { u0: u0, u1: u1, v0: yB, v1: yT }, agua = r.naMax != null ? { y: r.naMax, cor: "#7db4e2" } : null;
    var tq = r.tanque.map(function (m, i) { var x = {}; for (var kk in m) x[kk] = m[kk]; x.grupo = "tanque"; x.casca = 0.006; x.corCorte = "#1c3765"; x.cor = "#a9c1e0"; x.suave = 0.3; x.agua = agua; x.id = "tanque"; return x; }), pc = r.pecas.map(function (m) { var x = {}; for (var kk in m) x[kk] = m[kk]; x.inteiro = true; return x; });
    var ap = apoioDe(mc, r, ez), v = null; function projetar() { v = v || P.vista(tq.concat(pc, rede, r.boia && ez ? r.boia : []), { eixo: base, corte: coord, k: k, px: 9, janela: J }); }   /* só na hora de desenhar: a escala é tentada várias vezes antes */
    var niveis = [["Topo da tampa", r.b.y1], r.naMax != null ? ["N.A. máx.", r.naMax] : null, r.naMin != null ? ["N.A. mín.", r.naMin] : null, ["Fundo do reservatório", r.b.y0]].filter(Boolean);
    var topoP = null; if (mc) mc.paredes.forEach(function (w) { if (w.yt > yB && w.yt < r.b.y0 && !w.muro) topoP = topoP == null ? w.yt : Math.max(topoP, w.yt); }); if (topoP != null) niveis.push(["Topo da parede", topoP]);
    var wNiv = ez ? Math.max.apply(null, niveis.map(function (n) { return larg(n[0] + " +" + br(n[1], 2), h); })) + 1 : 0, wCot = ez ? 8 : 0, wR = ez ? num(o.wDir, 40) : num(o.wDir, 2);
    function desenhar(D, x, y) {
      projetar(); var X0 = x + wNiv + wCot, Y0 = y; function X(u) { return X0 + (u - u0) * k; } function Y(yy) { return Y0 + (yT - yy) * k; }
      var jan = [X0, Y0, X(u1), Y(yB)], obst = desenhaArq(D, mc, X, Y, jan), its = [];
      /* níveis à esquerda e, por fora deles, a altura da caixa e o vão até o que está embaixo (antes da peça: a linha passa por trás do tubo) */
      if (ez) {
        var xc = x + 5; its = niveis.map(function (n) {
          var xp = X0, na0 = /^N\.A\./.test(n[0]); if (n[0] === "Topo da parede") mc.paredes.forEach(function (w) { if (Math.abs(w.yt - n[1]) < 1e-6 && w.u0 < (u0 + u1) / 2) xp = Math.max(X0, X(w.u0)); });
          else { var dy = n[1] === r.b.y1 ? 0.4 : n[1] === r.b.y0 ? -0.6 : 0; for (xp = X(bT.u0) - 0.5; xp < X((bT.u0 + bT.u1) / 2) && !v.ocupado(xp - X0, Y(n[1]) + dy - Y0 - 0.2, xp - X0 + 0.5, Y(n[1]) + dy - Y0 + 0.2);) xp += 0.5; if (na0) xp += 0.6; }   /* a linha encosta na borda da peça */
          return { p: [xp, Y(n[1])], cota: !na0, t: n[0] + " " + (n[1] >= 0 ? "+" : "") + br(n[1], 2) };
        });
        niveisEsq(D, its, x + wCot, xc, h); its.forEach(function (n) { obst.push([xc, n.yl - 0.2, n.p[0], n.yl + 0.2], [x + wCot, n.yl - h, x + wCot + larg(n.t, h), n.yl]); });
        var ys = [Y(r.b.y1), Y(r.b.y0)], ts = [br(r.b.y1 - r.b.y0, 2)]; if (topoP != null) { ys.push(Y(topoP)); ts.push(br(r.b.y0 - topoP, 2)); } cotasV(D, ys, xc, ts, h, null, larg);
      }
      P.desenhar(D, v, X0, Y0, { penaCorte: 0.22 });
      /* a linha d'água, de parede a parede, no nível máximo */
      var mu = (P.janelaDe(r.tanque, ax, 0).u0 + P.janelaDe(r.tanque, ax, 0).u1) / 2, corte = v.cortes.filter(function (z) { return z.id === "tanque"; })[0];
      if (r.naMax != null && corte) {
        var yn = v.Y(r.naMax), xe = -Infinity, xd = Infinity, xm = v.X(mu); corte.bordas.forEach(function (b) { if ((b[1] - yn) * (b[3] - yn) <= 0) { var xx = b[1] === b[3] ? b[0] : b[0] + (yn - b[1]) / (b[3] - b[1]) * (b[2] - b[0]); if (xx < xm) xe = Math.max(xe, xx); else xd = Math.min(xd, xx); } });
        if (isFinite(xe) && isFinite(xd)) { lin(D, X0 + xe, Y0 + yn, X0 + xd, Y0 + yn, K.cor.aguaLinha, 0.25); var xt = X0 + xm + (ez ? 4 : 9); poli(D, [[xt, Y0 + yn], [xt - 1.3, Y0 + yn - 2.1], [xt + 1.3, Y0 + yn - 2.1]], "#ffffff", K.cor.aguaLinha, 0.2, "HID-SIMBOLO"); [0.8, 1.5].forEach(function (dy, i) { lin(D, xt - 1.6 + i * 0.6, Y0 + yn + dy, xt + 1.6 - i * 0.6, Y0 + yn + dy, K.cor.aguaLinha, 0.15); }); }
      }

      /* os nomes: cada peça com a chamada fina e o texto ao lado, em lugar livre */
      var nomes = [], usado = {};
      function uv(p) { return [X(ez ? p.x : p.z), Y(p.y)]; } function dentroJ(p) { return p[0] > X0 + 1 && p[0] < X(u1) - 1 && p[1] > Y0 + 1 && p[1] < Y(yB) - 1; }
      function visivel(p) { return v.ocupado(p[0] - X0 - 0.4, p[1] - Y0 - 0.4, p[0] - X0 + 0.4, p[1] - Y0 + 0.4) > 0; }
      var quais = ez ? /alimentacao|saida|tomada|barrilete|ventilacao|coluna|respiro|coletor/ : /extravasor|limpeza|coletor|coluna/, na = {}; rede.forEach(function (m) { na[m.id] = 1; });
      var porParte = {}; r.bar.tubos.forEach(function (t) { if (!quais.test(t.parte) || !na[t.id]) return; var a = uv(t.p1), b = uv(t.p2), L = hip(b[0] - a[0], b[1] - a[1]); if (L < 1.5) return; [0.5, 0.75, 0.25, 0.9].some(function (g) { var p = [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g]; if (!dentroJ(p) || !visivel(p)) return false; if (!porParte[t.parte] || L > porParte[t.parte].L) porParte[t.parte] = { L: L, p: p, t: t }; return true; }); });
      Object.keys(porParte).forEach(function (g) { var e = porParte[g], nm = NOME_PARTE[g] || g, cl = g === "coluna" ? arr(r.bar.colunas).filter(function (z) { return z.nome; })[0] : null; if (cl) nm = "Coluna " + cl.nome; if (g === "coletor" && r.inter) { nomes.push({ p: e.p, t: r.inter, L: e.L }); return; } var mais = cl ? linhasDN(c, e.t.id, e.t.dn, nivelDe(br)) : []; nm += e.t.dn ? " DN " + e.t.dn : ""; nomes.push(mais.length ? { p: e.p, linhas: [nm].concat(mais), L: e.L } : { p: e.p, t: nm, L: e.L }); });
      var RD = c.rede || {}; arr(RD.acessorios).forEach(function (a) { if (!na[a.id] || !NOME_REG[a.acessorio] || usado[a.id]) return; usado[a.id] = 1; var p = uv(a.centro), t = partes[a.trecho] || partes[a.novoId]; if (!dentroJ(p) || (t && !quais.test(t.parte))) return; nomes.push({ p: p, t: NOME_REG[a.acessorio] + " DN " + a.dn, L: 0 }); });
      if (ez && r.boia) { var fl = r.boia.filter(function (m) { return m.material === "Polipropileno azul"; }), bb = P.janelaDe(fl.length ? fl : r.boia, ax, 0); nomes.push({ p: fl.length ? [X((bb.u0 + bb.u1) / 2), Y((bb.v0 + bb.v1) / 2)] : [X((bb.u0 + bb.u1) / 2 + 0.03), Y(bb.v0 + 0.04)], t: "Torneira de boia", L: 0 });   /* o nome aponta para o flutuador, não para o vão embaixo da haste */ }
      if (ez) nomes.push({ p: [X((bT.u0 + bT.u1) / 2 + 0.2), Y(borda(r.tanque, 0, 1, (bT.u0 + bT.u1) / 2 + 0.2, r.b.y1) - 0.012)], t: "Tampa" + (num(r.av.valores && r.av.valores.Diametro_tampa, 0) ? " Ø " + br(r.av.valores.Diametro_tampa, 2) + " m" : ""), L: 0 });
      /* sem laje, base ou parede sob a caixa no modelo: nada é inventado; a falta vai para os avisos da tela e a folha remete ao projeto estrutural */
      if (ez && !ap) nomes.push({ p: [X(bT.u0 + (bT.u1 - bT.u0) * 0.3), Y(r.b.y0) + 0.4], t: "Apoio: ver projeto estrutural", alt: [["Apoio: ver", "projeto estrutural"]], L: 0, baixo: true });   /* 28/12/2026: presa no meio do fundo, a chamada não cabia embaixo (a descida passa ali) e subia por dentro da caixa até a tampa */
      /* a ligação da caixa que ficou sem tubo é dita em vermelho, na boca dela */
      Object.keys(LIG_NOME).forEach(function (g) {
        if (!r.lig || !r.lig[g] || r.lig[g].tubo || (/alim|cons/.test(g) !== ez)) return; var kc = r.cons.filter(function (k0) { return LIG_RE[g].test(txt(k0.id)); })[0]; if (!kc) return;
        var pc0 = uv(r.mundo(kc)); if (dentroJ(pc0)) nomes.push({ p: pc0, linhas: [LIG_NOME[g] + ":", "sem tubo no modelo"], cor: "#c00000", L: 0 });
      });
      /* a ponta livre do extravasor e da limpeza, onde o modelo termina a tubulação */
      {
        var ponta = null, exl = r.bar.tubos.filter(function (t) { return /extravasor|limpeza/.test(t.parte); });
        exl.forEach(function (t) { [t.p1, t.p2].forEach(function (p, ip) { var preso = exl.some(function (z) { return z !== t && [z.p1, z.p2].some(function (g) { return Math.abs(g.x - p.x) + Math.abs(g.y - p.y) + Math.abs(g.z - p.z) < 0.06; }); }), o2 = ip ? t.p1 : t.p2; if (!preso && o2.y - p.y > 0.05 && (!ponta || p.y < ponta.y)) ponta = p; }); });
        /* o nome sai no corte em que o tubo é visto (28/12/2026): no outro, a descida fica do lado que foi cortado fora e a chamada apontava para o vazio */
        var pV = ponta ? uv({ x: ponta.x, y: ponta.y + 0.03, z: ponta.z }) : null; if (ponta && dentroJ(pV) && visivel(pV)) nomes.push({ p: pV, linhas: ["Saída livre do extravasor", "e da limpeza"], L: 0 });
      }
      nomes.sort(function (a, b) { return (b.centro ? 1 : 0) - (a.centro ? 1 : 0) || a.p[1] - b.p[1]; });
      var fora = nomes;
      var cC = r.q.volume != null ? br(r.q.volume, 0) + " L" : ""; var yC = r.b.y1 - Math.max(0.075, (r.b.y1 - r.b.y0) * 0.25); fora.push({ p: [X(borda(r.tanque, 1, ez ? 0 : 2, yC, bT.u1) - 0.05), Y(yC)], t: txt(q.nome) + (cC ? " - " + cC : ""), L: 0 });
      var falta = rotula(D, fora, { h: h, larg: larg, v: v, x: X0, y: Y0, obst: obst, area: [x + (ez ? wCot : 0.5), Y0 - 3, X(u1) + wR, Y(yB) - 0.5] }); if (falta.length && o.avisos) o.avisos.push("Reservatório " + q.nome + ", corte " + letra + "-" + letra + ": sem lugar para " + falta.map(function (f) { return f.t || f.linhas[0]; }).join(", ") + ".");
    }
    return { w: wNiv + wCot + (u1 - u0) * k + wR, h: (yT - yB) * k, desenhar: desenhar, letra: letra, mc: mc, u0: u0, u1: u1, yB: yB, eixo: eixo, coord: coord, semApoio: !ap };
  }
  function apoioDe(mc, r, ez) { if (r.b.y0 <= 0.05) return true; if (!mc) return false; var a = ez ? r.b.x0 : r.b.z0, b = ez ? r.b.x1 : r.b.z1, y = r.b.y0; function sob(u0, u1, t) { return Math.abs(t - y) <= 0.08 && u1 > a && u0 < b; } return mc.paredes.some(function (w) { return sob(w.u0, w.u1, w.yt); }) || mc.lajes.some(function (l) { return sob(l.u0, l.u1, l.y1); }) || arr(mc.pecas).some(function (p) { return !p.poli && !p.caixaDagua && sob(p.u0, p.u1, p.y1); }); }
  /* A PLANTA da caixa: a peça, o barrilete e os registros vistos de cima, a parede de baixo em cinza claro e as marcas dos dois cortes */
  /* luminância da cor de fundo: o nome da caixa era azul-escuro sobre a tampa azul-escura e não se lia (28/12/2026) */
  function escura(cor) { var q = /^#(..)(..)(..)$/.exec(txt(cor)); return !!q && 0.299 * parseInt(q[1], 16) + 0.587 * parseInt(q[2], 16) + 0.114 * parseInt(q[3], 16) < 140; }
  function plantaCaixaDagua(c, r, cts, H, o) {
    var P = PR(), h = o.h, k = o.k, larg = H.larg, br = H.br, mx = r.mx, mg = 0.12, partes = {}; r.bar.tubos.forEach(function (t) { partes[t.id] = t; });
    var x0 = mx.x0 - mg, x1 = mx.x1 + mg, z0 = mx.z0 - mg, z1 = mx.z1 + mg; cts.forEach(function (ct) { if (!ct) return; if (ct.eixo === "x") { x0 = Math.min(x0, ct.u0); x1 = Math.max(x1, ct.u1); } else { z0 = Math.min(z0, ct.u0); z1 = Math.max(z1, ct.u1); } });
    z1 += num(o.folgaB, 7) / k;   /* faixa livre embaixo da caixa: os nomes ficam numa linha só, dentro do vão e longe da parede */
    var rede = malhasRede(c, { x0: x0, x1: x1, y0: mx.y0 - 0.1, y1: mx.y1 + 0.1, z0: z0, z1: z1 }, corProduto, function (t) { return !!partes[t.id]; });
    var v = null, wC = 13, hC = 13, cx = cts.filter(function (t) { return t && t.eixo === "x"; })[0], cz = cts.filter(function (t) { return t && t.eixo === "z"; })[0], xs = face(cx, r.b.x0, r.b.x1, x0, x1), zs = face(cz, r.b.z0, r.b.z1, z0, z1);
    /* da borda da caixa à face da parede mais perto, nos dois sentidos */
    function face(ct, a, b, lo, hi) { var L = null, R = null; if (ct && ct.mc) ct.mc.paredes.forEach(function (w) { if (w.muro || w.u1 < lo || w.u0 > hi) return; if (w.u1 <= a + 0.02 && (L == null || w.u1 > L)) L = w.u1; if (w.u0 >= b - 0.02 && (R == null || w.u0 < R)) R = w.u0; }); return [L, a, b, R].filter(function (t) { return t != null; }); }
    function desenhar(D, x, y) {
      v = v || P.vista(r.tanque.concat(r.pecas, rede), { eixo: "cima", k: k, px: 9, janela: { u0: x0, u1: x1, v0: z0, v1: z1 } });
      var X0 = x + wC, Y0 = y; function X(u) { return X0 + (u - x0) * k; } function Y(z) { return Y0 + (z - z0) * k; } var jan = [X0, Y0, X(x1), Y(z1)], obst = [];
      arr(r.dados && r.dados.paredes).forEach(function (w) { if (w.status === "demolido" || w.muro || w.topo > r.b.y1 + 3) return; var Pq = recortaRet(w.pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), jan); if (Pq.length < 3) return; obst.push(caixa2(Pq)); });
      /* 29/12/2026: a parede sai como UMA peça, com a quina fechada e aberta na borda do desenho (js/hidparedes.js); era um retângulo por parede, um por cima do outro */
      var HPd = dep("HidParedes", "./hidparedes.js"), recP = { x0: x0, x1: x1, z0: z0, z1: z1 }, vivas = arr(r.dados && r.dados.paredes).filter(function (w) { return w.status !== "demolido" && !w.muro && !(w.topo > r.b.y1 + 3); });
      var PG = HPd.poligonos(vivas, [], [], recP, function (p, b) { return recortaRet(p, [b.x0, b.z0, b.x1, b.z1]); });
      PG.polys.forEach(function (p) { poli(D, p.map(function (q) { return [X(q[0]), Y(q[1])]; }), "#efefef", null, 0); });
      HPd.contornoUniao(PG.polys, recP).forEach(function (sg) { lin(D, X(sg[0][0]), Y(sg[0][1]), X(sg[1][0]), Y(sg[1][1]), "#4a4f55", 0.25, "HID-PAREDE"); });
      P.desenhar(D, v, X0, Y0, {});
      var nomes = [], na = {}; rede.forEach(function (m) { na[m.id] = 1; }); function uv(p) { return [X(p.x), Y(p.z)]; } function dentroJ(p) { return p[0] > X0 + 1 && p[0] < X(x1) - 1 && p[1] > Y0 + 1 && p[1] < Y(z1) - 1; }
      function sobCaixa(p) { return hip(p[0] - X(r.f.x), p[1] - Y(r.f.z)) < (r.b.x1 - r.b.x0) / 2 * k - 0.5; }
      var pp = {}; r.bar.tubos.forEach(function (t) { if (!na[t.id] || t.parte === "coluna" || t.parte === "ventilacao") return; var a = uv(t.p1), b = uv(t.p2), L = hip(b[0] - a[0], b[1] - a[1]); if (L < 1) return; [0.5, 0.75, 0.3].some(function (g) { var p = [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g]; if (!dentroJ(p) || sobCaixa(p)) return false; if (!pp[t.parte] || L > pp[t.parte].L) pp[t.parte] = { L: L, p: p, t: t }; return true; }); });
      Object.keys(pp).forEach(function (g) { nomes.push({ p: pp[g].p, t: (NOME_PARTE[g] || g) + (pp[g].t.dn ? " DN " + pp[g].t.dn : ""), vez: g === "barrilete" ? 1 : g === "alimentacao" ? 2 : 3 }); });
      arr(r.bar.colunas).forEach(function (z) { var p = [X(z.x), Y(z.z)]; if (!dentroJ(p)) return; var nm = "Coluna " + txt(z.nome) + (z.dn ? " DN " + z.dn : ""), mais = linhasDN(c, z.id, z.dn, nivelDe(br)); nomes.push(mais.length ? { p: p, linhas: [nm].concat(mais), vez: 0 } : { p: p, t: nm, vez: 0 }); });
      arr((c.rede || {}).acessorios).forEach(function (a) { if (!na[a.id] || !NOME_REG[a.acessorio] || Math.abs(num(a.dir && a.dir.y, 0)) > 0.7) return; var p = uv(a.centro); if (dentroJ(p) && !sobCaixa(p)) nomes.push({ p: p, t: "RE DN " + a.dn, vez: 4 }); });
      nomes.sort(function (p, q) { return p.vez - q.vez; });   /* quem fica encostado na parede escolhe o lugar primeiro */
      /* cotas primeiro (são obstáculo dos nomes): embaixo e à esquerda, da caixa até a face da parede */
      if (xs.length > 1) cotasH(D, xs.map(X), Y(z1) + 6, xs.slice(1).map(function (t, i) { return br(t - xs[i], 2); }), h, Y(z1) + 1); if (zs.length > 1) cotasV(D, zs.map(Y), X0 - 5, zs.slice(1).map(function (t, i) { return br(t - zs[i], 2); }), h, X0 - 1, larg);
      /* as linhas dos cortes */
      if (cx) [[X0 - 1, 1], [X(x1) + 1, -1]].forEach(function (g) { marcaCorte(D, g[0], Y(cx.coord), 0, g[1], cx.letra, h); }); if (cz) [[Y0 - 1, 1], [Y(z1) + 1, -1]].forEach(function (g) { marcaCorte(D, X(cz.coord), g[0], 1, g[1], cz.letra, h); obst.push([X(cz.coord) - 4, g[0] - 4, X(cz.coord) + 4, g[0] + 4]); });
      var cC = r.q.volume != null ? br(r.q.volume, 0) + " L" : "", xc = X(r.f.x), yc = Y(r.f.z), cxT = r.tanque.map(function (m) { var q = P.caixaDe([m]); return { m: m, q: q, a: (q.x1 - q.x0) * (q.z1 - q.z0) }; }).filter(function (g) { return g.q.x0 < r.f.x && g.q.x1 > r.f.x && g.q.z0 < r.f.z && g.q.z1 > r.f.z; }), aM = Math.max.apply(null, cxT.map(function (g) { return g.a; }).concat(0)), topo = cxT.filter(function (g) { return g.a > aM * 0.2; }).sort(function (p, q) { return q.q.y1 - p.q.y1; })[0], corN = topo && escura(topo.m.cor) ? "#ffffff" : "#1c3d57";   /* nome por cima da tampa preta: branco */
      D.texto(xc, yc - 0.6, txt(r.q.nome), h * 1.25, { al: "C", cor: corN }); if (cC) D.texto(xc, yc + h * 1.4, cC, h, { al: "C", cor: corN });
      var falta = rotula(D, nomes, { h: h, larg: larg, v: v, x: X0, y: Y0, obst: obst, area: [X0 + 0.5, Y0 + 0.5, X(x1) + num(o.wDir, 0), Y(z1) - 0.5] }); if (falta.length && o.avisos) o.avisos.push("Reservatório " + r.q.nome + ", planta: sem lugar para " + falta.map(function (f) { return f.t; }).join(", ") + ".");
    }
    return { w: wC + (x1 - x0) * k + 3 + num(o.wDir, 0), h: (z1 - z0) * k + hC, semParede: xs.length < 3 && zs.length < 3, desenhar: desenhar };
  }
  function marcaCorte(D, x, y, vert, s, letra, h) {   /* o traço grosso na borda, a seta para onde o corte olha e a letra */
    if (!vert) { lin(D, x, y, x + s * 3.5, y, "#111111", 0.45); poli(D, [[x, y - 2.8], [x - 1, y], [x + 1, y]], "#111111", null, 0, "HID-SIMBOLO"); D.texto(x, y + h * 1.25, letra, h, { al: "C" }); }
    else { lin(D, x, y, x, y + s * 3.5, "#111111", 0.45); poli(D, [[x + 2.8, y], [x, y - 1], [x, y + 1]], "#111111", null, 0, "HID-SIMBOLO"); D.texto(x - 1.2, y + h * 0.4, letra, h, { al: "D" }); }
  }
  /* ================================================================ CORTE ESQUEMÁTICO DO SANITÁRIO */
  /* ⚠ PEDIDO DO ROGÉRIO (27/12/2026): "o corte esquemático tá feio demais". O esquema vertical era um retângulo no lugar da caixa e traços soltos; não dizia onde o tubo passa.
     Aqui é um CORTE do cômodo: o plano fica junto à parede oposta à dos tubos e olha para ela; a parede cortada sai com hachura na espessura do modelo, as louças, os registros, as caixas e os
     tubos são as malhas do modelo em elevação, na escala, e o tubo leva a cor do sistema (o tubo embutido na parede do fundo aparece: é o que se quer ver).
     O que o modelo não tem (laje, telhado, cota do terreno) não é desenhado nem suposto. */
  var LADOS = [{ id: "x1", eixo: "z", base: "-x", s: 1 }, { id: "x0", eixo: "z", base: "x", s: -1 }, { id: "z0", eixo: "x", base: "z", s: 1 }, { id: "z1", eixo: "x", base: "-z", s: -1 }];
  var NOME_LOUCA = [[/bacia/, "Bacia sanitária"], [/lavatorio|cuba/, "Lavatório"], [/misturador-embutir/, "Misturador"], [/chuveiro/, "Chuveiro"], [/ducha-higienica/, "Ducha higiênica"], [/mictorio/, "Mictório"], [/tanque/, "Tanque"], [/pia/, "Pia"], [/banheira/, "Banheira"], [/bide/, "Bidê"], [/torneira/, "Torneira"], [/valvula-descarga/, "Válvula de descarga"]];   /* a válvula entra com a malha dela: sem ela o corte mostrava um vão no meio da descida (28/12/2026) */
  function nomeLouca(id) { for (var i = 0; i < NOME_LOUCA.length; i++) if (NOME_LOUCA[i][0].test(id)) return NOME_LOUCA[i][1]; return null; }
  /* o lado do cômodo com mais tubo em pé: é para ele que o corte olha */
  function ladoDosTubos(c, amb) {
    var nota = { x0: 0, x1: 0, z0: 0, z1: 0 }, fx = 0.35;   // hid:ok m a partir da face de fora do cômodo: parede e enchimento
    arr(c.rede && c.rede.trechos).forEach(function (t) {
      if (!t.p1 || !t.p2) return; var L = Math.abs(t.p1.y - t.p2.y); if (L < 0.2 || hip(t.p1.x - t.p2.x, t.p1.z - t.p2.z) > L * 0.2) return; var x = (t.p1.x + t.p2.x) / 2, z = (t.p1.z + t.p2.z) / 2;
      if (x < amb.x0 - 0.1 || x > amb.x1 + 0.1 || z < amb.z0 - 0.1 || z > amb.z1 + 0.1) return;
      if (x - amb.x0 < fx) nota.x0 += L; if (amb.x1 - x < fx) nota.x1 += L; if (z - amb.z0 < fx) nota.z0 += L; if (amb.z1 - z < fx) nota.z1 += L;
    });
    return LADOS.slice().sort(function (a, b) { return nota[b.id] - nota[a.id]; });
  }
  /* c = contexto da prancha; amb = { nome, x0, x1, z0, z1, aparelhos, pavCota }; o = { h, k (mm de papel por metro), avisos, semCaixa } → { w, h, desenhar } ou null */
  /* ⚠ ONDE O DN DA COLUNA MUDA (28/12/2026): o corte do banheiro dizia "AF-1 DN 40" e a folha do reservatório "Coluna AF-1 DN 50" — os dois certos, cada um no seu pedaço. O nome segue com o DN
     do pedaço desenhado e uma segunda linha diz o do pedaço que a vista não mostra ("DN 50 acima de +2,77"). sg = o nível escrito como nas outras cotas da vista. → [linhas] */
  function nivelDe(br) { return function (y) { return (y >= 0 ? "+" : "") + br(y, 2); }; }   /* o nível como na folha do reservatório */
  function linhasDN(c, id, dn, sg) {
    var f = c.ix && c.ix.faixas && c.ix.faixas[id], out = []; if (!f) return out;
    for (var i = 0; i < f.length; i++) { if (f[i].dn !== dn) continue; if (i) out.push("DN " + f[i - 1].dn + " acima de " + sg(f[i - 1].y0)); if (i + 1 < f.length) out.push("DN " + f[i + 1].dn + " abaixo de " + sg(f[i + 1].y1)); break; }
    return out;
  }
  function corteSanitario(c, amb, H, o) {
    var P = PR(), est = c.modelo && c.modelo.estado, aval = c.modelo && c.modelo.avaliarFam, dados = H.dadosArq ? H.dadosArq(c) : null; if (!P || typeof aval !== "function" || !est || !amb) return null;
    var fams = arr(est.familias).filter(function (f) { return nomeLouca(txt(f.famId)) && (arr(amb.aparelhos).indexOf(f.id) >= 0 || /valvula-descarga/.test(txt(f.famId)) && f.y > num(amb.pavCota, 0) && f.y < num(amb.pavCota, 0) + 2.5 && f.x > amb.x0 - 0.05 && f.x < amb.x1 + 0.05 && f.z > amb.z0 - 0.05 && f.z < amb.z1 + 0.05); });   /* a válvula mora na parede e não entra na lista de aparelhos do cômodo; hid:ok m */ if (!fams.some(function (f) { return /bacia/.test(f.famId); })) return null;
    var LD = ladoDosTubos(c, amb)[0], ex = LD.eixo === "x", h = o.h, k = o.k, larg = H.larg, br = H.br, cota = num(amb.pavCota, 0), e;
    var a0 = ex ? amb.x0 : amb.z0, a1 = ex ? amb.x1 : amb.z1, dLo = ex ? amb.z0 : amb.x0, dHi = ex ? amb.z1 : amb.x1, longe = LD.id === "x0" || LD.id === "z0";   /* longe: os tubos no lado de coordenada menor, o olho no de maior */
    function prof(p) { return ex ? p.z : p.x; } function aoLongo(p) { return ex ? p.x : p.z; }
    /* o plano: logo depois da face de dentro da parede de cá, antes da primeira louça, onde não passe por vão de porta se der */
    var cand = [], perto = null; fams.forEach(function (f) { var v = prof(f); perto = perto == null ? v : longe ? Math.max(perto, v) : Math.min(perto, v); });
    for (e = 0.26; e < 1.2; e += 0.06) { var cc = longe ? dHi - e : dLo + e; if (longe ? cc > perto + 0.1 : cc < perto - 0.1) cand.push(cc); } if (!cand.length) cand.push(longe ? dHi - 0.26 : dLo + 0.26);   // hid:ok m
    var mc = null, coord = cand[0]; for (e = 0; e < cand.length; e++) { var m0 = corteArq(dados, LD.eixo, cand[e], a0 - 1.6, a1 + 1.6), furo = m0 && m0.paredes.some(function (w) { return w.u1 > a0 - 0.05 && w.u0 < a1 + 0.05 && arr(w.aberturas).some(function (g) { return g.y0 <= cota + 0.05; }); }); if (!mc || !furo) { mc = m0; coord = cand[e]; } if (m0 && !furo) break; }
    /* o que entra: a rede do cômodo e, para fora da parede dos tubos, até a caixa que recebe o ramal */
    var FORA = 1.7, bx = { x0: amb.x0 - 0.05, x1: amb.x1 + 0.05, z0: amb.z0 - 0.05, z1: amb.z1 + 0.05, y0: cota - 1.6, y1: cota + 30 }; bx[LD.id] += (longe ? -1 : 1) * FORA; bx[ex ? (longe ? "z1" : "z0") : (longe ? "x1" : "x0")] = coord;   // hid:ok m
    var u0 = a0 - 0.14, u1 = a1 + 0.14, cx = null;   // hid:ok m de terreno para fora da parede
    /* as caixas (inspeção, gordura) logo depois da parede do lado também aparecem, se ficam perto */
    arr(c.rede && c.rede.pecas).forEach(function (q) { if (!/^caixa_(inspecao|gordura|passagem)/.test(txt(q.peca)) || Math.abs(num(q.y, 0) - cota) > 0.6) return; var d = prof(q), u = aoLongo(q); if (d < bx[ex ? "z0" : "x0"] - 0.05 || d > bx[ex ? "z1" : "x1"] + 0.05) return; if (u > u1 - 0.3 && u < a1 + 1.4) u1 = Math.max(u1, u + 0.25); if (u < u0 + 0.3 && u > a0 - 1.4) u0 = Math.min(u0, u - 0.25); });
    bx[ex ? "x0" : "z0"] = u0; bx[ex ? "x1" : "z1"] = u1;
    /* a caixa d'água que alimenta o cômodo, quando está em cima dele */
    var resv = null; if (!o.semCaixa) arr(est.familias).forEach(function (f) { if (/^hid-(caixa-dagua|reservatorio|cisterna)/.test(txt(f.famId)) && f.y > cota + 1.8 && f.y < cota + 6 && aoLongo(f) > a0 - 0.2 && aoLongo(f) < a1 + 0.2 && prof(f) > dLo - 0.5 && prof(f) < dHi + 0.5) resv = resv || f; });
    var topoP = null; if (mc) mc.paredes.forEach(function (w) { if (!w.muro && w.u1 > a0 && w.u0 < a1 && w.yb < cota + 1) topoP = topoP == null ? w.yt : Math.max(topoP, w.yt); }); if (topoP == null) topoP = cota + 2.8;   // hid:ok altura de desenho quando não há parede no modelo
    function resvTubo(t) { return /^bar-/.test(txt(t.id)); }
    function malhasDe(f) { var av = null; try { av = aval(f.famId, f.tipoId, f.inst || {}); } catch (e0) { av = null; } return P.daFamilia(av, f, { cores: COR_FAM }).filter(function (m) { return m.pos.length && !/^gravação/.test(txt(m.material)); }); }
    var ax = { eixo: LD.base }, louca = [], lc = {}; fams.forEach(function (f) { var ms = malhasDe(f); if (!ms.length) return; lc[f.id] = { f: f, b: P.janelaDe(ms, ax, 0) }; ms.forEach(function (m) { m.id = f.id; m.inteiro = true; louca.push(m); }); });
    var cxm = resv ? malhasDe(resv) : [], bR = cxm.length ? P.janelaDe(cxm, ax, 0) : null; cxm.forEach(function (m) { m.id = "caixa-dagua"; m.inteiro = true; if (/^PVC marrom/.test(txt(m.material))) m.cor = clareia(H.corSis("agua_fria"), -0.22); });   /* o adaptador da caixa no tom das conexões deste corte: marrom, a saída ficava metade marrom e metade azul (28/12/2026) */
    /* ⚠ o tubo por FORA da parede do fundo (a ventilação que sobe na fachada) não é o tubo embutido: sai em tom claro e o nome diz "(externo)" — com a cor cheia parecia correr dentro do sanitário */
    var foraP = longe ? dLo : dHi; function externo(t) { if (!t.p1 || !t.p2) return false; var d = (prof(t.p1) + prof(t.p2)) / 2, y = (t.p1.y + t.p2.y) / 2; return y > cota + 0.05 && (longe ? d < foraP - 0.05 : d > foraP + 0.05); }   // hid:ok m
    var rede = malhasRede(c, bx, function (t) { var cr = H.corSis(t.sistema); return !resvTubo(t) && externo(t) ? clareia(cr, 0.45) : cr; }, function (t) { return !(o.semCaixa && /^bar-/.test(txt(t.id))); }, function () { return true; });
    if (!rede.length) return null;
    var jr = P.janelaDe(rede.concat(cxm), ax, 0), yT = Math.max(topoP + 0.12, jr.v1 + 0.06, bR ? bR.v1 + 0.1 : 0), yB = Math.min(jr.v0 - 0.1, cota - 0.35), inv = LD.base === "x" || LD.base === "-z";   /* inv: visto por este lado, a coordenada cresce para a esquerda */
    var uA = inv ? -u1 : u0, uB = inv ? -u0 : u1; function U(p) { return inv ? -aoLongo(p) : aoLongo(p); }
    var J = { u0: uA, u1: uB, v0: yB, v1: yT }, v = null;
    /* níveis */
    function sg(y) { return (y - cota > 0.004 ? "+" : y - cota < -0.004 ? "-" : "±") + br(Math.abs(y - cota), 2); }
    var niv = [["Piso acabado", cota], ["Topo da parede", topoP]], term = null; arr(c.rede.pecas).forEach(function (q) { if (/terminal/.test(txt(q.peca)) && q.x >= bx.x0 && q.x <= bx.x1 && q.z >= bx.z0 && q.z <= bx.z1) term = term == null ? q.y : Math.max(term, q.y); });
    if (term != null) niv.push(["Topo da ventilação", term]); if (bR) { niv.push(["Fundo da caixa", bR.v0]); niv.push(["Topo da tampa", bR.v1]); }
    var wT = Math.max.apply(null, niv.map(function (n) { return larg(n[0] + " " + sg(n[1]), h); })) + 1, wE = wT + 8, wD = num(o.wDir, 2), hI = num(o.hInf, 0);   /* wDir, hInf: branco à direita e embaixo para os nomes (na 1:50 eles não cabem dentro do cômodo) */
    /* a linha que diz o que são Pm e Pju, embaixo do corte, só quando o cálculo tem as pressões */
    var HH = dep("HidHidraulica", "./hidhidraulica.js"), NOTA_P = "Pm e Pju: pressão antes e depois da peça, caixa no nível mínimo. Mín. e máx.: do equipamento (máx. com a água parada).", ix0 = c.ix || {}, LP = ix0.pressao || null, AN = dep("HidPranchasAnalista", "./hidpranchasanalista.js"), COR_SIT = (AN && AN.COR_SIT) || {},
      NOTA_C = [["Projeto em verde: atende.", COR_SIT.verde], ["Amarelo: no limite.", COR_SIT.amarelo], ["Vermelho: não atende.", COR_SIT.vermelho]], temP = !!(HH && c.ix) && rede.some(function (m) { var q = (c.ix.agua_fria || {})[m.id]; return !!q && q.pressaoJusante_kpa != null; }), NP = [NOTA_P], hP = 0;   /* a nota das pressões não alarga o corte: passou da largura do desenho, sai em duas linhas (a folha A0 perdia a escala 1:10 por 28 mm de nota) */
    if (temP) { if (larg(NOTA_P, h) > (uB - uA) * k + wD - 1) NP = NOTA_P.split(". Mín.").map(function (q, i) { return i ? "Mín." + q : q + "."; }); hP = h * ((LP ? 3.5 : 1.9) + 1.55 * (NP.length - 1)); }   // hid:ok mm de papel
    var ids = {}; rede.forEach(function (m) { if (m.trecho && m.trecho.id != null) ids[m.trecho.id] = 1; });   /* o que o corte mostra: quem monta as folhas decide se o esquema vertical ainda é preciso */
    function desenhar(D, x, y) {
      v = v || P.vista(louca.concat(cxm, rede), { eixo: LD.base, k: k, px: 9, janela: J });
      var X0 = x + wE, Y0 = y; function X(u) { return X0 + (u - uA) * k; } function Y(yy) { return Y0 + (yT - yy) * k; } function Xm(u) { return X(inv ? -u : u); }
      var jan = [X0, Y0, X(uB), Y(yB)], xE = X0, xD = X(uB), yP = Y(cota), yF = Y(yB);
      /* o terreno por baixo do piso e em volta: fundo claro e a hachura só na faixa de cima (uma folha inteira riscada apagaria os tubos) */
      poli(D, [[xE, yP], [xD, yP], [xD, yF], [xE, yF]], K.cor.solo, null, 0); hachura(D, [[xE, yP], [xD, yP], [xD, yP + 2.2], [xE, yP + 2.2]], 1.15, K.cor.soloTraco, 0.12, 3, 2);
      /* a parede do fundo em elevação: só o contorno, em tom claro */
      var pe = [], ie = null, id = null; if (mc) mc.paredes.forEach(function (w) { if (w.muro || w.u1 < a0 - 0.1 || w.u0 > a1 + 0.1) return; pe.push(w); if (ie == null || w.u1 < ie) ie = w.u1; if (id == null || w.u0 > id) id = w.u0; }); if (ie == null || !(id > ie)) { ie = a0 + 0.1; id = a1 - 0.1; }
      poli(D, [[Xm(ie), Y(topoP)], [Xm(id), Y(topoP)], [Xm(id), yP], [Xm(ie), yP]], "#f8f9fa", "#c3c8cd", 0.13);
      var mcV = mc; if (mc && inv) { mcV = JSON.parse(JSON.stringify(mc)); [mcV.paredes, mcV.lajes, arr(mcV.pecas), mcV.telhado].forEach(function (L) { L.forEach(function (w) { var t = w.u0; w.u0 = -w.u1; w.u1 = -t; arr(w.aberturas).forEach(function (g) { var t2 = g.u0; g.u0 = -g.u1; g.u1 = -t2; }); if (w.poli) w.poli.forEach(function (q) { q[0] = -q[0]; }); if (w.ya != null) { t = w.ya; w.ya = w.yb; w.yb = t; } }); }); }
      var obst = desenhaArq(D, mcV, X, Y, jan);
      lin(D, xE, yP, xD, yP, "#15181c", 0.5, "HID-CONTEXTO"); obst.push([xE, yP - 0.35, xD, yP + 0.35]);   /* a linha grossa do piso também ocupa lugar: "CS 100x100x50mm" saía riscado por ela */
      /* níveis à esquerda e a cadeia de alturas */
      var xc = x + 5, its = niv.map(function (n) { var xp = X0; if (n[0] === "Topo da parede") xp = Math.min(Xm(ie), Xm(id)) - 0.5; else if (n[0] !== "Piso acabado") { var dy = n[1] === yT ? 0.5 : 0.3; for (xp = X0; xp < xD && !v.ocupado(xp - X0, Y(n[1]) + dy - Y0 - 0.3, xp - X0 + 0.5, Y(n[1]) + dy - Y0 + 0.3);) xp += 0.5; } return { p: [xp, Y(n[1])], cota: true, t: n[0] + " " + sg(n[1]), y: n[1] }; });
      niveisEsq(D, its, x + 8, xc, h); its.forEach(function (n) { obst.push([xc, n.yl - 0.2, n.p[0], n.yl + 0.2]); });
      var ord = niv.slice().sort(function (p, q) { return q[1] - p[1]; }).filter(function (n, i, L) { return !i || L[i - 1][1] - n[1] > 0.02; });
      cotasV(D, ord.map(function (n) { return Y(n[1]); }), xc, ord.slice(1).map(function (n, i) { return br(ord[i][1] - n[1], 2); }), h, null, larg);
      P.desenhar(D, v, X0, Y0, {});
      /* nomes: louças (com a altura do ponto de água), registros, caixas, colunas e o DN de cada corrida */
      /* ⚠ A PRESSÃO ANTES E DEPOIS DE CADA PEÇA (28/12/2026, pedido do Rogério): Pm = montante, Pju = jusante, em mca, do dimensionamento (a mesma escrita do isométrico, js/hidpranchas.js).
         Só o que o cálculo TEM: sem número, a peça sai sem a linha de pressão */
      function pMca(v) { return br(HH.kpaParaM(v), 2) + " mca"; }   // hid:ok casas
      function pressoes(pm, pj) { var L = []; if (!HH || !HH.kpaParaM) return L; if (pm != null) L.push("Pm " + pMca(pm)); if (pj != null) L.push("Pju " + pMca(pj)); return L; }   /* a boca da caixa com a água no nível mínimo dá 0,00: não é pressão, e pCaixa não escreve */
      /* MÍNIMO E MÁXIMO DO EQUIPAMENTO E O DE PROJETO (28/12/2026, pedido do Rogério): o de projeto em verde (atende), amarelo (no limite) ou vermelho (não atende), julgado pelo js/hidpressaocores.js.
         Duas formas: [0] em duas linhas compridas, [1] em quatro curtas, para o vão estreito */
      function formas(pm, pj, lim) {
        if (HH && HH.kpaParaM && pm != null && HH.kpaParaM(pm) < 0.005) return [];   /* mca: escreveria "0,00". Na saída da caixa, com a água no nível mínimo, não há pressão a comparar */
        var P0 = pressoes(pm, pj); if (!P0.length) return []; var cor = (lim && COR_SIT[lim.cor]) || null, mn = lim && lim.pmin > 0 ? "Mín. " + pMca(lim.pmin) : null, mx = lim && lim.pmax > 0 ? "Máx. " + pMca(lim.pmax) : null, L = [mn, mx].filter(Boolean);
        function un(l) { return l.join(" / ").replace(" mca /", " /"); } function pj1(t) { return { t: "Projeto: " + t, cor: cor }; }
        return [(L.length ? [un(L)] : []).concat([pj1(un(P0))]), L.concat(P0.map(function (t) { return { t: "Proj. " + t, cor: cor }; }))];
      }
      function perde(l) { l.perde = 200; return l; }   /* a forma do nome que deixa as pressões de fora: só quando nenhum outro lugar, nem com a chamada comprida, serve */
      function pTrecho(id) { var q = c.ix && ((c.ix.agua_fria || {})[id] || (c.ix.agua_quente || {})[id]); return q || {}; }
      var nomes = [], ja = {}; function dJ(p) { return p[0] > X0 + 0.5 && p[0] < xD - 0.5 && p[1] > Y0 + 0.5 && p[1] < yF - 0.5; } function vis(p) { return v.ocupado(p[0] - X0 - 0.5, p[1] - Y0 - 0.5, p[0] - X0 + 0.5, p[1] - Y0 + 0.5) > 0; }
      var pontoDe = {}; arr(c.rede.ligacoes).forEach(function (l) { if (!l.famInst || !lc[l.famInst]) return; var t = arr(c.rede.trechos).filter(function (q) { return q.id === l.trecho; })[0]; if (t && /^agua/.test(t.sistema)) pontoDe[l.famInst] = l.y; });
      Object.keys(lc).forEach(function (id) {
        var q = lc[id], b = q.b, nm = nomeLouca(txt(q.f.famId)), py = pontoDe[id], irm = Object.keys(lc).filter(function (i2) { return i2 !== id && nomeLouca(txt(lc[i2].f.famId)) === nm && Math.abs((lc[i2].b.u0 + lc[i2].b.u1) - (b.u0 + b.u1)) < 0.3; });   // hid:ok m: uma atrás da outra neste corte
        if (irm.some(function (i2) { return ja[i2]; })) return; ja[id] = 1; var p = null; [[0.5, 0.5], [0.3, 0.7], [0.7, 0.7], [0.5, 0.85], [0.3, 0.3], [0.7, 0.3], [0.5, 0.15]].some(function (g) { p = [X(b.u0 + (b.u1 - b.u0) * g[0]), Y(b.v0 + (b.v1 - b.v0) * g[1])]; return dJ(p) && vis(p); }); if (!dJ(p)) return;
        var cb = [irm.length ? nm + "s (" + (irm.length + 1) + ")" : nm], ag = py != null ? ["água a " + sg(py)] : [], ql = ix0.pontoAF && ix0.pontoAF[id], F = formas(ql && ql.pm_kpa, ql && ql.pj_kpa, LP && LP.pontos["agua_fria|" + id]);
        nomes.push({ p: p, linhas: cb.concat(ag, F[0] || []), alt: F.length ? [cb.concat(ag, F[1]), cb.concat(F[0]), cb.concat(F[1]), perde(cb.concat(ag)), perde(cb)] : null, L: 0, vez: 2 });
      });
      arr(c.rede.acessorios).forEach(function (q) { if (!NOME_REG[q.acessorio] || !rede.some(function (m) { return m.id === q.id; })) return; var p = [X(U(q.centro)), Y(q.centro.y)], uq = U(q.centro); if (bR && uq > bR.u0 && uq < bR.u1 && q.centro.y > bR.v0 && q.centro.y < bR.v1 && (longe ? prof(q.centro) < prof(resv) : prof(q.centro) > prof(resv))) return;   /* atrás da caixa d'água: não aparece, o nome apontaria para o tanque */
        if (!dJ(p)) return; var ta = pTrecho(q.id), nr = NOME_REG[q.acessorio] + " DN " + q.dn, n2 = [NOME_REG[q.acessorio], "DN " + q.dn], F = formas(ta.pressaoMontante_kpa, ta.pressaoJusante_kpa, LP ? { pmin: LP.redeMin, pmax: LP.estMax, cor: LP.regs[q.id] } : null);
        nomes.push(F.length ? { p: p, linhas: [nr].concat(F[0]), alt: [[nr].concat(F[1]), n2.concat(F[1]), perde(n2)], L: 0, vez: 1 } : { p: p, t: nr, L: 0, vez: 1 }); });
      var noLugar = {}, vistos = {}; rede.forEach(function (m) { if (m.trecho && m.trecho.peca) vistos[m.id] = m.trecho.peca; });
      Object.keys(vistos).forEach(function (id) { var q = vistos[id], ms = rede.filter(function (m) { return m.id === id; }), b = P.janelaDe(ms, ax, 0), nm = q.nome ? q.nome : (H.rotuloPeca ? H.rotuloPeca(q) : null), p = null; if (/terminal/.test(txt(q.peca))) nm = null; if (!nm) return;
        /* duas caixas uma atrás da outra neste corte dividem o nome ("CI-02 e CI-03"): dois nomes apontando para o mesmo desenho não dizem qual é qual */
        var irmaC = Object.keys(noLugar).filter(function (i2) { return txt(vistos[i2].peca) === txt(q.peca) && hip(aoLongo(vistos[i2]) - aoLongo(q), num(vistos[i2].y, 0) - num(q.y, 0)) < 0.2; })[0]; if (irmaC) { var nc = noLugar[irmaC]; nc.nomes.push(nm); nc.nomes.sort(); nc.t = nc.nomes.slice(0, -1).join(", ") + " e " + nc.nomes[nc.nomes.length - 1] + (nc.fora ? " (externas)" : ""); return; }
        /* ⚠ a caixa que está ATRÁS da parede do fundo aparece embaixo da bacia e parecia ser do banheiro: o nome diz "(externa)", como no tubo de fora. Vale para toda caixa fora do cômodo */
        var foraC = q.x < amb.x0 - 0.05 || q.x > amb.x1 + 0.05 || q.z < amb.z0 - 0.05 || q.z > amb.z1 + 0.05;   // hid:ok m
        [[0.5, 0.5], [0.5, 0.25], [0.3, 0.5], [0.7, 0.5], [0.5, 0.8]].some(function (g) { p = [X(b.u0 + (b.u1 - b.u0) * g[0]), Y(b.v0 + (b.v1 - b.v0) * g[1])]; return dJ(p) && vis(p); }); if (dJ(p)) nomes.push(noLugar[id] = { p: p, t: nm + (foraC ? " (externa)" : ""), nomes: [nm], fora: foraC, L: 0, vez: 1 }); });
      var ix = c.ix || {}, col = c.colunas || {}, gr = {}; rede.forEach(function (m) { if (m.papel === "tubo" && m.trecho) gr[m.trecho.id] = m.trecho; });
      function atrasDaCaixa(p) { return p[0] > X(bR.u0) && p[0] < X(bR.u1) && p[1] > Y(bR.v1) && p[1] < Y(bR.v0); }   /* o trecho escondido pelo tanque não recebe a chamada: ela apontaria para a caixa */
      /* o tubo embutido passa atrás da louça: a chamada procura o pedaço que aparece (o "DN 40" da descida apontava para a tampa da bacia). O nome do tubo que só existe atrás dela não sai */
      function atrasDaLouca(p, t) { return Object.keys(lc).some(function (i2) { var b2 = lc[i2].b, f2 = lc[i2].f; return p[0] > X(b2.u0) && p[0] < X(b2.u1) && p[1] > Y(b2.v1) && p[1] < Y(b2.v0) && (longe ? Math.min(prof(t.p1), prof(t.p2)) < prof(f2) : Math.max(prof(t.p1), prof(t.p2)) > prof(f2)); }); }
      var corr = {}; Object.keys(gr).forEach(function (id) {
        var t = gr[id], inf = (ix[t.sistema] || {})[id], dn = inf && inf.dn != null ? inf.dn : t.dn, dh = hip(t.p1.x - t.p2.x, t.p1.z - t.p2.z), vert = Math.abs(t.p1.y - t.p2.y) > dh, nm = vert ? ((ix.prum && ix.prum[id]) || (ix.tq && ix.tq[id]) || (col[id] ? col[id].nome : "")) : "", iD = !vert && /esgoto|pluvial/.test(t.sistema) ? (inf && inf.declividade_pct != null ? inf.declividade_pct : dh > 0 ? Math.abs(t.p1.y - t.p2.y) / dh * 100 : null) : null;
        if (/^SR-/.test(nm)) nm = ""; if (/^bar-/.test(id)) nm = /ventilacao/.test(id) ? "Ventilação do barrilete" : /tomada/.test(id) ? "Descida do barrilete" : /extravasor|limpeza/.test(id) ? "Extravasor e limpeza" : /alimentacao/.test(id) ? "Alimentação" : /barrilete/.test(id.replace(/^bar-/, "")) ? "Barrilete" : /saida/.test(id) ? "Saída da caixa" : nm;
        var ext = !resvTubo(t) && externo(t);
        var a = [X(U(t.p1)), Y(t.p1.y)], b = [X(U(t.p2)), Y(t.p2.y)], L = hip(b[0] - a[0], b[1] - a[1]); if (L < 5) return;
        var ch = t.sistema + "|" + dn + "|" + (nm || (vert ? "v" : "h")) + "|" + (iD != null ? br(iD, 1) : "") + (ext ? "|e" : ""), at = corr[ch], pt = null, tras = bR && (longe ? Math.min(prof(t.p1), prof(t.p2)) < prof(resv) - 0.1 : Math.max(prof(t.p1), prof(t.p2)) > prof(resv) + 0.1); [0.5, 0.35, 0.65, 0.2, 0.8, 0.05, 0.95].some(function (g) { var p = [a[0] + (b[0] - a[0]) * g, a[1] + (b[1] - a[1]) * g]; if (!dJ(p) || (tras && atrasDaCaixa(p)) || atrasDaLouca(p, t)) return false; pt = p; return true; });
        if (pt && (!at || L > at.L)) corr[ch] = { L: L, p: pt, t: (nm ? nm + " " : "") + "DN " + dn + (iD != null ? "  i = " + br(iD, 1) + "%" : "") + (ext ? " (externo)" : ""), vez: nm ? 1 : 3, mais: nm && !/^bar-/.test(id) ? linhasDN(c, id, dn, sg) : [] };
      });
      Object.keys(corr).forEach(function (g) { var q = corr[g]; if (q.mais.length) { q.linhas = [q.t].concat(q.mais); } });
      Object.keys(corr).forEach(function (g) { nomes.push(corr[g]); });
      if (bR) nomes.push({ p: [X((bR.u0 + bR.u1) / 2 + 0.2), Y((bR.v0 + bR.v1) / 2)], linhas: ["Caixa d'água"].concat(pCaixa()), L: 0, vez: 1 });
      /* a caixa: Pm = a da rede que chega na boia; Pju = a da saída para o barrilete */
      function pCaixa() {
        var ch = null, sa = null; rede.forEach(function (m) { var t = m.trecho; if (!t || !resvTubo(t) || !t.p1) return; var q = pTrecho(t.id);
          if (/-alimentacao-/.test(t.id) && q.pressaoJusante_kpa != null) ch = ch == null ? q.pressaoJusante_kpa : Math.min(ch, q.pressaoJusante_kpa); if (/-saida-/.test(t.id) && q.pressaoMontante_kpa != null) sa = sa == null ? q.pressaoMontante_kpa : Math.min(sa, q.pressaoMontante_kpa); });
        return pressoes(ch, sa != null && HH && HH.kpaParaM && HH.kpaParaM(sa) < 0.005 ? null : sa);   // hid:ok mca: escreveria 0,00
      }
      if (temP) { NP.forEach(function (q, i) { D.texto(X0, yF + hI + h * (1.6 + 1.55 * i), q, h, {}); }); var xN = X0; if (LP) NOTA_C.forEach(function (q) { D.texto(xN, yF + hI + h * (1.6 + 1.55 * NP.length), q[0], h, { cor: q[1] }); xN += larg(q[0], h) + 3; }); }
      nomes.sort(function (p, q) { return p.vez - q.vez || p.p[1] - q.p[1]; });
      var falta = rotula(D, nomes, { h: h, larg: larg, v: v, x: X0, y: Y0, obst: obst, area: [X0 + 0.5, Y0 + 0.5, xD + wD, yF + hI - 0.5], pDuas: 10 }); if (falta.length && o.avisos) o.avisos.push("Corte esquemático, " + txt(amb.nome) + ": sem lugar para " + falta.map(function (z) { return z.t || z.linhas[0]; }).join(", ") + ".");
    }
    return { semLaje: !mc || !(arr(mc.lajes).length + arr(mc.telhado).length), semParede: !mc || !mc.paredes.length, w: Math.max(wE + (uB - uA) * k + wD, temP ? wE + Math.max.apply(null, NP.map(function (q) { return larg(q, h); })) + 1 : 0), h: (yT - yB) * k + hI + hP, desenhar: desenhar, coord: coord, eixo: LD.eixo, lado: LD.id, reservatorio: resv ? resv.id : null, trechos: ids, u0: u0, u1: u1, yB: yB, yT: yT, malhas: { louca: louca.length, rede: rede.length } };
  }
  /* ================================================================ ISOMÉTRICO GERAL COM A PEÇA REAL */
  /* 28/12/2026 (pedido 226, a folha dos isométricos gerais saía em linha fina com um cilindro vazio no lugar da caixa d'água): por baixo das etiquetas entra a rede com o diâmetro de verdade,
     as conexões, os registros, a caixa e as louças do modelo, na MESMA projeção do js/hidisometrico.js proj(): X = (x - z)·cos30, Y = (x + z)·sen30 - y, que é a isométrica verdadeira × raiz(3/2). */
  var ISO = { base: { u: [Math.SQRT1_2, 0, -Math.SQRT1_2], v: [1 / Math.sqrt(6), -2 / Math.sqrt(6), 1 / Math.sqrt(6)], d: [1 / Math.sqrt(3), 1 / Math.sqrt(3), 1 / Math.sqrt(3)] }, fator: Math.sqrt(1.5),
    kMin: 14,   /* mm de papel por metro: abaixo disto o tubo DN 20 tem menos de 0,3 mm e a linha simples lê melhor */
    louca: "#eef0f2", grafite: "#4a5159", tampa: "#33383d", px: 8, h: 2.5, balao: [7, 34], folgaTxt: 0.8 };
  function isoGeral(c, d, H) {
    var P = PR(), k = num(d && d.mmPorM, 0), est = c.modelo && c.modelo.estado, aval = c.modelo && c.modelo.avaliarFam; if (!P || !(k >= ISO.kMin)) return null;
    var tem = {}, ref = null; arr(d.trechos).forEach(function (id) { tem[id] = 1; });
    /* onde o desenho ficou depois de enquadrado: a ponta de um tubo diz o deslocamento */
    var porId = {}; arr(c.rede && c.rede.trechos).forEach(function (t) { porId[t.id] = t; });
    arr(d.linhas).forEach(function (l) { if (!ref && l.tipo === "tubo" && porId[l.trecho]) { var p = porId[l.trecho].p1; ref = [l.x1 - (p.x - p.z) * Math.sqrt(3) / 2 * k, l.y1 - ((p.x + p.z) / 2 - p.y) * k]; } }); if (!ref) return null;
    var F = 1e4, ms = malhasRede(c, { x0: -F, x1: F, y0: -F, y1: F, z0: -F, z1: F }, function (t) { return H.corSis(t.sistema); }, function (t) { return !!tem[t.id]; }, function (q) { return arr(d.sistemas).indexOf(q.sistema) >= 0; });
    if (!ms.length) return null;
    /* a faixa escrita do tubo vira um risco preto neste tamanho; a caixa de inspeção entra com a cor do produto (a do 3D rápido é cinza-claro, igual para todas) */
    ms = ms.filter(function (m) { return m.papel !== "anel" && !(m.papel === "peca" && m.trecho && m.trecho.peca && m.trecho.peca.peca === "caixa_inspecao"); });
    if (arr(d.sistemas).indexOf("esgoto") >= 0) ms = ms.concat(malhasCI(c, function (q) { return arr(d.sistemas).indexOf(q.sistema) >= 0; }));
    /* a caixa d'água só no isométrico da água; a louça em cinza claro, para situar o ramal */
    var agua = arr(d.sistemas).indexOf("agua_fria") >= 0, famAgua = {}; arr(c.rede.ligacoes).forEach(function (l) { if (tem[l.trecho] && l.famInst != null) famAgua[l.famInst] = 1; });
    if (typeof aval === "function") arr(est && est.familias).forEach(function (f) {
      var cx = /^hid-(caixa-dagua|reservatorio|cisterna)/.test(txt(f.famId)); if (cx ? !agua : !famAgua[f.id]) return;
      var av = null; try { av = aval(f.famId, f.tipoId, f.inst || {}); } catch (e) { av = null; }
      if (txt(f.famId) === "hid-hidrometro") { malhasMedidor(c, f, av, porId, H).forEach(function (m) { ms.push(m); }); return; }
      P.daFamilia(av, f, { cores: COR_FAM }).forEach(function (m) { if (!m.pos.length || /^gravação/.test(txt(m.material))) return; m.inteiro = true; if (!cx) { m.cor = ISO.louca; m.suave = 0.45; } ms.push(m); });
    });
    var kv = k * ISO.fator, o = { base: ISO.base }, J = P.janelaDe(ms, o, 0.01), v = P.vista(ms, { base: ISO.base, k: kv, px: ISO.px, janela: J });
    return { x: ref[0] + J.u0 * kv, y: ref[1] - J.v1 * kv, v: v, desenhar: function (D, ox, oy, area) { P.desenhar(D, v, ox + this.x, oy + this.y, { pena: 0.8 }); return nomesDoIso(D, c, d, v, ox, oy, ox + this.x, oy + this.y, area, porId, ref, k, H); } };
  }
  /* ⚠ O HIDRÔMETRO NO ISOMÉTRICO GERAL (29/12/2026, pedido 256: "mostrar ele também em projeto isométrico"). A família é feita de cilindro, caixa e extrusão, e `daFamilia` só lê malha pronta: o medidor
     saía sem as prumadas do cavalete, solto no ar a 0,9 m das pontas do tubo, e no cinza das louças. As malhas vêm do motor da família, com a cor do produto; o joelho e a prumada, que são tubo, na cor da rede. */
  function malhasMedidor(c, f, av, porId, H) {
    var HM = dep("HidHidrometro", "./hidhidrometro.js"), P = PR(), t = null; if (!HM || !HM.malhas || !P) return [];
    arr(c.rede && c.rede.ligacoes).forEach(function (l) { if (!t && txt(l.famInst) === txt(f.id)) t = porId[l.trecho]; });
    var tubo = H.corSis(t ? t.sistema : "agua_fria"), L = HM.malhas(av, function (id) { return !/^(soleira|tampa)$/.test(id); });
    return P.daFamilia({ solidos: L.map(function (m) { return { id: m.id, material: m.material, v: m.pos, f: m.idx, x: 0, y: 0, z: 0, cor: /^(prumada|joelho)/.test(m.id) ? tubo : m.cor }; }) }, f, {}).map(function (m) { m.inteiro = true; return m; });
  }
  /* as caixas de inspeção com a malha e a cor do produto (js/hidcigeo.js): a Tigre é grafite; a de alvenaria e a de concreto, na cor do papel de cada parte */
  function malhasCI(c, quer, o) {
    var HC = CI(), Ge = G(), out = []; if (!HC || !Ge) return out;
    arr(c.rede && c.rede.pecas).forEach(function (q) {
      if (q.peca !== "caixa_inspecao" || !quer(q)) return; var g = null; try { g = HC.geo(q, ligadosDe(c, q), { lod: "perto", separado: true }); } catch (e) { g = null; }
      arr(g && g.partes).concat(arr(g && g.extras)).forEach(function (p) {
        if (!p.malha) return; var plast = HC.tipoDe(q) === "tigre" || HC.tipoDe(q) === "pvc300", id = txt(p.id || p.papel), Pp = Ge.PAPEL && (Ge.PAPEL[p.acab] || Ge.PAPEL[p.papel]);
        if (id === "aneis") return;
        out.push({ id: q.id, papel: "ci", parte: id, peca: q, pos: Array.prototype.slice.call(p.malha.pos), idx: Array.prototype.slice.call(p.malha.idx), inteiro: !(o && o.corta), cor: plast ? (/tampa|sulcos|rasgos|furos/.test(id) ? ISO.tampa : ISO.grafite) : p.cor || (Pp && Pp.cor) || "#c9ccd0" });
      });
    });
    return out;
  }
  /* a caixa de inspeção vista de cima, com a tampa da peça (28/12/2026): na planta ela era um círculo com grade de 0,60 m, e a do projeto é quadrada e tem 0,39 m. k = mm/m; X0, Y0 = onde cai a origem do modelo */
  function caixaDeCima(D, c, id, k, X0, Y0) {
    var P = PR(), ms = P ? malhasCI(c, function (q) { return q.id === id; }) : []; if (!ms.length) return null;
    var J = P.janelaDe(ms, { eixo: "cima" }, 0.005), v = P.vista(ms, { eixo: "cima", k: k, px: 10, janela: J }), x = X0 + J.u0 * k, y = Y0 + J.v0 * k; P.desenhar(D, v, x, y, { pena: 0.8 });
    return [x, y, X0 + J.u1 * k, Y0 + J.v1 * k];
  }
  function setaTubo(D, x, y, ux, uy, L) {   /* o sentido do escoamento, branco, no eixo do tubo */
    var a = L / 2, b = a - 2.4; lin(D, x - ux * a, y - uy * a, x + ux * b, y + uy * b, "#ffffff", 0.35, "HID-SIMBOLO"); poli(D, [[x + ux * a, y + uy * a], [x + ux * b - uy * 0.85, y + uy * b + ux * 0.85], [x + ux * b + uy * 0.85, y + uy * b - ux * 0.85]], "#ffffff", null, 0, "HID-SIMBOLO");
  }
  /* ================================================================ REDE EXTERNA COM A PEÇA REAL (28/12/2026, pedido 226: saía em linha fina, "sem escala", com a caixa num quadradinho) */
  var REX = { escalas: [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 1000], perfil: [10, 15, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500], redePerfil: 50, redePlanta: 250, px: 8, abaixo: 0.12, beira: 0.28, folga: 0.06, paredeEmVolta: 1.0 };   // hid:ok escalas da folha e m de terreno desenhado em volta
  /* a planta: os tubos da linha e as caixas dela, vistos de cima. k = mm/m */
  /* as paredes do pavimento da rede (o mais baixo com parede), para situar as caixas */
  function paredesDaRede(c, R, H) {
    var dd = H.dadosArq ? H.dadosArq(c) : null, y = Math.max.apply(null, arr(R.caixas).map(function (q) { return q.tampa; }).concat(R.caixas.length ? [] : [num(R.terreno, 0)])), out = [], b = [Infinity, Infinity, -Infinity, -Infinity];
    var reg = regiaoDaRede(c, R);
    arr(dd && dd.paredes).forEach(function (w) {
      if (w.status === "demolido" || w.muro || !w.pts || !(num(w.base, y) < y + 1.5) || !(num(w.topo, y + 2) > y + 0.5)) return;   // hid:ok m
      var pts = reg ? recorte(w.pts, reg) : w.pts; if (pts.length < 3) return;
      var q = {}; for (var j in w) q[j] = w[j]; q.pts = pts; out.push(q);
      pts.forEach(function (p) { b = [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])]; });
    });
    return { paredes: out, b: out.length ? b : null };
  }
  /* ⚠ 28/12/2026 (HID-06: barra cinza solta acima da planta e branco ao lado): entrava toda parede da altura, mesmo a metros de qualquer tubo, e ela esticava o enquadramento.
     A parede é contexto da rede: só o que está em volta do esgoto (os tubos, os ramais da casa e as caixas), recortado nessa janela. → [x0, z0, x1, z1] */
  function regiaoDaRede(c, R) {
    var xs = [], zs = [];
    arr(R.vertices).forEach(function (v) { xs.push(v.x); zs.push(v.z); });
    arr(c.rede && c.rede.trechos).forEach(function (t) { if (t.sistema === "esgoto") { xs.push(t.p1.x, t.p2.x); zs.push(t.p1.z, t.p2.z); } });
    if (!xs.length) return null;
    var m = REX.paredeEmVolta;
    return [Math.min.apply(null, xs) - m, Math.min.apply(null, zs) - m, Math.max.apply(null, xs) + m, Math.max.apply(null, zs) + m];
  }
  /* a SEÇÃO não é aparada pelo motor da vista (só a imagem): com a janela estreita, a linha de corte do tubo seguia por cima das chamadas */
  function aparaCortes(v) {
    var r = [0, 0, v.w, v.h];
    arr(v.cortes).forEach(function (c) {
      c.aneis = arr(c.aneis).map(function (a) { return recorte(a, r); }).filter(function (a) { return a.length > 2; });   // hid:ok um polígono tem 3 pontos
      c.d = c.aneis.map(function (a) { return "M" + a.map(function (p) { return n3(p[0]) + " " + n3(p[1]); }).join("L") + "Z"; }).join("");
      c.bordas = arr(c.bordas).map(function (b) {
        var t0 = 0, t1 = 1, dx = b[2] - b[0], dy = b[3] - b[1];
        [[-dx, b[0] - r[0]], [dx, r[2] - b[0]], [-dy, b[1] - r[1]], [dy, r[3] - b[1]]].forEach(function (L) { var p = L[0], q = L[1]; if (!p) { if (q < 0) t1 = -1; return; } var t = q / p; if (p < 0) t0 = Math.max(t0, t); else t1 = Math.min(t1, t); });
        return t1 > t0 ? [b[0] + dx * t0, b[1] + dy * t0, b[0] + dx * t1, b[1] + dy * t1] : null;
      }).filter(function (b) { return b; });
    });
  }
  /* polígono recortado pela janela (um lado de cada vez) */
  function recorte(pts, r) {
    [[0, r[0], 1], [0, r[2], -1], [1, r[1], 1], [1, r[3], -1]].forEach(function (L) {
      var e = L[0], v = L[1], sg = L[2], saida = [];
      pts.forEach(function (a, i) {
        var z = pts[(i + 1) % pts.length], da = (a[e] - v) * sg, dz = (z[e] - v) * sg;
        if (da >= 0) saida.push(a);
        if ((da < 0) !== (dz < 0)) { var t = da / (da - dz); saida.push([a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t]); }
      });
      pts = saida;
    });
    return pts;
  }
  function plantaRede(c, R, H, k, ctx) {
    var P = PR(); if (!P) return null; var tem = {}, cx = {}, F = 1e4; arr(R.trechos).forEach(function (t) { tem[t.id] = 1; }); arr(R.caixas).forEach(function (q) { cx[q.id] = 1; });
    var ms = malhasRede(c, { x0: -F, x1: F, y0: -F, y1: F, z0: -F, z1: F }, function (t) { var cr = H.corSis(t.sistema); return tem[t.id] ? cr : clareia(cr, 0.62); }, function (t) { return !!tem[t.id] || t.sistema === (R.sistema || "esgoto"); }, function (q) { return !!cx[q.id]; }).filter(function (m) { return m.papel !== "anel" && m.papel !== "peca"; }).concat(malhasCI(c, function (q) { return !!cx[q.id]; }));
    if (!ms.length) return null; var J = P.janelaDe(ms, { eixo: "cima" }, 0.01), v = P.vista(ms, { eixo: "cima", k: k, px: REX.px, janela: J });
    return { J: J, v: v, desenhar: function (D, X0, Y0) { [["#e4e6e8", "#a4a9ae", 0.3], ["#e4e6e8", null, 0]].forEach(function (z) { arr(ctx && ctx.paredes).forEach(function (w) { poli(D, w.pts.map(function (p) { return [X0 + p[0] * k, Y0 + p[1] * k]; }), z[0], z[1], z[2]); }); });   /* o contorno antes, o cheio depois: no encontro das paredes não sobra risco */ P.desenhar(D, v, X0 + J.u0 * k, Y0 + J.v0 * k, { pena: 0.9 }); } };   /* X0, Y0: onde cai o zero do modelo */
  }
  /* o PERFIL: a linha aberta num plano só (distância × cota), sem exagero vertical, com as caixas cortadas pelo eixo e o tubo no diâmetro de verdade */
  function perfilRede(c, R, H, k) {
    var P = PR(), syn = { trechos: [], pecas: [], ligacoes: [], conexoes: [], acessorios: [] }, por = {}; if (!P) return null; arr(c.rede && c.rede.pecas).forEach(function (q) { por[q.id] = q; });
    var orig = {}; arr(c.rede.trechos).forEach(function (t) { orig[t.id] = t; });
    arr(R.trechos).forEach(function (t) { var n0 = {}, o = orig[t.id] || {}; for (var j in o) n0[j] = o[j]; n0.id = t.id; n0.dn = t.dn; n0.sistema = t.sistema || "esgoto"; n0.p1 = { x: t.s0, y: t.yMont, z: 0 }; n0.p2 = { x: t.s1, y: t.yJus, z: 0 }; syn.trechos.push(n0); });
    arr(R.caixas).forEach(function (q) {
      var o = por[q.id], n0 = {}; if (!o) return; for (var j in o) n0[j] = o[j]; n0.x = q.s; n0.z = 0; n0.rotY = 0; syn.pecas.push(n0);
      syn.trechos.forEach(function (t) { [t.p1, t.p2].forEach(function (p) { if (Math.abs(p.x - q.s) < 0.02) syn.ligacoes.push({ tipo: "peca", alvo: q.id, trecho: t.id, x: p.x, y: p.y, z: 0 }); }); });   // hid:ok m de encosto
    });
    if (syn.pecas.length !== arr(R.caixas).length) return null;
    var cc = { rede: syn }, F = 1e4, tubos = malhasRede(cc, { x0: -F, x1: F, y0: -F, y1: F, z0: -F, z1: F }, function (t) { return H.corSis(t.sistema); }, function () { return true; }, function () { return true; }).filter(function (m) { return m.papel === "tubo"; });
    var cis = malhasCI(cc, function () { return true; }, { corta: true }); if (!tubos.length || !(cis.length || R.manual)) return null;
    /* a caixa de gordura, de areia ou de passagem no caminho riscado: a peça dela, em vista */
    if (R.manual) malhasRede(cc, { x0: -F, x1: F, y0: -F, y1: F, z0: -F, z1: F }, function (t) { return H.corSis(t.sistema); }, function () { return true; }, function (q) { return q.peca !== "caixa_inspecao"; }).forEach(function (m) { if (m.papel === "peca") { m.peca = m.trecho.peca; m.parte = "corpo"; m.inteiro = true; cis.push(m); } });
    /* a peça de plástico é cortada; o que fica atrás do corte aparece em vista */
    cis.forEach(function (m) { m.grupo = m.peca.id + (/tampa|sulcos/.test(m.parte) ? "t" : "c"); m.corCorte = clareia(m.cor, 0.25); m.semLinha = /sulcos|furos/.test(m.parte); });
    var o = { base: { u: [1, 0, 0], v: [0, -1, 0], d: [0, 0, 1] } }, J = P.janelaDe(tubos.concat(cis), o, 0.004), v = P.vista(tubos.concat(cis), { base: o.base, corteD: 0, k: k, px: REX.px, janela: J });
    var yT = Math.max.apply(null, arr(R.caixas).map(function (q) { return q.tampa; }).concat(R.caixas.length ? [] : [num(R.terreno, 0)])), yB = J.v0 - REX.abaixo, aereo = J.v0 > yT - 1e-6; if (aereo) yT = J.v1 + REX.beira;   /* tubo todo acima do terreno (na parede, no forro): o perfil sai sem terra em volta */
    return { J: J, v: v, w: (J.u1 - J.u0 + 2 * REX.beira) * k, h: (yT - yB) * k, yT: yT, u0: J.u0 - REX.beira,
      desenhar: function (D, X, Y) {   /* X = canto esquerdo do desenho; Y = o terreno */
        var x0 = X, x1 = X + this.w, y1 = Y + this.h, u0 = this.u0, S = [[x0, Y], [x1, Y], [x1, y1], [x0, y1]]; function Xm(s) { return X + (s - u0) * k; } function Ym(y) { return Y + (yT - y) * k; }
        if (aereo) { P.desenhar(D, v, Xm(J.u0), Ym(J.v1), { penaCorte: 0.14, pena: 0.9 }); return; }
        poli(D, S, K.cor.solo, null, 0); hachura(D, S, 1.6, K.cor.soloTraco, 0.09, 3, 2.4);
        arr(R.caixas).forEach(function (q) {   /* a vala da caixa com reaterro e a cama de areia */
          var b = P.janelaDe(cis.filter(function (m) { return m.peca.id === q.id; }), o, 0), a = Xm(b.u0 - REX.folga), e = Xm(b.u1 + REX.folga), f = Ym(b.v0), g = Ym(b.v0 - 0.05), A = [[a, Y], [e, Y], [e, f], [a, f]], B = [[a, f], [e, f], [e, g], [a, g]];   // hid:ok 5 cm de areia sob a caixa, como no detalhe
          poli(D, A, K.cor.reaterro, null, 0); pontos(D, A, 2.4, 0.15, K.cor.soloTraco); poli(D, B, K.cor.areia, null, 0); pontos(D, B, 1, 0.13, K.cor.areiaPonto);
        });
        P.desenhar(D, v, Xm(J.u0), Ym(J.v1), { penaCorte: 0.14, pena: 0.9 });
        /* a linha do terreno, interrompida nas tampas */
        var xs = [x0]; arr(R.caixas).forEach(function (q) { var b = P.janelaDe(cis.filter(function (m) { return m.peca.id === q.id && /tampa/.test(m.parte); }), o, 0); if (isFinite(b.u0)) xs.push(Xm(b.u0), Xm(b.u1)); }); xs.push(x1);
        for (var i = 0; i < xs.length - 1; i += 2) lin(D, xs[i], Y, xs[i + 1], Y, "#111111", 0.45, "HID-SIMBOLO");
      } };
  }
  /* AS ETIQUETAS, FORA DO TUBO GROSSO: o posicionador do isométrico conhece só a linha de centro. Aqui o nome procura lugar pelo papel já ocupado pela peça (o mesmo rotula() do corte), e o balão da
     coluna anda para o vão mais perto. Devolve { textos, linhas }: o que continua com as primitivas da folha */
  function nomesDoIso(D, c, d, v, ox, oy, vx, vy, area, porId, ref, k, H) {
    var h = ISO.h, sai = {}, obst = [], its = [], textos = [], linhas = []; function px(p) { return [ox + ref[0] + (p.x - p.z) * Math.sqrt(3) / 2 * k, oy + ref[1] + ((p.x + p.z) / 2 - p.y) * k]; }
    function meio(id) { var t = porId[id]; return t ? px({ x: (t.p1.x + t.p2.x) / 2, y: (t.p1.y + t.p2.y) / 2, z: (t.p1.z + t.p2.z) / 2 }) : null; }
    function perto(p, re) { var m = null, dm = Infinity; arr(d.simbolos).forEach(function (s) { if (!re.test(s.tipo)) return; var q = hip(s.x - p[0], s.y - p[1]); if (q < dm) { dm = q; m = s; } }); return m && dm < 30 ? [ox + m.x, oy + m.y] : null; }   // hid:ok mm de papel
    function livre(b) { return b[0] > area[0] && b[1] > area[1] && b[2] < area[2] && b[3] < area[3] && !v.ocupado(b[0] - vx - ISO.folgaTxt, b[1] - vy - ISO.folgaTxt, b[2] - vx + ISO.folgaTxt, b[3] - vy + ISO.folgaTxt) && !obst.some(function (q) { return b[0] < q[2] + 1 && b[2] > q[0] - 1 && b[1] < q[3] + 1 && b[3] > q[1] - 1; }); }
    /* "BANHEIRO / VER FOLHA 02": no piso do cômodo se houver vão entre as louças; senão ao lado, com a chamada até o contorno do piso */
    arr(d.textos).forEach(function (t) {
      if (t.tipo !== "chamadaFolha") return; var b = [t.box[0] + ox, t.box[1] + oy, t.box[2] + ox, t.box[3] + oy], m = livre(b) ? [0, 0] : null;
      for (var r = 2; r <= 70 && !m; r += 2) for (var i = 0; i < 20 && !m; i++) { var dx = Math.cos(i / 10 * Math.PI) * r, dy = Math.sin(i / 10 * Math.PI) * r; if (livre([b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy])) m = [dx, dy]; }   // hid:ok mm de papel
      if (!m) m = [0, 0]; var n0 = {}; for (var q in t) n0[q] = t[q]; n0.x += m[0]; n0.y += m[1]; n0.box = [t.box[0] + m[0], t.box[1] + m[1], t.box[2] + m[0], t.box[3] + m[1]];
      if (hip(m[0], m[1]) > 1) {
        var perto0 = null, dm = Infinity, cx = (n0.box[0] + n0.box[2]) / 2, cy = (n0.box[1] + n0.box[3]) / 2, dentroP = false;
        arr(d.linhas).forEach(function (l) { if (l.tipo !== "contorno" || l.trecho !== t.trecho) return; if ((l.y1 > cy) !== (l.y2 > cy) && cx < (l.x2 - l.x1) * (cy - l.y1) / (l.y2 - l.y1) + l.x1) dentroP = !dentroP;
          for (var u = 0; u <= 1; u += 0.05) { var x = l.x1 + (l.x2 - l.x1) * u, y = l.y1 + (l.y2 - l.y1) * u, bx = Math.max(n0.box[0], Math.min(n0.box[2], x)), by = Math.max(n0.box[1], Math.min(n0.box[3], y)), e = hip(x - bx, y - by); if (e < dm) { dm = e; perto0 = [bx, by, x, y]; } } });
        if (perto0 && !dentroP && dm > 0.5) linhas.push({ x1: perto0[2], y1: perto0[3], x2: perto0[0], y2: perto0[1], camada: "HID-COTA", tipo: "chamada", rot: "folha", trecho: t.trecho, pena: K.pena.chamada });
        n0.alvo = null; sai[t.trecho + "|chamadaFolha"] = 1;
      }
      textos.push(n0); obst.push([n0.box[0] + ox, n0.box[1] + oy, n0.box[2] + ox, n0.box[3] + oy]);
    });
    arr(d.textos).forEach(function (t) {
      if (!(t.rBox > 0)) return; var a = meio(t.trecho) || [ox + t.alvo[0], oy + t.alvo[1]], R = t.rBox, m = null; if (t.an) a = [ox + t.an[0], oy + t.an[1]];
      for (var r = ISO.balao[0]; r <= ISO.balao[1] && !m; r += 1) for (var i = 0; i < 16 && !m; i++) { var g = (i % 2 ? -1 : 1) * Math.ceil(i / 2) / 16 * 2 * Math.PI, x = a[0] + Math.cos(g) * r, y = a[1] + Math.sin(g) * r; if (livre([x - R, y - R, x + R, y + R])) m = [x, y, Math.cos(g), Math.sin(g)]; }
      if (!m) { textos.push(t); return; }
      var n0 = {}, dx = m[0] - ox - (t.box[0] + t.box[2]) / 2, dy = m[1] - oy - (t.box[1] + t.box[3]) / 2; for (var q in t) n0[q] = t[q]; n0.x += dx; n0.y += dy; n0.box = [t.box[0] + dx, t.box[1] + dy, t.box[2] + dx, t.box[3] + dy]; n0.an = n0.alvo = [a[0] - ox, a[1] - oy];
      textos.push(n0); obst.push([m[0] - R, m[1] - R, m[0] + R, m[1] + R]); sai[t.trecho + "|coluna"] = 1;
      linhas.push({ x1: a[0] - ox, y1: a[1] - oy, x2: m[0] - m[2] * R - ox, y2: m[1] - m[3] * R - oy, camada: "HID-COTA", tipo: "chamada", rot: "coluna", trecho: t.trecho, pena: K.pena.chamada });
    });
    arr(d.textos).forEach(function (t) {
      if (t.tipo === "chamadaFolha" || t.tipo === "ambiente" || t.rBox > 0) return; var al = t.alvo || [t.x, t.y], p = t.tipo === "dn" ? meio(t.trecho) : t.tipo === "registro" ? perto(al, /^registro$/) : t.tipo === "altura" ? perto(al, /^(caixa|ponto)$/) : null;
      its.push({ p: p || [ox + al[0], oy + al[1]], t: txt(t.s).replace(/  +/g, " "), o: t, rMin: 3 }); sai[t.trecho + "|" + t.tipo] = 1;
    });
    arr(rotula(D, its, { h: h, larg: H.larg, v: v, x: vx, y: vy, obst: obst, area: area, rMax: 60 })).forEach(function (it) { textos.push(it.o); sai[it.o.trecho + "|" + it.o.tipo] = 0; });
    /* o nome do cômodo sem folha própria é fundo: só onde a peça e os rótulos deixaram lugar */
    arr(d.textos).forEach(function (t) { if (t.tipo !== "ambiente") return; var b = [t.box[0] + ox, t.box[1] + oy, t.box[2] + ox, t.box[3] + oy]; if (livre(b)) { textos.push(t); obst.push(b); } });
    arr(d.linhas).forEach(function (l) { if (l.tipo !== "chamada" || !sai[l.trecho + "|" + l.rot]) linhas.push(l); });
    return { textos: textos, linhas: linhas };
  }
  /* ================================================================ KIT DA BACIA COM VÁLVULA (peça real) */
  /* 28/12/2026 (pedido 226, a folha de detalhes: "a qualidade ainda não resolveu"): o kit era um risco azul com um trapézio no lugar da bacia. Agora é o corte pela parede, no eixo da bacia do MODELO:
     a parede cortada, a coluna, o registro, a válvula, o tubo de descida e o ramal com a peça e a cor de verdade. Sem válvula ou sem bacia no modelo devolve null (o painel antigo assume). */
  var KIT = { escalas: [10, 12.5, 15, 20, 25], meia: 0.32, atras: 0.32, frente: 0.14, acima: 0.42, abaixo: 0.42, perto: 0.9, eixo: 0.16 };   /* m em volta do kit */
  function espelhaArq(mc) { var m = JSON.parse(JSON.stringify(mc)); [m.paredes, m.lajes, arr(m.pecas), m.telhado].forEach(function (L) { arr(L).forEach(function (w) { var t = w.u0; w.u0 = -w.u1; w.u1 = -t; arr(w.aberturas).forEach(function (g) { var t2 = g.u0; g.u0 = -g.u1; g.u1 = -t2; }); arr(w.poli).forEach(function (q) { q[0] = -q[0]; }); if (w.ya != null) { t = w.ya; w.ya = w.yb; w.yb = t; } }); }); return m; }
  function kitBacia(c, H, o) {
    var P = PR(), Ge = G(), est = c.modelo && c.modelo.estado, aval = c.modelo && c.modelo.avaliarFam, fs = arr(est && est.familias), h = o.h, larg = H.larg, br = H.br; if (!P || !Ge || typeof aval !== "function") return null;
    var vd = null, bc = null, dm = KIT.perto; fs.forEach(function (v) { if (!/valvula-descarga/.test(txt(v.famId))) return; fs.forEach(function (b) { if (!/bacia/.test(txt(b.famId)) || /acoplada|suspensa/.test(txt(b.famId))) return; var d = hip(v.x - b.x, v.z - b.z); if (d < dm && v.y > b.y) { dm = d; vd = v; bc = b; } }); }); if (!vd) return null;
    var nx = bc.x - vd.x, nz = bc.z - vd.z, emX = Math.abs(nx) > Math.abs(nz), s = (emX ? nx : nz) >= 0 ? 1 : -1, base = emX ? (s > 0 ? "z" : "-z") : (s > 0 ? "-x" : "x"), ax = { eixo: base };   /* a parede sempre à esquerda e a bacia à direita */
    function U(p) { return s * (emX ? p.x : p.z); } function T(p) { return emX ? p.z : p.x; }
    function malhasDe(f) { var av = null; try { av = aval(f.famId, f.tipoId, f.inst || {}); } catch (e0) { av = null; } return P.daFamilia(av, f, { cores: COR_FAM }).filter(function (m) { return m.pos.length && !/^gravação/.test(txt(m.material)); }).map(function (m) { m.id = f.id; m.inteiro = true; return m; }); }
    var mB = malhasDe(bc), mV = malhasDe(vd); if (!mB.length || !mV.length) return null;
    var piso = bc.y, bB = P.janelaDe(mB, ax, 0), t0 = T(vd), uV = U(vd), cx = { y0: piso - KIT.abaixo, y1: vd.y + 1.6 }, mc = null, dados = H.dadosArq ? H.dadosArq(c) : null;
    mc = corteArq(dados, emX ? "x" : "z", t0, (emX ? vd.x : vd.z) - 1.2, (emX ? vd.x : vd.z) + 1.2); if (mc && s < 0) mc = espelhaArq(mc);
    /* a parede da válvula: a face de fora dá o lado de trás do desenho */
    var pw = null; if (mc) mc.paredes.forEach(function (w) { if (!w.muro && w.u0 < uV + 0.02 && w.u1 > uV - 0.12) pw = w; });
    var u0 = (pw ? pw.u0 : uV - 0.15) - 0.06, u1 = bB.u1 + KIT.frente; function lim(a, b) { return s > 0 ? [a, b] : [-b, -a]; }
    var L = lim(u0, u1); cx[emX ? "x0" : "z0"] = L[0]; cx[emX ? "x1" : "z1"] = L[1]; cx[emX ? "z0" : "x0"] = t0 - KIT.meia; cx[emX ? "z1" : "x1"] = t0 + KIT.meia;
    /* a água da válvula (o prumo dela, com a descida e o registro) e o esgoto da bacia; o resto do banheiro não entra neste corte */
    var ts = {}, R = c.rede || {}; function noEixo(p, d) { return Math.abs(T(p) - t0) < d && U(p) > u0 && U(p) < u1; }
    arr(R.trechos).forEach(function (t) { if (!t.p1 || !t.p2) return; if (t.sistema === "agua_fria") { if (noEixo(t.p1, 0.03) && noEixo(t.p2, 0.03) && (num(t.dn, 0) >= 40 || /descarga/.test(txt(t.material)))) ts[t.id] = t; } else if (t.sistema === "esgoto" && num(t.dn, 0) >= 75 && (noEixo(t.p1, KIT.eixo) || noEixo(t.p2, KIT.eixo))) ts[t.id] = t; });   // hid:ok m; DN da coluna exclusiva e do ramal da bacia
    var reg = null; arr(R.acessorios).forEach(function (a) { if (/^registro_/.test(txt(a.acessorio)) && a.centro && (ts[a.trecho] || ts[a.novoId]) && a.centro.y > vd.y && (!reg || a.centro.y < reg.centro.y)) reg = a; });
    cx.y1 = reg ? reg.centro.y + KIT.acima : vd.y + 0.8;   // hid:ok m
    var azul = (Ge.PAPEL && Ge.PAPEL.azulDescarga || {}).cor || "#2F7FC8", rede = malhasRede(c, cx, function (t) { return corProduto(t) || H.corSis(t.sistema); }, function (t) { return !!ts[t.id]; });
    rede.forEach(function (m) { if (m.papel === "conexao" && m.trecho && /descarga/.test(txt(m.trecho.material)) && m.cor !== K.cor.anel) m.cor = azul; });
    if (!rede.some(function (m) { return m.trecho && m.trecho.sistema === "agua_fria"; })) return null;
    var tubos = rede.filter(function (m) { return m.papel === "tubo"; }), des = tubos.filter(function (m) { return /descarga/.test(txt(m.trecho.material)); })[0], col = tubos.filter(function (m) { return m.trecho.sistema === "agua_fria" && !/descarga/.test(txt(m.trecho.material)); }), esg = tubos.filter(function (m) { return m.trecho.sistema === "esgoto"; });
    var yT = cx.y1, yB = Math.min(cx.y0, esg.length ? P.janelaDe(esg, ax, 0).v0 - 0.08 : cx.y0); yB = Math.max(yB, piso - 0.9);   // hid:ok m
    var its = [], pB = [(bB.u0 + bB.u1) / 2, (bB.v0 + bB.v1) / 2], bV = P.janelaDe(mV, ax, 0), yBS = null; arr(R.trechos).forEach(function (t) { if (ts[t.id] && /descarga/.test(txt(t.material))) { var y = Math.min(t.p1.y, t.p2.y); yBS = yBS == null ? y : Math.min(yBS, y); } });
    function sg(y) { return (y - piso >= 0 ? "+" : "-") + br(Math.abs(y - piso), 2); } function meio(m, f) { var q = m.trecho, y0 = Math.max(cx.y0, Math.min(q.p1.y, q.p2.y)), y1 = Math.min(cx.y1, Math.max(q.p1.y, q.p2.y)); return [(U(q.p1) + U(q.p2)) / 2, y0 + (y1 - y0) * f]; }
    if (col.length) { var alto = col.slice().sort(function (p, q) { return Math.max(q.trecho.p1.y, q.trecho.p2.y) - Math.max(p.trecho.p1.y, p.trecho.p2.y); })[0]; its.push({ q: meio(alto, 0.75), l: ["Coluna exclusiva da válvula", "DN " + alto.trecho.dn + ", PVC marrom"] }); }
    if (reg) its.push({ q: [U(reg.centro), reg.centro.y], l: [(NOME_REG[reg.acessorio] || "Registro") + " DN " + reg.dn, "eixo a " + sg(reg.centro.y)] });
    its.push({ q: [bV.u1 - 0.01, vd.y], l: ["Válvula de descarga"].concat(o.valvula ? [o.valvula] : []).concat(["eixo a " + sg(vd.y)]) });
    if (des) { its.push({ q: meio(des, 0.55), l: ["Tubo de descida DN " + des.trecho.dn, "PVC branco, com joelho azul"] }); if (yBS != null) its.push({ q: [Math.min(bB.u0 + 0.01, bB.u1), yBS], l: ["Entrada de água da bacia", "a " + sg(yBS)] }); }
    its.push({ q: [pB[0] + (bB.u1 - bB.u0) * 0.2, bB.v0 + (bB.v1 - bB.v0) * 0.36], l: ["Bacia sanitária convencional"].concat(o.bacia ? [o.bacia] : []) });
    if (esg.length) { var eq = esg.slice().sort(function (p, q) { return Math.min(p.trecho.p1.y, p.trecho.p2.y) - Math.min(q.trecho.p1.y, q.trecho.p2.y); })[0], vert = esg.filter(function (m) { return Math.abs(m.trecho.p1.y - m.trecho.p2.y) > hip(m.trecho.p1.x - m.trecho.p2.x, m.trecho.p1.z - m.trecho.p2.z); })[0] || eq, bE = P.janelaDe([vert], ax, 0); its.push({ q: [(bE.u0 + bE.u1) / 2, Math.min(piso - 0.1, (bE.v0 + bE.v1) / 2)], l: ["Ramal de esgoto DN " + vert.trecho.dn, "PVC branco"] }); }
    var wN = Math.max.apply(null, its.map(function (i) { return Math.max.apply(null, i.l.map(function (t) { return larg(t, h); })); })) + 8, wE = 14, e = 0, k; for (; e < KIT.escalas.length; e++) { k = 1000 / KIT.escalas[e]; if (wE + (u1 - u0) * k + wN <= o.w && (yT - yB) * k <= o.hMax) break; } if (e >= KIT.escalas.length) return null;
    function desenhar(D, x, y) {
      var X0 = x + wE, Y0 = y; function X(u) { return X0 + (u - u0) * k; } function Y(v) { return Y0 + (yT - v) * k; }
      var v = P.vista(mB.concat(mV, rede), { eixo: base, k: k, px: 9, janela: { u0: u0, u1: u1, v0: yB, v1: yT } }), jan = [X0, Y0, X(u1), Y(yB)], yP = Y(piso), yF = Y(yB);
      poli(D, [[X0, yP], [jan[2], yP], [jan[2], yF], [X0, yF]], K.cor.solo, null, 0); hachura(D, [[X0, yP], [jan[2], yP], [jan[2], yP + 2.2], [X0, yP + 2.2]], 1.15, K.cor.soloTraco, 0.12, 3, 2);
      if (mc) desenhaArq(D, mc, X, Y, jan); else { poli(D, [[X(uV - 0.15), Y0], [X(uV), Y0], [X(uV), yP], [X(uV - 0.15), yP]], K.cor.parede, "#15181c", 0.3, "HID-CONTEXTO"); }
      lin(D, X0, yP, jan[2], yP, "#15181c", 0.5, "HID-CONTEXTO"); P.desenhar(D, v, X0, Y0, {});
      /* a cadeia de alturas atrás da parede: piso, entrada da bacia, válvula, registro */
      var ys = [piso].concat(yBS != null ? [yBS] : [], [vd.y], reg ? [reg.centro.y] : []).sort(function (p, q) { return q - p; }); cotasV(D, ys.map(Y), X0 - 6, ys.slice(1).map(function (q, i) { return br(ys[i] - q, 2); }), h, X0 - 1, larg);
      var falta = rotula(D, its.map(function (i) { return { p: [X(i.q[0]), Y(i.q[1])], linhas: i.l, rMin: 5, lado: 1 }; }), { h: h, larg: larg, v: v, x: X0, y: Y0, obst: [[X0 - 9, Y0, X(pw ? pw.u1 : uV), yF], [X0, yP - 0.4, jan[2], yP + 0.4]], area: [X0, Y0 + 0.5, X0 + (u1 - u0) * k + wN, yF - 0.5], pDuas: 10 });
      if (falta.length && o.avisos) o.avisos.push("Kit da bacia com válvula: sem lugar para " + falta.map(function (z) { return z.linhas[0]; }).join(", ") + ".");
    }
    return { w: wE + (u1 - u0) * k + wN, h: (yT - yB) * k, escala: "1 : " + br(KIT.escalas[e], KIT.escalas[e] % 1 ? 1 : 0), valvula: vd.id, bacia: bc.id, pecas: { bacia: mB.length, valvula: mV.length, rede: rede.length, descida: !!des }, nomes: its.map(function (i) { return i.l; }), desenhar: desenhar };
  }
  global.HidDetReal = { VERSAO: 1, K: K, nivelMaximo: nivelMaximo, NIVEL_BOIA: NIVEL_BOIA, kitBacia: kitBacia, isoGeral: isoGeral, malhasMedidor: malhasMedidor, caixaDeCima: caixaDeCima, setaTubo: setaTubo, REX: REX, paredesDaRede: paredesDaRede, plantaRede: plantaRede, perfilRede: perfilRede, cotasH: cotasH, cotasV: cotasV, nivel: nivel, corteSanitario: corteSanitario, cenaReservatorio: cenaReservatorio, corteCaixaDagua: corteCaixaDagua, plantaCaixaDagua: plantaCaixaDagua, malhasRede: malhasRede, corteArq: corteArq, desenhaArq: desenhaArq, rotula: rotula, escolheCaixa: escolheCaixa, ligadosDe: ligadosDe, cenaCaixa: cenaCaixa, malhasCaixa: malhasCaixa, caixaTigre: caixaTigre, caixaSifonada: caixaSifonada, tabela: tabela, _f: { hachura: hachura, pontos: pontos, cotasH: cotasH, cotasV: cotasV, chamadas: chamadas, nivel: nivel } };
  if (typeof module !== "undefined" && module.exports) module.exports = global.HidDetReal;
  /* hid:geometria-fim */
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
