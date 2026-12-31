/*RA:c1394d4468335ba95229a99cb74848e9:84c6d02beca34030b1e4e47654c36ff9*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("BimInstArr", "./biminstarr.js"); }
function e(N) { return Array.isArray(N) ? N : []; }
function f(N, O) { if (N === null || N === undefined || N === "") return O; var P = Number(N); return isFinite(P) ? P : O; }
function g(N) { return Math.round(N * 10000) / 10000; }
function h(N) { return { x: N.x, y: N.y, z: N.z }; }
function i(N, O) { var P = N.x - O.x, Q = N.y - O.y, R = N.z - O.z; return Math.sqrt(P * P + Q * Q + R * R); }
function j(N, O) { var P = N.x - O.x, Q = N.z - O.z; return Math.sqrt(P * P + Q * Q); }
function k(N) { return N === "p1" ? "p2" : "p1"; }
function l(N) { return (Math.round(N * 1000) / 10).toFixed(1).replace(".", ",") + " cm"; }
function m(N) { return (Math.round(N * 1e4) / 100).toFixed(2).replace(".", ",") + " %"; }
function n(N, O, P) { return N + " " + (N === 1 ? O : P); }
var o = 0.03;
var p = 0.02;
var q = 0.15;
var r = 1.3;
var s = 0.02;
var t = 0.03;
var u = 0.01;
var v = 0.02;
var w = /^(hid-caixa-|hid-pisc|ra-piscina|ra-casa-maquinas|hid-reservatorio)/;
var x = /^(ralo_|caixa_sifonada|caixa_inspecao|espera_maquina|caixa_octogonal|reservatorio_ar|registro_recalque)/;
function y(N) { var O = f(N.rotY, 0); return { a: { x: Math.cos(O), z: -Math.sin(O) }, n: { x: Math.sin(O), z: Math.cos(O) }, meia: f(N.espessura, 0) / 2, L2: f(N.comprimento, 0) / 2,
y0: f(N.cy, 0) - f(N.altura, 0) / 2, y1: f(N.cy, 0) + f(N.altura, 0) / 2, cx: f(N.cx, 0), cz: f(N.cz, 0) }; }
function z(N, O) { var P = O.x - N.cx, Q = O.z - N.cz; return { u: P * N.a.x + Q * N.a.z, w: P * N.n.x + Q * N.n.z }; }
function A(N, O, P) { var Q = z(N, O); return Math.abs(Q.w) <= N.meia + P && Math.abs(Q.u) <= N.L2 + P; }
function B(N, O, P) { return A(N, O, P) && O.y >= N.y0 - P && O.y <= N.y1 + P; }
function C(N, O) {
var P = O && (O.caixaObstaculo || O.caixa); if (!P || !isFinite(P.x0) || !isFinite(P.z0)) return null;
var Q = f(N.rotY, 0), R = Math.cos(Q), S = Math.sin(Q);
function T(U, V) { return { x: f(N.x, 0) + U * R + V * S, z: f(N.z, 0) - U * S + V * R }; }
return { c: P, P: T, co: R, si: S, y0: f(N.y, 0) + f(P.y0, 0), y1: f(N.y, 0) + f(P.y1, 0) };
}
function D(N, O) {
var P = f(N.x, 0) - O.f.x, Q = f(N.z, 0) - O.f.z, R = P * O.k.co - Q * O.k.si, S = P * O.k.si + Q * O.k.co;
return R >= O.k.c.x0 && R <= O.k.c.x1 && S >= O.k.c.z0 && S <= O.k.c.z1 && f(N.y, 0) >= O.k.y0 - 0.1 && f(N.y, 0) <= O.k.y1 + 0.5;
}
function E(N, O, P) {
var Q = c(), R = e(P).filter(function (ea) { return ea && ea.tipo === "parede" && f(ea.comprimento, 0) > 0; }).map(y), S = (N && N.instalacoes) || {};
var T = { familias: [], trechos: [], pecas: [], vazio: true }; if (!Q || !R.length) return T;
var U = {}, V = [];
e(N.familias).forEach(function (ea) {
if (!ea || ea.host || ea.id == null || ea.fixo || w.test(String(ea.famId || ""))) return;
var fa = null; try { fa = O(ea.famId, ea.tipoId, ea.inst || {}); } catch (ja) { fa = null; }
if (!fa || fa.ok === false) return;
var ga = C(ea, fa), ha = e(fa.conectores).length ? Q.conectoresDe(fa, ea) : [], ia = { f: ea, k: ga, con: ha, flush: false }; V.push(ia);
R.forEach(function (ja) {
if (ga && !(ga.y1 >= ja.y0 - o && ga.y0 <= ja.y1 + o)) return;
if (ga) {
var ka = (ga.c.x0 + ga.c.x1) / 2, la = z(ja, ga.P(ka, ga.c.z0)), ma = la.w >= 0 ? 1 : -1;
if (Math.abs(la.u) <= ja.L2 && Math.abs(Math.abs(la.w) - ja.meia) <= o && ma * (ja.n.x * ga.si + ja.n.z * ga.co) >= 0.9) {
ia.flush = true; ia.piso = ja.y0; ia.solta = ga.y0 - ja.y0 >= q;
}
}
if (ha.length && ha.some(function (na) { return B(ja, na, o); })) U[ea.id] = 1;
if (ha.length && B(ja, { x: f(ea.x, 0), y: f(ea.y, 0) + 0.01, z: f(ea.z, 0) }, o) && ga && ga.c.z1 - ga.c.z0 < 0.6) U[ea.id] = 1;
});
if (ia.flush && (ha.length || ia.solta)) U[ea.id] = 1;
});
function W(ea) { return ea.flush && ea.k && ea.k.y1 - f(ea.f.y, 0) <= r && ea.k.y1 - ea.piso <= r; }
V.forEach(function (ea) { if (W(ea) && !U[ea.f.id] && V.some(function (fa) { return fa !== ea && fa.con.length && D(fa.f, ea); })) U[ea.f.id] = 1; });
for (var X = 0, Y = true; Y && X < 5; X++) {
Y = false;
V.forEach(function (ea) { if (!U[ea.f.id] || !W(ea)) return; V.forEach(function (fa) { if (!U[fa.f.id] && fa.con.length && fa !== ea && D(fa.f, ea)) { U[fa.f.id] = 1; Y = true; } }); });
}
T.familias = Object.keys(U);
var Z = []; V.forEach(function (ea) { if (U[ea.f.id]) ea.con.forEach(function (fa) { Z.push(fa); }); });
var _ = {}, $ = e(S.trechos);
function aa(ea) { return j(ea.p1, ea.p2) <= Q.TOL; }
$.forEach(function (ea) {
if (R.some(function (fa) {
if (!A(fa, ea.p1, p) || !A(fa, ea.p2, p)) return false;
var ga = Math.min(ea.p1.y, ea.p2.y), ha = Math.max(ea.p1.y, ea.p2.y);
return aa(ea) ? Math.min(ha, fa.y1) - Math.max(ga, fa.y0) > 0.05 : ga >= fa.y0 - 0.02 && ha <= fa.y1 + 0.02;
})) _[ea.id] = 1;
});
function ba(ea, fa) {
return Z.some(function (ga) { return ga.sistema === ea.sistema && i(ga, ea[fa]) <= Q.TOL_CONECTOR; }) ||
$.some(function (ga) { return _[ga.id] && ga.id !== ea.id && ga.sistema === ea.sistema && (i(ga.p1, ea[fa]) <= Q.TOL || i(ga.p2, ea[fa]) <= Q.TOL); });
}
for (var ca = 0, da = true; da && ca < 6; ca++) {
da = false;
$.forEach(function (ea) {
if (_[ea.id]) return;
var fa = ba(ea, "p1"), ga = ba(ea, "p2");
if ((fa && ga) || ((fa || ga) && aa(ea) && Z.some(function (ha) { return ha.sistema === ea.sistema && (i(ha, ea.p1) <= Q.TOL_CONECTOR || i(ha, ea.p2) <= Q.TOL_CONECTOR); }))) { _[ea.id] = 1; da = true; }
});
}
T.trechos = Object.keys(_);
e(S.pecas).forEach(function (ea) {
if (x.test(String(ea.peca || ""))) return;
var fa = R.some(function (ha) { return B(ha, ea, o); }), ga = /^terminal/.test(String(ea.peca)) && $.some(function (ha) { return _[ha.id] && aa(ha) && j(ha.p1, ea) <= Q.TOL && Math.min(Math.abs(ha.p1.y - ea.y), Math.abs(ha.p2.y - ea.y)) <= 0.1; });
if (fa || ga) T.pecas.push(String(ea.id));
});
T.vazio = !(T.familias.length || T.trechos.length || T.pecas.length);
return T;
}
function F(N, O, P, Q, R, S) {
S = S || {};
var T = N.I, U = N.TS, V = N.PS, W = N.R0, X = N.TOL, Y = {}, Z = {}, _ = {};
O.trechos.forEach(function (Sa) { Y[Sa] = 1; }); O.familias.forEach(function (Sa) { Z[Sa] = 1; }); O.pecas.forEach(function (Sa) { _[Sa] = 1; });
var $ = [], aa = {}, ba = {};
U.forEach(function (Sa) { ba[Sa.id] = Sa; });
function ca(Sa, Ta) { return Sa.id + "|" + Ta; }
function da(Sa, Ta) { return Sa.continua === "ambos" || Sa.continua === Ta; }
U.forEach(function (Sa) {
["p1", "p2"].forEach(function (Ta) {
var Ua = null, Va;
for (Va = 0; Va < $.length && !Ua; Va++) {
if (i($[Va].P, Sa[Ta]) > X) continue;
if ($[Va].sis[Sa.sistema] || (Sa.sistema === "ventilacao" && $[Va].sis.esgoto && da(Sa, Ta)) || (Sa.sistema === "esgoto" && $[Va].ventCont)) Ua = $[Va];
}
if (!Ua) { Ua = { i: $.length, P: h(Sa[Ta]), sis: {}, pontas: [], d: null, meio: null, fixo: null }; $.push(Ua); }
Ua.sis[Sa.sistema] = 1; if (Sa.sistema === "ventilacao" && da(Sa, Ta)) Ua.ventCont = true;
Ua.pontas.push({ t: Sa, k: Ta }); aa[ca(Sa, Ta)] = Ua;
});
});
function ea(Sa, Ta) { return aa[ca(Sa, Ta)]; }
function fa(Sa) { var Ta = j(Sa.p1, Sa.p2); return Ta > X ? { x: (Sa.p2.x - Sa.p1.x) / Ta, z: (Sa.p2.z - Sa.p1.z) / Ta } : null; }
function ga(Sa) { return !!(T.SISTEMAS[Sa.sistema] && T.SISTEMAS[Sa.sistema].gravidade); }
function ha(Sa, Ta) { return Sa.x * Ta.z - Sa.z * Ta.x; }
var ia = { x: 0, z: 0 };
$.forEach(function (Sa) {
Sa.pontas.forEach(function (Ta) {
var Ua = W.ligacoes.filter(function (Wa) { return Wa.trecho === Ta.t.id && i(Wa, Ta.t[Ta.k]) <= X + T.TOL_CONECTOR; })[0];
if (Ua) {
if (Ua.tipo === "peca") Sa.fixo = { tipo: "peca", id: Ua.alvo, vai: !!_[Ua.alvo], livre: true };
else { var Va = Ua.famInst != null ? String(Ua.famInst) : ""; Sa.fixo = { tipo: Ua.tipo, id: Va || Ua.alvo, vai: !!Z[Va], livre: false }; }
}
if (!Sa.fixo && W.continuacoes.some(function (Wa) { return Wa.trecho === Ta.t.id && Wa.ponta === Ta.k; }) && !Sa.ventCont) Sa.fixo = { tipo: "continua", id: Ta.t.id, vai: !!Y[Ta.t.id], livre: false };
});
U.forEach(function (Ta) {
if (Sa.meio || Sa.pontas.some(function (Va) { return Va.t.id === Ta.id; })) return;
if (!(Sa.sis[Ta.sistema] || (Ta.sistema === "esgoto" && Sa.ventCont))) return;
var Ua = N.interior(Sa.P, Ta.p1, Ta.p2, X); if (Ua != null) Sa.meio = { h: Ta, s: Ua, u: fa(Ta) };
});
});
var ja = [], ka = null, la = {}, ma = {};
function na(Sa, Ta, Ua) {
if (Sa.d) { if (Math.abs(Sa.d.x - Ta.x) + Math.abs(Sa.d.z - Ta.z) > 2e-3) { return false; } return true; }
Sa.d = { x: Ta.x, z: Ta.z }; Sa.quem = Ua || ""; ja.push(Sa); return true;
}
function oa(Sa) { return (S.desloc && S.desloc(Sa)) || P; }
$.forEach(function (Sa) {
if (Sa.fixo && Sa.fixo.vai) { na(Sa, oa(Sa)); return; }
if (S.puxa && S.puxa(Sa)) { na(Sa, oa(Sa)); return; }
if (Sa.fixo && S.moveis && S.moveis[Sa.fixo.id]) { Sa.movel = S.moveis[Sa.fixo.id]; if (Sa.pontas.some(function (Ta) { return Y[Ta.t.id]; })) na(Sa, oa(Sa)); return; }
if (Sa.fixo) { na(Sa, ia); return; }
if (Sa.pontas.some(function (Ta) { return Y[Ta.t.id]; })) na(Sa, oa(Sa));
});
var pa = null;
var qa = {};
U.forEach(function (Sa) { if (Y[Sa.id]) ["p1", "p2"].forEach(function (Ta) {
var Ua = ea(Sa, Ta); if (!Ua.fixo || Ua.fixo.vai) return;
if (!S.desloc || Ua.movel) { delete Y[Sa.id]; return; }
var Va = S.doTubo(Sa, Ta); if (Math.abs(Va.x) + Math.abs(Va.z) > 1e-4) { qa[Sa.id] = qa[Sa.id] || {}; qa[Sa.id][Ta] = Va; }
}); });
ja = $.filter(function (Sa) { return Sa.d && (Sa.d.x || Sa.d.z); });
function ra(Sa, Ta) { var Ua = Sa.x * Ta.x + Sa.z * Ta.z; return { x: Sa.x - Ua * Ta.x, z: Sa.z - Ua * Ta.z }; }
function sa(Sa, Ta, Ua) { var Va = ha(Ua, Ta); if (Math.abs(Va) <= u) return null; var Wa = ha(Sa, Ta) / Va; return { x: Ua.x * Wa, z: Ua.z * Wa }; }
function ta(Sa, Ta) {
if (Sa.fixo && !Sa.fixo.livre) return false;
if (Sa.meio) return !Sa.meio.u;
var Ua = Sa.pontas.filter(function (Va) { return Va.t.id !== Ta.id; });
return Sa.fixo ? true : Ua.length > 0 && Ua.every(function (Va) { return !fa(Va.t); });
}
function ua(Sa, Ta) { return N.paredes.some(function (Ua) {
if (S.desloc && Ta && (Math.abs(Ta.x) + Math.abs(Ta.z) < t || A(Ua, { x: Sa.p1.x + Ta.x, z: Sa.p1.z + Ta.z }, 0) && A(Ua, { x: Sa.p2.x + Ta.x, z: Sa.p2.z + Ta.z }, 0))) return false;
return A(Ua, Sa.p1, 0) && A(Ua, Sa.p2, 0) && Math.min(Math.max(Sa.p1.y, Sa.p2.y), Ua.y1) - Math.max(Math.min(Sa.p1.y, Sa.p2.y), Ua.y0) > 0.05; }); }
function va(Sa, Ta, Ua, Va) {
var Wa = ea(Sa, Ta), Xa = ra(Va, Ua); if (Math.abs(Xa.x) + Math.abs(Xa.z) <= 1e-5) return ia;
if (Wa.d) return Math.abs(ha(Wa.d, Ua) - ha(Va, Ua)) <= 1e-3 ? Wa.d : null;
if (Wa.movel) return Xa;
if (Wa.meio) return Wa.meio.u ? sa(Va, Ua, Wa.meio.u) : null;
var Ya = Wa.pontas.filter(function (ab) { return ab.t.id !== Sa.id; }), Za = null, _a = 0, $a = false;
Ya.forEach(function (ab) { var bb = fa(ab.t); if (!bb) { _a++; if (ua(ab.t, Va)) $a = true; return; } if (!Za && Math.abs(ha(bb, Ua)) > u) Za = bb; });
if (!Ya.length) return Va;
if (_a && $a) return Za ? null : null;
if (_a) return Xa;
return Za ? sa(Va, Ua, Za) : Xa;
}
function wa(Sa, Ta, Ua) {
if (Y[Sa.id]) return false;
la[Sa.id] = la[Sa.id] || {}; la[Sa.id][Ta] = Ua; return true;
}
for (var xa = 0; ja.length && xa < 4000 && !ka; xa++) {
var ya = ja.shift();
if (ya.movel) {
if (!ya.movel.d) { ya.movel.d = { x: ya.d.x, z: ya.d.z }; }
$.forEach(function (Sa) { if (Sa.movel === ya.movel && Sa !== ya && !na(Sa, ya.movel.d, ya.quem)) ka = "a caixa " + ya.fixo.id + " teria de ir a dois lugares ao mesmo tempo"; });
if (ka) break;
}
if (ya.meio && !Y[ya.meio.h.id]) {
var za = ya.meio.h, Aa = ya.meio.u;
if (Aa && Math.abs(ha(ya.d, Aa)) > 1e-4) {
var Ba = va(za, "p1", Aa, ya.d), Ca = va(za, "p2", Aa, ya.d);
if (Ba && Ca) { na(ea(za, "p1"), Ba, za.id); na(ea(za, "p2"), Ca, za.id); }
else ya.solta = true;
} else if (!Aa && (ya.d.x || ya.d.z)) ya.solta = true;
}
ya.pontas.forEach(function (Sa) {
var Ta = Sa.t, Ua = k(Sa.k), Va = ea(Ta, Ua), Wa = fa(Ta), Xa;
if (Y[Ta.id] || la[Ta.id]) return;
if (!Wa) {
if (Va.d) { if (Math.abs(Va.d.x - ya.d.x) + Math.abs(Va.d.z - ya.d.z) > 2e-3) wa(Ta, Sa.k, ya.d); return; }
if (ua(Ta, ya.d) || Va.meio) { wa(Ta, Sa.k, ya.d); return; }
na(Va, ya.d, Ta.id); return;
}
Xa = Math.abs(ha(ya.d, Wa));
if (Va.d) {
if (Math.abs(ha(ya.d, Wa) - ha(Va.d, Wa)) <= 1e-3 + v * Math.sqrt(ya.d.x * ya.d.x + ya.d.z * ya.d.z)) return;
if (ta(ya, Ta) && ta(Va, Ta)) { ma[Ta.id] = 1; return; }
wa(Ta, Sa.k, ya.d); return;
}
if (Xa <= 1e-4 + v * Math.sqrt(ya.d.x * ya.d.x + ya.d.z * ya.d.z)) return;
if (S.perto && !ga(Ta)) { wa(Ta, Sa.k, ya.d); return; }
var Ya = va(Ta, Ua, Wa, ya.d);
if (Ya) { na(Va, Ya, Ta.id); return; }
if (ta(ya, Ta) && (Va.meio ? !Va.meio.u : ta(Va, Ta))) { ma[Ta.id] = 1; na(Va, ia, Ta.id); return; }
wa(Ta, Sa.k, ya.d);
});
ya.pontas.forEach(function (Sa) {
var Ta = Sa.t; if (la[Ta.id]) return;
var Ua = ea(Ta, "p1"), Va = ea(Ta, "p2"), Wa = Ua.d || ia, Xa = Va.d || ia, Ya = fa(Ta);
$.forEach(function (Za) {
if (!Za.meio || Za.meio.h.id !== Ta.id) return;
var _a = Za.meio.s, $a = { x: Wa.x * (1 - _a) + Xa.x * _a, z: Wa.z * (1 - _a) + Xa.z * _a }, ab = Ya ? ra($a, Ya) : $a;
if (Math.abs(ab.x) + Math.abs(ab.z) <= 1e-5) return;
if (Za.d) return;
if (Ya) for (var bb = 0; bb < Za.pontas.length; bb++) { var cb = fa(Za.pontas[bb].t); if (cb) { var db = sa($a, Ya, cb); if (db) { ab = db; break; } } }
na(Za, ab, Ta.id);
});
});
}
if (ja.length) return { erro: "a rede não fechou o ajuste" };
if (S.desloc) Object.keys(la).forEach(function (Sa) {
var Ta = ba[Sa]; if (fa(Ta) || !ga(Ta)) return;
["p1", "p2"].forEach(function (Ua) {
var Va = la[Sa][Ua]; if (!Va) return; var Wa = ea(Ta, Ua), Xa = Wa.pontas.filter(function (bb) { return bb.t.id !== Sa && fa(bb.t); });
if (Wa.meio || Wa.fixo || Xa.length !== 1) return;
var Ya = Xa[0], Za = fa(Ya.t), _a = Ya.k === "p1" ? 1 : -1, $a = ra(Va, Za), ab = Math.sqrt($a.x * $a.x + $a.z * $a.z); if (ab < 1e-4) return;
Wa.d = { x: $a.x + Za.x * _a * ab, z: $a.z + Za.z * _a * ab }; la[Sa][Ua] = Wa.d;
});
});
var Da = {}, Ea = [];
U.forEach(function (Sa) { Da[Sa.id] = {}; ["p1", "p2"].forEach(function (Ta) { var Ua = ea(Sa, Ta).d || ia; Da[Sa.id][Ta] = { x: Sa[Ta].x + Ua.x, y: Sa[Ta].y, z: Sa[Ta].z + Ua.z }; }); });
Object.keys(la).forEach(function (Sa) {
var Ta = ba[Sa], Ua = fa(Ta);
["p1", "p2"].forEach(function (Va) {
var Wa = la[Sa][Va]; if (!Wa) { return; }
var Xa = k(Va), Ya = h(Ta[Va]);
Da[Sa][Va] = Ya;
if (Ua && ga(Ta)) {
var Za = ra(Wa, Ua), _a = Math.sqrt(Za.x * Za.x + Za.z * Za.z), $a = Va === "p1" ? 1 : -1, ab = (Wa.x * Ua.x + Wa.z * Ua.z);
Ya.x += Ua.x * (ab + $a * _a); Ya.z += Ua.z * (ab + $a * _a);
} else if (Ua && S.perto) { var bb = Wa.x * Ua.x + Wa.z * Ua.z; Ya.x += Ua.x * bb; Ya.z += Ua.z * bb; }
var cb = { x: Ta[Va].x + Wa.x, y: Ta[Va].y, z: Ta[Va].z + Wa.z };
Ea.push({ base: Ta, k: Va, p1: Va === "p1" ? cb : h(Ya), p2: Va === "p1" ? h(Ya) : cb, no: ea(Ta, Va) });
});
});
Object.keys(qa).forEach(function (Sa) {
var Ta = ba[Sa], Ua = fa(Ta);
["p1", "p2"].forEach(function (Va) {
var Wa = qa[Sa][Va]; if (!Wa) return; var Xa = { x: Ta[Va].x + Wa.x, y: Ta[Va].y, z: Ta[Va].z + Wa.z }, Ya = h(Ta[Va]), Za = Math.sqrt(Wa.x * Wa.x + Wa.z * Wa.z);
if (Ua && ga(Ta)) { var _a = Va === "p1" ? 1 : -1; Xa.x += Ua.x * _a * Za; Xa.z += Ua.z * _a * Za; }
Da[Sa][Va] = Xa;
Ea.push({ base: Ta, k: Va, p1: Va === "p1" ? Ya : h(Xa), p2: Va === "p1" ? h(Xa) : Ya, no: ea(Ta, Va) });
});
});
U.forEach(function (Sa) {
if (ka) return; var Ta = fa(Sa), Ua = Da[Sa.id].p1, Va = Da[Sa.id].p2; if (!Ta || ma[Sa.id]) return;
var Wa = (Va.x - Ua.x) * Ta.x + (Va.z - Ua.z) * Ta.z;
if (ga(Sa) ? Wa < s : Math.abs(Wa) < s) ka = "o tubo " + Sa.id + " ficaria sem comprimento (a parede andou mais do que ele comporta)";
else if (Math.abs(ha({ x: Va.x - Ua.x, z: Va.z - Ua.z }, Ta)) > 2e-3 + 1.5 * v * j(Ua, Va)) ka = "o tubo " + Sa.id + " mudaria de ângulo";
});
if (ka) return { erro: ka };
$.forEach(function (Sa) {
if (ka || !Sa.meio || !Sa.d) return;
var Ta = Sa.meio.h, Ua = Da[Ta.id].p1, Va = Da[Ta.id].p2, Wa = { x: Sa.P.x + Sa.d.x, z: Sa.P.z + Sa.d.z };
if (!Sa.meio.u) { if (j(Ua, Wa) > X) ka = "a ligação no tubo vertical " + Ta.id + " se soltaria"; return; }
var Xa = j(Ua, Va), Ya = ((Wa.x - Ua.x) * (Va.x - Ua.x) + (Wa.z - Ua.z) * (Va.z - Ua.z)) / (Xa * Xa), Za = Ua.x + (Va.x - Ua.x) * Ya, _a = Ua.z + (Va.z - Ua.z) * Ya;
if (j({ x: Za, z: _a }, Wa) > X) ka = "a ligação no meio do tubo " + Ta.id + " se soltaria";
else if (Ya * Xa < s || (1 - Ya) * Xa < s) ka = "a ligação escorregaria para fora do tubo " + Ta.id;
else Sa.meio.s2 = Ya;
});
if (ka) return { erro: ka };
var Fa = {}, Ga = {};
function Ha(Sa) { return Fa[Sa.i] != null ? Fa[Sa.i] : Sa.P.y; }
function Ia(Sa) {
var Ta = j(Sa.p1, Sa.p2), Ua = Ta > X ? (Sa.p1.y - Sa.p2.y) / Ta : 0; if (!(Ta > X)) return 0;
return S.desloc && Ua > 0 ? Ua : Math.max(Ua, T.declMinDn(Sa.sistema, Sa.dn) / 100);
}
function Ja(Sa) {
var Ta = null;
Sa.pontas.forEach(function (Ua) { if (!Ta && ga(Ua.t) && Ua.t.sistema !== "ventilacao" && Ua.k === "p1" && fa(Ua.t)) Ta = Ua.t; });
return Ta;
}
function Ka(Sa) { return Sa.pontas.some(function (Ta) { return !fa(Ta.t) && ga(Ta.t) && Ta.t[Ta.k].y > Ta.t[k(Ta.k)].y; }); }
function La(Sa) {
var Ta = j(Da[Sa.id].p1, Da[Sa.id].p2);
Ea.forEach(function (Ua) { if (Ua.base.id === Sa.id) Ta += j(Ua.p1, Ua.p2); });
return Ta;
}
function Ma(Sa) {
if (Fa[Sa.i] != null) return Fa[Sa.i];
if (Ga[Sa.i]) return Sa.P.y; Ga[Sa.i] = 1;
var Ta = Ja(Sa), Ua = Sa.P.y;
if (Sa.meio && Sa.meio.u && (Sa.sis.esgoto || Sa.sis.pluvial || Sa.ventCont) && ga(Sa.meio.h)) {
var Va = Sa.meio.h, Wa = Ma(ea(Va, "p1")), Xa = Ma(ea(Va, "p2")), Ya = Sa.meio.s2 != null ? Sa.meio.s2 : Sa.meio.s;
Ua = Wa + (Xa - Wa) * Ya;
} else if (Ta && !Ka(Sa)) {
var Za = Ma(ea(Ta, "p2")), _a = j(Ta.p1, Ta.p2), $a = La(Ta);
Ua = Math.abs($a - _a) <= 1e-4 && Math.abs(Za - Ta.p2.y) <= 1e-6 ? Sa.P.y : Za + Ia(Ta) * $a;
}
Fa[Sa.i] = Ua; Ga[Sa.i] = 0; return Ua;
}
function Na(Sa, Ta) {
return $.every(function (Ua) {
if (Ua === Sa || !Ua.fixo || String(Ua.fixo.id) !== String(Sa.fixo.id)) return true;
var Va = Ja(Ua), Wa = Ha(Ua) - Ha(Sa); if (!Va || Wa <= 1e-4 || Ua.P.y < Sa.P.y - 1e-4 && Ha(Ua) <= Ha(Sa)) return true;
if (Sa.pontas.some(function (Xa) { return Xa.k === "p1"; })) return true;
return Qa(Ua, Wa, Ta) && (Qa(ea(Va, "p2"), Wa, Ta) || true);
});
}
var Oa = [], Pa = {};
$.forEach(function (Sa) {
if (!(Sa.sis.esgoto || Sa.sis.pluvial || Sa.ventCont)) return;
var Ta = Ma(Sa);
if (Math.abs(Ta - Sa.P.y) <= 1e-4) { return; }
if (Sa.fixo) Oa.push(Sa);
});
function Qa(Sa, Ta, Ua) {
if (Ua[Sa.i]) return true; Ua[Sa.i] = 1;
var Va = Sa.fixo && Sa.fixo.tipo === "peca" ? V.filter(function (Xa) { return String(Xa.id) === String(Sa.fixo.id); })[0] : null;
if (Va && Va.hub && Ha(Sa) - Ta >= Va.hub.yBot - 1e-6 && Ha(Sa) - Ta <= Va.hub.yTop + 1e-6) { Fa[Sa.i] = Ha(Sa) - Ta; return S.desloc ? Na(Sa, Ua) : true; }
if (Va && Va.hub && Ta > 0 && S.aprofunda && S.aprofunda[Va.id]) {
Pa[Va.id] = Math.max(Pa[Va.id] || 0, Va.hub.yBot - (Ha(Sa) - Ta)); Fa[Sa.i] = Ha(Sa) - Ta; return Na(Sa, Ua);
}
if (Sa.fixo) return false;
if (Sa.meio && Sa.meio.u) return false;
Fa[Sa.i] = Ha(Sa) - Ta;
if (Sa.meio) return true;
if (Ka(Sa)) return true;
var Wa = Ja(Sa); if (!Wa) return true;
return Qa(ea(Wa, "p2"), Ta, Ua);
}
Oa.forEach(function (Sa) {
if (ka) return;
var Ta = Fa[Sa.i], Ua = Sa.fixo.tipo === "peca" ? V.filter(function (_a) { return String(_a.id) === String(Sa.fixo.id); })[0] : null, Va = Ja(Sa);
if (Ua && Ua.hub && Ta >= Ua.hub.yBot - 1e-6 && Ta <= Ua.hub.yTop + 1e-6) return;
Fa[Sa.i] = Sa.P.y; if (!Va) return;
var Wa = Ta - Sa.P.y, Xa = La(Va), Ya = ea(Va, "p2");
if (Wa < 0 && S.desloc) {
var Za = {}; Object.keys(Fa).forEach(function (_a) { Za[_a] = Fa[_a]; });
if (!Qa(Ya, Wa, {})) { Fa = Za; if ((-Wa) / Xa > 5e-4) ka = "o caimento do tubo " + Va.id + " iria de " + m(Ia(Va)) + " para " + m((Sa.P.y - Ha(Ya)) / Xa) + ", e as duas pontas dele são fixas"; }
return;
}
if (Wa < 0) return;
if ((Sa.P.y - Ha(Ya)) / Xa >= Ia(Va) - 1e-6) return;
if (!Qa(Ya, Wa, {})) ka = "não há altura para manter a inclinação do tubo " + Va.id + " (faltam " + l(Wa) + ")";
});
if (ka) return { erro: ka };
U.forEach(function (Sa) { ["p1", "p2"].forEach(function (Ta) { if (ga(Sa) || Sa.sistema === "ventilacao") Da[Sa.id][Ta].y = Ha(ea(Sa, Ta)); }); });
Ea.forEach(function (Sa) {
var Ta = Sa.base, Ua = Ta.id, Va = k(Sa.k); if (!ga(Ta)) return;
var Wa = Ha(Sa.no), Xa = Ia(Ta), Ya = j(Sa.p1, Sa.p2);
if (!fa(Ta)) Xa = T.declMinDn(Ta.sistema, Ta.dn) / 100;
if (Sa.k === "p1") { Sa.p1.y = Wa; Sa.p2.y = Wa - Xa * Ya; } else { Sa.p2.y = Wa; Sa.p1.y = Wa + Xa * Ya; }
Da[Ua][Sa.k].y = Sa.k === "p1" ? Sa.p2.y : Sa.p1.y;
});
U.forEach(function (Sa) {
if (ka || !ga(Sa)) return; var Ta = Da[Sa.id].p1, Ua = Da[Sa.id].p2;
if (!fa(Sa)) { if ((Ta.y - Ua.y) * (Sa.p1.y - Sa.p2.y) <= 0 || Math.abs(Ta.y - Ua.y) < s) ka = "a descida " + Sa.id + " ficaria sem altura para a inclinação do ramal"; return; }
var Va = j(Ta, Ua), Wa = T.declMinDn(Sa.sistema, Sa.dn) / 100, Xa = (Sa.p1.y - Sa.p2.y) / j(Sa.p1, Sa.p2);
if (Sa.sistema !== "ventilacao" && (Ta.y - Ua.y) / Va < Math.min(Wa, Xa) - 2e-4) ka = "o tubo " + Sa.id + " ficaria com inclinação menor que a mínima";
});
if (ka) return { erro: ka };
var Ra = { trechos: {}, novas: [], familias: {}, pecas: {}, prof: Pa, giros: Object.keys(ma) };
Object.keys(S.moveis || {}).forEach(function (Sa) { var Ta = S.moveis[Sa]; if (Ta.d && Math.abs(Ta.d.x) + Math.abs(Ta.d.z) > 1e-4) Ra[Ta.peca ? "pecas" : "familias"][Sa] = { x: Ta.d.x, z: Ta.d.z }; });
U.forEach(function (Sa) {
var Ta = Da[Sa.id].p1, Ua = Da[Sa.id].p2; if (i(Ta, Sa.p1) > 1e-5 || i(Ua, Sa.p2) > 1e-5) Ra.trechos[Sa.id] = { p1: Ta, p2: Ua };
});
Ra.novas = Ea.map(function (Sa) { return { base: Sa.base, k: Sa.k, p1: Sa.p1, p2: Sa.p2 }; });
return Ra;
}
function G(N) {
var O = d(), P = c(), Q = N.instalacoes || {}, R = e(Q.acessorios), S = [];
var T = e(Q.trechos).map(function (Z) { var _ = {}; Object.keys(Z).forEach(function ($) { _[$] = Z[$]; }); return _; }), U = {};
function V(Z) { while (U[Z] != null) Z = U[Z]; return Z; }
O.registrosAfetados(N, T.map(function (Z) { return Z.id; })).forEach(function (Z) {
if (!Z.antes || !Z.depois) return;
var _ = R.filter(function (da) { return da.id === Z.id; })[0], $ = V(Z.antes), aa = V(Z.depois); if (!_ || $ === aa) return;
var ba = T.filter(function (da) { return da.id === $; })[0], ca = T.filter(function (da) { return da.id === aa; })[0]; if (!ba || !ca) return;
ba.p2 = h(ca.p2); if (ca.continua) ba.continua = ba.continua ? "ambos" : ca.continua; U[aa] = $; T.splice(T.indexOf(ca), 1);
S.push({ ac: _, antes: Z.antes, depois: Z.depois });
});
var W = {}; S.forEach(function (Z) { W[Z.ac.id] = 1; Z.raiz = V(Z.antes); });
var X = {}, Y = {}; Object.keys(N).forEach(function (Z) { X[Z] = N[Z]; }); Object.keys(Q).forEach(function (Z) { Y[Z] = Q[Z]; });
Y.trechos = T; Y.acessorios = R.filter(function (Z) { return !W[Z.id]; }); if (!Y.acessorios.length) delete Y.acessorios;
X.instalacoes = Y;
return { estado: S.length ? X : N, lista: S, raizDe: V };
}
function H(N, O) {
var P = e(N.instalacoes.trechos), Q = P.filter(function (U) { return U.id === O[0]; })[0], R = P.filter(function (U) { return U.id === O[1]; })[0], S = c().TOL, T = null;
if (!Q || !R) return null;
["p1", "p2"].forEach(function (U) { ["p1", "p2"].forEach(function (V) {
if (T != null || i(Q[U], R[V]) > S) return;
var W = Q[k(U)], X = R[k(V)], Y = i(W, Q[U]), Z = i(X, R[V]);
var _ = ((W.x - Q[U].x) * (X.x - R[V].x) + (W.y - Q[U].y) * (X.y - R[V].y) + (W.z - Q[U].z) * (X.z - R[V].z)) / (Y * Z);
T = Math.acos(Math.max(-1, Math.min(1, _))) * 180 / Math.PI;
}); });
return T;
}
function I(N) { return N.filter(function (O, P) { return N.indexOf(O) === P; }); }
function J(N, O) { return { ok: false, vazio: false, erro: N, ops: [], avisos: [], presos: O, ajustados: 0, texto: "" }; }
function K(N, O, P, Q, R) {
R = R || {};
var S = c(), T = d(), U = { x: f(Q && Q.x, 0), z: f(Q && Q.z, 0) };
var V = R.presos || E(N, O, P);
if (V.vazio || Math.abs(U.x) + Math.abs(U.z) < 1e-4) return { ok: true, vazio: true, ops: [], avisos: [], presos: V, ajustados: 0, texto: "" };
if (!S || !T || !T.arrastar || !T.registrosAfetados) return J("o motor das instalações não carregou", V);
var W = G(N), X = W.estado, Y = [], Z = {}, _ = [];
e(P).forEach(function (ra) { Z[String(ra.id)] = 1; });
e(N.caixas).forEach(function (ra) { if (ra && ra.tipo === "parede" && f(ra.comprimento, 0) > 0 && !Z[String(ra.id)]) _.push(y(ra)); });
var $ = R.ligado || null, aa = !W.lista.length ? V : ($ ? { familias: V.familias, pecas: V.pecas, trechos: I(V.trechos.map(W.raizDe)) } : E(X, O, P)), ba = null;
if ($) { $.raizDe = W.raizDe; Object.keys($.moveis || {}).forEach(function (ra) { $.moveis[ra].d = null; }); }
var ca = T.arrastar(X, O, [], { x: U.x, y: 0, z: U.z }, { confirmar: true, seguir: function (ra) {
ra.paredes = _; ba = F(ra, aa, U, null, Y, $); if (ba.erro) return ba;
if ($) { ba.famNova = $.famNova; ba.pecaNova = $.pecaNova; return ba; }
ba.familias = {}; aa.familias.forEach(function (sa) { ba.familias[sa] = 1; }); ba.pecas = {}; aa.pecas.forEach(function (sa) { ba.pecas[sa] = 1; });
return ba;
} });
if (!ca.ok) return J(String(ca.erro || "não deu para ajustar os tubos").replace(/\.$/, ""), V);
if (!$ && ca.quebras && ca.quebras.length) return J("a ligação do tubo " + ca.quebras[0] + " se desfaria", V);
var da = e(ca.angulos).filter(function (ra) { var sa = H(X, ra.ramos); return sa == null || Math.abs(sa - ra.angulo) > 1.5; });
ca.angulos = da;
if ($ && ca.angulos.length) Y.push("ângulo de " + (180 - ca.angulos[0].angulo).toFixed(1).replace(".", ",") + "° entre " + ca.angulos[0].ramos.join(" e ") + ": não existe conexão que o faça");
else if (ca.angulos.length) return J("ficaria um ângulo sem conexão entre " + ca.angulos[0].ramos.join(" e "), V);
if (ca.curtos && ca.curtos.length) Y.push("o tubo " + ca.curtos[0].id + " ficou curto entre as conexões (" + l(ca.curtos[0].comprimento) + "): confira" + (ca.curtos.length > 1 ? " (+" + (ca.curtos.length - 1) + ")" : ""));
var ea = e(ca.ops), fa = [], ga = null, ha = e(P).map(y);
var ia = {}; ea.forEach(function (ra) { if (ra.op === "trecho") ia[ra.id] = ra; });
var ja = W.lista.filter(function (ra) { return ia[ra.raiz]; });
var ka = ja.slice().sort(function (ra, sa) { return la(sa) - la(ra); }).map(function (ra) { return { op: "apagar", id: ra.ac.id }; });
function la(ra) { return i(ra.ac.centro, e(X.instalacoes.trechos).filter(function (sa) { return sa.id === ra.raiz; })[0].p1); }
ja.sort(function (ra, sa) { return la(ra) - la(sa); }).forEach(function (ra) {
var sa = ia[ra.raiz], ta = i(sa.p1, sa.p2), ua = { x: (sa.p2.x - sa.p1.x) / ta, y: (sa.p2.y - sa.p1.y) / ta, z: (sa.p2.z - sa.p1.z) / ta }, va = ra.ac.centro, wa = ha.some(function (Ba) { return B(Ba, va, o); }) || aa.trechos.indexOf(ra.raiz) >= 0;
var xa = { x: va.x + (wa ? U.x : 0), y: va.y, z: va.z + (wa ? U.z : 0) }, ya = (xa.x - sa.p1.x) * ua.x + (xa.y - sa.p1.y) * ua.y + (xa.z - sa.p1.z) * ua.z, za = f(ra.ac.comprimento, 0) / 2 + s;
if (ta < 2 * za) { ga = "o registro " + (ra.ac.nome || ra.ac.id) + " não cabe no tubo ajustado"; return; }
ya = Math.max(za, Math.min(ta - za, ya));
var Aa = { op: "acessorio", id: ra.ac.id, famId: ra.ac.famId, tipoId: ra.ac.tipoId, x: g(sa.p1.x + ua.x * ya), y: g(sa.p1.y + ua.y * ya), z: g(sa.p1.z + ua.z * ya), comprimento: ra.ac.comprimento, trecho: ra.antes, novoId: ra.depois };
if (ra.ac.giro) Aa.giro = ra.ac.giro; fa.push(Aa);
});
if (ga) return J(ga, V);
ea = ka.concat(ea, fa);
var ma = Object.keys(ba.trechos).length, na = aa.trechos.length, oa = ba.giros.length, pa = ba.novas.length;
var qa = [];
if (V.familias.length + V.pecas.length) qa.push(n(V.familias.length + V.pecas.length, "peça", "peças"));
if (na) qa.push(n(na, "tubo", "tubos"));
if (pa) Y.push(pa === 1 ? "nasceu 1 perna de tubo para religar" : "nasceram " + pa + " pernas de tubo para religar");
return { ok: true, vazio: false, erro: "", ops: ea, avisos: Y, presos: V, ajustados: Math.max(0, ma - na), giros: oa, pernas: pa, novas: ba.novas, andaram: $ ? { familias: ba.familias, pecas: ba.pecas } : null, prof: ba.prof, curtos: ca.curtos, texto: qa.join(" e ") + (qa.length ? " junto" : ""), estado1: ca.estado1 };
}
function L(N, O, P) {
var Q = [], R = {}, S = {};
e(P && P.familias).forEach(function (T) { R[T] = 1; }); e(P && P.trechos).forEach(function (T) { S[T] = 1; });
e(N && N.familias).forEach(function (T) {
if (!T || !R[String(T.id)]) return;
var U = null; try { U = C(T, O(T.famId, T.tipoId, T.inst || {})); } catch (W) { U = null; } if (!U) return;
var V = [U.P(U.c.x0, U.c.z0), U.P(U.c.x1, U.c.z0), U.P(U.c.x1, U.c.z1), U.P(U.c.x0, U.c.z1)];
V.forEach(function (W, X) { var Y = V[(X + 1) % 4]; Q.push({ a: [W.x, U.y1, W.z], b: [Y.x, U.y1, Y.z] }); });
});
e(N && N.instalacoes && N.instalacoes.trechos).forEach(function (T) { if (S[T.id]) Q.push({ a: [T.p1.x, T.p1.y, T.p1.z], b: [T.p2.x, T.p2.y, T.p2.z] }); });
return Q;
}
var M = { VERSAO: 1, presos: E, seguir: K, desenho: L };
a.HidSeguirParede = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
