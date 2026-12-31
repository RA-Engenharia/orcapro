/*RA:582ad118e9d7aead77973708a5eee831:b2f7ec541e4d5da2c597a0746aab3752*/
(function (a) {
"use strict";
function b(aa, ba) { if (a[aa]) return a[aa]; if (typeof require === "function") { try { return require(ba); } catch (ca) {} } return null; }
function c() { return b("InfPonteDados", "./infpontedados.js"); }
function d() { return b("InfPonteCarga", "./infpontecarga.js"); }
function e(aa) { return Array.isArray(aa) ? aa : []; }
function f(aa) { return aa == null ? "" : String(aa); }
function g(aa) { return typeof aa === "number" && isFinite(aa); }
function h(aa, ba) { if (aa == null || aa === "") return ba; var ca = Number(String(aa).replace(",", ".")); return isFinite(ca) ? ca : ba; }
function i(aa) { return Math.round(aa * 1e3) / 1e3; }
function j(aa) { return Math.round(aa * 1e4) / 1e4; }
function k(aa) { return Math.round(aa * 100) / 100; }
var l = 192 * 1024, m = ["infPonte", "infPonteApagar"], n = 900, o = 12, p = ["vigas", "laje", "mista"];
function q(aa) { return !!aa && typeof aa.op === "string" && m.indexOf(aa.op) >= 0; }
function r(aa) { if (!g(aa)) return "?"; var ba = Math.floor(aa / 20 + 1e-9), ca = aa - ba * 20; return ba + "+" + (ca < 10 ? "0" : "") + ca.toFixed(2).replace(".", ","); }
var s = {
secao: { larguraPista: 8, nFaixas: 2, passeioEsq: 0, passeioDir: 0, barreira: "newjersey", barreiraLarg: 0.4, barreiraAlt: 0.8, decl: 2, ePav: 0.08, hLaje: 0.2, balanco: 1.2, nLong: 4, espac: 0, nTransvInter: 1, transvB: 0.25, transvH: 0, hPasseio: 0.2, guardaAlt: 1.1, guardaPasso: 2 },
viga: { h: 0, bs: 0.7, ts: 0.12, bi: 0.5, ti: 0.15, tw: 0.2 },
laje: { h: 0 },
apoio: { a: 0.3, b: 0.4, t: 0.04, afast: 0.25 },
junta: { abertura: 0.05 },
encontro: { bT: 0.8, eCortina: 0.3, alaComp: 3, alaEsp: 0.3, ltr: 4, eTr: 0.25, embut: 1 },
pilar: { forma: "circular", D: 1, nPil: 0, bT: 1, hT: 1, balancoTrav: 0.9, embut: 1 },
gabarito: { tipo: "nenhum", cota: null, folga: null, fonte: "" },
premissas: { gammaC: 25, gammaAco: 77.8, gammaPav: 24, recap: 2, precast: true, agrupar: false, cia: true, nFaixasCNF: 0 },
arm: { fck: 35, fyk: 500, caa: 3, controleRigoroso: false, modeloCis: "I", theta: 30, tMeses: 70, t0Meses: 1, kConcLaje: 1, lajeBef: 0 },
obra: { dataIni: "", diasSemana: 5, diasCanteiro: 0, diasFundApoio: 0, prodEncontro: 0, prodPilar: 0, prodAparelho: 0, prodPremold: 0, prodLanc: 0, prodTransv: 0, prodLaje: 0, prodBarreira: 0, prodPav: 0, prodJunta: 0, diasCura: 0, diasAterro: 0, diasDesmob: 0, guindRaio: 0, guindCap: 0, pistas: 0, larguraPista: 0 }
};
var t = {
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
var v = { h: 0, bs: 0.35, ts: 0.025, bi: 0.45, ti: 0.032, tw: 0.0125 };
function w(aa, ba) { aa = aa || {}; if (ba !== "mista") return x(aa, "viga"); var ca = {}; Object.keys(v).forEach(function (da) { ca[da] = aa[da] != null && aa[da] !== "" ? aa[da] : v[da]; }); return x(ca, "viga"); }
function x(aa, ba) {
aa = aa || {}; var ca = s[ba], da = t[ba] || {}, ea = {};
Object.keys(ca).forEach(function (fa) {
var ga = ca[fa], ha = aa[fa];
if (typeof ga === "number") { var ia = h(ha, NaN); if (!g(ia)) ia = ga; if (da[fa]) ia = Math.min(da[fa][1], Math.max(da[fa][0], ia)); ea[fa] = j(ia); }
else if (typeof ga === "boolean") ea[fa] = ha == null ? ga : (ha === true || ha === "true" || ha === "sim");
else if (fa === "barreira") ea[fa] = ["newjersey", "guardacorpo", "nenhuma"].indexOf(ha) >= 0 ? ha : ga;
else if (fa === "forma") ea[fa] = ha === "retangular" ? "retangular" : "circular";
else ea[fa] = ha == null ? ga : f(ha).slice(0, 200);
});
return ea;
}
function y(aa, ba, ca, da) { var ea = [], fa = e(aa), ga, ha; for (ga = 0; ga + ba - 1 < fa.length && ea.length < ca * ba; ga += ba) { var ia = []; for (ha = 0; ha < ba; ha++) { var ja = h(fa[ga + ha], NaN); if (!g(ja)) { ia = null; break; } ia.push(ja); } if (ia) ia.forEach(function (ka) { ea.push(da === 4 ? j(ka) : i(ka)); }); } return ea; }
function z(aa) {
aa = aa || {}; if (aa.id == null) return null;
var ba = y(aa.trecho, 4, n, 3), ca = e(aa.vaos).map(function (ma) { return h(ma, NaN); }).filter(function (ma) { return g(ma) && ma >= 2 && ma <= 200; }).slice(0, o).map(i), da = h(aa.sIni, NaN);
if (ba.length < 8 || !ca.length || !g(da)) return null;
var ea = { op: "infPonte", id: String(aa.id), tipo: p.indexOf(aa.tipo) >= 0 ? aa.tipo : "vigas", sIni: i(da), trecho: ba, vaos: ca };
if (f(aa.nome)) ea.nome = f(aa.nome).slice(0, 80);
if (aa.eixoId != null && aa.eixoId !== "") ea.eixoId = String(aa.eixoId).slice(0, 120);
var fa = y(aa.terr, 2, n, 3); if (fa.length >= 4) ea.terr = fa;
ea.secao = x(aa.secao, "secao"); ea.viga = w(aa.viga, ea.tipo); ea.laje = x(aa.laje, "laje"); ea.apoio = x(aa.apoio, "apoio"); ea.junta = x(aa.junta, "junta");
ea.encontro = x(aa.encontro, "encontro"); ea.pilar = x(aa.pilar, "pilar"); ea.premissas = x(aa.premissas, "premissas"); ea.arm = x(aa.arm, "arm"); ea.obra = x(aa.obra, "obra");
var ga = aa.gabarito || {}, ha = { tipo: ["agua", "via"].indexOf(ga.tipo) >= 0 ? ga.tipo : "nenhum", fonte: f(ga.fonte).slice(0, 200) }; var ia = h(ga.cota, NaN), ja = h(ga.folga, NaN); if (g(ia)) ha.cota = i(ia); if (g(ja)) ha.folga = i(ja); ea.gabarito = ha;
if (e(aa.cotasBase).length) ea.cotasBase = e(aa.cotasBase).slice(0, o + 1).map(function (ma) { var na = h(ma, NaN); return g(na) ? i(na) : null; });
var ka = aa.carga; if (ka && typeof ka === "object") { var la = {}; ["P", "entreRodas", "entreEixos", "faixaLarg", "faixaComp", "pPista", "pPasseio", "ciaValor", "ciaDist", "civConstante"].forEach(function (ma) { var na = h(ka[ma], NaN); if (g(na)) la[ma] = j(na); }); if (ka.majorarPasseio === false || ka.majorarPasseio === "false") la.majorarPasseio = false; if (Object.keys(la).length) ea.carga = la; }
return ea;
}
function A(aa) { return { op: "infPonteApagar", id: "ap" + String(aa) + "-" + Date.now().toString(36), alvo: String(aa) }; }
function B(aa) {
if (!q(aa)) return undefined;
var ba; try { ba = JSON.stringify(aa).length; } catch (ca) { return false; }
if (ba > l || aa.id == null) return false;
if (aa.op === "infPonteApagar") return aa.alvo != null;
if (!Array.isArray(aa.trecho) || aa.trecho.length < 8 || aa.trecho.length % 4 || aa.trecho.length > n * 4 || aa.trecho.some(function (ca) { return !g(ca) || Math.abs(ca) > 1e7; })) return false;
if (!Array.isArray(aa.vaos) || !aa.vaos.length || aa.vaos.length > o || aa.vaos.some(function (ca) { return !g(ca) || ca < 2 || ca > 200; })) return false;
if (!g(aa.sIni) || p.indexOf(aa.tipo) < 0) return false;
if (aa.terr != null && (!Array.isArray(aa.terr) || aa.terr.length % 2 || aa.terr.length > n * 2)) return false;
if (aa.nome != null && (typeof aa.nome !== "string" || aa.nome.length > 80)) return false;
return true;
}
function C(aa) {
var ba = {}, ca = [];
e(aa).forEach(function (ea) {
if (!ea || typeof ea.op !== "string") return;
if (ea.op === "infPonte" && ea.id != null) { if (!ba[ea.id]) ca.push(String(ea.id)); ba[ea.id] = ea; }
else if (ea.op === "infPonteApagar" && ea.alvo != null) { delete ba[ea.alvo]; ca = ca.filter(function (fa) { return fa !== String(ea.alvo); }); }
});
var da = {}; return ca.filter(function (ea) { if (da[ea] || !ba[ea]) return false; da[ea] = 1; return true; }).map(function (ea) { return ba[ea]; });
}
function D(aa) {
var ba = h(aa.s0, 0), ca = h(aa.s1, ba + 50), da = h(aa.az, 0), ea = h(aa.x0, 0), fa = h(aa.z0, 0), ga = h(aa.y0, 0), ha = h(aa.i, 0), ia = Math.max(0.5, h(aa.passo, 2.5)), ja = Math.max(1, Math.ceil((ca - ba) / ia)), ka, la = [];
for (ka = 0; ka <= ja; ka++) { var ma = ba + (ca - ba) * ka / ja, na = ma - ba; la.push(i(ma), i(ea + Math.sin(da) * na), i(fa - Math.cos(da) * na), i(ga + ha * na)); }
return la;
}
function E(aa) {
var ba = [], ca = [], da = [], ea = [], fa; for (fa = 0; fa + 3 < aa.length; fa += 4) { ba.push(aa[fa]); ca.push(aa[fa + 1]); da.push(aa[fa + 2]); ea.push(aa[fa + 3]); }
var ga = ba.length, ha = { S: ba, X: ca, Z: da, Y: ea, n: ga, s0: ba[0], s1: ba[ga - 1] };
function ia(ka) { var la = 0, ma = ga - 2; if (ka <= ba[0]) return 0; if (ka >= ba[ga - 1]) return ga - 2; while (la < ma) { var na = (la + ma + 1) >> 1; if (ba[na] <= ka) la = na; else ma = na - 1; } return la; }
function ja(ka) { var la = Math.sqrt(Math.pow(ca[ka + 1] - ca[ka], 2) + Math.pow(da[ka + 1] - da[ka], 2)) || 1; return [(ca[ka + 1] - ca[ka]) / la, (da[ka + 1] - da[ka]) / la]; }
ha.ponto = function (ka, la, ma) {
var na = ia(ka), oa = ja(na), pa = (ka - ba[na]) / ((ba[na + 1] - ba[na]) || 1), qa = ca[na] + (ca[na + 1] - ca[na]) * pa, ra = da[na] + (da[na + 1] - da[na]) * pa, sa = ea[na] + (ea[na + 1] - ea[na]) * pa;
return [qa + la * (-oa[1]), sa + (ma || 0), ra + la * oa[0]];
};
ha.greide = function (ka) { var la = ia(ka), ma = (ka - ba[la]) / ((ba[la + 1] - ba[la]) || 1); return ea[la] + (ea[la + 1] - ea[la]) * ma; };
ha.azimute = function (ka) { var la = ja(ia(ka)); return Math.atan2(la[0], -la[1]); };
return ha;
}
function F(aa, ba) {
var ca = e(aa), da = ca.length / 2, ea; if (da < 1) return null; if (da === 1) return ca[1];
if (ba <= ca[0]) return ca[1]; if (ba >= ca[(da - 1) * 2]) return ca[(da - 1) * 2 + 1];
for (ea = 0; ea + 1 < da; ea++) if (ba >= ca[ea * 2] && ba <= ca[ea * 2 + 2]) { var fa = (ba - ca[ea * 2]) / ((ca[ea * 2 + 2] - ca[ea * 2]) || 1); return ca[ea * 2 + 1] + (ca[ea * 2 + 3] - ca[ea * 2 + 1]) * fa; }
return null;
}
function G(aa, ba, ca) { var da = Math.max(1, Math.ceil((ba - aa) / (ca || 3))), ea = [], fa; for (fa = 0; fa <= da; fa++) ea.push(aa + (ba - aa) * fa / da); return ea; }
function H(aa) { var ba = 0, ca; for (ca = 0; ca < aa.length; ca++) { var da = aa[(ca + 1) % aa.length]; ba += aa[ca][0] * da[1] - da[0] * aa[ca][1]; } return Math.abs(ba) / 2; }
function I(aa) { var ba = 0, ca; for (ca = 0; ca < aa.length; ca++) { var da = aa[(ca + 1) % aa.length]; ba += Math.sqrt(Math.pow(da[0] - aa[ca][0], 2) + Math.pow(da[1] - aa[ca][1], 2)); } return ba; }
function J(aa, ba, ca) {
var da = aa.h - aa.ts - aa.ti;
return [[ba - aa.bs / 2, ca], [ba + aa.bs / 2, ca], [ba + aa.bs / 2, ca - aa.ts], [ba + aa.tw / 2, ca - aa.ts], [ba + aa.tw / 2, ca - aa.ts - da], [ba + aa.bi / 2, ca - aa.ts - da], [ba + aa.bi / 2, ca - aa.h], [ba - aa.bi / 2, ca - aa.h], [ba - aa.bi / 2, ca - aa.ts - da], [ba - aa.tw / 2, ca - aa.ts - da], [ba - aa.tw / 2, ca - aa.ts], [ba - aa.bs / 2, ca - aa.ts]];
}
function K(aa, ba, ca) {
var da = Math.min(aa.bs, ca), ea = Math.min(aa.bi, ca), fa = Math.max(0, da - aa.tw) * Math.min(ba, aa.ts), ga = Math.max(0, ea - aa.tw) * Math.max(0, Math.min(ba, aa.h) - (aa.h - aa.ti));
return fa + ga;
}
function L(aa, ba, ca) { var da = aa; return [[0, -ca], [da, -ca], [da, 0.08], [da * 0.75, 0.33], [Math.min(0.18, da * 0.45), ba], [0, ba]]; }
function M(aa) {
var ba = aa.length, ca = [], da, ea = 0; for (da = 0; da < ba; da++) ca.push(da); for (da = 0; da < ba; da++) { var fa = aa[da], ga = aa[(da + 1) % ba]; ea += fa[0] * ga[1] - ga[0] * fa[1]; } if (ea < 0) ca.reverse();
var ha = [], ia = 0;
function ja(va, wa, xa) { return (wa[0] - va[0]) * (xa[1] - va[1]) - (wa[1] - va[1]) * (xa[0] - va[0]); }
function ka(va, wa, xa, ya) { return ja(wa, xa, va) >= -1e-12 && ja(xa, ya, va) >= -1e-12 && ja(ya, wa, va) >= -1e-12; }
while (ca.length > 3 && ia++ < 800) {
var la = false;
for (da = 0; da < ca.length; da++) {
var ma = ca[(da + ca.length - 1) % ca.length], na = ca[da], oa = ca[(da + 1) % ca.length], pa = aa[ma], qa = aa[na], ra = aa[oa];
if (ja(pa, qa, ra) <= 1e-12) continue;
var sa = true, ta; for (ta = 0; ta < ca.length; ta++) { var ua = ca[ta]; if (ua === ma || ua === na || ua === oa) continue; if (ka(aa[ua], pa, qa, ra)) { sa = false; break; } }
if (sa) { ha.push([ma, na, oa]); ca.splice(da, 1); la = true; break; }
}
if (!la) break;
}
if (ca.length === 3) ha.push([ca[0], ca[1], ca[2]]); return ha;
}
function N(aa) {
var ba = { tipo: aa.tipo, secao: x(aa.secao, "secao"), viga: w(aa.viga, aa.tipo), laje: x(aa.laje, "laje"), apoio: x(aa.apoio, "apoio"), junta: x(aa.junta, "junta"), encontro: x(aa.encontro, "encontro"), pilar: x(aa.pilar, "pilar"), premissas: x(aa.premissas, "premissas"), arm: x(aa.arm, "arm"), obra: x(aa.obra, "obra"), gabarito: aa.gabarito || { tipo: "nenhum" } };
var ca = 0; e(aa.vaos).forEach(function (ea) { if (ea > ca) ca = ea; });
ba.sug = {}; ba.auto = [];
if (!(ba.viga.h > 0)) { var da = aa.tipo === "mista" ? 20 : 15; ba.viga.h = k(Math.max(0.6, Math.round(ca / da / 0.05) * 0.05)); ba.auto.push("altura da viga = L/" + da + " (regra prática do projetista, não normativa): " + ba.viga.h.toFixed(2).replace(".", ",") + " m"); }
if (!(ba.laje.h > 0) && aa.tipo === "laje") { ba.laje.h = k(Math.max(0.3, Math.round(ca / 20 / 0.05) * 0.05)); ba.auto.push("espessura da laje maciça = L/20 (regra prática do projetista, não normativa): " + ba.laje.h.toFixed(2).replace(".", ",") + " m"); }
if (!(ba.secao.transvH > 0)) ba.secao.transvH = k(ba.viga.h * 0.8);
if (!(ba.laje.h > 0)) ba.laje.h = k(Math.max(0.3, Math.round(ca / 20 / 0.05) * 0.05));
if (!(ba.pilar.nPil > 0)) ba.pilar.nPil = ba.secao.larguraPista >= 6 ? 2 : 1;
return ba;
}
function O(aa) {
var ba = aa.secao, ca = ba.barreira === "nenhuma" ? 0 : (ba.barreira === "guardacorpo" ? 0.3 : ba.barreiraLarg), da = ba.passeioEsq, ea = ba.passeioDir, fa = ba.larguraPista, ga = da + ca + fa + ca + ea, ha = -ga / 2, ia = ga / 2;
var ja = [ha + da + ca, ia - ea - ca], ka = []; if (da > 0) ka.push([ha, ha + da]); if (ea > 0) ka.push([ia - ea, ia]);
var la = ba.decl / 100, ma = ba.ePav, na = aa.tipo === "laje" ? aa.laje.h : ba.hLaje, oa = aa.tipo === "laje" ? 1 : Math.max(2, Math.round(ba.nLong)), pa = [], qa = ba.balanco, ra, sa, ta = [];
if (oa === 1) { pa = [0]; ra = 0; qa = ga / 2; }
else {
if (ba.espac > 0) { ra = ba.espac; qa = (ga - (oa - 1) * ra) / 2; } else { ra = (ga - 2 * qa) / (oa - 1); }
if (qa < 0.2) { ta.push("As longarinas (" + oa + " × " + k(ra) + " m) não cabem na largura de " + k(ga) + " m: o balanço da laje ficou " + k(qa) + " m."); }
for (sa = 0; sa < oa; sa++) pa.push(-ga / 2 + qa + sa * ra);
}
function ua(wa) { return -la * Math.abs(wa); }
function va(wa) { return ua(wa) - ma; }
return { B: ga, xL: ha, xR: ia, wb: ca, pista: ja, passeios: ka, Bp: fa, n: oa, xs: pa, esp: ra, balanco: qa, dec: la, ePav: ma, hL: na, hPav: ua, hLajeTopo: va, avisos: ta };
}
function P(aa) {
var ba = aa.xL, ca = aa.xR, da = aa.hLajeTopo, ea = aa.hL;
return [[ba, da(ba)], [0, da(0)], [ca, da(ca)], [ca, da(ca) - ea], [0, da(0) - ea], [ba, da(ba) - ea]];
}
function Q(aa) { var ba = aa.pista[0], ca = aa.pista[1], da = aa.hPav, ea = aa.hLajeTopo; return [[ba, da(ba)], [0, da(0)], [ca, da(ca)], [ca, ea(ca)], [0, ea(0)], [ba, ea(ba)]]; }
function R(aa, ba) { return K(aa.viga, aa.secao.transvH, ba.esp); }
function S(aa, ba) { return aa != null && g(Number(aa)) ? Number(aa).toFixed(ba).replace(".", ",") : "pendente"; }
function T(aa) {
var ba = c(), ca = d(), da = N(aa), ea = E(aa.trecho), fa = O(da), ga = da.premissas, ha = aa.tipo;
var ia = { tipo: "ponte", id: String(aa.id), nome: f(aa.nome) || "Ponte", ok: true, op: aa, avisos: fa.avisos.slice(), pendencias: [], premissasAuto: da.auto.slice() };
var ja = aa.vaos.length, ka = [aa.sIni], la, ma;
for (la = 0; la < ja; la++) ka.push(ka[la] + aa.vaos[la]);
var na = da.junta.abertura, oa = da.apoio.afast, pa = da.apoio.t, qa = fa.B;
if (ka[0] < ea.s0 - 1e-6 || ka[ja] > ea.s1 + 1e-6) ia.avisos.push("O trecho do eixo (" + r(ea.s0) + " a " + r(ea.s1) + ") não cobre a ponte (" + r(ka[0]) + " a " + r(ka[ja]) + "): as pontas foram prolongadas em reta.");
var ra = da.encontro, sa = ka[0] - ra.bT / 2 - ra.ltr;
if (ra.ltr > 0 && (sa < ea.s0 - 1e-6 || ka[ja] + ra.bT / 2 + ra.ltr > ea.s1 + 1e-6)) ia.avisos.push("O trecho do eixo termina antes do fim da laje de transição: ela e as alas foram prolongadas em reta.");
var ta = ha === "laje" ? 0 : da.viga.h, ua = function (Mb) { return ea.greide(Mb) - fa.ePav; };
function va(Mb) { return fa.hLajeTopo(Mb) - fa.hL - ta; }
var wa = ha === "laje" ? [fa.xR] : [fa.xs[0], fa.xs[fa.xs.length - 1]], xa = Math.min.apply(null, wa.map(va).concat([va(0)]));
var ya = [], za = e(aa.cotasBase);
for (la = 0; la <= ja; la++) {
var Aa = ka[la], Ba = ea.greide(Aa), Ca = (la === 0 || la === ja) ? "encontro" : "pilar", Da = Ba + xa - pa, Ea = null, Fa = F(aa.terr, Aa), Ga = za[la];
var Ha = Ca === "encontro" ? ra.embut : da.pilar.embut;
if (g(Ga)) Ea = Ga; else if (Fa != null) Ea = Fa - Ha;
var Ia = Ea != null ? Da - Ea : null;
var Ja = { k: la, tipo: Ca, s: Aa, estaca: r(Aa), yGreide: Ba, capTopo: Da, base: Ea, terreno: Fa, altura: Ia, aparelhos: 0, dirFundo: la === 0 ? -1 : (la === ja ? 1 : 0) };
if (Ea == null) ia.pendencias.push("pendente: cota da base do " + (Ca === "encontro" ? "encontro " : "pilar ") + (la === 0 ? "inicial" : (la === ja ? "final" : la)) + " (sem perfil do terreno sob o eixo; informe a cota da base).");
else if (Ia < 0.3) ia.avisos.push("Apoio " + la + ": a base (" + S(Ea, 2) + ") fica a menos de 0,30 m do topo da travessa (" + S(Da, 2) + ").");
ya.push(Ja);
}
var Ka = [], La = ha === "laje" ? 0 : fa.n * 2;
for (la = 0; la < ja; la++) {
var Ma = aa.vaos[la], Na = Ma - 2 * oa, Oa = Ma - na, Pa = ka[la] + na / 2, Qa = ka[la + 1] - na / 2;
if (Na < 1) ia.avisos.push("Vão " + (la + 1) + ": o vão teórico (" + S(Na, 2) + " m) ficou menor que 1 m com o afastamento dos aparelhos de " + S(oa, 2) + " m.");
var Ra = ea.greide(Pa) + xa, Sa = ea.greide(Qa) + xa, Ta = Infinity; G(Pa, Qa, 2).forEach(function (Mb) { var Nb = ea.greide(Mb) + xa; if (Nb < Ta) Ta = Nb; });
Ka.push({ k: la, n: la + 1, s0: Pa, s1: Qa, sApoio0: ka[la], sApoio1: ka[la + 1], L: Ma, Lt: Na, Lv: Oa, yGreide0: ea.greide(ka[la]), yGreide1: ea.greide(ka[la + 1]), yFundoMin: Ta, estaca0: r(ka[la]), estaca1: r(ka[la + 1]) });
}
ya.forEach(function (Mb) { var Nb = (Mb.k > 0 ? 1 : 0) + (Mb.k < ja ? 1 : 0); Mb.aparelhos = Nb * (ha === "laje" ? 2 : fa.n); });
var Ua = H(P(fa)), Va = H(Q(fa)), Wa = ha === "laje" ? 0 : H(J(da.viga, 0, 0)), Xa = J(da.viga, 0, 0);
var Ya = da.secao.barreira === "newjersey" ? L(fa.wb, da.secao.barreiraAlt, fa.ePav) : (da.secao.barreira === "guardacorpo" ? [[0, -fa.ePav], [fa.wb, -fa.ePav], [fa.wb, 0.25], [0, 0.25]] : null);
var Za = Ya ? H(Ya) : 0;
var _a = fa.passeios.reduce(function (Mb, Nb) { return Mb + (Nb[1] - Nb[0]) * (da.secao.hPasseio + fa.ePav); }, 0);
var $a = ha === "mista";
var ab = ba.COMB, bb = ga.gammaC, cb = ga.gammaPav, db = function (Mb) { return ga.agrupar ? ab.gAgrupado.valor : ab[Mb].valor; };
var eb = fa.xs, fb = fa.n, gb = { xs: eb, pista: fa.pista, passeios: fa.passeios }, hb = ca.courbonModelo(eb);
var ib = function (Mb, Nb) { return eb.map(function (Ob, Pb) { var Qb = ca.coefCourbon(hb, Pb); return Qb.a + Qb.b * (Mb + Nb) / 2; }); };
function jb(Mb) { return ca.courbon(eb, Mb); }
var kb = [];
if (ha !== "laje") {
var lb = eb.map(function (Mb, Nb) { var Ob = Nb === 0 ? Mb - fa.xL : (Mb - eb[Nb - 1]) / 2, Pb = Nb === fb - 1 ? fa.xR - Mb : (eb[Nb + 1] - Mb) / 2; return Ob + Pb; });
kb.push({ nome: $a ? "Longarina de aço" : "Longarina " + (ga.precast ? "pré-moldada" : "moldada no local"), g: eb.map(function () { return Wa * ($a ? ga.gammaAco : bb); }), gamma: $a ? db("gAco") : (ga.precast ? db("gPreMoldado") : db("gMoldadoLocal")) });
kb.push({ nome: "Laje do tabuleiro (faixa tributária)", g: eb.map(function (Mb, Nb) { return fa.hL * lb[Nb] * bb; }), gamma: db("gMoldadoLocal") });
var mb = da.secao.transvB * (da.secao.transvH * Math.max(0, fa.esp - da.viga.tw) - R(da, fa)) * (fb - 1), nb = 2 + da.secao.nTransvInter;
kb.push({ nome: "Transversinas (média no vão)", g: eb.map(function (Mb, Nb) { return 0; }), gamma: db("gMoldadoLocal"), _vol: mb, _n: nb });
} else {
kb.push({ nome: "Laje maciça (largura total)", g: [Ua * bb], gamma: db("gMoldadoLocal") });
}
var ob = (Va * cb + ga.recap * fa.Bp);
kb.push({ nome: "Pavimento + recapeamento (Courbon)", g: ha === "laje" ? [ob] : ib(fa.pista[0], fa.pista[1]).map(function (Mb) { return Mb * ob; }), gamma: db("gConstrutivos") });
if (Za > 0) {
var pb = fa.xL + da.secao.passeioEsq + fa.wb / 2, qb = fa.xR - da.secao.passeioDir - fa.wb / 2;
var rb = Za * bb, sb = jb(pb), tb = jb(qb);
kb.push({ nome: "Barreiras (2) (Courbon)", g: ha === "laje" ? [2 * rb] : eb.map(function (Mb, Nb) { return rb * (sb[Nb] + tb[Nb]); }), gamma: db("gMoldadoLocal") });
}
if (fa.passeios.length) {
var ub = fa.passeios.map(function (Mb) { return { area: (Mb[1] - Mb[0]) * (da.secao.hPasseio + fa.ePav), cx: (Mb[0] + Mb[1]) / 2 }; });
kb.push({ nome: "Passeios (Courbon)", g: ha === "laje" ? [ub.reduce(function (Mb, Nb) { return Mb + Nb.area * bb; }, 0)] : eb.map(function (Mb, Nb) { return ub.reduce(function (Ob, Pb) { return Ob + Pb.area * bb * jb(Pb.cx)[Nb]; }, 0); }), gamma: db("gMoldadoLocal") });
}
if (ha !== "laje") {
var vb = Math.min.apply(null, Ka.map(function (Mb) { return Mb.Lt; }));
if (vb / fa.B < 2) ia.avisos.push("Courbon fora da faixa de validade: o vão teórico (" + S(vb, 2) + " m) é menos de 2 vezes a largura do tabuleiro (" + S(fa.B, 2) + " m; Lt/B = " + S(vb / fa.B, 2) + "). Com o tabuleiro largo para o vão a distribuição transversal real difere da de Courbon (não conservador em geral): confira por grelha ou Guyon-Massonnet (critério usual da literatura, não conferido contra a norma).");
if (!(da.secao.nTransvInter >= 1)) ia.avisos.push("Courbon sem transversina intermediária: o método supõe rigidez transversal infinita (transversinas); só com as de apoio a distribuição pode ser menos favorável que a calculada. Informe ao menos uma transversina intermediária ou confira por grelha.");
}
var wb = ga.nFaixasCNF > 0 ? Math.round(ga.nFaixasCNF) : Math.round(da.secao.nFaixas), xb = ca.cnf(wb), yb = aa.carga || {};
var zb = "concreto";
var Ab = { xs: eb, pista: fa.pista, passeios: fa.passeios }, Bb = ca.tremTipoTodas(Ab, yb), Cb = {};
var Db = Ka.map(function (Mb) {
var Nb = i(Mb.Lt) + "|" + Mb.k; var Ob = Math.max(0.5, Mb.Lt), Pb = ca.civ(Ob, yb), Qb = [], Rb, Sb = Math.max(0, (Mb.Lv - Mb.Lt) / 2);
var Tb = Bb, Ub = [];
for (Rb = 0; Rb < Bb.length; Rb++) {
Qb = kb.map(function (Yb) { var Zb = Yb._vol != null ? Yb._vol * (Yb._n || 0) / Math.max(1, Ob) * bb / fb : (Yb.g.length > Rb ? Yb.g[Rb] : Yb.g[0]); return { nome: Yb.nome, g: Zb, gamma: Yb.gamma }; });
Ub.push(ca.envoltoria(Ob, Bb[Rb], Qb, { n: 20, civ: Pb.valor, cnf: xb.valor, majorarPasseio: yb.majorarPasseio !== false, ponta: Sb, cia: { cia: ga.cia !== false, ciaValor: yb.ciaValor, ciaDist: yb.ciaDist, estrutura: zb } }));
}
var Vb = 0; Ub.forEach(function (Yb, Zb) { if (Yb.resumo.MsdMax > Ub[Vb].resumo.MsdMax) Vb = Zb; });
var Wb = {}, Xb = {}; ["MsdMax", "VsdMax", "MgMax", "MqkMax", "VqkMax", "MfreqMax", "MqpMax", "MraraMax", "Rg", "RqCar", "Rqk", "Rsd", "Rtotal"].forEach(function (Yb) {
var Zb = -Infinity, _b = 0; Ub.forEach(function ($b, ac) { var bc = Yb === "Rtotal" ? $b.resumo.Rg + $b.resumo.Rqk : $b.resumo[Yb]; if (bc > Zb + 1e-9) { Zb = bc; _b = ac; } }); Wb[Yb] = Zb; Xb[Yb] = _b + 1; });
return { vao: Mb, civ: Pb, envs: Ub, melhor: Vb, crit: Wb, qual: Xb, ponta: Sb };
});
var Eb = { avisoNorma: ca.AVISO_NORMA, cnf: xb, nFaixas: wb, tremTipo: Bb.map(function (Mb) { return { i: Mb.i, xv: i(Mb.xv), Q: i(Mb.Q), q1: i(Mb.q1), q2: i(Mb.q2), eta: [j(Mb.eta.a), j(Mb.eta.b)], etaRodas: Mb.etaRodas.map(j) }; }), pesoProprio: kb.map(function (Mb) { return { nome: Mb.nome, gamma: Mb.gamma, g: Mb._vol != null ? [i(Mb._vol * Mb._n * bb / Math.max(1, Ka[0].Lt) / fb)] : Mb.g.map(i) }; }),
vaos: Db.map(function (Mb) { var Nb = Mb.crit; return { n: Mb.vao.n, Lt: i(Mb.vao.Lt), civ: j(Mb.civ.valor), longarinaCritica: Mb.melhor + 1, longarinaPor: Mb.qual, pontaViga: i(Mb.ponta), MsdMax: k(Nb.MsdMax), VsdMax: k(Nb.VsdMax), MgMax: k(Nb.MgMax), MqkMax: k(Nb.MqkMax), VqkMax: k(Nb.VqkMax), Rg: k(Nb.Rg), RqCar: k(Nb.RqCar), Rqk: k(Nb.Rqk), Rsd: k(Nb.Rsd), MfreqMax: k(Nb.MfreqMax), MqpMax: k(Nb.MqpMax), MraraMax: k(Nb.MraraMax) }; }) };
var Fb = { a: da.apoio.a, b: da.apoio.b, t: da.apoio.t, area: da.apoio.a * da.apoio.b };
Eb.vaos.forEach(function (Mb, Nb) { Mb.Rtotal = k(Db[Nb].crit.Rtotal); Mb.sigmaKPa = k(Mb.Rtotal / Fb.area); });
var Gb = da.gabarito, Hb = { tipo: Gb.tipo || "nenhum", cota: g(h(Gb.cota, NaN)) ? h(Gb.cota, NaN) : null, folgaMin: g(h(Gb.folga, NaN)) ? h(Gb.folga, NaN) : null, fonte: f(Gb.fonte), vaos: [] };
Hb.status = "sem verificação";
if (Hb.tipo !== "nenhum") {
if (Hb.cota == null) { Hb.status = "pendente"; ia.pendencias.push("pendente: cota " + (Hb.tipo === "agua" ? "d'água de projeto (cheia de projeto, informada pelo projetista/hidrologia)" : "do greide da via inferior") + " para o gabarito sob a ponte."); }
else {
var Ib = Infinity; Ka.forEach(function (Mb) { var Nb = Mb.yFundoMin - Hb.cota; Hb.vaos.push({ n: Mb.n, yFundo: i(Mb.yFundoMin), folga: i(Nb) }); if (Nb < Ib) Ib = Nb; });
Hb.folga = i(Ib); Hb.status = Hb.folgaMin == null ? "folga mínima pendente" : (Ib >= Hb.folgaMin - 1e-9 ? "atende" : "NÃO atende");
if (Hb.folgaMin == null) ia.pendencias.push("pendente: folga/gabarito vertical mínimo exigido (premissa do projetista, com a fonte: a norma/critério não está na biblioteca).");
if (Hb.status === "NÃO atende") ia.avisos.push("Gabarito sob a ponte NÃO atendido: folga " + S(Ib, 2) + " m < mínimo " + S(Hb.folgaMin, 2) + " m.");
}
}
var Jb = U(ia, da, fa, Ka, ya, ea, { aLaje: Ua, aPav: Va, aViga: Wa, aBar: Za, barPoly: Ya, pvPoly: Xa, passeioArea: _a, hV: ta, n: fb, tipo: ha, enc: ra, Bw: qa, N: ja });
ia.quantitativos = Jb;
var Kb = { T: ea, G: fa, P: da, sP: ka, apoios: ya, vaos: Ka, polyLaje: P(fa), polyPav: Q(fa), polyVigas: eb.map(function (Mb) { return J(da.viga, Mb, fa.hLajeTopo(Mb) - fa.hL); }), barPoly: Ya, hFundoMin: xa, gab: Hb, cargaInterna: Db };
ia.resumo = { B: i(fa.B), nLong: fa.n, esp: i(fa.esp), nVaos: ja, comprimento: i(ka[ja] - ka[0]), tipo: ha, alturaViga: ha === "laje" ? null : da.viga.h, hLaje: fa.hL };
ia.vaos = Ka.map(function (Mb) { var Nb = {}; Object.keys(Mb).forEach(function (Ob) { Nb[Ob] = typeof Mb[Ob] === "number" ? i(Mb[Ob]) : Mb[Ob]; }); return Nb; });
ia.apoios = ya.map(function (Mb) { var Nb = {}; Object.keys(Mb).forEach(function (Ob) { Nb[Ob] = typeof Mb[Ob] === "number" ? i(Mb[Ob]) : Mb[Ob]; }); return Nb; });
ia.carga = Eb; ia.aparelho = Fb; ia.gabarito = Hb;
Object.defineProperty(ia, "_g", { value: Kb, enumerable: false, writable: true, configurable: true });
try { var Lb = b("InfPonteArm", "./infpontearm.js"); if (Lb) Lb.aplicar(ia); } catch (Mb) { ia.avisos.push("Armadura (14A) falhou: " + (Mb && Mb.message ? Mb.message : Mb)); }
ia.ok = ia.pendencias.length === 0;
return ia;
}
function U(aa, ba, ca, da, ea, fa, ga) {
var ha = { pecas: [], total: { concreto: 0, forma: 0 } }, ia = ga.N, ja = ga.tipo, ka, la;
function ma(Ka, La, Ma, Na) { var Oa = { item: Ka, unidade: La, quantidade: i(Ma), codigoSinapi: "", status: "pendente" }; if (Na) Object.keys(Na).forEach(function (Pa) { Oa[Pa] = Na[Pa]; }); ha.pecas.push(Oa); return Oa; }
var na = da.reduce(function (Ka, La) { return Ka + La.Lv; }, 0), oa = na;
var pa = ga.aViga * na * ga.n, qa = I(ga.pvPoly) - ba.viga.bs * 1;
if (ja === "vigas") { ma("Longarinas pré-moldadas/moldadas de concreto (" + ga.n + " por vão)", "m³", pa, { grupo: "concreto", peca: "viga" }); ma("Fôrma das longarinas", "m²", qa * na * ga.n, { grupo: "forma", peca: "viga" }); }
if (ja === "mista") { ma("Longarinas de aço soldadas (" + ga.n + " por vão): GEOMETRIA — peso estimado", "kg", ga.aViga * na * ga.n * ba.premissas.gammaAco * 1000 / 9.81, { grupo: "aco", peca: "viga-aco" }); }
var ra = ga.aLaje * na; ma(ja === "laje" ? "Laje maciça do tabuleiro" : "Laje do tabuleiro", "m³", ra, { grupo: "concreto", peca: "laje" });
var sa = (ca.B - (ja === "laje" ? 0 : ga.n * ba.viga.bs)) + 2 * ca.hL; ma("Fôrma da laje (face inferior e bordas)", "m²", sa * na, { grupo: "forma", peca: "laje" });
var ta = 0, ua = 0;
if (ja !== "laje") { var va = ba.secao.transvB * (ba.secao.transvH * Math.max(0, ca.esp - ba.viga.tw) - R(ba, ca)) * (ga.n - 1); ua = 2 + ba.secao.nTransvInter; ta = va * ua * ia; ma("Transversinas (" + ua + " por vão)", "m³", ta, { grupo: "concreto", peca: "transversina" }); ma("Fôrma das transversinas", "m²", 2 * (ba.secao.transvB + ba.secao.transvH) * Math.max(0, ca.esp - ba.viga.tw) * (ga.n - 1) * ua * ia, { grupo: "forma", peca: "transversina" }); }
if (ga.aBar > 0) { var wa = 2 * oa; ma((ba.secao.barreira === "newjersey" ? "Barreiras New Jersey" : "Guarda-rodas") + " (2 lados)", "m³", ga.aBar * wa, { grupo: "concreto", peca: "barreira" }); ma("Fôrma das barreiras", "m²", (I(ga.barPoly) - ca.wb) * wa, { grupo: "forma", peca: "barreira" }); ma("Barreiras: comprimento", "m", wa, { grupo: "linear" }); }
if (ca.passeios.length) { ma("Passeios de concreto", "m³", ga.passeioArea * oa, { grupo: "concreto", peca: "passeio" }); ma("Guarda-corpo metálico (lado externo dos passeios)", "m", ca.passeios.length * oa, { grupo: "linear" }); }
ma("Pavimento asfáltico (volume)", "m³", ga.aPav * na, { grupo: "pavimento" }); ma("Pavimento (área)", "m²", ca.Bp * na, { grupo: "pavimento" });
var xa = ea.reduce(function (Ka, La) { return Ka + La.aparelhos; }, 0); ma("Aparelhos de apoio de neoprene (" + S(ba.apoio.a * 1000, 0) + " × " + S(ba.apoio.b * 1000, 0) + " × " + S(ba.apoio.t * 1000, 0) + " mm)", "un", xa, { grupo: "apoio" });
ma("Juntas de dilatação (comprimento)", "m", (ia + 1) * ca.B, { grupo: "junta" });
var ya = ga.enc, za = 0, Aa = 0, Ba = 0, Ca = 0, Da = 0, Ea = 0, Fa = 0, Ga = 0, Ha = 0, Ia = 0, Ja = 0;
ea.forEach(function (Ka) {
if (Ka.tipo === "encontro") {
var La = Ka.base != null ? Ka.capTopo - Ka.base : null, Ma = Ka.yGreide - ca.ePav;
if (La != null) { Ja += ya.bT * La * ca.B; Aa += 2 * La * ca.B + 2 * La * ya.bT; }
var Na = Math.max(0, Ma - Ka.capTopo); Ga += ya.eCortina * Na * ca.B; Aa += 2 * Na * ca.B;
if (La != null) { var Oa = Math.max(Ka.base + 0.5, Ka.yGreide - ca.ePav), Pa = Math.max(Ka.base + 0.5, fa.greide(Ka.s + (Ka.k === 0 ? -1 : 1) * (ya.bT / 2 + ya.alaComp)) - ca.ePav), Qa = ya.alaComp * ((Oa - Ka.base) + (Pa - Ka.base)) / 2; Ha += 2 * ya.alaEsp * Qa; Aa += 4 * Qa; }
Ia += ya.ltr * ya.eTr * Math.max(0, ca.B - 2 * ya.alaEsp);
} else {
var Ra = Math.max(0, (ja === "laje" ? ca.B : ca.xs[ca.xs.length - 1] - ca.xs[0]) + 2 * ba.pilar.balancoTrav), Sa = ba.pilar.bT, Ta = ba.pilar.hT;
Da += Sa * Ta * Ra; Fa += Sa * Ra + 2 * Ta * Ra + 2 * Sa * Ta; Ka.travessa = { B: i(Ra), b: Sa, h: Ta };
if (Ka.base != null) { var Ua = Ka.capTopo - Ta - Ka.base, Va = ba.pilar.forma === "circular" ? Math.PI * ba.pilar.D * ba.pilar.D / 4 : ba.pilar.D * ba.pilar.D, Wa = ba.pilar.forma === "circular" ? Math.PI * ba.pilar.D : 4 * ba.pilar.D; Ca += Math.max(0, Ua) * Va * ba.pilar.nPil; Ea += Math.max(0, Ua) * Wa * ba.pilar.nPil; Ka.hPilar = i(Ua); }
}
});
if (Ja > 0) { ma("Encontros: parede frontal", "m³", Ja, { grupo: "concreto", peca: "encontro-parede" }); }
if (Ga > 0) ma("Encontros: cortinas", "m³", Ga, { grupo: "concreto", peca: "cortina" });
if (Ha > 0) ma("Encontros: alas (2 por encontro)", "m³", Ha, { grupo: "concreto", peca: "ala" });
if (Aa > 0) ma("Fôrma dos encontros (parede, cortina e alas)", "m²", Aa, { grupo: "forma", peca: "encontro" });
if (Ia > 0) ma("Lajes de transição (2)", "m³", Ia, { grupo: "concreto", peca: "laje-transicao" });
if (Da > 0) { ma("Travessas dos pilares", "m³", Da, { grupo: "concreto", peca: "travessa" }); ma("Fôrma das travessas", "m²", Fa, { grupo: "forma", peca: "travessa" }); }
if (Ca > 0) { ma("Pilares (" + ba.pilar.nPil + " por eixo)", "m³", Ca, { grupo: "concreto", peca: "pilar" }); ma("Fôrma dos pilares", "m²", Ea, { grupo: "forma", peca: "pilar" }); }
ha.pecas.forEach(function (Ka) { if (Ka.unidade === "m³" && Ka.grupo === "concreto") ha.total.concreto += Ka.quantidade; if (Ka.grupo === "forma") ha.total.forma += Ka.quantidade; });
ha.total.concreto = i(ha.total.concreto); ha.total.forma = i(ha.total.forma);
ma("Aço das armaduras (CA-50/CA-60)", "kg", 0, { grupo: "aco", pendente: true, nota: "PENDENTE: só com a armadura (parte 2, INF-14A); nenhuma taxa estimada" });
ha.pecas[ha.pecas.length - 1].quantidade = null;
ha.comprimentoTotal = i(oa); ha.areaTabuleiro = i(ca.B * na);
return ha;
}
function V(aa) { return e(aa && aa.quantitativos && aa.quantitativos.pecas).map(function (ba) { var ca = {}; Object.keys(ba).forEach(function (da) { ca[da] = ba[da]; }); ca.codigoSinapi = ""; ca.codigoSicro = ""; ca.status = "pendente"; return ca; }); }
function W(aa) {
var ba = aa && aa._g; if (!ba) return [];
var ca = ba.T, da = ba.G, ea = ba.P, fa = aa.op, ga = fa.tipo, ha = [], ia = fa.vaos.length, ja = ea.encontro;
var ka = {};
function la(ua, va, wa, xa) { if (wa.length && xa.length) ha.push({ nome: ua, grupo: va, pos: wa, idx: xa, v: ka.v, k: ka.k, i: ka.i }); }
function ma(ua, va, wa, xa, ya) {
var za = [], Aa = [], Ba = wa.length, Ca, Da, Ea = xa.length;
for (Ca = 0; Ca < Ea; Ca++) for (Da = 0; Da < Ba; Da++) { var Fa = ca.ponto(xa[Ca], wa[Da][0], wa[Da][1]); za.push(Fa[0], Fa[1], Fa[2]); }
for (Ca = 0; Ca + 1 < Ea; Ca++) for (Da = 0; Da < Ba; Da++) { var Ga = (Da + 1) % Ba, Ha = Ca * Ba + Da, Ia = Ca * Ba + Ga, Ja = (Ca + 1) * Ba + Ga, Ka = (Ca + 1) * Ba + Da; Aa.push(Ha, Ia, Ja, Ha, Ja, Ka); }
M(wa).forEach(function (La) { Aa.push(La[0], La[2], La[1]); Aa.push((Ea - 1) * Ba + La[0], (Ea - 1) * Ba + La[1], (Ea - 1) * Ba + La[2]); });
la(ua, va, za, Aa);
}
function na(ua, va, wa, xa, ya) {
var za = [], Aa = [], Ba = wa.length, Ca;
[xa, ya].forEach(function (Ea) { wa.forEach(function (Fa) { var Ga = ca.ponto(Fa[0], Fa[1], 0); za.push(Ga[0], Ea, Ga[2]); }); });
M(wa).forEach(function (Ea) { Aa.push(Ea[0], Ea[2], Ea[1], Ba + Ea[0], Ba + Ea[1], Ba + Ea[2]); });
for (Ca = 0; Ca < Ba; Ca++) { var Da = (Ca + 1) % Ba; Aa.push(Ca, Da, Ba + Da, Ca, Ba + Da, Ba + Ca); }
la(ua, va, za, Aa);
}
function oa(ua, va, wa, xa, ya) {
var za = [], Aa = [], Ba = wa.length, Ca;
[xa, ya].forEach(function (Ea) { wa.forEach(function (Fa) { var Ga = ca.ponto(Fa[0], Ea, 0); za.push(Ga[0], Fa[1], Ga[2]); }); });
M(wa).forEach(function (Ea) { Aa.push(Ea[0], Ea[2], Ea[1], Ba + Ea[0], Ba + Ea[1], Ba + Ea[2]); });
for (Ca = 0; Ca < Ba; Ca++) { var Da = (Ca + 1) % Ba; Aa.push(Ca, Da, Ba + Da, Ca, Ba + Da, Ba + Ca); }
la(ua, va, za, Aa);
}
function pa(ua, va, wa, xa) { return [[ua, wa], [va, wa], [va, xa], [ua, xa]]; }
function qa(ua, va, wa) { var xa = [], ya; for (ya = 0; ya < 16; ya++) xa.push([ua + wa * Math.cos(ya * Math.PI / 8), va + wa * Math.sin(ya * Math.PI / 8)]); return xa; }
var ra, sa, ta = ga === "laje" ? 0 : ea.viga.h;
ba.vaos.forEach(function (ua) {
var va = G(ua.s0, ua.s1, 4), wa = "Vão " + ua.n; ka = { v: ua.n };
ma(wa + ": laje", "laje", ba.polyLaje, va);
ma(wa + ": pavimento", "pavimento", ba.polyPav, va);
if (ga !== "laje") {
da.xs.forEach(function (Ha, Ia) { ka = { v: ua.n, i: Ia + 1 }; ma(wa + ": longarina " + (Ia + 1), ga === "mista" ? "aco" : "viga", ba.polyVigas[Ia], va); }); ka = { v: ua.n };
var xa = 2 + ea.secao.nTransvInter, ya = ea.secao.transvB, za = ea.secao.transvH, Aa;
for (Aa = 0; Aa < xa; Aa++) {
var Ba = Aa === 0 ? ua.s0 + ya / 2 + 0.05 : (Aa === 1 ? ua.s1 - ya / 2 - 0.05 : ua.s0 + (ua.s1 - ua.s0) * (Aa - 1) / (xa - 1));
for (sa = 0; sa + 1 < da.xs.length; sa++) { var Ca = da.xs[sa] + ea.viga.tw / 2, Da = da.xs[sa + 1] - ea.viga.tw / 2, Ea = Math.min(da.hLajeTopo(da.xs[sa]), da.hLajeTopo(da.xs[sa + 1])) - da.hL - 0.0, Fa = ca.greide(Ba); na(wa + ": transversina", "transversina", pa(Ba - ya / 2, Ba + ya / 2, Ca, Da), Fa + Ea - za, Fa + Ea); }
}
}
var Ga = [[ua.sApoio0 + ea.apoio.afast, ba.apoios[ua.k]], [ua.sApoio1 - ea.apoio.afast, ba.apoios[ua.k + 1]]];
Ga.forEach(function (Ha) { var Ia = ga === "laje" ? [-da.B / 4, da.B / 4] : da.xs; Ia.forEach(function (Ja) { var Ka = ca.greide(Ha[0]) + (ga === "laje" ? da.hLajeTopo(Ja) - da.hL : da.hLajeTopo(Ja) - da.hL - ta); na("Aparelho de apoio (neoprene)", "neoprene", pa(Ha[0] - ea.apoio.a / 2, Ha[0] + ea.apoio.a / 2, Ja - ea.apoio.b / 2, Ja + ea.apoio.b / 2), Ka - ea.apoio.t, Ka); }); });
});
ba.vaos.forEach(function (ua) {
var va = G(ua.s0, ua.s1, 4), wa = "Vão " + ua.n; ka = { v: ua.n };
if (ba.barPoly) {
var xa = ea.secao.passeioEsq, ya = ea.secao.passeioDir;
var za = ba.barPoly.map(function (Ba) { return [da.xL + xa + Ba[0], da.hPav(da.xL + xa + da.wb / 2) + Ba[1]]; }), Aa = ba.barPoly.map(function (Ba) { return [da.xR - ya - Ba[0], da.hPav(da.xR - ya - da.wb / 2) + Ba[1]]; }).reverse();
ma(wa + ": barreira esquerda", "barreira", za, va); ma(wa + ": barreira direita", "barreira", Aa, va);
}
da.passeios.forEach(function (Ba, Ca) {
var Da = ea.secao.hPasseio, Ea = da.hLajeTopo((Ba[0] + Ba[1]) / 2), Fa = [[Ba[0], Ea], [Ba[1], Ea], [Ba[1], da.hPav(Ba[1]) + Da], [Ba[0], da.hPav(Ba[0]) + Da]];
ma(wa + ": passeio", "passeio", Fa, va);
var Ga = Ca === 0 ? Ba[0] + 0.04 : Ba[1] - 0.04, Ha = da.hPav(Ga) + Da, Ia = ea.secao.guardaAlt;
ma(wa + ": guarda-corpo (corrimão)", "guarda", [[Ga - 0.04, Ha + Ia - 0.06], [Ga + 0.04, Ha + Ia - 0.06], [Ga + 0.04, Ha + Ia], [Ga - 0.04, Ha + Ia]], va);
ma(wa + ": guarda-corpo (peitoril)", "guarda", [[Ga - 0.03, Ha + 0.35], [Ga + 0.03, Ha + 0.35], [Ga + 0.03, Ha + 0.41], [Ga - 0.03, Ha + 0.41]], va);
var Ja = Math.max(2, Math.round((ua.s1 - ua.s0) / ea.secao.guardaPasso)), Ka;
for (Ka = 0; Ka <= Ja; Ka++) { var La = ua.s0 + (ua.s1 - ua.s0) * Ka / Ja; na(wa + ": poste", "guarda", pa(La - 0.04, La + 0.04, Ga - 0.04, Ga + 0.04), ca.greide(La) + Ha, ca.greide(La) + Ha + Ia); }
});
});
ba.apoios.forEach(function (ua) { ka = { k: ua.k }; na("Junta de dilatação", "junta", pa(ua.s - ea.junta.abertura / 2, ua.s + ea.junta.abertura / 2, da.xL, da.xR), ua.yGreide + da.hLajeTopo(0) - 0.0 - da.hL, ua.yGreide - 0.0); });
ba.apoios.forEach(function (ua) {
ka = { k: ua.k };
var va = ua.yGreide;
if (ua.tipo === "encontro") {
var wa = ua.k === 0 ? -1 : 1, xa = ua.base != null ? ua.base : ua.capTopo - 2;
function u(La) { return ua.s + wa * La; }
function rs(La, Ma, Na, Oa) { var Pa = u(La), Qa = u(Ma); return pa(Math.min(Pa, Qa), Math.max(Pa, Qa), Na, Oa); }
na("Encontro: parede frontal", "encontro", rs(-ja.bT / 2, ja.bT / 2, da.xL, da.xR), xa, ua.capTopo);
var ya = va - da.ePav; if (ya > ua.capTopo + 0.05) na("Encontro: cortina", "encontro", rs(ja.bT / 2 - ja.eCortina, ja.bT / 2, da.xL, da.xR), ua.capTopo, ya);
[[da.xL, da.xL + ja.alaEsp], [da.xR - ja.alaEsp, da.xR]].forEach(function (La) {
var Ma = ja.bT / 2, Na = ja.bT / 2 + ja.alaComp, Oa = [[u(Ma), xa], [u(Na), xa], [u(Na), Math.max(xa + 0.5, ca.greide(u(Na)) - da.ePav)], [u(Ma), Math.max(xa + 0.5, ya)]];
oa("Encontro: ala", "ala", Oa, La[0], La[1]);
});
if (ja.ltr > 0) { var za = ja.bT / 2, Aa = ja.bT / 2 + ja.ltr, Ba = va - da.ePav; var Ca = Math.min(u(za), u(Aa)), Da = Math.max(u(za), u(Aa)); na("Laje de transição", "transicao", pa(Ca, Da, da.xL + ja.alaEsp, da.xR - ja.alaEsp), Ba - ja.eTr, Ba); }
} else {
var Ea = ua.travessa ? ua.travessa.B : da.B, Fa = ea.pilar.bT, Ga = ea.pilar.hT;
na("Travessa", "travessa", pa(ua.s - Fa / 2, ua.s + Fa / 2, -Ea / 2, Ea / 2), ua.capTopo - Ga, ua.capTopo);
var Ha = ea.pilar.nPil, Ia = []; if (Ha === 1) Ia = [0]; else { var Ja = (ga === "laje" ? da.B : (da.xs[da.xs.length - 1] - da.xs[0])) / 2; for (sa = 0; sa < Ha; sa++) Ia.push(-Ja + 2 * Ja * sa / (Ha - 1)); }
var Ka = ua.base != null ? ua.base : ua.capTopo - Ga - 4;
Ia.forEach(function (La) { na("Pilar", "pilar", ea.pilar.forma === "circular" ? qa(ua.s, La, ea.pilar.D / 2) : pa(ua.s - ea.pilar.D / 2, ua.s + ea.pilar.D / 2, La - ea.pilar.D / 2, La + ea.pilar.D / 2), Ka, ua.capTopo - Ga); });
}
});
return ha;
}
function X(aa) {
var ba = aa._g, ca = ba.T, da = ba.G, ea = ba.P, fa = aa.op, ga = fa.vaos.length, ha = ba.sP[0] - ea.encontro.bT / 2 - Math.max(ea.encontro.ltr, 2), ia = ba.sP[ga] + ea.encontro.bT / 2 + Math.max(ea.encontro.ltr, 2);
var ja = G(ha, ia, 3), ka = { esq: [], dir: [], eixo: [], pistaE: [], pistaD: [], longs: da.xs.map(function () { return []; }), pilares: [], apoios: [], encontros: [], vaos: [] }, la;
ja.forEach(function (ra) { var sa = ca.ponto(ra, da.xL, 0), ta = ca.ponto(ra, da.xR, 0), ua = ca.ponto(ra, 0, 0); ka.esq.push([sa[0], sa[2]]); ka.dir.push([ta[0], ta[2]]); ka.eixo.push([ua[0], ua[2]]); var va = ca.ponto(ra, da.pista[0], 0), wa = ca.ponto(ra, da.pista[1], 0); ka.pistaE.push([va[0], va[2]]); ka.pistaD.push([wa[0], wa[2]]); da.xs.forEach(function (xa, ya) { var za = ca.ponto(ra, xa, 0); ka.longs[ya].push([za[0], za[2]]); }); });
function ma(ra, sa, ta, ua) { return [[ra, ta], [sa, ta], [sa, ua], [ra, ua]].map(function (va) { var wa = ca.ponto(va[0], va[1], 0); return [wa[0], wa[2]]; }); }
ba.apoios.forEach(function (ra) {
if (ra.tipo === "pilar") {
var sa = ra.travessa ? ra.travessa.B : da.B; ka.apoios.push({ k: ra.k, tipo: "travessa", poly: ma(ra.s - ea.pilar.bT / 2, ra.s + ea.pilar.bT / 2, -sa / 2, sa / 2) });
var ta = ea.pilar.nPil, ua = (fa.tipo === "laje" ? da.B : (da.xs[da.xs.length - 1] - da.xs[0])) / 2, va; for (va = 0; va < ta; va++) { var wa = ta === 1 ? 0 : -ua + 2 * ua * va / (ta - 1), xa = ca.ponto(ra.s, wa, 0); ka.pilares.push({ k: ra.k, x: xa[0], z: xa[2], r: ea.pilar.D / 2, forma: ea.pilar.forma }); }
} else {
var ya = ra.k === 0 ? -1 : 1, za = ea.encontro, Aa = function (Fa) { return ra.s + ya * Fa; }, Ba = Aa(-za.bT / 2), Ca = Aa(za.bT / 2), Da = Aa(za.bT / 2 + za.alaComp), Ea = Aa(za.bT / 2 + za.ltr);
ka.encontros.push({ k: ra.k, parede: ma(Math.min(Ba, Ca), Math.max(Ba, Ca), da.xL, da.xR), alaE: ma(Math.min(Ca, Da), Math.max(Ca, Da), da.xL, da.xL + za.alaEsp), alaD: ma(Math.min(Ca, Da), Math.max(Ca, Da), da.xR - za.alaEsp, da.xR), transicao: ma(Math.min(Ca, Ea), Math.max(Ca, Ea), da.xL + za.alaEsp, da.xR - za.alaEsp) });
}
});
var na = { greide: [], fundo: [], terreno: [], apoios: [], aguaCota: ba.gab && ba.gab.cota != null ? ba.gab.cota : null, s0: ha, s1: ia };
ja.forEach(function (ra) { na.greide.push([ra, ca.greide(ra)]); });
ba.vaos.forEach(function (ra) { na.fundo.push({ n: ra.n, pts: [[ra.s0, ca.greide(ra.s0) + ba.hFundoMin], [ra.s1, ca.greide(ra.s1) + ba.hFundoMin]], topo: [[ra.s0, ca.greide(ra.s0) - da.ePav], [ra.s1, ca.greide(ra.s1) - da.ePav]] }); });
if (fa.terr) { var oa = F(fa.terr, ha), pa = F(fa.terr, ia); if (oa != null) na.terreno.push([ha, oa]); for (la = 0; la + 1 < fa.terr.length; la += 2) if (fa.terr[la] > ha + 1e-6 && fa.terr[la] < ia - 1e-6) na.terreno.push([fa.terr[la], fa.terr[la + 1]]); if (pa != null) na.terreno.push([ia, pa]); }
ba.apoios.forEach(function (ra) { na.apoios.push({ k: ra.k, tipo: ra.tipo, s: ra.s, capTopo: ra.capTopo, base: ra.base, bT: ra.tipo === "pilar" ? ea.pilar.bT : ea.encontro.bT, hT: ea.pilar.hT, yGreide: ra.yGreide }); });
var qa = { laje: ba.polyLaje, pav: ba.polyPav, vigas: ba.polyVigas, barreira: ba.barPoly, wb: da.wb, xL: da.xL, xR: da.xR, passeios: da.passeios, passeioEsq: ea.secao.passeioEsq, passeioDir: ea.secao.passeioDir, hPasseio: ea.secao.hPasseio, xs: da.xs, B: da.B, pista: da.pista, hPav: da.hPav, hLajeTopo: da.hLajeTopo, hL: da.hL };
return { planta: ka, elev: na, secVao: qa, poligonoBarreira: ba.barPoly };
}
function Y(aa) { return C(aa).map(function (ba) { var ca; try { ca = T(ba); } catch (da) { ca = { tipo: "ponte", id: String(ba.id), nome: f(ba.nome) || "Ponte", ok: false, avisos: ["Falha ao resolver a ponte: " + (da && da.message ? da.message : da)], pendencias: [] }; } ca.op = ba; return ca; }); }
var Z = {
nome: "infPonte", valida: B,
aplicar: function (aa, ba) { if (!q(aa) || aa.id == null || B(aa) !== true) return false; if (ba) (ba.__ponteOps = ba.__ponteOps || []).push(aa); return true; },
fim: function (aa, ba) { if (!aa || !ba || !aa.__ponteOps || !aa.__ponteOps.length) return; try { ba.pontes = Y(aa.__ponteOps); } catch (ca) { ba.pontes = []; } }
};
function _() {
var aa = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (ca) { return null; } })() : null);
if (!aa || !aa.estender) return false;
aa.estender(Z);
var ba = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (ca) { return null; } })() : null);
if (ba && ba.registrar) ba.registrar();
return true;
}
_();
var $ = { VERSAO: 1, OPS: m, TIPOS: p, PADRAO: s, FAIXA: t, ehPonte: q, opPonte: z, opApagar: A, valida: B, ultimas: C, trechoReto: D, amostrarTrecho: E, perfilEm: F,
estacaTxt: r, normalizar: N, secaoGeo: O, polyViga: J, polyBarreira: L, areaPoly: H, orelhas: M, resolver: T, resolverTodas: Y, linhas: V, malhas: W, desenho: X, registrar: _, LIMITE: l };
a.InfPonte = $;
if (typeof module !== "undefined" && module.exports) module.exports = $;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
