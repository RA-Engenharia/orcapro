/*RA:5ad22b527bc7c6be1d98c56ecca840ed:5952d7864af713485befbef02e4868a3*/
(function (a) {
"use strict";
var b = Math.PI;
function c(t, u) { if (t == null || t === "") return u; var v = Number(t); return isFinite(v) ? v : u; }
function d(t) { return typeof t === "number" && isFinite(t); }
function e(t) { return t * t; }
function f(t, u, v) {
v = v || {};
var w = (t || []).filter(function (sa) { return sa && d(sa[0]) && d(sa[1]); });
if (w.length < 2 || !(u > 0)) return null;
var x = [];
for (var y = 0; y + 1 < w.length; y++) {
var z = w[y], A = w[y + 1], B = Math.sqrt(e(A[0] - z[0]) + e(A[1] - z[1]));
if (B > 1e-9) x.push({ a: z, b: A, L: B, c: (A[0] - z[0]) / B, s: (A[1] - z[1]) / B });
}
if (!x.length) return null;
var C = 0, D = 0, E = 0;
x.forEach(function (sa) { var ta = u * sa.L; C += ta; D += ta * (sa.a[0] + sa.b[0]) / 2; E += ta * (sa.a[1] + sa.b[1]) / 2; });
var F = D / C, G = E / C;
var H = 0, I = 0, J = 0, K = v.semEspessura ? 0 : 1;
x.forEach(function (sa) {
var ta = sa.a[0] - F, ua = sa.a[1] - G, va = sa.b[0] - F, wa = sa.b[1] - G, xa = u * sa.L;
H += xa * (ua * ua + ua * wa + wa * wa) / 3 + K * sa.c * sa.c * sa.L * u * u * u / 12;
I += xa * (ta * ta + ta * va + va * va) / 3 + K * sa.s * sa.s * sa.L * u * u * u / 12;
J += xa * (2 * ta * ua + 2 * va * wa + ta * wa + va * ua) / 6 - K * sa.c * sa.s * sa.L * u * u * u / 12;
});
var L = 0.5 * Math.atan2(-2 * J, H - I);
var M = (H + I) / 2, N = Math.sqrt(e((H - I) / 2) + J * J);
var O = M + N, P = M - N;
var Q = M + (H - I) / 2 * Math.cos(2 * L) - J * Math.sin(2 * L);
if (Q < M) L += b / 2;
var R = [0];
for (var S = 0; S < x.length; S++) {
var T = x[S], U = T.a[0] - F, V = T.a[1] - G, W = T.b[0] - F, X = T.b[1] - G;
R.push(R[S] + (U * X - W * V));
}
var Y = 0, Z = 0, _ = 0;
x.forEach(function (sa, ta) {
var ua = sa.a[0] - F, va = sa.a[1] - G, wa = sa.b[0] - F, xa = sa.b[1] - G, ya = R[ta], za = R[ta + 1], Aa = u * sa.L;
Y += Aa * (ya + za) / 2;
Z += Aa * (2 * ya * va + 2 * za * xa + ya * xa + za * va) / 6;
_ += Aa * (2 * ya * ua + 2 * za * wa + ya * wa + za * ua) / 6;
});
var $ = H * I - J * J;
var aa = (I * Z - J * _) / $, ba = (J * Z - H * _) / $;
var ca = [], da = 0;
for (var ea = 0; ea < w.length; ea++) { }
var fa = [x[0].a].concat(x.map(function (sa) { return sa.b; }));
fa.forEach(function (sa, ta) { ca.push(R[ta] - aa * (sa[1] - G) + ba * (sa[0] - F)); });
x.forEach(function (sa, ta) { da += u * sa.L * (ca[ta] + ca[ta + 1]) / 2; });
var ga = -da / C, ha = 0;
x.forEach(function (sa, ta) { var ua = ca[ta] + ga, va = ca[ta + 1] + ga; ha += u * sa.L * (ua * ua + ua * va + va * va) / 3; });
var ia = 0; x.forEach(function (sa) { ia += sa.L * u * u * u / 3; });
var ja = 1e18, ka = -1e18, la = 1e18, ma = -1e18;
x.forEach(function (sa) {
[sa.a, sa.b].forEach(function (ta) {
var ua = -sa.s * u / 2, va = sa.c * u / 2;
[[ta[0] + ua, ta[1] + va], [ta[0] - ua, ta[1] - va]].forEach(function (wa) {
if (wa[0] < ja) ja = wa[0]; if (wa[0] > ka) ka = wa[0];
if (wa[1] < la) la = wa[1]; if (wa[1] > ma) ma = wa[1];
});
});
});
var na = 0, oa = 0, pa = [0.5 - 0.5 / Math.sqrt(3), 0.5 + 0.5 / Math.sqrt(3)];
x.forEach(function (sa) {
pa.forEach(function (ta) {
var ua = sa.a[0] + (sa.b[0] - sa.a[0]) * ta - F, va = sa.a[1] + (sa.b[1] - sa.a[1]) * ta - G, wa = u * sa.L / 2;
na += va * (ua * ua + va * va) * wa; oa += ua * (ua * ua + va * va) * wa;
});
});
var qa = Math.sqrt(H / C), ra = Math.sqrt(I / C);
return {
A: C, xc: F, yc: G, Ix: H, Iy: I, Ixy: J,
I1: O, I2: P, angulo: L, r1: Math.sqrt(O / C), r2: Math.sqrt(P / C),
rx: qa, ry: ra,
Wx: H / Math.max(ma - G, G - la), Wy: I / Math.max(ka - F, F - ja),
Wxs: H / (ma - G), Wxi: H / (G - la), Wyd: I / (ka - F), Wye: I / (F - ja),
J: ia, Cw: ha, x0: aa, y0: ba,
r0: Math.sqrt(qa * qa + ra * ra + aa * aa + ba * ba),
betaX: na / H - 2 * ba, betaY: oa / I - 2 * aa,
caixa: { xmin: ja, xmax: ka, ymin: la, ymax: ma },
linhaMedia: fa, t: u
};
}
function g(t, u, v, w, x, y) {
var z = []; y = y || 6;
for (var A = 0; A <= y; A++) { var B = w + (x - w) * A / y; z.push([t + v * Math.cos(B), u + v * Math.sin(B)]); }
return z;
}
function h(t) {
var u = [];
t.forEach(function (v) { var w = u[u.length - 1]; if (!w || Math.abs(w[0] - v[0]) > 1e-9 || Math.abs(w[1] - v[1]) > 1e-9) u.push(v); });
return u;
}
function i(t, u) {
u = u || {};
var v = c(u.t, 0), w = c(u.bw, 0), x = c(u.bf, 0), y = c(u.D, 0), z = c(u.ri, v);
if (!(v > 0 && w > 2 * v && x > v)) return null;
var A = z + v / 2, B = (w - v) / 2, C = x - v, D = y - v / 2, E = 6, F;
var G = b / 2;
t = String(t || "").replace(/\s+/g, "");
if (t === "U") {
F = h([[C, B]].concat(g(A, B - A, A, G, b, E)).concat(g(A, -B + A, A, b, 1.5 * b, E)).concat([[C, -B]]));
} else if (t === "Ue") {
if (!(y > v)) return null;
F = h([[C, B - D]].concat(g(C - A, B - A, A, 0, G, E)).concat(g(A, B - A, A, G, b, E))
.concat(g(A, -B + A, A, b, 1.5 * b, E)).concat(g(C - A, -B + A, A, 1.5 * b, 2 * b, E)).concat([[C, -B + D]]));
} else if (t === "Z90" || t === "Z") {
var H = [], I = [];
if (y > v) H = [[C, B - D]].concat(g(C - A, B - A, A, 0, G, E)); else H = [[C, B]];
if (y > v) I = g(-C + A, -B + A, A, 1.5 * b, b, E).concat([[-C, -B + D]]); else I = [[-C, -B]];
F = h(H.concat(g(A, B - A, A, G, b, E)).concat(g(-A, -B + A, A, 0, -G, E)).concat(I));
} else if (t === "Z45") {
if (!(y > v)) return null;
var J = Math.cos(b / 4), K = y - v / 2;
F = h([[C - K * J, B - K * J]].concat([[C, B]]).concat(g(A, B - A, A, G, b, E)).concat(g(-A, -B + A, A, 0, -G, E)).concat([[-C, -B], [-C + K * J, -B + K * J]]));
} else if (t === "Cr") {
if (!(y > v)) return null;
var L = (x - v) / 2, M = w - v, N = y - v / 2;
F = h([[-L - N, 0]].concat(g(-L - A, A, A, -G, 0, E)).concat(g(-L + A, M - A, A, b, G, E))
.concat(g(L - A, M - A, A, G, 0, E)).concat(g(L + A, A, A, b, 1.5 * b, E)).concat([[L + N, 0]]));
} else if (t === "L") {
F = h([[0, w - v / 2]].concat(g(A, A, A, b, 1.5 * b, E)).concat([[x - v / 2, 0]]));
} else return null;
var O = f(F, v);
if (!O) return null;
O.tipo = t; O.bw = w; O.bf = x; O.D = y; O.ri = z;
O.planas = {
alma: w - 2 * (z + v),
mesa: t === "Cr" ? x - 2 * (z + v) : (y > v ? x - 2 * (z + v) : x - (z + v)),
enrijecedor: y > v ? y - (z + v) : 0
};
O.massa = O.A * 7850 / 1e6;
return O;
}
var j = 1 - b / 4;
var k = (10 - 3 * b) / (12 - 3 * b);
function l(t, u, v, w, x) {
t = c(t, 0); u = c(u, 0); v = c(v, 0); w = c(w, 0); x = c(x, 0);
if (!(t > 2 * w && u > v && v > 0 && w > 0)) return null;
var y = t - 2 * w, z = j * x * x, A = k * x;
var B = 2 * u * w + y * v + 4 * z;
var C = (1 / 3 - b / 16) * Math.pow(x, 4) - z * e(x - A);
var D = (u * Math.pow(t, 3) - (u - v) * Math.pow(y, 3)) / 12 + 4 * (C + z * e(y / 2 - A));
var E = 2 * w * Math.pow(u, 3) / 12 + y * Math.pow(v, 3) / 12 + 4 * (C + z * e(v / 2 + A));
var F = u * w * (t - w) + v * y * y / 4 + 4 * z * (y / 2 - A);
var G = w * u * u / 2 + y * v * v / 4 + 4 * z * (v / 2 + A);
var H = u * Math.pow(w, 3) * (1 / 3 - 0.21 * (w / u) * (1 - Math.pow(w, 4) / (12 * Math.pow(u, 4))));
var I = (t - 2 * w) * Math.pow(v, 3) / 3, J;
if (x > 0) {
var K = Math.min(v, w), L = Math.max(v, w);
var M = (K / L) * (0.15 + 0.10 * x / w);
var N = (e(w + x) + v * (x + v / 4)) / (2 * x + w);
J = 0.95 * (2 * H + I + 2 * M * Math.pow(N, 4));
} else {
J = (2 * u * Math.pow(w, 3) + (t - w) * Math.pow(v, 3)) / 3;
}
var O = t - w, P = E * O * O / 4;
var Q = Math.sqrt(D / B), R = Math.sqrt(E / B);
return {
forma: "I", d: t, bf: u, tw: v, tf: w, r: x, A: B, Ix: D, Iy: E, Wx: 2 * D / t, Wy: 2 * E / u, Zx: F, Zy: G,
rx: Q, ry: R, J: J, Cw: P, x0: 0, y0: 0, r0: Math.sqrt(Q * Q + R * R), h0: O,
h: t - 2 * w - 2 * x,
hw: y, Aw: t * v,
massa: B * 7850 / 1e6, soldado: !(x > 0)
};
}
function m(t, u, v, w) {
t = c(t, 0); u = c(u, 0); v = c(v, 0); w = c(w, 2 * v);
if (!(t > 2 * v && u > 2 * v && v > 0)) return null;
w = Math.max(0, Math.min(w, Math.min(t, u) / 2)); var x = Math.max(0, w - v);
function y(M, N, O) {
var P = (4 - b) * O * O;
var Q = M * N - P;
var R = O * O, S = b * O * O / 4, T = R - S;
var U = O / 2, V = 4 * O / (3 * b);
var W = T > 0 ? (R * U - S * V) / T : 0;
var X = O * O * O * O / 3, Y = b * Math.pow(O, 4) / 16;
var Z = X - Y;
var _ = M / 2 - O;
var $ = N * M * M * M / 12 - 4 * (Z + T * (_ * _ + 2 * _ * W));
var aa = N / 2 - O;
var ba = M * N * N * N / 12 - 4 * (Z + T * (aa * aa + 2 * aa * W));
return { A: Q, Ix: $, Iy: ba };
}
var z = y(t, u, w), A = y(t - 2 * v, u - 2 * v, x);
var B = z.A - A.A, C = z.Ix - A.Ix, D = z.Iy - A.Iy;
var E = t - v, F = u - v, G = Math.max(0, w - v / 2);
var H = E * F - (4 - b) * G * G, I = 2 * (E + F) - (8 - 2 * b) * G;
var J = 4 * H * H * v / I;
var K = u * t * t / 4 - (u - 2 * v) * e(t - 2 * v) / 4, L = t * u * u / 4 - (t - 2 * v) * e(u - 2 * v) / 4;
return { forma: "tubo-ret", h: t, b: u, t: v, ro: w, A: B, Ix: C, Iy: D, Wx: 2 * C / t, Wy: 2 * D / u, Zx: K, Zy: L,
rx: Math.sqrt(C / B), ry: Math.sqrt(D / B), J: J, Cw: 0, x0: 0, y0: 0, r0: Math.sqrt((C + D) / B),
hPlana: t - 2 * w, bPlana: u - 2 * w, Aw: 2 * (t - 2 * v) * v, massa: B * 7850 / 1e6 };
}
function n(t, u) {
t = c(t, 0); u = c(u, 0); if (!(t > 2 * u && u > 0)) return null;
var v = t - 2 * u, w = b * (t * t - v * v) / 4, x = b * (Math.pow(t, 4) - Math.pow(v, 4)) / 64;
return { forma: "tubo-circ", D: t, t: u, A: w, Ix: x, Iy: x, Wx: 2 * x / t, Wy: 2 * x / t, Zx: (t * t * t - v * v * v) / 6, Zy: (t * t * t - v * v * v) / 6,
rx: Math.sqrt(x / w), ry: Math.sqrt(x / w), J: 2 * x, Cw: 0, x0: 0, y0: 0, r0: Math.sqrt(2 * x / w), Aw: w / 2, massa: w * 7850 / 1e6 };
}
function o(t) {
t = c(t, 0); if (!(t > 0)) return null;
var u = b * t * t / 4, v = b * Math.pow(t, 4) / 64;
return { forma: "circ", d: t, A: u, Ix: v, Iy: v, Wx: 2 * v / t, Wy: 2 * v / t, Zx: t * t * t / 6, Zy: t * t * t / 6,
rx: t / 4, ry: t / 4, J: 2 * v, Cw: 0, x0: 0, y0: 0, r0: t / Math.sqrt(8), massa: u * 7850 / 1e6,
Abe: 0.75 * u };
}
function p(t, u, v) {
t = c(t, 0); u = c(u, t); v = c(v, 0);
if (!(t > v && u > v && v > 0)) return null;
var w = f([[v / 2, t], [v / 2, v / 2], [u, v / 2]], v);
if (!w) return null;
w.forma = "L"; w.a = t; w.b = u;
w.rz = w.r2;
w.massa = w.A * 7850 / 1e6;
return w;
}
function q(t, u, v, w, x) {
t = c(t, 0); u = c(u, 0); v = c(v, 0); w = c(w, 0); x = c(x, 0);
if (!(t > 2 * w && u > v)) return null;
var y = t - w, z = u - v / 2;
var A = f([[u, y / 2], [v / 2, y / 2], [v / 2, -y / 2], [u, -y / 2]], 1);
var B = y * v, C = z * w, D = B + 2 * C;
var E = (2 * C * (v / 2 + z / 2) + B * (v / 2)) / D;
var F = v * Math.pow(y, 3) / 12 + 2 * C * e(y / 2) + 2 * z * Math.pow(w, 3) / 12;
var G = y * Math.pow(v, 3) / 12 + B * e(E - v / 2) + 2 * (w * Math.pow(z, 3) / 12 + C * e(v / 2 + z / 2 - E));
var H = 3 * z * z * w / (6 * z * w + y * v);
var I = w * Math.pow(z, 3) * y * y / 12 * (3 * z * w + 2 * y * v) / (6 * z * w + y * v);
var J = (2 * z * Math.pow(w, 3) + y * Math.pow(v, 3)) / 3;
var K = -(H + (E - v / 2));
var L = Math.sqrt(F / D), M = Math.sqrt(G / D);
A = { forma: "U", d: t, bf: u, tw: v, tf: w, A: D, Ix: F, Iy: G, xg: E, Wx: 2 * F / t, Wy: G / Math.max(E, u - E),
rx: L, ry: M, J: J, Cw: I, x0: K, y0: 0, r0: Math.sqrt(L * L + M * M + K * K), e0: H, Aw: t * v, massa: D * 7850 / 1e6,
h: t - 2 * w - 2 * x, hw: t - 2 * w };
return A;
}
function r(t, u) {
if (!t) return null;
u = u || t.forma;
var v = null, w = {};
if (u === "I") v = l(t.d, t.bf, t.tw, t.tf, c(t.r, 0));
else if (u === "U") v = q(t.d, t.bf, t.tw, t.tf, c(t.r, 0));
else if (u === "L") v = p(c(t.a, t.d), c(t.b, t.bf), t.t);
else if (u === "2L") {
v = { forma: "2L", a: t.a, b: t.b, t: t.t, e: t.e, A: t.A, Ix: t.Ix, Iy: t.Iy, Wx: t.Wx, Wy: t.Wy, rx: t.rx, ry: t.ry, rz1: t.rz1, xc: t.xc, yc: t.yc, J: t.J, Cw: 0, x0: 0, y0: t.y0, massa: t.massa, simples: t.simples };
}
else if (u === "tubo-ret") v = m(t.h, t.b, c(t.t, t.tn), c(t.ro, 2 * c(t.t, t.tn)));
else if (u === "tubo-circ") v = n(t.D, c(t.t, t.tn));
else if (u === "circ") v = o(t.d);
else if (/^(U|Ue|Z90|Z45|Z|Cr|L)$/.test(t.tipoFrio || "")) v = i(t.tipoFrio, t);
if (!v) return null;
var x = {}; Object.keys(v).forEach(function (y) { x[y] = v[y]; w[y] = "geometria"; });
["A", "Ix", "Iy", "Wx", "Wy", "Zx", "Zy", "J", "Cw", "rx", "ry", "rz", "x0"].forEach(function (y) {
if (d(t[y]) && t[y] > 0) { x[y] = t[y]; w[y] = "catálogo"; }
});
if (d(t.massa) && t.massa > 0) { x.massa = t.massa; w.massa = "catálogo"; }
if (!(d(t.rx) && t.rx > 0) && x.A > 0) x.rx = Math.sqrt(x.Ix / x.A);
if (!(d(t.ry) && t.ry > 0) && x.A > 0) x.ry = Math.sqrt(x.Iy / x.A);
if (u === "2L") { x.Cw = 0; x.x0 = 0; x.y0 = c(t.y0, 0); w.Cw = "adotado 0 (a favor)"; }
if (u === "I" && !(d(t.Cw) && t.Cw > 0)) { x.Cw = x.Iy * e(x.d - x.tf) / 4; w.Cw = "geometria (Iy·h0²/4, Iy do catálogo)"; }
x.r0 = Math.sqrt(x.rx * x.rx + x.ry * x.ry + e(c(x.x0, 0)) + e(c(x.y0, 0)));
x.origem = w; x.forma = u; x.nome = t.nome || t.designacao || "";
return x;
}
var s = { paredeFina: f, formadoFrio: i, perfilI: l, perfilU: q, cantoneira: p,
tuboRet: m, tuboCirc: n, barraRedonda: o, dePerfil: r };
a.AcoSecao = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
