/*RA:1fbeabcc1c3034afdb3188e6dd9e2b23:587192c7c6b5006b9bc1768dcfa30ccd*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { } } return null; }
function c() { return b("SteelFrame", "./steelframe.js"); }
function d(B, C) { if (B == null || !isFinite(B)) return "-"; C = C == null ? 2 : C; return (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
function e(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(B) { return B == null ? "#7d8894" : (B <= 0.7 ? "#1f9d55" : (B <= 0.9 ? "#d4b106" : (B <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
function g() { var B = c(), C = []; if (B) for (var D in B.MONTANTES) C.push([D, D + " mm"]); return C; }
function h() {
var B = b("AcoMateriais", "./acomateriais.js"), C = [];
if (B) B.ACOS.forEach(function (D) { if (D.tipo === "frio" && /7008/.test(D.id)) C.push([D.id, D.id + " (fy " + D.fy + " MPa)"]); });
return C;
}
var i = [
{ k: "H", rotulo: "Altura da parede", un: "m", tipo: "num", padrao: "2,8", grupo: "Parede" },
{ k: "L", rotulo: "Comprimento da parede", un: "m", tipo: "num", padrao: "4,8", grupo: "Parede" },
{ k: "s", rotulo: "Espaçamento dos montantes", un: "mm", tipo: "sel", opcoes: [["400", "400"], ["600", "600"]], padrao: "600", grupo: "Parede" },
{ k: "montante", rotulo: "Montante (NBR 15253)", tipo: "sel", opcoes: g, padrao: "Ue 90 x 40 x 12 x 0,95", grupo: "Parede", ajuda: "Confira a medida na tabela do fabricante." },
{ k: "aco", rotulo: "Aço galvanizado", tipo: "sel", opcoes: h, padrao: "NBR 7008-3 ZAR230", grupo: "Parede" },
{ k: "trav", rotulo: "Linhas de travamento (bloqueadores)", tipo: "sel", opcoes: [["0", "Nenhuma"], ["1", "1 (no meio)"], ["2", "2 (nos terços)"], ["3", "3"]], padrao: "1", grupo: "Parede" },
{ k: "Lp", rotulo: "Largura do painel com fita em X", un: "m", tipo: "num", padrao: "2,4", grupo: "Contraventamento" },
{ k: "nP", rotulo: "Painéis contraventados na parede", tipo: "num", padrao: "1", grupo: "Contraventamento" },
{ k: "fitaB", rotulo: "Largura da fita", un: "mm", tipo: "num", padrao: "80", grupo: "Contraventamento" },
{ k: "fitaT", rotulo: "Espessura da fita", un: "mm", tipo: "num", padrao: "0,95", grupo: "Contraventamento" },
{ k: "dParaf", rotulo: "Diâmetro do parafuso", un: "mm", tipo: "num", padrao: "4,8", grupo: "Contraventamento" },
{ k: "nFuros", rotulo: "Parafusos por fileira", tipo: "num", padrao: "2", grupo: "Contraventamento" },
{ k: "gParaf", rotulo: "Distância entre parafusos da fileira", un: "mm", tipo: "num", padrao: "40", grupo: "Contraventamento" },
{ k: "nFil", rotulo: "Fileiras na direção da fita", tipo: "num", padrao: "3", grupo: "Contraventamento" },
{ k: "duplo", rotulo: "Montante de extremidade", tipo: "sel", opcoes: [["sim", "Duplo"], ["nao", "Simples"]], padrao: "sim", grupo: "Contraventamento" }
];
var j = [
{ k: "g", rotulo: "Carga permanente no topo", un: "kN/m", tipo: "num", padrao: "3", grupo: "Cargas na parede (sem majorar)", ajuda: "Peso da laje ou cobertura que descarrega na parede, por metro." },
{ k: "q", rotulo: "Carga acidental no topo", un: "kN/m", tipo: "num", padrao: "2", grupo: "Cargas na parede (sem majorar)" },
{ k: "psi0", rotulo: "ψ0 da acidental", tipo: "sel", opcoes: [["0.5", "0,5 — residência"], ["0.7", "0,7 — comércio, escritório"], ["0.8", "0,8 — depósito"]], padrao: "0.5", grupo: "Cargas na parede (sem majorar)" },
{ k: "p", rotulo: "Vento de frente na parede", un: "kN/m²", tipo: "num", padrao: "0,6", grupo: "Vento (NBR 6123)", ajuda: "Pressão já com os coeficientes de forma. Calcule o S3 pela NBR 6123:2023: com pessoas é 1,00 ou mais." },
{ k: "V", rotulo: "Força horizontal no plano (topo)", un: "kN", tipo: "num", padrao: "3", grupo: "Vento (NBR 6123)", ajuda: "Parcela do vento da edificação que esta parede recebe." },
{ k: "flDiv", rotulo: "Flecha do montante até H/", tipo: "num", padrao: "350", grupo: "Vento (NBR 6123)" }
];
function k(B) {
var C = B.entrada, D = C.s / 1000, E = [], F, G = Math.ceil(C.L / D - 1e-9);
for (F = 0; F < G; F++) E.push(F * D); E.push(C.L);
var H = [];
if (C.V > 0) for (F = 0; F < C.nP; F++) H.push(C.nP === 1 ? 0 : F * (C.L - C.Lp) / (C.nP - 1));
return { x: E, pan: H };
}
function l(B) {
var C = B && B.dados; if (!C) return null;
var D = C.entrada, E = k(C), F = [], G = D.H * 100, H = f(C.piorCorrente), I = f(C.piorExtremidade == null ? C.piorCorrente : C.piorExtremidade);
var J = C.dm.bf, K = function (T, U, V, W) { F.push({ pontos: T, phi: U, grupo: "aco", cor: V, etapa: W }); };
K([[0, 0, 0], [D.L * 100, 0, 0]], J, "#8a949e", 0);
var L = {};
E.pan.forEach(function (T) { L[d(T, 3)] = 1; L[d(T + D.Lp, 3)] = 1; });
E.pan.forEach(function (T) { [T, T + D.Lp].forEach(function (U) {
if (!E.x.some(function (V) { return Math.abs(V - U) < 1e-3; })) E.x.push(U);
}); });
E.x.sort(function (T, U) { return T - U; });
E.x.forEach(function (T, U) {
var V = L[d(T, 3)];
K([[T * 100, 0, 0], [T * 100, G, 0]], J, V ? I : H, 1);
if (V && D.duplo) K([[T * 100 + 4.5, 0, 0], [T * 100 + 4.5, G, 0]], J, I, 1);
});
var M; for (M = 1; M <= D.trav; M++) K([[0, G * M / (D.trav + 1), 0], [D.L * 100, G * M / (D.trav + 1), 0]], J * 0.5, "#8a949e", 2);
K([[0, G, 0], [D.L * 100, G, 0]], J, "#8a949e", 3);
if (C.fita) E.pan.forEach(function (T) {
var U = T * 100, V = (T + D.Lp) * 100, W = C.dm.bw / 20 + 0.5, X = f(C.fita.T / C.fita.NtRd);
K([[U, 0, W], [V, G, W]], 14, X, 4); K([[U, G, W], [V, 0, W]], 14, X, 4);
});
var N = C.delta > 0 ? Math.max(1, Math.round(D.H * 1000 * 0.06 / C.delta)) : 1;
if (C.delta > 0) E.x.forEach(function (T) {
var U = [], V; for (V = 0; V <= 8; V++) { var W = V / 8; U.push([T * 100, G * W, -(C.delta / 10) * N * 16 / 5 * (W - 2 * W * W * W + W * W * W * W)]); }
F.push({ pontos: U, phi: J * 0.35, grupo: "deformada", cor: "#2563c9", etapa: 0 });
});
var O = [], P = Math.max(1, Math.round(D.L / 1.2)), Q;
for (Q = 0; Q <= P; Q++) {
var R = D.L * 100 * Q / P;
if (D.g + D.q > 0) O.push({ x: R, y: G + 2, z: 0, texto: Q === 0 ? "g " + d(D.g, 2) + " + q " + d(D.q, 2) + " kN/m" : "" });
if (D.p > 0) O.push({ x: R, y: G * 0.5, z: C.dm.bw / 10 + 20, dir: [0, 0, -1], texto: Q === P ? "vento " + d(D.p, 2) + " kN/m²" : "" });
}
if (D.V > 0) O.push({ x: -12, y: G, z: 0, dir: [1, 0, 0], texto: "V " + d(D.V, 2) + " kN" });
var S = C.delta > 0 ? [{ x: D.L * 50, y: G * 0.6, z: -(C.delta / 10) * N - 8, texto: "Flecha " + d(C.delta, 1) + " mm (×" + N + ")", grupo: "deformada" }] : [];
return { barras: F, solidos: [], cargas: O, rotulos: S, etapas: 5, deformada: { fator: N } };
}
function m(B) {
var C = B.entrada, D = k(B), E = 720, F = Math.min(600 / C.L, 320 / C.H), G = 60, H = 40 + C.H * F, I = H + 70;
var J = function (T) { return G + T * F; }, K = function (T) { return H - T * F; };
var L = '<svg viewBox="0 0 ' + E + " " + Math.round(I) + '" style="max-width:860px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
function M(T, U, V, W, X, Y) { return '<line x1="' + T.toFixed(1) + '" y1="' + U.toFixed(1) + '" x2="' + V.toFixed(1) + '" y2="' + W.toFixed(1) + '" stroke="' + X + '" stroke-width="' + Y + '"/>'; }
function N(T, U, V, W) { return '<text x="' + T.toFixed(1) + '" y="' + U.toFixed(1) + '" font-size="12" fill="#222"' + (W ? ' text-anchor="' + W + '"' : "") + ">" + e(V) + "</text>"; }
var O = {}, P = D.x.slice();
D.pan.forEach(function (T) { [T, T + C.Lp].forEach(function (U) { O[d(U, 3)] = 1; if (!P.some(function (V) { return Math.abs(V - U) < 1e-3; })) P.push(U); }); });
P.sort(function (T, U) { return T - U; });
L += M(J(0), K(0), J(C.L), K(0), "#555", 4) + M(J(0), K(C.H), J(C.L), K(C.H), "#555", 4);
var Q; for (Q = 1; Q <= C.trav; Q++) L += M(J(0), K(C.H * Q / (C.trav + 1)), J(C.L), K(C.H * Q / (C.trav + 1)), "#888", 1.5);
P.forEach(function (T) {
var U = O[d(T, 3)], V = f(U && B.piorExtremidade != null ? B.piorExtremidade : B.piorCorrente);
L += M(J(T), K(0), J(T), K(C.H), V, 3);
if (U && C.duplo) L += M(J(T) + 4, K(0), J(T) + 4, K(C.H), V, 3);
});
if (B.fita) D.pan.forEach(function (T) {
var U = f(B.fita.T / B.fita.NtRd);
L += M(J(T), K(0), J(T + C.Lp), K(C.H), U, 2) + M(J(T), K(C.H), J(T + C.Lp), K(0), U, 2);
});
var R = H + 22;
L += M(J(0), R, J(C.L), R, "#222", 1);
P.forEach(function (T) { L += M(J(T), R - 4, J(T), R + 4, "#222", 1); });
L += N(J(C.L / 2), R + 20, d(C.L, 2) + " m · montantes a cada " + C.s + " mm", "middle");
var S = 36; L += M(S, K(0), S, K(C.H), "#222", 1) + M(S - 4, K(0), S + 4, K(0), "#222", 1) + M(S - 4, K(C.H), S + 4, K(C.H), "#222", 1);
L += '<text x="' + (S - 8) + '" y="' + K(C.H / 2).toFixed(1) + '" font-size="12" fill="#222" text-anchor="middle" transform="rotate(-90 ' + (S - 8) + " " + K(C.H / 2).toFixed(1) + ')">' + e(d(C.H, 2) + " m") + "</text>";
L += N(G, 20, "Montante " + C.montante + " mm · " + C.aco + (B.fita ? " · fita " + d(C.fitaB, 0) + " x " + d(C.fitaT, 2) + " mm" : ""));
return L + "</svg>";
}
function n(B) {
var C = B.dm, D = 3, E = 360, F = 40, G = '<svg viewBox="0 0 ' + E + " " + Math.round(C.bw * D + 70) + '" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
var H = 20, I = 20 + C.bw * D, J = F + C.bf * D, K = C.D * D;
G += '<polyline points="' + [[J, H + K], [J, H], [F, H], [F, I], [J, I], [J, I - K]].map(function (M) { return M[0] + "," + M[1]; }).join(" ") + '" fill="none" stroke="#222" stroke-width="' + Math.max(2, C.t * D) + '"/>';
function L(M, N, O) { return '<text x="' + M + '" y="' + N + '" font-size="12" fill="#222">' + e(O) + "</text>"; }
G += L(J + 14, H + 16, "alma " + C.bw + " mm") + L(J + 14, H + 34, "mesa " + C.bf + " mm") + L(J + 14, H + 52, "enrijecedor " + C.D + " mm") + L(J + 14, H + 70, "espessura " + d(C.t, 2) + " mm");
G += L(J + 14, H + 100, "guia U " + B.guia.bw + " x " + B.guia.bf + " x " + d(B.guia.t, 2));
return G + "</svg>";
}
function o(B) {
var C = B.dados;
return [{ titulo: "Elevação da parede: cor pelo aproveitamento", svg: m(C) }, { titulo: "Seção do montante (nominal)", svg: n(C) }];
}
function p(B) {
var C = B.quantidades;
var D = [["Montantes " + B.entrada.montante, C.montantes + " un · " + d(C.montanteM, 1) + " m · " + d(C.montanteKg, 1) + " kg"],
["Guias U " + B.guia.bw + " x " + B.guia.bf + " x " + d(B.guia.t, 2), d(C.guiaM, 1) + " m · " + d(C.guiaKg, 1) + " kg"]];
if (C.travM > 0) D.push(["Travamento (bloqueadores)", d(C.travM, 1) + " m · " + d(C.travKg, 1) + " kg"]);
if (C.fitaM > 0) D.push(["Fita " + d(B.entrada.fitaB, 0) + " x " + d(B.entrada.fitaT, 2), d(C.fitaM, 1) + " m · " + d(C.fitaKg, 1) + " kg"]);
D.push(["Aço da parede (sem perdas e parafusos)", d(C.totalKg, 1) + " kg"]);
return D;
}
function q(B) {
return '<table class="nc-tab"><thead><tr><th>Montante</th><th>Comb.</th><th>N (kN)</th><th>M (kN·m)</th><th>B1</th><th>Uso</th></tr></thead><tbody>' + B.casos.map(function (C) {
return "<tr><td>" + (C.peca === "corrente" ? "corrente" : "extremidade") + "</td><td>" + C.c + "</td><td>" + d(C.N, 2) + "</td><td>" + d(C.Mamp, 3) + "</td><td>" + d(C.B1, 3) + "</td><td>" + d(C.razao * 100, 0) + " %</td></tr>";
}).join("") + "</tbody></table>";
}
function r(B) { return '<table class="nc-tab"><tbody>' + B.map(function (C) { return "<tr><td>" + e(C[0]) + "</td><td>" + e(C[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
function s(B) {
var C = B.dados;
return "<h4>Esforços de cálculo</h4>" + q(C) + "<h4>Quantidades</h4>" + r(p(C));
}
function t(B) {
var C = B.dados;
var D = [["Montante corrente", d(C.piorCorrente * 100, 0) + " %"]];
if (C.piorExtremidade != null) D.push(["Extremidade", d(C.piorExtremidade * 100, 0) + " %"]);
if (C.fita) D.push(["Fita", d(C.fita.T / C.fita.NtRd * 100, 0) + " %"], ["Arrancamento", d(C.arrancamento, 1) + " kN"]);
D.push(["Aço", d(C.quantidades.totalKg, 0) + " kg"]);
return '<div class="nc-destaques">' + D.map(function (E) { return "<div><span>" + e(E[0]) + "</span><b>" + e(E[1]) + "</b></div>"; }).join("") + "</div>";
}
function u() {
var B = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
return '<div class="nc-legenda">' + B.map(function (C) { return '<span><i style="width:12px;background:' + f(C[1]) + '"></i> ' + C[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Guias e bloqueadores em cinza. "Ver a execução" monta: guia inferior, montantes, travamento, guia superior e fitas.</p>';
}
function v(B) {
var C = B.dados, D = C.entrada;
return { titulo: "Parede de steel frame " + d(D.L, 2) + " x " + d(D.H, 2) + " m", figuras: o(B), tituloQuantidades: "Peças e quantitativos",
secoes: [{ titulo: "Esforços de cálculo", html: q(C).replace('class="nc-tab"', 'class="t"') }],
quantitativos: p(C),
fontes: ["ABNT NBR 14762:2010 (perfis formados a frio) e NBR 15253 (perfis para steel frame) — o texto oficial não foi conferido pelo sistema.", "Medidas nominais do perfil: conferir a tabela do fabricante."] };
}
var w = {
id: "parede-steel-frame", titulo: "Parede de steel frame", chave: "raerp:metalica:",
dados: i, cargas: j,
entrada: function (B) { var C = {}; for (var D in B) C[D] = B[D]; return C; },
calcular: function (B) { return c().calcular(B); },
resumo: t, detalhe: s,
cena: l, legenda3d: u,
opcoes3d: [["cargas", "Cargas", true], ["deformada", "Deformada ampliada", false]],
figuras: o, memorial: v,
docsTexto: "Memorial com premissas, verificações, elevação da parede, seção do montante, esforços e quantidades."
};
function x() { try { var B = a.BimDisciplinas; return !(B && typeof B.trancada === "function" && B.trancada("civil") && B.trancada("estrutura")); } catch (C) { return true; } }
function y() {
if (!x()) { try { a.BimShell.status("A disciplina Arquitetura & Civil não está liberada nesta licença."); } catch (B) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(w) : null;
}
function z(B) {
var C = a.BimRibbon; if (!C || !B) return false;
C.acrescentar("alvenaria", "Alvenaria", "Steel Frame", [
{ id: "sf-parede", rotulo: "Parede de\nsteel frame", icone: "parede", grande: true, dica: "Parede de perfis leves (NBR 14762): montantes, contraventamento com fita em X, 3D, desenho, quantidades e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
B["sf-parede"] = function () { y(); return true; };
return true;
}
var A = { PAREDE: w, abrir: y, cena: l, figuras: o, registrar: z };
a.SteelFrameUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
