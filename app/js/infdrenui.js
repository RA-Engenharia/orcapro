/* =====================================================================
 * infdrenui.js — FERRAMENTA "DRENAGEM" (INF-6, NativBIM Infra; previa `?previa=modelador`). Janela flutuante no molde da Rede de esgoto (js/infesgotoui.js), com o fluxo da drenagem urbana:
 *   1 BACIAS (poligono na planta, area, C, CN, tc, PV de entrada; vazao racional ou SCS pelo motor)  ->  2 SARJETAS E BOCAS DE LOBO (calha entre dois cliques, varredura, bocas sugeridas, ligacao ao PV)
 *   ->  3 GALERIA (PVs e trechos no sentido do escoamento, calculo, planilha, perfil, dimensionamento so propoe)  ->  4 DETENCAO (curva cota x volume da superficie, estrutura de saida, Puls)
 *   ->  5 QUANTITATIVOS, memorial e pranchas.   A logica de calculo vive nos motores (js/infdren*.js, testados em Node); aqui so a tela chama e mostra.
 * Os CRITERIOS, a IDF, o Tr, o alagamento admissivel, o n, o C e o CN sao campos do projetista com a fonte: o programa nao assume valor. Unica oferta pronta: o botao "Criterio IPR-724"
 * (InfDrenGaleria.criterioPadrao, com pagina da fonte), que so preenche os campos se voce clicar.
 * ⚠ "Aplicar bacias aos PVs": cada PV que recebe bacias passa a ter area = soma, C = ponderado por area (HEC-22 eq. 4.2, InfDren.ponderar) e tempo de entrada = maior tc; PV sem bacia mantem o que tem.
 * PERSISTENCIA: op `infDren` (uma por projeto; a ultima de cada id vale; `infDrenApagar` apaga), lista de objetos, nunca lista dentro de lista; o js/infops.js a preserva.
 * Sem emoji, sem dado de cliente.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* JANELA SEPARADA (js/infjanela.js): o nó raiz pode estar em OUTRO documento (2º monitor). Nada aqui busca por global.document: DOC() é o documento do próprio nó,
     e mousemove/mouseup/resize passam por OUVIR, que liga o mesmo ouvinte também à janela nova. ⚠ Voltar a usar global.document quebra o canvas na janela separada. */
  var RAIZ = null;
  function DOC() { return (RAIZ && RAIZ.ownerDocument) || global.document; }
  function OUVIR(ev, fn) { if (global.InfJanela) global.InfJanela.ouvir("inf-dren", ev, fn); else global.addEventListener(ev, fn); }
  function R() { return global.InfDrenGaleria || null; }
  function Z() { return global.InfDrenViz || null; }
  function B() { return global.BIM || null; }
  function previa() { try { return !!(global.BimPrevia && global.BimPrevia.modelador()); } catch (e) { return false; } }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function esc(s) { return txt(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function n2(v, c) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x.toFixed(c == null ? 2 : c).replace(".", ",") : "—"; }
  function pnum(s) { var v = Number(String(s == null ? "" : s).replace(",", ".")); return isFinite(v) && String(s).trim() !== "" ? v : NaN; }
  function el(id) { return DOC().getElementById(id); }
  function toast(m, t) { try { if (global.UI && global.UI.toast) global.UI.toast(m, t || "ok"); } catch (e) {} }
  function estado() { var b = B(), e = b && b.editarEstado ? b.editarEstado() : null; return e ? e.estado : null; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  var CRIT = ["velMax", "velMin", "yDmin", "yDmax", "diamMin", "recobMin", "tcMin"];
  var OPC = ["perdaPV", "margemTerreno", "espParede"];
  var CALHA = ["Sx", "W", "a", "n", "h", "largContrib", "C", "tEntrada"];
  var DETK = ["x0", "z0", "x1", "z1", "hMin", "hMax", "passos", "h0", "cotaTransbordo", "orifCota", "orifDiam", "vertCota", "vertL", "chuva", "passoMin", "bacia"];

  var U = {
    aberto: false, id: "dren1", nome: "Drenagem pluvial", m: null, res: null, modo: "lamina", ferr: "sel", de: null, sel: { no: null, trecho: null, bacia: null }, aba: "planta",
    idf: { K: "", a: "", b: "", c: "", fonte: "" }, Tr: "", fonteTr: "", Tadm: "", bocaTipo: "guia", bocaL: "", passo: "0,5",
    crit: { velMax: "", velMin: "", yDmin: "", yDmax: "", diamMin: "", recobMin: "", tcMin: "", fonte: "" }, op: { perdaPV: "", margemTerreno: "", espParede: "", concordancia: "" },
    calhaP: { Sx: "", W: "", a: "", n: "", h: "", largContrib: "", C: "", tEntrada: "" },
    det: { x0: "", z0: "", x1: "", z1: "", hMin: "", hMax: "", passos: "20", h0: "", cotaTransbordo: "", orifCota: "", orifDiam: "", vertCota: "", vertL: "", chuva: "", passoMin: "", bacia: "" },
    material: "concreto", dn: "400", nManning: "", folga: "0,8", berco: "", escoramentoAPartir: "", espParede: "",
    bacias: [], calhas: [], sarj: [], bocas: [], poli: [], dim: null, qto: null, detRes: null, msg: [], cena: null, sujo: false, coletor: 0
  };

  /* ---------------------------------------------------------- terreno e eixos */
  function superficie() { var st = estado(), BT = global.BimTerreno; try { var t = st && st.terreno; if (t && arr(t.topos).length && BT && BT.superficieDe) { var S = BT.superficieDe(st, t.topos[0].id); return S && S.ok ? S : null; } } catch (e) {} return null; }
  function terrenoFn() { var S = superficie(), BT = global.BimTerreno; if (S && BT && BT.cota) return function (x, z) { var y = BT.cota(S, x, z); return y == null || !isFinite(y) ? null : y; }; return null; }
  function extensaoTerreno() { var S = superficie(), x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; if (!S) return null; arr(S.P).forEach(function (q) { if (q[0] < x0) x0 = q[0]; if (q[0] > x1) x1 = q[0]; if (q[1] < z0) z0 = q[1]; if (q[1] > z1) z1 = q[1]; }); return isFinite(x0) ? [x0, z0, x1, z1] : null; }
  function eixosRua() {
    var out = [], UI = global.InfEixoUI, X = global.InfEixo;
    try { if (UI && UI.lista && X && X.polilinha) UI.lista().forEach(function (d) { if (d.A && d.A.ok) out.push(X.polilinha(d.A, 5).map(function (q) { return { x: q.x, z: q.z }; })); }); } catch (e) {}
    return out;
  }
  function cotaTerreno(x, z) { var f = terrenoFn(); var y = f ? f(x, z) : null; return y == null ? 0 : Math.round(y * 100) / 100; }
  function opsDe(nome, apagar) { var b = B(), o = []; try { o = b && b.editarOps ? b.editarOps() : []; } catch (e) {} var E = {}, ap = {}; arr(o).forEach(function (x) { if (x.op === nome && x.id != null) E[x.id] = x; else if (x.op === apagar && x.alvo != null) ap[x.alvo] = 1; }); return Object.keys(E).filter(function (k) { return !ap[k]; }).map(function (k) { return E[k]; }); }

  /* ---------------------------------------------------------- modelo */
  function modeloVazio() { return { nome: U.nome, nos: [], trechos: [], opcoes: {}, criterio: {} }; }
  function proxId(pref, lista) { var i = lista.length + 1; function ex(id) { return lista.some(function (x) { return x.id === id; }); } while (ex(pref + i)) i++; return pref + i; }
  function noPorId(id) { return arr(U.m.nos).filter(function (n) { return n.id === id; })[0] || null; }
  function trPorId(id) { return arr(U.m.trechos).filter(function (t) { return t.id === id; })[0] || null; }
  function bacPorId(id) { return U.bacias.filter(function (b) { return b.id === id; })[0] || null; }
  function dist(a, b) { var dx = b.x - a.x, dz = b.z - a.z; return Math.sqrt(dx * dx + dz * dz); }
  function areaPol(p) { var s = 0, i, j; for (i = 0, j = p.length - 1; i < p.length; j = i++) s += p[j][0] * p[i][1] - p[i][0] * p[j][1]; return Math.abs(s) / 2; }
  function noDentro(p, x, z) { var d = false, a, b; for (a = 0, b = p.length - 1; a < p.length; b = a++) if (((p[a][1] > z) !== (p[b][1] > z)) && (x < (p[b][0] - p[a][0]) * (z - p[a][1]) / (p[b][1] - p[a][1]) + p[a][0])) d = !d; return d; }
  function novoNo(x, z, tipo) {
    var n = { id: proxId(tipo === "exutorio" ? "EX" : "PV", U.m.nos), tipo: tipo, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, cota: cotaTerreno(x, z) };
    U.m.nos.push(n); return n;
  }
  function novoTrecho(a, b) {
    if (a.id === b.id || arr(U.m.trechos).some(function (t) { return (t.de === a.id && t.para === b.id) || (t.de === b.id && t.para === a.id); })) return null;
    if (arr(U.m.trechos).some(function (t) { return t.de === a.id; })) { msg("O PV " + a.id + " já tem um trecho de saída: a galeria é ramificada (um só trecho sai de cada PV)."); return null; }
    var L = Math.round(dist(a, b) * 100) / 100, sl = L > 0 ? (a.cota - b.cota) / L : 0;
    var t = { id: proxId("T", U.m.trechos), de: a.id, para: b.id, comp: L, forma: "circular", diam: pnum(U.dn) || 400, material: U.material, decl: Math.max(0.005, Math.round(sl * 1e5) / 1e5) };   /* declividade PROVISORIA de desenho: use Dimensionar */
    var nn = pnum(U.nManning); if (fin(nn) && nn > 0) t.n = nn;
    U.m.trechos.push(t); return t;
  }
  function recomp(noId) { arr(U.m.trechos).forEach(function (t) { if (t.de === noId || t.para === noId) { var a = noPorId(t.de), b = noPorId(t.para); if (a && b) t.comp = Math.round(dist(a, b) * 100) / 100; } }); }
  function apagarSel() {
    if (U.sel.trecho) U.m.trechos = U.m.trechos.filter(function (t) { return t.id !== U.sel.trecho; });
    else if (U.sel.bacia) U.bacias = U.bacias.filter(function (b) { return b.id !== U.sel.bacia; });
    else if (U.sel.no) { var id = U.sel.no; U.m.nos = U.m.nos.filter(function (n) { return n.id !== id; }); U.m.trechos = U.m.trechos.filter(function (t) { return t.de !== id && t.para !== id; }); U.bacias.forEach(function (b) { if (b.no === id) b.no = ""; }); }
    U.sel = { no: null, trecho: null, bacia: null }; invalidar();
  }
  function invalidar() { U.res = null; U.dim = null; U.qto = null; U.detRes = null; U.sujo = true; if (U.cena) desligar3d(true); }
  function numeros(src, chaves) { var c = {}; chaves.forEach(function (k) { var v = pnum(src[k]); if (fin(v)) c[k] = v; }); return c; }
  function criterioNum() { var c = numeros(U.crit, CRIT); c.fonte = U.crit.fonte; return c; }
  function opcoesNum() { var o = numeros(U.op, OPC); var tc = pnum(U.crit.tcMin); if (fin(tc)) o.tcMin = tc; if (U.op.concordancia) o.concordancia = U.op.concordancia; return o; }
  function idfNum() { var i = numeros(U.idf, ["K", "a", "b", "c"]); i.fonte = U.idf.fonte; return i; }
  function sincronizar() { U.m.opcoes = opcoesNum(); U.m.criterio = criterioNum(); U.m.idf = idfNum(); U.m.Tr = pnum(U.Tr); U.m.fonteTr = U.fonteTr; }
  function ctxChuva() { return { idf: idfNum(), Tr: pnum(U.Tr), tcMin: pnum(U.crit.tcMin), metodo: "auto" }; }

  /* ---------------------------------------------------------- bacias: vazao pelo motor e aplicacao aos PVs */
  function chuvaBlocos() { var s = txt(U.det.chuva).split(/[;\s]+/).map(pnum).filter(fin), p = pnum(U.det.passoMin); return s.length && fin(p) && p > 0 ? { mmh: s, passoS: p * 60 } : null; }
  function vazaoBacia(b) {
    var D = global.InfDren; if (!D) return { ok: false, motivo: "O motor de hidrologia não carregou." };
    var ctx = ctxChuva(); var ch = chuvaBlocos(); if (ch) ctx.chuva = ch;
    return D.vazaoDaBacia({ id: b.id, areaHa: b.areaHa, C: b.C, CN: b.CN, tc: b.tc }, ctx);
  }
  function aplicarBacias() {
    var D = global.InfDren, por = {}, av = []; if (!D) return av;
    U.bacias.forEach(function (b) { if (b.no && noPorId(b.no)) (por[b.no] = por[b.no] || []).push(b); });
    Object.keys(por).forEach(function (id) {
      var n = noPorId(id), L = por[id], P = D.ponderar(L.map(function (b) { return { id: b.id, area: b.areaHa, C: b.C }; })), tcs = L.map(function (b) { return b.tc; }).filter(fin);
      n.areaHa = Math.round(L.reduce(function (s, b) { return s + (fin(b.areaHa) ? b.areaHa : 0); }, 0) * 1e4) / 1e4;
      if (P.C != null) n.C = P.C; else { delete n.C; av.push("PV " + id + ": faltam C em " + P.faltaC.join(", ") + "."); }
      if (tcs.length) n.tEntrada = Math.max.apply(null, tcs); else { delete n.tEntrada; av.push("PV " + id + ": falta o tc das bacias."); }
    });
    return av;
  }

  /* ---------------------------------------------------------- exemplo: o cenario sintetico dos testes (loteamento pequeno), so para conhecer a ferramenta */
  function exemplo() {
    var m = modeloVazio(), terr = terrenoFn(), k;
    function T(x, z) { return terr ? cotaTerreno(x, z) : Math.round((100 - 0.015 * x + 0.012 * Math.abs(z - 150)) * 100) / 100; }
    function no(id, x, z, tipo) { m.nos.push({ id: id, tipo: tipo || "pv", x: x, z: z, cota: T(x, z) }); }
    function tr(id, de, para) { var a = m.nos.filter(function (n) { return n.id === de; })[0], b = m.nos.filter(function (n) { return n.id === para; })[0]; m.trechos.push({ id: id, de: de, para: para, comp: Math.round(dist(a, b) * 100) / 100, forma: "circular", diam: 400, decl: 0.01, n: pnum(U.nManning) || 0.013, material: "concreto" }); }
    for (k = 0; k <= 8; k++) no("A" + k, k * 50, 150); no("EX", 450, 150, "exutorio");
    for (k = 0; k < 8; k++) tr("TA" + (k + 1), "A" + k, "A" + (k + 1)); tr("TA9", "A8", "EX");
    for (k = 0; k <= 3; k++) no("B" + k, 200, k * 37.5);
    for (k = 0; k < 3; k++) tr("TB" + (k + 1), "B" + k, "B" + (k + 1)); tr("TB4", "B3", "A4");
    return m;
  }
  function exemploBacias() { var o = [], k; for (k = 0; k < 8; k++) o.push({ id: "BA" + (k + 1), areaHa: 0.5, C: 0.7, CN: 85, tc: 10, no: "A" + k, poligono: [[k * 50, 100], [k * 50 + 50, 100], [k * 50 + 50, 200], [k * 50, 200]] }); for (k = 0; k <= 3; k++) o.push({ id: "BB" + (k + 1), areaHa: 0.4, C: 0.7, CN: 85, tc: 10, no: "B" + k, poligono: [[150 + (k % 2) * 50, k * 37.5], [200 + (k % 2) * 50, k * 37.5], [200 + (k % 2) * 50, k * 37.5 + 30], [150 + (k % 2) * 50, k * 37.5 + 30]] }); return o; }

  /* ---------------------------------------------------------- calculo e etapas */
  function calcular() {
    if (!U.m || !arr(U.m.nos).length) { msg("Desenhe a galeria (PVs e trechos, no sentido do escoamento) antes de calcular."); return false; }
    var av0 = aplicarBacias(); sincronizar(); var r;
    try { r = R().calcular(clone(U.m)); } catch (e) { msg("O cálculo falhou: " + e.message); return false; }
    if (!r || !r.ok) { msg([r && r.motivo || "A galeria não pôde ser calculada."].concat(arr(r && r.pendencias))); return false; }
    U.res = r; U.dim = null; U.qto = null;
    var av = av0.slice(); if (r.foraCriterio.length) av.push("FORA DO CRITÉRIO: " + r.foraCriterio.join(", ")); arr(r.avisos).forEach(function (a) { av.push(a); }); arr(r.pendencias).forEach(function (p) { av.push("Pendência: " + p); });
    msg(av.length ? av : ["Galeria calculada: " + r.listaTrechos.length + " trecho(s), " + n2(r.extensaoTotal, 1) + " m."]); atualizar(); return true;
  }
  function novaCalha(a, b) {
    var L = dist(a, b), n = Math.max(1, Math.ceil(L / 10)), pts = [], k, p = numeros(U.calhaP, CALHA); if (!(L > 0)) return null;
    for (k = 0; k <= n; k++) { var x = a.x + (b.x - a.x) * k / n, z = a.z + (b.z - a.z) * k / n; pts.push({ s: Math.round(L * k / n * 100) / 100, x: Math.round(x * 100) / 100, z: Math.round(z * 100) / 100, y: cotaTerreno(x, z) }); }
    var c = { id: proxId("C", U.calhas), lado: 1, pts: pts }; CALHA.forEach(function (q) { if (fin(p[q])) c[q] = p[q]; }); U.calhas.push(c); return c;
  }
  function varrerSarjetas() {
    var S = global.InfDrenSarjeta; if (!S) { msg("O motor de sarjeta não carregou."); return false; }
    if (!U.calhas.length) { msg("Desenhe ao menos uma sarjeta (ferramenta Sarjeta: dois cliques ao longo da rua) ou carregue o exemplo."); return false; }
    var boca = { tipo: U.bocaTipo }, L = pnum(U.bocaL); if (fin(L)) boca.L = L; var out = [], bocas = [], av = [];
    /* ⚠ sem o comprimento da boca a captura nao e calculada (Qi = 0) e a varredura coloca uma boca a cada passo: recusa antes, em vez de devolver centenas de bocas */
    if (!(L > 0)) { msg("Informe o comprimento da boca de lobo (m) e o alagamento admissível antes de varrer as sarjetas."); return false; }
    U.calhas.forEach(function (c) {
      var r = S.varrer(c, { idf: idfNum(), Tr: pnum(U.Tr), tcMin: pnum(U.crit.tcMin) || 0, Tadm: pnum(U.Tadm), boca: boca, passo: pnum(U.passo) || 0.5 });
      out.push(r); if (r.ok) r.bocas.forEach(function (b) { bocas.push(b); });
      else av.push(r.motivo); arr(r.avisos).forEach(function (a) { av.push(a); });
    });
    U.sarj = out; U.bocas = bocas; U.sujo = true; U.qto = null;
    var A = global.InfDrenAcopla; if (A && U.res) { var lig = A.ligarBocas(bocas, U.res, { tol: 5 }); U.ligacao = lig.lig; lig.avisos.forEach(function (a) { av.push(a); }); } else U.ligacao = null;
    out.forEach(function (r) { arr(r.pendencias).forEach(function (p) { if (av.indexOf("Pendência: " + p) < 0) av.push("Pendência: " + p); }); });
    msg(av.length ? av : [bocas.length + " boca(s) de lobo sugerida(s) em " + out.length + " sarjeta(s)."]); U.aba = "sarjetas"; barraAbas(); desenhar(); return true;
  }
  function dimensionar() {
    var D = global.InfDrenGaleriaDim; if (!D) { msg("O módulo de dimensionamento não carregou."); return; }
    aplicarBacias(); sincronizar(); U.dim = D.dimensionar(clone(U.m), criterioNum(), { nPadrao: pnum(U.nManning) || undefined }); U.aba = "dim"; barraAbas(); desenhar();
    msg(U.dim.ok ? "Proposta pronta: confira a aba Dimensionamento e aplique se concordar." : (U.dim.motivo || "Sem proposta."));
  }
  function aplicarDim() {
    var d = U.dim; if (!d || !d.ok) return;
    arr(d.mudancas).forEach(function (c) { var t = trPorId(c.trecho); if (t) { t.forma = c.para.forma || t.forma; t.diam = c.para.diam; t.decl = c.para.decl; if (c.para.B != null) t.B = c.para.B; if (c.para.H != null) t.H = c.para.H; if (c.para.n != null && !(t.n > 0)) t.n = c.para.n; } });
    invalidar(); msg("Trocas aplicadas. Calculando a galeria com os novos diâmetros e declividades."); U.aba = "planta"; barraAbas(); calcular();
  }
  function detencao() {
    var Dt = global.InfDrenDet, D = global.InfDren, S = superficie(), d = numeros(U.det, DETK), pend = [];
    if (!Dt || !D) { msg("O módulo de detenção não carregou."); return; }
    if (!S) pend.push("Sem superfície do terreno no projeto: a curva cota x volume vem dela.");
    ["x0", "z0", "x1", "z1", "hMax", "orifCota", "orifDiam"].forEach(function (k) { if (!fin(d[k])) pend.push("Informar " + k + "."); });
    var b = bacPorId(U.det.bacia) || U.bacias[0]; if (!b) pend.push("Informar a bacia que alimenta a detenção (aba Bacias).");
    var ch = chuvaBlocos(); if (!ch) pend.push("Informar a chuva de projeto (mm/h por bloco) e o passo em minutos, com a fonte.");
    if (b && !(fin(b.CN) && fin(b.tc) && fin(b.areaHa))) pend.push("A bacia " + b.id + " precisa de área, CN e tc para o hidrograma SCS.");
    if (pend.length) { U.detRes = { ok: false, pendencias: pend }; U.aba = "det"; barraAbas(); desenhar(); msg(pend); return; }
    var reg = [[d.x0, d.z0], [d.x1, d.z0], [d.x1, d.z1], [d.x0, d.z1]], zmin = fin(d.hMin) ? d.hMin : S.zmin;
    var curva = Dt.curvaVolume(S, reg, null, 0), cotas = []; var k, np = Math.max(2, Math.round(d.passos || 20)); for (k = 0; k <= np; k++) cotas.push(zmin + (d.hMax - zmin) * k / np);
    curva = Dt.curvaVolume(S, reg, cotas);
    var hg = D.hidrogramaSCS({ id: b.id, areaHa: b.areaHa, CN: b.CN, tc: b.tc }, ch, {});
    if (!hg.ok) { U.detRes = { ok: false, pendencias: [hg.motivo] }; U.aba = "det"; barraAbas(); desenhar(); msg(hg.motivo); return; }
    var est = { orificios: [{ cota: d.orifCota, diam: d.orifDiam }], vertedores: fin(d.vertCota) && fin(d.vertL) ? [{ cota: d.vertCota, L: d.vertL }] : [] };
    var p = Dt.puls({ dt: ch.passoS, q: hg.q }, curva, est, { h0: fin(d.h0) ? d.h0 : undefined, cotaTransbordo: fin(d.cotaTransbordo) ? d.cotaTransbordo : undefined });
    U.detRes = { ok: p.ok, motivo: p.motivo, curva: curva, puls: p, estrutura: est, hid: hg, nome: "Detenção " + b.id, bacia: b.id, regiao: reg }; U.qto = null; U.sujo = true; U.aba = "det"; barraAbas(); desenhar();
    msg(p.ok ? ["Pico de entrada " + n2(p.picoEntrada, 3) + " m³/s; pico de saída " + n2(p.picoSaida, 3) + " m³/s; volume máximo " + n2(p.volumeMax, 0) + " m³; lâmina máxima na cota " + n2(p.hMax, 2) + " m."].concat(arr(p.avisos)) : p.motivo);
  }
  function baseAnalitica() { var A = global.Analitico; if (!A || !A.carregado || !A._porCodigo) return null; return Object.keys(A._porCodigo).map(function (k) { return A._porCodigo[k]; }); }
  function quantitativos() {
    var Q = global.InfDrenQto; if (!Q) { msg("O módulo de quantitativos não carregou."); return; }
    if (!U.res && !calcular()) return;
    var p = { terreno: terrenoFn(), folga: pnum(U.folga), berco: pnum(U.berco), escoramentoAPartir: pnum(U.escoramentoAPartir), espParede: pnum(U.op.espParede) || 0, bocas: U.bocas };
    var dr = U.detRes; if (dr && dr.ok && dr.puls && dr.puls.ok) { var h0 = dr.curva.pts[0].S; p.detencao = { volumeUtil: Math.max(0, dr.puls.volumeMax - dr.puls.volInicial), escavacao: dr.puls.volumeMax - h0, area: dr.curva.areaRegiao }; }
    var q = Q.quantitativos(U.res, U.m.nos, p), base = baseAnalitica();
    if (q && arr(q.itens).length && base && Q.candidatar) Q.candidatar(q.itens, base);
    else if (q) q.pendencias = arr(q.pendencias).concat(["Base de composições não carregada: todas as linhas ficam PENDENTES, com a quantidade."]);
    U.qto = q; U.aba = "qto"; barraAbas(); desenhar(); msg(q && arr(q.itens).length ? arr(q.itens).length + " item(ns) levantados do traçado." : "Sem itens.");
  }
  function baciasDoc() { return U.bacias.map(function (b) { var v = vazaoBacia(b); return { id: b.id, areaHa: b.areaHa, C: b.C, CN: b.CN, tc: b.tc, Q: v && v.ok ? v.Q : null, escolha: v && v.escolha, poligono: b.poligono, no: b.no }; }); }
  function dadosDoc() {
    var st = estado(); sincronizar();
    return { nome: U.nome, modelo: U.m, res: U.res, idf: idfNum(), Tr: pnum(U.Tr), Tadm: pnum(U.Tadm), bacias: baciasDoc(), sarjetas: U.sarj.filter(function (s) { return s.ok; }), bocas: U.bocas, qto: U.qto, dim: U.dim, terreno: terrenoFn(), S: superficie(),
      detencao: U.detRes && U.detRes.ok ? { curva: U.detRes.curva, puls: U.detRes.puls, estrutura: U.detRes.estrutura, nome: U.detRes.nome } : null, obra: st && st.obra ? st.obra : null };
  }
  function memorial() {
    if (!U.res && !calcular()) return; var M = global.InfDrenMemorial; if (!M) { msg("O módulo do memorial não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), r = M.gerar(d, { obra: d.obra || {} });
    if (!r.ok) { msg(r.motivo || "Memorial não gerado."); return; }
    U.memorial = r.html;
    try { var w = global.open("", "_blank"); if (w) { w.document.write(r.html); w.document.close(); } else baixar("memorial-drenagem.html", r.html, "text/html;charset=utf-8"); } catch (e) { baixar("memorial-drenagem.html", r.html, "text/html;charset=utf-8"); }
    msg(["Memorial gerado."].concat(arr(r.pendencias).map(function (p) { return "Pendência: " + p; })));
  }
  function pranchas() {
    if (!U.res && !calcular()) return; var P = global.InfDrenPranchas, PDF = global.SvgPdf; if (!P) { msg("O módulo das pranchas não carregou."); return; }
    if (!U.qto) quantitativos();
    var d = dadosDoc(), st = estado(), r = P.gerar(d, { obra: st && st.obra && st.obra.nome ? st.obra.nome : "", empresa: "RA Engenharia" });
    if (!r.ok) { msg(arr(r.avisos).length ? r.avisos : "Pranchas não geradas."); return; }
    U.folhas = r.folhas;
    if (!PDF) { msg("O gerador de PDF não carregou."); return; }
    baixar("pranchas-drenagem.pdf", PDF.pdf(r.folhas.map(function (f) { return f.svg; }), { titulo: "Drenagem pluvial" }), "application/pdf"); msg(["Pranchas geradas: " + r.folhas.length + " folha(s)."].concat(arr(r.avisos)));
  }
  function exportarInp() {
    if (!U.res && !calcular()) return; var X = global.InfDrenInp; if (!X) { msg("O exportador SWMM não carregou."); return; }
    var r = X.exportar(U.res, { nome: U.nome }); if (!r.ok) { msg(r.motivo || "Não exportou."); return; }
    baixar("galeria-swmm.inp", r.inp, "text/plain;charset=utf-8"); msg(["Arquivo do SWMM gerado (" + r.resumo.trechos + " trechos, vazão constante de projeto por trecho)."].concat(arr(r.avisos)));
  }

  /* ---------------------------------------------------------- persistencia */
  function salvar() {
    if (!U.m) return false; sincronizar(); var b = B();
    var op = { op: "infDren", id: U.id, nome: U.nome, modelo: clone(U.m), bacias: clone(U.bacias), calhas: clone(U.calhas), par: { Tadm: pnum(U.Tadm), bocaTipo: U.bocaTipo, bocaL: pnum(U.bocaL), passo: pnum(U.passo), material: U.material, dn: pnum(U.dn), nManning: pnum(U.nManning), folga: pnum(U.folga), berco: pnum(U.berco) }, det: numeros(U.det, DETK) };
    try { if (b && b.instOp) { b.instOp(op); U.sujo = false; toast("Drenagem salva na obra."); return true; } } catch (e) { msg("Não foi possível salvar: " + e.message); return false; }
    msg("O projeto não está aberto: a drenagem não foi salva na obra."); return false;
  }
  function paraCampos(m) {
    var c = m.criterio || {}, p = m.opcoes || {}, i = m.idf || {};
    CRIT.forEach(function (k) { U.crit[k] = c[k] == null ? (k === "tcMin" && p.tcMin != null ? String(p.tcMin).replace(".", ",") : "") : String(c[k]).replace(".", ","); }); U.crit.fonte = c.fonte || "";
    OPC.forEach(function (k) { U.op[k] = p[k] == null ? "" : String(p[k]).replace(".", ","); }); U.op.concordancia = p.concordancia || "";
    ["K", "a", "b", "c"].forEach(function (k) { U.idf[k] = i[k] == null ? "" : String(i[k]).replace(".", ","); }); U.idf.fonte = i.fonte || ""; U.Tr = m.Tr == null ? "" : String(m.Tr).replace(".", ","); U.fonteTr = m.fonteTr || "";
  }
  function carregarDaObra() {
    var L = opsDe("infDren", "infDrenApagar"), o = L.filter(function (x) { return x.id === U.id; })[0] || L[L.length - 1]; if (!o || !o.modelo) return false;
    U.id = o.id; U.nome = o.nome || U.nome; U.m = clone(o.modelo); U.bacias = arr(o.bacias).length ? clone(o.bacias) : []; U.calhas = arr(o.calhas).length ? clone(o.calhas) : []; paraCampos(U.m);
    var p = o.par || {}; ["Tadm", "bocaL", "passo", "dn", "nManning", "folga", "berco"].forEach(function (k) { if (fin(p[k])) U[k] = String(p[k]).replace(".", ","); }); if (p.bocaTipo) U.bocaTipo = p.bocaTipo; if (p.material) U.material = p.material;
    DETK.forEach(function (k) { if (o.det && o.det[k] != null) U.det[k] = String(o.det[k]).replace(".", ","); });
    return true;
  }
  function baixar(nome, dados, tipo) {
    try { var blob = new global.Blob([dados], { type: tipo || "text/plain;charset=utf-8" }), a = DOC().createElement("a"); a.href = global.URL.createObjectURL(blob); a.download = nome; DOC().body.appendChild(a); a.click(); global.setTimeout(function () { try { DOC().body.removeChild(a); global.URL.revokeObjectURL(a.href); } catch (e) {} }, 500); return true; } catch (e) { return false; }
  }

  /* ---------------------------------------------------------- janela */
  function css() {
    if (el("inf-dren-css")) return;
    var st = DOC().createElement("style"); st.id = "inf-dren-css";
    st.textContent =
      "#inf-dren{position:fixed;left:50%;top:44px;transform:translateX(-50%);width:min(1380px,calc(100vw - 20px));height:min(830px,calc(100vh - 56px));background:#fff;color:#1c2733;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 12px 40px rgba(0,0,0,.35);z-index:99990;display:none;flex-direction:column;font:13px/1.35 'Segoe UI',Arial,sans-serif}" +
      "#inf-dren .id-topo{display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(90deg,#1f4e79,#2f78b5);color:#fff;border-radius:9px 9px 0 0;font-weight:600;font-size:14px}#inf-dren .id-topo span{flex:1}#inf-dren .id-x{background:transparent;border:0;color:#fff;font-size:20px;cursor:pointer;line-height:1}" +
      "#inf-dren .id-corpo{flex:1;display:flex;min-height:0}#inf-dren .id-esq{width:340px;border-right:1px solid #d3e0ee;overflow:auto;padding:8px 12px 14px;background:#f5f9fd}#inf-dren .id-dir{flex:1;display:flex;flex-direction:column;min-width:0}" +
      "#inf-dren h4{margin:12px 0 5px;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#3b6a99}" +
      "#inf-dren select,#inf-dren input[type=text],#inf-dren textarea{font:inherit;padding:2px 4px;border:1px solid #9db9d6;border-radius:4px;background:#fff;color:#1c2733;box-sizing:border-box}" +
      "#inf-dren .id-l{display:flex;align-items:center;gap:6px;margin:3px 0}#inf-dren .id-l label{width:136px;color:#34506b;flex:none;font-size:12px}#inf-dren .id-l input[type=text]{width:74px}#inf-dren .id-l input.id-w{flex:1;width:auto}" +
      "#inf-dren .id-bt{display:inline-block;margin:2px 3px 2px 0;padding:5px 10px;border:1px solid #8fb0d1;border-radius:6px;background:#fff;cursor:pointer;font:inherit;color:#1c2f44}#inf-dren .id-bt:hover{background:#e6f0fa}#inf-dren .id-bt.on{background:#1f4e79;color:#fff;border-color:#1f4e79}#inf-dren .id-bt.pri{background:#0f6b3a;color:#fff;border-color:#0f6b3a}" +
      "#inf-dren .id-abas{display:flex;gap:4px;padding:7px 10px;border-bottom:1px solid #d3e0ee;flex-wrap:wrap;background:#fbfdff}" +
      "#inf-dren .id-vista{flex:1;min-height:0;position:relative;background:#f4f7fa;overflow:hidden}#inf-dren canvas.id-cv{position:absolute;left:0;top:0;width:100%;height:100%;cursor:crosshair}#inf-dren .id-tab{position:absolute;left:0;top:0;right:0;bottom:0;overflow:auto;padding:8px 12px;background:#fff}" +
      "#inf-dren .id-leg{position:absolute;right:10px;top:10px;background:rgba(255,255,255,.94);border:1px solid #9db9d6;border-radius:8px;padding:6px 10px;min-width:200px;font-size:11px}#inf-dren .id-rampa{height:10px;border:1px solid rgba(0,0,0,.25);border-radius:3px}#inf-dren .id-rn{display:flex;justify-content:space-between;font-size:10px;margin-top:2px}" +
      "#inf-dren table.id-t{border-collapse:collapse;font-size:12px}#inf-dren table.id-t td,#inf-dren table.id-t th{border-bottom:1px solid #dbe6f1;padding:2px 7px;text-align:right;white-space:nowrap}#inf-dren table.id-t th{background:#e8f0f8;position:sticky;top:0}#inf-dren table.id-t td:first-child,#inf-dren table.id-t th:first-child{text-align:left}#inf-dren tr.fora td{color:#a00000;font-weight:600}#inf-dren table.id-t.id-ult td:last-child{white-space:normal;text-align:left;min-width:170px}" +
      "#inf-dren .id-msg{padding:6px 12px;border-top:1px solid #d3e0ee;min-height:34px;max-height:92px;overflow:auto;font-size:12px;color:#1c2f44;white-space:pre-wrap}#inf-dren .id-pend{color:#8a4b00;font-size:12px;margin:2px 0}#inf-dren .id-ok{color:#1d6b32}" +
      "#inf-dren-cena{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:99985;display:none;align-items:center;gap:8px;padding:8px 12px;background:rgba(255,255,255,.96);color:#1c2f44;border:1px solid #7fa0c4;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.3);font:13px/1.3 'Segoe UI',Arial,sans-serif}" +
      "#inf-dren-cena button,#inf-dren-cena select{font:inherit;padding:4px 9px;border:1px solid #8fb0d1;border-radius:6px;background:#fff;cursor:pointer}";
    DOC().head.appendChild(st);
  }
  function montar() {
    var d = DOC(); css();
    var e = el("inf-dren"); if (e) return e;
    e = d.createElement("div"); e.id = "inf-dren"; RAIZ = e;
    e.innerHTML = "<div class='id-topo'><span>Drenagem pluvial — bacias, sarjetas, galeria e detenção</span><button class='id-x' data-id='fechar' title='Fechar'>&times;</button></div>" +
      "<div class='id-corpo'><div class='id-esq' id='id-esq'></div><div class='id-dir'><div class='id-abas' id='id-abas'></div>" +
      "<div class='id-vista' id='id-vista'><canvas class='id-cv' id='id-cv'></canvas><div class='id-tab' id='id-tab' style='display:none'></div><div class='id-leg' id='id-leg'></div></div>" +
      "<div class='id-msg' id='id-msg'></div></div></div>";
    d.body.appendChild(e);
    e.addEventListener("click", function (ev) {
      var t = ev.target; if (t && (t.tagName === "SELECT" || t.tagName === "INPUT" || t.tagName === "OPTION" || t.tagName === "CANVAS" || t.tagName === "TEXTAREA")) return;
      while (t && t !== e && !(t.getAttribute && t.getAttribute("data-id"))) t = t.parentNode;
      if (t && t !== e && t.getAttribute) acao(t.getAttribute("data-id"), t);
    });
    e.addEventListener("change", function (ev) { var t = ev.target; if (t && t.getAttribute && t.getAttribute("data-idc")) mudou(t.getAttribute("data-idc"), t); });
    var cv = el("id-cv");
    cv.addEventListener("mousedown", function (ev) { mouse(ev, "down"); }); cv.addEventListener("mousemove", function (ev) { mouse(ev, "move"); }); OUVIR("mouseup", function (ev) { mouse(ev, "up"); });
    OUVIR("resize", function () { if (U.aberto) desenhar(); });
    return e;
  }
  function campo(rot, chave, val, dica) { return "<div class='id-l'><label title='" + esc(dica || "") + "'>" + esc(rot) + "</label><input type='text' data-idc='" + chave + "' value='" + esc(val) + "'></div>"; }
  function sel(rot, chave, val, opts) { return "<div class='id-l'><label>" + esc(rot) + "</label><select data-idc='" + chave + "'>" + opts.map(function (o) { return "<option value='" + esc(o[0]) + "'" + (String(val) === String(o[0]) ? " selected" : "") + ">" + esc(o[1]) + "</option>"; }).join("") + "</select></div>"; }
  function painel() {
    var e = el("id-esq"); if (!e) return; var h = [], T = global.InfDrenTabelas;
    h.push("<h4>1. Desenhar</h4>");
    [["sel", "Selecionar"], ["bacia", "Bacia"], ["calha", "Sarjeta"], ["pv", "PV"], ["exutorio", "Exutório"], ["tubo", "Trecho"]].forEach(function (b) { h.push("<button class='id-bt" + (U.ferr === b[0] ? " on" : "") + "' data-id='ferr' data-f='" + b[0] + "'>" + b[1] + "</button>"); });
    h.push("<button class='id-bt' data-id='apagar'>Apagar seleção</button><button class='id-bt' data-id='cotas' title='Relê a cota do terreno de todos os PVs'>Cotas do terreno</button>");
    h.push("<div class='id-pend'>" + dicaFerr() + "</div>");
    if (U.ferr === "bacia") h.push("<button class='id-bt pri' data-id='fechar-bacia'>Fechar bacia (" + U.poli.length + " vértices)</button><button class='id-bt' data-id='cancelar-bacia'>Cancelar</button>");
    h.push(sel("Material", "material", U.material, [["concreto", "Concreto"], ["pvc", "PVC"], ["pead", "PEAD"], ["", "(não informado)"]])); h.push(campo("DN do trecho (mm)", "dn", U.dn)); h.push(campo("n de Manning", "nManning", U.nManning, "Coeficiente de rugosidade do tubo: informe com a fonte (IPR-724 Tabela 50 ou HEC-22 Tabela 4.4)"));
    h.push("<h4>Seleção</h4>"); h.push(selecao());
    h.push("<h4>Chuva (informe a fonte)</h4>");
    h.push(campo("IDF: K", "i_K", U.idf.K)); h.push(campo("IDF: a", "i_a", U.idf.a)); h.push(campo("IDF: b", "i_b", U.idf.b)); h.push(campo("IDF: c", "i_c", U.idf.c, "i = K Tr^a / (t + b)^c, t em min, i em mm/h"));
    h.push("<div class='id-l'><label>Fonte da IDF</label><input type='text' class='id-w' data-idc='i_fonte' value='" + esc(U.idf.fonte) + "' placeholder='cidade, autor, ano'></div>");
    h.push(campo("Tempo de retorno (anos)", "Tr", U.Tr)); h.push("<div class='id-l'><label>Fonte do Tr</label><input type='text' class='id-w' data-idc='fonteTr' value='" + esc(U.fonteTr) + "'></div>");
    var pendCh = global.InfDren ? global.InfDren.pendenciasChuva(idfNum(), pnum(U.Tr)) : []; pendCh.forEach(function (p) { h.push("<div class='id-pend'>• " + esc(p) + "</div>"); });
    h.push("<h4>2. Sarjeta e boca de lobo</h4>");
    h.push(campo("Alagamento admissível (m)", "Tadm", U.Tadm, "Largura de alagamento: norma municipal")); h.push(sel("Tipo da boca", "bocaTipo", U.bocaTipo, [["guia", "Guia (abertura)"], ["grelha", "Grelha"], ["combinada", "Combinada"]])); h.push(campo("Comprimento da boca (m)", "bocaL", U.bocaL)); h.push(campo("Passo da varredura (m)", "passo", U.passo));
    CALHA.forEach(function (k) { var rot = { Sx: "Sx da pista (m/m)", W: "Largura da sarjeta W (m)", a: "Rebaixo a (m)", n: "n da sarjeta", h: "Altura da guia (m)", largContrib: "Largura de contrib. (m)", C: "C da faixa", tEntrada: "Tempo de entrada (min)" }[k]; h.push(campo(rot, "k_" + k, U.calhaP[k])); });
    h.push("<h4>3. Galeria: concordância e critérios (informe a fonte)</h4>");
    h.push(sel("Concordância dos PVs", "o_concordancia", U.op.concordancia, [["", "(informar)"], ["geratriz", "Geratriz inferior"], ["lamina", "Lâmina"], ["coroa", "Geratriz superior"]]));
    h.push(campo("Perda mínima no PV (m)", "o_perdaPV", U.op.perdaPV)); h.push(campo("Margem do terreno (m)", "o_margemTerreno", U.op.margemTerreno, "Folga entre a linha piezométrica e o terreno do PV")); h.push(campo("Espessura da parede (m)", "o_espParede", U.op.espParede));
    h.push(campo("Velocidade máx. (m/s)", "c_velMax", U.crit.velMax)); h.push(campo("Velocidade mín. (m/s)", "c_velMin", U.crit.velMin)); h.push(campo("Lâmina mín. y/D", "c_yDmin", U.crit.yDmin)); h.push(campo("Lâmina máx. y/D", "c_yDmax", U.crit.yDmax)); h.push(campo("Diâmetro mín. (mm)", "c_diamMin", U.crit.diamMin)); h.push(campo("Recobrimento mín. (m)", "c_recobMin", U.crit.recobMin)); h.push(campo("tc mínimo (min)", "c_tcMin", U.crit.tcMin));
    h.push("<div class='id-l'><label>Fonte</label><input type='text' class='id-w' data-idc='c_fonte' value='" + esc(U.crit.fonte) + "' placeholder='IPR-724 6.5, ou norma municipal'></div>");
    h.push("<button class='id-bt' data-id='critpad' title='Preenche com os valores impressos no IPR-724 6.5 (p. 297-301); edite se a norma local pedir outro'>Critério IPR-724</button>");
    var pend = []; var cc = criterioNum(); ["velMax", "velMin", "yDmax", "diamMin", "recobMin"].forEach(function (k) { if (cc[k] == null) pend.push("Informar o critério " + k + "."); }); if (!cc.fonte) pend.push("Informar a fonte dos critérios."); pend.forEach(function (p) { h.push("<div class='id-pend'>• " + esc(p) + "</div>"); });
    h.push("<h4>Vala e quantitativos</h4>"); h.push(campo("Folga lateral total (m)", "folga", U.folga)); h.push(campo("Berço (m)", "berco", U.berco)); h.push(campo("Escorar a partir de (m)", "escoramentoAPartir", U.escoramentoAPartir, "Decisão do projetista. Vazio = 1,25 m (NBR 17015:2023 4.2.6.1; valor conferido no texto da norma, exemplar de consulta não licenciado à RA — conferir a edição vigente antes de assinar)"));
    h.push("<h4>Etapas e saídas</h4>");
    h.push("<button class='id-bt' data-id='varrer'>Sarjetas e bocas</button><button class='id-bt pri' data-id='calcular'>Calcular galeria</button><button class='id-bt' data-id='dimensionar'>Dimensionar</button><button class='id-bt' data-id='detencao'>Detenção</button><button class='id-bt' data-id='quant'>Quantitativos</button>");
    h.push("<button class='id-bt' data-id='csv'>Planilha (CSV)</button><button class='id-bt' data-id='inp'>SWMM (.inp)</button><button class='id-bt' data-id='memorial'>Memorial</button><button class='id-bt' data-id='pranchas'>Pranchas (PDF)</button><button class='id-bt' data-id='cena3d'>Ver na cena 3D</button>");
    h.push("<h4>Projeto</h4><button class='id-bt' data-id='exemplo'>Carregar exemplo</button><button class='id-bt' data-id='limpar'>Novo projeto</button><button class='id-bt' data-id='salvar'>Salvar na obra</button>");
    e.innerHTML = h.join("");
  }
  function dicaFerr() {
    return { sel: "Clique num PV, trecho ou bacia para editar; arraste um PV para movê-lo.", bacia: "Clique para cada vértice da bacia; para fechar, clique em Fechar bacia (mínimo 3 vértices).", calha: "Dois cliques ao longo da rua: início e fim da sarjeta (a cota vem do terreno).", pv: "Clique na planta para criar um PV (cota lida do terreno).", exutorio: "Clique na planta para o ponto de lançamento.",
      tubo: U.de ? "Clique no PV de jusante (o escoamento vai do primeiro para o segundo)." : "Clique no PV de montante (ou num ponto livre: o PV é criado)." }[U.ferr] || "";
  }
  function selecao() {
    var h = [], n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null, b = U.sel.bacia ? bacPorId(U.sel.bacia) : null;
    if (n) {
      h.push("<div><b>" + esc(n.id) + "</b> — " + esc(n.tipo) + "</div>"); h.push(campo("Cota do terreno (m)", "s_cota", n2(n.cota, 2))); h.push(campo("Vazão concentrada (m³/s)", "s_qConc", n.qConc == null ? "" : n2(n.qConc, 3)));
      h.push(campo("Profundidade inicial (m)", "s_profInicial", n.profInicial == null ? "" : n2(n.profInicial, 2), "Só PV de cabeceira")); h.push(campo("Fundo de saída fixo (m)", "s_cotaFundoSaida", n.cotaFundoSaida == null ? "" : n2(n.cotaFundoSaida, 3), "Fixa a cota do fundo (ex.: ligação em rede existente)"));
      h.push("<div class='id-pend'>Área e C do PV vêm das bacias ligadas a ele (Calcular galeria).</div>");
    } else if (t) {
      h.push("<div><b>" + esc(t.id) + "</b> — " + esc(t.de) + " &rarr; " + esc(t.para) + "</div>"); h.push(sel("Forma", "s_forma", t.forma || "circular", [["circular", "Circular"], ["retangular", "Celular (retangular)"]]));
      if (t.forma === "retangular") { h.push(campo("Largura B (m)", "s_B", t.B == null ? "" : n2(t.B, 2))); h.push(campo("Altura H (m)", "s_H", t.H == null ? "" : n2(t.H, 2))); } else h.push(campo("DN interno (mm)", "s_diam", n2(t.diam, 0)));
      h.push(campo("Comprimento (m)", "s_comp", n2(t.comp, 2))); h.push(campo("Declividade (m/m)", "s_decl", n2(t.decl, 5))); h.push(campo("n de Manning", "s_n", t.n == null ? "" : n2(t.n, 4)));
      h.push("<div><label><input type='checkbox' data-idc='s_travado'" + (t.travado ? " checked" : "") + "> travar (o dimensionamento não muda)</label></div>");
    } else if (b) {
      h.push("<div><b>" + esc(b.id) + "</b> — bacia (" + n2(areaPol(b.poligono) / 1e4, 3) + " ha pelo desenho)</div>"); h.push(campo("Área (ha)", "s_areaHa", b.areaHa == null ? "" : n2(b.areaHa, 3))); h.push(campo("C (escoamento)", "s_C", b.C == null ? "" : n2(b.C, 2), "Ponderado por uso do solo: tabelas com fonte em InfDrenTabelas")); h.push(campo("CN (SCS)", "s_CN", b.CN == null ? "" : n2(b.CN, 0)));
      h.push(campo("tc (min)", "s_tc", b.tc == null ? "" : n2(b.tc, 1), "Tempo de concentração (método das velocidades, TR-55)"));
      h.push(sel("PV de entrada", "s_no", b.no || "", [["", "(sem PV)"]].concat(arr(U.m && U.m.nos).map(function (q) { return [q.id, q.id]; }))));
    } else h.push("<div class='id-pend'>Nada selecionado.</div>");
    return h.join("");
  }
  var ABAS = [["planta", "Planta"], ["bacias", "Bacias"], ["sarjetas", "Sarjetas e bocas"], ["trechos", "Planilha da galeria"], ["pvs", "PVs"], ["perfil", "Perfil"], ["dim", "Dimensionamento"], ["det", "Detenção"], ["qto", "Quantitativos"]];
  var MODOS = [["lamina", "Mapa: y/D"], ["velocidade", "Mapa: velocidade"], ["profundidade", "Mapa: profundidade"]];
  function barraAbas() {
    var e = el("id-abas"); if (!e) return;
    e.innerHTML = ABAS.map(function (a) { return "<button class='id-bt" + (U.aba === a[0] ? " on" : "") + "' data-id='aba' data-a='" + a[0] + "'>" + a[1] + "</button>"; }).join("") + "<span style='flex:1'></span>" +
      MODOS.map(function (a) { return "<button class='id-bt" + (U.modo === a[0] ? " on" : "") + "' data-id='modo' data-m='" + a[0] + "'>" + a[1] + "</button>"; }).join("");
  }
  function msg(m) { U.msg = m ? (Array.isArray(m) ? m : [m]) : []; var e = el("id-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function mudou(k, t) {
    var v = t.type === "checkbox" ? t.checked : t.value;
    if (k.indexOf("c_") === 0) { U.crit[k.slice(2)] = v; U.sujo = true; invalidarCalculo(); painelDepois(); return; }
    if (k.indexOf("o_") === 0) { U.op[k.slice(2)] = v; U.sujo = true; invalidarCalculo(); painelDepois(); return; }
    if (k.indexOf("i_") === 0) { U.idf[k.slice(2)] = v; U.sujo = true; invalidarCalculo(); painelDepois(); return; }
    if (k.indexOf("k_") === 0) { U.calhaP[k.slice(2)] = v; U.sujo = true; return; }
    if (k.indexOf("d_") === 0) { U.det[k.slice(2)] = v; U.sujo = true; return; }
    if (k.indexOf("s_") === 0) { aplicarSel(k.slice(2), v); return; }
    if (["Tr", "fonteTr"].indexOf(k) >= 0) { U[k] = v; U.sujo = true; invalidarCalculo(); painelDepois(); return; }
    if (["material", "dn", "nManning", "folga", "berco", "escoramentoAPartir", "Tadm", "bocaTipo", "bocaL", "passo"].indexOf(k) >= 0) { U[k] = v; U.sujo = true; }
  }
  function invalidarCalculo() { U.res = null; U.dim = null; U.qto = null; U.detRes = null; desenhar(); }
  function painelDepois() { var f = DOC().activeElement, id = f && f.getAttribute ? f.getAttribute("data-idc") : null; painel(); if (id) { var n = DOC().querySelector("#id-esq [data-idc='" + id + "']"); if (n && n.focus) n.focus(); } }
  function aplicarSel(c, v) {
    var n = U.sel.no ? noPorId(U.sel.no) : null, t = U.sel.trecho ? trPorId(U.sel.trecho) : null, b = U.sel.bacia ? bacPorId(U.sel.bacia) : null, x = pnum(v), vazio = String(v).trim() === "";
    if (n) {
      if (c === "cota") { if (!fin(x)) { painel(); return; } n.cota = x; recomp(n.id); }
      else if (c === "qConc" || c === "profInicial" || c === "cotaFundoSaida") { if (vazio) delete n[c]; else if (fin(x)) n[c] = x; }
    } else if (t) {
      if (c === "forma") { t.forma = v; if (v === "retangular" && !(t.B > 0)) { t.B = 1; t.H = 1; } }
      else if (c === "travado") { t.travado = !!v; }
      else if (c === "n") { if (vazio) delete t[c]; else if (fin(x)) t[c] = x; }
      else if (fin(x)) { if (c === "diam") t.diam = x; else if (c === "comp") t.comp = x; else if (c === "decl") t.decl = x; else if (c === "B") t.B = x; else if (c === "H") { t.H = x; t.diam = x * 1000; } }
    } else if (b) {
      if (c === "no") b.no = v; else if (vazio) delete b[c]; else if (fin(x)) b[c] = x;
    }
    invalidar(); atualizar();
  }

  /* ---------------------------------------------------------- planta */
  function tamanhoCanvas() { var cv = el("id-cv"), r = cv.getBoundingClientRect(), w = Math.max(200, Math.round(r.width)), h = Math.max(150, Math.round(r.height)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return [w, h]; }
  function calhasDesenho() { return U.calhas.map(function (c, i) { var s = U.sarj[i]; return { pts: c.pts, excede: !!(s && s.ok && (arr(s.violacoes).length || s.bocas.some(function (b) { return b.excede; }))) }; }); }
  function bocasDesenho() { return U.bocas.map(function (b) { return { id: b.id, x: b.x, z: b.z, tipo: b.tipo, local: b.local, excede: !!b.excede }; }); }
  function desenhar() {
    var cv = el("id-cv"), tab = el("id-tab"); if (!cv) return;
    var emTab = U.aba !== "planta"; cv.style.display = emTab ? "none" : "block"; tab.style.display = emTab ? "block" : "none"; el("id-leg").style.display = U.aba === "planta" ? "block" : "none";
    if (emTab) { tabelas(); return; }
    var wh = tamanhoCanvas(), c = cv.getContext("2d"), V = Z(); c.clearRect(0, 0, wh[0], wh[1]); c.fillStyle = "#f4f7fa"; c.fillRect(0, 0, wh[0], wh[1]);
    var vazio = !U.m || (!arr(U.m.nos).length && !U.bacias.length && !U.calhas.length);
    if (vazio && !extensaoTerreno()) { c.fillStyle = "#4b6580"; c.font = "13px sans-serif"; c.textAlign = "center"; c.fillText("Desenhe bacias, sarjetas e a galeria com as ferramentas da esquerda — ou carregue o exemplo.", wh[0] / 2, wh[1] / 2); legenda(); return; }
    var mv = U.m || modeloVazio(), ext = extensaoTerreno();
    if (!ext && !arr(mv.nos).length) { var xs = [], zs = []; U.bacias.forEach(function (b) { arr(b.poligono).forEach(function (q) { xs.push(q[0]); zs.push(q[1]); }); }); U.calhas.forEach(function (k) { k.pts.forEach(function (q) { xs.push(q.x); zs.push(q.z); }); }); ext = [Math.min.apply(null, xs), Math.min.apply(null, zs), Math.max.apply(null, xs), Math.max.apply(null, zs)]; }
    var v = V.vista(mv, wh[0], wh[1], 44, ext); U.v = v;
    V.desenharPlano(c, mv, U.res, v, { modo: U.modo, sel: { no: U.sel.no, trecho: U.sel.trecho }, eixos: eixosRua(), pendente: U.mouse, de: U.de, bacias: U.bacias, calhas: calhasDesenho(), bocas: bocasDesenho(), rotulosBocas: false });   /* ⚠ o nome da boca sobre o do trecho e o da bacia nao se le: os nomes ficam na aba Sarjetas e bocas */
    if (U.poli.length && global.InfRedeViz) { var z = global.InfRedeViz; c.save(); c.strokeStyle = "#1d4ed8"; c.lineWidth = 1.5; c.setLineDash([5, 3]); c.beginPath(); U.poli.forEach(function (q, j) { var s = z.paraTela(v, q[0], q[1]); if (j) c.lineTo(s[0], s[1]); else c.moveTo(s[0], s[1]); }); c.stroke(); c.setLineDash([]); U.poli.forEach(function (q) { var s = z.paraTela(v, q[0], q[1]); c.fillStyle = "#1d4ed8"; c.fillRect(s[0] - 3, s[1] - 3, 6, 6); }); c.restore(); }
    legenda();
  }
  function legenda() {
    var e = el("id-leg"), V = Z(); if (!e) return;
    if (!U.res || !U.res.ok) { e.innerHTML = "<b>Sem resultado</b><div style='color:#4b6580'>Calcule a galeria para ver o mapa de cores.</div>"; return; }
    var lg = V.legenda(U.res, U.modo, criterioNum()), dec = V.MODOS[U.modo].dec;
    e.innerHTML = "<b>" + esc(lg.titulo) + (lg.un ? " (" + lg.un + ")" : "") + "</b><div class='id-rampa' style='background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></div><div class='id-rn'><span>" + n2(lg.min, dec) + "</span><span>" + n2((lg.min + lg.max) / 2, dec) + "</span><span>" + n2(lg.max, dec) + "</span></div>" +
      lg.marcas.map(function (q) { return "<div>critério " + esc(q.rot) + "</div>"; }).join("") + "<div style='color:#a00000'>Vermelho: trecho fora do critério, ou boca que não dá conta</div><div style='color:#2563eb'>Quadrado azul: boca de lobo</div>";
  }
  function fecharBacia() {
    if (U.poli.length < 3) { msg("A bacia precisa de ao menos 3 vértices."); return; }
    var id = proxId("BA", U.bacias), ha = Math.round(areaPol(U.poli) / 1e4 * 1e4) / 1e4, b = { id: id, areaHa: ha, poligono: U.poli.map(function (q) { return [q[0], q[1]]; }), no: "" };
    var c = U.poli.reduce(function (s, q) { return [s[0] + q[0], s[1] + q[1]]; }, [0, 0]); c = [c[0] / U.poli.length, c[1] / U.poli.length];
    var prox = null, d = Infinity; arr(U.m && U.m.nos).forEach(function (n) { var q = Math.hypot(n.x - c[0], n.z - c[1]); if (n.tipo !== "exutorio" && q < d) { d = q; prox = n; } }); if (prox) b.no = prox.id;
    U.bacias.push(b); U.poli = []; U.sel = { no: null, trecho: null, bacia: id }; invalidar(); msg("Bacia " + id + " criada (" + n2(ha, 3) + " ha pelo desenho)" + (prox ? ", ligada ao PV mais próximo (" + prox.id + ")" : "") + ". Informe C, CN e tc."); atualizar();
  }
  function mouse(ev, tipo) {
    if (!U.aberto || !U.m || U.aba !== "planta") { if (tipo === "up") U.arr = null; return; }
    var cv = el("id-cv"), r = cv.getBoundingClientRect(), px = (ev.clientX - r.left) * cv.width / r.width, py = (ev.clientY - r.top) * cv.height / r.height, V = Z(), v = U.v;
    if (tipo === "up") { if (U.arr) { var an = noPorId(U.arr.id); if (an) { recomp(an.id); invalidar(); atualizar(); } U.arr = null; } return; }
    if (ev.target !== cv && !U.arr) return;
    if (!v) { v = V.vista(U.m, cv.width, cv.height, 44, extensaoTerreno()); U.v = v; }
    var cap = V.capturar(U.m, v, px, py, { raio: 12, eixos: eixosRua() });
    if (tipo === "move") {
      if (U.arr) { var no = noPorId(U.arr.id); if (no) { no.x = Math.round(cap.x * 100) / 100; no.z = Math.round(cap.z * 100) / 100; no.cota = cotaTerreno(no.x, no.z) || no.cota; desenhar(); } }
      else if ((U.ferr === "tubo" && U.de) || (U.ferr === "calha" && U.calhaA)) { U.mouse = { x: cap.x, z: cap.z }; desenhar(); }
      return;
    }
    if (U.ferr === "sel") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null, bacia: null }; U.arr = { id: cap.noId }; }
      else { var tid = V.trechoEm(U.m, v, px, py, 8), bid = null; if (!tid) U.bacias.forEach(function (b) { if (!bid && noDentro(b.poligono, cap.x, cap.z)) bid = b.id; }); U.sel = { no: null, trecho: tid, bacia: tid ? null : bid }; }
      painel(); desenhar();
    } else if (U.ferr === "bacia") { U.poli.push([Math.round(cap.x * 100) / 100, Math.round(cap.z * 100) / 100]); painel(); desenhar(); }
    else if (U.ferr === "calha") {
      if (!U.calhaA) { U.calhaA = { x: cap.x, z: cap.z }; U.mouse = null; msg("Clique no fim da sarjeta."); desenhar(); }
      else { var k = novaCalha(U.calhaA, { x: cap.x, z: cap.z }); U.calhaA = null; U.mouse = null; U.sarj = []; U.bocas = []; invalidar(); msg(k ? "Sarjeta " + k.id + " criada (" + n2(k.pts[k.pts.length - 1].s, 1) + " m). Informe n, Sx, C e tempo de entrada e use Sarjetas e bocas." : "Sarjeta sem comprimento."); atualizar(); }
    } else if (U.ferr === "pv" || U.ferr === "exutorio") {
      if (cap.tipo === "no") { U.sel = { no: cap.noId, trecho: null, bacia: null }; painel(); desenhar(); return; }
      var nn = novoNo(cap.x, cap.z, U.ferr); U.sel = { no: nn.id, trecho: null, bacia: null }; invalidar(); atualizar();
    } else if (U.ferr === "tubo") {
      var alvo = cap.tipo === "no" ? noPorId(cap.noId) : novoNo(cap.x, cap.z, "pv");
      if (!U.de) { U.de = alvo.id; U.mouse = null; invalidar(); }
      else { var a = noPorId(U.de), t = novoTrecho(a, alvo); U.de = alvo.id; U.mouse = null; if (t) U.sel = { no: null, trecho: t.id, bacia: null }; invalidar(); }
      atualizar();
    }
  }

  /* ---------------------------------------------------------- tabelas e abas */
  function tabela(cab, linhas, foraIdx) {
    var h = ["<table class='id-t'><tr>" + cab.map(function (c) { return "<th>" + esc(c) + "</th>"; }).join("") + "</tr>"];
    linhas.forEach(function (l, i) { h.push("<tr" + (foraIdx && foraIdx[i] ? " class='fora'" : "") + ">" + l.map(function (c) { return "<td>" + (typeof c === "object" && c && c.html ? c.html : esc(c)) + "</td>"; }).join("") + "</tr>"); });
    h.push("</table>"); return h.join("");
  }
  function pendList(h, l) { arr(l).forEach(function (p) { h.push("<div class='id-pend'>• " + esc(p) + "</div>"); }); }
  function curvaSvg(d) {
    var p = d.puls, w = 560, hh = 240, mx = Math.max.apply(null, p.I.concat(p.O)) || 1, tmax = p.t[p.t.length - 1] || 1, i, a = [], b = [];
    function X(t) { return 46 + t / tmax * (w - 60); } function Y(q) { return hh - 28 - q / mx * (hh - 50); }
    for (i = 0; i < p.t.length; i++) { a.push(X(p.t[i]).toFixed(1) + "," + Y(p.I[i]).toFixed(1)); b.push(X(p.t[i]).toFixed(1) + "," + Y(p.O[i]).toFixed(1)); }
    return "<svg width='" + w + "' height='" + hh + "' style='border:1px solid #d3e0ee;background:#fff'><polyline fill='none' stroke='#2563eb' stroke-width='2' points='" + a.join(" ") + "'/><polyline fill='none' stroke='#c2410c' stroke-width='2' points='" + b.join(" ") + "'/>" +
      "<line x1='46' y1='" + (hh - 28) + "' x2='" + (w - 14) + "' y2='" + (hh - 28) + "' stroke='#555'/><line x1='46' y1='12' x2='46' y2='" + (hh - 28) + "' stroke='#555'/>" +
      "<text x='" + (w - 14) + "' y='42' font-size='11' text-anchor='end' fill='#1c2733'>Q (m³/s): máx. " + n2(mx, 3) + "</text><text x='" + (w - 14) + "' y='" + (hh - 10) + "' font-size='11' text-anchor='end' fill='#1c2733'>t (min): " + n2(tmax / 60, 0) + "</text>" +
      "<text x='" + (w - 150) + "' y='24' font-size='11' fill='#2563eb'>Entrada</text><text x='" + (w - 90) + "' y='24' font-size='11' fill='#c2410c'>Saída (laminada)</text></svg>";
  }
  function tabelas() {
    var e = el("id-tab"), h = [], r = U.res;
    if (!U.m) { e.innerHTML = "<div class='id-pend'>Sem projeto.</div>"; return; }
    function precisaCalc() { return "<div class='id-pend'>Calcule a galeria para ver esta aba.</div>"; }
    if (U.aba === "bacias") {
      if (!U.bacias.length) h.push("<div class='id-pend'>Sem bacias: use a ferramenta Bacia na planta (um clique por vértice) ou carregue o exemplo. A vazão vem do método racional (área até 80 ha) ou do hidrograma SCS/TR-55, pelo motor da hidrologia.</div>");
      else {
        h.push("<div style='margin-bottom:6px'>Vazão de cada bacia pelo motor (HEC-22 eq. 4.1, p. 23). Faltando IDF, Tr, C ou tc, a linha mostra a pendência em vez de um número.</div>");
        var lin = U.bacias.map(function (b) { var v = vazaoBacia(b); return [b.id, n2(b.areaHa, 3), b.C == null ? "—" : n2(b.C, 2), b.CN == null ? "—" : n2(b.CN, 0), b.tc == null ? "—" : n2(b.tc, 1), b.no || "—", v && v.ok ? n2(v.i, 1) : "—", v && v.ok ? n2(v.Q, 3) : "pendente", v && v.ok ? txt(v.escolha) : txt(v && v.motivo), { html: "<button class='id-bt' data-id='rmbacia' data-i='" + esc(b.id) + "'>remover</button>" }]; });
        h.push(tabela(["Bacia", "Área (ha)", "C", "CN", "tc (min)", "PV de entrada", "i (mm/h)", "Q (m³/s)", "Método / pendência", ""], lin));
        h.push("<div class='id-pend'>Cada PV que recebe bacias passa a ter a soma das áreas, o C ponderado por área e o maior tc quando você clica em Calcular galeria.</div>");
      }
    } else if (U.aba === "sarjetas") {
      if (!U.calhas.length) h.push("<div class='id-pend'>Sem sarjetas: ferramenta Sarjeta, dois cliques ao longo da rua, e depois Sarjetas e bocas.</div>");
      else {
        h.push(tabela(["Sarjeta", "Comprimento (m)", "Lado", "n", "Sx", "C", "tc entrada", ""], U.calhas.map(function (c) { return [c.id, n2(c.pts[c.pts.length - 1].s, 1), c.lado > 0 ? "direito" : "esquerdo", c.n == null ? "—" : n2(c.n, 3), c.Sx == null ? "—" : n2(c.Sx, 3), c.C == null ? "—" : n2(c.C, 2), c.tEntrada == null ? "—" : n2(c.tEntrada, 0), { html: "<button class='id-bt' data-id='rmcalha' data-i='" + esc(c.id) + "'>remover</button>" }]; })));
        if (!U.sarj.length) h.push("<div class='id-pend'>Preencha n, Sx, C, tempo de entrada, largura de contribuição e o alagamento admissível e clique em Sarjetas e bocas.</div>");
        else {
          U.sarj.forEach(function (s, i) { if (!s.ok) { h.push("<div class='id-pend'>" + esc(U.calhas[i] ? U.calhas[i].id : "") + ": " + esc(s.motivo) + "</div>"); pendList(h, s.pendencias.slice(1)); } });
          var bl = U.bocas; h.push("<h4>Bocas de lobo sugeridas (" + bl.length + ")</h4>");
          if (bl.length) h.push(tabela(["Boca", "Local", "L (m)", "s (m)", "Q chegando (m³/s)", "Captada (m³/s)", "Passa (m³/s)", "Alagamento T (m)", "PV de ligação", "Motivo"], bl.map(function (b) { var lg = U.ligacao && U.ligacao[b.id]; return [b.id, b.local, n2(b.L, 2), n2(b.s, 1), n2(b.Qapp, 3), n2(b.Qi, 3), n2(b.Qb, 3), n2(b.T, 2), lg ? lg.no + " (" + n2(lg.dist, 1) + " m)" : "—", b.excede ? "NÃO FECHA: " + b.motivo : b.motivo]; }), bl.map(function (b) { return b.excede; })).replace("<table class='id-t'>", "<table class='id-t id-ult'>"));
          U.sarj.forEach(function (s) { if (s.ok) { pendList(h, s.avisos); pendList(h, s.pendencias); } });
        }
      }
    } else if (U.aba === "pvs") {
      if (!r) h.push(precisaCalc()); else {
        h.push("<div style='margin-bottom:6px'>Cota do terreno, cota do fundo de saída e profundidade de cada PV; degraus na chegada e linha piezométrica (NA) com o aviso de extravasamento.</div>");
        h.push(tabela(["PV", "Tipo", "CT (m)", "CF saída (m)", "Prof. (m)", "NA (m)", "Origem do fundo", "Chegadas e degraus (m)"], r.listaNos.map(function (n) { return [n.id, n.tipo, n2(n.cota, 3), n2(n.cotaFundoSaida, 3), n2(n.profundidade, 2), n2(n.hgl, 3) + (n.extravasa ? " EXTRAVASA" : ""), n.origem, n.degraus.map(function (d) { return d.trecho + ": " + n2(d.altura, 2); }).join("; ")]; }), r.listaNos.map(function (n) { return n.extravasa; })));
      }
    } else if (U.aba === "trechos") {
      if (!r) h.push(precisaCalc()); else { var p = R().planilha(r); h.push("<div style='margin-bottom:6px'>Planilha de galerias (modelo do IPR-724 p. 295-301). Vermelho = fora do critério informado.</div>"); h.push(tabela(p.cab, p.linhas, r.listaTrechos.map(function (t) { return t.fora; }))); }
    } else if (U.aba === "perfil") {
      if (!r) h.push(precisaCalc()); else {
        var cs = global.InfEsgoto.coletores(r);
        h.push("<div class='id-l'><label>Coletor</label><select id='id-col' data-idc='coletor'>" + cs.map(function (c, i) { return "<option value='" + i + "'" + (i === U.coletor ? " selected" : "") + ">" + esc(c.id + ": " + c.nos[0] + " até " + c.nos[c.nos.length - 1] + (c.ramalDe ? " (ramal do " + c.ramalDe + ")" : "")) + "</option>"; }).join("") + "</select></div>");
        h.push("<canvas id='id-cvp' width='1100' height='400' style='width:100%;max-width:1100px;border:1px solid #d3e0ee;background:#fff'></canvas>");
      }
    } else if (U.aba === "dim") {
      var d = U.dim;
      if (!d) h.push("<div class='id-pend'>Informe os critérios e clique em Dimensionar. O programa só PROPÕE: nada muda na galeria sem o botão Aplicar.</div>");
      else if (!d.ok) { h.push("<div class='id-pend'>" + esc(d.motivo || "Não foi possível dimensionar.") + "</div>"); pendList(h, d.pendencias); }
      else {
        h.push("<div>" + (d.converge ? "<span class='id-ok'>Os critérios informados foram atendidos com a série de diâmetros abaixo.</span>" : "<span style='color:#a00000'>Os critérios NÃO foram atendidos: ver os avisos e os trechos fora do critério.</span>") + "</div>");
        h.push(tabela(["Trecho", "Seção atual", "Seção proposta", "Decl. atual", "Decl. proposta", "Motivo"], arr(d.mudancas).map(function (c) { function sc(x) { return x.forma === "retangular" ? n2(x.B, 2) + " x " + n2(x.H, 2) + " m" : "DN " + n2(x.diam, 0); } return [c.trecho, sc(c.de), sc(c.para), n2(c.de.decl, 5), n2(c.para.decl, 5), arr(c.motivos).join("; ")]; })));
        if (!arr(d.mudancas).length) h.push("<div class='id-ok'>Nenhuma troca necessária.</div>");
        pendList(h, d.avisos); if (arr(d.mudancas).length) h.push("<button class='id-bt pri' data-id='aplicar-dim'>Aplicar as trocas propostas</button>");
      }
    } else if (U.aba === "det") {
      h.push("<div style='margin-bottom:6px'>Detenção: curva cota x volume exata a partir da superfície do terreno dentro do retângulo informado, estrutura de saída (orifício e vertedor) e laminação de Puls (HEC-22 eq. 10.45, p. 226). Nada é assumido: preencha tudo com a fonte.</div>");
      var tl = [["x0", "Canto 1: x (m)"], ["z0", "Canto 1: z (m)"], ["x1", "Canto 2: x (m)"], ["z1", "Canto 2: z (m)"], ["hMin", "Cota do fundo (m)"], ["hMax", "Cota máxima da curva (m)"], ["passos", "Passos da curva"], ["h0", "Lâmina inicial (m)"], ["cotaTransbordo", "Cota de transbordo (m)"], ["orifCota", "Orifício: cota inferior (m)"], ["orifDiam", "Orifício: diâmetro (m)"], ["vertCota", "Vertedor: soleira (m)"], ["vertL", "Vertedor: largura (m)"], ["chuva", "Chuva (mm/h por bloco; separe por ;)"], ["passoMin", "Passo da chuva (min)"]];
      h.push("<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:2px 18px;max-width:900px'>" + tl.map(function (q) { return campo(q[1], "d_" + q[0], U.det[q[0]]); }).join("") + "</div>");
      h.push(sel("Bacia que alimenta", "d_bacia", U.det.bacia, [["", "(primeira)"]].concat(U.bacias.map(function (b) { return [b.id, b.id]; }))));
      h.push("<button class='id-bt pri' data-id='detencao'>Calcular detenção</button>");
      var dr = U.detRes;
      if (dr && !dr.ok) { pendList(h, dr.pendencias); if (dr.motivo) h.push("<div class='id-pend'>" + esc(dr.motivo) + "</div>"); }
      else if (dr && dr.ok) {
        var q = dr.puls; h.push("<div style='margin-top:8px'><b>Resultado</b> (" + esc(dr.nome) + ")</div>");
        h.push("<div style='display:flex;gap:18px;align-items:flex-start;flex-wrap:wrap'><div>" + tabela(["Grandeza", "Valor"], [["Pico de entrada (m³/s)", n2(q.picoEntrada, 3)], ["Pico de saída (m³/s)", n2(q.picoSaida, 3)], ["Amortecimento", n2(q.amortecimento * 100, 1) + " %"], ["Volume máximo armazenado (m³)", n2(q.volumeMax, 1)], ["Lâmina máxima: cota (m)", n2(q.hMax, 2)], ["Volume que entrou (m³)", n2(q.volEntrou, 1)], ["Volume que saiu (m³)", n2(q.volSaiu, 1)], ["Extravasou", q.extravasa ? "SIM: " + n2(q.extravasado, 1) + " m³" : "não"]], [0, 0, 0, 0, 0, 0, 0, q.extravasa]) + "</div><div>" + curvaSvg(dr) + "</div></div>"); pendList(h, q.avisos);
      }
    } else if (U.aba === "qto") {
      var qq = U.qto;
      if (!qq) h.push("<div class='id-pend'>Clique em Quantitativos para levantar tubos, células, PVs por faixa de profundidade, bocas de lobo, vala, escoramento, reaterro, pavimento e a detenção a partir do traçado calculado.</div>");
      else if (!arr(qq.itens).length) { h.push("<div class='id-pend'>Não há itens.</div>"); pendList(h, qq.pendencias); }
      else {
        h.push(tabela(["Chave", "Descrição", "Un", "Quantidade", "Situação", "Código"], qq.itens.map(function (i) { return [i.chave, i.descricao, i.un, n2(i.qtd, 2), i.status || "PENDENTE", i.codigo || "—"]; })));
        pendList(h, qq.pendencias);
        h.push("<div class='id-pend'>Código de composição só aparece com UM candidato na base carregada; com zero ou mais de um, a linha fica PENDENTE com a quantidade. O escoramento é decisão do projetista.</div>");
      }
    }
    e.innerHTML = h.join("");
    if (U.aba === "perfil" && r) {
      var cs2 = global.InfEsgoto.coletores(r), c = cs2[Math.min(U.coletor, cs2.length - 1)], cvp = el("id-cvp"), sc = el("id-col");
      if (sc) sc.addEventListener("change", function () { U.coletor = Number(sc.value); tabelas(); });
      if (c && cvp) Z().desenharPerfil(cvp.getContext("2d"), cvp.width, cvp.height, global.InfEsgoto.perfil(r, c, terrenoFn(), 2), "Perfil do coletor " + c.id + " — terreno, fundo, topo do tubo e linha piezométrica");
    }
  }

  /* ---------------------------------------------------------- acoes */
  function carregarExemplo() {
    U.m = exemplo(); U.bacias = exemploBacias(); U.nome = "Loteamento de exemplo"; U.sel = { no: null, trecho: null, bacia: null }; U.sarj = []; U.bocas = [];
    var terr = U.m; U.calhas = []; var k, pa = [], pb = []; for (k = 0; k <= 40; k++) pa.push({ s: k * 10, x: k * 10, z: 153.3, y: cotaTerreno(k * 10, 150) - 0.1 }); for (k = 0; k <= 15; k++) pb.push({ s: k * 10, x: 203.3, z: 150 - k * 10, y: cotaTerreno(200, 150 - k * 10) - 0.1 });
    function mk(id, pts) { return { id: id, lado: 1, pts: pts.map(function (q) { return { s: q.s, x: q.x, z: q.z, y: Math.round(q.y * 1000) / 1000 }; }), Sx: 0.02, W: 0.3, a: 0.018, n: 0.016, h: 0.15, largContrib: 25, C: 0.7, tEntrada: 10 }; }
    U.calhas = [mk("RUA-A-D", pa), mk("RUA-B-D", pb)]; void terr;
    msg(["Exemplo carregado: galeria de 13 PVs, 8+4 bacias e duas sarjetas, só com a geometria de teste: IDF, Tr, n e critérios começam VAZIOS (nenhum número é assumido).", "Informe a IDF com a fonte, o Tr, o alagamento admissível, o n e os critérios (ou use Critério IPR-724), depois calcule."]);
  }
  function acao(a, t) {
    if (a === "fechar") fechar();
    else if (a === "ferr") { U.ferr = t.getAttribute("data-f"); U.de = null; U.mouse = null; U.calhaA = null; U.poli = []; painel(); desenhar(); if (U.ferr === "bacia") msg("Clique para cada vértice da bacia; depois use o botão Fechar bacia, à esquerda."); }
    else if (a === "aba") { U.aba = t.getAttribute("data-a"); barraAbas(); desenhar(); }
    else if (a === "modo") { U.modo = t.getAttribute("data-m"); barraAbas(); desenhar(); if (U.cena) U.cena.atualizar(U.modo, criterioNum()); }
    else if (a === "apagar") { apagarSel(); atualizar(); }
    else if (a === "cotas") { arr(U.m && U.m.nos).forEach(function (n) { n.cota = cotaTerreno(n.x, n.z) || n.cota; }); arr(U.m && U.m.nos).forEach(function (n) { recomp(n.id); }); invalidar(); msg("Cotas dos PVs relidas da superfície do terreno" + (terrenoFn() ? "." : " (não há superfície no projeto: cotas mantidas).")); atualizar(); }
    else if (a === "calcular") calcular();
    else if (a === "varrer") varrerSarjetas();
    else if (a === "dimensionar") dimensionar();
    else if (a === "aplicar-dim") aplicarDim();
    else if (a === "detencao") detencao();
    else if (a === "quant") quantitativos();
    else if (a === "csv") { if (!U.res && !calcular()) return; baixar((U.nome || "drenagem") + "-planilha.csv", R().csv(U.res), "text/csv;charset=utf-8"); toast("Planilha da galeria baixada (CSV)."); }
    else if (a === "inp") exportarInp();
    else if (a === "memorial") memorial();
    else if (a === "pranchas") pranchas();
    else if (a === "cena3d") { if (U.cena) desligar3d(); else ligar3d(); }
    else if (a === "critpad") { var cp = R().criterioPadrao(); CRIT.forEach(function (k) { if (cp[k] != null) U.crit[k] = String(cp[k]).replace(".", ","); }); U.crit.fonte = cp.fonte; U.sujo = true; invalidarCalculo(); painel(); msg("Critérios preenchidos com os valores do IPR-724 (6.5, p. 297-301): edite se a norma municipal pedir outro."); }
    else if (a === "exemplo") { carregarExemplo(); invalidar(); atualizar(); }
    else if (a === "limpar") { U.m = modeloVazio(); U.bacias = []; U.calhas = []; U.sarj = []; U.bocas = []; U.poli = []; U.sel = { no: null, trecho: null, bacia: null }; U.de = null; invalidar(); msg("Projeto novo."); atualizar(); }
    else if (a === "salvar") salvar();
    else if (a === "rmbacia") { var ib = t.getAttribute("data-i"); U.bacias = U.bacias.filter(function (b) { return b.id !== ib; }); invalidar(); atualizar(); }
    else if (a === "rmcalha") { var ic = t.getAttribute("data-i"); U.calhas = U.calhas.filter(function (c) { return c.id !== ic; }); U.sarj = []; U.bocas = []; invalidar(); atualizar(); }
    else if (a === "fechar-bacia") fecharBacia();
    else if (a === "cancelar-bacia") { U.poli = []; painel(); desenhar(); }
  }

  /* ---------------------------------------------------------- cena 3D do BIM */
  function faixa() {
    var f = el("inf-dren-cena");
    if (!f) {
      f = DOC().createElement("div"); f.id = "inf-dren-cena"; DOC().body.appendChild(f);
      f.addEventListener("click", function (e) { var t = e.target; while (t && t !== f && !(t.getAttribute && t.getAttribute("data-id3"))) t = t.parentNode; if (t && t !== f) acao3d(t.getAttribute("data-id3")); });
    }
    return f;
  }
  function barraFaixa() {
    var f = faixa(), lg = U.res ? Z().legenda(U.res, U.modo, criterioNum()) : null, dec = Z().MODOS[U.modo].dec;
    f.innerHTML = "<b>Drenagem na cena 3D</b><button data-id3='modo'>" + esc(MODOS.filter(function (m) { return m[0] === U.modo; })[0][1]) + "</button><button data-id3='raiox' title='Mostra a galeria enterrada por dentro do terreno'>Raio-X: " + (U.raioX !== false ? "ligado" : "desligado") + "</button>" +
      (lg ? "<span>" + n2(lg.min, dec) + " <span style='display:inline-block;width:120px;height:9px;vertical-align:middle;border:1px solid #888;background:linear-gradient(90deg," + lg.stops.map(function (s) { return s.cor + " " + Math.round(s.f * 100) + "%"; }).join(",") + ")'></span> " + n2(lg.max, dec) + "</span>" : "") + (global.InfCenaSolidos ? global.InfCenaSolidos.botoesHtml("id3", U) : "") + "<button data-id3='janela'>Voltar à janela</button><button data-id3='desligar'>Desligar</button>";
  }
  function acao3d(a) {
    if (global.InfCenaSolidos && global.InfCenaSolidos.acaoUI(a, U, { religar: function () { desligar3d(true); ligar3d(); }, redesenhar: barraFaixa, trecho: function () { return U.sel && U.sel.trecho != null ? U.sel.trecho : (U.res && U.res.listaTrechos[0] ? U.res.listaTrechos[0].id : null); }, terreno: terrenoFn, msg: msg })) return;
    if (a === "modo") { var i = MODOS.map(function (m) { return m[0]; }).indexOf(U.modo); U.modo = MODOS[(i + 1) % MODOS.length][0]; barraFaixa(); if (U.cena) U.cena.atualizar(U.modo, criterioNum()); }
    else if (a === "raiox") { U.raioX = U.raioX === false; if (U.cena) U.cena.raioX(U.raioX); barraFaixa(); }
    else if (a === "janela") { desligar3d(true); var e = el("inf-dren"); if (e) e.style.display = "flex"; U.aberto = true; atualizar(); }
    else if (a === "desligar") desligar3d();
  }
  function ligar3d() { if (global.InfJanela) global.InfJanela.voltar(RAIZ);   /* a cena 3D usa o documento principal */
    var b = B(), c = b && b.cenaApresentacao ? b.cenaApresentacao() : null;
    if (!U.res && !calcular()) return false;
    if (!c) { msg("A vista 3D do projeto não está aberta: abra o projeto em 3D e tente de novo."); return false; }
    var r = Z().cena3d(c, U.m, U.res, { exag: 6, raioX: U.raioX !== false, esquematico: U.esquematico === true, calhas: calhasDesenho(), eixos: eixosRua(), bocas: bocasDesenho().map(function (q, i) { return Object.assign({}, q, { y: U.bocas[i].y, L: U.bocas[i].L }); }), criarPV: global.InfFamilias && global.InfFamilias.criarPV ? global.InfFamilias.criarPV : null }); if (!r.ok) { msg(r.motivo); return false; }
    U.cena = r; r.atualizar(U.modo, criterioNum()); try { var cap = {}; U.bocas.forEach(function (q) { cap[q.id] = q.Qi; }); if (r.aguaNasBocas) r.aguaNasBocas(cap); } catch (e0) {} try { if (b.desenharSempre) b.desenharSempre(true); } catch (e) {}
    var e2 = el("inf-dren"); if (e2) e2.style.display = "none"; barraFaixa(); faixa().style.display = "flex"; return true;
  }
  function desligar3d(manterJanela) {
    var f = el("inf-dren-cena"); if (f) f.style.display = "none";
    if (U.cena) { try { U.cena.destruir(); } catch (e) {} U.cena = null; try { var b = B(); if (b && b.desenharSempre) b.desenharSempre(false); } catch (e2) {} }
    if (!manterJanela) { U.aberto = true; var e = el("inf-dren"); if (e) { e.style.display = "flex"; atualizar(); } }
  }

  /* ---------------------------------------------------------- abrir e fechar */
  function atualizar() { if (!U.aberto) return; montar(); painel(); barraAbas(); desenhar(); var e = el("id-msg"); if (e) e.textContent = U.msg.join("\n"); }
  function abrir() {
    if (RAIZ && global.InfJanela && global.InfJanela.destacada(RAIZ)) { try { RAIZ.ownerDocument.defaultView.focus(); } catch (eF) {} return true; }   /* já está na janela separada */
    if (!DOC() || !R() || !Z()) return false;
    if (!U.m) { if (!carregarDaObra()) U.m = modeloVazio(); }
    U.aberto = true; montar(); el("inf-dren").style.display = "flex";
    try { if (global.InfJanela) global.InfJanela.adotar(el("inf-dren"), { tipo: "inf-dren", aoFechar: fechar, aoRedimensionar: desenhar }); } catch (eJan) {}
    atualizar(); global.setTimeout(atualizar, 60); return true;
  }
  function fechar() { if (global.InfJanela) global.InfJanela.voltar(RAIZ); if (U.sujo && U.m && (arr(U.m.nos).length || U.bacias.length)) { try { salvar(); } catch (e) {} } desligar3d(true); U.aberto = false; var e = el("inf-dren"); if (e) e.style.display = "none"; }

  var InfDrenUI = {
    ativo: previa, abrir: abrir, fechar: fechar, atualizar: atualizar, calcular: calcular, _U: U, _dados: dadosDoc, _terreno: terrenoFn, _exemplo: carregarExemplo, acoplamento: function () { return { bocas: U.bocas, galeria: U.res, calhas: U.calhas }; }, _acao: acao, _salvar: salvar, _carregar: carregarDaObra,
    configurar: function (o) { Object.keys(o || {}).forEach(function (k) { if (["crit", "op", "idf", "calhaP", "det"].indexOf(k) >= 0) Object.keys(o[k]).forEach(function (j) { U[k][j] = String(o[k][j]); }); else U[k] = o[k]; }); U.sujo = true; atualizar(); },
    aba: function (a) { U.aba = a; barraAbas(); desenhar(); }, modo: function (m) { U.modo = m; barraAbas(); desenhar(); }, cena3d: function (on) { return on === false ? (desligar3d(), true) : ligar3d(); },
    registrar: function (reg) {
      var Rb = global.BimRibbon;
      if (!previa() || !Rb || !R() || !reg) return false;
      Rb.acrescentar("massa-terreno", "Massa e terreno", "Drenagem", [
        { id: "inf-dren-abrir", rotulo: "Drenagem\npluvial", icone: "planta", grande: true, dica: "Desenhe as bacias, as sarjetas e a galeria de águas pluviais sobre o terreno; calcule a vazão de cada bacia (racional ou SCS), as bocas de lobo, a lâmina, a velocidade e a linha piezométrica de cada trecho com os critérios que você informar; dimensione a galeria (só propõe), lamine a detenção por Puls, levante os quantitativos e gere planilha, arquivo do SWMM, memorial, perfis e pranchas." }
      ], "anotar");
      reg["inf-dren-abrir"] = function () { abrir(); return true; };
      return true;
    }
  };
  global.InfDrenUI = InfDrenUI;
  if (typeof module !== "undefined" && module.exports) module.exports = InfDrenUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
