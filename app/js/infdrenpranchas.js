/* =====================================================================
 * infdrenpranchas.js - PRANCHAS DA DRENAGEM URBANA (INF-6, NativBIM Infra). Motor PURO (ES5, Node-testavel). Mesmo caminho do esgoto (js/infesgotopranchas.js):
 * desenho do js/acopranchas.js (penas, letra RomanS), carimbo RA do js/prancha.js INTOCADO, saida em SVG por folha (o PDF vetorial e do js/svgpdf.js). Texto nenhum nasce sobre outro.
 *   InfDrenPranchas.gerar(d, opcoes) -> { ok, folhas:[{ id, rotulo, numero, titulo, formato, escala, svg, caixas, area }], avisos, coletores }
 *   d: { nome, modelo (galeria), res (InfDrenGaleria.calcular), terreno (function(x,z)->cota), S (superficie), bacias:[{id,areaHa,poligono:[[x,z]]}], bocas:[{id,x,z,tipo,L,local}], qto, detencao:{puls} }
 *   FOLHAS (A1 paisagem): 1 PLANTA (bacias, bocas de lobo, PVs numerados com CT/CF/profundidade, secao, declividade e extensao de cada trecho, seta do sentido, trecho FORA do criterio em vermelho tracejado, curvas de nivel);
 *   PERFIS LONGITUDINAIS de cada coletor (terreno, galeria, PVs, cotas, profundidades, secao, declividade, vazao de projeto, tc, lamina e velocidade; mais de 12 PVs = varias folhas); QUADROS paginados.
 * Criterios sem fonte entram nas notas como pendencia em vermelho.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function Ar() { return dep("AcoPranchas", "./acopranchas.js"); }
  function PR() { return dep("Prancha", "./prancha.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function TP2() { return dep("InfTerraPranchas", "./infterrapranchas.js"); }
  function EG() { return dep("InfEsgoto", "./infesgoto.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n(v) { return fin(v) ? String(Math.round(v * 1000) / 1000) : "NaN"; }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fm(v, c) { return v != null && fin(Number(v)) ? (Math.round(Number(v) * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function secTxt(r) { return r && r.forma === "retangular" ? fm(r.B, 2) + " x " + fm(r.diam / 1000, 2) + " m" : "DN " + fm(r && r.diam, 0); }
  function dois(k) { return ("0" + k).slice(-2); }
  function hoje() { var dt = new Date(); return dois(dt.getDate()) + "/" + dois(dt.getMonth() + 1) + "/" + dt.getFullYear(); }
  var VERMELHO = "#c00000", SER = [100, 200, 250, 500, 750, 1000, 1500, 2000, 2500, 5000, 10000], SERV = [1, 2, 2.5, 5, 10, 20, 25, 50, 100, 200], MAXPV = 12;

  function folhaPlanta(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, m = d.modelo, res = d.res, area = geo.area, B = BT();
    var nos = arr(m.nos), tr = arr(m.trechos), ix = {};
    nos.forEach(function (x, i) { ix[x.id] = i; });
    D.texto(area.x + 4, area.y + 8, "PLANTA DA DRENAGEM PLUVIAL" + (txt(d.nome) && !/DRENAGEM/i.test(txt(d.nome)) ? " — " + txt(d.nome).toUpperCase() : ""), T.titulo, { peso: 0.3 });
    var bx0 = area.x + 4, by0 = area.y + 16, bw = area.w - 8, bh = area.h - 16 - 24, minx = Infinity, maxx = -Infinity, minz = Infinity, maxz = -Infinity;
    nos.forEach(function (p) { if (p.x < minx) minx = p.x; if (p.x > maxx) maxx = p.x; if (p.z < minz) minz = p.z; if (p.z > maxz) maxz = p.z; });
    var W = Math.max(maxx - minx, 1), H = Math.max(maxz - minz, 1), esc0 = SER[SER.length - 1], i;
    for (i = 0; i < SER.length; i++) if (W * 1000 / SER[i] <= bw - 50 && H * 1000 / SER[i] <= bh - 40) { esc0 = SER[i]; break; }
    if (W * 1000 / esc0 > bw - 50 || H * 1000 / esc0 > bh - 40) c.avisos.push("A rede não cabe na planta nem na menor escala da série (1:" + esc0 + ").");
    var k = 1000 / esc0, ox = bx0 + (bw - W * k) / 2, oy = by0 + (bh - H * k) / 2;
    function PXY(x, z) { return [ox + (x - minx) * k, oy + (z - minz) * k]; }
    var caixa = [bx0, by0, bx0 + bw, by0 + bh];
    D.ret(bx0, by0, bw, bh, "MET-TABELA");
    if (d.S && d.S.ok && B && B.curvas) {
      var passo = Math.max(0.5, Math.round((d.S.zmax - d.S.zmin) / 20 * 2) / 2 || 1), TP = dep("InfTerraPranchas", "./infterrapranchas.js"), nSg = D.sg ? D.sg.length : -1;
      try { B.curvas(d.S, passo).forEach(function (cv) { var pts = cv.pts.map(function (q) { return PXY(q[0], q[1]); }); (TP && TP.recortar ? TP.recortar(pts, caixa) : [pts]).forEach(function (sg) { D.poli(sg, cv.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); }); }); } catch (e) { c.avisos.push("Curvas de nível não desenhadas: " + (e && e.message ? e.message : e)); }
      if (nSg >= 0 && D.sg && D.sg.length >= nSg) D.sg.length = nSg;
    }
    arr(d.bacias).forEach(function (b) {
      var pl = arr(b.poligono).map(function (q) { return PXY(q[0], q[1]); }); if (pl.length < 3) return;
      (TP2() && TP2().recortar ? TP2().recortar(pl.concat([pl[0]]), caixa) : [pl.concat([pl[0]])]).forEach(function (sg) { D.poli(sg, "MET-HACHURA", false); });
    });
    var tmp = [];
    tr.forEach(function (t) {
      var a = nos[ix[t.de]], b = nos[ix[t.para]]; if (!a || !b) return;
      var pa = PXY(a.x, a.z), pb = PXY(b.x, b.z), r = res.trechos[String(t.id)], pend = r && r.fora;
      D.linha(pa[0], pa[1], pb[0], pb[1], pend ? "MET-PEND" : "MET-PRINCIPAL");
      var mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2, dx = pb[0] - pa[0], dy = pb[1] - pa[1], L = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / L, ny = dx / L, ux = dx / L, uy = dy / L, ar = 2.4;
      tmp.push({ pref: [mx + nx * 2.6, my + ny * 2.6], t: secTxt(r || t) + " · " + fm(t.decl * 100, 2) + " % · " + fm(r ? r.comp : t.comp, 1) + " m · Q " + fm(r ? r.qFim : null, 3), pend: pend });
      if (L > 12) { /* seta do sentido do escoamento (de montante para jusante) */
        D.linha(mx - ux * ar * 0.6, my - uy * ar * 0.6, mx + ux * ar * 0.6, my + uy * ar * 0.6, "MET-FINA");
        D.linha(mx + ux * ar * 0.6, my + uy * ar * 0.6, mx + ux * ar * 0.6 - (ux + nx * 0.6) * 1.4, my + uy * ar * 0.6 - (uy + ny * 0.6) * 1.4, "MET-FINA");
        D.linha(mx + ux * ar * 0.6, my + uy * ar * 0.6, mx + ux * ar * 0.6 - (ux - nx * 0.6) * 1.4, my + uy * ar * 0.6 - (uy - ny * 0.6) * 1.4, "MET-FINA");
      }
    });
    var nl = [];
    arr(d.bocas).forEach(function (b) {
      var q = PXY(b.x, b.z); D.ret(q[0] - 1.1, q[1] - 1.1, 2.2, 2.2, "MET-PRINCIPAL"); if (b.tipo === "grelha" || b.tipo === "combinada") { D.linha(q[0] - 1.1, q[1] - 1.1, q[0] + 1.1, q[1] + 1.1, "MET-FINA"); D.linha(q[0] + 1.1, q[1] - 1.1, q[0] - 1.1, q[1] + 1.1, "MET-FINA"); }
      nl.push({ pref: [q[0] + 1.8, q[1] + 2.6], t: b.id, pend: false });
    });
    nos.forEach(function (p) {
      var q = PXY(p.x, p.z), info = res.nos[String(p.id)], tipo = p.tipo || "pv";
      if (tipo === "exutorio") { D.ret(q[0] - 2.2, q[1] - 2.2, 4.4, 4.4, "MET-PRINCIPAL"); D.circ(q[0], q[1], 1.2, "MET-PRINCIPAL"); }
      else if (tipo === "til" || tipo === "tl") D.ret(q[0] - 1.3, q[1] - 1.3, 2.6, 2.6, "MET-PRINCIPAL");
      else { D.circ(q[0], q[1], 1.8, "MET-PRINCIPAL"); D.circ(q[0], q[1], 0.5, "MET-PRINCIPAL"); }
      nl.push({ pref: [q[0] + 2.8, q[1] - 3.8], t: p.id + (tipo === "exutorio" ? " (EXUTÓRIO)" : (tipo === "til" ? " (TIL)" : "")), pend: false });
      nl.push({ pref: [q[0] + 2.8, q[1] + 3.6], t: "CT " + fm(p.cota, 2) + " · CF " + fm(info.cotaFundoSaida, 2) + " · P " + fm(info.profundidade, 2), pend: false });
    });
    tmp.concat(nl).forEach(function (l) { D.textoLivre(l.pref, l.t, T.nota * 0.8, [bx0 + 1, by0 + 1, bx0 + bw - 1, by0 + bh - 1], { passo: 0.6, cor: l.pend ? VERMELHO : undefined }); });
    var nxn = bx0 + bw - 14, nyn = by0 + 22; D.linha(nxn, nyn, nxn, nyn - 14, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn - 2, nyn - 9, "MET-PRINCIPAL"); D.linha(nxn, nyn - 14, nxn + 2, nyn - 9, "MET-PRINCIPAL"); D.texto(nxn, nyn + 5, "N", T.nota, { al: "C" });
    var ly = by0 + bh + 6;
    D.texto(bx0, ly, "ESCALA 1:" + esc0 + " · COTAS EM METROS · Q EM M3/S · CT = COTA DO TERRENO · CF = COTA DO FUNDO (GERATRIZ INFERIOR) · P = PROFUNDIDADE DO PV · SETA = SENTIDO DO ESCOAMENTO", T.nota * 0.9, {});
    D.texto(bx0, ly + 7, "QUADRADO = BOCA DE LOBO (X = GRELHA) · TRAMA = BACIA DE CONTRIBUIÇÃO · TRAÇO CHEIO = DENTRO DO CRITÉRIO · TRAÇO VERMELHO TRACEJADO = TRECHO FORA DO CRITÉRIO INFORMADO · CURVAS DE NÍVEL DO TERRENO EM CINZA", T.nota * 0.9, {});
    return { escala: "1:" + esc0 };
  }

  /* perfil de um trecho de coletor (ids de PV de montante a jusante, ate MAXPV) */
  function folhaPerfil(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, d = c.d, res = d.res, area = geo.area, G = EG(), seg = c.seg, i;
    D.texto(area.x + 4, area.y + 8, "PERFIL LONGITUDINAL DA GALERIA " + seg.id + " — " + seg.nos[0] + " ATÉ " + seg.nos[seg.nos.length - 1] + (seg.parte ? " (PARTE " + seg.parte + ")" : "") + (seg.ramalDe ? " — RAMAL DO " + seg.ramalDe : ""), T.titulo, { peso: 0.3 });
    var pf = G.perfil(res, { nos: seg.nos, trechos: seg.trechos }, typeof d.terreno === "function" ? d.terreno : null, 2), pts = pf.pts, Ltot = Math.max(pf.extensao, 1);
    var gx0 = area.x + 40, gw = area.w - 40 - 8, py0 = area.y + 16, ph = 130, escH = SER[SER.length - 1], ymin = Infinity, ymax = -Infinity;
    for (i = 0; i < SER.length; i++) if (Ltot * 1000 / SER[i] <= gw) { escH = SER[i]; break; }
    var kH = 1000 / escH;
    pts.forEach(function (p) { ymin = Math.min(ymin, p.fundo, p.terreno); ymax = Math.max(ymax, p.terreno, p.topo); });
    ymin = Math.floor(ymin - 0.5); ymax = Math.ceil(ymax + 0.5);
    var escV = SERV[SERV.length - 1]; for (i = 0; i < SERV.length; i++) if ((ymax - ymin) * 1000 / SERV[i] <= ph - 10) { escV = SERV[i]; break; }
    var kV = 1000 / escV;
    function PX(s, y) { return [gx0 + s * kH, py0 + ph - 5 - (y - ymin) * kV]; }
    D.ret(gx0, py0, gw, ph, "MET-TABELA");
    var passoY = Math.max(1, Math.ceil((ymax - ymin) / 8)); for (var yy = ymin; yy <= ymax; yy += passoY) { var p0 = PX(0, yy); D.linha(gx0 - 2, p0[1], gx0, p0[1], "MET-FINA"); D.texto(gx0 - 3, p0[1], fm(yy, 0), T.nota * 0.8, { al: "D", meio: true }); }
    D.poli(pts.map(function (p) { return PX(p.s, p.terreno); }), "MET-CONTEXTO", false);
    D.poli(pts.map(function (p) { return PX(p.s, p.fundo); }), "MET-PRINCIPAL", false);
    D.poli(pts.map(function (p) { return PX(p.s, p.topo); }), "MET-SECUNDARIO", false);
    pf.pvs.forEach(function (p, k) {
      var x = gx0 + p.s * kH, y1 = PX(0, p.cota)[1], y2 = PX(0, Math.min(p.fundoSaida, p.fundoChegada == null ? p.fundoSaida : p.fundoChegada))[1];
      D.linha(x, y1, x, y2, "MET-PRINCIPAL"); D.linha(x - 1, y1, x + 1, y1, "MET-PRINCIPAL");
      D.textoLivre([x, py0 + 6 + (k % 3) * 5], p.id, T.nota * 0.85, [x - 14, py0 + 2, x + 14, py0 + ph - 2], { passo: 0.6 });
    });
    var ty = py0 + ph + 8, cw = Math.min(46, Math.max(30, (area.w - 8 - 74) / Math.max(seg.nos.length, 1))), cols = [{ t: "PV", w: 74 }].concat(seg.nos.map(function (id) { return { t: id, w: cw }; }));
    var tr = seg.trechos.map(function (id) { return res.trechos[id]; });
    function lin(rot, f) { return [rot].concat(seg.nos.map(function (id, k) { return f(id, k); })); }
    function pt(k) { return pf.pvs[k]; }
    var linhas = [
      lin("DISTÂNCIA ACUMULADA (m)", function (id, k) { return fm(pt(k).s, 1); }),
      lin("COTA DO TERRENO (m)", function (id, k) { return fm(pt(k).cota, 2); }),
      lin("COTA DO FUNDO DE SAÍDA (m)", function (id, k) { return fm(pt(k).fundoSaida, 2); }),
      lin("COTA DO FUNDO DE CHEGADA (m)", function (id, k) { return pt(k).fundoChegada == null ? "—" : fm(pt(k).fundoChegada, 2); }),
      lin("PROFUNDIDADE DO PV (m)", function (id, k) { return fm(pt(k).prof, 2); }),
      ["TRECHO: SEÇÃO · L (m) · I (%)"].concat(seg.nos.map(function (id, k) { var r = tr[k]; return r ? secTxt(r) + " · " + fm(r.comp, 0) + " m · " + fm(r.decl * 100, 2) : ""; })),
      ["VAZÃO DE PROJETO (m3/s) · ÁREA ACUM. (ha)"].concat(seg.nos.map(function (id, k) { var r = tr[k]; return r ? fm(r.qFim, 3) + " · " + fm(r.areaAcum, 2) : ""; })),
      ["LÂMINA y/D · V (m/s)"].concat(seg.nos.map(function (id, k) { var r = tr[k]; return r ? fm(r.hFim.yD, 2) + " · " + fm(r.hFim.V, 2) : ""; })),
      ["tc (min) · i (mm/h)"].concat(seg.nos.map(function (id, k) { var r = tr[k]; return r ? fm(r.tc, 1) + " · " + fm(r.i, 1) + (r.fora ? " FORA" : "") : ""; })),
      ["NÍVEL DA LINHA PIEZOMÉTRICA NO PV (m)"].concat(seg.nos.map(function (id, k) { var no = res.nos[id]; return no && no.hgl != null ? fm(no.hgl, 2) + (no.extravasa ? " EXTRAVASA" : "") : ""; }))
    ];
    D.tabela(area.x + 4, ty, cols, linhas, { fs: T.nota * 0.8, fsc: T.nota * 0.8, hl: 5.2 });
    D.texto(area.x + 4, py0 + ph + 3.5, "ESCALA H 1:" + escH + " · V 1:" + escV + " (EXAGERO " + fm(escH / escV, 0) + "×) · LINHA FINA CINZA = TERRENO · LINHA CHEIA = FUNDO (GERATRIZ INFERIOR) · TRACEJADA = GERATRIZ SUPERIOR", T.nota * 0.85, {});
    return { escala: "H 1:" + escH + " V 1:" + escV };
  }

  function folhaQuadro(c) {
    var D = c.D, E = c.E, T = E.T, geo = c.geo, area = geo.area, y = area.y + 10, pg = c.pagina;
    D.texto(area.x + 4, y, "QUADROS DA DRENAGEM PLUVIAL — " + pg.titulo + (pg.n > 1 ? " (" + pg.i + "/" + pg.n + ")" : ""), T.titulo, { peso: 0.3 }); y += 8;
    D.tabela(area.x + 4, y, pg.cols, pg.linhas, { fs: T.nota * 0.85, fsc: T.nota * 0.85, hl: 4.8 });
    return { escala: "—" };
  }
  function paginas(d) {
    var res = d.res, out = [], P = 34, G = EG();
    function pagina(titulo, cols, linhas) { var n0 = Math.max(1, Math.ceil(linhas.length / P)), k; for (k = 0; k < n0; k++) out.push({ titulo: titulo, cols: cols, linhas: linhas.slice(k * P, (k + 1) * P), i: k + 1, n: n0 }); }
    pagina("PLANILHA DE CÁLCULO (VAZÃO E HIDRÁULICA POR TRECHO)", [{ t: "TRECHO", w: 17 }, { t: "PV MONT.", w: 18 }, { t: "PV JUS.", w: 18 }, { t: "L (m)", w: 15 }, { t: "I (m/m)", w: 18 }, { t: "SEÇÃO", w: 20 }, { t: "tc (min)", w: 15 }, { t: "Q (m3/s)", w: 17 }, { t: "y/D FIM", w: 16 }, { t: "V FIM", w: 14 }, { t: "CAP. PLENA", w: 19 }, { t: "CF MONT.", w: 19 }, { t: "CF JUS.", w: 19 }, { t: "PROF. MONT.", w: 20 }, { t: "PROF. JUS.", w: 19 }, { t: "SITUAÇÃO", w: 38 }],
      res.listaTrechos.map(function (r) { return [r.id, r.de, r.para, fm(r.comp, 1), fm(r.decl, 5), secTxt(r), fm(r.tc, 1), fm(r.qFim, 3), fm(r.hFim.yD, 3), fm(r.hFim.V, 2), fm(r.hFim.Qplena, 3), fm(r.cotaFundoMont, 3), fm(r.cotaFundoJus, 3), fm(r.profMont, 2), fm(r.profJus, 2), r.fora ? "FORA DO CRITÉRIO" : "ok"]; }));
    pagina("POÇOS DE VISITA (COTAS, PROFUNDIDADES E DEGRAUS)", [{ t: "PV", w: 22 }, { t: "TIPO", w: 22 }, { t: "CT (m)", w: 24 }, { t: "CF SAÍDA (m)", w: 28 }, { t: "PROF. (m)", w: 24 }, { t: "ORIGEM DO FUNDO", w: 60 }, { t: "CHEGADAS E DEGRAUS (m)", w: 90 }],
      res.listaNos.map(function (n) { return [n.id, n.tipo.toUpperCase(), fm(n.cota, 3), fm(n.cotaFundoSaida, 3), fm(n.profundidade, 2), n.origem.toUpperCase(), n.degraus.map(function (g) { return g.trecho + ": " + fm(g.altura, 2) + (g.tuboQueda ? " (TUBO DE QUEDA)" : ""); }).join("; ")]; }));
    if (d.qto && arr(d.qto.itens).length) pagina("QUANTITATIVOS (CHAVE ESTÁVEL · CÓDIGO SÓ COM CANDIDATO ÚNICO)", [{ t: "CHAVE", w: 56 }, { t: "DESCRIÇÃO", w: 140 }, { t: "UN", w: 14 }, { t: "QUANT.", w: 24 }, { t: "SITUAÇÃO", w: 28 }, { t: "CÓDIGO", w: 22 }],
      d.qto.itens.map(function (it) { return [it.chave, it.descricao, it.un, fm(it.qtd, 2), it.status || "PENDENTE", it.codigo || "—"]; }));
    return out;
  }
  function notas(d, c) {
    var pend = [];
    arr(d.res && d.res.pendencias).concat(arr(d.res && d.res.avisos), arr(c.avisos)).forEach(function (x) { pend.push({ t: x, cor: VERMELHO }); });
    if (!(d.terreno || (d.S && d.S.ok))) pend.push({ t: "Sem superfície de terreno: o perfil usa as cotas dos PVs, sem terreno amostrado.", cor: VERMELHO });
    if (!(d.idf && d.idf.fonte)) pend.push({ t: "IDF, tempo de retorno e alagamento admissível: informados pelo projetista; ver a fonte no memorial.", cor: VERMELHO });
    return [
      { titulo: "NOTAS GERAIS", numerar: true, itens: [
        "Galeria por gravidade, ramificada, escoamento uniforme (Manning) em seção circular parcialmente cheia ou retangular: lâmina y/D, velocidade e vazão de projeto por trecho.",
        "Vazão pelo método racional, Q = C.i.A/360, com C.A acumulado de montante para jusante e i no tempo de concentração do PV (tempo de entrada ou percurso de montante, o maior; mínimo informado). Bacias maiores: hidrograma SCS/TR-55.",
        "Cotas em metros; CT = cota do terreno; CF = cota da geratriz inferior interna. Seção = interna nominal de projeto (conferir com o catálogo do fabricante).",
        "Critérios (velocidade 1,0 a 4,5 m/s, y/D até 0,85, DN mínimo 400 mm, recobrimento mínimo 0,60 m) conforme DNIT IPR-724, 6.5, p. 297-301; IDF, Tr, alagamento admissível e n de Manning são dados do projetista com a fonte no memorial.",
        "Linha piezométrica simples; nível acima do terreno marca extravasamento. Bocas de lobo sugeridas pelo cálculo da sarjeta (HEC-22; IPR-724), a aplicar pelo projetista.",
        "Escalas declaradas em cada folha. Traço vermelho tracejado = trecho fora do critério informado." ] },
      { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: pend.length ? pend : ["Sem pendencias registradas."] }
    ];
  }
  function segmentos(d) {
    var G = EG(), cs = G.coletores(d.res), out = [];
    cs.forEach(function (c) {
      if (c.nos.length <= MAXPV) { out.push({ id: c.id, nos: c.nos, trechos: c.trechos, ramalDe: c.ramalDe }); return; }
      var ini = 0, parte = 1;
      while (ini < c.nos.length - 1) {
        var fim = Math.min(c.nos.length - 1, ini + MAXPV - 1);
        out.push({ id: c.id, nos: c.nos.slice(ini, fim + 1), trechos: c.trechos.slice(ini, fim), ramalDe: c.ramalDe, parte: parte++ });
        ini = fim;
      }
    });
    return out;
  }

  function gerar(d, opcoes) {
    opcoes = opcoes || {};
    var avisos = [], A_ = Ar(), Pr = PR();
    if (!A_ || !Pr || !Pr.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) não carregado."] };
    if (!d || !d.modelo || !d.res || !d.res.ok) return { ok: false, folhas: [], avisos: ["Sem resultado de calculo da rede: calcule antes de gerar as pranchas."] };
    var formato = "A1", geo = Pr.geometria(formato, "paisagem", "RA"), E = A_.estilo(opcoes.padrao), Desenho = A_.Desenho;
    var segs = segmentos(d), pgs = paginas(d);
    var defs = [{ id: "planta", titulo: "PLANTA DA DRENAGEM PLUVIAL", fn: function (c) { return folhaPlanta(Object.assign({}, c, { avisos: avisos })); } }];
    segs.forEach(function (s, i) { defs.push({ id: "perfil" + (i + 1), titulo: "PERFIL DA GALERIA " + s.id + (s.parte ? " PARTE " + s.parte : ""), fn: function (c) { return folhaPerfil(Object.assign({}, c, { seg: s, avisos: avisos })); } }); });
    pgs.forEach(function (pg, i) { defs.push({ id: "quadro" + (i + 1), titulo: "QUADROS DA DRENAGEM PLUVIAL", fn: function (c) { return folhaQuadro(Object.assign({}, c, { pagina: pg })); } }); });
    var codigo = txt(opcoes.codigo).trim() || "DRENAGEM", rev = (txt(opcoes.revisao).trim() || "R00").toUpperCase(), data = txt(opcoes.data).trim() || hoje(), revNum = rev.replace(/^R/i, "") || "00";
    var emp = opcoes.empresa, empObj = emp && typeof emp === "object" ? emp : null, N = defs.length, feitas = [];
    defs.forEach(function (df, i) {
      var D = new Desenho(E, null), c = { D: D, E: E, geo: geo, d: d, opcoes: opcoes }, res = {};
      try { res = df.fn(c) || {}; } catch (er) { avisos.push("Folha " + dois(i + 1) + " (" + df.titulo + "): " + (er && er.message ? er.message : er)); D.texto(geo.area.x + 10, geo.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (er && er.message ? er.message : er), E.T.nota, {}); }
      feitas.push({ def: df, D: D, escala: res.escala || "INDICADA", rotulo: dois(i + 1) });
    });
    var blocos = notas(d, { avisos: avisos });
    var pr = Pr.normalizar({ id: "drenagem", nome: "Drenagem pluvial", formato: formato, orientacao: "paisagem", origem: "drenagem",
      carimbo: { modelo: "RA", empresa: empObj ? "" : txt(emp), responsavel: txt(opcoes.responsavel), registro: txt(opcoes.registro), titulo: txt(opcoes.tituloProfissional), obra: txt(opcoes.obra), proprietario: txt(opcoes.proprietario),
                 contratante: txt(opcoes.contratante), local: txt(opcoes.local), codigo: codigo, data: data, revisoes: [[revNum, txt(opcoes.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DA DRENAGEM PLUVIAL", data]] },
      folhas: feitas.map(function (f, i) { return { id: f.def.id, n: i + 1, conteudo: f.def.titulo, escala: f.escala, numero: codigo + " " + rev }; }) });
    var folhas = [];
    feitas.forEach(function (f, i) {
      var Fd = new Desenho(E, null), fl = pr.folhas[i], W = geo.papel.w, H = geo.papel.h, Mg = geo.moldura;
      Fd.ret(Mg.x, Mg.y, Mg.w, Mg.h, "MET-MOLDURA");
      if (!A_.colunaNotas(Fd, geo, blocos) && i === 0) avisos.push("As notas nao cabem na coluna da direita com a letra minima do padrao: conferir.");
      A_.carimbo(Fd, pr, fl, geo, empObj, opcoes.logo || null, f.rotulo + "/" + dois(N));
      var numero = codigo + "-DRE-" + f.rotulo;
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + n(W) + 'mm" height="' + n(H) + 'mm" viewBox="0 0 ' + n(W) + " " + n(H) + '" font-family="' + A_.FONTE + '" data-folha="' + f.def.id + '" data-numero="' + esc(numero) + '">' +
        "<title>" + esc(numero + " - " + f.def.titulo + " - " + rev) + "</title>" + '<rect x="0" y="0" width="' + n(W) + '" height="' + n(H) + '" fill="#fff"/>' + '<g data-corpo="1">' + f.D.svg() + "</g>" + Fd.svg() + "</svg>";
      folhas.push({ id: f.def.id, rotulo: f.rotulo, numero: numero, titulo: f.def.titulo, formato: formato, escala: f.escala, svg: svg, caixas: f.D.tb.concat(Fd.tb), area: geo.area });
    });
    folhas.forEach(function (f) { if (/NaN|undefined/.test(f.svg)) avisos.push("Folha " + f.numero + ": ha valor invalido (NaN/undefined) no desenho."); });
    return { ok: true, folhas: folhas, avisos: avisos, coletores: segs.map(function (s) { return s.id + (s.parte ? "." + s.parte : ""); }) };
  }
  var InfDrenPranchas = { VERSAO: 1, gerar: gerar, segmentos: segmentos };
  global.InfDrenPranchas = InfDrenPranchas;
  if (typeof module !== "undefined" && module.exports) module.exports = InfDrenPranchas;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
