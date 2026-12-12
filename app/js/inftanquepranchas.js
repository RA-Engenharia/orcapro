/* =====================================================================
 * inftanquepranchas.js - PRANCHAS DO TANQUE ESCAVADO / LAGO (INF-TANQUE, NativBIM Infra). Motor PURO (ES5, Node-testavel). Mesmo caminho da drenagem (js/infdrenpranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saida em SVG por folha. Texto nenhum nasce sobre outro (D.textoLivre).
 *   InfTanquePranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { nome, res (InfTanque.calcular), S (superficie), par, encher, chuva, extravasor }
 *   FOLHAS (A1 paisagem): 1 PLANTA (curvas do terreno em cinza e do projeto, pe do dique, crista, base do talude, espelho no NA, ponto do dreno, setas do fundo, cotas, linhas dos cortes)
 *   2 CORTES A-A (ao longo do fundo, ate o dreno) e B-B (transversal): terreno, projeto, talude H:V, dique, crista, NA, borda livre; 3 QUADROS (curva cota x area x volume, volumes, quantitativos, testes de agua).
 * Criterio sem fonte entra nas notas como pendencia em vermelho.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function IT() { return dep("InfTanque", "./inftanque.js"); }
  function TP2() { return dep("InfTerraPranchas", "./infterrapranchas.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000], SERV = [10, 20, 25, 50, 100, 200, 250, 500];
  function escalaPara(W, H, bw, bh, lista) { var i; for (i = 0; i < lista.length; i++) if (W * 1000 / lista[i] <= bw && H * 1000 / lista[i] <= bh) return lista[i]; return lista[lista.length - 1]; }

  function folhaPlanta(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, res = d.res, g = res.g, area = geo.area, B = BT(), I = IT();
    D.texto(area.x + 4, area.y + 8, "PLANTA DO TANQUE ESCAVADO" + (txt(d.nome) && !/TANQUE/i.test(txt(d.nome)) ? " — " + txt(d.nome).toUpperCase() : ""), T.titulo, { peso: 0.3 });
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 24, minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
    var pe = I.deslocar(g.Cout, Math.max(0, g.Zc - res.terreno.zmin) * g.me);
    pe.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); minz = Math.min(minz, p[1]); maxz = Math.max(maxz, p[1]); });
    var m0 = Math.max(maxx - minx, maxz - minz) * 0.08 + 2; minx -= m0; maxx += m0; minz -= m0; maxz += m0;
    var W = Math.max(maxx - minx, 1), H = Math.max(maxz - minz, 1), esc0 = escalaPara(W, H, bw - 50, bh - 30, SER), k = 1000 / esc0, ox = bx0 + (bw - W * k) / 2, oy = by0 + (bh - H * k) / 2;
    function PXY(x, z) { return [ox + (x - minx) * k, oy + (z - minz) * k]; }
    var caixa = [bx0, by0, bx0 + bw, by0 + bh], i;
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    var passo = Math.max(0.25, Math.round((res.terreno.zmax - res.terreno.zmin) / 12 * 4) / 4 || 0.5), segCaixa = function (pts) { return (TP2() && TP2().recortar ? TP2().recortar(pts, caixa) : [pts]); };
    if (d.S && d.S.ok && B && B.curvas) {
      var nSg = D.sg ? D.sg.length : -1;
      try { B.curvas(d.S, passo).forEach(function (cv) { var pts = cv.pts.map(function (q) { return PXY(q[0], q[1]); }); segCaixa(pts).forEach(function (sg) { D.poli(sg, cv.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); } catch (e) { c.avisos.push("Curvas de nível do terreno não desenhadas: " + e.message); }
      if (nSg >= 0 && D.sg && D.sg.length >= nSg) D.sg.length = nSg;
    }
    function poligono(P, cam) { var pl = P.map(function (q) { return PXY(q[0], q[1]); }); D.poli(pl, cam, true); return pl; }
    poligono(pe, "MET-FINA");           /* pe do talude externo (no terreno mais baixo: maximo) */
    poligono(g.Cout, "MET-PRINCIPAL");   /* crista externa */
    poligono(g.C, "MET-PRINCIPAL");      /* crista interna */
    poligono(g.F, "MET-SECUNDARIO");     /* base do talude interno (fundo) */
    if (res.agua.poligonoNA && res.agua.poligonoNA.length > 2) poligono(res.agua.poligonoNA, "MET-SECUNDARIO");   /* espelho no NA */
    /* curvas do projeto (so onde a superficie muda), passo = o do terreno */
    var nSg2 = D.sg ? D.sg.length : -1;
    var segs = I.curvasProjeto(res.pecas, passo);
    segs.forEach(function (s) { var a = PXY(s.a[0], s.a[1]), b = PXY(s.b[0], s.b[1]); D.linha(a[0], a[1], b[0], b[1], "MET-SECUNDARIO"); });
    if (nSg2 >= 0 && D.sg && D.sg.length >= nSg2 + segs.length) D.sg.length = nSg2;
    /* dreno e sentido do fundo */
    var dx = g.u[0], dz = g.u[1], cx = 0, cz = 0; g.F.forEach(function (q) { cx += q[0]; cz += q[1]; }); cx /= g.F.length; cz /= g.F.length;
    var sd = -Infinity, pd = g.F[0]; g.F.forEach(function (q) { var s = q[0] * dx + q[1] * dz; if (s > sd) { sd = s; pd = q; } });
    var pp = PXY(pd[0], pd[1]); D.circ(pp[0], pp[1], 1.6, "MET-PRINCIPAL"); D.circ(pp[0], pp[1], 0.5, "MET-PRINCIPAL");
    var a0 = PXY(cx - dx * 2, cz - dz * 2), a1 = PXY(cx + dx * 2, cz + dz * 2), ux = a1[0] - a0[0], uy = a1[1] - a0[1], ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    var L0 = Math.min(30, bw * 0.08); a0 = [PXY(cx, cz)[0] - ux * L0 / 2, PXY(cx, cz)[1] - uy * L0 / 2]; a1 = [a0[0] + ux * L0, a0[1] + uy * L0];
    D.linha(a0[0], a0[1], a1[0], a1[1], "MET-PRINCIPAL"); D.linha(a1[0], a1[1], a1[0] - (ux + uy * 0.5) * 2.4, a1[1] - (uy - ux * 0.5) * 2.4, "MET-PRINCIPAL"); D.linha(a1[0], a1[1], a1[0] - (ux - uy * 0.5) * 2.4, a1[1] - (uy + ux * 0.5) * 2.4, "MET-PRINCIPAL");
    /* linhas dos cortes */
    var rc = I.retasDeCorte(g), nomes = [["A", rc.longitudinal], ["B", rc.transversal]];
    nomes.forEach(function (nm) {
      var p0 = PXY(nm[1][0][0], nm[1][0][1]), p1 = PXY(nm[1][1][0], nm[1][1][1]);
      var seg = segCaixa([p0, p1]); seg.forEach(function (s) { D.linha(s[0][0], s[0][1], s[s.length - 1][0], s[s.length - 1][1], "MET-PRINCIPAL"); });
      [p0, p1].forEach(function (q) { if (q[0] > bx0 + 4 && q[0] < bx0 + bw - 4 && q[1] > by0 + 4 && q[1] < by0 + bh - 4) { D.circ(q[0], q[1], 2.2, "MET-PRINCIPAL"); D.texto(q[0], q[1], nm[0], T.nota * 0.9, { al: "C", meio: true }); } });
    });
    /* rotulos (textoLivre: nao se cobrem) */
    var area2 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1], lab = [];
    var vC = PXY(g.C[0][0], g.C[0][1]), vO = PXY(g.Cout[0][0], g.Cout[0][1]), vF = PXY(g.F[0][0], g.F[0][1]);
    lab.push({ p: [pp[0] + 6, pp[1] - 6], t: "DRENO / MONGE · CF " + fm(g.cotaFundo, 2) });
    lab.push({ p: [vC[0] - 4, vC[1] - 5], t: "CRISTA INTERNA · COTA " + fm(g.Zc, 2) });
    lab.push({ p: [vO[0] + 5, vO[1] - 7], t: "CRISTA EXTERNA (LARG. " + fm(g.crista, 2) + " m)" });
    lab.push({ p: [vF[0] + 4, vF[1] + 6], t: "BASE DO TALUDE INTERNO · CF " + fm(g.fundoAlto, 2) });
    lab.push({ p: [cx0(PXY, cx, cz)[0], cx0(PXY, cx, cz)[1] + 6], t: "ESPELHO NO NA " + fm(g.NA, 2) + " · " + fm(res.agua.espelho, 0) + " M2" });
    lab.push({ p: [PXY(pe[0][0], pe[0][1])[0] - 4, PXY(pe[0][0], pe[0][1])[1] + 6], t: "PÉ DO DIQUE NO TERRENO MAIS BAIXO" });
    lab.forEach(function (l) { D.textoLivre(l.p, l.t, T.nota * 0.85, area2, { passo: 0.6 }); });
    var nxn = bx0 + bw - 14, nyn = by0 + 22; D.linha(nxn, nyn, nxn, nyn - 14, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn - 2, nyn - 9, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn + 2, nyn - 9, "MET-PRINCIPAL"); D.texto(nxn, nyn + 5, "N", T.nota, { al: "C" });
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + esc0 + " · COTAS EM METROS · CURVAS A CADA " + fm(passo, 2) + " m · CINZA = TERRENO NATURAL · TRAÇO FINO = CURVAS DO PROJETO · SETA = CAIMENTO DO FUNDO PARA O DRENO (" + fm(g.declFundo * 100, 2) + " %)", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, "CÍRCULO DUPLO = DRENO · A-A E B-B = CORTES (FOLHA 2) · NA " + fm(g.NA, 2) + " · BORDA LIVRE " + fm(g.bordaLivre, 2) + " · TALUDE INTERNO " + fm(g.mi, 2) + ":1 · TALUDE EXTERNO " + fm(g.me, 2) + ":1 (H:V)", T.nota * 0.9, {});
    return { escala: "1:" + esc0 };
  }
  function cx0(P, cx, cz) { return P(cx, cz); }

  function desenharCorte(c, topo, altura, rotulo, p0, p1) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, area = geo.area, d = c.d, res = d.res, g = res.g, I = IT(), pf = I.perfil(d.S, g, p0, p1, 400), i;
    var Ltot = pf[pf.length - 1].s, gx0 = area.x + 36, gw = area.w - 36 - 8, ymin = Infinity, ymax = -Infinity;
    pf.forEach(function (p) { if (p.terreno != null) { ymin = Math.min(ymin, p.terreno, p.projeto); ymax = Math.max(ymax, p.terreno, p.projeto); } });
    ymin = Math.min(ymin, g.cotaFundo) - 0.5; ymax = Math.max(ymax, g.Zc) + 0.5;
    var escH = escalaPara(Ltot, 1, gw, 1e9, SER), kH = 1000 / escH, ph = altura - 20, escV = SERV[SERV.length - 1];
    for (i = 0; i < SERV.length; i++) if ((ymax - ymin) * 1000 / SERV[i] <= ph - 6) { escV = SERV[i]; break; }
    var kV = 1000 / escV, py0 = topo + 12, x0 = gx0 + Math.max(0, (gw - Ltot * kH) / 2);
    function PX(s, y) { return [x0 + s * kH, py0 + ph - 3 - (y - ymin) * kV]; }
    D.texto(area.x + 4, topo + 4, "CORTE " + rotulo + "-" + rotulo + (rotulo === "A" ? " — AO LONGO DO FUNDO, ATÉ O DRENO" : " — TRANSVERSAL"), T.titulo, { peso: 0.3 });
    D.ret(gx0, py0, gw, ph, "MET-TABELA");
    var passoY = Math.max(0.5, Math.ceil((ymax - ymin) / 8 * 2) / 2);
    for (var yy = Math.ceil(ymin / passoY) * passoY; yy <= ymax; yy += passoY) { var q = PX(0, yy); D.linha(gx0 - 2, q[1], gx0, q[1], "MET-FINA"); D.texto(gx0 - 3, q[1], fm(yy, 1), T.nota * 0.8, { al: "D", meio: true }); }
    /* terreno e projeto (polilinhas sem os furos fora do terreno medido) */
    var run = [], runP = [];
    function fecha() { if (run.length > 1) D.poli(run, "MET-CONTEXTO", false); if (runP.length > 1) D.poli(runP, "MET-PRINCIPAL", false); run = []; runP = []; }
    pf.forEach(function (p) { if (p.terreno == null) { fecha(); return; } run.push(PX(p.s, p.terreno)); runP.push(PX(p.s, p.projeto)); }); fecha();
    /* NA e crista */
    var s0 = PX(0, g.NA), s1 = PX(Ltot, g.NA); D.linha(s0[0], s0[1], s1[0], s1[1], "MET-SECUNDARIO");
    var z0 = PX(0, g.Zc), z1 = PX(Ltot, g.Zc); D.linha(z0[0], z0[1], z1[0], z1[1], "MET-FINA");
    /* o fundo (cuba) onde ha agua: marca com tracos curtos de hachura vertical sob o NA */
    var molhado = pf.filter(function (p) { return p.cuba < g.NA - 1e-9 && p.terreno != null; });
    for (i = 0; i < molhado.length; i += 6) { var pa = PX(molhado[i].s, g.NA), pb = PX(molhado[i].s, Math.max(molhado[i].projeto, molhado[i].cuba)); D.linha(pa[0], pa[1], pb[0], pb[1], "MET-HACHURA"); }
    /* rotulos */
    var A2 = [gx0 + 1, py0 + 1, gx0 + gw - 1, py0 + ph - 1];
    var crista = pf.filter(function (p) { return p.projeto != null && Math.abs(p.projeto - g.Zc) < 1e-6; });
    var rotulos = [{ p: [gx0 + gw * 0.5, PX(0, g.NA)[1] - 4], t: "NA " + fm(g.NA, 2) }, { p: [gx0 + gw * 0.5, PX(0, g.Zc)[1] - 4], t: "CRISTA " + fm(g.Zc, 2) + " · BORDA LIVRE " + fm(g.bordaLivre, 2) + " M" }];
    var fundoPt = pf.reduce(function (m, p) { return p.cuba < m.cuba ? p : m; }, pf[0]);
    rotulos.push({ p: [PX(fundoPt.s, 0)[0], PX(0, fundoPt.cuba)[1] + 8], t: "FUNDO " + fm(fundoPt.cuba, 2) });
    var il = pf.findIndex ? pf.findIndex(function (p) { return p.cuba < g.NA - 1e-9; }) : -1;
    if (il > 0) rotulos.push({ p: [PX(pf[il].s, 0)[0] - 18, PX(0, (g.NA + g.cotaFundo) / 2)[1]], t: "TALUDE " + fm(g.mi, 2) + ":1" });
    if (crista.length) { var sc = crista[Math.floor(crista.length / 2)].s; rotulos.push({ p: [PX(sc, 0)[0], PX(0, g.Zc)[1] - 12], t: "CRISTA " + fm(Math.max.apply(null, crista.map(function (p) { return p.s; })) - Math.min.apply(null, crista.map(function (p) { return p.s; })), 1) + " M MEDIDOS" }); }
    rotulos.forEach(function (l) { D.textoLivre(l.p, l.t, T.nota * 0.85, A2, { passo: 0.6 }); });
    D.texto(gx0, py0 + ph + 5, "ESCALA H 1:" + escH + " · V 1:" + escV + " (EXAGERO " + fm(escH / escV, 0) + "x) · LINHA GROSSA = PROJETO · LINHA FINA CINZA = TERRENO NATURAL · TRAÇO = NA · HACHURA = ÁGUA", T.nota * 0.85, {});
    return "H 1:" + escH + " V 1:" + escV;
  }
  function folhaCortes(c) {
    var I = IT(), g = c.d.res.g, rc = I.retasDeCorte(g), area = c.geo.area, h2 = (area.h - 8) / 2;
    var e1 = desenharCorte(c, area.y + 2, h2, "A", rc.longitudinal[0], rc.longitudinal[1]);
    var e2 = desenharCorte(c, area.y + 2 + h2 + 4, h2, "B", rc.transversal[0], rc.transversal[1]);
    return { escala: e1 === e2 ? e1 : "A: " + e1 + " / B: " + e2 };
  }
  function folhaQuadro(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, area = geo.area, y = area.y + 10, pg = c.pagina;
    D.texto(area.x + 4, y, "QUADROS DO TANQUE — " + pg.titulo + (pg.n > 1 ? " (" + pg.i + "/" + pg.n + ")" : ""), T.titulo, { peso: 0.3 }); y += 8;
    D.tabela(area.x + 4, y, pg.cols, pg.linhas, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    return { escala: "—" };
  }
  function paginas(d) {
    var res = d.res, out = [], P = 34, vo = res.volumes, ag = res.agua;
    function pagina(titulo, cols, linhas) { var n0 = Math.max(1, Math.ceil(linhas.length / P)), k; for (k = 0; k < n0; k++) out.push({ titulo: titulo, cols: cols, linhas: linhas.slice(k * P, (k + 1) * P), i: k + 1, n: n0 }); }
    pagina("CURVA COTA x ÁREA x VOLUME", [{ t: "COTA (m)", w: 40 }, { t: "PROFUNDIDADE NO DRENO (m)", w: 70 }, { t: "ÁREA DO ESPELHO (m2)", w: 70 }, { t: "VOLUME (m3)", w: 60 }], res.curva.map(function (p) { return [fm(p.h, 3), fm(p.h - res.g.cotaFundo, 2), fm(p.A, 1), fm(p.V, 1)]; }));
    var L = [["ESCAVAÇÃO (CORTE" + (vo.vegetalNoCorte > 0 ? " SEM A CAMADA VEGETAL" : "") + ")", "m3", fm(vo.escavacao != null ? vo.escavacao : vo.corte, 1)], ["ATERRO DO DIQUE", "m3", fm(vo.aterro, 1)], ["Fh", "", fm(vo.fh, 3)], ["SALDO (ESCAVAÇÃO - Fh x ATERRO)", "m3", fm(vo.saldo, 1)], ["SITUAÇÃO", "", vo.situacao.toUpperCase()],
      ["ÁREA DE INTERVENÇÃO", "m2", fm(vo.areaIntervencao, 1)], ["ESPELHO NO NA", "m2", fm(ag.espelho, 1)], ["VOLUME NO NA", "m3", fm(ag.volume, 1)], ["VOLUME ATÉ A CRISTA", "m3", fm(ag.volumeAteCrista, 1)], ["PROFUNDIDADE MÁXIMA / MÉDIA", "m", fm(ag.profMax, 2) + " / " + fm(ag.profMedia, 2)]];
    res.quantitativos.forEach(function (q) { L.push([q.descricao.toUpperCase(), q.un, fm(q.qtd, 2)]); });
    pagina("VOLUMES E QUANTITATIVOS", [{ t: "ITEM", w: 190 }, { t: "UN", w: 20 }, { t: "QUANTIDADE", w: 70 }], L);
    var T2 = [];
    if (d.encher && d.encher.ok && d.encher.enche !== false) T2.push(["ENCHER", "Q " + fm(d.encher.Q, 2) + " L/s", fm(d.encher.horas, 1) + " h (" + fm(d.encher.dias, 2) + " dias)" + (d.encher.perdasMmDia == null ? " — MÍNIMO, SEM PERDAS" : "")]);
    else T2.push(["ENCHER", "—", d.encher && (d.encher.aviso || d.encher.motivo) || "PENDENTE: informe a vazão de abastecimento"]);
    var c = d.chuva; if (c && c.ok) { T2.push(["CHUVA", fm(c.chuvaMm, 1) + " mm em " + fm(c.duracaoMin, 0) + " min", "BACIA " + fm(c.bacia.areaHa * 1e4, 0) + " m2; ENTRA " + fm(c.vindoDaBacia + c.chuvaDiretaNoEspelho, 1) + " m3; NÍVEL MÁX " + fm(c.nivelMax, 2) + " m; " + (c.passaDaCrista ? "TRANSBORDA" : (c.passaDoExtravasor ? "PASSA DO EXTRAVASOR (" + fm(c.extravasado, 1) + " m3)" : "NÃO PASSA DO EXTRAVASOR")) ]); } else T2.push(["CHUVA", "—", c && c.motivo ? c.motivo.toUpperCase() : "PENDENTE"]);
    var e = d.extravasor; if (e && e.ok) T2.push(["EXTRAVASOR", "Q " + fm(e.Q, 3) + " m3/s", (e.vertedorDimensionado ? "L MÍN " + fm(e.vertedorDimensionado.L, 2) + " m p/ CARGA " + fm(e.vertedorDimensionado.cargaMax, 2) + " m" : "") + (e.tubo ? "; TUBO DN " + fm(e.tubo.diam * 1000, 0) + " mm" : "")]); else T2.push(["EXTRAVASOR", "—", e && e.motivo ? e.motivo.toUpperCase() : "PENDENTE"]);
    pagina("TESTES DE ÁGUA", [{ t: "TESTE", w: 50 }, { t: "DADO", w: 90 }, { t: "RESULTADO", w: 190 }], T2);
    return out;
  }
  function notas(d, c) {
    var pend = [], res = d.res;
    arr(res.pendencias).concat(arr(res.avisos), arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (!txt(d.par && d.par.fonteCriterio).trim()) pend.push({ t: "Fonte dos critérios (talude, crista, borda livre, declividade do fundo) não informada.", cor: VERMELHO });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Cuba escavada com contorno convexo informado como base do talude interno; fundo plano inclinado para o dreno; taludes por planos (cantos em quina); dique de aterro onde o terreno fica abaixo da crista.",
        "Superfície de projeto = min(B, max(T, D')); volumes de corte e aterro exatos sobre a triangulação do terreno (mesmo princípio da terraplenagem, INF-2). Compensação = corte - Fh x aterro.",
        "Cotas em metros. NA = nível d'água operacional; borda livre = distância do NA à crista (Embrapa, 2015, p. 22).",
        "Critérios (talude, crista, borda livre, declividade do fundo) são dados do projetista com a fonte no memorial; faixas da Embrapa (2013, Tabela 3, p. 124; 2015, p. 17) podem ser oferecidas, não são impostas.",
        "Estabilidade dos taludes, percolação pelo dique e segurança de barragem NÃO verificadas.",
        "Escalas declaradas em cada folha." ] },
      { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendências registradas."] }
    ];
  }
  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
    if (!d || !d.res || !d.res.ok) return { ok: false, folhas: [], avisos: ["Sem resultado de cálculo do tanque: calcule antes de gerar as pranchas."] };
    if (!d.S || !d.S.ok) return { ok: false, folhas: [], avisos: ["Sem superfície do terreno."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho, pgs = paginas(d);
    var defs = [{ id: "planta", titulo: "PLANTA DO TANQUE ESCAVADO", fn: function (c) { return folhaPlanta(Object.assign({}, c, { avisos: avisos })); } }, { id: "cortes", titulo: "CORTES A-A E B-B", fn: function (c) { return folhaCortes(Object.assign({}, c, { avisos: avisos })); } }];
    pgs.forEach(function (pg, i) { defs.push({ id: "quadro" + (i + 1), titulo: "QUADROS DO TANQUE", fn: function (c) { return folhaQuadro(Object.assign({}, c, { pagina: pg })); } }); });
    var codigo = txt(opcoes.codigo).trim() || "TANQUE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, d: d, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "tanque", nome: "Tanque escavado", formato: formato, orientacao: "paisagem", origem: "tanque",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO TANQUE ESCAVADO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-TAN-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfTanquePranchas = { VERSAO: 1, gerar: gerar };
  global.InfTanquePranchas = InfTanquePranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfTanquePranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
