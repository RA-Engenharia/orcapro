/* =====================================================================
 * hidbarrilete.js — BARRILETE E COLUNAS A PARTIR DA CAIXA D'ÁGUA (FRENTE H8, 21/10/2026) — motor PURO (ES5,
 * Node-testável): devolve as ops do lote; não grava nada.
 *
 * PEDIDO DO ROGÉRIO (21/10/2026, com print: a caixa d'água azul acima da casa e a água fria do banheiro parando numa
 * espera no forro, sem ligação à caixa): "colocar uma caixa d'água próximo de algum ambiente, ele monta o barrilete e
 * desce as tubulações para cada ambiente que precisa, alimentando a água fria e, se for boiler, a água quente."
 *
 * ANTES: o "Ligar ambiente" (js/hidambiente.js), o aquecedor (js/hidaqtraco.js) e o prédio (js/hidpredio.js) deixavam a
 * água fria numa ESPERA que desce do forro/laje ("ponto do barrilete"), e o barrilete ficava pendente (predio.barrilete).
 *
 * O QUE ESTE MOTOR FAZ (critério de projeto da RA — docs/hidro/PADROES-PROJETO-RA.md, seção C3; fontes em cada item):
 *  0. N23 (26/10/2026, docs/hidro/PADROES-PROJETO-RA.md R-B4a): registros de ESFERA de PVC (aparente); a VÁLVULA DE DESCARGA numa 2ª
 *     saída com coluna exclusiva; o extravasor entra na linha da limpeza depois do registro; os adaptadores no DN real (instância).
 *  1. SAÍDA DA CAIXA: do conector "saida" um toco na direção radial com o REGISTRO (NBR 5626:2020 6.5.12.4 a:
 *     no abastecimento indireto, em cada trecho que liga o barrilete ao reservatório) e, depois do registro, a
 *     VENTILAÇÃO DO BARRILETE subindo acima do topo da caixa (Tigre, Manual Técnico 2025 p.72-73: "ligado à coluna,
 *     após o registro de passagem; extremidade aberta; acima do nível máximo d'água; diâmetro ≥ ao da coluna" — fonte
 *     secundária; a Tigre a indica sempre, a NBR 5626 citada por ela, quando há válvula de descarga).
 *  2. BARRILETE: árvore ortogonal no ático/sobre a laje (cada espera liga no tubo mais perto já traçado, sem cruzeta —
 *     tê no máximo), saindo à altura da saída e DESCENDO a partir da caixa (R-C10: "não haverá inflexões"; a declividade
 *     de 0,5 % é PRÁTICA de memorial, P-C5/P-C9 — a NBR 5626:2020 só pede evitar bolsa de ar, 6.6.2). Sem altura para os
 *     0,5 %: a declividade possível (aviso). Sem altura nenhuma (a caixa abaixo do forro/das esperas): nada é traçado e o
 *     achado diz quanto subir a caixa (Corrigir).
 *  3. COLUNAS: do nó do barrilete sobre cada espera, a coluna desce na vertical até a ponta da espera (a espera deixa de
 *     ser pendente: fica ligada) com o REGISTRO no início da coluna, acima do forro (6.5.12.4 b; Tigre p.71: "na parte
 *     superior da coluna, ou no ramal do barrilete próximo à descida da coluna, recomenda-se um registro"). A espera do
 *     PRÉDIO (js/hidpredio.js, af_barrilete) já tem o registro dela: só a coluna.
 *  4. EXTRAVASOR e LIMPEZA: DN ≥ o da entrada (Tigre p.74, Figura 63 e tabela); a limpeza no ponto mais baixo, com
 *     registro de fácil acesso perto da saída (NBR 5626:2020 6.5.9.1); o extravasor ABAIXO da entrada com a separação
 *     atmosférica da Tabela 1 (6.15, af2020.separacao_atmosferica) e saída LIVRE e VISÍVEL fora da edificação — "nunca em
 *     caixas de areia, ralos, calhas ou condutores pluviais" nem na rede de esgoto (Tigre p.74 e p.79). O destino não é
 *     modelado: pendência com o ponto.
 *  5. ALIMENTAÇÃO (boia): da entrada, o toco com o registro (6.5.8.2: a montante e próximo do reservatório) e a espera do
 *     alimentador predial (o hidrômetro/cavalete não é ligado sozinho nesta versão: pendência com o ponto).
 *  6. ÁGUA QUENTE: a espera de água fria do aquecedor (js/hidaqtraco.js) é uma espera como as outras — o barrilete a
 *     alimenta; o traçado da água quente continua o da H5/H6 (não é refeito aqui). No BOILER (acumulação) alimentado pela
 *     caixa, o RESPIRO sai do ponto mais alto da água quente e sobe acima do nível máximo da caixa a altura do manual do
 *     fabricante (Cumulus: 0,80 m — catálogo H6); sem o texto do modelo, o da Cumulus com pendência "conferir".
 *  7. PRESSÃO: o mesmo cálculo da NBR 5626 do dimensionamento (js/hidaf.js) sobre a prévia: ponto sem a pressão mínima →
 *     achado com o Corrigir "subir a caixa X m" (ou pressurizador); estática acima do limite → baixar a caixa (se ainda
 *     atende a mínima) ou VRP.
 *  8. ORÇAMENTO: tubos, conexões e registros pelo levantamento das instalações (BimInst.qto, aplicação "reservação" no
 *     barrilete e "prumada" na coluna); a caixa, a torneira de boia, os adaptadores com flange e os furos da caixa pelos
 *     serviços da INSTÂNCIA da caixa (op "orcar", o mesmo de Propriedades › Orçamento) com os códigos da SINAPI
 *     conferidos (tools/test-hid-barrilete.js confere cada código e a descrição na base). Os serviços da pessoa ficam.
 *  9. SEM CAIXA NO MODELO: a OFERTA (o Corrigir põe a caixa): volume pela reservação (HidPrograma: consumo per capita ×
 *     população × 1 dia — NBR 5626:2020 6.5.6.2), o menor tipo comercial do catálogo (Fortlev) que atende, com o preço da
 *     SINAPI; posição sobre o ambiente molhado mais perto do centro das esperas (o barrilete mais curto; ambiente "área
 *     técnica", se houver, vence); altura: a mínima para o barrilete com a declividade e a pressão do ponto mais
 *     desfavorável.
 * O que não fecha vira PENDÊNCIA com o ponto (nunca tubo meio traçado). Idempotente: anteriores() devolve as ops do
 * barrilete anterior para o Traçar de novo apagar no mesmo lote.
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function BI() { return dep("BimInst", "./biminst.js"); }
  function HK() { return dep("HidKit", "./hidkit.js"); }
  function HR() { return dep("HidRota", "./hidrota.js"); }
  function HGEO() { return dep("HidGeo", "./biminstgeo.js"); }
  /* a face do joelho 90° de água fria do DN (HidGeo.facesNo, a mesma conta do 3D e do auditor de encaixe), em m; null sem o catálogo */
  var _faceJ = {};
  function faceJoelho(dn) {
    if (Object.prototype.hasOwnProperty.call(_faceJ, dn)) return _faceJ[dn];
    var hG = HGEO(), f = null;
    try { var fj = hG && hG.facesNo ? hG.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: dn, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: dn }, { d: [0, -1, 0], chega: false, dn: dn }]) : null; if (fj && typeof fj[0] === "number" && typeof fj[1] === "number" && isFinite(fj[0]) && isFinite(fj[1]) && fj[0] > 0 && fj[1] > 0) f = Math.max(fj[0], fj[1]); } catch (eJ) { f = null; }
    _faceJ[dn] = f; return f;
  }
  function NN() { return dep("HidNormas", "./hidnormas.js"); }
  function HAF() { return dep("HidAF", "./hidaf.js"); }
  function HPG() { return dep("HidPrograma", "./hidprograma.js"); }
  function HPC() { return dep("HidPecas", "./hidpecas.js"); }
  function HHi() { return dep("HidHidraulica", "./hidhidraulica.js"); }
  function HFm() { return dep("HidFamilias", "./hidfamilias.js"); }
  function HCt() { return dep("HidCatalogo", "./hidcatalogo.js"); }
  function BIC() { return dep("BimInstColocar", "./biminstcolocar.js"); }
  /* a cota do furo (m acima do fundo) em que a flange do adaptador do DN cabe; sem o desenho das peças, os 3 cm de sempre */
  function cotaFuro(dn) { var H = dep("HidLouca", "./hidlouca.js"); return H && H.cotaFuro ? H.cotaFuro(dn) : 0.03; }   // hid:ok geometria (o desenho da peça)
  function BEd() { return dep("BimEdit", "./bimedit.js"); }
  function HBA() { return dep("HidBaseApoio", "./hidbaseapoio.js"); }
  function HPCo() { return dep("HidPressaoCores", "./hidpressaocores.js"); }
  /* a cota MÁXIMA possível do fundo da caixa (instância; 0/vazio = sem limite): acima dela a sugestão é o pressurizador */
  var CHAVE_COTA_MAX = "Cota_max_fundo";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  var CASAS = 10000;   // hid:ok 4 casas do biminst
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  function f2(v) { return (Math.round(num(v, 0) * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok formatação
  var EPS = 1e-6;   // hid:ok tolerância numérica
  var FOLGA_LIMITE = 0.001;   // hid:ok 1 mm de sobra nas comparações de folga (o arredondamento a 4 casas — o mesmo do HidRota)
  var LADO_VIGA = 0.01, LADO_PILAR = 0.03;   // hid:ok folga ao lado da estrutura: 1 cm da viga (a bolsa da luva) e 3 cm do pilar (critério estrutura.pilar, HidCriterios folgaEstrutura)
  var PASSO_DESLOC = 0.05;   // hid:ok passo da sonda da coluna deslocada (m): menor que qualquer enchimento de rebaixo
  var PASSO_COLUNA = 0.25;   // hid:ok passo da sonda da coluna embutida (m): menor que a espessura de laje e o pé-direito
  var APOIO = 0.001;   // hid:ok o tubo APOIADO na laje: a geratriz de baixo 1 mm acima do topo (nada de tubo dentro da laje)
  function raio(dn) { return num(dn, 0) / 1000 / 2; }   /* DN (DE) em mm → raio em m */
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function d3(a, b) { var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
  function P3(x, y, z) { return { x: r4(x), y: r4(y), z: r4(z) }; }
  /* dois segmentos na mesma direção (para lá ou para cá), a menos de ~8° */
  function paralelos(a, b, c, d) {
    var ux = b.x - a.x, uy = b.y - a.y, uz = b.z - a.z, vx = d.x - c.x, vy = d.y - c.y, vz = d.z - c.z, L = Math.sqrt((ux * ux + uy * uy + uz * uz) * (vx * vx + vy * vy + vz * vz));
    return L > EPS && Math.abs(ux * vx + uy * vy + uz * vz) / L > 0.99;   // hid:ok geometria (cosseno do paralelismo)
  }
  function segSeg(p1, q1, p2, q2) { var H = HR(); return H && H._int && H._int.segSeg3 ? H._int.segSeg3(p1, q1, p2, q2) : Infinity; }

  /* os reservatórios ELEVADOS que alimentam a rede (a cisterna é inferior: fica fora) — os mesmos do js/hidaf.js */
  var RESERVATORIOS = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };
  /* GEOMETRIA (critério de projeto da RA, não é norma — cada número com o porquê) */
  var GEO_BAR = {
    declividade: 0.005,     // hid:ok R-C10: 0,5 % é PRÁTICA de memorial (P-C5/P-C9), não está na NBR 5626:2020 (6.6.2 só pede evitar bolsa de ar)
    faixaCruzamento: 0.60,  // hid:ok água × esgoto que se cruzam na mesma faixa (m): o mesmo número de js/hidcriterios.js GEO.faixaCruzamento
    tocoMin: 0.30,          // hid:ok perna mínima entre duas conexões que o auditor aceita sem acusar toco (m)
    voltasCota: 5,          // hid:ok voltas da conta da cota mínima (revisão A3): a perda do tubo mais longo converge em 1–2
    passoPasse: 0.10,       // hid:ok passo da amostragem da parede candidata ao prumo do passe na laje (ADM-003)
    passeMin: 0.05,         // hid:ok o prumo do passe a menos que isto da espera não é passe (a espera já está nele)
    deslocaMax: 2.00,       // hid:ok ADM-003 (19/12/2026): até quanto a espera do térreo anda pela parede dele até ficar sob uma parede livre do pavimento de cima (m) — critério RA
    passeLivre: 0.05,       // hid:ok folga mínima (m) do passe/prumo do passe a qualquer tubo de água fria que já existe (não encostar = não fechar anel)
    passeMax: 4,            // hid:ok alcance máximo (m) do passe na laje até a parede de cima: acima disso a espera segue fora, com a pendência
    /* ⚠ ADM-003 (18/12/2026): o PASSE pelo enchimento do rebaixo e a coluna pelo enchimento ficam DESLIGADOS. A revisão cruzada (Codex, 2 voltas, BLOQUEAR —
       RA-Equipe/orcapro/revisoes/2026-12-18-2303 e -2309) achou casos em que o tubo invade o concreto pela lateral (a sonda só varia a altura), laje dentro
       da projeção da outra tomada como vizinha, a coluna conferida no prumo da espera e não no real, ciclo entre dois passes novos sem verificação, viga
       procurada só no prumo da espera. E no sobrado de referência o passe não ligava nenhuma das esperas. Religar só depois de (1) o RT decidir se aceita o
       passe como sugestão pendente de confirmação do enchimento e da cota do piso e (2) fechar esses 5 itens com teste. */
    passeEnchimento: false,
    tocoSaida: 0.30,        // hid:ok saída da caixa até o tê da ventilação: o registro no meio, à mão, fora do corpo
    ventAcima: 0.15,        // hid:ok a ventilação do barrilete termina acima do TOPO da caixa (acima do nível máximo — Tigre p.72-73)
    saidaLivre: 0.30,       // hid:ok extravasor/limpeza: a ponta livre além da face externa da edificação
    quedaLivre: 0.15,       // hid:ok a curva para baixo na ponta livre (a água cai à vista)
    tocoEntradaObliquo: 0.30, // hid:ok 17/11/2026: o toco da entrada a 45° (o lado livre) sai mais longo para limpar o corpo da caixa
    tocoEntrada: 0.20,      // hid:ok a entrada (boia) sai da caixa até a descida do alimentador; o registro no meio
    descidaEntrada: 0.40,   // hid:ok a espera do alimentador desce isto abaixo da entrada (ou até a laje/forro)
    folgaCorpo: 0.15,       // hid:ok o registro da limpeza fica a isto do corpo da caixa (a mão alcança)
    dnMinExtravasor: 50,    // hid:ok decisão do Rogério 27/10/2026: extravasor no mínimo DN 50 — a vazão que chega pela boia nunca maior que a que o ladrão escoa
    folgaTelhado: 0.05,     // hid:ok 27/10/2026 (nada sobre o telhado): o tubo horizontal do barrilete fica ao menos 5 cm abaixo da face de baixo do telhado (critério RA)
    margemPouso: 0.30,      // hid:ok a água do extravasor cai a pelo menos 30 cm da borda do telhado (dentro dele, não escorrendo pela beira)
    afastaL: 0.7,           // hid:ok o 1º trecho do extravasor/limpeza em "L": afasta-se 70 cm da saída/ventilação do barrilete antes de virar para o telhado
    alcanceDescarga: 8,     // hid:ok até onde (m) a ponta do extravasor/limpeza procura um telhado abaixo, a partir da caixa
    passoDescarga: 0.1,     // hid:ok passo (m) dessa procura
    dnMinBarrilete: 50,     // hid:ok decisão do Rogério 27/10/2026 (prática RA): o barrilete (saída, tomada, tronco, coletor) sai DN 50 no mínimo (ou 60) — o dimensionamento pode AUMENTAR, nunca baixar disto
    dnMinColuna: 50,        // hid:ok idem a coluna de descida: DN 50 na parede até a derivação do ambiente e SÓ então reduz para o DN que o ramal pede (a redução fica no ponto de derivação)
    nivelGrupo: 0.30,       // hid:ok 27/10/2026: reservatórios elevados de bases a até 30 cm de diferença são "do mesmo nível" (critério de projeto RA, não é norma) e podem formar UM barrilete
    raioGrupo: 6,           // hid:ok idem: a até 6 m em planta uma da outra, o coletor comum é curto o bastante para valer (critério RA)
    passoSubir: 0.05,       // hid:ok o "subir a caixa X m" sai em múltiplo de 5 cm
    margemSubir: 0.05,      // hid:ok e com 5 cm de sobra sobre a conta (arredondamento das perdas)
    iteracoesOferta: 3,     // hid:ok tentativas de altura da caixa proposta (barrilete → pressão → barrilete)
    entreforroSobe: [0.15, 0.10, 0.05, 0],   // hid:ok F5 Casa 487 (27/10/2026): folgas (m) acima do mínimo da laje testadas, da MAIOR para a menor, para o plano de distribuição sobre a laje ter declividade (critério RA)
    descidaMin: 0.05,       // hid:ok N23: o barrilete só desce pela tomada vertical se ganhar mais que isto (abaixo, já está no apoio)
    zDesvios: [2, 4, 6, 8]  // hid:ok passos da grade dos desvios em "Z" (os do js/hidaqtraco.js, e o de 40 cm: com duas colunas quase alinhadas o de 30 cm deixava toco)
  };
  /* a 2ª saída (coluna exclusiva da válvula de descarga): a espera com DN a partir deste é a da válvula (a de lavatório, pia, chuveiro e
     caixa acoplada é 20/25); os ângulos tentados a partir da saída principal, na ordem (o lado oposto é o da entrada da boia) */
  var ANG_SAIDA2 = [-Math.PI / 2, Math.PI / 2, -Math.PI / 3, Math.PI / 3, -2 * Math.PI / 3, 2 * Math.PI / 3];   // hid:ok 90°, 60° e 120° para cada lado
  /* ⚠ O LUGAR DAS COLUNAS DO CONSUMO (27/12/2026, casa de prova de dois banheiros): a rede da válvula é traçada primeiro e corria por cima da espera do outro banheiro. A coluna dele
     subia dentro do tubo dela, as duas redes viravam uma só num anel e a água entrava ao contrário. As colunas que ainda vão nascer entram como obstáculo */
  function colunasDe(lista, cx) {
    return lista.map(function (q) { return { a: P3(q.x, q.y, q.z), b: P3(q.x, Math.max(q.y, Math.min(cx.S.y - 0.10, q.y + 0.60)), q.z), r: raio(q.dnCol || q.dn), sistema: "agua_fria", id: "coluna · " + q.trecho, alheio: true }; });   // hid:ok 60 cm: a altura do registro e do nó da coluna até o tronco; 10 cm abaixo da saída da caixa
  }
  var FOLGA_CRUZA = 0.03;   // hid:ok 3 cm livres no cruzamento com a ventilação (o folgaCruzamento do js/hidcriterios.js)
  var TOL_NO = 0.005;   // hid:ok 5 mm: duas pontas no mesmo nó
  var PROVAS_CAIXA = 5;   // hid:ok lugares da caixa provados com o barrilete montado antes de ficar com o melhor
  var SOBE_LIGAR = 0.25, SOBE_LIGAR_MAX = 1;   // hid:ok passo e teto (m) da caixa proposta procurando a altura em que o barrilete cabe
  /* a caixa com a saída girada de `ang` em torno do centro (mesma cota e DN do conector): o furo da 2ª saída */
  function saidaGirada(cx, ang) {
    var o = {}; Object.keys(cx).forEach(function (k) { o[k] = cx[k]; });
    var dx = cx.S.x - cx.c.x, dz = cx.S.z - cx.c.z, c = Math.cos(ang), s = Math.sin(ang), S2 = {};
    Object.keys(cx.S).forEach(function (k) { S2[k] = cx.S[k]; });
    S2.x = r4(cx.c.x + dx * c + dz * s); S2.z = r4(cx.c.z - dx * s + dz * c); S2.cid = "saida2";
    o.S = S2;
    return o;
  }
  /* a descida em v (diferença num eixo) deixa toco até a coluna: mais que 2 mm (não está no prumo) e menos que o toco mínimo mais um passo da grade */
  /* ⚠ A DESCIDA QUE NÃO SE MONTA (27/12/2026, quatro plantas de prova com a caixa baixa): a tomada descia 9 a 11 cm entre o tê da ventilação e o joelho do barrilete. As duas bolsas não
     cabem: na obra uma peça fica dentro da outra. Menor que as duas peças juntas, o barrilete segue reto na cota da saída (dois joelhos a menos) e a conferência da pressão diz quanto subir */
  var _descida = {};
  function descidaMontavel(dn) {
    var k = String(dn); if (_descida[k] !== undefined) return _descida[k];
    var v = GEO_BAR.descidaMin, HG = null;
    try {
      HG = global.HidGeo || (typeof require === "function" ? require("./biminstgeo.js") : null);
      var zT = num(HG.cotasConexao("pvc_soldavel", "te", dn).zr, 0) / 1000;   // hid:ok mm → m: do eixo do tê até a ponta da bolsa (ficha do fabricante); o joelho é igual, com 2 mm de folga
      if (zT > 0) v = Math.max(v, r4(2 * zT + 0.002));   // hid:ok as duas peças
    } catch (e) { v = GEO_BAR.descidaMin; }
    return (_descida[k] = v);
  }
  function tocoCurto() { var H = HR(); return GEO_BAR.tocoMin + num(H && H.GEO && H.GEO.passo, 0); }
  function daToco(v) { v = Math.abs(v); return v > 0.002 && v < tocoCurto() - EPS ? 1 : 0; }   // hid:ok 2 mm: alinhado
  /* SINAPI (MG 06/2026 — data/sinapi-MG-2026-06.json): os itens da CAIXA que o modelo não desenha. tools/test-hid-barrilete.js
     confere cada código e o começo da descrição na base. Chave = bitola de rosca (BimInst.BITOLA_REF) ou DN (mm) em texto. */
  var SINAPI_CAIXA = {
    boia: { re: "^TORNEIRA DE BOIA PARA CAIXA D'ÁGUA, ROSCÁVEL", cod: { "1/2": "94795", "3/4": "94796", "1": "94797", "1 1/4": "94798", "1 1/2": "94799", "2": "94800" } },
    adaptador: { re: "^ADAPTADOR COM FLANGE", cod: { "20": "94783", "25": "94703", "32": "94704", "40": "94705", "50": "94706", "60": "94707", "75": "94713", "85": "94714", "110": "94715" } },
    /* a espessura da parede da caixa não está na ficha do fabricante: a faixa MAIS CARA (6 a 8 mm) — regra RA, incerto = o mais alto */
    furo: { re: "^FURO EM CAIXA D'ÁGUA COM ESPESSURA DE 6 ATÉ 8 MM", cod: { "15": "102588", "20": "102590", "25": "102592", "32": "102594", "40": "102596", "50": "102598", "60": "102600", "75": "102602", "100": "102604" } }
  };
  var PREFIXO_ORC = "Barrilete · ";
  var PROD_NOME = 3, PROD_SINAPI = 4;   // hid:ok índices da forma curta do produto da ficha: [tipo, fabricante, código, nome, SINAPI]   /* o rótulo dos serviços que este motor põe na caixa (os outros são da pessoa e ficam) */

  function avaliar(avaliarFam, f) { try { return typeof avaliarFam === "function" ? avaliarFam(f.famId, f.tipoId, f.inst || {}) : null; } catch (e) { return null; } }
  function achatar(ops) { var out = []; (function rec(L) { arr(L).forEach(function (o) { if (!o) return; if (o.op === "lote") rec(o.ops); else out.push(o); }); })(ops); return out; }
  function unit2(dx, dz) { var L = Math.sqrt(dx * dx + dz * dz); return L > EPS ? { x: dx / L, z: dz / L } : null; }

  /* ================================================ AS CAIXAS DO MODELO */
  function caixas(estado, avaliarFam) {
    var K = HK(), out = [];
    arr(estado && estado.familias).forEach(function (f) {
      if (!f || !RESERVATORIOS[f.famId]) return;
      var av = avaliar(avaliarFam, f), v = (av && av.valores) || {};
      var D = num(v.Diametro_corpo, 0) > 0 ? num(v.Diametro_corpo, 0) : num(v.Diametro, 0), H = num(v.Altura, 0);
      var cs = K && K._int ? K._int.conectores(avaliarFam, f) : [];
      var S = cs.filter(function (k) { return k.cid === "saida"; })[0] || null, E = cs.filter(function (k) { return k.cid === "entrada"; })[0] || null;
      var yb = num(f.inst && f.inst.y != null ? f.inst.y : f.y, 0);
      out.push({ f: f, id: String(f.id), famId: f.famId, tipoId: f.tipoId, av: av, R: D / 2, D: D, H: H, yb: yb, yt: r4(yb + H), c: { x: num(f.x, 0), z: num(f.z, 0) }, rot: num(f.rotY, 0),
                 S: S, E: E, volume: num(v.Volume_L, num(v.Capacidade_L, null)) });
    });
    return out;
  }

  /* onde a descida da tomada de cada caixa d'água cai em planta: a coluna de um cômodo que nasce a poucos centímetros dessa linha se alinha a ela (js/hidambiente.js) */
  function tomadas(estado, avaliarFam) {
    return caixas(estado, avaliarFam).filter(function (cx) { return cx.S; }).map(function (cx) { return { id: cx.id, x: r4(cx.S.x + Math.cos(cx.rot) * GEO_BAR.tocoSaida), z: r4(cx.S.z - Math.sin(cx.rot) * GEO_BAR.tocoSaida) }; });
  }

  /* CAIXAS INTERLIGADAS (27/10/2026, pedido do Rogério — Casa 487, duas Fortlev de 500 L): dois ou mais reservatórios elevados "do mesmo nível"
     (base a até GEO_BAR.nivelGrupo uma da outra, a até GEO_BAR.raioGrupo m em planta) formam UM barrilete: cada caixa com SUA saída e o
     registro dela (isolar uma para manutenção), as saídas se unem num coletor que alimenta TODAS as colunas. Agrupamento por proximidade
     encadeada, ordenado pelo id (o resultado não depende da ordem do modelo). Uma caixa só = grupo de 1 = o comportamento de sempre. */
  function agrupar(todas) {
    var grupos = [], visto = {};
    todas.slice().sort(function (a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); }).forEach(function (c) {
      if (visto[c.id]) return;
      var comp = [c], fila = [c]; visto[c.id] = 1;
      while (fila.length) {
        var q = fila.shift();
        todas.forEach(function (o) {
          if (visto[o.id]) return;
          if (Math.abs(o.yb - q.yb) <= GEO_BAR.nivelGrupo + EPS && d2(o.c, q.c) <= GEO_BAR.raioGrupo + EPS) { visto[o.id] = 1; comp.push(o); fila.push(o); }
        });
      }
      comp.sort(function (a, b) { return a.id < b.id ? -1 : (a.id > b.id ? 1 : 0); });
      grupos.push(comp);
    });
    return grupos;
  }

  /* ================================================ AS ESPERAS DE ÁGUA FRIA QUE O BARRILETE RECEBE
     a ponta "continua" de cima da rede de água fria (o forro/laje dos ambientes, a alimentação do aquecedor) e a espera da
     coluna do prédio (af_barrilete). N23 (26/10/2026): `valvula` = a espera EXCLUSIVA da válvula de descarga (o "-afb" do traçado novo, com o
     "-afc" do consumo do mesmo ambiente); `antiga` = "-afb" de um projeto da 1.2.184, em que ele era a espera do banheiro INTEIRO (sem
     "-afc"): vale como consumo. A espera de alimentação do KIT (a lateral do chuveiro, que o ramal do ambiente recebe),
     a da piscina e as saídas livres da própria caixa não entram. */
  function esperas(estado, avaliarFam, ops) {
    var B = BI(); if (!B || !B.conectividade) return [];
    var porOp = {}; achatar(ops).forEach(function (o) { if (o && o.op === "trecho" && o.id != null) porOp[String(o.id)] = o; });
    var trs = {}; arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) { trs[String(t.id)] = t; });
    var C = B.conectividade(estado, avaliarFam), out = [];
    /* 15/11/2026: a COLUNA de água fria aberta no alto, sem a marca "continua" (à mão/importada) também é espera — biminst.conectividade().colunasSoltas */
    arr(C.esperas).concat(arr(C.colunasSoltas)).forEach(function (e) {
      if (e.sistema !== "agua_fria") return;
      var o = porOp[String(e.trecho)] || {}, t = trs[String(e.trecho)];
      if (!t || o.bar != null || o.saidaLivre) return;
      var predio = /prédio/.test(String(e.motivo)) && o.predioParte === "af_barrilete", solta = /^coluna de água fria solta/.test(String(e.motivo));
      if (!predio && !solta && !/^espera de alimentação \(barrilete\/coluna\)/.test(String(e.motivo))) return;
      out.push({ opOrig: o && o.op === "trecho" ? o : null, trecho: String(e.trecho), ponta: e.ponta, x: num(e.x, 0), y: num(e.y, 0), z: num(e.z, 0), dn: num(t.dn, 0), material: t.material, predio: predio ? String(o.predio || "") : null,
                 aq: o.aq != null ? String(o.aq) : null, kit: o.kit != null ? String(o.kit) : null, amb: o.amb != null ? String(o.amb) : null,
                 valvula: o.valvula === true || (/-afb$/.test(String(e.trecho)) && trs[String(o.amb) + "-afc"] != null) || (o.kitParte === "valvula" && !predio),   /* a prumada do kit da válvula, quando a coluna já cai no topo dela (recolherTocos) */
                 antiga: /-afb$/.test(String(e.trecho)) && o.valvula !== true && trs[String(o.amb) + "-afc"] == null, solta: solta });
    });
    return out;
  }

  /* as ops de um barrilete ANTERIOR (todas as caixas, ou só a de `caixaId`): o Traçar de novo as apaga no mesmo lote */
  function anteriores(opsAchatadas, caixaId) {
    var vivos = {}, ordem = [];
    arr(opsAchatadas).forEach(function (o) {
      if (!o || o.id == null) return;
      if (o.op === "apagar") { delete vivos[String(o.id)]; return; }
      if (o.bar != null && /^bar-/.test(String(o.id)) && (caixaId == null || String(o.bar) === String(caixaId))) { if (!vivos[String(o.id)]) ordem.push(String(o.id)); vivos[String(o.id)] = o; }
    });
    var ids = [];
    ordem.forEach(function (id) { var o = vivos[id]; if (!o) return; ids.push(id); if (o.op === "acessorio" && o.novoId) ids.push(String(o.novoId)); });
    return ids;
  }

  /* ================================================ O APOIO (laje, parede, viga) sob um segmento, abaixo da cota `teto` */
  function apoios(estado) {
    var H = HR(), o = H && H.obstaculosDoBim ? H.obstaculosDoBim(estado, null) : { lajes: [], paredes: [], vigas: [] };
    return { lajes: arr(o.lajes), paredes: arr(o.paredes).map(function (w) { return { id: w.id, p1: w.p1, p2: w.p2, esp: num(w.espessura, 0), base: num(w.base, 0), topo: num(w.base, 0) + num(w.altura, 0) }; }), vigas: arr(o.vigas) };
  }
  /* os telhados do modelo durante um montarCaixa (para o `suporte` não apoiar o barrilete numa parede que FURA a cobertura) */
  var TEL_SUPORTE = [];
  function suporte(Ap, a, b, r, teto, comParapeito) {
    var s = -Infinity, x0 = Math.min(a.x, b.x) - r, x1 = Math.max(a.x, b.x) + r, z0 = Math.min(a.z, b.z) - r, z1 = Math.max(a.z, b.z) + r;
    var eLaje = 0;
    Ap.lajes.forEach(function (L) { if (L.topo <= teto + EPS && x1 >= L.x0 && x0 <= L.x1 && z1 >= L.z0 && z0 <= L.z1) { if (L.topo > s) eLaje = num(L.espessura, 0); s = Math.max(s, L.topo); } });
    var sLaje = s;
    /* ⚠ N23 (25/10/2026) — PLATIBANDA NÃO É APOIO. A parede que NASCE sobre a laje do trecho e sobe acima dela (platibanda, mureta, peitoril
       da área técnica) é atravessada com passante, como o barrilete já fazia quando a caixa ficava abaixo do topo dela. Antes, com a caixa
       ELEVADA acima da platibanda (o Corrigir da pressão baixa), o topo da platibanda virava o "apoio" do barrilete: ele corria em cima dela,
       sem carga estática (6.9.3), e o Traçar pedia subir a caixa DE NOVO — a base do projeto exemplo foi a 3,7 m. Parede do ático (sem laje
       por baixo do trecho, ou que desce além da laje) continua apoio, como antes. */
    var TOL_PAR = 0.05;   // hid:ok 5 cm: a base da parede "na" laje (geometria, não norma)
    /* 27/10/2026 (nada sobre o telhado): a parede cujo topo passa da face de baixo do telhado naquele ponto FURA a cobertura (platibanda, oitão): o
       barrilete não corre em cima dela — passa por baixo da telha, atravessando a parede com passante (avisado) */
    var tMeio = TEL_SUPORTE.length && HR().telhadoAbaixoDe ? HR().telhadoAbaixoDe(TEL_SUPORTE, (a.x + b.x) / 2, (a.z + b.z) / 2) : null;
    Ap.paredes.forEach(function (w) { if (w.topo > teto + EPS) return; if (tMeio && w.topo > tMeio.y - GEO_BAR.folgaTelhado) return; if (!comParapeito && sLaje > -Infinity && w.base >= sLaje - eLaje - TOL_PAR && w.topo > sLaje + TOL_PAR) return;   /* ⚠ 21/12: a platibanda que nasce no TOPO DA PAREDE (base na face de baixo da laje apoiada nela) também — antes só a que nascia sobre a laje */
      if (segSeg({ x: a.x, y: 0, z: a.z }, { x: b.x, y: 0, z: b.z }, { x: w.p1.x, y: 0, z: w.p1.z }, { x: w.p2.x, y: 0, z: w.p2.z }) <= w.esp / 2 + r) s = Math.max(s, w.topo); });
    /* idem a peça ACIMA da laje (terça, pontalete, viga da estrutura do telhado, com a face de baixo acima do topo da laje): o barrilete
       passa POR BAIXO dela, apoiado na laje — antes ela virava o apoio quando a caixa elevada punha o teto acima dela */
    Ap.vigas.forEach(function (v) { if (v.topo > teto + EPS) return; if (tMeio && v.topo > tMeio.y - GEO_BAR.folgaTelhado) return; if (!comParapeito && sLaje > -Infinity && num(v.altura, null) != null && v.topo - num(v.altura, 0) > sLaje + TOL_PAR) return; if (segSeg({ x: a.x, y: 0, z: a.z }, { x: b.x, y: 0, z: b.z }, { x: v.p1.x, y: 0, z: v.p1.z }, { x: v.p2.x, y: 0, z: v.p2.z }) <= num(v.largura, 0) / 2 + r) s = Math.max(s, v.topo); });
    return s;
  }
  /* a caixa do prédio (paredes + lajes) em planta: para o lado de FORA do extravasor e da limpeza */
  /* F5: o ponto (x, z) a cota y DENTRO do corpo de uma parede (o eixo da espera pode estar no miolo da parede, não só na face que o paredeDe do HidKit mede) */
  /* tolLat: a tolerância LATERAL contra a espessura. Sem ela, 2 cm (o EIXO da espera de fachada a 2 cm da face). ⚠ Quem confere o VOLUME do tubo
     (amostras no raio externo) passa 0: com 2 cm a coluna deslocada saía 15 mm da face da parede (revisão Codex 19/12, r4 item 5) */
  function naParedeCorpo(Ap, x, z, y, tolLat) {
    var tolP = 0.02, tolL = tolLat == null ? tolP : tolLat;   // hid:ok 2 cm de tolerância do ponto contra a espessura (critério de projeto)
    return Ap.paredes.some(function (w) {
      if (y < w.base - tolP || y > w.topo + tolP) return false;
      var dx = w.p2.x - w.p1.x, dz = w.p2.z - w.p1.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((x - w.p1.x) * dx + (z - w.p1.z) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t));
      return Math.sqrt(Math.pow(x - (w.p1.x + dx * t), 2) + Math.pow(z - (w.p1.z + dz * t), 2)) <= w.esp / 2 + tolL + EPS;   /* + EPS: o eixo a 2 cm da face (0,09000x com parede de 14 cm) reprovava por arredondamento */
    });
  }
  /* ADM-003 (18/12/2026): o ponto (x, z) a cota y DENTRO de uma laje. A borda lateral tem a MESMA tolerância de 2 cm do corpo da parede: a espera de
     fachada fica a 2 cm da face externa e a laje termina na face — antes a coluna "saía da laje" 2 cm e a espera do último pavimento ficava fora */
  /* ADM-003 (3ª rodada, 18/12/2026) — O ENCHIMENTO DO REBAIXO. A laje rebaixada (banheiro/área molhada do pavimento de cima: topo 25 cm abaixo
     das vizinhas) deixa, entre o topo dela e o piso do pavimento, o enchimento onde a obra passa a tubulação. A coluna que sobe da espera do
     térreo atravessava esses 25 cm e o motor a dava "fora da parede" (no sobrado de teste, 3 esperas fora do barrilete por isso). O piso do
     rebaixo é o topo da laje VIZINHA mais alta que encosta nela, se a diferença couber em REBAIXO_MAX; sem vizinha mais alta não há rebaixo. */
  var REBAIXO_MAX = 0.40;   // hid:ok 40 cm: acima disso o desnível é outro pavimento/mezanino, não enchimento de rebaixo (geometria, não norma)
  function pisoDoRebaixo(Ap, L) {
    var tolP = 0.02, bordaMin = 0.10, p = null;   // hid:ok 2 cm de tolerância de encosto (a mesma de naLajeCorpo); 10 cm de BORDA comum no mínimo
    Ap.lajes.forEach(function (M) {
      if (M === L || M.x0 > L.x1 + tolP || M.x1 < L.x0 - tolP || M.z0 > L.z1 + tolP || M.z1 < L.z0 - tolP) return;
      /* revisão Codex (18/12): duas lajes que só se tocam pelo CANTO não formam rebaixo — exige uma borda comum */
      if (Math.min(M.x1, L.x1) - Math.max(M.x0, L.x0) < bordaMin && Math.min(M.z1, L.z1) - Math.max(M.z0, L.z0) < bordaMin) return;
      /* revisão Codex (19/12, r4 item 4): a vizinha ENCOSTA pela borda (as duas se sobrepõem no máximo a tolerância numa direção). Uma laje mais alta
         SOBRE a projeção da outra (plataforma, laje de outro nível) não é o piso de um rebaixo: aceitá-la dava "enchimento" onde não há */
      if (Math.min(M.x1, L.x1) - Math.max(M.x0, L.x0) > 2 * tolP && Math.min(M.z1, L.z1) - Math.max(M.z0, L.z0) > 2 * tolP) return;
      var d = M.topo - L.topo;
      if (d > EPS && d <= REBAIXO_MAX + EPS) p = p == null ? M.topo : Math.max(p, M.topo);
    });
    return p;
  }
  function naRebaixo(Ap, x, z, y) {
    var tolP = 0.02;   // hid:ok 2 cm de tolerância lateral (a mesma de naLajeCorpo)
    return Ap.lajes.some(function (L) {
      if (!(x >= L.x0 - tolP - EPS && x <= L.x1 + tolP + EPS && z >= L.z0 - tolP - EPS && z <= L.z1 + tolP + EPS) || y < L.topo - EPS) return false;
      var piso = pisoDoRebaixo(Ap, L);
      return piso != null && y <= piso + EPS;
    });
  }
  function naLajeCorpo(Ap, x, z, y) {
    var tolP = 0.02;   // hid:ok 2 cm de tolerância lateral (a mesma de naParedeCorpo)
    return Ap.lajes.some(function (L) { return x >= L.x0 - tolP - EPS && x <= L.x1 + tolP + EPS && z >= L.z0 - tolP - EPS && z <= L.z1 + tolP + EPS && y <= L.topo + EPS && y >= L.topo - num(L.espessura, 0) - EPS; });
  }
  function contornoObra(Ap) {
    var bb = null;
    function add(x, z) { if (!bb) bb = { x0: x, x1: x, z0: z, z1: z }; bb.x0 = Math.min(bb.x0, x); bb.x1 = Math.max(bb.x1, x); bb.z0 = Math.min(bb.z0, z); bb.z1 = Math.max(bb.z1, z); }
    Ap.paredes.forEach(function (w) { var h = w.esp / 2; add(w.p1.x - h, w.p1.z - h); add(w.p1.x + h, w.p1.z + h); add(w.p2.x - h, w.p2.z - h); add(w.p2.x + h, w.p2.z + h); });
    Ap.lajes.forEach(function (L) { add(L.x0, L.z0); add(L.x1, L.z1); });
    return bb;
  }

  /* ================================================ A FONTE do respiro (texto do manual no catálogo do aquecedor, H6) */
  function respiroDoCatalogo(av) {
    var v = (av && av.valores) || {}, C = HCt(), it = null;
    try { if (C && C.porCodigo && v.Codigo) it = C.porCodigo(v.Fabricante, v.Codigo) || null; } catch (e) { it = null; }
    var t = txt(it && it.dados && it.dados.respiro), m = /(\d+(?:[.,]\d+)?)\s*m\s+acima do n[ií]vel m[aá]ximo/i.exec(t);
    return m ? { valor: Number(m[1].replace(",", ".")), texto: t, fabricante: txt(v.Fabricante) } : { valor: null, texto: t, fabricante: txt(v.Fabricante) };
  }
  /* o maior valor do respiro no catálogo inteiro (outro fabricante) — a reserva declarada quando o modelo não traz */
  function respiroReserva() {
    var C = HCt(), melhor = null;
    try {
      ["aquecedor_eletrico_acumulacao", "aquecedor_gas_acumulacao"].forEach(function (tp) {
        arr(C && C.porTipo ? C.porTipo(tp) : []).forEach(function (it) {
          var m = /(\d+(?:[.,]\d+)?)\s*m\s+acima do n[ií]vel m[aá]ximo/i.exec(txt(it && it.dados && it.dados.respiro));
          if (m) { var v = Number(m[1].replace(",", ".")); if (!melhor || v > melhor.valor) melhor = { valor: v, fabricante: txt(it.fabricante), texto: txt(it.dados.respiro) }; }
        });
      });
    } catch (e) { melhor = null; }
    return melhor;
  }

  /* ================================================ MONTAR — o barrilete de cada caixa do modelo
   * e = { estado, avaliarFam, ops (as do modelo + o lote da prévia), parametros, caixa (id, opcional: só ela),
   *       pressao (true = conferir a pressão pela NBR 5626), oferta (true = sem caixa, propor uma), programa (HidPrograma) }
   * → { ops, avisos[], pendencias[], decisoes[], ligadas, caixas[], esperasLigadas[], respiros[], oferta, pressao } */
  /* ⚠ A COLUNA CAI NO TOPO DO TUBO QUE ELA ALIMENTA (26/12/2026, JOELHO_DUPLO do auditor). Sem caixa no modelo, o cômodo deixa a espera de água num toco
     ao lado da prumada (o "-afc" de 20 cm e o "-afb" da válvula, de 12 cm): é onde quem liga à mão chega. Com o barrilete, a coluna descia no fim do
     toco e a água fazia um "Z": coluna, joelho, 20 cm, joelho, prumada — dois joelhos por coluna que só andam o tubo de lado. Agora o toco sai e a
     coluna desce no prumo da prumada (o plano é o mesmo; só muda onde ela cai). Se ali ela não couber reta, a espera volta para o toco, como antes.
     O toco que a pessoa mexeu (trocou o DN, moveu, travou, pôs registro) fica: só sai o que o Traçar pôs. */
  function tocosDeEspera(e) {
    var est = e.estado || {}, I = est.instalacoes || {}, TOL = BI() ? BI().TOL : 0.02, ops = achatar(e.ops), op = {}, mexido = {}, out = [];   // hid:ok a tolerância do motor
    ops.forEach(function (o) {
      if (!o) return;
      if (o.op === "trecho" && o.id != null) { op[String(o.id)] = o; delete mexido[String(o.id)]; }
      else if ((o.op === "instAlterar" || o.op === "mover") && o.id != null) mexido[String(o.id)] = 1;
      else if (o.op === "acessorio" && o.trecho != null) mexido[String(o.trecho)] = 1;
    });
    var afs = arr(I.trechos).filter(function (t) { return t.sistema === "agua_fria" && t.p1 && t.p2; }), aberta = null;
    afs.forEach(function (t) {
      var id = String(t.id), o = op[id]; if (!o || o.ambParte !== "espera_agua" || mexido[id] || !(t.continua === "p1" || t.continua === "p2")) return;
      var E = t[t.continua], P = t[t.continua === "p1" ? "p2" : "p1"], L = d2(E, P); if (Math.abs(E.y - P.y) > TOL || !(L > EPS) || L >= GEO_BAR.tocoMin - EPS) return;
      var liga = afs.filter(function (q) { return q !== t && segSeg(P, P, q.p1, q.p2) <= TOL; }); if (liga.length !== 1) return;   /* tê no topo: a coluna não tem um tubo só para continuar */
      var v = liga[0], k = d3(v.p1, P) <= TOL ? "p1" : (d3(v.p2, P) <= TOL ? "p2" : null), w = k ? v[k === "p1" ? "p2" : "p1"] : null;
      if (!w || d2(v[k], w) > EPS || !(v[k].y - w.y > TOL)) return;   /* só a prumada, com o topo aqui: a coluna continua reta */
      if (arr(I.pecas).some(function (q) { return d3({ x: num(q.x, 0), y: num(q.y, 0), z: num(q.z, 0) }, P) <= TOL; })) return;
      if (!aberta) { aberta = {}; esperas(est, e.avaliarFam, e.ops).forEach(function (s) { aberta[s.trecho + "|" + s.ponta] = s; }); }
      if (!aberta[id + "|" + t.continua]) return;   /* já ligada (ou de prédio): não é a espera desta conta */
      out.push({ toco: id, dn: num(t.dn, 0), tronco: String(v.id), ponta: k, continua: v.continua === k || v.continua === "ambos" ? null : (v.continua ? "ambos" : k), x: P.x, y: P.y, z: P.z });
    });
    return out;
  }
  function opsDosTocos(L) {
    var out = []; L.forEach(function (t) {
      var o = { op: "instAlterar", id: t.tronco, barToco: true }; if (t.continua) o.continua = t.continua;
      o[t.ponta === "p1" ? "partidoIni" : "partidoFim"] = true;   /* a coluna e a prumada do mesmo DN são UM tubo (cada parte com o seu dono, para refazer só uma): sem luva entre elas, como no tubo dividido (js/hideditar.js) */
      out.push({ op: "apagar", id: t.toco, barToco: true }, o);   /* barToco: quem separa o lote do cômodo do lote do barrilete sabe de quem são estas duas */
    });
    return out;
  }
  /* o modelo como fica sem esses tocos (o cálculo não reaplica as operações: só tira o tubo e abre a ponta da prumada) */
  function semTocos(e, L) {
    var e2 = {}, fora = {}, abre = {}, est = {}, I = {}, dnDe = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; });
    L.forEach(function (t) { fora[t.toco] = 1; dnDe[t.tronco] = t.dn; if (t.continua) abre[t.tronco] = t.continua; });
    Object.keys(e.estado).forEach(function (k) { est[k] = e.estado[k]; }); Object.keys(e.estado.instalacoes).forEach(function (k) { I[k] = e.estado.instalacoes[k]; });
    I.trechos = arr(I.trechos).filter(function (t) { return !fora[String(t.id)]; }).map(function (t) { var c = abre[String(t.id)]; if (!c) return t; var n = {}; Object.keys(t).forEach(function (k) { n[k] = t[k]; }); n.continua = c; return n; });
    est.instalacoes = I; e2.estado = est; e2.dnDaEspera = dnDe; e2.ops = arr(e.ops).concat([{ op: "lote", id: "bar-tocos", origem: "hidkit", ops: opsDosTocos(L) }]);
    return e2;
  }
  /* ⚠ O CANTO DA CAIXA REDONDA (28/12/2026): valendo como círculo, a caixa abre o caminho rente a ela e o barrilete costuma sair mais curto (bancada de 2 cubas); mas o caminho novo às
     vezes gasta uma perna curta que o caixote não gastava (casa com água quente: três pedaços de 12 cm). Com perna curta, monta de novo com a caixa valendo como caixote e fica o
     que tiver menos: liga mais esperas primeiro, depois menos pernas curtas; empate = o da caixa redonda */
  function montar(e) {
    var R = montarCom(e), n = pernasCurtas(R); if (!n || !e || e.caixote || e.pressao === false) return R;
    if (!arr(e.estado && e.estado.familias).some(function (f) { return /caixa-dagua|reservatorio/.test(txt(f && f.famId)); })) return R;
    var e2 = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; }); e2.caixote = true;
    var Q = montarCom(e2); return Q && num(Q.ligadas, 0) >= num(R.ligadas, 0) && pernasCurtas(Q) < n ? Q : R;
  }
  function pernasCurtas(R) {
    var T = arr(R && R.ops).filter(function (o) { return o && o.op === "trecho" && /-(barrilete|tomada|coluna)-\d+b?$/.test(txt(o.id)); }), ids = {}; T.forEach(function (o) { ids[o.id] = 1; });
    return T.filter(function (o) { return !/b$/.test(o.id) && !ids[o.id + "b"] && d3(o.p1, o.p2) < GEO_BAR.tocoMin - 0.005; }).length;   // hid:ok 5 mm: arredondamento do caimento; o par "b" é a coluna partida pelo registro
  }
  function montarCom(e) {
    e = e || {};
    var T = e.recolherTocos === false || !BI() || !caixas(e.estado || {}, e.avaliarFam).length ? [] : tocosDeEspera(e), R = null;
    while (T.length) {
      R = montar0(semTocos(e, T));
      var cai = {}, ruim = {}, de = {};
      R.ops.forEach(function (o) { if (o.barEspera == null) return; var k = String(o.barEspera); if (o.barDesvio || o.barPasse || o.barTe) ruim[k] = 1; else if (o.op === "trecho") cai[k] = 1; });
      var ficam = T.filter(function (t) { return cai[t.tronco] && !ruim[t.tronco]; });
      if (ficam.length === T.length) {
        T.forEach(function (t) { de[t.tronco] = t.toco; });
        /* quem chamou conhece a espera pelo nome dela no cômodo (o toco) */
        R.esperasLigadas = R.esperasLigadas.map(function (id) { return de[id] || id; }); R.tocos = T;
        R.ops.forEach(function (o) { if (o.op === "trecho" && o.barEspera != null && de[String(o.barEspera)]) o.partidoFim = true; });
        R.ops = opsDosTocos(T).concat(R.ops);
        return emLinha(e, R);
      }
      T = ficam;
    }
    return emLinha(e, montar0(e));
  }
  /* A COLUNA QUE CONTINUA A ESPERA EM PÉ (26/12/2026): a coluna do prédio sobe até o registro e deixa uma espera de 15 cm acima dele; a do barrilete descia
     em cima dela e a rede contava uma luva a 12 cm do joelho, no meio de um tubo reto. Mesmo prumo, mesmo DN, mesmo material: é UM tubo, cortado no
     comprimento — as mesmas marcas do tubo dividido. DN diferente continua com a redução. */
  function emLinha(e, R) {
    var trs = {}, col = {};
    arr(e.estado && e.estado.instalacoes && e.estado.instalacoes.trechos).forEach(function (t) { trs[String(t.id)] = t; });
    R.ops.forEach(function (o) { if (o.op === "trecho" && o.barEspera != null && o.sistema === "agua_fria") (col[String(o.barEspera)] = col[String(o.barEspera)] || []).push(o); });
    Object.keys(col).forEach(function (id) {
      var t = trs[id]; if (!t || !t.p1 || !t.p2 || col[id].length !== 1) return;
      var o = col[id][0], k = t.p1.y > t.p2.y ? "p1" : "p2", w = k === "p1" ? t.p2 : t.p1;
      if (o.barDesvio || o.barPasse || o.barTe || o.partidoFim || t[k === "p1" ? "partidoIni" : "partidoFim"]) return;
      if (o.dn !== t.dn || o.material !== t.material || d3(o.p2, t[k]) > EPS || d2(o.p1, o.p2) > EPS || d2(t[k], w) > EPS || !(o.p1.y > o.p2.y)) return;
      o.partidoFim = true;
      var m = { op: "instAlterar", id: id, barToco: true }; m[k === "p1" ? "partidoIni" : "partidoFim"] = true; R.ops.push(m);
    });
    return R;
  }
  function montar0(e) {
    var estado = e.estado || {}, avaliarFam = e.avaliarFam, par = e.parametros || {}, B = BI(), K = HK(), H = HR();
    var out = { ops: [], avisos: [], pendencias: [], decisoes: [], ligadas: 0, caixas: [], esperasLigadas: [], respiros: [], oferta: null, pressao: [], barInfo: [], reservas: [] };
    function pend(chave, texto, els, acao) { out.pendencias.push({ chave: chave, texto: texto, motivo: texto, elementos: arr(els).map(String), acao: acao || null }); }
    function aviso(texto, els, acao) { out.avisos.push({ texto: texto, elementos: arr(els).map(String), acao: acao || null }); }
    if (!B || !K || !H) { pend("bar.motores", "Barrilete: motores não carregados (BimInst, HidKit, HidRota)", []); return out; }
    var opsAch = achatar(e.ops);
    var CX = caixas(estado, avaliarFam).filter(function (c) { return e.caixa == null || c.id === String(e.caixa); });
    var ESP = esperas(estado, avaliarFam, e.ops);
    /* ⚠ o toco que saiu pode ser mais grosso que a prumada (a válvula de descarga em DN 75 sobre a prumada de DN 50): a coluna segue o DN dele, senão recolher o toco afinava a coluna */
    if (e.dnDaEspera) ESP.forEach(function (s) { s.dn = Math.max(s.dn, num(e.dnDaEspera[s.trecho], 0)); });
    if (!ESP.length) {
      if (CX.length && e.caixa != null) aviso("Barrilete da caixa " + CX[0].id + ": nenhuma espera de água fria no modelo para ligar — trace os ambientes antes (Traçar automaticamente) e monte de novo.", [CX[0].id]);
      return out;
    }
    if (!caixas(estado, avaliarFam).length) {
      if (e.oferta) { var Of = ofertar(e, ESP); out.oferta = Of; if (Of && Of.acao) out.avisos.push(Of.aviso); else if (Of && Of.pendencia) out.pendencias.push(Of.pendencia); }
      return out;
    }
    if (!CX.length) return out;
    /* cada espera vai à caixa mais perto em planta (várias caixas = um barrilete por caixa) */
    var todas = caixas(estado, avaliarFam), porCx = {}, porId = {};
    todas.forEach(function (c) { porId[c.id] = c; });
    ESP.forEach(function (s) { var best = null; todas.forEach(function (c) { if (!best || d2(s, c.c) < d2(s, best.c) - EPS) best = c; }); if (best) (porCx[best.id] = porCx[best.id] || []).push(s); });
    /* CAIXAS INTERLIGADAS: o grupo tem UMA principal (a de menor soma das distâncias às esperas do grupo; empate = o menor id) que recebe todas as
       esperas e monta o barrilete; as demais (satélites) só têm a saída com o registro dela, ligada ao coletor da principal */
    var primariaDe = {}, satsDe = {}, grupoDe = {};
    agrupar(todas).forEach(function (g) {
      if (g.length < 2) return;
      var esps = []; g.forEach(function (c) { arr(porCx[c.id]).forEach(function (s) { esps.push(s); }); });
      var prim = g.slice().sort(function (a, b) {
        var sa = esps.reduce(function (m, s) { return m + d2(s, a.c); }, 0), sb = esps.reduce(function (m, s) { return m + d2(s, b.c); }, 0);
        return Math.abs(sa - sb) > EPS ? sa - sb : (a.id < b.id ? -1 : 1);
      })[0];
      porCx[prim.id] = esps; satsDe[prim.id] = g.filter(function (c) { return c !== prim; });
      g.forEach(function (c) { grupoDe[c.id] = g; if (c !== prim) { primariaDe[c.id] = prim.id; porCx[c.id] = []; } });
    });
    /* pediu UMA caixa de um grupo: monta o grupo inteiro (o barrilete é um só) */
    if (e.caixa != null && CX.length === 1 && grupoDe[CX[0].id]) CX = grupoDe[CX[0].id].slice();
    CX.forEach(function (cx) {
      if (primariaDe[cx.id]) return;   /* satélite: é montada junto da principal, mais abaixo */
      var lista = porCx[cx.id] || []; if (!lista.length) return;
      var SAT = arr(satsDe[cx.id]);
      if (!SAT.length) { var vx = volumeExagerado(e, cx); if (vx) out.avisos.push({ texto: vx.texto, elementos: [cx.id], acao: vx.acao, volume: vx }); }   /* caixa posta exagerada: aviso com o Corrigir da troca de tipo */
      function mc(ee, cc, ll, oa, oo) { oo = oo || {}; if (!oo.secundaria && SAT.length) oo.satelites = SAT; return montarCaixa(ee, cc, ll, oa, oo); }
      /* N23 (26/10/2026, "o nosso barrilete está saindo com 50 ou 60 mm"): a espera da VÁLVULA DE DESCARGA é DN 40/50 (1 1/4"–1 1/2") e
         o barrilete pegava o maior DN a jusante — um banheiro com válvula engordava a saída e o tronco inteiros. Como se executa: a
         válvula tem SAÍDA e COLUNA EXCLUSIVAS na caixa (Tigre/Deca) e o consumo dos outros aparelhos sai em 25/32. Critério da espera da
         válvula: a MARCADA pelo traçado do ambiente (`valvula`, o "-afb" — js/hidambiente.js), não o DN. Defeito de 26/10/2026 (1.2.184):
         o critério era DN ≥ 40 por AMBIENTE e o ambiente deixava UMA espera só (o tronco do banheiro inteiro, DN 50 porque tem válvula),
         então bacia, lavatório e chuveiro desciam pela "coluna exclusiva" da válvula. Agora o banheiro deixa DUAS esperas (consumo e
         válvula) e só a da válvula vai à 2ª saída. Sem lugar para a 2ª saída: uma saída só, como antes (aviso).
         A regra é COLUNA exclusiva da válvula (não necessariamente saída exclusiva): a 2ª saída só vale se não piora a descida/pressão
         da principal (abaixo). NÃO vale para prédio: lá a válvula segue a coluna do prédio (`predio` != null fica fora de `lV`). */
      var lV = lista.filter(function (s) { return s.valvula && s.predio == null && !s.aq; }), lC = lista.filter(function (s) { return lV.indexOf(s) < 0; });
      var sec = null, ang2 = null, R = null, reserva = null;
      /* projeto da 1.2.184 (o "-afb" era a espera do banheiro inteiro): vale como consumo e o usuário é avisado */
      lista.forEach(function (s) { if (s.antiga) out.avisos.push({ texto: "Este banheiro foi traçado numa versão anterior: use Traçar automaticamente de novo para a válvula ter coluna exclusiva (a espera " + s.trecho + " é do banheiro inteiro e foi ligada como consumo).", elementos: [s.trecho], acao: null }); });
      /* o lado da 2ª saída: o 1º em que ela liga todas as válvulas E a principal fecha sem esbarrar nela (coluna, caminho, respiro do
         boiler) E a principal ainda DESCE (a tomada vertical); sem lado limpo, o 1º em que as duas fecham com a descida (com as
         pendências de esbarrar, que dizem o que lançar à mão). O lado em que a principal não desce NUNCA vale: o barrilete ficaria na
         cota da saída e a pressão faltaria (defeito de 26/10/2026, cenário de 2 banheiros) */
      function esbarra(Rx) { return Rx.pendencias.some(function (p) { return /^bar\.(respiro|coluna|caminho)$/.test(p.chave); }) || arr(Rx.decisoes).some(function (d) { return /^bar\.desvio_coluna_/.test(String(d.id)); }); }   /* o desvio por baixo do obstáculo (17/11/2026) é a rede de segurança: lado sem desvio vale mais */
      /* ⚠ A 2ª SAÍDA COLADA NO FUNDO DA CAIXA (16/12/2026, sobrado de prova com a caixa elevada): a principal descia pela tomada até a laje e a 2ª
         (a coluna exclusiva da válvula) corria na cota da saída — sem os 5 kPa da NBR 5626:2020 6.9.3 e com pressão NEGATIVA no topo. A conferência
         de pressão não a via (tira da conta o barrilete colado da própria caixa). Sem descida (a tomada), o lado não vale: UMA saída. */
      var coladaS = function (Rx) { return !!Rx && arr(Rx.ops).some(function (o) { return /-barrilete-/.test(String(o.id)); }) && !arr(Rx.ops).some(function (o) { return /-tomada-/.test(String(o.id)); }); };
      if (lV.length && lC.length && cx.S && !SAT.length && !e.umaSaida) {
        /* ⚠ AS DUAS SAÍDAS NA MESMA COTA (24/12/2026): a família tem UMA cota de furo (Y_saida) e a flange pede outra conforme o DN (DN 50 = 5,5 cm, DN 75 = 9,5 cm).
           Com DN diferentes, o tubo da 2ª nascia a 4 cm do conector dela e a rede não ligava. Vale a cota maior nas duas. */
        var furoPar = 0, limpa = null;
        /* ⚠ (26/12/2026) entre os dois quartos de volta livres vale o de barrilete melhor (a nota do planejarCom: toco, água perto do esgoto). Antes valia sempre o primeiro: a
           descida da válvula a 12 cm da coluna dela pedia dois joelhos com um toco que não se monta, com o outro lado da caixa livre */
        for (var ia = 0; ia < ANG_SAIDA2.length && !(limpa && (limpa.nota < EPS || ia > 1)); ia++) {   // hid:ok os dois primeiros são os quartos de volta
          var Rv = montarCaixa(e, saidaGirada(cx, ANG_SAIDA2[ia]), lV, opsAch, { secundaria: true, nOp0: 500, furoMin: furoPar, obst: colunasDe(lC, cx) });   // hid:ok ids da 2ª saída a partir de 500
          if (!(Rv.ok && Rv.ligadas === lV.length)) Rv = montarCaixa(e, saidaGirada(cx, ANG_SAIDA2[ia]), lV, opsAch, { secundaria: true, nOp0: 500, furoMin: furoPar });   // hid:ok sem caminho desviando das colunas: o de antes
          if (!(Rv.ok && Rv.ligadas === lV.length)) continue;
          if (coladaS(Rv)) continue;   /* ⚠ a 2ª saída que não desce até a laje nunca vale (16/12/2026: -6,79 kPa no topo dela, ver coladaS) */
          var Rp = mc(e, cx, lC, opsAch, { obst: Rv.novos.map(function (o) { return { a: o.a, b: o.b, r: o.r, sistema: o.sistema, id: "2ª saída · " + o.id, alheio: true }; }), saida2: { dn: Rv.dnSaida, ang: ANG_SAIDA2[ia] }, furoMin: furoPar });
          if (!furoPar && Rp.dnSaida && Math.abs(cotaFuro(Rv.dnSaida) - cotaFuro(Rp.dnSaida)) > EPS) { furoPar = Math.max(cotaFuro(Rv.dnSaida), cotaFuro(Rp.dnSaida)); ia--; continue; }
          if (!Rp.ok || Rp.semTomada) continue;
          var notaP = num(Rp.notaPlano, 0) + num(Rv.notaPlano, 0);
          if (!esbarra(Rp) && !esbarra(Rv)) { if (!limpa || notaP < limpa.nota - EPS) limpa = { sec: Rv, ang: ANG_SAIDA2[ia], R: Rp, nota: notaP }; }
          else if (!reserva) reserva = { sec: Rv, ang: ANG_SAIDA2[ia], R: Rp };
        }
        limpa = limpa || reserva; if (limpa) { sec = limpa.sec; ang2 = limpa.ang; R = limpa.R; }
      }
      /* N23 (revisão, 26/10/2026): a regra de projeto é COLUNA exclusiva da válvula, não necessariamente SAÍDA exclusiva da caixa. Monta-se
         também a configuração de UMA saída só (cada espera já tem a sua coluna desde o barrilete) e a 2ª saída só fica se não piora:
         a principal desce e a pressão não falta onde a de uma saída atende. Prédio (espera `predio`) não entra: a válvula segue a coluna
         do prédio. */
      var motivoUma = null;
      /* CAIXAS INTERLIGADAS: uma saída só por caixa e todas as colunas (as da válvula também) pelo coletor — com a 2ª saída exclusiva, fechar a
         caixa que a tem cortaria a válvula de descarga, e o pedido é que a outra abasteça TUDO */
      /* PRESSURIZADOR (29/12/2026): com duas saídas ele pegaria só metade da casa, e a válvula ou os outros pontos seguiriam sem pressão */
      if (e.umaSaida && lV.length && lC.length) motivoUma = "a casa tem pressurizador, e toda a água precisa passar por ele";
      else if (SAT.length && lV.length && lC.length) motivoUma = "caixas interligadas: todas as colunas (as da válvula de descarga também) saem pelo coletor comum, para que uma caixa fechada para manutenção não corte nenhuma coluna";
      else if (!sec && lV.length && lC.length && cx.S) motivoUma = "nenhum lado deixa a saída principal descer até a laje com a 2ª saída";
      if (sec) {
        var R1 = mc(e, cx, lista, opsAch);
        /* ⚠ A 2ª SAÍDA COLADA NO FUNDO DA CAIXA (16/12/2026, sobrado de prova com a caixa elevada 1 m): a principal descia pela tomada até a laje e a 2ª
           (a coluna exclusiva da válvula) corria na cota da saída — sem os 5 kPa da NBR 5626:2020 6.9.3 e com pressão NEGATIVA no topo. A conferência
           de pressão NÃO via, porque tira da conta o barrilete colado da própria caixa (ele "sobe junto"). Uma saída que desce vale mais. */
        var colada = function (Rx) { return !!Rx && !arr(Rx.ops).some(function (o) { return /-tomada-/.test(String(o.id)); }); };
        if (R1.ok && colada(sec) && !colada(R1)) motivoUma = "a 2ª saída ficaria colada no fundo da caixa (sem descer até a laje: sem os 5 kPa da NBR 5626:2020 6.9.3) e a de uma saída desce";
        if (motivoUma) { /* já decidido acima */ }
        else if (!R1.semTomada && !esbarra(R1) && (esbarra(R) || esbarra(sec))) motivoUma = "a 2ª saída só fechava com interferência a lançar à mão, e a de uma saída não";
        else if (e.pressao !== false && R1.ok) {
          var pA = pressaoDaConfig(e, out.ops.concat(sec.ops, R.ops), cx), p1 = pressaoDaConfig(e, out.ops.concat(R1.ops), cx);
          if (pA.baixa && (!p1.baixa || pA.subir > p1.subir + EPS)) motivoUma = "com a 2ª saída a pressão " + (p1.baixa ? "faltaria mais" : "faltaria") + " no ponto mais desfavorável (subir " + f2(pA.subir) + " m contra " + (p1.baixa ? f2(p1.subir) + " m" : "nada") + " com uma saída só)";
        }
        if (motivoUma) { sec = null; ang2 = null; R = R1; }
      }
      if (!R) R = mc(e, cx, lista, opsAch);
      if (!sec && lV.length && lC.length) out.avisos.push({ texto: "Caixa d'água " + cx.id + ": " + (motivoUma || "não houve lugar para a 2ª saída da caixa") + "; ficou UMA saída com a coluna exclusiva da válvula de descarga (a regra de projeto é a coluna exclusiva, que se mantém desde o barrilete). O barrilete ficou com o DN dela (" + lV.map(function (s) { return s.dn; }).join(", ") + "). Para a 2ª saída, gire a caixa ou libere o lado dela e trace de novo.", elementos: [cx.id], acao: null });
      if (sec) {
        sec.ops.forEach(function (o) { out.ops.push(o); });
        sec.avisos.forEach(function (a) { out.avisos.push(a); });
        sec.pendencias.forEach(function (p) { out.pendencias.push(p); });
        sec.decisoes.forEach(function (d) { out.decisoes.push(d); });
        out.ligadas += sec.ligadas; out.esperasLigadas = out.esperasLigadas.concat(sec.esperasLigadas);
        arr(sec.reservas).forEach(function (x) { out.reservas.push(x); });
      }
      R.ops.forEach(function (o) { out.ops.push(o); });
      R.avisos.forEach(function (a) { out.avisos.push(a); });
      R.pendencias.forEach(function (p) { out.pendencias.push(p); });
      R.decisoes.forEach(function (d) { out.decisoes.push(d); });
      R.respiros.forEach(function (x) { out.respiros.push(x); });
      out.ligadas += R.ligadas; out.esperasLigadas = out.esperasLigadas.concat(R.esperasLigadas);
      arr(R.reservas).forEach(function (x) { out.reservas.push(x); });
      out.caixas.push({ id: cx.id, ok: R.ok, ligadas: R.ligadas, subir: R.subir || null });
      if (R.barInfo) out.barInfo.push(R.barInfo);
      /* os SATÉLITES do grupo: cada caixa com a SUA saída (toco, registro, tê da ventilação), extravasor, limpeza e boia — o coletor que as une
         já saiu no barrilete da principal (o trecho "coletor"). Satélite que o coletor não alcançou fica com pendência e sem saída. */
      var ligadasSat = [];
      SAT.forEach(function (sc, iS) {
        if (!R.ok || arr(R.satLigadas).indexOf(sc.id) < 0) {
          pend("bar.interligacao", "Caixa d'água " + sc.id + ": não consegui ligar a saída dela ao coletor da caixa " + cx.id + " (sem caminho livre ou sem altura) — ligue à mão com registro de gaveta, ou separe as caixas (cada uma com seu barrilete)", [sc.id, cx.id]);
          out.caixas.push({ id: sc.id, ok: false, ligadas: 0, subir: null });
          return;
        }
        var Rs = montarCaixa(e, sc, [], opsAch, { satelite: { primaria: cx, decl: R.decl, dn: R.dnSaida, alim: R.alimE2 || null }, nOp0: 100 * (iS + 1), obst: arr(R.novos).filter(function (n) { return n.satDe !== sc.id; }) });   // hid:ok os ids do satélite começam em 100 × n
        Rs.ops.forEach(function (o) { out.ops.push(o); });
        /* B2b: a espera única virou o tê do toco do alimentador (no satélite) — a ponta "continua" antiga da principal ali deixou de ser ponta */
        if (Rs.alimUnida) out.ops.forEach(function (o) { if (o.op !== "trecho" || o.bar !== cx.id || o.barParte !== "alimentacao" || !o.continua) return; var q = o[o.continua]; if (q && d3(q, Rs.alimUnida) <= BI().TOL) { delete o.continua; delete o.saidaLivre; } });
        Rs.avisos.forEach(function (a) { out.avisos.push(a); });
        Rs.pendencias.forEach(function (p) { out.pendencias.push(p); });
        Rs.decisoes.forEach(function (d) { out.decisoes.push(d); });
        out.caixas.push({ id: sc.id, ok: Rs.ok, ligadas: 0, subir: null });
        if (Rs.barInfo) out.barInfo.push(Rs.barInfo);
        if (Rs.ok) ligadasSat.push(sc);
      });
      if (ligadasSat.length) {
        var gTodas = [cx].concat(ligadasSat), vol = gTodas.reduce(function (m, c) { return m + num(c.volume, 0); }, 0);
        out.decisoes.unshift({ id: "bar.interligadas", texto: "Caixas " + gTodas.map(function (c) { return c.id; }).join(" e ") + " interligadas: barrilete comum" + (R.coletorM ? " (coletor de " + f2(R.coletorM) + " m)" : "") + "; fechando o registro de uma, a outra abastece tudo. Cada caixa tem a sua saída com registro de gaveta, ventilação, extravasor, limpeza com registro e entrada de boia com registro; o alimentador predial chega numa espera única e se divide para as boias (registro em cada uma). Mesma base (a até " + f2(GEO_BAR.nivelGrupo) + " m) e até " + f2(GEO_BAR.raioGrupo) + " m em planta (critério RA). Volume útil = soma" + (vol > 0 ? " (" + f2(vol).replace(",00", "") + " L)" : "") + "; o nível d'água é o mesmo nas duas." });
      }
    });
    /* PRESSÃO no ponto mais desfavorável (o mesmo cálculo do dimensionamento) — sobre a prévia com o barrilete */
    if (e.pressao !== false && out.ligadas) {
      out.caixas.forEach(function (c) {
        if (!c.ok) return;
        var Pz = conferirPressao(e, out.ops, todas.filter(function (x) { return x.id === c.id; })[0]);
        if (!Pz) return;
        out.pressao.push(Pz);
        arr(Pz.achados).forEach(function (a) { out.pendencias.push(a); });
      });
    }
    return out;
  }

  /* a pressão de UMA configuração do barrilete (sem as bases de apoio: só o "falta/quanto subir"), para escolher entre 1 e 2 saídas */
  function pressaoDaConfig(e, ops, cx) {
    var e2 = {}; Object.keys(e).forEach(function (k) { e2[k] = e[k]; }); e2._semBase = true;
    var Pz = null; try { Pz = conferirPressao(e2, ops, cx); } catch (eP) { Pz = null; }
    var baixa = !!Pz && arr(Pz.achados).some(function (a) { return a.chave === "bar.pressao_baixa"; });
    return { baixa: baixa, subir: baixa ? num(Pz.subir, 0) : 0 };
  }

  /* ---------------------------------------------- o barrilete de UMA caixa */
  function montarCaixa(e, cx, lista, opsAch, opc) {
    var Hh = HR();
    try { TEL_SUPORTE = Hh && Hh.obstaculosDoBim ? arr(Hh.obstaculosDoBim(e.estado || {}, e.avaliarFam).telhados) : []; } catch (eT) { TEL_SUPORTE = []; }
    try { return montarCaixa0(e, cx, lista, opsAch, opc); } finally { TEL_SUPORTE = []; }
  }
  function montarCaixa0(e, cx, lista, opsAch, opc) {
    opc = opc || {};
    var estado = e.estado || {}, avaliarFam = e.avaliarFam, par = e.parametros || {}, B = BI(), K = HK(), H = HR(), G = H.GEO;
    var res = { ok: false, ops: [], avisos: [], pendencias: [], decisoes: [], ligadas: 0, esperasLigadas: [], respiros: [], subir: null, barInfo: null, satLigadas: [], reservas: [] };
    function pend(chave, texto, els, acao) { res.pendencias.push({ chave: chave, texto: texto, motivo: texto, elementos: arr(els).map(String), acao: acao || null }); }
    function aviso(texto, els, acao) { res.avisos.push({ texto: texto, elementos: arr(els).map(String), acao: acao || null }); }
    var nome = "Caixa d'água " + cx.id + (opc.secundaria ? " (2ª saída: coluna exclusiva da válvula de descarga)" : "");
    var SATELITES = arr(opc.satelites);   /* caixas interligadas a esta (a principal do grupo): as saídas delas entram na árvore como "fontes" */
    if (!cx.S) { pend("bar.saida", nome + ": a família não tem o ponto de saída (consumo) — use a família hid-caixa-dagua do catálogo", [cx.id]); return res; }
    var folga = num(par.folga, G.folga), mNo = num(par.margemNo, G.margemNo), passo = G.passo, Lr = B.ACESSORIO_PADRAO, TOL = B.TOL;
    var decl0 = num(par.declividadeBarrilete, GEO_BAR.declividade);
    /* N23: a pressão dinâmica mínima "em qualquer ponto da rede" (NBR 5626:2020, 6.9.3 — pelo HidNormas) em metros de coluna d'água */
    var hRedeM = (function () { var Nn0 = NN(), Hh0 = HHi(); try { var c0 = Nn0 ? Nn0.consulta("af.pressao.dinamica_minima_rede", null, "valor") : null; return c0 && c0.ok && Hh0 ? Hh0.kpaParaM(num(c0.valor, 0)) : 0; } catch (eR) { return 0; } })();
    var matAF = B.SISTEMAS.agua_fria.material, dnsAF = arr((B.MATERIAIS[matAF] || {}).dns), dnPad = (B.MATERIAIS[matAF] || {}).dn;
    function comercial(dn) { var ok = dnsAF.filter(function (d) { return d >= dn - EPS; }); return ok.length ? ok[0] : (dnsAF.length ? dnsAF[dnsAF.length - 1] : dn); }
    /* N23 (26/10/2026, referências Fortlev/Tigre do Rogério): o registro APARENTE da caixa e do barrilete é o de ESFERA de PVC soldável — a
       regra do próprio catálogo (js/biminst.js ACESSORIOS: "APARENTE (barrilete, cavalete...) = registro de esfera"); antes saía o de
       gaveta de latão bruto, que é o do embutido */
    var RG_FAM = "ra-registro-esfera", tipoRg = B.varianteAuto ? B.varianteAuto("registro_esfera", { sistema: "agua_fria", material: matAF, aplicacao: "reservacao" }) : "soldavel";
    var Ap = apoios(estado), teto = cx.S.y;
    var obst = H.obstaculosDoBim(estado, avaliarFam), vols = arr(obst.familias).map(function (v) { if (!e.caixote || !(v.raio > 0)) return v; var q = {}; Object.keys(v).forEach(function (k) { q[k] = v[k]; }); q.raio = 0; return q; }), TEL = arr(obst.telhados);
    /* B2b: vigas e pilares (ver o fim do conflito): eixo da viga na meia altura; pilar no eixo vertical. `r` = a cápsula, que só descarta depressa o que está longe; quem decide é a
       caixa da peça (`cx`), a mesma do auditor */
    var HCr = dep("HidCriterios", "./hidcriterios.js"), KCr = HCr && HCr._int && HCr._int.recorte && HCr._int.caixaCentro ? HCr._int : null;
    var ESTR = arr(obst.vigas).map(function (v) {
      var al = num(v.altura, 0), tp = num(v.topo, 0), yM = tp - al / 2, lg = num(v.largura, 0), cxV = KCr && al > 0 && lg > 0 ? KCr.caixaSeg(v.p1, v.p2, lg, tp - al, tp) : null;
      return { id: v.id, a: P3(v.p1.x, yM, v.p1.z), b: P3(v.p2.x, yM, v.p2.z), r: cxV ? Math.sqrt(lg * lg + al * al) / 2 + LADO_VIGA : Math.max(lg, al) / 2, cx: cxV, lado: LADO_VIGA };
    }).concat(arr(obst.pilares).map(function (q) {
      var y0 = num(q.base, 0), h = num(q.altura, 0), lx = num(q.largura, 0), lz = num(q.profundidade, 0) || lx, cxP = KCr && lx > 0 && h > 0 ? KCr.caixaCentro(q.x, q.z, lx, lz, q.rotY, y0, y0 + h) : null;
      return { id: q.id, pilar: true, a: P3(q.x, y0, q.z), b: P3(q.x, y0 + h, q.z), r: cxP ? Math.sqrt(lx * lx + lz * lz) / 2 + LADO_PILAR : Math.max(lx, num(q.profundidade, 0)) / 2, cx: cxP, lado: LADO_PILAR };
    }));
    if (TEL.length && H.telhadoAbaixoDe && !opc.secundaria) {
      var tcx = H.telhadoAbaixoDe(TEL, cx.c.x, cx.c.z);
      if (tcx && cx.yt > tcx.y - EPS) aviso(nome + ": o topo da caixa (" + f2(cx.yt) + " m) passa da face de baixo do telhado " + tcx.id + " (" + f2(tcx.y) + " m) — a caixa atravessa a cobertura: suba o telhado nesse trecho ou baixe a caixa (os tubos horizontais dela correm abaixo do telhado)", [cx.id, tcx.id]);
    }
    var existentes = arr(estado.instalacoes && estado.instalacoes.trechos).map(function (t) { return { a: t.p1, b: t.p2, r: raio(t.dn), sistema: t.sistema, id: String(t.id) }; }).concat(arr(opc.obst));
    var novos = [], todosFixo = null;
    var nOp = num(opc.nOp0, 0);   /* a 2ª saída começa em 500: os ids das duas não se cruzam */
    function novoId(parte) { nOp++; return "bar-" + cx.id + "-" + parte + "-" + nOp; }
    var marca = { bar: cx.id };
    function T(parte, sis, dn, p1, p2, extra) {
      var o = { op: "trecho", id: novoId(parte), sistema: sis || "agua_fria", material: matAF, dn: dn, p1: p1, p2: p2, bar: cx.id, barParte: parte };
      Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
      return o;
    }
    /* conflito: folga física com os tubos (as pontas que se ligam não contam) e os volumes das famílias */
    function conflito(a, b, r, ign, livreTelhado) {
      /* NADA SOBRE O TELHADO (27/10/2026): o tubo horizontal corre abaixo da face de baixo da cobertura; o vertical (coluna, ventilação) passa. O
         extravasor e a limpeza (saídas livres, os únicos aparentes) são avaliados à parte (livreTelhado) */
      if (!livreTelhado && TEL.length) { var sT = H.tuboSobreTelhado ? H.tuboSobreTelhado(TEL, a, b, r, GEO_BAR.folgaTelhado) : null; if (sT) return { com: "o telhado " + sT.id + " (a face de baixo a " + f2(sT.y) + " m, o tubo a " + f2(sT.onde.y) + " m)", telhado: sT.id }; }
      var todos = todosFixo || existentes.concat(novos);   /* o A* 3D fixa a lista (só os tubos da caixa de busca) em vez de refazer a concatenação a cada aresta */
      for (var i = 0; i < todos.length; i++) {
        var Tq = todos[i]; if (ign && ign(Tq)) continue;
        /* ligado pela ponta (joelho, tê): não é interferência — salvo voltando por cima do outro (mesma direção a partir do nó = tubo
           dentro de tubo; o mesmo cuidado do js/hidaqtraco.js) */
        var qC = d3(a, Tq.a) <= TOL ? [a, b, Tq.b] : d3(a, Tq.b) <= TOL ? [a, b, Tq.a] : d3(b, Tq.a) <= TOL ? [b, a, Tq.b] : d3(b, Tq.b) <= TOL ? [b, a, Tq.a] : null;
        if (qC && !Tq.alheio) {
          var uC = { x: qC[1].x - qC[0].x, y: qC[1].y - qC[0].y, z: qC[1].z - qC[0].z }, vC = { x: qC[2].x - qC[0].x, y: qC[2].y - qC[0].y, z: qC[2].z - qC[0].z };
          var Lu = Math.sqrt(uC.x * uC.x + uC.y * uC.y + uC.z * uC.z), Lv = Math.sqrt(vC.x * vC.x + vC.y * vC.y + vC.z * vC.z);
          if (Lu > EPS && Lv > EPS && (uC.x * vC.x + uC.y * vC.y + uC.z * vC.z) / (Lu * Lv) > Math.SQRT1_2) return { com: Tq.id, sistema: Tq.sistema };
          continue;
        }
        /* ⚠ (27/12/2026) `alheio` = tubo da OUTRA saída da caixa (consumo × válvula de descarga): são duas redes, e encostar na ponta de um tubo dela não é tê.
           O barrilete do consumo passava por dentro do joelho da coluna da válvula: as duas redes viravam uma, em anel, com uma cruzeta que ninguém pediu */
        /* ⚠ A BOCA DA CAIXA NÃO É TÊ (28/12/2026, banheiro com a caixa redonda): sem o canto do caixote, o barrilete corria rente à parede da caixa e passava pela boca da saída, na
           ponta do toco. A regra de baixo lia "ponta no meio do tubo = tê": a saída ficava sem ligação e nenhum ponto recebia água */
        if (!Tq.volume && cx.S && segSeg(cx.S, cx.S, a, b) < r + Tq.r && Math.min(d3(cx.S, Tq.a), d3(cx.S, Tq.b)) <= TOL) return { com: Tq.id, sistema: Tq.sistema };
        if (!Tq.alheio && (segSeg(a, a, Tq.a, Tq.b) <= TOL || segSeg(b, b, Tq.a, Tq.b) <= TOL || segSeg(Tq.a, Tq.a, a, b) <= TOL || segSeg(Tq.b, Tq.b, a, b) <= TOL)) {
          /* ⚠ 24/12/2026 — o ramal que nasce no MEIO de um tubo e corre AO LONGO dele também é tubo dentro de tubo (a casa de teste: o tronco ia até
             z 8,00, o ramal saía dele em 7,85 e voltava por dentro até 7,65 — um ciclo na água fria, e o fluxo de tudo saía ao contrário). A guarda de
             cima só via a volta que parte da PONTA. */
          if (paralelos(a, b, Tq.a, Tq.b)) return { com: Tq.id, sistema: Tq.sistema };
          continue;
        }
        /* água fria × esgoto/ventilação: o livre mínimo é o afastamento do projeto (10 cm; o mesmo do HidRota e do auditor), não só a folga entre tubos */
        var fq = (modoAfasta && (Tq.sistema === "esgoto" || Tq.sistema === "ventilacao")) ? Math.max(folga, num(G.afastamento, 0.10)) : folga;   // hid:ok afastamento água × esgoto/ventilação (m)
        var q = r + Tq.r + fq;
        if (Math.min(a.x, b.x) - q > Math.max(Tq.a.x, Tq.b.x) || Math.max(a.x, b.x) + q < Math.min(Tq.a.x, Tq.b.x) || Math.min(a.z, b.z) - q > Math.max(Tq.a.z, Tq.b.z) || Math.max(a.z, b.z) + q < Math.min(Tq.a.z, Tq.b.z) || Math.min(a.y, b.y) - q > Math.max(Tq.a.y, Tq.b.y) || Math.max(a.y, b.y) + q < Math.min(Tq.a.y, Tq.b.y)) continue;
        if (segSeg(a, b, Tq.a, Tq.b) - r - Tq.r < fq - FOLGA_LIMITE) return { com: Tq.id, sistema: Tq.sistema };
      }
      for (var j = 0; j < vols.length; j++) {
        var v = vols[j]; if (ign && ign({ id: String(v.id), volume: true })) continue;
        if (Math.max(a.y, b.y) + r < v.y0 || Math.min(a.y, b.y) - r > v.y1) continue;
        if (B.tuboEmVolume(v, a, b, r, [], FOLGA_LIMITE * 2)) return { com: String(v.id), familia: true };
      }
      /* B2b (06/11/2026, Casa 487) — critério estrutura.viga/estrutura.pilar (js/hidcriterios.js): o barrilete NUNCA fura viga nem pilar (furo é
         decisão do estrutural) — passa SOBRE a laje/viga ou contorna. Antes as vigas só entravam como apoio (o suporte): acima do plano elas eram
         ignoradas e o barrilete atravessava a VT, a VK e o P12; a coluna descia pela CD2-1. Com parametros.atravessarViga, como no traçado do
         ambiente, a viga não barra.
         ⚠ 25/12/2026: a peça é um RETÂNGULO. Enquanto ela valia como cápsula (raio = metade da MAIOR dimensão), a viga de 14 × 60 pesava 60 cm de largura: a
         coluna que desce por fora da fachada, a 3 cm da parede, "batia" na viga de borda e saía 15 cm para fora, com quatro joelhos (casa de referência,
         AF-E e AF-D). Agora é a caixa do auditor (HidCriterios): 1 cm ao lado da viga, encosto livre em cima e embaixo; 3 cm em volta do pilar */
      if (!par.atravessarViga) {
        for (var jv = 0; jv < ESTR.length; jv++) {
          var ev = ESTR[jv];
          if (segSeg(a, b, ev.a, ev.b) - r - ev.r >= -FOLGA_LIMITE) continue;
          if (ev.cx && !KCr.recorte(ev.cx, a, b, r + ev.lado - FOLGA_LIMITE, Math.max(0, r - FOLGA_LIMITE))) continue;
          return { com: (ev.pilar ? "o pilar " : "a viga ") + ev.id, estrutura: true };
        }
      }
      return null;
    }
    function ignCaixa(Tq) { return Tq.volume && (Tq.id === cx.id || ehBaseDe(Tq.id, cx.id)); }

    /* ---------- DN: a coluna = a espera; o barrilete a montante = o maior a jusante; a saída = o maior de todos */
    /* 27/10/2026 (decisão do Rogério): a coluna desce no DN mínimo do barrilete até a derivação (a espera do ambiente) e a redução para o DN do ramal
       fica ali, no ponto de derivação; a saída e o tronco nunca abaixo do mínimo. A espera maior (a da válvula, 40/50) continua mandando. */
    lista.forEach(function (s) { s.dnCol = comercial(Math.max(num(s.dn, 0), dnPad, GEO_BAR.dnMinColuna)); });
    var dnSaida = comercial(Math.max.apply(null, lista.map(function (s) { return s.dnCol; }).concat([dnPad, GEO_BAR.dnMinBarrilete])));
    var rS = raio(dnSaida);
    if (opc.satelite) { dnSaida = comercial(Math.max(num(opc.satelite.dn, 0), GEO_BAR.dnMinBarrilete)); rS = raio(dnSaida); }   /* o satélite sai com o mesmo DN da principal: fechada uma, a outra abastece tudo */

    /* 24/12/2026 — A FLANGE CABE: o furo da saída era sempre a 3 cm do fundo, e o adaptador do catálogo no DN 50 tem flange de Ø 97 mm (4,8 cm de raio): ela
       atravessava a laje. A cota passa a ser a do DN (HidLouca.cotaFuro) e vai gravada em Y_saida na instância, com o conector junto. Só nas famílias que
       têm o parâmetro; a conta sai da BASE da caixa, então traçar de novo com outro DN não acumula altura. Vale para a caixa e para os satélites
       (o ponto deles entra na árvore logo abaixo). */
    [cx].concat(SATELITES).forEach(function (q) {
      if (!q.S || !q.av || !q.av.valores || q.av.valores.Y_saida === undefined) return;
      var S1 = {}, kS; for (kS in q.S) S1[kS] = q.S[kS];
      S1.y = r4(q.yb + Math.max(cotaFuro(dnSaida), num(opc.furoMin, 0))); q.S = S1;
    });
    /* 28/12/2026 — A ENTRADA JUNTO À TAMPA (HidLouca.cotaEntrada: o porquê está lá): sobe o conector e grava Y_entrada; o extravasor e o nível máximo sobem junto, porque saem dele.
       ⚠ Com tubo que a PESSOA ligou nessa boca, a altura é a dela: subir a entrada soltaria o tubo. */
    [cx].forEach(function (q) {
      var vE = q.E && q.av && q.av.valores, HL = dep("HidLouca", "./hidlouca.js"); if (!vE || vE.Y_entrada === undefined || !HL || !HL.cotaEntrada) return;
      var tanque = q.famId === "hid-reservatorio-tanque", altE = num(tanque ? vE.Altura : vE.Altura_corpo, 0), dnEn = comercial(num(q.E.dn, 0) > 0 ? num(q.E.dn, 0) : dnPad); if (!(altE > 0)) return;
      if (existentes.some(function (t) { return !/^bar-/.test(txt(t.id)) && [t.a, t.b].some(function (p) { return p && d3(p, q.E) < 0.03; }); })) return;   // hid:ok 3 cm: a ponta está na boca
      var E1n = {}, kE; for (kE in q.E) E1n[kE] = q.E[kE]; E1n.y = r4(q.yb + (tanque ? HL.cotaEntradaTanque : HL.cotaEntrada)(altE, dnEn)); q.E = E1n;
    });
    teto = cx.S.y;
    /* ---------- 1) SAÍDA: o toco radial, o registro, o tê da ventilação (A) */
    var u = unit2(cx.S.x - cx.c.x, cx.S.z - cx.c.z) || { x: Math.cos(cx.rot), z: -Math.sin(cx.rot) };
    var S0 = P3(cx.S.x, cx.S.y, cx.S.z), tocoS = GEO_BAR.tocoSaida;
    /* ⚠ A DESCIDA NO PRUMO DA COLUNA (27/12/2026, prancha do banheiro do Rogério: joelhos à toa logo abaixo da caixa). O toco da saída tinha 30 cm fixos: a tomada descia 2 cm ao lado da
       linha da coluna e o barrilete recuava 30 cm, corria e voltava 32 cm para acertar a espera (4 joelhos). Alongando o toco até a linha da coluna, a tomada desce alinhada e o
       barrilete vai reto até ela. Só alonga (o registro precisa dos 30 cm) e só o que deixaria um toco curto. */
    (function () {
      var melhorT = null;
      if (!opc.satelite) lista.forEach(function (q) {
        if (q.fonte) return; var sq = (q.x - S0.x) * u.x + (q.z - S0.z) * u.z, ex = r4(sq - GEO_BAR.tocoSaida); if (!(ex > 0) || !(ex < tocoCurto() - EPS)) return;
        if (conflito(S0, P3(S0.x + u.x * sq, S0.y, S0.z + u.z * sq), rS, ignCaixa)) return;
        var n = lista.filter(function (o) { return !o.fonte && Math.abs((o.x - S0.x) * u.x + (o.z - S0.z) * u.z - sq) < TOL / 10; }).length;   // hid:ok 2 mm: a mesma linha
        if (!melhorT || n > melhorT.n || (n === melhorT.n && ex < melhorT.ex)) melhorT = { n: n, ex: ex, s: sq };
      });
      if (melhorT) tocoS = melhorT.s;
    })();
    var A = P3(S0.x + u.x * tocoS, S0.y, S0.z + u.z * tocoS);
    var cS = conflito(S0, A, rS, ignCaixa);
    if (cS) { pend("bar.saida", nome + ": a saída da caixa esbarra em " + cS.com + " logo ao sair (toco de " + f2(GEO_BAR.tocoSaida) + " m) — gire a caixa (a saída para o lado livre) e monte de novo", [cx.id, cS.com]); return res; }
    var yVent = r4(cx.yt + GEO_BAR.ventAcima), pV = P3(A.x, yVent, A.z);
    /* a ventilação entra nos obstáculos ANTES da árvore: o ramo que sai de A não pode correr colado nela */
    var cV = conflito(A, pV, rS, ignCaixa), comVent = !cV;
    var base0 = [{ a: S0, b: A, r: rS, sistema: "agua_fria", id: "toco" }].concat(comVent ? [{ a: A, b: pV, r: rS, sistema: "agua_fria", id: "vent" }] : []);
    /* CAIXAS INTERLIGADAS: a saída (toco + ventilação) de cada satélite é obstáculo desde já e o PONTO dela entra na árvore como uma "fonte": o
       coletor desce do fim do toco dela até o barrilete (o mesmo plano das esperas, sem a conta da altura das colunas — ele só precisa ficar abaixo da saída) */
    var satFolhas = [];
    SATELITES.forEach(function (sc) {
      if (!sc.S) return;
      var us = unit2(sc.S.x - sc.c.x, sc.S.z - sc.c.z) || { x: Math.cos(sc.rot), z: -Math.sin(sc.rot) };
      var S0s = P3(sc.S.x, sc.S.y, sc.S.z), As = P3(S0s.x + us.x * GEO_BAR.tocoSaida, S0s.y, S0s.z + us.z * GEO_BAR.tocoSaida);
      base0.push({ a: S0s, b: As, r: rS, sistema: "agua_fria", id: "toco " + sc.id, satDe: sc.id });
      base0.push({ a: As, b: P3(As.x, r4(sc.yt + GEO_BAR.ventAcima), As.z), r: rS, sistema: "agua_fria", id: "vent " + sc.id, satDe: sc.id });
      satFolhas.push({ fonte: true, sat: sc, trecho: "sat-" + sc.id, x: As.x, y: sc.S.y, z: As.z, dn: dnSaida, dnCol: dnSaida, predio: null, aq: null });
    });
    lista = lista.concat(satFolhas);
    novos = base0.slice();
    var PES = H.PESOS || {}, pesoCx = num(PES.conexao, 0);
    var pesoAfasta = 0, PESO_AFASTA = 20;   // hid:ok peso de ficar a menos de 10 cm livres de esgoto/ventilação (m equivalentes): maior que qualquer volta
    var PESO_RUIM = 20;   // hid:ok o caminho que não se monta (tê colado num nó, tubo no lugar da coluna vizinha): maior que qualquer volta, mas ainda liga se for o único (m equivalentes)
    var pesoToco = pesoCx * 1.5;   // hid:ok peso de uma perna curta: um desvio e meio (com 2 a 2ª saída do [b] do test-hid-barrilete deixa de cair no fallback) (m equivalentes)
    /* a distância do centro da caixa que contorna o corpo (com a tampa) por fora, com o tubo e a folga, arredondada à grade */
    var contorno = Math.ceil((Math.max(cx.R, num(cx.av && cx.av.valores && cx.av.valores.Diametro, 0) / 2) + rS + folga) / passo + 1) * passo;
    lista.forEach(function (s) { s.L = { x: s.x, z: s.z }; s.passe = null; s.passeAf = []; s.reserva = null; });   /* revisão Codex (18/12): as esperas são as mesmas entre as tentativas (1 ou 2 saídas): o passe de uma tentativa não vale na outra */
    /* ADM-003 (18/12/2026) — COLUNA POR PAREDE + PASSE NA LAJE. A espera do térreo (embutida na parede dele) não tem parede do pavimento de cima sobre ela:
       a coluna reta, do barrilete até a espera, atravessaria o cômodo (5 esperas do sobrado ficavam FORA do barrilete). Em vez de largar a espera, a
       coluna desce EMBUTIDA numa parede do pavimento de cima (Q, o ponto mais perto da espera), entra na laje, corre na HORIZONTAL dentro dela até o
       prumo da espera (cota yH, meio da laje) e DESCE até a ponta — só descendo, sem bolsa de ar (NBR 5626:2020 6.6.2). Cada ponto do caminho é conferido
       com a MESMA regra da coluna reta (dentro de laje ou do corpo de parede). Sem Q que feche, a espera segue fora, com a pendência de sempre. */
    function embutidoEm(x, z, y) { return naLajeCorpo(Ap, x, z, y) || (GEO_BAR.passeEnchimento && naRebaixo(Ap, x, z, y)) || !!K._int.paredeDe(estado, { x: x, z: z }, y) || naParedeCorpo(Ap, x, z, y); }
    function foraDaParede(x, z, yDe, yAte) {
      for (var ys = yDe + PASSO_COLUNA / 2; ys < yAte - EPS; ys += PASSO_COLUNA) if (!embutidoEm(x, z, ys)) return ys;
      /* revisão Codex: a 1ª amostra ficava a meio passo da ponta — confere também 1 cm dentro de cada ponta (o trecho curto da descida do passe) */
      var yA = yDe + 0.01, yB = yAte - 0.01;   // hid:ok 1 cm da ponta
      if (yB > yA && !embutidoEm(x, z, yA)) return yA;
      if (yB > yA && !embutidoEm(x, z, yB)) return yB;
      return null;
    }
    function acharPasse(sp, yApoio) {
      var E = { x: sp.x, z: sp.z }, cands = [], yHs = [], afNoCaminho = sp.passeAf = [];   /* os ramais de água fria que barraram o passe (para o recado da espera que fica fora) */
      /* o passe corre de preferência no ENCHIMENTO do rebaixo (meio dele: sem furar concreto); depois no meio de uma laje (com o aviso do passante) */
      /* ⚠ ADM-003 (3ª rodada): a DESCIDA do passe até a ponta da espera e o próprio passe horizontal levam um joelho em cada ponta. Mais curtos que
         as duas faces do joelho do DN da coluna, as peças não cabem: na 2ª rodada a descida saía com 8 cm (o passe no meio da laje de 10 cm, a espera
         logo abaixo dela) e o Traçar acusava "não comporta as duas conexões — faltam 38 mm" (DN 50: face do joelho 59,6 mm, HidGeo.facesNo).
         Por isso o passe tenta primeiro a cota MAIS ALTA da zona (o tubo logo abaixo do piso / do topo da laje) e só aceita o que comporta as peças. */
      var rP = raio(sp.dnCol), hG = HGEO(), fJ = null;
      try { var fj = hG && hG.facesNo ? hG.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: sp.dnCol, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: sp.dnCol }, { d: [0, -1, 0], chega: false, dn: sp.dnCol }]) : null; if (fj && typeof fj[0] === "number" && typeof fj[1] === "number" && isFinite(fj[0]) && isFinite(fj[1]) && fj[0] > 0 && fj[1] > 0) fJ = Math.max(fj[0], fj[1]); } catch (eJ) {}
      /* sem a dimensão do joelho no catálogo não há passe (a espera fica fora, com a pendência) — nunca mínimo zero. Medido em 18/12 (HidGeo): a peça de
         BAIXO da descida (redução 50×25: 34 mm; luva 50: 32 mm) é menor que o joelho DN 50 (59,6 mm): duas faces do joelho cobrem as duas pontas */
      if (fJ == null) return null;
      var pernaMin = 2 * fJ, folgaTopo = 0.02;   // hid:ok 2 cm do tubo à face de cima da zona (piso do rebaixo / topo da laje): geometria, não norma
      function addY(lst, y) { y = r4(y); if (y - sp.y >= pernaMin - EPS && y < yApoio && lst.indexOf(y) < 0) lst.push(y); }
      var yRb = [];
      Ap.lajes.forEach(function (L) { var pz = pisoDoRebaixo(Ap, L); if (pz == null) return; addY(yRb, pz - rP - folgaTopo); addY(yRb, (L.topo + pz) / 2); });
      /* ⚠ revisão Codex (18/12, crítico): o passe horizontal NÃO corre dentro do concreto da laje — tubo dentro de laje só em passante/furo projetado
         (docs/hidro/PADROES-PROJETO-RA.md R-E21; NBR 5626:2020 6.19.1). Sem enchimento de rebaixo, a espera fica fora com a pendência (shaft/deslocar). */
      /* o passe corre ORTOGONAL (a espera e o prumo no mesmo x ou no mesmo z): o prumo é onde o eixo da parede cruza a reta x = Ex ou z = Ez */
      Ap.paredes.forEach(function (w) {
        var dx = w.p2.x - w.p1.x, dz = w.p2.z - w.p1.z;
        [{ k: "x", v: E.x }, { k: "z", v: E.z }].forEach(function (rt) {
          var dK = rt.k === "x" ? dx : dz, u = Math.abs(dK) > EPS ? (rt.v - (rt.k === "x" ? w.p1.x : w.p1.z)) / dK : null;
          if (u == null || u < -EPS || u > 1 + EPS) return;
          var q = { x: r4(w.p1.x + dx * u), z: r4(w.p1.z + dz * u) }, D = d2(q, E);
          if (D > Math.max(GEO_BAR.passeMin, pernaMin - EPS) && D <= GEO_BAR.passeMax) cands.push({ x: q.x, z: q.z, D: D });
        });
      });
      cands.sort(function (a, b) { return a.D - b.D; });
      yHs.sort(function (a, b) { return a - b; });
      yRb.sort(function (a, b) { return b - a; });   /* no enchimento, de cima para baixo (a descida mais folgada primeiro) */
      yHs = yRb;
      for (var ic = 0; ic < cands.length; ic++) {
        var q = cands[ic];
        for (var ih = 0; ih < yHs.length; ih++) {
          var yH = yHs[ih];
          if (foraDaParede(q.x, q.z, yH, yApoio) != null) continue;   /* a coluna de Q, do passe até o apoio */
          if (foraDaParede(E.x, E.z, sp.y, yH) != null) continue;     /* a descida do passe até a ponta da espera */
          var nSeg = Math.max(1, Math.ceil(q.D / 0.05)), ruim = false;   // hid:ok passo da sonda do passe (5 cm)
          for (var iq = 0; iq <= nSeg && !ruim; iq++) {
            var xq = q.x + (E.x - q.x) * iq / nSeg, zq = q.z + (E.z - q.z) * iq / nSeg;
            [yH - rP, yH, yH + rP].forEach(function (yv) { if (!ruim && (naLajeCorpo(Ap, xq, zq, yv) || !naRebaixo(Ap, xq, zq, yv))) ruim = true; });   /* revisão Codex: o VOLUME do tubo, não só o eixo */
          }
          /* e sem esbarrar em tubo/equipamento/viga (o TQ do esgoto, p.ex.): o passe e a descida não dependem da cota do plano, a coluna de Q vale do apoio para baixo */
          var rLq = raio(sp.dnCol), ignQ = function (Tq) { return Tq.id === sp.trecho; }, pQh = P3(q.x, yH, q.z), pEh = P3(E.x, yH, E.z);
          /* e longe da rede de água fria que já existe (a coluna que encosta num ramal de ambiente o liga a ele e fecha um ANEL — a rede em malha não é calculada) */
          if (!ruim) { var segsQ = [[P3(q.x, yApoio, q.z), pQh], [pQh, pEh], [pEh, P3(E.x, sp.y, E.z)]]; existentes.forEach(function (Tq) { if (ruim || Tq.sistema !== "agua_fria" || ignQ(Tq)) return; segsQ.forEach(function (sg) { if (!ruim && segSeg(sg[0], sg[1], Tq.a, Tq.b) < rLq + Tq.r + GEO_BAR.passeLivre) { ruim = true; if (afNoCaminho.indexOf(Tq.id) < 0) afNoCaminho.push(Tq.id); } }); }); }
          if (!ruim && (conflito(pQh, pEh, rLq, ignQ) || conflito(pEh, P3(E.x, sp.y, E.z), rLq, ignQ) || conflito(P3(q.x, yApoio, q.z), pQh, rLq, ignQ))) ruim = true;
          if (!ruim) {
            /* no ENCHIMENTO do rebaixo quando o passe inteiro corre fora do concreto da laje (sem furo horizontal na laje) */
            return { Q: { x: q.x, z: q.z }, yH: yH, D: q.D, rebaixo: true };
          }
        }
      }
      return null;
    }
    /* ⚠ ADM-003 (19/12/2026) — DESLOCAR A ESPERA PARA BAIXO DE UMA PAREDE LIVRE (decisão do Rogério, depois que o passe pelo enchimento ficou
       desligado). A espera do térreo sem parede do pavimento de cima sobre ela: o tubo segue da ponta dela na HORIZONTAL, na MESMA cota, por dentro
       da parede do térreo (embutido como a espera; nunca no concreto da laje — R-E21) até um ponto Q da mesma parede que tenha parede do pavimento de
       cima em cima; a coluna sobe embutida de Q até o barrilete (só descendo para a água: nenhuma bolsa de ar, NBR 5626:2020 6.6.2). Conferido em Q:
       o apoio real, a coluna inteira dentro de parede/laje, choque com tubo/viga/equipamento, a folga de 5 cm de QUALQUER água fria que já existe e
       dos outros deslocamentos (encostar fecharia um anel — a rede em malha não é calculada) e o horizontal com as duas conexões. Sem Q: fica fora. */
    function faceJoelho(dn) {
      var hG = HGEO();
      try { var fj = hG && hG.facesNo ? hG.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: dn, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: dn }, { d: [0, -1, 0], chega: false, dn: dn }]) : null; if (fj && typeof fj[0] === "number" && typeof fj[1] === "number" && isFinite(fj[0]) && isFinite(fj[1]) && fj[0] > 0 && fj[1] > 0) return Math.max(fj[0], fj[1]); } catch (eJ) {}
      return null;
    }
    function foraDaParedeDesloc(x, z, yDe, yAte, rT) {
      /* o VOLUME do tubo, não só o eixo (sobrado sintético, 19/12: a coluna parava 1,5 cm fora da face da parede de cima com o eixo conferido) */
      var offs = [[0, 0], [rT, 0], [-rT, 0], [0, rT], [0, -rT]];
      /* ⚠ só o CORPO de parede/laje (K._int.paredeDe acha a parede pela FACE, ±tolerância — serve para a espera rente à face, não para dizer que o tubo
         está dentro: com ela a coluna ficava 1,5 cm fora da face) */
      /* ADM-003 (19/12/2026): o ENCHIMENTO do rebaixo do pavimento de cima (entre a laje rebaixada e o piso acabado) conta para a coluna VERTICAL — ela o
         atravessa no prumo, como atravessa a laje: as amostras acima e abaixo dele continuam exigindo o corpo de parede/laje, então só passa a coluna que
         sai da parede de baixo e entra na parede de cima. ⚠ Só o vertical: o tubo HORIZONTAL no enchimento (o passe, GEO_BAR.passeEnchimento) segue desligado */
      function ok(y) { return offs.every(function (o) { var xo = x + o[0], zo = z + o[1]; return naLajeCorpo(Ap, xo, zo, y) || naParedeCorpo(Ap, xo, zo, y, 0) || naRebaixo(Ap, xo, zo, y); }); }
      /* ⚠ de 5 em 5 cm, não no PASSO_COLUNA (25 cm): com 25 cm a sonda pulava um enchimento de rebaixo de 25 cm inteiro (a amostra caía no topo da laje
         e a seguinte já na tolerância da base da parede de cima) e a coluna passava "embutida" com um trecho no ar (suíte do desvio, 19/12/2026) */
      for (var ys = yDe + PASSO_DESLOC / 2; ys < yAte - EPS; ys += PASSO_DESLOC) if (!ok(ys)) return ys;
      var yA = yDe + 0.01, yB = yAte - 0.01;   // hid:ok 1 cm da ponta
      if (yB > yA && !ok(yA)) return yA;
      if (yB > yA && !ok(yB)) return yB;
      return null;
    }
    var deslocAceitos = [];
    function acharDesloc(sp) {
      var E = { x: sp.x, z: sp.z }, rP = raio(sp.dnCol), fJ = faceJoelho(sp.dnCol), yH = sp.y, afNoCaminho = sp.passeAf = sp.passeAf || [];
      if (fJ == null) return null;   /* sem a dimensão do joelho no catálogo, nenhum deslocamento (nunca mínimo zero) */
      var wE = K._int.paredeDe(estado, E, yH - 0.05);   // hid:ok 5 cm abaixo da ponta: a parede do térreo que leva a espera
      if (!wE) return null;
      var dx = wE.p2.x - wE.p1.x, dz = wE.p2.z - wE.p1.z, Lw = Math.sqrt(dx * dx + dz * dz); if (Lw < EPS) return null;
      /* até a PONTA do eixo da parede (o encontro com a parede perpendicular, onde a parede de cima costuma passar): o volume do tubo no corpo de parede é
         conferido ponto a ponto no horizontal (abaixo) */
      var u = { x: dx / Lw, z: dz / Lw }, tE = (E.x - wE.p1.x) * u.x + (E.z - wE.p1.z) * u.z, mg = 0, cands = [];
      for (var D = Math.ceil((2 * fJ) / 0.05 - EPS) * 0.05; D <= GEO_BAR.deslocaMax + EPS; D = r4(D + 0.05)) [1, -1].forEach(function (sg) {   // hid:ok passo de 5 cm ao longo da parede
        var t = tE + sg * D; if (t < mg || t > Lw - mg) return;
        cands.push({ x: r4(E.x + sg * D * u.x), z: r4(E.z + sg * D * u.z), D: D });
      });
      var ign = function (Tq) { return Tq.id === sp.trecho; };
      for (var ic = 0; ic < cands.length; ic++) {
        var q = cands[ic], yAq = suporte(Ap, q, q, rP, teto);
        if (!(yAq > -Infinity) || yAq <= yH + 2 * fJ) continue;
        if (foraDaParedeDesloc(q.x, q.z, yH, yAq, rP) != null) continue;      /* a coluna de Q, da cota da espera até o apoio, embutida (ou vertical no enchimento sob a parede de cima) */
        var nSeg = Math.max(1, Math.ceil(q.D / 0.05)), ruim = false;     // hid:ok sonda de 5 cm do horizontal
        for (var iq = 0; iq <= nSeg && !ruim; iq++) {
          var xq = q.x + (E.x - q.x) * iq / nSeg, zq = q.z + (E.z - q.z) * iq / nSeg;
          [[0, yH - rP], [0, yH], [0, yH + rP], [rP, yH], [-rP, yH]].forEach(function (o) {   /* o VOLUME do tubo (em cima, embaixo e dos dois lados da espessura) dentro da parede do térreo, fora do concreto */
            var xo = xq - u.z * o[0], zo = zq + u.x * o[0], yv = o[1];
            if (!ruim && (naLajeCorpo(Ap, xo, zo, yv) || !naParedeCorpo(Ap, xo, zo, yv, 0))) ruim = true;
          });
        }
        if (ruim) continue;
        var pQa = P3(q.x, yAq, q.z), pQh = P3(q.x, yH, q.z), pEh = P3(E.x, yH, E.z), segs = [[pQa, pQh], [pQh, pEh]], afQ = [];
        existentes.forEach(function (Tq) { if (Tq.sistema !== "agua_fria" || ign(Tq)) return; segs.forEach(function (sg) { if (afQ.indexOf(Tq.id) < 0 && segSeg(sg[0], sg[1], Tq.a, Tq.b) < rP + Tq.r + GEO_BAR.passeLivre) { afQ.push(Tq.id); if (afNoCaminho.indexOf(Tq.id) < 0) afNoCaminho.push(Tq.id); } }); });
        deslocAceitos.forEach(function (A2) { segs.forEach(function (sg) { if (!ruim && segSeg(sg[0], sg[1], A2.a, A2.b) < rP + A2.r + GEO_BAR.passeLivre) ruim = true; }); });
        /* ⚠ revisão Codex (19/12, r4 item 3): o caminho deslocado não LIGA em nada além da própria espera — o conflito() aceita ponta encostada como
           tê/joelho, e uma ponta de água quente (ou esgoto) no prumo de Q passava. Aqui a folga é medida de verdade contra todo tubo dos outros sistemas */
        existentes.forEach(function (Tq) {
          if (ruim || !Tq.a || !Tq.b || Tq.volume || Tq.sistema === "agua_fria" || ign(Tq)) return;
          var fq = (Tq.sistema === "esgoto" || Tq.sistema === "ventilacao") ? Math.max(folga, num(G.afastamento, 0.10)) : folga;   // hid:ok afastamento água × esgoto/ventilação (m), o mesmo do conflito()
          segs.forEach(function (sg) { if (!ruim && segSeg(sg[0], sg[1], Tq.a, Tq.b) - rP - num(Tq.r, 0) < fq - FOLGA_LIMITE) ruim = true; });
        });
        if (ruim) continue;
        /* ADM-003 (19/12/2026, o Rogério: "desvia o ramal de água fria do banheiro de cima") — a RESERVA: o 1º Q que só o ramal de água fria de
           outro cômodo barra (o resto do caminho livre) fica guardado com os ramais que barram; o Traçar retraça esses cômodos com o prumo de Q
           como volume proibido e monta o barrilete de novo (js/hidkitui.js, e3). Aqui nada muda: a espera continua fora nesta montagem */
        if (afQ.length) {
          var ignA = function (Tq) { return ign(Tq) || afQ.indexOf(Tq.id) >= 0; };
          if (!sp.reserva && !conflito(pQa, pQh, rP, ignA) && !conflito(pQh, pEh, rP, ignA)) sp.reserva = { espera: sp.trecho, Q: { x: q.x, z: q.z }, E: { x: E.x, z: E.z }, y0: yH, y1: yAq, r: rP, folga: GEO_BAR.passeLivre, D: q.D, ramais: afQ.slice() };
          continue;
        }
        if (conflito(pQa, pQh, rP, ign) || conflito(pQh, pEh, rP, ign)) continue;
        segs.forEach(function (sg) { deslocAceitos.push({ a: sg[0], b: sg[1], r: rP }); });
        return { Q: { x: q.x, z: q.z }, yH: yH, D: q.D, desloc: true };
      }
      return null;
    }
    /* PACOTE 2 (22/12/2026, ADM-003 desloca [d]): a 2ª espera da MESMA parede, na MESMA cota, que não acha Q próprio liga por TÊ no tubo da espera
       vizinha que já foi deslocada (a ponta da espera-mãe ou o horizontal do deslocamento) — um ramo da árvore, nunca anel: a espera nova não tem coluna
       própria (a rede do cômodo dela só recebe água por este tê). O horizontal corre embutido na parede do térreo, fora do concreto, sem esbarrar */
    function acharTeDesloc(sp) {
      var rP = raio(sp.dnCol), E = P3(sp.x, sp.y, sp.z), melhor = null;
      lista.forEach(function (m) {
        if (m === sp || !m.passe || !m.passe.desloc || Math.abs(m.y - sp.y) > TOL) return;
        var alvos = [P3(m.x, m.y, m.z)];
        if (m.opOrig && m.opOrig.p1 && m.opOrig.p2) { var oo = m.ponta === "p2" ? m.opOrig.p1 : m.opOrig.p2; if (Math.abs(oo.y - sp.y) <= TOL) alvos.push(P3(oo.x, oo.y, oo.z)); }
        alvos.forEach(function (T0) {
          var dx = T0.x - E.x, dz = T0.z - E.z, L = Math.sqrt(dx * dx + dz * dz);
          if (!(L > 2 * TOL) || L > GEO_BAR.deslocaMax + EPS || (Math.abs(dx) > TOL && Math.abs(dz) > TOL)) return;   /* reto, na linha da parede */
          var n = Math.max(1, Math.ceil(L / 0.05)), ruim = false;   // hid:ok sonda de 5 cm, como o deslocamento
          for (var i = 0; i <= n && !ruim; i++) {
            var xq = E.x + dx * i / n, zq = E.z + dz * i / n, ux = dx / L, uz = dz / L;
            [[0, -rP], [0, 0], [0, rP], [rP, 0], [-rP, 0]].forEach(function (o) { var xo = xq - uz * o[0], zo = zq + ux * o[0], yv = sp.y + o[1]; if (!ruim && (naLajeCorpo(Ap, xo, zo, yv) || !naParedeCorpo(Ap, xo, zo, yv, 0))) ruim = true; });
          }
          if (ruim) return;
          var ign = function (Tq) { return Tq.id === sp.trecho || Tq.id === m.trecho; };
          if (conflito(E, T0, rP, ign)) return;
          if (!melhor || L < melhor.L) melhor = { T: T0, L: L, mae: m.trecho, dn: m.dnCol };
        });
      });
      return melhor;
    }
    lista.forEach(function (sp) {
      if (sp.fonte || sp.predio) return;
      var rLp = raio(sp.dnCol), yAp = suporte(Ap, sp.L, sp.L, rLp, teto);
      if (!(yAp > -Infinity) || sp.y > teto - mNo - TOL) return;
      if (foraDaParede(sp.x, sp.z, sp.y, yAp) == null) return;   /* a coluna reta já fica dentro de parede/laje */
      var ps = (GEO_BAR.passeEnchimento ? acharPasse(sp, yAp) : null) || acharDesloc(sp);
      if (ps) { sp.passe = ps; sp.L = { x: ps.Q.x, z: ps.Q.z }; }
      else sp._semQ = true;
    });
    lista.forEach(function (sp) { if (sp._semQ) { var te = acharTeDesloc(sp); if (te) sp.teDesloc = te; } });
    /* a espera que liga por tê no caminho deslocado de outra não entra na árvore (não tem coluna própria): sai em teLista e o tubo dela é posto
       depois das colunas, só se a espera-mãe ficou ligada */
    var teLista = lista.filter(function (sp) { return sp.teDesloc; });
    lista = lista.filter(function (sp) { return !sp.teDesloc; });
    lista.sort(function (s1, s2) { return d2(s1.L, A) - d2(s2.L, A); });

    /* ---------- 2..4) o PLANO: a árvore em planta (Prim ortogonal; tê no máximo; desvios em "Z"; perna curta demais fora), as
       cotas (descendo a partir da saída sobre o apoio) e a conferência das colunas na cota real. A coluna que esbarra tira a espera
       dela do plano (pendência) e o plano é refeito sem ela — nunca tubo meio traçado */
    /* o desvio da coluna (ver planejarArvore): devolve { a1..a4, yJ, Q } ou null. Candidatos: o ponto ao lado a 15, 25, 35 e 50 cm nos 4 lados, a cota de
       passagem de cima para baixo em passos de 5 cm até um nó + o registro acima da espera; vale o 1º que o conflito() libera nos 4 trechos */
    function desvioColuna(l, yT, rL, ignE) {
      var yMinJ = l.y + 2 * mNo + TOL, dirs4 = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }], dd = [0.15, 0.25, 0.35, 0.5];   // hid:ok afastamentos do prumo da espera (critério RA)
      for (var i = 0; i < dd.length; i++) for (var k = 0; k < dirs4.length; k++) {
        var Q = { x: r4(l.x + dirs4[k].x * dd[i]), z: r4(l.z + dirs4[k].z * dd[i]) };
        for (var yJ = r4(yT - 0.10); yJ >= yMinJ - EPS; yJ = r4(yJ - 0.05)) {   // hid:ok passos de 5 cm da cota do jumper
          var a1 = P3(l.x, yT, l.z), a2 = P3(Q.x, yT, Q.z), a3 = P3(Q.x, yJ, Q.z), a4 = P3(l.x, yJ, l.z), a5 = P3(l.x, l.y, l.z);
          if (conflito(a1, a2, rL, ignE) || conflito(a2, a3, rL, ignE) || conflito(a3, a4, rL, ignE) || conflito(a4, a5, rL, ignE)) continue;
          /* o conflito() trata ponta de um trecho a menos de TOL de outro tubo como ligação (tê); o jumper não liga em nada: a folga é medida de verdade */
          var tocaTubo = false;
          [[a2, a3], [a3, a4], [a4, a5]].forEach(function (sg) { existentes.forEach(function (Tq) { if (!tocaTubo && !ignE(Tq) && segSeg(sg[0], sg[1], Tq.a, Tq.b) - rL - Tq.r < ((Tq.sistema === "esgoto" || Tq.sistema === "ventilacao") ? Math.max(folga, num(G.afastamento, 0.10)) : folga) - FOLGA_LIMITE) tocaTubo = true; }); });
          if (tocaTubo) continue;
          return { a1: a1, a2: a2, a3: a3, a4: a4, yJ: yJ, Q: Q };
        }
      }
      return null;
    }
    function planejarArvore(ativas) {
      novos = base0.slice();
      var arvore = [{ a: { x: A.x, z: A.z }, b: { x: A.x, z: A.z } }], folhas = [], semCaminho = [];
      function grauNo(q) {
        var g0 = d2(q, A) <= EPS * 10 ? (raizTomada ? 1 : (comVent ? 2 : 1)) : 0;   /* no A já chegam o toco da saída e a ventilação */   // hid:ok tolerância do nó
        arvore.forEach(function (sg) { if (d2(sg.a, sg.b) < EPS) return; if (d2(sg.a, q) <= EPS * 10 || d2(sg.b, q) <= EPS * 10) g0++; });   // hid:ok tolerância do nó
        folhas.forEach(function (l) { if (d2(l.L, q) <= EPS * 10) g0++; });   // hid:ok tolerância do nó (a coluna que desce dele)
        return g0;
      }
      /* ⚠ O LUGAR DAS OUTRAS COLUNAS (26/12/2026, BANCADA-COZ-2C-AQ): cada caminho só via os tubos já lançados. O ramal do aquecedor passava a 7 cm do prumo da
         espera da pia, ainda por ligar, e a coluna dela não descia mais: a pia ficava fora do barrilete ("desça à mão"). Passar EXATAMENTE por cima da espera
         vizinha vale (o tê sai dali), desde que não caia colado na ponta do trecho */
      function noLugarDeOutra(s, a, b, rL) {
        var ux = b.x - a.x, uz = b.z - a.z, L = Math.sqrt(ux * ux + uz * uz), n = 0; if (L < EPS) return 0;
        ativas.forEach(function (o) {
          if (o === s) return; var c = (o.passe && o.passe.Q) || o.L, k = Math.max(0, Math.min(1, ((c.x - a.x) * ux + (c.z - a.z) * uz) / (L * L))), d = d2(c, { x: a.x + ux * k, z: a.z + uz * k });
          if (d <= EPS * 10) { var da = k * L, db = L - da; if ((da > EPS * 10 && da < mNo - EPS) || (db > EPS * 10 && db < mNo - EPS)) n++; }   // hid:ok tolerância do nó
          else if (d < rL + raio(o.dnCol) + folga - FOLGA_LIMITE) n++;
        });
        return n;
      }
      var tePonta = GEO_BAR.tocoMin + passo;
      ativas.forEach(function (s) {
        var rL = raio(s.dnCol), melhor = null;
        arvore.forEach(function (sg, is) {
          var cand = [sg.a, sg.b], ux = sg.b.x - sg.a.x, uz = sg.b.z - sg.a.z, LL = ux * ux + uz * uz;
          if (LL > EPS) { var tt = ((s.L.x - sg.a.x) * ux + (s.L.z - sg.a.z) * uz) / LL, Ls = Math.sqrt(LL);
            [0, 1, -1, 2, -2, 3, -3].forEach(function (nP) { var t2 = tt + nP * passo / Ls; if (t2 > EPS && t2 < 1 - EPS) cand.push({ x: r4(sg.a.x + ux * t2), z: r4(sg.a.z + uz * t2) }); });   // hid:ok passos da grade ao redor do pé da perpendicular
            /* e um tê longe o bastante de cada ponta do tubo (sem toco entre ele e o nó): sem isto o ramal da espera quase alinhada com a vizinha só tinha tês colados nela */
            [tePonta, tePonta + 2 * passo].forEach(function (dT) { if (Ls >= 2 * dT - EPS) [dT / Ls, 1 - dT / Ls].forEach(function (t3) { cand.push({ x: r4(sg.a.x + ux * t3), z: r4(sg.a.z + uz * t3) }); }); });   // hid:ok dois lugares por ponta
          }
          cand.forEach(function (q) {
            if (grauNo(q) >= 3) return;   // hid:ok tê = 3 ligações (a 4ª seria cruzeta)
            /* ⚠ O TÊ COLADO NO NÓ (26/12/2026, BANCADA-COZ-2C-AQ e CASA-AQ no auditor): as pernas do caminho novo eram medidas, mas não o que SOBRA do tubo que o tê
               parte. Com duas colunas quase alinhadas (17,5 mm), o tê saía a 17,5 mm do joelho da vizinha: nó com folga, cruzeta de quatro bocas e tocos de 12 cm */
            var custoTe = 0; [sg.a, sg.b].forEach(function (pe) { var dp = d2(q, pe); if (dp <= EPS * 10 || LL <= EPS) return; custoTe += dp < mNo - EPS ? PESO_RUIM : (dp < GEO_BAR.tocoMin - EPS ? pesoToco : 0); });   // hid:ok tolerância do nó
            var cams = Math.abs(q.x - s.L.x) < EPS || Math.abs(q.z - s.L.z) < EPS ? [[q, s.L]] : [[q, { x: s.L.x, z: q.z }, s.L], [q, { x: q.x, z: s.L.z }, s.L]];
            if (curtaPerto && cams.length === 2 && Math.abs(q.z - s.L.z) < Math.abs(q.x - s.L.x)) cams.reverse();
            GEO_BAR.zDesvios.forEach(function (nP) { [1, -1].forEach(function (sgn) { var o2 = sgn * nP * passo;
              cams.push([q, { x: q.x + o2, z: q.z }, { x: q.x + o2, z: s.L.z }, s.L]); cams.push([q, { x: q.x, z: q.z + o2 }, { x: s.L.x, z: q.z + o2 }, s.L]); }); });
            /* a espera ATRÁS da caixa (o prédio: a coluna do outro lado do reservatório): o "U" que contorna o corpo dela por fora */
            [1, -1].forEach(function (sgn) { var zA = r4(cx.c.z + sgn * contorno), xA = r4(cx.c.x + sgn * contorno);
              cams.push([q, { x: q.x, z: zA }, { x: s.L.x, z: zA }, s.L]); cams.push([q, { x: xA, z: q.z }, { x: xA, z: s.L.z }, s.L]); });
            cams.forEach(function (cm) {
              var custo = custoTe, ok = true;
              for (var m = 1; m < cm.length && ok; m++) {
                var a = P3(cm[m - 1].x, teto, cm[m - 1].z), b = P3(cm[m].x, teto, cm[m].z), Lg = d2(a, b); if (Lg < EPS) continue;
                /* a perna mais curta que um nó (o joelho colado no tê) não é tubo que se monte */
                if (Lg < mNo - EPS) { ok = false; break; }
                if (conflito(a, b, Math.max(rL, rS), null)) { ok = false; break; }
                modoAfasta = true; var cfAf = conflito(a, b, Math.max(rL, rS), null); modoAfasta = false;
                if (cfAf) custo += pesoAfasta;   /* a 10 cm livres da ventilação/esgoto (mínimo do projeto): o caminho que cumpre ganha; sem ele, este ainda fecha */
                custo += Lg + PESO_RUIM * noLugarDeOutra(s, a, b, rL);
                /* perna curta (< 30 cm) entre duas conexões é toco (TOCO_ENTRE_CONEXOES / TE_TOCO_JOELHO do auditor): pesa como um desvio, para a árvore preferir o caminho sem ela */
                if (Lg < GEO_BAR.tocoMin - EPS) custo += pesoToco;
              }
              custo += (cm.length - 2) * pesoCx;
              if (ok && (!melhor || custo < melhor.custo - EPS)) melhor = { custo: custo, cam: cm, seg: is, q: q };
            });
          });
        });
        if (!melhor) { semCaminho.push(s); return; }
        var sg0 = arvore[melhor.seg], q0 = melhor.q;
        if (d2(q0, sg0.a) > EPS && d2(q0, sg0.b) > EPS) arvore.splice(melhor.seg, 1, { a: sg0.a, b: { x: q0.x, z: q0.z } }, { a: { x: q0.x, z: q0.z }, b: sg0.b });
        for (var m2 = 1; m2 < melhor.cam.length; m2++) {
          var a2 = melhor.cam[m2 - 1], b2 = melhor.cam[m2]; if (d2(a2, b2) < EPS) continue;
          arvore.push({ a: { x: a2.x, z: a2.z }, b: { x: b2.x, z: b2.z } });
          novos.push({ a: P3(a2.x, teto, a2.z), b: P3(b2.x, teto, b2.z), r: Math.max(rL, rS), sistema: "agua_fria", id: "barrilete" });
        }
        folhas.push(s);
      });
      var Pl = { semCaminho: semCaminho, folhas: folhas };
      if (!folhas.length) return Pl;
      /* a folha que caiu NO MEIO de um tubo da árvore (esperas alinhadas): o tubo se divide ali (tê) */
      folhas.forEach(function (l) {
        for (var is = 0; is < arvore.length; is++) {
          var sg = arvore[is], ux = sg.b.x - sg.a.x, uz = sg.b.z - sg.a.z, LL = ux * ux + uz * uz; if (!(LL > EPS)) continue;
          var tt = ((l.L.x - sg.a.x) * ux + (l.L.z - sg.a.z) * uz) / LL, q = { x: sg.a.x + ux * tt, z: sg.a.z + uz * tt };
          if (tt > EPS && tt < 1 - EPS && d2(q, l.L) <= EPS * 10) { arvore.splice(is, 1, { a: sg.a, b: { x: l.L.x, z: l.L.z } }, { a: { x: l.L.x, z: l.L.z }, b: sg.b }); break; }   // hid:ok tolerância do nó
        }
      });
      /* o grafo orientado a partir de A: distância ao longo do tubo, DN a jusante */
      var nos = [], arestas = [];
      function no(p) { for (var i = 0; i < nos.length; i++) if (d2(nos[i], p) <= EPS * 10) return i; nos.push({ x: p.x, z: p.z, e: [] }); return nos.length - 1; }   // hid:ok tolerância do nó
      arvore.forEach(function (sg) { if (d2(sg.a, sg.b) < EPS) { no(sg.a); return; } var ia = no(sg.a), ib = no(sg.b); arestas.push({ a: ia, b: ib, L: d2(sg.a, sg.b) }); nos[ia].e.push(arestas.length - 1); nos[ib].e.push(arestas.length - 1); });
      var iR = no(A), folhaDe = {};
      folhas.forEach(function (l) { l.n = no(l.L); folhaDe[l.n] = l; });
      var pai = {}, ordem = [iR], vis = {}, dist = {}; vis[iR] = 1; dist[iR] = 0;
      for (var qi = 0; qi < ordem.length; qi++) nos[ordem[qi]].e.forEach(function (ei) { var Ed = arestas[ei], mm = Ed.a === ordem[qi] ? Ed.b : Ed.a; if (vis[mm]) return; vis[mm] = 1; pai[mm] = { de: ordem[qi], e: ei }; dist[mm] = dist[ordem[qi]] + Ed.L; ordem.push(mm); });
      function filhos(ni) { return nos[ni].e.map(function (ei) { var Ed = arestas[ei]; return Ed.a === ni ? Ed.b : Ed.a; }).filter(function (mm) { return pai[mm] && pai[mm].de === ni; }); }
      var dnNo = {};
      for (var oi = ordem.length - 1; oi >= 0; oi--) { var ni = ordem[oi], dm = folhaDe[ni] ? folhaDe[ni].dnCol : 0; filhos(ni).forEach(function (mm) { dm = Math.max(dm, dnNo[mm] || 0); }); dnNo[ni] = dm; }
      /* as COTAS: desce a partir da saída; a mínima de cada nó = o apoio sob o tubo (laje, parede, viga) + o raio; sobre a espera,
         ainda a queda mínima da coluna (um nó de margem) */
      var yMin = {};
      ordem.forEach(function (n) { yMin[n] = -Infinity; });
      /* ⚠ 23/12/2026 — A CAIXA NO FORRO COM BARRILETE DN 60. A saída da caixa fica 3 cm acima da laje e o raio do DN 60 é 3 cm: o tubo sai da caixa
         JÁ deitado na laje. Como o apoio pedia 1 mm (APOIO) além do contato, faltava 1 mm, o plano era "caixa baixa" e NENHUMA espera ligava. APOIO é
         margem de conta, não folga de obra: quando a própria saída cai entre o contato e a margem, vale o contato. Tubo que ENTRA na laje segue recusado. */
      function apoiado(yS, rT) { var yC = yS + rT; return teto >= yC - EPS && teto < yC + APOIO ? teto : yC + APOIO; }
      arestas.forEach(function (Ed) { var a = nos[Ed.a], b = nos[Ed.b], r = raio(Math.max(dnNo[Ed.a] || 0, dnNo[Ed.b] || 0) || dnSaida), s = suporte(Ap, a, b, r, teto); if (s > -Infinity) { var yA = apoiado(s, r); yMin[Ed.a] = Math.max(yMin[Ed.a], yA); yMin[Ed.b] = Math.max(yMin[Ed.b], yA); } });
      var sA = suporte(Ap, { x: S0.x, z: S0.z }, { x: A.x, z: A.z }, rS, teto); if (sA > -Infinity) yMin[iR] = Math.max(yMin[iR], apoiado(sA, rS));
      /* F5 (Casa 487): modoAsc = plano de distribuição SOBRE A LAJE. A espera que fica acima do plano (forro alto, pé-direito duplo) é alcançada por uma
         coluna que SOBE embutida na parede (l.sobe) — não pede altura sobre ela */
      /* ⚠ ADM-003 (1.2.585, auditoria do PREDIO-3P-2C-CAIXA): com o barrilete BAIXO (forro abaixo da caixa) a coluna até a espera do prédio — que não
         leva registro nesta conta (o do prédio está na coluna dele) — ficava só com a margem de nó (8 cm): a de DN 50 saiu com 8,2 cm entre o joelho do
         barrilete e a peça da espera, sem as duas bolsas de 31 mm (ENCAIXE_SOBREPOSTO). Sobre a espera vai ao menos o que as duas peças pedem: duas
         faces do joelho do DN da coluna (a mesma régua da descida do passe, acharPasse). Sem o catálogo do joelho, a margem de sempre. */
      folhas.forEach(function (l) {
        l.sobe = !!(modoAsc && !l.fonte && l.y > teto - mNo - TOL);
        if (l.fonte || l.sobe) return;
        var fJl = l.dnCol ? faceJoelho(l.dnCol) : null;
        yMin[l.n] = Math.max(yMin[l.n], l.y + Math.max(mNo, fJl != null ? 2 * fJl : 0));
      });   /* a fonte (saída de outra caixa) sobe até a caixa: não pede altura sobre a espera */
      /* N23: no barrilete BAIXO (apoiado, pela tomada vertical) a coluna é curta — sobre a espera fica ainda a altura do REGISTRO no início
         da coluna, acima do apoio (6.5.12.4 b; a mesma conta do registro mais abaixo), senão a coluna não tinha onde pôr o registro */
      if (regColuna) folhas.forEach(function (l) {
        if (l.predio || l.fonte || l.sobe) return;
        var rLr = raio(l.dnCol), spR = suporte(Ap, l.L, l.L, rLr, teto), yB0 = spR > -Infinity ? spR + rLr : l.y;
        yMin[l.n] = Math.max(yMin[l.n], Math.max(yB0 + folga, l.y + TOL) + Lr + mNo + TOL + APOIO);
      });
      var y0 = teto, faltaMax = -Infinity, declMax = Infinity;   /* N23: teto = a cota da saída (1º plano) ou a do pé da tomada vertical */
      ordem.forEach(function (n) {
        if (!(yMin[n] > -Infinity)) return;
        faltaMax = Math.max(faltaMax, yMin[n] + decl0 * dist[n] - y0);
        if (dist[n] > EPS) declMax = Math.min(declMax, (y0 - yMin[n]) / dist[n]); else if (yMin[n] > y0 + EPS) declMax = -Infinity;
      });
      Pl.nos = nos; Pl.arestas = arestas; Pl.iR = iR; Pl.folhaDe = folhaDe; Pl.pai = pai; Pl.ordem = ordem; Pl.dist = dist; Pl.filhos = filhos; Pl.dnNo = dnNo;
      Pl.y0 = y0; Pl.faltaMax = faltaMax; Pl.declMax = declMax;
      if (declMax < 0) { Pl.baixa = true; return Pl; }
      var decl = Math.min(decl0, declMax); Pl.decl = decl;
      Pl.yDe = function (n) { return r4(y0 - decl * dist[n]); };
      /* as CADEIAS (retas seguidas viram um trecho) na cota real — e a conferência das colunas contra elas */
      var cadeias = [], pilha = [iR];
      function reto(a, b, c) { var ux = b.x - a.x, uz = b.z - a.z, vx = c.x - b.x, vz = c.z - b.z; return Math.abs(ux * vz - uz * vx) < EPS * 10 && ux * vx + uz * vz > 0; }   // hid:ok tolerância de alinhamento
      while (pilha.length) {
        var ini = pilha.pop();
        filhos(ini).forEach(function (mm) {
          var cur = mm, prev = ini;
          while (!folhaDe[cur] && filhos(cur).length === 1 && reto(nos[prev], nos[cur], nos[filhos(cur)[0]])) { prev = cur; cur = filhos(cur)[0]; }
          cadeias.push({ ini: ini, fim: cur, prim: mm, p1: P3(nos[ini].x, Pl.yDe(ini), nos[ini].z), p2: P3(nos[cur].x, Pl.yDe(cur), nos[cur].z), dn: comercial(Math.max(dnNo[mm] || dnSaida, dnPad, GEO_BAR.dnMinBarrilete)) });   /* ⚠ nunca abaixo do mínimo do barrilete (DN 50 — decisão do Rogério 27/10/2026; antes o piso era o DN padrão porque a redução 50 × 20 no tê não existe na SINAPI: a redução sai na derivação da coluna e vai a pendente de preço se faltar) */
          pilha.push(cur);
        });
      }
      Pl.cadeias = cadeias;
      novos = base0.slice().concat(cadeias.map(function (cd) { return { a: cd.p1, b: cd.p2, r: raio(cd.dn), sistema: "agua_fria", id: "barrilete" }; }));
      for (var il = 0; il < folhas.length; il++) {
        var l = folhas[il], yT = Pl.yDe(l.n), cq = l.passe ? l.passe.Q : { x: l.x, z: l.z }, p1 = P3(cq.x, yT, cq.z), p2 = l.passe ? P3(cq.x, l.passe.yH, cq.z) : P3(l.x, l.y, l.z), rL = raio(l.dnCol);
        l.desvio = null;   /* a folha é a mesma entre as tentativas de plano: o desvio de uma tentativa anterior não vale nesta */
        var ignE = function (Tq) { return Tq.id === l.trecho; }, cC = conflito(p1, p2, rL, ignE);
        if (!cC && l.passe) cC = conflito(p2, P3(l.x, l.passe.yH, l.z), rL, ignE) || conflito(P3(l.x, l.passe.yH, l.z), P3(l.x, l.y, l.z), rL, ignE);   /* ADM-003: o passe na laje e a descida até a espera */
        if (cC && !l.fonte && usarDesvio && !l.passe) {   /* revisão Codex: o desvio parte do prumo da espera; com passe a coluna chega em Q — conflito com passe = falha, sem desvio */
          /* 17/11/2026 (o barrilete que ainda não ligava no banheiro): a coluna reta esbarra num tubo/viga/equipamento sobre a espera. Em vez de largar a espera,
             DESVIO EM 2 ETAPAS: do nó do barrilete segue na horizontal do plano até um ponto ao lado (Q), DESCE na vertical até uma cota yJ abaixo do obstáculo,
             volta na horizontal (sem subir) até o prumo da espera e DESCE a coluna de sempre até ela — só DESCENDO (sem bolsa de ar, NBR 5626:2020 6.6.2). */
          var dvj = desvioColuna(l, yT, rL, ignE);
          if (dvj) {
            l.desvio = dvj; l.p1 = P3(l.x, dvj.yJ, l.z); l.p2 = p2;
            novos.push({ a: dvj.a1, b: dvj.a2, r: rL, sistema: "agua_fria", id: "desvio-" + l.trecho + "-1" }, { a: dvj.a2, b: dvj.a3, r: rL, sistema: "agua_fria", id: "desvio-" + l.trecho + "-2" }, { a: dvj.a3, b: dvj.a4, r: rL, sistema: "agua_fria", id: "desvio-" + l.trecho + "-3" }, { a: l.p1, b: p2, r: rL, sistema: "agua_fria", id: "coluna-" + l.trecho });
            continue;
          }
        }
        if (cC) { Pl.colunaFalha = { l: l, com: cC.com }; return Pl; }
        if (l.fonte) {
          /* a saída da outra caixa: o coletor SOBE do barrilete até o fim do toco dela; tem de ficar abaixo dessa saída (a água de lá desce até o coletor) */
          if (yT > l.y - TOL) { Pl.colunaFalha = { l: l, com: "a saída da caixa " + l.sat.id + " (" + f2(l.y) + " m) está abaixo do coletor (" + f2(yT) + " m): as caixas não estão no mesmo nível" }; return Pl; }
          l.p1 = P3(l.x, l.y, l.z); l.p2 = p1;   /* p1 = em cima (fim do toco da caixa), p2 = embaixo (o barrilete) */
          novos.push({ a: p1, b: p2, r: rL, sistema: "agua_fria", id: "coletor-" + l.sat.id });
          continue;
        }
        /* ⚠ abaixo do apoio do barrilete a coluna só desce DENTRO de parede ou laje (embutida, como a espera): no sobrado a espera do
           térreo sob um cômodo do pavimento de cima sem parede em cima dela faria a coluna atravessar o cômodo no meio */
        var yApoio = suporte(Ap, l.L, l.L, rL, yT), fora = null;
        if (l.sobe || l.passe) { /* a espera já é a prumada embutida do ambiente (será aparada no plano) / o passe na laje foi conferido ponto a ponto em acharPasse: nada a conferir */ }
        else if (yApoio > -Infinity) for (var ys = l.y + PASSO_COLUNA / 2; ys < yApoio - EPS && !fora; ys += PASSO_COLUNA) {
          var naLaje = naLajeCorpo(Ap, l.x, l.z, ys) || (GEO_BAR.passeEnchimento && naRebaixo(Ap, l.x, l.z, ys));
          if (!naLaje && !K._int.paredeDe(estado, { x: l.x, z: l.z }, ys) && !naParedeCorpo(Ap, l.x, l.z, ys)) fora = ys;
        }
        /* ADM-003: quando o passe na laje foi barrado pelo ramal de água fria do pavimento de cima (ele corre nas paredes em volta), o recado diz qual
           ramal e as saídas de projeto — a coluna encostada nele fecharia um anel na rede, que não é calculada */
        if (fora != null) { Pl.colunaFalha = { l: l, com: "um cômodo (a " + f2(fora) + " m a coluna sai da parede: o pavimento de cima não tem parede sobre a espera" + (arr(l.passeAf).length ? "; as paredes de cima perto dela já levam o ramal de água fria " + arr(l.passeAf).slice(0, 3).join(", ") + " a menos de " + f2(GEO_BAR.passeLivre * 100).replace(",00", "") + " cm de folga da coluna (encostar nele ligaria as duas redes e fecharia um anel)" : "") + " — abra um shaft, desloque a espera para baixo de uma parede livre ou desvie o ramal de cima)" }; return Pl; }
        l.p1 = p1; l.p2 = p2;
        novos.push({ a: p1, b: p2, r: rL, sistema: "agua_fria", id: "coluna-" + l.trecho });
        if (l.passe) novos.push({ a: p2, b: P3(l.x, l.passe.yH, l.z), r: rL, sistema: "agua_fria", id: "passe-" + l.trecho }, { a: P3(l.x, l.passe.yH, l.z), b: P3(l.x, l.y, l.z), r: rL, sistema: "agua_fria", id: "passe-" + l.trecho + "-d" });
      }
      return Pl;
    }
    var usarDesvio = false;   /* o desvio por baixo do obstáculo (desvioColuna) só entra como ÚLTIMO recurso, no plano final (ver depois do res.semTomada) */
    var modoAfasta = false;   /* conflito() exige o afastamento água × esgoto/ventilação (10 cm livres) — usado só como PREFERÊNCIA no caminho do barrilete */
    var curtaPerto = false;   /* no L do barrilete, a perna curta fica junto do tê (e não da coluna): só decide entre caminhos do mesmo custo */
    var regColuna = false, modoAsc = false, raizTomada = false;   /* raizTomada: a descida vertical da saída chega ao pé da árvore — lá só ela se liga (o tê do barrilete pode nascer no próprio pé, sem toco e joelho) */
    function planejarCom(yP, base, reg, asc) {
      teto = yP; base0 = base; regColuna = !!reg; modoAsc = !!asc;
      var temTomada = base.some(function (q) { return q.id === "tomada"; }), P = null;
      /* VARIANTES: (1) com 10 cm livres de esgoto/ventilação (peso alto no caminho); (2) a mesma com o tê no próprio pé da tomada (26/12/2026: sozinha ela só
         trocava um toco por outro, por isso ficava desligada; agora só entra quando dá MENOS pernas curtas que a 1ª); (3) a (2) com a perna curta do L junto da descida: a caixa
         a 15 cm do alinhamento das colunas gastava um desvio de 15 cm em CADA coluna e o tubo ainda voltava por cima de si; perto da descida o desvio é um só e o tê sai na curva
         (PREDIO-3P-2C-CAIXA); (4) como antes. Vale a de MENOR nota —
         coluna ou caminho perdido, falta de declividade e pernas curtas (< 30 cm, toco) entre conexões; empate fica com a primeira da lista (a que
         cumpre o afastamento). A de sempre entra na disputa: nunca perder ligação, descida nem somar toco para economizar um tê.
         ⚠ (26/12/2026, CASA-CAIXA e CASA-COMPLETA) o trecho que ainda passa a menos de 10 cm do esgoto ou da ventilação entra na nota, abaixo de qualquer perna curta: a 1ª variante
         sem perna curta encerrava a disputa com a água a 9 cm da ventilação do tanque, e a do tê no pé da tomada passava livre. */
      var variantes = temTomada ? [{ raiz: false, af: true }, { raiz: true, af: true }, { raiz: true, af: true, curta: true }, { raiz: false, af: false }] : [{ raiz: false, af: false }], melhorV = null;
      function rodarVariante(v) {
        raizTomada = v.raiz; curtaPerto = !!v.curta; pesoAfasta = v.af ? PESO_AFASTA : 0;
        var at = lista.slice(), pc = [], Pv = null;
        for (var tent = 0; tent <= lista.length; tent++) {
          Pv = planejarArvore(at);
          if (!Pv.colunaFalha) break;
          pc.push({ l: Pv.colunaFalha.l, com: Pv.colunaFalha.com });
          at = at.filter(function (s) { return s !== Pv.colunaFalha.l; });
        }
        Pv.colunasFora = pc;
        var curtas = 0, perto = 0; modoAfasta = true;
        arr(Pv.cadeias).forEach(function (cd) { if (d3(cd.p1, cd.p2) < GEO_BAR.tocoMin - EPS) curtas++; var cA = conflito(cd.p1, cd.p2, rS, null); if (cA && (cA.sistema === "esgoto" || cA.sistema === "ventilacao")) perto++; });
        modoAfasta = false;
        /* ⚠ O BARRILETE QUE PASSA POR CIMA DE SI MESMO (27/12/2026, sobrado de prova girado): o tronco saía da 1ª coluna, dava a volta e passava 1 cm ao lado do pé da descida da caixa.
           As pontas a menos de 2 cm viram um nó só: a rede fechava em anel, com uma cruzeta que ninguém pediu. Cada cruzamento desses pesa mais que qualquer perna curta */
        var sobre = 0, cds = arr(Pv.cadeias), peT = temTomada ? base.filter(function (q) { return q.id === "tomada"; })[0].b : null;
        function noMeio(p, a, b) { return d2(p, a) > TOL && d2(p, b) > TOL && segSeg(P3(p.x, 0, p.z), P3(p.x, 0, p.z), P3(a.x, 0, a.z), P3(b.x, 0, b.z)) < 2 * rS; }
        cds.forEach(function (cd, i) {
          if (d2(cd.p1, cd.p2) <= TOL) return;
          if (peT && noMeio(peT, cd.p1, cd.p2) && !(segSeg(P3(peT.x, 0, peT.z), P3(peT.x, 0, peT.z), P3(cd.p1.x, 0, cd.p1.z), P3(cd.p2.x, 0, cd.p2.z)) < EPS)) sobre++;
          cds.forEach(function (ce, j) {
            if (j <= i || d2(ce.p1, ce.p2) <= TOL || [cd.p1, cd.p2].some(function (p) { return d2(p, ce.p1) <= TOL || d2(p, ce.p2) <= TOL; })) return;
            if (segSeg(P3(cd.p1.x, 0, cd.p1.z), P3(cd.p2.x, 0, cd.p2.z), P3(ce.p1.x, 0, ce.p1.z), P3(ce.p2.x, 0, ce.p2.z)) < 2 * rS) sobre++;
          });
        });
        return { P: Pv, nota: pc.length * 1000 + arr(Pv.semCaminho).length * 1000 + (Pv.baixa ? 1e6 : 0) + (Pv.faltaMax > 1 / CASAS ? 1e5 : 0) + sobre * 50 + curtas + Math.min(perto, 99) / 1000 };   // hid:ok pesos de ordenação da nota (lexicográfico: baixa > falta > nº de peças), não são cálculo de engenharia
      }
      var ultimaV = null, nV = [];
      for (var tv = 0; tv < variantes.length; tv++) {
        if (variantes[tv].raiz && melhorV.nota < EPS) { nV.push(melhorV.nota); continue; }   /* já há um plano sem perna curta, sem coluna fora e longe do esgoto */
        var rv = rodarVariante(variantes[tv]); ultimaV = tv; nV.push(rv.nota);
        if (!melhorV || rv.nota < melhorV.nota - EPS) melhorV = { nota: rv.nota, P: rv.P, tv: tv };
      }
      /* a de sempre (a última) é a referência: se ela não fecha (sem descida/declividade, coluna perdida), o resultado é o dela — o chamador recusa a
         tomada como antes; as variantes só valem onde a de sempre também vale (nunca passar a usar a tomada onde antes não se usava) */
      if (variantes.length > 1 && nV[nV.length - 1] >= 1000) melhorV = { tv: variantes.length - 1 };
      /* o plano guardado (as folhas guardam p1/p2) tem de ser o último calculado: refaz a escolhida se não foi a última */
      P = melhorV.tv === ultimaV ? (melhorV.P || rodarVariante(variantes[melhorV.tv]).P) : rodarVariante(variantes[melhorV.tv]).P;
      P._args = [yP, base, reg, asc]; P.nota = melhorV.nota != null ? melhorV.nota : nV[nV.length - 1];
      return P;
    }
    var baseTopo = base0.slice(), Pl, tomada = null;
    /* SATÉLITE de um grupo de caixas interligadas: não tem árvore (as colunas são da principal); só a saída, o extravasor, a limpeza e a entrada */
    if (opc.satelite) Pl = { baixa: false, folhas: [], colunasFora: [], semCaminho: [], cadeias: [], decl: num(opc.satelite.decl, decl0), y0: cx.S.y, faltaMax: -1, iR: 0, yDe: function () { return cx.S.y; }, filhos: function () { return []; } };
    else Pl = planejarCom(cx.S.y, baseTopo);
    /* ⚠ N23 (24/10/2026) — O BARRILETE DESCE ATÉ O APOIO PELA TOMADA VERTICAL. Antes ele corria na cota da SAÍDA da caixa: os nós dele
       ficavam a poucos centímetros abaixo do nível d'água mínimo e a NBR 5626:2020, 6.9.3, pede 5 kPa "em qualquer ponto da rede"
       (só o trecho VERTICAL de tomada d'água na saída do reservatório elevado até o barrilete fica fora) — o Dimensionar reprovava 19
       nós por carga estática ("nenhum DN resolve") e subir a caixa não resolvia NUNCA, porque o barrilete subia junto com ela. Agora
       a saída faz o toco com o registro e o tê da ventilação, DESCE na vertical (a tomada) e o barrilete corre APOIADO na laje/forro, na
       cota mais baixa que as colunas permitem (um nó de margem sobre cada espera): a carga estática do barrilete passa a ser a altura
       da caixa (com a base de apoio) acima da laje, e elevar a caixa resolve. A descida não pode esbarrar na BASE de apoio nem em nada:
       esbarrou → o barrilete fica na cota da saída, como antes (e a pressão diz quanto falta). */
    /* a cota mais baixa possível COM o registro no início de cada coluna (o plano na cota da saída, com essa folga sobre as esperas) */
    /* (as FONTES — saídas de outras caixas do grupo — não contam: no plano da cota da saída o coletor delas não tem altura e cai; é a tomada que as liga) */
    function soCol(fs) { return fs.filter(function (q) { return !q.fonte; }).length; }
    var PlR = !Pl.baixa && !Pl.colunaFalha && soCol(Pl.folhas) ? planejarCom(cx.S.y, baseTopo, true) : null;
    /* NADA SOBRE O TELHADO (27/10/2026): com telhado no modelo o plano na cota da SAÍDA da caixa pode não ligar NENHUMA espera (o tronco, à altura da
       caixa, ficaria sobre a telha). Aí a cota de baixo vem da conta de cada coluna (a espera + o nó + o registro), sem a árvore, e o plano baixo
       — a tomada vertical e o tronco sob a cobertura — é tentado direto. */
    /* ⚠ (26/12/2026, BAN-2LAV) vale com ou sem telhado: a coluna atrás da descida (entre ela e a caixa) também não liga na cota da saída, porque o tubo voltaria por cima do toco
       dela. Sem telhado o plano baixo nem era tentado: o barrilete parava 10 cm abaixo da saída, pendurado, com uma descida em que o tê e o joelho não cabem */
    var yAlvoEst = null;
    if (!opc.satelite && !Pl.baixa && !soCol(Pl.folhas) && lista.some(function (q) { return !q.fonte; })) {
      lista.filter(function (q) { return !q.fonte; }).forEach(function (q) {
        var rLq = raio(q.dnCol), spq = suporte(Ap, q.L, q.L, rLq, cx.S.y), yB0q = spq > -Infinity ? spq + rLq : q.y, nq = Math.max(q.y + mNo, Math.max(yB0q + folga, q.y + TOL) + Lr + mNo + TOL + APOIO);
        yAlvoEst = yAlvoEst == null ? nq : Math.max(yAlvoEst, nq);
      });
      if (yAlvoEst != null) yAlvoEst = r4(Math.ceil(yAlvoEst / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir);   /* múltiplo de 5 cm, para cima */
    }
    var daPlanoR = PlR && !PlR.baixa && !PlR.colunaFalha && soCol(PlR.folhas) === soCol(Pl.folhas) && PlR.faltaMax < -descidaMontavel(dnSaida);
    if (daPlanoR || (yAlvoEst != null && yAlvoEst < cx.S.y - descidaMontavel(dnSaida))) {
      var yAlvo = daPlanoR ? r4(PlR.y0 + PlR.faltaMax) : yAlvoEst, At = P3(A.x, cx.S.y, A.z), Ab = P3(A.x, yAlvo, A.z);
      var cT = conflito(At, Ab, rS, function (Tq) { return Tq.volume && Tq.id === cx.id; });
      if (!cT) {
        var nF = soCol(Pl.folhas), nSC = Pl.semCaminho.length, nCF = Pl.colunasFora.length;
        /* ⚠ ADM-003 (19/12/2026, sobrado de referência; pedido do Rogério "baixa o barrilete para o forro abaixo da caixa"): a cota-alvo sai da
           conta das colunas sem a declividade do tronco inteiro — o plano a 6,29 m ficava 2,9 cm BAIXO no fim do tronco (0,5 % ao longo dele),
           a única tentativa era descartada e o barrilete voltava para a cota da saída (10,03 m, colado no fundo da caixa: −1,05 kPa < 5 kPa,
           NBR 5626:2020 6.9.3) com 3,7 m de altura livre embaixo. Agora o plano SOBE o que faltou e tenta de novo (até 4 vezes), sempre abaixo da
           saída (descidaMin) — nunca desce além da conta (a espera mais alta continua com o nó e o registro acima dela). */
        /* ⚠ ÁGUA NUNCA POR BAIXO DO ESGOTO (26/12/2026, regressão do plano baixo): o barrilete que descia para o apoio passava por baixo do pluvial que corre entre a caixa e o
           forro, e o cartão saía "Aplicar com proibido" (interferencia.aguaSobEsgoto). O tubo horizontal de esgoto ou pluvial logo acima do plano, sem laje entre os dois, conta
           como obstáculo TAMBÉM na cota do plano: o barrilete contorna. Sem contorno, vale o plano baixo de antes (água ligada) e o critério
           continua dizendo o que está errado. */
        var contorna = true, usouSob = false;
        function sobEsgoto(yP) {
          return existentes.filter(function (t) {
            if (t.sistema !== "esgoto" && t.sistema !== "pluvial" || d2(t.a, t.b) <= TOL || Math.abs(t.a.y - t.b.y) > d2(t.a, t.b)) return false;
            var yT = Math.min(t.a.y, t.b.y), mx = (t.a.x + t.b.x) / 2, mz = (t.a.z + t.b.z) / 2; if (yT <= yP + EPS || yT - t.r - (yP + rS) > GEO_BAR.faixaCruzamento) return false;
            return !Ap.lajes.some(function (L) { return L.topo > yP + EPS && L.topo < yT && mx >= L.x0 - EPS && mx <= L.x1 + EPS && mz >= L.z0 - EPS && mz <= L.z1 + EPS; });
          }).map(function (t) { return { a: P3(t.a.x, yP, t.a.z), b: P3(t.b.x, yP, t.b.z), r: t.r, sistema: t.sistema, id: t.id, sob: true }; });
        }
        function baseEm(Ab) { var sb = contorna ? sobEsgoto(Ab.y) : []; if (sb.length) usouSob = true; return baseTopo.concat([{ a: At, b: Ab, r: rS, sistema: "agua_fria", id: "tomada" }]).concat(sb); }
        var yTent = yAlvo, Pl2 = null, Ab2 = Ab;
        var MAX_TENT = 10, plOk = null, abOk = null;   // hid:ok até 10 tentativas (o que faltou de altura, depois 2 cm por vez pela declividade cheia)
        /* o plano baixo só serve se liga as MESMAS esperas (ou MAIS: sob a cobertura ele pode ligar as que o plano da saída perdeu), sem caminho perdido
           nem coluna fora. ⚠ Revisão Codex (19/12, r4 item 8): conferido ANTES de guardar a tentativa — a mais alta (buscando a declividade cheia)
           que perde uma espera não pode tomar o lugar da mais baixa que já atendia todas */
        function serve(Px) { return Px && !Px.baixa && !Px.colunaFalha && soCol(Px.folhas) >= Math.max(nF, daPlanoR ? 0 : 1) && Px.semCaminho.length <= nSC && Px.colunasFora.length <= nCF && !(Px.faltaMax > 1 / CASAS); }
        for (var iV = 0; iV < 2 && !plOk; iV++) {   // hid:ok contornando o esgoto; sem contorno, o plano de antes
        if (iV) { if (!usouSob) break; contorna = false; yTent = yAlvo; novos = baseTopo.slice(); }
        for (var iT = 0; iT < MAX_TENT && yTent < cx.S.y - descidaMontavel(dnSaida) + EPS; iT++) {
          Ab2 = P3(A.x, yTent, A.z);
          if (iT > 0) novos = baseTopo.slice();   /* sem a árvore da tentativa anterior (ela mesma barrava a nova descida) */
          if (iT > 0 && conflito(At, Ab2, rS, function (Tq) { return Tq.volume && Tq.id === cx.id; })) break;
          Pl2 = planejarCom(yTent, baseEm(Ab2), true);
          if (Pl2.baixa || Pl2.colunaFalha) break;
          if (Pl2.faltaMax > 1 / CASAS) { yTent = r4(Math.ceil((yTent + Pl2.faltaMax) * 100 - EPS) / 100); continue; }   /* sobe o que faltou, arredondado ao cm de cima */
          if (!serve(Pl2)) break;   /* fecha mas perde espera: fica a anterior (se houver) */
          plOk = Pl2; abOk = Ab2;   /* fecha — com a declividade reduzida, se for o caso (o aviso de sempre); guarda e tenta a cheia 2 cm acima */
          if (!(Pl2.decl < decl0 - EPS)) break;
          yTent = r4(yTent + 0.02);   // hid:ok 2 cm por tentativa até a declividade cheia
        }
        }
        /* a última que fechou vale (o plano guardado tem de ser o último calculado: refaz quando a última tentativa não foi a que fechou) */
        if (plOk && Pl2 !== plOk) { novos = baseTopo.slice(); Ab2 = abOk; Pl2 = planejarCom(abOk.y, baseEm(Ab2), true); }
        /* o plano baixo só vale se uma tentativa serviu (serve(), acima) */
        if (plOk && serve(Pl2)) { Pl = Pl2; tomada = { a: At, b: Ab2 }; novos = novos.filter(function (q) { return !q.sob; }); }   /* N23: a falta medida em cotas arredondadas a 0,1 mm (r4): 0,000005 m não é falta */
      } else aviso(nome + ": a descida do barrilete até a laje (tomada vertical na saída) esbarra em " + cT.com + " — o barrilete ficou na cota da saída (sem os 5 kPa da NBR 5626:2020 6.9.3); gire a caixa (a saída para o lado livre) e trace de novo", [cx.id, cT.com],
        { tipo: "ops", ops: [{ op: "instancia", id: cx.id, rotY: r4(cx.rot + Math.PI / 2) }], texto: "girar a caixa 90° (a saída para outro lado)" });   // hid:ok um quarto de volta
    }
    /* ⚠ F5 (Casa 487, 27/10/2026) — PLANO DE DISTRIBUIÇÃO SOBRE A LAJE. Quando a cobertura (ou os topos de parede e esperas em cotas diferentes) impede
       o barrilete horizontal no nível da caixa e a conta de cada coluna (acima) não acha um plano único, o barrilete DESCE da caixa pela tomada
       vertical (a coluna de distribuição, com o registro geral da saída) até o plano SOBRE A LAJE existente — topo da laje + o tubo apoiado, abaixo do
       telhado (entreforro) — e distribui ali na horizontal; cada coluna desce embutida até a espera e, onde a espera fica ACIMA do plano (forro alto),
       sobe embutida na parede. DN ≥ 50 até a derivação (GEO_BAR.dnMin*). Nunca por cima da telha: o plano é conferido contra a face de baixo do telhado. */
    if (!tomada && !opc.satelite && TEL.length && lista.some(function (q) { return !q.fonte; })) {
      var nF0 = soCol(Pl.folhas), nSC0 = Pl.semCaminho.length, nNF = lista.filter(function (q) { return !q.fonte; }).length;
      if (nF0 < nNF) {
        var minX = A.x, maxX = A.x, minZ = A.z, maxZ = A.z;
        lista.forEach(function (q) { minX = Math.min(minX, q.x); maxX = Math.max(maxX, q.x); minZ = Math.min(minZ, q.z); maxZ = Math.max(maxZ, q.z); });
        var yLaje = -Infinity;
        Ap.lajes.forEach(function (L) { if (L.topo < cx.S.y - descidaMontavel(dnSaida) && L.x1 >= minX && L.x0 <= maxX && L.z1 >= minZ && L.z0 <= maxZ) yLaje = Math.max(yLaje, L.topo); });
        if (yLaje > -Infinity) {
          var melhorD = null, At3 = P3(A.x, cx.S.y, A.z);
          /* B2b (06/11/2026, Casa 487): os planos SOBRE as vigas que sobem acima da laje (a VT, a VK: o barrilete passa por cima, nunca as fura) —
             tentados depois dos planos rentes à laje, do mais baixo para o mais alto, abaixo da caixa */
          var planosF5 = GEO_BAR.entreforroSobe.map(function (fa) { return { y: r4(yLaje + rS + APOIO + fa), fa: fa }; });
          arr(obst.vigas).forEach(function (v) { var tv = num(v.topo, 0), yv = r4(tv + rS + APOIO + FOLGA_LIMITE * 2); if (tv > yLaje + EPS && yv < cx.S.y - descidaMontavel(dnSaida) && Math.max(v.p1.x, v.p2.x) >= minX - 1 && Math.min(v.p1.x, v.p2.x) <= maxX + 1 && Math.max(v.p1.z, v.p2.z) >= minZ - 1 && Math.min(v.p1.z, v.p2.z) <= maxZ + 1 && !planosF5.some(function (q) { return Math.abs(q.y - yv) < 0.01; })) planosF5.push({ y: yv, fa: r4(yv - yLaje - rS - APOIO), sobreViga: v.id }); });   // hid:ok 1 m de margem da caixa das esperas; 1 cm = o mesmo plano
          planosF5.sort(function (p, q) { return (p.sobreViga ? 1 : 0) - (q.sobreViga ? 1 : 0) || (p.sobreViga ? p.y - q.y : 0); });
          planosF5.forEach(function (pl) {
            if (melhorD && melhorD.todas) return;
            var fa = pl.fa, yPl = pl.y, Ab3 = P3(A.x, yPl, A.z);
            novos = baseTopo.slice();   /* sem a "tomada"/árvore que uma tentativa anterior deixou nos obstáculos */
            if (conflito(At3, Ab3, rS, function (Tq) { return Tq.volume && Tq.id === cx.id; })) return;
            var P3p = planejarCom(yPl, baseTopo.concat([{ a: At3, b: Ab3, r: rS, sistema: "agua_fria", id: "tomada" }]), false, true);
            var nf = soCol(P3p.folhas);
            if (P3p.baixa || P3p.colunaFalha) return;
            if (nf > nF0 && (!melhorD || nf > melhorD.nf)) melhorD = { P: P3p, yPl: yPl, At: At3, Ab: Ab3, nf: nf, fa: fa, todas: nf >= nNF };
          });
          if (melhorD) {
            /* o plano guardado tem de ser o último calculado (as folhas guardam p1/p2/sobe): refaz com a folga escolhida */
            Pl = planejarCom(melhorD.yPl, baseTopo.concat([{ a: melhorD.At, b: melhorD.Ab, r: rS, sistema: "agua_fria", id: "tomada" }]), false, true);
            tomada = { a: melhorD.At, b: melhorD.Ab };
            res.planoLaje = { y: melhorD.yPl, lajeTopo: yLaje, ligadas: melhorD.nf, de: nNF };
            res.decisoes.push({ id: "bar.plano_laje", texto: nome + ": a cobertura impede o barrilete horizontal no nível da caixa — a saída DESCE pela coluna de distribuição (DN " + dnSaida + ", com o registro geral logo na saída) até o plano sobre a laje (topo da laje " + f2(yLaje) + " m; tubo a " + f2(melhorD.yPl) + " m, abaixo do telhado) e distribui ali; cada coluna desce embutida até a espera" + (Pl.folhas.some(function (q) { return q.sobe; }) ? " (onde a espera fica acima do plano a coluna sobe embutida na parede)" : "") + ". Ligadas " + melhorD.nf + " de " + nNF + " esperas." });
          } else { lista.forEach(function (q) { q.sobe = false; }); }
        }
      }
    }
    /* ⚠ 16/11/2026 (pedido do Rogério: "o Traçar tem de entregar a caixa ligada de ponta a ponta"; antes: "o barrilete não acha caminho livre até a
       espera… ligue à mão"). Tubo, equipamento ou viga no plano da saída barram o caminho de uma espera: em vez de desistir, o barrilete DESCE da
       saída pela tomada vertical (junto da caixa, a coluna de distribuição com o registro geral) e corre num plano MAIS BAIXO — 10 em 10 cm, do mais
       alto ao mais baixo que ainda fica acima das esperas (descendo, nunca subindo: sem bolsa de ar, R-C10) — o 1º plano que liga MAIS esperas que o
       da saída; vale o que liga todas, senão o que liga mais. A coluna desce embutida do plano até a espera, como sempre. */
    if ((!tomada || (Pl.semCaminho.length || Pl.colunasFora.length)) && !opc.satelite) {   /* 17/11/2026: também quando a tomada do passo N23 foi aceita mas as MESMAS esperas seguem sem caminho (antes: !tomada) */
      var nNFd = lista.filter(function (q) { return !q.fonte; }).length, nCon0 = soCol(Pl.folhas);
      if (nNFd && nCon0 < nNFd) {
        var yTopE = Math.max.apply(null, lista.filter(function (q) { return !q.fonte; }).map(function (q) { return q.y; })) + mNo + folga;
        var melhorP = null, Atd = P3(A.x, cx.S.y, A.z);
        for (var yP = r4(cx.S.y - Math.max(0.1, descidaMontavel(dnSaida))); yP >= yTopE - EPS && (!melhorP || melhorP.n < nNFd); yP = r4(yP - 0.1)) {   // hid:ok passo de 10 cm entre os planos tentados (critério RA)
          var Abd = P3(A.x, yP, A.z);
          if (conflito(Atd, Abd, rS, function (Tq) { return Tq.volume && Tq.id === cx.id; })) break;   /* a descida esbarra: nada mais abaixo serve */
          var Pd = planejarCom(yP, baseTopo.concat([{ a: Atd, b: Abd, r: rS, sistema: "agua_fria", id: "tomada" }]), true);
          if (Pd.baixa || Pd.colunaFalha) continue;   /* sem altura para a declividade cheia (faltaMax > 0) não recusa: sai com a menor declividade e o aviso de sempre */
          var nd = soCol(Pd.folhas);
          if (nd > nCon0 && (!melhorP || nd > melhorP.n)) melhorP = { y: yP, n: nd, Ab: Abd };
        }
        if (melhorP) {
          Pl = planejarCom(melhorP.y, baseTopo.concat([{ a: Atd, b: melhorP.Ab, r: rS, sistema: "agua_fria", id: "tomada" }]), true);
          tomada = { a: Atd, b: melhorP.Ab };
          res.decisoes.push({ id: "bar.desvio_plano", texto: nome + ": o plano da saída (" + f2(cx.S.y) + " m) tinha tubo, equipamento ou viga no caminho de " + (nNFd - nCon0) + " espera(s) — a saída DESCE pela coluna de distribuição (DN " + dnSaida + ", com o registro geral logo na saída) até " + f2(melhorP.y) + " m e o barrilete corre ali, abaixo do obstáculo; ligadas " + melhorP.n + " de " + nNFd + " esperas" });
        }
      }
    }
    /* a descida era possível (o plano baixo existe) e não coube: o barrilete ficou na cota da saída — quem escolhe o lado da 2ª saída
       (montar) usa isto para tentar outro, em vez de aceitar um lado em que a coluna do consumo cruza a da válvula (N23, 26/10/2026) */
    res.semTomada = !!(PlR && !tomada); res.notaPlano = num(Pl.nota, 0);
    if (PlR && !tomada) Pl = planejarCom(cx.S.y, baseTopo);   /* sem a descida: o plano da cota da saída, como antes (o estado das folhas volta) */
    /* 17/11/2026: coluna que esbarra num obstáculo sobre a espera (tubo, viga, equipamento): refaz o MESMO plano com o desvio em 2 etapas (desvioColuna) —
       só se liga mais esperas e nada falha; é o último recurso (as tentativas de lado/plano de antes seguem como eram) */
    if (!opc.satelite && Pl._args && arr(Pl.colunasFora).some(function (cf) { return !cf.l.fonte; })) {
      usarDesvio = true;
      var Pdv = planejarCom(Pl._args[0], Pl._args[1], Pl._args[2], Pl._args[3]);
      usarDesvio = false;
      if (!Pdv.baixa && !Pdv.colunaFalha && soCol(Pdv.folhas) > soCol(Pl.folhas)) Pl = Pdv; else Pl = planejarCom(Pl._args[0], Pl._args[1], Pl._args[2], Pl._args[3]);   /* sem ganho: volta o estado das folhas */
    }
    /* 17/11/2026 (passo 3 do diagnóstico do barrilete que não liga): A* 3D na grade de `passo` para a espera que NENHUM plano ligou (nem o desvio
       por baixo do obstáculo). Sai de um ponto de uma cadeia do barrilete (tê) e só anda na HORIZONTAL ou DESCENDO — nunca sobe (sem bolsa de ar,
       NBR 5626:2020 6.6.2) —, até ficar sobre a espera e descer a coluna. O conflito é o do próprio motor (conflito(): telhado, tubos, volumes,
       vigas, pilares) com o afastamento de 10 cm de esgoto/ventilação como EXIGÊNCIA (modoAfasta). Pesos: o comprimento + pesoCx a cada joelho
       (+ pesoToco se a perna que acaba é mais curta que tocoMin); perna menor que um nó (mNo) não vira. Limite: nós e tempo (≤ 300 ms por espera). */
    var ASTAR_PESO_H = 2, ASTAR_FATOR = 2;   // hid:ok peso do h (A* ponderado: acha um caminho bom depressa; o exato custava ~600 ms) e a grade da busca em múltiplos do passo (10 cm; a 5 cm estourava os 300 ms)
    var ASTAR_MAX_NOS = 5000, ASTAR_MAX_MS = 5000;   // hid:ok limites da busca: quem manda são os NÓS (resultado igual em qualquer PC); o tempo é só a rede de segurança — com 300 ms o PC ocupado desistia e a água ficava sem ligar à caixa (22/12/2026)
    function buscaAstar3d(s, cadeias) {
      if (s.passe) return null;   /* ADM-003: a folha com passe na laje tem o prumo em Q, não na espera — o A* mira a espera */
      var rL = raio(s.dnCol), t0 = Date.now(), goal = P3(s.x, s.y, s.z), yTopMin = r4(s.y + mNo + Lr + 3 * TOL);
      var ignE = function (Tq) { return Tq.id === s.trecho; };
      var fontes = [], PA = passo * ASTAR_FATOR;
      function coleta(margem) {
        cadeias.forEach(function (cd) {
          var Lc = d3(cd.p1, cd.p2); if (Lc < 2 * margem - EPS) return;
          var ux = (cd.p2.x - cd.p1.x) / Lc, uy = (cd.p2.y - cd.p1.y) / Lc, uz = (cd.p2.z - cd.p1.z) / Lc;
          for (var k = margem; k <= Lc - margem + EPS; k += PA) {
            var p = P3(cd.p1.x + ux * k, cd.p1.y + uy * k, cd.p1.z + uz * k);
            if (Math.abs(ux) > 0.99) p.x = r4(goal.x + Math.round((p.x - goal.x) / PA) * PA); else if (Math.abs(uz) > 0.99) p.z = r4(goal.z + Math.round((p.z - goal.z) / PA) * PA);   /* o ponto do tê cai na grade ancorada na espera */   // hid:ok cosseno de alinhamento
            if (p.y >= yTopMin - EPS) fontes.push({ p: p, u: { x: ux, y: uy, z: uz }, dmin: Math.ceil((rL + raio(cd.dn) + folga + 2 * FOLGA_LIMITE) / passo - EPS) * passo });
          }
        });
      }
      coleta(GEO_BAR.tocoMin); if (!fontes.length) coleta(mNo);
      if (!fontes.length) return null;
      var bx0 = goal.x, bx1 = goal.x, bz0 = goal.z, bz1 = goal.z, MG = 1.5;   // hid:ok margem (m) da caixa de busca em volta da árvore e da espera
      fontes.forEach(function (f) { bx0 = Math.min(bx0, f.p.x); bx1 = Math.max(bx1, f.p.x); bz0 = Math.min(bz0, f.p.z); bz1 = Math.max(bz1, f.p.z); });
      bx0 -= MG; bx1 += MG; bz0 -= MG; bz1 += MG;
      var DV = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }], BAIXO = 4, INI = 5;
      var heap = [], melhorG = {}, memo = {}, nExp = 0, achou = null, MGT = 0.5;   // hid:ok folga (m) da caixa de busca para os tubos que entram na lista fixa
      todosFixo = existentes.concat(novos).filter(function (Tq) { return !(Math.max(Tq.a.x, Tq.b.x) + Tq.r + MGT < bx0 || Math.min(Tq.a.x, Tq.b.x) - Tq.r - MGT > bx1 || Math.max(Tq.a.z, Tq.b.z) + Tq.r + MGT < bz0 || Math.min(Tq.a.z, Tq.b.z) - Tq.r - MGT > bz1); });
      function hOf(n) { return Math.abs(n.x - goal.x) + Math.abs(n.z - goal.z) + Math.max(0, n.y - goal.y); }
      function menor(p, q) { return p.f < q.f - EPS || (Math.abs(p.f - q.f) <= EPS && p.h < q.h); }   /* empate de nota: o mais perto da espera primeiro (não varre o platô de cotas) */
      function hpush(n) { heap.push(n); var i = heap.length - 1; while (i > 0) { var pI = (i - 1) >> 1; if (menor(heap[pI], heap[i])) break; var t = heap[pI]; heap[pI] = heap[i]; heap[i] = t; i = pI; } }
      function hpop() { var top = heap[0], ult = heap.pop(); if (heap.length) { heap[0] = ult; var i = 0; for (;;) { var l2 = 2 * i + 1, r2 = l2 + 1, m = i; if (l2 < heap.length && menor(heap[l2], heap[m])) m = l2; if (r2 < heap.length && menor(heap[r2], heap[m])) m = r2; if (m === i) break; var t = heap[m]; heap[m] = heap[i]; heap[i] = t; i = m; } } return top; }
      function livre(a, b, fim) {
        var k = a.x + "," + a.y + "," + a.z + ">" + b.x + "," + b.y + "," + b.z + (fim ? "f" : "");
        if (memo[k] === undefined) { modoAfasta = true; memo[k] = !conflito(a, b, rL, fim ? ignE : null); modoAfasta = false; }
        return memo[k];
      }
      function chave(n) { return n.x + "," + Math.round(n.y / 0.02) + "," + n.z + "," + n.d; }   /* a cota entra em faixas de 2 cm: a linha desce 0,5 % e cada tê dela estaria numa camada própria */   // hid:ok faixa de cota do estado da busca
      function empurra(n) { var k = n.fim ? "FIM" : chave(n); if (melhorG[k] !== undefined && melhorG[k] <= n.g + EPS) return; melhorG[k] = n.g; n.h = n.fim ? 0 : hOf(n); n.f = n.g + ASTAR_PESO_H * n.h; hpush(n); }
      fontes.forEach(function (f) { empurra({ x: f.p.x, y: f.p.y, z: f.p.z, d: INI, len: 0, g: 0, par: null, u: f.u, dmin: f.dmin }); });
      while (heap.length && !achou) {
        if (nExp >= ASTAR_MAX_NOS || (nExp % 64 === 0 && Date.now() - t0 > ASTAR_MAX_MS)) break;
        var n = hpop(), kN = n.fim ? "FIM" : chave(n);
        if (melhorG[kN] !== undefined && melhorG[kN] < n.g - EPS) continue;
        if (n.fim) { achou = n; break; }
        nExp++;
        /* sobre a espera e alto o bastante para o registro: a descida final (a coluna) */
        if (Math.abs(n.x - goal.x) <= EPS * 10 && Math.abs(n.z - goal.z) <= EPS * 10 && n.y >= yTopMin - EPS && (n.d === BAIXO || n.d === INI || n.len >= mNo - EPS) && livre(n, goal, true))   // hid:ok tolerância do nó
          empurra({ fim: true, x: goal.x, y: goal.y, z: goal.z, d: BAIXO, len: 0, g: n.g + (n.y - goal.y) + (n.d === BAIXO || n.d === INI ? 0 : pesoCx + (n.len < GEO_BAR.tocoMin - EPS ? pesoToco : 0)), par: n });
        var movs = [];
        for (var di = 0; di < 4; di++) {
          var dv = DV[di], dist = [PA], alvo = dv.x ? (goal.x - n.x) * dv.x : (goal.z - n.z) * dv.z;
          if (alvo > EPS && Math.abs(alvo - PA) > EPS) dist.push(r4(alvo));   /* o salto até o prumo da espera (a grade dos nós não precisa cair nele) */
          if (n.d === INI) dist = [n.dmin];   /* o 1º trecho do ramal sai do tê com folga do tubo de onde nasce (senão o trecho seguinte, colado nele, esbarra) */
          dist.forEach(function (dd) { movs.push({ d: di, x: r4(n.x + dv.x * dd), y: n.y, z: r4(n.z + dv.z * dd), L: dd }); });
        }
        if (n.y - yTopMin > EPS) {   /* desce até o nível da grade (ancorada na altura mínima de entrada) logo abaixo; do tê, pelo menos a folga do tubo de onde nasce */
          var lim = n.d === INI ? n.y - n.dmin : n.y - EPS * 10, kN2 = Math.floor((lim - yTopMin) / PA + EPS * 10), ny = r4(yTopMin + Math.max(0, kN2) * PA);   // hid:ok tolerância do nível
          if (ny < n.y - EPS) movs.push({ d: BAIXO, x: n.x, y: ny, z: n.z, L: n.y - ny });
        }
        movs.forEach(function (mv) {
          if (mv.x < bx0 || mv.x > bx1 || mv.z < bz0 || mv.z > bz1) return;
          if (n.d === INI && n.u && mv.d !== BAIXO) { var dd0 = DV[mv.d]; if (Math.abs(n.u.x * dd0.x + n.u.z * dd0.z) > 0.99) return; }   /* o ramal não corre em cima do tubo de onde sai */   // hid:ok cosseno de alinhamento
          var vira = n.d !== INI && n.d !== mv.d;
          if (vira && n.len < mNo - EPS) return;   /* perna menor que um nó não vira */
          if (!livre(P3(n.x, n.y, n.z), P3(mv.x, mv.y, mv.z), false)) return;
          var g2 = n.g + mv.L + (vira ? pesoCx + (n.len < GEO_BAR.tocoMin - EPS ? pesoToco : 0) : 0);
          empurra({ x: mv.x, y: mv.y, z: mv.z, d: mv.d, len: vira || n.d === INI ? mv.L : n.len + mv.L, g: g2, par: n, u: null, dmin: n.dmin });
        });
      }
      todosFixo = null;
      if (!achou) return null;
      var pts = [], q = achou;
      while (q) { pts.push({ x: q.x, y: q.y, z: q.z, d: q.d }); q = q.par; }
      pts.reverse();
      var v = [pts[0]];   /* só os vértices (onde a direção muda) */
      for (var ip = 1; ip < pts.length; ip++) {
        if (ip === pts.length - 1 || pts[ip + 1].d !== pts[ip].d) v.push(pts[ip]);
      }
      return { pts: v.map(function (p) { return P3(p.x, p.y, p.z); }), nos: nExp };
    }
    /* a espera que ficou sem caminho em todos os planos: o A* 3D (acima) tenta ligar; o que ele liga sai de Pl.semCaminho e entra em Pl.astar */
    if (!opc.satelite && !Pl.baixa && !Pl.colunaFalha && arr(Pl.cadeias).length && arr(Pl.folhas).length && arr(Pl.semCaminho).some(function (sq) { return !sq.fonte; })) {
      var restam = []; Pl.astar = [];
      Pl.semCaminho.forEach(function (sq) {
        var ra = sq.fonte ? null : buscaAstar3d(sq, Pl.cadeias);
        if (!ra) { restam.push(sq); return; }
        var J = ra.pts[0], achouC = -1;
        Pl.cadeias.forEach(function (cd, ic) { if (achouC < 0 && d3(cd.p1, J) > TOL && d3(cd.p2, J) > TOL && segSeg(J, J, cd.p1, cd.p2) <= TOL) achouC = ic; });
        if (achouC >= 0) {   /* o ramal nasce de um tê no meio da cadeia: ela se divide ali */
          var cd0 = Pl.cadeias[achouC];
          Pl.cadeias.splice(achouC, 1, { ini: cd0.ini, fim: -(Pl.astar.length + 1), prim: cd0.prim, p1: cd0.p1, p2: J, dn: cd0.dn }, { ini: cd0.ini, fim: cd0.fim, prim: cd0.prim, p1: J, p2: cd0.p2, dn: cd0.dn });
        }
        var rLa = raio(sq.dnCol);
        for (var ia = 1; ia < ra.pts.length; ia++) novos.push({ a: ra.pts[ia - 1], b: ra.pts[ia], r: rLa, sistema: "agua_fria", id: "astar-" + sq.trecho + "-" + ia });
        Pl.astar.push({ l: sq, pts: ra.pts, nos: ra.nos });
      });
      Pl.semCaminho = restam;
    }
    Pl.colunasFora.forEach(function (cf) {
      if (cf.l.fonte) { pend("bar.interligacao", nome + ": o coletor até a saída da caixa " + cf.l.sat.id + " não fecha — " + cf.com + "; essa caixa ficou fora do barrilete comum", [cf.l.sat.id, cx.id]); return; }
      pend("bar.coluna", nome + ": a coluna até a espera " + cf.l.trecho + " esbarra em " + cf.com + " — essa espera ficou fora do barrilete; desça à mão", [cf.l.trecho, cf.com]);
    });
    Pl.semCaminho.forEach(function (s) { if (s.fonte) { pend("bar.interligacao", nome + ": o coletor não acha caminho livre até a saída da caixa " + s.sat.id + " — tubo, caixa ou equipamento no caminho; essa caixa ficou fora do barrilete comum", [s.sat.id, cx.id]); return; } pend("bar.caminho", nome + ": o barrilete não acha caminho livre até a espera " + s.trecho + " (" + f2(s.x) + "; " + f2(s.y) + "; " + f2(s.z) + ") — tubo, caixa ou equipamento no caminho no ático" + (TEL.length ? " (com telhado no modelo a horizontal tem de correr ABAIXO da cobertura, sobre a laje ou no entreforro: confira a altura da espera, do forro e da laje sob o telhado)" : "") + "; ligue à mão", [s.trecho, cx.id]); });
    /* 15/11/2026 (auditoria do PDF real: banheiro + caixa de 1000 L a +2,80, "SEM LIGAÇÃO" nas 4 ligações): caixa baixa, sem caminho ou coluna que esbarra
       NÃO pode deixar a caixa sem tubo nenhum nos conectores. Nesses casos sai a LIGAÇÃO MÍNIMA REAL: saída (toco com o registro e a ventilação),
       extravasor, limpeza e entrada com a boia — presas aos conectores da família, com DN e destino; as colunas ficam de fora, com a pendência (e o
       "subir a caixa X m") de antes. O toco da saída fica marcado "continua" (ponta aberta à espera do barrilete). Só na saída principal. */
    var minima = false;
    function planoMinimo() { return { baixa: false, folhas: [], colunasFora: [], semCaminho: [], cadeias: [], decl: decl0, y0: cx.S.y, faltaMax: -1, iR: 0, yDe: function () { return cx.S.y; }, filhos: function () { return []; } }; }
    if (!opc.satelite && (!Pl.folhas.length || Pl.colunaFalha)) {
      if (opc.secundaria) return res;
      minima = true; Pl = planoMinimo(); tomada = null; novos = baseTopo.slice();
      if (!res.pendencias.length) pend("bar.sem_coluna", nome + ": nenhuma coluna de água fria ficou ligada ao barrilete — saída, extravasor, limpeza e boia foram ligados à caixa; ligue as esperas à mão (ou corrija o que impede) e monte de novo", [cx.id]);
    }
    var y0 = Pl.y0, faltaMax = Pl.faltaMax;
    if (Pl.baixa) {
      /* ⚠ a caixa está BAIXA DEMAIS para o barrilete: a saída abaixo do forro/laje ou das esperas — nada de tubo subindo (bolsa de
         ar, R-C10): o achado diz quanto subir a caixa, com o Corrigir. N23: e mais a carga da rede (6.9.3) — depois de subir, o
         barrilete desce até o apoio pela tomada e precisa dos 5 kPa abaixo do nível d'água mínimo (a saída, sem o nível informado) */
      var sub = Math.ceil((faltaMax + hRedeM + GEO_BAR.margemSubir) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir;
      res.subir = r4(sub);
      pend("bar.caixa_baixa", nome + ": a saída (" + f2(y0) + " m) está abaixo do que o barrilete precisa para descer até as esperas sem subir no caminho (falta " + f2(faltaMax) + " m, com a declividade de " + f2(decl0 * 100) + " %; R-C10 — sem inflexão). Suba a caixa " + f2(sub) + " m (base a " + f2(cx.yb + sub) + " m) e trace de novo",
        [cx.id], { tipo: "ops", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb + sub) }], texto: "subir a caixa " + f2(sub) + " m (base a " + f2(cx.yb + sub) + " m)" });
      /* N23: o calço/base sob a caixa (a caixa não sobe no ar) — as duas opções, dimensionadas com a caixa cheia */
      var bsB = basesPara(e, cx, sub, "A caixa está baixa para o barrilete descer até as esperas.", "");
      var bsBok = bsB.filter(function (b) { return b.acao; });
      if (bsBok.length) { var pB = res.pendencias[res.pendencias.length - 1]; pB.acao = bsBok[0].acao; }
      bsB.forEach(function (b) { res.pendencias.push(b); });
      if (opc.secundaria) return res;
      minima = true; Pl = planoMinimo(); tomada = null; novos = baseTopo.slice();
    }
    var decl = Pl.decl, folhas = Pl.folhas, iR = Pl.iR, yDe = Pl.yDe, filhos = Pl.filhos;
    if (!opc.satelite && decl < decl0 - EPS) { var subD = Math.ceil((faltaMax + GEO_BAR.margemSubir) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir;
      aviso(nome + ": sem altura para a declividade de " + f2(decl0 * 100) + " % do barrilete (prática de memorial, R-C10): saiu com " + f2(decl * 100) + " % — a NBR 5626:2020 só pede evitar bolsa de ar (6.6.2): sem inflexão, o ar sai pela ventilação. Para os " + f2(decl0 * 100) + " %, suba a caixa " + f2(subD) + " m.",
        [cx.id], { tipo: "ops", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb + subD) }], texto: "subir a caixa " + f2(subD) + " m (declividade de " + f2(decl0 * 100) + " %)" }); }

    /* ---------- 5) as OPS: o toco com o registro, a ventilação, o barrilete, as colunas */
    var ops = res.ops;
    /* N23: com a tomada vertical, o toco e a ventilação ficam na cota da saída e a descida liga no início do barrilete (yDe(iR)) */
    var yA = tomada ? cx.S.y : yDe(iR);
    var tS = T("saida", "agua_fria", dnSaida, S0, P3(A.x, yA, A.z), minima ? { aplicacao: "reservacao", continua: "p2" } : { aplicacao: "reservacao" });
    ops.push(tS);
    var gUp = BIC() && BIC().giroPara ? BIC().giroPara({ x: u.x, y: 0, z: u.z }, { x: 0, y: 1, z: 0 }) : 0;
    var rgS = { op: "acessorio", id: novoId("rg-saida"), famId: RG_FAM, tipoId: tipoRg, trecho: tS.id, novoId: tS.id + "b", x: r4(S0.x + u.x * GEO_BAR.tocoSaida / 2), y: r4((S0.y + yA) / 2), z: r4(S0.z + u.z * GEO_BAR.tocoSaida / 2), comprimento: Lr, bar: cx.id, barParte: "registro_saida" };
    if (gUp) rgS.giro = gUp;
    ops.push(rgS);
    if (tomada) ops.push(T("tomada", "agua_fria", dnSaida, P3(A.x, yA, A.z), P3(A.x, yDe(iR), A.z), { aplicacao: "reservacao" }));
    if (comVent) ops.push(T("ventilacao", "agua_fria", dnSaida, P3(A.x, yA, A.z), pV, { aplicacao: "reservacao", continua: "p2", saidaLivre: "ventilação do barrilete da caixa " + cx.id }));
    else aviso(nome + ": a ventilação do barrilete (Tigre p.72-73) esbarra em " + cV.com + " — lance à mão logo depois do registro de saída, subindo acima do nível máximo da caixa", [cx.id, cV.com]);
    var porNoBar = {};
    Pl.cadeias.forEach(function (cd) { var t = T("barrilete", "agua_fria", cd.dn, cd.p1, cd.p2, { aplicacao: "reservacao" }); ops.push(t); porNoBar[cd.fim] = t; });
    /* as colunas, com o registro no início (acima do apoio: no ático, à mão) */
    folhas.forEach(function (l) {
      var n = l.n, yT = yDe(n), p1 = l.p1, p2 = l.p2, rL = raio(l.dnCol);
      /* a saída de outra caixa do grupo: o COLETOR (do fim do toco dela, em cima, até o barrilete); o registro dela é o do toco (no satélite) */
      if (l.fonte) {
        var tcs = T("coletor", "agua_fria", l.dnCol, p1, p2, { aplicacao: "reservacao", barSat: l.sat.id });
        ops.push(tcs); res.satLigadas.push(l.sat.id); res.coletorM = r4((res.coletorM || 0) + d3(p1, p2));
        return;
      }
      var tc;
      if (l.desvio) {   /* o desvio em 2 etapas (planejarArvore/desvioColuna): 3 trechos de jumper e a coluna desce do jumper até a espera */
        var dvo = l.desvio;
        ops.push(T("barrilete", "agua_fria", l.dnCol, dvo.a1, dvo.a2, { aplicacao: "reservacao" }), T("coluna", "agua_fria", l.dnCol, dvo.a2, dvo.a3, { aplicacao: "prumada", barEspera: l.trecho, barDesvio: true }), T("barrilete", "agua_fria", l.dnCol, dvo.a3, dvo.a4, { aplicacao: "reservacao" }));
        yT = dvo.yJ;
        res.decisoes.push({ id: "bar.desvio_coluna_" + l.trecho, texto: nome + ": a coluna reta até a espera " + l.trecho + " esbarrava num obstáculo — o barrilete segue " + f2(d2(dvo.a1, dvo.a2)) + " m ao lado, DESCE até " + f2(dvo.yJ) + " m (abaixo do obstáculo), volta na horizontal ao prumo da espera e desce a coluna até ela (só descendo, sem bolsa de ar)" });
      }
      if (l.sobe) {
        /* F5: espera ACIMA do plano de distribuição. A espera é a prumada do ambiente (do aparelho até o forro): o barrilete NÃO sobe por fora dela
           (ficaria um tubo em cima do outro) — a prumada é APARADA na cota do plano e o barrilete liga ali (tê). A parte dela acima do plano sai. */
        var oE = l.opOrig ? JSON.parse(JSON.stringify(l.opOrig)) : null, pt = l.ponta === "p2" ? "p2" : "p1";
        if (oE) {
          oE[pt] = P3(l.x, yT, l.z); oE.barApara = cx.id;
          ops.push(oE);
          tc = { id: l.trecho, p1: p1, p2: P3(l.x, yT, l.z) };
        } else { pend("bar.coluna", nome + ": a espera " + l.trecho + " fica acima do plano de distribuição e o trecho dela não está nas operações do modelo para aparar — apare a prumada à mão na cota " + f2(yT) + " m", [l.trecho]); return; }
        res.decisoes.push({ id: "bar.apara_" + l.trecho, texto: nome + ": a espera " + l.trecho + " (topo a " + f2(l.y) + " m) fica acima do plano de distribuição (" + f2(yT) + " m): a prumada do ambiente foi APARADA nessa cota e o barrilete liga nela com tê (não há coluna ascendente por fora). A derivação (a redução do DN do barrilete para o da prumada) fica nesse ponto." });
        res.ligadas++; res.esperasLigadas.push(l.trecho);
        if (l.predio) return;
        var tb0 = filhos(n).length ? null : porNoBar[n];
        if (tb0 && d3(tb0.p1, tb0.p2) >= Lr + 2 * TOL + mNo) {
          var ub0 = { x: (tb0.p1.x - tb0.p2.x) / d3(tb0.p1, tb0.p2), y: (tb0.p1.y - tb0.p2.y) / d3(tb0.p1, tb0.p2), z: (tb0.p1.z - tb0.p2.z) / d3(tb0.p1, tb0.p2) }, k0 = mNo + Lr / 2;
          var rgb0 = { op: "acessorio", id: novoId("rg-coluna"), famId: RG_FAM, tipoId: tipoRg, trecho: tb0.id, novoId: tb0.id + "b", x: r4(tb0.p2.x + ub0.x * k0), y: r4(tb0.p2.y + ub0.y * k0), z: r4(tb0.p2.z + ub0.z * k0), comprimento: Lr, bar: cx.id, barParte: "registro_coluna" };
          var gH0 = BIC() && BIC().giroPara ? BIC().giroPara({ x: -ub0.x, y: 0, z: -ub0.z }, { x: 0, y: 1, z: 0 }) : 0; if (gH0) rgb0.giro = gH0;
          porNoBar[n] = null; ops.push(rgb0);
        } else pend("bar.registro_coluna", nome + ": sem espaço para o registro da derivação da espera " + l.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [l.trecho]);
        return;
      }
      tc = T("coluna", "agua_fria", l.dnCol, p1, p2, { aplicacao: "prumada", barEspera: l.trecho });
      ops.push(tc);
      if (l.passe) {   /* ADM-003: o passe na laje (horizontal em yH) e a descida até a ponta da espera */
        var pHq = P3(l.x, l.passe.yH, l.z);
        ops.push(T("coluna", "agua_fria", l.dnCol, p2, pHq, { aplicacao: "prumada", barEspera: l.trecho, barPasse: true }));
        if (Math.abs(l.passe.yH - l.y) > EPS) ops.push(T("coluna", "agua_fria", l.dnCol, pHq, P3(l.x, l.y, l.z), { aplicacao: "prumada", barEspera: l.trecho, barPasse: true }));
        if (l.passe.desloc) {
          res.decisoes.push({ id: "bar.desloc_" + l.trecho, texto: nome + ": o pavimento de cima não tem parede sobre a espera " + l.trecho + " — a espera foi levada " + f2(l.passe.D) + " m pela parede do térreo, na cota dela (" + f2(l.passe.yH) + " m, embutida, fora do concreto da laje), até baixo de uma parede livre do pavimento de cima; a coluna sobe embutida dali (a " + f2(GEO_BAR.passeLivre * 100).replace(",00", "") + " cm ou mais de qualquer outro tubo de água fria)" });
          aviso(nome + ": a espera " + l.trecho + " andou " + f2(l.passe.D) + " m pela parede do térreo até (" + f2(l.passe.Q.x) + "; " + f2(l.passe.Q.z) + ") — confira o rasgo da parede e o furo vertical da laje nesse ponto", [l.trecho]);
        } else res.decisoes.push({ id: "bar.passe_" + l.trecho, texto: nome + ": o pavimento de cima não tem parede sobre a espera " + l.trecho + " — a coluna desce embutida na parede do pavimento de cima (a " + f2(l.passe.D) + " m da espera), corre " + f2(l.passe.D) + " m na horizontal " + (l.passe.rebaixo ? "no ENCHIMENTO do rebaixo da laje (cota " + f2(l.passe.yH) + " m, sem furo horizontal no concreto)" : "DENTRO da laje (cota " + f2(l.passe.yH) + " m, meio da laje)") + " e desce até a ponta da espera (só descendo, sem bolsa de ar)" });
        if (l.passe.desloc) { /* aviso acima */ }
        else if (l.passe.rebaixo) aviso(nome + ": a coluna da espera " + l.trecho + " corre " + f2(l.passe.D) + " m no enchimento do rebaixo (cota " + f2(l.passe.yH) + " m) e desce pela laje rebaixada — confirme o furo vertical da laje com o projeto estrutural", [l.trecho]);
        else aviso(nome + ": a coluna da espera " + l.trecho + " tem " + f2(l.passe.D) + " m embutidos na laje (cota " + f2(l.passe.yH) + " m) — confirme o passante com o projeto estrutural (ou leve a espera para baixo de uma parede do pavimento de cima)", [l.trecho]);
      }
      res.ligadas++; res.esperasLigadas.push(l.trecho);
      /* a coluna que atravessa uma VIGA: o passante é do estrutural (o tubo não fura viga sem o projeto dele) */
      arr(obst.vigas).forEach(function (v) {
        if (v.topo < l.y || v.topo - v.altura > yT) return;
        var cqV = l.passe ? l.passe.Q : { x: l.x, z: l.z };   /* revisão Codex (volta 2): a viga no prumo REAL da coluna (Q, com passe/deslocamento), não no da espera */
        if (segSeg({ x: cqV.x, y: 0, z: cqV.z }, { x: cqV.x, y: 0, z: cqV.z }, { x: v.p1.x, y: 0, z: v.p1.z }, { x: v.p2.x, y: 0, z: v.p2.z }) <= num(v.largura, 0) / 2 + rL) aviso(nome + ": a coluna " + tc.id + " atravessa a viga " + v.id + " — preveja o passante com o projeto estrutural (ou desloque a espera)", [tc.id, v.id]);
      });
      if (l.predio) return;   /* a espera do prédio já tem o registro da coluna (js/hidpredio.js) */
      var sup = suporte(Ap, l.L, l.L, rL, yT), yBaixo = sup > -Infinity ? sup + rL : l.y, uA = unit2(A.x - l.x, A.z - l.z) || { x: 1, z: 0 };
      var gV = BIC() && BIC().giroPara ? BIC().giroPara({ x: 0, y: -1, z: 0 }, { x: uA.x, y: 0, z: uA.z }) : 0;
      var yc = l.sobe ? r4(yT + mNo + Lr / 2) : r4(yT - mNo - Lr / 2);
      if (l.sobe ? (yc + Lr / 2 + TOL <= l.y - TOL) : (yc - Lr / 2 - TOL >= Math.max(yBaixo + folga, l.y + TOL))) {
        var rgc = { op: "acessorio", id: novoId("rg-coluna"), famId: RG_FAM, tipoId: tipoRg, trecho: tc.id, novoId: tc.id + "b", x: l.passe ? l.passe.Q.x : l.x, y: yc, z: l.passe ? l.passe.Q.z : l.z, comprimento: Lr, bar: cx.id, barParte: "registro_coluna" };
        if (gV) rgc.giro = gV;
        ops.push(rgc); return;
      }
      /* sem altura na coluna: no ramal do barrilete logo antes da descida (Tigre p.71) */
      /* ⚠ só no trecho que serve SÓ esta coluna (a folha sem ramo a jusante): no meio da linha o registro fecharia as outras */
      var tb = filhos(n).length ? null : porNoBar[n];
      if (tb && d3(tb.p1, tb.p2) >= Lr + 2 * TOL + mNo) {
        var ub = { x: (tb.p1.x - tb.p2.x) / d3(tb.p1, tb.p2), y: (tb.p1.y - tb.p2.y) / d3(tb.p1, tb.p2), z: (tb.p1.z - tb.p2.z) / d3(tb.p1, tb.p2) }, k = mNo + Lr / 2;
        var rgb = { op: "acessorio", id: novoId("rg-coluna"), famId: RG_FAM, tipoId: tipoRg, trecho: tb.id, novoId: tb.id + "b", x: r4(tb.p2.x + ub.x * k), y: r4(tb.p2.y + ub.y * k), z: r4(tb.p2.z + ub.z * k), comprimento: Lr, bar: cx.id, barParte: "registro_coluna" };
        var gH = BIC() && BIC().giroPara ? BIC().giroPara({ x: -ub.x, y: 0, z: -ub.z }, { x: 0, y: 1, z: 0 }) : 0; if (gH) rgb.giro = gH;
        porNoBar[n] = null;   /* o trecho já foi dividido por este registro */
        ops.push(rgb); return;
      }
      pend("bar.registro_coluna", nome + ": sem espaço para o registro no início da coluna da espera " + l.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [tc.id]);
    });
    /* as esperas ligadas pelo A* 3D: ramal em tê na cadeia, só horizontal ou descendo, e a coluna final com o registro no início */
    arr(Pl.astar).forEach(function (ast) {
      var l = ast.l, rLq = raio(l.dnCol), tcA = null, ult = ast.pts.length - 1;
      for (var iq = 1; iq <= ult; iq++) {
        var pa = ast.pts[iq - 1], pb = ast.pts[iq], vert = Math.abs(pb.y - pa.y) > EPS;
        if (!vert) { ops.push(T("barrilete", "agua_fria", l.dnCol, pa, pb, { aplicacao: "reservacao" })); continue; }
        var ex = iq === ult ? { aplicacao: "prumada", barEspera: l.trecho } : { aplicacao: "prumada", barEspera: l.trecho, barDesvio: true };
        var tq = T("coluna", "agua_fria", l.dnCol, pa, pb, ex); ops.push(tq); if (iq === ult) tcA = tq;
      }
      res.ligadas++; res.esperasLigadas.push(l.trecho);
      res.decisoes.push({ id: "bar.astar_" + l.trecho, texto: nome + ": a espera " + l.trecho + " não tinha caminho reto nem desvio simples — o barrilete achou um caminho em 3D (" + (ast.pts.length - 1) + " trechos, " + ast.nos + " nós testados): sai de um tê da linha, corre na horizontal, DESCE onde precisa e chega ao prumo da espera, sempre sem subir (sem bolsa de ar, NBR 5626:2020 6.6.2), com 10 cm de esgoto/ventilação e abaixo da cobertura" });
      if (l.predio || !tcA) return;
      var yTa = tcA.p1.y, ycA = r4(yTa - mNo - Lr / 2), uAa = unit2(A.x - l.x, A.z - l.z) || { x: 1, z: 0 }, gVa = BIC() && BIC().giroPara ? BIC().giroPara({ x: 0, y: -1, z: 0 }, { x: uAa.x, y: 0, z: uAa.z }) : 0;
      if (ycA - Lr / 2 - TOL >= l.y + TOL) {
        var rgA = { op: "acessorio", id: novoId("rg-coluna"), famId: RG_FAM, tipoId: tipoRg, trecho: tcA.id, novoId: tcA.id + "b", x: l.x, y: ycA, z: l.z, comprimento: Lr, bar: cx.id, barParte: "registro_coluna" };
        if (gVa) rgA.giro = gVa;
        ops.push(rgA);
      } else pend("bar.registro_coluna", nome + ": sem espaço para o registro no início da coluna da espera " + l.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [tcA.id]);
    });
    if (!minima) teLista.forEach(function (sp) {
      var te = sp.teDesloc; if (res.esperasLigadas.indexOf(te.mae) < 0) { pend("bar.coluna", nome + ": a espera " + sp.trecho + " ligaria por tê na espera " + te.mae + ", que ficou fora do barrilete — desça à mão", [sp.trecho]); return; }
      ops.push(T("coluna", "agua_fria", Math.max(sp.dnCol, te.dn || 0), P3(sp.x, sp.y, sp.z), te.T, { aplicacao: "prumada", barEspera: sp.trecho, barTe: te.mae }));
      res.ligadas++; res.esperasLigadas.push(sp.trecho);
      res.decisoes.push({ id: "bar.te_desloc_" + sp.trecho, texto: nome + ": a espera " + sp.trecho + " liga por tê na espera vizinha " + te.mae + " (já levada pela parede do térreo), " + f2(te.L) + " m na horizontal, embutida na mesma parede e na mesma cota — um ramo, sem anel" });
    });
    if (!res.ligadas && !opc.satelite && !minima) return res;
    res.ok = !minima; res.minima = minima;
    res.decl = decl; res.dnSaida = dnSaida;
    /* a 2ª SAÍDA (coluna exclusiva da válvula de descarga) só tem o toco, o registro, a ventilação e a coluna dela: extravasor, limpeza,
       boia, respiro e o orçamento da caixa são da saída principal (que recebe o DN e o ângulo desta para o adaptador e o furo) */
    if (opc.secundaria) {
      res.dnSaida = dnSaida; res.novos = novos;
      res.decisoes.unshift({ id: "bar.saida2", texto: nome + ": saída DN " + dnSaida + " só para a(s) válvula(s) de descarga (" + res.ligadas + " coluna(s)), com registro de esfera e ventilação logo depois dele — a válvula pede DN grande e vazão alta de uma vez; na mesma saída do consumo ela engordava o barrilete inteiro (prática Tigre/Deca: coluna exclusiva da válvula). O consumo dos outros aparelhos sai pela saída principal." });
      return res;
    }

    /* ---------- 6) EXTRAVASOR e LIMPEZA (saídas livres) e a ALIMENTAÇÃO (boia) */
    var dnE = cx.E && num(cx.E.dn, 0) > 0 ? comercial(num(cx.E.dn, 0)) : dnPad;
    /* Tigre p.74: extravasor ≥ DN da entrada; limpeza ≥ DN da entrada. Regra RA (Rogério 27/10/2026): extravasor no mínimo DN 50.
       A limpeza acompanha o extravasor: o ladrão desce e entra na linha dela depois do registro — a linha nunca mais fina que o ladrão. */
    var dnX = Math.max(GEO_BAR.dnMinExtravasor, dnE), dnL = dnX;
    var rE = raio(dnE), rX = raio(dnX), rL2 = raio(dnL);
    var sep = null, Nn = NN();
    if (Nn) { try { var lin = (Nn.linhas("af2020.separacao_atmosferica") || []).filter(function (x) { return x.d_max_mm === "*" || num(x.d_max_mm, -1) >= dnE; }).sort(function (a, b) { return (a.d_max_mm === "*" ? Infinity : a.d_max_mm) - (b.d_max_mm === "*" ? Infinity : b.d_max_mm); })[0];
      if (lin) sep = lin.s_min_mm != null ? num(lin.s_min_mm, 0) / 1000 : num(lin.s_fator_d, 0) * dnE / 1000; } catch (eS) { sep = null; } }
    var ue = cx.E ? unit2(cx.E.x - cx.c.x, cx.E.z - cx.c.z) : null;
    var bb = contornoObra(Ap), dirs = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }];
    function longeDe(d, w) { return !w || d.x * w.x + d.z * w.z < Math.SQRT1_2; }
    function distFace(d) { if (!bb) return 0; return d.x > 0 ? bb.x1 - cx.c.x : (d.x < 0 ? cx.c.x - bb.x0 : (d.z > 0 ? bb.z1 - cx.c.z : cx.c.z - bb.z0)); }
    var u2 = opc.saida2 ? { x: u.x * Math.cos(opc.saida2.ang) + u.z * Math.sin(opc.saida2.ang), z: -u.x * Math.sin(opc.saida2.ang) + u.z * Math.cos(opc.saida2.ang) } : null;
    var cand = dirs.filter(function (d) { return longeDe(d, u) && longeDe(d, ue) && longeDe(d, u2); }).sort(function (d1, d2b) { return distFace(d1) - distFace(d2b); });
    if (!cand.length) cand = dirs.filter(function (d) { return longeDe(d, u); });
    /* o tubo nasce na FACE do volume da família (o corpo com a tampa): o furo e o adaptador ficam no corpo, o tubo não passa por dentro */
    var Rface = Math.max(cx.R, num(cx.av && cx.av.valores && cx.av.valores.Diametro, 0) / 2) + FOLGA_LIMITE * 3;   // hid:ok 3 mm além da face
    /* EXTRAVASOR E LADRÃO são os ÚNICOS tubos aparentes (27/10/2026, pedido do Rogério): a ponta sai pela face que NÃO é a fachada da rua (prefira
       fundos/lateral) e a água cai SOBRE um telhado/laje existente abaixo — nunca em queda livre no chão nem escorrendo em parede. Com telhado no
       modelo a direção sai desse critério (não só da menor distância à face): para cada direção procura-se, de perto para longe, o 1º ponto cuja
       vizinhança (a margem de pouso) está toda sobre um telhado que fica abaixo da ponta. A fachada da rua é o `ladoSaida` dos parâmetros (o
       mesmo da rede de esgoto) ou, sem ele, o lado de y menor do projeto (z maior). Sem telhado no modelo: o critério antigo (a face mais perto). */
    var LADO_RUA = { x1: { x: 1, z: 0 }, x0: { x: -1, z: 0 }, z1: { x: 0, z: 1 }, z0: { x: 0, z: -1 } }[par.ladoSaida] || { x: 0, z: 1 };   // hid:ok sem parâmetro: rua = y menor do projeto = z maior (z = −y)
    function daRua(d) { return d.x * LADO_RUA.x + d.z * LADO_RUA.z > Math.SQRT1_2; }
    function pouso(P2) {
      /* o telhado abaixo da ponta: o ponto e a vizinhança de margemPouso inteiros sobre águas de telhado cujo TOPO fica abaixo da ponta */
      var mg = GEO_BAR.margemPouso, pts = [[0, 0], [mg, 0], [-mg, 0], [0, mg], [0, -mg]], topoMax = -Infinity, id0 = null, i;
      for (i = 0; i < pts.length; i++) {
        var tq = H.telhadoAbaixoDe ? H.telhadoAbaixoDe(TEL, P2.x + pts[i][0], P2.z + pts[i][1]) : null;
        if (!tq) return null;
        if (tq.topo > topoMax) topoMax = tq.topo;
        if (i === 0) id0 = tq.id;
      }
      return topoMax < P2.y - FOLGA_LIMITE ? { id: id0, topo: topoMax } : null;
    }
    /* 22/12/2026: a saída livre não passa por cima da PONTA de outro tubo (o toco da saída/2ª saída nasce na face da caixa): o conflito() trata a
       ponta no meio do segmento como tê ("ligado") e deixava a limpeza correr sobre a saída — a saída ficava sem ligação e o Traçar era recusado */
    function cruzaPonta(a, b, r, ign) {
      var todos = existentes.concat(novos);
      for (var i = 0; i < todos.length; i++) {
        var Tq = todos[i]; if (Tq.volume || (ign && ign(Tq))) continue;
        for (var k = 0; k < 2; k++) { var q = k ? Tq.b : Tq.a; if (d3(q, a) > TOL && d3(q, b) > TOL && segSeg(q, q, a, b) < r + num(Tq.r, 0)) return true; }
      }
      return false;
    }
    /* ⚠ A SAÍDA LIVRE NÃO TERMINA EM CIMA DE OUTRO TUBO (28/12/2026, bancada de 2 cubas): a ponta do dreno da limpeza caiu a 1 cm do barrilete de consumo, o conflito() leu
       "ligado" (ponta em tubo = tê) e a água de lavar a caixa ficava ligada na água limpa, numa cruzeta. Ponta de saída livre em cima de tubo é sempre conflito */
    function pontaEmTubo(b, r, ign) {
      return existentes.concat(novos).some(function (Tq) { return !Tq.volume && !(ign && ign(Tq)) && segSeg(b, b, Tq.a, Tq.b) < r + num(Tq.r, 0); });
    }
    function conflitoLivre(a, b, r, ign) { return conflito(a, b, r, ign, true) || cruzaPonta(a, b, r, ign) || pontaEmTubo(b, r, ign); }
    function saidaLivre(parte, y0s, r, dn, rotulo, decl1, minLh) {
      var escolha = null;
      var dirsT = TEL.length ? dirs0() : cand;
      /* B3 (06/11/2026): com a espera no prumo do ponto a 2ª saída muda de lado e tirava a fachada da rua das direções (longeDe u2): o telhado
         só dessa face ficava sem receber a limpeza. As direções de perto do tubo da 2ª saída/entrada entram DEPOIS, só se as outras não acham
         telhado (o conflito() abaixo ainda barra o que esbarra no tubo) — antes escolhe-se como sempre. */
      var restoT = TEL.length ? dirs.filter(function (d) { return dirsT.indexOf(d) < 0 && longeDe(d, u); }) : [];
      for (var pass = 0; pass < 2; pass++) {
      if (pass === 1) { if (escolha || !restoT.length) break; dirsT = restoT; }
      for (var ic = 0; ic < dirsT.length; ic++) {
        /* o tubo inteiro (com o raio) fora do volume: o critério de projetista (interferencia.louca) mede o tubo, não o eixo */
        var d = dirsT[ic], Rf = Rface + r, Pc = P3(cx.c.x + d.x * Rf, y0s, cx.c.z + d.z * Rf), Lh0 = Math.max(GEO_BAR.saidaLivre, distFace(d) - Rf + GEO_BAR.saidaLivre);
        if (!TEL.length) {
          /* 28/12/2026: com a fachada a poucos centímetros a linha da limpeza ficava curta demais para o tê do extravasor, e ele saía sozinho por outro lado (na bancada de prova,
             pingando em cima do barrilete). Primeiro o comprimento em que o tê cabe (minLh); só se esbarrar, o de sempre */
          [Math.max(Lh0, num(minLh, 0)), Lh0].forEach(function (LhR) {
            if (escolha) return;
            var P1 = P3(Pc.x + d.x * LhR, y0s - decl1 * LhR, Pc.z + d.z * LhR), P2 = P3(P1.x, P1.y - GEO_BAR.quedaLivre, P1.z);
            if (conflitoLivre(Pc, P1, r, ignCaixa) || conflito(P1, P2, r, null, true)) return;
            escolha = { d: d, Pc: Pc, P1: P1, P2: P2, tel: null };
          });
          if (escolha) break;
          continue;
        }
        /* com telhado: de perto para longe, a 1ª ponta que pousa sobre um telhado — em linha reta pela direção `d` ou, se a reta esbarra na saída
           do barrilete/ventilação, em "L": um trecho curto para o lado (afasta do tubo) e depois a direção `d2` perpendicular */
        var ramos = [{ M: null, dF: d }];
        [{ x: -d.z, z: d.x }, { x: d.z, z: -d.x }].forEach(function (d2) { ramos.push({ M: P3(Pc.x + d.x * GEO_BAR.afastaL, y0s - decl1 * GEO_BAR.afastaL, Pc.z + d.z * GEO_BAR.afastaL), dF: d2 }); });
        ramos.forEach(function (rm) {
          var base = rm.M || Pc, dF = rm.dF, desc0 = rm.M ? decl1 * GEO_BAR.afastaL : 0;
          for (var Lh = rm.M ? GEO_BAR.saidaLivre : Math.max(GEO_BAR.saidaLivre, minLh || 0); Lh <= GEO_BAR.alcanceDescarga + EPS; Lh += GEO_BAR.passoDescarga) {
            var Q1 = P3(base.x + dF.x * Lh, y0s - desc0 - decl1 * Lh, base.z + dF.z * Lh), Q2 = P3(Q1.x, Q1.y - GEO_BAR.quedaLivre, Q1.z), pz = pouso(Q2);
            if (!pz) continue;
            var cfD = (rm.M ? conflitoLivre(Pc, rm.M, r, ignCaixa) : false) || conflitoLivre(rm.M || Pc, Q1, r, rm.M ? null : ignCaixa) || conflito(Q1, Q2, r, null, true);
            if (cfD) break;   /* esbarrou antes de chegar a um telhado: este ramo não serve */
            var cd = { d: d, dF: dF, Pc: Pc, M: rm.M, P1: Q1, P2: Q2, tel: pz, rua: daRua(dF), L: Lh + (rm.M ? GEO_BAR.afastaL : 0) };
            if (!escolha || (escolha.rua && !cd.rua) || (escolha.rua === cd.rua && cd.L < escolha.L - EPS)) escolha = cd;
            break;
          }
        });
      }
      }
      if (!TEL.length && !escolha) {
        /* ⚠ SEM CAMINHO RETO ATÉ A FACHADA (27/12/2026, casa popular): uma ventilação a 7 cm da linha tirava o único caminho da limpeza, e a caixa d'água ficava sem dreno. Sai pelo lado
           livre da caixa e vira uma vez, para a fachada mais perto */
        dirsT.forEach(function (d3v) {
          var RfL = Rface + r, PcL = P3(cx.c.x + d3v.x * RfL, y0s, cx.c.z + d3v.z * RfL);
          [0.35, GEO_BAR.afastaL, 1.2].forEach(function (af) {   // hid:ok três afastamentos da caixa antes da curva (o joelho e o registro cabem no menor)
            var ML = P3(PcL.x + d3v.x * af, y0s - decl1 * af, PcL.z + d3v.z * af);
            [{ x: -d3v.z, z: d3v.x }, { x: d3v.z, z: -d3v.x }].forEach(function (dL) {
              var LhL = Math.max(GEO_BAR.saidaLivre, distFace(dL) + GEO_BAR.saidaLivre), F1 = P3(ML.x + dL.x * LhL, ML.y - decl1 * LhL, ML.z + dL.z * LhL), F2 = P3(F1.x, F1.y - GEO_BAR.quedaLivre, F1.z);
              if ((escolha && af + LhL >= escolha.L - EPS) || conflitoLivre(PcL, ML, r, ignCaixa) || conflitoLivre(ML, F1, r, null) || conflito(F1, F2, r, null, true)) return;
              escolha = { d: d3v, dF: dL, Pc: PcL, M: ML, P1: F1, P2: F2, tel: null, L: af + LhL };
            });
          });
        });
      }
      if (TEL.length && !escolha) {
        /* nenhum telhado abaixo em nenhuma direção: a saída livre de sempre (a face mais perto) e a pendência diz */
        for (var ic2 = 0; ic2 < cand.length && !escolha; ic2++) {
          var d2c = cand[ic2], Rf2 = Rface + r, Pc2 = P3(cx.c.x + d2c.x * Rf2, y0s, cx.c.z + d2c.z * Rf2), Lh2 = Math.max(GEO_BAR.saidaLivre, distFace(d2c) - Rf2 + GEO_BAR.saidaLivre);
          var R1 = P3(Pc2.x + d2c.x * Lh2, y0s - decl1 * Lh2, Pc2.z + d2c.z * Lh2), R2 = P3(R1.x, R1.y - GEO_BAR.quedaLivre, R1.z);
          if (!(conflitoLivre(Pc2, R1, r, ignCaixa) || conflito(R1, R2, r, null, true))) escolha = { d: d2c, dF: d2c, Pc: Pc2, M: null, P1: R1, P2: R2, tel: null, semTelhado: true };
        }
      }
      if (!escolha) return null;
      var pFim1 = escolha.M || escolha.P1;
      var t1 = T(parte, "agua_fria", dn, escolha.Pc, pFim1, { aplicacao: "reservacao", continua: "p1", saidaLivre: rotulo }), t2 = T(parte, "agua_fria", dn, escolha.P1, escolha.P2, { aplicacao: "reservacao", continua: "p2", saidaLivre: rotulo });
      var tm = escolha.M ? T(parte, "agua_fria", dn, escolha.M, escolha.P1, { aplicacao: "reservacao" }) : null;
      novos.push({ a: escolha.Pc, b: pFim1, r: r, sistema: "agua_fria", id: t1.id }); novos.push({ a: escolha.P1, b: escolha.P2, r: r, sistema: "agua_fria", id: t2.id });
      if (tm) novos.push({ a: escolha.M, b: escolha.P1, r: r, sistema: "agua_fria", id: tm.id });
      return { t1: t1, tm: tm, t2: t2, d: escolha.d, fim: escolha.P2, telhado: escolha.tel, daRua: !!escolha.rua, semTelhado: !!escolha.semTelhado };
    }
    /* 22/12/2026: nunca na direção da SAÍDA de consumo (u): a linha da limpeza corria por cima do toco da saída (a ponta dele no meio da limpeza
       passava por "tê" no conflito()) e a saída da caixa ficava sem ligação — o Traçar era recusado (água fria sem caixa) */
    function dirs0() { return dirs.filter(function (d) { return longeDe(d, u) && longeDe(d, ue) && longeDe(d, u2); }); }
    var yX = cx.E && sep != null ? r4(cx.E.y - sep - rE - rX) : r4(cx.yb + cx.H * 0.8);   // hid:ok sem a entrada/a tabela: 80 % da altura (com a pendência abaixo)
    if (!cx.E || sep == null) pend("bar.extravasor_cota", nome + ": a cota do extravasor saiu de 80 % da altura (sem o ponto de entrada da família ou sem a Tabela 1 da separação atmosférica, NBR 5626:2020 6.15) — confira com o fabricante", [cx.id]);
    /* N23 (26/10/2026, referências Fortlev/Tigre do Rogério): o EXTRAVASOR (ladrão) sai pelo mesmo lado da limpeza, desce e entra num tê
       da linha da limpeza DEPOIS do registro dela — uma saída livre só, como se executa. Depois do registro: fechar a limpeza nunca
       bloqueia o ladrão. Sem lugar para o tê (limpeza curta, tubo no caminho): o extravasor sai sozinho, como antes. */
    /* o tê do extravasor na limpeza (depois do registro) fica a pelo menos tocoMin do cotovelo da ponta livre: sem toco curto entre o tê e o joelho */
    var minLhLimpeza = (GEO_BAR.folgaCorpo + Lr / 2) + Lr / 2 + mNo + rX + GEO_BAR.folgaCorpo + GEO_BAR.tocoMin;
    var yL = r4(cx.yb + Math.max(rL2 + APOIO, cotaFuro(dnL))), Lp = saidaLivre("limpeza", yL, rL2, dnL, "limpeza da caixa " + cx.id, 0, minLhLimpeza);
    var kRegL = Lp ? Math.min(GEO_BAR.folgaCorpo + Lr / 2, d3(Lp.t1.p1, Lp.t1.p2) / 2) : 0;
    function ladraoNaLimpeza() {
      if (!Lp || Lp.d == null) return null;
      var d = Lp.d, kJ = kRegL + Lr / 2 + mNo + rX + GEO_BAR.folgaCorpo, Lt = d3(Lp.t1.p1, Lp.t1.p2);
      if (kJ > Lt - mNo - rL2 || Lt - kJ < GEO_BAR.tocoMin - EPS) return null;   /* sem lugar para o tê, ou o resto até o cotovelo viraria toco */
      var Q = P3(Lp.t1.p1.x + d.x * kJ, Lp.t1.p1.y, Lp.t1.p1.z + d.z * kJ), Rf = Rface + rX;
      var X0 = P3(cx.c.x + d.x * Rf, yX, cx.c.z + d.z * Rf), Lh = d2(X0, Q), X1 = P3(Q.x, r4(yX - decl * Lh), Q.z);
      if (X1.y - Q.y < mNo + rX + rL2 || Lh < mNo) return null;
      if (conflito(X0, X1, rX, ignCaixa, true) || conflito(X1, Q, rX, function (Tq) { return Tq.id === Lp.t1.id; }, true)) return null;
      /* o tê: a linha da limpeza vira dois trechos no ponto Q (o registro fica no primeiro) */
      var p2v = Lp.t1.p2, t1b = T("limpeza", "agua_fria", dnL, Q, p2v, { aplicacao: "reservacao" });
      Lp.t1.p2 = Q; Lp.t1b = t1b;
      novos.forEach(function (nv) { if (nv.id === Lp.t1.id) nv.b = Q; });
      novos.push({ a: Q, b: p2v, r: rL2, sistema: "agua_fria", id: t1b.id });
      var x1 = T("extravasor", "agua_fria", dnX, X0, X1, { aplicacao: "reservacao", continua: "p1", saidaLivre: "extravasor da caixa " + cx.id + " (entra na limpeza)" }), x2 = T("extravasor", "agua_fria", dnX, X1, Q, { aplicacao: "reservacao" });
      novos.push({ a: X0, b: X1, r: rX, sistema: "agua_fria", id: x1.id }); novos.push({ a: X1, b: Q, r: rX, sistema: "agua_fria", id: x2.id });
      Lp.t2.saidaLivre = "limpeza e extravasor da caixa " + cx.id;
      return { t1: x1, t2: x2, d: d, fim: Lp.fim, junto: true };
    }
    var X = ladraoNaLimpeza() || saidaLivre("extravasor", yX, rX, dnX, "extravasor da caixa " + cx.id, decl);
    if (X) { ops.push(X.t1); if (X.tm) ops.push(X.tm); ops.push(X.t2); }
    else pend("bar.extravasor", nome + ": o extravasor não acha saída livre para fora da edificação (tubo ou equipamento no caminho) — lance à mão (DN ≥ " + dnX + ", saída visível; Tigre p.74/79)", [cx.id]);
    if (Lp) {
      ops.push(Lp.t1); if (Lp.t1b) ops.push(Lp.t1b); if (Lp.tm) ops.push(Lp.tm); ops.push(Lp.t2);
      var kL = kRegL, dL = Lp.d;   /* medido antes do tê do extravasor (a linha inteira da limpeza) */
      var rgL = { op: "acessorio", id: novoId("rg-limpeza"), famId: RG_FAM, tipoId: tipoRg, trecho: Lp.t1.id, novoId: Lp.t1.id + "b", x: r4(Lp.t1.p1.x + dL.x * kL), y: Lp.t1.p1.y, z: r4(Lp.t1.p1.z + dL.z * kL), comprimento: Lr, bar: cx.id, barParte: "registro_limpeza" };
      var gL = BIC() && BIC().giroPara ? BIC().giroPara({ x: dL.x, y: 0, z: dL.z }, { x: 0, y: 1, z: 0 }) : 0; if (gL) rgL.giro = gL;
      ops.push(rgL);
    } else pend("bar.limpeza", nome + ": a limpeza não acha saída livre (tubo ou equipamento no caminho junto da base) — lance à mão com registro perto da saída (NBR 5626:2020 6.5.9.1)", [cx.id]);
    /* 27/10/2026: DN do extravasor/limpeza = o maior entre o mínimo RA (DN 50, decisão do Rogério) e o da entrada. Só quando a entrada já é
       ≥ o mínimo o ladrão fica IGUAL à entrada — aí a pendência pede conferir a vazão (o HidNormas não tem regra de dimensionamento) */
    if (X || Lp) {
      if (dnX > dnE) res.decisoes.push({ id: "bar.extravasor_dn", texto: nome + ": extravasor" + (Lp ? " e limpeza" : "") + " DN " + dnX + " (mínimo RA; maior que a entrada DN " + dnE + ": o ladrão escoa mais do que a boia deixa entrar)" });
      else pend("bar.extravasor_dn", nome + ": extravasor" + (Lp ? " e limpeza" : "") + " DN " + dnX + " = DN da entrada — confira que o extravasor escoa a vazão da boia (prática Tigre p.74: extravasor ≥ entrada)", [cx.id]);
    }
    /* 27/10/2026: com telhado no modelo a ponta pousa SOBRE a cobertura (decisão); sem telhado abaixo em nenhuma face, a pendência diz */
    var pouso = X && X.telhado ? X : (Lp && Lp.telhado ? Lp : null), semTel = TEL.length && ((X && X.semTelhado) || (Lp && Lp.semTelhado));
    if (pouso && !semTel) res.decisoes.push({ id: "bar.descarga_telhado", texto: nome + ": extravasor e limpeza (os ÚNICOS tubos aparentes) saem pelo lado " + (pouso.daRua ? "da rua (nenhuma outra face tem telhado abaixo)" : "que não é a fachada da rua") + " e a ponta cai SOBRE a cobertura " + pouso.telhado.id + " (topo a " + f2(pouso.telhado.topo) + " m, a ponta a " + f2(pouso.fim.y) + " m) — nunca em queda livre no chão nem escorrendo em parede. Fachada da rua: " + (par.ladoSaida ? "lado " + par.ladoSaida + " (parâmetro)" : "o lado de y menor do projeto (premissa: informe o lado da rua nos parâmetros)") + "." });
    if (semTel) pend("bar.descarga_sem_telhado", nome + ": extravasor sem telhado abaixo — conferir. Nenhuma face tem cobertura ou laje abaixo da ponta para receber a água: ela cairia no chão ou escorreria na parede. Ponha a descarga sobre um telhado (ou acrescente a calha/laje) — a ponta saiu em " + f2((X || Lp).fim.x) + "; " + f2((X || Lp).fim.y) + "; " + f2((X || Lp).fim.z), [cx.id]);
    /* 16/11/2026 (pedido do Rogério): extravasor e limpeza vão à SAÍDA VISÍVEL mais próxima FORA da edificação — a parede externa mais perto (a face do
       contorno das paredes, a ponta livre 30 cm além) — e o aviso "destino a definir" só fica quando NÃO há parede externa no modelo para dizer onde é fora */
    if ((X || Lp) && !(pouso && !semTel) && Ap.paredes.length) res.decisoes.push({ id: "bar.descarga_parede", texto: nome + ": extravasor e limpeza saem pela parede externa mais próxima e terminam em ponta LIVRE e VISÍVEL " + f2(GEO_BAR.saidaLivre) + " m fora da face" + (X && X.junto ? " (o extravasor entra na linha da limpeza depois do registro dela)" : "") + (X && !X.junto ? " (extravasor em " + f2(X.fim.x) + "; " + f2(X.fim.y) + "; " + f2(X.fim.z) + ")" : "") + (Lp ? " (limpeza em " + f2(Lp.fim.x) + "; " + f2(Lp.fim.y) + "; " + f2(Lp.fim.z) + ")" : "") + " — a água cai à vista, nunca em calha, ralo, caixa de areia, condutor pluvial ou rede de esgoto (Tigre, Manual Técnico 2025, p.74 e p.79)" });
    else if ((X || Lp) && !(pouso && !semTel)) pend("bar.descarga", nome + ": descarga em local visível — destino a definir. Extravasor e limpeza terminam em saída LIVRE e VISÍVEL fora da edificação" + (X && X.junto ? " (o extravasor entra na linha da limpeza depois do registro dela)" : "") + (X && !X.junto ? " (extravasor em " + f2(X.fim.x) + "; " + f2(X.fim.y) + "; " + f2(X.fim.z) + ")" : "") + (Lp ? " (limpeza em " + f2(Lp.fim.x) + "; " + f2(Lp.fim.y) + "; " + f2(Lp.fim.z) + ")" : "") + " — o destino não está no modelo: confira a passagem pelo telhado/oitão e que a água caia à vista, nunca em calha, ralo, caixa de areia, condutor pluvial ou rede de esgoto (Tigre, Manual Técnico 2025, p.74 e p.79)",
      [X && !X.junto ? X.t2.id : null, Lp ? Lp.t2.id : null].filter(Boolean));
    /* ALIMENTAÇÃO: o toco da entrada (registro) e a espera do alimentador predial */
    var opsAl = [];
    if (cx.E) {
      var E0 = P3(cx.E.x, cx.E.y, cx.E.z), ve = ue || { x: -u.x, z: -u.z }, E1, supE, yE2, E2, entradaPorCima = false, cE1 = null, cE2 = null, giroEntrada = 0;
      /* 17/11/2026 (caso real 17/11, CX-1 sem boia: o toco radial da entrada batia na ventilação da outra caixa, 1,7 m ao lado). A alimentação NUNCA fica "à mão" se houver
         caminho: tenta, em ordem, (1) o toco radial com a descida (como sempre), (2) o mesmo toco com a SUBIDA (a boia entra por cima), (3) o toco a 45° para cada lado (o
         lado livre) com descida e subida. O toco oblíquo sai do corpo da caixa (folga conferida contra o cilindro). Fica com a 1ª que fecha; sem nenhuma, a pendência nomeia o tubo. */
      /* ordem: (1) toco radial com a descida (como sempre); (2) o toco a 45° de cada lado, também com a DESCIDA; só depois (3) a SUBIDA por cima da boia (radial, depois a 45°) —
         subir deixa um ponto alto na rede (ar preso), por isso é o último recurso e fica dito na decisão */
      var tentaE = [[0, false], [Math.PI / 4, false], [-Math.PI / 4, false], [0, true], [Math.PI / 4, true], [-Math.PI / 4, true]], primeiroConf = null;
      for (var ie = 0; ie < tentaE.length; ie++) {
        var gA = tentaE[ie][0], subir = tentaE[ie][1], vd = gA === 0 ? ve : { x: ve.x * Math.cos(gA) - ve.z * Math.sin(gA), z: ve.x * Math.sin(gA) + ve.z * Math.cos(gA) }, lenT = gA === 0 ? GEO_BAR.tocoEntrada : GEO_BAR.tocoEntradaObliquo;
        var E1c = P3(E0.x + vd.x * lenT, E0.y, E0.z + vd.z * lenT);
        if (gA !== 0) {   /* o toco oblíquo não pode raspar o corpo da caixa: a distância ao eixo, menos o raio da caixa e do tubo, com folga */
          var rasp = false; for (var tt = 0.05; tt <= lenT + 1e-9; tt += 0.05) { var dxE = E0.x + vd.x * tt - cx.c.x, dzE = E0.z + vd.z * tt - cx.c.z; if (Math.sqrt(dxE * dxE + dzE * dzE) - Rface - rE < FOLGA_LIMITE * 3) rasp = true; }
          if (rasp) continue;
        }
        /* o toco oblíquo e a subida conferem também o TELHADO/LAJE (o tubo horizontal fica abaixo da face de baixo, o vertical não atravessa); o radial/descida seguem como sempre */
        var c1 = conflito(E1c, E0, rE, ignCaixa, gA === 0 && !subir), E2c, c2 = null;
        if (!subir) {
          var supEc = suporte(Ap, E1c, E1c, rE, E0.y), yE2c = r4(Math.max(E0.y - GEO_BAR.descidaEntrada, supEc > -Infinity ? supEc + rE + APOIO : -Infinity));
          E2c = P3(E1c.x, yE2c, E1c.z); if (!c1 && E1c.y - E2c.y >= TOL) c2 = conflito(E2c, E1c, rE, null, gA === 0);
        } else {
          E2c = P3(E1c.x, r4(E0.y + GEO_BAR.descidaEntrada), E1c.z); if (!c1) c2 = conflito(E2c, E1c, rE, null, false);
        }
        if (!primeiroConf) primeiroConf = { c1: c1, c2: c2 };
        if (!c1 && !c2) { E1 = E1c; supE = supEc; yE2 = E2c.y; E2 = E2c; entradaPorCima = subir; ve = vd; giroEntrada = gA; cE1 = null; cE2 = null; break; }
      }
      if (!E1) { cE1 = primeiroConf && primeiroConf.c1; cE2 = primeiroConf && primeiroConf.c2; }
      if (!cE1 && !cE2) {
        /* CAIXAS INTERLIGADAS: o alimentador predial chega numa ESPERA ÚNICA (a da principal) e se divide para as boias — a entrada do satélite
           (com o registro dela) desce e vai até a espera da principal, na cota dela, em ortogonal; sem caminho, a espera do satélite fica livre */
        var uniao = null, Ep = opc.satelite && opc.satelite.alim ? opc.satelite.alim : null;
        if (Ep && Ep.y <= E2.y + TOL) {
          var pts = [E2];
          [P3(E2.x, Ep.y, E2.z), P3(Ep.x, Ep.y, E2.z), P3(Ep.x, Ep.y, Ep.z)].forEach(function (q) { if (d3(pts[pts.length - 1], q) > TOL) pts.push(q); });
          var legs = [], livre = pts.length > 1;
          for (var iq = 1; iq < pts.length && livre; iq++) { if (conflito(pts[iq - 1], pts[iq], rE, null, true)) livre = false; else legs.push([pts[iq - 1], pts[iq]]); }
          if (livre && legs.length) uniao = legs;
        }
        if (Math.abs(E1.y - E2.y) >= TOL) { opsAl.push(T("alimentacao", "agua_fria", dnE, E2, E1, uniao ? { aplicacao: "reservacao" } : { aplicacao: "reservacao", continua: "p1", saidaLivre: "alimentação da caixa " + cx.id + " (o alimentador predial chega aqui)" })); }
        var tE = T("alimentacao", "agua_fria", dnE, E1, E0, { aplicacao: "reservacao" });
        if (Math.abs(E1.y - E2.y) < TOL && !uniao) { tE.continua = "p1"; tE.saidaLivre = "alimentação da caixa " + cx.id + " (o alimentador predial chega aqui)"; }
        if (uniao) {
          /* B2b (06/11/2026, Casa 487): o caminho do satélite é desenhado NO SENTIDO DA ÁGUA — da espera única (Ep) para a boia dele — e a espera
             única ganha o TOCO do alimentador predial (a 3ª boca do tê, "continua"). Antes as pernas saíam da boia para a espera (p1 a jusante:
             AF_CONTRA_FLUXO) e a espera virava um joelho de 2 tubos, sem ponta aberta: a rede da alimentação ficava sem a fonte (o auditor só a
             achava pelo atalho falso "boia → saída" por dentro da caixa) */
          for (var iu = uniao.length - 1; iu >= 0; iu--) { var lg = uniao[iu], tu = T("alimentacao", "agua_fria", dnE, lg[1], lg[0], { aplicacao: "reservacao" }); opsAl.push(tu); novos.push({ a: lg[1], b: lg[0], r: rE, sistema: "agua_fria", id: tu.id }); }
          var lgU = uniao[uniao.length - 1], uU = { x: lgU[1].x - lgU[0].x, y: lgU[1].y - lgU[0].y, z: lgU[1].z - lgU[0].z }, LU = Math.sqrt(uU.x * uU.x + uU.y * uU.y + uU.z * uU.z) || 1, dTo = GEO_BAR.tocoEntrada;
          var cTo = [P3(Ep.x + uU.x / LU * dTo, Ep.y + uU.y / LU * dTo, Ep.z + uU.z / LU * dTo), P3(Ep.x, Ep.y - dTo, Ep.z)].filter(function (q) { return !conflito(q, Ep, rE, null, true); })[0];
          if (cTo) { var tTo = T("alimentacao", "agua_fria", dnE, cTo, P3(Ep.x, Ep.y, Ep.z), { aplicacao: "reservacao", continua: "p1", saidaLivre: "alimentação das caixas interligadas (o alimentador predial chega aqui)" }); opsAl.push(tTo); novos.push({ a: cTo, b: Ep, r: rE, sistema: "agua_fria", id: tTo.id }); res.alimUnida = P3(Ep.x, Ep.y, Ep.z); }
          else aviso(nome + ": sem lugar para o toco do alimentador predial na espera única (" + f2(Ep.x) + "; " + f2(Ep.y) + "; " + f2(Ep.z) + ") — ligue o alimentador à mão no tê", [cx.id]);
          res.decisoes.push({ id: "bar.alimentacao_unica", texto: nome + ": a entrada da boia (com o registro dela) vai até a espera única do alimentador predial da caixa " + opc.satelite.primaria.id + " (" + f2(Ep.x) + "; " + f2(Ep.y) + "; " + f2(Ep.z) + "): o alimentador chega num ponto só e se divide para as boias." });
        } else if (Ep) aviso(nome + ": a entrada da boia não achou caminho até a espera única do alimentador (caixa " + opc.satelite.primaria.id + ") — a espera dela ficou livre: ligue o alimentador à mão a um tê com a espera da outra caixa", [cx.id]);
        if (!opc.satelite) res.alimE2 = Math.abs(E1.y - E2.y) >= TOL ? E2 : E1;
        if (giroEntrada) res.decisoes.push({ id: "bar.alimentacao_obliqua", texto: nome + ": o toco radial da entrada (boia) esbarrava num tubo ao lado — o toco sai a 45° para o lado livre (" + f2(GEO_BAR.tocoEntradaObliquo) + " m) e segue para o alimentador." });
        if (entradaPorCima) res.decisoes.push({ id: "bar.alimentacao_por_cima", texto: nome + ": a descida do alimentador esbarrava num tubo ao lado — a alimentação chega à torneira de boia POR CIMA (sobe " + f2(GEO_BAR.descidaEntrada) + " m do toco da entrada, a " + f2(E2.y) + " m); ligue o alimentador predial à espera. PONTO ALTO: ventosa (ou alimentador vindo por cima) — a subida deixa ar preso no trecho." });
        opsAl.push(tE);
        var gE = BIC() && BIC().giroPara ? BIC().giroPara({ x: -ve.x, y: 0, z: -ve.z }, { x: 0, y: 1, z: 0 }) : 0;
        var rgE = { op: "acessorio", id: novoId("rg-alimentacao"), famId: RG_FAM, tipoId: tipoRg, trecho: tE.id, novoId: tE.id + "b", x: r4((E0.x + E1.x) / 2), y: E0.y, z: r4((E0.z + E1.z) / 2), comprimento: Lr, bar: cx.id, barParte: "registro_alimentacao" };
        if (gE) rgE.giro = gE;
        opsAl.push(rgE);
        opsAl.forEach(function (o) { ops.push(o); });
        var hidros = arr(estado.familias).filter(function (f) { return /hidrometro|cavalete/i.test(String(f.famId)); });
        if (!uniao) pend("bar.alimentacao", nome + ": o alimentador predial " + (hidros.length ? "do " + hidros.map(function (f) { return f.id; }).join(", ") + " " : "") + "até a espera da boia (" + f2(E2.x) + "; " + f2(E2.y) + "; " + f2(E2.z) + ") não é traçado sozinho nesta versão — ligue o ramal predial/hidrômetro à espera; DN " + dnE + " a conferir pela reposição do consumo diário (NBR 5626:2020 6.7.2)", [opsAl[0].id, cx.id].concat(hidros.map(function (f) { return f.id; })));
      } else pend("bar.alimentacao", nome + ": a entrada (boia) esbarra em " + (cE1 || cE2).com + " ao sair — ligue o alimentador à mão", [cx.id, (cE1 || cE2).com]);
    } else pend("bar.alimentacao", nome + ": a família não tem o ponto de entrada (boia) — use a família hid-caixa-dagua do catálogo", [cx.id]);

    /* ---------- 7) BOILER alimentado pela caixa: o RESPIRO (manual do fabricante) */
    var HAQ = dep("HidAQTraco", "./hidaqtraco.js"), aqs = [];
    try { aqs = HAQ && HAQ.aquecedores ? HAQ.aquecedores(estado, avaliarFam) : []; } catch (eA) { aqs = []; }
    var nivelMax = X ? X.t1.p1.y + rX : cx.yt;   /* o transbordamento: a geratriz de cima do extravasor (sem ele, o topo da caixa) */
    aqs.forEach(function (Aq) {
      var hid = String(Aq.f.id); if (!(Aq.acumulacao || /boiler|acumula/.test(String(Aq.f.famId)))) return;
      if (!folhas.some(function (l) { return l.aq === hid; })) return;   /* o boiler não é desta caixa (ou a espera dele não ligou) */
      var sai = opsAch.filter(function (o) { return o && o.op === "trecho" && String(o.aq) === hid && o.sistema === "agua_quente" && (o.aqParte === "saida" || o.aqParte === "distribuicao"); });
      if (!sai.length) { pend("bar.respiro", "Respiro do " + Aq.nome + " " + hid + ": a água quente dele não está traçada — trace (Traçar automaticamente) e monte de novo", [hid]); return; }
      var topo = null; sai.forEach(function (o) { [o.p1, o.p2].forEach(function (p) { if (!topo || p.y > topo.p.y + EPS) topo = { p: p, o: o }; }); });
      var R0 = respiroDoCatalogo(Aq.valores ? { valores: Aq.valores } : avaliar(avaliarFam, Aq.f)), acima = R0.valor, fonteR = R0.valor != null ? "manual do " + (R0.fabricante || "fabricante") + " (catálogo): " + R0.texto : null;
      if (acima == null) { var Rr = respiroReserva(); if (Rr) { acima = Rr.valor; fonteR = "o manual do modelo não dá a altura: usada a do " + Rr.fabricante + " (" + Rr.texto + ") — conferir"; pend("bar.respiro_fonte", "Respiro do " + Aq.nome + " " + hid + ": a altura acima do nível máximo da caixa não está no manual do modelo — usada a de outro fabricante (" + Rr.fabricante + ", " + f2(Rr.valor) + " m): confira", [hid]); } }
      if (acima == null) { pend("bar.respiro", "Respiro do " + Aq.nome + " " + hid + ": sem a altura do manual do fabricante (nenhum catálogo traz) — lance à mão acima do nível máximo da caixa", [hid]); return; }
      var pR1 = P3(topo.p.x, topo.p.y, topo.p.z), pR2 = P3(topo.p.x, nivelMax + acima, topo.p.z), rR = raio(topo.o.dn);
      if (pR2.y <= pR1.y + mNo) { aviso("Respiro do " + Aq.nome + " " + hid + ": o ponto mais alto da água quente já está acima do nível máximo da caixa + " + f2(acima) + " m — o respiro não é necessário pela regra do manual", [hid]); return; }
      var cR = conflito(pR1, pR2, rR, function (Tq) { return Tq.id === String(topo.o.id); });
      /* N23 (26/10/2026): a subida esbarrou — tenta os OUTROS nós na mesma cota mais alta da água quente (o respiro sai de qualquer
         um deles; com a 2ª saída da válvula o barrilete principal pode passar por cima do primeiro) */
      if (cR) sai.forEach(function (o) { [o.p1, o.p2].forEach(function (p) { if (!cR || Math.abs(p.y - topo.p.y) > EPS || (Math.abs(p.x - pR1.x) < EPS && Math.abs(p.z - pR1.z) < EPS)) return;
        var q1 = P3(p.x, p.y, p.z), q2 = P3(p.x, pR2.y, p.z), c2 = conflito(q1, q2, raio(o.dn), function (Tq) { return Tq.id === String(o.id); });
        if (!c2) { cR = null; pR1 = q1; pR2 = q2; rR = raio(o.dn); topo = { p: p, o: o }; } }); });
      if (cR) { pend("bar.respiro", "Respiro do " + Aq.nome + " " + hid + ": a subida esbarra em " + cR.com + " — lance à mão do ponto mais alto da água quente até " + f2(pR2.y) + " m", [hid, cR.com]); return; }
      var tr = T("respiro", "agua_quente", topo.o.dn, pR1, pR2, { material: topo.o.material, aplicacao: "reservacao", continua: "p2", isolamento: true, saidaLivre: "respiro do " + Aq.nome + " " + hid });
      ops.push(tr); novos.push({ a: pR1, b: pR2, r: rR, sistema: "agua_quente", id: tr.id });
      res.respiros.push(hid);
      res.decisoes.push({ id: "bar.respiro", texto: "Respiro do " + Aq.nome + " " + hid + " (instalação de baixa pressão, alimentada pela caixa " + cx.id + "): do ponto mais alto da água quente (" + f2(pR1.y) + " m) subindo até " + f2(pR2.y) + " m = nível máximo da caixa (" + f2(nivelMax) + " m, o extravasor) + " + f2(acima) + " m — " + fonteR + ". A válvula de segurança na entrada de água fria é da família do aquecedor." });
    });

    /* ---------- 8) ORÇAMENTO da caixa (serviços da instância; os da pessoa ficam) */
    var orc = orcamentoCaixa(cx, { dnSaida: dnSaida, dnX: X ? dnX : null, dnL: Lp ? dnL : null, dnE: cx.E ? dnE : null, dnSaida2: opc.saida2 ? opc.saida2.dn : null });
    if (orc.op) ops.push(orc.op);
    /* N23: os ADAPTADORES COM FLANGE desenhados no DN real (js/hidlouca.js geoReservatorio; antes Ø 52 mm fixo): a instância da caixa
       guarda DN, ângulo (a partir da saída, no eixo da família) e cota de cada furo. Traçar de novo regrava tudo (o que sumiu volta a 0). */
    function angLocal(d) { if (!d) return 0; var a = Math.atan2(-d.z, d.x) - cx.rot; while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return r4(a); }
    ops.push({ op: "instancia", id: cx.id, inst: { Ad_entrada: cx.E ? dnE : 0, Y_entrada: cx.E ? r4(cx.E.y - cx.yb) : 0, Ad_saida: dnSaida, Y_saida: r4(cx.S.y - cx.yb), Ad_saida2: opc.saida2 ? opc.saida2.dn : 0, Ang_saida2: opc.saida2 ? r4(opc.saida2.ang) : 0,
      Ad_extravasor: X ? dnX : 0, Ang_extravasor: X ? angLocal(X.d) : 0, Y_extravasor: X ? r4(X.t1.p1.y - cx.yb) : 0,
      Ad_limpeza: Lp ? dnL : 0, Ang_limpeza: Lp ? angLocal(Lp.d) : 0, Y_limpeza: Lp ? r4(Lp.t1.p1.y - cx.yb) : 0 }, bar: cx.id, barParte: "adaptadores" });
    orc.pendencias.forEach(function (p) { pend(p.chave, p.texto, [cx.id]); });
    /* ⚠ A CAIXA ERGUIDA PRECISA DE BASE (26/12/2026). O Traçar sobe a caixa que ele pôs até a pressão fechar, e o modelo a mostra no ar: sem dizer, a obra descobre na hora de montar.
       Sai no cartão, no painel e no memorial; não vira desenho nem vai à prancha. Só a caixa posta pelo Traçar (id "caixa<n>"): a que a pessoa pôs, ela sabe onde apoia. */
    if (RE_CAIXA_TA.test(cx.id)) {
      var apoC = suporte(Ap, { x: cx.c.x - cx.R, z: cx.c.z }, { x: cx.c.x + cx.R, z: cx.c.z }, cx.R, cx.yb, true), altB = r4(cx.yb - apoC);
      if (apoC > -Infinity && altB > BASE_SEM_ESTRUTURA + EPS) pend("bar.base_caixa", nome + ": fica " + f2(altB) + " m acima do apoio (base a " + f2(cx.yb) + " m) e precisa de base ou estrutura de " + f2(altB) + " m, a confirmar com o projeto estrutural", [cx.id]);
    }

    var nCol = folhas.filter(function (l) { return res.esperasLigadas.indexOf(l.trecho) >= 0; }).length;
    if (opc.satelite) res.decisoes.unshift({ id: "bar.satelite", texto: nome + " (" + (cx.volume ? f2(cx.volume).replace(",00", "") + " L, " : "") + "base a " + f2(cx.yb) + " m), interligada à caixa " + opc.satelite.primaria.id + ": saída DN " + dnSaida + " com registro de gaveta (isola esta caixa para manutenção) e ventilação logo depois dele, ligada ao coletor comum; extravasor DN " + dnX + " e limpeza com registro e saída livre; entrada de boia com registro. O barrilete e as colunas são os da caixa " + opc.satelite.primaria.id + "." });
    else res.decisoes.unshift({ id: "bar.barrilete", texto: nome + " (" + (cx.volume ? f2(cx.volume).replace(",00", "") + " L, " : "") + "base a " + f2(cx.yb) + " m): saída DN " + dnSaida + " com registro de gaveta (NBR 5626:2020 6.5.12.4 a) e ventilação do barrilete logo depois dele, subindo a " + f2(yVent) + " m (Tigre p.72-73); barrilete " + (B.MATERIAIS[matAF] || {}).nome + " no ático/sobre a laje, " + (tomada ? "descendo da saída (" + f2(cx.S.y) + " m) pela tomada vertical até " + f2(y0) + " m, apoiado (NBR 5626:2020 6.9.3: os 5 kPa valem em todo ponto da rede, fora a tomada vertical — " + f2(cx.S.y - y0) + " m de carga estática a mais no barrilete)," : "saindo a " + f2(y0) + " m") + " e descendo " + f2(decl * 100) + " % (R-C10, sem inflexão), em árvore (tê, nunca cruzeta); " + nCol + " coluna(s) descendo até as esperas, com registro no início de cada uma (6.5.12.4 b; Tigre p.71)" + (lista.some(function (l) { return l.predio; }) ? " — as colunas do prédio já têm o registro delas" : "") + ". Extravasor e limpeza DN " + dnE + " (≥ a entrada, Tigre p.74) com saída livre e visível; limpeza com registro junto da caixa (6.5.9.1); o extravasor a " + f2(yX) + " m, abaixo da entrada com a separação atmosférica" + (sep != null ? " de " + f2(sep * 1000).replace(",00", "") + " mm (Tabela 1, 6.15)" : "") + ". Alimentação pela boia com registro (6.5.8.2)." });
    res.barInfo = { id: cx.id, caixa: cx.id, colunas: nCol, esperas: res.esperasLigadas.slice(), predios: lista.filter(function (l) { return l.predio && res.esperasLigadas.indexOf(l.trecho) >= 0; }).map(function (l) { return l.predio; }), decisoes: res.decisoes.slice(), pendencias: res.pendencias.map(function (p) { return { chave: p.chave, motivo: p.texto }; }) };
    var o1 = ops.filter(function (o) { return o.op === "trecho"; })[0]; if (o1) o1.barInfo = res.barInfo;
    res.novos = novos;
    res.reservas = lista.filter(function (l) { return l.reserva && !l.passe && res.esperasLigadas.indexOf(l.trecho) < 0; }).map(function (l) { return l.reserva; });
    return res;
  }

  /* ================================================ ORÇAMENTO DA CAIXA: os serviços da instância (op "orcar")
     a caixa (a composição do TIPO, da ficha do fabricante), a torneira de boia, os adaptadores com flange (saída, extravasor,
     limpeza) e os furos da caixa (os quatro). Os serviços que a PESSOA pôs (rótulo sem o prefixo) ficam como estão. */
  function orcamentoCaixa(cx, d) {
    var out = { op: null, pendencias: [], itens: [] }, B = BI(), bit = ((B && B.BITOLA_REF) || {}).pvc_soldavel || {};
    var itens = [];
    function add(cod, rot, n) { var j = itens.filter(function (x) { return x.codigo === cod; })[0]; if (j) { j.fator += n; return; } itens.push({ codigo: cod, medida: "quantidade", fator: n, rotulo: PREFIXO_ORC + rot }); }
    var PC = HPC(), fc = PC && PC.familia ? PC.familia(cx.famId) : null, prod = fc ? arr((fc.comercial || {}).produtos).filter(function (p) { return p[0] === cx.tipoId; })[0] : null;
    if (prod && prod[PROD_SINAPI]) add(String(prod[PROD_SINAPI]), txt(prod[PROD_NOME]) || "caixa d'água", 1);   // hid:ok índice do código SINAPI na forma curta do produto
    else out.pendencias.push({ chave: "bar.orc_caixa", texto: "Caixa d'água " + cx.id + ": sem a composição SINAPI do tipo (família sem ficha do fabricante) — use a hid-caixa-dagua do catálogo ou escolha a composição em Propriedades › Orçamento" });
    function adaptador(dn, onde) { if (dn == null) return; var c = SINAPI_CAIXA.adaptador.cod[String(dn)]; if (c) add(c, "adaptador com flange DN " + dn + " (" + onde + ")", 1); else out.pendencias.push({ chave: "bar.orc_adaptador", texto: "Caixa d'água " + cx.id + ": adaptador com flange DN " + dn + " (" + onde + ") sem composição SINAPI conferida" }); }
    function furo(dn, onde) { if (dn == null) return; var ks = Object.keys(SINAPI_CAIXA.furo.cod).map(Number).sort(function (a, b) { return a - b; }).filter(function (k) { return k >= dn; }); if (ks.length) add(SINAPI_CAIXA.furo.cod[String(ks[0])], "furo Ø " + ks[0] + " mm na caixa (" + onde + ")", 1); else out.pendencias.push({ chave: "bar.orc_furo", texto: "Caixa d'água " + cx.id + ": furo para DN " + dn + " (" + onde + ") sem composição SINAPI" }); }
    adaptador(d.dnSaida, "saída"); adaptador(d.dnSaida2, "2ª saída, válvula de descarga"); adaptador(d.dnX, "extravasor"); adaptador(d.dnL, "limpeza");
    furo(d.dnSaida, "saída"); furo(d.dnSaida2, "2ª saída, válvula de descarga"); furo(d.dnX, "extravasor"); furo(d.dnL, "limpeza"); furo(d.dnE, "entrada da boia");
    if (d.dnE != null) { var bE = bit[String(d.dnE)], cb = bE ? SINAPI_CAIXA.boia.cod[bE] : null; if (cb) add(cb, "torneira de boia " + bE + "\"", 1); else out.pendencias.push({ chave: "bar.orc_boia", texto: "Caixa d'água " + cx.id + ": torneira de boia para DN " + d.dnE + " sem composição SINAPI conferida" }); }
    var deles = arr(cx.f && cx.f.servicos).filter(function (s) { return txt(s.rotulo).indexOf(PREFIXO_ORC) !== 0; });
    out.itens = itens;
    if (itens.length) out.op = { op: "orcar", id: cx.id, servicos: deles.map(function (s) { var o = { codigo: s.codigo, medida: s.medida, fator: s.fator }; if (s.rotulo) o.rotulo = s.rotulo; return o; }).concat(itens), bar: cx.id, barParte: "orcamento" };
    return out;
  }

  /* ================================================ PRESSÃO no ponto mais desfavorável (js/hidaf.js sobre a prévia) */
  function conferirPressao(e, opsBar, cx) {
    var AF = HAF(), K = HK(), BE = BEd(), B = BI(), Hh = HHi(), N = NN(); if (!AF || !K || !BE || !B || !cx || !N) return null;
    var todos = arr(e.ops).concat([{ op: "lote", id: "previa-barrilete", ops: opsBar }]), est = BE.aplicar(todos), estC = K.paraCalculo ? K.paraCalculo(est, todos) : est;
    var r = null;
    /* a entrada como a do dimensionamento (js/hidcalcui.js): a válvula e a torneira do kit são o PONTO do aparelho; trechos travados */
    var en = { modelo: { estado: estC, avaliarFam: e.avaliarFam }, alimentacao: { tipo: "reservatorio", conector: cx.id + ":saida" }, opcoes: {} };
    try { var fz = K.aparelhosForcados ? K.aparelhosForcados(todos) : {}; if (Object.keys(fz).length) en.aparelhos = fz; var tv = K.travados ? K.travados(todos) : []; if (tv.length) en.opcoes.travados = tv; } catch (eF) {}
    try { r = AF.calcular(en, N.contexto(), null); } catch (eP) { return { caixa: cx.id, erro: String(eP && eP.message || eP), achados: [{ chave: "bar.pressao", texto: "Caixa d'água " + cx.id + ": a conferência de pressão falhou (" + (eP && eP.message ? eP.message : eP) + ") — rode o dimensionamento", elementos: [cx.id] }] }; }
    var out = { caixa: cx.id, status: r.status, pontos: arr(r.pontos).map(function (p) { return { famInst: p.famInst, aparelho: p.aparelho, pdin: p.pressaoDinamica_kpa, pest: p.pressaoEstatica_kpa, pmin: p.pressaoMinima_kpa, ok: p.ok, status: p.status }; }), critico: r.pontoCritico, achados: [] };
    var rho = r.fluido && r.fluido.rho, mDe = function (kpa) { return Hh && Hh.kpaParaM ? Hh.kpaParaM(kpa, rho) : kpa / 9.80665; };   // hid:ok reserva: kPa → mca (g padrão), só sem o HidHidraulica
    var baixos = arr(r.pontos).filter(function (p) { return p.status === "reprovado" && num(p.pressaoDinamica_kpa, null) != null && num(p.pressaoMinima_kpa, null) != null && p.pressaoDinamica_kpa < p.pressaoMinima_kpa; }).map(function (p) { return { famInst: p.famInst, aparelho: p.aparelho, pressaoDinamica_kpa: p.pressaoDinamica_kpa, pressaoMinima_kpa: p.pressaoMinima_kpa }; });
    /* N23: a REDE também (barrilete, colunas, ramais): a NBR 5626:2020 6.9.3 pede a pressão dinâmica mínima em QUALQUER ponto dela (fora a
       tomada vertical, que só não pode ficar negativa). Antes só os pontos de utilização entravam aqui: o cartão não via o barrilete sem
       pressão e o Dimensionar reprovava depois. A rede entra como um "ponto" a mais, com o trecho do nó mais desfavorável */
    function vrf(re) { return arr(r.verificacoes).filter(function (v) { return re.test(String(v.nome)) && v.ok === false && num(v.valor, null) != null && num(v.limite, null) != null; })[0]; }
    var vRd = vrf(/pressão dinâmica mínima na rede/), vTm = vrf(/pressão na tomada vertical/);
    out.rede = vRd ? { alvo: String(vRd.alvo), pdin: num(vRd.valor, 0), pmin: num(vRd.limite, 0) } : null;
    out.tomada = vTm ? { alvo: String(vTm.alvo), pdin: num(vTm.valor, 0), pmin: num(vTm.limite, 0) } : null;
    [[vRd, "rede", "rede de distribuição, NBR 5626:2020 6.9.3"], [vTm, "tomada", "tomada vertical, não pode ser negativa"]].forEach(function (q) { if (q[0]) baixos.push({ famInst: String(q[0].alvo), aparelho: q[2], pressaoDinamica_kpa: num(q[0].valor, 0), pressaoMinima_kpa: num(q[0].limite, 0), rede: q[1] }); });
    /* ⚠ O BARRILETE COLADO NO FUNDO DA CAIXA (27/11/2026 — obra de teste do Rogério: a caixa proposta foi parar com a base a +15,52 m, 9 m acima da
       cobertura). Sem laje/forro embaixo, a tomada não desce (N23) e o barrilete corre na cota da saída: a falta de pressão nele NÃO se resolve subindo
       a caixa — ele sobe junto. O "subir" saía 0,50 m a cada volta da oferta (3 voltas) e a caixa ia ao céu sem nunca atender. A falta no PRÓPRIO
       barrilete (saída, tomada, tronco, coletor) sai da conta do "subir" e vira pendência com o que resolve de verdade; a falta nos aparelhos
       e nas colunas continua pedindo subir. */
    var rxProprio = new RegExp("^bar-" + String(cx.id).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-(saida|tomada|barrilete|coletor)-"), colados = [];
    baixos = baixos.filter(function (p) { if (p.rede && rxProprio.test(String(p.famInst))) { colados.push(p); return false; } return true; });
    out.barrileteColado = colados.length ? colados[0] : null;
    /* ⚠ COLADO COM LAJE EMBAIXO (16/12/2026, sobrado de prova: a caixa nasceu APOIADA na laje da cobertura, saída a 3 cm do topo dela). Aí subir a caixa
       RESOLVE: com altura, a saída desce pela tomada até o plano sobre a laje e o barrilete corre ali, abaixo do nível d'água. O quanto: o plano
       apoiado (topo + raio do DN mínimo do barrilete + o apoio) mais a carga mínima da rede, acima da saída de hoje. Sem laje sob a saída: a
       pendência de antes (modelar a laje), porque aí a caixa iria ao céu sem nunca atender (27/11/2026). */
    /* pela GEOMETRIA, não só pela reprovação: a carga estática curta e o nó colado na saída o HidAF dá como PENDÊNCIA/aviso ("nenhum DN resolve"),
       não como verificação reprovada — a conferência não via nada e a oferta deixava a caixa na laje (ta9, 16/12/2026). Barrilete desta caixa sem
       a tomada de descida = colado. */
    var pfCx = "bar-" + cx.id + "-", semDescida = arr(opsBar).some(function (o) { return String(o.id).indexOf(pfCx + "barrilete-") === 0; }) && !arr(opsBar).some(function (o) { return String(o.id).indexOf(pfCx + "tomada-") === 0; });
    var pminRede = colados.length ? colados[0].pressaoMinima_kpa : (function () { try { var c0 = N.consulta("af.pressao.dinamica_minima_rede", null, "valor"); return c0 && c0.ok ? num(c0.valor, 0) : 0; } catch (eR) { return 0; } })();
    var subCol = null;
    if ((colados.length || semDescida) && cx.S && pminRede > 0) {
      var yLc = -Infinity; arr(apoios(est).lajes).forEach(function (L) { if (L.topo <= cx.S.y + EPS && cx.S.x >= L.x0 - EPS && cx.S.x <= L.x1 + EPS && cx.S.z >= L.z0 - EPS && cx.S.z <= L.z1 + EPS) yLc = Math.max(yLc, L.topo); });
      if (yLc > -Infinity) { var sC = Math.ceil((yLc + raio(GEO_BAR.dnMinBarrilete) + APOIO + mDe(pminRede) + GEO_BAR.margemSubir - cx.S.y) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir; if (sC > EPS) subCol = r4(sC); }
    }
    if (subCol) out.achados.push({ chave: "bar.barrilete_colado", texto: "Pressão: o barrilete da caixa " + cx.id + " corre colado no fundo dela (" + (colados.length ? colados.map(function (p) { return p.famInst + ": " + f2(p.pressaoDinamica_kpa) + " kPa < " + f2(p.pressaoMinima_kpa) + " kPa"; }).join(", ") : "na cota da saída, sem a carga mínima de " + f2(pminRede) + " kPa") +
      ", NBR 5626:2020 6.9.3): a caixa está apoiada na laje e a saída não tem altura para descer. Suba a caixa " + f2(subCol) + " m (fundo a " + f2(cx.yb + subCol) + " m): a saída desce pela tomada até a laje e o barrilete corre apoiado nela, " + f2(mDe(pminRede)) + " m abaixo do nível d'água; apoio da caixa a confirmar com o estrutural.",
      elementos: [cx.id].concat(colados.map(function (p) { return p.famInst; })), acao: { tipo: "ops", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb + subCol) }], texto: "subir a caixa " + f2(subCol) + " m" } });
    else if (colados.length) out.achados.push({ chave: "bar.barrilete_colado", texto: "Pressão: o barrilete da caixa " + cx.id + " corre colado no fundo dela (" + colados.map(function (p) { return p.famInst + ": " + f2(p.pressaoDinamica_kpa) + " kPa < " + f2(p.pressaoMinima_kpa) + " kPa"; }).join(", ") +
      ", NBR 5626:2020 6.9.3). Subir a caixa NÃO resolve: o barrilete sobe junto. O barrilete precisa correr pelo menos " + f2(mDe(colados[0].pressaoMinima_kpa) + GEO_BAR.margemSubir) + " m abaixo da saída — modele a laje/forro sob a caixa (o barrilete desce pela tomada e corre apoiado nela) ou eleve a caixa sobre uma base (o barrilete fica embaixo da base) e trace de novo.",
      elementos: [cx.id].concat(colados.map(function (p) { return p.famInst; })), acao: null });
    /* REVISÃO A1 (14/11/2026): a cota mínima usa a MESMA mínima que pinta o ponto (a maior entre o cálculo e a FAMÍLIA: vazão e acionamento
       da ficha — js/hidpressaocores.js). Antes o "subir" saía só da mínima do HidAF e a caixa subia menos do que o aparelho pede. */
    var PCo = HPCo(), mapaC = null;
    if (PCo) { try { mapaC = PCo.mapa(r, estC, e.avaliarFam); } catch (eM) { mapaC = null; } }
    if (mapaC) mapaC.pontos.forEach(function (q) {
      if (q.faixa !== "baixa" || q.pmin == null || q.pdin == null) return;
      var b = baixos.filter(function (x) { return String(x.famInst) === q.famInst && !x.rede; })[0];
      if (b) { if (q.pmin > b.pressaoMinima_kpa) b.pressaoMinima_kpa = q.pmin; }
      else baixos.push({ famInst: q.famInst, aparelho: q.aparelho, pressaoDinamica_kpa: q.pdin, pressaoMinima_kpa: q.pmin, daFamilia: true });
    });
    function pmCor(P2, id) { var c = P2 && P2.cores ? arr(P2.cores.pontos).filter(function (x) { return x.famInst === id; })[0] : null; return c && c.pdin != null && c.pmin != null ? { pdin: c.pdin, pmin: c.pmin } : null; }
    if (baixos.length) {
      var falta = Math.max.apply(null, baixos.map(function (p) { return p.pressaoMinima_kpa - p.pressaoDinamica_kpa; })), pc = baixos.filter(function (p) { return p.pressaoMinima_kpa - p.pressaoDinamica_kpa === falta; })[0];
      var sub = Math.ceil((mDe(falta) + GEO_BAR.margemSubir) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir;
      /* a pressão DEPOIS: o barrilete refeito com a caixa elevada e a mesma conferência (NBR 5626 + família) no ponto mais desfavorável.
         REVISÃO A3: ITERA (o tubo mais longo perde mais) até o ponto atender, no máximo GEO_BAR.voltasCota voltas; sempre confere, com ou sem base */
      var depoisTxt = "";
      if (!e._semBase) {
        try {
          var P2 = null, q2 = null;
          for (var volta = 0; volta < GEO_BAR.voltasCota; volta++) {
            var opsUp = arr(e.ops).concat([{ op: "lote", id: "previa-elevar", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb + sub) }] }]);
            var R2 = montar({ estado: BE.aplicar(opsUp), avaliarFam: e.avaliarFam, ops: opsUp, parametros: e.parametros, caixa: cx.id, pressao: true, oferta: false, _semBase: true });
            P2 = arr(R2.pressao)[0];
            q2 = P2 ? (pc.rede ? (P2[pc.rede] || { pdin: pc.pressaoMinima_kpa, pmin: pc.pressaoMinima_kpa, semReprovacao: true }) : (pmCor(P2, pc.famInst) || arr(P2.pontos).filter(function (x) { return x.famInst === pc.famInst; })[0])) : null;
            /* REVISÃO A3 (volta 2): o PIOR ponto do mapa depois de subir (qualquer aparelho, mínima da família inclusive), não só o pc de antes —
               ao subir para o pc, outro ponto (o chuveiro com a ficha pedindo mais) pode continuar vermelho */
            var falta2 = q2 && !q2.semReprovacao && q2.pdin < q2.pmin - EPS ? q2.pmin - q2.pdin : 0;
            if (P2 && P2.cores) arr(P2.cores.pontos).forEach(function (x) { if (x.faixa === "baixa" && x.pmin != null && x.pdin != null) falta2 = Math.max(falta2, x.pmin - x.pdin); });
            if (P2 && P2.rede && !rxProprio.test(String(P2.rede.alvo)) && P2.rede.pdin < P2.rede.pmin - EPS) falta2 = Math.max(falta2, P2.rede.pmin - P2.rede.pdin);   /* o barrilete colado não conta (sobe junto) */
            if (!(falta2 > EPS)) break;
            sub += Math.ceil((mDe(falta2) + GEO_BAR.margemSubir) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir;
          }
          out.depois = q2 ? { famInst: pc.famInst, pdin: q2.pdin, pmin: q2.pmin, ok: q2.pdin >= q2.pmin - EPS } : null;
          if (q2 && q2.semReprovacao) depoisTxt = "na " + (pc.rede === "rede" ? "rede" : "tomada") + " (" + pc.famInst + ") nenhum nó fica abaixo do mínimo (ATENDE)";
          else if (q2) depoisTxt = "no " + pc.famInst + " a pressão dinâmica passa de " + f2(pc.pressaoDinamica_kpa) + " para " + f2(q2.pdin) + " kPa (mínimo " + f2(q2.pmin) + " kPa" + (q2.pdin >= q2.pmin - EPS ? ", ATENDE" : ", ainda não atende") + ")";
        } catch (eD) { depoisTxt = ""; }
      }
      out.subir = r4(sub);
      out.achados.push({ chave: "bar.pressao_baixa", texto: "Pressão: a caixa " + cx.id + " está BAIXA para " + baixos.map(function (p) { return p.famInst + " (" + (p.aparelho || "ponto") + ": " + f2(p.pressaoDinamica_kpa) + " kPa < " + f2(p.pressaoMinima_kpa) + " kPa)"; }).slice(0, 4).join(", ") + " — NBR 5626:2020 6.9.2 / pressão do fabricante, com os DN do dimensionamento e o nível d'água na saída (o mais desfavorável). Cota MÍNIMA do fundo da caixa: " + f2(cx.yb + sub) + " m (subir " + f2(sub) + " m); se não puder subir, pressurizador na saída (sugestão com o modelo abaixo).",   // hid:ok até 4 pontos no texto
        elementos: [cx.id, pc.famInst], acao: { tipo: "ops", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb + sub) }], texto: "subir a caixa " + f2(sub) + " m" } });
      var bs = basesPara(e, cx, sub, "Pressão baixa no ponto mais desfavorável (" + pc.famInst + "):", depoisTxt);
      /* com as bases, a caixa NUNCA sobe no ar: o Corrigir do achado é a base de madeira; a metálica vem logo abaixo */
      var bsOk = bs.filter(function (b) { return b.acao; });
      if (bsOk.length) { var ach = out.achados[out.achados.length - 1]; ach.acao = bsOk[0].acao; ach.texto = ach.motivo = ach.texto + " Opções: elevar " + f2(sub) + " m sobre base de madeira ou metálica (abaixo)."; }
      bs.forEach(function (b) { out.achados.push(b); });
    }
    /* PRESSÃO EM CORES (14/11/2026, pedido do Rogério): verde / amarelo / vermelho em cada ponto e trecho pela pressão do APARELHO
       (família: mínima de vazão, de acionamento e estática máxima) e as sugestões (VRP, cota mínima do fundo, pressurizador) — js/hidpressaocores.js */
    if (PCo && mapaC) {
      try {
        out.cores = mapaC;
        var qS = arr(r.trechos).reduce(function (m, t) { return Math.max(m, num(t.vazao_ls, 0)); }, 0);
        out.sugestoes = PCo.sugestoes(out.cores, { caixa: { id: cx.id, yb: cx.yb, H: cx.H, cotaMax: num(cx.f && cx.f.inst && cx.f.inst[CHAVE_COTA_MAX], 0) }, subir: out.subir != null ? out.subir : null, vazao_ls: qS > 0 ? qS : null });
      } catch (eC) { out.cores = null; out.sugestoes = []; }
    }
    var vE = arr(r.verificacoes).filter(function (v) { return /pressão estática máxima/.test(String(v.nome)) && v.ok === false; })[0];
    if (vE) {
      var sobra = num(vE.valor, 0) - num(vE.limite, 0), desce = Math.ceil((mDe(sobra) + GEO_BAR.margemSubir) / GEO_BAR.passoSubir - EPS) * GEO_BAR.passoSubir;
      var folgaMin = arr(r.pontos).filter(function (p) { return num(p.pressaoDinamica_kpa, null) != null && num(p.pressaoMinima_kpa, null) != null; }).reduce(function (m, p) { return Math.min(m, p.pressaoDinamica_kpa - p.pressaoMinima_kpa); }, Infinity);
      var podeBaixar = folgaMin < Infinity && mDe(folgaMin) >= desce;
      out.achados.push({ chave: "bar.pressao_alta", texto: "Pressão: a estática passa do limite (" + f2(vE.valor) + " kPa > " + f2(vE.limite) + " kPa, NBR 5626:2020 6.9.4) — " + (podeBaixar ? "baixe a caixa " + f2(desce) + " m (a mínima ainda atende)" : "a caixa não pode baixar sem faltar pressão em cima: válvula redutora de pressão (VRP) no ramal dos pavimentos de baixo (o catálogo de acessórios ainda não tem a VRP: lance à mão)"),
        elementos: [cx.id].concat(arr(vE.alvo ? [vE.alvo] : [])), acao: podeBaixar ? { tipo: "ops", ops: [{ op: "instancia", id: cx.id, y: r4(cx.yb - desce) }], texto: "baixar a caixa " + f2(desce) + " m" } : null });
    }
    if (subCol) out.subir = r4(Math.max(num(out.subir, 0), subCol));   /* a oferta e o Corrigir sobem o que a laje pede (o colado com laje embaixo) */
    return out;
  }

  /* ================================================ N23: ELEVAR A CAIXA SOBRE UMA BASE DE APOIO (js/hidbaseapoio.js)
     ⚠ Antes o Corrigir da pressão baixa / da caixa baixa só mudava a cota da caixa: ela ficava no AR, sem nada embaixo, e nada ia ao
     orçamento. Agora as duas opções (madeira e metálica) vêm dimensionadas com o peso da caixa CHEIA, a base entra no modelo e no
     orçamento, e o texto diz o ganho de pressão (e a pressão depois, refeita pela NBR 5626 com a caixa elevada). */
  function ehBaseDe(id, cxId) { var b = "base-" + cxId; return String(id) === b || String(id).indexOf(b + "-") === 0; }
  function baseAtual(estado, cx) { var HB = HBA(); return arr(estado && estado.familias).filter(function (f) { return HB && f.famId === HB.FAM && ehBaseDe(f.id, cx.id); })[0] || null; }
  /* 14/11/2026 (pedido do Rogério: "aquela estrutura que você está criando para a caixa d'água pode eliminar, não preciso. Só a
     posição"): o barrilete NÃO oferece mais a base/torre de apoio — o Corrigir da pressão baixa só leva a caixa à cota mínima do fundo.
     A família hid-base-caixa e o js/hidbaseapoio.js continuam DEFINIDOS: o projeto salvo com a base abre igual (mesmo id, mesmo
     orçamento). Para voltar a oferecer: e.comBase = true ou HidBarrilete.comBase = true (os testes da base usam). */
  function basesPara(e, cx, dh, motivo, depois) {
    var HB = HBA(); if (!HB || !(e.comBase || HidBarrilete.comBase === true) || e._semBase || !(dh > 0)) return [];
    var bA = baseAtual(e.estado, cx), apoio = bA ? num(bA.y, cx.yb) : cx.yb, total = r4((bA ? Math.max(0, cx.yb - apoio) : 0) + dh), nId = "base-" + cx.id + (bA ? "-" + (Number(String(bA.id).split("-").pop()) + 1 || 2) : "");   // hid:ok o 2º id da base
    var out = [];
    HB.opcoes({ caixa: cx, elevar: total, apoio: apoio, id: nId }).forEach(function (P) {
      if (!P || !P.ok) return;
      var mat = P.material === "metalica" ? "METÁLICA" : "DE MADEIRA";
      /* REVISÃO N23: a base que não fecha vai como pendência para o RT, SEM Corrigir (antes entrava no modelo e no orçamento) */
      if (!P.fecha) { out.push({ chave: "bar.base_" + P.material + "_nao_fecha", texto: motivo + " Base " + mat + " sob a caixa " + cx.id + ": " + P.status + " (" + P.verificacoes.filter(function (v) { return !v.ok; }).map(function (v) { return v.nome + " η = " + f2(v.eta); }).join("; ") + ") — a base é estrutura de projeto: o RT dimensiona.", elementos: [cx.id], base: P, acao: null }); return; }
      var ops = (bA ? [{ op: "apagar", id: String(bA.id) }] : []).concat(P.ops), dhP = r4(num(P.elevar, total) - (total - dh));
      var preco = P.precoRef ? " — R$ " + f2(P.precoRef.valor) + " (" + (P.precoRef.provisorio ? "PROVISÓRIO: " : "") + "SETOP-MG/kg)" : " — orçada pelas composições SINAPI " + P.servicos.map(function (x) { return x.codigo; }).filter(function (c, i, a) { return a.indexOf(c) === i; }).join(", ");
      var ganho = " Ganho: +" + f2(HB._int.ganhoKpa(dhP)) + " kPa (" + f2(dhP) + " mca" + (dhP > dh + EPS ? ": a base pede subir " + f2(dhP) + " m, mais que os " + f2(dh) + " m da pressão" : "") + ")" + (depois ? " — " + depois : "") + ".";
      out.push({ chave: "bar.base_" + P.material, texto: motivo + " Base " + mat + " sob a caixa " + cx.id + ": " + f2(P.L) + " × " + f2(P.L) + " m, " + f2(total) + " m de altura (" + P.status + "); caixa cheia " + f2(P.cargas.caixa_kN) + " kN + estrutura " + f2(P.cargas.estrutura_kN) + " kN = " + f2(P.cargas.porPilar_kN) + " kN por pilar" + preco + "." + ganho,
        motivo: "", elementos: [cx.id], base: P, acao: { tipo: "ops", ops: ops, texto: "elevar a caixa " + f2(dhP) + " m sobre base " + (P.material === "metalica" ? "metálica" : "de madeira") } });
    });
    out.forEach(function (a) { a.motivo = a.texto; });
    return out;
  }

  /* ================================================ SEM CAIXA: a OFERTA (o Corrigir põe a caixa proposta) */
  /* A RESERVAÇÃO do programa (1 dia de consumo, NBR 5626:2020 6.5.6.2) — a mesma conta para propor a caixa (ofertar) e para conferir a que o usuário
     pôs (volumeDaCaixa). Devolve { V (L ou null), Pr, prog, premissas } */
  function reservacaoDe(e) {
    var estado = e.estado || {}, K = HK(), PG = HPG(), N = NN();
    var prog = e.programa && e.programa.uso ? JSON.parse(JSON.stringify(e.programa)) : null, premissas = [];
    if (prog) premissas.push("pelo programa de necessidades (Instalações › cálculo: uso " + String(prog.uso).replace(/_/g, " ") + (prog.populacao != null ? ", " + prog.populacao + " pessoa(s)" : (prog.dormitorios != null ? ", " + prog.dormitorios + " dormitório(s)" : "")) + " — confira o porte)");
    if (!prog) {
      var dorms = arr(estado.ambientes).filter(function (a) { return /dormit|quarto|su[ií]te/i.test(txt(a && a.nome)); }).length;
      var nChu = arr(estado.familias).filter(function (f) { return K.tipoDaFamilia && /^chuveiro/.test(String(K.tipoDaFamilia(f.famId, f.tipoId) || "")); }).length;
      if (!dorms) { dorms = 2 * Math.max(1, nChu); premissas.push("sem o programa e sem dormitório no modelo: " + dorms + " dormitório(s) = 2 por banheiro (" + Math.max(1, nChu) + " chuveiro(s)) — premissa CONSERVADORA do motor, sem fonte: informe o programa de necessidades (uso e dormitórios) para o volume certo"); }   // hid:ok 2 dormitórios por banheiro: premissa declarada
      else premissas.push("dormitórios contados pelos ambientes do modelo: " + dorms);
      prog = { uso: "residencial_unifamiliar", dormitorios: dorms };
      premissas.push("uso residencial unifamiliar (premissa: informe o uso no programa)");
    }
    var ctx = N.contexto(), Pr = PG.calcular(prog, ctx), V = Pr && Pr.reservacao ? Pr.reservacao.total_min_L : null;
    return { V: V, Pr: Pr, prog: prog, premissas: premissas };
  }

  /* VOLUME DA CAIXA POSTA PELO USUÁRIO (16/11/2026, pedido do Rogério: "o menor tamanho comercial que atende, nunca muito maior"): compara o volume
     da caixa com a reservação do programa (reservacaoDe) e com o catálogo (hid-caixa-dagua, só os tamanhos que existem — nada inventado). Exagerada =
     maior que o menor tamanho que atende E (mais de 1,5 × a reservação OU acima do tamanho comercial seguinte). Devolve o aviso com o Corrigir
     "trocar pela de X L" (op instancia tipoId: a troca de tipo refaz o barrilete, 1.2.335) ou null. */
  function volumeExagerado(e, cx) {
    var F = HFm(), fam = F && F.porId ? F.porId("hid-caixa-dagua") : null, PG = HPG(), N = NN();
    if (!fam || !PG || !N || cx.famId !== "hid-caixa-dagua" || !(num(cx.volume, 0) > 0)) return null;
    var RV = reservacaoDe(e), V = RV.V; if (V == null || !(V > 0)) return null;
    var tipos = arr(fam.tipos).filter(function (t) { return !t.legado; }).map(function (t) { var av = typeof e.avaliarFam === "function" ? e.avaliarFam("hid-caixa-dagua", t.id, {}) : null; return { t: t, v: av && av.valores ? num(av.valores.Volume_L, null) : null }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return a.v - b.v; });
    var iE = -1; tipos.forEach(function (x, i) { if (iE < 0 && x.v >= V - EPS) iE = i; });
    if (iE < 0) return null;   /* a reservação passa da maior caixa: nada a trocar (a oferta já diz usar mais de uma) */
    var esc = tipos[iE], prox = tipos[iE + 1] || null;
    if (!(cx.volume > esc.v + EPS && (cx.volume > 1.5 * V + EPS || (prox && cx.volume > prox.v + EPS)))) return null;
    var vl = function (n) { return f2(n).replace(",00", ""); };
    return { texto: "Caixa d'água " + cx.id + ": a de " + vl(cx.volume) + " L é maior que o necessário — a reservação calculada é de " + vl(V) + " L (" + arr(RV.Pr && RV.Pr.consumoDiario && RV.Pr.consumoDiario.passos).join("; ") + " × 1 dia, NBR 5626:2020 6.5.6.2" + (RV.premissas.length ? "; " + RV.premissas.join("; ") : "") + ") e o menor tamanho comercial que atende no catálogo é o de " + vl(esc.v) + " L. Caixa grande demais pesa na laje e deixa a água parada (cloro some, risco sanitário).",
             acao: { tipo: "ops", ops: [{ op: "instancia", id: cx.id, tipoId: esc.t.id }], texto: "trocar pela de " + vl(esc.v) + " L" }, volumeNecessario: V, volumeSugerido: esc.v, tipoId: esc.t.id };
  }

  /* ⚠ QUANDO O TRAÇAR SÓ PROPÕE A CAIXA, SEM PÔR (26/12/2026). A água sai sempre da caixa d'água, então sem caixa no modelo o Traçar põe uma (15/11/2026). Três casos em que
     pôr seria passar por cima da pessoa, e o aviso com o Corrigir basta:
     (a) já há um reservatório no projeto que o barrilete não sabe ligar (retangular, conjunto com bomba, família da pessoa): outra caixa seria a segunda;
     (b) a pessoa apagou a caixa que o Traçar tinha posto: voltava a cada Traçar, e apagar de novo não adiantava. O id "caixa<n>" só o Traçar e o Corrigir dele
         dão; a peça posta à mão tem outro id, e apagar essa continua pedindo a caixa nova, como o RT quis em 15/11;
     (c) está refazendo um cômodo só (e.umAmbiente, função: só é perguntada aqui): a caixa é do projeto inteiro. */
  var RE_RESERV = /reservat[oó]rio|cisterna|caixa[ _-]*(d['’]?|de)?[ _-]*[aá]gua/i, RE_CAIXA_TA = /^caixa\d+$/;
  function motivoSoPropor(e) {
    var F = HFm(), outro = arr((e.estado || {}).familias).filter(function (f) {
      if (!f || RESERVATORIOS[f.famId]) return false; var BB = global.HidBiblioteca, d = (F && F.porId && F.porId(f.famId)) || (BB && BB.familia && BB.familia(f.famId)) || {};   /* a do programa ou a importada pela pessoa */
      return RE_RESERV.test(String(f.famId)) || RE_RESERV.test(String(d.nome || ""));
    })[0];
    if (outro) return "o projeto já tem um reservatório (" + outro.id + ") que o barrilete automático não liga, e outra caixa seria a segunda";
    var posta = {}, apagada = false;
    achatar(e.ops).forEach(function (o) { var id = String(o.id); if (o.op === "familia" && o.famId === "hid-caixa-dagua" && RE_CAIXA_TA.test(id)) posta[id] = 1; else if (o.op === "apagar" && posta[id]) apagada = true; });
    if (apagada) return "você apagou a que o Traçar tinha posto";
    return typeof e.umAmbiente === "function" && e.umAmbiente() ? "aqui só um ambiente está sendo refeito, e a caixa é do projeto inteiro" : null;
  }

  /* ⚠ A CAIXA QUE ANDA NÃO PERDE O APOIO NEM ENCOSTA EM NADA (26/12/2026). A caixa posta pelo Traçar anda até 60 cm para o tubo descer no prumo; olhando só os tubos, ela podia ficar
     com a base no ar fora da laje, ou colada na platibanda, no pilar, na viga do telhado ou no boiler ao lado. Devolve cabe(q, y): a caixa em q continua com o apoio que tinha em `de` — a
     mesma cota, os mesmos elementos por baixo, nenhuma parte da base a mais para fora da laje — e, com a base em y (null = na cota do apoio), a 5 cm ou mais de tudo o que o motor conhece:
     parede, pilar, viga, telhado e outra família (caixa, boiler, casa de máquinas). A laje vale pelo contorno de verdade (girada, em L, com furo), não pelo retângulo que a envolve.
     O motor não conhece base de alvenaria solta nem apoio sobre a telha: ali a caixa já não era posta. */
  var ENCOSTO_CAIXA = 0.05;   // hid:ok 5 cm: menos que isso é caixa encostada (critério de projeto, não norma)
  var BASE_SEM_ESTRUTURA = 0.05;   // hid:ok 5 cm: acima disso a caixa está no ar sem uma base (calço e regularização cabem em 5 cm; critério de projeto, não norma)
  function noPoligono(p, pol) { var c = false; for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) { var a = pol[i], b = pol[j]; if (((a.z > p.z) !== (b.z > p.z)) && (p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x)) c = !c; } return c; }
  /* o ponto em cima da laje como ela é: o contorno livre menos os furos, ou o retângulo no giro dele */
  function sobreLaje(c, L, q) {
    if (!c) return q.x >= L.x0 - EPS && q.x <= L.x1 + EPS && q.z >= L.z0 - EPS && q.z <= L.z1 + EPS;
    if (arr(c.contorno).length >= 3) return noPoligono(q, c.contorno) && !arr(c.furos).some(function (f) { return f && arr(f.pts).length >= 3 && noPoligono(q, f.pts); });   // hid:ok polígono: 3 pontos
    var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), dx = q.x - num(c.cx, 0), dz = q.z - num(c.cz, 0);
    return Math.abs(dx * cs - dz * sn) <= num(c.comprimento, 0) / 2 + EPS && Math.abs(dx * sn + dz * cs) <= num(c.espessura, 0) / 2 + EPS;
  }
  function lugarDaCaixa(o) {
    var B = BI(), H = HR(), Ap = apoios(o.estado), vols = B && B.volumesFamilias ? arr(B.volumesFamilias(o.estado, o.avaliarFam)) : [], tol = 0.01, voltas = 16, lajeDe = {};   // hid:ok 1 cm de cota; 16 pontos na borda da base
    arr(o.estado && o.estado.caixas).forEach(function (c) { if (c && c.tipo === "laje") lajeDe[String(c.id)] = c; });
    function borda(p, f) { var l = [p]; [o.R, o.R / 2].forEach(function (r) { for (var g = 0; g < voltas; g++) l.push({ x: p.x + r * f * Math.cos(2 * Math.PI * g / voltas), z: p.z + r * f * Math.sin(2 * Math.PI * g / voltas) }); }); return l; }
    function planta(p, a, b) { return segSeg({ x: p.x, y: 0, z: p.z }, { x: p.x, y: 0, z: p.z }, { x: a.x, y: 0, z: a.z }, { x: b.x, y: 0, z: b.z }); }
    function ate(p, c, ux, uz, hl, hw) { var dx = p.x - c.x, dz = p.z - c.z, u = Math.max(0, Math.abs(dx * ux + dz * uz) - hl), w = Math.max(0, Math.abs(-dx * uz + dz * ux) - hw); return Math.sqrt(u * u + w * w); }
    /* o que está embaixo da base: a cota, quem apoia nela e quanto da base cai fora da laje */
    function apoio(p) {
      var y = suporte(Ap, { x: p.x - o.R, z: p.z }, { x: p.x + o.R, z: p.z }, o.R, Infinity, true), ids = {}, noAr = 0;
      if (!(y > -Infinity)) return { y: null, ids: ids, noAr: 0 };
      var lajes = Ap.lajes.filter(function (L) { return Math.abs(L.topo - y) <= tol; }), pts = borda(p, 1);
      pts.forEach(function (q) { var L = lajes.filter(function (l) { return sobreLaje(lajeDe[String(l.id)], l, q); })[0]; if (L) ids["laje"] = 1; else noAr++; });
      Ap.paredes.forEach(function (w) { if (Math.abs(w.topo - y) <= tol && planta(p, w.p1, w.p2) <= w.esp / 2 + o.R) ids[w.id] = 1; });
      Ap.vigas.forEach(function (v) { if (Math.abs(v.topo - y) <= tol && planta(p, v.p1, v.p2) <= num(v.largura, 0) / 2 + o.R) ids[v.id] = 1; });
      return { y: y, ids: ids, noAr: noAr };
    }
    function encosta(p, y0) {
      var y1 = y0 + o.H, lim = o.R + ENCOSTO_CAIXA - EPS;
      function altura(a, b) { return b > y0 + tol && a < y1 + ENCOSTO_CAIXA - EPS; }
      if (Ap.paredes.some(function (w) { return altura(w.base, w.topo) && planta(p, w.p1, w.p2) - w.esp / 2 < lim; })) return "parede";
      if (Ap.vigas.some(function (v) { return altura(v.topo - num(v.altura, 0), v.topo) && planta(p, v.p1, v.p2) - num(v.largura, 0) / 2 < lim; })) return "viga";
      if (arr(o.obst.pilares).some(function (k) { var c = Math.cos(num(k.rotY, 0)), s = Math.sin(num(k.rotY, 0)); return altura(num(k.base, 0), num(k.base, 0) + num(k.altura, 0)) && ate(p, k, c, -s, num(k.largura, 0) / 2, num(k.profundidade, 0) / 2) < lim; })) return "pilar";
      if (vols.some(function (v) { return altura(v.y0, v.y1) && ate(p, { x: v.cx, z: v.cz }, v.ux, v.uz, v.hl, v.hw) < lim; })) return "familia";
      if (H.telhadoAbaixoDe && borda(p, 1 + ENCOSTO_CAIXA / o.R).some(function (q) { var t = H.telhadoAbaixoDe(o.obst.telhados, q.x, q.z); return !!t && altura(t.y, t.topo); })) return "telhado";
      return null;
    }
    var A = apoio(o.de);
    return function (q, y) {
      var N = apoio(q); if (N.y !== A.y || N.noAr > A.noAr || Object.keys(A.ids).some(function (k) { return !N.ids[k]; })) return false;
      return y == null && A.y == null ? true : !encosta(q, y == null ? A.y : y);
    };
  }

  function ofertar(e, ESP) {
    var estado = e.estado || {}, avaliarFam = e.avaliarFam, K = HK(), F = HFm(), PG = HPG(), N = NN(), PC = HPC(), BE = BEd();
    var fam = F && F.porId ? F.porId("hid-caixa-dagua") : null;
    if (!fam || !PG || !N || !BE) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo: as " + ESP.length + " espera(s) de água fria ficam abertas — ponha a caixa (biblioteca hid-caixa-dagua) e trace de novo", elementos: ESP.map(function (s) { return s.trecho; }), acao: null } };
    /* VOLUME: a reservação do programa (1 dia de consumo, NBR 5626:2020 6.5.6.2) */
    var RV = reservacaoDe(e), prog = RV.prog, premissas = RV.premissas, Pr = RV.Pr, V = RV.V;
    if (V == null) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo e sem a reservação do programa (" + arr(Pr && Pr.reservacao && Pr.reservacao.passos).join("; ") + ") — ponha a caixa e trace de novo", elementos: ESP.map(function (s) { return s.trecho; }), acao: null } };
    /* o menor tipo comercial do catálogo que atende */
    var tipos = arr(fam.tipos).map(function (t) { var av = avaliarFam ? avaliarFam("hid-caixa-dagua", t.id, {}) : null; return { t: t, v: av && av.valores ? num(av.valores.Volume_L, null) : null, av: av }; }).filter(function (x) { return x.v != null; }).sort(function (a, b) { return a.v - b.v; });
    var esc = tipos.filter(function (x) { return x.v >= V - EPS; })[0];
    if (!esc) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo: a reservação de " + f2(V) + " L passa da maior caixa do catálogo — use mais de uma caixa ou reservatório (tanque)", elementos: ESP.map(function (s) { return s.trecho; }), acao: null } };
    var fc = PC && PC.familia ? PC.familia("hid-caixa-dagua") : null, prod = fc ? arr((fc.comercial || {}).produtos).filter(function (p) { return p[0] === esc.t.id; })[0] : null;
    var sin = prod && prod[PROD_SINAPI] && PC.sinapi ? PC.sinapi(prod[PROD_SINAPI]) : null;   // hid:ok índice do código SINAPI na forma curta do produto
    /* POSIÇÃO: o ambiente molhado (com aparelho) mais perto do centro das esperas; "área técnica" vence */
    var cg = { x: 0, z: 0 }; ESP.forEach(function (s) { cg.x += s.x / ESP.length; cg.z += s.z / ESP.length; });
    var H = HR(), obst = H.obstaculosDoBim(estado, null), ambs = arr(obst.ambientes);
    function centro(a) { var c = { x: 0, z: 0 }; a.contorno.forEach(function (q) { c.x += q.x / a.contorno.length; c.z += q.z / a.contorno.length; }); return c; }
    function dentro(p, pol) { var c = false; for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) { var a = pol[i], b = pol[j]; if (((a.z > p.z) !== (b.z > p.z)) && (p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x)) c = !c; } return c; }
    var molhados = ambs.filter(function (a) { return arr(estado.familias).some(function (f) { return K.tipoDaFamilia && K.tipoDaFamilia(f.famId, f.tipoId) && dentro({ x: num(f.x, 0), z: num(f.z, 0) }, a.contorno); }); });
    var tecnicos = ambs.filter(function (a) { return /t[eé]cnic|reservat|caixa d/i.test(txt(a.nome)); });
    var alvo = null, regra;
    if (tecnicos.length) { alvo = tecnicos.sort(function (a, b) { return d2(centro(a), cg) - d2(centro(b), cg); })[0]; regra = "sobre a área técnica " + alvo.nome; }
    else if (molhados.length) { alvo = molhados.sort(function (a, b) { return d2(centro(a), cg) - d2(centro(b), cg); })[0]; regra = "sobre o ambiente molhado " + alvo.nome + " — o mais perto do centro das esperas de água fria (o barrilete mais curto)"; }
    else regra = "sobre o centro das esperas de água fria (o barrilete mais curto; sem ambiente delimitado no modelo)";
    var pos = alvo ? centro(alvo) : cg;
    /* ⚠ 24/12/2026: a caixa caía EM CIMA da ventilação que sobe pelo mesmo ambiente (o tubo atravessava o reservatório). A posição anda o mínimo, dentro do ambiente,
       até livrar todo tubo de outro sistema que passa da cota do apoio dela; sem lugar livre, fica no centro e o critério acusa. */
    var desviou = "", livreDe = null, andou = null, provas = [], montado = null, virada = "com a saída virada para as esperas";
    (function () {
      var Rc = num(esc.av.valores.Diametro, 0) / 2, apo = suporte(apoios(estado), { x: pos.x - Rc, z: pos.z }, { x: pos.x + Rc, z: pos.z }, Rc, Infinity, true);
      var yPe = apo > -Infinity ? apo : Math.max.apply(null, ESP.map(function (s) { return s.y; }));
      var altos = arr(estado.instalacoes && estado.instalacoes.trechos).filter(function (t) { return t.sistema !== "agua_fria" && Math.max(t.p1.y, t.p2.y) > yPe + 0.05; });   // hid:ok 5 cm acima do apoio: já entra na caixa
      /* folga cheia = o canto do volume da família (corpo + boia + adaptadores, que é o que o critério mede); sem lugar para ela, a do corpo redondo */
      var bx = esc.av.caixaObstaculo || esc.av.caixa, Rv = Rc; if (bx) [[bx.x0, bx.z0], [bx.x0, bx.z1], [bx.x1, bx.z0], [bx.x1, bx.z1]].forEach(function (k) { if (isFinite(k[0]) && isFinite(k[1])) Rv = Math.max(Rv, Math.hypot(k[0], k[1])); });
      function colide(p, Rf) {
        return altos.filter(function (t) {
          var dx = t.p2.x - t.p1.x, dz = t.p2.z - t.p1.z, L2 = dx * dx + dz * dz, u = L2 > EPS ? Math.max(0, Math.min(1, ((p.x - t.p1.x) * dx + (p.z - t.p1.z) * dz) / L2)) : 0;
          return Math.hypot(p.x - t.p1.x - dx * u, p.z - t.p1.z - dz * u) < Rf + num(t.dn, 0) / 2000 + num(GEO_BAR.afastamento, 0.10);   // hid:ok mm → m (raio); afastamento água × esgoto/ventilação
        });
      }
      livreDe = function (q, de) { return (!alvo || dentro(q, alvo.contorno)) && colide(q, Rv).length <= colide(de, Rv).length; };
      var bate = colide(pos, Rv), folgas = [Rv, Rc]; if (!bate.length) return;
      for (var iF = 0; iF < folgas.length; iF++) for (var rr = 1; rr <= 20; rr++) for (var g = 0; g < 16; g++) {   // hid:ok até 2 m do centro, de 10 em 10 cm, em 16 rumos
        var q = { x: r4(pos.x + rr * 0.1 * Math.cos(g * Math.PI / 8)), z: r4(pos.z + rr * 0.1 * Math.sin(g * Math.PI / 8)) };   // hid:ok o passo e o rumo da linha de cima
        if ((!alvo || dentro(q, alvo.contorno)) && !colide(q, folgas[iF]).length) { desviou = "; andou " + f2(rr * 0.1) + " m do centro para livrar " + bate.map(function (t) { return t.id; }).join(", "); pos = q; return; }   // hid:ok passo
      }
    })();
    /* a SAÍDA virada para o centro das esperas (o local +x da família é a saída) */
    var ux = cg.x - pos.x, uz = cg.z - pos.z, rot = Math.abs(ux) + Math.abs(uz) > EPS ? Math.atan2(-uz, ux) : 0;
    /* ⚠ 24/12/2026: a saída apontava em linha reta para o centro das esperas, num ângulo qualquer: a saída e a alimentação nasciam tortas em planta (22,5° numa casa
       de teste) e o RT da RA reprova tubo de água fora de eixo. A caixa fica no esquadro do cômodo (a maior parede dele), no quarto de volta mais perto daquele rumo. */
    var esq = 0, maior = 0; if (alvo) alvo.contorno.forEach(function (q, i) { var w = alvo.contorno[(i + 1) % alvo.contorno.length], c = Math.hypot(w.x - q.x, w.z - q.z); if (c > maior + EPS) { maior = c; esq = Math.atan2(-(w.z - q.z), w.x - q.x); } });
    rot = esq + Math.round((rot - esq) / (Math.PI / 2)) * (Math.PI / 2);   // hid:ok quarto de volta
    /* ⚠ A TOMADA NO PRUMO OU LONGE DAS COLUNAS (26/12/2026, tocos de 11 a 29 cm no auditor, cenários com aquecedor): o centro das esperas punha a descida da caixa a poucos
       centímetros da linha das colunas, e o barrilete saía com tê, toco e joelho para vencer essa diferença. A caixa anda o mínimo (até 60 cm, no mesmo cômodo e sem encostar em
       outro tubo) para a descida ficar alinhada com a coluna ou a 35 cm ou mais dela: o tronco segue reto e cada coluna sai dele com uma perna que se monta */
    var pos0 = pos, rot0 = rot, texto0 = desviou, virada0 = virada, cabe0 = null;
    (function () {
      var op0 = { op: "familia", id: "caixa-prova", famId: "hid-caixa-dagua", tipoId: esc.t.id, x: r4(pos.x), y: 0, z: r4(pos.z), rotY: r4(rot), inst: {} }, cx0 = null;
      try { cx0 = caixas(BE.aplicar([op0]), avaliarFam)[0]; } catch (eCx) { cx0 = null; } if (!cx0 || !cx0.S) return;
      var braco = { x: cx0.S.x + Math.cos(rot) * GEO_BAR.tocoSaida - pos.x, z: cx0.S.z - Math.sin(rot) * GEO_BAR.tocoSaida - pos.z }, topo = {}, min = tocoCurto(), LIM = 0.6;   // hid:ok até 60 cm do lugar escolhido
      tocosDeEspera(e).forEach(function (t) { topo[t.toco] = t; });
      function doTopo(s) { return topo[s.trecho] || s; }
      /* a válvula de descarga tem saída só dela, a um quarto de volta da principal (ANG_SAIDA2): a conta dela é com essa descida, não com a principal */
      var soV = ESP.filter(function (s) { return s.valvula && s.predio == null && !s.aq; }), soC = ESP.filter(function (s) { return soV.indexOf(s) < 0; });
      var duas = soV.length > 0 && soC.length > 0, PC = (duas ? soC : ESP).map(doTopo), PV = duas ? soV.map(doTopo) : [];
      function gira(v, a) { var c = Math.cos(a), s = Math.sin(a); return { x: v.x * c + v.z * s, z: v.z * c - v.x * s }; }   /* o mesmo giro do saidaGirada */
      var cabe = lugarDaCaixa({ estado: estado, avaliarFam: avaliarFam, obst: obst, de: pos, R: num(esc.av.valores.Diametro, 0) / 2, H: num(esc.av.valores.Altura, 0) });
      /* quantos tocos a descida em A deixa até as colunas L. Em cima de uma coluna não, nem quando ela é a única desta saída: o nó da descida já tem três tubos, as outras esperas não
         teriam de onde sair, e sem descida até o apoio a 2ª saída é recusada (no banheiro sozinho a válvula de descarga ficava sem água) */
      function conta(L, A) { var n = 0; L.forEach(function (p) { var ex = A.x - p.x, ez = A.z - p.z; n += daToco(ex) + daToco(ez); if (Math.sqrt(ex * ex + ez * ez) < min - EPS) n += ESP.length * 2; }); return n; }
      var melhor = null;
      function procurar(volta) {
        var A0 = gira(braco, volta * Math.PI / 2), A2 = PV.length ? [gira(A0, ANG_SAIDA2[0]), gira(A0, ANG_SAIDA2[1])] : [];   // hid:ok quarto de volta; os dois lados da 2ª saída
        [A0].concat(A2).forEach(function (a) { a.x += pos.x; a.z += pos.z; });
        function deltas(k) {
          var l = [0]; function por(L, A) { L.forEach(function (p) { [0, min, -min].forEach(function (m) { var d = p[k] + m - A[k]; if (Math.abs(d) <= LIM) l.push(d); }); }); }
          por(PC, A0); A2.forEach(function (a) { por(PV, a); });
          return l;
        }
        function nDe(dx, dz) { function em(a) { return { x: a.x + dx, z: a.z + dz }; } return conta(PC, em(A0)) + (A2.length ? Math.min(conta(PV, em(A2[0])), conta(PV, em(A2[1]))) : 0); }
        deltas("x").forEach(function (dx) { deltas("z").forEach(function (dz) {
          var q = { x: r4(pos.x + dx), z: r4(pos.z + dz) }, L = Math.sqrt(dx * dx + dz * dz); if (L > LIM + EPS) return;
          var n = nDe(dx, dz); provas.push({ n: n, L: L, q: q, volta: volta }); if (melhor && !(n < melhor.n || (n === melhor.n && L < melhor.L - EPS))) return;
          if (L > EPS && ((livreDe && !livreDe(q, pos)) || !cabe(q, null))) return;
          melhor = { n: n, L: L, q: q, volta: volta };
        }); });
      }
      /* ⚠ (26/12/2026) o lugar no prumo pode esbarrar num tubo ou perder um apoio por poucos centímetros, e a caixa ficava onde estava, com o toco. A saída fica no quarto de volta
         que olha para as esperas; só quando ali não há lugar sem toco a caixa gira (girar não tira a base redonda do apoio) */
      var paraEsp = gira(braco, Math.PI / 2), lado = paraEsp.x * ux + paraEsp.z * uz >= 0 ? 1 : 3;   // hid:ok quartos de volta: 1 = +90°, 3 = -90°
      [0, lado, 4 - lado, 2].forEach(function (v) { if (!melhor || melhor.n) procurar(v); });   // hid:ok os quatro quartos de volta, do que olha para as esperas ao oposto
      var antes = { de: pos, texto: desviou, cabe: cabe, rot: rot, virada: virada }; cabe0 = cabe;
      /* os quartos que a busca nem precisou olhar também são lugares a provar com o barrilete montado (ver notaDo); `melhor` já está escolhido e não muda */
      var escolhido = melhor; melhor = { n: -1, L: 0 }; [0, 1, 2, 3].forEach(function (v) { if (!provas.some(function (p) { return p.volta === v; })) procurar(v); }); melhor = escolhido;   // hid:ok os quatro quartos de volta
      if (melhor && melhor.volta) { rot += melhor.volta * Math.PI / 2; if (rot > Math.PI + EPS) rot -= 2 * Math.PI; virada = "com a saída num quarto de volta em que a descida fica no prumo ou afastada das colunas"; }   // hid:ok quarto de volta
      if (melhor && melhor.L > EPS) { andou = antes; pos = melhor.q; desviou += (desviou ? " e mais " : "; andou ") + f2(melhor.L) + " m para a descida ficar no prumo ou afastada das colunas"; }
    })();
    /* ALTURA: apoiada no que estiver embaixo (laje/forro, topo das paredes), subindo o que o barrilete e a pressão pedirem */
    var Ap = apoios(estado), R0 = num(esc.av.valores.Diametro, 0) / 2, sup, yb, id, opF, subiu, yNivel; assentar();
    /* ⚠ a altura final só se sabe aqui: se nela a caixa que andou encosta em alguma coisa (a platibanda, a viga do telhado, a telha), fica o lugar de antes */
    if (andou && !andou.cabe(pos, opF.y)) { pos = andou.de; desviou = andou.texto; rot = andou.rot; virada = andou.virada; assentar(); }
    /* ⚠ O LUGAR É PROVADO COM O BARRILETE MONTADO (28/12/2026, casa com aquecedor): a conta acima só olha a descida e as colunas. O barrilete de verdade ainda desvia de ventilação e
       de viga, e um lugar que ela dava por limpo saía com um toco de 16 cm e a água a 5 cm da ventilação. Sobrou defeito, tenta os outros lugares da mesma busca e fica com o melhor */
    (function () {
      var nota = notaDo(montado); if (!nota) return;
      var mel = { nota: nota, pos: pos, rot: rot, texto: desviou, virada: virada }, ini = { de: pos0, rot: rot0, texto: texto0 }, feitos = [mel];
      var L = provas.sort(function (a, b) { return a.n - b.n || a.L - b.L; });
      for (var i = 0, k = 0; i < L.length && k < PROVAS_CAIXA && mel.nota; i++) {
        var c = L[i], rt = rot0 + c.volta * Math.PI / 2; if (rt > Math.PI + EPS) rt -= 2 * Math.PI;   // hid:ok quarto de volta
        if (feitos.some(function (f) { return Math.hypot(f.pos.x - c.q.x, f.pos.z - c.q.z) < 0.05 && Math.abs(f.rot - rt) < EPS; })) continue;   // hid:ok 5 cm: o mesmo lugar
        if (c.L > EPS && ((livreDe && !livreDe(c.q, pos0)) || !cabe0(c.q, null))) continue;
        k++; pos = c.q; rot = rt; assentar(); if (c.L > EPS && !cabe0(pos, opF.y)) continue;
        var nt = notaDo(montado), t = { nota: nt, pos: pos, rot: rot, texto: ini.texto + (c.L > EPS ? (ini.texto ? " e mais " : "; andou ") + f2(c.L) + " m para o barrilete montar sem peça curta e longe do esgoto" : ""), virada: c.volta ? "com a saída num quarto de volta em que a descida fica no prumo ou afastada das colunas" : virada0 };
        feitos.push(t); if (nt < mel.nota) mel = t;
      }
      pos = mel.pos; rot = mel.rot; desviou = mel.texto; virada = mel.virada; if (!opF || opF.x !== r4(pos.x) || opF.z !== r4(pos.z) || opF.rotY !== r4(rot)) assentar();
    })();
    /* os defeitos do barrilete montado: espera sem ligar pesa mais que tudo; depois, perna curta (toco) e passagem a menos de 10 cm livres do esgoto ou da ventilação */
    function notaDo(m) {
      if (!m || !m.R || !m.R.ligadas) return Infinity;
      var pre = "bar-" + id + "-", n = 0, est = BE.aplicar(m.todos.concat([{ op: "lote", id: "previa-nota", ops: m.R.ops }])), tr = arr(est.instalacoes && est.instalacoes.trechos);
      var es = tr.filter(function (t) { return t.sistema === "esgoto" || t.sistema === "ventilacao"; });
      /* a mesma conta do critério (interferencia.afastamento): 10 cm; a ventilação que só cruza a água (mais de 45°) pede a folga de cruzamento */
      function minimo(t, v) {
        var L = d3(t.p1, t.p2) * d3(v.p1, v.p2), c = L > EPS ? Math.abs((t.p2.x - t.p1.x) * (v.p2.x - v.p1.x) + (t.p2.y - t.p1.y) * (v.p2.y - v.p1.y) + (t.p2.z - t.p1.z) * (v.p2.z - v.p1.z)) / L : 1;
        return v.sistema === "ventilacao" && c < Math.SQRT1_2 ? FOLGA_CRUZA : num(GEO_BAR.afastamento, 0.10);   // hid:ok afastamento água × esgoto/ventilação (m)
      }
      tr.forEach(function (t) {
        var x = String(t.id); if (x.indexOf(pre) || !/^(barrilete|tomada|coluna)-/.test(x.slice(pre.length))) return;
        if (!/^coluna/.test(x.slice(pre.length)) && d3(t.p1, t.p2) < GEO_BAR.tocoMin - 0.005) n++;   // hid:ok 5 mm: arredondamento do caimento
        if (es.some(function (v) { return segSeg(t.p1, t.p2, v.p1, v.p2) - num(t.dn, 0) / 2000 - num(v.dn, 0) / 2000 < minimo(t, v) - 0.002; })) n++;   // hid:ok mm → m (raio); 2 mm de arredondamento
      });
      /* o vai e volta em planta (sai da linha até 60 cm, anda e volta para ela) são duas curvas a mais: vale meio toco, só desempata */
      var pl = tr.filter(function (t) { return String(t.id).indexOf(pre + "barrilete-") === 0 && Math.hypot(t.p2.x - t.p1.x, t.p2.z - t.p1.z) > 0.05; });   // hid:ok 5 cm: trecho deitado
      function sai(t, p) { var o = d3(t.p1, p) <= TOL_NO ? t.p2 : (d3(t.p2, p) <= TOL_NO ? t.p1 : null); if (!o) return null; var h = Math.hypot(o.x - p.x, o.z - p.z); return { x: (o.x - p.x) / h, z: (o.z - p.z) / h, L: h, p: o }; }
      pl.forEach(function (y) {
        pl.forEach(function (a) { if (a === y) return; var u = sai(a, y.p1); if (!u || u.L > 0.6) return;   // hid:ok 60 cm: desvio curto
          pl.forEach(function (b) { if (b === y || b === a) return; var w = sai(b, y.p2); if (!w || Math.abs(w.L - u.L) > 0.05 || u.x * w.x + u.z * w.z < 0.99) return;   // hid:ok 5 cm e 8°: as duas pernas iguais e paralelas
            if (pl.some(function (c) { return c !== a && c !== y && sai(c, u.p); }) || pl.some(function (c) { return c !== b && c !== y && sai(c, w.p); })) n += 0.5; }); });   // hid:ok meio toco
      });
      return n + Math.max(0, ESP.length - m.R.ligadas) * 100;   // hid:ok peso de ordenação: ligação perdida vale mais que qualquer toco
    }
    function assentar() {
    sup = suporte(Ap, { x: pos.x - R0, z: pos.z }, { x: pos.x + R0, z: pos.z }, R0, Infinity, true);   /* N23: a CAIXA apoia em tudo o que está embaixo dela (a platibanda/terça pulada vale só para o tubo do barrilete) */
    var yTopEsp = Math.max.apply(null, ESP.map(function (s) { return s.y; }));
    /* 27/11/2026 (obra de teste do Rogério, DWG vinculado sem laje modelada): sem nada embaixo, a caixa nascia na cota da espera mais alta — DENTRO do
       pavimento de cima (3,39 m, com o superior a 3,42 m). Sem apoio no modelo, ela vai para o primeiro NÍVEL da obra acima das esperas (a laje da
       cobertura que o projeto ainda não modelou); sem nível acima, a espera mais alta, como antes. */
    yNivel = null;
    if (!(sup > -Infinity)) {
      var NVs = arr(e.niveis); if (!NVs.length) { try { NVs = global.Bim2D && global.Bim2D.niveis ? arr(global.Bim2D.niveis()) : []; } catch (eN) { NVs = []; } }
      /* acima das esperas E do aparelho mais alto (a espera pode estar no forro do térreo e o chuveiro do superior a 5,62 m) */
      var yRef = yTopEsp; arr(estado.familias).forEach(function (f) { if (K && K.tipoDaFamilia && K.tipoDaFamilia(f.famId, f.tipoId) && num(f.y, null) != null) yRef = Math.max(yRef, num(f.y, 0)); });
      NVs.forEach(function (n) { var y = num(n.y != null ? n.y : n.elevacao, null); if (y != null && y >= yRef - EPS && (yNivel == null || y < yNivel)) yNivel = y; });
    }
    yb = r4(sup > -Infinity ? sup : (yNivel != null ? yNivel : yTopEsp)); id = "caixa1"; var nId = 1;
    while (arr(estado.familias).some(function (f) { return String(f.id) === id; })) { nId++; id = "caixa" + nId; }
    opF = { op: "familia", id: id, famId: "hid-caixa-dagua", tipoId: esc.t.id, x: r4(pos.x), y: yb, z: r4(pos.z), rotY: r4(rot), inst: {} };
    subiu = 0;
    /* ⚠ A CAIXA COLADA NAS ESPERAS (27/12/2026, banheiro sem o cômodo desenhado): apoiada rente ao forro, a saída ficava a 8 cm das esperas, o nó e o registro da coluna não cabiam, nada ligava e, sem
       ligação, a conta da pressão não pedia altura: a caixa era só "proposta" e o banheiro ficava sem água. Sobe de 25 em 25 cm até ligar; se não ligar em 1 m, a altura não é o problema: fica embaixo */
    function subirAteLigar() {
      var y0 = opF.y;
      for (var h = SOBE_LIGAR; h <= SOBE_LIGAR_MAX + EPS; h += SOBE_LIGAR) {
        opF.y = r4(y0 + h);
        var tL = arr(e.ops).concat([{ op: "lote", id: "previa-oferta", ops: [opF] }]);
        if (montar({ estado: BE.aplicar(tL), avaliarFam: avaliarFam, ops: tL, parametros: e.parametros, caixa: id, pressao: false, oferta: false }).ligadas) { subiu = r4(h); return true; }
      }
      opF.y = y0; return false;
    }
    for (var it = 0; it < GEO_BAR.iteracoesOferta; it++) {
      var todos = arr(e.ops).concat([{ op: "lote", id: "previa-oferta", ops: [opF] }]), est1 = BE.aplicar(todos);
      var R = montar({ estado: est1, avaliarFam: avaliarFam, ops: todos, parametros: e.parametros, caixa: id, pressao: true, oferta: false });
      montado = { R: R, todos: todos };
      if (!it && !R.ligadas && subirAteLigar()) continue;
      var cxR = R.caixas.filter(function (c) { return c.id === id; })[0], d = 0;
      if (cxR && cxR.subir) d = cxR.subir;
      else if (R.pressao.length && R.pressao[0].subir) d = R.pressao[0].subir;
      if (!d) break;
      opF.y = r4(opF.y + d); subiu = r4(subiu + d);
    }
    }
    var nomeT = prod ? txt(prod[PROD_NOME]) : esc.t.nome, soProp = motivoSoPropor(e);
    var preco = sin ? " — SINAPI " + prod[PROD_SINAPI] + ": R$ " + f2(sin.preco) + " (" + txt(sin.data) + ", fornecimento e instalação)" : " — sem preço SINAPI na ficha (pendência)";
    var texto = "Sem caixa d'água no modelo: proponho a " + nomeT + preco + ", " + regra + desviou + ", " + virada + "; base a " + f2(opF.y) + " m" + (subiu ? " (" + f2(subiu) + " m acima do apoio: a altura para o barrilete descer até as esperas e a pressão mínima no ponto mais desfavorável — apoio/estrado a confirmar com o estrutural)" : (yNivel != null && !(sup > -Infinity) ? " (no primeiro nível acima das esperas, " + f2(yNivel) + " m: a laje de apoio ainda não está no modelo — confirmar com o estrutural)" : " (apoiada na laje/forro)")) +
      ". Volume: reservação mínima de " + f2(V) + " L = " + arr(Pr.consumoDiario && Pr.consumoDiario.passos).join("; ") + " × 1 dia (NBR 5626:2020 6.5.6.2)" + (premissas.length ? "; " + premissas.join("; ") : "") + "." + (soProp ? " Não pus sozinho: " + soProp + "." : "") + " O Corrigir põe a caixa; o Traçar monta o barrilete.";
    /* a frase curta do cartão da prévia: qual caixa e onde (o aviso inteiro, com a conta do volume, fica na lista) */
    var curto = "Caixa d'água posta: " + f2(esc.v).replace(",00", "") + " L, " + regra.split(/ — | \(/)[0] + ", com a base a " + f2(opF.y) + " m" + (sup > -Infinity ? (subiu ? " (" + f2(subiu) + " m acima do apoio)" : "") : " (sem laje de apoio no modelo)") + (sup > -Infinity && subiu > BASE_SEM_ESTRUTURA + EPS ? ": precisa de base ou estrutura de " + f2(subiu) + " m" : "") + ".";
    return { soPropor: soProp, curto: curto, aviso: { texto: texto, elementos: ESP.map(function (s) { return s.trecho; }).concat(alvo ? [String(alvo.id)] : []), acao: { tipo: "ops", ops: [opF], texto: "pôr a caixa d'água de " + f2(esc.v).replace(",00", "") + " L" } },
             acao: true, op: opF, volume: V, tipo: esc.t.id, nomeTipo: nomeT, capacidade: esc.v, raio: num(esc.av.valores.Diametro, 0) / 2, sinapi: sin ? { codigo: prod[PROD_SINAPI], preco: sin.preco, data: sin.data } : null, regra: regra, premissas: premissas, subiu: subiu, ambiente: alvo ? String(alvo.id) : null };
  }

  /* o DN mínimo de um trecho do barrilete (pelo id "bar-<caixa>-<parte>-<n>"): saída, tomada, tronco, coletor e coluna de descida; null nos
     demais (ventilação, extravasor, limpeza, alimentação e os ramais do ambiente seguem a norma, sem este mínimo) */
  function dnMinimoDe(idTrecho) {
    if (/^predio\d+-[a-z]+-af(-bar)?$/.test(String(idTrecho))) return GEO_BAR.dnMinColuna;   /* a coluna de água do prédio e a espera dela (js/hidpredio.js) */
    var m = /^bar-.+-(saida|tomada|barrilete|coletor|coluna)-\d+b?$/.exec(String(idTrecho));
    if (!m) return null;
    return m[1] === "coluna" ? GEO_BAR.dnMinColuna : GEO_BAR.dnMinBarrilete;
  }

  var HidBarrilete = { VERSAO: 1, comBase: false, dnMinimoDe: dnMinimoDe, GEO_BAR: GEO_BAR, tomadas: tomadas, tocoCurto: tocoCurto, SINAPI_CAIXA: SINAPI_CAIXA, RESERVATORIOS: RESERVATORIOS, PREFIXO_ORC: PREFIXO_ORC,
    montar: montar, volumeExagerado: volumeExagerado, reservacaoDe: reservacaoDe, caixas: caixas, esperas: esperas, anteriores: anteriores, ofertar: ofertar, conferirPressao: conferirPressao, orcamentoCaixa: orcamentoCaixa,
    _int: { esperas: esperas, tocosDeEspera: tocosDeEspera, lugarDaCaixa: lugarDaCaixa, CHAVE_COTA_MAX: CHAVE_COTA_MAX, suporte: suporte, apoios: apoios, respiroDoCatalogo: respiroDoCatalogo, respiroReserva: respiroReserva, naRebaixo: naRebaixo, pisoDoRebaixo: pisoDoRebaixo } };
  global.HidBarrilete = HidBarrilete;
  if (typeof module !== "undefined" && module.exports) module.exports = HidBarrilete;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
