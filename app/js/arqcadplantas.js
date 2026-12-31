/*RA:b4600be92848e3b2983dcc6fb1fd1e67:6c2084a1c4d435a7a696dd374657604e*/
(function (a) {
"use strict";
function b(Fa, Ga) {
if (a[Fa]) return a[Fa];
if (typeof require === "function") { try { return require(Ga); } catch (Ha) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqPlantas", "./arqplantas.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("ArqGeo", "./arqgeo.js"); }
function g() { return b("ArqEstilo", "./arqestilo.js"); }
function h() { return b("BimCodAcab", "./bimcodacab.js"); }
function i() { return b("BimPaginacao", "./bimpaginacao.js"); }
function j(Fa) { return Array.isArray(Fa) ? Fa : []; }
function k(Fa) { return Fa == null ? "" : String(Fa); }
function l(Fa, Ga) { var Ha = Number(Fa); return Fa != null && Fa !== "" && isFinite(Ha) ? Ha : Ga; }
function m(Fa) { return (typeof Fa === "number" && isFinite(Fa)) ? String(Math.round(Fa * 1000) / 1000) : "NaN"; }
function n(Fa) { return k(Fa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o(Fa) { var Ga = String(Fa); return Ga.length < 2 ? "0" + Ga : Ga; }
function p(Fa, Ga) { if (Fa == null || !isFinite(Fa)) return "-"; return (Math.round(Fa * Math.pow(10, Ga)) / Math.pow(10, Ga)).toFixed(Ga).replace(".", ","); }
function q(Fa, Ga) { return Math.sqrt(Fa * Fa + Ga * Ga); }
function r(Fa) { return k(Fa).toUpperCase(); }
var s = "#c00000";
var t = { cota: "#C50606", cinzasPiso: ["#D7D7D7", "#9A9A9A", "#555555"], rodape: "#FF8000", soleira: "#D0CA59", luz: "#D61B0A", fitaLed: "#E8B800", chave: "#2E8B2E", af: "#1F6FD0", aq: "#D61B0A", esgoto: "#8A8A8A", ar: "#1F6FD0" };
var u = 96;
var v = [25, 50, 75, 100, 125, 150, 200, 250, 300];
var w = { "cp-inicio": 1, "cp-cd": 1, "cp-construtiva": 1, "cp-piso": 1, "cp-lumino": 1, "cp-eletrico": 1, "cp-forro": 1, "cp-hidro": 1, "cp-clima": 1 };
var x = { "cp-inicio": "ÍNDICE", "cp-cd": "PLANTA BAIXA - CONSTRUIR E DEMOLIR", "cp-construtiva": "PLANTA BAIXA - CONSTRUTIVA", "cp-piso": "PLANTA BAIXA - PAGINAÇÃO DE PISO",
"cp-lumino": "PLANTA BAIXA - LUMINOTÉCNICO", "cp-eletrico": "MAPA DE INSTALAÇÕES ELÉTRICAS", "cp-forro": "PLANTA DE FORRO", "cp-hidro": "MAPA DE INSTALAÇÕES HIDRÁULICAS", "cp-clima": "MAPA DE AR-CONDICIONADO" };
var y = { "cp-cd": "construtiva", "cp-construtiva": "construtiva", "cp-piso": "piso", "cp-lumino": "lumino", "cp-eletrico": "eletrico", "cp-forro": "forro", "cp-hidro": "hidro", "cp-clima": "clima" };
function z(Fa) { return !!w[Fa]; }
function A(Fa) { return y[Fa] || "construtiva"; }
var B = /ar.?condicionado|split|evaporadora|condensadora|cassete|fancoil/i;
var C = /bacia|lavatorio|lavat[oó]rio|chuveiro|tanque|pia\b|torneira|ducha|vaso[ _-]?sanit|mictorio|bide|cuba/i;
function D(Fa, Ga) { return j(Fa).filter(function (Ha) { return Ha && Ha.status !== "demolido" && (Ga == null || Ha.pav == null || Ha.pav === Ga); }); }
function E(Fa, Ga) { return j(Fa.paredes).some(function (Ha) { return !Ha.muro && Ha.status === Ga; }); }
function F(Fa) { return B.test(k(Fa.famId) + " " + k(Fa.nome) + " " + k(Fa.categoria)); }
function G(Fa) { return C.test(k(Fa.famId) + " " + k(Fa.nome)); }
function H(Fa, Ga, Ha) {
var Ia = Fa.estadoDepois || {}, Ja = [];
j(Ia.instalacoes && Ia.instalacoes.pecas).forEach(function (Ka) { if (Ka && Ka.fase !== "demolido" && (Ga === "eletrica") === (Ka.sistema === "eletrica")) Ja.push(Ka); });
return Ja;
}
function I(Fa) { Fa({ id: "cp-inicio", tipo: "cp-inicio", titulo: x["cp-inicio"] }); }
function J(Fa, Ga, Ha) {
var Ia = b("ArqCadPlantasInst", "./arqcadplantasinst.js"); if (!Ia || !Ia.pavDaPeca) return [];
return j(Fa && Fa.instalacoes && Fa.instalacoes.pecas).filter(function (Ja) { if (!Ja || Ja.fase === "demolido" || Ja.sistema === "eletrica") return false; var Ka = Ia.pavDaPeca(Ga, Ja); return !!Ka && Ka.pav === Ha; });
}
function K(Fa, Ga, Ha, Ia) {
var Ja = j(Ga.paredes).some(function (Qa) { return Qa.status === "demolido"; }), Ka = E(Ga, "existente"), La = E(Ga, "novo");
function Ma(Qa) { return j(Ha).length > 1 ? " - " + r((Qa && Qa.nome) || "") : ""; }
function Na(Qa, Ra) {
j(Ha).forEach(function (Sa, Ta) { if (Ra(Ta)) Fa({ id: Qa + "-" + Ta, tipo: Qa, pav: Ta, titulo: x[Qa] + Ma(Sa) }); });
}
function Oa(Qa) { return j(Ga.ambientes).filter(function (Ra) { return Ra.pav === Qa && Ra.status !== "demolido"; }); }
if (Ja || (Ka && La)) Na("cp-cd", function (Qa) { return j(Ga.paredes).some(function (Ra) { return Ra.pav === Qa && !Ra.muro; }); });
Na("cp-construtiva", function (Qa) { return j(Ga.paredes).some(function (Ra) { return Ra.pav === Qa && !Ra.muro && Ra.status !== "demolido"; }); });
Na("cp-piso", function (Qa) { return Oa(Qa).some(function (Ra) { return k(Ra.piso).replace(/\s/g, ""); }); });
Na("cp-lumino", function (Qa) { return D(Ga.luminarias, Qa).length > 0; });
Na("cp-eletrico", function (Qa) { return D(Ga.eletricos, Qa).length > 0; });
var Pa = b("ArqCadPlantasInst", "./arqcadplantasinst.js");
Na("cp-forro", function (Qa) { return j(Ga.forros).some(function (Ra) { return Ra.status !== "demolido" && (Pa && Pa.pavDoForro ? Pa.pavDoForro(Ra, Ga.ambientes) : (Ra.pav == null ? 0 : Ra.pav)) === Qa; }) || Oa(Qa).some(function (Ra) { return k(Ra.forro).replace(/\s/g, ""); }); });
Na("cp-hidro", function (Qa) { return D(Ga.moveis, Qa).some(G) || J(Ia, Ga.pavimentos || Ha, Qa).length > 0; });
Na("cp-clima", function (Qa) { return D(Ga.moveis, Qa).some(F); });
}
function L(Fa, Ga, Ha, Ia, Ja) {
var Ka = q(Ha[0] - Ga[0], Ha[1] - Ga[1]), La = Ka * Ia, Ma = Ka > 0 ? (Ha[0] - Ga[0]) / Ka : 0, Na = Ka > 0 ? (Ha[1] - Ga[1]) / Ka : 0, Oa = 0;
j(Ja).forEach(function (Pa) {
var Qa = Pa.x - Ga[0], Ra = Pa.z - Ga[1], Sa = Qa * Ma + Ra * Na, Ta = Math.abs(Qa * Na - Ra * Ma);
if (Sa < -0.05 || Sa > Ka + 0.05 || Ta > 0.3) return;
La -= Math.min(l(Pa.largura, 0), Ka) * Math.min(l(Pa.altura, Ia), Ia);
if (Pa.tipo === "porta") Oa += l(Pa.largura, 0);
});
return { tipo: "parede", x0: Ga[0], z0: Ga[1], x1: Ha[0], z1: Ha[1], comprimento: Ka, area: Math.max(0, La), _porta: Oa };
}
function M(Fa, Ga, Ha) {
var Ia = j(Fa.pts), Ja = l(Fa.pe, 0), Ka = j(Ga.vaos).filter(function (Ra) { return Ra.status !== "demolido" && (Ra.pav == null || Ra.pav === Fa.pav); }), La = [], Ma = 0, Na = 0, Oa;
for (Oa = 0; Oa < Ia.length; Oa++) { var Pa = L(Fa, Ia[Oa], Ia[(Oa + 1) % Ia.length], Ja, Ka); La.push(Pa); Ma += Pa.comprimento; Na += Pa._porta; }
var Qa = l((j(Ha)[Fa.pav] || {}).cota, 0);
return { id: Fa.id, acabPiso: Fa.piso, acabParede: Fa.parede, acabForro: Fa.forro, acabBase: Fa.rodape, areaPiso: l(Fa.area, 0), areaTeto: l(Fa.area, 0), rodape: Math.max(0, Ma - Na),
altura: Ja, deslocBase: l(Fa.base, 0) - Qa, contorno: Ia, lados: La };
}
function N(Fa) {
if (Fa._cpCod) return Fa._cpCod;
var Ga = h(), Ha = Fa.dados, Ia = j(Fa.depois && Fa.depois.ambientes).filter(function (Ma) { return Ma.status !== "demolido"; });
if (!Ga) return (Fa._cpCod = { r: { porAmb: {}, quadro: [], de: function () { return ""; } }, fixos: {}, ad: [], sem: true });
var Ja = Ia.map(function (Ma) { return M(Ma, Ha, Ha.pavimentos); }), Ka = Ga.montar(Ja, {}), La = {};
Ka.quadro.forEach(function (Ma) { La[Ma.chave] = Ma.codigo; });
return (Fa._cpCod = { r: Ka, fixos: La, ad: Ja, ambs: Ia, sem: false });
}
function O(Fa, Ga) {
var Ha = h(), Ia = N(Fa); if (!Ha || Ia.sem) return [];
var Ja = Ia.ad.filter(function (Ka, La) { return Ia.ambs[La].pav === Ga; });
return Ha.montar(Ja, { fixos: Ia.fixos }).quadro;
}
var P = 18, Q = 40;
function R(Fa, Ga) {
var Ha = g(), Ia = Ha && Ha.corCota, Ja = Ha && Ha.escalaComEspaco;
if (Ha) { Ha.corCota = t.cota; Ha.escalaComEspaco = true; }
var Ka = c() && c().K, La = Ka && Ka.margemCotas, Ma = Ka && Ka.norteAposEscala; if (Ka) { Ka.margemCotas = Ga || P; Ka.norteAposEscala = true; }
try { return Fa(); } finally { if (Ha) { Ha.corCota = Ia; Ha.escalaComEspaco = Ja; } if (Ka) { Ka.margemCotas = La; Ka.norteAposEscala = Ma; } }
}
function S(Fa, Ga, Ha) {
var Ia = c().K.margemCotas, Ja, Ka;
for (Ka = 0; Ka < v.length; Ka++) {
Ja = v[Ka]; var La = 1000 / Ja;
if ((Fa[2] - Fa[0]) * La + 2 * Ia + 8 <= Ga.w && (Fa[3] - Fa[1]) * La + 2 * Ia + c().K.topoPlanta + 24 + (Ha || 0) <= Ga.h) return Ja;
}
return v[v.length - 1];
}
function T(Fa, Ga) {
Ga = Ga || {};
var Ha = Fa.A, Ia = Fa.plano, Ja = Ga.semQuadro ? 0 : (Ga.wQ || u), Ka = { x: Ha.x, y: Ha.y, w: Ha.w - (Ja ? Ja + 4 : 0), h: Ha.h };
var La = b("ArqPranchas", "./arqpranchas.js"), Ma = Ia.caixa;
try { if (La && La._int && Fa.dados) Ma = La._int.caixaPlano(Fa.dados, true) || Ia.caixa; } catch (Qa) { Ma = Ia.caixa; }
var Na = S(Ma, Ka, Ga.extra), Oa = c().K.margemCotas;
Fa.plano = { k: 1000 / Na, escala: Na, caixa: Ma, semMuros: true }; Fa.A = Ka;
var Pa = Math.min(Ha.x + Ha.w - Ja, Ha.x + 4 + (Ma[2] - Ma[0]) * (1000 / Na) + 2 * Oa + 14);
return { area: Ka, esc: Na, xQ: Ja ? Pa : Ha.x + Ha.w, yQ: Ha.y + 2, wQ: Ja, restaurar: function () { Fa.A = Ha; Fa.plano = Ia; } };
}
function U(Fa, Ga, Ha, Ia) {
var Ja = c(), Ka = b("AcoPranchas", "./acopranchas.js"), La = "H = " + (Ia && Ia.h ? Ia.h : "-") + "cm", Ma = "A = " + (Ia && Ia.a ? Ia.a : p(Ha.area, 2)) + " m\u00b2", Na = r(Ha.nome);
var Oa = Ha.bbox, Pa = Ga.P(Oa[0], Oa[1]), Qa = Ga.P(Oa[2], Oa[3]), Ra = [Pa[0] + 0.6, Pa[1] + 0.6, Qa[0] - 0.6, Qa[1] - 0.6], Sa = Ga.P(Ha.cx, Ha.cz), Ta = Ra[2] - Ra[0], Ua = Ra[3] - Ra[1];
var Va = [1, 0.85, 0.72, 0.62], Wa, Xa = null, Ya = null;
for (Wa = 0; Wa < Va.length && !Xa; Wa++) {
var Za = Va[Wa], _a = 2.4 * Za, $a = 1.9 * Za, ab = 3.3 * Za;
var bb = Math.max(17 * Za, Ja.largTexto(La, $a) + 3 * Za, Ja.largTexto(Ma, $a) + 3 * Za), cb = Ka.quebrar(Na, _a, Math.max(bb, Math.min(Ta - 1, 60))), db = 0;
cb.forEach(function (ub) { db = Math.max(db, Ja.largTexto(ub, _a)); });
var eb = 1.2 * Za + cb.length * (_a + 0.8 * Za), fb = Math.max(bb, db + 1) + 1, gb = eb + 1.2 * Za + 3 * ab + 3.4 * Za + 1.4 * Za;
Xa = (Ta >= fb && Ua >= gb) ? Fa.procura(Sa, fb, gb, Ra, { passo: 1.0, folga: 0.5 * Za }) : null;
if (Xa) Ya = { f: Za, h1: _a, h2: $a, rh: ab, wb: bb, ls: cb, hNome: eb, hBloco: gb };
}
if (!Xa) {
for (var hb = 2.4; hb >= 1.6; hb -= 0.4) {
var ib = Ka.quebrar(Na, hb, Math.max(10, Ta - 1)), jb = 0; ib.forEach(function (ub) { jb = Math.max(jb, Ja.largTexto(ub, hb)); });
var kb = ib.length * (hb + 0.6) + 0.6, lb = (Ta >= jb + 0.6 && Ua >= kb) ? Fa.procura(Sa, jb + 0.6, kb, Ra, { passo: 0.8, folga: 0.3 }) : null;
if (lb) { ib.forEach(function (ub, vb) { Fa.texto(lb[0], lb[1] - kb / 2 + 0.6 + hb + vb * (hb + 0.6) - hb * 0.2, ub, hb, { al: "C" }); }); return false; }
}
return null;
}
var mb = Xa[0], nb = Xa[1] - Ya.hBloco / 2, ob = mb - Ya.wb / 2, pb, qb = Ya.rh, rb = Ya.wb;
Ya.ls.forEach(function (ub, vb) { Fa.texto(mb, nb + 1.2 * Ya.f + Ya.h1 + vb * (Ya.h1 + 0.8 * Ya.f), ub, Ya.h1, { al: "C" }); });
var sb = nb + 1.2 * Ya.f + Ya.h1; Fa.linha(mb - Ja.largTexto(Ya.ls[0], Ya.h1) / 2, sb - Ya.h1 * 0.98, mb + Ja.largTexto(Ya.ls[0], Ya.h1) / 2, sb - Ya.h1 * 0.98, "ARQ-FINA");
pb = nb + Ya.hNome + 1.2 * Ya.f;
Fa.ret(ob, pb, rb, 3 * qb, "ARQ-FINA"); Fa.linha(ob, pb + qb, ob + rb, pb + qb, "ARQ-FINA"); Fa.linha(ob, pb + 2 * qb, ob + rb, pb + 2 * qb, "ARQ-FINA"); Fa.linha(mb, pb, mb, pb + qb, "ARQ-FINA");
function tb(ub, vb) {
var wb = !vb, xb = wb ? "informe" : vb, yb = wb ? Math.min(Ya.h2, 1.4 * Ya.f + 0.2) : Ya.h2;
while (yb > 1.0 && Ja.largTexto(xb, yb) > rb / 2 - 0.8) yb -= 0.1;
Fa.texto(ub, pb + qb / 2, xb, yb, { al: "C", meio: true, cor: wb ? s : null });
}
tb(mb - rb / 4, Ia && Ia.piso ? Ia.piso : ""); tb(mb + rb / 4, Ia && Ia.teto ? Ia.teto : "");
Fa.texto(mb, pb + 1.5 * qb, La, Ya.h2, { al: "C", meio: true }); Fa.texto(mb, pb + 2.5 * qb, Ma, Ya.h2, { al: "C", meio: true });
V(Fa, mb - 5 * Ya.f, pb + 3 * qb + 3.2 * Ya.f, 1.4 * Ya.f, Ia && Ia.nivel ? Ia.nivel : "0.00", Ya.f);
return true;
}
function V(Fa, Ga, Ha, Ia, Ja, Ka) {
Ka = Ka || 1;
Fa.circ(Ga, Ha, Ia, "ARQ-FINA");
Fa.add('<path d="M' + m(Ga) + " " + m(Ha) + "L" + m(Ga + Ia) + " " + m(Ha) + "A" + m(Ia) + " " + m(Ia) + " 0 0 0 " + m(Ga) + " " + m(Ha - Ia) + "ZM" + m(Ga) + " " + m(Ha) + "L" + m(Ga - Ia) + " " + m(Ha) + "A" + m(Ia) + " " + m(Ia) + " 0 0 0 " + m(Ga) + " " + m(Ha + Ia) + 'Z" fill="#111" stroke="none"/>');
Fa.linha(Ga + Ia * 1.3, Ha, Ga + Ia * 1.3 + 9 * Ka, Ha, "ARQ-FINA");
Fa.texto(Ga + Ia * 1.3 + 0.8, Ha - 0.5, Ja, 1.6 * Ka, {});
}
function W(Fa, Ga, Ha, Ia, Ja) {
var Ka = Math.max(1.5, Ia * 0.62), La = Ia + Ka * 0.62 + 0.5;
Fa.cheio([[Ga, Ha - Ia], [Ga + Ia, Ha], [Ga, Ha + Ia], [Ga - Ia, Ha]], "#000");
Fa.add('<circle cx="' + m(Ga) + '" cy="' + m(Ha) + '" r="' + m(Ia * 0.58) + '" fill="#fff" stroke="none"/>');
if (Ja) Fa.texto(Ga, Ha, Ja, Math.min(Ia * 0.7, 1.9), { al: "C", meio: true, semCaixa: true });
Fa.texto(Ga, Ha - La, "1", Ka, { al: "C", meio: true }); Fa.texto(Ga + La, Ha, "2", Ka, { al: "C", meio: true });
Fa.texto(Ga, Ha + La, "3", Ka, { al: "C", meio: true }); Fa.texto(Ga - La, Ha, "4", Ka, { al: "C", meio: true });
return [Ga - La - Ka, Ha - La - Ka, Ga + La + Ka, Ha + La + Ka];
}
function X(Fa, Ga, Ha, Ia, Ja) {
Fa.circ(Ga, Ha, Ia, "ARQ-FINA");
Fa.add('<path d="M' + m(Ga) + " " + m(Ha) + "L" + m(Ga + Ia) + " " + m(Ha) + "A" + m(Ia) + " " + m(Ia) + " 0 0 0 " + m(Ga) + " " + m(Ha - Ia) + "ZM" + m(Ga) + " " + m(Ha) + "L" + m(Ga - Ia) + " " + m(Ha) + "A" + m(Ia) + " " + m(Ia) + " 0 0 0 " + m(Ga) + " " + m(Ha + Ia) + 'Z" fill="#111" stroke="none"/>');
Fa.linha(Ga + Ia * 1.3, Ha, Ga + Ia * 1.3 + 14, Ha, "ARQ-FINA"); Fa.texto(Ga + Ia * 1.3 + 1, Ha - 0.7, Ja, 1.8, {});
Fa.linha(Ga, Ha + Ia, Ga, Ha + Ia + 6, "ARQ-FINA"); Fa.cheio([[Ga - 1.3, Ha + Ia + 4.4], [Ga + 1.3, Ha + Ia + 4.4], [Ga, Ha + Ia + 6.4]], "#000"); Fa.linha(Ga - 2.2, Ha + Ia + 6.6, Ga + 2.2, Ha + Ia + 6.6, "ARQ-FINA");
}
function Y(Fa, Ga, Ha) {
var Ia = Ga.P(Ha.x, Ha.y), Ja = Ha.nx, Ka = Ha.ny, La = -Ka, Ma = Ja, Na = 6.2, Oa = 5.4, Pa = 0.5, Qa = 1.2, Ra = Math.max(0, (l(Ha.len, 0) * Ga.k) / 2 - Na / 2), Sa, Ta, Ua = false, Va = 0;
function Wa($a) { var ab = Ia[0] + La * $a, bb = Ia[1] + Ma * $a; return [[ab - La * Na / 2 + Ja * Pa, bb - Ma * Na / 2 + Ka * Pa], [ab + La * Na / 2 + Ja * Pa, bb + Ma * Na / 2 + Ka * Pa], [ab + Ja * (Pa + Oa), bb + Ka * (Pa + Oa)]]; }
function Xa($a) { var ab = Wa($a), bb = ab.map(function (db) { return db[0]; }), cb = ab.map(function (db) { return db[1]; }); return [Math.min.apply(null, bb), Math.min.apply(null, cb), Math.max.apply(null, bb), Math.max.apply(null, cb)]; }
if (Fa.livre(Xa(0), 0.3)) Ua = true;
for (Sa = 1; Sa * Qa <= Ra && !Ua; Sa++) for (Ta = -1; Ta <= 1 && !Ua; Ta += 2) if (Fa.livre(Xa(Ta * Sa * Qa), 0.3)) { Va = Ta * Sa * Qa; Ua = true; }
if (!Ua) return false;
var Ya = Wa(Va), Za = (Ya[0][0] + Ya[1][0]) / 2 + Ja * Oa * 0.36, _a = (Ya[0][1] + Ya[1][1]) / 2 + Ka * Oa * 0.36;
Fa.cheio(Ya, "#fff"); Fa.poli(Ya, "ARQ-FINA", true);
Fa.texto(Za, _a, Ha.cod, 1.5, { al: "C", meio: true, semCaixa: true });
return true;
}
function Z(Fa, Ga, Ha, Ia, Ja) {
Ja = Ja || {};
var Ka = N(Fa), La = [];
if (Ka.sem) { Fa.avisos.push("Folha " + (Fa.def && Fa.def.numero) + ": o motor de códigos de acabamento (js/bimcodacab.js) não carregou: sem etiquetas nem triângulos."); return; }
var Ma = Ka.ambs.filter(function (Na) { return Na.pav === Ia; });
Ma.forEach(function (Na) { var Oa = U(Ga, Ha, Na, Ka.r.porAmb[Na.id]); if (Oa === null) La.push(Na.nome + " (nome)"); else if (Oa === false) La.push(Na.nome + " (só o nome)"); });
if (!Ja.semTriangulos) Ma.forEach(function (Na) { j((Ka.r.porAmb[Na.id] || {}).triangulos).forEach(function (Oa) { if (!Y(Ga, Ha, Oa)) La.push(Na.nome + " " + Oa.cod); }); });
if (La.length) Fa.avisos.push("Folha " + (Fa.def && Fa.def.numero) + ": sem lugar livre para a etiqueta completa ou o triângulo de: " + La.join(", ") + ".");
}
function _(Fa) { return p(Fa.area, 2) + (Fa.un === "m" ? " m" : " m²"); }
function $(Fa, Ga, Ha, Ia, Ja, Ka) {
var La = j(Ja).map(function (Ma) { return [Ma.codigo, r(Ma.especificacao), _(Ma)]; });
if (!La.length) La = [[{ t: "informe", cor: s }, { t: "o modelo não traz acabamento nos ambientes", cor: s }, ""]];
return e().tabela(Fa, Ga, Ha, Ia, Ka || "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1.15 }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: "ÁREA", f: 1.5, al: "D" }], La);
}
function aa(Fa, Ga, Ha, Ia, Ja, Ka, La) {
var Ma = Ga.E.T, Na = b("AcoPranchas", "./acopranchas.js"), Oa = Fa.A0 || Fa.A, Pa = Ia;
Ka.forEach(function (Qa) { Na.quebrar(Qa, Ma.nota, Ja).forEach(function (Ra) { if (Pa < Oa.y + Oa.h - 1) { Ga.texto(Ha, Pa + Ma.nota * 0.8, Ra, Ma.nota, { cor: La || null }); Pa += Ma.nota * 1.45; } }); });
return Pa;
}
function ba(Fa, Ga, Ha, Ia) {
var Ja = T(Fa, Ia), Ka, La = Fa.depois;
Fa.def = Fa.def || {}; Fa.D = Ga;
if (Ia.rotulosDepois) { var Ma = {}; Object.keys(La).forEach(function (Na) { Ma[Na] = La[Na]; }); Ma.ambientes = []; Fa.depois = Ma; }
try { Ka = d().planta(Fa, { modo: Ia.modo || "layout", pav: Ha.pav, titulo: Ha.titulo, cotas: Ia.cotas !== false, cotasInt: false, completo: false, esquadrias: !!Ia.esquadrias, loucas: !!Ia.loucas, semEtiquetasVaos: !!Ia.semEtiquetasVaos }); }
catch (Na) { Fa.depois = La; Ja.restaurar(); throw Na; }
Fa.depois = La;
return { res: Ka, prep: Ja };
}
function ca(Fa, Ga, Ha, Ia) {
var Ja = c().rotulosAmbientes(Ga, Ha, j(Fa.depois.ambientes).filter(function (Ka) { return Ka.pav === Ia; }), { completo: false });
if (Ja.length) Fa.avisos.push("Folha " + (Fa.def && Fa.def.numero) + ": sem lugar livre para o nome de: " + Ja.join(", ") + ".");
}
function da(Fa, Ga, Ha) {
var Ia = ba(Fa, Ga, Ha, { modo: "layout", esquadrias: true, loucas: true }), Ja = Ia.res, Ka = Ia.prep;
try {
Z(Fa, Ga, Ja.M, Ha.pav);
var La = O(Fa, Ha.pav), Ma = $(Ga, Ka.xQ, Ka.yQ, Ka.wQ, La), Na = Ka.yQ + Ma.h + 4;
aa(Fa, Ga, Ka.xQ, Na, Ka.wQ - 2, ["Área das faces de parede = comprimento x pé-direito, menos os vãos de porta e janela (conferir no local). Rodapé em metros."]);
} finally { Ka.restaurar(); }
return { escala: Ja.escala };
}
var ea = /drywall|dry wall|gesso acartonado|acartonad/i, fa = /maci[cç]o/i;
function ga(Fa) {
var Ga = k(Fa.tipoRotulo) + " " + k(Fa.nucleo) + " " + k(Fa.marca);
if (Fa.status === "demolido") return "demolir";
if (Fa.status === "existente") return "manter";
if (Fa.seco || ea.test(Ga)) return "drywall";
if (fa.test(Ga)) return "macico";
return "construir";
}
var ha = { manter: "A SEREM MANTIDAS", construir: "A SEREM CONSTRUÍDAS", macico: "TIJOLO MAÇIÇO A CONSTRUIR", drywall: "DRYWALL A CONSTRUIR", demolir: "A SEREM DEMOLIDAS" };
var ia = ["manter", "construir", "macico", "drywall", "demolir"];
function ja(Fa, Ga, Ha, Ia, Ja) {
var Ka = f(), La = Ia - Ga, Ma = Ja - Ha, Na = [0, 1], Oa = [], Pa, Qa = j(Fa).length;
for (Pa = 0; Pa < Qa; Pa++) {
var Ra = Fa[Pa], Sa = Fa[(Pa + 1) % Qa], Ta = Sa[0] - Ra[0], Ua = Sa[1] - Ra[1], Va = La * Ua - Ma * Ta; if (Math.abs(Va) < 1e-12) continue;
var Wa = ((Ra[0] - Ga) * Ua - (Ra[1] - Ha) * Ta) / Va, Xa = ((Ra[0] - Ga) * Ma - (Ra[1] - Ha) * La) / Va;
if (Wa > 0 && Wa < 1 && Xa >= 0 && Xa <= 1) Na.push(Wa);
}
Na.sort(function (Za, _a) { return Za - _a; });
for (Pa = 0; Pa + 1 < Na.length; Pa++) {
if (Na[Pa + 1] - Na[Pa] < 1e-9) continue;
var Ya = (Na[Pa] + Na[Pa + 1]) / 2; if (Ka.pontoEmPol([Ga + La * Ya, Ha + Ma * Ya], Fa)) Oa.push([Ga + La * Na[Pa], Ha + Ma * Na[Pa], Ga + La * Na[Pa + 1], Ha + Ma * Na[Pa + 1]]);
}
return Oa;
}
function ka(Fa, Ga, Ha, Ia, Ja) {
if (Ia === "construir" || Ia === "demolir") return;
var Ka = f(), La = Ka.bbox(Ha), Ma = Ia === "manter" ? "#5a5a5a" : "#4a0000", Na = "", Oa = Ia === "manter" ? 0.9 : (Ia === "macico" ? 2.2 : 1.4), Pa, Qa;
function Ra(Ua, Va, Wa) {
if (!Ka.pontoEmPol([Ua, Va], Ha)) return false;
var Xa; for (Xa = 0; Xa < Ha.length; Xa++) if (Ka.distPontoSeg([Ua, Va], Ha[Xa], Ha[(Xa + 1) % Ha.length]) < Wa - 1e-9) return false;
return true;
}
if (Ia === "drywall") { for (Qa = La[1]; Qa <= La[3]; Qa += 1.1) for (Pa = La[0] + ((Math.round(Qa / 1.1) % 2) ? 0.55 : 0); Pa <= La[2]; Pa += 1.1) if (Ra(Pa, Qa, 0.14)) Na += '<circle cx="' + m(Pa) + '" cy="' + m(Qa) + '" r="0.14" fill="' + Ma + '"/>'; }
else { var Sa = (La[2] - La[0]) + (La[3] - La[1]), Ta; for (Ta = La[0] - (La[3] - La[1]); Ta <= La[2]; Ta += Oa) ja(Ha, Ta, La[3], Ta + (La[3] - La[1]), La[1]).forEach(function (Ua) { Na += '<line x1="' + m(Ua[0]) + '" y1="' + m(Ua[1]) + '" x2="' + m(Ua[2]) + '" y2="' + m(Ua[3]) + '" stroke="' + Ma + '" stroke-width="0.09"/>'; }); void Sa; }
if (Na) Fa.add('<g data-cam="ARQ-HACHURA">' + Na + "</g>");
}
function la(Fa, Ga, Ha, Ia) {
var Ja = c().conv(), Ka = 14, La = 5, Ma = Ia === "manter" ? Ja.existente.fill : (Ia === "demolir" ? Ja.demolido.fill : Ja.novo.fill), Na = [[Ga, Ha], [Ga + Ka, Ha], [Ga + Ka, Ha + La], [Ga, Ha + La]];
Fa.fundo(Ga, Ha, Ka, La, Ma); ka(Fa, { _cpClip: 1000 + ia.indexOf(Ia) }, Na, Ia);
Fa.add('<rect x="' + m(Ga) + '" y="' + m(Ha) + '" width="' + m(Ka) + '" height="' + m(La) + '" fill="none"' + Fa.estilo(Ia === "demolir" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE") + "/>");
}
function ma(Fa, Ga, Ha) {
var Ia = ba(Fa, Ga, Ha, { modo: "demolir", cotas: true }), Ja = Ia.res, Ka = Ia.prep, La = Ja.M, Ma = {};
try {
j(Fa.dados.paredes).forEach(function (Ta) {
if (Ta.muro || Ta.pav !== Ha.pav) return;
var Ua = ga(Ta); Ma[Ua] = (Ma[Ua] || 0) + 1;
ka(Ga, Fa, j(Ta.pts).map(function (Va) { return La.Pp(Va); }), Ua);
});
var Na = Ga.E.T, Oa = Ka.xQ, Pa = Ka.yQ, Qa = Ka.wQ, Ra = 7;
Ga.texto(Oa, Pa + 3.2, "LEGENDA ALVENARIAS", 3.4, { negrito: true }); Ga.linha(Oa, Pa + 5, Oa + c().largTexto("LEGENDA ALVENARIAS", 3.4), Pa + 5, "MET-TITULO"); Pa += 9;
ia.forEach(function (Ta) { if (!Ma[Ta]) return; la(Ga, Oa, Pa, Ta); Ga.texto(Oa + 18, Pa + 2.5, ha[Ta], Na.tabela, { meio: true }); Pa += Ra; });
if (!Object.keys(Ma).length) Ga.texto(Oa, Pa + 2, "sem alvenaria no pavimento", Na.tabela, { cor: s });
Pa += 4;
var Sa = N(Fa); void Sa;
aa(Fa, Ga, Oa, Pa, Qa - 2, ["Cores: construir em vermelho, demolir em amarelo tracejado, existente em cinza. Cotas também das paredes a demolir.", "Tipo da parede (tijolo maciço, drywall): o do tipo gravado na parede do modelo; sem ele, a parede nova sai como \"a ser construída\"."]);
} finally { Ka.restaurar(); }
return { escala: Ja.escala };
}
var na = /(^|[^a-zà-ÿ])(jardim|gramado|grama|permeavel|permeável|drenante|vegetacao|vegetação|terra)($|[^a-zà-ÿ])/i;
function oa(Fa) { return na.test(k(Fa && Fa.piso)); }
var pa = "paginação não aplicada no modelo", qa = "paginação desatualizada: repagine no modelo", ra = "paginação sem contorno válido no modelo";
function sa(Fa, Ga) {
var Ha = i(), Ia = Fa.estadoDepois; if (!Ha || !Ia) return { pend: pa };
var Ja = j(Ia.ambientes).filter(function (La) { return String(La.id) === String(Ga.id); })[0]; if (!Ja) return { pend: pa };
var Ka = null; try { Ka = Ha.pisoAplicado(Ia, Ja, {}); } catch (La) { Ka = null; }
if (!Ka) return { pend: pa };
if (Ka.estado === "ok" && Ka.res) return { res: Ka.res, numeros: Ka.numeros, rotulo: Ka.rotulo, partida: Ka.partida };
return { pend: Ka.estado === "desatualizada" ? qa : ra };
}
function ta(Fa, Ga) {
var Ha = [], Ia, Ja = 0;
for (Ia = 0; Ia < Fa.length; Ia++) { var Ka = Fa[Ia], La = Fa[(Ia + 1) % Fa.length]; Ja += Ka[0] * La[1] - La[0] * Ka[1]; }
var Ma = Ja >= 0 ? 1 : -1;
for (Ia = 0; Ia < Fa.length; Ia++) {
var Na = Fa[Ia], Oa = Fa[(Ia + 1) % Fa.length], Pa = Oa[0] - Na[0], Qa = Oa[1] - Na[1], Ra = q(Pa, Qa); if (!(Ra > 1e-6)) continue;
var Sa = Pa / Ra, Ta = Qa / Ra, Ua = -Ta * Ma * 1.6, Va = Sa * Ma * 1.6, Wa = [];
j(Ga).forEach(function (Ya) {
var Za = (Ya[0] - Na[0]) * Sa + (Ya[1] - Na[1]) * Ta, _a = (Ya[2] - Na[0]) * Sa + (Ya[3] - Na[1]) * Ta, $a = Math.abs((Ya[0] - Na[0]) * Ta - (Ya[1] - Na[1]) * Sa), ab = Math.abs((Ya[2] - Na[0]) * Ta - (Ya[3] - Na[1]) * Sa);
if ($a > 3 || ab > 3) return;
var bb = Math.max(0, Math.min(Za, _a)), cb = Math.min(Ra, Math.max(Za, _a)); if (cb - bb > 0.2) Wa.push([bb, cb]);
});
Wa.sort(function (Ya, Za) { return Ya[0] - Za[0]; });
var Xa = 0;
Wa.concat([[Ra, Ra]]).forEach(function (Ya) { if (Ya[0] - Xa > 0.2) Ha.push([Na[0] + Ua + Sa * Xa, Na[1] + Va + Ta * Xa, Na[0] + Ua + Sa * Ya[0], Na[1] + Va + Ta * Ya[0]]); Xa = Math.max(Xa, Ya[1]); });
}
return Ha;
}
function ua(Fa, Ga, Ha) {
var Ia = T(Fa, { extra: 0 }), Ja = c(), Ka = Fa.A, La = Ja.mapa(Fa.plano.caixa, Ka.x + 4 + Ja.K.margemCotas, Ka.y + Ja.K.topoPlanta + Ja.K.margemCotas, Fa.plano.k), Ma = d(), Na = N(Fa), Oa = Ga.E.T, Pa = Fa.plano.escala, Qa = Fa.avisos;
var Ra = { escala: "1:" + Pa }, Sa = [], Ta = 0, Ua = [], Va = [];
try {
Ja.titulo(Ga, Ka.x + 4, Ka.y + 2, Ha.titulo, "ESC 1:" + Pa, 1);
var Wa = { paredes: j(Fa.dados.paredes).filter(function (gb) { return gb.pav === Ha.pav && !gb.muro && gb.status !== "demolido"; }), vaos: j(Fa.dados.vaos).filter(function (gb) { return gb.pav === Ha.pav && gb.status !== "demolido"; }) };
var Xa = {}, Ya = {}; Wa.paredes.forEach(function (gb) { Ya[gb.id] = gb; });
var Za = Na.ambs ? Na.ambs.filter(function (gb) { return gb.pav === Ha.pav; }) : j(Fa.depois.ambientes).filter(function (gb) { return gb.pav === Ha.pav; });
var _a = Wa.vaos.filter(function (gb) { return gb.tipo === "porta"; }).map(function (gb) { var hb = Ya[gb.parede], ib = l(hb ? hb.rotY : gb.rotY, 0), jb = l(gb.largura, 0.8) / 2, kb = Math.cos(ib), lb = -Math.sin(ib); var mb = La.P(gb.x - kb * jb, gb.z - lb * jb), nb = La.P(gb.x + kb * jb, gb.z + lb * jb); return [mb[0], mb[1], nb[0], nb[1], gb]; });
Za.forEach(function (gb) {
if (!k(gb.piso).replace(/\s/g, "")) return;
var hb = sa(Fa, gb), ib = !!hb.pend;
if (ib && oa(gb)) return;
if (ib) Va.push({ nome: gb.nome, msg: hb.pend });
j(ib ? [] : hb.res.pecas).forEach(function (ob) {
if (!ob.poli || ob.poli.length < 3) return;
var pb = ob.poli.map(function (qb) { return La.Pp(qb); });
if (ob.inteira) { Ga.add('<polygon points="' + Ja.pts(pb) + '" fill="' + t.cinzasPiso[(Ta * 7 + (Ta >> 2) * 5) % 3] + '"' + Ja.atr(Ga, "ARQ-PISO", 1) + "/>"); Ta++; }
else Ga.add('<polygon points="' + Ja.pts(pb) + '" fill="none"' + Ja.atr(Ga, "ARQ-PISO", 1) + "/>");
});
var jb = Na.r.porAmb[gb.id] || {}, kb = k(gb.rodape).replace(/\s/g, "");
if (kb) ta(j(gb.pts).map(function (ob) { return La.Pp(ob); }), _a).forEach(function (ob) { Ga.add('<line x1="' + m(ob[0]) + '" y1="' + m(ob[1]) + '" x2="' + m(ob[2]) + '" y2="' + m(ob[3]) + '" stroke="' + t.rodape + '" stroke-width="0.7" data-cam="ARQ-RODAPE"/>'); });
if (!ib && hb.partida && isFinite(hb.partida[0])) {
var lb = La.P(hb.partida[0], hb.partida[1]), mb = 7, nb = 1.4;
Ga.add('<path d="M' + m(lb[0]) + " " + m(lb[1]) + "L" + m(lb[0] + mb) + " " + m(lb[1]) + "M" + m(lb[0] + mb - nb) + " " + m(lb[1] - nb * 0.6) + "L" + m(lb[0] + mb) + " " + m(lb[1]) + "L" + m(lb[0] + mb - nb) + " " + m(lb[1] + nb * 0.6) +
"M" + m(lb[0]) + " " + m(lb[1]) + "L" + m(lb[0]) + " " + m(lb[1] + mb) + "M" + m(lb[0] - nb * 0.6) + " " + m(lb[1] + mb - nb) + "L" + m(lb[0]) + " " + m(lb[1] + mb) + "L" + m(lb[0] + nb * 0.6) + " " + m(lb[1] + mb - nb) + '" fill="none" stroke="#111" stroke-width="0.25"/><circle cx="' + m(lb[0]) + '" cy="' + m(lb[1]) + '" r="0.7" fill="#111"/>');
}
Sa.push({ a: gb, cod: jb, pg: hb });
});
Ja.paredesPlanta(Ga, La, Wa.paredes, "fantasma", Wa.vaos); Ja.vaosPlanta(Ga, La, Wa.vaos, Ya, "fantasma");
wa(Fa, Ga, La, Ha.pav, Wa, Za, _a);
Sa.forEach(function (gb) {
var hb = gb.a, ib = hb.bbox, jb = La.P(ib[0], ib[1]), kb = La.P(ib[2], ib[3]), lb = [[{ t: r(hb.nome), h: 2.6 }, { t: gb.cod.piso || "" }], [{ t: r(hb.nome), h: 2.4 }]];
if (gb.pg.pend) lb = [[{ t: r(hb.nome), h: 2.6 }, { t: gb.cod.piso || "" }, { t: gb.pg.pend, cor: s, h: 1.8 }], [{ t: r(hb.nome), h: 2.4 }, { t: "paginação pendente", cor: s, h: 1.8 }], [{ t: r(hb.nome), h: 2.4 }]];
var mb = Ja.rotuloBloco(Ga, La.P(hb.cx, hb.cz), null, [jb[0] + 0.5, jb[1] + 0.5, kb[0] - 0.5, kb[1] - 0.5], { jogos: lb, fundo: true });
if (!mb) Ua.push(hb.nome);
});
var $a = La.oy + La.alt + Ja.K.margemCotas + 4;
Ja.escalaGrafica(Ga, Ka.x + 6, $a + 4, Fa.plano.k, Fa.plano.k * 5 >= 12 ? 5 : 10); Ja.norte(Ga, Ka.x + Math.max(82, 18 + Fa.plano.k * (Fa.plano.k * 5 >= 12 ? 5 : 10)), $a + 2, Fa.dados.terreno.norte, 7);
if (!Sa.length) Ga.texto(Ka.x + 10, Ka.y + 30, "SEM AMBIENTE PAGINÁVEL NO MODELO.", 3.2, { cor: s });
var ab = Ia.xQ, bb = Ia.yQ, cb = Ia.wQ, db = O(Fa, Ha.pav), eb = db.filter(function (gb) { return gb.classe === "PS"; }), fb = db.filter(function (gb) { return gb.classe === "RP"; });
Ga.texto(ab, bb + 3.2, "LEGENDA PISO", 3.4, { negrito: true }); Ga.linha(ab, bb + 5, ab + c().largTexto("LEGENDA PISO", 3.4), bb + 5, "MET-TITULO"); bb += 8;
eb.forEach(function (gb, hb) {
Ga.fundo(ab, bb, 8, 4.4, t.cinzasPiso[hb % 3]); Ga.ret(ab, bb, 8, 4.4, "ARQ-FINA");
bb += va(Ga, ab + 10, bb + 2.2, cb - 12, gb.codigo + " - " + r(gb.especificacao) + "  -  " + p(gb.area, 2) + " m²", Oa.tabela);
});
if (!eb.length) { Ga.texto(ab, bb + 2, "informe o piso nos ambientes", Oa.tabela, { cor: s }); bb += 6; }
bb += 2; Ga.texto(ab, bb + 3.2, "LEGENDA RODAPÉ", 3.4, { negrito: true }); Ga.linha(ab, bb + 5, ab + c().largTexto("LEGENDA RODAPÉ", 3.4), bb + 5, "MET-TITULO"); bb += 8;
fb.forEach(function (gb) { Ga.add('<line x1="' + m(ab) + '" y1="' + m(bb + 2.2) + '" x2="' + m(ab + 8) + '" y2="' + m(bb + 2.2) + '" stroke="' + t.rodape + '" stroke-width="0.7"/>'); bb += va(Ga, ab + 10, bb + 2.2, cb - 12, gb.codigo + " - " + r(gb.especificacao).replace(/^RODAP[ÉE] /, "RODAPÉ ").replace(/^(?!RODAPÉ)/, "RODAPÉ ") + "  -  " + p(gb.area, 2) + " m", Oa.tabela); });
if (!fb.length) { Ga.texto(ab, bb + 2, "informe o rodapé nos ambientes", Oa.tabela, { cor: s }); bb += 6; }
Ga.add('<line x1="' + m(ab) + '" y1="' + m(bb + 2.2) + '" x2="' + m(ab + 8) + '" y2="' + m(bb + 2.2) + '" stroke="' + t.soleira + '" stroke-width="0.9"/>'); bb += va(Ga, ab + 10, bb + 2.2, cb - 12, "PERFIL / SOLEIRA (troca de piso na porta)", Oa.tabela) + 1.6;
bb = aa(Fa, Ga, ab, bb, cb - 2, ["OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL.", "Peça inteira em cinza; recorte sem cor, só o contorno. As duas setas e o ponto marcam o início da paginação."]);
if (Va.length) {
Qa.push("Folha " + (Fa.def && Fa.def.numero) + ": paginação do piso pendente em: " + Va.map(function (gb) { return gb.nome + " (" + gb.msg + ")"; }).join("; ") + ". Aplique a paginação do piso no modelo; nada foi desenhado por padrão.");
}
if (Ua.length) Qa.push("Folha " + (Fa.def && Fa.def.numero) + ": sem paginação ou sem lugar para o rótulo de: " + Ua.join(", ") + ".");
} finally { Ia.restaurar(); }
void Ma; return Ra;
}
function va(Fa, Ga, Ha, Ia, Ja, Ka) {
var La = b("AcoPranchas", "./acopranchas.js"), Ma = La.quebrar(Ja, Ka, Ia), Na;
for (Na = 0; Na < Ma.length; Na++) Fa.texto(Ga, Ha + Na * Ka * 1.35, Ma[Na], Ka, { meio: true });
return Math.max(6.4, Ma.length * Ka * 1.35 + 2.4);
}
function wa(Fa, Ga, Ha, Ia, Ja, Ka, La) {
var Ma = f();
La.forEach(function (Na) {
var Oa = Na[4], Pa = Ja.paredes.filter(function (Ua) { return Ua.id === Oa.parede; })[0]; if (!Pa) return;
var Qa = l(Pa.rotY, Oa.rotY), Ra = Math.sin(Qa), Sa = Math.cos(Qa), Ta = {};
[[Ra, Sa], [-Ra, -Sa]].forEach(function (Ua, Va) { var Wa = [Oa.x + Ua[0] * (l(Pa.espessura, 0.15) / 2 + 0.25), Oa.z + Ua[1] * (l(Pa.espessura, 0.15) / 2 + 0.25)]; Ka.forEach(function (Xa) { if (Ma.pontoEmPol(Wa, Xa.pts)) Ta[Va] = h() ? h().chaveDe(Xa.piso) : k(Xa.piso); }); });
if (Ta[0] != null && Ta[1] != null && Ta[0] !== Ta[1]) Ga.add('<line x1="' + m(Na[0]) + '" y1="' + m(Na[1]) + '" x2="' + m(Na[2]) + '" y2="' + m(Na[3]) + '" stroke="' + t.soleira + '" stroke-width="1.0" data-cam="ARQ-SOLEIRA"/>');
});
}
function xa(Fa, Ga) {
var Ha = (Fa && Fa.numMap) || {}, Ia = k(Ga.id);
return Ha["id:vistas-int-" + Ia] || Ha["id:vistas-int-" + Ia + "-1"] || "";
}
function ya(Fa, Ga, Ha, Ia, Ja) {
var Ka = j(Fa.depois.ambientes).filter(function (Za) { return Za.pav === Ia && Za.status !== "demolido" && xa(Ja, Za); }), La = [], Ma, Na, Oa = [3.2, 2.6, 2.0, 1.6];
for (Ma = 0; Ma < Ka.length; Ma++) {
var Pa = Ka[Ma], Qa = Pa.bbox, Ra = Ha.P(Qa[0], Qa[1]), Sa = Ha.P(Qa[2], Qa[3]), Ta = [Ra[0] + 0.6, Ra[1] + 0.6, Sa[0] - 0.6, Sa[1] - 0.6], Ua = null, Va = 0;
for (Na = 0; Na < Oa.length && !Ua; Na++) {
var Wa = Oa[Na], Xa = Math.max(1.5, Wa * 0.62), Ya = 2 * (Wa + Xa * 0.62 + 0.5 + Xa) + 0.4;
Ua = (Ta[2] - Ta[0] >= Ya && Ta[3] - Ta[1] >= Ya) ? Ga.procura(Ha.P(Pa.cx, Pa.cz), Ya, Ya, Ta, { passo: 1.0, folga: 0.3 }) : null; Va = Wa;
}
if (!Ua) { La.push(Pa.nome); continue; }
W(Ga, Ua[0], Ua[1], Va);
}
if (La.length) Fa.avisos.push("Folha " + (Fa.def && Fa.def.numero) + ": sem lugar livre para o indicador de vista de: " + La.join(", ") + ".");
}
function za(Fa, Ga, Ha, Ia, Ja) {
return R(function () {
var Ka = Fa.A, La = Fa.plano, Ma, Na = La.caixa, Oa = b("ArqPranchas", "./arqpranchas.js");
try { if (Oa && Oa._int && Fa.dados) Na = Oa._int.caixaPlano(Fa.dados, true) || La.caixa; } catch (Qa) { Na = La.caixa; }
var Pa = S(Na, { x: Ka.x, y: Ka.y, w: Ka.w, h: Ka.h }, 0);
Fa.plano = { k: 1000 / Pa, escala: Pa, caixa: Na, semMuros: true, semRotulosAmbiente: true };
Ma = Ia.desenharDef({ id: Ha.id, tipo: "layout", pav: Ha.pav, titulo: Ha.titulo, numero: Ha.numero }) || {};
try { if (Ma.M) { Z(Fa, Ga, Ma.M, Ha.pav, { semTriangulos: true }); ya(Fa, Ga, Ma.M, Ha.pav, Ia); } if (typeof Ja === "function") Ja(Ma); }
finally { Fa.plano = La; }
return Ma;
}, Q);
}
function Aa(Fa, Ga, Ha, Ia) {
return R(function () {
if (Ha.tipo === "cp-construtiva") return da(Fa, Ga, Ha);
if (Ha.tipo === "cp-cd") return ma(Fa, Ga, Ha);
if (Ha.tipo === "cp-piso") return ua(Fa, Ga, Ha);
var Ja = a.ArqCadPlantasInst || (typeof require === "function" ? (function () { try { return require("./arqcadplantasinst.js"); } catch (Ka) { return null; } })() : null);
if (Ja && Ja.desenhar) return Ja.desenhar(Fa, Ga, Ha, { F: Ia, preparar: T, plantaBase: ba, notaAbaixo: aa, COR: t, quadroPav: O, codigos: N, marcarAmbientes: Z, quadroRevestimentos: $, rotulosDepois: ca });
Fa.avisos.push("Folha " + Ha.numero + " (" + Ha.titulo + "): o motor das instalações (js/arqcadplantasinst.js) não carregou.");
return { escala: "SEM ESCALA" };
});
}
var Ba = [
"Todas as medidas devem ser conferidas no local da obra antes da execução; a conferência é de quem fornece e de quem executa.",
"Havendo divergência entre cotas e desenho, prevalecem as cotas; entre desenhos de escalas diferentes, vale o desenho de MAIOR escala (maior detalhe, ex.: 1:20 sobre 1:100). Não se mede o desenho no papel.",
"Cotas em centímetros; níveis em metros; áreas em metros quadrados, salvo indicação em contrário.",
"As quantidades dos quadros são líquidas: somar o percentual de perda na compra dos materiais.",
"Em caso de dúvida, consultar o autor do projeto antes de executar."
];
function Ca(Fa, Ga, Ha, Ia) {
var Ja = c(), Ka = 2.4, La = 46, Ma = 18, Na = 17, Oa = Ga + Ia / 2, Pa, Qa = La + 5 * Ma + 22;
Fa.ret(Ga, Ha, Ia, Qa, "ARQ-QUADRO"); Fa.linha(Ga, Ha + La, Ga + Ia, Ha + La, "ARQ-QUADRO-DIV"); Fa.linha(Oa, Ha + La, Oa, Ha + Qa, "ARQ-QUADRO-DIV");
var Ra = 34, Sa = Oa - Ra / 2, Ta = Ha + 9, Ua = 4.4;
Fa.texto(Oa, Ta - 1.4, "NOME DO AMBIENTE", 2.3, { al: "C" }); Fa.linha(Oa - Ja.largTexto("NOME DO AMBIENTE", 2.3) / 2, Ta - 3.4, Oa + Ja.largTexto("NOME DO AMBIENTE", 2.3) / 2, Ta - 3.4, "ARQ-FINA");
Fa.ret(Sa, Ta, Ra, 3 * Ua, "ARQ-FINA"); Fa.linha(Sa, Ta + Ua, Sa + Ra, Ta + Ua, "ARQ-FINA"); Fa.linha(Sa, Ta + 2 * Ua, Sa + Ra, Ta + 2 * Ua, "ARQ-FINA"); Fa.linha(Oa, Ta, Oa, Ta + Ua, "ARQ-FINA");
Fa.texto(Oa - Ra / 4, Ta + Ua / 2, "X", 2.1, { al: "C", meio: true }); Fa.texto(Oa + Ra / 4, Ta + Ua / 2, "Y", 2.1, { al: "C", meio: true });
Fa.texto(Oa, Ta + 1.5 * Ua, "H = 000", 2.1, { al: "C", meio: true }); Fa.texto(Oa, Ta + 2.5 * Ua, "A = 0.00 m\u00b2", 2.1, { al: "C", meio: true });
function Va(ab, bb, cb) {
var db = ab < 0 ? Sa : Sa + Ra, eb = ab < 0 ? Sa - 12 : Sa + Ra + 12;
Fa.linha(db, bb, eb, bb, "ARQ-FINA");
if (ab < 0) Fa.texto(eb - 1.2, bb, cb, Ka, { al: "D", meio: true }); else Fa.texto(eb + 1.2, bb, cb, Ka, { al: "E", meio: true });
}
Va(-1, Ta + Ua / 2, "MATERIAL DO PISO"); Va(-1, Ta + 1.5 * Ua, "PÉ-DIREITO"); Va(-1, Ta + 2.5 * Ua, "ÁREA");
Va(1, Ta + Ua / 2, "MATERIAL DO TETO");
var Wa = Ga + 14, Xa = Ha + La + 13, Ya = Ga + 17, Za = function (ab, bb, cb, db, eb) { var fb = [cb, db, eb].filter(function (hb) { return hb; }), gb; for (gb = 0; gb < fb.length; gb++) Fa.texto(ab, bb + (gb - (fb.length - 1) / 2) * 3.6, fb[gb], Ka, { meio: true }); };
Fa.linha(Wa - 12, Xa, Wa + 12, Xa, "ARQ-FINA"); Fa.circ(Wa, Xa, 4.4, "ARQ-FINA"); Fa.poli([[Wa - 3.9, Xa - 2.2], [Wa, Xa - 8.6], [Wa + 3.9, Xa - 2.2]], "ARQ-FINA", false);
Fa.texto(Wa, Xa - 1.1, "A", 1.9, { al: "C", meio: true, semCaixa: true }); Fa.texto(Wa, Xa + 2.4, "000", 1.6, { al: "C", meio: true, semCaixa: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "CORTE");
Xa += Ma;
Fa.poli([[Wa - 6.5, Xa + 3.5], [Wa, Xa - 4.5], [Wa + 6.5, Xa + 3.5]], "ARQ-FINA", true); Fa.poli([[Wa - 4.4, Xa + 2.3], [Wa, Xa - 2.6], [Wa + 4.4, Xa + 2.3]], "ARQ-FINA", true);
Fa.texto(Wa, Xa - 6.4, "X", 1.9, { al: "C", meio: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "ELEVAÇÃO EM", "DETALHES");
Xa += Ma;
Fa.circ(Wa, Xa + 1.5, 4.4, "ARQ-FINA"); Fa.cheio([[Wa - 2.4, Xa - 2.1], [Wa, Xa - 5.4], [Wa + 2.4, Xa - 2.1]], "#000"); Fa.texto(Wa, Xa - 7.2, "B", 1.9, { al: "C", meio: true });
Fa.texto(Wa, Xa + 1.7, "000", 1.6, { al: "C", meio: true, semCaixa: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "ELEVAÇÃO");
Xa += Ma;
V(Fa, Wa - 9, Xa, 1.8, "0.00"); Za(Ya + 17, Xa, "NÍVEL ACABADO", "EM PLANTA");
Xa += Ma;
X(Fa, Wa - 9, Xa - 1.5, 1.8, "0.00"); Za(Ya + 17, Xa, "NÍVEL ACABADO EM", "CORTE / VISTA");
var _a = Oa + 14, $a = Oa + 28; Xa = Ha + La + 11;
Fa.cheio([[_a, Xa - 4.4], [_a + 4.4, Xa], [_a, Xa + 4.4], [_a - 4.4, Xa]], "#fff"); Fa.poli([[_a, Xa - 4.4], [_a + 4.4, Xa], [_a, Xa + 4.4], [_a - 4.4, Xa]], "ARQ-FINA", true);
Fa.texto(_a, Xa, "Z", 2.0, { al: "C", meio: true, semCaixa: true }); Fa.linha(_a, Xa + 4.4, _a, Xa + 8.6, "ARQ-FINA"); Za($a, Xa + 1.5, "MATERIAL DE PAREDE");
Xa += Na + 1;
Fa.poli([[_a - 4.6, Xa - 3.4], [_a + 4.6, Xa - 3.4], [_a, Xa + 4.2]], "ARQ-FINA", true); Fa.texto(_a, Xa - 1.2, "X", 2.0, { al: "C", meio: true, semCaixa: true }); Za($a, Xa, "REVESTIMENTO DE PAREDE");
Xa += Na - 1;
Fa.linha(_a, Xa + 3, _a, Xa - 4, "ARQ-FINA"); Fa.cheio([[_a - 1.1, Xa - 2.4], [_a + 1.1, Xa - 2.4], [_a, Xa - 4.6]], "#000"); Fa.linha(_a, Xa + 3, _a + 8, Xa + 3, "ARQ-FINA"); Fa.cheio([[_a + 6.4, Xa + 1.9], [_a + 6.4, Xa + 4.1], [_a + 8.6, Xa + 3]], "#000"); Fa.add('<circle cx="' + m(_a) + '" cy="' + m(Xa + 3) + '" r="0.8" fill="#111"/>'); Za($a, Xa, "INÍCIO DE");
Xa += Na - 3;
Fa.texto(_a - 2, Xa, "CD", 3, { negrito: true, meio: true }); Za($a, Xa, "CÓDIGO DE ESPECIFICAÇÃO", "EQUIPAMENTO / MOBILIÁRIO"); Xa += Na - 3;
Fa.texto(_a - 2, Xa, "PX", 3, { negrito: true, meio: true }); Za($a, Xa, "TIPOLOGIA DA PORTA"); Xa += Na - 5;
Fa.texto(_a - 2, Xa, "JX", 3, { negrito: true, meio: true }); Za($a, Xa, "TIPOLOGIA DA JANELA"); Xa += Na - 2;
W(Fa, _a + 1, Xa + 1.5, 2.6); Za($a, Xa + 1.5, "INDICAÇÃO DE VISTAS", "(1, 2, 3, 4)");
void Pa; return Qa;
}
function Da(Fa, Ga, Ha, Ia) {
var Ja = c(), Ka = Ga.E.T, La = Fa.A, Ma = La.x + 8, Na = La.y + 12, Oa = La.x + La.w - 6, Pa = La.y + La.h - 2, Qa = b("AcoPranchas", "./acopranchas.js");
function Ra(ab, bb, cb) { Ga.texto(ab, bb, cb, 5, { negrito: true }); Ga.linha(ab, bb + 1.8, ab + Ja.largTexto(cb, 5) + 1, bb + 1.8, "MET-TITULO"); }
var Sa = j(Ha).filter(function (ab) { return ab.tipo !== "checklist"; });
Ra(Ma, Na, "ÍNDICE"); Na += 8;
var Ta = 5.2, Ua = Math.max(8, Math.floor((Pa - Na) / Ta) - 1), Va = Math.max(1, Math.ceil(Sa.length / Ua)), Wa = Va > 1 ? 74 : 100, Xa = [], Ya;
for (Ya = 0; Ya < Va; Ya++) Xa.push(Sa.slice(Ya * Ua, (Ya + 1) * Ua));
Xa.forEach(function (ab, bb) {
var cb = Ma + bb * (Wa + 3), db = Na, eb = 17;
Ga.ret(cb, db, eb, Ta, "MET-TABELA"); Ga.ret(cb + eb, db, Wa - eb, Ta, "MET-TABELA");
Ga.texto(cb + eb / 2, db + Ta / 2, "PRANCHA", Ka.tabelaCab * 0.8, { al: "C", meio: true }); Ga.texto(cb + eb + (Wa - eb) / 2, db + Ta / 2, "TÍTULO", Ka.tabelaCab * 0.8, { al: "C", meio: true }); db += Ta;
ab.forEach(function (fb) {
Ga.ret(cb, db, eb, Ta, "MET-TABELA"); Ga.ret(cb + eb, db, Wa - eb, Ta, "MET-TABELA");
Ga.texto(cb + eb / 2, db + Ta / 2, k(fb.numero), Ka.tabela, { al: "C", meio: true });
var gb = r(fb.titulo), hb = Ka.tabela, ib = Wa - eb - 2; while (Ja.largTexto(gb, hb) > ib && hb > 1.5) hb -= 0.1;
Ga.texto(cb + eb + 1, db + Ta / 2, gb, hb, { meio: true }); db += Ta;
});
});
var Za = Ma + Va * (Wa + 3) + 12, _a = Oa - Za, $a = La.y + 12;
Ra(Za, $a, "OBSERVAÇÕES"); $a += 9;
Ba.forEach(function (ab, bb) {
Qa.quebrar((bb + 1) + ". " + r(ab), Ka.nota, _a).forEach(function (cb) { Ga.texto(Za, $a + Ka.nota * 0.8, cb, Ka.nota); $a += Ka.nota * 1.5; }); $a += 2;
});
$a += 8; Ra(Za, $a, "LEGENDA E SÍMBOLOS"); $a += 8;
Ca(Ga, Za, $a, Math.min(_a, 150));
void Ia; return { escala: "SEM ESCALA" };
}
var Ea = { plantaBase: ba, TIPOS: w, TITULO: x, COR: t, OBSERVACOES: Ba, ehMeu: z, tipoNotas: A, planejarInicio: I, planejar: K, layout: za, indicadoresVista: ya, numVistas: xa, desenhar: Aa, desenharInicio: Da,
codigos: N, quadroPav: O, adaptar: M, escalaQueCabe: S, catParede: ga, hachuraCat: ka, recortarSeg: ja, rodapeSegmentos: ta, etiquetaAmbiente: U, trianguloAcab: Y, simboloVista: W, simboloNivel: V, simboloNivelCorte: X, marcarAmbientes: Z };
a.ArqCadPlantas = Ea;
if (typeof module !== "undefined" && module.exports) module.exports = Ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
