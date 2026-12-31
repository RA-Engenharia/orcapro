/*RA:433e1460e60ab58f9a746346dbcfeb46:2c96c5bf7300455ad385b2248ca20755*/
(function (a) {
"use strict";
function b(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require(M); } catch (N) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimMetalFab", "./metalfab.js"); }
function e(L, M) { if (L == null || L === "") return M; var N = Number(String(L).replace(",", ".")); return isFinite(N) ? N : M; }
function f(L) { return Array.isArray(L) ? L : []; }
function g(L) { return L == null ? "" : String(L); }
function h(L) { return Math.round(L * 10) / 10; }
function i(L) { return Math.round(L * 100) / 100; }
function j(L) { return Math.round(L * 1000) / 1000; }
function k(L) { return Math.round(L * 1e6) / 1e6; }
function l(L, M) { M = M == null ? 2 : M; return (Math.round(e(L, 0) * Math.pow(10, M)) / Math.pow(10, M)).toFixed(M).replace(".", ","); }
var m = 1e-9;
var n = 0.33;
var o = [[0.5, 0.25], [0.75, 0.29], [1, 0.33], [1.5, 0.37], [2, 0.40], [3, 0.44], [4, 0.48], [5, 0.50]];
var p = "DIN 6935 (fator de correção k = 0,65 + 0,5·log(ri/t) para ri/t ≤ 5; K = k/2) — valor de partida";
var q = { kModo: "padrao", k: n, tabela: null };
function r(L, M) {
M = f(M).length ? M : o;
if (!(L > 0)) return M[0][1];
if (L <= M[0][0]) return M[0][1];
for (var N = 1; N < M.length; N++) {
if (L <= M[N][0] + m) { var O = M[N - 1], P = M[N]; return j(O[1] + (P[1] - O[1]) * (L - O[0]) / (P[0] - O[0])); }
}
return M[M.length - 1][1];
}
function s(L, M, N) {
N = N || q;
var O = N.kModo || "padrao", P = e(M, 0) / Math.max(e(L, 1), m);
if (O === "manual" && e(N.k, 0) > 0 && e(N.k, 0) <= 0.5) return { K: j(e(N.k, 0)), modo: "manual", fonte: "informado (dobradeira)", conferir: false, rt: i(P) };
if (O === "tabela") return { K: r(P, N.tabela), modo: "tabela", fonte: p, conferir: true, rt: i(P) };
return { K: n, modo: "padrao", fonte: "valor de partida", conferir: true, rt: i(P) };
}
function t(L, M) { return [L[0] - M[0], L[1] - M[1]]; }
function u(L) { return Math.sqrt(L[0] * L[0] + L[1] * L[1]); }
function v(L) { var M = u(L); return M > m ? [L[0] / M, L[1] / M] : [1, 0]; }
function w(L) { return f(L && L.pts).map(function (M) { return Array.isArray(M) ? [e(M[0], 0), e(M[1], 0)] : [e(M.x, 0), e(M.y, 0)]; }); }
function x(L, M, N) {
var O = [];
L.forEach(function (da) { if (!O.length || u(t(da, O[O.length - 1])) > 1e-9) O.push(da); });
if (O.length < 2) return { ok: false, erro: "A chapa dobrada precisa de pelo menos 2 pontos na polilinha." };
if (!(M > 0)) return { ok: false, erro: "Espessura da chapa maior que zero." };
if (!(N >= 0)) return { ok: false, erro: "Raio interno não pode ser negativo." };
var P = N + M / 2, Q = [], R = [], S = [0], T = [0];
for (var U = 0; U + 1 < O.length; U++) { var V = t(O[U + 1], O[U]); Q.push(v(V)); R.push(u(V)); }
for (var W = 1; W < O.length - 1; W++) {
var X = Q[W - 1], Y = Q[W], Z = X[0] * Y[1] - X[1] * Y[0], _ = X[0] * Y[0] + X[1] * Y[1], $ = Math.atan2(Z, _);
if (Math.abs($) > Math.PI - 1e-3) return { ok: false, erro: "Dobra de 180° (bainha) não é planificada aqui." };
S.push($); T.push(Math.abs($) < 1e-7 ? 0 : P * Math.tan(Math.abs($) / 2));
}
S.push(0); T.push(0);
var aa = [];
for (var ba = 0; ba < R.length; ba++) {
var ca = R[ba] - T[ba] - T[ba + 1];
if (ca < -1e-9) return { ok: false, erro: "Aba " + (ba + 1) + " curta demais para o raio (sobra " + l(ca * 1000, 1) + " mm): aumente a aba ou diminua o raio." };
aa.push(Math.max(0, ca));
}
return { ok: true, P: O, U: Q, L: R, theta: S, setback: T, retos: aa, rm: P };
}
function y(L, M) {
M = M || 6;
var N = [], O = L.P, P = L.U;
function Q(da) { return [-da[1], da[0]]; }
N.push({ p: O[0], n: Q(P[0]) });
for (var R = 1; R < O.length - 1; R++) {
var S = L.theta[R], T = L.setback[R], U = P[R - 1], V = P[R];
if (Math.abs(S) < 1e-7) { N.push({ p: O[R], n: Q(V) }); continue; }
var W = [O[R][0] - U[0] * T, O[R][1] - U[1] * T], X = Q(U), Y = S > 0 ? 1 : -1;
var Z = [W[0] + X[0] * L.rm * Y, W[1] + X[1] * L.rm * Y], _ = Math.atan2(W[1] - Z[1], W[0] - Z[0]);
for (var $ = 0; $ <= M; $++) {
var aa = _ + S * $ / M, ba = [Z[0] + L.rm * Math.cos(aa), Z[1] + L.rm * Math.sin(aa)], ca = [Math.cos(aa), Math.sin(aa)];
N.push({ p: ba, n: Y > 0 ? [-ca[0], -ca[1]] : ca });
}
}
N.push({ p: O[O.length - 1], n: Q(P[P.length - 1]) });
return N.filter(function (da, ea) { return ea === 0 || u(t(da.p, N[ea - 1].p)) > 1e-12; });
}
function z(L) {
var M = e(L && L.t, 0), N = e(L && L.ri, 0), O = x(w(L), M, N);
if (!O.ok) return { ok: false, motivo: "Chapa dobrada: " + O.erro };
var P = y(O, 6), Q = P.map(function (ea) { return [ea.p[0] + ea.n[0] * M / 2, ea.p[1] + ea.n[1] * M / 2]; }), R = P.map(function (ea) { return [ea.p[0] - ea.n[0] * M / 2, ea.p[1] - ea.n[1] * M / 2]; });
var S = Q.concat(R.reverse());
var T = S.map(function (ea) { return ea[0]; }), U = S.map(function (ea) { return ea[1]; }), V = Math.min.apply(null, T), W = Math.max.apply(null, T), X = Math.min.apply(null, U), Y = Math.max.apply(null, U);
var Z = (V + W) / 2, _ = (X + Y) / 2;
S = S.map(function (ea) { return [k(ea[0] - Z), k(ea[1] - _)]; });
var $ = 0, aa = 0;
for (var ba = 0; ba < S.length; ba++) { var ca = S[ba], da = S[(ba + 1) % S.length]; $ += ca[0] * da[1] - da[0] * ca[1]; aa += u(t(da, ca)); }
if ($ < 0) S.reverse();
return { ok: true, forma: "dobrada", contorno: S, furos: [], area: Math.abs($) / 2, perimetro: aa, larg: W - V, alt: Y - X, centro: [Z, _], rotulo: A(L) };
}
function A(L) {
var M = e(L && L.t, 0) * 1000, N = "# " + (Math.abs(M - Math.round(M)) < 1e-6 ? String(Math.round(M)) : l(M, 2).replace(/0$/, ""));
return "Chapa dobrada " + N + (L && L.rot ? " - " + g(L.rot) : "");
}
function B(L, M, N) {
var O = e(L && L.t, 0), P = e(L && L.ri, 0), Q = x(w(L), O, P);
if (!Q.ok) return { ok: false, erro: Q.erro };
var R = s(O, P, N), S = R.K, T = 0, U = [], V = [], W = [];
for (var X = 0; X < Q.retos.length; X++) {
U.push(i(Q.retos[X] * 1000));
T += Q.retos[X];
var Y = Q.theta[X + 1];
if (X + 1 < Q.retos.length && Math.abs(Y) > 1e-7) {
var Z = Math.abs(Y) * (P + S * O), _ = Math.abs(Y) * 180 / Math.PI;
V.push({ n: V.length + 1, ang: i(_), angInterno: i(180 - _), sentido: Y > 0 ? "cima" : "baixo", ri: i(P * 1000), BA: i(Z * 1000),
ini: i(T * 1000), fim: i((T + Z) * 1000), x: i((T + Z / 2) * 1000) });
T += Z;
}
}
if (P < O - 1e-9) W.push("Raio interno menor que a espessura (ri/t = " + l(P / O, 2) + "): risco de trinca na dobra — conferir com a dobradeira e o aço.");
if (R.conferir) W.push("Fator K " + l(S, 2) + " (" + R.fonte + "): conferir com a dobradeira antes de cortar.");
var $ = 0; for (var aa = 0; aa < Q.retos.length; aa++) $ += Q.retos[aa]; for (var ba = 1; ba < Q.P.length - 1; ba++) $ += Math.abs(Q.theta[ba]) * Q.rm;
return { ok: true, t: j(O * 1000), ri: i(P * 1000), K: S, kModo: R.modo, fonteK: R.fonte, conferir: R.conferir, rt: R.rt, Lpeca: h(e(M, 0) * 1000),
Ld: i(T * 1000), Lmedia: i($ * 1000), abas: U, dobras: V, avisos: W, pts: Q.P.map(function (ca) { return [i(ca[0] * 1000), i(ca[1] * 1000)]; }) };
}
var C = {
L: { nome: "Cantoneira dobrada (L)", campos: [["a", "Aba vertical a (mm)", 50], ["b", "Aba horizontal b (mm)", 50]] },
U: { nome: "U dobrado", campos: [["h", "Alma h (mm)", 100], ["b", "Mesa b (mm)", 50]] },
Ue: { nome: "U enrijecido (Ue)", campos: [["h", "Alma h (mm)", 150], ["b", "Mesa b (mm)", 60], ["d", "Enrijecedor d (mm)", 20]] },
Z: { nome: "Z dobrado", campos: [["h", "Alma h (mm)", 150], ["b", "Mesa b (mm)", 60]] },
cartola: { nome: "Cartola (ômega)", campos: [["h", "Altura h (mm)", 50], ["bc", "Topo bc (mm)", 60], ["bf", "Aba bf (mm)", 30]] },
livre: { nome: "Polilinha livre (linha média)", campos: [] }
};
function D(L, M, N) {
var O = e(N, 0), P = O / 2, Q = function (V) { return e(M && M[V], 0); }, R;
if (L === "L") R = [[Q("b"), P], [P, P], [P, Q("a")]];
else if (L === "U") R = [[Q("b"), P], [P, P], [P, Q("h") - P], [Q("b"), Q("h") - P]];
else if (L === "Ue") R = [[Q("b") - P, Q("d")], [Q("b") - P, P], [P, P], [P, Q("h") - P], [Q("b") - P, Q("h") - P], [Q("b") - P, Q("h") - Q("d")]];
else if (L === "Z") R = [[-(Q("b") - P), P], [0, P], [0, Q("h") - P], [Q("b") - P, Q("h") - P]];
else if (L === "cartola") { var S = Q("bf"), T = Q("bc"), U = Q("h"); R = [[0, P], [S + P, P], [S + P, U - P], [S + T - P, U - P], [S + T - P, P], [2 * S + T, P]]; }
else R = F(M && M.pts);
return R.map(function (V) { return [k(V[0] / 1000), k(V[1] / 1000)]; });
}
function E(L, M, N) {
var O = function (P) { return String(Math.round(e(M && M[P], 0))); };
if (L === "L") return "L " + O("a") + " x " + O("b");
if (L === "U") return "U " + O("h") + " x " + O("b");
if (L === "Ue") return "Ue " + O("h") + " x " + O("b") + " x " + O("d");
if (L === "Z") return "Z " + O("h") + " x " + O("b");
if (L === "cartola") return "Cartola " + O("h") + " x " + O("bc") + " x " + O("bf");
void N; return "perfil livre";
}
function F(L) {
if (Array.isArray(L)) return L.map(function (M) { return [e(M[0], 0), e(M[1], 0)]; });
return g(L).split(/[;\n]+/).map(function (M) { var N = /(-?\d+(?:[.,]\d+)?)\s*[, ]\s*(-?\d+(?:[.,]\d+)?)/.exec(M.replace(/(\d),(\d)\s*[, ]/, "$1.$2 ")); return N ? [e(N[1], NaN), e(N[2], NaN)] : null; })
.filter(function (M) { return M && isFinite(M[0]) && isFinite(M[1]); });
}
function G(L) {
L = L || {};
var M = c(); if (!M) return { erro: "O motor das peças (js/metalpeca.js) não carregou." };
var N = e(L.t, 0), O = e(L.ri, N), P = C[L.tipo] ? L.tipo : "livre";
if (!(N >= 0.0004 && N <= 0.025)) return { erro: "Espessura da chapa dobrada entre 0,4 mm e 25 mm." };
var Q = L.pts && P === "livre" ? L.pts : D(P, L.dims || {}, N * 1000);
var R = { forma: "dobrada", tipo: P, pts: Q, t: k(N), ri: k(O), rot: L.rot || E(P, L.dims || {}, N * 1000) };
var S = z(R); if (!S.ok) return { erro: S.motivo };
return M.perfil({ perfil: R, origem: L.origem, ex: L.ex, ey: L.ey, L: L.L, papel: L.papel || "Chapa dobrada", aco: L.aco || "ASTM A36", ifc: "IFCPLATE", lig: L.lig, soldadaEm: L.soldadaEm, solda: L.solda });
}
function H(L) { return !!(L && L.tipo === "metal" && L.metal && L.metal.kind === "perfil" && L.metal.perfil && L.metal.perfil.forma === "dobrada"); }
function I(L, M, N, O) {
f(M.dobras).forEach(function (P) {
var Q = N([P.x, 0]), R = N([P.x, O]);
L.linha("BEND", Q, R);
var S = N([P.x + 2, O / 2]);
L.texto("BEND_TEXT", S[0], S[1], 4, "DOBRA " + P.n + " " + Math.round(P.ang) + " GRAUS P/ " + (P.sentido === "cima" ? "CIMA" : "BAIXO") + " RI " + l(P.ri, 1));
});
}
function J(L, M) {
var N = d(); if (!N || !N.DxfDoc) return "";
var O = new N.DxfDoc(), P = L.Ld, Q = L.Lpeca, R = function (S) { return S; };
O.poli("CUT_OUTSIDE", [[0, 0], [P, 0], [P, Q], [0, Q]]);
I(O, L, R, Q);
O.texto("ETCH", Math.min(15, P / 5), Math.min(10, Q / 5), Math.max(4, Math.min(10, Math.min(P, Q) / 8)), M || "");
O.texto("BEND_TEXT", 0, -12, 4, "PLANIFICACAO: Ld = " + l(P, 1) + " mm, K = " + l(L.K, 2) + (L.conferir ? " (CONFERIR COM A DOBRADEIRA)" : "") + ", t = " + l(L.t, 2) + " mm");
return O.escrever([["CUT_OUTSIDE", 7], ["BEND", 5], ["BEND_TEXT", 3], ["ETCH", 3]]);
}
var K = {
K_PADRAO: n, K_TABELA: o, FONTE_TABELA: p, FORMAS: C, config: q,
kFator: s, kTabela: r, geometria: x, secao: z, planificar: B,
formaPadrao: D, rotuloForma: E, lerPolilinha: F, dobrada: G, ehDobrada: H,
dxfDobras: I, dxfPlanificacao: J,
configurar: function (L) { L = L || {}; if (L.kModo) q.kModo = L.kModo; if (L.k != null) q.k = e(L.k, q.k); return q; }
};
a.BimMetalPlanif = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
