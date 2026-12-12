/* =====================================================================
 * infpontepranchas.js — PRANCHAS DA PONTE / PONTILHÃO (INF-14 parte 1, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho da contenção (js/infcontpranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha. Texto nenhum nasce sobre outro.
 *   InfPontePranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { ponte: elemento de InfPonte.resolver (com .op e ._g) }
 *   FOLHAS (A1 paisagem): 1 PLANTA E ELEVAÇÃO LONGITUDINAL (apoios, vãos, greide, terreno, N.A./via inferior); 2 SEÇÃO TRANSVERSAL (tabuleiro, longarinas, barreiras, passeios, travessa e pilares) e aparelho de apoio;
 *   3 ESFORÇOS, envoltórias e quantitativos. O quadro de vãos e apoios fica na folha 1.
 * ⚠ Dimensões são pré-dimensionamento ilustrativo do projetista; esforços saem "NÃO VERIFICADO CONTRA A NORMA"; códigos SINAPI/SICRO e aço: PENDENTE.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "PENDENTE"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  function maiu(s) { return txt(s).toUpperCase().replace(/[ÁÀÂÃ]/g, "A").replace(/[ÉÊ]/g, "E").replace(/Í/g, "I").replace(/[ÓÔÕ]/g, "O").replace(/Ú/g, "U").replace(/Ç/g, "C"); }
  var VERMELHO = "#c00000", SER = [20, 25, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000, 1500, 2000, 2500, 5000];
  function escala(W, H, bw, bh) { var i; for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= bw && H * 1000 / SER[i] <= bh) return SER[i]; return SER[SER.length - 1]; }

  /* ---------------- gráfico simples (linhas) no desenho ---------------- */
  /* series: [{ pts:[[x,y],…], est:"MET-PRINCIPAL", tr:bool }]; escala própria em x (0..L) e y (min(0,·)..max) */
  function grafico(D, T, x, y, w, h, series, titulo, rotY, L) {
    var ys = [], i, mx, mn; series.forEach(function (s) { s.pts.forEach(function (q) { ys.push(q[1]); }); });
    mx = Math.max.apply(null, ys.concat([0])); mn = Math.min.apply(null, ys.concat([0])); if (mx - mn < 1e-9) mx = mn + 1;
    var ml = 24, mt = 10, mb = 12, bx = x + ml, by = y + mt, bw = w - ml - 6, bh = h - mt - mb;
    function X(v) { return bx + v / (L || 1) * bw; } function Y(v) { return by + bh - (v - mn) / (mx - mn) * bh; }
    D.ret(x, y, w, h, "MET-TABELA"); D.texto(x + 2, y + 5, titulo, T.nota * 0.8, { peso: 0.2 });
    D.linha(bx, Y(0), bx + bw, Y(0), "MET-FINA"); D.linha(bx, by, bx, by + bh, "MET-FINA");
    series.forEach(function (s) { D.poli(s.pts.map(function (q) { return [X(q[0]), Y(q[1])]; }), s.est || "MET-PRINCIPAL", false, s.tr ? ' stroke-dasharray="2 1"' : ""); });
    D.texto(x + 1, Y(mx) + 2, fm(mx, 0), T.nota * 1.0, {}); D.texto(x + 1, Y(0) + 2, "0", T.nota * 1.0, {}); if (mn < 0) D.texto(x + 1, Y(mn) + 1, fm(mn, 0), T.nota * 1.0, {});
    D.texto(bx, y + h - 3, "0", T.nota * 1.0, {}); D.texto(bx + bw - 12, y + h - 3, fm(L, 2) + " M", T.nota * 1.0, {}); D.texto(bx + bw / 2 - 12, y + h - 3, rotY, T.nota * 1.0, {});
  }
  function tabelaVaosApoios(c, x, y) {
    var D = c.D, T = c.E.T, el = c.el;
    D.tabela(x, y, [{ t: "VAO", w: 17 }, { t: "DE - ATE", w: 62 }, { t: "L EIXO (M)", w: 31 }, { t: "Lt (M)", w: 25 }, { t: "VIGA (M)", w: 28 }, { t: "FACE INF. MIN (M)", w: 42 }], el.vaos.map(function (v) { return [String(v.n), v.estaca0 + " - " + v.estaca1, fm(v.L, 2), fm(v.Lt, 2), fm(v.Lv, 2), fm(v.yFundoMin, 2)]; }), { fs: T.nota * 1.1, fsc: T.nota * 1.1, hl: 7 });
    var x2 = x + 205 + 14;
    D.tabela(x2, y, [{ t: "APOIO", w: 20 }, { t: "TIPO", w: 31 }, { t: "ESTACA", w: 36 }, { t: "GREIDE (M)", w: 31 }, { t: "TOPO TRAV. (M)", w: 37 }, { t: "BASE (M)", w: 28 }, { t: "APARELHOS", w: 31 }], el.apoios.map(function (a) { return [String(a.k), a.tipo === "encontro" ? "ENCONTRO" : "PILAR", a.estaca, fm(a.yGreide, 3), fm(a.capTopo, 3), a.base == null ? "PENDENTE" : fm(a.base, 2), String(a.aparelhos)]; }), { fs: T.nota * 1.1, fsc: T.nota * 1.1, hl: 7 });
    return 9 + Math.max(el.vaos.length, el.apoios.length) * 7 + 6;
  }

  /* ---------------- PLANTA + ELEVAÇÃO + QUADRO DE VÃOS E APOIOS ---------------- */
  function folhaGeral(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.el, g = el._g, ds = c.ds, P = g.P, G = g.G, o = el.op;
    D.texto(area.x + 4, area.y + 8, "PLANTA E ELEVACAO LONGITUDINAL - " + maiu(el.nome), T.titulo, { peso: 0.3 });
    var area4 = [area.x + 2, area.y + 12, area.x + area.w - 2, area.y + area.h - 2];
    /* ---- planta: gira para o trecho ficar horizontal (corda do primeiro ao último ponto) ---- */
    var pl = ds.planta, pe = pl.eixo, a0 = pe[0], a1 = pe[pe.length - 1], ang = Math.atan2(a1[1] - a0[1], a1[0] - a0[0]), cs = Math.cos(-ang), sn = Math.sin(-ang);
    function rot(q) { var x = q[0] - a0[0], z = q[1] - a0[1]; return [x * cs - z * sn, x * sn + z * cs]; }
    var all = []; pl.esq.concat(pl.dir).forEach(function (q) { all.push(rot(q)); });
    pl.encontros.forEach(function (e) { [e.parede, e.alaE, e.alaD, e.transicao].forEach(function (pp) { pp.forEach(function (q) { all.push(rot(q)); }); }); });
    var xmin = Math.min.apply(null, all.map(function (q) { return q[0]; })), xmax = Math.max.apply(null, all.map(function (q) { return q[0]; })), ymin = Math.min.apply(null, all.map(function (q) { return q[1]; })), ymax = Math.max.apply(null, all.map(function (q) { return q[1]; }));
    var W = xmax - xmin, H = Math.max(ymax - ymin, G.B), bx = area.x + 10, bw = area.w - 20, by = area.y + 16;
    var esc0 = escala(W + 6, H + 3, bw - 16, area.h * 0.30 - 30), k = 1000 / esc0, hPl = H * k + 34, ox = bx + (bw - W * k) / 2, oy = by + 14 + (H * k) / 2 - ((ymin + ymax) / 2) * k;
    function Pp(q) { var r = rot(q); return [ox + (r[0] - xmin) * k, oy + r[1] * k]; }
    D.ret(bx, by, bw, hPl, "MET-TABELA");
    function poliP(pts, est, fech, ex) { D.poli(pts.map(Pp), est, fech, ex); }
    if (pl.esq.length > 1) { poliP(pl.esq, "MET-PRINCIPAL", false); poliP(pl.dir, "MET-PRINCIPAL", false); } poliP(pl.pistaE, "MET-FINA", false); poliP(pl.pistaD, "MET-FINA", false); if (o.tipo !== "laje") pl.longs.forEach(function (L1) { poliP(L1, "MET-OCULTA", false); }); poliP(pl.eixo, "MET-EIXO", false);
    pl.encontros.forEach(function (e) { poliP(e.parede, "MET-PRINCIPAL", true); poliP(e.alaE, "MET-FINA", true); poliP(e.alaD, "MET-FINA", true); poliP(e.transicao, "MET-OCULTA", true); });
    pl.apoios.forEach(function (a) { poliP(a.poly, "MET-PRINCIPAL", true); });
    pl.pilares.forEach(function (p) { var cc = Pp([p.x, p.z]); if (p.forma === "circular") D.circ(cc[0], cc[1], p.r * k, "MET-PRINCIPAL"); else D.ret(cc[0] - p.r * k, cc[1] - p.r * k, 2 * p.r * k, 2 * p.r * k, "MET-PRINCIPAL"); });
    g.apoios.forEach(function (a) { var q = g.T.ponto(a.s, 0, 0), pt = Pp([q[0], q[2]]); D.textoLivre([pt[0], by + 9], (a.tipo === "encontro" ? "E" : "P") + a.k + " " + a.estaca, T.nota * 0.8, area4, { passo: 0.5, al: "C" }); });
    D.texto(bx + 4, by + hPl - 3, "PLANTA - ESCALA 1:" + esc0 + " - COTAS EM METROS - EIXO TRACO-PONTO - LONGARINAS E LAJE DE TRANSICAO EM TRACO OCULTO - BARREIRAS ENTRE A BORDA E A PISTA", T.nota * 1.0, {});
    /* ---- elevação ---- */
    var el0 = ds.elev, ys = [];
    el0.greide.forEach(function (q) { ys.push(q[1]); }); el0.terreno.forEach(function (q) { ys.push(q[1]); }); g.apoios.forEach(function (a) { ys.push(a.capTopo - P.pilar.hT); if (a.base != null) ys.push(a.base); }); if (el0.aguaCota != null) ys.push(el0.aguaCota);
    var yb0 = Math.min.apply(null, ys) - 0.6, yb1 = Math.max.apply(null, ys) + 1.2, s0 = el0.s0, s1 = el0.s1, Wd = s1 - s0, Hd = yb1 - yb0;
    var ey0 = by + hPl + 8, e0 = escala(Wd, Hd, bw - 16, area.h * 0.40 - 40), ke = 1000 / e0, eh = Hd * ke + 40, eox = bx + (bw - Wd * ke) / 2, eoy = ey0 + 6 + Hd * ke;
    function E(s, y) { return [eox + (s - s0) * ke, eoy - (y - yb0) * ke]; }
    D.ret(bx, ey0, bw, eh, "MET-TABELA");
    if (el0.terreno.length > 1) D.poli(el0.terreno.map(function (q) { return E(q[0], q[1]); }), "MET-CONTEXTO", false);
    if (el0.aguaCota != null) { var wa = E(s0, el0.aguaCota), wb = E(s1, el0.aguaCota); D.linha(wa[0], wa[1], wb[0], wb[1], "MET-FINA", ' stroke-dasharray="3 1.5"'); D.textoLivre([wa[0] + 4, wa[1] - 2], (g.gab.tipo === "agua" ? "N.A. DE PROJETO " : "GREIDE DA VIA INFERIOR ") + fm(el0.aguaCota, 2), T.nota * 0.8, area4, { passo: 0.5 }); }
    D.poli(el0.greide.map(function (q) { return E(q[0], q[1]); }), "MET-EIXO", false);
    el0.fundo.forEach(function (v) { var pts = [E(v.topo[0][0], v.topo[0][1]), E(v.topo[1][0], v.topo[1][1]), E(v.pts[1][0], v.pts[1][1]), E(v.pts[0][0], v.pts[0][1])]; D.poli(pts, "MET-PRINCIPAL", true); });
    el0.apoios.forEach(function (a) {
      var tp = a.capTopo, hT = a.hT, bT = a.bT;
      if (a.tipo === "pilar") {
        var r0 = E(a.s - bT / 2, tp), r1 = E(a.s + bT / 2, tp - hT); D.ret(r0[0], r0[1], r1[0] - r0[0], r1[1] - r0[1], "MET-PRINCIPAL");
        if (a.base != null) { var p0 = E(a.s - P.pilar.D / 2, tp - hT), p1 = E(a.s + P.pilar.D / 2, a.base); D.ret(p0[0], p0[1], p1[0] - p0[0], p1[1] - p0[1], "MET-PRINCIPAL"); }
      } else if (a.base != null) { var u0 = E(a.s - bT / 2, a.yGreide - G.ePav), u1 = E(a.s + bT / 2, a.base); D.ret(u0[0], u0[1], u1[0] - u0[0], u1[1] - u0[1], "MET-PRINCIPAL"); }
      var tb = E(a.s, yb0 + 0.25); D.textoLivre([tb[0], tb[1]], (a.tipo === "encontro" ? "E" : "P") + a.k, T.nota * 0.85, area4, { passo: 0.5, al: "C" });
    });
    var topoY = Math.max.apply(null, el0.greide.map(function (q) { return q[1]; }));
    g.vaos.forEach(function (v) { var pa = E(v.sApoio0, topoY), pb = E(v.sApoio1, topoY); D.cota(pa[0], pa[1] - 2, pb[0], pb[1] - 2, 10, fm(v.L * 100, 0)); });
    var ty = ey0 + eh - 14;
    D.texto(bx + 4, ty, "ELEVACAO LONGITUDINAL - ESCALA 1:" + e0 + " - COTAS DE VAO EM CM (EIXO A EIXO) - NIVEIS EM METROS - CINZA = TERRENO", T.nota * 0.85, {});
    D.texto(bx + 4, ty + 5, "FACE INFERIOR DA SUPERESTRUTURA: " + g.vaos.map(function (v) { return "V" + v.n + " " + fm(v.yFundoMin, 2); }).join(" - ") + " M", T.nota * 0.8, {});
    var gbx = g.gab; if (gbx && gbx.tipo !== "nenhum") D.texto(bx + 4, ty + 10, "GABARITO SOB A PONTE: " + maiu(gbx.status) + (gbx.folga != null ? " - FOLGA MINIMA ENCONTRADA " + fm(gbx.folga, 2) + " M" : ""), T.nota, gbx.status === "NAO atende" || /pendente/.test(gbx.status) ? { cor: VERMELHO } : {});
    /* ---- quadro de vãos e apoios ---- */
    var yq = ey0 + eh + 8; D.texto(bx + 4, yq + 4, "QUADRO DE VAOS E APOIOS", T.nota, { peso: 0.2 }); tabelaVaosApoios(c, bx + 4, yq + 8);
    return { escala: "1:" + esc0 + " / 1:" + e0 };
  }

  /* ---------------- SEÇÃO TRANSVERSAL ---------------- */
  function folhaSecao(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.el, g = el._g, ds = c.ds, o = el.op, P = g.P, G = g.G, sv = ds.secVao;
    D.texto(area.x + 4, area.y + 8, "SECAO TRANSVERSAL NO VAO E NO APOIO - " + maiu(el.nome), T.titulo, { peso: 0.3 });
    var area4 = [area.x + 2, area.y + 12, area.x + area.w - 2, area.y + area.h - 2], hV = o.tipo === "laje" ? 0 : P.viga.h;
    var topoH = P.secao.barreiraAlt + 0.3, hFundo = sv.hLajeTopo(0) - sv.hL - hV, Wd = G.B + 1.6, Hd = topoH + (-hFundo) + 0.5, bx = area.x + 8, bw = area.w - 16, by = area.y + 16;
    var e0 = escala(Wd, Hd, bw - 20, area.h * 0.34 - 36), k = 1000 / e0, hT = Hd * k + 36, ox = bx + bw / 2, oy = by + 12 + (P.secao.barreiraAlt + 0.2) * k + 6;
    function Q(off, h) { return [ox + off * k, oy - h * k]; }
    D.ret(bx, by, bw, hT, "MET-TABELA");
    D.poli(sv.laje.map(function (q) { return Q(q[0], q[1]); }), "MET-PRINCIPAL", true);
    D.poli(sv.pav.map(function (q) { return Q(q[0], q[1]); }), "MET-FINA", true);
    sv.vigas.forEach(function (pv) { D.poli(pv.map(function (q) { return Q(q[0], q[1]); }), "MET-PRINCIPAL", true); });
    if (sv.barreira) {
      var pE = P.secao.passeioEsq, pD = P.secao.passeioDir;
      D.poli(sv.barreira.map(function (q) { return Q(sv.xL + pE + q[0], sv.hPav(sv.xL + pE + sv.wb / 2) + q[1]); }), "MET-PRINCIPAL", true);
      D.poli(sv.barreira.map(function (q) { return Q(sv.xR - pD - q[0], sv.hPav(sv.xR - pD - sv.wb / 2) + q[1]); }), "MET-PRINCIPAL", true);
    }
    sv.passeios.forEach(function (pq) { var h0 = sv.hLajeTopo((pq[0] + pq[1]) / 2), hp = P.secao.hPasseio; D.poli([Q(pq[0], h0), Q(pq[1], h0), Q(pq[1], sv.hPav(pq[1]) + hp), Q(pq[0], sv.hPav(pq[0]) + hp)], "MET-PRINCIPAL", true); });
    var yTop = Math.max(P.secao.barreiraAlt, 0.3) + 0.15, a = Q(sv.xL, yTop), b = Q(sv.xR, yTop);
    D.cota(a[0], a[1], b[0], b[1], 8, fm(G.B * 100, 0) + " (LARGURA TOTAL)");
    var yb = function (x) { return sv.hLajeTopo(x) - sv.hL - hV; };
    if (sv.xs.length > 1) { var i; for (i = 0; i + 1 < sv.xs.length; i++) { var p = Q(sv.xs[i], yb(sv.xs[i])), p2 = Q(sv.xs[i + 1], yb(sv.xs[i + 1])); D.cota(p[0], p[1], p2[0], p2[1], -9, fm(G.esp * 100, 0)); } }
    var pb = Q(sv.xR, sv.hLajeTopo(sv.xR)), pb2 = Q(sv.xR, yb(sv.xR)); D.cota(pb[0], pb[1], pb2[0], pb2[1], -10, fm((sv.hL + hV) * 100, 0) + " (H TOTAL)");
    D.texto(bx + 4, by + hT - 3, "SECAO CORRENTE NO VAO - ESCALA 1:" + e0 + " - MEDIDAS EM CM - " + (o.tipo === "laje" ? "LAJE MACICA h = " + fm(sv.hL * 100, 0) : "LONGARINAS h = " + fm(P.viga.h * 100, 0) + " - LAJE e = " + fm(sv.hL * 100, 0)) + " - DECLIVIDADE " + fm(P.secao.decl, 1) + " %", T.nota * 0.85, {});
    /* ---- apoio: travessa + pilares (elevação frontal) e a tabela do aparelho ---- */
    var by2 = by + hT + 8, bh2 = area.y + area.h - 8 - by2, bw2 = Math.round(bw * 0.62), ap = g.apoios.filter(function (x) { return x.tipo === "pilar"; })[0];
    D.ret(bx, by2, bw2, bh2, "MET-TABELA");
    if (ap) {
      var Bt = ap.travessa.B, bTr = P.pilar.bT, hTr = P.pilar.hT, hp = ap.hPilar != null ? ap.hPilar : 3, yc = ap.capTopo - ap.yGreide;
      var W2 = Math.max(Bt, G.B) + 1.2, H2 = topoH + 0.2 + (-yc) + hTr + hp + 0.3, e2 = escala(W2, H2, bw2 - 20, bh2 - 34), k2 = 1000 / e2, ox2 = bx + bw2 / 2, oy2 = by2 + 12 + (topoH + 0.2) * k2;
      var Q2 = function (off, h) { return [ox2 + off * k2, oy2 - h * k2]; };
      var r0 = Q2(-Bt / 2, yc), r1 = Q2(Bt / 2, yc - hTr); D.ret(r0[0], r0[1], r1[0] - r0[0], r1[1] - r0[1], "MET-PRINCIPAL");
      D.poli(sv.laje.map(function (q) { return Q2(q[0], q[1]); }), "MET-FINA", true);
      sv.vigas.forEach(function (pv) { D.poli(pv.map(function (q) { return Q2(q[0], q[1]); }), "MET-FINA", true); });
      var np = P.pilar.nPil, w = (o.tipo === "laje" ? G.B : (sv.xs[sv.xs.length - 1] - sv.xs[0])) / 2, ii;
      for (ii = 0; ii < np; ii++) { var oo = np === 1 ? 0 : -w + 2 * w * ii / (np - 1), q0 = Q2(oo - P.pilar.D / 2, yc - hTr), q1 = Q2(oo + P.pilar.D / 2, yc - hTr - hp); D.ret(q0[0], q0[1], q1[0] - q0[0], q1[1] - q0[1], "MET-PRINCIPAL"); }
      var ca = Q2(-Bt / 2, yc), cb = Q2(Bt / 2, yc); D.cota(ca[0], ca[1], cb[0], cb[1], 8, fm(Bt * 100, 0) + " (TRAVESSA)");
      D.texto(bx + 4, by2 + bh2 - 3, "APOIO INTERMEDIARIO (P" + ap.k + ") - ESCALA 1:" + e2 + " - " + np + " PILAR(ES) " + (P.pilar.forma === "circular" ? "CIRCULAR(ES) D = " : "QUADRADO(S) L = ") + fm(P.pilar.D * 100, 0) + " CM - TRAVESSA " + fm(bTr * 100, 0) + " X " + fm(hTr * 100, 0), T.nota * 0.85, {});
    } else D.textoLivre([bx + 10, by2 + 20], "SEM PILAR INTERMEDIARIO (PONTE DE UM VAO): OS APOIOS SAO OS ENCONTROS", T.nota, area4, { passo: 0.5 });
    var ap1 = el.aparelho, xt = bx + bw2 + 10;
    D.texto(xt, by2 + 6, "APARELHO DE APOIO (NEOPRENE)", T.nota, { peso: 0.2 });
    D.tabela(xt, by2 + 10, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 56 }], [["DIMENSOES a x b (CM)", fm(ap1.a * 100, 0) + " x " + fm(ap1.b * 100, 0)], ["ESPESSURA t (MM)", fm(ap1.t * 1000, 0)], ["AFASTAMENTO DO EIXO DO APOIO (M)", fm(P.apoio.afast, 2)], ["QUANTIDADE TOTAL", fm(g.apoios.reduce(function (t, x) { return t + x.aparelhos; }, 0), 0)], ["VERIFICACAO DO APARELHO", "PENDENTE (PARTE 2)"]], { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 });
    D.texto(xt, by2 + 48, "A TENSAO MEDIA E INFORMATIVA: SEM LIMITE CONFERIDO (FONTE FORA DA BIBLIOTECA).", T.nota * 0.75, { cor: VERMELHO });
    return { escala: "1:" + e0 };
  }

  /* ---------------- ESFORÇOS, GRÁFICOS E QUANTITATIVOS ---------------- */
  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.el, g = el._g, q = el.quantitativos, cg = el.carga, y = area.y + 10, x0 = area.x + 4;
    D.texto(x0, y, "ESFORCOS NA LONGARINA, ENVOLTORIAS E QUANTITATIVOS - " + maiu(el.nome), T.titulo, { peso: 0.3 }); y += 8;
    D.texto(x0, y, "MAXIMO ENTRE AS LONGARINAS (LONG. = MAIOR MSd) - NAO VERIFICADO CONTRA A NORMA (NBR 7188/7187 FORA)", T.nota, { peso: 0.2, cor: VERMELHO }); y += 4;
    D.tabela(x0, y, [{ t: "VAO", w: 18 }, { t: "Lt", w: 24 }, { t: "CIV", w: 24 }, { t: "LONG.", w: 21 }, { t: "Mg", w: 30 }, { t: "Mqk", w: 30 }, { t: "MSd ELU", w: 33 }, { t: "VSd ELU", w: 33 }, { t: "Rg", w: 27 }, { t: "Rqk", w: 27 }], cg.vaos.map(function (v) { return [String(v.n), fm(v.Lt, 2), fm(v.civ, 3), String(v.longarinaCritica), fm(v.MgMax, 0), fm(v.MqkMax, 0), fm(v.MsdMax, 0), fm(v.VsdMax, 0), fm(v.Rg, 0), fm(v.Rqk, 0)]; }), { fs: T.nota * 1.1, fsc: T.nota * 1.1, hl: 7 });
    var yE = y + 9 + cg.vaos.length * 7 + 3;
    D.texto(x0, yE, "MOMENTOS EM kN.M, FORCAS EM kN. ELU NORMAL (NBR 8681:2025) - SEM FRENAGEM, VENTO, TEMPERATURA OU EMPUXO (PARTE 2)", T.nota * 0.85, {}); yE += 8;
    /* QUANTITATIVOS à direita */
    var xq = x0 + 285, lin = arr(q.pecas).map(function (p) { return [maiu(p.item).slice(0, 70), maiu(p.unidade), p.quantidade == null ? "PENDENTE" : fm(p.quantidade, 2), "PENDENTE"]; });
    D.texto(xq, y - 4, "QUANTITATIVOS (AREA DA SECAO x COMPRIMENTO)", T.nota, { peso: 0.2 });
    D.tabela(xq, y, [{ t: "QUANTITATIVO", w: 168 }, { t: "UN.", w: 14 }, { t: "QUANT.", w: 32 }, { t: "SINAPI/SICRO", w: 34 }], lin, { fs: T.nota * 1.05, fsc: T.nota * 1.05, hl: 6.6 });
    var yQ = y + 9 + lin.length * 6.6 + 6;
    /* gráficos da envoltória do vão de maior MSd */
    var iv = 0, ms = -1; cg.vaos.forEach(function (v, i) { if (v.MsdMax > ms) { ms = v.MsdMax; iv = i; } });
    var ci = g.cargaInterna[iv], env = ci.envs[ci.melhor], Lt = Math.max(0.5, ci.vao.Lt), yG = Math.max(yE, yQ) + 4, hG = Math.min(190, area.y + area.h - yG - 12);
    if (hG >= 40) {
      D.texto(x0, yG, "ENVOLTORIAS DO VAO " + ci.vao.n + " (MAIOR MSd), LONGARINA " + (ci.melhor + 1) + " - Lt = " + fm(Lt, 2) + " M", T.nota, { peso: 0.2 });
      grafico(D, T, x0, yG + 3, 300, hG, [{ pts: env.x.map(function (x, i) { return [x, env.MsdELU[i]]; }), est: "MET-PRINCIPAL" }, { pts: env.x.map(function (x, i) { return [x, env.Mg[i]]; }), est: "MET-SECUNDARIO", tr: true }, { pts: env.x.map(function (x, i) { return [x, env.MqpELS[i]]; }), est: "MET-FINA", tr: true }], "MOMENTO: ELU (CHEIO), Mg (TRACEJADO), ELS Q.PERM. (FINO) - kN.M", "x (M)", Lt);
      grafico(D, T, x0 + 315, yG + 3, 300, hG, [{ pts: env.x.map(function (x, i) { return [x, env.VsdELU[i]]; }), est: "MET-PRINCIPAL" }, { pts: env.x.map(function (x, i) { return [x, env.VsdNeg[i]]; }), est: "MET-SECUNDARIO" }], "CORTANTE ELU: MAXIMO E MINIMO - kN", "x (M)", Lt);
    }
    return { escala: "-" };
  }

  /* =====================================================================================================================================================================
   * CONJUNTO "armacao" (parte 2, INF-14A): padrão TQS (v2.0 do Padrão RA) — barras desdobradas fora da peça com "q N# Ø bit C=comp", estribos "q N# Ø bit C/esp C=comp",
   * tabela de aço por posição e resumo por bitola com "PESO TOTAL 50A = … KG" (aço LÍQUIDO; a perda vem à parte). Carimbo RA intocado.
   * ⚠ As barras da longarina são desenhadas sobre a elevação esquemática (a camada 2 em diante vai só até onde o diagrama decalado pede, 18.3.2.3.1); a forma do estribo do perfil I é
   *   simplificada (alma + bulbo) e vem declarada na nota da prancha.
   * ===================================================================================================================================================================== */
  function PDT() { return dep("PadraoDet", "./padraodet.js"); }
  function notaBarra(p, pad, qtdUnit) { return PDT().fmtBarra(pad, { q: qtdUnit, pos: txt(p.id).replace(/^N/, ""), bit: p.phi, comp: Math.round(p.comprimentoCm) }); }
  function notaEstr(p, pad, qtdUnit) { return PDT().fmtEstribo(pad, { q: qtdUnit, pos: txt(p.id).replace(/^N/, ""), bit: p.phi, esp: p.s != null ? p.s : "", comp: Math.round(p.comprimentoCm) }); }
  function acoCod(a) { return /60/.test(a) ? "60B" : "50A"; }
  function tabelaDeAco(D, T, x, y, posicoes, titulo, hl) {
    var Dt = dep("ConcDetalhe", "./concdetalhe.js"), tb = Dt.tabelaAco(posicoes), lin = posicoes.map(function (p) { return [acoCod(p.aco), txt(p.id).replace(/^N/, ""), fm(p.phi, 1).replace(",", "."), String(p.qtd), String(Math.round(p.comprimentoCm)), String(Math.round(p.qtd * p.comprimentoCm))]; });
    D.texto(x, y, titulo, T.nota, { peso: 0.2 });
    D.tabela(x, y + 3, [{ t: "ACO", w: 14 }, { t: "POS", w: 12 }, { t: "BIT (MM)", w: 18 }, { t: "QUANT", w: 18 }, { t: "C UNIT (CM)", w: 26 }, { t: "C TOTAL (CM)", w: 28 }], lin, { fs: T.nota * 1.0, fsc: T.nota * 1.0, hl: hl || 5.4 });
    return { tb: tb, altura: 9 + lin.length * (hl || 5.4) + 4 };
  }
  function resumoAco(D, T, x, y, tb) {
    D.texto(x, y, "RESUMO POR BITOLA (ACO LIQUIDO, SEM PERDA)", T.nota, { peso: 0.2 });
    var res = tb.resumo.map(function (r) { return [acoCod(r.aco), fm(r.phi, 1).replace(",", "."), fm(r.comprimentoM, 1), String(Math.round(r.kg))]; });
    D.tabela(x, y + 3, [{ t: "ACO", w: 16 }, { t: "BIT (MM)", w: 20 }, { t: "COMPR (M)", w: 28 }, { t: "PESO (KG)", w: 26 }], res, { fs: T.nota * 1.0, fsc: T.nota * 1.0, hl: 5.4 });
    var yy = y + 9 + res.length * 5.4 + 3;
    Object.keys(tb.porAco).forEach(function (k, i) { D.texto(x, yy + i * 4.5, "PESO TOTAL " + acoCod(k) + " = " + Math.round(tb.porAco[k]) + " KG", T.nota * 1.1, { peso: 0.2 }); });
    D.texto(x, yy + Object.keys(tb.porAco).length * 4.5 + 1, "COM " + Math.round(tb.perda * 100) + " % DE PERDA = " + Math.round(tb.totalKgComPerda) + " KG (PERDA EDITAVEL, NAO ENTRA NA TABELA)", T.nota * 0.9, {});
    return yy + Object.keys(tb.porAco).length * 4.5 + 6;
  }

  function folhaArmLong(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.el, g = el._g, A = el.armadura, pad = PDT().padraoRA(), G = g.G, P = g.P;
    D.texto(area.x + 4, area.y + 8, "ARMACAO DAS LONGARINAS - " + maiu(el.nome), T.titulo, { peso: 0.3 });
    var area4 = [area.x + 2, area.y + 12, area.x + area.w - 2, area.y + area.h - 2];
    if (!A || !A.longarinas || !A.longarinas.length) { D.textoLivre([area.x + 10, area.y + 24], el.op.tipo === "vigas" ? "SEM ARMADURA DE LONGARINA: A VERIFICACAO NAO FECHOU (VEJA A LISTA DE PENDENCIAS)" : "ESTE TIPO DE PONTE NAO TEM LONGARINA DE CONCRETO ARMADO DETALHADA AQUI", T.nota, area4, { passo: 0.5, cor: VERMELHO }); return { escala: "-" }; }
    var iv = 0, mx = -1; A.verificacao.vaos.forEach(function (v, i) { if (v.flexao && v.flexao.Md > mx) { mx = v.flexao.Md; iv = i; } }); var rl = A.longarinas[Math.min(iv, A.longarinas.length - 1)], gl = rl.geo;
    var posV = A.posicoes.filter(function (p) { return p.geo && p.geo.v === gl.v && /Longarina/.test(p.elemento); }), nL = gl.n;
    var bx = area.x + 8, bw = area.w - 16, by = area.y + 16, hTot = gl.hV + gl.hL, Lv = gl.Lv;
    var e0 = escala(Lv + 1.5, hTot + 1, bw - 24, 150), k = 1000 / e0, x0 = bx + 12 + (bw - 24 - Lv * k) / 2, yBase = by + 14 + hTot * k;
    function X(s) { return x0 + (s + gl.ex) * k; }   /* s = distância ao eixo do 1º aparelho (m); a viga começa em −ex */
    D.texto(bx + 2, by + 6, "ELEVACAO DA LONGARINA - VAO " + gl.v + " (CRITICO) - ESCALA 1:" + e0 + " - " + nL + " LONGARINAS IGUAIS - MEDIDAS EM CM", T.nota, { peso: 0.2 });
    D.ret(X(-gl.ex), yBase - hTot * k, Lv * k, hTot * k, "MET-PRINCIPAL");
    D.linha(X(-gl.ex), yBase - gl.hL * k, X(Lv - gl.ex), yBase - gl.hL * k, "MET-FINA", ' stroke-dasharray="2 1"');   /* topo da longarina = fundo da laje */
    [0, gl.Lt].forEach(function (s) { D.linha(X(s), yBase, X(s), yBase + 4, "MET-EIXO"); D.texto(X(s) - 6, yBase + 8, "EIXO DO APARELHO", T.nota * 0.8, {}); });
    var yb = yBase - 3.5, pBar = posV.filter(function (p) { return p.geo.kind === "long"; });
    pBar.forEach(function (p, i) {
      var yk = yb - p.geo.camada * 4.2, a = X(p.geo.ini), b = X(p.geo.fim); D.linha(a, yk, b, yk, "MET-PRINCIPAL");
      D.textoLivre([(a + b) / 2, yk - 1.2 - i * 0.2], notaBarra(p, pad, p.geo.nBars) + (nL > 1 ? " (X" + nL + " LONG.)" : ""), T.nota, area4, { passo: 0.5, al: "C" });
    });
    var pe = posV.filter(function (p) { return p.geo.kind === "porta"; })[0]; if (pe) { var ys = yBase - (hTot - 0.04) * k; D.linha(X(-gl.ex + 0.03), ys, X(gl.Lt + gl.ex - 0.03), ys, "MET-FINA"); D.textoLivre([X(gl.Lt / 2), ys - 1.2], notaBarra(pe, pad, 2) + " (PORTA-ESTRIBO)", T.nota * 0.9, area4, { passo: 0.5, al: "C" }); }
    var pl = posV.filter(function (p) { return p.geo.kind === "pele"; })[0]; if (pl) { var yp = yBase - (hTot * 0.5) * k; D.linha(X(-gl.ex + 0.03), yp, X(gl.Lt + gl.ex - 0.03), yp, "MET-OCULTA"); D.textoLivre([X(gl.Lt * 0.25), yp - 1.2], notaBarra(pl, pad, pl.geo.nPorFace) + " (PELE, CADA FACE)", T.nota * 0.9, area4, { passo: 0.5, al: "C" }); }
    /* estribos por zona (ticks a cada espaçamento + cota da zona + rótulo) */
    var yE = yBase + 14;
    posV.filter(function (p) { return p.geo.kind === "estribo" && p.geo.parte === "alma"; }).forEach(function (p, i) {
      var z = p.geo, s; for (s = z.a0; s <= z.a1 + 1e-9; s += Math.max(z.s, Math.ceil(4 / (z.s * k)) * z.s)) D.linha(X(s), yBase - 0.08 * k, X(s), yBase - (hTot - 0.08) * k, "MET-FINA");
      D.cota(X(z.a0), yE, X(z.a1), yE, 8, fm((z.a1 - z.a0) * 100, 0)); D.textoLivre([(X(z.a0) + X(z.a1)) / 2, yE + 14 + (i % 2) * 5], notaEstr(p, pad, Math.round(p.qtd / nL)) + (p.obs && /fadiga/.test(p.obs) ? " (GOVERNA FADIGA)" : ""), T.nota, area4, { passo: 0.5, al: "C" });
    });
    /* barras desdobradas (fora da peça) */
    var yD = yE + 32; D.texto(bx + 2, yD - 4, "BARRAS DESDOBRADAS (COMPRIMENTO NA MESMA ESCALA; EMENDAS POR TRASPASSE INCLUIDAS NO COMPRIMENTO)", T.nota, { peso: 0.2 });
    posV.filter(function (p) { return p.geo.kind === "long" || p.geo.kind === "porta" || p.geo.kind === "pele"; }).forEach(function (p, i) {
      var yy = yD + i * 8, w = p.comprimentoCm / 100 * k; D.linha(x0, yy, x0 + w, yy, "MET-PRINCIPAL");
      if (p.ganchos && p.ganchos.length) { D.linha(x0, yy, x0, yy - 3, "MET-PRINCIPAL"); D.linha(x0 + w, yy, x0 + w, yy - 3, "MET-PRINCIPAL"); }
      D.textoLivre([x0 + 2, yy - 2.4], notaBarra(p, pad, p.geo.kind === "long" ? p.geo.nBars : (p.geo.kind === "pele" ? p.geo.nPorFace * 2 : 2)), T.nota, area4, { passo: 0.5, al: "E" });
    });
    /* seção transversal (corte no meio do vão) à direita, 1:20 */
    var nbar = pBar.length, ySec = yD + (pBar.length + 3) * 8 + 14, k2 = 100, bs = P.viga.bs, xs0 = x0 + 40;
    D.texto(bx + 2, ySec - 24, "CORTE TRANSVERSAL NO MEIO DO VAO - ESCALA 1:10", T.nota, { peso: 0.2 });
    var poly = g.polyVigas[0], hMin = Math.min.apply(null, poly.map(function (q) { return q[1]; })), ox2 = xs0 + 40, oy2 = ySec + 6 + hTot * k2 / 100 * 0 + (P.viga.h) * k2 / 1;
    function Qs(off, h) { return [ox2 + (off - G.xs[0]) * k2, oy2 - (h - hMin) * k2]; }
    D.poli(poly.map(function (q) { return Qs(q[0], q[1]); }), "MET-PRINCIPAL", true);
    var lajeP = [Qs(G.xs[0] - 0.6, hMin + P.viga.h + gl.hL), Qs(G.xs[0] + 0.6, hMin + P.viga.h + gl.hL), Qs(G.xs[0] + 0.6, hMin + P.viga.h), Qs(G.xs[0] - 0.6, hMin + P.viga.h)]; D.poli(lajeP, "MET-FINA", true);
    var cobM = gl.cob / 100, wA = P.viga.tw / 2 - cobM;
    D.ret(Qs(G.xs[0] - wA, hMin + P.viga.h + gl.hL - cobM)[0], Qs(G.xs[0] - wA, hMin + P.viga.h + gl.hL - cobM)[1], 2 * wA * k2, (P.viga.h + gl.hL - 2 * cobM - 0.0) * k2, "MET-OCULTA");
    pBar.forEach(function (p) {
      var ph = p.phi / 1000, avail = P.viga.bi - 2 * (cobM + 0.01) - ph, nb = p.geo.nBars, sp = nb > 1 ? avail / (nb - 1) : 0, j, yv = hMin + cobM + 0.008 + ph / 2 + p.geo.camada * (ph + 0.032);
      for (j = 0; j < nb; j++) { var q = Qs(G.xs[0] - avail / 2 + j * sp, yv); D.circ(q[0], q[1], Math.max(0.8, ph / 2 * k2), "MET-PRINCIPAL"); }
    });
    D.textoLivre([ox2 + 30, oy2 - 20], "ESTRIBO DA ALMA (RETANGULO OCULTO) E ESTRIBO DO BULBO COMPLETAM A SECAO; FORMA SIMPLIFICADA - CONFERIR O DETALHE NO PERFIL I", T.nota * 0.9, area4, { passo: 0.5, cor: VERMELHO });
    /* tabela de aço do vão, à direita da elevação (ou abaixo) */
    var tx = bx + bw - 190; tabelaDeAco(D, T, Math.max(tx, ox2 + 80), ySec - 6, posV, "TABELA DE ACO - LONGARINAS DO VAO " + gl.v + " (TODAS AS " + nL + " LONGARINAS)", 5.2);
    D.texto(bx + 2, area.y + area.h - 8, "APOIO: ANCORAGEM " + (rl.apoio.ok ? "ATENDE" : "NAO CABE NO BALANCO DA VIGA (DISPONIVEL " + fm(rl.apoio.disp, 1) + " CM, NECESSARIO " + fm(rl.apoio.need, 1) + " CM): PENDENTE - PROJETISTA DEFINE LACO/GANCHO EM U") + " - ARMADURA MINIMA E CALCULO: NBR 6118 (VER MEMORIAL)", T.nota * 0.85, rl.apoio.ok ? {} : { cor: VERMELHO });
    return { escala: "1:" + e0 + " / 1:10" };
  }

  function folhaArmLaje(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.el, g = el._g, A = el.armadura, pad = PDT().padraoRA(), G = g.G, P = g.P;
    D.texto(area.x + 4, area.y + 8, "ARMACAO DA LAJE E DA MESOESTRUTURA, TABELA DE ACO - " + maiu(el.nome), T.titulo, { peso: 0.3 });
    var area4 = [area.x + 2, area.y + 12, area.x + area.w - 2, area.y + area.h - 2];
    if (!A || !A.posicoes.length) { D.textoLivre([area.x + 10, area.y + 24], "SEM ARMADURA CALCULADA (VERIFICACAO NAO FECHOU): VEJA A LISTA DE PENDENCIAS", T.nota, area4, { passo: 0.5, cor: VERMELHO }); return { escala: "-" }; }
    var bx = area.x + 8, bw = area.w - 16, by = area.y + 16, sv = c.ds.secVao, hV = el.op.tipo === "laje" ? 0 : P.viga.h;
    var e0 = escala(G.B + 1, hV + G.hL + 0.6, bw * 0.55, 90), k = 1000 / e0, ox = bx + 10 + (G.B / 2 + 0.5) * k, oy = by + 14 + (hV + G.hL + 0.3) * k;
    function Q(o, h) { return [ox + o * k, oy - h * k]; }
    D.texto(bx + 2, by + 6, "SECAO TRANSVERSAL DO TABULEIRO - ARMADURA DA LAJE - ESCALA 1:" + e0 + " - MEDIDAS EM CM", T.nota, { peso: 0.2 });
    D.poli(sv.laje.map(function (q) { return Q(q[0], q[1]); }), "MET-PRINCIPAL", true);
    sv.vigas.forEach(function (pv) { D.poli(pv.map(function (q) { return Q(q[0], q[1]); }), "MET-FINA", true); });
    var posL = A.posicoes.filter(function (p) { return p.geo && (p.geo.kind === "laje-transv" || p.geo.kind === "laje-long"); }), hm = sv.hLajeTopo(0) - sv.hL / 2;
    posL.forEach(function (p, i) {
      var sub = p.geo.sub, nota = p.geo.kind === "laje-transv" ? notaEstr(p, pad, p.qtd) : notaEstr(p, pad, p.qtd);
      if (sub === "pos") { var j; for (j = 0; j + 1 < G.n; j++) { var a = Q(G.xs[j] + P.viga.tw / 2, hm - 0.03), b = Q(G.xs[j + 1] - P.viga.tw / 2, hm - 0.03); D.linha(a[0], a[1], b[0], b[1], "MET-PRINCIPAL"); } var m0 = Q((G.xs[0] + G.xs[1]) / 2, hm - 0.03); D.textoLivre([m0[0], m0[1] + 6], nota + " (POSITIVA)", T.nota, area4, { passo: 0.5, al: "C" }); }
      else if (sub === "neg") { var j2; for (j2 = 0; j2 < G.n; j2++) { var a2 = Q(G.xs[j2] - 0.5, hm + 0.03), b2 = Q(G.xs[j2] + 0.5, hm + 0.03); D.linha(a2[0], a2[1], b2[0], b2[1], "MET-PRINCIPAL"); } var m1 = Q(G.xs[1], hm + 0.03); D.textoLivre([m1[0], m1[1] - 8], nota + " (NEGATIVA)", T.nota, area4, { passo: 0.5, al: "C" }); }
      else if (sub === "bal") { var a3 = Q(G.xL + 0.05, hm + 0.03), b3 = Q(G.xs[0] + 0.5, hm + 0.03), a4 = Q(G.xR - 0.05, hm + 0.03), b4 = Q(G.xs[G.n - 1] - 0.5, hm + 0.03); D.linha(a3[0], a3[1], b3[0], b3[1], "MET-PRINCIPAL"); D.linha(a4[0], a4[1], b4[0], b4[1], "MET-PRINCIPAL"); D.textoLivre([a3[0] + 10, a3[1] - 12], nota + " (BALANCO)", T.nota, area4, { passo: 0.5, al: "E" }); }
      else { D.textoLivre([ox - G.B / 2 * k + 10, oy + 6 + i * 4], nota + " (DISTRIBUICAO LONGITUDINAL, A PONTE TODA)", T.nota * 0.9, area4, { passo: 0.5, al: "E" }); }
    });
    D.texto(bx + 2, oy + 24, "FAIXA DE 1 M DA VERIFICACAO (RUSCH FORA DA BIBLIOTECA: FAIXA SIMPLIFICADA DECLARADA NO MEMORIAL); NEGATIVA 0,25 L DE CADA LADO = REGRA PRATICA, NAO CONFERIDA", T.nota * 0.85, { cor: VERMELHO });
    /* mesoestrutura: tabela resumo por peça */
    var yM = oy + 34, meso = {}; A.posicoes.filter(function (p) { return p.grupoAco === "meso"; }).forEach(function (p) { meso[p.elemento] = (meso[p.elemento] || 0) + p.kg; });
    D.texto(bx + 2, yM, "MESOESTRUTURA - SO ARMADURA MINIMA POR GEOMETRIA (NAO DIMENSIONADA)", T.nota, { peso: 0.2, cor: VERMELHO });
    var rowsM = Object.keys(meso).map(function (k0) { return [maiu(k0).slice(0, 52), String(Math.round(meso[k0]))]; });
    D.tabela(bx + 2, yM + 3, [{ t: "PECA", w: 120 }, { t: "PESO (KG)", w: 28 }], rowsM, { fs: T.nota, fsc: T.nota, hl: 5.2 });
    /* tabela de aço completa e resumo, à direita */
    var xr = bx + bw * 0.60, pos2 = A.posicoes.filter(function (p) { return p.grupoAco === "laje" || p.grupoAco === "meso"; }), r1 = tabelaDeAco(D, T, xr, by + 4, pos2.slice(0, 38), "TABELA DE ACO - LAJE E MESOESTRUTURA", 5.0);
    var yR = by + 4 + r1.altura + 6; if (pos2.length > 38) D.texto(xr, yR - 2, "(" + (pos2.length - 38) + " POSICOES A MAIS NA PLANILHA DO MEMORIAL)", T.nota * 0.85, {});
    resumoAco(D, T, xr, Math.min(yR + 4, area.y + area.h - 70), A.tabela);
    return { escala: "1:" + e0 };
  }

  function notasArm(el) {
    var A = el.armadura, pend = []; arr(A && A.pendencias).concat(arr(A && A.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS - ARMACAO", numerar: true, itens: [
        "Cobrimento, ancoragem, traspasse, decalagem e estribos pela NBR 6118 (motor de concreto armado da RA; fontes com pagina no memorial).",
        "Aco CA-50. Pesos LIQUIDOS pela massa linear nominal (kg/m = 0,006165 x bitola ao quadrado); perda de 10 % indicada a parte.",
        "Barras comerciais de 12 M (premissa, nao conferida): o que passa disso leva traspasse, ja somado ao comprimento.",
        "Estribo do perfil I simplificado (alma + bulbo). Encontros, cortinas, alas, travessas, pilares e transversinas: SO armadura minima; fundacoes nao armadas.",
        "Verificacao ELU, ELS e fadiga em memorial; trem-tipo e coeficientes como premissa (NBR 7187/7188 fora da biblioteca)." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function notas(d, c) {
    var pend = [], Dd = dep("InfPonteDados", "./infpontedados.js");
    arr(c.pendencias).concat(arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Ponte de vaos biapoiados (isostaticos) com aparelhos de neoprene; vao teorico Lt = vao eixo a eixo - 2 x afastamento do aparelho.",
        "Dimensoes das pecas sao pre-dimensionamento ilustrativo do projetista, nao de norma; as armaduras e a verificacao das secoes ficam para a parte 2.",
        "Distribuicao transversal por Engesser-Courbon; trem-tipo TB-450 e multidao como premissas (NBR 7188 e NBR 7187 fora da biblioteca da RA): esforcos NAO VERIFICADOS CONTRA A NORMA.",
        "Combinacoes pela NBR 8681:2025 (pp. 14-17). Quantitativos por area da secao x comprimento; codigos SINAPI/SICRO e aco: PENDENTES.",
        "Cotas e niveis em metros; medidas de pecas em centimetros." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR(), IP = dep("InfPonte", "./infponte.js");
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.ponte || !d.ponte.op || !d.ponte._g) return { ok: false, folhas: [], avisos: ["Sem ponte resolvida: crie a ponte antes de gerar as pranchas."] };
    var el = d.ponte, ds = IP.desenho(el), formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = [{ id: "geral", titulo: "PLANTA E ELEVACAO LONGITUDINAL", fn: folhaGeral }, { id: "secao", titulo: "SECAO TRANSVERSAL E APARELHO", fn: folhaSecao }, { id: "quadro", titulo: "ESFORCOS, ENVOLTORIAS E QUANTITATIVOS", fn: folhaQuadro }];
    var arm = opcoes.conjunto === "armacao";   /* parte 2: o conjunto de ARMACAO (padrao TQS); o conjunto padrao continua sendo as 3 folhas da parte 1 */
    if (arm) defs = [{ id: "armlong", titulo: "ARMACAO DAS LONGARINAS", fn: folhaArmLong }, { id: "armlaje", titulo: "ARMACAO DA LAJE, MESOESTRUTURA E TABELA DE ACO", fn: folhaArmLaje }];
    var codigo = txt(opcoes.codigo).trim() || "PONTE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, el: el, ds: ds, avisos: avisos, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = arm ? notasArm(el) : notas(d, { pendencias: el.pendencias.concat((el.premissasAuto || []).map(function (x) { return "Premissa automatica: " + x; })), avisos: el.avisos.concat(avisos) });
    var pr = Pr.normalizar({ id: "ponte", nome: "Ponte", formato: formato, orientacao: "paisagem", origem: "ponte",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || (arm ? "EMISSAO INICIAL - ARMACAO (PARTE 2)" : "EMISSAO INICIAL - PONTE (PARTE 1)"), data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-PNT-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfPontePranchas = { VERSAO: 1, gerar: gerar };
  global.InfPontePranchas = InfPontePranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPontePranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
