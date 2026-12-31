/*RA:9a0dc8754c843c9d58fea6fc6608c1e7:eea7f87cdee57ceebd63f566511fb46a*/
(function (a) {
"use strict";
function b(B) { return Array.isArray(B) ? B : []; }
function c(B) { return B == null ? B : JSON.parse(JSON.stringify(B)); }
function d(B) { return B === null || B === undefined || B === "" || (typeof B === "number" && !isFinite(B)); }
var e = {};
var f = null;
function g(B) {
var C = { tabelas: {}, pendentes: [], fixture: false, arquivos: [] };
if (!B) return C;
var D = Array.isArray(B) ? B : (B.tabelas && !B.norma && B.gerado !== undefined ? null : [B]);
if (!D) {
C.fixture = !!B.fixture;
C.arquivos = b(B.arquivos).slice();
Object.keys(B.tabelas || {}).forEach(function (E) { C.tabelas[E] = B.tabelas[E]; });
C.pendentes = b(B.pendentes).map(h);
return C;
}
D.forEach(function (E) {
if (!E) return;
if (E.fixture) C.fixture = true;
C.arquivos.push({ norma: E.norma || "", edicao: E.edicao || "", arquivo: E.arquivo || "" });
Object.keys(E.tabelas || {}).forEach(function (F) {
var G = c(E.tabelas[F]);
if (G.norma == null) G.norma = E.norma || "";
if (G.edicao == null) G.edicao = E.edicao || "";
C.tabelas[F] = G;
});
b(E.pendentes).forEach(function (F) { var G = h(F); if (G.norma == null || G.norma === "") G.norma = E.norma || ""; C.pendentes.push(G); });
});
return C;
}
function h(B) { return typeof B === "string" ? { chave: B, motivo: "sem fonte (pendente na F1)" } : { chave: B.chave, motivo: B.motivo || "sem fonte (pendente na F1)", norma: B.norma }; }
function i() {
if (f) return f;
var B = a.HidNormasDados;
if (!B && typeof require === "function") { try { B = require("./hidnormasdados.js"); } catch (C) { B = null; } }
f = g(B);
return f;
}
function j(B) { f = g(B); return f; }
function k() { f = null; }
function l() { return !!i().fixture; }
function m(B) { return Object.prototype.hasOwnProperty.call(e, B) ? e[B] : B; }
function n(B) {
var C = m(B), D = i().tabelas[C];
if (!D) return null;
var E = b(D.colunas), F;
if (Array.isArray(D.dados)) {
F = D.dados.map(function (G) {
if (Array.isArray(G)) { var H = {}; E.forEach(function (I, J) { H[I] = G[J]; }); return H; }
return c(G);
});
} else if (D.dados !== undefined && D.dados !== null && typeof D.dados !== "object") {
F = [{ valor: D.dados }];
if (!E.length) E = ["valor"];
} else F = [];
return { chave: C, pedida: B, titulo: D.titulo || "", unidade: D.unidade || "", norma: D.norma || "", edicao: D.edicao || "",
fonte: c(D.fonte) || null, colunas: E.slice(), linhas: F, pendente: !!D.pendente };
}
function o(B, C) {
var D = Object.keys(C || {});
for (var E = 0; E < D.length; E++) {
var F = D[E], G = C[F], H = B[F];
if (H === "*") continue;
if (typeof G === "number" || (typeof H === "number" && !isNaN(Number(G)))) { if (Number(H) !== Number(G)) return false; }
else if (String(H) !== String(G)) return false;
}
return true;
}
function p(B, C) {
var D = i().tabelas[m(B)]; if (!D) return null;
if (!Array.isArray(D.dados)) return n(B).linhas.filter(function (I) { return o(I, C); });
var E = b(D.colunas), F = Object.keys(C || {}), G = F.map(function (I) { return E.lastIndexOf(I); }), H = [];
D.dados.forEach(function (I) {
if (!Array.isArray(I)) { if (o(I || {}, C)) H.push(c(I)); return; }
var J = {}; F.forEach(function (L, M) { if (G[M] >= 0) J[L] = I[G[M]]; });
if (!o(J, C)) return;
var K = {}; E.forEach(function (L, M) { K[L] = I[M]; }); H.push(K);
});
return H;
}
function q(B, C) {
var D = p(B, C); if (!D) return [];
var E = D.filter(function (F) { return !Object.keys(C || {}).some(function (G) { return F[G] === "*"; }); });
return E.concat(D.filter(function (F) { return E.indexOf(F) < 0; }));
}
function r(B) {
var C = m(B), D = i().tabelas[C]; if (!D) return null;
var E = c(D.fonte) || {};
return { chave: C, titulo: D.titulo || "", norma: D.norma || "", edicao: D.edicao || "", doc: E.doc || "", url: E.url || "", pagina: E.pagina == null ? "" : E.pagina,
tabela: E.tabela || "", tipo: E.tipo || "", unidade: D.unidade || "",
exemplarLicenciado: E.exemplarLicenciado === false ? false : undefined, obs: E.exemplarLicenciado === false ? (E.obs || "") : undefined };
}
function s(B) { var C = Object.keys(B || {}); return C.length ? "[" + C.map(function (D) { return D + "=" + B[D]; }).join(", ") + "]" : ""; }
function t(B, C, D) {
var E = D || "valor", F = B + s(C) + (E !== "valor" ? "." + E : "");
var G = i().pendentes.filter(function (L) { return L.chave === m(B); })[0];
var H = n(B);
if (!H) return { ok: false, chave: B, ref: F, motivo: G ? G.motivo : "tabela " + B + " não carregada (dados-fonte/hidro/normas)" };
if (H.pendente) return { ok: false, chave: B, ref: F, motivo: "tabela " + B + " marcada pendente na fonte" };
if (!H.fonte || !H.fonte.doc || !H.fonte.tipo) return { ok: false, chave: B, ref: F, motivo: "tabela " + B + " sem fonte (doc/tipo) — valor sem fonte não entra no cálculo" };
var I = q(B, C);
if (!I.length) return { ok: false, chave: B, ref: F, motivo: "nenhuma linha de " + B + " com " + (s(C) || "esse critério") };
var J = I[0][E];
if (d(J)) return { ok: false, chave: B, ref: F, motivo: "coluna \"" + E + "\" vazia em " + B + s(C) };
var K = r(B);
if (I[0].fonte && typeof I[0].fonte === "object") K = u(K, I[0].fonte);
else if (typeof I[0].fonte === "string" && I[0].fonte) K = u(K, { doc: I[0].fonte });
return { ok: true, valor: J, linha: I[0], chave: B, ref: F, fonte: K, unidade: H.unidade };
}
function u(B, C) { var D = c(B) || {}; Object.keys(C || {}).forEach(function (E) { if (!d(C[E])) D[E] = C[E]; }); return D; }
function v(B, C, D) { var E = t(B, C, D); return E.ok ? E.valor : null; }
function w(B) { var C = String(B == null ? "" : B).toLowerCase(); try { C = C.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (D) {} return C.replace(/\s+/g, " ").trim(); }
function x(B, C, D) {
var E = "ap.idf[" + B + "]", F = w(B);
var G = n("ap.idf");
if (!G) return { ok: false, ref: E, motivo: "tabela ap.idf não carregada (dados-fonte/hidro/normas)" };
var H = F ? G.linhas.filter(function (S) { return w(S.localidade) === F; })[0] : null;
if (!H) return { ok: false, ref: E, motivo: "sem equação de chuva (IDF) para " + B };
var I = t("ap.idf", { localidade: H.localidade }, "K");
if (!I.ok) return { ok: false, ref: E, motivo: I.motivo };
var J = Number(C), K = Number(D), L = Number(H.K), M = Number(H.a), N = Number(H.b), O = Number(H.c);
if (!(J > 0) || !(K > 0) || !isFinite(L + M + N + O)) return { ok: false, ref: E, motivo: "T ou t inválido para a equação IDF de " + H.localidade };
var P = d(H.t_min_validade_min) ? null : Number(H.t_min_validade_min), Q = d(H.t_max_validade_min) ? null : Number(H.t_max_validade_min);
if ((P != null && K < P) || (Q != null && K > Q)) return { ok: false, ref: E, motivo: "t = " + K + " min fora da faixa de validade da equação de " + H.localidade + " (" + P + " a " + Q + " min)" };
var R = L * Math.pow(J, M) / Math.pow(K + N, O);
return { ok: true, valor_mm_h: R, localidade: H.localidade, K: L, a: M, b: N, c: O, T: J, t: K, fonte: I.fonte, linha: H };
}
function y(B, C, D) { var E = t(B, C, D); return E.ok ? null : { chave: B, ref: E.ref, motivo: E.motivo }; }
function z() {
var B = {}, C = [], D = {}, E = [];
function F(I) { if (!B[I.fonte.chave]) { B[I.fonte.chave] = I.fonte; C.push(I.fonte.chave); } }
function G(I, J) {
if (!D[I.ref]) { D[I.ref] = { chave: I.chave, ref: I.ref, motivo: I.motivo, usadoEm: [] }; E.push(I.ref); }
if (J && D[I.ref].usadoEm.indexOf(J) < 0) D[I.ref].usadoEm.push(J);
}
var H = {
fixture: l(),
consulta: function (I, J, K, L) {
var M = t(I, J, K);
if (M.ok) F(M); else G(M, L);
return M;
},
linhas: function (I, J, K) {
var L = n(I);
var M = t(I, null, L && L.colunas.length ? L.colunas[0] : "valor");
if (!M.ok) { G(M, K); return null; }
F(M);
return q(I, J);
},
usouFonte: function (I) { if (I && I.chave && !B[I.chave]) { B[I.chave] = I; C.push(I.chave); } },
pendencia: function (I, J, K) { G({ chave: I, ref: I, motivo: J }, K); },
normas: function () { return C.map(function (I) { return B[I]; }); },
pendencias: function () { return E.map(function (I) { return D[I]; }); },
temPendencia: function () { return E.length > 0; }
};
return H;
}
var A = {
VERSAO: 1, APELIDOS: e,
carregar: j, reiniciar: k, ehFixture: l, normalizar: g,
tabela: n, linhas: q, consulta: t, valor: v, fonte: r, pendente: y, idf: x,
contexto: z,
chaves: function () { return Object.keys(i().tabelas); },
pendentesDaFonte: function () { return i().pendentes.slice(); }
};
a.HidNormas = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
