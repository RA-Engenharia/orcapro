/*RA:3c01274ca99d7975b6204ccb4a7f86d1:4acba0cab33a357e9ea3b2ad2fd5ded1*/
(function (a) {
"use strict";
function b(Na, Oa) {
if (a[Na]) return a[Na];
if (typeof require === "function") { try { return require(Oa); } catch (Pa) {} }
return null;
}
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidNormas", "./hidnormas.js"); }
function e() { return b("HidRota", "./hidrota.js"); }
function f(Na) { return Array.isArray(Na) ? Na : []; }
function g(Na, Oa) { if (Na === null || Na === undefined || Na === "") return Oa; var Pa = Number(Na); return isFinite(Pa) ? Pa : Oa; }
function h(Na) { return Na == null ? "" : String(Na); }
var i = 1e9, j = 1e-6;
var k = 10000;
function l(Na) { return Math.round(Na * k) / k; }
function m(Na) { return (Math.round(Na * 100) / 100).toFixed(2).replace(".", ","); }
function n(Na) { return String(Math.round(Na * 100)); }
function o(Na, Oa) { return Math.round(Na * 100) < Math.round(Oa * 100) ? n(Na) : String(Math.floor(Na * 1000 + j) / 10).replace(".", ","); }
var p = {
folgaVao: 0.10,
transpasseVerga: 0.20,
alturaVerga: 0.10,
alturaContraverga: 0.10,
alturaSoleira: 0.30,
folgaEstrutura: 0.03,
cobrimentoParede: 0.015,
afastamento: 0.10,
folgaCruzamento: 0.03,
tocoLouca: 0.10,
distParede: 0.60,
compMinLeitura: 1.0,
desvioMax: 0.60,
chanfroMax: 0.30,
faixaCruzamento: 0.60,
diagonalMax: 1.0,
tolAngulo: 0.035,
registroMin: 0.30,
registroMax: 2.20,
alturaForro: 2.00,
faceAmbiente: 0.15,
tolNo: 0.01,
inclHoriz: 0.15,
vertMax: 0.05,
embutidoMin: 0.10,
sobeDesceMin: 0.10,
barra: 6.0
};
var q = 0.16;
var r = 0.002;
var s = 75;
var t = { dura: 20, alerta: 5, sugestao: 2, tetoComDura: 40 };
var u = [[90, "Ótimo"], [75, "Bom"], [50, "Regular"], [0, "Ruim"]];
var v = { distApoio_h: 2, dimMax_m: 0.12, fracaoAltura: 1 / 3 };
var w = {};
function x(Na, Oa) { Oa.id = Na; w[Na] = Oa; }
x("gas13103", { gravidade: "alerta", custo: 0, motor: false, titulo: "Aparelho a gás (NBR 13103)",
porque: "Local proibido, volume e ventilação permanente do ambiente, exaustão (cobertura, trechos, terminal na fachada), posição do aquecedor, registros e os pontos de gás e de força — os valores da ABNT NBR 13103:2024, com o item em cada achado.",
fonte: "ABNT NBR 13103:2024 — valores com o item (exemplar não licenciado à RA; 6ª ed. = 2020 + Emenda 1, lida e conferida)", corrigir: "Conforme o achado: trocar o tipo, ajustar a altura, lançar a tomada — ou mudar o aparelho de lugar" });
x("esgoto.canto90", { gravidade: "alerta", custo: 0, motor: false, titulo: "Canto de 90° enterrado sem caixa de inspeção",
porque: "Na rede enterrada a mudança de direção é feita em caixa de inspeção: sem ela não há por onde desentupir o canto. O desvio de 45° sozinho fica como está (decisão do responsável técnico).",
fonte: "ABNT NBR 8160:1999, 4.2.6.2 (desvios e junções de tubulação enterrada em caixa de inspeção ou poço de visita)", corrigir: "Pôr a caixa de inspeção no lugar das curvas (com a prévia; a rede segue com o caimento)" });
x("hid.nicho", { gravidade: "alerta", custo: 0, motor: false, titulo: "Abrigo do hidrômetro: parede fina para o nicho",
porque: "A concessionária pede nicho com profundidade mínima; parede mais fina não comporta o abrigo e o vão atravessa a parede (sem fundo).",
fonte: "padrão da concessionária escolhida na família (COPASA: cartilha v6 out/2022, p. 5 — nicho de no mínimo 12 cm); DMAE e SABESP sem profundidade mínima lida", corrigir: "Engrossar a parede (ou mudar o hidrômetro de lugar) até caber o nicho" });
x("caixa.laje", { gravidade: "dura", custo: 0, motor: false, titulo: "Corpo da caixa/ralo dentro da laje",
porque: "O corpo da caixa sifonada (ou do ralo) desce até a cota da tubulação e o prolongador enche até o piso; com o rebaixo raso o fundo do corpo entra na laje estrutural — na obra não cabe sem quebrar a laje.",
fonte: "critério de projeto (prioridade de 21/10/2026: corpo na cota da tubulação, prolongador até o piso; 16/11/2026: só vale para radier e laje estrutural — térreo em contrapiso sobre solo deixa a caixa descer)", corrigir: "Aumentar o rebaixo da laje (estrutural), subir o ramal ou, se o piso é contrapiso sobre solo, marcar a laje como \"Contrapiso sobre solo\"; com caixa de saída mais baixa no corpo, trocar a caixa" });
x("abertura.vao", { gravidade: "dura", custo: 0, titulo: "Tubo no vão de porta ou janela",
porque: "O vão é da esquadria: tubo ali impede o batente/contramarco, fica à vista ou é cortado na instalação da esquadria. O tubo embutido passa ACIMA da verga, ABAIXO do peitoril/contraverga ou contorna o vão pela parede ao lado, com folga.",
fonte: "critério de projeto (o vão é da esquadria; folga lateral declarada em docs/hidro/CRITERIOS-DE-PROJETISTA.md)", corrigir: "Refazer o trecho contornando o vão" });
x("abertura.verga", { gravidade: "dura", custo: 0, titulo: "Tubo cortando verga ou contraverga",
porque: "Verga e contraverga distribuem a carga sobre o vão e seguram a fissura do canto; rasgar para passar tubo derruba a função delas.",
fonte: "critério de projeto; a ABNT NBR 8545:1984 (execução de alvenaria) trata de vergas e contravergas além do vão — os 20 cm de cada lado e 10 cm de altura usados aqui são a medida usual de projeto, item e valor a conferir no exemplar", corrigir: "Refazer o trecho fora da verga/contraverga" });
x("abertura.soleira", { gravidade: "alerta", custo: 1.0, motor: false, titulo: "Tubo sob a soleira da porta",
porque: "A soleira é o ponto fraco da impermeabilização do ambiente molhado; tubo ali vira caminho de umidade e não tem acesso.",
fonte: "critério de projeto (a soleira é ponto crítico da impermeabilização do ambiente molhado)", corrigir: "Refazer o trecho sem passar sob a porta" });
x("estrutura.pilar", { gravidade: "dura", custo: 0, titulo: "Tubo atravessando pilar",
porque: "Canalização embutida em pilar não é permitida; o tubo contorna o pilar.",
fonte: "ABNT NBR 6118:2014, 13.2.6 (canalizações embutidas em pilares não são permitidas) — conferir no exemplar", corrigir: "Refazer o trecho contornando o pilar" });
x("estrutura.viga", { gravidade: "dura", custo: 0, titulo: "Furo em viga",
porque: "Furo em viga é decisão do estrutural; o traçado contorna (por baixo, no forro) ou passa por furo previsto.",
fonte: "ABNT NBR 6118:2014, 13.2.5.1 (furos em vigas) — conferir no exemplar", corrigir: "Refazer o trecho por baixo da viga (ou pedir o furo ao estrutural)" });
x("estrutura.vigaZona", { gravidade: "alerta", custo: 2.0, motor: false, titulo: "Furo em viga liberado (dentro da zona da NBR 6118)",
porque: "O furo foi liberado e cai na zona que dispensa verificação (≥ 2h do apoio, ≤ 12 cm e ≤ h/3); o estrutural ainda confirma a zona de tração e as armaduras.",
fonte: "ABNT NBR 6118:2014, 13.2.5.1 — conferir no exemplar", corrigir: "Levar ao estrutural (aval do furo)" });
x("estrutura.cintaShaft", { gravidade: "alerta", custo: 1.0, motor: false, titulo: "Vertical acima do DN-limite na cinta (vai ao shaft)",
porque: "A cinta recebe o tubo embutido só até o DN-limite do projeto (limite_dn_embutir_cinta_mm, padrão 50 mm); o vertical maior sobe/desce num shaft ao lado, no canto da parede.",
fonte: "Regra de projeto da RA Engenharia (decisão do Rogério, 06/11/2026)", corrigir: "Levar o prumo ao shaft no canto da parede (HidRota.shaftsDaCinta)" });
x("estrutura.laje", { gravidade: "alerta", custo: 0, motor: false, titulo: "Furo na laje",
porque: "Passagem pela laje só por shaft ou furo previsto (passante/camisa) na fôrma; furo depois de concretada corta armadura.",
fonte: "ABNT NBR 6118:2014, 13.2.5 (aberturas em lajes) — conferir no exemplar; critério de projeto: passante previsto", corrigir: "Prever o passante/shaft com o estrutural" });
x("parede.fina", { gravidade: "alerta", custo: 2.0, titulo: "Parede fina para o tubo",
porque: "A parede não cobre o tubo com argamassa dos dois lados: trinca, aparece ou exige rasgo que atravessa a parede.",
fonte: "critério de projeto (DE do tubo + cobrimento de cada lado)", corrigir: "Refazer por outra parede (ou prever shaft/enchimento)" });
x("instalacao.aparente", { gravidade: "alerta", custo: 0, motor: false, titulo: "Tubo aparente sem motivo",
porque: "Na obra o tubo de água e de esgoto do ambiente corre embutido na parede, no piso, no forro ou no shaft; solto no ar ele fica à vista, leva pancada e não tem onde fixar. Aparente só em área técnica ou reforma, escolhido no aparelho (Instalação aparente).",
fonte: "critério de projeto (RA, 26/10/2026: o ramal que sai do aparelho junto à parede entra na parede ou no shaft)", corrigir: "Embutir o trecho (vai para a parede atrás, com um toco em cada ponta)" });
x("parede.drywall", { gravidade: "alerta", custo: 1.0, titulo: "Tubo em parede de drywall",
porque: "Drywall não é rasgado: o tubo corre entre os montantes, com fixação e furo de passagem previsto no montante (kit do fabricante).",
fonte: "critério de projeto (sistema drywall: instalações entre montantes)", corrigir: "Conferir a fixação entre montantes" });
x("parede.divisa", { gravidade: "alerta", custo: 3.0, titulo: "Tubo na parede de divisa",
porque: "Parede de divisa é limite do lote: manutenção depende do vizinho e vazamento passa para o outro lado.",
fonte: "critério de projeto", corrigir: "Refazer o trecho por uma parede interna" });
x("parede.esgotoPermanencia", { gravidade: "alerta", custo: 2.0, titulo: "Esgoto embutido em parede de dormitório/sala",
porque: "O ruído da descarga atravessa a parede para o ambiente de permanência prolongada; prefira a parede hidráulica (a do próprio banheiro) ou shaft com isolamento.",
fonte: "critério de projeto (conforto acústico; ABNT NBR 15575 trata do desempenho acústico — sem valor aplicado aqui)", corrigir: "Refazer pela parede hidráulica" });
x("forro.esgotoSobreSeco", { gravidade: "alerta", custo: 2.0, titulo: "Esgoto no forro de ambiente seco",
porque: "Esgoto sob a laje, no forro de sala/quarto: ruído e risco de vazamento no teto de quem não tem área molhada; prefira o rebaixo do próprio banheiro ou forro removível com aviso.",
fonte: "critério de projeto", corrigir: "Refazer pelo piso/rebaixo do ambiente molhado" });
x("economia.zigueZague", { gravidade: "sugestao", custo: 1.0, titulo: "Desvio desnecessário (zigue-zague)",
porque: "O tubo sai da linha e volta sem nada no caminho: duas a quatro conexões a mais, perda de carga e leitura ruim.",
fonte: "critério de projeto (menor comprimento e menor número de conexões)", corrigir: "Refazer o trecho em linha reta" });
x("economia.desvioTransposicao", { gravidade: "sugestao", custo: 1.0, titulo: "Desvio de 4 joelhos onde cabe a curva de transposição",
porque: "O ramal de água fria sai da linha, passa ao lado de uma subida/descida de água e volta (4 joelhos). A curva de transposição de PVC soldável passa por trás do tubo com UMA peça: menos conexões, menos perda de carga e menos material.",
fonte: "critério de projeto (menor número de conexões) + curva de transposição Amanco Wavin FT FTC000001 pág. 17 (js/biminsttransp.js)", corrigir: "Trocar o desvio de 4 joelhos por uma curva de transposição no eixo do tubo" });
x("economia.desvioCruzamento", { gravidade: "sugestao", custo: 1.0, titulo: "Desvio de cruzamento com conexões a mais",
porque: "O ramal de água fria sai da linha para passar uma subida/descida de água de diâmetro que a curva de transposição não libera (o arco da peça é de DE até 20 mm) e volta: quatro conexões a mais, perda de carga e leitura ruim. O certo é o ramal já nascer no plano livre, à frente ou atrás do prumo, dentro da espessura da parede.",
fonte: "critério de projeto (menor número de conexões; nunca tê como desvio) + curva de transposição Amanco Wavin FT FTC000001 pág. 17 (js/biminsttransp.js)", corrigir: "Refazer o traçado deste ambiente (o Traçar leva o ramal ao plano livre, sem desvio local)" });
x("economia.luva", { gravidade: "sugestao", custo: 0.5, titulo: "Emenda desnecessária",
porque: "Dois trechos alinhados, do mesmo diâmetro, emendados no meio sem derivação: uma luva a mais à toa.",
fonte: "critério de projeto", corrigir: "Juntar os dois trechos" });
x("economia.sobeDesce", { gravidade: "alerta", custo: 1.5, titulo: "Sobe e desce no ramal de água",
porque: "Ponto alto no meio do ramal junta ar (bolsa de ar), faz ruído e golpe; suba e desça só onde precisa.",
fonte: "critério de projeto (ponto alto sem saída de ar)", corrigir: "Refazer o trecho sem o ponto alto" });
x("leitura.diagonal", { gravidade: "sugestao", custo: 1.0, titulo: "Tubo em diagonal",
porque: "Tubo de água, ventilação ou elétrica corre paralelo às paredes: diagonal não se embute, não se acha na obra e não se lê na prancha.",
fonte: "critério de projeto", corrigir: "Refazer paralelo às paredes" });
x("leitura.atravessaComodo", { gravidade: "sugestao", custo: 1.5, titulo: "Tubo cruzando o cômodo pelo meio",
porque: "Corre junto às paredes: no meio do cômodo o tubo fica sob o piso ou no forro onde ninguém espera, sem acesso e no caminho de outras instalações.",
fonte: "critério de projeto", corrigir: "Refazer junto às paredes" });
x("interferencia.aguaSobEsgoto", { gravidade: "dura", custo: 0, titulo: "Água passando por baixo do esgoto",
porque: "No cruzamento a água fica ACIMA do esgoto — a geratriz inferior da água acima da superior do esgoto: um vazamento de esgoto não escorre sobre o tubo de água potável (proteção sanitária).",
fonte: "ABNT NBR 5626:2020, 6.5.3.2 (pelo HidNormas, af2020.cruzamento_esgoto); dentro da edificação, prática de projetista", corrigir: "Refazer com a água acima do esgoto (pela parede ou pelo forro)" });
x("interferencia.cruzamentoEnterrado", { gravidade: "alerta", custo: 1.0, titulo: "Cruzamento enterrado com pouco desnível",
porque: "Fora da edificação, enterrados, a água passa acima do esgoto com o desnível usual dos memoriais: o solo em volta de um vazamento de esgoto não chega ao tubo de água.",
fonte: "memorial de projeto (fonte secundária, pelo HidNormas: af2020.cruzamento_esgoto)", corrigir: "Refazer o cruzamento com o desnível (água mais rasa ou esgoto mais fundo)" });
x("agua.misturador", { gravidade: "alerta", custo: 0, motor: false, titulo: "Ponto com água fria e quente sem misturador",
porque: "A água quente e a fria chegam ao ponto e não se juntam: falta a peça que mistura as duas e regula a temperatura. A quente termina morta na parede e o chuveiro sai só com a fria.",
fonte: "ABNT NBR 5626:2020, 6.2 i) e 6.9.5 (equilíbrio das pressões da água fria e da quente a montante do misturador); peça e cotas do Catálogo Geral Docol (js/hidmistfam.js)", corrigir: "Montar o misturador: água quente à esquerda, água fria à direita e um tubo de água misturada até o ponto" });
x("interferencia.cruzamentoAgua", { gravidade: "alerta", custo: 0, motor: false, titulo: "Tubos de água se cruzando sem transposição",
porque: "Dois tubos de água ocupam o mesmo lugar na parede ou no piso: na obra um topa no outro. Um deles tem de passar por cima com a curva de transposição ou ir para outra profundidade.",
fonte: "critério de projeto (dois tubos não ocupam o mesmo lugar) + curva de transposição Amanco Wavin FT FTC000001 pág. 17 e Tigre Aquatherm pág. 14 (js/biminsttransp.js)", corrigir: "Pôr a curva de transposição (ou, sem a peça no diâmetro, o desvio de quatro joelhos)" });
x("interferencia.afastamento", { gravidade: "alerta", custo: 1.0, motor: false, titulo: "Tubos colados",
porque: "Água e esgoto/ventilação/elétrica precisam de espaço livre entre si para montagem, isolamento e manutenção.",
fonte: "critério de projeto (afastamento livre entre geratrizes)", corrigir: "Refazer com o afastamento" });
x("interferencia.gas", { gravidade: "dura", custo: 0, titulo: "Gás sem o afastamento da NBR 15526",
porque: "Tubulação de gás tem afastamento mínimo de elétrica, água e esgoto (paralelo e cruzamento).",
fonte: "ABNT NBR 15526 (Tabela 1 — afastamentos), pelo HidNormas", corrigir: "Refazer com o afastamento da norma" });
x("interferencia.louca", { gravidade: "dura", custo: 0, motor: false, titulo: "Tubo atravessando louça/equipamento",
porque: "O tubo não passa por dentro de bacia, lavatório, tanque, box ou equipamento: chega no ponto da peça pela parede ou pelo piso.",
fonte: "critério de projeto (volume da família)", corrigir: "Refazer o trecho fora do volume da peça" });
x("registro.atrasPorta", { gravidade: "alerta", custo: 2.0, titulo: "Registro atrás da porta",
porque: "Com a porta aberta o registro some atrás da folha: na emergência ninguém acha nem alcança.",
fonte: "critério de projeto (registro na posição de uso)", corrigir: "Refazer com o registro fora do giro da porta" });
x("registro.inacessivel", { gravidade: "alerta", custo: 2.0, titulo: "Registro fora de alcance",
porque: "Registro no piso, no enchimento ou acima do forro não se opera sem quebrar ou subir em escada.",
fonte: "critério de projeto (registro acessível, na altura de uso)", corrigir: "Refazer com o registro na parede, na altura de uso" });
x("manutencao.inspecao", { gravidade: "alerta", custo: 2.0, titulo: "Esgoto longe de inspeção",
porque: "Trecho de esgoto sem dispositivo de inspeção dentro da distância da norma não se desentope sem quebrar.",
fonte: "ABNT NBR 8160:1999, 4.2.6.2 (distâncias de inspeção), pelo HidNormas", corrigir: "Prever caixa de inspeção ou tê de inspeção" });
x("implantacao.caixaDentro", { gravidade: "alerta", custo: 3.0, titulo: "Caixa de inspeção/gordura dentro de ambiente",
porque: "Caixa de inspeção e de gordura ficam fora da edificação: abrir dentro de casa traz odor e sujeira e exige quebrar piso.",
fonte: "docs/hidro/PADRAO-IMPLANTACAO-ESGOTO.md (padrão de implantação das caixas) e critério de projeto", corrigir: "Refazer com a caixa fora da edificação" });
x("implantacao.foraDoLote", { gravidade: "dura", custo: 0, motor: false, titulo: "Tubo ou caixa FORA do lote",
porque: "A rede é do lote: tubo, caixa ou peça além da divisa invade o vizinho ou a calçada (a ligação pública é a espera na divisa, depois dela é com a concessionária).",
fonte: "critério de projeto (decisão do Rogério, 28/10/2026: nada fora do lote); a espera de saída (continua) na divisa é a única ponta que sai", corrigir: "Refazer o traçado por dentro do lote" });
x("ventilacao.terminalJanela", { gravidade: "alerta", custo: 2.0, titulo: "Terminal de ventilação perto de janela",
porque: "A saída do tubo ventilador perto de janela devolve o gás do esgoto para dentro de casa.",
fonte: "ABNT NBR 8160:1999, 4.3.5/4.3.6 (terminal do tubo ventilador), pelo HidNormas", corrigir: "Subir o terminal acima da verga ou afastar da janela" });
function y(Na) { return h(Na).toLowerCase().replace(/[áàâã]/g, "a").replace(/[éê]/g, "e").replace(/[í]/g, "i").replace(/[óôõ]/g, "o").replace(/[ú]/g, "u").replace(/ç/g, "c"); }
function z(Na) {
var Oa = y(Na);
if (/banh|\bwc\b|lavabo|sanit|cozinha|copa|servico|lavander|churrasq|gourmet|vestiario|ducha|\ba\.? ?s\.?\b/.test(Oa)) return "molhado";
if (/dorm|quarto|suite|\bsala\b|estar|jantar|escrit|estudo|\bhome\b|living|\btv\b|biblio/.test(Oa)) return "permanencia";
return "outro";
}
function A(Na, Oa) { var Pa = Na.x - Oa.x, Qa = Na.z - Oa.z; return Math.sqrt(Pa * Pa + Qa * Qa); }
function B(Na, Oa) { var Pa = Na.x - Oa.x, Qa = Na.y - Oa.y, Ra = Na.z - Oa.z; return Math.sqrt(Pa * Pa + Qa * Qa + Ra * Ra); }
function C(Na, Oa, Pa, Qa, Ra) {
if (!Na || !Oa) return null;
var Sa = { x: g(Na.x, NaN), z: g(Na.z, NaN) }, Ta = { x: g(Oa.x, NaN), z: g(Oa.z, NaN) };
if (!isFinite(Sa.x) || !isFinite(Sa.z) || !isFinite(Ta.x) || !isFinite(Ta.z)) return null;
var Ua = A(Sa, Ta); if (!(Ua > j)) return null;
return { cx: (Sa.x + Ta.x) / 2, cz: (Sa.z + Ta.z) / 2, ux: (Ta.x - Sa.x) / Ua, uz: (Ta.z - Sa.z) / Ua, hl: Ua / 2, hw: Math.max(g(Pa, 0), 0) / 2, y0: Qa, y1: Ra, p1: Sa, p2: Ta };
}
function D(Na, Oa, Pa, Qa, Ra, Sa, Ta) { var Ua = Math.cos(g(Ra, 0)), Va = Math.sin(g(Ra, 0)); return { cx: Na, cz: Oa, ux: Ua, uz: -Va, hl: Pa / 2, hw: Qa / 2, y0: Sa, y1: Ta }; }
function E(Na, Oa, Pa) { var Qa = Oa - Na.cx, Ra = Pa - Na.cz; return { u: Qa * Na.ux + Ra * Na.uz, v: -Qa * Na.uz + Ra * Na.ux }; }
function F(Na, Oa, Pa) { return { x: Na.cx + Oa * Na.ux - Pa * Na.uz, z: Na.cz + Oa * Na.uz + Pa * Na.ux }; }
function G(Na, Oa, Pa, Qa, Ra) {
var Sa = E(Na, Oa.x, Oa.z), Ta = E(Na, Pa.x, Pa.z), Ua = Ta.u - Sa.u, Va = Ta.v - Sa.v, Wa = Pa.y - Oa.y;
var Xa = Na.hl + Qa, Ya = Na.hw + Qa, Za = Na.y0 - Ra, _a = Na.y1 + Ra, $a = 0, ab = 1;
function bb(cb, db) {
if (Math.abs(cb) < j) return db >= -j;
var eb = db / cb;
if (cb < 0) { if (eb > ab) return false; if (eb > $a) $a = eb; } else { if (eb < $a) return false; if (eb < ab) ab = eb; }
return true;
}
if (!bb(-Ua, Sa.u + Xa) || !bb(Ua, Xa - Sa.u) || !bb(-Va, Sa.v + Ya) || !bb(Va, Ya - Sa.v) || !bb(-Wa, Oa.y - Za) || !bb(Wa, _a - Oa.y)) return null;
return ab - $a > j ? { t0: $a, t1: ab } : null;
}
function H(Na, Oa, Pa) { return { x: Na.x + (Oa.x - Na.x) * Pa, y: Na.y + (Oa.y - Na.y) * Pa, z: Na.z + (Oa.z - Na.z) * Pa }; }
function I(Na, Oa, Pa) {
var Qa = Pa.x - Oa.x, Ra = Pa.z - Oa.z, Sa = Qa * Qa + Ra * Ra, Ta = Sa > j ? ((Na.x - Oa.x) * Qa + (Na.z - Oa.z) * Ra) / Sa : 0;
Ta = Math.max(0, Math.min(1, Ta)); var Ua = { x: Oa.x + Qa * Ta, z: Oa.z + Ra * Ta };
return { d: A(Na, Ua), t: Ta };
}
function J(Na, Oa, Pa, Qa) {
var Ra = Oa.x - Na.x, Sa = Oa.z - Na.z, Ta = Qa.x - Pa.x, Ua = Qa.z - Pa.z, Va = Ra * Ua - Sa * Ta;
if (Math.abs(Va) < j) return null;
var Wa = ((Pa.x - Na.x) * Ua - (Pa.z - Na.z) * Ta) / Va, Xa = ((Pa.x - Na.x) * Sa - (Pa.z - Na.z) * Ra) / Va;
return Wa > j && Wa < 1 - j && Xa > j && Xa < 1 - j ? { t: Wa, s: Xa } : null;
}
function K(Na, Oa, Pa, Qa) {
var Ra = { x: Oa.x - Na.x, y: Oa.y - Na.y, z: Oa.z - Na.z }, Sa = { x: Qa.x - Pa.x, y: Qa.y - Pa.y, z: Qa.z - Pa.z }, Ta = { x: Na.x - Pa.x, y: Na.y - Pa.y, z: Na.z - Pa.z };
var Ua = Ra.x * Ra.x + Ra.y * Ra.y + Ra.z * Ra.z, Va = Sa.x * Sa.x + Sa.y * Sa.y + Sa.z * Sa.z, Wa = Sa.x * Ta.x + Sa.y * Ta.y + Sa.z * Ta.z, Xa, Ya;
if (Ua <= j && Va <= j) return B(Na, Pa);
if (Ua <= j) { Xa = 0; Ya = Math.max(0, Math.min(1, Wa / Va)); }
else {
var Za = Ra.x * Ta.x + Ra.y * Ta.y + Ra.z * Ta.z;
if (Va <= j) { Ya = 0; Xa = Math.max(0, Math.min(1, -Za / Ua)); }
else {
var _a = Ra.x * Sa.x + Ra.y * Sa.y + Ra.z * Sa.z, $a = Ua * Va - _a * _a;
Xa = $a > j ? Math.max(0, Math.min(1, (_a * Wa - Za * Va) / $a)) : 0;
Ya = (_a * Xa + Wa) / Va;
if (Ya < 0) { Ya = 0; Xa = Math.max(0, Math.min(1, -Za / Ua)); } else if (Ya > 1) { Ya = 1; Xa = Math.max(0, Math.min(1, (_a - Za) / Ua)); }
}
}
return B(H(Na, Oa, Xa), H(Pa, Qa, Ya));
}
function L(Na, Oa) {
var Pa = false;
for (var Qa = 0, Ra = Oa.length - 1; Qa < Oa.length; Ra = Qa++) {
var Sa = Oa[Qa], Ta = Oa[Ra];
if ((Sa.z > Na.z) !== (Ta.z > Na.z) && Na.x < (Ta.x - Sa.x) * (Na.z - Sa.z) / (Ta.z - Sa.z) + Sa.x) Pa = !Pa;
}
return Pa;
}
function M(Na, Oa) { var Pa = i; for (var Qa = 0; Qa < Oa.length; Qa++) Pa = Math.min(Pa, I(Na, Oa[Qa], Oa[(Qa + 1) % Oa.length]).d); return Pa; }
function N(Na) {
var Oa = {}; Na = Na || {};
Object.keys(p).forEach(function (Pa) { Oa[Pa] = g(Na[Pa], p[Pa]); });
Oa.atravessarViga = !!Na.atravessarViga;
Oa.vigasLiberadas = f(Na.vigasLiberadas).map(String);
Oa.limiteDnCintaMm = g(Na.limite_dn_embutir_cinta_mm != null ? Na.limite_dn_embutir_cinta_mm : Na.limiteDnEmbutirCintaMm, 50);
return Oa;
}
function O(Na, Oa) {
var Pa = N(Oa), Qa = h(Na && Na.tipo) !== "janela", Ra = [];
var Sa = C(Na && Na.p1, Na && Na.p2, g(Na && Na.espessura, 0), g(Na && Na.y0, 0), g(Na && Na.y1, i));
if (!Sa || !(Sa.hw > 0)) return Ra;
function Ta(Ua, Va, Wa, Xa) { var Ya = { cx: Sa.cx, cz: Sa.cz, ux: Sa.ux, uz: Sa.uz, hl: Sa.hl + Ua, hw: Sa.hw, y0: Va, y1: Wa }; Ra.push({ parte: Xa, caixa: Ya }); }
Ta(Pa.folgaVao, Sa.y0, Sa.y1, "vao");
if (Sa.y1 < i / 2) Ta(Pa.transpasseVerga, Sa.y1, Sa.y1 + Pa.alturaVerga, "verga");
if (!Qa) Ta(Pa.transpasseVerga, Sa.y0 - Pa.alturaContraverga, Sa.y0, "contraverga");
return Ra;
}
function P() {
var Na = d(), Oa = Na ? Na.contexto() : null, Pa = {};
function Qa(Ta, Ua, Va, Wa) {
var Xa = Ta + JSON.stringify(Ua) + Va; if (Xa in Pa) return Pa[Xa];
var Ya = Oa ? Oa.consulta(Ta, Ua, Va, Wa) : { ok: false };
return (Pa[Xa] = Ya.ok ? g(Ya.valor, null) : null);
}
function Ra(Ta) {
var Ua = Na && Na.fonte ? Na.fonte(Ta) : null; if (!Ua) return null;
return [Ua.doc || Ua.norma, Ua.tabela, Ua.pagina].filter(Boolean).join(" — ");
}
function Sa(Ta, Ua) { return Oa ? Oa.linhas(Ta, null, Ua) : null; }
return { valor: Qa, fonte: Ra, linhas: Sa, pendencias: function () { return Oa ? Oa.pendencias() : []; } };
}
var Q = { agua_fria: 1, agua_quente: 1 }, R = { esgoto: 1, ventilacao: 1, pluvial: 1, dreno: 1 }, S = { esgoto: 1, pluvial: 1, dreno: 1 };
var T = { agua_fria: 1, agua_quente: 1, ventilacao: 1, eletrica: 1, frigorigeno: 1, incendio: 1, industrial: 1, bandeja: 1 };
function U(Na) { return Na.sistema === "industrial" && /g[aá]s|glp|\bgn\b|natural/i.test(h(Na.fluido)); }
function V(Na) {
var Oa = b("BimInstGeo", "./biminstgeo.js");
try { var Pa = Oa && Oa.cotasTubo ? Oa.cotasTubo(Na.material, Na.dn) : null; if (Pa && Pa.de > 0) return Pa.de / 1000; } catch (Qa) {}
return g(Na.dn, 0) / 1000;
}
function W(Na, Oa) {
return f(Na).map(function (Pa) {
if (!Pa || !Pa.p1 || !Pa.p2) return null;
var Qa = { x: g(Pa.p1.x, NaN), y: g(Pa.p1.y, NaN), z: g(Pa.p1.z, NaN) }, Ra = { x: g(Pa.p2.x, NaN), y: g(Pa.p2.y, NaN), z: g(Pa.p2.z, NaN) };
if (![Qa.x, Qa.y, Qa.z, Ra.x, Ra.y, Ra.z].every(isFinite)) return null;
var Sa = A(Qa, Ra), Ta = Ra.y - Qa.y, Ua = Math.sqrt(Sa * Sa + Ta * Ta); if (!(Ua > j)) return null;
var Va = { id: String(Pa.id), sistema: h(Pa.sistema), dn: g(Pa.dn, 0), material: Pa.material, fluido: Pa.fluido, p1: Qa, p2: Ra, L: Ua, Lh: Sa, dy: Ta };
Va.de = V(Va); Va.r = Va.de / 2;
Va.vert = Sa <= Oa.vertMax * Math.abs(Ta) + j;
Va.horiz = !Va.vert && Math.abs(Ta) <= Oa.inclHoriz * Sa + j;
Va.dir = Sa > j ? { x: (Ra.x - Qa.x) / Sa, z: (Ra.z - Qa.z) / Sa } : null;
Va.ap = Pa.ap != null ? String(Pa.ap) : null;
Va.ci = Pa.pecaIni === "curva_transposicao"; Va.cf = Pa.pecaFim === "curva_transposicao";
Va.pi = Pa.partidoIni === true; Va.pf = Pa.partidoFim === true;
Va.passantes = f(Pa.passantes);
return Va;
}).filter(Boolean);
}
function X(Na, Oa) {
return f(Na.paredes).map(function (Pa) {
var Qa = g(Pa.base, 0), Ra = C(Pa.p1, Pa.p2, g(Pa.espessura, 0), Qa, Qa + g(Pa.altura, i)); if (!Ra) return null;
Ra.id = Pa.id; Ra.espessura = g(Pa.espessura, 0); Ra.base = Qa;
var Sa = Pa.tipoParede, Ta = Sa && f(Sa.camadas).filter(function (Ua) { return Ua && Ua.face === "nucleo"; })[0];
Ra.drywall = !!Pa.drywall || /drywall|gesso acartonado|steel ?frame/i.test(h(Sa && Sa.rotulo) + " " + h(Ta && (Ta.material + " " + Ta.rotulo)));
Ra.divisa = !!Pa.divisa;
return Ra;
}).filter(Boolean);
}
function Y(Na, Oa, Pa) {
var Qa = [];
f(Oa).forEach(function (Ra) {
var Sa = Math.min(g(Ra.x0, i), g(Ra.x1, i)), Ta = Math.max(g(Ra.x0, -i), g(Ra.x1, -i)), Ua = Math.min(g(Ra.z0, i), g(Ra.z1, i)), Va = Math.max(g(Ra.z0, -i), g(Ra.z1, -i));
var Wa = g(Ra.topo, NaN), Xa = g(Ra.espessura, 0); if (!isFinite(Wa) || !(Xa > Pa.cobrimentoParede * 4)) return;
var Ya = Wa - Xa;
f(Na).forEach(function (Za) {
if (Za.horiz) return;
var _a = Math.min(Za.p1.y, Za.p2.y), $a = Math.max(Za.p1.y, Za.p2.y); if (!(_a < Ya + j && $a > Wa - j)) return;
var ab = (Wa - Za.p1.y) / (Za.dy || 1), bb = H(Za.p1, Za.p2, Math.max(0, Math.min(1, ab)));
if (!(bb.x >= Sa - j && bb.x <= Ta + j && bb.z >= Ua - j && bb.z <= Va + j)) return;
Qa.push({ t: Za, laje: Ra, P: bb });
});
});
return Qa;
}
function Z(Na, Oa, Pa) {
var Qa = Math.max(g(Na.r, 0), 0) + p.tolNo;
return f(Na.passantes).some(function (Ra) { return Ra && String(Ra.laje) === String(Oa.id) && Math.abs(g(Ra.x, i) - Pa.x) <= Qa && Math.abs(g(Ra.z, i) - Pa.z) <= Qa; });
}
function _(Na, Oa, Pa) {
var Qa = e(), Ra = Qa && Qa.obstaculosDoBim ? Qa.obstaculosDoBim(Oa, Pa) : { lajes: [] }, Sa = [], Ta = 0, Ua = [];
(function Va(Wa) { f(Wa).forEach(function (Xa) { if (!Xa) return; if (Xa.op === "lote") Va(Xa.ops); else if (Xa.op === "trecho" && !/^(eletrica|bandeja|dados)$/.test(h(Xa.sistema))) Sa.push(Xa); }); })(Na);
Sa.forEach(function (Va) {
var Wa = W([Va], p); if (!Wa.length) return;
var Xa = Y(Wa, Ra.lajes, p);
if (!Xa.length) { if (Va.passantes) delete Va.passantes; return; }
Va.passantes = Xa.map(function (Ya) { return { laje: String(Ya.laje.id), x: l(Ya.P.x), y: l(Ya.P.y), z: l(Ya.P.z) }; });
Ta += Xa.length; Ua.push(String(Va.id));
});
return { n: Ta, trechos: Ua };
}
function $(Na, Oa, Pa) {
var Qa = b("HidEmbutido", "./biminstembutido.js"); if (!Qa || !Qa.enchimento || !Qa.opsEnchimento) return { tipo: "refazer", ids: [Oa.id], texto: w["parede.fina"].corrigir };
var Ra = Qa.enchimento({ id: Na.id, esp: Na.espessura }, Oa.de); if (!Ra.precisa) return { tipo: "refazer", ids: [Oa.id], texto: w["parede.fina"].corrigir };
var Sa = H(Oa.p1, Oa.p2, Pa.t0), Ta = H(Oa.p1, Oa.p2, Pa.t1), Ua = E(Na, Sa.x, Sa.z), Va = E(Na, Ta.x, Ta.z), Wa = (Ua.v + Va.v) / 2 >= 0 ? 1 : -1;
var Xa = Qa.GEO.folgaEnchimento, Ya = Math.min(Ua.u, Va.u) - Xa - Oa.r, Za = Math.max(Ua.u, Va.u) + Xa + Oa.r;
var _a = function (db) { return { x: Na.cx + Na.ux * db + (-Na.uz) * Wa * Na.hw, z: Na.cz + Na.uz * db + Na.ux * Wa * Na.hw }; };
var $a = { x: -(-Na.uz) * Wa, z: -Na.ux * Wa }, ab = g(Na.y0, 0), bb = Math.max(Sa.y, Ta.y) + Oa.r + Xa;
var cb = Qa.opsEnchimento("ench-" + Oa.id, { id: Na.id }, _a(Ya), _a(Za), $a, l(ab), l(Math.min(g(Na.y1, bb), bb)), Ra);
if (!cb.length) return { tipo: "refazer", ids: [Oa.id], texto: w["parede.fina"].corrigir };
return { tipo: "ops", ids: [Oa.id], ops: cb, texto: "Lançar " + (Ra.solucao === "shaft" ? "o shaft de drywall" : "o enchimento") + " de " + n(Ra.espessura) + " cm na face da parede " + Na.id + " (SINAPI " + Ra.sinapi.codigo + ")" };
}
function aa(Na) {
Na = Na || {};
var Oa = N(Na.parametros), Pa = Na.obstaculos || {}, Qa = P(), Ra = [], Sa = {};
var Ta = W(Na.trechos, Oa), Ua = {}; Ta.forEach(function (wc) { Ua[wc.id] = wc; });
var Va = Na.escopo ? {} : null; f(Na.escopo).forEach(function (wc) { Va[String(wc)] = 1; });
var Wa = X(Pa, Oa);
var Xa = f(Pa.aberturas).map(function (wc) { return { a: wc, zonas: O(wc, Oa) }; });
var Ya = f(Na.ambientes || Pa.ambientes).map(function (wc) {
var xc = f(wc && (wc.contorno || (wc.calc && wc.calc.contorno))).filter(function (zc) { return zc && isFinite(g(zc.x, NaN)) && isFinite(g(zc.z, NaN)); });
if (xc.length < 3) return null;
var yc = g(wc.base, g(wc.calc && wc.calc.base, 0));
return { id: String(wc.id), nome: h(wc.nome) || String(wc.id), uso: wc.uso || z(wc.nome), contorno: xc, base: yc, topo: g(wc.topo, g(wc.calc && wc.calc.topo, yc + i)) };
}).filter(Boolean);
f(Pa.divisas).forEach(function (wc) {
var xc = f(wc && wc.contorno); if (xc.length < 2) return;
Wa.forEach(function (yc) { for (var zc = 0; zc < xc.length; zc++) { var Ac = xc[zc], Bc = xc[(zc + 1) % xc.length]; if (I(yc.p1, Ac, Bc).d <= yc.hw + Oa.tolNo * 5 && I(yc.p2, Ac, Bc).d <= yc.hw + Oa.tolNo * 5) yc.divisa = true; } });
});
var Za = f(Na.aparelhos);
var _a = {}; Za.forEach(function (wc) { _a[String(wc.id)] = f(wc.pontos); });
Ta.forEach(function (wc) {
if (wc.ap || !(wc.vert || wc.L <= Oa.desvioMax)) return;
Za.forEach(function (xc) { if (!wc.ap && f(xc.pontos).some(function (yc) { var zc = { x: g(yc.x, 0), y: g(yc.y, 0), z: g(yc.z, 0) }; return B(zc, wc.p1) <= Oa.tolNo * 3 || B(zc, wc.p2) <= Oa.tolNo * 3; })) wc.ap = String(xc.id); });
});
Ta.forEach(function (wc) {
if (wc.ap || !wc.vert) return;
Ta.some(function (xc) { if (xc === wc || !xc.ap || xc.vert || xc.sistema !== wc.sistema || !(xc.L <= Oa.desvioMax)) return false; var yc = [xc.p1, xc.p2].some(function (zc) { return B(zc, wc.p1) <= Oa.tolNo || B(zc, wc.p2) <= Oa.tolNo; }) && _a[xc.ap] && f(_a[xc.ap]).some(function (zc) { var Ac = { x: g(zc.x, 0), y: g(zc.y, 0), z: g(zc.z, 0) }; return B(Ac, xc.p1) <= Oa.tolNo * 3 || B(Ac, xc.p2) <= Oa.tolNo * 3; }); if (yc) wc.ap = xc.ap; return yc; });
});
function $a(wc) { if (!Va) return true; for (var xc = 0; xc < wc.length; xc++) if (Va[wc[xc]]) return true; return false; }
function ab(wc, xc, yc, zc, Ac) {
xc = f(xc).filter(function (Ec) { return Ec != null; }).map(String);
if (!$a(xc)) return null;
var Bc = wc + "|" + xc.join(",") + "|" + (Ac && Ac.obstaculo != null ? Ac.obstaculo : "");
if (Sa[Bc]) return null; Sa[Bc] = 1;
var Cc = w[wc], Dc = { id: wc + "#" + (Ra.length + 1), regra: wc, gravidade: (Ac && Ac.gravidade) || Cc.gravidade, titulo: Cc.titulo, texto: zc, porque: Cc.porque,
fonte: (Ac && Ac.fonte) || Cc.fonte, ids: xc, obstaculo: Ac && Ac.obstaculo != null ? String(Ac.obstaculo) : null,
ponto: yc ? { x: l(yc.x), y: yc.y == null ? null : l(yc.y), z: l(yc.z) } : null,
corrigir: (Ac && Ac.corrigir) || { tipo: "refazer", ids: xc.slice(), texto: Cc.corrigir } };
Ra.push(Dc); return Dc;
}
function bb(wc) { return (({ agua_fria: "água fria", agua_quente: "água quente", esgoto: "esgoto", ventilacao: "ventilação", pluvial: "pluvial", dreno: "dreno", frigorigeno: "frigorígeno", eletrica: "eletroduto", incendio: "incêndio", industrial: "linha industrial", bandeja: "eletrocalha", ar: "duto" })[wc.sistema] || wc.sistema) + " " + wc.id + (wc.dn ? " (DN " + wc.dn + ")" : ""); }
function cb(wc, xc) {
var yc = null;
Ya.forEach(function (zc) { if (L(wc, zc.contorno) && (xc == null || (xc >= zc.base - Oa.alturaSoleira - j && xc <= zc.topo + j)) && (!yc || zc.base > yc.base)) yc = zc; });
return yc;
}
function db(wc, xc) { return f(_a[String(xc)]).some(function (yc) { if (!yc || yc.sistema !== wc.sistema) return false; var zc = { x: g(yc.x, 0), y: g(yc.y, 0), z: g(yc.z, 0) }; return B(zc, wc.p1) <= Oa.tolNo * 3 || B(zc, wc.p2) <= Oa.tolNo * 3; }); }
Ta.forEach(function (wc) {
Xa.forEach(function (xc) {
if (xc.a.hidrometro != null && db(wc, xc.a.hidrometro)) return;
var yc = xc.a, zc = h(yc.tipo) !== "janela", Ac = (zc ? "porta " : "janela ") + (yc.id != null ? yc.id : "");
var Bc = false;
xc.zonas.forEach(function (Ec) {
if (Bc) return;
var Fc = G(Ec.caixa, wc.p1, wc.p2, wc.r, wc.r); if (!Fc) return;
Bc = true;
var Gc = H(wc.p1, wc.p2, (Fc.t0 + Fc.t1) / 2), Hc = wc.vert ? "sobe/desce" : (wc.horiz ? "corre" : "passa");
if (Ec.parte === "vao") ab("abertura.vao", [wc.id], Gc, "O tubo de " + bb(wc) + " " + Hc + " no vão da " + Ac + " (cota " + m(Gc.y) + " m; vão de " + m(Ec.caixa.y0) + " a " + m(Ec.caixa.y1) + " m, folga lateral " + n(Oa.folgaVao) + " cm).", { obstaculo: yc.id });
else ab("abertura.verga", [wc.id], Gc, "O tubo de " + bb(wc) + " corta a " + Ec.parte + " da " + Ac + " (cota " + m(Gc.y) + " m): passe " + (Ec.parte === "verga" ? "acima de " + m(Ec.caixa.y1) : "abaixo de " + m(Ec.caixa.y0)) + " m ou a mais de " + n(Oa.transpasseVerga) + " cm do vão.", { obstaculo: yc.id });
});
if (!Bc && zc) {
var Cc = C(yc.p1, yc.p2, g(yc.espessura, 0), g(yc.y0, 0) - Oa.alturaSoleira, g(yc.y0, 0));
var Dc = Cc ? G(Cc, wc.p1, wc.p2, wc.r, 0) : null;
if (Dc) ab("abertura.soleira", [wc.id], H(wc.p1, wc.p2, (Dc.t0 + Dc.t1) / 2), "O tubo de " + bb(wc) + " passa sob a soleira da " + Ac + ".", { obstaculo: yc.id });
}
});
});
f(Pa.pilares).forEach(function (wc) {
var xc = g(wc.x, NaN), yc = g(wc.z, NaN), zc = g(wc.largura, 0), Ac = g(wc.profundidade, zc); if (!isFinite(xc) || !isFinite(yc) || !(zc > 0)) return;
var Bc = g(wc.base, -i), Cc = D(xc, yc, zc, Ac, wc.rotY, Bc, Bc + g(wc.altura, i));
Ta.forEach(function (Dc) { var Ec = G(Cc, Dc.p1, Dc.p2, Dc.r + Oa.folgaEstrutura, 0); if (Ec) ab("estrutura.pilar", [Dc.id], H(Dc.p1, Dc.p2, (Ec.t0 + Ec.t1) / 2), "O tubo de " + bb(Dc) + " atravessa o pilar " + wc.id + " (ou passa a menos de " + n(Oa.folgaEstrutura) + " cm dele).", { obstaculo: wc.id }); });
});
f(Pa.vigas).forEach(function (wc) {
var xc = g(wc.topo, 0), yc = g(wc.altura, 0), zc = C(wc.p1, wc.p2, g(wc.largura, 0), xc - yc, xc); if (!zc) return;
var Ac = Oa.atravessarViga || !!wc.liberada || Oa.vigasLiberadas.indexOf(String(wc.id)) >= 0;
Ta.forEach(function (Bc) {
if (wc.cinta && g(Bc.dn, 0) <= Oa.limiteDnCintaMm + j) return;
var Cc = G(zc, Bc.p1, Bc.p2, Bc.r, 0); if (!Cc) return;
var Dc = H(Bc.p1, Bc.p2, (Cc.t0 + Cc.t1) / 2);
if (wc.cinta && Bc.vert) { ab("estrutura.cintaShaft", [Bc.id], Dc, "O prumo de " + bb(Bc) + " (DN " + g(Bc.dn, 0) + " > " + Oa.limiteDnCintaMm + " mm) cruza a cinta " + wc.id + ": vai para o shaft no canto da parede.", { obstaculo: wc.id }); return; }
if (Bc.vert) { ab("estrutura.viga", [Bc.id], Dc, "O tubo de " + bb(Bc) + " atravessa a viga " + wc.id + " na vertical (furo de cima a baixo na viga não se faz).", { obstaculo: wc.id }); return; }
var Ec = Bc.dir ? Math.abs(Bc.dir.x * zc.ux + Bc.dir.z * zc.uz) : 1, Fc = E(zc, Dc.x, Dc.z).u, Gc = zc.hl - Math.abs(Fc);
var Hc = Math.sqrt(Math.max(0, 1 - Ec * Ec)), Ic = Bc.de / Math.max(Hc, j);
var Jc = Math.min(v.dimMax_m, yc * v.fracaoAltura), Kc = Gc >= v.distApoio_h * yc - j && Ic <= Jc + j;
var Lc = "furo de " + n(Ic) + " cm a " + m(Gc) + " m do apoio (viga h = " + n(yc) + " cm; zona: ≥ " + m(v.distApoio_h * yc) + " m e ≤ " + n(Jc) + " cm)";
if (Ac && Kc) ab("estrutura.vigaZona", [Bc.id], Dc, "O tubo de " + bb(Bc) + " atravessa a viga " + wc.id + " pelo furo liberado: " + Lc + ".", { obstaculo: wc.id, corrigir: { tipo: "rt", ids: [Bc.id], texto: w["estrutura.vigaZona"].corrigir } });
else ab("estrutura.viga", [Bc.id], Dc, "O tubo de " + bb(Bc) + " fura a viga " + wc.id + (Ac ? " FORA da zona que a NBR 6118 dispensa: " + Lc : " (" + Lc + ")") + ".", { obstaculo: wc.id });
});
});
Y(Ta, Pa.lajes, Oa).forEach(function (wc) {
var xc = wc.t, yc = wc.laje, zc = wc.P, Ac = f(yc.passantes).concat(f(Pa.shafts));
if (Ac.some(function (Bc) { return zc.x >= Math.min(Bc.x0, Bc.x1) - j && zc.x <= Math.max(Bc.x0, Bc.x1) + j && zc.z >= Math.min(Bc.z0, Bc.z1) - j && zc.z <= Math.max(Bc.z0, Bc.z1) + j; })) return;
if (Z(xc, yc, zc)) return;
ab("estrutura.laje", [xc.id], zc, "O tubo de " + bb(xc) + " atravessa a laje " + yc.id + " em (" + m(zc.x) + "; " + m(zc.z) + "): preveja o passante na fôrma ou o shaft.", { obstaculo: yc.id, corrigir: { tipo: "rt", ids: [xc.id], texto: w["estrutura.laje"].corrigir } });
});
Ta.forEach(function (wc) {
Wa.forEach(function (xc) {
var yc = G(xc, wc.p1, wc.p2, -Math.min(wc.r, xc.hw / 2), 0); if (!yc) return;
var zc = (yc.t1 - yc.t0) * wc.L, Ac = wc.vert ? zc > Oa.embutidoMin : zc > xc.espessura + Oa.embutidoMin;
if (!Ac) return;
var Bc = H(wc.p1, wc.p2, (yc.t0 + yc.t1) / 2);
if (xc.espessura + j < wc.de + 2 * Oa.cobrimentoParede) ab("parede.fina", [wc.id], Bc, "A parede " + xc.id + " tem " + n(xc.espessura) + " cm e o tubo de " + bb(wc) + " pede " + n(wc.de + 2 * Oa.cobrimentoParede) + " cm (DE " + Math.round(wc.de * 1000) + " mm + " + Math.round(Oa.cobrimentoParede * 1000) + " mm de cada lado).", { obstaculo: xc.id, corrigir: $(xc, wc, yc) });
if (xc.drywall) ab("parede.drywall", [wc.id], Bc, "O tubo de " + bb(wc) + " está na parede de drywall " + xc.id + ": entre montantes, com fixação.", { obstaculo: xc.id, corrigir: { tipo: "rt", ids: [wc.id], texto: w["parede.drywall"].corrigir } });
if (xc.divisa) ab("parede.divisa", [wc.id], Bc, "O tubo de " + bb(wc) + " está embutido na parede de divisa " + xc.id + ".", { obstaculo: xc.id });
if (wc.sistema === "esgoto" || wc.sistema === "ventilacao") {
[1, -1].forEach(function (Cc) {
var Dc = F(xc, E(xc, Bc.x, Bc.z).u, Cc * (xc.hw + Oa.faceAmbiente)), Ec = cb(Dc, Bc.y);
var Fc = wc.dn >= s || zc > Oa.compMinLeitura;
if (Ec && Ec.uso === "permanencia") ab("parede.esgotoPermanencia", [wc.id], Bc, "O tubo de " + bb(wc) + " está embutido na parede " + xc.id + ", que dá para " + Ec.nome + " (ambiente de permanência prolongada" + (Fc ? "" : "; descida curta de DN pequeno") + ").", { obstaculo: xc.id, gravidade: Fc ? "alerta" : "sugestao" });
});
}
});
});
f(Na.aparentes).forEach(function (wc) {
var xc = Ua[String(wc.id)]; if (!xc) return;
ab("instalacao.aparente", [xc.id], wc.ponto, "O tubo de " + bb(xc) + " corre " + n(wc.comprimento) + " cm APARENTE no cômodo (" + (wc.vertical ? "a descida/subida fora da parede" : "fora da parede, do piso e do forro") + ", em (" + m(wc.ponto.x) + "; " + m(wc.ponto.y) + "; " + m(wc.ponto.z) + ")).",
{ corrigir: { tipo: "embutir", ids: [xc.id], texto: w["instalacao.aparente"].corrigir } });
});
Ta.forEach(function (wc) {
if (wc.sistema !== "esgoto" || !wc.horiz) return;
var xc = H(wc.p1, wc.p2, 1 / 2), yc = Ya.filter(function (Ac) { return L(xc, Ac.contorno) && xc.y > Ac.base + Oa.alturaForro && xc.y <= Ac.topo + j; });
var zc = f(Pa.lajes).some(function (Ac) { var Bc = g(Ac.topo, NaN), Cc = g(Ac.espessura, 0); return isFinite(Bc) && xc.x >= Math.min(Ac.x0, Ac.x1) - j && xc.x <= Math.max(Ac.x0, Ac.x1) + j && xc.z >= Math.min(Ac.z0, Ac.z1) - j && xc.z <= Math.max(Ac.z0, Ac.z1) + j && Bc - Cc >= xc.y - j && Bc - Cc <= xc.y + Oa.alturaSoleira * 2; });
yc.forEach(function (Ac) { if (Ac.uso !== "molhado" && (zc || !f(Pa.lajes).length)) ab("forro.esgotoSobreSeco", [wc.id], xc, "O esgoto " + wc.id + " corre no forro de " + Ac.nome + " (cota " + m(xc.y) + " m, " + m(xc.y - Ac.base) + " m acima do piso dele).", { obstaculo: Ac.id }); });
});
var eb = c();
var fb = []; Za.forEach(function (wc) { f(wc.pontos).forEach(function (xc) { fb.push({ x: g(xc.x, 0), y: g(xc.y, 0), z: g(xc.z, 0) }); }); });
function gb(wc, xc, yc) { var zc = { cx: g(wc.cx, 0), cz: g(wc.cz, 0), ux: g(wc.ux, 1), uz: g(wc.uz, 0) }, Ac = E(zc, xc.x, xc.z); return Math.abs(Ac.u) <= g(wc.hl, 0) + yc && Math.abs(Ac.v) <= g(wc.hw, 0) + yc && xc.y >= g(wc.y0, -i) - yc && xc.y <= g(wc.y1, i) + yc; }
var hb = b("HidFamilias", "./hidfamilias.js"), ib = e();
function jb(wc) { var xc = hb && hb.porId ? hb.porId(wc.famId) : null; return !!(xc && xc.categoria === "acessorio_tubo"); }
function kb(wc) { var xc = {}; f(_a[String(wc)]).forEach(function (yc) { if (yc && yc.sistema) xc[yc.sistema] = 1; }); return xc; }
if (eb && eb.tuboEmVolume) f(Pa.familias).forEach(function (wc) {
var xc = f(_a[String(wc.id)]), yc = xc.concat(fb.filter(function (Bc) { return gb(wc, Bc, Oa.tolNo); }));
var zc = jb(wc), Ac = zc ? kb(wc.id) : null;
Ta.forEach(function (Bc) {
if (ib && ib.ligacaoDoProprioAparelho && xc.length) { var Cc = false; try { Cc = ib.ligacaoDoProprioAparelho(wc, Bc, xc, Bc.r, Oa.tolNo / 5); } catch (Ec) {} if (Cc) return; }
if (ib && ib.tocoNoPontoFixo && ib.tocoNoPontoFixo(Bc, wc, fb.filter(function (Ec) { return xc.indexOf(Ec) < 0; }))) return;
if (zc && Ac[Bc.sistema] && (gb(wc, Bc.p1, Oa.tolNo) || gb(wc, Bc.p2, Oa.tolNo))) return;
if (wc.famId === "hid-caixa-dagua" && String(Bc.id).indexOf("bar-" + wc.id + "-") === 0 && /^(saida|extravasor|limpeza)-/.test(String(Bc.id).slice(5 + String(wc.id).length)) &&
Math.hypot(Bc.p2.x - wc.cx, Bc.p2.z - wc.cz) > Math.hypot(Bc.p1.x - wc.cx, Bc.p1.z - wc.cz) - Oa.tolNo) return;
if (/^pisc_/.test(String(Bc.sistema)) && /^hid-pisc-/.test(String(wc.famId))) return;
var Dc = false; try { Dc = eb.tuboEmVolume(wc, Bc.p1, Bc.p2, Bc.r, yc, Oa.tolNo / 5); } catch (Ec) {} if (Dc) ab("interferencia.louca", [Bc.id], H(Bc.p1, Bc.p2, 1 / 2), "O tubo de " + bb(Bc) + " passa por dentro de " + (wc.famId || "família") + " " + wc.id + ".", { obstaculo: wc.id }); });
});
var lb = null, mb = null;
function nb() {
if (mb) return mb;
mb = { folga: null, enterrado: null, fonteFolga: null, fonteEnterrado: null };
function wc(xc) { var yc = xc && xc.fonte; return yc ? [yc.doc, yc.tabela, yc.pagina].filter(Boolean).join(" — ") : null; }
f(Qa.linhas("af2020.cruzamento_esgoto", "critérios: água acima do esgoto no cruzamento")).forEach(function (xc) {
if (xc.parametro === "folga_geratrizes_min_m") { mb.folga = g(xc.valor, null); mb.fonteFolga = wc(xc); }
if (xc.parametro === "desnivel_enterrado_m") { mb.enterrado = g(xc.valor, null); mb.fonteEnterrado = wc(xc); }
});
return mb;
}
function ob(wc, xc, yc) {
return f(Pa.lajes).some(function (zc) { var Ac = g(zc.topo, NaN), Bc = g(zc.espessura, 0); return isFinite(Ac) && Bc > j && wc.x >= Math.min(zc.x0, zc.x1) - j && wc.x <= Math.max(zc.x0, zc.x1) + j && wc.z >= Math.min(zc.z0, zc.z1) - j && wc.z <= Math.max(zc.z0, zc.z1) + j && Ac - Bc >= xc - j && Ac <= yc + j; });
}
function pb(wc, xc) { return Ya.length > 0 && !cb(wc, null) && Na.piso != null && xc < g(Na.piso, i) - j; }
for (var qb = 0; qb < Ta.length; qb++) for (var rb = qb + 1; rb < Ta.length; rb++) {
var sb = Ta[qb], tb = Ta[rb]; if (sb.sistema === tb.sistema && !(U(sb) !== U(tb))) continue;
if (sb.ap && sb.ap === tb.ap) continue;
var ub = Q[sb.sistema] ? sb : (Q[tb.sistema] ? tb : null), vb = ub === sb ? tb : sb;
var wb = K(sb.p1, sb.p2, tb.p1, tb.p2) - sb.r - tb.r;
if (U(sb) || U(tb)) {
var xb = U(sb) ? sb : tb, yb = xb === sb ? tb : sb;
var zb = yb.sistema === "eletrica" || yb.sistema === "bandeja" ? "eletrica_eletroduto_nao_metalico" : (Q[yb.sistema] ? "agua" : (R[yb.sistema] ? "esgoto_pluvial" : (U(yb) ? "gas" : null)));
if (zb) {
if (!lb) { lb = {}; f(Qa.linhas("gas.15526.afastamentos", "critérios: afastamento do gás")).forEach(function (wc) { lb[wc.elemento] = wc; }); }
var Ab = lb[zb], Bb = xb.horiz && yb.horiz && J(xb.p1, xb.p2, yb.p1, yb.p2), Cb = Ab ? g(Bb ? Ab.cruzamento_mm : Ab.paralelo_mm, null) : null;
if (Cb != null && wb < Cb / 1000 - j) ab("interferencia.gas", [xb.id, yb.id], H(xb.p1, xb.p2, 1 / 2), "Gás " + xb.id + " a " + Math.round(Math.max(0, wb) * 1000) + " mm de " + bb(yb) + " (mínimo " + Cb + " mm, " + (Bb ? "cruzamento" : "paralelo") + ").", { fonte: Qa.fonte("gas.15526.afastamentos") || w["interferencia.gas"].fonte });
}
continue;
}
if (!ub || !(R[vb.sistema] || vb.sistema === "eletrica" || vb.sistema === "bandeja")) continue;
if (S[vb.sistema] && ub.horiz && vb.horiz) {
var Db = J(ub.p1, ub.p2, vb.p1, vb.p2);
if (Db) {
var Eb = ub.p1.y + ub.dy * Db.t, Fb = vb.p1.y + vb.dy * Db.s, Gb = { x: ub.p1.x + (ub.p2.x - ub.p1.x) * Db.t, y: Eb, z: ub.p1.z + (ub.p2.z - ub.p1.z) * Db.t };
var Hb = nb(), Ib = (Eb - ub.r) - (Fb + vb.r);
var Jb = Hb.folga != null ? Ib < Hb.folga - j : Eb < Fb - j;
if (Jb && ((Fb - vb.r) - (Eb + ub.r) > Oa.faixaCruzamento + j || ob(Gb, Eb + ub.r, Fb - vb.r))) Jb = false;
if (Jb) ab("interferencia.aguaSobEsgoto", [ub.id, vb.id], Gb, "No cruzamento, a " + bb(ub) + " (eixo a " + m(Eb) + " m, geratriz inferior a " + m(Eb - ub.r) + " m) não passa acima do " + bb(vb) + " (eixo a " + m(Fb) + " m, geratriz superior a " + m(Fb + vb.r) + " m)" + (Hb.folga != null ? "" : " — folga da tabela af2020.cruzamento_esgoto pendente: conferido pelos eixos") + ".", { fonte: Hb.fonteFolga || w["interferencia.aguaSobEsgoto"].fonte });
else if (Hb.enterrado != null && pb(Gb, Math.max(Eb, Fb)) && Ib < Hb.enterrado - j) ab("interferencia.cruzamentoEnterrado", [ub.id, vb.id], Gb, "Cruzamento enterrado fora da edificação: a " + bb(ub) + " passa só " + n(Math.max(0, Ib)) + " cm acima do " + bb(vb) + " (desnível usual " + n(Hb.enterrado) + " cm).", { fonte: Hb.fonteEnterrado || w["interferencia.cruzamentoEnterrado"].fonte });
}
}
var Kb = Oa.afastamento;
if (vb.sistema === "ventilacao") {
var Lb = { x: ub.p2.x - ub.p1.x, y: ub.p2.y - ub.p1.y, z: ub.p2.z - ub.p1.z }, Mb = { x: vb.p2.x - vb.p1.x, y: vb.p2.y - vb.p1.y, z: vb.p2.z - vb.p1.z }, Nb = Math.sqrt(Lb.x * Lb.x + Lb.y * Lb.y + Lb.z * Lb.z), Ob = Math.sqrt(Mb.x * Mb.x + Mb.y * Mb.y + Mb.z * Mb.z);
if (Nb > j && Ob > j && Math.abs(Lb.x * Mb.x + Lb.y * Mb.y + Lb.z * Mb.z) / (Nb * Ob) < Math.SQRT1_2) Kb = Oa.folgaCruzamento;
}
if (ub.sistema === "agua_fria" && vb.sistema === "esgoto" && ub.horiz && A(vb.p1, vb.p2) <= Oa.tocoLouca && Math.min(ub.p1.y, ub.p2.y) - ub.r > Math.max(vb.p1.y, vb.p2.y)) Kb = Oa.folgaCruzamento;
if (wb < Kb - r) ab("interferencia.afastamento", [ub.id, vb.id], H(ub.p1, ub.p2, 1 / 2), "A " + bb(ub) + " está a " + o(Math.max(0, wb), Kb) + " cm " + (vb.sistema === "ventilacao" ? "da " : "do ") + bb(vb) + " (mínimo livre " + n(Kb) + " cm).");
}
var Pb = Wa.map(function (wc) { return Math.atan2(wc.uz, wc.ux); });
function Qb(wc, xc) {
if (!Pb.length) return true;
var yc = Math.atan2(wc.dir.z, wc.dir.x);
return Pb.some(function (zc) { var Ac = Math.abs(((yc - zc) % xc + xc) % xc); return Ac < Oa.tolAngulo || xc - Ac < Oa.tolAngulo; });
}
Ta.forEach(function (wc) {
if (!wc.horiz || !wc.dir || wc.Lh <= Oa.chanfroMax) return;
var xc = Qb(wc, Math.PI / 2);
if (!xc && wc.sistema === "esgoto" && [wc.p1, wc.p2].some(function (Bc) { return f(Na.caixas).concat(f(Na.pecas).filter(function (Cc) { return /inspec/.test(h(Cc.peca)); })).some(function (Cc) { return (Cc.tipo === "caixa_inspecao" || /inspec/.test(h(Cc.peca))) && Math.hypot(g(Bc.x, 0) - g(Cc.x, 0), g(Bc.z, 0) - g(Cc.z, 0)) <= Math.max(g(Cc.r, 0), 0.15) + 0.05; }); })) xc = true;
if (!xc && (T[wc.sistema] || !Qb(wc, Math.PI / 4) || wc.Lh > Oa.diagonalMax))
ab("leitura.diagonal", [wc.id], H(wc.p1, wc.p2, 1 / 2), "O tubo de " + bb(wc) + " corre em diagonal por " + m(wc.Lh) + " m (fora da direção das paredes).");
if (wc.Lh > Oa.compMinLeitura && Ya.length) {
var yc = H(wc.p1, wc.p2, 1 / 2), zc = cb(yc, null);
if (zc && zc.uso !== "molhado") {
var Ac = M(yc, zc.contorno);
Wa.forEach(function (Bc) { var Cc = E(Bc, yc.x, yc.z), Dc = Math.max(0, Math.abs(Cc.u) - Bc.hl), Ec = Math.max(0, Math.abs(Cc.v) - Bc.hw); Ac = Math.min(Ac, Math.sqrt(Dc * Dc + Ec * Ec)); });
if (Ac > Oa.distParede) ab("leitura.atravessaComodo", [wc.id], yc, "O tubo de " + bb(wc) + " cruza " + zc.nome + " a " + m(Ac) + " m da parede mais perto.", { obstaculo: zc.id });
}
}
});
var Rb = {}, Sb = function (wc) { return Math.round(wc.x / Oa.tolNo) + "," + Math.round(wc.y / Oa.tolNo) + "," + Math.round(wc.z / Oa.tolNo); };
function Tb(wc) { var xc = Sb(wc); return Rb[xc] || (Rb[xc] = { k: xc, p: wc, t: [] }); }
Ta.forEach(function (wc) { wc.n1 = Tb(wc.p1); wc.n2 = Tb(wc.p2); wc.n1.t.push(wc); wc.n2.t.push(wc); });
var Ub = [];
f(Na.acessorios).forEach(function (wc) { var xc = wc.centro || wc; if (xc && isFinite(g(xc.x, NaN))) Ub.push({ x: g(xc.x, 0), y: g(xc.y, 0), z: g(xc.z, 0) }); });
f(Na.pecas).forEach(function (wc) { if (wc && isFinite(g(wc.x, NaN))) Ub.push({ x: g(wc.x, 0), y: g(wc.y, 0), z: g(wc.z, 0) }); });
Za.forEach(function (wc) { f(wc.pontos).forEach(function (xc) { Ub.push({ x: g(xc.x, 0), y: g(xc.y, 0), z: g(xc.z, 0) }); }); });
var Vb = f(Na.pecas).map(function (wc) { return wc && wc.hub; }).filter(function (wc) { return wc && isFinite(g(wc.r, NaN)); });
function Wb(wc) { return Vb.some(function (xc) { return Math.hypot(wc.x - g(xc.x, 0), wc.z - g(xc.z, 0)) <= g(xc.r, 0) + j && wc.y <= g(xc.yTop, i) + j && wc.y >= g(xc.yBot, -i) - j; }); }
function Xb(wc) { return Ub.some(function (xc) { return B(wc, xc) <= Oa.tolNo * 3; }) || Wb(wc); }
Object.keys(Rb).forEach(function (wc) {
var xc = Rb[wc]; if (xc.t.length !== 2) return;
var yc = xc.t[0], zc = xc.t[1]; if (yc.sistema !== zc.sistema || yc.dn !== zc.dn || yc.material !== zc.material || Xb(xc.p)) return;
if ((yc.n1 === xc ? yc.ci : yc.cf) || (zc.n1 === xc ? zc.ci : zc.cf)) return;
if ((yc.n1 === xc ? yc.pi : yc.pf) && (zc.n1 === xc ? zc.pi : zc.pf)) return;
var Ac = { x: (yc.p2.x - yc.p1.x) / yc.L, y: yc.dy / yc.L, z: (yc.p2.z - yc.p1.z) / yc.L }, Bc = { x: (zc.p2.x - zc.p1.x) / zc.L, y: zc.dy / zc.L, z: (zc.p2.z - zc.p1.z) / zc.L };
if (Math.abs(Ac.x * Bc.x + Ac.y * Bc.y + Ac.z * Bc.z) < 1 - j * 1000) return;
if (yc.L + zc.L > Oa.barra + j) return;
ab("economia.luva", [yc.id, zc.id], xc.p, "Os trechos " + yc.id + " e " + zc.id + " (" + bb(yc).replace(/ .*$/, "") + ", DN " + yc.dn + ") estão alinhados e emendados sem derivação.", { corrigir: { tipo: "juntar", ids: [yc.id, zc.id], texto: w["economia.luva"].corrigir } });
});
var Yb = {}, Zb = [];
Ta.forEach(function (wc) {
if (Yb[wc.id]) return;
function xc(Hc, Ic) { return Hc.t.length === 2 && Hc.t[0].sistema === Ic && Hc.t[1].sistema === Ic; }
var yc = wc, zc = yc.n1, Ac = 0;
while (xc(zc, yc.sistema) && Ac++ < Ta.length) { var Bc = zc.t[0] === yc ? zc.t[1] : zc.t[0]; if (Bc === wc) break; zc = Bc.n1 === zc ? Bc.n2 : Bc.n1; yc = Bc; }
var Cc = { sistema: wc.sistema, pts: [zc.p], ts: [] }, Dc = yc, Ec = zc; Ac = 0;
while (Dc && !Yb[Dc.id] && Ac++ <= Ta.length) {
Yb[Dc.id] = 1; Cc.ts.push(Dc);
var Fc = Dc.n1 === Ec ? Dc.n2 : Dc.n1; Cc.pts.push(Fc.p);
if (!xc(Fc, Dc.sistema)) break;
var Gc = Fc.t[0] === Dc ? Fc.t[1] : Fc.t[0]; Ec = Fc; Dc = Gc;
}
if (Cc.ts.length) Zb.push(Cc);
});
var _b = [];
Xa.forEach(function (wc) { wc.zonas.forEach(function (xc) { _b.push(xc.caixa); }); });
f(Pa.pilares).forEach(function (wc) { var xc = g(wc.largura, 0); if (xc > 0) _b.push(D(g(wc.x, 0), g(wc.z, 0), xc, g(wc.profundidade, xc), wc.rotY, g(wc.base, -i), g(wc.base, 0) + g(wc.altura, i))); });
f(Pa.vigas).forEach(function (wc) { var xc = C(wc.p1, wc.p2, g(wc.largura, 0), g(wc.topo, 0) - g(wc.altura, 0), g(wc.topo, 0)); if (xc) _b.push(xc); });
f(Pa.familias).forEach(function (wc) { if (isFinite(g(wc.cx, NaN))) _b.push({ cx: wc.cx, cz: wc.cz, ux: wc.ux, uz: wc.uz, hl: wc.hl, hw: wc.hw, y0: g(wc.y0, -i), y1: g(wc.y1, i) }); });
f(Na.pecas).forEach(function (wc) { var xc = g(wc.r, 0); if (xc > 0) _b.push({ cx: g(wc.x, 0), cz: g(wc.z, 0), ux: 1, uz: 0, hl: xc, hw: xc, y0: g(wc.y, 0) - i, y1: g(wc.y, 0) }); });
var $b = null;
function ac(wc, xc, yc, zc, Ac) {
var Bc = $b; $b = null;
if (_b.some(function (Dc) { return G(Dc, wc, xc, yc, 0); })) return false;
if (Ta.some(function (Dc) { return Dc.sistema !== Ac.sistema && K(wc, xc, Dc.p1, Dc.p2) < yc + Dc.r + Oa.folgaEstrutura; })) return false;
if (Bc) {
var Cc = B(wc, xc);
if (Ta.some(function (Dc) {
if (Dc.sistema !== Ac.sistema || Bc[Dc.id]) return false;
var Ec = yc + Dc.r + Oa.folgaEstrutura; if (!(Cc > 2 * Ec)) return false;
var Fc = Ec / Cc, Gc = { x: wc.x + (xc.x - wc.x) * Fc, y: wc.y + (xc.y - wc.y) * Fc, z: wc.z + (xc.z - wc.z) * Fc }, Hc = { x: xc.x - (xc.x - wc.x) * Fc, y: xc.y - (xc.y - wc.y) * Fc, z: xc.z - (xc.z - wc.z) * Fc };
return K(Gc, Hc, Dc.p1, Dc.p2) < Ec;
})) return false;
}
return !Wa.some(function (Dc) { return zc.indexOf(Dc) < 0 && G(Dc, wc, xc, 0, 0); });
}
Zb.forEach(function (wc) {
var xc = wc.pts, yc = wc.ts, zc = wc.sistema;
if (Q[zc]) {
for (var Ac = 0; Ac < yc.length; Ac++) {
var Bc = yc[Ac]; if (!Bc.vert) continue;
var Cc = (xc[Ac + 1].y - xc[Ac].y) > Oa.sobeDesceMin; if (!Cc) continue;
for (var Dc = Ac + 1; Dc < yc.length; Dc++) {
var Ec = yc[Dc]; if (!Ec.vert) { if (!Ec.horiz) break; continue; }
if ((xc[Dc].y - xc[Dc + 1].y) > Oa.sobeDesceMin) {
var Fc = Math.max(xc[Ac].y, xc[Dc + 1].y), Gc = { x: xc[Ac + 1].x, y: Fc, z: xc[Ac + 1].z }, Hc = { x: xc[Dc].x, y: Fc, z: xc[Dc].z };
var Ic = Wa.filter(function (Oc) { return yc.slice(Ac, Dc + 1).some(function (Pc) { return G(Oc, Pc.p1, Pc.p2, 0, 0); }); });
if (ac(Gc, Hc, Bc.r, Ic, Bc)) ab("economia.sobeDesce", yc.slice(Ac, Dc + 1).map(function (Oc) { return Oc.id; }), xc[Dc], "O ramal de água sobe " + m(xc[Ac + 1].y - xc[Ac].y) + " m e desce de novo (" + yc.slice(Ac, Dc + 1).map(function (Oc) { return Oc.id; }).join(", ") + "), sem obstáculo que obrigue.");
}
break;
}
}
}
var Jc = [];
for (var Kc = 0; Kc < yc.length; Kc++) if (yc[Kc].horiz) Jc.push({ a: xc[Kc], b: xc[Kc + 1], t: yc[Kc] }); else Jc.push(null);
var Lc = [];
Jc.forEach(function (Oc) { if (!Oc) { Lc.push(null); return; } Lc.push(Oc); });
var Mc = [], Nc = [];
Lc.forEach(function (Oc) { if (Oc) Nc.push(Oc); else { if (Nc.length) Mc.push(Nc); Nc = []; } });
if (Nc.length) Mc.push(Nc);
Mc.forEach(function (Oc) {
var Pc = [Oc[0].a]; Oc.forEach(function (yd) { Pc.push(yd.b); });
var Qc = Pc.slice(), Rc = true, Sc = 0;
while (Rc && Sc++ < Pc.length) {
Rc = false;
for (var Tc = 1; Tc + 2 < Qc.length; Tc++) {
var Uc = Qc[Tc - 1], Vc = Qc[Tc], Wc = Qc[Tc + 1], Xc = Qc[Tc + 2], Yc = A(Vc, Wc);
if (Yc > Oa.chanfroMax) continue;
var Zc = { x: Vc.x - Uc.x, z: Vc.z - Uc.z }, _c = { x: Xc.x - Wc.x, z: Xc.z - Wc.z }, $c = Math.sqrt(Zc.x * Zc.x + Zc.z * Zc.z), ad = Math.sqrt(_c.x * _c.x + _c.z * _c.z);
if (!($c > j) || !(ad > j) || Math.abs(Zc.x * _c.x + Zc.z * _c.z) / ($c * ad) > Oa.tolAngulo) continue;
var bd = Zc.x * _c.z - Zc.z * _c.x, cd = ((Wc.x - Vc.x) * _c.z - (Wc.z - Vc.z) * _c.x) / bd;
var dd = { x: Vc.x + Zc.x * cd, y: (Vc.y + Wc.y) / 2, z: Vc.z + Zc.z * cd };
Qc.splice(Tc, 2, dd); Rc = true; break;
}
}
for (var ed = 0; ed + 3 < Qc.length; ed++) {
var fd = Qc[ed], gd = Qc[ed + 1], hd = Qc[ed + 2], id = Qc[ed + 3];
var jd = { x: gd.x - fd.x, z: gd.z - fd.z }, kd = { x: hd.x - gd.x, z: hd.z - gd.z }, ld = { x: id.x - hd.x, z: id.z - hd.z };
var md = Math.sqrt(jd.x * jd.x + jd.z * jd.z), nd = Math.sqrt(kd.x * kd.x + kd.z * kd.z), od = Math.sqrt(ld.x * ld.x + ld.z * ld.z);
if (!(md > j && nd > j && od > j) || nd > Oa.desvioMax) continue;
var pd = (jd.x * ld.x + jd.z * ld.z) / (md * od), qd = (jd.x * kd.x + jd.z * kd.z) / (md * nd);
if (pd < 1 - Oa.tolAngulo || Math.abs(qd) > Oa.tolAngulo) continue;
var rd = Qc[ed + 4]; if (!rd) continue;
var sd = { x: rd.x - id.x, z: rd.z - id.z }, td = Math.sqrt(sd.x * sd.x + sd.z * sd.z);
if (!(td > j) || (kd.x * sd.x + kd.z * sd.z) / (nd * td) > -1 + Oa.tolAngulo || Math.abs(td - nd) > Oa.tolNo * 2) continue;
var ud = (gd.y + id.y) / 2, vd = { x: gd.x, y: ud, z: gd.z }, wd = { x: rd.x, y: ud, z: rd.z };
var xd = Wa.filter(function (yd) { return Oc.some(function (zd) { return G(yd, zd.a, zd.b, 0, 0); }); });
$b = {}; Oc.forEach(function (yd) { $b[yd.t.id] = 1; });
if (ac(vd, wd, Oc[0].t.r, xd, Oc[0].t)) ab("economia.zigueZague", Oc.map(function (yd) { return yd.t.id; }), hd, "O tubo de " + bb(Oc[0].t) + " sai " + n(nd) + " cm da linha e volta sem nada no caminho (4 conexões à toa).");
}
});
});
var bc = {}; Ra.forEach(function (wc) { if (wc.regra === "economia.zigueZague") wc.ids.forEach(function (xc) { bc[xc] = 1; }); });
function cc(wc, xc) { return xc.n1 === wc ? xc.n2 : xc.n1; }
function dc(wc, xc) { var yc = cc(wc, xc).p; return { x: yc.x - wc.p.x, z: yc.z - wc.p.z, L: A(yc, wc.p) }; }
Ta.forEach(function (wc) {
if (!wc.horiz || bc[wc.id] || wc.Lh > Oa.desvioMax || wc.Lh <= j) return;
[[wc.n1, wc.n2], [wc.n2, wc.n1]].forEach(function (xc) {
var yc = xc[0], zc = xc[1], Ac = dc(yc, wc);
yc.t.forEach(function (Bc) {
if (Bc === wc || Bc.sistema !== wc.sistema || !Bc.horiz) return;
var Cc = dc(yc, Bc); if (Math.abs(Cc.x * Ac.x + Cc.z * Ac.z) / (Cc.L * Ac.L) > Oa.tolAngulo) return;
var Dc = { x: -Cc.x / Cc.L, z: -Cc.z / Cc.L };
zc.t.forEach(function (Ec) {
if (Ec === wc || Ec.sistema !== wc.sistema || !Ec.horiz) return;
var Fc = dc(zc, Ec); if ((Fc.x * Dc.x + Fc.z * Dc.z) / Fc.L < 1 - Oa.tolAngulo) return;
var Gc = cc(zc, Ec);
Gc.t.forEach(function (Hc) {
if (Hc === Ec || Hc.sistema !== wc.sistema || !Hc.horiz) return;
var Ic = dc(Gc, Hc); if ((Ic.x * Ac.x + Ic.z * Ac.z) / (Ic.L * Ac.L) > -1 + Oa.tolAngulo || Math.abs(Ic.L - Ac.L) > Oa.tolNo * 2) return;
var Jc = cc(Gc, Hc), Kc = (yc.p.y + Jc.p.y) / 2, Lc = { x: yc.p.x, y: Kc, z: yc.p.z }, Mc = { x: Jc.p.x, y: Kc, z: Jc.p.z };
var Nc = Wa.filter(function (Oc) { return [wc, Ec, Hc].some(function (Pc) { return G(Oc, Pc.p1, Pc.p2, 0, 0); }); });
$b = {}; $b[wc.id] = 1; $b[Ec.id] = 1; $b[Hc.id] = 1;
if (ac(Lc, Mc, wc.r, Nc, wc)) ab("economia.zigueZague", [wc.id, Ec.id, Hc.id], zc.p, "O tubo de " + bb(wc) + " sai " + n(Ac.L) + " cm da linha e volta (" + [wc.id, Ec.id, Hc.id].join(", ") + ") sem nada no caminho (4 conexões à toa).");
});
});
});
});
});
(function () {
var wc = b("HidTransp", "./biminsttransp.js"); if (!wc) return;
var xc = e(), yc = xc && xc._int && xc._int.parametros ? g(xc._int.parametros({}).margemNo, 0.08) : 0.08;
function zc(Bc) { return Bc.t.length === 2 && !Xb(Bc.p); }
function Ac(Bc) { return Bc.sistema === "agua_fria" && Bc.material === wc.MATERIAL && Bc.horiz && !Bc.vert; }
Ta.forEach(function (Bc) {
if (!Ac(Bc) || Bc.Lh > Oa.desvioMax || Bc.Lh <= j || !wc.regra(Bc.dn)) return;
[[Bc.n1, Bc.n2], [Bc.n2, Bc.n1]].forEach(function (Cc) {
var Dc = Cc[0], Ec = Cc[1], Fc = dc(Dc, Bc);
if (!zc(Dc) || !zc(Ec)) return;
Dc.t.forEach(function (Gc) {
if (Gc === Bc || !Ac(Gc) || Gc.dn !== Bc.dn) return;
var Hc = dc(Dc, Gc); if (Math.abs(Hc.x * Fc.x + Hc.z * Fc.z) / (Hc.L * Fc.L) > Oa.tolAngulo) return;
var Ic = { x: -Hc.x / Hc.L, z: -Hc.z / Hc.L };
Ec.t.forEach(function (Jc) {
if (Jc === Bc || !Ac(Jc) || Jc.dn !== Bc.dn) return;
var Kc = dc(Ec, Jc); if ((Kc.x * Ic.x + Kc.z * Ic.z) / Kc.L < 1 - Oa.tolAngulo) return;
var Lc = cc(Ec, Jc); if (!zc(Lc)) return;
Lc.t.forEach(function (Mc) {
if (Mc === Jc || !Ac(Mc) || Mc.dn !== Bc.dn) return;
var Nc = dc(Lc, Mc); if ((Nc.x * Fc.x + Nc.z * Fc.z) / (Nc.L * Fc.L) > -1 + Oa.tolAngulo || Math.abs(Nc.L - Fc.L) > Oa.tolNo * 2) return;
var Oc = cc(Lc, Mc); if (!zc(Oc)) return;
var Pc = Oc.t.filter(function (Zc) { return Zc !== Mc; })[0]; if (!Pc || !Ac(Pc) || Pc.dn !== Bc.dn) return;
var Qc = dc(Oc, Pc); if ((Qc.x * Ic.x + Qc.z * Ic.z) / Qc.L < 1 - Oa.tolAngulo) return;
if (Math.abs(Dc.p.y - Oc.p.y) > Oa.tolNo / 4 || Math.abs(Dc.p.y - Ec.p.y) > Oa.tolNo / 4) return;
var Rc = (Oc.p.x - Dc.p.x) * Ic.x + (Oc.p.z - Dc.p.z) * Ic.z, Sc = {}; [Gc, Bc, Jc, Mc, Pc].forEach(function (Zc) { Sc[Zc.id] = 1; });
var Tc = Ta.filter(function (Zc) {
if (Sc[Zc.id] || !Zc.vert || !Q[Zc.sistema]) return false;
var _c = Zc.p1.x - Dc.p.x, $c = Zc.p1.z - Dc.p.z, ad = _c * Ic.x + $c * Ic.z, bd = Math.abs(-_c * Ic.z + $c * Ic.x);
return bd <= Oa.tolNo / 4 && ad > yc / 2 && ad < Rc - yc / 2 && Dc.p.y >= Math.min(Zc.p1.y, Zc.p2.y) - Oa.tolNo / 4 && Dc.p.y <= Math.max(Zc.p1.y, Zc.p2.y) + Oa.tolNo / 4;
})[0];
if (!Tc) return;
var Uc = { x: Tc.p1.x, y: Dc.p.y, z: Tc.p1.z }, Vc = cc(Dc, Gc).p, Wc = cc(Oc, Pc).p;
var Xc = wc.avaliar({ sistema: "agua_fria", material: wc.MATERIAL, dn: Bc.dn, cruzadoSistema: Tc.sistema, cruzadoDn: Math.round(Tc.de * 1000), cos: 0, dy: 0,
retaAntes: A(Uc, Vc), retaDepois: A(Uc, Wc), margem: yc });
if (!Xc.ok) {
ab("economia.desvioCruzamento", [Gc.id, Bc.id, Jc.id, Mc.id, Pc.id], Ec.p, "Desvio de cruzamento com 4 conexões extras: o tubo de " + bb(Bc) + " sai " + n(Fc.L) + " cm da linha para passar a subida/descida " + Tc.id + " e volta (" + [Bc.id, Jc.id, Mc.id].join(", ") + "); a curva de transposição não serve aqui (" + Xc.motivo + ").", { corrigir: { tipo: "refazer", ids: [Gc.id, Bc.id, Jc.id, Mc.id, Pc.id].map(String), texto: w["economia.desvioCruzamento"].corrigir } });
return;
}
var Yc = { x: Fc.x / Fc.L, z: Fc.z / Fc.L };
ab("economia.desvioTransposicao", [Gc.id, Bc.id, Jc.id, Mc.id, Pc.id], Ec.p, "O tubo de " + bb(Bc) + " sai " + n(Fc.L) + " cm da linha para passar a subida/descida " + Tc.id + " e volta (" + [Bc.id, Jc.id, Mc.id].join(", ") + ", 4 joelhos): uma curva de transposição DN " + Bc.dn + " resolve com 1 peça.",
{ corrigir: { tipo: "transposicao", ids: [Gc.id, Bc.id, Jc.id, Mc.id, Pc.id], vertical: Tc.id, x: l(Uc.x), y: l(Uc.y), z: l(Uc.z), lado: { x: l(Yc.x), z: l(Yc.z) }, nA: { x: Dc.p.x, y: Dc.p.y, z: Dc.p.z }, nE: { x: Oc.p.x, y: Oc.p.y, z: Oc.p.z }, texto: w["economia.desvioTransposicao"].corrigir } });
});
});
});
});
});
})();
var ec = Xa.filter(function (wc) { return h(wc.a.tipo) !== "janela"; });
f(Na.acessorios).forEach(function (wc) {
if (!/registro|valvula_bloqueio/.test(h(wc.acessorio || wc.tipo))) return;
var xc = wc.centro || wc, yc = { x: g(xc.x, NaN), y: g(xc.y, NaN), z: g(xc.z, NaN) }; if (![yc.x, yc.y, yc.z].every(isFinite)) return;
var zc = Wa.filter(function (Ec) { var Fc = E(Ec, yc.x, yc.z); return Math.abs(Fc.u) <= Ec.hl + Oa.tolNo && Math.abs(Fc.v) <= Ec.hw + Oa.tolNo && yc.y >= Ec.y0 - Oa.alturaSoleira - j && yc.y <= Ec.y1 + j; });
var Ac = zc.filter(function (Ec) { return yc.y >= Ec.y0 - j; }).sort(function (Ec, Fc) { return Fc.y0 - Ec.y0; })[0] || zc.sort(function (Ec, Fc) { return Ec.y0 - Fc.y0; })[0];
var Bc = cb(yc, yc.y) || Ya.filter(function (Ec) { return M(yc, Ec.contorno) <= Oa.faceAmbiente * 2 && yc.y >= Ec.base - Oa.alturaSoleira && yc.y <= Ec.topo; }).sort(function (Ec, Fc) { return M(yc, Ec.contorno) - M(yc, Fc.contorno); })[0];
var Cc = Ac ? Ac.base : (Bc ? Bc.base : g(Na.piso, null));
if (Cc != null) {
var Dc = yc.y - Cc;
if (Dc < Oa.registroMin - j || Dc > Oa.registroMax + j) ab("registro.inacessivel", [wc.trecho, wc.id], yc, "O registro " + wc.id + " ficou a " + m(Dc) + " m do piso (" + (Dc < Oa.registroMin ? "no piso/enchimento" : "acima do alcance, no forro") + "); a faixa de uso é de " + m(Oa.registroMin) + " a " + m(Oa.registroMax) + " m.", { corrigir: { tipo: "refazer", ids: [wc.trecho, wc.id].filter(Boolean).map(String), texto: w["registro.inacessivel"].corrigir } });
}
ec.forEach(function (Ec) {
var Fc = Ec.a, Gc = Fc.folha, Hc = Fc.lado, Ic = Fc.dobradica, Jc = g(Fc.largura, 0) || A(Fc.p1, Fc.p2);
var Kc = g(Fc.y0, 0), Lc = g(Fc.y1, Kc);
if (yc.y < Kc - j || yc.y > Lc + j) return;
var Mc;
if (Gc && Hc && Ic) {
var Nc = g(Fc.espessura, 0);
Mc = C({ x: Ic.x + Hc.x * Nc / 2, z: Ic.z + Hc.z * Nc / 2 }, { x: Ic.x + Gc.x * Jc + Hc.x * Nc / 2, z: Ic.z + Gc.z * Jc + Hc.z * Nc / 2 }, Nc + Oa.faceAmbiente * 2, Kc, Lc);
} else {
var Oc = C(Fc.p1, Fc.p2, g(Fc.espessura, 0) + Oa.faceAmbiente * 2, Kc, Lc); if (!Oc) return;
Mc = { cx: Oc.cx, cz: Oc.cz, ux: Oc.ux, uz: Oc.uz, hl: Oc.hl + Jc, hw: Oc.hw, y0: Kc, y1: Lc };
}
if (!Mc) return;
var Pc = C(Fc.p1, Fc.p2, g(Fc.espessura, 0) + Oa.faceAmbiente * 2, Kc, Lc);
var Qc = E(Mc, yc.x, yc.z), Rc = Math.abs(Qc.u) <= Mc.hl + j && Math.abs(Qc.v) <= Mc.hw + j;
if (Pc) { var Sc = E(Pc, yc.x, yc.z); if (Math.abs(Sc.u) <= Pc.hl && Math.abs(Sc.v) <= Pc.hw) Rc = false; }
if (Rc) ab("registro.atrasPorta", [wc.trecho, wc.id], yc, "O registro " + wc.id + " fica no giro da porta " + Fc.id + (Gc ? "" : " (lado da dobradiça não informado: estimado pelos dois lados)") + ".", { obstaculo: Fc.id, corrigir: { tipo: "refazer", ids: [wc.trecho, wc.id].filter(Boolean).map(String), texto: w["registro.atrasPorta"].corrigir } });
});
});
f(Na.caixas).forEach(function (wc) {
var xc = { x: g(wc.x, NaN), y: g(wc.y, NaN), z: g(wc.z, NaN) }; if (![xc.x, xc.z].every(isFinite)) return;
var yc = Ya.filter(function (zc) { return L(xc, zc.contorno) && (!isFinite(xc.y) || (xc.y >= zc.base - Oa.alturaSoleira * 4 && xc.y <= zc.topo)); })[0];
if (yc) ab("implantacao.caixaDentro", [wc.id], xc, "A " + (wc.tipo === "caixa_gordura" ? "caixa de gordura " : "caixa de inspeção ") + wc.id + " está dentro de " + yc.nome + ".", { obstaculo: yc.id, corrigir: { tipo: "refazer", ids: [String(wc.id)], texto: w["implantacao.caixaDentro"].corrigir } });
});
f(Pa.divisas).forEach(function (wc) {
var xc = f(wc && wc.contorno).map(function (Ac) { return { x: g(Ac.x, NaN), z: g(Ac.z, NaN) }; }).filter(function (Ac) { return isFinite(Ac.x) && isFinite(Ac.z); });
if (xc.length < 3) return;
var yc = Math.max(Oa.tolNo * 2, 0.05);
function zc(Ac) { return L(Ac, xc) || xc.some(function (Bc, Cc) { return I(Ac, Bc, xc[(Cc + 1) % xc.length]).d <= yc; }); }
f(Na.trechos).forEach(function (Ac) {
[["p1", "p1"], ["p2", "p2"]].forEach(function (Bc) {
var Cc = Ac[Bc[0]]; if (!Cc || !isFinite(g(Cc.x, NaN)) || !isFinite(g(Cc.z, NaN)) || Ac.continua === Bc[1]) return;
if (!zc({ x: Cc.x, z: Cc.z })) ab("implantacao.foraDoLote", [Ac.id], Cc, "O tubo " + Ac.id + " (" + Ac.sistema + ") termina fora do lote em (" + m(Cc.x) + "; " + m(Cc.z) + ").", { corrigir: { tipo: "refazer", ids: [String(Ac.id)], texto: w["implantacao.foraDoLote"].corrigir } });
});
});
f(Na.pecas).concat(f(Na.caixas)).forEach(function (Ac) { var Bc = { x: g(Ac.x, NaN), z: g(Ac.z, NaN) }; if (!isFinite(Bc.x) || !isFinite(Bc.z)) return;
if (!zc(Bc)) ab("implantacao.foraDoLote", [Ac.id], { x: Bc.x, y: g(Ac.y, 0), z: Bc.z }, "A peça " + Ac.id + " fica fora do lote em (" + m(Bc.x) + "; " + m(Bc.z) + ").", { corrigir: { tipo: "refazer", ids: [String(Ac.id)], texto: w["implantacao.foraDoLote"].corrigir } }); });
});
var fc = Qa.valor("es8160.inspecao", { parametro: "bacia_cg_cs_ate_inspecao_max" }, "valor", "critérios: inspeção"), gc = Qa.valor("es8160.inspecao", { parametro: "entre_dispositivos_max" }, "valor", "critérios: inspeção");
var hc = [];
f(Na.caixas).forEach(function (wc) { if (wc.tipo === "caixa_inspecao" || wc.tipo === "poco_visita") hc.push({ x: g(wc.x, 0), z: g(wc.z, 0), r: g(wc.r, 0) }); });
f(Na.pecas).forEach(function (wc) { if (wc.peca === "caixa_inspecao" || wc.peca === "inspecao" || /inspec/.test(h(wc.peca))) hc.push({ x: g(wc.x, 0), z: g(wc.z, 0), r: g(wc.r, 0) }); });
if (fc != null && gc != null) {
var ic = Ta.filter(function (wc) { return wc.sistema === "esgoto"; });
var jc = function (wc) { return hc.some(function (xc) { return A(wc.p, xc) <= xc.r + Oa.tolNo * 5; }); };
var kc = [];
Za.forEach(function (wc) { if (!/bacia/.test(h(wc.aparelho))) return; f(wc.pontos).forEach(function (xc) { if (xc.sistema === "esgoto") kc.push({ p: xc, lim: fc, nome: "bacia " + wc.id }); }); });
f(Na.pecas).forEach(function (wc) { if (wc.peca === "caixa_sifonada") kc.push({ p: wc, lim: fc, nome: "caixa sifonada " + wc.id }); });
f(Na.caixas).forEach(function (wc) { if (wc.tipo === "caixa_gordura") kc.push({ p: wc, lim: fc, nome: "caixa de gordura " + wc.id }); else if (wc.tipo === "caixa_inspecao") kc.push({ p: wc, lim: gc, nome: "caixa de inspeção " + wc.id, deInsp: true }); });
kc.forEach(function (wc) {
var xc = null, yc = Oa.tolNo * 30;
Object.keys(Rb).forEach(function (Gc) { var Hc = Rb[Gc]; if (!Hc.t.some(function (Jc) { return Jc.sistema === "esgoto"; })) return; var Ic = A(Hc.p, wc.p); if (Ic < yc) { yc = Ic; xc = Hc; } });
if (!xc) return;
var zc = {}, Ac = [{ n: xc, d: 0 }], Bc = null, Cc = 0, Dc = {}; zc[xc.k] = 0;
while (Ac.length) {
Ac.sort(function (Gc, Hc) { return Gc.d - Hc.d; }); var Ec = Ac.shift(); if (Ec.d > zc[Ec.n.k] + j) continue;
if (Ec.n !== xc && jc(Ec.n) && !(wc.deInsp && A(Ec.n.p, wc.p) <= Oa.tolNo * 30)) { Bc = Ec; break; }
Cc = Math.max(Cc, Ec.d);
ic.forEach(function (Gc) {
if (Gc.n1 !== Ec.n) return;
if (Gc.vert && Gc.L > Oa.compMinLeitura) return;
var Hc = Ec.d + Gc.L; if (zc[Gc.n2.k] == null || Hc < zc[Gc.n2.k] - j) { zc[Gc.n2.k] = Hc; Dc[Gc.n2.k] = (Dc[Ec.n.k] || []).concat([Gc.id]); Ac.push({ n: Gc.n2, d: Hc }); }
});
}
var Fc = Qa.fonte("es8160.inspecao") || w["manutencao.inspecao"].fonte;
if (Bc && Bc.d > wc.lim + j) ab("manutencao.inspecao", Dc[Bc.n.k] || [], Bc.n.p, "Da " + wc.nome + " até a próxima inspeção são " + m(Bc.d) + " m pela rede (máximo " + m(wc.lim) + " m).", { fonte: Fc });
else if (!Bc && Cc > wc.lim + j) ab("manutencao.inspecao", Object.keys(Dc).reduce(function (Gc, Hc) { return Dc[Hc].length > Gc.length ? Dc[Hc] : Gc; }, []), wc.p, "Da " + wc.nome + " a rede corre " + m(Cc) + " m sem dispositivo de inspeção (máximo " + m(wc.lim) + " m).", { fonte: Fc });
});
}
var lc = Qa.valor("es8160.terminal_ventilacao", { parametro: "afastamento_janela_min" }, "valor", "critérios: terminal de ventilação"), mc = Qa.valor("es8160.terminal_ventilacao", { parametro: "acima_verga_alternativa" }, "valor", "critérios: terminal de ventilação");
if (lc != null && mc != null) {
var nc = [];
Ta.forEach(function (wc) { if (wc.sistema !== "ventilacao" || !wc.vert) return; var xc = wc.p1.y > wc.p2.y ? wc.n1 : wc.n2; if (xc.t.length === 1) nc.push({ p: xc.p, t: wc }); });
f(Na.pecas).forEach(function (wc) {
if (wc.peca !== "terminal_ventilacao") return;
var xc = { x: g(wc.x, 0), y: g(wc.y, 0), z: g(wc.z, 0) };
nc = nc.filter(function (yc) { return B(yc.p, xc) > Oa.compMinLeitura / 2; });
nc.push({ p: xc, t: null, id: wc.id });
});
nc.forEach(function (wc) {
Xa.forEach(function (xc) {
if (h(xc.a.tipo) !== "janela") return;
var yc = I(wc.p, xc.a.p1, xc.a.p2).d, zc = g(xc.a.y1, 0);
if (yc < lc - j && wc.p.y < zc + mc - j) ab("ventilacao.terminalJanela", [wc.t ? wc.t.id : wc.id], wc.p, "O terminal de ventilação está a " + m(yc) + " m da janela " + xc.a.id + " e só " + m(wc.p.y - zc) + " m acima da verga (pede " + m(lc) + " m de afastamento ou " + m(mc) + " m acima da verga).", { obstaculo: xc.a.id, fonte: Qa.fonte("es8160.terminal_ventilacao") || w["ventilacao.terminalJanela"].fonte });
});
});
}
if (Za.length) Ra.forEach(function (wc) {
var xc = {}, yc = wc.ids.filter(function (Cc) { return Ua[Cc]; }).map(function (Cc) { return Ua[Cc]; }), zc = {}, Ac = [];
while (yc.length) {
var Bc = yc.shift(); if (zc[Bc.id]) continue; zc[Bc.id] = 1;
[Bc.n1, Bc.n2].forEach(function (Cc) { Cc.t.forEach(function (Dc) { if (!zc[Dc.id] && Dc.sistema === Bc.sistema) yc.push(Dc); }); xc[Cc.k] = Cc; });
}
Za.forEach(function (Cc) { if (f(Cc.pontos).some(function (Dc) { return Object.keys(xc).some(function (Ec) { return B(xc[Ec].p, { x: g(Dc.x, 0), y: g(Dc.y, 0), z: g(Dc.z, 0) }) <= Oa.tolNo * 30; }); }) && Ac.indexOf(String(Cc.id)) < 0) Ac.push(String(Cc.id)); });
if (wc.corrigir && Ac.length) wc.corrigir.aparelhos = Ac;
});
f(Na.corpos).forEach(function (wc) {
var xc = g(wc.base, NaN); if (!isFinite(xc)) return;
var yc = f(Pa.lajes).filter(function (Dc) {
var Ec = g(Dc.topo, NaN), Fc = g(Dc.espessura, 0); if (!isFinite(Ec) || !(Fc > Oa.cobrimentoParede * 4)) return false;
if (Dc.tipoPiso === "contrapiso") return false;
return wc.x >= Math.min(Dc.x0, Dc.x1) - j && wc.x <= Math.max(Dc.x0, Dc.x1) + j && wc.z >= Math.min(Dc.z0, Dc.z1) - j && wc.z <= Math.max(Dc.z0, Dc.z1) + j && Ec <= g(wc.y, 0) + j && Ec - Fc < g(wc.y, 0);
}).sort(function (Dc, Ec) { return g(Ec.topo, 0) - g(Dc.topo, 0); })[0];
if (!yc || !(g(yc.topo, 0) - xc > r)) return;
var zc = g(yc.topo, 0) - g(yc.espessura, 0), Ac = [];
Ta.forEach(function (Dc) { if (!/^(esgoto|pluvial)/.test(h(Dc.sistema))) return; [Dc.p1, Dc.p2].forEach(function (Ec) { if (A(Ec, wc) <= q && Ec.y <= g(wc.y, 0) + j && Ec.y >= xc - q) Ac.push(Ec.y + g(Dc.r, 0)); }); });
if (Ac.length && Math.max.apply(null, Ac) <= zc + j) {
ab("estrutura.laje", [wc.id], { x: wc.x, y: g(yc.topo, 0), z: wc.z }, "O corpo da " + (wc.peca === "caixa_sifonada" ? "caixa sifonada" : "ralo") + " " + wc.id + " atravessa a laje " + yc.id + " em (" + m(wc.x) + "; " + m(wc.z) + "), com o ramal no forro de baixo: preveja o furo na fôrma.", { obstaculo: yc.id, corrigir: { tipo: "rt", ids: [wc.id], texto: w["estrutura.laje"].corrigir } });
return;
}
wc.troca = f(wc.alternativas).filter(function (Dc) { return g(Dc.base, -i) >= g(yc.topo, 0) + r; })[0] || null;
var Bc = g(yc.topo, 0) - xc, Cc = wc.peca === "caixa_sifonada" ? "caixa sifonada" : "ralo";
ab("caixa.laje", [wc.id], { x: wc.x, y: xc, z: wc.z }, "O corpo da " + Cc + " " + wc.id + " desce até a cota da tubulação (fundo a " + m(xc) + " m) e entra " + n(Bc) + " cm na laje " + yc.id + " (topo a " + m(g(yc.topo, 0)) + " m): o rebaixo é raso para esta peça" + (wc.troca ? "; a " + wc.troca.rotulo + " (saída mais baixa no corpo) cabe" : "") + ".",
{ obstaculo: yc.id, corrigir: wc.troca ? { tipo: "ops", ids: [wc.id], ops: [{ op: "instAlterar", id: wc.id, dn: wc.troca.dn }], texto: "trocar pela " + wc.troca.rotulo } : { tipo: "rt", ids: [wc.id], texto: w["caixa.laje"].corrigir } });
});
f(Na.nichos).forEach(function (wc) { ab("hid.nicho", [wc.id], wc.ponto, wc.texto, { corrigir: { tipo: "rt", ids: [String(wc.id)], texto: w["hid.nicho"].corrigir } }); });
f(Na.semMisturador).forEach(function (wc) { ab("agua.misturador", [wc.famInst], wc.ponto, "O ponto " + wc.famInst + " recebe água fria e água quente e não tem misturador: a água quente termina na parede sem se juntar com a fria.", { corrigir: { tipo: "misturador", ids: [wc.famInst], famInst: wc.famInst, texto: w["agua.misturador"].corrigir } }); });
f(Na.cruzamentosAgua).forEach(function (wc) {
var xc = "O tubo " + wc.a + " (" + (wc.sisA === "agua_quente" ? "água quente" : "água fria") + ", DN " + wc.dnA + ") e o " + wc.b + " (" + (wc.sisB === "agua_quente" ? "água quente" : "água fria") + ", DN " + wc.dnB + ") ocupam o mesmo lugar por " + Math.round(-wc.folga * 1000) + " mm" + (wc.sobreposto ? ": correm um em cima do outro ou um termina ali." : " no cruzamento, sem curva de transposição.");
ab("interferencia.cruzamentoAgua", [wc.a, wc.b], wc.P, xc, { corrigir: wc.sobreposto ? { tipo: "rt", ids: [wc.a, wc.b], texto: "Levar um dos dois tubos para outra profundidade ou altura" } : { tipo: "cruzamento", ids: [wc.a, wc.b], par: wc, texto: w["interferencia.cruzamentoAgua"].corrigir } });
});
var oc = { dura: 0, alerta: 0, sugestao: 0 }, pc = 0, qc = 0;
Ra.forEach(function (wc) { oc[wc.gravidade]++; var xc = w[wc.regra].custo || 0; pc += xc; if (w[wc.regra].motor !== false) qc += xc; });
var rc = Math.max(0, 100 - oc.dura * t.dura - oc.alerta * t.alerta - oc.sugestao * t.sugestao);
if (oc.dura) rc = Math.min(rc, t.tetoComDura);
var sc = u.filter(function (wc) { return rc >= wc[0]; })[0][1];
var tc = { dura: 0, alerta: 0, sugestao: 0 };
f(Na.gas && Na.gas.achados).forEach(function (wc) {
var xc = f(wc.elementos).map(String); if (!$a(xc)) return;
var yc = wc.gravidade === "erro" ? "dura" : (wc.gravidade === "aviso" ? "sugestao" : "alerta");
Ra.push({ id: "gas13103#" + (Ra.length + 1), regra: "gas13103", gravidade: yc, titulo: wc.titulo || w.gas13103.titulo, texto: wc.texto, porque: w.gas13103.porque, fonte: wc.fonte || w.gas13103.fonte, ids: xc, obstaculo: null,
ponto: wc.ponto ? { x: l(wc.ponto.x), y: wc.ponto.y == null ? null : l(wc.ponto.y), z: l(wc.ponto.z) } : null, gas: true, item: wc.item || "",
corrigir: wc.corrigir && f(wc.corrigir.ops).length ? { tipo: "ops", ops: wc.corrigir.ops, texto: wc.corrigir.texto } : null });
tc[yc]++;
});
oc.gas = tc;
oc.canto90 = 0;
f(Na.cantos90).forEach(function (wc) {
var xc = f(wc.ids).map(String); if (!$a(xc)) return;
Ra.push({ id: "esgoto.canto90#" + (Ra.length + 1), regra: "esgoto.canto90", gravidade: w["esgoto.canto90"].gravidade, titulo: w["esgoto.canto90"].titulo, texto: wc.texto, porque: w["esgoto.canto90"].porque, fonte: w["esgoto.canto90"].fonte, ids: xc, obstaculo: null,
ponto: { x: l(wc.ponto.x), y: l(wc.ponto.y), z: l(wc.ponto.z) }, corrigir: { tipo: "caixa90", ids: xc.slice(), texto: w["esgoto.canto90"].corrigir } });
oc.canto90++;
});
var uc = { dura: 0, alerta: 1, sugestao: 2 }, vc = Object.keys(w);
Ra.sort(function (wc, xc) { return uc[wc.gravidade] - uc[xc.gravidade] || vc.indexOf(wc.regra) - vc.indexOf(xc.regra); });
return { versao: 1, apontamentos: Ra, nota: rc, conceito: sc, contagem: oc, custo: l(pc), custoMotor: l(qc), trechos: Ta.length, pendencias: Qa.pendencias() };
}
var ba = { "hid-caixa-inspecao": "caixa_inspecao", "hid-caixa-gordura": "caixa_gordura" };
function ca(Na, Oa, Pa) {
Pa = Pa || {};
var Qa = c(), Ra = e(), Sa = b("HidAF", "./hidaf.js"), Ta = (Na && Na.instalacoes) || {};
var Ua = Ra && Ra.obstaculosDoBim ? Ra.obstaculosDoBim(Na, Oa, Pa.leve ? { leve: true } : null) : {};
if (!f(Ua.ambientes).length) Ua.ambientes = f(Na && Na.ambientes).map(function (ob) { var pb = ob && ob.calc; return pb && f(pb.contorno).length >= 3 ? { id: ob.id, nome: h(ob.nome) || String(ob.id), contorno: pb.contorno, base: g(pb.base, 0), topo: g(pb.topo, i) } : null; }).filter(Boolean);
var Va = {}, Wa = [];
if (Qa && typeof Oa === "function") { try { Qa.conectoresDoEstado(Na, Oa).forEach(function (ob) { if (!Va[ob.famInst]) { Va[ob.famInst] = []; Wa.push(ob.famInst); } Va[ob.famInst].push({ sistema: ob.sistema, x: ob.x, y: ob.y, z: ob.z }); }); } catch (ob) {} }
var Xa = {}; f(Na && Na.familias).forEach(function (ob) { Xa[ob.id] = ob; });
var Ya = Wa.filter(function (ob) { return !ba[(Xa[ob] || {}).famId]; }).map(function (ob) { var pb = Xa[ob] || {}; return { id: String(ob), famId: pb.famId, aparelho: Sa && Sa.aparelhoDaFamilia ? Sa.aparelhoDaFamilia(pb.famId) : null, pontos: Va[ob] }; });
if (Pa.leve) return { trechos: [], acessorios: [], pecas: [], caixas: [], aparelhos: Ya, obstaculos: Ua, ambientes: [], escopo: null, parametros: Pa.parametros || {}, piso: Pa.piso, gas: null, corpos: [], aparentes: [] };
var Za = f(Na && Na.familias).filter(function (ob) { return ba[ob.famId]; }).map(function (ob) { return { id: String(ob.id), tipo: ba[ob.famId], x: ob.x, y: ob.y, z: ob.z, r: 0 }; });
var _a = f(Ta.pecas).map(function (ob) { var pb = Qa && Qa.PECAS ? Qa.PECAS[ob.peca] : null; return { id: String(ob.id), peca: ob.peca, sistema: ob.sistema, x: ob.x, y: ob.y, z: ob.z, r: pb ? g(pb.r, 0) : 0, hub: ob.hub || null }; });
_a.filter(function (ob) { return ob.peca === "caixa_inspecao"; }).forEach(function (ob) { Za.push({ id: ob.id, tipo: "caixa_inspecao", x: ob.x, y: ob.y, z: ob.z, r: ob.r }); });
var $a = f(Ta.trechos).map(function (ob) { return { id: ob.id, sistema: ob.sistema, dn: ob.dn, material: ob.material, fluido: ob.fluido, p1: ob.p1, p2: ob.p2, passantes: ob.passantes, continua: ob.continua, partidoIni: ob.partidoIni, partidoFim: ob.partidoFim, pecaIni: ob.pecaIni, pecaFim: ob.pecaFim }; });
var ab = f(Ta.acessorios).map(function (ob) { return { id: ob.id, acessorio: ob.acessorio, sistema: ob.sistema, trecho: ob.trecho, centro: ob.centro }; });
var bb = b("HidGas", "./hidgas.js"), cb = null;
if (bb && typeof Oa === "function") { try { cb = bb.conferir({ estado: Na, avaliarFam: Oa }); } catch (ob) { cb = null; } }
var db = [], eb = b("HidGeo", "./biminstgeo.js");
if (Qa && typeof Oa === "function") { try { Qa.rede(Na, Oa).pecas.forEach(function (ob) {
if (!ob.corpo) return;
var pb = eb && eb.cotasPeca ? eb.cotasPeca(ob) : null, qb = [];
if (pb && pb.hS != null && Qa.PECAS[ob.peca]) Qa.PECAS[ob.peca].dns.forEach(function (rb) { if (String(rb) === String(ob.dn)) return; var sb = eb.cotasPeca({ peca: ob.peca, dn: rb }); if (sb && sb.hS != null && sb.dnS === pb.dnS && sb.hS < pb.hS) qb.push({ dn: String(rb), rotulo: Qa.PECAS[ob.peca].nome.toLowerCase() + " " + rb, base: l(g(ob.corpo.base, 0) + (pb.hS - sb.hS) / 1000) }); });
db.push({ id: String(ob.id), peca: ob.peca, x: ob.x, y: ob.y, z: ob.z, base: ob.corpo.base, prolongador: ob.corpo.prolongador, alternativas: qb.sort(function (rb, sb) { return sb.base - rb.base; }) });
}); } catch (ob) { db = []; } }
var fb = b("HidEmbutido", "./biminstembutido.js"), gb = [];
if (fb && fb.aparentes && typeof Oa === "function") { try { gb = fb.aparentes(Na, Oa); } catch (ob) { gb = []; } }
var hb = [], ib = b("HidHidrometro", "./hidhidrometro.js");
if (ib && ib.validarNicho && typeof Oa === "function") f(Na && Na.familias).forEach(function (ob) {
if (!ob || ob.famId !== ib.FAM_ID) return;
try { var pb = Oa(ob.famId, ob.tipoId, ob.inst), qb = pb && pb.ok ? ib.validarNicho(pb) : null; if (qb) hb.push({ id: ob.id, ponto: { x: g(ob.x, 0), y: g(ob.y, 0), z: g(ob.z, 0) }, texto: "Hidrômetro " + ob.id + ": " + qb }); } catch (rb) {}
});
var jb = b("HidMistura", "./hidmistura.js"), kb = [], lb = [];
if (jb && typeof Oa === "function") {
try { kb = jb.precisa(Na, Oa).filter(function (ob) { return !ob.montado && ob.comAF && ob.comAQ; }); } catch (ob) { kb = []; }
try { lb = jb.cruzamentos(Na); } catch (ob) { lb = []; }
}
var mb = b("HidCaixa90", "./hidcaixa90.js"), nb = [];
if (mb && mb.achados) { try { nb = mb.achados({ estado: Na, avaliarFam: Oa }, { parametros: Pa.parametros }); } catch (ob) { nb = []; } }
return { semMisturador: kb, cruzamentosAgua: lb, cantos90: nb, trechos: $a, acessorios: ab, pecas: _a, caixas: Za, aparelhos: Ya, obstaculos: Ua, ambientes: Ua.ambientes || [], escopo: Pa.escopo || null, parametros: Pa.parametros || {}, piso: Pa.piso, gas: cb, corpos: db, aparentes: gb, nichos: hb };
}
function da(Na) {
if (!Na) return "";
var Oa = Na.contagem;
return "Qualidade do traçado: " + Na.nota + "/100 (" + Na.conceito + ") — " + Oa.dura + " proibido(s), " + Oa.alerta + " alerta(s), " + Oa.sugestao + " sugestão(ões).";
}
var ea = {
captura: 0.10,
iteracoes: 12,
raioAparelho: 1.5
};
function fa() { return b("BimEdit", "./bimedit.js"); }
function ga(Na, Oa) { return Math.sqrt(Math.pow(Na.x - Oa.x, 2) + Math.pow(Na.y - Oa.y, 2) + Math.pow(Na.z - Oa.z, 2)); }
function ha(Na) { var Oa = {}; f(Na && Na.instalacoes && Na.instalacoes.trechos).forEach(function (Pa) { Oa[String(Pa.id)] = Pa; }); return Oa; }
function ia(Na, Oa) {
var Pa = fa(); if (!Pa || !Pa.aplicar || !Na.ops) return null;
try { return Pa.aplicar(f(Na.ops).concat([{ op: "lote", id: "previa-corrigir", ops: JSON.parse(JSON.stringify(Oa)) }])); } catch (Qa) { return null; }
}
function ja(Na, Oa) {
var Pa = c(); if (!Pa || !Na) return null;
var Qa = null; try { Qa = Pa.verificar(Na, Oa); } catch (Ta) { return null; }
var Ra = { ponta: 0, conector: 0, inclinacao: 0, bitola: 0, porTrecho: {} };
Qa.itens.forEach(function (Ta) { if (Ra[Ta.tipo] != null) Ra[Ta.tipo]++; Ra.total = (Ra.total || 0) + 1; f(Ta.ids).forEach(function (Ua) { (Ra.porTrecho[Ua] = Ra.porTrecho[Ua] || []).push(Ta.tipo); }); });
try { var Sa = aa(ca(Na, Oa)); Ra.dura = Sa && Sa.contagem ? Sa.contagem.dura : 0; Ra.alerta = Sa && Sa.contagem ? Sa.contagem.alerta : 0; } catch (Ta) { Ra.dura = 0; Ra.alerta = 0; }
return Ra;
}
function ka(Na, Oa, Pa, Qa) {
var Ra = ja(Na.estado, Na.avaliarFam), Sa = ia(Na, Oa), Ta = Sa ? ja(Sa, Na.avaliarFam) : null;
if (!Ra || !Ta) return { ok: false, motivo: "não consegui conferir a correção no modelo" };
if (Ta.ponta > Ra.ponta) return { ok: false, motivo: "a correção deixaria " + (Ta.ponta - Ra.ponta) + " ponta(s) solta(s) nova(s)" };
if (Ta.conector > Ra.conector) return { ok: false, motivo: "a correção soltaria " + (Ta.conector - Ra.conector) + " ponto(s) de aparelho" };
if (Ta.inclinacao > Ra.inclinacao - (Pa === "inclinacao" ? 1 : 0)) return { ok: false, motivo: "a inclinação continua (ou outra ficou) fora da mínima" };
if (Qa && f(Ta.porTrecho[Qa]).indexOf(Pa) >= 0) return { ok: false, motivo: "o trecho " + Qa + " continua com o mesmo problema" };
if (Ta.dura > Ra.dura) return { ok: false, motivo: "a correção criaria " + (Ta.dura - Ra.dura) + " PROIBIDO(s) de projetista (viga, pilar, vão, laje…)" };
if (Ta.alerta > Ra.alerta) return { ok: false, motivo: "a correção criaria " + (Ta.alerta - Ra.alerta) + " alerta(s) de projetista novo(s)" };
return { ok: true, estado: Sa };
}
var la = ["kit", "kitParte", "kitAss", "kitTipo", "amb", "ambInfo"];
function ma(Na, Oa) {
var Pa = null;
(function Qa(Ra) { f(Ra).forEach(function (Sa) { if (!Sa) return; if (Sa.op === "lote") Qa(Sa.ops); else if (Sa.op === "trecho" && String(Sa.id) === String(Oa)) Pa = Sa; else if (Sa.op === "acessorio" && Sa.novoId != null && String(Sa.novoId) === String(Oa)) Pa = null; }); })(Na && Na.ops);
return Pa ? JSON.parse(JSON.stringify(Pa)) : null;
}
function na(Na, Oa) {
if (!Oa || Oa.op !== "trecho") return Oa;
var Pa = ma(Na, Oa.id); if (!Pa) return Oa;
Object.keys(Oa).forEach(function (Qa) { Pa[Qa] = Oa[Qa]; });
la.forEach(function (Qa) { delete Pa[Qa]; });
return Pa;
}
function oa(Na, Oa, Pa, Qa) {
var Ra = c(), Sa = Ra && Ra.opDoTrecho ? Ra.opDoTrecho(Na) : { op: "trecho", id: Na.id, sistema: Na.sistema, material: Na.material, dn: Na.dn };
Sa.p1 = { x: l(Oa.x), y: l(Oa.y), z: l(Oa.z) }; Sa.p2 = { x: l(Pa.x), y: l(Pa.y), z: l(Pa.z) };
if (f(Na.passantes).length) Sa.passantes = JSON.parse(JSON.stringify(Na.passantes));
if (!Qa) return Sa;
var Ta = ma(Qa, Na.id); if (!Ta) return Sa;
Ta.p1 = Sa.p1; Ta.p2 = Sa.p2; Ta.dn = Sa.dn; if (Sa.continua != null) Ta.continua = Sa.continua; else delete Ta.continua;
if (Sa.pecaIni != null) Ta.pecaIni = Sa.pecaIni; else delete Ta.pecaIni; if (Sa.pecaFim != null) Ta.pecaFim = Sa.pecaFim; else delete Ta.pecaFim;
la.forEach(function (Ua) { delete Ta[Ua]; });
return Ta;
}
function pa(Na, Oa) { return f(Oa).map(function (Pa) { return na(Na, Pa); }); }
function qa(Na, Oa) {
var Pa = c(), Qa = ha(Na.estado)[Oa.ids[0]]; if (!Pa || !Qa) return { ok: false, motivo: "trecho não encontrado" };
var Ra = [];
if (Qa.p2.y > Qa.p1.y + j) {
var Sa = oa(Qa, Qa.p2, Qa.p1, Na);
if (Sa.continua === "p1") Sa.continua = "p2"; else if (Sa.continua === "p2") Sa.continua = "p1";
if (Sa.pecaIni != null || Sa.pecaFim != null) { var Ta = Sa.pecaIni; Sa.pecaIni = Sa.pecaFim; Sa.pecaFim = Ta; if (Sa.pecaIni == null) delete Sa.pecaIni; if (Sa.pecaFim == null) delete Sa.pecaFim; }
Ra.push({ ops: [Sa], texto: "o trecho " + Qa.id + " estava desenhado ao contrário (sobe no sentido do escoamento): mesmo tubo, sentido invertido (p1 ↔ p2)" });
}
var Ua = null; try { Ua = Pa.trocarDn(Na.estado, Na.avaliarFam, [Qa.id], Qa.dn); } catch (Ya) { Ua = null; }
if (Ua && Ua.ok && Ua.ops.length) Ra.push({ ops: pa(Na, Ua.ops), texto: "o trecho " + Qa.id + " ficou com a inclinação mínima: " + f(Ua.avisos).join("; ") });
var Va = "nenhuma opção fechou";
for (var Wa = 0; Wa < Ra.length; Wa++) {
var Xa = ka(Na, Ra[Wa].ops, "inclinacao", Qa.id);
if (Xa.ok) return { ok: true, ops: Ra[Wa].ops, texto: Ra[Wa].texto, mudados: Ra[Wa].ops.map(function (Ya) { return String(Ya.id); }), apagados: [] };
Va = Xa.motivo;
}
return { ok: false, motivo: "inclinação de " + Qa.id + ": " + Va + " — a ponta de jusante está presa (caixa/peça) e o montante também; mova a peça ou o ponto" };
}
function ra(Na, Oa) {
var Pa = c(), Qa = ha(Na.estado), Ra = Qa[Oa.ids[0]]; if (!Pa || !Ra || Oa.ponto == null || Oa.ponto.x == null) return { ok: false, motivo: "ponta sem posição" };
var Sa = { x: Oa.ponto.x, y: Oa.ponto.y, z: Oa.ponto.z }, Ta = ga(Ra.p1, Sa) <= ga(Ra.p2, Sa) ? "p1" : "p2", Ua = Ta === "p1" ? Ra.p2 : Ra.p1;
var Va = [];
Object.keys(Qa).forEach(function (eb) { var fb = Qa[eb]; if (eb === String(Ra.id) || fb.sistema !== Ra.sistema) return; [fb.p1, fb.p2].forEach(function (gb) { Va.push({ p: gb, o: "a ponta do trecho " + eb }); }); });
try { var Wa = Pa.rede(Na.estado, Na.avaliarFam); f(Wa.conectoresLivres).forEach(function (eb) { if (eb.sistema === Ra.sistema) Va.push({ p: { x: eb.x, y: eb.y, z: eb.z }, o: "o ponto \"" + eb.nome + "\" de " + eb.famInst }); }); } catch (eb) {}
f(Na.estado.instalacoes && Na.estado.instalacoes.pecas).forEach(function (eb) { if (eb.sistema === Ra.sistema && isFinite(g(eb.x, NaN))) Va.push({ p: { x: g(eb.x, 0), y: g(eb.y, 0), z: g(eb.z, 0) }, o: "a peça " + eb.id }); });
var Xa = null;
Va.forEach(function (eb) { var fb = ga(eb.p, Sa); if (fb > j && fb <= ea.captura && ga(eb.p, Ua) > j && (!Xa || fb < Xa.d)) Xa = { d: fb, q: eb }; });
if (!Xa) return { ok: false, motivo: "nenhum ponto, tubo ou peça do mesmo sistema a até " + n(ea.captura) + " cm da ponta: termine o traço no ponto (ou use Ligar esta peça no aparelho)" };
var Ya = Ta === "p1" ? Xa.q.p : Ra.p1, Za = Ta === "p2" ? Xa.q.p : Ra.p2, _a = [oa(Ra, Ya, Za, Na)];
var $a = ka(Na, _a, "ponta", null);
if ($a.ok && ja($a.estado, Na.avaliarFam).ponta < ja(Na.estado, Na.avaliarFam).ponta) return { ok: true, ops: _a, texto: "a ponta solta do trecho " + Ra.id + " foi até " + Xa.q.o + " (" + n(Xa.d) + " cm)", mudados: [String(Ra.id)], apagados: [] };
var ab = ia(Na, _a), bb = null; try { bb = ab ? Pa.trocarDn(ab, Na.avaliarFam, [Ra.id], Ra.dn) : null; } catch (eb) { bb = null; }
if (bb && bb.ok && bb.ops.length) {
var cb = _a.concat(pa(Na, bb.ops)), db = ka(Na, cb, "ponta", null);
if (db.ok) return { ok: true, ops: cb, texto: "a ponta solta do trecho " + Ra.id + " foi até " + Xa.q.o + " e a inclinação mínima foi refeita pela jusante", mudados: cb.map(function (eb) { return String(eb.id); }), apagados: [] };
}
return { ok: false, motivo: "ligar a ponta em " + Xa.q.o + " " + ($a.motivo || "não fechou a ligação") };
}
function sa(Na, Oa) {
var Pa = c(), Qa = ha(Na.estado)[Oa.ids[0]]; if (!Pa || !Qa) return { ok: false, motivo: "trecho não encontrado" };
var Ra = Pa.MATERIAIS[Qa.material] || {}, Sa = f(Ra.dns).slice().sort(function (Wa, Xa) { return Wa - Xa; }), Ta = Sa.filter(function (Wa) { return Wa >= g(Qa.dn, 0); })[0];
if (Ta == null) return { ok: false, motivo: "DN " + Qa.dn + " acima do maior DN comercial de " + (Ra.nome || Qa.material) };
var Ua = Pa.trocarDn(Na.estado, Na.avaliarFam, [Qa.id], Ta); if (!Ua.ok) return { ok: false, motivo: Ua.erro }; Ua.ops = pa(Na, Ua.ops);
var Va = ka(Na, Ua.ops, "bitola", Qa.id); if (!Va.ok) return { ok: false, motivo: Va.motivo };
return { ok: true, ops: Ua.ops, texto: "trecho " + Qa.id + ": DN " + Qa.dn + " → DN " + Ta + " (bitola comercial de " + (Ra.nome || Qa.material) + ")" + (Ua.avisos.length ? "; " + Ua.avisos.join("; ") : ""), mudados: Ua.ops.map(function (Wa) { return String(Wa.id); }), apagados: [] };
}
function ta(Na, Oa) {
var Pa = ha(Na.estado), Qa = f(Oa.corrigir && Oa.corrigir.ids), Ra = Pa[Qa[0]], Sa = Pa[Qa[1]]; if (!Ra || !Sa) return { ok: false, motivo: "trechos da emenda não encontrados" };
function Ta(bb, cb) { return bb.continua === "ambos" || bb.continua === cb; }
var Ua = [{ a: Ra.p1, b: Sa.p2, ca: Ta(Ra, "p1"), cb: Ta(Sa, "p2") }, { a: Sa.p1, b: Ra.p2, ca: Ta(Sa, "p1"), cb: Ta(Ra, "p2") }].sort(function (bb, cb) { return ga(cb.a, cb.b) - ga(bb.a, bb.b); });
var Va = Ua[0], Wa = oa(Ra, Va.a, Va.b, Na);
var Xa = ma(Na, Ra.id) || {}, Ya = ma(Na, Sa.id) || {}, Za = ["sistema", "material", "dn", "isolamento", "faseCriada", "faseDemolida", "pn", "classe", "serie"].filter(function (bb) { return JSON.stringify(Xa[bb] == null ? Ra[bb] : Xa[bb]) !== JSON.stringify(Ya[bb] == null ? Sa[bb] : Ya[bb]); });
if (Za.length) return { ok: false, motivo: "os trechos " + Ra.id + " e " + Sa.id + " diferem em " + Za.join(", ") + ": a emenda fica (junte à mão, se for o caso)" };
var _a = f(Ra.passantes).concat(f(Sa.passantes)); if (_a.length) Wa.passantes = JSON.parse(JSON.stringify(_a));
if (Va.ca && Va.cb) Wa.continua = "ambos"; else if (Va.ca) Wa.continua = "p1"; else if (Va.cb) Wa.continua = "p2"; else delete Wa.continua;
var $a = [{ op: "apagar", id: String(Sa.id) }, Wa], ab = ka(Na, $a, "luva", null);
if (!ab.ok) return { ok: false, motivo: ab.motivo };
return { ok: true, ops: $a, texto: "os trechos " + Ra.id + " e " + Sa.id + " viram um só (a emenda sai)", mudados: [String(Ra.id)], apagados: [String(Sa.id)] };
}
function ua(Na, Oa) {
var Pa = ha(Na.estado), Qa = Oa.corrigir || {}, Ra = f(Qa.ids), Sa = b("HidTransp", "./biminsttransp.js");
if (!Sa || Ra.length !== 5 || !Qa.lado || !Qa.nA || !Qa.nE) return { ok: false, motivo: "desvio não reconhecido" };
var Ta = Ra.map(function (db) { return Pa[db]; }); if (Ta.some(function (db) { return !db; })) return { ok: false, motivo: "trechos do desvio não encontrados" };
var Ua = Ta[0], Va = Ta[4], Wa = { x: Qa.x, y: Qa.y, z: Qa.z }, Xa = Qa.nA, Ya = Qa.nE;
function Za(db, eb) { return ga(db, eb) <= 0.02; }
function _a(db) { return { x: l(db.x), y: l(db.y), z: l(db.z) }; }
var $a = oa(Ua, Ua.p1, Ua.p2, Na), ab = oa(Va, Va.p1, Va.p2, Na);
if (Za(Ua.p2, Xa)) { $a.p2 = _a(Wa); $a.pecaFim = Sa.TIPO; delete $a.pecaIni; }
else if (Za(Ua.p1, Xa)) { $a.p1 = _a(Wa); $a.pecaIni = Sa.TIPO; delete $a.pecaFim; }
else return { ok: false, motivo: "o trecho " + Ua.id + " não termina no canto do desvio" };
if (Za(Va.p1, Ya)) ab.p1 = _a(Wa); else if (Za(Va.p2, Ya)) ab.p2 = _a(Wa);
else return { ok: false, motivo: "o trecho " + Va.id + " não termina no canto do desvio" };
$a.transpLado = { x: Qa.lado.x, z: Qa.lado.z };
var bb = [{ op: "apagar", id: String(Ta[1].id) }, { op: "apagar", id: String(Ta[2].id) }, { op: "apagar", id: String(Ta[3].id) }, $a, ab];
var cb = ka(Na, bb, "transposicao", null); if (!cb.ok) return { ok: false, motivo: cb.motivo };
return { ok: true, ops: bb, texto: "desvio de 4 joelhos (" + Ta[1].id + ", " + Ta[2].id + ", " + Ta[3].id + ") trocado por uma curva de transposição no cruzamento com " + Qa.vertical, mudados: [String(Ua.id), String(Va.id)], apagados: [String(Ta[1].id), String(Ta[2].id), String(Ta[3].id)] };
}
function va(Na, Oa) {
var Pa = ha(Na.estado), Qa = f(Oa.ids).map(function (Sa) { var Ta = Pa[Sa]; return Ta ? oa(Ta, Ta.p1, Ta.p2, Na) : null; }).filter(Boolean);
if (!Qa.length) return { ok: false, motivo: "trecho não encontrado" };
var Ra = _(Qa, Na.estado, Na.avaliarFam);
if (!Ra.n) return { ok: false, motivo: "nenhuma travessia de laje achada nesses trechos" };
return { ok: true, ops: Qa.filter(function (Sa) { return f(Sa.passantes).length; }), texto: Ra.n + " passante(s) lançado(s) na laje (" + Ra.trechos.join(", ") + ")", mudados: Ra.trechos, apagados: [] };
}
function wa(Na, Oa) {
var Pa = b("HidEmbutido", "./biminstembutido.js"), Qa = ha(Na.estado)[Oa.ids[0]]; if (!Pa || !Qa) return { ok: false, motivo: "trecho não encontrado" };
var Ra = Pa.correcaoEmbutir(Na.estado, Na.avaliarFam, Qa, { ops: Na.ops });
if (!Ra.ok) {
var Sa = c(), Ta = null, Ua = i;
try { Sa.conectoresDoEstado(Na.estado, Na.avaliarFam).forEach(function (Wa) { var Xa = Math.min(ga(Wa, Qa.p1), ga(Wa, Qa.p2)); if (Xa < Ua) { Ua = Xa; Ta = String(Wa.famInst); } }); } catch (Wa) {}
if (Ta && Ua <= ea.raioAparelho) return { ok: false, tela: "tracar", aparelhos: [Ta], motivo: Ra.motivo };
return { ok: false, motivo: Ra.motivo };
}
var Va = ka(Na, Ra.ops, "embutir", null); if (!Va.ok) return { ok: false, motivo: "embutir " + Qa.id + ": " + Va.motivo };
return { ok: true, ops: Ra.ops, texto: Ra.texto, mudados: Ra.ops.map(function (Wa) { return String(Wa.id); }), apagados: [] };
}
function xa(Na) {
var Oa = c(), Pa = b("HidEncaixe", "./hidencaixe.js"), Qa = b("HidGeo", "./biminstgeo.js"); if (!Oa || !Pa || !Qa || !Pa.passantes) return null;
var Ra = f(Na.estado && Na.estado.instalacoes && Na.estado.instalacoes.trechos).map(function (Sa) { var Ta = Oa.opDoTrecho(Sa); if (Sa.tomada != null) Ta.tomada = Sa.tomada; return Ta; });
return { HE: Pa, trs: Ra, c: { BimInst: Oa, HidGeo: Qa, avaliarFam: Na.avaliarFam, familias: f(Na.estado && Na.estado.familias), pecas: f(Na.estado && Na.estado.instalacoes && Na.estado.instalacoes.pecas).map(function (Sa) { var Ta = {}; Object.keys(Sa).forEach(function (Ua) { Ta[Ua] = Sa[Ua]; }); return Ta; }) } };
}
function ya(Na) { var Oa = xa(Na); return Oa ? Oa.HE.passantes(Oa.trs, Oa.c) : []; }
function za(Na, Oa) {
var Pa = xa(Na); if (!Pa) return { ok: false, motivo: "o motor de encaixe não está carregado" };
var Qa = {}; Pa.trs.forEach(function (Va) { Qa[String(Va.id)] = JSON.stringify([Va.p1, Va.p2]); });
var Ra = Pa.HE.afastarTomadas(Pa.trs, Pa.c); if (!Ra.length) return { ok: false, motivo: "o tê não anda: a ventilação está presa (espera a mais de 15 cm, ponta no modelo ou outro tubo ligado) ou o ramal é curto — afaste o ponto de saída da ventilação à mão" };
var Sa = ha(Na.estado), Ta = [];
Pa.trs.forEach(function (Va) { if (Qa[String(Va.id)] === JSON.stringify([Va.p1, Va.p2]) || !Sa[String(Va.id)]) return; Ta.push(oa(Sa[String(Va.id)], Va.p1, Va.p2, Na)); });
var Ua = ka(Na, Ta, "tomada", null); if (!Ua.ok) return { ok: false, motivo: "afastar o tê: " + Ua.motivo };
return { ok: true, ops: Ta, texto: "o tê da ventilação anda " + Math.round(Ra[0].de * 1000) + " → " + Math.round(Ra[0].para * 1000) + " mm da junção (a ventilação inteira junto)", mudados: Ta.map(function (Va) { return String(Va.id); }), apagados: [] };
}
function Aa(Na, Oa) {
var Pa = b("HidMistura", "./hidmistura.js"), Qa = (Oa.correcao && Oa.correcao.famInst) || Oa.ids[0]; if (!Pa) return { ok: false, motivo: "o motor do misturador não está carregado" };
var Ra = Pa.montarTodos(Na, { escopo: [Qa], validar: function (Sa) { var Ta = ka(Na, Sa, "misturador", null); return Ta.ok ? true : Ta.motivo; } });
if (!Ra.montados.some(function (Sa) { return Sa.famInst === String(Qa); })) return { ok: false, motivo: "misturador de " + Qa + ": " + ((Ra.recusas.filter(function (Sa) { return Sa.famInst === String(Qa); })[0] || Ra.recusas[0] || {}).motivo || "o ponto não recebe as duas águas") };
return { ok: true, ops: Ra.ops, texto: Ra.montados.map(function (Sa) { return Sa.texto; }).join("; ") + (Ra.avisos.length ? ". " + Ra.avisos.map(function (Sa) { return Sa.texto; }).join("; ") : ""),
mudados: Ra.ops.filter(function (Sa) { return Sa.op !== "apagar"; }).map(function (Sa) { return String(Sa.id); }).filter(function (Sa, Ta, Ua) { return Ua.indexOf(Sa) === Ta; }), apagados: Ra.ops.filter(function (Sa) { return Sa.op === "apagar"; }).map(function (Sa) { return String(Sa.id); }) };
}
function Ba(Na, Oa) {
var Pa = b("HidMistura", "./hidmistura.js"), Qa = Oa.correcao && Oa.correcao.par; if (!Pa || !Qa) return { ok: false, motivo: "o motor do misturador não está carregado" };
var Ra = Pa.transpor(Na, Qa); if (!Ra.ok) return { ok: false, motivo: Ra.motivo };
var Sa = ka(Na, Ra.ops, "cruzamento", null); if (!Sa.ok) return { ok: false, motivo: "transpor " + Qa.a + " e " + Qa.b + ": " + Sa.motivo };
return { ok: true, ops: Ra.ops, texto: Ra.texto, mudados: Ra.mudados, apagados: [] };
}
function Ca(Na, Oa) {
var Pa = b("HidCaixa90", "./hidcaixa90.js"); if (!Pa) return { ok: false, motivo: "o motor das caixas (js/hidcaixa90.js) não está carregado" };
var Qa = Oa.ids.join("|"), Ra = Pa.cantos(Na.estado, {}).filter(function (Ua) { return Ua.ids.join("|") === Qa; })[0]; if (!Ra) return { ok: false, motivo: "o canto mudou: rode o Verificar sistemas de novo" };
var Sa = Pa.proporCanto(Na, Ra, {}); if (!Sa.ok) return { ok: false, motivo: "caixa de inspeção no canto: " + Sa.motivo };
var Ta = ka(Na, Sa.ops, "caixa90", null); if (!Ta.ok) return { ok: false, motivo: "caixa de inspeção no canto: " + Ta.motivo };
return { ok: true, ops: Sa.ops, texto: Sa.texto, mudados: Sa.mudados.concat(Sa.caixas.map(function (Ua) { return Ua.id; })), apagados: Sa.apagados };
}
function Da(Na, Oa) {
var Pa = b("HidCaixaReligar", "./hidcaixareligar.js"); if (!Pa) return { ok: false, motivo: "o motor de religar a caixa não está carregado" };
var Qa = Pa.propor(Na, Oa); if (!Qa.ok) return Qa;
var Ra = ka(Na, Qa.ops, "ponta", null); if (!Ra.ok) return { ok: false, motivo: "religar a caixa " + Oa + ": " + Ra.motivo + ". Use Montar barrilete para refazer as ligações desta caixa (mostra a prévia antes)." };
Qa.restam = f(Qa.restam).map(function (Sa) { return { titulo: Pa.PORTAS[Sa.porta].nome + " da caixa " + Oa, texto: Sa.motivo, ids: [String(Oa)] }; });
return Qa;
}
function Ea(Na) {
if (Na.origem === "verificar") {
if (Na.tipo === "inclinacao") return { tipo: "inclinacao", texto: /SOBE/.test(Na.texto) ? "Corrigir o sentido/a inclinação do trecho (os pontos ficam)" : "Dar a inclinação mínima (a jusante desce, os pontos em planta ficam)" };
if (Na.tipo === "ponta") return { tipo: "ponta", texto: "Levar a ponta até o ponto/tubo mais perto (até " + n(ea.captura) + " cm)" };
if (Na.tipo === "bitola") return { tipo: "bitola", texto: "Trocar para a bitola comercial acima" };
if (Na.tipo === "conector") return { tipo: "ligarPeca", texto: "Ligar esta peça (o kit e a ligação, com a prévia)", famInst: Na.ids[0] };
return null;
}
var Oa = Na.corrigir; if (!Oa) return null;
if (Na.regra === "economia.luva" && Oa.tipo === "juntar") return { tipo: "luva", texto: Oa.texto || "Juntar os dois trechos" };
if (Na.regra === "economia.desvioTransposicao" && Oa.tipo === "transposicao") return { tipo: "transposicao", texto: Oa.texto };
if (Na.regra === "estrutura.laje") return { tipo: "passante", texto: "Lançar o passante na laje" };
if (Na.regra === "instalacao.aparente" && Oa.tipo === "embutir") return { tipo: "embutir", texto: Oa.texto };
if (Oa.tipo === "misturador") return { tipo: "misturador", texto: Oa.texto, famInst: Oa.famInst };
if (Oa.tipo === "cruzamento") return { tipo: "cruzamento", texto: Oa.texto, par: Oa.par };
if (Oa.tipo === "caixa90") return { tipo: "caixa90", texto: Oa.texto };
if (Oa.tipo === "ops" && f(Oa.ops).length) return { tipo: "ops", texto: Oa.texto, ops: Oa.ops };
if (Oa.tipo === "refazer" && f(Oa.aparelhos).length) return { tipo: "tracar", texto: "Refazer pelo Traçar automaticamente (o traçado deste aparelho é refeito, com a prévia)", aparelhos: Oa.aparelhos };
if (Oa.tipo === "rt") return { tipo: "rt", texto: Oa.texto };
return null;
}
function Fa(Na) {
var Oa = c(), Pa = [];
if (!Oa || !Na || !Na.estado) return Pa;
var Qa = null; try { Qa = Oa.verificar(Na.estado, Na.avaliarFam); } catch (Ua) { Qa = null; }
f(Qa && Qa.itens).forEach(function (Ua, Va) {
var Wa = { chave: "v" + Va + ":" + Ua.tipo + ":" + f(Ua.ids).join(","), origem: "verificar", tipo: Ua.tipo, gravidade: Ua.gravidade, titulo: Ua.rotuloTipo, texto: Ua.texto, ids: f(Ua.ids).map(String), ponto: Ua.x == null ? null : { x: Ua.x, y: Ua.y, z: Ua.z } };
Wa.correcao = Ea(Wa); Pa.push(Wa);
});
var Ra = b("HidCaixaReligar", "./hidcaixareligar.js"), Sa = []; try { Sa = Ra ? Ra.analisar(Na) : []; } catch (Ua) { Sa = []; }
Sa.forEach(function (Ua) {
var Va = Ua.saidas.concat(Ua.furos).map(function (Wa) { return Wa.trecho; });
Pa.forEach(function (Wa) { if ((Wa.tipo === "ponta" && Va.indexOf(Wa.ids[0]) >= 0) || (Wa.tipo === "conector" && (Wa.ids[0] === Ua.caixa || (Ua.saidas.length && String(Wa.ids[0]).indexOf("bar-" + Ua.caixa + "-") === 0)))) Wa.correcao = { tipo: "caixaReligar", caixa: Ua.caixa, texto: "Religar os tubos da caixa d'água no ponto certo (com a prévia; nenhum DN muda)" }; });
});
var Ta = null; try { Ta = aa(ca(Na.estado, Na.avaliarFam)); } catch (Ua) { Ta = null; }
f(Ta && Ta.apontamentos).forEach(function (Ua, Va) {
var Wa = { chave: "c" + Va + ":" + Ua.regra + ":" + f(Ua.ids).join(","), origem: "criterio", tipo: Ua.regra, regra: Ua.regra, gravidade: Ua.gravidade === "dura" ? "erro" : "aviso", titulo: Ua.titulo, texto: Ua.texto, porque: Ua.porque, fonte: Ua.fonte, ids: f(Ua.ids).map(String), ponto: Ua.ponto || null, corrigir: Ua.corrigir || null, obstaculo: Ua.obstaculo || null };
Wa.correcao = Ea(Wa); Pa.push(Wa);
});
try { f(ya(Na)).filter(function (Ua) { return Ua.folga < -1e-6; }).forEach(function (Ua, Va) {
var Wa = { chave: "t" + Va + ":encaixe.tomada:" + Ua.trecho, origem: "criterio", tipo: "encaixe.tomada", regra: "encaixe.tomada", gravidade: "erro", titulo: "Tê da ventilação colado na junção", texto: "No ramal " + Ua.trecho + " o tê " + Ua.conexao + " está a " + Math.round(Ua.L * 1000) + " mm da junção da ponta e precisa de " + Math.round(Ua.preciso * 1000) + " mm para as duas bolsas: junção na linha, o tê na ponta da derivação, com o toco entre as peças.", porque: "o tubo entre duas conexões comporta as duas bolsas", fonte: "catálogo do fabricante (cotas das bolsas)", ids: [String(Ua.trecho)], ponto: { x: Ua.no.x, y: Ua.no.y, z: Ua.no.z }, corrigir: null };
Wa.correcao = { tipo: "tomada", texto: "Afastar o tê da junção (a ventilação anda junto, até 15 cm com a espera)" }; Pa.push(Wa);
}); } catch (Ua) {}
return Pa;
}
function Ga(Na, Oa) {
if (!Oa || !Oa.correcao) return { ok: false, motivo: "este achado não tem correção automática: veja no 3D e ajuste à mão" + (Oa && Oa.corrigir && Oa.corrigir.texto ? " (" + Oa.corrigir.texto + ")" : "") };
var Pa = Oa.correcao, Qa;
try {
if (Pa.tipo === "inclinacao") Qa = qa(Na, Oa);
else if (Pa.tipo === "ponta") Qa = ra(Na, Oa);
else if (Pa.tipo === "bitola") Qa = sa(Na, Oa);
else if (Pa.tipo === "luva") Qa = ta(Na, Oa);
else if (Pa.tipo === "passante") Qa = va(Na, Oa);
else if (Pa.tipo === "transposicao") Qa = ua(Na, Oa);
else if (Pa.tipo === "embutir") Qa = wa(Na, Oa);
else if (Pa.tipo === "tomada") Qa = za(Na, Oa);
else if (Pa.tipo === "misturador") Qa = Aa(Na, Oa);
else if (Pa.tipo === "cruzamento") Qa = Ba(Na, Oa);
else if (Pa.tipo === "caixaReligar") Qa = Da(Na, Pa.caixa);
else if (Pa.tipo === "caixa90") Qa = Ca(Na, Oa);
else if (Pa.tipo === "ops") Qa = { ok: true, ops: JSON.parse(JSON.stringify(Pa.ops)), texto: Pa.texto, mudados: Pa.ops.map(function (Ra) { return String(Ra.id); }), apagados: Pa.ops.filter(function (Ra) { return Ra.op === "apagar"; }).map(function (Ra) { return String(Ra.id); }) };
else return { ok: false, tela: Pa.tipo, motivo: Pa.texto, famInst: Pa.famInst || null, aparelhos: Pa.aparelhos || null };
} catch (Ra) { Qa = { ok: false, motivo: "a correção falhou: " + (Ra && Ra.message ? Ra.message : Ra) }; }
return Qa;
}
function Ha(Na, Oa) { return f(Na && Na.ambientes).filter(function (Pa) { return String(Pa.id) === String(Oa); })[0] || null; }
function Ia(Na, Oa, Pa) {
var Qa = f(Pa && Pa.calc && Pa.calc.contorno); if (Qa.length < 3) return false;
var Ra = ha(Na.estado), Sa = Oa.ponto && Oa.ponto.x != null ? Oa.ponto : null;
if (!Sa && Oa.ids.length && Ra[Oa.ids[0]]) { var Ta = Ra[Oa.ids[0]]; Sa = { x: (Ta.p1.x + Ta.p2.x) / 2, z: (Ta.p1.z + Ta.p2.z) / 2 }; }
if (Sa && Sa.y != null && Oa.correcao && /^(misturador|cruzamento)$/.test(Oa.correcao.tipo)) return Ja(Na, Sa, Pa);
return !!Sa && L({ x: Sa.x, z: Sa.z }, Qa);
}
function Ja(Na, Oa, Pa) {
var Qa = i, Ra = i;
f(Na.estado && Na.estado.ambientes).forEach(function (Sa) {
var Ta = Sa && Sa.calc, Ua = f(Ta && Ta.contorno); if (Ua.length < 3) return;
if (Oa.y < g(Ta.base, -i) - p.alturaSoleira - j || Oa.y > g(Ta.topo, i) + j) return;
var Va = L({ x: Oa.x, z: Oa.z }, Ua) ? 0 : M(Oa, Ua); if (Va < Ra) Ra = Va; if (String(Sa.id) === String(Pa.id)) Qa = Va;
});
return Qa <= p.faceAmbiente * 2 && Qa <= Ra + j;
}
function Ka(Na, Oa) {
var Pa = Ha(Na.estado, Oa); if (!Pa) return { ok: false, motivo: "ambiente " + Oa + " não encontrado", ops: [] };
var Qa = [], Ra = [], Sa = 0, Ta = {}, Ua = { estado: Na.estado, avaliarFam: Na.avaliarFam, ops: f(Na.ops) };
for (var Va = 0; Va < ea.iteracoes; Va++) {
var Wa = Fa(Ua).filter(function ($a) { return $a.correcao && /^(inclinacao|ponta|bitola|luva|passante|embutir|tomada|misturador|cruzamento)$/.test($a.correcao.tipo) && !Ta[$a.chave.replace(/^[vc]\d+:/, "")] && Ia(Ua, $a, Pa); });
if (!Wa.length) break;
var Xa = Wa.filter(function ($a) { return /^(misturador|cruzamento)$/.test($a.correcao.tipo); })[0] || Wa[0], Ya = Ga(Ua, Xa);
if (!Ya.ok) { Ta[Xa.chave.replace(/^[vc]\d+:/, "")] = Ya.motivo; continue; }
Ya.ops.forEach(function ($a) { Qa.push($a); }); Ra.push(Ya.texto); Sa++;
var Za = ia(Ua, Ya.ops); if (!Za) break;
Ua = { estado: Za, avaliarFam: Na.avaliarFam, ops: Ua.ops.concat([{ op: "lote", id: "previa-corrigir-" + Va, ops: JSON.parse(JSON.stringify(Ya.ops)) }]) };
}
var _a = Fa(Ua).filter(function ($a) { return Ia(Ua, $a, Pa); });
return { ok: Sa > 0, ops: Qa, textos: Ra, corrigidos: Sa, restam: _a, recusados: Ta, motivo: Sa ? "" : "nada neste ambiente se corrige sozinho" + (Object.keys(Ta).length ? " (" + Object.keys(Ta).map(function ($a) { return Ta[$a]; }).join("; ") + ")" : "") };
}
var La = { CORR: ea, achados: Fa, propor: Ga, ambiente: Ka, religarCaixa: Da, _int: { naoPiora: ka, placar: ja, noAmbiente: Ia, opTrecho: oa, comOriginal: na } };
a.HidCorrigir = La;
var Ma = {
VERSAO: 1, GEO: p, NOTA: t, REGRAS: w, corrigir: La,
auditar: aa, doEstado: ca, caixasAbertura: O, classificarAmbiente: z, resumo: da, lancarPassantes: _, travessiasLaje: Y,
_int: { recorte: G, caixaSeg: C, caixaCentro: D, segSeg3: K, dentroPoli: L, normTrechos: W }
};
a.HidCriterios = Ma;
if (typeof module !== "undefined" && module.exports) module.exports = Ma;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
