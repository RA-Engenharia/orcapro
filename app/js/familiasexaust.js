/*RA:7660f65fda3690ac7d440a7144cd0ec0:5a054ba6711b412fce7c9f178e654027*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) { return null; } } return null; }
var c = b("FamiliasMob", "./familiasmob.js"); if (!c) return;
var d = c.P, e = "2026-12-29", f = [], g = "PENDENTE: conferir";
var h = "polipropileno branco", i = "plástico preto", j = "aço galvanizado", k = "alumínio (esquadria)", l = "difusor leitoso", m = "aço inox";
var n = { "polipropileno branco": "#eaebeb", "aço galvanizado": "#aab0b4", "alumínio (esquadria)": "#d3d6d8", "difusor leitoso": "#ffffff", "aço inox": "#c6cacf", "equipamento verde": "#8cc63f", "plástico": "#d6d8da" };
Object.keys(n).forEach(function (N) { if (!c.CORES[N]) c.CORES[N] = n[N]; });
function o(N, O) { var P = Number(N); return N != null && N !== "" && isFinite(P) ? P : O; }
var p = "https://valeclima.com.br/_files/ugd/106d20_5a5a7bfa968e4eab8e9dbb50d3dce52c.pdf", q = "https://statics.solerpalau.com/media/import/documentation/EN_SILENT.pdf", r = "https://www.aecweb.com.br/produto/";
var s = " (o desenho da ficha não dá nome às cotas: face, saliência e bocal são leitura nossa, conferir)";
var t = {
s100: ["Soler & Palau", "SILENT-100 CZ", "face de 158 mm, 109,3 mm de fundo, bocal Ø 98,9 mm de 84,6 mm" + s, q], s100t: ["Soler & Palau", "SILENT-100 CRZ (temporizador)", "as medidas do SILENT-100: face de 158 mm, 109,3 mm de fundo, bocal Ø 98,9 mm" + s, q],
s200: ["Soler & Palau", "SILENT-200 CZ", "face de 180 mm, 119 mm de fundo, bocal Ø 118 mm de 89 mm" + s, q], s200t: ["Soler & Palau", "SILENT-200 CRZ (temporizador)", "as medidas do SILENT-200: face de 180 mm, 119 mm de fundo, bocal Ø 118 mm" + s, q],
s300: ["Soler & Palau", "SILENT-300 CZ PLUS", "face de 214 mm, 148,8 mm de fundo, bocal Ø 146,5 mm" + s, q],
itc100: ["ITC Exaustores", "ITC 100", "grade de 170 × 170 mm, corpo Ø 98 mm, saída e furo de 100 mm, hélice de 90 mm; o fundo não está na ficha: conferir", r + "exaustor-itc-100/25290"],
itclux: ["ITC Exaustores", "ITC Lux", "grade de 170 × 170 mm, corpo Ø 98 mm, saída e furo de 100 mm, soquete para duas lâmpadas; o fundo e a altura do vidro não estão na ficha: conferir", r + "exaustor-itc-lux/25287"],
td250: ["Soler & Palau", "TD-MIXVENT TD-250/100", "303 mm de comprimento, corpo Ø 176 mm, altura 188 mm, bocal Ø 97 mm, eixo a 115 mm da base", p], td350: ["Soler & Palau", "TD-MIXVENT TD-350/125", "303 mm de comprimento, corpo Ø 176 mm, altura 188 mm, bocal Ø 123 mm, eixo a 115 mm da base", p],
td500: ["Soler & Palau", "TD-MIXVENT TD-500/150", "295 mm de comprimento, corpo Ø 200 mm, altura 212 mm, bocal Ø 147 mm, eixo a 127 mm da base", p],
boc100: ["Soler & Palau", "BOC-100", "bocal Ø 100 mm, aba Ø 137 mm, 47 mm de altura", p], perw: ["Soler & Palau", "PER-100 W", "123 × 123 mm, 12 mm de espessura, passagem Ø 98 mm", p],
itc150: ["ITC Exaustores", "Grade com aletas móveis, 150 mm", "duto de 150 mm, aletas que fecham sozinhas, ABS com proteção UV; a medida de fora não está na ficha: conferir", r + "grade-com-aletas-moveis/139143"],
ags: ["TROX", "AGS-T", "grelha de porta de alumínio com contramoldura, lâminas fixas em V; área livre da tabela do fabricante", "https://cdn.trox.de/public/bc2b876dd0924db4/40e8ff3276726da5bbefe5aaafec5ce0/c1001_ah_vat.pdf"]
};
var u = [277.96, "ORSE-SE 05/2026, código 11148 (exaustor para banheiro Ventokit C 80 A ou similar, fornecido e instalado)"], v = [175.36, "SEINFRA-CE tabela 028.1, código C3873 (grelha de alumínio até 0,25 m², fornecida e montada)"];
var w = [
d("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI: o maior preço público lido (provisório). A SINAPI de MG 06/2026 não tem exaustor"), d("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), d("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
d("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), d("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"), d("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório"),
d("Medida_fonte", "texto", g, "Catálogo e preço", "De onde vieram as medidas"), d("Medida_pendente", "simnao", false, "Catálogo e preço", "Medida sem fonte lida: conferir antes de executar"),
d("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), d("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), d("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha")
];
var x = [
d("Vazao_127", "numero", 0, "Ventilação", "Vazão da ficha em 127 V, 60 Hz (m³/h); 0 = a ficha não traz"), d("Vazao_220", "numero", 0, "Ventilação", "Vazão da ficha em 220 V, 60 Hz (m³/h); 0 = a ficha não traz"), d("Vazao_condicao", "texto", "boca livre: com duto a vazão cai, conferir na curva do fabricante", "Ventilação", "Em que condição a vazão foi medida"),
d("Ruido_dBA", "numero", 0, "Ventilação", "Ruído da ficha em 127 V (dB(A)); 0 = a ficha não traz"), d("Potencia_W", "numero", 0, "Elétrica", "Potência em 127 V (W)"), d("Tensao_V", "texto", "127", "Elétrica", "Tensão do aparelho", "instancia"),
d("Temporizador", "texto", "", "Elétrica", "Regulagem do atraso para desligar"), d("Acionamento", "texto", "com a luz do banheiro", "Elétrica", "Como liga: com a luz, com a luz e desligando depois, ou sempre ligado", "instancia"), d("Peso_kg", "numero", 0, "Propriedades físicas", "Peso da peça (kg); 0 = a ficha não traz"),
d("Vazao_exigida", "numero", 0, "Ventilação", "Vazão exigida no cômodo (m³/h), calculada", "instancia")
];
function y(N, O) { return d("Altura_montagem", "comprimento", N, "Restrições", O, "instancia"); }
function z(N, O, P, Q, R, S) {
var T = Q && t[Q[0]]; if (T) { P.Fabricante = T[0]; P.Modelo = T[1]; P.Link_ficha = T[3]; }
P.Medida_fonte = T ? T[0] + " " + T[1] + ": " + T[2] : g; P.Medida_pendente = !T || !!Q[1];
if (R) { P.Preco_unitario = R[0]; P.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + R[1]; P.Data_preco = e; P.Peca_catalogo = "EXA-" + N.toUpperCase(); P.Preco_provisorio = true; P.Motivo_preco = S || "sem composição SINAPI com preço: cotar com o fornecedor"; }
return { id: N, nome: O, valores: P };
}
function A(N) {
var O = c.def({ id: N.id, nome: N.nome, categoria: "equipamento", descricao: N.descricao, semOrigem: true, centro: N.centro, parametros: N.parametros.concat(w), tipos: N.tipos, gerar: N.gerar });
O.descricao = N.descricao; O.disciplina = "climatizacao"; delete O.previa;
O.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: N.quant || N.nome };
if (N.conectores) O.conectores = N.conectores; if (N.avisos) O.avisos = N.avisos; f.push(N.id); return O;
}
var B = " Origem no piso, na face da parede; a frente aponta para dentro do cômodo.", C = " Origem no piso, embaixo do centro da peça.";
function D(N, O, P) {
return {
chapa: function (Q, R, S, T, U, V, W, X) { if (O) N.caixaR(Q, R, P - W, S, T, W - V, U, X, { k: 3 }); else N.caixaR(Q, R, P + S - U / 2, (V + W) / 2, T, U, W - V, X, { k: 3 }); },
disco: function (Q, R, S, T, U, V, W) { if (O) N.cil(Q, R, P - V, S, T, V - U, { seg: W || 36 }); else N.cilH(Q, R, P + S, (U + V) / 2, T, V - U, "z", { seg: W || 36 }); },
cupula: function (Q, R, S, T) { if (O) N.elipsoide(Q, 0, P - T, 0, R, S, R, { seg: 32 }); else N.elipsoide(Q, 0, P, T, R, R, S, { seg: 32 }); }
};
}
function E(N, O, P, Q) {
var R = o(O.Altura_montagem, 2.3), S = D(N, P, R), T = O.Face, U = O.Saliencia, V = O.Bocal_diametro / 2, W = O.Bocal_comprimento, X;
S.disco(h, 0, 0, V, -W, 0.002); S.disco(i, 0, 0, V - 0.004, -W - 0.0006, -W + 0.002);
S.chapa(h, 0, 0, 2 * V - 0.012, 0.0022, -W - 0.0022, -W, 0.0008); S.chapa(h, 0, 0, 0.0022, 2 * V - 0.012, -W - 0.0022, -W, 0.0008);
if (Q === "silent") {
S.chapa(h, 0, 0, T, T, 0, U * 0.42, 0.005); S.chapa(i, 0, 0, T - 0.016, T - 0.016, U * 0.4, U * 0.66, 0.002); S.chapa(h, 0, 0, T - 0.006, T - 0.006, U * 0.64, U, 0.005);
[-1, 1].forEach(function (ca) { [-1, 1].forEach(function (da) { S.chapa(h, ca * (T / 2 - 0.02), da * (T / 2 - 0.02), 0.012, 0.012, U * 0.38, U * 0.68, 0.002); }); });
S.disco("equipamento verde", T / 2 - 0.022, -T / 2 + 0.018, 0.0024, U - 0.001, U + 0.0008, 14); S.chapa("plástico", -T / 2 + 0.034, -T / 2 + 0.018, 0.026, 0.004, U - 0.001, U + 0.0004, 0.0004);
return;
}
var Y = 0.0145, Z = T - 2 * Y, _ = Math.round(Z / 0.017); S.chapa(i, 0, 0, Z + 0.004, Z + 0.004, 0.0005, 0.002, 0.0005);
[-1, 1].forEach(function (ca) { S.chapa(h, ca * (T - Y) / 2, 0, Y, T, 0, U, 0.004); S.chapa(h, 0, ca * (T - Y) / 2, T, Y, 0, U, 0.004); });
if (Q === "luz") {
var $ = T * 0.36; S.chapa(h, 0, 0, Z, Z, 0.002, U * 0.5, 0.002); [0.0, 1].forEach(function (ca) { for (X = 0; X < 9; X++) { var da = -Z / 2 + (X + 0.5) * Z / 9; S.chapa(i, ca ? da : (da < 0 ? -1 : 1) * (Z / 2 - 0.007), ca ? (X % 2 ? 1 : -1) * (Z / 2 - 0.007) : da, ca ? Z / 9 - 0.005 : 0.007, ca ? 0.007 : Z / 9 - 0.005, U * 0.48, U * 0.53, 0.0006); } });
S.disco(m, 0, 0, $ + 0.003, U * 0.45, U * 1.0, 40); S.cupula(l, $, O.Altura_vidro, U * 0.9); return;
}
S.disco("plástico", 0, 0, 0.017, 0.001, U * 0.35, 20); for (X = 0; X < 5; X++) { var aa = X * Math.PI * 2 / 5; for (var ba = 1; ba <= 3; ba++) S.disco("plástico", Math.cos(aa + ba * 0.13) * (0.012 + ba * 0.0095), Math.sin(aa + ba * 0.13) * (0.012 + ba * 0.0095), 0.0075 + ba * 0.0008, 0.0022, 0.0042, 14); }
for (X = 0; X < _; X++) S.chapa(h, 0, -Z / 2 + (X + 0.5) * Z / _, Z, Z / _ * 0.55, U * 0.4, U * 0.86, 0.0016);
}
var F = [d("Face", "comprimento", 0.158, "Dimensões", "Lado da frente quadrada"), d("Saliencia", "comprimento", 0.0247, "Dimensões", "Quanto a frente sai da parede ou do forro"), d("Bocal_diametro", "comprimento", 0.0989, "Dimensões", "Diâmetro do bocal"), d("Bocal_comprimento", "comprimento", 0.0846, "Dimensões", "Quanto o bocal entra"), d("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa no bocal (mm)")];
function G(N, O, P, Q, R, S, T, U, V, W, X) { return { Face: N, Saliencia: Math.round((O - P) * 1e4) / 1e4, Bocal_diametro: Q, Bocal_comprimento: P, Duto_mm: R, Vazao_127: S, Vazao_220: T, Ruido_dBA: U, Potencia_W: V, Peso_kg: W, Temporizador: X ? "1 a 30 minutos" : "" }; }
function H() {
return [z("silent-100", "S&P SILENT-100, 90 m³/h em 127 V", G(0.158, 0.1093, 0.0846, 0.0989, 100, 90, 75, 34, 8, 0.57), ["s100"], u), z("silent-100-tempo", "S&P SILENT-100 com temporizador, 90 m³/h", G(0.158, 0.1093, 0.0846, 0.0989, 100, 90, 75, 34, 8, 0.57, true), ["s100t"], u),
z("itc-100", "ITC 100, 98 m³/h", { Face: 0.17, Saliencia: 0.02, Bocal_diametro: 0.098, Bocal_comprimento: 0.08, Duto_mm: 100, Vazao_127: 98, Vazao_220: 98, Potencia_W: 16, Estilo: "grade" }, ["itc100", true], u),
z("silent-200", "S&P SILENT-200, 180 m³/h em 127 V", G(0.18, 0.119, 0.089, 0.118, 125, 180, 145, 46, 20, 0.77), ["s200"], u), z("silent-200-tempo", "S&P SILENT-200 com temporizador, 180 m³/h", G(0.18, 0.119, 0.089, 0.118, 125, 180, 145, 46, 20, 0.77, true), ["s200t"], u),
z("silent-300", "S&P SILENT-300 PLUS, 330 m³/h em 127 V", G(0.214, 0.1488, 0.1133, 0.1465, 150, 330, 340, 48, 21, 1.25), ["s300"], u)];
}
var I = d("Estilo", "texto", "silent", "Dimensões", "Frente: tampa lisa (silent) ou grade com aletas (grade)");
function J(N) { return { id: "ar", nome: "Saída de ar", sistema: "ar", dn: "Duto_mm", x: "0", y: N, z: "0", papel: "saida", dir: { x: 0, y: 1, z: 0 }, opcional: true, origemPos: "desenho", aConferir: "o bocal da ficha" }; }
function K(N, O) { return { id: "forca", nome: "Força", sistema: "eletrica", dn: "20", x: "0.05", y: N, z: O, papel: "entrada", dir: O === "0" ? { x: 0, y: 1, z: 0 } : { x: 0, y: 0, z: -1 }, opcional: true, origemPos: "desenho", aConferir: "entrada do cabo: conferir no manual do modelo comprado" }; }
A({ id: "exa-parede", nome: "Exaustor de banheiro, na parede", parametros: F.concat([I, y(2.3, "Do piso ao centro do aparelho")], x), tipos: H(), quant: "Exaustor de banheiro para parede",
descricao: "Exaustor axial na parede externa: o ar sai direto pela fachada, pela luva que atravessa a parede. Ligação com a luz do banheiro." + B, conectores: [K("Altura_montagem", "0 - 0.002")], gerar: function (N, O) { E(N, O, false, O.Estilo === "grade" ? "grade" : "silent"); } });
A({ id: "exa-teto", nome: "Exaustor de banheiro, no forro", centro: true, parametros: F.concat([I, y(2.4, "Do piso ao forro (a face do forro)")], x), tipos: H(), quant: "Exaustor de banheiro para forro",
descricao: "Exaustor axial encaixado no forro, ligado por duto à fachada, à cobertura ou ao shaft. O fabricante indica duto curto." + C, conectores: [J("Altura_montagem + Bocal_comprimento"), K("Altura_montagem + 0.03", "0")], gerar: function (N, O) { E(N, O, true, O.Estilo === "grade" ? "grade" : "silent"); } });
A({ id: "exa-luminaria", nome: "Exaustor de forro com luminária", centro: true, parametros: F.concat([d("Altura_vidro", "comprimento", 0.045, "Dimensões", "Altura do vidro da luminária"), y(2.4, "Do piso ao forro (a face do forro)")], x), quant: "Exaustor de banheiro com luminária",
tipos: [z("itc-lux", "ITC Lux, 98 m³/h, com luminária", { Face: 0.17, Saliencia: 0.02, Bocal_diametro: 0.098, Bocal_comprimento: 0.08, Duto_mm: 100, Vazao_127: 98, Vazao_220: 98, Potencia_W: 16 }, ["itclux", true], u, "preço de exaustor sem luminária: cotar com o fornecedor")],
descricao: "Exaustor de forro com luminária para duas lâmpadas no mesmo aparelho." + C, conectores: [J("Altura_montagem + Bocal_comprimento"), K("Altura_montagem + 0.03", "0")], gerar: function (N, O) { E(N, O, true, "luz"); } });
A({ id: "exa-linha", nome: "Exaustor em linha, dentro do forro", centro: true, quant: "Exaustor helicocentrífugo em linha",
parametros: [d("Comprimento", "comprimento", 0.303, "Dimensões", "De bocal a bocal"), d("Corpo_diametro", "comprimento", 0.176, "Dimensões", "Diâmetro do corpo"), d("Altura", "comprimento", 0.188, "Dimensões", "Altura com a caixa de ligação"), d("Bocal_diametro", "comprimento", 0.097, "Dimensões", "Diâmetro do bocal"), d("Eixo_base", "comprimento", 0.115, "Dimensões", "Do eixo à base de fixação"), d("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa no bocal (mm)"), y(2.55, "Do piso ao eixo do aparelho")].concat(x),
tipos: [z("td-250", "S&P TD-250/100, 260 m³/h", { Vazao_127: 260, Ruido_dBA: 36, Potencia_W: 37, Peso_kg: 2 }, ["td250"]), z("td-350", "S&P TD-350/125, 380 m³/h", { Bocal_diametro: 0.123, Duto_mm: 125, Vazao_127: 380, Ruido_dBA: 34, Potencia_W: 43, Peso_kg: 2 }, ["td350"]),
z("td-500", "S&P TD-500/150, 580 m³/h", { Comprimento: 0.295, Corpo_diametro: 0.2, Altura: 0.212, Bocal_diametro: 0.147, Eixo_base: 0.127, Duto_mm: 150, Vazao_127: 580, Ruido_dBA: 39, Potencia_W: 70, Peso_kg: 2.7 }, ["td500"])],
descricao: "Exaustor helicocentrífugo instalado no meio do duto, dentro do forro: vence duto comprido e deixa o ruído longe do banheiro." + C, avisos: ["Sem preço público lido para o exaustor em linha: cotar com o fornecedor."],
conectores: [{ id: "entrada", nome: "Entrada de ar", sistema: "ar", dn: "Duto_mm", x: "0 - Comprimento / 2", y: "Altura_montagem", z: "0", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, opcional: true, origemPos: "desenho" }, { id: "saida", nome: "Saída de ar", sistema: "ar", dn: "Duto_mm", x: "Comprimento / 2", y: "Altura_montagem", z: "0", papel: "saida", dir: { x: 1, y: 0, z: 0 }, opcional: true, origemPos: "desenho" }],
gerar: function (N, O) {
var P = o(O.Altura_montagem, 2.55), Q = O.Comprimento, R = O.Corpo_diametro / 2, S = O.Bocal_diametro / 2, T = O.Eixo_base, U = 0.045, V = 0.05, W = Q / 2 - U - V;
[-1, 1].forEach(function (X) { N.cilH(h, X * (Q / 2 - U / 2), P, 0, S, U, "x", { seg: 32 }); N.cilH(i, X * (Q / 2 - 0.0002), P, 0, S - 0.004, 0.001, "x", { seg: 32 }); [0.012, 0.026].forEach(function (Y) { N.cilH("plástico", X * (Q / 2 - Y), P, 0, S + 0.0012, 0.003, "x", { seg: 32 }); });
N.cilH(h, X * (W + V / 2), P, 0, X > 0 ? S + 0.004 : R, V, "x", { seg: 36, r2: X > 0 ? R : S + 0.004 }); N.cilH(m, X * W, P, 0, R + 0.003, 0.012, "x", { seg: 36 }); });
N.cilH(h, 0, P, 0, R, 2 * W, "x", { seg: 40 }); N.caixaR(h, 0, P + R - 0.012, 0, 0.09, Math.max(0.03, O.Altura - T - R + 0.012), 0.08, 0.004, { k: 2 }); N.cil(i, 0.052, P + R + 0.004, 0, 0.007, 0.012, { seg: 14, rotZ: 90 });
N.caixaR(h, 0, P + T - 0.006, 0, 0.12, 0.006, 0.11, 0.002, { k: 1 }); [-1, 1].forEach(function (X) { N.caixaR(h, 0, P + R * 0.6, X * 0.047, 0.1, T - R * 0.6 - 0.002, 0.006, 0.002, { k: 1 }); });
} });
A({ id: "exa-boca", nome: "Boca de exaustão regulável, no forro", centro: true, quant: "Boca de exaustão regulável", parametros: [d("Aba", "comprimento", 0.137, "Dimensões", "Diâmetro da aba"), d("Bocal_diametro", "comprimento", 0.1, "Dimensões", "Diâmetro do bocal"), d("Altura", "comprimento", 0.047, "Dimensões", "Altura do bocal"), d("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa (mm)"), y(2.4, "Do piso ao forro")],
tipos: [z("boc-100", "S&P BOC-100", {}, ["boc100"])], descricao: "Boca redonda no forro, com disco que regula a passagem. É por onde o ar entra quando o exaustor fica em linha." + C, conectores: [J("Altura_montagem + Altura")],
gerar: function (N, O) { var P = o(O.Altura_montagem, 2.4), Q = O.Aba / 2, R = O.Bocal_diametro / 2; N.cil(h, 0, P, 0, R, O.Altura, { seg: 36 }); N.cil(h, 0, P - 0.006, 0, Q - 0.006, 0.006, { seg: 40, r2: Q }); N.cil(i, 0, P - 0.0066, 0, R - 0.003, 0.001, { seg: 36 }); N.cil(h, 0, P - 0.02, 0, R * 0.62, 0.005, { seg: 36, r2: R * 0.74 }); N.cil(h, 0, P - 0.0205, 0, R * 0.56, 0.0008, { seg: 36, r2: R * 0.62 }); N.cil(m, 0, P - 0.016, 0, 0.004, 0.016, { seg: 14 }); } });
A({ id: "exa-veneziana", nome: "Veneziana autofechante", quant: "Veneziana autofechante para exaustor", parametros: [d("Lado", "comprimento", 0.123, "Dimensões", "Lado da moldura"), d("Espessura", "comprimento", 0.012, "Dimensões", "Quanto sai da parede"), d("Passagem", "comprimento", 0.098, "Dimensões", "Diâmetro da passagem"), d("Duto_mm", "numero", 100, "Dimensões", "Duto que encaixa (mm)"), d("Luva", "comprimento", 0, "Dimensões", "Comprimento da luva que atravessa a parede", "instancia"), y(2.5, "Do piso ao centro")],
tipos: [z("per-100", "S&P PER-100 W, duto de 100 mm", {}, ["perw"]), z("itc-150", "ITC com aletas móveis, duto de 150 mm", { Lado: 0.19, Passagem: 0.148, Duto_mm: 150, Espessura: 0.018 }, ["itc150", true]), z("125", "Duto de 125 mm", { Lado: 0.155, Passagem: 0.123, Duto_mm: 125, Espessura: 0.015 }, null)],
descricao: "Terminal do lado de fora: as aletas abrem com o ar do exaustor e fecham sozinhas quando ele para, sem deixar entrar vento, chuva e bicho. Leva a luva que atravessa a parede. Origem no piso, na face de FORA da parede; a frente aponta para fora.",
gerar: function (N, O) {
var P = o(O.Altura_montagem, 2.5), Q = O.Lado, R = O.Espessura, S = O.Passagem / 2, T = (Q - 2 * S) / 2, U = o(O.Luva, 0), V = 4, W;
N.caixaR(h, 0, P - Q / 2, 0.0015, Q, Q, 0.003, 0.001, { k: 1 }); [-1, 1].forEach(function (Z) { N.caixaR(h, Z * (Q - T) / 2, P - Q / 2, R / 2, T, Q, R, 0.003, { k: 2 }); N.caixaR(h, 0, P + Z * (Q - T) / 2 - T / 2, R / 2, Q, T, R, 0.003, { k: 2 }); });
var X = Q - 2 * T, Y = X / V; for (W = 0; W < V; W++) { N.caixaR(h, 0, P - X / 2 + W * Y, R * 0.55 + 0.001, X - 0.003, Y - 0.0012, 0.0035, 0.0012, { k: 1 }); N.caixaR(h, 0, P - X / 2 + W * Y, R * 0.55 + 0.004, X - 0.003, 0.005, 0.005, 0.0015, { k: 1 }); }
if (U > 0.01) N.cilH("plástico", 0, P, -U / 2, S, U, "z", { seg: 32 });
} });
A({ id: "exa-chapeu", nome: "Terminal de exaustão na cobertura", centro: true, quant: "Terminal de exaustão com chapéu", parametros: [d("Diametro", "comprimento", 0.1, "Dimensões", "Diâmetro do duto"), d("Altura", "comprimento", 0.35, "Dimensões", "Do telhado ou da laje ao chapéu"), d("Duto_mm", "numero", 100, "Dimensões", "Duto (mm)")],
tipos: [z("100", "Duto de 100 mm", {}, null), z("125", "Duto de 125 mm", { Diametro: 0.125, Duto_mm: 125 }, null), z("150", "Duto de 150 mm", { Diametro: 0.15, Duto_mm: 150 }, null)],
descricao: "Terminal com chapéu contra chuva e tela contra inseto, em cima do telhado ou da laje, com a gola de vedação. Origem no centro, na face de cima da cobertura.", avisos: ["Medidas do terminal sem ficha lida: conferir."],
gerar: function (N, O) { var P = O.Diametro / 2, Q = O.Altura, R; N.cil(j, 0, 0, 0, P * 2.1, 0.004, { seg: 32 }); N.cil(j, 0, 0.004, 0, P * 1.35, 0.06, { seg: 32, r2: P * 1.04 }); N.cil(j, 0, 0, 0, P, Q - 0.07, { seg: 32 }); N.cil(i, 0, Q - 0.07, 0, P * 0.96, 0.05, { seg: 24 }); for (R = 0; R < 4; R++) { var S = R * Math.PI / 2 + 0.4; N.caixa(j, Math.cos(S) * P * 0.98, Q - 0.09, Math.sin(S) * P * 0.98, 0.012, 0.08, 0.012); } N.cil(j, 0, Q - 0.02, 0, P * 1.75, 0.075, { seg: 32, r2: 0.004 }); N.cil(j, 0, Q - 0.026, 0, P * 1.75, 0.006, { seg: 32 }); } });
var L = [[325, 125, 110], [425, 125, 145], [325, 165, 155], [525, 125, 180], [425, 165, 207], [325, 225, 240], [525, 165, 259], [425, 225, 320], [525, 225, 400]];
A({ id: "exa-grelha-porta", nome: "Grelha de passagem de ar na porta", centro: true, quant: "Grelha de porta de alumínio", parametros: [d("Largura", "comprimento", 0.325, "Dimensões", "Largura"), d("Altura", "comprimento", 0.165, "Dimensões", "Altura"), d("Area_livre_cm2", "numero", 155, "Ventilação", "Área livre da tabela do fabricante (cm²)"), d("Espessura_porta", "comprimento", 0.035, "Dimensões", "Espessura da folha da porta", "instancia"), y(0.2, "Do piso à borda de baixo da grelha")],
tipos: L.map(function (N) { return z("ags-" + N[0] + "x" + N[1], "TROX AGS-T " + N[0] + " × " + N[1] + " mm, " + N[2] + " cm² livres", { Largura: N[0] / 1000, Altura: N[1] / 1000, Area_livre_cm2: N[2] }, ["ags"], v, "preço de grelha de alumínio até 0,25 m²: cotar a grelha de porta"); }),
descricao: "Grelha de alumínio com lâminas em V na parte de baixo da porta: deixa o ar entrar quando o exaustor liga, sem dar visão. Origem no piso, no meio da espessura da porta.",
gerar: function (N, O) {
var P = o(O.Altura_montagem, 0.2), Q = O.Largura, R = O.Altura, S = O.Espessura_porta, T = 0.018, U = Math.max(4, Math.round((R - 2 * T) / 0.0165)), V = (R - 2 * T) / U, W;
[-1, 1].forEach(function (Y) { var Z = Y * (S / 2 + 0.002); [-1, 1].forEach(function (_) { N.caixaR(k, _ * (Q - T) / 2, P, Z, T, R, 0.004, 0.0015, { k: 1 }); N.caixaR(k, 0, P + (_ > 0 ? R - T : 0), Z, Q, T, 0.004, 0.0015, { k: 1 }); }); });
for (W = 0; W < U; W++) { var X = P + T + W * V; N.caixa(k, 0, X + V * 0.5, 0, Q - 2 * T, 0.0016, S * 0.24); [-1, 1].forEach(function (Y) { N.caixa(k, 0, X + V * 0.25, Y * S * 0.2, Q - 2 * T, 0.0016 + V * 0.28, S * 0.18); N.caixa(k, 0, X, Y * S * 0.4, Q - 2 * T, 0.0016 + V * 0.28, S * 0.2); }); }
} });
c.registrar();
var M = { IDS: f, FICHA: t, AGS: L, MATERIAIS: n, DATA_PRECO: e };
a.FamiliasExaust = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
