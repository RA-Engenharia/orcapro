/* =====================================================================
 * hidmanualpecas.js (HidManualPecas) — MONTAGEM E USO DE CADA PEÇA do hidrossanitário (motor PURO, ES5). 28/12/2026.
 *
 * Pedido do Rogério: as informações da peça "podem ir para o manual do proprietário que o sistema vai gerar e também ao manual de montagem, vai colocando tudo que
 * precisamos". O js/hidmanual.js fala do SISTEMA (água fria, esgoto…) e do TUBO; aqui fica o que é de uma peça: registro, caixa sifonada, caixa de gordura, caixa d'água.
 *
 *   daPeca({ classe, ficha, obj, famId, valores }) → { montagem: [item], uso: [item] }   para a aba Propriedades da ficha (js/hidprops.js)
 *   doSistema(sistema, linhas)                     → [{ id, nome, itens, montagem, igualA, uso }]   só as peças que EXISTEM na lista de material da obra (js/hidmanual.js)
 *   item = { t: texto, f: [{ id da fonte, página }] } ou { t, pend: motivo } — o mesmo formato do js/hidmanual.js, com as fontes de lá.
 *
 * ⚠ TODA INSTRUÇÃO TEM FONTE E PÁGINA, lidas na ficha do fabricante. Peça sem folha de instalação lida sai como pendente, com o motivo: nunca um procedimento de memória.
 * ⚠ SEM REPETIR O QUE O MANUAL DO SISTEMA JÁ DIZ. O que serve aos dois mora em HidManual.COMUM e só a ficha da peça mostra de novo (`comum`); no manual sairia duas vezes.
 * ⚠ SÓ CARREGA QUANDO PEDEM (grupo "hidficha" do index.html): a ficha da peça e a geração dos documentos buscam; quem não abre nenhum dos dois não paga.
 * Teste: node tools/test-hid-manual-pecas.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } }
    return null;
  }
  var HM = null, PRONTAS = null;
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }

  /* montada na primeira consulta, e não ao carregar: o painel de peso pede este grupo antes de o js/hidmanual.js existir, e a peça ficaria sem instrução até recarregar a página */
  function pecas() {
    if (PRONTAS) return PRONTAS;
    HM = dep("HidManual", "./hidmanual.js");
    return HM && HM.COMUM ? (PRONTAS = montar()) : [];
  }
  function montar() {
  var Item = HM.Item, Pend = HM.Pend, F = HM.F, C = HM.COMUM;
  var REG = "20-21 (folha 11 do PDF)", CX = "52-53 (folha 27 do PDF)", MULT = "60-61 (folha 31 do PDF)";   /* Tigre, Catálogo Predial: páginas de registros, caixas e ralos, caixas de gordura e inspeção */

  /* `re` casa com o id da ficha técnica (js/hidpecas.js): ac.<registro>.<variante>.<DN> · pc.<peça> · fam.<família>
   * `sis` = em que sistema do manual a peça entra quando a lista de material não diz (a família não traz o sistema) */
  var PECA = [
    { id: "registro_esfera", re: /^(ac\.registro_esfera|fam\.hid-registro-esfera)/, sis: "agua_fria", nome: "Registro de esfera de PVC",
      montagem: [
        Item("Montar com o registro aberto. Soldável: lixar e limpar a bolsa do registro e a ponta do tubo, passar o adesivo nas duas e unir.", F("mono", "3, 4")),
        Item("Soldável: tirar o excesso de adesivo e aguardar 12 h para o teste de pressão.", F("tgcat", REG)),
        Item("Com rosca: passar fita veda-rosca na ponta, pôr a conexão no registro e girar até rosquear por inteiro. Aperto só com a mão, sem ferramenta.", F("mono", "4")),
        Item("Até a hora de montar, guardar na embalagem, em lugar seco, limpo e sem sol; não bater nem deixar cair.", F("mono", "4"))
      ],
      uso: [
        Item("Abre e fecha com 1/4 de volta. Trabalha com até 10 kgf/cm², com água a 20 °C; a água não pode passar de 45 °C.", F("mono", "3")),
        Item("Para consertar: fechar a rede que alimenta o registro e esvaziar o tubo. Nunca desmontar com pressão.", F("mono", "4"))
      ],
      comum: { uso: [C.esferaAneis] } },
    { id: "registro_pvc", re: /^ac\.registro_pressao\.(soldavel|roscavel)/, sis: "agua_fria", nome: "Registro de pressão de PVC",
      montagem: [
        Item("Soldável: lixar com lixa d'água nº 100, limpar com a solução preparadora, passar o adesivo, encaixar de uma vez e dar 1/4 de volta; tirar o excesso e aguardar 12 h para o teste de pressão. Com rosca: vedar com fita veda-rosca.", F("tgcat", REG))
      ],
      uso: [Pend("Uso e manutenção do registro de pressão de PVC.", "a ficha do fabricante não traz; seguir a folha que vem com a peça")] },
    { id: "registro_metal", re: /^(ac\.registro_(gaveta|pressao)\.(bruto|acabamento)|ac\.valvula_retencao\.(bronze|pe_crivo)|fam\.hid-registro-(gaveta|pressao))/, sis: "agua_fria", nome: "Registros e válvulas de metal",
      montagem: [Pend("Montagem dos registros e das válvulas de metal e troca do reparo.", "o catálogo do fabricante traz medidas e pressões, sem instrução de montagem; seguir a folha que vem com a peça")], uso: [] },
    { id: "retencao_pvc", re: /^(ac\.valvula_retencao\.pvc|fam\.hid-sn-valvula-retencao)/, sis: "esgoto", nome: "Válvula de retenção de PVC",
      montagem: [Pend("Montagem e limpeza da válvula de retenção de PVC.", "a ficha do fabricante traz só as medidas; seguir a folha que vem com a peça")], uso: [] },
    /* ficha de caixas e ralos 2019: cada peça tem o seu passo a passo; a Girafácil vem antes da caixa sifonada comum porque já sai de fábrica com as entradas abertas */
    { id: "caixa_girafacil", re: /^fam\.hid-tg-girafacil/, sis: "esgoto", nome: "Caixa sifonada Girafácil",
      montagem: [
        Item("Deixar o lugar sem ponta de ferro, resto de concreto nem pedra. As cinco entradas DN 40 já vêm prontas: girar o corpo até apontar para os tubos.", F("tgcr", "1, 3")),
        Item("Acertar o furo com lima meia-cana e soldar os tubos de entrada com adesivo para PVC. Nunca abrir furo com martelo nem com fogo.", F("tgcr", "3")),
        Item("A saída pode ser soldada ou com anel de vedação. Entradas e saída já têm 2% de caimento.", F("tgcr", "1, 3")),
        Item("Para subir até o piso, prolongar com tubo de esgoto do mesmo DN da caixa (100 ou 150).", F("tgcr", "3"))
      ],
      uso: [
        Item("Limpar tirando a cesta pela lingueta; se precisar, o sifão também sai, pela alça. Devolver os dois no lugar: sem o sifão a caixa perde o fecho hídrico e o cheiro do esgoto volta.", F("tgcr", "1, 4")),
        Item("Se entupir: tirar a grelha, a cesta e o sifão antes de passar o desentupidor próprio para tubo de PVC.", F("tgcr", "4")),
        Item("Água de até 40 °C em uso contínuo.", F("tgcr", "1"))
      ],
      comum: { uso: [C.sifonada] } },
    { id: "antiespuma", re: /^fam\.hid-tg-antiespuma/, sis: "esgoto", nome: "Antiespuma",
      montagem: [
        Item("Tirar a grelha e soltar um pouco a porca do antiespuma. Encaixar na caixa com o ressalto sobre o sifão e pressionar até sobrar lugar para a grelha.", F("tgcr", "3")),
        Item("Apertar a porca e pôr a grelha nivelada com o piso. Se não nivelar, repetir.", F("tgcr", "3"))
      ],
      uso: [Item("Limpar: tirar a grelha, afrouxar a porca, lavar o antiespuma num balde com água, pôr de volta e recolocar a grelha.", F("tgcr", "4"))] },
    { id: "anti_infiltracao", re: /^fam\.hid-tg-anti-infiltracao/, sis: "esgoto", nome: "Anti-infiltração",
      montagem: [
        Item("Com a laje curada, soldar o prolongamento na caixa sifonada. Fazer o contrapiso e, com a massa ainda verde, encaixar o anti-infiltração no prolongamento.", F("tgcr", "3")),
        Item("Levar a manta ou a argamassa polimérica até a aba da peça, como manda o fabricante da impermeabilização.", F("tgcr", "3")),
        Item("Soldar o porta-grelha no anti-infiltração com adesivo para PVC e pôr a grelha.", F("tgcr", "3"))
      ],
      uso: [Item("Bem instalado, não pede manutenção.", F("tgcr", "4"))] },
    { id: "luva_fixadores", re: /^fam\.hid-tg-luva-fixadores/, sis: "esgoto", nome: "Luva simples com fixadores",
      montagem: [
        Item("Antes da concretagem: pregar a luva na fôrma pelos quatro olhais, no ponto do projeto, soldar um pedaço de tubo prolongador e concretar. Depois da desforma, soldar o tubo da caixa.", F("tgcr", "4")),
        Item("Depois da concretagem: prender a luva numa tábua, posicionar no furo, encher a folga com argamassa ou graute e, curada a argamassa, pôr o anel de vedação e o tubo.", F("tgcr", "4"))
      ],
      uso: [] },
    { id: "grelha", re: /^fam\.hid-tg-(grelha|porta-grelha|tampa-cega)/, sis: "esgoto", nome: "Grelha, porta-grelha e tampa",
      montagem: [Item("Tirar da embalagem e encaixar no porta-grelha da caixa ou do ralo.", F("tgcr", "3, 4"))],
      uso: [Item("Limpar com pano, água e detergente. Nada de palha de aço, esponja abrasiva nem saponáceo em pó. Se usar água sanitária no piso, enxaguar bem a grelha.", F("tgcr", "4"))] },
    { id: "prolongamento", re: /^fam\.hid-tg-(prolongamento-cs|adaptador-linear)/, sis: "esgoto", nome: "Prolongamento da caixa e do ralo",
      montagem: [Item("Caixa sifonada DN 100 ou DN 150: usar o prolongamento. Girafácil: usar tubo de esgoto do mesmo DN. Ralo articulado: usar tubo DN 100.", F("tgcr", "3"))],
      uso: [] },
    { id: "caixa_sifonada", re: /^(pc\.(caixa_sifonada|ralo_)|fam\.hid-(caixa-sifonada|ralo$|tg-ralo))/, sis: "esgoto", nome: "Caixa sifonada e ralo",
      montagem: [
        Item("Abrir as entradas com serra-copo do diâmetro da caixa, com a sifonagem fora dela. Nunca abrir a entrada com martelo nem com fogo.", F("amcs", "4", "tgcat", CX)),
        Item("Soldar os tubos de entrada com adesivo para PVC. A saída pode ser soldada ou com anel de vedação na virola da bolsa.", F("amcs", "4", "tgcat", CX)),
        Item("Encaixar a grelha no porta-grelha, alinhada com o piso, fora do lugar onde se pisa. Grelha de plástico só em lugar coberto, sem sol. A grelha de inox tem canto cortante: usar luva.", F("amcs", "3, 4"))
      ],
      uso: [
        Item("De tempos em tempos, com luva, tirar a sujeira do fundo da caixa, jogar no lixo e lavar com água corrente.", F("amcs", "4")),
        Item("Limpar a grelha com flanela, água e detergente neutro. Se usar água sanitária no piso, enxaguar bem a grelha. Nunca usar palha de aço, saponáceo nem produto com ácido.", F("amcs", "4")),
        Item("A água que entra na caixa, em descarga não contínua, não pode passar de 40 °C (Tigre) ou 45 °C (Amanco Wavin): não despejar água fervendo no ralo.", F("tgcat", CX, "amcs", "2"))
      ],
      comum: { uso: [C.sifonada] } },
    { id: "caixa_gordura", re: /^fam\.hid-(caixa-gordura|am-(cesto|sifonagem)-dn300)/, sis: "esgoto", nome: "Caixa de gordura", caixa: true, cesto: true },
    { id: "caixa_inspecao", re: /^(pc\.caixa_inspecao\.pvc|fam\.hid-(caixa-inspecao|caixa-areia))/, sis: "esgoto", nome: "Caixa de inspeção de PVC", caixa: true },
    { id: "caixa_alvenaria", re: /^(pc\.caixa_inspecao\.(alvenaria|premoldado)|fam\.hid-camara-)/, sis: "esgoto", nome: "Caixa de alvenaria ou de concreto",
      montagem: [Pend("Execução da caixa de alvenaria ou de concreto pré-moldado.", "sem manual no acervo; seguir o detalhe da prancha")], uso: [] },
    { id: "caixa_dagua", re: /^fam\.hid-caixa-dagua/, sis: "agua_fria", nome: "Caixa d'água de polietileno",
      montagem: [
        Item("Levar a caixa vazia até o lugar, segurando por todos os olhais, sem bater, sem deixar cair e sem arrastar sobre entulho ou pedra.", F("fxcat", "4")),
        Item("Furar só com serra-copo do tamanho do adaptador, nos painéis planos e nos pontos marcados. Não furar o fundo nem fora desses pontos.", F("fxcat", "5, 6")),
        Item("Maior adaptador na saída: 50 mm nas caixas de 100 a 1.000 L; 60 mm nas de 1.500 a 5.000 L; 110 mm nas de 7.500 a 15.000 L.", F("fxcat", "5")),
        Item("Os tubos da caixa ficam apoiados, sem cimentar nem travar. Se houver bomba, pôr junta flexível ou mangote: a vibração não pode chegar à parede da caixa.", F("fxcat", "6")),
        Item("Encaixar a tampa e pressionar até travar; não precisa de parafuso nem de amarra.", F("fxcat", "7"))
      ],
      uso: [
        Item("Garantia da Fortlev: 5 anos, com a nota fiscal de compra. Não cobre transporte, mau uso, acidente, modificação nem conserto feito por terceiros: guardar a nota junto com este manual.", F("fxcat", "7"))
      ],
      comum: { montagem: [C.caixaBase, C.caixaIcar], uso: [C.caixaLimpeza, C.caixaVistoria] } },
    { id: "tanque", re: /^fam\.hid-reservatorio-tanque/, sis: "agua_fria", nome: "Tanque de polietileno",
      montagem: [
        Item("Levar o tanque vazio, sem bater e sem arrastar sobre entulho ou pedra; acima de 1.000 L, segurar pelas alças. Antes de instalar, limpar por dentro com esponja macia, sabão neutro e água, sem produto químico nem abrasivo.", F("fxtq", "5")),
        Item("Lugar ventilado e com acesso, com 60 cm livres em volta.", F("fxtq", "5")),
        Item("Base de concreto, plana, rígida e nivelada, maior que o fundo e calculada para o tanque cheio. Não apoiar direto no solo, em areia, em base gradeada ou em cruzeta, e não enterrar.", F("fxtq", "6")),
        Item("Furar com serra-copo do tamanho do adaptador, só nos pontos já preparados, e acertar a borda com lixa. Maior adaptador na saída: 50 mm nos tanques de 310 a 2.500 L; os de 5.000 a 15.000 L já vêm com o de 60 mm.", F("fxtq", "6"))
      ],
      uso: [
        Item("Garantia da Fortlev: 5 anos a partir da nota fiscal, se o transporte e a instalação seguirem estas instruções: guardar a nota junto com este manual.", F("fxtq", "7"))
      ] },
    { id: "cisterna", re: /^fam\.hid-cisterna/, sis: "pluvial", nome: "Cisterna", montagem: [], uso: [], comum: { montagem: [C.cisternaBase], uso: [C.cisternaUso] } },
    { id: "loucas_metais", re: /^fam\.hid-(bacia|lavatorio|cuba|pia|tanque-lavar|mictorio|chuveiro|ducha|torneira|misturador|valvula-descarga|caixa-descarga)/, sis: "agua_fria", nome: "Louças e metais",
      montagem: [Pend("Fixação, regulagem e troca de reparo das louças e dos metais.", "o catálogo do fabricante traz medidas e pontos, sem instrução de montagem; seguir a folha que vem com cada peça e guardá-la com este manual")], uso: [] },
    { id: "equipamentos", re: /^fam\.hid-(bomba|pressurizador|pz-(?!base|uniao|ponto)|motobomba|conjunto-reservatorios|aquecedor|boiler|central-agua)/, sis: "agua_fria", nome: "Bombas, pressurizadores e aquecedores",
      montagem: [Pend("Instalação, partida e manutenção da bomba, do pressurizador e do aquecedor.", "vale o manual do modelo instalado, que ainda não foi lido para este documento")], uso: [] }
  ];
  /* gordura e inspeção usam a mesma caixa DN 300 e a mesma ficha: a montagem é uma só, e o cesto só existe na de gordura */
  function caixa300(p) {
    var g = !!p.cesto;
    p.montagem = [
      Item("Pôr a caixa na vala, conferir o alinhamento e o sentido de entrada e saída, tirar e fazer um berço de areia ou de concreto magro com cerca de 10 cm.", F("amcg", "3")),
      Item("Abrir a entrada com serra-copo. O tubo de entrada é soldado; a saída, DN 100, pode ser com anel de vedação.", F("amcg", "3, 4")),
      Item("Assentar a caixa e medir o prolongamento que falta para a tampa ficar no nível do piso, contando os 47 mm do porta-tampa. O prolongador pode ser cortado de 1 em 1 cm.", F("amcg", "4", "tgcat", MULT)),
      Item("Soldar o porta-tampa no corpo com adesivo para PVC e encaixar a tampa antes de concretar em volta. Proteger a tampa com espaçadores ou papelão enquanto o concreto seca, para ela não deformar, e deixar o piso no nível dela.", F("amcg", "4")),
      Item("Bolsa que aceita os dois jeitos de unir: com anel e pasta lubrificante, ou soldada com adesivo, sem o anel.", F("tgcat", MULT))
    ];
    p.uso = (g ? [
      Item("Limpar a cada 6 meses. Tirar a tampa girando e puxando; levantar o cesto pela alça e deixar escorrer; virar o conteúdo num saco e jogar no lixo comum; lavar o cesto com água corrente, encaixar de volta e fechar a tampa.", F("amcg", "6")),
      Item("Não usar ferramenta cortante nem produto químico que ataque o PVC.", F("amcg", "6")),
      Item("O cesto pode ser lavado e usado de novo; gasto, compra-se só o cesto.", F("tgcat", MULT))
    ] : []).concat([
      Item("A tampa aguenta carga leve, até 500 kg (4,9 kN). Não serve para lugar por onde passa carro sem controle de peso, como estacionamento de condomínio.", F("amcg", "4"))
    ]);
    p.comum = { uso: [C.caixasEsgoto] };
  }
  PECA.forEach(function (p) { if (p.caixa) caixa300(p); });
  return PECA;
  }

  function achar(id) { var L = pecas(), i; id = txt(id); for (i = 0; i < L.length; i++) if (L[i].re.test(id)) return L[i]; return null; }

  /* peça com rosca: o adaptador, a luva e o joelho com bucha de latão, e o tubo ou a conexão roscável */
  function temRosca(o) { return /rosca|bucha|adaptador|uniao/i.test(txt(o.tipo) + " " + txt(o.material)); }

  function daPeca(q) {
    q = q || {}; var o = q.obj || {}, out = { montagem: [], uso: [] };
    if (!pecas().length) return out;
    if (q.classe === "tubo" || q.classe === "conexao") {
      var M = HM.MATERIAL[o.material];
      if (!M) { if (o.material) out.montagem.push(HM.Pend("Montagem deste material.", HM.MATERIAL_SEM_FONTE)); return out; }
      var ro = temRosca(o); function vale(i) { return i.se !== "rosca" || ro; }
      out.montagem = M.itens.filter(vale); out.uso = arr(M.uso).filter(vale);
      if (/^pvc_(esgoto|serie_r)$/.test(o.material)) out.uso = out.uso.concat([HM.COMUM.esgotoReparo]);
      return out;
    }
    var id = q.classe === "familia" ? "fam." + txt(q.famId) : txt(q.ficha && q.ficha.id);
    if (/^fam\.hid-(sn-(curvar|adaptador|prolongamento)|tg-(bucha-longa|luva-correr))/.test(id)) return daPeca({ classe: "conexao", obj: { material: /^fam\.hid-tg/.test(id) ? "pvc_serie_r" : "pvc_esgoto" } });   /* conexões de esgoto modeladas como família: monta como a linha delas */
    if (q.classe === "acessorio" && !id) id = "ac." + txt(o.acessorio) + "." + txt(o.variante) + ".";
    var p = achar(id); if (!p) return out;
    ["montagem", "uso"].forEach(function (k) { out[k] = arr(p.comum && p.comum[k]).concat(arr(p[k])); });
    return out;
  }

  /* as peças da obra que entram no sistema `sis` do manual. A louça e o metal aparecem uma vez só, na água fria, com a lista do que há */
  var DO_BIM = { ventilacao: "esgoto" };   /* sistema do modelo → sistema do manual */
  function doSistema(sis, linhas) {
    var out = [];
    pecas().forEach(function (p) {
      var ls = arr(linhas).filter(function (l) { var s = DO_BIM[l.sistema] || l.sistema || p.sis; return l.ficha && s === sis && achar(l.ficha) === p; });
      if (!ls.length || !(p.montagem.length + p.uso.length)) return;   /* só o que é comum: já está no manual do sistema */
      var nomes = {}; ls.forEach(function (l) { nomes[txt(l.produto || l.descricao)] = 1; });
      /* a caixa de gordura e a de inspeção têm a mesma montagem: havendo as duas, a segunda só aponta para a primeira */
      var igual = p.montagem.length ? out.filter(function (x) { return x.montagem.length === p.montagem.length && x.montagem.every(function (i, j) { return i.t === p.montagem[j].t; }); })[0] : null;
      out.push({ id: p.id, nome: p.nome, itens: Object.keys(nomes), montagem: igual ? [] : p.montagem, igualA: igual ? igual.nome : "", uso: p.uso });
    });
    return out;
  }

  var API = { VERSAO: 1, pecas: pecas, daPeca: daPeca, doSistema: doSistema, achar: achar };
  global.HidManualPecas = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
