/*RA:320f781ab6b5e62fd50fee69260bb0a5:e20f46f495fd94ac12903be21d81c501*/
(function (a) {
"use strict";
var b = 1e-9, c = 1e-6;
function d(s, t) { var u = Math.pow(10, t == null ? 4 : t); return Math.round(s * u) / u; }
function e(s) { var t = 0, u; for (u = 0; u < s.length; u++) { var v = s[u], w = s[(u + 1) % s.length]; t += v[0] * w[1] - w[0] * v[1]; } return t / 2; }
function f(s, t, u) {
var v = false, w = s.length, x, y = w - 1;
for (x = 0; x < w; x++) {
var z = s[x], A = s[y];
if ((z[1] > u) !== (A[1] > u) && t < (A[0] - z[0]) * (u - z[1]) / (A[1] - z[1]) + z[0]) v = !v;
y = x;
}
return v;
}
function g(s) { var t = s.slice().sort(function (v, w) { return v - w; }), u = []; t.forEach(function (v) { if (!u.length || v - u[u.length - 1] > c) u.push(v); }); return u; }
function h(s, t, u) {
var v = s.length - 1, w = t.length - 1, x = [], y, z, A, B, C, D, E = [];
for (y = 0; y < v; y++) { x.push([]); for (z = 0; z < w; z++) x[y].push(u((s[y] + s[y + 1]) / 2, (t[z] + t[z + 1]) / 2)); }
function F(G, H, I, J) { var K, L; if (G < 0 || I < 0 || H >= v || J >= w) return false; for (K = G; K <= H; K++) for (L = I; L <= J; L++) if (!x[K][L]) return false; return true; }
for (A = 0; A < v; A++) for (B = A; B < v; B++) for (C = 0; C < w; C++) for (D = C; D < w; D++) {
if (!F(A, B, C, D)) continue;
if (F(A - 1, B, C, D) || F(A, B + 1, C, D) || F(A, B, C - 1, D) || F(A, B, C, D + 1)) continue;
E.push({ x0: s[A], x1: s[B + 1], z0: t[C], z1: t[D + 1] });
}
return E;
}
function i(s) { return [[1, 0, -s.x0], [-1, 0, s.x1], [0, 1, -s.z0], [0, -1, s.z1]]; }
function j(s, t, u) { return s[0] * t + s[1] * u + s[2]; }
function k(s, t) {
var u = [], v = s.length, w;
for (w = 0; w < v; w++) {
var x = s[w], y = s[(w + 1) % v], z = j(t, x[0], x[1]), A = j(t, y[0], y[1]), B = z <= 1e-12, C = A <= 1e-12;
if (B) u.push(x);
if (B !== C) { var D = z / (z - A); u.push([x[0] + (y[0] - x[0]) * D, x[1] + (y[1] - x[1]) * D]); }
}
return u;
}
function l(s) { return Math.abs(e(s)); }
function m(s, t) { return [s[0] - t[0], s[1] - t[1], s[2] - t[2]]; }
function n(s, t) { return [s[0], s[1], s[2] + t]; }
function o(s) { return [-s[0], -s[1], -s[2]]; }
function p(s, t, u, v) {
var w = t[0] - s[0], x = t[1] - s[1], y = Math.sqrt(w * w + x * x); if (y < c) return 0;
var z = w / y, A = x / y;
function B(G) { return Math.abs((G[0] - s[0]) * A - (G[1] - s[1]) * z); }
if (B(u) > 1e-6 || B(v) > 1e-6) return 0;
var C = (u[0] - s[0]) * z + (u[1] - s[1]) * A, D = (v[0] - s[0]) * z + (v[1] - s[1]) * A, E = Math.max(0, Math.min(C, D)), F = Math.min(y, Math.max(C, D));
return Math.max(0, F - E);
}
function q(s, t) {
t = t || {};
var u = Number(t.incl), v = Number(t.beiral == null ? 0 : t.beiral), w = Number(t.peDireito == null ? 3 : t.peDireito) + Number(t.baseZ || 0), x = Math.sqrt(1 + u * u);
if (!(u > 0.05)) throw new Error("madt3tu: inclinação mínima de 5 % (telha)");
if (!(v >= 0 && v <= 2.5)) throw new Error("madt3tu: beiral fora de 0 a 2,5 m");
var y = (s || []).map(function (Pa) { return [Number(Pa[0]), Number(Pa[1])]; }), z = y.length, A, B = [];
if (z < 4 || z % 2) throw new Error("madt3tu: contorno ortogonal precisa de número par de vértices (>= 4)");
if (e(y) < 0) y.reverse();
var C = t.furo ? t.furo.map(function (Pa) { return [Number(Pa[0]), Number(Pa[1])]; }) : null, D = C ? C.length : 0;
if (C) { if (D < 4 || D % 2) throw new Error("madt3tu: furo ortogonal precisa de número par de vértices (>= 4)"); if (e(C) > 0) C.reverse(); }
var E = 0, F = 0;
for (A = 0; A < D; A++) {
var G = C[(A + D - 1) % D], H = C[A], I = C[(A + 1) % D], J = [H[0] - G[0], H[1] - G[1]], K = [I[0] - H[0], I[1] - H[1]], L = Math.sqrt(J[0] * J[0] + J[1] * J[1]), M = Math.sqrt(K[0] * K[0] + K[1] * K[1]);
if (!(L > 0.2 && M > 0.2)) throw new Error("madt3tu: lado do furo menor que 0,20 m");
if (Math.abs(J[0] * K[0] + J[1] * K[1]) / (L * M) > 0.02) throw new Error("madt3tu: o furo não é ortogonal (ângulo diferente de 90°)");
F++;
}
for (A = 0; A < z; A++) {
var N = y[(A + z - 1) % z], O = y[A], P = y[(A + 1) % z], Q = [O[0] - N[0], O[1] - N[1]], R = [P[0] - O[0], P[1] - O[1]], S = Math.sqrt(Q[0] * Q[0] + Q[1] * Q[1]), T = Math.sqrt(R[0] * R[0] + R[1] * R[1]);
if (!(S > 0.2 && T > 0.2)) throw new Error("madt3tu: lado menor que 0,20 m");
if (Math.abs(Q[0] * R[0] + Q[1] * R[1]) / (S * T) > 0.02) throw new Error("madt3tu: o contorno não é ortogonal (ângulo diferente de 90°)");
if (Q[0] * R[1] - Q[1] * R[0] > 0) E++; else F++;
}
var U = 0; for (A = 0; A < z; A++) U += Math.sqrt(Math.pow(y[(A + 1) % z][0] - y[A][0], 2) + Math.pow(y[(A + 1) % z][1] - y[A][1], 2));
for (A = 0; A < D; A++) U += Math.sqrt(Math.pow(C[(A + 1) % D][0] - C[A][0], 2) + Math.pow(C[(A + 1) % D][1] - C[A][1], 2));
var V = e(y) - (C ? Math.abs(e(C)) : 0);
var W = C ? y.concat(C) : y, X = g(W.map(function (Pa) { return Pa[0]; })), Y = g(W.map(function (Pa) { return Pa[1]; }));
var Z = h(X, Y, function (Pa, Qa) { return f(y, Pa, Qa) && !(C && f(C, Pa, Qa)); });
if (!Z.length) throw new Error("madt3tu: não achei retângulos na planta");
var _ = Z.map(function (Pa) { return { x0: Pa.x0 - v, x1: Pa.x1 + v, z0: Pa.z0 - v, z1: Pa.z1 + v }; });
function $(Pa, Qa) { var Ra; for (Ra = 0; Ra < _.length; Ra++) if (Pa >= _[Ra].x0 - 1e-12 && Pa <= _[Ra].x1 + 1e-12 && Qa >= _[Ra].z0 - 1e-12 && Qa <= _[Ra].z1 + 1e-12) return true; return false; }
var aa = [], ba = []; _.forEach(function (Pa) { aa.push(Pa.x0, Pa.x1); ba.push(Pa.z0, Pa.z1); });
var ca = h(g(aa), g(ba), $), da = ca.length;
var ea = w - u * v;
var fa = ca.map(i);
var ga = [], ha = {};
function ia(Pa) { var Qa = Pa[0] + "," + Pa[1] + "," + (Math.round(Pa[2] * 1e5) / 1e5 + 0).toFixed(5); if (ha[Qa] == null) { ha[Qa] = ga.length; ga.push({ id: ga.length, f: Pa.slice(), areaProj: 0, aguas: [] }); } return ha[Qa]; }
var ja = ca.map(function (Pa, Qa) { return fa[Qa].map(function (Ra) { return ia(Ra); }); });
function ka(Pa, Qa) {
var Ra = -1e18, Sa = -1, Ta = -1, Ua, Va;
for (Ua = 0; Ua < da; Ua++) {
var Wa = 1e18, Xa = -1;
for (Va = 0; Va < 4; Va++) { var Ya = j(fa[Ua][Va], Pa, Qa); if (Ya < Wa) { Wa = Ya; Xa = Va; } }
if (Wa > Ra + 1e-12) { Ra = Wa; Sa = Ua; Ta = Xa; }
}
return { d: Ra, plano: Sa < 0 ? -1 : ja[Sa][Ta] };
}
function la(Pa, Qa) { var Ra = ka(Pa, Qa); return Ra.d < 0 ? null : ea + u * Ra.d; }
var ma = [], na, oa, pa, qa, ra;
for (na = 0; na < da; na++) for (oa = 0; oa < 4; oa++) {
var sa = fa[na][oa], ta = ca[na], ua = [[ta.x0, ta.z0], [ta.x1, ta.z0], [ta.x1, ta.z1], [ta.x0, ta.z1]];
for (ra = 0; ra < 4 && ua.length; ra++) if (ra !== oa) ua = k(ua, m(sa, fa[na][ra]));
var va = ua.length >= 3 ? [ua] : [];
for (pa = 0; pa < da && va.length; pa++) {
if (pa === na) continue;
var wa = [];
va.forEach(function (Pa) {
for (qa = 0; qa < 4; qa++) {
var Qa = Pa, Ra;
for (Ra = 0; Ra < qa && Qa.length; Ra++) Qa = k(Qa, n(m(sa, fa[pa][Ra]), pa > na ? 1e-7 : -1e-7));
if (Qa.length) Qa = k(Qa, pa > na ? n(m(fa[pa][qa], sa), -1e-7) : n(m(fa[pa][qa], sa), 1e-7));
if (Qa.length >= 3 && l(Qa) > 1e-5) wa.push(Qa);
}
});
va = wa;
}
va.forEach(function (Pa) { ma.push({ plano: ja[na][oa], poly: Pa, area: l(Pa), ret: na }); });
}
var xa = ma.map(function (Pa, Qa) { return Qa; });
function ya(Pa) { while (xa[Pa] !== Pa) { xa[Pa] = xa[xa[Pa]]; Pa = xa[Pa]; } return Pa; }
function za(Pa, Qa) {
var Ra, Sa;
for (Ra = 0; Ra < Pa.length; Ra++) for (Sa = 0; Sa < Qa.length; Sa++) if (p(Pa[Ra], Pa[(Ra + 1) % Pa.length], Qa[Sa], Qa[(Sa + 1) % Qa.length]) > 1e-6) return true;
return false;
}
var Aa, Ba;
for (Aa = 0; Aa < ma.length; Aa++) for (Ba = Aa + 1; Ba < ma.length; Ba++) if (ma[Aa].plano === ma[Ba].plano && za(ma[Aa].poly, ma[Ba].poly)) xa[ya(Aa)] = ya(Ba);
var Ca = {}, Da = [];
ma.forEach(function (Pa, Qa) { var Ra = ya(Qa); (Ca[Ra] = Ca[Ra] || []).push(Pa); });
Object.keys(Ca).forEach(function (Pa) {
var Qa = Ca[Pa], Ra = 0; Qa.forEach(function (Sa) { Ra += Sa.area; });
Da.push({ plano: Qa[0].plano, pecas: Qa.map(function (Sa) { return Sa.poly; }), areaProj: Ra, areaInc: Ra * x });
});
Da.sort(function (Pa, Qa) { var Ra = Pa.pecas[0][0], Sa = Qa.pecas[0][0]; return Pa.plano - Qa.plano || Ra[0] - Sa[0] || Ra[1] - Sa[1]; });
Da.forEach(function (Pa, Qa) { Pa.id = "A" + (Qa + 1); ga[Pa.plano].areaProj += Pa.areaProj; ga[Pa.plano].aguas.push(Pa.id); });
var Ea = 0; Da.forEach(function (Pa) { Ea += Pa.areaProj; });
var Fa = {}, Ga = 1e-4, Ha = [];
ma.forEach(function (Pa) { Pa.poly.forEach(function (Qa) { Ha.push(Qa); }); });
ma.forEach(function (Pa) {
var Qa = Pa.poly.length, Ra;
for (Ra = 0; Ra < Qa; Ra++) {
var Sa = Pa.poly[Ra], Ta = Pa.poly[(Ra + 1) % Qa], Ua = Ta[0] - Sa[0], Va = Ta[1] - Sa[1], Wa = Math.sqrt(Ua * Ua + Va * Va); if (Wa < 1e-6) continue;
var Xa = Ua / Wa, Ya = Va / Wa, Za = Ya, _a = -Xa, $a = [0, Wa];
Ha.forEach(function (gb) {
var hb = (gb[0] - Sa[0]) * Xa + (gb[1] - Sa[1]) * Ya, ib = Math.abs((gb[0] - Sa[0]) * Ya - (gb[1] - Sa[1]) * Xa);
if (ib < 1e-6 && hb > 1e-6 && hb < Wa - 1e-6) $a.push(hb);
});
$a.sort(function (gb, hb) { return gb - hb; });
for (var ab = 0; ab + 1 < $a.length; ab++) {
if ($a[ab + 1] - $a[ab] < 1e-6) continue;
var bb = ($a[ab] + $a[ab + 1]) / 2, cb = Sa[0] + Xa * bb, db = Sa[1] + Ya * bb, eb = ka(cb + Ga * Za, db + Ga * _a);
if (eb.d < 0 || eb.plano === Pa.plano || Pa.plano > eb.plano) continue;
var fb = Pa.plano + "|" + eb.plano; (Fa[fb] = Fa[fb] || []).push([[Sa[0] + Xa * $a[ab], Sa[1] + Ya * $a[ab]], [Sa[0] + Xa * $a[ab + 1], Sa[1] + Ya * $a[ab + 1]]]);
}
}
});
var Ia = [];
Object.keys(Fa).forEach(function (Pa) {
var Qa = Pa.split("|").map(Number), Ra = Fa[Pa], Sa = true;
while (Sa) {
Sa = false;
outer: for (var Ta = 0; Ta < Ra.length; Ta++) for (var Ua = Ta + 1; Ua < Ra.length; Ua++) {
var Va = Ra[Ta], Wa = Ra[Ua], Xa = Va[1][0] - Va[0][0], Ya = Va[1][1] - Va[0][1], Za = Math.sqrt(Xa * Xa + Ya * Ya);
var _a = [0, Za, ((Wa[0][0] - Va[0][0]) * Xa + (Wa[0][1] - Va[0][1]) * Ya) / Za, ((Wa[1][0] - Va[0][0]) * Xa + (Wa[1][1] - Va[0][1]) * Ya) / Za];
var $a = function (fb) { return Math.abs((fb[0] - Va[0][0]) * Ya - (fb[1] - Va[0][1]) * Xa) / Za; };
if ($a(Wa[0]) > 1e-6 || $a(Wa[1]) > 1e-6) continue;
var ab = Math.min(_a[0], _a[1], _a[2], _a[3]), bb = Math.max(_a[0], _a[1], _a[2], _a[3]), cb = Math.min(Za, Math.max(_a[2], _a[3])) - Math.max(0, Math.min(_a[2], _a[3]));
if (cb < -1e-6) continue;
var db = Xa / Za, eb = Ya / Za; Ra.splice(Ua, 1); Ra[Ta] = [[Va[0][0] + db * ab, Va[0][1] + eb * ab], [Va[0][0] + db * bb, Va[0][1] + eb * bb]]; Sa = true; break outer;
}
}
Ra.forEach(function (fb) {
var gb = fb[0], hb = fb[1], ib = Math.sqrt(Math.pow(hb[0] - gb[0], 2) + Math.pow(hb[1] - gb[1], 2)); if (ib < 1e-6) return;
var jb = ga[Qa[0]].f, kb = ga[Qa[1]].f, lb = Math.abs(jb[0] + kb[0]) < 1e-9 && Math.abs(jb[1] + kb[1]) < 1e-9;
var mb = (gb[0] + hb[0]) / 2, nb = (gb[1] + hb[1]) / 2, ob = (hb[0] - gb[0]) / ib, pb = (hb[1] - gb[1]) / ib, qb = la(mb, nb), rb = la(mb - pb * 2e-3, nb + ob * 2e-3), sb = la(mb + pb * 2e-3, nb - ob * 2e-3);
var tb = rb != null && sb != null && rb > qb + 1e-9 && sb > qb + 1e-9, ub = tb ? "rincao" : (lb ? "cumeeira" : "espigao");
var vb = ea + u * j(jb, gb[0], gb[1]), wb = ea + u * j(jb, hb[0], hb[1]), xb = ea + u * j(kb, gb[0], gb[1]), yb = ea + u * j(kb, hb[0], hb[1]);
var zb = [d(gb[0], 4), d(gb[1], 4), d(vb, 4)], Ab = [d(hb[0], 4), d(hb[1], 4), d(wb, 4)], Bb = wb - vb;
Ia.push({ tipo: ub, planos: Qa, p0: zb, p1: Ab, comprimento: Math.sqrt(ib * ib + Bb * Bb), comprimentoPlanta: ib, erroAltura: Math.max(Math.abs(vb - xb), Math.abs(wb - yb)) });
});
});
var Ja = { cumeeira: 0, espigao: 1, rincao: 2 }, Ka = { cumeeira: 0, espigao: 0, rincao: 0 }, La = { cumeeira: "CM", espigao: "E", rincao: "RC" };
Ia.sort(function (Pa, Qa) { return Ja[Pa.tipo] - Ja[Qa.tipo] || Pa.p0[0] - Qa.p0[0] || Pa.p0[1] - Qa.p0[1] || Pa.p1[0] - Qa.p1[0] || Pa.p1[1] - Qa.p1[1]; });
Ia.forEach(function (Pa) { Pa.id = La[Pa.tipo] + (++Ka[Pa.tipo]); });
var Ma = V + U * v + (E - F) * v * v;
var Na = F; if (v > 0) {
var Oa = 0; Ia.forEach(function (Pa) { if (Pa.tipo === "rincao") Oa++; }); if (Oa !== F) B.push("O beiral fecha uma fenda da planta (largura < 2 × beiral) ou funde águas: o número de rincões (" + Oa + ") difere dos cantos côncavos (" + F + ").");
}
return {
ok: true, tipologia: "T3TU", contorno: y, furo: C, nLados: z + D, nConvexos: E, nConcavos: Na, incl: u, beiral: v, Hp: w, cotaBeiral: ea, sc: x,
retangulos: Z, retangulosBeiral: ca, planos: ga, aguas: Da, linhas: Ia,
cumeeiras: Ia.filter(function (Pa) { return Pa.tipo === "cumeeira"; }), espigoes: Ia.filter(function (Pa) { return Pa.tipo === "espigao"; }), rincoes: Ia.filter(function (Pa) { return Pa.tipo === "rincao"; }),
areaPlanta: Math.abs(V), perimetro: U, areaProj: Ea, areaInc: Ea * x, areaProjEsperada: Ma, areaIncEsperada: Ma * x,
alturaMax: Math.max.apply(null, Ia.map(function (Pa) { return Math.max(Pa.p0[2], Pa.p1[2]); }).concat([w])), altura: la, avisos: B
};
}
var r = { geometria: q, _maximais: h, _pip: f };
if (typeof module !== "undefined" && module.exports) module.exports = r;
else a.MadT3TU = r;
})(typeof window !== "undefined" ? window : this);
