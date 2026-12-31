/*RA:81d4b695a39e7cf827975e7d390c4c23:8f6cd56098376269781ff7a27f65a79f*/
(function (a) {
"use strict";
var b = { tinta: "#1f2328", cinza: "#6b7280", fio: "#b8bec6", pend: "#c00000" };
var c = 1.3, d = 1.34;
function e(o) { return Array.isArray(o) ? o : []; }
function f(o) { return o == null ? "" : String(o); }
function g(o, p, q, r, s, t) {
t = t || {}; var u = { al: t.al, meio: true, peso: t.forte ? 0.7 : 0, cor: t.cor || b.tinta, attr: (t.attr || "") + ' data-cam="' + (t.cor === b.pend ? "ELE-PEND" : "ELE-TEXTO") + '"' };
return o.texto(p, q, r, s, u);
}
function h(o, p, q, r, s) { o.linha(p, r, q, r, s, ' data-cam="' + s + '"'); }
function i(o) { return /^0(,0+)?(\s*(W|VA|A|m|un|%))?$/.test(o); }
function j(o, p, q, r) { return o.largTexto(p, q) * (r ? 1.09 : 1.02); }
function k(o, p, q, r, s) {
var t = []; f(p).split("\n").forEach(function (u) { o.quebrar(u, q, r / (s ? 1.09 : 1.02)).forEach(function (v) { t.push(v); }); });
return t.length ? t : [""];
}
function l(o, p, q) {
var r = p.cols, s = r.every(function (B) { return !(B.w > 1); }), t = p.w;
var u = r.map(function (B) { return s ? B.w * t : B.w; });
if (!s) t = u.reduce(function (B, C) { return B + C; }, 0);
var v = r.map(function (B, C) {
var D = 0;
(f(B.t) + " " + f(B.un)).split(/\s+/).forEach(function (E) { if (E) D = Math.max(D, j(o, E, q, true) + (B.marca ? 2.2 : 0)); });
e(p.linhas).forEach(function (E) { if (E.sub != null) return; f(E.c[C]).split(/\s+/).forEach(function (F) { if (F) D = Math.max(D, j(o, F, q, E.total)); }); });
return D + 2 * c + 0.3;
});
var w = 0; u.forEach(function (B, C) { if (B < v[C]) { w += v[C] - B; u[C] = v[C]; } });
var x = 0;
while (w > 0.01 && x++ < 40) {
var y = -1, z = 0;
r.forEach(function (B, C) { var D = u[C] - v[C]; if (B.al === "E" && D > z) { z = D; y = C; } });
if (y < 0) r.forEach(function (B, C) { var D = u[C] - v[C]; if (D > z) { z = D; y = C; } });
if (y < 0) break;
var A = Math.min(z, w); u[y] -= A; w -= A;
}
return u;
}
function m(o, p, q, r, s) {
var t = s.h || 2.2, u = t * d, v = s.cam || "ELE-TAB-FIO", w = s.cols, x = l(p, s, t), y = [q], z;
for (z = 0; z < x.length; z++) y.push(y[z] + x[z]);
var A = y[y.length - 1];
function B(J, K, L) { return J === "D" || J === "V" ? y[L + 1] - c : J === "C" ? (y[K] + y[L + 1]) / 2 : y[K] + c; }
function C(J) { return J === "D" || J === "V" ? "D" : J === "C" ? "C" : "E"; }
if (s.titulo) {
k(p, s.titulo, 3.0, A - q, true).forEach(function (J, K) { g(o, q, r + 2.1 + K * 4, J, 3.0, { forte: true }); if (K) r += 4; });
r += 5.0; h(o, q, A, r, "ELE-TAB-FORTE"); r += 0.6;
}
if (e(s.grupos).length) {
s.grupos.forEach(function (J) {
g(o, (y[J.de] + y[J.ate + 1]) / 2, r + 2.2, J.t, t, { al: "C", forte: true });
h(o, y[J.de] + 0.8, y[J.ate + 1] - 0.8, r + 4.2, v);
});
r += 4.4;
}
if (w.some(function (J) { return J.t || J.un; })) {
var D = w.map(function (J, K) { return J.t ? k(p, J.t, t, x[K] - 2 * c - (J.marca ? 2.2 : 0), true) : []; });
var E = Math.max.apply(null, D.map(function (J) { return J.length; }).concat([1])), F = w.some(function (J) { return J.un; });
var G = E * u + (F ? 2.0 * d : 0) + 1.4, H = r + G - 0.7;
w.forEach(function (J, K) {
var L = B(J.al, K, K), M = C(J.al), N = H - (F ? 2.0 * d : 0);
D[K].forEach(function (Q, R) { g(o, L, N - u / 2 - (D[K].length - 1 - R) * u, Q, t, { al: M, forte: true }); });
if (J.un) g(o, L, H - 2.0 * d / 2, J.un, 2.0, { al: M, cor: b.cinza });
if (J.marca && D[K].length) {
var O = j(p, D[K][0], t, true), P = M === "D" ? L - O - 1.3 : M === "C" ? L - O / 2 - 1.3 : L - 0.4;
o.ponto(P, N - u / 2 - (D[K].length - 1) * u, 0.75, J.marca);
}
});
r += G; h(o, q, A, r, "ELE-TAB-FORTE");
}
var I = w.map(function (J, K) {
if (J.al !== "V") return 0; var L = 0;
e(s.linhas).forEach(function (M) { if (M.sub != null) return; var N = f(M.c[K]), O = N.indexOf(","); if (O >= 0) L = Math.max(L, p.largTexto(N.slice(O), t)); });
return L;
});
e(s.linhas).forEach(function (J, K) {
if (J.sub != null) {
var L = k(p, J.sub, t, A - q - 2 * c, true), M = L.length * u + 2.2;
L.forEach(function (Q, R) { g(o, q + c, r + 1.5 + u / 2 + R * u, Q, t, { forte: true }); });
r += M; h(o, q, A, r, v); return;
}
if (J.total && K) h(o, q, A, r, "ELE-TAB-FORTE");
var N = w.map(function (Q, R) {
var S = f(J.c[R]); if (Q.al && Q.al !== "E" && i(S)) S = "-";
return S === "" ? [] : k(p, S, t, x[R] - 2 * c + 0.2, J.total);
});
var O = Math.max.apply(null, N.map(function (Q) { return Q.length; }).concat([1])), P = O * u + 1.3;
if (J.marca) o.ponto(y[0] + c + 0.8, r + P / 2, 0.8, J.marca);
N.forEach(function (Q, R) {
var S = w[R], T = B(S.al, R, R), U = C(S.al), V = J.pend && J.pend[R];
if (J.marca && !R) T += 2.6;
Q.forEach(function (W, X) {
var Y = T;
if (S.al === "V") { var Z = W.indexOf(","); Y = T - (I[R] - (Z >= 0 ? p.largTexto(W.slice(Z), t) : 0)); }
g(o, Y, r + P / 2 + (X - (Q.length - 1) / 2) * u, W, t, { al: U, forte: J.total, cor: V ? b.pend : J.cor, attr: X ? "" : J.attr });
});
});
r += P;
if (!J.total) h(o, q, A, r, v); else h(o, q, A, r, "ELE-TAB-FORTE");
});
return r;
}
var n = { VERSAO: 1, desenhar: m, larguras: l, COR: b, PADX: c };
a.EleTabela = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
