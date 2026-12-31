/*RA:a3a712d9639af61d5ce429e31c3838f6:016e6cea19bdd38cbc05bad6cefbf67e*/
(function (a) {
"use strict";
function b(ea, fa) { if (a[ea]) return a[ea]; if (typeof require === "function") { try { return require(fa); } catch (ga) {} } return null; }
function c(ea) { return Array.isArray(ea) ? ea : []; }
function d(ea, fa) { if (ea == null || ea === "") return fa; var ga = Number(ea); return isFinite(ga) ? ga : fa; }
function e(ea) { return String(ea == null ? "" : ea).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(ea, fa) { return Number(ea).toFixed(fa == null ? 2 : fa).replace(".", ","); }
function g(ea) { return String(Math.round(ea * 1000) / 10).replace(".", ","); }
function h(ea) { return Math.round(ea * 100) / 100; }
function i() { return b("AlvArrimo", "./alvarrimo.js"); }
function j() { return b("AlvMapa", "./alvmapa.js"); }
var k = "#c0392b", l = "#1463C7", m = "#cfd4da", n = "#e6dfd0", o = "#9fd3d0", p = "#dcc7a2", q = "#8fc3ea", r = "#14233B";
function s(ea) { return ea && ea.ok; }
var t = 0.016, u = 0.004, v = 0.01, w = 0.04, x = 0.03, y = 0.1, z = 0.03;
function A(ea) {
var fa = ea.base.g, ga = ea.e.tanque, ha = ga ? 1 : (fa.bt >= fa.bp ? 1 : -1);
return { lado: ha, comp: Math.min(0.3, ha > 0 ? (ga ? 0.55 : Math.min(fa.bt, 0.55)) - 0.08 : (ga ? fa.aba : Math.min(fa.bp, 0.3)) - 0.05) };
}
function B(ea) {
var fa = [], ga = ea.uso === "reservatorio", ha = 0, ia = { fora: ga ? "face de fora" : "face da terra", dentro: ga ? "face da água" : "face livre" };
function ja(la, ma, na) { ha++; ma = ma.replace(/^, /, ""); fa.push({ n: "N" + ha, chave: la, onde: ma, texto: na.texto + ", " + ma, b: na }); }
ea.paredes.forEach(function (la, ma) {
var na = ea.paredes.length > 1 ? "paredes " + la.nome + ", " : "";
[["v", "em pé"], ["h", "deitado"]].forEach(function (oa) { ["fora", "dentro"].forEach(function (pa) { var qa = la[oa[0]][pa]; if (s(qa)) ja(ma + oa[0] + pa, na + oa[1] + (oa[0] === "h" ? " em canaleta" : "") + ", " + ia[pa], qa); }); });
});
var ka = ea.base; if (ka && ka.ferro) { if (ka.ferro.cima) ja("cima", (ga ? ", nos dois sentidos, em cima da laje de fundo" : ", atravessado, em cima da sapata"), ka.ferro.cima); if (ka.ferro.baixo) ja("baixo", (ga ? ", nos dois sentidos, embaixo da laje de fundo" : ", atravessado, embaixo da sapata"), ka.ferro.baixo); if (!ga) { if (ka.ferro.cima && ka.ferro.cima.dist) ja("dcima", "corrido no comprimento do muro, em cima da sapata", ka.ferro.cima.dist); if (ka.ferro.baixo && ka.ferro.baixo.dist) ja("dbaixo", "corrido no comprimento do muro, embaixo da sapata", ka.ferro.baixo.dist); } }
return fa;
}
function C(ea) { var fa = {}; B(ea).forEach(function (ga) { fa[ga.chave] = ga.n; }); return fa; }
function D(ea) {
var fa = ea.e, ga = fa.t, ha = fa.H, ia = ea.base && ea.base.g, ja = [], ka = fa.tanque, la = C(ea), ma = d(fa.cob, 4) / 100, na, oa, pa = ia ? ia.h : 0.2, qa = i().empuxoFora(fa, fa.repouso), ra = d(fa.terra, 0), sa = d(fa.naFora, 0);
function ta(Ya, Za, _a, $a, ab, bb, cb) { ja.push({ t: "ret", x: Ya, y: Za, w: _a, h: $a, f: ab, p: bb, op: cb }); } function ua(Ya, Za, _a, $a, ab, bb, cb) { ja.push({ t: "lin", a: [Ya, Za], b: [_a, $a], cor: ab || r, p: bb || 0.25, tr: cb }); }
function va(Ya, Za, _a, $a, ab) { ja.push({ t: "pol", P: Ya, f: Za, op: _a, cor: $a, p: ab }); } function wa(Ya, Za, _a, $a) { ja.push({ t: "bola", x: Ya, y: Za, r: _a / 2000, cor: $a || k }); }
function xa(Ya, Za, _a, $a, ab) { ja.push({ t: "tx", x: Ya, y: Za, s: _a, al: $a || "C", forte: ab }); } function ya(Ya, Za, _a, $a, ab, bb) { ja.push({ t: "cota", a: [Ya, Za], b: [_a, $a], off: ab, s: bb }); } function za(Ya, Za, _a, $a, ab, bb) { if (ab) ja.push({ t: "marca", x: Ya, y: Za, dx: _a, dy: $a, s: ab, cor: bb || k }); }
function Aa(Ya, Za, _a, $a, ab) {
var bb = Math.ceil(ha / 0.2 - 1e-6), cb, db = {}, eb, fb, gb, hb, ib, jb = -pa + ma + 0.01;
["fora", "dentro"].forEach(function (kb) { var lb = _a.h[kb]; if (s(lb)) for (cb = 0; cb < bb; cb += Math.max(1, Math.round(lb.s / 0.2))) db[cb] = 1; });
for (cb = 0; cb < bb; cb++) { eb = cb * 0.2; ta(Ya, eb, ga, Math.min(0.2, ha - eb), db[cb] ? o : n, 0.18); }
["fora", "dentro"].forEach(function (kb) {
gb = _a.v[kb]; ib = kb === "fora" ? k : l; var lb = (kb === "fora" ? 1 : -1) * Za; function mb(pb) { return lb > 0 ? Ya + pb : Ya + ga - pb; }
if (s(gb)) { hb = mb(gb.d); ua(hb, jb, hb, ha - 0.04, ib, 0.5); var nb = ka ? (hb < Ya + ga / 2 === (Za < 0) ? 1 : 1) * -Za : (ia.bt >= ia.bp ? 1 : -1), ob = Math.min(0.35, ka ? 0.35 : Math.max(ia.bt, ia.bp) - 0.08); if (ob > 0.05) ua(hb, jb, hb + nb * ob, jb, ib, 0.5); if (ab) za(hb, ha * (kb === "fora" ? 0.62 : 0.42), lb * (ga + 0.16), 0.12, la[$a + "v" + kb], ib); }
gb = _a.h[kb]; if (s(gb)) { hb = mb(gb.d); for (cb = 0; cb < bb; cb += Math.max(1, Math.round(gb.s / 0.2))) wa(hb, cb * 0.2 + 0.1, gb.fi, ib); if (ab) za(hb, Math.max(1, Math.round(gb.s / 0.2)) * 0.2 + 0.1, lb * (ga + 0.16), -0.04, la[$a + "h" + kb], ib); }
});
}
function Ba(Ya, Za, _a, $a, ab, bb, cb) { if (!$a) return; ua(Ya + ma, _a, Za - ma, _a, bb, 0.5); var db = Math.max(0.05, Math.min(0.2, pa - 2 * ma)); if (cb) { ua(Ya + ma, _a, Ya + ma, _a + (ab ? -db : db), bb, 0.5); ua(Za - ma, _a, Za - ma, _a + (ab ? -db : db), bb, 0.5); } var eb = ka ? $a : $a.dist || $a; for (var fb = Ya + ma + 0.03; fb < Za - ma; fb += Math.max(0.05, eb.s / 100)) wa(fb, _a + (ab ? -0.012 : 0.012), eb.fi, bb); }
function Ca(Ya, Za, _a, $a, ab, bb, cb) { var db = 0, eb, fb = [[Ya, 0]], gb; for (eb = 0; eb <= 60; eb++) db = Math.max(db, _a($a * eb / 60)); if (!(db > 0)) return 0; gb = Math.min(0.8, 0.32 * ha + 0.1) / db; for (eb = 0; eb <= 60; eb++) fb.push([Ya + Za * _a($a * eb / 60 * 0.99999) * gb, $a * eb / 60]); fb.push([Ya, $a]); va(fb, ab, 0.55, r, 0.18); for (eb = 1; eb < 6; eb++) { var hb = $a * eb / 6, ib = _a(hb) * gb; if (ib > 0.06) { ua(Ya + Za * ib, hb, Ya + Za * 0.02, hb, r, 0.13); ja.push({ t: "seta", x: Ya + (Za > 0 ? 0 : 0), y: hb, s: -Za }); } } if (cb) xa(Ya + Za * (_a(0) * gb + 0.05), 0.06, f(_a(0), 1) + " kPa", Za > 0 ? "E" : "D"); else xa(Ya + Za * _a(0) * gb / 2, -0.12, f(_a(0), 1) + " kPa", "C"); if (bb) xa(Ya + Za * db * gb / 2, $a + 0.1, bb, "C"); return db * gb; }
function Da(Ya, Za, _a, $a) { va([[Ya - 0.06, Za + 0.1], [Ya + 0.06, Za + 0.1], [Ya, Za]], "#1463C7", 1, "#1463C7", 0.13); ua(Ya - 0.05, Za - 0.03, Ya + 0.05, Za - 0.03, "#1463C7", 0.18); if (_a) xa(Ya + ($a === "D" ? -0.1 : 0.1), Za + 0.07, _a, $a || "E"); }
if (!ka) {
var Ea = ia ? ia.bp : 0.3, Fa = ia ? ia.bt : 1, Ga = Ea + ga + Fa, Ha = Ea + ga, Ia = Ga + 0.35; na = -0.45; oa = Ia;
var Ja = c(fa.camadas).length ? fa.camadas.slice().sort(function (Ya, Za) { return d(Za.topo, ra) - d(Ya.topo, ra); }) : [fa.solo], Ka, La = ra;
Ja.forEach(function (Ya, Za) { var _a = Za + 1 < Ja.length ? Math.max(0, Math.min(ra, d(Ja[Za + 1].topo, 0))) : 0; if (La - _a < 0.01) return; va([[Ha, _a], [Ia, _a], [Ia, La], [Ha, La]], p, Za % 2 ? 0.42 : 0.7, "none", 0); if (Za) ua(Ha, La, Ia, La, "#7a5a2f", 0.18, 1); xa((Ha + 0.25 + Ia) / 2, (La + _a) / 2 + 0.05, (Ya.nome || "Solo").split(" (")[0] + (La - _a > 0.35 ? "" : ", φ' " + f(Ya.phi, 0) + "°"), "C", 1); if (La - _a > 0.35) xa((Ha + 0.25 + Ia) / 2, (La + _a) / 2 - 0.11, f(Ya.gama, 1) + " kN/m³, φ' " + f(Ya.phi, 0) + "°", "C"); La = _a; });
va([[Ga, -pa - 0.05], [Ia, -pa - 0.05], [Ia, 0], [Ga, 0]], p, 0.7, "none", 0); va([[na, -pa - 0.05], [0, -pa - 0.05], [0, 0], [na, 0]], p, 0.7, "none", 0);
if (sa > 0) { va([[Ha, 0], [Ia, 0], [Ia, sa], [Ha, sa]], q, 0.55, "none", 0); ua(Ha, sa, Ia, sa, "#1463C7", 0.25); Da(Ia - 0.14, sa, ""); }
else { va([[Ha, 0], [Ha + 0.2, 0], [Ha + 0.2, Math.max(0.2, ra - 0.2)], [Ha, Math.max(0.2, ra - 0.2)]], "#b9c4cf", 0.95, "#6b7785", 0.13); ja.push({ t: "circ", x: Ha + 0.1, y: 0.09, r: 0.05 }); }
ua(Ha, ra, Ia, ra, "#7a5a2f", 0.4); ua(na, 0, Ea, 0, "#7a5a2f", 0.4);
if (d(fa.q, 0) > 0) { for (Ka = Ha + 0.12; Ka < Ia; Ka += 0.22) { ua(Ka, ra + 0.18, Ka, ra + 0.03, r, 0.18); ja.push({ t: "seta", x: Ka, y: ra + 0.03, s: 0 }); } ua(Ha + 0.05, ra + 0.18, Ia, ra + 0.18, r, 0.18); xa((Ha + Ia) / 2, ra + 0.24, "Sobrecarga " + f(fa.q, 1) + " kPa", "C"); }
ta(-0.05, -pa - 0.05, Ga + 0.1, 0.05, "#efeadd", 0.13); ta(0, -pa, Ga, pa, m, 0.5);
Aa(Ea, 1, ea.paredes[0], 0, true);
if (fa.topo === "travado") { ta(Ea - 0.55, ha, ga + 0.55, 0.12, m, 0.35); xa(Ea - 0.3, ha + 0.18, "Laje", "C"); }
if (ia && ea.base.ferro) { Ba(0, Ga, -ma, ea.base.ferro.cima, true, k, 1); Ba(0, Ga, -pa + ma, ea.base.ferro.baixo, false, l, 1); var Ma = Fa >= Ea ? [Ha + 0.2, Ga - 0.08] : [0.08, Ea - 0.1]; za(Ma[0] + (Ma[1] - Ma[0]) * 0.4, -ma, 0.1, 0.2, la.cima, k); za(Ma[0] + (Ma[1] - Ma[0]) * 0.72, -pa + ma, 0.1, pa - ma + 0.2, la.baixo, l); }
var Na = Ia + 0.12, Oa = Ca(Na, 1, qa.p, ra, "#f0a48f", sa > 0 ? "Terra e água" : "Empuxo"); oa = Na + Oa + 0.1;
ya(-0.45, 0, -0.45, ha, -1, g(ha)); ya(-0.45, -pa, -0.45, 0, -1, g(pa)); if (Ea > 0.001) ya(0, -pa - 0.05, Ea, -pa - 0.05, 1, g(Ea)); ya(Ea, -pa - 0.05, Ha, -pa - 0.05, 1, g(ga)); if (Fa > 0.001) ya(Ha, -pa - 0.05, Ga, -pa - 0.05, 1, g(Fa)); ya(0, -pa - 0.05, Ga, -pa - 0.05, 2, g(Ga)); if (Math.abs(ra - ha) > 0.005) ya(oa, 0, oa, ra, 1, g(ra)); if (sa > 0) ya(oa, 0, oa, sa, Math.abs(ra - ha) > 0.005 ? 2 : 1, g(sa));
return { L: ja, x0: na, x1: oa, y0: -pa - 0.3, y1: Math.max(ha, ra) + 0.36, titulo: "Corte da parede de contenção" };
}
var Pa = Math.min(fa.A, fa.B), Qa = ia ? ia.aba : 0.1, Ra = Pa + 2 * ga, Sa = d(fa.agua, 0), Ta = ea.paredes.length > 1 && fa.A < fa.B ? 1 : 0, Ua = ea.paredes[Ta], Va = ra > 0 ? 0.6 : 0.15, Wa; na = -Qa - Va; oa = Ra + Qa + Va;
if (ra > 0) { [[na, 0], [Ra, oa]].forEach(function (Ya) { va([[Ya[0], 0], [Ya[1], 0], [Ya[1], ra], [Ya[0], ra]], p, 0.7, "none", 0); if (sa > 0) { va([[Ya[0], 0], [Ya[1], 0], [Ya[1], sa], [Ya[0], sa]], q, 0.5, "none", 0); ua(Ya[0], sa, Ya[1], sa, "#1463C7", 0.25); } ua(Ya[0], ra, Ya[1], ra, "#7a5a2f", 0.4); }); if (sa > 0) Da(oa - 0.12, sa, ""); }
va([[na, -pa - 0.05], [-Qa, -pa - 0.05], [-Qa, 0], [na, 0]], p, 0.7, "none", 0); va([[Ra + Qa, -pa - 0.05], [oa, -pa - 0.05], [oa, 0], [Ra + Qa, 0]], p, 0.7, "none", 0); if (!(ra > 0)) { ua(na, 0, -Qa, 0, "#7a5a2f", 0.4); ua(Ra + Qa, 0, oa, 0, "#7a5a2f", 0.4); }
va([[ga, 0], [ga + Pa, 0], [ga + Pa, Sa], [ga, Sa]], q, 0.45, "none", 0); ua(ga, Sa, ga + Pa, Sa, "#1463C7", 0.3); Da(ga + Pa / 2, Sa, "Água " + g(Sa) + " cm");
ta(-Qa - 0.05, -pa - 0.05, Ra + 2 * Qa + 0.1, 0.05, "#efeadd", 0.13); ta(-Qa, -pa, Ra + 2 * Qa, pa, m, 0.5);
Aa(0, -1, Ua, Ta, true); Aa(Ra - ga, 1, Ua, Ta, false);
if (ia && ea.base.ferro) { Ba(-Qa, Ra + Qa, -ma, ea.base.ferro.cima, true, k, 1); Ba(-Qa, Ra + Qa, -pa + ma, ea.base.ferro.baixo, false, l, 1); za(Ra * 0.3, -ma, 0.12, 0.2, la.cima, k); za(Ra * 0.45, -pa + ma, 0.12, pa - ma + 0.2, la.baixo, l); }
var Xa = function (Ya) { return Ya < Sa ? i().GW * (Sa - Ya) : 0; }; if (Pa > 1.6) Ca(Ra - ga, -1, Xa, Sa, "#5aa3d8", "", 1); if (ra > 0) oa += 0.12 + Ca(oa + 0.12, 1, qa.p, ra, "#f0a48f", sa > 0 ? "Terra e água" : "Empuxo");
ya(na, 0, na, ha, -1, g(ha)); ya(na, -pa, na, 0, -1, g(pa)); ya(0, -pa - 0.05, ga, -pa - 0.05, 1, g(ga)); ya(ga, -pa - 0.05, ga + Pa, -pa - 0.05, 1, g(Pa)); ya(ga + Pa, -pa - 0.05, Ra, -pa - 0.05, 1, g(ga)); ya(-Qa, -pa - 0.05, Ra + Qa, -pa - 0.05, 2, g(Ra + 2 * Qa)); if (ra > 0) ya(oa, 0, oa, ra, 1, g(ra)); if (sa > 0) ya(oa, 0, oa, sa, 2, g(sa));
return { L: ja, x0: na, x1: oa, y0: -pa - 0.3, y1: Math.max(ha, ra) + 0.2, titulo: "Corte do reservatório" };
}
function E(ea, fa) {
var ga = ea.e, ha = ea.paredes[fa || 0], ia = ga.H, ja = ga.tanque, ka = ja ? ha.L + ga.t : (ga.lados === "presos" ? d(ga.L, 1) : Math.min(Math.max(1.6, d(ga.comprimento, 0) || 3), 6)), la = [], ma = Math.ceil(ia / 0.2 - 1e-6), na, oa, pa, qa = {}, ra = C(ea), sa = ea.base && ea.base.g ? ea.base.g.h : 0.2, ta = !ja && !(d(ga.comprimento, 0) <= 6 && d(ga.comprimento, 0) > 0) && ga.lados !== "presos";
["fora", "dentro"].forEach(function (xa) { var ya = ha.h[xa]; if (s(ya)) for (na = 0; na < ma; na += Math.max(1, Math.round(ya.s / 0.2))) qa[na] = 1; });
la.push({ t: "ret", x: -0.1, y: -sa, w: ka + 0.2, h: sa, f: m, p: 0.35 });
for (na = 0; na < ma; na++) { oa = na * 0.2; var ua = Math.min(0.2, ia - oa); for (pa = na % 2 ? -0.2 : 0; pa < ka - 0.005; pa += 0.4) { var va = Math.max(0, pa), wa = Math.min(ka, pa + 0.4); if (wa - va > 0.01) la.push({ t: "ret", x: va, y: oa, w: wa - va, h: ua, f: qa[na] ? o : n, p: 0.13 }); } }
["dentro", "fora"].forEach(function (xa) {
var ya = xa === "fora" ? k : l, za = ha.h[xa], Aa; if (s(za)) { for (na = 0; na < ma; na += Math.max(1, Math.round(za.s / 0.2))) la.push({ t: "lin", a: [0.03, na * 0.2 + (xa === "fora" ? 0.12 : 0.07)], b: [ka - 0.03, na * 0.2 + (xa === "fora" ? 0.12 : 0.07)], cor: ya, p: 0.35, tr: xa !== "fora" }); Aa = Math.max(1, Math.round(za.s / 0.2)) * (ma > Math.round(za.s / 0.2) * 2 ? 2 : 1) * 0.2; la.push({ t: "marca", x: ka - 0.12, y: Math.min(ia - 0.08, Aa + (xa === "fora" ? 0.12 : 0.07)), dx: 0.36, dy: xa === "fora" ? 0.18 : -0.18, s: ra[(fa || 0) + "h" + xa], cor: ya }); }
za = ha.v[xa]; if (s(za)) { var Ba = 0.1 + (xa === "fora" ? 0 : (ha.v.fora && s(ha.v.fora) ? 0.02 : 0)); for (pa = Ba; pa < ka - 0.02; pa += za.s) la.push({ t: "lin", a: [pa, -sa + 0.06], b: [pa, ia - 0.04], cor: ya, p: 0.45, tr: xa !== "fora" }); Aa = xa === "fora" || !s(ha.v.fora) ? 0 : 1; pa = Ba + za.s * (Aa + (Aa ? Math.max(1, Math.round(0.4 / za.s)) : 0)); if (pa > ka - 0.05) pa = Ba; la.push({ t: "marca", x: pa, y: ia - 0.06, dx: 0.05, dy: 0.2, s: ra[(fa || 0) + "v" + xa], cor: ya }); }
});
la.push({ t: "cota", a: [0, -sa], b: [ka, -sa], off: 1, s: g(ka) + (ta ? " (trecho)" : "") }); la.push({ t: "cota", a: [-0.1, 0], b: [-0.1, ia], off: -1, s: g(ia) });
return { L: la, x0: -0.1, x1: ka + 0.45, y0: -sa, y1: ia + 0.3, titulo: ja ? "Elevação das paredes " + ha.nome : "Elevação da parede" };
}
function F(ea) {
var fa = ea.e, ga = fa.t, ha = ea.paredes[0], ia = ea.base.g, ja = fa.tanque, ka = [], la = d(fa.cob, 4) / 100, ma = ia.h, na = ja ? ia.aba : Math.min(ia.bp, 0.3), oa = ja ? 0.55 : Math.min(ia.bt, 0.55), pa = na + ga, qa = pa + oa, ra = s(ha.v[ha.face]) ? ha.face : (ha.face === "fora" ? "dentro" : "fora"), sa = ha.v[ra], ta = d(sa.emenda, sa.fi * 0.045), ua = Math.max(0.6, Math.ceil((ta + 0.12) / 0.2) * 0.2), va, wa = ja ? -1 : 1, xa = (ra === "fora" ? 1 : -1) * wa, ya = xa > 0 ? na + sa.d : pa - sa.d, za = C(ea), Aa = -ma + la, Ba = sa.fi / 1000;
function Ca(Ha, Ia, Ja, Ka, La, Ma) { ka.push({ t: "lin", a: [Ha, Ia], b: [Ja, Ka], cor: La, p: Ma }); }
ka.push({ t: "ret", x: -0.03, y: -ma - 0.05, w: qa + 0.06, h: 0.05, f: "#efeadd", p: 0.13 }); ka.push({ t: "ret", x: 0, y: -ma, w: qa, h: ma, f: m, p: 0.5 });
for (va = 0; va < ua / 0.2 - 0.01; va++) { ka.push({ t: "ret", x: na, y: va * 0.2 + 0.01, w: ga, h: 0.19, f: n, p: 0.25 }); ka.push({ t: "ret", x: na + 0.028, y: va * 0.2, w: ga - 0.056, h: 0.2, f: "#d3d7dc", p: 0.13 }); }
[["cima", -la, 1], ["baixo", -ma + la, -1]].forEach(function (Ha) { var Ia = ea.base.ferro[Ha[0]]; if (!Ia) return; Ca(ja ? la : la, Ha[1], qa, Ha[1], Ha[2] > 0 ? k : l, 0.5); Ca(la, Ha[1], la, Ha[1] - Ha[2] * Math.min(0.18, ma - 2 * la), Ha[2] > 0 ? k : l, 0.5); for (var Ja = la + 0.05; Ja < qa - 0.02; Ja += ((ja ? Ia : Ia.dist || Ia).s) / 100) ka.push({ t: "bola", x: Ja, y: Ha[1] - Ha[2] * 0.012, r: 0.0045, cor: Ha[2] > 0 ? k : l }); ka.push({ t: "marca", x: qa - Math.min(0.2, oa * 0.4 + 0.05), y: Ha[1], dx: Math.min(0.2, oa * 0.4 + 0.05) + 0.07, dy: Ha[2] > 0 ? 0.04 : -0.01, s: za[Ha[0]], cor: Ha[2] > 0 ? k : l }); });
var Da = A(ea), Ea = Da.lado, Fa = Da.comp, Ga = ya - xa * (Ba + u); if (Fa > 0.05) Ca(Ga, Aa + t, Ga + Ea * Fa, Aa + t, "#8e44ad", 0.6); Ca(Ga, Aa + t, Ga, ta, "#8e44ad", 0.6); Ca(ya, 0.01, ya, ua, ra === "fora" ? k : l, 0.6);
ka.push({ t: "marca", x: ya, y: ua - 0.07, dx: xa * (ga * 0.5 + 0.1), dy: 0.02, s: za["0v" + ra], cor: ra === "fora" ? k : l }); ka.push({ t: "tx", x: pa + 0.13, y: ta * 0.42, s: "Espera " + sa.texto, al: "E", forte: 1 }); ka.push({ t: "lin", a: [Ga, ta * 0.42 + 0.01], b: [pa + 0.12, ta * 0.42 + 0.01], cor: r, p: 0.13 });
ka.push({ t: "cota", a: [0, 0], b: [0, ta], off: -1, s: g(ta) }); ka.push({ t: "cota", a: [0, -ma], b: [0, 0], off: -1, s: g(ma) }); ka.push({ t: "cota", a: xa > 0 ? [na, ua] : [ya, ua], b: xa > 0 ? [ya, ua] : [pa, ua], off: -1, s: g(sa.d) }); if (!ja || ga) ka.push({ t: "cota", a: [na, -ma - 0.05], b: [pa, -ma - 0.05], off: 1, s: g(ga) });
return { L: ka, x0: -0.05, x1: qa + 0.35, y0: -ma - 0.05, y1: ua + 0.1, titulo: "Pé da parede e espera" };
}
function G(ea) {
var fa = ea.e, ga = fa.t, ha = fa.A + 2 * ga, ia = fa.B + 2 * ga, ja = ea.base.g, ka = ja.aba, la = [];
la.push({ t: "ret", x: -ka, y: -ka, w: ha + 2 * ka, h: ia + 2 * ka, f: "#eef1f5", p: 0.35 }); la.push({ t: "ret", x: 0, y: 0, w: ha, h: ia, f: n, p: 0.5 }); la.push({ t: "ret", x: ga, y: ga, w: fa.A, h: fa.B, f: "#d6e8f7", p: 0.5 }); la.push({ t: "tx", x: ha / 2, y: ia / 2, s: f(fa.A * fa.B * d(fa.agua, 0), 1) + " m³ de água", al: "C", forte: 1 });
la.push({ t: "cota", a: [ga, -ka], b: [ga + fa.A, -ka], off: 1, s: g(fa.A) }); la.push({ t: "cota", a: [0, -ka], b: [ha, -ka], off: 2, s: g(ha) }); la.push({ t: "cota", a: [-ka, ga], b: [-ka, ga + fa.B], off: -1, s: g(fa.B) }); la.push({ t: "cota", a: [-ka, 0], b: [-ka, ia], off: -2, s: g(ia) });
return { L: la, x0: -ka, x1: ha + ka, y0: -ka, y1: ia + ka, titulo: "Planta do reservatório" };
}
function H(ea, fa) {
fa = fa || {}; var ga = fa.w || 640, ha = fa.h || 420, ia = 62, ja = 62, ka = 14, la = 58, ma = Math.min((ga - ia - ja) / (ea.x1 - ea.x0), (ha - ka - la) / (ea.y1 - ea.y0)), na = Math.ceil((ea.y1 - ea.y0) * ma + ka + la), oa = ia + ((ga - ia - ja) - (ea.x1 - ea.x0) * ma) / 2, pa = [], qa = 11;
function ra(va) { return h(oa + (va - ea.x0) * ma); } function sa(va) { return h(ka + (ea.y1 - va) * ma); } function ta(va) { return h(Math.max(0.5, va * 3)); }
function ua(va, wa, xa, ya, za, Aa) { return '<text x="' + va + '" y="' + wa + '" font-size="' + qa + '"' + (za ? ' font-weight="600"' : "") + ' text-anchor="' + (ya === "E" ? "start" : ya === "D" ? "end" : "middle") + '" fill="' + (Aa || r) + '" stroke="#fff" stroke-width="2.6" stroke-linejoin="round" paint-order="stroke">' + e(xa) + "</text>"; }
ea.L.forEach(function (va) {
if (va.t === "ret") pa.push('<rect x="' + ra(va.x) + '" y="' + sa(va.y + va.h) + '" width="' + h(va.w * ma) + '" height="' + h(va.h * ma) + '" fill="' + va.f + '" stroke="' + r + '" stroke-width="' + ta(va.p) + '"/>');
else if (va.t === "pol") pa.push('<polygon points="' + va.P.map(function (ya) { return ra(ya[0]) + "," + sa(ya[1]); }).join(" ") + '" fill="' + va.f + '" fill-opacity="' + (va.op == null ? 1 : va.op) + '"' + (va.cor && va.cor !== "none" ? ' stroke="' + va.cor + '" stroke-width="' + ta(va.p) + '"' : "") + "/>");
else if (va.t === "lin") pa.push('<line x1="' + ra(va.a[0]) + '" y1="' + sa(va.a[1]) + '" x2="' + ra(va.b[0]) + '" y2="' + sa(va.b[1]) + '" stroke="' + va.cor + '" stroke-width="' + ta(va.p) + '"' + (va.tr ? ' stroke-dasharray="6 3"' : "") + ' stroke-linecap="round"/>');
else if (va.t === "bola") pa.push('<circle cx="' + ra(va.x) + '" cy="' + sa(va.y) + '" r="' + h(Math.max(2, va.r * ma)) + '" fill="' + va.cor + '"/>');
else if (va.t === "circ") pa.push('<circle cx="' + ra(va.x) + '" cy="' + sa(va.y) + '" r="' + h(va.r * ma) + '" fill="#fff" stroke="' + r + '"/>');
else if (va.t === "seta") { var wa = ra(va.x), xa = sa(va.y); pa.push('<path d="' + (va.s === 0 ? "M" + wa + " " + xa + "l-3 -6h6z" : "M" + wa + " " + xa + "l" + (-6 * va.s) + " -3v6z") + '" fill="' + r + '"/>'); }
});
ea.L.forEach(function (va) {
if (va.t === "tx") pa.push(ua(ra(va.x), sa(va.y), va.s, va.al, va.forte));
else if (va.t === "marca") { var wa = ra(va.x), xa = sa(va.y), ya = ra(va.x + va.dx), za = sa(va.y + va.dy); pa.push('<path d="M' + wa + " " + xa + "L" + ya + " " + za + '" stroke="' + va.cor + '" stroke-width="1" fill="none"/><circle cx="' + ya + '" cy="' + za + '" r="10" fill="#fff" stroke="' + va.cor + '" stroke-width="1.3"/><text x="' + ya + '" y="' + h(za + 3.6) + '" font-size="10" font-weight="700" text-anchor="middle" fill="' + va.cor + '">' + e(va.s) + "</text>"); }
else if (va.t === "cota") { var Aa = Math.abs(va.a[1] - va.b[1]) < 1e-9, Ba = Math.abs(va.off) * 19 - 3, Ca; if (Aa) { Ca = h(sa(va.a[1]) + (va.off < 0 ? -Ba : Ba)); pa.push('<path d="M' + ra(va.a[0]) + " " + Ca + "H" + ra(va.b[0]) + "M" + ra(va.a[0]) + " " + h(Ca - 4) + "v8M" + ra(va.b[0]) + " " + h(Ca - 4) + 'v8" stroke="' + r + '" fill="none" stroke-width=".9"/>' + ua(h((ra(va.a[0]) + ra(va.b[0])) / 2), h(Ca + 11), va.s)); }
else { Ca = h(ra(va.a[0]) + (va.off < 0 ? -Ba : Ba)); var Da = h((sa(va.a[1]) + sa(va.b[1])) / 2); pa.push('<path d="M' + Ca + " " + sa(va.a[1]) + "V" + sa(va.b[1]) + "M" + h(Ca - 4) + " " + sa(va.a[1]) + "h8M" + h(Ca - 4) + " " + sa(va.b[1]) + 'h8" stroke="' + r + '" fill="none" stroke-width=".9"/><g transform="rotate(-90 ' + h(Ca - 5) + " " + Da + ')">' + ua(h(Ca - 5), Da, va.s) + "</g>"); } }
});
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + ga + " " + na + '" width="100%" role="img" aria-label="' + e(ea.titulo) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + ga + '" height="' + na + '" fill="#fff"/>' + pa.join("") + "</svg>";
}
function I(ea) { return !!(ea && ea.paredes && ea.base && ea.base.g && ea.paredes.every(function (fa) { return fa.M; })); }
function J(ea, fa) { return I(ea) ? H(D(ea), fa) : ""; }
function K(ea, fa, ga) { return I(ea) ? H(E(ea, fa), ga) : ""; }
function L(ea, fa) { return I(ea) && ea.e.tanque ? H(G(ea), fa) : ""; }
var M = [["p", "Empuxo", "kPa", 1, 1], ["Mv", "Momento em pé", "kN·m/m", 1, 1], ["Mh", "Momento deitado", "kN·m/m", 1, 1], ["w", "Deslocamento", "mm", 1, 1000]];
function N(ea) { return M.filter(function (fa) { return fa[0] !== "Mh" || (ea.e && ea.e.lados === "presos"); }).map(function (fa) { return { id: fa[0], nome: fa[1] }; }); }
function O(ea, fa) {
fa = fa || {}; if (!I(ea)) return null; var ga = ea.paredes[fa.parede || 0] || ea.paredes[0], ha = ga.casos[fa.caso || 0] || ga.casos[0], ia = M.filter(function (Oa) { return Oa[0] === fa.modo; })[0] || M[0], ja = ea.e.lados === "livres", ka = ja ? Math.min(2.2 * ha.H, Math.max(1, d(ea.e.comprimento, 0) || 3)) : ha.L, la = ka / ha.L, ma = fa.w || 640, na = fa.h || 360, oa = 46, pa = 84, qa = 24, ra = 34;
var sa = Math.min((ma - oa - pa) / ka, (na - qa - ra) / ha.H), ta = Math.ceil(ha.H * sa + qa + ra), ua = oa + (ma - oa - pa - ka * sa) / 2, va = ha[ia[0]], wa = ha.con.map(function (Oa) { return (Math.abs(va[Oa[0]]) + Math.abs(va[Oa[1]]) + Math.abs(va[Oa[2]]) + Math.abs(va[Oa[3]])) / 4 * ia[4]; }), xa = 0, ya, za = [], Aa = ia[3], Ba = 0; ha.nos.forEach(function (Oa, Pa) { if (Math.abs(va[Pa]) * ia[4] > xa) { xa = Math.abs(va[Pa]) * ia[4]; Ba = Pa; } }); while (Aa < 3 && xa > 0 && xa * Math.pow(10, Aa) < 20) Aa++;
var Ca = { modo: ia[0], min: 0, max: xa > 0 ? xa : 1, casas: Aa }; function Da(Oa) { return j() ? j().cor(Oa, Ca) : "#9db7dd"; } function Ea(Oa) { return h(ua + Oa * sa); } function Fa(Oa) { return h(qa + (ha.H - Oa) * sa); }
ha.con.forEach(function (Oa, Pa) { var Qa = ha.nos[Oa[0]], Ra = 1e9, Sa = -1e9, Ta = 1e9, Ua = -1e9, Va = Da(wa[Pa]); Oa.forEach(function (Wa) { var Xa = ha.nos[Wa]; Ra = Math.min(Ra, Xa.x); Sa = Math.max(Sa, Xa.x); Ta = Math.min(Ta, Xa.z); Ua = Math.max(Ua, Xa.z); }); if (ja && Ra > 1e-6) return; if (ja) { Ra = 0; Sa = ha.L; } za.push('<rect x="' + Ea(Ra * la) + '" y="' + Fa(Ua) + '" width="' + h((Sa - Ra) * la * sa + 0.4) + '" height="' + h((Ua - Ta) * sa + 0.4) + '" fill="' + Va + '"/>'); });
for (ya = 1; ya * 0.2 < ha.H - 0.01; ya++) za.push('<path d="M' + Ea(0) + " " + Fa(ya * 0.2) + "H" + Ea(ka) + '" stroke="#14233B" stroke-opacity=".14" stroke-width=".7"/>');
za.push('<rect x="' + Ea(0) + '" y="' + Fa(ha.H) + '" width="' + h(ka * sa) + '" height="' + h(ha.H * sa) + '" fill="none" stroke="#14233B" stroke-width="1.3"/><path d="M' + h(Ea(0) - 8) + " " + Fa(0) + "H" + h(Ea(ka) + 8) + '" stroke="#14233B" stroke-width="3"/>');
var Ga = ha.nos[Ba], Ha = ja ? ka / 2 : Ga.x, Ia = Math.max(Ea(0) + 34, Math.min(Ea(ka) - 34, Ea(Ha))), Ja = Math.max(Fa(ha.H) + 16, Math.min(Fa(0) - 8, Fa(Ga.z) - 7)); if (xa > 0) za.push('<circle cx="' + Ea(Ha) + '" cy="' + Fa(Ga.z) + '" r="3.4" fill="#fff" stroke="#14233B" stroke-width="1.4"/><text x="' + Ia + '" y="' + Ja + '" font-size="12" font-weight="700" text-anchor="middle" fill="#14233B" stroke="#fff" stroke-width="3" paint-order="stroke">' + f(xa, Aa) + "</text>");
za.push('<text x="' + h((Ea(0) + Ea(ka)) / 2) + '" y="' + h(Fa(0) + 20) + '" font-size="11" text-anchor="middle" fill="#14233B">' + (ja ? "igual em todo o comprimento" : g(ha.L) + " cm entre eixos") + '</text><text transform="rotate(-90 ' + h(Ea(0) - 12) + " " + h((Fa(0) + Fa(ha.H)) / 2) + ')" x="' + h(Ea(0) - 12) + '" y="' + h((Fa(0) + Fa(ha.H)) / 2) + '" font-size="11" text-anchor="middle" fill="#14233B">' + g(ha.H) + " cm</text>");
var Ka = ma - 62, La = Math.min(200, ta - qa - ra), Ma = qa + (ta - qa - ra - La) / 2; for (ya = 0; ya < 20; ya++) za.push('<rect x="' + Ka + '" y="' + h(Ma + La * ya / 20) + '" width="12" height="' + h(La / 20 + 0.5) + '" fill="' + Da(Ca.max * (1 - (ya + 0.5) / 20)) + '"/>');
for (ya = 0; ya <= 4; ya++) za.push('<text x="' + (Ka + 16) + '" y="' + h(Ma + La * (1 - ya / 4) + 4) + '" font-size="10.5" fill="#14233B">' + f(Ca.max * ya / 4, Aa) + "</text>"); za.push('<text x="' + Ka + '" y="' + h(Ma - 10) + '" font-size="10.5" font-weight="600" fill="#14233B">' + e(ia[2]) + "</text>");
var Na = ia[1] + (ea.e.tanque ? ", parede " + ga.nome : "") + (ga.casos.length > 1 ? ": " + ha.nome.toLowerCase() : "");
return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + ma + " " + ta + '" width="100%" role="img" aria-label="' + e(Na + ". Maior valor " + f(xa, Aa) + " " + ia[2]) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + ma + '" height="' + ta + '" fill="#fff"/>' + za.join("") + "</svg>", max: xa, un: ia[2], casas: Aa, titulo: Na, modo: ia[0] };
}
var P = [10, 20, 25, 50, 75, 100];
function Q(ea, fa, ga) { return P.filter(function (ha) { return (ea.x1 - ea.x0) * 1000 / ha <= fa && (ea.y1 - ea.y0) * 1000 / ha <= ga; })[0] || 125; }
function R(ea, fa, ga, ha, ia, ja, ka) {
var la = 1000 / ka; function ma(oa) { return ia + (oa - ha.x0) * la; } function na(oa) { return ja + (ha.y1 - oa) * la; }
ha.L.forEach(function (oa) {
if (oa.t === "ret") fa.caixa(ea, ma(oa.x), na(oa.y + oa.h), oa.w * la, oa.h * la, oa.f, 1, oa.p);
else if (oa.t === "pol") { var pa = oa.P.map(function (sa) { return [ma(sa[0]), na(sa[1])]; }); if (oa.cor && oa.cor !== "none") fa.poli(ea, pa, oa.f, oa.op, oa.p, oa.cor, true); else fa.poli(ea, pa, oa.f, oa.op, 0.01, "none", true); }
else if (oa.t === "lin") { if (oa.cor === k || oa.cor === l || oa.cor === "#8e44ad") fa.ferro(ea, ma(oa.a[0]), na(oa.a[1]), ma(oa.b[0]), na(oa.b[1]), oa.p, oa.cor); else ea.linha(ma(oa.a[0]), na(oa.a[1]), ma(oa.b[0]), na(oa.b[1]), oa.p >= 0.35 ? "MET-SECUNDARIO" : "MET-FINA"); }
else if (oa.t === "bola") fa.bola(ea, ma(oa.x), na(oa.y), Math.max(0.55, oa.r * la), oa.cor); else if (oa.t === "circ") ea.circ(ma(oa.x), na(oa.y), oa.r * la, "MET-SECUNDARIO");
else if (oa.t === "seta") { var qa = ma(oa.x), ra = na(oa.y); fa.poli(ea, oa.s === 0 ? [[qa, ra], [qa - 0.7, ra - 1.8], [qa + 0.7, ra - 1.8]] : [[qa, ra], [qa - 1.8 * oa.s, ra - 0.7], [qa - 1.8 * oa.s, ra + 0.7]], r, 1, 0.05, r, true); }
});
ha.L.forEach(function (oa) {
if (oa.t === "tx") ea.texto(ma(oa.x), na(oa.y), oa.s, 2.5, { al: oa.al === "E" ? "E" : oa.al === "D" ? "D" : "C", peso: oa.forte ? 0.2 : undefined });
else if (oa.t === "marca") { var pa = ma(oa.x) + (oa.dx < 0 ? -1 : 1) * Math.max(7, Math.abs(oa.dx) * la), qa = na(oa.y + oa.dy); ea.linha(ma(oa.x), na(oa.y), pa, qa, "MET-FINA"); fa.bola(ea, pa, qa, 3.1, "#fff"); ea.circ(pa, qa, 3.1, "MET-COTA"); ea.texto(pa, qa, oa.s, 2.3, { al: "C", meio: true, cor: oa.cor }); }
else if (oa.t === "cota") { var ra = Math.abs(oa.a[1] - oa.b[1]) < 1e-9, sa = 7.5 * Math.abs(oa.off); if (ra) ea.cota(ma(oa.a[0]), na(oa.a[1]), ma(oa.b[0]), na(oa.b[1]), oa.off < 0 ? sa : -sa, oa.s); else ea.cota(ma(oa.a[0]), na(oa.b[1]), ma(oa.b[0]), na(oa.a[1]), oa.off < 0 ? -sa : sa, oa.s); }
});
return (ha.y1 - ha.y0) * la;
}
function S(ea) { return ea && ea.texto ? ea.texto.replace(/ a cada /g, " c/").replace(" cm", "") : "-"; }
function T(ea, fa) {
var ga = ea.arrimo, ha = ga.e, ia = ea.D, ja = b("AcoPranchas", "./acopranchas.js"), ka = ia.E.T, la = ea.geo.area, ma = 222, na = la.w - ma - 12, oa = la.x + la.w - ma, pa = la.y + 2, qa = ha.tanque, ra = D(ga), sa, ta, ua;
sa = Q(ra, na - 60, la.h * 0.52 - 40); ta = (ra.y1 - ra.y0) * 1000 / sa; ja.tituloVista(ia, la.x + 4, pa, "CORTE", "ESCALA 1:" + sa); R(ia, fa, ja, ra, la.x + 30 + (na - 60 - (ra.x1 - ra.x0) * 1000 / sa) / 2, pa + 18, sa);
var va = pa + 18 + ta + 34, wa = la.y + la.h - va - 4, xa = ga.paredes.map(function (Fa, Ga) { return E(ga, Ga); }), ya = F(ga); if (qa) xa.unshift(G(ga));
xa.push(ya); var za = Math.ceil(xa.length / 2), Aa = na / 2, Ba = wa / za, Ca = Math.max.apply(null, xa.filter(function (Fa) { return Fa !== ya; }).map(function (Fa) { return Q(Fa, Aa - 48, Ba - 44); }));
xa.forEach(function (Fa, Ga) { var Ha = Fa === ya ? Q(Fa, Aa - 40, Ba - 34) : Ca, Ia = va + Ba * Math.floor(Ga / 2); ua = la.x + Aa * (Ga % 2); ja.tituloVista(ia, ua + 4, Ia, Fa.titulo.toUpperCase(), "ESCALA 1:" + Ha); R(ia, fa, ja, Fa, ua + 26 + Math.max(0, (Aa - 44 - (Fa.x1 - Fa.x0) * 1000 / Ha) / 2), Ia + 18, Ha); });
ja.tituloVista(ia, oa, pa, "QUADROS", "MEDIDAS EM CENTÍMETROS"); pa += 18; function Da(Fa, Ga, Ha) { ia.texto(oa, pa + 3, Fa, ka.marca, { peso: 0.2 }); pa += 6; pa += ia.tabela(oa, pa, Ga, Ha).h + 7; }
Da("FERROS", [{ t: "POS.", w: 16 }, { t: "FERRO CA-50", w: 50 }, { t: "ONDE", w: 144 }], B(ga).map(function (Fa) { return [Fa.n, S(Fa.b), Fa.onde.toUpperCase()]; }));
Da("EMPUXO USADO", [{ t: "SOLO", w: 104 }, { t: "PESO kN/m³", w: 38 }, { t: "SATURADO", w: 34 }, { t: "ATRITO", w: 34 }], !(ha.terra > 0) ? [["SEM TERRA POR FORA", "-", "-", "-"]] : (c(ha.camadas).length ? ha.camadas : [ha.solo]).map(function (Fa) { return [String(Fa.nome || "SOLO").toUpperCase(), f(Fa.gama, 1), f(Fa.gsat, 1), f(Fa.phi, 0) + "°"]; }));
Da("VERIFICAÇÕES", [{ t: "ITEM", w: 122 }, { t: "CALCULADO", w: 44 }, { t: "LIMITE", w: 44 }], U(ga).map(function (Fa) { return [Fa[0].toUpperCase(), Fa[1], Fa[2]]; }));
var Ea = ga.quant; Da("MATERIAIS" + (qa || d(ha.comprimento, 0) > 0 ? "" : " POR METRO DE MURO"), [{ t: "ITEM", w: 122 }, { t: "UN", w: 24 }, { t: "QUANTIDADE", w: 44 }], [["BLOCO DE " + g(ha.t) + " CM, fbk " + f(ga.classe.fbk, 0) + " MPa (COM 5% DE PERDA)", "un", String(Ea.blocos)], ["GRAUTE", "m³", f(Ea.graute)], ["CONCRETO fck " + f(d(ha.fck, 25), 0) + " MPa", "m³", f(Ea.concreto)], ["LASTRO", "m³", f(Ea.lastro)], ["FÔRMA", "m²", f(Ea.forma, 1)], ["AÇO CA-50", "kg", f(Ea.aco, 0)]]);
return { escala: "INDICADA" };
}
function U(ea) {
var fa = [], ga = ea.base, ha = ea.e, ia = ga && ga.est;
ea.paredes.forEach(function (ja) { var ka = ea.paredes.length > 1 ? " das paredes " + ja.nome : " da parede", la = ja.v && ja.v[ja.face]; if (s(la)) fa.push(["Momento em pé" + ka, f(1.4 * ja.M[ja.face].v, 1) + " kN·m/m", f(la.MRd, 1) + " kN·m/m", 1.4 * ja.M[ja.face].v <= la.MRd + 1e-6]); la = ja.h && ja.h[ja.face]; if (s(la) && ha.lados === "presos") fa.push(["Momento deitado" + ka, f(1.4 * ja.M[ja.face].h, 1) + " kN·m/m", f(la.MRd, 1) + " kN·m/m", 1.4 * ja.M[ja.face].h <= la.MRd + 1e-6]); if (ja.cis) fa.push(["Cortante no pé" + ka, f(ja.cis.tau) + " MPa", f(ja.cis.fvd) + " MPa", ja.cis.uso <= 1.0005]); if (ja.cisLado) fa.push(["Cortante no encontro" + ka, f(ja.cisLado.tau) + " MPa", f(ja.cisLado.fvd) + " MPa", ja.cisLado.uso <= 1.0005]); if (ja.desloc) fa.push(["Deslocamento final" + ka, f(ja.desloc.w * 1000, 1) + " mm", "máx. " + f(ja.desloc.lim * 1000, 1) + " mm", ja.desloc.ok]); });
if (ia) { fa.push(["Tombamento, fator de segurança", ia.fsT >= 99 ? "-" : f(ia.fsT), "mín. " + f(ha.fsTomb, 1), ia.passaT]); fa.push(["Deslizamento, fator de segurança", ia.fsD >= 99 ? "-" : f(ia.fsD), "mín. " + f(ha.fsDesliz, 1), ia.passaD]); fa.push(["Pressão no solo", f(ia.sMax, 0) + " kPa", f(ha.sigAdm, 0) + " kPa", ia.passaS]); }
else if (ga) { fa.push(["Pressão no solo, cheio", f(ga.sig, 0) + " kPa", f(ha.sigAdm, 0) + " kPa", ga.sig <= ha.sigAdm + 1e-6]); if (ga.U > 0) fa.push(["Flutuação, vazio", f(ga.fsF), "mín. 1,1", ga.fsF >= 1.1 - 1e-9]); }
return fa;
}
function V(ea) {
var fa = ea.e, ga = []; ga.push("Todos os furos cheios de graute, fiada por fiada, com o ferro em pé já no lugar. Ferro deitado dentro de canaleta."); ea.paredes.forEach(function (ia) { ["fora", "dentro"].forEach(function (ja) { var ka = ia.v && ia.v[ja]; if (s(ka)) ga.push("Ferro em pé" + (ea.paredes.length > 1 ? " das paredes " + ia.nome : "") + " encostado na " + (ja === "fora" ? (fa.tanque ? "face de fora" : "face da terra") : (fa.tanque ? "face da água" : "face livre")) + ", com espaçador: eixo a " + g(ka.d) + " cm da face oposta. No meio do furo a parede perde resistência."); }); }); var ha = []; ea.paredes.forEach(function (ia) { ["fora", "dentro"].forEach(function (ja) { var ka = ia.v && ia.v[ja]; if (ka && ka.ok && ka.emenda) { var la = "Ø " + f(ka.fi, ka.fi % 1 ? 1 : 0) + ", " + g(ka.emenda) + " cm"; if (ha.indexOf(la) < 0) ha.push(la); } }); }); ga.push("As esperas do ferro em pé saem da base e emendam por traspasse" + (ha.length ? ": " + ha.join("; ") : "") + ". Cobrimento da base: " + f(d(fa.cob, 4), 0) + " cm.");
if (fa.tanque) ga.push("Impermeabilizar por dentro" + (fa.terra > 0 ? " e por fora" : "") + ", com tela nos cantos. Encher para teste antes de reaterrar."); else { ga.push(fa.naFora > 0 ? "Calculado com água atrás da parede até " + g(fa.naFora) + " cm acima da base." : "Dreno de brita com manta e tubo furado atrás da parede, com saída livre. Sem ele a água empurra a parede e este cálculo não vale."); ga.push(fa.topo === "travado" ? "Reaterrar só depois da laje de cima pronta e com resistência." : "Reaterrar em camadas finas, com compactador leve perto da parede."); }
ga.push("O engenheiro confere o solo no fundo da vala antes de concretar."); return ga;
}
function W(ea, fa) {
var ga = b("AlvCaderno", "./alvcaderno.js"); fa = fa || {}; if (!I(ea)) return { ok: false, folhas: [], avisos: ["Calcule antes de gerar a prancha."] }; if (!ga || !ga.folhasDe) return { ok: false, folhas: [], avisos: ["O motor de pranchas não carregou."] };
var ha = ea.uso === "reservatorio" ? "RESERVATÓRIO EM BLOCO ESTRUTURAL" : "CONTENÇÃO EM BLOCO ESTRUTURAL", ia = {}, ja; for (ja in fa) ia[ja] = fa[ja]; ia.codigo = fa.codigo || "EST-CON";
return ga.folhasDe([{ id: "arrimo", titulo: ha, fn: function (ka) { ka.arrimo = ea; return T(ka, ga.CANETA); } }], { avisos: [] }, ia, { id: "alvarrimo", nome: ha, notas: function () { return [{ titulo: "NOTAS", numerar: true, itens: ["Medidas em centímetros. Conferir na obra."].concat(V(ea)) }, { titulo: "MATERIAIS", itens: [(ea.e.material === "concreto" ? "Bloco de concreto" : "Bloco cerâmico estrutural") + " de " + g(ea.e.t) + " cm, fbk " + f(ea.classe.fbk, 0) + " MPa. Prisma oco fpk " + f(ea.classe.fpk, 1) + " MPa.", "Argamassa de " + f(ea.classe.fa, 0) + " MPa. Graute fgk " + f(ea.classe.fgk, 0) + " MPa.", "Concreto fck " + f(d(ea.e.fck, 25), 0) + " MPa. Aço CA-50."] }]; } });
}
function X() { return b("BimArmadura", "./bimarmadura.js"); }
function Y(ea, fa) { var ga = [], ha; for (ha = y; ha < ea - 0.02; ha += fa) ga.push(ha); return ga; }
function Z(ea, fa, ga) { var ha = [], ia = Math.max(2, Math.ceil((fa - ea) / ga - 1e-6) + 1), ja; for (ja = 0; ja < ia; ja++) ha.push(ea + (fa - ea) * ja / (ia - 1)); return ha; }
function _(ea) { var fa = [], ga = 0; while (ga < ea.length) { var ha = ga + 1 < ea.length ? ea[ga + 1] - ea[ga] : 0, ia = 1; while (ga + ia < ea.length && Math.abs(ea[ga + ia] - ea[ga + ia - 1] - ha) < 1e-6) ia++; fa.push({ x: ea[ga], n: ia, p: ia > 1 ? ha : 0 }); ga += ia; } return fa; }
function $(ea, fa) { var ga = fa[0] - ea[0], ha = fa[1] - ea[1], ia = Math.sqrt(ga * ga + ha * ha) || 1, ja = [ga / ia, ha / ia]; return { o: [(ea[0] + fa[0]) / 2, (ea[1] + fa[1]) / 2], X: ja, Z: [-ja[1], ja[0]], L: ia }; }
function aa(ea, fa, ga) { return [ea[0] + fa[0] * ga, ea[1] + fa[1] * ga]; }
function ba(ea, fa, ga, ha, ia, ja) {
function ka(na, oa) { return [na * ea.X[0] + oa * ea.X[1], na * ea.Z[0] + oa * ea.Z[1]]; }
var la = ha.map(function (na) { var oa = ka(na[0] - ea.o[0], na[2] - ea.o[1]); return [oa[0] * 1000, na[1] * 1000, oa[1] * 1000]; }), ma = ja ? ka(ja[0], ja[2]) : null;
return X().item(fa, ga, la, ma && ia > 1 ? [[ia, ma[0] * 1000, ja[1] * 1000, ma[1] * 1000]] : []);
}
function ca(ea, fa) {
var ga = { paredes: [], base: "" }, ha = X(); if (!ha || !I(ea) || !fa) return ga;
var ia = ea.e, ja = ia.H, ka = ea.base.g, la = ia.tanque, ma = d(ia.cob, 4) / 100, na = ka.h, oa = Math.ceil(ja / 0.2 - 1e-6), pa = A(ea), qa = [], ra, sa = fa.base;
ra = sa.tipo === "radier" ? { o: sa.centro, X: [1, 0], Z: [0, 1] } : $(sa.p0, sa.p1);
c(fa.paredes).forEach(function (Aa) {
var Ba = $(Aa.p0, Aa.p1), Ca = Ba.L + 2 * d(Aa.ini, 0), Da = ea.paredes[Aa.k || 0], Ea = d(Aa.esp, ia.t), Fa = [], Ga = [Ba.X[0], Ba.X[1]];
function Ha(Ia, Ja, Ka) { var La = aa(aa(Ba.o, Ba.X, Ia), Ba.Z, Ka); return [La[0], Ja, La[1]]; }
["fora", "dentro"].forEach(function (Ia) {
var Ja = Aa.fora * (Ia === "fora" ? 1 : -1), Ka = Da.v[Ia], La = Da.h[Ia], Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta;
if (s(Ka)) {
Ma = Ja * (Ea / 2 - (ia.t - Ka.d)); Na = Y(Ca, Ka.s); if (Aa.canto) Na = Na.filter(function (Ua) { return Ua > ia.t && Ua < Ca - ia.t; });
Pa = Ma - Ja * (Ka.fi / 1000 + u); Qa = d(Ka.emenda, Ka.fi * 0.045); Oa = la ? -Aa.fora : pa.lado * Aa.fora;
_(Na).forEach(function (Ua) {
var Va = Ua.x - Ca / 2, Wa = [Ga[0] * Ua.p, 0, Ga[1] * Ua.p], Xa = [Ha(Va, na + Qa, Pa), Ha(Va, ma + t, Pa)];
Fa.push(ba(Ba, Ka.fi, "L", [Ha(Va, v, Ma), Ha(Va, ja - w, Ma)], Ua.n, Wa));
if (pa.comp > 0.05) Xa.push(Ha(Va, ma + t, Pa + Oa * pa.comp));
qa.push(ba(ra, Ka.fi, "A", Xa, Ua.n, Wa));
});
}
if (s(La)) {
Ma = Ja * (Ea / 2 - (ia.t - La.d)); Sa = Math.max(1, Math.round(La.s / 0.2)); Ta = 0; for (Ra = 0; Ra < oa; Ra += Sa) Ta++;
Fa.push(ba(Ba, La.fi, "P", [Ha(x - Ca / 2, 0.1, Ma), Ha(Ca / 2 - x, 0.1, Ma)], Ta, [0, Sa * 0.2, 0]));
}
});
ga.paredes.push(ha.juntar(Fa));
});
function ta(Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia) {
_(Ha).forEach(function (Ja) {
function Ka(Oa, Pa, Qa) { var Ra = aa(aa(ra.o, Aa, Oa), Ba, Qa); return [Ra[0], Pa, Ra[1]]; }
var La = ma + Ea / 2000 - Ca / 2, Ma = Ja.x - Da / 2, Na = [Ka(La, Fa, Ma), Ka(-La, Fa, Ma)];
if (Ga > 0.02) { Na.unshift(Ka(La, Fa + (Ia === "S" ? -Ga : Ga), Ma)); Na.push(Ka(-La, Fa + (Ia === "S" ? -Ga : Ga), Ma)); }
qa.push(ba(ra, Ea, Ia, Na, Ja.n, [Ba[0] * Ja.p, 0, Ba[1] * Ja.p]));
});
}
function ua(Aa, Ba, Ca) { return Math.min(0.18, na - 2 * ma - Ba / 1000, Ca ? Aa - ma - Ba / 2000 : na - ma - Ba / 2000 - Aa); }
function va(Aa, Ba, Ca) { var Da = [], Ea; for (Ea = ma + z; Ea < Aa - ma; Ea += Math.max(0.05, Ba / 100)) Da.push(Math.min(Ea, Aa - ma - Ca / 2000)); return Da; }
var wa = ea.base.ferro || {}, xa, ya, za = la && ia.A <= ia.B;
if (la) { xa = sa.u; ya = [-xa[1], xa[0]]; }
[["cima", "S", 1], ["baixo", "L", -1]].forEach(function (Aa) {
var Ba = wa[Aa[0]]; if (!Ba) return; var Ca = Ba.fi, Da = Aa[2] > 0 ? na - ma - Ca / 2000 : ma + Ca / 2000, Ea = ua(Da, Ca, Aa[2] > 0), Fa = Ba.s / 100, Ga, Ha, Ia, Ja, Ka;
if (la) {
Ga = za ? xa : ya; Ha = za ? ya : xa; Ia = za ? ka.A : ka.B; Ja = za ? ka.B : ka.A; Ka = Da - Aa[2] * Ca / 1000;
ta(Ga, Ha, Ia, Ja, Ca, Da, Ea, Z(ma + Ca / 2000, Ja - ma - Ca / 2000, Fa), Aa[1]);
ta(Ha, Ga, Ja, Ia, Ca, Ka, ua(Ka, Ca, Aa[2] > 0), va(Ia, Ba.s, Ca), Aa[1]);
return;
}
var La = ra.L, Ma = ea.base.est.B, Na = [ra.Z[0] * sa.fora, ra.Z[1] * sa.fora], Oa = Ba.dist;
ta(Na, ra.X, Ma, La, Ca, Da, Ea, Z(ma + Ca / 2000, La - ma - Ca / 2000, Fa), Aa[1]);
if (!Oa) return; Ka = Da - Aa[2] * (Ca + Oa.fi) / 2000;
_(va(Ma, Oa.s, Oa.fi)).forEach(function (Pa) {
function Qa(Ra, Sa) { var Ta = aa(aa(ra.o, ra.X, Ra), Na, Sa); return [Ta[0], Ka, Ta[1]]; }
qa.push(ba(ra, Oa.fi, Aa[1], [Qa(ma + Oa.fi / 2000 - La / 2, Pa.x - Ma / 2), Qa(La / 2 - ma - Oa.fi / 2000, Pa.x - Ma / 2)], Pa.n, [Na[0] * Pa.p, 0, Na[1] * Pa.p]));
});
});
ga.base = ha.juntar(qa); return ga;
}
var da = { armadura: ca, _pecas: { corte: D, elevacao: E, pe: F }, corte: J, elevacao: K, planta: L, modos: N, mapa: O, ferros: B, detalhe: function (ea, fa) { return I(ea) ? H(F(ea), fa) : ""; }, conferencia: U, notas: V, prancha: W, pronto: I };
a.AlvArrimoDes = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
