/*RA:b8eb8687342f826b1423a99db56b6348:5ab7dbf4b677284edb92fcc3f361699d*/
(function (a) {
"use strict";
function b(y) { return Array.isArray(y) ? y : []; }
function c(y) { return y == null ? "" : String(y); }
var d = "#c00000";
function e() { var y = a.ArqEstilo; if (!y && typeof require === "function") { try { y = require("./arqestilo.js"); } catch (z) { y = null; } } return !!(y && y.grafico); }
function f(y) {
if (!e()) return { t: y, cor: d };
if (y === "NÃO ATENDE") return { t: y, cor: null };
x.faltas++; return { t: "-", cor: null };
}
function g(y, z) { if (y == null || !isFinite(y)) return "-"; return (Math.round(y * Math.pow(10, z)) / Math.pow(10, z)).toFixed(z).replace(".", ","); }
function h(y, z) {
var A = 0; y.forEach(function (B) { A += B.f; });
return y.map(function (B) { return { t: B.t, w: B.f / A * z, al: B.al }; });
}
function i(y, z, A, B, C, D, E, F) {
F = F || {};
var G = y.E.T, H = 0;
if (C) { y.texto(z, A + G.tabelaCab * 0.8, C, G.tabelaCab, e() ? { negrito: true } : { peso: 0.2 }); H = G.tabelaCab * 1.5 + 1.2; }
var I = null, J = F.fsc || G.tabelaCab * 0.85;
if (e()) {
var K = 1; D.forEach(function (M) { if (Array.isArray(M.t)) K = Math.max(K, M.t.length); });
y.add('<rect x="' + j(z) + '" y="' + j(A + H) + '" width="' + j(B) + '" height="' + j(K * J * 1.3 + 2.4) + '" fill="#eceef0" stroke="none" data-cam="ARQ-TABELA"/>');
I = y.E.camadas["MET-TABELA"]; y.E.camadas["MET-TABELA"] = { mm: 0.13, dash: null, cor: "#6b7178" };
}
var L; try { L = y.tabela(z, A + H, h(D, B), E, { fs: F.fs || G.tabela, fsc: J }); } finally { if (I) y.E.camadas["MET-TABELA"] = I; }
if (I) y.ret(z, A + H, L.w, L.h, "MET-TABELA");
return { w: L.w, h: L.h + H };
}
function j(y) { return String(Math.round(y * 1000) / 1000); }
function k(y) { return g(y, 2); }
function l(y, z, A, B, C) {
var D = C.areas, E = C.terreno, F = C.projecao;
var G = [
["ÁREA DO TERRENO", E.area != null ? k(E.area) : f("informe")],
["CONSTRUÍDA EXISTENTE (A MANTER)", k(D.existente)], ["A DEMOLIR", k(D.demolir)], ["A CONSTRUIR (AMPLIAÇÃO / REFORMA)", k(D.construir)],
{ total: [{ t: "ÁREA CONSTRUÍDA TOTAL", cor: null }, k(D.total)] },
["PROJEÇÃO DA EDIFICAÇÃO (APÓS A OBRA)", k(F.depois)], ["PROJEÇÃO DA EDIFICAÇÃO (SITUAÇÃO EXISTENTE)", k(F.antes)],
["ÁREA PERMEÁVEL (DESCOBERTA)", k(C.permeavel.area)]
];
return i(y, z, A, B, "QUADRO DE ÁREAS (m²)", [{ t: "DISCRIMINAÇÃO", f: 4.2, al: "E" }, { t: "ÁREA m²", f: 1.2, al: "D" }], G);
}
function m(y, z, A, B, C) {
var D = C.verificacao.map(function (F) {
var G = F.valor == null ? "-" : (F.un === "%" ? k(F.valor) + " %" : k(F.valor));
var H = F.limite == null ? f("informe") : ((F.op === "<=" ? "≤ " : "≥ ") + k(F.limite) + (F.un === "%" ? " %" : ""));
var I = F.atende === true ? "ATENDE" : (F.atende === false ? f("NÃO ATENDE") : { t: "-", cor: null });
return [F.rotulo, G, H, I];
});
var E = C.antes && C.antes.ocupacaoPct != null ? [["Ocupação antes da obra (existente)", k(C.antes.ocupacaoPct) + " %", "", ""]] : [];
return i(y, z, A, B, "ÍNDICES URBANÍSTICOS", [{ t: "ÍNDICE", f: 3.4, al: "E" }, { t: "PROJETO", f: 1.5, al: "D" }, { t: "LIMITE", f: 1.5, al: "D" }, { t: "SITUAÇÃO", f: 1.8, al: "C" }], D.concat(E));
}
function n(y, z, A, B, C) {
var D = b(C.recuos).map(function (E) {
return [c(E.nome).toUpperCase(), k(E.comprimento), E.recuo == null ? "-" : k(E.recuo), E.recuoCobertura == null ? "-" : k(E.recuoCobertura)];
});
if (!D.length) D = [[f("sem divisa no modelo"), "", "", ""]];
return i(y, z, A, B, "RECUOS (m)", [{ t: "DIVISA", f: 2.6, al: "E" }, { t: "TESTADA", f: 1.4, al: "D" }, { t: "EDIFICAÇÃO", f: 1.6, al: "D" }, { t: "COBERTURA", f: 1.6, al: "D" }], D);
}
function o(y) { return y && y.folha ? y.folha : { largura: y.largura, altura: y.altura }; }
function p(y) { return y && y.folha ? "vão " + Math.round(y.largura * 100) + " x " + Math.round(y.altura * 100) : ""; }
function q(y, z, A, B, C) {
var D = b(C).map(function (E) {
var F = (E.qtd.novo || 0) + (E.qtd.existente || 0), G = o(E);
var H = E.dimPadrao ? f("conferir medida") : p(E);
return [E.cod, E.tipo === "porta" ? "Porta" : "Janela", c(E.nome), String(Math.round(G.largura * 100)), String(Math.round(G.altura * 100)), String(Math.round(E.peitoril * 100)),
c(E.material) || f("informe"), String(E.qtd.existente || 0), String(E.qtd.novo || 0), String(E.qtd.demolido || 0), String(F), H];
});
if (!D.length) D = [[f("sem portas nem janelas no modelo"), "", "", "", "", "", "", "", "", "", "", ""]];
return i(y, z, A, B, "QUADRO DE ESQUADRIAS", [{ t: "COD", f: 1 }, { t: "TIPO", f: 1.5 }, { t: "DESCRIÇÃO", f: 4.4, al: "E" }, { t: ["LARG", "(cm)"], f: 1.2 }, { t: ["ALT", "(cm)"], f: 1.2 }, { t: ["PEIT", "(cm)"], f: 1.2 },
{ t: "MATERIAL", f: 2.4, al: "E" }, { t: ["EXIST.", "MANTER"], f: 1.4 }, { t: ["A", "CONSTR."], f: 1.4 }, { t: ["A", "DEMOL."], f: 1.4 }, { t: ["QTD", "FINAL"], f: 1.2 }, { t: "OBS", f: 2.2, al: "E" }], D);
}
function r(y, z, A, B, C) {
var D = b(C).map(function (E) {
function F(G) { return G ? G : f("informe"); }
return [c(E.numero), c(E.nome).toUpperCase(), k(E.area), F(E.piso), F(E.rodape), F(E.parede), F(E.forro), k(E.pe)];
});
if (!D.length) D = [[f("sem ambiente no modelo"), "", "", "", "", "", "", ""]];
return i(y, z, A, B, "QUADRO DE ACABAMENTOS POR AMBIENTE", [{ t: "Nº", f: 0.8 }, { t: "AMBIENTE", f: 2.6, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.2 }, { t: "PISO", f: 3.2, al: "E" }, { t: "RODAPÉ", f: 2, al: "E" },
{ t: "PAREDES", f: 3.2, al: "E" }, { t: "FORRO", f: 3.2, al: "E" }, { t: ["PÉ-DIREITO", "(m)"], f: 1.5 }], D);
}
function s(y, z, A, B, C, D) {
var E = 0, F = b(C).map(function (G, H) { var I = isFinite(+G.area) && G.area > 0 ? +G.area : null; if (I != null) E += I; return [c(G.numero) || String(H + 1), c(G.nome).toUpperCase(), I != null ? k(I) : f("informe")]; });
if (!F.length) F = [[f("sem ambiente no modelo"), "", ""]];
else F.push({ total: ["", "TOTAL", k(E)] });
return i(y, z, A, B, D || "QUADRO DE ÁREAS POR AMBIENTE", [{ t: "Nº", f: 0.8 }, { t: "AMBIENTE", f: 3.2, al: "E" }, { t: ["ÁREA", "(m²)"], f: 1.3 }], F);
}
function t(y, z, A, B, C, D, E) {
var F = {}; b(D).forEach(function (H) { F[H.id] = H; });
var G = b(C).map(function (H) { var I = F[H.ambienteId]; return [c(I ? I.nome : H.id).toUpperCase(), c(H.tipo) || f("informe"), (H.cota > 0 ? "+" : "") + k(H.cota), k(H.area)]; });
G.push({ total: [{ t: "LUMINÁRIAS (símbolo no desenho)", cor: null }, "", "", String(E)] });
return i(y, z, A, B, "QUADRO DE FORROS", [{ t: "AMBIENTE", f: 2.6, al: "E" }, { t: "TIPO", f: 3.4, al: "E" }, { t: "NÍVEL (m)", f: 1.4 }, { t: ["ÁREA", "(m²)"], f: 1.2 }], G);
}
function u(y, z, A, B, C, D, E, F) {
var G = 0.05 * D, H = 0.045 * D, I = c(E.nome) + " " + c(E.famId), J = /(\d+)\s*folhas?/i.exec(I), K = J ? Math.max(1, Math.min(8, +J[1])) : (F ? 2 : 1), L, M = B - 2 * G;
var N = E.tipo === "janela" || F || /vidro/i.test(I + " " + c(E.material)), O = E.tipo === "porta" ? 0 : G;
function P(ga, ha, ia, ja, ka) { if (ia > 0.2 && ja > 0.2) y.ret(ga, ha, ia, ja, ka); }
P(z, A, B, C, "ARQ-PAREDE-VAO"); P(z + G, A + G, M, C - G - O, "ARQ-VAO");
for (L = 0; L < K; L++) {
var Q = z + G + M * L / K, R = M / K, S = A + G, T = C - G - O;
if (L) y.linha(Q, S, Q, S + T, "ARQ-VAO");
if (N) {
P(Q + H, S + H, R - 2 * H, T - 2 * H, "ARQ-FINA");
var U = Q + H, V = S + H, W = R - 2 * H, X = T - 2 * H, Y = Math.min(W, X) * 0.28;
if (Y > 2) [0, 0.35].forEach(function (ga) { var ha = Y * (1 + ga); y.linha(U + W * 0.18, V + X * 0.22 + ha, U + W * 0.18 + ha, V + X * 0.22, "ARQ-REFLEXO"); });
if (F) { var Z = S + T * 0.62, _ = L % 2 ? -1 : 1, $ = Q + R / 2 - _ * R * 0.16, aa = Q + R / 2 + _ * R * 0.16; y.linha($, Z, aa, Z, "ARQ-FINA"); y.cheio([[aa, Z], [aa - _ * 2, Z - 0.7], [aa - _ * 2, Z + 0.7]], "#111111"); }
}
if (!F && E.tipo === "porta") {
var ba = K > 1 ? L % 2 === 1 : !!E.maoDireita, ca = ba ? Q + R : Q, da = ba ? Q : Q + R, ea = S + T - 1.05 * D, fa = ba ? Q + 0.06 * D : Q + R - 0.06 * D;
y.linha(da, S, ca, S + T / 2, "ARQ-ABERTURA"); y.linha(ca, S + T / 2, da, S + T, "ARQ-ABERTURA");
if (ea > S) { y.circ(fa, ea, 0.6, "ARQ-FINA"); y.linha(fa, ea, fa + (ba ? 1 : -1) * 0.11 * D, ea, "ARQ-VAO"); }
}
}
}
function v(y) { var z = c(y[0].cod), A = c(y[y.length - 1].cod); return z === A ? z : z + " A " + A; }
function w(y, z, A, B, C, D) {
D = D || {};
var E = y.E.T, F = 40, G = b(C), H = E.tabelaCab * 1.5 + 1.2, I = E.nota * 1.6 + 1.5, J = z, K = A + H, L = 0, M = 0, N = a.ArqDesenho || (typeof require === "function" ? require("./arqdesenho.js") : null);
function O(P) { return N ? N.largTexto(P, E.nota) : P.length * E.nota * 0.62; }
if (!D.medir) y.texto(z, A + E.tabelaCab * 0.8, "DETALHE DAS ESQUADRIAS - ELEVAÇÃO (ESC 1:25)" + (e() && G.length ? " - " + v(G) : D.continuacao ? " - CONTINUAÇÃO" : ""), E.tabelaCab, e() ? { negrito: true } : { peso: 0.2 });
if (!G.length) return { w: 0, h: 0 };
G.forEach(function (P) {
var Q = Math.max(0.1, +P.largura || 0) * F, R = Math.max(0, +P.peitoril || 0), S = Math.max(0.1, +P.altura || 0) * F, T = R * F + S;
var U = c(P.nome).toUpperCase().slice(0, 28), V = c(P.cod) + " - " + (U || (P.tipo === "porta" ? "PORTA" : "JANELA")), W = c(P.material);
var X = Math.max(Q + 30, O(V) + 4, 52), Y = I + T + 12 + 6;
if (J > z && J + X > z + B) { J = z; K += L + 5; L = 0; }
L = Math.max(L, Y); M = Math.max(M, J + X - z);
if (!D.medir) {
var Z = J + 18 + (X - 30 - Q) / 2, _ = K + I + T + 1.5, $ = _ - T, aa = /correr/i.test(c(P.famId) + " " + c(P.nome));
y.texto(J, K + E.nota * 0.8, V, E.nota);
y.linha(Z - 6, _, Z + Q + 6, _, "ARQ-TERRENO");
var ba = _ - R * F;
if (e()) u(y, Z, $, Q, ba - $, F, P, aa);
else {
y.ret(Z, $, Q, ba - $, "ARQ-VAO");
y.ret(Z + 0.8, $ + 0.8, Q - 1.6, ba - $ - 1.6, "ARQ-FINA");
}
if (aa && !e()) {
y.linha(Z + Q / 2, $ + 0.8, Z + Q / 2, ba - 0.8, "ARQ-FINA");
var ca = ($ + ba) / 2; y.linha(Z + 3, ca, Z + Q / 2 - 3, ca, "ARQ-FINA"); y.cheio([[Z + Q / 2 - 3, ca], [Z + Q / 2 - 5.2, ca - 0.9], [Z + Q / 2 - 5.2, ca + 0.9]], "#000");
y.linha(Z + Q / 2 + 3, ca, Z + Q - 3, ca, "ARQ-FINA"); y.cheio([[Z + Q / 2 + 3, ca], [Z + Q / 2 + 5.2, ca - 0.9], [Z + Q / 2 + 5.2, ca + 0.9]], "#000");
}
y.cota(Z, _ + 5, Z + Q, _ + 5, 0, N ? N.cotaTxt(+P.largura) : g(+P.largura, 2), { desde: [false, false], semExt: true });
var da = Z - 6, ea = R > 0.005 ? [[da, _], [da, ba], [da, $]] : [[da, _], [da, $]], fa = R > 0.005 ? [N ? N.cotaTxt(R) : g(R, 2), N ? N.cotaTxt(+P.altura) : g(+P.altura, 2)] : [N ? N.cotaTxt(+P.altura) : g(+P.altura, 2)];
y.cadeia(ea, 0, fa, { offs: [4.5], desde: ea.map(function () { return false; }), semExt: true });
if (P.dimPadrao && !e()) y.texto(J + X - 2, K + E.nota * 0.8, "CONFERIR MEDIDA", E.nota * 0.8, { al: "D", cor: d });
if (!W && !e()) y.texto(J + X - 2, _ + 5 + E.nota * 1.4, "MATERIAL: INFORME", E.nota * 0.8, { al: "D", cor: d });
}
J += X + 4;
});
return { w: M, h: (K + L) - A };
}
var x = { faltas: 0, quadroAreas: l, quadroAreasAmbientes: s, quadroIndices: m, quadroRecuos: n, quadroEsquadrias: q, medEsq: o, vaoEsq: p, quadroAcabamentos: r, quadroForros: t, detalheEsquadrias: w, tabela: i };
a.ArqQuadros = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
