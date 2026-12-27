/* =====================================================================
 * infcontpranchas.js — PRANCHAS DA CONTENÇÃO / TALUDE (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável). Mesmo caminho do bueiro (js/infbueiropranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saída em SVG por folha. Texto nenhum nasce sobre outro.
 *   InfContPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos }
 *   d: { cont: elemento de InfCont.resolver (com .op e ._g), analise?, muro? (InfContMuro.verificar), sug? }
 *   FOLHAS (A1 paisagem): 1 SEÇÃO (terreno existente e de projeto, camadas, N.A., sobrecarga, muro, CÍRCULO CRÍTICO e FS); 2 MURO (seção cotada e diagrama de empuxo, forças e verificações); 3 QUADRO (dados, FS, quantitativos, sugestões).
 * ⚠ FS mínimos, γ do muro, δ da base e σ adm são premissas do projetista: sem eles a folha escreve PENDENTE (nunca um número de memória).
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
  var VERMELHO = "#c00000", SER = [20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 750, 1000], MET = { gravidade: "GRAVIDADE", flexao: "FLEXAO (L/T)", gabiao: "GABIAO" };
  function pegar(d) {
    var C = dep("InfCont", "./infcont.js"), Mu = dep("InfContMuro", "./infcontmuro.js"), Es = dep("InfContEstab", "./infcontestab.js"), el = d.cont, o = el.op, an = d.analise || C.analisar(o), mv = d.muro || null;
    if (!mv && o.muro && Mu) mv = Mu.verificar(C.muroEfetivo(o), C.contexto(o));
    return { C: C, Mu: Mu, Es: Es, el: el, o: o, an: an, mv: mv, P: Es.perfilDe(C.perfilAnalise(o)), Pe: Es.perfilDe(o.perfilExist) };
  }

  /* ---------------- SEÇÃO COM CÍRCULO CRÍTICO ---------------- */
  function folhaSecao(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, S = c.S, o = S.o, g = S.el._g, i;
    D.texto(area.x + 4, area.y + 8, "SECAO DE ANALISE " + txt(S.el.nome).toUpperCase() + " - TALUDE E CIRCULO CRITICO", T.titulo, { peso: 0.3 });
    var an = S.an, M = an.M || null, metodo = o.metodo === "fellenius" ? "fellenius" : "bishop", r = an.ok ? an[metodo] : null, cir = r && r.circulo;
    var vv = S.C.janelaVista(o, an, S.el) || { x0: S.P.xmin, x1: S.P.xmax, y0: Math.min.apply(null, S.P.Y), y1: Math.max.apply(null, S.P.Y) }, xmin = vv.x0, xmax = vv.x1, ymin = vv.y0, ymax = vv.y1;
    var W = Math.max(xmax - xmin, 1), H = Math.max(ymax - ymin, 1), bx0 = area.x + 24, by0 = area.y + 16, bw = area.w - 24 - 70, bh = area.h - 16 - 40, esc0 = SER[SER.length - 1];
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= bw - 8 && H * 1000 / SER[i] <= bh - 14) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = bx0 + (bw - W * k) / 2, oy = by0 + bh - 6 - (bh - 12 - H * k) / 2;
    function P(x, y) { return [ox + (x - xmin) * k, oy - (y - ymin) * k]; }
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    var area4 = [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1];
    /* camadas: linhas horizontais finas com o nome na ponta direita, ancoradas abaixo do terreno */
    var cam = arr(o.camadas), gy = [];
    cam.forEach(function (cm, j) { if (j > 0 && fin(cm.topo) && cm.topo > ymin && cm.topo < ymax) { var a = P(xmin, cm.topo), b = P(xmax, cm.topo); D.linha(a[0], a[1], b[0], b[1], "MET-FINA", ' stroke-dasharray="3 1.5"'); gy.push([cm, cm.topo]); } });
    cam.forEach(function (cm, j) { var top = j === 0 ? Math.min(ymax, ymax) : cm.topo, bot = j + 1 < cam.length ? cam[j + 1].topo : ymin; if (!fin(top) || !fin(bot)) return; var ym = (Math.min(top, ymax) + Math.max(bot, ymin)) / 2, pp = P(xmax, ym); D.textoLivre([pp[0] - 4, pp[1]], txt(cm.nome || ("CAMADA " + (j + 1))).toUpperCase() + " g " + fm(cm.gamma, 1) + " c " + fm(cm.c, 1) + " f " + fm(cm.phi, 1), T.nota * 0.72, area4, { passo: 0.5, al: "D" }); });
    if (o.fundo != null) { var fa = P(xmin, o.fundo), fb = P(xmax, o.fundo); D.linha(fa[0], fa[1], fb[0], fb[1], "MET-FINA"); D.textoLivre([fa[0] + 22, fa[1] - 2], "FUNDO DO MODELO " + fm(o.fundo, 2), T.nota * 0.72, area4, { passo: 0.5 }); }
    /* terreno existente (contexto) e projeto */
    function recP(flat) { var r0 = S.C.recorte(flat, xmin, xmax), pl = [], q; for (q = 0; q + 1 < r0.length; q += 2) pl.push(P(r0[q], r0[q + 1])); return pl; }
    var pe = recP(o.perfilExist); if (pe.length > 1) D.poli(pe, "MET-CONTEXTO", false);
    var pp0 = recP(S.C.perfilAnalise(o)); if (pp0.length > 1) D.poli(pp0, "MET-PRINCIPAL", false);
    /* N.A. piezométrico */
    if (o.agua && o.agua.modo === "piezo" && arr(o.agua.pts).length >= 4) { var pw = recP(o.agua.pts); if (pw.length > 1) D.poli(pw, "MET-FINA", false, ' stroke-dasharray="2 1"'); if (pw.length > 1) D.textoLivre([pw[0][0] + 6, pw[0][1] - 3], "NIVEL D'AGUA (LINHA PIEZOMETRICA)", T.nota * 0.72, area4, { passo: 0.5 }); }
    /* sobrecarga */
    arr(o.sobrecarga).forEach(function (sv) { var a = P(sv.x0, S.Es.yEm(S.P, sv.x0, true) || ymax), b = P(sv.x1, S.Es.yEm(S.P, sv.x1, true) || ymax); D.linha(a[0], a[1] - 6, b[0], b[1] - 6, "MET-SECUNDARIO"); D.textoLivre([(a[0] + b[0]) / 2, a[1] - 9], "q = " + fm(sv.q, 1) + " kPa", T.nota * 0.72, area4, { passo: 0.5 }); });
    /* muro */
    (g.partes || []).forEach(function (p) { D.poli(p.poly.map(function (q) { return P(q[0], q[1]); }), "MET-PRINCIPAL", true); });
    /* círculo crítico */
    if (cir) {
      var N = 80, arc = S.Es.superficie(r, N).map(function (q) { return P(q[0], q[1]); });   /* o arco e, se houver, a trinca vertical até o terreno */
      D.poli(arc, "MET-EIXO", false);
      var cc = P(cir.xc, cir.yc), ba = arc[0], bb = arc[arc.length - 1];
      if (cc[1] > by0 + 2) { D.circ(cc[0], cc[1], 1, "MET-EIXO"); D.linha(cc[0], cc[1], arc[Math.round(N / 2)][0], arc[Math.round(N / 2)][1], "MET-FINA", ' stroke-dasharray="1.5 1"'); }
      D.textoLivre([(ba[0] + bb[0]) / 2, Math.max.apply(null, arc.map(function (q) { return q[1]; })) + 6], "CIRCULO CRITICO - " + (metodo === "bishop" ? "BISHOP SIMPLIFICADO" : "FELLENIUS") + " - R = " + fm(cir.R, 2) + " M - FS = " + fm(r.FS, 3) + (r.trinca ? " - TRINCA DE TRACAO " + fm(r.trinca.z, 2) + " M" + (o.premissas && o.premissas.trinca === "agua" ? " CHEIA D'AGUA" : "") : ""), T.nota * 0.85, area4, { passo: 0.6 });
    }
    /* quadro de FS */
    var ty = area.y + area.h - 32, cols = [{ t: "METODO", w: 70 }, { t: "FS", w: 24 }, { t: "FS MINIMO", w: 34 }, { t: "SITUACAO", w: 60 }];
    function sit(FS) { return o.premissas && fin(o.premissas.fsTalude) ? (FS >= o.premissas.fsTalude ? "ATENDE" : "NAO ATENDE") : "SEM CRITERIO"; }
    D.tabela(area.x + 4, ty, cols, ["bishop", "fellenius"].map(function (kk) { var rr = an[kk]; return [(kk === metodo ? "* " : "") + (kk === "bishop" ? "BISHOP SIMPLIFICADO" : "FELLENIUS"), rr && rr.ok ? fm(rr.FS, 3) : "PENDENTE", o.premissas && fin(o.premissas.fsTalude) ? fm(o.premissas.fsTalude, 2) : "PENDENTE", rr && rr.ok ? sit(rr.FS) : "-"]; }), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    D.texto(area.x + 4, by0 + bh + 4, "ESCALA 1:" + esc0 + " - COTAS EM METROS - CINZA = TERRENO EXISTENTE - CHEIO = PERFIL ANALISADO - TRACEJADA = LIMITE DE CAMADA - * = METODO DE DESTAQUE - g kN/M3, c kPA, f GRAUS", T.nota * 0.85, {});
    if (!an.ok) D.texto(area.x + 4, ty - 4, "SEM RESULTADO DE ESTABILIDADE: " + txt(arr(an.pendencias).join(" ")).toUpperCase().slice(0, 150), T.nota, { cor: VERMELHO });
    return { escala: "1:" + esc0 };
  }

  /* ---------------- MURO COTADO E DIAGRAMA DE EMPUXO ---------------- */
  function folhaMuro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, S = c.S, o = S.o, mv = S.mv, g = S.el._g;
    D.texto(area.x + 4, area.y + 8, "MURO DE CONTENCAO " + (o.muro ? MET[o.muro.tipo] : "") + " - SECAO COTADA E EMPUXO", T.titulo, { peso: 0.3 });
    if (!o.muro || !mv || !mv.ok) { D.texto(area.x + 10, area.y + 24, "SEM MURO VERIFICADO NESTA SECAO" + (mv && mv.pendencias ? ": " + txt(mv.pendencias.join(" ")).toUpperCase().slice(0, 160) : ""), T.nota, { cor: VERMELHO }); return { escala: "-" }; }
    var G = mv.geometria, half = area.w / 2 - 14, bx0 = area.x + 12, by0 = area.y + 18, bh = area.h - 18 - 70, W = G.B + 2, H = G.H + 1.2, esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= half - 24 && H * 1000 / SER[i] <= bh) { esc0 = SER[i]; break; }
    var k = 1000 / esc0, ox = bx0 + 14, oy = by0 + (bh + G.H * k) / 2 - 6;   /* o grupo (muro + diagrama) fica no meio da altura útil */
    function Pm(x, y) { return [ox + x * k, oy - y * k]; }
    var a0 = Pm(-1, 0), a1 = Pm(G.B + 1, 0); D.linha(a0[0], a0[1], a1[0], a1[1], "MET-FINA");
    G.partes.forEach(function (p) { D.poli(p.poly.map(function (q) { return Pm(q[0], q[1]); }), p.tipo === "muro" ? "MET-PRINCIPAL" : "MET-FINA", true); });
    var areaP = [bx0, by0, bx0 + half, by0 + bh + 18];
    var pb0 = Pm(0, 0), pb1 = Pm(G.B, 0), pt0 = Pm(G.B, G.H);
    D.cota(pb0[0], pb0[1], pb1[0], pb1[1], 8, fm(G.B * 100, 0) + " (B)");
    D.cota(pb1[0], pb1[1], pt0[0], pt0[1], 10, fm(G.H * 100, 0) + " (H)");
    var m = o.muro;
    if (m.tipo === "gravidade") { var ta = Pm(G.B - (m.ar || 0) - m.tc, G.H), tb = Pm(G.B - (m.ar || 0), G.H); D.cota(ta[0], ta[1], tb[0], tb[1], -8, fm(m.tc * 100, 0) + " (topo)"); }
    if (m.tipo === "flexao") { var s0 = Pm(0, 0), s1 = Pm(0, m.tb); D.cota(s0[0], s0[1], s1[0], s1[1], -10, fm(m.tb * 100, 0) + " (sapata)"); }
    if (m.tipo === "gabiao") arr(m.degraus).forEach(function (dg, j) { var yb = 0, q; for (q = 0; q < j; q++) yb += m.degraus[q].h; var z0 = Pm(0, yb), z1 = Pm(0, yb + dg.h); D.cota(z0[0], z0[1], z1[0], z1[1], -10 - (j % 2) * 0, fm(dg.h * 100, 0)); });
    var mm = mv.forcas, pe0 = Pm(G.B, mv.empuxo.yE);
    D.linha(pe0[0] + 14, pe0[1], pe0[0] + 1, pe0[1], "MET-SECUNDARIO"); D.textoLivre([pe0[0] + 16, pe0[1]], "Eh = " + fm(mv.empuxo.Eh, 1) + " kN/M (y = " + fm(mv.empuxo.yE, 2) + ")", T.nota * 0.8, areaP, { passo: 0.5 });
    D.textoLivre([bx0 + half / 2, oy + 14], "SECAO DO MURO - ESCALA 1:" + esc0 + " - MEDIDAS EM CM - CORPO DO MURO = TRACO CHEIO, SOLO SOBRE O CALCANHAR = FINO", T.nota * 0.85, areaP, { passo: 0.5 });
    /* diagrama de empuxo à direita */
    var dg = arr(mv.empuxo.diagrama), dx0 = area.x + area.w / 2 + 14, dw = half - 20, smax = 1;
    dg.forEach(function (q) { smax = Math.max(smax, (q.sEf || 0) + (q.u || 0)); });
    var Hd = mv.empuxo.H || G.H, kz = k, dy0 = oy - Hd * k, dh = Hd * k, kx = Math.min(dw - 60, 70) / smax;   /* mesma escala vertical do muro; a tensão máxima ocupa 70 mm no papel */
    function Pd(z, s) { return [dx0 + 20 + s * kx, dy0 + z * kz]; }
    var l0 = Pd(0, 0), l1 = Pd(Hd, 0); D.linha(l0[0], l0[1], l1[0], l1[1], "MET-PRINCIPAL");
    var poly = [Pd(0, 0)]; dg.forEach(function (q) { poly.push(Pd(q.z, Math.max(0, (q.sEf || 0)) + (q.u || 0))); }); poly.push(Pd(Hd, 0));
    if (dg.length) D.poli(poly, "MET-SECUNDARIO", true);
    var areaD = [dx0, by0, area.x + area.w - 8, by0 + bh + 18];
    D.textoLivre([dx0 + 30, dy0 - 2], "z = 0", T.nota * 0.75, areaD, { passo: 0.5 }); D.textoLivre([dx0 + 30, dy0 + dh + 6], "z = " + fm(Hd, 2) + " M (BASE)", T.nota * 0.75, areaD, { passo: 0.5 });
    var last = dg.length ? dg[dg.length - 1] : null; if (last) { var pl = Pd(last.z, (last.sEf || 0) + (last.u || 0)); D.textoLivre([pl[0] + 6, pl[1] - 4], "s'h + u = " + fm((last.sEf || 0) + (last.u || 0), 1) + " kPa", T.nota * 0.75, areaD, { passo: 0.5 }); }
    D.textoLivre([dx0 + dw / 2, oy + 14], "DIAGRAMA DE EMPUXO (" + (mv.teoria === "coulomb" ? "COULOMB" : "RANKINE") + ", ATIVO) - kPa - RESULTANTE Eh " + fm(mv.empuxo.Eh, 1) + " Ev " + fm(mv.empuxo.Ev, 1) + " Ew " + fm(mv.empuxo.Ew, 1) + " kN/M", T.nota * 0.85, areaD, { passo: 0.5 });
    /* verificações */
    var t = mv.tombamento, ds = mv.deslizamento, b = mv.base, y = area.y + area.h - 44;
    function s2(x) { return x === true ? "ATENDE" : (x === false ? "NAO ATENDE" : "SEM CRITERIO"); }
    D.tabela(area.x + 4, y, [{ t: "VERIFICACAO", w: 110 }, { t: "FS / VALOR", w: 40 }, { t: "MINIMO", w: 34 }, { t: "SITUACAO", w: 46 }],
      [["TOMBAMENTO (EM TORNO DO PE)", fm(t.FS, 2), t.min != null ? fm(t.min, 2) : "PENDENTE", s2(t.ok)], ["DESLIZAMENTO NA BASE", fm(ds.FS, 2), ds.min != null ? fm(ds.min, 2) : "PENDENTE", s2(ds.ok)],
        ["TENSAO MAXIMA NA BASE (kPa, " + (b.ladoMax === "calcanhar" ? "CALCANHAR" : "PE") + ") - e = " + fm(b.e, 2) + " M" + (b.nucleo ? "" : " - FORA DO NUCLEO"), fm(b.sigMax, 1), b.sigAdm != null ? fm(b.sigAdm, 1) : "PENDENTE", s2(b.ok)]], { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    return { escala: "1:" + esc0 };
  }

  /* ---------------- QUADRO ---------------- */
  function folhaQuadro(c) {
    var D = c.D, T = c.E.T, area = c.geo.area, S = c.S, o = S.o, an = S.an, q = S.el.quantitativos || {}, y = area.y + 10, pr = o.premissas || {};
    D.texto(area.x + 4, y, "QUADRO DA CONTENCAO " + txt(S.el.nome).toUpperCase(), T.titulo, { peso: 0.3 }); y += 8;
    var lin = [["METODO DE ESTABILIDADE", o.metodo === "fellenius" ? "FELLENIUS (ORDINARIO)" : "BISHOP SIMPLIFICADO"], ["FS DO TALUDE (CIRCULO CRITICO)", an.ok ? fm(an.FS, 3) : "PENDENTE"], ["FS MINIMO (PREMISSA DO PROJETISTA)", pr.fsTalude != null ? fm(pr.fsTalude, 2) + " - " + txt(pr.fonteFS || "FONTE NAO INFORMADA").toUpperCase() : "PENDENTE"],
      ["NBR 11682", "NAO ESTA NA BIBLIOTECA: FS MINIMO = FONTE NAO CONFERIDA"], ["PERFIL ANALISADO", arr(o.perfilProj).length >= 4 ? "PROJETO" : "TERRENO EXISTENTE"], ["COMPRIMENTO DO TRECHO", o.comprimento ? fm(o.comprimento, 1) + " M" : "NAO INFORMADO (QUANTITATIVOS POR METRO)"]];
    D.tabela(area.x + 4, y, [{ t: "ITEM", w: 90 }, { t: "VALOR", w: 160 }], lin, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + lin.length * 5 + 6;
    var qq = [["CORTE (m3/m)", fm(q.corteM2, 2)], ["ATERRO (m3/m)", fm(q.aterroM2, 2)]]; if (q.muro) { qq.push(["MURO " + (MET[q.muro.tipo] || "") + " - AREA DA SECAO (m2 = m3/m)", fm(q.muro.area, 2)]); qq.push(["CONCRETO (m3/m)", fm(q.muro.concretoM3m, 2)]); qq.push(["GABIAO (m3/m)", fm(q.muro.gabiaoM3m, 2)]); qq.push(["FORMA (m2/m)", fm(q.muro.formaM2m, 2)]); }
    qq.push(["CODIGOS SINAPI", "TODOS PENDENTES (VINCULAR NO ORCAMENTO)"]);
    D.tabela(area.x + 4, y, [{ t: "QUANTITATIVO", w: 90 }, { t: "QUANTIDADE", w: 160 }], qq, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 5 }); y += 6 + qq.length * 5 + 6;
    var sg = c.d.sug; if (sg && sg.ok && arr(sg.opcoes).length) {
      D.texto(area.x + 4, y, "SUGESTOES PARA FS ABAIXO DO MINIMO (PRE-DIMENSIONAMENTO)", T.nota, { peso: 0.2 }); y += 5;
      D.tabela(area.x + 4, y, [{ t: "OPCAO", w: 140 }, { t: "FS", w: 24 }, { t: "ATENDE", w: 24 }, { t: "VOLUME m3/m", w: 34 }, { t: "CUSTO", w: 40 }], sg.opcoes.map(function (x) { return [txt(x.titulo).toUpperCase().slice(0, 62), x.FS != null ? fm(x.FS, 3) : "-", x.atende ? "SIM" : "NAO", fm(x.volume, 2), x.custo && x.custo.total != null ? "R$ " + fm(x.custo.total, 2) : "PENDENTE"]; }), { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5 });
    }
    return { escala: "-" };
  }

  function notas(d, c) {
    var pend = [];
    arr(c.pendencias).concat(arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Estabilidade do talude por fatias, superficie circular, metodo declarado no quadro (Fellenius ou Bishop simplificado); busca do circulo critico em grade de centros e raios com refino. Trinca de tracao no topo do solo coesivo: " + (d && d.cont && d.cont.op && d.cont.op.premissas && d.cont.op.premissas.trinca === "nao" ? "nao considerada, por escolha do projetista." : "considerada, com profundidade por Rankine."),
        "Parametros do solo (peso especifico, coesao e angulo de atrito efetivos) informados pelo projetista; a sondagem so da profundidade e o nome da camada.",
        "FS minimos, peso especifico do muro, atrito da base e tensao admissivel sao premissas do projetista. A NBR 11682 nao esta na biblioteca da RA: fonte nao conferida.",
        "Empuxo de Rankine ou Coulomb (ativo), sem tracao; sobrecarga uniforme; nivel d'agua informado. Sem sismo e sem subpressao na base.",
        "Quantitativos sem codigo SINAPI escolhido: vao ao orcamento como PENDENTES. Cotas em metros." ] },
      { titulo: "PENDENCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) nao carregado."] };
    if (!d || !d.cont || !d.cont.op || !d.cont._g) return { ok: false, folhas: [], avisos: ["Sem secao de contencao resolvida: crie a secao antes de gerar as pranchas."] };
    var S = pegar(d), formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var defs = [{ id: "secao", titulo: "SECAO E CIRCULO CRITICO", fn: folhaSecao }, { id: "muro", titulo: "MURO COTADO E EMPUXO", fn: folhaMuro }, { id: "quadro", titulo: "QUADRO DA CONTENCAO", fn: folhaQuadro }];
    var codigo = txt(opcoes.codigo).trim() || "CONTENCAO", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var Dz = new Desenho(E, null), c = { D: Dz, E: E, geo: geo, d: d, S: S, avisos: avisos, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); Dz.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: Dz, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var pend = S.el.pendencias.concat(S.an.pendencias || []);
    var blocos = notas(d, { pendencias: pend, avisos: avisos });
    var pr = Pr.normalizar({ id: "contencao", nome: "Contencao", formato: formato, orientacao: "paisagem", origem: "contencao",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSAO INICIAL - PROJETO DA CONTENCAO", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-CNT-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos };
  }
  var InfContPranchas = { VERSAO: 1, gerar: gerar };
  global.InfContPranchas = InfContPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
