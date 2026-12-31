/*RA:2f925b9da8bcd905855a20a73be3b73a:d20b0644c8603484796f62d862e6f424*/
(function (a) {
"use strict";
function b(A, B) {
if (a[A]) return a[A];
if (typeof require === "function") { try { return require(B); } catch (C) {} }
return null;
}
function c() { return b("BimPeso", "./bimpeso.js"); }
function d(A, B) { if (A == null || A === "") return B; var C = Number(String(A).replace(",", ".")); return isFinite(C) ? C : B; }
function e(A) { return Array.isArray(A) ? A : []; }
function f(A) { return A == null ? "" : String(A); }
function g(A) { return Math.round(A * 100) / 100; }
function h(A) { return Math.round(A * 1000) / 1000; }
function i(A, B) { B = B == null ? 2 : B; return (Math.round(d(A, 0) * Math.pow(10, B)) / Math.pow(10, B)).toFixed(B).replace(".", ","); }
function j() { return b("BimMetalAcab", "./metalacab.js"); }
function k() { return b("AcoCatalogoInd", "./acocatalogoind.js"); }
var l = 4;
var m = { demaos: [{ nome: "Fundo (primer)", rendimento: 10 }, { nome: "Acabamento", rendimento: 10 }], perda: 0, bordas: false, perdaModo: "acrescimo" };
function n(A) {
A = A || {};
var B = [], C = A.sistema && typeof A.sistema === "object" ? A.sistema : null;
var D = [];
e(A.demaos).slice(0, l).forEach(function (H, I) {
H = H || {};
var J = { nome: f(H.nome) || "Demão " + (I + 1), rendimento: d(H.rendimento, 0) };
var K = d(H.eps_um, null), L = d(H.sv_pct, null);
if (K != null) J.eps_um = K;
if (L != null) J.sv_pct = L;
["ligante", "funcao", "produto"].forEach(function (M) { if (H[M] != null && f(H[M])) J[M] = f(H[M]); });
if (e(H.svFaixa).length === 2) J.svFaixa = [d(H.svFaixa[0], 0), d(H.svFaixa[1], 0)];
if (!(J.rendimento > 0) && K > 0 && L > 0 && L <= 100) J.rendimento = L * 10 / K;
if (J.rendimento > 0) D.push(J); else if (C) B.push(J.nome + ": sem rendimento — informe o SV (%) e a EPS (µm) da ficha técnica");
});
if (!D.length && !C) D = m.demaos.map(function (H) { return { nome: H.nome, rendimento: H.rendimento }; });
var E = C && A.perdaModo === "transferencia" ? "transferencia" : "acrescimo";
var F = Math.max(0, d(A.perda, m.perda));
if (E === "transferencia") F = Math.min(F, 99);
var G = { demaos: D, perda: F, bordas: !!A.bordas, perdaModo: E };
if (C) { G.sistema = C; G.pendentes = B; }
return G;
}
function o(A, B) {
if (A.kind === "perfil") return { m2: d(A.m2m, 0) * d(A.L, 0) / 1000, fonte: "perímetro de pintura " + i(A.m2m, 3) + " m²/m × " + i(d(A.L, 0) / 1000, 3) + " m" };
if (A.kind === "chapa") {
var C = d(A.areaLiq, 0) > 0 ? A.areaLiq : d(A.L, 0) * d(A.B, 0) / 1e6, D = 2 * C, E = (A.dobras ? "planificada " : "") + i(C, 4) + " m² × 2 lados";
if (B.bordas) {
var F = 0, G = e(A.contorno);
for (var H = 0; H < G.length; H++) { var I = G[H], J = G[(H + 1) % G.length]; F += Math.sqrt(Math.pow(J[0] - I[0], 2) + Math.pow(J[1] - I[1], 2)); }
D += F / 1000 * d(A.t, 0) / 1000; E += " + bordas";
}
return { m2: D, fonte: E };
}
return { m2: d(A.area, 0), fonte: "superfície da peça" };
}
function p(A) {
var B = c();
if (B && B.pesoDe) { var C = B.pesoDe({ tipo: A.ifc || "IFCPLATE", nome: A.nome, qto: { massa: A.massa } }, {}); if (C && C.ok) return C.kg; }
return d(A.massa, 0);
}
function q(A) { var B = /^(Sa ?[0-3](?:½| 1\/2)?|St ?[23])/i.exec(f(A).trim()); return B ? B[1] : ""; }
function r(A) { return A.kind === "perfil" ? "Perfil" : (A.kind === "chapa" ? (A.dobras ? "Chapa dobrada" : "Chapa") : "Mecânica"); }
function s(A, B) {
var C = n(B), D = [], E = [], F = { kg: 0, m2: 0, pecas: 0 }, G = {};
e(A && A.grupos).forEach(function (P) {
var Q = P.rep, R = o(Q, C), S = p(Q), T = P.ids.length;
P.ids.forEach(function (V) { D.push({ id: V, marca: P.marca, kg: g(S), m2: h(R.m2) }); });
var U = r(Q);
E.push({ marca: P.marca, tipo: U, papel: f(Q.papel), perfil: Q.kind === "perfil" ? Q.nomePerfil : (Q.kind === "chapa" ? "Chapa " + i(Q.t, 1) + " mm" : f(Q.tipoMec)), qtd: T,
kgUnit: g(S), kgTotal: g(S * T), m2Unit: h(R.m2), m2Total: h(R.m2 * T), m2kg: S > 0 ? h(R.m2 / S * 1000) : 0, fonte: R.fonte,
acabamento: Q.acab && j() ? j().tipoNome(Q.acab.tipo) : "", cor: Q.acab && j() ? j().corCodigo(Q.acab) : "" });
F.kg += S * T; F.m2 += R.m2 * T; F.pecas += T;
G[U] = G[U] || { tipo: U, kg: 0, m2: 0, pecas: 0 }; G[U].kg += S * T; G[U].m2 += R.m2 * T; G[U].pecas += T;
});
F.kg = g(F.kg); F.m2 = h(F.m2); F.m2t = F.kg > 0 ? g(F.m2 / F.kg * 1000) : 0;
var H = C.perdaModo === "transferencia" ? 1 / (1 - C.perda / 100) : 1 + C.perda / 100;
var I = C.demaos.map(function (P, Q) {
var R = { n: Q + 1, demao: P.nome, rendimento: P.rendimento, m2: F.m2, litros: g(F.m2 * H / P.rendimento) };
["eps_um", "sv_pct", "ligante", "funcao", "produto"].forEach(function (S) { if (P[S] != null) R[S] = P[S]; });
if (P.svFaixa && P.sv_pct > 0 && P.eps_um > 0 && P.svFaixa[1] > P.svFaixa[0]) R.litrosFaixa = [g(F.m2 * P.eps_um * H / (P.svFaixa[1] * 10)), g(F.m2 * P.eps_um * H / (P.svFaixa[0] * 10))];
return R;
});
var J = 0; I.forEach(function (P) { J += P.litros; });
var K = { porPeca: D, porMarca: E, porTipo: Object.keys(G).sort().map(function (P) { var Q = G[P]; Q.kg = g(Q.kg); Q.m2 = h(Q.m2); return Q; }),
total: F, tinta: I, litros: g(J), config: C };
if (C.sistema) {
var L = C.sistema;
K.sistema = { id: L.id || "", ambiente: L.ambiente || "", durabilidade: L.durabilidade || "", preparo: L.preparo || "", preparoGrau: q(L.preparo), epsTotal_um: L.epsTotal_um == null ? null : L.epsTotal_um,
referencia: L.referencia || "", conferir: !!L.conferir, pendencia: L.pendencia || "", fonte: L.fonte || null, viaEquivalencia: L.viaEquivalencia || null };
K.pendentes = C.pendentes || [];
K.completo = !K.pendentes.length;
var M = 0, N = 0, O = I.length > 0;
I.forEach(function (P) { if (P.litrosFaixa) { M += P.litrosFaixa[0]; N += P.litrosFaixa[1]; } else { M += P.litros; N += P.litros; } });
K.litrosFaixa = O ? [g(M), g(N)] : null;
}
return K;
}
function t(A) {
var B = A.sistema, C = [{ categoria: "Estrutura metálica — fornecimento e fabricação de aço (peças do modelo)", unidade: "kg", quantidade: A.total.kg, fonte: "ifc" }];
if (B) {
if (B.preparoGrau) C.push({ categoria: "Preparo de superfície de aço — grau " + B.preparoGrau + " (ISO 8501-1) — área a preparar", unidade: "m²", quantidade: g(A.total.m2), fonte: "ifc" });
C.push({ categoria: "Pintura anticorrosiva — sistema " + B.id + " (ambiente " + B.ambiente + ", durabilidade " + B.durabilidade + ", " + A.tinta.length + " demão" + (A.tinta.length > 1 ? "s" : "") + (B.epsTotal_um != null ? ", EPS total " + i(B.epsTotal_um, 0) + " µm" : "") + ") — área a pintar", unidade: "m²", quantidade: g(A.total.m2), fonte: "ifc" });
} else C.push({ categoria: "Pintura de estrutura metálica — área a pintar (" + A.tinta.length + " demão" + (A.tinta.length > 1 ? "s" : "") + ")", unidade: "m²", quantidade: g(A.total.m2), fonte: "ifc" });
A.tinta.forEach(function (D) {
var E = A.config.perda ? ", perda " + i(A.config.perda, 0) + " %" : "";
var F = B ? "Tinta — " + (D.funcao ? D.funcao + ": " : "") + (D.ligante || D.demao) + (D.eps_um != null ? ", " + i(D.eps_um, 0) + " µm secos" : "") + (D.sv_pct != null ? ", SV " + i(D.sv_pct, 1) + " %" : "") + E
: "Tinta — " + D.demao + " (rendimento " + i(D.rendimento, 1) + " m²/L" + E + ")";
C.push({ categoria: F, unidade: "L", quantidade: D.litros, fonte: "estimado" });
});
return { linhas: C.map(function (D) { D.nElementos = A.total.pecas; D.medida = "metalica"; return D; }), resumo: { nElementos: A.total.pecas, nEstimados: A.tinta.length } };
}
var u = { epoxi: { fundo: "100727", acabamento: "100729" }, alquidico: { fundo: "100719", acabamento: "100739" } };
function v(A, B, C, D) {
A = A || {};
var E = (f(A.funcao) + " " + f(A.ligante) + " " + f(A.nome) + " " + f(A.produto)).toLowerCase();
if (E.normalize) E = E.normalize("NFD").replace(/[̀-ͯ]/g, "");
var F = /fundo|primer|zarcao|zinco|intermedi/.test(E) || (!/acabamento|esmalte|final/.test(E) && B === 0 && C > 1);
var G = F ? "fundo" : "acabamento", H = D === "epoxi" || D === "alquidico" ? D : null, I;
if (!H) {
if (/epox/.test(E)) H = "epoxi";
else if (/alquid|esmalte|sintetic|zarcao|oleo/.test(E)) H = "alquidico";
else if (/poliuret|\bpu\b|zinco|acril|silicat|vinil|polissilox/.test(E)) return { codigo: u.epoxi.fundo, sistema: "epoxi", papel: G, provisorio: "ligante \"" + (f(A.ligante) || f(A.nome)) + "\" sem composição SINAPI por demão: adotada a de maior preço (epóxi de fundo 100727) — cotar com o aplicador" };
else { I = { codigo: u.epoxi[G], sistema: "epoxi", papel: G, aviso: "demão sem ligante definido (" + (f(A.nome) || "demão " + (B + 1)) + "): adotado o epóxi, o sistema de maior preço da SINAPI" }; return I; }
}
return { codigo: u[H][G], sistema: H, papel: G };
}
function w(A, B) {
B = B || {};
var C = k();
if (!C || !C.sistemaPintura || !C.consumoTinta) return { ok: false, erro: "O catálogo industrial não carregou (js/acocatalogoind.js): sem ele não há sistema de pintura por ambiente." };
var D = B.sistema != null ? (typeof B.sistema === "string" ? C.sistemaPorId(B.sistema) : B.sistema) : C.sistemaPintura(B.ambiente, B.durabilidade, { substrato: B.substrato });
if (!D) return { ok: false, erro: "Não há sistema de pintura com fonte para " + (B.sistema != null ? "\"" + f(B.sistema && B.sistema.id || B.sistema) + "\"" : "ambiente " + f(B.ambiente) + " e durabilidade " + f(B.durabilidade)) + " neste catálogo — consulte o fabricante da tinta (ISO 12944-5)." };
var E = s(A, { bordas: !!B.bordas });
if (!(E.total.m2 > 0)) return { ok: false, erro: "Não há peça de aço no modelo (área de pintura zero)." };
var F = C.consumoTinta(E.total.m2, D, { perdaPct: B.perdaPct, metodo: B.metodo, geometria: B.geometria, sv: B.sv, eps: B.eps });
if (!F.ok) return { ok: false, erro: F.erro };
var G = q(D.preparo), H = G && C.preparo ? C.preparo(G) : null, I = g(E.total.m2);
var J = F.demaos.map(function (M, N) {
var O = e(D.demaos)[N] || {};
return { ordem: M.ordem, funcao: M.funcao, ligante: M.ligante, produtoExemplo: O.produto || null, eps_um: M.eps_um, sv_pct: M.sv_pct, svOrigem: M.svOrigem, svFaixa: M.svFaixa || null,
rendTeoricoM2L: M.rendTeoricoM2L == null ? null : h(M.rendTeoricoM2L), litros: M.litros == null ? null : g(M.litros), litrosFaixa: M.litrosFaixa ? [g(M.litrosFaixa[0]), g(M.litrosFaixa[1])] : null,
pendente: !!M.pendente, motivo: M.motivo || null };
});
var K = { ok: true, sistema: { id: D.id, ambiente: D.ambiente, durabilidade: D.durabilidade, preparo: D.preparo || "", epsTotal_um: D.epsTotal_um == null ? null : D.epsTotal_um, referencia: D.referencia || "",
conferir: !!D.conferir, pendencia: D.pendencia || "", viaEquivalencia: D.viaEquivalencia || null, alternativas: e(D.alternativas) },
area_m2: I, kg: E.total.kg, pecas: E.total.pecas, perdaPct: F.perdaPct, perdaOrigem: F.perdaOrigem,
preparo: { grau: G, texto: D.preparo || "", descricao: H ? f(H.descricao) : "", sspc: H ? H.sspc || null : null, nace: H ? H.nace || null : null, nbr: H ? H.nbr || null : null, area_m2: G ? I : 0 },
demaos: J, litrosTotal: g(F.litrosTotal), litrosFaixa: F.completo && F.litrosFaixa ? [g(F.litrosFaixa[0]), g(F.litrosFaixa[1])] : null,
completo: F.completo, pendentes: F.pendentes, avisos: F.avisos };
var L = [];
if (G) L.push({ descricao: "Preparo de superfície de aço — grau " + G + " (ISO 8501-1) — área a preparar", unidade: "m²", quantidade: I });
L.push({ descricao: "Pintura anticorrosiva — sistema " + D.id + " (ambiente " + D.ambiente + ", durabilidade " + D.durabilidade + ", " + J.length + " demão" + (J.length > 1 ? "s" : "") + (D.epsTotal_um != null ? ", EPS total " + i(D.epsTotal_um, 0) + " µm" : "") + ") — área a pintar", unidade: "m²", quantidade: I });
J.forEach(function (M) {
if (M.litros == null) return;
L.push({ descricao: "Tinta — " + (M.funcao ? M.funcao + ": " : "") + (M.ligante || "demão " + M.ordem) + (M.eps_um != null ? ", " + i(M.eps_um, 0) + " µm secos" : "") + (M.sv_pct != null ? ", SV " + i(M.sv_pct, 1) + " %" : "") + (F.perdaPct ? ", perda " + i(F.perdaPct, 0) + " %" : ""), unidade: "L", quantidade: M.litros });
});
K.linhas = L;
K.orcamento = { linhas: L.map(function (M) { return { categoria: M.descricao, unidade: M.unidade, quantidade: M.quantidade, fonte: M.unidade === "L" ? "estimado" : "ifc", nElementos: K.pecas, medida: "metalica" }; }), resumo: { nElementos: K.pecas, nEstimados: J.filter(function (M) { return M.litros != null; }).length } };
return K;
}
function x(A, B) {
var C = b("BimMetalFab", "./metalfab.js");
if (!C || !C.numerar) return { ok: false, erro: "A numeração das peças metálicas não carregou (js/metalfab.js)." };
return w(C.numerar(A), B);
}
function y(A, B, C) {
C = C || {};
var D = new B.Workbook(); D.creator = "OrçaPRO"; D.created = C.data ? new Date(C.data) : new Date(0);
var E = "FF00406A";
function F(L, M, N, O, P) {
var Q = D.addWorksheet(L, { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
Q.mergeCells(1, 1, 1, N.length); Q.getCell(1, 1).value = M; Q.getCell(1, 1).font = { bold: true, size: 14, color: { argb: E } };
Q.mergeCells(2, 1, 2, N.length); Q.getCell(2, 1).value = (C.obra ? C.obra + " · " : "") + "Peso = massa das peças do modelo (7 850 kg/m³). Rendimento, demãos e perda: valores de partida."; Q.getCell(2, 1).font = { italic: true, size: 9, color: { argb: "FF555555" } };
var R = Q.getRow(4);
N.forEach(function (S, T) { R.getCell(T + 1).value = S[1]; Q.getColumn(T + 1).width = S[2] || 14; R.getCell(T + 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: E } }; });
R.font = { bold: true, color: { argb: "FFFFFFFF" } }; R.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; R.height = 30;
O.concat(P ? [P] : []).forEach(function (S, T) {
var U = Q.getRow(5 + T);
N.forEach(function (V, W) { var X = S[V[0]]; U.getCell(W + 1).value = X == null ? "" : X; if (V[3]) U.getCell(W + 1).numFmt = V[3]; U.getCell(W + 1).border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }; });
if (P && T === O.length) { U.font = { bold: true }; N.forEach(function (V, W) { U.getCell(W + 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDDE5EE" } }; }); }
});
Q.views = [{ state: "frozen", ySplit: 4 }];
return Q;
}
F("Por marca", "Área de pintura e peso por marca", [["marca", "Marca", 9], ["tipo", "Tipo", 14], ["papel", "Função", 22], ["perfil", "Perfil / chapa", 20], ["qtd", "Qtd", 7, "0"], ["kgUnit", "Peso unit. (kg)", 13, "#,##0.00"], ["kgTotal", "Peso total (kg)", 13, "#,##0.00"],
["m2Unit", "Pintura unit. (m²)", 14, "#,##0.000"], ["m2Total", "Pintura total (m²)", 14, "#,##0.000"], ["m2kg", "m² por tonelada", 13, "#,##0.0"], ["fonte", "Como foi medido", 42]], A.porMarca, { marca: "TOTAL", qtd: A.total.pecas, kgTotal: A.total.kg, m2Total: A.total.m2, m2kg: A.total.m2t });
F("Por peça", "Área de pintura e peso por peça", [["id", "Peça (id)", 26], ["marca", "Marca", 9], ["kg", "Peso (kg)", 12, "#,##0.00"], ["m2", "Pintura (m²)", 12, "#,##0.000"]], A.porPeca, { id: "TOTAL", kg: A.total.kg, m2: A.total.m2 });
var G = A.sistema, H = [["n", "Demão", 8, "0"], ["demao", "Produto", 26]];
if (G) H = H.concat([["eps_um", "EPS seca (µm)", 13, "0"], ["sv_pct", "SV (%)", 9, "0.0"]]);
H = H.concat([["m2", "Área (m²)", 12, "#,##0.000"], ["rendimento", "Rendimento (m²/L)", 16, "#,##0.0"], ["litros", "Consumo (L)", 12, "#,##0.00"]]);
var I = F("Tinta", G ? "Consumo estimado de tinta — sistema " + G.id : "Consumo estimado de tinta", H, A.tinta,
{ demao: "TOTAL" + (A.config.perda ? " (perda " + i(A.config.perda, 0) + " % incluída)" : ""), litros: A.litros });
if (G) {
var J = 7 + A.tinta.length, K = [
"Sistema " + G.id + " — ambiente " + G.ambiente + ", durabilidade " + G.durabilidade + (G.epsTotal_um != null ? ", EPS total " + i(G.epsTotal_um, 0) + " µm" : "") + (G.referencia ? " — " + G.referencia : "") + (G.conferir ? " (CONFERIR: " + (G.pendencia || "ver a fonte") + ")" : ""),
"Preparo de superfície: " + (G.preparo || "conforme a ficha técnica do primer") + (G.preparoGrau ? " (grau " + G.preparoGrau + ", ISO 8501-1) — " + i(A.total.m2, 2) + " m²" : ""),
"Rendimento teórico = SV (%) × 10 ÷ EPS (µm); litros = área ÷ rendimento ÷ (1 − perda) — perda de " + i(A.config.perda, 0) + " % = fração da tinta que não chega ao aço.",
"Estimativa de ficha técnica: conferir o SV e a EPS do produto escolhido." + (A.pendentes && A.pendentes.length ? " Demãos sem SV (fora da soma): " + A.pendentes.join("; ") : "")];
K.forEach(function (L, M) { var N = I.getCell(J + M, 1); N.value = L; N.font = { size: 9, italic: M > 1, color: { argb: "FF444444" } }; });
}
return D;
}
var z = { CONFIG: m, MAX_DEMAOS: l, cfgDe: n, areaPeca: o, calcular: s, linhasOrcamento: t, quantitativo: w, quantitativoDoModelo: x, grauDe: q, xlsxPintura: y,
SINAPI_DEMAO: u, composicaoDaDemao: v };
a.BimMetalPintura = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
