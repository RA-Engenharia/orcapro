/*RA:8f4b123a7bcb2a6383aa57357d830853:7e50cb5d012822efc44e5899499fc6f7*/
(function (a) {
"use strict";
function b(ia) { return Array.isArray(ia) ? ia : []; }
function c(ia, ja) { var ka = Number(ia); return isFinite(ka) ? ka : ja; }
function d(ia) { return ia == null ? "" : String(ia); }
function e(ia) { return Math.round(ia * 10000) / 10000; }
function f(ia) { return JSON.parse(JSON.stringify(ia)); }
var g = "hid-hidrometro", h = "RA_Hidro";
var i = [
{ id: 1, nome: "DMAE Uberlândia", oficial: false, base: 0.8, nichoMinL: 0, nichoMinA: 0, nichoMinP: 0,
fonte: "DMAE Uberlândia — pendente de confirmação (fontes secundárias): 80 cm do piso acabado ATÉ A BASE do abrigo/caixa, topo = base + altura do abrigo (apostila do concurso DMAE-MG Agente Comercial, OP-091JL-26: 'altura de referência de 80 cm até a base do conjunto'; Scribd 'Cavalete Padrão DMAE Classe II e III', scribd.com/document/423111352: caixa a 80 cm do piso acabado, base de concreto 12 cm, vão livre 4 cm entre o fundo da caixa e o hidrômetro; TCC UFU 2019 p. 5-6 citando DMAE Classe I dez/2009). PDF oficial 18423 'página não encontrada'" },
{ id: 2, nome: "SABESP", oficial: true, escopo: { dn: [20], qn: [1.5, 3] }, escopoTxt: "NTS 165 cobre só o DN 20 com hidrômetro de 1,5 e 3,0 m³/h", topo: 0.9, nichoMinL: 0, nichoMinA: 0, nichoMinP: 0,
fonte: "SABESP NTS 165 rev. 05 (jan/2015), item 7.1, p. 7: piso até a face superior da caixa = 0,90 m (1,00 m com caixas sobrepostas, item 7.1.2.1)" },
{ id: 3, nome: "COPASA", oficial: true, base: 0.5, topo: 1, nichoMinL: 0.6, nichoMinA: 0.5, nichoMinP: 0.12,
fonte: "COPASA cartilha 'Água — Como obter a ligação' v6 out/2022, p. 3 (altura H da base do nicho: 50/25/10 cm conforme a peça 3 de 100/75/60 cm) e p. 5 (nicho mín. 60 x 50 x 12 cm); topo = base + 50 cm. Comprimento da peça da região: conferir com a Copasa" },
{ id: 4, nome: "Abrigo de cavalete (Tabela 1.1)", oficial: false, base: 0, nichoMinL: 0.65, nichoMinA: 0.85, nichoMinP: 0.3, grande: { dn: 50, L: 0.9, A: 2, P: 0.4 },
fonte: "Carvalho Júnior, Instalações hidráulicas e o projeto de arquitetura, 14ª ed., Tabela 1.1, p. 33: abrigo de 0,85 x 0,65 x 0,30 m (altura x largura x profundidade; cavalete de 25 a 40 mm) e 2,00 x 0,90 x 0,40 m (cavalete de 50 mm). A tabela não dá a altura da base: 0 = no piso, editável em Base_abrigo_tabela" }
];
var j = {
concessionariaPadrao: 1, folgaVertical: 0.05, folgaLateral: 0.05, espessuraParedePadrao: 0.15, min: 0.1, max: 1.2,
fonte: "Padrão de CONCESSIONÁRIA (NBR 5626 não fixa a altura): " + i.map(function (ia) { return ia.nome + " — " + ia.fonte; }).join(" | "),
pendencia: "Altura vem da concessionária (parâmetro Concessionaria): DMAE Uberlândia — pendente de confirmação (fontes secundárias; o PDF oficial não existe mais: 0,80 m é a BASE do abrigo; base de concreto 12 cm e vão livre 4 cm do fundo ficam fora do modelo); COPASA: confirmar o comprimento da peça 3 da região; SABESP é oficial (NTS 165 rev. 05)."
};
function k(ia, ja) {
if (!ia || !ia.oficial) return false;
if (!ia.escopo) return true;
return ia.escopo.dn.indexOf(Math.round(c(ja && ja.DN_nominal, 0))) >= 0 && ia.escopo.qn.some(function (ka) { return Math.abs(ka - c(ja && ja.Vazao_nominal_m3h, -1)) < 1e-9; });
}
function l(ia) { for (var ja = 0; ja < i.length; ja++) if (i[ja].id === ia) return i[ja]; return null; }
var m = { "15": { rosca: 0.0264, roscaC: 0.01, chave: 0.032, porca: 0.018, tubete: 0.039, tubeteD: 0.021 }, "20": { rosca: 0.0332, roscaC: 0.012, chave: 0.038, porca: 0.023, tubete: 0.047, tubeteD: 0.0264 },
"25": { rosca: 0.0419, roscaC: 0.012, chave: 0.049, porca: 0.024, tubete: 0.057, tubeteD: 0.0333 }, "40": { rosca: 0.0596, roscaC: 0.012, chave: 0.07, porca: 0.027, tubete: 0.067, tubeteD: 0.0481 },
"50": { rosca: 0.062, roscaC: 0.0245, chave: 0, porca: 0, tubete: 0, tubeteD: 0.06, flange: 0.165, flangeE: 0.0245 } };
var n = { registro: 0.06, tubete: 0.04, retencao: 0.07, volante: 0.03, joelho: 0.032 };
var o = "LAO Indústria, Hidrômetro Multijato Magnético DN25 DN40 DN50 Classe B (cat. 4509010, rev. 2015), tabela Dimensões e Peso";
var p = "http://laoindustria.com.br/wp-content/uploads/2020/01/Hidr%C3%B4metro-Multijato-Magn%C3%A9tico-DN25_DN40_DN50-Classe-B_Baixa.pdf";
var q = "Saneago EN00.0236 rev. 01 (kit cavalete DN 20: espaço do hidrômetro 190 mm) — comprimento; largura e altura: anúncio de distribuidor (Akvometer 8 x 11 cm), fonte SECUNDÁRIA";
var r = "Dismed Medidores, ficha 'Hidrômetro unijato magnético classe B' (UJB), tabela Dimensões e Peso (p. 3): DN 15: A 13, B 115 (opcional 165), C 196, G 75, I 63 mm; DN 20: A 19, B 115 (opcional 190), C 212 (115) / 287 (190), G 86, I 72 mm; H 124 mm";
var s = "https://www.dismedmedidores.com.br/imagens/main/produtos/unijato-magnetico-classe-b.pdf", t = "Dismed, unijato magnético classe B (sem data de edição na ficha)";
var u = ["H (altura com tampa aberta) vem em coluna única (124 mm): aplicada a DN 15 e DN 20", "Letras A a I seguem o desenho da ficha: I = do eixo ao topo da relojoaria (conferido no desenho da LAO, mesmo formato de ficha)"];
var v = ["DN_agua: correspondência rosca → DN soldável (1\" = 32 mm, 1 1/2\" = 50 mm, 2\" = 60 mm)"];
var w = "FAE Tecnologia, catálogo Hidrômetro multijato delta mtf (08/2005), p. 3, Características Físicas: L 165/190, L1 243/284, H 77, H1 127,5, h 31, B 85 mm; rosca e tubete conforme NBR 8194";
var x = ["Catálogo de 08/2005: conferir se o modelo comprado mantém as cotas", "Comprimento do joelho do cavalete: reserva (o catálogo não traz)",
"Link_ficha: o catálogo não tem endereço público localizado (procurado em 28/12/2026) — pedir o arquivo ao fabricante"];
function y(ia, ja, ka) {
var la = ja === 20;
return { id: ia, nome: "FAE delta mtf multijato DN " + ja + " (" + (la ? "3/4" : "1/2") + "\") Qn " + String(ka).replace(".", ",") + " m³/h (Qmáx " + String(ka * 2).replace(".", ",") + ") — " + (la ? 190 : 165) + " mm, com cavalete", dn: ja, dnAgua: la ? 25 : 20, qn: ka, qmax: ka * 2, principio: "multijato",
fab: "FAE Tecnologia", codigo: "delta mtf " + String(ka * 2).replace(".", ",") + (la ? "x3/4\"x190" : "x1/2\"x165"), L: la ? 0.19 : 0.165, G: 0.085, acima: 0.077, abaixo: 0.031, tampa: 0.1275, C: la ? 0.284 : 0.243, dTubete: la ? 0.019 : 0.013,
cavalete: true, tubeteFicha: m[String(ja)].tubete, fonte: w, link: "", edicao: "delta mtf, 08/2005", pag: 3, conferir: x };
}
var z = [
y("fae-dn20-qn15-multijato", 20, 1.5), y("fae-dn20-qn25-multijato", 20, 2.5), y("fae-dn20-qn075-multijato", 20, 0.75), y("fae-dn15-qn15-multijato", 15, 1.5), y("fae-dn15-qn075-multijato", 15, 0.75),
{ id: "dn15-qn075-unijato", nome: "Unijato DN 15 (1/2\") Qn 0,75 m³/h (Qmáx 1,5) — 115 mm, classe B", dn: 15, dnAgua: 20, qn: 0.75, qmax: 1.5, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB0",
L: 0.115, G: 0.075, acima: 0.063, abaixo: 0.019, tampa: 0.124, C: 0.196, dTubete: 0.013, fonte: r, link: s, edicao: t, pag: 3, conferir: u },
{ id: "dn20-qn15-unijato", nome: "Unijato DN 20 (3/4\") Qn 1,5 m³/h (Qmáx 3,0) — 190 mm, classe B", dn: 20, dnAgua: 25, qn: 1.5, qmax: 3, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB1",
L: 0.19, G: 0.086, acima: 0.072, abaixo: 0.022, tampa: 0.124, C: 0.287, dTubete: 0.019, fonte: r + "; o comprimento de 190 mm também é o espaço do hidrômetro do kit Saneago EN00.0236 rev. 01", link: s, edicao: t, pag: 3, conferir: u },
{ id: "dn20-qn25-unijato", nome: "Unijato DN 20 (3/4\") Qn 2,5 m³/h (Qmáx 5,0) — 190 mm, classe B", dn: 20, dnAgua: 25, qn: 2.5, qmax: 5, principio: "unijato", fab: "Dismed Medidores", codigo: "UJB2",
L: 0.19, G: 0.086, acima: 0.072, abaixo: 0.022, tampa: 0.124, C: 0.287, dTubete: 0.019, fonte: r + " (o Qn 2,5 só existe em DN 20 nesta ficha; mesmas cotas da coluna DN 20 / 190 mm)", link: s, edicao: t, pag: 3, conferir: u },
{ id: "dn20-qn25-volumetrico", nome: "Volumétrico DN 20 (3/4\") Qn 2,5 m³/h (Qmáx 5,0) — 115 mm", dn: 20, dnAgua: 25, qn: 2.5, qmax: 5, principio: "volumetrico", fab: "Especificação DAE Jundiaí (sem fabricante)", codigo: "ETM-031",
L: 0.115, G: 0.086, acima: 0.111, tampa: 0, C: 0, dTubete: 0.019, fonte: "DAE Jundiaí, ETM-031 versão 2 (04/12/2025), item 4.1: volumétrico DN 20 (3/4\"), Qn 2,5, comprimento 115 mm; item 4.1.7: altura MÁXIMA de 111 mm entre o eixo e a face superior da relojoaria sem a tampa", link: "https://daejundiai.com.br/wp-content/uploads/2025/12/ETM-31.pdf", edicao: "ETM-031 versão 2 (04/12/2025)", pag: 4,
conferir: ["Altura_acima_eixo: 111 mm é o MÁXIMO da ETM-031 (item 4.1.7), não a cota de um modelo", "Largura (diâmetro do corpo): a ETM-031 não cota; 86 mm é a reserva do unijato DN 20 da Dismed", "Altura_tampa_aberta, comprimento com conexões e tubete: sem ficha de volumétrico"] },
{ id: "lao-dn25-qn35-multijato", nome: "LAO Multijato magnético DN 25 (1\") Qn 3,5 m³/h (Qmáx 7) — classe B", dn: 25, dnAgua: 32, qn: 3.5, qmax: 7, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B3 / MJ4B3",
L: 0.26, G: 0.1, acima: 0.09, abaixo: 0.032, tampa: 0.16, C: 0.378, dTubete: 0.025, fonte: o, link: p, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: v },
{ id: "lao-dn25-qn5-multijato", nome: "LAO Multijato magnético DN 25 (1\") Qn 5 m³/h (Qmáx 10) — classe B", dn: 25, dnAgua: 32, qn: 5, qmax: 10, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B4 / MJ4B4",
L: 0.26, G: 0.1, acima: 0.09, abaixo: 0.032, tampa: 0.16, C: 0.378, dTubete: 0.025, fonte: o, link: p, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: v },
{ id: "lao-dn40-qn10-multijato", nome: "LAO Multijato magnético DN 40 (1 1/2\") Qn 10 m³/h (Qmáx 20) — classe B", dn: 40, dnAgua: 50, qn: 10, qmax: 20, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B5 / MJ4B5",
L: 0.3, G: 0.122, acima: 0.103, abaixo: 0.042, tampa: 0.18, C: 0.438, dTubete: 0.038, fonte: o, link: p, edicao: "cat. 4509010, rev. 2015", pag: 2, conferir: v },
{ id: "lao-dn50-qn15-multijato", nome: "LAO Multijato magnético DN 50 (2\") Qn 15 m³/h (Qmáx 30) — flangeado, classe B", dn: 50, dnAgua: 60, qn: 15, qmax: 30, principio: "multijato", fab: "LAO Indústria", codigo: "MJ9B6 / MJ4B6",
L: 0.27, G: 0.17, acima: 0.123, abaixo: 0.084, corpo: "Azul", tampa: 0.211, C: 0.34, dTubete: 0.05, fonte: o, link: p, edicao: "cat. 4509010, rev. 2015", pag: 2,
conferir: v.concat(["DN 50 é flangeado (contra-flanges): a ligação ao tubo soldável DN 60 depende da conexão escolhida", "Comprimento 270 mm (ficha LAO, B) diverge de outros fabricantes (300 mm): conferir o modelo comprado"]) }
];
function A() { return f(z); }
function B(ia) { var ja; for (ja = 0; ja < z.length; ja++) if (z[ja].id === ia) return z[ja]; return null; }
function C() {
var ia = [j.pendencia, "Comprimentos do registro, do tubete/união e da válvula de retenção do kit, e a altura da tampa do abrigo: reserva (a ficha da Saneago cita as peças e não as cota; catálogos de registro lidos não trazem o desenho cotado).",
"Nicho parcial: o motor de paredes (BimEdit.vaosNaParede) aceita vão com profundidade; o fundo é peça dele e a parede perde só A × profundidade de volume (parede fina demais para o corpo: o abrigo atravessa, com aviso do auditor). Regra de medição em REGRA_NICHO (js/bimedit.js).",
"Símbolo de planta (círculo com a letra H): padrão da apostila UFRJ; as legendas de projeto divergem (losango em Águas Lindas de Goiás, só texto no COFFITO): confirmar com o padrão de desenho da casa.",
"Preço e código SINAPI do hidrômetro e do kit: sem match lido — ficam pendentes no Orçamento do modelo."];
z.forEach(function (ja) { ja.conferir.forEach(function (ka) { ia.push(ja.id + ": " + ka); }); });
return ia;
}
function D(ia, ja, ka, la, ma, na, oa) {
var pa = { nome: ia, tipoDado: ja, escopo: na || "tipo", valor: ka, grupo: la || h, descricao: ma };
if (oa) { pa.formula = oa; pa.escopo = "instancia"; }
return pa;
}
function E(ia, ja) { var ka = i[3]; return "se(Concessionaria = 3; " + i[2][ia] + "; se(Concessionaria = 4; se(DN_nominal >= " + ka.grande.dn + "; " + ka.grande[ja] + "; " + ka[ia] + "); 0))"; }
function F() {
var ia = "Dimensões do modelo", ja = "Instalação", ka = "Kit do cavalete", la = "Calculado (não editar)";
return [
D("Fabricante", "texto", "", h, "Fabricante do hidrômetro"), D("Linha", "texto", "", h, "Linha/modelo"), D("Codigo", "texto", "", h, "Código do fabricante (não é código SINAPI)"),
D("Descricao_ficha", "texto", "", h, "Descrição como na ficha"), D("Link_ficha", "texto", "", h, "Endereço da ficha"), D("Edicao_ficha", "texto", "", h, "Edição da ficha"),
D("Pagina_ficha", "inteiro", 0, h, "Página da ficha (0 = sem ficha)"), D("Pagina_cotas", "inteiro", 0, h, "Página com a tabela de cotas (0 = não há)"), D("Cotas_ficha", "texto", "", h, "Cotas da ficha"),
D("A_conferir", "simnao", true, h, "Sim = há cota que a ficha não dá"), D("Conferir", "texto", "", h, "O que conferir neste modelo"), D("Sistemas_RA", "texto", "agua_fria", h, "Sistemas dos conectores"),
D("Principio", "texto", "unijato", ia, "Princípio de medição: unijato, multijato ou volumetrico"),
D("Desenho", "inteiro", 1, ia, "Forma desenhada: 1 = multijato de corpo compacto (FAE), 2 = unijato (Dismed), 3 = multijato de latão com aro oitavado (LAO), 4 = volumétrico"),
D("DN_nominal", "numero", 20, ia, "DN nominal do hidrômetro (mm): 15, 20, 25, 40, 50"), D("DN_agua", "numero", 25, ia, "DN do tubo soldável que liga na entrada e na saída (mm)"),
D("Vazao_nominal_m3h", "numero", 1.5, ia, "Vazão nominal Qn (m³/h)"), D("Vazao_maxima_m3h", "numero", 3, ia, "Vazão máxima Qmáx (m³/h)"),
D("Comprimento", "comprimento", 0.19, ia, "Comprimento do corpo sem conexões (m)"), D("Largura", "comprimento", 0.08, ia, "Largura (diâmetro) do corpo (m)"),
D("Altura_acima_eixo", "comprimento", 0.07, ia, "Do eixo do tubo ao topo da relojoaria (m)"), D("Altura_tampa_aberta", "comprimento", 0, ia, "Altura total com a tampa da relojoaria aberta (m; 0 = sem dado)"),
D("Comprimento_com_conexoes", "comprimento", 0, ia, "Comprimento com as conexões do fabricante (m; 0 = sem dado)"), D("Diametro_tubete", "comprimento", 0.025, ia, "Diâmetro do tubete (m)"),
D("Altura_abaixo_eixo", "comprimento", 0, ia, "Do eixo do tubo ao fundo do corpo (m; 0 = metade da largura)"), D("Tubete_ficha", "comprimento", 0, ia, "Comprimento do tubete pela NBR 8194, Tabela 5 (m; 0 = usa Comprimento_tubete)"),
D("Rosca_diametro", "comprimento", 0.0332, ia, "Diâmetro externo da rosca do hidrômetro (m)"), D("Rosca_comprimento", "comprimento", 0.012, ia, "Comprimento da rosca (m) — NBR 8194, Tabela 2"),
D("Porca_chave", "comprimento", 0.038, ia, "Porca: medida entre faces S (m) — NBR 8194, Tabela 4"), D("Porca_comprimento", "comprimento", 0.023, ia, "Porca: comprimento t (m) — NBR 8194, Tabela 4"),
D("Tubete_diametro_ext", "comprimento", 0.0264, ia, "Tubete: diâmetro externo d2 (m) — NBR 8194, Tabela 5"), D("Flange_diametro", "comprimento", 0, ia, "Flange (m; 0 = extremidade roscada) — NBR 8194, Tabela 3"), D("Flange_espessura", "comprimento", 0.0245, ia, "Espessura do flange (m) — NBR 8194, Tabela 3"),
D("Com_cavalete", "simnao", false, ka, "CAVALETE: a entrada sobe do piso e a saída desce ao piso, com um joelho em cada ponta (as bocas ficam no piso, viradas para baixo). Desligado = bocas na horizontal, nas pontas do kit", "instancia"),
D("Comprimento_joelho", "comprimento", n.joelho, ka, "Do eixo da descida até a face do joelho (m) — reserva", "instancia"),
D("Tampa_relojoaria_aberta", "simnao", false, ka, "Mostra a tampa da relojoaria aberta (leitura)", "instancia"),
D("Base_abrigo_tabela", "comprimento", 0, ja, "Abrigo da Tabela 1.1: altura do piso até a BASE (m). A tabela não dá este valor: 0 = no piso", "instancia"),
D("Concessionaria", "inteiro", j.concessionariaPadrao, ja, "CONCESSIONÁRIA que define a altura e o nicho: 1 = DMAE Uberlândia (pendente de confirmação), 2 = SABESP (NTS 165 rev. 05), 3 = COPASA (cartilha v6 out/2022), 4 = abrigo de cavalete da Tabela 1.1 (Carvalho Júnior, 14ª ed.)", "instancia"),
D("Base_abrigo_DMAE", "comprimento", i[0].base, ja, "DMAE Uberlândia — pendente de confirmação (fontes secundárias): altura do piso acabado até a BASE do abrigo/caixa (m); o topo é a base + a altura do abrigo. Apostila DMAE-MG (OP-091JL-26) e Scribd 'Cavalete Padrão DMAE Classe II e III'", "instancia"),
D("Altura_DMAE", "comprimento", 0, ja, "LEGADO (1.2.599/1.2.600): na versão antiga era o TOPO do abrigo DMAE. 0 = não existe no dado salvo. Se vier diferente de 0,80 (valor digitado), o topo escolhido é mantido; 0,80 (o padrão antigo) segue a nova regra de base 0,80. O campo antigo nunca é apagado do dado salvo", "instancia"),
D("Altura_SABESP", "comprimento", i[1].topo, ja, "SABESP: piso até a face superior da caixa (m) — NTS 165 rev. 05 (jan/2015), item 7.1, p. 7", "instancia"),
D("Base_nicho_COPASA", "comprimento", i[2].base, ja, "COPASA: altura entre o piso e a BASE do nicho (m): 0,50 (peça 3 de 100 cm), 0,25 (75 cm) ou 0,10 (60 cm) — cartilha v6 out/2022, p. 3; confirme a peça da região", "instancia"),
D("Altura_manual", "comprimento", 0, ja, "Altura do topo do abrigo digitada por você (m); 0 = usar a da concessionária escolhida", "instancia"),
D("Folga_vertical", "comprimento", j.folgaVertical, ja, "Folga entre o hidrômetro e o teto/fundo do abrigo (m)", "instancia"),
D("Folga_profundidade", "comprimento", 0.01, ja, "Folga entre o corpo do hidrômetro e a frente/fundo do nicho (m) — premissa de modelagem, não de norma", "instancia"),
D("Fundo_min", "comprimento", 0.03, ja, "Fundo de parede mínimo que vale deixar (m): com menos que isso o abrigo atravessa a parede (premissa de modelagem)", "instancia"),
D("Folga_lateral", "comprimento", j.folgaLateral, ja, "Folga entre o kit e a lateral do abrigo (m)", "instancia"),
D("Espessura_parede", "comprimento", j.espessuraParedePadrao, ja, "Espessura da parede (o editor grava a da parede hospedeira)", "instancia"),
D("Parede_curva", "simnao", false, ja, "1 quando a parede hospedeira é CURVA (o editor grava): o motor de paredes não faz nicho em curva e o abrigo atravessa — sem fundo", "instancia"),
D("Nome", "texto", "", ja, "Nome/identificação na prancha (ex.: HM-01)", "instancia"),
D("Com_registro_entrada", "simnao", true, ka, "Registro ANTES do hidrômetro (registro do cavalete)", "instancia"),
D("Com_tubete", "simnao", true, ka, "Tubete + porca (união) nas duas pontas do hidrômetro", "instancia"),
D("Com_retencao", "simnao", false, ka, "Válvula de retenção DEPOIS do hidrômetro", "instancia"),
D("Com_registro_saida", "simnao", true, ka, "Registro DEPOIS do hidrômetro (registro de uso do cliente)", "instancia"),
D("Com_tampa", "simnao", false, ka, "Desenha a tampa do abrigo fechada (desligada para ver o hidrômetro)", "instancia"),
D("Comprimento_registro", "comprimento", n.registro, ka, "Comprimento do registro (m) — reserva", "instancia"),
D("Comprimento_tubete", "comprimento", n.tubete, ka, "Comprimento do conjunto tubete + porca (m) — reserva", "instancia"),
D("Comprimento_retencao", "comprimento", n.retencao, ka, "Comprimento da válvula de retenção (m) — reserva", "instancia"),
D("A_reg_e", "comprimento", 0, la, "Trecho do registro de entrada", "instancia", "se(Com_registro_entrada; Comprimento_registro; 0)"),
D("A_tub", "comprimento", 0, la, "Trecho de cada tubete", "instancia", "se(Com_tubete; se(Tubete_ficha > 0; Tubete_ficha; Comprimento_tubete); 0)"),
D("A_ret", "comprimento", 0, la, "Trecho da retenção", "instancia", "se(Com_retencao; Comprimento_retencao; 0)"),
D("A_reg_s", "comprimento", 0, la, "Trecho do registro de saída", "instancia", "se(Com_registro_saida; Comprimento_registro; 0)"),
D("A_joe", "comprimento", 0, la, "Trecho do joelho de cada ponta do cavalete", "instancia", "se(Com_cavalete; Comprimento_joelho; 0)"),
D("Abaixo", "comprimento", 0, la, "Do eixo ao fundo do corpo", "instancia", "se(Altura_abaixo_eixo > 0; Altura_abaixo_eixo; Largura/2)"),
D("Xc", "comprimento", 0, la, "Meio do hidrômetro (x)", "instancia", "X_hid + Comprimento/2"),
D("Kit_comprimento", "comprimento", 0, la, "Comprimento total do kit (de boca a boca)", "instancia", "A_joe + A_reg_e + A_tub + Comprimento + A_tub + A_ret + A_reg_s + A_joe"),
D("X0", "comprimento", 0, la, "Início do kit (x)", "instancia", "-Kit_comprimento/2"),
D("X_hid", "comprimento", 0, la, "Início do hidrômetro (x)", "instancia", "X0 + A_joe + A_reg_e + A_tub"),
D("X_tub2", "comprimento", 0, la, "Início do 2º tubete (x)", "instancia", "X_hid + Comprimento"),
D("X_ret", "comprimento", 0, la, "Início da retenção (x)", "instancia", "X_tub2 + A_tub"),
D("X_reg_s", "comprimento", 0, la, "Início do registro de saída (x)", "instancia", "X_ret + A_ret"),
D("Altura_concessionaria", "comprimento", 0, la, "Topo do abrigo pela concessionária escolhida (DMAE: base + altura do abrigo; SABESP: face superior; COPASA: base + nicho)", "instancia", "se(Concessionaria = 4; Base_abrigo_tabela + Nicho_altura; se(Concessionaria = 2; Altura_SABESP; se(Concessionaria = 3; Base_nicho_COPASA + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; " + i[2].nichoMinA + "); se(Altura_DMAE > 0; se(Altura_DMAE = 0.8; Base_abrigo_DMAE + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura); Altura_DMAE); Base_abrigo_DMAE + max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura)))))"),
D("Altura_topo_abrigo", "comprimento", 0, la, "ALTURA DO TOPO DO ABRIGO sobre o piso/calçada (m): a digitada em Altura_manual, ou a da concessionária", "instancia", "se(Altura_manual > 0; Altura_manual; Altura_concessionaria)"),
D("Nicho_min_largura", "comprimento", 0, la, "Largura mínima do nicho da concessionária (COPASA 0,60 m)", "instancia", E("nichoMinL", "L")),
D("Nicho_min_altura", "comprimento", 0, la, "Altura mínima do nicho da concessionária (COPASA 0,50 m)", "instancia", E("nichoMinA", "A")),
D("Nicho_largura", "comprimento", 0, la, "Largura do vão (nicho/abrigo) cortado na parede", "instancia", "max(Kit_comprimento + 2*Folga_lateral; Nicho_min_largura)"),
D("Nicho_altura", "comprimento", 0, la, "Altura do vão", "instancia", "max(Altura_acima_eixo + Largura/2 + 2*Folga_vertical; Nicho_min_altura)"),
D("Peitoril", "comprimento", 0, la, "Cota da base do vão sobre o piso", "instancia", "Altura_topo_abrigo - Nicho_altura"),
D("Nicho_min_profundidade", "comprimento", 0, la, "Profundidade mínima do nicho da concessionária (COPASA 0,12 m)", "instancia", E("nichoMinP", "P")),
D("Prof_calc", "comprimento", 0, la, "Profundidade do nicho que o corpo pede (limitada à parede)", "instancia", "min(Espessura_parede; max(Nicho_min_profundidade; Largura + 2*Folga_profundidade))"),
D("Fundo", "comprimento", 0, la, "Espessura de parede que FICA atrás do nicho (0 = o abrigo atravessa a parede)", "instancia", "se(Parede_curva; 0; se(Espessura_parede - Prof_calc < Fundo_min; 0; Espessura_parede - Prof_calc))"),
D("Profundidade_nicho", "comprimento", 0, la, "Profundidade do nicho a partir da face da frente", "instancia", "Espessura_parede - Fundo"),
D("Z_eixo", "comprimento", 0, la, "Posição do eixo do tubo na espessura da parede: meio do nicho", "instancia", "Fundo/2"),
D("Y_eixo", "comprimento", 0, la, "Altura do EIXO do hidrômetro sobre o piso: o conjunto (do fundo do corpo ao topo da relojoaria) CENTRADO no nicho", "instancia", "Peitoril + Nicho_altura/2 - (Altura_acima_eixo - Largura/2)/2"),
D("R_tubo", "comprimento", 0, la, "Raio do tubo", "instancia", "DN_agua/2000"),
D("Material", "material", "Latão", "Materiais", "Material de aparência")
];
}
function G(ia, ja, ka, la, ma, na, oa, pa, qa, ra) {
var sa = { id: ia, nome: ja, forma: "cilindro", eixo: ka, x: la, y: ma, z: na, raio: oa, altura: pa, material: qa || "Material" };
if (ra) sa.visivel = ra; return sa;
}
function H(ia, ja, ka, la, ma, na, oa, pa, qa, ra) {
var sa = { id: ia, nome: ja, forma: "revolucao", eixo: ka, x: la, y: ma, z: na, perfil: oa, material: pa || "Material", segmentos: ra || 16 };
if (qa) sa.visivel = qa; return sa;
}
function I(ia, ja, ka, la, ma) {
var na = ka + " + " + la + "/2", oa = "Y_eixo + R_tubo*1.75 + 0.006";
return [
H("registro_" + ia, "Registro de esfera (" + ja + ")", "x", ka, "Y_eixo", "Z_eixo", [["R_tubo*1.45", "0"], ["R_tubo*1.45", la + "*0.2"], ["R_tubo*1.2", la + "*0.22"], ["R_tubo*1.75", la + "*0.38"], ["R_tubo*1.75", la + "*0.62"], ["R_tubo*1.2", la + "*0.78"], ["R_tubo*1.45", la + "*0.8"], ["R_tubo*1.45", la]], "Latão", ma, 16),
G("castelo_" + ia, "Pescoço do registro (" + ja + ")", "y", na, "Y_eixo", "Z_eixo", "R_tubo*0.8", "R_tubo*1.75 + 0.006", "Latão", ma),
G("haste_" + ia, "Haste do registro (" + ja + ")", "y", na, oa, "Z_eixo", "0.004", "0.01", "Metal cromado", ma),
J("volante_" + ia, "Alavanca do registro (" + ja + ")", na + " + " + la + "*0.42", oa + " + 0.008", "Z_eixo", la + "*1.05", "0.005", "R_tubo*1.1", "Vermelho", ma)
];
}
function J(ia, ja, ka, la, ma, na, oa, pa, qa, ra) {
var sa = { id: ia, nome: ja, forma: "caixa", x: ka, y: la, z: ma, dx: na, dy: oa, dz: pa, material: qa || "Material" };
if (ra) sa.visivel = ra; return sa;
}
function K(ia, ja, ka, la, ma) { var na = String(e(1 / Math.cos(Math.PI / la))), oa = "Porca_chave/2*" + na; return H(ia, ja, "x", ka, "Y_eixo", "Z_eixo", [[oa + "*0.93", "0"], [oa, "Porca_comprimento*0.12"], [oa, "Porca_comprimento*0.88"], [oa + "*0.93", "Porca_comprimento"]], "Latão", ma, la); }
function L() {
var ia = "se(Com_tubete; se(Flange_diametro > 0; 0; 1); 0)", ja = "se(Com_tubete; se(Flange_diametro > 0; 0; se(DN_nominal = 40; 0; 1)); 0)", ka = "se(Com_tubete; se(Flange_diametro > 0; 0; se(DN_nominal = 40; 1; 0)); 0)";
var la = "se(Com_cavalete; 1; 0)", ma = "se(Flange_diametro > 0; 1; 0)", na = "se(Tampa_relojoaria_aberta; 1; 0)", oa = "se(Tampa_relojoaria_aberta; 0; 1)", pa = "X_hid - Porca_comprimento + Rosca_comprimento", qa = "X_tub2 - Rosca_comprimento", ra = "Altura_acima_eixo";
var sa = "se(Desenho = 2; 0.36; 0.45)", ta = "se(Desenho = 3; 0.86; se(Desenho = 4; 0.84; 1))", ua = "se(Desenho = 2; 1.24; se(Desenho = 3; 0.68; se(Desenho = 4; 0.6; 1)))";
function va(xa, ya, za) {
var Aa = [], Ba = 6, Ca, Da;
for (Ca = 0; Ca <= Ba; Ca++) { Da = Math.PI * Ca / Ba; Aa.push(["R_tubo*1.3*" + e(Math.max(0.02, Math.sin(Da))), "R_tubo*1.3*" + e(1 - Math.cos(Da))]); }
return H(xa, ya, "y", za, "Y_eixo - R_tubo*1.3", "Z_eixo", Aa, "PVC", la, 12);
}
function wa(xa) { xa.naParede = true; return xa; }
return [
H("tubo_hid", "Carcaça do hidrômetro (pontas roscadas e fuso)", "x", "X_hid", "Y_eixo", "Z_eixo", [["Rosca_diametro/2", "0"], ["Rosca_diametro/2", "Rosca_comprimento"], ["Rosca_diametro/2*0.86", "Rosca_comprimento + 0.002"], ["max(Abaixo*0.86; Rosca_diametro/2*0.9)", "Comprimento/2"],
["Rosca_diametro/2*0.86", "Comprimento - Rosca_comprimento - 0.002"], ["Rosca_diametro/2", "Comprimento - Rosca_comprimento"], ["Rosca_diametro/2", "Comprimento"]], "Material"),
H("corpo", "Copo da carcaça (câmara de medição)", "y", "Xc", "Y_eixo - Abaixo", "Z_eixo", [["Largura*0.2", "0"], ["Largura*" + sa + "*0.74", "Abaixo*0.12"], ["Largura*" + sa + "*0.92", "Abaixo*0.55"], ["Largura*" + sa + "*0.98", "Abaixo"], ["Largura*" + sa, "Abaixo + " + ra + "*se(Desenho = 4; 0.5; 0.28)"]], "Material", "", 24),
H("anel", "Caixa da relojoaria (proteção preta)", "y", "Xc", "Y_eixo + " + ra + "*se(Desenho = 2; 0.12; se(Desenho = 3; 0.4; se(Desenho = 4; 0.45; 0.24)))", "Z_eixo",
[["Largura/2*" + ta, "0"], ["Largura/2*" + ta, ra + "*0.14*" + ua], ["Largura*0.47*" + ta, ra + "*0.16*" + ua], ["Largura*0.47*" + ta, ra + "*0.3*" + ua], ["Largura*0.42*" + ta, ra + "*0.33*" + ua], ["Largura*0.42*" + ta, ra + "*0.5*" + ua]], "Preto", "", 24),
H("topo_latao", "Aro de fechamento oitavado", "y", "Xc", "Y_eixo + " + ra + "*se(Desenho = 4; 0.34; 0.2)", "Z_eixo", [["Largura/2", "0"], ["Largura/2", ra + "*0.16"], ["Largura*0.45", ra + "*0.2"], ["Largura*0.45", ra + "*0.23"]], "Latão", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))", 8),
G("parafuso_1", "Parafuso do aro", "y", "Xc - Largura*0.3", "Y_eixo + " + ra + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo - Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
G("parafuso_2", "Parafuso do aro", "y", "Xc + Largura*0.3", "Y_eixo + " + ra + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo - Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
G("parafuso_3", "Parafuso do aro", "y", "Xc + Largura*0.3", "Y_eixo + " + ra + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo + Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
G("parafuso_4", "Parafuso do aro", "y", "Xc - Largura*0.3", "Y_eixo + " + ra + "*se(Desenho = 4; 0.57; 0.43)", "Z_eixo + Largura*0.3", "0.0045", "0.005", "Metal cromado", "se(Desenho = 3; 1; se(Desenho = 4; 1; 0))"),
J("base", "Base de apoio da carcaça", "Xc", "Y_eixo - Abaixo", "Z_eixo", "Comprimento*0.42", "Abaixo*0.45", "Largura*0.56", "Material", "se(Desenho = 2; 1; 0)"),
G("relojoaria", "Relojoaria (mostrador)", "y", "Xc", "Y_eixo + " + ra + "*0.7", "Z_eixo", "Largura*0.38", ra + "*0.12", "Branco"),
H("tampa_rel", "Tampa da relojoaria (fechada)", "y", "Xc", "Y_eixo + " + ra + "*0.82", "Z_eixo", [["Largura*0.42", "0"], ["Largura*0.42", ra + "*0.13"], ["Largura*0.38", ra + "*0.18"]], "Preto", oa),
G("tampa_rel_ab", "Tampa da relojoaria (aberta)", "z", "Xc", "Y_eixo + max(" + ra + "; se(Altura_tampa_aberta > " + ra + " + Abaixo; Altura_tampa_aberta; " + ra + " + Largura*0.6)) - Largura*0.42", "Z_eixo - Largura*0.42", "Largura*0.42", "0.006", "Preto", na),
J("roletes", "Janela dos roletes", "Xc - Largura*0.04", "Y_eixo + " + ra + "*0.82", "Z_eixo - Largura*0.13", "Largura*0.34", "0.0008", "Largura*0.11", "Preto", na),
J("roletes_frac", "Roletes das frações", "Xc + Largura*0.18", "Y_eixo + " + ra + "*0.82", "Z_eixo - Largura*0.13", "Largura*0.09", "0.001", "Largura*0.11", "Vermelho", na),
G("relogio_1", "Relógio das frações", "y", "Xc - Largura*0.14", "Y_eixo + " + ra + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.085", "0.0006", "Metal cromado", na),
G("relogio_2", "Relógio das frações", "y", "Xc + Largura*0.14", "Y_eixo + " + ra + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.085", "0.0006", "Metal cromado", na),
J("ponteiro_1", "Ponteiro", "Xc - Largura*0.14", "Y_eixo + " + ra + "*0.82", "Z_eixo + Largura*0.105", "Largura*0.016", "0.0014", "Largura*0.085", "Vermelho", na),
J("ponteiro_2", "Ponteiro", "Xc + Largura*0.165", "Y_eixo + " + ra + "*0.82", "Z_eixo + Largura*0.13", "Largura*0.08", "0.0014", "Largura*0.016", "Vermelho", na),
H("cupula", "Cúpula de vidro da relojoaria", "y", "Xc", "Y_eixo + " + ra + "*0.84", "Z_eixo", [["Largura*0.37", "0"], ["Largura*0.34", ra + "*0.05"], ["Largura*0.2", ra + "*0.09"]], "Lente cristal", na, 24),
G("dobradica", "Dobradiça da tampa", "x", "Xc - Largura*0.14", "Y_eixo + " + ra + "*0.83", "Z_eixo - Largura*0.42", "0.0035", "Largura*0.28", "Preto"),
G("lacre_fio", "Fio do lacre", "y", "X_tub2 + Porca_comprimento*0.3", "Y_eixo - Porca_chave/2 - 0.008", "Z_eixo + Porca_chave*0.35", "0.0008", "0.012", "Metal cromado", ja),
J("lacre", "Lacre da união", "X_tub2 + Porca_comprimento*0.3", "Y_eixo - Porca_chave/2 - 0.017", "Z_eixo + Porca_chave*0.35", "0.009", "0.01", "0.004", "Anilha verde", ja),
{ id: "seta", nome: "Seta do sentido do fluxo (na carcaça)", forma: "extrusao", plano: "frente", x: "Xc", y: "Y_eixo", z: "Z_eixo + Largura*" + sa + "*0.97", altura: "0.0015", material: "Preto",
contorno: [["-Largura*0.16", "-Largura*0.025"], ["Largura*0.04", "-Largura*0.025"], ["Largura*0.04", "-Largura*0.07"], ["Largura*0.17", "0"], ["Largura*0.04", "Largura*0.07"], ["Largura*0.04", "Largura*0.025"], ["-Largura*0.16", "Largura*0.025"]] },
G("flange_e", "Flange (entrada)", "x", "X_hid", "Y_eixo", "Z_eixo", "max(Flange_diametro; 0.01)/2", "Flange_espessura", "Material", ma), G("flange_s", "Flange (saída)", "x", "X_tub2 - Flange_espessura", "Y_eixo", "Z_eixo", "max(Flange_diametro; 0.01)/2", "Flange_espessura", "Material", ma),
G("tubete_e", "Tubete (entrada)", "x", "X_hid - A_tub", "Y_eixo", "Z_eixo", "Tubete_diametro_ext/2", "A_tub", "Latão", "se(Com_tubete; 1; 0)"), G("tubete_s", "Tubete (saída)", "x", "X_tub2", "Y_eixo", "Z_eixo", "Tubete_diametro_ext/2", "A_tub", "Latão", "se(Com_tubete; 1; 0)"),
K("porca_e", "Porca sextavada (entrada)", pa, 6, ja), K("porca_s", "Porca sextavada (saída)", qa, 6, ja), K("porca8_e", "Porca oitavada (entrada)", pa, 8, ka), K("porca8_s", "Porca oitavada (saída)", qa, 8, ka)
].concat(I("e", "entrada", "X0 + A_joe", "A_reg_e", "se(Com_registro_entrada; 1; 0)"), [
H("retencao", "Válvula de retenção", "x", "X_ret", "Y_eixo", "Z_eixo", [["R_tubo*1.4", "0"], ["R_tubo*1.4", "A_ret*0.22"], ["R_tubo*1.7", "A_ret*0.35"], ["R_tubo*1.7", "A_ret*0.65"], ["R_tubo*1.4", "A_ret*0.78"], ["R_tubo*1.4", "A_ret"]], "Latão", "se(Com_retencao; 1; 0)", 24)
], I("s", "saída", "X_reg_s", "A_reg_s", "se(Com_registro_saida; 1; 0)"), [
G("joelho_e", "Joelho 90° (entrada)", "x", "X0", "Y_eixo", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", la), va("joelhoc_e", "Joelho 90° (entrada, curva)", "X0"), wa(G("joelhov_e", "Joelho 90° (entrada, bolsa de baixo)", "y", "X0", "Y_eixo - Comprimento_joelho", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", la)),
G("joelho_s", "Joelho 90° (saída)", "x", "-X0 - Comprimento_joelho", "Y_eixo", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", la), va("joelhoc_s", "Joelho 90° (saída, curva)", "-X0"), wa(G("joelhov_s", "Joelho 90° (saída, bolsa de baixo)", "y", "-X0", "Y_eixo - Comprimento_joelho", "Z_eixo", "R_tubo*1.3", "Comprimento_joelho", "PVC", la)),
wa(G("prumada_e", "Prumada do cavalete (entrada, sobe do piso)", "y", "X0", "0", "Z_eixo", "R_tubo", "Y_eixo", "PVC", la)), wa(G("prumada_s", "Prumada do cavalete (saída, desce ao piso)", "y", "-X0", "0", "Z_eixo", "R_tubo", "Y_eixo", "PVC", la)),
{ id: "soleira", nome: "Soleira do abrigo", forma: "caixa", x: "0", y: "Peitoril", z: "Z_eixo", dx: "Nicho_largura", dy: "0.02", dz: "Profundidade_nicho", material: "Concreto" },
{ id: "tampa", nome: "Tampa do abrigo", forma: "caixa", x: "0", y: "Peitoril", z: "Espessura_parede/2 - 0.01", dx: "Nicho_largura", dy: "Nicho_altura", dz: "0.004", material: "Inox", visivel: "se(Com_tampa; 1; 0)" }
]);
}
function M() {
return [
{ id: "entrada", nome: "Entrada (alimentação)", sistema: "agua_fria", dn: "DN_agua", x: "X0", y: "se(Com_cavalete; 0; Y_eixo)", z: "Z_eixo", papel: "entrada", dir: { x: -1, y: 0, z: 0 }, solda: "pvc_soldavel", dirf: { x: "se(Com_cavalete; 0; -1)", y: "se(Com_cavalete; -1; 0)", z: "0" }, origemPos: "desenho", aConferir: "boca na ponta do kit; a posição vem do desenho, não de cota de ficha" },
{ id: "saida", nome: "Saída (distribuição)", sistema: "agua_fria", dn: "DN_agua", x: "-X0", y: "se(Com_cavalete; 0; Y_eixo)", z: "Z_eixo", papel: "saida", dir: { x: 1, y: 0, z: 0 }, solda: "pvc_soldavel", dirf: { x: "se(Com_cavalete; 0; 1)", y: "se(Com_cavalete; -1; 0)", z: "0" }, origemPos: "desenho", aConferir: "boca na ponta do kit; a posição vem do desenho, não de cota de ficha" }
];
}
function N() {
return z.map(function (ia) {
var ja = ia.conferir.slice(), ka = {
Fabricante: ia.fab, Linha: ia.principio, Codigo: ia.codigo, Descricao_ficha: ia.nome, Link_ficha: ia.link, Edicao_ficha: ia.edicao, Pagina_ficha: ia.pag, Pagina_cotas: ia.pag,
Cotas_ficha: "L=" + Math.round(ia.L * 1000) + "; G=" + Math.round(ia.G * 1000) + "; I=" + Math.round(ia.acima * 1000) + (ia.tampa ? "; H=" + Math.round(ia.tampa * 1000) : "") + (ia.C ? "; C=" + Math.round(ia.C * 1000) : "") + " mm",
Principio: ia.principio, DN_nominal: ia.dn, DN_agua: ia.dnAgua, Vazao_nominal_m3h: ia.qn, Vazao_maxima_m3h: ia.qmax, Comprimento: ia.L, Largura: ia.G, Altura_acima_eixo: ia.acima,
Altura_tampa_aberta: ia.tampa, Comprimento_com_conexoes: ia.C, Diametro_tubete: ia.dTubete, Sistemas_RA: "agua_fria", A_conferir: ja.length > 0, Conferir: ja.join("; ")
};
var la = m[String(ia.dn)];
ka.Rosca_diametro = la.rosca; ka.Rosca_comprimento = la.roscaC; ka.Porca_chave = la.chave; ka.Porca_comprimento = la.porca; ka.Tubete_diametro_ext = la.tubeteD; ka.Flange_diametro = la.flange || 0; if (la.flangeE) ka.Flange_espessura = la.flangeE;
ka.Desenho = ia.principio === "unijato" ? 2 : ia.principio === "volumetrico" ? 4 : /^lao-/.test(ia.id) ? 3 : 1;
if (ia.corpo) ka.Material = ia.corpo;
ja.push(ka.Desenho === 1 ? "Forma do corpo representativa (não foi localizada foto do fabricante); mostrador, lacre, dobradiça e base não são cotados na ficha" : "Mostrador, lacre, dobradiça e parafusos são representação: a ficha não os cota");
ka.A_conferir = true; ka.Conferir = ja.join("; ");
ka.Altura_abaixo_eixo = ia.abaixo || 0; ka.Tubete_ficha = ia.tubeteFicha || 0; ka.Com_cavalete = !!ia.cavalete;
return { id: "t-" + ia.id, nome: ia.nome, valores: ka, fonte: ia.fonte, avisos: [], conferir: ja };
});
}
var O = null;
function P() {
if (O) return f(O);
var ia = function (ja, ka, la, ma) { return { id: ja, descricao: ka, unidade: la, quantidade: ma, codigo: "" }; };
O = {
id: g, nome: "Hidrômetro com abrigo (cavalete)", categoria: "equipamento", hospedagem: "parede", pset: h, origem: "HidHidrometro", aparelhoPrograma: null,
descricao: "Hidrômetro residencial/predial (unijato, multijato ou volumétrico) com o kit do cavalete (registro antes, tubete e porca, retenção e registro depois, ligáveis e desligáveis) e o abrigo. " +
"HOSPEDADO NA PAREDE: ao colocar, o vão do abrigo é aberto e descontado da parede (NICHO PARCIAL: o motor de paredes mantém o fundo atrás do vão e desconta só a profundidade do nicho). Origem = meio do vão, no eixo da parede, no piso; X ao longo da parede (entrada em −X, saída em +X). " +
"Instalação: hidrômetro na horizontal, seta no sentido do fluxo, visor virado para o passeio, até 1,50 m do alinhamento (Carvalho Júnior, 14ª ed., p. 33). A altura do topo do abrigo (Altura_topo_abrigo) tem padrão de concessionária. [Gerada por HidHidrometro — não editar à mão.]",
avisos: ["Dimensão sem ficha de fabricante lida está no Conferir de cada tipo: " + C().slice(0, 1)[0], j.fonte],
sistemas: ["agua_fria"], parametros: F(), tipos: N(), solidos: L(), conectores: M(),
abertura: { largura: "Nicho_largura", altura: "Nicho_altura", peitoril: "Peitoril", profundidade: "Profundidade_nicho" },
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: "Hidrômetro" },
servicos: [
ia("registro_entrada", "Registro do cavalete (antes do hidrômetro)", "un", "se(Com_registro_entrada; 1; 0)"), ia("tubete_porca", "Conjunto tubete + porca (união do hidrômetro)", "un", "se(Com_tubete; 2; 0)"),
ia("retencao", "Válvula de retenção (depois do hidrômetro)", "un", "se(Com_retencao; 1; 0)"), ia("registro_saida", "Registro de uso (depois do hidrômetro)", "un", "se(Com_registro_saida; 1; 0)"),
ia("abrigo", "Abrigo/caixa do hidrômetro (nicho na parede)", "un", "1"),
ia("joelho_cavalete", "Joelho 90° do cavalete", "un", "se(Com_cavalete; 2; 0)"), ia("tubo_cavalete", "Tubo do cavalete (prumadas de entrada e saída, do piso ao joelho)", "m", "se(Com_cavalete; 2*(Y_eixo - Comprimento_joelho); 0)")
]
};
return f(O);
}
function Q(ia, ja) {
var ka = Number(ia); if (!isFinite(ka) || ka <= 0) return "Altura do topo do abrigo inválida.";
var la = ja && ja.valores || {}, ma = c(la.Nicho_altura, 0);
if (ma > 0 && ka < ma - 1e-9) return "O abrigo (" + ma.toFixed(2).replace(".", ",") + " m de altura) não cabe com o topo a " + ka.toFixed(2).replace(".", ",") + " m do piso: suba o topo ou reduza a folga.";
var na = l(Math.round(c(la.Concessionaria, j.concessionariaPadrao)));
var oa = na ? (na.topo != null ? na.topo : (na.base != null ? na.base + ma : null)) : null;
if (na && oa != null && !k(na, la) && Math.abs(ka - oa) < 1e-9) return na.nome + " — " + (na.oficial ? "fora do escopo documentado (" + na.escopoTxt + "), pendente de confirmação: " : "pendente de confirmação: ") + na.fonte;
if (ka < j.min - 1e-9 || ka > j.max + 1e-9) return "Topo do abrigo a " + ka.toFixed(2).replace(".", ",") + " m: fora do que o padrão de concessionária prevê; confirme na sua concessionária.";
return null;
}
function R(ia) {
var ja = ia && ia.valores || {}, ka = c(ja.Espessura_parede, 0), la = c(ja.Nicho_min_profundidade, 0);
if (la > 0 && ka > 0 && ka < la - 1e-9) return "Parede de " + Y(ka) + " m não comporta o nicho mínimo de " + Y(la) + " m da concessionária (" + S(ja) + "): o abrigo atravessa a parede.";
if (ja.Parede_curva) return "Parede curva: o motor de paredes não faz nicho em curva — o abrigo atravessa a parede, sem fundo.";
if (ka > 0 && c(ja.Fundo, 0) <= 0) {
var ma = c(ja.Largura, 0), na = c(ja.Folga_profundidade, 0), oa = ma + 2 * na, pa = c(ja.Fundo_min, 0);
if (ma > ka + 1e-9) return "O corpo do hidrômetro (" + Y(ma) + " m) é maior que a parede (" + Y(ka) + " m): o abrigo atravessa e o corpo sai pelas faces — use parede mais grossa ou um abrigo saliente.";
if (oa > ka + 1e-9) return "Corpo + folgas de " + Y(na) + " m dos dois lados pedem " + Y(oa) + " m de profundidade e a parede tem " + Y(ka) + " m: o abrigo atravessa a parede.";
var qa = ja.Prof_calc != null ? c(ja.Prof_calc, 0) : Math.max(oa, la);
return "A sobra de fundo (" + X(ka - qa) + " m: parede " + X(ka) + " − profundidade pedida " + X(qa) + ") é menor que o fundo mínimo (" + X(pa) + " m): o abrigo atravessa a parede, sem fundo.";
}
return null;
}
function S(ia) {
var ja = l(Math.round(c(ia && ia.Concessionaria, j.concessionariaPadrao)));
if (!ja) return "";
if (ja.id === 4) return ja.nome + " — Carvalho Júnior, 14ª ed., p. 33; altura da base a confirmar na concessionária";
return k(ja, ia) ? ja.nome : ja.nome + (ja.oficial ? " — fora do escopo documentado (" + ja.escopoTxt + "): pendente de confirmação" : (ja.base != null && ja.topo == null ? " — pendente de confirmação (fontes secundárias: apostila DMAE-MG OP-091JL-26 e Scribd Cavalete Padrão DMAE Classe II e III; " + Y(ja.base) + " m do piso até a BASE do abrigo)" : " — pendente de confirmação"));
}
function T(ia, ja, ka) {
var la = ka === "tubo_hid" || /^(porca|registro|retencao)/.test(ka), ma = ja === "xy" || (ja === "xz" && la) || (ja === "zy" && !la);
if (!ma) return U(ia);
var na = la ? 0 : 1, oa = 1 - na, pa = {}, qa = [];
ia.forEach(function (sa) { var ta = String(e(sa[na])); if (!pa[ta]) { pa[ta] = { e: sa[na], a: Infinity, b: -Infinity }; qa.push(pa[ta]); } pa[ta].a = Math.min(pa[ta].a, sa[oa]); pa[ta].b = Math.max(pa[ta].b, sa[oa]); });
qa.sort(function (sa, ta) { return sa.e - ta.e; });
function ra(sa, ta) { return na === 0 ? [sa, ta] : [ta, sa]; }
return qa.map(function (sa) { return ra(sa.e, sa.b); }).concat(qa.slice().reverse().map(function (sa) { return ra(sa.e, sa.a); }));
}
function U(ia) {
var ja = ia.slice().sort(function (ma, na) { return ma[0] - na[0] || ma[1] - na[1]; });
function ka(ma, na, oa) { return (na[0] - ma[0]) * (oa[1] - ma[1]) - (na[1] - ma[1]) * (oa[0] - ma[0]); }
function la(ma) { var na = []; ma.forEach(function (oa) { while (na.length > 1 && ka(na[na.length - 2], na[na.length - 1], oa) <= 1e-12) na.pop(); na.push(oa); }); na.pop(); return na; }
return la(ja).concat(la(ja.slice().reverse()));
}
function V(ia, ja) {
var ka = [];
b(ia && ia.solidos).forEach(function (la) {
var ma = d(la.id || la.nome), na = /relojoaria/.test(ma), oa = /volante/.test(ma) ? "volante" : /soleira|fundo/.test(ma) ? "concreto" : /anel|tampa_rel/.test(ma) ? "preto" : /tampa/.test(ma) ? "tampa" : na ? "relojoaria" : /corpo|tubo_hid/.test(ma) ? "corpo" : /joelho|prumada/.test(ma) ? "tubo" : "metal";
var pa, qa, ra, sa, ta, ua;
if (la.forma === "cilindro") {
var va = c(la.raio, 0), wa = c(la.altura, 0);
if (la.eixo === "x") { pa = la.x; qa = la.x + wa; ra = la.y - va; sa = la.y + va; ta = la.z - va; ua = la.z + va; }
else if (la.eixo === "z") { pa = la.x - va; qa = la.x + va; ra = la.y - va; sa = la.y + va; ta = la.z; ua = la.z + wa; }
else { pa = la.x - va; qa = la.x + va; ra = la.y; sa = la.y + wa; ta = la.z - va; ua = la.z + va; }
if (ja === "xz" && la.eixo === "y") { ka.push({ k: "circ", x: la.x, y: la.z, r: va, cor: oa, id: ma }); return; }
if (ja === "zy" && la.eixo === "x") { ka.push({ k: "circ", x: la.z, y: la.y, r: va, cor: oa, id: ma, x0: pa, x1: qa }); return; }
} else if (la.forma === "malha") {
var xa = [], ya = Infinity, za = -Infinity, Aa;
for (Aa = 0; Aa + 2 < la.v.length; Aa += 3) { var Ba = la.x + la.v[Aa], Ca = la.y + la.v[Aa + 1], Da = la.z + la.v[Aa + 2]; ya = Math.min(ya, Ba); za = Math.max(za, Ba); xa.push(ja === "xy" ? [Ba, Ca] : ja === "xz" ? [Ba, Da] : [Da, Ca]); }
ka.push({ k: "poli", pts: T(xa, ja, ma), x0: ya, x1: za, cor: oa, id: ma }); return;
} else if (la.forma === "caixa") {
pa = la.x - la.dx / 2; qa = la.x + la.dx / 2; ra = la.y; sa = la.y + la.dy; ta = la.z - la.dz / 2; ua = la.z + la.dz / 2;
} else return;
var Ea = ja === "xy" ? [pa, ra, qa, sa] : ja === "xz" ? [pa, ta, qa, ua] : [ta, ra, ua, sa];
ka.push({ k: "ret", x0: Ea[0], y0: Ea[1], x1: Ea[2], y1: Ea[3], cor: oa, id: ma });
});
return ka;
}
function W(ia) {
var ja = ia && ia.valores || {}, ka = c(ja.Espessura_parede, j.espessuraParedePadrao), la = c(ja.Nicho_largura, 0), ma = c(ja.Nicho_altura, 0), na = c(ja.Peitoril, 0), oa = c(ja.Y_eixo, 0), pa = c(ja.Fundo, 0), qa = c(ja.Z_eixo, 0);
var ra = c(ja.Kit_comprimento, 0), sa = c(ja.Altura_topo_abrigo, 0), ta = 0.15, ua = na + ma + ta, va = la / 2 + ta, wa = c(ja.Largura, 0), xa = c(ja.Comprimento, 0), ya = c(ja.X_hid, 0);
var za = [], Aa = [], Ba = [];
za.push({ k: "ret", x0: -va, y0: 0, x1: va, y1: na, cor: "parede", hach: true }, { k: "ret", x0: -va, y0: na, x1: -la / 2, y1: na + ma, cor: "parede", hach: true },
{ k: "ret", x0: la / 2, y0: na, x1: va, y1: na + ma, cor: "parede", hach: true }, { k: "ret", x0: -va, y0: na + ma, x1: va, y1: ua, cor: "parede", hach: true });
if (pa > 0) za.push({ k: "ret", x0: -la / 2, y0: na, x1: la / 2, y1: na + ma, cor: "fundo" });
V(ia, "xy").forEach(function (Ea) { za.push(Ea); });
Aa.push({ k: "ret", x0: -va, y0: -ka / 2, x1: -la / 2, y1: ka / 2, cor: "parede", hach: true }, { k: "ret", x0: la / 2, y0: -ka / 2, x1: va, y1: ka / 2, cor: "parede", hach: true });
if (pa > 0) Aa.push({ k: "ret", x0: -la / 2, y0: -ka / 2, x1: la / 2, y1: -ka / 2 + pa, cor: "parede", hach: true });
V(ia, "xz").forEach(function (Ea) { Aa.push(Ea); });
Aa.push({ k: "simbolo", x: ya + xa / 2, y: qa, r: wa / 2, dir: 1 });
Ba.push({ k: "ret", x0: -ka / 2, y0: 0, x1: ka / 2, y1: na, cor: "parede", hach: true }, { k: "ret", x0: -ka / 2, y0: na + ma, x1: ka / 2, y1: ua, cor: "parede", hach: true });
if (pa > 0) Ba.push({ k: "ret", x0: -ka / 2, y0: na, x1: -ka / 2 + pa, y1: na + ma, cor: "parede", hach: true });
V(ia, "zy").forEach(function (Ea) { if ((Ea.k === "circ" || Ea.k === "poli") && Ea.x0 != null && !(Ea.x0 <= ya + xa / 2 && Ea.x1 >= ya + xa / 2)) return; Ba.push(Ea); });
var Ca = [
{ vista: "elevacao", t: "v", a: 0, b: sa, pos: -va - 0.05, txt: "TOPO DO ABRIGO " + Y(sa) + " m" }, { vista: "elevacao", t: "v", a: 0, b: oa, pos: va + 0.05, txt: "EIXO " + Y(oa) + " m" },
{ vista: "elevacao", t: "h", a: -la / 2, b: la / 2, pos: ua + 0.05, txt: "VÃO " + Y(la) + " m" }, { vista: "elevacao", t: "v", a: na, b: na + ma, pos: la / 2 + 0.04, txt: "ALT. VÃO " + Y(ma) + " m" },
{ vista: "planta", t: "h", a: -ra / 2, b: ra / 2, pos: -ka / 2 - 0.05, txt: "KIT " + Y(ra) + " m" }, { vista: "corte", t: "v", a: 0, b: na, pos: -ka / 2 - 0.05, txt: "PEITORIL " + Y(na) + " m" },
{ vista: "corte", t: "h", a: -ka / 2, b: ka / 2, pos: ua + 0.05, txt: "PAREDE " + Y(ka) + " m" }
];
function Da(Ea) { var Fa = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity }; Ea.forEach(function (Ga) { if (Ga.k === "poli") { Ga.pts.forEach(function (Ia) { Fa.x0 = Math.min(Fa.x0, Ia[0]); Fa.y0 = Math.min(Fa.y0, Ia[1]); Fa.x1 = Math.max(Fa.x1, Ia[0]); Fa.y1 = Math.max(Fa.y1, Ia[1]); }); return; } var Ha = Ga.k === "circ" || Ga.k === "simbolo" ? [Ga.x - Ga.r, Ga.y - Ga.r, Ga.x + Ga.r, Ga.y + Ga.r] : [Ga.x0, Ga.y0, Ga.x1, Ga.y1]; Fa.x0 = Math.min(Fa.x0, Ha[0]); Fa.y0 = Math.min(Fa.y0, Ha[1]); Fa.x1 = Math.max(Fa.x1, Ha[2]); Fa.y1 = Math.max(Fa.y1, Ha[3]); }); return Fa; }
return { elevacao: { prims: za, caixa: Da(za), sobe: true, titulo: "ELEVAÇÃO (abrigo na parede)" }, planta: { prims: Aa, caixa: Da(Aa), sobe: false, titulo: "PLANTA" }, corte: { prims: Ba, caixa: Da(Ba), sobe: true, titulo: "CORTE (pelo eixo)" },
cotas: Ca, resumo: { modelo: d(ja.Descricao_ficha), dn: ja.DN_nominal, qn: ja.Vazao_nominal_m3h, topo: sa, eixo: oa, vao: [la, ma], peitoril: na, kit: ra } };
}
function X(ia) { return (Math.round(c(ia, 0) * 1000) / 1000).toFixed(3).replace(".", ","); }
function Y(ia) { return (Math.round(c(ia, 0) * 100) / 100).toFixed(2).replace(".", ","); }
var Z = { letra: "H", seta: false };
function _(ia, ja, ka) {
var la = ka * 0.32, ma = ka * 0.5;
return [[ia - la, ja - ma, ia - la, ja + ma], [ia + la, ja - ma, ia + la, ja + ma], [ia - la, ja, ia + la, ja]];
}
function $(ia) {
var ja = ia && ia.valores || {}, ka = c(ja.Largura, 0), la = c(ja.Comprimento, 0), ma = c(ja.X_hid, 0), na = 24, oa = [];
if (!(ka > 0)) return null;
var pa = ka * 0.5, qa = ma + la * 0.5, ra = c(ja.Kit_comprimento, la), sa = c(ja.Z_eixo, 0), ta;
var ua = []; for (ta = 0; ta <= na; ta++) { var va = Math.PI * 2 * ta / na; ua.push([qa + pa * Math.cos(va), sa + pa * Math.sin(va)]); }
for (ta = 0; ta + 1 < ua.length; ta++) oa.push([ua[ta], ua[ta + 1]]);
_(qa, sa, pa).forEach(function (ya) { oa.push([[ya[0], ya[1]], [ya[2], ya[3]]]); });
if (Z.seta) { var wa = pa * 0.62, xa = [[qa - wa * 0.7, sa - wa * 0.8], [qa - wa * 0.7, sa + wa * 0.8], [qa + wa * 0.9, sa]]; for (ta = 0; ta < 3; ta++) oa.push([xa[ta], xa[(ta + 1) % 3]]); }
oa.push([[-ra / 2, sa], [qa - pa, sa]], [[qa + pa, sa], [ra / 2, sa]]);
return oa;
}
function aa(ia, ja) {
var ka = $(ja); if (!ka) return null;
var la = c(ja && ja.caixa && ja.caixa.y1, c(ja && ja.valores && ja.valores.Largura, 0) + 0.1), ma = Math.cos(c(ia.rotY, 0)), na = Math.sin(c(ia.rotY, 0));
function oa(pa) { return [ia.x + pa[0] * ma + pa[1] * na, ia.y + la, ia.z - pa[0] * na + pa[1] * ma]; }
return ka.map(function (pa) { return [oa(pa[0]), oa(pa[1])]; });
}
function ba(ia) {
var ja = $(ia); if (!ja) return null;
var ka = []; ja.forEach(function (ra) { ka.push(ra[0][0], ra[0][1], ra[1][0], ra[1][1]); });
var la = ia.valores, ma = c(la.Fundo, 0), na = c(la.Espessura_parede, 0), oa = c(la.Nicho_largura, 0);
if (ma > 0 && oa > 0) { var pa = -na / 2, qa = -na / 2 + ma; ka.push(-oa / 2, pa, oa / 2, pa, oa / 2, pa, oa / 2, qa, oa / 2, qa, -oa / 2, qa, -oa / 2, qa, -oa / 2, pa); }
return ka;
}
function ca(ia) { return b(ia && ia.familias).some(function (ja) { return d(ja.famId) === g; }); }
var da = { "latão": "#c9a24a", "preto": "#2e3035", "branco": "#f6f5f0", "vermelho": "#c22b24", "pvc": "#dcd6c4", "concreto": "#bdbbb5", "inox": "#c6cacf", "metal cromado": "#d8dbdf", "anilha verde": "#2e8b3a", "lente cristal": "#cfe6f5", "azul": "#2c6fbf" };
var ea = 20;
function fa(ia) {
var ja = [], ka = [];
function la(Ca, Da, Ea) { ja.push(Ca, Da, Ea); return ja.length / 3 - 1; }
function ma(Ca, Da) {
var Ea = Ca.length, Fa, Ga, Ha = Ca.map(function (Ja) { return la(Ja[0], Ja[1], Ja[2]); }), Ia = Da.map(function (Ja) { return la(Ja[0], Ja[1], Ja[2]); });
for (Fa = 1; Fa + 1 < Ea; Fa++) ka.push(Ha[0], Ha[Fa], Ha[Fa + 1], Ia[0], Ia[Fa + 1], Ia[Fa]);
for (Fa = 0; Fa < Ea; Fa++) { Ga = (Fa + 1) % Ea; ka.push(Ha[Fa], Ha[Ga], Ia[Ga], Ha[Fa], Ia[Ga], Ia[Fa]); }
}
var na = c(ia.x, 0), oa = c(ia.y, 0), pa = c(ia.z, 0), qa;
if (ia.v && ia.f) { for (qa = 0; qa + 2 < ia.v.length; qa += 3) la(na + ia.v[qa], oa + ia.v[qa + 1], pa + ia.v[qa + 2]); ka = ia.f.slice(); }
else if (ia.forma === "caixa") { var ra = ia.dx / 2, sa = ia.dz / 2, ta = [[-ra, -sa], [ra, -sa], [ra, sa], [-ra, sa]]; ma(ta.map(function (Ca) { return [na + Ca[0], oa, pa + Ca[1]]; }), ta.map(function (Ca) { return [na + Ca[0], oa + ia.dy, pa + Ca[1]]; })); }
else if (ia.forma === "cilindro") {
var ua = [], va = [], wa = c(ia.altura, 0);
for (qa = 0; qa < ea; qa++) {
var xa = qa / ea * Math.PI * 2, ya = Math.cos(xa) * ia.raio, za = Math.sin(xa) * ia.raio;
if (ia.eixo === "x") { ua.push([na, oa + ya, pa + za]); va.push([na + wa, oa + ya, pa + za]); }
else if (ia.eixo === "z") { ua.push([na + ya, oa + za, pa]); va.push([na + ya, oa + za, pa + wa]); }
else { ua.push([na + ya, oa, pa + za]); va.push([na + ya, oa + wa, pa + za]); }
}
ma(ua, va);
} else if (ia.forma === "extrusao") {
var Aa = ia.plano === "frente", Ba = ia.contorno.map(function (Ca) { return Aa ? [na + Ca[0], oa + Ca[1], pa] : [na + Ca[0], oa, pa + Ca[1]]; });
ma(Ba, Ba.map(function (Ca) { return Aa ? [Ca[0], Ca[1], Ca[2] + ia.altura] : [Ca[0], Ca[1] + ia.altura, Ca[2]]; }));
}
return { pos: ja, idx: ka };
}
function ga(ia, ja) {
var ka = [];
b(ia && ia.solidos).forEach(function (la) {
if (ja && !ja(d(la.id))) return;
var ma = fa(la); if (!ma.idx.length) return;
ma.id = d(la.id); ma.material = d(la.material); ma.cor = da[ma.material.toLowerCase()] || "#d9d9d9"; ka.push(ma);
});
return ka;
}
var ha = { malhas: ga, FAM_ID: g, ALTURA: j, CONCESSIONARIAS: i, concessionaria: l, rotuloConcessionaria: S, KIT: n, modelos: A, porId: B, pendencias: C, familia: P, validarAltura: Q, validarNicho: R, vistas: W, simboloPlanta: aa, linhasPlanta: ba, simboloLocal: $, glifoH: _, SIMBOLO: Z, temNoModelo: ca };
a.HidHidrometro = ha;
if (typeof module !== "undefined" && module.exports) module.exports = ha;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
