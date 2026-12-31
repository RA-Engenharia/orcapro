/*RA:8157684a2b8b7e535ad226304fb3b2df:039630ea00ecba9814ea78a9c5118bc5*/
(function (a) {
"use strict";
var b = 0.7071;
function c(A, B, C, D, E) {
var F = { id: A, papel: B, dir: C, dnIdx: D || 0 };
if (E) Object.keys(E).forEach(function (G) { F[G] = E[G]; });
return F;
}
var d = [-1, 0, 0], e = [1, 0, 0], f = [0, 0, 1];
var g = [c("a", "passagem", d), c("b", "passagem", [0, 0, 1])];
var h = [c("a", "passagem", d), c("b", "passagem", [b, 0, b])];
var i = [c("a", "passagem", d), c("b", "passagem", e)];
function j(A) { return [c("a", "passagem", d), c("b", "passagem", e), A]; }
var k = [c("m", "montante", d), c("j", "jusante", e)];
var l = {};
function m(A, B, C) {
A.forEach(function (D) {
var E = { portas: B.map(function (F) { return c(F.id, F.papel, F.dir.slice(), F.dnIdx, F.junta ? { junta: F.junta } : null); }) };
if (C) Object.keys(C).forEach(function (F) { E[F] = C[F]; });
l[D] = E;
});
}
m(["joelho90", "curva90", "curva90_curta", "curva_pe_coluna", "joelho90_bolsa_curta", "joelho90_anel_labial", "joelho90_az_anel"], g);
m(["joelho90_visita"], g, { aConferir: true, obs: "a abertura de visita (tampa) do joelho não está modelada como porta" });
m(["joelho90_reducao"], [c("a", "passagem", d, 0), c("b", "passagem", [0, 0, 1], 1)]);
m(["joelho45", "curva45", "curva45_curta", "joelho45_misto"], h);
m(["te"], j(c("c", "derivacao", f)));
m(["te_reducao"], j(c("c", "derivacao", f, 1)));
m(["te_bucha", "te_rosca", "te_transicao"], j(c("c", "ponto", f, 1)));
m(["te_inspecao"], [c("a", "montante", d), c("b", "jusante", e), c("t", "tampa", [0, 1, 0])]);
m(["juncao"], k.concat([c("d", "derivacao", [-b, 0, b])]));
m(["juncao_reducao"], k.concat([c("d", "derivacao", [-b, 0, b], 1)]));
m(["juncao_dupla"], k.concat([c("d1", "derivacao", [-b, 0, b]), c("d2", "derivacao", [-b, 0, -b])]));
m(["juncao_invertida"], k.concat([c("d", "derivacao", [b, 0, b])]), { aConferir: true, usoSo: "ventilacao", naoDeduzir: true,
obs: "ramal contra o fluxo: uso só em ventilação; nunca deduzida automaticamente" });
m(["luva", "luva_correr", "uniao", "uniao_mista", "uniao_flangeada", "transicao", "adaptador_anel_labial", "curva_transposicao"], i);
m(["luva_rosca", "luva_bucha", "adaptador"], [c("a", "passagem", d), c("b", "ponto", e, 1)]);
m(["bucha", "bucha_longa", "luva_reducao", "reducao"], [c("a", "passagem", d, 0), c("b", "passagem", e, 1)]);
m(["adaptador_caixa"], [c("a", "passagem", d), c("b", "ponto", e, 1, { junta: "flange" })]);
m(["joelho_bucha", "joelho_rosca"], [c("a", "passagem", d), c("b", "ponto", f, 1)]);
m(["cap", "plug"], [c("a", "passagem", d)]);
m(["terminal_ventilacao"], [c("a", "passagem", [0, -1, 0])]);
m(["cruzeta"], [c("a", "passagem", d), c("b", "passagem", e), c("c", "passagem", f), c("d", "passagem", [0, 0, -1])]);
var n = { reducao: 1, luva_reducao: 1, bucha: 1, bucha_longa: 1 };
function o(A) {
var B = { id: A.id, papel: A.papel, dir: A.dir.slice(), dnIdx: A.dnIdx };
if (A.junta) B.junta = A.junta;
return B;
}
function p() { return Object.keys(l); }
function q(A) { return l[A] ? l[A].portas.map(o) : []; }
function r(A) {
var B = l[A]; if (!B) return null;
var C = { tipo: A, portas: q(A) };
["aConferir", "usoSo", "naoDeduzir", "obs"].forEach(function (D) { if (B[D] != null) C[D] = B[D]; });
return C;
}
function s(A) {
var B = A == null ? "" : String(A).trim();
return B.split("x").map(function (C) { C = C.trim(); return /^\d+(\.\d+)?$/.test(C) ? Number(C) : C; });
}
function t(A, B, C, D) {
var E = l[B], F = null;
if (E) E.portas.forEach(function (H) { if (H.id === C) F = H; });
if (F && F.papel === "tampa") return null;
if (F && F.junta) return F.junta;
if (F && F.papel === "ponto") return "rosca";
if (A === "ppr") return "termofusao";
if (A === "cpvc" || A === "pvc_soldavel") return "soldavel";
if (A === "pvc_esgoto" || A === "pvc_serie_r") {
var G = String(D == null ? "" : D).toUpperCase();
if (/(^|[^A-Z])JE([^A-Z]|$)|ANEL|ELAST|O['’´`]?\s?RING/.test(G)) return "junta_elastica";
if (/SOLD/.test(G)) return "soldavel";
return "indefinida";
}
return "indefinida";
}
function u(A, B, C, D) {
var E = s(C);
return q(A).map(function (F) {
var G = E.length > F.dnIdx ? E[F.dnIdx] : E[0];
if (typeof G === "number") F.dn = G; else { F.dn = null; if (G != null && G !== "") F.rosca = String(G); }
F.junta = t(B, A, F.id, D);
return F;
});
}
function v(A, B) {
var C = A[0] * B[0] + A[1] * B[1] + A[2] * B[2];
return Math.acos(Math.max(-1, Math.min(1, C))) * 180 / Math.PI;
}
function w(A) {
var B = l[A]; if (!B || B.portas.length !== 2) return null;
return Math.round((180 - v(B.portas[0].dir, B.portas[1].dir)) * 100) / 100;
}
function x(A) {
var B = l[A]; if (!B) return null;
var C = { montante: [], jusante: [], derivacao: [], passagem: [], ponto: [], tampa: [], temSentido: false, gravidadeReducao: !!n[A] };
B.portas.forEach(function (D) { C[D.papel].push(D.id); });
C.temSentido = C.montante.length > 0 || C.jusante.length > 0;
return C;
}
function y(A, B) {
var C = l[A]; if (!C) return 0;
return C.portas.filter(function (D) { return D.papel !== "tampa" && (D.papel !== "ponto" || B); }).length;
}
var z = { tipos: p, portas: q, info: r, portasDe: u, junta: t, deflexao: w, papelNoFluxo: x, ligaTubo: y, partesDn: s };
a.HidPortas = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
