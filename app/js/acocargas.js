/*RA:7cb499259e797449e507c55ae7629d89:1ffe0e4baefeee5c1405efdea88c4a18*/
(function (a) {
"use strict";
function b(l, m) { if (l == null || l === "") return m; var n = Number(l); return isFinite(n) ? n : m; }
function c(l) { return Array.isArray(l) ? l : []; }
function d(l, m) { m = m == null ? 2 : m; var n = (Math.round(l * Math.pow(10, m)) / Math.pow(10, m)).toFixed(m); return n.replace(".", ","); }
var e = "NBR 8800:2008 (Tabelas 1 e 2) — conferir na NBR 8800:2024 / NBR 8681:2025";
var f = {
"G-metalica": { desf: 1.25, fav: 1.00, nome: "peso próprio de estruturas metálicas" },
"G-premoldada": { desf: 1.30, fav: 1.00, nome: "peso próprio de estruturas pré-moldadas" },
"G-industrializado": { desf: 1.35, fav: 1.00, nome: "peso próprio de estruturas moldadas no local e de elementos construtivos industrializados" },
"G-insitu": { desf: 1.40, fav: 1.00, nome: "peso próprio de elementos construtivos industrializados com adições in loco" },
"G-geral": { desf: 1.50, fav: 1.00, nome: "peso próprio de elementos construtivos em geral e equipamentos" },
"G-removivel": { desf: 1.50, fav: 0.00, nome: "permanente removível (instalações, forro, placas solares): desfavorável 1,50, favorável 0" },
"Q-temperatura": { desf: 1.20, nome: "efeito de temperatura" },
"W": { desf: 1.40, nome: "ação do vento" },
"Q-truncada": { desf: 1.20, nome: "ações truncadas" },
"Q": { desf: 1.50, nome: "demais ações variáveis, incluindo as decorrentes do uso e ocupação" }
};
var g = {
"Q-uso-a": { psi0: 0.5, psi1: 0.4, psi2: 0.3, nome: "uso e ocupação: locais sem predominância de pesos e equipamentos fixos por longos períodos nem de elevadas concentrações de pessoas" },
"Q-uso-b": { psi0: 0.7, psi1: 0.6, psi2: 0.4, nome: "uso e ocupação: locais com predominância de pesos e equipamentos fixos por longos períodos ou de elevadas concentrações de pessoas" },
"Q-cobertura": { psi0: 0.8, psi1: 0.7, psi2: 0.6, nome: "bibliotecas, arquivos, depósitos, oficinas, garagens e SOBRECARGAS EM COBERTURAS" },
"W": { psi0: 0.6, psi1: 0.3, psi2: 0.0, nome: "pressão dinâmica do vento nas estruturas em geral" },
"Q-temperatura": { psi0: 0.6, psi1: 0.5, psi2: 0.3, nome: "variações uniformes de temperatura em relação à média anual local" },
"Q-ponte": { psi0: 1.0, psi1: 1.0, psi2: 1.0, nome: "ponte rolante — ψ0 = ψ1 = ψ2 = 1,0 adotados (sem redução, a favor da segurança; a linha da Tabela 2 para pontes rolantes não está transcrita no motor)" }
};
var h = 0.003;
function i(l, m) {
m = m || {};
var n = b(l, 0), o, p, q;
if (n < 1) return { ok: false, q: null, motivo: "NBR 6120:2019, 6.4: a cobertura deve ter no mínimo 1 % de inclinação (informado " + d(n, 1) + " %)." };
if (m.empocamentoVerificado) {
p = 0.25; o = 0.5;
q = "Cobertura com drenagem e rigidez que impedem o empoçamento progressivo, verificada pelo Anexo D: q = 0,25 kN/m² (NBR 6120:2019, 6.4).";
} else {
o = n <= 2 ? 1.0 : (n < 3 ? 2.0 - 0.5 * n : 0.5);
p = Math.min(0.50, Math.max(0.25, 0.50 * o));
q = "q = 0,50·α = 0,50 × " + d(o, 2) + " = " + d(p, 2) + " kN/m² (inclinação i = " + d(n, 1) + " %; α = " + (n <= 2 ? "1,0 para 1 % ≤ i ≤ 2 %" : n < 3 ? "2,0 − 0,5·i para 2 % < i < 3 %" : "0,5 para i ≥ 3 %") + "), em projeção horizontal.";
}
var r = [];
if (n < 2) r.push("Inclinação abaixo de 2 %: a NBR 6120:2019 não recomenda (acúmulo de água, granizo, pó).");
if (n < 5 && !m.empocamentoVerificado) r.push("Inclinação abaixo de 5 %: verificar o empoçamento progressivo (NBR 6120:2019, Anexo D).");
return { ok: true, q: p, alfa: o, texto: q, referencia: "ABNT NBR 6120:2019, 6.4 e Figura 2", concentrada: 1.0,
concentradaTexto: "Cada terça (elemento isolado da cobertura) também é verificada para 1 kN concentrado na posição mais desfavorável, isolado das demais variáveis, além do permanente (NBR 6120:2019, 6.4).",
avisos: r };
}
function j(l, m) {
m = m || {};
var n = c(l).filter(function (G) { return G.tipo === "G"; }),
o = c(l).filter(function (G) { return G.tipo === "Q"; }),
p = c(l).filter(function (G) { return G.tipo === "W"; });
function q(G, H) { var I = f[G.categoria || "G-metalica"] || f["G-metalica"]; return H ? I.fav : I.desf; }
function r(G) { return G.tipo === "W" ? f.W.desf : (f[G.categoria] || f.Q).desf; }
function s(G, H) { var I = g[G.tipo === "W" ? "W" : (G.categoria || "Q-cobertura")] || g["Q-cobertura"]; return I[H]; }
function t(G) { var H = b(G.direcao, 90) * Math.PI / 180; return [Math.round(Math.sin(H) * 1e6) / 1e6, 0, Math.round(Math.cos(H) * 1e6) / 1e6]; }
var u = [], v = 0;
function w(G, H, I, J, K) {
v++;
var L = { id: (H === "ELU" ? "ELU" : H === "ELS-rara" ? "ELSr" : H === "ELS-frequente" ? "ELSf" : "ELSq") + v, nome: G, tipo: H, fatores: I, descricao: J };
if (H === "ELU") { L.segundaOrdem = m.segundaOrdem !== false; if (m.nocional !== false && K) L.nocional = { fracao: h, dir: K }; }
u.push(L);
}
function x(G) { return d(G, 2); }
var y = {}, z = [];
o.forEach(function (G) { if (G.exclusivo) { if (!y[G.exclusivo]) { y[G.exclusivo] = []; z.push(G.exclusivo); } y[G.exclusivo].push(G); } });
var A = o.filter(function (G) { return !G.exclusivo; });
function B(G) {
var H = [[]];
z.forEach(function (I) { if (G && G.exclusivo === I) return; var J = []; H.forEach(function (K) { y[I].forEach(function (L) { J.push(K.concat([L])); }); }); H = J; });
return H;
}
function C(G) { return G.length ? " [" + G.map(function (H) { return H.id; }).join(", ") + "]" : ""; }
var D = m.nocionalDirecoes || [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
function E(G) { return Math.abs(G[0]) > 0.5 ? (G[0] > 0 ? "+X" : "−X") : (G[2] > 0 ? "+Z" : "−Z"); }
o.forEach(function (G) {
D.forEach(function (H, I) {
B(G).forEach(function (J) {
var K = {}, L = [];
n.forEach(function (M) { K[M.id] = q(M, false); L.push(x(q(M, false)) + "·" + M.id); });
K[G.id] = r(G); L.push(x(r(G)) + "·" + G.id);
A.concat(J).forEach(function (M) { if (M !== G) { K[M.id] = r(M) * s(M, "psi0"); L.push(x(r(M) * s(M, "psi0")) + "·" + M.id); } });
w(G.nome + " principal" + (D.length > 1 ? " (nocional " + (D.length > 2 ? E(H) : (H[0] ? "X" : "Z")) + ")" : "") + C(J), "ELU", K, L.join(" + "), H);
});
});
});
if (!o.length && n.length) D.forEach(function (G) { var H = {}; n.forEach(function (I) { H[I.id] = q(I, false); }); w("Permanentes", "ELU", H, n.map(function (I) { return x(q(I, false)) + "·" + I.id; }).join(" + "), G); });
p.forEach(function (G) {
var H = t(G);
if (o.length) {
B(null).forEach(function (K) {
var L = {}, M = [];
n.forEach(function (N) { L[N.id] = q(N, false); M.push(x(q(N, false)) + "·" + N.id); });
L[G.id] = r(G); M.push(x(r(G)) + "·" + G.id);
A.concat(K).forEach(function (N) { L[N.id] = r(N) * s(N, "psi0"); M.push(x(r(N) * s(N, "psi0")) + "·" + N.id); });
w(G.nome + " principal + sobrecarga" + C(K), "ELU", L, M.join(" + "), H);
});
o.forEach(function (K) {
var L = {}, M = [];
n.forEach(function (N) { L[N.id] = q(N, false); M.push(x(q(N, false)) + "·" + N.id); });
L[K.id] = r(K); M.push(x(r(K)) + "·" + K.id);
L[G.id] = r(G) * s(G, "psi0"); M.push(x(r(G) * s(G, "psi0")) + "·" + G.id);
w(K.nome + " principal + " + G.nome, "ELU", L, M.join(" + "), H);
});
}
var I = {}, J = [];
n.forEach(function (K) { I[K.id] = q(K, true); J.push(x(q(K, true)) + "·" + K.id); });
I[G.id] = r(G); J.push(x(r(G)) + "·" + G.id);
w(G.nome + " principal, permanente favorável", "ELU", I, J.join(" + "), H);
});
function F(G, H, I, J, K) {
var L = {}, M = [];
n.forEach(function (N) { L[N.id] = 1; M.push(N.id); });
if (I) { L[I.id] = 1; M.push(I.id); }
J.forEach(function (N) { var O = s(N, K); if (O) { L[N.id] = O; M.push(d(O, 1) + "·" + N.id); } });
w(G, H, L, M.join(" + "));
}
o.forEach(function (G) { B(G).forEach(function (H) { F(G.nome + " (rara)" + C(H), "ELS-rara", G, A.concat(H).filter(function (I) { return I !== G; }), "psi1"); }); });
p.forEach(function (G) { B(null).forEach(function (H) { F(G.nome + " (rara)" + C(H), "ELS-rara", G, A.concat(H), "psi1"); }); });
p.forEach(function (G) { var H = {}; H[G.id] = 1; w(G.nome + " — só o vento (deslocamento horizontal)", "ELS-rara", H, G.id); });
if (n.length) B(null).forEach(function (G) { F("Quase permanente" + C(G), "ELS-qp", null, A.concat(G).concat(p), "psi2"); });
return u;
}
var k = { EDICAO: e, GAMA_F: f, PSI: g, NOCIONAL: h, sobrecargaCobertura: i, combinacoes: j };
a.AcoCargas = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
