/*RA:51cc284d948d7c3262c62a7e10402c91:e7cebd1ccf7c4aed1dfca96f803e1581*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { } } return null; }
function c() { return b("Torre", "./torre.js"); }
function d(B, C) { if (B == null || !isFinite(B)) return "-"; C = C == null ? 2 : C; return (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
function e(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f(B) { return B == null ? "#7d8894" : (B <= 0.7 ? "#1f9d55" : (B <= 0.9 ? "#d4b106" : (B <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
function g() { var B = b("PerfisAco", "./perfisaco.js"), C = []; if (B) B.listar("GERDAU-L").forEach(function (D) { C.push([D, D]); }); return C; }
function h() {
var B = b("AcoMateriais", "./acomateriais.js"), C = [];
if (B) B.ACOS.forEach(function (D) { if (D.tipo === "perfil") C.push([D.id, D.id + " (fy " + D.fy + " MPa)"]); });
return C;
}
var i = [
{ k: "secao", rotulo: "Seção", tipo: "sel", opcoes: [["quadrada", "Quadrada"], ["triangular", "Triangular"]], padrao: "quadrada", grupo: "Geometria" },
{ k: "H", rotulo: "Altura da torre", un: "m", tipo: "num", padrao: "30", grupo: "Geometria" },
{ k: "bBase", rotulo: "Largura da face na base", un: "m", tipo: "num", padrao: "3", grupo: "Geometria" },
{ k: "bTopo", rotulo: "Largura da face no topo", un: "m", tipo: "num", padrao: "1,2", grupo: "Geometria" },
{ k: "modulos", rotulo: "Número de módulos", tipo: "num", padrao: "10", grupo: "Geometria" },
{ k: "contrav", rotulo: "Contraventamento das faces", tipo: "sel", opcoes: [["x", "Em X (diagonais só de tração)"], ["simples", "Diagonal simples alternada"]], padrao: "x", grupo: "Geometria" },
{ k: "montante", rotulo: "Montantes (cantoneira)", tipo: "sel", opcoes: g, padrao: 'L 5" x 3/8" Gerdau', grupo: "Perfis" },
{ k: "diagonal", rotulo: "Diagonais", tipo: "sel", opcoes: g, padrao: 'L 2" x 1/4" Gerdau', grupo: "Perfis" },
{ k: "horizontal", rotulo: "Horizontais", tipo: "sel", opcoes: g, padrao: 'L 3" x 1/4" Gerdau', grupo: "Perfis" },
{ k: "aco", rotulo: "Aço", tipo: "sel", opcoes: h, padrao: "ASTM A572 Gr.50", grupo: "Perfis" },
{ k: "ct", rotulo: "Ct da ligação das diagonais", tipo: "num", padrao: "0,6", grupo: "Perfis", ajuda: "0,60 é o mínimo da NBR 8800 (a favor da segurança)." },
{ k: "anAg", rotulo: "Área líquida / área bruta", tipo: "num", padrao: "0,85", grupo: "Perfis", ajuda: "Desconto dos furos: confira pela ligação." },
{ k: "extraPeso", rotulo: "Acréscimo de peso (chapas, parafusos)", un: "%", tipo: "num", padrao: "10", grupo: "Perfis" },
{ k: "dispDiv", rotulo: "Deslocamento do topo até H/", tipo: "num", padrao: "100", grupo: "Limites", ajuda: "Critério do projeto ou da antena." },
{ k: "rotLim", rotulo: "Inclinação máxima do topo (opcional)", un: "°", tipo: "num", padrao: "", grupo: "Limites" }
];
function j(B, C, D, E, F) {
var G = "Antena " + B + " (deixe em branco se não houver)";
return [{ k: "ant" + B + "z", rotulo: "Altura", un: "m", tipo: "num", padrao: C, grupo: G }, { k: "ant" + B + "a", rotulo: "Área frontal", un: "m²", tipo: "num", padrao: D, grupo: G },
{ k: "ant" + B + "ca", rotulo: "Ca (do fabricante)", tipo: "num", padrao: E, grupo: G }, { k: "ant" + B + "p", rotulo: "Peso", un: "kg", tipo: "num", padrao: F, grupo: G }];
}
var k = [
{ k: "V0", rotulo: "Velocidade básica V0", un: "m/s", tipo: "num", padrao: "35", grupo: "Vento (NBR 6123)", ajuda: "Leia no mapa de isopletas do local." },
{ k: "s1", rotulo: "S1 (terreno)", tipo: "num", padrao: "1,0", grupo: "Vento (NBR 6123)", ajuda: "1,0 = plano. Em morro ou talude, calcule pela norma." },
{ k: "categoria", rotulo: "Rugosidade do terreno", tipo: "sel", opcoes: [["I", "I — mar, lago"], ["II", "II — campo aberto"], ["III", "III — sítios, cercas, casas baixas"], ["IV", "IV — cidade pequena, industrial"], ["V", "V — centro de grande cidade"]], padrao: "II", grupo: "Vento (NBR 6123)" },
{ k: "grupo", rotulo: "Grupo de ocupação (S3, edição de 2023)", tipo: "sel", opcoes: function (B) { return a.AcoVento && a.AcoVento.opcoesS3 ? a.AcoVento.opcoesS3(B) : [["20231", "1 — socorro, comunicação (1,11)"]]; }, padrao: "20231", grupo: "Vento (NBR 6123)" },
{ k: "ca", rotulo: "Ca da torre (gráfico da NBR 6123)", tipo: "txt", padrao: "", grupo: "Vento (NBR 6123)", ajuda: "Um valor, ou um por módulo (de baixo para cima, separados por ;). Clique em Calcular sem ele para ver o φ de cada módulo." },
{ k: "aExtra", rotulo: "Área extra por metro (escada, cabos)", un: "m²/m", tipo: "num", padrao: "0", grupo: "Vento (NBR 6123)" },
{ k: "caExtra", rotulo: "Ca da área extra", tipo: "num", padrao: "", grupo: "Vento (NBR 6123)" }
].concat(j(1, "", "", "", ""), j(2, "", "", "", ""), j(3, "", "", "", ""));
function l(B) {
var C = B && B.dados; if (!C) return null;
var D = C.entrada, E = {}; C.nos.forEach(function (P) { E[P.id] = P; });
var F = function (P, Q, R) { return [(P.x + (Q ? Q[0] * R : 0)) * 100, (P.y + (Q ? Q[1] * R : 0)) * 100, (P.z + (Q ? Q[2] * R : 0)) * 100]; };
var G = C.topo.desloc > 0 ? Math.max(1, Math.round(D.H * 0.05 / C.topo.desloc)) : 1;
var H = Math.max(60, Math.min(260, D.H * 6)), I = [], J = D.H / D.n;
Object.keys(C.membros).forEach(function (P) {
var Q = C.membros[P], R = E[Q.i], S = E[Q.j], T = Q.grupo !== "montante";
var U = Math.min(D.n - 1, Math.floor((Math.min(R.y, S.y) + 1e-6) / J));
if (Q.grupo === "horizontal" || Q.grupo === "travamento") U = Math.min(D.n - 1, Math.round(R.y / J) - 1);
I.push({ pontos: [F(R), F(S)], phi: T ? H * 0.5 : H, grupo: "aco", cor: f(Q.grupo === "travamento" && Q.Nt < 1e-3 ? null : Q.razao), etapa: U });
if (C.deform && C.deform[Q.i] && C.deform[Q.j] && Q.grupo !== "travamento") I.push({ pontos: [F(R, C.deform[Q.i], G), F(S, C.deform[Q.j], G)], phi: H * 0.35, grupo: "deformada", cor: "#2563c9", etapa: 0 });
});
var K = C.dirPior * Math.PI / 180, L = [Math.cos(K), 0, Math.sin(K)], M = [];
C.modulos.forEach(function (P, Q) {
var R = (P.b0 + P.b1) / 2, S = (P.z0 + P.z1) / 2, T = R * 0.75;
M.push({ x: -L[0] * T * 100, y: S * 100, z: -L[2] * T * 100, dir: L, texto: Q % Math.max(1, Math.ceil(C.modulos.length / 6)) === 0 ? d(P.F + P.Fextra, 1) + " kN" : "" });
});
var N = [];
C.antenas.forEach(function (P) {
var Q = c().largura(D, P.z), R = Math.max(0.15, Math.sqrt(P.a / Math.PI)), S = (Q / 2 + R) * 100;
N.push({ tipo: "cilindro", cx: S, cz: 0, r: R * 100, y0: (P.z - R) * 100, y1: (P.z + R) * 100, cor: "#4b5563", grupo: "concreto" });
M.push({ x: S, y: P.z * 100, z: 0, dir: L, texto: "Antena " + d(P.F, 2) + " kN" });
});
var O = [{ x: 0, y: (D.H + D.H * 0.06) * 100, z: 0, texto: "Topo " + d(C.topo.desloc * 1000, 0) + " mm (×" + G + ")", grupo: "deformada", escala: Math.max(1, D.H / 14) }];
return { barras: I, solidos: N, cargas: M, rotulos: O, etapas: D.n, deformada: { fator: G } };
}
function m(B) {
var C = B.entrada, D = 720, E = 520, F = 40, G = Math.min((E - 2 * F) / C.H, 420 / C.bBase);
var H = 250, I = function (Q) { return E - F - Q * G; }, J = function (Q) { return H + Q * G; };
var K = '<svg viewBox="0 0 ' + D + " " + E + '" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
function L(Q, R, S, T, U, V) { return '<line x1="' + Q.toFixed(1) + '" y1="' + R.toFixed(1) + '" x2="' + S.toFixed(1) + '" y2="' + T.toFixed(1) + '" stroke="' + U + '" stroke-width="' + V + '"/>'; }
function M(Q, R, S, T) { return '<text x="' + Q.toFixed(1) + '" y="' + R.toFixed(1) + '" font-size="12" fill="#222"' + (T ? ' text-anchor="' + T + '"' : "") + ">" + e(S) + "</text>"; }
var N = function (Q) { var R = null; Q.forEach(function (S) { var T = B.membros[S]; if (T && (R == null || T.razao > R)) R = T.razao; }); return R; };
var O = C.secao === "quadrada" ? 4 : 3;
B.modulos.forEach(function (Q) {
var R = Q.k, S = Q.b0 / 2, T = Q.b1 / 2, U;
var V = [], W = [], X = [];
for (U = 0; U < O; U++) { V.push("M" + U + "_" + R); W.push("H" + U + "_" + (R + 1)); X.push("D" + U + "_" + R + "a", "D" + U + "_" + R + "b"); }
K += L(J(-S), I(Q.z0), J(-T), I(Q.z1), f(N(V)), 3) + L(J(S), I(Q.z0), J(T), I(Q.z1), f(N(V)), 3);
K += L(J(-T), I(Q.z1), J(T), I(Q.z1), f(N(W)), 1.8);
if (C.contrav === "x") K += L(J(-S), I(Q.z0), J(T), I(Q.z1), f(N(X)), 1.2) + L(J(S), I(Q.z0), J(-T), I(Q.z1), f(N(X)), 1.2);
else K += (R % 2 === 0 ? L(J(-S), I(Q.z0), J(T), I(Q.z1), f(N(X)), 1.4) : L(J(S), I(Q.z0), J(-T), I(Q.z1), f(N(X)), 1.4));
K += M(J(C.bBase / 2) + 16, I((Q.z0 + Q.z1) / 2) + 4, "M" + (R + 1) + " · φ " + d(Q.phi, 3) + " · " + d(Q.F, 2) + " kN");
});
K += L(J(-C.bBase / 2) - 8, I(0), J(C.bBase / 2) + 8, I(0), "#444", 2);
B.antenas.forEach(function (Q) { var R = c().largura(C, Q.z) / 2; K += '<circle cx="' + (J(R) + 7).toFixed(1) + '" cy="' + I(Q.z).toFixed(1) + '" r="6" fill="#4b5563"/>' + M(J(-R) - 8, I(Q.z) + 4, "antena em " + d(Q.z, 1) + " m", "end"); });
K += M(H, I(0) + 20, "base " + d(C.bBase, 2) + " m", "middle") + M(H, I(C.H) - 8, "topo " + d(C.bTopo, 2) + " m", "middle");
var P = 40; K += L(P, I(0), P, I(C.H), "#222", 1) + L(P - 4, I(0), P + 4, I(0), "#222", 1) + L(P - 4, I(C.H), P + 4, I(C.H), "#222", 1);
K += '<text x="' + (P - 8) + '" y="' + I(C.H / 2).toFixed(1) + '" font-size="12" fill="#222" text-anchor="middle" transform="rotate(-90 ' + (P - 8) + " " + I(C.H / 2).toFixed(1) + ')">' + e(d(C.H, 2) + " m em " + C.n + " módulos") + "</text>";
K += M(20, 18, "Montantes " + B.perfis.m + " · diagonais " + B.perfis.d + " · horizontais " + B.perfis.h);
return K + "</svg>";
}
function n(B) {
var C = B.entrada, D = 360, E = 240 / C.bBase, F = 180, G = 170, H = '<svg viewBox="0 0 ' + D + ' 340" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
function I(L, M) { return '<polygon points="' + L.map(function (N) { return (F + N[0] * E).toFixed(1) + "," + (G - N[1] * E).toFixed(1); }).join(" ") + '" fill="none" stroke="' + M + '" stroke-width="1.6"/>'; }
var J = c().cantos(C.secao, C.bBase), K = c().cantos(C.secao, C.bTopo);
H += I(J, "#222") + I(K, "#2563c9");
J.forEach(function (L, M) { H += '<line x1="' + (F + L[0] * E).toFixed(1) + '" y1="' + (G - L[1] * E).toFixed(1) + '" x2="' + (F + K[M][0] * E).toFixed(1) + '" y2="' + (G - K[M][1] * E).toFixed(1) + '" stroke="#888"/><circle cx="' + (F + L[0] * E).toFixed(1) + '" cy="' + (G - L[1] * E).toFixed(1) + '" r="5" fill="#444"/>'; });
H += '<text x="180" y="328" font-size="12" text-anchor="middle" fill="#222">base ' + d(C.bBase, 2) + " m (preto) · topo " + d(C.bTopo, 2) + " m (azul)</text>";
return H + "</svg>";
}
function o(B) {
var C = B.dados;
return [{ titulo: "Elevação de uma face: cor pelo aproveitamento, φ e força do vento por módulo", svg: m(C) }, { titulo: "Planta: posição dos pés", svg: n(C) }];
}
function p(B) {
return '<table class="nc-tab"><thead><tr><th>Módulo</th><th>φ</th><th>Ca</th><th>q (N/m²)</th><th>Força (kN)</th></tr></thead><tbody>' + B.modulos.map(function (C) {
return "<tr><td>" + (C.k + 1) + " (" + d(C.z0, 1) + " a " + d(C.z1, 1) + " m)</td><td>" + d(C.phi, 3) + "</td><td>" + d(C.Ca, 2) + "</td><td>" + d(C.q, 0) + "</td><td>" + d(C.F + C.Fextra, 2) + "</td></tr>";
}).join("") + "</tbody></table>";
}
function q(B) {
var C = B.reacoes;
return [["Compressão máxima por pé", d(C.compressao, 1) + " kN"], ["Arrancamento máximo por pé", d(C.arrancamento, 1) + " kN"], ["Força horizontal máxima por pé", d(C.horizontal, 1) + " kN"], ["Força horizontal total", d(C.horizontalTotal, 1) + " kN"]];
}
function r(B) { return '<table class="nc-tab"><tbody>' + B.map(function (C) { return "<tr><td>" + e(C[0]) + "</td><td>" + e(C[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
function s(B) {
var C = B.dados;
return "<h4>Vento por módulo</h4>" + p(C) + "<h4>Reações de cálculo para a fundação</h4>" + r(q(C));
}
function t(B) {
var C = B.dados, D = C.pior.montante;
var E = [["Montantes", D ? d(D.razao * 100, 0) + " %" : "-"], ["Topo", d(C.topo.desloc * 1000, 0) + " mm"], ["Arrancamento por pé", d(C.reacoes.arrancamento, 0) + " kN"], ["Vento total", d(C.forcaTotal, 1) + " kN"], ["Aço", d(C.massa, 0) + " kg"]];
return '<div class="nc-destaques">' + E.map(function (F) { return "<div><span>" + e(F[0]) + "</span><b>" + e(F[1]) + "</b></div>"; }).join("") + "</div>";
}
function u() {
var B = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
return '<div class="nc-legenda">' + B.map(function (C) { return '<span><i style="width:12px;background:' + f(C[1]) + '"></i> ' + C[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor pelo aproveitamento de cada barra. Setas: vento na direção que mais desloca o topo. "Ver a execução" monta módulo a módulo.</p>';
}
function v(B) {
var C = B.dados, D = C.entrada;
return { titulo: "Torre treliçada " + (D.secao === "quadrada" ? "quadrada" : "triangular") + " de " + d(D.H, 1) + " m", figuras: o(B), tituloQuantidades: "Perfis e quantitativos",
secoes: [{ titulo: "Vento por módulo", html: p(C).replace('class="nc-tab"', 'class="t"') }, { titulo: "Reações para a fundação (cálculo)", html: r(q(C)).replace('class="nc-tab"', 'class="t ficha"') }],
quantitativos: [["Montantes", C.perfis.m], ["Diagonais", C.perfis.d], ["Horizontais e travamento", C.perfis.h], ["Aço (" + d(D.extraPeso, 0) + " % de chapas e parafusos incluídos)", d(C.massa, 0) + " kg"]],
fontes: ["ABNT NBR 6123 (vento; a edição de cada fator está nas premissas) e NBR 8800 (barras) — o texto oficial não foi conferido pelo sistema.", "O Ca é leitura do gráfico da NBR 6123 feita por quem calcula."] };
}
var w = {
id: "torre-trelicada", titulo: "Torre treliçada", chave: "raerp:metalica:",
dados: i, cargas: k,
entrada: function (B) { var C = {}; for (var D in B) C[D] = B[D]; return C; },
calcular: function (B) { return c().calcular(B); },
resumo: t, detalhe: s,
cena: l, legenda3d: u,
opcoes3d: [["cargas", "Vento", true], ["deformada", "Deformada ampliada", false], ["concreto", "Antenas", true]],
figuras: o, memorial: v,
docsTexto: "Memorial com premissas, verificações, elevação, planta, vento por módulo, reações para a fundação e quantidades."
};
function x() { try { var B = a.BimDisciplinas; return !(B && typeof B.trancada === "function" && B.trancada("metalica")); } catch (C) { return true; } }
function y() {
if (!x()) { try { a.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (B) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(w) : null;
}
function z(B) {
var C = a.BimRibbon; if (!C || !B) return false;
C.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
{ id: "met-torre", rotulo: "Torre treliçada", icone: "calculadora", grande: true, dica: "Torre autoportante de cantoneiras: vento (NBR 6123) por módulo, barras pela NBR 8800, 3D, reações para a fundação e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
B["met-torre"] = function () { y(); return true; };
return true;
}
var A = { TORRE: w, abrir: y, cena: l, figuras: o, registrar: z };
a.TorreUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
