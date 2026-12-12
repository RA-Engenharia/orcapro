/* =====================================================================
 * infponte.js — PONTE / PONTILHÃO (OBRA DE ARTE ESPECIAL): A OP, A GEOMETRIA PARAMÉTRICA, AS AÇÕES E OS QUANTITATIVOS (INF-14 parte 1, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 * A tela (janela, 3D, planta) é do js/infponteui.js. Ações/trem-tipo/Courbon/envoltórias: js/infpontecarga.js · dados com fonte: js/infpontedados.js · memorial: js/infpontememorial.js · pranchas: js/infpontepranchas.js.
 * A PONTE NASCE DE UM TRECHO DO EIXO: a op guarda o TRECHO amostrado do eixo e do greide (`trecho: [s, x, z, y, …]`, y = cota do greide no eixo = topo do pavimento) e, opcionalmente, o perfil do terreno sob o eixo
 *   (`terr: [s, y, …]`). A tela monta isso a partir do eixo/greide (js/infeixoui.js) e da superfície do projeto; sem eixo, `trechoReto` gera um trecho reto (x, z, azimute, cota inicial, rampa). O resolvedor só lê a op (replay puro).
 * TIPOS: "vigas" (longarinas pré-moldadas I ou moldadas, 2 a N, com laje e transversinas) · "laje" (laje maciça, pontilhão) · "mista" (longarinas de aço + laje de concreto: SÓ GEOMETRIA e peso; sem verificação do aço).
 * PARTES: encontros (parede frontal, cortina, alas, laje de transição), pilares e travessas, aparelhos de apoio (neoprene: geometria e quadro), barreira New Jersey ou guarda-corpo, passeios, pavimento, juntas.
 * VÃOS: `vaos[k]` = distância EIXO A EIXO entre apoios (pilares/encontros); os aparelhos ficam a `apoio.afast` do eixo do apoio de cada lado da junta; o VÃO TEÓRICO de cálculo é Lt = vão − 2·afast; a viga tem
 *   comprimento vão − junta. A ponte é de VÃOS BIAPOIADOS (isostáticos); continuidade, balanços e fundações ficam para a parte 2.
 * ⚠ PADRÕES (dimensões da viga, laje, apoios, encontro, pilar, barreira, folga lateral…) são PRÉ-DIMENSIONAMENTO ILUSTRATIVO do projetista, não de norma: aparecem como "premissa" no memorial. O 3D é para ver e conferir
 *   a implantação; os QUANTITATIVOS saem das áreas das seções (polígonos) × comprimentos, nunca da soma dos sólidos 3D. Códigos SINAPI/SICRO: sempre PENDENTES. Aço: PENDENTE (parte 2).
 * AS OPS (prefixo inf + id; a última op de cada id vale; "…Apagar" remove):
 *   infPonte       { id, nome?, tipo, eixoId?, sIni, trecho:[s,x,z,y,…], terr?:[s,y,…], vaos:[…], secao:{…}, viga:{…}, laje:{…}, apoio:{…}, junta:{…}, encontro:{…}, pilar:{…}, gabarito:{…}, premissas:{…}, cotasBase?:[…] }
 *   infPonteApagar { id, alvo }
 * ⚠ Este arquivo se registra no replay do BimEdit e depois põe o js/infops.js de novo no fim da fila (o infops aceita QUALQUER op inf*): op malformada é descartada no sanear, a bem formada é preservada.
 * Teste: node tools/test-infponte.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function DD() { return dep("InfPonteDados", "./infpontedados.js"); }
  function CG() { return dep("InfPonteCarga", "./infpontecarga.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r3(v) { return Math.round(v * 1e3) / 1e3; }
  function r4(v) { return Math.round(v * 1e4) / 1e4; }
  function r2(v) { return Math.round(v * 100) / 100; }
  var LIMITE = 192 * 1024, OPS = ["infPonte", "infPonteApagar"], MAX_EST = 900, MAX_VAOS = 12, TIPOS = ["vigas", "laje", "mista"];
  function ehPonte(o) { return !!o && typeof o.op === "string" && OPS.indexOf(o.op) >= 0; }
  function estacaTxt(s) { if (!fin(s)) return "?"; var k = Math.floor(s / 20 + 1e-9), r = s - k * 20; return k + "+" + (r < 10 ? "0" : "") + r.toFixed(2).replace(".", ","); }

  /* ---------- padrões (premissas do projetista) e faixas ---------- */
  var PADRAO = {
    secao: { larguraPista: 8, nFaixas: 2, passeioEsq: 0, passeioDir: 0, barreira: "newjersey", barreiraLarg: 0.4, barreiraAlt: 0.8, decl: 2, ePav: 0.08, hLaje: 0.2, balanco: 1.2, nLong: 4, espac: 0, nTransvInter: 1, transvB: 0.25, transvH: 0, hPasseio: 0.2, guardaAlt: 1.1, guardaPasso: 2 },
    viga: { h: 0, bs: 0.7, ts: 0.12, bi: 0.5, ti: 0.15, tw: 0.2 },
    laje: { h: 0 },
    apoio: { a: 0.3, b: 0.4, t: 0.04, afast: 0.25 },
    junta: { abertura: 0.05 },
    encontro: { bT: 0.8, eCortina: 0.3, alaComp: 3, alaEsp: 0.3, ltr: 4, eTr: 0.25, embut: 1 },
    pilar: { forma: "circular", D: 1, nPil: 0, bT: 1, hT: 1, balancoTrav: 0.9, embut: 1 },
    gabarito: { tipo: "nenhum", cota: null, folga: null, fonte: "" },
    premissas: { gammaC: 25, gammaAco: 77.8, gammaPav: 24, recap: 2, precast: true, agrupar: false, cia: true, nFaixasCNF: 0 },
    /* PARTE 2 (14C): premissas da verificação das seções (js/infpontever.js). fck e CAA SEM fonte na biblioteca para pontes: premissa do projetista (status "não conferida") */
    arm: { fck: 35, fyk: 500, caa: 3, controleRigoroso: false, modeloCis: "I", theta: 30, tMeses: 70, t0Meses: 1, kConcLaje: 1, lajeBef: 0 },
    /* PARTE 2 (14O): produtividades INFORMADAS pelo usuário; 0 = não informado (a duração fica PENDENTE: nada é inventado). Datas ISO "AAAA-MM-DD" */
    obra: { dataIni: "", diasSemana: 5, diasCanteiro: 0, diasFundApoio: 0, prodEncontro: 0, prodPilar: 0, prodAparelho: 0, prodPremold: 0, prodLanc: 0, prodTransv: 0, prodLaje: 0, prodBarreira: 0, prodPav: 0, prodJunta: 0, diasCura: 0, diasAterro: 0, diasDesmob: 0, guindRaio: 0, guindCap: 0, pistas: 0, larguraPista: 0 }
  };
  var FAIXA = {
    secao: { larguraPista: [3, 40], nFaixas: [1, 8], passeioEsq: [0, 6], passeioDir: [0, 6], barreiraLarg: [0.1, 1], barreiraAlt: [0.3, 1.5], decl: [0, 6], ePav: [0, 0.4], hLaje: [0.1, 0.6], balanco: [0.2, 3], nLong: [2, 12], espac: [0, 8], nTransvInter: [0, 6], transvB: [0.1, 0.8], transvH: [0, 3], hPasseio: [0.05, 0.4], guardaAlt: [0.8, 1.4], guardaPasso: [0.5, 4] },
    viga: { h: [0, 4], bs: [0.2, 2.5], ts: [0.05, 0.5], bi: [0.2, 1.5], ti: [0.05, 0.6], tw: [0.1, 0.6] },
    laje: { h: [0, 2] },
    apoio: { a: [0.1, 0.8], b: [0.1, 1], t: [0.01, 0.2], afast: [0.1, 1] },
    junta: { abertura: [0.01, 0.3] },
    encontro: { bT: [0.3, 3], eCortina: [0.15, 1], alaComp: [0.5, 15], alaEsp: [0.15, 1], ltr: [0, 10], eTr: [0.15, 0.6], embut: [0, 6] },
    pilar: { D: [0.3, 3], nPil: [0, 8], bT: [0.4, 3], hT: [0.4, 3], balancoTrav: [0, 3], embut: [0, 8] },
    premissas: { gammaC: [15, 35], gammaAco: [60, 90], gammaPav: [15, 30], recap: [0, 10], nFaixasCNF: [0, 10] },
    arm: { fck: [20, 50], fyk: [500, 500], caa: [1, 4], theta: [30, 45], tMeses: [1, 70], t0Meses: [0.1, 12], kConcLaje: [1, 6], lajeBef: [0, 12] },
    obra: { diasSemana: [1, 7], diasCanteiro: [0, 3650], diasFundApoio: [0, 3650], prodEncontro: [0, 1e5], prodPilar: [0, 1e5], prodAparelho: [0, 1e5], prodPremold: [0, 1e5], prodLanc: [0, 1e5], prodTransv: [0, 1e5], prodLaje: [0, 1e5], prodBarreira: [0, 1e5], prodPav: [0, 1e6], prodJunta: [0, 1e5], diasCura: [0, 365], diasAterro: [0, 365], diasDesmob: [0, 3650], guindRaio: [0, 200], guindCap: [0, 2000], pistas: [0, 40], larguraPista: [0, 20] }
  };
  /* longarina MISTA (aço): perfil I soldado — padrão ILUSTRATIVO; a altura sai de L/20 quando não informada */
  var VIGA_ACO = { h: 0, bs: 0.35, ts: 0.025, bi: 0.45, ti: 0.032, tw: 0.0125 };
  function blocoViga(def, tipo) { def = def || {}; if (tipo !== "mista") return bloco(def, "viga"); var d = {}; Object.keys(VIGA_ACO).forEach(function (k) { d[k] = def[k] != null && def[k] !== "" ? def[k] : VIGA_ACO[k]; }); return bloco(d, "viga"); }
  function bloco(def, nome) {
    def = def || {}; var P = PADRAO[nome], F = FAIXA[nome] || {}, o = {};
    Object.keys(P).forEach(function (k) {
      var pv = P[k], v = def[k];
      if (typeof pv === "number") { var n = num(v, NaN); if (!fin(n)) n = pv; if (F[k]) n = Math.min(F[k][1], Math.max(F[k][0], n)); o[k] = r4(n); }
      else if (typeof pv === "boolean") o[k] = v == null ? pv : (v === true || v === "true" || v === "sim");
      else if (k === "barreira") o[k] = ["newjersey", "guardacorpo", "nenhuma"].indexOf(v) >= 0 ? v : pv;
      else if (k === "forma") o[k] = v === "retangular" ? "retangular" : "circular";
      else o[k] = v == null ? pv : txt(v).slice(0, 200);
    });
    return o;
  }

  /* ---------- as ops ---------- */
  function flatN(v, passo, max, dec) { var o = [], L = arr(v), i, j; for (i = 0; i + passo - 1 < L.length && o.length < max * passo; i += passo) { var t = []; for (j = 0; j < passo; j++) { var x = num(L[i + j], NaN); if (!fin(x)) { t = null; break; } t.push(x); } if (t) t.forEach(function (x) { o.push(dec === 4 ? r4(x) : r3(x)); }); } return o; }
  function opPonte(def) {
    def = def || {}; if (def.id == null) return null;
    var tr = flatN(def.trecho, 4, MAX_EST, 3), vaos = arr(def.vaos).map(function (v) { return num(v, NaN); }).filter(function (v) { return fin(v) && v >= 2 && v <= 200; }).slice(0, MAX_VAOS).map(r3), sIni = num(def.sIni, NaN);
    if (tr.length < 8 || !vaos.length || !fin(sIni)) return null;
    var o = { op: "infPonte", id: String(def.id), tipo: TIPOS.indexOf(def.tipo) >= 0 ? def.tipo : "vigas", sIni: r3(sIni), trecho: tr, vaos: vaos };
    if (txt(def.nome)) o.nome = txt(def.nome).slice(0, 80);
    if (def.eixoId != null && def.eixoId !== "") o.eixoId = String(def.eixoId).slice(0, 120);
    var te = flatN(def.terr, 2, MAX_EST, 3); if (te.length >= 4) o.terr = te;
    o.secao = bloco(def.secao, "secao"); o.viga = blocoViga(def.viga, o.tipo); o.laje = bloco(def.laje, "laje"); o.apoio = bloco(def.apoio, "apoio"); o.junta = bloco(def.junta, "junta");
    o.encontro = bloco(def.encontro, "encontro"); o.pilar = bloco(def.pilar, "pilar"); o.premissas = bloco(def.premissas, "premissas"); o.arm = bloco(def.arm, "arm"); o.obra = bloco(def.obra, "obra");
    var g = def.gabarito || {}, gb = { tipo: ["agua", "via"].indexOf(g.tipo) >= 0 ? g.tipo : "nenhum", fonte: txt(g.fonte).slice(0, 200) }; var gc = num(g.cota, NaN), gf = num(g.folga, NaN); if (fin(gc)) gb.cota = r3(gc); if (fin(gf)) gb.folga = r3(gf); o.gabarito = gb;
    if (arr(def.cotasBase).length) o.cotasBase = arr(def.cotasBase).slice(0, MAX_VAOS + 1).map(function (v) { var n = num(v, NaN); return fin(n) ? r3(n) : null; });
    var pc = def.carga; if (pc && typeof pc === "object") { var c = {}; ["P", "entreRodas", "entreEixos", "faixaLarg", "faixaComp", "pPista", "pPasseio", "ciaValor", "ciaDist", "civConstante"].forEach(function (k) { var v = num(pc[k], NaN); if (fin(v)) c[k] = r4(v); }); if (pc.majorarPasseio === false || pc.majorarPasseio === "false") c.majorarPasseio = false; if (Object.keys(c).length) o.carga = c; }
    return o;
  }
  function opApagar(id) { return { op: "infPonteApagar", id: "ap" + String(id) + "-" + Date.now().toString(36), alvo: String(id) }; }
  function valida(o) {
    if (!ehPonte(o)) return undefined;
    var n; try { n = JSON.stringify(o).length; } catch (e) { return false; }
    if (n > LIMITE || o.id == null) return false;
    if (o.op === "infPonteApagar") return o.alvo != null;
    if (!Array.isArray(o.trecho) || o.trecho.length < 8 || o.trecho.length % 4 || o.trecho.length > MAX_EST * 4 || o.trecho.some(function (v) { return !fin(v) || Math.abs(v) > 1e7; })) return false;
    if (!Array.isArray(o.vaos) || !o.vaos.length || o.vaos.length > MAX_VAOS || o.vaos.some(function (v) { return !fin(v) || v < 2 || v > 200; })) return false;
    if (!fin(o.sIni) || TIPOS.indexOf(o.tipo) < 0) return false;
    if (o.terr != null && (!Array.isArray(o.terr) || o.terr.length % 2 || o.terr.length > MAX_EST * 2)) return false;
    if (o.nome != null && (typeof o.nome !== "string" || o.nome.length > 80)) return false;
    return true;
  }
  function ultimas(ops) {
    var M = {}, ordem = [];
    arr(ops).forEach(function (o) {
      if (!o || typeof o.op !== "string") return;
      if (o.op === "infPonte" && o.id != null) { if (!M[o.id]) ordem.push(String(o.id)); M[o.id] = o; }
      else if (o.op === "infPonteApagar" && o.alvo != null) { delete M[o.alvo]; ordem = ordem.filter(function (q) { return q !== String(o.alvo); }); }
    });
    var v = {}; return ordem.filter(function (q) { if (v[q] || !M[q]) return false; v[q] = 1; return true; }).map(function (q) { return M[q]; });
  }

  /* ---------- o trecho do eixo ---------- */
  /* trecho reto: { x0, z0, az (rad; 0 = −z, no sentido do js/infeixo.js), s0, s1, y0, i (m/m), passo } → [s, x, z, y, …] */
  function trechoReto(d) {
    var s0 = num(d.s0, 0), s1 = num(d.s1, s0 + 50), az = num(d.az, 0), x0 = num(d.x0, 0), z0 = num(d.z0, 0), y0 = num(d.y0, 0), i = num(d.i, 0), pas = Math.max(0.5, num(d.passo, 2.5)), n = Math.max(1, Math.ceil((s1 - s0) / pas)), k, o = [];
    for (k = 0; k <= n; k++) { var s = s0 + (s1 - s0) * k / n, t = s - s0; o.push(r3(s), r3(x0 + Math.sin(az) * t), r3(z0 - Math.cos(az) * t), r3(y0 + i * t)); }
    return o;
  }
  function amostrarTrecho(tr) {
    var S = [], X = [], Z = [], Y = [], i; for (i = 0; i + 3 < tr.length; i += 4) { S.push(tr[i]); X.push(tr[i + 1]); Z.push(tr[i + 2]); Y.push(tr[i + 3]); }
    var n = S.length, T = { S: S, X: X, Z: Z, Y: Y, n: n, s0: S[0], s1: S[n - 1] };
    function seg(s) { var lo = 0, hi = n - 2; if (s <= S[0]) return 0; if (s >= S[n - 1]) return n - 2; while (lo < hi) { var m = (lo + hi + 1) >> 1; if (S[m] <= s) lo = m; else hi = m - 1; } return lo; }
    function tang(k) { var ds = Math.sqrt(Math.pow(X[k + 1] - X[k], 2) + Math.pow(Z[k + 1] - Z[k], 2)) || 1; return [(X[k + 1] - X[k]) / ds, (Z[k + 1] - Z[k]) / ds]; }
    /* s, afastamento (+ à direita no sentido crescente), altura sobre o greide do eixo → [x, y, z] (fora do trecho, prolonga as pontas) */
    T.ponto = function (s, off, h) {
      var k = seg(s), t = tang(k), u = (s - S[k]) / ((S[k + 1] - S[k]) || 1), x = X[k] + (X[k + 1] - X[k]) * u, z = Z[k] + (Z[k + 1] - Z[k]) * u, y = Y[k] + (Y[k + 1] - Y[k]) * u;
      return [x + off * (-t[1]), y + (h || 0), z + off * t[0]];
    };
    T.greide = function (s) { var k = seg(s), u = (s - S[k]) / ((S[k + 1] - S[k]) || 1); return Y[k] + (Y[k + 1] - Y[k]) * u; };
    T.azimute = function (s) { var t = tang(seg(s)); return Math.atan2(t[0], -t[1]); };
    return T;
  }
  function perfilEm(flat, s) {
    var L = arr(flat), n = L.length / 2, i; if (n < 1) return null; if (n === 1) return L[1];
    if (s <= L[0]) return L[1]; if (s >= L[(n - 1) * 2]) return L[(n - 1) * 2 + 1];
    for (i = 0; i + 1 < n; i++) if (s >= L[i * 2] && s <= L[i * 2 + 2]) { var u = (s - L[i * 2]) / ((L[i * 2 + 2] - L[i * 2]) || 1); return L[i * 2 + 1] + (L[i * 2 + 3] - L[i * 2 + 1]) * u; }
    return null;
  }
  function estacoes(s0, s1, passo) { var n = Math.max(1, Math.ceil((s1 - s0) / (passo || 3))), o = [], k; for (k = 0; k <= n; k++) o.push(s0 + (s1 - s0) * k / n); return o; }

  /* ---------- polígonos ---------- */
  function areaPoly(P) { var a = 0, i; for (i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length]; a += P[i][0] * q[1] - q[0] * P[i][1]; } return Math.abs(a) / 2; }
  function perimPoly(P) { var a = 0, i; for (i = 0; i < P.length; i++) { var q = P[(i + 1) % P.length]; a += Math.sqrt(Math.pow(q[0] - P[i][0], 2) + Math.pow(q[1] - P[i][1], 2)); } return a; }
  /* seção I da longarina centrada em x0, com o TOPO em h0 (descendo) */
  function polyViga(v, x0, h0) {
    var hw = v.h - v.ts - v.ti;
    return [[x0 - v.bs / 2, h0], [x0 + v.bs / 2, h0], [x0 + v.bs / 2, h0 - v.ts], [x0 + v.tw / 2, h0 - v.ts], [x0 + v.tw / 2, h0 - v.ts - hw], [x0 + v.bi / 2, h0 - v.ts - hw], [x0 + v.bi / 2, h0 - v.h], [x0 - v.bi / 2, h0 - v.h], [x0 - v.bi / 2, h0 - v.ts - hw], [x0 - v.tw / 2, h0 - v.ts - hw], [x0 - v.tw / 2, h0 - v.ts], [x0 - v.bs / 2, h0 - v.ts]];
  }
  /* parte da transversina (altura th, topo alinhado ao topo da viga) que cai DENTRO das mesas da longarina: área (m²) da mesa superior e da inferior além da alma, na faixa de altura da transversina.
     Por vão entre longarinas o desconto é transvB × esta área (as duas mesas vizinhas avançam metade cada); mesa limitada ao espaçamento. */
  function excessoMesas(v, th, esp) {
    var bs = Math.min(v.bs, esp), bi = Math.min(v.bi, esp), topo = Math.max(0, bs - v.tw) * Math.min(th, v.ts), base = Math.max(0, bi - v.tw) * Math.max(0, Math.min(th, v.h) - (v.h - v.ti));
    return topo + base;
  }
  /* perfil New Jersey (ILUSTRATIVO) em (u para dentro da borda externa, h sobre o pavimento); a base desce à laje */
  function polyBarreira(wb, hb, ePav) { var w = wb; return [[0, -ePav], [w, -ePav], [w, 0.08], [w * 0.75, 0.33], [Math.min(0.18, w * 0.45), hb], [0, hb]]; }
  function orelhas(P) {
    var n = P.length, idx = [], i, s = 0; for (i = 0; i < n; i++) idx.push(i); for (i = 0; i < n; i++) { var a = P[i], b = P[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } if (s < 0) idx.reverse();
    var tri = [], g = 0;
    function cr(u, v, w) { return (v[0] - u[0]) * (w[1] - u[1]) - (v[1] - u[1]) * (w[0] - u[0]); }
    function dentro(p, a, b, c) { return cr(a, b, p) >= -1e-12 && cr(b, c, p) >= -1e-12 && cr(c, a, p) >= -1e-12; }
    while (idx.length > 3 && g++ < 800) {
      var cortou = false;
      for (i = 0; i < idx.length; i++) {
        var i0 = idx[(i + idx.length - 1) % idx.length], i1 = idx[i], i2 = idx[(i + 1) % idx.length], A = P[i0], B = P[i1], C = P[i2];
        if (cr(A, B, C) <= 1e-12) continue;
        var ok = true, j; for (j = 0; j < idx.length; j++) { var k = idx[j]; if (k === i0 || k === i1 || k === i2) continue; if (dentro(P[k], A, B, C)) { ok = false; break; } }
        if (ok) { tri.push([i0, i1, i2]); idx.splice(i, 1); cortou = true; break; }
      }
      if (!cortou) break;
    }
    if (idx.length === 3) tri.push([idx[0], idx[1], idx[2]]); return tri;
  }

  /* ---------- a seção transversal ---------- */
  function normalizar(op) {
    var P = { tipo: op.tipo, secao: bloco(op.secao, "secao"), viga: blocoViga(op.viga, op.tipo), laje: bloco(op.laje, "laje"), apoio: bloco(op.apoio, "apoio"), junta: bloco(op.junta, "junta"), encontro: bloco(op.encontro, "encontro"), pilar: bloco(op.pilar, "pilar"), premissas: bloco(op.premissas, "premissas"), arm: bloco(op.arm, "arm"), obra: bloco(op.obra, "obra"), gabarito: op.gabarito || { tipo: "nenhum" } };
    var vmax = 0; arr(op.vaos).forEach(function (v) { if (v > vmax) vmax = v; });
    P.sug = {}; P.auto = [];
    if (!(P.viga.h > 0)) { var dv = op.tipo === "mista" ? 20 : 15; P.viga.h = r2(Math.max(0.6, Math.round(vmax / dv / 0.05) * 0.05)); P.auto.push("altura da viga = L/" + dv + " (regra prática do projetista, não normativa): " + P.viga.h.toFixed(2).replace(".", ",") + " m"); }
    if (!(P.laje.h > 0) && op.tipo === "laje") { P.laje.h = r2(Math.max(0.3, Math.round(vmax / 20 / 0.05) * 0.05)); P.auto.push("espessura da laje maciça = L/20 (regra prática do projetista, não normativa): " + P.laje.h.toFixed(2).replace(".", ",") + " m"); }
    if (!(P.secao.transvH > 0)) P.secao.transvH = r2(P.viga.h * 0.8);
    if (!(P.laje.h > 0)) P.laje.h = r2(Math.max(0.3, Math.round(vmax / 20 / 0.05) * 0.05));
    if (!(P.pilar.nPil > 0)) P.pilar.nPil = P.secao.larguraPista >= 6 ? 2 : 1;
    return P;
  }
  function secaoGeo(P) {
    var s = P.secao, wb = s.barreira === "nenhuma" ? 0 : (s.barreira === "guardacorpo" ? 0.3 : s.barreiraLarg), pE = s.passeioEsq, pD = s.passeioDir, Bp = s.larguraPista, B = pE + wb + Bp + wb + pD, xL = -B / 2, xR = B / 2;
    var pista = [xL + pE + wb, xR - pD - wb], passeios = []; if (pE > 0) passeios.push([xL, xL + pE]); if (pD > 0) passeios.push([xR - pD, xR]);
    var dec = s.decl / 100, ePav = s.ePav, hL = P.tipo === "laje" ? P.laje.h : s.hLaje, n = P.tipo === "laje" ? 1 : Math.max(2, Math.round(s.nLong)), xs = [], b = s.balanco, sp, i, avisos = [];
    if (n === 1) { xs = [0]; sp = 0; b = B / 2; }
    else {
      if (s.espac > 0) { sp = s.espac; b = (B - (n - 1) * sp) / 2; } else { sp = (B - 2 * b) / (n - 1); }
      if (b < 0.2) { avisos.push("As longarinas (" + n + " × " + r2(sp) + " m) não cabem na largura de " + r2(B) + " m: o balanço da laje ficou " + r2(b) + " m."); }
      for (i = 0; i < n; i++) xs.push(-B / 2 + b + i * sp);
    }
    /* altura (relativa ao greide do eixo) da face superior da LAJE e do pavimento em cada afastamento */
    function hPav(off) { return -dec * Math.abs(off); }
    function hLajeTopo(off) { return hPav(off) - ePav; }
    return { B: B, xL: xL, xR: xR, wb: wb, pista: pista, passeios: passeios, Bp: Bp, n: n, xs: xs, esp: sp, balanco: b, dec: dec, ePav: ePav, hL: hL, hPav: hPav, hLajeTopo: hLajeTopo, avisos: avisos };
  }
  function polySecaoLaje(G) {
    var xL = G.xL, xR = G.xR, ht = G.hLajeTopo, hL = G.hL;
    return [[xL, ht(xL)], [0, ht(0)], [xR, ht(xR)], [xR, ht(xR) - hL], [0, ht(0) - hL], [xL, ht(xL) - hL]];
  }
  function polyPavimento(G) { var p0 = G.pista[0], p1 = G.pista[1], hp = G.hPav, ht = G.hLajeTopo; return [[p0, hp(p0)], [0, hp(0)], [p1, hp(p1)], [p1, ht(p1)], [0, ht(0)], [p0, ht(p0)]]; }

  function tipoExc(P, G) { return excessoMesas(P.viga, P.secao.transvH, G.esp); }
  /* ---------- a ponte resolvida ---------- */
  function fm(v, c) { return v != null && fin(Number(v)) ? Number(v).toFixed(c).replace(".", ",") : "pendente"; }
  function resolver(op) {
    var Dd = DD(), C = CG(), P = normalizar(op), T = amostrarTrecho(op.trecho), G = secaoGeo(P), prm = P.premissas, tipo = op.tipo;
    var el = { tipo: "ponte", id: String(op.id), nome: txt(op.nome) || "Ponte", ok: true, op: op, avisos: G.avisos.slice(), pendencias: [], premissasAuto: P.auto.slice() };
    var N = op.vaos.length, sP = [op.sIni], k, i;
    for (k = 0; k < N; k++) sP.push(sP[k] + op.vaos[k]);
    var jw = P.junta.abertura, af = P.apoio.afast, tn = P.apoio.t, Bw = G.B;
    if (sP[0] < T.s0 - 1e-6 || sP[N] > T.s1 + 1e-6) el.avisos.push("O trecho do eixo (" + estacaTxt(T.s0) + " a " + estacaTxt(T.s1) + ") não cobre a ponte (" + estacaTxt(sP[0]) + " a " + estacaTxt(sP[N]) + "): as pontas foram prolongadas em reta.");
    var enc = P.encontro, ltrFim = sP[0] - enc.bT / 2 - enc.ltr;
    if (enc.ltr > 0 && (ltrFim < T.s0 - 1e-6 || sP[N] + enc.bT / 2 + enc.ltr > T.s1 + 1e-6)) el.avisos.push("O trecho do eixo termina antes do fim da laje de transição: ela e as alas foram prolongadas em reta.");
    var hV = tipo === "laje" ? 0 : P.viga.h, yTopoLaje = function (s) { return T.greide(s) - G.ePav; };
    /* a face inferior da superestrutura no afastamento off: laje (ou laje + viga) */
    function hFundo(off) { return G.hLajeTopo(off) - G.hL - hV; }
    var offsExt = tipo === "laje" ? [G.xR] : [G.xs[0], G.xs[G.xs.length - 1]], hFundoMin = Math.min.apply(null, offsExt.map(hFundo).concat([hFundo(0)]));

    /* ---- apoios ---- */
    var apoios = [], pilares = arr(op.cotasBase);
    for (k = 0; k <= N; k++) {
      var s = sP[k], yg = T.greide(s), tipoA = (k === 0 || k === N) ? "encontro" : "pilar", capTopo = yg + hFundoMin - tn, base = null, terr = perfilEm(op.terr, s), usar = pilares[k];
      var embut = tipoA === "encontro" ? enc.embut : P.pilar.embut;
      if (fin(usar)) base = usar; else if (terr != null) base = terr - embut;
      var altBase = base != null ? capTopo - base : null;
      var a = { k: k, tipo: tipoA, s: s, estaca: estacaTxt(s), yGreide: yg, capTopo: capTopo, base: base, terreno: terr, altura: altBase, aparelhos: 0, dirFundo: k === 0 ? -1 : (k === N ? 1 : 0) };
      if (base == null) el.pendencias.push("pendente: cota da base do " + (tipoA === "encontro" ? "encontro " : "pilar ") + (k === 0 ? "inicial" : (k === N ? "final" : k)) + " (sem perfil do terreno sob o eixo; informe a cota da base).");
      else if (altBase < 0.3) el.avisos.push("Apoio " + k + ": a base (" + fm(base, 2) + ") fica a menos de 0,30 m do topo da travessa (" + fm(capTopo, 2) + ").");
      apoios.push(a);
    }
    /* ---- vãos ---- */
    var vaos = [], nAp = tipo === "laje" ? 0 : G.n * 2;
    for (k = 0; k < N; k++) {
      var L = op.vaos[k], Lt = L - 2 * af, Lv = L - jw, s0 = sP[k] + jw / 2, s1 = sP[k + 1] - jw / 2;
      if (Lt < 1) el.avisos.push("Vão " + (k + 1) + ": o vão teórico (" + fm(Lt, 2) + " m) ficou menor que 1 m com o afastamento dos aparelhos de " + fm(af, 2) + " m.");
      var yFundoIni = T.greide(s0) + hFundoMin, yFundoFim = T.greide(s1) + hFundoMin, yMin = Infinity; estacoes(s0, s1, 2).forEach(function (q) { var yy = T.greide(q) + hFundoMin; if (yy < yMin) yMin = yy; });
      vaos.push({ k: k, n: k + 1, s0: s0, s1: s1, sApoio0: sP[k], sApoio1: sP[k + 1], L: L, Lt: Lt, Lv: Lv, yGreide0: T.greide(sP[k]), yGreide1: T.greide(sP[k + 1]), yFundoMin: yMin, estaca0: estacaTxt(sP[k]), estaca1: estacaTxt(sP[k + 1]) });
    }
    apoios.forEach(function (a) { var adj = (a.k > 0 ? 1 : 0) + (a.k < N ? 1 : 0); a.aparelhos = adj * (tipo === "laje" ? 2 : G.n); });

    /* ---- seções e áreas ---- */
    var aLaje = areaPoly(polySecaoLaje(G)), aPav = areaPoly(polyPavimento(G)), aViga = tipo === "laje" ? 0 : areaPoly(polyViga(P.viga, 0, 0)), pvPoly = polyViga(P.viga, 0, 0);
    var barPoly = P.secao.barreira === "newjersey" ? polyBarreira(G.wb, P.secao.barreiraAlt, G.ePav) : (P.secao.barreira === "guardacorpo" ? [[0, -G.ePav], [G.wb, -G.ePav], [G.wb, 0.25], [0, 0.25]] : null);
    var aBar = barPoly ? areaPoly(barPoly) : 0;
    var passeioArea = G.passeios.reduce(function (t, q) { return t + (q[1] - q[0]) * (P.secao.hPasseio + G.ePav); }, 0);
    var gAco = tipo === "mista";

    /* ---- peso próprio por longarina (kN/m), com o coeficiente da NBR 8681:2025 de cada componente ---- */
    var cmb = Dd.COMB, gc = prm.gammaC, gpav = prm.gammaPav, gam = function (k0) { return prm.agrupar ? cmb.gAgrupado.valor : cmb[k0].valor; };
    var xs = G.xs, n = G.n, sec = { xs: xs, pista: G.pista, passeios: G.passeios }, modelo = C.courbonModelo(xs);
    var partilha = function (a, b) { return xs.map(function (_, i0) { var c0 = C.coefCourbon(modelo, i0); return c0.a + c0.b * (a + b) / 2; }); };   /* fração (η médio em [a,b]) da carga UNIFORME em [a,b] que cabe a cada longarina (rigidez infinita das transversinas; o permanente não é posicionável: η negativo conta) */
    function linhaPartilha(x0) { return C.courbon(xs, x0); }
    var comp = [];
    if (tipo !== "laje") {
      /* tributária da laje: metade do vão de cada lado; a externa leva o balanço inteiro */
      var tribs = xs.map(function (x, i0) { var esq = i0 === 0 ? x - G.xL : (x - xs[i0 - 1]) / 2, dir = i0 === n - 1 ? G.xR - x : (xs[i0 + 1] - x) / 2; return esq + dir; });
      comp.push({ nome: gAco ? "Longarina de aço" : "Longarina " + (prm.precast ? "pré-moldada" : "moldada no local"), g: xs.map(function () { return aViga * (gAco ? prm.gammaAco : gc); }), gamma: gAco ? gam("gAco") : (prm.precast ? gam("gPreMoldado") : gam("gMoldadoLocal")) });
      comp.push({ nome: "Laje do tabuleiro (faixa tributária)", g: xs.map(function (x, i0) { return G.hL * tribs[i0] * gc; }), gamma: gam("gMoldadoLocal") });
      var volTv = P.secao.transvB * (P.secao.transvH * Math.max(0, G.esp - P.viga.tw) - tipoExc(P, G)) * (n - 1), nTv = 2 + P.secao.nTransvInter;
      comp.push({ nome: "Transversinas (média no vão)", g: xs.map(function (_, i0) { return 0; }), gamma: gam("gMoldadoLocal"), _vol: volTv, _n: nTv });
    } else {
      comp.push({ nome: "Laje maciça (largura total)", g: [aLaje * gc], gamma: gam("gMoldadoLocal") });
    }
    var pavLin = (aPav * gpav + prm.recap * G.Bp);   /* kN/m de tabuleiro (pavimento + recapeamento) */
    comp.push({ nome: "Pavimento + recapeamento (Courbon)", g: tipo === "laje" ? [pavLin] : partilha(G.pista[0], G.pista[1]).map(function (f) { return f * pavLin; }), gamma: gam("gConstrutivos") });
    if (aBar > 0) {
      var xb0 = G.xL + P.secao.passeioEsq + G.wb / 2, xb1 = G.xR - P.secao.passeioDir - G.wb / 2;
      var gb = aBar * gc, f0 = linhaPartilha(xb0), f1 = linhaPartilha(xb1);
      comp.push({ nome: "Barreiras (2) (Courbon)", g: tipo === "laje" ? [2 * gb] : xs.map(function (_, i0) { return gb * (f0[i0] + f1[i0]); }), gamma: gam("gMoldadoLocal") });
    }
    if (G.passeios.length) {
      var gp = G.passeios.map(function (q) { return { area: (q[1] - q[0]) * (P.secao.hPasseio + G.ePav), cx: (q[0] + q[1]) / 2 }; });
      comp.push({ nome: "Passeios (Courbon)", g: tipo === "laje" ? [gp.reduce(function (t, q) { return t + q.area * gc; }, 0)] : xs.map(function (_, i0) { return gp.reduce(function (t, q) { return t + q.area * gc * linhaPartilha(q.cx)[i0]; }, 0); }), gamma: gam("gMoldadoLocal") });
    }

    /* ---- validade do método de Courbon (rigidez infinita das transversinas): vale para tabuleiro ESTREITO em relação ao vão e com transversinas ---- */
    if (tipo !== "laje") {
      var Lmin = Math.min.apply(null, vaos.map(function (v) { return v.Lt; }));
      if (Lmin / G.B < 2) el.avisos.push("Courbon fora da faixa de validade: o vão teórico (" + fm(Lmin, 2) + " m) é menos de 2 vezes a largura do tabuleiro (" + fm(G.B, 2) + " m; Lt/B = " + fm(Lmin / G.B, 2) + "). Com o tabuleiro largo para o vão a distribuição transversal real difere da de Courbon (não conservador em geral): confira por grelha ou Guyon-Massonnet (critério usual da literatura, não conferido contra a norma).");
      if (!(P.secao.nTransvInter >= 1)) el.avisos.push("Courbon sem transversina intermediária: o método supõe rigidez transversal infinita (transversinas); só com as de apoio a distribuição pode ser menos favorável que a calculada. Informe ao menos uma transversina intermediária ou confira por grelha.");
    }
    /* ---- as ações móveis por longarina e a envoltória de cada vão ---- */
    var nFx = prm.nFaixasCNF > 0 ? Math.round(prm.nFaixasCNF) : Math.round(P.secao.nFaixas), cnfR = C.cnf(nFx), cargaPrm = op.carga || {};
    var estruturaCIA = "concreto";   /* "aco" SÓ quando a estrutura inteira é de aço; a ponte mista tem laje de concreto: CIA do concreto/misto (1,25) */
    var secT = { xs: xs, pista: G.pista, passeios: G.passeios }, tts = C.tremTipoTodas(secT, cargaPrm), cache = {};
    var vlist = vaos.map(function (v) {
      var key = r3(v.Lt) + "|" + v.k; var Lt = Math.max(0.5, v.Lt), civR = C.civ(Lt, cargaPrm), gs = [], i0, ponta = Math.max(0, (v.Lv - v.Lt) / 2);   /* pontas da viga além do aparelho: só carregam a REAÇÃO */
      /* as transversinas viram carga uniforme: volume por vão × γ / (comprimento × nº de longarinas) */
      var ttV = tts, envs = [];
      for (i0 = 0; i0 < tts.length; i0++) {
        gs = comp.map(function (cc) { var gv = cc._vol != null ? cc._vol * (cc._n || 0) / Math.max(1, Lt) * gc / n : (cc.g.length > i0 ? cc.g[i0] : cc.g[0]); return { nome: cc.nome, g: gv, gamma: cc.gamma }; });
        envs.push(C.envoltoria(Lt, tts[i0], gs, { n: 20, civ: civR.valor, cnf: cnfR.valor, majorarPasseio: cargaPrm.majorarPasseio !== false, ponta: ponta, cia: { cia: prm.cia !== false, ciaValor: cargaPrm.ciaValor, ciaDist: cargaPrm.ciaDist, estrutura: estruturaCIA } }));
      }
      var melhor = 0; envs.forEach(function (e, ii) { if (e.resumo.MsdMax > envs[melhor].resumo.MsdMax) melhor = ii; });
      /* o MÁXIMO DE CADA GRANDEZA entre TODAS as longarinas (a do maior M não é necessariamente a da maior reação nem do maior cortante) */
      var crit = {}, qual = {}; ["MsdMax", "VsdMax", "MgMax", "MqkMax", "VqkMax", "MfreqMax", "MqpMax", "MraraMax", "Rg", "RqCar", "Rqk", "Rsd", "Rtotal"].forEach(function (kk) {
        var best = -Infinity, bi = 0; envs.forEach(function (e, ii) { var vv = kk === "Rtotal" ? e.resumo.Rg + e.resumo.Rqk : e.resumo[kk]; if (vv > best + 1e-9) { best = vv; bi = ii; } }); crit[kk] = best; qual[kk] = bi + 1; });
      return { vao: v, civ: civR, envs: envs, melhor: melhor, crit: crit, qual: qual, ponta: ponta };
    });
    /* transversinas: o `g` das transversinas por vão (kN/m) vai no quadro; recompõe o resumo do peso */
    var carga = { avisoNorma: C.AVISO_NORMA, cnf: cnfR, nFaixas: nFx, tremTipo: tts.map(function (t) { return { i: t.i, xv: r3(t.xv), Q: r3(t.Q), q1: r3(t.q1), q2: r3(t.q2), eta: [r4(t.eta.a), r4(t.eta.b)], etaRodas: t.etaRodas.map(r4) }; }), pesoProprio: comp.map(function (cc) { return { nome: cc.nome, gamma: cc.gamma, g: cc._vol != null ? [r3(cc._vol * cc._n * gc / Math.max(1, vaos[0].Lt) / n)] : cc.g.map(r3) }; }),
      vaos: vlist.map(function (q) { var R = q.crit; return { n: q.vao.n, Lt: r3(q.vao.Lt), civ: r4(q.civ.valor), longarinaCritica: q.melhor + 1, longarinaPor: q.qual, pontaViga: r3(q.ponta), MsdMax: r2(R.MsdMax), VsdMax: r2(R.VsdMax), MgMax: r2(R.MgMax), MqkMax: r2(R.MqkMax), VqkMax: r2(R.VqkMax), Rg: r2(R.Rg), RqCar: r2(R.RqCar), Rqk: r2(R.Rqk), Rsd: r2(R.Rsd), MfreqMax: r2(R.MfreqMax), MqpMax: r2(R.MqpMax), MraraMax: r2(R.MraraMax) }; }) };
    /* aparelhos: reação característica por aparelho (permanente + móvel majorada) e tensão média */
    var aparelho = { a: P.apoio.a, b: P.apoio.b, t: P.apoio.t, area: P.apoio.a * P.apoio.b };
    carga.vaos.forEach(function (q, iq) { q.Rtotal = r2(vlist[iq].crit.Rtotal); q.sigmaKPa = r2(q.Rtotal / aparelho.area); });   /* o aparelho mais carregado: a longarina de maior Rg + Rqk */
    /* ---- gabarito sob a ponte ---- */
    var gb2 = P.gabarito, gab = { tipo: gb2.tipo || "nenhum", cota: fin(num(gb2.cota, NaN)) ? num(gb2.cota, NaN) : null, folgaMin: fin(num(gb2.folga, NaN)) ? num(gb2.folga, NaN) : null, fonte: txt(gb2.fonte), vaos: [] };
    gab.status = "sem verificação";
    if (gab.tipo !== "nenhum") {
      if (gab.cota == null) { gab.status = "pendente"; el.pendencias.push("pendente: cota " + (gab.tipo === "agua" ? "d'água de projeto (cheia de projeto, informada pelo projetista/hidrologia)" : "do greide da via inferior") + " para o gabarito sob a ponte."); }
      else {
        var minimo = Infinity; vaos.forEach(function (v) { var folga = v.yFundoMin - gab.cota; gab.vaos.push({ n: v.n, yFundo: r3(v.yFundoMin), folga: r3(folga) }); if (folga < minimo) minimo = folga; });
        gab.folga = r3(minimo); gab.status = gab.folgaMin == null ? "folga mínima pendente" : (minimo >= gab.folgaMin - 1e-9 ? "atende" : "NÃO atende");
        if (gab.folgaMin == null) el.pendencias.push("pendente: folga/gabarito vertical mínimo exigido (premissa do projetista, com a fonte: a norma/critério não está na biblioteca).");
        if (gab.status === "NÃO atende") el.avisos.push("Gabarito sob a ponte NÃO atendido: folga " + fm(minimo, 2) + " m < mínimo " + fm(gab.folgaMin, 2) + " m.");
      }
    }

    /* ---- quantitativos ---- */
    var q = quantitativos(el, P, G, vaos, apoios, T, { aLaje: aLaje, aPav: aPav, aViga: aViga, aBar: aBar, barPoly: barPoly, pvPoly: pvPoly, passeioArea: passeioArea, hV: hV, n: n, tipo: tipo, enc: enc, Bw: Bw, N: N });
    el.quantitativos = q;
    var geo = { T: T, G: G, P: P, sP: sP, apoios: apoios, vaos: vaos, polyLaje: polySecaoLaje(G), polyPav: polyPavimento(G), polyVigas: xs.map(function (x) { return polyViga(P.viga, x, G.hLajeTopo(x) - G.hL); }), barPoly: barPoly, hFundoMin: hFundoMin, gab: gab, cargaInterna: vlist };
    el.resumo = { B: r3(G.B), nLong: G.n, esp: r3(G.esp), nVaos: N, comprimento: r3(sP[N] - sP[0]), tipo: tipo, alturaViga: tipo === "laje" ? null : P.viga.h, hLaje: G.hL };
    el.vaos = vaos.map(function (v) { var o = {}; Object.keys(v).forEach(function (kk) { o[kk] = typeof v[kk] === "number" ? r3(v[kk]) : v[kk]; }); return o; });
    el.apoios = apoios.map(function (a) { var o = {}; Object.keys(a).forEach(function (kk) { o[kk] = typeof a[kk] === "number" ? r3(a[kk]) : a[kk]; }); return o; });
    el.carga = carga; el.aparelho = aparelho; el.gabarito = gab;
    Object.defineProperty(el, "_g", { value: geo, enumerable: false, writable: true, configurable: true });
    /* parte 2 (14A): a armadura troca a linha "Aço das armaduras" (pendente na parte 1) pelo aço da tabela de aço; sem o motor carregado, a linha segue PENDENTE (nunca estimada) */
    try { var Am = dep("InfPonteArm", "./infpontearm.js"); if (Am) Am.aplicar(el); } catch (eArm) { el.avisos.push("Armadura (14A) falhou: " + (eArm && eArm.message ? eArm.message : eArm)); }
    el.ok = el.pendencias.length === 0;
    return el;
  }

  /* ---------- quantitativos (áreas das seções × comprimentos) ---------- */
  function quantitativos(el, P, G, vaos, apoios, T, c) {
    var q = { pecas: [], total: { concreto: 0, forma: 0 } }, N = c.N, tipo = c.tipo, i, k;
    function add(item, un, qtd, extra) { var o = { item: item, unidade: un, quantidade: r3(qtd), codigoSinapi: "", status: "pendente" }; if (extra) Object.keys(extra).forEach(function (kk) { o[kk] = extra[kk]; }); q.pecas.push(o); return o; }
    var Lv = vaos.reduce(function (t, v) { return t + v.Lv; }, 0), Ltot = Lv;
    var volViga = c.aViga * Lv * c.n, perimV = perimPoly(c.pvPoly) - P.viga.bs * 1;   /* fôrma da viga: perímetro menos a face superior da mesa (concretada contra a laje) */
    if (tipo === "vigas") { add("Longarinas pré-moldadas/moldadas de concreto (" + c.n + " por vão)", "m³", volViga, { grupo: "concreto", peca: "viga" }); add("Fôrma das longarinas", "m²", perimV * Lv * c.n, { grupo: "forma", peca: "viga" }); }
    if (tipo === "mista") { add("Longarinas de aço soldadas (" + c.n + " por vão): GEOMETRIA — peso estimado", "kg", c.aViga * Lv * c.n * P.premissas.gammaAco * 1000 / 9.81, { grupo: "aco", peca: "viga-aco" }); }
    var volLaje = c.aLaje * Lv; add(tipo === "laje" ? "Laje maciça do tabuleiro" : "Laje do tabuleiro", "m³", volLaje, { grupo: "concreto", peca: "laje" });
    var perLaje = (G.B - (tipo === "laje" ? 0 : c.n * P.viga.bs)) + 2 * G.hL; add("Fôrma da laje (face inferior e bordas)", "m²", perLaje * Lv, { grupo: "forma", peca: "laje" });
    var volTv = 0, nTv = 0;
    if (tipo !== "laje") { var vol1 = P.secao.transvB * (P.secao.transvH * Math.max(0, G.esp - P.viga.tw) - tipoExc(P, G)) * (c.n - 1);   /* menos a parte que já é mesa da longarina */ nTv = 2 + P.secao.nTransvInter; volTv = vol1 * nTv * N; add("Transversinas (" + nTv + " por vão)", "m³", volTv, { grupo: "concreto", peca: "transversina" }); add("Fôrma das transversinas", "m²", 2 * (P.secao.transvB + P.secao.transvH) * Math.max(0, G.esp - P.viga.tw) * (c.n - 1) * nTv * N, { grupo: "forma", peca: "transversina" }); }
    if (c.aBar > 0) { var lb = 2 * Ltot; add((P.secao.barreira === "newjersey" ? "Barreiras New Jersey" : "Guarda-rodas") + " (2 lados)", "m³", c.aBar * lb, { grupo: "concreto", peca: "barreira" }); add("Fôrma das barreiras", "m²", (perimPoly(c.barPoly) - G.wb) * lb, { grupo: "forma", peca: "barreira" }); add("Barreiras: comprimento", "m", lb, { grupo: "linear" }); }
    if (G.passeios.length) { add("Passeios de concreto", "m³", c.passeioArea * Ltot, { grupo: "concreto", peca: "passeio" }); add("Guarda-corpo metálico (lado externo dos passeios)", "m", G.passeios.length * Ltot, { grupo: "linear" }); }
    add("Pavimento asfáltico (volume)", "m³", c.aPav * Lv, { grupo: "pavimento" }); add("Pavimento (área)", "m²", G.Bp * Lv, { grupo: "pavimento" });
    /* aparelhos de apoio e juntas */
    var nAp = apoios.reduce(function (t, a) { return t + a.aparelhos; }, 0); add("Aparelhos de apoio de neoprene (" + fm(P.apoio.a * 1000, 0) + " × " + fm(P.apoio.b * 1000, 0) + " × " + fm(P.apoio.t * 1000, 0) + " mm)", "un", nAp, { grupo: "apoio" });
    add("Juntas de dilatação (comprimento)", "m", (N + 1) * G.B, { grupo: "junta" });
    /* mesoestrutura */
    var enc = c.enc, vEnc = 0, fEnc = 0, volTr = 0, volPil = 0, volCap = 0, fPil = 0, fCap = 0, volCort = 0, volAla = 0, volLTr = 0, volPar = 0;
    apoios.forEach(function (a) {
      if (a.tipo === "encontro") {
        var h = a.base != null ? a.capTopo - a.base : null, yTopo = a.yGreide - G.ePav;
        if (h != null) { volPar += enc.bT * h * G.B; fEnc += 2 * h * G.B + 2 * h * enc.bT; }
        var hC = Math.max(0, yTopo - a.capTopo); volCort += enc.eCortina * hC * G.B; fEnc += 2 * hC * G.B;
        if (h != null) { var t0 = Math.max(a.base + 0.5, a.yGreide - G.ePav), t1 = Math.max(a.base + 0.5, T.greide(a.s + (a.k === 0 ? -1 : 1) * (enc.bT / 2 + enc.alaComp)) - G.ePav), arA = enc.alaComp * ((t0 - a.base) + (t1 - a.base)) / 2; volAla += 2 * enc.alaEsp * arA; fEnc += 4 * arA; }
        volLTr += enc.ltr * enc.eTr * Math.max(0, G.B - 2 * enc.alaEsp);   /* só ENTRE as alas: a ala já ocupa as bordas (sem contar o concreto duas vezes) */
      } else {
        var Bt = Math.max(0, (tipo === "laje" ? G.B : G.xs[G.xs.length - 1] - G.xs[0]) + 2 * P.pilar.balancoTrav), bT = P.pilar.bT, hT = P.pilar.hT;
        volCap += bT * hT * Bt; fCap += bT * Bt + 2 * hT * Bt + 2 * bT * hT; a.travessa = { B: r3(Bt), b: bT, h: hT };
        if (a.base != null) { var hp = a.capTopo - hT - a.base, ar = P.pilar.forma === "circular" ? Math.PI * P.pilar.D * P.pilar.D / 4 : P.pilar.D * P.pilar.D, per = P.pilar.forma === "circular" ? Math.PI * P.pilar.D : 4 * P.pilar.D; volPil += Math.max(0, hp) * ar * P.pilar.nPil; fPil += Math.max(0, hp) * per * P.pilar.nPil; a.hPilar = r3(hp); }
      }
    });
    if (volPar > 0) { add("Encontros: parede frontal", "m³", volPar, { grupo: "concreto", peca: "encontro-parede" }); }
    if (volCort > 0) add("Encontros: cortinas", "m³", volCort, { grupo: "concreto", peca: "cortina" });
    if (volAla > 0) add("Encontros: alas (2 por encontro)", "m³", volAla, { grupo: "concreto", peca: "ala" });
    if (fEnc > 0) add("Fôrma dos encontros (parede, cortina e alas)", "m²", fEnc, { grupo: "forma", peca: "encontro" });
    if (volLTr > 0) add("Lajes de transição (2)", "m³", volLTr, { grupo: "concreto", peca: "laje-transicao" });
    if (volCap > 0) { add("Travessas dos pilares", "m³", volCap, { grupo: "concreto", peca: "travessa" }); add("Fôrma das travessas", "m²", fCap, { grupo: "forma", peca: "travessa" }); }
    if (volPil > 0) { add("Pilares (" + P.pilar.nPil + " por eixo)", "m³", volPil, { grupo: "concreto", peca: "pilar" }); add("Fôrma dos pilares", "m²", fPil, { grupo: "forma", peca: "pilar" }); }
    q.pecas.forEach(function (p) { if (p.unidade === "m³" && p.grupo === "concreto") q.total.concreto += p.quantidade; if (p.grupo === "forma") q.total.forma += p.quantidade; });
    q.total.concreto = r3(q.total.concreto); q.total.forma = r3(q.total.forma);
    add("Aço das armaduras (CA-50/CA-60)", "kg", 0, { grupo: "aco", pendente: true, nota: "PENDENTE: só com a armadura (parte 2, INF-14A); nenhuma taxa estimada" });
    q.pecas[q.pecas.length - 1].quantidade = null;
    q.comprimentoTotal = r3(Ltot); q.areaTabuleiro = r3(G.B * Lv);
    return q;
  }
  function linhas(el) { return arr(el && el.quantitativos && el.quantitativos.pecas).map(function (p) { var o = {}; Object.keys(p).forEach(function (k) { o[k] = p[k]; }); o.codigoSinapi = ""; o.codigoSicro = ""; o.status = "pendente"; return o; }); }

  /* ---------- as malhas 3D (posições e índices, sem THREE) ---------- */
  function malhas(el) {
    var g = el && el._g; if (!g) return [];
    var T = g.T, G = g.G, P = g.P, op = el.op, tipo = op.tipo, out = [], N = op.vaos.length, enc = P.encontro;
    var meta = {};   /* v = nº do vão, k = nº do apoio, i = nº da longarina: o 4D (js/infponte4d.js) liga cada peça à atividade pela etiqueta, nunca pelo nome */
    function malha(nome, grupo, pos, idx) { if (pos.length && idx.length) out.push({ nome: nome, grupo: grupo, pos: pos, idx: idx, v: meta.v, k: meta.k, i: meta.i }); }
    function varredura(nome, grupo, poly, ss, offFn) {   /* poly em (off, h) → anéis nas estações; offFn(s) soma ao off (a viga segue o greide, não muda) */
      var pos = [], idx = [], m = poly.length, k, j, nS = ss.length;
      for (k = 0; k < nS; k++) for (j = 0; j < m; j++) { var p = T.ponto(ss[k], poly[j][0], poly[j][1]); pos.push(p[0], p[1], p[2]); }
      for (k = 0; k + 1 < nS; k++) for (j = 0; j < m; j++) { var j2 = (j + 1) % m, a = k * m + j, b = k * m + j2, c = (k + 1) * m + j2, d = (k + 1) * m + j; idx.push(a, b, c, a, c, d); }
      orelhas(poly).forEach(function (t) { idx.push(t[0], t[2], t[1]); idx.push((nS - 1) * m + t[0], (nS - 1) * m + t[1], (nS - 1) * m + t[2]); });
      malha(nome, grupo, pos, idx);
    }
    function prismaPlanta(nome, grupo, planta, y0, y1) {   /* planta em (s, off) */
      var pos = [], idx = [], m = planta.length, j;
      [y0, y1].forEach(function (y) { planta.forEach(function (q) { var p = T.ponto(q[0], q[1], 0); pos.push(p[0], y, p[2]); }); });
      orelhas(planta).forEach(function (t) { idx.push(t[0], t[2], t[1], m + t[0], m + t[1], m + t[2]); });
      for (j = 0; j < m; j++) { var j2 = (j + 1) % m; idx.push(j, j2, m + j2, j, m + j2, m + j); }
      malha(nome, grupo, pos, idx);
    }
    function prismaLateral(nome, grupo, polySY, off0, off1) {   /* polígono em (s, y absoluto), entre dois afastamentos */
      var pos = [], idx = [], m = polySY.length, j;
      [off0, off1].forEach(function (off) { polySY.forEach(function (q) { var p = T.ponto(q[0], off, 0); pos.push(p[0], q[1], p[2]); }); });
      orelhas(polySY).forEach(function (t) { idx.push(t[0], t[2], t[1], m + t[0], m + t[1], m + t[2]); });
      for (j = 0; j < m; j++) { var j2 = (j + 1) % m; idx.push(j, j2, m + j2, j, m + j2, m + j); }
      malha(nome, grupo, pos, idx);
    }
    function rect(s0, s1, o0, o1) { return [[s0, o0], [s1, o0], [s1, o1], [s0, o1]]; }
    function circ(sc, oc, r) { var o = [], i; for (i = 0; i < 16; i++) o.push([sc + r * Math.cos(i * Math.PI / 8), oc + r * Math.sin(i * Math.PI / 8)]); return o; }
    var k, i, hV = tipo === "laje" ? 0 : P.viga.h;
    g.vaos.forEach(function (v) {
      var ss = estacoes(v.s0, v.s1, 4), nm = "Vão " + v.n; meta = { v: v.n };
      varredura(nm + ": laje", "laje", g.polyLaje, ss);
      varredura(nm + ": pavimento", "pavimento", g.polyPav, ss);
      if (tipo !== "laje") {
        G.xs.forEach(function (x, i0) { meta = { v: v.n, i: i0 + 1 }; varredura(nm + ": longarina " + (i0 + 1), tipo === "mista" ? "aco" : "viga", g.polyVigas[i0], ss); }); meta = { v: v.n };
        var nTv = 2 + P.secao.nTransvInter, tb = P.secao.transvB, th = P.secao.transvH, tt;
        for (tt = 0; tt < nTv; tt++) {
          var sc = tt === 0 ? v.s0 + tb / 2 + 0.05 : (tt === 1 ? v.s1 - tb / 2 - 0.05 : v.s0 + (v.s1 - v.s0) * (tt - 1) / (nTv - 1));
          for (i = 0; i + 1 < G.xs.length; i++) { var o0 = G.xs[i] + P.viga.tw / 2, o1 = G.xs[i + 1] - P.viga.tw / 2, ht = Math.min(G.hLajeTopo(G.xs[i]), G.hLajeTopo(G.xs[i + 1])) - G.hL - 0.0, yg = T.greide(sc); prismaPlanta(nm + ": transversina", "transversina", rect(sc - tb / 2, sc + tb / 2, o0, o1), yg + ht - th, yg + ht); }
        }
      }
      /* aparelhos de apoio */
      var lados = [[v.sApoio0 + P.apoio.afast, g.apoios[v.k]], [v.sApoio1 - P.apoio.afast, g.apoios[v.k + 1]]];
      lados.forEach(function (ld) { var xsA = tipo === "laje" ? [-G.B / 4, G.B / 4] : G.xs; xsA.forEach(function (x) { var yb = T.greide(ld[0]) + (tipo === "laje" ? G.hLajeTopo(x) - G.hL : G.hLajeTopo(x) - G.hL - hV); prismaPlanta("Aparelho de apoio (neoprene)", "neoprene", rect(ld[0] - P.apoio.a / 2, ld[0] + P.apoio.a / 2, x - P.apoio.b / 2, x + P.apoio.b / 2), yb - P.apoio.t, yb); }); });
    });
    /* barreiras / passeios / guarda-corpo, ao longo do tabuleiro inteiro (por vão) */
    g.vaos.forEach(function (v) {
      var ss = estacoes(v.s0, v.s1, 4), nm = "Vão " + v.n; meta = { v: v.n };
      if (g.barPoly) {
        var pE = P.secao.passeioEsq, pD = P.secao.passeioDir;
        var polyE = g.barPoly.map(function (q) { return [G.xL + pE + q[0], G.hPav(G.xL + pE + G.wb / 2) + q[1]]; }), polyD = g.barPoly.map(function (q) { return [G.xR - pD - q[0], G.hPav(G.xR - pD - G.wb / 2) + q[1]]; }).reverse();
        varredura(nm + ": barreira esquerda", "barreira", polyE, ss); varredura(nm + ": barreira direita", "barreira", polyD, ss);
      }
      G.passeios.forEach(function (pq, ip) {
        var hp = P.secao.hPasseio, h0 = G.hLajeTopo((pq[0] + pq[1]) / 2), poly = [[pq[0], h0], [pq[1], h0], [pq[1], G.hPav(pq[1]) + hp], [pq[0], G.hPav(pq[0]) + hp]];
        varredura(nm + ": passeio", "passeio", poly, ss);
        /* guarda-corpo: corrimão e peitoril contínuos + postes */
        var xo = ip === 0 ? pq[0] + 0.04 : pq[1] - 0.04, hb = G.hPav(xo) + hp, ga = P.secao.guardaAlt;
        varredura(nm + ": guarda-corpo (corrimão)", "guarda", [[xo - 0.04, hb + ga - 0.06], [xo + 0.04, hb + ga - 0.06], [xo + 0.04, hb + ga], [xo - 0.04, hb + ga]], ss);
        varredura(nm + ": guarda-corpo (peitoril)", "guarda", [[xo - 0.03, hb + 0.35], [xo + 0.03, hb + 0.35], [xo + 0.03, hb + 0.41], [xo - 0.03, hb + 0.41]], ss);
        var np = Math.max(2, Math.round((v.s1 - v.s0) / P.secao.guardaPasso)), pp;
        for (pp = 0; pp <= np; pp++) { var sp = v.s0 + (v.s1 - v.s0) * pp / np; prismaPlanta(nm + ": poste", "guarda", rect(sp - 0.04, sp + 0.04, xo - 0.04, xo + 0.04), T.greide(sp) + hb, T.greide(sp) + hb + ga); }
      });
    });
    /* juntas */
    g.apoios.forEach(function (a) { meta = { k: a.k }; prismaPlanta("Junta de dilatação", "junta", rect(a.s - P.junta.abertura / 2, a.s + P.junta.abertura / 2, G.xL, G.xR), a.yGreide + G.hLajeTopo(0) - 0.0 - G.hL, a.yGreide - 0.0); });
    /* mesoestrutura */
    g.apoios.forEach(function (a) {
      meta = { k: a.k };
      var yg = a.yGreide;
      if (a.tipo === "encontro") {
        var dirB = a.k === 0 ? -1 : 1, base = a.base != null ? a.base : a.capTopo - 2;
        function u(uu) { return a.s + dirB * uu; }
        function rs(u0, u1, o0, o1) { var a0 = u(u0), a1 = u(u1); return rect(Math.min(a0, a1), Math.max(a0, a1), o0, o1); }
        prismaPlanta("Encontro: parede frontal", "encontro", rs(-enc.bT / 2, enc.bT / 2, G.xL, G.xR), base, a.capTopo);
        var yTopoC = yg - G.ePav; if (yTopoC > a.capTopo + 0.05) prismaPlanta("Encontro: cortina", "encontro", rs(enc.bT / 2 - enc.eCortina, enc.bT / 2, G.xL, G.xR), a.capTopo, yTopoC);
        [[G.xL, G.xL + enc.alaEsp], [G.xR - enc.alaEsp, G.xR]].forEach(function (oo) {
          var u0 = enc.bT / 2, u1 = enc.bT / 2 + enc.alaComp, poly = [[u(u0), base], [u(u1), base], [u(u1), Math.max(base + 0.5, T.greide(u(u1)) - G.ePav)], [u(u0), Math.max(base + 0.5, yTopoC)]];
          prismaLateral("Encontro: ala", "ala", poly, oo[0], oo[1]);
        });
        if (enc.ltr > 0) { var u0b = enc.bT / 2, u1b = enc.bT / 2 + enc.ltr, yt = yg - G.ePav; var s0t = Math.min(u(u0b), u(u1b)), s1t = Math.max(u(u0b), u(u1b)); prismaPlanta("Laje de transição", "transicao", rect(s0t, s1t, G.xL + enc.alaEsp, G.xR - enc.alaEsp), yt - enc.eTr, yt); }
      } else {
        var Bt = a.travessa ? a.travessa.B : G.B, bT = P.pilar.bT, hT = P.pilar.hT;
        prismaPlanta("Travessa", "travessa", rect(a.s - bT / 2, a.s + bT / 2, -Bt / 2, Bt / 2), a.capTopo - hT, a.capTopo);
        var np2 = P.pilar.nPil, offs = []; if (np2 === 1) offs = [0]; else { var w = (tipo === "laje" ? G.B : (G.xs[G.xs.length - 1] - G.xs[0])) / 2; for (i = 0; i < np2; i++) offs.push(-w + 2 * w * i / (np2 - 1)); }
        var yb = a.base != null ? a.base : a.capTopo - hT - 4;
        offs.forEach(function (oo) { prismaPlanta("Pilar", "pilar", P.pilar.forma === "circular" ? circ(a.s, oo, P.pilar.D / 2) : rect(a.s - P.pilar.D / 2, a.s + P.pilar.D / 2, oo - P.pilar.D / 2, oo + P.pilar.D / 2), yb, a.capTopo - hT); });
      }
    });
    return out;
  }

  /* ---------- geometria para os desenhos 2D (planta, elevação, seção) ---------- */
  function desenho(el) {
    var g = el._g, T = g.T, G = g.G, P = g.P, op = el.op, N = op.vaos.length, s0 = g.sP[0] - P.encontro.bT / 2 - Math.max(P.encontro.ltr, 2), s1 = g.sP[N] + P.encontro.bT / 2 + Math.max(P.encontro.ltr, 2);
    var ss = estacoes(s0, s1, 3), planta = { esq: [], dir: [], eixo: [], pistaE: [], pistaD: [], longs: G.xs.map(function () { return []; }), pilares: [], apoios: [], encontros: [], vaos: [] }, k;
    ss.forEach(function (s) { var a = T.ponto(s, G.xL, 0), b = T.ponto(s, G.xR, 0), c = T.ponto(s, 0, 0); planta.esq.push([a[0], a[2]]); planta.dir.push([b[0], b[2]]); planta.eixo.push([c[0], c[2]]); var pe = T.ponto(s, G.pista[0], 0), pd = T.ponto(s, G.pista[1], 0); planta.pistaE.push([pe[0], pe[2]]); planta.pistaD.push([pd[0], pd[2]]); G.xs.forEach(function (x, i0) { var q = T.ponto(s, x, 0); planta.longs[i0].push([q[0], q[2]]); }); });
    function rectXZ(sa, sb, oa, ob) { return [[sa, oa], [sb, oa], [sb, ob], [sa, ob]].map(function (q) { var p = T.ponto(q[0], q[1], 0); return [p[0], p[2]]; }); }
    g.apoios.forEach(function (a) {
      if (a.tipo === "pilar") {
        var Bt = a.travessa ? a.travessa.B : G.B; planta.apoios.push({ k: a.k, tipo: "travessa", poly: rectXZ(a.s - P.pilar.bT / 2, a.s + P.pilar.bT / 2, -Bt / 2, Bt / 2) });
        var np = P.pilar.nPil, w = (op.tipo === "laje" ? G.B : (G.xs[G.xs.length - 1] - G.xs[0])) / 2, i; for (i = 0; i < np; i++) { var oo = np === 1 ? 0 : -w + 2 * w * i / (np - 1), p = T.ponto(a.s, oo, 0); planta.pilares.push({ k: a.k, x: p[0], z: p[2], r: P.pilar.D / 2, forma: P.pilar.forma }); }
      } else {
        var d = a.k === 0 ? -1 : 1, e = P.encontro, u = function (uu) { return a.s + d * uu; }, A = u(-e.bT / 2), B = u(e.bT / 2), C = u(e.bT / 2 + e.alaComp), Lt = u(e.bT / 2 + e.ltr);
        planta.encontros.push({ k: a.k, parede: rectXZ(Math.min(A, B), Math.max(A, B), G.xL, G.xR), alaE: rectXZ(Math.min(B, C), Math.max(B, C), G.xL, G.xL + e.alaEsp), alaD: rectXZ(Math.min(B, C), Math.max(B, C), G.xR - e.alaEsp, G.xR), transicao: rectXZ(Math.min(B, Lt), Math.max(B, Lt), G.xL + e.alaEsp, G.xR - e.alaEsp) });
      }
    });
    var elev = { greide: [], fundo: [], terreno: [], apoios: [], aguaCota: g.gab && g.gab.cota != null ? g.gab.cota : null, s0: s0, s1: s1 };
    ss.forEach(function (s) { elev.greide.push([s, T.greide(s)]); });
    g.vaos.forEach(function (v) { elev.fundo.push({ n: v.n, pts: [[v.s0, T.greide(v.s0) + g.hFundoMin], [v.s1, T.greide(v.s1) + g.hFundoMin]], topo: [[v.s0, T.greide(v.s0) - G.ePav], [v.s1, T.greide(v.s1) - G.ePav]] }); });
    if (op.terr) { var ta = perfilEm(op.terr, s0), tb = perfilEm(op.terr, s1); if (ta != null) elev.terreno.push([s0, ta]); for (k = 0; k + 1 < op.terr.length; k += 2) if (op.terr[k] > s0 + 1e-6 && op.terr[k] < s1 - 1e-6) elev.terreno.push([op.terr[k], op.terr[k + 1]]); if (tb != null) elev.terreno.push([s1, tb]); }
    g.apoios.forEach(function (a) { elev.apoios.push({ k: a.k, tipo: a.tipo, s: a.s, capTopo: a.capTopo, base: a.base, bT: a.tipo === "pilar" ? P.pilar.bT : P.encontro.bT, hT: P.pilar.hT, yGreide: a.yGreide }); });
    var secVao = { laje: g.polyLaje, pav: g.polyPav, vigas: g.polyVigas, barreira: g.barPoly, wb: G.wb, xL: G.xL, xR: G.xR, passeios: G.passeios, passeioEsq: P.secao.passeioEsq, passeioDir: P.secao.passeioDir, hPasseio: P.secao.hPasseio, xs: G.xs, B: G.B, pista: G.pista, hPav: G.hPav, hLajeTopo: G.hLajeTopo, hL: G.hL };
    return { planta: planta, elev: elev, secVao: secVao, poligonoBarreira: g.barPoly };
  }

  /* ---------- a peça resolvida pelo replay ---------- */
  function resolverTodas(ops) { return ultimas(ops).map(function (op) { var r; try { r = resolver(op); } catch (e) { r = { tipo: "ponte", id: String(op.id), nome: txt(op.nome) || "Ponte", ok: false, avisos: ["Falha ao resolver a ponte: " + (e && e.message ? e.message : e)], pendencias: [] }; } r.op = op; return r; }); }
  var Ext = {
    nome: "infPonte", valida: valida,
    aplicar: function (o, ctx) { if (!ehPonte(o) || o.id == null || valida(o) !== true) return false; if (ctx) (ctx.__ponteOps = ctx.__ponteOps || []).push(o); return true; },
    fim: function (ctx, saida) { if (!ctx || !saida || !ctx.__ponteOps || !ctx.__ponteOps.length) return; try { saida.pontes = resolverTodas(ctx.__ponteOps); } catch (e) { saida.pontes = []; } }
  };
  function registrar() {
    var BE = global.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (e) { return null; } })() : null);
    if (!BE || !BE.estender) return false;
    BE.estender(Ext);
    var IO = global.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (e) { return null; } })() : null);
    if (IO && IO.registrar) IO.registrar();
    return true;
  }
  registrar();

  var InfPonte = { VERSAO: 1, OPS: OPS, TIPOS: TIPOS, PADRAO: PADRAO, FAIXA: FAIXA, ehPonte: ehPonte, opPonte: opPonte, opApagar: opApagar, valida: valida, ultimas: ultimas, trechoReto: trechoReto, amostrarTrecho: amostrarTrecho, perfilEm: perfilEm,
    estacaTxt: estacaTxt, normalizar: normalizar, secaoGeo: secaoGeo, polyViga: polyViga, polyBarreira: polyBarreira, areaPoly: areaPoly, orelhas: orelhas, resolver: resolver, resolverTodas: resolverTodas, linhas: linhas, malhas: malhas, desenho: desenho, registrar: registrar, LIMITE: LIMITE };
  global.InfPonte = InfPonte;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPonte;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
