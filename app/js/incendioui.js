/*RA:2adda43814f52d87f29f35df5d9b2da3:8d8a7517fc3d5b55e4337710ef617c79*/
(function (a) {
"use strict";
function b(B, C) { if (a[B]) return a[B]; if (typeof require === "function") { try { return require(C); } catch (D) { } } return null; }
function c() { return b("AcoIncendio", "./incendio.js"); }
function d(B, C) { if (B == null || !isFinite(B)) return "-"; C = C == null ? 2 : C; return (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
function e(B) { return String(B == null ? "" : B).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function f() { var B = b("PerfisAco", "./perfisaco.js"), C = []; if (B) ["GERDAU", "AM-W"].forEach(function (D) { (B.listar(D) || []).forEach(function (E) { C.push([E, E]); }); }); return C; }
function g() {
var B = b("AcoMateriais", "./acomateriais.js"), C = [];
if (B) B.ACOS.forEach(function (D) { if (D.tipo === "perfil") C.push([D.id, D.id + " (fy " + D.fy + " MPa)"]); });
return C;
}
var h = "Revestimento contra fogo (laudo do fabricante)";
var i = [
{ k: "tipo", rotulo: "Peça", tipo: "sel", opcoes: [["viga", "Viga"], ["pilar", "Pilar"], ["tirante", "Tirante"]], padrao: "viga", grupo: "Peça" },
{ k: "perfil", rotulo: "Perfil I ou H", tipo: "sel", opcoes: f, padrao: "W 310 x 38,7 Gerdau", grupo: "Peça" },
{ k: "aco", rotulo: "Aço", tipo: "sel", opcoes: g, padrao: "ASTM A572 Gr.50", grupo: "Peça" },
{ k: "faces", rotulo: "Faces expostas ao fogo", tipo: "sel", opcoes: [["4", "4 faces"], ["3", "3 faces (laje sobre a mesa de cima)"]], padrao: "3", grupo: "Incêndio" },
{ k: "trrf", rotulo: "Tempo exigido (TRRF)", un: "min", tipo: "sel", opcoes: [["15", "15"], ["30", "30"], ["60", "60"], ["90", "90"], ["120", "120"], ["180", "180"]], padrao: "30", grupo: "Incêndio", ajuda: "NBR 14432 e a instrução do Corpo de Bombeiros do estado." },
{ k: "prot", rotulo: "Proteção", tipo: "sel", opcoes: [["nao", "Sem proteção"], ["contorno", "Revestimento no contorno"], ["caixa", "Revestimento em caixa"]], padrao: "nao", grupo: "Incêndio" },
{ k: "lambda", rotulo: "Condutividade térmica", un: "W/m·°C", tipo: "num", padrao: "", grupo: h },
{ k: "rho", rotulo: "Massa específica", un: "kg/m³", tipo: "num", padrao: "", grupo: h },
{ k: "cp", rotulo: "Calor específico", un: "J/kg·°C", tipo: "num", padrao: "", grupo: h },
{ k: "esp", rotulo: "Espessura", un: "mm", tipo: "num", padrao: "", grupo: h }
];
var j = [
{ k: "M", rotulo: "Momento fletor no incêndio", un: "kN·m", tipo: "num", padrao: "60", grupo: "Esforços na situação de incêndio", ajuda: "Combinação excepcional (NBR 8681)." },
{ k: "V", rotulo: "Força cortante no incêndio", un: "kN", tipo: "num", padrao: "40", grupo: "Esforços na situação de incêndio" },
{ k: "N", rotulo: "Força axial no incêndio (pilar ou tirante)", un: "kN", tipo: "num", padrao: "0", grupo: "Esforços na situação de incêndio" },
{ k: "Lb", rotulo: "Comprimento destravado da mesa (Lb)", un: "m", tipo: "num", padrao: "0", grupo: "Flambagem", ajuda: "0 = mesa comprimida travada (laje de concreto ligada)." },
{ k: "Cb", rotulo: "Cb", tipo: "num", padrao: "1,0", grupo: "Flambagem" },
{ k: "KLx", rotulo: "Comprimento de flambagem em x (pilar)", un: "m", tipo: "num", padrao: "", grupo: "Flambagem" },
{ k: "KLy", rotulo: "Comprimento de flambagem em y (pilar)", un: "m", tipo: "num", padrao: "", grupo: "Flambagem" }
];
var k = [[20, [125, 136, 148]], [300, [128, 110, 110]], [500, [140, 55, 45]], [650, [200, 50, 30]], [800, [235, 115, 25]], [950, [250, 190, 50]], [1200, [255, 235, 160]]];
function l(B) {
var C = 1; while (C < k.length - 1 && B > k[C][0]) C++;
var D = k[C - 1], E = k[C], F = Math.max(0, Math.min(1, (B - D[0]) / (E[0] - D[0]))), G = "#", H;
for (H = 0; H < 3; H++) { var I = Math.round(D[1][H] + (E[1][H] - D[1][H]) * F); G += (I < 16 ? "0" : "") + I.toString(16); }
return G;
}
function m(B) {
var C = B && B.dados; if (!C) return null;
var D = C.entrada, E = C.sec, F = E.d / 10, G = E.bf / 10, H = E.tf / 10, I = E.tw / 10, J = l(C.temperatura);
var K = D.tipo === "pilar" ? D.KLx : (D.Lb > 0 ? D.Lb : 3); K = Math.max(1.5, Math.min(6, K)) * 100;
var L = [], M = [], N = [];
function O($, aa, ba, ca) { return [[$, aa], [ba, aa], [ba, ca], [$, ca]]; }
function P($, aa, ba, ca, da, ea, fa, ga, ha) { L.push({ tipo: "prisma", base: O($, ba, ca, ea), y0: aa, y1: da, cor: fa, opacidade: ga, grupo: ha || "solo" }); }
var Q = D.tipo === "pilar", R = F / 2, S = G / 2, T = D.prot === "nao" ? 0 : Math.max(0.4, D.esp / 10);
if (Q) {
P(-S, 0, -R, S, K, -R + H, J); P(-S, 0, R - H, S, K, R, J); P(-I / 2, 0, -R + H, I / 2, K, R - H, J);
if (T) P(-S - T, 0, -R - T, S + T, K, R + T, "#d9d2c3", 0.35, "concreto");
} else {
var U = 0;
L.push({ tipo: "perfil", pontos: [[-S, U], [S, U], [S, U + H], [I / 2, U + H], [I / 2, U + F - H], [S, U + F - H], [S, U + F], [-S, U + F], [-S, U + F - H], [-I / 2, U + F - H], [-I / 2, U + H], [-S, U + H]], z0: -K / 2, z1: K / 2, cor: J, grupo: "solo" });
if (T) L.push({ tipo: "perfil", pontos: [[-S - T, U - T], [S + T, U - T], [S + T, U + F + (D.faces === 3 ? 0 : T)], [-S - T, U + F + (D.faces === 3 ? 0 : T)]], z0: -K / 2, z1: K / 2, cor: "#d9d2c3", opacidade: 0.3, grupo: "concreto" });
if (D.faces === 3) P(-G * 1.4, F, -K / 2, G * 1.4, F + 12, K / 2, "#9ea3a8", 1, "concreto");
}
var V, W = Math.max(S, R) + 12 + T;
for (V = 0; V < 3; V++) {
var X = (V + 0.5) / 3;
if (Q) {
var Y = K * X;
M.push({ x: -S - T - 2, y: Y, z: 0, dir: [1, 0, 0], texto: "" }, { x: S + T + 2, y: Y, z: 0, dir: [-1, 0, 0], texto: "" });
M.push({ x: 0, y: Y, z: -R - T - 2, dir: [0, 0, 1], texto: "" }, { x: 0, y: Y, z: R + T + 2, dir: [0, 0, -1], texto: "" });
} else {
var Z = -K / 2 + K * X;
M.push({ x: -S - T - 2, y: F / 2, z: Z, dir: [1, 0, 0], texto: "" }, { x: S + T + 2, y: F / 2, z: Z, dir: [-1, 0, 0], texto: "" }, { x: 0, y: -T - 2, z: Z, dir: [0, 1, 0], texto: "" });
}
}
var _ = Q ? K + 14 : (D.faces === 3 ? F + 28 : F + 16);
N.push({ x: 0, y: _, z: 0, texto: "Aço " + d(C.temperatura, 0) + " °C aos " + d(D.trrf, 0) + " min", escala: 1 });
N.push({ x: Q ? W : 0, y: Q ? K * 0.5 : -W, z: Q ? 0 : K / 2, texto: "Gases " + d(C.gas, 0) + " °C", escala: 0.8 });
return { barras: [], solidos: L, cargas: M, rotulos: N };
}
function n(B) {
var C = B.entrada, D = 720, E = 380, F = 54, G = 46, H = 30, I = 20;
var J = Math.max(C.trrf, 30), K = Math.ceil((B.curva[B.curva.length - 1].gas + 50) / 200) * 200;
var L = function (U) { return F + U / J * (D - F - I); }, M = function (U) { return E - G - U / K * (E - H - G); };
var N = '<svg viewBox="0 0 ' + D + " " + E + '" style="max-width:860px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
function O(U, V, W, X, Y, Z, _) { return '<line x1="' + U.toFixed(1) + '" y1="' + V.toFixed(1) + '" x2="' + W.toFixed(1) + '" y2="' + X.toFixed(1) + '" stroke="' + Y + '" stroke-width="' + Z + '"' + (_ ? ' stroke-dasharray="6 4"' : "") + "/>"; }
function P(U, V, W, X, Y) { return '<text x="' + U.toFixed(1) + '" y="' + V.toFixed(1) + '" font-size="12" fill="' + (Y || "#222") + '"' + (X ? ' text-anchor="' + X + '"' : "") + ">" + e(W) + "</text>"; }
var Q; for (Q = 0; Q <= K; Q += 200) N += O(F, M(Q), D - I, M(Q), "#e3e6ea", 1) + P(F - 6, M(Q) + 4, String(Q), "end");
var R, S = J <= 30 ? 5 : (J <= 60 ? 10 : 30); for (R = 0; R <= J; R += S) N += O(L(R), E - G, L(R), E - G + 4, "#444", 1) + P(L(R), E - G + 18, String(R), "middle");
function T(U, V) { return '<polyline fill="none" stroke="' + V + '" stroke-width="2.5" points="' + B.curva.map(function (W) { return L(W.t).toFixed(1) + "," + M(W[U]).toFixed(1); }).join(" ") + '"/>'; }
N += T("gas", "#d93025") + T("aco", "#2563c9");
if (B.critica < 1199) N += O(F, M(B.critica), D - I, M(B.critica), "#444", 1.2, true) + P(D - I - 4, M(B.critica) - 5, "crítica " + d(B.critica, 0) + " °C", "end");
N += O(L(C.trrf), H, L(C.trrf), E - G, "#8a949e", 1.2, true) + P(L(C.trrf) - 4, H + 10, "TRRF " + d(C.trrf, 0) + " min", "end");
N += O(F, E - G, D - I, E - G, "#444", 1) + O(F, H, F, E - G, "#444", 1);
N += P(D / 2, E - 8, "tempo (min)", "middle") + P(14, 16, "°C") + P(F + 10, 16, "— gases (ISO 834)", null, "#d93025") + P(F + 150, 16, "— aço", null, "#2563c9");
return N + "</svg>";
}
function o(B) {
var C = B.entrada, D = B.sec, E = 220 / Math.max(D.d, D.bf), F = 420, G = 150, H = 140, I = D.d * E / 2, J = D.bf * E / 2, K = D.tf * E, L = Math.max(2, D.tw * E) / 2;
var M = '<svg viewBox="0 0 ' + F + ' 290" style="max-width:420px;display:block;margin:auto" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">';
var N = [[-J, -I], [J, -I], [J, -I + K], [L, -I + K], [L, I - K], [J, I - K], [J, I], [-J, I], [-J, I - K], [-L, I - K], [-L, -I + K], [-J, -I + K]];
if (C.faces === 3) M += '<rect x="' + (G - J - 40) + '" y="' + (H - I - 22) + '" width="' + (2 * J + 80) + '" height="22" fill="#c9cdd2" stroke="#666"/>';
if (C.prot !== "nao") { var O = 10, P = C.faces === 3 ? 0 : O; M += '<rect x="' + (G - J - O) + '" y="' + (H - I - P) + '" width="' + (2 * J + 2 * O) + '" height="' + (2 * I + O + P) + '" fill="#efe9da" stroke="#8a7f63" stroke-dasharray="4 3"/>'; }
M += '<polygon points="' + N.map(function (S) { return (G + S[0]).toFixed(1) + "," + (H + S[1]).toFixed(1); }).join(" ") + '" fill="' + l(B.temperatura) + '" stroke="#222"/>';
function Q(S, T, U) { return '<text x="' + S + '" y="' + T + '" font-size="12" fill="#222">' + e(U) + "</text>"; }
var R = G + J + 34;
M += Q(R, H - 40, B.perfil) + Q(R, H - 20, "u/A = " + d(B.uA, 0) + " m⁻¹") + Q(R, H, C.faces + " faces expostas") + Q(R, H + 20, C.prot === "nao" ? "sem proteção · ksh " + d(B.ksh, 2) : "revestimento " + d(C.esp, 1) + " mm") + Q(R, H + 40, d(B.temperatura, 0) + " °C aos " + d(C.trrf, 0) + " min");
return M + "</svg>";
}
function p(B) {
var C = B.dados;
return [{ titulo: "Temperatura dos gases e do aço ao longo do incêndio", svg: n(C) }, { titulo: "Seção e faces expostas", svg: o(C) }];
}
function q(B) {
var C = B.R, D = [["Temperatura do aço no TRRF", d(B.temperatura, 0) + " °C"], ["ky,θ (resistência)", d(C.ky, 3)], ["kE,θ (módulo)", d(C.kE, 3)], ["Temperatura crítica", B.critica >= 1199 ? "-" : d(B.critica, 0) + " °C"],
["Tempo até a temperatura crítica", B.naoAvaliado ? "não avaliado" : B.tempo == null ? "mais de 360 min" : d(B.tempo, 0) + " min"]];
if (B.entrada.prot !== "nao") D.push(["Espessura mínima deste revestimento", B.espMin == null ? "acima de 150 mm ou não calculável" : d(Math.ceil(B.espMin * 2) / 2, 1) + " mm"]);
return D;
}
function r(B) { return '<table class="nc-tab"><tbody>' + B.map(function (C) { return "<tr><td>" + e(C[0]) + "</td><td>" + e(C[1]) + "</td></tr>"; }).join("") + "</tbody></table>"; }
function s(B) { return "<h4>Temperatura e fatores</h4>" + r(q(B.dados)); }
function t(B) {
var C = B.dados;
var D = [["Aço no TRRF", d(C.temperatura, 0) + " °C"], ["Temperatura crítica", C.naoAvaliado || C.critica >= 1199 ? "-" : d(C.critica, 0) + " °C"], ["Aguenta", C.naoAvaliado ? "não avaliado" : C.tempo == null ? "> 360 min" : d(C.tempo, 0) + " min"], ["Uso", d(C.pior * 100, 0) + " %"]];
if (C.espMin != null) D.push(["Espessura mínima", d(Math.ceil(C.espMin * 2) / 2, 1) + " mm"]);
return '<div class="nc-destaques">' + D.map(function (E) { return "<div><span>" + e(E[0]) + "</span><b>" + e(E[1]) + "</b></div>"; }).join("") + "</div>";
}
function u() {
var B = [[20, "frio"], [500, "500 °C"], [650, "650 °C"], [800, "800 °C"], [950, "950 °C"]];
return '<div class="nc-legenda">' + B.map(function (C) { return '<span><i style="width:12px;background:' + l(C[0]) + '"></i> ' + C[1] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor do aço pela temperatura no TRRF. Setas: calor nas faces expostas. A caixa clara é o revestimento.</p>';
}
function v(B) {
var C = B.dados, D = C.entrada;
return { titulo: "Aço em situação de incêndio — " + C.perfil + " (TRRF " + d(D.trrf, 0) + " min)", figuras: p(B), tituloQuantidades: "Peça",
secoes: [{ titulo: "Temperatura e fatores de redução", html: r(q(C)).replace('class="nc-tab"', 'class="t ficha"') }],
quantitativos: [["Perfil", C.perfil], ["Aço", D.aco], ["Proteção", D.prot === "nao" ? "nenhuma" : "revestimento " + (D.prot === "caixa" ? "em caixa" : "no contorno") + ", " + d(D.esp, 1) + " mm"]],
fontes: ["ABNT NBR 14323:2013 (método simplificado) — o texto oficial não foi conferido pelo sistema; fatores de redução conferidos com a NBR 14323:2003 e a EN 1993-1-2, e o método com exemplos publicados pela UFMG.", "ABNT NBR 14432 (tempo requerido de resistência ao fogo)."] };
}
var w = {
id: "aco-incendio", titulo: "Aço em incêndio (TRRF)", chave: "raerp:metalica:",
dados: i, cargas: j,
entrada: function (B) { var C = {}; for (var D in B) C[D] = B[D]; return C; },
calcular: function (B) { return c().calcular(B); },
resumo: t, detalhe: s,
cena: m, legenda3d: u,
opcoes3d: [["cargas", "Calor", true], ["concreto", "Laje e revestimento", true]],
figuras: p, memorial: v,
docsTexto: "Memorial com premissas, verificações em incêndio, curva de temperatura, seção e fatores de redução."
};
function x() { try { var B = a.BimDisciplinas; return !(B && typeof B.trancada === "function" && B.trancada("metalica")); } catch (C) { return true; } }
function y() {
if (!x()) { try { a.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (B) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(w) : null;
}
function z(B) {
var C = a.BimRibbon; if (!C || !B) return false;
C.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
{ id: "met-incendio", rotulo: "Aço em incêndio", icone: "calculadora", grande: true, dica: "Perfil I ou H em situação de incêndio (NBR 14323): temperatura, resistência, tempo que aguenta e espessura do revestimento. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
B["met-incendio"] = function () { y(); return true; };
return true;
}
var A = { FOGO: w, abrir: y, cena: m, figuras: p, corTemp: l, registrar: z };
a.IncendioUI = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
