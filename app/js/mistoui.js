/*RA:98b1f8528b9c9e3ecdda1ef491348d89:0b3d3d88142111cb7db5cb22b900446a*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) { } } return null; }
function c() { return b("Misto", "./misto.js"); }
function d(A, B) { if (A == null || A === "") return B; var C = Number(String(A).replace(",", ".")); return isFinite(C) ? C : B; }
function e(A, B) { if (A == null || !isFinite(A)) return "-"; B = B == null ? 2 : B; return (Math.round(A * Math.pow(10, B)) / Math.pow(10, B)).toFixed(B).replace(".", ","); }
function f(A) { return String(A == null ? "" : A).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = [["GERDAU", "Gerdau W/HP"], ["AM-W", "ArcelorMittal"], ["VS", "Soldado VS"], ["CVS", "Soldado CVS"]];
function h() {
var A = b("PerfisAco", "./perfisaco.js"), B = [];
if (A) g.forEach(function (C) { A.listar(C[0]).forEach(function (D) { B.push([D, D]); }); });
return B;
}
function i() {
var A = b("AcoMateriais", "./acomateriais.js"), B = [];
if (A) A.ACOS.forEach(function (C) { if (C.tipo === "perfil") B.push([C.id, C.id + " (fy " + C.fy + " MPa)"]); });
return B;
}
var j = [["viga", "Há uma viga vizinha a"], ["balanco", "A laje acaba a (borda)"]];
function k(A) { return A.tipoLaje === "deck"; }
var l = [
{ k: "vao", rotulo: "Vão da viga (biapoiada)", un: "m", tipo: "num", padrao: "8", grupo: "Viga" },
{ k: "perfil", rotulo: "Perfil de aço", tipo: "sel", opcoes: h, padrao: "W 410 x 53,0 Gerdau", grupo: "Viga" },
{ k: "aco", rotulo: "Aço", tipo: "sel", opcoes: i, padrao: "ASTM A572 Gr.50", grupo: "Viga" },
{ k: "lado1Tipo", rotulo: "Lado esquerdo", tipo: "sel", opcoes: j, padrao: "viga", grupo: "Viga" },
{ k: "lado1", rotulo: "Distância do lado esquerdo", un: "m", tipo: "num", padrao: "2,5", grupo: "Viga" },
{ k: "lado2Tipo", rotulo: "Lado direito", tipo: "sel", opcoes: j, padrao: "viga", grupo: "Viga" },
{ k: "lado2", rotulo: "Distância do lado direito", un: "m", tipo: "num", padrao: "2,5", grupo: "Viga" },
{ k: "tipoLaje", rotulo: "Laje", tipo: "sel", opcoes: [["deck", "Com fôrma de aço (steel deck)"], ["macica", "Maciça"]], padrao: "deck", grupo: "Laje e concreto" },
{ k: "tc", rotulo: "Concreto acima da fôrma (ou espessura da maciça)", un: "mm", tipo: "num", padrao: "65", grupo: "Laje e concreto" },
{ k: "hF", rotulo: "Altura da nervura da fôrma", un: "mm", tipo: "num", padrao: "75", se: k, grupo: "Laje e concreto" },
{ k: "bF", rotulo: "Largura média da nervura (bF)", un: "mm", tipo: "num", padrao: "137", se: k, grupo: "Laje e concreto", ajuda: "do catálogo da fôrma" },
{ k: "sNerv", rotulo: "Espaçamento das nervuras", un: "mm", tipo: "num", padrao: "274", se: k, grupo: "Laje e concreto", ajuda: "do catálogo da fôrma" },
{ k: "orient", rotulo: "Nervuras", tipo: "sel", opcoes: [["perp", "Perpendiculares à viga"], ["par", "Paralelas à viga"]], padrao: "perp", se: k, grupo: "Laje e concreto" },
{ k: "emh", rotulo: "Distância do pino à face da nervura (emh)", un: "mm", tipo: "num", padrao: "50", se: k, grupo: "Laje e concreto" },
{ k: "pesoLaje", rotulo: "Peso da laje pronta", un: "kN/m²", tipo: "num", padrao: "", grupo: "Laje e concreto", ajuda: "vazio = calculado; com fôrma, use o do catálogo" },
{ k: "pesoForma", rotulo: "Peso da chapa da fôrma", un: "kN/m²", tipo: "num", padrao: "0,10", se: k, grupo: "Laje e concreto" },
{ k: "fck", rotulo: "fck do concreto", un: "MPa", tipo: "num", padrao: "25", grupo: "Laje e concreto" },
{ k: "agregado", rotulo: "Agregado graúdo", tipo: "sel", opcoes: function () { var A = c().AGREGADOS; return Object.keys(A).map(function (B) { return [B, A[B][1]]; }); }, padrao: "granito", grupo: "Laje e concreto" },
{ k: "pino", rotulo: "Pino com cabeça (diâmetro)", tipo: "sel", opcoes: [["13", "13 mm"], ["16", "16 mm"], ["19", "19 mm"], ["22", "22 mm"]], padrao: "19", grupo: "Conectores" },
{ k: "hPino", rotulo: "Comprimento do pino soldado", un: "mm", tipo: "num", padrao: "", grupo: "Conectores", ajuda: "vazio = sugerido" },
{ k: "nPinos", rotulo: "Pinos em cada meio vão", tipo: "num", padrao: "", grupo: "Conectores", ajuda: "vazio = o mínimo que atende" },
{ k: "escorada", rotulo: "Viga escorada até o concreto endurecer", tipo: "check", padrao: false, grupo: "Construção" },
{ k: "travamentos", rotulo: "Travamentos da mesa de cima na concretagem (no vão)", tipo: "num", padrao: "0", se: function (A) { return !A.escorada; }, grupo: "Construção", ajuda: "0 = sem travamento (a favor da segurança)" },
{ k: "contraflecha", rotulo: "Contraflecha na fábrica", un: "mm", tipo: "num", padrao: "0", grupo: "Construção" },
{ k: "limDiv", rotulo: "Limite de flecha L/", tipo: "num", padrao: "350", grupo: "Construção" },
{ k: "edicao", rotulo: "Edição da NBR 8800", tipo: "sel", opcoes: [["2024", "2024 (vigente)"], ["2008", "2008"]], padrao: "2024", grupo: "Construção" }
];
var m = [
{ k: "g2", rotulo: "Revestimento, forro, paredes leves", un: "kN/m²", tipo: "num", padrao: "1,5", grupo: "Sobre a laje" },
{ k: "q", rotulo: "Sobrecarga de uso", un: "kN/m²", tipo: "num", padrao: "3,0", grupo: "Sobre a laje", ajuda: "NBR 6120, conforme o ambiente" },
{ k: "uso", rotulo: "Uso (para as flechas)", tipo: "sel", opcoes: function () { var A = c().USOS; return Object.keys(A).map(function (B) { return [B, A[B][2]]; }); }, padrao: "comercial", grupo: "Sobre a laje" },
{ k: "qc", rotulo: "Sobrecarga de obra na concretagem", un: "kN/m²", tipo: "num", padrao: "1,0", grupo: "Durante a obra" }
];
function n(A) { return A == null ? "#7d8894" : (A <= 0.7 ? "#1f9d55" : (A <= 0.9 ? "#d4b106" : (A <= 1 + 1e-9 ? "#e67e22" : "#d93025"))); }
function o(A) {
var B = A && A.dados; if (!B) return null;
var C = B.s, D = B.entrada, E = B.L / 10, F = C.d / 10, G = C.bf / 20, H = C.tf / 10, I = C.tw / 20, J = B.hF / 10, K = B.tc / 10;
var L = (D.lados[0].d > 0 ? (D.lados[0].tipo === "viga" ? D.lados[0].d / 2 : D.lados[0].d) : 0) / 10, M = (D.lados[1].d > 0 ? (D.lados[1].tipo === "viga" ? D.lados[1].d / 2 : D.lados[1].d) : 0) / 10;
var N = -Math.max(L, G), O = Math.max(M, G);
var P = B.MSd / B.MRd, Q = n(P), R = [], S = [];
R.push({ tipo: "perfil", grupo: "concreto", cor: Q, z0: -E / 2, z1: E / 2,
pontos: [[-G, 0], [G, 0], [G, H], [I, H], [I, F - H], [G, F - H], [G, F], [-G, F], [-G, F - H], [-I, F - H], [-I, H], [-G, H]] });
function T(ta, ua, va, wa, xa, ya) { R.push({ tipo: "prisma", grupo: "concreto", base: [[ta, xa], [ua, xa], [ua, ya], [ta, ya]], y0: va, y1: wa }); }
T(N, O, F + J, F + J + K, -E / 2, E / 2);
var U = [], V = B.nMeio, W = Math.max(1, B.porNervura || B.linhas);
if (D.tipoLaje === "deck" && D.orient === "perp") {
var X = D.sNerv / 10, Y = Math.max(1, Math.floor(E / X)), Z = -((Y - 1) * X) / 2;
for (var _ = 0; _ < Y; _++) { var $ = Z + _ * X; T(N, O, F, F + J, $ - D.bF / 20, $ + D.bF / 20); }
var aa = []; for (var ba = 0; ba < Y; ba++) if (Z + ba * X < -1e-6) aa.push(Z + ba * X);
var ca = aa.length ? Math.floor(V / aa.length) : 0, da = aa.length ? V - ca * aa.length : 0;
aa.forEach(function (ta, ua) { var va = ca + (ua < da ? 1 : 0); if (va) { U.push([ta, va]); U.push([-ta, va]); } });
} else {
if (D.tipoLaje === "deck") T(-D.bF / 20 || -5, D.bF / 20 || 5, F, F + J, -E / 2, E / 2);
var ea = Math.max(1, Math.ceil(V / W)), fa = (E / 2) / ea;
for (var ga = 0; ga < ea; ga++) { var ha = -E / 2 + fa * (ga + 0.5); U.push([ha, W]); U.push([-ha, W]); }
}
var ia = Math.max(B.d / 20, 1.2), ja = B.hPino / 10, ka = 4 * B.d / 10;
U.forEach(function (ta) {
for (var ua = 0; ua < ta[1]; ua++) {
var va = (ua - (ta[1] - 1) / 2) * ka;
R.push({ tipo: "cilindro", grupo: "concreto", cor: "#2b3440", cx: va, cz: ta[0], r: ia, y0: F, y1: F + ja - ia });
R.push({ tipo: "cilindro", grupo: "concreto", cor: "#2b3440", cx: va, cz: ta[0], r: ia * 1.6, y0: F + ja - ia, y1: F + ja });
}
});
var la = B.flecha.total / 10, ma = la > 0 ? Math.max(1, Math.round(E * 0.05 / la)) : 1, na = [];
for (var oa = 0; oa <= 24; oa++) { var pa = oa / 24; na.push([0, F / 2 - la * ma * 16 / 5 * (pa - 2 * pa * pa * pa + pa * pa * pa * pa), -E / 2 + E * pa]); }
S.push({ pontos: na, phi: Math.max(20, C.d / 20), grupo: "deformada", cor: "#2563c9" });
var qa = F + J + K, ra = Math.max(2, E / 320), sa = [];
[-0.35, 0, 0.35].forEach(function (ta, ua) { sa.push({ x: 0, y: qa + 2, z: ta * E, texto: ua === 1 ? "Cálculo: " + e(B.wd, 1) + " kN/m" : "" }); });
return { solidos: R, barras: S, cargas: sa, deformada: { fator: ma, mm: B.flecha.total },
rotulos: [{ x: 0, y: -F * 0.35, z: 0, texto: "Momento " + e(B.MSd / 1e6, 0) + " de " + e(B.MRd / 1e6, 0) + " kN·m", escala: ra }, { x: 0, y: -F * 0.9, z: E * 0.3, texto: "Flecha " + e(B.flecha.total, 1) + " mm", grupo: "deformada", escala: ra }] };
}
function p(A) {
var B = A.s, C = A.pn, D = B.d + A.hF + A.tc, E = A.b, F = Math.max(E, B.bf * 1.4), G = 380 / F, H = Math.min(G, 300 / D), I = 230, J = 20 + D * H;
function K(R) { return I + R * G; } function L(R) { return J - R * H; }
function M(R, S, T, U, V) { return '<rect x="' + K(R).toFixed(1) + '" y="' + L(U).toFixed(1) + '" width="' + ((S - R) * G).toFixed(1) + '" height="' + ((U - T) * H).toFixed(1) + '" fill="' + V + '" stroke="#444" stroke-width="0.6"/>'; }
var N = D, O = M(-E / 2, E / 2, B.d + A.hF, D, "#d9d9d6");
if (A.hF) O += M(-B.bf / 2, B.bf / 2, B.d, B.d + A.hF, "#e8e8e5");
O += M(-E / 2, E / 2, N - C.a, N, "#f2a65a");
O += M(-B.bf / 2, B.bf / 2, 0, B.tf, "#7d8894") + M(-B.tw / 2, B.tw / 2, B.tf, B.d - B.tf, "#7d8894") + M(-B.bf / 2, B.bf / 2, B.d - B.tf, B.d, "#7d8894");
if (C.yp > 0) O += M(-B.bf / 2, B.bf / 2, B.d - C.yp, B.d, "rgba(242,166,90,0.75)");
var P = C.yp > 0 ? B.d - C.yp : N - C.a;
O += '<line x1="' + K(-E / 2) + '" x2="' + K(E / 2) + '" y1="' + L(P).toFixed(1) + '" y2="' + L(P).toFixed(1) + '" stroke="#d93025" stroke-width="1.5" stroke-dasharray="6 3"/>';
function Q(R, S) { return '<text x="452" y="' + R.toFixed(1) + '" font-size="12" fill="#222">' + f(S) + "</text>"; }
O += Q(L(N - C.a / 2) + 4, "C concreto " + e(C.Ccd / 1000, 0) + " kN (a = " + e(C.a, 0) + " mm)");
if (C.Cad > 0) O += Q(L(B.d - C.yc) + 16, "C no aço " + e(C.Cad / 1000, 0) + " kN");
O += Q(L(C.yt) + 4, "T no aço " + e(C.Tad / 1000, 0) + " kN");
O += '<text x="' + K(-E / 2).toFixed(1) + '" y="' + (L(P) - 5).toFixed(1) + '" font-size="12" fill="#a3201a">linha neutra ' + f(C.onde) + "</text>";
O += '<text x="' + I + '" y="' + (J + 16) + '" font-size="12" text-anchor="middle" fill="#222">largura efetiva ' + e(E, 0) + " mm</text>";
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + (J + 24).toFixed(0) + '" style="max-width:100%;height:auto">' + O + "</svg>";
}
function q(A) {
var B = A.L, C = A.MSd, D = A.MRd, E = Math.max(C, D) * 1.15, F = 640 / B, G = 150 / E, H = [], I;
for (I = 0; I <= 40; I++) { var J = B * I / 40; H.push((60 + J * F).toFixed(1) + "," + (20 + A.wd * J * (B - J) / 2 * G).toFixed(1)); }
var K = '<line x1="60" x2="700" y1="20" y2="20" stroke="#222"/><polygon points="60,20 ' + H.join(" ") + ' 700,20" fill="rgba(37,99,201,0.18)" stroke="#2563c9"/>';
K += '<line x1="60" x2="700" y1="' + (20 + D * G).toFixed(1) + '" y2="' + (20 + D * G).toFixed(1) + '" stroke="#d93025" stroke-dasharray="6 3"/>';
K += '<text x="380" y="' + (20 + C * G - 6).toFixed(1) + '" font-size="12" text-anchor="middle">solicitante ' + e(C / 1e6, 1) + " kN·m</text>";
K += '<text x="695" y="' + (20 + D * G + 14).toFixed(1) + '" font-size="12" text-anchor="end" fill="#a3201a">resistente ' + e(D / 1e6, 1) + " kN·m</text>";
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ' + (20 + E * G + 10).toFixed(0) + '" style="max-width:100%;height:auto">' + K + "</svg>";
}
function r(A) {
var B = A && A.dados; if (!B) return [];
return [{ titulo: "Seção mista no momento máximo: concreto e aço comprimidos (laranja) e linha neutra", svg: p(B) }, { titulo: "Momento fletor de cálculo e momento resistente", svg: q(B) }];
}
function s(A) {
var B = A.dados;
var C = [["Momento", e(B.MSd / B.MRd * 100, 0) + " %"], ["Pinos (viga toda)", B.nTotal + " Ø" + e(B.d, 0)], ["Interação", e(B.eta * 100, 0) + " %"], ["Flecha final", e(B.flecha.final, 1) + " mm"], ["Perfil", B.quantidades.acoKg ? e(B.quantidades.acoKg, 0) + " kg" : "-"]];
return '<div class="nc-destaques">' + C.map(function (D) { return "<div><span>" + f(D[0]) + "</span><b>" + f(D[1]) + "</b></div>"; }).join("") + "</div>" +
'<p class="nc-vazio">' + f(B.automatico ? "Número de pinos calculado: o mínimo que atende o momento e o grau de interação (" + B.nMeio + " em cada meio vão)." : B.nMeio + " pinos em cada meio vão, como informado.") + (B.nCompleta ? " Interação completa pediria " + B.nCompleta + "." : "") + "</p>";
}
function t() {
var A = [["até 70 %", 0.5], ["70 a 90 %", 0.8], ["90 a 100 %", 0.95], ["não atende", 1.5]];
return '<div class="nc-legenda">' + A.map(function (B) { return '<span><i style="width:12px;background:' + n(B[1]) + '"></i> ' + B[0] + "</span>"; }).join("") + '</div><p class="nc-vazio">Cor do perfil pelo momento. "Flecha ampliada" desenha o eixo deslocado, com o deslocamento aumentado.</p>';
}
function u(A) {
var B = A.dados, C = B.quantidades;
return { titulo: "Viga mista de aço e concreto", figuras: r(A), tituloQuantidades: "Quantidades por viga",
secoes: [{ titulo: "Seção e conectores", html: '<table class="t ficha"><tbody>' + [["Perfil", B.perfil + " · " + B.aco.id], ["Conector", "pino Ø" + e(B.d, 0) + " mm, " + e(B.hPino, 0) + " mm; QRd = " + e(B.QRd / 1000, 1) + " kN (Rg " + e(B.Rg, 2) + " · Rp " + e(B.Rp, 2) + ": " + B.caso + ")"],
["Conectores", B.nMeio + " em cada meio vão, " + B.nTotal + " na viga; passo de " + e(B.passo, 0) + " mm"], ["Grau de interação", e(B.eta, 3) + " (mínimo " + e(B.etaMin, 3) + ")"],
["Momento resistente", e(B.MRd / 1e6, 1) + " kN·m, linha neutra " + B.pn.onde], ["Inércia efetiva", "curta " + e(B.Ief.curta / 1e4, 0) + " cm⁴ · longa " + e(B.Ief.longa / 1e4, 0) + " cm⁴"],
["Flechas (mm)", "imediata " + e(B.flecha.d1, 1) + " · fluência " + e(B.flecha.fluencia, 1) + " · retração " + e(B.flecha.retracao, 1) + " · uso " + e(B.flecha.d3, 1) + " · contraflecha " + e(B.flecha.contraflecha, 1) + " · final " + e(B.flecha.final, 1) + " (limite " + e(B.flecha.limite, 1) + ")"]]
.map(function (D) { return "<tr><td>" + f(D[0]) + "</td><td>" + f(D[1]) + "</td></tr>"; }).join("") + "</tbody></table>" }],
quantitativos: [["Aço do perfil", e(C.acoKg, 0) + " kg"], ["Pinos com cabeça", C.pinos + " un"], ["Concreto (largura de influência)", e(C.concretoM3, 2) + " m³"], ["Laje", e(C.lajeM2, 1) + " m²"]],
fontes: ["ABNT NBR 8800:" + B.entrada.edicao + " (vigas mistas) — o texto oficial não foi conferido pelo sistema.", "Conferido contra exemplos publicados (UFPB, 8800:2008; Lure Engenharia, 8800:2024)."] };
}
var v = {
id: "misto-viga", titulo: "Viga mista aço-concreto", chave: "raerp:metalica:",
dados: l, cargas: m,
entrada: function (A) { var B = {}; for (var C in A) B[C] = A[C]; return B; },
calcular: function (A) { return c().calcular(A); },
resumo: s,
cena: o, legenda3d: t,
opcoes3d: [["concreto", "Laje transparente", true], ["cargas", "Cargas", true], ["deformada", "Flecha ampliada", false]],
figuras: r, memorial: u,
docsTexto: "Memorial com premissas, verificações (com a norma), seção com a linha neutra, momento e quantidades."
};
function w() { try { var A = a.BimDisciplinas; return !(A && typeof A.trancada === "function" && A.trancada("metalica")); } catch (B) { return true; } }
function x() {
if (!w()) { try { a.BimShell.status("A disciplina Metálica não está liberada nesta licença."); } catch (A) { } return null; }
return a.NativCalcUI ? a.NativCalcUI.abrir(v) : null;
}
function y(A) {
var B = a.BimRibbon; if (!B || !A) return false;
B.acrescentar("metalica", "Metálica & Mecânica", "Calcular", [
{ id: "met-misto", rotulo: "Viga mista", icone: "calculadora", grande: true, dica: "Viga mista aço-concreto biapoiada: conectores, grau de interação, momento, concretagem, flechas com fluência e retração, 3D e memorial. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
A["met-misto"] = function () { x(); return true; };
return true;
}
var z = { VIGA: v, abrir: x, cena: o, figuras: r, registrar: y };
a.MistoUI = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
