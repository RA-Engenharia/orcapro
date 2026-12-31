/*RA:33fb69e3ff86804e969e54bd61355b53:dc3f22449aa19e95ab0f6ff80fa4f434*/
(function (a) {
"use strict";
function b(ba, ca) { if (a[ba]) return a[ba]; if (typeof require === "function") { try { return require(ca); } catch (da) {} } return null; }
function c() { return b("BimTerreno", "./bimterreno.js"); }
function d() { return b("InfTerraplenagem", "./infterraplenagem.js"); }
function e() { return b("InfDrenDet", "./infdrendet.js"); }
function f() { return b("InfDren", "./infdren.js"); }
function g() { return b("InfDrenTabelas", "./infdrentabelas.js"); }
function h() { return b("InfAgua", "./infagua.js"); }
function i(ba) { return typeof ba === "number" && isFinite(ba); }
function j(ba, ca) { if (ba == null || ba === "") return ca; var da = Number(ba); return isFinite(da) ? da : ca; }
function k(ba) { return Array.isArray(ba) ? ba : []; }
var l = 1e-9, m = 9.80665;
var n = "Embrapa, Manual de piscicultura familiar em viveiros escavados (Lima et al., 2015)";
var o = "Embrapa, Piscicultura de agua doce - Multiplicando conhecimentos, cap. 4 (Rezende e Bergamin, 2013)";
var p = {
declFundo2015: { min: 0.005, max: 0.02, un: "m/m", doc: n, pagina: "17", nota: "Figura 3: declividade D de 0,5 % a 2 %; fundo com caimento para o dreno (entrada para a saida) e dos taludes para o centro" },
declFundo2013: { min: 0.005, max: 0.03, un: "m/m", doc: o, pagina: "123", nota: "\"leve inclinacao (0,5 a 3 %) entre o lado onde ocorre o abastecimento e o lado onde se encontra o sistema de escoamento\"" },
talude2015: { interno: 3, externo: 2, doc: n, pagina: "17", nota: "\"proporcao de 3:1 na borda interna ... na borda externa, 2:1\" (H:V)" },
crista2015: { semVeiculo: [2, 3], comVeiculo: 5, doc: n, pagina: "17", nota: "crista de 2 m a 3 m sem passagem de veiculos; 5 m para circulacao de veiculos" },
crista2013Veiculo: { minimo: 3, doc: o, pagina: "123", nota: "\"com transito de veiculos, a crista devera ter largura superior a 3,0 m\"" },
profundidade2015: { rasa: [0.8, 1.4], funda: [1.3, 1.8], doc: n, pagina: "17", nota: "profundidade minima 0,8 a 1,4 m e maxima 1,3 a 1,8 m (Figura 3); media ~1,20 m na parte rasa e 1,5 a 1,7 m na funda" },
profundidade2013: { rasa: [1.0, 1.3], funda: [1.5, 1.7], doc: o, pagina: "118" },
tabela3: {
doc: o, pagina: "124", tabela: "3",
faixas: [
{ prof: [1.0, 1.5], crista: [1.8, 2.0], bordaLivre: [0.3, 0.4] },
{ prof: [1.5, 1.7], crista: [2.0, 2.5], bordaLivre: [0.4, 0.5] },
{ prof: [1.7, 2.0], crista: [2.5, 3.0], bordaLivre: [0.5, 0.6] },
{ prof: [2.0, 2.5], crista: [3.0, 5.0], bordaLivre: [0.5, 0.6] }
],
solos: {
"areno-argiloso": { rotulo: "Areno-argiloso", interno: [2.5, 3], externo: [1.5, 2] },
"silto-argiloso": { rotulo: "Silto-argiloso", interno: [2, 2.5], externo: [1, 1.5] },
"argiloso": { rotulo: "Argiloso", interno: [1, 2], externo: [1, 1] }
}
},
monge: { doc: o, pagina: "129", nota: "monge com altura equivalente a crista do talude, na porcao mais funda do viveiro, base da tubulacao ~10 cm abaixo do fundo; cachimbo ate 2.000 m2 (p. 129 e 132)" },
extravasor: { doc: o, pagina: "129", nota: "vertedouro capaz de escoar o excedente das aguas das chuvas sem comprometer o dique (qualitativo; o manual NAO da dimensionamento)" },
pendentes: ["Borda livre fora da Tabela 3 (o manual de 2015 so a define, p. 22)", "Dimensionamento do extravasor (Tr, vazao de pico)", "Tempo maximo de esvaziamento", "Evaporacao e permeabilidade do local"]
};
function q(ba) {
var ca = p.tabela3.faixas, da;
for (da = 0; da < ca.length; da++) if (ba >= ca[da].prof[0] - 1e-9 && (ba < ca[da].prof[1] - 1e-9 || (da === ca.length - 1 && ba <= ca[da].prof[1] + 1e-9))) return ca[da];
return null;
}
var r = [["taludeInt", "talude interno (H:V)"], ["taludeExt", "talude externo (H:V)"], ["crista", "largura da crista do dique (m)"], ["bordaLivre", "borda livre (m)"], ["declFundo", "declividade do fundo (m/m; 0 = plano)"]];
function s(ba) { return "pendente: informe o criterio e a fonte (" + ba + ")"; }
function t(ba) { var ca = 0, da, ea = ba.length; for (da = 0; da < ea; da++) { var fa = ba[da], ga = ba[(da + 1) % ea]; ca += fa[0] * ga[1] - ga[0] * fa[1]; } return ca / 2; }
function u(ba, ca) { var da = []; ba.forEach(function (ea) { if (!da.length || Math.hypot(ea[0] - da[da.length - 1][0], ea[1] - da[da.length - 1][1]) > ca) da.push(ea); }); if (da.length > 1 && Math.hypot(da[0][0] - da[da.length - 1][0], da[0][1] - da[da.length - 1][1]) <= ca) da.pop(); return da; }
function v(ba) { return ba.length < 3 ? 0 : Math.abs(t(ba)); }
function w(ba) { var ca = c().momentos(ba); return [ca.cx, ca.cz]; }
function x(ba, ca, da) { return ba.a + ba.b * ca + ba.c * da; }
function y(ba, ca) { return ba.length < 3 ? [] : c().cortarSemiplano(ba, ca); }
function z(ba) { var ca = ba.length, da; for (da = 0; da < ca; da++) { var ea = ba[da], fa = ba[(da + 1) % ca], ga = ba[(da + 2) % ca]; if ((fa[0] - ea[0]) * (ga[1] - fa[1]) - (fa[1] - ea[1]) * (ga[0] - fa[0]) < -1e-9 * Math.max(1, Math.hypot(fa[0] - ea[0], fa[1] - ea[1]))) return false; } return true; }
function A(ba) { var ca = ba.length, da = 0, ea; for (ea = 0; ea < ca; ea++) { var fa = ba[ea], ga = ba[(ea + 1) % ca], ha = ba[(ea + 2) % ca], ia = ga[0] - fa[0], ja = ga[1] - fa[1], ka = ha[0] - ga[0], la = ha[1] - ga[1]; da += Math.atan2(ia * la - ja * ka, ia * ka + ja * la); } return da; }
function B(ba) {
var ca = ba.length, da, ea;
function fa(ka, la, ma) { return (la[0] - ka[0]) * (ma[1] - ka[1]) - (la[1] - ka[1]) * (ma[0] - ka[0]); }
for (da = 0; da < ca; da++) for (ea = da + 1; ea < ca; ea++) {
if (ea === da + 1 || (da === 0 && ea === ca - 1)) continue;
var ga = ba[da], ha = ba[(da + 1) % ca], ia = ba[ea], ja = ba[(ea + 1) % ca];
if (fa(ga, ha, ia) * fa(ga, ha, ja) < 0 && fa(ia, ja, ga) * fa(ia, ja, ha) < 0) return true;
}
return false;
}
function C(ba, ca, da) { var ea = ba.length, fa; for (fa = 0; fa < ea; fa++) { var ga = ba[fa], ha = ba[(fa + 1) % ea]; if ((ha[0] - ga[0]) * (da - ga[1]) - (ha[1] - ga[1]) * (ca - ga[0]) < -1e-9) return false; } return true; }
function D(ba, ca) {
var da = ba.length, ea = [], fa, ga = [];
for (fa = 0; fa < da; fa++) { var ha = ba[fa], ia = ba[(fa + 1) % da], ja = ia[0] - ha[0], ka = ia[1] - ha[1], la = Math.hypot(ja, ka) || 1, ma = ka / la, na = -ja / la; ea.push({ nx: ma, nz: na, c: ma * ha[0] + na * ha[1] + ca }); }
for (fa = 0; fa < da; fa++) {
var oa = ea[(fa + da - 1) % da], pa = ea[fa], qa = oa.nx * pa.nz - oa.nz * pa.nx;
if (Math.abs(qa) < 1e-12) { ga.push([ba[fa][0] + pa.nx * ca, ba[fa][1] + pa.nz * ca]); continue; }
ga.push([(oa.c * pa.nz - pa.c * oa.nz) / qa, (oa.nx * pa.c - pa.nx * oa.c) / qa]);
}
return ga;
}
function E(ba) {
var ca = j(ba.giro, 0) * Math.PI / 180, da = [Math.cos(ca), Math.sin(ca)], ea = [-Math.sin(ca), Math.cos(ca)], fa = j(ba.comp, NaN) / 2, ga = j(ba.larg, NaN) / 2, ha = j(ba.cx, NaN), ia = j(ba.cz, NaN);
if (!(fa > 0) || !(ga > 0) || !i(ha) || !i(ia)) return null;
return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (ja) { return [ha + ja[0] * fa * da[0] + ja[1] * ga * ea[0], ia + ja[0] * fa * da[1] + ja[1] * ga * ea[1]]; });
}
function F(ba) {
ba = ba || {};
var ca = [], da = [], ea, fa = ba.contorno || {};
if (fa.tipo === "retangulo") ea = E(fa); else ea = k(fa.pts).map(function (Ua) { return [Number(Ua[0]), Number(Ua[1])]; });
if (!ea || ea.length < 3 || ea.some(function (Ua) { return !i(Ua[0]) || !i(Ua[1]); })) return { ok: false, motivo: "Contorno do tanque ausente ou invalido (retangulo: centro, comprimento, largura; poligono: 3 pontos ou mais).", pendencias: ["contorno do tanque"], avisos: da };
if (t(ea) < 0) ea = ea.slice().reverse();
ea = u(ea, 1e-9);
if (ea.length < 3 || !(v(ea) > 1e-6)) return { ok: false, motivo: "O contorno do tanque tem area nula.", pendencias: [], avisos: da };
if (Math.abs(A(ea) - 2 * Math.PI) > 1e-6 || B(ea)) return { ok: false, motivo: "O contorno do tanque se CRUZA (aresta sobre aresta, ou o poligono da mais de uma volta, como uma estrela): desenhe um poligono simples, convexo.", pendencias: [], avisos: da };
if (!z(ea)) return { ok: false, motivo: "O contorno do tanque precisa ser CONVEXO (retangulo ou poligono sem reentrancias): a cuba e a intersecao dos planos dos taludes.", pendencias: [], avisos: da };
var ga = j(ba.taludeInt, NaN), ha = j(ba.taludeExt, NaN), ia = j(ba.crista, NaN), ja = j(ba.bordaLivre, NaN), ka = j(ba.declFundo, NaN), la = j(ba.cotaFundo, NaN);
var ma = j(ba.cotaNA, NaN); if (!i(ma) && i(j(ba.profMax, NaN)) && i(la)) ma = la + j(ba.profMax, NaN);
r.forEach(function (Ua) { var Va = j(ba[Ua[0]], NaN); if (!i(Va) || (Ua[0] !== "declFundo" && !(Va > 0)) || (Ua[0] === "declFundo" && Va < 0) || (Ua[0] === "bordaLivre" && !(Va > 0))) ca.push(s(Ua[1])); });
if (!i(la)) ca.push("pendente: informe a cota do fundo no ponto do dreno (m)");
if (!i(ma)) ca.push("pendente: informe o nivel d'agua operacional (cota, ou profundidade maxima)");
if (ca.length) return { ok: false, motivo: ca[0], pendencias: ca, avisos: da };
var na = ma + ja;
var oa = j(ba.dirFundo, NaN) * Math.PI / 180; if (ka > 0 && !i(oa)) return { ok: false, motivo: "pendente: informe a direcao do fundo para o dreno (graus)", pendencias: ["pendente: informe a direcao do fundo para o dreno (graus)"], avisos: da };
if (!i(oa)) oa = 0;
if (ka * ga >= 1 - 1e-9) return { ok: false, motivo: "A declividade do fundo (" + ka + ") nao pode ser igual ou maior que 1/talude interno: o plano do talude deixaria de subir para fora.", pendencias: [], avisos: da };
var pa = [Math.cos(oa), Math.sin(oa)], qa = -Infinity, ra = Infinity;
ea.forEach(function (Ua) { var Va = Ua[0] * pa[0] + Ua[1] * pa[1]; if (Va > qa) qa = Va; if (Va < ra) ra = Va; });
var sa = { a: la + ka * qa, b: -ka * pa[0], c: -ka * pa[1] };
var ta = la + ka * (qa - ra);
if (ta >= ma - 1e-6) return { ok: false, motivo: "O ponto mais raso do fundo (cota " + ta.toFixed(3) + " m) fica na cota do nivel d'agua ou acima dela: nao ha lamina nesse trecho. Reduza a declividade ou o comprimento, ou suba o NA.", pendencias: [], avisos: da };
var ua = [sa], va = ea.length, wa;
for (wa = 0; wa < va; wa++) {
var xa = ea[wa], ya = ea[(wa + 1) % va], za = ya[0] - xa[0], Aa = ya[1] - xa[1], Ba = Math.hypot(za, Aa), Ca = Aa / Ba, Da = -za / Ba, Ea = Ca * xa[0] + Da * xa[1];
ua.push({ a: sa.a - Ea / ga, b: sa.b + Ca / ga, c: sa.c + Da / ga, aresta: wa });
}
var Fa = (na - la + 1) * ga / Math.max(0.05, 1 - ka * ga) * 1.6 + ia + 5, Ga = [Infinity, Infinity, -Infinity, -Infinity];
ea.forEach(function (Ua) { Ga[0] = Math.min(Ga[0], Ua[0]); Ga[1] = Math.min(Ga[1], Ua[1]); Ga[2] = Math.max(Ga[2], Ua[0]); Ga[3] = Math.max(Ga[3], Ua[1]); });
var Ha = [[Ga[0] - Fa, Ga[1] - Fa], [Ga[2] + Fa, Ga[1] - Fa], [Ga[2] + Fa, Ga[3] + Fa], [Ga[0] - Fa, Ga[3] + Fa]];
var Ia = { F: ea, planosB: ua, mi: ga, me: ha, crista: ia, bordaLivre: ja, NA: ma, Zc: na, cotaFundo: la, declFundo: ka, dirFundo: ba.dirFundo || 0, u: pa, s0: qa, smin: ra, pf: sa, fundoAlto: ta, box: Ha, avisos: da, par: ba };
Ia.C = J(Ia, na);
if (Ia.C.length < 3) return { ok: false, motivo: "A crista nao fecha (verifique talude, borda livre e NA).", pendencias: [], avisos: da };
Ia.C = u(Ia.C, 1e-7); Ia.Cout = D(Ia.C, ia);
var Ja = [{ a: na, b: 0, c: 0 }], Ka = Ia.Cout.length, La;
for (La = 0; La < Ka; La++) {
var Ma = Ia.Cout[La], Na = Ia.Cout[(La + 1) % Ka], Oa = Na[0] - Ma[0], Pa = Na[1] - Ma[1], Qa = Math.hypot(Oa, Pa) || 1, Ra = Pa / Qa, Sa = -Oa / Qa, Ta = Ra * Ma[0] + Sa * Ma[1];
Ja.push({ a: na + Ta / ha, b: -Ra / ha, c: -Sa / ha, aresta: La });
}
Ia.planosD = Ja;
return { ok: true, g: Ia, pendencias: [], avisos: da };
}
function G(ba, ca, da) { var ea = -Infinity, fa; for (fa = 0; fa < ba.planosB.length; fa++) { var ga = ba.planosB[fa], ha = ga.a + ga.b * ca + ga.c * da; if (ha > ea) ea = ha; } return ea; }
function H(ba, ca, da) { var ea = Infinity, fa; for (fa = 0; fa < ba.planosD.length; fa++) { var ga = ba.planosD[fa], ha = ga.a + ga.b * ca + ga.c * da; if (ha < ea) ea = ha; } return ea; }
function I(ba, ca, da, ea) { if (ea == null) return null; return Math.min(G(ba, ca, da), Math.max(ea, H(ba, ca, da))); }
function J(ba, ca) {
var da = ba.box.slice(), ea;
for (ea = 0; ea < ba.planosB.length && da.length >= 3; ea++) { (function (fa) { da = y(da, function (ga) { return ca - (fa.a + fa.b * ga[0] + fa.c * ga[1]); }); })(ba.planosB[ea]); }
return da;
}
function K(ba, ca, da) {
var ea = [], fa, ga;
for (fa = 0; fa < ca.length; fa++) {
var ha = ba, ia = ca[fa];
for (ga = 0; ga < ca.length && ha.length >= 3; ga++) {
if (ga === fa) continue;
(function (ja) { ha = y(ha, da === "max" ? function (ka) { return (ia.a - ja.a) + (ia.b - ja.b) * ka[0] + (ia.c - ja.c) * ka[1]; } : function (ka) { return (ja.a - ia.a) + (ja.b - ia.b) * ka[0] + (ja.c - ia.c) * ka[1]; }); })(ca[ga]);
}
if (ha.length >= 3 && v(ha) > 1e-12) ea.push({ k: fa, poly: ha });
}
return ea;
}
function L(ba, ca) {
var da = J(ba, ca); if (da.length < 3) return { h: ca, A: 0, V: 0, poly: [] };
var ea = K(da, ba.planosB, "max"), fa = 0;
ea.forEach(function (ga) { var ha = ba.planosB[ga.k], ia = c().momentos(ga.poly), ja = Math.abs(ia.a); fa += ja * Math.max(0, ca - x(ha, ia.cx, ia.cz)); });
return { h: ca, A: v(da), V: fa, poly: da };
}
function M(ba, ca) {
var da = Math.max(4, ca || 24), ea = [], fa, ga;
for (fa = 0; fa <= da; fa++) { ga = ba.cotaFundo + (ba.Zc - ba.cotaFundo) * fa / da; var ha = L(ba, ga); ea.push({ h: ga, A: ha.A, V: ha.V, S: ha.V }); }
return ea;
}
function N(ba) {
function ca(ga, ha) { return v(ga) * Math.sqrt(1 + ha.b * ha.b + ha.c * ha.c); }
var da = { fundo: 0, taludeMolhado: 0, taludeBordaLivre: 0 }, ea = L(ba, ba.NA).poly, fa = ba.C;
K(ea, ba.planosB, "max").forEach(function (ga) { var ha = ca(ga.poly, ba.planosB[ga.k]); if (ga.k === 0) da.fundo += ha; else da.taludeMolhado += ha; });
K(fa, ba.planosB, "max").forEach(function (ga) { if (ga.k !== 0) da.taludeBordaLivre += ca(ga.poly, ba.planosB[ga.k]); });
da.taludeBordaLivre = Math.max(0, da.taludeBordaLivre - da.taludeMolhado);
da.crista = Math.abs(t(ba.Cout)) - Math.abs(t(ba.C));
return da;
}
function O(ba, ca, da) {
da = da || {}; var ea = c(), fa = { corte: 0, aterro: 0, vegCorte: 0, areaCorte: 0, areaAterro: 0, areaDentro: 0, corteMax: 0, aterroMax: 0, pecas: [] }, ga = Math.max(0, j(da.ev, 0)), ha = ba.zmin, ia = ba.zmax;
var ja = J(ca, Math.max(ia, ca.Zc) + 1e-6), ka = [Infinity, Infinity, -Infinity, -Infinity];
function la(ma) { ma.forEach(function (na) { ka[0] = Math.min(ka[0], na[0]); ka[1] = Math.min(ka[1], na[1]); ka[2] = Math.max(ka[2], na[0]); ka[3] = Math.max(ka[3], na[1]); }); }
la(ja); la(D(ca.Cout, Math.max(0, ca.Zc - ha) * ca.me + 1e-6));
ba.T.forEach(function (ma, na) {
var oa = ba.P[ma[0]], pa = ba.P[ma[1]], qa = ba.P[ma[2]];
if (Math.max(oa[0], pa[0], qa[0]) < ka[0] || Math.min(oa[0], pa[0], qa[0]) > ka[2] || Math.max(oa[1], pa[1], qa[1]) < ka[1] || Math.min(oa[1], pa[1], qa[1]) > ka[3]) return;
var ra = [[oa[0], oa[1]], [pa[0], pa[1]], [qa[0], qa[1]]]; if (t(ra) < 0) ra.reverse();
var sa = ea.plano(ba, na);
var ta = P(ra, ca.Cout); if (ta.length >= 3) fa.areaDentro += v(ta);
K(ra, ca.planosB, "max").forEach(function (ua) {
var va = ca.planosB[ua.k];
var wa = y(ua.poly, function (Ea) { return (sa.a - va.a) + (sa.b - va.b) * Ea[0] + (sa.c - va.c) * Ea[1]; });
if (wa.length >= 3 && ga > 0) {
var xa = function (Ea) { return (sa.a - va.a) + (sa.b - va.b) * Ea[0] + (sa.c - va.c) * Ea[1]; }, ya = y(wa, function (Ea) { return xa(Ea) - ga; }), za = y(wa, function (Ea) { return ga - xa(Ea); });
if (ya.length >= 3) fa.vegCorte += ga * v(ya);
if (za.length >= 3) { var Aa = ea.momentos(za); fa.vegCorte += Math.abs(Aa.a) * Math.max(0, Math.min(ga, xa([Aa.cx, Aa.cz]))); }
}
if (wa.length >= 3) { wa.forEach(function (Ea) { var Fa = (sa.a - va.a) + (sa.b - va.b) * Ea[0] + (sa.c - va.c) * Ea[1]; if (Fa > fa.corteMax) fa.corteMax = Fa; }); }
if (wa.length >= 3) { var Ba = ea.momentos(wa), Ca = Math.abs(Ba.a); if (Ca > 1e-12) { var Da = Math.max(0, x(sa, Ba.cx, Ba.cz) - x(va, Ba.cx, Ba.cz)); fa.corte += Ca * Da; fa.areaCorte += Ca; if (da.pecas) fa.pecas.push({ poly: wa, pl: va, tipo: "corte", k: ua.k }); } }
K(ua.poly, ca.planosD, "min").forEach(function (Ea) {
var Fa = ca.planosD[Ea.k];
[[Ea.poly, va, 0], [Ea.poly, Fa, 1]].forEach(function (Ga) {
var Ha = Ga[0], Ia = Ga[1];
if (Ga[2] === 0) Ha = y(Ha, function (La) { return (Fa.a - va.a) + (Fa.b - va.b) * La[0] + (Fa.c - va.c) * La[1]; });
else Ha = y(Ha, function (La) { return (va.a - Fa.a) + (va.b - Fa.b) * La[0] + (va.c - Fa.c) * La[1]; });
if (Ha.length < 3) return;
Ha = y(Ha, function (La) { return (Ia.a - sa.a) + (Ia.b - sa.b) * La[0] + (Ia.c - sa.c) * La[1]; });
if (Ha.length < 3) return;
var Ja = ea.momentos(Ha), Ka = Math.abs(Ja.a); if (!(Ka > 1e-12)) return;
Ha.forEach(function (La) { var Ma = (Ia.a - sa.a) + (Ia.b - sa.b) * La[0] + (Ia.c - sa.c) * La[1]; if (Ma > fa.aterroMax) fa.aterroMax = Ma; });
fa.aterro += Ka * Math.max(0, x(Ia, Ja.cx, Ja.cz) - x(sa, Ja.cx, Ja.cz)); fa.areaAterro += Ka;
if (da.pecas) fa.pecas.push({ poly: Ha, pl: Ia, tipo: "aterro", k: ua.k, l: Ea.k });
});
});
});
});
return fa;
}
function P(ba, ca) { return c().cortarConvexo(ba, t(ca) < 0 ? ca.slice().reverse() : ca); }
function Q(ba, ca, da) {
da = da || {};
var ea = { ok: false, avisos: [], pendencias: [] };
if (!ba || !ba.ok) { ea.motivo = "Sem terreno medido (superficie)."; ea.pendencias.push("terreno medido"); return ea; }
var fa = F(ca); ea.pendencias = fa.pendencias.slice(); ea.avisos = fa.avisos.slice();
if (!fa.ok) { ea.motivo = fa.motivo; return ea; }
var ga = fa.g; ea.g = ga;
var ha = j(ca.espessuraVegetal, 0), ia = O(ba, ga, { pecas: da.pecas !== false, ev: ha });
var ja = j(ca.fh, NaN), ka = i(ja) && ja > 0 ? ja : ((d() && d().PADROES && d().PADROES.fh) || 1);
if (!(i(ja) && ja > 0)) ea.pendencias.push("Fh (fator de homogeneizacao) nao informado - informe com fonte (ensaio ou referencia); calculado com Fh = " + ka);
var la = { zmin: ba.zmin, zmax: ba.zmax };
var ma = L(ga, ga.NA), na = L(ga, ga.Zc), oa = M(ga, da.passosCurva || 24);
var pa = ga.NA - ga.cotaFundo, qa = ga.NA - ga.fundoAlto;
var ra = N(ga), sa = j(ca.espessuraVegetal, 0), ta = j(ca.revestimento && ca.revestimento.espessura, NaN);
var ua = ca.revestimento && ca.revestimento.abrangencia, va = 0;
if (ca.revestimento && ca.revestimento.tipo) {
if (ua === "fundo-talude-molhado") va = ra.fundo + ra.taludeMolhado; else if (ua === "talude") va = ra.taludeMolhado + ra.taludeBordaLivre; else va = ra.fundo + ra.taludeMolhado + ra.taludeBordaLivre;
}
var wa = ia.areaCorte + ia.areaAterro;
ea.ok = true;
ea.volumes = { corte: ia.corte, aterro: ia.aterro, fh: ka, aterroEquivalenteCorte: ka * ia.aterro, saldo: (ia.corte - ia.vegCorte) - ka * ia.aterro, escavacao: ia.corte - ia.vegCorte, vegetalNoCorte: ia.vegCorte, areaCorte: ia.areaCorte, areaAterro: ia.areaAterro, areaIntervencao: wa, vegetal: sa > 0 ? { espessura: sa, volume: wa * sa, descontadoDoCorte: ia.vegCorte } : null };
ea.volumes.situacao = ea.volumes.saldo >= 0 ? "sobra " + ea.volumes.saldo.toFixed(1) + " m3 de corte (bota-fora)" : "faltam " + (-ea.volumes.saldo).toFixed(1) + " m3 (emprestimo)";
ea.agua = { NA: ga.NA, cotaFundo: ga.cotaFundo, Zc: ga.Zc, bordaLivre: ga.bordaLivre, espelho: ma.A, volume: ma.V, volumeAteCrista: na.V, profMax: pa, profMin: qa, profMedia: ma.A > 0 ? ma.V / ma.A : 0, poligonoNA: ma.poly };
ea.curva = oa;
ea.superficies = ra;
ea.revestimento = ca.revestimento && ca.revestimento.tipo ? { tipo: ca.revestimento.tipo, abrangencia: ua || "fundo-talude-total", area: va, espessura: i(ta) ? ta : null, volume: i(ta) ? va * ta : null } : null;
ea.quantitativos = [
{ chave: "escavacao", descricao: "Escavacao do tanque (corte medido no terreno natural" + (sa > 0 ? ", SEM a camada vegetal, que entra na decapagem" : "") + ")", un: "m3", qtd: ia.corte - ia.vegCorte },
{ chave: "aterro-dique", descricao: "Aterro compactado do dique (volume medido no aterro)", un: "m3", qtd: ia.aterro },
{ chave: "limpeza", descricao: "Limpeza e decapagem da area de intervencao (corte + aterro)", un: "m2", qtd: wa },
{ chave: "talude-protecao", descricao: "Protecao vegetal do talude interno (borda livre) e da crista", un: "m2", qtd: ra.taludeBordaLivre + ra.crista }
];
if (sa > 0) ea.quantitativos.push({ chave: "decapagem-vegetal", descricao: "Decapagem e estoque da camada vegetal (" + sa + " m sobre a area de intervencao)", un: "m3", qtd: wa * sa });
if (ea.revestimento) ea.quantitativos.push({ chave: "revestimento", descricao: "Revestimento do tanque (" + ea.revestimento.tipo + ")", un: "m2", qtd: va });
var xa = a.InfNbrSolo || (typeof require === "function" ? (function () { try { return require("./infnbrsolo.js"); } catch (Aa) { return null; } })() : null);
ea.alturas = { corteMax: ia.corteMax, aterroMax: ia.aterroMax };
if (xa) {
ea.especAterro = xa.especAterro(ia.aterro, ia.aterroMax);
if (ea.especAterro && ea.especAterro.aviso) ea.avisos.push("Dique/aterro: " + ea.especAterro.aviso);
var ya = xa.avisoCorte(ia.corteMax, false); if (ya) ea.avisos.push("Tanque: " + ya);
}
ea.pendencias.push("Estabilidade dos taludes e percolacao pelo dique NAO verificadas - verificar com a geotecnia (taludes e crista sao os informados como criterio).");
var za = v(ga.Cout) - ia.areaDentro; if (za > 1e-6 * Math.max(1, v(ga.Cout))) ea.avisos.push("Parte do dique (" + za.toFixed(1) + " m2 da crista externa) fica fora do terreno medido: volumes nessa parte nao entram.");
if (!(ia.corte > 0) && !(ia.aterro > 0)) ea.avisos.push("A cuba e o dique nao tocam o terreno medido: confira a posicao do contorno.");
if (ga.Zc < ba.zmin) ea.avisos.push("A crista fica abaixo de todo o terreno medido.");
ea.terreno = la; ea.contorno = ga.F;
Object.defineProperty(ea, "pecas", { value: ia.pecas, enumerable: false, configurable: true });
return ea;
}
function R(ba, ca, da, ea, fa) {
var ga = c(), ha = [], ia, ja = Math.hypot(ea[0] - da[0], ea[1] - da[1]); fa = Math.max(2, fa || 120);
for (ia = 0; ia <= fa; ia++) {
var ka = ia / fa, la = da[0] + (ea[0] - da[0]) * ka, ma = da[1] + (ea[1] - da[1]) * ka, na = ga.cota(ba, la, ma);
ha.push({ s: ja * ka, x: la, z: ma, terreno: na == null ? null : na, projeto: na == null ? null : I(ca, la, ma, na), cuba: G(ca, la, ma) });
}
return ha;
}
function S(ba) {
var ca = w(ba.F), da = ba.u, ea = [-da[1], da[0]], fa = 0;
ba.Cout.forEach(function (ga) { fa = Math.max(fa, Math.hypot(ga[0] - ca[0], ga[1] - ca[1])); });
fa = (fa + (ba.Zc - ba.cotaFundo) * ba.me + 2);
return { longitudinal: [[ca[0] - da[0] * fa, ca[1] - da[1] * fa], [ca[0] + da[0] * fa, ca[1] + da[1] * fa]], transversal: [[ca[0] - ea[0] * fa, ca[1] - ea[1] * fa], [ca[0] + ea[0] * fa, ca[1] + ea[1] * fa]], centro: ca };
}
function T(ba, ca) {
var da = [], ea;
for (ea = 1; ea + 1 < ba.length; ea++) da.push([[ba[0][0], x(ca, ba[0][0], ba[0][1]), ba[0][1]], [ba[ea][0], x(ca, ba[ea][0], ba[ea][1]), ba[ea][1]], [ba[ea + 1][0], x(ca, ba[ea + 1][0], ba[ea + 1][1]), ba[ea + 1][1]]]);
return da;
}
function U(ba, ca) {
var da = [];
k(ba).forEach(function (ea) {
var fa = ea.poly.map(function (sa) { return x(ea.pl, sa[0], sa[1]); }), ga = Math.min.apply(null, fa), ha = Math.max.apply(null, fa), ia;
for (ia = Math.ceil(ga / ca - 1e-9); ia * ca <= ha + 1e-9; ia++) {
var ja = ia * ca, ka = [], la = ea.poly.length, ma;
for (ma = 0; ma < la; ma++) { var na = ea.poly[ma], oa = ea.poly[(ma + 1) % la], pa = fa[ma] - ja, qa = fa[(ma + 1) % la] - ja; if ((pa >= 0) !== (qa >= 0) && pa !== qa) { var ra = pa / (pa - qa); ka.push([na[0] + (oa[0] - na[0]) * ra, na[1] + (oa[1] - na[1]) * ra]); } }
if (ka.length === 2 && Math.hypot(ka[0][0] - ka[1][0], ka[0][1] - ka[1][1]) > 1e-6) da.push({ h: ja, a: ka[0], b: ka[1], tipo: ea.tipo });
}
});
return da;
}
function V(ba, ca, da) {
var ea = j(ca, NaN) / 1000;
if (!(ea > 0)) return { ok: false, motivo: "pendente: informe a vazao de abastecimento (L/s)" };
if (!ba || !ba.ok) return { ok: false, motivo: "Calcule o tanque antes." };
var fa = j(da, NaN), ga = i(fa) && fa > 0, ha = ga ? fa / 1000 / 86400 : 0, ia = ba.curva, ja = [], ka = 0, la, ma = null;
var na = ba.agua.NA, oa = ia.filter(function (Da) { return Da.h < na - 1e-9; }); oa.push({ h: na, A: ba.agua.espelho, V: ba.agua.volume });
ja.push({ h: oa[0].h, t: 0, V: oa[0].V });
var pa = 8;
for (la = 1; la < oa.length; la++) {
var qa = oa[la - 1], ra = oa[la], sa = ra.V - qa.V, ta, ua = [], va = [], wa = 0, xa = 0, ya = [];
for (ta = 0; ta <= pa; ta++) { ua.push(qa.h + (ra.h - qa.h) * ta / pa); va.push(qa.A + (ra.A - qa.A) * ta / pa); }
for (ta = 0; ta < pa; ta++) { ya.push((va[ta] + va[ta + 1]) / 2 * (ua[ta + 1] - ua[ta])); wa += ya[ta]; }
var za = wa > 0 ? sa / wa : 0, Aa = false;
for (ta = 0; ta < pa; ta++) {
var Ba = ea - ha * va[ta], Ca = ea - ha * va[ta + 1];
if (!(Ba > 0) || !(Ca > 0)) { Aa = true; break; }
xa += ya[ta] * za * (1 / Ba + 1 / Ca) / 2;
}
if (Aa) { ma = "A vazao de abastecimento (" + (ea * 1000).toFixed(2) + " L/s) nao vence as perdas informadas (" + fa + " mm/dia) a partir da cota " + qa.h.toFixed(2) + " m: o tanque nao enche ate o NA."; break; }
ka += xa; ja.push({ h: ra.h, t: ka, V: ra.V });
}
if (ma) return { ok: true, enche: false, aviso: ma, serie: ja };
return { ok: true, enche: true, segundos: ka, horas: ka / 3600, dias: ka / 86400, volume: ba.agua.volume, Q: ea * 1000, perdasMmDia: ga ? fa : null, serie: ja,
aviso: ga ? null : "Sem perdas informadas: o tempo e o MINIMO (so a vazao de abastecimento). Informe evaporacao + infiltracao (mm/dia) com fonte para o tempo real." };
}
function W(ba, ca) {
ca = ca || {};
if (!ba || !ba.ok) return { ok: false, motivo: "Calcule o tanque antes." };
var da = e(), ea = ba.g, fa = [], ga = [], ha = j(ca.Q, NaN), ia = "informada";
var ja = ca.bacia && ca.bacia.areaHa > 0 ? ca.bacia : null, ka = { ok: true, avisos: fa, pendencias: ga };
if (!(ha > 0) && ja) {
var la = f(); if (!la) return { ok: false, motivo: "O motor de hidrologia nao carregou." };
var ma = { idf: ca.idf, Tr: j(ca.Tr, NaN), metodo: ca.metodo || "auto", tcMin: j(ca.tcMin, NaN), chuva: ca.chuva || null };
var na = { id: "bacia-tanque", areaHa: ja.areaHa, C: ja.C, CN: ja.CN, tc: ja.tc };
var oa = la.vazaoDaBacia(na, ma);
if (!oa || !oa.ok) return { ok: false, motivo: (oa && oa.motivo) || "Vazao de pico nao calculada.", pendencias: k(oa && oa.pendencias), avisos: k(oa && oa.avisos) };
ha = oa.Q; ia = oa.escolha || oa.metodo; ka.hidrologia = { Q: ha, escolha: oa.escolha, metodo: oa.metodo, i: oa.i, tc: oa.tc, areaHa: ja.areaHa };
k(oa.avisos).forEach(function (Ha) { fa.push(Ha); });
}
if (!(ha > 0)) return { ok: false, motivo: "pendente: informe a vazao de pico (m3/s) ou a bacia (area, C ou CN, tc) com a IDF, o Tr e a fonte" , pendencias: ["pendente: vazao de pico da bacia (IDF e Tr informados com fonte)"], avisos: fa };
ka.Q = ha; ka.origemQ = ia;
var pa = j(ca.Cw, NaN); var qa = i(pa) ? pa : null;
var ra = g() && g().dados && g().dados.coefHidraulicos ? g().dados.coefHidraulicos.cwVertedor : null, sa = j(ca.cargaMax, NaN), ta = ea.bordaLivre;
if (!(sa > 0)) ga.push("pendente: informe a carga maxima admitida sobre o vertedor (m), menor que a borda livre (" + ta.toFixed(2) + " m), para dimensionar a largura");
var ua = ea.NA, va = i(j(ca.cotaSoleira, NaN)) ? Number(ca.cotaSoleira) : ua;
ka.cotaSoleira = va;
if (sa > 0) {
ka.nivelProjeto = va + sa; ka.bordaLivreConsumida = va + sa - ua; ka.bordaLivreRestante = ea.Zc - (va + sa);
if (va + sa >= ea.Zc - 1e-9) { ka.reprovado = true; fa.push("REPROVADO: soleira (" + va.toFixed(2) + " m) + carga maxima (" + sa.toFixed(2) + " m) = " + (va + sa).toFixed(2) + " m chega a crista do dique (" + ea.Zc.toFixed(2) + " m); a borda livre consumida seria " + (va + sa - ua).toFixed(2) + " m de " + ta.toFixed(2) + " m. Baixe a soleira ou reduza a carga."); }
}
if (va < ua - 1e-6) fa.push("A soleira do vertedor (" + va.toFixed(2) + " m) esta abaixo do NA operacional: o tanque nao reteria o NA.");
var wa = j(ca.L, NaN);
function xa(Ha, Ia) { var Ja = 0, Ka = 50, La, Ma; for (La = 0; La < 80; La++) { Ma = (Ja + Ka) / 2; if (da.vazaoVertedor({ cota: 0, L: Ha, Cw: qa }, Ma) < Ia) Ja = Ma; else Ka = Ma; } return (Ja + Ka) / 2; }
if (sa > 0 && ha > 0) {
var ya = ha / (da.vazaoVertedor({ cota: 0, L: 1, Cw: qa }, sa) || 1e-9);
ka.vertedorDimensionado = { L: ya, cargaMax: sa, Cw: da.vazaoVertedor({ cota: 0, L: 1, Cw: qa }, 1) / Math.sqrt(2 * m), fonteCw: qa == null ? (ra ? ra.doc + ", eq. " + ra.eq + ", p. " + ra.pagina + " (Cw = " + String(ra.valor).replace(".", ",") + "; " + ra.nota + ")" : "tabela do motor nao carregada") : "informado" };
ka.vertedorDimensionado.verificacao = da.vazaoVertedor({ cota: 0, L: ya, Cw: qa }, sa);
}
if (wa > 0) {
var za = xa(wa, ha); ka.vertedorInformado = { L: wa, carga: za, cotaNivelMax: va + za, folgaAteCrista: ea.Zc - (va + za), passa: va + za <= ea.Zc - 1e-9 };
if (!ka.vertedorInformado.passa) fa.push("Com o vertedor de " + wa.toFixed(2) + " m a agua sobe a " + (va + za).toFixed(2) + " m e passa da crista (" + ea.Zc.toFixed(2) + " m): TRANSBORDA.");
}
var Aa = j(ca.cotaTubo, NaN);
if (i(Aa)) {
var Ba = g() && g().dados && g().dados.coefHidraulicos ? g().dados.coefHidraulicos.coOrificio : null;
var Ca = sa > 0 ? va + sa : ea.Zc, Da = 0.02, Ea = 3, Fa, Ga;
for (Fa = 0; Fa < 60; Fa++) { Ga = (Da + Ea) / 2; if (da.vazaoOrificio({ cota: Aa, diam: Ga }, Ca) < ha) Da = Ga; else Ea = Ga; }
ka.tubo = { diam: Math.round((Da + Ea) / 2 * 1000) / 1000, cota: Aa, nivelUsado: Ca, Co: Ba ? Ba.valor : null, fonte: Ba ? Ba.doc + ", eq. " + Ba.eq + ", p. " + Ba.pagina + " (Co = " + String(Ba.valor).replace(".", ",") + ": " + Ba.nota + "); saida livre, sem influencia de jusante (pendencia)" : "valor de Co da tabela do motor da drenagem nao carregada" };
if (Ca - Aa <= 0) fa.push("A cota do tubo fica acima do nivel considerado: o tubo nao funciona.");
ga.push("Tubo dimensionado como orificio afogado, sem influencia de jusante e sem perda de carga na tubulacao; confirmar o diametro comercial interno com o fabricante.");
} else ga.push("Tubo/orificio: informe a cota da geratriz inferior para dimensionar (opcional).");
ga.push("Amortecimento da chuva pelo volume da borda livre NAO considerado: o vertedor e dimensionado para a vazao de pico inteira (conservador).");
return ka;
}
function X(ba, ca) {
var da = ba.nx, ea = ba.nz, fa = ba.zb, ga = ba.ativo, ha = da * ea, ia = new Uint8Array(ha), ja = new Int32Array(ha).fill(-1), ka, la, ma, na, oa;
var pa = [-1, 0, 1, -1, 1, -1, 0, 1], qa = [-1, -1, -1, 0, 0, 1, 1, 1];
for (ma = 0; ma < ea; ma++) for (la = 0; la < da; la++) {
ka = ma * da + la; if (!ga[ka]) continue;
if (ca[ka]) { ia[ka] = 1; continue; }
var ra = 0, sa = -1;
for (var ta = 0; ta < 8; ta++) { na = la + pa[ta]; oa = ma + qa[ta]; if (na < 0 || oa < 0 || na >= da || oa >= ea) continue; var ua = oa * da + na; if (!ga[ua]) continue; var va = (fa[ka] - fa[ua]) / ((pa[ta] && qa[ta]) ? 1.41421356 : 1); if (va > ra + 1e-12) { ra = va; sa = ua; } }
ja[ka] = sa;
}
var wa = 0, xa = 0;
for (ka = 0; ka < ha; ka++) {
if (!ga[ka] || ia[ka]) continue;
var ya = [], za = ka, Aa = 0;
while (za >= 0 && !ia[za] && Aa++ < ha) { ya.push(za); ia[za] = 3; za = ja[za]; }
var Ba = za >= 0 && ia[za] === 1 ? 1 : 2; if (za >= 0 && ia[za] === 2) Ba = 2;
ya.forEach(function (Ea) { ia[Ea] = Ba; });
}
var Ca = 0;
for (ka = 0; ka < ha; ka++) { if (ga[ka] && !ca[ka]) { xa++; if (ia[ka] === 1) wa++; } else if (ga[ka] && ca[ka]) Ca++; }
var Da = ba.dx;
return { celulas: wa, celulasDentro: Ca, areaForaM2: wa * Da * Da, areaDentroM2: Ca * Da * Da, areaM2: (wa + Ca) * Da * Da, areaForaHa: wa * Da * Da / 1e4, areaDentroHa: Ca * Da * Da / 1e4, areaHa: (wa + Ca) * Da * Da / 1e4, areaTotalHa: xa * Da * Da / 1e4, marca: ia };
}
function Y(ba, ca, da) {
da = da || {};
var ea = h(), fa = c(); if (!ea) return { ok: false, motivo: "O motor da agua (INF-H1) nao carregou." };
if (!ca || !ca.ok) return { ok: false, motivo: "Calcule o tanque antes." };
var ga = [], ha = ca.g, ia = da.chuva || {}, ja = da.material || {};
var ka;
if (!String(ia.fonte || (ia.idf && ia.idf.fonte) || "").trim()) ga.push("pendente: informe a fonte da chuva (equacao IDF da cidade ou estudo local) e do tempo de retorno");
if (i(j(ia.mmh, NaN)) && j(ia.mmh, NaN) > 0 && j(ia.duracaoMin, NaN) > 0) ka = ea.chuvaConstante(j(ia.mmh, NaN), j(ia.duracaoMin, NaN));
else {
var la = ia.idf || {};
if (!(j(la.K, NaN) > 0) || !i(j(la.a, NaN)) || !i(j(la.b, NaN)) || !(j(la.c, NaN) > 0) || !(j(ia.Tr, NaN) > 0) || !(j(ia.duracaoMin, NaN) > 0) || !(j(ia.passoMin, NaN) > 0)) ga.push("pendente: informe a chuva - IDF (K, a, b, c) com a fonte, Tr, duracao e passo (ou a intensidade constante em mm/h e a duracao)");
else { ka = ea.hietogramaBlocos({ K: Number(la.K), a: Number(la.a), b: Number(la.b), c: Number(la.c) }, Number(ia.Tr), Number(ia.duracaoMin), Number(ia.passoMin), 0.5); if (!ka.ok) return { ok: false, motivo: ka.motivo, pendencias: [] }; }
}
if (!(j(ja.n, NaN) > 0)) ga.push("pendente: informe o n de Manning do terreno com a fonte");
if (!(j(ja.cn, NaN) > 0 && j(ja.cn, NaN) <= 100)) ga.push("pendente: informe o CN do terreno (SCS) com a fonte");
if (ga.length || !ka) return { ok: false, motivo: ga[0], pendencias: ga };
var ma = ba.P.reduce(function (lb, mb) { return Math.min(lb, mb[0]); }, Infinity), na = ba.P.reduce(function (lb, mb) { return Math.min(lb, mb[1]); }, Infinity), oa = ba.P.reduce(function (lb, mb) { return Math.max(lb, mb[0]); }, -Infinity), pa = ba.P.reduce(function (lb, mb) { return Math.max(lb, mb[1]); }, -Infinity);
var qa = da.caixa || [ma, na, oa, pa], ra = j(da.dx, 1);
var sa = ha.NA, ta = ha.Zc;
var ua = function (lb, mb) { var nb = fa.cota(ba, lb, mb); return nb == null ? null : I(ha, lb, mb, nb); };
var va = function (lb, mb) { return (C(ha.C, lb, mb) && G(ha, lb, mb) < sa - 1e-9) ? 1 : 0; };
var wa = ea.montarGrade(ua, va, qa, ra, { maxCelulas: j(da.maxCelulas, 250000) });
if (!wa.ok) return { ok: false, motivo: wa.motivo, pendencias: [] };
var xa = Number(ja.n), ya = Number(ja.cn);
var za = { nx: wa.nx, nz: wa.nz, dx: wa.dx, x0: wa.x0, z0: wa.z0, zb: wa.zb, ativo: wa.ativo, mat: wa.mat, avisos: wa.avisos.slice(),
materiais: [{ nome: "terreno", n: xa, metodo: "scs", cn: ya }, { nome: "espelho d'agua (sem infiltracao)", n: xa, metodo: "scs", cn: 100 }],
chuva: { mmh: ka.mmh, passoS: ka.passoS }, bordas: { "x-": "livre", "x+": "livre", "z-": "livre", "z+": "livre" }, tFim: Math.max(ka.passoS * ka.mmh.length, j(da.tFimMin, ka.passoS * ka.mmh.length / 60 * 2) * 60), passoSaidaS: 60, sumidouros: [] };
var Aa = new Uint8Array(wa.nx * wa.nz), Ba = 0, Ca = 0, Da, Ea, Fa;
var Ga = da.extravasor || {}, Ha = j(Ga.L, NaN), Ia = i(j(Ga.cotaSoleira, NaN)) ? Number(Ga.cotaSoleira) : sa, Ja = j(Ga.Cw, NaN);
for (Ea = 0; Ea < wa.nz; Ea++) for (Da = 0; Da < wa.nx; Da++) {
Fa = Ea * wa.nx + Da; if (!wa.ativo[Fa]) continue;
var Ka = wa.x0 + (Da + 0.5) * wa.dx, La = wa.z0 + (Ea + 0.5) * wa.dx;
if (C(ha.C, Ka, La)) { Aa[Fa] = 1; if (wa.zb[Fa] < sa) { Ba += (sa - wa.zb[Fa]) * wa.dx * wa.dx; Ca++; } }
}
if (!Ca) return { ok: false, motivo: "O tanque nao cobre nenhuma celula da grade (resolucao " + wa.dx.toFixed(2) + " m grossa demais para o tanque).", pendencias: [] };
var Ma = ea.criar(za); if (!Ma.ok) return { ok: false, motivo: Ma.motivo, pendencias: Ma.pendencias || [] };
var Na = 0; for (Fa = 0; Fa < Aa.length; Fa++) if (Aa[Fa] && wa.zb[Fa] < sa) { Ma.h[Fa] = sa - wa.zb[Fa]; if (Ma.h[Fa] > Na) Na = Ma.h[Fa]; }
Ma.st.hmaxPasso = Na;
var Oa = []; for (Fa = 0; Fa < Aa.length; Fa++) if (Aa[Fa]) Oa.push(Fa);
function Pa() { var lb = 0, mb = 0, nb; for (nb = 0; nb < Oa.length; nb++) { var ob = Oa[nb]; if (Ma.h[ob] > 0.02) { lb += wa.zb[ob] + Ma.h[ob]; mb++; } } return mb ? lb / mb : sa; }
function Qa(lb) {
var mb = 0, nb, ob, pb; for (nb = 0; nb < Oa.length; nb++) { ob = Oa[nb]; pb = wa.zb[ob] + Ma.h[ob] - Ia; if (Ma.h[ob] > 0 && pb > 0) mb += Math.min(pb, Ma.h[ob]) * wa.dx * wa.dx; }
if (!(mb > 0)) return 0; var qb = Math.min(1, lb / mb);
for (nb = 0; nb < Oa.length; nb++) { ob = Oa[nb]; pb = wa.zb[ob] + Ma.h[ob] - Ia; if (Ma.h[ob] > 0 && pb > 0) Ma.h[ob] -= Math.min(pb, Ma.h[ob]) * qb; }
return mb * qb;
}
var Ra = [], Sa = 60, Ta = 4, Ua = 0, Va = Pa(), Wa = 0, Xa = za.tFim, Ya = 0, Za = 0;
while (!Ma.fim && Ua < Xa) {
Ua = Math.min(Xa, Ua + Ta); Ma.avancar(Ua, 5e6);
if (Ha > 0) { var _a = Pa() - Ia; if (_a > 0) { var $a = e().vazaoVertedor({ cota: Ia, L: Ha, Cw: i(Ja) ? Ja : undefined }, Ia + _a); Wa += Qa($a * Ta); } }
var ab = Pa(); if (ab > Va) Va = ab;
if (Ua - Ya >= Sa - 1e-9 || Ua >= Xa) { Ra.push({ t: Ua, nivel: ab, qExtravasor: (Wa - Za) / Math.max(1e-9, Ua - Ya) }); Ya = Ua; Za = Wa; }
}
var bb = 0; for (Fa = 0; Fa < Aa.length; Fa++) if (Aa[Fa]) bb += Ma.h[Fa] * wa.dx * wa.dx;
var cb = Ba, db = Ma.balanco(), eb = ka.totalMm / 1000 * Ca * wa.dx * wa.dx;
var fb = bb - cb, gb = fb + Wa, hb = gb - eb, ib = X(wa, Aa);
db.armazenadoInicial = cb; db.extravasor = Wa; db.erroRel = Math.abs(db.entrou + cb - (db.infiltrado + db.saida + db.sumidouros + Wa + db.armazenado)) / Math.max(1e-9, db.entrou + cb);
var jb = Ra.reduce(function (lb, mb) { return Math.max(lb, mb.qExtravasor); }, 0);
var kb = { ok: true, avisos: Ma.avisos.slice(), pendencias: [], dx: wa.dx, celulas: wa.nAtivas, chuvaMm: ka.totalMm, picoMmh: ka.picoMmh, duracaoMin: ka.mmh.length * ka.passoS / 60,
areaEspelhoGrade: Ca * wa.dx * wa.dx, volumeInicialGrade: cb, volumeInicialExato: ca.agua.volume, volumeFinal: bb, variacao: fb, extravasado: Wa, chuvaDiretaNoEspelho: eb, vindoDaBacia: hb,
bacia: { areaHa: (ib.areaForaM2 + v(ha.C)) / 1e4, areaForaHa: ib.areaForaHa, areaDentroHa: v(ha.C) / 1e4, areaDentroGradeHa: ib.areaDentroHa, areaDentroExataM2: v(ha.C), celulas: ib.celulas, areaTotalSimuladaHa: ib.areaTotalHa }, nivelMax: Va, cotaExtravasor: Ia, cotaCrista: ta, passaDoExtravasor: Va > Ia + 1e-3, passaDaCrista: Va > ta + 1e-6, qPicoExtravasor: jb,
balanco: db, serie: Ra, tempoSimuladoMin: Ua / 60, extravasor: Ha > 0 ? { L: Ha, cotaSoleira: Ia } : null };
if (!(Ha > 0)) kb.avisos.push("Sem extravasor informado: o nivel sobe livre ate a crista; use a aba Extravasor para dimensionar e informe a largura (L).");
if (kb.passaDaCrista) kb.avisos.push("TRANSBORDA: o nivel chegou a " + Va.toFixed(2) + " m, acima da crista (" + ta.toFixed(2) + " m).");
if (Math.abs(cb - ca.agua.volume) / Math.max(1, ca.agua.volume) > 0.05) kb.avisos.push("O volume inicial na grade (" + cb.toFixed(0) + " m3) difere do exato (" + ca.agua.volume.toFixed(0) + " m3) em mais de 5 %: use grade mais fina (resolucao " + wa.dx.toFixed(2) + " m).");
if (db.erroRel > 0.005) kb.avisos.push("Balanco de massa do motor com erro de " + (db.erroRel * 100).toFixed(2) + " %.");
kb.avisos.push("Espelho d'agua simulado sem infiltracao nem evaporacao (CN 100, n do terreno); o n e o CN do terreno sao dados informados; cantos do tanque em quina.");
return kb;
}
var Z = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], _ = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
function $(ba, ca) {
ca = ca || {};
if (!ba || !ba.ok) return { ok: false, motivo: "Calcule o tanque antes." };
var da = k(ca.evapMm).map(function (ta) { return j(ta, NaN); }), ea = k(ca.chuvaMm).map(function (ta) { return j(ta, NaN); }), fa = j(ca.infiltMmDia, NaN), ga = j(ca.abastLps, NaN), ha = [];
if (da.length !== 12 || da.some(function (ta) { return !i(ta) || ta < 0; })) ha.push("pendente: informe a evaporacao do local, mm/mes, nos 12 meses, com a fonte (dado de estacao ou estudo local)");
if (!i(fa) || fa < 0) ha.push("pendente: informe a infiltracao (permeabilidade do fundo e dos taludes), mm/dia, com a fonte (ensaio no local)");
if (ha.length) return { ok: false, motivo: ha[0], pendencias: ha };
var ia = ba.agua.espelho, ja = [], ka = { perdas: 0, ganho: 0, falta: 0 };
for (var la = 0; la < 12; la++) {
var ma = Z[la], na = (da[la] + fa * ma) / 1000 * ia, oa = i(ea[la]) ? ea[la] / 1000 * ia : 0, pa = Math.max(0, na - oa), qa = ma * 86400;
var ra = i(ga) ? ga / 1000 * qa : null;
ja.push({ mes: _[la], dias: ma, evap: da[la], chuva: i(ea[la]) ? ea[la] : null, perdasM3: na, chuvaM3: oa, faltaM3: pa, vazaoNecessariaLps: pa / qa * 1000, ofertaM3: ra, saldoM3: ra == null ? null : ra - pa });
ka.perdas += na; ka.ganho += oa; ka.falta += pa;
}
var sa = []; if (!ea.some(i)) sa.push("Sem chuva mensal informada: o balanco e o pior caso (so perdas); a chuva sobre a bacia tambem nao entra.");
if (ja.some(function (ta) { return ta.saldoM3 != null && ta.saldoM3 < 0; })) sa.push("Ha mes em que o abastecimento informado nao cobre as perdas: o NA operacional nao se mantem.");
return { ok: true, meses: ja, totais: ka, areaEspelho: ia, avisos: sa, pendencias: ["A area do espelho foi tomada constante no NA operacional; chuva sobre a bacia e escoamento de entrada nao entram."] };
}
var aa = { VERSAO: 1, CRITERIOS_EMBRAPA: p, CAMPOS_CRITERIO: r, faixaTabela3: q, montar: F, calcular: Q, nivel: L, curva: M, integrar: O,
perfil: R, retasDeCorte: S, projetoZ: I, Bz: G, Dz: H, triangulos: T, curvasProjeto: U, encher: V, extravasor: W, chuva: Y, bacia: X, balancoMensal: $,
retanguloPontos: E, deslocar: D, regiaoNivel: J, celulas: K };
a.InfTanque = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
