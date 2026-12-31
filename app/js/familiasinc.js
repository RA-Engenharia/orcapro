/*RA:f72bd9a4413f14bd4e9c269dcdc860bc:b51f3c2e7367d6e663bfbd8843d5ead7*/
(function (a) {
"use strict";
function b(w, x) { if (a[w]) return a[w]; if (typeof require === "function") { try { return require(x); } catch (y) {} } return null; }
var c = b("FamiliasRA", "./familiasra.js");
if (!c || !c.registrar) return;
var d = "2026-10-21";
function e(w, x, y, z, A, B) { return { nome: w, tipoDado: x, escopo: B || "tipo", valor: y, grupo: z, descricao: A || "" }; }
function f(w, x, y, z, A) { return { nome: w, tipoDado: x, escopo: "instancia", formula: y, grupo: z, descricao: A || "" }; }
var g = [
e("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI — só quando o tipo não tem composição SINAPI (provisório = o maior preço público lido)"),
e("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"),
e("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
e("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"),
e("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"),
e("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório")
];
var h = {"INC-PLACA-S12-40X20": ["ED-50205",19.01,"S12 38 × 19 cm"],"INC-PLACA-S12-26X13": ["ED-50205",19.01,"S12 38 × 19 cm (tamanho maior que o da placa)"],"INC-PLACA-S1-40X20": ["ED-50202",19.01,"S1 38 × 19 cm"],"INC-PLACA-E5-20X20": ["ED-50199",16.03,"E5 30 × 30 cm"],"INC-PLACA-S17-15X15": ["ED-29411",11.23,"S17 15 × 15 cm"],"INC-PLACA-E12": ["ED-29395",66.71,"E12 instalada em piso, 100 × 100 cm"]};
var i = [
e("Ref_fixacao_cod", "texto", "", "Catálogo e preço", "Código da referência com fixação (SETOP-MG)"),
e("Ref_fixacao_valor", "numero", 0, "Catálogo e preço", "R$ por unidade da referência com fixação incluída"),
e("Ref_fixacao_fonte", "texto", "", "Catálogo e preço", "Fonte da referência de fixação")
];
function j(w, x, y, z, A) { w.Preco_unitario = x; w.Fonte_preco = y; w.Data_preco = d; w.Peca_catalogo = z; w.Preco_provisorio = true; w.Motivo_preco = A; return w; }
var k = "a SINAPI 06/2026 só tem o INSUMO da placa (sem a fixação); valor = o maior preço público lido em MG para o tamanho";
var l = [
{ id: "saida-40x20", nome: "SAÍDA (S12) acima da porta — 0,40 × 0,20 m", v: { Codigo_simbolo: "S12", Funcao: "saida", Pictograma: 1, Largura: 0.40, Altura: 0.20, Cor: "#1b7a3a" },
p: [27.96, "PROVISÓRIO: SINAPI MG 06/2026 insumo 37558 (placa fotoluminescente 20 × 40 cm, PVC 2 mm, NBR 16820) R$ 27,96 — o maior; SETOP-MG 08/2023 ED-50205 (S12 38 × 19 cm, com fixação) R$ 19,01", "INC-PLACA-S12-40X20"] },
{ id: "saida-26x13", nome: "SAÍDA (S12) acima da porta — 0,26 × 0,13 m (leitura até 8 m)", v: { Codigo_simbolo: "S12", Funcao: "saida", Pictograma: 1, Largura: 0.26, Altura: 0.13, Cor: "#1b7a3a" },
p: [15.00, "PROVISÓRIO: SINAPI MG 06/2026 insumo 37539 (placa fotoluminescente 13 × 26 cm, PVC 2 mm, NBR 16820) R$ 15,00", "INC-PLACA-S12-26X13"] },
{ id: "rota-40x20", nome: "Orientação da rota (S1/S2, seta) — 0,40 × 0,20 m", v: { Codigo_simbolo: "S1/S2", Funcao: "orientacao", Pictograma: 2, Largura: 0.40, Altura: 0.20, Cor: "#1b7a3a" },
p: [27.96, "PROVISÓRIO: SINAPI MG 06/2026 insumo 37558 (20 × 40 cm) R$ 27,96 — o maior; SETOP-MG 08/2023 ED-50202/ED-50201 (S1/S2 38 × 19 cm, com fixação) R$ 19,01", "INC-PLACA-S1-40X20"] },
{ id: "extintor-20x20", nome: "Extintor (E5) acima do equipamento — 0,20 × 0,20 m", v: { Codigo_simbolo: "E5", Funcao: "equipamento", Pictograma: 3, Largura: 0.20, Altura: 0.20, Cor: "#c62828", Vermelha: 1 },
p: [17.35, "PROVISÓRIO: SINAPI MG 06/2026 insumo 37556 (20 × 20 cm) R$ 17,35 — o maior; SETOP-MG 08/2023 ED-50199 (E5 30 × 30 cm, com fixação) R$ 16,03", "INC-PLACA-E5-20X20"] },
{ id: "pavimento-15x15", nome: "Número do pavimento (S17) na escada — 0,15 × 0,15 m", v: { Codigo_simbolo: "S17", Funcao: "pavimento", Pictograma: 4, Largura: 0.15, Altura: 0.15, Cor: "#1b7a3a" },
p: [11.23, "PROVISÓRIO: SETOP-MG 08/2023 ED-29411 (S17 15 × 15 cm, com fixação) R$ 11,23 — o maior; SINAPI MG 06/2026 insumo 37557 (14 × 14 cm) R$ 8,96", "INC-PLACA-S17-15X15"] },
{ id: "piso-E12", nome: "Sinalização de piso E12 (extintor em garagem/depósito) — 1,00 × 1,00 m", v: { Codigo_simbolo: "E12", Funcao: "piso", Pictograma: 5, Largura: 1.00, Altura: 1.00, Cor: "#c62828", Altura_base_padrao: 0, No_piso: 1, Vermelha: 1 },
p: [66.71, "PROVISÓRIO: SETOP-MG 08/2023 ED-29395 (E12 instalada em piso, 100 × 100 cm, com fixação) R$ 66,71 — única referência lida (base de 2023: atualizar)", "INC-PLACA-E12"] }
];
var m = "0.001 + Espessura";
var n = "Altura_base + Altura/2";
function o(w, x, y, z) { var A = { id: w, nome: x, visivel: y, material: "Branco", cor: "#f4f4f2" }; Object.keys(z).forEach(function (B) { A[B] = z[B]; }); return A; }
var p = "No_piso = 0 e Pictograma = ";
var q = [
{ id: "placa", nome: "Placa (verde)", forma: "caixa", visivel: "Vermelha = 0", x: "0", y: "se(No_piso = 1; 0; Altura_base)", z: "se(No_piso = 1; Altura/2 + 0.05; 0.001 + Espessura/2)", dx: "Largura", dy: "se(No_piso = 1; Espessura; Altura)", dz: "se(No_piso = 1; Altura; Espessura)", material: "Branco", cor: "#1b7a3a" },
{ id: "placa-v", nome: "Placa (vermelha)", forma: "caixa", visivel: "Vermelha = 1", x: "0", y: "se(No_piso = 1; 0; Altura_base)", z: "se(No_piso = 1; Altura/2 + 0.05; 0.001 + Espessura/2)", dx: "Largura", dy: "se(No_piso = 1; Espessura; Altura)", dz: "se(No_piso = 1; Altura; Espessura)", material: "Vermelho", cor: "#c62828" },
o("pic-saida-cabeca", "Pictograma saída: cabeça", p + "1", { forma: "cilindro", eixo: "z", x: "-Altura*0.55", y: n + " + Altura*0.22", z: m, raio: "Altura*0.07", altura: "0.0005" }),
o("pic-saida-tronco", "Pictograma saída: tronco", p + "1", { forma: "caixa", x: "-Altura*0.55", y: n + " - Altura*0.3", z: m + " + 0.00025", dx: "Altura*0.16", dy: "Altura*0.42", dz: "0.0005" }),
o("pic-saida-seta", "Pictograma saída: seta", p + "1", { forma: "extrusao", plano: "frente", x: "0", y: "0", z: m, altura: "0.0005",
contorno: [["-Altura*0.2", n + " + Altura*0.07"], ["Altura*0.35", n + " + Altura*0.07"], ["Altura*0.35", n + " + Altura*0.2"], ["Altura*0.65", n], ["Altura*0.35", n + " - Altura*0.2"], ["Altura*0.35", n + " - Altura*0.07"], ["-Altura*0.2", n + " - Altura*0.07"]] }),
o("pic-rota-seta", "Pictograma orientação: seta", p + "2", { forma: "extrusao", plano: "frente", x: "0", y: "0", z: m, altura: "0.0005",
contorno: [["-Altura*0.7", n + " + Altura*0.1"], ["Altura*0.2", n + " + Altura*0.1"], ["Altura*0.2", n + " + Altura*0.28"], ["Altura*0.7", n], ["Altura*0.2", n + " - Altura*0.28"], ["Altura*0.2", n + " - Altura*0.1"], ["-Altura*0.7", n + " - Altura*0.1"]] }),
o("pic-ext-corpo", "Pictograma equipamento: cilindro", p + "3", { forma: "cilindro", eixo: "y", x: "0", y: n + " - Altura*0.36", z: m, raio: "Altura*0.14", altura: "Altura*0.5" }),
o("pic-ext-cabeca", "Pictograma equipamento: válvula", p + "3", { forma: "caixa", x: "Altura*0.05", y: n + " + Altura*0.16", z: m + " + 0.00025", dx: "Altura*0.3", dy: "Altura*0.1", dz: "0.0005" }),
o("pic-pav", "Pictograma pavimento: algarismo", p + "4", { forma: "caixa", x: "0", y: n + " - Altura*0.31", z: m + " + 0.00025", dx: "Altura*0.14", dy: "Altura*0.62", dz: "0.0005" }),
o("pic-piso-corpo", "Pictograma piso: cilindro", "No_piso = 1", { forma: "cilindro", eixo: "z", x: "0", y: "Espessura + Altura*0.14", z: "Altura/2 + 0.05 - Altura*0.3", raio: "Altura*0.14", altura: "Altura*0.5" })
];
c.registrar([{
id: "inc-placa", nome: "Placa de sinalização de emergência (IT 15 CBMMG)", categoria: "equipamento", hospedagem: "livre",
descricao: "Placa fotoluminescente de sinalização de emergência (saída, orientação, equipamento, pavimento, piso). Origem na face da parede, no piso; a placa fica com a BASE em Altura_base (IT 15: 1,80 m; a de saída acima da porta, a no máximo 0,10 m da verga). Área ≥ L²/2000 (IT 15 Anexo A); espessura 2 mm (SINAPI 37558). Dimensões pela distância de leitura (IT 15 Anexo A Tabela 1, que adota a NBR 13434-2). O pictograma é esquemático (desenho), não a arte oficial do Anexo B.",
avisos: ["Pictograma esquemático: a arte oficial (IT 15 Anexo B / NBR 13434-2) não é desenhada; o que vale é a forma, a cor, a cota e o código do símbolo."],
parametros: [
e("Codigo_simbolo", "texto", "S12", "Sinalização", "Código do símbolo da IT 15 (Anexo B): S12 saída, S1/S2 orientação, E5 extintor, S17 pavimento, E12 piso"),
e("Funcao", "texto", "saida", "Sinalização", "saida · orientacao · equipamento · pavimento · piso"),
e("Pictograma", "inteiro", 1, "Sinalização", "Desenho do símbolo: 1 saída · 2 orientação · 3 equipamento · 4 pavimento · 5 piso"),
e("Largura", "comprimento", 0.40, "Dimensões"), e("Altura", "comprimento", 0.20, "Dimensões"),
e("Espessura", "comprimento", 0.002, "Dimensões", "Espessura da placa: 2 mm (SINAPI 37558/37539/37556/37557: placa fotoluminescente em PVC 2 mm, NBR 16820)"),
e("Cor", "texto", "#1b7a3a", "Materiais", "Verde (saída/orientação) ou vermelho (equipamento), fotoluminescente"),
e("Vermelha", "inteiro", 0, "Materiais", "1 = placa de equipamento (fundo vermelho, IT 15 Anexo B)"),
e("Altura_base_padrao", "comprimento", 1.80, "Norma", "IT 15 6.1.1 a 6.1.4: base da placa a 1,80 m do piso (a de saída fica acima da porta)"),
e("No_piso", "inteiro", 0, "Sinalização", "1 = sinalização de piso (E12, deitada no chão, à frente do equipamento)"),
e("Altura_base", "comprimento", 1.80, "Restrições", "Do piso à base da placa", "instancia"),
e("Distancia_leitura", "comprimento", 4.0, "Norma", "Distância de leitura L (m), mínimo 4 m (IT 15 Anexo A)", "instancia"),
e("Seta", "texto", "", "Sinalização", "Placa de orientação: direita / esquerda (sentido da saída visto de frente para a placa)", "instancia"),
e("Fotoluminescente", "simnao", true, "Sinalização", "IT 15 6.3 e), f): orientação, salvamento e equipamentos fotoluminescentes"),
f("Area_minima", "numero", "max(Distancia_leitura; 4)^2/2000", "Norma", "A ≥ L²/2000 (m²) — IT 15 Anexo A"),
f("Conforme", "numero", "se(Largura*Altura >= Area_minima - 0.000001; 1; 0)", "Norma", "1 se a placa tem a área mínima para a distância de leitura"),
f("Distancia_maxima", "numero", "(2000*Largura*Altura)^0.5", "Norma", "Maior distância de leitura (m) que a placa atende: L = (2000·A)^0,5 (IT 15 Anexo A nota 1)")
].concat(g).concat(i),
tipos: l.map(function (w) { var x = j(JSON.parse(JSON.stringify(w.v)), w.p[0], w.p[1], w.p[2], k), y = h[w.p[2]]; if (y) { x.Ref_fixacao_cod = y[0]; x.Ref_fixacao_valor = y[1]; x.Ref_fixacao_fonte = "SETOP-MG 08/2023 " + y[0] + " (placa fotoluminescente " + y[2] + ", inclusive fixação) R$ " + String(y[1]).replace(".", ","); } return { id: w.id, nome: w.nome, valores: x }; }),
solidos: q,
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Placa de sinalização de emergência fotoluminescente (IT 15 CBMMG)" }
}]);
var r = "Intelbras (backend.intelbras.com): ";
c.registrar([{
id: "inc-luminaria", nome: "Luminária de emergência (IT 13 CBMMG)", categoria: "luminaria", hospedagem: "livre",
descricao: "Luminária de emergência de aclaramento (bloco autônomo de 30 LEDs). Origem na face da parede, no piso; o corpo fica a Altura_montagem. IT 13: até 15 m entre pontos; abaixo de 2,5 m, ≤ 30 V. Cotas do corpo: ficha Intelbras LEA 30 / LEA 31.",
avisos: ["Balizamento (placa luminosa de saída) e luminárias de embutir/2 faróis: sem tipo nesta família (nenhuma ficha com preço lido) — ver dados-fonte/hidro/familias/fichas-1b.json."],
parametros: [
e("Funcao", "texto", "aclaramento", "Elétrica", "aclaramento · balizamento"),
e("Sistema", "texto", "bloco autonomo", "Elétrica", "bloco autônomo · centralizado"),
e("Tensao_V", "numero", 30, "Elétrica", "Tensão nas lâmpadas (V). IT 13 5.5: ≤ 30 V abaixo de 2,5 m (ou DR 30 mA + 10 A). Bloco autônomo de LED: a bateria é de 3,7 V (ficha)"),
e("Fluxo_lm", "numero", 0, "Fotometria", "Fluxo luminoso máximo (lm). 0 = não declarado pela base de preço (SINAPI): conferir na ficha (NBR 10898:2023 6.1.2.4: ≥ 300 lm ou estudo luminotécnico — cópia não licenciada)"),
e("Fluxo_min_lm", "numero", 0, "Fotometria", "Fluxo luminoso mínimo (lm) da ficha; 0 = não declarado"),
e("Autonomia_h", "numero", 0, "Elétrica", "Autonomia (h) no fluxo máximo. 0 = não declarada: conferir (NBR 10898:2023 4.9: mínimo 2 h — cópia não licenciada; a IT 13 da biblioteca (1ª ed., Portaria 5/2005) cita a NBR 10898/1999; edição adotada em MG: conferir)"),
e("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha"), e("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"),
e("Link_ficha", "texto", "", "Catálogo e preço", "Manual ou datasheet do fabricante"), e("Pagina_ficha", "inteiro", 0, "Catálogo e preço", "Página do PDF com as cotas"),
e("Largura", "comprimento", 0.160, "Dimensões", "Largura (L) da ficha"), e("Altura", "comprimento", 0.041, "Dimensões", "Altura (A) da ficha"), e("Profundidade", "comprimento", 0.0256, "Dimensões", "Profundidade (P) da ficha"),
e("Altura_montagem", "comprimento", 2.30, "Restrições", "Do piso ao centro da luminária", "instancia")
].concat(g),
tipos: [
{ id: "led30-2w", nome: "Bloco autônomo 30 LEDs 2 W (SINAPI 97599) — forma do Intelbras LEA 30", codigo: "97599", fonte: "SINAPI 06/2026 97599 — LUMINÁRIA DE EMERGÊNCIA, COM 30 LÂMPADAS LED DE 2 W, SEM REATOR - FORNECIMENTO E INSTALAÇÃO", valores: { Fabricante: "(a SINAPI não cita marca)", Modelo: "forma do Intelbras LEA 30" } },
{ id: "lea30", nome: "Intelbras LEA 30 — 30 LEDs, 160 × 41 × 25,6 mm", codigo: "97599", fonte: "SINAPI 06/2026 97599 (composição da mesma classe: bloco autônomo de 30 LEDs; a SINAPI não cita marca) · ficha Intelbras LEA 30",
valores: { Fabricante: "Intelbras", Modelo: "LEA 30", Link_ficha: "https://backend.intelbras.com/sites/default/files/2023-05/Manual_LEA_30_01-23_site%5B1%5D.pdf", Pagina_ficha: 1, Largura: 0.160, Altura: 0.041, Profundidade: 0.0256, Tensao_V: 3.7, Fluxo_lm: 100, Fluxo_min_lm: 55, Autonomia_h: 3 } },
{ id: "lea31", nome: "Intelbras LEA 31 — 30 LEDs, 175 × 48 × 28 mm", codigo: "97599", fonte: "SINAPI 06/2026 97599 (composição da mesma classe: bloco autônomo de 30 LEDs; a SINAPI não cita marca) · ficha Intelbras LEA 31",
valores: { Fabricante: "Intelbras", Modelo: "LEA 31", Link_ficha: "https://backend.intelbras.com/sites/default/files/2024-10/Datasheet%20LEA31.pdf", Pagina_ficha: 1, Largura: 0.175, Altura: 0.048, Profundidade: 0.028, Tensao_V: 3.7, Fluxo_lm: 100, Fluxo_min_lm: 50, Autonomia_h: 2 } }
],
solidos: [
{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "Altura_montagem - Altura/2", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "Branco" },
{ id: "lente", nome: "Faixa de LEDs", forma: "caixa", x: "0", y: "Altura_montagem - Altura*0.25", z: "Profundidade + 0.0005", dx: "Largura*0.82", dy: "Altura*0.5", dz: "0.001", material: "Vidro" },
{ id: "teste", nome: "Botão de teste e LED de carga", forma: "cilindro", eixo: "z", x: "Largura*0.4", y: "Altura_montagem + Altura*0.3", z: "Profundidade", raio: "0.0035", altura: "0.001", material: "Vermelho" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Luminária de emergência" }
}]);
var s = "a SINAPI 06/2026 não tem composição de extintor de pó ABC; valor = o maior preço público lido";
var t = "https://www.aecweb.com.br/produto/";
var u = {
"abc4": { mod: "KB-P4ABC55", H: 0.445, D: 0.137, M: 6.1, cap: "2-A:20-B:C", url: t + "extintor-portatil-com-carga-de-po-abc-linha-convencional/38687" },
"abc6-3a": { mod: "KB-P6ABC55", H: 0.590, D: 0.137, M: 8.7, cap: "3-A:20-B:C", url: t + "extintor-portatil-com-carga-de-po-abc-linha-convencional/38687" },
"abc-40b": { mod: "KB-P12ABC55 (referência: 6-A:40-B:C)", H: 0.705, D: 0.177, M: 16, url: t + "extintor-portatil-com-carga-de-po-abc-linha-convencional/38687", referencia: true },
"pqs4bc": { mod: "KB-P4BCK95", H: 0.445, D: 0.137, M: 6.1, cap: "20-B:C", url: t + "extintor-portatil-com-carga-de-po-bc/38681" },
"pqs6bc": { mod: "KB-P6BCK95", H: 0.590, D: 0.137, M: 8.7, cap: "20-B:C", url: t + "extintor-portatil-com-carga-de-po-bc/38681" },
"pqs8bc": { mod: "KB-P8BCK95", H: 0.525, D: 0.177, M: 11.5, cap: "40-B:C", url: t + "extintor-portatil-com-carga-de-po-bc/38681" },
"pqs12bc": { mod: "KB-P12BCK95", H: 0.705, D: 0.177, M: 16, cap: "40-B:C", url: t + "extintor-portatil-com-carga-de-po-bc/38681" },
"agua10": { mod: "Convencional, água 10 L", H: 0.685, D: 0.177, M: 14.3, cap: "2-A", url: t + "extintor-portatil-com-carga-de-agua/38682" },
"co2-4": { mod: "KB-CO2-4", H: 0.470, D: 0.165, M: 14.1, cap: "5-B:C", url: t + "extintor-portatil-com-carga-de-co/38683", corneta: 1 },
"co2-6": { mod: "KB-CO2-6", H: 0.620, D: 0.165, M: 19, cap: "5-B:C", url: t + "extintor-portatil-com-carga-de-co/38683", corneta: 1 }
};
function v(w, x, y, z, A, B, C, D, E) {
var F = u[w];
if (F && F.cap) A = F.cap;
var G = { id: w, nome: x, valores: { Agente: y, Carga: z, Capacidade_extintora: A, Classe: B } };
if (F) {
G.valores.Fabricante = "Kidde Brasil"; G.valores.Modelo = F.mod; G.valores.Link_ficha = F.url; G.valores.Pagina_ficha = 1;
G.valores.Diametro = F.D; G.valores.Altura_total = F.H; G.valores.Peso_kg = F.M; G.valores.Corneta = F.corneta || 0; G.valores.Ficha_referencia = !!F.referencia;
}
if (C) { G.codigo = C; G.fonte = D; }
if (E) j(G.valores, E[0], E[1], E[2], s);
return G;
}
c.registrar([{
id: "inc-extintor", nome: "Extintor portátil (IT 16 CBMMG)", categoria: "equipamento", hospedagem: "livre",
descricao: "Extintor portátil de parede com suporte. Origem na face da parede, no piso; a ALÇA fica em Altura_alca (IT 16 5.2.2.2: ≤ 1,60 m) e a base do extintor ≥ 0,20 m do piso. Cilindro, válvula, alavanca, mangueira e suporte pelas cotas da ficha Kidde Brasil do tipo (Ø e altura); o ombro do cilindro e a mangueira são desenho.",
avisos: ["Ombro do cilindro, alavanca, mangueira e suporte: proporções de desenho; Ø, altura e peso são da ficha do tipo. A ficha dá a carga em litros para o pó."],
parametros: [
e("Agente", "texto", "Pó ABC", "Extintor", "Agente extintor"),
e("Carga", "texto", "4 kg", "Extintor", "Carga nominal"),
e("Capacidade_extintora", "texto", "2-A:20-B:C", "Extintor", "Capacidade extintora do rótulo (IT 16 Tabela 1: mínimo pó ABC 2-A:20-B:C; pó BC 20-B:C; água 2-A; CO2 5-B:C)"),
e("Classe", "texto", "ABC", "Extintor", "Classes de fogo"),
e("Diametro", "comprimento", 0.137, "Dimensões", "Ø do cilindro (ficha Kidde Brasil do tipo)"),
e("Altura_total", "comprimento", 0.445, "Dimensões", "Altura total com a válvula (ficha Kidde Brasil do tipo)"),
e("Peso_kg", "numero", 6.1, "Dimensões", "Peso bruto aproximado (ficha)"),
e("Corneta", "inteiro", 0, "Dimensões", "1 = com difusor/corneta (CO2)"),
e("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha"), e("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"),
e("Link_ficha", "texto", "", "Catálogo e preço", "Página do produto no portal de catálogos"), e("Pagina_ficha", "inteiro", 0, "Catálogo e preço", "Página"),
e("Ficha_referencia", "simnao", false, "Catálogo e preço", "As cotas são de um produto de referência (o tipo é uma exigência, não um produto)"),
e("Altura_alca", "comprimento", 1.50, "Restrições", "Do piso à alça de manuseio (IT 16 5.2.2.2: no máximo 1,60 m; 1,50 m = critério RA)", "instancia"),
f("Base", "comprimento", "Altura_alca - Altura_total", "Norma", "Do piso à parte de baixo do extintor (IT 16 5.2.2.2: ≥ 0,20 m)"),
f("Conforme", "numero", "se(Altura_alca <= 1.6 + 0.000001 e Base >= 0.2 - 0.000001; 1; 0)", "Norma", "1 se a alça ≤ 1,60 m e a base ≥ 0,20 m (IT 16 5.2.2.2)")
].concat(g),
tipos: [
v("abc4", "Pó ABC 4 kg — 2-A:20-B:C", "Pó ABC", "4 kg", "2-A:20-B:C", "ABC", "", "", [352.90, "PROVISÓRIO: maior preço público lido em 21/10/2026 — varejo (Magazine Luiza, extintor pó ABC 4 kg Resil Gold 2A:20BC) R$ 352,90; IOPES-ES 05/2026 160607 (ABC 2A-20B:C 4 kg com suporte) R$ 185,71; SUDECAP-BH 04/2026 73.55.33 (ABC 4 kg 2-A:20-B:C) R$ 146,92", "INC-EXT-ABC4"]),
v("abc6-3a", "Pó ABC 6 kg — 3-A:20-B:C (risco médio/alto)", "Pó ABC", "6 kg", "3-A:20-B:C", "ABC", "", "", [352.90, "PROVISÓRIO: maior preço público lido para o ABC 6 kg: ORSE-SE 01511 R$ 226,94; GOINFRA 04/2026 085006 R$ 225,27 (lida em orcamentor.com, fonte secundária); SETOP-MG ED-50193 R$ 212,44; IOPES-ES 160605 R$ 198,82. Nenhum varejo de 6 kg foi lido, e o de 4 kg custa R$ 352,90 (Magazine Luiza, 21/10/2026): adotado esse piso, porque o 6 kg não custa menos que o 4 kg (incerto = preço mais alto); rótulo 3-A:20-B:C: ficha de fabricante (AECweb) — conferir no produto comprado e cotar", "INC-EXT-ABC6-3A"]),
v("abc-40b", "Extintor classe B ≥ 40-B (especificar fabricante) — risco médio/alto em garagem", "Pó ABC", "a especificar", "3-A:40-B:C = exigência das Tabelas 4 e 5 da IT 16, não rótulo de produto — especificar fabricante", "ABC", "", "", [352.90, "PROVISÓRIO — cotar com fornecedor: maior preço público lido para extintor de pó (varejo Magazine Luiza, 21/10/2026, ABC 4 kg R$ 352,90; SINAPI MG 06/2026 101911 PQS 12 kg BC R$ 276,55 e 101910 8 kg R$ 241,93 são menores). 3-A:40-B:C = exigência das Tabelas 4 e 5 da IT 16 (Tabela 5: PDF p.7), não rótulo de produto: nenhum com 40-B declarado foi achado em fonte", "INC-EXT-ABC-40B"]),
v("pqs4bc", "Pó BC 4 kg (SINAPI 101908)", "Pó BC", "4 kg", "conferir no rótulo (mínimo 20-B:C)", "BC", "101908", "SINAPI 06/2026 101908 — EXTINTOR PQS 4 KG CLASSE BC"),
v("pqs6bc", "Pó BC 6 kg (SINAPI 101909)", "Pó BC", "6 kg", "conferir no rótulo (mínimo 20-B:C)", "BC", "101909", "SINAPI 06/2026 101909"),
v("pqs8bc", "Pó BC 8 kg (SINAPI 101910)", "Pó BC", "8 kg", "conferir no rótulo (mínimo 20-B:C)", "BC", "101910", "SINAPI 06/2026 101910"),
v("pqs12bc", "Pó BC 12 kg (SINAPI 101911)", "Pó BC", "12 kg", "conferir no rótulo (mínimo 20-B:C)", "BC", "101911", "SINAPI 06/2026 101911"),
v("agua10", "Água pressurizada 10 L (SINAPI 101905)", "Água", "10 L", "conferir no rótulo (mínimo 2-A)", "A", "101905", "SINAPI 06/2026 101905"),
v("co2-4", "CO2 4 kg (SINAPI 101906)", "CO2", "4 kg", "conferir no rótulo (mínimo 5-B:C)", "BC", "101906", "SINAPI 06/2026 101906"),
v("co2-6", "CO2 6 kg (SINAPI 101907)", "CO2", "6 kg", "conferir no rótulo (mínimo 5-B:C)", "BC", "101907", "SINAPI 06/2026 101907")
],
solidos: [
{ id: "placa-suporte", nome: "Placa do suporte de parede", forma: "caixa", x: "0", y: "Base + Altura_total*0.45 - 0.10", z: "0.003", dx: "0.08", dy: "0.20", dz: "0.006", material: "Preto" },
{ id: "cinta", nome: "Cinta do suporte", forma: "cilindro", eixo: "y", x: "0", y: "Base + Altura_total*0.45", z: "0.02 + Diametro/2", raio: "Diametro/2 + 0.004", altura: "0.035", material: "Preto" },
{ id: "cilindro", nome: "Cilindro", forma: "revolucao", eixo: "y", x: "0", y: "Base", z: "0.02 + Diametro/2",
perfil: [["Diametro/2*0.62", "0"], ["Diametro/2*0.9", "Altura_total*0.012"], ["Diametro/2", "Altura_total*0.05"], ["Diametro/2", "Altura_total*0.74"], ["Diametro/2*0.93", "Altura_total*0.80"], ["Diametro/2*0.55", "Altura_total*0.86"], ["Diametro/2*0.22", "Altura_total*0.88"]],
material: "Vermelho" },
{ id: "valvula", nome: "Válvula", forma: "cilindro", eixo: "y", x: "0", y: "Base + Altura_total*0.86", z: "0.02 + Diametro/2", raio: "Diametro*0.16", altura: "Altura_total*0.1", material: "Preto" },
{ id: "alavanca", nome: "Alavanca e alça de manuseio", forma: "caixa", x: "0", y: "Base + Altura_total - 0.012", z: "0.02 + Diametro/2", dx: "0.03", dy: "0.012", dz: "Diametro*0.9", material: "Preto" },
{ id: "mangueira", nome: "Mangueira", forma: "cilindro", eixo: "y", x: "Diametro/2*0.55", y: "Base + Altura_total*0.3", z: "0.02 + Diametro/2 + Diametro/2*0.78", raio: "0.0075", altura: "Altura_total*0.56", material: "Preto" },
{ id: "corneta", nome: "Difusor (corneta) do CO2", forma: "revolucao", eixo: "y", visivel: "Corneta = 1", x: "Diametro/2*0.55", y: "Base + Altura_total*0.1", z: "0.02 + Diametro/2 + Diametro/2*0.78",
perfil: [["0.0075", "Altura_total*0.2"], ["0.03", "0.0"], ["0.0075", "0.0"]], material: "Preto" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Extintor de incêndio portátil" }
}]);
c.registrar([{
id: "acs-barra", nome: "Barra de apoio do sanitário acessível (NBR 9050)", categoria: "equipamento", hospedagem: "livre",
descricao: "Barra de apoio de aço inox, de seção circular, afastada 40 mm da parede (face interna), fixada por suportes nas pontas (sanitário acessível). Reta ou em L. Origem na face da parede, no piso; o +Z local aponta para DENTRO do ambiente. Horizontal: eixo a Altura_eixo (0,75 m); vertical: base a Altura_eixo (0,85 m). Em L: a perna horizontal vai a +X do canto, a vertical sobe a partir do eixo. NBR 9050:2020 4.6.5, 7.6.1, 7.6.3.",
avisos: ["Ø de projeto (38 mm) dentro da faixa 30 a 45 mm da NBR 9050:2020 4.6.5; suportes das pontas são desenho — conferir o produto."],
parametros: [
e("Comprimento", "comprimento", 0.80, "Dimensões", "Comprimento da barra reta, ou da perna horizontal da barra em L (NBR 9050:2020 7.7.2.2: horizontais ≥ 0,80 m; vertical ≥ 0,70 m; lavatório 7.8.1 e): vertical ≥ 0,40 m)"),
e("Comprimento_v", "comprimento", 0, "Dimensões", "Perna vertical da barra em L (0 = barra reta); NBR 9050:2020 7.10.2: L de 0,70 × 0,70 m"),
e("Vertical", "inteiro", 0, "Dimensões", "1 = barra vertical; 0 = horizontal"),
e("Diametro", "comprimento", 0.038, "Dimensões", "Ø da seção (m): 30 a 45 mm — NBR 9050:2020 4.6.5, 7.6.3 e Figura 102. Valor de projeto; a SINAPI não declara"),
e("Afastamento", "comprimento", 0.04, "Dimensões", "Da parede à FACE INTERNA da barra: ≥ 40 mm (NBR 9050:2020 4.6.5 e 7.6.1)"),
e("Suporte_raio", "comprimento", 0.012, "Dimensões", "Raio do suporte de fixação (desenho; conferir o produto)"),
f("Eixo_z", "comprimento", "Afastamento + Diametro/2", "Dimensões", "Da parede ao EIXO da barra"),
f("Conforme", "numero", "se(Diametro >= 0.03 - 0.000001 e Diametro <= 0.045 + 0.000001 e Afastamento >= 0.04 - 0.000001; 1; 0)", "Norma", "1 se Ø de 30 a 45 mm e afastamento ≥ 40 mm (NBR 9050:2020 4.6.5)"),
e("Altura_eixo", "comprimento", 0.75, "Restrições", "Do piso ao eixo da barra horizontal (0,75 m) ou à BASE da vertical (0,85 m = 0,10 m acima da horizontal) — NBR 9050:2020 7.7.2.2.1, p.90, Figuras 106 e 107, p.91-92", "instancia")
].concat(g),
tipos: [
{ id: "reta-80", nome: "Barra reta inox 80 cm (SINAPI 100868)", codigo: "100868", fonte: "SINAPI 06/2026 100868 — BARRA DE APOIO RETA, EM AÇO INOX POLIDO, COMPRIMENTO 80 CM, FIXADA NA PAREDE - FORNECIMENTO E INSTALAÇÃO", valores: { Comprimento: 0.80, Vertical: 0 } },
{ id: "reta-70", nome: "Barra reta inox 70 cm, vertical (SINAPI 100867)", codigo: "100867", fonte: "SINAPI 06/2026 100867 — BARRA DE APOIO RETA, EM AÇO INOX POLIDO, COMPRIMENTO 70 CM, FIXADA NA PAREDE - FORNECIMENTO E INSTALAÇÃO", valores: { Comprimento: 0.70, Vertical: 1 } },
{ id: "reta-40", nome: "Barra reta inox 40 cm, vertical do lavatório (SINAPI 100866, a de 60 cm)", codigo: "100866", fonte: "SINAPI 06/2026 100866 — BARRA DE APOIO RETA, EM AÇO INOX POLIDO, COMPRIMENTO 60 CM: a SINAPI não tem a de 40 cm; orça pela menor existente (NBR 9050:2020 7.8.1 e): vertical do lavatório ≥ 0,40 m, base a 0,90 m)", valores: { Comprimento: 0.40, Vertical: 1, Altura_eixo: 0.90 } },
{ id: "l-70", nome: "Barra em L inox 70 × 70 cm (SINAPI 100863)", codigo: "100863", fonte: "SINAPI 06/2026 100863 — BARRA DE APOIO EM \"L\", EM AÇO INOX POLIDO 70 X 70 CM, FIXADA NA PAREDE - FORNECIMENTO E INSTALAÇÃO (NBR 9050:2020 7.10.2, Figura 118)", valores: { Comprimento: 0.70, Comprimento_v: 0.70, Vertical: 0 } },
{ id: "l-80", nome: "Barra em L inox 80 × 80 cm (SINAPI 100864)", codigo: "100864", fonte: "SINAPI 06/2026 100864 — BARRA DE APOIO EM \"L\", EM AÇO INOX POLIDO 80 X 80 CM, FIXADA NA PAREDE - FORNECIMENTO E INSTALAÇÃO", valores: { Comprimento: 0.80, Comprimento_v: 0.80, Vertical: 0 } }
],
solidos: [
{ id: "barra-h", nome: "Barra horizontal", forma: "cilindro", eixo: "x", visivel: "Vertical = 0", x: "-Comprimento/2 - se(Comprimento_v > 0; Diametro/2; 0)", y: "Altura_eixo", z: "Eixo_z", raio: "Diametro/2", altura: "Comprimento + se(Comprimento_v > 0; Diametro/2; 0)", material: "Inox" },
{ id: "barra-v", nome: "Barra vertical", forma: "cilindro", eixo: "y", visivel: "Vertical = 1", x: "0", y: "Altura_eixo", z: "Eixo_z", raio: "Diametro/2", altura: "Comprimento", material: "Inox" },
{ id: "perna-v", nome: "Perna vertical da barra em L", forma: "cilindro", eixo: "y", visivel: "Vertical = 0 e Comprimento_v > 0", x: "-Comprimento/2", y: "Altura_eixo - Diametro/2", z: "Eixo_z", raio: "Diametro/2", altura: "Comprimento_v + Diametro/2", material: "Inox" },
{ id: "sup-1", nome: "Suporte 1", forma: "cilindro", eixo: "z", x: "se(Vertical = 1; 0; -Comprimento/2 + 0.02)", y: "se(Vertical = 1; Altura_eixo + 0.04; Altura_eixo)", z: "0", raio: "Suporte_raio", altura: "Afastamento + Diametro/2", material: "Inox" },
{ id: "sup-2", nome: "Suporte 2", forma: "cilindro", eixo: "z", x: "se(Vertical = 1; 0; Comprimento/2 - 0.02)", y: "se(Vertical = 1; Altura_eixo + Comprimento - 0.04; Altura_eixo)", z: "0", raio: "Suporte_raio", altura: "Afastamento + Diametro/2", material: "Inox" },
{ id: "sup-3", nome: "Suporte da perna vertical", forma: "cilindro", eixo: "z", visivel: "Vertical = 0 e Comprimento_v > 0", x: "-Comprimento/2", y: "Altura_eixo + Comprimento_v - 0.04", z: "0", raio: "Suporte_raio", altura: "Afastamento + Diametro/2", material: "Inox" }
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Barra de apoio em aço inox, fixada na parede" }
}]);
a.FamiliasInc = { ids: ["inc-placa", "inc-luminaria", "inc-extintor", "acs-barra"], DATA_PRECO: d };
if (typeof module !== "undefined" && module.exports) module.exports = a.FamiliasInc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
