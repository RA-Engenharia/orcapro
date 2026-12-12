/* =====================================================================
 * infbueiropranchas.js — PRANCHAS DO BUEIRO (INF-13, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho da drenagem (js/infdrenpranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha (o PDF vetorial é do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfBueiroPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { bueiro: elemento de InfBueiro.resolver (com .op e ._g), terreno: function(x,z)->cota (opcional), nome }
 *   FOLHAS (A1 paisagem): 1 PLANTA (tubo(s), testas e alas a 30 graus das duas bocas, sentido, cotas de fundo, comprimento, cruzamento com o eixo da via);
 *   2 PERFIL LONGITUDINAL pelo eixo do bueiro (terreno, greide, tubo, bocas, nível d'água de projeto, recobrimento, quadro de cotas); 3 BOCA-TIPO (planta e elevação com as medidas do desenho do álbum,
 *   quadro de concreto e fôrma por boca); 4 QUADRO (dados, hidrologia, verificações, quantitativos).
 * ⚠ As medidas das bocas, do berço e do tubo são as do IPR-736 EDIÇÃO 2018 (substituída pelas Emendas 3 e 4): a nota da folha diz isso. Celular: sem desenho de boca lido → a folha da boca avisa.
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
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "-"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 750, 1000, 1500, 2000], SERV = [10, 20, 25, 50, 75, 100, 125, 200];
  function escolher(lista, extM, dispMm) { var i; for (i = 0; i < lista.length; i++) if (extM * 1000 / lista[i] <= dispMm) return lista[i]; return lista[lista.length - 1]; }
  function secTxt(o) { return o.forma === "celular" ? fm(o.B, 2) + " X " + fm(o.H, 2) + " M" : "DN " + fm(o.dn * 1000, 0); }
  function rotulo(el) { var o = el.op; return o.tipo + " " + secTxt(o); }
  function decl(o) { return (o.cotaMont - o.cotaJus) / o.L * 100; }

  /* ---------------- PLANTA ---------------- */
  function folhaPlanta(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.d.bueiro, o = el.op, g = el._g, i, pts = [];
    D.texto(area.x + 4, area.y + 8, "PLANTA DO BUEIRO " + txt(el.nome).toUpperCase() + " - " + rotulo(el), T.titulo, { peso: 0.3 });
    pts.push(g.M, g.J);
    g.bocas.forEach(function (b) { b.testa.forEach(function (p) { pts.push(p); }); b.alas.forEach(function (a) { pts.push(a.ini, a.fim); }); });
    var minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
    pts.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); minz = Math.min(minz, p[1]); maxz = Math.max(maxz, p[1]); });
    var W = Math.max(maxx - minx, 1), H = Math.max(maxz - minz, 1), bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 24;
    var esc0 = SER[SER.length - 1];
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= bw - 60 && H * 1000 / SER[i] <= bh - 50) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = bx0 + (bw - W * k) / 2, oy = by0 + (bh - H * k) / 2;
    function P(x, z) { return [ox + (x - minx) * k, oy + (z - minz) * k]; }
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    var a = P(g.M[0], g.M[1]), b = P(g.J[0], g.J[1]), cxy = P(o.x, o.z);
    D.linha(a[0], a[1], b[0], b[1], "MET-EIXO");
    /* tubos: parede externa (cheia) e luz interna (fina) */
    g.linhas.forEach(function (ln) {
      var v = [g.vx, g.vz];
      [g.De / 2, -g.De / 2].forEach(function (s0) { var p1 = P(ln.ini[0] + v[0] * s0, ln.ini[1] + v[1] * s0), p2 = P(ln.fim[0] + v[0] * s0, ln.fim[1] + v[1] * s0); D.linha(p1[0], p1[1], p2[0], p2[1], "MET-PRINCIPAL"); });
      [g.Bint / 2, -g.Bint / 2].forEach(function (s0) { var p1 = P(ln.ini[0] + v[0] * s0, ln.ini[1] + v[1] * s0), p2 = P(ln.fim[0] + v[0] * s0, ln.fim[1] + v[1] * s0); D.linha(p1[0], p1[1], p2[0], p2[1], "MET-SECUNDARIO"); });
    });
    /* bocas: testa (retângulo) e alas (paralelogramos de espessura b) */
    g.bocas.forEach(function (bc) {
      D.poli(bc.testa.map(function (p) { return P(p[0], p[1]); }), "MET-PRINCIPAL", true);
      bc.alas.forEach(function (al) {
        var dx = al.fim[0] - al.ini[0], dz = al.fim[1] - al.ini[1], L = Math.sqrt(dx * dx + dz * dz) || 1, nx = -dz / L * al.esp, nz = dx / L * al.esp;
        /* a espessura da ala vai para o lado de dentro (do lado do eixo) */
        var vi = (bc.P[0] - al.ini[0]) * nx + (bc.P[1] - al.ini[1]) * nz, sg = vi >= 0 ? 1 : -1;
        var quad = [al.ini, al.fim, [al.fim[0] + nx * sg, al.fim[1] + nz * sg], [al.ini[0] + nx * sg, al.ini[1] + nz * sg]];
        D.poli(quad.map(function (p) { return P(p[0], p[1]); }), "MET-PRINCIPAL", true);
      });
    });
    D.circ(cxy[0], cxy[1], 1.2, "MET-EIXO"); D.linha(cxy[0] - 3, cxy[1], cxy[0] + 3, cxy[1], "MET-EIXO"); D.linha(cxy[0], cxy[1] - 3, cxy[0], cxy[1] + 3, "MET-EIXO");
    var ux = b[0] - a[0], uy = b[1] - a[1], Lm = Math.sqrt(ux * ux + uy * uy) || 1; ux /= Lm; uy /= Lm;
    var mx = (a[0] + b[0]) / 2 + uy * 9, my = (a[1] + b[1]) / 2 - ux * 9;
    D.linha(mx - ux * 4, my - uy * 4, mx + ux * 4, my + uy * 4, "MET-FINA");
    D.linha(mx + ux * 4, my + uy * 4, mx + ux * 4 - (ux + uy * 0.6) * 1.8, my + uy * 4 - (uy - ux * 0.6) * 1.8, "MET-FINA");
    D.linha(mx + ux * 4, my + uy * 4, mx + ux * 4 - (ux - uy * 0.6) * 1.8, my + uy * 4 - (uy + ux * 0.6) * 1.8, "MET-FINA");
    var area4 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1];
    [{ p: [mx + uy * 5, my - ux * 5 - 3], t: "SENTIDO DO ESCOAMENTO" },
      { p: [(a[0] + b[0]) / 2 - uy * 14, (a[1] + b[1]) / 2 + ux * 14], t: rotulo(el) + " - L = " + fm(o.L, 2) + " M - I = " + fm(decl(o), 2) + " %" },
      { p: [a[0] - ux * 14 + uy * 8, a[1] - uy * 14 - ux * 8], t: "MONTANTE - FUNDO " + fm(o.cotaMont, 3) },
      { p: [b[0] + ux * 14 + uy * 8, b[1] + uy * 14 - ux * 8], t: "JUSANTE - FUNDO " + fm(o.cotaJus, 3) },
      { p: [cxy[0] + 12, cxy[1] - 8], t: "CRUZAMENTO COM O EIXO DA VIA" }].forEach(function (r) { D.textoLivre(r.p, r.t, T.nota * 0.85, area4, { passo: 0.6 }); });
    if (g.n > 1) D.textoLivre([(a[0] + b[0]) / 2 + uy * 14, (a[1] + b[1]) / 2 - ux * 14], g.n + " LINHAS - ESPACAMENTO ENTRE TUBOS " + fm(c.D2.ESPACO_TUBOS, 2) + " M", T.nota * 0.85, area4, { passo: 0.6 });
    var nxn = bx0 + bw - 14, nyn = by0 + 22;
    D.linha(nxn, nyn, nxn, nyn - 14, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn - 2, nyn - 9, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn + 2, nyn - 9, "MET-PRINCIPAL"); D.texto(nxn, nyn + 5, "N", T.nota, { al: "C" });
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + esc0 + " - COTAS EM METROS - FUNDO = GERATRIZ INFERIOR INTERNA - LINHA CHEIA = PAREDE EXTERNA DO TUBO, FINA = LUZ INTERNA - ALAS ABERTAS A 30 GRAUS DO EIXO", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, "MEDIDAS DAS BOCAS = DESENHO-TIPO DO IPR-736 (EDICAO 2018, SUBSTITUIDA PELAS EMENDAS 3 E 4): CONFERIR ANTES DE EXECUTAR", T.nota * 0.9, { cor: VERMELHO });
    return { escala: "1:" + esc0 };
  }

  /* ---------------- PERFIL LONGITUDINAL ---------------- */
  function folhaPerfil(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.d.bueiro, o = el.op, g = el._g, av = el.avaliacao || {}, i;
    D.texto(area.x + 4, area.y + 8, "PERFIL LONGITUDINAL DO BUEIRO " + txt(el.nome).toUpperCase() + " - " + rotulo(el), T.titulo, { peso: 0.3 });
    var ext = g.bocas.length ? Math.max(g.bocas[0].c * Math.cos(Math.PI / 6) + g.bocas[0].b, 1.5) : 1.5, s0 = -ext, s1 = o.L + ext, Ltot = s1 - s0;
    var gx0 = area.x + 40, gw = area.w - 40 - 8, py0 = area.y + 16, ph = 130;
    var escH = escolher(SER, Ltot, gw), kH = 1000 / escH, ymin = Infinity, ymax = -Infinity, pts = [], N = 40, hasT = typeof c.d.terreno === "function";
    for (i = 0; i <= N; i++) {
      var s = s0 + (s1 - s0) * i / N, px = g.M[0] + g.ux * s, pz = g.M[1] + g.uz * s, zt = hasT ? c.d.terreno(px, pz) : null;
      if (zt != null) { pts.push([s, zt]); ymin = Math.min(ymin, zt); ymax = Math.max(ymax, zt); }
    }
    var zg = fin(o.cotaGreide) ? o.cotaGreide : null;
    if (zg != null) { ymax = Math.max(ymax, zg); ymin = Math.min(ymin, zg); }
    ymin = Math.min(ymin, Math.min(o.cotaMont, o.cotaJus) - (g.e || 0) - 0.5);
    ymax = Math.max(ymax, Math.max(o.cotaMont, o.cotaJus) + g.Hex + 0.5, av.ok ? av.cotaAgua : -Infinity);
    ymin = Math.floor(ymin - 0.2); ymax = Math.ceil(ymax + 0.2);
    var escV = escolher(SERV, ymax - ymin, ph - 10), kV = 1000 / escV;
    function PX(s, y) { return [gx0 + (s - s0) * kH, py0 + ph - 5 - (y - ymin) * kV]; }
    D.ret(gx0, py0, gw, ph, "MET-TABELA");
    var passoY = Math.max(0.5, Math.ceil((ymax - ymin) / 8 * 2) / 2);
    for (var yy = ymin; yy <= ymax + 1e-9; yy += passoY) { var p0 = PX(s0, yy); D.linha(gx0 - 2, p0[1], gx0, p0[1], "MET-FINA"); D.texto(gx0 - 3, p0[1], fm(yy, 1), T.nota * 0.8, { al: "D", meio: true }); }
    if (pts.length > 1) D.poli(pts.map(function (p) { return PX(p[0], p[1]); }), "MET-CONTEXTO", false);
    if (zg != null) { var ga = PX(s0, zg), gb = PX(s1, zg); D.linha(ga[0], ga[1], gb[0], gb[1], "MET-PERFIL"); }
    function cf(s) { return o.cotaMont + (o.cotaJus - o.cotaMont) * s / o.L; }
    var e = g.e || 0, H = g.Hint;
    [[0, "MET-PRINCIPAL"], [H, "MET-PRINCIPAL"], [-e, "MET-SECUNDARIO"], [H + e, "MET-SECUNDARIO"]].forEach(function (q) { var a = PX(0, cf(0) + q[0]), b = PX(o.L, cf(o.L) + q[0]); D.linha(a[0], a[1], b[0], b[1], q[1]); });
    g.bocas.forEach(function (bc) {
      var sg = bc.sinal, sIni = bc.lado === "montante" ? 0 : o.L, y0 = (bc.lado === "montante" ? o.cotaMont : o.cotaJus) - 0.2, sT = sIni + sg * bc.b, sA = sIni + sg * (bc.b + bc.c * Math.cos(Math.PI / 6));
      D.poli([PX(sIni, y0), PX(sIni, y0 + bc.h), PX(sT, y0 + bc.h), PX(sT, y0)], "MET-PRINCIPAL", true);
      D.poli([PX(sT, y0 + bc.h), PX(sA, y0 + bc.e), PX(sA, y0), PX(sT, y0)], "MET-PRINCIPAL", true);
    });
    var area5 = [gx0 + 1, py0 + 1, gx0 + gw - 1, py0 + ph - 1];
    if (av.ok) {
      var wa = PX(s0, av.cotaAgua), wb = PX(0, av.cotaAgua);
      D.linha(wa[0], wa[1], wb[0], wb[1], "MET-FINA", ' stroke-dasharray="2 1"');
      D.textoLivre([(wa[0] + wb[0]) / 2, wa[1] - 3], "NA PROJ. " + fm(av.cotaAgua, 3) + " (HW " + fm(av.HW, 2) + ")", T.nota * 0.8, area5, { passo: 0.5 });
    }
    var mid = PX(o.L / 2, cf(o.L / 2) + H / 2);
    D.textoLivre([mid[0], mid[1] - 2], rotulo(el) + " - L " + fm(o.L, 2) + " M - I " + fm(decl(o), 2) + " %", T.nota * 0.85, area5, { passo: 0.5 });
    if (zg != null) D.textoLivre([PX(o.L * 0.8, zg)[0], PX(0, zg)[1] - 3], "GREIDE " + fm(zg, 3), T.nota * 0.8, area5, { passo: 0.5 });
    if (el.recobrimento && el.recobrimento.ok) D.textoLivre([mid[0] + 30, (PX(0, zg != null ? zg : 0)[1] + mid[1]) / 2], "RECOBRIMENTO " + fm(el.recobrimento.recobrimento, 2) + " M", T.nota * 0.8, area5, { passo: 0.5 });
    var ty = py0 + ph + 8, cols = [{ t: "ESTACA (m)", w: 74 }, { t: "MONTANTE", w: 60 }, { t: "CENTRO", w: 60 }, { t: "JUSANTE", w: 60 }];
    function terr(s) { return hasT ? c.d.terreno(g.M[0] + g.ux * s, g.M[1] + g.uz * s) : null; }
    var linhas = [["DISTANCIA DESDE A BOCA DE MONTANTE (m)", "0,00", fm(o.L / 2, 2), fm(o.L, 2)], ["COTA DO TERRENO (m)", fm(terr(0), 3), fm(terr(o.L / 2), 3), fm(terr(o.L), 3)], ["COTA DO FUNDO (m)", fm(o.cotaMont, 3), fm(cf(o.L / 2), 3), fm(o.cotaJus, 3)],
      ["COTA DO TOPO EXTERNO (m)", fm(o.cotaMont + g.Hex - e, 3), fm(cf(o.L / 2) + g.Hex - e, 3), fm(o.cotaJus + g.Hex - e, 3)], ["COTA DO GREIDE (m)", fm(zg, 3), fm(zg, 3), fm(zg, 3)]];
    D.tabela(area.x + 4, ty, cols, linhas, { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    D.texto(area.x + 4, py0 + ph + 3.5, "ESCALA H 1:" + escH + " - V 1:" + escV + " (EXAGERO " + fm(escH / escV, 0) + "X) - LINHA FINA CINZA = TERRENO - TRACO = GREIDE - TRACEJADA = NIVEL D'AGUA DE PROJETO", T.nota * 0.85, {});
    if (!hasT) D.texto(area.x + 4, ty + 38, "SEM SUPERFICIE DO TERRENO: O PERFIL NAO MOSTRA O TERRENO.", T.nota, { cor: VERMELHO });
    return { escala: "H 1:" + escH + " V 1:" + escV };
  }

  /* ---------------- BOCA-TIPO ---------------- */
  function folhaBoca(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.d.bueiro, o = el.op, g = el._g, bc = g.bocas[0];
    D.texto(area.x + 4, area.y + 8, "BOCA-TIPO COM ALAS ABERTAS A 30 GRAUS - " + rotulo(el), T.titulo, { peso: 0.3 });
    if (!bc) { D.texto(area.x + 10, area.y + 24, "SEM DESENHO DE BOCA PARA ESTA SECAO: " + txt(g.bocasPendente).toUpperCase(), T.nota, { cor: VERMELHO }); return { escala: "-" }; }
    var D2 = c.D2, ch = D2.chaveDN(o.dn), dq = g.n === 1 ? D2.BOCA[ch] : (D2.BOCA_N[o.tipo] || {})[ch];
    var Wp = bc.L + 1, Hp = bc.c * Math.cos(Math.PI / 6) + bc.b + 3, half = area.w / 2 - 12, esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (Wp * 1000 / SER[i] <= half && Hp * 1000 / SER[i] <= area.h - 95) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = area.x + 10 + half / 2, oy = area.y + 28;
    function P(x, y) { return [ox + x * k, oy + y * k]; }
    var a = bc.a, b = bc.b, cc = bc.c, ang = Math.PI / 6, wy = cc * Math.cos(ang), wx = cc * Math.sin(ang), areaP = [area.x + 4, area.y + 14, area.x + half + 14, area.y + area.h - 52];
    D.poli([P(-a / 2, 0), P(a / 2, 0), P(a / 2, b), P(-a / 2, b)], "MET-PRINCIPAL", true);
    [-1, 1].forEach(function (s) {
      var ini = P(s * a / 2, b), fim = P(s * (a / 2 + wx), b + wy);
      D.linha(ini[0], ini[1], fim[0], fim[1], "MET-PRINCIPAL");
      var q1 = P(s * a / 2, 0), q2 = P(s * (a / 2 + wx) - s * b * Math.cos(ang), b + wy + b * Math.sin(ang) * 0);
      D.linha(q1[0], q1[1], q2[0], q2[1], "MET-FINA");
    });
    var e0 = P(0, -3), e1 = P(0, b + wy + 1); D.linha(e0[0], e0[1], e1[0], e1[1], "MET-EIXO");
    [-g.De / 2, g.De / 2].forEach(function (xx) { var p1 = P(xx, -3), p2 = P(xx, 0); D.linha(p1[0], p1[1], p2[0], p2[1], "MET-PRINCIPAL"); });
    var pa = P(-a / 2, 0), pb = P(a / 2, 0), pc = P(a / 2, b), pl1 = P(-bc.L / 2, 0), pl2 = P(bc.L / 2, 0);
    D.cota(pa[0], pa[1], pb[0], pb[1], -9, fm(a * 100, 0) + " (a)");
    D.cota(pb[0], pb[1], pc[0], pc[1], 9, fm(b * 100, 0) + " (b)");
    D.cota(pl1[0], pl1[1], pl2[0], pl2[1], -20, fm(bc.L * 100, 0) + " (L)");
    D.textoLivre(P(0, b + wy + 3), "PLANTA - ESCALA 1:" + esc0 + " - MEDIDAS EM CM - ALA c = " + fm(cc * 100, 0) + " (EM PLANTA, A 30 GRAUS)", T.nota * 0.85, areaP, { passo: 0.5 });
    /* elevação frontal */
    var ex0 = area.x + area.w / 2 + 12 + half / 2, ey0 = area.y + 28;
    function Q(x, y) { return [ex0 + x * k, ey0 + (bc.h - y) * k]; }
    var q0 = Q(-bc.L / 2, 0), q1b = Q(bc.L / 2, 0); D.linha(q0[0], q0[1], q1b[0], q1b[1], "MET-PRINCIPAL");
    D.poli([Q(-a / 2, 0), Q(-a / 2, bc.h), Q(a / 2, bc.h), Q(a / 2, 0)], "MET-PRINCIPAL", false);
    [-1, 1].forEach(function (s) { D.poli([Q(s * a / 2, bc.h), Q(s * bc.L / 2, bc.e), Q(s * bc.L / 2, 0)], "MET-PRINCIPAL", false); });
    var cy = 0.2 + g.De / 2, cq = Q(0, cy); D.circ(cq[0], cq[1], g.De / 2 * k, "MET-PRINCIPAL"); D.circ(cq[0], cq[1], g.Bint / 2 * k, "MET-SECUNDARIO");
    D.cota(Q(a / 2, 0)[0], Q(a / 2, 0)[1], Q(a / 2, bc.h)[0], Q(a / 2, bc.h)[1], 12, fm(bc.h * 100, 0) + " (h)");
    D.cota(Q(bc.L / 2, 0)[0], Q(bc.L / 2, 0)[1], Q(bc.L / 2, bc.e)[0], Q(bc.L / 2, bc.e)[1], 12, fm(bc.e * 100, 0) + " (e)");
    D.textoLivre([ex0, Q(0, 0)[1] + 14], "ELEVACAO FRONTAL - ESCALA 1:" + esc0 + " - MEDIDAS EM CM", T.nota * 0.85, [area.x + area.w / 2 + 8, area.y + 14, area.x + area.w - 8, area.y + area.h - 52], { passo: 0.5 });
    var q = el.quantitativos, ty = area.y + area.h - 44;
    D.tabela(area.x + 4, ty, [{ t: "ITEM", w: 120 }, { t: "POR BOCA", w: 50 }, { t: "2 BOCAS", w: 50 }, { t: "FONTE", w: 150 }],
      [["CONCRETO (m3)", fm(dq && dq.conc, 3), fm(q.concretoBocas, 3), "IPR-736, DESENHOS 6.5/6.7/6.9 (EDICAO 2018)"], ["FORMA (m2)", fm(dq && dq.forma, 2), fm(q.formaBocas, 2), "IPR-736, DESENHOS 6.5/6.7/6.9 (EDICAO 2018)"]], { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    if (g.n > 1) D.texto(area.x + 4, ty - 3, "BOCA " + (g.n === 2 ? "DUPLA" : "TRIPLA") + ": LARGURA JA INCLUI " + (g.n - 1) + " TUBO(S) A MAIS (L = L SIMPLES + (De + 0,20) POR TUBO ADICIONAL).", T.nota * 0.8, { cor: VERMELHO });
    return { escala: "1:" + esc0 };
  }

  /* ---------------- QUADRO ---------------- */
  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, el = c.d.bueiro, o = el.op, av = el.avaliacao || {}, hi = el.hidrologia || {}, q = el.quantitativos || {}, y = area.y + 10;
    D.texto(area.x + 4, y, "QUADRO DO BUEIRO " + txt(el.nome).toUpperCase(), T.titulo, { peso: 0.3 }); y += 8;
    var lin = [["TIPO E SECAO", rotulo(el) + " (" + (el._g ? el._g.n : 1) + " LINHA(S))"], ["COMPRIMENTO / DECLIVIDADE", fm(o.L, 2) + " M / " + fm(decl(o), 2) + " %"], ["FUNDO MONTANTE / JUSANTE (m)", fm(o.cotaMont, 3) + " / " + fm(o.cotaJus, 3)],
      ["VAZAO DE PROJETO (m3/s)", hi.ok ? fm(hi.Q, 3) + (hi.manual ? " (INFORMADA)" : "") : "PENDENTE"], ["TEMPO DE RETORNO (anos)", o.chuva ? fm(o.chuva.Tr, 0) : "PENDENTE"], ["CONTROLE", av.ok ? av.controle.toUpperCase() : "PENDENTE"],
      ["HW (m) / HW/D", av.ok ? fm(av.HW, 3) + " / " + fm(av.HWD, 2) : "PENDENTE"], ["VELOCIDADE DE SAIDA (m/s)", av.ok ? fm(av.V, 2) + (av.dissipador ? " - DISSIPADOR NECESSARIO" + (av.deb ? " (" + av.deb + ")" : "") : "") : "PENDENTE"],
      ["RECOBRIMENTO (m)", el.recobrimento && el.recobrimento.ok ? fm(el.recobrimento.recobrimento, 2) : "PENDENTE"]];
    D.tabela(area.x + 4, y, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 150 }], lin, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + lin.length * 5 + 6;
    var qq = [["TUBO (m)", fm(q.tubo_m, 2)], ["CONCRETO DAS BOCAS (m3)", fm(q.concretoBocas, 3)], ["FORMA DAS BOCAS (m2)", fm(q.formaBocas, 2)], ["CONCRETO DO BERCO (m3)", fm(q.berco, 3)], ["ESCAVACAO (m3)", fm(q.escavacao, 2)], ["REATERRO (m3)", fm(q.reaterro, 2)]];
    D.tabela(area.x + 4, y, [{ t: "QUANTITATIVO", w: 90 }, { t: "QUANTIDADE", w: 150 }], qq, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + qq.length * 5 + 6;
    D.texto(area.x + 4, y, "VERIFICACOES", T.nota, { peso: 0.2 }); y += 5;
    arr(av.ok ? av.verificacoes : []).forEach(function (v) { D.texto(area.x + 6, y, (v.ok === true ? "OK - " : (v.ok === false ? "NAO ATENDE - " : "PENDENTE - ")) + v.texto.toUpperCase(), T.nota * 0.8, v.ok === true ? {} : { cor: VERMELHO }); y += 4.6; });
    return { escala: "-" };
  }

  function notas(d, c) {
    var el = d.bueiro, pend = [];
    arr(el.pendencias).concat(arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Bueiro de concreto do tipo " + el.op.tipo + " conforme os projetos-tipo do DNIT (IPR-736), com bocas de alas abertas a 30 graus e esconsidade 0 grau.",
        "Vazao de projeto pelo metodo racional ou pelo hidrograma unitario triangular do SCS (IPR-715); verificacao de controle de entrada (HDS-5) e de saida (IPR-724, eq. 2.03 e 2.04); o maior HW governa.",
        "Cotas em metros; fundo = geratriz inferior interna do tubo. Velocidade de saida limitada a 4,5 m/s (erosao do concreto, IPR-724, Tabela 25).",
        "As medidas das bocas, do berco e das paredes dos tubos sao as da edicao 2018 do IPR-736, substituida pelas Emendas 3 e 4 (nao publicadas no site do DNIT): conferir antes de executar.",
        "Escavacao com paredes verticais e folga lateral informada; sem escoramento. Quantitativos sem codigo SINAPI escolhido: vao ao orcamento como PENDENTES." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR(), D2 = dep("InfBueiroDados", "./infbueirodados.js");
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.bueiro || !d.bueiro.ok || !d.bueiro.op || !d.bueiro._g) return { ok: false, folhas: [], avisos: ["Sem bueiro resolvido: crie o bueiro antes de gerar as pranchas."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = [{ id: "planta", titulo: "PLANTA DO BUEIRO", fn: folhaPlanta }, { id: "perfil", titulo: "PERFIL LONGITUDINAL DO BUEIRO", fn: folhaPerfil }, { id: "boca", titulo: "BOCA-TIPO", fn: folhaBoca }, { id: "quadro", titulo: "QUADRO DO BUEIRO", fn: folhaQuadro }];
    var codigo = txt(opcoes.codigo).trim() || "BUEIRO", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, D2: D2, avisos: avisos, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "bueiro", nome: "Bueiro", formato: formato, orientacao: "paisagem", origem: "bueiro",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSAO INICIAL - PROJETO DO BUEIRO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-BUE-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfBueiroPranchas = { VERSAO: 1, gerar: gerar };
  global.InfBueiroPranchas = InfBueiroPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfBueiroPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
