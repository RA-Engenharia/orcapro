/*RA:4f7583a38589f5d12531910f5dcaab12:29649b874dae5064d3d0167f0f735148*/
(function (a) {
"use strict";
function b(A, B) {
if (a[A]) return a[A];
if (typeof require === "function") { try { return require(B); } catch (C) {} }
return null;
}
function c(A, B) { if (A == null || A === "") return B; var C = Number(A); return isFinite(C) ? C : B; }
function d(A) { return Math.round(A * 1000) / 1000; }
function e(A) { return Math.round(A * 10000) / 10000; }
function f(A) { return A == null ? A : JSON.parse(JSON.stringify(A)); }
function g() { return b("Blocos", "./blocos.js"); }
var h = 0.010;
var i = {
SINAPI: { doc: "SINAPI — Caixa: insumos e composições MG 06/2026, não desonerado (base local data/sinapi-MG-2026-06.json e data/sinapi-MG-analitico.json)",
url: "https://www.caixa.gov.br/poder-publico/modernizacao-gestao/sinapi/Paginas/default.aspx" },
NBR15270: { doc: "ABNT NBR 15270-1:2023 — Componentes cerâmicos — Blocos e tijolos para alvenaria — Parte 1: Requisitos (publicada em 14/12/2023, cancelou a 2017; valores conferidos no texto em 21/10/2026 — Tabela 2 paredes e resistência, Tabelas 3 e 4 dimensões nominais, itens 5.1 tolerâncias e 5.2 espessuras)",
exemplarLicenciado: false,
url: "https://www.normas.com.br/visualizar/abnt-nbr-nm/24627/abnt-nbr15270-1-componentes-ceramicos-blocos-e-tijolos-para-alvenaria-parte-1-requisitos",
secundaria: { doc: "SUDECAP/PBH — Caderno de encargos cap. 7 (29/08/2024), Tabelas 2 e 4 (NBR 15270-1:2017, edição anterior — a primária 2023 já foi conferida)",
url: "https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/obras-e-infraestrutura/cap07-24-08-29_0.pdf" },
nota: "a NBR 7170 (tijolo maciço) foi cancelada em 11/2017 e incorporada à 15270 (CBIC). 15270-1:2023, item 5.1: tolerância de largura, altura e comprimento VED/BFS ± 5,0 mm individual e ± 3,0 mm na média, EST ± 3,0 mm individual; itens 5.3 e 5.4: esquadro e planeza ≤ 3,0 mm" },
NBR6136: { doc: "ABNT NBR 6136-1:2026 — Blocos vazados de concreto para alvenaria — Parte 1: Requisitos (1ª edição, 27/02/2026; cancela e substitui a NBR 6136:2016; a Parte 2 é de métodos de ensaio; valores conferidos no texto em 21/10/2026 — Tabela 1 classes, Tabela 2 dimensões nominais, Tabela 3 tolerâncias, Tabela 4 paredes, Tabela 6 resistência e pavimentos)",
exemplarLicenciado: false,
url: "https://normas.com.br/visualizar/abnt-nbr-nm/14326/abnt-nbr6136-1-blocos-vazados-de-concreto-para-alvenaria-parte-1-requisitos",
secundaria: { doc: "SUDECAP/PBH cap. 7, Tabelas 3 e 6 (NBR 6136:2016, edição anterior — a primária 2026 já foi conferida)",
url: "https://prefeitura.pbh.gov.br/sites/default/files/estrutura-de-governo/obras-e-infraestrutura/cap07-24-08-29_0.pdf" },
nota: "classes (6136-1:2026, Tabela 1): A fbk ≥ 8,0 MPa; B 4,0 ≤ fbk ≤ 6,0 MPa (a Tabela 6 ainda subclassifica amostras B de 6 a 7,9 MPa — texto da norma, conferir); C fbk ≥ 3,0 MPa. Tolerâncias (Tabela 3): largura ± 2,0 mm, altura e comprimento ± 3,0 mm, espessura de parede − 1,0 mm" },
NBR16868: { doc: "ABNT NBR 16868-1:2020 — Alvenaria estrutural — Parte 1: Projeto (substitui NBR 15961 e NBR 15812)", url: "https://www.abntcatalogo.com.br/" },
NBR8545: { doc: "ABNT NBR 8545:1984 — Execução de alvenaria sem função estrutural de tijolos e blocos cerâmicos — verga/contraverga 20 cm de cada lado (via js/alvenaria.js)", url: "https://www.abntcatalogo.com.br/" },
BLOCOS_JS: { doc: "js/blocos.js — família e peso de referência do bloco de concreto (compilação de 6 fabricantes: Tatu, Pavibloco, JB, Original, ArtBlocos, Portital; regra R1–R5 no cabeçalho)", url: null }
};
var j = {
ceramico_vedacao: { ext: 0.007, septo: 0.006, fonte: "NBR 15270-1:2023 Tabela 2 — parede externa ≥ 7 mm (VED15, vazados horizontais; VED40 e EST de vazados verticais: externa ≥ 7 e interna ≥ 6 mm). Septo de 6 mm: a norma vigente NÃO traz mínimo de septo para o VED15 (só a soma das paredes de um corte ≥ 20 mm, item 5.2) — 6 mm é o padrão de geometria, conferir a ficha do fornecedor" },
ceramico_estrutural: { ext: 0.0121, septo: 0.0127, fonte: "FAD 003 (PBQP-H) Tabela 1 — 14×19×29 medido: paredes 12,1 mm, septos 12,7 mm (NBR 15270-1:2023 Tabela 2, EST de vazados verticais: externa ≥ 7 e interna ≥ 6 mm nas classes EST40 a EST80; ≥ 8 e ≥ 7 mm de EST100 a EST140 — leitura do texto extraído da tabela, conferir)" },
concreto_AB: { ext: 0.025, septo: 0.025, fonte: "NBR 6136-1:2026 Tabela 4 — classes A e B, 140 × 390 e 140 × 290: parede longitudinal e transversal ≥ 25 mm (o mesmo mínimo que o js/blocos.js usa na regra R3b)" },
concreto_M20: { ext: 0.032, septo: 0.025, fonte: "NBR 6136-1:2026 Tabela 4 — classes A e B, 190 × 390: parede longitudinal ≥ 32 mm, transversal ≥ 25 mm" },
concreto_C: { ext: 0.018, septo: 0.018, fonte: "NBR 6136-1:2026 Tabela 4 — classe C (vedação) de 90 a 190 mm de largura: paredes ≥ 18 mm (a de 65 mm pede 15 mm)" }
};
function k(A) { return A; }
var l = {
P115: ["Pauluzzi — bloco cerâmico 11,5 cm (4 MPa)", "https://pauluzzi.com.br/produtos/bloco-115cm-4-mpa/", "Pauluzzi"],
P14: ["Pauluzzi — bloco cerâmico estrutural 14 cm (7 MPa)", "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/", "Pauluzzi"],
P19: ["Pauluzzi — bloco cerâmico estrutural 19 cm (7 MPa)", "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-19cm-7-mpa/", "Pauluzzi"],
GR: ["Cerâmica Gresca — catálogo Linha Estrutural", "https://gresca.com.br/wp-content/uploads/2025/12/Linha_estrutural_GRESCA.pdf", "Gresca"],
SE: ["Selecta Blocos — Catálogo de Produtos, outubro/2026", "https://selectablocos.com.br/wp-content/uploads/2026/10/Catalogo-Selecta-OUTUBRO-2026-oficial.pdf", "Selecta"],
CI: ["Cerâmica City — família 11,5", "https://www.ceramicacity.com.br/familia11-5", "Cerâmica City"],
MB: ["Multibloco — blocos de concreto estruturais (NBR 6136)", "http://www.multibloco.com.br/produtos/lista.asp?grupo=6", "Multibloco"],
MBC: ["Multibloco — canaletas de concreto estruturais (NBR 6136)", "http://www.multibloco.com.br/produtos/lista.asp?grupo=11", "Multibloco"],
AR: ["Artefatos de Concreto — bloco estrutural família 11,5 (peso estimado)", "https://artefatosdeconcreto.org.br/produto/bloco-de-concreto-estrutural-familia-115/", "Artefatos de Concreto"],
MU: ["Muralha Blocos — blocos de concreto (AECweb)", "https://www.aecweb.com.br/produto/blocos-de-concreto-muralha-blocos/23356", "Muralha Blocos"],
TA: ["Tatu — FT-ENG-05 Linha de blocos (rev. 03, 13/06/2025)", "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf", "Tatu"]
};
function m(A, B, C, D, E, F, G, H, I, J, K) {
var L = { id: A, grupo: B, nome: C, l: D, a: E, c: F, papel: G, familia: H, sinapi: null,
furos: null, parede: B === "concreto" ? "concreto_C" : "ceramico_estrutural" };
L.fontes = J.map(function (O) { return { doc: l[O[0]][0], item: O[1], url: l[O[0]][1] }; });
var M = ["sem insumo SINAPI: medida da ficha do fabricante — conferir com o fornecedor"];
if (I != null) L.massa = { kg: I, fonte: l[J[0][0]][2], metodo: "publicado" };
else M.push("massa não publicada na ficha aberta");
for (var N in K) if (Object.prototype.hasOwnProperty.call(K, N)) L[N] = K[N];
if (K && K.sinapi) M.shift();
L.conferir = M.concat((K && K.conferir) || []);
if (!L.conferir.length) delete L.conferir;
return L;
}
var n = [
k({ id: "cv-4f-9x9x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 4 furos 9×9×19", l: 0.09, a: 0.09, c: 0.19, furos: { eixo: "x", nz: 2, ny: 2 }, parede: "ceramico_vedacao", sinapi: "7270" }),
k({ id: "cv-6f-9x14x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×19 (em pé)", l: 0.09, a: 0.14, c: 0.19, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "7267" }),
k({ id: "cv-6f-14x9x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×19 deitado (parede de 14)", l: 0.14, a: 0.09, c: 0.19, furos: { eixo: "x", nz: 3, ny: 2 }, parede: "ceramico_vedacao", sinapi: "7267", deitado: "cv-6f-9x14x19" }),
k({ id: "cv-6f-9x14x24", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×14×24", l: 0.09, a: 0.14, c: 0.24, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44458" }),
k({ id: "cv-6f-9x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 9×19×39", l: 0.09, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44457" }),
k({ id: "cv-6f-11x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 11,5×19×29", l: 0.115, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44460", massa: { kg: 3.61, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "11,5×19×29 = 3,61 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
k({ id: "cv-6f-11x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 6 furos 11,5×19×39", l: 0.115, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 2, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44461" }),
k({ id: "cv-8f-9x19x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 8 furos 9×19×19 (tijolo baiano)", l: 0.09, a: 0.19, c: 0.19, furos: { eixo: "x", nz: 2, ny: 4 }, sinapi: "7271", massa: { kg: 2.05, fonte: "FAD 47 (PBQP-H/IPT) Tabela 1 — massa seca 2.049 g", metodo: "publicado" }, parede: { ext: 0.006, septo: 0.006, fonte: "FAD 47 Tabela 1 — paredes 6 mm, septos 6 mm (amostra medida 88×187×189 mm; a parede externa de 6 mm fica ABAIXO do mínimo de 7 mm da NBR 15270-1:2023 Tabela 2 — conferir a ficha atual do fornecedor)" }, fontes: [{ doc: "FAD 47 — bloco cerâmico de vedação 9×19×19 (PBQP-H, ensaio IPT)", item: "Tabela 1 e Figura 1 (2 × 4 furos horizontais)", url: "https://pbqp-h.mdr.gov.br/wp-content/uploads/2021/09/FAD-47.pdf" }, { doc: "Cerâmica Auxiliadora — blocos de vedação", item: "9×19×19 = 1,85 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
k({ id: "cv-8f-9x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 8 furos 9×19×29", l: 0.09, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 2, ny: 4 }, parede: "ceramico_vedacao", sinapi: "7268", massa: { kg: 2.82, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "9×19×29 = 2,82 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
k({ id: "cv-8f-11x19x19", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 11,5×19×19 (furos na horizontal)", l: 0.115, a: 0.19, c: 0.19, furos: { eixo: "x", nz: 2, ny: 4 }, parede: "ceramico_vedacao", sinapi: "38783",
conferir: ["o insumo SINAPI 38783 não diz o número de furos: a grade 2×4 (8 furos) é a do 8 furos de 9 cm — conferir a ficha do fornecedor"] }),
k({ id: "cv-9f-11x14x24", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 11,5×14×24", l: 0.115, a: 0.14, c: 0.24, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44459", massa: { kg: 2.20, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "11,5×14×24 = 2,20 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
k({ id: "cv-9f-14x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44462", massa: { kg: 4.39, fonte: "Cerâmica Auxiliadora (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Auxiliadora — blocos de vedação", item: "14×19×29 = 4,39 kg", url: "https://www.aecweb.com.br/produto/blocos-de-vedacao-ceramica-auxiliadora/34391" }] }),
k({ id: "cv-9f-14x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44463" }),
k({ id: "cv-9f-19x19x29", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 19×19×29", l: 0.19, a: 0.19, c: 0.29, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44464" }),
k({ id: "cv-9f-19x19x39", grupo: "ceramico_vedacao", nome: "Bloco cerâmico 9 furos 19×19×39", l: 0.19, a: 0.19, c: 0.39, furos: { eixo: "x", nz: 3, ny: 3 }, parede: "ceramico_vedacao", sinapi: "44465" }),
k({ id: "cvv-9x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 9×19×39 (furos na vertical)", l: 0.09, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37592",
conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),
k({ id: "cvv-14x19x29", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 14×19×29 (furos na vertical)", l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 2, nx: 3 }, parede: "ceramico_vedacao", sinapi: "44468",
conferir: ["SINAPI não diz o número de furos: grade 2×3 representativa — conferir a ficha"] }),
k({ id: "cvv-14x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 14×19×39 (furos na vertical)", l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37593",
conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),
k({ id: "ce-14x19x29", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "34586", papel: "inteiro", familia: "ce-29", massa: { kg: 6.30, fonte: "Pauluzzi — bloco estrutural 14 cm 7 MPa", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "6,30 kg; 16,70 peças/m²", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }, { doc: "FAD 003 — bloco cerâmico estrutural 14×19×29 (PBQP-H)", item: "Tabela 1: paredes 12,1 mm, septos 12,7 mm", url: "https://pbqp-h.mdr.gov.br/wp-content/uploads/2021/09/FAD003-bloco-cer%C3%A2mico-estrutural-14x19x29-com-argamassa_18-12-vlimpa.pdf" }] }),
k({ id: "ce-14x19x14", grupo: "ceramico_estrutural", nome: "Meio bloco cerâmico estrutural 14×19×14", l: 0.14, a: 0.19, c: 0.14, furos: { eixo: "y", nz: 1, nx: 1 }, parede: "ceramico_estrutural", sinapi: "34788", papel: "meio", familia: "ce-29", massa: { kg: 3.20, fonte: "Pauluzzi — complementares", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "meio 14×19×14 = 3,20 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
k({ id: "ce-14x19x44", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural de amarração 14×19×44", l: 0.14, a: 0.19, c: 0.44, furos: { eixo: "y", nz: 1, nx: 3 }, parede: "ceramico_estrutural", sinapi: null, papel: "amarracao-t", familia: "ce-29",
conferir: ["sem insumo SINAPI: a peça de 44 (bloco e meio) é de catálogo de fabricante — conferir a ficha"], massa: { kg: 9.60, fonte: "Pauluzzi — complementares", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "bloco e meio 14×19×44 = 9,60 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
k({ id: "ce-can-14x19x29", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "34649", papel: "canaleta-u", familia: "ce-29", massa: { kg: 5.20, fonte: "Pauluzzi — canaleta (sem função estrutural, segundo a ficha)", metodo: "publicado" }, fontes: [{ doc: "Pauluzzi — bloco cerâmico estrutural 14 cm", item: "canaleta U 14×19×29 = 5,20 kg", url: "https://pauluzzi.com.br/blocos-ceramicos-estruturais/bloco-14cm-7-mpa/" }] }),
k({ id: "ce-14x19x39", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "34588", papel: "inteiro", familia: "ce-39", fontes: [{ doc: "Cerâmica City — família 14", item: "14×19×39 EST 100 e 120; canaleta 14×19×39; canaleta J", url: "https://www.ceramicacity.com.br/familia14" }] }),
k({ id: "ce-14x19x19", grupo: "ceramico_estrutural", nome: "Meio bloco cerâmico estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, furos: { eixo: "y", nz: 1, nx: 1 }, parede: "ceramico_estrutural", sinapi: "34781", papel: "meio", familia: "ce-39" }),
k({ id: "ce-14x19x34", grupo: "ceramico_estrutural", nome: "Bloco cerâmico estrutural de amarração 14×19×34", l: 0.14, a: 0.19, c: 0.34, furos: { eixo: "y", nz: 1, nx: 2 }, parede: "ceramico_estrutural", sinapi: "38603", papel: "amarracao-l", familia: "ce-39" }),
k({ id: "ce-can-14x19x39", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "34655", papel: "canaleta-u", familia: "ce-39" }),
k({ id: "ce-can-14x19x34", grupo: "ceramico_estrutural", nome: "Canaleta cerâmica estrutural 14×19×34", l: 0.14, a: 0.19, c: 0.34, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: null, papel: "canaleta-34", familia: "ce-39", conferir: ["peça indicada pelo responsável técnico: sem ficha de fabricante nem insumo SINAPI no catálogo — conferir com o fornecedor; sem ela, corta-se da canaleta de 39"] }),
k({ id: "ce-can-14x19x19", grupo: "ceramico_estrutural", nome: "Meia canaleta cerâmica estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, furos: null, canaleta: "U", parede: "ceramico_estrutural", sinapi: "38548", papel: "meia-canaleta", familia: "ce-39" }),
k({ id: "tm-5x10x20", grupo: "tijolo_macico", nome: "Tijolo cerâmico maciço comum 5×10×20", l: 0.10, a: 0.05, c: 0.20, furos: null, parede: null, sinapi: "7258",
nota: "SINAPI escreve 5 X 10 X 20 (L X A X C) e a composição 101159 diz ESPESSURA 10 CM: o tijolo vai deitado, 5 cm é a altura da fiada" }),
k({ id: "tm-ap-6x12x24", grupo: "tijolo_macico", nome: "Tijolo cerâmico maciço aparente 6×12×24", l: 0.12, a: 0.06, c: 0.24, furos: null, parede: null, sinapi: "7260" }),
k({ id: "tm-ap2f-6x10x20", grupo: "tijolo_macico", nome: "Tijolo maciço aparente 2 furos 6,5×10×20", l: 0.10, a: 0.065, c: 0.20, furos: { eixo: "y", nz: 1, nx: 2, d: 0.025 }, parede: null, sinapi: "7256" }),
k({ id: "tl-21f-5x11x23", grupo: "tijolo_macico", nome: "Tijolinho laminado 21 furos 5,5×11×23 (aparente)", l: 0.11, a: 0.055, c: 0.23, furos: { eixo: "y", nz: 3, nx: 7, d: 0.012 }, parede: null, sinapi: "34401",
nota: "os 21 furos são verticais (atravessam a face de assentamento): somem na junta, a face aparente é cheia", massa: { kg: 1.98, fonte: "Cerâmica Braúnas — bloco laminado (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Cerâmica Braúnas — bloco laminado", item: "5,5×11×23 = 1,98 kg; 75 peças/m²", url: "https://www.aecweb.com.br/produto/bloco-laminado/42314" }] }),
k({ id: "bc-ved-9x19x39", grupo: "concreto", nome: "Bloco de concreto de vedação 9×19×39 (classe C)", l: 0.09, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "650", papel: "inteiro", familia: "bc-M10-ved", massa: { kg: 7.80, fonte: "Bloco Morumbi — blocos 9 (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "vedação 7,8 kg", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),
k({ id: "bc-ved-9x19x19", grupo: "concreto", nome: "Meio bloco de concreto de vedação 9×19×19", l: 0.09, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34764", papel: "meio", familia: "bc-M10-ved", massa: { kg: 4.60, fonte: "Bloco Morumbi — blocos 9 (AECweb)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "meio 9×19×19 = 4,6 kg", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),
k({ id: "bc-ved-can-9x19x19", grupo: "concreto", nome: "Canaleta de concreto 9×19×19 (classe C)", l: 0.09, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "658", papel: "meia-canaleta", familia: "bc-M10-ved" }),
k({ id: "bc-ved-14x19x39", grupo: "concreto", nome: "Bloco de concreto de vedação 14×19×39 (classe C)", l: 0.14, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "651", papel: "inteiro", familia: "bc-M15-ved", massa: { kg: 9.70, fonte: "Bloco Morumbi — blocos 14 (vedação vazado)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "vedação vazado 9,7 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
k({ id: "bc-ved-14x19x19", grupo: "concreto", nome: "Meio bloco de concreto de vedação 14×19×19", l: 0.14, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34774", papel: "meio", familia: "bc-M15-ved", massa: { kg: 4.20, fonte: "Bloco Morumbi — blocos 14 (meio vedação)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "meio vedação 4,2 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
k({ id: "bc-ved-can-14x19x19", grupo: "concreto", nome: "Canaleta de concreto 14×19×19 (classe C)", l: 0.14, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "659", papel: "meia-canaleta", familia: "bc-M15-ved" }),
k({ id: "bc-ved-19x19x39", grupo: "concreto", nome: "Bloco de concreto de vedação 19×19×39 (classe C)", l: 0.19, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "654", papel: "inteiro", familia: "bc-M20-ved", massa: { kg: 11.60, fonte: "Bloco Morumbi — blocos 19 (vedação vazado)", metodo: "publicado" }, fontes: [{ doc: "Bloco Morumbi — blocos 19", item: "vazado 11,6 kg", url: "https://www.aecweb.com.br/produto/blocos-19/49116" }] }),
k({ id: "bc-ved-19x19x19", grupo: "concreto", nome: "Meio bloco de concreto de vedação 19×19×19", l: 0.19, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_C", sinapi: "34771", papel: "meio", familia: "bc-M20-ved" }),
k({ id: "bc-ved-can-19x19x19", grupo: "concreto", nome: "Canaleta de concreto 19×19×19 (classe C)", l: 0.19, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_C", sinapi: "660", papel: "meia-canaleta", familia: "bc-M20-ved" }),
k({ id: "bc-14x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_AB", sinapi: "25070", papel: "inteiro", familia: "bc-M15-39", blocos: "39-inteiro", fontes: [{ doc: "Tatu — FT-ENG-05 Linha de blocos", item: "desenho: 2 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "Bloco Morumbi — blocos 14", item: "estrutural 11,6 kg (o padrão é o do js/blocos.js)", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
k({ id: "bc-14x19x19", grupo: "concreto", nome: "Meio bloco de concreto estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_AB", sinapi: "38589", papel: "meio", familia: "bc-M15-39", blocos: "39-meio", fontes: [{ doc: "Tatu — FT-ENG-05", item: "meio bloco: 1 alvéolo", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "Bloco Morumbi — blocos 14", item: "meio estrutural 5,9 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
k({ id: "bc-14x19x34", grupo: "concreto", nome: "Bloco de amarração L 14×19×34", l: 0.14, a: 0.19, c: 0.34, alveolos: 2, parede: "concreto_AB", sinapi: "38591", papel: "amarracao-l", familia: "bc-M15-39", blocos: "39-amarr-l", fontes: [{ doc: "Tatu — FT-ENG-05", item: "14×34: 2 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }] }),
k({ id: "bc-14x19x54", grupo: "concreto", nome: "Bloco de amarração T 14×19×54", l: 0.14, a: 0.19, c: 0.54, alveolos: 3, parede: "concreto_AB", sinapi: null, papel: "amarracao-t", familia: "bc-M15-39", blocos: "39-amarr-t",
conferir: ["sem insumo SINAPI do 54: a composição 89470 conta o 34 e o meio bloco; o 54 é peça de fabricante (peso em js/blocos.js)"], fontes: [{ doc: "Tatu — FT-ENG-05", item: "54: 3 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }, { doc: "JB Blocos — família 14 classe A", item: "14×19×54 = 17 kg", url: "https://www.aecweb.com.br/produto/bloco-de-concreto-estrutural-familia-14-classe-a/47166" }] }),
k({ id: "bc-can-14x19x39", grupo: "concreto", nome: "Canaleta U estrutural 14×19×39", l: 0.14, a: 0.19, c: 0.39, canaleta: "U", parede: "concreto_AB", sinapi: "38597", papel: "canaleta-u", familia: "bc-M15-39", blocos: "39-can-u", fontes: [{ doc: "Bloco Morumbi — blocos 14", item: "canaleta 10,3 kg; meia 5,5 kg", url: "https://www.aecweb.com.br/produto/blocos-14/49115" }] }),
k({ id: "bc-can-14x19x34", grupo: "concreto", nome: "Canaleta U estrutural 14×19×34", l: 0.14, a: 0.19, c: 0.34, canaleta: "U", parede: "concreto_AB", sinapi: null, papel: "canaleta-34", familia: "bc-M15-39", conferir: ["peça indicada pelo responsável técnico: sem ficha de fabricante nem insumo SINAPI no catálogo — conferir com o fornecedor; sem ela, corta-se da canaleta de 39"] }),
k({ id: "bc-can-14x19x19", grupo: "concreto", nome: "Meia canaleta U estrutural 14×19×19", l: 0.14, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_AB", sinapi: "38595", papel: "meia-canaleta", familia: "bc-M15-39", blocos: "39-can-u-meia" }),
k({ id: "bc-canj-14x19x39", grupo: "concreto", nome: "Canaleta J 14×19×39 (borda de laje)", l: 0.14, a: 0.19, c: 0.39, canaleta: "J", parede: "concreto_AB", sinapi: null, papel: "canaleta-j", familia: "bc-M15-39", blocos: "39-can-j",
conferir: ["sem insumo SINAPI da canaleta J — peça de fabricante (peso em js/blocos.js)"] }),
k({ id: "bc-14x19x09", grupo: "concreto", nome: "Compensador 14×19×9", l: 0.14, a: 0.19, c: 0.09, alveolos: 1, parede: "concreto_AB", sinapi: null, papel: "compensador", familia: "bc-M15-39", blocos: "39-comp-9" }),
k({ id: "bc-14x19x04", grupo: "concreto", nome: "Compensador 14×19×4 (maciço)", l: 0.14, a: 0.19, c: 0.04, alveolos: 0, parede: "concreto_AB", sinapi: null, papel: "compensador", familia: "bc-M15-39", blocos: "39-comp-4" }),
k({ id: "bc-14x19x29", grupo: "concreto", nome: "Bloco de concreto estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, alveolos: 2, parede: "concreto_AB", sinapi: "38590", papel: "inteiro", familia: "bc-M15-29", blocos: "29-inteiro", fontes: [{ doc: "JB Blocos — família 14 classe A", item: "14×19×29 = 10 kg", url: "https://www.aecweb.com.br/produto/bloco-de-concreto-estrutural-familia-14-classe-a/47166" }] }),
k({ id: "bc-14x19x14", grupo: "concreto", nome: "Meio bloco de concreto estrutural 14×19×14", l: 0.14, a: 0.19, c: 0.14, alveolos: 1, parede: "concreto_AB", sinapi: "38588", papel: "meio", familia: "bc-M15-29", blocos: "29-meio" }),
k({ id: "bc-14x19x44", grupo: "concreto", nome: "Bloco e meio (amarração T) 14×19×44", l: 0.14, a: 0.19, c: 0.44, alveolos: 3, parede: "concreto_AB", sinapi: null, papel: "amarracao-t", familia: "bc-M15-29", blocos: "29-amarr-t", fontes: [{ doc: "Tatu — FT-ENG-05", item: "44: 3 alvéolos", url: "https://www.tatu.com.br/Conteudo/Pdf/pdf_atualizado/FT-ENG-05_Linha_de_Blocos.pdf" }] }),
k({ id: "bc-can-14x19x29", grupo: "concreto", nome: "Canaleta U estrutural 14×19×29", l: 0.14, a: 0.19, c: 0.29, canaleta: "U", parede: "concreto_AB", sinapi: "38596", papel: "canaleta-u", familia: "bc-M15-29", blocos: "29-can-u" }),
k({ id: "bc-can-14x19x14", grupo: "concreto", nome: "Meia canaleta U 14×19×14", l: 0.14, a: 0.19, c: 0.14, canaleta: "U", parede: "concreto_AB", sinapi: null, papel: "meia-canaleta", familia: "bc-M15-29", blocos: "29-can-u-meia" }),
k({ id: "bc-19x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 19×19×39", l: 0.19, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_M20", sinapi: "25067", papel: "inteiro", familia: "bc-M20-39", blocos: "39x19-inteiro", fontes: [{ doc: "Bloco Morumbi — blocos 19", item: "estrutural 14,8 kg; canaleta 16; meio 8", url: "https://www.aecweb.com.br/produto/blocos-19/49116" }] }),
k({ id: "bc-19x19x19", grupo: "concreto", nome: "Meio bloco de concreto estrutural 19×19×19", l: 0.19, a: 0.19, c: 0.19, alveolos: 1, parede: "concreto_M20", sinapi: null, papel: "meio", familia: "bc-M20-39", blocos: "39x19-meio",
conferir: ["SINAPI MG 06/2026 só tem o meio bloco 19×19×19 de VEDAÇÃO (34771); o estrutural é de fabricante"] }),
k({ id: "bc-can-19x19x39", grupo: "concreto", nome: "Canaleta U estrutural 19×19×39", l: 0.19, a: 0.19, c: 0.39, canaleta: "U", parede: "concreto_M20", sinapi: null, papel: "canaleta-u", familia: "bc-M20-39", blocos: "39x19-can-u" }),
k({ id: "bc-can-19x19x19", grupo: "concreto", nome: "Meia canaleta U 19×19×19", l: 0.19, a: 0.19, c: 0.19, canaleta: "U", parede: "concreto_M20", sinapi: "660", papel: "meia-canaleta", familia: "bc-M20-39", blocos: "39x19-can-u-meia" }),
k({ id: "bc-19x19x09", grupo: "concreto", nome: "Compensador 19×19×9", l: 0.19, a: 0.19, c: 0.09, alveolos: 1, parede: "concreto_M20", sinapi: null, papel: "compensador", familia: "bc-M20-39", blocos: "39x19-comp-9" }),
k({ id: "bc-19x19x04", grupo: "concreto", nome: "Compensador 19×19×4 (maciço)", l: 0.19, a: 0.19, c: 0.04, alveolos: 0, parede: "concreto_M20", sinapi: null, papel: "compensador", familia: "bc-M20-39", blocos: "39x19-comp-4" }),
k({ id: "bc-9x19x39", grupo: "concreto", nome: "Bloco de concreto estrutural 9×19×39", l: 0.09, a: 0.19, c: 0.39, alveolos: 2, parede: "concreto_C", sinapi: "25071", papel: "inteiro", familia: "bc-M10-39",
conferir: ["NBR 6136-1:2026 Tabelas 4 e 6: bloco de 90 mm só na classe C, até um pavimento — conferir a classe do fornecedor"], fontes: [{ doc: "Bloco Morumbi — blocos 9", item: "9×19×39 7,8 kg; meio 4,6", url: "https://www.aecweb.com.br/produto/blocos-9/49114" }] }),
k({ id: "cvv-11x19x29", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 11,5×19×29 (furos na vertical)", l: 0.115, a: 0.19, c: 0.29, furos: { eixo: "y", nz: 2, nx: 3 }, parede: "ceramico_vedacao", sinapi: "44466",
conferir: ["SINAPI não diz o número de furos: grade 2×3 representativa — conferir a ficha"] }),
k({ id: "cvv-11x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 11,5×19×39 (furos na vertical)", l: 0.115, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 2, nx: 4 }, parede: "ceramico_vedacao", sinapi: "44467",
conferir: ["SINAPI não diz o número de furos: grade 2×4 representativa — conferir a ficha"] }),
k({ id: "cvv-19x19x39", grupo: "ceramico_vedacao_v", nome: "Bloco cerâmico de vedação 19×19×39 (furos na vertical)", l: 0.19, a: 0.19, c: 0.39, furos: { eixo: "y", nz: 3, nx: 4 }, parede: "ceramico_vedacao", sinapi: "37594",
conferir: ["SINAPI não diz o número de furos: grade 3×4 representativa — conferir a ficha"] }),
k({ id: "bc-ved-14x19x29", grupo: "concreto", nome: "Bloco de concreto de vedação 14×19×29 (classe C)", l: 0.14, a: 0.19, c: 0.29, alveolos: 2, parede: "concreto_C", sinapi: "34592", papel: "inteiro", familia: "bc-M15-29-ved",
conferir: ["sem meio bloco de vedação 14×19×14 na base MG 06/2026: a obra corta o inteiro"] }),
k({ id: "cc-75x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 7,5×30×60", l: 0.075, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "41371", sinapiUn: "m²" }),
k({ id: "cc-10x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 10×30×60", l: 0.10, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "674", sinapiUn: "m²" }),
k({ id: "cc-125x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 12,5×30×60", l: 0.125, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "41372", sinapiUn: "m²" }),
k({ id: "cc-15x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 15×30×60", l: 0.15, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "34600", sinapiUn: "m²" }),
k({ id: "cc-20x30x60", grupo: "concreto_celular", nome: "Bloco de concreto celular 20×30×60", l: 0.20, a: 0.30, c: 0.60, furos: null, parede: null, sinapi: "652", sinapiUn: "m²" }),
k({ id: "gs-7x50x67", grupo: "gesso", nome: "Bloco de gesso vazado 7×50×66,6", l: 0.07, a: 0.50, c: 0.666, furos: null, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101157 — ALVENARIA DE VEDAÇÃO DE BLOCOS DE GESSO DE 7X50X66CM", item: "espessura 7 cm; insumo 34584 (vazado, por m², \"67 X 50\")", url: null }],
conferir: ["o SINAPI diz 66 cm na composição e 67 no insumo (34584, vendido por m²): 666 mm = três peças em 2 m — conferir a ficha do fabricante",
"peça VAZADA: os furos internos não aparecem na face e não são desenhados", "assenta com gesso cola (insumo 44324): a junta é fina — ajuste a junta na parede (o padrão do assentamento é 10 mm)"] }),
k({ id: "gs-10x50x67", grupo: "gesso", nome: "Bloco de gesso maciço 10×50×66,6", l: 0.10, a: 0.50, c: 0.666, furos: null, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101158 — ALVENARIA DE VEDAÇÃO DE BLOCOS DE GESSO DE 10X50X66CM", item: "espessura 10 cm; insumo 34583 (compacto/maciço, por m², \"67 X 50\")", url: null }],
conferir: ["o SINAPI diz 66 cm na composição e 67 no insumo (34583, vendido por m²): 666 mm = três peças em 2 m — conferir a ficha do fabricante",
"assenta com gesso cola (insumo 44324): a junta é fina — ajuste a junta na parede (o padrão do assentamento é 10 mm)"] }),
k({ id: "sc-15x7x30", grupo: "solo_cimento", nome: "Tijolo de solo-cimento 7×15×30 (ecológico)", l: 0.15, a: 0.07, c: 0.30, furos: null, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101160 — BLOCO DE SOLO-CIMENTO (TIJOLO ECOLÓGICO) DE 7X15X30CM (ESPESSURA 15CM)", item: "a espessura da parede é 15: a peça vai deitada, 7 cm é a altura da fiada", url: null }],
conferir: ["o analítico da 101160 usa um tijolo de 25 × 12,5 × 7 (insumo sem preço em MG 06/2026) e cola PVA, não junta de 10 mm: a peça modelada é a da DESCRIÇÃO da composição (30 × 15 × 7) — conferir o fornecedor e ajustar a junta na parede (revisão 30/11)", "os furos do ecológico atravessam a face de assentamento (somem na junta) e não são desenhados"] }),
k({ id: "bv-8x19x19", grupo: "vidro", nome: "Bloco de vidro canelado 8×19×19", l: 0.08, a: 0.19, c: 0.19, furos: null, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101164 — ALVENARIA DE VEDAÇÃO COM BLOCO DE VIDRO, TIPO CANELADO, DE 8X19X19CM", item: "medida da peça", url: null }],
conferir: ["o insumo do bloco canelado é o 715 (UN, \"19 × 19 × 8\" na ordem A × C × E): fica citado aqui e não no campo sinapi porque a régua de medida do teste lê L × A × C (revisão 30/11)"] }),
k({ id: "bv-6x20x20", grupo: "vidro", nome: "Bloco de vidro veneziana 6×20×20", l: 0.06, a: 0.20, c: 0.20, furos: null, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101163 — BLOCO DE VIDRO VAZADO, TIPO VENEZIANA, DE 6X20X20CM; insumo 718 (20 × 20 × 6, A × L × E)", item: "medida da peça", url: null }],
conferir: ["o insumo 718 escreve A × L × E (20 × 20 × 6): a régua de medida do teste lê L × A × C, por isso a peça cita o insumo aqui e não no campo sinapi"] }),
k({ id: "cob-cer-7x20x20", grupo: "cobogo_ceramico", nome: "Cobogó cerâmico 7×20×20", l: 0.07, a: 0.20, c: 0.20, furos: { eixo: "z", nx: 2, ny: 2, e: 0.012 }, vazado: true, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101162 — ELEMENTO VAZADO DE CERÂMICA (COBOGÓ) DE 7X20X20CM; insumo 7272 (7 A 9 X 20 X 20)", item: "medida da peça", url: null }],
conferir: ["o desenho do vazado (2 × 2 aberturas, paredes de 12 mm) é REPRESENTATIVO: cada fabricante tem o seu — conferir o modelo escolhido"] }),
k({ id: "cob-conc-7x50x50", grupo: "cobogo_concreto", nome: "Cobogó de concreto 7×50×50", l: 0.07, a: 0.50, c: 0.50, furos: { eixo: "z", nx: 4, ny: 4, e: 0.02 }, vazado: true, parede: null, sinapi: null,
fontes: [{ doc: "SINAPI composição 101161 — ELEMENTO VAZADO DE CONCRETO (COBOGÓ) DE 7X50X50CM", item: "medida da peça", url: null }],
conferir: ["o desenho do vazado (4 × 4 aberturas, paredes de 20 mm) é REPRESENTATIVO — conferir o modelo escolhido"] }),
m("bc-115x19x39", "concreto", "Bloco de concreto estrutural 11,5×19×39", 0.115, 0.19, 0.39, "inteiro", "bc-M125-39", 10, [["AR", "11,5×19×39 = 10 kg; classe C"], ["MU", "família 11,5 (classe C): bloco 11,5×19×39"]], { alveolos: 2 }),
m("bc-115x19x19", "concreto", "Meio bloco de concreto estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meio", "bc-M125-39", 5, [["AR", "11,5×19×19 = 5 kg"], ["MU", "meio bloco 11,5×19×19"]], { alveolos: 1 }),
m("bc-can-115x19x39", "concreto", "Canaleta U de concreto 11,5×19×39", 0.115, 0.19, 0.39, "canaleta-u", "bc-M125-39", 11.3, [["AR", "canaleta 11,5×19×39 = 11,3 kg"], ["MU", "canaleta 11,5×19×39"]], { canaleta: "U" }),
m("bc-can-115x19x19", "concreto", "Meia canaleta U de concreto 11,5×19×19", 0.115, 0.19, 0.19, "meia-canaleta", "bc-M125-39", null, [["MU", "meia canaleta 11,5×19×19"]], { canaleta: "U" }),
m("bc-115x19x09", "concreto", "Compensador de concreto 11,5×19×9", 0.115, 0.19, 0.09, "compensador", "bc-M125-39", 2.9, [["AR", "compensador 11,5×19×9 = 2,9 kg"], ["MU", "compensador 11,5×19×9"]], { alveolos: 1 }),
m("bc-115x19x04", "concreto", "Compensador de concreto 11,5×19×4 (maciço)", 0.115, 0.19, 0.04, "compensador", "bc-M125-39", 1.5, [["AR", "compensador 11,5×19×4 = 1,5 kg"]], { alveolos: 0 }),
m("bc-115x19x24", "concreto", "Bloco de concreto estrutural 11,5×19×24", 0.115, 0.19, 0.24, "inteiro", "bc-M125-24", 5.6, [["MB", "ME1224: 11,5×19×24 = 5,6 kg"], ["AR", "11,5×19×24 = 5,6 kg"]], { alveolos: 2, foraTabela: true }),
m("bc-115x19x115", "concreto", "Meio bloco de concreto estrutural 11,5×19×11,5", 0.115, 0.19, 0.115, "meio", "bc-M125-24", 3.1, [["MB", "ME1212: 11,5×19×11,5 = 3,1 kg"], ["AR", "11,5×19×11,5 = 3,5 kg"]], { alveolos: 1, foraTabela: true }),
m("bc-115x19x365", "concreto", "Bloco de amarração T de concreto 11,5×19×36,5", 0.115, 0.19, 0.365, "amarracao-t", "bc-M125-24", 9, [["MB", "ME1236: 11,5×19×36,5 = 9 kg"], ["AR", "11,5×19×36,5 = 9 kg"]], { alveolos: 3, foraTabela: true }),
m("bc-can-115x19x24", "concreto", "Canaleta U de concreto 11,5×19×24", 0.115, 0.19, 0.24, "canaleta-u", "bc-M125-24", 7, [["AR", "canaleta 11,5×19×24 = 7 kg"]], { canaleta: "U", foraTabela: true }),
m("bc-9x19x19", "concreto", "Meio bloco de concreto estrutural 9×19×19", 0.09, 0.19, 0.19, "meio", "bc-M10-39", 3.6, [["MB", "ME1020: 9×19×19 = 3,6 kg"]], { alveolos: 1, conferir: ["NBR 6136-1:2026: bloco de 90 mm só na classe C — conferir a classe do fornecedor"] }),
m("bc-can-9x19x39", "concreto", "Canaleta U de concreto estrutural 9×19×39", 0.09, 0.19, 0.39, "canaleta-u", "bc-M10-39", 8.7, [["MBC", "MC1040: 9×19×39 = 8,7 kg"]], { canaleta: "U" }),
m("bc-can-9x19x19", "concreto", "Meia canaleta U de concreto estrutural 9×19×19", 0.09, 0.19, 0.19, "meia-canaleta", "bc-M10-39", 4.5, [["MBC", "MC1020: 9×19×19 = 4,5 kg"]], { canaleta: "U" }),
m("bc-canj-9x31x19", "concreto", "Canaleta J de concreto 9×31/19×19", 0.09, 0.31, 0.19, "canaleta-j", "bc-M10-39", 5.8, [["MBC", "MCJ1030: largura 9, altura 31/19, comprimento 19 = 5,8 kg"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
m("bc-canj-14x19x14", "concreto", "Canaleta J de concreto 14×19/7×14", 0.14, 0.19, 0.14, "canaleta-j", "bc-M15-29", 3.4, [["MBC", "MCJ1515: largura 14, altura 19/7, comprimento 14 = 3,4 kg"]], { canaleta: "J", aBaixo: 0.07 }),
m("bc-canj-14x19x19-b11", "concreto", "Canaleta J de concreto 14×19/11×19", 0.14, 0.19, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 19 e 11"]], { canaleta: "J", aBaixo: 0.11 }),
m("bc-canj-14x27x19", "concreto", "Canaleta J de concreto 14×27/19×19", 0.14, 0.27, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 27 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
m("bc-canj-14x29x19", "concreto", "Canaleta J de concreto 14×29/19×19", 0.14, 0.29, 0.19, "canaleta-j", "bc-M15-39", 7.6, [["MBC", "MCJ1530: largura 14, altura 29/19, comprimento 19 = 7,6 kg"], ["TA", "desenho: J 14×19, lados 29 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
m("bc-canj-14x31x19", "concreto", "Canaleta J de concreto 14×31/19×19", 0.14, 0.31, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 31 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
m("bc-canj-14x35x19", "concreto", "Canaleta J de concreto 14×35/19×19", 0.14, 0.35, 0.19, "canaleta-j", "bc-M15-39", null, [["TA", "desenho: J 14×19, lados 35 e 19"]], { canaleta: "J", aBaixo: 0.19, foraTabela: true }),
m("bc-canc-14x11x19", "concreto", "Canaleta baixa (compensadora) de concreto 14×11×19", 0.14, 0.11, 0.19, "canaleta-comp", "bc-M15-39", null, [["TA", "desenho: canaleta 14×19 com 11 de altura"]], { canaleta: "U", foraTabela: true }),
m("ce-14x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×9", 0.14, 0.19, 0.09, "compensador", "ce-29", 2.7, [["P14", "Compensador 9: L14/H19/C9 = 2,70 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-14x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×4", 0.14, 0.19, 0.04, "compensador", "ce-29", 1.7, [["P14", "Compensador 4: L14/H19/C4 = 1,70 kg"], ["SE", "BC14/4: 14×19×4"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-canc-14x10x29", "ceramico_estrutural", "Canaleta baixa (compensadora) cerâmica 14×10×29", 0.14, 0.1, 0.29, "canaleta-comp", "ce-29", 3, [["P14", "Canaleta U: L14/H10/C29 = 3,00 kg"]], { canaleta: "U", conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
m("ce-canj-14x19x29", "ceramico_estrutural", "Canaleta J cerâmica 14×19/10×29", 0.14, 0.19, 0.29, "canaleta-j", "ce-29", 4, [["P14", "Canaleta J: L14/H19-10/C29 = 4,00 kg"]], { canaleta: "J", aBaixo: 0.1, conferir: ["a ficha diz que não tem função estrutural; há também a J de 19/15 (4,50 kg)"] }),
m("ce-ele-14x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 14×19×29 (caixa 4×2)", 0.14, 0.19, 0.29, "eletrico", "ce-29", 6.1, [["P14", "Cx. Luz 4x2: L14/H19/C29 = 6,10 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (5,90 kg)"] }),
m("ce-hid-14x19x29", "ceramico_estrutural", "Bloco hidráulico cerâmico 14×19×29", 0.14, 0.19, 0.29, "hidraulico", "ce-29", 4.9, [["SE", "BH30 (bloco hidráulico): 14×19×29 = 4,9 kg, fbk 4,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 } }),
m("ce-45-14x19x21", "ceramico_estrutural", "Bloco cerâmico de canto 45° 14×19×21", 0.14, 0.19, 0.21, "canto-45", "ce-29", 5, [["SE", "BE45°: 14×19×15×14×6×21 = 5,0 kg, sob encomenda"]], { furos: { eixo: "y", nz: 1, nx: 1 }, conferir: ["a peça é chanfrada (faces de 21, 15, 14, 14 e 6 cm): aqui vai a caixa envolvente 14×19×21"], foraTabela: true }),
m("ce-14x19x54", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração T 14×19×54", 0.14, 0.19, 0.54, "amarracao-t", "ce-39", 10.5, [["SE", "BE55: 14×19×54 = 10,5 kg"]], { furos: { eixo: "y", nz: 1, nx: 3 } }),
m("ce-14x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×9 (família 39)", 0.14, 0.19, 0.09, "compensador", "ce-39", 2.5, [["SE", "BC14/9: 14×19×9 = 2,5 kg (formato de uso)"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-14x19x04-gr", "ceramico_estrutural", "Compensador cerâmico estrutural 14×19×4 (família 39)", 0.14, 0.19, 0.04, "compensador", "ce-39", 1.35, [["GR", "BV14-4: 14×19×4 = 1,35 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-canc-14x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 14×9×39", 0.14, 0.09, 0.39, "canaleta-comp", "ce-39", 4.4, [["GR", "CC14: 14×(7 ou 9)×39 = 4,40 kg"], ["SE", "CC40/9: 14×9×39"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
m("ce-canj-14x19x39", "ceramico_estrutural", "Canaleta J cerâmica 14×19/9×39", 0.14, 0.19, 0.39, "canaleta-j", "ce-39", 7.2, [["GR", "CJ14: 14×(7 ou 9)19×39 = 7,20 kg"], ["SE", "CJ40/9: 14×9×19×39"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"] }),
m("ce-115x19x29", "ceramico_estrutural", "Bloco cerâmico estrutural 11,5×19×29", 0.115, 0.19, 0.29, "inteiro", "ce-115-29", 5.6, [["P115", "BV.121929.00: 11,5×19×29 = 5,60 kg, 4 MPa"], ["SE", "BE30/11: 11,5×19×29"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
m("ce-115x19x14", "ceramico_estrutural", "Meio bloco cerâmico estrutural 11,5×19×14", 0.115, 0.19, 0.14, "meio", "ce-115-29", 2.8, [["P115", "Meio bloco: L11,5/H19/C14 = 2,80 kg"], ["SE", "BE15/11: 11,5×19×14"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-115x19x415", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração T 11,5×19×41,5", 0.115, 0.19, 0.415, "amarracao-t", "ce-115-29", null, [["CI", "blocos complementares: 11,5×19×41,5"]], { furos: { eixo: "y", nz: 1, nx: 3 }, foraTabela: true }),
m("ce-115x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×9", 0.115, 0.19, 0.09, "compensador", "ce-115-29", 2.2, [["P115", "Compensador 9: L11,5/H19/C9 = 2,20 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-115x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×4", 0.115, 0.19, 0.04, "compensador", "ce-115-29", 1.1, [["P115", "Compensador 4: L11,5/H19/C4 = 1,10 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-can-115x19x29", "ceramico_estrutural", "Canaleta cerâmica estrutural 11,5×19×29", 0.115, 0.19, 0.29, "canaleta-u", "ce-115-29", 5.3, [["SE", "C30/11: 11,5×19×29 = 5,3 kg (formato de uso)"], ["CI", "CAN 11,5×19×29"]], { canaleta: "U", foraTabela: true }),
m("ce-canj-115x19x29", "ceramico_estrutural", "Canaleta J cerâmica 11,5×19/9×29", 0.115, 0.19, 0.29, "canaleta-j", "ce-115-29", 3.6, [["SE", "CJ30/11/9: 11,5×9×19×29 = 3,6 kg"], ["CI", "CAN J 11,5×09×19×29"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"], foraTabela: true }),
m("ce-canc-115x09x29", "ceramico_estrutural", "Canaleta compensadora cerâmica 11,5×9×29", 0.115, 0.09, 0.29, "canaleta-comp", "ce-115-29", 2.4, [["SE", "CC30/11/9: 11,5×9×29 = 2,4 kg"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
m("ce-ele-115x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 11,5×19×29 (caixa 4×2)", 0.115, 0.19, 0.29, "eletrico", "ce-115-29", 5.3, [["P115", "Cx. Luz 4x2: L11,5/H19/C29 = 5,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (5,10 kg)"], foraTabela: true }),
m("ce-115x19x39", "ceramico_estrutural", "Bloco cerâmico estrutural 11,5×19×39", 0.115, 0.19, 0.39, "inteiro", "ce-115-39", 5.95, [["GR", "BVL11: 11,5×19×39 = 5,95 kg"], ["SE", "BE40/11: 11,5×19×39 = 6,0 kg, fbk 4,0 e 6,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
m("ce-115x19x19", "ceramico_estrutural", "Meio bloco cerâmico estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meio", "ce-115-39", 3.4, [["GR", "BE11-19: 11,5×19×19 = 3,40 kg"], ["SE", "BE20/11: 11,5×19×19 = 3,3 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-115x19x315", "ceramico_estrutural", "Bloco cerâmico estrutural de amarração 11,5×19×31,5", 0.115, 0.19, 0.315, "amarracao-l", "ce-115-39", 5.6, [["GR", "BC31: 11,5×19×31,5 = 5,60 kg"], ["SE", "BE31,5: peça para amarração"]], { furos: { eixo: "y", nz: 1, nx: 2 }, foraTabela: true }),
m("ce-can-115x19x39", "ceramico_estrutural", "Canaleta cerâmica estrutural 11,5×19×39", 0.115, 0.19, 0.39, "canaleta-u", "ce-115-39", 6.83, [["GR", "C11: 11,5×19×39 = 6,83 kg"], ["SE", "C11: 11,5×19×39 = 6,6 kg"]], { canaleta: "U", foraTabela: true }),
m("ce-can-115x19x19", "ceramico_estrutural", "Meia canaleta cerâmica estrutural 11,5×19×19", 0.115, 0.19, 0.19, "meia-canaleta", "ce-115-39", 3.55, [["GR", "C11-19: 11,5×19×19 = 3,55 kg"]], { canaleta: "U", foraTabela: true }),
m("ce-canj-115x19x39", "ceramico_estrutural", "Canaleta J cerâmica 11,5×19/9×39", 0.115, 0.19, 0.39, "canaleta-j", "ce-115-39", 4.8, [["SE", "CJ40/11/9: 11,5×9×19×39 = 4,8 kg"], ["GR", "CJ11: 11,5×9×19×39"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 e de 11 cm: aqui o de 9"], foraTabela: true }),
m("ce-canc-115x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 11,5×9×39", 0.115, 0.09, 0.39, "canaleta-comp", "ce-115-39", 3.8, [["GR", "CC11: 11,5×9×39 = 3,80 kg"], ["SE", "CC40/9: 11,5×9×39"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 e de 11 cm de altura: aqui a de 9"], foraTabela: true }),
m("ce-115x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×9 (família 39)", 0.115, 0.19, 0.09, "compensador", "ce-115-39", 2.1, [["SE", "BC11/9: 11,5×19×9 = 2,1 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-115x19x04-se", "ceramico_estrutural", "Compensador cerâmico estrutural 11,5×19×4 (família 39)", 0.115, 0.19, 0.04, "compensador", "ce-115-39", 1.4, [["SE", "BC11/4: 11,5×19×4 = 1,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-19x19x29", "ceramico_estrutural", "Bloco cerâmico estrutural 19×19×29", 0.19, 0.19, 0.29, "inteiro", "ce-19-29", 7.5, [["P19", "BE.191929.00: 19×19×29 = 7,50 kg, 7 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, sinapi: "34590", foraTabela: true }),
m("ce-19x19x14", "ceramico_estrutural", "Meio bloco cerâmico estrutural 19×19×14", 0.19, 0.19, 0.14, "meio", "ce-19-29", 4.3, [["P19", "Meio bloco: L19/H19/C14 = 4,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-19x19x09", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×9", 0.19, 0.19, 0.09, "compensador", "ce-19-29", 3, [["P19", "Compensador 9: L19/H19/C9 = 3,00 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-19x19x04", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×4", 0.19, 0.19, 0.04, "compensador", "ce-19-29", 2, [["P19", "Compensador 4: L19/H19/C4 = 2,00 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-can-19x19x29", "ceramico_estrutural", "Canaleta cerâmica 19×19×29", 0.19, 0.19, 0.29, "canaleta-u", "ce-19-29", 5.8, [["P19", "Canaleta: L19/H19/C29 = 5,80 kg"], ["SE", "C30/19: 19×19×29"]], { canaleta: "U", conferir: ["a ficha da Pauluzzi diz que não tem função estrutural"], foraTabela: true }),
m("ce-canj-19x19x29", "ceramico_estrutural", "Canaleta J cerâmica 19×19/10×29", 0.19, 0.19, 0.29, "canaleta-j", "ce-19-29", 5, [["P19", "Canaleta J: L19/H19-10/C29 = 5,00 kg"]], { canaleta: "J", aBaixo: 0.1, conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
m("ce-canc-19x10x29", "ceramico_estrutural", "Canaleta baixa (compensadora) cerâmica 19×10×29", 0.19, 0.1, 0.29, "canaleta-comp", "ce-19-29", 3.9, [["P19", "Canaleta U: L19/H10/C29 = 3,90 kg"]], { canaleta: "U", conferir: ["a ficha diz que não tem função estrutural"], foraTabela: true }),
m("ce-ele-19x19x29", "ceramico_estrutural", "Bloco elétrico cerâmico 19×19×29 (caixa 4×2)", 0.19, 0.19, 0.29, "eletrico", "ce-19-29", 7.3, [["P19", "Cx. Luz 4x2: L19/H19/C29 = 7,30 kg"]], { furos: { eixo: "y", nz: 1, nx: 2 }, conferir: ["o recorte da caixinha não é desenhado; há também a versão 4×4 (7,10 kg)"], foraTabela: true }),
m("ce-19x19x39", "ceramico_estrutural", "Bloco cerâmico estrutural 19×19×39", 0.19, 0.19, 0.39, "inteiro", "ce-19-39", 8.25, [["GR", "BE19: 19×19×39 = 8,25 kg"], ["SE", "BE40/19-4: 19×19×39 = 8,25 kg, fbk 4,0 MPa"]], { furos: { eixo: "y", nz: 1, nx: 2 }, sinapi: "34591", foraTabela: true }),
m("ce-19x19x19", "ceramico_estrutural", "Meio bloco cerâmico estrutural 19×19×19", 0.19, 0.19, 0.19, "meio", "ce-19-39", 4.83, [["GR", "BE19-19: 19×19×19 = 4,83 kg"], ["SE", "BE20/19: 19×19×19 = 4,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-can-19x19x39", "ceramico_estrutural", "Canaleta cerâmica estrutural 19×19×39", 0.19, 0.19, 0.39, "canaleta-u", "ce-19-39", 8.7, [["GR", "C19: 19×19×39 = 8,70 kg"], ["SE", "C19: 19×19×39 = 7,5 kg"]], { canaleta: "U", foraTabela: true }),
m("ce-can-19x19x19", "ceramico_estrutural", "Meia canaleta cerâmica estrutural 19×19×19", 0.19, 0.19, 0.19, "meia-canaleta", "ce-19-39", 4.35, [["GR", "C19-19: 19×19×19 = 4,35 kg"]], { canaleta: "U", foraTabela: true }),
m("ce-canj-19x19x39", "ceramico_estrutural", "Canaleta J cerâmica 19×19/9×39", 0.19, 0.19, 0.39, "canaleta-j", "ce-19-39", 8.7, [["GR", "CJ19: 19×(7 ou 9)19×39 = 8,70 kg"]], { canaleta: "J", aBaixo: 0.09, conferir: ["a ficha oferece também o lado baixo de 7 cm: aqui o de 9"], foraTabela: true }),
m("ce-canc-19x09x39", "ceramico_estrutural", "Canaleta compensadora cerâmica 19×9×39", 0.19, 0.09, 0.39, "canaleta-comp", "ce-19-39", 5.2, [["GR", "CC19: 19×(7 ou 9)×39 = 5,20 kg"]], { canaleta: "U", conferir: ["a ficha oferece também a compensadora de 7 cm: aqui a de 9"], foraTabela: true }),
m("ce-19x19x09-se", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×9 (família 39)", 0.19, 0.19, 0.09, "compensador", "ce-19-39", 3.4, [["SE", "BC19/9: 19×19×9 = 3,4 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true }),
m("ce-19x19x04-se", "ceramico_estrutural", "Compensador cerâmico estrutural 19×19×4 (família 39)", 0.19, 0.19, 0.04, "compensador", "ce-19-39", 1.8, [["SE", "BC19/4: 19×19×4 = 1,8 kg"]], { furos: { eixo: "y", nz: 1, nx: 1 }, foraTabela: true })
];
var o = {
"cv-8f-9": { rotulo: "Cerâmico 8 furos 9×19×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-9x19x19" }, comp: "103328", espCm: 10 },
"cv-8f-9-29": { rotulo: "Cerâmico 8 furos 9×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-9x19x29" }, comp: "103356", espCm: 10 },
"cv-8f-11": { rotulo: "Cerâmico 11,5×19×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-8f-11x19x19" }, comp: "103330", espCm: 10 },
"cv-6f-9": { rotulo: "Cerâmico 6 furos 9×14×19 em pé (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x14x19" }, comp: "103332", espCm: 10 },
"cv-6f-9-deitado": { rotulo: "Cerâmico 6 furos 9×14×19 deitado — parede de 14 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-14x9x19" }, comp: "103334", espCm: 15 },
"cv-6f-9-24": { rotulo: "Cerâmico 6 furos 9×14×24 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x14x24" }, comp: "103352", espCm: 10 },
"cv-6f-11": { rotulo: "Cerâmico 6 furos 11,5×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-11x19x29" }, comp: "103358", espCm: 10 },
"cv-9f-11": { rotulo: "Cerâmico 9 furos 11,5×14×24 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-11x14x24" }, comp: "103354", espCm: 10 },
"cv-9f-14": { rotulo: "Cerâmico 9 furos 14×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-14x19x29" }, comp: "103360", espCm: 15 },
"cv-9f-14-39": { rotulo: "Cerâmico 9 furos 14×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-14x19x39" }, comp: "103368", espCm: 15 },
"cv-9f-19": { rotulo: "Cerâmico 9 furos 19×19×29 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-19x19x29" }, comp: "103362", espCm: 20 },
"cv-4f-9": { rotulo: "Cerâmico 4 furos 9×9×19 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-4f-9x9x19" }, comp: "103350", espCm: 10 },
"cvv-14": { rotulo: "Cerâmico de vedação 14×19×29 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-14x19x29" }, comp: "103346", espCm: 15 },
"ce-29": { rotulo: "Cerâmico estrutural 14×19×29 (família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-14x19x29", meio: "ce-14x19x14", "amarracao-t": "ce-14x19x44", "canaleta-u": "ce-can-14x19x29", comp9: "ce-14x19x09", comp4: "ce-14x19x04", "canaleta-j": "ce-canj-14x19x29", "canaleta-comp": "ce-canc-14x10x29", eletrico: "ce-ele-14x19x29", hidraulico: "ce-hid-14x19x29", "canto-45": "ce-45-14x19x21" }, comp: "89290", espCm: 15 },
"ce-39": { rotulo: "Cerâmico estrutural 14×19×39 (família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-14x19x39", meio: "ce-14x19x19", "amarracao-l": "ce-14x19x34", "canaleta-u": "ce-can-14x19x39", "canaleta-34": "ce-can-14x19x34", "meia-canaleta": "ce-can-14x19x19", "amarracao-t": "ce-14x19x54", comp9: "ce-14x19x09-se", comp4: "ce-14x19x04-gr", "canaleta-j": "ce-canj-14x19x39", "canaleta-comp": "ce-canc-14x09x39" }, comp: "89282", espCm: 15 },
"bc-M125-39": { rotulo: "Bloco de concreto estrutural 11,5×19×39 (M12,5, família 39)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-115x19x39", meio: "bc-115x19x19", "canaleta-u": "bc-can-115x19x39", "meia-canaleta": "bc-can-115x19x19", comp9: "bc-115x19x09", comp4: "bc-115x19x04" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"bc-M125-24": { rotulo: "Bloco de concreto estrutural 11,5×19×24 (M12,5, modulação 12,5)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-115x19x24", meio: "bc-115x19x115", "amarracao-t": "bc-115x19x365", "canaleta-u": "bc-can-115x19x24" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"ce-115-29": { rotulo: "Cerâmico estrutural 11,5×19×29 (M12,5, família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-115x19x29", meio: "ce-115x19x14", "amarracao-t": "ce-115x19x415", "canaleta-u": "ce-can-115x19x29", "canaleta-j": "ce-canj-115x19x29", "canaleta-comp": "ce-canc-115x09x29", comp9: "ce-115x19x09", comp4: "ce-115x19x04", eletrico: "ce-ele-115x19x29" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"ce-115-39": { rotulo: "Cerâmico estrutural 11,5×19×39 (M12,5, família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-115x19x39", meio: "ce-115x19x19", "amarracao-l": "ce-115x19x315", "canaleta-u": "ce-can-115x19x39", "meia-canaleta": "ce-can-115x19x19", "canaleta-j": "ce-canj-115x19x39", "canaleta-comp": "ce-canc-115x09x39", comp9: "ce-115x19x09-se", comp4: "ce-115x19x04-se" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"ce-19-29": { rotulo: "Cerâmico estrutural 19×19×29 (M20, família 29)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-19x19x29", meio: "ce-19x19x14", "canaleta-u": "ce-can-19x19x29", "canaleta-j": "ce-canj-19x19x29", "canaleta-comp": "ce-canc-19x10x29", comp9: "ce-19x19x09", comp4: "ce-19x19x04", eletrico: "ce-ele-19x19x29" }, comp: null, espCm: 20,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"ce-19-39": { rotulo: "Cerâmico estrutural 19×19×39 (M20, família 39)", funcao: "estrutural", grupo: "ceramico_estrutural", pecas: { inteiro: "ce-19x19x39", meio: "ce-19x19x19", "canaleta-u": "ce-can-19x19x39", "meia-canaleta": "ce-can-19x19x19", "canaleta-j": "ce-canj-19x19x39", "canaleta-comp": "ce-canc-19x09x39", comp9: "ce-19x19x09-se", comp4: "ce-19x19x04-se" }, comp: null, espCm: 20,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria estrutural para esta peça: o preço fica pendente (composição própria)"] },
"tm-10": { rotulo: "Tijolo maciço 5×10×20 (parede de 10)", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-5x10x20" }, comp: "101159", espCm: 10,
conferir: ["a composição SINAPI 101159 conta 73,49 tijolos/m² — menos que a modulação de 1 cm de junta (79,37/m²): a premissa da Caixa é de junta mais grossa. O assentamento conta pela junta de 1 cm; o preço é o da composição"] },
"tl-11": { rotulo: "Tijolinho laminado aparente 5,5×11×23", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tl-21f-5x11x23" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria de tijolinho laminado: o insumo 34401 existe, a composição fica PENDENTE (escolha no Orçamento do modelo)"] },
"tm-ap-12": { rotulo: "Tijolo maciço aparente 6×12×24", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-ap-6x12x24" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria deste tijolo: composição PENDENTE"] },
"bc-M10-ved": { rotulo: "Bloco de concreto 9×19×39 vedação (M10, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-9x19x39", meio: "bc-ved-9x19x19", "meia-canaleta": "bc-ved-can-9x19x19" }, comp: "103316", espCm: 10 },
"bc-M15-ved": { rotulo: "Bloco de concreto 14×19×39 vedação (M15, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x39", meio: "bc-ved-14x19x19", "meia-canaleta": "bc-ved-can-14x19x19" }, comp: "103318", espCm: 15 },
"bc-M20-ved": { rotulo: "Bloco de concreto 19×19×39 vedação (M20, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-19x19x39", meio: "bc-ved-19x19x19", "meia-canaleta": "bc-ved-can-19x19x19" }, comp: "103320", espCm: 20 },
"bc-M15-39": { rotulo: "Bloco de concreto estrutural 14×19×39 (M15, família 39)", funcao: "estrutural", grupo: "concreto", blocos: "39-14",
pecas: { inteiro: "bc-14x19x39", meio: "bc-14x19x19", "amarracao-l": "bc-14x19x34", "amarracao-t": "bc-14x19x54", "canaleta-u": "bc-can-14x19x39", "canaleta-34": "bc-can-14x19x34", "meia-canaleta": "bc-can-14x19x19", comp9: "bc-14x19x09", comp4: "bc-14x19x04", "canaleta-j": "bc-canj-14x19x39", "canaleta-comp": "bc-canc-14x11x19" },
comp: "89453", compPorClasse: { "4.5": "89453", "8": "104441", "14": "89455" }, espCm: 15 },
"bc-M15-29": { rotulo: "Bloco de concreto estrutural 14×19×29 (M15, família 29)", funcao: "estrutural", grupo: "concreto", blocos: "29",
pecas: { inteiro: "bc-14x19x29", meio: "bc-14x19x14", "amarracao-t": "bc-14x19x44", "canaleta-u": "bc-can-14x19x29", "meia-canaleta": "bc-can-14x19x14", "canaleta-j": "bc-canj-14x19x14" },
comp: "89462", compPorClasse: { "4.5": "89462", "8": "104442", "14": "89464" }, espCm: 15 },
"bc-M20-39": { rotulo: "Bloco de concreto estrutural 19×19×39 (M20)", funcao: "estrutural", grupo: "concreto", blocos: "39-19",
pecas: { inteiro: "bc-19x19x39", meio: "bc-19x19x19", "canaleta-u": "bc-can-19x19x39", "meia-canaleta": "bc-can-19x19x19", comp9: "bc-19x19x09", comp4: "bc-19x19x04" },
comp: null, espCm: 20,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria ESTRUTURAL 19×19×39: composição PENDENTE (a de vedação 103320 não serve para estrutural)"] },
"cv-6f-9-39": { rotulo: "Cerâmico 6 furos 9×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-9x19x39" }, comp: "103364", espCm: 10 },
"cv-6f-11-39": { rotulo: "Cerâmico 6 furos 11,5×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-6f-11x19x39" }, comp: "103366", espCm: 10 },
"cv-9f-19-39": { rotulo: "Cerâmico 9 furos 19×19×39 (vedação)", funcao: "vedacao", grupo: "ceramico_vedacao", pecas: { inteiro: "cv-9f-19x19x39" }, comp: "103370", espCm: 20 },
"cvv-9": { rotulo: "Cerâmico de vedação 9×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-9x19x39" }, comp: "103322", espCm: 10 },
"cvv-11": { rotulo: "Cerâmico de vedação 11,5×19×29 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-11x19x29" }, comp: "103344", espCm: 10 },
"cvv-11-39": { rotulo: "Cerâmico de vedação 11,5×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-11x19x39" }, comp: "103348", espCm: 10 },
"cvv-14-39": { rotulo: "Cerâmico de vedação 14×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-14x19x39" }, comp: "103324", espCm: 15 },
"cvv-19": { rotulo: "Cerâmico de vedação 19×19×39 furos na vertical", funcao: "vedacao", grupo: "ceramico_vedacao_v", pecas: { inteiro: "cvv-19x19x39" }, comp: "103326", espCm: 20 },
"tm-ap2f-10": { rotulo: "Tijolo maciço aparente 2 furos 6,5×10×20", funcao: "vedacao", grupo: "tijolo_macico", pecas: { inteiro: "tm-ap2f-6x10x20" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria deste tijolo (o insumo 7256 existe): composição PENDENTE"] },
"bc-M15-29-ved": { rotulo: "Bloco de concreto 14×19×29 vedação (M15, classe C)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x29" }, comp: "103342", espCm: 15 },
"bc-M10-ap": { rotulo: "Bloco de concreto 9×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-9x19x39", meio: "bc-ved-9x19x19", "meia-canaleta": "bc-ved-can-9x19x19" }, comp: "103336", espCm: 10, aparente: true },
"bc-M15-ap": { rotulo: "Bloco de concreto 14×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-14x19x39", meio: "bc-ved-14x19x19", "meia-canaleta": "bc-ved-can-14x19x19" }, comp: "103338", espCm: 15, aparente: true },
"bc-M20-ap": { rotulo: "Bloco de concreto 19×19×39 APARENTE (vedação)", funcao: "vedacao", grupo: "concreto", pecas: { inteiro: "bc-ved-19x19x39", meio: "bc-ved-19x19x19", "meia-canaleta": "bc-ved-can-19x19x19" }, comp: "103340", espCm: 20, aparente: true },
"bc-M10-39": { rotulo: "Bloco de concreto estrutural 9×19×39 (M10)", funcao: "estrutural", grupo: "concreto", pecas: { inteiro: "bc-9x19x39", meio: "bc-9x19x19", "canaleta-u": "bc-can-9x19x39", "meia-canaleta": "bc-can-9x19x19", "canaleta-j": "bc-canj-9x31x19" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 não tem composição de alvenaria ESTRUTURAL de 9 cm: composição PENDENTE; NBR 6136-1:2026: bloco de 90 mm só na classe C, até um pavimento"] },
"cc-75": { rotulo: "Concreto celular 7,5×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-75x30x60" }, comp: null, espCm: 10,
conferir: ["SINAPI MG 06/2026 tem o insumo 41371 e não tem composição de alvenaria de 7,5 cm: composição PENDENTE"] },
"cc-10": { rotulo: "Concreto celular 10×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-10x30x60" }, comp: "101154", espCm: 10 },
"cc-125": { rotulo: "Concreto celular 12,5×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-125x30x60" }, comp: null, espCm: 15,
conferir: ["SINAPI MG 06/2026 tem o insumo 41372 e não tem composição de alvenaria de 12,5 cm: composição PENDENTE"] },
"cc-15": { rotulo: "Concreto celular 15×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-15x30x60" }, comp: "101155", espCm: 15 },
"cc-20": { rotulo: "Concreto celular 20×30×60 (vedação)", funcao: "vedacao", grupo: "concreto_celular", pecas: { inteiro: "cc-20x30x60" }, comp: "101156", espCm: 20 },
"gs-7": { rotulo: "Bloco de gesso 7 cm (vazado)", funcao: "vedacao", grupo: "gesso", pecas: { inteiro: "gs-7x50x67" }, comp: "101157", espCm: 10 },
"gs-10": { rotulo: "Bloco de gesso 10 cm (maciço)", funcao: "vedacao", grupo: "gesso", pecas: { inteiro: "gs-10x50x67" }, comp: "101158", espCm: 10 },
"sc-15": { rotulo: "Tijolo de solo-cimento 7×15×30 (ecológico)", funcao: "vedacao", grupo: "solo_cimento", pecas: { inteiro: "sc-15x7x30" }, comp: "101160", espCm: 15 },
"bv-8": { rotulo: "Bloco de vidro canelado 8×19×19", funcao: "vedacao", grupo: "vidro", pecas: { inteiro: "bv-8x19x19" }, comp: "101164", espCm: 10 },
"bv-6": { rotulo: "Bloco de vidro veneziana 6×20×20", funcao: "vedacao", grupo: "vidro", pecas: { inteiro: "bv-6x20x20" }, comp: "101163", espCm: 10 },
"cob-cer": { rotulo: "Cobogó cerâmico 7×20×20", funcao: "vedacao", grupo: "cobogo_ceramico", pecas: { inteiro: "cob-cer-7x20x20" }, comp: "101162", espCm: 10 },
"cob-conc": { rotulo: "Cobogó de concreto 7×50×50", funcao: "vedacao", grupo: "cobogo_concreto", pecas: { inteiro: "cob-conc-7x50x50" }, comp: "101161", espCm: 10 }
};
var p = {
canaleta: { verga: { 10: "105026", 15: "105025", 20: "93191" }, contraverga: { 10: "105032", 15: "105031", 20: "93199" } },
premoldada: { verga: { 10: "105022", 15: "105021", 20: "93184" }, contraverga: { 10: "105028", 15: "105027", 20: "93194" } },
moldada: { verga: { 10: "105024", 15: "105023", 20: "93187" }, contraverga: { 10: "105030", 15: "105029", 20: "93197" } }
};
var q = "valor da edição anterior — conferir na edição vigente";
var r = { verga: "89995", cinta: "89995", contraverga: "89994" };
var s = "93200";
var t = {};
n.forEach(function (A) { t[A.id] = A; });
n.forEach(function (A) { var B = /^amarracao/.test(A.papel || "") && A.familia && o[A.familia], C = B && t[B.pecas.inteiro]; if (C) A.amarra = C.c; });
function u(A) {
if (!A || !A.parede) return null;
if (typeof A.parede === "object") return A.parede;
return j[A.parede] || null;
}
function v(A) {
if (!A) return { kg: null, fonte: "", metodo: "sem-fonte" };
if (A.massa && A.massa.kg != null) return A.massa;
var B = g();
if (A.blocos && B && B.pesoDe) {
var C = B.pesoDe(A.blocos), D = B.origemDoPeso ? B.origemDoPeso(A.blocos) : null;
if (C != null) return { kg: C, fonte: "js/blocos.js (" + A.blocos + (D && D.fabricante ? " — " + D.fabricante : "") + ")", metodo: D && D.metodo ? D.metodo : "referencia" };
}
return { kg: null, fonte: "sem fonte — conferir a ficha do fornecedor", metodo: "sem-fonte" };
}
function w(A, B) {
B = B || {};
var C = typeof A === "string" ? t[A] : A;
if (!C) return null;
var D = c(B.c, C.c), E = c(B.a, C.a), F = C.l;
var G = [], H = [], I = u(C);
function J(Aa, Ba, Ca, Da, Ea, Fa) { if (Da > 1e-5 && Ea > 1e-5 && Fa > 1e-5) G.push({ x: e(Aa), y: e(Ba), z: e(Ca), w: e(Da), h: e(Ea), d: e(Fa) }); }
var K = C.furos;
if (B.simples || (!K && !C.alveolos && !C.canaleta)) {
J(0, 0, -F / 2, D, E, F);
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id };
}
if (C.canaleta) {
var L = I ? I.ext : 0.02, M = Math.max(0.03, L);
J(0, 0, -F / 2, D, E, L);
var N = C.canaleta === "J" ? c(C.aBaixo, E - 0.05) : E;
J(0, 0, F / 2 - L, D, N, L);
J(0, 0, -F / 2 + L, D, M, F - 2 * L);
H.push({ eixo: "x", x: 0, y: M, z: -F / 2 + L, w: D, h: N - M, d: F - 2 * L, canal: true });
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id };
}
if (K && K.eixo === "z") {
var O = K.e || 0.015, P = K.nx || 1, Q = K.ny || 1;
var R = (D - (P + 1) * O) / P, S = (E - (Q + 1) * O) / Q;
for (var T = 0; T <= Q; T++) J(0, T * (S + O), -F / 2, D, O, F);
for (var U = 0; U <= P; U++) for (var V = 0; V < Q; V++)
J(U * (R + O), O + V * (S + O), -F / 2, O, S, F);
for (var W = 0; W < P; W++) for (var X = 0; X < Q; X++)
H.push({ eixo: "z", x: e(O + W * (R + O)), y: e(O + X * (S + O)), z: e(-F / 2), w: e(R), h: e(S), d: F, vazado: true });
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id, vazado: true };
}
if (K && K.eixo === "x") {
var Y = I.ext, Z = I.septo, _ = K.nz, $ = K.ny;
var aa = (F - 2 * Y - (_ - 1) * Z) / _, ba = (E - 2 * Y - ($ - 1) * Z) / $;
J(0, 0, -F / 2, D, E, Y);
J(0, 0, F / 2 - Y, D, E, Y);
J(0, 0, -F / 2 + Y, D, Y, F - 2 * Y);
J(0, E - Y, -F / 2 + Y, D, Y, F - 2 * Y);
for (var ca = 1; ca < _; ca++) J(0, Y, -F / 2 + Y + ca * aa + (ca - 1) * Z, D, E - 2 * Y, Z);
for (var da = 1; da < $; da++) J(0, Y + da * ba + (da - 1) * Z, -F / 2 + Y, D, Z, F - 2 * Y);
for (var ea = 0; ea < _; ea++) for (var fa = 0; fa < $; fa++)
H.push({ eixo: "x", x: 0, y: e(Y + fa * (ba + Z)), z: e(-F / 2 + Y + ea * (aa + Z)), w: D, h: e(ba), d: e(aa) });
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id, furoW: e(aa), furoH: e(ba) };
}
var ga = K ? K.nz : 1, ha;
if (C.alveolos != null) ha = C.alveolos;
else ha = K ? K.nx : 0;
if (B.c != null && C.c > 0 && ha > 0) ha = Math.max(0, Math.round(ha * D / C.c));
if (K && K.d && !C.alveolos) {
J(0, 0, -F / 2, D, E, F);
var ia = D / ha, ja = F / ga;
for (var ka = 0; ka < ha; ka++) for (var la = 0; la < ga; la++)
H.push({ eixo: "y", x: e((ka + 0.5) * ia - K.d / 2), y: 0, z: e(-F / 2 + (la + 0.5) * ja - K.d / 2), w: K.d, h: E, d: K.d, oculto: true });
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id };
}
var ma = I ? I.ext : 0.025, na = I ? I.septo : 0.025;
if (!(ha > 0)) { J(0, 0, -F / 2, D, E, F); return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id, macico: true }; }
J(0, 0, -F / 2, D, E, ma);
J(0, 0, F / 2 - ma, D, E, ma);
var oa = (D - (ha + 1) * na) / ha, pa = [], qa = [];
for (var ra = 0; ra < ha; ra++) pa.push(oa);
if (C.amarra && Math.abs(D - C.c) < 0.002 && (ha === 2 || ha === 3)) {
var sa = (C.amarra - 3 * na) / 2, ta = D - (ha + 1) * na - (ha - 1) * sa;
if (ta > 0.03) pa = ha === 3 ? [sa, ta, sa] : (B.inv ? [sa, ta] : [ta, sa]);
}
for (var ua = 0, va = 0; ua <= ha; ua++) { J(va, 0, -F / 2 + ma, na, E, F - 2 * ma); qa.push(va + na); va += na + (pa[ua] || 0); }
var wa = (F - 2 * ma - (ga - 1) * na) / ga;
for (var xa = 1; xa < ga; xa++) J(0, 0, -F / 2 + ma + xa * wa + (xa - 1) * na, D, E, na);
for (var ya = 0; ya < ha; ya++) for (var za = 0; za < ga; za++)
H.push({ eixo: "y", x: e(qa[ya]), y: 0, z: e(-F / 2 + ma + za * (wa + na)), w: e(pa[ya]), h: E, d: e(wa) });
return { caixas: G, furos: H, triangulos: G.length * 12, unidade: C.id, alveolo: { w: e(oa), d: e(wa) } };
}
function x(A, B, C) {
if (!A || !B) return false;
var D = C > 0 ? B.l / 2 : -B.l / 2, E = 0, F = 0, G = 0;
A.caixas.forEach(function (I) { F = Math.max(F, I.x + I.w); G = Math.max(G, I.y + I.h); });
A.caixas.forEach(function (I) {
var J = C > 0 ? Math.abs(I.z + I.d - D) < 1e-4 : Math.abs(I.z - D) < 1e-4;
if (J) E += I.w * I.h;
});
var H = A.furos.some(function (I) {
if (I.oculto || I.canal) return false;
return C > 0 ? Math.abs(I.z + I.d - D) < 1e-4 : Math.abs(I.z - D) < 1e-4;
});
return !H && E >= F * G - 1e-6;
}
function y(A) {
var B = 0; if (!A) return 0;
A.caixas.forEach(function (C) { B += C.w * C.h * C.d; });
return B;
}
var z = {
JUNTA: h, FONTES: i, PAREDE: j, UNIDADES: n, FAMILIAS: o,
VERGA_SINAPI: p, ENCUNHAMENTO_SINAPI: s, GRAUTE_SINAPI: r, AVISO_EDICAO: q,
unidade: function (A) { return t[String(A)] || null; },
familia: function (A) { var B = o[String(A)]; if (!B) return null; var C = f(B); C.id = String(A); return C; },
listarFamilias: function () { return Object.keys(o).map(function (A) { return { id: A, rotulo: o[A].rotulo, funcao: o[A].funcao, grupo: o[A].grupo }; }); },
peca: function (A, B) { var C = o[A]; if (!C) return null; var D = C.pecas[B]; return D ? t[D] : null; },
geometria: w,
faceCheia: x,
volumeSolido: y,
massa: function (A) { return v(t[A]); },
massaCalculada: function (A) {
var B = t[A]; if (!B) return null;
var C = w(B), D = y(C);
var E = (B.grupo === "concreto" || B.grupo === "cobogo_concreto") ? 2200 : (/^ceramico|^tijolo|^cobogo_ceramico/.test(B.grupo) ? 1800 : null);
if (E == null) return { kg: null, formula: "NÃO CALCULADO — sem massa específica de fonte para o grupo " + B.grupo + "; use a do fabricante", gama: null };
return { kg: Math.round(D * E * 100) / 100, formula: "volume das caixas da peça (" + e(D * 1e3) + " L) × " + E + " kg/m³ — CALCULADO, não publicado", gama: E };
},
pecasPorM2: function (A, B) {
var C = t[A]; if (!C) return 0;
var D = B != null ? c(B, h) : h;
return e(1 / ((C.c + D) * (C.a + D)));
},
ficha: function (A) {
var B = t[A]; if (!B) return null;
var C = w(B), D = v(B);
var E = [{ doc: i.SINAPI.doc, item: B.sinapi ? "insumo " + B.sinapi : "sem insumo SINAPI", url: i.SINAPI.url }];
if (B.grupo === "concreto") E.push({ doc: i.NBR6136.doc, item: (B.foraTabela ? "" : "Tabela 2 (dimensões nominais), ") + "Tabela 4 (paredes), Tabelas 1 e 6 (classe e pavimentos)", url: i.NBR6136.url });
else if (/^ceramico/.test(B.grupo)) E.push({ doc: i.NBR15270.doc, item: (B.foraTabela ? "" : "Tabelas 3 e 4 (dimensões nominais), ") + "Tabela 2 e item 5.2 (parede e septo)", url: i.NBR15270.url });
if (B.blocos) E.push({ doc: i.BLOCOS_JS.doc, item: B.blocos, url: null });
var F = (B.conferir || []).slice();
if (B.foraTabela) F.push(B.grupo === "concreto"
? "medida de catálogo de fabricante, fora das dimensões nominais da Tabela 2 da NBR 6136-1:2026"
: "medida de catálogo de fabricante: fora das dimensões nominais conferidas aqui na Tabela 4 da NBR 15270-1:2023");
if (B.parede === "ceramico_vedacao") F.push("septo de 6 mm: a NBR 15270-1:2023 não traz mínimo de septo para o VED15 (só a soma das paredes ≥ 20 mm, item 5.2) — padrão de geometria, conferir a ficha do fornecedor");
if (B.grupo === "tijolo_macico") F.push("a medida comercial do tijolo (SINAPI) não é uma das dimensões nominais da Tabela 5 da NBR 15270-1:2023 (largura 90, 115 ou 140 mm; altura 53, 57, 65, 90 ou 115 mm; comprimento 190, 240 ou 290 mm) — conferir a ficha do fornecedor");
(B.fontes || []).forEach(function (G) { E.push(G); });
return {
id: B.id, nome: B.nome, grupo: B.grupo,
real: { l: B.l, a: B.a, c: B.c },
nominal: { l: d(B.l + h), a: d(B.a + h), c: d(B.c + h) },
junta: h,
furos: B.furos ? { eixo: B.furos.eixo, n: w(B).furos.length, orientacao: B.furos.eixo === "x" ? "horizontal, paralelos à parede" : "vertical" } : (B.alveolos != null ? { eixo: "y", n: B.alveolos, orientacao: "vertical (alvéolos)" } : (B.canaleta ? { eixo: "x", n: 1, orientacao: "canal aberto em cima (canaleta " + B.canaleta + ")" } : null)),
parede: u(B),
massa: D, massaCalculada: this.massaCalculada(A),
pecasPorM2: this.pecasPorM2(A), sinapi: B.sinapi || null,
triangulos: C.triangulos, fontes: E, conferir: F, nota: B.nota || ""
};
}
};
a.AlvUnidades = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
