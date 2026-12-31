/*RA:897875ae1b2262372561e9742e105d48:cef4b40a7b3b0618fc7c800ec9084046*/
(function (a) {
"use strict";
function b(w, x) {
if (a[w]) return a[w];
if (typeof require === "function") { try { return require(x); } catch (y) {} }
return null;
}
function c() { return b("BimElevar", "./bimelevar.js"); }
function d(w, x) { if (w == null || w === "") return x; var y = Number(w); return isFinite(y) ? y : x; }
function e(w) { return typeof w === "number" && isFinite(w); }
function f(w) { return Array.isArray(w) ? w : []; }
function g(w) { return Math.round(w * 10000) / 10000; }
function h(w) { return (Math.round(d(w, 0) * 100) / 100).toFixed(2).replace(".", ","); }
var i = 0.02;
var j = 0.0005;
var k = "apoio inclinado: apoiada no ponto mais alto da pegada";
function l(w, x) {
if (!w || !f(w.min).length || !f(w.max).length) return [];
var y = d(w.min[0], NaN), z = d(w.max[0], NaN), A = d(w.min[2], NaN), B = d(w.max[2], NaN);
if (!(e(y) && e(z) && e(A) && e(B))) return [];
x = Math.max(3, Math.min(9, Math.round(d(x, 5))));
function C(I, J) { if (J - I < 0.02) return [g((I + J) / 2)]; var K = [], L; for (var M = 0; M < x; M++) { L = g(I + (J - I) * M / (x - 1)); if (K.indexOf(L) < 0) K.push(L); } return K; }
var D = C(y, z), E = C(A, B), F = g((y + z) / 2), G = g((A + B) / 2), H = [{ x: F, z: G }];
D.forEach(function (I) { E.forEach(function (J) { if (I === F && J === G) return; H.push({ x: I, z: J }); }); });
return H;
}
function m(w, x) {
var y = l(w, 9);
if (!y.length) return y;
var z = Number(w.min[0]), A = Number(w.max[0]), B = Number(w.min[2]), C = Number(w.max[2]);
var D = 2 * ((A - z) + (C - B)), E = Math.max(d(x, 0.01), D / 1500), F = {}, G = y.slice();
y.forEach(function (N) { F[N.x + "|" + N.z] = 1; });
function H(N, O) { var P = { x: g(N), z: g(O) }, Q = P.x + "|" + P.z; if (!F[Q]) { F[Q] = 1; G.push(P); } }
var I = Math.max(1, Math.ceil((A - z) / E)), J = Math.max(1, Math.ceil((C - B) / E)), K;
for (K = 0; K <= I; K++) { var L = z + (A - z) * K / I; H(L, B); H(L, C); }
for (K = 0; K <= J; K++) { var M = B + (C - B) * K / J; H(z, M); H(A, M); }
return G;
}
function n(w, x, y) {
var z = Number(y.min[0]), A = Number(y.max[0]), B = Number(y.min[2]), C = Number(y.max[2]), D = [], E, F;
for (E = -2; E <= 2; E++) for (F = -2; F <= 2; F++) {
if (!E && !F) continue;
var G = Math.min(A, Math.max(z, w.x + E * x / 2)), H = Math.min(C, Math.max(B, w.z + F * x / 2));
D.push({ x: g(G), z: g(H) });
}
return { pontos: D, passo: x / 2 };
}
function o(w, x) {
x = x || {};
var y = {}; f(x.excluir).forEach(function (A) { y[String(A)] = 1; });
var z = x.alvo == null ? null : String(x.alvo);
return f(w).map(function (A) {
var B = f(A && A.hits).filter(function (F) { return F && e(d(F.y, NaN)); }).slice().sort(function (F, G) { return G.y - F.y; });
var C = null;
for (var D = 0; D < B.length && !C; D++) {
var E = String(B[D].uid == null ? "" : B[D].uid);
if (y[E]) continue;
if (z != null && E !== z) continue;
C = B[D];
}
return { x: A && A.x, z: A && A.z, y: C ? g(C.y) : null, uid: C ? String(C.uid) : null };
});
}
function p(w, x) {
x = x || {};
var y = f(w).filter(function (F) { return F && e(F.y); }).map(function (F) { return F.y; });
var z = f(w).length - y.length;
if (!y.length) {
if (e(d(x.yClique, NaN))) return { ok: true, cota: g(Number(x.yClique)), usados: 0, sem: z, spread: 0, inclinado: false, deClique: true, avisos: ["nenhum raio achou a superfície sob a pegada: usei a cota do ponto clicado"], erro: null };
return { ok: false, cota: null, usados: 0, sem: z, spread: 0, inclinado: false, deClique: false, avisos: [], erro: "Não achei a superfície sob a peça: clique numa laje, forro, telhado, piso ou outra peça." };
}
var A = Math.max.apply(null, y), B = Math.min.apply(null, y), C = g(A - B), D = C > i, E = [];
if (D) E.push(k);
if (z > 0 && y.length) E.push(z + (z === 1 ? " ponto da pegada fica fora da superfície" : " pontos da pegada ficam fora da superfície"));
return { ok: true, cota: g(A), usados: y.length, sem: z, ymin: g(B), ymax: g(A), spread: C, inclinado: D, deClique: false, avisos: E, erro: null };
}
function q(w, x) {
if (!e(w) || !e(x)) return "";
var y = g(x - w), z = "base a " + h(x) + " m";
if (Math.abs(y) <= j) return z + " (já apoiada)";
return z + " (" + (y > 0 ? "sobe " : "desce ") + h(Math.abs(y)) + ")";
}
function r(w, x) {
var y = [], z = {};
f(x).forEach(function (C) { var D = String(C).replace(/^edit:/, ""); if (!z[D]) { z[D] = 1; y.push(D); } });
var A = {};
f(w && w.caixas).forEach(function (C) { if (C && C.pronta != null && z[String(C.id)]) A[String(C.pronta)] = 1; });
var B = y.length;
f(w && w.caixas).forEach(function (C) { if (C && C.pronta != null && A[String(C.pronta)] && !z[String(C.id)]) { z[String(C.id)] = 1; y.push(String(C.id)); } });
return { ids: y, expandiu: y.length - B };
}
function s(w, x) {
var y = [Infinity, Infinity, Infinity], z = [-Infinity, -Infinity, -Infinity], A = 0;
function B(D, E, F) { y[0] = Math.min(y[0], D); y[1] = Math.min(y[1], E); y[2] = Math.min(y[2], F); z[0] = Math.max(z[0], D); z[1] = Math.max(z[1], E); z[2] = Math.max(z[2], F); }
var C = {}; f(x).forEach(function (D) { C[String(D).replace(/^edit:/, "")] = 1; });
f(w && w.caixas).forEach(function (D) {
if (!D || !C[String(D.id)]) return;
var E = d(D.comprimento, 0) / 2, F = d(D.espessura, 0) / 2, G = d(D.rotY, 0), H = Math.cos(G), I = Math.sin(G);
var J = Math.abs(E * H) + Math.abs(F * I), K = Math.abs(E * I) + Math.abs(F * H), L = d(D.cy, 0), M = d(D.altura, 0) / 2;
B(d(D.cx, 0) - J, L - M, d(D.cz, 0) - K); B(d(D.cx, 0) + J, L + M, d(D.cz, 0) + K); A++;
});
f(w && w.familias).forEach(function (D) {
if (!D || !C[String(D.id)]) return;
B(d(D.x, 0), d(D.y, 0), d(D.z, 0)); A++;
});
return A ? { min: y.map(g), max: z.map(g), n: A, aproximada: true } : null;
}
function t(w, x, y, z) {
var A = c();
if (!A) return { ok: false, erro: "O motor do Elevar (js/bimelevar.js) não carregou." };
if (!e(d(y, NaN)) || !e(d(z, NaN))) return { ok: false, erro: "Sem a cota do apoio ou da base da peça." };
var B = r(w, x), C = g(Number(y) - Number(z));
if (!B.ids.length) return { ok: false, erro: "Selecione a peça que vai subir ou descer." };
var D = q(Number(z), Number(y));
if (Math.abs(C) <= j) return { ok: false, ja: true, dy: 0, ids: B.ids, rotulo: D, erro: "A peça já está apoiada nessa cota (base a " + h(y) + " m)." };
var E = A.planoDelta(w, B.ids, C);
return { ok: !!E.ok, dy: C, ids: B.ids, expandiu: B.expandiu, plano: E, rotulo: D, erro: E.ok ? null : (E.erro || "Nada se moveu.") };
}
function u(w, x, y, z) {
var A = { ops: [], ajustados: 0, esticados: 0, deslocados: 0, acessorios: 0, avisos: [] }, B = {};
var C = z && z.I, D = f(w && w.instalacoes && w.instalacoes.trechos);
if (!C || !e(y) || Math.abs(y) < 1e-6 || !D.length) return A;
var E = {}; f(x).forEach(function (R) { E[String(R).replace(/^edit:/, "")] = 1; });
var F = (d(C.TOL, 0.01) + d(C.TOL_CONECTOR, 0)) * 2, G = Math.max(d(C.TOL, 0.01), 0.005), H = 0.05, I = 0.02;
function J(R, S) { return Math.sqrt(Math.pow(R.x - S.x, 2) + Math.pow(R.y - S.y, 2) + Math.pow(R.z - S.z, 2)); }
var K = {};
D.forEach(function (R) { K[R.id] = { t: R, p1: { x: R.p1.x, y: R.p1.y, z: R.p1.z }, p2: { x: R.p2.x, y: R.p2.y, z: R.p2.z }, mudou: false, feito: false, pontas: {} }; });
function L(R) { return Math.sqrt(Math.pow(R.p2.x - R.p1.x, 2) + Math.pow(R.p2.z - R.p1.z, 2)) <= I && Math.abs(R.p2.y - R.p1.y) > I; }
var M = [];
f(w && w.familias).forEach(function (R) {
if (!R || !E[String(R.id)] || !R.famId) return;
var S = []; try { S = C.conectoresDe(z.avaliar ? z.avaliar(R.famId, R.tipoId, R.inst) : null, { id: R.id, x: R.x, y: R.y, z: R.z, rotY: R.rotY }) || []; } catch (T) { S = []; }
S.forEach(function (T) { M.push({ x: T.x, y: T.y, z: T.z, tol: F }); });
});
function N(R, S, T) {
var U = { x: T.x - S.x, y: T.y - S.y, z: T.z - S.z }, V = U.x * U.x + U.y * U.y + U.z * U.z; if (!(V > 1e-12)) return false;
var W = ((R.x - S.x) * U.x + (R.y - S.y) * U.y + (R.z - S.z) * U.z) / V, X = Math.sqrt(V);
if (W * X <= G || (1 - W) * X <= G) return false;
return J(R, { x: S.x + U.x * W, y: S.y + U.y * W, z: S.z + U.z * W }) <= G;
}
function O(R) {
var S = K[R.id]; if (S.feito) return;
S.p1 = { x: R.p1.x, y: g(R.p1.y + y), z: R.p1.z }; S.p2 = { x: R.p2.x, y: g(R.p2.y + y), z: R.p2.z };
S.pontas.p1 = S.pontas.p2 = true; S.mudou = true; S.feito = true; A.deslocados++; A.ajustados++;
[R.p1, R.p2].forEach(function (T) {
M.push({ x: T.x, y: T.y, z: T.z, tol: G });
D.forEach(function (U) {
var V = K[U.id]; if (V.feito || U === R) return;
if (N(T, U.p1, U.p2)) {
var W = Math.min(U.p1.y, U.p2.y), X = Math.max(U.p1.y, U.p2.y), Y = T.y + y;
if (L(U) && Y > W + 0.02 && Y < X - 0.02) return;
O(U);
}
});
});
D.forEach(function (T) {
if (K[T.id].feito || T === R) return;
["p1", "p2"].forEach(function (U) { if (N(T[U], R.p1, R.p2)) M.push({ x: T[U].x, y: T[U].y, z: T[U].z, tol: G }); });
});
}
f(w.familias).forEach(function (R) {
if (!R || !E[String(R.id)]) return;
var S = String(R.id).replace(/[^A-Za-z0-9_-]/g, "\\$&"), T = new RegExp("^(extravasor|limpeza) da caixa " + S + "(\\W|$)");
D.forEach(function (U) { if (T.test(String(U.saidaLivre || ""))) O(U); });
});
while (M.length) {
var P = M.shift(), Q = P.tol || G;
f(w.instalacoes.acessorios).forEach(function (R) {
if (!R || B[R.id] || !R.a || !R.b) return;
if (J(R.a, P) > Q && J(R.b, P) > Q) return;
B[R.id] = 1; A.acessorios++;
A.ops.push({ op: "instAlterar", id: R.id, dy: y });
M.push({ x: R.a.x, y: R.a.y, z: R.a.z, tol: G }); M.push({ x: R.b.x, y: R.b.y, z: R.b.z, tol: G });
});
D.forEach(function (R) {
var S = K[R.id], T = L(R);
if (S.feito && !T) return;
["p1", "p2"].forEach(function (U) {
if ((S.feito && !T) || S.pontas[U] || J(R[U], P) > Q) return;
var V = U === "p1" ? "p2" : "p1";
if (T) {
if (S.pontas[V]) { S[U] = { x: R[U].x, y: g(R[U].y + y), z: R[U].z }; S.pontas[U] = true; return; }
var W = R[U].y + y, X = Math.abs(W - R[V].y), Y = (W - R[V].y) * (R[U].y - R[V].y) > 0;
if (X >= H && (Y || /^agua/.test(String(R.sistema)))) {
S[U] = { x: R[U].x, y: g(W), z: R[U].z }; S.pontas[U] = true; S.mudou = true; S.feito = true; A.esticados++; A.ajustados++; return;
}
A.avisos.push("a prumada " + R.id + " ficaria com menos de 5 cm: anda inteira");
}
O(R);
});
});
}
D.forEach(function (R) {
var S = K[R.id]; if (!S.mudou) return;
var T = C.opDoTrecho(R); T.p1 = { x: g(S.p1.x), y: g(S.p1.y), z: g(S.p1.z) }; T.p2 = { x: g(S.p2.x), y: g(S.p2.y), z: g(S.p2.z) };
["juntaIni", "juntaFim", "juntaMotivo", "emenda", "comentarios", "faseCriada", "faseDemolida", "saidaLivre", "predio", "piscLinha", "tomada", "aparente", "passantes"].forEach(function (U) { if (R[U] != null && R[U] !== "") T[U] = R[U]; });
A.ops.push(T);
});
return A;
}
var v = {
TOL_INCL: i, TOL_JA: j, AVISO_INCLINADO: k,
pontosPegada: l, pontosFinos: m, vizinhos: n, amostrar: o, cotaApoio: p, rotulo: q,
expandir: r, caixaDoEstado: s, planejar: t, levarRede: u
};
a.BimApoiar = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
