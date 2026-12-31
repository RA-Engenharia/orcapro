/*RA:266a941cdc975213ec072b82620c5800:f0f2ee157a11c7f84705e557b56922d4*/
(function (a) {
"use strict";
function b(D, E) { if (a[D]) return a[D]; if (typeof require === "function") { try { return require(E); } catch (F) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js");
var e = "SINAPI MG 06/2026", f = "medida derivada do analítico da composição (volume da tampa ÷ 7 cm de espessura; volume da camada de brita ÷ 10 cm)";
function g(D, E, F, G, H, I) { return { nome: D, tipoDado: E, escopo: I || "tipo", valor: F, grupo: G, descricao: H || "" }; }
function h(D, E, F, G, H) { return { nome: D, tipoDado: E, escopo: "tipo", formula: F, grupo: G, descricao: H || "" }; }
function i(D, E, F, G, H, I, J, K) {
var L = { id: D, nome: E, sistema: "eletrica", dn: "Entrada_DN", x: F, y: G, z: H, papel: "entrada", dir: I, bidirecional: true, origemPos: "catalogo" };
if (J) L.opcional = true;
if (K) L.visivel = K;
return L;
}
function j(D, E) {
return [
g("Altura_montagem", "comprimento", 0, "Restrições", "Topo da tampa em relação ao nível do piso (negativo = mais baixo)", "instancia"),
D,
g("Fonte", "texto", "", "Fonte", "Documento de onde saíram as medidas deste tipo"),
g("Nivel_fonte", "texto", "secundaria-lida", "Fonte", "primaria-lida (ficha do fabricante) · secundaria-lida (SINAPI, portal do produto) · sem-fonte-conferir"),
g("Cotas_a_conferir", "texto", E, "Fonte", "Medidas que nenhum documento lido traz: conferir na peça comprada"),
g("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, sem BDI: só quando a SINAPI publica o insumo e não a composição"),
g("Fonte_preco", "texto", "", "Catálogo e preço"), g("Data_preco", "texto", "", "Catálogo e preço"), g("Peca_catalogo", "texto", "", "Catálogo e preço"),
g("Preco_provisorio", "simnao", false, "Catálogo e preço"), g("Motivo_preco", "texto", "", "Catálogo e preço")
];
}
function k(D, E, F, G) {
D.Preco_unitario = F; D.Fonte_preco = e + ", insumo " + E; D.Data_preco = "06/2026"; D.Peca_catalogo = G;
D.Preco_provisorio = true; D.Motivo_preco = "só o material: a SINAPI não tem a composição com a instalação";
return D;
}
function l(D) {
D.disciplina = "eletrica"; D.previa = "modelador"; D.hospedagem = "livre"; D.categoria = "dispositivo_eletrico";
if (!D.quantitativo) D.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: D.nome };
return D;
}
var m = [
["con30", "97881", 0.3, 0.3, 0.03], ["con40", "97882", 0.4, 0.4, 0.03], ["con60", "97883", 0.6, 0.5, 0.04], ["con80", "97884", 0.8, 0.5, 0.05], ["con100", "97885", 1, 0.5, 0.05],
["tij30", "97886", 0.3, 0.3, 0.1], ["tij40", "97887", 0.4, 0.4, 0.1], ["tij60", "97888", 0.6, 0.6, 0.1], ["tij80", "97889", 0.8, 0.6, 0.1], ["tij100", "97890", 1, 0.6, 0.1],
["blo40", "97891", 0.4, 0.4, 0.1], ["blo60", "97892", 0.6, 0.6, 0.1], ["blo80", "97893", 0.8, 0.6, 0.1], ["blo100", "97894", 1, 0.6, 0.1]
];
var n = {
con: ["Concreto pré-moldado", "EM CONCRETO PRÉ-MOLDADO", 0, 25], tij: ["Tijolo maciço", "EM ALVENARIA COM TIJOLOS CERÂMICOS MACIÇOS", 1, 18], blo: ["Bloco de concreto", "EM ALVENARIA COM BLOCOS DE CONCRETO", 2, 14]
};
function o(D) { return String(D).replace(".", ","); }
var p = l({
id: "ele-caixa-enterrada", nome: "Caixa de passagem elétrica enterrada", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa de passagem para a rede elétrica no chão, com tampa de concreto no nível do piso e fundo de brita para a água da chuva escoar (caixa SEM fundo de concreto). Concreto pré-moldado, tijolo maciço ou bloco de concreto, nos tamanhos que têm composição SINAPI. Os eletrodutos entram pelas paredes: ligue a boca do lado em que chega eletroduto e a parede sai furada na altura do eixo. A escavação e o reaterro não estão na composição da caixa: a família mede os dois.",
parametros: [
g("Construcao", "texto", n.con[0], "Construção", "Como a caixa é feita: concreto pré-moldado, tijolo maciço 5×10×20 ou bloco de concreto 9×19×39, revestida por dentro com argamassa impermeabilizante"),
g("Tipo_parede", "inteiro", 0, "Construção", "Código da construção para o desenho: 0 concreto · 1 tijolo maciço · 2 bloco de concreto"),
g("Com_tampa", "simnao", true, "Construção", "Desligado mostra a caixa aberta, para ver as entradas dos eletrodutos (só o desenho: o preço não muda)", "instancia"),
g("Largura", "comprimento", 0.3, "Dimensões", "Medida interna"), g("Profundidade", "comprimento", 0.3, "Dimensões", "Medida interna"),
g("Altura", "comprimento", 0.3, "Dimensões", "Medida interna: da brita à tampa"),
g("Parede", "comprimento", 0.03, "Dimensões", "Espessura da parede (" + f + ")"),
g("Tampa", "comprimento", 0.07, "Dimensões", "Espessura da tampa de concreto (" + f + ")"),
g("Brita", "comprimento", 0.1, "Dimensões", "Espessura da camada de brita no fundo (" + f + ")"),
h("Largura_externa", "comprimento", "Largura + 2*Parede", "Dimensões"), h("Profundidade_externa", "comprimento", "Profundidade + 2*Parede", "Dimensões"),
h("Lado_brita", "comprimento", "Largura + 0.3", "Dimensões", "Lado da camada de brita e da cava: a medida interna mais 30 cm (coeficiente da composição)"),
h("Profundidade_cava", "comprimento", "Tampa + Altura + Brita", "Dimensões", "Do piso ao fundo da camada de brita"),
g("Entrada_DN", "numero", 50, "Conexões", "DN do eletroduto que chega na caixa (mm)", "instancia"),
g("Eixo_bocas", "comprimento", 0, "Conexões", "Altura do eixo dos eletrodutos acima da brita (0 = meia altura da caixa)", "instancia"),
g("Boca_direita", "simnao", true, "Conexões", "", "instancia"), g("Boca_esquerda", "simnao", true, "Conexões", "", "instancia"), g("Boca_frente", "simnao", false, "Conexões", "", "instancia"), g("Boca_fundos", "simnao", false, "Conexões", "", "instancia"),
{ nome: "Eixo", tipoDado: "comprimento", escopo: "instancia", formula: "se(Eixo_bocas > 0; Eixo_bocas; Altura/2)", grupo: "Conexões", descricao: "Altura do eixo dos eletrodutos acima da brita" },
{ nome: "Profundidade_eixo", tipoDado: "comprimento", escopo: "instancia", formula: "Tampa + Altura - Eixo", grupo: "Conexões", descricao: "Do piso ao eixo do eletroduto: a profundidade mínima da linha enterrada é a do projeto (NBR 5410)" },
h("Volume_cava", "volume", "Lado_brita * Lado_brita * Profundidade_cava", "Quantidades", "Escavação da caixa"),
h("Volume_reaterro", "volume", "Volume_cava - Lado_brita*Lado_brita*Brita - Largura_externa*Profundidade_externa*(Tampa + Altura)", "Quantidades", "Terra que volta em volta da caixa"),
g("Peso_especifico", "numero", 25, "Propriedades físicas", "Peso específico da parede em kN/m³ (NBR 6120: concreto armado 25, tijolo maciço 18, bloco de concreto vazado 14)"),
g("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas")
].concat(j(h("Peso_kg", "numero", "((Largura_externa*Profundidade_externa - Largura*Profundidade)*Altura*Peso_especifico + Largura_externa*Profundidade_externa*Tampa*25) * 1000 / 9.80665", "Propriedades físicas", "Peso próprio da caixa pronta com a tampa, sem a brita: volume × peso específico da NBR 6120"),
"Parede, tampa e camada de brita são derivadas dos coeficientes da composição; a alça da tampa e o cobrimento do eletroduto são prática de obra")),
tipos: m.map(function (D) {
var E = n[D[0].slice(0, 3)], F = Math.round(D[2] * 100), G = Math.round(D[3] * 100);
return { id: D[0], nome: E[0] + " " + F + " × " + F + " × " + G + " cm", codigo: D[1],
fonte: "SINAPI 06/2026 " + D[1] + " — CAIXA ENTERRADA ELÉTRICA RETANGULAR, " + E[1] + ", FUNDO COM BRITA, DIMENSÕES INTERNAS: " + o(D[2]) + "X" + o(D[2]) + "X" + o(D[3]) + " M. AF_12/2020",
valores: { Construcao: E[0], Tipo_parede: E[2], Largura: D[2], Profundidade: D[2], Altura: D[3], Parede: D[4], Peso_especifico: E[3], Fonte: "Composição SINAPI " + D[1] + " (06/2026): medidas internas da descrição e analítico" } };
}),
solidos: [{ id: "caixa", nome: "Caixa de passagem com tampa", forma: "gerada", gerador: "ele_caixa_enterrada", x: "0", y: "Altura_montagem", z: "0", material: "Concreto da peça",
p: { cx: "Largura", cz: "Profundidade", ch: "Altura", pa: "Parede", te: "Tampa", br: "Brita", fb: "(Lado_brita - Largura_externa)/2", dn: "Entrada_DN", yb: "Eixo", f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f2: "se(Boca_frente; 1; 0)", f3: "se(Boca_fundos; 1; 0)", t: "Tipo_parede", ab: "se(Com_tampa; 0; 1)" },
env: { x: "0", y: "0 - Tampa - Altura", z: "0", dx: "Largura_externa", dy: "Tampa + Altura", dz: "Profundidade_externa" } }],
conectores: [
i("el_a", "Eletroduto da direita", "Largura_externa/2", "Altura_montagem - Profundidade_eixo", "0", { x: 1, y: 0, z: 0 }, false, "se(Boca_direita; 1; 0)"),
i("el_b", "Eletroduto da esquerda", "0 - Largura_externa/2", "Altura_montagem - Profundidade_eixo", "0", { x: -1, y: 0, z: 0 }, true, "se(Boca_esquerda; 1; 0)"),
i("el_c", "Eletroduto da frente", "0", "Altura_montagem - Profundidade_eixo", "Profundidade_externa/2", { x: 0, y: 0, z: 1 }, true, "se(Boca_frente; 1; 0)"),
i("el_d", "Eletroduto dos fundos", "0", "Altura_montagem - Profundidade_eixo", "0 - Profundidade_externa/2", { x: 0, y: 0, z: -1 }, true, "se(Boca_fundos; 1; 0)")
],
servicos: [
{ id: "escavacao", descricao: "Escavação da cava da caixa (fora da composição da caixa)", unidade: "m3", quantidade: "Volume_cava" },
{ id: "reaterro", descricao: "Reaterro em volta da caixa (fora da composição da caixa)", unidade: "m3", quantidade: "Volume_reaterro" }
]
});
var q = "Página do produto do fabricante no Portal AECweb (item 12819): Ø 300 mm, altura 311 mm, adaptadores para eletroduto de 3/4\" a 4\"";
var r = l({
id: "ele-caixa-passagem-pvc", nome: "Caixa de passagem elétrica de PVC para piso", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa de passagem redonda de PVC para eletroduto enterrado, com porta-tampa e tampa reforçada antiderrapante no nível do piso. Cada entrada leva um adaptador de borracha em degraus, que se corta na bitola do eletroduto (3/4\" a 4\"): o conector fica no fim do degrau cortado. As entradas sem uso continuam com a marca de corte fechada.",
parametros: [
g("Diametro", "comprimento", 0.3, "Dimensões", "Diâmetro externo do corpo"), g("Altura", "comprimento", 0.311, "Dimensões", "Da tampa ao fundo"),
g("Tampa_lado", "comprimento", 0.348, "Dimensões", "Lado da tampa"), g("Tampa_aba", "comprimento", 0.388, "Dimensões", "Lado da aba da porta-tampa"), g("Tampa_esp", "comprimento", 0.05, "Dimensões", "Altura da porta-tampa"),
g("Eixo_bocas", "comprimento", 0.191, "Conexões", "Do piso ao eixo das entradas (a marca de corte vem moldada: posição lida na foto com a câmera ajustada)"),
g("Entrada_DN", "numero", 50, "Conexões", "Diâmetro externo do eletroduto (mm): decide o degrau em que o adaptador é cortado", "instancia"),
g("Boca_direita", "simnao", true, "Conexões", "", "instancia"), g("Boca_esquerda", "simnao", true, "Conexões", "", "instancia"), g("Boca_frente", "simnao", false, "Conexões", "", "instancia"), g("Boca_fundos", "simnao", false, "Conexões", "", "instancia"),
{ nome: "Saida_adaptador", tipoDado: "comprimento", escopo: "instancia", grupo: "Conexões", descricao: "Quanto o adaptador cortado sai do corpo", formula: "se(Entrada_DN > 86; 0.017; se(Entrada_DN > 76; 0.023; se(Entrada_DN > 61; 0.0285; se(Entrada_DN > 51; 0.033; se(Entrada_DN > 41; 0.037; se(Entrada_DN > 33; 0.041; se(Entrada_DN > 26; 0.0445; 0.048)))))))" },
g("Material_corpo", "texto", "PVC", "Propriedades físicas"), g("Material_vedacao", "texto", "Borracha nitrílica", "Propriedades físicas", "Adaptador das entradas"),
g("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas", "A que a página do produto cita")
].concat(j(g("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a ficha lida não traz o peso"),
"Eixo das entradas, degraus do adaptador e lado da tampa: proporção da foto do catálogo com a câmera ajustada (o corpo Ø 300 × 311 confere)")),
tipos: [{ id: "d300", nome: "Ø 300 × 311 mm, entradas de 3/4\" a 4\"", valores: k({ Fonte: q }, "43104", 783.85, "ELE-CX-PISO-PVC-300") }],
solidos: [{ id: "caixa", nome: "Caixa de passagem de PVC", forma: "gerada", gerador: "ele_caixa_piso_pvc", x: "0", y: "Altura_montagem", z: "0", material: "PVC azulado da caixa de piso",
p: { d: "Diametro", h: "Altura", lt: "Tampa_lado", la: "Tampa_aba", et: "Tampa_esp", yb: "Eixo_bocas", dn: "Entrada_DN", f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f2: "se(Boca_frente; 1; 0)", f3: "se(Boca_fundos; 1; 0)" },
env: { x: "0", y: "0 - Altura", z: "0", dx: "Tampa_aba", dy: "Altura", dz: "Tampa_aba" } }],
conectores: [
i("el_a", "Eletroduto da direita", "Diametro/2 + Saida_adaptador", "Altura_montagem - Eixo_bocas", "0", { x: 1, y: 0, z: 0 }, false, "se(Boca_direita; 1; 0)"),
i("el_b", "Eletroduto da esquerda", "0 - Diametro/2 - Saida_adaptador", "Altura_montagem - Eixo_bocas", "0", { x: -1, y: 0, z: 0 }, true, "se(Boca_esquerda; 1; 0)"),
i("el_c", "Eletroduto da frente", "0", "Altura_montagem - Eixo_bocas", "Diametro/2 + Saida_adaptador", { x: 0, y: 0, z: 1 }, true, "se(Boca_frente; 1; 0)"),
i("el_d", "Eletroduto dos fundos", "0", "Altura_montagem - Eixo_bocas", "0 - Diametro/2 - Saida_adaptador", { x: 0, y: 0, z: -1 }, true, "se(Boca_fundos; 1; 0)")
]
});
var s = "Hastes cobreadas alta camada, página do fabricante no Portal AECweb (item 99699): Ø real 14,3 mm (5/8\") e 17,3 mm (3/4\"), comprimentos de 2,40 e 3,00 m";
function t(D, E, F, G, H, I, J, K) {
var L = { id: D, nome: E + " × " + G.toFixed(2).replace(".", ",") + " m", valores: { Bitola: E, Diametro_mm: F, Comprimento: G, Fonte: s } };
if (H) { L.codigo = H; L.fonte = "SINAPI 06/2026 " + H + " — " + I; } else L.valores.Preco_pendente = K;
L.codigos = { grampo: J };
return L;
}
var u = l({
id: "ele-haste-aterramento", nome: "Haste de aterramento com grampo", ifc: "IFCCABLEFITTING",
descricao: "Haste de aço revestida de cobre cravada no solo, com o grampo olhal que prende o cabo de aterramento. Coloque no mesmo ponto da caixa de inspeção do aterramento: o topo da haste e o grampo ficam dentro dela, à mão para medir e reapertar. A quantidade de hastes e a distância entre elas são do projeto de aterramento.",
parametros: [
g("Bitola", "texto", "5/8\"", "Dimensões"), g("Diametro_mm", "numero", 14.3, "Dimensões", "Diâmetro real, já com a camada de cobre"), g("Comprimento", "comprimento", 3, "Dimensões"),
g("Topo_abaixo", "comprimento", 0.15, "Restrições", "Do piso ao topo da haste, dentro da caixa de inspeção (prática de obra: a cabeça tem de sobrar acima da brita)", "instancia"),
g("Com_grampo", "simnao", true, "Construção", "Grampo olhal com parafuso; desligue quando a emenda for por solda exotérmica", "instancia"),
g("Grampo_abaixo", "comprimento", 0.05, "Construção", "Do topo da haste ao grampo", "instancia"),
g("Entrada_DN", "numero", 20, "Conexões", "Eletroduto do cabo de aterramento, quando há (mm)", "instancia"),
g("Cabo_mm2", "texto", "10 a 50 mm²", "Elétrica", "Seção do cabo que o grampo aceita (descrição da composição SINAPI do grampo)"),
g("Material_nucleo", "texto", "Aço carbono SAE 1010/1020", "Propriedades físicas"), g("Camada_cobre", "texto", "254 µm (alta camada)", "Propriedades físicas", "O insumo da composição SINAPI é o de BAIXA camada: ao comprar a de alta camada, conferir o preço"),
g("Norma", "texto", "ABNT NBR 13571 (haste de aterramento aço-cobreada e acessórios)", "Propriedades físicas"),
g("Preco_pendente", "texto", "", "Catálogo e preço", "Por que este tipo ainda não tem preço")
].concat(j(h("Peso_kg", "numero", "3.14159265 * Diametro_mm * Diametro_mm / 4000000 * Comprimento * 7850", "Propriedades físicas", "Só a haste: seção cheia × 7.850 kg/m³ (massa específica do aço). Calculado, a ficha lida não traz o peso"),
"Grampo: proporção da foto sobre o diâmetro da haste (nenhuma ficha lida traz as cotas dele)")),
tipos: [
t("h58_300", "5/8\"", 14.3, 3, "96985", "HASTE DE ATERRAMENTO, DIÂMETRO 5/8\", COM 3 METROS - FORNECIMENTO E INSTALAÇÃO. AF_08/2023", "104750"),
t("h34_300", "3/4\"", 17.3, 3, "96986", "HASTE DE ATERRAMENTO, DIÂMETRO 3/4\", COM 3 METROS - FORNECIMENTO E INSTALAÇÃO. AF_08/2023", "104749"),
t("h58_240", "5/8\"", 14.3, 2.4, "", "", "104750", "a " + e + " só tem a composição da haste de 3 m: cotar a de 2,40 m")
],
solidos: [{ id: "haste", nome: "Haste com grampo", forma: "gerada", gerador: "ele_haste", x: "0", y: "Altura_montagem", z: "0", material: "Haste cobreada",
p: { d: "Diametro_mm", l: "Comprimento", yt: "Topo_abaixo", gr: "se(Com_grampo; 1; 0)", yg: "Grampo_abaixo" },
env: { x: "0", y: "0 - Topo_abaixo - Comprimento", z: "0", dx: "Diametro_mm/1000", dy: "Comprimento", dz: "Diametro_mm/1000" } }],
conectores: [i("el", "Cabo de aterramento", "Diametro_mm/2000 + 0.004", "Altura_montagem - Topo_abaixo - Grampo_abaixo + 0.008", "0", { x: 0, y: 1, z: 0 }, true)],
servicos: [{ id: "grampo", descricao: "Conector grampo metálico tipo olhal para a haste", unidade: "un", quantidade: "se(Com_grampo; 1; 0)" }]
});
function v(D, E, F, G, H, I, J, K, L) { return { id: D, nome: E, valores: k({ Diametro: F, Altura: G, Tipo_corpo: H, Material_corpo: I, Parede: J, Fonte: "Insumo SINAPI " + K + " (06/2026): diâmetro e altura da descrição" }, K, L, "ELE-CX-ATERR-" + K) }; }
var w = "PVC, com tampa de ferro fundido";
var x = l({
id: "ele-caixa-aterramento", nome: "Caixa de inspeção do aterramento", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa redonda em volta da cabeça da haste de aterramento, com tampa no nível do piso, para medir a resistência e reapertar o grampo. O fundo é aberto: a haste entra pelo meio. O furo do cabo na parede é feito na obra.",
parametros: [
g("Diametro", "comprimento", 0.3, "Dimensões", "Diâmetro interno"), g("Altura", "comprimento", 0.4, "Dimensões", "Com a tampa"), g("Parede", "comprimento", 0.003, "Dimensões", "Espessura da parede (a conferir)"),
g("Tipo_corpo", "inteiro", 0, "Construção", "Código para o desenho: 0 polipropileno · 1 PVC com tampa de ferro fundido · 2 concreto"),
g("Com_tampa", "simnao", true, "Construção", "Desligado mostra a caixa aberta, com a haste e o grampo (só o desenho: o preço não muda)", "instancia"),
g("Material_corpo", "texto", "Polipropileno", "Propriedades físicas"),
g("Entrada_DN", "numero", 20, "Conexões", "Eletroduto do cabo de aterramento, quando há (mm)", "instancia"),
g("Eixo_bocas", "comprimento", 0.2, "Conexões", "Do piso ao eixo do cabo que entra pela parede", "instancia"),
g("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas")
].concat(j(g("Peso_kg", "numero", 0, "Propriedades físicas", "0 = nenhuma ficha lida traz o peso"), "Espessura da parede, conicidade do balde e desenho da tampa: proporção da foto")),
tipos: [
{ id: "pp300x400", nome: "Polipropileno Ø 300 × 400 mm, com tampa", codigo: "98111", fonte: "SINAPI 06/2026 98111 — CAIXA DE INSPEÇÃO PARA ATERRAMENTO, CIRCULAR, EM POLIETILENO, DIÂMETRO INTERNO = 0,3 M. AF_12/2020 (o insumo dela, 34643, é de polipropileno Ø 300 × 400 mm com tampa)",
valores: { Fonte: "Insumo SINAPI 34643 (06/2026): Ø 300 × 400 mm, polipropileno, com tampa" } },
v("con300x350", "Concreto Ø 0,30 × 0,35 m, com tampa", 0.3, 0.35, 2, "Concreto pré-moldado", 0.03, "34641", 100.68),
v("pvc250x250", w + " Ø 250 × 250 mm", 0.25, 0.25, 1, w, 0.004, "41480", 55.38),
v("pvc300x250", w + " Ø 300 × 250 mm", 0.3, 0.25, 1, w, 0.004, "41475", 75.49),
v("pvc300x300", w + " Ø 300 × 300 mm", 0.3, 0.3, 1, w, 0.004, "41474", 88.47),
v("pvc300x600", w + " Ø 300 × 600 mm", 0.3, 0.6, 1, w, 0.004, "41476", 165.29)
],
solidos: [{ id: "caixa", nome: "Caixa de inspeção com tampa", forma: "gerada", gerador: "ele_caixa_aterramento", x: "0", y: "Altura_montagem", z: "0", material: "Polipropileno preto da caixa",
p: { d: "Diametro", h: "Altura", t: "Tipo_corpo", ab: "se(Com_tampa; 0; 1)" }, env: { x: "0", y: "0 - Altura", z: "0", dx: "Diametro + 2*Parede", dy: "Altura", dz: "Diametro + 2*Parede" } }],
conectores: [i("el", "Cabo de aterramento", "Diametro/2 + Parede", "Altura_montagem - Eixo_bocas", "0", { x: 1, y: 0, z: 0 }, true)]
});
function y(D, E, F, G, H, I) { return { id: D, nome: E + " × " + F + " × " + G + " mm, de embutir", valores: k({ Largura: E / 1000, Altura: F / 1000, Profundidade: G / 1000, Fonte: "Insumo SINAPI " + H + " (06/2026): medidas da descrição" }, H, I, "ELE-CX-PAREDE-" + H) }; }
var z = l({
id: "ele-caixa-passagem-parede", nome: "Caixa de passagem elétrica de parede (embutir)", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa de passagem de PVC embutida na parede, com tampa aparafusada, para puxar e emendar os cabos do alimentador onde a linha sobe pela parede.",
parametros: [
g("Largura", "comprimento", 0.2, "Dimensões"), g("Altura", "comprimento", 0.2, "Dimensões"), g("Profundidade", "comprimento", 0.09, "Dimensões", "Quanto entra na parede"),
g("Tampa_esp", "comprimento", 0.006, "Dimensões", "Espessura da tampa"),
g("Entrada_DN", "numero", 32, "Conexões", "DN do eletroduto que chega na caixa (mm)", "instancia"), g("Recuo_bocas", "comprimento", 0.045, "Conexões", "Da face da parede ao eixo do eletroduto", "instancia"),
g("Boca_cima", "simnao", true, "Conexões", "", "instancia"), g("Boca_baixo", "simnao", true, "Conexões", "", "instancia"),
g("Material_corpo", "texto", "PVC", "Propriedades físicas"), g("Norma", "texto", "ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas")
].concat(j(g("Peso_kg", "numero", 0, "Propriedades físicas", "0 = a descrição lida não traz o peso"), "Espessura da tampa e posição dos parafusos: prática de fabricação")),
tipos: [y("p20", 200, 200, 90, "39812", 99.61), y("p15", 150, 150, 75, "39811", 60.58)],
solidos: [
{ id: "corpo", nome: "Corpo", forma: "caixa", x: "0", y: "Altura_montagem - Altura/2", z: "0 - Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade", material: "PVC cinza" },
{ id: "tampa", nome: "Tampa", forma: "caixa", x: "0", y: "Altura_montagem - Altura/2 - 0.008", z: "Tampa_esp/2", dx: "Largura + 0.016", dy: "Altura + 0.016", dz: "Tampa_esp", material: "PVC branco" }
].concat([[-1, -1], [1, -1], [-1, 1], [1, 1]].map(function (D, E) { return { id: "paraf" + (E + 1), nome: "Parafuso da tampa", forma: "caixa", x: (D[0] < 0 ? "0 - " : "") + "(Largura/2 - 0.012)", y: "Altura_montagem " + (D[1] < 0 ? "- " : "+ ") + "(Altura/2 - 0.012) - 0.004", z: "Tampa_esp + 0.001", dx: "0.008", dy: "0.008", dz: "0.002", material: "Aço zincado" }; })),
conectores: [
i("el_c", "Eletroduto de cima", "0", "Altura_montagem + Altura/2", "0 - min(Recuo_bocas; Profundidade - 0.02)", { x: 0, y: 1, z: 0 }, true, "se(Boca_cima; 1; 0)"),
i("el_b", "Eletroduto de baixo", "0", "Altura_montagem - Altura/2", "0 - min(Recuo_bocas; Profundidade - 0.02)", { x: 0, y: -1, z: 0 }, true, "se(Boca_baixo; 1; 0)")
]
});
var A = [p, r, u, x, z];
var B = { "concreto da peça": "#a9a69d", "argamassa da peça": "#b3aea2", "tijolo maciço da peça": "#a8573a", "bloco de concreto da peça": "#9b9a94", "brita da peça": "#8d8d8a", "pvc azulado da caixa de piso": "#8f9db3", "borracha da peça": "#2b2b2d",
"polipropileno preto da caixa": "#2a2b2d", "haste cobreada": "#b87348", "bronze do conector": "#a07b45", "tampa preta tigre": "#26272a", "sombra da peça": "#161616" };
if (d && d.CORES) Object.keys(B).forEach(function (D) { if (!d.CORES[D]) d.CORES[D] = B[D]; });
if (c && c.registrar) c.registrar(A);
var C = { VERSAO: 1, familias: A, ids: A.map(function (D) { return D.id; }), util: { P: g, F: h, con: i, comuns: j, familia: l, soMaterial: k } };
a.EleFamilias3 = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
