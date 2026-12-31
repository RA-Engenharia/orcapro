/*RA:cb2c2a2257a37fae988d22d123a8d6ea:98b27e52ac9469f080df91fb6caf15ee*/
(function (a) {
"use strict";
function b(j) { return String(j == null ? "" : j).replace(/[&<>"]/g, function (k) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[k]; }); }
var c = {
vao: { nome: "Vão / largura (m)", destaque: ["vao", "viga"],
oque: "É a largura do galpão: a distância entre as duas fileiras de pilares, de uma parede lateral à outra, medida de eixo a eixo.",
tipico: "Galpões comerciais e industriais costumam ter de 12 a 30 m de largura; acima disso quase sempre se usa estrutura treliçada.",
efeito: "Quanto maior o vão, mais pesado e mais caro: a viga ou a tesoura precisa de seção maior, e o peso por m² cresce mais que a largura. Dobrar o vão pode mais que dobrar o aço de cada pórtico." },
comprimento: { nome: "Comprimento do galpão (m)", destaque: ["comprimento", "porticos"],
oque: "É o tamanho do galpão de frente a fundo, na direção em que os pórticos se repetem. Os pórticos são distribuídos dentro desse comprimento.",
tipico: "Depende do uso: de 20 a 60 m é comum em galpões de pequeno e médio porte.",
efeito: "Cada metro a mais é mais telha, terça, fechamento e contraventamento; o peso total cresce quase na proporção do comprimento, e o custo por m² muda pouco." },
definirPor: { nome: "Definir por", destaque: ["comprimento", "porticos", "espacamento"],
oque: "Escolha como quer informar os pórticos: dizendo QUANTOS pórticos quer (o sistema divide o comprimento em vãos iguais) ou dizendo o ESPAÇAMENTO desejado (o sistema calcula quantos pórticos cabem sem passar desse valor).",
tipico: "Quem já sabe o espaçamento que a telha e a terça aguentam costuma informar o espaçamento; quem quer controlar o número de peças informa a quantidade.",
efeito: "Só muda a forma de informar. O que pesa no custo é o espaçamento final entre os pórticos." },
ajuste: { nome: "Sobra do comprimento", destaque: ["comprimento", "espacamento"],
oque: "Quando o espaçamento desejado não divide o comprimento exatamente, sobra um pedaço. Você escolhe: deixar todos os vãos iguais (um pouco menores que o desejado) ou manter o espaçamento desejado nos vãos do meio e ajustar só os dois vãos das pontas.",
tipico: "Vãos todos iguais é o mais simples de fabricar e montar; ajustar as pontas serve quando o espaçamento do meio precisa ser exato.",
efeito: "Vãos iguais repetem as mesmas peças. Pontas ajustadas criam dois vãos diferentes (terças e correntes de outro comprimento nas extremidades), com pouca diferença de peso." },
peDireito: { nome: "Pé-direito / altura do banzo no pilar (m)", destaque: ["altura", "pilar"],
oque: "É a altura do pilar até onde começa o telhado (o beiral). Nas tesouras e treliças, é a altura do banzo de cima junto ao pilar.",
tipico: "De 6 a 10 m em galpões comuns; mais alto quando há ponte rolante ou estoque empilhado.",
efeito: "Pilar mais alto pesa mais, pega mais vento e pede fundação maior; também aumenta a área de telha e travessa do fechamento lateral." },
inclinacao: { nome: "Inclinação do telhado (%)", destaque: ["inclinacao", "viga"],
oque: "Quanto o telhado sobe a cada 100 cm na horizontal: 10 % quer dizer 10 cm de subida por metro. É o que faz a água escorrer.",
tipico: "Telhas metálicas costumam trabalhar entre 5 e 15 %; o mínimo vem do fabricante da telha. 10 % é um valor muito usado.",
efeito: "Mais inclinação escoa melhor a chuva, mas sobe a cumeeira e aumenta a área do telhado (um pouco mais de peso). Pouca inclinação exige vedação mais cuidadosa." },
espacamento: { nome: "Espaçamento dos pórticos (m)", destaque: ["espacamento", "porticos"],
oque: "É a distância entre um pórtico e o seguinte, ao longo do comprimento do galpão.",
tipico: "De 5 a 8 m em galpões de aço; 6 m é muito comum.",
efeito: "Pórticos mais juntos = mais pórticos e mais fundações, mas terças menores e mais leves; mais afastados = menos pórticos, porém terças mais pesadas. Costuma haver um valor intermediário mais econômico." },
espacamentoDesejado: { nome: "Espaçamento desejado (m)", destaque: ["espacamento", "porticos"],
oque: "É o espaçamento máximo que você quer entre pórticos. O sistema nunca passa dele: divide o comprimento no menor número de vãos que respeita esse valor.",
tipico: "De 5 a 8 m em galpões de aço; 6 m é muito comum.",
efeito: "Menor espaçamento = mais pórticos (mais aço e fundação) e terças mais leves; maior = menos pórticos e terças mais pesadas." },
nPorticos: { nome: "Número de pórticos", destaque: ["porticos", "espacamento"],
oque: "Quantos pórticos (quadros transversais) o galpão tem. O primeiro e o último ficam nas extremidades: N pórticos formam N − 1 vãos.",
tipico: "De 6 a 12 pórticos num galpão de 30 a 60 m.",
efeito: "Cada pórtico a mais soma o peso de um pórtico inteiro e de uma fundação, e diminui o vão das terças." },
base: { nome: "Base dos pilares", destaque: ["base", "pilar"],
oque: "Rotulada: o pilar gira livremente na base e a fundação recebe só forças de empurrar e puxar. Engastada: a base impede o giro e passa também momento (um torque) para a fundação.",
tipico: "Engastada é comum em pórticos de alma cheia; rotulada quando a fundação não pode receber momento ou a estrutura tem o travamento de outro modo.",
efeito: "Engastada costuma deixar o aço do pórtico mais leve, mas pede fundação e placa de base mais robustas; rotulada faz o contrário." },
fechamento: { nome: "Fechamento (laterais e oitões)", destaque: ["fechamento"],
oque: "Fechado: as laterais e as extremidades (oitões) têm telha. Aberto: só o telhado existe.",
tipico: "Galpões industriais e comerciais são quase sempre fechados; coberturas de estacionamento e depósitos abertos usam a opção aberto.",
efeito: "Fechado soma telhas e travessas e muda o vento da NBR 6123 (a pressão interna entra na conta, o que costuma aumentar os esforços); aberto é mais leve." },
contraventamento: { nome: "Contraventamento (vãos das pontas)", destaque: ["contra"],
oque: "É o X de barras (ou cantoneiras) nos vãos das pontas, que impede o galpão de tombar no sentido do comprimento e leva o vento dos oitões até a fundação.",
tipico: "Em geral nos vãos das extremidades, no telhado e nas paredes laterais.",
efeito: "Pesa pouco (poucas barras finas), mas é essencial: sem ele o cálculo acusa mecanismo, ou seja, a estrutura poderia cair para o lado." },
aguas: { nome: "Águas do telhado", destaque: ["inclinacao", "viga"],
oque: "Duas águas: o telhado sobe até a cumeeira no meio e desce do outro lado. Uma água: todo o telhado cai para o mesmo lado.",
tipico: "Duas águas é o mais comum; uma água aparece em galpões encostados em outra construção.",
efeito: "Uma água deixa um lado do pilar mais alto (mais aço e mais vento nele); duas águas distribuem melhor a altura." },
forma: { nome: "Tesoura", destaque: ["tesoura", "banzo"],
oque: "O desenho da treliça do telhado: banzos paralelos (duas águas, banzo de baixo seguindo o telhado) ou trapezoidal (banzo de baixo reto).",
tipico: "Os dois são usuais; trapezoidal é mais simples de fabricar e libera um pé-direito livre constante.",
efeito: "A altura da tesoura e o desenho das barras mudam o peso: tesoura mais alta usa banzos menores, porém mais barras de alma." },
padrao: { nome: "Alma / tipo de treliça", destaque: ["tesoura", "diagonal", "montante"],
oque: "É o arranjo das barras que ligam o banzo de cima ao de baixo: Howe, Pratt ou Warren mudam quais barras trabalham esticadas e quais comprimidas.",
tipico: "Pratt, Howe e Warren são todos usuais; a escolha costuma vir da facilidade de fabricar e da posição das terças.",
efeito: "Muda o número de barras e o comprimento delas; a diferença no peso total costuma ser pequena perto de outras escolhas, como a altura da treliça." },
alturaTrelica: { nome: "Altura da tesoura (m)", destaque: ["tesoura", "altura"],
oque: "É a altura da treliça medida entre o eixo do banzo de cima e o do banzo de baixo. Com 0, o sistema usa um valor de partida em função do vão.",
tipico: "De 1/20 a 1/12 do vão (em um vão de 20 m, de 1,0 a 1,7 m).",
efeito: "Treliça mais alta = banzos mais leves (os esforços nos banzos caem), mas mais barras de alma mais longas e mais flambagem delas; há um ponto intermediário mais econômico." },
subPaineis: { nome: "Painéis de alma por painel de terça", destaque: ["tesoura", "diagonal", "montante"],
oque: "Quantas divisões a mais a alma da tesoura tem dentro de cada trecho entre terças. 0 deixa o sistema escolher.",
tipico: "Zero (automático) atende a maioria dos casos.",
efeito: "Mais painéis = barras de alma mais curtas e leves, porém em maior número e com mais nós para soldar." },
paineis: { nome: "Número de painéis", destaque: ["tesoura", "diagonal", "montante"],
oque: "Em quantos trechos iguais a treliça é dividida ao longo do vão. 0 deixa o sistema escolher.",
tipico: "Zero (automático); ou painéis de cerca de 1,5 a 3 m de comprimento.",
efeito: "Mais painéis = barras mais curtas e leves, mas mais barras e mais nós para fabricar." },
banzo: { nome: "Perfil dos banzos", destaque: ["banzo", "tesoura"],
oque: "O perfil das barras de cima e de baixo da tesoura: são elas que resistem à flexão do vão (uma comprime e outra estica).",
tipico: "Tubos quadrados ou retangulares, perfis U formados a frio ou perfis laminados, conforme o vão.",
efeito: "É a maior parte do peso da tesoura: um perfil maior aumenta o aço; o cálculo mostra se o perfil escolhido passa e o otimizador pode achar o mais leve." },
diagonal: { nome: "Perfil das diagonais", destaque: ["diagonal", "tesoura"],
oque: "O perfil das barras inclinadas da alma, que levam a força cortante da tesoura dos apoios para o meio.",
tipico: "Cantoneiras ou tubos pequenos.",
efeito: "Pesa pouco cada uma, mas são muitas; um perfil muito esbelto reprova por flambagem." },
montante: { nome: "Perfil dos montantes", destaque: ["montante", "tesoura"],
oque: "O perfil das barras verticais da alma, que ligam o banzo de cima ao de baixo.",
tipico: "Cantoneiras ou tubos pequenos.",
efeito: "Pesam pouco; um montante comprimido e esbelto demais não passa na verificação." },
escora: { nome: "Escora do banzo de baixo", destaque: ["escora"],
oque: "A barra longitudinal que liga, de um pórtico a outro, o banzo de baixo das tesouras, impedindo que ele balance para o lado quando o vento o comprime.",
tipico: "Tubo quadrado médio, nas linhas de escora do banzo inferior.",
efeito: "Uma escora fraca reprova por flambagem; uma muito forte só soma aço. O cálculo confere cada uma." },
escoraColuna: { nome: "Escora da coluna", destaque: ["escora", "colunaTrel"],
oque: "A barra longitudinal que liga uma coluna treliçada à seguinte, no plano da parede, travando-a contra o giro para o lado.",
tipico: "Tubo quadrado médio.",
efeito: "Pesa pouco; é ela que mantém as colunas travadas entre pórticos." },
larguraColuna: { nome: "Largura da coluna (m)", destaque: ["colunaTrel", "pilar"],
oque: "Quando a coluna é treliçada (dois banzos ligados por travessas), é a distância entre os eixos dos dois banzos.",
tipico: "De 0,4 a 0,8 m em galpões de médio porte.",
efeito: "Coluna mais larga resiste melhor à flexão com banzos menores, mas ocupa mais espaço e tem barras de travejamento maiores." },
tipoTerca: { nome: "Tipo de terça", destaque: ["terca"],
oque: "Perfil: a terça de chapa dobrada (Ue) ou tubo, de pórtico a pórtico. Treliçada: uma treliça leve (dois banzos e alma em barra redonda em zigue-zague) — a escolha quando os pórticos ficam a mais de 9 m (Manual Gerdau de galpões). Automática: treliçada só acima de 9 m.",
tipico: "Perfil até 9 m entre pórticos; treliçada acima.", efeito: "A treliçada vence vãos maiores com pouco aço, mas tem mais peças e solda." },
secaoColuna: { nome: "Seção do pilar", destaque: ["colunaTrel", "pilar"],
oque: "Plana: dois banzos no plano do pórtico, ligados por travejamento só nesse plano. Espacial: quatro montantes nos cantos de uma seção quadrada ou retangular, com travejamento nas quatro faces e diafragma a cada ~3 m (o pilar treliçado das coberturas grandes).",
tipico: "Plana em galpão leve de serralheria; espacial em pé-direito alto ou quando o pilar precisa de rigidez fora do plano.",
efeito: "A espacial trava a coluna nas duas direções e dispensa parte das escoras; tem mais barras e mais nós para soldar." },
profColuna: { nome: "Profundidade da coluna espacial (m)", destaque: ["colunaTrel"],
oque: "A dimensão da coluna espacial fora do plano do pórtico (ao longo do galpão). Zero = igual à largura (seção quadrada).",
tipico: "Igual à largura.", efeito: "Mais funda = mais rígida fora do plano." },
montanteColuna: { nome: "Montantes da coluna espacial", destaque: ["colunaTrel"],
oque: "O perfil dos quatro montantes (cantos) da coluna espacial.", tipico: "Cantoneira de 1½\" a 3\" ou tubo de 40 a 100 mm.",
efeito: "Leva o peso e o momento do pórtico (pelo binário entre os montantes)." },
painelColuna: { nome: "Altura do painel do travejamento (m)", destaque: ["colunaTrel"],
oque: "A altura de cada trecho do travejamento (as barras em zigue-zague) entre os dois banzos da coluna.",
tipico: "Painéis de cerca de 0,5 a 1 m.",
efeito: "Painéis menores = mais barras curtas; maiores = menos barras mais longas, mais sujeitas a flambar." },
banzoColuna: { nome: "Perfil dos banzos da coluna", destaque: ["colunaTrel", "pilar"],
oque: "O perfil de cada um dos dois banzos da coluna treliçada, que levam a compressão e a flexão do pilar.",
tipico: "Perfis U formados a frio ou perfis laminados.",
efeito: "É o maior peso da coluna; o cálculo confere se passa." },
travejamento: { nome: "Perfil do travejamento", destaque: ["colunaTrel"],
oque: "O perfil das barras em zigue-zague que ligam os dois banzos da coluna treliçada.",
tipico: "Cantoneiras ou tubos pequenos.",
efeito: "Pesa pouco, mas é muita barra; muito esbelta, reprova." },
tercaBorda: { nome: "Terça das faixas de borda", destaque: ["tercas"],
oque: "O perfil das terças que ficam nas bordas do telhado (beirais e oitões), onde o vento puxa o telhado para cima com mais força (NBR 6123).",
tipico: "Costuma ser um perfil um passo mais forte que o das terças internas.",
efeito: "São poucas terças, então o custo extra é pequeno; evita reprovar justamente onde o vento é mais forte." },
terca: { nome: "Perfil das terças", destaque: ["tercas"],
oque: "As terças são as peças que ficam deitadas sobre os pórticos e seguram a telha. Este é o perfil delas (na tesoura leve, o das internas).",
tipico: "Perfil U enrijecido formado a frio, ou tubo retangular, de 150 a 300 mm de altura conforme o vão entre pórticos.",
efeito: "São uma das maiores parcelas do aço de um galpão; o espaçamento entre pórticos e entre terças define a seção necessária." },
espTercas: { nome: "Espaçamento máx. das terças (m)", destaque: ["tercas"],
oque: "A distância máxima entre uma terça e a seguinte ao longo da água do telhado. O sistema distribui as terças respeitando esse máximo.",
tipico: "Em geral entre 1,2 e 2 m; vem do vão que a telha escolhida aguenta (catálogo do fabricante).",
efeito: "Terças mais próximas = mais terças, porém mais leves e com telha mais fina; mais afastadas = menos terças mais fortes e telha mais exigida." },
correntes: { nome: "Linhas de corrente por vão", destaque: ["correntes", "tercas"],
oque: "As correntes são barras redondas que ligam as terças entre si no meio do vão, para que elas não girem nem torçam para o lado. Aqui se escolhe quantas linhas há em cada vão entre pórticos.",
tipico: "O módulo escolhe pela regra do cálculo (trecho livre da terça até 2 m entre correntes ancoradas): em vão de 6 m, em geral 2 linhas.",
efeito: "Pesam muito pouco e permitem terças bem mais leves; poucas correntes obrigam a terça maior." },
tapamento: { nome: "Coluna de tapamento", destaque: ["tapamento"],
oque: "São pilares secundários nos oitões (frente e fundo), entre os pilares principais, que seguram o fechamento e o vento naquele trecho.",
tipico: "Um perfil por trecho de 4 a 6 m de oitão.",
efeito: "Pesam pouco; sem elas a travessa do fechamento teria um vão grande demais." },
barraCv: { nome: "Barra do X (contraventamento)", destaque: ["contra"],
oque: "A barra redonda que forma o X do contraventamento. Trabalha só esticada: quando o vento empurra, a diagonal que estica segura.",
tipico: "Barras de 12 a 20 mm.",
efeito: "Pesa pouco; barra fina demais reprova por alongamento." },
cantoneiraCv: { nome: "Cantoneira do X (contraventamento)", destaque: ["contra"],
oque: "A cantoneira usada no lugar da barra redonda no X do contraventamento, quando escolhida a opção 'X de cantoneira'.",
tipico: "Cantoneiras de 50 a 76 mm de aba.",
efeito: "Mais rígida que a barra redonda, porém um pouco mais pesada." },
x0: { nome: "Origem X (m)", destaque: ["origem"],
oque: "Onde o galpão fica no modelo em 3D, na direção da largura: a posição do canto de partida. Só desloca o desenho.",
tipico: "Zero, salvo quando há outras construções no modelo.",
efeito: "Nenhum: não muda o peso nem o custo, só a posição no desenho." },
z0: { nome: "Origem Z (m)", destaque: ["origem"],
oque: "Onde o galpão fica no modelo em 3D, na direção do comprimento: a posição do canto de partida. Só desloca o desenho.",
tipico: "Zero, salvo quando há outras construções no modelo.",
efeito: "Nenhum: não muda o peso nem o custo, só a posição no desenho." },
cota: { nome: "Cota da base (m)", destaque: ["cota", "base"],
oque: "A altura, no modelo em 3D, em que ficam as bases dos pilares (o nível do piso acabado ou da fundação).",
tipico: "Zero, ou o nível do terreno do projeto.",
efeito: "Nenhum no peso ou no custo da estrutura: só a posição vertical no modelo." },
pilar: { nome: "Perfil dos pilares", destaque: ["pilar"],
oque: "O perfil das colunas que seguram o telhado e levam as cargas até a fundação.",
tipico: "Perfis de alma cheia soldados ou laminados, de 250 a 600 mm de altura, conforme vão e pé-direito.",
efeito: "É uma das maiores parcelas do aço do pórtico; o cálculo confere a flexão e a flambagem e mostra o que não passa." },
viga: { nome: "Perfil das vigas", destaque: ["viga"],
oque: "O perfil das vigas inclinadas do telhado, que vão de um pilar ao outro passando pela cumeeira.",
tipico: "Perfis de alma cheia, de altura um pouco menor que a do pilar.",
efeito: "Junto com os pilares, é o grosso do aço do pórtico. Vão maior pede perfil maior." }
};
var d = { nome: "", destaque: [],
oque: "Dado técnico de partida deste tipo de pórtico. O sistema usa o valor que você deixar aqui como ponto de partida do desenho e do cálculo.",
tipico: "Os valores de partida já preenchidos são proporções usuais de projeto; troque só se tiver um motivo.",
efeito: "Pode mudar o peso e o custo; o cálculo da estrutura confere o resultado e mostra o que não passa." };
var e = "#e9732b";
function f(j) {
var k = {}; (j || []).forEach(function (H) { k[H] = true; });
function l() { for (var H = 0; H < arguments.length; H++) if (k[arguments[H]]) return true; return false; }
function m(H, I) { return H ? 'stroke="' + e + '" stroke-width="' + (I || 2.6) + '" opacity="1"' : 'stroke="currentColor" stroke-width="1.3" opacity=".55"'; }
function n(H, I, J, K, L, M) { return '<line x1="' + H + '" y1="' + I + '" x2="' + J + '" y2="' + K + '" ' + m(L, M) + ' stroke-linecap="round"/>'; }
function o(H, I, J, K, L) { return '<text x="' + H + '" y="' + I + '" font-size="8" text-anchor="' + (L || "middle") + '" fill="' + (K ? e : "currentColor") + '" opacity="' + (K ? 1 : 0.7) + '" font-family="system-ui,sans-serif">' + b(J) + "</text>"; }
function p(H, I, J, K, L) { var M = [n(H, I, J, K, L, 1.8)], N = J - H, O = K - I, P = Math.sqrt(N * N + O * O) || 1, Q = N / P, R = O / P, S = L ? e : "currentColor";
[[H, I, 1], [J, K, -1]].forEach(function (T) { var U = T[0], V = T[1], W = T[2]; M.push('<polygon points="' + U + "," + V + " " + (U + W * (4 * Q - 2 * R)) + "," + (V + W * (4 * R + 2 * Q)) + " " + (U + W * (4 * Q + 2 * R)) + "," + (V + W * (4 * R - 2 * Q)) + '" fill="' + S + '" opacity="' + (L ? 1 : 0.55) + '"/>'); }); return M.join(""); }
var q = [], r, s = [24, 57, 90, 123, 156];
function t(H) { return H <= 90 ? 82 - (H - 24) * 30 / 66 : 52 + (H - 90) * 30 / 66; }
var u = l("tesoura", "banzo", "diagonal", "montante");
q.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 170" width="100%" role="img" aria-label="Desenho do galpão com a parte do campo em destaque" data-ajuda-svg="1">');
q.push(o(90, 12, "Vista de frente", false));
if (k.fechamento) { for (r = 0; r < 9; r++) q.push(n(24 + r * 15, 128, 24 + r * 15 + 0, t(24 + r * 15) + 0, true, 1.1)); }
q.push(n(8, 128, 172, 128, l("cota"), l("cota") ? 2.6 : 1.3));
q.push(n(24, 128, 24, 82, l("pilar", "altura", "colunaTrel"), l("colunaTrel") ? 2.2 : 2.6) + n(156, 128, 156, 82, l("pilar", "altura", "colunaTrel"), l("colunaTrel") ? 2.2 : 2.6));
if (k.colunaTrel) { q.push(n(31, 128, 31, 88, true, 1.6) + n(149, 128, 149, 88, true, 1.6)); for (r = 0; r < 5; r++) { var v = 128 - r * 8; q.push(n(24, v, 31, v - 8, true, 1.1) + n(149, v, 156, v - 8, true, 1.1)); } }
q.push(n(24, 82, 90, 52, l("viga", "banzo", "inclinacao", "tesoura")) + n(90, 52, 156, 82, l("viga", "banzo", "inclinacao", "tesoura")));
q.push(n(24, 94, 156, 94, l("banzo", "tesoura")));
s.forEach(function (H, I) {
q.push(n(H, 94, H, t(H), l("montante", "tesoura") && u, 1.8));
if (I < 4) q.push(n(H, 94, s[I + 1], t(s[I + 1]), l("diagonal", "tesoura") && u, 1.6));
});
for (r = 0; r < 7; r++) { var w = 24 + r * 22, x = t(w); q.push('<circle cx="' + w + '" cy="' + (x - 2) + '" r="' + (k.tercas ? 3 : 2) + '" ' + (k.tercas ? 'fill="' + e + '"' : 'fill="currentColor" opacity=".55"') + "/>"); }
if (k.base) { q.push('<rect x="19" y="127" width="10" height="3" fill="' + e + '"/><rect x="151" y="127" width="10" height="3" fill="' + e + '"/>'); }
if (k.cota) { q.push(p(14, 138, 14, 128, true) + o(14, 148, "cota", true) + n(8, 138, 20, 138, true, 1.6)); }
q.push(p(24, 140, 156, 140, l("vao")) + o(90, 152, "vão", l("vao")));
if (k.altura) { q.push(p(12, 128, 12, 82, true) + o(12, 78, "altura", true)); }
if (k.inclinacao) { q.push(n(156, 82, 176, 82, true, 1) + n(156, 82, 176, 70, true, 2.4) + o(170, 92, "i %", true)); }
var y = 196, z = 316, A = 34, B = 100, C = 6;
q.push(o(256, 12, "Vista de cima", false));
for (r = 0; r < 7; r++) { var D = A + r * (B - A) / 6; q.push(n(y, D, z, D, k.tercas, 1.6)); }
for (r = 0; r < C; r++) { var E = y + r * (z - y) / (C - 1); q.push(n(E, A, E, B, l("porticos") || (k.espacamento && r < 2) || (k.pilar && false), l("porticos") ? 2.4 : 1.8)); }
if (k.contra) { var F = (z - y) / (C - 1); [0, C - 2].forEach(function (H) { var I = y + H * F, J = I + F; q.push(n(I, A, J, B, true, 2) + n(J, A, I, B, true, 2)); }); }
if (k.escora) { q.push('<line x1="' + y + '" y1="' + ((A + B) / 2) + '" x2="' + z + '" y2="' + ((A + B) / 2) + '" stroke="' + e + '" stroke-width="2.4" stroke-dasharray="5 3"/>'); }
if (k.correntes) { for (r = 0; r < C - 1; r++) { var G = y + (r + 0.5) * (z - y) / (C - 1); q.push(n(G, A, G, B, true, 1.3)); } }
if (k.tapamento) { [0, 1, 2].forEach(function (H) { q.push('<circle cx="' + y + '" cy="' + (A + (H + 1) * (B - A) / 4) + '" r="3.4" fill="' + e + '"/><circle cx="' + z + '" cy="' + (A + (H + 1) * (B - A) / 4) + '" r="3.4" fill="' + e + '"/>'); }); }
if (k.fechamento) { q.push(n(y, A, z, A, true, 3) + n(y, B, z, B, true, 3) + n(y, A, y, B, true, 3) + n(z, A, z, B, true, 3)); }
if (l("comprimento")) q.push(p(y, 24, z, 24, true) + o((y + z) / 2, 21, "comprimento", true));
if (k.espacamento) q.push(p(y, B + 10, y + (z - y) / (C - 1), B + 10, true) + o(y + (z - y) / (C - 1) / 2, B + 22, "espaç.", true));
if (k.porticos) q.push(o((y + z) / 2, B + 14, "pórticos", true));
if (k.vao) q.push(p(y - 8, A, y - 8, B, true) + o(y - 12, (A + B) / 2 + 3, "vão", true, "end"));
if (k.origem) { q.push(p(y, B + 10, y + 34, B + 10, true) + o(y + 34, B + 20, "Z", true) + p(y - 12, B, y - 12, B - 34, true) + o(y - 16, B - 36, "X", true, "end") + '<circle cx="' + y + '" cy="' + B + '" r="3.2" fill="' + e + '"/>'); }
q.push("</svg>");
return q.join("");
}
function g(j) { return !!c[j]; }
function h(j, k) {
k = k || {};
var l = c[j] || d, m = l.nome || k.rotulo || j;
return '<div class="mpo-ajuda" data-mpo-ajuda="' + b(j) + '"><div class="mpo-ajuda-cab"><h4>' + b(m) + '</h4><button type="button" data-mpo-voltar="1">Voltar ao resumo</button></div>' +
'<div class="mpo-ajuda-svg">' + f(l.destaque) + "</div>" +
(k.valor != null && k.valor !== "" ? '<p class="mpo-ajuda-val">Valor agora: <b>' + b(k.valor) + "</b></p>" : "") +
'<dl><dt>O que é</dt><dd>' + b(l.oque) + "</dd><dt>Valor típico no Brasil</dt><dd>" + b(l.tipico) + "</dd><dt>Efeito no peso e no custo</dt><dd>" + b(l.efeito) + "</dd></dl></div>";
}
var i = { AJUDA_CAMPOS: c, GENERICO: d, svg: f, cartao: h, tem: g };
a.MetalPorticosAjuda = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
