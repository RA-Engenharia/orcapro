/*RA:5f17508c232ac6468cbb3aae17854b6c:29b9cd0439424e6c54d82f8b8b343c3e*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(y) { return Array.isArray(y) ? y : []; }
function e(y, z) { var A = Number(y); return isFinite(A) ? A : z; }
function f(y) { return Math.round(y * 10000) / 10000; }
var g = 0.005;
function h(y) {
var z = b("HidGeo", "./biminstgeo.js"), A = 0;
try { var B = z && z.cotasConexao ? z.cotasConexao(y.material, "luva", y.dn) : null; A = B ? Math.max(B.pb || 0, B.pb2 || 0) / 1000 : 0; } catch (C) { A = 0; }
return Math.max(g, 2 * A - 0.002);
}
var i = ["emenda", "excentrica", "isolamento", "aparente", "comentarios", "nome", "faseCriada", "faseDemolida", "passantes", "aplicacao"];
var j = { eletrica: 1, ar: 1 };
function k(y) {
var z = y && y.instalacoes && y.instalacoes.opcoes;
return !(z && z.partirNasConexoes === false);
}
function l(y) { return { op: "instOpcao", id: "partirNasConexoes", valor: !!y }; }
function m(y) {
var z = {}, A = (y && y.instalacoes) || {};
d(A.trechos).concat(d(A.pecas), d(A.acessorios)).forEach(function (B) { if (B && B.id != null) z[String(B.id)] = 1; if (B && B.novoId != null) z[String(B.novoId)] = 1; });
d(y && y.familias).forEach(function (B) { if (B && B.id != null) z[String(B.id)] = 1; });
d(y && y.caixas).forEach(function (B) { if (B && B.id != null) z[String(B.id)] = 1; });
return z;
}
function n(y, z) {
for (var A = 0; A < 1000; A++) { var B = y + (A === 0 ? "b" : "b" + (A + 1)); if (!z[B]) { z[B] = 1; return B; } }
return y + "x" + Date.now();
}
function o(y) {
var z = y.p2.x - y.p1.x, A = y.p2.y - y.p1.y, B = y.p2.z - y.p1.z, C = Math.sqrt(z * z + A * A + B * B);
return C > 0 ? { o: y.p1, u: { x: z / C, y: A / C, z: B / C }, L: C } : null;
}
function p(y, z) {
var A = z.x - y.o.x, B = z.y - y.o.y, C = z.z - y.o.z, D = A * y.u.x + B * y.u.y + C * y.u.z;
var E = y.o.x + y.u.x * D, F = y.o.y + y.u.y * D, G = y.o.z + y.u.z * D;
return { s: D, d: Math.sqrt((z.x - E) * (z.x - E) + (z.y - F) * (z.y - F) + (z.z - G) * (z.z - G)) };
}
function q(y, z) { return { x: f(y.o.x + y.u.x * z), y: f(y.o.y + y.u.y * z), z: f(y.o.z + y.u.z * z) }; }
function r(y, z) {
if (z.derivado) return false;
var A = y.MATERIAIS[z.material], B = y.SISTEMAS[z.sistema];
return !!(A && B && !A.secao && !A.flexivel && !j[B.grupo]);
}
function s(y, z, A) {
var B = !!(A && A.forcar);
var C = c(), D = (y && y.instalacoes) || {}, E = d(D.trechos), F = {}, G = C ? C.TOL : 0.02;
if (!C || !E.length) return { cortes: {}, n: 0 };
var H = {};
E.forEach(function (N) { if (N && N.p1 && N.p2 && r(C, N)) { var O = o(N); if (O) H[N.id] = { t: N, e: O }; } });
function I(N, O) { (F[N] = F[N] || []).push(O); }
var J = []; E.forEach(function (N) { if (N && N.p1 && N.pecaIni === "curva_transposicao") J.push(N.p1); if (N && N.p2 && N.pecaFim === "curva_transposicao") J.push(N.p2); });
function K(N) { return J.some(function (O) { return Math.abs(O.x - N.x) + Math.abs(O.y - N.y) + Math.abs(O.z - N.z) <= G; }); }
E.forEach(function (N) {
if (!N || !N.p1 || !N.p2) return;
Object.keys(H).forEach(function (O) {
var P = H[O]; if (P.t.id === N.id || P.t.sistema !== N.sistema) return;
["p1", "p2"].forEach(function (Q) {
var R = p(P.e, N[Q]);
if (R.d <= G && R.s > G && R.s < P.e.L - G && !K(N[Q])) I(O, { sa: R.s, sb: R.s, de: "ramal", ref: N.id });
});
});
});
var L = {};
if (typeof z === "function") {
C.conectoresDoEstado(y, z).forEach(function (N) { if (N && N.famInst != null) (L[N.famInst] = L[N.famInst] || []).push(N); });
}
Object.keys(L).forEach(function (N) {
Object.keys(H).forEach(function (O) {
var P = H[O], Q = [], R = false, S = null;
L[N].forEach(function (Y) {
if (Y.sistema !== P.t.sistema) return;
var Z = p(P.e, Y);
if (Z.d <= C.TOL_CONECTOR && Z.s > G && Z.s < P.e.L - G) { Q.push(Z.s); if (Y.dirTubo) S = Y.dirTubo; }
else if (Z.d > C.TOL_CONECTOR) R = true;
});
if (!Q.length) return;
Q.sort(function (Y, Z) { return Y - Z; });
if (B && Q.length === 1 && R && S) {
var T = S.x * P.e.u.x + S.y * P.e.u.y + S.z * P.e.u.z, U = 0, V;
L[N].forEach(function (Y) { L[N].forEach(function (Z) { V = Math.sqrt(Math.pow(Y.x - Z.x, 2) + Math.pow(Y.y - Z.y, 2) + Math.pow(Y.z - Z.z, 2)); if (V > U) U = V; }); });
var W = T > 0 ? Q[0] : P.e.L - Q[0], X = P.e.L - W;
if (Math.abs(T) > 0.5 && W <= X && U > 0 && W < 2 * U) { I(O, T > 0 ? { sa: 0, sb: Q[0], de: "peca", ref: N, descarta: true } : { sa: Q[0], sb: P.e.L, de: "peca", ref: N, descarta: true }); return; }
}
I(O, { sa: Q[0], sb: Q[Q.length - 1], de: "peca", ref: N });
});
});
var M = 0;
Object.keys(F).forEach(function (N) {
var O = H[N].e.L, P = F[N].sort(function (S, T) { return S.sa - T.sa; }), Q = [];
P.forEach(function (S) {
var T = Q[Q.length - 1];
if (T && S.sa <= T.sb + G) { if (S.sb > T.sb) T.sb = S.sb; if (S.de === "peca") T.de = "peca"; if (S.descarta) T.descarta = true; }
else Q.push({ sa: S.sa, sb: S.sb, de: S.de, ref: S.ref, descarta: !!S.descarta });
});
var R = h(H[N].t);
Q = Q.filter(function (S) { return S.descarta ? (S.sb - S.sa > G) : (S.sa >= R && O - S.sb >= R); });
if (Q.length) { F[N] = Q; M += Q.length; } else delete F[N];
});
return { cortes: F, E: H, n: M };
}
function t(y, z, A, B, C) {
var D = [0], E = [];
B.forEach(function (K) { E.push(K.sa); D.push(K.sb); });
E.push(A.L);
var F = [];
for (var G = 0; G < D.length; G++) {
if (E[G] - D[G] < g) continue;
var H = y.opDoTrecho(z);
i.forEach(function (K) { if (z[K] !== undefined && z[K] !== null && z[K] !== "") H[K] = JSON.parse(JSON.stringify(z[K])); });
if (z.aplicacaoAuto) delete H.aplicacao;
delete H.continua; delete H.pecaIni; delete H.pecaFim;
var I = G === 0, J = G === D.length - 1;
H.id = F.length ? n(z.id, C) : z.id;
H.p1 = G === 0 ? { x: z.p1.x, y: z.p1.y, z: z.p1.z } : q(A, D[G]);
H.p2 = J ? { x: z.p2.x, y: z.p2.y, z: z.p2.z } : q(A, E[G]);
if (I && (z.continua === "p1" || z.continua === "ambos")) H.continua = "p1";
if (J && (z.continua === "p2" || z.continua === "ambos")) H.continua = H.continua ? "ambos" : "p2";
if (I && z.pecaIni) H.pecaIni = z.pecaIni;
if (J && z.pecaFim) H.pecaFim = z.pecaFim;
if (!I) delete H.juntaIni;
if (!J) delete H.juntaFim;
F.push(H);
}
return F;
}
var u = ["amb", "ambParte", "kit", "kitParte", "rede", "redeParte", "bar", "barParte", "aq", "aqParte", "predio", "predioParte", "lig", "ligParte"];
function v(y, z) {
var A = {};
(function C(D) { d(D).forEach(function (E) { if (!E) return; if (E.op === "lote") { C(E.ops); return; } if (E.op === "trecho" && E.id != null) A[String(E.id)] = E; else if (E.op === "apagar" && E.id != null) delete A[String(E.id)]; }); })(y);
var B = null;
return d(z).map(function (C) {
if (!C || C.op !== "trecho") return C;
if (A[String(C.id)]) B = A[String(C.id)];
if (!B) return C;
var D = {}; Object.keys(C).forEach(function (E) { D[E] = C[E]; });
u.forEach(function (E) { if (D[E] == null && B[E] != null) D[E] = B[E]; });
return D;
});
}
function w(y, z, A) {
A = A || {};
var B = c();
if (!B) return { ok: false, erro: "O motor das instalações não está carregado.", ops: [], n: 0, pedacos: 0 };
if (!A.forcar && !k(y)) return { ok: true, ops: [], n: 0, pedacos: 0, desligado: true };
var C = s(y, z, A), D = m(y), E = [], F = 0, G = [];
Object.keys(C.cortes).forEach(function (H) {
var I = C.E[H], J = t(B, I.t, I.e, C.cortes[H], D);
if (!J.length) return;
if (J.length < 2 && !C.cortes[H].some(function (K) { return K.descarta; })) return;
J.forEach(function (K) { E.push(K); });
F++; G.push(H);
});
return { ok: true, ops: E, n: F, pedacos: E.length, trechos: G };
}
function x(y, z, A) {
var B = w(y, z, A);
if (!B.ok || !B.ops.length) return null;
return { op: "lote", id: "partir-" + Date.now(), ops: B.ops };
}
a.BimInstPartir = { ops: w, lote: x, marcar: v, MARCAS: u, achar: s, opcaoLigada: k, opOpcao: l, MIN_PEDACO: g };
if (typeof module !== "undefined" && module.exports) module.exports = a.BimInstPartir;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
