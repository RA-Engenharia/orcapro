/*RA:94f27ba17ee0a0bb302ee00b23ad6cc6:bde7bad5dde6edb39b20ef4f31b15c32*/
(function (a) {
"use strict";
function b(ca, da) {
if (a[ca]) return a[ca];
if (typeof require === "function") { try { return require(da); } catch (ea) {} }
return null;
}
function c(ca, da) { if (ca == null || ca === "") return da; var ea = Number(ca); return isFinite(ea) ? ea : da; }
function d(ca) { return typeof ca === "number" && isFinite(ca); }
function e(ca) { return Math.round(ca * 10000) / 10000; }
function f(ca) { return Math.round(ca * 1e6) / 1e6; }
function g(ca) { return Array.isArray(ca) ? ca : []; }
function h(ca) { return ca == null ? ca : JSON.parse(JSON.stringify(ca)); }
function i(ca) { return String(Math.round(ca * 1000) / 10).replace(".", ","); }
function j(ca, da) { try { Object.defineProperty(ca, "_exato", { value: da, enumerable: false, configurable: true, writable: true }); } catch (ea) {} return ca; }
function k() { return b("BimArq", "./bimarq.js"); }
function l() { return b("PerfisAco", "./perfisaco.js"); }
function m(ca, da, ea) { return [ca, da, ea]; }
function n(ca, da) { return [ca[0] + da[0], ca[1] + da[1], ca[2] + da[2]]; }
function o(ca, da) { return [ca[0] * da, ca[1] * da, ca[2] * da]; }
function p(ca, da) { return ca[0] * da[0] + ca[1] * da[1] + ca[2] * da[2]; }
function q(ca, da) { return [ca[1] * da[2] - ca[2] * da[1], ca[2] * da[0] - ca[0] * da[2], ca[0] * da[1] - ca[1] * da[0]]; }
function r(ca) { var da = Math.sqrt(p(ca, ca)); return da > 1e-12 ? o(ca, 1 / da) : [0, 1, 0]; }
var s = 1 / 3;
function t(ca) {
var da = k(); if (!da) return null;
var ea = da.secao(ca); if (!ea.ok) return null;
var fa = ca, ga = function (Sa) { return c(fa[Sa], NaN); }, ha = fa.forma, ia = { A: ea.area };
if (ha === "ret") {
var ja = ga("b"), ka = ga("h"), la = Math.max(ja, ka), ma = Math.min(ja, ka);
ia.Ix = ja * ka * ka * ka / 12; ia.Iy = ka * ja * ja * ja / 12; ia.Wx = ja * ka * ka / 6; ia.Wy = ka * ja * ja / 6; ia.Zx = ja * ka * ka / 4; ia.Zy = ka * ja * ja / 4;
ia.J = la * ma * ma * ma * (1 / 3 - 0.21 * (ma / la) * (1 - Math.pow(ma, 4) / (12 * Math.pow(la, 4))));
} else if (ha === "circ") {
var na = ga("d"); ia.Ix = ia.Iy = Math.PI * Math.pow(na, 4) / 64; ia.Wx = ia.Wy = Math.PI * na * na * na / 32; ia.Zx = ia.Zy = na * na * na / 6; ia.J = Math.PI * Math.pow(na, 4) / 32;
} else if (ha === "I" || ha === "U") {
var oa = ga("d"), pa = ga("bf"), qa = ga("tw"), ra = ga("tf"), sa = oa - 2 * ra;
var ta = Math.max(0, c(fa.r, 0)), ua = 1 - Math.PI / 4, va = ha === "I" ? 4 : 2, wa = ua * ta * ta, xa = oa / 2 - ra - 0.2234 * ta;
ia.Ix = (pa * oa * oa * oa - (pa - qa) * sa * sa * sa) / 12 + va * wa * xa * xa; ia.Wx = 2 * ia.Ix / oa;
ia.Zx = pa * ra * (oa - ra) + qa * sa * sa / 4 + va * wa * xa;
ia.J = s * (2 * pa * ra * ra * ra + (oa - ra) * qa * qa * qa);
if (ha === "I") {
var ya = qa / 2 + 0.2234 * ta;
ia.Iy = (2 * ra * pa * pa * pa + sa * qa * qa * qa) / 12 + 4 * wa * ya * ya; ia.Wy = 2 * ia.Iy / pa; ia.Zy = ra * pa * pa / 2 + sa * qa * qa / 4 + 4 * wa * ya;
}
else {
var za = pa * ra, Aa = sa * qa, Ba = 2 * za + Aa, Ca = (2 * za * pa / 2 + Aa * qa / 2) / Ba;
ia.Iy = 2 * (ra * pa * pa * pa / 12 + za * (pa / 2 - Ca) * (pa / 2 - Ca)) + (sa * qa * qa * qa / 12 + Aa * (qa / 2 - Ca) * (qa / 2 - Ca));
ia.Wy = ia.Iy / (pa - Ca); ia.Zy = null; ia.xc = Ca;
ia.Iy = null; ia.Wy = null;
}
} else if (ha === "L") {
var Da = ga("a"), Ea = ga("b"), Fa = ga("t"), Ga = Ea * Fa, Ha = Fa * (Da - Fa), Ia = Ga + Ha;
var Ja = (Ga * Ea / 2 + Ha * Fa / 2) / Ia, Ka = (Ga * Fa / 2 + Ha * (Fa + (Da - Fa) / 2)) / Ia;
ia.Ix = Ea * Fa * Fa * Fa / 12 + Ga * (Fa / 2 - Ka) * (Fa / 2 - Ka) + Fa * Math.pow(Da - Fa, 3) / 12 + Ha * Math.pow(Fa + (Da - Fa) / 2 - Ka, 2);
ia.Iy = Fa * Ea * Ea * Ea / 12 + Ga * (Ea / 2 - Ja) * (Ea / 2 - Ja) + (Da - Fa) * Fa * Fa * Fa / 12 + Ha * (Fa / 2 - Ja) * (Fa / 2 - Ja);
ia.Wx = ia.Ix / (Da - Ka); ia.Wy = ia.Iy / (Ea - Ja); ia.Zx = null; ia.Zy = null; ia.J = s * (Da + Ea - Fa) * Fa * Fa * Fa; ia.xc = Ja; ia.yc = Ka;
} else if (ha === "tubo-ret") {
var La = ga("b"), Ma = ga("h"), Na = ga("t"), Oa = La - 2 * Na, Pa = Ma - 2 * Na;
ia.Ix = (La * Ma * Ma * Ma - Oa * Pa * Pa * Pa) / 12; ia.Iy = (Ma * La * La * La - Pa * Oa * Oa * Oa) / 12; ia.Wx = 2 * ia.Ix / Ma; ia.Wy = 2 * ia.Iy / La;
ia.Zx = (La * Ma * Ma - Oa * Pa * Pa) / 4; ia.Zy = (Ma * La * La - Pa * Oa * Oa) / 4;
ia.J = 2 * Na * Math.pow(La - Na, 2) * Math.pow(Ma - Na, 2) / ((La - Na) + (Ma - Na));
} else if (ha === "tubo-circ") {
var Qa = ga("D"), Ra = Qa - 2 * ga("t");
ia.Ix = ia.Iy = Math.PI * (Math.pow(Qa, 4) - Math.pow(Ra, 4)) / 64; ia.Wx = ia.Wy = 2 * ia.Ix / Qa; ia.Zx = ia.Zy = (Qa * Qa * Qa - Ra * Ra * Ra) / 6; ia.J = 2 * ia.Ix;
}
return ia;
}
var u = { A: 1e4, Ix: 1e8, Iy: 1e8, Wx: 1e6, Wy: 1e6, Zx: 1e6, Zy: 1e6, J: 1e8 };
var v = { A: 1 / 100, Ix: 1e-4, Iy: 1e-4, Wx: 1e-3, Wy: 1e-3, Zx: 1e-3, Zy: 1e-3, J: 1e-4 };
var w = {};
function x(ca, da) {
if (!ca || !ca.forma) return { ok: false, motivo: "sem perfil" };
var ea = JSON.stringify([ca, da || ""]);
if (w[ea]) return h(w[ea]);
var fa = t(ca), ga = l(), ha = ca.cat && ga ? ga.obter(ca.cat) : null;
if (!fa && !ha) return { ok: false, motivo: "seção inválida" };
var ia = { ok: true, origem: {}, nome: ha ? ha.nome : null, fabricante: ha ? (ha.fabricante || "AISC") : null, fonte: ha ? ha.fonte : "Calculado pela RA da geometria da seção (seção de paredes retas; no I, com os raios de concordância)" };
Object.keys(u).forEach(function (ma) {
if (ha && d(ha[ma])) { ia[ma] = e(ha[ma] * v[ma]); ia.origem[ma] = "catalogo"; return; }
if (fa && d(fa[ma])) { ia[ma] = e(fa[ma] * u[ma]); ia.origem[ma] = "calculado"; return; }
ia[ma] = null;
});
var ja = k(), ka = ja && ja.MATERIAIS && ja.MATERIAIS[da], la = ka && ka.rho ? ka.rho : null;
if (ha && d(ha.massa)) { ia.peso = ha.massa; ia.origem.peso = "catalogo"; }
else if (la && fa) { ia.peso = e(fa.A * la); ia.origem.peso = "calculado"; }
else ia.peso = null;
if (ha && Object.keys(ia.origem).some(function (ma) { return ia.origem[ma] === "calculado"; }))
ia.fonte += " · " + Object.keys(ia.origem).filter(function (ma) { return ia.origem[ma] === "calculado"; }).join(", ") + " calculados pela RA da geometria (a tabela não traz)";
w[ea] = h(ia);
return ia;
}
var y = [["origem", "Origem"], ["esquerda", "Esquerda"], ["centro", "Centro"], ["direita", "Direita"]];
var z = [["topo", "Topo"], ["centro", "Centro"], ["origem", "Origem"], ["inferior", "Inferior"]];
var A = ["justY", "justZ", "despY", "despZ", "dIni", "dFim", "extIni", "extFim"];
var B = ["estilo", "topoDx", "topoDz", "moveComEixos"];
var C = [["vertical", "Vertical"], ["inclinado", "Inclinado - Conduzido por ponto final"]];
var D = { "inclinado - pontos finais controlados": "inclinado" };
function E(ca, da, ea) {
var fa = String(da == null ? "" : da).toLowerCase();
for (var ga = 0; ga < ca.length; ga++) if (ca[ga][0] === fa || ca[ga][1].toLowerCase() === fa) return ca[ga][0];
if (ca === C && D[fa]) return D[fa];
return ea;
}
function F(ca, da) { for (var ea = 0; ea < ca.length; ea++) if (ca[ea][0] === da) return ca[ea][1]; return ca[0][1]; }
function G(ca) { return !!ca && A.some(function (da) { return ca[da] != null; }); }
function H(ca) { return !!ca && ca.estilo === "inclinado" && (Math.abs(c(ca.topoDx, 0)) > 1e-6 || Math.abs(c(ca.topoDz, 0)) > 1e-6); }
function I(ca, da) {
var ea = Math.cos(c(ca.rotY, 0)), fa = Math.sin(c(ca.rotY, 0)), ga = c(ca.comprimento, 0);
var ha = ca.topoViga != null ? c(ca.topoViga, 0) : c(ca.cy, 0) + c(ca.altura, 0) / 2;
var ia = ha + c(ca.dIni, 0), ja = ha + c(ca.dFim, 0), ka = ja - ia, la = Math.sqrt(ga * ga + ka * ka), ma = la > 0 ? ga / la : 1, na = la > 0 ? ka / la : 0;
var oa = [ea * ma, na, -fa * ma], pa = [fa, 0, ea], qa = [-ea * na, ma, fa * na];
var ra = E(y, ca.justY, "origem"), sa = E(z, ca.justZ, "topo"), ta = da ? da.larg : c(ca.espessura, 0), ua = da ? da.alt : c(ca.altura, 0);
var va = (ra === "esquerda" ? ta / 2 : (ra === "direita" ? -ta / 2 : 0)) - c(ca.despY, 0);
var wa = (sa === "topo" ? -ua / 2 : (sa === "inferior" ? ua / 2 : 0)) + c(ca.despZ, 0);
var xa = n(n([c(ca.cx, 0), (ia + ja) / 2, c(ca.cz, 0)], o(pa, va)), o(qa, wa));
var ya = -la / 2 + c(ca.recuoIni, 0) / ma - c(ca.extIni, 0), za = la / 2 - c(ca.recuoFim, 0) / ma + c(ca.extFim, 0);
return { C: xa, T: oa, W: pa, N: qa, s0: ya, s1: za, Lax: la, Lc: Math.max(0.01, za - ya), y0: ia, y1: ja, a0: va, b0: wa, cos: ma, jy: ra, jz: sa };
}
function J(ca, da, ea) {
if (!ca || !da || !da.ok) return ca;
if (ca.tipo === "viga" && G(ca)) {
var fa = I(ca, da), ga = fa.Lc, ha = (ea && ea.forma && da.forma === "ret") ? (2 * da.alt + da.larg) : da.perimetro;
ca.cy = e(fa.C[1]);
ca.volume = f(da.area * ga); ca.comprimentoViga = e(ga); ca.area = f(ha * ga); ca.areaForma = ca.area;
j(ca, { volume: da.area * ga, comprimentoViga: ga, area: ha * ga, perimetroSecao: da.perimetro, massa: ea && ea.rho ? da.area * ga * ea.rho : null });
} else if (ca.tipo === "pilar" && H(ca)) {
var ia = L(ca, da), ja = ia.Lax;
ca.volume = f(da.area * ja); ca.comprimentoPilar = e(ja); ca.areaForma = f(da.perimetro * ja);
j(ca, { area: da.area, volume: da.area * ja, comprimentoPilar: ja, perimetroSecao: da.perimetro, areaForma: da.perimetro * ja, massa: ea && ea.rho ? da.area * ja * ea.rho : null });
}
return ca;
}
function K(ca, da) {
if (!G(ca)) return null;
var ea = I(ca, da);
return { z0: ea.s0, z1: ea.s1, mapa: function (fa, ga, ha) { return n(n(n(ea.C, o(ea.T, ha)), o(ea.W, fa)), o(ea.N, ga)); } };
}
function L(ca, da) {
var ea = c(ca.altura, 0), fa = ca.basePilar != null ? c(ca.basePilar, 0) : c(ca.cy, 0) - ea / 2;
var ga = [c(ca.cx, 0), fa, c(ca.cz, 0)], ha = H(ca) ? c(ca.topoDx, 0) : 0, ia = H(ca) ? c(ca.topoDz, 0) : 0;
var ja = [ha, ea, ia], ka = Math.sqrt(p(ja, ja)), la = r(ja);
var ma = Math.cos(c(ca.rotY, 0)), na = Math.sin(c(ca.rotY, 0)), oa = [ma, 0, -na];
var pa = r(n(oa, o(la, -p(oa, la)))), qa = q(pa, la);
return { B: ga, T: la, U: pa, V: qa, Lax: ka };
}
function M(ca, da) {
if (!H(ca)) return null;
var ea = L(ca, da);
return { z0: 0, z1: ea.Lax, mapa: function (fa, ga, ha) { return n(n(n(ea.B, o(ea.T, ha)), o(ea.U, fa)), o(ea.V, ga)); } };
}
function N(ca, da) {
var ea = [c(ca.cx, 0), c(ca.cz, 0)], fa = [];
g(da).forEach(function (ka) {
var la = c(ka.x1, 0) - c(ka.x0, 0), ma = c(ka.z1, 0) - c(ka.z0, 0), na = Math.sqrt(la * la + ma * ma); if (!(na > 1e-6)) return;
var oa = la / na, pa = ma / na, qa = (ea[0] - c(ka.x0, 0)) * (-pa) + (ea[1] - c(ka.z0, 0)) * oa;
fa.push({ e: ka, u: [oa, pa], d: qa });
});
if (fa.length < 2) return "";
fa.sort(function (ka, la) { return Math.abs(ka.d) - Math.abs(la.d); });
var ga = fa[0], ha = null;
for (var ia = 1; ia < fa.length; ia++) if (Math.abs(ga.u[0] * fa[ia].u[1] - ga.u[1] * fa[ia].u[0]) > 0.2) { ha = fa[ia]; break; }
if (!ha) return "";
var ja = [ga, ha].sort(function (ka, la) { var ma = /^\d/.test(String(ka.e.nome)), na = /^\d/.test(String(la.e.nome)); return ma === na ? 0 : (ma ? 1 : -1); });
return ja.map(function (ka) { var la = Math.round(ka.d * 1000); return String(ka.e.nome) + (Math.abs(ka.d) > 0.0005 ? "(" + la + ")" : ""); }).join("-");
}
function O(ca, da, ea, fa, ga) {
var ha = c(ca.x1, 0) - c(ca.x0, 0), ia = c(ca.z1, 0) - c(ca.z0, 0), ja = Math.sqrt(ha * ha + ia * ia), ka = 0;
if (!(ja > 1e-6) || !(Math.abs(da) + Math.abs(ea) > 1e-9)) return 0;
var la = -ia / ja, ma = ha / ja, na = da * la + ea * ma, oa = na * la, pa = na * ma, qa = k();
if (Math.abs(na) < 1e-9) return 0;
g(ga).forEach(function (ra) {
var sa = fa[ra]; if (!sa || sa.tipo !== "pilar" || sa.moveComEixos === false) return;
var ta = (c(sa.cx, 0) - c(ca.x0, 0)) * la + (c(sa.cz, 0) - c(ca.z0, 0)) * ma;
if (Math.abs(ta) > 0.001) return;
sa.cx = e(c(sa.cx, 0) + oa); sa.cz = e(c(sa.cz, 0) + pa);
if (sa.b2 && qa && qa.transladar) qa.transladar(sa, oa, pa);
ka++;
});
return ka;
}
function P(ca, da, ea) {
ea = ea || {};
var fa = [c(ca && (ca.x != null ? ca.x : ca[0]), NaN), c(ca && (ca.z != null ? ca.z : ca[1]), NaN)], ga = [c(da && (da.x != null ? da.x : da[0]), NaN), c(da && (da.z != null ? da.z : da[1]), NaN)];
if (!d(fa[0]) || !d(fa[1]) || !d(ga[0]) || !d(ga[1])) return { ok: false, motivo: "Pontos inválidos." };
var ha = Math.sqrt((ga[0] - fa[0]) * (ga[0] - fa[0]) + (ga[1] - fa[1]) * (ga[1] - fa[1])), ia = c(ea.altura, ha / 6), ja = Math.round(c(ea.paineis, 6)), ka = c(ea.base, 0);
var la = ea.tipo === "paralela" ? "paralela" : "tesoura";
if (!(ha >= 1 && ha <= 40)) return { ok: false, motivo: "Vão da treliça entre 1 e 40 m." };
if (!(ia >= 0.2 && ia <= 10)) return { ok: false, motivo: "Altura da treliça entre 0,20 e 10 m." };
if (!(ja >= 2 && ja <= 40) || ja % 2) return { ok: false, motivo: "Número de painéis par, entre 2 e 40." };
var ma = [(ga[0] - fa[0]) / ha, (ga[1] - fa[1]) / ha];
function na(Ca, Da) { return { x: f(fa[0] + ma[0] * Ca), y: f(ka + Da), z: f(fa[1] + ma[1] * Ca) }; }
function oa(Ca) { return la === "paralela" ? ia : ia * (1 - Math.abs(2 * Ca / ha - 1)); }
var pa = [], qa = ha / ja;
function ra(Ca, Da, Ea) { pa.push({ papel: Ca, a: Da, b: Ea }); }
for (var sa = 0; sa < ja; sa++) ra("Banzo inferior", na(sa * qa, 0), na((sa + 1) * qa, 0));
if (la === "paralela") { for (var ta = 0; ta < ja; ta++) ra("Banzo superior", na(ta * qa, ia), na((ta + 1) * qa, ia)); }
else { ra("Banzo superior", na(0, 0), na(ha / 2, ia)); ra("Banzo superior", na(ha / 2, ia), na(ha, 0)); }
for (var ua = (la === "paralela" ? 0 : 1); ua <= (la === "paralela" ? ja : ja - 1); ua++) { var va = ua * qa; if (oa(va) >= 0.15) ra("Montante", na(va, 0), na(va, oa(va))); }
for (var wa = 0; wa < ja; wa++) {
var xa = wa * qa, ya = (wa + 1) * qa, za = (wa + 0.5) < ja / 2;
if (la === "tesoura" && (wa === 0 || wa === ja - 1)) continue;
if (la === "tesoura") { if (za) ra("Diagonal", na(xa, oa(xa)), na(ya, 0)); else ra("Diagonal", na(xa, 0), na(ya, oa(ya))); }
else { if (za) ra("Diagonal", na(xa, ia), na(ya, 0)); else ra("Diagonal", na(xa, 0), na(ya, ia)); }
}
var Aa = 0, Ba = {};
pa.forEach(function (Ca) { var Da = Math.sqrt(Math.pow(Ca.b.x - Ca.a.x, 2) + Math.pow(Ca.b.y - Ca.a.y, 2) + Math.pow(Ca.b.z - Ca.a.z, 2)); Ca.comprimento = f(Da); Aa += Da; Ba[Ca.papel] = e((Ba[Ca.papel] || 0) + Da); });
return { ok: true, tipo: la, vao: e(ha), altura: e(ia), paineis: ja, barras: pa, comprimento: e(Aa), porPapel: Ba };
}
function Q(ca, da, ea, fa) {
var ga = k(), ha = P(ca, da, ea); if (!ha.ok || !ga || typeof fa !== "function") return ha.ok ? { ok: false, motivo: "Motor do modelador não carregado." } : ha;
ea = ea || {};
var ia = ea.banzo || { b: 0.06, h: 0.16 }, ja = ea.alma || ia, ka = String(ea.id || fa()), la = [], ma = 0, na = [(ha.barras[0].b.x - ha.barras[0].a.x), (ha.barras[0].b.z - ha.barras[0].a.z)];
ha.barras.forEach(function (oa) {
var pa = oa.papel === "Banzo inferior" || oa.papel === "Banzo superior" ? ia : ja, qa = { forma: "ret", b: c(pa.b, 0.06), h: c(pa.h, 0.16) }, ra;
if (oa.papel === "Montante") {
ra = ga.pilarPerfil([oa.a.x, oa.a.z], { perfil: qa, material: "madeira", base: oa.a.y, altura: oa.b.y - oa.a.y, rotY: Math.atan2(-na[1], na[0]), nivelId: ea.nivelId != null ? ea.nivelId : null });
} else {
ra = ga.vigaPerfil([oa.a.x, oa.a.z], [oa.b.x, oa.b.z], { perfil: qa, material: "madeira", topo: oa.a.y, nivelId: ea.nivelId != null ? ea.nivelId : null });
if (ra) { ra.justZ = "centro"; if (Math.abs(oa.b.y - oa.a.y) > 1e-6) ra.dFim = f(oa.b.y - oa.a.y); ga.recalcPeca(ra); }
}
if (!ra) { ma++; return; }
ra.trelica = { id: ka, papel: oa.papel };
la.push({ op: "criar", id: String(fa()), caixa: ga.paraOp(ra) });
});
if (!la.length) return { ok: false, motivo: "Nenhuma barra válida." };
return { ok: true, trelica: ha, falhas: ma, op: { op: "lote", id: String(fa()), origem: "trelica", ops: la } };
}
function R(ca, da) {
if (!ca || !da || typeof da !== "object") return false;
var ea = false, fa = ca.tipo === "viga" ? A : (ca.tipo === "pilar" ? B : []);
Object.keys(da).forEach(function (ga) {
if (fa.indexOf(ga) < 0) return;
var ha = da[ga];
if (ha === null || ha === "") { delete ca[ga]; ea = true; return; }
if (ga === "justY") { ca.justY = E(y, ha, "origem"); if (ca.justY === "origem") delete ca.justY; ea = true; return; }
if (ga === "justZ") { ca.justZ = E(z, ha, "topo"); if (ca.justZ === "topo") delete ca.justZ; ea = true; return; }
if (ga === "estilo") { ca.estilo = E(C, ha, "vertical"); if (ca.estilo === "vertical") delete ca.estilo; ea = true; return; }
if (ga === "moveComEixos") { if (ha === false || ha === "Não" || ha === "nao") ca.moveComEixos = false; else delete ca.moveComEixos; ea = true; return; }
var ia = Number(ha); if (!isFinite(ia) || Math.abs(ia) > 30) return;
ca[ga] = f(ia); ea = true;
});
return ea;
}
var S = {
fonte: "ABNT NBR 9050:2020 (em vigor, com a Emenda 1:2021) — limites a CONFERIR no texto da norma (não está na biblioteca de normas da RA)",
faixas: [{ iMax: 5.0, hMax: 1.50, rotulo: "até 5 % (1:20)" }, { iMax: 6.25, hMax: 1.00, rotulo: "de 5 % a 6,25 % (1:16)" }, { iMax: 8.33, hMax: 0.80, rotulo: "de 6,25 % a 8,33 % (1:12)" }],
larguraMin: 1.20, larguraRecomendada: 1.50, patamarMin: 1.20, patamarRecomendado: 1.50, percursoMax: 50, corrimaos: [0.92, 0.70]
};
function T(ca, da) {
da = da || {};
ca = c(ca, 0);
var ea = c(da.inclinacao, 8.33), fa = c(da.largura, 1.20), ga = c(da.patamar, 1.50), ha = [], ia = [];
if (!(ca >= 0.02 && ca <= 6)) return { ok: false, motivo: "Desnível da rampa entre 0,02 e 6 m." };
if (!(ea >= 0.5)) return { ok: false, motivo: "Inclinação mínima de 0,5 %." };
var ja = null; for (var ka = 0; ka < S.faixas.length; ka++) if (ea <= S.faixas[ka].iMax + 1e-9) { ja = S.faixas[ka]; break; }
if (!ja && da.reforma) { ja = ea <= 10 + 1e-9 ? { iMax: 10, hMax: 0.20, rotulo: "reforma, de 8,33 % a 10 %", segMax: 4 } : (ea <= 12.5 + 1e-9 ? { iMax: 12.5, hMax: 0.075, rotulo: "reforma, de 10 % a 12,5 %", segMax: 1 } : null); }
if (!ja) return { ok: false, motivo: "Inclinação de " + String(ea).replace(".", ",") + " % passa de 8,33 % (1:12): a NBR 9050 não admite rampa nova acima disso (reforma: conferir a exceção na norma)." };
var la = ea / 100, ma = Math.max(1, Math.round(c(da.segmentosMin, 1)), Math.ceil(ca / ja.hMax - 1e-9)), na = ca / ma, oa = na / la;
if (ja.segMax && ma > ja.segMax) return { ok: false, motivo: "Na reforma, " + ja.rotulo.replace("reforma, ", "") + " vence no máximo " + i(ja.hMax * ja.segMax) + " cm; aqui são " + i(ca) + " cm. Use inclinação menor." };
while (oa > S.percursoMax + 1e-9 && ma < 200) { ma++; na = ca / ma; oa = na / la; }
if (fa < S.larguraMin - 1e-9) ha.push("Largura de " + i(fa) + " cm abaixo da mínima admissível de " + i(S.larguraMin) + " cm (NBR 9050 — conferir).");
else if (fa < S.larguraRecomendada - 1e-9) ha.push("Largura de " + i(fa) + " cm: a recomendável é " + i(S.larguraRecomendada) + " cm (NBR 9050 — conferir).");
if (ma > 1 && ga < S.patamarMin - 1e-9) ha.push("Patamar de " + i(ga) + " cm abaixo do mínimo de " + i(S.patamarMin) + " cm (NBR 9050 — conferir).");
ia.push("Limites da NBR 9050:2020 a conferir no texto da norma (inclinação × desnível do segmento " + ja.rotulo + ": até " + i(ja.hMax) + " cm por segmento; patamar a cada 50 m).");
return { ok: true, inclinacao: e(ea), faixa: ja.rotulo, hMax: ja.hMax, segmentos: ma, h: f(na), comprimentoSegmento: f(oa), largura: fa, patamar: ga, avisos: ha, conferir: ia, fonte: S.fonte };
}
function U(ca, da, ea) {
var fa = da / ca, ga = ea * Math.sqrt(1 + fa * fa), ha = ga / fa, ia, ja;
if (da - ga > 1e-6 && ha < ca - 1e-6) { ia = [[0, 0], [ca, da], [ca, da - ga], [ha, 0]]; ja = Math.sqrt((ca - ha) * (ca - ha) + (da - ga) * (da - ga)); }
else { ia = [[0, 0], [ca, da], [ca, 0]]; ja = ca; }
return { pts: ia, fundo: ja };
}
function V(ca) { var da = 0; for (var ea = 0; ea < ca.length; ea++) { var fa = ca[ea], ga = ca[(ea + 1) % ca.length]; da += fa[0] * ga[1] - ga[0] * fa[1]; } return Math.abs(da) / 2; }
function W(ca) {
ca = h(ca || {});
if (!d(Number(ca.x)) || !d(Number(ca.z)) || !d(Number(ca.ang))) return null;
var da = c(ca.largura, 1.20), ea = c(ca.espessura, 0.12), fa = c(ca.base, 0), ga = c(ca.desnivel, 0);
if (!(da >= 0.8 && da <= 6) || !(ea >= 0.06 && ea <= 0.4)) return null;
var ha = T(ga, { inclinacao: ca.inclinacao, largura: da, patamar: ca.patamar, reforma: ca.reforma, segmentosMin: ca.forma === "L" ? 2 : 1 });
if (!ha.ok) return null;
var ia = ca.forma === "U" || ca.forma === "L" || ca.forma === "curva" ? ca.forma : "reta", ja = ia === "curva" ? Math.max(1, c(ca.raio, 3)) : 0, ka = ca.giro === "esquerda" ? -1 : 1, la = ia === "U" ? Math.max(0, Math.min(3, c(ca.vao, 0))) : 0;
var ma = ha.segmentos, na = ha.h, oa = ha.comprimentoSegmento, pa = ha.patamar;
var qa = [Math.cos(Number(ca.ang)), Math.sin(Number(ca.ang))], ra = [-qa[1], qa[0]];
var sa = [], ta = [], ua = 0, va = 0, wa = 0, xa = 0, ya = 0, za = 0, Aa = {};
var Ba = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function Ca(tb, ub, vb) { if (tb < Ba.x0) Ba.x0 = tb; if (tb > Ba.x1) Ba.x1 = tb; if (vb < Ba.z0) Ba.z0 = vb; if (vb > Ba.z1) Ba.z1 = vb; if (ub < Ba.y0) Ba.y0 = ub; if (ub > Ba.y1) Ba.y1 = ub; }
var Da = [Number(ca.x), Number(ca.z)], Ea = qa.slice(), Fa = 0.05, Ga = da / 2 - Fa;
function Ha(tb, ub, vb, wb) { var xb = [-wb[1], wb[0]]; return [tb[0] + ub * wb[0] + vb * xb[0], tb[1] + ub * wb[1] + vb * xb[1]]; }
function Ia(tb, ub) { return { x: f(tb[0]), y: f(ub), z: f(tb[1]) }; }
var Ja = ia === "L" ? Math.max(1, Math.min(ma - 1, Math.round(c(ca.viraEm, 0)) || Math.ceil(ma / 2))) : 0, Ka = ia === "curva" ? (a.EscadaFormas || (typeof require === "function" ? (function () { try { return require("./escadaformas.js"); } catch (tb) { return null; } })() : null)) : null;
if (ia === "curva" && !Ka) return null;
if (ia === "curva") {
var La = ja + da / 2, Ma = [Da[0] + ka * La * ra[0], Da[1] + ka * La * ra[1]], Na = [-ka * ra[0], -ka * ra[1]], Oa = 0, Pa = function (tb, ub) { return [Ma[0] + tb * (Math.cos(ub) * Na[0] + Math.sin(ub) * qa[0]), Ma[1] + tb * (Math.cos(ub) * Na[1] + Math.sin(ub) * qa[1])]; };
Aa = { externo: [], interno: [] };
var Qa = function (tb, ub, vb, wb) { var xb = Math.max(2, Math.ceil((ub - tb) / 0.12)), yb; for (yb = 0; yb <= xb; yb++) { var zb = yb / xb, Ab = tb + (ub - tb) * zb, Bb = vb + (wb - vb) * zb; [["externo", ja + da - Fa], ["interno", ja + Fa]].forEach(function (Cb) { var Db = Ia(Pa(Cb[1], Ab), Bb), Eb = Aa[Cb[0]], Fb = Eb[Eb.length - 1]; if (!Fb || Math.abs(Fb.x - Db.x) + Math.abs(Fb.z - Db.z) > 1e-6) Eb.push(Db); }); [ja, ja + da].forEach(function (Cb) { var Db = Pa(Cb, Ab); Ca(Db[0], Bb, Db[1]); Ca(Db[0], Math.max(fa, Bb - ea), Db[1]); }); } };
for (var Ra = 0; Ra < ma; Ra++) {
var Sa = fa + Ra * na, Ta = oa / La, Ua = Ka.malhaRampa({ C: Ma, ex: Na, ey: qa, ri: ja, re: ja + da, a0: Oa, ang: Ta, y0: Sa, y1: Sa + na, t: ea }), Va = Pa(La, Oa), Wa = Math.abs(Ka.volumeMalha(Ua));
sa.push({ perfil: [], malha: Ua, curvo: true, a0: f(Oa), da: f(Ta), largura: da, x: f(Va[0]), z: f(Va[1]), ang: f(Math.atan2(Math.cos(Oa) * qa[1] - Math.sin(Oa) * Na[1], Math.cos(Oa) * qa[0] - Math.sin(Oa) * Na[0])), y: f(Sa), seg: Ra + 1, area: f(Wa / da), volume: f(Wa) });
ua += Wa; va += Math.sqrt(oa * oa + na * na) * da; wa += oa * da; xa += oa * da; ya += 2 * Wa / da; za += oa; Qa(Oa, Oa + Ta, Sa, Sa + na); Oa += Ta;
if (Ra === ma - 1) break;
var Xa = pa / La, Ya = Math.max(2, Math.ceil(Xa / 0.09)), Za = [], _a; for (_a = 0; _a <= Ya; _a++) Za.push(Pa(ja + da, Oa + Xa * _a / Ya)); for (_a = Ya; _a >= 0; _a--) Za.push(Pa(ja, Oa + Xa * _a / Ya));
var $a = V(Za); ta.push({ pts: Za.map(function (tb) { return { x: f(tb[0]), z: f(tb[1]) }; }), y0: f(Sa + na - ea), y1: f(Sa + na) }); ua += $a * ea; va += $a; wa += $a; xa += $a; za += pa; Qa(Oa, Oa + Xa, Sa + na, Sa + na); Oa += Xa;
}
ha.raio = ja; ha.centro = { x: f(Ma[0]), z: f(Ma[1]) }; ha.ex = Na; ha.ey = qa.slice(); ha.inclinacaoInterna = e(ha.inclinacao * La / ja);
if (ja < 3 - 1e-9) ha.avisos.push("Raio interno de " + i(ja) + " cm: o mínimo na rampa em curva é 300 cm (NBR 9050, 6.6.2.4).");
if (ha.inclinacaoInterna > 8.33 + 0.005) ha.avisos.push("Na borda de dentro da curva a inclinação chega a " + String(Math.round(ha.inclinacaoInterna * 100) / 100).replace(".", ",") + " %: a rampa em curva admite até 8,33 % (NBR 9050, 6.6.2.4).");
}
for (var ab = 0; ab < ma && ia !== "curva"; ab++) {
var bb = fa + ab * na, cb = U(oa, na, ea), db = V(cb.pts), eb = [-Ea[1], Ea[0]];
sa.push({ perfil: cb.pts.map(function (tb) { return { u: f(tb[0]), y: f(tb[1]) }; }), largura: da, x: f(Da[0]), z: f(Da[1]), ang: f(Math.atan2(Ea[1], Ea[0])), y: f(bb), seg: ab + 1, area: f(db) });
ua += db * da; ya += 2 * db; xa += da * cb.fundo; va += Math.sqrt(oa * oa + na * na) * da; wa += oa * da; za += oa;
cb.pts.forEach(function (tb) { [-da / 2, da / 2].forEach(function (ub) { Ca(Da[0] + tb[0] * Ea[0] + ub * eb[0], bb + tb[1], Da[1] + tb[0] * Ea[1] + ub * eb[1]); }); });
var fb = Ha(Da, oa, 0, Ea);
Aa["s" + (ab + 1) + "d"] = [Ia(Ha(Da, 0, Ga, Ea), bb), Ia(Ha(Da, oa, Ga, Ea), bb + na)];
Aa["s" + (ab + 1) + "e"] = [Ia(Ha(Da, 0, -Ga, Ea), bb), Ia(Ha(Da, oa, -Ga, Ea), bb + na)];
if (ab === ma - 1) break;
var gb = bb + na, hb;
if (ia === "L" && ab + 1 === Ja) {
var ib = Math.max(da, S.patamarMin), jb = [-Ea[1], Ea[0]], kb = [ka * jb[0], ka * jb[1]], lb = Ha(fb, ib / 2, 0, Ea);
hb = [Ha(fb, 0, -da / 2, Ea), Ha(fb, ib, -da / 2, Ea), Ha(fb, ib, da / 2, Ea), Ha(fb, 0, da / 2, Ea)];
var mb = ka > 0 ? "e" : "d", nb = ka > 0 ? -1 : 1;
Aa["s" + (ab + 1) + mb].push(Ia(Ha(fb, ib - Fa, nb * Ga, Ea), gb), Ia(Ha(fb, ib - Fa, -nb * da / 2, Ea), gb));
za += ib; Da = [lb[0] + da / 2 * kb[0], lb[1] + da / 2 * kb[1]]; Ea = kb;
} else if (ia === "reta" || ia === "L") {
hb = [Ha(fb, 0, -da / 2, Ea), Ha(fb, pa, -da / 2, Ea), Ha(fb, pa, da / 2, Ea), Ha(fb, 0, da / 2, Ea)];
za += pa;
Aa["s" + (ab + 1) + "d"].push(Ia(Ha(fb, pa, Ga, Ea), gb));
Aa["s" + (ab + 1) + "e"].push(Ia(Ha(fb, pa, -Ga, Ea), gb));
Da = Ha(fb, pa, 0, Ea);
} else {
var ob = -ka * da / 2, pb = ka * (da + la + da / 2);
hb = [Ha(fb, 0, Math.min(ob, pb), Ea), Ha(fb, pa, Math.min(ob, pb), Ea), Ha(fb, pa, Math.max(ob, pb), Ea), Ha(fb, 0, Math.max(ob, pb), Ea)];
za += pa + da + la;
Da = Ha(fb, 0, ka * (da + la), Ea); Ea = [-Ea[0], -Ea[1]];
}
var qb = V(hb);
ta.push({ pts: hb.map(function (tb) { return { x: f(tb[0]), z: f(tb[1]) }; }), y0: f(gb - ea), y1: f(gb) });
ua += qb * ea; va += qb; wa += qb; xa += qb;
hb.forEach(function (tb) { Ca(tb[0], gb - ea, tb[1]); Ca(tb[0], gb, tb[1]); });
}
if (ia === "reta" && ma > 1) {
var rb = function (tb) { var ub = []; for (var vb = 1; vb <= ma; vb++) Aa["s" + vb + tb].forEach(function (wb) { var xb = ub[ub.length - 1]; if (!xb || Math.abs(xb.x - wb.x) + Math.abs(xb.y - wb.y) + Math.abs(xb.z - wb.z) > 1e-6) ub.push(wb); }); return ub; };
Aa = { direita: rb("d"), esquerda: rb("e") };
} else if (ia === "reta") Aa = { direita: Aa.s1d, esquerda: Aa.s1e };
var sb = {
tipo: "rampa", ifc: "IFCRAMP", b2: 1,
cx: f((Ba.x0 + Ba.x1) / 2), cz: f((Ba.z0 + Ba.z1) / 2), cy: f((Ba.y0 + Ba.y1) / 2),
comprimento: f(Math.max(0.01, Ba.x1 - Ba.x0)), espessura: f(Math.max(0.01, Ba.z1 - Ba.z0)), altura: f(Math.max(0.01, Ba.y1 - Ba.y0)), rotY: 0,
rampa: { par: { x: Number(ca.x), z: Number(ca.z), ang: Number(ca.ang), base: fa, desnivel: ga, largura: da, inclinacao: ha.inclinacao, espessura: ea, patamar: pa, forma: ia, giro: ka < 0 ? "esquerda" : "direita", guarda: ca.guarda === "um" || ca.guarda === "nenhum" ? ca.guarda : "dois" },
calc: ha, lances: sa, patamares: ta, caminhos: Aa },
area: e(va), volume: f(ua),
medidas: { volume: f(ua), area: e(va), areaProjecao: e(wa), areaForma: e(xa + ya), comprimento: e(za), un: 1, segmentos: ma }
};
if (ia === "U") sb.rampa.par.vao = f(la);
if (ia === "L" && ca.viraEm != null) sb.rampa.par.viraEm = Ja;
if (ia === "curva") sb.rampa.par.raio = f(ja);
["material", "reforma", "modelo"].forEach(function (tb) { if (ca[tb] && ca[tb] !== "concreto") sb.rampa.par[tb] = ca[tb]; });
if (ca.material === "aco") {
ua = va * 0.00635; sb.volume = f(ua); sb.medidas.volume = f(ua); sb.medidas.areaForma = 0; sb.medidas.massaChapa = e(ua * 7850);
}
j(sb, { area: va, volume: ua, medidas: { volume: ua, area: va, areaProjecao: wa, areaForma: xa + ya, comprimento: za } });
if (ca.nivelId != null) sb.nivelId = String(ca.nivelId);
return sb;
}
function X(ca) {
var da = W(ca && ca.rampa && ca.rampa.par);
if (!da) { ca.avisos = ["rampa com parâmetros inválidos"]; return ca; }
Object.keys(da).forEach(function (ea) { ca[ea] = da[ea]; });
j(ca, da._exato || null);
return ca;
}
function Y(ca, da, ea) {
var fa = k(); if (!ca || !fa || typeof da !== "function") return null;
ea = ea || {};
var ga = String(da()), ha = [{ op: "criar", id: ga, caixa: Z(ca) }], ia = ea.guarda || ca.rampa.par.guarda || "dois";
if (ia !== "nenhum") {
var ja = Object.keys(ca.rampa.caminhos), ka = ia === "um" ? ja.filter(function (la) { return la === "direita" || /^s\d+d$/.test(la); }) : ja;
ka.forEach(function (la) {
var ma = fa.guarda(ca.rampa.caminhos[la], { altura: ea.altura || 1.10, espac: ea.espac || 1.20, c1Altura: S.corrimaos[0], c2Altura: S.corrimaos[1] });
if (!ma) return;
ma.guarda.host = { id: ga, lado: la, ordem: ja.indexOf(la) };
if (ca.nivelId != null) ma.nivelId = ca.nivelId;
ha.push({ op: "criar", id: String(da()), caixa: fa.paraOp(ma) });
});
}
return { op: "lote", id: String(da()), origem: "rampa", ops: ha };
}
function Z(ca) {
var da = h(ca);
if (da.rampa) da.rampa = { par: da.rampa.par };
delete da.marcaLocal;
return da;
}
var _ = ["desnivel", "largura", "inclinacao", "espessura", "patamar", "forma", "giro", "vao", "guarda", "base", "viraEm", "raio", "material", "reforma"];
function $(ca, da) {
if (!ca || ca.tipo !== "rampa" || !ca.rampa || !da) return false;
var ea = false;
Object.keys(da).forEach(function (fa) {
if (_.indexOf(fa) < 0) return;
var ga = da[fa];
if (fa === "forma") ga = /curva/i.test(String(ga)) ? "curva" : (/em l\b|^l$/i.test(String(ga)) ? "L" : (/u/i.test(String(ga)) ? "U" : "reta"));
ca.rampa.par[fa] = ga; ea = true;
});
return ea;
}
function aa(ca) {
var da = g(ca && ca.eixos);
g(ca && ca.caixas).forEach(function (ea) {
if (!ea || ea.tipo !== "pilar") return;
if (da.length >= 2) { var fa = N(ea, da); if (fa) ea.marcaLocal = fa; else delete ea.marcaLocal; }
else delete ea.marcaLocal;
});
return ca;
}
var ba = {
JUST_Y: y, JUST_Z: z, ESTILOS_PILAR: C, CAMPOS_VIGA: A, CAMPOS_PILAR: B, CAMPOS_RAMPA: _, NBR9050: S,
idDe: E, rotuloDe: F, temViga: G, inclinado: H,
geomProps: t, propsSecao: x,
geomViga: I, geomPilar: L, posPeca: J, malhaViga: K, malhaPilar: M,
marcaLocalizacao: N, eixoMoveu: O, trelica: P, opsTrelica: Q, ajustar: R,
rampaCalc: T, rampa: W, recalcRampa: X, opsRampa: Y, paraOp: Z, ajustarRampa: $,
fimDerivar: aa
};
a.BimEstrut = ba;
if (typeof module !== "undefined" && module.exports) module.exports = ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
