/* =====================================================================
 * eleregras.js — PONTOS ELÉTRICOS POR AMBIENTE: as REGRAS com o nível de fonte (21/10/2026). Motor PURO, ES5.
 *
 * Pesquisa de origem: docs/eletrica/pesquisa/ (RESUMO.md, REGRAS-AMBIENTE.md, dados/pontos-por-ambiente.json — ramo
 * claude/pesquisa-eletrica). O teste tools/test-ele-pontos.js confere cada número daqui contra aquele JSON: número de
 * norma que muda aqui sem mudar lá (ou o contrário) derruba o teste.
 *
 * NBR 5410:2004 — CONFERIDA NO TEXTO (21/10/2026): o Rogério forneceu uma cópia que NÃO é exemplar licenciado à RA
 *   (exemplarLicenciado: false). Daqui só saem VALORES com o item (nunca o texto, nunca o PDF arquivado, nunca quem comprou).
 *   Cada regra que a pesquisa trazia por fonte secundária (Procobre/H. Moreno, TCC UNIFACIG) foi lida no item da norma
 *   (páginas da cópia renderizadas e lidas): 9.5.2.1.1, 9.5.2.1.2, 9.5.2.2.1 a)-e), 9.5.2.2.2, 9.5.2.3, 9.5.3.1,
 *   4.2.1.2.3 c)/d), 9.1.2.1 + Figuras 16-18 (volumes), 9.1.4.2.4, 9.1.4.3.1-9.1.4.3.3. Os NÚMEROS da pesquisa batem; os
 *   ITENS de algumas regras estavam errados ou "de memória" e foram trocados: circuito independente acima de 10 A é a
 *   9.5.3.1 (não a 4.2.5); a TUE a no máximo 1,5 m é a 4.2.1.2.3 d) (estava "sem fonte"); o afastamento do box é o VOLUME 2
 *   (0,60 m além do volume 1) e, sem box, o volume 1 é o raio de 0,60 m em volta da saída do chuveiro (Figura 18) — antes o
 *   motor usava um box "usual" de 0,90 m, que deixava a tomada perto demais.
 *
 * NÍVEIS (vão para a tela; ninguém lê "3,5 m" sem saber de onde veio):
 *   A  fonte primária lida (SINAPI MG 06/2026 — descrições das composições; CEMIG ND-5.1 rev. MAR/2026 — tabelas)
 *   N  NBR 5410:2004, item LIDO (exemplarLicenciado: false — só o valor com o item)
 *   S  NBR 5410 por FONTE SECUNDÁRIA — conferir (nenhuma regra usa mais: todas foram conferidas no item)
 *   C  critério RA (prática de projeto, decisão a aprovar pelo RT; editável neste aparelho)
 *   X  sem fonte lida — valor usual de projeto, conferir
 *
 * O NOME do ambiente é classificado pelo js/esqregras.js (o mesmo classificador das esquadrias — não duplica) e o tipo vira
 * o GRUPO da regra de tomadas (9.5.2.2.1): cozinha_servico · banheiro · sala_dormitorio · varanda · externa · demais.
 *   EleRegras.classificar(nome) → { id, rotulo, grupo, casou, termo }
 *   EleRegras.criterios(sobre) · nTug(grupo, area, perimetro, C) · vaIluminacao(area, C) · nLuminarias(area, alongado, comp, C)
 *   EleRegras.vaTug(grupo, n, C) · aparelhoDe(famId, valores, inst) · tomadaPara(potW, tensaoV, C) · potenciaAr(btu)
 * Teste: node tools/test-ele-pontos.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function ER() { return dep("EsqRegras", "./esqregras.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }

  var NIVEIS = {
    A: "fonte primária lida (SINAPI MG 06/2026 / CEMIG ND-5.1 / NBR 9050:2020)",
    N: "NBR 5410:2004, item lido",
    S: "fonte secundária lida — conferir no texto da norma",
    C: "critério RA (prática de projeto, editável)",
    X: "sem fonte lida — conferir"
  };
  function rotuloNivel(n) { var k = String(n || "").charAt(0); return NIVEIS[k] || NIVEIS.X; }

  var F_PROCOBRE = "Procobre/H. Moreno, apostila \"Instalações elétricas em edifícios — NBR 5410\" (fonte secundária)";
  var F_TCC = "Câmara & Lima, TCC UNIFACIG (transcreve o item; fonte secundária)";
  var F_SINAPI = "SINAPI MG 06/2026, descrição das composições";
  var F_CEMIG = "CEMIG ND-5.1 rev. MAR/2026";
  var F_ENG360 = "engenharia360 (blog; sem item de norma)";
  var CONFERIR = " — conferir na NBR 5410";
  var F_NBR = "ABNT NBR 5410:2004, item lido";
  var NORMA = { id: "ABNT NBR 5410:2004", exemplarLicenciado: false, conferidaEm: "2026-10-21", obs: "só valores com o item; o PDF não é arquivado; sem identificação de comprador" };

  /* ------------------------------------------------------------------ CRITÉRIOS (os de nível C/X editáveis na tela) */
  var CRITERIOS = {
    luzMinimo: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.1.1", rotulo: "Pontos de luz no teto por cômodo (mínimo)", fonte: F_NBR },
    luzVaBase: { valor: 100, nivel: "N", item: "NBR 5410 9.5.2.1.2 a)", rotulo: "Carga mínima de iluminação até a área base (VA)", fonte: F_NBR },
    luzAreaBase: { valor: 6, nivel: "N", item: "NBR 5410 9.5.2.1.2 a)", rotulo: "Área base da carga de iluminação (m²)", fonte: F_NBR },
    luzVaPasso: { valor: 60, nivel: "N", item: "NBR 5410 9.5.2.1.2 b)", rotulo: "Acréscimo de carga por passo de área inteiro (VA)", fonte: F_NBR },
    luzAreaPasso: { valor: 4, nivel: "N", item: "NBR 5410 9.5.2.1.2 b)", rotulo: "Passo de área (m² inteiros)", fonte: F_NBR },
    luzAreaUmPonto: { valor: 12, nivel: "C", rotulo: "Luminárias: um ponto central até esta área (m²)", fonte: "decisão RA da pesquisa (a NBR 5410 só exige 1 ponto); projeto luminotécnico manda" },
    luzAreaPorPonto: { valor: 9, nivel: "C", rotulo: "Luminárias: acima disso, um ponto a cada (m²)", fonte: "decisão RA da pesquisa (aprovar com o RT)" },
    luzCorredorPasso: { valor: 3, nivel: "C", rotulo: "Corredor: um ponto a cada (m de comprimento)", fonte: "decisão RA da pesquisa (aprovar com o RT)" },
    alongado: { valor: 2.5, nivel: "C", rotulo: "Ambiente alongado (comprimento ÷ largura) vira corredor", fonte: "critério RA" },
    tugPerimCozinha: { valor: 3.5, nivel: "N", item: "NBR 5410 9.5.2.2.1 b)", rotulo: "Cozinha/copa/serviço: 1 tomada a cada (m de perímetro, ou fração)", fonte: F_NBR },
    tugMinBancadaPia: { valor: 2, nivel: "N", item: "NBR 5410 9.5.2.2.1 b)", rotulo: "Cozinha: tomadas acima da bancada da pia (mínimo)", fonte: F_NBR },
    tugBanheiro: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.2.1 a)", rotulo: "Banheiro: tomadas próximo ao lavatório, atendidas as restrições de 9.1 (mínimo)", fonte: F_NBR },
    tugVaranda: { valor: 1, nivel: "N", item: "NBR 5410 9.5.2.2.1 c)", rotulo: "Varanda: tomadas (mínimo)", fonte: F_NBR },
    tugPerimSalaDorm: { valor: 5, nivel: "N", item: "NBR 5410 9.5.2.2.1 d)", rotulo: "Sala/dormitório: 1 tomada a cada (m de perímetro, ou fração)", fonte: F_NBR },
    tugDemaisArea: { valor: 6, nivel: "N", item: "NBR 5410 9.5.2.2.1 e)", rotulo: "Demais cômodos: até esta área, 1 tomada (m²; até 2,25 m² ela pode ficar fora, a ≤ 0,80 m da porta)", fonte: F_NBR },
    tugPerimDemais: { valor: 5, nivel: "N", item: "NBR 5410 9.5.2.2.1 e)", rotulo: "Demais cômodos acima da área: 1 tomada a cada (m de perímetro)", fonte: F_NBR },
    vaTugMolhada: { valor: 600, nivel: "N", item: "NBR 5410 9.5.2.2.2 a)", rotulo: "Potência por tomada em cozinha/serviço/banheiro, primeiras (VA)", fonte: F_NBR },
    qtdTugMolhada: { valor: 3, nivel: "N", item: "NBR 5410 9.5.2.2.2 a)", rotulo: "… quantas tomadas a 600 VA (as demais a 100 VA)", fonte: F_NBR + " (a norma admite 600 VA só até 2 pontos quando o conjunto passa de 6 tomadas; o motor fica no conservador, 3 × 600 VA)" },
    vaTugDemais: { valor: 100, nivel: "N", item: "NBR 5410 9.5.2.2.2 b)", rotulo: "Potência por tomada nos demais cômodos e excedentes (VA)", fonte: F_NBR },
    alturaBaixa: { valor: 0.30, nivel: "A", rotulo: "Tomada baixa (m do piso ao centro)", fonte: F_SINAPI + " 91998-92001 \"TOMADA BAIXA … (0,30 M DO PISO)\"" },
    alturaMedia: { valor: 1.20, nivel: "C", rotulo: "Tomada média (m)", fonte: "padrão RA adotado pelo Rogério em 20/11/2026 (modelo de referência: baixa 30 / média 120 / alta 210 cm); a " + F_SINAPI + " 91994-91997 orça \"TOMADA MÉDIA … (1,30 M DO PISO)\" — mesma composição" },
    alturaAlta: { valor: 2.10, nivel: "C", rotulo: "Tomada alta (m)", fonte: "padrão RA adotado pelo Rogério em 20/11/2026 (modelo de referência: baixa 30 / média 120 / alta 210 cm); a " + F_SINAPI + " 91990-91993 orça \"TOMADA ALTA … (2,00 M DO PISO)\" — mesma composição" },
    alturaInterruptor: { valor: 1.00, nivel: "A", item: "NBR 9050:2020 4.6.9, Figura 26", rotulo: "Interruptor (m do piso)", fonte: "ABNT NBR 9050:2020, 4.6.9 e Figura 26 (interruptor de 0,60 a 1,00 m; adotado o topo da faixa) — a NBR 5410:2004 não fixa altura. ⚠ UMA altura para o \"Lançar pontos\" e a \"Ligação da iluminação\" (integração n23, 23/10/2026: eram 1,20 m aqui e 1,00 m lá — dois interruptores na mesma porta em alturas diferentes)" },
    sobreBancada: { valor: 0.20, nivel: "C", rotulo: "Tomada sobre bancada: acima do tampo (m)", fonte: "decisão RA da pesquisa (0,15–0,25 m; faixa 1,10–1,30 m, orçada como média)" },
    alturaChuveiro: { valor: 2.20, nivel: "C", rotulo: "Chuveiro elétrico: caixa de ligação direta (m)", fonte: "decisão RA: logo acima do ponto d'água, faixa alta da pesquisa (2,00–2,25 m); ligação direta, sem tomada (NBR 5410 9.5.2.3); no volume, só a caixa do próprio aparelho (9.1.4.2.4)" },
    /* ⚠ ILUMINAÇÃO EXTERNA — padrão RA (pedido do Rogério, 18/12/2026: "pontos de iluminação externas também para não ficar escuro, daí você vai
       estabelecer um padrão"). A NBR 5410 não fixa ponto de luz fora da edificação: são critérios RA, editáveis aqui */
    alturaArandelaExt: { valor: 2.00, nivel: "C", rotulo: "Iluminação externa: arandela da porta que dá para fora, do piso ao centro (m)", fonte: "padrão RA (18/12/2026): a altura de fábrica da arandela externa tartaruga da biblioteca (faixa usual 1,80–2,20 m), ao lado da porta, do lado da maçaneta" },
    alturaArandelaMax: { valor: 2.40, nivel: "C", rotulo: "Iluminação externa: arandela acima da porta comum, no máximo (m)", fonte: "padrão RA (28/12/2026): 30 cm acima da porta de 2,10 m; acima da porta de vidro ou de correr, nunca" },
    afastArandela: { valor: 0.25, nivel: "C", rotulo: "Iluminação externa: do batente da porta ao centro da arandela (m)", fonte: "padrão RA (18/12/2026)" },
    alturaRefletor: { valor: 2.40, nivel: "C", rotulo: "Área externa aberta: refletor na parede, do piso ao centro (m)", fonte: "padrão RA (18/12/2026): a altura de fábrica do refletor LED da biblioteca" },
    luzExtAreaPorPonto: { valor: 30, nivel: "C", rotulo: "Área externa aberta: um refletor LED 50 W a cada (m²)", fonte: "padrão RA (18/12/2026), no mínimo 1 por área — confira com o cliente o nível de iluminação que ele quer" },
    afastBox: { valor: 0.60, nivel: "N", item: "NBR 5410 9.1.4.3.1 + 9.1.2.1 (Figuras 16 a 18)", rotulo: "Banheiro: tomada/interruptor fora dos volumes 0, 1 e 2 — o volume 2 vai 0,60 m além do box/banheira (m)", fonte: F_NBR + "; tomada só no volume 3, com DR ≤ 30 mA (9.1.4.3.2 c); 0,60 m da porta de cabine pré-fabricada (9.1.4.3.3)" },
    raioVolume1: { valor: 0.60, nivel: "N", item: "NBR 5410 9.1.2.1, Figura 18", rotulo: "Chuveiro sem box modelado: volume 1 = raio em volta da saída do chuveiro (m)", fonte: F_NBR },
    saidaChuveiro: { valor: 0.30, nivel: "C", rotulo: "Saída do chuveiro: afastamento da parede (m)", fonte: "critério RA (o crivo usual fica a 0,30 m da parede)" },
    intVizinha: { valor: 0.60, nivel: "C", rotulo: "Interruptor na parede ao lado da porta (cômodo estreito): até esta distância do batente (m)", fonte: "critério RA (revisão 21/10/2026: lavabo, closet, depósito e corredor de 1 m com a porta no meio da parede curta não têm parede do lado da maçaneta)" },
    distBatente: { valor: 0.10, nivel: "C", rotulo: "Interruptor: do batente (vão) à borda da placa (m)", fonte: "critério RA: 10 cm do batente, do lado da maçaneta (prática corrente — nenhuma norma fixa essa distância; referência: " + F_ENG360 + ", 10–15 cm)" },
    /* ⚠ O USO PELAS PEÇAS e a tomada do banheiro (28/12/2026, pedido do Rogério sobre um projeto dele): ver usoPelasPecas, abaixo */
    areaMaxBanhoPecas: { valor: 10, nivel: "C", rotulo: "Cômodo com chuveiro e louça é banheiro até esta área (m²); acima, é quarto com banho integrado", fonte: "critério RA (28/12/2026): separa o banheiro da suíte (chamado \"Suíte\" na planta) do quarto com banho aberto" },
    alturaTugBanheiro: { valor: 1.10, nivel: "C", rotulo: "Banheiro: tomada do lavatório (m do piso ao centro)", fonte: "decisão RA da pesquisa (faixa 1,10–1,30 m, acima do tampo e abaixo do espelho); nenhuma tomada baixa no banheiro" },
    afastTorneira: { valor: 0.30, nivel: "C", rotulo: "Lavatório: do centro da cuba à tomada ou ao interruptor, na parede (m)", fonte: "critério RA (28/12/2026): fora da torneira e da cuba, onde a mão passa molhada; a NBR 5410 não fixa a distância do lavatório" },
    afastCuba: { valor: 0.15, nivel: "C", rotulo: "Lavatório: da borda da cuba à tomada ou ao interruptor (m)", fonte: "critério RA (28/12/2026): na parede do lado da cuba a torneira pode estar longe e a placa ficar encostada na louça" },
    distLavatorio: { valor: 1.00, nivel: "C", rotulo: "Banheiro: a tomada fica até esta distância do lavatório (m)", fonte: "critério RA para o \"próximo ao lavatório\" da NBR 5410 9.5.2.2.1 a), que não dá número" },
    baixaLavatorio: { valor: 0.60, nivel: "C", rotulo: "Tomada baixa: longe do lavatório, no quarto com banho integrado (m)", fonte: "critério RA (28/12/2026): a água do lavatório escorre pela parede e pelo móvel até a tomada baixa" },
    folgaVao: { valor: 0.10, nivel: "C", rotulo: "Ponto: folga mínima do vão de porta/janela (m)", fonte: "decisão RA da pesquisa" },
    folgaCanto: { valor: 0.10, nivel: "C", rotulo: "Ponto: folga mínima do canto (m)", fonte: "critério RA" },
    atrasPorta: { valor: 0.40, nivel: "C", rotulo: "Faixa atrás da folha aberta, do lado da dobradiça (m)", fonte: "decisão RA da pesquisa (nenhuma tomada atrás da folha aberta)" },
    distTue: { valor: 1.50, nivel: "N", item: "NBR 5410 4.2.1.2.3 d)", rotulo: "Tomada de uso específico: no máximo do ponto do aparelho (m)", fonte: F_NBR + " (a pesquisa trazia de memória, sem item)" },
    correnteExclusivo: { valor: 10, nivel: "N", item: "NBR 5410 9.5.3.1", rotulo: "Aparelho acima desta corrente nominal: circuito independente (A)", fonte: F_NBR + " (a pesquisa citava a 4.2.5)" },
    afastAgua: { valor: 0.60, nivel: "C", rotulo: "Tomada sobre a pia: longe do ponto d'água (m)", fonte: "decisão RA da pesquisa" },
    entrePontos: { valor: 0.30, nivel: "C", rotulo: "Distância mínima entre dois pontos na mesma parede (m)", fonte: "critério RA" },
    vaoTugMax: { valor: 5, nivel: "C", rotulo: "Trecho de perímetro sem tomada (alerta acima de, m)", fonte: "decisão RA da pesquisa (\"tão uniformemente quanto possível\", NBR 5410 9.5.2.2.1 d; o número 5 m é decisão RA)" },
    correnteT10: { valor: 10, nivel: "C", rotulo: "Aparelho até esta corrente: tomada 10 A (A)", fonte: "critério RA sobre o padrão brasileiro de plugues e tomadas (NBR 14136: tomadas de 10 A e de 20 A): aparelho de até 10 A em tomada de 10 A" },
    correnteT20: { valor: 20, nivel: "C", rotulo: "Até esta corrente: tomada 20 A; acima, ligação direta (A)", fonte: "critério RA sobre o padrão NBR 14136 (a maior tomada do padrão é de 20 A): até 20 A em tomada de 20 A; acima, ligação direta" }
  };
  /* ⚠ O TRAJETO DO CORRUGADO (29/12/2026, pedido #244: "não faz 90 graus, tem que fazer uma angulação certinho"): os números de como o eletroduto anda na laje, no
     forro e na parede (js/eletracado.js). Nenhuma ficha lida do fabricante dá o raio mínimo do corrugado de PVC — a do reforçado só diz que ele curva com
     facilidade; são critérios RA declarados aqui, não norma. Não são editáveis na tela: mudar um muda o desenho e a medida de todo projeto novo. */
  var TRAJETO = {
    raioCurva: { valor: 6, nivel: "C", rotulo: "Corrugado: raio mínimo da curva (vezes o DN)", fonte: "critério RA: a NBR 5410 6.2.11.1.8 só pede que a curva não reduza a dimensão interna, sem dar o raio (apostilas de cabeamento estruturado — Unicamp/CAISM e IFSC, fonte secundária — pedem 6 vezes o diâmetro interno do duto; nenhuma ficha de corrugado lida traz o número: conferir com o fabricante)" },
    rampa: { valor: 0.30, nivel: "C", rotulo: "Mudança de altura do teto: extensão mínima da rampa (m)", fonte: "critério RA: o corrugado sobe inclinado por cima do forro, sem dois joelhos em pé" },
    folgaEstrutura: { valor: 0.05, nivel: "C", rotulo: "Eletroduto: folga do pilar e da abertura na laje (m)", fonte: "critério RA (fora do cobrimento e da borda da abertura)" },
    folgaTubo: { valor: 0.02, nivel: "C", rotulo: "Eletroduto: folga da face do tubo de água, de esgoto ou de gás (m)", fonte: "critério RA de montagem: a NBR 5410 6.2.9.4.1 pede que mexer em uma linha não danifique a outra, sem dar o número; a distância que a norma de gás pede não foi conferida" },
    /* O CUSTO DO CAMINHO (js/eletracado.js): tudo na mesma moeda, "metro de eletroduto no teto" — é o que diz se vale descer de novo do teto ou seguir na parede */
    pesoParede: { valor: 2.1, nivel: "A", rotulo: "1 m de eletroduto embutido na parede (com o rasgo e o chumbamento) vale quantos metros no teto", fonte: "SINAPI MG 06/2026: 91854 (11,09) + 90447 (9,84) + 104766 (18,69) = 39,62 por metro, contra 18,99 da 91834 (no forro)" },
    pesoParedeSeca: { valor: 0.6, nivel: "A", rotulo: "Idem, sem rasgo (drywall, furo do bloco)", fonte: "SINAPI MG 06/2026: 91854 (11,09) contra 91834 (18,99)" },
    pesoCabo: { valor: 0.85, nivel: "A", rotulo: "Os 3 fios de 2,5 mm² de um circuito, por metro, valem quantos metros de eletroduto no teto", fonte: "SINAPI MG 06/2026: 3 × 91926 (5,44) contra 91834 (18,99)" },
    /* ⚠ O RASGO NA HORIZONTAL (js/eleparede.js): procurado e NÃO achado em norma lida (29/12/2026: NBR 8545 e 16868 fora da biblioteca; o caderno do DER-ES 1516, o da SUDECAP
       cap. 7 e o manual da SEAP tratam do rasgo em vedação sem número). São critérios RA até alguém trazer a fonte */
    rasgoFracao: { valor: 1 / 3, nivel: "C", rotulo: "Rasgo na horizontal: até que parte da espessura da parede acabada", fonte: "critério RA — sem norma lida com o limite; conferir" },
    rasgoMax: { valor: 6, nivel: "C", rotulo: "Rasgo na horizontal: comprimento máximo entre duas caixas (m)", fonte: "critério RA — sem norma lida com o limite; conferir" },
    rasgoFolgaVao: { valor: 0.10, nivel: "C", rotulo: "Rasgo na horizontal: folga do vão de porta ou janela e do peitoril (m)", fonte: "critério RA (fora da verga e da contraverga)" },
    rasgoFaces: { valor: 0.30, nivel: "C", rotulo: "Rasgo na horizontal: altura entre os cortes das duas faces da mesma parede, no mínimo (m)", fonte: "critério RA (os dois na mesma altura passam de um terço da espessura)" },
    /* ⚠ O CORTE EM DIAGONAL (29/12/2026, pedido #262: "para evitar outra caixinha de passagem, você pode fazer o corte na parede em diagonal"). Só em parede que js/eleparede.js cortavel
       aceita; na de bloco estrutural o corte inclinado continua proibido. Valem também rasgoFracao, rasgoMax e rasgoFolgaVao, acima. Nenhuma norma lida traz esses três números */
    diagonalGraus: { valor: 45, nivel: "C", rotulo: "Corte em diagonal na parede: inclinação máxima com a horizontal (graus)", fonte: "critério RA — sem norma lida com o limite; conferir (a volta da descida até a caixa vira duas curvas de 45°, uma longe da outra)" },
    diagonalBoca: { valor: 0.17, nivel: "C", rotulo: "Corte em diagonal: trecho reto antes da boca da caixa (m)", fonte: "critério RA de montagem: o corrugado entra de frente na boca do lado, e a curva fica fora da caixa" },
    diagonalRaio: { valor: 12, nivel: "C", rotulo: "Corte em diagonal: raio da curva (vezes o DN)", fonte: "critério RA: o dobro do raio mínimo (raioCurva), para o fio passar sem caixa no caminho; onde não cabe, fica o que couber" },
    circuitosParede: { valor: 2, nivel: "C", rotulo: "Eletroduto de tomada a tomada: circuitos no máximo", fonte: "critério RA (a caixa 4 × 2 com o dispositivo tem pouco lugar para fio de passagem)" },
    entradasCaixa42: { valor: 3, nivel: "C", rotulo: "Caixa 4 × 2 de tomada: eletrodutos no máximo", fonte: "critério RA (um de cada lado e um de cima)" }
  };
  function criterios(sobre) {
    var out = copia(CRITERIOS);
    Object.keys(sobre || {}).forEach(function (k) {
      var v = Number(sobre[k]);
      if (!out[k] || !isFinite(v)) return;
      if (Math.abs(v - out[k].valor) > 1e-9) { out[k].valor = v; out[k].nivelOriginal = out[k].nivel; out[k].nivel = "C"; out[k].alterado = true; out[k].fonte = "alterado pelo usuário (era " + out[k].fonte + ")"; }
    });
    return out;
  }
  /* os critérios DA OBRA: os que o usuário editou em "Critérios dos pontos elétricos" (gravados neste aparelho, js/eleautoui.js) sobre o padrão. A prancha, a lista de
     materiais e o memorial leem daqui (⚠ a chave é do APARELHO, não da obra: não existe armazenamento de critérios dos pontos por obra, e inventar um seria dado salvo novo sem migração — ver docs/ pendência; a leitura segue a do lançamento, js/eleautoui.js), para dizerem a mesma altura que o lançamento usou. Sem tela/armazenamento (Node, teste): o padrão. */
  var CHAVE_PONTOS = "raerp:bim:eletrica-criterios";
  function criteriosObra(sobre) {
    var s = sobre;
    if (s == null) { try { var ls = global.localStorage, t = ls && ls.getItem ? ls.getItem(CHAVE_PONTOS) : null; s = t ? JSON.parse(t) : {}; } catch (e) { s = {}; } }
    return criterios(s && typeof s === "object" ? s : {});
  }
  function citar(c) { return (c.item ? c.item + " — " : "") + rotuloNivel(c.nivel); }

  /* ------------------------------------------------------------------ CLASSIFICAÇÃO (o tipo do js/esqregras.js → o grupo) */
  var GRUPO = { cozinha: "cozinha_servico", area_servico: "cozinha_servico", area_gourmet: "cozinha_servico", banheiro: "banheiro", lavabo: "banheiro",
    sala_estar: "sala_dormitorio", sala_jantar: "sala_dormitorio", dormitorio: "sala_dormitorio", suite: "sala_dormitorio",
    varanda: "varanda", garagem: "demais", circulacao: "demais", escada: "demais", despensa: "demais", escritorio: "demais", generico: "demais" };
  var ROT_GRUPO = { cozinha_servico: "cozinha / copa / serviço", banheiro: "banheiro", sala_dormitorio: "sala / dormitório", varanda: "varanda", externa: "área externa", demais: "demais cômodos" };
  function classificar(nome) {
    var R = ER(), c = R ? R.classificar(nome) : { id: "generico", rotulo: "Ambiente", casou: false, termo: "" }, t = R ? R.normalizar(nome) : String(nome || "").toLowerCase();
    var g = GRUPO[c.id] || "demais";
    /* a 9.5.2.2.1 b) põe a COPA com a cozinha (o classificador das esquadrias a põe com o jantar) */
    if (/(^| )copa( |$)/.test(t)) g = "cozinha_servico";
    var ext = /(^| )(quintal|jardim|piscina|calcada|area externa)( |$)/.exec(t);
    if (ext) g = "externa";
    /* revisão 21/10/2026: "Área da piscina" casava como externa mas saía "nome sem tipo — usei a regra dos demais cômodos" */
    return { id: c.id, rotulo: c.rotulo, grupo: g, grupoRotulo: ROT_GRUPO[g], casou: !!c.casou || !!ext, termo: c.termo || (ext ? ext[2] : "") };
  }

  /* ⚠ O USO SAI DAS PEÇAS, NÃO SÓ DO NOME (28/12/2026). Roteiro do defeito (projeto do Rogério): o banheiro da suíte, de 4,7 m² com chuveiro, bacia e
     dois lavatórios, estava com o nome "SUÍTE". Só o nome mandava: a regra virava a do dormitório, saíam duas tomadas a 0,30 m do piso embaixo do
     lavatório, elas entravam no circuito das tomadas dos quartos e o chuveiro e as tomadas ficavam SEM DR (NBR 5410 5.1.3.2.2). A peça que está no
     modelo prova o uso; o nome é só um texto. Quem tem função própria e certa pelo nome (cozinha, serviço, varanda, externa, o próprio banheiro) fica
     como está: a área de serviço com um chuveiro não vira banheiro (o DR dela sai por ter chuveiro — js/elecircuitos.js exigeDR).
       q = { grupo, area, chuveiros, banheiras, bacias, lavatorios, camas } (contagens) → { id: "banheiro" | "lavabo" | null, motivo, integrado } */
  function usoPelasPecas(q, C) {
    C = C || CRITERIOS; q = q || {};
    if (q.grupo !== "sala_dormitorio" && q.grupo !== "demais") return { id: null, motivo: "" };
    var banho = num(q.chuveiros, 0) + num(q.banheiras, 0), bacia = num(q.bacias, 0), lav = num(q.lavatorios, 0), tem = [];
    if (q.chuveiros) tem.push("chuveiro"); if (q.banheiras) tem.push("banheira"); if (bacia) tem.push("bacia"); if (lav) tem.push("lavatório");
    var id = banho && (bacia || lav) ? "banheiro" : (bacia && !banho ? "lavabo" : null), rot = tem.length > 1 ? tem.slice(0, -1).join(", ") + " e " + tem[tem.length - 1] : tem.join("");
    if (!id) return { id: null, motivo: "" };
    /* a cama (ou a área de quarto) diz que é a suíte com o banho aberto para o quarto: a contagem de tomadas é a do quarto; o DR e as distâncias valem do mesmo jeito */
    if (num(q.camas, 0) > 0 || num(q.area, 0) > C.areaMaxBanhoPecas.valor + 1e-9) return { id: null, motivo: rot, integrado: true };
    return { id: id, motivo: rot };
  }
  /* a classificação de um tipo já decidido (o das peças), no mesmo formato de classificar() */
  function classeDe(id, termo) { var R = ER(), d = R && R.porId ? R.porId(id) : null, g = GRUPO[id] || "demais"; return { id: id, rotulo: d ? d.rotulo : id, grupo: g, grupoRotulo: ROT_GRUPO[g], casou: true, termo: termo || "", porPecas: true }; }

  /* ------------------------------------------------------------------ AS CONTAS */
  function vaIluminacao(area, C) {
    C = C || CRITERIOS; var A = num(area, 0);
    if (A <= C.luzAreaBase.valor + 1e-9) return C.luzVaBase.valor;
    return C.luzVaBase.valor + C.luzVaPasso.valor * Math.floor((A - C.luzAreaBase.valor) / C.luzAreaPasso.valor + 1e-9);
  }
  /* número de luminárias (critério RA; o mínimo da norma é 1) */
  function nLuminarias(area, alongado, comprimento, C) {
    C = C || CRITERIOS; var A = num(area, 0), n;
    if (alongado) n = Math.ceil(num(comprimento, 0) / C.luzCorredorPasso.valor - 1e-9);
    else n = A <= C.luzAreaUmPonto.valor + 1e-9 ? 1 : Math.ceil(A / C.luzAreaPorPonto.valor - 1e-9);
    return Math.max(C.luzMinimo.valor, n);
  }
  /* ⚠ O SETOR DA LUZ (29/12/2026, pedido #244 "circuito 7 com quase toda a casa"). Critério RA, prática de projeto residencial: a NBR 5410 4.2.5.1 pede a
     instalação dividida em tantos circuitos quantos necessários e a 4.2.5.5 separa por função; ela não dá os setores. social = estar, jantar,
     circulação, lavabo, varanda e fachada; servico = cozinha, área de serviço, garagem, despensa; intimo = dormitórios, banheiros e closet. */
  function setorLuz(tipoId, grupo, nome) {
    if (/closet|vestir/i.test(String(nome || "")) || tipoId === "dormitorio" || tipoId === "suite") return "intimo";
    if (tipoId === "lavabo") return "social";
    if (grupo === "banheiro") return "intimo";
    if (tipoId === "cozinha" || tipoId === "area_servico" || tipoId === "garagem" || tipoId === "despensa") return "servico";
    return "social";
  }
  /* número MÍNIMO de tomadas de uso geral (NBR 5410 9.5.2.2.1) */
  function nTug(grupo, area, perimetro, C) {
    C = C || CRITERIOS; var A = num(area, 0), P = num(perimetro, 0);
    if (grupo === "cozinha_servico") return Math.max(1, Math.ceil(P / C.tugPerimCozinha.valor - 1e-9));
    if (grupo === "banheiro") return C.tugBanheiro.valor;
    if (grupo === "varanda") return C.tugVaranda.valor;
    if (grupo === "sala_dormitorio") return Math.max(1, Math.ceil(P / C.tugPerimSalaDorm.valor - 1e-9));
    if (grupo === "externa") return 0;
    return A <= C.tugDemaisArea.valor + 1e-9 ? 1 : Math.max(1, Math.ceil(P / C.tugPerimDemais.valor - 1e-9));
  }
  function regraTug(grupo, C) {
    C = C || CRITERIOS;
    if (grupo === "cozinha_servico") return C.tugPerimCozinha;
    if (grupo === "banheiro") return C.tugBanheiro;
    if (grupo === "varanda") return C.tugVaranda;
    if (grupo === "sala_dormitorio") return C.tugPerimSalaDorm;
    return C.tugDemaisArea;
  }
  function vaTug(grupo, n, C) {
    C = C || CRITERIOS;
    if (grupo === "cozinha_servico" || grupo === "banheiro") { var k = Math.min(n, C.qtdTugMolhada.valor); return k * C.vaTugMolhada.valor + (n - k) * C.vaTugDemais.valor; }
    return n * C.vaTugDemais.valor;
  }

  /* ------------------------------------------------------------------ APARELHOS → TOMADA DE USO ESPECÍFICO
     Potências: CEMIG ND-5.1, Tabelas 8A/8B/9 (as típicas quando a placa não é conhecida) — a placa do aparelho comprado manda.
     altura: baixa | media | alta | chuveiro | forno (a chave do critério); ligacao: "tomada" ou "direta" pela corrente. */
  var AR_CONDICIONADO = { colunas: ["btu_h", "kcal_h", "potencia_W", "potencia_VA"], dados: [[8500, 2125, 1300, 1550], [10000, 2500, 1400, 1650], [12000, 3000, 1600, 1900], [14000, 3500, 1900, 2100], [18000, 4500, 2600, 2860], [21000, 5250, 2800, 3080], [30000, 7500, 3600, 4000]], fonte: F_CEMIG + ", Tabela 9" };
  function potenciaAr(btu) {
    var b = num(btu, 0); if (!(b > 0)) return null;
    var L = AR_CONDICIONADO.dados;
    for (var i = 0; i < L.length; i++) if (L[i][0] >= b - 1e-6) return { W: L[i][2], VA: L[i][3], btuTabela: L[i][0] };
    return null;   /* acima da tabela: a placa */
  }
  function sim(v) { return v === true || v === "true" || v === 1 || v === "1" || v === "sim"; }
  var APARELHOS = [
    { id: "chuveiro_220", rotulo: "Chuveiro elétrico", fam: /^(hid-chuveiro|hid-ducha-eletrica|ra-chuveiro)$/, quando: function (v, i) { return sim(v.Eletrico) || sim(i.Eletrico); }, potW: 6000, tensao: 220, altura: "chuveiro", cemig: "Tabela 8A", forcaDireta: true, noVolume: true },
    { id: "forno_embutir", rotulo: "Forno elétrico de embutir", fam: /^ra-coz-torre-quente$/, potW: 4500, tensao: 220, altura: "baixa", cemig: "Tabela 8A", lateral: -0.15 },
    { id: "micro_ondas", rotulo: "Micro-ondas", fam: /^ra-coz-torre-quente$/, quando: function (v, i) { return !(v.Com_micro === false || i.Com_micro === false); }, potW: 750, tensao: 127, altura: "alta", cemig: "Tabela 8A", lateral: 0.15, sufixo: "mo" },
    { id: "fogao_4_bocas", rotulo: "Cooktop elétrico (4 bocas)", fam: /^ra-coz-inferior$/, quando: function (v) { return sim(v.Com_cooktop) && num(v.Comprimento, 0) >= 1.8; }, potW: 4 * 1500, tensao: 220, altura: "baixa", cemig: "Tabela 8A (1.500 W por queimador × 4)", confirmar: "cooktop: confirme se é elétrico (indução) e a potência da placa — se for a gás, apague este ponto", posLocal: "cooktop" },
    { id: "fogao_4_bocas", rotulo: "Cooktop elétrico da ilha", fam: /^ra-coz-ilha$/, quando: function (v) { return sim(v.Com_cooktop) && num(v.Comprimento, 0) >= 1.8; }, potW: 4 * 1500, tensao: 220, altura: "baixa", cemig: "Tabela 8A (1.500 W por queimador × 4)", semParede: true },
    { id: "lava_roupas", rotulo: "Máquina de lavar roupas", fam: /^ra-coz-lavadora$/, potW: 1500, tensao: 127, altura: "baixa", cemig: "Tabela 8B" },
    { id: "geladeira_freezer", rotulo: "Geladeira", fam: /^ra-coz-geladeira$/, potW: 300, tensao: 127, altura: "baixa", cemig: "Tabela 8A (duplex 300 W)" },
    { id: "ar_condicionado", rotulo: "Ar-condicionado", fam: /^ra-clim-(evap-[a-z]+|janela)$/, potW: "btu", tensao: 220, altura: "alta", cemig: "Tabela 9" },
    { id: "ar_condensadora", rotulo: "Ar-condicionado (condensadora)", fam: /^ra-clim-condensadora(-multi)?$/, potW: null, tensao: 220, altura: "media", cemig: "placa do fabricante", forcaDireta: true, confirmar: "condensadora: confirme no manual do modelo se a alimentação vem da condensadora ou da evaporadora" },   /* eletrica-v2 L3 */
    { id: "hidromassagem", rotulo: "Banheira de hidromassagem (motor)", fam: /^ra-banho-hidromassagem$/, potW: null, tensao: 220, altura: "baixa", forcaDireta: true, noVolume: true },
    { id: "bomba_dagua", rotulo: "Bomba d'água", fam: /^(hid-bomba|hid-motobomba-centrifuga|hid-bomba-submersivel)$/, potW: null, tensao: 220, altura: "baixa", forcaDireta: true },
    /* ⚠ 18/12/2026 (pedido do Rogério: "os eletrodomésticos que estiverem no projeto ele identificar e colocar os pontos"): o boiler, as motobombas
       do Hidro e a bomba de dreno do split ficavam sem ponto. A potência é a da PLACA (Potencia_W da família, que o catálogo do Hidro preenche):
       sem ela o ponto sai e a potência fica pendente — não se inventa número. O boiler é aquecedor de água: ligação direta, sem tomada, como o
       chuveiro (a mesma regra que o js/eleaparelhosdados.js aplica ao aquecedor de passagem). */
    { id: "boiler_eletrico", rotulo: "Aquecedor elétrico de acumulação (boiler)", fam: /^hid-boiler-eletrico$/, potW: null, tensao: 220, altura: "media", cemig: "placa do fabricante (Potencia_W do catálogo do Hidro)", forcaDireta: true, aquecimento: true },
    { id: "bomba_dreno", rotulo: "Bomba de dreno do ar-condicionado", fam: /^ra-clim-bomba-dreno$/, potW: null, tensao: 220, altura: "alta", cemig: "placa do fabricante", confirmar: "bomba de dreno: em muitos modelos ela é alimentada pela própria evaporadora — confirme no manual e apague este ponto se for o caso" }
  ];
  /* os aparelhos de uma instância de família (lista: a torre quente dá o forno e o micro-ondas) */
  /* ELÉTRICA V2 L2b (07/11/2026): os aparelhos das famílias ele-eq-* (e do hidro) vêm da tabela dos aparelhos (dados-fonte/eletrica/aparelhos.json → js/eleaparelhosdados.js,
     linhas com "v2": true): UMA fonte só, sem repetir a potência aqui. Lido na chamada (a tabela carrega depois deste arquivo no index.html). */
  var V2 = null, V2src = null, V2n = -1;
  function condicaoV2(c, v, i) {
    var x = v[c.param] !== undefined ? v[c.param] : i[c.param];
    if (x === undefined) return c.op === "!=";
    if (c.op === "==") return typeof c.valor === "boolean" ? sim(x) === c.valor : x === c.valor;
    if (c.op === "!=") return typeof c.valor === "boolean" ? sim(x) !== c.valor : x !== c.valor;
    return c.op === ">=" ? num(x, 0) >= c.valor : false;
  }
  function aparelhosV2() {
    var D = global.EleAparelhosDados || (typeof require === "function" ? (function () { try { return require("./eleaparelhosdados.js"); } catch (e) { return null; } })() : null);
    if (!D || !D.aparelhos) return [];
    if (V2 && V2src === D.aparelhos && V2n === D.aparelhos.length) return V2;   /* em cache enquanto a tabela for a mesma */
    V2src = D.aparelhos; V2n = D.aparelhos.length;
    V2 = D.aparelhos.filter(function (t) { return t.v2; }).map(function (t) {
      var q = arr(t.casar && t.casar.quando);
      return { id: t.id, rotulo: t.rotulo, fam: new RegExp("^(" + arr(t.casar.fam).join("|") + ")$"), quando: q.length ? function (v, i) { return q.every(function (c) { return condicaoV2(c, v, i); }); } : null,
        potW: t.potW, tensao: t.tensaoV, altura: t.altura_m, cemig: t.potWFonte, forcaDireta: !!t.forcaDireta, noVolume: !!t.noVolume, semParede: !!t.semParede, confirmar: t.confirmar || undefined,
        lateral: t.posicao && t.posicao.lateral_m ? t.posicao.lateral_m : 0, sufixo: t.sufixo || undefined, v2: true,
        potNivel: t.potWNivel || undefined, grupoCemig: t.grupoCemig || undefined, aquecimento: t.aquecimento != null ? !!t.aquecimento : undefined };
    });
    return V2;
  }
  function aparelhosDe(famId, valores, inst) {
    var v = valores || {}, i = inst || {}, out = [];
    APARELHOS.concat(aparelhosV2()).forEach(function (a) { if (a.fam.test(String(famId || "")) && (!a.quando || a.quando(v, i))) out.push(a); });
    return out;
  }
  /* o chuveiro que não diz se é elétrico (a família antiga ra-chuveiro) */
  /* (o ra-chuveiro com Eletrico gravado na instância — sim ou não — já está definido: a opção "todo chuveiro é elétrico" do lançador grava sim) */
  function chuveiroIndefinido(famId, inst) { return /^ra-chuveiro$/.test(String(famId || "")) && !(inst && inst.Eletrico !== undefined && inst.Eletrico !== null && inst.Eletrico !== ""); }
  function tomadaPara(potW, tensaoV, C, forcaDireta) {
    C = C || CRITERIOS;
    if (forcaDireta) return { ligacao: "direta", tipoId: null, corrente: potW && tensaoV ? potW / tensaoV : null };
    if (!(potW > 0) || !(tensaoV > 0)) return { ligacao: "tomada", tipoId: "t20", corrente: null };
    var I = potW / tensaoV;
    if (I <= C.correnteT10.valor + 1e-9) return { ligacao: "tomada", tipoId: "t10", corrente: I };
    if (I <= C.correnteT20.valor + 1e-9) return { ligacao: "tomada", tipoId: "t20", corrente: I };
    return { ligacao: "direta", tipoId: null, corrente: I };
  }
  /* o ponto de um aparelho: potência (a típica da CEMIG, ou pela capacidade do ar), tomada × ligação direta, e se o circuito
     é INDEPENDENTE pela regra (> 10 A, NBR 5410 9.5.3.1) ou só um ponto dedicado (decisão RA) */
  function tueDe(def, btu, C) {
    C = C || CRITERIOS;
    var potW = def.potW === "btu" ? null : def.potW, pAr = def.potW === "btu" ? potenciaAr(btu) : null;
    if (pAr) potW = pAr.W;
    var tom = tomadaPara(potW, def.tensao, C, def.forcaDireta);
    var exclusivo = !potW || tom.ligacao === "direta" || (tom.corrente != null && tom.corrente > C.correnteExclusivo.valor + 1e-9);
    return { potW: potW, pAr: pAr, tom: tom, exclusivo: exclusivo };
  }
  /* a PLACA do aparelho manda sobre a tabela (a mesma régua do js/elecircuitos.js placaDe/comPlaca): Potencia_W / Tensao_V > 0 na instância
     (só o aparelho principal, sem sufixo) ou no tipo (só quando a família tem um aparelho). ⚠ 18/12/2026: o lançador usava só a tabela, e o
     micro-ondas de placa 1.500 W em 127 V (11,8 A) saía com tomada de 10 A — o "Circuitos e quadro" já usava a placa e os dois discordavam. */
  function placaDe(def, inst, valores, irmaos) {
    var I = inst || {}, V = valores || {}, prim = !def.sufixo, so = (irmaos || 1) === 1;
    var wI = prim ? num(I.Potencia_W, 0) : 0, tI = prim ? num(I.Tensao_V, 0) : 0, wV = so ? num(V.Potencia_W, 0) : 0, tV = so ? num(V.Tensao_V, 0) : 0;
    var w = wI > 0 ? wI : wV, t = tI > 0 ? tI : tV;
    return { potW: w > 0 && w !== def.potW ? w : 0, tensao: t > 0 && t !== def.tensao ? t : 0 };
  }
  function comPlaca(def, inst, valores, irmaos) {
    var pl = placaDe(def, inst, valores, irmaos); if (!pl.potW && !pl.tensao) return def;
    var o = {}; Object.keys(def).forEach(function (k) { o[k] = def[k]; });
    if (pl.potW) o.potW = pl.potW; if (pl.tensao) o.tensao = pl.tensao; o.placa = pl; return o;
  }
  function alturaDe(chave, C) {
    C = C || CRITERIOS;
    if (typeof chave === "number" && isFinite(chave)) return chave;   /* L2b: altura em metros vinda da tabela dos aparelhos (catálogo L1) */
    return chave === "media" ? C.alturaMedia.valor : chave === "alta" ? C.alturaAlta.valor : chave === "chuveiro" ? C.alturaChuveiro.valor : C.alturaBaixa.valor;
  }

  /* ------------------------------------------------------------------ OBSTÁCULOS: móvel FIXO (não se põe tomada atrás) e bancada */
  /* ⚠ 25/10/2026 (projeto exemplo completo): a BANCADA DE PEDRA da Marmoraria (js/marmoraria.js — ra-marm-bancada-banho e
     ra-marm-bancada-cozinha, a que o "Equipar ambiente" põe no padrão médio/alto) é bancada, lavatório e pia como as outras: sem ela
     nas listas os pontos diziam "sem bancada da pia modelada" e "sem lavatório modelado" com a bancada no lugar, e a tomada da
     pia e a do lavatório não saíam */
  var FIXO = /guarda-roupa|closet|^ra-coz-|armario|estante|^ra-banho-bancada|^ra-bancada|^ra-marm-bancada-|^hid-pia|^hid-tanque|^hid-lavatorio|^hid-cuba|^ra-lavatorio|^ra-banho-hidromassagem|^ra-lazer-churrasqueira|^hid-bacia|^ra-bacia/;
  var BANCADA = /^ra-coz-inferior$|^ra-bancada$|^ra-banho-bancada$|^ra-marm-bancada-|^hid-lavatorio|^hid-cuba-apoio$|^ra-lavatorio/;
  var LAVATORIO = /^hid-lavatorio|^hid-cuba-apoio$|^ra-lavatorio|^ra-banho-bancada$|^ra-marm-bancada-banho$/;
  var PIA = /^hid-pia-cozinha$|^ra-coz-inferior$|^ra-bancada$|^ra-marm-bancada-cozinha$/;
  var BOX = /^ra-banho-box$|^ra-banho-hidromassagem$/, CHUVEIRO = /^hid-chuveiro$|^hid-ducha-eletrica$|^ra-chuveiro$/;
  var BACIA = /^hid-bacia|^ra-bacia/, BANHEIRA = /^ra-banho-hidromassagem$|^hid-banheira/, CAMA = /^ra-mob-cama|^ra-cama|(^|-)(cama|berco|beliche)(-|$)/;

  /* ⚠ A SANCA COM FITA DE LED É UM PONTO DE LUZ SÓ (29/12/2026). Roteiro do defeito: o "Lançar pontos" põe uma família ra-ilum-fita
     por LADO da sanca e UMA caixa, a do driver; mas a leitura contava cada lado como ponto. Numa sala de 4,0 × 3,5 m a carga do cômodo era repartida contando os quatro lados, a
     ligação punha caixa octogonal nos outros três lados e o traçado levava eletroduto até cada um — na obra só o driver recebe 127/220 V; os lados emendam em baixa tensão.
     A régua é esta, uma só, para a leitura (js/eleauto.js), os circuitos e a ligação da iluminação: mesma Sanca E mesmo ambiente = um ponto. O driver é o lado que tem
     a caixa "<id>-cx" (a que o lançador pôs); sem ela (driver apagado, fita posta à mão), o primeiro lado na ordem do modelo — a mesma do orçamento do driver
     (js/biminst.js fitaSanca). A fita SEM o parâmetro Sanca é um ponto sozinha.
     lados = [{ id, sanca, amb }] na ordem do modelo; temCaixa(id) → a caixa "<id>-cx" existe? → { dono: { lado: driver }, lados: { driver: [todos os lados, o driver primeiro] } } */
  var FITA = /^ra-ilum-fita$/;
  function pontoDaSanca(lados, temCaixa) {
    var g = {}, ordem = [], R = { dono: {}, lados: {} };
    arr(lados).forEach(function (l) { if (!l || !l.sanca) return; var k = String(l.sanca) + "|" + String(l.amb || ""); if (!g[k]) { g[k] = []; ordem.push(k); } g[k].push(String(l.id)); });
    ordem.forEach(function (k) {
      var ids = g[k], drv = ids.filter(function (id) { return temCaixa && temCaixa(id); })[0] || ids[0];
      ids.forEach(function (id) { R.dono[id] = drv; });
      R.lados[drv] = [drv].concat(ids.filter(function (id) { return id !== drv; }));
    });
    return R;
  }

  var EleRegras = {
    NIVEIS: NIVEIS, CRITERIOS: CRITERIOS, TRAJETO: TRAJETO, GRUPO: GRUPO, ROT_GRUPO: ROT_GRUPO, APARELHOS: APARELHOS, AR_CONDICIONADO: AR_CONDICIONADO,
    FIXO: FIXO, BANCADA: BANCADA, LAVATORIO: LAVATORIO, PIA: PIA, BOX: BOX, CHUVEIRO: CHUVEIRO, BACIA: BACIA, BANHEIRA: BANHEIRA, CAMA: CAMA,
    NORMA: NORMA, FONTES: { NBR: F_NBR, PROCOBRE: F_PROCOBRE, TCC: F_TCC, SINAPI: F_SINAPI, CEMIG: F_CEMIG, ENG360: F_ENG360 },
    rotuloNivel: rotuloNivel, citar: citar, criterios: criterios, criteriosObra: criteriosObra, classificar: classificar, usoPelasPecas: usoPelasPecas, classeDe: classeDe,
    FITA: FITA, pontoDaSanca: pontoDaSanca, vaIluminacao: vaIluminacao, setorLuz: setorLuz, nLuminarias: nLuminarias, nTug: nTug, regraTug: regraTug, vaTug: vaTug,
    aparelhosDe: aparelhosDe, chuveiroIndefinido: chuveiroIndefinido, placaDe: placaDe, comPlaca: comPlaca, tomadaPara: tomadaPara, tueDe: tueDe, alturaDe: alturaDe, potenciaAr: potenciaAr, arr: arr
  };
  global.EleRegras = EleRegras;
  if (typeof module !== "undefined" && module.exports) module.exports = EleRegras;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
