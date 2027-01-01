/*RA:c4c46dad4bd52df54a5cd0569e6cb7ae:5a37381008cb08b4f5c46d52e97f8cfb*/
(function (a) {
"use strict";
function b(Ga, Ha) {
if (a[Ga]) return a[Ga];
if (typeof require === "function") { try { return require(Ha); } catch (Ia) { } }
return null;
}
function c() { return b("BimRevest", "./bimrevest.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e() { return b("BimCurva", "./bimcurva.js"); }
function f() { return b("BimPintar", "./bimpintar.js"); }
function g() { return b("BimDelimita", "./bimdelimita.js"); }
function h(Ga, Ha) { if (Ga == null || Ga === "") return Ha; var Ia = Number(Ga); return isFinite(Ia) ? Ia : Ha; }
function i(Ga) { return Array.isArray(Ga) ? Ga : []; }
function j(Ga) { return Ga == null ? "" : String(Ga); }
function k(Ga) { return Math.round(Ga * 1e4) / 1e4; }
function l(Ga, Ha) { return Ga.c0 + Ga.c1 * Ha; }
function m(Ga) { return Ga <= 12 ? 90000 : (Ga <= 30 ? 42000 : (Ga <= 80 ? 18000 : 9000)); }
var n = { tipo: "pele", esp: 0.003 };
function o(Ga) { if (!Ga.divFaces) return Ga; var Ha = {}, Ia; for (Ia in Ga) Ha[Ia] = Ga[Ia]; Ha.divFaces = null; return Ha; }
function p(Ga, Ha, Ia, Ja) {
var Ka = f(), La = d(), Ma = e(), Na = Ka.tipoDe(Ga), Oa, Pa, Qa;
if (Na === "parede" && Ka.FACES_EXTRA && Ka.FACES_EXTRA[Ha]) return q(Ga, Ha, Ja);
if (Na === "parede" && Ga.arco && Ma && Ma.modelo) return u(Ga, Ha, Ia);
if (Na === "parede") {
Pa = Ka.desenhoRegiao(o(Ga), Ha, 0, Ia); if (!Pa || !Pa.poli) return null; Oa = La.frameDe(Ga); Qa = Ka.alturaDaParede(Ga);
var Ra = Pa.poli[0][0], Sa = Pa.poli[1][0], Ta = Pa.poli.map(function (Ua) { return [Ua[0] === Ra ? Ra - 1 : (Ua[0] === Sa ? Sa + 1 : Ua[0]), Ua[1]]; });
return { poli: Pa.poli, larga: Ta, furos: Pa.furos.concat(N(Ga, Oa, Pa.w > 0 ? 1 : -1, Ha)), m: { u0: Ra, u1: Sa, L: Oa.L, y0: Oa.y0, H: Qa }, f: Oa, s: Pa.w > 0 ? 1 : -1 };
}
if (Na === "laje" || Ha === "fundo-viga") return v(Ga, Ha, Ia);
if (Na !== "pilar" && Na !== "viga") return null;
Pa = Ka.desenhoRegiao(Ga, Ha, 0, null); if (!Pa || !Pa.poli) return null; Oa = Pa.frame;
return { poli: Pa.poli, larga: Pa.poli, furos: Pa.furos || [], m: { u0: Pa.poli[0][0], u1: Pa.poli[1][0], L: Oa.L, y0: Oa.y0, H: Oa.H }, f: Oa, s: Pa.w > 0 ? 1 : -1 };
}
function q(Ga, Ha, Ia) {
var Ja = f(), Ka = Ja.desenhoRegiao(Ga, Ha, 0, null), La = Ia || {}; if (!Ka) return null;
if (Ha === "topo-parede") {
var Ma = Ja.contornoTopo(Ga, Ia), Na = Y(Ma, [], Ja.topoPlano(Ga), true); if (!Na) return null;
Na.larga = Na.poli; Na.m = { plano: true, dx: Ma[0][0] - Na.M.x, dy: Na.M.z - Ma[0][1], vira: true }; Na.origem = Ma[0]; return Na;
}
var Oa = Ka.frame, Pa = Ka.poli[0][0], Qa = Ka.poli[1][0], Ra = Ha === "ponta-fim";
var Sa = Ra ? h(La.w1, 0) : h(La.w0, 0), Ta = Ra ? h(La.w0, 0) : h(La.w1, 0), Ua = Ka.poli.map(function (Va) { return [Va[0] === Pa ? Pa - Sa : Qa + Ta, Va[1]]; });
return { poli: Ua, larga: Ua, furos: [], m: { u0: Pa, u1: Qa, L: Oa.L, y0: Oa.y0, H: Oa.H }, f: Oa, s: 1 };
}
function r(Ga, Ha) {
var Ia = 0, Ja = c(); Object.keys(Ga.revests || {}).forEach(function (Ka) { var La = Ga.revests[Ka]; if (Ka.split("|")[0] === Ha && Ja.valido(La.rev) && La.de == null && La.ate == null && !La.forma) Ia = Math.max(Ia, Ja.receita(La.rev).esp); }); return Ia;
}
function s(Ga) { return f().topoPlano && f().topoPlano(Ga) != null; }
function t(Ga, Ha) {
var Ia = { w1: r(Ga, L(Ga, 1)), w0: r(Ga, L(Ga, -1)) };
if (Ha === "topo-parede") { Ia.u0 = f().pontaUnida(Ga, "ponta-ini") ? 0 : r(Ga, "ponta-ini"); Ia.u1 = f().pontaUnida(Ga, "ponta-fim") ? 0 : r(Ga, "ponta-fim"); }
return Ia.w0 || Ia.w1 || Ia.u0 || Ia.u1 ? Ia : null;
}
function u(Ga, Ha, Ia) {
var Ja = e().modelo(Ga); if (!Ja || !Ja.ok) return null;
var Ka = K(Ga, Ha), La = Ja.rho(Ka * Ja.t / 2) / Ja.R, Ma = -Ja.L / 2 * La, Na = Ja.L / 2 * La, Oa = i(Ia).map(function (Qa) {
if (Qa.nicho && Qa.nicho.face !== Ha) return null;
var Ra = Ja.y0 + h(Qa.y0, 0), Sa = Ja.y0 + h(Qa.y1, 0), Ta = h(Qa.x0, 0) * La, Ua = h(Qa.x1, 0) * La;
return Sa - Ra > 1e-6 ? [[Ta, Ra], [Ua, Ra], [Ua, Sa], [Ta, Sa]] : null;
}).filter(Boolean), Pa = [[Ma, Ja.y0], [Na, Ja.y0], [Na, Ja.y1], [Ma, Ja.y1]];
return { poli: Pa, larga: Pa, furos: Oa, m: { u0: Ma, u1: Na, L: Ja.L, y0: Ja.y0, H: Ja.y1 - Ja.y0, k: La }, s: Ka, W: Ja, k: La };
}
function v(Ga, Ha, Ia) {
var Ja = d(), Ka = Ja.frameDe(Ga), La = Ha === "topo", Ma;
if (Ga.contorno) { var Na = e(); Ma = Na && Na.temArco && Na.temArco(Ga.contorno) && Na.pontosContorno ? Na.pontosContorno(Ga.contorno).map(function (Pa) { return Array.isArray(Pa) ? Pa : [Pa.x, Pa.z]; }) : Z(Ga.contorno); }
else Ma = [[-Ka.L / 2, -Ka.t / 2], [Ka.L / 2, -Ka.t / 2], [Ka.L / 2, Ka.t / 2], [-Ka.L / 2, Ka.t / 2]].map(function (Pa) { return Ja.aMundo(Ka, Pa[0], Pa[1]); });
if (!Ma || Ma.length < 3) return null;
var Oa = Y(Ma, i(Ga.furos).map(function (Pa) { return Z(Pa.pts); }).concat($(Ma, Ka.y1, Ia && Ia.ralos)), La ? Ka.y1 : Ka.y0, La); if (!Oa) return null;
Oa.larga = Oa.poli; Oa.m = { plano: true, dx: Ma[0][0] - Oa.M.x, dy: La ? Oa.M.z - Ma[0][1] : Ma[0][1] - Oa.M.z, vira: La }; Oa.origem = Ma[0]; return Oa;
}
function w(Ga, Ha, Ia) {
var Ja = c(), Ka = g(), La = f(), Ma = [], Na = {}; if (!Ja || !Ka || !La || !Ga || !Ga.revests) return Ma;
if (La.tipoDe(Ga) === "platibanda") return x(Ga);
Object.keys(Ga.revests).forEach(function (Oa) { var Pa = Oa.split("|"); if (La.faceOk(Ga, Pa[0])) (Na[Pa[0]] = Na[Pa[0]] || []).push({ k: Pa[1], p: Ga.revests[Oa] }); });
Object.keys(Na).sort().forEach(function (Oa) {
var Pa = p(Ga, Oa, La.tipoDe(Ga) === "parede" ? Ha : Ia), Qa = []; if (!Pa) return;
Na[Oa].sort(function (Ra, Sa) { return h(Sa.p.ordem, 0) - h(Ra.p.ordem, 0) || (Ra.k < Sa.k ? 1 : -1); }).forEach(function (Ra) {
var Sa = Ka.limites(Ra.p, Pa.m).concat(Qa), Ta = Ja.regiao(Pa.poli, Pa.furos, Sa);
var Ua = Na[Oa].length > 1 ? Ja.regiao(Pa.larga, [], Sa) : null;
Ma.push({ face: Oa, camada: Ra.k, p: Ra.p, base: Pa, lims: Sa, R: Ta, area: Ta.area });
if (Ua) Ua.partes.forEach(function (Va) { Qa.push({ s: -1, p: Va.p }); });
});
});
return Ma;
}
function x(Ga) {
var Ha = g(), Ia = c(), Ja = [];
Object.keys(Ga.revests).forEach(function (Ka) {
var La = Ka.split("|"), Ma = Ga.revests[Ka], Na = aa(Ga, La[0], U(Ma)).map(function (Pa) { var Qa = Pa.poli[1][0], Ra = Pa.poli[2][1]; Pa.lims = Ha.limites({ de: Ma.de, ate: Ma.ate }, { u0: 0, u1: Qa, L: Qa, y0: 0, H: Ra }).map(function (Sa) { return Sa; }); Pa.R = Ia.regiao(Pa.poli, [], Pa.lims); return Pa; }), Oa = 0;
Na.forEach(function (Pa) { Oa += Pa.R.area; }); Ja.push({ face: La[0], camada: La[1], p: Ma, trechos: Na, area: Oa });
});
return Ja;
}
function y(Ga, Ha, Ia, Ja) {
var Ka = w(Ga, Ja).filter(function (Ma) { return Ma.face === Ha && Ma.R; }); if (!Ka.length || !Ia || !Ia.poli) return null;
var La = []; Ka.forEach(function (Ma) { Ma.R.partes.forEach(function (Na) { La.push({ s: -1, p: Na.p }); }); });
return z(c().regiao(Ia.poli, Ia.furos, La));
}
function z(Ga) {
var Ha = c()._g, Ia = [], Ja = [];
Ga.partes.forEach(function (Ka) { Ha.recortar(Ka.p, Ga).forEach(function (La) { var Ma = Ia.length / 2, Na; La.forEach(function (Oa) { Ia.push(Oa[0], Oa[1]); }); for (Na = 1; Na + 1 < La.length; Na++) Ja.push(Ma, Ma + Na, Ma + Na + 1); }); });
return { pos: Ia, idx: Ja };
}
function A(Ga) {
var Ha = c(), Ia = Ha.regiao(Ga.poli, Ga.furos, Ga.limites), Ja = {}, Ka = [], La = 0, Ma = 2e3, Na;
function Oa(bb, cb) {
var db = Math.round(bb * Ma), eb = Math.round(cb * Ma), fb, gb, hb; for (fb = -1; fb < 2; fb++) for (gb = -1; gb < 2; gb++) { hb = Ja[(db + fb) + "," + (eb + gb)]; if (hb && Math.abs(hb.p[0] - bb) < 4e-4 && Math.abs(hb.p[1] - cb) < 4e-4) return hb; }
return (Ja[db + "," + eb] = { p: [bb, cb], viz: [] });
}
Ia.linhas.forEach(function (bb) { var cb = Oa(bb[0], bb[1]), db = Oa(bb[2], bb[3]); if (cb !== db) { cb.viz.push(db); db.viz.push(cb); } });
function Pa(bb, cb) { bb.viz.splice(bb.viz.indexOf(cb), 1); cb.viz.splice(cb.viz.indexOf(bb), 1); }
for (Na in Ja) while (Ja[Na].viz.length) {
var Qa = Ja[Na], Ra = Qa, Sa = Ra.viz[0], Ta = [Ra.p], Ua = 0; Pa(Ra, Sa);
while (Sa !== Qa && Ua++ < 20000) {
Ta.push(Sa.p); if (!Sa.viz.length) break;
var Va = Sa.p[0] - Ra.p[0], Wa = Sa.p[1] - Ra.p[1], Xa = null, Ya = Infinity;
Sa.viz.forEach(function (bb) { var cb = bb.p[0] - Sa.p[0], db = bb.p[1] - Sa.p[1], eb = Math.atan2(Va * db - Wa * cb, Va * cb + Wa * db); if (-eb < Ya) { Ya = -eb; Xa = bb; } });
Ra = Sa; Sa = Xa; Pa(Ra, Sa);
}
if (Sa === Qa && Ta.length > 2) Ka.push(E(Ta)); else La++;
}
Ka = Ka.filter(function (bb) { return bb.length > 2 && Math.abs(B(bb)) > 1e-5; });
var Za = [], _a = []; Ka.forEach(function (bb) {
var cb = 0, db = D(bb); Ka.forEach(function (eb) { if (eb !== bb && C(eb, db)) cb++; }); (cb % 2 ? _a : Za).push(bb);
});
var $a = Za.map(function (bb) { return { p: B(bb) < 0 ? bb.slice().reverse() : bb, furos: [] }; }), ab = 0;
_a.forEach(function (bb) { var cb = D(bb), db = null; $a.forEach(function (eb) { if (C(eb.p, cb) && (!db || Math.abs(B(eb.p)) < Math.abs(B(db.p)))) db = eb; }); if (db) db.furos.push(bb); });
$a.forEach(function (bb) { ab += Math.abs(B(bb.p)); bb.furos.forEach(function (cb) { ab -= Math.abs(B(cb)); }); });
if (!La && Math.abs(ab - Ia.area) < Math.max(0.002, Ia.area * 0.002)) return $a;
return Ha.pedacos(Ia).map(function (bb) { return { p: bb, furos: [] }; });
}
function B(Ga) { var Ha = 0, Ia = Ga.length, Ja, Ka; for (Ja = 0; Ja < Ia; Ja++) { Ka = Ga[(Ja + 1) % Ia]; Ha += Ga[Ja][0] * Ka[1] - Ka[0] * Ga[Ja][1]; } return Ha / 2; }
function C(Ga, Ha) { return g().dentroDe(Ga, Ha[0], Ha[1]); }
function D(Ga) {
var Ha = Ga.length, Ia = -1, Ja = null, Ka, La, Ma, Na; for (Ka = 0; Ka < Ha; Ka++) { La = Ga[Ka]; Ma = Ga[(Ka + 1) % Ha]; Na = Math.pow(Ma[0] - La[0], 2) + Math.pow(Ma[1] - La[1], 2); if (Na > Ia) { Ia = Na; Ja = [La, Ma]; } }
Na = Math.sqrt(Ia) || 1; var Oa = (Ja[0][0] + Ja[1][0]) / 2, Pa = (Ja[0][1] + Ja[1][1]) / 2, Qa = -(Ja[1][1] - Ja[0][1]) / Na * 1e-4, Ra = (Ja[1][0] - Ja[0][0]) / Na * 1e-4; return C(Ga, [Oa + Qa, Pa + Ra]) ? [Oa + Qa, Pa + Ra] : [Oa - Qa, Pa - Ra];
}
function E(Ga) { var Ha = Ga.length; return Ga.filter(function (Ia, Ja) { var Ka = Ga[(Ja + Ha - 1) % Ha], La = Ga[(Ja + 1) % Ha], Ma = Ia[0] - Ka[0], Na = Ia[1] - Ka[1], Oa = La[0] - Ia[0], Pa = La[1] - Ia[1], Qa = Math.sqrt((Ma * Ma + Na * Na) * (Oa * Oa + Pa * Pa)) || 1; return Math.abs(Ma * Pa - Na * Oa) / Qa > 1e-4 || Ma * Oa + Na * Pa < 0; }); }
function F(Ga, Ha, Ia) {
if (!Ga.R || Ha == null || Ia == null || (Ha < -1e8 && Ia > 1e8)) return Ga.area;
var Ja = c()._g, Ka = 0;
Ga.R.partes.forEach(function (La) {
if (La.bb[1] >= Ia || La.bb[3] <= Ha) return;
var Ma = Ja.corta(Ja.corta(La.p, 0, 1, Ia), 0, -1, -Ha); if (Ma.length < 3) return;
Ja.recortar(Ma, Ga.R).forEach(function (Na) { Ka += Math.abs(Ja.area(Na)); });
});
return Ka;
}
function G(Ga, Ha) { var Ia = e() && e().modelo ? e().modelo(Ga) : null; return Ia && Ia.ok && Ia.arco ? Ia.local([h(Ha.x, 0), h(Ha.z, 0)])[0] + Ia.L / 2 : null; }
function H(Ga, Ha) { var Ia = e() && e().modelo ? e().modelo(Ga) : null; return Ia && Ia.ok && Ia.arco ? Ia.local([h(Ha.x, 0), h(Ha.z, 0)])[1] : null; }
function I(Ga, Ha, Ia) {
var Ja = {}, Ka = c(), La = f(); if (!Ka || !La) return Ja;
i(Ga && Ga.caixas).forEach(function (Ma) {
if (!Ma || Ma.tipo !== "parede" || !Ma.revests) return;
var Na = w(Ma, Ha && Ha[Ma.id] ? Ha[Ma.id].aceitos : null); if (Ia) Ia[Ma.id] = Na;
Na.forEach(function (Oa) {
if (!Ka.valido(Oa.p.rev) || !(Oa.area > 1e-4)) return;
var Pa = Ja[Ma.id] || (Ja[Ma.id] = {}), Qa = Pa[Oa.face] || (Pa[Oa.face] = { ini: [], fim: [], tudo: [] }), Ra = Ka.receita(Oa.p.rev).esp;
[["ini", Oa.base.m.u0], ["fim", Oa.base.m.u1]].forEach(function (Sa) { var Ta = J(Oa.R, Sa[1]); if (Ta) Qa[Sa[0]].push({ ya: Ta[0], yb: Ta[1], esp: Ra }); });
Oa.R.partes.forEach(function (Sa) { Qa.tudo.push({ u0: Sa.bb[0], u1: Sa.bb[2], ya: Sa.bb[1], yb: Sa.bb[3], esp: Ra }); });
});
});
return Ja;
}
function J(Ga, Ha) {
var Ia = Infinity, Ja = -Infinity;
Ga.partes.forEach(function (Ka) { Ka.p.forEach(function (La, Ma) { var Na = Ka.p[(Ma + 1) % Ka.p.length]; if (Math.abs(La[0] - Ha) < 1e-4 && Math.abs(Na[0] - Ha) < 1e-4) { Ia = Math.min(Ia, La[1], Na[1]); Ja = Math.max(Ja, La[1], Na[1]); } }); });
return Ja - Ia > 0.005 ? [Ia, Ja] : null;
}
function K(Ga, Ha) { return (Ha === "dentro") !== !!Ga.inverterFaces ? 1 : -1; }
function L(Ga, Ha) { return (Ha > 0) !== !!Ga.inverterFaces ? "dentro" : "fora"; }
function M(Ga, Ha, Ia, Ja, Ka, La) {
var Ma = d(), Na = Ga.uniao || {}, Oa = Ja ? Na.faceFim : Na.faceIni, Pa = Ja ? Na.fim : Na.ini, Qa = Ia * Ha.t / 2, Ra = [];
if (Oa) {
var Sa = l(Oa, Qa), Ta = Ma.aMundo(Ha, Sa, Qa), Ua = (Ja ? 1 : -1) * Oa.c1 * Ia, Va = false;
i(Na.juntas).forEach(function (Xa) {
var Ya = La.porId[Xa.com]; if (!Ya || Va || !La.viz[Xa.com]) return;
var Za = Ma.frameDe(Ya), _a = Ya.uniao || {};
[1, -1].forEach(function ($a) {
var ab = La.viz[Xa.com][L(Ya, $a)]; if (!ab) return;
[_a.faceIni, _a.faceFim].forEach(function (bb, cb) {
if (!bb || Va) return;
var db = Ma.aMundo(Za, l(bb, $a * Za.t / 2), $a * Za.t / 2); if (Math.abs(db[0] - Ta[0]) + Math.abs(db[1] - Ta[1]) > 0.02) return;
var eb = cb ? ab.fim : ab.ini; if (!eb.length) return; Va = true;
eb.forEach(function (fb) {
var gb = Math.abs(Math.abs(Ua) - 1) < 0.12, hb = gb ? (Ua > 0 ? 1 : -1) * fb.esp / Math.max(Ka, 1e-6) : Ua;
Ra.push({ ya: fb.ya, yb: fb.yb, d: hb > 0 ? hb * Ka : 0, m: hb });
});
});
});
});
return Ra;
}
if (Pa) {
var Wa = Ma.aMundo(Ha, l(Pa, 0), 0);
i(Na.juntas).forEach(function (Xa) {
var Ya = La.porId[Xa.com]; if (!Ya || Ra.length || !La.viz[Xa.com]) return;
var Za = Ma.frameDe(Ya), _a = Ma.aLocal(Za, Wa[0], Wa[1]); if (Math.abs(Math.abs(_a[1]) - Za.t / 2) > 0.02) return;
var $a = La.viz[Xa.com][L(Ya, _a[1] < 0 ? -1 : 1)]; if (!$a) return;
$a.tudo.forEach(function (ab) { if (_a[0] > ab.u0 - 0.05 && _a[0] < ab.u1 + 0.05) Ra.push({ ya: ab.ya, yb: ab.yb, d: -ab.esp }); });
});
}
return Ra;
}
function N(Ga, Ha, Ia, Ja) {
var Ka = Ga.uniao || {}, La = Ia * Ha.t / 2, Ma = [];
function Na(Oa, Pa, Qa, Ra) { if (Pa - Oa > 1e-4 && Ra - Qa > 1e-4) Ma.push([[Oa, Qa], [Pa, Qa], [Pa, Ra], [Oa, Ra]]); }
i(Ka.abut).forEach(function (Oa) { if ((Oa.lado > 0 ? 1 : -1) === Ia) Na(Oa.u0, Oa.u1, h(Oa.base, Ha.y0) - 0.01, h(Oa.topo, Ha.y1) + 0.01); });
i(Ka.cruz).forEach(function (Oa) { Na(l(Oa.a, La), l(Oa.b, La), Ha.y0 - 0.01, Ha.y1 + 5); });
i(Ga.cortesFace).forEach(function (Oa) { i(Oa.trechos).forEach(function (Pa) { if (Pa.face === Ja) Na(Pa.u0, Pa.u1, h(Pa.base, Ha.y0) - 0.01, h(Pa.topo, Ha.y1) + 0.01); }); });
return Ma;
}
function O(Ga, Ha) { return Ha > 0 ? Ga : Ga.map(function (Ia) { return Ia.map(function (Ja) { return [-Ja[0], Ja[1]]; }).reverse(); }); }
function P(Ga, Ha) { return Ga.map(function (Ia) { return Ia.map(function (Ja) { return [k(Ja[0]), k(Ja[1] - Ha)]; }); }); }
function Q(Ga, Ha, Ia) {
var Ja = Ha.base, Ka = U(Ha.p), La = Ja.poli.map(function (Ta) { return Ta.slice(); }), Ma = Ja.furos.slice(), Na = [0, 0], Oa = [], Pa = Ha.p.de == null && Ha.p.ate == null && !Ha.p.forma && c().valido(Ha.p.rev), Qa = Ja.m.y0 + Ja.m.H;
[Ja.m.u0, Ja.m.u1].forEach(function (Ta, Ua) {
var Va = J(Ha.R, Ta), Wa = Ua ? 1 : -1; if (!Va) return;
var Xa = M(Ga, Ja.f, Ja.s, Ua, Ka, Ia), Ya = Ua ? "ponta-fim" : "ponta-ini", Za = f().pontaUnida && !f().pontaUnida(Ga, Ya) ? r(Ga, Ya) : 0;
if (Za > 0) Xa.push({ ya: Va[0], yb: Va[1], d: Za, m: Pa ? Za / Ka : 0 });
var _a = Xa.map(function (cb) { return { ya: Math.max(cb.ya, Va[0]), yb: Math.min(cb.yb, Va[1]), d: cb.d, m: cb.m || 0 }; }).filter(function (cb) { return cb.yb - cb.ya > 0.02; }); if (!_a.length) return;
function $a(cb, db, eb, fb) { Ma.push([[Math.min(cb, db), eb], [Math.max(cb, db), eb], [Math.max(cb, db), fb], [Math.min(cb, db), fb]]); }
_a.forEach(function (cb) { if (cb.m) Oa.push({ p: [Ta, 0], n: [Wa, 0], k: cb.m, a: cb.ya <= Va[0] + 0.02 ? -1e6 : cb.ya, b: cb.yb >= Va[1] - 0.02 ? 1e6 : cb.yb }); });
var ab = 0; _a.forEach(function (cb) { ab = Math.max(ab, cb.d); if (cb.d < 0) $a(Ta + Wa * 1, Ta + Wa * cb.d, cb.ya <= Va[0] + 0.02 ? cb.ya - 5 : cb.ya, cb.yb >= Va[1] - 0.02 ? cb.yb + 5 : cb.yb); });
if (!(ab > 0)) return;
Na[Ua] = ab; var bb = Va[0] - 5; _a.filter(function (cb) { return cb.d > 0; }).sort(function (cb, db) { return cb.ya - db.ya; }).forEach(function (cb) { var db = cb.ya <= Va[0] + 0.02 ? Va[0] - 5 : cb.ya; if (db - bb > 1e-6) $a(Ta, Ta + Wa * (ab + 1), bb, db); bb = Math.max(bb, cb.yb >= Va[1] - 0.02 ? Va[1] + 50 : cb.yb); });
if (bb < Va[1] + 40) $a(Ta, Ta + Wa * (ab + 1), bb, Va[1] + 50);
});
La.forEach(function (Ta) { if (Math.abs(Ta[0] - Ja.m.u0) < 1e-9) Ta[0] = Ja.m.u0 - Na[0]; else if (Math.abs(Ta[0] - Ja.m.u1) < 1e-9) Ta[0] = Ja.m.u1 + Na[1]; });
var Ra = Pa && !i(Ga.topo).some(function (Ta) { return Math.abs(h(Ta.b, 0)) > 1e-4; }) ? r(Ga, "topo-parede") : 0;
if (Ra > 0) { La.forEach(function (Ta) { if (Math.abs(Ta[1] - Qa) < 0.003) Ta[1] += Ra; }); Oa.push({ p: [0, Qa], n: [0, 1], k: Ra / Ka }); }
var Sa = V(La, Ma, Ha.lims, Ja.f, Ja.s); Sa.quinas = R(Oa, Ja.s, Ja.f.y0); return Sa;
}
function R(Ga, Ha, Ia) { return Ga.map(function (Ja) { return { p: [Ha > 0 ? Ja.p[0] : -Ja.p[0], Ja.p[1] - Ia], n: [Ha > 0 ? Ja.n[0] : -Ja.n[0], Ja.n[1]], k: Ja.k, a: Ja.a == null ? -1e6 : Ja.a - Ia, b: Ja.b == null ? 1e6 : Ja.b - Ia }; }); }
function S(Ga, Ha) {
if (!Ha || !Ha.length) return Ga;
for (var Ia = 0; Ia < Ga.length; Ia += 3) for (var Ja = 0; Ja < Ha.length; Ja++) {
var Ka = Ha[Ja], La = Ga[Ia], Ma = Ga[Ia + 1]; if (Ma < Ka.a || Ma > Ka.b) continue;
var Na = (La - Ka.p[0]) * Ka.n[0] + (Ma - Ka.p[1]) * Ka.n[1] - Ga[Ia + 2] * Ka.k; if (Na > 0) { Ga[Ia] = La - Na * Ka.n[0]; Ga[Ia + 1] = Ma - Na * Ka.n[1]; }
}
return Ga;
}
function T(Ga) { return i(Ga.quinas).filter(function (Ha) { return Math.abs(Ha.n[0]) > 0.99; }).map(function (Ha) { return [Ha.p[0], Ha.n[0] > 0 ? 1 : -1]; }); }
function U(Ga) { return c().valido(Ga.rev) ? c().receita(Ga.rev).esp : n.esp; }
function V(Ga, Ha, Ia, Ja, Ka) {
return { poli: P(O([Ga], Ka), Ja.y0)[0], furos: P(O(Ha, Ka), Ja.y0), limites: W(Ia, Ka, Ja.y0),
M: { x: Ja.cx + Ka * Ja.t / 2 * Ja.si, y: Ja.y0, z: Ja.cz + Ka * Ja.t / 2 * Ja.co, ry: Math.atan2(Ja.si, Ja.co) + (Ka < 0 ? Math.PI : 0), rx: 0 } };
}
function W(Ga, Ha, Ia) { return i(Ga).map(function (Ja) { return { s: Ja.s, p: P(O([Ja.p], Ha), Ia)[0] }; }); }
function X(Ga) {
var Ha = Ga.base, Ia = Ha.W, Ja = Ha.s;
return { poli: P(O([Ha.poli], Ja), Ia.y0)[0], furos: P(O(Ha.furos, Ja), Ia.y0), limites: W(Ga.lims, Ja, Ia.y0),
M: { x: 0, y: Ia.y0, z: 0, ry: 0, rx: 0 }, arco: { cx: Ia.C[0], cz: Ia.C[1], R: Ia.R, sg: Ia.sg, tm: Ia.tm, s: Ja, k: Ha.k, t: Ia.t } };
}
function Y(Ga, Ha, Ia, Ja) {
if (!Ga || Ga.length < 3) return null;
var Ka = Infinity, La = Infinity; Ga.forEach(function (Na) { Ka = Math.min(Ka, Na[0]); La = Math.min(La, Na[1]); });
function Ma(Na) { return Na.map(function (Oa) { return [k(Oa[0] - Ka), k(Ja ? La - Oa[1] : Oa[1] - La)]; }); }
return { poli: Ma(Ga), furos: i(Ha).filter(function (Na) { return Na && Na.length > 2; }).map(Ma), deitado: true, M: { x: Ka, y: Ia, z: La, ry: 0, rx: Ja ? -Math.PI / 2 : Math.PI / 2 } };
}
function Z(Ga) { return i(Ga).map(function (Ha) { return [h(Ha.x, 0), h(Ha.z, 0)]; }); }
function _(Ga, Ha, Ia) { var Ja = false, Ka, La; for (Ka = 0, La = Ga.length - 1; Ka < Ga.length; La = Ka++) if (((Ga[Ka][1] > Ia) !== (Ga[La][1] > Ia)) && (Ha < (Ga[La][0] - Ga[Ka][0]) * (Ia - Ga[Ka][1]) / (Ga[La][1] - Ga[Ka][1]) + Ga[Ka][0])) Ja = !Ja; return Ja; }
function $(Ga, Ha, Ia) {
var Ja = {}, Ka = [];
i(Ia).forEach(function (La) { if (!La || Ja[La.ralo] || Math.abs(h(La.y, 0) - Ha) > 0.5 || !La.pts || La.pts.length < 3 || !_(Ga, h(La.x, 0), h(La.z, 0))) return; Ja[La.ralo] = 1; Ka.push(Z(La.pts)); });
return Ka;
}
function aa(Ga, Ha, Ia) {
var Ja = Ha === "dentro", Ka = [], La = [];
i(Ga.segs).forEach(function (Na) {
var Oa = Na.quad; if (!Oa || Oa.length < 4) return;
var Pa = Ja ? Oa[0] : Oa[3], Qa = Ja ? Oa[1] : Oa[2], Ra = Qa.x - Pa.x, Sa = Qa.z - Pa.z, Ta = Math.sqrt(Ra * Ra + Sa * Sa), Ua = h(Ga.topo, 0) - h(Ga.base, 0); if (!(Ta > 0.02) || !(Ua > 0.02)) return;
Ra /= Ta; Sa /= Ta;
var Va = Sa, Wa = -Ra, Xa = Oa[3].x + Oa[2].x - Oa[0].x - Oa[1].x, Ya = Oa[3].z + Oa[2].z - Oa[0].z - Oa[1].z; if ((Va * Xa + Wa * Ya < 0) !== Ja) { Va = -Va; Wa = -Wa; }
Ka.push({ a: Pa, b: Qa, c: Ta, H: Ua, d: [Ra, Sa], n: [Va, Wa], ext: [0, 0] });
});
function Ma(Na, Oa) { return Math.abs(Na.x - Oa.x) + Math.abs(Na.z - Oa.z) < 0.02; }
if (Ia > 0) Ka.forEach(function (Na, Oa) {
Ka.forEach(function (Pa, Qa) {
if (Qa === Oa || !Ma(Na.b, Pa.a)) return;
var Ra = Na.d[0] * Pa.n[0] + Na.d[1] * Pa.n[1], Sa = Na.n[0] * Pa.n[0] + Na.n[1] * Pa.n[1]; if (Math.abs(Ra) < 0.05) return;
if (Math.abs(Sa) < 0.12) { if (Ra > 0) Na.ext[1] = Ia; else Pa.ext[0] = -Ia; return; }
var Ta = Math.max(-0.2, Math.min(0.2, Ia * (1 - Sa) / Ra)); Na.ext[1] = Ta; Pa.ext[0] = Ta;
});
});
Ka.forEach(function (Na) {
var Oa = Na.d[0] * Na.n[1] - Na.d[1] * Na.n[0] < 0, Pa = Oa ? Na.b : Na.a, Qa = Oa ? Na.ext[1] : Na.ext[0], Ra = Oa ? Na.ext[0] : Na.ext[1];
function Sa(Ta, Ua) { return [[k(Ta), 0], [k(Ua), 0], [k(Ua), k(Na.H)], [k(Ta), k(Na.H)]]; }
La.push({ poli: Sa(0, Na.c), poliV: Sa(-Qa, Na.c + Ra), furos: [], M: { x: Pa.x, y: h(Ga.base, 0), z: Pa.z, ry: Math.atan2(Na.n[0], Na.n[1]), rx: 0 } });
});
return La;
}
function ba(Ga) { return i(Ga && Ga.partesPiso).filter(function (Ha) { return Ha && Ha.id && j(Ha.material); }); }
function ca(Ga) { return Ga ? g().limites({ forma: Ga }, { plano: true, dx: 0, dy: 0 }) : []; }
function da(Ga) { var Ha = null; if (Ga && Ga.rev) { try { Ha = typeof Ga.rev === "string" ? JSON.parse(Ga.rev) : Ga.rev; } catch (Ia) { Ha = null; } } return Ha && c().valido(Ha) ? Ha : null; }
function ea(Ga, Ha) {
var Ia = c(), Ja = [], Ka = [], La = ba(Ga), Ma;
for (Ma = La.length - 1; Ma >= 0; Ma--) {
var Na = ca(La[Ma].forma).concat(Ja), Oa = Ia.regiao(Ha.poli, [], Na);
Ka.unshift({ p: La[Ma], lims: Na, area: Ia.regiao(Ha.poli, Ha.furos, Na).area });
Oa.partes.forEach(function (Pa) { Ja.push({ s: -1, p: Pa.p }); });
}
return { partes: Ka, resto: Ja, areaResto: Ia.regiao(Ha.poli, Ha.furos, Ja).area };
}
function fa(Ga) {
var Ha = ba(Ga).length ? la(Ga, "acabPiso", []) : null; if (!Ha) return null;
var Ia = ea(Ga, Ha);
return { total: c().regiao(Ha.poli, Ha.furos, []).area, resto: Ia.areaResto, partes: Ia.partes.map(function (Ja) { return { id: j(Ja.p.id), material: j(Ja.p.material), codigo: j(Ja.p.codigo), area: Ja.area }; }) };
}
function ga(Ga, Ha, Ia) {
var Ja = ba(Ga), Ka = Ja.length ? la(Ga, "acabPiso", []) : null, La = g(), Ma; if (!Ka) return "";
var Na = Ha - Ka.M.x, Oa = Ka.M.z - Ia;
for (Ma = Ja.length - 1; Ma >= 0; Ma--) {
var Pa = Ja[Ma].forma ? La.ler(Ja[Ma].forma) || [] : [], Qa = !Pa.length || Pa[0].s < 0;
Pa.forEach(function (Ra) { if (La.dentroDe(La.contorno(Ra), Na, Oa)) Qa = Ra.s > 0; });
if (Qa) return j(Ja[Ma].id);
}
return "";
}
function ha(Ga, Ha) {
var Ia = ba(Ga).length ? la(Ga, "acabPiso", Ha) : null; if (!Ia) return null;
var Ja = c(), Ka = Ja._g, La = Ja.regiao(Ia.poli, Ia.furos, ea(Ga, Ia).resto), Ma = [];
La.partes.forEach(function (Na) { Ka.recortar(Na.p, La).forEach(function (Oa) { if (Oa.length > 2) Ma.push(Oa.map(function (Pa) { return { x: Ia.M.x + Pa[0], z: Ia.M.z - Pa[1] }; })); }); });
return Ma;
}
function ia(Ga, Ha, Ia) {
var Ja = c(), Ka = f(), La = d(), Ma = []; if (!Ja || !Ka || !La || !Ga) return Ma;
Ia = Ia || {};
var Na = { porId: {}, viz: null }, Oa = {};
function Pa(Qa, Ra, Sa) {
if (!Qa) return;
if (!Qa.limites) Qa.limites = [];
Qa.id = Ra.id; Qa.peca = Ra.peca; Qa.face = Ra.face; Qa.camada = Ra.camada || ""; Qa.material = Ra.material; Qa.liso = !Ja.valido(Ra.rev); Qa.rev = Qa.liso ? n : Ra.rev; Qa.n = Sa || 0;
if (Ra.ambiente) Qa.ambiente = Ra.ambiente;
Qa.semente = Ja.semDe(j(Ra.id) + "|" + Ra.face + "|" + Qa.camada + "|" + Qa.n);
Ma.push(Qa);
}
i(Ga.caixas).forEach(function (Qa) { if (Qa && Qa.id != null) Na.porId[Qa.id] = Qa; });
i(Ga.caixas).forEach(function (Qa) {
if (!Qa || !Qa.revests) return;
if (Qa.tipo === "parede" && !Na.viz) Na.viz = I(Ga, Ha, Oa);
(Oa[Qa.id] || w(Qa, Ha && Ha[Qa.id] ? Ha[Qa.id].aceitos : null, Ia)).forEach(function (Ra) {
if (!(Ra.area > 1e-4)) return;
var Sa = { id: Qa.id, peca: Qa.tipo, face: Ra.face, camada: Ra.camada, material: j(Ra.p.material), rev: Ra.p.rev };
if (Qa.tipo === "parede" && f().FACES_EXTRA && f().FACES_EXTRA[Ra.face]) {
var Ta = Ra.p.forma ? null : t(Qa, Ra.face), Ua = Ta ? p(Qa, Ra.face, null, Ta) || Ra.base : Ra.base;
var Va = !Ra.p.forma && Ra.p.de == null && Ra.p.ate == null && Ja.valido(Ra.p.rev), Wa = U(Ra.p), Xa = [], Ya;
if (Ua.deitado) {
Ya = { poli: Ua.poli, furos: Ua.furos, limites: Ra.lims, deitado: true, M: Ua.M };
if (Ta && Va) { var Za = f().contornoTopo(Qa).map(function (fb) { return [fb[0] - Ua.M.x, Ua.M.z - fb[1]]; }), _a = [Ta.w0, Ta.u1, Ta.w1, Ta.u0], $a = (Za[0][0] + Za[2][0]) / 2, ab = (Za[0][1] + Za[2][1]) / 2;
Za.forEach(function (fb, gb) { var hb = Za[(gb + 1) % 4], ib = hb[0] - fb[0], jb = hb[1] - fb[1], kb = Math.sqrt(ib * ib + jb * jb) || 1, lb = [jb / kb, -ib / kb]; if (!(_a[gb] > 0)) return; if (($a - fb[0]) * lb[0] + (ab - fb[1]) * lb[1] > 0) lb = [-lb[0], -lb[1]]; Xa.push({ p: fb, n: lb, k: _a[gb] / Wa, a: -1e6, b: 1e6 }); }); Ya.quinas = Xa; }
} else {
var bb = Ua.poli.map(function (fb) { return fb.slice(); }), cb = Ra.face === "ponta-fim", db = Va && s(Qa) ? r(Qa, "topo-parede") : 0, eb = Ua.m.y0 + Ua.m.H;
if (Ta && Va) [[Ua.m.u0, -1, cb ? Ta.w1 : Ta.w0], [Ua.m.u1, 1, cb ? Ta.w0 : Ta.w1]].forEach(function (fb) { if (fb[2] > 0) Xa.push({ p: [fb[0], 0], n: [fb[1], 0], k: fb[2] / Wa }); });
if (db > 0) { bb.forEach(function (fb) { if (Math.abs(fb[1] - eb) < 0.003) fb[1] += db; }); Xa.push({ p: [0, eb], n: [0, 1], k: db / Wa }); }
Ya = V(bb, Ua.furos, Ra.lims, Ua.f, Ua.s); Ya.quinas = R(Xa, Ua.s, Ua.f.y0);
}
Pa(Ya, Sa); return;
}
if (Ra.base.arco || Ra.base.W) Pa(X(Ra), Sa);
else if (Ra.base.deitado) Pa({ poli: Ra.base.poli, furos: Ra.base.furos, limites: Ra.lims, deitado: true, M: Ra.base.M }, Sa);
else Pa(Qa.tipo === "parede" ? Q(Qa, Ra, Na) : V(Ra.base.poli, Ra.base.furos, Ra.lims, Ra.base.f, Ra.base.s), Sa);
});
});
i(Ga.platibandas).forEach(function (Qa) {
if (!Qa || !Qa.ok || !Qa.revests) return;
w(Qa).forEach(function (Ra) { Ra.trechos.forEach(function (Sa, Ta) { if (Sa.R.area > 1e-4) Pa({ poli: Sa.poliV, furos: [], limites: Sa.lims, M: Sa.M }, { id: Qa.id, peca: "platibanda", face: Ra.face, camada: Ra.camada, material: j(Ra.p.material), rev: Ra.p.rev }, Ta); }); });
});
i(Ga.ambientes).forEach(function (Qa) {
var Ra = ba(Qa).length ? la(Qa, "acabPiso", Ia.ralos) : null, Sa = Ra ? ea(Qa, Ra) : null;
["acabPiso", "acabForro"].forEach(function (Ta) {
var Ua = ka(Qa, Ta); if (!Ua) return;
var Va = la(Qa, Ta, Ia.ralos);
if (Va && Sa && Ta === "acabPiso") { if (!(Sa.areaResto > 1e-4)) return; Va.limites = Sa.resto; }
Pa(Va, { id: Qa.id, peca: "ambiente", ambiente: Qa.id, face: Ta === "acabPiso" ? "topo" : "fundo", material: Ua.item.nome, rev: Ua.rev });
});
if (Sa) Sa.partes.forEach(function (Ta) {
if (!(Ta.area > 1e-4)) return;
var Ua = la(Qa, "acabPiso", Ia.ralos); Ua.limites = Ta.lims; Ua.parte = true;
Pa(Ua, { id: Qa.id, peca: "ambiente", ambiente: Qa.id, face: "topo", camada: j(Ta.p.id), material: j(Ta.p.material), rev: da(Ta.p) });
});
});
return Ma;
}
var ja = { acabPiso: "revPiso", acabForro: "revForro" };
function ka(Ga, Ha) {
var Ia = c(), Ja = Ia && Ga ? Ia.porNome(Ga[Ha]) : null, Ka = null, La = Ga && Ga.params ? Ga.params[ja[Ha]] : null; if (!Ja || !La) return null;
try { Ka = typeof La === "string" ? JSON.parse(La) : La; } catch (Ma) { Ka = null; }
return Ia.valido(Ka) && Ka.item === Ja.id ? { item: Ja, rev: Ka } : null;
}
function la(Ga, Ha, Ia) {
var Ja = Ga && Ga.calc, Ka = Ha === "acabPiso", La; if (!Ja || !Ja.contorno || Ja.contorno.length < 3) return null;
La = Ka ? h(Ja.base, 0) : h(Ja.topo, NaN); if (!isFinite(La)) return null;
var Ma = Z(Ja.contorno); return Y(Ma, i(Ja.furos).map(Z).concat(Ka ? $(Ma, La, Ia) : []), La, Ka);
}
function ma(Ga, Ha) { return JSON.stringify([Ga.quinas || 0, Ga.poli, Ga.furos, i(Ga.limites).map(function (Ia) { return [Ia.s, Ia.p.map(function (Ja) { return [k(Ja[0]), k(Ja[1])]; })]; }), Ga.rev, Ga.semente, Ga.deitado ? 1 : 0, Ga.arco ? [Ga.arco.R, Ga.arco.sg, Ga.arco.s, Ga.arco.t, Ga.arco.tm, Ga.arco.cx, Ga.arco.cz] : 0, Ha && Ha.teto || 0]); }
function na(Ga) {
if (Ga.liso || Ga.arco) return null;
var Ha = c()._g, Ia = c().regiao(Ga.poli, Ga.furos, Ga.limites), Ja = []; Ia.partes.forEach(function (Oa) { Ha.recortar(Oa.p, Ia).forEach(function (Pa) { if (Pa.length > 2) Ja.push(Pa); }); });
if (!Ja.length) return null;
var Ka = Math.cos(Ga.M.ry || 0), La = Math.sin(Ga.M.ry || 0), Ma = Math.cos(Ga.M.rx || 0), Na = Math.sin(Ga.M.rx || 0);
return { conv: Ja, bb: Ja.map(oa), x: Ga.M.x, y: Ga.M.y, z: Ga.M.z, cy: Ka, sy: La, cx: Ma, sx: Na };
}
function oa(Ga) { var Ha = [Infinity, Infinity, -Infinity, -Infinity]; Ga.forEach(function (Ia) { Ha[0] = Math.min(Ha[0], Ia[0]); Ha[1] = Math.min(Ha[1], Ia[1]); Ha[2] = Math.max(Ha[2], Ia[0]); Ha[3] = Math.max(Ha[3], Ia[1]); }); return Ha; }
function pa(Ga, Ha, Ia, Ja) {
var Ka = Ha - Ga.x, La = Ia - Ga.y, Ma = Ja - Ga.z, Na = Ga.cy * Ka - Ga.sy * Ma, Oa = Ga.sy * Ka + Ga.cy * Ma;
return [Na, Ga.cx * La + Ga.sx * Oa, -Ga.sx * La + Ga.cx * Oa];
}
function qa(Ga, Ha, Ia) {
var Ja = [], Ka = Math.min(Ha[0], Ia[0]), La = Math.max(Ha[0], Ia[0]), Ma = Math.min(Ha[1], Ia[1]), Na = Math.max(Ha[1], Ia[1]);
Ga.conv.forEach(function (Oa, Pa) {
var Qa = Ga.bb[Pa]; if (Qa[0] > La || Qa[2] < Ka || Qa[1] > Na || Qa[3] < Ma) return;
var Ra = c()._g.area(Oa) >= 0 ? 1 : -1, Sa = 0, Ta = 1, Ua;
for (Ua = 0; Ua < Oa.length && Sa <= Ta; Ua++) {
var Va = Oa[Ua], Wa = Oa[(Ua + 1) % Oa.length], Xa = -(Wa[1] - Va[1]) * Ra, Ya = (Wa[0] - Va[0]) * Ra, Za = Math.sqrt(Xa * Xa + Ya * Ya); if (Za < 1e-9) continue;
var _a = ((Ha[0] - Va[0]) * Xa + (Ha[1] - Va[1]) * Ya) / Za + 1e-5, $a = ((Ia[0] - Va[0]) * Xa + (Ia[1] - Va[1]) * Ya) / Za + 1e-5;
if (_a < 0 && $a < 0) { Sa = 1; Ta = 0; } else if (_a < 0) Sa = Math.max(Sa, _a / (_a - $a)); else if ($a < 0) Ta = Math.min(Ta, _a / (_a - $a));
}
if (Ta - Sa > 1e-9) Ja.push([Sa, Ta]);
});
return ra(Ja);
}
function ra(Ga) { Ga.sort(function (Ia, Ja) { return Ia[0] - Ja[0]; }); var Ha = []; Ga.forEach(function (Ia) { var Ja = Ha[Ha.length - 1]; if (Ja && Ia[0] <= Ja[1] + 1e-6) Ja[1] = Math.max(Ja[1], Ia[1]); else Ha.push(Ia.slice()); }); return Ha; }
function sa(Ga, Ha) { var Ia = []; Ga.forEach(function (Ja) { Ha.forEach(function (Ka) { var La = Math.max(Ja[0], Ka[0]), Ma = Math.min(Ja[1], Ka[1]); if (Ma - La > 1e-9) Ia.push([La, Ma]); }); }); return Ia; }
function ta(Ga, Ha, Ia) {
var Ja = [], Ka = false, La, Ma;
for (La = 0; La + 5 < Ga.length; La += 6) {
var Na = [0, 3].map(function (Xa) { var Ya = Ga[La + Xa], Za = Ga[La + Xa + 1], _a = Ga[La + Xa + 2]; return [Ha[0] * Ya + Ha[4] * Za + Ha[8] * _a + Ha[12], Ha[1] * Ya + Ha[5] * Za + Ha[9] * _a + Ha[13], Ha[2] * Ya + Ha[6] * Za + Ha[10] * _a + Ha[14]]; }), Oa = [];
for (Ma = 0; Ma < Ia.length; Ma++) {
var Pa = pa(Ia[Ma], Na[0][0], Na[0][1], Na[0][2]), Qa = pa(Ia[Ma], Na[1][0], Na[1][1], Na[1][2]); if (Math.abs(Pa[2]) > 0.0045 || Math.abs(Qa[2]) > 0.0045) continue;
var Ra = Qa[0] - Pa[0], Sa = Qa[1] - Pa[1], Ta = Math.sqrt(Ra * Ra + Sa * Sa); if (Ta < 1e-6) continue;
var Ua = -Sa / Ta * 0.0012, Va = Ra / Ta * 0.0012;
Oa = Oa.concat(sa(qa(Ia[Ma], [Pa[0] + Ua, Pa[1] + Va], [Qa[0] + Ua, Qa[1] + Va]), qa(Ia[Ma], [Pa[0] - Ua, Pa[1] - Va], [Qa[0] - Ua, Qa[1] - Va])));
}
if (!Oa.length) { Ja.push(Ga[La], Ga[La + 1], Ga[La + 2], Ga[La + 3], Ga[La + 4], Ga[La + 5]); continue; }
Ka = true; var Wa = 0; ra(Oa).concat([[1, 1]]).forEach(function (Xa) { if (Xa[0] - Wa > 1e-5) [Wa, Xa[0]].forEach(function (Ya) { for (Ma = 0; Ma < 3; Ma++) Ja.push(Ga[La + Ma] + (Ga[La + 3 + Ma] - Ga[La + Ma]) * Ya); }); Wa = Math.max(Wa, Xa[1]); });
}
return Ka ? Da(Ja) : Ga;
}
function ua(Ga, Ha) {
var Ia = Ga.pos.slice(), Ja = Ga.nor.slice(), Ka = Ga.uv.slice(), La = Ga.cor.slice(), Ma = [], Na = {}, Oa = [], Pa;
function Qa(Ya, Za) {
var _a = Ya < Za ? Ya + "_" + Za : Za + "_" + Ya; if (Na[_a] != null) return Na[_a];
var $a = Ia.length / 3, ab; for (ab = 0; ab < 3; ab++) { Ia.push((Ia[Ya * 3 + ab] + Ia[Za * 3 + ab]) / 2); Ja.push((Ja[Ya * 3 + ab] + Ja[Za * 3 + ab]) / 2); La.push((La[Ya * 3 + ab] + La[Za * 3 + ab]) / 2); }
Ka.push((Ka[Ya * 2] + Ka[Za * 2]) / 2, (Ka[Ya * 2 + 1] + Ka[Za * 2 + 1]) / 2); return (Na[_a] = $a);
}
for (Pa = 0; Pa < Ga.idx.length; Pa += 3) Oa.push([Ga.idx[Pa], Ga.idx[Pa + 1], Ga.idx[Pa + 2]]);
while (Oa.length && Ma.length < 1200000) {
var Ra = Oa.pop(), Sa = [Math.abs(Ia[Ra[0] * 3] - Ia[Ra[1] * 3]), Math.abs(Ia[Ra[1] * 3] - Ia[Ra[2] * 3]), Math.abs(Ia[Ra[2] * 3] - Ia[Ra[0] * 3])], Ta = Sa[0] >= Sa[1] ? (Sa[0] >= Sa[2] ? 0 : 2) : (Sa[1] >= Sa[2] ? 1 : 2);
if (Sa[Ta] <= Ha) { Ma.push(Ra[0], Ra[1], Ra[2]); continue; }
var Ua = Ra[Ta], Va = Ra[(Ta + 1) % 3], Wa = Ra[(Ta + 2) % 3], Xa = Qa(Ua, Va); Oa.push([Ua, Xa, Wa], [Xa, Va, Wa]);
}
return { pos: Ia, nor: Ja, uv: Ka, cor: La, idx: Ma };
}
function va(Ga, Ha, Ia, Ja) {
var Ka = Ha / (Ga.s * Ga.k), La = Ga.s * (Ga.t / 2 + Ja), Ma = Ga.tm + Ga.sg * Ka / Ga.R, Na = Ga.R - Ga.sg * La, Oa = Math.cos(Ma), Pa = Math.sin(Ma);
return { p: [Ga.cx + Na * Oa, Ia, Ga.cz + Na * Pa], n: [-Ga.sg * Ga.s * Oa, -Ga.sg * Ga.s * Pa], t: Ga.sg > 0 ? [-Pa * Ga.s, Oa * Ga.s] : [Pa * Ga.s, -Oa * Ga.s] };
}
function wa(Ga, Ha) {
var Ia = ua(Ga, Math.max(0.08, Math.min(0.3, 2 * Math.sqrt(2 * Ha.R * 0.002)))), Ja = Ia.pos.length / 3, Ka, La = [];
for (Ka = 0; Ka < Ja; Ka++) {
var Ma = Ka * 3, Na = va(Ha, Ia.pos[Ma], Ia.pos[Ma + 1], Ia.pos[Ma + 2]), Oa = Ia.nor[Ma], Pa = Ia.nor[Ma + 2]; La.push(Ia.pos[Ma + 2]);
Ia.pos[Ma] = Na.p[0]; Ia.pos[Ma + 1] = Na.p[1]; Ia.pos[Ma + 2] = Na.p[2];
Ia.nor[Ma] = Oa * Na.t[0] + Pa * Na.n[0]; Ia.nor[Ma + 2] = Oa * Na.t[1] + Pa * Na.n[1];
}
Ia.w = La; return Ia;
}
function xa(Ga, Ha) {
var Ia = Ga.length; if (Ia < 7) return Ga;
var Ja = 0, Ka = 0, La = -1, Ma; for (Ma = 1; Ma < Ia; Ma++) { var Na = Math.pow(Ga[Ma][0] - Ga[0][0], 2) + Math.pow(Ga[Ma][1] - Ga[0][1], 2); if (Na > La) { La = Na; Ka = Ma; } }
function Oa(Qa, Ra, Sa) {
var Ta = Ga[Qa % Ia], Ua = Ga[Ra % Ia], Va = Ua[0] - Ta[0], Wa = Ua[1] - Ta[1], Xa = Math.sqrt(Va * Va + Wa * Wa) || 1e-9, Ya = 0, Za = -1, _a;
for (_a = Qa + 1; _a < Ra; _a++) { var $a = Ga[_a % Ia], ab = Math.abs(($a[0] - Ta[0]) * Wa - ($a[1] - Ta[1]) * Va) / Xa; if (ab > Ya) { Ya = ab; Za = _a; } }
if (Ya > Ha && Za > 0) { Oa(Qa, Za, Sa); Sa.push(Ga[Za % Ia]); Oa(Za, Ra, Sa); }
}
var Pa = [Ga[Ja]]; Oa(Ja, Ka, Pa); Pa.push(Ga[Ka]); Oa(Ka, Ja + Ia, Pa);
return Pa.length > 2 ? Pa : Ga;
}
function ya(Ga, Ha, Ia) { Ga.forEach(function (Ja, Ka) { if (Ga.tp && Ga.tp[Ka] === 2) return; var La = Ga[(Ka + 1) % Ga.length]; Ia.push(Ja[0], Ja[1], Ha, La[0], La[1], Ha); }); }
function za(Ga, Ha, Ia, Ja) { ya(Ga, Ia, Ja); Ga.forEach(function (Ka) { Ja.push(Ka[0], Ka[1], Ha, Ka[0], Ka[1], Ia); }); }
var Aa = 24000;
function Ba(Ga) {
var Ha = 0, Ia = 0; Ga.forEach(function (Ja) { Ha += Ja.length; });
if (Ha <= Aa && Ga.length < 60) return Ga;
[0.004, 0.009, 0.018].some(function (Ja) { Ia = Ja; Ha = 0; Ga = Ga.map(function (Ka) { var La = Ka.tp ? Ka : xa(Ka, Ja); Ha += La.length; return La; }); return Ha <= Aa; });
return Ga;
}
function Ca(Ga, Ha) {
var Ia = c(), Ja = Ia._g, Ka = Ga.regiao, La = Ga.esp, Ma = Math.max(0.05, Math.min(0.16, Math.max(Ka.u1 - Ka.u0, Ka.y1 - Ka.y0) / 60)), Na = Math.max(1, Math.round((Ka.u1 - Ka.u0) / Ma)), Oa = Math.max(1, Math.round((Ka.y1 - Ka.y0) / Ma)), Pa = new Ja.Malha(), Qa, Ra;
var Sa = (Ka.u1 - Ka.u0) / Na, Ta = (Ka.y1 - Ka.y0) / Oa, Ua = [1, 1, 1], Va = function () { return [0, 0]; };
function Wa(Xa, Ya) { return La * (0.72 + 0.3 * Ja.ruido(Ha, Xa / (Ma * 2.2), Ya / (Ma * 2.2))); }
for (Qa = 0; Qa < Na; Qa++) for (Ra = 0; Ra < Oa; Ra++) {
Ja.recortar([[Ka.u0 + Qa * Sa, Ka.y0 + Ra * Ta], [Ka.u0 + (Qa + 1) * Sa, Ka.y0 + Ra * Ta], [Ka.u0 + (Qa + 1) * Sa, Ka.y0 + (Ra + 1) * Ta], [Ka.u0 + Qa * Sa, Ka.y0 + (Ra + 1) * Ta]], Ka).forEach(function (Xa) {
Ja.face(Pa, Xa, Wa, 0, 0, Ua, Va, 1);
Xa.forEach(function (Ya, Za) { var _a = Xa[(Za + 1) % Xa.length]; if (Ja.naBorda(Ka, Ya, _a)) Ja.lateral(Pa, Ya, _a, Wa(Ya[0], Ya[1]), Wa(_a[0], _a[1]), 0, Ua, Va, 1, 1); });
});
}
return { pos: Pa.p, idx: Pa.i };
}
function Da(Ga) { return new Float32Array(Ga); }
function Ea(Ga, Ha) {
var Ia = c(), Ja = Ia && Ia.gerar({ poli: Ga.poli, furos: Ga.furos, limites: Ga.limites }, Ga.rev, { semente: Ga.semente, deitado: !!Ga.deitado, teto: Ha && Ha.teto, quinasX: T(Ga), semQ: Ia.semDe("fiada|" + j(Ga.rev && (Ga.rev.item || Ga.rev.slug || Ga.rev.tipo))) }); if (!Ja) return null;
var Ka = Ja.rev.tipo, La = Ja.malhas.some(function (Xa) { return Xa.papel === "folha"; }), Ma = Ja.esp, Na = Ga.arco ? null : Ga.quinas, Oa = { malhas: [], tri: 0, pecas: Ja.pecas, esp: Ma, area: Ja.area, tipo: Ka };
Ja.malhas.forEach(function (Xa) {
var Ya = Ga.arco ? wa(Xa, Ga.arco) : Xa, Za = Ya.pos.length / 3;
Oa.malhas.push({ papel: Xa.papel, slug: Xa.slug, rug: Xa.rug, met: Xa.met, ns: Xa.ns, dupla: Xa.dupla, pos: Da(S(Ya.pos, Na)), nor: Da(Ya.nor), uv: Da(Ya.uv), cor: Da(Ya.cor), idx: Za > 65535 ? new Uint32Array(Ya.idx) : new Uint16Array(Ya.idx), w: Ya.w ? Da(Ya.w) : null });
Oa.tri += Ya.idx.length / 3;
});
var Pa = [], Qa = [], Ra = [], Sa = Ba(Ja.contornos), Ta = Ja.regiao;
Ta.linhas.forEach(function (Xa) { Pa.push(Xa[0], Xa[1], Ma, Xa[2], Xa[3], Ma, Xa[0], Xa[1], 0, Xa[0], Xa[1], Ma); });
if (!Ja.simbolo) Sa.forEach(function (Xa) { ya(Xa, Ma * 1.02, Qa); }); else Sa.forEach(function (Xa) { ya(Xa, Ma * 1.1, Qa); });
if (Ka === "ripado") Sa.forEach(function (Xa) { za(Xa, h(Ja.rev.base, 0.006), Ma, Ra); });
function Ua(Xa) {
if (!Ga.arco) return Da(Na && Na.length ? S(Xa.slice(), Na) : Xa);
var Ya = [], Za, _a; for (Za = 0; Za < Xa.length; Za += 6) {
var $a = Math.max(1, Math.ceil(Math.abs(Xa[Za + 3] - Xa[Za]) / 0.12)); for (_a = 0; _a < $a; _a++) { var ab = _a / $a, bb = (_a + 1) / $a, cb = va(Ga.arco, Xa[Za] + (Xa[Za + 3] - Xa[Za]) * ab, Xa[Za + 1] + (Xa[Za + 4] - Xa[Za + 1]) * ab, Xa[Za + 2] + (Xa[Za + 5] - Xa[Za + 2]) * ab).p, db = va(Ga.arco, Xa[Za] + (Xa[Za + 3] - Xa[Za]) * bb, Xa[Za + 1] + (Xa[Za + 4] - Xa[Za + 1]) * bb, Xa[Za + 2] + (Xa[Za + 5] - Xa[Za + 2]) * bb).p; Ya.push(cb[0], cb[1], cb[2], db[0], db[1], db[2]); }
}
return Da(Ya);
}
Oa.borda = Ua(Pa); Oa.pecasLinhas = Ua(Qa);
Oa.planta = Ga.deitado ? (Ga.parte ? Ua(Qa.concat(Pa)) : Oa.pecasLinhas) : Ua(Ra.length ? Pa.concat(Ra) : Pa);
Oa.vista = Ga.deitado ? Oa.borda : Ua(Pa.concat(Qa));
if (La) { var Va = Ca(Ja, Ga.semente); Oa.corpo = { pos: Da(Va.pos), idx: Va.idx }; if (Ga.arco) { var Wa = wa({ pos: Va.pos, nor: Va.pos, uv: Va.pos.map(function () { return 0; }), cor: Va.pos, idx: Va.idx }, Ga.arco); Oa.corpo = { pos: Da(Wa.pos), idx: Wa.idx, w: Da(Wa.w) }; } }
return Oa;
}
var Fa = { aplicacoes: w, formasDe: A, areaEm: F, resto: y, uDoPonto: G, wDoPonto: H, baseDaFace: p, PELE: n, PARAM: ja, volumeDoComodo: ka, planoDoComodo: la, partesDe: ba, revDaParte: da, regioesDoPiso: ea, areasDoPiso: fa, parteNoPonto: ga, pisoLivre: ha, trechos: ia, montar: Ea, chave: ma, capa: na, descobertas: ta, vizinhas: I, teto: m, MAX_SEG: Aa,
_g: { esquadrejar: S, avanco: M, tapados: N, partir: ua, dobrar: wa, noArco: va, enxugar: xa, deitado: Y, plano: V, corpoPlanta: Ca } };
if (typeof module !== "undefined" && module.exports) module.exports = Fa;
a.BimRevestCena = Fa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
