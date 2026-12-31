/*RA:d8d17eff31817f239f503b8d588311a6:cabeba5a78af67bbc2dc616dee19cfc4*/
(function (a) {
"use strict";
function b(ha, ia) { if (a[ha]) return a[ha]; if (typeof require === "function") { try { return require(ia); } catch (ja) {} } return null; }
function c() { return b("EsqRegras", "./esqregras.js"); }
function d(ha) { return Array.isArray(ha) ? ha : []; }
function e(ha) { return ha == null ? ha : JSON.parse(JSON.stringify(ha)); }
function f(ha, ia) { var ja = Number(ha); return ha != null && ha !== "" && isFinite(ja) ? ja : ia; }
var g = {
A: "fonte primária lida (SINAPI MG 06/2026 / CEMIG ND-5.1 / NBR 9050:2020)",
N: "NBR 5410:2004, item lido",
S: "fonte secundária lida — conferir no texto da norma",
C: "critério RA (prática de projeto, editável)",
X: "sem fonte lida — conferir"
};
function h(ha) { var ia = String(ha || "").charAt(0); return g[ia] || g.X; }
var i = "Procobre/H. Moreno, apostila \"Instalações elétricas em edifícios — NBR 5410\" (fonte secundária)";
var j = "Câmara & Lima, TCC UNIFACIG (transcreve o item; fonte secundária)";
var k = "SINAPI MG 06/2026, descrição das composições";
var l = "CEMIG ND-5.1 rev. MAR/2026";
var m = "engenharia360 (blog; sem item de norma)";
var n = " — conferir na NBR 5410";
var o = "ABNT NBR 5410:2004, item lido";
var p = { id: "ABNT NBR 5410:2004", exemplarLicenciado: false, conferidaEm: "2026-10-21", obs: "só valores com o item; o PDF não é arquivado; sem identificação de comprador" };
var q = {
luzMinimo: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.1.1", rotulo: "Pontos de luz no teto por cômodo (mínimo)", fonte: o },
luzVaBase: { valor: 100, nivel: "N", item: "NBR 5410 9.5.2.1.2 a)", rotulo: "Carga mínima de iluminação até a área base (VA)", fonte: o },
luzAreaBase: { valor: 6, nivel: "N", item: "NBR 5410 9.5.2.1.2 a)", rotulo: "Área base da carga de iluminação (m²)", fonte: o },
luzVaPasso: { valor: 60, nivel: "N", item: "NBR 5410 9.5.2.1.2 b)", rotulo: "Acréscimo de carga por passo de área inteiro (VA)", fonte: o },
luzAreaPasso: { valor: 4, nivel: "N", item: "NBR 5410 9.5.2.1.2 b)", rotulo: "Passo de área (m² inteiros)", fonte: o },
luzAreaUmPonto: { valor: 12, nivel: "C", rotulo: "Luminárias: um ponto central até esta área (m²)", fonte: "decisão RA da pesquisa (a NBR 5410 só exige 1 ponto); projeto luminotécnico manda" },
luzAreaPorPonto: { valor: 9, nivel: "C", rotulo: "Luminárias: acima disso, um ponto a cada (m²)", fonte: "decisão RA da pesquisa (aprovar com o RT)" },
luzCorredorPasso: { valor: 3, nivel: "C", rotulo: "Corredor: um ponto a cada (m de comprimento)", fonte: "decisão RA da pesquisa (aprovar com o RT)" },
alongado: { valor: 2.5, nivel: "C", rotulo: "Ambiente alongado (comprimento ÷ largura) vira corredor", fonte: "critério RA" },
tugPerimCozinha: { valor: 3.5, nivel: "N", item: "NBR 5410 9.5.2.2.1 b)", rotulo: "Cozinha/copa/serviço: 1 tomada a cada (m de perímetro, ou fração)", fonte: o },
tugMinBancadaPia: { valor: 2, nivel: "N", item: "NBR 5410 9.5.2.2.1 b)", rotulo: "Cozinha: tomadas acima da bancada da pia (mínimo)", fonte: o },
tugBanheiro: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.2.1 a)", rotulo: "Banheiro: tomadas próximo ao lavatório, atendidas as restrições de 9.1 (mínimo)", fonte: o },
tugVaranda: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.2.1 c)", rotulo: "Varanda: tomadas (mínimo)", fonte: o },
tugPerimSalaDorm: { valor: 5, nivel: "N", item: "NBR 5410 9.5.2.2.1 d)", rotulo: "Sala/dormitório: 1 tomada a cada (m de perímetro, ou fração)", fonte: o },
tugDemaisArea: { valor: 6, nivel: "N", item: "NBR 5410 9.5.2.2.1 e)", rotulo: "Demais cômodos: até esta área, 1 tomada (m²; até 2,25 m² ela pode ficar fora, a ≤ 0,80 m da porta)", fonte: o },
tugPerimDemais: { valor: 5, nivel: "N", item: "NBR 5410 9.5.2.2.1 e)", rotulo: "Demais cômodos acima da área: 1 tomada a cada (m de perímetro)", fonte: o },
vaTugMolhada: { valor: 600, nivel: "N", item: "NBR 5410 9.5.2.2.2 a)", rotulo: "Potência por tomada em cozinha/serviço/banheiro, primeiras (VA)", fonte: o },
qtdTugMolhada: { valor: 3, nivel: "N", item: "NBR 5410 9.5.2.2.2 a)", rotulo: "… quantas tomadas a 600 VA (as demais a 100 VA)", fonte: o + " (a norma admite 600 VA só até 2 pontos quando o conjunto passa de 6 tomadas; o motor fica no conservador, 3 × 600 VA)" },
vaTugDemais: { valor: 100, nivel: "N", item: "NBR 5410 9.5.2.2.2 b)", rotulo: "Potência por tomada nos demais cômodos e excedentes (VA)", fonte: o },
alturaBaixa: { valor: 0.30, nivel: "A", rotulo: "Tomada baixa (m do piso ao centro)", fonte: k + " 91998-92001 \"TOMADA BAIXA … (0,30 M DO PISO)\"" },
alturaMedia: { valor: 1.20, nivel: "C", rotulo: "Tomada média (m)", fonte: "padrão RA adotado pelo Rogério em 20/11/2026 (modelo de referência: baixa 30 / média 120 / alta 210 cm); a " + k + " 91994-91997 orça \"TOMADA MÉDIA … (1,30 M DO PISO)\" — mesma composição" },
alturaAlta: { valor: 2.10, nivel: "C", rotulo: "Tomada alta (m)", fonte: "padrão RA adotado pelo Rogério em 20/11/2026 (modelo de referência: baixa 30 / média 120 / alta 210 cm); a " + k + " 91990-91993 orça \"TOMADA ALTA … (2,00 M DO PISO)\" — mesma composição" },
alturaInterruptor: { valor: 1.00, nivel: "A", item: "NBR 9050:2020 4.6.9, Figura 26", rotulo: "Interruptor (m do piso)", fonte: "ABNT NBR 9050:2020, 4.6.9 e Figura 26 (interruptor de 0,60 a 1,00 m; adotado o topo da faixa) — a NBR 5410:2004 não fixa altura. ⚠ UMA altura para o \"Lançar pontos\" e a \"Ligação da iluminação\" (integração n23, 23/10/2026: eram 1,20 m aqui e 1,00 m lá — dois interruptores na mesma porta em alturas diferentes)" },
sobreBancada: { valor: 0.20, nivel: "C", rotulo: "Tomada sobre bancada: acima do tampo (m)", fonte: "decisão RA da pesquisa (0,15–0,25 m; faixa 1,10–1,30 m, orçada como média)" },
alturaChuveiro: { valor: 2.20, nivel: "C", rotulo: "Chuveiro elétrico: caixa de ligação direta (m)", fonte: "decisão RA: logo acima do ponto d'água, faixa alta da pesquisa (2,00–2,25 m); ligação direta, sem tomada (NBR 5410 9.5.2.3); no volume, só a caixa do próprio aparelho (9.1.4.2.4)" },
alturaArandelaExt: { valor: 2.00, nivel: "C", rotulo: "Iluminação externa: arandela da porta que dá para fora, do piso ao centro (m)", fonte: "padrão RA (18/12/2026): a altura de fábrica da arandela externa tartaruga da biblioteca (faixa usual 1,80–2,20 m), ao lado da porta, do lado da maçaneta" },
alturaArandelaMax: { valor: 2.40, nivel: "C", rotulo: "Iluminação externa: arandela acima da porta comum, no máximo (m)", fonte: "padrão RA (28/12/2026): 30 cm acima da porta de 2,10 m; acima da porta de vidro ou de correr, nunca" },
afastArandela: { valor: 0.25, nivel: "C", rotulo: "Iluminação externa: do batente da porta ao centro da arandela (m)", fonte: "padrão RA (18/12/2026)" },
alturaRefletor: { valor: 2.40, nivel: "C", rotulo: "Área externa aberta: refletor na parede, do piso ao centro (m)", fonte: "padrão RA (18/12/2026): a altura de fábrica do refletor LED da biblioteca" },
luzExtAreaPorPonto: { valor: 30, nivel: "C", rotulo: "Área externa aberta: um refletor LED 50 W a cada (m²)", fonte: "padrão RA (18/12/2026), no mínimo 1 por área — confira com o cliente o nível de iluminação que ele quer" },
afastBox: { valor: 0.60, nivel: "N", item: "NBR 5410 9.1.4.3.1 + 9.1.2.1 (Figuras 16 a 18)", rotulo: "Banheiro: tomada/interruptor fora dos volumes 0, 1 e 2 — o volume 2 vai 0,60 m além do box/banheira (m)", fonte: o + "; tomada só no volume 3, com DR ≤ 30 mA (9.1.4.3.2 c); 0,60 m da porta de cabine pré-fabricada (9.1.4.3.3)" },
raioVolume1: { valor: 0.60, nivel: "N", item: "NBR 5410 9.1.2.1, Figura 18", rotulo: "Chuveiro sem box modelado: volume 1 = raio em volta da saída do chuveiro (m)", fonte: o },
saidaChuveiro: { valor: 0.30, nivel: "C", rotulo: "Saída do chuveiro: afastamento da parede (m)", fonte: "critério RA (o crivo usual fica a 0,30 m da parede)" },
intVizinha: { valor: 0.60, nivel: "C", rotulo: "Interruptor na parede ao lado da porta (cômodo estreito): até esta distância do batente (m)", fonte: "critério RA (revisão 21/10/2026: lavabo, closet, depósito e corredor de 1 m com a porta no meio da parede curta não têm parede do lado da maçaneta)" },
distBatente: { valor: 0.10, nivel: "C", rotulo: "Interruptor: do batente (vão) à borda da placa (m)", fonte: "critério RA: 10 cm do batente, do lado da maçaneta (prática corrente — nenhuma norma fixa essa distância; referência: " + m + ", 10–15 cm)" },
areaMaxBanhoPecas: { valor: 10, nivel: "C", rotulo: "Cômodo com chuveiro e louça é banheiro até esta área (m²); acima, é quarto com banho integrado", fonte: "critério RA (28/12/2026): separa o banheiro da suíte (chamado \"Suíte\" na planta) do quarto com banho aberto" },
alturaTugBanheiro: { valor: 1.10, nivel: "C", rotulo: "Banheiro: tomada do lavatório (m do piso ao centro)", fonte: "decisão RA da pesquisa (faixa 1,10–1,30 m, acima do tampo e abaixo do espelho); nenhuma tomada baixa no banheiro" },
afastTorneira: { valor: 0.30, nivel: "C", rotulo: "Lavatório: do centro da cuba à tomada ou ao interruptor, na parede (m)", fonte: "critério RA (28/12/2026): fora da torneira e da cuba, onde a mão passa molhada; a NBR 5410 não fixa a distância do lavatório" },
afastCuba: { valor: 0.15, nivel: "C", rotulo: "Lavatório: da borda da cuba à tomada ou ao interruptor (m)", fonte: "critério RA (28/12/2026): na parede do lado da cuba a torneira pode estar longe e a placa ficar encostada na louça" },
distLavatorio: { valor: 1.00, nivel: "C", rotulo: "Banheiro: a tomada fica até esta distância do lavatório (m)", fonte: "critério RA para o \"próximo ao lavatório\" da NBR 5410 9.5.2.2.1 a), que não dá número" },
baixaLavatorio: { valor: 0.60, nivel: "C", rotulo: "Tomada baixa: longe do lavatório, no quarto com banho integrado (m)", fonte: "critério RA (28/12/2026): a água do lavatório escorre pela parede e pelo móvel até a tomada baixa" },
folgaVao: { valor: 0.10, nivel: "C", rotulo: "Ponto: folga mínima do vão de porta/janela (m)", fonte: "decisão RA da pesquisa" },
folgaCanto: { valor: 0.10, nivel: "C", rotulo: "Ponto: folga mínima do canto (m)", fonte: "critério RA" },
atrasPorta: { valor: 0.40, nivel: "C", rotulo: "Faixa atrás da folha aberta, do lado da dobradiça (m)", fonte: "decisão RA da pesquisa (nenhuma tomada atrás da folha aberta)" },
distTue: { valor: 1.50, nivel: "N", item: "NBR 5410 4.2.1.2.3 d)", rotulo: "Tomada de uso específico: no máximo do ponto do aparelho (m)", fonte: o + " (a pesquisa trazia de memória, sem item)" },
correnteExclusivo: { valor: 10, nivel: "N", item: "NBR 5410 9.5.3.1", rotulo: "Aparelho acima desta corrente nominal: circuito independente (A)", fonte: o + " (a pesquisa citava a 4.2.5)" },
afastAgua: { valor: 0.60, nivel: "C", rotulo: "Tomada sobre a pia: longe do ponto d'água (m)", fonte: "decisão RA da pesquisa" },
entrePontos: { valor: 0.30, nivel: "C", rotulo: "Distância mínima entre dois pontos na mesma parede (m)", fonte: "critério RA" },
vaoTugMax: { valor: 5, nivel: "C", rotulo: "Trecho de perímetro sem tomada (alerta acima de, m)", fonte: "decisão RA da pesquisa (\"tão uniformemente quanto possível\", NBR 5410 9.5.2.2.1 d; o número 5 m é decisão RA)" },
correnteT10: { valor: 10, nivel: "C", rotulo: "Aparelho até esta corrente: tomada 10 A (A)", fonte: "critério RA sobre o padrão brasileiro de plugues e tomadas (NBR 14136: tomadas de 10 A e de 20 A): aparelho de até 10 A em tomada de 10 A" },
correnteT20: { valor: 20, nivel: "C", rotulo: "Até esta corrente: tomada 20 A; acima, ligação direta (A)", fonte: "critério RA sobre o padrão NBR 14136 (a maior tomada do padrão é de 20 A): até 20 A em tomada de 20 A; acima, ligação direta" }
};
var r = {
raioCurva: { valor: 6, nivel: "C", rotulo: "Corrugado: raio mínimo da curva (vezes o DN)", fonte: "critério RA: a NBR 5410 6.2.11.1.8 só pede que a curva não reduza a dimensão interna, sem dar o raio (apostilas de cabeamento estruturado — Unicamp/CAISM e IFSC, fonte secundária — pedem 6 vezes o diâmetro interno do duto; nenhuma ficha de corrugado lida traz o número: conferir com o fabricante)" },
rampa: { valor: 0.30, nivel: "C", rotulo: "Mudança de altura do teto: extensão mínima da rampa (m)", fonte: "critério RA: o corrugado sobe inclinado por cima do forro, sem dois joelhos em pé" },
folgaEstrutura: { valor: 0.05, nivel: "C", rotulo: "Eletroduto: folga do pilar e da abertura na laje (m)", fonte: "critério RA (fora do cobrimento e da borda da abertura)" },
folgaTubo: { valor: 0.02, nivel: "C", rotulo: "Eletroduto: folga da face do tubo de água, de esgoto ou de gás (m)", fonte: "critério RA de montagem: a NBR 5410 6.2.9.4.1 pede que mexer em uma linha não danifique a outra, sem dar o número; a distância que a norma de gás pede não foi conferida" },
pesoParede: { valor: 2.1, nivel: "A", rotulo: "1 m de eletroduto embutido na parede (com o rasgo e o chumbamento) vale quantos metros no teto", fonte: "SINAPI MG 06/2026: 91854 (11,09) + 90447 (9,84) + 104766 (18,69) = 39,62 por metro, contra 18,99 da 91834 (no forro)" },
pesoParedeSeca: { valor: 0.6, nivel: "A", rotulo: "Idem, sem rasgo (drywall, furo do bloco)", fonte: "SINAPI MG 06/2026: 91854 (11,09) contra 91834 (18,99)" },
pesoCabo: { valor: 0.85, nivel: "A", rotulo: "Os 3 fios de 2,5 mm² de um circuito, por metro, valem quantos metros de eletroduto no teto", fonte: "SINAPI MG 06/2026: 3 × 91926 (5,44) contra 91834 (18,99)" },
rasgoFracao: { valor: 1 / 3, nivel: "C", rotulo: "Rasgo na horizontal: até que parte da espessura da parede acabada", fonte: "critério RA — sem norma lida com o limite; conferir" },
rasgoMax: { valor: 6, nivel: "C", rotulo: "Rasgo na horizontal: comprimento máximo entre duas caixas (m)", fonte: "critério RA — sem norma lida com o limite; conferir" },
rasgoFolgaVao: { valor: 0.10, nivel: "C", rotulo: "Rasgo na horizontal: folga do vão de porta ou janela e do peitoril (m)", fonte: "critério RA (fora da verga e da contraverga)" },
rasgoFaces: { valor: 0.30, nivel: "C", rotulo: "Rasgo na horizontal: altura entre os cortes das duas faces da mesma parede, no mínimo (m)", fonte: "critério RA (os dois na mesma altura passam de um terço da espessura)" },
diagonalGraus: { valor: 45, nivel: "C", rotulo: "Corte em diagonal na parede: inclinação máxima com a horizontal (graus)", fonte: "critério RA — sem norma lida com o limite; conferir (a volta da descida até a caixa vira duas curvas de 45°, uma longe da outra)" },
diagonalBoca: { valor: 0.17, nivel: "C", rotulo: "Corte em diagonal: trecho reto antes da boca da caixa (m)", fonte: "critério RA de montagem: o corrugado entra de frente na boca do lado, e a curva fica fora da caixa" },
diagonalRaio: { valor: 12, nivel: "C", rotulo: "Corte em diagonal: raio da curva (vezes o DN)", fonte: "critério RA: o dobro do raio mínimo (raioCurva), para o fio passar sem caixa no caminho; onde não cabe, fica o que couber" },
circuitosParede: { valor: 2, nivel: "C", rotulo: "Eletroduto de tomada a tomada: circuitos no máximo", fonte: "critério RA (a caixa 4 × 2 com o dispositivo tem pouco lugar para fio de passagem)" },
entradasCaixa42: { valor: 3, nivel: "C", rotulo: "Caixa 4 × 2 de tomada: eletrodutos no máximo", fonte: "critério RA (um de cada lado e um de cima)" }
};
function s(ha) {
var ia = e(q);
Object.keys(ha || {}).forEach(function (ja) {
var ka = Number(ha[ja]);
if (!ia[ja] || !isFinite(ka)) return;
if (Math.abs(ka - ia[ja].valor) > 1e-9) { ia[ja].valor = ka; ia[ja].nivelOriginal = ia[ja].nivel; ia[ja].nivel = "C"; ia[ja].alterado = true; ia[ja].fonte = "alterado pelo usuário (era " + ia[ja].fonte + ")"; }
});
return ia;
}
var t = "raerp:bim:eletrica-criterios";
function u(ha) {
var ia = ha;
if (ia == null) { try { var ja = a.localStorage, ka = ja && ja.getItem ? ja.getItem(t) : null; ia = ka ? JSON.parse(ka) : {}; } catch (la) { ia = {}; } }
return s(ia && typeof ia === "object" ? ia : {});
}
function v(ha) { return (ha.item ? ha.item + " — " : "") + h(ha.nivel); }
var w = { cozinha: "cozinha_servico", area_servico: "cozinha_servico", area_gourmet: "cozinha_servico", banheiro: "banheiro", lavabo: "banheiro",
sala_estar: "sala_dormitorio", sala_jantar: "sala_dormitorio", dormitorio: "sala_dormitorio", suite: "sala_dormitorio",
varanda: "varanda", garagem: "demais", circulacao: "demais", escada: "demais", despensa: "demais", escritorio: "demais", generico: "demais" };
var x = { cozinha_servico: "cozinha / copa / serviço", banheiro: "banheiro", sala_dormitorio: "sala / dormitório", varanda: "varanda", externa: "área externa", demais: "demais cômodos" };
function y(ha) {
var ia = c(), ja = ia ? ia.classificar(ha) : { id: "generico", rotulo: "Ambiente", casou: false, termo: "" }, ka = ia ? ia.normalizar(ha) : String(ha || "").toLowerCase();
var la = w[ja.id] || "demais";
if (/(^| )copa( |$)/.test(ka)) la = "cozinha_servico";
var ma = /(^| )(quintal|jardim|piscina|calcada|area externa)( |$)/.exec(ka);
if (ma) la = "externa";
return { id: ja.id, rotulo: ja.rotulo, grupo: la, grupoRotulo: x[la], casou: !!ja.casou || !!ma, termo: ja.termo || (ma ? ma[2] : "") };
}
function z(ha, ia) {
ia = ia || q; ha = ha || {};
if (ha.grupo !== "sala_dormitorio" && ha.grupo !== "demais") return { id: null, motivo: "" };
var ja = f(ha.chuveiros, 0) + f(ha.banheiras, 0), ka = f(ha.bacias, 0), la = f(ha.lavatorios, 0), ma = [];
if (ha.chuveiros) ma.push("chuveiro"); if (ha.banheiras) ma.push("banheira"); if (ka) ma.push("bacia"); if (la) ma.push("lavatório");
var na = ja && (ka || la) ? "banheiro" : (ka && !ja ? "lavabo" : null), oa = ma.length > 1 ? ma.slice(0, -1).join(", ") + " e " + ma[ma.length - 1] : ma.join("");
if (!na) return { id: null, motivo: "" };
if (f(ha.camas, 0) > 0 || f(ha.area, 0) > ia.areaMaxBanhoPecas.valor + 1e-9) return { id: null, motivo: oa, integrado: true };
return { id: na, motivo: oa };
}
function A(ha, ia) { var ja = c(), ka = ja && ja.porId ? ja.porId(ha) : null, la = w[ha] || "demais"; return { id: ha, rotulo: ka ? ka.rotulo : ha, grupo: la, grupoRotulo: x[la], casou: true, termo: ia || "", porPecas: true }; }
function B(ha, ia) {
ia = ia || q; var ja = f(ha, 0);
if (ja <= ia.luzAreaBase.valor + 1e-9) return ia.luzVaBase.valor;
return ia.luzVaBase.valor + ia.luzVaPasso.valor * Math.floor((ja - ia.luzAreaBase.valor) / ia.luzAreaPasso.valor + 1e-9);
}
function C(ha, ia, ja, ka) {
ka = ka || q; var la = f(ha, 0), ma;
if (ia) ma = Math.ceil(f(ja, 0) / ka.luzCorredorPasso.valor - 1e-9);
else ma = la <= ka.luzAreaUmPonto.valor + 1e-9 ? 1 : Math.ceil(la / ka.luzAreaPorPonto.valor - 1e-9);
return Math.max(ka.luzMinimo.valor, ma);
}
function D(ha, ia, ja) {
if (/closet|vestir/i.test(String(ja || "")) || ha === "dormitorio" || ha === "suite") return "intimo";
if (ha === "lavabo") return "social";
if (ia === "banheiro") return "intimo";
if (ha === "cozinha" || ha === "area_servico" || ha === "garagem" || ha === "despensa") return "servico";
return "social";
}
function E(ha, ia, ja, ka) {
ka = ka || q; var la = f(ia, 0), ma = f(ja, 0);
if (ha === "cozinha_servico") return Math.max(1, Math.ceil(ma / ka.tugPerimCozinha.valor - 1e-9));
if (ha === "banheiro") return ka.tugBanheiro.valor;
if (ha === "varanda") return ka.tugVaranda.valor;
if (ha === "sala_dormitorio") return Math.max(1, Math.ceil(ma / ka.tugPerimSalaDorm.valor - 1e-9));
if (ha === "externa") return 0;
return la <= ka.tugDemaisArea.valor + 1e-9 ? 1 : Math.max(1, Math.ceil(ma / ka.tugPerimDemais.valor - 1e-9));
}
function F(ha, ia) {
ia = ia || q;
if (ha === "cozinha_servico") return ia.tugPerimCozinha;
if (ha === "banheiro") return ia.tugBanheiro;
if (ha === "varanda") return ia.tugVaranda;
if (ha === "sala_dormitorio") return ia.tugPerimSalaDorm;
return ia.tugDemaisArea;
}
function G(ha, ia, ja) {
ja = ja || q;
if (ha === "cozinha_servico" || ha === "banheiro") { var ka = Math.min(ia, ja.qtdTugMolhada.valor); return ka * ja.vaTugMolhada.valor + (ia - ka) * ja.vaTugDemais.valor; }
return ia * ja.vaTugDemais.valor;
}
var H = { colunas: ["btu_h", "kcal_h", "potencia_W", "potencia_VA"], dados: [[8500, 2125, 1300, 1550], [10000, 2500, 1400, 1650], [12000, 3000, 1600, 1900], [14000, 3500, 1900, 2100], [18000, 4500, 2600, 2860], [21000, 5250, 2800, 3080], [30000, 7500, 3600, 4000]], fonte: l + ", Tabela 9" };
function I(ha) {
var ia = f(ha, 0); if (!(ia > 0)) return null;
var ja = H.dados;
for (var ka = 0; ka < ja.length; ka++) if (ja[ka][0] >= ia - 1e-6) return { W: ja[ka][2], VA: ja[ka][3], btuTabela: ja[ka][0] };
return null;
}
function J(ha) { return ha === true || ha === "true" || ha === 1 || ha === "1" || ha === "sim"; }
var K = [
{ id: "chuveiro_220", rotulo: "Chuveiro elétrico", fam: /^(hid-chuveiro|hid-ducha-eletrica|ra-chuveiro)$/, quando: function (ha, ia) { return J(ha.Eletrico) || J(ia.Eletrico); }, potW: 6000, tensao: 220, altura: "chuveiro", cemig: "Tabela 8A", forcaDireta: true, noVolume: true },
{ id: "forno_embutir", rotulo: "Forno elétrico de embutir", fam: /^ra-coz-torre-quente$/, potW: 4500, tensao: 220, altura: "baixa", cemig: "Tabela 8A", lateral: -0.15 },
{ id: "micro_ondas", rotulo: "Micro-ondas", fam: /^ra-coz-torre-quente$/, quando: function (ha, ia) { return !(ha.Com_micro === false || ia.Com_micro === false); }, potW: 750, tensao: 127, altura: "alta", cemig: "Tabela 8A", lateral: 0.15, sufixo: "mo" },
{ id: "fogao_4_bocas", rotulo: "Cooktop elétrico (4 bocas)", fam: /^ra-coz-inferior$/, quando: function (ha) { return J(ha.Com_cooktop) && f(ha.Comprimento, 0) >= 1.8; }, potW: 4 * 1500, tensao: 220, altura: "baixa", cemig: "Tabela 8A (1.500 W por queimador × 4)", confirmar: "cooktop: confirme se é elétrico (indução) e a potência da placa — se for a gás, apague este ponto", posLocal: "cooktop" },
{ id: "fogao_4_bocas", rotulo: "Cooktop elétrico da ilha", fam: /^ra-coz-ilha$/, quando: function (ha) { return J(ha.Com_cooktop) && f(ha.Comprimento, 0) >= 1.8; }, potW: 4 * 1500, tensao: 220, altura: "baixa", cemig: "Tabela 8A (1.500 W por queimador × 4)", semParede: true },
{ id: "lava_roupas", rotulo: "Máquina de lavar roupas", fam: /^ra-coz-lavadora$/, potW: 1500, tensao: 127, altura: "baixa", cemig: "Tabela 8B" },
{ id: "geladeira_freezer", rotulo: "Geladeira", fam: /^ra-coz-geladeira$/, potW: 300, tensao: 127, altura: "baixa", cemig: "Tabela 8A (duplex 300 W)" },
{ id: "ar_condicionado", rotulo: "Ar-condicionado", fam: /^ra-clim-(evap-[a-z]+|janela)$/, potW: "btu", tensao: 220, altura: "alta", cemig: "Tabela 9" },
{ id: "ar_condensadora", rotulo: "Ar-condicionado (condensadora)", fam: /^ra-clim-condensadora(-multi)?$/, potW: null, tensao: 220, altura: "media", cemig: "placa do fabricante", forcaDireta: true, confirmar: "condensadora: confirme no manual do modelo se a alimentação vem da condensadora ou da evaporadora" },
{ id: "hidromassagem", rotulo: "Banheira de hidromassagem (motor)", fam: /^ra-banho-hidromassagem$/, potW: null, tensao: 220, altura: "baixa", forcaDireta: true, noVolume: true },
{ id: "bomba_dagua", rotulo: "Bomba d'água", fam: /^(hid-bomba|hid-motobomba-centrifuga|hid-bomba-submersivel)$/, potW: null, tensao: 220, altura: "baixa", forcaDireta: true },
{ id: "boiler_eletrico", rotulo: "Aquecedor elétrico de acumulação (boiler)", fam: /^hid-boiler-eletrico$/, potW: null, tensao: 220, altura: "media", cemig: "placa do fabricante (Potencia_W do catálogo do Hidro)", forcaDireta: true, aquecimento: true },
{ id: "bomba_dreno", rotulo: "Bomba de dreno do ar-condicionado", fam: /^ra-clim-bomba-dreno$/, potW: null, tensao: 220, altura: "alta", cemig: "placa do fabricante", confirmar: "bomba de dreno: em muitos modelos ela é alimentada pela própria evaporadora — confirme no manual e apague este ponto se for o caso" }
];
var L = null, M = null, N = -1;
function O(ha, ia, ja) {
var ka = ia[ha.param] !== undefined ? ia[ha.param] : ja[ha.param];
if (ka === undefined) return ha.op === "!=";
if (ha.op === "==") return typeof ha.valor === "boolean" ? J(ka) === ha.valor : ka === ha.valor;
if (ha.op === "!=") return typeof ha.valor === "boolean" ? J(ka) !== ha.valor : ka !== ha.valor;
return ha.op === ">=" ? f(ka, 0) >= ha.valor : false;
}
function P() {
var ha = a.EleAparelhosDados || (typeof require === "function" ? (function () { try { return require("./eleaparelhosdados.js"); } catch (ia) { return null; } })() : null);
if (!ha || !ha.aparelhos) return [];
if (L && M === ha.aparelhos && N === ha.aparelhos.length) return L;
M = ha.aparelhos; N = ha.aparelhos.length;
L = ha.aparelhos.filter(function (ia) { return ia.v2; }).map(function (ia) {
var ja = d(ia.casar && ia.casar.quando);
return { id: ia.id, rotulo: ia.rotulo, fam: new RegExp("^(" + d(ia.casar.fam).join("|") + ")$"), quando: ja.length ? function (ka, la) { return ja.every(function (ma) { return O(ma, ka, la); }); } : null,
potW: ia.potW, tensao: ia.tensaoV, altura: ia.altura_m, cemig: ia.potWFonte, forcaDireta: !!ia.forcaDireta, noVolume: !!ia.noVolume, semParede: !!ia.semParede, confirmar: ia.confirmar || undefined,
lateral: ia.posicao && ia.posicao.lateral_m ? ia.posicao.lateral_m : 0, sufixo: ia.sufixo || undefined, v2: true,
potNivel: ia.potWNivel || undefined, grupoCemig: ia.grupoCemig || undefined, aquecimento: ia.aquecimento != null ? !!ia.aquecimento : undefined };
});
return L;
}
function Q(ha, ia, ja) {
var ka = ia || {}, la = ja || {}, ma = [];
K.concat(P()).forEach(function (na) { if (na.fam.test(String(ha || "")) && (!na.quando || na.quando(ka, la))) ma.push(na); });
return ma;
}
function R(ha, ia) { return /^ra-chuveiro$/.test(String(ha || "")) && !(ia && ia.Eletrico !== undefined && ia.Eletrico !== null && ia.Eletrico !== ""); }
function S(ha, ia, ja, ka) {
ja = ja || q;
if (ka) return { ligacao: "direta", tipoId: null, corrente: ha && ia ? ha / ia : null };
if (!(ha > 0) || !(ia > 0)) return { ligacao: "tomada", tipoId: "t20", corrente: null };
var la = ha / ia;
if (la <= ja.correnteT10.valor + 1e-9) return { ligacao: "tomada", tipoId: "t10", corrente: la };
if (la <= ja.correnteT20.valor + 1e-9) return { ligacao: "tomada", tipoId: "t20", corrente: la };
return { ligacao: "direta", tipoId: null, corrente: la };
}
function T(ha, ia, ja) {
ja = ja || q;
var ka = ha.potW === "btu" ? null : ha.potW, la = ha.potW === "btu" ? I(ia) : null;
if (la) ka = la.W;
var ma = S(ka, ha.tensao, ja, ha.forcaDireta);
var na = !ka || ma.ligacao === "direta" || (ma.corrente != null && ma.corrente > ja.correnteExclusivo.valor + 1e-9);
return { potW: ka, pAr: la, tom: ma, exclusivo: na };
}
function U(ha, ia, ja, ka) {
var la = ia || {}, ma = ja || {}, na = !ha.sufixo, oa = (ka || 1) === 1;
var pa = na ? f(la.Potencia_W, 0) : 0, qa = na ? f(la.Tensao_V, 0) : 0, ra = oa ? f(ma.Potencia_W, 0) : 0, sa = oa ? f(ma.Tensao_V, 0) : 0;
var ta = pa > 0 ? pa : ra, ua = qa > 0 ? qa : sa;
return { potW: ta > 0 && ta !== ha.potW ? ta : 0, tensao: ua > 0 && ua !== ha.tensao ? ua : 0 };
}
function V(ha, ia, ja, ka) {
var la = U(ha, ia, ja, ka); if (!la.potW && !la.tensao) return ha;
var ma = {}; Object.keys(ha).forEach(function (na) { ma[na] = ha[na]; });
if (la.potW) ma.potW = la.potW; if (la.tensao) ma.tensao = la.tensao; ma.placa = la; return ma;
}
function W(ha, ia) {
ia = ia || q;
if (typeof ha === "number" && isFinite(ha)) return ha;
return ha === "media" ? ia.alturaMedia.valor : ha === "alta" ? ia.alturaAlta.valor : ha === "chuveiro" ? ia.alturaChuveiro.valor : ia.alturaBaixa.valor;
}
var X = /guarda-roupa|closet|^ra-coz-|armario|estante|^ra-banho-bancada|^ra-bancada|^ra-marm-bancada-|^hid-pia|^hid-tanque|^hid-lavatorio|^hid-cuba|^ra-lavatorio|^ra-banho-hidromassagem|^ra-lazer-churrasqueira|^hid-bacia|^ra-bacia/;
var Y = /^ra-coz-inferior$|^ra-bancada$|^ra-banho-bancada$|^ra-marm-bancada-|^hid-lavatorio|^hid-cuba-apoio$|^ra-lavatorio/;
var Z = /^hid-lavatorio|^hid-cuba-apoio$|^ra-lavatorio|^ra-banho-bancada$|^ra-marm-bancada-banho$/;
var _ = /^hid-pia-cozinha$|^ra-coz-inferior$|^ra-bancada$|^ra-marm-bancada-cozinha$/;
var $ = /^ra-banho-box$|^ra-banho-hidromassagem$/, aa = /^hid-chuveiro$|^hid-ducha-eletrica$|^ra-chuveiro$/;
var ba = /^hid-bacia|^ra-bacia/, ca = /^ra-banho-hidromassagem$|^hid-banheira/, da = /^ra-mob-cama|^ra-cama|(^|-)(cama|berco|beliche)(-|$)/;
var ea = /^ra-ilum-fita$/;
function fa(ha, ia) {
var ja = {}, ka = [], la = { dono: {}, lados: {} };
d(ha).forEach(function (ma) { if (!ma || !ma.sanca) return; var na = String(ma.sanca) + "|" + String(ma.amb || ""); if (!ja[na]) { ja[na] = []; ka.push(na); } ja[na].push(String(ma.id)); });
ka.forEach(function (ma) {
var na = ja[ma], oa = na.filter(function (pa) { return ia && ia(pa); })[0] || na[0];
na.forEach(function (pa) { la.dono[pa] = oa; });
la.lados[oa] = [oa].concat(na.filter(function (pa) { return pa !== oa; }));
});
return la;
}
var ga = {
NIVEIS: g, CRITERIOS: q, TRAJETO: r, GRUPO: w, ROT_GRUPO: x, APARELHOS: K, AR_CONDICIONADO: H,
FIXO: X, BANCADA: Y, LAVATORIO: Z, PIA: _, BOX: $, CHUVEIRO: aa, BACIA: ba, BANHEIRA: ca, CAMA: da,
NORMA: p, FONTES: { NBR: o, PROCOBRE: i, TCC: j, SINAPI: k, CEMIG: l, ENG360: m },
rotuloNivel: h, citar: v, criterios: s, criteriosObra: u, classificar: y, usoPelasPecas: z, classeDe: A,
FITA: ea, pontoDaSanca: fa, vaIluminacao: B, setorLuz: D, nLuminarias: C, nTug: E, regraTug: F, vaTug: G,
aparelhosDe: Q, chuveiroIndefinido: R, placaDe: U, comPlaca: V, tomadaPara: S, tueDe: T, alturaDe: W, potenciaAr: I, arr: d
};
a.EleRegras = ga;
if (typeof module !== "undefined" && module.exports) module.exports = ga;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
