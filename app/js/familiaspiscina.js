/*RA:845106207df2a7ef84bc671d84ee8c19:3d4e4920bf1173ba92b6b31597b5fae0*/
(function (a) {
"use strict";
var b = "Dimensões", c = "Produto", d = "Instalação", e = "Quantidades", f = "Materiais", g = "Conferir";
function h(I, J, K, L, M, N) { return { nome: I, tipoDado: J, escopo: K, valor: L, grupo: M, descricao: N || "" }; }
function i(I, J, K, L, M) { return { nome: I, tipoDado: J, escopo: "instancia", formula: K, grupo: L, descricao: M || "" }; }
function j(I, J, K, L, M, N, O, P, Q, R) {
var S = { id: I, nome: J, forma: "caixa", x: K, y: L, z: M, dx: N, dy: O, dz: P, material: Q };
Object.keys(R || {}).forEach(function (T) { S[T] = R[T]; });
return S;
}
function k(I, J, K, L, M, N, O, P, Q, R) {
var S = { id: I, nome: J, forma: "cilindro", eixo: K, x: L, y: M, z: N, raio: O, altura: P, material: Q };
Object.keys(R || {}).forEach(function (T) { S[T] = R[T]; });
return S;
}
function l(I, J, K, L) { return { id: I, descricao: J + " — orçar à parte (sem composição SINAPI vinculada)", unidade: K, quantidade: L, codigo: "" }; }
function m() {
var I = a.BimAgua || (typeof require === "function" ? (function () { try { return require("./bimagua.js"); } catch (J) { return null; } })() : null);
return I ? I.parametros("piscina") : [];
}
var n = 4, o = 6;
var p = "Premissa RA (não vem do catálogo): ";
var q = [
{ id: "splash-cancun-3", nome: "Splash Cancún 3 m (3,00 x 1,80 x 0,80) — banco com hidromassagem", fab: "Splash", modelo: "Cancún 3 m", C: 3.00, L: 1.80, P: 0.80,
banco: true, degraus: true, hidro: "de série (banco com hidromassagem)", jatos: 4, fonte: "https://www.splashpiscinas.com/piscinas/cancun (19/10/2026)",
conferir: "Nº de jatos não informado pelo fabricante (4 = premissa RA); volume em litros não informado; folga de escavação do fabricante não publicada; degraus/banco em desenho esquemático." },
{ id: "splash-cancun-4", nome: "Splash Cancún 4 m (4,00 x 2,00 x 1,20) — banco com hidromassagem", fab: "Splash", modelo: "Cancún 4 m", C: 4.00, L: 2.00, P: 1.20,
banco: true, degraus: true, hidro: "de série (banco com hidromassagem)", jatos: 4, fonte: "https://www.splashpiscinas.com/piscinas/cancun (19/10/2026)",
conferir: "Nº de jatos não informado (4 = premissa RA); volume não informado; folga do fabricante não publicada." },
{ id: "splash-bonaire-3", nome: "Splash Bonaire 3 m (3,00 x 2,00 x 0,90) — sem banco", fab: "Splash", modelo: "Bonaire 3 m", C: 3.00, L: 2.00, P: 0.90,
banco: false, degraus: true, hidro: "não nesta medida (a linha tem banco com hidromassagem; o 3 m é \"sem banco\")", jatos: 0, fonte: "https://www.splashpiscinas.com/piscinas/bonaire (19/10/2026)",
conferir: "Hidromassagem não informada para o 3 m; escada em desenho esquemático; volume não informado." },
{ id: "splash-tradicional-350-100", nome: "Splash Tradicional 3,50 x 1,80 x 1,00", fab: "Splash", modelo: "Tradicional 3,50 (prof. 1,00)", C: 3.50, L: 1.80, P: 1.00,
banco: false, degraus: true, hidro: "opcional (kit de hidromassagem para piscina de fibra — confirmar com o fabricante)", jatos: 0, fonte: "https://www.splashpiscinas.com/piscinas/tradicional (19/10/2026)",
conferir: "Banco, degraus e hidromassagem não informados na página (degraus em desenho esquemático); volume não informado." },
{ id: "splash-tradicional-350-140", nome: "Splash Tradicional 3,50 x 1,80 x 1,40 (lançamento)", fab: "Splash", modelo: "Tradicional 3,50 (prof. 1,40)", C: 3.50, L: 1.80, P: 1.40,
banco: false, degraus: true, hidro: "opcional (kit de hidromassagem — confirmar com o fabricante)", jatos: 0, fonte: "https://www.splashpiscinas.com/piscinas/tradicional (19/10/2026)",
conferir: "Banco, degraus e hidromassagem não informados (degraus em desenho esquemático); volume não informado." },
{ id: "tibum-parati", nome: "Tibum Parati 3,45 x 2,45 x 0,90", fab: "Tibum", modelo: "Parati", C: 3.45, L: 2.45, P: 0.90,
banco: false, degraus: true, hidro: "não informado", jatos: 0, fonte: "https://www.tibumpiscinas.com.br/ (19/10/2026)",
conferir: "Escada informada; banco, hidromassagem, litros e preço não informados." },
{ id: "tibum-taiti", nome: "Tibum Taiti 3,80 x 2,38 x 1,10 — banco para hidromassagem", fab: "Tibum", modelo: "Taiti", C: 3.80, L: 2.38, P: 1.10,
banco: true, degraus: true, hidro: "banco para hidromassagem (nº de jatos não informado)", jatos: 4, fonte: "https://www.tibumpiscinas.com.br/ (19/10/2026)",
conferir: "Nº de jatos não informado (4 = premissa RA); litros e preço não informados; formato oval no catálogo — aqui retangular equivalente." },
{ id: "jcn-florenza-350", nome: "Florenza 3,50 x 2,00 x 0,80 (revenda JCN)", fab: "JCN (revenda)", modelo: "Florenza 3,50", C: 3.50, L: 2.00, P: 0.80,
banco: false, degraus: true, hidro: "\"opção de adicionar mais bicos\"", jatos: 0, fonte: "https://www.jcnpiscinas.com.br/piscinasfibra/piscina-3-50-metros-florenza-fibra (19/10/2026)",
conferir: "Fabricante do casco não informado pela revenda; banco/escada/litros não informados." }
];
function r() {
var I = [
h("Fabricante", "texto", "tipo", "", c, "Fabricante do modelo (catálogo público)"),
h("Modelo_catalogo", "texto", "tipo", "", c, "Nome do modelo no catálogo"),
h("Fonte", "texto", "tipo", "", c, "Endereço e data da consulta"),
h("Conferir", "texto", "tipo", "", g, "O que a fonte NÃO traz ou é premissa do desenho — conferir com o fabricante antes de usar em projeto executivo"),
h("Hidromassagem", "texto", "tipo", "não informado", c, "Hidromassagem: de série, opcional (kit) ou não informado"),
h("Volume_fabricante_L", "numero", "tipo", 0, c, "Litros da ficha do fabricante (0 = não informado → estimativa pelo fator de forma)"),
h("Comprimento", "comprimento", "tipo", 3.00, b, "Comprimento externo do casco (medida de catálogo)"),
h("Largura", "comprimento", "tipo", 1.80, b, "Largura externa do casco (medida de catálogo)"),
h("Profundidade", "comprimento", "tipo", 0.80, b, "Profundidade total do casco (medida de catálogo; o catálogo não diz se há fundo inclinado)"),
h("Banco", "simnao", "tipo", true, b, "Tem banco na extremidade do comprimento"),
h("Degraus", "simnao", "tipo", true, b, "Tem escada interna de degraus"),
h("N_degraus", "inteiro", "tipo", 3, b, p + "nº de degraus (1 a " + n + ")"),
h("N_jatos", "inteiro", "instancia", 0, b, "Jatos de hidromassagem visíveis no banco (0 a " + o + "). Nº do fabricante não é publicado: o valor dos tipos com hidro de série é premissa RA"),
h("Espessura_casco", "comprimento", "tipo", 0.02, b, p + "espessura de DESENHO do casco; a do fabricante não é publicada e não vale para cálculo"),
h("Borda_larg", "comprimento", "tipo", 0.10, b, p + "largura da bordinha/capa além da parede do casco"),
h("Borda_esp", "comprimento", "tipo", 0.04, b, p + "espessura da bordinha/capa"),
h("Banco_prof", "comprimento", "tipo", 0.45, b, p + "extensão do banco ao longo do comprimento"),
h("Esc_larg", "comprimento", "tipo", 0.60, b, p + "largura da faixa da escada interna"),
h("Prof_degrau", "comprimento", "tipo", 0.30, b, p + "piso (profundidade) de cada degrau"),
h("Fator_forma", "numero", "tipo", 0.70, e, p + "relação entre o volume de água e a caixa externa C x L x P (a ficha do fabricante, quando vier, substitui). Referência de ordem de grandeza: modelos de outro fabricante com litros publicados dão 0,77 e 0,92"),
h("Nivel_agua_abaixo", "comprimento", "instancia", 0.10, b, p + "distância da superfície da água até o topo da borda"),
h("Com_agua", "simnao", "instancia", true, b, "Desenhar a superfície/volume da água (translúcido)"),
h("Mostrar_calcada", "simnao", "instancia", false, b, "Desenhar a calçada em volta (por padrão o deck é modelado à parte)"),
h("Folga_escavacao", "comprimento", "instancia", 0.20, d, "Folga da cava por lado — Fibralagos, Manual de Instalação: ~20 cm além das paredes. O manual do modelo escolhido manda"),
h("Talude", "numero", "instancia", 0, d, "Inclinação da parede da cava (H por V). 0 = parede vertical; o solo define (sondagem)"),
h("Lastro_esp", "comprimento", "instancia", 0.10, d, "Base/lastro sob o casco — Fibralagos: concreto liso e nivelado de 5 a 10 cm (Bramarfi: areia 5 a 7 cm)"),
h("Calcada_larg", "comprimento", "instancia", 0.60, d, p + "largura da calçada/deck em volta da borda"),
h("Disp_C", "comprimento", "instancia", 0, d, "Comprimento livre do terreno para a cava (0 = não conferir)"),
h("Disp_L", "comprimento", "instancia", 0, d, "Largura livre do terreno para a cava (0 = não conferir)"),
h("Material_casco", "material", "tipo", "Fibra azul", f, "Cor do casco"),
h("Material_borda", "material", "tipo", "Borda da piscina", f, "Bordinha/capa"),
h("Material_agua", "material", "tipo", "Água da piscina", f, "Água"),
i("Larg_interna", "comprimento", "Largura - 2*Espessura_casco", b, "Largura interna"),
i("Comp_interno", "comprimento", "Comprimento - 2*Espessura_casco", b, "Comprimento interno"),
i("Banco_alt", "comprimento", "min(0.45; Profundidade*0.55)", b, "Profundidade do assento do banco abaixo do topo (proporção de desenho)"),
i("Alt_degrau", "comprimento", "min(0.30; Profundidade*0.85/max(1; N_degraus))", b, "Altura de cada degrau (proporção de desenho)"),
i("Banco_len_z", "comprimento", "Larg_interna - se(Degraus; Esc_larg; 0)", b, "Extensão do banco na largura (o resto é a faixa da escada)"),
i("Banco_cen_z", "comprimento", "Larg_interna/2 - Banco_len_z/2", b, "Centro do banco na largura"),
i("Jato_passo", "comprimento", "min(0.30; Banco_len_z/(max(N_jatos; 1) + 1))", b, "Espaçamento entre jatos"),
i("Jato_y", "comprimento", "0 - Banco_alt + 0.28", b, "Altura dos jatos (acima do assento, abaixo da água)"),
i("Cabe_na_area", "simnao", "(Disp_C <= 0 ou Comprimento + 2*Folga_escavacao <= Disp_C + 0.001) e (Disp_L <= 0 ou Largura + 2*Folga_escavacao <= Disp_L + 0.001)", d, "A cava (casco + folga) cabe na área livre informada"),
i("Vao_cava_C", "comprimento", "Comprimento + 2*Folga_escavacao", e, "Comprimento da cava no fundo"),
i("Vao_cava_L", "comprimento", "Largura + 2*Folga_escavacao", e, "Largura da cava no fundo"),
i("Prof_escavacao", "comprimento", "Profundidade + Lastro_esp", e, "Profundidade da cava (casco + lastro)"),
i("Area_base_cava", "area", "Vao_cava_C*Vao_cava_L", e, "Área do fundo da cava"),
i("Area_topo_cava", "area", "(Vao_cava_C + 2*Talude*Prof_escavacao)*(Vao_cava_L + 2*Talude*Prof_escavacao)", e, "Área da boca da cava (com talude)"),
i("Vol_escavacao", "volume", "Prof_escavacao/3*(Area_base_cava + Area_topo_cava + raiz(Area_base_cava*Area_topo_cava))", e, "Volume escavado (tronco de pirâmide; sem talude = prisma)"),
i("Vol_lastro", "volume", "Area_base_cava*Lastro_esp", e, "Lastro/berço sob o casco"),
i("Vol_casco_externo", "volume", "Comprimento*Largura*Profundidade", e, "Volume externo do casco (caixa C x L x P)"),
i("Vol_reaterro", "volume", "max(0; Vol_escavacao - Vol_lastro - Vol_casco_externo)", e, "Reaterro entre o casco e a cava (farofa areia:cimento 7:1 — Fibralagos)"),
i("Area_calcada", "area", "(Comprimento + 2*(Borda_larg + Calcada_larg))*(Largura + 2*(Borda_larg + Calcada_larg)) - (Comprimento + 2*Borda_larg)*(Largura + 2*Borda_larg)", e, "Calçada em volta da borda (m²)"),
i("Volume_agua_L", "numero", "se(Volume_fabricante_L > 0; Volume_fabricante_L; Comprimento*Largura*Profundidade*Fator_forma*1000)", e, "Litros: ficha do fabricante, ou ESTIMATIVA pelo fator de forma"),
i("Volume_agua_m3", "volume", "Volume_agua_L/1000", e, "Volume de água em m³")
].concat(m());
var J = [];
J.push(j("fundo", "Fundo do casco", "0", "0 - Profundidade", "0", "Comprimento", "Espessura_casco", "Largura", "Material_casco"));
J.push(j("p-z-", "Parede lateral (−Z)", "0", "0 - Profundidade", "0 - (Largura - Espessura_casco)/2", "Comprimento", "Profundidade - Borda_esp", "Espessura_casco", "Material_casco"));
J.push(j("p-z+", "Parede lateral (+Z)", "0", "0 - Profundidade", "(Largura - Espessura_casco)/2", "Comprimento", "Profundidade - Borda_esp", "Espessura_casco", "Material_casco"));
J.push(j("p-x-", "Parede de topo (−X)", "0 - (Comprimento - Espessura_casco)/2", "0 - Profundidade", "0", "Espessura_casco", "Profundidade - Borda_esp", "Larg_interna", "Material_casco"));
J.push(j("p-x+", "Parede de topo (+X)", "(Comprimento - Espessura_casco)/2", "0 - Profundidade", "0", "Espessura_casco", "Profundidade - Borda_esp", "Larg_interna", "Material_casco"));
J.push(j("bo-z-", "Borda (−Z)", "0", "0 - Borda_esp", "0 - (Largura/2 + (Borda_larg - Espessura_casco)/2)", "Comprimento + 2*Borda_larg", "Borda_esp", "Borda_larg + Espessura_casco", "Material_borda"));
J.push(j("bo-z+", "Borda (+Z)", "0", "0 - Borda_esp", "Largura/2 + (Borda_larg - Espessura_casco)/2", "Comprimento + 2*Borda_larg", "Borda_esp", "Borda_larg + Espessura_casco", "Material_borda"));
J.push(j("bo-x-", "Borda (−X)", "0 - (Comprimento/2 + (Borda_larg - Espessura_casco)/2)", "0 - Borda_esp", "0", "Borda_larg + Espessura_casco", "Borda_esp", "Larg_interna", "Material_borda"));
J.push(j("bo-x+", "Borda (+X)", "Comprimento/2 + (Borda_larg - Espessura_casco)/2", "0 - Borda_esp", "0", "Borda_larg + Espessura_casco", "Borda_esp", "Larg_interna", "Material_borda"));
J.push(j("banco", "Banco", "0 - Comp_interno/2 + Banco_prof/2", "0 - Profundidade + Espessura_casco", "Banco_cen_z", "Banco_prof", "Profundidade - Espessura_casco - Banco_alt", "Banco_len_z", "Material_casco", { visivel: "Banco" }));
var K;
for (K = 1; K <= n; K++) {
J.push(j("degrau" + K, "Degrau " + K, "0 - Comp_interno/2 + (" + K + " - 0.5)*Prof_degrau", "0 - Profundidade + Espessura_casco", "0 - Larg_interna/2 + Esc_larg/2",
"Prof_degrau", "Profundidade - Espessura_casco - " + K + "*Alt_degrau", "Esc_larg", "Material_casco", { visivel: "Degraus e N_degraus >= " + K }));
}
for (K = 1; K <= o; K++) {
J.push(k("jato" + K, "Jato " + K, "x", "0 - Comp_interno/2", "Jato_y", "Banco_cen_z + (" + K + " - 1 - (N_jatos - 1)/2)*Jato_passo", "0.03", "0.02", "Metal cromado", { visivel: "N_jatos >= " + K }));
}
J.push(j("agua", "Água", "0", "0 - Profundidade + Espessura_casco", "0", "Comp_interno", "Profundidade - Espessura_casco - Nivel_agua_abaixo", "Larg_interna", "Material_agua", { visivel: "Com_agua" }));
J.push(j("cal-z-", "Calçada (−Z)", "0", "0 - 0.04", "0 - (Largura/2 + Borda_larg + Calcada_larg/2)", "Comprimento + 2*(Borda_larg + Calcada_larg)", "0.04", "Calcada_larg", "Concreto", { visivel: "Mostrar_calcada" }));
J.push(j("cal-z+", "Calçada (+Z)", "0", "0 - 0.04", "Largura/2 + Borda_larg + Calcada_larg/2", "Comprimento + 2*(Borda_larg + Calcada_larg)", "0.04", "Calcada_larg", "Concreto", { visivel: "Mostrar_calcada" }));
J.push(j("cal-x-", "Calçada (−X)", "0 - (Comprimento/2 + Borda_larg + Calcada_larg/2)", "0 - 0.04", "0", "Calcada_larg", "0.04", "Largura + 2*Borda_larg", "Concreto", { visivel: "Mostrar_calcada" }));
J.push(j("cal-x+", "Calçada (+X)", "Comprimento/2 + Borda_larg + Calcada_larg/2", "0 - 0.04", "0", "Calcada_larg", "0.04", "Largura + 2*Borda_larg", "Concreto", { visivel: "Mostrar_calcada" }));
return {
id: "ra-piscina-fibra", nome: "Piscina de fibra (casco de mercado)", categoria: "generico", hospedagem: "livre", previa: "modelador",
descricao: "Piscina de fibra residencial com os modelos de catálogo como TIPOS (dimensões externas com fonte). Casco com bordinha, banco, degraus, jatos de hidromassagem e água. " +
"Origem no centro, no nível do piso acabado; o casco desce. Quantitativo: escavação (folga e talude), lastro, reaterro, calçada e volume de água. " +
"Hidráulica da piscina é outra frente. Candidatos de orçamento na base (NÃO vinculados): escavação manual de vala 93358, reaterro manual 104737, lastro de concreto magro 96620 — o casco e a hidromassagem são \"orçar à parte\".",
agua: { tipo: "piscina", interior: { caixa: { dx: "Comp_interno", dz: "Larg_interna" } }, fundo: "0 - Profundidade + Espessura_casco", borda: "-0.01", normal: "0 - Nivel_agua_abaixo", capacidade: "Volume_agua_L", capacidadeNoNormal: true,
descontos: ["banco", "degrau"], substitui: ["agua"], servico: "agua" },
parametros: I,
tipos: q.map(function (L) {
return { id: L.id, nome: L.nome, valores: {
Fabricante: L.fab, Modelo_catalogo: L.modelo, Fonte: L.fonte, Conferir: L.conferir, Hidromassagem: L.hidro,
Comprimento: L.C, Largura: L.L, Profundidade: L.P, Banco: L.banco, Degraus: L.degraus, N_jatos: L.jatos } };
}),
solidos: J,
servicos: [
l("escavacao", "Escavação da cava da piscina (com folga e talude)", "m3", "Vol_escavacao"),
l("lastro", "Lastro/berço sob o casco da piscina", "m3", "Vol_lastro"),
l("reaterro", "Reaterro entre casco e cava (areia:cimento 7:1)", "m3", "Vol_reaterro"),
l("calcada", "Calçada/borda em volta da piscina", "m2", "Area_calcada"),
l("agua", "Volume de água (primeiro enchimento)", "m3", "Volume_agua_m3")
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Casco de piscina de fibra (fornecimento e instalação — orçar à parte)" }
};
}
var s = [
{ id: "fm30", nome: "Filtro FM 30 + bomba BMCP 25 (+ hidromassagem BHPC 50)", filtro: "FM 30", fD: 0.325, fH: 0.77, bA: 0.24, bB: 0.14, bC: 0.18, vazao: 3.5, cv: "1/4",
conferir: "Diâmetro/altura do filtro e envelope da bomba lidos das tabelas/desenhos do catálogo (sem legenda em texto): conferir no desenho da página. BHPC: potência 1/2 cv (BHPC 50)." },
{ id: "fm36", nome: "Filtro FM 36 + bomba BMCP 33 (+ hidromassagem BHPC 75)", filtro: "FM 36", fD: 0.380, fH: 0.82, bA: 0.24, bB: 0.14, bC: 0.18, vazao: 5.0, cv: "1/3",
conferir: "Idem: tabela dimensional FM 36 (A=820, B=380 mm) e desenho único da BMCP; BHPC 75 = 3/4 cv." }
];
function t() {
var I = [
h("Filtro", "texto", "tipo", "FM 30", c, "Filtro de areia (Sodramar, Catálogo Técnico Filtros e Bombas REV007 de 04/08/2026, p. 08-09)"),
h("Vazao_filtro_m3h", "numero", "tipo", 3.5, c, "Vazão de filtragem do filtro (catálogo)"),
h("Bomba_cv", "texto", "tipo", "1/4", c, "Bomba de filtração correspondente (catálogo)"),
h("Conferir", "texto", "tipo", "", g, "O que é leitura de desenho/premissa — conferir"),
h("Filtro_D", "comprimento", "tipo", 0.325, b, "Diâmetro do filtro (tabela dimensional, coluna B)"),
h("Filtro_H", "comprimento", "tipo", 0.77, b, "Altura do filtro com a válvula (tabela dimensional, coluna A)"),
h("Bomba_A", "comprimento", "tipo", 0.24, b, "Bomba de filtração BMCP: comprimento (p. 21, desenho)"),
h("Bomba_B", "comprimento", "tipo", 0.14, b, "Bomba de filtração: largura"),
h("Bomba_C", "comprimento", "tipo", 0.18, b, "Bomba de filtração: altura"),
h("Com_hidro", "simnao", "instancia", true, b, "Tem bomba de hidromassagem na casa de máquinas"),
h("Hidro_A", "comprimento", "tipo", 0.358, b, "Bomba de hidromassagem BHPC: comprimento (p. 35, A)"),
h("Hidro_B", "comprimento", "tipo", 0.15, b, "BHPC: largura (B)"),
h("Hidro_C", "comprimento", "tipo", 0.185, b, "BHPC: altura (C)"),
h("Folga_servico", "comprimento", "instancia", 0.15, b, p + "espaço livre entre equipamentos e paredes para manutenção"),
h("Folga_topo", "comprimento", "instancia", 0.20, b, p + "folga acima do filtro (retrolavagem e válvula)"),
h("Esp_parede", "comprimento", "instancia", 0.14, b, p + "parede de alvenaria de bloco 14 cm (reboco por dentro e por fora não incluído)"),
h("Esp_fundo", "comprimento", "instancia", 0.10, b, p + "laje de fundo"),
h("Esp_tampa", "comprimento", "instancia", 0.08, b, p + "tampa de concreto removível"),
h("Acima_do_piso", "comprimento", "instancia", 0, b, "Quanto a tampa fica ACIMA do piso (0 = totalmente enterrada; > 0 = semienterrada)"),
h("Tampa_aberta", "simnao", "instancia", false, b, "Tampa retirada: mostra os equipamentos"),
h("Folga_escavacao", "comprimento", "instancia", 0.30, d, p + "folga de escavação por lado para executar a alvenaria"),
h("Material_parede", "material", "tipo", "Concreto", f, "Parede"),
h("Material_tampa", "material", "tipo", "Aço", f, "Tampa"),
i("N_itens", "inteiro", "2 + se(Com_hidro; 1; 0)", b, "Itens em fila: filtro, bomba e (opcional) bomba de hidromassagem"),
i("Interno_C", "comprimento", "Filtro_D + Bomba_A + se(Com_hidro; Hidro_A; 0) + (N_itens + 1)*Folga_servico", b, "Comprimento interno"),
i("Interno_L", "comprimento", "max(Filtro_D; Bomba_B; se(Com_hidro; Hidro_B; 0)) + 2*Folga_servico", b, "Largura interna"),
i("Interno_H", "comprimento", "Filtro_H + Folga_topo", b, "Altura interna livre"),
i("Ext_C", "comprimento", "Interno_C + 2*Esp_parede", b, "Comprimento externo"),
i("Ext_L", "comprimento", "Interno_L + 2*Esp_parede", b, "Largura externa"),
i("Ext_H", "comprimento", "Interno_H + Esp_fundo + Esp_tampa", b, "Altura externa total"),
i("Y_fundo", "comprimento", "Acima_do_piso - Ext_H", b, "Cota da face de baixo (a tampa fica em Acima_do_piso)"),
i("Vol_escavacao", "volume", "(Ext_C + 2*Folga_escavacao)*(Ext_L + 2*Folga_escavacao)*max(0; Ext_H - Acima_do_piso)", e, "Escavação (prisma; sem talude)"),
i("Area_alvenaria", "area", "2*(Interno_C + Interno_L + 2*Esp_parede)*Interno_H", e, "Alvenaria (face média x altura interna)"),
i("Vol_concreto", "volume", "Ext_C*Ext_L*(Esp_fundo + Esp_tampa)", e, "Laje de fundo + tampa")
];
var J = [];
J.push(j("fundo", "Laje de fundo", "0", "Y_fundo", "0", "Ext_C", "Esp_fundo", "Ext_L", "Material_parede"));
J.push(j("p-z-", "Parede (−Z)", "0", "Y_fundo + Esp_fundo", "0 - (Ext_L - Esp_parede)/2", "Ext_C", "Interno_H", "Esp_parede", "Material_parede"));
J.push(j("p-z+", "Parede (+Z)", "0", "Y_fundo + Esp_fundo", "(Ext_L - Esp_parede)/2", "Ext_C", "Interno_H", "Esp_parede", "Material_parede"));
J.push(j("p-x-", "Parede (−X)", "0 - (Ext_C - Esp_parede)/2", "Y_fundo + Esp_fundo", "0", "Esp_parede", "Interno_H", "Interno_L", "Material_parede"));
J.push(j("p-x+", "Parede (+X)", "(Ext_C - Esp_parede)/2", "Y_fundo + Esp_fundo", "0", "Esp_parede", "Interno_H", "Interno_L", "Material_parede"));
J.push(j("tampa", "Tampa", "0", "Acima_do_piso - Esp_tampa", "0", "Ext_C", "Esp_tampa", "Ext_L", "Material_tampa", { visivel: "nao(Tampa_aberta)" }));
var K = "Y_fundo + Esp_fundo";
var L = "0 - Interno_C/2 + Folga_servico + Filtro_D/2";
var M = "0 - Interno_C/2 + 2*Folga_servico + Filtro_D + Bomba_A/2";
var N = "0 - Interno_C/2 + 3*Folga_servico + Filtro_D + Bomba_A + Hidro_A/2";
J.push(k("filtro", "Filtro de areia " + "(catálogo)", "y", L, K, "0", "Filtro_D/2", "Filtro_H", "Equipamento azul", { visivel: "Tampa_aberta" }));
J.push(j("bomba", "Motobomba de filtração", M, K, "0", "Bomba_A", "Bomba_C", "Bomba_B", "Equipamento preto", { visivel: "Tampa_aberta" }));
J.push(k("valvula", "Válvula seletora do filtro", "y", L, K + " + Filtro_H - 0.12", "0", "0.045", "0.12", "Equipamento preto", { visivel: "Tampa_aberta" }));
J.push(k("filtro-base", "Base do filtro", "y", L, K, "0", "Filtro_D/2 + 0.01", "0.04", "Equipamento preto", { visivel: "Tampa_aberta" }));
J.push(k("motor", "Motor da bomba de filtração", "y", M + " + Bomba_A*0.12", K + " + 0.01", "0", "Bomba_B/2 * 0.9", "Bomba_C - 0.01", "Equipamento azul", { visivel: "Tampa_aberta" }));
J.push(k("pre-filtro", "Pré-filtro da bomba", "y", M + " - Bomba_A*0.3", K + " + 0.01", "0", "Bomba_B/2 * 0.8", "Bomba_C*0.8", "Equipamento preto", { visivel: "Tampa_aberta" }));
J.push(j("tubo", "Tubo de recalque (barra)", "0 - Interno_C/2 + 1.5*Folga_servico + Filtro_D", K + " + Filtro_H - 0.09", "0 - Interno_L/2 + 0.05", "Folga_servico + Bomba_A*0.5", "0.05", "0.05", "Equipamento azul", { visivel: "Tampa_aberta" }));
J.push(j("bomba-hidro", "Motobomba de hidromassagem", N, K, "0", "Hidro_A", "Hidro_C", "Hidro_B", "Equipamento preto", { visivel: "Tampa_aberta e Com_hidro" }));
return {
id: "ra-casa-maquinas-piscina", nome: "Casa de máquinas da piscina (enterrada/semienterrada)", categoria: "generico", hospedagem: "livre", previa: "modelador",
descricao: "Abrigo de alvenaria/concreto com tampa, dimensionado pelo filtro e pelas bombas do catálogo Sodramar (REV007 de 04/08/2026): " +
"interno = equipamentos em fila + folga de serviço. Só volume e arquitetura; tubulação e hidráulica são outra frente. Origem no centro, no piso; desce. " +
"Folgas e espessuras são premissa RA (parâmetros). Orçamento: orçar à parte.",
parametros: I,
tipos: s.map(function (O) {
return { id: O.id, nome: O.nome, valores: { Filtro: O.filtro, Vazao_filtro_m3h: O.vazao, Bomba_cv: O.cv, Conferir: O.conferir, Filtro_D: O.fD, Filtro_H: O.fH,
Bomba_A: O.bA, Bomba_B: O.bB, Bomba_C: O.bC } };
}),
solidos: J,
servicos: [
l("escavacao", "Escavação da casa de máquinas", "m3", "Vol_escavacao"),
l("alvenaria", "Alvenaria das paredes da casa de máquinas", "m2", "Area_alvenaria"),
l("concreto", "Laje de fundo e tampa da casa de máquinas", "m3", "Vol_concreto"),
l("filtro", "Filtro de areia (catálogo)", "un", "1"),
l("bomba", "Motobomba de filtração (catálogo)", "un", "1"),
l("bomba_hidro", "Motobomba de hidromassagem (catálogo)", "un", "se(Com_hidro; 1; 0)")
],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Casa de máquinas da piscina (orçar à parte)" }
};
}
var u = 20;
var v = [
{ id: "zamia-8", nome: "Vidro 8 mm — folha até 800 mm, altura até 2,50 m (SeeGlass ONE, Zamia)", esp: 0.008, larg: 0.80, hMax8: 2.5, hMax10: 3.0, nMax: 0,
conferir: "Altura máx. 2500 mm (8 mm) / 3000 mm (10 mm) e painel até 800 mm: Zamia. Seção dos perfis e passo de empilhamento: o site não traz — usado o da Acristalia (28 mm) como premissa." },
{ id: "zamia-10", nome: "Vidro 10 mm — folha até 800 mm, altura até 3,00 m (SeeGlass ONE, Zamia)", esp: 0.010, larg: 0.80, hMax8: 2.5, hMax10: 3.0, nMax: 0,
conferir: "Idem Zamia 8 mm." },
{ id: "wikna-10", nome: "Vidro 10 mm — folha até 700 mm, altura até 3,00 m, até 20 folhas (Wiknaplast)", esp: 0.010, larg: 0.70, hMax8: 3.0, hMax10: 3.0, nMax: 20,
conferir: "Painel até 700 mm, altura até 3000 mm, 8 ou 10 mm, até 20 painéis: Wiknaplast. Perfis e passo de empilhamento: não informados — premissa Acristalia." },
{ id: "acristalia-8", nome: "Vidro 8 mm — folha até 700 mm, altura até 2,00 m (Basic Pro, Acristalia)", esp: 0.008, larg: 0.70, hMax8: 2.0, hMax10: 2.0, nMax: 0,
conferir: "Folha até 700 x 2000 mm, peso máx. 35 kg/folha, zona de armazenagem D = 28 x N + 17,5 mm (ficha p. 7). Seções dos trilhos: desenho p. 8 sem legenda — premissa RA." }
];
function w(I, J, K) {
var L = [
h("Sistema", "texto", "tipo", "", c, "Sistema de envidraçamento de catálogo"),
h("Conferir", "texto", "tipo", "", g, "O que o catálogo não traz ou é premissa — conferir"),
h("Vao", "comprimento", "instancia", 3.00, b, "Largura do vão entre apoios (a pele de vidro fecha o vão inteiro)"),
h("Altura", "comprimento", "instancia", 2.50, b, "Altura do piso até a face de baixo da viga/trilho superior"),
h("Espessura_vidro", "comprimento", "tipo", 0.008, b, "Espessura do vidro temperado (8 ou 10 mm)"),
h("Larg_max_folha", "comprimento", "tipo", 0.80, b, "Largura máxima de folha do sistema (catálogo do fabricante)"),
h("Altura_max_8", "comprimento", "tipo", 2.5, b, "Altura máxima com vidro de 8 mm (catálogo)"),
h("Altura_max_10", "comprimento", "tipo", 3.0, b, "Altura máxima com vidro de 10 mm (catálogo)"),
h("N_folhas_max", "inteiro", "tipo", 0, b, "Nº máximo de folhas do sistema (0 = sem limite informado)"),
h("Passo_pilha", "comprimento", "tipo", 0.028, b, "Passo entre folhas empilhadas — Acristalia Basic Pro: zona de armazenagem D = 28 x N + 17,5 mm (única fonte; premissa nos demais sistemas)"),
h("Const_pilha", "comprimento", "tipo", 0.0175, b, "Constante da zona de armazenagem (17,5 mm — Acristalia)"),
h("Embutido", "simnao", "tipo", true, b, "Trilho inferior embutido no piso (vão térreo livre)"),
h("Trilho_inf_alt", "comprimento", "tipo", 0.035, b, "Altura do trilho inferior (Acristalia p. 8, leitura do desenho sem legenda: a conferir)"),
h("Trilho_sup_alt", "comprimento", "tipo", 0.0505, b, "Altura do trilho superior (Acristalia p. 8, leitura do desenho: a conferir)"),
h("Trilho_larg", "comprimento", "tipo", 0.05, b, p + "largura (profundidade) dos trilhos"),
h("Junta", "comprimento", "tipo", 0.005, b, p + "junta/escova entre folhas fechadas"),
h("Folga_inf", "comprimento", "tipo", 0.012, b, p + "folga entre o fundo do vidro e o trilho"),
h("Encaixe_sup", "comprimento", "tipo", 0.02, b, p + "quanto o vidro entra no trilho superior"),
h("Perfil_folha_alt", "comprimento", "tipo", 0.03, b, p + "altura dos perfis de topo e de base da folha"),
h("Folga_lateral", "comprimento", "tipo", 0.02, b, p + "folga entre o apoio e a pilha de folhas recolhidas"),
h("Pilha_a_direita", "simnao", "instancia", true, b, "Lado do empilhamento: verdadeiro = +X (direita de quem olha de dentro), falso = −X"),
h("Pilha_para_fora", "simnao", "instancia", true, b, "A pilha de folhas recolhidas fica do lado +Z (fora) ou −Z (dentro)"),
h("Aberto", "simnao", "instancia", false, b, "Posição para o 3D: aberto (todas as folhas empilhadas)"),
h("Abertura", "numero", "instancia", 0, b, "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado"),
h("Cor_perfil", "material", "instancia", "Alumínio", f, "Cor do perfil: Alumínio, Alumínio branco, Alumínio preto ou Alumínio bronze"),
h("Material_vidro", "material", "tipo", "Vidro temperado", f, "Vidro"),
h("Simbolo_planta", "simnao", "instancia", true, b, "Desenha na planta a posição FECHADA (traço) e a seta do empilhamento"),
i("N_folhas", "inteiro", "max(1; teto(Vao/Larg_max_folha - 0.0001))", b, "Nº de folhas = vão / largura máxima de folha, arredondado para cima"),
i("Folha_larg", "comprimento", "(Vao - (N_folhas - 1)*Junta)/N_folhas", b, "Largura de cada folha"),
i("Folha_alt", "comprimento", "Altura - Trilho_sup_alt + Encaixe_sup - Folga_inf", b, "Altura do vidro"),
i("Altura_ok", "simnao", "Altura <= se(Espessura_vidro >= 0.0095; Altura_max_10; Altura_max_8) + 0.0001", b, "A altura respeita o limite do sistema para a espessura do vidro"),
i("Folhas_ok", "simnao", "N_folhas <= " + u + " e (N_folhas_max <= 0 ou N_folhas <= N_folhas_max)", b, "O nº de folhas respeita o limite do sistema"),
i("Zona_pilha", "comprimento", "Passo_pilha*N_folhas + Const_pilha", b, "Comprimento ocupado pela pilha de folhas recolhidas (a vão livre = Vao − isto)"),
i("Vao_livre_aberto", "comprimento", "Vao - Zona_pilha - Folga_lateral", b, "Vão livre com tudo aberto"),
i("Sinal_lado", "inteiro", "se(Pilha_a_direita; 1; -1)", b, "+1 = pilha em +X"),
i("Sinal_fora", "inteiro", "se(Pilha_para_fora; 1; -1)", b, "+1 = pilha em +Z"),
i("Fracao", "numero", "se(Aberto; 1; min(1; max(0; Abertura)))", b, "Fração aberta efetiva"),
i("Giro", "angulo", "90*Fracao", b, "Giro das folhas em planta (0 fechada, 90 recolhida perpendicular ao trilho)"),
i("Area_vidro", "area", "N_folhas*Folha_larg*Folha_alt", e, "Área de vidro (m²)"),
i("Trilho_inf_m", "comprimento", "Vao", e, "Trilho inferior (m)"),
i("Trilho_sup_m", "comprimento", "Vao", e, "Trilho superior (m)")
];
if (K) L.push(h("Espessura_parede", "comprimento", "instancia", 0.15, "Hospedeiro", "Vem da parede onde a pele de vidro é colocada"));
var M = [];
var N = "se(Embutido; 0 - Trilho_inf_alt; 0)";
M.push(j("tri", "Trilho inferior", "0", N, "0", "Vao", "Trilho_inf_alt", "Trilho_larg", "Cor_perfil"));
M.push(j("trs", "Trilho superior", "0", "Altura - Trilho_sup_alt", "0", "Vao", "Trilho_sup_alt", "Trilho_larg", "Cor_perfil"));
var O;
for (O = 1; O <= u; O++) {
var P = { visivel: "N_folhas >= " + O };
var Q = "((1 - Fracao)*Sinal_lado*(Vao/2 - (" + O + " - 1)*(Folha_larg + Junta)) + Fracao*Sinal_lado*(Vao/2 - Folga_lateral - (" + O + " - 1)*Passo_pilha))";
var R = Q + " - Sinal_lado*(Folha_larg/2)*cos(Giro)";
var S = "Sinal_fora*(Folha_larg/2)*sen(Giro)";
var T = "Giro*Sinal_fora*Sinal_lado";
M.push(j("f" + O, "Folha " + O + " (vidro)", R, "Folga_inf + Perfil_folha_alt", S, "Folha_larg", "Folha_alt - 2*Perfil_folha_alt", "Espessura_vidro", "Material_vidro", { rot: T, visivel: P.visivel }));
M.push(j("fb" + O, "Folha " + O + " — perfil de base", R, "Folga_inf", S, "Folha_larg", "Perfil_folha_alt", "Espessura_vidro + 0.012", "Cor_perfil", { rot: T, visivel: P.visivel }));
M.push(j("ft" + O, "Folha " + O + " — perfil de topo", R, "Folga_inf + Folha_alt - Perfil_folha_alt", S, "Folha_larg", "Perfil_folha_alt", "Espessura_vidro + 0.012", "Cor_perfil", { rot: T, visivel: P.visivel }));
}
var U = [];
for (O = 1; O <= u; O++) {
var V = "((" + O + " - 1)*(Folha_larg + Junta - Passo_pilha) - Folga_lateral)";
U.push({ id: "folha" + O, nome: "Folha " + O + " (vidro)", tipo: "recolher", geoEstado: true, grupo: "pele", solidos: ["f" + O, "fb" + O, "ft" + O],
eixo: { x: "Sinal_lado*(Vao/2 - (" + O + " - 1)*(Folha_larg + Junta))", y: "0", z: "0" },
angulo: "90", sentido: "Sinal_fora*Sinal_lado",
vetor: { x: "Sinal_lado*se(" + V + " >= 0; 1; -1)", y: "0", z: "0" }, curso: "max(abs(" + V + "); 0.000001)",
janela: { ini: "(min(" + O + "; N_folhas) - 1)/N_folhas*0.4", fim: "(min(" + O + "; N_folhas) - 1)/N_folhas*0.4 + 0.6" } });
}
M.push(j("sp-fechada", "Posição fechada (símbolo de planta)", "0", "0.002", "0", "Vao", "0.002", "0.004", "Cinza claro", { visivel: "Simbolo_planta e Fracao > 0.01" }));
M.push(j("sp-pilha", "Onde a pilha recolhida fica (símbolo de planta)", "Sinal_lado*(Vao/2 - Folga_lateral - Zona_pilha/2 + Passo_pilha/2)", "0.002", "Sinal_fora*(Folha_larg/2)", "Zona_pilha", "0.002", "Folha_larg", "Cinza claro", { visivel: "Simbolo_planta e Fracao < 0.99" }));
M.push({ id: "sp-seta", nome: "Seta do empilhamento (símbolo de planta)", forma: "extrusao", plano: "planta", x: "0", y: "0.004", z: "Sinal_fora*(Folha_larg + 0.25)",
altura: "0.002", contorno: [["Sinal_lado*(Vao/2 - 0.55)", "0 - 0.05"], ["Sinal_lado*(Vao/2 - 0.55)", "0.05"], ["Sinal_lado*(Vao/2 - 0.20)", "0"]], material: "Cinza escuro", visivel: "Simbolo_planta" });
return {
id: I, nome: J, categoria: "janela", hospedagem: K ? "parede" : "livre", previa: "modelador",
descricao: "Pele de vidro recolhível (folhas de vidro temperado de " + "8 ou 10 mm) que correm num trilho inferior embutido no piso e num trilho superior fixo na viga, e se recolhem EMPILHADAS de um lado (perpendiculares ao trilho), " +
"abrindo o vão inteiro. Nº de folhas = vão / largura máxima de folha do sistema (catálogo). " + (K ? "HOSPEDADA: abre o vão na parede." : "LIVRE: entre dois pilares/apoios (sem vão de parede).") +
" Origem no meio do vão, no piso, no eixo do trilho. Seções de trilho e passo de empilhamento: ver 'Conferir' do tipo. Orçamento: orçar à parte (não é vidro em perfil U).",
parametros: L,
tipos: v.map(function (W) {
return { id: W.id, nome: W.nome, valores: { Sistema: W.nome, Conferir: W.conferir, Espessura_vidro: W.esp, Larg_max_folha: W.larg, Altura_max_8: W.hMax8, Altura_max_10: W.hMax10, N_folhas_max: W.nMax } };
}),
abertura: K ? { largura: "Vao", altura: "Altura", peitoril: "0" } : undefined,
solidos: M,
partesMoveis: U,
servicos: [
l("vidro", "Vidro temperado das folhas", "m2", "Area_vidro"),
l("trilho_inf", "Trilho inferior embutido", "m", "Trilho_inf_m"),
l("trilho_sup", "Trilho superior", "m", "Trilho_sup_m"),
l("folhas", "Folhas (perfis, roldanas e ferragens do sistema)", "un", "N_folhas")
],
quantitativo: { unidade: "m2", quantidade: "Area_vidro", codigo: "", fonte: "", descricao: "Pele de vidro recolhível (orçar à parte)" }
};
}
var x = [
{ id: "tradicional-400-140", nome: "Tradicional 4,00 x 2,00 x 1,40", C: 4.00, L: 2.00, Pf: 1.40, folha: true },
{ id: "tradicional-400-100", nome: "Tradicional 4,00 x 2,00 x 1,00", C: 4.00, L: 2.00, Pf: 1.00 },
{ id: "tradicional-350-140", nome: "Tradicional 3,50 x 1,80 x 1,40", C: 3.50, L: 1.80, Pf: 1.40 },
{ id: "tradicional-350-100", nome: "Tradicional 3,50 x 1,80 x 1,00", C: 3.50, L: 1.80, Pf: 1.00 }
];
var y = "Tabela: https://www.splashpiscinas.com/piscinas/tradicional (03/11/2026)";
var z = "Volume é cálculo da RA pela forma: o fabricante não publica. Posição de skimmer, ralo, retornos e aspiração é premissa RA. Folga da cava 20 cm é da Fibralagos: pedir o manual da Splash. Sem hidroterapia no desenho.";
function A() {
var I = [
h("Fabricante", "texto", "tipo", "Splash Piscinas", c, "Fabricante"), h("Modelo_catalogo", "texto", "tipo", "", c, "Modelo no catálogo"),
h("Fonte", "texto", "tipo", "", c, "De onde vêm as medidas"), h("Conferir", "texto", "tipo", "", g, "O que o fabricante não traz ou é premissa do desenho"),
h("Comprimento", "comprimento", "tipo", 4.00, b, "Comprimento externo com a borda de fibra (catálogo)"), h("Largura", "comprimento", "tipo", 2.00, b, "Largura externa com a borda de fibra (catálogo)"),
h("Profundidade", "comprimento", "tipo", 1.40, b, "Profundidade total (catálogo)"), h("Borda_fibra", "comprimento", "tipo", 0.10, b, "Borda de fibra (folha do fabricante)"),
h("Aba", "comprimento", "tipo", 0.04, b, "Aba da borda (folha do fabricante)"), h("Raio_borda", "comprimento", "tipo", 0.21, b, "Raio do canto, medido no desenho"),
h("Linha_agua", "comprimento", "tipo", 0.17, b, "Linha 0,17 abaixo da borda (folha do fabricante)"), h("Rampa_fundo", "comprimento", "tipo", 0.37, b, "Da face externa até o fundo plano (folha do fabricante)"),
h("Alt_degrau", "comprimento", "tipo", 0.28, b, "Altura do degrau (folha do fabricante)"), h("Piso_degrau", "comprimento", "tipo", 0.28, b, "Piso do degrau (folha do fabricante)"),
h("Assento_abaixo", "comprimento", "tipo", 0.56, b, "Assento do banco abaixo da borda (folha do fabricante)"),
h("Espelhar", "simnao", "instancia", false, b, "Troca de lado a escada e os dispositivos"),
h("Com_agua", "simnao", "instancia", true, b, "Desenhar a água"), h("Com_dispositivos", "simnao", "instancia", true, b, "Desenhar skimmer, ralo, retornos e aspiração"),
h("Com_tubulacao", "simnao", "instancia", true, b, "Desenhar os tubos até a casa de máquinas mais perto (acompanham a piscina e a casa)"),
h("Borda_atermica", "comprimento", "instancia", 0.30, d, p + "largura da borda atérmica além da fibra; é ela que define o recorte do deck"),
h("Folga_cava", "comprimento", "instancia", 0.20, d, "Folga da cava por lado — Fibralagos, Manual de Instalação"), h("Lastro", "comprimento", "instancia", 0.10, d, "Base sob o casco — Fibralagos: 5 a 10 cm"),
h("DN_succao", "comprimento", "tipo", 0.04, d, "Sucção: ~40 mm lidos do desenho da Dry Pump. Conferir no kit do fabricante"), h("DN_retorno", "comprimento", "tipo", 0.025, d, "Retorno: ~26 mm lidos do desenho da Dry Pump. Conferir no kit do fabricante"),
i("Cava_C", "comprimento", "Comprimento + 2*Folga_cava", e, "Comprimento da cava"), i("Cava_L", "comprimento", "Largura + 2*Folga_cava", e, "Largura da cava"),
i("Cava_H", "comprimento", "Profundidade + Lastro", e, "Profundidade da cava"), i("Vol_escavacao", "volume", "Cava_C*Cava_L*Cava_H", e, "Volume escavado (prisma; sem talude)"),
i("Vol_lastro", "volume", "Cava_C*Cava_L*Lastro", e, "Lastro sob o casco"),
i("Area_atermica", "area", "(Comprimento + 2*Borda_atermica)*(Largura + 2*Borda_atermica) - Comprimento*Largura", e, "Borda atérmica (m²)")
];
return { id: "ra-piscina-splash-tradicional", nome: "Piscina Splash Tradicional (com escada, banco e borda atérmica)", categoria: "generico", hospedagem: "livre", previa: "modelador", geometria: "piscinageo", geo: "piscina",
descricao: "Arraste e gire no modelo: o deck e o terreno marcados como recortáveis abrem sozinhos e os tubos até a casa de máquinas acompanham. Origem no centro, no nível da borda. Casco e hidráulica: orçar à parte.",
agua: { tipo: "piscina", interior: "gerado", borda: "-0.01", normal: "0 - Linha_agua" },
parametros: I.concat(m()), solidos: [],
tipos: x.map(function (J) {
return { id: J.id, nome: J.nome, valores: { Modelo_catalogo: J.nome, Comprimento: J.C, Largura: J.L, Profundidade: J.Pf,
Fonte: J.folha ? "Folha 01/01 da Splash (Tradicional-4x1-40m.pdf); " + y : y,
Conferir: (J.folha ? "" : "Só a tabela do site: forma proporcional à folha do modelo 4,00 x 1,40. ") + z } };
}),
servicos: [l("escavacao", "Escavação da cava da piscina", "m3", "Vol_escavacao"), l("lastro", "Lastro sob o casco da piscina", "m3", "Vol_lastro"), l("atermica", "Borda atérmica", "m2", "Area_atermica")],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Piscina de fibra com hidráulica do fabricante (orçar à parte)" } };
}
function B() {
var I = [
h("Fabricante", "texto", "tipo", "Splash Piscinas / iGUi", c, "Fabricante"), h("Modelo_catalogo", "texto", "tipo", "Dry Pump", c, "Modelo"),
h("Fonte", "texto", "tipo", "Imagem CASA DE MÁQUINAS - DRY PUMP (cotas 776/524 x 443/184, alturas 314/329/383); https://www.splashpiscinas.com/piscinas/tradicional (03/11/2026)", c, "De onde vêm as medidas"),
h("Motobomba", "texto", "tipo", "1/2 CV autoescorvante", c, "Site do fabricante"), h("Filtragem", "texto", "tipo", "11,688 m³/h; área 0,29 m²; 6 micra", c, "Site do fabricante"),
h("Registros", "texto", "tipo", "retorno, drenagem, hidroterapia", c, "Site do fabricante"),
h("Conferir", "texto", "tipo", "Cor da tampa, interior que o desenho não mostra e altura de instalação em relação à água são premissa RA. Manual da Dry Pump não encontrado: pedir ao fabricante. Tensão e consumo não publicados.", g, "Premissas"),
h("Com_base", "simnao", "instancia", true, d, p + "base de concreto sob o equipamento"), h("Base_C", "comprimento", "instancia", 0.86, d, p + "comprimento da base"),
h("Base_L", "comprimento", "instancia", 0.50, d, p + "largura da base"), h("Base_esp", "comprimento", "instancia", 0.07, d, p + "espessura da base"),
h("Base_acima", "comprimento", "instancia", 0.01, d, p + "quanto a base fica acima do deck")
];
return { id: "ra-casa-maquinas-dry-pump", nome: "Casa de máquinas Dry Pump (tampa, bomba, motor, pré-filtro e registros)", categoria: "generico", hospedagem: "livre", previa: "modelador", geometria: "piscinageo", geo: "drypump",
descricao: "Peça única: arraste e gire no modelo que a base, a bomba, o motor e os tubos vão junto. A abertura dos registros fica no lado -Z local. Origem no centro da tampa, no deck.",
parametros: I, solidos: [], tipos: [{ id: "dry-pump", nome: "Dry Pump", valores: {} }],
servicos: [l("equipamento", "Casa de máquinas Dry Pump (fornecimento do fabricante)", "un", "1")],
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Casa de máquinas Dry Pump (orçar à parte)" } };
}
var C = { "Fibra Splash azul": ["#3f9fd0", 0], "Agua da piscina RA": ["#1f9fce", 0.72], "Dispositivo branco": ["#f2f3f1", 0], "Dispositivo preto": ["#1c1e20", 0], "Borda atermica": ["#e9e6df", 0],
"Tampa Dry Pump": ["#c7ccd0", 0], "Etiqueta Dry Pump": ["#2a2d31", 0], "Equipamento cinza escuro": ["#3a3e43", 0], "Equipamento preto RA": ["#17191c", 0], "Equipamento cinza claro": ["#a9afb5", 0],
"PVC branco": ["#eef0ef", 0], "Concreto base": ["#b9b7b0", 0] };
var D = {};
function E(I, J, K, L) {
var M = a.PiscinaGeo || (typeof require === "function" ? (function () { try { return require("./piscinageo.js"); } catch (W) { return null; } })() : null);
if (!M) { L.ok = false; L.erros.push("o gerador da piscina (js/piscinageo.js) não carregou"); return L; }
var N = L.valores || {}, O = I.geo + "|" + JSON.stringify(N), P = D[O];
if (!P) { P = I.geo === "drypump" ? M.dryPump(N) : M.piscina(N); D[O] = P; }
var Q = Infinity, R = -Infinity, S = Infinity, T = -Infinity, U = Infinity, V = -Infinity;
L.solidos = P.grupos.map(function (W, X) {
for (var Y = 0; Y + 2 < W.v.length; Y += 3) { Q = Math.min(Q, W.v[Y]); R = Math.max(R, W.v[Y]); S = Math.min(S, W.v[Y + 1]); T = Math.max(T, W.v[Y + 1]); U = Math.min(U, W.v[Y + 2]); V = Math.max(V, W.v[Y + 2]); }
var Z = C[W.material] || ["#999999", 0];
var _ = W.material === "Agua da piscina RA" ? "Água da piscina" : W.material;
return { id: "g" + (X + 1), nome: _, forma: "malha", origemForma: "piscina", suave: true, x: 0, y: 0, z: 0, rot: 0, v: W.v, f: W.f, material: _, cor: Z[0], transparencia: Z[1], volume: null };
});
L.caixa = { x0: Q, y0: S, z0: U, x1: R, y1: T, z1: V };
if (P.avisos && P.avisos.length) L.avisos = (L.avisos || []).concat(P.avisos);
if (I.geo !== "drypump" && P.volumeAguaL != null) { L.volumeAguaL = P.volumeAguaL; }
if (P.interior) L.$interior = P.interior;
return L;
}
function F() {
var I = [r(), t(), A(), B(), w("ra-vidro-retratil", "Pele de vidro recolhível (em abertura de parede)", true),
w("ra-vidro-retratil-livre", "Pele de vidro recolhível (livre entre pilares)", false)];
I.forEach(function (J) { if (J.abertura === undefined) delete J.abertura; });
return I;
}
var G = null;
var H = {
MODELOS: q, CONJUNTOS: s, SISTEMAS: v, MAX_FOLHAS: u,
lista: function () { if (!G) G = F(); return JSON.parse(JSON.stringify(G)); },
completar: E,
obter: function (I) { var J = this.lista(); for (var K = 0; K < J.length; K++) if (J[K].id === I) return J[K]; return null; }
};
a.FamiliasPiscina = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
