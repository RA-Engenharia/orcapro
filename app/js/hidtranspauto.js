/*RA:dcd9490962ff1e8d9142db3c2da9d442:dbe95338630717b5e59d74073c537be1*/
(function (a) {
"use strict";
var b = "cx:curva_transposicao", c = "curva_transposicao";
var d = 0.04, e = 40, f = 0.03;
function g(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) { return null; } } return null; }
function h(w) { return Array.isArray(w) ? w : []; }
function i(w) { return JSON.parse(JSON.stringify(w)); }
function j(w) { return h(w && w.instalacoes && w.instalacoes.trechos); }
function k(w, x) { return j(w).filter(function (y) { return String(y.id) === String(x); })[0] || null; }
function l(w, x) { return Math.sqrt((w.x - x.x) * (w.x - x.x) + (w.y - x.y) * (w.y - x.y) + (w.z - x.z) * (w.z - x.z)); }
function m(w) { return !!w && (w.sistema === "agua_fria" || w.sistema === "agua_quente"); }
function n(w, x) { return g("HidSelecao", "./hidselecao.js").simular(w, x); }
function o(w, x, y) { w = ((w % 4) + 4) % 4; return { i: w, no: w === 1 || w === 2 ? y : x, por: w === 1 || w === 2 ? x : y, lado: w < 2 ? 1 : -1, qual: w === 1 || w === 2 ? "outro" : "novo" }; }
function p(w) { return w && Math.abs(w.y) > 0.5 ? (w.y > 0 ? "para cima" : "para baixo") : "para o lado"; }
function q(w, x, y, z) {
var A = g("BimInstColocar", "./biminstcolocar.js"), B = g("HidTransp", "./biminsttransp.js"), C = k(w, z.no), D = k(w, z.por);
if (!A || !B || !C || !D) return { ok: false, motivo: "o tubo não está mais no modelo." };
var E = A.inserir(w, x, y, { trecho: C.id }, { famId: b, outro: D.id, lado: z.lado, margem: d });
if (!E.ok) return E;
var F = B.par(j(w), C, D, { lado: z.lado, margem: d });
E.rotulo = (z.qual === "outro" ? "no outro tubo, " : "no tubo novo, ") + p(F.dir);
return E;
}
function r(w, x, y, z, A) {
A = A || {}; var B = g("HidTransp", "./biminsttransp.js"), C = { ops: [], postas: [], recusas: [], estado: w };
if (!B || !h(z).length) return C;
var D = h(A.antes), E = h(z).map(function (U) { return String(U.id); }), F = {}; E.concat(h(A.traco).map(String)).forEach(function (U) { F[U] = 1; });
if (!h(z).some(function (U) { return m(U); })) return C;
var G = n(w, D.concat(z)), H = h(y).concat(D, z), I = E.slice(), J = 0, K = {};
while (I.length && J++ < e) {
var L = I.shift(), M = k(G, L); if (!m(M)) continue;
var N = j(G).map(function (U) { var V = !F[String(U.id)] && m(U) ? B.cruzamento3(M, U) : null; return V && V.toca && !K[L + "|" + U.id] ? { x: U, c: V } : null; }).filter(Boolean).sort(function (U, V) { return U.c.sa - V.c.sa; })[0];
if (!N) continue;
var O = null, P = null;
for (var Q = 0; Q < 4 && !O; Q++) { var R = o(Q, L, N.x.id), S = q(G, x, H, R); if (S.ok) O = { r: S, p: R }; else if (!P) P = S.motivo; }
if (!O) { K[L + "|" + N.x.id] = 1; C.recusas.push({ novo: L, outro: String(N.x.id), motivo: P }); I.unshift(L); continue; }
var T = O.r.op.ops; C.ops = C.ops.concat(T); H = H.concat(T); G = n(G, T);
C.postas.push({ P: O.r.q, novo: L, outro: String(N.x.id), i: O.p.i, rotulo: O.r.rotulo });
if (O.p.qual === "novo") { F[O.r.novoTrecho] = 1; I.unshift(L, O.r.novoTrecho); } else I.unshift(L);
}
C.estado = G; return C;
}
function s(w, x) {
var y = null, z = null;
j(w).forEach(function (B) { ["p1", "p2"].forEach(function (C) { if (!y && B[C === "p1" ? "pecaIni" : "pecaFim"] === c && l(B[C], x) <= f) { y = B; z = C; } }); });
if (!y) return null;
var A = j(w).filter(function (B) { return B.id !== y.id && B.sistema === y.sistema && (l(B.p1, y[z]) <= f || l(B.p2, y[z]) <= f); })[0];
return A ? { a: y, la: z, b: A, P: y[z] } : null;
}
function t(w, x, y, z, A) {
var B = g("HidEditar", "./hideditar.js"), C = g("BimInstColocar", "./biminstcolocar.js"); if (!B || !B.unir) return { ok: false, motivo: "O motor de unir tubos não carregou." };
var D = {}; A.forEach(function (I) { D[I] = 1; });
var E = {}; Object.keys(w).forEach(function (I) { E[I] = w[I]; }); E.instalacoes = {}; Object.keys(w.instalacoes).forEach(function (I) { E.instalacoes[I] = w.instalacoes[I]; });
E.instalacoes.trechos = j(w).filter(function (I) { return !D[I.id]; }).map(function (I) {
if (I.id !== z.a.id) return I; var J = i(I); delete J[z.la === "p1" ? "pecaIni" : "pecaFim"]; if (z.la === "p2") delete J.transpLado; return J;
});
var F = B.unir(E, z.a.id, z.b.id, { avaliarFam: x }); if (!F.ok) return { ok: false, motivo: F.motivo || F.erro || "os dois lados da curva não se unem." };
var G = i(F.ops || (F.op && F.op.ops) || (F.op ? [F.op] : [])), H = C.marcasDe(y, F.idMantido);
G.forEach(function (I) { if (I.op !== "trecho" || String(I.id) !== String(F.idMantido)) return; Object.keys(H).forEach(function (J) { if (I[J] === undefined && !/^(peca(Ini|Fim)|transpLado|junta(Ini|Fim)|passantes)$/.test(J)) I[J] = H[J]; }); });
return { ok: true, ops: G, id: String(F.idMantido) };
}
function u(w, x, y, z, A) {
A = A || {}; var B = g("HidTransp", "./biminsttransp.js"), C = s(w, z); if (!C || !B) return { ok: false, motivo: "Não há curva de transposição neste ponto." };
var D = C.a[C.la === "p1" ? "p2" : "p1"], E = l(C.b.p1, C.P) <= l(C.b.p2, C.P) ? C.b.p2 : C.b.p1, F = { id: "eixo", p1: D, p2: E, sistema: C.a.sistema, material: C.a.material, dn: C.a.dn };
var G = j(w).filter(function (X) { if (X.id === C.a.id || X.id === C.b.id || !m(X)) return false; var Y = B.cruzamento3(F, X); return !!Y && Y.toca && l(Y.P, C.P) <= f; });
if (!G.length) return { ok: false, motivo: "Não há outro tubo passando sob esta curva." };
var H = String(G[0].id), I = t(w, x, y, C, G.map(function (X) { return X.id; })); if (!I.ok) return I;
var J = n(w, I.ops), K = h(y).concat(I.ops), L = k(J, I.id), M = B.cruzamento3(L, k(J, H));
if (!M) return { ok: false, motivo: "Não há outro tubo passando sob esta curva." };
var N = !(A.primeiro != null && String(A.primeiro) === H), O = C.a.transpLado, P = O ? (O.x * M.n.x + (O.y || 0) * M.n.y + O.z * M.n.z < 0 ? -1 : 1) : 1, Q = N ? (P > 0 ? 0 : 3) : (P > 0 ? 1 : 2);
var R = N ? I.id : H, S = N ? H : I.id, T = null;
for (var U = 1; U < 4; U++) {
var V = o(Q + U, R, S), W = q(J, x, K, V);
if (!W.ok) { T = T || W.motivo; continue; }
return { ok: true, ops: I.ops.concat(W.op.ops), P: W.q, i: V.i, rotulo: W.rotulo, novo: R, outro: S };
}
return { ok: false, motivo: "A curva só cabe onde está. " + (T || "") };
}
var v = { VERSAO: 1, FAM: b, MARGEM: d, auto: r, ciclo: u, curvaEm: s, _int: { posicao: o, desfazer: t } };
a.HidTranspAuto = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
