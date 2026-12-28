/* =====================================================================
 * alvarrimodes.js — o desenho da parede de bloco que segura terra ou água (js/alvarrimo.js): corte com o ferro e o empuxo, elevação com as fiadas,
 * planta do reservatório, mapas em cores e a folha A1. Só desenha: número nenhum nasce aqui. 27/12/2026.
 *   AlvArrimoDes.corte(R, op)            → svg do corte (tela e memorial)
 *   AlvArrimoDes.elevacao(R, i, op)      → svg da elevação da parede i
 *   AlvArrimoDes.modos(R) / mapa(R, op)  → mapas em cores   op = { modo, parede, caso, w, h }
 *   AlvArrimoDes.ferros(R)               → [{ n, texto }] a lista N1, N2… usada no corte, na folha e no memorial
 *   AlvArrimoDes.prancha(R, op)          → { ok, folhas, avisos } no mesmo formato do caderno (js/alvcaderno.js), pronta para PDF e DXF
 *   AlvArrimoDes.armadura(R, planta)     → { paredes: [texto], base: texto } o mesmo ferro, barra a barra, no formato do js/bimarmadura.js (o que se vê em 3D)
 * Teste: node tools/test-alvarrimoui.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function cm(m) { return String(Math.round(m * 1000) / 10).replace(".", ","); }
  function n2(v) { return Math.round(v * 100) / 100; }
  function AR() { return dep("AlvArrimo", "./alvarrimo.js"); }
  function MP() { return dep("AlvMapa", "./alvmapa.js"); }
  var FERRO = "#c0392b", FERRO2 = "#1463C7", CONC = "#cfd4da", BLOCO = "#e6dfd0", CAN = "#9fd3d0", TERRA = "#dcc7a2", AGUA = "#8fc3ea", TRACO = "#14233B";
  function furado(b) { return b && b.ok; }
  /* medidas do desenho que o 3D repete (m): a espera encosta ao lado da barra da parede e o gancho dela deita acima do cobrimento do fundo */
  var Y_ESP = 0.016, FOLGA_ESP = 0.004, PE_V = 0.01, TOPO_V = 0.04, PONTA_H = 0.03, PRIM_V = 0.1, PRIM_DIST = 0.03;
  /* o gancho da espera: para o lado maior da sapata (ou para dentro do tanque). Um lugar só: o detalhe do pé e o modelo não podem discordar */
  function ganchoEspera(R) {
    var g = R.base.g, tq = R.e.tanque, lado = tq ? 1 : (g.bt >= g.bp ? 1 : -1);
    return { lado: lado, comp: Math.min(0.3, lado > 0 ? (tq ? 0.55 : Math.min(g.bt, 0.55)) - 0.08 : (tq ? g.aba : Math.min(g.bp, 0.3)) - 0.05) };
  }

  /* ---------------------------------------------------------------- a lista dos ferros. "fora" = lado de onde vem o empuxo da terra; no reservatório, o lado de fora */
  function ferros(R) {
    var l = [], tq = R.uso === "reservatorio", n = 0, lado = { fora: tq ? "face de fora" : "face da terra", dentro: tq ? "face da água" : "face livre" };
    function p(chave, onde, q) { n++; onde = onde.replace(/^, /, ""); l.push({ n: "N" + n, chave: chave, onde: onde, texto: q.texto + ", " + onde, b: q }); }
    R.paredes.forEach(function (w, i) {
      var de = R.paredes.length > 1 ? "paredes " + w.nome + ", " : "";
      [["v", "em pé"], ["h", "deitado"]].forEach(function (k) { ["fora", "dentro"].forEach(function (f) { var b = w[k[0]][f]; if (furado(b)) p(i + k[0] + f, de + k[1] + (k[0] === "h" ? " em canaleta" : "") + ", " + lado[f], b); }); });
    });
    var B = R.base; if (B && B.ferro) { if (B.ferro.cima) p("cima", (tq ? ", nos dois sentidos, em cima da laje de fundo" : ", atravessado, em cima da sapata"), B.ferro.cima); if (B.ferro.baixo) p("baixo", (tq ? ", nos dois sentidos, embaixo da laje de fundo" : ", atravessado, embaixo da sapata"), B.ferro.baixo); if (!tq) { if (B.ferro.cima && B.ferro.cima.dist) p("dcima", "corrido no comprimento do muro, em cima da sapata", B.ferro.cima.dist); if (B.ferro.baixo && B.ferro.baixo.dist) p("dbaixo", "corrido no comprimento do muro, embaixo da sapata", B.ferro.baixo.dist); } }
    return l;
  }
  function numeros(R) { var m = {}; ferros(R).forEach(function (f) { m[f.chave] = f.n; }); return m; }

  /* ---------------------------------------------------------------- o corte em metros: x para a direita, y para cima, 0 = pé da parede. Lista neutra: a tela e a folha pintam a mesma */
  function pecaCorte(R) {
    var o = R.e, t = o.t, H = o.H, g = R.base && R.base.g, L = [], tq = o.tanque, nm = numeros(R), cob = num(o.cob, 4) / 100, x0, x1, hB = g ? g.h : 0.2, F = AR().empuxoFora(o, o.repouso), ter = num(o.terra, 0), na = num(o.naFora, 0);
    function ret(x, y, w, h, f, p, op) { L.push({ t: "ret", x: x, y: y, w: w, h: h, f: f, p: p, op: op }); } function lin(a, b, c, d, cor, p, tr) { L.push({ t: "lin", a: [a, b], b: [c, d], cor: cor || TRACO, p: p || 0.25, tr: tr }); }
    function pol(P, f, op, cor, p) { L.push({ t: "pol", P: P, f: f, op: op, cor: cor, p: p }); } function bola(x, y, fi, cor) { L.push({ t: "bola", x: x, y: y, r: fi / 2000, cor: cor || FERRO }); }
    function tx(x, y, s, al, forte) { L.push({ t: "tx", x: x, y: y, s: s, al: al || "C", forte: forte }); } function cota(a, b, c, d, off, s) { L.push({ t: "cota", a: [a, b], b: [c, d], off: off, s: s }); } function marca(x, y, dx, dy, s, cor) { if (s) L.push({ t: "marca", x: x, y: y, dx: dx, dy: dy, s: s, cor: cor || FERRO }); }
    /* a parede com a face "fora" virada para sf (+1 direita, −1 esquerda) */
    function parede(x, sf, w, i, rot) {
      var n = Math.ceil(H / 0.2 - 1e-6), k, hs = {}, y, f, b, xb, c, pe = -hB + cob + 0.01;
      ["fora", "dentro"].forEach(function (f2) { var q = w.h[f2]; if (furado(q)) for (k = 0; k < n; k += Math.max(1, Math.round(q.s / 0.2))) hs[k] = 1; });
      for (k = 0; k < n; k++) { y = k * 0.2; ret(x, y, t, Math.min(0.2, H - y), hs[k] ? CAN : BLOCO, 0.18); }
      ["fora", "dentro"].forEach(function (f2) {
        b = w.v[f2]; c = f2 === "fora" ? FERRO : FERRO2; var dir = (f2 === "fora" ? 1 : -1) * sf; function pos(d) { return dir > 0 ? x + d : x + t - d; }
        if (furado(b)) { xb = pos(b.d); lin(xb, pe, xb, H - 0.04, c, 0.5); var dg = tq ? (xb < x + t / 2 === (sf < 0) ? 1 : 1) * -sf : (g.bt >= g.bp ? 1 : -1), pg = Math.min(0.35, tq ? 0.35 : Math.max(g.bt, g.bp) - 0.08); if (pg > 0.05) lin(xb, pe, xb + dg * pg, pe, c, 0.5); if (rot) marca(xb, H * (f2 === "fora" ? 0.62 : 0.42), dir * (t + 0.16), 0.12, nm[i + "v" + f2], c); }
        b = w.h[f2]; if (furado(b)) { xb = pos(b.d); for (k = 0; k < n; k += Math.max(1, Math.round(b.s / 0.2))) bola(xb, k * 0.2 + 0.1, b.fi, c); if (rot) marca(xb, Math.max(1, Math.round(b.s / 0.2)) * 0.2 + 0.1, dir * (t + 0.16), -0.04, nm[i + "h" + f2], c); }
      });
    }
    function malha(xa, xb, y, b, cima, cor, sup) { if (!b) return; lin(xa + cob, y, xb - cob, y, cor, 0.5); var g1 = Math.max(0.05, Math.min(0.2, hB - 2 * cob)); if (sup) { lin(xa + cob, y, xa + cob, y + (cima ? -g1 : g1), cor, 0.5); lin(xb - cob, y, xb - cob, y + (cima ? -g1 : g1), cor, 0.5); } var q = tq ? b : b.dist || b; for (var x = xa + cob + 0.03; x < xb - cob; x += Math.max(0.05, q.s / 100)) bola(x, y + (cima ? -0.012 : 0.012), q.fi, cor); }
    function pressao(x, sinal, p, h, cor, rot, dentro) { var pm = 0, i, P = [[x, 0]], esc2; for (i = 0; i <= 60; i++) pm = Math.max(pm, p(h * i / 60)); if (!(pm > 0)) return 0; esc2 = Math.min(0.8, 0.32 * H + 0.1) / pm; for (i = 0; i <= 60; i++) P.push([x + sinal * p(h * i / 60 * 0.99999) * esc2, h * i / 60]); P.push([x, h]); pol(P, cor, 0.55, TRACO, 0.18); for (i = 1; i < 6; i++) { var y = h * i / 6, v = p(y) * esc2; if (v > 0.06) { lin(x + sinal * v, y, x + sinal * 0.02, y, TRACO, 0.13); L.push({ t: "seta", x: x + (sinal > 0 ? 0 : 0), y: y, s: -sinal }); } } if (dentro) tx(x + sinal * (p(0) * esc2 + 0.05), 0.06, br(p(0), 1) + " kPa", sinal > 0 ? "E" : "D"); else tx(x + sinal * p(0) * esc2 / 2, -0.12, br(p(0), 1) + " kPa", "C"); if (rot) tx(x + sinal * pm * esc2 / 2, h + 0.1, rot, "C"); return pm * esc2; }
    function nivel(x, y, s, al) { pol([[x - 0.06, y + 0.1], [x + 0.06, y + 0.1], [x, y]], "#1463C7", 1, "#1463C7", 0.13); lin(x - 0.05, y - 0.03, x + 0.05, y - 0.03, "#1463C7", 0.18); if (s) tx(x + (al === "D" ? -0.1 : 0.1), y + 0.07, s, al || "E"); }
    if (!tq) {
      var bp = g ? g.bp : 0.3, bt = g ? g.bt : 1, B = bp + t + bt, xt = bp + t, xs = B + 0.35; x0 = -0.45; x1 = xs;
      /* terra em camadas, dreno e água */
      var cam = arr(o.camadas).length ? o.camadas.slice().sort(function (a, b) { return num(b.topo, ter) - num(a.topo, ter); }) : [o.solo], k, yt = ter;
      cam.forEach(function (c, i) { var y1 = i + 1 < cam.length ? Math.max(0, Math.min(ter, num(cam[i + 1].topo, 0))) : 0; if (yt - y1 < 0.01) return; pol([[xt, y1], [xs, y1], [xs, yt], [xt, yt]], TERRA, i % 2 ? 0.42 : 0.7, "none", 0); if (i) lin(xt, yt, xs, yt, "#7a5a2f", 0.18, 1); tx((xt + 0.25 + xs) / 2, (yt + y1) / 2 + 0.05, (c.nome || "Solo").split(" (")[0] + (yt - y1 > 0.35 ? "" : ", φ' " + br(c.phi, 0) + "°"), "C", 1); if (yt - y1 > 0.35) tx((xt + 0.25 + xs) / 2, (yt + y1) / 2 - 0.11, br(c.gama, 1) + " kN/m³, φ' " + br(c.phi, 0) + "°", "C"); yt = y1; });
      pol([[B, -hB - 0.05], [xs, -hB - 0.05], [xs, 0], [B, 0]], TERRA, 0.7, "none", 0); pol([[x0, -hB - 0.05], [0, -hB - 0.05], [0, 0], [x0, 0]], TERRA, 0.7, "none", 0);
      if (na > 0) { pol([[xt, 0], [xs, 0], [xs, na], [xt, na]], AGUA, 0.55, "none", 0); lin(xt, na, xs, na, "#1463C7", 0.25); nivel(xs - 0.14, na, ""); }
      else { pol([[xt, 0], [xt + 0.2, 0], [xt + 0.2, Math.max(0.2, ter - 0.2)], [xt, Math.max(0.2, ter - 0.2)]], "#b9c4cf", 0.95, "#6b7785", 0.13); L.push({ t: "circ", x: xt + 0.1, y: 0.09, r: 0.05 }); }
      lin(xt, ter, xs, ter, "#7a5a2f", 0.4); lin(x0, 0, bp, 0, "#7a5a2f", 0.4);
      if (num(o.q, 0) > 0) { for (k = xt + 0.12; k < xs; k += 0.22) { lin(k, ter + 0.18, k, ter + 0.03, TRACO, 0.18); L.push({ t: "seta", x: k, y: ter + 0.03, s: 0 }); } lin(xt + 0.05, ter + 0.18, xs, ter + 0.18, TRACO, 0.18); tx((xt + xs) / 2, ter + 0.24, "Sobrecarga " + br(o.q, 1) + " kPa", "C"); }
      ret(-0.05, -hB - 0.05, B + 0.1, 0.05, "#efeadd", 0.13); ret(0, -hB, B, hB, CONC, 0.5);
      parede(bp, 1, R.paredes[0], 0, true);
      if (o.topo === "travado") { ret(bp - 0.55, H, t + 0.55, 0.12, CONC, 0.35); tx(bp - 0.3, H + 0.18, "Laje", "C"); }
      if (g && R.base.ferro) { malha(0, B, -cob, R.base.ferro.cima, true, FERRO, 1); malha(0, B, -hB + cob, R.base.ferro.baixo, false, FERRO2, 1); var lb = bt >= bp ? [xt + 0.2, B - 0.08] : [0.08, bp - 0.1]; marca(lb[0] + (lb[1] - lb[0]) * 0.4, -cob, 0.1, 0.2, nm.cima, FERRO); marca(lb[0] + (lb[1] - lb[0]) * 0.72, -hB + cob, 0.1, hB - cob + 0.2, nm.baixo, FERRO2); }
      var xd = xs + 0.12, wd = pressao(xd, 1, F.p, ter, "#f0a48f", na > 0 ? "Terra e água" : "Empuxo"); x1 = xd + wd + 0.1;
      cota(-0.45, 0, -0.45, H, -1, cm(H)); cota(-0.45, -hB, -0.45, 0, -1, cm(hB)); if (bp > 0.001) cota(0, -hB - 0.05, bp, -hB - 0.05, 1, cm(bp)); cota(bp, -hB - 0.05, xt, -hB - 0.05, 1, cm(t)); if (bt > 0.001) cota(xt, -hB - 0.05, B, -hB - 0.05, 1, cm(bt)); cota(0, -hB - 0.05, B, -hB - 0.05, 2, cm(B)); if (Math.abs(ter - H) > 0.005) cota(x1, 0, x1, ter, 1, cm(ter)); if (na > 0) cota(x1, 0, x1, na, Math.abs(ter - H) > 0.005 ? 2 : 1, cm(na));
      return { L: L, x0: x0, x1: x1, y0: -hB - 0.3, y1: Math.max(H, ter) + 0.36, titulo: "Corte da parede de contenção" };
    }
    /* reservatório: corte pela menor medida; a parede do corte é a do vão maior */
    var W = Math.min(o.A, o.B), ab = g ? g.aba : 0.1, X = W + 2 * t, ag = num(o.agua, 0), wi = R.paredes.length > 1 && o.A < o.B ? 1 : 0, w = R.paredes[wi], lat = ter > 0 ? 0.6 : 0.15, k2; x0 = -ab - lat; x1 = X + ab + lat;
    if (ter > 0) { [[x0, 0], [X, x1]].forEach(function (q) { pol([[q[0], 0], [q[1], 0], [q[1], ter], [q[0], ter]], TERRA, 0.7, "none", 0); if (na > 0) { pol([[q[0], 0], [q[1], 0], [q[1], na], [q[0], na]], AGUA, 0.5, "none", 0); lin(q[0], na, q[1], na, "#1463C7", 0.25); } lin(q[0], ter, q[1], ter, "#7a5a2f", 0.4); }); if (na > 0) nivel(x1 - 0.12, na, ""); }
    pol([[x0, -hB - 0.05], [-ab, -hB - 0.05], [-ab, 0], [x0, 0]], TERRA, 0.7, "none", 0); pol([[X + ab, -hB - 0.05], [x1, -hB - 0.05], [x1, 0], [X + ab, 0]], TERRA, 0.7, "none", 0); if (!(ter > 0)) { lin(x0, 0, -ab, 0, "#7a5a2f", 0.4); lin(X + ab, 0, x1, 0, "#7a5a2f", 0.4); }
    pol([[t, 0], [t + W, 0], [t + W, ag], [t, ag]], AGUA, 0.45, "none", 0); lin(t, ag, t + W, ag, "#1463C7", 0.3); nivel(t + W / 2, ag, "Água " + cm(ag) + " cm");
    ret(-ab - 0.05, -hB - 0.05, X + 2 * ab + 0.1, 0.05, "#efeadd", 0.13); ret(-ab, -hB, X + 2 * ab, hB, CONC, 0.5);
    parede(0, -1, w, wi, true); parede(X - t, 1, w, wi, false);
    if (g && R.base.ferro) { malha(-ab, X + ab, -cob, R.base.ferro.cima, true, FERRO, 1); malha(-ab, X + ab, -hB + cob, R.base.ferro.baixo, false, FERRO2, 1); marca(X * 0.3, -cob, 0.12, 0.2, nm.cima, FERRO); marca(X * 0.45, -hB + cob, 0.12, hB - cob + 0.2, nm.baixo, FERRO2); }
    var pa = function (y) { return y < ag ? AR().GW * (ag - y) : 0; }; if (W > 1.6) pressao(X - t, -1, pa, ag, "#5aa3d8", "", 1); if (ter > 0) x1 += 0.12 + pressao(x1 + 0.12, 1, F.p, ter, "#f0a48f", na > 0 ? "Terra e água" : "Empuxo");
    cota(x0, 0, x0, H, -1, cm(H)); cota(x0, -hB, x0, 0, -1, cm(hB)); cota(0, -hB - 0.05, t, -hB - 0.05, 1, cm(t)); cota(t, -hB - 0.05, t + W, -hB - 0.05, 1, cm(W)); cota(t + W, -hB - 0.05, X, -hB - 0.05, 1, cm(t)); cota(-ab, -hB - 0.05, X + ab, -hB - 0.05, 2, cm(X + 2 * ab)); if (ter > 0) cota(x1, 0, x1, ter, 1, cm(ter)); if (na > 0) cota(x1, 0, x1, na, 2, cm(na));
    return { L: L, x0: x0, x1: x1, y0: -hB - 0.3, y1: Math.max(H, ter) + 0.2, titulo: "Corte do reservatório" };
  }

  /* ---------------------------------------------------------------- a elevação: fiadas de bloco de 40 cm, canaletas do ferro deitado e o ferro em pé */
  function pecaElev(R, i) {
    var o = R.e, w = R.paredes[i || 0], H = o.H, tq = o.tanque, C = tq ? w.L + o.t : (o.lados === "presos" ? num(o.L, 1) : Math.min(Math.max(1.6, num(o.comprimento, 0) || 3), 6)), L = [], n = Math.ceil(H / 0.2 - 1e-6), k, y, x, hs = {}, nm = numeros(R), hB = R.base && R.base.g ? R.base.g.h : 0.2, inteiro = !tq && !(num(o.comprimento, 0) <= 6 && num(o.comprimento, 0) > 0) && o.lados !== "presos";
    ["fora", "dentro"].forEach(function (f) { var q = w.h[f]; if (furado(q)) for (k = 0; k < n; k += Math.max(1, Math.round(q.s / 0.2))) hs[k] = 1; });
    L.push({ t: "ret", x: -0.1, y: -hB, w: C + 0.2, h: hB, f: CONC, p: 0.35 });
    for (k = 0; k < n; k++) { y = k * 0.2; var a = Math.min(0.2, H - y); for (x = k % 2 ? -0.2 : 0; x < C - 0.005; x += 0.4) { var xa = Math.max(0, x), xb = Math.min(C, x + 0.4); if (xb - xa > 0.01) L.push({ t: "ret", x: xa, y: y, w: xb - xa, h: a, f: hs[k] ? CAN : BLOCO, p: 0.13 }); } }
    ["dentro", "fora"].forEach(function (f) {
      var c = f === "fora" ? FERRO : FERRO2, b = w.h[f], q; if (furado(b)) { for (k = 0; k < n; k += Math.max(1, Math.round(b.s / 0.2))) L.push({ t: "lin", a: [0.03, k * 0.2 + (f === "fora" ? 0.12 : 0.07)], b: [C - 0.03, k * 0.2 + (f === "fora" ? 0.12 : 0.07)], cor: c, p: 0.35, tr: f !== "fora" }); q = Math.max(1, Math.round(b.s / 0.2)) * (n > Math.round(b.s / 0.2) * 2 ? 2 : 1) * 0.2; L.push({ t: "marca", x: C - 0.12, y: Math.min(H - 0.08, q + (f === "fora" ? 0.12 : 0.07)), dx: 0.36, dy: f === "fora" ? 0.18 : -0.18, s: nm[(i || 0) + "h" + f], cor: c }); }
      b = w.v[f]; if (furado(b)) { var x1 = 0.1 + (f === "fora" ? 0 : (w.v.fora && furado(w.v.fora) ? 0.02 : 0)); for (x = x1; x < C - 0.02; x += b.s) L.push({ t: "lin", a: [x, -hB + 0.06], b: [x, H - 0.04], cor: c, p: 0.45, tr: f !== "fora" }); q = f === "fora" || !furado(w.v.fora) ? 0 : 1; x = x1 + b.s * (q + (q ? Math.max(1, Math.round(0.4 / b.s)) : 0)); if (x > C - 0.05) x = x1; L.push({ t: "marca", x: x, y: H - 0.06, dx: 0.05, dy: 0.2, s: nm[(i || 0) + "v" + f], cor: c }); }
    });
    L.push({ t: "cota", a: [0, -hB], b: [C, -hB], off: 1, s: cm(C) + (inteiro ? " (trecho)" : "") }); L.push({ t: "cota", a: [-0.1, 0], b: [-0.1, H], off: -1, s: cm(H) });
    return { L: L, x0: -0.1, x1: C + 0.45, y0: -hB, y1: H + 0.3, titulo: tq ? "Elevação das paredes " + w.nome : "Elevação da parede" };
  }
  /* o pé da parede em escala maior: espera com gancho, traspasse, cobrimento e distância do ferro à face */
  function pecaPe(R) {
    var o = R.e, t = o.t, w = R.paredes[0], g = R.base.g, tq = o.tanque, L = [], cob = num(o.cob, 4) / 100, hB = g.h, bp = tq ? g.aba : Math.min(g.bp, 0.3), bt = tq ? 0.55 : Math.min(g.bt, 0.55), xt = bp + t, B = xt + bt, f = furado(w.v[w.face]) ? w.face : (w.face === "fora" ? "dentro" : "fora"), b = w.v[f], lap = num(b.emenda, b.fi * 0.045), topo = Math.max(0.6, Math.ceil((lap + 0.12) / 0.2) * 0.2), k, sf = tq ? -1 : 1, dir = (f === "fora" ? 1 : -1) * sf, xb = dir > 0 ? bp + b.d : xt - b.d, nm = numeros(R), y0 = -hB + cob, fi = b.fi / 1000;
    function ln(a, c, d, e, cor, p) { L.push({ t: "lin", a: [a, c], b: [d, e], cor: cor, p: p }); }
    L.push({ t: "ret", x: -0.03, y: -hB - 0.05, w: B + 0.06, h: 0.05, f: "#efeadd", p: 0.13 }); L.push({ t: "ret", x: 0, y: -hB, w: B, h: hB, f: CONC, p: 0.5 });
    for (k = 0; k < topo / 0.2 - 0.01; k++) { L.push({ t: "ret", x: bp, y: k * 0.2 + 0.01, w: t, h: 0.19, f: BLOCO, p: 0.25 }); L.push({ t: "ret", x: bp + 0.028, y: k * 0.2, w: t - 0.056, h: 0.2, f: "#d3d7dc", p: 0.13 }); }
    [["cima", -cob, 1], ["baixo", -hB + cob, -1]].forEach(function (q) { var a = R.base.ferro[q[0]]; if (!a) return; ln(tq ? cob : cob, q[1], B, q[1], q[2] > 0 ? FERRO : FERRO2, 0.5); ln(cob, q[1], cob, q[1] - q[2] * Math.min(0.18, hB - 2 * cob), q[2] > 0 ? FERRO : FERRO2, 0.5); for (var x = cob + 0.05; x < B - 0.02; x += ((tq ? a : a.dist || a).s) / 100) L.push({ t: "bola", x: x, y: q[1] - q[2] * 0.012, r: 0.0045, cor: q[2] > 0 ? FERRO : FERRO2 }); L.push({ t: "marca", x: B - Math.min(0.2, bt * 0.4 + 0.05), y: q[1], dx: Math.min(0.2, bt * 0.4 + 0.05) + 0.07, dy: q[2] > 0 ? 0.04 : -0.01, s: nm[q[0]], cor: q[2] > 0 ? FERRO : FERRO2 }); });
    var G = ganchoEspera(R), gd = G.lado, pg = G.comp, xe = xb - dir * (fi + FOLGA_ESP); if (pg > 0.05) ln(xe, y0 + Y_ESP, xe + gd * pg, y0 + Y_ESP, "#8e44ad", 0.6); ln(xe, y0 + Y_ESP, xe, lap, "#8e44ad", 0.6); ln(xb, 0.01, xb, topo, f === "fora" ? FERRO : FERRO2, 0.6);
    L.push({ t: "marca", x: xb, y: topo - 0.07, dx: dir * (t * 0.5 + 0.1), dy: 0.02, s: nm["0v" + f], cor: f === "fora" ? FERRO : FERRO2 }); L.push({ t: "tx", x: xt + 0.13, y: lap * 0.42, s: "Espera " + b.texto, al: "E", forte: 1 }); L.push({ t: "lin", a: [xe, lap * 0.42 + 0.01], b: [xt + 0.12, lap * 0.42 + 0.01], cor: TRACO, p: 0.13 });
    L.push({ t: "cota", a: [0, 0], b: [0, lap], off: -1, s: cm(lap) }); L.push({ t: "cota", a: [0, -hB], b: [0, 0], off: -1, s: cm(hB) }); L.push({ t: "cota", a: dir > 0 ? [bp, topo] : [xb, topo], b: dir > 0 ? [xb, topo] : [xt, topo], off: -1, s: cm(b.d) }); if (!tq || t) L.push({ t: "cota", a: [bp, -hB - 0.05], b: [xt, -hB - 0.05], off: 1, s: cm(t) });
    return { L: L, x0: -0.05, x1: B + 0.35, y0: -hB - 0.05, y1: topo + 0.1, titulo: "Pé da parede e espera" };
  }
  function pecaPlanta(R) {
    var o = R.e, t = o.t, X = o.A + 2 * t, Z = o.B + 2 * t, g = R.base.g, ab = g.aba, L = [];
    L.push({ t: "ret", x: -ab, y: -ab, w: X + 2 * ab, h: Z + 2 * ab, f: "#eef1f5", p: 0.35 }); L.push({ t: "ret", x: 0, y: 0, w: X, h: Z, f: BLOCO, p: 0.5 }); L.push({ t: "ret", x: t, y: t, w: o.A, h: o.B, f: "#d6e8f7", p: 0.5 }); L.push({ t: "tx", x: X / 2, y: Z / 2, s: br(o.A * o.B * num(o.agua, 0), 1) + " m³ de água", al: "C", forte: 1 });
    L.push({ t: "cota", a: [t, -ab], b: [t + o.A, -ab], off: 1, s: cm(o.A) }); L.push({ t: "cota", a: [0, -ab], b: [X, -ab], off: 2, s: cm(X) }); L.push({ t: "cota", a: [-ab, t], b: [-ab, t + o.B], off: -1, s: cm(o.B) }); L.push({ t: "cota", a: [-ab, 0], b: [-ab, Z], off: -2, s: cm(Z) });
    return { L: L, x0: -ab, x1: X + ab, y0: -ab, y1: Z + ab, titulo: "Planta do reservatório" };
  }

  /* ---------------------------------------------------------------- pintar na tela (svg) */
  function svg(P, op) {
    op = op || {}; var W = op.w || 640, Hm = op.h || 420, mE = 62, mD = 62, mT = 14, mB = 58, k = Math.min((W - mE - mD) / (P.x1 - P.x0), (Hm - mT - mB) / (P.y1 - P.y0)), H = Math.ceil((P.y1 - P.y0) * k + mT + mB), ox = mE + ((W - mE - mD) - (P.x1 - P.x0) * k) / 2, h = [], fs = 11;
    function X(x) { return n2(ox + (x - P.x0) * k); } function Y(y) { return n2(mT + (P.y1 - y) * k); } function pe(p) { return n2(Math.max(0.5, p * 3)); }
    function texto(x, y, s, al, f, cor) { return '<text x="' + x + '" y="' + y + '" font-size="' + fs + '"' + (f ? ' font-weight="600"' : "") + ' text-anchor="' + (al === "E" ? "start" : al === "D" ? "end" : "middle") + '" fill="' + (cor || TRACO) + '" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke">' + esc(s) + "</text>"; }
    P.L.forEach(function (q) {
      if (q.t === "ret") h.push('<rect x="' + X(q.x) + '" y="' + Y(q.y + q.h) + '" width="' + n2(q.w * k) + '" height="' + n2(q.h * k) + '" fill="' + q.f + '" stroke="' + TRACO + '" stroke-width="' + pe(q.p) + '"/>');
      else if (q.t === "pol") h.push('<polygon points="' + q.P.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" ") + '" fill="' + q.f + '" fill-opacity="' + (q.op == null ? 1 : q.op) + '"' + (q.cor && q.cor !== "none" ? ' stroke="' + q.cor + '" stroke-width="' + pe(q.p) + '"' : "") + "/>");
      else if (q.t === "lin") h.push('<line x1="' + X(q.a[0]) + '" y1="' + Y(q.a[1]) + '" x2="' + X(q.b[0]) + '" y2="' + Y(q.b[1]) + '" stroke="' + q.cor + '" stroke-width="' + pe(q.p) + '"' + (q.tr ? ' stroke-dasharray="6 3"' : "") + ' stroke-linecap="round"/>');
      else if (q.t === "bola") h.push('<circle cx="' + X(q.x) + '" cy="' + Y(q.y) + '" r="' + n2(Math.max(2, q.r * k)) + '" fill="' + q.cor + '"/>');
      else if (q.t === "circ") h.push('<circle cx="' + X(q.x) + '" cy="' + Y(q.y) + '" r="' + n2(q.r * k) + '" fill="#fff" stroke="' + TRACO + '"/>');
      else if (q.t === "seta") { var a = X(q.x), b = Y(q.y); h.push('<path d="' + (q.s === 0 ? "M" + a + " " + b + "l-3 -6h6z" : "M" + a + " " + b + "l" + (-6 * q.s) + " -3v6z") + '" fill="' + TRACO + '"/>'); }
    });
    /* textos, marcas e cotas por cima de tudo */
    P.L.forEach(function (q) {
      if (q.t === "tx") h.push(texto(X(q.x), Y(q.y), q.s, q.al, q.forte));
      else if (q.t === "marca") { var x = X(q.x), y = Y(q.y), x2 = X(q.x + q.dx), y2 = Y(q.y + q.dy); h.push('<path d="M' + x + " " + y + "L" + x2 + " " + y2 + '" stroke="' + q.cor + '" stroke-width="1" fill="none"/><circle cx="' + x2 + '" cy="' + y2 + '" r="10" fill="#fff" stroke="' + q.cor + '" stroke-width="1.3"/><text x="' + x2 + '" y="' + n2(y2 + 3.6) + '" font-size="10" font-weight="700" text-anchor="middle" fill="' + q.cor + '">' + esc(q.s) + "</text>"); }
      else if (q.t === "cota") { var hor = Math.abs(q.a[1] - q.b[1]) < 1e-9, d = Math.abs(q.off) * 19 - 3, c; if (hor) { c = n2(Y(q.a[1]) + (q.off < 0 ? -d : d)); h.push('<path d="M' + X(q.a[0]) + " " + c + "H" + X(q.b[0]) + "M" + X(q.a[0]) + " " + n2(c - 4) + "v8M" + X(q.b[0]) + " " + n2(c - 4) + 'v8" stroke="' + TRACO + '" fill="none" stroke-width=".9"/>' + texto(n2((X(q.a[0]) + X(q.b[0])) / 2), n2(c + 11), q.s)); }
        else { c = n2(X(q.a[0]) + (q.off < 0 ? -d : d)); var ym = n2((Y(q.a[1]) + Y(q.b[1])) / 2); h.push('<path d="M' + c + " " + Y(q.a[1]) + "V" + Y(q.b[1]) + "M" + n2(c - 4) + " " + Y(q.a[1]) + "h8M" + n2(c - 4) + " " + Y(q.b[1]) + 'h8" stroke="' + TRACO + '" fill="none" stroke-width=".9"/><g transform="rotate(-90 ' + n2(c - 5) + " " + ym + ')">' + texto(n2(c - 5), ym, q.s) + "</g>"); } }
    });
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="' + esc(P.titulo) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + h.join("") + "</svg>";
  }
  function pronto(R) { return !!(R && R.paredes && R.base && R.base.g && R.paredes.every(function (w) { return w.M; })); }
  function corte(R, op) { return pronto(R) ? svg(pecaCorte(R), op) : ""; }
  function elevacao(R, i, op) { return pronto(R) ? svg(pecaElev(R, i), op) : ""; }
  function planta(R, op) { return pronto(R) && R.e.tanque ? svg(pecaPlanta(R), op) : ""; }

  /* ---------------------------------------------------------------- mapas em cores */
  var MODOS = [["p", "Empuxo", "kPa", 1, 1], ["Mv", "Momento em pé", "kN·m/m", 1, 1], ["Mh", "Momento deitado", "kN·m/m", 1, 1], ["w", "Deslocamento", "mm", 1, 1000]];
  function modos(R) { return MODOS.filter(function (m) { return m[0] !== "Mh" || (R.e && R.e.lados === "presos"); }).map(function (m) { return { id: m[0], nome: m[1] }; }); }
  function mapa(R, op) {
    op = op || {}; if (!pronto(R)) return null; var w = R.paredes[op.parede || 0] || R.paredes[0], g = w.casos[op.caso || 0] || w.casos[0], m = MODOS.filter(function (q) { return q[0] === op.modo; })[0] || MODOS[0], livre = R.e.lados === "livres", Lv = livre ? Math.min(2.2 * g.H, Math.max(1, num(R.e.comprimento, 0) || 3)) : g.L, fx = Lv / g.L, W = op.w || 640, Hm = op.h || 360, mE = 46, mD = 84, mT = 24, mB = 34;
    var k = Math.min((W - mE - mD) / Lv, (Hm - mT - mB) / g.H), H = Math.ceil(g.H * k + mT + mB), ox = mE + (W - mE - mD - Lv * k) / 2, a = g[m[0]], v = g.con.map(function (c) { return (Math.abs(a[c[0]]) + Math.abs(a[c[1]]) + Math.abs(a[c[2]]) + Math.abs(a[c[3]])) / 4 * m[4]; }), mx = 0, i, h = [], casas = m[3], pi = 0; g.nos.forEach(function (n, j) { if (Math.abs(a[j]) * m[4] > mx) { mx = Math.abs(a[j]) * m[4]; pi = j; } }); while (casas < 3 && mx > 0 && mx * Math.pow(10, casas) < 20) casas++;
    var esq = { modo: m[0], min: 0, max: mx > 0 ? mx : 1, casas: casas }; function cor(x) { return MP() ? MP().cor(x, esq) : "#9db7dd"; } function X(x) { return n2(ox + x * k); } function Y(z) { return n2(mT + (g.H - z) * k); }
    g.con.forEach(function (c, j) { var A = g.nos[c[0]], x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, f = cor(v[j]); c.forEach(function (q) { var n = g.nos[q]; x0 = Math.min(x0, n.x); x1 = Math.max(x1, n.x); z0 = Math.min(z0, n.z); z1 = Math.max(z1, n.z); }); if (livre && x0 > 1e-6) return; if (livre) { x0 = 0; x1 = g.L; } h.push('<rect x="' + X(x0 * fx) + '" y="' + Y(z1) + '" width="' + n2((x1 - x0) * fx * k + 0.4) + '" height="' + n2((z1 - z0) * k + 0.4) + '" fill="' + f + '"/>'); });
    for (i = 1; i * 0.2 < g.H - 0.01; i++) h.push('<path d="M' + X(0) + " " + Y(i * 0.2) + "H" + X(Lv) + '" stroke="#14233B" stroke-opacity=".14" stroke-width=".7"/>');
    h.push('<rect x="' + X(0) + '" y="' + Y(g.H) + '" width="' + n2(Lv * k) + '" height="' + n2(g.H * k) + '" fill="none" stroke="#14233B" stroke-width="1.3"/><path d="M' + n2(X(0) - 8) + " " + Y(0) + "H" + n2(X(Lv) + 8) + '" stroke="#14233B" stroke-width="3"/>');
    var pn = g.nos[pi], px = livre ? Lv / 2 : pn.x, tx0 = Math.max(X(0) + 34, Math.min(X(Lv) - 34, X(px))), ty = Math.max(Y(g.H) + 16, Math.min(Y(0) - 8, Y(pn.z) - 7)); if (mx > 0) h.push('<circle cx="' + X(px) + '" cy="' + Y(pn.z) + '" r="3.4" fill="#fff" stroke="#14233B" stroke-width="1.4"/><text x="' + tx0 + '" y="' + ty + '" font-size="12" font-weight="700" text-anchor="middle" fill="#14233B" stroke="#fff" stroke-width="3" paint-order="stroke">' + br(mx, casas) + "</text>");
    h.push('<text x="' + n2((X(0) + X(Lv)) / 2) + '" y="' + n2(Y(0) + 20) + '" font-size="11" text-anchor="middle" fill="#14233B">' + (livre ? "igual em todo o comprimento" : cm(g.L) + " cm entre eixos") + '</text><text transform="rotate(-90 ' + n2(X(0) - 12) + " " + n2((Y(0) + Y(g.H)) / 2) + ')" x="' + n2(X(0) - 12) + '" y="' + n2((Y(0) + Y(g.H)) / 2) + '" font-size="11" text-anchor="middle" fill="#14233B">' + cm(g.H) + " cm</text>");
    var ex = W - 62, eh = Math.min(200, H - mT - mB), ey = mT + (H - mT - mB - eh) / 2; for (i = 0; i < 20; i++) h.push('<rect x="' + ex + '" y="' + n2(ey + eh * i / 20) + '" width="12" height="' + n2(eh / 20 + 0.5) + '" fill="' + cor(esq.max * (1 - (i + 0.5) / 20)) + '"/>');
    for (i = 0; i <= 4; i++) h.push('<text x="' + (ex + 16) + '" y="' + n2(ey + eh * (1 - i / 4) + 4) + '" font-size="10.5" fill="#14233B">' + br(esq.max * i / 4, casas) + "</text>"); h.push('<text x="' + ex + '" y="' + n2(ey - 10) + '" font-size="10.5" font-weight="600" fill="#14233B">' + esc(m[2]) + "</text>");
    var tit = m[1] + (R.e.tanque ? ", parede " + w.nome : "") + (w.casos.length > 1 ? ": " + g.nome.toLowerCase() : "");
    return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" width="100%" role="img" aria-label="' + esc(tit + ". Maior valor " + br(mx, casas) + " " + m[2]) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + W + '" height="' + H + '" fill="#fff"/>' + h.join("") + "</svg>", max: mx, un: m[2], casas: casas, titulo: tit, modo: m[0] };
  }

  /* ---------------------------------------------------------------- A FOLHA */
  var ESC = [10, 20, 25, 50, 75, 100];
  function escala(P, w, h) { return ESC.filter(function (e) { return (P.x1 - P.x0) * 1000 / e <= w && (P.y1 - P.y0) * 1000 / e <= h; })[0] || 125; }
  /* pinta a peça na folha com o canto de cima à esquerda em (x, y); devolve a altura ocupada em mm */
  function naFolha(D, H, A, P, x, y, es) {
    var k = 1000 / es; function X(v) { return x + (v - P.x0) * k; } function Y(v) { return y + (P.y1 - v) * k; }
    P.L.forEach(function (q) {
      if (q.t === "ret") H.caixa(D, X(q.x), Y(q.y + q.h), q.w * k, q.h * k, q.f, 1, q.p);
      else if (q.t === "pol") { var pts = q.P.map(function (p) { return [X(p[0]), Y(p[1])]; }); if (q.cor && q.cor !== "none") H.poli(D, pts, q.f, q.op, q.p, q.cor, true); else H.poli(D, pts, q.f, q.op, 0.01, "none", true); }
      else if (q.t === "lin") { if (q.cor === FERRO || q.cor === FERRO2 || q.cor === "#8e44ad") H.ferro(D, X(q.a[0]), Y(q.a[1]), X(q.b[0]), Y(q.b[1]), q.p, q.cor); else D.linha(X(q.a[0]), Y(q.a[1]), X(q.b[0]), Y(q.b[1]), q.p >= 0.35 ? "MET-SECUNDARIO" : "MET-FINA"); }
      else if (q.t === "bola") H.bola(D, X(q.x), Y(q.y), Math.max(0.55, q.r * k), q.cor); else if (q.t === "circ") D.circ(X(q.x), Y(q.y), q.r * k, "MET-SECUNDARIO");
      else if (q.t === "seta") { var a = X(q.x), b = Y(q.y); H.poli(D, q.s === 0 ? [[a, b], [a - 0.7, b - 1.8], [a + 0.7, b - 1.8]] : [[a, b], [a - 1.8 * q.s, b - 0.7], [a - 1.8 * q.s, b + 0.7]], TRACO, 1, 0.05, TRACO, true); }
    });
    P.L.forEach(function (q) {
      if (q.t === "tx") D.texto(X(q.x), Y(q.y), q.s, 2.5, { al: q.al === "E" ? "E" : q.al === "D" ? "D" : "C", peso: q.forte ? 0.2 : undefined });
      else if (q.t === "marca") { var x2 = X(q.x) + (q.dx < 0 ? -1 : 1) * Math.max(7, Math.abs(q.dx) * k), y2 = Y(q.y + q.dy); D.linha(X(q.x), Y(q.y), x2, y2, "MET-FINA"); H.bola(D, x2, y2, 3.1, "#fff"); D.circ(x2, y2, 3.1, "MET-COTA"); D.texto(x2, y2, q.s, 2.3, { al: "C", meio: true, cor: q.cor }); }
      else if (q.t === "cota") { var hor = Math.abs(q.a[1] - q.b[1]) < 1e-9, d = 7.5 * Math.abs(q.off); if (hor) D.cota(X(q.a[0]), Y(q.a[1]), X(q.b[0]), Y(q.b[1]), q.off < 0 ? d : -d, q.s); else D.cota(X(q.a[0]), Y(q.b[1]), X(q.b[0]), Y(q.a[1]), q.off < 0 ? -d : d, q.s); }
    });
    return (P.y1 - P.y0) * k;
  }
  function curto(b) { return b && b.texto ? b.texto.replace(/ a cada /g, " c/").replace(" cm", "") : "-"; }
  function folha(c, H) {
    var R = c.arrimo, o = R.e, D = c.D, A = dep("AcoPranchas", "./acopranchas.js"), T = D.E.T, ar = c.geo.area, wQ = 222, wE = ar.w - wQ - 12, xq = ar.x + ar.w - wQ, y = ar.y + 2, tq = o.tanque, P = pecaCorte(R), es, alt, x;
    /* à esquerda: corte em cima, elevação (e planta) embaixo */
    es = escala(P, wE - 60, ar.h * 0.52 - 40); alt = (P.y1 - P.y0) * 1000 / es; A.tituloVista(D, ar.x + 4, y, "CORTE", "ESCALA 1:" + es); naFolha(D, H, A, P, ar.x + 30 + (wE - 60 - (P.x1 - P.x0) * 1000 / es) / 2, y + 18, es);
    var y2 = y + 18 + alt + 34, resta = ar.y + ar.h - y2 - 4, vistas = R.paredes.map(function (w, i) { return pecaElev(R, i); }), det = pecaPe(R); if (tq) vistas.unshift(pecaPlanta(R));
    /* duas colunas; a escala é a mesma nas elevações e na planta. O detalhe do pé tem escala própria */
    vistas.push(det); var lin = Math.ceil(vistas.length / 2), wv = wE / 2, hv = resta / lin, ev = Math.max.apply(null, vistas.filter(function (p) { return p !== det; }).map(function (p) { return escala(p, wv - 48, hv - 44); }));
    vistas.forEach(function (p, i) { var e2 = p === det ? escala(p, wv - 40, hv - 34) : ev, yv = y2 + hv * Math.floor(i / 2); x = ar.x + wv * (i % 2); A.tituloVista(D, x + 4, yv, p.titulo.toUpperCase(), "ESCALA 1:" + e2); naFolha(D, H, A, p, x + 26 + Math.max(0, (wv - 44 - (p.x1 - p.x0) * 1000 / e2) / 2), yv + 18, e2); });
    /* à direita: quadros */
    A.tituloVista(D, xq, y, "QUADROS", "MEDIDAS EM CENTÍMETROS"); y += 18; function tab(tit, cs, ls) { D.texto(xq, y + 3, tit, T.marca, { peso: 0.2 }); y += 6; y += D.tabela(xq, y, cs, ls).h + 7; }
    tab("FERROS", [{ t: "POS.", w: 16 }, { t: "FERRO CA-50", w: 50 }, { t: "ONDE", w: 144 }], ferros(R).map(function (f) { return [f.n, curto(f.b), f.onde.toUpperCase()]; }));
    tab("EMPUXO USADO", [{ t: "SOLO", w: 104 }, { t: "PESO kN/m³", w: 38 }, { t: "SATURADO", w: 34 }, { t: "ATRITO", w: 34 }], !(o.terra > 0) ? [["SEM TERRA POR FORA", "-", "-", "-"]] : (arr(o.camadas).length ? o.camadas : [o.solo]).map(function (s) { return [String(s.nome || "SOLO").toUpperCase(), br(s.gama, 1), br(s.gsat, 1), br(s.phi, 0) + "°"]; }));
    tab("VERIFICAÇÕES", [{ t: "ITEM", w: 122 }, { t: "CALCULADO", w: 44 }, { t: "LIMITE", w: 44 }], conferencia(R).map(function (q) { return [q[0].toUpperCase(), q[1], q[2]]; }));
    var Q = R.quant; tab("MATERIAIS" + (tq || num(o.comprimento, 0) > 0 ? "" : " POR METRO DE MURO"), [{ t: "ITEM", w: 122 }, { t: "UN", w: 24 }, { t: "QUANTIDADE", w: 44 }], [["BLOCO DE " + cm(o.t) + " CM, fbk " + br(R.classe.fbk, 0) + " MPa (COM 5% DE PERDA)", "un", String(Q.blocos)], ["GRAUTE", "m³", br(Q.graute)], ["CONCRETO fck " + br(num(o.fck, 25), 0) + " MPa", "m³", br(Q.concreto)], ["LASTRO", "m³", br(Q.lastro)], ["FÔRMA", "m²", br(Q.forma, 1)], ["AÇO CA-50", "kg", br(Q.aco, 0)]]);
    return { escala: "INDICADA" };
  }
  /* [item, calculado, limite, passa] — a mesma lista na tela, na folha e no memorial.
   * ⚠ O deslocamento é o de w.desloc (o final, com a fluência: 2 × o inicial) com o limite da norma. A linha mostrava w.wmax, o inicial, sem limite e
   *   sempre "passando": a folha dizia metade do que o aviso da mesma conta dizia. Parede em que o ferro não coube não tem deslocamento calculado. */
  function conferencia(R) {
    var l = [], b = R.base, o = R.e, e = b && b.est;
    R.paredes.forEach(function (w) { var n = R.paredes.length > 1 ? " das paredes " + w.nome : " da parede", v = w.v && w.v[w.face]; if (furado(v)) l.push(["Momento em pé" + n, br(1.4 * w.M[w.face].v, 1) + " kN·m/m", br(v.MRd, 1) + " kN·m/m", 1.4 * w.M[w.face].v <= v.MRd + 1e-6]); v = w.h && w.h[w.face]; if (furado(v) && o.lados === "presos") l.push(["Momento deitado" + n, br(1.4 * w.M[w.face].h, 1) + " kN·m/m", br(v.MRd, 1) + " kN·m/m", 1.4 * w.M[w.face].h <= v.MRd + 1e-6]); if (w.cis) l.push(["Cortante no pé" + n, br(w.cis.tau) + " MPa", br(w.cis.fvd) + " MPa", w.cis.uso <= 1.0005]); if (w.cisLado) l.push(["Cortante no encontro" + n, br(w.cisLado.tau) + " MPa", br(w.cisLado.fvd) + " MPa", w.cisLado.uso <= 1.0005]); if (w.desloc) l.push(["Deslocamento final" + n, br(w.desloc.w * 1000, 1) + " mm", "máx. " + br(w.desloc.lim * 1000, 1) + " mm", w.desloc.ok]); });
    if (e) { l.push(["Tombamento, fator de segurança", e.fsT >= 99 ? "-" : br(e.fsT), "mín. " + br(o.fsTomb, 1), e.passaT]); l.push(["Deslizamento, fator de segurança", e.fsD >= 99 ? "-" : br(e.fsD), "mín. " + br(o.fsDesliz, 1), e.passaD]); l.push(["Pressão no solo", br(e.sMax, 0) + " kPa", br(o.sigAdm, 0) + " kPa", e.passaS]); }
    else if (b) { l.push(["Pressão no solo, cheio", br(b.sig, 0) + " kPa", br(o.sigAdm, 0) + " kPa", b.sig <= o.sigAdm + 1e-6]); if (b.U > 0) l.push(["Flutuação, vazio", br(b.fsF), "mín. 1,1", b.fsF >= 1.1 - 1e-9]); }
    return l;
  }
  function notas(R) {
    var o = R.e, l = []; l.push("Todos os furos cheios de graute, fiada por fiada, com o ferro em pé já no lugar. Ferro deitado dentro de canaleta."); R.paredes.forEach(function (w) { ["fora", "dentro"].forEach(function (f) { var b = w.v && w.v[f]; if (furado(b)) l.push("Ferro em pé" + (R.paredes.length > 1 ? " das paredes " + w.nome : "") + " encostado na " + (f === "fora" ? (o.tanque ? "face de fora" : "face da terra") : (o.tanque ? "face da água" : "face livre")) + ", com espaçador: eixo a " + cm(b.d) + " cm da face oposta. No meio do furo a parede perde resistência."); }); }); var em = []; R.paredes.forEach(function (w) { ["fora", "dentro"].forEach(function (f) { var b = w.v && w.v[f]; if (b && b.ok && b.emenda) { var t = "Ø " + br(b.fi, b.fi % 1 ? 1 : 0) + ", " + cm(b.emenda) + " cm"; if (em.indexOf(t) < 0) em.push(t); } }); }); l.push("As esperas do ferro em pé saem da base e emendam por traspasse" + (em.length ? ": " + em.join("; ") : "") + ". Cobrimento da base: " + br(num(o.cob, 4), 0) + " cm.");
    if (o.tanque) l.push("Impermeabilizar por dentro" + (o.terra > 0 ? " e por fora" : "") + ", com tela nos cantos. Encher para teste antes de reaterrar."); else { l.push(o.naFora > 0 ? "Calculado com água atrás da parede até " + cm(o.naFora) + " cm acima da base." : "Dreno de brita com manta e tubo furado atrás da parede, com saída livre. Sem ele a água empurra a parede e este cálculo não vale."); l.push(o.topo === "travado" ? "Reaterrar só depois da laje de cima pronta e com resistência." : "Reaterrar em camadas finas, com compactador leve perto da parede."); }
    l.push("O engenheiro confere o solo no fundo da vala antes de concretar."); return l;
  }
  function prancha(R, op) {
    var C = dep("AlvCaderno", "./alvcaderno.js"); op = op || {}; if (!pronto(R)) return { ok: false, folhas: [], avisos: ["Calcule antes de gerar a prancha."] }; if (!C || !C.folhasDe) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] };
    var tit = R.uso === "reservatorio" ? "RESERVATÓRIO EM BLOCO ESTRUTURAL" : "CONTENÇÃO EM BLOCO ESTRUTURAL", o = {}, k; for (k in op) o[k] = op[k]; o.codigo = op.codigo || "EST-CON";
    return C.folhasDe([{ id: "arrimo", titulo: tit, fn: function (c) { c.arrimo = R; return folha(c, C.CANETA); } }], { avisos: [] }, o, { id: "alvarrimo", nome: tit, notas: function () { return [{ titulo: "NOTAS", numerar: true, itens: ["Medidas em centímetros. Conferir na obra."].concat(notas(R)) }, { titulo: "MATERIAIS", itens: [(R.e.material === "concreto" ? "Bloco de concreto" : "Bloco cerâmico estrutural") + " de " + cm(R.e.t) + " cm, fbk " + br(R.classe.fbk, 0) + " MPa. Prisma oco fpk " + br(R.classe.fpk, 1) + " MPa.", "Argamassa de " + br(R.classe.fa, 0) + " MPa. Graute fgk " + br(R.classe.fgk, 0) + " MPa.", "Concreto fck " + br(num(R.e.fck, 25), 0) + " MPa. Aço CA-50."] }]; } });
  }
  /* ---------------------------------------------------------------- O FERRO NO LUGAR (27/12/2026: "tudo que tem concreto armado é para colocar a armadura já, como foi
   * dimensionado, para a gente ver em 3D"). Bitola, passo, posição na seção, comprimento e gancho são os do corte, da elevação e do detalhe do pé: nada é
   * calculado aqui. planta = o que o editor vai desenhar, em x/z do mundo:
   *   paredes: [{ p0, p1 (pontas do eixo), esp, k (parede do cálculo), fora: ±1 (de que lado do eixo local está a face "fora"), ini (quanto a elevação
   *              começa antes de p0), canto (o furo do canto é da parede vizinha) }]
   *   base: { tipo: "corrida", p0, p1, fora } ou { tipo: "radier", centro, u (direção da medida A) }
   * ⚠ O ferro da espera vai na BASE (é concretado com ela) e sobe dentro dos furos da parede.
   * ⚠ NÃO ENTRA o que o cálculo não dimensiona: contraforte, laje de cima, cinta, emenda de barra com mais de 12 m. */
  function BA() { return dep("BimArmadura", "./bimarmadura.js"); }
  function emPe(C, s) { var l = [], x; for (x = PRIM_V; x < C - 0.02; x += s) l.push(x); return l; }
  function iguais(a, b, s) { var l = [], n = Math.max(2, Math.ceil((b - a) / s - 1e-6) + 1), i; for (i = 0; i < n; i++) l.push(a + (b - a) * i / (n - 1)); return l; }
  /* posições em grupos de passo igual → [{ x, n, p }] */
  function grupos(l) { var o = [], i = 0; while (i < l.length) { var p = i + 1 < l.length ? l[i + 1] - l[i] : 0, n = 1; while (i + n < l.length && Math.abs(l[i + n] - l[i + n - 1] - p) < 1e-6) n++; o.push({ x: l[i], n: n, p: n > 1 ? p : 0 }); i += n; } return o; }
  function quadroDe(p0, p1) { var dx = p1[0] - p0[0], dz = p1[1] - p0[1], L = Math.sqrt(dx * dx + dz * dz) || 1, X = [dx / L, dz / L]; return { o: [(p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2], X: X, Z: [-X[1], X[0]], L: L }; }
  function mais(a, d, k) { return [a[0] + d[0] * k, a[1] + d[1] * k]; }
  /* barra em coordenadas do mundo (pts: [[x, y, z]] em m, y a partir do fundo da peça; passo: [x, y, z]) para o referencial da peça F, em mm */
  function barra(F, fi, tipo, pts, n, passo) {
    function gira(x, z) { return [x * F.X[0] + z * F.X[1], x * F.Z[0] + z * F.Z[1]]; }
    var P = pts.map(function (q) { var r = gira(q[0] - F.o[0], q[2] - F.o[1]); return [r[0] * 1000, q[1] * 1000, r[1] * 1000]; }), v = passo ? gira(passo[0], passo[2]) : null;
    return BA().item(fi, tipo, P, v && n > 1 ? [[n, v[0] * 1000, passo[1] * 1000, v[1] * 1000]] : []);
  }
  function armadura(R, planta) {
    var out = { paredes: [], base: "" }, A = BA(); if (!A || !pronto(R) || !planta) return out;
    var o = R.e, H = o.H, g = R.base.g, tq = o.tanque, cob = num(o.cob, 4) / 100, hb = g.h, nf = Math.ceil(H / 0.2 - 1e-6), G = ganchoEspera(R), base = [], FB, bq = planta.base;
    FB = bq.tipo === "radier" ? { o: bq.centro, X: [1, 0], Z: [0, 1] } : quadroDe(bq.p0, bq.p1);
    arr(planta.paredes).forEach(function (q) {
      var F = quadroDe(q.p0, q.p1), C = F.L + 2 * num(q.ini, 0), w = R.paredes[q.k || 0], T = num(q.esp, o.t), it = [], X3 = [F.X[0], F.X[1]];
      function no(lx, y, lz) { var p = mais(mais(F.o, F.X, lx), F.Z, lz); return [p[0], y, p[1]]; }
      ["fora", "dentro"].forEach(function (f) {
        var lado = q.fora * (f === "fora" ? 1 : -1), b = w.v[f], h = w.h[f], z, xs, hz, ze, lap, k, passo, linhas;
        if (furado(b)) {
          z = lado * (T / 2 - (o.t - b.d)); xs = emPe(C, b.s); if (q.canto) xs = xs.filter(function (x) { return x > o.t && x < C - o.t; });
          ze = z - lado * (b.fi / 1000 + FOLGA_ESP); lap = num(b.emenda, b.fi * 0.045); hz = tq ? -q.fora : G.lado * q.fora;   /* no muro o +x do detalhe é o lado da terra; no tanque, para dentro */
          grupos(xs).forEach(function (s) {
            var lx = s.x - C / 2, dv = [X3[0] * s.p, 0, X3[1] * s.p], pts = [no(lx, hb + lap, ze), no(lx, cob + Y_ESP, ze)];
            it.push(barra(F, b.fi, "L", [no(lx, PE_V, z), no(lx, H - TOPO_V, z)], s.n, dv));
            if (G.comp > 0.05) pts.push(no(lx, cob + Y_ESP, ze + hz * G.comp));
            base.push(barra(FB, b.fi, "A", pts, s.n, dv));
          });
        }
        if (furado(h)) {   /* deitado: no meio da canaleta, nas fiadas que o desenho marca */
          z = lado * (T / 2 - (o.t - h.d)); passo = Math.max(1, Math.round(h.s / 0.2)); linhas = 0; for (k = 0; k < nf; k += passo) linhas++;
          it.push(barra(F, h.fi, "P", [no(PONTA_H - C / 2, 0.1, z), no(C / 2 - PONTA_H, 0.1, z)], linhas, [0, passo * 0.2, 0]));
        }
      });
      out.paredes.push(A.juntar(it));
    });
    /* a base: duas malhas com gancho nas pontas, a principal por fora */
    function malha(P, Q, SP, SQ, fi, y, hk, pos, tipo) {   /* barra ao longo de P (comprimento SP), repetida em Q nas posições pos (a partir da borda) */
      grupos(pos).forEach(function (s) {
        function no(a, yy, c) { var p = mais(mais(FB.o, P, a), Q, c); return [p[0], yy, p[1]]; }
        var a = cob + fi / 2000 - SP / 2, c = s.x - SQ / 2, pts = [no(a, y, c), no(-a, y, c)];
        if (hk > 0.02) { pts.unshift(no(a, y + (tipo === "S" ? -hk : hk), c)); pts.push(no(-a, y + (tipo === "S" ? -hk : hk), c)); }
        base.push(barra(FB, fi, tipo, pts, s.n, [Q[0] * s.p, 0, Q[1] * s.p]));
      });
    }
    function gancho(y, fi, cima) { return Math.min(0.18, hb - 2 * cob - fi / 1000, cima ? y - cob - fi / 2000 : hb - cob - fi / 2000 - y); }
    function desenho(S, s, fi) { var l = [], x; for (x = cob + PRIM_DIST; x < S - cob; x += Math.max(0.05, s / 100)) l.push(Math.min(x, S - cob - fi / 2000)); return l; }   /* as bolinhas do corte */
    var BF = R.base.ferro || {}, u, v, minA = tq && o.A <= o.B;
    if (tq) { u = bq.u; v = [-u[1], u[0]]; }
    [["cima", "S", 1], ["baixo", "L", -1]].forEach(function (k) {
      var a = BF[k[0]]; if (!a) return; var fi = a.fi, y = k[2] > 0 ? hb - cob - fi / 2000 : cob + fi / 2000, hk = gancho(y, fi, k[2] > 0), s = a.s / 100, P, Q, SP, SQ, y2;
      if (tq) {   /* nos dois sentidos: por fora as barras paralelas ao menor vão (a linha do corte); por dentro as outras (as bolinhas) */
        P = minA ? u : v; Q = minA ? v : u; SP = minA ? g.A : g.B; SQ = minA ? g.B : g.A; y2 = y - k[2] * fi / 1000;
        malha(P, Q, SP, SQ, fi, y, hk, iguais(cob + fi / 2000, SQ - cob - fi / 2000, s), k[1]);
        malha(Q, P, SQ, SP, fi, y2, gancho(y2, fi, k[2] > 0), desenho(SP, a.s, fi), k[1]);
        return;
      }
      var C = FB.L, B = R.base.est.B, Z = [FB.Z[0] * bq.fora, FB.Z[1] * bq.fora], d = a.dist;   /* Z: do pé para o lado da terra, o x do corte */
      malha(Z, FB.X, B, C, fi, y, hk, iguais(cob + fi / 2000, C - cob - fi / 2000, s), k[1]);
      if (!d) return; y2 = y - k[2] * (fi + d.fi) / 2000;
      grupos(desenho(B, d.s, d.fi)).forEach(function (q) {
        function no(lx, c) { var p = mais(mais(FB.o, FB.X, lx), Z, c); return [p[0], y2, p[1]]; }
        base.push(barra(FB, d.fi, k[1], [no(cob + d.fi / 2000 - C / 2, q.x - B / 2), no(C / 2 - cob - d.fi / 2000, q.x - B / 2)], q.n, [Z[0] * q.p, 0, Z[1] * q.p]));
      });
    });
    out.base = A.juntar(base); return out;
  }
  var X = { armadura: armadura, _pecas: { corte: pecaCorte, elevacao: pecaElev, pe: pecaPe }, corte: corte, elevacao: elevacao, planta: planta, modos: modos, mapa: mapa, ferros: ferros, detalhe: function (R, op) { return pronto(R) ? svg(pecaPe(R), op) : ""; }, conferencia: conferencia, notas: notas, prancha: prancha, pronto: pronto };
  global.AlvArrimoDes = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
