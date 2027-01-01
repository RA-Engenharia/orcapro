/*RA:286f5c08222fcc8ab2bd4f10958955f1:e942001e0de073b8312fd0f2956cbd0b*/
(function (a) {
"use strict";
function b(Ca, Da) {
if (a[Ca]) return a[Ca];
if (typeof require === "function") { try { return require(Da); } catch (Ea) { } }
return null;
}
function c() { return b("BimRevest", "./bimrevest.js"); }
function d() { return b("BimArq", "./bimarq.js"); }
function e() { return b("BimCurva", "./bimcurva.js"); }
function f() { return b("BimPintar", "./bimpintar.js"); }
function g() { return b("BimDelimita", "./bimdelimita.js"); }
function h(Ca, Da) { if (Ca == null || Ca === "") return Da; var Ea = Number(Ca); return isFinite(Ea) ? Ea : Da; }
function i(Ca) { return Array.isArray(Ca) ? Ca : []; }
function j(Ca) { return Ca == null ? "" : String(Ca); }
function k(Ca) { return Math.round(Ca * 1e4) / 1e4; }
function l(Ca, Da) { return Ca.c0 + Ca.c1 * Da; }
function m(Ca) { return Ca <= 12 ? 90000 : (Ca <= 30 ? 42000 : (Ca <= 80 ? 18000 : 9000)); }
var n = { tipo: "pele", esp: 0.003 };
function o(Ca) { if (!Ca.divFaces) return Ca; var Da = {}, Ea; for (Ea in Ca) Da[Ea] = Ca[Ea]; Da.divFaces = null; return Da; }
function p(Ca, Da, Ea, Fa) {
var Ga = f(), Ha = d(), Ia = e(), Ja = Ga.tipoDe(Ca), Ka, La, Ma;
if (Ja === "parede" && Ga.FACES_EXTRA && Ga.FACES_EXTRA[Da]) return q(Ca, Da, Fa);
if (Ja === "parede" && Ca.arco && Ia && Ia.modelo) return t(Ca, Da, Ea);
if (Ja === "parede") {
La = Ga.desenhoRegiao(o(Ca), Da, 0, Ea); if (!La || !La.poli) return null; Ka = Ha.frameDe(Ca); Ma = Ga.alturaDaParede(Ca);
var Na = La.poli[0][0], Oa = La.poli[1][0], Pa = La.poli.map(function (Qa) { return [Qa[0] === Na ? Na - 1 : (Qa[0] === Oa ? Oa + 1 : Qa[0]), Qa[1]]; });
return { poli: La.poli, larga: Pa, furos: La.furos.concat(M(Ca, Ka, La.w > 0 ? 1 : -1, Da)), m: { u0: Na, u1: Oa, L: Ka.L, y0: Ka.y0, H: Ma }, f: Ka, s: La.w > 0 ? 1 : -1 };
}
if (Ja === "laje" || Da === "fundo-viga") return u(Ca, Da, Ea);
if (Ja !== "pilar" && Ja !== "viga") return null;
La = Ga.desenhoRegiao(Ca, Da, 0, null); if (!La || !La.poli) return null; Ka = La.frame;
return { poli: La.poli, larga: La.poli, furos: La.furos || [], m: { u0: La.poli[0][0], u1: La.poli[1][0], L: Ka.L, y0: Ka.y0, H: Ka.H }, f: Ka, s: La.w > 0 ? 1 : -1 };
}
function q(Ca, Da, Ea) {
var Fa = f(), Ga = Fa.desenhoRegiao(Ca, Da, 0, null), Ha = Ea || {}; if (!Ga) return null;
if (Da === "topo-parede") {
var Ia = Fa.contornoTopo(Ca, Ea), Ja = U(Ia, [], Fa.topoPlano(Ca), true); if (!Ja) return null;
Ja.larga = Ja.poli; Ja.m = { plano: true, dx: Ia[0][0] - Ja.M.x, dy: Ja.M.z - Ia[0][1], vira: true }; Ja.origem = Ia[0]; return Ja;
}
var Ka = Ga.frame, La = Ga.poli[0][0], Ma = Ga.poli[1][0], Na = Da === "ponta-fim";
var Oa = Na ? h(Ha.w1, 0) : h(Ha.w0, 0), Pa = Na ? h(Ha.w0, 0) : h(Ha.w1, 0), Qa = Ga.poli.map(function (Ra) { return [Ra[0] === La ? La - Oa : Ma + Pa, Ra[1]]; });
return { poli: Qa, larga: Qa, furos: [], m: { u0: La, u1: Ma, L: Ka.L, y0: Ka.y0, H: Ka.H }, f: Ka, s: 1 };
}
function r(Ca, Da) {
var Ea = 0, Fa = c(); Object.keys(Ca.revests || {}).forEach(function (Ga) { var Ha = Ca.revests[Ga]; if (Ga.split("|")[0] === Da && Fa.valido(Ha.rev) && Ha.de == null && Ha.ate == null && !Ha.forma) Ea = Math.max(Ea, Fa.receita(Ha.rev).esp); }); return Ea;
}
function s(Ca, Da) {
var Ea = { w1: r(Ca, K(Ca, 1)), w0: r(Ca, K(Ca, -1)) };
if (Da === "topo-parede") { Ea.u0 = f().pontaUnida(Ca, "ponta-ini") ? 0 : r(Ca, "ponta-ini"); Ea.u1 = f().pontaUnida(Ca, "ponta-fim") ? 0 : r(Ca, "ponta-fim"); }
return Ea.w0 || Ea.w1 || Ea.u0 || Ea.u1 ? Ea : null;
}
function t(Ca, Da, Ea) {
var Fa = e().modelo(Ca); if (!Fa || !Fa.ok) return null;
var Ga = J(Ca, Da), Ha = Fa.rho(Ga * Fa.t / 2) / Fa.R, Ia = -Fa.L / 2 * Ha, Ja = Fa.L / 2 * Ha, Ka = i(Ea).map(function (Ma) {
if (Ma.nicho && Ma.nicho.face !== Da) return null;
var Na = Fa.y0 + h(Ma.y0, 0), Oa = Fa.y0 + h(Ma.y1, 0), Pa = h(Ma.x0, 0) * Ha, Qa = h(Ma.x1, 0) * Ha;
return Oa - Na > 1e-6 ? [[Pa, Na], [Qa, Na], [Qa, Oa], [Pa, Oa]] : null;
}).filter(Boolean), La = [[Ia, Fa.y0], [Ja, Fa.y0], [Ja, Fa.y1], [Ia, Fa.y1]];
return { poli: La, larga: La, furos: Ka, m: { u0: Ia, u1: Ja, L: Fa.L, y0: Fa.y0, H: Fa.y1 - Fa.y0, k: Ha }, s: Ga, W: Fa, k: Ha };
}
function u(Ca, Da, Ea) {
var Fa = d(), Ga = Fa.frameDe(Ca), Ha = Da === "topo", Ia;
if (Ca.contorno) { var Ja = e(); Ia = Ja && Ja.temArco && Ja.temArco(Ca.contorno) && Ja.pontosContorno ? Ja.pontosContorno(Ca.contorno).map(function (La) { return Array.isArray(La) ? La : [La.x, La.z]; }) : V(Ca.contorno); }
else Ia = [[-Ga.L / 2, -Ga.t / 2], [Ga.L / 2, -Ga.t / 2], [Ga.L / 2, Ga.t / 2], [-Ga.L / 2, Ga.t / 2]].map(function (La) { return Fa.aMundo(Ga, La[0], La[1]); });
if (!Ia || Ia.length < 3) return null;
var Ka = U(Ia, i(Ca.furos).map(function (La) { return V(La.pts); }).concat(X(Ia, Ga.y1, Ea && Ea.ralos)), Ha ? Ga.y1 : Ga.y0, Ha); if (!Ka) return null;
Ka.larga = Ka.poli; Ka.m = { plano: true, dx: Ia[0][0] - Ka.M.x, dy: Ha ? Ka.M.z - Ia[0][1] : Ia[0][1] - Ka.M.z, vira: Ha }; Ka.origem = Ia[0]; return Ka;
}
function v(Ca, Da, Ea) {
var Fa = c(), Ga = g(), Ha = f(), Ia = [], Ja = {}; if (!Fa || !Ga || !Ha || !Ca || !Ca.revests) return Ia;
if (Ha.tipoDe(Ca) === "platibanda") return w(Ca);
Object.keys(Ca.revests).forEach(function (Ka) { var La = Ka.split("|"); if (Ha.faceOk(Ca, La[0])) (Ja[La[0]] = Ja[La[0]] || []).push({ k: La[1], p: Ca.revests[Ka] }); });
Object.keys(Ja).sort().forEach(function (Ka) {
var La = p(Ca, Ka, Ha.tipoDe(Ca) === "parede" ? Da : Ea), Ma = []; if (!La) return;
Ja[Ka].sort(function (Na, Oa) { return h(Oa.p.ordem, 0) - h(Na.p.ordem, 0) || (Na.k < Oa.k ? 1 : -1); }).forEach(function (Na) {
var Oa = Ga.limites(Na.p, La.m).concat(Ma), Pa = Fa.regiao(La.poli, La.furos, Oa);
var Qa = Ja[Ka].length > 1 ? Fa.regiao(La.larga, [], Oa) : null;
Ia.push({ face: Ka, camada: Na.k, p: Na.p, base: La, lims: Oa, R: Pa, area: Pa.area });
if (Qa) Qa.partes.forEach(function (Ra) { Ma.push({ s: -1, p: Ra.p }); });
});
});
return Ia;
}
function w(Ca) {
var Da = g(), Ea = c(), Fa = [];
Object.keys(Ca.revests).forEach(function (Ga) {
var Ha = Ga.split("|"), Ia = Ca.revests[Ga], Ja = Y(Ca, Ha[0], Q(Ia)).map(function (La) { var Ma = La.poli[1][0], Na = La.poli[2][1]; La.lims = Da.limites({ de: Ia.de, ate: Ia.ate }, { u0: 0, u1: Ma, L: Ma, y0: 0, H: Na }).map(function (Oa) { return Oa; }); La.R = Ea.regiao(La.poli, [], La.lims); return La; }), Ka = 0;
Ja.forEach(function (La) { Ka += La.R.area; }); Fa.push({ face: Ha[0], camada: Ha[1], p: Ia, trechos: Ja, area: Ka });
});
return Fa;
}
function x(Ca, Da, Ea, Fa) {
var Ga = v(Ca, Fa).filter(function (Ia) { return Ia.face === Da && Ia.R; }); if (!Ga.length || !Ea || !Ea.poli) return null;
var Ha = []; Ga.forEach(function (Ia) { Ia.R.partes.forEach(function (Ja) { Ha.push({ s: -1, p: Ja.p }); }); });
return y(c().regiao(Ea.poli, Ea.furos, Ha));
}
function y(Ca) {
var Da = c()._g, Ea = [], Fa = [];
Ca.partes.forEach(function (Ga) { Da.recortar(Ga.p, Ca).forEach(function (Ha) { var Ia = Ea.length / 2, Ja; Ha.forEach(function (Ka) { Ea.push(Ka[0], Ka[1]); }); for (Ja = 1; Ja + 1 < Ha.length; Ja++) Fa.push(Ia, Ia + Ja, Ia + Ja + 1); }); });
return { pos: Ea, idx: Fa };
}
function z(Ca) {
var Da = c(), Ea = Da.regiao(Ca.poli, Ca.furos, Ca.limites), Fa = {}, Ga = [], Ha = 0, Ia = 2e3, Ja;
function Ka(Za, _a) {
var $a = Math.round(Za * Ia), ab = Math.round(_a * Ia), bb, cb, db; for (bb = -1; bb < 2; bb++) for (cb = -1; cb < 2; cb++) { db = Fa[($a + bb) + "," + (ab + cb)]; if (db && Math.abs(db.p[0] - Za) < 4e-4 && Math.abs(db.p[1] - _a) < 4e-4) return db; }
return (Fa[$a + "," + ab] = { p: [Za, _a], viz: [] });
}
Ea.linhas.forEach(function (Za) { var _a = Ka(Za[0], Za[1]), $a = Ka(Za[2], Za[3]); if (_a !== $a) { _a.viz.push($a); $a.viz.push(_a); } });
function La(Za, _a) { Za.viz.splice(Za.viz.indexOf(_a), 1); _a.viz.splice(_a.viz.indexOf(Za), 1); }
for (Ja in Fa) while (Fa[Ja].viz.length) {
var Ma = Fa[Ja], Na = Ma, Oa = Na.viz[0], Pa = [Na.p], Qa = 0; La(Na, Oa);
while (Oa !== Ma && Qa++ < 20000) {
Pa.push(Oa.p); if (!Oa.viz.length) break;
var Ra = Oa.p[0] - Na.p[0], Sa = Oa.p[1] - Na.p[1], Ta = null, Ua = Infinity;
Oa.viz.forEach(function (Za) { var _a = Za.p[0] - Oa.p[0], $a = Za.p[1] - Oa.p[1], ab = Math.atan2(Ra * $a - Sa * _a, Ra * _a + Sa * $a); if (-ab < Ua) { Ua = -ab; Ta = Za; } });
Na = Oa; Oa = Ta; La(Na, Oa);
}
if (Oa === Ma && Pa.length > 2) Ga.push(D(Pa)); else Ha++;
}
Ga = Ga.filter(function (Za) { return Za.length > 2 && Math.abs(A(Za)) > 1e-5; });
var Va = [], Wa = []; Ga.forEach(function (Za) {
var _a = 0, $a = C(Za); Ga.forEach(function (ab) { if (ab !== Za && B(ab, $a)) _a++; }); (_a % 2 ? Wa : Va).push(Za);
});
var Xa = Va.map(function (Za) { return { p: A(Za) < 0 ? Za.slice().reverse() : Za, furos: [] }; }), Ya = 0;
Wa.forEach(function (Za) { var _a = C(Za), $a = null; Xa.forEach(function (ab) { if (B(ab.p, _a) && (!$a || Math.abs(A(ab.p)) < Math.abs(A($a.p)))) $a = ab; }); if ($a) $a.furos.push(Za); });
Xa.forEach(function (Za) { Ya += Math.abs(A(Za.p)); Za.furos.forEach(function (_a) { Ya -= Math.abs(A(_a)); }); });
if (!Ha && Math.abs(Ya - Ea.area) < Math.max(0.002, Ea.area * 0.002)) return Xa;
return Da.pedacos(Ea).map(function (Za) { return { p: Za, furos: [] }; });
}
function A(Ca) { var Da = 0, Ea = Ca.length, Fa, Ga; for (Fa = 0; Fa < Ea; Fa++) { Ga = Ca[(Fa + 1) % Ea]; Da += Ca[Fa][0] * Ga[1] - Ga[0] * Ca[Fa][1]; } return Da / 2; }
function B(Ca, Da) { return g().dentroDe(Ca, Da[0], Da[1]); }
function C(Ca) {
var Da = Ca.length, Ea = -1, Fa = null, Ga, Ha, Ia, Ja; for (Ga = 0; Ga < Da; Ga++) { Ha = Ca[Ga]; Ia = Ca[(Ga + 1) % Da]; Ja = Math.pow(Ia[0] - Ha[0], 2) + Math.pow(Ia[1] - Ha[1], 2); if (Ja > Ea) { Ea = Ja; Fa = [Ha, Ia]; } }
Ja = Math.sqrt(Ea) || 1; var Ka = (Fa[0][0] + Fa[1][0]) / 2, La = (Fa[0][1] + Fa[1][1]) / 2, Ma = -(Fa[1][1] - Fa[0][1]) / Ja * 1e-4, Na = (Fa[1][0] - Fa[0][0]) / Ja * 1e-4; return B(Ca, [Ka + Ma, La + Na]) ? [Ka + Ma, La + Na] : [Ka - Ma, La - Na];
}
function D(Ca) { var Da = Ca.length; return Ca.filter(function (Ea, Fa) { var Ga = Ca[(Fa + Da - 1) % Da], Ha = Ca[(Fa + 1) % Da], Ia = Ea[0] - Ga[0], Ja = Ea[1] - Ga[1], Ka = Ha[0] - Ea[0], La = Ha[1] - Ea[1], Ma = Math.sqrt((Ia * Ia + Ja * Ja) * (Ka * Ka + La * La)) || 1; return Math.abs(Ia * La - Ja * Ka) / Ma > 1e-4 || Ia * Ka + Ja * La < 0; }); }
function E(Ca, Da, Ea) {
if (!Ca.R || Da == null || Ea == null || (Da < -1e8 && Ea > 1e8)) return Ca.area;
var Fa = c()._g, Ga = 0;
Ca.R.partes.forEach(function (Ha) {
if (Ha.bb[1] >= Ea || Ha.bb[3] <= Da) return;
var Ia = Fa.corta(Fa.corta(Ha.p, 0, 1, Ea), 0, -1, -Da); if (Ia.length < 3) return;
Fa.recortar(Ia, Ca.R).forEach(function (Ja) { Ga += Math.abs(Fa.area(Ja)); });
});
return Ga;
}
function F(Ca, Da) { var Ea = e() && e().modelo ? e().modelo(Ca) : null; return Ea && Ea.ok && Ea.arco ? Ea.local([h(Da.x, 0), h(Da.z, 0)])[0] + Ea.L / 2 : null; }
function G(Ca, Da) { var Ea = e() && e().modelo ? e().modelo(Ca) : null; return Ea && Ea.ok && Ea.arco ? Ea.local([h(Da.x, 0), h(Da.z, 0)])[1] : null; }
function H(Ca, Da, Ea) {
var Fa = {}, Ga = c(), Ha = f(); if (!Ga || !Ha) return Fa;
i(Ca && Ca.caixas).forEach(function (Ia) {
if (!Ia || Ia.tipo !== "parede" || !Ia.revests) return;
var Ja = v(Ia, Da && Da[Ia.id] ? Da[Ia.id].aceitos : null); if (Ea) Ea[Ia.id] = Ja;
Ja.forEach(function (Ka) {
if (!Ga.valido(Ka.p.rev) || !(Ka.area > 1e-4)) return;
var La = Fa[Ia.id] || (Fa[Ia.id] = {}), Ma = La[Ka.face] || (La[Ka.face] = { ini: [], fim: [], tudo: [] }), Na = Ga.receita(Ka.p.rev).esp;
[["ini", Ka.base.m.u0], ["fim", Ka.base.m.u1]].forEach(function (Oa) { var Pa = I(Ka.R, Oa[1]); if (Pa) Ma[Oa[0]].push({ ya: Pa[0], yb: Pa[1], esp: Na }); });
Ka.R.partes.forEach(function (Oa) { Ma.tudo.push({ u0: Oa.bb[0], u1: Oa.bb[2], ya: Oa.bb[1], yb: Oa.bb[3], esp: Na }); });
});
});
return Fa;
}
function I(Ca, Da) {
var Ea = Infinity, Fa = -Infinity;
Ca.partes.forEach(function (Ga) { Ga.p.forEach(function (Ha, Ia) { var Ja = Ga.p[(Ia + 1) % Ga.p.length]; if (Math.abs(Ha[0] - Da) < 1e-4 && Math.abs(Ja[0] - Da) < 1e-4) { Ea = Math.min(Ea, Ha[1], Ja[1]); Fa = Math.max(Fa, Ha[1], Ja[1]); } }); });
return Fa - Ea > 0.005 ? [Ea, Fa] : null;
}
function J(Ca, Da) { return (Da === "dentro") !== !!Ca.inverterFaces ? 1 : -1; }
function K(Ca, Da) { return (Da > 0) !== !!Ca.inverterFaces ? "dentro" : "fora"; }
function L(Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = d(), Ja = Ca.uniao || {}, Ka = Fa ? Ja.faceFim : Ja.faceIni, La = Fa ? Ja.fim : Ja.ini, Ma = Ea * Da.t / 2, Na = [];
if (Ka) {
var Oa = l(Ka, Ma), Pa = Ia.aMundo(Da, Oa, Ma), Qa = (Fa ? 1 : -1) * Ka.c1 * Ea, Ra = false;
i(Ja.juntas).forEach(function (Ta) {
var Ua = Ha.porId[Ta.com]; if (!Ua || Ra || !Ha.viz[Ta.com]) return;
var Va = Ia.frameDe(Ua), Wa = Ua.uniao || {}, Xa = j(Ca.id) < j(Ta.com);
[1, -1].forEach(function (Ya) {
var Za = Ha.viz[Ta.com][K(Ua, Ya)]; if (!Za) return;
[Wa.faceIni, Wa.faceFim].forEach(function (_a, $a) {
if (!_a || Ra) return;
var ab = Ia.aMundo(Va, l(_a, Ya * Va.t / 2), Ya * Va.t / 2); if (Math.abs(ab[0] - Pa[0]) + Math.abs(ab[1] - Pa[1]) > 0.02) return;
var bb = $a ? Za.fim : Za.ini; if (!bb.length) return; Ra = true;
bb.forEach(function (cb) {
var db = Math.abs(Math.abs(Qa) - 1) < 0.12 ? (Qa > 0 ? (Xa ? cb.esp : 0) : (Xa ? 0 : -cb.esp)) : Qa * Ga;
if (db) Na.push({ ya: cb.ya, yb: cb.yb, d: db });
});
});
});
});
return Na;
}
if (La) {
var Sa = Ia.aMundo(Da, l(La, 0), 0);
i(Ja.juntas).forEach(function (Ta) {
var Ua = Ha.porId[Ta.com]; if (!Ua || Na.length || !Ha.viz[Ta.com]) return;
var Va = Ia.frameDe(Ua), Wa = Ia.aLocal(Va, Sa[0], Sa[1]); if (Math.abs(Math.abs(Wa[1]) - Va.t / 2) > 0.02) return;
var Xa = Ha.viz[Ta.com][K(Ua, Wa[1] < 0 ? -1 : 1)]; if (!Xa) return;
Xa.tudo.forEach(function (Ya) { if (Wa[0] > Ya.u0 - 0.05 && Wa[0] < Ya.u1 + 0.05) Na.push({ ya: Ya.ya, yb: Ya.yb, d: -Ya.esp }); });
});
}
return Na;
}
function M(Ca, Da, Ea, Fa) {
var Ga = Ca.uniao || {}, Ha = Ea * Da.t / 2, Ia = [];
function Ja(Ka, La, Ma, Na) { if (La - Ka > 1e-4 && Na - Ma > 1e-4) Ia.push([[Ka, Ma], [La, Ma], [La, Na], [Ka, Na]]); }
i(Ga.abut).forEach(function (Ka) { if ((Ka.lado > 0 ? 1 : -1) === Ea) Ja(Ka.u0, Ka.u1, h(Ka.base, Da.y0) - 0.01, h(Ka.topo, Da.y1) + 0.01); });
i(Ga.cruz).forEach(function (Ka) { Ja(l(Ka.a, Ha), l(Ka.b, Ha), Da.y0 - 0.01, Da.y1 + 5); });
i(Ca.cortesFace).forEach(function (Ka) { i(Ka.trechos).forEach(function (La) { if (La.face === Fa) Ja(La.u0, La.u1, h(La.base, Da.y0) - 0.01, h(La.topo, Da.y1) + 0.01); }); });
return Ia;
}
function N(Ca, Da) { return Da > 0 ? Ca : Ca.map(function (Ea) { return Ea.map(function (Fa) { return [-Fa[0], Fa[1]]; }).reverse(); }); }
function O(Ca, Da) { return Ca.map(function (Ea) { return Ea.map(function (Fa) { return [k(Fa[0]), k(Fa[1] - Da)]; }); }); }
function P(Ca, Da, Ea) {
var Fa = Da.base, Ga = Q(Da.p), Ha = Fa.poli.map(function (Ka) { return Ka.slice(); }), Ia = Fa.furos.slice(), Ja = [0, 0];
[Fa.m.u0, Fa.m.u1].forEach(function (Ka, La) {
var Ma = I(Da.R, Ka), Na = La ? 1 : -1; if (!Ma) return;
var Oa = L(Ca, Fa.f, Fa.s, La, Ga, Ea).map(function (Sa) { return { ya: Math.max(Sa.ya, Ma[0]), yb: Math.min(Sa.yb, Ma[1]), d: Sa.d }; }).filter(function (Sa) { return Sa.yb - Sa.ya > 0.02; }); if (!Oa.length) return;
function Pa(Sa, Ta, Ua, Va) { Ia.push([[Math.min(Sa, Ta), Ua], [Math.max(Sa, Ta), Ua], [Math.max(Sa, Ta), Va], [Math.min(Sa, Ta), Va]]); }
var Qa = 0; Oa.forEach(function (Sa) { Qa = Math.max(Qa, Sa.d); if (Sa.d < 0) Pa(Ka + Na * 1, Ka + Na * Sa.d, Sa.ya <= Ma[0] + 0.02 ? Sa.ya - 5 : Sa.ya, Sa.yb >= Ma[1] - 0.02 ? Sa.yb + 5 : Sa.yb); });
if (!(Qa > 0)) return;
Ja[La] = Qa; var Ra = Ma[0] - 5; Oa.filter(function (Sa) { return Sa.d > 0; }).sort(function (Sa, Ta) { return Sa.ya - Ta.ya; }).forEach(function (Sa) { var Ta = Sa.ya <= Ma[0] + 0.02 ? Ma[0] - 5 : Sa.ya; if (Ta - Ra > 1e-6) Pa(Ka, Ka + Na * (Qa + 1), Ra, Ta); Ra = Math.max(Ra, Sa.yb >= Ma[1] - 0.02 ? Ma[1] + 50 : Sa.yb); });
if (Ra < Ma[1] + 40) Pa(Ka, Ka + Na * (Qa + 1), Ra, Ma[1] + 50);
});
Ha.forEach(function (Ka) { if (Math.abs(Ka[0] - Fa.m.u0) < 1e-9) Ka[0] = Fa.m.u0 - Ja[0]; else if (Math.abs(Ka[0] - Fa.m.u1) < 1e-9) Ka[0] = Fa.m.u1 + Ja[1]; });
return R(Ha, Ia, Da.lims, Fa.f, Fa.s);
}
function Q(Ca) { return c().valido(Ca.rev) ? c().receita(Ca.rev).esp : n.esp; }
function R(Ca, Da, Ea, Fa, Ga) {
return { poli: O(N([Ca], Ga), Fa.y0)[0], furos: O(N(Da, Ga), Fa.y0), limites: S(Ea, Ga, Fa.y0),
M: { x: Fa.cx + Ga * Fa.t / 2 * Fa.si, y: Fa.y0, z: Fa.cz + Ga * Fa.t / 2 * Fa.co, ry: Math.atan2(Fa.si, Fa.co) + (Ga < 0 ? Math.PI : 0), rx: 0 } };
}
function S(Ca, Da, Ea) { return i(Ca).map(function (Fa) { return { s: Fa.s, p: O(N([Fa.p], Da), Ea)[0] }; }); }
function T(Ca) {
var Da = Ca.base, Ea = Da.W, Fa = Da.s;
return { poli: O(N([Da.poli], Fa), Ea.y0)[0], furos: O(N(Da.furos, Fa), Ea.y0), limites: S(Ca.lims, Fa, Ea.y0),
M: { x: 0, y: Ea.y0, z: 0, ry: 0, rx: 0 }, arco: { cx: Ea.C[0], cz: Ea.C[1], R: Ea.R, sg: Ea.sg, tm: Ea.tm, s: Fa, k: Da.k, t: Ea.t } };
}
function U(Ca, Da, Ea, Fa) {
if (!Ca || Ca.length < 3) return null;
var Ga = Infinity, Ha = Infinity; Ca.forEach(function (Ja) { Ga = Math.min(Ga, Ja[0]); Ha = Math.min(Ha, Ja[1]); });
function Ia(Ja) { return Ja.map(function (Ka) { return [k(Ka[0] - Ga), k(Fa ? Ha - Ka[1] : Ka[1] - Ha)]; }); }
return { poli: Ia(Ca), furos: i(Da).filter(function (Ja) { return Ja && Ja.length > 2; }).map(Ia), deitado: true, M: { x: Ga, y: Ea, z: Ha, ry: 0, rx: Fa ? -Math.PI / 2 : Math.PI / 2 } };
}
function V(Ca) { return i(Ca).map(function (Da) { return [h(Da.x, 0), h(Da.z, 0)]; }); }
function W(Ca, Da, Ea) { var Fa = false, Ga, Ha; for (Ga = 0, Ha = Ca.length - 1; Ga < Ca.length; Ha = Ga++) if (((Ca[Ga][1] > Ea) !== (Ca[Ha][1] > Ea)) && (Da < (Ca[Ha][0] - Ca[Ga][0]) * (Ea - Ca[Ga][1]) / (Ca[Ha][1] - Ca[Ga][1]) + Ca[Ga][0])) Fa = !Fa; return Fa; }
function X(Ca, Da, Ea) {
var Fa = {}, Ga = [];
i(Ea).forEach(function (Ha) { if (!Ha || Fa[Ha.ralo] || Math.abs(h(Ha.y, 0) - Da) > 0.5 || !Ha.pts || Ha.pts.length < 3 || !W(Ca, h(Ha.x, 0), h(Ha.z, 0))) return; Fa[Ha.ralo] = 1; Ga.push(V(Ha.pts)); });
return Ga;
}
function Y(Ca, Da, Ea) {
var Fa = Da === "dentro", Ga = [], Ha = [];
i(Ca.segs).forEach(function (Ja) {
var Ka = Ja.quad; if (!Ka || Ka.length < 4) return;
var La = Fa ? Ka[0] : Ka[3], Ma = Fa ? Ka[1] : Ka[2], Na = Ma.x - La.x, Oa = Ma.z - La.z, Pa = Math.sqrt(Na * Na + Oa * Oa), Qa = h(Ca.topo, 0) - h(Ca.base, 0); if (!(Pa > 0.02) || !(Qa > 0.02)) return;
Na /= Pa; Oa /= Pa;
var Ra = Oa, Sa = -Na, Ta = Ka[3].x + Ka[2].x - Ka[0].x - Ka[1].x, Ua = Ka[3].z + Ka[2].z - Ka[0].z - Ka[1].z; if ((Ra * Ta + Sa * Ua < 0) !== Fa) { Ra = -Ra; Sa = -Sa; }
Ga.push({ a: La, b: Ma, c: Pa, H: Qa, d: [Na, Oa], n: [Ra, Sa], ext: [0, 0] });
});
function Ia(Ja, Ka) { return Math.abs(Ja.x - Ka.x) + Math.abs(Ja.z - Ka.z) < 0.02; }
if (Ea > 0) Ga.forEach(function (Ja, Ka) {
Ga.forEach(function (La, Ma) {
if (Ma === Ka || !Ia(Ja.b, La.a)) return;
var Na = Ja.d[0] * La.n[0] + Ja.d[1] * La.n[1], Oa = Ja.n[0] * La.n[0] + Ja.n[1] * La.n[1]; if (Math.abs(Na) < 0.05) return;
if (Math.abs(Oa) < 0.12) { if (Na > 0) Ja.ext[1] = Ea; else La.ext[0] = -Ea; return; }
var Pa = Math.max(-0.2, Math.min(0.2, Ea * (1 - Oa) / Na)); Ja.ext[1] = Pa; La.ext[0] = Pa;
});
});
Ga.forEach(function (Ja) {
var Ka = Ja.d[0] * Ja.n[1] - Ja.d[1] * Ja.n[0] < 0, La = Ka ? Ja.b : Ja.a, Ma = Ka ? Ja.ext[1] : Ja.ext[0], Na = Ka ? Ja.ext[0] : Ja.ext[1];
function Oa(Pa, Qa) { return [[k(Pa), 0], [k(Qa), 0], [k(Qa), k(Ja.H)], [k(Pa), k(Ja.H)]]; }
Ha.push({ poli: Oa(0, Ja.c), poliV: Oa(-Ma, Ja.c + Na), furos: [], M: { x: La.x, y: h(Ca.base, 0), z: La.z, ry: Math.atan2(Ja.n[0], Ja.n[1]), rx: 0 } });
});
return Ha;
}
function Z(Ca) { return i(Ca && Ca.partesPiso).filter(function (Da) { return Da && Da.id && j(Da.material); }); }
function _(Ca) { return Ca ? g().limites({ forma: Ca }, { plano: true, dx: 0, dy: 0 }) : []; }
function $(Ca) { var Da = null; if (Ca && Ca.rev) { try { Da = typeof Ca.rev === "string" ? JSON.parse(Ca.rev) : Ca.rev; } catch (Ea) { Da = null; } } return Da && c().valido(Da) ? Da : null; }
function aa(Ca, Da) {
var Ea = c(), Fa = [], Ga = [], Ha = Z(Ca), Ia;
for (Ia = Ha.length - 1; Ia >= 0; Ia--) {
var Ja = _(Ha[Ia].forma).concat(Fa), Ka = Ea.regiao(Da.poli, [], Ja);
Ga.unshift({ p: Ha[Ia], lims: Ja, area: Ea.regiao(Da.poli, Da.furos, Ja).area });
Ka.partes.forEach(function (La) { Fa.push({ s: -1, p: La.p }); });
}
return { partes: Ga, resto: Fa, areaResto: Ea.regiao(Da.poli, Da.furos, Fa).area };
}
function ba(Ca) {
var Da = Z(Ca).length ? ha(Ca, "acabPiso", []) : null; if (!Da) return null;
var Ea = aa(Ca, Da);
return { total: c().regiao(Da.poli, Da.furos, []).area, resto: Ea.areaResto, partes: Ea.partes.map(function (Fa) { return { id: j(Fa.p.id), material: j(Fa.p.material), codigo: j(Fa.p.codigo), area: Fa.area }; }) };
}
function ca(Ca, Da, Ea) {
var Fa = Z(Ca), Ga = Fa.length ? ha(Ca, "acabPiso", []) : null, Ha = g(), Ia; if (!Ga) return "";
var Ja = Da - Ga.M.x, Ka = Ga.M.z - Ea;
for (Ia = Fa.length - 1; Ia >= 0; Ia--) {
var La = Fa[Ia].forma ? Ha.ler(Fa[Ia].forma) || [] : [], Ma = !La.length || La[0].s < 0;
La.forEach(function (Na) { if (Ha.dentroDe(Ha.contorno(Na), Ja, Ka)) Ma = Na.s > 0; });
if (Ma) return j(Fa[Ia].id);
}
return "";
}
function da(Ca, Da) {
var Ea = Z(Ca).length ? ha(Ca, "acabPiso", Da) : null; if (!Ea) return null;
var Fa = c(), Ga = Fa._g, Ha = Fa.regiao(Ea.poli, Ea.furos, aa(Ca, Ea).resto), Ia = [];
Ha.partes.forEach(function (Ja) { Ga.recortar(Ja.p, Ha).forEach(function (Ka) { if (Ka.length > 2) Ia.push(Ka.map(function (La) { return { x: Ea.M.x + La[0], z: Ea.M.z - La[1] }; })); }); });
return Ia;
}
function ea(Ca, Da, Ea) {
var Fa = c(), Ga = f(), Ha = d(), Ia = []; if (!Fa || !Ga || !Ha || !Ca) return Ia;
Ea = Ea || {};
var Ja = { porId: {}, viz: null }, Ka = {};
function La(Ma, Na, Oa) {
if (!Ma) return;
if (!Ma.limites) Ma.limites = [];
Ma.id = Na.id; Ma.peca = Na.peca; Ma.face = Na.face; Ma.camada = Na.camada || ""; Ma.material = Na.material; Ma.liso = !Fa.valido(Na.rev); Ma.rev = Ma.liso ? n : Na.rev; Ma.n = Oa || 0;
if (Na.ambiente) Ma.ambiente = Na.ambiente;
Ma.semente = Fa.semDe(j(Na.id) + "|" + Na.face + "|" + Ma.camada + "|" + Ma.n);
Ia.push(Ma);
}
i(Ca.caixas).forEach(function (Ma) { if (Ma && Ma.id != null) Ja.porId[Ma.id] = Ma; });
i(Ca.caixas).forEach(function (Ma) {
if (!Ma || !Ma.revests) return;
if (Ma.tipo === "parede" && !Ja.viz) Ja.viz = H(Ca, Da, Ka);
(Ka[Ma.id] || v(Ma, Da && Da[Ma.id] ? Da[Ma.id].aceitos : null, Ea)).forEach(function (Na) {
if (!(Na.area > 1e-4)) return;
var Oa = { id: Ma.id, peca: Ma.tipo, face: Na.face, camada: Na.camada, material: j(Na.p.material), rev: Na.p.rev };
if (Ma.tipo === "parede" && f().FACES_EXTRA && f().FACES_EXTRA[Na.face]) {
var Pa = Na.p.forma ? null : s(Ma, Na.face), Qa = Pa ? p(Ma, Na.face, null, Pa) || Na.base : Na.base;
La(Qa.deitado ? { poli: Qa.poli, furos: Qa.furos, limites: Na.lims, deitado: true, M: Qa.M } : R(Qa.poli, Qa.furos, Na.lims, Qa.f, Qa.s), Oa); return;
}
if (Na.base.arco || Na.base.W) La(T(Na), Oa);
else if (Na.base.deitado) La({ poli: Na.base.poli, furos: Na.base.furos, limites: Na.lims, deitado: true, M: Na.base.M }, Oa);
else La(Ma.tipo === "parede" ? P(Ma, Na, Ja) : R(Na.base.poli, Na.base.furos, Na.lims, Na.base.f, Na.base.s), Oa);
});
});
i(Ca.platibandas).forEach(function (Ma) {
if (!Ma || !Ma.ok || !Ma.revests) return;
v(Ma).forEach(function (Na) { Na.trechos.forEach(function (Oa, Pa) { if (Oa.R.area > 1e-4) La({ poli: Oa.poliV, furos: [], limites: Oa.lims, M: Oa.M }, { id: Ma.id, peca: "platibanda", face: Na.face, camada: Na.camada, material: j(Na.p.material), rev: Na.p.rev }, Pa); }); });
});
i(Ca.ambientes).forEach(function (Ma) {
var Na = Z(Ma).length ? ha(Ma, "acabPiso", Ea.ralos) : null, Oa = Na ? aa(Ma, Na) : null;
["acabPiso", "acabForro"].forEach(function (Pa) {
var Qa = ga(Ma, Pa); if (!Qa) return;
var Ra = ha(Ma, Pa, Ea.ralos);
if (Ra && Oa && Pa === "acabPiso") { if (!(Oa.areaResto > 1e-4)) return; Ra.limites = Oa.resto; }
La(Ra, { id: Ma.id, peca: "ambiente", ambiente: Ma.id, face: Pa === "acabPiso" ? "topo" : "fundo", material: Qa.item.nome, rev: Qa.rev });
});
if (Oa) Oa.partes.forEach(function (Pa) {
if (!(Pa.area > 1e-4)) return;
var Qa = ha(Ma, "acabPiso", Ea.ralos); Qa.limites = Pa.lims; Qa.parte = true;
La(Qa, { id: Ma.id, peca: "ambiente", ambiente: Ma.id, face: "topo", camada: j(Pa.p.id), material: j(Pa.p.material), rev: $(Pa.p) });
});
});
return Ia;
}
var fa = { acabPiso: "revPiso", acabForro: "revForro" };
function ga(Ca, Da) {
var Ea = c(), Fa = Ea && Ca ? Ea.porNome(Ca[Da]) : null, Ga = null, Ha = Ca && Ca.params ? Ca.params[fa[Da]] : null; if (!Fa || !Ha) return null;
try { Ga = typeof Ha === "string" ? JSON.parse(Ha) : Ha; } catch (Ia) { Ga = null; }
return Ea.valido(Ga) && Ga.item === Fa.id ? { item: Fa, rev: Ga } : null;
}
function ha(Ca, Da, Ea) {
var Fa = Ca && Ca.calc, Ga = Da === "acabPiso", Ha; if (!Fa || !Fa.contorno || Fa.contorno.length < 3) return null;
Ha = Ga ? h(Fa.base, 0) : h(Fa.topo, NaN); if (!isFinite(Ha)) return null;
var Ia = V(Fa.contorno); return U(Ia, i(Fa.furos).map(V).concat(Ga ? X(Ia, Ha, Ea) : []), Ha, Ga);
}
function ia(Ca, Da) { return JSON.stringify([Ca.poli, Ca.furos, i(Ca.limites).map(function (Ea) { return [Ea.s, Ea.p.map(function (Fa) { return [k(Fa[0]), k(Fa[1])]; })]; }), Ca.rev, Ca.semente, Ca.deitado ? 1 : 0, Ca.arco ? [Ca.arco.R, Ca.arco.sg, Ca.arco.s, Ca.arco.t, Ca.arco.tm, Ca.arco.cx, Ca.arco.cz] : 0, Da && Da.teto || 0]); }
function ja(Ca) {
if (Ca.liso || Ca.arco) return null;
var Da = c()._g, Ea = c().regiao(Ca.poli, Ca.furos, Ca.limites), Fa = []; Ea.partes.forEach(function (Ka) { Da.recortar(Ka.p, Ea).forEach(function (La) { if (La.length > 2) Fa.push(La); }); });
if (!Fa.length) return null;
var Ga = Math.cos(Ca.M.ry || 0), Ha = Math.sin(Ca.M.ry || 0), Ia = Math.cos(Ca.M.rx || 0), Ja = Math.sin(Ca.M.rx || 0);
return { conv: Fa, bb: Fa.map(ka), x: Ca.M.x, y: Ca.M.y, z: Ca.M.z, cy: Ga, sy: Ha, cx: Ia, sx: Ja };
}
function ka(Ca) { var Da = [Infinity, Infinity, -Infinity, -Infinity]; Ca.forEach(function (Ea) { Da[0] = Math.min(Da[0], Ea[0]); Da[1] = Math.min(Da[1], Ea[1]); Da[2] = Math.max(Da[2], Ea[0]); Da[3] = Math.max(Da[3], Ea[1]); }); return Da; }
function la(Ca, Da, Ea, Fa) {
var Ga = Da - Ca.x, Ha = Ea - Ca.y, Ia = Fa - Ca.z, Ja = Ca.cy * Ga - Ca.sy * Ia, Ka = Ca.sy * Ga + Ca.cy * Ia;
return [Ja, Ca.cx * Ha + Ca.sx * Ka, -Ca.sx * Ha + Ca.cx * Ka];
}
function ma(Ca, Da, Ea) {
var Fa = [], Ga = Math.min(Da[0], Ea[0]), Ha = Math.max(Da[0], Ea[0]), Ia = Math.min(Da[1], Ea[1]), Ja = Math.max(Da[1], Ea[1]);
Ca.conv.forEach(function (Ka, La) {
var Ma = Ca.bb[La]; if (Ma[0] > Ha || Ma[2] < Ga || Ma[1] > Ja || Ma[3] < Ia) return;
var Na = c()._g.area(Ka) >= 0 ? 1 : -1, Oa = 0, Pa = 1, Qa;
for (Qa = 0; Qa < Ka.length && Oa <= Pa; Qa++) {
var Ra = Ka[Qa], Sa = Ka[(Qa + 1) % Ka.length], Ta = -(Sa[1] - Ra[1]) * Na, Ua = (Sa[0] - Ra[0]) * Na, Va = Math.sqrt(Ta * Ta + Ua * Ua); if (Va < 1e-9) continue;
var Wa = ((Da[0] - Ra[0]) * Ta + (Da[1] - Ra[1]) * Ua) / Va + 1e-5, Xa = ((Ea[0] - Ra[0]) * Ta + (Ea[1] - Ra[1]) * Ua) / Va + 1e-5;
if (Wa < 0 && Xa < 0) { Oa = 1; Pa = 0; } else if (Wa < 0) Oa = Math.max(Oa, Wa / (Wa - Xa)); else if (Xa < 0) Pa = Math.min(Pa, Wa / (Wa - Xa));
}
if (Pa - Oa > 1e-9) Fa.push([Oa, Pa]);
});
return na(Fa);
}
function na(Ca) { Ca.sort(function (Ea, Fa) { return Ea[0] - Fa[0]; }); var Da = []; Ca.forEach(function (Ea) { var Fa = Da[Da.length - 1]; if (Fa && Ea[0] <= Fa[1] + 1e-6) Fa[1] = Math.max(Fa[1], Ea[1]); else Da.push(Ea.slice()); }); return Da; }
function oa(Ca, Da) { var Ea = []; Ca.forEach(function (Fa) { Da.forEach(function (Ga) { var Ha = Math.max(Fa[0], Ga[0]), Ia = Math.min(Fa[1], Ga[1]); if (Ia - Ha > 1e-9) Ea.push([Ha, Ia]); }); }); return Ea; }
function pa(Ca, Da, Ea) {
var Fa = [], Ga = false, Ha, Ia;
for (Ha = 0; Ha + 5 < Ca.length; Ha += 6) {
var Ja = [0, 3].map(function (Ta) { var Ua = Ca[Ha + Ta], Va = Ca[Ha + Ta + 1], Wa = Ca[Ha + Ta + 2]; return [Da[0] * Ua + Da[4] * Va + Da[8] * Wa + Da[12], Da[1] * Ua + Da[5] * Va + Da[9] * Wa + Da[13], Da[2] * Ua + Da[6] * Va + Da[10] * Wa + Da[14]]; }), Ka = [];
for (Ia = 0; Ia < Ea.length; Ia++) {
var La = la(Ea[Ia], Ja[0][0], Ja[0][1], Ja[0][2]), Ma = la(Ea[Ia], Ja[1][0], Ja[1][1], Ja[1][2]); if (Math.abs(La[2]) > 0.0045 || Math.abs(Ma[2]) > 0.0045) continue;
var Na = Ma[0] - La[0], Oa = Ma[1] - La[1], Pa = Math.sqrt(Na * Na + Oa * Oa); if (Pa < 1e-6) continue;
var Qa = -Oa / Pa * 0.0012, Ra = Na / Pa * 0.0012;
Ka = Ka.concat(oa(ma(Ea[Ia], [La[0] + Qa, La[1] + Ra], [Ma[0] + Qa, Ma[1] + Ra]), ma(Ea[Ia], [La[0] - Qa, La[1] - Ra], [Ma[0] - Qa, Ma[1] - Ra])));
}
if (!Ka.length) { Fa.push(Ca[Ha], Ca[Ha + 1], Ca[Ha + 2], Ca[Ha + 3], Ca[Ha + 4], Ca[Ha + 5]); continue; }
Ga = true; var Sa = 0; na(Ka).concat([[1, 1]]).forEach(function (Ta) { if (Ta[0] - Sa > 1e-5) [Sa, Ta[0]].forEach(function (Ua) { for (Ia = 0; Ia < 3; Ia++) Fa.push(Ca[Ha + Ia] + (Ca[Ha + 3 + Ia] - Ca[Ha + Ia]) * Ua); }); Sa = Math.max(Sa, Ta[1]); });
}
return Ga ? za(Fa) : Ca;
}
function qa(Ca, Da) {
var Ea = Ca.pos.slice(), Fa = Ca.nor.slice(), Ga = Ca.uv.slice(), Ha = Ca.cor.slice(), Ia = [], Ja = {}, Ka = [], La;
function Ma(Ua, Va) {
var Wa = Ua < Va ? Ua + "_" + Va : Va + "_" + Ua; if (Ja[Wa] != null) return Ja[Wa];
var Xa = Ea.length / 3, Ya; for (Ya = 0; Ya < 3; Ya++) { Ea.push((Ea[Ua * 3 + Ya] + Ea[Va * 3 + Ya]) / 2); Fa.push((Fa[Ua * 3 + Ya] + Fa[Va * 3 + Ya]) / 2); Ha.push((Ha[Ua * 3 + Ya] + Ha[Va * 3 + Ya]) / 2); }
Ga.push((Ga[Ua * 2] + Ga[Va * 2]) / 2, (Ga[Ua * 2 + 1] + Ga[Va * 2 + 1]) / 2); return (Ja[Wa] = Xa);
}
for (La = 0; La < Ca.idx.length; La += 3) Ka.push([Ca.idx[La], Ca.idx[La + 1], Ca.idx[La + 2]]);
while (Ka.length && Ia.length < 1200000) {
var Na = Ka.pop(), Oa = [Math.abs(Ea[Na[0] * 3] - Ea[Na[1] * 3]), Math.abs(Ea[Na[1] * 3] - Ea[Na[2] * 3]), Math.abs(Ea[Na[2] * 3] - Ea[Na[0] * 3])], Pa = Oa[0] >= Oa[1] ? (Oa[0] >= Oa[2] ? 0 : 2) : (Oa[1] >= Oa[2] ? 1 : 2);
if (Oa[Pa] <= Da) { Ia.push(Na[0], Na[1], Na[2]); continue; }
var Qa = Na[Pa], Ra = Na[(Pa + 1) % 3], Sa = Na[(Pa + 2) % 3], Ta = Ma(Qa, Ra); Ka.push([Qa, Ta, Sa], [Ta, Ra, Sa]);
}
return { pos: Ea, nor: Fa, uv: Ga, cor: Ha, idx: Ia };
}
function ra(Ca, Da, Ea, Fa) {
var Ga = Da / (Ca.s * Ca.k), Ha = Ca.s * (Ca.t / 2 + Fa), Ia = Ca.tm + Ca.sg * Ga / Ca.R, Ja = Ca.R - Ca.sg * Ha, Ka = Math.cos(Ia), La = Math.sin(Ia);
return { p: [Ca.cx + Ja * Ka, Ea, Ca.cz + Ja * La], n: [-Ca.sg * Ca.s * Ka, -Ca.sg * Ca.s * La], t: Ca.sg > 0 ? [-La * Ca.s, Ka * Ca.s] : [La * Ca.s, -Ka * Ca.s] };
}
function sa(Ca, Da) {
var Ea = qa(Ca, Math.max(0.08, Math.min(0.3, 2 * Math.sqrt(2 * Da.R * 0.002)))), Fa = Ea.pos.length / 3, Ga, Ha = [];
for (Ga = 0; Ga < Fa; Ga++) {
var Ia = Ga * 3, Ja = ra(Da, Ea.pos[Ia], Ea.pos[Ia + 1], Ea.pos[Ia + 2]), Ka = Ea.nor[Ia], La = Ea.nor[Ia + 2]; Ha.push(Ea.pos[Ia + 2]);
Ea.pos[Ia] = Ja.p[0]; Ea.pos[Ia + 1] = Ja.p[1]; Ea.pos[Ia + 2] = Ja.p[2];
Ea.nor[Ia] = Ka * Ja.t[0] + La * Ja.n[0]; Ea.nor[Ia + 2] = Ka * Ja.t[1] + La * Ja.n[1];
}
Ea.w = Ha; return Ea;
}
function ta(Ca, Da) {
var Ea = Ca.length; if (Ea < 7) return Ca;
var Fa = 0, Ga = 0, Ha = -1, Ia; for (Ia = 1; Ia < Ea; Ia++) { var Ja = Math.pow(Ca[Ia][0] - Ca[0][0], 2) + Math.pow(Ca[Ia][1] - Ca[0][1], 2); if (Ja > Ha) { Ha = Ja; Ga = Ia; } }
function Ka(Ma, Na, Oa) {
var Pa = Ca[Ma % Ea], Qa = Ca[Na % Ea], Ra = Qa[0] - Pa[0], Sa = Qa[1] - Pa[1], Ta = Math.sqrt(Ra * Ra + Sa * Sa) || 1e-9, Ua = 0, Va = -1, Wa;
for (Wa = Ma + 1; Wa < Na; Wa++) { var Xa = Ca[Wa % Ea], Ya = Math.abs((Xa[0] - Pa[0]) * Sa - (Xa[1] - Pa[1]) * Ra) / Ta; if (Ya > Ua) { Ua = Ya; Va = Wa; } }
if (Ua > Da && Va > 0) { Ka(Ma, Va, Oa); Oa.push(Ca[Va % Ea]); Ka(Va, Na, Oa); }
}
var La = [Ca[Fa]]; Ka(Fa, Ga, La); La.push(Ca[Ga]); Ka(Ga, Fa + Ea, La);
return La.length > 2 ? La : Ca;
}
function ua(Ca, Da, Ea) { Ca.forEach(function (Fa, Ga) { if (Ca.tp && Ca.tp[Ga] === 2) return; var Ha = Ca[(Ga + 1) % Ca.length]; Ea.push(Fa[0], Fa[1], Da, Ha[0], Ha[1], Da); }); }
function va(Ca, Da, Ea, Fa) { ua(Ca, Ea, Fa); Ca.forEach(function (Ga) { Fa.push(Ga[0], Ga[1], Da, Ga[0], Ga[1], Ea); }); }
var wa = 24000;
function xa(Ca) {
var Da = 0, Ea = 0; Ca.forEach(function (Fa) { Da += Fa.length; });
if (Da <= wa && Ca.length < 60) return Ca;
[0.004, 0.009, 0.018].some(function (Fa) { Ea = Fa; Da = 0; Ca = Ca.map(function (Ga) { var Ha = Ga.tp ? Ga : ta(Ga, Fa); Da += Ha.length; return Ha; }); return Da <= wa; });
return Ca;
}
function ya(Ca, Da) {
var Ea = c(), Fa = Ea._g, Ga = Ca.regiao, Ha = Ca.esp, Ia = Math.max(0.05, Math.min(0.16, Math.max(Ga.u1 - Ga.u0, Ga.y1 - Ga.y0) / 60)), Ja = Math.max(1, Math.round((Ga.u1 - Ga.u0) / Ia)), Ka = Math.max(1, Math.round((Ga.y1 - Ga.y0) / Ia)), La = new Fa.Malha(), Ma, Na;
var Oa = (Ga.u1 - Ga.u0) / Ja, Pa = (Ga.y1 - Ga.y0) / Ka, Qa = [1, 1, 1], Ra = function () { return [0, 0]; };
function Sa(Ta, Ua) { return Ha * (0.72 + 0.3 * Fa.ruido(Da, Ta / (Ia * 2.2), Ua / (Ia * 2.2))); }
for (Ma = 0; Ma < Ja; Ma++) for (Na = 0; Na < Ka; Na++) {
Fa.recortar([[Ga.u0 + Ma * Oa, Ga.y0 + Na * Pa], [Ga.u0 + (Ma + 1) * Oa, Ga.y0 + Na * Pa], [Ga.u0 + (Ma + 1) * Oa, Ga.y0 + (Na + 1) * Pa], [Ga.u0 + Ma * Oa, Ga.y0 + (Na + 1) * Pa]], Ga).forEach(function (Ta) {
Fa.face(La, Ta, Sa, 0, 0, Qa, Ra, 1);
Ta.forEach(function (Ua, Va) { var Wa = Ta[(Va + 1) % Ta.length]; if (Fa.naBorda(Ga, Ua, Wa)) Fa.lateral(La, Ua, Wa, Sa(Ua[0], Ua[1]), Sa(Wa[0], Wa[1]), 0, Qa, Ra, 1, 1); });
});
}
return { pos: La.p, idx: La.i };
}
function za(Ca) { return new Float32Array(Ca); }
function Aa(Ca, Da) {
var Ea = c(), Fa = Ea && Ea.gerar({ poli: Ca.poli, furos: Ca.furos, limites: Ca.limites }, Ca.rev, { semente: Ca.semente, deitado: !!Ca.deitado, teto: Da && Da.teto }); if (!Fa) return null;
var Ga = Fa.rev.tipo, Ha = Fa.malhas.some(function (Sa) { return Sa.papel === "folha"; }), Ia = Fa.esp, Ja = { malhas: [], tri: 0, pecas: Fa.pecas, esp: Ia, area: Fa.area, tipo: Ga };
Fa.malhas.forEach(function (Sa) {
var Ta = Ca.arco ? sa(Sa, Ca.arco) : Sa, Ua = Ta.pos.length / 3;
Ja.malhas.push({ papel: Sa.papel, slug: Sa.slug, rug: Sa.rug, met: Sa.met, ns: Sa.ns, dupla: Sa.dupla, pos: za(Ta.pos), nor: za(Ta.nor), uv: za(Ta.uv), cor: za(Ta.cor), idx: Ua > 65535 ? new Uint32Array(Ta.idx) : new Uint16Array(Ta.idx), w: Ta.w ? za(Ta.w) : null });
Ja.tri += Ta.idx.length / 3;
});
var Ka = [], La = [], Ma = [], Na = xa(Fa.contornos), Oa = Fa.regiao;
Oa.linhas.forEach(function (Sa) { Ka.push(Sa[0], Sa[1], Ia, Sa[2], Sa[3], Ia, Sa[0], Sa[1], 0, Sa[0], Sa[1], Ia); });
if (!Fa.simbolo) Na.forEach(function (Sa) { ua(Sa, Ia * 1.02, La); }); else Na.forEach(function (Sa) { ua(Sa, Ia * 1.1, La); });
if (Ga === "ripado") Na.forEach(function (Sa) { va(Sa, h(Fa.rev.base, 0.006), Ia, Ma); });
function Pa(Sa) {
if (!Ca.arco) return za(Sa);
var Ta = [], Ua, Va; for (Ua = 0; Ua < Sa.length; Ua += 6) {
var Wa = Math.max(1, Math.ceil(Math.abs(Sa[Ua + 3] - Sa[Ua]) / 0.12)); for (Va = 0; Va < Wa; Va++) { var Xa = Va / Wa, Ya = (Va + 1) / Wa, Za = ra(Ca.arco, Sa[Ua] + (Sa[Ua + 3] - Sa[Ua]) * Xa, Sa[Ua + 1] + (Sa[Ua + 4] - Sa[Ua + 1]) * Xa, Sa[Ua + 2] + (Sa[Ua + 5] - Sa[Ua + 2]) * Xa).p, _a = ra(Ca.arco, Sa[Ua] + (Sa[Ua + 3] - Sa[Ua]) * Ya, Sa[Ua + 1] + (Sa[Ua + 4] - Sa[Ua + 1]) * Ya, Sa[Ua + 2] + (Sa[Ua + 5] - Sa[Ua + 2]) * Ya).p; Ta.push(Za[0], Za[1], Za[2], _a[0], _a[1], _a[2]); }
}
return za(Ta);
}
Ja.borda = Pa(Ka); Ja.pecasLinhas = Pa(La);
Ja.planta = Ca.deitado ? (Ca.parte ? Pa(La.concat(Ka)) : Ja.pecasLinhas) : Pa(Ma.length ? Ka.concat(Ma) : Ka);
Ja.vista = Ca.deitado ? Ja.borda : Pa(Ka.concat(La));
if (Ha) { var Qa = ya(Fa, Ca.semente); Ja.corpo = { pos: za(Qa.pos), idx: Qa.idx }; if (Ca.arco) { var Ra = sa({ pos: Qa.pos, nor: Qa.pos, uv: Qa.pos.map(function () { return 0; }), cor: Qa.pos, idx: Qa.idx }, Ca.arco); Ja.corpo = { pos: za(Ra.pos), idx: Ra.idx, w: za(Ra.w) }; } }
return Ja;
}
var Ba = { aplicacoes: v, formasDe: z, areaEm: E, resto: x, uDoPonto: F, wDoPonto: G, baseDaFace: p, PELE: n, PARAM: fa, volumeDoComodo: ga, planoDoComodo: ha, partesDe: Z, revDaParte: $, regioesDoPiso: aa, areasDoPiso: ba, parteNoPonto: ca, pisoLivre: da, trechos: ea, montar: Aa, chave: ia, capa: ja, descobertas: pa, vizinhas: H, teto: m, MAX_SEG: wa,
_g: { avanco: L, tapados: M, partir: qa, dobrar: sa, noArco: ra, enxugar: ta, deitado: U, plano: R, corpoPlanta: ya } };
if (typeof module !== "undefined" && module.exports) module.exports = Ba;
a.BimRevestCena = Ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
