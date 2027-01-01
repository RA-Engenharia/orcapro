/*RA:5c812e105358b9f72e11481ced2dbfbe:cc2954cd9ef59ecb99895238a61bb9e0*/
(function (a) {
"use strict";
function b(f) {
if (typeof f === "number") return isFinite(f) ? f : 0;
if (f == null) return 0;
var g = String(f).trim();
if (!g) return 0;
g = g.replace(/[^0-9.,\-]/g, "");
if (!g) return 0;
var h = g.indexOf(",") > -1, i = g.indexOf(".") > -1;
if (h && i) {
if (g.lastIndexOf(",") > g.lastIndexOf(".")) g = g.replace(/\./g, "").replace(",", ".");
else g = g.replace(/,/g, "");
} else if (h) {
g = (g.match(/,/g) || []).length > 1 ? g.replace(/,/g, "") : g.replace(",", ".");
} else if (i && (g.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(g)) g = g.replace(/\./g, "");
else { var j = g.lastIndexOf("."); g = g.slice(0, j).replace(/\./g, "") + "." + g.slice(j + 1); }
} else if (i && /^-?\d{1,3}(\.\d{3})+$/.test(g) && !/^-?0\./.test(g)) {
g = g.replace(/\./g, "");
}
var k = parseFloat(g);
return isFinite(k) ? k : 0;
}
function c(f) { return Math.round(b(f) * 100) / 100; }
function d(f) { return Math.round(b(f) * 1000) / 1000; }
var e = {
PESO: {
argamassa_cimento_areia: 2100,
argamassa_cal_cimento_areia: 1900,
argamassa_gesso: 1250,
gesso: 1250,
ceramica: 1800,
porcelanato: 2300,
concreto_simples: 2400,
concreto_armado: 2500,
graute: 2400,
tinta: 60
},
LIMITES: {
interna: { min: 5, max: 20, fonte: "NBR 13749:2013" },
externa: { min: 20, max: 30, fonte: "NBR 13749:2013" },
teto: { min: 5, max: 20, fonte: "NBR 13749:2013" }
},
CAMADAS: {
chapisco: { rotulo: "Chapisco", e: 5, material: "argamassa_cimento_areia", traco: "1:3 (cimento : areia)", servico: "Chapisco", fonte: "NBR 7200 — prática 3 a 5 mm" },
emboco: { rotulo: "Emboço", e: 20, material: "argamassa_cal_cimento_areia", traco: "1:2:8 (cimento : cal : areia)", servico: "Emboço", fonte: "NBR 13749" },
reboco: { rotulo: "Reboco", e: 5, material: "argamassa_cal_cimento_areia", traco: "1:2:9 (cimento : cal : areia)", servico: "Reboco", fonte: "NBR 13749" },
massa_unica: { rotulo: "Massa única", e: 20, material: "argamassa_cal_cimento_areia", traco: "1:2:8 (cimento : cal : areia)", servico: "Massa única (reboco)", fonte: "NBR 13749 — emboço e reboco numa camada só" },
gesso_liso: { rotulo: "Gesso liso", e: 5, material: "gesso", traco: "gesso em pó + água", servico: "Revestimento em gesso", fonte: "prática — só interno, não pega umidade" },
massa_corrida: { rotulo: "Massa corrida PVA", e: 1, material: "tinta", traco: "massa PVA pronta", servico: "Massa corrida PVA", fonte: "prática" },
massa_acrilica:{ rotulo: "Massa acrílica", e: 1, material: "tinta", traco: "massa acrílica pronta", servico: "Massa acrílica", fonte: "prática — resiste a intempérie" },
pintura_latex: { rotulo: "Pintura látex PVA", e: 0, material: "tinta", traco: "2 demãos", servico: "Pintura látex", fonte: "espessura desprezível" },
pintura_acril: { rotulo: "Pintura acrílica", e: 0, material: "tinta", traco: "2 demãos", servico: "Pintura acrílica", fonte: "espessura desprezível" },
textura: { rotulo: "Textura acrílica", e: 2, material: "tinta", traco: "textura pronta", servico: "Textura acrílica", fonte: "prática" },
ceramica: { rotulo: "Revestimento cerâmico", e: 15, material: "ceramica", traco: "placa 8 mm + argamassa colante AC-II", servico: "Revestimento cerâmico", fonte: "prática — placa + colante" },
porcelanato: { rotulo: "Porcelanato", e: 18, material: "porcelanato", traco: "placa 10 mm + argamassa colante AC-III", servico: "Porcelanato", fonte: "prática — placa + colante" },
cimenticia_10: { rotulo: "Placa cimentícia 10 mm", e: 10, material: "cimenticia", traco: "placa cimentícia 10 mm", servico: "Placa cimentícia 10 mm", fonte: "pedido RA (Wood Frame); espessura comercial usual — conferir o fabricante", hach: "cimenticia" },
siding: { rotulo: "Siding 10 mm", e: 10, material: "siding", traco: "réguas de siding", servico: "Siding (fachada Wood Frame)", fonte: "pedido RA (Wood Frame) — conferir o fabricante", hach: "cimenticia" },
camara_ripa_20:{ rotulo: "Câmara ventilada (ripa 20 mm)", e: 20, material: "madeira_ripa", traco: "ripa 20 mm", servico: "Ripa da câmara ventilada", fonte: "pedido RA (Wood Frame)", hach: "ripa" },
membrana_hidrofuga: { rotulo: "Membrana hidrófuga (água e vento)", e: 0.2, material: "membrana", traco: "membrana respirável", servico: "Membrana hidrófuga", fonte: "pedido RA (Wood Frame) — espessura de filme, só para a posição na planta", hach: "membrana" },
osb: { rotulo: "OSB 11,1 mm", e: 11.1, material: "osb", traco: "chapa OSB", servico: "Chapa de OSB (contraventamento)", fonte: "pedido RA (Wood Frame): 11,1 mm, ou 9,5 mm pelo parâmetro do tipo (wf.osbE)", hach: "osb" },
barreira_vapor:{ rotulo: "Barreira de vapor", e: 0.2, material: "membrana", traco: "filme de barreira de vapor", servico: "Barreira de vapor", fonte: "pedido RA (Wood Frame) — opcional; espessura de filme", hach: "vapor" },
gesso_acart: { rotulo: "Gesso acartonado 12,5 mm", e: 12.5, material: "gesso_acartonado", traco: "chapa ST 12,5 mm", servico: "Gesso acartonado 12,5 mm", fonte: "pedido RA (Wood Frame)", hach: "gesso" },
gesso_acart_ru:{ rotulo: "Gesso acartonado RU 12,5 mm", e: 12.5, material: "gesso_acartonado", traco: "chapa RU 12,5 mm (resistente à umidade)", servico: "Gesso acartonado RU 12,5 mm", fonte: "pedido RA (Wood Frame) — área molhada", hach: "gesso" },
impermeabilizacao_wf: { rotulo: "Impermeabilização (área molhada)", e: 2, material: "impermeabilizante", traco: "manta ou membrana líquida", servico: "Impermeabilização de parede de área molhada", fonte: "pedido RA (Wood Frame) — 2 mm é espessura nominal; conferir o sistema do fabricante", hach: "imper" }
},
NUCLEOS: {
bloco_concreto_14: { rotulo: "Bloco de concreto 14 cm", e: 140, familia: "39-14", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 40 (39), largura 140 mm", alvPorFuncao: { estrutural: "bc-M15-39", vedacao: "bc-M15-ved" } },
bloco_concreto_14_29: { rotulo: "Bloco de concreto 14 cm (família 29)", e: 140, familia: "29", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 30 (29), 140 × 190 × 290", alv: "bc-M15-29" },
bloco_concreto_19: { rotulo: "Bloco de concreto 19 cm", e: 190, familia: "39-19", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 20 × 40 (39), largura 190 mm", alvPorFuncao: { estrutural: "bc-M20-39", vedacao: "bc-M20-ved" } },
bloco_concreto_est_14: { rotulo: "Bloco de concreto estrutural 14 cm (família 39)", e: 140, familia: "39-14", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 15 × 40 (39), largura 140 mm", alv: "bc-M15-39" },
bloco_concreto_est_19: { rotulo: "Bloco de concreto estrutural 19 cm (família 39)", e: 190, familia: "39-19", peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabela 2 — família 20 × 40 (39), largura 190 mm", alv: "bc-M20-39" },
bloco_concreto_9: { rotulo: "Bloco de concreto 9 cm", e: 90, familia: null, peso: null, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6136-1:2026 Tabelas 2 e 4 — família 10 × 40, largura 90 mm, classe C", alv: "bc-M10-ved" },
bloco_ceramico_14: { rotulo: "Bloco cerâmico 14 cm", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³", alv: "cv-9f-14" },
bloco_ceramico_9: { rotulo: "Bloco cerâmico 9 cm", e: 90, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019", alv: "cv-8f-9" },
cer_8f_9: { rotulo: "Cerâmico 8 furos 9×19×19 (furos na horizontal)", e: 90, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 (bloco cerâmico vazado ≈ 13 kN/m³); peça: SINAPI 7271", alv: "cv-8f-9" },
cer_8f_9_29: { rotulo: "Cerâmico 8 furos 9×19×29", e: 90, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 7268", alv: "cv-8f-9-29" },
cer_6f_9: { rotulo: "Cerâmico 6 furos 9×14×19 em pé", e: 90, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 7267", alv: "cv-6f-9" },
cer_6f_deitado: { rotulo: "Cerâmico 6 furos 9×14×19 deitado (parede de 14)", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; SINAPI 103334 (bloco deitado)", alv: "cv-6f-9-deitado" },
cer_9f_11: { rotulo: "Cerâmico 9 furos 11,5×14×24", e: 115, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44459", alv: "cv-9f-11" },
cer_9f_14: { rotulo: "Cerâmico 9 furos 14×19×29", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44462", alv: "cv-9f-14" },
cer_9f_19: { rotulo: "Cerâmico 9 furos 19×19×29", e: 190, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 44464", alv: "cv-9f-19" },
cer_est_14: { rotulo: "Cerâmico estrutural 14×19×29", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 (≈ 13 kN/m³ — conferir o estrutural na ficha); peça: SINAPI 34586", alv: "ce-29" },
cer_est_14_39: { rotulo: "Cerâmico estrutural 14×19×39", e: 140, familia: null, peso: 1300, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019; peça: SINAPI 34588", alv: "ce-39" },
tijolo_macico_10: { rotulo: "Tijolo maciço 5×10×20 (deitado)", e: 100, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³ (o mesmo do PESO.ceramica); peça: SINAPI 7258", alv: "tm-10" },
tijolinho_11: { rotulo: "Tijolinho laminado aparente 5,5×11×23", e: 110, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³ (o laminado de 21 furos é mais leve — conferir ficha); peça: SINAPI 34401", alv: "tl-11" },
concreto_armado_15: { rotulo: "Parede de concreto 15 cm", e: 150, familia: null, peso: 2500, unidade: "kg/m3", tipo: "concreto", fonte: "NBR 6120:2019 — concreto armado 25 kN/m³" },
drywall_70: { rotulo: "Drywall montante 70 mm", e: 95, familia: null, peso: 280, unidade: "kg/m3", tipo: "seco", fonte: "prática — 70 mm + 2 chapas de 12,5 mm" },
wf_89: { rotulo: "Quadro de madeira 38×89 + lã", e: 89, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "pedido RA (Wood Frame): montante 38×89; a seção bruta do catálogo Nibra é 50×100 — confirmar o beneficiamento com o fornecedor" },
wf_140: { rotulo: "Quadro de madeira 38×140 + lã", e: 140, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "cálculo Wood Frame (fase 2B, NBR 7190-1:2022): montante 38×140 quando o 38×89 reprova; seção bruta do catálogo Nibra 50×150 — confirmar o beneficiamento com o fornecedor; lã de 140 mm" },
wf_64: { rotulo: "Quadro de madeira 38×64 + lã", e: 64, familia: null, peso: null, unidade: "kg/m3", tipo: "woodframe", fonte: "pedido RA (Wood Frame): montante 38×64 (divisória interna não portante)" },
blocok_10: { rotulo: "Blocok 10 cm (painel EPS)", e: 100, familia: null, peso: 469, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "38 kg ÷ (0,81 m² × 0,10 m) — franqueado Blocok" },
blocok_13: { rotulo: "Blocok 13 cm (painel EPS)", e: 130, familia: null, peso: 427, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "45 kg ÷ (0,81 m² × 0,13 m) — franqueado Blocok" },
blocok_15: { rotulo: "Blocok 15 cm (painel EPS)", e: 150, familia: null, peso: 412, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "50 kg ÷ (0,81 m² × 0,15 m) — franqueado Blocok (laudo UFMG: ~45 kg)" },
blocok_20: { rotulo: "Blocok 20 cm (painel EPS)", e: 200, familia: null, peso: 383, unidade: "kg/m3", tipo: "blocok", modulo: "blocok", fonte: "62 kg ÷ (0,81 m² × 0,20 m) — franqueado Blocok" }
},
TIPOS: {
"est-14-int": {
rotulo: "Estrutural · bloco 14 · duas faces internas",
funcao: "estrutural", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
nota: "Parede interna de alvenaria estrutural. Massa única (emboço e reboco numa camada só) é o mais usado em obra corrente."
},
"est-14-fachada": {
rotulo: "Estrutural · bloco 14 · fachada",
funcao: "estrutural", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
notaFora: "A face externa vai a 25 mm de emboço porque a NBR 13749 exige de 20 a 30 mm em parede externa.",
nota: "Face externa com massa e pintura acrílicas — resistem a chuva e sol."
},
"est-19-fachada": {
rotulo: "Estrutural · bloco 19 · fachada",
funcao: "estrutural", nucleo: "bloco_concreto_19",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
nota: "Bloco de 19 cm — usado quando a carga ou a altura pede mais espessura."
},
"ved-14-int": {
rotulo: "Vedação · bloco 14 · interna",
funcao: "vedacao", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
nota: "Vedação em bloco de concreto — não recebe carga da estrutura."
},
"ved-9-int": {
rotulo: "Vedação · bloco 9 · divisória interna",
funcao: "vedacao", nucleo: "bloco_concreto_9",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
nota: "Divisória leve. Não use em parede que recebe armário suspenso pesado sem reforço."
},
"ved-14-molhada": {
rotulo: "Vedação · bloco 14 · área molhada (banho/cozinha)",
funcao: "vedacao", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "emboco", "ceramica"],
fora: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
nota: "Face molhada com cerâmica sobre emboço. Sem massa corrida embaixo de cerâmica — a massa PVA não é base para colante."
},
"ved-14-fachada": {
rotulo: "Vedação · bloco 14 · fachada",
funcao: "vedacao", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "emboco", "massa_acrilica", "pintura_acril"],
nota: "Vedação de fachada."
},
"ved-14-fachada-ceramica": {
rotulo: "Vedação · bloco 14 · fachada com cerâmica",
funcao: "vedacao", nucleo: "bloco_concreto_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "emboco", "ceramica"],
nota: "Fachada revestida — pastilha ou cerâmica de fachada sobre emboço."
},
"cer-14-int": {
rotulo: "Vedação · bloco cerâmico 14 · interna",
funcao: "vedacao", nucleo: "bloco_ceramico_14",
dentro: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
fora: ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"],
nota: "O bloco cerâmico furado é o mais comum na vedação da obra corrente brasileira."
},
"blk-20-fachada": {
rotulo: "Blocok 20 · fachada (recebe laje)", funcao: "vedacao", nucleo: "blocok_20", modulo: "blocok",
dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_acrilica", "pintura_acril"],
nota: "Peça de 20 cm: o pilar embutido tem 15 cm — é a que pode receber laje (NBR 6118 13.2.3 com γn)."
},
"blk-15-fachada": {
rotulo: "Blocok 15 · fachada", funcao: "vedacao", nucleo: "blocok_15", modulo: "blocok",
dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_acrilica", "pintura_acril"],
nota: "Fechamento. O pilarete embutido (10 cm) só trava a parede ao vento — não recebe laje."
},
"blk-15-int": {
rotulo: "Blocok 15 · interna", funcao: "vedacao", nucleo: "blocok_15", modulo: "blocok",
dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
nota: "Parede interna sem acabamento de argamassa."
},
"blk-13-int": {
rotulo: "Blocok 13 · interna", funcao: "vedacao", nucleo: "blocok_13", modulo: "blocok",
dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
nota: "Divisória SEM porta/janela, entre paredes nas duas pontas, até 4,0 m, encunhada sob a laje: o concreto embutido de 8 cm não comporta verga, pilarete nem cinta (NBR 6118 13.2.2)."
},
"blk-13-molhada": {
rotulo: "Blocok 13 · área molhada", funcao: "vedacao", nucleo: "blocok_13", modulo: "blocok",
dentro: ["ceramica"], fora: ["massa_corrida", "pintura_latex"],
nota: "Cerâmica colada direto na peça. Mesmas limitações da 13 cm: sem vão, pontas travadas, até 4,0 m."
},
"blk-10-div": {
rotulo: "Blocok 10 · divisória leve", funcao: "vedacao", nucleo: "blocok_10", modulo: "blocok",
dentro: ["massa_corrida", "pintura_latex"], fora: ["massa_corrida", "pintura_latex"],
nota: "Não aceita concreto embutido: só divisória SEM vão, entre paredes travadas, até 4,0 m, encunhada sob a laje."
},
"wf-ext": {
rotulo: "Wood Frame · externa (cimentícia + OSB + gesso)",
funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Fachada: placa cimentícia 10 mm, câmara ventilada de 20 mm, membrana hidrófuga, OSB 11,1 mm, quadro 38×89 com lã e gesso acartonado 12,5 mm. Montantes a 400 mm (parâmetro do tipo)."
},
"wf-ext-vapor": {
rotulo: "Wood Frame · externa com barreira de vapor",
funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["barreira_vapor", "gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Igual à externa, com barreira de vapor entre a lã e o gesso (opcional — clima e projeto decidem)."
},
"wf-ext-siding": {
rotulo: "Wood Frame · externa com siding",
funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "siding"],
nota: "Fachada com siding de 10 mm no lugar da placa cimentícia."
},
"wf-ext-ru": {
rotulo: "Wood Frame · externa, gesso RU (área molhada por dentro)",
funcao: "estrutural", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart_ru"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Fachada cujo lado de dentro é banheiro/cozinha: gesso acartonado resistente à umidade (RU)."
},
"wf-ext-140": {
rotulo: "Wood Frame 38×140 · externa (cimentícia + OSB + gesso)",
funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Fachada: placa cimentícia 10 mm, câmara ventilada de 20 mm, membrana hidrófuga, OSB 11,1 mm, quadro 38×140 com lã de 140 mm e gesso acartonado 12,5 mm. Montantes a 400 mm (parâmetro do tipo)."
},
"wf-ext-vapor-140": {
rotulo: "Wood Frame 38×140 · externa com barreira de vapor",
funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
dentro: ["barreira_vapor", "gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Igual à externa, com barreira de vapor entre a lã e o gesso (opcional — clima e projeto decidem)."
},
"wf-ext-siding-140": {
rotulo: "Wood Frame 38×140 · externa com siding",
funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "siding"],
nota: "Fachada com siding de 10 mm no lugar da placa cimentícia."
},
"wf-ext-ru-140": {
rotulo: "Wood Frame 38×140 · externa, gesso RU (área molhada por dentro)",
funcao: "estrutural", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart_ru"],
fora: ["osb", "membrana_hidrofuga", "camara_ripa_20", "cimenticia_10"],
nota: "Fachada cujo lado de dentro é banheiro/cozinha: gesso acartonado resistente à umidade (RU)."
},
"wf-int-89": {
rotulo: "Wood Frame · interna 38×89 (gesso + lã + gesso)",
funcao: "vedacao", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"], fora: ["gesso_acart"],
nota: "Divisória interna em quadro 38×89 com lã e gesso 12,5 mm nas duas faces."
},
"wf-int-64": {
rotulo: "Wood Frame · interna 38×64 (gesso + lã + gesso)",
funcao: "vedacao", nucleo: "wf_64", wf: { espac: 400, montante: [38, 64], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"], fora: ["gesso_acart"],
nota: "Divisória interna leve em quadro 38×64: verga simples (parede não portante)."
},
"wf-int-140": {
rotulo: "Wood Frame · interna 38×140 (gesso + lã + gesso)",
funcao: "vedacao", nucleo: "wf_140", wf: { espac: 400, montante: [38, 140], osbE: 11.1, canto: "3montantes" },
dentro: ["gesso_acart"], fora: ["gesso_acart"],
nota: "Divisória interna em quadro 38×140 com lã de 140 mm e gesso 12,5 mm nas duas faces (shaft, parede de instalações ou vão que o 38×89 não vence). É o destino do 'Aplicar seção calculada' para a interna 38×89."
},
"wf-molhada": {
rotulo: "Wood Frame · área molhada (cimentícia + impermeabilização)",
funcao: "vedacao", nucleo: "wf_89", wf: { espac: 400, montante: [38, 89], osbE: 11.1, canto: "3montantes" },
dentro: ["cimenticia_10", "impermeabilizacao_wf"], fora: ["gesso_acart"],
nota: "Divisória do banheiro/cozinha: placa cimentícia 10 mm com impermeabilização no lado molhado (dentro) e gesso 12,5 mm do outro lado."
},
"crua-cer-8f-9": {
rotulo: "Crua · cerâmico 8 furos 9×19×19 (sem revestimento)", funcao: "vedacao", nucleo: "cer_8f_9", dentro: [], fora: [],
nota: "O tijolo baiano de 8 furos, furos na horizontal paralelos à parede. Ponto de partida da vedação corrente; o revestimento entra depois."
},
"crua-cer-9f-14": {
rotulo: "Crua · cerâmico 9 furos 14×19×29 (sem revestimento)", funcao: "vedacao", nucleo: "cer_9f_14", dentro: [], fora: [],
nota: "Vedação de 14 cm em bloco cerâmico de 9 furos."
},
"crua-cer-6f-deitado": {
rotulo: "Crua · cerâmico 6 furos deitado (parede de 14)", funcao: "vedacao", nucleo: "cer_6f_deitado", dentro: [], fora: [],
nota: "O 9×14×19 assentado deitado dá parede de 14 cm (SINAPI 103334) — os furos seguem paralelos à parede."
},
"crua-cer-est-14": {
rotulo: "Crua · cerâmico estrutural 14×19×29", funcao: "estrutural", nucleo: "cer_est_14", dentro: [], fora: [],
nota: "Alvenaria estrutural cerâmica: furos verticais, canaleta na última fiada e nas vergas."
},
"crua-bc-14-est": {
rotulo: "Crua · bloco de concreto estrutural 14 (M15, família 39)", funcao: "estrutural", nucleo: "bloco_concreto_14", dentro: [], fora: [],
nota: "Bloco aparente: alvéolos verticais, amarração L de 34 e T de 54, canaleta grauteada na verga, contraverga e respaldo."
},
"crua-bc-14-29": {
rotulo: "Crua · bloco de concreto estrutural 14 (M15, família 29)", funcao: "estrutural", nucleo: "bloco_concreto_14_29", dentro: [], fora: [],
nota: "Família 29: módulo de 15 cm, o canto fecha com o próprio inteiro; bloco e meio (44) no T."
},
"crua-tijolinho": {
rotulo: "Tijolinho aparente 5,5×11×23 (laminado)", funcao: "vedacao", nucleo: "tijolinho_11", dentro: [], fora: [],
nota: "Tijolinho laminado à vista, assentado deitado; os 21 furos ficam na junta."
},
"crua": {
rotulo: "Parede crua (só o núcleo)",
funcao: "vedacao", nucleo: "bloco_concreto_14",
dentro: [], fora: [],
nota: "Só o núcleo, sem revestimento. É o ponto de partida — o painel de camadas transforma numa parede executiva."
}
},
montar: function (f) {
f = f || {};
var g = f.base && this.TIPOS[f.base] ? this.TIPOS[f.base] : null;
var h = f.nucleo || (g && g.nucleo) || "bloco_concreto_14";
var i = this.NUCLEOS[h];
if (!i) return { ok: false, motivo: "Núcleo desconhecido: " + h + "." };
var j = {}, k, l = (typeof this.padroesObraFn === "function" ? this.padroesObraFn() : this.padroesObra) || {};
[g && g.espessuras, f.espessuras].forEach(function (x) { if (x) for (k in x) if (Object.prototype.hasOwnProperty.call(x, k)) j[k] = x[k]; });
var m = this;
var n = null;
if ((g && g.wf) || f.wf || i.tipo === "woodframe") {
n = { espac: 400, montante: [38, i.e], osbE: 11.1, canto: "3montantes" };
[g && g.wf, f.wf].forEach(function (x) { if (x) for (var y in x) if (Object.prototype.hasOwnProperty.call(x, y) && x[y] != null) n[y] = (y === "montante" && x[y] && x[y].slice) ? x[y].slice() : x[y]; });
}
var o = null;
if (i.seco || (g && g.seco) || f.seco) {
o = {};
[i.seco, g && g.seco, f.seco].forEach(function (x) { if (x) for (var y in x) if (Object.prototype.hasOwnProperty.call(x, y) && x[y] !== undefined) o[y] = x[y]; });
}
var p = null;
if (l.junta != null && i.tipo === "bloco" && !f.alv && !(g && g.alv)) p = { junta: b(l.junta) };
if (f.alv || (g && g.alv)) { p = {}; [g && g.alv, f.alv].forEach(function (x) { if (x) for (var y in x) if (Object.prototype.hasOwnProperty.call(x, y) && x[y] != null) p[y] = x[y]; }); }
function q(x, y) {
return (x || []).map(function (z, A) {
var B = m.CAMADAS[z];
if (!B) return { id: z, erro: "Camada desconhecida: " + z + "." };
var C = j[z] != null ? b(j[z]) : (j[y + ":" + z] != null ? b(j[y + ":" + z]) : (l[z] != null ? b(l[z]) : B.e));
if (y === "fora" && z === "emboco" && j[z] == null && j["fora:" + z] == null && l.emboco == null) C = 25;
if (z === "osb" && n && j[z] == null && j[y + ":" + z] == null) C = b(n.osbE) || B.e;
var D = (z === "osb" && n) ? "OSB " + String(c(C)).replace(".", ",") + " mm" : B.rotulo;
return {
id: z, ordem: A + 1, face: y, rotulo: D,
espessura: c(C), material: B.material, traco: B.traco,
servico: B.servico, fonte: B.fonte,
pesoM2: B.pesoM2 != null ? c(b(B.pesoM2) * (b(B.e) > 0 ? C / b(B.e) : 1)) : c(C / 1000 * (m.PESO[B.material] || 0)),
hach: B.hach || null, mat3d: B.mat3d || null, pag: B.pag || null
};
});
}
var r = q(f.dentro || (g && g.dentro) || [], "dentro");
var s = q(f.fora || (g && g.fora) || [], "fora");
var t = r.concat(s).filter(function (x) { return x.erro; }).map(function (x) { return x.erro; });
if (t.length) return { ok: false, motivo: t[0], erros: t };
var u = f.espessuraNucleo != null ? b(f.espessuraNucleo) : (g && g.espessuraNucleo != null) ? b(g.espessuraNucleo) : (n && n.montante && b(n.montante[1]) > 0 && i.tipo === "woodframe" ? b(n.montante[1]) : i.e);
var v = r.reduce(function (x, y) { return x + y.espessura; }, 0);
var w = s.reduce(function (x, y) { return x + y.espessura; }, 0);
return {
ok: true,
id: f.id || (f.base || "custom"),
rotulo: f.rotulo || (g && g.rotulo) || ("Parede " + i.rotulo),
funcao: f.funcao || (g && g.funcao) || "vedacao",
nucleo: { id: h, rotulo: i.rotulo, espessura: c(u), familia: i.familia, tipo: i.tipo, peso: i.peso, fonte: i.fonte,
hach: o && o.la ? "la" : (i.hach || null), mat3d: i.mat3d || null, pag: i.pag || null },
seco: o,
alv: p,
dentro: r, fora: s,
espessuraNucleo: c(u),
espessuraDentro: c(v),
espessuraFora: c(w),
espessura: c(u + v + w),
espessuraM: d((u + v + w) / 1000),
wf: n,
fech: (f.fech || (g && g.fech)) ? JSON.parse(JSON.stringify(f.fech || g.fech)) : null,
nota: (g && g.nota) || "",
interna: f.interna != null ? !!f.interna : !!(g && g.interna)
};
},
tipo: function (f, g) {
if (!this.TIPOS[f]) return { ok: false, motivo: "Tipo de parede desconhecido: " + f + "." };
var h = {};
for (var i in (g || {})) if (Object.prototype.hasOwnProperty.call(g, i)) h[i] = g[i];
h.base = f; h.id = f;
return this.montar(h);
},
moduloLiberado: null,
visivel: function (f) {
var g = this.TIPOS[f]; if (!g) return false;
if (!g.modulo) return true;
try { return typeof this.moduloLiberado === "function" && !!this.moduloLiberado(g.modulo); } catch (h) { return false; }
},
listar: function () {
var f = this, g = [];
for (var h in this.TIPOS) {
if (!Object.prototype.hasOwnProperty.call(this.TIPOS, h)) continue;
if (!this.visivel(h)) continue;
var i = f.tipo(h);
g.push({ id: h, rotulo: this.TIPOS[h].rotulo, funcao: this.TIPOS[h].funcao, grupo: this.TIPOS[h].grupoLista || "",
espessura: i.ok ? i.espessura : null, espessuraM: i.ok ? i.espessuraM : null });
}
return g;
},
conferir: function (f, g) {
g = g || {};
var h = g.faceExterna !== undefined ? g.faceExterna : (f.interna ? null : "fora");
var i = [], j = [], k = this;
function l(n) {
return n.filter(function (o) {
return o.id === "chapisco" || o.id === "emboco" || o.id === "reboco" || o.id === "massa_unica";
}).reduce(function (o, p) { return o + p.espessura; }, 0);
}
[["dentro", f.dentro], ["fora", f.fora]].forEach(function (n) {
var o = n[0], p = n[1] || [];
if (!p.length) return;
var q = l(p);
if (q <= 0) return;
var r = q - p.filter(function (u) { return u.id === "chapisco"; })
.reduce(function (u, v) { return u + v.espessura; }, 0);
var s = (o === h) ? k.LIMITES.externa : k.LIMITES.interna;
var t = (o === h) ? "externa" : "interna";
if (r < s.min) {
i.push("A face " + o + " tem " + r.toFixed(0) + " mm de revestimento; a " + s.fonte +
" pede no mínimo " + s.min + " mm em parede " + t + ".");
}
if (r > s.max) {
i.push("A face " + o + " tem " + r.toFixed(0) + " mm de revestimento; a " + s.fonte +
" admite no máximo " + s.max + " mm em parede " + t + ". Acima disso o revestimento precisa de tela.");
}
});
function m(n, o) {
var p = n.map(function (x) { return x.id; });
var q = Math.max(p.indexOf("ceramica"), p.indexOf("porcelanato"));
var r = Math.max(p.indexOf("massa_corrida"), p.indexOf("massa_acrilica"));
if (q >= 0 && r >= 0 && r < q) {
j.push("Na face " + o + " há massa corrida embaixo da cerâmica. A argamassa colante não adere na massa — a placa cai.");
}
var s = f.nucleo || {}, t = s.tipo === "bloco" && s.mat3d !== "gessoBloco";
var u = { chapisco: 1, gesso_liso: 1, hidrofugante: 1, eps_isol: 1, fv_camara: 1 };
var v = p[0] === "emboco" || p[0] === "reboco" || p[0] === "massa_unica";
if (p.length && (v || (t && !u[p[0]]))) {
i.push("A face " + o + " começa com \"" + (k.CAMADAS[p[0]] || {}).rotulo + "\" sem chapisco. Sem a camada de aderência, o revestimento descola.");
}
var w = p.indexOf("gesso_liso");
if (w >= 0 && h && o === h) {
j.push("Gesso na face externa. Gesso não resiste à umidade — em fachada ele empola e cai.");
}
}
m(f.dentro || [], "dentro");
m(f.fora || [], "fora");
return { ok: j.length === 0, erros: j, avisos: i };
},
quantificar: function (f, g, h) {
h = h || {};
var i = b(g);
if (i <= 0) return { ok: false, motivo: "Área de parede tem que ser maior que zero." };
var j = this;
var k = [], l = 0;
var m = f.nucleo || {};
var n = d(i * (b(f.espessuraNucleo) / 1000));
var o = null, p = "";
if (m.peso != null) {
o = c(n * m.peso);
p = m.fonte || "";
} else if (m.familia && h.pesoBlocoM2 != null) {
o = c(i * b(h.pesoBlocoM2));
p = "peso por m² informado pelo catálogo de blocos";
} else if (m.familia) {
p = "peso do bloco vem do catálogo (blocos.js) — informe pesoBlocoM2 ou classe do bloco";
} else {
p = m.tipo === "seco" ? "Quadro de perfis de aço: o peso dos perfis e da lã sai do quantitativo do quadro (js/paredeseca.js); aqui só as chapas." : m.tipo === "woodframe" ? "Quadro de madeira: peças, chapas e fixações pelo quantitativo do quadro (js/woodframequadro.js); sem massa específica de norma para o conjunto." : m.alv ? "Sem massa específica de fonte para esta peça — informe o peso do seu fornecedor." : "Não há família de bloco desta espessura no catálogo — informe o peso do seu fornecedor.";
}
k.push({
camada: m.rotulo || "Núcleo", face: "núcleo", tipoLinha: "nucleo",
espessura: f.espessuraNucleo, area: c(i), volume: n,
peso: o, obs: p, servico: "Alvenaria"
});
if (o != null) l += o;
[["dentro", f.dentro], ["fora", f.fora]].forEach(function (r) {
(r[1] || []).forEach(function (s) {
var t = d(i * (s.espessura / 1000));
var u = s.pesoM2 != null ? c(i * b(s.pesoM2)) : c(t * (j.PESO[s.material] || 0));
l += u;
k.push({
camada: s.rotulo, face: r[0], tipoLinha: "acabamento",
espessura: s.espessura, area: c(i), volume: t,
peso: u, traco: s.traco, servico: s.servico, obs: s.fonte,
material: s.material
});
});
});
var q = o != null;
return {
ok: true,
area: c(i),
areaTotalFaces: c(i * ((f.dentro || []).length ? 1 : 0) + i * ((f.fora || []).length ? 1 : 0)),
linhas: k,
volumeArgamassa: d(k.filter(function (r) {
return r.material === "argamassa_cimento_areia" || r.material === "argamassa_cal_cimento_areia";
}).reduce(function (r, s) { return r + s.volume; }, 0)),
peso: c(l),
pesoPorM2: c(l / i),
pesoCompleto: q,
avisoPeso: q ? "" : "O peso não inclui o núcleo — o peso do bloco vem do catálogo. Informe a família e a classe do bloco para fechar o total."
};
},
pesoPorM2: function (f, g) {
var h = this.quantificar(f, 1, g);
return h.ok ? { peso: h.pesoPorM2, completo: h.pesoCompleto, aviso: h.avisoPeso } : h;
},
servicos: function (f) {
var g = [{ servico: "Alvenaria", face: "núcleo", seq: 1 }];
var h = 1;
[["dentro", f.dentro], ["fora", f.fora]].forEach(function (i) {
(i[1] || []).forEach(function (j) { g.push({ servico: j.servico, face: i[0], seq: ++h, espessura: j.espessura, traco: j.traco }); });
});
return g;
}
};
(function f() {
var g = a.ParedeSeca || null;
if (!g && typeof require === "function") { try { g = require("./paredeseca.js"); } catch (E) { g = null; } }
var h = e.CAMADAS, i = e.NUCLEOS, j = e.TIPOS;
if (g) {
Object.keys(g.CHAPAS).forEach(function (E) {
var F = g.CHAPAS[E], G = h[E];
var H = { rotulo: F.rotulo, e: F.e, material: F.tipo === "gesso" || F.tipo === "glassmat" ? "gesso_acartonado" : F.tipo, traco: F.rotulo,
servico: F.rotulo, fonte: F.fonte, hach: F.hach, mat3d: F.mat3d, pesoM2: F.pesoM2,
pag: { larg: F.larg, comp: F.comp.slice(), junta: F.junta || 0 } };
if (G) {
G.pesoM2 = F.pesoM2; G.mat3d = F.mat3d; G.pag = H.pag; if (!G.hach) G.hach = F.hach;
return;
}
h[E] = H;
});
}
h.basecoat = { rotulo: "Basecoat com tela", e: 3, material: "argamassa_cimento_areia", traco: "basecoat + tela de fibra de vidro", servico: "Basecoat com tela (tratamento de placa cimentícia)",
fonte: "sistema de junta da Brasilit (BL-CS: Basecoat); 3 mm ADOTADO — conferir o fabricante", hach: "argamassa", mat3d: "reboco" };
h.ceramica_seca = { rotulo: "Revestimento cerâmico (colante flexível)", e: 12, material: "ceramica", traco: "placa 8 mm + argamassa colante AC-III flexível", servico: "Revestimento cerâmico",
fonte: "prática — sobre chapa RU ou cimentícia o colante é o flexível (AC-III)", hach: "ceramica", mat3d: "ceramica" };
function k(E, F, G, H, I) { return { rotulo: E, e: F, familia: null, peso: null, unidade: "kg/m3", tipo: "seco", seco: { sistema: G, montante: H }, mat3d: "ar", hach: "vazio", fonte: I }; }
i.dw_48 = k("Drywall — estrutura M48/G48", 48, "drywall", "M48", "PL-MAN p.9 (perfis NBR 15217)");
i.dw_70 = k("Drywall — estrutura M70/G70", 70, "drywall", "M70", "PL-MAN p.9 (perfis NBR 15217)");
i.dw_90 = k("Drywall — estrutura M90/G90", 90, "drywall", "M90", "PL-MAN p.9 (perfis NBR 15217)");
i.sf_90 = k("Steel frame — montante Ue 90", 90, "steelframe", "Ue90", "ET-CI p.9, LP-CES p.17 (NBR 15253)");
i.sf_140 = k("Steel frame — montante Ue 140", 140, "steelframe", "Ue140", "ET-CI p.9 (NBR 15253)");
i.sf_200 = k("Steel frame — montante Ue 200", 200, "steelframe", "Ue200", "ET-CI p.9 (NBR 15253)");
i.painel_wall_40 = { rotulo: "Painel Wall 40 mm (miolo de madeira + placa cimentícia)", e: 40, familia: null, peso: 800, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "madeira",
fonte: "ET-PW p.2–3: 32,0 kg/m², densidade 800 kg/m³; painel 1,20 × 2,50/2,75/3,05", pag: { larg: 1.2, comp: [2.5, 2.75, 3.05], junta: 3 } };
i.painel_wall_55 = { rotulo: "Painel Wall 55 mm (miolo de madeira + placa cimentícia)", e: 55, familia: null, peso: 682, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "madeira",
fonte: "ET-PW p.2–3: 37,51 kg/m², densidade 682 kg/m³", pag: { larg: 1.2, comp: [2.5, 2.75, 3.05], junta: 3 } };
i.wallboard_48 = { rotulo: "Wallboard 48 mm (miolo XPS + placa cimentícia)", e: 48, familia: null, peso: 347, unidade: "kg/m3", tipo: "painel", mat3d: "cimenticia", hach: "eps",
fonte: "BL-WB: 16,67 kg/m² ÷ 0,048 m = 347 kg/m³ (derivado); painel 1,20 × 2,50/3,00", pag: { larg: 1.2, comp: [2.5, 3.0], junta: 3 } };
i.celular_10 = { rotulo: "Bloco de concreto celular 10×30×60", e: 100, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101154",
fonte: "FAD 65 SINAT/PBQP-H (Sical C25 < 550 kg/m³; vale o limite); junta média 10 mm; SINAPI 101154" };
i.celular_125 = { rotulo: "Bloco de concreto celular 12,5×30×60", e: 125, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular",
fonte: "Precon ≤ 550 kg/m³ (AECweb); insumo SINAPI 41372 (sem composição de alvenaria de 12,5 na base)" };
i.celular_15 = { rotulo: "Bloco de concreto celular 15×30×60", e: 150, familia: null, peso: 600, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101155",
fonte: "FAD 68 SINAT/PBQP-H (Sical C35 < 600 kg/m³); SINAPI 101155" };
i.celular_20 = { rotulo: "Bloco de concreto celular 20×30×60", e: 200, familia: null, peso: 550, unidade: "kg/m3", tipo: "bloco", mat3d: "celular", hach: "celular", sinapi: "101156",
fonte: "Precon ≤ 550 kg/m³; SINAPI 101156" };
i.solo_cimento_15 = { rotulo: "Tijolo de solo-cimento 7×15×30 (ecológico)", e: 150, familia: null, peso: null, unidade: "kg/m3", tipo: "bloco", mat3d: "soloCimento", hach: "bloco", sinapi: "101160",
fonte: "SINAPI 101160 (7×15×30, espessura 15 cm); peso NÃO ACHADO em fabricante — informe o do seu fornecedor" };
i.bloco_vidro_8 = { rotulo: "Bloco de vidro 19×19×8", e: 80, familia: null, peso: null, unidade: "kg/m3", tipo: "bloco", mat3d: "vidro", hach: "solido", sinapi: "101164",
fonte: "SINAPI 101164 (canelado 8×19×19); peso só de varejo (2,3 a 2,5 kg/peça) — não adotado" };
i.tijolo_macico_20 = { rotulo: "Tijolo maciço 5×10×20 — parede de 1 vez (20 cm)", e: 200, familia: null, peso: 1800, unidade: "kg/m3", tipo: "bloco", mat3d: "tijolo", hach: "alvenaria",
fonte: "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³; tijolo assentado na transversal (1 vez = o comprimento do tijolo)" };
function l(E, F, G, H, I, J, K, L) { j[E] = { rotulo: F, funcao: L || "vedacao", nucleo: G, fora: H, dentro: I, seco: J, nota: K }; }
var m = ["chapa_st_125", "pintura_latex"], n = ["chapa_st_125", "chapa_st_125", "pintura_latex"];
l("dw-73-48-st", "Drywall 73/48 · ST + ST · interna", "dw_48", m, m, { espac: 0.6 }, "Divisória leve, pé-direito até 2,50 m (73/48/600 — PL-MAN p.14).");
l("dw-95-70-st", "Drywall 95/70 · ST + ST · interna", "dw_70", m, m, { espac: 0.6 }, "A divisória mais usada; pé-direito até 3,00 m (95/70/600).");
l("dw-95-70-st-la", "Drywall 95/70 · ST + ST + lã de vidro 50 (acústica)", "dw_70", m, m, { espac: 0.6, la: "lv50" }, "Com lã: 47 dB (95/70/600 com Placoglass — PL-MAN p.14). Quarto, escritório.");
l("dw-115-90-st", "Drywall 115/90 · ST + ST · pé-direito alto", "dw_90", m, m, { espac: 0.6 }, "Até 3,50 m (115/90/600).");
l("dw-95-70-md", "Drywall 95/70 · ST + ST · montante duplo (até 3,60 m)", "dw_70", m, m, { espac: 0.6, md: true }, "95/70/600/MD: até 3,60 m.");
l("dw-95-70-ru-molhada", "Drywall 95/70 · RU + cerâmica (área molhada) / ST", "dw_70", m, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Banheiro e cozinha: chapa verde (RU) do lado molhado, montante a 400 mm (PL-MAN p.21). Impermeabilize o pé e o box.");
l("dw-95-70-ru-ru", "Drywall 95/70 · RU + RU (molhada nas duas faces)", "dw_70", ["chapa_ru_125", "ceramica_seca"], ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Entre dois banheiros.");
l("dw-95-70-rf", "Drywall 95/70 · RF + RF (resistente ao fogo, rosa)", "dw_70", ["chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "pintura_latex"], { espac: 0.6 }, "30 min (95/70/600 com RF — PL-MAN p.14).");
l("dw-98-48-2st", "Drywall 98/48 · 2 ST + 2 ST (acústica, 60 min)", "dw_48", n, n, { espac: 0.6 }, "Duas chapas por face: 42 dB, 49–50 com lã; 60 min (PL-MAN p.15).");
l("dw-120-70-2st", "Drywall 120/70 · 2 ST + 2 ST", "dw_70", n, n, { espac: 0.6, la: "lv50" }, "Entre apartamentos / salas: 54 dB com lã (PL-MAN p.15).");
l("dw-140-90-2st", "Drywall 140/90 · 2 ST + 2 ST · pé-direito alto", "dw_90", n, n, { espac: 0.6 }, "Até 4,20 m (140/90/600).");
l("dw-120-70-2rf", "Drywall 120/70 · 2 RF + 2 RF (90 min)", "dw_70", ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], { espac: 0.6 }, "Compartimentação: 90 min com RF (PL-MAN p.15).");
l("dw-95-70-habito", "Drywall 95/70 · alta resistência a impacto (tipo Habito)", "dw_70", ["chapa_habito_125", "pintura_latex"], ["chapa_habito_125", "pintura_latex"], { espac: 0.6 }, "Corredor, escola, hospital (PL-CAT p.21).");
l("dw-95-70-cimenticia", "Drywall 95/70 · placa cimentícia 10 fora (área externa coberta) / RU dentro", "dw_70", ["cimenticia_10", "basecoat", "textura"], ["chapa_ru_125", "pintura_latex"], { espac: 0.4 }, "Varanda coberta, área de serviço. Cimentícia com montante a 400 mm (ET-CI p.14).");
var o = ["osb", "membrana_hidrofuga", "cimenticia_10", "basecoat", "textura"];
l("sf-90-ext", "Steel frame 90 · fachada (OSB + membrana + cimentícia) / ST", "sf_90", o, m, { espac: 0.4, la: "lv70" }, "Fechamento externo em LSF. Montante Ue 90×40 a 400 mm; OSB dispensa a fita de contraventamento (LP-CES).", "estrutural");
l("sf-90-ext-molhada", "Steel frame 90 · fachada / RU + cerâmica (área molhada)", "sf_90", o, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4, la: "lv70" }, "Banheiro na fachada.", "estrutural");
l("sf-90-ext-glasroc", "Steel frame 90 · fachada com placa de véu de vidro (tipo Glasroc X) / ST", "sf_90", ["osb", "membrana_hidrofuga", "chapa_glasroc_125", "basecoat", "textura"], m, { espac: 0.4, la: "lv70" }, "Alternativa à cimentícia (PL-CAT p.25).", "estrutural");
l("sf-140-ext", "Steel frame 140 · fachada / ST (vão e carga maiores)", "sf_140", o, m, { espac: 0.4, la: "lv100" }, "Montante Ue 140.", "estrutural");
l("sf-90-int", "Steel frame 90 · interna ST + ST", "sf_90", m, m, { espac: 0.6, la: "lv70" }, "Parede interna portante em LSF.", "estrutural");
j["pw-40"] = { rotulo: "Painel Wall 40 · pintura nas duas faces", funcao: "vedacao", nucleo: "painel_wall_40", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "Painel autoportante 1,20 m (ET-PW). Paginação vertical, junta 3 mm." };
j["pw-55"] = { rotulo: "Painel Wall 55 · pintura nas duas faces", funcao: "vedacao", nucleo: "painel_wall_55", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "30 min CF/PC (ET-PW)." };
j["wb-48"] = { rotulo: "Wallboard 48 (XPS + cimentícia) · pintura", funcao: "vedacao", nucleo: "wallboard_48", fora: ["pintura_acril"], dentro: ["pintura_latex"], nota: "Encaixado em perfil U, colado com PU (BL-WB)." };
h.hidrofugante = { rotulo: "Hidrofugante incolor (alvenaria aparente)", e: 0, material: "tinta", traco: "hidrofugante à base de silicone, 2 demãos", servico: "Hidrofugante em alvenaria aparente",
fonte: "prática — película de espessura desprezível; o bloco continua à vista", hach: "fino", mat3d: "ar" };
h.estucamento = { rotulo: "Estucamento (argamassa polimérica)", e: 2, material: "argamassa_cimento_areia", traco: "argamassa polimérica de estucamento, densidade alta", servico: "Estucamento de parede de concreto",
fonte: "SINAPI 105816 (faces internas) e 105822 (fachada) — ESTUCAMENTO DE DENSIDADE ALTA do sistema de paredes de concreto; 2 mm ADOTADO — conferir o sistema", hach: "fino", mat3d: "massa" };
h.pastilha = { rotulo: "Pastilha de porcelana 5×5", e: 10, material: "ceramica", traco: "placas 30×30 de pastilhas 5×5 + argamassa colante AC-III", servico: "Revestimento em pastilha de porcelana",
fonte: "SINAPI 87244 (pastilhas de porcelana 5×5, placas 30×30, paredes externas); 10 mm (pastilha + colante) ADOTADO", hach: "ceramica", mat3d: "pastilha" };
h.imper_polimerica = { rotulo: "Impermeabilização com argamassa polimérica", e: 2, material: "impermeabilizante", traco: "argamassa polimérica / membrana acrílica, 3 demãos", servico: "Impermeabilização com argamassa polimérica",
fonte: "SINAPI 98555 (3 demãos); 2 mm ADOTADO — conferir o fabricante", hach: "imper", mat3d: "imper" };
h.fv_camara = { rotulo: "Câmara ventilada e subestrutura (fachada ventilada)", e: 40, material: "ar", traco: "subestrutura de alumínio com insertes metálicos", servico: "Subestrutura da fachada ventilada",
fonte: "SINAPI 105938 (porcelanato não aderido fixado com inserte metálico); afastamento de 40 mm ADOTADO — o sistema do fabricante define", hach: "vazio", mat3d: "ar" };
h.porcelanato_fv = { rotulo: "Porcelanato não aderido (fachada ventilada)", e: 10, material: "porcelanato", traco: "placa de porcelanato fixada com inserte", servico: "Revestimento não aderido de porcelanato",
fonte: "SINAPI 105938 (placa > 2.500 e ≤ 6.400 cm²) / 105939 (> 6.400 cm²); 10 mm ADOTADO — conferir a placa", hach: "ceramica", mat3d: "porcelanato" };
h.eps_isol = { rotulo: "Isolamento térmico EPS 40 mm (colado)", e: 40, material: "eps", traco: "placa de EPS colada com argamassa", servico: "Isolamento térmico pelo exterior (EPS)",
fonte: "sistema de isolamento pelo exterior com acabamento armado (basecoat + tela); 40 mm ADOTADO — a espessura sai da conferência térmica da obra", hach: "eps", mat3d: "eps" };
function p(E, F, G) {
i[E] = { rotulo: "Parede de concreto moldada in loco " + F + " cm", e: F * 10, familia: null, peso: 2500, unidade: "kg/m3", tipo: "concreto", mat3d: "concreto", hach: "concreto", sinapi: G,
fonte: "NBR 16055 (sistema de paredes de concreto moldadas no local — conferir a edição vigente); peso NBR 6120:2019 — concreto armado 25 kN/m³; concretagem SINAPI 99432 (unifamiliar) / 99435 (multifamiliar), por m³" };
}
p("concreto_10", 10, "99432"); p("concreto_12", 12, "99432");
i.div_mso_35 = { rotulo: "Divisória painel MSO/colmeia 35 mm (perfis de aço)", e: 35, familia: null, peso: null, unidade: "kg/m3", tipo: "painel", mat3d: "divisoria", hach: "solido", sinapi: "102448",
fonte: "SINAPI 102448 (divisória cega N1, painel MSO/colmeia e = 35 mm, perfis de aço galvanizado pintado); peso NÃO ACHADO — informe o do fornecedor" };
i.div_pvc_35 = { rotulo: "Divisória painel de PVC 35 mm (perfis de aço)", e: 35, familia: null, peso: null, unidade: "kg/m3", tipo: "painel", mat3d: "divisoria", hach: "solido", sinapi: "102248",
fonte: "SINAPI 102248 (divisória cega N1, painel de PVC e = 35 mm, perfis de aço galvanizado pintado); peso NÃO ACHADO — informe o do fornecedor" };
var q = a.AlvUnidades || null;
if (!q && typeof require === "function") { try { q = require("./alvunidades.js"); } catch (E) { q = null; } }
var r = { celular_10: "cc-10", celular_125: "cc-125", celular_15: "cc-15", celular_20: "cc-20", solo_cimento_15: "sc-15", bloco_vidro_8: "bv-8" };
Object.keys(r).forEach(function (E) { if (i[E] && !i[E].alv && q && q.FAMILIAS[r[E]]) i[E].alv = r[E]; });
var s = {};
Object.keys(i).forEach(function (E) {
var F = i[E]; if (F.alv) s[F.alv] = 1;
if (F.alvPorFuncao) Object.keys(F.alvPorFuncao).forEach(function (G) { s[F.alvPorFuncao[G]] = 1; });
});
var t = { ceramico_vedacao: ["ceramico", "alvenaria"], ceramico_vedacao_v: ["ceramico", "alvenaria"], ceramico_estrutural: ["ceramico", "alvenaria"], tijolo_macico: ["tijolo", "alvenaria"],
concreto: ["blocoConcreto", "bloco"], concreto_celular: ["celular", "celular"], gesso: ["gessoBloco", "gesso"], solo_cimento: ["soloCimento", "bloco"], vidro: ["vidro", "solido"],
cobogo_ceramico: ["ceramico", "alvenaria"], cobogo_concreto: ["concreto", "concreto"] };
var u = {
ceramico_vedacao: [1300, "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³"],
ceramico_vedacao_v: [1300, "NBR 6120:2019 — alvenaria de bloco cerâmico vazado ≈ 13 kN/m³"],
ceramico_estrutural: [1300, "NBR 6120:2019 (≈ 13 kN/m³ — conferir o estrutural na ficha)"],
tijolo_macico: [1800, "NBR 6120:2019 Tabela 1 — cerâmica 18 kN/m³"],
concreto_celular: [550, "Precon ≤ 550 kg/m³ (AECweb) — conferir a classe do bloco"]
};
function v(E) {
var F = E.alv || (E.alvPorFuncao && (E.alvPorFuncao.vedacao || E.alvPorFuncao.estrutural));
var G = F && q && q.FAMILIAS[F];
if (G) return G.grupo;
if (E.mat3d === "tijolo" || /^tijol/.test(E.rotulo || "")) return "tijolo_macico";
return null;
}
if (q) Object.keys(q.FAMILIAS).forEach(function (E) {
if (s[E]) return;
var F = q.FAMILIAS[E], G = q.unidade(F.pecas.inteiro); if (!G) return;
var H = "alv_" + E.replace(/[^a-zA-Z0-9]+/g, "_"); if (i[H]) return;
var I = t[F.grupo] || ["ceramico", "alvenaria"], J = u[F.grupo] || null;
i[H] = { rotulo: String(F.rotulo).replace(/\s*\(vedação\)\s*$/, ""), e: Math.round(G.l * 10000) / 10, familia: null, peso: J ? J[0] : null, unidade: "kg/m3", tipo: "bloco",
mat3d: I[0], hach: I[1], alv: E, sinapi: F.comp || null, gerado: true, aparente: !!F.aparente,
fonte: "família " + E + " do js/alvunidades.js (" + (F.comp ? "composição SINAPI " + F.comp : "sem composição SINAPI: " + ((F.conferir || [])[0] || "pendente")) + "); peso: " +
(J ? J[1] : "SEM massa específica de fonte — informe o do fornecedor") };
s[E] = 1;
});
var w = ["chapisco", "massa_unica", "massa_corrida", "pintura_latex"];
var x = ["chapisco", "emboco", "ceramica"];
var y = {
"int-pva": { rot: "interna · massa corrida + PVA", dentro: w, fora: w, interna: true },
"int-textura": { rot: "interna · textura acrílica", dentro: ["chapisco", "massa_unica", "textura"], fora: ["chapisco", "massa_unica", "textura"], interna: true },
"int-gesso": { rot: "interna · gesso liso + PVA", dentro: ["gesso_liso", "pintura_latex"], fora: ["gesso_liso", "pintura_latex"], interna: true },
"int-ceramica": { rot: "interna · cerâmica nas duas faces (entre áreas molhadas)", dentro: x, fora: x, interna: true },
"fachada": { rot: "fachada · massa e pintura acrílica / interna PVA", dentro: w, fora: ["chapisco", "emboco", "massa_acrilica", "pintura_acril"] },
"fachada-textura": { rot: "fachada · textura / interna PVA", dentro: w, fora: ["chapisco", "emboco", "textura"] },
"fachada-ceramica": { rot: "fachada · cerâmica / interna PVA", dentro: w, fora: x },
"fachada-pastilha": { rot: "fachada · pastilha de porcelana / interna PVA", dentro: w, fora: ["chapisco", "emboco", "pastilha"] },
"fachada-porcelanato": { rot: "fachada · porcelanato colado / interna PVA", dentro: w, fora: ["chapisco", "emboco", "porcelanato"] },
"fachada-ventilada": { rot: "fachada ventilada · porcelanato com inserte / interna PVA", dentro: w, fora: ["fv_camara", "porcelanato_fv"],
nota: "A fixação dos insertes é no substrato: confira se o bloco aceita a ancoragem (ou prenda na estrutura) — o sistema do fabricante decide." },
"fachada-isolamento": { rot: "fachada com isolamento térmico (EPS + basecoat + textura) / interna PVA", dentro: w, fora: ["eps_isol", "basecoat", "textura"] },
"molhada": { rot: "área molhada · cerâmica / PVA", dentro: x, fora: w },
"molhada-imper": { rot: "área molhada · impermeabilização + cerâmica / PVA", dentro: ["chapisco", "emboco", "imper_polimerica", "ceramica"], fora: w,
nota: "Box e parede do chuveiro: argamassa polimérica sobre o emboço, por baixo da cerâmica." },
"molhada-porcelanato": { rot: "área molhada · porcelanato / PVA", dentro: ["chapisco", "emboco", "porcelanato"], fora: w },
"aparente": { rot: "aparente nas duas faces (hidrofugante)", dentro: ["hidrofugante"], fora: ["hidrofugante"] },
"aparente-int": { rot: "aparente por fora / interna PVA", dentro: w, fora: ["hidrofugante"] },
"aparente-nu": { rot: "aparente", dentro: [], fora: [] },
"gs-pva": { rot: "pintura direta nas duas faces", dentro: ["pintura_latex"], fora: ["pintura_latex"], interna: true, nota: "Bloco de gesso: só em área seca interna; a pintura vai direto sobre a peça (com selador)." },
"gs-ceramica": { rot: "cerâmica numa face / pintura", dentro: ["ceramica_seca"], fora: ["pintura_latex"], interna: true, nota: "Cerâmica sobre bloco de gesso só com o bloco hidrofugado e fora do box — conferir o fabricante." },
"crua": { rot: "crua (sem revestimento)", dentro: [], fora: [] }
};
var z = ["int-pva", "int-textura", "int-gesso", "int-ceramica", "fachada", "fachada-textura", "fachada-ceramica", "fachada-pastilha", "fachada-porcelanato",
"fachada-ventilada", "fachada-isolamento", "molhada", "molhada-imper", "molhada-porcelanato", "crua"];
function A(E, F) {
if (F === "vidro" || /^cobogo/.test(F || "")) return ["aparente-nu"];
if (F === "gesso") return ["gs-pva", "gs-ceramica", "crua"];
if (E.aparente) return ["aparente", "aparente-int"];
if (F === "tijolo_macico" || F === "solo_cimento") return z.concat(["aparente", "aparente-int"]);
return z;
}
var B = { cer_8f_9: ["Tijolo baiano 8 furos 9×19×19", "vedacao"], cer_8f_9_29: ["Cerâmico 8 furos 9×19×29", "vedacao"], cer_6f_9: ["Cerâmico 6 furos 9×14×19", "vedacao"],
cer_9f_11: ["Cerâmico 9 furos 11,5×14×24", "vedacao"], cer_9f_14: ["Cerâmico 9 furos 14×19×29", "vedacao"], cer_9f_19: ["Cerâmico 9 furos 19×19×29", "vedacao"],
cer_est_14: ["Cerâmico estrutural 14×19×29", "estrutural"], cer_est_14_39: ["Cerâmico estrutural 14×19×39", "estrutural"],
bloco_concreto_9: ["Bloco de concreto 9×19×39", "vedacao"], bloco_concreto_14: ["Bloco de concreto 14×19×39 (vedação)", "vedacao"], bloco_concreto_19: ["Bloco de concreto 19×19×39 (vedação)", "vedacao"],
bloco_concreto_est_14: ["Bloco de concreto estrutural 14×19×39", "estrutural"], bloco_concreto_14_29: ["Bloco de concreto estrutural 14×19×29", "estrutural"],
bloco_concreto_est_19: ["Bloco de concreto estrutural 19×19×39", "estrutural"],
tijolo_macico_10: ["Tijolo maciço ½ vez (10 cm)", "vedacao"], tijolo_macico_20: ["Tijolo maciço 1 vez (20 cm)", "vedacao"],
celular_10: ["Concreto celular 10×30×60", "vedacao"], celular_15: ["Concreto celular 15×30×60", "vedacao"], celular_20: ["Concreto celular 20×30×60", "vedacao"],
solo_cimento_15: ["Tijolo de solo-cimento 7×15×30 (ecológico)", "vedacao"], bloco_vidro_8: ["Bloco de vidro canelado 8×19×19", "vedacao"] };
var C = { bloco_ceramico_14: 1, bloco_ceramico_9: 1 };
j["alv-solo_cimento_15-aparente"] = { rotulo: "Tijolo de solo-cimento 15 · aparente (sem revestimento)", funcao: "vedacao", nucleo: "solo_cimento_15", dentro: [], fora: [], matriz: true, nota: "O ecológico fica aparente: verniz ou resina por fora." };
j["alv-bloco_vidro_8-aparente"] = { rotulo: "Bloco de vidro 19×19×8 · aparente", funcao: "vedacao", nucleo: "bloco_vidro_8", dentro: [], fora: [], matriz: true, nota: "" };
Object.keys(i).forEach(function (E) {
var F = i[E]; if (F.tipo !== "bloco" || F.modulo || C[E]) return;
var G = v(F), H = B[E], I = H ? H[0] : F.rotulo;
var J = F.alv && q && q.FAMILIAS[F.alv], K = H ? H[1] : (J ? J.funcao : "vedacao");
A(F, G).forEach(function (L) {
var M = y[L];
var N = "alv-" + E + "-" + (L === "aparente-nu" ? "aparente" : L);
if (j[N]) return;
j[N] = { rotulo: I + " · " + M.rot, funcao: K, nucleo: E, dentro: M.dentro, fora: M.fora, matriz: true, nota: M.nota || "", grupoLista: I, interna: !!M.interna };
});
});
[["fogo120", ["bloco_concreto_est_14", "bloco_concreto_est_19"], "resistente ao fogo 120 min · gesso 0,5 cm nas duas faces", ["gesso_liso", "pintura_latex"], ["gesso_liso", "pintura_latex"], { gesso_liso: 5 }, true],
["fogo90", ["bloco_concreto_est_14", "bloco_concreto_est_19"], "resistente ao fogo 90 min · argamassa 2 cm nas duas faces", w, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 20 }, false],
["fogo120", ["cer_est_14"], "resistente ao fogo 120 min · gesso 1 cm nas duas faces", ["gesso_liso", "pintura_latex"], ["gesso_liso", "pintura_latex"], { gesso_liso: 10 }, true],
["fogo120arg", ["cer_est_14"], "resistente ao fogo 120 min · argamassa 2,5 cm nas duas faces", w, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 25 }, false],
["fogo120", ["alv_ce_19_29"], "resistente ao fogo 120 min · argamassa 2,5 cm nas duas faces", w, ["chapisco", "massa_unica", "massa_acrilica", "pintura_acril"], { massa_unica: 25 }, false]].forEach(function (E) {
E[1].forEach(function (F) { if (!i[F]) return; var G = B[F] ? B[F][0] : i[F].rotulo; j["alv-" + F + "-" + E[0]] = { rotulo: G + " · " + E[2], funcao: "estrutural", nucleo: F, dentro: E[3], fora: E[4], espessuras: E[5], matriz: true, grupoLista: G, interna: E[6],
nota: "Tempo de ensaio com carga de 100 kN/m (10 t/m). Confira a carga da parede em Alvenaria estrutural, aba Fogo." }; });
});
["concreto_10", "concreto_12", "concreto_armado_15"].forEach(function (E) {
var F = i[E].rotulo, G = i[E].e / 10;
j["pc-" + G + "-int"] = { rotulo: F + " · interna (estucamento + PVA)", funcao: "estrutural", interna: true, nucleo: E, dentro: ["estucamento", "pintura_latex"], fora: ["estucamento", "pintura_latex"], grupoLista: F,
nota: "Sistema de paredes de concreto: o acabamento vai direto sobre o concreto, depois do estucamento." };
j["pc-" + G + "-fachada"] = { rotulo: F + " · fachada (estucamento + textura) / interna PVA", funcao: "estrutural", nucleo: E, dentro: ["estucamento", "pintura_latex"], fora: ["estucamento", "textura"], grupoLista: F, nota: "" };
j["pc-" + G + "-molhada"] = { rotulo: F + " · área molhada (cerâmica colada) / PVA", funcao: "estrutural", nucleo: E, dentro: ["ceramica"], fora: ["estucamento", "pintura_latex"], grupoLista: F,
nota: "Cerâmica com argamassa colante direto no concreto (superfície limpa e regularizada)." };
j["pc-" + G + "-aparente"] = { rotulo: F + " · aparente", funcao: "estrutural", nucleo: E, dentro: [], fora: [], grupoLista: F, nota: "" };
});
j["div-mso-35"] = { rotulo: "Divisória cega · painel MSO/colmeia 35 mm", funcao: "vedacao", nucleo: "div_mso_35", dentro: [], fora: [], grupoLista: "Divisória de escritório", nota: "SINAPI 102448. Desmontável, perfis de aço pintado." };
j["div-pvc-35"] = { rotulo: "Divisória cega · painel de PVC 35 mm", funcao: "vedacao", nucleo: "div_pvc_35", dentro: [], fora: [], grupoLista: "Divisória de escritório", nota: "SINAPI 102248." };
l("dw-shaft-70-2rf", "Drywall shaft 70 · 2 RF numa face só (shaft de instalações)", "dw_70", ["chapa_rf_125", "chapa_rf_125", "pintura_latex"], [], { espac: 0.6 },
"Fechamento de shaft montado pelo lado de fora: as chapas só numa face. O tempo de resistência ao fogo é o do sistema do fabricante — conferir.");
l("dw-revest-48-st", "Drywall de revestimento 48 · ST numa face (contraparede)", "dw_48", ["chapa_st_125", "pintura_latex"], [], { espac: 0.6 },
"Encostada na alvenaria ou no concreto existente, para passar instalação ou corrigir prumo; a outra face fica contra a parede.");
l("dw-revest-48-ru", "Drywall de revestimento 48 · RU + cerâmica numa face (contraparede molhada)", "dw_48", ["chapa_ru_125", "ceramica_seca"], [], { espac: 0.4 },
"Contraparede do banheiro (passa a tubulação). Chapa RU com montante a 400 mm.");
l("dw-73-48-ru-molhada", "Drywall 73/48 · RU + cerâmica (área molhada) / ST", "dw_48", m, ["chapa_ru_125", "ceramica_seca"], { espac: 0.4 }, "Divisória leve de banheiro, pé-direito até 2,50 m.");
l("dw-95-70-rf-la", "Drywall 95/70 · RF + RF + lã (fogo e acústica)", "dw_70", ["chapa_rf_125", "pintura_latex"], ["chapa_rf_125", "pintura_latex"], { espac: 0.6, la: "lv50" }, "Corredor de rota de fuga, sala técnica.");
var D = { bloco_concreto_14: "bloco_concreto_est_14", bloco_concreto_19: "bloco_concreto_est_19" };
Object.keys(j).forEach(function (E) {
var F = j[E]; if (F.grupoLista) return;
var G = i[F.nucleo] || {};
if (F.funcao === "estrutural" && D[F.nucleo]) { F.grupoLista = B[D[F.nucleo]][0]; return; }
F.grupoLista = G.tipo === "seco" ? (/^sf/.test(F.nucleo) ? "Steel frame" : "Drywall") : G.tipo === "woodframe" ? "Wood frame" : G.tipo === "blocok" ? "Blocok" :
G.tipo === "painel" ? "Painel" : G.tipo === "concreto" ? (G.rotulo || "Concreto") : (B[F.nucleo] ? B[F.nucleo][0] : (G.rotulo || "Outros"));
});
})();
a.AlvTipos = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
