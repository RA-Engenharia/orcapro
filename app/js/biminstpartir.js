/*RA:e0672ddb74635160168db6f96d95dede:a0bf38a3463a5b18ab5555f9352190d5*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(z) { return Array.isArray(z) ? z : []; }
function e(z, A) { var B = Number(z); return isFinite(B) ? B : A; }
function f(z) { return Math.round(z * 10000) / 10000; }
var g = 0.005;
function h(z) {
var A = b("HidGeo", "./biminstgeo.js"), B = 0;
try { var C = A && A.cotasConexao ? A.cotasConexao(z.material, "luva", z.dn) : null; B = C ? Math.max(C.pb || 0, C.pb2 || 0) / 1000 : 0; } catch (D) { B = 0; }
return Math.max(g, 2 * B - 0.002);
}
var i = ["emenda", "excentrica", "isolamento", "aparente", "comentarios", "nome", "faseCriada", "faseDemolida", "passantes", "aplicacao"];
var j = { eletrica: 1, ar: 1 };
function k(z) {
var A = z && z.instalacoes && z.instalacoes.opcoes;
return !(A && A.partirNasConexoes === false);
}
function l(z) { return { op: "instOpcao", id: "partirNasConexoes", valor: !!z }; }
function m(z) {
var A = {}, B = (z && z.instalacoes) || {};
d(B.trechos).concat(d(B.pecas), d(B.acessorios)).forEach(function (C) { if (C && C.id != null) A[String(C.id)] = 1; if (C && C.novoId != null) A[String(C.novoId)] = 1; });
d(z && z.familias).forEach(function (C) { if (C && C.id != null) A[String(C.id)] = 1; });
d(z && z.caixas).forEach(function (C) { if (C && C.id != null) A[String(C.id)] = 1; });
return A;
}
function n(z, A) {
for (var B = 0; B < 1000; B++) { var C = z + (B === 0 ? "b" : "b" + (B + 1)); if (!A[C]) { A[C] = 1; return C; } }
return z + "x" + Date.now();
}
function o(z) {
var A = z.p2.x - z.p1.x, B = z.p2.y - z.p1.y, C = z.p2.z - z.p1.z, D = Math.sqrt(A * A + B * B + C * C);
return D > 0 ? { o: z.p1, u: { x: A / D, y: B / D, z: C / D }, L: D } : null;
}
function p(z, A) {
var B = A.x - z.o.x, C = A.y - z.o.y, D = A.z - z.o.z, E = B * z.u.x + C * z.u.y + D * z.u.z;
var F = z.o.x + z.u.x * E, G = z.o.y + z.u.y * E, H = z.o.z + z.u.z * E;
return { s: E, d: Math.sqrt((A.x - F) * (A.x - F) + (A.y - G) * (A.y - G) + (A.z - H) * (A.z - H)) };
}
function q(z, A) { return { x: f(z.o.x + z.u.x * A), y: f(z.o.y + z.u.y * A), z: f(z.o.z + z.u.z * A) }; }
function r(z, A) {
if (A.derivado) return false;
var B = z.MATERIAIS[A.material], C = z.SISTEMAS[A.sistema];
return !!(B && C && !B.secao && !B.flexivel && !j[C.grupo]);
}
var s = { ligada: true };
function t(z, A, B) {
var C = !!(B && B.forcar);
var D = c(), E = (z && z.instalacoes) || {}, F = d(E.trechos), G = {}, H = D ? D.TOL : 0.02;
if (!D || !F.length) return { cortes: {}, n: 0 };
var I = {};
F.forEach(function (S) { if (S && S.p1 && S.p2 && r(D, S)) { var T = o(S); if (T) I[S.id] = { t: S, e: T }; } });
var J = Object.keys(I).map(function (S, T) { var U = I[S], V = U.t.p1, W = U.t.p2; U.id = S; U.n = T; U.c = [Math.min(V.x, W.x), Math.max(V.x, W.x), Math.min(V.y, W.y), Math.max(V.y, W.y), Math.min(V.z, W.z), Math.max(V.z, W.z)]; return U; });
function K(S, T, U) { var V = S.c; U += 1e-6; return !s.ligada || !(T.x < V[0] - U || T.x > V[1] + U || T.y < V[2] - U || T.y > V[3] + U || T.z < V[4] - U || T.z > V[5] + U); }
function L(S, T) { (G[S] = G[S] || []).push(T); }
var M = []; F.forEach(function (S) { if (S && S.p1 && S.pecaIni === "curva_transposicao") M.push(S.p1); if (S && S.p2 && S.pecaFim === "curva_transposicao") M.push(S.p2); });
function N(S) { return M.some(function (T) { return Math.abs(T.x - S.x) + Math.abs(T.y - S.y) + Math.abs(T.z - S.z) <= H; }); }
var O = {}; if (s.ligada) J.forEach(function (S) {
var T = H + 1e-6, U = Math.floor(S.c[0] - T), V = Math.floor(S.c[1] + T), W = Math.floor(S.c[4] - T), X = Math.floor(S.c[5] + T);
for (var Y = U; Y <= V; Y++) for (var Z = W; Z <= X; Z++) { var _ = S.t.sistema + "|" + Y + "|" + Z; (O[_] = O[_] || []).push(S); }
});
function P(S) {
if (!s.ligada) return J;
var T = O[S.sistema + "|" + Math.floor(S.p1.x) + "|" + Math.floor(S.p1.z)] || [], U = O[S.sistema + "|" + Math.floor(S.p2.x) + "|" + Math.floor(S.p2.z)] || [];
if (T === U || !U.length) return T; if (!T.length) return U;
return T.concat(U.filter(function (V) { return T.indexOf(V) < 0; })).sort(function (V, W) { return V.n - W.n; });
}
F.forEach(function (S) {
if (!S || !S.p1 || !S.p2) return;
P(S).forEach(function (T) {
var U = T.id; if (T.t.sistema !== S.sistema || T.t.id === S.id) return;
["p1", "p2"].forEach(function (V) {
if (!K(T, S[V], H)) return;
var W = p(T.e, S[V]);
if (W.d <= H && W.s > H && W.s < T.e.L - H && !N(S[V])) L(U, { sa: W.s, sb: W.s, de: "ramal", ref: S.id });
});
});
});
var Q = {};
if (typeof A === "function") {
D.conectoresDoEstado(z, A).forEach(function (S) { if (S && S.famInst != null) (Q[S.famInst] = Q[S.famInst] || []).push(S); });
}
Object.keys(Q).forEach(function (S) {
J.forEach(function (T) {
var U = T.id, V = [], W = false, X = null;
if (!Q[S].some(function (ba) { return ba.sistema === T.t.sistema && K(T, ba, D.TOL_CONECTOR); })) return;
Q[S].forEach(function (ba) {
if (ba.sistema !== T.t.sistema) return;
var ca = p(T.e, ba);
if (ca.d <= D.TOL_CONECTOR && ca.s > H && ca.s < T.e.L - H) { V.push(ca.s); if (ba.dirTubo) X = ba.dirTubo; }
else if (ca.d > D.TOL_CONECTOR) W = true;
});
if (!V.length) return;
V.sort(function (ba, ca) { return ba - ca; });
if (C && V.length === 1 && W && X) {
var Y = X.x * T.e.u.x + X.y * T.e.u.y + X.z * T.e.u.z, Z = 0, _;
Q[S].forEach(function (ba) { Q[S].forEach(function (ca) { _ = Math.sqrt(Math.pow(ba.x - ca.x, 2) + Math.pow(ba.y - ca.y, 2) + Math.pow(ba.z - ca.z, 2)); if (_ > Z) Z = _; }); });
var $ = Y > 0 ? V[0] : T.e.L - V[0], aa = T.e.L - $;
if (Math.abs(Y) > 0.5 && $ <= aa && Z > 0 && $ < 2 * Z) { L(U, Y > 0 ? { sa: 0, sb: V[0], de: "peca", ref: S, descarta: true } : { sa: V[0], sb: T.e.L, de: "peca", ref: S, descarta: true }); return; }
}
L(U, { sa: V[0], sb: V[V.length - 1], de: "peca", ref: S });
});
});
var R = 0;
Object.keys(G).forEach(function (S) {
var T = I[S].e.L, U = G[S].sort(function (X, Y) { return X.sa - Y.sa; }), V = [];
U.forEach(function (X) {
var Y = V[V.length - 1];
if (Y && X.sa <= Y.sb + H) { if (X.sb > Y.sb) Y.sb = X.sb; if (X.de === "peca") Y.de = "peca"; if (X.descarta) Y.descarta = true; }
else V.push({ sa: X.sa, sb: X.sb, de: X.de, ref: X.ref, descarta: !!X.descarta });
});
var W = h(I[S].t);
V = V.filter(function (X) { return X.descarta ? (X.sb - X.sa > H) : (X.sa >= W && T - X.sb >= W); });
if (V.length) { G[S] = V; R += V.length; } else delete G[S];
});
return { cortes: G, E: I, n: R };
}
function u(z, A, B, C, D) {
var E = [0], F = [];
C.forEach(function (L) { F.push(L.sa); E.push(L.sb); });
F.push(B.L);
var G = [];
for (var H = 0; H < E.length; H++) {
if (F[H] - E[H] < g) continue;
var I = z.opDoTrecho(A);
i.forEach(function (L) { if (A[L] !== undefined && A[L] !== null && A[L] !== "") I[L] = JSON.parse(JSON.stringify(A[L])); });
if (A.aplicacaoAuto) delete I.aplicacao;
delete I.continua; delete I.pecaIni; delete I.pecaFim;
var J = H === 0, K = H === E.length - 1;
I.id = G.length ? n(A.id, D) : A.id;
I.p1 = H === 0 ? { x: A.p1.x, y: A.p1.y, z: A.p1.z } : q(B, E[H]);
I.p2 = K ? { x: A.p2.x, y: A.p2.y, z: A.p2.z } : q(B, F[H]);
if (J && (A.continua === "p1" || A.continua === "ambos")) I.continua = "p1";
if (K && (A.continua === "p2" || A.continua === "ambos")) I.continua = I.continua ? "ambos" : "p2";
if (J && A.pecaIni) I.pecaIni = A.pecaIni;
if (K && A.pecaFim) I.pecaFim = A.pecaFim;
if (!J) delete I.juntaIni;
if (!K) delete I.juntaFim;
G.push(I);
}
return G;
}
var v = ["amb", "ambParte", "kit", "kitParte", "rede", "redeParte", "bar", "barParte", "aq", "aqParte", "predio", "predioParte", "lig", "ligParte"];
function w(z, A) {
var B = {};
(function D(E) { d(E).forEach(function (F) { if (!F) return; if (F.op === "lote") { D(F.ops); return; } if (F.op === "trecho" && F.id != null) B[String(F.id)] = F; else if (F.op === "apagar" && F.id != null) delete B[String(F.id)]; }); })(z);
var C = null;
return d(A).map(function (D) {
if (!D || D.op !== "trecho") return D;
if (B[String(D.id)]) C = B[String(D.id)];
if (!C) return D;
var E = {}; Object.keys(D).forEach(function (F) { E[F] = D[F]; });
v.forEach(function (F) { if (E[F] == null && C[F] != null) E[F] = C[F]; });
return E;
});
}
function x(z, A, B) {
B = B || {};
var C = c();
if (!C) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [], n: 0, pedacos: 0 };
if (!B.forcar && !k(z)) return { ok: true, ops: [], n: 0, pedacos: 0, desligado: true };
var D = t(z, A, B), E = m(z), F = [], G = 0, H = [];
Object.keys(D.cortes).forEach(function (I) {
var J = D.E[I], K = u(C, J.t, J.e, D.cortes[I], E);
if (!K.length) return;
if (K.length < 2 && !D.cortes[I].some(function (L) { return L.descarta; })) return;
K.forEach(function (L) { F.push(L); });
G++; H.push(I);
});
return { ok: true, ops: F, n: G, pedacos: F.length, trechos: H };
}
function y(z, A, B) {
var C = x(z, A, B);
if (!C.ok || !C.ops.length) return null;
return { op: "lote", id: "partir-" + Date.now(), ops: C.ops };
}
a.BimInstPartir = { ops: x, lote: y, marcar: w, MARCAS: v, achar: t, _caixa: s, opcaoLigada: k, opOpcao: l, MIN_PEDACO: g };
if (typeof module !== "undefined" && module.exports) module.exports = a.BimInstPartir;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
