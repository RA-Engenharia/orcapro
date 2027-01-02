/*RA:a9695ed132d4d8f65d2d9b2a8d6bf250:d515ae6fc5765d7f1e10b40ffd433b07*/
(function (a) {
"use strict";
function b(Ga, Ha) {
if (a[Ga]) return a[Ga];
if (typeof require === "function") { try { return require(Ha); } catch (Ia) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqPlantas", "./arqplantas.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("ArqGeo", "./arqgeo.js"); }
function g() { return b("ArqEstilo", "./arqestilo.js"); }
function h() { return b("BimCodAcab", "./bimcodacab.js"); }
function i() { return b("BimPaginacao", "./bimpaginacao.js"); }
function j(Ga) { return Array.isArray(Ga) ? Ga : []; }
function k(Ga) { return Ga == null ? "" : String(Ga); }
function l(Ga, Ha) { var Ia = Number(Ga); return Ga != null && Ga !== "" && isFinite(Ia) ? Ia : Ha; }
function m(Ga) { return (typeof Ga === "number" && isFinite(Ga)) ? String(Math.round(Ga * 1000) / 1000) : "NaN"; }
function n(Ga) { return k(Ga).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function o(Ga) { var Ha = String(Ga); return Ha.length < 2 ? "0" + Ha : Ha; }
function p(Ga, Ha) { if (Ga == null || !isFinite(Ga)) return "-"; return (Math.round(Ga * Math.pow(10, Ha)) / Math.pow(10, Ha)).toFixed(Ha).replace(".", ","); }
function q(Ga, Ha) { return Math.sqrt(Ga * Ga + Ha * Ha); }
function r(Ga) { return k(Ga).toUpperCase(); }
var s = "#c00000";
var t = { cota: "#C50606", cinzasPiso: ["#D7D7D7", "#9A9A9A", "#555555"], rodape: "#FF8000", soleira: "#D0CA59", luz: "#D61B0A", fitaLed: "#E8B800", chave: "#2E8B2E", af: "#1F6FD0", aq: "#D61B0A", esgoto: "#8A8A8A", ar: "#1F6FD0" };
var u = 96;
var v = [25, 50, 75, 100, 125, 150, 200, 250, 300];
var w = { "cp-inicio": 1, "cp-cd": 1, "cp-construtiva": 1, "cp-piso": 1, "cp-lumino": 1, "cp-eletrico": 1, "cp-forro": 1, "cp-hidro": 1, "cp-clima": 1 };
var x = { "cp-inicio": "ÍNDICE", "cp-cd": "PLANTA BAIXA - CONSTRUIR E DEMOLIR", "cp-construtiva": "PLANTA BAIXA - CONSTRUTIVA", "cp-piso": "PLANTA BAIXA - PAGINAÇÃO DE PISO",
"cp-lumino": "PLANTA BAIXA - LUMINOTÉCNICO", "cp-eletrico": "MAPA DE INSTALAÇÕES ELÉTRICAS", "cp-forro": "PLANTA DE FORRO", "cp-hidro": "MAPA DE INSTALAÇÕES HIDRÁULICAS", "cp-clima": "MAPA DE AR-CONDICIONADO" };
var y = { "cp-cd": "construtiva", "cp-construtiva": "construtiva", "cp-piso": "piso", "cp-lumino": "lumino", "cp-eletrico": "eletrico", "cp-forro": "forro", "cp-hidro": "hidro", "cp-clima": "clima" };
function z(Ga) { return !!w[Ga]; }
function A(Ga) { return y[Ga] || "construtiva"; }
var B = /ar.?condicionado|split|evaporadora|condensadora|cassete|fancoil/i;
var C = /bacia|lavatorio|lavat[oó]rio|chuveiro|tanque|pia\b|torneira|ducha|vaso[ _-]?sanit|mictorio|bide|cuba/i;
function D(Ga, Ha) { return j(Ga).filter(function (Ia) { return Ia && Ia.status !== "demolido" && (Ha == null || Ia.pav == null || Ia.pav === Ha); }); }
function E(Ga, Ha) { return j(Ga.paredes).some(function (Ia) { return !Ia.muro && Ia.status === Ha; }); }
function F(Ga) { return B.test(k(Ga.famId) + " " + k(Ga.nome) + " " + k(Ga.categoria)); }
function G(Ga) { return C.test(k(Ga.famId) + " " + k(Ga.nome)); }
function H(Ga, Ha, Ia) {
var Ja = Ga.estadoDepois || {}, Ka = [];
j(Ja.instalacoes && Ja.instalacoes.pecas).forEach(function (La) { if (La && La.fase !== "demolido" && (Ha === "eletrica") === (La.sistema === "eletrica")) Ka.push(La); });
return Ka;
}
function I(Ga) { Ga({ id: "cp-inicio", tipo: "cp-inicio", titulo: x["cp-inicio"] }); }
function J(Ga, Ha, Ia) {
var Ja = b("ArqCadPlantasInst", "./arqcadplantasinst.js"); if (!Ja || !Ja.pavDaPeca) return [];
return j(Ga && Ga.instalacoes && Ga.instalacoes.pecas).filter(function (Ka) { if (!Ka || Ka.fase === "demolido" || Ka.sistema === "eletrica") return false; var La = Ja.pavDaPeca(Ha, Ka); return !!La && La.pav === Ia; });
}
function K(Ga, Ha, Ia, Ja) {
var Ka = j(Ha.paredes).some(function (Ra) { return Ra.status === "demolido"; }), La = E(Ha, "existente"), Ma = E(Ha, "novo");
function Na(Ra) { return j(Ia).length > 1 ? " - " + r((Ra && Ra.nome) || "") : ""; }
function Oa(Ra, Sa) {
j(Ia).forEach(function (Ta, Ua) { if (Sa(Ua)) Ga({ id: Ra + "-" + Ua, tipo: Ra, pav: Ua, titulo: x[Ra] + Na(Ta) }); });
}
function Pa(Ra) { return j(Ha.ambientes).filter(function (Sa) { return Sa.pav === Ra && Sa.status !== "demolido"; }); }
if (Ka || (La && Ma)) Oa("cp-cd", function (Ra) { return j(Ha.paredes).some(function (Sa) { return Sa.pav === Ra && !Sa.muro; }); });
Oa("cp-construtiva", function (Ra) { return j(Ha.paredes).some(function (Sa) { return Sa.pav === Ra && !Sa.muro && Sa.status !== "demolido"; }); });
Oa("cp-piso", function (Ra) { return Pa(Ra).some(function (Sa) { return k(Sa.piso).replace(/\s/g, ""); }); });
Oa("cp-lumino", function (Ra) { return D(Ha.luminarias, Ra).length > 0; });
Oa("cp-eletrico", function (Ra) { return D(Ha.eletricos, Ra).length > 0; });
var Qa = b("ArqCadPlantasInst", "./arqcadplantasinst.js");
Oa("cp-forro", function (Ra) { return j(Ha.forros).some(function (Sa) { return Sa.status !== "demolido" && (Qa && Qa.pavDoForro ? Qa.pavDoForro(Sa, Ha.ambientes) : (Sa.pav == null ? 0 : Sa.pav)) === Ra; }) || Pa(Ra).some(function (Sa) { return k(Sa.forro).replace(/\s/g, ""); }); });
Oa("cp-hidro", function (Ra) { return D(Ha.moveis, Ra).some(G) || J(Ja, Ha.pavimentos || Ia, Ra).length > 0; });
Oa("cp-clima", function (Ra) { return D(Ha.moveis, Ra).some(F); });
}
function L(Ga, Ha, Ia, Ja, Ka) {
var La = q(Ia[0] - Ha[0], Ia[1] - Ha[1]), Ma = La * Ja, Na = La > 0 ? (Ia[0] - Ha[0]) / La : 0, Oa = La > 0 ? (Ia[1] - Ha[1]) / La : 0, Pa = 0;
j(Ka).forEach(function (Qa) {
var Ra = Qa.x - Ha[0], Sa = Qa.z - Ha[1], Ta = Ra * Na + Sa * Oa, Ua = Math.abs(Ra * Oa - Sa * Na);
if (Ta < -0.05 || Ta > La + 0.05 || Ua > 0.3) return;
Ma -= Math.min(l(Qa.largura, 0), La) * Math.min(l(Qa.altura, Ja), Ja);
if (Qa.tipo === "porta") Pa += l(Qa.largura, 0);
});
return { tipo: "parede", x0: Ha[0], z0: Ha[1], x1: Ia[0], z1: Ia[1], comprimento: La, area: Math.max(0, Ma), _porta: Pa };
}
function M(Ga, Ha, Ia) {
var Ja = j(Ga.pts), Ka = l(Ga.pe, 0), La = j(Ha.vaos).filter(function (Sa) { return Sa.status !== "demolido" && (Sa.pav == null || Sa.pav === Ga.pav); }), Ma = [], Na = 0, Oa = 0, Pa;
for (Pa = 0; Pa < Ja.length; Pa++) { var Qa = L(Ga, Ja[Pa], Ja[(Pa + 1) % Ja.length], Ka, La); Ma.push(Qa); Na += Qa.comprimento; Oa += Qa._porta; }
var Ra = l((j(Ia)[Ga.pav] || {}).cota, 0);
return { id: Ga.id, acabPiso: Ga.piso, acabParede: Ga.parede, acabForro: Ga.forro, acabBase: Ga.rodape, areaPiso: l(Ga.area, 0), areaTeto: l(Ga.area, 0), rodape: Math.max(0, Na - Oa),
altura: Ka, deslocBase: l(Ga.base, 0) - Ra, nivel: l(Ga.base, 0), contorno: Ja, lados: Ma };
}
function N(Ga) {
if (Ga._cpCod) return Ga._cpCod;
var Ha = h(), Ia = Ga.dados, Ja = j(Ga.depois && Ga.depois.ambientes).filter(function (Na) { return Na.status !== "demolido"; });
if (!Ha) return (Ga._cpCod = { r: { porAmb: {}, quadro: [], de: function () { return ""; } }, fixos: {}, ad: [], sem: true });
var Ka = Ja.map(function (Na) { return M(Na, Ia, Ia.pavimentos); }), La = Ha.montar(Ka, {}), Ma = {};
La.quadro.forEach(function (Na) { Ma[Na.chave] = Na.codigo; });
return (Ga._cpCod = { r: La, fixos: Ma, ad: Ka, ambs: Ja, sem: false });
}
function O(Ga, Ha) {
var Ia = h(), Ja = N(Ga); if (!Ia || Ja.sem) return [];
var Ka = Ja.ad.filter(function (La, Ma) { return Ja.ambs[Ma].pav === Ha; });
return Ia.montar(Ka, { fixos: Ja.fixos }).quadro;
}
var P = 18, Q = 40;
function R(Ga, Ha) {
var Ia = g(), Ja = Ia && Ia.corCota, Ka = Ia && Ia.escalaComEspaco;
if (Ia) { Ia.corCota = t.cota; Ia.escalaComEspaco = true; }
var La = c() && c().K, Ma = La && La.margemCotas, Na = La && La.norteAposEscala; if (La) { La.margemCotas = Ha || P; La.norteAposEscala = true; }
try { return Ga(); } finally { if (Ia) { Ia.corCota = Ja; Ia.escalaComEspaco = Ka; } if (La) { La.margemCotas = Ma; La.norteAposEscala = Na; } }
}
function S(Ga, Ha, Ia) {
var Ja = c().K.margemCotas, Ka, La;
for (La = 0; La < v.length; La++) {
Ka = v[La]; var Ma = 1000 / Ka;
if ((Ga[2] - Ga[0]) * Ma + 2 * Ja + 8 <= Ha.w && (Ga[3] - Ga[1]) * Ma + 2 * Ja + c().K.topoPlanta + 24 + (Ia || 0) <= Ha.h) return Ka;
}
return v[v.length - 1];
}
function T(Ga, Ha) {
Ha = Ha || {};
var Ia = Ga.A, Ja = Ga.plano, Ka = Ha.semQuadro ? 0 : (Ha.wQ || u), La = { x: Ia.x, y: Ia.y, w: Ia.w - (Ka ? Ka + 4 : 0), h: Ia.h };
var Ma = b("ArqPranchas", "./arqpranchas.js"), Na = Ja.caixa;
try { if (Ma && Ma._int && Ga.dados) Na = Ma._int.caixaPlano(Ga.dados, true) || Ja.caixa; } catch (Ra) { Na = Ja.caixa; }
var Oa = S(Na, La, Ha.extra), Pa = c().K.margemCotas;
Ga.plano = { k: 1000 / Oa, escala: Oa, caixa: Na, semMuros: true }; Ga.A = La;
var Qa = Math.min(Ia.x + Ia.w - Ka, Ia.x + 4 + (Na[2] - Na[0]) * (1000 / Oa) + 2 * Pa + 14);
return { area: La, esc: Oa, xQ: Ka ? Qa : Ia.x + Ia.w, yQ: Ia.y + 2, wQ: Ka, restaurar: function () { Ga.A = Ia; Ga.plano = Ja; } };
}
function U(Ga, Ha, Ia, Ja) {
var Ka = c(), La = b("EtiquetaAmb", "./etiquetaamb.js"), Ma = Ia.bbox, Na = Ha.P(Ma[0], Ma[1]), Oa = Ha.P(Ma[2], Ma[3]), Pa = [Na[0] + 0.6, Na[1] + 0.6, Oa[0] - 0.6, Oa[1] - 0.6], Qa = Ha.P(Ia.cx, Ia.cz);
var Ra = Pa[2] - Pa[0], Sa = Pa[3] - Pa[1], Ta = { nome: Ia.nome, area: Ja && Ja.a ? Ja.a : p(Ia.area, 2), h: Ja && Ja.h, piso: Ja && Ja.piso, teto: Ja && Ja.teto, nivel: Ja && Ja.nivel ? Ja.nivel : "0,00", falta: "informe" };
function Ua($a, ab) { return Ka.largTexto($a, ab); }
var Va = null;
[/^(larga|media|pe)/, /^(baixa|curta)/, /^minima/].some(function ($a) {
return [1, 0.85, 0.72, 0.62].some(function (ab) {
return La.variantes(Ta, { hN: 2.4 * ab, hT: 1.9 * ab, larg: Ua, sala: Ra }).some(function (bb) {
if (!$a.test(bb.id) || Ra < bb.w + 1 || Sa < bb.h + 1) return false;
var cb = Ga.procura(Qa, bb.w + 1, bb.h + 1, Pa, { passo: 1.0, folga: 0.5 * ab }); if (!cb) return false;
Va = { v: bb, c: cb, tudo: $a.test("larga") }; return true;
});
});
});
if (!Va) {
for (var Wa = 2.4; Wa >= 1.6; Wa -= 0.4) {
var Xa = b("AcoPranchas", "./acopranchas.js").quebrar(r(Ia.nome), Wa, Math.max(10, Ra - 1)), Ya = 0; Xa.forEach(function ($a) { Ya = Math.max(Ya, Ka.largTexto($a, Wa)); });
var Za = Xa.length * (Wa + 0.6) + 0.6, _a = (Ra >= Ya + 0.6 && Sa >= Za) ? Ga.procura(Qa, Ya + 0.6, Za, Pa, { passo: 0.8, folga: 0.3 }) : null;
if (_a) { Xa.forEach(function ($a, ab) { Ga.texto(_a[0], _a[1] - Za / 2 + 0.6 + Wa + ab * (Wa + 0.6) - Wa * 0.2, $a, Wa, { al: "C" }); }); return false; }
}
return null;
}
V(Ga, Va.v, Va.c[0], Va.c[1] - Va.v.h / 2);
return Va.tudo;
}
function V(Ga, Ha, Ia, Ja) {
Ha.pecas.forEach(function (Ka) {
if (Ka.t === "linha") Ga.linha(Ia + Ka.x1, Ja + Ka.y1, Ia + Ka.x2, Ja + Ka.y2, "ARQ-FINA");
else if (Ka.t === "circulo") Ga.circ(Ia + Ka.x, Ja + Ka.y, Ka.r, "ARQ-FINA");
else if (Ka.t === "cheio") Ga.cheio(Ka.pts.map(function (La) { return [Ia + La[0], Ja + La[1]]; }), "#111");
else Ga.texto(Ia + Ka.x, Ja + Ka.y, Ka.tx, Ka.h, { al: Ka.nome ? "C" : "E", cor: Ka.falta ? s : null, negrito: !!Ka.nome });
});
}
function W(Ga, Ha, Ia, Ja, Ka, La) {
La = La || 1;
Ga.circ(Ha, Ia, Ja, "ARQ-FINA");
Ga.add('<path d="M' + m(Ha) + " " + m(Ia) + "L" + m(Ha + Ja) + " " + m(Ia) + "A" + m(Ja) + " " + m(Ja) + " 0 0 0 " + m(Ha) + " " + m(Ia - Ja) + "ZM" + m(Ha) + " " + m(Ia) + "L" + m(Ha - Ja) + " " + m(Ia) + "A" + m(Ja) + " " + m(Ja) + " 0 0 0 " + m(Ha) + " " + m(Ia + Ja) + 'Z" fill="#111" stroke="none"/>');
Ga.linha(Ha + Ja * 1.3, Ia, Ha + Ja * 1.3 + 9 * La, Ia, "ARQ-FINA");
Ga.texto(Ha + Ja * 1.3 + 0.8, Ia - 0.5, Ka, 1.6 * La, {});
}
function X(Ga, Ha, Ia, Ja, Ka) {
var La = Math.max(1.5, Ja * 0.62), Ma = Ja + La * 0.62 + 0.5;
Ga.cheio([[Ha, Ia - Ja], [Ha + Ja, Ia], [Ha, Ia + Ja], [Ha - Ja, Ia]], "#000");
Ga.add('<circle cx="' + m(Ha) + '" cy="' + m(Ia) + '" r="' + m(Ja * 0.58) + '" fill="#fff" stroke="none"/>');
if (Ka) Ga.texto(Ha, Ia, Ka, Math.min(Ja * 0.7, 1.9), { al: "C", meio: true, semCaixa: true });
Ga.texto(Ha, Ia - Ma, "1", La, { al: "C", meio: true }); Ga.texto(Ha + Ma, Ia, "2", La, { al: "C", meio: true });
Ga.texto(Ha, Ia + Ma, "3", La, { al: "C", meio: true }); Ga.texto(Ha - Ma, Ia, "4", La, { al: "C", meio: true });
return [Ha - Ma - La, Ia - Ma - La, Ha + Ma + La, Ia + Ma + La];
}
function Y(Ga, Ha, Ia, Ja, Ka) {
Ga.circ(Ha, Ia, Ja, "ARQ-FINA");
Ga.add('<path d="M' + m(Ha) + " " + m(Ia) + "L" + m(Ha + Ja) + " " + m(Ia) + "A" + m(Ja) + " " + m(Ja) + " 0 0 0 " + m(Ha) + " " + m(Ia - Ja) + "ZM" + m(Ha) + " " + m(Ia) + "L" + m(Ha - Ja) + " " + m(Ia) + "A" + m(Ja) + " " + m(Ja) + " 0 0 0 " + m(Ha) + " " + m(Ia + Ja) + 'Z" fill="#111" stroke="none"/>');
Ga.linha(Ha + Ja * 1.3, Ia, Ha + Ja * 1.3 + 14, Ia, "ARQ-FINA"); Ga.texto(Ha + Ja * 1.3 + 1, Ia - 0.7, Ka, 1.8, {});
Ga.linha(Ha, Ia + Ja, Ha, Ia + Ja + 6, "ARQ-FINA"); Ga.cheio([[Ha - 1.3, Ia + Ja + 4.4], [Ha + 1.3, Ia + Ja + 4.4], [Ha, Ia + Ja + 6.4]], "#000"); Ga.linha(Ha - 2.2, Ia + Ja + 6.6, Ha + 2.2, Ia + Ja + 6.6, "ARQ-FINA");
}
function Z(Ga, Ha, Ia) {
var Ja = b("EtiquetaAmb", "./etiquetaamb.js"), Ka = 1.7, La = 1.2, Ma = function (Na, Oa) { return c().largTexto(Na, Oa); };
return (j(Ia.faces).length ? Ia.faces : [Ia]).some(function (Na) {
var Oa = Ha.P(Na.x, Na.y), Pa = Math.max(0, (l(Na.len, 0) * Ha.k) / 2 - Ka * 0.5), Qa = [Ja.parede(Na, Ia.cod, Ka, Ma), Ja.parede(Na, Ia.cod, Ka, Ma, -1)], Ra, Sa, Ta;
function Ua(Va, Wa) {
var Xa = Oa[0] - Na.ny * Va, Ya = Oa[1] + Na.nx * Va, Za = Wa.caixa;
if (!Ga.livre([Xa + Za[0], Ya + Za[1], Xa + Za[2], Ya + Za[3]], 0.2)) return false;
Ga.cheio(Wa.tri.map(function (_a) { return [Xa + _a[0], Ya + _a[1]]; }), "#111"); Ga.texto(Xa + Wa.tx.x, Ya + Wa.tx.y, Ia.cod, Ka, { al: Wa.tx.anc === "end" ? "D" : "E" }); return true;
}
for (Ra = 0; Ra * La <= Pa; Ra++) for (Sa = 1; Sa >= (Ra ? -1 : 1); Sa -= 2) for (Ta = 0; Ta < 2; Ta++) if (Ua(Sa * Ra * La, Qa[Ta])) return true;
return false;
});
}
function _(Ga, Ha, Ia, Ja, Ka) {
Ka = Ka || {};
var La = N(Ga), Ma = [];
if (La.sem) { Ga.avisos.push("Folha " + (Ga.def && Ga.def.numero) + ": o motor de códigos de acabamento (js/bimcodacab.js) não carregou: sem etiquetas nem triângulos."); return; }
var Na = La.ambs.filter(function (Oa) { return Oa.pav === Ja; });
Na.forEach(function (Oa) { var Pa = U(Ha, Ia, Oa, La.r.porAmb[Oa.id]); if (Pa === null) Ma.push(Oa.nome + " (nome)"); else if (Pa === false) Ma.push(Oa.nome + " (só o nome)"); });
if (!Ka.semTriangulos) Na.forEach(function (Oa) { j((La.r.porAmb[Oa.id] || {}).triangulos).forEach(function (Pa) { if (!Z(Ha, Ia, Pa)) Ma.push(Oa.nome + " " + Pa.cod); }); });
if (Ma.length) Ga.avisos.push("Folha " + (Ga.def && Ga.def.numero) + ": sem lugar livre para a etiqueta completa ou o triângulo de: " + Ma.join(", ") + ".");
}
function $(Ga) { return p(Ga.area, 2) + (Ga.un === "m" ? " m" : " m²"); }
function aa(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = j(Ka).map(function (Na) { return [Na.codigo, r(Na.especificacao), $(Na)]; });
if (!Ma.length) Ma = [[{ t: "informe", cor: s }, { t: "o modelo não traz acabamento nos ambientes", cor: s }, ""]];
return e().tabela(Ga, Ha, Ia, Ja, La || "QUADRO DE REVESTIMENTOS", [{ t: "CÓDIGO", f: 1.15 }, { t: "ESPECIFICAÇÃO", f: 3.4, al: "E" }, { t: "ÁREA", f: 1.5, al: "D" }], Ma);
}
function ba(Ga, Ha, Ia, Ja, Ka, La, Ma) {
var Na = Ha.E.T, Oa = b("AcoPranchas", "./acopranchas.js"), Pa = Ga.A0 || Ga.A, Qa = Ja;
La.forEach(function (Ra) { Oa.quebrar(Ra, Na.nota, Ka).forEach(function (Sa) { if (Qa < Pa.y + Pa.h - 1) { Ha.texto(Ia, Qa + Na.nota * 0.8, Sa, Na.nota, { cor: Ma || null }); Qa += Na.nota * 1.45; } }); });
return Qa;
}
function ca(Ga, Ha, Ia, Ja) {
var Ka = T(Ga, Ja), La, Ma = Ga.depois;
Ga.def = Ga.def || {}; Ga.D = Ha;
if (Ja.rotulosDepois) { var Na = {}; Object.keys(Ma).forEach(function (Oa) { Na[Oa] = Ma[Oa]; }); Na.ambientes = []; Ga.depois = Na; }
try { La = d().planta(Ga, { modo: Ja.modo || "layout", pav: Ia.pav, titulo: Ia.titulo, cotas: Ja.cotas !== false, cotasInt: false, completo: false, esquadrias: !!Ja.esquadrias, loucas: !!Ja.loucas, semEtiquetasVaos: !!Ja.semEtiquetasVaos }); }
catch (Oa) { Ga.depois = Ma; Ka.restaurar(); throw Oa; }
Ga.depois = Ma;
return { res: La, prep: Ka };
}
function da(Ga, Ha, Ia, Ja) {
var Ka = c().rotulosAmbientes(Ha, Ia, j(Ga.depois.ambientes).filter(function (La) { return La.pav === Ja; }), { completo: false });
if (Ka.length) Ga.avisos.push("Folha " + (Ga.def && Ga.def.numero) + ": sem lugar livre para o nome de: " + Ka.join(", ") + ".");
}
function ea(Ga, Ha, Ia) {
var Ja = ca(Ga, Ha, Ia, { modo: "layout", esquadrias: true, loucas: true }), Ka = Ja.res, La = Ja.prep;
try {
_(Ga, Ha, Ka.M, Ia.pav);
var Ma = O(Ga, Ia.pav), Na = aa(Ha, La.xQ, La.yQ, La.wQ, Ma), Oa = La.yQ + Na.h + 4;
ba(Ga, Ha, La.xQ, Oa, La.wQ - 2, ["Área das faces de parede = comprimento x pé-direito, menos os vãos de porta e janela (conferir no local). Rodapé em metros."]);
} finally { La.restaurar(); }
return { escala: Ka.escala };
}
var fa = /drywall|dry wall|gesso acartonado|acartonad/i, ga = /maci[cç]o/i;
function ha(Ga) {
var Ha = k(Ga.tipoRotulo) + " " + k(Ga.nucleo) + " " + k(Ga.marca);
if (Ga.status === "demolido") return "demolir";
if (Ga.status === "existente") return "manter";
if (Ga.seco || fa.test(Ha)) return "drywall";
if (ga.test(Ha)) return "macico";
return "construir";
}
var ia = { manter: "A SEREM MANTIDAS", construir: "A SEREM CONSTRUÍDAS", macico: "TIJOLO MAÇIÇO A CONSTRUIR", drywall: "DRYWALL A CONSTRUIR", demolir: "A SEREM DEMOLIDAS" };
var ja = ["manter", "construir", "macico", "drywall", "demolir"];
function ka(Ga, Ha, Ia, Ja, Ka) {
var La = f(), Ma = Ja - Ha, Na = Ka - Ia, Oa = [0, 1], Pa = [], Qa, Ra = j(Ga).length;
for (Qa = 0; Qa < Ra; Qa++) {
var Sa = Ga[Qa], Ta = Ga[(Qa + 1) % Ra], Ua = Ta[0] - Sa[0], Va = Ta[1] - Sa[1], Wa = Ma * Va - Na * Ua; if (Math.abs(Wa) < 1e-12) continue;
var Xa = ((Sa[0] - Ha) * Va - (Sa[1] - Ia) * Ua) / Wa, Ya = ((Sa[0] - Ha) * Na - (Sa[1] - Ia) * Ma) / Wa;
if (Xa > 0 && Xa < 1 && Ya >= 0 && Ya <= 1) Oa.push(Xa);
}
Oa.sort(function (_a, $a) { return _a - $a; });
for (Qa = 0; Qa + 1 < Oa.length; Qa++) {
if (Oa[Qa + 1] - Oa[Qa] < 1e-9) continue;
var Za = (Oa[Qa] + Oa[Qa + 1]) / 2; if (La.pontoEmPol([Ha + Ma * Za, Ia + Na * Za], Ga)) Pa.push([Ha + Ma * Oa[Qa], Ia + Na * Oa[Qa], Ha + Ma * Oa[Qa + 1], Ia + Na * Oa[Qa + 1]]);
}
return Pa;
}
function la(Ga, Ha, Ia, Ja, Ka) {
if (Ja === "construir" || Ja === "demolir") return;
var La = f(), Ma = La.bbox(Ia), Na = Ja === "manter" ? "#5a5a5a" : "#4a0000", Oa = "", Pa = Ja === "manter" ? 0.9 : (Ja === "macico" ? 2.2 : 1.4), Qa, Ra;
function Sa(Va, Wa, Xa) {
if (!La.pontoEmPol([Va, Wa], Ia)) return false;
var Ya; for (Ya = 0; Ya < Ia.length; Ya++) if (La.distPontoSeg([Va, Wa], Ia[Ya], Ia[(Ya + 1) % Ia.length]) < Xa - 1e-9) return false;
return true;
}
if (Ja === "drywall") { for (Ra = Ma[1]; Ra <= Ma[3]; Ra += 1.1) for (Qa = Ma[0] + ((Math.round(Ra / 1.1) % 2) ? 0.55 : 0); Qa <= Ma[2]; Qa += 1.1) if (Sa(Qa, Ra, 0.14)) Oa += '<circle cx="' + m(Qa) + '" cy="' + m(Ra) + '" r="0.14" fill="' + Na + '"/>'; }
else { var Ta = (Ma[2] - Ma[0]) + (Ma[3] - Ma[1]), Ua; for (Ua = Ma[0] - (Ma[3] - Ma[1]); Ua <= Ma[2]; Ua += Pa) ka(Ia, Ua, Ma[3], Ua + (Ma[3] - Ma[1]), Ma[1]).forEach(function (Va) { Oa += '<line x1="' + m(Va[0]) + '" y1="' + m(Va[1]) + '" x2="' + m(Va[2]) + '" y2="' + m(Va[3]) + '" stroke="' + Na + '" stroke-width="0.09"/>'; }); void Ta; }
if (Oa) Ga.add('<g data-cam="ARQ-HACHURA">' + Oa + "</g>");
}
function ma(Ga, Ha, Ia, Ja) {
var Ka = c().conv(), La = 14, Ma = 5, Na = Ja === "manter" ? Ka.existente.fill : (Ja === "demolir" ? Ka.demolido.fill : Ka.novo.fill), Oa = [[Ha, Ia], [Ha + La, Ia], [Ha + La, Ia + Ma], [Ha, Ia + Ma]];
Ga.fundo(Ha, Ia, La, Ma, Na); la(Ga, { _cpClip: 1000 + ja.indexOf(Ja) }, Oa, Ja);
Ga.add('<rect x="' + m(Ha) + '" y="' + m(Ia) + '" width="' + m(La) + '" height="' + m(Ma) + '" fill="none"' + Ga.estilo(Ja === "demolir" ? "ARQ-PAREDE-DEMOLIDO" : "ARQ-PAREDE") + "/>");
}
function na(Ga, Ha, Ia) {
var Ja = ca(Ga, Ha, Ia, { modo: "demolir", cotas: true }), Ka = Ja.res, La = Ja.prep, Ma = Ka.M, Na = {};
try {
j(Ga.dados.paredes).forEach(function (Ua) {
if (Ua.muro || Ua.pav !== Ia.pav) return;
var Va = ha(Ua); Na[Va] = (Na[Va] || 0) + 1;
la(Ha, Ga, j(Ua.pts).map(function (Wa) { return Ma.Pp(Wa); }), Va);
});
var Oa = Ha.E.T, Pa = La.xQ, Qa = La.yQ, Ra = La.wQ, Sa = 7;
Ha.texto(Pa, Qa + 3.2, "LEGENDA ALVENARIAS", 3.4, { negrito: true }); Ha.linha(Pa, Qa + 5, Pa + c().largTexto("LEGENDA ALVENARIAS", 3.4), Qa + 5, "MET-TITULO"); Qa += 9;
ja.forEach(function (Ua) { if (!Na[Ua]) return; ma(Ha, Pa, Qa, Ua); Ha.texto(Pa + 18, Qa + 2.5, ia[Ua], Oa.tabela, { meio: true }); Qa += Sa; });
if (!Object.keys(Na).length) Ha.texto(Pa, Qa + 2, "sem alvenaria no pavimento", Oa.tabela, { cor: s });
Qa += 4;
var Ta = N(Ga); void Ta;
ba(Ga, Ha, Pa, Qa, Ra - 2, ["Cores: construir em vermelho, demolir em amarelo tracejado, existente em cinza. Cotas também das paredes a demolir.", "Tipo da parede (tijolo maciço, drywall): o do tipo gravado na parede do modelo; sem ele, a parede nova sai como \"a ser construída\"."]);
} finally { La.restaurar(); }
return { escala: Ka.escala };
}
var oa = /(^|[^a-zà-ÿ])(jardim|gramado|grama|permeavel|permeável|drenante|vegetacao|vegetação|terra)($|[^a-zà-ÿ])/i;
function pa(Ga) { return oa.test(k(Ga && Ga.piso)); }
var qa = "paginação não aplicada no modelo", ra = "paginação desatualizada: repagine no modelo", sa = "paginação sem contorno válido no modelo";
function ta(Ga, Ha) {
var Ia = i(), Ja = Ga.estadoDepois; if (!Ia || !Ja) return { pend: qa };
var Ka = j(Ja.ambientes).filter(function (Ma) { return String(Ma.id) === String(Ha.id); })[0]; if (!Ka) return { pend: qa };
var La = null; try { La = Ia.pisoAplicado(Ja, Ka, {}); } catch (Ma) { La = null; }
if (!La) return { pend: qa };
if (La.estado === "ok" && La.res) return { res: La.res, numeros: La.numeros, rotulo: La.rotulo, partida: La.partida };
return { pend: La.estado === "desatualizada" ? ra : sa };
}
function ua(Ga, Ha) {
var Ia = [], Ja, Ka = 0;
for (Ja = 0; Ja < Ga.length; Ja++) { var La = Ga[Ja], Ma = Ga[(Ja + 1) % Ga.length]; Ka += La[0] * Ma[1] - Ma[0] * La[1]; }
var Na = Ka >= 0 ? 1 : -1;
for (Ja = 0; Ja < Ga.length; Ja++) {
var Oa = Ga[Ja], Pa = Ga[(Ja + 1) % Ga.length], Qa = Pa[0] - Oa[0], Ra = Pa[1] - Oa[1], Sa = q(Qa, Ra); if (!(Sa > 1e-6)) continue;
var Ta = Qa / Sa, Ua = Ra / Sa, Va = -Ua * Na * 1.6, Wa = Ta * Na * 1.6, Xa = [];
j(Ha).forEach(function (Za) {
var _a = (Za[0] - Oa[0]) * Ta + (Za[1] - Oa[1]) * Ua, $a = (Za[2] - Oa[0]) * Ta + (Za[3] - Oa[1]) * Ua, ab = Math.abs((Za[0] - Oa[0]) * Ua - (Za[1] - Oa[1]) * Ta), bb = Math.abs((Za[2] - Oa[0]) * Ua - (Za[3] - Oa[1]) * Ta);
if (ab > 3 || bb > 3) return;
var cb = Math.max(0, Math.min(_a, $a)), db = Math.min(Sa, Math.max(_a, $a)); if (db - cb > 0.2) Xa.push([cb, db]);
});
Xa.sort(function (Za, _a) { return Za[0] - _a[0]; });
var Ya = 0;
Xa.concat([[Sa, Sa]]).forEach(function (Za) { if (Za[0] - Ya > 0.2) Ia.push([Oa[0] + Va + Ta * Ya, Oa[1] + Wa + Ua * Ya, Oa[0] + Va + Ta * Za[0], Oa[1] + Wa + Ua * Za[0]]); Ya = Math.max(Ya, Za[1]); });
}
return Ia;
}
function va(Ga, Ha, Ia) {
var Ja = T(Ga, { extra: 0 }), Ka = c(), La = Ga.A, Ma = Ka.mapa(Ga.plano.caixa, La.x + 4 + Ka.K.margemCotas, La.y + Ka.K.topoPlanta + Ka.K.margemCotas, Ga.plano.k), Na = d(), Oa = N(Ga), Pa = Ha.E.T, Qa = Ga.plano.escala, Ra = Ga.avisos;
var Sa = { escala: "1:" + Qa }, Ta = [], Ua = 0, Va = [], Wa = [];
try {
Ka.titulo(Ha, La.x + 4, La.y + 2, Ia.titulo, "ESC 1:" + Qa, 1);
var Xa = { paredes: j(Ga.dados.paredes).filter(function (hb) { return hb.pav === Ia.pav && !hb.muro && hb.status !== "demolido"; }), vaos: j(Ga.dados.vaos).filter(function (hb) { return hb.pav === Ia.pav && hb.status !== "demolido"; }) };
var Ya = {}, Za = {}; Xa.paredes.forEach(function (hb) { Za[hb.id] = hb; });
var _a = Oa.ambs ? Oa.ambs.filter(function (hb) { return hb.pav === Ia.pav; }) : j(Ga.depois.ambientes).filter(function (hb) { return hb.pav === Ia.pav; });
var $a = Xa.vaos.filter(function (hb) { return hb.tipo === "porta"; }).map(function (hb) { var ib = Za[hb.parede], jb = l(ib ? ib.rotY : hb.rotY, 0), kb = l(hb.largura, 0.8) / 2, lb = Math.cos(jb), mb = -Math.sin(jb); var nb = Ma.P(hb.x - lb * kb, hb.z - mb * kb), ob = Ma.P(hb.x + lb * kb, hb.z + mb * kb); return [nb[0], nb[1], ob[0], ob[1], hb]; });
_a.forEach(function (hb) {
if (!k(hb.piso).replace(/\s/g, "")) return;
var ib = ta(Ga, hb), jb = !!ib.pend;
if (jb && pa(hb)) return;
if (jb) Wa.push({ nome: hb.nome, msg: ib.pend });
j(jb ? [] : ib.res.pecas).forEach(function (pb) {
if (!pb.poli || pb.poli.length < 3) return;
var qb = pb.poli.map(function (rb) { return Ma.Pp(rb); });
if (pb.inteira) { Ha.add('<polygon points="' + Ka.pts(qb) + '" fill="' + t.cinzasPiso[(Ua * 7 + (Ua >> 2) * 5) % 3] + '"' + Ka.atr(Ha, "ARQ-PISO", 1) + "/>"); Ua++; }
else Ha.add('<polygon points="' + Ka.pts(qb) + '" fill="none"' + Ka.atr(Ha, "ARQ-PISO", 1) + "/>");
});
var kb = Oa.r.porAmb[hb.id] || {}, lb = k(hb.rodape).replace(/\s/g, "");
if (lb) ua(j(hb.pts).map(function (pb) { return Ma.Pp(pb); }), $a).forEach(function (pb) { Ha.add('<line x1="' + m(pb[0]) + '" y1="' + m(pb[1]) + '" x2="' + m(pb[2]) + '" y2="' + m(pb[3]) + '" stroke="' + t.rodape + '" stroke-width="0.7" data-cam="ARQ-RODAPE"/>'); });
if (!jb && ib.partida && isFinite(ib.partida[0])) {
var mb = Ma.P(ib.partida[0], ib.partida[1]), nb = 7, ob = 1.4;
Ha.add('<path d="M' + m(mb[0]) + " " + m(mb[1]) + "L" + m(mb[0] + nb) + " " + m(mb[1]) + "M" + m(mb[0] + nb - ob) + " " + m(mb[1] - ob * 0.6) + "L" + m(mb[0] + nb) + " " + m(mb[1]) + "L" + m(mb[0] + nb - ob) + " " + m(mb[1] + ob * 0.6) +
"M" + m(mb[0]) + " " + m(mb[1]) + "L" + m(mb[0]) + " " + m(mb[1] + nb) + "M" + m(mb[0] - ob * 0.6) + " " + m(mb[1] + nb - ob) + "L" + m(mb[0]) + " " + m(mb[1] + nb) + "L" + m(mb[0] + ob * 0.6) + " " + m(mb[1] + nb - ob) + '" fill="none" stroke="#111" stroke-width="0.25"/><circle cx="' + m(mb[0]) + '" cy="' + m(mb[1]) + '" r="0.7" fill="#111"/>');
}
Ta.push({ a: hb, cod: kb, pg: ib });
});
Ka.paredesPlanta(Ha, Ma, Xa.paredes, "fantasma", Xa.vaos); Ka.vaosPlanta(Ha, Ma, Xa.vaos, Za, "fantasma"); d().escadas(Ga, Ha, Ma, Ia.pav, { cam: "ARQ-CONTEXTO" }); d().vazios(Ga, Ha, Ma, Ia.pav, "ARQ-CONTEXTO");
xa(Ga, Ha, Ma, Ia.pav, Xa, _a, $a);
Ta.forEach(function (hb) {
var ib = hb.a, jb = ib.bbox, kb = Ma.P(jb[0], jb[1]), lb = Ma.P(jb[2], jb[3]), mb = [[{ t: r(ib.nome), h: 2.6 }, { t: hb.cod.piso || "" }], [{ t: r(ib.nome), h: 2.4 }]];
if (hb.pg.pend) mb = [[{ t: r(ib.nome), h: 2.6 }, { t: hb.cod.piso || "" }, { t: hb.pg.pend, cor: s, h: 1.8 }], [{ t: r(ib.nome), h: 2.4 }, { t: "paginação pendente", cor: s, h: 1.8 }], [{ t: r(ib.nome), h: 2.4 }]];
var nb = Ka.rotuloBloco(Ha, Ma.P(ib.cx, ib.cz), null, [kb[0] + 0.5, kb[1] + 0.5, lb[0] - 0.5, lb[1] - 0.5], { jogos: mb, fundo: true });
if (!nb) Va.push(ib.nome);
});
var ab = Ma.oy + Ma.alt + Ka.K.margemCotas + 4;
Ka.escalaGrafica(Ha, La.x + 6, ab + 4, Ga.plano.k, Ga.plano.k * 5 >= 12 ? 5 : 10); Ka.norte(Ha, La.x + Math.max(82, 18 + Ga.plano.k * (Ga.plano.k * 5 >= 12 ? 5 : 10)), ab + 2, Ga.dados.terreno.norte, 7);
if (!Ta.length) Ha.texto(La.x + 10, La.y + 30, "SEM AMBIENTE PAGINÁVEL NO MODELO.", 3.2, { cor: s });
var bb = Ja.xQ, cb = Ja.yQ, db = Ja.wQ, eb = O(Ga, Ia.pav), fb = eb.filter(function (hb) { return hb.classe === "PS"; }), gb = eb.filter(function (hb) { return hb.classe === "RP"; });
Ha.texto(bb, cb + 3.2, "LEGENDA PISO", 3.4, { negrito: true }); Ha.linha(bb, cb + 5, bb + c().largTexto("LEGENDA PISO", 3.4), cb + 5, "MET-TITULO"); cb += 8;
fb.forEach(function (hb, ib) {
Ha.fundo(bb, cb, 8, 4.4, t.cinzasPiso[ib % 3]); Ha.ret(bb, cb, 8, 4.4, "ARQ-FINA");
cb += wa(Ha, bb + 10, cb + 2.2, db - 12, hb.codigo + " - " + r(hb.especificacao) + "  -  " + p(hb.area, 2) + " m²", Pa.tabela);
});
if (!fb.length) { Ha.texto(bb, cb + 2, "informe o piso nos ambientes", Pa.tabela, { cor: s }); cb += 6; }
cb += 2; Ha.texto(bb, cb + 3.2, "LEGENDA RODAPÉ", 3.4, { negrito: true }); Ha.linha(bb, cb + 5, bb + c().largTexto("LEGENDA RODAPÉ", 3.4), cb + 5, "MET-TITULO"); cb += 8;
gb.forEach(function (hb) { Ha.add('<line x1="' + m(bb) + '" y1="' + m(cb + 2.2) + '" x2="' + m(bb + 8) + '" y2="' + m(cb + 2.2) + '" stroke="' + t.rodape + '" stroke-width="0.7"/>'); cb += wa(Ha, bb + 10, cb + 2.2, db - 12, hb.codigo + " - " + r(hb.especificacao).replace(/^RODAP[ÉE] /, "RODAPÉ ").replace(/^(?!RODAPÉ)/, "RODAPÉ ") + "  -  " + p(hb.area, 2) + " m", Pa.tabela); });
if (!gb.length) { Ha.texto(bb, cb + 2, "informe o rodapé nos ambientes", Pa.tabela, { cor: s }); cb += 6; }
Ha.add('<line x1="' + m(bb) + '" y1="' + m(cb + 2.2) + '" x2="' + m(bb + 8) + '" y2="' + m(cb + 2.2) + '" stroke="' + t.soleira + '" stroke-width="0.9"/>'); cb += wa(Ha, bb + 10, cb + 2.2, db - 12, "PERFIL / SOLEIRA (troca de piso na porta)", Pa.tabela) + 1.6;
cb = ba(Ga, Ha, bb, cb, db - 2, ["OBS.: ADICIONAR PERCENTUAL DE PERDA NA SOMA DA COMPRA DE MATERIAL.", "Peça inteira em cinza; recorte sem cor, só o contorno. As duas setas e o ponto marcam o início da paginação."]);
if (Wa.length) {
Ra.push("Folha " + (Ga.def && Ga.def.numero) + ": paginação do piso pendente em: " + Wa.map(function (hb) { return hb.nome + " (" + hb.msg + ")"; }).join("; ") + ". Aplique a paginação do piso no modelo; nada foi desenhado por padrão.");
}
if (Va.length) Ra.push("Folha " + (Ga.def && Ga.def.numero) + ": sem paginação ou sem lugar para o rótulo de: " + Va.join(", ") + ".");
} finally { Ja.restaurar(); }
void Na; return Sa;
}
function wa(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = b("AcoPranchas", "./acopranchas.js"), Na = Ma.quebrar(Ka, La, Ja), Oa;
for (Oa = 0; Oa < Na.length; Oa++) Ga.texto(Ha, Ia + Oa * La * 1.35, Na[Oa], La, { meio: true });
return Math.max(6.4, Na.length * La * 1.35 + 2.4);
}
function xa(Ga, Ha, Ia, Ja, Ka, La, Ma) {
var Na = f();
Ma.forEach(function (Oa) {
var Pa = Oa[4], Qa = Ka.paredes.filter(function (Va) { return Va.id === Pa.parede; })[0]; if (!Qa) return;
var Ra = l(Qa.rotY, Pa.rotY), Sa = Math.sin(Ra), Ta = Math.cos(Ra), Ua = {};
[[Sa, Ta], [-Sa, -Ta]].forEach(function (Va, Wa) { var Xa = [Pa.x + Va[0] * (l(Qa.espessura, 0.15) / 2 + 0.25), Pa.z + Va[1] * (l(Qa.espessura, 0.15) / 2 + 0.25)]; La.forEach(function (Ya) { if (Na.pontoEmPol(Xa, Ya.pts)) Ua[Wa] = h() ? h().chaveDe(Ya.piso) : k(Ya.piso); }); });
if (Ua[0] != null && Ua[1] != null && Ua[0] !== Ua[1]) Ha.add('<line x1="' + m(Oa[0]) + '" y1="' + m(Oa[1]) + '" x2="' + m(Oa[2]) + '" y2="' + m(Oa[3]) + '" stroke="' + t.soleira + '" stroke-width="1.0" data-cam="ARQ-SOLEIRA"/>');
});
}
function ya(Ga, Ha) {
var Ia = (Ga && Ga.numMap) || {}, Ja = k(Ha.id);
return Ia["id:vistas-int-" + Ja] || Ia["id:vistas-int-" + Ja + "-1"] || "";
}
function za(Ga, Ha, Ia, Ja, Ka) {
var La = j(Ga.depois.ambientes).filter(function (_a) { return _a.pav === Ja && _a.status !== "demolido" && ya(Ka, _a); }), Ma = [], Na, Oa, Pa = [3.2, 2.6, 2.0, 1.6];
for (Na = 0; Na < La.length; Na++) {
var Qa = La[Na], Ra = Qa.bbox, Sa = Ia.P(Ra[0], Ra[1]), Ta = Ia.P(Ra[2], Ra[3]), Ua = [Sa[0] + 0.6, Sa[1] + 0.6, Ta[0] - 0.6, Ta[1] - 0.6], Va = null, Wa = 0;
for (Oa = 0; Oa < Pa.length && !Va; Oa++) {
var Xa = Pa[Oa], Ya = Math.max(1.5, Xa * 0.62), Za = 2 * (Xa + Ya * 0.62 + 0.5 + Ya) + 0.4;
Va = (Ua[2] - Ua[0] >= Za && Ua[3] - Ua[1] >= Za) ? Ha.procura(Ia.P(Qa.cx, Qa.cz), Za, Za, Ua, { passo: 1.0, folga: 0.3 }) : null; Wa = Xa;
}
if (!Va) { Ma.push(Qa.nome); continue; }
X(Ha, Va[0], Va[1], Wa);
}
if (Ma.length) Ga.avisos.push("Folha " + (Ga.def && Ga.def.numero) + ": sem lugar livre para o indicador de vista de: " + Ma.join(", ") + ".");
}
function Aa(Ga, Ha, Ia, Ja, Ka) {
return R(function () {
var La = Ga.A, Ma = Ga.plano, Na, Oa = Ma.caixa, Pa = b("ArqPranchas", "./arqpranchas.js");
try { if (Pa && Pa._int && Ga.dados) Oa = Pa._int.caixaPlano(Ga.dados, true) || Ma.caixa; } catch (Ra) { Oa = Ma.caixa; }
var Qa = S(Oa, { x: La.x, y: La.y, w: La.w, h: La.h }, 0);
Ga.plano = { k: 1000 / Qa, escala: Qa, caixa: Oa, semMuros: true, semRotulosAmbiente: true };
Na = Ja.desenharDef({ id: Ia.id, tipo: "layout", pav: Ia.pav, titulo: Ia.titulo, numero: Ia.numero }) || {};
try { if (Na.M) { _(Ga, Ha, Na.M, Ia.pav, { semTriangulos: true }); za(Ga, Ha, Na.M, Ia.pav, Ja); } if (typeof Ka === "function") Ka(Na); }
finally { Ga.plano = Ma; }
return Na;
}, Q);
}
function Ba(Ga, Ha, Ia, Ja) {
return R(function () {
if (Ia.tipo === "cp-construtiva") return ea(Ga, Ha, Ia);
if (Ia.tipo === "cp-cd") return na(Ga, Ha, Ia);
if (Ia.tipo === "cp-piso") return va(Ga, Ha, Ia);
var Ka = a.ArqCadPlantasInst || (typeof require === "function" ? (function () { try { return require("./arqcadplantasinst.js"); } catch (La) { return null; } })() : null);
if (Ka && Ka.desenhar) return Ka.desenhar(Ga, Ha, Ia, { F: Ja, preparar: T, plantaBase: ca, notaAbaixo: ba, COR: t, quadroPav: O, codigos: N, marcarAmbientes: _, quadroRevestimentos: aa, rotulosDepois: da });
Ga.avisos.push("Folha " + Ia.numero + " (" + Ia.titulo + "): o motor das instalações (js/arqcadplantasinst.js) não carregou.");
return { escala: "SEM ESCALA" };
});
}
var Ca = [
"Todas as medidas devem ser conferidas no local da obra antes da execução; a conferência é de quem fornece e de quem executa.",
"Havendo divergência entre cotas e desenho, prevalecem as cotas; entre desenhos de escalas diferentes, vale o desenho de MAIOR escala (maior detalhe, ex.: 1:20 sobre 1:100). Não se mede o desenho no papel.",
"Cotas em centímetros; níveis em metros; áreas em metros quadrados, salvo indicação em contrário.",
"As quantidades dos quadros são líquidas: somar o percentual de perda na compra dos materiais.",
"Em caso de dúvida, consultar o autor do projeto antes de executar."
];
function Da(Ga, Ha, Ia, Ja) {
var Ka = c(), La = 2.4, Ma = 46, Na = 18, Oa = 17, Pa = Ha + Ja / 2, Qa, Ra = Ma + 5 * Na + 22;
Ga.ret(Ha, Ia, Ja, Ra, "ARQ-QUADRO"); Ga.linha(Ha, Ia + Ma, Ha + Ja, Ia + Ma, "ARQ-QUADRO-DIV"); Ga.linha(Pa, Ia + Ma, Pa, Ia + Ra, "ARQ-QUADRO-DIV");
var Sa = b("EtiquetaAmb", "./etiquetaamb.js").variantes({ nome: "NOME DO AMBIENTE", area: "12.00", h: "280", piso: "PS1", teto: "FG1", nivel: "0,00" }, { hN: 3.2, hT: 2.6, larg: function (ab, bb) { return Ka.largTexto(ab, bb); } })[0], Ta = Ia + 12, Ua = {};
V(Ga, Sa, Pa, Ta);
Sa.pecas.forEach(function (ab) { if (ab.t === "texto") Ua[ab.tx] = ab; });
function Va(ab, bb, cb, db) {
var eb = Ta + bb.y - bb.h * 0.36, fb = Pa + (ab < 0 ? -Sa.w / 2 - 1 : Sa.w / 2 + 1), gb = fb + ab * 12;
Ga.linha(fb, eb, gb, db, "ARQ-FINA"); Ga.texto(gb + ab * 1.2, db, cb, La, { al: ab < 0 ? "D" : "E", meio: true });
}
Va(-1, Ua["12,00 m\u00b2"], "ÁREA", Ta + 5); Va(1, Ua["PD 2,80"], "PÉ-DIREITO", Ta + 5);
Va(-1, Ua.PS1, "MATERIAL DO PISO", Ta + 13); Va(1, Ua["0,00"], "NÍVEL ACABADO", Ta + 13);
Ga.linha(Pa + Ua.FG1.x + 2, Ta + Ua.FG1.y + 1, Pa + Ua.FG1.x + 2, Ta + Sa.h + 4, "ARQ-FINA"); Ga.texto(Pa + Ua.FG1.x + 2, Ta + Sa.h + 6, "MATERIAL DO TETO", La, { al: "C", meio: true });
var Wa = Ha + 14, Xa = Ia + Ma + 13, Ya = Ha + 17, Za = function (ab, bb, cb, db, eb) { var fb = [cb, db, eb].filter(function (hb) { return hb; }), gb; for (gb = 0; gb < fb.length; gb++) Ga.texto(ab, bb + (gb - (fb.length - 1) / 2) * 3.6, fb[gb], La, { meio: true }); };
Ga.linha(Wa - 12, Xa, Wa + 12, Xa, "ARQ-FINA"); Ga.circ(Wa, Xa, 4.4, "ARQ-FINA"); Ga.poli([[Wa - 3.9, Xa - 2.2], [Wa, Xa - 8.6], [Wa + 3.9, Xa - 2.2]], "ARQ-FINA", false);
Ga.texto(Wa, Xa - 1.1, "A", 1.9, { al: "C", meio: true, semCaixa: true }); Ga.texto(Wa, Xa + 2.4, "000", 1.6, { al: "C", meio: true, semCaixa: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "CORTE");
Xa += Na;
Ga.poli([[Wa - 6.5, Xa + 3.5], [Wa, Xa - 4.5], [Wa + 6.5, Xa + 3.5]], "ARQ-FINA", true); Ga.poli([[Wa - 4.4, Xa + 2.3], [Wa, Xa - 2.6], [Wa + 4.4, Xa + 2.3]], "ARQ-FINA", true);
Ga.texto(Wa, Xa - 6.4, "X", 1.9, { al: "C", meio: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "ELEVAÇÃO EM", "DETALHES");
Xa += Na;
Ga.circ(Wa, Xa + 1.5, 4.4, "ARQ-FINA"); Ga.cheio([[Wa - 2.4, Xa - 2.1], [Wa, Xa - 5.4], [Wa + 2.4, Xa - 2.1]], "#000"); Ga.texto(Wa, Xa - 7.2, "B", 1.9, { al: "C", meio: true });
Ga.texto(Wa, Xa + 1.7, "000", 1.6, { al: "C", meio: true, semCaixa: true }); Za(Ya + 17, Xa, "INDICAÇÃO DE", "ELEVAÇÃO");
Xa += Na;
W(Ga, Wa - 9, Xa, 1.8, "0,00"); Za(Ya + 17, Xa, "NÍVEL ACABADO", "EM PLANTA");
Xa += Na;
Y(Ga, Wa - 9, Xa - 1.5, 1.8, "0,00"); Za(Ya + 17, Xa, "NÍVEL ACABADO EM", "CORTE / VISTA");
var _a = Pa + 14, $a = Pa + 28; Xa = Ia + Ma + 11;
Ga.cheio([[_a, Xa - 4.4], [_a + 4.4, Xa], [_a, Xa + 4.4], [_a - 4.4, Xa]], "#fff"); Ga.poli([[_a, Xa - 4.4], [_a + 4.4, Xa], [_a, Xa + 4.4], [_a - 4.4, Xa]], "ARQ-FINA", true);
Ga.texto(_a, Xa, "Z", 2.0, { al: "C", meio: true, semCaixa: true }); Ga.linha(_a, Xa + 4.4, _a, Xa + 8.6, "ARQ-FINA"); Za($a, Xa + 1.5, "MATERIAL DE PAREDE");
Xa += Oa + 1;
Ga.cheio([[_a - 4.2, Xa - 1.6], [_a - 2.0, Xa - 1.6], [_a - 3.1, Xa + 0.3]], "#111"); Ga.texto(_a - 1.6, Xa + 0.8, "PT1", 2.2, {}); Ga.linha(_a - 6, Xa - 1.9, _a + 4, Xa - 1.9, "ARQ-FINA"); Za($a, Xa, "REVESTIMENTO DE PAREDE");
Xa += Oa - 1;
Ga.linha(_a, Xa + 3, _a, Xa - 4, "ARQ-FINA"); Ga.cheio([[_a - 1.1, Xa - 2.4], [_a + 1.1, Xa - 2.4], [_a, Xa - 4.6]], "#000"); Ga.linha(_a, Xa + 3, _a + 8, Xa + 3, "ARQ-FINA"); Ga.cheio([[_a + 6.4, Xa + 1.9], [_a + 6.4, Xa + 4.1], [_a + 8.6, Xa + 3]], "#000"); Ga.add('<circle cx="' + m(_a) + '" cy="' + m(Xa + 3) + '" r="0.8" fill="#111"/>'); Za($a, Xa, "INÍCIO DA", "PAGINAÇÃO");
Xa += Oa - 3;
Ga.texto(_a - 2, Xa, "CD", 3, { negrito: true, meio: true }); Za($a, Xa, "CÓDIGO DE ESPECIFICAÇÃO", "EQUIPAMENTO / MOBILIÁRIO"); Xa += Oa - 3;
Ga.texto(_a - 2, Xa, "PX", 3, { negrito: true, meio: true }); Za($a, Xa, "TIPOLOGIA DA PORTA"); Xa += Oa - 5;
Ga.texto(_a - 2, Xa, "JX", 3, { negrito: true, meio: true }); Za($a, Xa, "TIPOLOGIA DA JANELA"); Xa += Oa - 2;
X(Ga, _a + 1, Xa + 1.5, 2.6); Za($a, Xa + 1.5, "INDICAÇÃO DE VISTAS", "(1, 2, 3, 4)");
void Qa; return Ra;
}
function Ea(Ga, Ha, Ia, Ja) {
var Ka = c(), La = Ha.E.T, Ma = Ga.A, Na = Ma.x + 8, Oa = Ma.y + 12, Pa = Ma.x + Ma.w - 6, Qa = Ma.y + Ma.h - 2, Ra = b("AcoPranchas", "./acopranchas.js");
function Sa(bb, cb, db) { Ha.texto(bb, cb, db, 5, { negrito: true }); Ha.linha(bb, cb + 1.8, bb + Ka.largTexto(db, 5) + 1, cb + 1.8, "MET-TITULO"); }
var Ta = j(Ia).filter(function (bb) { return bb.tipo !== "checklist"; });
Sa(Na, Oa, "ÍNDICE"); Oa += 8;
var Ua = 5.2, Va = Math.max(8, Math.floor((Qa - Oa) / Ua) - 1), Wa = Math.max(1, Math.ceil(Ta.length / Va)), Xa = Wa > 1 ? 74 : 100, Ya = [], Za;
for (Za = 0; Za < Wa; Za++) Ya.push(Ta.slice(Za * Va, (Za + 1) * Va));
Ya.forEach(function (bb, cb) {
var db = Na + cb * (Xa + 3), eb = Oa, fb = 17;
Ha.ret(db, eb, fb, Ua, "MET-TABELA"); Ha.ret(db + fb, eb, Xa - fb, Ua, "MET-TABELA");
Ha.texto(db + fb / 2, eb + Ua / 2, "PRANCHA", La.tabelaCab * 0.8, { al: "C", meio: true }); Ha.texto(db + fb + (Xa - fb) / 2, eb + Ua / 2, "TÍTULO", La.tabelaCab * 0.8, { al: "C", meio: true }); eb += Ua;
bb.forEach(function (gb) {
Ha.ret(db, eb, fb, Ua, "MET-TABELA"); Ha.ret(db + fb, eb, Xa - fb, Ua, "MET-TABELA");
Ha.texto(db + fb / 2, eb + Ua / 2, k(gb.numero), La.tabela, { al: "C", meio: true });
var hb = r(gb.titulo), ib = La.tabela, jb = Xa - fb - 2; while (Ka.largTexto(hb, ib) > jb && ib > 1.5) ib -= 0.1;
Ha.texto(db + fb + 1, eb + Ua / 2, hb, ib, { meio: true }); eb += Ua;
});
});
var _a = Na + Wa * (Xa + 3) + 12, $a = Pa - _a, ab = Ma.y + 12;
Sa(_a, ab, "OBSERVAÇÕES"); ab += 9;
Ca.forEach(function (bb, cb) {
Ra.quebrar((cb + 1) + ". " + r(bb), La.nota, $a).forEach(function (db) { Ha.texto(_a, ab + La.nota * 0.8, db, La.nota); ab += La.nota * 1.5; }); ab += 2;
});
ab += 8; Sa(_a, ab, "LEGENDA E SÍMBOLOS"); ab += 8;
Da(Ha, _a, ab, Math.min($a, 150));
void Ja; return { escala: "SEM ESCALA" };
}
var Fa = { plantaBase: ca, TIPOS: w, TITULO: x, COR: t, OBSERVACOES: Ca, ehMeu: z, tipoNotas: A, planejarInicio: I, planejar: K, layout: Aa, indicadoresVista: za, numVistas: ya, desenhar: Ba, desenharInicio: Ea,
codigos: N, quadroPav: O, adaptar: M, escalaQueCabe: S, catParede: ha, hachuraCat: la, recortarSeg: ka, rodapeSegmentos: ua, etiquetaAmbiente: U, trianguloAcab: Z, simboloVista: X, simboloNivel: W, simboloNivelCorte: Y, marcarAmbientes: _ };
a.ArqCadPlantas = Fa;
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
