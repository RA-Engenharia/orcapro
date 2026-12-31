/*RA:87b454b59db8711c2e27d5c573c9de05:e712a021dd9b4e31a853fa2293feedbd*/
(function (a) {
"use strict";
function b() { return a.FolhaFormas; }
function c(I) { return I == null ? "" : String(I); }
function d(I) { return Array.isArray(I) ? I : []; }
function e(I, J) { var K = Number(I); return isFinite(K) && I !== null && I !== "" ? K : J; }
function f(I, J, K) { return Math.max(J, Math.min(K, I)); }
function g(I) { return Math.round(I * 1000) / 1000; }
var h = 300, i = 30, j = 0.716;
var k = ["todas", "externas", "nenhuma"], l = ["centro", "esq", "dir"];
var m = { folhas: 1, vistas: 1, revisoes: 1, esquadrias: 1, cobertura: 1, demolicao: 1, construcao: 1 };
function n(I, J, K) {
var L = a.SvgPdf;
return L && L.largura ? L.largura(String(I), J, !!K) : String(I).length * J * 0.55;
}
function o(I) {
var J = c(I).replace(/\r\n?/g, "\n").replace(/\n+$/, "");
if (!J) return [];
var K = J.split("\n"), L = J.indexOf("\t") >= 0 ? "\t" : (K.every(function (M) { return M.indexOf(";") >= 0; }) ? ";" : null);
return q(K.map(function (M) { return L ? M.split(L).map(function (N) { return N.replace(/^"(.*)"$/, "$1").trim(); }) : [M.trim()]; }));
}
function p(I) { return d(I).map(function (J) { return d(J).map(function (K) { return c(K).replace(/[\t\n]/g, " "); }).join("\t"); }).join("\n"); }
function q(I) {
var J = d(I).slice(0, h), K = 0;
J.forEach(function (L) { K = Math.max(K, d(L).length); });
K = Math.min(i, Math.max(1, K));
return J.map(function (L) { var M = []; for (var N = 0; N < K; N++) M.push(c(d(L)[N]).slice(0, 300)); return M; });
}
function r(I, J) { var K = []; for (var L = 0; L < I; L++) { var M = []; for (var N = 0; N < J; N++) M.push(L === 0 ? "Coluna " + (N + 1) : ""); K.push(M); } return K; }
function s(I, J, K) {
var L = J / j, M = I[0].length, N = [];
for (var O = 0; O < M; O++) {
var P = 0;
I.forEach(function (Q, R) { P = Math.max(P, n(Q[O], L, K && R === 0)); });
N.push(g(f(P + 2 * J * 0.8, 8, 140)));
}
return N;
}
function t(I) {
var J = /^\s*([A-Za-z]{1,2})(\d{1,3})\s*$/.exec(c(I)); if (!J) return null;
var K = 0, L = J[1].toUpperCase(); for (var M = 0; M < L.length; M++) K = K * 26 + (L.charCodeAt(M) - 64);
var N = +J[2]; return N >= 1 ? { l: N - 1, c: K - 1 } : null;
}
function u(I) {
var J = c(I).split(":"); if (J.length !== 2) return null;
var K = t(J[0]), L = t(J[1]); if (!K || !L) return null;
var M = { l: Math.min(K.l, L.l), c: Math.min(K.c, L.c) };
M.nl = Math.abs(K.l - L.l) + 1; M.nc = Math.abs(K.c - L.c) + 1;
return M.nl * M.nc > 1 ? M : null;
}
function v(I, J) { var K = ""; J++; while (J > 0) { K = String.fromCharCode(65 + (J - 1) % 26) + K; J = Math.floor((J - 1) / 26); } return K + (I + 1); }
function w(I) { return d(I).map(function (J) { return v(J.l, J.c) + ":" + v(J.l + J.nl - 1, J.c + J.nc - 1); }).join("; "); }
function x(I, J) { return !(I.l + I.nl <= J.l || J.l + J.nl <= I.l || I.c + I.nc <= J.c || J.c + J.nc <= I.c); }
function y(I, J, K) {
var L = [];
d(I).slice(0, 200).forEach(function (M) {
if (!M) return;
var N = { l: Math.round(e(M.l, -1)), c: Math.round(e(M.c, -1)), nl: Math.round(e(M.nl, 1)), nc: Math.round(e(M.nc, 1)) };
if (N.l < 0 || N.c < 0 || N.nl < 1 || N.nc < 1 || N.nl * N.nc < 2 || N.l + N.nl > J || N.c + N.nc > K) return;
if (L.some(function (O) { return x(O, N); })) return;
L.push(N);
});
return L;
}
function z(I) {
if (!I || typeof I !== "object") return null;
var J = null;
if (I.tipo === "bim" && I.id) J = { tipo: "bim", id: c(I.id).slice(0, 60) };
else if (I.tipo === "cat" && /^[a-z_]{2,40}$/.test(c(I.cat))) J = { tipo: "cat", cat: I.cat };
else if (I.tipo === "lista" && m[I.qual]) J = { tipo: "lista", qual: I.qual };
if (!J) return null;
var K = Math.round(e(I.de, 0)), L = I.ate == null ? null : Math.round(e(I.ate, 0));
if (K > 0) J.de = K; if (L != null && L > K) J.ate = L;
return J;
}
var A = {
rotulo: "Tabela",
normalizar: function (I, J) {
var K = q(I.cel); if (!K.length) return null;
var L = K.length, M = K[0].length;
J.cel = K;
J.alt = g(f(e(I.alt, 2), 1.2, 10));
J.rh = g(f(e(I.rh, J.alt * 2.4), J.alt * 1.4, 40));
J.cab = I.cab !== false;
J.tit = c(I.tit).slice(0, 160);
J.bordas = k.indexOf(I.bordas) >= 0 ? I.bordas : "todas";
J.alin = l.indexOf(I.alin) >= 0 ? I.alin : "centro";
J.esp = g(f(e(I.esp, 0.18), 0.05, 1.4));
J.cor = /^#[0-9a-fA-F]{6}$/.test(c(I.cor)) ? c(I.cor) : "#000000";
J.fundo = /^#[0-9a-fA-F]{6}$/.test(c(I.fundo)) ? c(I.fundo) : (I.fundo === "" ? "" : "#eef2f5");
var N = d(I.larg).map(function (P) { return e(P, 0); });
J.larg = N.length === M && N.every(function (P) { return P > 0; }) ? N.map(function (P) { return g(f(P, 3, 800)); }) : s(K, J.alt, J.cab);
J.juntas = y(I.juntas, L, M);
var O = z(I.fonte); if (O) J.fonte = O;
J.x = g(e(I.x, 0)); J.y = g(e(I.y, 0));
J.w = g(J.larg.reduce(function (P, Q) { return P + Q; }, 0));
J.h = g((J.tit ? B(J) : 0) + L * J.rh);
return J;
},
primitivas: function (I) {
var J = [], K = I.cel, L = K.length, M = K[0].length, N = I.alt / j, O = I.tit ? B(I) : 0, P = I.y + O;
var Q = [I.x]; I.larg.forEach(function (ga) { Q.push(Q[Q.length - 1] + ga); });
var R = Q[M] - I.x, S = {}, T = {};
d(I.juntas).forEach(function (ga) { for (var ha = ga.l; ha < ga.l + ga.nl; ha++) for (var ia = ga.c; ia < ga.c + ga.nc; ia++) if (ha !== ga.l || ia !== ga.c) S[ha + "," + ia] = 1; T[ga.l + "," + ga.c] = ga; });
function U(ga, ha, ia, ja, ka) {
var la = { t: "poli", pts: [[g(ga), g(ha)], [g(ga + ia), g(ha)], [g(ga + ia), g(ha + ja)], [g(ga), g(ha + ja)]], fechada: true };
for (var ma in ka) la[ma] = ka[ma];
return la;
}
J.push(U(I.x, I.y, R, I.h, { so: "encaixe" }));
if (I.tit) J.push({ t: "texto", x: g(I.x), y: g(I.y + N * 1.15 * 0.9), h: g(N * 1.25), s: I.tit, ancora: "start", negrito: true });
var V, W;
for (V = 0; V < L; V++) for (W = 0; W < M; W++) {
if (S[V + "," + W]) continue;
var X = T[V + "," + W], Y = (X ? Q[W + X.nc] : Q[W + 1]) - Q[W], Z = I.rh * (X ? X.nl : 1), _ = Q[W], $ = P + V * I.rh, aa = I.cab && V === 0;
if (aa && I.fundo) J.push(U(_, $, Y, Z, { preench: I.fundo, semTraco: true, semDxf: true }));
if (I.bordas === "todas") J.push(U(_, $, Y, Z, {}));
var ba = K[V][W];
if (!ba) continue;
var ca = N, da = n(ba, ca, aa), ea = Math.max(0.5, Y - I.alt * 0.8);
if (da > ea) ca = Math.max(N * 0.5, N * ea / da);
if (n(ba, ca, aa) > ea) { while (ba.length > 1 && n(ba + "…", ca, aa) > ea) ba = ba.slice(0, -1); ba += "…"; }
var fa = aa ? "centro" : I.alin;
J.push({ t: "texto", x: g(fa === "esq" ? _ + I.alt * 0.4 : fa === "dir" ? _ + Y - I.alt * 0.4 : _ + Y / 2), y: g($ + Z / 2 + ca * j / 2), h: g(ca), s: ba,
ancora: fa === "esq" ? "start" : fa === "dir" ? "end" : "middle", negrito: aa });
}
if (I.bordas === "externas") {
J.push(U(I.x, P, R, L * I.rh, {}));
if (I.cab && L > 1) J.push({ t: "linha", p: [g(I.x), g(P + I.rh), g(I.x + R), g(P + I.rh)] });
}
return J;
}
};
function B(I) { return g(I.alt / j * 1.25 * 1.5); }
function C(I, J, K) {
var L = I.y + (I.tit ? B(I) : 0), M = Math.floor((K - L) / I.rh), N = I.x, O = -1;
for (var P = 0; P < I.larg.length; P++) { if (J >= N && J < N + I.larg[P]) { O = P; break; } N += I.larg[P]; }
if (M < 0 || M >= I.cel.length || O < 0) return null;
var Q = d(I.juntas).filter(function (R) { return M >= R.l && M < R.l + R.nl && O >= R.c && O < R.c + R.nc; })[0];
return Q ? { l: Q.l, c: Q.c } : { l: M, c: O };
}
function D(I, J) {
var K = d(J && J.cabecalho).map(c), L = d(J && J.linhas);
var M = I && I.de ? I.de : 0, N = I && I.ate != null ? I.ate : L.length;
return q([K].concat(L.slice(M, N)));
}
function E(I) {
var J = d(I && I.colunas).filter(function (M) { return !M.oculto; });
if (!J.length) return null;
function K(M) { return J.map(function (N, O) { var P = c(M.textos ? M.textos[N.id] : ""); return O === 0 && !P ? c(M.titulo) : O === 0 && M.titulo && M.tipo !== "item" ? M.titulo + " " + P : P; }); }
var L = [];
d(I.linhas).forEach(function (M) {
if (M.tipo === "cabecalho") L.push(J.map(function (N, O) { return O ? "" : c(M.titulo); }));
else L.push(K(M));
});
if (I.totalGeral) L.push(K(I.totalGeral));
return { cabecalho: J.map(function (M) { return M.titulo + (M.un ? " (" + M.un + ")" : ""); }), linhas: L };
}
var F = {
tubo: { titulo: "QUANTITATIVO DE TUBOS", def: { nome: "Quantitativo de tubos", categoria: "tubo", tipo: "quantidades",
campos: ["RBS_PIPING_SYSTEM_TYPE_PARAM", "RBS_CALCULATED_SIZE", "CURVE_ELEM_LENGTH"], ordenar: [{ param: "RBS_PIPING_SYSTEM_TYPE_PARAM" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } },
conexao_tubo: { titulo: "QUANTITATIVO DE CONEXÕES", def: { nome: "Quantitativo de conexões", categoria: "conexao_tubo", tipo: "quantidades",
campos: ["RA_MEP_CONEXAO", "RBS_CALCULATED_SIZE", "RA_CONTAGEM"], ordenar: [{ param: "RA_MEP_CONEXAO" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } },
acessorio_tubo: { titulo: "QUANTITATIVO DE ACESSÓRIOS", def: { nome: "Quantitativo de acessórios", categoria: "acessorio_tubo", tipo: "quantidades",
campos: ["RA_MEP_VARIANTE", "RBS_CALCULATED_SIZE", "RA_CONTAGEM"], ordenar: [{ param: "RA_MEP_VARIANTE" }, { param: "RBS_CALCULATED_SIZE" }], itemizar: false, totalGeral: true, filtroFase: "tudo" } }
};
function G(I, J) {
var K = I.cab ? 1 : 0, L = I.cel.length - K; J = Math.round(e(J, 0));
if (!(J >= 1 && J < L)) return null;
function M() { return JSON.parse(JSON.stringify(I)); }
var N = M(), O = M(), P = K + J;
N.cel = I.cel.slice(0, P); O.cel = I.cel.slice(0, K).concat(I.cel.slice(P));
N.juntas = d(I.juntas).filter(function (R) { return R.l + R.nl <= P; });
O.juntas = d(I.juntas).filter(function (R) { return R.l >= P || (K && R.l === 0 && R.nl === 1); }).map(function (R) { var S = { l: R.l >= P ? R.l - P + K : R.l, c: R.c, nl: R.nl, nc: R.nc }; return S; });
if (I.fonte) {
var Q = I.fonte.de || 0;
N.fonte.de = Q; N.fonte.ate = Q + J; O.fonte.de = Q + J; if (I.fonte.ate != null) O.fonte.ate = I.fonte.ate; else delete O.fonte.ate;
}
if (O.tit && !/\(continuação\)$/.test(O.tit)) O.tit += " (continuação)";
O.x = g(I.x + I.w + 5); delete O.fixa;
return [N, O];
}
var H = { DEF: A, deTexto: o, paraTexto: p, vazia: r, celulaEm: C, celulasDe: D, deSaida: E, lerFaixa: u, faixas: w, juntasValidas: y, dividir: G, nomeRef: v, PRONTAS: F, LISTAS: m, alturaTitulo: B };
a.FolhaQuadro = H;
if (b() && b().registrar) b().registrar("quadro", A);
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
