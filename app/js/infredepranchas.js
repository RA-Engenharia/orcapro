/* =====================================================================
 * infredepranchas.js — PRANCHAS DA REDE DE AGUA (INF-8, NativBIM Infra). Motor PURO (ES5, Node-testavel).
 * Mesmo caminho das pranchas do eixo (js/infeixopranchas.js): o desenho do js/acopranchas.js (penas, letra RomanS), o carimbo RA do js/prancha.js INTOCADO e a saida em SVG por folha
 * (o PDF vetorial e do js/svgpdf.js). Texto nenhum nasce sobre outro: o desenho procura o lugar livre (D.textoLivre) e o teste confere as caixas.
 *
 *   InfRedePranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos, caminho }
 *   d: { nome, modelo (js/infrede.js), sim (InfRede.simular), criterio, terreno (function(x,z)->cota), S (superficie, para as curvas de nivel), prof (m, profundidade da vala/assentamento), caminho:[ids de no] (opcional), qto (InfRedeQto) }
 *   FOLHAS (A1 paisagem): 1 PLANTA DA REDE (diametros, comprimentos, no a no com cota e pressao minima do periodo, trechos e nos fora do criterio em vermelho tracejado, curvas de nivel);
 *   2 PERFIL de um caminho (terreno, geratriz da vala, linha piezometrica no instante da pior pressao, faixa de dados) — por padrao do reservatorio ate o no de menor pressao;
 *   3.. QUADROS (nos, trechos, quantitativos) paginados.
 * Pressao = envelope do periodo simulado (minimo e maximo). Criterios sem fonte entram nas notas como pendencia em vermelho.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000], SERV = [5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];

  /* envelope de resultados */
  function resumo(m, sim, crit) {
    var nos = arr(m.nos), tr = arr(m.trechos), i, k, R = { no: {}, tr: {} };
    crit = crit || {};
    for (i = 0; i < sim.nos.length; i++) { var pmn = Infinity, pmx = -Infinity, ti = 0; sim.passos.forEach(function (p, pi) { var v = p.pressao[i]; if (v == null) return; if (v < pmn) { pmn = v; ti = pi; } if (v > pmx) pmx = v; }); R.no[sim.nos[i]] = { pMin: isFinite(pmn) ? pmn : null, pMax: isFinite(pmx) ? pmx : null, tPior: ti, cota: nos[i].cota, idx: i }; }
    for (k = 0; k < sim.trechos.length; k++) { var q = 0, v = 0, j = 0; sim.passos.forEach(function (p) { if (Math.abs(p.vazao[k]) > q) q = Math.abs(p.vazao[k]); if (Math.abs(p.velocidade[k]) > v) v = Math.abs(p.velocidade[k]); if (p.gradiente[k] > j) j = p.gradiente[k]; }); R.tr[sim.trechos[k]] = { q: q, v: v, j: j, idx: k }; }
    /* INF-NBR: pMax e a pressao ESTATICA (nivel maximo menos a cota do no, sem demanda; NBR 12218:2017 5.3.1); se nao calculavel, vale a pressao maxima de servico do periodo */
    var Dm = global.InfRedeDim || (typeof require === "function" ? (function () { try { return require("./infrededim.js"); } catch (e) { return null; } })() : null);
    var temPMax = crit.pMax != null && crit.pMax !== "" && fin(Number(crit.pMax)), est = temPMax && Dm && Dm.pressaoMaxComFator ? Dm.pressaoMaxComFator(m, 0) : null;
    Object.keys(R.no).forEach(function (id) { var r = R.no[id], t = nos[r.idx]; r.pEstatica = est && est[id] != null ? est[id] : null; var pAlta = temPMax && (r.pEstatica != null ? r.pEstatica > Number(crit.pMax) + 1e-9 : r.pMax > Number(crit.pMax) + 1e-9); r.fora = (t.tipo === "juncao" || !t.tipo) && r.pMin != null && ((fin(Number(crit.pMin)) && crit.pMin !== "" && crit.pMin != null && r.pMin < Number(crit.pMin)) || pAlta); });
    Object.keys(R.tr).forEach(function (id) { var r = R.tr[id]; r.fora = (crit.velMax != null && crit.velMax !== "" && fin(Number(crit.velMax)) && r.v > Number(crit.velMax) + 1e-9) || (crit.jMax != null && crit.jMax !== "" && fin(Number(crit.jMax)) && r.j > Number(crit.jMax) + 1e-9); });
    return R;
  }
  /* caminho de montante: do no ate uma fonte, seguindo a maior vazao que entra no instante t */
  function caminhoAte(m, sim, noId, t) {
    var tr = arr(m.trechos), ps = sim.passos[t], ixT = {}, out = [noId], vis = {}, atual = noId, g = 0, tipo = {};
    arr(m.nos).forEach(function (x) { tipo[x.id] = x.tipo; });
    sim.trechos.forEach(function (id, k) { ixT[id] = k; }); vis[atual] = 1;
    while (g++ < 1000) {
      if (tipo[atual] && tipo[atual] !== "juncao") break;
      var melhor = null, qm = 0;
      tr.forEach(function (t2) { var q = ps.vazao[ixT[t2.id]], entra = (t2.para === atual && q > 0) || (t2.de === atual && q < 0); if (entra && Math.abs(q) > qm) { qm = Math.abs(q); melhor = t2; } });
      if (!melhor) break;
      atual = melhor.de === atual ? melhor.para : melhor.de;
      if (vis[atual]) break; vis[atual] = 1; out.push(atual);
    }
    return out.reverse();
  }

  function folhaPlanta(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, m = d.modelo, R = c.R, area = geo.area, B = BT();
    var nos = arr(m.nos), tr = arr(m.trechos), ix = {};
    nos.forEach(function (x, i) { ix[x.id] = i; });
    D.texto(area.x + 4, area.y + 8, "PLANTA DA REDE DE ÁGUA" + (/REDE DE [AÁ]GUA/.test(txt(d.nome).toUpperCase()) || !txt(d.nome) ? "" : " — " + txt(d.nome).toUpperCase()), T.titulo, { peso: 0.3 });
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 24, minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
    nos.forEach(function (p) { if (p.x < minx) minx = p.x; if (p.x > maxx) maxx = p.x; if (p.z < minz) minz = p.z; if (p.z > maxz) maxz = p.z; });
    var W = Math.max(maxx - minx, 1), H = Math.max(maxz - minz, 1), esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= bw - 50 && H * 1000 / SER[i] <= bh - 40) { esc0 = SER[i]; break; }
    if (W * 1000 / esc0 > bw - 50 || H * 1000 / esc0 > bh - 40) c.avisos.push("A rede não cabe na planta nem na menor escala da serie (1:" + esc0 + ").");
    var k = 1000 / esc0, ox = bx0 + (bw - W * k) / 2, oy = by0 + (bh - H * k) / 2;
    function PXY(x, z) { return [ox + (x - minx) * k, oy + (z - minz) * k]; }
    var caixa = [bx0, by0, bx0 + bw, by0 + bh];
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    if (d.S && d.S.ok && B && B.curvas) {
      var passo = Math.max(0.5, Math.round((d.S.zmax - d.S.zmin) / 20 * 2) / 2 || 1), TP = dep("InfTerraPranchas", "./infterrapranchas.js");
      var nSg = D.sg ? D.sg.length : -1;
      try { B.curvas(d.S, passo).forEach(function (cv) { var pts = cv.pts.map(function (q) { return PXY(q[0], q[1]); }); (TP && TP.recortar ? TP.recortar(pts, caixa) : [pts]).forEach(function (sg) { D.poli(sg, cv.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); c.passoCurvas = passo; } catch (e) { c.avisos.push("Curvas de nivel não desenhadas: " + (e && e.message ? e.message : e)); }
      if (nSg >= 0 && D.sg && D.sg.length >= nSg) D.sg.length = nSg;   /* as curvas de nivel sao fundo: nao empurram os rotulos da rede para longe do tubo */
    }
    var tmp = [];
    tr.forEach(function (t) {
      var a = nos[ix[t.de]], b = nos[ix[t.para]]; if (!a || !b) return;
      var pa = PXY(a.x, a.z), pb = PXY(b.x, b.z), r = R.tr[t.id], pend = r && r.fora;
      var cam = t.tipo === "bomba" || t.tipo === "valvula" ? "MET-SECUNDARIO" : (pend ? "MET-PEND" : "MET-PRINCIPAL");
      D.linha(pa[0], pa[1], pb[0], pb[1], cam);
      var mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2, dx = pb[0] - pa[0], dy = pb[1] - pa[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L;
      var rot = t.tipo === "bomba" ? "BOMBA " + t.id : (t.tipo === "valvula" ? "PRV " + t.id : "DN " + fm(t.diam, 0) + " · " + fm(t.comp, 1) + " m");
      tmp.push({ pref: [mx + nx * 2.4, my + ny * 2.4], t: rot, pend: pend });
      if (t.tipo === "tubo") { var ar = 2.2, ux = dx / L, uy = dy / L, r0 = r ? r.idx : null; /* seta do sentido da vazao no instante de pico */
        var fl = r0 != null ? (c.d.sim.passos[c.tPico] ? c.d.sim.passos[c.tPico].vazao[r0] : 0) : 0, sg = fl >= 0 ? 1 : -1;
        if (L > 12) { D.linha(mx - ux * ar * sg * 0.6, my - uy * ar * sg * 0.6, mx + ux * ar * sg * 0.6, my + uy * ar * sg * 0.6, "MET-FINA"); D.linha(mx + ux * ar * sg * 0.6, my + uy * ar * sg * 0.6, mx + ux * ar * sg * 0.6 - (ux + nx * 0.6) * 1.3 * sg, my + uy * ar * sg * 0.6 - (uy + ny * 0.6) * 1.3 * sg, "MET-FINA"); D.linha(mx + ux * ar * sg * 0.6, my + uy * ar * sg * 0.6, mx + ux * ar * sg * 0.6 - (ux - nx * 0.6) * 1.3 * sg, my + uy * ar * sg * 0.6 - (uy - ny * 0.6) * 1.3 * sg, "MET-FINA"); }
      }
    });
    var nl = [];
    nos.forEach(function (p) {
      var q = PXY(p.x, p.z), r = R.no[p.id], isF = p.tipo && p.tipo !== "juncao";
      if (isF) { D.ret(q[0] - 2.2, q[1] - 2.2, 4.4, 4.4, "MET-PRINCIPAL"); D.circ(q[0], q[1], 1.2, "MET-PRINCIPAL"); }
      else D.circ(q[0], q[1], 1.1, r && r.fora ? "MET-PEND" : "MET-PRINCIPAL");
      var s1 = p.id + (isF ? (p.tipo === "tanque" ? " (TANQUE)" : " (RESERV.)") : ""), s2 = isF ? "CARGA " + fm(p.tipo === "tanque" ? p.cota + p.nivelIni : p.carga, 2) : "COTA " + fm(p.cota, 2) + " · P " + fm(r && r.pMin, 1);
      nl.push({ pref: [q[0] + 2.5, q[1] - 3.6], t: s1, pend: false }); nl.push({ pref: [q[0] + 2.5, q[1] + 3.4], t: s2, pend: r && r.fora });
    });
    tmp.concat(nl).forEach(function (l) { D.textoLivre(l.pref, l.t, T.nota * 0.8, [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1], { passo: 0.6, cor: l.pend ? VERMELHO : undefined }); });
    /* norte (z negativo = norte) e legenda */
    var nxn = bx0 + bw - 14, nyn = by0 + 22; D.linha(nxn, nyn, nxn, nyn - 14, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn - 2, nyn - 9, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn + 2, nyn - 9, "MET-PRINCIPAL"); D.texto(nxn, nyn + 5, "N", T.nota, { al: "C" });
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + esc0 + " · COTAS E COMPRIMENTOS EM METROS · P = PRESSÃO MÍNIMA DO PERÍODO (mca) · SETA = SENTIDO DA VAZÃO NA HORA DE MAIOR CONSUMO", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, "TRAÇO CHEIO = DENTRO DO CRITÉRIO · TRAÇO VERMELHO TRACEJADO = NÓ OU TRECHO FORA DO CRITÉRIO INFORMADO · CURVAS DE NÍVEL DO TERRENO EM CINZA", T.nota * 0.9, {});
    return { escala: "1:" + esc0 };
  }

  function folhaPerfil(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, m = d.modelo, R = c.R, sim = d.sim, area = geo.area, nos = arr(m.nos), ix = {}, tr = arr(m.trechos), i, j;
    nos.forEach(function (x, k) { ix[x.id] = k; });
    var cam = c.caminho, ps = sim.passos[c.tCaminho];
    D.texto(area.x + 4, area.y + 8, "PERFIL DO CAMINHO " + cam[0] + " → " + cam[cam.length - 1] + " — LINHA PIEZOMÉTRICA NA HORA DE MENOR PRESSÃO", T.titulo, { peso: 0.3 });
    /* trechos do caminho e distancias horizontais */
    var seg = [], acum = [0];
    for (i = 0; i + 1 < cam.length; i++) {
      var a = nos[ix[cam[i]]], b = nos[ix[cam[i + 1]]], t = tr.filter(function (x) { return (x.de === cam[i] && x.para === cam[i + 1]) || (x.para === cam[i] && x.de === cam[i + 1]); })[0];
      var dh = Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)); seg.push({ a: a, b: b, t: t, dh: dh }); acum.push(acum[i] + dh);
    }
    var Ltot = acum[acum.length - 1] || 1, gx0 = area.x + 34, gw = area.w - 34 - 8, py0 = area.y + 16, ph = 140;
    var escH = SER[SER.length - 1], terr = typeof d.terreno === "function" ? d.terreno : null, prof = fin(Number(d.prof)) ? Number(d.prof) : null;
    for (i = 0; i < SER.length; i++) if (Ltot * 1000 / SER[i] <= gw) { escH = SER[i]; break; }
    var kH = 1000 / escH, amostras = [], ymin = Infinity, ymax = -Infinity;
    seg.forEach(function (s, k) {
      var nsub = Math.max(2, Math.ceil(s.dh / Math.max(1, s.dh / 40)));
      for (var q = 0; q <= nsub; q++) { var f = q / nsub, x = s.a.x + (s.b.x - s.a.x) * f, z = s.a.z + (s.b.z - s.a.z) * f, yt = terr ? terr(x, z) : (s.a.cota + (s.b.cota - s.a.cota) * f); if (yt == null) yt = s.a.cota + (s.b.cota - s.a.cota) * f; amostras.push({ s: acum[k] + s.dh * f, y: yt }); if (yt < ymin) ymin = yt; if (yt > ymax) ymax = yt; }
    });
    cam.forEach(function (id, k) { var h = ps.carga[ix[id]]; if (h != null) { if (h > ymax) ymax = h; if (h < ymin) ymin = h; } if (prof != null && amostras.length) { var yg = nos[ix[id]].cota - prof; if (yg < ymin) ymin = yg; } });
    ymin = Math.floor(ymin - 1); ymax = Math.ceil(ymax + 1);
    var escV = SERV[SERV.length - 1]; for (i = 0; i < SERV.length; i++) if ((ymax - ymin) * 1000 / SERV[i] <= ph - 10) { escV = SERV[i]; break; }
    var kV = 1000 / escV;
    function PX(s, y) { return [gx0 + s * kH, py0 + ph - 5 - (y - ymin) * kV]; }
    D.ret(gx0, py0, gw, ph, "MET-TABELA");
    /* regua de cotas */
    var passoY = Math.max(1, Math.ceil((ymax - ymin) / 8)); for (var yy = ymin; yy <= ymax; yy += passoY) { var p0 = PX(0, yy); D.linha(gx0 - 2, p0[1], gx0, p0[1], "MET-FINA"); D.texto(gx0 - 3, p0[1], fm(yy, 0), T.nota * 0.8, { al: "D", meio: true }); }
    D.poli(amostras.map(function (a2) { return PX(a2.s, a2.y); }), "MET-CONTEXTO", false);
    if (prof != null) D.poli(amostras.map(function (a2) { return PX(a2.s, a2.y - prof); }), "MET-SECUNDARIO", false);
    var piez = cam.map(function (id, k) { var h = ps.carga[ix[id]]; return h == null ? null : PX(acum[k], h); }).filter(function (p) { return p; });
    if (piez.length > 1) D.poli(piez, "MET-PRINCIPAL", false);
    cam.forEach(function (id, k) {
      var x = gx0 + acum[k] * kH, h = ps.carga[ix[id]], yt = amostras.filter(function (a2) { return Math.abs(a2.s - acum[k]) < 1e-6; })[0];
      D.linha(x, py0 + 1, x, py0 + ph - 1, "MET-FINA");
      if (h != null) D.circ(x, PX(0, h)[1], 0.9, "MET-PRINCIPAL");
      D.textoLivre([x, py0 + 6 + (k % 3) * 5], id, T.nota * 0.85, [x - 14, py0 + 2, x + 14, py0 + ph - 2], { passo: 0.6 });
    });
    /* faixa de dados: tabela com uma coluna por no */
    var ty = py0 + ph + 8, cw = Math.min(40, Math.max(22, (area.w - 8 - 66) / Math.max(cam.length, 1))), cols = [{ t: "NÓ", w: 66 }].concat(cam.map(function (id) { return { t: id, w: cw }; }));
    function lin(rot, f) { return [rot].concat(cam.map(function (id, k) { return f(id, k); })); }
    var linhas = [
      lin("DISTÂNCIA ACUMULADA (m)", function (id, k) { return fm(acum[k], 1); }),
      lin("COTA DO TERRENO (m)", function (id) { return fm(nos[ix[id]].cota, 2); }),
      lin("COTA DA GERATRIZ INFERIOR DA VALA (m)", function (id) { return prof != null ? fm(nos[ix[id]].cota - prof, 2) : "—"; }),
      lin("COTA PIEZOMÉTRICA (m)", function (id) { var h = ps.carga[ix[id]]; return h == null ? "—" : fm(h, 2); }),
      lin("PRESSÃO NO INSTANTE (mca)", function (id) { var p = ps.pressao[ix[id]]; return p == null ? "—" : fm(p, 2); }),
      lin("PRESSÃO MÍN. / MÁX. DO PERÍODO (mca)", function (id) { var r = R.no[id]; return r && r.pMin != null ? fm(r.pMin, 1) + " / " + fm(r.pMax, 1) : "—"; }),
      ["TRECHO ATÉ O PRÓXIMO: DN (mm) · L (m)"].concat(cam.map(function (id, k) { var s = seg[k]; if (!s || !s.t) return ""; var r = R.tr[s.t.id]; return "DN " + fm(s.t.diam, 0) + " · " + fm(s.t.comp, 0) + " m"; })),
      ["VAZÃO (L/s) · VELOCIDADE (m/s)"].concat(cam.map(function (id, k) { var s = seg[k]; if (!s || !s.t) return ""; var r = R.tr[s.t.id]; return fm(Math.abs(ps.vazao[r.idx]), 2) + " · " + fm(Math.abs(ps.velocidade[r.idx]), 2); }))
    ];
    D.tabela(area.x + 4, ty, cols, linhas, { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    D.texto(area.x + 4, py0 + ph + 3.5, "ESCALA H 1:" + escH + " · V 1:" + escV + " (EXAGERO VERTICAL " + fm(escH / escV, 0) + "×) · LINHA CHEIA = LINHA PIEZOMÉTRICA · LINHA FINA CINZA = TERRENO · TRACEJADA = FUNDO DA VALA", T.nota * 0.85, {});
    return { escala: "H 1:" + escH + " V 1:" + escV };
  }

  function folhaQuadro(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, area = geo.area, y = area.y + 10, pg = c.pagina;
    D.texto(area.x + 4, y, "QUADROS DA REDE — " + pg.titulo + (pg.n > 1 ? " (" + pg.i + "/" + pg.n + ")" : ""), T.titulo, { peso: 0.3 }); y += 8;
    var tb = D.tabela(area.x + 4, y, pg.cols, pg.linhas, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    return { escala: "—" };
  }
  function paginas(d, R, opc) {
    var m = d.modelo, nos = arr(m.nos), tr = arr(m.trechos), sim = d.sim, out = [], P = 34;
    function pagina(titulo, cols, linhas) { var n0 = Math.max(1, Math.ceil(linhas.length / P)), k; for (k = 0; k < n0; k++) out.push({ titulo: titulo, cols: cols, linhas: linhas.slice(k * P, (k + 1) * P), i: k + 1, n: n0 }); }
    var ln = nos.map(function (p) { var r = R.no[p.id]; return [p.id, p.tipo === "tanque" ? "TANQUE" : (p.tipo === "reservatorio" ? "RESERVATÓRIO" : "JUNÇÃO"), fm(p.cota, 2), p.tipo && p.tipo !== "juncao" ? "—" : fm(p.demanda, 3), r && r.pMin != null ? fm(r.pMin, 2) : "—", r && r.pMax != null ? fm(r.pMax, 2) : "—", r && r.pMin != null ? fm(sim.passos[r.tPior].t / 3600, 1) + " h" : "—", r && r.fora ? "FORA DO CRITÉRIO" : ""]; });
    pagina("NÓS (PRESSÃO = ENVELOPE DO PERÍODO)", [{ t: "NÓ", w: 24 }, { t: "TIPO", w: 30 }, { t: "COTA (m)", w: 24 }, { t: "DEMANDA BASE (L/s)", w: 36 }, { t: "P MÍN. (mca)", w: 26 }, { t: "P MÁX. (mca)", w: 26 }, { t: "HORA DA P MÍN.", w: 30 }, { t: "SITUAÇÃO", w: 40 }], ln);
    var lt = tr.map(function (t) { var r = R.tr[t.id]; return [t.id, t.de, t.para, t.tipo === "bomba" ? "BOMBA" : (t.tipo === "valvula" ? "VÁLVULA " + (t.valvTipo || "") : "TUBO"), t.material || "—", t.tipo === "tubo" || t.tipo === "valvula" ? fm(t.diam, 0) : "—", t.tipo === "tubo" ? fm(t.comp, 1) : "—", t.tipo === "tubo" ? fm(t.rug, t.rug < 5 ? 3 : 0) : "—", fm(r.q, 2), fm(r.v, 2), t.tipo === "tubo" ? fm(r.j, 2) : "—", r.fora ? "V > MÁX." : ""]; });
    pagina("TRECHOS (VAZÃO E VELOCIDADE MÁXIMAS DO PERÍODO)", [{ t: "TRECHO", w: 22 }, { t: "DE", w: 20 }, { t: "PARA", w: 20 }, { t: "TIPO", w: 28 }, { t: "MATERIAL", w: 26 }, { t: "DN (mm)", w: 20 }, { t: "L (m)", w: 20 }, { t: "RUG.", w: 18 }, { t: "Q MÁX. (L/s)", w: 26 }, { t: "V MÁX. (m/s)", w: 24 }, { t: "J (m/km)", w: 20 }, { t: "SITUAÇÃO", w: 24 }], lt);
    if (d.qto && arr(d.qto.itens).length) pagina("QUANTITATIVOS (CHAVE ESTÁVEL · CÓDIGO SÓ COM CANDIDATO ÚNICO)", [{ t: "CHAVE", w: 56 }, { t: "DESCRIÇÃO", w: 120 }, { t: "UN", w: 14 }, { t: "QUANT.", w: 24 }, { t: "SITUAÇÃO", w: 28 }, { t: "CÓDIGO", w: 22 }],
      d.qto.itens.map(function (it) { return [it.chave, it.descricao, it.un, fm(it.qtd, 2), it.status || "PENDENTE", it.codigo || "—"]; }));
    return out;
  }

  function notas(d, opc, c) {
    var pend = [], crit = d.criterio || {}, T = global.InfRedeTabelas || dep("InfRedeTabelas", "./infredetabelas.js");
    (T ? T.pendenciasCriterio(crit) : []).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    arr(d.sim && d.sim.avisos).concat(arr(c.avisos), arr(d.pendencias)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (!(d.terreno || (d.S && d.S.ok))) pend.push({ t: "Sem superficie de terreno: cotas dos nos vem do modelo; perfil sem terreno amostrado.", cor: VERMELHO });
    if (!(fin(Number(d.prof)))) pend.push({ t: "Profundidade de assentamento não informada: geratriz da vala não desenhada.", cor: VERMELHO });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Rede resolvida pelo Método do Gradiente Global (Todini e Pilati, 1988; o mesmo algoritmo do EPANET 2.2), com perda de carga " + (d.modelo.opcoes && d.modelo.opcoes.formula === "DW" ? "Darcy-Weisbach (fator de atrito de Swamee-Jain)" : "Hazen-Williams") + ". Período simulado de " + fm((d.modelo.opcoes || {}).duracao || 0, 0) + " h.",
        "Pressão = carga hidráulica - cota do terreno no nó, em metros de coluna de água (mca). Valores de pressão nas pranchas: mínimo e máximo do período.",
        "Cotas, comprimentos e diâmetros em metros e milímetros; vazões em L/s; velocidades em m/s. Diâmetro = interno nominal da lista de projeto (conferir com o catálogo do fabricante).",
        "Critérios de pressão, velocidade e diâmetro: informados pelo projetista, com a fonte registrada no memorial; nenhum valor de norma foi assumido pelo programa.",
        "Escalas declaradas em cada folha. Traço vermelho tracejado = nó ou trecho fora do critério informado." ] },
      { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }
    ];
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
    if (!d || !d.modelo || !d.sim || !d.sim.ok || !arr(d.sim.passos).length) return { ok: false, folhas: [], avisos: ["Sem resultado de calculo da rede: calcule antes de gerar as pranchas."] };
    var m = d.modelo, sim = d.sim, R = resumo(m, sim, d.criterio), formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    /* instante de maior consumo: o de maior demanda total */
    var tPico = 0, dmax = -1; sim.passos.forEach(function (p, pi) { var s = 0; p.demanda.forEach(function (v, i) { if (v > 0) s += v; }); if (s > dmax) { dmax = s; tPico = pi; } });
    /* caminho do perfil */
    var cam = arr(d.caminho).length >= 2 ? d.caminho.map(String) : null, tCam = tPico, pior = null;
    if (!cam) {
      Object.keys(R.no).forEach(function (id) { var t = arr(m.nos)[R.no[id].idx]; if ((t.tipo === "juncao" || !t.tipo) && R.no[id].pMin != null && (!pior || R.no[id].pMin < R.no[pior].pMin)) pior = id; });
      if (pior) { tCam = R.no[pior].tPior; cam = caminhoAte(m, sim, pior, tCam); }
    }
    if (!cam || cam.length < 2) { avisos.push("Não foi possivel montar um caminho para o perfil."); cam = null; }
    var paginasQ = paginas(d, R, opcoes);
    var defs = [{ id: "planta", titulo: "PLANTA DA REDE DE ÁGUA", fn: function (c) { return folhaPlanta(Object.assign({}, c, { R: R, tPico: tPico, avisos: avisos })); } }];
    if (cam) defs.push({ id: "perfil", titulo: "PERFIL DO CAMINHO", fn: function (c) { return folhaPerfil(Object.assign({}, c, { R: R, caminho: cam, tCaminho: tCam, avisos: avisos })); } });
    paginasQ.forEach(function (pg, i) { defs.push({ id: "quadro" + (i + 1), titulo: "QUADROS DA REDE", fn: function (c) { return folhaQuadro(Object.assign({}, c, { pagina: pg })); } }); });
    var codigo = txt(opcoes.codigo).trim() || "REDE", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, d: d, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, opcoes, { avisos: avisos });
    var pr = Pr.normalizar({ id: "rede", nome: "Rede de agua", formato: formato, orientacao: "paisagem", origem: "rede",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DA REDE DE ÁGUA", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-AGU-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos, caminho: cam, resumo: R };
  }

  var InfRedePranchas = { VERSAO: 1, gerar: gerar, resumo: resumo, caminhoAte: caminhoAte };
  global.InfRedePranchas = InfRedePranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfRedePranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
