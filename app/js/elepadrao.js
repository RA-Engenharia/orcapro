/*RA:89d360fbc702aed9aab007df23f4453e:e80fa261736fe5fecf5eda99f0b07841*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c(x) { return Array.isArray(x) ? x : []; }
function d(x, y) { var z = Number(x); return x != null && x !== "" && isFinite(z) ? z : y; }
function e(x) { return Math.round(x * 100) / 100; }
function f(x) { return x == null ? "" : String(x); }
function g(x, y) { var z = x[0] - y[0], A = x[1] - y[1], B = x[2] - y[2]; return Math.sqrt(z * z + A * A + B * B); }
function h(x) { return x.toFixed(2).replace(".", ","); }
var i = "ele-padrao-entrada", j = /^ele-caixa-(enterrada|passagem-pvc|passagem-parede)$/, k = 0.12;
var l = ["A1", "B1", "C1", "C2", "C3", "C4", "C5", "C6"], m = { A: "monofásico", B: "bifásico", C: "trifásico" };
function n(x, y) { try { return typeof x === "function" ? x(y.famId, y.tipoId, y.inst || {}) : null; } catch (z) { return null; } }
function o(x, y) { var z = b("BimInst", "./biminst.js"); return z && z.conectoresDe ? z.conectoresDe(x, y).filter(function (A) { return A.sistema === "eletrica"; }) : []; }
function p(x, y) {
return c(x && x.familias).filter(function (z) { return z && z.famId === i && !(z.faseDemolida && z.faseDemolida !== "Nenhum"); }).map(function (z) {
var A = n(y, z), B = A && A.valores; if (!B || A.ok === false) return null;
var C = o(A, z).filter(function (D) { return /:saida_/.test(D.id); }); return C.length ? { f: z, v: B, saidas: C } : null;
}).filter(Boolean);
}
function q(x, y, z) {
c(y && y.familias).forEach(function (A) {
if (!A || !j.test(f(A.famId))) return;
var B = n(z, A), C = B ? o(B, A) : []; if (!C.length) return;
var D = [d(A.x, 0), C.reduce(function (G, H) { return G + H.y; }, 0) / C.length, d(A.z, 0)], E = x.nos.length, F = [];
x.nos.forEach(function (G) { if (G.tipo === "ponta" && C.some(function (H) { return g(G.p, [H.x, H.y, H.z]) <= k + 1e-9; })) F.push(G.k); });
if (F.length < 1) return;
x.nos.push({ k: E, p: D, tipo: "caixa", ref: f(A.id) }); x.adj[E] = [];
F.forEach(function (G) { var H = g(x.nos[G].p, D); x.adj[E].push({ b: G, L: H, trecho: null }); x.adj[G].push({ b: E, L: H, trecho: null }); });
});
}
function r(x, y) {
var z = {}, A = [y], B = 0, C = {}, D = {}; if (y == null) return { L: 0, ids: [] }; z[y] = 1;
while (A.length) { var E = A.shift(); c(x.adj[E]).forEach(function (F) { var G = E < F.b ? E + "|" + F.b : F.b + "|" + E; if (F.trecho && !D[G + F.trecho]) { D[G + F.trecho] = 1; B += F.L; C[F.trecho] = 1; } if (!z[F.b]) { z[F.b] = 1; A.push(F.b); } }); }
return { L: B, ids: Object.keys(C) };
}
function s(x) {
var y = x && x.estado, z = x && x.quadro, A = b("EleTracado", "./eletracado.js"); if (!z || !z.p || !A) return null;
var B = p(y, x.avaliarFam); if (!B.length) return null;
var C = []; B.forEach(function (L, M) { L.saidas.forEach(function (N, O) { C.push({ id: M + "|" + O, no: [N.x, N.y, N.z] }); }); });
var D = A.grafo(y, { id: z.id || "QD", p: z.p, raio: z.raio, u: z.u, dir: z.dir, largura: z.largura, altura: z.altura }, C); q(D, y, x.avaliarFam);
var E = A.rotas(D, { pontos: C.map(function (L) { return L.id; }) }), F = null;
C.forEach(function (L) {
var M = L.id.split("|"), N = B[+M[0]], O = N.saidas[+M[1]], P = E[L.id], Q = { p: N, s: O, no: D.noDePonto[L.id], estimado: !P, trechos: [], pedacos: [], tracado: 0 };
if (P) {
var R = 0; P.passos.forEach(function (S) { if (!S.trecho && (D.nos[S.de].tipo === "caixa" || D.nos[S.para].tipo === "caixa")) R += g(D.nos[S.de].p, D.nos[S.para].p); });
Q.trechos = P.trechos; Q.pedacos = P.pedacos; Q.tracado = P.comprimento; Q.fora = P.comprimento + R; Q.emCaixa = R;
} else Q.fora = Math.abs(O.x - z.p[0]) + Math.abs(O.z - z.p[2]) + Math.abs(O.y - z.p[1]);
if (!F || (F.estimado && !Q.estimado) || (F.estimado === Q.estimado && Q.fora < F.fora - 1e-9)) F = Q;
});
var G = F.p.v, H = d(G.Saida_interna, 0), I = d(F.emCaixa, 0) + (d(G.Cod_montagem, 0) > 1 ? H : d(G.Caixa_passagem, 0) > 0 ? 0.46 + d(G.Descida_comprimento, 0) : 0);
if (F.estimado) { var J = r(D, F.no); F.trechos = J.ids; F.tracado = Math.min(J.L, F.fora); }
var K = {}; F.trechos.forEach(function (L) { var M = D.trechos[L]; if (M) K[d(M.dn, 0)] = 1; });
return { id: f(F.p.f.id), tipoId: f(F.p.f.tipoId), faixa: f(G.Faixa), disjuntor_A: d(G.Disjuntor_A, null), fases: d(G.Fases, null), quantos: B.length, saida: F.s.id.split(":").pop(),
comprimento: e(H + F.fora), interno: e(H), semDuto: e(I), tracado: e(F.tracado), trechos: F.trechos, pedacos: F.pedacos, dns: Object.keys(K).map(Number).sort(function (L, M) { return L - M; }), estimado: F.estimado };
}
function t(x, y) { return (m[x.charAt(0)] || "") + (y ? " de " + y + " A" : "") + ", faixa " + x; }
function u(x) { var y = b("EleFamilias4", "./elefamilias4.js"); return !!(y && y.familias[0].tipos.some(function (z) { return z.valores.Faixa === x; })); }
function v(x, y) {
var z = f(x && x.faixa), A = l.indexOf(z), B = y ? l.indexOf(y.faixa) : -1; if (A < 0) return null;
var C = "a demanda calculada pede o padrão " + t(z, x.disjuntor_A) + " (CEMIG ND-5.1, " + f(x.tabela).replace(" (", ", ").replace(")", "") + ")", D = u(z) ? "" : ". A biblioteca não tem esse tipo: a norma pede projeto da entrada à parte";
if (!y) return { ok: true, texto: "Sugestão: ponha no modelo a família \"Padrão de entrada de energia\"; " + C + D };
if (B >= A) return { ok: true, texto: "" };
return { ok: false, texto: "Padrão de entrada do modelo (" + t(y.faixa, y.disjuntor_A) + ") menor que o necessário: " + C + D + ". O tipo não é trocado sozinho: selecione o padrão e escolha o tipo" };
}
var w = { VERSAO: 1, ID: i, ORDEM: l, achar: p, medir: s, conselho: v, br: h };
a.ElePadrao = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
