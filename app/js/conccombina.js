/*RA:4e46ebfb20ab2cafca1c20d240248715:d7bf9f0a03a5d158b92787bc092283ed*/
(function (a) {
"use strict";
function b(i, j) { if (a[i]) return a[i]; if (typeof require === "function") { try { return require(j); } catch (k) {} } return null; }
function c() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function d(i) { return Array.isArray(i) ? i : []; }
function e(i, j) { var k = c(); return k ? k.v(i, j) : j; }
function f(i) { return Math.round(i * 1000) / 1000; }
function g(i, j) {
j = j || {};
var k = [], l = j.uso || "resid";
if (["resid", "comercial", "biblioteca"].indexOf(l) < 0) return { ok: false, motivo: "uso desconhecido: " + l };
var m = d(i).map(function (G) { return G.id; });
var n = ["PP", "REV", "ALV"].filter(function (G) { return m.indexOf(G) >= 0; }), o = m.indexOf("SC") >= 0;
var p = m.filter(function (G) { return /^W[+-][XZ]$/.test(G); });
var q = e("gammaG_normal_desfavoravel", 1.4), r = e("gammaG_normal_favoravel", 1.0), s = e("gammaQ_normal", 1.4);
var t = { p0: e("psi_" + l + "_0", null), p1: e("psi_" + l + "_1", null), p2: e("psi_" + l + "_2", null) };
var u = { p0: e("psi_vento_0", 0.6), p1: e("psi_vento_1", 0.3), p2: e("psi_vento_2", 0) };
var v = [], w = 0;
function x(G, H) { var I = {}; n.forEach(function (J) { I[J] = G; }); Object.keys(H || {}).forEach(function (J) { if (H[J]) I[J] = H[J]; }); return I; }
function y(G, H, I, J) { w++; v.push({ id: G + w, nome: H, tipo: G, fatores: I, norma: J }); }
var z = "NBR 6118 Tabela 11.3 (11.8.2.4), γf da Tabela 11.1, ψ da Tabela 11.2";
if (o) { var A = x(q, { SC: s }); y("ELU", "1,4·G + 1,4·SC", A, z); }
var B = d(i).filter(function (G) { return G.tipo === "desaprumo"; });
function C(G) { return B.filter(function (H) { return H.regime === "combinado" && H.vento === G; })[0]; }
function D(G) { return B.filter(function (H) { return H.regime === "so-desaprumo" && H.vento === G; })[0]; }
p.forEach(function (G) {
var H = C(G), I = H ? " + " + H.id + " (desaprumo combinado, 11.3.3.4.1-c)" : "";
if (D(G)) return;
if (o) { var J = x(q, { SC: s }); J[G] = f(s * u.p0); if (H) J[H.id] = J[G]; y("ELU", "1,4·G + 1,4·SC + 1,4·ψ0·" + G + I + " (ψ0 vento " + u.p0 + ")", J, z); }
var K = x(q, {}); K[G] = s; if (H) K[H.id] = s; if (o) K.SC = f(s * t.p0); y("ELU", "1,4·G + 1,4·" + G + I + (o ? " + 1,4·ψ0·SC (ψ0 " + t.p0 + ")" : ""), K, z);
var L = x(r, {}); L[G] = s; if (H) L[H.id] = s; y("ELU", "1,0·G(favorável) + 1,4·" + G + I, L, z + " — permanente favorável γg = 1,0");
});
B.filter(function (G) { return G.regime === "so-desaprumo"; }).forEach(function (G) {
var H = x(q, o ? { SC: s } : {}); H[G.id] = s; y("ELU", "1,4·G" + (o ? " + 1,4·SC" : "") + " + 1,4·" + G.id + " (só desaprumo)", H, "NBR 6118:2023 11.3.3.4.1 e Em1:2026 Fig. 11.1; Tabela 11.1");
});
if (n.length) y("ELU", "1,4·G (permanentes sós)", x(q, {}), z);
var E = x(1, {}); if (o) E.SC = t.p2;
y("ELS-QP", "Quase permanente: G + ψ2·SC (ψ2 " + t.p2 + ")", E, "NBR 6118 11.7.2 e 11.8.3 — γf2 = ψ2");
if (o) { var F = x(1, { SC: t.p1 }); y("ELS-F", "Frequente: G + ψ1·SC (ψ1 " + t.p1 + ")", F, "NBR 6118 11.7.2 e 11.8.3 — γf2 = ψ1"); }
p.forEach(function (G) {
var H = x(1, {}); H[G] = u.p1; if (o) H.SC = t.p2; y("ELS-F", "Frequente: G + ψ1·" + G + " + ψ2·SC (ψ1 vento " + u.p1 + ")", H, "NBR 6118 11.7.2 e 11.8.3 — γf2 = ψ1");
});
if (!p.length) k.push("Sem vento informado: nenhuma combinação com vento (ELU e ELS) foi gerada.");
if (!o) k.push("Sem sobrecarga: combinações só com permanentes.");
return { ok: true, combinacoes: v, psi: { SC: t, vento: u, uso: l }, avisos: k };
}
var h = { gerar: g };
a.ConcCombina = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
