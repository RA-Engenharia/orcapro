/*RA:cd3e5b1fdbccd35647a0a9198c7ea801:6ee918d4beb9c64697aaf13ace5b680b*/
(function (a) {
"use strict";
var b = "bimproj:";
var c = 12;
var d = "_indice";
function e(K) { return K == null ? "" : String(K); }
function f(K) { return e(K).replace(/\s+/g, " ").trim(); }
function g(K) {
var L = e(K).replace(/[\u0000-\u001f\u007f]+/g, " ")
.replace(/[<>:"\/\\|?*]+/g, "-")
.replace(/\s+/g, " ").trim()
.replace(/^[.\s]+/, "").replace(/[.\s]+$/, "");
if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\..*)?$/i.test(L)) L = "_" + L;
L = L.slice(0, 100).replace(/[.\s]+$/, "");
return L;
}
function h(K, L) {
var M = f(K), N = f(L);
var O = !M ? "Projeto" : (/^projeto(\s|$)/i.test(M) ? M : "Projeto " + M);
return N ? O + " — " + N : O;
}
function i(K) {
if (Array.isArray(K)) return K.map(i);
if (K && typeof K === "object") {
var L = {};
Object.keys(K).sort().forEach(function (M) { if (K[M] !== undefined) L[M] = i(K[M]); });
return L;
}
return K;
}
function j(K) {
if (K == null) return true;
if (Array.isArray(K)) return K.length === 0;
if (typeof K === "object") return Object.keys(K).every(function (L) { return (L === "v" && typeof K[L] === "number") || j(K[L]); });
return false;
}
function k(K) {
if (Array.isArray(K)) return K.map(k);
if (K && typeof K === "object") {
var L = {};
Object.keys(K).forEach(function (M) { if (!j(K[M])) L[M] = k(K[M]); });
return L;
}
return K;
}
function l(K) {
var L;
try { L = JSON.stringify(i(K === undefined ? null : K)); } catch (O) { L = e(K); }
var M = 0x811c9dc5;
for (var N = 0; N < L.length; N++) {
M ^= L.charCodeAt(N);
M = (M + ((M << 1) + (M << 4) + (M << 7) + (M << 8) + (M << 24))) >>> 0;
}
return L.length + ":" + ("0000000" + M.toString(16)).slice(-8);
}
function m(K) { return K === true; }
function n(K) {
if (!K || typeof K !== "object") return null;
var L = f(K.id);
if (!L) return null;
var M = {
id: L, nome: f(K.nome) || "Projeto", obraId: e(K.obraId), obraNome: f(K.obraNome),
criadoEm: e(K.criadoEm), salvoEm: e(K.salvoEm), abertoEm: e(K.abertoEm),
bytes: (typeof K.bytes === "number" && isFinite(K.bytes) && K.bytes >= 0) ? K.bytes : 0,
sistema: m(K.sistema), computador: e(K.computador), caminho: e(K.caminho), computadorEm: e(K.computadorEm),
baixado: m(K.baixado), oculto: m(K.oculto)
};
return M;
}
function o(K) { var L = e(K.abertoEm), M = e(K.salvoEm); return L > M ? L : M; }
function p(K) {
var L = (K && typeof K === "object") ? K : {};
var M = {}, N = [];
(Array.isArray(L.projetos) ? L.projetos : []).forEach(function (P) {
var Q = n(P);
if (!Q) return;
if (M[Q.id] != null) { if (o(Q) > o(N[M[Q.id]])) N[M[Q.id]] = Q; return; }
M[Q.id] = N.length; N.push(Q);
});
N.sort(function (P, Q) { var R = o(P), S = o(Q); return R < S ? 1 : (R > S ? -1 : 0); });
var O = {};
if (L.obras && typeof L.obras === "object") Object.keys(L.obras).forEach(function (P) { if (P && typeof L.obras[P] === "string") O[P] = L.obras[P]; });
return { v: 1, projetos: N, obras: O };
}
function q(K, L) {
var M = p(K), N = n(L);
if (!N) return M;
var O = false;
M.projetos = M.projetos.map(function (P) {
if (P.id !== N.id) return P;
O = true;
var Q = {}; Object.keys(P).forEach(function (R) { Q[R] = P[R]; });
Object.keys(L).forEach(function (R) { if (L[R] !== undefined && R in P) Q[R] = N[R]; });
Q.oculto = L.oculto === true;
return n(Q);
});
if (!O) M.projetos.push(N);
return p(M);
}
function r(K, L) {
var M = p(K);
M.projetos.forEach(function (N) { if (N.id === e(L)) N.oculto = true; });
return M;
}
function s(K, L) {
var M = p(K);
M.projetos = M.projetos.filter(function (N) { return N.id !== e(L); });
return M;
}
function t(K, L) {
var M = p(K).projetos;
for (var N = 0; N < M.length; N++) if (M[N].id === e(L)) return M[N];
return null;
}
function u(K, L) {
return p(K).projetos.filter(function (M) { return !M.oculto; }).slice(0, L > 0 ? L : c);
}
function v(K) {
return p(K).projetos.filter(function (L) { return L.sistema; })
.sort(function (L, M) { var N = L.nome.toLowerCase(), O = M.nome.toLowerCase(); return N < O ? -1 : (N > O ? 1 : 0); });
}
function w(K, L, M, N) {
var O = g(L).toLowerCase();
if (!O) return null;
var P = p(K).projetos;
for (var Q = 0; Q < P.length; Q++) {
var R = P[Q];
if (R.id !== e(N) && R.obraId === e(M) && g(R.nome).toLowerCase() === O) return R;
}
return null;
}
function x(K, L, M) {
var N = p(K);
if (e(L)) N.obras[e(L)] = e(M);
return N;
}
var y = "semobra-";
function z(K) { return String(K == null ? "" : K).indexOf(y) === 0 && String(K).length > y.length; }
function A(K) { return y + String(K || "").replace(/[^A-Za-z0-9_-]+/g, "_"); }
function B(K, L) {
var M = K || {}, N = [];
if (z(M.obra)) { }
else if (!e(M.obra)) N.push("Escolha a obra do projeto — ou crie uma nova pela opção “+ Criar obra nova…”.");
else if (Array.isArray(L) && L.indexOf(e(M.obra)) < 0) N.push("A obra escolhida não existe mais nesta conta. Escolha outra.");
var O = f(M.arquivo);
if (!O) N.push("Dê um nome ao arquivo do projeto.");
else if (!g(O)) N.push("O nome do arquivo ficou vazio depois de tirar o que o Windows não aceita (\\ / : * ? \" < > |).");
return { ok: !N.length, erros: N };
}
function C(K) { return (K < 10 ? "0" : "") + K; }
function D(K, L) {
var M = (L && typeof L.getTime === "function" && !isNaN(L.getTime())) ? L : new Date();
var N = f(K) || "sem obra";
if (N.length > 50) N = N.slice(0, 49).replace(/\s+$/, "") + "…";
return "Modelagem anterior — " + N + " — " + C(M.getDate()) + "/" + C(M.getMonth() + 1) + "/" + M.getFullYear() +
" " + C(M.getHours()) + ":" + C(M.getMinutes());
}
function E(K, L, M) {
var N = f(L), O = N;
for (var P = 2; P < 1000 && w(K, O, M, ""); P++) O = N + " (" + P + ")";
return O;
}
function F(K, L, M) {
var N = K || {}, O = [];
if (!M || typeof M.parede !== "function") return O;
var P = Number(N.largura), Q = Number(N.comprimento), R = Number(N.peDireito), S = Math.round(Number(N.pavimentos));
if (!(P > 0) || !(Q > 0) || !(R > 0) || !(S >= 1)) return O;
var T = Number(L) > 0 ? Number(L) : 0.14, U = 0;
var V = [[0, 0, P, 0], [P, 0, P, Q], [P, Q, 0, Q], [0, Q, 0, 0]];
for (var W = 0; W < S; W++) {
var X = Math.round(W * R * 10000) / 10000;
V.forEach(function (Y) {
var Z = M.parede({ x: Y[0], z: Y[1] }, { x: Y[2], z: Y[3] }, T, R, X);
if (Z) O.push({ op: "criar", id: "e" + (++U), caixa: Z });
});
}
return O;
}
function G(K, L, M) {
var N = e(L), O = e(M);
if (!K || !N || !O || N === O) return K;
var P;
try { P = JSON.stringify(K); } catch (Q) { return K; }
P = P.split("\"" + N + "::").join("\"" + O + "::");
try { return JSON.parse(P); } catch (Q) { return K; }
}
function H(K, L) { return b + e(K) + ":" + e(L); }
function I(K) { return b + e(K) + ":" + d; }
var J = {
PREFIXO: b, TETO_RECENTES: c, EXT: ".opbim",
nomeArquivo: g, nomePadrao: h, assinatura: l, podarVazios: k,
indiceNormal: p, registrar: q, ocultar: r, esquecer: s, obter: t,
recentes: u, doSistema: v, conflitoDeNome: w, marcarObra: x,
validarNovo: B, ehSemObra: z, idSemObra: A, SEM_OBRA: y, paredesRetangulo: F, rechavear: G,
nomeAnterior: D, nomeLivre: E,
chaveIdb: H, chaveIndice: I
};
a.BimProjetos = J;
if (typeof module !== "undefined" && module.exports) module.exports = J;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
