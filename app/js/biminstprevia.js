/*RA:79fc37be4ea00bd15510928a329d03bc:fe950a8fd4ac85f9fe179c939247a0e0*/
(function (a) {
"use strict";
var b = { grade: 200, maxTri: 150000, maxSilhueta: 24000, maxLinhas: 5000, quina: 1e-4, guarda: 60 };
function c(r) { return Math.round(r * 1e4) / 1e4; }
function d(r) { return Array.isArray(r) || (r && typeof r.length === "number") ? r : []; }
function e(r) {
function s(x, y, z) { return r({ x: x, y: y, z: z }); }
var t = s(0, 0, 0), u = s(1, 0, 0), v = s(0, 1, 0), w = s(0, 0, 1); if (!t || !u || !v || !w) return null;
return { ax: u.x - t.x, ay: u.y - t.y, bx: v.x - t.x, by: v.y - t.y, cx: w.x - t.x, cy: w.y - t.y };
}
function f(r) { var s = r({ x: 0, y: 0, z: 0 }); return { a: r({ x: 1, y: 0, z: 0 }) - s, b: r({ x: 0, y: 1, z: 0 }) - s, c: r({ x: 0, y: 0, z: 1 }) - s }; }
function g(r) {
var s = d(r && r.tri), t = d(r && r.seg), u = d(r && r.fixas), v = e(r.proj), w = f(r.fundo), x = Math.floor(s.length / 9), y, z;
if (!v || (!x && !t.length && !u.length) || x > b.maxTri) return null;
var A = x * 3, B = new Float64Array(A), C = new Float64Array(A), D = new Float64Array(A), E = Infinity, F = Infinity, G = -Infinity, H = -Infinity;
function I(ta, ua) { if (ta < E) E = ta; if (ta > G) G = ta; if (ua < F) F = ua; if (ua > H) H = ua; }
for (y = 0; y < A; y++) { var J = s[y * 3], K = s[y * 3 + 1], L = s[y * 3 + 2]; B[y] = J * v.ax + K * v.bx + L * v.cx; C[y] = J * v.ay + K * v.by + L * v.cy; D[y] = J * w.a + K * w.b + L * w.c; I(B[y], C[y]); }
var M = []; for (y = 0; y + 5 < t.length; y += 6) { var N = []; for (z = 0; z < 6; z += 3) N.push(t[y + z] * v.ax + t[y + z + 1] * v.bx + t[y + z + 2] * v.cx, t[y + z] * v.ay + t[y + z + 1] * v.by + t[y + z + 2] * v.cy, t[y + z] * w.a + t[y + z + 1] * w.b + t[y + z + 2] * w.c); M.push(N); if (!x) { I(N[0], N[1]); I(N[3], N[4]); } }
for (y = 0; y + 3 < u.length; y += 4) for (z = 0; z < 4; z += 2) I(u[y + z] * v.ax + u[y + z + 1] * v.cx, u[y + z] * v.ay + u[y + z + 1] * v.cy);
if (!(G >= E)) return null;
var O = Math.max(G - E, H - F, 1e-3), P = O / b.grade, Q = Math.max(1, Math.ceil((G - E) / P)), R = Math.max(1, Math.ceil((H - F) / P)), S = new Float32Array(Q * R).fill(Infinity);
for (y = 0; y < x; y++) {
var T = y * 3, U = T + 1, V = T + 2, W = (B[T] - E) / P, X = (C[T] - F) / P, Y = (B[U] - E) / P, Z = (C[U] - F) / P, _ = (B[V] - E) / P, $ = (C[V] - F) / P, aa = (Y - W) * ($ - X) - (Z - X) * (_ - W);
if (Math.abs(aa) < 1e-9) continue;
var ba = Math.max(0, Math.floor(Math.min(W, Y, _) - 0.5)), ca = Math.min(Q - 1, Math.ceil(Math.max(W, Y, _))), da = Math.max(0, Math.floor(Math.min(X, Z, $) - 0.5)), ea = Math.min(R - 1, Math.ceil(Math.max(X, Z, $)));
for (var fa = da; fa <= ea; fa++) for (var ga = ba; ga <= ca; ga++) {
var ha = ga + 0.5, ia = fa + 0.5, ja = ((Y - ha) * ($ - ia) - (Z - ia) * (_ - ha)) / aa, ka = ((_ - ha) * (X - ia) - ($ - ia) * (W - ha)) / aa, la = 1 - ja - ka; if (ja < -0.02 || ka < -0.02 || la < -0.02) continue;
var ma = ja * D[T] + ka * D[U] + la * D[V]; if (ma < S[fa * Q + ga]) S[fa * Q + ga] = ma;
}
}
var na = h(S, Q, R, P, E, F), oa = [], pa = {};
if (x && x <= b.maxSilhueta && !u.length) M = M.concat(i(s, B, C, D, x));
var qa = P * 2.5;
function ra(ta, ua, va) {
var wa = Math.floor((ta - E) / P), xa = Math.floor((ua - F) / P), ya = -Infinity;
for (var za = xa - 1; za <= xa + 1; za++) for (var Aa = wa - 1; Aa <= wa + 1; Aa++) { var Ba = Aa < 0 || za < 0 || Aa >= Q || za >= R ? Infinity : S[za * Q + Aa]; if (Ba > ya) ya = Ba; }
return va > ya + qa;
}
function sa(ta, ua, va, wa) {
var xa = Math.hypot(va - ta, wa - ua); if (xa < P * 0.6) return;
var ya = Math.round(ta / P * 2) + "," + Math.round(ua / P * 2), za = Math.round(va / P * 2) + "," + Math.round(wa / P * 2), Aa = ya < za ? ya + "|" + za : za + "|" + ya; if (pa[Aa]) return; pa[Aa] = 1; oa.push([xa, ta, ua, va, wa]);
}
M.forEach(function (ta) {
if (!x) { sa(ta[0], ta[1], ta[3], ta[4]); return; }
var ua = Math.max(1, Math.min(60, Math.ceil(Math.hypot(ta[3] - ta[0], ta[4] - ta[1]) / P))), va = null, wa;
for (var xa = 0; xa <= ua; xa++) {
wa = (Math.min(xa, ua - 1) + 0.5) / ua; var ya = xa < ua && !ra(ta[0] + (ta[3] - ta[0]) * wa, ta[1] + (ta[4] - ta[1]) * wa, ta[2] + (ta[5] - ta[2]) * wa);
if (ya && va == null) va = xa / ua; else if (!ya && va != null) { var za = xa / ua; sa(ta[0] + (ta[3] - ta[0]) * va, ta[1] + (ta[4] - ta[1]) * va, ta[0] + (ta[3] - ta[0]) * za, ta[1] + (ta[4] - ta[1]) * za); va = null; }
}
});
for (y = 0; y + 3 < u.length; y += 4) sa(u[y] * v.ax + u[y + 1] * v.cx, u[y] * v.ay + u[y + 1] * v.cy, u[y + 2] * v.ax + u[y + 3] * v.cx, u[y + 2] * v.ay + u[y + 3] * v.cy);
if (oa.length > b.maxLinhas) { oa.sort(function (ta, ua) { return ua[0] - ta[0]; }); oa.length = b.maxLinhas; }
return { mancha: na, linhas: oa.map(function (ta) { return "M" + c(ta[1]) + " " + c(ta[2]) + "L" + c(ta[3]) + " " + c(ta[4]); }).join(""), x0: c(E), y0: c(F), x1: c(G), y1: c(H), n: oa.length };
}
function h(r, s, t, u, v, w) {
var x = [], y = {}, z, A;
for (z = 0; z <= t; z++) {
var B = {}; if (z < t) { A = 0; while (A < s) { if (r[z * s + A] === Infinity) { A++; continue; } var C = A; while (A < s && r[z * s + A] !== Infinity) A++; B[C + "|" + A] = [C, A, z]; } }
Object.keys(y).forEach(function (D) { if (B[D]) { B[D][2] = y[D][2]; return; } var E = y[D]; x.push("M" + c(v + E[0] * u) + " " + c(w + E[2] * u) + "H" + c(v + E[1] * u) + "V" + c(w + z * u) + "H" + c(v + E[0] * u) + "Z"); });
y = B;
}
return x.join("");
}
function i(r, s, t, u, v) {
var w = new Map(), x = new Map(), y = new Int32Array(v * 3), z, A, B = 1 / b.quina, C = [];
for (z = 0; z < v * 3; z++) { var D = Math.round(r[z * 3] * B) + "," + Math.round(r[z * 3 + 1] * B) + "," + Math.round(r[z * 3 + 2] * B), E = w.get(D); if (E === undefined) { E = w.size; w.set(D, E); } y[z] = E; }
var F = w.size;
for (z = 0; z < v; z++) {
var G = z * 3, H = (s[G + 1] - s[G]) * (t[G + 2] - t[G]) - (t[G + 1] - t[G]) * (s[G + 2] - s[G]); if (Math.abs(H) < 1e-12) continue;
for (A = 0; A < 3; A++) {
var I = G + A, J = G + (A + 1) % 3, K = y[I], L = y[J]; if (K === L) continue;
var M = K < L ? K * F + L : L * F + K, N = x.get(M); if (!N) x.set(M, { p: I, r: J, s: H, n: 1 }); else { N.n++; if (N.s * H < 0) N.troca = true; }
}
}
x.forEach(function (O) { if (O.troca) C.push([s[O.p], t[O.p], u[O.p], s[O.r], t[O.r], u[O.r]]); });
return C;
}
function j(r, s, t) {
var u = [], v = [], w = null; if (!r) return null;
d(r.children).forEach(function (x) { if (t && x.userData && (x.userData.fimpPlanta || x.userData.mobPlanta)) w = x.userData.fimpPlanta || x.userData.mobPlanta; });
r.traverse(function (x) {
if (!x.isMesh || !x.geometry || !x.geometry.attributes || !x.geometry.attributes.position) return;
x.updateMatrix(); var y = x.matrix.elements, z = x.geometry.attributes.position.array, A = x.geometry.index ? x.geometry.index.array : null, B = A ? A.length : z.length / 3, C, D;
function E(G, H, I, J) { G.push(y[0] * H + y[4] * I + y[8] * J + y[12], y[1] * H + y[5] * I + y[9] * J + y[13], y[2] * H + y[6] * I + y[10] * J + y[14]); }
for (C = 0; C < B; C++) { D = (A ? A[C] : C) * 3; E(u, z[D], z[D + 1], z[D + 2]); }
if (!w && s) { var F = s(x.geometry) || []; for (C = 0; C + 2 < F.length; C += 3) E(v, F[C], F[C + 1], F[C + 2]); }
});
return { tri: u, seg: v, fixas: w };
}
var k = {}, l = [];
function m(r, s) {
if (Object.prototype.hasOwnProperty.call(k, r)) return k[r];
var t = null; try { t = s(); } catch (u) { t = null; }
k[r] = t; l.push(r); if (l.length > b.guarda) delete k[l.shift()];
return t;
}
function n(r, s, t, u) {
var v = 5 * u, w = 30 * u, x = 9 * u, y = 5 * u, z = { x: s.x + t.x * v, y: s.y + t.y * v }, A = { x: s.x + t.x * w, y: s.y + t.y * w }, B = r === "entrada", C = B ? z : A, D = B ? 1 : -1;
var E = { x: C.x + t.x * x * D, y: C.y + t.y * x * D };
return { corpo: "M" + c(B ? A.x : z.x) + " " + c(B ? A.y : z.y) + "L" + c(E.x) + " " + c(E.y),
ponta: "M" + c(C.x) + " " + c(C.y) + "L" + c(E.x - t.y * y) + " " + c(E.y + t.x * y) + "L" + c(E.x + t.y * y) + " " + c(E.y - t.x * y) + "Z",
texto: { x: c(s.x + t.x * (w + 7 * u)), y: c(s.y + t.y * (w + 12 * u) + 4 * u), ancora: t.x > 0.5 ? "start" : (t.x < -0.5 ? "end" : "middle") } };
}
var o = { entrada: { rotulo: "Entrada", cor: "#16a34a" }, saida: { rotulo: "Saída", cor: "#ea580c" } };
function p(r, s) {
var t = d(r), u = {}; t.forEach(function (y) { if (!y || y.opcional) return; var z = u[y.sistema] = u[y.sistema] || { e: 0, s: 0 }; if (y.papel === "entrada") z.e++; else if (y.papel === "saida") z.s++; });
var v = Math.cos(s.rotY), w = Math.sin(s.rotY), x = t.filter(function (y) { return y && !y.opcional && u[y.sistema].e && u[y.sistema].s && (y.papel === "entrada" || y.papel === "saida"); });
if (!x.length || x.length > 6) return [];
return x.map(function (y) {
var z = Number(y.x) || 0, A = Number(y.y) || 0, B = Number(y.z) || 0, C = y.dir && isFinite(y.dir.x) ? y.dir : { x: z, y: 0, z: B }, D = Math.sqrt(C.x * C.x + (C.y || 0) * (C.y || 0) + C.z * C.z);
if (D < 0.01) { C = { x: 0, y: A < 0 ? -1 : 1, z: 0 }; D = 1; }
return { papel: y.papel, x: s.x + z * v + B * w, y: s.y + A, z: s.z - z * w + B * v, d: { x: (C.x * v + C.z * w) / D, y: (C.y || 0) / D, z: (-C.x * w + C.z * v) / D }, ligado: null };
});
}
var q = { VERSAO: 1, GEO: b, PAPEL: o, desenho: g, doGrupo: j, guardado: m, limparGuarda: function () { k = {}; l = []; }, seta: n, bocasDaFamilia: p };
a.BimInstPrevia = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
