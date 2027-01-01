/*RA:a0fd89af0be379eef70288d16b1b025a:3f493b267b14ae19e5cdc4b088144baf*/
(function (a) {
"use strict";
function b(Ea, Fa) {
if (a[Ea]) return a[Ea];
if (typeof require === "function") { try { return require(Fa); } catch (Ga) {} }
return null;
}
function c() { return b("BimDesenho", "./bimdesenho.js"); }
var d = 2 * Math.PI, e = 0.002;
function f(Ea, Fa) { if (Ea == null || Ea === "") return Fa; var Ga = Number(Ea); return isFinite(Ga) ? Ga : Fa; }
function g(Ea) { return typeof Ea === "number" && isFinite(Ea); }
function h(Ea) { return Array.isArray(Ea) ? Ea : []; }
function i(Ea) { return Math.round(Ea * 1e4) / 1e4; }
function j(Ea) { return Math.round(Ea * 1e6) / 1e6; }
function k(Ea) { return Math.round(Ea * 1e8) / 1e8; }
function l(Ea) { return Array.isArray(Ea) ? [Number(Ea[0]), Number(Ea[1])] : (Ea ? [Number(Ea.x), Number(Ea.z)] : [NaN, NaN]); }
function m(Ea) { return { x: Ea[0], z: Ea[1] }; }
function n(Ea) { return { x: j(Ea[0]), z: j(Ea[1]) }; }
function o(Ea, Fa) { return [Ea[0] - Fa[0], Ea[1] - Fa[1]]; }
function p(Ea, Fa) { return [Ea[0] + Fa[0], Ea[1] + Fa[1]]; }
function q(Ea, Fa) { return [Ea[0] * Fa, Ea[1] * Fa]; }
function r(Ea, Fa) { return Ea[0] * Fa[0] + Ea[1] * Fa[1]; }
function s(Ea, Fa) { return Ea[0] * Fa[1] - Ea[1] * Fa[0]; }
function t(Ea) { return Math.sqrt(Ea[0] * Ea[0] + Ea[1] * Ea[1]); }
function u(Ea, Fa) { return t(o(Ea, Fa)); }
function v(Ea) { var Fa = t(Ea); return Fa > 1e-12 ? [Ea[0] / Fa, Ea[1] / Fa] : null; }
function w(Ea) { return [-Ea[1], Ea[0]]; }
function x(Ea) { return Math.atan2(Ea[1], Ea[0]); }
function y(Ea, Fa, Ga) { return [Ea[0] + Fa * Math.cos(Ga), Ea[1] + Fa * Math.sin(Ga)]; }
function z(Ea) { Ea = Ea % d; if (Ea <= -Math.PI) Ea += d; else if (Ea > Math.PI) Ea -= d; return Ea; }
function A(Ea) { return String(Math.round(Ea * 1000) / 1000).replace(".", ","); }
function B(Ea, Fa, Ga) { try { Object.defineProperty(Ea, Fa, { value: Ga, enumerable: false, configurable: true, writable: true }); } catch (Ha) {} return Ga; }
function C(Ea) {
var Fa = f(Ea.comprimento, 0), Ga = f(Ea.rotY, 0), Ha = Math.cos(Ga), Ia = Math.sin(Ga), Ja = f(Ea.cx, 0), Ka = f(Ea.cz, 0);
return [[Ja - Fa / 2 * Ha, Ka + Fa / 2 * Ia], [Ja + Fa / 2 * Ha, Ka - Fa / 2 * Ia]];
}
function D(Ea) {
if (!Ea || !Ea.arco || !Ea.arco.m) return { ok: false, motivo: "não é parede curva" };
var Fa = c(); if (!Fa) return { ok: false, motivo: "o motor de desenho (js/bimdesenho.js) não carregou" };
var Ga = C(Ea), Ha = l(Ea.arco.m), Ia = Fa.arco(Ga[0], Ga[1], Ha);
if (!Ia.ok) return Ia;
Ia.p1 = Ga[0]; Ia.p2 = Ga[1]; Ia.m = Ia.meio;
return Ia;
}
function E(Ea, Fa, Ga, Ha) {
var Ia = c(); if (!Ia) return "o motor de desenho (js/bimdesenho.js) não carregou";
var Ja = Ia.arco(Ea, Fa, Ga); if (!Ja.ok) return Ja.motivo;
var Ka = f(Ha, 0.15);
if (Ja.r - Ka / 2 < 0.01) return "O raio do arco (" + A(Ja.r) + " m) é menor que meia espessura da parede (" + A(Ka / 2) + " m): a face de dentro não existe.";
if (Math.abs(Ja.s) > d - 0.01) return "O arco dá a volta inteira: desenhe o círculo (duas paredes de meia volta).";
return null;
}
function F(Ea) {
var Fa = f(Ea.espessura, 0), Ga = f(Ea.altura, 0), Ha = f(Ea.cy, 0) - Ga / 2, Ia = { ok: true, c: Ea, t: Fa, y0: Ha, y1: Ha + Ga };
if (Ea.arco) {
var Ja = D(Ea); if (!Ja.ok) return Ja;
var Ka = Ja.c, La = Ja.r, Ma = Ja.s > 0 ? 1 : -1, Na = Ja.a0 + Ja.s / 2;
Ia.arco = true; Ia.C = Ka; Ia.R = La; Ia.sg = Ma; Ia.s = Ja.s; Ia.L = Ja.L; Ia.tm = Na;
Ia.pt = function (Sa, Ta) { return y(Ka, La - Ma * Ta, Na + Ma * Sa / La); };
Ia.local = function (Sa) { var Ta = o(Sa, Ka); return [Ma * z(x(Ta) - Na) * La, Ma * (La - t(Ta))]; };
Ia.tan = function (Sa) { var Ta = Na + Ma * Sa / La, Ua = [Math.cos(Ta), Math.sin(Ta)]; return Ma > 0 ? [-Ua[1], Ua[0]] : [Ua[1], -Ua[0]]; };
Ia.face = function (Sa) { return { c: Ka, r: La - Ma * Sa }; };
Ia.rho = function (Sa) { return La - Ma * Sa; };
} else {
var Oa = f(Ea.rotY, 0), Pa = [Math.cos(Oa), -Math.sin(Oa)], Qa = [Math.sin(Oa), Math.cos(Oa)], Ra = [f(Ea.cx, 0), f(Ea.cz, 0)];
Ia.arco = false; Ia.L = f(Ea.comprimento, 0); Ia.d = Pa; Ia.n = Qa; Ia.M = Ra;
Ia.pt = function (Sa, Ta) { return [Ra[0] + Sa * Pa[0] + Ta * Qa[0], Ra[1] + Sa * Pa[1] + Ta * Qa[1]]; };
Ia.local = function (Sa) { var Ta = o(Sa, Ra); return [r(Ta, Pa), r(Ta, Qa)]; };
Ia.tan = function () { return Pa; };
Ia.face = function (Sa) { return { reta: true, p: [Ra[0] + Sa * Qa[0], Ra[1] + Sa * Qa[1]], d: Pa }; };
}
Ia.E = [Ia.pt(-Ia.L / 2, 0), Ia.pt(Ia.L / 2, 0)];
return Ia;
}
function G(Ea, Fa, Ga, Ha) { return Ea.arco ? (Ga - Fa) * Ea.rho(Ha) / Ea.R : Ga - Fa; }
function H(Ea, Fa) {
var Ga = c();
if (Ea.reta && Fa.reta) { var Ha = Ga.interRetas(Ea.p, Ea.d, Fa.p, Fa.d); return Ha ? [Ha] : []; }
if (Ea.reta) return Ga.interRetaCirculo(Ea.p, Ea.d, Fa.c, Fa.r);
if (Fa.reta) return Ga.interRetaCirculo(Fa.p, Fa.d, Ea.c, Ea.r);
return Ga.interCirculos(Ea.c, Ea.r, Fa.c, Fa.r);
}
function I(Ea, Fa) { var Ga = null, Ha = Infinity; Ea.forEach(function (Ia) { var Ja = u(Ia, Fa); if (Ja < Ha) { Ha = Ja; Ga = Ia; } }); return Ga; }
function J(Ea, Fa, Ga, Ha) {
var Ia = H(Ea.face(Ga), Fa), Ja = null, Ka = Infinity;
Ia.forEach(function (La) { var Ma = Ea.local(La)[0], Na = Math.abs(Ma - Ha); if (Na < Ka) { Ka = Na; Ja = Ma; } });
return Ja;
}
function K(Ea, Fa) {
var Ga = Ea.pt(Fa, 0);
return { reta: true, p: Ga, d: Ea.arco ? v(o(Ga, Ea.C)) : Ea.n };
}
function L(Ea, Fa) { var Ga = Ea.pt(Fa.c0 - Fa.c1, -1), Ha = Ea.pt(Fa.c0 + Fa.c1, 1); return { reta: true, p: Ga, d: o(Ha, Ga) }; }
function M(Ea, Fa) {
if (!Fa.reta) return null;
var Ga = Ea.local(Fa.p), Ha = Ea.local(p(Fa.p, Fa.d)), Ia = Ha[1] - Ga[1];
if (Math.abs(Ia) < 1e-12) return null;
var Ja = (Ha[0] - Ga[0]) / Ia; return { c0: Ga[0] - Ja * Ga[1], c1: Ja };
}
function N(Ea, Fa, Ga) {
var Ha = Fa && Fa.cortes && Fa.cortes[Ga ? "fim" : "ini"];
if (Ha && Ha.K) return { K: Ha.K, F: Ha.F || Ha.K };
if (!Ea.arco && Fa) {
var Ia = Ga ? Fa.fim : Fa.ini, Ja = Ga ? (Fa.faceFim || Fa.fim) : (Fa.faceIni || Fa.ini);
if (Ia) return { K: L(Ea, Ia), F: L(Ea, Ja || Ia) };
}
var Ka = K(Ea, Ga ? Ea.L / 2 : -Ea.L / 2); return { K: Ka, F: Ka };
}
function O(Ea) {
var Fa = Ea && Ea.cortes;
return !!Fa && ["ini", "fim"].some(function (Ga) { return Fa[Ga] && ((Fa[Ga].K && !Fa[Ga].K.reta) || (Fa[Ga].F && !Fa[Ga].F.reta)); });
}
function P(Ea) { return !!Ea && Ea.tipo === "parede" && (!!Ea.arco || O(Ea.uniao)); }
function Q(Ea, Fa, Ga) {
var Ha = c().arco(Ea, Fa, Ga);
if (!Ha.ok) return { tipo: "reta", a: m(Ea), b: m(Fa) };
return { tipo: "arco", a: m(Ea), b: m(Fa), m: m(Ha.meio) };
}
function R(Ea, Fa) { return { tipo: "reta", a: m(Ea), b: m(Fa) }; }
function S(Ea, Fa, Ga, Ha, Ia) {
var Ja = Ea.t / 2, Ka = Ea.pt(Ha[0], -Ja), La = Ea.pt(Ia[0], -Ja), Ma = Ea.pt(Ia[1], Ja), Na = Ea.pt(Ha[1], Ja), Oa = [];
function Pa(Qa, Ra) { Qa.lado = Ra; Oa.push(Qa); }
if (u(Ka, La) > 1e-9) Pa(Ea.arco ? Q(Ka, La, Ea.pt((Ha[0] + Ia[0]) / 2, -Ja)) : R(Ka, La), -1);
if (u(La, Ma) > 1e-9) Pa(Ga.K.reta ? R(La, Ma) : Q(La, Ma, Ea.pt(Ga.u0, 0)), 0);
if (u(Ma, Na) > 1e-9) Pa(Ea.arco ? Q(Ma, Na, Ea.pt((Ha[1] + Ia[1]) / 2, Ja)) : R(Ma, Na), 1);
if (u(Na, Ka) > 1e-9) Pa(Fa.K.reta ? R(Na, Ka) : Q(Na, Ka, Ea.pt(Fa.u0, 0)), 0);
return Oa;
}
function T(Ea) {
var Fa = 0, Ga = 0, Ha = 0, Ia = c();
Ea.forEach(function (Ja) {
var Ka = l(Ja.a), La = l(Ja.b), Ma = Ka[0] * La[1] - La[0] * Ka[1];
Fa += Ma / 2; Ga += (Ka[0] + La[0]) * Ma / 6; Ha += (Ka[1] + La[1]) * Ma / 6;
if (Ja.tipo !== "arco") return;
var Na = Ia.arco(Ja.a, Ja.b, Ja.m); if (!Na.ok) return;
var Oa = Math.abs(Na.s), Pa = Na.r * Na.r / 2 * (Oa - Math.sin(Oa));
if (!(Pa > 0)) return;
var Qa = 4 * Na.r * Math.pow(Math.sin(Oa / 2), 3) / (3 * (Oa - Math.sin(Oa))), Ra = v(o(l(Ja.m), Na.c));
var Sa = p(Na.c, q(Ra, Qa)), Ta = s(o(La, Ka), o(l(Ja.m), Ka)) > 0 ? -1 : 1;
Fa += Ta * Pa; Ga += Ta * Pa * Sa[0]; Ha += Ta * Pa * Sa[1];
});
return { A: Fa, cx: Fa ? Ga / Fa : 0, cz: Fa ? Ha / Fa : 0 };
}
function U(Ea, Fa) {
var Ga = c(), Ha = [], Ia = [];
Ea.forEach(function (Ja) {
var Ka = l(Ja.a);
if (!Ha.length || u(Ha[Ha.length - 1], Ka) > 1e-9) { Ha.push(Ka); Ia.push(Ja.lado); }
if (Ja.tipo === "arco") {
var La = Ga.arco(Ja.a, Ja.b, Ja.m);
if (La.ok) { var Ma = Ga.nCordas(La.r, La.s, Fa || e); for (var Na = 1; Na < Ma; Na++) { Ha.push(y(La.c, La.r, La.a0 + La.s * Na / Ma)); Ia.push(Ja.lado); } }
}
Ha.push(l(Ja.b)); Ia.push(null);
});
if (Ha.length > 1 && u(Ha[0], Ha[Ha.length - 1]) < 1e-9) { Ha.pop(); Ia.pop(); }
return Ha;
}
function V(Ea, Fa) {
if (!Ea.arco) return [K(Ea, Fa.x0), K(Ea, Fa.x1)];
var Ga = Ea.pt(Fa.t, 0), Ha = Ea.tan(Fa.t), Ia = w(Ha), Ja = Fa.larg / 2;
return [{ reta: true, p: o(Ga, q(Ha, Ja)), d: Ia }, { reta: true, p: p(Ga, q(Ha, Ja)), d: Ia }];
}
function W(Ea, Fa) {
var Ga = F(Ea), Ha = { pecas: [], volume: 0, faces: { fora: 0, dentro: 0 }, comprimento: 0 };
if (!Ga.ok || !(Ga.t > 0) || !(Ga.L > 0)) return Ha;
var Ia = Ga.t, Ja = Ia / 2, Ka = Ga.L, La = Ea.uniao || {}, Ma = N(Ga, La, 0), Na = N(Ga, La, 1);
function Oa(vb, wb, xb) { return J(Ga, vb, wb, xb); }
var Pa = Oa(Ma.K, 0, -Ka / 2), Qa = Oa(Na.K, 0, Ka / 2);
if (Pa == null || Qa == null || !(Qa > Pa)) return Ha;
var Ra = h(Ea.topo).length ? Ea.topo : [{ u0: -1e9, u1: 1e9, a: Ga.y1, b: 0 }];
var Sa = h(Fa).map(function (vb) {
var wb = f(vb.x0, 0), xb = f(vb.x1, 0);
return { x0: wb, x1: xb, y0: f(vb.y0, 0), y1: f(vb.y1, 0), t: vb.t != null ? f(vb.t, (wb + xb) / 2) : (wb + xb) / 2, larg: vb.largura != null ? f(vb.largura, xb - wb) : xb - wb };
});
var Ta = [];
h(La.cruz).forEach(function (vb, wb) { Ta.push({ K: L(Ga, vb.a), uN: vb.a.c0, cruz: wb }, { K: L(Ga, vb.b), uN: vb.b.c0, cruz: wb }); });
Sa.forEach(function (vb, wb) { var xb = V(Ga, vb); Ta.push({ K: xb[0], uN: vb.x0, vao: wb }, { K: xb[1], uN: vb.x1, vao: wb }); });
Ra.forEach(function (vb) { if (vb.u0 > -1e8 && vb.u0 > Pa + 0.005 && vb.u0 < Qa - 0.005) Ta.push({ K: K(Ga, vb.u0), uN: vb.u0 }); });
Ta.forEach(function (vb) { vb.u0 = Oa(vb.K, 0, vb.uN); });
var Ua = {}, Va = {};
Ta.forEach(function (vb) {
if (vb.u0 == null) return;
var wb = vb.vao != null ? Ua : (vb.cruz != null ? Va : null), xb = vb.vao != null ? vb.vao : vb.cruz;
if (!wb) return; wb[xb] = wb[xb] || [Infinity, -Infinity]; wb[xb][0] = Math.min(wb[xb][0], vb.u0); wb[xb][1] = Math.max(wb[xb][1], vb.u0);
});
Ta = Ta.filter(function (vb) { return vb.u0 != null && vb.u0 > Pa + 1e-6 && vb.u0 < Qa - 1e-6; });
Ta.sort(function (vb, wb) { return vb.u0 - wb.u0; });
var Wa = [{ K: Ma.K, uN: -Ka / 2, u0: Pa, ponta: 0 }].concat(Ta).concat([{ K: Na.K, uN: Ka / 2, u0: Qa, ponta: 1 }]);
function Xa(vb) { for (var wb = 0; wb < Ra.length; wb++) if (vb >= Ra[wb].u0 - 1e-9 && vb <= Ra[wb].u1 + 1e-9) return Ra[wb]; return Ra[vb < Ra[0].u0 ? 0 : Ra.length - 1]; }
var Ya = [], Za = 0, _a = 0, $a = 0, ab = 0;
for (var bb = 0; bb + 1 < Wa.length; bb++) {
var cb = Wa[bb], db = Wa[bb + 1], eb = (cb.u0 + db.u0) / 2;
if (db.u0 - cb.u0 < 1e-7) continue;
if (Object.keys(Va).some(function (vb) { return eb > Va[vb][0] && eb < Va[vb][1]; })) continue;
ab += db.u0 - cb.u0;
var fb = Xa(eb), gb = null;
Object.keys(Ua).forEach(function (vb) { if (eb > Ua[vb][0] && eb < Ua[vb][1]) gb = Number(vb); });
var hb = gb != null ? Sa[gb] : null;
var ib = [Oa(cb.K, -Ja, cb.uN), Oa(cb.K, Ja, cb.uN)], jb = [Oa(db.K, -Ja, db.uN), Oa(db.K, Ja, db.uN)];
if (ib[0] == null || ib[1] == null || jb[0] == null || jb[1] == null) continue;
if (jb[0] < ib[0]) jb[0] = ib[0];
if (jb[1] < ib[1]) jb[1] = ib[1];
var kb = S(Ga, cb, db, ib, jb), lb = T(kb), mb = Math.abs(lb.A);
if (mb < 1e-12) continue;
var nb = Ga.local([lb.cx, lb.cz])[0];
var ob = cb.ponta === 0 ? Ma.F : cb.K, pb = db.ponta === 1 ? Na.F : db.K;
var qb = [Oa(ob, -Ja, cb.uN), Oa(pb, -Ja, db.uN), Oa(pb, Ja, db.uN), Oa(ob, Ja, cb.uN)];
if (qb.some(function (vb) { return vb == null; })) qb = [ib[0], jb[0], jb[1], ib[1]];
if (qb[1] < qb[0]) qb[1] = qb[0];
if (qb[2] < qb[3]) qb[2] = qb[3];
var rb = U(kb, e), sb = rb.map(function (vb) { return Ga.local(vb)[0]; });
var tb = hb ? [[Ga.y0, Ga.y0 + hb.y0], [Ga.y0 + hb.y1, null]] : [[Ga.y0, null]];
tb.forEach(function (vb) {
var wb = vb[0];
function xb(zb) { return vb[1] == null ? Math.max(wb, fb.a + fb.b * zb) : vb[1]; }
var yb = sb.map(xb);
if (Math.max.apply(null, yb) - wb < 1e-6) return;
Za += mb * (xb(nb) - wb);
_a += G(Ga, qb[0], qb[1], -Ja) * ((xb(qb[0]) - wb) + (xb(qb[1]) - wb)) / 2;
$a += G(Ga, qb[3], qb[2], Ja) * ((xb(qb[3]) - wb) + (xb(qb[2]) - wb)) / 2;
Ya.push({ pts: rb.map(function (zb) { return [j(zb[0]), j(zb[1])]; }), y0: j(wb), ytopo: yb.map(j),
lin: vb[1] == null ? { a: fb.a, b: fb.b } : { a: vb[1], b: 0 }, q: rb.map(function (zb) { return [zb[0], zb[1]]; }),
segs: kb, area: mb });
});
}
var ub = !!Ea.inverterFaces;
return { pecas: Ya, volume: Za, faces: { fora: ub ? $a : _a, dentro: ub ? _a : $a }, comprimento: ab };
}
function X(Ea, Fa) {
var Ga = F(Ea); if (!Ga.ok) return [];
var Ha = Ga.y0, Ia = Ga.y1, Ja = !!Ea.anexarTopo || !!(Ea.tipoParede && Ea.tipoParede.fech && Ea.tipoParede.fech.topo !== "altura"), Ka = Ga.L, La = [];
var Ma = Math.min(2 * Ga.t + 0.5, Math.max(0, (Math.PI * Ga.R - Ka / 2) * 0.9)), Na = -Ka / 2 - Ma, Oa = Ka / 2 + Ma, Pa = [Na, Oa];
h(Fa).forEach(function (ab) {
h(ab.bordas).forEach(function (bb) {
var cb = bb[0], db = bb[1];
c().interRetaCirculo(cb, o(db, cb), Ga.C, Ga.R).forEach(function (eb) {
var fb = r(o(eb, cb), o(db, cb)) / Math.max(1e-18, r(o(db, cb), o(db, cb)));
if (fb < -1e-9 || fb > 1 + 1e-9) return;
var gb = Ga.local(eb)[0]; if (gb > Na && gb < Oa) Pa.push(gb);
});
});
});
Pa.sort(function (ab, bb) { return ab - bb; });
Pa = Pa.filter(function (ab, bb) { return bb === 0 || ab - Pa[bb - 1] > 1e-7; });
var Qa = [], Ra = false;
for (var Sa = 0; Sa + 1 < Pa.length; Sa++) {
var Ta = Pa[Sa], Ua = Pa[Sa + 1], Va = (Ta + Ua) / 2, Wa = Ga.pt(Va, 0), Xa = [];
var Ya = Ga.pt(Va - Math.min(0.05, (Ua - Ta) / 4), 0), Za = Ga.pt(Va + Math.min(0.05, (Ua - Ta) / 4), 0);
h(Fa).forEach(function (ab) {
if (!ab.cobre(Wa[0], Wa[1], Ga.t / 2)) return;
var bb = ab.y(Wa[0], Wa[1]); if (!(bb > Ha + 0.1)) return;
if (h(ab.dobras).length || Math.abs(ab.y(Ya[0], Ya[1]) - bb) > 1e-9 || Math.abs(ab.y(Za[0], Za[1]) - bb) > 1e-9) { Ra = true; return; }
Xa.push(bb);
});
if (!Ja || !Xa.length) Xa.push(Ia);
var _a = Math.min.apply(null, Xa), $a = Qa[Qa.length - 1];
if ($a && Math.abs($a.a - _a) < 1e-9) $a.u1 = Ua; else Qa.push({ u0: Ta, u1: Ua, a: _a, b: 0 });
}
if (Ra) La.push("Telhado ou superfície inclinada sobre a parede curva: o topo não acompanha a inclinação (fica na altura da parede).");
B(Ea, "_avisosCurva", La);
return Qa;
}
function Y(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = Ea.juntas(h(Fa).filter(function (Bb) { return Bb && !Bb.arco; }), { juntaCanto: Ga.juntaCanto, _semCurva: true });
var Ia = 0.03, Ja = [], Ka = Ga.juntaCanto === "esquadria" ? "esquadria" : "topo";
h(Fa).forEach(function (Bb) {
if (!Bb) return;
var Cb = F(Bb); if (!Cb.ok || !(Cb.L > 0.01 && Cb.t > 0)) return;
if (!Ha[Bb.id]) Ha[Bb.id] = { ini: null, fim: null, faceIni: null, faceFim: null, cruz: [], abut: [], juntas: [], livre: [true, true] };
var Db = Ha[Bb.id].livre || [true, true];
Cb.usado = [!Db[0], !Db[1]]; Cb.ext = [-Cb.L / 2, Cb.L / 2]; Cb.k = Ja.length;
Ja.push(Cb);
});
function La(Bb, Cb) { return Math.min(Bb.y1, Cb.y1) - Math.max(Bb.y0, Cb.y0) > 0.05; }
function Ma(Bb, Cb) { return Ea.geoUniao(Bb.c, Cb.c).unida === false; }
function Na(Bb, Cb) { return [Bb.pt(Bb.ext[Cb], -Bb.t / 2), Bb.pt(Bb.ext[Cb], Bb.t / 2)]; }
function Oa(Bb, Cb, Db, Eb) {
var Fb = c();
return Math.min(Fb.distSeg(Bb, { tipo: "reta", a: m(Db), b: m(Eb) }), Fb.distSeg(Cb, { tipo: "reta", a: m(Db), b: m(Eb) }), Fb.distSeg(Db, { tipo: "reta", a: m(Bb), b: m(Cb) }), Fb.distSeg(Eb, { tipo: "reta", a: m(Bb), b: m(Cb) }));
}
function Pa(Bb, Cb, Db, Eb) {
if (u(Bb.E[Cb], Db.E[Eb]) <= Ia) return true;
if (!Bb.c.linhaLoc && !Db.c.linhaLoc) return false;
var Fb = Na(Bb, Cb), Gb = Na(Db, Eb);
return Oa(Fb[0], Fb[1], Gb[0], Gb[1]) <= Ia;
}
function Qa(Bb, Cb) { var Db = Bb.tan(Bb.ext[Cb]); return Cb === 1 ? Db : q(Db, -1); }
function Ra(Bb, Cb, Db) {
var Eb = Bb.local(Cb)[1], Fb = Bb.local(p(Cb, q(Db, 1e-3)))[1];
return Bb.face((Fb - Eb >= 0 ? 1 : -1) * Bb.t / 2);
}
function Sa(Bb, Cb, Db) { var Eb = J(Bb, Db, -Bb.t / 2, Bb.ext[Cb]), Fb = J(Bb, Db, Bb.t / 2, Bb.ext[Cb]); return Eb == null || Fb == null ? null : [Eb, Fb]; }
function Ta(Bb, Cb) {
var Db = Ha[Bb.c.id], Eb = Db.cortes && Db.cortes[Cb ? "fim" : "ini"];
if (Eb) return Eb.K;
var Fb = !Bb.arco ? (Cb ? Db.fim : Db.ini) : null;
return Fb ? L(Bb, Fb) : K(Bb, Bb.ext[Cb]);
}
function Ua(Bb, Cb, Db) {
var Eb = Sa(Bb, Cb, Db), Fb = Sa(Bb, 1 - Cb, Ta(Bb, 1 - Cb));
if (!Eb || !Fb) return false;
if (Math.abs(Eb[1] - Eb[0]) / Bb.t > 6) return false;
if (Eb.some(function (Gb) { return Math.abs(Gb - Bb.ext[Cb]) > Bb.L / 2 + 3 * Bb.t + 0.5; })) return false;
return Cb === 0 ? (Eb[0] < Fb[0] - 0.01 && Eb[1] < Fb[1] - 0.01) : (Eb[0] > Fb[0] + 0.01 && Eb[1] > Fb[1] + 0.01);
}
function Va(Bb, Cb, Db, Eb) {
var Fb = Ha[Bb.c.id], Gb = Cb ? "fim" : "ini";
(Fb.cortes = Fb.cortes || {})[Gb] = { K: Db, F: Eb || Db };
if (!Bb.arco) {
var Hb = M(Bb, Db), Ib = M(Bb, Eb || Db), Jb = Sa(Bb, Cb, Db);
if (!Hb && Jb) Hb = { c0: (Jb[0] + Jb[1]) / 2, c1: (Jb[1] - Jb[0]) / Bb.t };
if (!Ib) Ib = Hb;
if (Hb) Fb[Gb] = Hb;
if (Ib) Fb[Cb ? "faceFim" : "faceIni"] = Ib;
}
}
function Wa(Bb, Cb, Db, Eb, Fb) {
var Gb = { tipo: Db, com: Cb.c.id }, Hb = { tipo: Db, com: Bb.c.id };
if (Eb) { Gb.modo = Hb.modo = Eb; if (Eb === "topo") { Gb.passa = !Fb; Hb.passa = !!Fb; } }
if (Fb) Gb.alternada = Hb.alternada = true;
Gb.curva = Hb.curva = true;
Ha[Bb.c.id].juntas.push(Gb); Ha[Cb.c.id].juntas.push(Hb);
}
var Xa, Ya, Za, _a;
for (Xa = 0; Xa < Ja.length; Xa++) for (Ya = Xa + 1; Ya < Ja.length; Ya++) {
var $a = Ja[Xa], ab = Ja[Ya];
if ((!$a.arco && !ab.arco) || !La($a, ab) || Ma($a, ab)) continue;
for (Za = 0; Za < 2; Za++) for (_a = 0; _a < 2; _a++) {
if ($a.usado[Za] || ab.usado[_a] || !Pa($a, Za, ab, _a)) continue;
var bb = q(p($a.E[Za], ab.E[_a]), 0.5), cb = Qa($a, Za), db = q(Qa(ab, _a), -1);
var eb = s(cb, db), fb = r(cb, db);
if (Math.abs(eb) < 0.02) { if (fb > 0) { $a.usado[Za] = ab.usado[_a] = true; Wa($a, ab, "I"); } continue; }
var gb = Za === 1 ? 1 : -1, hb = _a === 0 ? 1 : -1;
var ib = I(H($a.face(gb * $a.t / 2), ab.face(hb * ab.t / 2)), bb), jb = I(H($a.face(-gb * $a.t / 2), ab.face(-hb * ab.t / 2)), bb);
if (!ib || !jb || u(ib, bb) > 2 * ($a.t + ab.t) + 0.5 || u(jb, bb) > 2 * ($a.t + ab.t) + 0.5 || u(ib, jb) < 1e-9) continue;
var kb = { reta: true, p: ib, d: o(jb, ib) };
if (!Ua($a, Za, kb) || !Ua(ab, _a, kb)) continue;
var lb = ($a.c.juntaCanto === "esquadria" || ab.c.juntaCanto === "esquadria") ? "esquadria" : Ka;
var mb = Ea.uniaoPar($a.c, ab.c), nb = !!mb.inverter;
if (mb.modo) lb = mb.modo === "quadrado" ? "topo" : mb.modo;
var ob = kb, pb = kb;
if (lb === "topo") {
ob = Ra(ab, bb, nb ? q(cb, -1) : cb); pb = Ra($a, bb, nb ? q(db, -1) : db);
if (!Ua($a, Za, ob) || !Ua(ab, _a, pb)) { ob = pb = kb; lb = "esquadria"; nb = false; }
} else nb = false;
Va($a, Za, ob, kb); Va(ab, _a, pb, kb);
$a.usado[Za] = ab.usado[_a] = true;
Wa($a, ab, "L", lb, nb);
}
}
for (Ya = 0; Ya < Ja.length; Ya++) for (_a = 0; _a < 2; _a++) {
var qb = Ja[Ya]; if (qb.usado[_a]) continue;
var rb = qb.E[_a];
for (Xa = 0; Xa < Ja.length; Xa++) {
if (Xa === Ya) continue;
var sb = Ja[Xa];
if ((!sb.arco && !qb.arco) || !La(sb, qb) || Ma(sb, qb)) continue;
var tb = sb.local(rb);
if (Math.abs(tb[1]) > sb.t / 2 + Ia || tb[0] < -sb.L / 2 - Ia || tb[0] > sb.L / 2 + Ia) continue;
if (Math.abs(s(sb.tan(tb[0]), qb.tan(qb.ext[_a]))) < 0.2) continue;
var ub = sb.local(qb.E[1 - _a]);
if (Math.abs(ub[1]) <= sb.t / 2) continue;
var vb = ub[1] > 0 ? 1 : -1, wb = sb.face(vb * sb.t / 2);
if (!Ua(qb, _a, wb)) continue;
Va(qb, _a, wb, wb); qb.usado[_a] = true;
var xb = [-1, 1].map(function (Bb) { var Cb = I(H(qb.face(Bb * qb.t / 2), wb), rb); return Cb ? sb.local(Cb)[0] : null; });
if (xb[0] != null && xb[1] != null) {
var yb = Math.max(-sb.L / 2, Math.min(xb[0], xb[1])), zb = Math.min(sb.L / 2, Math.max(xb[0], xb[1]));
if (zb - yb > 1e-6) {
var Ab = { lado: vb, u0: j(yb), u1: j(zb), com: qb.c.id, topo: qb.y1, base: qb.y0 };
if (sb.arco) Ab.comp = j(G(sb, yb, zb, vb * sb.t / 2));
Ha[sb.c.id].abut.push(Ab);
}
}
Wa(sb, qb, "T");
break;
}
}
Ja.forEach(function (Bb) { Ha[Bb.c.id].livre = [!Bb.usado[0], !Bb.usado[1]]; });
return Ha;
}
function Z(Ea, Fa) {
var Ga = F(Ea), Ha = f(Ea.altura, 0), Ia = [], Ja = [], Ka = { pedacos: [], areaVaos: 0, areaLiquida: i(f(Ea.area, 0)), conflitos: [], aceitos: [] };
if (!Ga.ok) return Ka;
var La = Ga.t / 2, Ma = Ga.R - La, Na = [];
h(Fa).forEach(function (Ta) {
var Ua = f(Ta.largura, 0), Va = f(Ta.t, 0), Wa = Math.max(0, f(Ta.peitoril, 0)), Xa = Math.min(Ha, f(Ta.peitoril, 0) + f(Ta.altura, 0));
if (!(Ua > 0.01) || !(Xa - Wa > 0.01)) return;
if (Ua / 2 >= Ma - 1e-6) { Ja.push(Ta.id); return; }
var Ya = V(Ga, { t: Va, larg: Ua }), Za = [];
[[0, -La], [0, 0], [0, La], [1, -La], [1, 0], [1, La]].forEach(function (_a) { Za.push(J(Ga, Ya[_a[0]], _a[1], Va + (_a[0] ? 1 : -1) * Ua / 2)); });
if (Za.some(function (_a) { return _a == null || _a < -Ga.L / 2 - 1e-9 || _a > Ga.L / 2 + 1e-9; })) { Ja.push(Ta.id); return; }
Na.push({ id: Ta.id, x0: Za[1], x1: Za[4], y0: Wa, y1: Xa, t: Va, largura: Ua, K: Ya, uA: [Za[0], Za[2]], uB: [Za[3], Za[5]] });
});
Na.sort(function (Ta, Ua) { return Ta.x0 - Ua.x0; });
var Oa = 0, Pa = { fora: 0, dentro: 0 }, Qa = !!Ea.inverterFaces, Ra = 0;
Na.forEach(function (Ta) {
var Ua = Ia[Ia.length - 1];
if (Ua && Ta.x0 < Ua.x1 - 1e-6) { Ja.push(Ta.id); return; }
Ia.push(Ta);
var Va = S(Ga, { K: Ta.K[0], u0: Ta.x0 }, { K: Ta.K[1], u0: Ta.x1 }, Ta.uA, Ta.uB), Wa = Ta.y1 - Ta.y0;
Oa += Math.abs(T(Va).A) * Wa;
var Xa = G(Ga, Ta.uA[0], Ta.uB[0], -La) * Wa, Ya = G(Ga, Ta.uA[1], Ta.uB[1], La) * Wa;
Pa[Qa ? "dentro" : "fora"] += Xa; Pa[Qa ? "fora" : "dentro"] += Ya;
Ra += Ta.largura * Wa;
});
var Sa = Ga.t > 0 ? Oa / Ga.t : 0;
B(Ea, "_vaosCurva", { areaVaos: i(Sa), exata: Sa, fora: Pa.fora, dentro: Pa.dentro, volume: Oa, abertura: Ra });
return {
pedacos: [], areaVaos: i(Sa), areaLiquida: i(f(Ea.area, 0) - Sa), conflitos: Ja,
aceitos: Ia.map(function (Ta) { return { id: Ta.id, x0: j(Ta.x0), x1: j(Ta.x1), y0: i(Ta.y0), y1: i(Ta.y1), t: Ta.t, largura: Ta.largura }; })
};
}
function _(Ea, Fa) {
var Ga = F(Ea); if (!Ga.ok) return null;
var Ha = Ga.pt(f(Fa, 0), 0), Ia = Ga.tan(f(Fa, 0));
return { x: i(Ha[0]), y: i(Ga.y0), z: i(Ha[1]), rotY: i(Math.atan2(-Ia[1], Ia[0])) };
}
function $(Ea, Fa) { var Ga = F(Ea); return Ga.ok ? i(Math.max(-Ga.L / 2, Math.min(Ga.L / 2, Ga.local(l(Fa))[0]))) : 0; }
function aa(Ea, Fa, Ga) {
var Ha = Ga[0] - Fa[0], Ia = Ga[1] - Fa[1];
Ea.cx = j((Fa[0] + Ga[0]) / 2); Ea.cz = j((Fa[1] + Ga[1]) / 2); Ea.comprimento = j(Math.sqrt(Ha * Ha + Ia * Ia)); Ea.rotY = k(Math.atan2(-Ia, Ha));
return Ea;
}
function ba(Ea, Fa, Ga, Ha, Ia, Ja) {
var Ka = l(Ea), La = l(Fa), Ma = l(Ga);
Ha = f(Ha, 0.15); Ia = f(Ia, 2.8); Ja = f(Ja, 0);
if (!(Ha > 0) || !(Ia > 0) || E(Ka, La, Ma, Ha)) return null;
var Na = c().arco(Ka, La, Ma);
var Oa = aa({ tipo: "parede", ifc: "IFCWALL" }, Ka, La);
Oa.cy = i(Ja + Ia / 2); Oa.altura = i(Ia); Oa.espessura = i(Ha);
Oa.arco = { m: n(Na.meio) };
Oa.area = i(Na.L * Ia); Oa.volume = i(Na.L * Ia * Ha);
return Oa;
}
function ca(Ea) {
if (!Ea || !Ea.arco || !Ea.arco.m || !g(Number(Ea.arco.m.x)) || !g(Number(Ea.arco.m.z))) return { ok: false, motivo: "arco sem o ponto do meio" };
var Fa = C(Ea), Ga = E(Fa[0], Fa[1], Ea.arco.m, Ea.espessura);
return Ga ? { ok: false, motivo: Ga } : { ok: true };
}
function da(Ea, Fa) {
var Ga = D(Ea); if (!Ga.ok || !g(Fa) || !Fa) return false;
var Ha = Ga.s > 0 ? 1 : -1, Ia = Ga.r + Ha * Fa;
if (!(Ia - f(Ea.espessura, 0) / 2 > 0.01)) return false;
var Ja = Ia / Ga.r, Ka = function (La) { return p(Ga.c, q(o(La, Ga.c), Ja)); };
aa(Ea, Ka(Ga.p1), Ka(Ga.p2));
Ea.arco = { m: n(Ka(Ga.meio)) };
return true;
}
function ea(Ea, Fa, Ga) { if (Ea && Ea.arco && Ea.arco.m) { Ea.arco.m.x = j(f(Ea.arco.m.x, 0) + Fa); Ea.arco.m.z = j(f(Ea.arco.m.z, 0) + Ga); } return Ea; }
function fa(Ea) {
var Fa = D(Ea); if (!Fa.ok) return null;
var Ga = b("BimArq", "./bimarq.js"), Ha = Ea.linhaLoc && Ga && Ga.wLinhaLoc ? Ga.wLinhaLoc(Ea, Ga.linhaLocDe(Ea.linhaLoc)) : 0;
return (Fa.r - (Fa.s > 0 ? 1 : -1) * Ha) * Math.abs(Fa.s);
}
function ga(Ea) { var Fa = D(Ea); return Fa.ok ? { comprimento: Fa.L, area: Fa.L * f(Ea.altura, 0), volume: Fa.L * f(Ea.altura, 0) * f(Ea.espessura, 0) } : null; }
var ha = 0.001;
function ia(Ea, Fa) { return j(Ea[0]) + "," + j(Ea[1]) + "," + j(Fa); }
function ja(Ea) {
var Fa = c(), Ga = [], Ha = {};
h(Ea).forEach(function (Ia) {
var Ja = W(Ia, []), Ka = F(Ia);
Ja.pecas.forEach(function (La) {
La.segs.forEach(function (Ma) {
if (Ma.tipo !== "arco") return;
var Na = Fa.arco(Ma.a, Ma.b, Ma.m); if (!Na.ok) return;
var Oa = ia(Na.c, Na.r); Ma._i = Na; Ma._k = Oa;
(Ha[Oa] = Ha[Oa] || { c: Na.c, r: Na.r, angs: [] }).angs.push(x(o(l(Ma.a), Na.c)), x(o(l(Ma.b), Na.c)));
});
});
Ga.push({ c: Ia, W: Ka, pecas: Ja.pecas });
});
return Ga.map(function (Ia) {
return { c: Ia.c, pecas: Ia.pecas.map(function (Ja) {
var Ka = [], La = [];
Ja.segs.forEach(function (Ma) {
var Na = l(Ma.a), Oa = l(Ma.b);
if (Ma.tipo !== "arco" || !Ma._i) { Ka.push({ a: Na, b: Oa, lado: Ma.lado, arco: null }); return; }
var Pa = Ma._i, Qa = Ha[Ma._k], Ra = Math.max(16, Math.ceil(d / (2 * Math.acos(Math.max(-1, 1 - ha / Pa.r))))), Sa = d / Ra;
var Ta = [], Ua = [0, Math.abs(Pa.s)], Va = 0.005 / Pa.r;
function Wa($a) { var ab = Pa.s > 0 ? c().mod2pi($a - Pa.a0) : c().mod2pi(Pa.a0 - $a); return ab > 1e-9 && ab < Math.abs(Pa.s) - 1e-9 ? ab : null; }
Qa.angs.forEach(function ($a) { var ab = Wa($a); if (ab != null) { Ta.push(ab); Ua.push(ab); } });
for (var Xa = 0; Xa < Ra; Xa++) { var Ya = Wa(Xa * Sa); if (Ya != null && !Ua.some(function ($a) { return Math.abs($a - Ya) < Va; })) Ta.push(Ya); }
Ta.sort(function ($a, ab) { return $a - ab; });
Ta = Ta.filter(function ($a, ab) { return ab === 0 || $a - Ta[ab - 1] > 1e-9; });
var Za = { c: Qa.c, r: Qa.r, k: Ma._k }, _a = Na;
Ta.forEach(function ($a) { var ab = y(Pa.c, Pa.r, Pa.a0 + (Pa.s > 0 ? $a : -$a)); Ka.push({ a: _a, b: ab, lado: Ma.lado, arco: Za }); _a = ab; });
Ka.push({ a: _a, b: Oa, lado: Ma.lado, arco: Za });
});
Ka.forEach(function (Ma) { La.push(Ma.a); });
return { pts: La, arestas: Ka };
}) };
});
}
function ka(Ea, Fa, Ga) {
var Ha = c(), Ia = Ea.pts, Ja = Ia.length;
function Ka(Bb) { return Fa === "face" ? 0 : f(Bb && Bb.off && Bb.off[Fa], 0); }
var La = [];
for (var Ma = 0; Ma < Ja; Ma++) {
var Na = Ga[Ma], Oa = Ia[Ma], Pa = Ia[(Ma + 1) % Ja], Qa = Na && Na.arco ? Na.arco.k : null;
La.push({ a: Oa, b: Pa, k: Qa, arco: Na && Na.arco ? Na.arco : null, off: Ka(Na), tag: Na });
}
var Ra = 0;
for (var Sa = 0; Sa < Ja; Sa++) { var Ta = La[(Sa - 1 + Ja) % Ja], Ua = La[Sa]; if (!(Ua.k && Ta.k === Ua.k && Math.abs(Ta.off - Ua.off) < 1e-12)) { Ra = Sa; break; } }
var Va = [];
for (var Wa = 0; Wa < Ja; Wa++) {
var Xa = La[(Ra + Wa) % Ja], Ya = Va[Va.length - 1];
if (Ya && Xa.k && Ya.k === Xa.k && Math.abs(Ya.off - Xa.off) < 1e-12) { Ya.b = Xa.b; Ya.angulo += Za(Xa); continue; }
if (Ya && !Xa.k && !Ya.k && Math.abs(Ya.off - Xa.off) < 1e-12 && Math.abs(s(o(Ya.b, Ya.a), o(Xa.b, Xa.a))) / (t(o(Ya.b, Ya.a)) * t(o(Xa.b, Xa.a)) + 1e-30) < 1e-9 && r(o(Ya.b, Ya.a), o(Xa.b, Xa.a)) > 0) { Ya.b = Xa.b; continue; }
Va.push({ a: Xa.a, b: Xa.b, k: Xa.k, arco: Xa.arco, off: Xa.off, angulo: Xa.k ? Za(Xa) : 0 });
}
function Za(Bb) { var Cb = Bb.arco.c; return z(x(o(Bb.b, Cb)) - x(o(Bb.a, Cb))); }
var _a = Va.map(function (Bb) {
if (Bb.k) {
var Cb = Bb.angulo > 0, Db = Bb.arco.r + (Cb ? Bb.off : -Bb.off);
return { c: Bb.arco.c, r: Db, ccw: Cb };
}
var Eb = o(Bb.b, Bb.a), Fb = t(Eb), Gb = [Eb[1] / Fb, -Eb[0] / Fb];
return { reta: true, p: p(Bb.a, q(Gb, Bb.off)), d: Eb };
});
var $a = Va.length, ab = [];
for (var bb = 0; bb < $a; bb++) {
var cb = _a[(bb - 1 + $a) % $a], db = _a[bb], eb = Va[bb].a;
if (Va[(bb - 1 + $a) % $a].off === 0 && Va[bb].off === 0) { ab.push([eb]); continue; }
var fb = I(H(cb, db), eb);
if (fb && u(fb, eb) < 10 * (Math.abs(Va[bb].off) + Math.abs(Va[(bb - 1 + $a) % $a].off)) + 1e-6) ab.push([fb]);
else {
var gb = ib(cb, eb), hb = ib(db, eb); ab.push([gb, hb]);
}
}
function ib(Bb, Cb) { if (Bb.reta) { var Db = v(Bb.d), Eb = o(Cb, Bb.p); return p(Bb.p, q(Db, r(Eb, Db))); } return p(Bb.c, q(v(o(Cb, Bb.c)), Bb.r)); }
var jb = [];
if ($a === 1 && !_a[0].reta) {
var kb = _a[0], lb = ab[0][0], mb = x(o(lb, kb.c)), nb = kb.ccw ? 1 : -1, ob = y(kb.c, kb.r, mb + nb * Math.PI);
jb.push({ tipo: "arco", a: m(lb), b: m(ob), m: m(y(kb.c, kb.r, mb + nb * Math.PI / 2)) }, { tipo: "arco", a: m(ob), b: m(lb), m: m(y(kb.c, kb.r, mb + nb * 1.5 * Math.PI)) });
$a = 0;
}
for (var pb = 0; pb < $a; pb++) {
var qb = ab[pb], rb = ab[(pb + 1) % $a], sb = qb[qb.length - 1], tb = rb[0], ub = _a[pb];
if (ub.reta) { if (u(sb, tb) > 1e-12) jb.push({ tipo: "reta", a: m(sb), b: m(tb) }); }
else {
var vb = x(o(sb, ub.c)), wb = x(o(tb, ub.c)), xb = ub.ccw ? Ha.mod2pi(wb - vb) : -Ha.mod2pi(vb - wb);
if (Math.abs(xb) > 1e-12) jb.push({ tipo: "arco", a: m(sb), b: m(tb), m: m(y(ub.c, ub.r, vb + xb / 2)) });
}
if (rb.length > 1 && u(rb[0], rb[1]) > 1e-12) jb.push({ tipo: "reta", a: m(rb[0]), b: m(rb[1]) });
}
var yb = Ha.areaContorno(jb), zb = Ha.perimetro(jb), Ab = Ha.tesselar(jb, e, true);
return { pts: Ab, area: yb, perimetro: zb, segs: jb };
}
function la(Ea) {
var Fa = [];
function Ga(Ja, Ka) { return Ja && Ka.arco && Ja.arco && Ja.arco.k === Ka.arco.k && Ja.fonte && Ka.fonte && Ja.fonte.id === Ka.fonte.id && Ja.fonte.face === Ka.fonte.face && Math.abs(Ja.x1 - Ka.x0) < 1e-9 && Math.abs(Ja.z1 - Ka.z0) < 1e-9; }
Ea.forEach(function (Ja) {
if (Ja.arco) { Ja._ang = z(x([Ja.x1 - Ja.arco.c[0], Ja.z1 - Ja.arco.c[1]]) - x([Ja.x0 - Ja.arco.c[0], Ja.z0 - Ja.arco.c[1]])); Ja.comprimento = j(Math.abs(Ja._ang) * Ja.arco.r); }
var Ka = Fa[Fa.length - 1];
if (Ga(Ka, Ja)) { Ka.x1 = Ja.x1; Ka.z1 = Ja.z1; Ka._ang += Ja._ang; Ka.comprimento = j(Math.abs(Ka._ang) * Ka.arco.r); return; }
Fa.push(Ja);
});
if (Fa.length > 1 && Ga(Fa[Fa.length - 1], Fa[0])) {
var Ha = Fa.pop(), Ia = Fa[0];
Ia.x0 = Ha.x0; Ia.z0 = Ha.z0; Ia._ang += Ha._ang; Ia.comprimento = j(Math.abs(Ia._ang) * Ia.arco.r);
}
Fa.forEach(function (Ja) { if (Ja.arco) { Ja.arco = { cx: j(Ja.arco.c[0]), cz: j(Ja.arco.c[1]), r: j(Ja.arco.r) }; delete Ja._ang; } });
return Fa;
}
function ma(Ea) { return h(Ea).some(function (Fa) { return Fa && Fa.m && g(Number(Fa.m.x)) && g(Number(Fa.m.z)); }); }
function na(Ea) {
var Fa = h(Ea), Ga = Fa.length, Ha = [];
for (var Ia = 0; Ia < Ga; Ia++) {
var Ja = Fa[Ia], Ka = Fa[(Ia + 1) % Ga];
if (Ja.m && g(Number(Ja.m.x)) && g(Number(Ja.m.z))) Ha.push(Q(l(Ja), l(Ka), l(Ja.m)));
else Ha.push(R(l(Ja), l(Ka)));
}
return Ha;
}
function oa(Ea, Fa) { return c().tesselar(na(Ea), Fa || e, true); }
function pa(Ea, Fa) {
var Ga = [];
h(Ea).forEach(function (Na) {
var Oa = l(Na); if (!g(Oa[0]) || !g(Oa[1])) { Ga.push(null); return; }
var Pa = Ga[Ga.length - 1];
if (Pa && Math.abs(Pa.x - Oa[0]) < 0.005 && Math.abs(Pa.z - Oa[1]) < 0.005) return;
var Qa = { x: j(Oa[0]), z: j(Oa[1]) };
if (Na && Na.m && g(Number(Na.m.x)) && g(Number(Na.m.z))) Qa.m = { x: j(Number(Na.m.x)), z: j(Number(Na.m.z)) };
Ga.push(Qa);
});
if (Ga.some(function (Na) { return !Na; })) return { ok: false, motivo: "Há ponto inválido no contorno." };
if (Ga.length > 2 && Math.abs(Ga[0].x - Ga[Ga.length - 1].x) < 0.005 && Math.abs(Ga[0].z - Ga[Ga.length - 1].z) < 0.005) { var Ha = Ga.pop(); if (Ha.m) Ga[Ga.length - 1].m = Ga[Ga.length - 1].m || null; }
if (Ga.length < 2) return { ok: false, motivo: "O contorno precisa de pelo menos 2 pontos com um arco." };
var Ia = c();
for (var Ja = 0; Ja < Ga.length; Ja++) if (Ga[Ja].m) { var Ka = Ia.arco(Ga[Ja], Ga[(Ja + 1) % Ga.length], Ga[Ja].m); if (!Ka.ok) return { ok: false, motivo: "Aresta " + (Ja + 1) + ": " + Ka.motivo }; }
var La = oa(Ga), Ma = Fa.validarPoligono(La.map(function (Na) { return { x: Na[0], z: Na[1] }; }));
if (!Ma.ok) return Ma;
Ga.forEach(function (Na) { if (!Na.m) delete Na.m; });
return { ok: true, contorno: Ga, pts: La, chaves: ra(Ga) };
}
function qa(Ea, Fa) {
function Ga(Ja) { var Ka = l(Ja); return Math.round(Ka[0] * 1e5) + "," + Math.round(Ka[1] * 1e5); }
var Ha = Ga(Ea), Ia = Ga(Fa); return Ha < Ia ? Ha + "|" + Ia : Ia + "|" + Ha;
}
function ra(Ea) {
var Fa = c(), Ga = {}, Ha = h(Ea), Ia = Ha.length;
for (var Ja = 0; Ja < Ia; Ja++) {
var Ka = Ha[Ja]; if (!(Ka && Ka.m)) continue;
var La = Q(l(Ka), l(Ha[(Ja + 1) % Ia]), l(Ka.m)); if (La.tipo !== "arco") continue;
var Ma = Fa.arco(La.a, La.b, La.m), Na = Fa.tesselar([La], e, false);
for (var Oa = 0; Oa + 1 < Na.length; Oa++) Ga[qa(Na[Oa], Na[Oa + 1])] = { c: Ma.c, r: Ma.r };
}
return Ga;
}
function sa(Ea, Fa, Ga) {
var Ha = 0, Ia = 0, Ja = Ea.length, Ka = 0, La;
for (La = 0; La < Ja; La++) { var Ma = l(Ea[La]), Na = l(Ea[(La + 1) % Ja]); Ka += Ma[0] * Na[1] - Na[0] * Ma[1]; }
var Oa = Ga === false ? Ka < 0 : Ka > 0;
for (La = 0; La < Ja; La++) {
var Pa = l(Ea[La]), Qa = l(Ea[(La + 1) % Ja]), Ra = Fa[qa(Pa, Qa)];
if (!Ra) continue;
var Sa = u(Pa, Qa), Ta = 2 * Math.asin(Math.min(1, Sa / (2 * Ra.r))), Ua = Ra.r * Ra.r / 2 * (Ta - Math.sin(Ta));
Ha += (s(o(Qa, Pa), o(Ra.c, Pa)) > 0) === Oa ? Ua : -Ua;
Ia += Ra.r * Ta - Sa;
}
return { regiao: Ha, perimetro: Ia };
}
function ta(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = pa(Fa, Ea); if (!Ha.ok) return null;
var Ia = f(Ga.espessura, 0.12), Ja = f(Ga.topo, 0);
if (!(Ia >= 0.03 && Ia <= 1)) return null;
var Ka = { tipo: "laje", ifc: "IFCSLAB", b2: 1, contorno: Ha.contorno, furos: [], altura: i(Ia), cy: i(Ja - Ia / 2), rotY: 0 };
if (Ga.tipoLaje) Ka.tipoLaje = { id: String(Ga.tipoLaje.id || ""), rotulo: String(Ga.tipoLaje.rotulo || "") };
if (Ga.nivelId != null) Ka.nivelId = String(Ga.nivelId);
var La = Ha.pts.map(function (Ma) { return { x: Ma[0], z: Ma[1] }; });
h(Ga.furos).forEach(function (Ma) { var Na = Ea.validarFuro(La, Ma, Ka.furos); if (Na.ok) Ka.furos.push({ pts: Na.pts.map(function (Oa) { return { x: j(Oa[0]), z: j(Oa[1]) }; }) }); });
ua(Ea, Ka);
if (Ga.restricoes) Ea.restringir(Ka, Ga.restricoes, Ga.niveis);
return Ka;
}
function ua(Ea, Fa) {
var Ga = na(Fa.contorno), Ha = c(), Ia = oa(Fa.contorno), Ja = Ia.map(function (Va) { return { x: Va[0], z: Va[1] }; });
var Ka = [], La = [];
h(Fa.furos).forEach(function (Va, Wa) { var Xa = Ea.validarFuro(Ja, Va && Va.pts, Ka); if (Xa.ok) { var Ya = { pts: Xa.pts.map(function (Za) { return { x: j(Za[0]), z: j(Za[1]) }; }) }; if (Va.de != null) Ya.de = Va.de; Ka.push(Ya); } else La.push("furo " + (Wa + 1) + " ignorado: " + Xa.motivo); });
Fa.furos = Ka;
var Ma = Math.abs(Ha.areaContorno(Ga)), Na = 0, Oa = Ha.perimetro(Ga);
Ka.forEach(function (Va) { Na += Math.abs(Ea.areaSinal(Va.pts.map(l))); Oa += Ea.perimetro(Va.pts.map(l)); });
var Pa = Ia.map(function (Va) { return Va[0]; }), Qa = Ia.map(function (Va) { return Va[1]; });
var Ra = Math.min.apply(null, Pa), Sa = Math.max.apply(null, Pa), Ta = Math.min.apply(null, Qa), Ua = Math.max.apply(null, Qa);
Fa.cx = j((Ra + Sa) / 2); Fa.cz = j((Ta + Ua) / 2); Fa.comprimento = j(Math.max(0.01, Sa - Ra)); Fa.espessura = j(Math.max(0.01, Ua - Ta)); Fa.rotY = 0;
Fa.area = i(Ma - Na); Fa.areaFuros = i(Na); Fa.volume = i((Ma - Na) * Fa.altura); Fa.perimetro = i(Oa);
try { Object.defineProperty(Fa, "_exato", { value: { area: Ma - Na, areaFuros: Na, volume: (Ma - Na) * f(Fa.altura, 0), perimetro: Oa }, enumerable: false, configurable: true, writable: true }); } catch (Va) {}
if (La.length) Fa.avisos = La; else delete Fa.avisos;
return Fa;
}
function va(Ea, Fa, Ga, Ha) {
var Ia = Ea.secao(Ha.perfil); if (!Ia.ok || Ia.forma !== "ret") return null;
if (E(l(Fa), l(Ga), l(Ha.arco.m), Ia.larg)) return null;
var Ja = {}; Object.keys(Ha).forEach(function (Ma) { if (Ma !== "arco") Ja[Ma] = Ha[Ma]; });
var Ka = Ea.vigaPerfil(Fa, Ga, Ja); if (!Ka) return null;
var La = c().arco(l(Fa), l(Ga), l(Ha.arco.m));
aa(Ka, l(Fa), l(Ga));
Ka.arco = { m: n(La.meio) };
return Ea.recalcPeca(Ka);
}
function wa(Ea, Fa) { return Fa && Fa.ok && Fa.forma === "ret" ? null : "Viga curva só de seção retangular (perfil " + ((Ea && Ea.forma) || "?") + " em curva não é calculado)."; }
function xa(Ea, Fa, Ga) {
var Ha = D(Ea), Ia = Ea.topoViga != null ? f(Ea.topoViga, 2.8) : f(Ea.cy, 0) + f(Ea.altura, 0) / 2;
Ea.altura = j(Fa.alt); Ea.espessura = j(Fa.larg); Ea.cy = i(Ia - Fa.alt / 2);
if (!Ha.ok || Fa.forma !== "ret") { Ea.avisos = [Ha.ok ? wa(Ea.perfil, Fa) : Ha.motivo]; return Ea; }
var Ja = Ha.L, Ka = (Ga && Ga.forma ? (2 * Fa.alt + Fa.larg) : Fa.perimetro) * Ja;
Ea.volume = j(Fa.area * Ja); Ea.comprimentoViga = i(Ja); Ea.area = j(Ka); Ea.areaForma = Ea.area;
Ea.massa = Ga && Ga.rho ? i(Fa.area * Ja * Ga.rho) : null;
B(Ea, "_exato", { volume: Fa.area * Ja, comprimentoViga: Ja, area: Ka, perimetroSecao: Fa.perimetro, massa: Ga && Ga.rho ? Fa.area * Ja * Ga.rho : null });
delete Ea.avisos; delete Ea.recuoIni; delete Ea.recuoFim;
return Ea;
}
function ya(Ea) {
var Fa = D(Ea); if (!Fa.ok) return null;
var Ga = f(Ea.espessura, 0), Ha = Fa.s > 0 ? 1 : -1, Ia = Fa.r - Ga / 2, Ja = Fa.r + Ga / 2, Ka = Fa.a0, La = Fa.a0 + Fa.s;
var Ma = [Q(y(Fa.c, Ja, Ka), y(Fa.c, Ja, La), y(Fa.c, Ja, Ka + Fa.s / 2)), R(y(Fa.c, Ja, La), y(Fa.c, Ia, La)),
Q(y(Fa.c, Ia, La), y(Fa.c, Ia, Ka), y(Fa.c, Ia, Ka + Fa.s / 2)), R(y(Fa.c, Ia, Ka), y(Fa.c, Ja, Ka))];
void Ha;
var Na = Ea.topoViga != null ? f(Ea.topoViga, 0) : f(Ea.cy, 0) + f(Ea.altura, 0) / 2;
return { segs: Ma, pts: U(Ma, e), y0: Na - f(Ea.altura, 0), y1: Na };
}
function za(Ea, Fa, Ga) {
Ga = Ga || {};
var Ha = f(Ga.altura, 1.10), Ia = f(Ga.espac, 1.20), Ja = f(Ga.secMontante, 0.04), Ka = f(Ga.secCorrimao, 0.05), La = c();
if (!(Ha >= 0.5 && Ha <= 2) || !(Ia >= 0.2 && Ia <= 3)) return null;
var Ma = [];
h(Fa).forEach(function (fb) {
if (!fb || !g(Number(fb.x)) || !g(Number(fb.y)) || !g(Number(fb.z))) return;
var gb = { x: j(Number(fb.x)), y: j(Number(fb.y)), z: j(Number(fb.z)) }, hb = Ma[Ma.length - 1];
if (fb.m && g(Number(fb.m.x)) && g(Number(fb.m.z))) gb.m = { x: j(Number(fb.m.x)), z: j(Number(fb.m.z)) };
if (hb && Math.abs(hb.x - gb.x) < 0.02 && Math.abs(hb.z - gb.z) < 0.02 && Math.abs(hb.y - gb.y) < 0.02) return;
Ma.push(gb);
});
if (Ma.length < 2) return null;
delete Ma[Ma.length - 1].m;
var Na = [];
for (var Oa = 0; Oa + 1 < Ma.length; Oa++) {
var Pa = [Ma[Oa].x, Ma[Oa].z], Qa = [Ma[Oa + 1].x, Ma[Oa + 1].z];
Na.push(Ma[Oa].m ? Q(Pa, Qa, l(Ma[Oa].m)) : R(Pa, Qa));
}
function Ra(fb) { if (!(Math.abs(fb) > 1e-12)) return Na; var gb = La.deslocar(Na, -fb, false); return gb.ok ? gb.segmentos : null; }
var Sa = f(Ga.deslocCaminho, 0), Ta = Ra(Sa);
if (!Ta) return null;
function Ua(fb, gb, hb, ib) {
var jb = Ma[gb].y + (Ma[gb + 1].y - Ma[gb].y) * hb + (ib || 0);
if (fb.tipo === "arco") { var kb = La.arco(fb.a, fb.b, fb.m); if (kb.ok) { var lb = y(kb.c, kb.r, kb.a0 + kb.s * hb); return { x: j(lb[0]), y: j(jb), z: j(lb[1]) }; } }
var mb = l(fb.a), nb = l(fb.b);
return { x: j(mb[0] + (nb[0] - mb[0]) * hb), y: j(jb), z: j(mb[1] + (nb[1] - mb[1]) * hb) };
}
function Va(fb, gb) { var hb = La.comprimento(fb), ib = Ma[gb + 1].y - Ma[gb].y; return Math.sqrt(hb * hb + ib * ib); }
function Wa(fb, gb) {
var hb = [];
fb.forEach(function (ib, jb) {
var kb = 1; if (ib.tipo === "arco") { var lb = La.arco(ib.a, ib.b, ib.m); if (lb.ok) kb = La.nCordas(lb.r, lb.s, e, 2); }
for (var mb = 0; mb < kb; mb++) hb.push({ a: Ua(ib, jb, mb / kb, gb), b: Ua(ib, jb, (mb + 1) / kb, gb) });
});
return hb;
}
var Xa = [], Ya = 0, Za = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
function _a(fb, gb) { if (fb.x < Za.x0) Za.x0 = fb.x; if (fb.x > Za.x1) Za.x1 = fb.x; if (fb.z < Za.z0) Za.z0 = fb.z; if (fb.z > Za.z1) Za.z1 = fb.z; if (gb < Za.y0) Za.y0 = gb; if (gb > Za.y1) Za.y1 = gb; }
Ta.forEach(function (fb, gb) {
var hb = Va(fb, gb), ib = Math.max(1, Math.ceil(hb / Ia - 1e-9));
Ya += hb;
for (var jb = (gb === 0 ? 0 : 1); jb <= ib; jb++) Xa.push(Ua(fb, gb, jb / ib));
});
var $a = Wa(Ta, Ha);
$a.forEach(function (fb) { _a(fb.a, fb.a.y - Ha); _a(fb.a, fb.a.y); _a(fb.b, fb.b.y - Ha); _a(fb.b, fb.b.y); });
var ab = { altura: Ha, espac: Ia, secMontante: Ja, secCorrimao: Ka };
if (Math.abs(Sa) > 1e-12) ab.deslocCaminho = j(Sa);
var bb = {
tipo: "guarda", ifc: "IFCRAILING", b2: 1,
cx: j((Za.x0 + Za.x1) / 2), cz: j((Za.z0 + Za.z1) / 2), cy: j((Za.y0 + Za.y1) / 2),
comprimento: j(Math.max(Ja, Za.x1 - Za.x0)), espessura: j(Math.max(Ja, Za.z1 - Za.z0)), altura: j(Math.max(0.01, Za.y1 - Za.y0)), rotY: 0,
guarda: { par: ab, pts: Ma, montantes: Xa, corrimao: $a, arco: true },
area: i(Ya * Ha), volume: 0,
medidas: { comprimento: i(Ya), un: 1, area: i(Ya * Ha), montantes: Xa.length, comprimentoMontantes: i(Xa.length * Ha) }
};
var cb = { area: Ya * Ha, medidas: { comprimento: Ya, area: Ya * Ha, comprimentoMontantes: Xa.length * Ha } };
var db = [], eb = 0;
["c1Altura", "c1Desloc", "c2Altura", "c2Desloc"].forEach(function (fb) { var gb = Number(Ga[fb]); if (Ga[fb] != null && Ga[fb] !== "" && isFinite(gb) && Math.abs(gb) <= 3) ab[fb] = j(gb); });
[1, 2].forEach(function (fb) {
var gb = f(ab["c" + fb + "Altura"], 0); if (!(gb >= 0.3 && gb <= 2)) return;
var hb = La.deslocar(Ta, -f(ab["c" + fb + "Desloc"], 0), false); if (!hb.ok) return;
hb.segmentos.forEach(function (ib, jb) { eb += Va(ib, jb); });
Wa(hb.segmentos, gb).forEach(function (ib) { db.push({ n: fb, a: ib.a, b: ib.b }); });
});
if (db.length) { bb.guarda.corrimaos = db; bb.medidas.comprimentoCorrimao = i(eb); cb.medidas.comprimentoCorrimao = eb; }
B(bb, "_exato", cb);
return bb;
}
function Aa(Ea) {
var Fa = F(Ea), Ga = []; if (!Fa.ok || !Fa.arco) return Ga;
var Ha = Fa.t / 2, Ia = !!Ea.inverterFaces;
[["eixo", 0], [Ia ? "dentro" : "fora", -Ha], [Ia ? "fora" : "dentro", Ha]].forEach(function (Ja) {
Ga.push({ tipo: "arco", a: m(Fa.pt(-Fa.L / 2, Ja[1])), b: m(Fa.pt(Fa.L / 2, Ja[1])), m: m(Fa.pt(0, Ja[1])), fonte: { tipo: "parede", id: Ea.id, face: Ja[0] } });
});
return Ga;
}
function Ba(Ea, Fa) {
var Ga = F(Ea); if (!Ga.ok || !Ga.arco) return null;
var Ha = Fa === "face+" ? Ga.t / 2 : (Fa === "face-" ? -Ga.t / 2 : (Fa === "eixo" || Fa === "contorno" ? 0 : null));
if (Ha == null) return null;
var Ia = Ga.rho(Ha), Ja = Ga.tm - Ga.s / 2, Ka = Ga.tm + Ga.s / 2, La = Ga.s > 0 ? Ja : Ka, Ma = Ga.s > 0 ? Ka : Ja;
return { ok: true, p: Ga.pt(0, Ha), d: null, c: Ga.C, r: Ia, a0: La, a1: Ma };
}
function Ca(Ea, Fa, Ga, Ha) {
var Ia = W(Ea, Ga || []), Ja = [];
Ia.pecas.forEach(function (Ka, La) {
if (g(Ha)) { if (!(Ka.y0 <= Ha + 1e-9 && Math.max.apply(null, Ka.ytopo) > Ha)) return; }
else if (La > 0 && Ia.pecas[La - 1].segs === Ka.segs) return;
var Ma = [], Na = [];
Ka.segs.forEach(function (Pa) {
var Qa = Fa(l(Pa.a)), Ra = Fa(l(Pa.b));
if (!Ma.length) Ma.push(Qa);
if (Pa.tipo === "arco") {
var Sa = Fa(l(Pa.m)), Ta = c().arco(Qa, Ra, Sa);
if (Ta.ok) {
var Ua = c().nCordas(Ta.r, Ta.s, e, 2);
Na[Ma.length - 1] = { r: Ta.r, grande: Math.abs(Ta.s) > Math.PI, horario: Ta.s > 0, n: Ua };
for (var Va = 1; Va < Ua; Va++) Ma.push(y(Ta.c, Ta.r, Ta.a0 + Ta.s * Va / Ua));
Ma.push(Ra); return;
}
}
Ma.push(Ra);
});
if (Ma.length > 1 && u(Ma[0], Ma[Ma.length - 1]) < 1e-9) Ma.pop();
for (var Oa = 0; Oa < Ma.length; Oa++) if (!Na[Oa]) Na[Oa] = null;
Ja.push({ pts: Ma, fechado: true, arcos: Na, id: Ea.id });
});
return Ja;
}
var Da = {
TOL_CORDA: e,
eixoArco: D, motivoArco: E, modelo: F, parede: ba, validar: ca, ehCurva: P, temCorteCurvo: O,
deslocarPorLinha: da, transladar: ea, brutos: ga, comprimentoLocalizacao: fa,
juntas: Y, topo: X, pecas: W, momentos: T,
vaosNaParede: Z, posicaoHospedada: _, tNaParede: $,
contornosAmbiente: ja, medirCiclo: ka, juntarLadosArco: la,
temArco: ma, segsContorno: na, pontosContorno: oa, lajeContorno: ta, recalcLaje: ua,
contornoValido: pa, chaveCorda: qa, chavesContorno: ra, corrigirArcos: sa, guarda: za,
vigaCurva: va, recalcViga: xa, vigaPlanta: ya, motivoViga: wa,
linhasParede: Aa, refArco: Ba, cortePlanta: Ca, uCorte: J
};
a.BimCurva = Da;
if (typeof module !== "undefined" && module.exports) module.exports = Da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
