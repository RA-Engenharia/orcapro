/* =====================================================================
 * hidrota.js — TRAÇADO INTELIGENTE do hidrossanitário, v1 (fase 1b do
 * docs/hidro/PLANO-HIDROSSANITARIO.md). Motor PURO, ES5, Node-testável.
 *
 * Pedido do Rogério (16/10/2026): "tubos parametrizados onde vai ser possível,
 * através de parâmetros, criar traçados inteligentes considerando o melhor
 * fluxo para aquele caso" — a pessoa dá poucos dados, o sistema entende o
 * cenário e devolve a melhor solução, aplicável com um clique.
 *
 *   HidRota.propor(entrada) → { opcoes: [ {estrategia, nome, ops, comprimento,
 *        conexoes, custo, custoRelativo, justificativa[], avisos[], pendencias[]} ],
 *        pendencias[], descartadas[] }
 *
 * As OPÇÕES são ESTRATÉGIAS diferentes (parede × piso × forro), não variações
 * piores da mesma: cada uma é o melhor traçado que aquela estratégia permite.
 * Ordenadas pelo custo (a 1ª nunca é mais cara que as outras). Estratégia que
 * não cabe (enchimento baixo demais para a declividade, viga no caminho,
 * ponto sem rota) NÃO vira opção: vai a `descartadas` com o motivo e o número.
 *
 * COMO TRAÇA (v1 = ambiente molhado → shaft):
 *  1. grade ortogonal em planta (passo + as coordenadas exatas dos pontos) e
 *     A* com custo = comprimento + conexão (curva/tê) + travessia de parede/
 *     laje; porta/abertura, pilar, peça e viga são PROIBIDOS (viga só vira
 *     penalidade com parametros.atravessarViga — furo em viga é decisão do
 *     estrutural, não do traçado). A cota vem depois, da declividade.
 *  2. ESGOTO em árvore: bacia direto ao TQ/ramal; caixa/ralo sifonado no
 *     ramal; lavatório, chuveiro, bidê, ralo seco NA CAIXA SIFONADA; o resto
 *     (pia, tanque…) no ramal. No horizontal, toda curva de 90° vira dois
 *     desvios de 45° e toda junção entra a 45° no sentido do escoamento — o
 *     biminst avisa joelho de 90° no horizontal (NBR 8160). Cotas do TQ para
 *     cima com a declividade mínima de cada DN = a MAIOR entre a tabela
 *     (HidNormas es.declividade_minima) e a regra do modelador
 *     (BimInst.inclinacaoMinima) — o traço nunca nasce com aviso.
 *     COTA DE CONTROLE (19/10/2026): quando o destino é uma caixa de inspeção (destino.entradaMax), a entrada dela manda na
 *     profundidade — a raiz parte dali e a rede sobe com a declividade; o aparelho desce logo na saída e o horizontal chega na
 *     caixa em linha reta, sem degrau (tools/test-hid-esgoto-cota.js). Degrau curto entre duas retas vira diagonal de 45°.
 *  3. VENTILAÇÃO: desconector mais longe do ponto ventilado que a distância
 *     da tabela (es.ventilacao.distancia_maxima) ganha um ramal de ventilação
 *     que sai do ramal dele, sobe e corre até a coluna.
 *  4. ÁGUA FRIA em árvore a partir da coluna/ponto, na cota da estratégia,
 *     descendo/subindo a cada ponto; registro de gaveta no início do ramal de
 *     cada ambiente; afastamento do esgoto (gate do nó + conferência 3D).
 *
 * ⚠ NENHUM valor de norma aqui (tools/test-hid-sem-numero-magico.js): DN
 *   mínimo, UHC, declividade e distância de ventilação vêm do HidNormas; os
 *   números deste arquivo são GEOMETRIA e PESOS da busca (marcados hid:ok),
 *   todos trocáveis em entrada.parametros e declarados na justificativa.
 * ⚠ Faltou tabela → pendência com a chave; o traço segue só onde há regra do
 *   próprio modelador (declividade do biminst) e diz isso no texto.
 * ⚠ As ops geradas são as do biminst (trecho / acessorio): o teste prova que
 *   o biminst aceita todas e que a verificação dele não acusa inclinação,
 *   joelho de 90° no horizontal nem sistemas misturados.
 *
 * Formato da entrada: docs no fim do arquivo (ENTRADA) e no
 * tools/test-hid-rota.js (cenários completos).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  function BI() { return dep("BimInst", "./biminst.js"); }
  /* SAÍDA DO ESGOTO DO APARELHO (06/11/2026, pedido do Rogério: "agora eu quero um joelho"): na descida do aparelho até o ramal, o nó
     vertical ↔ horizontal é CURVA LONGA 90° (padrão, NBR 8160 — projeto antigo não muda) ou JOELHO 90°. A escolha fica na instância do
     aparelho (parâmetro CHAVE_SAIDA_ES) e o Traçar automaticamente a respeita de novo. */
  var CHAVE_SAIDA_ES = "Saida_esgoto", SAIDA_CURVA = "curva", SAIDA_JOELHO = "joelho";
  function saidaEsgoto(v) { v = v && typeof v === "object" && v.inst ? v.inst[CHAVE_SAIDA_ES] : (v && typeof v === "object" ? v[CHAVE_SAIDA_ES] : v); return /^joelho/i.test(String(v == null ? "" : v)) ? SAIDA_JOELHO : SAIDA_CURVA; }
  /* as opções da saída por SISTEMA (a UI): só o esgoto e o pluvial têm curva longa × joelho; na água fria e na quente o joelho já é o padrão
     (nada a escolher), e a ventilação segue a regra do nó */
  function opcoesSaida(sistema) {
    return sistema === "esgoto" || sistema === "pluvial" ? [{ id: SAIDA_CURVA, rotulo: "Curva longa 90°", tipo: "curva90" }, { id: SAIDA_JOELHO, rotulo: "Joelho 90°", tipo: "joelho90" }] : [];
  }
  /* a perna do joelho 90° de esgoto no DN (m): a cota z do catálogo do produto (js/biminstgeodados.js); null se a peça não existe nesse DN */
  function pernaJoelho(dn) {
    var G = dep("HidGeo", "./biminstgeo.js"), B = BI(), d = Math.round(dn); if (!G || !G.cotasConexao || !B || !B.conexaoNoCatalogo || !(B.conexaoNoCatalogo("pvc_esgoto", "joelho90", d) || (B.joelhoOrcado && B.joelhoOrcado("joelho90", "pvc_esgoto", d, "esgoto", "ramal")))) return null;
    try { var c = G.cotasConexao("pvc_esgoto", "joelho90", d); return c && c.z > 0 ? c.z / 1000 : null; } catch (e) { return null; }   // hid:ok mm → m
  }
  /* o nó da descida é um canto simples (a descida + o ramal que sai, nada mais) e o ramal que sai é horizontal */
  function joelhoNoPe(arv, n, dnS) {
    if (n.entram.length || n.sai == null || pernaJoelho(dnS) == null) return false;
    var a = arv.arestas[n.sai], A = arv.nos[a.de], Bn = arv.nos[a.para], L = d2(A, Bn);
    return L > EPS && Math.abs((arv.Y ? arv.Y[a.de] - arv.Y[a.para] : 0)) < L;
  }
  /* CINTA NÃO É BLOQUEIO (06/11/2026, decisão do Rogério, regra de projeto da RA): toda parede tem viga baldrame embaixo e CINTA em cima, e a
     tubulação passa EMBUTIDA dentro da cinta. Exceção: o tubo com DN acima do limite (parametros.limite_dn_embutir_cinta_mm, padrão 50 mm) NÃO
     passa na cinta — o vertical vai num SHAFT ao lado, no canto da parede (shaftNoCanto). A VIGA continua bloqueio (B2b: barrilete nunca fura
     viga); só a peça que o modelo marca como cinta (cinta:true, função/classe "cinta de amarração", ou a marca CI/CB) é passável. */
  var LIMITE_DN_CINTA_MM = 50;   // hid:ok padrão do projeto RA: até DN 50 embute na cinta (ajustável por parametros.limite_dn_embutir_cinta_mm)
  /* viga de BALDRAME (fundação sob a parede): função/nome com "baldrame", ou a marca VB / VB1 / VB-2 */
  function ehBaldrame(c) {
    if (!c) return false;
    if (c.baldrame === true) return true;
    var f = [c.funcao, c.funcaoViga, c.tipoViga, c.classe, c.subtipo, c.categoria, c.uso, c.nome, c.rotulo].map(txt).join(" ");
    if (/baldrame/i.test(f)) return true;
    return [c.marca, c.rotulo, c.nome].some(function (q) { return /^\s*vb([-_ .]?\d+\w*)?\s*$/i.test(txt(q)); });
  }
  function ehCinta(c) {
    if (!c) return false;
    if (c.cinta === true) return true;
    var f = [c.funcao, c.funcaoViga, c.tipoViga, c.classe, c.subtipo, c.categoria, c.uso].map(txt).join(" ");
    if (/cinta|amarra[cç]/i.test(f)) return true;
    return [c.marca, c.rotulo, c.nome, c.id].some(function (q) { return /^\s*(cinta(\W.*)?|c[ib]([-_ .]?\d+\w*)?)\s*$/i.test(txt(q)); });
  }
  function limiteCintaMm(P) { var v = num(P && (P.limiteDnCintaMm != null ? P.limiteDnCintaMm : (P.limite_dn_embutir_cinta_mm != null ? P.limite_dn_embutir_cinta_mm : P.limiteDnEmbutirCintaMm)), LIMITE_DN_CINTA_MM); return v > 0 ? v : LIMITE_DN_CINTA_MM; }
  /* o tubo de `dnMm` passa embutido nessa cinta? (DN ≤ limite) */
  function cintaPassa(dnMm, P) { return num(dnMm, 0) <= limiteCintaMm(P) + EPS; }
  function NN() { return dep("HidNormas", "./hidnormas.js"); }
  /* CRITÉRIO DE PROJETISTA (18/10/2026, js/hidcriterios.js): as zonas de porta/janela (vão + verga + contraverga) e o
     AUDITOR que roda sobre cada estratégia — o que ele chama de PROIBIDO descarta a estratégia; o resto vira custo */
  function HC() { return dep("HidCriterios", "./hidcriterios.js"); }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function txt(v) { return v == null ? "" : String(v); }
  function copia(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  var EPS = 1e-6;              // hid:ok tolerância numérica
  var CASAS = 10000;           // hid:ok o biminst grava as cotas com 4 casas (0,1 mm)
  var INF = Infinity;
  function r4(v) { return Math.round(v * CASAS) / CASAS; }
  /* arredondar a cota de MONTANTE para cima (e a raiz para baixo) mantém a
     declividade ≥ a mínima depois das 4 casas — arredondar ao mais próximo
     tirava até 0,1% num trecho de 10 cm e o biminst acusava "abaixo da mínima" */
  function teto4(v) { return Math.ceil(v * CASAS - EPS) / CASAS; }
  function chao4(v) { return Math.floor(v * CASAS + EPS) / CASAS; }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  /* raio do tubo em metros a partir do DN em mm */
  function raio(dn) { return dn / 1000 / 2; }
  /* ⚠ "PROBLEMA SEMPRE COM SOLUÇÃO" (regra do produto, 15/10/2026): todo aviso, pendência e
     descarte leva o texto, ONDE (ids do modelo ou pontos {x,y,z}) e, quando existe, a AÇÃO que
     resolve — a tela liga "Mostrar no 3D" e "Corrigir" sem interpretar o texto */
  function prob(texto, elementos, acao) { var o = { texto: texto, elementos: arr(elementos).filter(function (e) { return e != null; }) }; if (acao) o.acao = acao; return o; }
  function falha(texto, elementos, acao) { var o = prob(texto, elementos, acao); o.erro = texto; return o; }
  /* aviso da COTA PELO FLUXO (a partida mais funda que o cobrimento mínimo; a queda antes da caixa): marcado para o
     js/hidambiente.js repassar ao usuário — os avisos do traçado não chegam ao Traçar automaticamente (revisão frente A, 20/10/2026) */
  function probFluxo(texto, elementos, acao) { var o = prob(texto, elementos, acao); o.chave = "rota.cota_fluxo"; return o; }
  function pend(chave, motivo, elementos, acao) { var o = prob(motivo, elementos, acao); o.chave = chave; o.motivo = motivo; return o; }
  var pend0 = pend;   /* o propor tem um "pend" local (a lista); este é o construtor */
  /* coordenada no TEXTO sempre no mundo: a busca roda em coordenadas locais (ver propor) */
  var ORIG = { x: 0, z: 0 };
  function fxz(x, z) { return "(" + f2(x + ORIG.x) + "; " + f2(z + ORIG.z) + ")"; }
  function pt3(x, y, z) { return { x: r4(x), y: y == null ? null : r4(y), z: r4(z) }; }
  function cmAcima(v) { return Math.ceil(v * 100 - EPS) / 100; }
  function fcm(v) { return String(Math.round(v * 100)); }

  /* ⚠ GEOMETRIA E PRÁTICA (não é norma). Cada um pode vir em
     entrada.parametros; o que não veio é listado na justificativa como
     "assumido" — recado que mente é pior que recado nenhum. */
  var GEO = {
    passo: 0.05,               // hid:ok grade da busca (m)
    margem: 0.6,               // hid:ok área de busca além dos pontos (m)
    chanfro: 0.15,             // hid:ok perna do desvio de 45° do esgoto (m)
    margemNo: 0.08,            // hid:ok distância mínima entre nós (folgada sobre os 2 cm do biminst)
    quedaMin: 0.05,            // hid:ok descida mínima do ponto do aparelho até o ramal (m)
    folga: 0.03,               // hid:ok folga do tubo até obstáculo e entre tubos do mesmo sistema (m)
    cobrimento: 0.02,          // hid:ok argamassa sobre o tubo / acima do forro (m)
    alturaEnchimento: 0.30,    // hid:ok enchimento do piso do ambiente molhado (m)
    reservaVentilacao: 0,      // hid:ok faixa livre sob o piso ACIMA do esgoto, para a ventilação passar por cima (m; o HidAmbiente põe no andar do prédio)
    alturaRamalAF: 1.20,       // hid:ok ramal de água fria na parede, acima do piso (m)
    peDireito: 2.50,           // hid:ok do piso ao forro do ambiente (m)
    alturaPlenoInferior: 0.40, // hid:ok da laje ao forro do pavimento de baixo (m)
    alturaVentForro: 0.25,     // hid:ok ramal de ventilação acima do forro do ambiente (m)
    espacamentoEntradas: 0.10, // hid:ok entre duas entradas no mesmo TQ/coluna (m)
    afastamento: 0.10,         // hid:ok água fria × esgoto/ventilação, livre (m)
    distanciaRegistro: 0.20,   // hid:ok do início do ramal ao registro (m)
    tolFace: 0.05,             // hid:ok ponto do aparelho até a face da parede (m)
    raioTerminal: 0.30,        // hid:ok em volta da coluna/TQ (dentro do shaft) a busca é livre (m)
    recuoCaixaGordura: 0.50,   // hid:ok caixa de gordura PROPOSTA: da face externa da obra até a borda da caixa (m)
    embutir: 0.05,             // hid:ok eixo do tubo EMBUTIDO atrás da face da parede, no ponto de parede do aparelho (m)
    maxEstados: 400000         // hid:ok guarda da busca
  };
  /* pesos da busca em METROS EQUIVALENTES: uma conexão "vale" meio metro de
     tubo, furar parede um metro, laje um metro e meio. Heurística de projeto
     (não de norma), trocável em parametros.pesos. */
  var PESOS = { conexao: 0.5, parede: 1.0, laje: 1.5, viga: 5.0, proximidade: 0.3, interferencia: 2.0, criterio: 1.0 };   // hid:ok

  var ESTRATEGIAS = {
    parede: { nome: "Embutido na parede", af: "parede", es: "enchimento",
              texto: "água fria embutida na parede na altura do ramal, descendo a cada ponto; esgoto no enchimento do piso" },
    piso:   { nome: "Pelo piso (enchimento)", af: "enchimento", es: "enchimento",
              texto: "água fria e esgoto no enchimento do piso; a água sobe a cada ponto" },
    forro:  { nome: "Pelo forro", af: "forro", es: "forroInferior",
              texto: "água fria no forro do ambiente, descendo a cada ponto; esgoto sob a laje, no forro do pavimento de baixo" }
  };
  /* ⚠ ESGOTO NO FORRO NÃO LEVA A ÁGUA JUNTO (27/12/2026, sobrado). No andar sem rebaixo o esgoto só cabe sob a laje, e a única estratégia que faz isso corria também a água no forro
     do próprio banheiro: nos dois banheiros de cima ela saiu por FORA da fachada, com um toco de 25 cm e uma descida em cada louça. A água continua na parede, como no térreo. */
  var FORRO_PAREDE = { nome: "Esgoto pelo forro de baixo, água na parede", af: "parede", es: "forroInferior",
                       texto: "água fria embutida na parede na altura do ramal; esgoto sob a laje, no forro do pavimento de baixo" };
  function estDe(chave, P) { return chave === "forro" && P && P.aguaNaParede ? FORRO_PAREDE : ESTRATEGIAS[chave]; }
  var ORDEM = ["parede", "piso", "forro"];
  var DEGRAU_RETO = 0.05;   // hid:ok até 5 cm de desencontro entre as duas peças o tubo vai reto
  var DIRETO_MAX = 1.0;   // hid:ok até 1 m de afastamento a caixa vai numa diagonal só até o ramal; mais longe a diagonal atravessa o cômodo e tranca a passagem dos outros
  var VOLTA = { fator: 1.5, sobra: 0.40 }, MAX_ORDENS = 6, MAX_MEMO = 40, memoOrdem = {}, memoOrdemN = 0;   // hid:ok ramal que dá volta: 1,5 × a distância em L + 40 cm; até 6 ordens refeitas
  var BATIDA = 0.002, CUSTO_BATIDA = 20;   // hid:ok 2 mm: encostar não é bater; 20 m equivalentes por batida no tubo que já está no modelo
  var RAMAL_BAIXO = { min: 0.35, max: 1.25, usual: 0.60, degrau: 0.09 };   // hid:ok altura do ramal baixo (m do piso): a do ponto das louças; sem nenhuma na faixa, a do lavatório; degrau: a menor diferença de altura entre o ramal e a torneira em que cabem o tê e o joelho

  /* quem vai para onde no esgoto (regra qualitativa — NBR 8160, sem número) */
  var BACIA = { bacia_caixa_acoplada: 1, bacia_valvula: 1 };
  var RECEPTOR = { caixa_sifonada: 1, ralo_sifonado: 1 };
  /* a peça que é o ponto de um APARELHO da Tabela 3 da NBR 8160 (o pé da espera da máquina de lavar roupa, 11/12/2026): a folha dela vale como a máquina (3 UHC, DN 50, paraCaixa), não como ralo */
  var PECA_APARELHO = { espera_maquina: "maquina_lavar_roupa" };
  /* ⚠ máquina de lavar não tem sifão: sem desconector o gás do esgoto volta pela mangueira (NBR 8160 —
     todo aparelho do esgoto primário tem desconector). Vai à caixa sifonada; sem caixa, pendência inserirPeca */
  var PARA_CAIXA = { lavatorio: 1, chuveiro: 1, chuveiro_eletrico: 1, bide: 1, banheira: 1, ralo_seco: 1, maquina_lavar_roupa: 1, maquina_lavar_louca: 1 };   // rota:paraCaixa
  /* ⚠ DECISÃO DO RT (17/10/2026): a pia de cozinha SEMPRE vai à caixa de gordura — nunca ao ramal
     do banheiro nem ao TQ de esgoto (a revisão achou a pia no ramal da bacia sem aviso). Tanque e
     máquina de louça entram quando o projeto pedir (parametros.paraCaixaGordura). */
  var PARA_GORDURA = ["pia_cozinha"];
  var FAM_GORDURA = "hid-caixa-gordura", DEGRAU_CG = 0.15;   // hid:ok 15 cm: o degrau em S na boca da caixa, menor que duas curvas de 45° com as bolsas
  var NUNCA_NA_GORDURA = ["tanque", "maquina_lavar_roupa"];   /* nunca na caixa de gordura, nem a montante dela (regra de projeto da RA) */
  var SIFAO_PROPRIO = { bacia_caixa_acoplada: 1, bacia_valvula: 1, lavatorio: 1, pia_cozinha: 1, tanque: 1, mictorio: 1, bide: 1 };
  var REGISTRO_FAM = "ra-registro-gaveta";

  /* =============================================== GEOMETRIA 2D (planta x,z) */
  function d2(a, b) { var dx = a.x - b.x, dz = a.z - b.z; return Math.sqrt(dx * dx + dz * dz); }
  function d3(a, b) { var dx = a.x - b.x, dy = a.y - b.y, dz = a.z - b.z; return Math.sqrt(dx * dx + dy * dy + dz * dz); }
  function dentroPoli2(p, L) { var c = false; for (var i = 0, j = L.length - 1; i < L.length; j = i++) { var a = L[i], b = L[j]; if ((a.z > p.z) !== (b.z > p.z) && p.x < (b.x - a.x) * (p.z - a.z) / (b.z - a.z) + a.x) c = !c; } return c; }
  function bordaPoli2(p, L) { var m = INF; for (var i = 0, j = L.length - 1; i < L.length; j = i++) m = Math.min(m, ptSeg2(p, L[j], L[i]).d); return m; }
  function un2(a, b) { var L = d2(a, b) || 1; return { x: (b.x - a.x) / L, z: (b.z - a.z) / L }; }
  function ptSeg2(p, a, b) {
    var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((p.x - a.x) * dx + (p.z - a.z) * dz) / L2 : 0;
    t = Math.max(0, Math.min(1, t));
    var ex = p.x - (a.x + dx * t), ez = p.z - (a.z + dz * t);
    return { d: Math.sqrt(ex * ex + ez * ez), t: t };
  }
  function cruza2(a, b, c, d) {
    function o(p, q, r) { var v = (q.x - p.x) * (r.z - p.z) - (q.z - p.z) * (r.x - p.x); return Math.abs(v) < EPS ? 0 : (v > 0 ? 1 : -1); }
    var o1 = o(a, b, c), o2 = o(a, b, d), o3 = o(c, d, a), o4 = o(c, d, b);
    return o1 !== o2 && o3 !== o4 && o1 !== 0 && o2 !== 0 && o3 !== 0 && o4 !== 0;
  }
  function segSeg2(a, b, c, d) {
    if (cruza2(a, b, c, d)) return 0;
    return Math.min(ptSeg2(a, c, d).d, ptSeg2(b, c, d).d, ptSeg2(c, a, b).d, ptSeg2(d, a, b).d);
  }
  /* segSeg2(a,b,c,d) < lim, com a recusa barata pela caixa dos dois segmentos (a busca pergunta isto centenas de milhares de vezes) */
  function segPerto2(a, b, c, d, lim) {
    if (Math.min(a.x, b.x) - Math.max(c.x, d.x) >= lim || Math.min(c.x, d.x) - Math.max(a.x, b.x) >= lim || Math.min(a.z, b.z) - Math.max(c.z, d.z) >= lim || Math.min(c.z, d.z) - Math.max(a.z, b.z) >= lim) return false;
    return segSeg2(a, b, c, d) < lim;
  }
  /* distância 3D entre segmentos (pontos mais próximos, forma fechada) */
  function segSeg3(p1, q1, p2, q2) {
    function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
    function dot(a, b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
    var d1 = sub(q1, p1), dd = sub(q2, p2), r = sub(p1, p2), a = dot(d1, d1), e = dot(dd, dd), f = dot(dd, r), s, t;
    if (a <= EPS && e <= EPS) return d3(p1, p2);
    if (a <= EPS) { s = 0; t = Math.max(0, Math.min(1, f / e)); }
    else {
      var c = dot(d1, r);
      if (e <= EPS) { t = 0; s = Math.max(0, Math.min(1, -c / a)); }
      else {
        var b = dot(d1, dd), den = a * e - b * b;
        s = den > EPS ? Math.max(0, Math.min(1, (b * f - c * e) / den)) : 0;
        t = (b * s + f) / e;
        if (t < 0) { t = 0; s = Math.max(0, Math.min(1, -c / a)); }
        else if (t > 1) { t = 1; s = Math.max(0, Math.min(1, (b - c) / a)); }
      }
    }
    var c1 = { x: p1.x + d1.x * s, y: p1.y + d1.y * s, z: p1.z + d1.z * s }, c2 = { x: p2.x + dd.x * t, y: p2.y + dd.y * t, z: p2.z + dd.z * t };
    return d3(c1, c2);
  }

  /* retângulo orientado em planta: centro, eixo u (comprimento), meia largura/comprimento */
  function retSeg(p1, p2, largura) {
    if (!p1 || !p2) return null;
    var a = { x: num(p1.x, NaN), z: num(p1.z, NaN) }, b = { x: num(p2.x, NaN), z: num(p2.z, NaN) };
    if (!isFinite(a.x) || !isFinite(a.z) || !isFinite(b.x) || !isFinite(b.z)) return null;
    var L = d2(a, b); if (!(L > EPS) || !(largura > 0)) return null;
    var u = un2(a, b);
    return { cx: (a.x + b.x) / 2, cz: (a.z + b.z) / 2, ux: u.x, uz: u.z, hl: L / 2, hw: largura / 2, p1: a, p2: b };
  }
  function retCentro(x, z, comp, larg, rotY) {
    var c = Math.cos(num(rotY, 0)), s = Math.sin(num(rotY, 0));
    return { cx: x, cz: z, ux: c, uz: -s, hl: comp / 2, hw: larg / 2 };
  }
  function local(o, x, z) { var dx = x - o.cx, dz = z - o.cz; return { u: dx * o.ux + dz * o.uz, v: -dx * o.uz + dz * o.ux }; }
  /* ⚠ dentro e corta fazem a conta de `local` sem criar objeto (30/12/2026, o banheiro de 3 peças levava 13 min: 40% do tempo era `local`). A conta é a MESMA, na mesma ordem */
  function dentro(o, x, z, inf) { var dx = x - o.cx, dz = z - o.cz; return Math.abs(dx * o.ux + dz * o.uz) <= o.hl + inf + EPS && Math.abs(-dx * o.uz + dz * o.ux) <= o.hw + inf + EPS; }
  /* a caixa do retângulo inflado, com os eixos da planta: quem está fora dela não encosta nele (a sobra de 1 mm cobre o arredondamento) */
  function caixaDe(ob, inf) {
    var u = Math.abs(ob.ux), w = Math.abs(ob.uz), H = ob.hl + inf, V = ob.hw + inf, ex = H * u + V * w + FOLGA_LIMITE, ez = H * w + V * u + FOLGA_LIMITE;
    return { ob: ob, x0: ob.cx - ex, x1: ob.cx + ex, z0: ob.cz - ez, z1: ob.cz + ez };
  }
  /* o segmento a-b entra no retângulo (inflado) com comprimento positivo? (Liang–Barsky) */
  function corta(o, a, b, inf) {
    var ax = a.x - o.cx, az = a.z - o.cz, bx = b.x - o.cx, bz = b.z - o.cz, pu = ax * o.ux + az * o.uz, qu = bx * o.ux + bz * o.uz, H = o.hl + inf;
    if ((pu > H + EPS && qu > H + EPS) || (pu < -H - EPS && qu < -H - EPS)) return false;
    var pv = -ax * o.uz + az * o.ux, qv = -bx * o.uz + bz * o.ux, W = o.hw + inf;
    if ((pv > W + EPS && qv > W + EPS) || (pv < -W - EPS && qv < -W - EPS)) return false;
    var du = qu - pu, dv = qv - pv, t0 = 0, t1 = 1, r;
    if (Math.abs(du) < EPS) { if (pu + H < -EPS || H - pu < -EPS) return false; }
    else {
      r = (du > 0 ? pu + H : H - pu) / -Math.abs(du); if (r > t1) return false; if (r > t0) t0 = r;
      r = (du > 0 ? H - pu : pu + H) / Math.abs(du); if (r < t0) return false; if (r < t1) t1 = r;
    }
    if (Math.abs(dv) < EPS) { if (pv + W < -EPS || W - pv < -EPS) return false; }
    else {
      r = (dv > 0 ? pv + W : W - pv) / -Math.abs(dv); if (r > t1) return false; if (r > t0) t0 = r;
      r = (dv > 0 ? W - pv : pv + W) / Math.abs(dv); if (r < t0) return false; if (r < t1) t1 = r;
    }
    return t1 - t0 > EPS;
  }
  function faixaCruza(y0, y1, b0, b1) { return y0 < b1 - EPS && y1 > b0 + EPS; }

  /* ================================================== PARÂMETROS / ENTRADA */
  function parametros(e) {
    var src = (e && e.parametros) || {}, p = { assumidos: [] };
    Object.keys(GEO).forEach(function (k) {
      p[k] = num(src[k], GEO[k]);
      if (src[k] == null && k !== "maxEstados" && k !== "margem") p.assumidos.push(k);
    });
    p.pesos = {}; Object.keys(PESOS).forEach(function (k) { p.pesos[k] = num((src.pesos || {})[k], PESOS[k]); });
    p.estrategias = arr(src.estrategias).filter(function (s) { return ESTRATEGIAS[s]; });
    if (!p.estrategias.length) p.estrategias = ORDEM.slice();
    p.terreo = !!src.terreo;
    p.rapido = !!src.rapido;   /* perf 16/11/2026: o usuário posicionou os destinos — só a 1ª estratégia que fecha (as outras o Tab calcula sob demanda) */
    p.reservaTe = src.reservaTe === true;   /* rota:reservaTe — só quando o ambiente não achou onde o tê da ventilação cabe (js/hidambiente.js refaz com isto ligado): a escadinha de 45° do ramal ganha o trecho que comporta o tê */
    p.atravessarViga = !!src.atravessarViga;
    p.unirNaCaixa = arr(src.unirNaCaixa).map(String);   /* os 2 aparelhos que chegam à caixa sifonada num ramal só (js/hidambiente.js: o ralo do box que contornava a caixa) */
    p.margemAmpla = num(src.margemAmpla, MARGEM_AMPLA);   /* rota:margemAmpla — 0 desliga a 2ª busca */
    p.tracadoParcial = src.tracadoParcial === true;   /* rota:parcial — só quem pede (o Traçar automaticamente do ambiente, js/hidambiente.js); ⚠ ligado por padrão quebrava test-hid-predio-interferencia e test-hid-aq-h6 (o parcial no meio das tentativas trocava a opção inteira de outro andar pela parcial) */
    p.rasaAgua = src.rasaAgua !== false;   /* o trilho/soleira de porta de correr (família embutida até 6 cm no contrapiso) não barra a água fria no enchimento: o tubo passa por baixo dele (false = o de antes) */
    p.chegadaPrumo = src.chegadaPrumo !== false;   /* a chegada perpendicular no prumo do alvo vale mesmo com o último nó a poucos mm do ramal (false = o de antes) */
    p.transposicao = src.transposicao !== false;   /* a curva de transposição (js/biminsttransp.js) no traçado da água; false = só o desvio de sempre */
    p.limiteDnCintaMm = num(src.limite_dn_embutir_cinta_mm != null ? src.limite_dn_embutir_cinta_mm : src.limiteDnEmbutirCintaMm, LIMITE_DN_CINTA_MM);   /* cinta: até este DN (mm) o tubo embute */
    p.embutirExtraAF = Math.max(0, num(src.embutirExtraAF, 0));   /* v3-água: com aquecedor no modelo a água fria corre uma camada MAIS FUNDO que a quente (embutir + este extra) */
    p.dn = src.dn || {};
    p.declividade = num(src.declividade, 0);
    p.prefixo = txt(src.prefixo) || "hr-";
    p.cotaForroInferior = num(src.cotaForroInferior, null);
    p.cotaVentilacao = num(src.cotaVentilacao, null);
    p.criterios = src;   /* os parâmetros do auditor (js/hidcriterios.js, mesmos nomes: folgaVao, transpasseVerga…) */
    p.paraCaixaGordura = arr(src.paraCaixaGordura).length ? arr(src.paraCaixaGordura).map(String) : PARA_GORDURA.slice();
    /* CAIXA DE GORDURA (decisão do Rogério, 06/11/2026): o tanque e a máquina de lavar roupa NUNCA deságuam na caixa de gordura nem num trecho a
       montante dela — ela recebe só a pia de cozinha e afins. Depois da caixa, a saída dela e o ramal do tanque podem cair na MESMA caixa de inspeção. */
    p.gorduraRecusada = p.paraCaixaGordura.filter(function (k) { return NUNCA_NA_GORDURA.indexOf(k) >= 0; });
    p.paraCaixaGordura = p.paraCaixaGordura.filter(function (k) { return NUNCA_NA_GORDURA.indexOf(k) < 0; });
    p.areaTecnica = src.areaTecnica && isFinite(num(src.areaTecnica.x, NaN)) && isFinite(num(src.areaTecnica.z, NaN)) ? { x: r4(num(src.areaTecnica.x, 0)), z: r4(num(src.areaTecnica.z, 0)), auto: !!src.areaTecnica.auto } : null;
    var B = BI(), mat = src.material || (e && e.material) || {};
    p.material = {};
    ["esgoto", "agua_fria", "ventilacao"].forEach(function (s) {
      var S = B.SISTEMAS[s]; p.material[s] = S.materiais.indexOf(mat[s]) >= 0 ? mat[s] : S.material;
    });
    return p;
  }
  var ROTULO_GEO = {
    passo: "grade da busca", chanfro: "perna do desvio de 45°", margemNo: "distância mínima entre nós", quedaMin: "descida mínima do ponto ao ramal",
    folga: "folga a obstáculos", cobrimento: "cobrimento do tubo", alturaEnchimento: "altura do enchimento", reservaVentilacao: "faixa da ventilação acima do esgoto no enchimento", alturaRamalAF: "altura do ramal de água na parede",
    peDireito: "pé-direito", alturaPlenoInferior: "pleno do forro de baixo", alturaVentForro: "ventilação acima do forro",
    espacamentoEntradas: "espaçamento entre entradas no TQ/coluna", afastamento: "afastamento água × esgoto", distanciaRegistro: "posição do registro",
    tolFace: "tolerância ponto × face da parede", raioTerminal: "raio livre em volta da coluna/TQ", recuoCaixaGordura: "recuo da caixa de gordura proposta",
    embutir: "tubo embutido atrás da face (ponto de parede)"
  };

  function ponto3(p) { return p && isFinite(num(p.x, NaN)) && isFinite(num(p.y, NaN)) && isFinite(num(p.z, NaN)) ? { x: r4(num(p.x, 0)), y: r4(num(p.y, 0)), z: r4(num(p.z, 0)) } : null; }

  var MICRO_DENTE = 0.01;  // hid:ok abaixo de 1 cm o desvio na saída do ponto é desencontro de medida, não traçado (a descida absorve)
  var FACE_PERTO = 0.05;   // hid:ok ponto até 5 cm à frente da face conta como "na parede" (sem parede.d)
  function normEntrada(e, P, pend) {
    var B = BI(), out = { aparelhos: [], pecas: [], grupos: [], destinos: e.destinos || {} };
    /* B3 (06/11/2026, conexões mínimas): o ponto de parede SEM a distância até a face (parede.d — a família importada da Casa 487) media o
       eixo embutido do PONTO, não da face: o lavatório ficava 6,4 mm fora do eixo da espera do chuveiro (medida da face pelo kit) e o ramal
       ganhava um "dente" de 6,4 mm (NO_COM_FOLGA). Sem `d`, a distância vem da parede do modelo em que o ponto encosta (a normal paralela à
       da parede, o ponto até 5 cm à frente da face). */
    var paredesN = arr(e.obstaculos && e.obstaculos.paredes).map(function (w) { var b = w && w.p1 && w.p2 ? retSeg(w.p1, w.p2, num(w.espessura, 0)) : null; return b; }).filter(Boolean);
    function faceDist(p, nx, nz) {
      var melhor = null;
      paredesN.forEach(function (w) {
        if (Math.abs(nx * w.uz - nz * w.ux) < 1 - 1e-3) return;   /* a normal do ponto tem de ser a da parede */   // hid:ok tolerância de paralelismo
        var q = local(w, p.x, p.z); if (Math.abs(q.u) > w.hl + EPS) return;
        var dd = Math.abs(q.v) - w.hw; if (dd < -EPS || dd > FACE_PERTO) return;
        if (melhor == null || dd < melhor) melhor = dd;
      });
      return melhor == null ? 0 : r4(melhor);
    }
    var defGrupos = {}; arr(e.grupos).forEach(function (g) { if (g && g.id != null) defGrupos[String(g.id)] = g; });
    arr(e.aparelhos).forEach(function (a) {
      if (!a || a.id == null) return;
      var cs = arr(a.conectores).map(function (c) {
        var p = ponto3(c); if (!p || !B.SISTEMAS[c.sistema]) return null;
        var o = { id: txt(c.id || c.sistema), sistema: c.sistema, dn: num(c.dn, 0), x: p.x, y: p.y, z: p.z };
        /* ⚠ PONTO DE PAREDE (QUALIDADE VISUAL 2, 17/10/2026): o tubo chega por DENTRO da parede — a
           descida/subida corre no eixo embutido (embutir atrás da face) e um toco perpendicular sai no
           ponto. Antes a vertical corria NA face e atravessava a coluna do lavatório e a caixa acoplada
           (print do Rogério). `ponta` = o ponto real; x/z passam a ser o eixo embutido. */
        var n = c.parede, nx = n ? num(n.x, NaN) : NaN, nz = n ? num(n.z, NaN) : NaN, L = Math.sqrt(nx * nx + nz * nz);
        var dFace = n && n.d != null ? num(n.d, 0) : (L > EPS ? faceDist(p, nx / L, nz / L) : 0);
        var e = P.embutir + Math.max(0, dFace);   /* medido da FACE da parede (o ponto pode estar uns mm à frente dela) */
        /* N23 EMBUTIDO (26/10/2026, js/biminstembutido.js encaixe): a parede que não comporta o eixo a `embutir` da face (fina para o DE +
           cobrimento) manda a profundidade do eixo — `prof` = do ponto até o eixo; parede comum não traz `prof` (o de sempre) */
        /* (prof < 0 = a instalação APARENTE escolhida pelo usuário: o eixo à FRENTE da face, o tubo sobreposto à parede) */
        if (n && n.prof != null && isFinite(num(n.prof, NaN)) && num(n.prof, 0) !== 0) e = num(n.prof, 0);
        else if (c.sistema === "agua_fria") e += P.embutirExtraAF;   /* v3-água: a camada funda da água fria (ver hidambiente reservaAQ) */
        if (L > EPS) o.nPar = { x: nx / L, z: nz / L };   /* a normal que entra na parede */
        if (P.embutir > 0 && L > EPS) { o.ponta = { x: p.x, y: p.y, z: p.z }; o.x = r4(p.x + nx / L * e); o.z = r4(p.z + nz / L * e); }
        return o;
      }).filter(Boolean);
      out.aparelhos.push({ id: String(a.id), aparelho: txt(a.aparelho), aparelhoEs: a.aparelhoEs ? txt(a.aparelhoEs) : null, saidaEsgoto: saidaEsgoto(a.saidaEsgoto), grupo: a.grupo != null ? String(a.grupo) : null, direto: !!a.direto, naCaixa: !!a.naCaixa, conectores: cs });
    });
    arr(e.pecas).forEach(function (k) {
      if (!k || k.id == null || !B.PECAS[k.peca]) return;
      var n = B.normPeca({ id: k.id, peca: k.peca, sistema: k.sistema || "esgoto", dn: k.dn, x: k.x, y: k.y, z: k.z });
      if (!n || n.sistema !== "esgoto") return;
      out.pecas.push({ id: String(k.id), peca: k.peca, dn: n.dn, grupo: k.grupo != null ? String(k.grupo) : null, x: r4(n.x), y: r4(n.y), z: r4(n.z), hub: n.hub, r: B.PECAS[k.peca].r || 0 });
    });
    /* grupo (ambiente): o informado; peça sem grupo vai ao do aparelho mais perto */
    var ids = [];
    out.aparelhos.forEach(function (a) { if (a.grupo == null) a.grupo = "1"; if (ids.indexOf(a.grupo) < 0) ids.push(a.grupo); });
    out.pecas.forEach(function (k) {
      if (k.grupo == null) {
        var melhor = null, dm = INF;
        out.aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { var d = d2(c, k); if (d < dm - EPS) { dm = d; melhor = a.grupo; } }); });
        k.grupo = melhor || (ids[0] || "1");
      }
      if (ids.indexOf(k.grupo) < 0) ids.push(k.grupo);
    });
    out.grupos = ids.map(function (id) {
      var g = defGrupos[id] || {}, dest = {};
      Object.keys(out.destinos).forEach(function (k) { dest[k] = out.destinos[k]; });
      Object.keys(g.destinos || {}).forEach(function (k) { dest[k] = g.destinos[k]; });
      return { id: id, piso: num(g.piso, num(e.piso, 0)), destinos: dest };
    });
    /* caixas de gordura JÁ no modelo: { id, grupo?, conectores: [{ id: "entrada"|"saida", sistema, dn, x, y, z }] } */
    out.caixasGordura = arr(e.caixasGordura).map(function (cg) {
      if (!cg || cg.id == null) return null;
      var en = arr(cg.conectores).filter(function (c) { return c && (c.id === "entrada" || /entrada/.test(txt(c.id))); })[0] || arr(cg.conectores)[0], p = ponto3(en);
      return p ? { id: String(cg.id), grupo: cg.grupo != null ? String(cg.grupo) : null, entrada: { x: p.x, y: p.y, z: p.z, dn: num(en.dn, 0) }, cotaLivre: !!cg.cotaLivre } : null;
    }).filter(Boolean);
    if (!out.aparelhos.length) pend.push(pend0("rota.aparelhos", "nenhum aparelho com ponto de ligação na entrada", [], { tipo: "selecionar", texto: "selecione os aparelhos do ambiente" }));
    return out;
  }

  /* destino normalizado: {tipo, x, z, y (ponto), yBase, yTopo, existente, id, ventilado, conector} */
  function normDestino(d, sistema) {
    if (!d) return null;
    var tipo = txt(d.tipo) || "ponto", x = num(d.x, NaN), z = num(d.z, NaN), y = num(d.y, NaN);
    if (d.conector) { x = num(d.conector.x, x); y = num(d.conector.y, y); z = num(d.conector.z, z); }
    if (!isFinite(x) || !isFinite(z)) return null;
    var vertical = tipo === "tubo_queda" || tipo === "coluna" || tipo === "shaft";
    if (!vertical && !isFinite(y)) return null;
    return { tipo: tipo, vertical: vertical, x: r4(x), z: r4(z), y: isFinite(y) ? r4(y) : null,
             yBase: num(d.yBase, -INF), yTopo: num(d.yTopo, INF), existente: d.existente !== false, id: d.id != null ? String(d.id) : null,
             ventilado: d.ventilado != null ? !!d.ventilado : (sistema === "esgoto" && vertical), conector: !!d.conector, sistema: sistema, chave: sistema + "@" + r4(x) + "," + r4(z),
             doRamal: !!d.doRamal, semRegistro: !!d.semRegistro,   /* doRamal: o destino é um nó do ramal que ficou no modelo; semRegistro: esse ramal já tem o registro do cômodo */
             cotaLivre: !!d.cotaLivre, entradaMax: d.entradaMax && typeof d.entradaMax === "object" ? d.entradaMax : null,
             /* a caixa com profundidade definida (a posta pelo usuário): topo (tampa) e fundo, para o aviso de caixa rasa */
             fundo: d.fundo != null && isFinite(Number(d.fundo)) ? Number(d.fundo) : null, topo: d.topo != null && isFinite(Number(d.topo)) ? Number(d.topo) : null };
  }

  /* ============================================= OBSTÁCULOS (formato da entrada)
   * paredes:   [{ id, p1:{x,z}, p2:{x,z}, espessura, base, altura }]
   * aberturas: [{ id, tipo:"porta"|"janela", p1, p2, espessura, y0, y1 }]   (p1-p2 = o vão em planta)
   * vigas:     [{ id, p1, p2, largura, altura, topo }]
   * pilares:   [{ id, x, z, largura, profundidade, rotY, base, altura }]
   * lajes:     [{ id, x0, z0, x1, z1, topo, espessura }]
   * A parede e a porta descem o enchimento: a parede apoia na laje (passar o
   * tubo por baixo dela é furar a base da alvenaria) e a soleira da porta não
   * se rasga (o tubo sob a porta vira o ponto fraco da impermeabilização). */
  function normObstaculos(o, P) {
    o = o || {};
    var out = [], lajes = [];
    /* ⚠ a parede e a soleira descem o ENCHIMENTO, nunca abaixo do topo da laje que as apoia: com laje rente
       ao piso, "piso − enchimento" caía no forro do pavimento de baixo e a porta de cima bloqueava o tubo lá */
    function descida(p1, p2, y0) {
      var mx = (num(p1.x, 0) + num(p2.x, 0)) / 2, mz = (num(p1.z, 0) + num(p2.z, 0)) / 2, fundo = y0 - P.alturaEnchimento;
      arr(o.lajes).forEach(function (l) {
        var x0 = Math.min(num(l.x0, INF), num(l.x1, INF)), x1 = Math.max(num(l.x0, -INF), num(l.x1, -INF)), z0 = Math.min(num(l.z0, INF), num(l.z1, INF)), z1 = Math.max(num(l.z0, -INF), num(l.z1, -INF)), tp = num(l.topo, NaN);
        if (!(num(l.espessura, 0) > LAJE_MIN)) return;   /* contrapiso/revestimento não apoia a parede */
        if (isFinite(tp) && mx >= x0 - EPS && mx <= x1 + EPS && mz >= z0 - EPS && mz <= z1 + EPS && tp <= y0 + EPS && tp > fundo) fundo = tp;
      });
      return fundo;
    }
    arr(o.paredes).forEach(function (w) {
      var b = retSeg(w.p1, w.p2, num(w.espessura, 0)); if (!b) return;
      var base = num(w.base, 0);
      b.tipo = "parede"; b.id = w.id; b.modo = "penalidade"; b.y0 = descida(w.p1, w.p2, base); b.y1 = base + num(w.altura, INF);
      out.push(b);
    });
    arr(o.aberturas).forEach(function (a) {
      var porta = txt(a.tipo) !== "janela";
      /* ⚠ CRITÉRIO DE PROJETISTA: o vão (com a folga do batente) + a VERGA acima + a CONTRAVERGA abaixo do peitoril, além do
         vão de cada lado — as MESMAS caixas do auditor (js/hidcriterios.js). Antes só o vão: o ramal a 1,20 m passava rente
         ao marco e a descida cortava a contraverga ("não vai subir um tubo na janela") */
      var zs = HC() ? HC().caixasAbertura(a, P.criterios) : null;
      if (zs && zs.length) {
        zs.forEach(function (z) {
          var bz = z.caixa; bz.tipo = porta ? "porta" : "janela"; bz.parte = z.parte; bz.id = a.id; bz.modo = "proibido";   // rota:zonaAbertura
          if (porta && z.parte === "vao") bz.y0 = descida(a.p1, a.p2, num(a.y0, 0));
          out.push(bz);
        });
        return;
      }
      var b = retSeg(a.p1, a.p2, num(a.espessura, 0)); if (!b) return;
      b.tipo = porta ? "porta" : "janela"; b.id = a.id; b.modo = "proibido";
      b.y0 = porta ? descida(a.p1, a.p2, num(a.y0, 0)) : num(a.y0, 0); b.y1 = num(a.y1, INF);
      out.push(b);
    });
    arr(o.vigas).forEach(function (v) {
      var b = retSeg(v.p1, v.p2, num(v.largura, 0)); if (!b) return;
      var topo = num(v.topo, 0);
      b.tipo = "viga"; b.id = v.id; b.modo = P.atravessarViga ? "penalidade" : "proibido"; if (v.cinta) { b.modo = "cinta"; b.limiteMm = limiteCintaMm(P); } b.y0 = topo - num(v.altura, 0); b.y1 = topo;   // rota:alturaViga
      out.push(b);
    });
    arr(o.pilares).forEach(function (c) {
      var x = num(c.x, NaN), z = num(c.z, NaN), lx = num(c.largura, 0), lz = num(c.profundidade, lx);
      if (!isFinite(x) || !isFinite(z) || !(lx > 0) || !(lz > 0)) return;
      var b = retCentro(x, z, lx, lz, c.rotY); b.tipo = "pilar"; b.id = c.id; b.modo = "proibido";
      b.y0 = num(c.base, -INF); b.y1 = num(c.base, 0) + num(c.altura, INF);
      out.push(b);
    });
    /* ⚠ VOLUME DAS FAMÍLIAS (louça, equipamento): PROIBIDO na faixa de cotas dele — o traço nunca atravessa
       uma louça (QUALIDADE VISUAL 2). Formato = BimInst.volumesFamilias (caixa girada + y0..y1). */
    var fams = [];
    arr(o.familias).forEach(function (v) {
      var cx = num(v.cx, NaN), cz = num(v.cz, NaN), hl = num(v.hl, 0), hw = num(v.hw, 0), ux = num(v.ux, 1), uz = num(v.uz, 0), L = Math.sqrt(ux * ux + uz * uz);
      if (!isFinite(cx) || !isFinite(cz) || !(hl > 0) || !(hw > 0) || !(L > EPS)) return;
      var b = { tipo: "familia", id: v.id, famId: v.famId, modo: "proibido", cx: cx, cz: cz, ux: ux / L, uz: uz / L, hl: hl, hw: hw, y0: num(v.y0, -INF), y1: num(v.y1, INF) };
      out.push(b); fams.push(b);
    });
    arr(o.lajes).forEach(function (l) {
      var x0 = num(l.x0, NaN), x1 = num(l.x1, NaN), z0 = num(l.z0, NaN), z1 = num(l.z1, NaN), topo = num(l.topo, NaN), e = num(l.espessura, 0);
      /* ⚠ placa FINA (contrapiso + revestimento do piso acabado) não é laje: não apoia parede nem tem forro embaixo —
         o tubo do enchimento passa sob ela (QUALIDADE VISUAL 2) */
      if (![x0, x1, z0, z1, topo].every(isFinite) || !(e > LAJE_MIN)) return;
      lajes.push({ id: l.id, x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), topo: topo, fundo: topo - e });
    });
    /* ⚠ O LOTE (15/11/2026): com a área de busca ampla (rota:margemAmpla) a rota da lavanderia da Casa 487 saía por fora do muro (x = −2,47)
       e o critério "nada fora do lote" descartava a estratégia inteira. A divisa vira limite duro do traçado (o tubo nem nasce fora). */
    var lotes = arr(o.divisas).filter(function (dv) { return dv && arr(dv.contorno).length >= PONTOS_CANTO; }).map(function (dv) { return dv.contorno.map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0) }; }); });
    return { lista: out, lajes: lajes, familias: fams, lotes: lotes };
  }
  var LAJE_MIN = 0.06;   // hid:ok placa até 6 cm = revestimento/contrapiso, não laje estrutural
  var JANELA_PERTO = 0.30;   // hid:ok janela a até 30 cm (em planta) dos pontos do ambiente conta para a cota do ramal na parede
  /* regras que o próprio motor já trata (louça → colisões; afastamento → interferências): o auditor não descarta por elas */
  var CRIT_DO_MOTOR = { "interferencia.louca": 1, "interferencia.afastamento": 1 };
  /* o que oferecer quando a estratégia sai por critério de projetista (a tela mostra; o RT decide o que é dele) */
  var OPCOES_CRIT = {
    abertura: ["usar outra estratégia (piso ou forro)", "mover o aparelho para fora da prumada da janela/porta", "subir o peitoril ou mudar a janela de parede"],
    estrutura: ["usar outra estratégia (passar por baixo da viga, no forro)", "levar ao estrutural: furo previsto/passante ou shaft (decisão do RT)", "mover o ponto para fora do pilar"],
    interferencia: ["usar outra estratégia", "afastar os pontos dos aparelhos"],
    outro: ["usar outra estratégia", "ajustar o modelo e traçar de novo"]
  };
  function lajeEm(lajes, x, z) { return lajes.filter(function (l) { return x >= l.x0 - EPS && x <= l.x1 + EPS && z >= l.z0 - EPS && z <= l.z1 + EPS; }); }

  /* ================================================ GRADE + A* (em planta) */
  /* ⚠ a grade nasce NO DESTINO (origem o), não no zero do mundo: com as linhas em múltiplos
     absolutos de 5 cm, a mesma cena deslocada para x = 40,37 caía noutra grade — o custo
     mudava até 6% e, no modelo real da tela, o ponto de água do lavatório (10 cm do esgoto)
     ficava sem nenhum vizinho livre: 0 opções. Ancorada, a busca não depende de onde a
     obra está (tools/test-hid-rota.js desloca a cena por 20 sementes). */
  function eixo(min, max, passo, chaves, o) {
    o = r4(num(o, 0));   // rota:ancora
    var a = Math.floor((min - o) / passo), b = Math.ceil((max - o) / passo), v = [], ch = {};
    for (var k = a; k <= b; k++) v.push(r4(o + k * passo));
    chaves.forEach(function (c) { var q = r4(c); ch[q] = 1; v.push(q); });
    v.sort(function (p, q) { return p - q; });
    var out = [];
    v.forEach(function (x) {
      var u = out.length ? out[out.length - 1] : null;
      if (u != null && x - u < CASAS_MIN) { if (ch[x] && !ch[u]) out[out.length - 1] = x; return; }
      out.push(x);
    });
    return out;
  }
  var EMPATE = 1e-3;      // hid:ok custos da busca a menos de 1 mm empatam
  /* CRUZAR NÃO É CORRER JUNTO (27/12/2026, pia e banheiro na mesma parede): o ramal deitado que cruza a descida de água do outro lado da parede fica com 2,75 cm livres (cada um a 5 cm da
     sua face, na parede de 15). Por 2,5 mm a rota saía da linha e voltava (joelho, 7 cm de tubo, joelho). No cruzamento não há bolsa nem luva entre os dois: bastam 2,5 cm. */
  var FOLGA_CRUZA = 0.025; // hid:ok cruzamento a 90° de dois tubos de água embutidos
  var FOLGA_LIMITE = 1e-3; // hid:ok 1 mm de sobra nas folgas (acima dos 0,1 mm do arredondamento das cotas)
  var EPS_DENTRO = 1e-4;   // hid:ok "estritamente dentro" (0,1 mm além da face)
  var CASAS_MIN = 1e-3;   // hid:ok duas linhas da grade a menos de 1 mm são a mesma
  function achar(v, x) {
    var lo = 0, hi = v.length - 1;
    while (lo <= hi) { var m = (lo + hi) >> 1; if (Math.abs(v[m] - x) < CASAS_MIN) return m; if (v[m] < x) lo = m + 1; else hi = m - 1; }
    return -1;
  }
  function Grade(xs, zs) { this.xs = xs; this.zs = zs; this.nx = xs.length; this.nz = zs.length; }
  Grade.prototype.idx = function (x, z) { var i = achar(this.xs, x), j = achar(this.zs, z); return i < 0 || j < 0 ? -1 : i + j * this.nx; };
  /* ⚠ o ponto do nó é guardado: a busca pede os mesmos nós milhares de vezes. Quem recebe não altera (só lê x e z) */
  Grade.prototype.pt = function (k) { var c = this.cache || (this.cache = []); return c[k] || (c[k] = { x: this.xs[k % this.nx], z: this.zs[Math.floor(k / this.nx)] }); };
  var DI = [1, 0, -1, 0], DJ = [0, 1, 0, -1];
  // constantes do ALGORITMO (não são norma): as direções da grade ortogonal, o estado "sem direção"
  // do ponto de partida, as tentativas de encolher um desvio, os pontos mínimos para haver canto e
  // quantos pontos de junção se descartam antes de aceitar um tê de 90° (com aviso)
  var AGUA_TRANSP = { agua_fria: 1, agua_quente: 1 }, MAX_SALTO = 50, MAX_PASSOS_SALTO = 12, TOL_EIXO = 0.005, MIN_CRUZ = 0.02, CUSTO_TRANSP = 0.02;   /* CUSTO_TRANSP (m equivalentes, só atrás de SUBIDA vertical; no cruzamento horizontal vale uma conexão): quanto a curva de transposição custa no A*, no máximo — bem menos que uma conexão e que o deslocamento da linha inteira (+5 cm de tubo). Decisão do Rogério 15/11/2026: economiza peça e perda, então ela ganha do deslocamento; segue acima de zero para não cruzar à toa */   // hid:ok o tubo cruzado de água (curva de transposição), o raio do teste de cruzamento (m) e o máximo de nós da faixa
  var NDIR = 4, SEM_DIR = 4, TENTATIVAS = 3, PONTOS_CANTO = 3, PONTOS_DEGRAU = 4, MAX_DEGRAUS = 200, MAX_VOLTAS = 20;   // hid:ok
  Grade.prototype.viz = function (k, d) {
    var i = k % this.nx + DI[d], j = Math.floor(k / this.nx) + DJ[d];
    return i < 0 || j < 0 || i >= this.nx || j >= this.nz ? -1 : i + j * this.nx;
  };

  /* fila de prioridade (heap binário) com desempate pela ordem de entrada → determinístico */
  function Fila() { this.h = []; this.seq = 0; }
  /* ⚠ empate = custos a menos de 1 mm: decide a ordem de entrada. Com EPS numérico, os 0,1 mm
     de arredondamento de uma cena deslocada trocavam a rota escolhida (custo variava 0,6%) */
  Fila.prototype.menor = function (a, b) { return a.f < b.f - EMPATE || (Math.abs(a.f - b.f) <= EMPATE && a.s < b.s); };
  Fila.prototype.por = function (f, k) {
    var h = this.h, n = { f: f, s: this.seq++, k: k }, i = h.length; h.push(n);
    while (i > 0) { var p = (i - 1) >> 1; if (!this.menor(h[i], h[p])) break; var t = h[i]; h[i] = h[p]; h[p] = t; i = p; }
  };
  Fila.prototype.tirar = function () {
    var h = this.h, top = h[0], last = h.pop();
    if (h.length) {
      h[0] = last; var i = 0;
      for (;;) { var l = 2 * i + 1, r = l + 1, m = i; if (l < h.length && this.menor(h[l], h[m])) m = l; if (r < h.length && this.menor(h[r], h[m])) m = r; if (m === i) break; var t = h[i]; h[i] = h[m]; h[m] = t; i = m; }
    }
    return top;
  };

  /* A*: estado = (nó, direção de chegada); curva custa `curva`. ctx = { livre(k),
     aresta(a,b) → null (bloqueada) | {c, cruz}, alvos {k: info}, curva, max } */
  function aEstrela(G, ini, ctx) {
    var ND = NDIR + 1, alvosK = Object.keys(ctx.alvos).map(Number), apts = alvosK.map(function (k) { return G.pt(k); });
    if (!alvosK.length || ini < 0) return null;
    var hc = {};
    function h(k) { var q = hc[k]; return q != null ? q : (hc[k] = h1(k)); }
    function h1(k) { var p = G.pt(k), m = INF; for (var i = 0; i < apts.length; i++) { var v = Math.abs(p.x - apts[i].x) + Math.abs(p.z - apts[i].z); if (v < m) m = v; } return m; }
    var g = {}, ant = {}, fechado = {}, F = new Fila(), s0 = ini * ND + SEM_DIR, n = 0, rn = {};
    g[s0] = 0; rn[s0] = 0; F.por(h(ini), s0);
    function manh(a, b) { var pa = G.pt(a), pb = G.pt(b); return Math.abs(pa.x - pb.x) + Math.abs(pa.z - pb.z); }
    while (F.h.length) {
      var top = F.tirar(), s = top.k; if (fechado[s]) continue; fechado[s] = 1;
      if (++n > ctx.max) return null;
      var k = Math.floor(s / ND), dch = s % ND;
      if (ctx.alvos[k] && k !== ini) {
        var cam = [k], cur = s; while (ant[cur] != null) { cur = ant[cur]; cam.push(Math.floor(cur / ND)); }
        cam.reverse();
        var lim = []; cam.forEach(function (q) { if (!lim.length || lim[lim.length - 1] !== q) lim.push(q); });
        return { nos: lim, custo: g[s], alvo: k };
      }
      for (var d = 0; d < NDIR; d++) {
        if (dch !== SEM_DIR && d === (dch + 2) % NDIR) continue;
        var v = G.viz(k, d); if (v < 0) continue;
        if (!ctx.alvos[v] && !ctx.livre(v)) {
          /* CURVA DE TRANSPOSIÇÃO (06/11/2026): o vizinho está bloqueado só por um tubo de água que cruza a 90° — chegando RETO, a busca
             pode atravessá-lo por cima com a peça (ctx.salto: o nó depois da faixa dele e o custo da peça); o custo manda entre ela e o desvio */
          var sl = ctx.salto && dch === d ? ctx.salto(k, d) : null;
          /* … e só com a reta ANTES do cruzamento (rn: a reta com que chegou + até o cruzamento ≥ a peça + a folga de nó) */
          if (sl && (rn[s] || 0) + sl.sa >= sl.need - EPS) { var cs = g[s] + sl.c, ss = sl.v * ND + d; if (!fechado[ss] && !(g[ss] != null && g[ss] <= cs + EMPATE)) { g[ss] = cs; ant[ss] = s; rn[ss] = (rn[s] || 0) + manh(k, sl.v); F.por(cs + h(sl.v), ss); } }
          continue;
        }
        var ar = ctx.aresta(k, v); if (!ar) continue;
        if (dch !== SEM_DIR && d !== dch && ctx.semCurva && ctx.semCurva[k]) continue;
        var c = g[s] + ar.c + (dch !== SEM_DIR && d !== dch ? ctx.curva : 0), sv = v * ND + d;
        if (fechado[sv] || (g[sv] != null && g[sv] <= c + EMPATE)) continue;
        g[sv] = c; ant[sv] = s; if (ctx.salto) rn[sv] = (dch !== SEM_DIR && d === dch ? (rn[s] || 0) : 0) + manh(k, v); F.por(c + h(v), sv);
      }
    }
    return null;
  }

  /* ================================================ NORMAS (só pelo HidNormas) */
  function Normas(ctx, pend) {
    var N = NN(), cacheDecl = {};
    function linhasDe(chave, uso) { return ctx.linhas(chave, null, uso); }
    return {
      /* ⚠ declividade usada = a MAIOR entre a tabela e a regra do modelador
         (biminst) e a pedida — o traço nunca nasce com aviso de inclinação */
      decl: function (dn, P) {
        if (cacheDecl[dn]) return cacheDecl[dn];
        var bi = BI().inclinacaoMinima("esgoto", dn), tab = null, ls = linhasDe("es.declividade_minima", "traçado: declividade do esgoto");
        if (ls) {
          var lin = ls.filter(function (x) { return x.dn_max === "*" || num(x.dn_max, 0) >= dn; })
                      .sort(function (a, b) { return (a.dn_max === "*" ? INF : a.dn_max) - (b.dn_max === "*" ? INF : b.dn_max); })[0];
          if (lin) tab = num(lin.declividade_pct, null);
          else ctx.pendencia("es.declividade_minima[dn=" + dn + "]", "sem linha de declividade para DN " + dn, "traçado");
        }
        var i = Math.max(bi, tab == null ? 0 : tab, P.declividade);   // rota:declividade
        return (cacheDecl[dn] = { i: i, tab: tab, bi: bi, fonte: N ? N.fonte("es.declividade_minima") : null });
      },
      /* a declividade MÁXIMA do esgoto (NBR 8160 4.2.5.2, es8160.declividade_maxima) — o teto do último trecho que ajusta a
         chegada na caixa (cota pelo fluxo, frente A 19/10/2026); sem a tabela = null (pendência, o traçado não ajusta) */
      declMax: function (uso) { var ls = linhasDe("es8160.declividade_maxima", uso); var v = ls && ls[0] ? num(ls[0].valor, null) : null; return v != null && v > 0 ? v : null; },
      esAparelho: function (ap, col, uso) { var c = ctx.consulta("es.aparelhos", { aparelho: ap }, col, uso); return c.ok ? num(c.valor, null) : null; },
      esAparelhoSemPend: function (ap, col) { var c = N ? N.consulta("es.aparelhos", { aparelho: ap }, col) : { ok: false }; return c.ok ? num(c.valor, null) : null; },
      uhcPorDn: function (dn, uso) { var c = ctx.consulta("es.uhc_por_dn", { dn: dn }, "uhc", uso); return c.ok ? num(c.valor, null) : null; },
      dnRamal: function (uhc, uso) {
        var ls = linhasDe("es.ramal_esgoto", uso); if (!ls) return null;
        var ok = ls.filter(function (x) { return num(x.uhc_max, -1) >= uhc - EPS; }).sort(function (a, b) { return num(a.dn, 0) - num(b.dn, 0); })[0];
        if (!ok) { ctx.pendencia("es.ramal_esgoto[uhc=" + uhc + "]", "nenhum DN de ramal comporta " + uhc + " UHC", uso); return null; }
        return num(ok.dn, null);
      },
      distVent: function (dn, uso) {
        var ls = linhasDe("es.ventilacao.distancia_maxima", uso); if (!ls) return null;
        var lin = ls.filter(function (x) { return num(x.dn_ramal, 0) === dn; })[0];
        if (!lin) { ctx.pendencia("es.ventilacao.distancia_maxima[dn_ramal=" + dn + "]", "sem linha para o ramal DN " + dn, uso); return null; }
        return num(lin.distancia_m, null);
      },
      dnVent: function (comBacia, uhc, uso) {
        var ls = linhasDe("es.ventilacao.ramal", uso); if (!ls) return null;
        var ok = ls.filter(function (x) { return num(x.com_bacia, -1) === comBacia && num(x.uhc_max, -1) >= uhc - EPS; }).sort(function (a, b) { return num(a.dn, 0) - num(b.dn, 0); })[0];
        if (!ok) { ctx.pendencia("es.ventilacao.ramal[com_bacia=" + comBacia + ", uhc=" + uhc + "]", "nenhum DN de ramal de ventilação comporta " + uhc + " UHC", uso); return null; }
        return num(ok.dn, null);
      },
      afDnMin: function (ap, uso) {
        var c = N ? N.consulta("af.aparelhos.dn_min", { aparelho: ap }, "dn_min") : { ok: false };
        if (c.ok) { ctx.consulta("af.aparelhos.dn_min", { aparelho: ap }, "dn_min", uso); return num(c.valor, null); }
        /* B3 (06/11/2026): o aparelho fora das tabelas da edição 1998 (a ducha higiênica) — o DN do fabricante (Tigre, Manual Técnico 2025
           p.67, fonte secundária; a NBR 5626:2020 6.14.3 não fixa DN mínimo de sub-ramal). Consulta muda antes: a que falha no contexto vira
           pendência ("nenhuma linha de …") mesmo quando a tabela seguinte responde. */
        var c3 = N ? N.consulta("af.aparelhos.dn_min_fabricante", { aparelho: ap }, "dn_min") : { ok: false }, c2s = N ? N.consulta("af.aparelhos", { aparelho: ap }, "dn_min") : { ok: true };
        if (!c2s.ok && c3.ok) { ctx.consulta("af.aparelhos.dn_min_fabricante", { aparelho: ap }, "dn_min", uso); return num(c3.valor, null); }
        var c2 = ctx.consulta("af.aparelhos", { aparelho: ap }, "dn_min", uso);
        return c2.ok ? num(c2.valor, null) : null;
      }
    };
  }
  function comercial(material, dn) {
    var ds = (BI().MATERIAIS[material] || {}).dns || [];
    var ok = ds.filter(function (d) { return d >= dn - EPS; });
    return ok.length ? ok[0] : (ds.length ? ds[ds.length - 1] : dn);
  }

  /* ================================================== ÁRVORE (planta) */
  function Arvore(sistema, grupo) { this.sistema = sistema; this.grupo = grupo; this.nos = []; this.arestas = []; this.raiz = null; this.porRef = {}; }
  Arvore.prototype.no = function (x, z, tipo, ref) { var n = { id: this.nos.length, x: r4(x), z: r4(z), tipo: tipo, ref: ref || null, sai: null, entram: [] }; this.nos.push(n); if (ref) this.porRef[ref] = n.id; return n.id; };
  Arvore.prototype.aresta = function (de, para, info) {
    var a = { id: this.arestas.length, de: de, para: para, paraCaixa: !!(info && info.paraCaixa), igual: (info && info.igual) || null, r: info && info.r != null ? info.r : null, vivo: true };
    this.arestas.push(a); this.nos[de].sai = a.id; this.nos[para].entram.push(a.id); return a.id;
  };
  /* parte a aresta no ponto (x,z): de→N e N→para; devolve N */
  Arvore.prototype.dividir = function (aid, x, z) {
    var a = this.arestas[aid], n = this.no(x, z, "juncao");
    var para = a.para; this.nos[para].entram = this.nos[para].entram.filter(function (e) { return e !== aid; });
    a.para = n; this.nos[n].entram.push(aid);
    this.aresta(n, para, { paraCaixa: a.paraCaixa, igual: a.igual, r: a.r });
    return n;
  };
  Arvore.prototype.segs = function () { var T = this; return this.arestas.map(function (a) { return { a: T.nos[a.de], b: T.nos[a.para], aresta: a }; }); };

  /* ====================================================== O MUNDO DA ESTRATÉGIA */
  function somarCruz(W, rota) {
    Object.keys(rota.cruz).forEach(function (k) { W.cruz[k] = (W.cruz[k] || 0) + rota.cruz[k]; });
    arr(rota.idsCruz).forEach(function (x) { var l = W.idsCruz[x.tipo] = W.idsCruz[x.tipo] || []; if (l.indexOf(x.id) < 0) l.push(x.id); });
  }
  function Mundo(E, P, O, NRM) {
    this.E = E; this.P = P; this.O = O; this.N = NRM;
    this.verticais = [];   /* {x, z, y0, y1, r, ref} */
    this.tubos = [];       /* {a:{x,y,z}, b, r, sistema, grupo} */
    this.verticaisAQ = []; /* B3: as descidas FUTURAS da água quente (o modelo tem aquecedor) — reserva do ramal de água fria */
    this.tubosAgua = [];   /* B3: os tubos de ÁGUA FRIA que já estão no modelo (kit: a subida do chuveiro, o ramal da válvula) — obstáculo do ramal */
    this.entradas = {};    /* chave do destino → [cotas usadas] */
    this.cruz = { parede: 0, laje: 0, viga: 0 }; this.idsCruz = {};
  }

  /* ⚠ O CANTO DA CASA É PAREDE CHEIA (26/12/2026). As paredes do modelo terminam no EIXO uma da outra; o cobrimento de 2 cm era cobrado também nessa ponta, e o ramal embutido
     não podia virar o canto na mesma profundidade: subia 6,7 cm para a camada da frente, andava 5 cm e voltava (4 joelhos a mais por banheiro nos prédios; JOELHO_DUPLO no
     auditor). Aqui a parede cuja ponta cai DENTRO de outra ganha a meia espessura dela: o cobrimento passa a valer só até a face de verdade. */
  function paredesComCanto(O) {
    if (O.comCanto) return O.comCanto;
    var ws = O.lista.filter(function (ob) { return ob.tipo === "parede" && ob.p1 && ob.p2; });
    O.comCanto = ws.map(function (w) {
      function mais(p) { var m = 0; ws.forEach(function (v) { if (v !== w && Math.abs(w.ux * v.ux + w.uz * v.uz) < 0.5 && faixaCruza(w.y0, w.y1, v.y0, v.y1) && dentro(v, p.x, p.z, FOLGA_LIMITE)) m = Math.max(m, v.hw); }); return m; }   // hid:ok cos 60°: só a parede que cruza, não a que continua
      var a = mais(w.p1), b = mais(w.p2); if (!(a > 0) && !(b > 0)) return null;
      var c = retSeg({ x: w.p1.x - w.ux * a, z: w.p1.z - w.uz * a }, { x: w.p2.x + w.ux * b, z: w.p2.z + w.uz * b }, w.hw * 2); if (c) { c.y0 = w.y0; c.y1 = w.y1; c.id = w.id; } return c;
    }).filter(Boolean);
    return O.comCanto;
  }
  /* contexto de UMA rota: livre(k) e aresta(a,b) para o A* */
  function contextoRota(W, G, o) {
    var P = W.P, cacheN = {}, r = o.r, obst = W.O.lista.filter(function (ob) { return faixaCruza(ob.tipo === "familia" && o.b0 === -INF ? ob.y0 + FAMILIA_RASA : ob.y0, ob.y1, o.b0, o.b1); });
    /* cinta (modo "cinta"): bloqueia só o tubo acima do DN-limite; até lá o tubo passa embutido */
    function proib(ob) { return ob.modo === "proibido" || (ob.modo === "cinta" && 2 * r * 1000 > num(ob.limiteMm, LIMITE_DN_CINTA_MM) + EPS); }   // hid:ok m → mm
    var folgaR = r + P.folga, caixas = obst.filter(function (ob) { return !o.ignorar[ob.id]; }).map(function (ob) { var c = caixaDe(ob, Math.max(folgaR, 0)); c.proib = proib(ob); return c; });
    var paredes = obst.filter(function (ob) { return ob.tipo === "parede"; });
    var cantos = o.modo === "parede" ? paredesComCanto(W.O).filter(function (w) { return faixaCruza(w.y0, w.y1, o.b0, o.b1); }) : [];
    var verts = W.verticais.concat(o.sistema === "agua_fria" ? W.verticaisAQ : []).filter(function (v) { return !o.ignorar[v.ref] && faixaCruza(v.y0, v.y1, o.b0 - P.folga, o.b1 + P.folga); });
    var tubos = W.tubos.filter(function (t) { return !o.ignorar[t.ref]; });
    if (o.sistema === "agua_fria") tubos = tubos.concat(W.tubosAgua);
    var segsArv = o.arvore ? o.arvore.segs() : [];
    /* ⚠ na estratégia parede o tubo fica DENTRO da parede; a tolerância da face só vale
       perto das pontas da rota (o ponto do aparelho fica na face ou um pouco fora) —
       com ela em todo lugar o ramal corria 5 cm dentro do ambiente, "na parede" só no nome */
    var pontas = [o.dePt].concat(Object.keys(o.alvos).map(function (k) { return G.pt(Number(k)); })).filter(Boolean);
    /* água × outro sistema: o afastamento; o resto, a folga */
    function folgaVert(v) { return v.sistema && v.sistema !== o.sistema && v.sistema !== "agua_quente" && (v.sistema === "agua_fria" || o.sistema === "agua_fria") ? P.afastamento : P.folga; }
    /* ⚠ "na parede" = DENTRO dela, com o cobrimento até a face (QUALIDADE VISUAL 2): com a face contando,
       o ramal "embutido" corria colado na face, metade no ambiente; a tolerância das pontas continua */
    function naParede(x, z) {
      function cheia(w) { return dentro(w, x, z, -Math.min(P.cobrimento, w.hw / 2)); }
      if (paredes.some(cheia) || cantos.some(cheia)) return true;
      return pontas.some(function (q) { return Math.abs(q.x - x) + Math.abs(q.z - z) <= P.tolFace + P.passo + EPS; }) && paredes.some(function (w) { return dentro(w, x, z, P.tolFace); });
    }
    /* ⚠ folgas comparadas com 1 mm de sobra (o arredondamento a 4 casas mexe 0,1 mm): o nó EXATAMENTE no limite (bacia a 10 cm)
       virava livre ou bloqueado conforme o arredondamento da origem — a rota mudava com a obra deslocada */
    function livrePt(p, terminal, corredor, semTubo) {
      if (W.O.lotes && W.O.lotes.length && !W.O.lotes.some(function (L) { return dentroPoli2(p, L) && bordaPoli2(p, L) >= r + P.folga - FOLGA_LIMITE; })) return false;   // rota:lote
      for (var i = 0; i < caixas.length; i++) { var cx = caixas[i]; if (cx.proib && p.x >= cx.x0 && p.x <= cx.x1 && p.z >= cx.z0 && p.z <= cx.z1 && dentro(cx.ob, p.x, p.z, folgaR)) return false; }
      if (terminal) return true;
      if (o.modo === "parede" && !naParede(p.x, p.z) && !(o.raiz && d2(p, o.raiz) <= P.raioTerminal + EPS)) return false;
      /* no corredor de saída/chegada vale só a folga física; o afastamento que faltar vira aviso na conferência 3D */
      for (var j = 0; j < verts.length; j++) {
        /* B3 (06/11/2026, conexões mínimas / R-C1: o sub-ramal deriva do ramal): a descida de um ponto da MESMA árvore que ainda vai
           derivar dela (o.passaVert) não bloqueia o nó NO PRUMO dela — o ramal passa ali e o ponto nasce num tê (sobreORamal). O nó
           alinhado com o prumo também fica livre: quem barra o tubo que passaria raspando ao lado é a aresta (abaixo). */
        if (o.passaVert && o.passaVert[verts[j].ref] && (Math.abs(p.x - verts[j].x) < EPS || Math.abs(p.z - verts[j].z) < EPS)) continue;
        if (d2(p, verts[j]) < r + verts[j].r + (corredor ? P.folga : folgaVert(verts[j])) - FOLGA_LIMITE) return false;
      }
      /* ⚠ no corredor o AFASTAMENTO vira aviso, mas tubo dentro de tubo nunca: lá a folga é zero, não infinita
         (a revisão achou o corredor ignorando os tubos de outro sistema por até ~28 cm) */
      for (var t = 0; t < tubos.length; t++) {
        var T = tubos[t]; if (T === semTubo) continue;   /* a transposição pergunta "está bloqueado SÓ por este tubo?" */
        var pr = ptSeg2(p, T.a, T.b), c = corredor ? 0 : (T.sistema === o.sistema ? P.folga : P.afastamento);   // rota:colisaoCorredor
        if (!corredor && o.sistema === "agua_fria" && T.sistema === "agua_fria" && o.modo === "parede" && d2(T.a, T.b) < EPS) c = Math.min(c, FOLGA_CRUZA);
        /* ⚠ no corredor, a outra ENTRADA no mesmo TQ/coluna (o banheiro espelhado) termina no mesmo eixo: a
           separação dela é a cota (espaçamento das entradas, decidido depois), não a planta */
        if (corredor && o.raiz && (d2(T.a, o.raiz) < EPS || d2(T.b, o.raiz) < EPS)) continue;
        if (pr.d >= r + T.r + c - FOLGA_LIMITE) continue;
        /* tubo vertical: em planta é um ponto — vale a faixa inteira de cotas dele */
        var vert = d2(T.a, T.b) < EPS, yLo = vert ? Math.min(T.a.y, T.b.y) : T.a.y + (T.b.y - T.a.y) * pr.t, yHi = vert ? Math.max(T.a.y, T.b.y) : yLo;
        var gap = yHi < o.b0 ? o.b0 - yHi : (yLo > o.b1 ? yLo - o.b1 : 0);
        /* a água que passa POR CIMA do topo da descida de esgoto da própria louça (o ramal baixo, a 0,60 m, sobre o joelho do lavatório a 0,50 m): a distância entre os dois
           pontos é do catálogo da louça. Aqui vale a folga física; os 10 cm continuam para tubo ao lado, por baixo ou cruzando */
        if (o.sistema === "agua_fria" && T.sistema === "esgoto" && yHi < o.b0 && P.eixoRamalAF && o.modo === "parede") c = P.folga;
        if (gap - r - T.r < c - FOLGA_LIMITE) return false;
      }
      /* ⚠ FRENTE B (19/10/2026, D-03): no corredor a rota passava POR CIMA da própria árvore — na suíte da CASA o ramal do
         lavatório correu pelo nó da espera de alimentação e a água chegava aos pontos sem passar pelo registro (ciclo).
         Tubo dentro de tubo da mesma árvore nunca: só se chega nela pelo alvo (a junção), que não passa por aqui. */
      if (corredor && o.sistema === "agua_fria" && !o.corredorSolto) {
        for (var s0 = 0; s0 < segsArv.length; s0++) {
          if (ptSeg2(p, segsArv[s0].a, segsArv[s0].b).d >= r + o.rArv - FOLGA_LIMITE) continue;
          /* 15/11/2026 (ramal ø20 × coluna DN50 embutido na parede): o nó da grade a poucos mm do ramal (a linha extra que o prumo de outro tubo abre, ex.: 1,7 cm
             do tronco) NO PRUMO do alvo é o último passo da própria chegada perpendicular — não é tubo dentro de tubo. Sem isso o ponto não derivava ali e dava a
             volta pela parede (joelho + joelho + toco: +6 joelhos). P.chegadaPrumo = false é o comportamento de antes (controle do teste). */
          var Sg = segsArv[s0], uSg = un2(Sg.a, Sg.b);
          if (P.chegadaPrumo && corredor.some(function (q) { return ptSeg2(q, Sg.a, Sg.b).d < EPS && Math.abs((p.x - q.x) * uSg.x + (p.z - q.z) * uSg.z) < EPS; })) continue;
          return false;
        }
        if (o.raiz && o.arvore && o.arvore.raiz != null && d2(p, o.raiz) < r + o.rArv - FOLGA_LIMITE) return false;
        return true;
      }
      /* ⚠ B4 (06/11/2026, R-E21 "sem tubo atravessando tubo"): no corredor o ESGOTO (e a ventilação) passava POR CIMA do próprio
         ramal — no lavabo da CASA-COMPLETA o lavatório saiu da parede para a caixa sifonada atravessando o ramal DN 75 do mictório
         (folga −3,5 cm, o crítico TUBO_ATRAVESSA_MESMO_SISTEMA). No corredor vale só a colisão física com a árvore (sem folga),
         menos o trecho que passa pelo próprio alvo/saída do corredor (é nele que a rota encosta para fazer a junção). */
      if (corredor && corredor.length && o.sistema !== "agua_fria") for (var s1 = 0; s1 < segsArv.length; s1++) {
        var S1 = segsArv[s1];
        if (corredor.some(function (q) { return ptSeg2(q, S1.a, S1.b).d < EPS; })) continue;
        if (ptSeg2(p, S1.a, S1.b).d < r + (S1.aresta.r != null ? S1.aresta.r : o.rArv) - FOLGA_LIMITE) return false;   // rota:corredorArvore
      }
      if (corredor) return true;
      for (var s = 0; s < segsArv.length; s++) if (ptSeg2(p, segsArv[s].a, segsArv[s].b).d < r + o.rArv + P.folga - FOLGA_LIMITE) return false;
      return true;
    }
    /* ---- CURVA DE TRANSPOSIÇÃO (06/11/2026, pedido do Rogério; js/biminsttransp.js tem a regra e a medida). O A* ganha uma aresta LONGA: do nó
       k, em frente, até o primeiro nó livre depois da faixa de UM tubo de água que bloqueia o vizinho — atravessa por cima com a peça, a
       custo de uma conexão (o.curva = P.pesos.conexao, a mesma de qualquer peça do motor). Só vale se: o tubo que transpõe é PVC soldável
       DN 20 (o.transp), o tubo cruzado é de água, horizontal, na mesma cota e a 90°, com DE que o arco libera; os nós do meio estão
       bloqueados SÓ por ele. A RETA LIVRE dos dois lados (a medida A + margemNo) é conferida no rotear com o caminho inteiro. */
    var cacheS = {}, HT = o.transp ? dep("HidTransp", "./biminsttransp.js") : null, cotaT = (o.b0 + o.b1) / 2;
    function saltoCalc(k, d) {
      var p = G.pt(k), ux = DI[d], uz = DJ[d], v1 = G.viz(k, d); if (v1 < 0) return null;
      var q1 = G.pt(v1), T1 = null, nB = 0;
      for (var i = 0; i < tubos.length; i++) {
        var T = tubos[i], cT = T.sistema === o.sistema ? P.folga : P.afastamento;
        if (ptSeg2(q1, T.a, T.b).d < r + T.r + cT - FOLGA_LIMITE) { nB++; T1 = T; }
      }
      var subida = nB === 1 && d2(T1.a, T1.b) < EPS;   /* o tubo cruzado é VERTICAL (prumada/descida de água): em planta é um ponto — o arco passa ATRÁS dele, no plano horizontal */
      if (nB !== 1 || !AGUA_TRANSP[T1.sistema] || (!subida && Math.abs(T1.a.y - T1.b.y) > EPS)) return null;
      var cr, ladoArco = null;
      if (subida) {
        var qx = T1.a.x - p.x, qz = T1.a.z - p.z, sS = qx * ux + qz * uz;
        /* a reta do ramal passa pelo EIXO da subida (±5 mm) e a cota do ramal está dentro do trecho vertical */
        if (Math.abs(-qx * uz + qz * ux) > TOL_EIXO || sS < MIN_CRUZ || cotaT < Math.min(T1.a.y, T1.b.y) - TOL_EIXO || cotaT > Math.max(T1.a.y, T1.b.y) + TOL_EIXO) return null;
        cr = { x: T1.a.x, z: T1.a.z, sa: sS, sb: INF, Lb: INF, cos: 0, dy: 0 };
      } else {
        cr = HT.cruzamento({ p1: { x: p.x, y: cotaT, z: p.z }, p2: { x: p.x + ux * MAX_SALTO, y: cotaT, z: p.z + uz * MAX_SALTO } }, { p1: T1.a, p2: T1.b });
        if (!cr || Math.min(cr.sb, cr.Lb - cr.sb) < P.margemNo) return null;
      }
      var av = HT.avaliar({ sistema: o.sistema, material: o.transp.material, dn: o.transp.dn, cruzadoSistema: T1.sistema, cruzadoDn: Math.round(T1.r * 2 * 1000), cos: cr.cos, dy: cr.dy,
                            retaAntes: MAX_SALTO, retaDepois: MAX_SALTO, margem: P.margemNo });
      if (!av.ok) return null;
      if (subida) {
        /* o LADO do arco: perpendicular ao ramal, com a crista (R + D/2 + o raio do tubo) livre. No modo parede vai ATRÁS da subida — para o miolo da parede;
           fora dela, o primeiro lado livre. Nenhum lado livre = não há peça (o desvio assume). */
        var nsP = [{ x: -uz, z: ux }, { x: uz, z: -ux }], hC = av.regra.hArco + r, pw = null;
        for (var iw = 0; iw < paredes.length && !pw; iw++) if (dentro(paredes[iw], cr.x, cr.z, 0)) pw = paredes[iw];
        if (pw) { var lw = local(pw, cr.x, cr.z).v; nsP.sort(function (a, b) { return (a.x * -pw.uz + a.z * pw.ux) * lw - (b.x * -pw.uz + b.z * pw.ux) * lw; }); }   /* o lado que se aproxima do eixo da parede primeiro */
        for (var il = 0; il < nsP.length && !ladoArco; il++) {
          var qc = { x: cr.x + nsP[il].x * hC, z: cr.z + nsP[il].z * hC };
          if (livrePt(qc, false, null, T1)) ladoArco = nsP[il];
        }
        if (!ladoArco) return null;
      }
      /* a peça ocupa A de cada lado do cruzamento e sobra margemNo até o nó vizinho: o pouso fica a esse "need" do cruzamento (a reta DEPOIS vem daqui;
         a reta ANTES o A* confere com o comprimento da reta com que chegou — rn); nenhuma junção (alvo) dentro dessa faixa */
      var X = { x: cr.x, z: cr.z }, need = av.regra.A + P.margemNo, c = 0, ant = k, v = v1, passos = 0, pousou = false;
      for (;;) {
        if (o.alvos[v]) return null;
        var Av = ctxObj.aresta(ant, v); if (!Av) return null;
        c += Av.c;
        var livreV = ctxObj.livre(v);
        if (!pousou) {
          if (livreV) pousou = true;                                     /* o nó depois da faixa: livre de verdade */
          else if (!livrePt(G.pt(v), v === o.ini, (o.corredor && o.corredor[v]) || null, T1)) return null;   /* bloqueado por outra coisa além do tubo cruzado */
        } else if (!livreV) return null;
        if (pousou && d2(G.pt(v), X) >= need - EPS) break;
        if (++passos > MAX_PASSOS_SALTO) return null;
        ant = v; v = G.viz(v, d); if (v < 0) return null;
      }
      return { v: v, c: c + (subida ? Math.min(o.curva, CUSTO_TRANSP) : o.curva), sa: cr.sa, need: need, x: r4(cr.x), z: r4(cr.z), ux: ux, uz: uz, ref: T1.ref, grupo: T1.grupo, dnCruzado: Math.round(T1.r * 2 * 1000), regra: av.regra, vertical: subida, lado: ladoArco };
    }
    var cacheA = {};
    function arestaCalc(a, b) {
        var A = G.pt(a), Bp = G.pt(b), c = d2(A, Bp), cruz = null, ids = null;
        var mx = Math.min(A.x, Bp.x), Mx = Math.max(A.x, Bp.x), mz = Math.min(A.z, Bp.z), Mz = Math.max(A.z, Bp.z);
        for (var i = 0; i < caixas.length; i++) {
          var cx = caixas[i], ob = cx.ob;
          if (Mx < cx.x0 || mx > cx.x1 || Mz < cx.z0 || mz > cx.z1) continue;
          if (ob.modo === "cinta" && !cx.proib) continue;   /* cinta: o tubo até o DN-limite passa EMBUTIDO (sem custo de furo) */
          if (cx.proib) { if (corta(ob, A, Bp, folgaR) && !(a === o.ini && dentro(ob, A.x, A.z, r + P.folga) && !corta(ob, A, Bp, 0))) return null; continue; }
          if (o.modo === "parede" && ob.tipo === "parede") continue;
          /* ⚠ travessia = o MEIO da aresta dentro (estrito) e a origem fora: os nós da face da
             parede ficavam "dentro" e a travessia saía de graça (0 travessias com o tubo no shaft); e
             a face no MEIO da célula (viga de 15 cm) também — conta quem sai de fora e entra de verdade */
          var Mo = { x: (A.x + Bp.x) / 2, z: (A.z + Bp.z) / 2 };
          if (!dentro(ob, A.x, A.z, -EPS_DENTRO) && (dentro(ob, Mo.x, Mo.z, -EPS_DENTRO) || dentro(ob, Bp.x, Bp.z, -EPS_DENTRO))) { c += P.pesos[ob.tipo] || 0; (cruz = cruz || {})[ob.tipo] = (cruz[ob.tipo] || 0) + 1; if (ob.id != null) (ids = ids || []).push({ tipo: ob.tipo, id: ob.id }); }
        }
        if (o.modo === "parede") { var M = { x: (A.x + Bp.x) / 2, z: (A.z + Bp.z) / 2 }; if (!naParede(M.x, M.z) && !(o.raiz && d2(M, o.raiz) <= P.raioTerminal + EPS) && !o.alvos[b] && a !== o.ini) return null; }
        if (o.dirAlvo && o.dirAlvo[b]) { var ua = un2(A, Bp); if (ua.x * o.dirAlvo[b].x + ua.z * o.dirAlvo[b].z < 1 - EPS) return null; }
        /* B3: a descida que o ramal pode atravessar (o.passaVert) só é atravessada PELO PRUMO; raspando ao lado, a folga de sempre */
        if (o.passaVert) for (var jv = 0; jv < verts.length; jv++) {
          var V = verts[jv]; if (!o.passaVert[V.ref]) continue;
          if ((Math.abs(A.z - V.z) < EPS && Math.abs(Bp.z - V.z) < EPS) || (Math.abs(A.x - V.x) < EPS && Math.abs(Bp.x - V.x) < EPS)) continue;   /* na linha do prumo */
          var dv = ptSeg2(V, A, Bp).d; if (dv < r + V.r + folgaVert(V) - FOLGA_LIMITE) return null;
        }
        /* ⚠ O RAMAL DÁ LUGAR À JUNÇÃO DO VIZINHO (28/12/2026, lavabo com a caixa sifonada posta à mão): corria a 10 cm do pé do lavatório, a derivação de 45° pede 14,5 cm, e o lavatório
           ia até a caixa do outro lado e voltava (3,8 m para 1,4 m). Na 2ª passada o ramal passa no prumo do pé ou já à distância da peça */
        if (o.folgaPe) for (var jp = 0; jp < o.folgaPe.length; jp++) { var dp = ptSeg2(o.folgaPe[jp], A, Bp).d; if (dp > EIXO_PE && dp < o.folgaPe[jp].d - EPS) return null; }
        for (var s = 0; s < segsArv.length; s++) {
          var S = segsArv[s]; if (Math.abs(S.a.x - S.b.x) < EPS || Math.abs(S.a.z - S.b.z) < EPS) continue;   /* só as diagonais: as retas passam por nós */
          if (segPerto2(A, Bp, S.a, S.b, r + o.rArv + P.folga) && !o.alvos[b] && !(o.corredor && o.corredor[b])) return null;
        }
        /* proximidade (custo, não bloqueio) de tubos de outro sistema na faixa */
        if (o.sistema === "agua_fria") for (var t = 0; t < tubos.length; t++) { if (tubos[t].sistema !== o.sistema && ptSeg2(Bp, tubos[t].a, tubos[t].b).d < r + tubos[t].r + P.afastamento * 2) c += P.pesos.proximidade * d2(A, Bp); }
        return { c: c, cruz: cruz, ids: ids };
    }
    var ctxObj = {
      livre: function (k) { if (cacheN[k] == null) cacheN[k] = livrePt(G.pt(k), k === o.ini, (o.corredor && o.corredor[k]) || null) ? 1 : 0; return cacheN[k] === 1; },
      livrePt: livrePt,
      salto: function (k, d) {
        if (!HT || (o.semSalto && o.semSalto[k * NDIR + d])) return null;
        var kk = k * NDIR + d; if (cacheS[kk] === undefined) cacheS[kk] = saltoCalc(k, d);
        return cacheS[kk];
      },
      /* ⚠ guardado por aresta: a busca recomeça até MAX_VOLTAS vezes com os mesmos obstáculos; só os alvos mudam entre uma volta e outra (saem da lista), por isso o alvo entra na chave */
      aresta: function (a, b) {
        var ka = (a * NDIR + (b === a + 1 ? 0 : b === a - 1 ? 2 : b > a ? 1 : 3)) * 2 + (o.alvos[b] ? 1 : 0), ja = cacheA[ka];   // hid:ok 0 a 3 = a direção da grade; × 2 = com ou sem alvo
        return ja !== undefined ? ja : (cacheA[ka] = arestaCalc(a, b));
      },
      /* o segmento p-q (desvio de 45°, junção) está livre? */
      segLivre: function (p, q, excluirAresta) {
        for (var i = 0; i < obst.length; i++) { var ob = obst[i]; if (!o.ignorar[ob.id] && proib(ob) && corta(ob, p, q, r + P.folga)) return false; }
        if (o.modo === "parede" && !(naParede(p.x, p.z) && naParede(q.x, q.z))) return false;
        for (var j = 0; j < verts.length; j++) if (ptSeg2(verts[j], p, q).d < r + verts[j].r + folgaVert(verts[j])) return false;
        for (var s = 0; s < segsArv.length; s++) { if (segsArv[s].aresta.id === excluirAresta) continue; if (segPerto2(p, q, segsArv[s].a, segsArv[s].b, r + o.rArv + P.folga)) return false; }
        return true;
      }
    };
    return ctxObj;
  }

  function grade(pts, P, origem) {
    var xs = pts.map(function (p) { return p.x; }), zs = pts.map(function (p) { return p.z; });
    var x0 = Math.min.apply(null, xs) - P.margem, x1 = Math.max.apply(null, xs) + P.margem, z0 = Math.min.apply(null, zs) - P.margem, z1 = Math.max.apply(null, zs) + P.margem;
    return new Grade(eixo(x0, x1, P.passo, xs, origem.x), eixo(z0, z1, P.passo, zs, origem.z));
  }

  /* tira os pontos do meio de trechos retos */
  /* ⚠ ENCAIXE DAS PEÇAS (07/11/2026, print do Rogério na 1.2.262: joelho → luva → joelho encavalados num toco de 3 cm). A distância entre
     os vértices de duas conexões do esgoto tem de comportar as duas: a face da 1ª do lado que sai (o joelho de 45° com a LUVA na ponta) +
     a face da 2ª do lado que recebe (o joelho de 45° pela bolsa, ou a derivação da junção) — as medidas do perfil medido do produto
     (js/biminstgeo.js faceProduto). Antes a régua era a margemNo (8 cm) para todo DN: o DN 50 pede 13,4 cm, o DN 100 19,3 cm. Sem a
     geometria (motor isolado) fica a margemNo. r = raio do tubo (m); tipoB = "joelho45" | "juncao". */
  function encaixeEs(r, tipoB, P) {
    var HG = dep("HidGeo", "./biminstgeo.js"), dn = Math.round(r * 2000), m = P.margemNo;   // hid:ok DN em mm (raio m × 2000)
    if (!HG || !HG.faceProduto || !(dn > 0)) return m;
    var fA = null, fB = null;
    try { fA = HG.faceProduto("pvc_esgoto", "joelho45", dn, "luva", 45); fB = tipoB === "juncao" ? HG.faceProduto("pvc_esgoto", "juncao", dn, "derivacao") : HG.faceProduto("pvc_esgoto", "joelho45", dn, "bolsa", 45); } catch (e) { fA = fB = null; }   // hid:ok ângulo do joelho de 45° (graus)
    if (!(fA > 0) || !(fB > 0)) return m;
    return Math.max(m, r4(fA + fB + FOLGA_ENCAIXE));
  }
  /* RESERVA DO TÊ DA VENTILAÇÃO (16/11/2026, BAN-TERREO-CI / CASA-COMPLETA): o ramal DN 50 que chega na junção da linha por UMA diagonal de 45° de 21 cm entre o joelho e a junção
     não comporta o tê da tomada da ventilação (as bolsas do tê e das duas conexões pedem ~24 cm de cada lado do tê) — o auditor reprovava ENCAIXE_SOBREPOSTO. Quando a diagonal normal
     não comporta o tê e o último trecho reto comporta, a diagonal toma o trecho reto inteiro (a escadinha de joelhos de 45° sobe para montante e vira UMA diagonal longa, com menos
     conexões). Régua = a mesma da tomada em js/hidambiente.js (tê: face da bolsa + face da maior conexão vizinha + 2 bolsas − 2 mm) × 2 lados. r = raio do tubo (m); 0 sem a geometria */
  /* TOCO RETO DA SAÍDA DA PEÇA (16/11/2026): do centro da peça de origem (caixa sifonada/ralo) ao 1º desvio — a boca (raio da captura, que já abriga a bolsa da caixa) + o joelho de 45° com a luva.
     O desvio dentro dessa zona deixa a curva colada na boca (auditor: BOCA_DESALINHADA) e o tubo sem o fundo da bolsa. rP = raio da captura da peça (m); 0 = a origem não é peça */
  var _retoSaida = {};
  function retoDeSaida(r, rP, P) {
    var HG = dep("HidGeo", "./biminstgeo.js"), dn = Math.round(r * 2000), v = P.chanfro;   // hid:ok DN em mm (raio m × 2000)
    if (!(rP > 0)) return v;
    var kRs = dn + "|" + rP + "|" + P.chanfro + "|" + P.margemNo; if (_retoSaida[kRs] !== undefined) return _retoSaida[kRs];
    try {
      var f = HG && HG.faceProduto ? HG.faceProduto("pvc_esgoto", "joelho45", dn, "luva", 45) : null, cl = HG && HG.cotasConexao ? HG.cotasConexao("pvc_esgoto", "luva", dn) : null;   // hid:ok ângulo do joelho de 45° (graus)
      if (f > 0 && cl) v = Math.max(v, r4(rP + f));
      else v = Math.max(v, r4(rP + 0.05 + P.margemNo));   // hid:ok 5 cm: a mesma zona da boca do auditor (aud:geo)
    } catch (e) { v = Math.max(v, r4(rP + 0.05 + P.margemNo)); }   // hid:ok
    return (_retoSaida[kRs] = v);
  }
  /* o trecho RETO entre dois joelhos de 45° (o que sai de um com a luva e chega no outro pela bolsa) que comporta o tê da ventilação no meio: as faces das duas pontas + 2 tês − 2 mm cada */
  var _retaTeRota = {};
  function minRetaTe(r) {
    var dn = Math.round(r * 2000), k = String(dn); if (_retaTeRota[k] !== undefined) return _retaTeRota[k];   // hid:ok DN em mm (raio m × 2000)
    var v = 0, HG = dep("HidGeo", "./biminstgeo.js");
    try {
      if (HG && HG.faceProduto && dn > 0 && dn <= 50) {   // hid:ok só o ramal de DN até 50
        var fT = HG.faceProduto("pvc_esgoto", "te", dn, "bolsa"), cl = HG.cotasConexao("pvc_esgoto", "luva", dn), pb = num(cl && (cl.pb2 || cl.pb), 0) / 1000;
        var fS = HG.faceProduto("pvc_esgoto", "joelho45", dn, "luva", 45), fC = HG.faceProduto("pvc_esgoto", "joelho45", dn, "bolsa", 45);   // hid:ok ângulo do joelho de 45° (graus)
        if (fT > 0 && fS > 0 && fC > 0 && pb > 0) v = r4(2 * fT + fS + fC + 4 * pb - 0.004);   // hid:ok 2 mm de bolsa por lado: a mesma régua do auditor
      }
    } catch (e) { v = 0; }
    return (_retaTeRota[k] = v);
  }
  var RESTO_LINHA = 0.15;   // hid:ok 15 cm: o que sobra da linha DN 100 depois da junção deslizada (m)
  var _minTeRota = {};
  function minDiagonalTe(r) {
    var dn = Math.round(r * 2000), k = String(dn); if (_minTeRota[k] !== undefined) return _minTeRota[k];   // hid:ok DN em mm (raio m × 2000)
    var v = 0, HG = dep("HidGeo", "./biminstgeo.js");
    try {
      if (HG && HG.faceProduto && dn > 0 && dn <= 50) {   // hid:ok só o ramal de DN até 50: o que recebe a ventilação (o coletor DN 100 já comporta)
        var fT = HG.faceProduto("pvc_esgoto", "te", dn, "bolsa"), cl = HG.cotasConexao("pvc_esgoto", "luva", dn), pb = num(cl && (cl.pb2 || cl.pb), 0) / 1000, fV = 0;   // hid:ok
        [Math.min(100, dn * 2), dn].forEach(function (dd) { var f = HG.faceProduto("pvc_esgoto", "juncao", dd, "derivacao"); if (f > fV) fV = f; });   // hid:ok DN do coletor
        var f45 = HG.faceProduto("pvc_esgoto", "joelho45", dn, "luva", 45); if (f45 > fV) fV = f45;   // hid:ok ângulo do joelho de 45° (graus)
        if (fT > 0 && fV > 0 && pb > 0) v = r4(2 * (fT + fV + 2 * pb - 0.002));   // hid:ok 2 mm de bolsa: a mesma régua do auditor
      }
    } catch (e) { v = 0; }
    return (_minTeRota[k] = v);
  }
  /* ⚠ FAMÍLIA RASA (15/11/2026, Casa 487): o trilho do vidro retrátil da área gourmet entra 3,5 cm no piso (y0 = −0,035) e, no térreo (faixa
     do esgoto sem fundo), virava parede sob o piso inteiro do gourmet — o banheiro do fundo ficava sem esgoto. A família que só encosta no
     piso (até 6 cm abaixo) não barra o esgoto ENTERRADO do térreo; a conferência 3D (rota:conferenciaFamilia) ainda descarta o tubo que de
     fato a atravesse. Fora do térreo (faixa com fundo) nada muda. */
  var FAMILIA_RASA = 0.06;   // hid:ok 6 cm: embutimento de trilho/soleira/pé no contrapiso (m) — rota:familiaRasa
  var MARGEM_AMPLA = 3.0;   // hid:ok área de busca ampla (m) — a 2ª tentativa do esgoto (rota:margemAmpla)
  var FOLGA_ENCAIXE = 0.005;   // hid:ok 5 mm de tubo à vista entre as duas peças (corte na obra)
  function simplificar(pts) {
    var out = [];
    pts.forEach(function (p) {
      if (out.length >= 2) {
        var a = out[out.length - 2], b = out[out.length - 1], u = un2(a, b), v = un2(b, p);
        if (Math.abs(u.x * v.z - u.z * v.x) < EPS && u.x * v.x + u.z * v.z > 0) out[out.length - 1] = p; else out.push(p);
      } else if (!out.length || d2(out[out.length - 1], p) > EPS) out.push(p);
    });
    return out;
  }
  /* ⚠ ESGOTO: cada canto de 90° no horizontal vira dois desvios de 45°
     (NBR 8160 pede, no horizontal, peças até 45°; o biminst acusa o joelho
     de 90°). Perna = parametros.chanfro, encolhida até caber; se nada cabe,
     o canto fica e a validação do biminst o mostra (nunca escondido). */
  /* ⚠ DEGRAU CURTO (19/10/2026): duas linhas da grade a poucos centímetros uma da outra (o ponto do aparelho e o da caixa
     sifonada, 8 cm fora de prumo) davam um degrau reto-lateral-reto com a perna do meio menor que o chanfro: nenhuma das duas
     curvas de 90° cabia em 45° e o joelho ficava. O degrau vira UMA diagonal de 45° (m × m) entre as duas retas, com duas curvas
     de 45° — o mesmo desvio, sem joelho de 90° no horizontal. A diagonal passa pela mesma conferência de folga (segLivre). */
  function degrausCurtos(pts, P, segLivre) {
    var i = 0, guard = 0, ult = PONTOS_DEGRAU - 1;
    while (i + ult < pts.length && guard++ < MAX_DEGRAUS) {
      var p0 = pts[i], p1 = pts[i + 1], p2 = pts[i + 2], p3 = pts[i + ult], u1 = un2(p0, p1), u2 = un2(p1, p2), u3 = un2(p2, p3);
      var m = d2(p1, p2), L1 = d2(p0, p1), L3 = d2(p2, p3);
      if (Math.abs(u1.x * u2.x + u1.z * u2.z) > EPS || Math.abs(u1.x * u3.x + u1.z * u3.z - 1) > EPS || !(m < 2 * P.chanfro - EPS) || m * Math.SQRT2 < P.margemNo - EPS) { i++; continue; }
      var cand = [m / 2, Math.min(m, L1), Math.max(0, m - L3)], feito = false;
      for (var k = 0; k < cand.length && !feito; k++) {
        var t = r4(cand[k]), r1 = L1 - t, r3 = L3 - (m - t);
        if (t < -EPS || t > m + EPS || r1 < -EPS || r3 < -EPS) continue;
        if ((r1 > EPS && r1 < P.margemNo / 2 - EPS) || (r3 > EPS && r3 < P.margemNo / 2 - EPS)) continue;
        var A = { x: r4(p1.x - u1.x * t), z: r4(p1.z - u1.z * t) }, B = { x: r4(p2.x + u1.x * (m - t)), z: r4(p2.z + u1.z * (m - t)) }, dg = un2(A, B);
        /* ⚠ (revisão 19/10/2026) a diagonal que COME a reta de fora (A em p0 ou B em p3) faz o canto com o trecho vizinho: só
           vale se esse canto também for de até 45°. Sem isto, o "calombo" (desce, anda 2 cm, volta) virava giro de 135° sem
           aviso, e a reta curta que leva à junção de 45° sumia — o ramal entrava no coletor a 90° (tê no horizontal) */
        if (i > 0 && d2(A, p0) <= EPS) { var u0 = un2(pts[i - 1], p0); if (u0.x * dg.x + u0.z * dg.z < Math.SQRT1_2 - EPS) continue; }
        if (i + ult < pts.length - 1 && d2(B, p3) <= EPS) { var u4 = un2(p3, pts[i + ult + 1]); if (dg.x * u4.x + dg.z * u4.z < Math.SQRT1_2 - EPS) continue; }
        if (!segLivre(A, B)) continue;
        var novo = [];
        if (d2(A, p0) > EPS) novo.push(A); else pts[i] = A;
        if (d2(B, p3) > EPS) novo.push(B); else pts[i + ult] = B;
        pts.splice.apply(pts, [i + 1, 2].concat(novo)); feito = true;
      }
      if (!feito) i++;
    }
    return pts;
  }
  /* ⚠ DESVIO QUE NÃO SE MONTA (27/12/2026, ramal da bacia ao lado do ralo do box): a grade anda de 5 em 5 cm, e o ramal DN 100 saía da linha só 5 cm para passar pelo ralo e
     voltava depois. Nos 7 cm de diagonal não cabem os dois joelhos de 45° (as peças ficavam uma dentro da outra). O desvio que vai e volta abre até caber as duas peças; se não há
     espaço, fica o de antes e a conferência de encaixe avisa. */
  function abrirDesvio(pts, P, segLivre, r, rIni, rFim) {
    if (!(r > 0)) return pts;
    var need = r4(Math.ceil(encaixeEs(r, "joelho45", P) / Math.SQRT2 / P.passo - EPS) * P.passo);
    if (!(need > 0)) return pts;
    for (var i = 0; i + PONTOS_DEGRAU - 1 < pts.length; i++) {
      /* ⚠ a perna que CHEGA numa caixa/ralo é a boca da peça: aberta, o tubo parava ao lado da caixa, a 10 cm do centro */
      if (i + PONTOS_DEGRAU === pts.length && rFim > 0) continue;
      /* ⚠ na SAÍDA da caixa a perna aberta só serve se o desvio de 45° a comer inteira (o tubo nasce no centro, em diagonal: a boca é radial). Sobrando um pedaço, a curva fica dentro da boca */
      if (i === 0 && rIni > 0 && (r > 0.025 + EPS || d2(pts[1], pts[2]) / 2 - P.margemNo / 2 < need - EPS || need > 2 * P.chanfro)) continue;   // hid:ok raio do DN 50: a saída DN 75 da caixa grande, aberta, tomava o lugar do ramal que chega nela
      var a = pts[i], b = pts[i + 1], c = pts[i + 2], d = pts[i + 3], m1 = d2(a, b), m2 = d2(c, d), v1 = un2(a, b), v2 = un2(c, d), w = un2(b, c);
      if (Math.abs(v1.x * w.x + v1.z * w.z) > EPS || Math.abs(v1.x * v2.x + v1.z * v2.z + 1) > EPS || Math.min(m1, m2) >= need - EPS || Math.min(m1, m2) < EPS) continue;
      var s = r4(need - Math.min(m1, m2)), b2 = { x: r4(b.x + v1.x * s), z: r4(b.z + v1.z * s) }, c2 = { x: r4(c.x + v1.x * s), z: r4(c.z + v1.z * s) };
      if (d2(b2, c2) < need * 2 || !segLivre(a, b2) || !segLivre(b2, c2) || !segLivre(c2, d)) continue;
      pts[i + 1] = b2; pts[i + 2] = c2;
    }
    return pts;
  }
  var SOBRA_MIN = 0.02;   // hid:ok 2 cm: menos que isso não é tubo
  function chanfrar(pts, P, segLivre, avisos, falhos, uFim, r, rIni, rFim) {
    if (pts.length < PONTOS_CANTO) return pts;
    /* ⚠ RALO E CAIXA QUASE NA MESMA LINHA (27/12/2026): 2 cm fora, o ramal fazia um degrau de 2 cm no meio do caminho (e a rede o lia como anel e apagava o tubo). As duas bocas são
       radiais: um tubo reto só, de centro a centro */
    if (rIni > 0 && rFim > 0 && pts.length === PONTOS_DEGRAU && d2(pts[1], pts[2]) <= DEGRAU_RETO + EPS) {
      /* junto da caixa os outros ramais também chegam: ali vale a boca dela, não a folga entre tubos */
      var fR = pts[pts.length - 1], uR = un2(pts[0], fR), sR = d2(pts[0], fR) - rFim - 2 * r - P.folga;   // hid:ok os dois meios-tubos
      if (sR > EPS && segLivre(pts[0], { x: r4(pts[0].x + uR.x * sR), z: r4(pts[0].z + uR.z * sR) })) return [pts[0], fR];
    }
    pts = degrausCurtos(abrirDesvio(pts.slice(), P, segLivre, r, rIni, rFim), P, segLivre);
    var out = [pts[0]];
    for (var i = 1; i < pts.length - 1; i++) {
      var a = out[out.length - 1], c = pts[i], b = pts[i + 1], u1 = un2(a, c), u2 = un2(c, b);
      if (Math.abs(u1.x * u2.x + u1.z * u2.z) > EPS) { out.push(c); continue; }        /* não é 90° (ex.: o desvio da junção) */
      /* nas pontas da rota o desvio pode comer o trecho inteiro (sai do pé da descida ou
         chega no TQ/caixa já em diagonal); no meio, divide o trecho com o canto vizinho */
      var ini = i === 1, fim = i + 1 === pts.length - 1;
      /* B4 (06/11/2026): no fim que chega numa junção a 90° (uFim), comer a perna inteira só se a diagonal entrar A FAVOR do fluxo
         (aí ela É a junção de 45°); contra o fluxo (135°), a perna fica — o tê a 90° continua avisado, nunca vira entrada contra o fluxo */
      if (fim && uFim && ((c.x + u2.x * d2(c, b)) - (c.x - u1.x * Math.min(P.chanfro, d2(c, b)))) * uFim.x + ((c.z + u2.z * d2(c, b)) - (c.z - u1.z * Math.min(P.chanfro, d2(c, b)))) * uFim.z < -EPS) fim = false;
      var L1 = ini ? d2(a, c) : d2(a, c) - P.margemNo, L2 = fim ? d2(c, b) : d2(c, b) / 2 - P.margemNo / 2;
      var d = r4(Math.min(P.chanfro, L1, L2)), feito = false;   // rota:chanfro
      /* ⚠ SOBRA DE MILÍMETROS (27/12/2026, lavatório direto ao tubo de queda): a perna de 7,0 cm com o desvio de 6,75 cm deixava um tubo de 2,5 mm na ponta, que o modelador recusa, e a
         solução inteira era descartada. A sobra menor que 2 cm entra no desvio */
      [ini ? d2(a, c) : 0, fim ? d2(c, b) : 0].forEach(function (Lp) { if (Lp - d > EPS && Lp - d < SOBRA_MIN && (ini || d2(a, c) - Lp >= P.margemNo / 2) && (fim || d2(c, b) - Lp >= P.margemNo / 2)) d = r4(Lp); });
      /* TOCO RETO NA PORTA (16/11/2026, BOCA_DESALINHADA da caixa sifonada do modo rápido): o desvio de 15 cm deixava um toco de 10 cm entre o centro da caixa e o 1º joelho — a curva na zona da
         boca e a diagonal fora do eixo (o tubo termina 39 mm antes do fundo da bolsa). Quem sai (ou chega) de uma peça começa (termina) com o toco RETO no eixo da porta: a boca + o joelho de 45° (retoDeSaida). Sobra do trecho maior que o desvio mas menor que o toco: o desvio come o trecho inteiro e nasce NO CENTRO da peça (a boca da caixa/ralo é radial: o tubo
         coaxial sai em qualquer direção, sem curva dentro dela); sobra de toco inteiro: fica o toco e o desvio de sempre */
      if (ini && rIni > 0 || fim && rFim > 0) {
        var rI = ini && rIni > 0 ? retoDeSaida(r, rIni, P) : 0, rF = fim && rFim > 0 ? retoDeSaida(r, rFim, P) : 0;
        var sobI = ini ? d2(a, c) - d : Infinity, sobF = fim ? d2(c, b) - d : Infinity;
        if ((sobI > EPS && sobI < rI - EPS) || (sobF > EPS && sobF < rF - EPS)) {
          var dT = r4(Math.min(ini && sobI < rI - EPS ? d2(a, c) : Infinity, fim && sobF < rF - EPS ? d2(c, b) : Infinity, ini ? d2(a, c) : L1, fim ? d2(c, b) : L2));
          /* o desvio do toco não passa de 2 × o chanfro: mais largo que isso a diagonal invade a zona livre da peça vizinha e a busca dela fica sem caminho (o ralo da banheira da Casa 487: 9 s para 110 s, 28 cantos com 31 cm) */
          if (dT >= P.margemNo / 2 - EPS && dT <= 2 * P.chanfro + EPS) d = dT;
        }
      }
      for (var tent = 0; tent < TENTATIVAS && !feito && d >= P.margemNo / 2; tent++) {
        var p = { x: r4(c.x - u1.x * d), z: r4(c.z - u1.z * d) }, q = { x: r4(c.x + u2.x * d), z: r4(c.z + u2.z * d) };
        if (segLivre(p, q)) { if (d2(p, a) > EPS) out.push(p); if (d2(q, b) > EPS) out.push(q); feito = true; } else d = r4(d / 2);
      }
      if (!feito) { out.push(c); if (falhos) falhos.push(c); avisos.push(prob("curva de 90° no esgoto em " + fxz(c.x, c.z) + ": sem espaço para dois desvios de 45° — ajuste à mão ou refaça com a grade mais fina", [pt3(c.x, null, c.z)], { tipo: "parametro", campo: "passo", sugerido: r4(P.passo / 2) })); }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }

  /* a junção da diagonal única da caixa/ralo F0 no ramal A→B (a favor do fluxo), ou null se ela não comporta as peças */
  function diagonalDaCaixa(F0, A, B, o, P) {
    var rPc = num(o.de && o.de.peca && o.de.peca.hub && o.de.peca.hub.r, 0); if (!(rPc > 0) || !(d2(A, B) > EPS)) return null;
    var u = un2(A, B), dJ = encaixeEs(o.r, "juncao", P) / Math.SQRT2, sF = (F0.x - A.x) * u.x + (F0.z - A.z) * u.z, hF = Math.abs((F0.x - A.x) * u.z - (F0.z - A.z) * u.x);
    if (hF < Math.max(dJ, rPc + P.margemNo) - EPS || hF > DIRETO_MAX || sF + hF < P.margemNo + dJ || d2(A, B) - sF - hF < Math.max(RESTO_LINHA, P.margemNo) - EPS || hF * Math.SQRT2 < 0.85 * minDiagonalTe(o.r) - EPS) return null;   // hid:ok 85 %: uma das pontas é a boca da caixa, mais curta que um joelho
    return { x: r4(A.x + u.x * (sF + hF)), z: r4(A.z + u.z * (sF + hF)) };
  }
  /* --------------------------------------------- uma rota até a árvore */
  function rotear(W, G, arv, o) {
    var P = W.P, ini = G.idx(o.de.x, o.de.z);
    if (ini < 0) return { erro: "ponto fora da grade" };
    var alvos = {}, ign = o.ignorar || {};
    if (o.alvoPeca != null) { var kp = G.idx(o.alvoPeca.x, o.alvoPeca.z); if (kp >= 0) alvos[kp] = { tipo: "peca", no: o.alvoPeca.no }; }
    if (o.alvoPeca == null || o.igual) {
      if (o.raiz) { var kr = G.idx(o.raiz.x, o.raiz.z); if (kr >= 0) alvos[kr] = { tipo: "raiz" }; }
      /* ⚠ junção só no MEIO de uma aresta horizontal reta, longe das pontas — senão
         nasce nó de 4 trechos (cruzeta) ou trecho de centímetros */
      arv.arestas.forEach(function (a) {
        if (!a.vivo) return;
        /* FRENTE H4: com o alvo na caixa, só o ramal do aparelho IGUAL que vai à MESMA caixa (2 lavatórios da bancada dupla) */
        if (o.alvoPeca != null ? !(o.igual && a.igual === o.igual) : (a.paraCaixa && !o.aceitaCaixa)) return;
        var A = arv.nos[a.de], B = arv.nos[a.para], horiz = Math.abs(A.z - B.z) < EPS, vert = Math.abs(A.x - B.x) < EPS;
        if (!horiz && !vert) return;
        var folga = o.folgaJuncao, linha = horiz ? G.xs : G.zs, fixo = horiz ? A.z : A.x, ini2 = horiz ? Math.min(A.x, B.x) : Math.min(A.z, B.z), fim = horiz ? Math.max(A.x, B.x) : Math.max(A.z, B.z);
        linha.forEach(function (v) {
          if (v < ini2 + folga - EPS || v > fim - folga + EPS) return;
          var p = horiz ? { x: v, z: fixo } : { x: fixo, z: v };
          if (d2(p, A) < folga - EPS || d2(p, B) < folga - EPS) return;
          if (o.proibirPerto && o.proibirPerto.some(function (q) { return d2(p, q) < q.raio; })) return;
          var k = G.idx(p.x, p.z); if (k >= 0 && !alvos[k]) alvos[k] = { tipo: "aresta", aresta: a.id };
        });
      });
    }
    /* B3 (06/11/2026, R-C9): com o registro na DESCIDA da entrada, o pé da descida vira o TÊ do ramal — o 2º lado do ramal chega
       nele (sem toco de 8 cm até um tê no ramal). Só alinhado com o 1º lado (o tê: o ramal passa reto e a descida é a derivação). */
    var dirAlvo = null;
    if (o.raizTe) { var kt = G.idx(o.raizTe.x, o.raizTe.z); if (kt >= 0 && kt !== ini) { alvos[kt] = { tipo: "raiz" }; (dirAlvo = {})[kt] = o.raizTe.dir; } }
    /* B3 (06/11/2026, conexões mínimas; "a junção só nasce a 8 cm dos nós"): o pé da DESCIDA de um ponto já ligado (o joelho do ramal
       para a descida) também vira o tê — o outro ponto chega nele alinhado com o ramal. Antes a junção tinha de ficar a margemNo (8 cm)
       dos nós: com o ponto vizinho a 10 cm, nenhuma junção cabia e a rota dava a volta (no piso, por fora da parede, z = −0,30 m). */
    arr(o.teNos).forEach(function (t) { var kn = G.idx(t.x, t.z); if (kn >= 0 && kn !== ini && !alvos[kn]) { alvos[kn] = { tipo: "peca", no: t.no }; (dirAlvo = dirAlvo || {})[kn] = t.dir; } });
    delete alvos[ini];
    /* ⚠ CORREDOR de chegada: a folga da árvore bloqueia os nós em volta dela — e
       com isso o próprio ponto de junção ficava inalcançável. Em volta de cada alvo,
       os nós nas direções ORTOGONAIS livres (sem tubo saindo dali) podem ser usados
       só para chegar; nunca na direção de um tubo que já sai do alvo (sobreporia). */
    var corredor = {}, alc = o.r + o.rArv + P.folga + P.afastamento + P.passo;
    /* … e na SAÍDA: o ponto do aparelho a 10 cm do esgoto dele (lavatório real) tinha todos os
       vizinhos dentro do afastamento e a rota não saía do lugar. A interferência que sobrar
       aparece no fim, na conferência 3D (aviso com os dois ids) — nunca escondida. */
    Object.keys(alvos).concat([String(ini)]).forEach(function (ks) {   // rota:saida
      var k = Number(ks), p = G.pt(k), usadas = [];
      arv.segs().forEach(function (S) {
        if (d2(S.a, p) < EPS) usadas.push(un2(S.a, S.b)); else if (d2(S.b, p) < EPS) usadas.push(un2(S.b, S.a));
        else if (ptSeg2(p, S.a, S.b).d < EPS) { usadas.push(un2(S.a, S.b)); usadas.push(un2(S.b, S.a)); }
      });
      W.tubos.forEach(function (T) { if (d2(T.a, T.b) < EPS) return; if (d2(T.a, p) < EPS) usadas.push(un2(T.a, T.b)); else if (d2(T.b, p) < EPS) usadas.push(un2(T.b, T.a)); });
      for (var d = 0; d < NDIR; d++) {
        if (usadas.some(function (u) { return u.x * DI[d] + u.z * DJ[d] > Math.SQRT1_2; })) continue;
        var v = G.viz(k, d);
        while (v >= 0 && d2(G.pt(v), p) <= alc + EPS) { (corredor[v] = corredor[v] || []).push(p); v = G.viz(v, d); }   /* B4: guarda de qual alvo/saída é o corredor */
      }
    });
    var semSalto = {};   /* os saltos de transposição que o caminho inteiro reprovou (falta reta livre): a busca recomeça sem eles */
    var ctxR = contextoRota(W, G, { b0: o.b0, b1: o.b1, r: o.r, rArv: o.rArv, modo: o.modo, sistema: arv.sistema, arvore: arv, ignorar: ign, ini: ini, alvos: alvos, raiz: o.raizPlanta, corredor: corredor, dePt: { x: o.de.x, z: o.de.z }, corredorSolto: !!o.corredorSolto, passaVert: o.passaVert || null, dirAlvo: dirAlvo, transp: o.transp || null, semSalto: semSalto, curva: o.curva, folgaPe: o.folgaPe || null });
    /* ⚠ ESGOTO: se a junção de 45° não cabe naquele ponto, o ponto sai da lista e a
       busca recomeça — antes ficava um tê de 90° no horizontal com um aviso, e o
       teste mostrou que quase sempre havia outro ponto da árvore onde a de 45° cabia.
       ⚠ O MESMO para a curva: rota colada no limite da folga (ex.: a 10 cm da descida da
       bacia) não tem espaço para os dois desvios de 45°; aquele nó fica proibido de virar
       e a busca recomeça. Só se nada fechar fica o joelho, com aviso e o ponto. */
    var semCurva = {}, melhor = null, HTr = o.transp ? dep("HidTransp", "./biminsttransp.js") : null;
    /* a saída da caixa sifonada sai reta até passar da boca e do chanfro: o desvio de 45° colado na caixa saía fora do eixo da boca (só quando o ramal dela vem depois do do aparelho direto) */
    if (o.retoDaPeca > 0) for (var kS = 0; kS < G.nx * G.nz; kS++) { if (d2(G.pt(kS), o.de) <= o.retoDaPeca + EPS) semCurva[kS] = 1; }
    /* as arestas LONGAS do caminho (transposições): o nó de saída, a direção e o que o A* guardou delas */
    function saltosDe(nos) {
      var out = [];
      for (var q = 1; q < nos.length; q++) {
        var a0 = nos[q - 1], b0 = nos[q], df = Math.abs(b0 - a0); if (df === 1 || df === G.nx) continue;
        var pa = G.pt(a0), pb = G.pt(b0), uu = un2(pa, pb), dd = 0;
        while (dd < NDIR - 1 && !(DI[dd] === Math.round(uu.x) && DJ[dd] === Math.round(uu.z))) dd++;   /* a direção da grade (0 +x, 1 +z, 2 −x, 3 −z) do vetor unitário */
        var sl = ctxR.salto(a0, dd);
        if (sl) out.push({ de: a0, d: dd, sl: sl });
      }
      return out;
    }
    for (var volta = 0; volta < MAX_VOLTAS; volta++) {
      var res = aEstrela(G, ini, { livre: ctxR.livre, aresta: ctxR.aresta, alvos: alvos, curva: o.curva, max: P.maxEstados, semCurva: semCurva, salto: HTr ? ctxR.salto : null });
      if (!res) break;
      var pts = simplificar(res.nos.map(function (k) { return G.pt(k); })), alvo = alvos[res.alvo], juncao = null, av = [];
      /* TRANSPOSIÇÃO: a reta livre dos dois lados (A + margemNo) pelo CAMINHO inteiro — o canto, o ponto do aparelho ou a junção mais perto
         do cruzamento; sem ela este salto sai da busca (o desvio de sempre assume) */
      var saltos = HTr ? saltosDe(res.nos) : [], ruimS = null;
      saltos.forEach(function (sj) {
        if (ruimS) return;
        var Xp = { x: sj.sl.x, z: sj.sl.z }, ia = -1;
        for (var qs = 1; qs < pts.length && ia < 0; qs++) if (ptSeg2(Xp, pts[qs - 1], pts[qs]).d < EPS) ia = qs;
        var avS = ia < 0 ? { ok: false } : HTr.avaliar({ sistema: arv.sistema, material: o.transp.material, dn: o.transp.dn, cruzadoSistema: "agua_fria", cruzadoDn: sj.sl.dnCruzado, cos: 0, dy: 0,
                                                        retaAntes: d2(Xp, pts[ia - 1]), retaDepois: d2(Xp, pts[ia]), margem: P.margemNo });
        if (!avS.ok) ruimS = sj;
      });
      if (ruimS) { semSalto[ruimS.de * NDIR + ruimS.d] = 1; continue; }
      if (alvo.tipo === "aresta") {
        var a = arv.arestas[alvo.aresta], A = arv.nos[a.de], B = arv.nos[a.para], J = pts[pts.length - 1];
        juncao = { aresta: a.id, x: J.x, z: J.z };
        var tentarJ = o.juncao45 && pts.length >= 2;   // rota:tentaJuncao
        /* ⚠ A DIAGONAL DA CAIXA VALE PARA QUALQUER RAMAL AO LADO DELA (27/12/2026, lavabo da casa completa): a busca escolhia o ramal cujo canto ficava mais perto na grade, a 13 cm da boca,
           e o tubo fazia quatro curvas; o ramal da bacia, do outro lado, recebia a caixa numa diagonal só. Não anda mais que o caminho achado + 10 cm */
        if (tentarJ && volta === 0 && pts.length >= PONTOS_CANTO) {
          var LpC = 0, melD = null; for (var qC = 1; qC < pts.length; qC++) LpC += d2(pts[qC - 1], pts[qC]);
          arv.arestas.forEach(function (aD) {
            if (!aD.vivo || aD.paraCaixa) return;
            var JD = diagonalDaCaixa(pts[0], arv.nos[aD.de], arv.nos[aD.para], o, P); if (!JD) return;
            var LD = d2(pts[0], JD); if (LD > LpC + 0.1 || (melD && LD >= melD.L - EPS) || !ctxR.segLivre(pts[0], JD, aD.id)) return;   // hid:ok 10 cm a mais por três curvas a menos
            melD = { L: LD, J: JD, id: aD.id };
          });
          if (melD) { pts = [pts[0], melD.J]; juncao = { aresta: melD.id, x: melD.J.x, z: melD.J.z }; tentarJ = false; }
        }
        if (tentarJ) {
          /* a junção entra a 45° NO SENTIDO DO ESCOAMENTO — o último trecho chega
             perpendicular em J; vira P → J' (J' = J + d·u a jusante) */
          var u = un2(A, B), prev = pts[pts.length - 2], v = un2(prev, J), Lseg = d2(prev, J);
          var lim = pts.length >= PONTOS_CANTO ? Lseg / 2 - P.margemNo / 2 : Lseg - P.margemNo;
          /* ENCAIXE (07/11/2026): a diagonal da junção (d·√2) PREFERE comportar o joelho de 45° com a luva + a derivação da junção (o DN 100 pede
             mais que o chanfro); sem espaço fica a menor que cabe, como antes (a junta direta e o auditor de encaixe 3D cuidam do resto) */
          var dJ = encaixeEs(o.r, "juncao", P) / Math.SQRT2;
          var d = r4(Math.min(Math.max(P.chanfro, dJ), lim, d2(J, B) - P.margemNo)), ok = false;   // rota:juncao45
          /* a diagonal que comporta o tê da ventilação (reserva): toma o último trecho reto inteiro; sem espaço/folga cai na de sempre */
          var dTe = o.reservaTe ? minDiagonalTe(o.r) : 0;
          /* ⚠ DA CAIXA DIRETO AO RAMAL (27/12/2026): a caixa ao lado do ramal saía por um canto e o canto da junção vinha 20 cm depois: duas curvas de 45° e um toco para andar 40 cm.
             A boca é radial: uma diagonal só, do centro da peça à junção a favor do fluxo, faz o mesmo caminho sem nenhum joelho. Ela comporta o tê da ventilação: 85 % da medida entre
             dois joelhos, porque uma das pontas é a boca da caixa, mais curta que um joelho */
          if (pts.length >= PONTOS_CANTO && pts.length <= PONTOS_DEGRAU && !av.length) {
            var F0 = pts[0], LpF = 0, JF = diagonalDaCaixa(F0, A, B, o, P);
            for (var qF = 1; qF < pts.length; qF++) LpF += d2(pts[qF - 1], pts[qF]);
            if (JF && d2(F0, JF) <= LpF + EPS && ctxR.segLivre(F0, JF, a.id)) { pts = [F0, JF]; juncao.x = JF.x; juncao.z = JF.z; ok = true; }
          }
          /* 1º o desvio de sempre com o trecho reto do meio comportando o tê: o canto da peça anda para a frente (o toco reto da boca + o desvio de 45°) levando junto o trecho seguinte, e a
             junção desliza a jusante o mesmo tanto (o 2º trecho, reto, não encolhe) */
          if (dTe > 0 && pts.length === PONTOS_CANTO && !ok) {
            var rTe = minRetaTe(o.r), aI = pts[0], wI = un2(aI, prev), lI = d2(aI, prev), rPo = num(o.de && o.de.peca && o.de.peca.hub && o.de.peca.hub.r, 0);
            if (rTe > 0 && Lseg - 2 * P.chanfro >= rTe - EPS && wI.x * u.x + wI.z * u.z >= 1 - EPS) {
              var dlt = r4(Math.max(0, retoDeSaida(o.r, rPo, P) + P.chanfro - lI));
              if (dlt > EPS && d2(J, B) - dlt - P.chanfro >= RESTO_LINHA - EPS) {
                var prev2 = { x: r4(prev.x + wI.x * dlt), z: r4(prev.z + wI.z * dlt) }, J2 = { x: r4(J.x + u.x * dlt), z: r4(J.z + u.z * dlt) };
                if (ctxR.segLivre(aI, prev2, a.id) && ctxR.segLivre(prev2, J2, a.id)) { prev = prev2; J = J2; pts[pts.length - 2] = prev2; pts[pts.length - 1] = J2; juncao.x = J2.x; juncao.z = J2.z; Lseg = d2(prev, J); }   // rota:reservaTe
              }
            }
          }
          if (!ok && dTe > 0 && d * Math.SQRT2 < dTe - EPS && Lseg * Math.SQRT2 >= dTe - EPS && pts.length >= PONTOS_CANTO) {
            /* a diagonal parte do trecho de ANTES do canto (que corre no sentido do fluxo): o canto some e a junção desliza a jusante só o que falta dos 45° (Lseg − e) */
            var aIn = pts[pts.length - 3], wIn = un2(aIn, prev), lenIn = d2(aIn, prev);
            if (wIn.x * u.x + wIn.z * u.z >= 1 - EPS) {
              var iniR = pts.length === PONTOS_CANTO ? retoDeSaida(o.r, num(o.de && o.de.peca && o.de.peca.hub && o.de.peca.hub.r, 0), P) : P.chanfro;   /* o 1º desvio fora da zona da boca da peça de origem */
              var eR = Math.max(0, Math.min(Lseg, lenIn - Math.max(P.chanfro, iniR))), shR = r4(Lseg - eR);
              if (d2(J, B) - shR >= RESTO_LINHA - EPS) {   /* a linha a jusante da junção nova não vira um toco (a declividade de 1 % num trecho de 10 cm cai no arredondamento) */
                var Sf = { x: r4(prev.x - wIn.x * eR), z: r4(prev.z - wIn.z * eR) }, Jf = { x: r4(J.x + u.x * shR), z: r4(J.z + u.z * shR) };
                if (ctxR.segLivre(Sf, Jf, a.id) && (eR < EPS || ctxR.segLivre(aIn, Sf, a.id))) { pts[pts.length - 2] = Sf; pts[pts.length - 1] = Jf; juncao.x = Jf.x; juncao.z = Jf.z; ok = true; }   // rota:reservaTe
              }
            }
          }
          /* ⚠ RALO/CAIXA AO LADO DO RAMAL (27/12/2026): do centro da peça ao joelho de 45° sobravam 12 cm e a curva ficava dentro da boca. A boca é radial: o tubo já sai do centro na
             diagonal, direto para a junção, com um joelho a menos (a mesma regra do toco reto na porta, em chanfrar) */
          if (!ok && pts.length === 2) {
            var rPd = num(o.de && o.de.peca && o.de.peca.hub && o.de.peca.hub.r, 0);
            if (rPd > 0 && Lseg - d > EPS && Lseg - d < retoDeSaida(o.r, rPd, P) - EPS && Lseg <= 2 * P.chanfro + EPS && Lseg >= dJ - EPS && d2(J, B) - Lseg >= RESTO_LINHA - EPS) {
              var Jd = { x: r4(J.x + u.x * Lseg), z: r4(J.z + u.z * Lseg) };
              if (ctxR.segLivre(prev, Jd, a.id)) { pts[1] = Jd; juncao.x = Jd.x; juncao.z = Jd.z; ok = true; }
            }
          }
          /* o ramal da caixa que entra no do aparelho direto (trecho curto): a diagonal comporta as peças, ou a curva de chegada vai mais cedo */
          for (var tent = 0; tent < TENTATIVAS && !ok && d >= (o.dMinJ ? dJ : P.margemNo / 2); tent++) {
            var Pp = { x: r4(J.x - v.x * d), z: r4(J.z - v.z * d) }, Jl = { x: r4(J.x + u.x * d), z: r4(J.z + u.z * d) };
            if (ctxR.segLivre(Pp, Jl, a.id)) { pts[pts.length - 1] = Pp; pts.push(Jl); juncao.x = Jl.x; juncao.z = Jl.z; ok = true; } else d = r4(d / 2);
          }
          if (!ok) {
            /* ⚠ B4 (06/11/2026, INSERCAO_90 do lavabo da CASA-COMPLETA; NBR 8160 4.2.5.5 / R-A7-R-A8: no horizontal a junção é a 45° a
               favor do fluxo): o que não deixa a de 45° quase sempre é o ÚLTIMO trecho curto — a busca virou a 10 cm da árvore (degrau
               para passar a descida de outro aparelho). Antes o alvo saía da lista e, acabados os alvos, ficava o tê a 90°. Agora, antes
               de desistir do alvo, a curva de chegada fica proibida e a busca recomeça: ela vira mais cedo e o último trecho cresce. */
            var kC = null;
            for (var jn = res.nos.length - 2; jn > 0 && kC == null; jn--) { var w1 = un2(G.pt(res.nos[jn - 1]), G.pt(res.nos[jn])), w2 = un2(G.pt(res.nos[jn]), G.pt(res.nos[jn + 1])); if (Math.abs(w1.x * w2.x + w1.z * w2.z - 1) > EPS) kC = res.nos[jn]; }
            if (kC != null && kC !== ini && !semCurva[kC] && volta < MAX_VOLTAS - 1) { semCurva[kC] = 1; continue; }   // rota:juncaoCurvaCedo
            delete alvos[res.alvo];
            if (Object.keys(alvos).length && volta < MAX_VOLTAS - 1) continue;
            av.push(prob("junção a 90° no esgoto em " + fxz(J.x, J.z) + ": sem espaço para a de 45° — ajuste à mão ou refaça com a grade mais fina", [pt3(J.x, null, J.z)], { tipo: "parametro", campo: "passo", sugerido: r4(P.passo / 2) }));
          }
        }
      }
      var falhos = [];
      /* B4: com o tê a 90° que sobrou, o chanfro do último canto não pode comer a perna até a junção CONTRA o fluxo (o crítico
         INSERCAO_CONTRA_FLUXO da área de serviço): uFim = o sentido do escoamento da aresta de chegada */
      var uFim = juncao && av.length && alvo.tipo === "aresta" ? un2(arv.nos[arv.arestas[juncao.aresta].de], arv.nos[arv.arestas[juncao.aresta].para]) : null;
      if (o.chanfrar) pts = chanfrar(pts, P, function (p, q) { return ctxR.segLivre(p, q, juncao ? juncao.aresta : null); }, av, falhos, uFim, o.r, num(o.de && o.de.peca && o.de.peca.hub && o.de.peca.hub.r, 0), alvo.tipo === "peca" ? num(o.alvoPeca && o.alvoPeca.r, 0) : 0);
      melhor = { res: res, pts: pts, alvo: alvo, juncao: juncao, avisos: av, transp: saltos.map(function (sj) { return { x: sj.sl.x, z: sj.sl.z, ux: sj.sl.ux, uz: sj.sl.uz, ref: sj.sl.ref, dnCruzado: sj.sl.dnCruzado, regra: sj.sl.regra, vertical: sj.sl.vertical, lado: sj.sl.lado }; }) };
      if (!falhos.length) break;
      var novo = false;
      falhos.forEach(function (c) { var k = G.idx(c.x, c.z); if (k >= 0 && !semCurva[k]) { semCurva[k] = 1; novo = true; } });
      if (!novo) break;
    }
    if (!melhor) return { erro: "sem caminho livre" };
    var cruz = {}, idsCruz = [], rs = melhor.res;
    for (var i = 1; i < rs.nos.length; i++) { var ar = ctxR.aresta(rs.nos[i - 1], rs.nos[i]); if (ar && ar.cruz) Object.keys(ar.cruz).forEach(function (k) { cruz[k] = (cruz[k] || 0) + ar.cruz[k]; }); if (ar && ar.ids) idsCruz = idsCruz.concat(ar.ids); }
    return { pts: melhor.pts, alvo: melhor.alvo, juncao: melhor.juncao, cruz: cruz, idsCruz: idsCruz, avisos: melhor.avisos, custo: rs.custo, transp: melhor.transp };
  }

  /* põe a rota na árvore: devolve o nó da folha */
  function enxertar(arv, rota, folha, info) {
    var pts = rota.pts, ids = [];
    var noIni = folha.no != null ? folha.no : arv.no(pts[0].x, pts[0].z, folha.tipo, folha.ref);
    ids.push(noIni);
    for (var i = 1; i < pts.length - 1; i++) ids.push(arv.no(pts[i].x, pts[i].z, "curva"));
    var fim;
    if (rota.alvo.tipo === "raiz") { if (arv.raiz == null) arv.raiz = arv.no(pts[pts.length - 1].x, pts[pts.length - 1].z, "raiz"); fim = arv.raiz; }
    else if (rota.alvo.tipo === "peca") fim = rota.alvo.no;
    else fim = arv.dividir(rota.juncao.aresta, rota.juncao.x, rota.juncao.z);
    ids.push(fim);
    for (var j = 1; j < ids.length; j++) arv.aresta(ids[j - 1], ids[j], info);
    return noIni;
  }

  /* ALVO DE JUNÇÃO DO PÉ DA DESCIDA (08/11/2026 — lavabo da CASA-COMPLETA: o lavatório a 10 cm do ramal do mictório ia à caixa sifonada e voltava 2,6 m). O pé da descida do
     aparelho vira a DERIVAÇÃO de uma junção de 45° num ramal que passa reto, a favor do fluxo (NBR 8160 4.2.5.5; do vertical para o horizontal vale peça até 90°, 4.2.3.4).
     Dois casos, os dois com a peça em ângulo exato:
       · DE LADO: o ramal corre ao lado da descida (δ em planta): pé com joelho de 90° e a derivação deitada, em linha reta, a 45° do ramal. Pede δ·√2 ≥ derivação + joelho + as bolsas.
         Faltando distância e sendo ponto de parede, a descida recua dentro da parede (o toco do ponto cresce), com o tubo inteiro na espessura;
       · POR CIMA: a descida cai no eixo do ramal (δ ≤ 1 cm): a derivação sobe a 45° no plano do ramal e o joelho de 45° a põe na vertical (a junção simples serve na horizontal
         e na vertical; o afluente fica acima do tronco). Sem esse primitivo a descida atravessaria o ramal.
     O δ entre os dois não tem peça em ângulo exato: fica de fora e a busca normal decide. */
  var ALCANCE_PE = 1.2, EIXO_PE = 0.01, PASSO_RECUO = 0.005;   // hid:ok até 1,20 m de reta em planta até o ramal; até 1 cm = no eixo dele; a descida recua de 5 em 5 mm
  function faceDe(cx, ramos) { var HG = dep("HidGeo", "./biminstgeo.js"); if (!HG || !HG.facesNo) return null; try { return HG.facesNo(cx, ramos); } catch (e) { return null; } }
  function juncaoDoPe(W, G, arv, f, o) {
    var P = W.P, dnF = Math.round(o.r * 2000), melhor = null, s2 = Math.SQRT1_2;   // hid:ok DN em mm (raio m × 2000)
    var ctx = contextoRota(W, G, { b0: o.b0, b1: o.b1, r: o.r, rArv: o.rArv, modo: "livre", sistema: arv.sistema, arvore: arv, ignorar: o.ignorar, ini: -1, alvos: {}, dePt: { x: f.x, z: f.z }, raiz: o.raizPlanta, curva: o.curva });
    var HGb = dep("HidGeo", "./biminstgeo.js"), cL = null; try { cL = HGb && HGb.cotasConexao ? HGb.cotasConexao("pvc_esgoto", "luva", dnF) : null; } catch (eL) { cL = null; }
    var bolsas = 2 * (cL ? (cL.pb2 || cL.pb || 0) / 1000 : 0);   /* o tubo entre as duas peças tem as duas bolsas (a régua do encaixe 3D) */
    var nT = null, recMax = 0, pertoDe = 0;   /* pertoDe: o afastamento que faltou, quando o ramal passa ao lado do pé perto demais para a peça */
    if (f.ponta && d2(f.ponta, f) > EPS) {
      var Lt = d2(f.ponta, f); nT = { x: (f.x - f.ponta.x) / Lt, z: (f.z - f.ponta.z) / Lt };
      var w0 = W.O.lista.filter(function (w) { return w.tipo === "parede" && dentro(w, f.x, f.z, -o.r); })[0];
      /* até onde a descida recua no sentido do toco com o tubo inteiro na parede */
      if (w0) for (var rr = PASSO_RECUO; rr <= 2 * w0.hw + EPS; rr += PASSO_RECUO) { if (dentro(w0, f.x + nT.x * rr, f.z + nT.z * rr, -o.r)) recMax = rr; else break; }
    }
    arv.arestas.forEach(function (a) {
      if (!a.vivo || a.paraCaixa || a.r == null || a.r < o.r - EPS) return;
      var A = arv.nos[a.de], B = arv.nos[a.para], L = d2(A, B); if (!(L > EPS)) return;
      var u = un2(A, B), dnRun = Math.round(a.r * 2000);   // hid:ok DN em mm (raio m × 2000)
      for (var rec = 0; rec <= recMax + EPS; rec += PASSO_RECUO) {
        if (rec > EPS && !nT) break;
        var E = rec > EPS ? { x: r4(f.x + nT.x * rec), z: r4(f.z + nT.z * rec) } : { x: f.x, z: f.z };
        var vx = E.x - A.x, vz = E.z - A.z, tP = vx * u.x + vz * u.z, dl = Math.abs(vx * u.z - vz * u.x), porCima = dl <= EIXO_PE;
        var proj = { x: A.x + u.x * tP, z: A.z + u.z * tP };
        if (dl * Math.SQRT2 > ALCANCE_PE) continue;
        var uv = dl > EPS ? { x: (proj.x - E.x) / dl, z: (proj.z - E.z) / dl } : { x: 0, z: 0 };
        /* a derivação da junção (a peça medida, com a redução do afluente) + o joelho do pé (45° por cima; 90° de lado) + as bolsas + o corte */
        var dirD = porCima ? [-u.x * s2, s2, -u.z * s2] : [-u.x * s2 - uv.x * s2, 0, -u.z * s2 - uv.z * s2];
        var fJ = faceDe({ tipo: "juncao", material: "pvc_esgoto", dn: dnRun }, [{ d: [u.x, 0, u.z], passante: true, dn: dnRun }, { d: dirD, chega: true, dn: dnF }]);
        var fP = faceDe({ tipo: porCima ? "joelho45" : "joelho90", material: "pvc_esgoto", dn: dnF }, [{ d: [0, 1, 0], chega: true, dn: dnF }, { d: [-dirD[0], -dirD[1], -dirD[2]], chega: false, dn: dnF }]);
        if (!fJ || fJ[1] == null || !fP || fP[1] == null) continue;
        var need = fJ[1] + fP[1] + bolsas + FOLGA_ENCAIXE, h = porCima ? cmAcima(need * s2) : 0;
        if (!porCima && dl * Math.SQRT2 < need - EPS) { if (!rec && tP > 0 && tP < L) pertoDe = Math.max(pertoDe, need / Math.SQRT2); continue; }
        var tJ = tP + (porCima ? h : dl);
        /* J no meio do trecho reto, longe das pontas (a junção tem corpo) */
        if (tJ < P.chanfro - EPS || L - tJ < P.chanfro - EPS) continue;
        var J = { x: r4(A.x + u.x * tJ), z: r4(A.z + u.z * tJ) };
        if (!porCima && !ctx.segLivre(E, J, a.id)) continue;
        var custo = (porCima ? h : dl * Math.SQRT2) + rec;
        if (!melhor || custo < melhor.custo - EPS) melhor = { custo: custo, a: a, E: E, J: J, porCima: porCima };
        break;   /* o menor recuo que serve neste ramal */
      }
    });
    if (!melhor) { if (pertoDe) (arv.faltaPe = arv.faltaPe || {})[f.ref] = { x: f.x, z: f.z, d: cmAcima(pertoDe) }; return null; }
    var novo = melhor.E;
    /* de lado: o pé da descida é joelho de 90° (a curva longa não cabe na derivação curta) */
    if (!melhor.porCima) f.peJoelho = true;
    if (d2(novo, f) > EPS) {
      /* o prumo da descida anda junto (a reserva do ponto na busca dos outros) */
      W.verticais.forEach(function (v) { if (v.ref === f.ref) { v.x = novo.x; v.z = novo.z; } });
      f.x = novo.x; f.z = novo.z;
    }
    var rota = { pts: [{ x: novo.x, z: novo.z }, { x: melhor.J.x, z: melhor.J.z }], alvo: { tipo: "aresta", aresta: melhor.a.id }, juncao: { aresta: melhor.a.id, x: melhor.J.x, z: melhor.J.z }, cruz: {}, idsCruz: [], avisos: [], custo: melhor.custo, transp: [] };
    if (melhor.porCima) rota.porCima = true;
    return rota;
  }

  /* A SAÍDA DA CAIXA SIFONADA no ramal do aparelho direto, sem o S: reta da caixa até a diagonal e a diagonal de 45° até a junção (M1 da revisão 09/11/2026: "nenhuma conexão a mais"; a busca, com o alvo só na grade, fazia 2 × 45° a mais) */
  function saidaDaCaixa(W, G, arv, f, o) {
    var P = W.P, melhor = null;
    var ctx = contextoRota(W, G, { b0: o.b0, b1: o.b1, r: o.r, rArv: o.rArv, modo: "livre", sistema: arv.sistema, arvore: arv, ignorar: o.ignorar, ini: -1, alvos: {}, dePt: { x: f.x, z: f.z }, raiz: o.raizPlanta, curva: o.curva });
    var dMin = Math.max(P.chanfro, encaixeEs(o.r, "juncao", P) / Math.SQRT2);
    arv.arestas.forEach(function (a) {
      if (!a.vivo || a.paraCaixa) return;
      var A = arv.nos[a.de], B = arv.nos[a.para], L = d2(A, B); if (!(L > EPS)) return;
      var u = un2(A, B), vx = f.x - A.x, vz = f.z - A.z, tF = vx * u.x + vz * u.z, dl = Math.abs(vx * u.z - vz * u.x); if (!(dl > EPS)) return;
      var F = { x: A.x + u.x * tF, z: A.z + u.z * tF }, n = { x: (f.x - F.x) / dl, z: (f.z - F.z) / dl };
      /* a menor diagonal que comporta as peças, com a junção longe das pontas do ramal e a reta da caixa passando da boca */
      var d = Math.max(dMin, P.chanfro - tF); if (tF + d > L - P.chanfro + EPS || dl - d < num(f.peca.hub && f.peca.hub.r, 0) + P.chanfro - EPS) return;
      var Pp = { x: r4(F.x + n.x * d), z: r4(F.z + n.z * d) }, J = { x: r4(F.x + u.x * d), z: r4(F.z + u.z * d) };
      if (!ctx.segLivre({ x: f.x, z: f.z }, Pp, a.id) || !ctx.segLivre(Pp, J, a.id)) return;
      var c = (dl - d) + d * Math.SQRT2; if (!melhor || c < melhor.c - EPS) melhor = { c: c, a: a, Pp: Pp, J: J };
    });
    if (!melhor) return null;
    return { pts: [{ x: f.x, z: f.z }, melhor.Pp, melhor.J], alvo: { tipo: "aresta", aresta: melhor.a.id }, juncao: { aresta: melhor.a.id, x: melhor.J.x, z: melhor.J.z }, cruz: {}, idsCruz: [], avisos: [], custo: melhor.c, transp: [] };
  }

  /* PAR DE CUBAS DA BANCADA (08/11/2026 — BANCADA-BAN-2C: cubas a 60 cm, a 25 cm da parede, sem reta de 31 cm para a junção de 45° de cada uma). As duas saídas do MESMO aparelho
     mandado direto ao ramal unem-se sob a bancada, dentro da parede, e descem como uma saída só: a cuba mais longe do destino desce um toco (no horizontal não há canto de 90°: NBR 8160
     4.2.3.3), corre com a declividade do DN até junto da descida da outra e entra nela por uma junção de 45° a favor do fluxo (a junção serve na vertical). Só com as duas no mesmo eixo
     embutido e com altura acima do piso. A folha que fica recebe a soma das UHC e o DN do ramal pela tabela; a descida da outra deixa de existir abaixo da união. */
  function geoUniaoCubas(f, U, dnS, dnC, i, P) {
    var s2 = Math.SQRT1_2, dU = un2(f, U);
    var fJ = faceDe({ tipo: "juncao", material: "pvc_esgoto", dn: dnS }, [{ d: [0, -1, 0], passante: true, dn: dnS }, { d: [dU.x * s2, s2, dU.z * s2], chega: true, dn: dnC }]);
    var fE = faceDe({ tipo: "joelho45", material: "pvc_esgoto", dn: dnC }, [{ d: [dU.x, 0, dU.z], chega: true, dn: dnC }, { d: [-dU.x * s2, -s2, -dU.z * s2], chega: false, dn: dnC }]);
    /* o toco vertical da cuba de longe: os dois joelhos + as bolsas */
    var HG = dep("HidGeo", "./biminstgeo.js"), fJ90 = faceDe({ tipo: "joelho90", material: "pvc_esgoto", dn: dnC }, [{ d: [0, 1, 0], chega: true, dn: dnC }, { d: [dU.x, 0, dU.z], chega: false, dn: dnC }]), cL = null;
    try { cL = HG && HG.cotasConexao ? HG.cotasConexao("pvc_esgoto", "luva", dnC) : null; } catch (e) { cL = null; }
    var pb = cL ? (cL.pb2 || cL.pb || 0) / 1000 : 0;
    /* a derivação comporta a junção, o joelho e as duas bolsas: sem as bolsas o ajuste de encaixe empurrava o joelho na horizontal e a peça deixava de ser 45° (revisão 09/11/2026, A1: 52°) */
    var L = (fJ && fJ[1] != null ? fJ[1] : P.margemNo) + (fE && fE[1] != null ? fE[1] : P.margemNo) + 2 * pb + FOLGA_ENCAIXE;
    var queda = cmAcima((fJ90 && fJ90[0] != null ? fJ90[0] : P.margemNo) + (fJ90 && fJ90[1] != null ? fJ90[1] : P.margemNo) + 2 * pb + FOLGA_ENCAIXE);
    return { h: cmAcima(L * s2), queda: queda };
  }
  function uniaoCubas(W, folhas, raizD, piso, mat, NRM) {
    var P = W.P, porAp = {}, fora = {};
    folhas.forEach(function (f) { if (f.direto && f.ap && f.tipo === "aparelho") (porAp[f.ap.id] = porAp[f.ap.id] || []).push(f); });
    Object.keys(porAp).forEach(function (id) {
      var l = porAp[id]; if (l.length !== 2) return;
      var a = l[0], b = l[1], dx = Math.abs(a.x - b.x), dz = Math.abs(a.z - b.z), L = d2(a, b);
      if (!(L > EPS) || (dx > EPS && dz > EPS) || Math.abs(a.y - b.y) > P.margemNo) return;   /* no mesmo eixo embutido e na mesma altura */
      var perto = d2(a, raizD) <= d2(b, raizD) ? a : b, longe = perto === a ? b : a;
      /* a bancada de 2 cubas conta como lavatório de uso geral no dimensionamento (js/hides.js): o ramal comum sai no DN que ele aceita, sem troca depois */
      var uG = NRM.esAparelho("lavatorio_uso_geral", "uhc", "traçado: ramal do par de cubas"), uhc = Math.max(num(a.uhc, 0) + num(b.uhc, 0), uG != null ? 2 * uG : 0), dT = NRM.dnRamal(uhc, "traçado: ramal do par de cubas"), dnC = Math.max(num(a.dn, 0), num(b.dn, 0)), dnS = comercial(mat, Math.max(dnC, dT != null ? dT : 0));
      var i = (NRM.decl(dnC, P) || {}).i / 100, geo = geoUniaoCubas(perto, longe, dnS, dnC, i, P);
      if (L - geo.h < P.margemNo) return;   /* a reta entre as cubas não comporta o joelho e a junção */
      if (Math.min(a.y, b.y) - geo.queda - i * L - geo.h < piso + P.margemNo) return;   /* a união fica acima do piso, sob a bancada */
      perto.uniao = longe; perto.dnCuba = dnC; perto.dn = dnS; perto.uhc = uhc; fora[longe.ref] = 1;
      W.verticais.forEach(function (v) { if (v.ref === longe.ref) v.y0 = r4(longe.y - geo.queda - geo.h); });
    });
    return folhas.filter(function (f) { return !fora[f.ref]; });
  }

  /* ===================================================== ESGOTO (um grupo) */
  function faixaEs(W, g, raizD) {
    var P = W.P, E = W.E;
    /* FRENTE H3 (20/10/2026): no andar com rebaixo, a reservaVentilacao baixa o TOPO da faixa do esgoto — a ventilação do ambiente
       cruza por cima do ramal da bacia sem atravessá-lo (antes o DN 100 corria colado ao piso e o DN 50 passava por dentro dele) */
    if (E.es === "enchimento") return { b0: P.terreo ? -INF : g.piso - P.alturaEnchimento, b1: g.piso - P.cobrimento - num(P.reservaVentilacao, 0), nome: "enchimento do piso" };
    /* forro do pavimento de baixo: entre o fundo da laje sob o ambiente e o forro */
    var cand = [];
    g._pontos.forEach(function (p) { lajeEm(W.O.lajes, p.x, p.z).forEach(function (l) { if (l.topo <= g.piso + EPS && cand.indexOf(l) < 0) cand.push(l); }); });
    if (!cand.length) return falha("nenhuma laje sob o ambiente (térreo, ou a laje não veio nos obstáculos): não há forro de baixo", g._pontos.slice(0, 1).map(function (p) { return pt3(p.x, p.y, p.z); }), { tipo: "obstaculos", falta: "laje", texto: "modele a laje sob o ambiente (ou use parede/piso)" });
    var fundo = Math.min.apply(null, cand.map(function (l) { return l.fundo; }));
    var forro = P.cotaForroInferior != null ? P.cotaForroInferior : fundo - P.alturaPlenoInferior;
    if (!(forro < fundo - EPS)) return falha("forro de baixo acima da laje", cand.map(function (l) { return l.id; }), { tipo: "parametro", campo: "cotaForroInferior", sugerido: r4(fundo - P.alturaPlenoInferior) });
    return { b0: forro + P.cobrimento, b1: fundo - P.cobrimento, nome: "forro do pavimento de baixo", lajes: cand };
  }

  function rotearEsgoto(W, g, grupoIdx, saida) {
    var P = W.P, NRM = W.N, B = BI(), mat = P.material.esgoto, raizD = normDestino(g.destinos.esgoto, "esgoto");
    var arv = new Arvore("esgoto", g.id), folhas = [], avisos = [];
    /* folhas: pontos de esgoto dos aparelhos e as peças do grupo (o que vai à caixa de gordura sai daqui) */
    g.aparelhos.forEach(function (a) {
      if (g.semEsgoto && g.semEsgoto[a.id]) return;   // rota:gordura
      a.conectores.filter(function (c) { return c.sistema === "esgoto"; }).forEach(function (c) {
        folhas.push({ tipo: "aparelho", ref: a.id + ":" + c.id, ap: a, saida: saidaEsgoto(a.saidaEsgoto), aparelho: a.aparelho, aparelhoEs: a.aparelhoEs || null, direto: !!a.direto, naCaixa: !!a.naCaixa, x: c.x, y: c.y, z: c.z, dnCon: c.dn, ponta: c.ponta || null });
      });
    });
    /* a saída da peça é a do CATÁLOGO do biminst (PECAS.dn "100x40" → 40; caixa
       "150x185x75" → 75) — geometria da peça comprada, não valor de norma */
    g.pecas.forEach(function (k) {
      var ds = txt(k.dn || B.PECAS[k.peca].dn).split("x"), saidaDn = num(ds[ds.length - 1], 0);   /* PROJETO INTELIGENTE: o DN da PRÓPRIA peça (a caixa 100x100x50 saía como a padrão 150x185x75) */
      folhas.push({ tipo: "peca", ref: k.id, peca: k, aparelho: PECA_APARELHO[k.peca] || k.peca, x: k.x, y: k.y, z: k.z, dnCon: saidaDn });
    });
    if (!folhas.length) return { arv: null, ops: [], vazio: true };
    if (!raizD) return falha("esgoto: destino (tubo de queda, caixa de inspeção ou ponto) não informado para o ambiente " + g.id, [], { tipo: "destino", sistema: "esgoto", grupo: g.id });
    var F = faixaEs(W, g, raizD); if (F.erro) return F;
    /* DN e UHC de cada folha (sem tabela → pendência, nunca número inventado) */
    folhas.forEach(function (f) {
      var uso = "traçado: " + f.ref, forc = num(P.dn[f.ref], num(P.dn[f.ap ? f.ap.id : f.ref], null));
      /* caixa/ralo sifonado não tem UHC próprio: soma o que chega nele */
      if (RECEPTOR[f.aparelho]) { f.uhc = 0; f.dn = comercial(mat, forc != null ? forc : (f.dnCon || B.MATERIAIS[mat].dn)); return; }
      /* MICTÓRIO (19/10/2026): a linha da Tabela 3 da NBR 8160 sai do TIPO DE DESCARGA (f.aparelhoEs), não do nome genérico "mictorio" (sem linha: caía no DN 100 do material) */
      var apEs = f.aparelhoEs || f.aparelho, semLinha = f.tipo === "aparelho" && apEs === "ralo_seco";   /* ralo de saída lateral (família): não é linha da Tabela 3: DN do bocal e UHC pelo DN (como o ralo-peça), sem pendência de tabela */
      var dmin = semLinha ? null : NRM.esAparelho(apEs, "dn_min", uso);
      f.dn = forc != null ? forc : (dmin != null ? dmin : (f.dnCon > 0 ? f.dnCon : null));
      f.uhc = semLinha ? null : NRM.esAparelho(apEs, "uhc", uso);
      if (f.uhc == null && f.dn != null) f.uhc = NRM.uhcPorDn(f.dn, uso);
      if (f.uhc == null) f.uhc = 0;
      if (f.dn == null && !RECEPTOR[f.aparelho]) { saida.pendencias.push(pend("es.aparelhos[" + f.aparelho + "].dn_min", "DN do ramal de descarga de " + f.ref + " sem tabela nem DN no ponto — usado o DN padrão do material; rode o dimensionamento", [f.ap ? f.ap.id : f.ref], { tipo: "dimensionar" })); f.dn = B.MATERIAIS[mat].dn; }
      if (f.dn != null) f.dn = comercial(mat, f.dn);
    });
    /* LAVATÓRIO DIRETO (08/11/2026, ESGOTO_VOLTA do lavabo e da bancada de 2 cubas): o aparelho de sifão próprio que o ambiente mandou direto ao ramal (o caminho pela
       caixa sifonada dava a volta: HidAmbiente.ligar) vale como o tanque — vai ao ramal, sem passar pela caixa — e entra DEPOIS dos outros: o ramal dos outros já existe
       e ele deriva ali (juncaoDoPe). O par de cubas do MESMO aparelho vira uma saída só, unida sob a bancada (uniaoCubas) */
    folhas = uniaoCubas(W, folhas, raizD, g.piso, mat, NRM);
    function paraCx(f) { return (PARA_CAIXA[f.aparelho] || f.naCaixa) && !(f.direto && SIFAO_PROPRIO[f.aparelho]); }
    var receptores = folhas.filter(function (f) { return RECEPTOR[f.aparelho]; });
    var paraCaixa = folhas.filter(paraCx);
    var bacias = folhas.filter(function (f) { return BACIA[f.aparelho]; });
    var outros = folhas.filter(function (f) { return !RECEPTOR[f.aparelho] && !paraCx(f) && !BACIA[f.aparelho] && !f.direto; });
    var diretos = folhas.filter(function (f) { return !RECEPTOR[f.aparelho] && !paraCx(f) && !BACIA[f.aparelho] && f.direto; });
    function perto(f) { return d2(f, raizD); }
    function ord(l) { return l.slice().sort(function (a, b) { return perto(a) - perto(b) || (a.ref < b.ref ? -1 : 1); }); }
    var G = grade(folhas.concat([raizD]), P, raizD);
    var rMax = Math.max.apply(null, folhas.map(function (f) { return (f.dn || 0) / 1000 / 2; }));
    var usadaRaiz = false, caixaAlvo = {};
    if (!receptores.length && paraCaixa.length) saida.pendencias.push(pend("rota.caixa_sifonada", "ambiente " + g.id + " sem caixa sifonada: " + paraCaixa.map(function (f) { return f.ref; }).join(", ") + " ligados direto ao ramal (cada um precisa de sifão e ventilação) — ponha a caixa no modelo", paraCaixa.map(function (f) { return f.ap ? f.ap.id : f.ref; }), { tipo: "inserirPeca", peca: "caixa_sifonada", grupo: g.id }));
    /* ⚠ FRENTE H4 (21/10/2026): AMBIENTE COM 2+ APARELHOS IGUAIS indo ao MESMO destino (as 2 cubas da bancada ou 2 pias →
       caixa de gordura; 2 tanques). Na ordem "o mais perto primeiro" o 1º ramal ia reto ao destino e ficava curto demais para a
       junção de 45° do 2º (folgaJuncao nas duas pontas), e o 2º já não podia entrar no destino (uma entrada por ambiente): o 2º
       ficava SEM TUBO e a estratégia caía — o "Traçar automaticamente" deixava as duas cubas sem tubo. Na falha, o traçado refaz
       com o mais a MONTANTE (o mais longe) primeiro: o ramal dele passa pelos outros, que entram nele com junção de 45° antes do
       destino (a cota de partida continua pelo fluxo: quem está mais a montante manda). A 1ª ordem segue valendo quando fecha. */
    /* os IGUAIS que vão à caixa (os 2 lavatórios da bancada dupla): o mais longe primeiro — o ramal dele passa pelo outro, que
       entra nele com junção de 45° (o de perto, primeiro, ia reto à caixa e não deixava trecho reto para a junção) */
    /* RALO + LAVATÓRIO NUM RAMAL SÓ (23/12/2026): o ambiente pede a união (P.unirNaCaixa = ids) quando o ralo do box dava a volta na caixa — a máquina e o
       lavatório tomavam as bocas de frente e o ralo entrava por trás. Os dois viram um grupo: valem como os aparelhos IGUAIS (o de longe primeiro) */
    function grupoCx(f) { return P.unirNaCaixa.indexOf(String(f.peca ? f.peca.id : f.ap ? f.ap.id : f.ref)) >= 0 ? "unidos" : f.aparelho; }
    function ordIguais(l) {
      var o = ord(l), n = {}; o.forEach(function (f) { var q = grupoCx(f); n[q] = (n[q] || 0) + 1; });
      Object.keys(n).forEach(function (ap) {
        if (n[ap] < 2) return;
        var pos = [], fs = []; o.forEach(function (f, k) { if (grupoCx(f) === ap) { pos.push(k); fs.push(f); } });
        fs.reverse(); pos.forEach(function (k, j) { o[k] = fs[j]; });
      });
      /* os unidos na frente dos outros: com a máquina antes, o ramal dela corria entre o ralo e o lavatório e os dois não se encontravam */
      if (P.unirNaCaixa.length) o = o.filter(function (f) { return grupoCx(f) === "unidos"; }).concat(o.filter(function (f) { return grupoCx(f) !== "unidos"; }));
      return o;
    }
    /* com aparelho direto, o ramal dele nasce antes do ramal da caixa sifonada: a caixa é que entra nele (o aparelho está preso na parede; a caixa, no meio do piso, chega por cima a 45°) */
    var filas = [diretos.length ? ord(bacias).concat(ord(outros), ord(diretos), ord(receptores), ordIguais(paraCaixa)) : ord(bacias).concat(ord(receptores), ord(outros), ordIguais(paraCaixa))];
    if (outros.length > 1) filas.push(ord(bacias).concat(ord(receptores), ord(outros).reverse(), ord(diretos), ordIguais(paraCaixa)));
    /* ⚠ REVISÃO H7 (21/10/2026): ÁREA DE SERVIÇO (tanque + máquina): a caixa sifonada da máquina ia primeiro e tomava a entrada do
       ambiente com um ramal CURTO (a caixa fica perto da saída) — o tanque (sifão próprio, vai ao ramal) não tinha trecho reto para
       a junção de 45° e ficava "sem caminho livre até o destino": o Traçar automaticamente nunca fechava a área de serviço com o
       tanque e a máquina. Na falha, o traçado refaz com o tanque (os "outros") primeiro: o ramal dele vai à saída e a caixa entra
       nele com a junção de 45°. A 1ª ordem segue valendo quando fecha. */
    if (outros.length && receptores.length) filas.push(ord(bacias).concat(ord(outros), ord(receptores), ord(diretos), ordIguais(paraCaixa)));
    var cruz0 = copia(W.cruz), idsCruz0 = copia(W.idsCruz), falha0 = null, folgaPe = null;
    /* ⚠ ÁREA DE BUSCA AMPLA (15/11/2026, Casa 487: banheiro do fundo e lavanderia SEM NENHUM tubo). A grade é a caixa dos pontos + a
       margem (0,60 m): com a espera a 22 m, na frente, ela virava um corredor de 2,6 m de largura e a porta de correr de 3,60 m entre a área
       gourmet e a cozinha fechava o corredor inteiro — "sem caminho livre até o destino", embora houvesse passagem 1 m ao lado. Na falha, a
       busca refaz com a margem ampla (o caminho físico por fora do corredor estreito); com a margem normal fechando, nada muda. */
    var mAmpla = num(P.margemAmpla, 0), margens = [P.margem]; if (mAmpla > P.margem + EPS) margens.push(mAmpla);
    for (var iF = 0, iM = 0; iF < filas.length || (falha0 && ++iM < margens.length && (iF = 0) === 0); iF++) {
      if (iM && iF === 0) { var Pm = copia(P); Pm.margem = margens[iM]; G = grade(folhas.concat([raizD]), Pm, raizD); falha0 = null; }   // rota:margemAmpla
      var fila = filas[iF];
      if (iF || iM) { arv = new Arvore("esgoto", g.id); avisos = []; usadaRaiz = false; caixaAlvo = {}; W.cruz = copia(cruz0); W.idsCruz = copia(idsCruz0); }
      var fEr = tracarFila(fila);
      if (!fEr) { if (iF) saida.justificativa.push("esgoto: " + outros.map(function (f) { return f.ref; }).join(", ") + " no mesmo ramal — o mais a montante traçado primeiro, os outros entram nele com junção de 45° antes do destino"); falha0 = null; break; }
      if (!falha0) falha0 = fEr;
    }
    if (falha0) return falha0;
    /* ⚠ A ORDEM EM QUE OS APARELHOS ENTRAM MUDA O DESENHO (27/12/2026, prancha do Rogério). Fechar não basta: o 1º lavatório ia à caixa com dois cantos e tirava o lugar da
       junção do 2º, que saía pela parede, andava 5 m por fora da casa e entrava na caixa pelo outro lado. Quando algum ramal dá volta (bem mais comprido que o caminho direto),
       o traçado refaz com outras ordens e fica o de menor custo: tubo + cantos + junções. Sem volta, nada muda (nem o tempo). */
    /* a área de serviço entra sempre na comparação: a caixa da máquina na frente deixava o tanque andar para trás até achar a junção (giro de 180° em quatro das sete plantas de prova) */
    if (!P.ordemFixa && (voltas(arv).length || (outros.length && receptores.length))) {
      var melhorE = { arv: arv, avisos: avisos, usadaRaiz: usadaRaiz, caixaAlvo: caixaAlvo, cruz: copia(W.cruz), ids: copia(W.idsCruz), custo: custoArv(arv) }, tentE = 0;
      var kMem = chaveOrdem(), jaOrd = memoOrdem[kMem], vence = -1;
      ordensAlternativas(filas[Math.min(iF, filas.length - 1)] || filas[0]).forEach(function (fl) {
        if (tentE >= MAX_ORDENS) return; tentE++;
        if (jaOrd !== undefined && jaOrd !== tentE) return;   /* o mesmo mundo já foi resolvido (o ramal de água alto e o baixo pedem o mesmo esgoto): só a ordem que venceu */
        arv = new Arvore("esgoto", g.id); avisos = []; usadaRaiz = false; caixaAlvo = {}; W.cruz = copia(cruz0); W.idsCruz = copia(idsCruz0);
        var nVe = W.verticais.length; if (fl.porFora) fecharFrente(outros);
        var naoFecha = tracarFila(fl, melhorE.custo); W.verticais.length = nVe;
        if (naoFecha) return;
        var cA = custoArv(arv); if (cA < melhorE.custo - EPS) vence = tentE; if (cA < melhorE.custo - EPS) melhorE = { arv: arv, avisos: avisos, usadaRaiz: usadaRaiz, caixaAlvo: caixaAlvo, cruz: copia(W.cruz), ids: copia(W.idsCruz), custo: cA };
      });
      if (jaOrd === undefined) { if (++memoOrdemN > MAX_MEMO) { memoOrdem = {}; memoOrdemN = 1; } memoOrdem[kMem] = vence; }
      arv = melhorE.arv; avisos = melhorE.avisos; usadaRaiz = melhorE.usadaRaiz; caixaAlvo = melhorE.caixaAlvo; W.cruz = melhorE.cruz; W.idsCruz = melhorE.ids;
    }
    /* o pé do aparelho direto que ficou sem junção por falta de afastamento: refaz com o ramal dos outros mais longe dele; fica só se a junção passa a caber em todos */
    if (arv.faltaPe && !P.ordemFixa) {
      var antesPe = { arv: arv, avisos: avisos, usadaRaiz: usadaRaiz, caixaAlvo: caixaAlvo, cruz: copia(W.cruz), ids: copia(W.idsCruz) }, nVp = W.verticais.length;
      folgaPe = Object.keys(arv.faltaPe).map(function (k) { return arv.faltaPe[k]; });
      arv = new Arvore("esgoto", g.id); avisos = []; usadaRaiz = false; caixaAlvo = {}; W.cruz = copia(cruz0); W.idsCruz = copia(idsCruz0);
      var naoPe = tracarFila(filas[Math.min(iF, filas.length - 1)] || filas[0]); folgaPe = null; W.verticais.length = nVp;
      if (naoPe || arv.faltaPe) { arv = antesPe.arv; avisos = antesPe.avisos; usadaRaiz = antesPe.usadaRaiz; caixaAlvo = antesPe.caixaAlvo; W.cruz = antesPe.cruz; W.idsCruz = antesPe.ids; }
      else saida.justificativa.push("esgoto: o ramal passa mais longe da descida ao lado, para ela entrar nele por junção de 45°");
    }
    /* a tentativa "por fora": o ramal da caixa não passa na frente do tanque (pelo lado do cômodo). Ele sai pela parede e corre do lado de fora; o tanque atravessa a parede e entra
       nele a 45°, a favor do fluxo. Pela frente tem o mesmo comprimento, mas aí o tanque volta 180° para achar a junção */
    function fecharFrente(l) {
      l.forEach(function (f) {
        var c = arr(f.ap && f.ap.conectores).filter(function (q) { return q.sistema === "esgoto" && q.nPar; })[0]; if (!c) return;
        for (var s = 1; s <= 20; s++) W.verticais.push({ x: r4(f.x - c.nPar.x * 0.05 * s), z: r4(f.z - c.nPar.z * 0.05 * s), y0: -INF, y1: INF, r: 0.025, ref: f.ref, sistema: "esgoto" });   // hid:ok 1 m à frente da louça, de 5 em 5 cm
      });
    }
    /* tudo de que o traçado do esgoto depende; a altura do ramal de ÁGUA fica de fora */
    function chaveOrdem() {
      var Pk = copia(P); delete Pk.alturaRamalAF; delete Pk.eixoRamalAF; delete Pk.alturaRG;
      function tb(t) { return [t.sistema, t.r, t.a, t.b, t.ref, t.grupo]; }
      return JSON.stringify([folhas.map(function (f) { return [f.ref, f.x, f.y, f.z, f.dn, f.direto, grupoCx(f)]; }), [raizD.id, raizD.x, raizD.z, raizD.dir], F.b0, F.b1, W.tubos.map(tb), W.verticais, W.O, Pk]);
    }
    /* os ramais que dão volta: o caminho da folha até o destino dela muito maior que a distância em L */
    function voltas(av) {
      return folhas.filter(function (f) {
        var n = av.porRef[f.ref]; if (n == null) return false;
        var fim = caixaAlvo[f.ref] != null ? av.porRef[caixaAlvo[f.ref]] : av.raiz, L = 0, q = n, guarda = 0;
        while (q !== fim && av.nos[q].sai != null && guarda++ < av.arestas.length + 1) { var a = av.arestas[av.nos[q].sai]; L += d2(av.nos[a.de], av.nos[a.para]); q = a.para; }
        var A = av.nos[n], B2 = av.nos[fim]; if (!A || !B2) return false;
        return L > (Math.abs(A.x - B2.x) + Math.abs(A.z - B2.z)) * VOLTA.fator + VOLTA.sobra;
      });
    }
    function custoArv(av) {
      var c = 0;
      av.arestas.forEach(function (a) { if (a.vivo) c += d2(av.nos[a.de], av.nos[a.para]); });
      av.nos.forEach(function (n) {
        if (n.sai == null || (n.folha && RECEPTOR[n.folha.aparelho])) return;   /* dentro da caixa sifonada/ralo não há conexão: entra por qualquer lado */
        var s = av.arestas[n.sai], us = un2(n, av.nos[s.para]);
        n.entram.forEach(function (aid) { var u = un2(av.nos[av.arestas[aid].de], n), cs = u.x * us.x + u.z * us.z; if (cs < 1 - EPS) c += P.pesos.conexao * (cs < 0.5 ? 2 : 1); });   // hid:ok cos 60°: canto de 90° são duas curvas de 45°
        if (n.entram.length > 1) c += P.pesos.conexao;
      });
      return c;
    }
    /* outras ordens só entre os que vão à caixa e entre os "outros"; bacia e caixa ficam na frente, como sempre */
    function ordensAlternativas(fl) {
      var movel = fl.filter(function (f) { return paraCaixa.indexOf(f) >= 0; }), out = [];
      function perm(rest, cur) { if (!rest.length) { out.push(cur); return; } rest.forEach(function (f, k) { perm(rest.slice(0, k).concat(rest.slice(k + 1)), cur.concat([f])); }); }
      if (movel.length > 1 && movel.length <= 3) perm(movel, []);   // hid:ok até 3 aparelhos: 6 ordens
      else if (movel.length > 3) movel.forEach(function (f) { out.push([f].concat(movel.filter(function (q) { return q !== f; }))); });   // hid:ok
      var trocadas = outros.length && receptores.length ? [ord(bacias).concat(ord(outros), ord(receptores), ord(diretos), ordIguais(paraCaixa)), ord(bacias).concat(ord(outros).reverse(), ord(receptores), ord(diretos), ordIguais(paraCaixa))].slice(0, outros.length > 1 ? 2 : 1) : [];
      if (trocadas.length) { var pf = fl.slice(); pf.porFora = true; trocadas.unshift(pf); }
      return trocadas.concat(out.map(function (o) { var k = 0; return fl.map(function (f) { return movel.indexOf(f) >= 0 ? o[k++] : f; }); })).filter(function (o) { return o.porFora || o.some(function (f, i) { return f !== fl[i]; }); });
    }
    /* teto = o custo da melhor ordem até aqui: quem já passou dele no meio do caminho não termina (o custo só cresce) */
    function tracarFila(fila, teto) {
      for (var i = 0; i < fila.length; i++) {
        var f = fila[i], ign = {};
        ign[f.ref] = 1; if (f.peca) ign[f.peca.id] = 1;
        var o = { de: f, b0: F.b0, b1: F.b1, r: (f.dn || 0) / 1000 / 2, rArv: rMax, modo: "livre", ignorar: ign, curva: P.pesos.conexao * 2,
                  folgaJuncao: f.direto || (diretos.length && RECEPTOR[f.aparelho]) ? P.chanfro + P.margemNo : P.chanfro + P.margemNo * 2, juncao45: true, chanfrar: true, raizPlanta: raizD, aceitaCaixa: false, reservaTe: P.reservaTe };   /* com aparelho direto os ramais são curtos (o da bacia até a espera): só a perna do chanfro + a margem de um lado */
        var vaiCaixa = paraCx(f) && receptores.length;
        if (diretos.length && f.peca && RECEPTOR[f.aparelho]) { o.retoDaPeca = num(f.peca.hub && f.peca.hub.r, 0) + P.chanfro + P.margemNo; o.dMinJ = true; }
        if (vaiCaixa) {
          /* lavatório, chuveiro, bidê, ralo seco → a caixa (ou ralo) sifonada mais perto */
          var rc = receptores.slice().sort(function (a, b) { return (a.aparelho === "caixa_sifonada" ? 0 : 1) - (b.aparelho === "caixa_sifonada" ? 0 : 1) || d2(f, a) - d2(f, b) || (a.ref < b.ref ? -1 : 1); })[0];
          var noR = arv.porRef[rc.ref];
          if (noR == null) return falha("caixa sifonada " + rc.ref + " sem rota até o destino", [rc.ref], { tipo: "ajustar", ids: [rc.ref] });
          o.alvoPeca = { x: rc.x, z: rc.z, no: noR, r: num(rc.peca && rc.peca.hub && rc.peca.hub.r, 0) }; ign[rc.ref] = 1; ign[rc.peca.id] = 1; caixaAlvo[f.ref] = rc.ref;
          /* ⚠ FRENTE H4 (21/10/2026): 2 aparelhos IGUAIS para a mesma caixa (os 2 lavatórios da bancada dupla): o 2º pode entrar no
             ramal do 1º por junção de 45° antes da caixa (um ramal só chegando nela) — a busca escolhe o mais curto */
          if (paraCaixa.filter(function (q) { return grupoCx(q) === grupoCx(f); }).length > 1) o.igual = grupoCx(f) + "@" + rc.ref;
        } else {
          /* ⚠ uma entrada por ambiente no TQ (a 2ª chega na árvore); caixa/ponto: idem */
          o.raiz = usadaRaiz ? null : raizD; ign[raizD.id || "destino-es"] = 1;
        }
        if (!o.raiz && !o.alvoPeca && !arv.arestas.length) return falha("sem destino para " + f.ref, [f.ap ? f.ap.id : f.ref], { tipo: "destino", sistema: "esgoto", grupo: g.id });
        /* o ramal dos outros passa livre no prumo do aparelho direto que vem depois: a descida dele deriva por cima (juncaoDoPe) */
        /* (só até o DN que corre embutido sob a parede, a regra da cinta: acima dele o ramal fica fora da parede, como antes, e o aparelho deriva de lado) */
        if (diretos.length && !f.direto && cintaPassa(f.dn, P)) { var pv = {}; diretos.forEach(function (fd) { if (fd !== f) pv[fd.ref] = 1; }); o.passaVert = pv; }
        if (folgaPe && !f.direto) o.folgaPe = folgaPe;
        /* o aparelho direto com o ramal ao alcance do pé da descida: deriva ali (o A* só acha junção a 31 cm dos nós, com reta de chegada) */
        var rota = (f.direto && !vaiCaixa ? juncaoDoPe(W, G, arv, f, o) : null) || (o.dMinJ ? saidaDaCaixa(W, G, arv, f, o) : null) || rotear(W, G, arv, o);
        if (rota.erro) return falha("esgoto de " + f.ref + ": " + rota.erro + " até " + (vaiCaixa ? "a caixa sifonada" : "o destino") + " (" + F.nome + ")", [f.ap ? f.ap.id : f.ref, pt3(f.x, f.y, f.z)], { tipo: "parametro", campo: "passo", sugerido: r4(P.passo / 2) });
        if (rota.alvo.tipo === "raiz") usadaRaiz = true;
        somarCruz(W, rota);
        rota.avisos.forEach(function (a) { avisos.push(a); });
        var noF = enxertar(arv, rota, { tipo: f.tipo, ref: f.ref, no: arv.porRef[f.ref] }, { paraCaixa: !!vaiCaixa, igual: o.igual || null, r: o.r });
        arv.nos[noF].folha = f;
        if (teto != null && custoArv(arv) >= teto) return true;
        if (rota.porCima) { arv.nos[noF].porCima = true; arv.arestas[arv.nos[noF].sai].iFixa = 100; }   // hid:ok 45° = 100 %: a derivação por cima
      }
      return null;
    }
    /* ---- DN e UHC a jusante (o DN nunca diminui: max dos de montante + tabela de ramal pela soma de UHC) */
    var porNo = {}; arv.nos.forEach(function (n) { porNo[n.id] = n; });
    function montante(nid, memo) {
      if (memo[nid]) return memo[nid];
      var n = arv.nos[nid], u = 0, dn = 0, refs = [];
      if (n.folha) { u += n.folha.uhc || 0; dn = Math.max(dn, n.folha.dn || 0); refs.push(n.folha.ref); }
      n.entram.forEach(function (aid) { var m = montante(arv.arestas[aid].de, memo); u += m.u; dn = Math.max(dn, m.dn); refs = refs.concat(m.refs); });
      return (memo[nid] = { u: u, dn: dn, refs: refs });
    }
    var memo = {};
    arv.arestas.forEach(function (a) {
      var m = montante(a.de, memo), dn = m.dn;
      if (m.refs.length > 1 || RECEPTOR[(arv.nos[a.de].folha || {}).aparelho]) { var dt = NRM.dnRamal(m.u, "traçado: ramal de esgoto"); if (dt != null) dn = Math.max(dn, dt); }
      a.dn = comercial(mat, dn || B.MATERIAIS[mat].dn); a.uhc = m.u; a.decl = NRM.decl(a.dn, P);
      /* a derivação POR CIMA (juncaoDoPe): sobe a 45° até o pé da descida — a queda é a da peça, não a da declividade do ramal */
      if (a.iFixa != null) { var dF = copia(a.decl); dF.i = a.iFixa; a.decl = dF; }
    });
    /* ---- COTAS: da raiz para cima, com a declividade de cada DN */
    var sobe = {}, ordem = [];
    (function visita(nid, s) { sobe[nid] = s; ordem.push(nid); arv.nos[nid].entram.forEach(function (aid) { var a = arv.arestas[aid], A = arv.nos[a.de], Bn = arv.nos[a.para]; visita(a.de, s + a.decl.i / 100 * d2(A, Bn)); }); })(arv.raiz, 0);
    var hi = INF, lo = -INF, motivoHi = "", motivoLo = "";
    var quemLo = null;
    function lim(nid, u, l, rUp, rLo, qLo) {
      if (u - sobe[nid] < hi) { hi = u - sobe[nid]; motivoHi = rUp; }
      if (l - sobe[nid] > lo) { lo = l - sobe[nid]; motivoLo = rLo; quemLo = qLo || null; }
    }
    arv.nos.forEach(function (n) {
      var rN = Math.max.apply(null, [0].concat(n.entram.map(function (aid) { return raio(arv.arestas[aid].dn); }), n.sai != null ? [raio(arv.arestas[n.sai].dn)] : []));
      /* o pé da derivação POR CIMA sai acima do ramal, dentro da parede/do enchimento: o teto da faixa vale para a junção, não para ele */
      if (!n.porCima) lim(n.id, F.b1 - rN, F.b0 + rN, "topo da faixa (" + F.nome + ")", "fundo da faixa (" + F.nome + ")", { tipo: "faixa" });
      var f = n.folha;
      if (f && f.tipo === "aparelho") {
        /* SAÍDA EM JOELHO (06/11/2026, pedido do Rogério): com "Joelho 90°" no aparelho, a descida mínima é a PERNA do joelho (a peça do
           catálogo, DN do trecho que sai) no lugar da queda mínima genérica; "curva longa" (padrão) deixa a cota como era */
        /* 06/11/2026 (Rogério): trocar para joelho NÃO desce o ramal — a cota do ramal é a que sairia com a curva longa (descida mínima genérica) e
           só o TUBO VERTICAL cresce (a perna do joelho é menor que a da curva, então a vertical fica mais comprida). Antes a descida mínima passava a
           ser a perna do joelho e o ramal baixava uns mm/cm ao trocar de peça. */
        /* ⚠ PONTO RENTE AO PISO NO TÉRREO (27/12/2026, tanque de coluna): a descida de 16 cm tem joelho em cima e curva embaixo, e o tubo entre as duas não chega a duas bolsas. No térreo o
           chão deixa descer mais 3 cm; no andar a laje manda e a descida fica como era */
        var rente = P.terreo && num(f.dn, 0) > 0 && f.dn <= 50 && f.y <= g.piso + 0.02 && f.y > g.piso - 0.02;   // hid:ok DN 40 e 50; 2 cm = rente ao piso
        lim(n.id, f.y - (rente ? Math.max(P.quedaMin, 0.20) : P.quedaMin), -INF, "ponto de " + f.ref + " (descida mínima)", "");   // hid:ok 20 cm = o joelho em cima (3,9 cm) + a curva longa no pé (15,9 cm), DN 40: com 19 cm as duas se sobrepunham 9 mm
      }
      /* ⚠ peça que RECEBE (caixa sifonada) tem de ficar dentro da captura dela:
         os ramais que chegam e o que sai se ligam ali. Ralo seco pode sair por
         baixo da captura com um trecho vertical (descida da peça). */
      if (f && f.tipo === "peca") {
        var recebe = !!RECEPTOR[f.aparelho] || n.entram.length > 0;
        lim(n.id, Math.min(f.y, f.peca.hub.yTop) - EPS, recebe ? f.peca.hub.yBot + P.folga : -INF, "topo da " + f.ref, "fundo da " + f.ref, { tipo: "peca", id: f.peca.id });
      }
    });
    if (raizD.vertical) lim(arv.raiz, raizD.yTopo - P.margemNo, raizD.yBase + P.margemNo, "topo do " + (raizD.id || "TQ"), "base do " + (raizD.id || "TQ"), { tipo: "destino", id: raizD.id });
    var R;
    if (!raizD.vertical && !raizD.cotaLivre) {
      R = raizD.y;
      if (R > hi + EPS || R < lo - EPS) return falha("a cota do destino (" + f2(R) + " m) não fecha com a declividade mínima: " + (R > hi ? "o ponto mais alto pede a raiz até " + f2(hi) + " m (" + motivoHi + ")" : "falta altura: raiz no mínimo " + f2(lo) + " m (" + motivoLo + ")"), [raizD.id || pt3(raizD.x, raizD.y, raizD.z)], { tipo: "moverDestino", sistema: "esgoto", id: raizD.id, y: R > hi ? chao4(hi) : teto4(lo) });
    } else {
      R = chao4(hi);
      /* ⚠ COTA PELO FLUXO (frente A, 19/10/2026 — D-05; decisão do Rogério, que substitui a "cota de controle" da manhã):
         o aparelho/desconector MAIS A MONTANTE manda na cota de partida — R = chao4(hi) é a raiz mais alta em que nenhum nó passa
         do teto dele (o ponto do aparelho com a descida mínima, o topo da faixa sob o piso: o cobrimento mínimo), e cada trecho a
         jusante DESCE com a declividade mínima do DN (NBR 8160, es.declividade_minima). Na caixa de destino (entradaMax: a entrada
         pela parede, abaixo da tampa) o ÚLTIMO trecho ajusta a declividade dentro de [mínima, máxima] (es8160.declividade_maxima)
         para entrar na cota dela. Se o último trecho na máxima não basta, o resto da árvore desce o que falta (partida mais funda,
         declividade constante, sem degrau) COM AVISO de quanto a caixa teria de subir; se nem assim (o fundo da faixa ou da caixa
         sifonada não deixa), sobra a QUEDA antes da caixa (tubo de queda, R-A4 do PADROES-PROJETO-RA) também avisada. E a caixa
         rasa demais (fundo acima do tubo) é avisada com a profundidade necessária. Nunca degrau calado.
         Antes (manhã de 19/10) a árvore INTEIRA descia até a entrada da caixa: a partida dependia da caixa, não do fluxo. */
      var Rbase = null, ajusteFluxo = null;
      if (raizD.entradaMax) {
        var dnRz = Math.max.apply(null, [0].concat(arv.nos[arv.raiz].entram.map(function (aid) { return arv.arestas[aid].dn; })));
        /* entradaMax = { DN: cota MÁXIMA do eixo do tubo na entrada da caixa } (a caixa sabe a laje, a folga e a bolsa); o DN que não
           consta usa o MENOR DN da tabela acima dele (entrada mais funda) — o mais fundo é o mais seguro */
        var dnsT = Object.keys(raizD.entradaMax).map(Number).sort(function (x, y) { return x - y; }), dnT = dnsT.filter(function (d) { return d >= dnRz - EPS; })[0];
        if (dnT == null) dnT = dnsT[dnsT.length - 1];
        var capCI = dnT != null ? chao4(num(raizD.entradaMax[dnT], INF)) : INF;
        var iMax = capCI < R ? NRM.declMax("traçado: declividade máxima do esgoto (chegada na caixa)") : null;
        if (capCI < R && iMax == null) {
          /* sem a declividade máxima na tabela não há como ajustar o fim: a árvore desce inteira (o jeito antigo), com pendência */
          saida.pendencias.push(pend("es8160.declividade_maxima", "declividade máxima do esgoto sem tabela: o ramal desceu inteiro até a entrada da caixa " + (raizD.id || "") + " em vez de ajustar só o fim", [raizD.id || pt3(raizD.x, null, raizD.z)], { tipo: "dimensionar" }));
          R = capCI < lo - EPS && lo <= R + EPS ? teto4(lo) : capCI;
        } else if (capCI < R) {
          var Rnat = R, entR = arv.nos[arv.raiz].entram;
          /* JUNÇÃO NA LINHA (15/11/2026, print do Rogério: a junção de 45° na linha "um pouquinho mais para cima" — a bolsa não ficava coaxial com
             o tubo de um lado): o último trecho na declividade máxima faz quebra de inclinação no nó onde ele começa; se esse nó é um tê/junção
             com a linha passando (um trecho que chega colinear em planta), a quebra caía DENTRO da peça — corpo reto, só encaixa num tubo. Ali
             o último trecho fica na declividade do DN (sem ajuste) e a partida desce o que falta (declividade constante, a mesma saída do fluxo) */
          function iUlt(a) { return naLinhaDeJuncao(a) ? a.decl.i : Math.max(iMax, a.decl.i); }
          function naLinhaDeJuncao(a) {
            var nd = arv.nos[a.de]; if (!nd || nd.entram.length < 2) return false;
            var ux = arv.nos[a.para].x - nd.x, uz = arv.nos[a.para].z - nd.z, lu = Math.hypot(ux, uz) || 1;
            return nd.entram.some(function (eid) { var b = arv.arestas[eid], vx = nd.x - arv.nos[b.de].x, vz = nd.z - arv.nos[b.de].z, lv = Math.hypot(vx, vz) || 1; return (ux * vx + uz * vz) / (lu * lv) > 0.94; });   // rota:juncaoNaLinha cos 20°
          }
          function Lde(a) { return d2(arv.nos[a.de], arv.nos[a.para]); }
          /* até onde a raiz desce com o último trecho na máxima, sem mexer no resto */
          var Rfim = -INF; entR.forEach(function (aid) { var a = arv.arestas[aid], yDe = teto4(Rnat + a.decl.i / 100 * Lde(a)); Rfim = Math.max(Rfim, teto4(yDe - iUlt(a) / 100 * Lde(a))); });
          var desce = Math.max(0, Rfim - capCI);
          Rbase = r4(Rnat - desce);
          if (Rbase < lo - EPS) Rbase = teto4(lo);   /* o fundo da faixa / da caixa sifonada não deixa a partida descer mais */
          var Rr = capCI; entR.forEach(function (aid) { var a = arv.arestas[aid], yDe = teto4(Rbase + a.decl.i / 100 * Lde(a)); Rr = Math.max(Rr, teto4(yDe - iUlt(a) / 100 * Lde(a))); });
          R = Rr; ajusteFluxo = { Rnat: Rnat, iMax: iMax };
          var onde = [raizD.id || pt3(raizD.x, null, raizD.z)], acaoCx = { tipo: "ajustar", ids: raizD.id ? [raizD.id] : [] };
          if (Rnat - Rbase > EPS) avisos.push(probFluxo("para entrar na caixa " + (raizD.id || "de destino") + " (entrada pela parede a " + f2(capCI) + " m) com o último trecho na declividade máxima (" + iMax + " %), o esgoto do " + F.nome + " partiu " + fcm(Rnat - Rbase) + " cm abaixo do cobrimento mínimo, em declividade constante: para partir no mínimo, a caixa teria de estar " + fcm(Rnat - Rbase) + " cm mais alta (ou mais longe)", onde, acaoCx));
          if (R > capCI + EPS) avisos.push(probFluxo("o esgoto do " + F.nome + " chega na caixa " + (raizD.id || "de destino") + " a " + f2(R) + " m e a entrada pela parede dela fica em " + f2(capCI) + " m: QUEDA de " + fcm(R - capCI) + " cm antes da caixa (tubo de queda) — o " + (motivoLo || "fundo do " + F.nome) + " não deixa a partida descer mais. Para chegar sem queda, a caixa teria de estar " + fcm(R - capCI) + " cm mais alta", onde, acaoCx));
        }
        /* a caixa RASA: o fundo dela acima do fundo do tubo que chega (R-A6: o tubo chega ao fundo, na canaleta) */
        if (raizD.fundo != null && R - raio(dnRz) < raizD.fundo - EPS) avisos.push(prob("a caixa " + (raizD.id || "de destino") + " é rasa para o esgoto do " + F.nome + ": o tubo chega com o fundo a " + f2(R - raio(dnRz)) + " m e o fundo da caixa está a " + f2(raizD.fundo) + " m — profundidade necessária de pelo menos " + f2(num(raizD.topo, 0) - (R - raio(dnRz))) + " m", [raizD.id || pt3(raizD.x, null, raizD.z)], { tipo: "ajustar", ids: raizD.id ? [raizD.id] : [], profundidade: r4(num(raizD.topo, 0) - (R - raio(dnRz))) }));
        if (capCI < INF) arv.cotaControle = { cota: R, caixa: raizD.id, partida: Rbase != null ? Rbase : R, natural: ajusteFluxo ? ajusteFluxo.Rnat : R };
      }
      /* ⚠ duas entradas no mesmo TQ e na mesma cota = nó de 4 trechos (cruzeta, sem SINAPI):
         a do ambiente seguinte desce o espaçamento */
      var usadas = W.entradas[raizD.chave] || [];
      for (var guard = 0; guard < usadas.length + 1; guard++) {
        var choque = usadas.filter(function (u) { return Math.abs(u - R) < P.espacamentoEntradas - EPS; });   // rota:espacamento
        if (!choque.length) break;
        var R0e = R; R = chao4(Math.min.apply(null, choque) - P.espacamentoEntradas);
        if (Rbase != null) Rbase = r4(Rbase - (R0e - R));   /* a árvore acompanha a entrada que desceu o espaçamento */
      }
      if ((Rbase != null ? Rbase : R) < lo - EPS) {
        /* a solução é o número: quanto a faixa precisa crescer para a declividade caber */
        /* ⚠ só sugere aumentar a faixa quando é o FUNDO da faixa que manda — quando quem manda
           é o fundo da caixa sifonada, mais forro não resolve (o teste reaplica a sugestão) */
        var falta = cmAcima(lo - R), txt0 = "falta " + fcm(lo - R) + " cm de altura no " + F.nome + " para a declividade mínima (" + motivoHi + " × " + motivoLo + ")";
        if (quemLo && quemLo.tipo === "faixa") {
          var campo = W.E.es === "enchimento" ? "alturaEnchimento" : (P.cotaForroInferior != null ? "cotaForroInferior" : "alturaPlenoInferior");
          var sug = campo === "cotaForroInferior" ? r4(P.cotaForroInferior - falta) : r4(P[campo] + falta);
          return falha(txt0, [raizD.id || pt3(raizD.x, null, raizD.z)], { tipo: "parametro", campo: campo, sugerido: sug, falta: falta });
        }
        if (quemLo && quemLo.tipo === "peca") return falha(txt0 + " — a peça " + quemLo.id + " é rasa para o ramal que chega nela: aproxime-a do destino ou dos aparelhos", [quemLo.id], { tipo: "ajustar", ids: [quemLo.id], falta: falta });
        return falha(txt0, [raizD.id || pt3(raizD.x, null, raizD.z)], { tipo: "moverDestino", sistema: "esgoto", id: raizD.id, yBase: r4(raizD.yBase - falta) });
      }
      (W.entradas[raizD.chave] = usadas).push(R);
    }
    /* cotas com arredondamento PARA CIMA a montante (declividade nunca abaixo da mínima) */
    var Y = {}; Y[arv.raiz] = Rbase != null ? Rbase : R;
    ordem.forEach(function (nid) { arv.nos[nid].entram.forEach(function (aid) { var a = arv.arestas[aid]; Y[a.de] = teto4(Y[a.para] + a.decl.i / 100 * d2(arv.nos[a.de], arv.nos[a.para])); }); });
    /* COTA PELO FLUXO: o resto da árvore na declividade mínima a partir da partida; o último trecho desce até a entrada da caixa */
    Y[arv.raiz] = R;
    if (ajusteFluxo) arv.ajusteFluxo = { natural: ajusteFluxo.Rnat, partida: Rbase, raiz: R, declMax: ajusteFluxo.iMax };
    arv.Y = Y; arv.faixa = F; arv.destino = raizD; arv.caixaAlvo = caixaAlvo;
    return { arv: arv, avisos: avisos };
  }

  /* ===================================================== VENTILAÇÃO (um grupo) */
  function rotearVentilacao(W, g, es, saida, gi) {
    var P = W.P, NRM = W.N, arv = es.arv, out = { trechos: [], avisos: [], contatos: [], descr: [] };
    if (!arv) return out;
    var colD = normDestino(g.destinos.ventilacao, "ventilacao");
    /* desconectores: caixa/ralo sifonado e aparelho com sifão próprio que NÃO
       descarrega numa caixa (o que descarrega nela é protegido por ela) */
    var desc = arv.nos.filter(function (n) { var f = n.folha; return f && (RECEPTOR[f.aparelho] || (SIFAO_PROPRIO[f.aparelho] && !arv.caixaAlvo[f.ref])); });
    var precisa = [];
    desc.forEach(function (n) {
      var f = n.folha, L = f.tipo === "aparelho" ? f.y - arv.Y[n.id] : 0, cam = [], id = n.id, guard = 0;
      while (arv.nos[id].sai != null && guard++ <= arv.arestas.length) { var a = arv.arestas[arv.nos[id].sai]; cam.push(a); L += d3(p3(arv, a.de), p3(arv, a.para)); id = a.para; }
      var dnR = cam.length ? cam[0].dn : f.dn, uso = "traçado: ventilação de " + f.ref;
      var limite = NRM.distVent(dnR, uso);
      if (limite == null) { out.descr.push(f.ref + ": distância até a ventilação não verificada (tabela pendente)"); return; }
      if (arv.destino.ventilado && L <= limite + EPS) { out.descr.push(f.ref + ": " + f2(L) + " m até o " + (arv.destino.id || "TQ") + " ventilado ≤ " + f2(limite) + " m (DN " + dnR + ") — sem ramal de ventilação"); return; }
      precisa.push({ no: n, f: f, cam: cam, L: L, limite: limite, dn: dnR, quedaIni: f.tipo === "aparelho" ? f.y - arv.Y[n.id] : 0 });
    });
    if (!precisa.length) return out;
    if (!colD) {
      precisa.forEach(function (q) { saida.pendencias.push(pend("rota.coluna_ventilacao", q.f.ref + " a " + f2(q.L) + " m do ponto ventilado (máximo " + f2(q.limite) + " m, DN " + q.dn + ") e nenhuma coluna de ventilação indicada — ramal de ventilação não traçado", [q.f.ap ? q.f.ap.id : q.f.ref], { tipo: "destino", sistema: "ventilacao", grupo: g.id })); });
      return out;
    }
    /* ⚠ entradas na MESMA coluna em cotas diferentes (como no TQ): o ramal do banheiro e o da pia chegavam
       na coluna na mesma cota por lados opostos = nó de 4 trechos (cruzeta, sem SINAPI) */
    var cota = r4(P.cotaVentilacao != null ? P.cotaVentilacao : g.piso + P.peDireito + P.alturaVentForro), usadasV = W.entradas[colD.chave] || [];
    for (var gV = 0; gV <= usadasV.length; gV++) {
      var chq = usadasV.filter(function (u) { return Math.abs(u - cota) < P.espacamentoEntradas - EPS; });   // rota:espacamentoVent
      if (!chq.length) break;
      cota = r4(Math.min.apply(null, chq) - P.espacamentoEntradas);
    }
    (W.entradas[colD.chave] = usadasV).push(cota);
    if (colD.vertical && (cota < colD.yBase + P.margemNo || cota > colD.yTopo - P.margemNo)) {
      saida.pendencias.push(pend("rota.coluna_ventilacao", "a coluna de ventilação " + (colD.id || "") + " não chega à cota do ramal de ventilação (" + f2(cota) + " m)", [colD.id || pt3(colD.x, null, colD.z)], { tipo: "parametro", campo: "cotaVentilacao", sugerido: r4(Math.min(colD.yTopo, cota) - P.margemNo * 2) }));
      return out;
    }
    var mat = P.material.ventilacao, vArv = new Arvore("ventilacao", g.id), usadaRaiz = false;
    var paredes = W.O.lista.filter(function (ob) { return ob.tipo === "parede"; });
    function distParede(c) {
      return paredes.reduce(function (m, w) { var lp = local(w, c.x, c.z), du = Math.max(0, Math.abs(lp.u) - w.hl), dv = Math.max(0, Math.abs(lp.v) - w.hw); return Math.min(m, Math.sqrt(du * du + dv * dv)); }, INF);
    }
    var prontos = [];
    precisa.forEach(function (q) {
      /* o ponto de contato: no MEIO de um trecho horizontal do ramal do
         desconector, a no máximo (limite − margem) dele; entre os candidatos,
         o mais perto de uma parede (o tubo que sobe vai embutido) */
      var cand = [], s0 = q.quedaIni;
      q.cam.forEach(function (a) {
        var A = p3(arv, a.de), Bq = p3(arv, a.para), L = d3(A, Bq), n = Math.floor(L / P.passo);
        for (var k = 1; k < n; k++) {
          var s = k * P.passo; if (s < P.margemNo || L - s < P.margemNo || s0 + s > q.limite - P.margemNo) continue;
          var t = s / L, c = { x: r4(A.x + (Bq.x - A.x) * t), z: r4(A.z + (Bq.z - A.z) * t), dist: s0 + s };
          var tp = d2(A, c) / (d2(A, Bq) || 1); c.y = r4(A.y + (Bq.y - A.y) * tp);
          c.parede = distParede(c);
          /* ⚠ fora da captura das peças: tubo de ventilação dentro do cilindro da caixa sifonada
             o modelador lê como "ventilação terminando em caixa de esgoto" (sistemas misturados) */
          if (g.pecas.some(function (k) { return d2(c, k) <= k.hub.r + P.folga + raio(q.dn); })) continue;
          var topoS = { x: c.x, y: cota, z: c.z };
          if (W.tubos.some(function (T) { return T.sistema === "agua_fria" && segSeg3(c, topoS, T.a, T.b) - T.r - raio(q.dn) < P.afastamento - FOLGA_LIMITE; })) continue;   // rota:subidaAgua
          cand.push(c);
        }
        s0 += L;
      });
      if (!cand.length) { saida.pendencias.push(pend("rota.ventilacao." + q.f.ref, "nenhum ponto do ramal de " + q.f.ref + " a menos de " + f2(q.limite) + " m dele para ligar a ventilação — ponha a ventilação à mão", [q.f.ap ? q.f.ap.id : q.f.ref], { tipo: "ajustar", ids: [q.f.ap ? q.f.ap.id : q.f.ref] })); return; }
      cand.sort(function (a, b) { return a.parede - b.parede || a.dist - b.dist; });
      q.c = cand[0];
      var uhc = q.cam.length ? q.cam[0].uhc : 0, dv = NRM.dnVent(BACIA[q.f.aparelho] ? 1 : 0, uhc, "traçado: ventilação de " + q.f.ref);
      if (dv == null) { saida.pendencias.push(pend("es.ventilacao.ramal", "DN do ramal de ventilação de " + q.f.ref + " sem tabela: usado o DN do ramal de esgoto (" + q.dn + ") — confira", [q.f.ap ? q.f.ap.id : q.f.ref], { tipo: "tabela", chave: "es.ventilacao.ramal" })); dv = q.dn; }
      q.dnV = comercial(mat, dv);
      prontos.push(q);
      W.verticais.push({ x: q.c.x, z: q.c.z, y0: q.c.y, y1: cota, r: raio(q.dnV), ref: "vent:" + q.f.ref, sistema: "ventilacao" });
    });
    if (!prontos.length) return out;
    var G = grade(prontos.map(function (q) { return q.c; }).concat([colD]), P, colD);
    prontos.forEach(function (q) {
      var c = q.c, topo = { x: c.x, y: cota, z: c.z }, rV = raio(q.dnV);
      if (c.parede > P.tolFace) out.avisos.push(prob("ventilação de " + q.f.ref + " sobe a " + f2(c.parede) + " m da parede mais perto em " + fxz(c.x, c.z) + ": leve o tubo para dentro da parede ou do shaft", [pt3(c.x, c.y, c.z)], { tipo: "ajustar", ids: ["vent:" + q.f.ref] }));
      var ign = {}; ign[colD.id || "destino-ve"] = 1; ign["vent:" + q.f.ref] = 1;
      var rota = rotear(W, G, vArv, { de: c, b0: cota - rV, b1: cota + rV, r: rV, rArv: rV, modo: "livre", ignorar: ign, curva: P.pesos.conexao,
                                      folgaJuncao: P.margemNo, juncao45: false, chanfrar: false, raiz: usadaRaiz ? null : colD, raizPlanta: colD, aceitaCaixa: true });
      if (rota.erro) { saida.pendencias.push(pend("rota.ventilacao." + q.f.ref, "ramal de ventilação de " + q.f.ref + ": " + rota.erro + " até a coluna", [q.f.ap ? q.f.ap.id : q.f.ref, colD.id], { tipo: "parametro", campo: "passo", sugerido: r4(P.passo / 2) })); return; }
      if (rota.alvo.tipo === "raiz") usadaRaiz = true;
      somarCruz(W, rota);
      out.trechos.push({ sistema: "ventilacao", material: mat, dn: q.dnV, p1: { x: c.x, y: c.y, z: c.z }, p2: topo, tipo: "subida", ref: q.f.ref });
      out.contatos.push({ x: c.x, y: c.y, z: c.z, ref: q.f.ref });
      out.descr.push(q.f.ref + ": " + f2(q.L) + " m até o ponto ventilado > " + f2(q.limite) + " m (DN " + q.dn + ") → ramal de ventilação DN " + q.dnV + " a " + f2(c.dist) + " m dele, até a coluna " + (colD.id || ""));
      var noF = enxertar(vArv, rota, { tipo: "contato", ref: "vent:" + q.f.ref }, {});
      vArv.nos[noF].dn = q.dnV;
      vArv.arestas.forEach(function (a) { if (a.dn == null) a.dn = q.dnV; });
    });
    trechosDaArvore(vArv).forEach(function (t) {
      var A = vArv.nos[t.de], Bv = vArv.nos[t.para];
      out.trechos.push({ sistema: "ventilacao", material: mat, dn: t.dn, p1: { x: A.x, y: cota, z: A.z }, p2: { x: Bv.x, y: cota, z: Bv.z }, tipo: "ramal" });
    });
    out.cota = cota; out.coluna = colD;
    return out;
  }
  function p3(arv, nid) { var n = arv.nos[nid]; return { x: n.x, y: arv.Y[nid], z: n.z }; }

  /* ===================================================== ÁGUA FRIA (um grupo) */
  function cotaAf(W, g, gi) {
    var P = W.P, E = W.E, dsl = gi * P.espacamentoEntradas;
    if (E.af === "parede") return { cota: g.piso + P.alturaRamalAF + dsl, modo: "parede", nome: "parede (" + f2(P.alturaRamalAF) + " m do piso)" };
    if (E.af === "forro") return { cota: g.piso + P.peDireito + P.cobrimento + dsl, modo: "livre", nome: "forro do ambiente" };
    return { cota: g.piso - P.cobrimento - dsl, modo: "livre", nome: "enchimento do piso", desce: true };
  }
  function rotearAgua(W, g, gi, saida) {
    var P = W.P, NRM = W.N, B = BI(), mat = P.material.agua_fria, raizD = normDestino(g.destinos.agua_fria, "agua_fria");
    var folhas = [];
    g.aparelhos.forEach(function (a) { a.conectores.filter(function (c) { return c.sistema === "agua_fria"; }).forEach(function (c) { folhas.push({ ref: a.id + ":" + c.id, ap: a, aparelho: a.aparelho, x: c.x, y: c.y, z: c.z, dnCon: c.dn, ponta: c.ponta || null }); }); });
    if (!folhas.length) return { vazio: true };
    if (!raizD) return falha("água fria: coluna ou ponto de alimentação não informado para o ambiente " + g.id, [], { tipo: "destino", sistema: "agua_fria", grupo: g.id });
    var C = cotaAf(W, g, gi);
    folhas.forEach(function (f) {
      var uso = "traçado: " + f.ref, forc = num(P.dn[f.ref], num(P.dn[f.ap.id], null)), dmin = NRM.afDnMin(f.aparelho, uso);
      f.dn = forc != null ? forc : (dmin != null ? dmin : (f.dnCon > 0 ? f.dnCon : null));
      if (f.dn == null) { saida.pendencias.push(pend("af.aparelhos.dn_min[" + f.aparelho + "]", "DN do sub-ramal de " + f.ref + " sem tabela nem DN no ponto — usado o DN padrão do material; rode o dimensionamento", [f.ap.id], { tipo: "dimensionar" })); f.dn = B.MATERIAIS[mat].dn; }
      f.dn = comercial(mat, f.dn);
    });
    var rMax = Math.max.apply(null, folhas.map(function (f) { return raio(f.dn); }));
    /* CURVA DE TRANSPOSIÇÃO (06/11/2026): só no PVC soldável do DN que a peça tem (20) — todos os sub-ramais do ambiente nesse DN (o DN do tronco = o maior a jusante) */
    var HTr = P.transposicao ? dep("HidTransp", "./biminsttransp.js") : null, dnMaxF = Math.max.apply(null, folhas.map(function (f) { return f.dn; }));
    var transp = HTr && mat === HTr.MATERIAL && HTr.regra(dnMaxF) ? { dn: dnMaxF, material: mat, regra: HTr.regra(dnMaxF) } : null;
    var cota = r4(C.cota + (C.desce ? -rMax : P.eixoRamalAF && C.modo === "parede" ? 0 : rMax));   /* ramal baixo: a altura é a do ponto da louça (o eixo) */
    /* A ÁGUA CONTINUA DO QUE FICOU (26/12/2026): o ramal novo corre na cota do ramal mantido de onde ele sai (sem degrau na derivação) */
    if (raizD.doRamal && !raizD.vertical && isFinite(num(raizD.y, NaN)) && Math.abs(raizD.y - cota) < P.alturaEnchimento) cota = r4(raizD.y);
    /* ⚠ TRILHO/SOLEIRA NO CONTRAPISO (15/11/2026, projeto do Rogério: o banheiro do fundo saía com "ÁGUA FRIA NÃO TRAÇADA" — a espera presa entre a bacia e o
       trilho da porta de vidro de correr da área gourmet): a família que só entra no contrapiso (até FAMILIA_RASA = 6 cm, trilho/soleira/pé) não é parede nem
       obstáculo para a água no ENCHIMENTO — o tubo desce para ABAIXO do fundo dela (a folga de sempre) e passa por baixo. O enchimento tem altura para isso;
       sem altura, o descarte de sempre diz por quê. P.rasaAgua = false é o comportamento de antes. */
    if (C.desce && P.rasaAgua) {
      var bxa = folhas.concat([raizD]), ax0 = Math.min.apply(null, bxa.map(function (q) { return q.x; })) - P.margem, ax1 = Math.max.apply(null, bxa.map(function (q) { return q.x; })) + P.margem;
      var az0 = Math.min.apply(null, bxa.map(function (q) { return q.z; })) - P.margem, az1 = Math.max.apply(null, bxa.map(function (q) { return q.z; })) + P.margem, fundoRasa = 0;
      W.O.lista.forEach(function (ob) {
        if (ob.tipo !== "familia" || !(ob.y0 < 0) || ob.y0 < -FAMILIA_RASA - EPS || !faixaCruza(cota - rMax - P.folga, cota + rMax + P.folga, ob.y0, ob.y1)) return;
        var cxs = [ob.cx - ob.ux * ob.hl + ob.uz * ob.hw, ob.cx + ob.ux * ob.hl + ob.uz * ob.hw, ob.cx - ob.ux * ob.hl - ob.uz * ob.hw, ob.cx + ob.ux * ob.hl - ob.uz * ob.hw], czs = [ob.cz - ob.uz * ob.hl - ob.ux * ob.hw, ob.cz + ob.uz * ob.hl - ob.ux * ob.hw, ob.cz - ob.uz * ob.hl + ob.ux * ob.hw, ob.cz + ob.uz * ob.hl + ob.ux * ob.hw];
        if (Math.max.apply(null, cxs) < ax0 || Math.min.apply(null, cxs) > ax1 || Math.max.apply(null, czs) < az0 || Math.min.apply(null, czs) > az1) return;
        fundoRasa = Math.min(fundoRasa, ob.y0);
      });
      if (fundoRasa < 0) { var cota2 = r4(fundoRasa - rMax - P.folga - FOLGA_LIMITE); if (cota2 < cota) { cota = cota2; saida.avisos.push(prob("água fria (" + g.id + "): o ramal desce para a cota " + f2(cota) + " m para passar POR BAIXO do trilho/soleira de família embutida no contrapiso (" + f2(-fundoRasa) + " m) — confira a espessura do enchimento", [pt3(raizD.x, cota, raizD.z)], null)); } }
    }
    /* ⚠ JANELA NA PAREDE HIDRÁULICA: o ramal embutido não corre na faixa da janela (vão + contraverga + verga) — desce para
       ABAIXO da contraverga, nunca abaixo de registroMin do piso (aí a estratégia não serve e o descarte diz por quê) */
    if (C.modo === "parede") {
      var perto = function (ob) { return folhas.some(function (f) { var q = { x: f.x - ob.cx, z: f.z - ob.cz }, u = q.x * ob.ux + q.z * ob.uz, v = -q.x * ob.uz + q.z * ob.ux; return Math.abs(u) <= ob.hl + JANELA_PERTO && Math.abs(v) <= ob.hw + JANELA_PERTO; }); };
      var jan = W.O.lista.filter(function (ob) { return ob.tipo === "janela" && faixaCruza(cota - rMax - P.folga, cota + rMax + P.folga, ob.y0, ob.y1) && perto(ob); });
      if (jan.length) {
        /* a janela INTEIRA (vão + contraverga + verga): o ramal fica abaixo da contraverga, não só do vão */
        var idsJ = uniq(jan.map(function (ob) { return ob.id; })), partes = W.O.lista.filter(function (ob) { return ob.tipo === "janela" && idsJ.indexOf(ob.id) >= 0; });
        var baixo = r4(Math.min.apply(null, partes.map(function (ob) { return ob.y0; })) - rMax - P.folga - FOLGA_LIMITE);
        var hMin = num((HC() && HC().GEO || {}).registroMin, 0);
        if (baixo - rMax >= g.piso + hMin - EPS) { cota = baixo; C = { cota: C.cota, modo: C.modo, nome: "parede, abaixo da contraverga da janela " + uniq(jan.map(function (ob) { return ob.id; })).join(", ") + " (" + f2(baixo - g.piso) + " m do piso)" }; }
      }
    }
    if (C.desce && !W.P.terreo && cota - rMax < g.piso - P.alturaEnchimento - EPS) return falha("água fria no enchimento: não cabe (cota " + f2(cota) + " m abaixo do fundo do enchimento)", [], { tipo: "parametro", campo: "alturaEnchimento", sugerido: r4(P.alturaEnchimento + cmAcima(g.piso - P.alturaEnchimento - (cota - rMax))) });
    /* PACOTE 2 (22/12/2026): a COLUNA do barrilete que termina ACIMA do ramal (a coluna desce até a espera do cômodo, a ~2,8 m) é ligada pelo PÉ
       dela, como uma espera: o ramal sobe até ali (o mesmo desenho do Traçar). Antes o religar do cômodo dizia "a coluna não chega à cota do
       ramal" e apagava a água fria do cômodo inteiro */
    if (raizD.vertical && cota < raizD.yBase + P.margemNo) raizD = { id: raizD.id, x: raizD.x, z: raizD.z, y: raizD.yBase, vertical: false, peDeColuna: true };
    if (raizD.vertical && (cota < raizD.yBase + P.margemNo || cota > raizD.yTopo - P.margemNo)) return falha("a coluna de água fria " + (raizD.id || "") + " não chega à cota do ramal (" + f2(cota) + " m)", [raizD.id || pt3(raizD.x, null, raizD.z)], { tipo: "moverDestino", sistema: "agua_fria", id: raizD.id, yBase: r4(Math.min(raizD.yBase, cota - P.margemNo * 2)), yTopo: r4(Math.max(raizD.yTopo, cota + P.margemNo * 2)) });
    /* B3 (06/11/2026): a água fria que já está no modelo (W.tubosAgua: o ramal exclusivo da válvula que desce da coluna, a subida do
       chuveiro) é obstáculo do ramal; quando o ramal TEM de passar por ela na mesma parede, a grade ganha as linhas a uma folga de cada
       lado do prumo — o desvio por trás fica possível (antes a grade de 5 cm não tinha a linha que cabe entre o prumo e a face de trás) */
    var pts0 = folhas.concat([raizD]), bx0 = Math.min.apply(null, pts0.map(function (q) { return q.x; })) - P.margem, bx1 = Math.max.apply(null, pts0.map(function (q) { return q.x; })) + P.margem;
    var bz0 = Math.min.apply(null, pts0.map(function (q) { return q.z; })) - P.margem, bz1 = Math.max.apply(null, pts0.map(function (q) { return q.z; })) + P.margem, extraG = [];
    W.tubosAgua.forEach(function (T) {
      if (d2(T.a, T.b) > EPS || !faixaCruza(Math.min(T.a.y, T.b.y), Math.max(T.a.y, T.b.y), cota - rMax - P.folga, cota + rMax + P.folga)) return;
      if (T.a.x < bx0 || T.a.x > bx1 || T.a.z < bz0 || T.a.z > bz1) return;
      var c = rMax + T.r + P.folga + FOLGA_LIMITE * 2;
      extraG.push({ x: r4(T.a.x + c), z: r4(T.a.z + c) }, { x: r4(T.a.x - c), z: r4(T.a.z - c) });
    });
    var arv = new Arvore("agua_fria", g.id), G = grade(pts0.concat(extraG), P, raizD), usadaRaiz = false, avisos = [], primeira = null;
    /* o mais longe primeiro: ele abre o tronco e os outros derivam dele */
    var fila = folhas.slice().sort(function (a, b) { return (Math.abs(b.x - raizD.x) + Math.abs(b.z - raizD.z)) - (Math.abs(a.x - raizD.x) + Math.abs(a.z - raizD.z)) || (a.ref < b.ref ? -1 : 1); });
    var proibirPerto = [];
    /* B3 (06/11/2026, R-C9 "registro a 1,80 m na descida do ramal", PADROES-PROJETO-RA; zigue-zague): entrada por ESPERA com descida
       (ou subida) até o ramal = o registro do ambiente vai NA DESCIDA, e o pé dela é o tê do ramal. Antes o registro ficava no ramal,
       a 20 cm do pé, com uma faixa proibida para derivação em volta (proibirPerto): o ponto vizinho não derivava ali e o ramal fazia
       o "dente" (economia.zigueZague) ou a descida ganhava toco + joelho. Coluna (vertical) ou descida curta demais: o de antes. */
    var regDesc = !raizD.vertical && isFinite(num(raizD.y, NaN)) && Math.abs(raizD.y - cota) >= B.ACESSORIO_PADRAO + 2 * P.margemNo - EPS;
    /* B3 (06/11/2026, R-C9): o ponto NO EIXO da espera (espera dada no prumo do ponto — a espera desce reta até ele):
       não tem rota; o pé da descida da entrada é o nó dele (o tê com a descida como passagem). Vai por último, quando o pé já existe. */
    /* e o ponto no prumo do nó do ramal MANTIDO (raizD.doRamal, na cota do ramal): a descida dele sai do próprio nó, que vira tê */
    var naRaiz = regDesc ? fila.filter(function (ff) { return d2(ff, raizD) < EPS && Math.abs(ff.y - cota) > EPS && (ff.y - cota) * (raizD.y - cota) < 0; })[0]
      : raizD.doRamal && Math.abs(raizD.y - cota) < EPS ? fila.filter(function (ff) { return d2(ff, raizD) < EPS; })[0] || null : null;   /* na mesma altura também (ramal baixo): o toco sai do próprio nó */
    if (naRaiz) { fila = fila.filter(function (ff) { return ff !== naRaiz; }); fila.push(naRaiz); }
    for (var i = 0; i < fila.length; i++) {
      var f = fila[i], ign = {}; ign[f.ref] = 1; ign[raizD.id || "destino-af"] = 1;
      if (f === naRaiz) {
        if (arv.raiz == null) arv.raiz = arv.no(raizD.x, raizD.z, "raiz");
        arv.nos[arv.raiz].folha = f; arv.porRef[f.ref] = arv.raiz; arv.teRaiz = null; usadaRaiz = true; arv.registroDescida = true;
        continue;
      }
      var oRota = { de: f, b0: cota - raio(f.dn), b1: cota + raio(f.dn), r: raio(f.dn), rArv: rMax, modo: C.modo, ignorar: ign, curva: P.pesos.conexao,
                    folgaJuncao: P.margemNo, juncao45: false, chanfrar: false, raiz: usadaRaiz ? null : raizD, raizPlanta: raizD, aceitaCaixa: true, proibirPerto: proibirPerto,
                    raizTe: usadaRaiz && arv.teRaiz ? arv.teRaiz : null, teNos: teFolhas(arv), transp: transp };
      /* ⚠ CONEXÕES MÍNIMAS (05/11/2026, print do Rogério): o ponto que cai EM CIMA do ramal que já passou (o eixo da descida no eixo
         do ramal) deriva ali mesmo — o tê com a saída virada para a descida. Antes a busca precisava andar uma casa da grade para
         achar a junção: o tê nascia 5 cm ao lado e a descida ganhava um toco e um joelho a mais (tê + toco + joelho no lugar do tê). */
      if (usadaRaiz && sobreORamal(arv, f, P.margemNo, proibirPerto, C.modo === "parede" ? P.embutir + P.passo : 0)) continue;
      /* B3 (06/11/2026, conexões mínimas): as descidas dos pontos AINDA NÃO ligados desta árvore não bloqueiam o ramal no prumo delas —
         o ramal passa por cima e o ponto deriva ali num tê (sobreORamal). Antes elas eram obstáculo: o 1º ramal (o ponto mais longe
         até a coluna) desviava 5 cm para o fundo da parede para não "bater" no prumo do lavatório, e cada descida ganhava um toco de
         5 cm (tê + toco + joelho; TOCO_ENTRE_CONEXOES em todo banheiro). ⚠ Sem o CICLO que já houve ao ignorar as descidas: a descida
         atravessada só vale se o ponto vai mesmo nascer num tê dela — fora do registro e da faixa em volta dele (proibirPerto) e longe
         dos nós da rota (margemNo); senão volta a ser obstáculo e a rota é refeita. */
      var passa = {}; fila.slice(i + 1).forEach(function (ff) { if (ff !== naRaiz) passa[ff.ref] = 1; });
      if (naRaiz) passa[naRaiz.ref] = 1;   /* a descida dele fica no alvo (o pé da entrada): o nó alinhado com ela fica livre */
      oRota.teNos.forEach(function (t) { passa[t.ref] = 1; });   /* a descida do tê de chegada: o nó alinhado com ela fica livre (a aresta barra o resto) */
      var rota = null, regNovo = null, proibNovo = [];
      for (var tentV = 0; tentV <= fila.length; tentV++) {
        oRota.passaVert = Object.keys(passa).length ? passa : null; oRota.corredorSolto = false;
        rota = rotear(W, G, arv, oRota);
        /* FRENTE B (19/10/2026, D-03): sem caminho que não encoste na própria rede, a rota antiga (corredor solto) com AVISO — um ponto
           que pode ficar fora do registro é melhor que o ambiente sem água; o aviso diz onde conferir */
        var solto = false;
        if (rota.erro && usadaRaiz) { oRota.corredorSolto = true; var rota2 = rotear(W, G, arv, oRota); if (!rota2.erro) { rota = rota2; solto = true; } }
        if (rota.erro) break;
        regNovo = null; proibNovo = [];
        if (rota.alvo.tipo === "raiz" && !usadaRaiz && !regDesc) { var rg = registroNaRota(rota.pts, P, B.ACESSORIO_PADRAO, arr(rota.transp).map(function (tp) { return { x: tp.x, z: tp.z, raio: tp.regra.A + P.margemNo + B.ACESSORIO_PADRAO / 2 }; })); regNovo = rg.registro; proibNovo = rg.proibir; }
        var proibT = proibirPerto.concat(proibNovo), ruins = fila.slice(i + 1).filter(function (ff) {
          if (!passa[ff.ref] || ff === naRaiz) return false;
          var naRota = false; for (var sg = 1; sg < rota.pts.length && !naRota; sg++) if (ptSeg2(ff, rota.pts[sg - 1], rota.pts[sg]).d < EPS) naRota = true;
          if (!naRota) return false;
          return rota.pts.some(function (q) { return d2(q, ff) < P.margemNo - EPS; }) || proibT.some(function (pp) { return d2(ff, pp) < pp.raio; });
        });
        if (!ruins.length) break;
        ruins.forEach(function (ff) { delete passa[ff.ref]; });
      }
      if (rota && !rota.erro && solto) saida.avisos.push(prob("água fria de " + f.ref + ": o único caminho encosta no próprio ramal — confira se o ponto passa pelo registro do ambiente", [f.ap.id, pt3(f.x, f.y, f.z)], { tipo: "parametro", campo: "passo", sugerido: r4(P.passo / 2) }));
      if (rota.erro) {
        /* parede sem parede: a estratégia não existe neste modelo — a saída é outra estratégia */
        var semParede = C.modo === "parede" && !W.O.lista.some(function (ob) { return ob.tipo === "parede"; });
        return falha("água fria de " + f.ref + ": " + (semParede ? "não há paredes no modelo para embutir o ramal" : rota.erro) + " (" + C.nome + ")", [f.ap.id, pt3(f.x, f.y, f.z)],
                     semParede ? { tipo: "obstaculos", falta: "parede", texto: "modele as paredes do ambiente (ou use piso/forro)" } : { tipo: "parametro", campo: "afastamento", sugerido: r4(P.afastamento / 2) });
      }
      /* B3 (06/11/2026): o "dente" de milímetros na saída do ponto — a espera do kit (medida da face) e o eixo dos outros pontos a poucos mm
         um do outro (família importada, Casa 487: 6,4 mm) davam um trecho de 6 mm entre dois joelhos (NO_COM_FOLGA no auditor). Abaixo de
         MICRO_DENTE o primeiro canto some: o nó do ponto fica na linha do ramal e a descida/subida até o ponto sai fora de prumo por esses mm. */
      if (rota.pts.length >= PONTOS_CANTO && Math.abs(f.y - cota) > EPS && d2(rota.pts[0], rota.pts[1]) < MICRO_DENTE) rota.pts.shift();
      /* ⚠ A PONTA DO RAMAL MAIS FUNDO NA PAREDE (26/12/2026, bacia do banheiro térreo no auditor): o ponto da ponta descia na camada dele, 5 cm à frente do ramal, e o tubo fazia joelho,
         5 cm, joelho. Vale o que já vale para os pontos do meio (sobreORamal): a descida sai no plano do ramal e o toco que já vai até o ponto fica esses 5 cm mais comprido.
         Só pela parede, e só quando o desvio entra na parede na direção do próprio toco. */
      if (C.modo === "parede" && f.ponta && rota.pts.length >= PONTOS_CANTO && Math.abs(f.y - cota) > EPS) {
        var pD0 = rota.pts[0], pD1 = rota.pts[1], dD = d2(pD0, pD1), txD = f.ponta.x - f.x, tzD = f.ponta.z - f.z, LtD = Math.sqrt(txD * txD + tzD * tzD), dxD = pD0.x - pD1.x, dzD = pD0.z - pD1.z;
        if (dD > EPS && dD <= P.embutir + P.passo + EPS && d2(f, pD0) < EPS && LtD > EPS && Math.abs(dxD * tzD - dzD * txD) / LtD <= EPS && dxD * txD + dzD * tzD > 0) { rota.pts.shift(); f.x = pD1.x; f.z = pD1.z; }
      }
      var primeiraRaiz = rota.alvo.tipo === "raiz" && !usadaRaiz;
      if (rota.alvo.tipo === "peca" && arv.nos[rota.alvo.no]) arv.nos[rota.alvo.no].teUsado = true;   /* o pé da descida virou tê */
      if (rota.alvo.tipo === "raiz" && usadaRaiz) arv.teRaiz = null;   /* o 2º lado chegou no pé: o tê fechou */
      if (primeiraRaiz) {
        usadaRaiz = true; primeira = f.ref;
        if (regNovo) arv.registro = regNovo;
        proibNovo.forEach(function (pp) { proibirPerto.push(pp); });
      }
      somarCruz(W, rota);
      var noF = enxertar(arv, rota, { tipo: "aparelho", ref: f.ref }, {});
      arv.nos[noF].folha = f;
      /* a curva de transposição vira um NÓ na reta (a aresta se divide no cruzamento); a faixa da peça (A + margemNo de cada lado) fica proibida para derivar
         e para o registro — a peça não leva tê encostado */
      arr(rota.transp).forEach(function (tp) {
        for (var ia = 0; ia < arv.arestas.length; ia++) {
          var aT = arv.arestas[ia]; if (!aT.vivo) continue;
          var AT = arv.nos[aT.de], BT = arv.nos[aT.para], Xt = { x: tp.x, z: tp.z };
          if (ptSeg2(Xt, AT, BT).d > EPS || d2(Xt, AT) < EPS || d2(Xt, BT) < EPS) continue;
          var nT = arv.dividir(aT.id, tp.x, tp.z); arv.nos[nT].transp = { ref: tp.ref, ux: tp.ux, uz: tp.uz, regra: tp.regra, vertical: tp.vertical, lado: tp.lado }; break;
        }
        proibirPerto.push({ x: tp.x, z: tp.z, raio: tp.regra.A + P.margemNo });
      });
      if (Math.abs(f.y - cota) > EPS) arv.nos[noF].teDescida = f.ref;   /* candidato a tê (teFolhas) */
      if (primeiraRaiz && regDesc) {
        var nR = arv.nos[arv.raiz], pa = rota.pts[rota.pts.length - 2];
        arv.registroDescida = true;
        if (pa && d2(pa, nR) > EPS && !naRaiz) arv.teRaiz = { x: nR.x, z: nR.z, dir: un2(nR, pa) };
      }
    }
    /* DN do trecho = o maior a jusante (premissa: o dimensionamento acerta depois) */
    function maxDn(nid) { var n = arv.nos[nid], m = n.folha ? n.folha.dn : 0; n.entram.forEach(function (aid) { m = Math.max(m, maxDn(arv.arestas[aid].de)); }); return m; }
    arv.arestas.forEach(function (a) { a.dn = comercial(mat, maxDn(a.de)); });
    arv.cota = cota; arv.destino = raizD; arv.faixa = C;
    return { arv: arv, avisos: avisos };
  }

  /* B3: os pés de descida da árvore de água que ainda são JOELHO (uma aresta só no plano + a descida do ponto): cada um pode virar o tê
     de outro ponto que chega alinhado com o ramal (dir = o sentido do ramal saindo do nó). */
  function teFolhas(arv) {
    var out = [];
    arv.nos.forEach(function (n, id) {
      if (!n || !n.teDescida || n.teUsado) return;
      var es = n.entram.slice(); if (n.sai != null) es.push(n.sai);
      if (es.length !== 1) return;
      var a = arv.arestas[es[0]]; if (!a || !a.vivo) return;
      var outro = arv.nos[a.de === id ? a.para : a.de]; if (!outro || d2(outro, n) < EPS) return;
      out.push({ no: id, x: n.x, z: n.z, dir: un2(n, outro), ref: n.teDescida });
    });
    return out;
  }
  /* ⚠ REGISTRO no tronco, a partir da coluna: o primeiro pedaço reto que caiba; e nenhuma derivação entre a coluna e ele (senão o
     ponto derivado fica fora do registro) — a faixa proibida em volta (proibir) vale para as junções dos outros pontos */
  function registroNaRota(pts, P, Lr, evitar) {
    var cam = pts.slice().reverse(), acc = 0, reg = null, proib = [];
    for (var s = 1; s < cam.length && !reg; s++) {
      var A = cam[s - 1], Bc = cam[s], L = d2(A, Bc), s0 = Math.max(P.distanciaRegistro - acc, Lr / 2 + P.margemNo);
      if (s0 + Lr / 2 + P.margemNo <= L + EPS) { var u = un2(A, Bc); reg = { x: r4(A.x + u.x * s0), z: r4(A.z + u.z * s0) }; if (arr(evitar).some(function (z) { return d2(reg, z) < z.raio; })) reg = null; }   /* longe da curva de transposição */
      var ate = reg ? s0 + Lr / 2 + P.margemNo * 2 : L;
      for (var t = 0; t <= ate + EPS; t += P.passo) { var uu = un2(A, Bc), tt = Math.min(t, L); proib.push({ x: A.x + uu.x * tt, z: A.z + uu.z * tt, raio: P.passo + P.margemNo }); }
      acc += L;
    }
    return { registro: reg, proibir: proib };
  }
  /* o ponto `f` está no eixo de uma aresta RETA viva da árvore, longe das pontas dela (margem: o mesmo folgaJuncao da busca) e fora da
     faixa proibida (registro do ambiente)? Então a aresta se divide ali e o nó vira a folha: o tê com a saída para a descida/subida. */
  function sobreORamal(arv, f, margem, proibirPerto, desvioMax) {
    for (var i = 0; i < arv.arestas.length; i++) {
      var a = arv.arestas[i]; if (!a.vivo || a.paraCaixa) continue;
      var A = arv.nos[a.de], Bn = arv.nos[a.para], L = d2(A, Bn); if (L < EPS) continue;
      var pr = ptSeg2(f, A, Bn), q = { x: r4(A.x + (Bn.x - A.x) * pr.t), z: r4(A.z + (Bn.z - A.z) * pr.t) };
      if (pr.d > EPS) {
        /* ponto de PAREDE com o ramal a poucos cm do eixo embutido (o ramal desviou de outra prumada na mesma parede): a descida
           sai do tê NO ramal e o desvio vai para BAIXO, no toco que já sai perpendicular até o ponto — o mesmo joelho do ponto,
           sem o toco e o joelho lá em cima. Só se o desvio é perpendicular à parede (na direção do toco) e curto, e SÓ no traçado
           PELA PAREDE (desvioMax 0 nos outros): lá a busca obriga o ramal a ficar dentro da parede; no forro/piso o ramal pode correr
           atrás dela e a descida sairia no cômodo vizinho (revisor, 05/11/2026). */
        if (!f.ponta || pr.d > desvioMax + EPS) continue;
        var tx = f.ponta.x - f.x, tz = f.ponta.z - f.z, Lt = Math.sqrt(tx * tx + tz * tz), dx = f.x - q.x, dz = f.z - q.z;
        if (Lt < EPS || Math.abs(dx * tz - dz * tx) / Lt > EPS || dx * tx + dz * tz < 0) continue;
      }
      if (d2(q, A) < margem - EPS || d2(q, Bn) < margem - EPS) continue;
      if (arr(proibirPerto).some(function (pp) { return d2(q, pp) < pp.raio; })) continue;
      f.x = q.x; f.z = q.z;
      var n = arv.dividir(a.id, q.x, q.z);
      arv.nos[n].tipo = "aparelho"; arv.nos[n].ref = f.ref; arv.porRef[f.ref] = n; arv.nos[n].folha = f;
      return true;
    }
    return false;
  }

  /* FRENTE B (19/10/2026, D-01): para onde o volante do registro do ambiente aponta — perpendicular à parede onde ele está
     embutido, para o LADO DO CÔMODO (o lado dos pontos do próprio ambiente: o ponto mais perto do registro manda). Critério
     de projeto da RA (PADROES-PROJETO-RA R-C9: nenhuma norma diz o lado; o pedido do Rogério é "para dentro do banheiro").
     null = sem parede (aparente) ou sem ponto: fica a frente padrão do 3D. */
  function frenteRegistro(W, g, p, y) {
    var ws = W.O.lista.filter(function (ob) { return ob.tipo === "parede" && dentro(ob, p.x, p.z, EPS) && (y == null || (y >= ob.y0 - EPS && y <= ob.y1 + EPS)); });
    if (!ws.length) return null;
    ws.sort(function (a, b) { return Math.abs(local(a, p.x, p.z).v) - Math.abs(local(b, p.x, p.z).v); });
    var w = ws[0], melhor = null;
    /* ⚠ O PONTO DENTRO DA PAREDE NÃO DIZ O LADO DO CÔMODO (26/12/2026): a espera do chuveiro pode estar no plano fundo da parede, já depois do eixo dela, e o volante virava para
       a rua. Vale o ponto mais perto que está na face ou fora dela; só sem nenhum é que o embutido decide */
    [true, false].forEach(function (naFace) {
      if (melhor) return;
      arr(g.aparelhos).forEach(function (a) { arr(a.conectores).forEach(function (c) {
        var q = c.ponta || c, v = local(w, q.x, q.z).v, d = d2(q, p);
        if (Math.abs(v) <= EPS || (naFace && Math.abs(v) < w.hw - FOLGA_LIMITE)) return;
        if (!melhor || d < melhor.d - EPS) melhor = { d: d, s: v > 0 ? 1 : -1 };
      }); });
    });
    if (!melhor) return null;
    return { x: -w.uz * melhor.s, y: 0, z: w.ux * melhor.s };
  }

  /* ===================================================== OPS de uma estratégia */
  function Ids(P, est) { var n = {}; return function (sis) { n[sis] = (n[sis] || 0) + 1; return P.prefixo + est + "-" + BI().SISTEMAS[sis].abrev.toLowerCase() + "-" + n[sis]; }; }

  /* arestas → trechos, juntando as retas seguidas (nó de 2 trechos alinhados
     viraria LUVA — conexão que não existe na obra) */
  function trechosDaArvore(arv, Yf, sentidoDescida) {
    var out = [], usada = {};
    arv.arestas.forEach(function (a) {
      if (usada[a.id]) return;
      var de = arv.nos[a.de];
      /* começa onde a cadeia começa: o nó de montante não é um meio de reta */
      if (meioDeReta(arv, de)) return;
      var cur = a, ini = a.de, fim = a.para; usada[a.id] = 1;
      for (;;) {
        var n = arv.nos[fim];
        if (!meioDeReta(arv, n)) break;
        var prox = arv.arestas[n.sai]; usada[prox.id] = 1; fim = prox.para; cur = prox;
      }
      out.push({ de: ini, para: fim, dn: a.dn, aresta: a.id });
    });
    return out;
    function meioDeReta(T, n) {
      if (n.entram.length !== 1 || n.sai == null || n.folha || n.tipo === "raiz" || n.transp) return false;   /* a curva de transposição parte o trecho (a peça em linha) */
      var e1 = T.arestas[n.entram[0]], e2 = T.arestas[n.sai]; if (e1.dn !== e2.dn) return false;
      var A = T.nos[e1.de], Bn = T.nos[e2.para], u = un2(A, n), v = un2(n, Bn);
      return Math.abs(u.x * v.z - u.z * v.x) < EPS && u.x * v.x + u.z * v.z > 0 && (!e1.decl || e1.decl.i === e2.decl.i);
    }
  }

  /* o trecho `t` é a ligação do PRÓPRIO aparelho dono do volume `v`? Nasce num conector dele (a ponta no ponto) e (a) segue na
     vertical do ponto (a descida do esgoto, a subida da água na parede, atrás da coluna/respaldo) ou (b) sai do volume por um toco
     de até STUB_PROPRIO. Comprimento DENTRO do volume medido pelo recorte por placas (o mesmo do BimInst.cortaVolume). */
  var STUB_PROPRIO = 0.10;     // hid:ok toco que sai do corpo da louça pelo ponto de ligação: até 10 cm dentro do volume
  var VERTICAL_TOL = 0.005;    // hid:ok até 5 mm de desvio em planta = vertical do ponto
  function comprimentoDentro(v, p, q, enc) {
    var t0 = 0, t1 = 1, dx0 = p.x - v.cx, dz0 = p.z - v.cz, dx1 = q.x - v.cx, dz1 = q.z - v.cz;
    var A = { u: dx0 * v.ux + dz0 * v.uz, w: -dx0 * v.uz + dz0 * v.ux, y: p.y }, Bq = { u: dx1 * v.ux + dz1 * v.uz, w: -dx1 * v.uz + dz1 * v.ux, y: q.y };
    var lim = [["u", -v.hl + enc, v.hl - enc], ["w", -v.hw + enc, v.hw - enc], ["y", v.y0 + enc, v.y1 - enc]];
    for (var i = 0; i < lim.length; i++) {
      var k = lim[i][0], lo = lim[i][1], hi = lim[i][2], a = A[k], d = Bq[k] - a;
      if (!(hi > lo)) return 0;
      if (Math.abs(d) < EPS) { if (a <= lo || a >= hi) return 0; continue; }
      var ta = (lo - a) / d, tb = (hi - a) / d; if (ta > tb) { var tt = ta; ta = tb; tb = tt; }
      if (ta > t0) t0 = ta; if (tb < t1) t1 = tb; if (t0 >= t1) return 0;
    }
    return (t1 - t0) * Math.sqrt(Math.pow(q.x - p.x, 2) + Math.pow(q.y - p.y, 2) + Math.pow(q.z - p.z, 2));
  }
  function ligacaoDoProprioAparelho(v, t, pts, r, casca) {
    var Bi = BI(), tol = (Bi && Bi.TOL_CONECTOR != null ? Bi.TOL_CONECTOR : 0.03);   // hid:ok o mesmo ponto de ligação do biminst
    var nasce = arr(pts).some(function (k) { return [t.p1, t.p2].some(function (e) { return Math.sqrt(Math.pow(k.x - e.x, 2) + Math.pow(k.y - e.y, 2) + Math.pow(k.z - e.z, 2)) <= tol; }); });
    if (!nasce) return false;
    var vertical = Math.abs(t.p1.x - t.p2.x) <= VERTICAL_TOL && Math.abs(t.p1.z - t.p2.z) <= VERTICAL_TOL;
    /* a vertical do ponto só é "dentro do corpo" (a descida escondida atrás da coluna) se o tubo INTEIRO cabe na pegada da louça:
       ponto a pelo menos um raio da face. Um ponto rente à face (tubo colado, metade para fora) é o tubo que atravessa a louça
       — ex.: "embutir 0" — e continua colisão. Idem para a ligação em outra louça: aqui só vale o aparelho dono do ponto. */
    if (vertical) {
      var dx = t.p1.x - v.cx, dz = t.p1.z - v.cz, u = dx * v.ux + dz * v.uz, w = -dx * v.uz + dz * v.ux, m = r + casca;
      return Math.abs(u) <= v.hl - m && Math.abs(w) <= v.hw - m;
    }
    return comprimentoDentro(v, t.p1, t.p2, casca - r) <= STUB_PROPRIO;
  }
  /* ⚠ A LIGAÇÃO DE UMA LOUÇA ATRÁS DA OUTRA (27/12/2026, banheiro do Rogério): a ducha higiênica fica a 13 cm da ligação da bacia, e a mangueira dela pende na frente do
     tubinho que sai da parede. Isso recusava o CÔMODO INTEIRO ("tubo atravessando louça") e todos os aparelhos saíam sem esgoto e sem ventilação. O lugar daquele tubinho
     é o do ponto da louça: nenhuma rota o muda. Vale só para o toco curto que termina no ponto do SEU aparelho; vira recado, não recusa. Tubo de passagem continua travessia. */
  function tocoNoPontoFixo(t, v, pts) {
    var Bi = BI(), tol = (Bi && Bi.TOL_CONECTOR != null ? Bi.TOL_CONECTOR : 0.03);   // hid:ok o mesmo ponto de ligação do biminst
    if (!t || !t.p1 || !t.p2 || d3(t.p1, t.p2) > STUB_PROPRIO + tol) return false;
    if (/caixa-dagua|reservatorio/.test(String(v && v.famId))) return false;
    return arr(pts).some(function (k) { return k && [t.p1, t.p2].some(function (q) { return d3(k, q) <= tol; }); });
  }
  /* a água `w` (deitada) corre acima do topo do esgoto `e`, que é a descida (ou o toco) de uma louça */
  function sobreADescida(w, e) {
    if (w.sistema !== "agua_fria" || e.sistema !== "esgoto" || e.ap == null || Math.abs(w.p1.y - w.p2.y) > EPS) return false;
    if (!(d2(e.p1, e.p2) <= STUB_PROPRIO)) return false;
    return w.p1.y - raio(w.dn) > Math.max(e.p1.y, e.p2.y);
  }
  function estrategia(chave, entrada, EN, P, O, NRM) {
    var E = estDe(chave, P), W = new Mundo(E, P, O, NRM), B = BI();
    var saida = { pendencias: [], avisos: [], justificativa: [], ops: [], trechos: [], colisoes: [], interferencias: 0, familias: [] }, novoId = Ids(P, chave);
    /* verticais conhecidas de início: as colunas/TQ e os pontos dos aparelhos */
    EN.grupos.forEach(function (g, gi) {
      g.aparelhos = EN.aparelhos.filter(function (a) { return a.grupo === g.id; });
      g.pecas = EN.pecas.filter(function (k) { return k.grupo === g.id; });
      g.gordura = g.aparelhos.filter(function (a) { return P.paraCaixaGordura.indexOf(a.aparelho) >= 0 && a.conectores.some(function (c) { return c.sistema === "esgoto"; }); });
      g.semEsgoto = {}; g.gordura.forEach(function (a) { g.semEsgoto[a.id] = 1; });
      g._pontos = []; g.aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { g._pontos.push(c); }); }); g.pecas.forEach(function (k) { g._pontos.push(k); });
      var C = cotaAf(W, g, gi);
      g.aparelhos.forEach(function (a) { a.conectores.forEach(function (c) {
        if (c.sistema === "esgoto") W.verticais.push({ x: c.x, z: c.z, y0: -INF, y1: c.y, r: raio(c.dn || 0), ref: a.id + ":" + c.id, sistema: "esgoto" });
        if (c.sistema === "agua_fria") W.verticais.push({ x: c.x, z: c.z, y0: Math.min(c.y, C.cota), y1: Math.max(c.y, C.cota), r: raio(c.dn || 0), ref: a.id + ":" + c.id, sistema: "agua_fria" });
      }); });
      g.pecas.forEach(function (k) { W.O.lista.push({ tipo: "peca", id: k.id, modo: "proibido", cx: k.x, cz: k.z, ux: 1, uz: 0, hl: k.r, hw: k.r, y0: k.hub.yBot, y1: k.y }); });
      ["esgoto", "ventilacao", "agua_fria"].forEach(function (s) {
        var d = normDestino(g.destinos[s], s);
        if (d && d.vertical && !W.verticais.some(function (v) { return v.ref === (d.id || "destino-" + s.slice(0, 2)); })) W.verticais.push({ x: d.x, z: d.z, y0: d.yBase, y1: d.yTopo, r: P.folga, ref: d.id || "destino-" + s.slice(0, 2), sistema: s });
      });
    });
    /* B3 (06/11/2026, R-E21 "sem tubo atravessando tubo"): a água fria que JÁ ESTÁ no modelo (o kit do aparelho: a subida do chuveiro de
       0,99 a 2,20 m no plano das descidas, o ramal exclusivo da válvula) entra como obstáculo do ramal de água fria. Antes o motor não
       a via: o ramal só desviava dela por acaso (bloqueado pela descida do próprio ponto) e, com o ramal reto pelo prumo dos pontos,
       atravessava a subida (TUBO_ATRAVESSA_MESMO_SISTEMA). Fica de fora o tubo que termina num ponto de aparelho desta entrada (a
       espera do kit: o ramal chega nela) ou no destino (a espera do ambiente). */
    (function () {
      var Bt = (B && B.TOL) || 0.02, fins = [];   // hid:ok mesma tolerância de ponta do biminst
      EN.aparelhos.forEach(function (a) { a.conectores.forEach(function (c) { if (c.sistema === "agua_fria") { fins.push(c); if (c.ponta) fins.push(c.ponta); } }); });
      EN.grupos.forEach(function (g) { var d = normDestino(g.destinos.agua_fria, "agua_fria"); if (d) fins.push(d); });
      (function rec(L) { arr(L).forEach(function (op) {
        if (!op) return; if (op.op === "lote") { rec(op.ops); return; }
        if (op.op !== "trecho" || op.sistema !== "agua_fria" || !ponto3(op.p1) || !ponto3(op.p2)) return;
        var a = ponto3(op.p1), b = ponto3(op.p2);
        if (fins.some(function (q) { return [a, b].some(function (e) { return Math.abs(e.x - q.x) <= Bt && Math.abs(e.z - q.z) <= Bt && (q.y == null || Math.abs(e.y - q.y) <= Bt); }); })) return;
        W.tubosAgua.push({ a: a, b: b, r: raio(num(op.dn, 0)), sistema: "agua_fria", ref: "modelo:" + op.id });
      }); })(entrada.opsModelo);
    })();
    /* B3 (06/11/2026, R-AQ4): com aquecedor no modelo, o js/hidambiente.js manda os pontos de ÁGUA QUENTE de parede (entrada.reservaAQ:
       o eixo embutido, a 1ª camada do js/hidaqtraco.js): a água quente vai subir por ali até o entreforro DEPOIS — o ramal de água fria,
       traçado antes, deixa esse prumo livre (passa por trás, com a folga entre tubos). Sem a reserva o ramal reto no eixo tomava a camada
       e a descida da água quente da bancada não cabia na parede (a ventilação corre deitada na camada funda). Só o ramal de água fria vê. */
    arr(entrada.reservaAQ).forEach(function (q, iq) { var p = ponto3(q); if (p) W.verticaisAQ.push({ x: p.x, z: p.z, y0: p.y, y1: INF, r: raio(num(q.dn, 0)), ref: "reservaAQ:" + iq, sistema: "agua_quente" }); });
    var trechos = [], acessorios = [], furosLaje = 0, idsPorTipo = { contato: [] };
    function laje(x, z, y0, y1) { W.O.lajes.forEach(function (l) { if (x >= l.x0 && x <= l.x1 && z >= l.z0 && z <= l.z1 && Math.min(y0, y1) < l.fundo + EPS && Math.max(y0, y1) > l.topo - EPS) furosLaje++; }); }
    var pendVent = [];
    function emitirVent(it) {
      var g = it.g, es = it.es, gi = it.gi;
      /* -------- ventilação */
      var V = rotearVentilacao(W, g, es, saida, gi);
      V.descr.forEach(function (d) { saida.justificativa.push("ventilação: " + d); });
      V.avisos.forEach(function (a) { saida.avisos.push(a); });
      V.trechos.forEach(function (t) { trechos.push(t); if (t.tipo === "subida") laje(t.p1.x, t.p1.z, t.p1.y, t.p2.y); W.tubos.push({ a: t.p1, b: t.p2, r: raio(t.dn), sistema: "ventilacao", grupo: g.id, ref: "ve" }); });
      V.contatos.forEach(function (c) { idsPorTipo.contato.push(c); });
    }
    /* o par de cubas (uniaoCubas): a descida da cuba que fica parte na junção; a outra corre no eixo embutido e entra nela a 45° */
    function emitirUniaoCubas(f, tD) {
      var U0 = f.uniao, mE = P.material.esgoto, dnC = f.dnCuba, dnS = tD.dn, i = NRM_decl(dnC) / 100;
      /* a descida da cuba que fica pode ter recuado na parede (juncaoDoPe): a outra entra no mesmo eixo, para o joelho ser de 45° exato */
      var U = { x: f.x, z: f.z, y: U0.y, ponta: U0.ponta, ap: U0.ap }, dX = Math.abs(U0.x - f.x), dZ = Math.abs(U0.z - f.z); if (dX > dZ) U.x = U0.x; else U.z = U0.z;
      var dU = un2(f, U), geo = geoUniaoCubas(f, U, dnS, dnC, i, P);
      var yIni = U.ponta ? chao4(U.ponta.y - i * d2(U.ponta, U)) : U.y, yR = chao4(yIni - geo.queda), yE = chao4(yR - i * (d2(f, U) - geo.h)), yJ = chao4(yE - geo.h);
      var E = { x: r4(f.x + dU.x * geo.h), y: yE, z: r4(f.z + dU.z * geo.h) }, J = { x: tD.p1.x, y: yJ, z: tD.p1.z };
      trechos.push({ sistema: "esgoto", material: mE, dn: dnC, p1: tD.p1, p2: J, ap: tD.ap });
      /* a descida abaixo da união é o RAMAL do par, não tubo de queda: o dimensionamento (js/hides.js) classifica vertical como tubo de queda e pedia DN 100 */
      var tB = { sistema: "esgoto", material: mE, dn: dnS, p1: J, p2: tD.p2, aplicacao: "ramal" }; if (tD.pecaFim) tB.pecaFim = tD.pecaFim; trechos.push(tB);
      if (U.ponta) trechos.push({ sistema: "esgoto", material: mE, dn: dnC, p1: { x: U.ponta.x, y: U.ponta.y, z: U.ponta.z }, p2: { x: U.x, y: yIni, z: U.z }, toco: true, ap: U.ap.id });
      trechos.push({ sistema: "esgoto", material: mE, dn: dnC, p1: { x: U.x, y: yIni, z: U.z }, p2: { x: U.x, y: yR, z: U.z }, ap: U.ap.id });
      trechos.push({ sistema: "esgoto", material: mE, dn: dnC, p1: { x: U.x, y: yR, z: U.z }, p2: E });
      trechos.push({ sistema: "esgoto", material: mE, dn: dnC, p1: E, p2: J });
    }
    function NRM_decl(dn) { return (NRM.decl(dn, P) || {}).i; }
    /* esgoto de UM grupo (o ambiente, ou a pia até a caixa de gordura) */
    function emitirEsgoto(g, gi) {
      var es = rotearEsgoto(W, g, gi, saida);
      if (es.erro) return es;
      var iniGrupo = trechos.length;
      if (es.arv) {
        var arv = es.arv, Y = arv.Y;
        es.avisos.forEach(function (a) { saida.avisos.push(a); });
        trechosDaArvore(arv).forEach(function (t) {
          var A = arv.nos[t.de], Bn = arv.nos[t.para];
          trechos.push({ sistema: "esgoto", material: P.material.esgoto, dn: t.dn, p1: { x: A.x, y: Y[t.de], z: A.z }, p2: { x: Bn.x, y: Y[t.para], z: Bn.z } });
        });
        /* descidas: ponto do aparelho → início do ramal; peça com a cota fora da captura → do fundo dela */
        arv.nos.forEach(function (n) {
          var f = n.folha; if (!f) return;
          var dnS = arv.arestas[n.sai].dn;
          if (f.tipo === "aparelho") {
            /* ponto de parede: toco do ponto até o eixo embutido (com a declividade do DN), depois a descida embutida */
            var yD = f.y, xD = f.x, zD = f.z, semToco = false, pFimD = { x: n.x, y: Y[n.id], z: n.z };
            /* v3-esgoto (06/11/2026, regra do Rogério: nenhuma conexão a mais): quando o ramal segue NA MESMA direção do toco (ponta → eixo embutido), o toco
               de 5 cm e o joelho dele eram um "Z" (dois joelhos seguidos, JOELHO_DUPLO). A descida vai direto no próprio ponto e o ramal nasce ali (a curva do
               pé da descida já vira para o ramal). O toco só fica quando é preciso para entrar na parede e o ramal segue em outra direção. */
            /* a pia/bancada de cozinha fica de fora: o volume do móvel não chega ao motor (entra no modelo depois) e a vertical rente à face o atravessaria */
            if (f.ponta && !n.entram.length && !f.uniao && P.paraCaixaGordura.indexOf(f.aparelho) < 0) {
              var tR = trechos.slice(iniGrupo).filter(function (t) { return t.sistema === "esgoto" && !t.ap && !t.toco && Math.abs(t.p1.x - n.x) < EPS && Math.abs(t.p1.z - n.z) < EPS && Math.abs(t.p1.y - Y[n.id]) < EPS; })[0];
              var dTx = f.x - f.ponta.x, dTz = f.z - f.ponta.z, lT = Math.sqrt(dTx * dTx + dTz * dTz);
              if (tR && lT > EPS) {
                var dRx = tR.p2.x - tR.p1.x, dRz = tR.p2.z - tR.p1.z, lR = Math.sqrt(dRx * dRx + dRz * dRz);
                if (lR > EPS && (dTx * dRx + dTz * dRz) / (lT * lR) > 0.999) {   // hid:ok cosseno de paralelismo (≈ 2,6°): tolerância geométrica de direção
                  var pNasce = { x: f.ponta.x, y: r4(Y[n.id] + arv.arestas[n.sai].decl.i / 100 * lT), z: f.ponta.z };   /* o ramal nasce no ponto, com a mesma declividade */
                  /* só sem travessia de louça: a mesma conferência 3D do fim da estratégia (a vertical no ponto da face de uma pia atravessava o móvel) */
                  var tDc = { p1: { x: f.ponta.x, y: f.ponta.y, z: f.ponta.z }, p2: pNasce, ap: f.ap.id, dn: dnS }, tRc = { p1: pNasce, p2: tR.p2, ap: null, dn: dnS }, CASCA_D = 0.002;   // hid:ok 2 mm de encosto (o mesmo CASCA da conferência)
                  var livre = arr(O.familias).every(function (v) {
                    var ptsV = []; EN.aparelhos.forEach(function (a) { if (String(a.id) === String(v.id)) a.conectores.forEach(function (c) { ptsV.push(c.ponta || c); }); });
                    if (comprimentoDentro(v, pNasce, { x: n.x, y: pNasce.y, z: n.z }, 0) > 0.001) return false;   // hid:ok o pedaço novo do ramal (ponto → eixo embutido) fica FORA de qualquer volume (1 mm)
                    return [tDc, tRc].every(function (t) {
                      if (t.ap != null && String(t.ap) === String(v.id) && ligacaoDoProprioAparelho(v, t, ptsV, raio(t.dn), CASCA_D)) return true;
                      return !B.tuboEmVolume(v, t.p1, t.p2, raio(t.dn), ptsV, CASCA_D);
                    });
                  });
                  if (livre) { semToco = true; xD = f.ponta.x; zD = f.ponta.z; yD = f.ponta.y; tR.p1 = pFimD = pNasce; }
                }
              }
            }
            if (f.ponta && !semToco) { yD = chao4(f.ponta.y - arv.arestas[n.sai].decl.i / 100 * d2(f.ponta, f)); trechos.push({ sistema: "esgoto", material: P.material.esgoto, dn: f.dnCuba || dnS, p1: { x: f.ponta.x, y: f.ponta.y, z: f.ponta.z }, p2: { x: f.x, y: yD, z: f.z }, toco: true, ap: f.ap.id }); }
            var tD = { sistema: "esgoto", material: P.material.esgoto, dn: dnS, p1: { x: xD, y: yD, z: zD }, p2: pFimD, ap: f.ap.id };
            if (f.saida === SAIDA_JOELHO && joelhoNoPe(arv, n, dnS)) {
              tD.pecaFim = "joelho90";   /* o nó vertical ↔ horizontal vira joelho 90° (decidir/forçada) */
              /* a cota do ramal é a da curva longa (não baixa ao trocar de peça): se a descida disponível é menor que a perna do joelho, a peça não
                 cabe inteira — o aviso diz quanto falta (o ponto do aparelho está baixo demais), em vez de baixar o ramal calado */
              var pjJ = pernaJoelho(dnS), dispJ = yD - pFimD.y;
              if (pjJ != null && dispJ + EPS < pjJ) saida.avisos.push(prob("joelho 90° de esgoto DN " + dnS + " em " + f.ref + ": a descida disponível (" + fcm(dispJ) + " cm) é menor que a perna da peça (" + fcm(pjJ) + " cm) — o ramal não foi baixado; suba o ponto do aparelho ou baixe o ramal", [f.ap.id], { tipo: "ajustar", ids: [f.ap.id] }));
            }
            else if (f.saida === SAIDA_JOELHO && !n.entram.length && pernaJoelho(dnS) == null)
              saida.avisos.push(prob("joelho 90° de esgoto DN " + dnS + " não consta no catálogo dos fabricantes (sem cota): " + f.ref + " ficou na curva longa — pendente (cadastre a peça)", [f.ap.id], { tipo: "ajustar", ids: [f.ap.id] }));
            if (f.peJoelho) tD.pecaFim = "joelho90";
            if (f.uniao) emitirUniaoCubas(f, tD); else trechos.push(tD);
            laje(f.x, f.z, f.y, Y[n.id]);
          }
          else {
            var topoCap = r4(f.peca.hub.yBot + P.folga);
            if (Y[n.id] < topoCap - EPS) trechos.push({ sistema: "esgoto", material: P.material.esgoto, dn: dnS, p1: { x: f.x, y: topoCap, z: f.z }, p2: { x: n.x, y: Y[n.id], z: n.z } });
            laje(f.x, f.z, f.y, Y[n.id]);
          }
        });
        trechos.slice(iniGrupo).forEach(function (t) { W.tubos.push({ a: t.p1, b: t.p2, r: raio(t.dn), sistema: "esgoto", grupo: g.id, ref: "es" }); });
        var dRaiz = arv.destino;
        if (dRaiz.vertical && !dRaiz.existente) {
          var ys = W.entradas[dRaiz.chave] || [Y[arv.raiz]];
          trechos.push({ sistema: "esgoto", material: P.material.esgoto, dn: Math.max.apply(null, arv.arestas.map(function (a) { return a.dn; })),
                         p1: { x: dRaiz.x, y: r4(Math.max.apply(null, ys) + P.margemNo * 2), z: dRaiz.z }, p2: { x: dRaiz.x, y: r4(Math.min.apply(null, ys) - P.margemNo * 2), z: dRaiz.z }, tq: true });
          saida.avisos.push(prob("tubo de queda gerado entre as entradas do ambiente: prolongue até o subcoletor e acima da cobertura (ventilação primária)", [pt3(dRaiz.x, null, dRaiz.z)], { tipo: "modelar", sistema: "esgoto", elemento: "tubo_queda" }));
        }
        saida.justificativa.push("esgoto (" + arv.faixa.nome + "): " + arv.arestas.length + " trechos até " + (dRaiz.id || dRaiz.tipo) + " na cota " + f2(Y[arv.raiz]) + " m" + (arv.cotaControle ? " (cota de controle: entrada de " + (arv.cotaControle.caixa || "caixa") + ", " + fcm(g.piso - Y[arv.raiz]) + " cm abaixo do piso; os ramais já nascem nessa profundidade e sobem em declividade constante, sem degrau perto da caixa)" : "") + "; " +
          uniq(arv.arestas.map(function (a) { return "DN " + a.dn + " a " + f2(a.decl.i) + "%" + (a.decl.tab == null ? " (regra do modelador — tabela pendente)" : ""); })).join(", "));
        /* a ventilação sai DEPOIS da água fria do grupo: a subida desvia do ramal de água (antes ela
           nascia na parede onde o ramal tinha de passar e a água do chuveiro ficava sem caminho) */
        pendVent.push({ g: g, es: es, gi: gi });
      }
      return es;
    }
    /* ⚠ CAIXA DE GORDURA (decisão do RT, 17/10/2026 — ver PARA_GORDURA). A pia vai à caixa de
       gordura do modelo (a mais perto); sem caixa, a opção PROPÕE uma (op "familia" do BimEdit,
       família hid-caixa-gordura) fora da edificação, no lado mais perto, com a rota até ela. Não
       coube → pendência inserirPeca, e a pia fica SEM rota (nunca no ramal do banheiro). */
    function gordura(g, gi) {
      var aps = g.gordura, refs = aps.map(function (a) { return a.id; });
      function deEsgoto(c) { return c.sistema === "esgoto"; }
      var p0 = aps[0].conectores.filter(deEsgoto)[0];
      function subgrupo(dest) {
        var ap2 = aps.map(function (a) { return { id: a.id, aparelho: a.aparelho, grupo: a.grupo, conectores: a.conectores.filter(deEsgoto) }; }), pts = [];
        ap2.forEach(function (a) { a.conectores.forEach(function (c) { pts.push(c); }); });
        return { id: g.id + "-cg", piso: g.piso, destinos: { esgoto: dest, ventilacao: g.destinos.ventilacao }, aparelhos: ap2, pecas: [], _pontos: pts, semEsgoto: {}, gordura: [] };
      }
      /* tentativa que não fecha não deixa rastro (travessias, tubos, entradas, textos) */
      function salvar() { return { cruz: copia(W.cruz), ids: copia(W.idsCruz), nt: trechos.length, nTub: W.tubos.length, nVert: W.verticais.length, ent: copia(W.entradas), nAv: saida.avisos.length, nJ: saida.justificativa.length, nP: saida.pendencias.length, fl: furosLaje, nC: idsPorTipo.contato.length, nV: pendVent.length }; }
      function voltar(m) { W.cruz = m.cruz; W.idsCruz = m.ids; trechos.length = m.nt; W.tubos.length = m.nTub; W.verticais.length = m.nVert; W.entradas = m.ent; saida.avisos.length = m.nAv; saida.justificativa.length = m.nJ; saida.pendencias.length = m.nP; furosLaje = m.fl; idsPorTipo.contato.length = m.nC; pendVent.length = m.nV; }
      function saidaCG(id) { saida.avisos.push(prob("saída da caixa de gordura " + id + ": ligue ao coletor ou à caixa de inspeção (fora do traçado do ambiente)", [id], { tipo: "destino", sistema: "esgoto", de: id })); }
      /* 1) caixa de gordura que já está no modelo */
      var cgs = arr(EN.caixasGordura).filter(function (c) { return c.grupo == null || c.grupo === g.id; })
        .sort(function (a, b) { return d2(a.entrada, p0) - d2(b.entrada, p0) || (a.id < b.id ? -1 : 1); });
      if (cgs.length) {
        /* cotaLivre (18/10/2026): a caixa que o usuário pôs na superfície — a entrada fica na cota que o traçado pede e quem chama
           (js/hidambiente.js) leva a caixa até ela (a caixa é enterrada; o usuário só marca o lugar) */
        var cg = cgs[0], m0 = salvar(), r0 = emitirEsgoto(subgrupo(cg.cotaLivre ? { tipo: "ponto", id: cg.id, conector: { x: cg.entrada.x, y: g.piso, z: cg.entrada.z, dn: cg.entrada.dn }, cotaLivre: true, entradaMax: entrada.entradaMaxCG } : { tipo: "ponto", id: cg.id, conector: cg.entrada }), gi);
        /* ⚠ a caixa existe e esta estratégia não chega nela: a ESTRATÉGIA não serve (antes a opção
           seguia sem a pia e saía a mais barata — o forro da cozinha térrea "ganhava" sem ligar a pia) */
        if (r0.erro) { voltar(m0); return falha("pia → caixa de gordura " + cg.id + ": " + r0.erro, refs.concat([cg.id]), r0.acao || { tipo: "ajustar", ids: [cg.id] }); }
        saida.justificativa.push("caixa de gordura: " + refs.join(", ") + " → " + cg.id + " (já no modelo); pia nunca no ramal do esgoto primário (decisão do RT)");
        saidaCG(cg.id); return null;
      }
      /* 2) propor a caixa */
      var HF = dep("HidFamilias", "./hidfamilias.js"), spec = HF && HF.porId ? HF.porId(FAM_GORDURA) : null, motivo = null, tent = [], erroRota = null;
      if (!spec) motivo = "família de caixa de gordura (" + FAM_GORDURA + ") não carregada";
      else if (!P.terreo) motivo = "o ambiente não está no térreo: a gordura desce por tubo próprio até a caixa no térreo — indique a caixa de gordura no modelo";
      /* 15/12/2026 (pedido do Rogério): o padrão é a caixa de gordura TIGRE da ficha (PVC, com prolongador), não o 1º tipo da lista */
      var tipoCG = spec ? (spec.tipos.filter(function (t) { return /^t-tigre-100019323.*-ficha$/.test(t.id); })[0] || spec.tipos.filter(function (t) { return /^t-tigre-100019323/.test(t.id); })[0] || spec.tipos[0]) : null;
      var base = spec ? { op: "familia", famId: FAM_GORDURA, tipoId: tipoCG.id, x: 0, y: 0, z: 0, rotY: 0, inst: {} } : null;
      var en0 = base ? conectoresFamilia(base).filter(function (c) { return c.id === "entrada"; })[0] : null;
      if (!motivo && !en0) motivo = "a família de caixa de gordura não tem o ponto de entrada";
      var rCx = en0 ? Math.sqrt(en0.x * en0.x + en0.z * en0.z) : 0;
      if (!motivo) {
        if (P.areaTecnica) tent.push({ x: P.areaTecnica.x, z: P.areaTecnica.z });
        else {
          /* fora da edificação = fora da caixa envolvente das paredes e lajes, no lado mais perto da pia */
          var xs = [], zs = [];
          W.O.lista.forEach(function (ob) { if (ob.tipo !== "parede") return; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (q) { xs.push(ob.cx + q[0] * ob.hl * ob.ux - q[1] * ob.hw * ob.uz); zs.push(ob.cz + q[0] * ob.hl * ob.uz + q[1] * ob.hw * ob.ux); }); });
          W.O.lajes.forEach(function (l) { xs.push(l.x0, l.x1); zs.push(l.z0, l.z1); });
          if (!xs.length) motivo = "sem paredes nem lajes nos obstáculos para saber onde fica o lado de fora (informe parametros.areaTecnica)";
          else {
            var X0 = Math.min.apply(null, xs), X1 = Math.max.apply(null, xs), Z0 = Math.min.apply(null, zs), Z1 = Math.max.apply(null, zs), rc = P.recuoCaixaGordura + rCx;
            var cx = Math.max(X0, Math.min(X1, p0.x)), cz = Math.max(Z0, Math.min(Z1, p0.z));
            tent = [{ x: X0 - rc, z: cz }, { x: X1 + rc, z: cz }, { x: cx, z: Z0 - rc }, { x: cx, z: Z1 + rc }]
              .map(function (q, i) { return { x: r4(q.x), z: r4(q.z), i: i }; })
              .filter(function (q) { return !W.O.lista.some(function (ob) { return dentro(ob, q.x, q.z, rCx); }); })
              .sort(function (a, b) { return (Math.abs(a.x - p0.x) + Math.abs(a.z - p0.z)) - (Math.abs(b.x - p0.x) + Math.abs(b.z - p0.z)) || a.i - b.i; });
          }
        }
      }
      for (var k = 0; !motivo && k < tent.length; k++) {
        var op = copia(base); op.id = P.prefixo + chave + "-cg-" + (saida.familias.length + 1); op.x = tent[k].x; op.z = tent[k].z;
        /* a ENTRADA da caixa virada para a pia (4 giros; vale o mais perto) */
        var giros = [0, Math.PI / 2, Math.PI, -Math.PI / 2], melhorG = null;
        giros.forEach(function (rt) { op.rotY = rt; var e1 = conectoresFamilia(op).filter(function (c) { return c.id === "entrada"; })[0]; if (e1 && (!melhorG || d2(e1, p0) < melhorG.d - EPS)) melhorG = { rt: rt, d: d2(e1, p0), e: e1 }; });
        op.rotY = r4(melhorG.rt);
        var en = melhorG.e, dy = en.y - op.y, m1 = salvar();
        var r1 = emitirEsgoto(subgrupo({ tipo: "ponto", id: op.id, conector: { x: en.x, y: g.piso, z: en.z, dn: en.dn }, cotaLivre: true, entradaMax: entrada.entradaMaxCG }), gi);
        if (r1.erro) { voltar(m1); erroRota = r1; continue; }
        /* ⚠ 26/12/2026: a caixa nascia na linha do SIFÃO e o tubo corre no eixo da PAREDE, 5 cm ao lado; o último trecho virava um S de 7 cm na boca da caixa, menor que as duas
           bolsas (peças sobrepostas). Quando o degrau é desse tamanho, a caixa anda até a linha do tubo e a rota é refeita; não deu, fica a primeira */
        var ultCG = trechos.slice(m1.nt).filter(function (t) { return t.sistema === "esgoto" && d2(t.p2, en) < 0.002 && d2(t.p1, t.p2) > 0.005 && d2(t.p1, t.p2) < DEGRAU_CG; })[0];   // hid:ok 2 mm / 5 mm: tolerância de desenho
        if (ultCG && (!P.areaTecnica || P.areaTecnica.auto)) {   /* o lugar que o projetista indicou não anda */
          var guarda = { x: op.x, z: op.z }, vx = Math.cos(op.rotY), vz = -Math.sin(op.rotY), dxG = ultCG.p1.x - en.x, dzG = ultCG.p1.z - en.z, lon = dxG * vx + dzG * vz;
          op.x = r4(op.x + dxG - lon * vx); op.z = r4(op.z + dzG - lon * vz);
          var en2 = conectoresFamilia(op).filter(function (c) { return c.id === "entrada"; })[0]; voltar(m1); m1 = salvar();   /* o voltar devolve o PRÓPRIO retrato: sem tirar outro, a rota nova o suja */
          var r2G = en2 ? emitirEsgoto(subgrupo({ tipo: "ponto", id: op.id, conector: { x: en2.x, y: g.piso, z: en2.z, dn: en2.dn }, cotaLivre: true, entradaMax: entrada.entradaMaxCG }), gi) : { erro: "sem entrada" };
          if (!r2G.erro) { r1 = r2G; en = en2; dy = en.y - op.y; }
          else { voltar(m1); m1 = salvar(); op.x = guarda.x; op.z = guarda.z; r1 = emitirEsgoto(subgrupo({ tipo: "ponto", id: op.id, conector: { x: en.x, y: g.piso, z: en.z, dn: en.dn }, cotaLivre: true, entradaMax: entrada.entradaMaxCG }), gi); if (r1.erro) { voltar(m1); erroRota = r1; continue; } }
        }
        var R = r1.arv.Y[r1.arv.raiz]; op.y = r4(R - dy);
        /* 23/12/2026: a caixa que tem PROLONGADOR fica com a tampa no piso e o corpo desce pelo prolongador. Descer (ou subir) a caixa inteira enterrava a tampa ou a deixava acima do piso. */
        if (op.y < g.piso - EPS) {
          var opP = copia(op), sob = r4(g.piso - op.y); opP.y = g.piso; opP.inst = copia(op.inst || {}); opP.inst.Prolongador = sob;
          var enP = conectoresFamilia(opP).filter(function (c) { return c.id === "entrada"; })[0];
          if (enP && Math.abs(enP.y - R) <= 0.001) { op.y = g.piso; op.inst = opP.inst; }   // hid:ok 1 mm de arredondamento: a boca tem de ficar na ponta do tubo
        }
        saida.familias.push(op);
        saida.justificativa.push("caixa de gordura PROPOSTA " + op.id + " fora da edificação em " + fxz(op.x, op.z) + " (" + spec.nome + "), " + refs.join(", ") + " ligados nela; pia nunca no ramal do esgoto primário (decisão do RT)");
        saida.avisos.push(prob("caixa de gordura proposta " + op.id + ": a entrada ficou na cota " + f2(R) + " m (" + fcm(g.piso - R) + " cm abaixo do piso) — confira a tampa no terreno e a posição na área externa", [op.id, pt3(op.x, R, op.z)], { tipo: "ajustar", ids: [op.id] }));
        saidaCG(op.id); return null;
      }
      /* lugar havia, a ROTA desta estratégia é que não chega: a estratégia não serve */
      if (!motivo && erroRota) return falha("pia → caixa de gordura proposta: " + erroRota.erro, refs, erroRota.acao || { tipo: "inserirPeca", peca: "caixa_gordura", grupo: g.id });
      if (!motivo) motivo = "nenhum lugar fora da edificação livre de obstáculos";
      voltar(salvar());
      saida.pendencias.push(pend0("rota.caixa_gordura", refs.join(", ") + " sem caixa de gordura: " + motivo + " — a pia ficou SEM rota (não vai ao ramal do banheiro)", refs, { tipo: "inserirPeca", peca: "caixa_gordura", grupo: g.id, sugerido: tent[0] ? { x: tent[0].x, z: tent[0].z } : null }));
      return null;
    }
    for (var gi = 0; gi < EN.grupos.length; gi++) {
      var g = EN.grupos[gi], iniGrupo = trechos.length;
      /* -------- esgoto */
      var es = emitirEsgoto(g, gi);
      /* ⚠ TRAÇADO PARCIAL (15/11/2026, Casa 487): só no 2º passe do proporLocal (nenhuma estratégia fechou inteira) — a falha de UM sistema
         vira pendência com o motivo e o resto do ambiente segue. Antes o esgoto sem rota apagava também a água fria: o banheiro do fundo e a
         lavanderia ficavam SEM NENHUM tubo. No 1º passe a falha continua derrubando a estratégia (é ela que escolhe entre parede/piso/forro). */
      if (es.erro) { if (!P.parcial) return es; saida.pendencias.push(pend("rota.parcial.esgoto", "ESGOTO NÃO TRAÇADO (" + g.id + "): " + es.erro + " — a água fria foi traçada; ligue o esgoto à mão ou libere o caminho", arr(es.elementos), es.acao || null)); }   // rota:parcial
      /* -------- pia (e o que o projeto mandar) → CAIXA DE GORDURA */
      if (g.gordura.length) { var eg = gordura(g, gi); if (eg) { if (!P.parcial) return eg; saida.pendencias.push(pend("rota.parcial.gordura", "PIA SEM ESGOTO (" + g.id + "): " + eg.erro + " — o resto do ambiente foi traçado; ligue a pia à caixa de gordura à mão", arr(eg.elementos), eg.acao || null)); } }
      iniGrupo = trechos.length;
      /* -------- água fria */
      var af = rotearAgua(W, g, gi, saida);
      if (af.erro) { if (!P.parcial) return af; saida.pendencias.push(pend("rota.parcial.agua_fria", "ÁGUA FRIA NÃO TRAÇADA (" + g.id + "): " + af.erro + " — o esgoto foi traçado; ligue a água à mão ou libere o caminho", arr(af.elementos), af.acao || null)); }
      if (af.arv) {
        var at = af.arv, cota = at.cota, primeiro = null;
        trechosDaArvore(at).forEach(function (t) {
          var A = at.nos[t.de], Bn = at.nos[t.para];
          var tr = { sistema: "agua_fria", material: P.material.agua_fria, dn: t.dn, p1: { x: A.x, y: cota, z: A.z }, p2: { x: Bn.x, y: cota, z: Bn.z }, raiz: at.nos[t.para].tipo === "raiz" };
          trechos.push(tr);
          if (tr.raiz) primeiro = tr;
        });
        /* AF corre do destino para o ponto: p1 = lado da coluna */
        trechos.slice(iniGrupo).forEach(function (t) { if (t.sistema === "agua_fria" && !t._inv) { var q = t.p1; t.p1 = t.p2; t.p2 = q; t._inv = true; } });
        /* CURVA DE TRANSPOSIÇÃO: a peça em linha no nó do cruzamento — gravada na ponta de chegada (p2) do trecho de montante (BimInst: pecaFim; o nó
           vira a peça e o decidir() a honra se serve — luva trocada pela curva de transposição) */
        var nTransp = 0;
        at.nos.forEach(function (nT) {
          if (!nT.transp) return;
          var tT = trechos.slice(iniGrupo).filter(function (t) { return t.sistema === "agua_fria" && d2(t.p2, nT) < EPS && Math.abs(t.p1.y - t.p2.y) < EPS && d2(t.p1, t.p2) > EPS; })[0];
          if (!tT) return;
          tT.pecaFim = nT.transp.regra.tipo; tT.transposicao = nT.transp.ref; nTransp++;
          if (nT.transp.vertical && nT.transp.lado) tT.transpLado = { x: r4(nT.transp.lado.x), z: r4(nT.transp.lado.z) };   /* o arco passa ATRÁS da subida: o lado (horizontal, perpendicular ao ramal) vai com a peça */
          saida.justificativa.push("água fria: curva de transposição em " + fxz(nT.x, nT.z) + " (cruza " + nT.transp.ref + (nT.transp.vertical ? " — subida/descida vertical —, o arco passa atrás dela, no plano horizontal, a 90°, DN " : " por cima, a 90°, DN ") + nT.transp.regra.dn + "; reta livre de " + f2(nT.transp.regra.A + P.margemNo) + " m de cada lado; " + nT.transp.regra.fonte + ") — no lugar do desvio, que custaria mais conexões");
        });
        at.nos.forEach(function (n) {
          var f = n.folha; if (!f) return;
          if (Math.abs(f.y - cota) > EPS) { trechos.push({ sistema: "agua_fria", material: P.material.agua_fria, dn: f.dn, p1: { x: n.x, y: cota, z: n.z }, p2: { x: f.x, y: f.y, z: f.z }, _inv: true, ap: f.ap.id }); laje(f.x, f.z, f.y, cota); }
          /* ponto de parede: a subida/descida corre embutida; o toco sai perpendicular no ponto */
          if (f.ponta) trechos.push({ sistema: "agua_fria", material: P.material.agua_fria, dn: f.dn, p1: { x: f.x, y: f.y, z: f.z }, p2: { x: f.ponta.x, y: f.ponta.y, z: f.ponta.z }, _inv: true, toco: true, ap: f.ap.id });
        });
        var dA = at.destino;
        var descEnt = null;
        if (!dA.vertical && Math.abs(dA.y - cota) > EPS) trechos.push(descEnt = { sistema: "agua_fria", material: P.material.agua_fria, dn: Math.max.apply(null, at.arestas.map(function (a) { return a.dn; })), p1: { x: dA.x, y: dA.y, z: dA.z }, p2: { x: dA.x, y: cota, z: dA.z }, _inv: true });
        if (dA.vertical && !dA.existente) saida.avisos.push(prob("coluna de água fria " + (dA.id || "") + " não existe no modelo: o ramal sai dela — modele a coluna", [pt3(dA.x, null, dA.z)], { tipo: "modelar", sistema: "agua_fria", elemento: "coluna" }));
        /* ⚠ registro de gaveta no INÍCIO do ramal do ambiente (isola o banheiro sem fechar a coluna) */
        var regT = at.registro && !dA.semRegistro ? trechos.slice(iniGrupo).filter(function (t) { return t.sistema === "agua_fria" && Math.abs(t.p1.y - t.p2.y) < EPS && ptSeg2(at.registro, t.p1, t.p2).d < EPS; })[0] : null;
        if (regT) regT.registro = { x: at.registro.x, y: cota, z: at.registro.z, comprimento: B.ACESSORIO_PADRAO, frente: frenteRegistro(W, g, at.registro, cota) };
        else if (at.registroDescida && descEnt && !dA.semRegistro) {
          /* B3 (R-C9 + R-C4): o registro na descida da entrada, na altura do RG (alturaRamalAF) quando ela cabe na descida; senão o mais
             perto do ramal (logo acima/abaixo do tê do pé), com a folga de nó (margemNo) entre o corpo dele e as conexões */
          var yLo = Math.min(dA.y, cota) + B.ACESSORIO_PADRAO / 2 + P.margemNo, yHi = Math.max(dA.y, cota) - B.ACESSORIO_PADRAO / 2 - P.margemNo;
          var yR = r4(Math.max(yLo, Math.min(yHi, g.piso + num(P.alturaRG, P.alturaRamalAF))));
          regT = descEnt; regT.registro = { x: dA.x, y: yR, z: dA.z, comprimento: B.ACESSORIO_PADRAO, frente: frenteRegistro(W, g, dA, yR) };
        }
        else if (!dA.semRegistro) saida.avisos.push(prob("registro de gaveta do ambiente " + g.id + " não coube no tronco do ramal: ponha à mão", [pt3(dA.x, cota, dA.z)], { tipo: "parametro", campo: "distanciaRegistro", sugerido: r4(B.ACESSORIO_PADRAO / 2 + P.margemNo) }));
        saida.justificativa.push("água fria (" + at.faixa.nome + "): ramal na cota " + f2(cota) + " m a partir de " + (dA.id || dA.tipo) + ", " + at.arestas.length + " trechos, descida/subida a cada ponto; registro de gaveta " + (dA.semRegistro ? "o que já está no ramal mantido" : at.registroDescida ? "na descida da entrada (o pé dela é o tê do ramal)" : "no início do ramal") + "; DN do trecho = maior sub-ramal a jusante (rode o dimensionamento e aplique)");
        trechos.slice(iniGrupo).filter(function (t) { return t.sistema === "agua_fria"; }).forEach(function (t) { W.tubos.push({ a: t.p1, b: t.p2, r: raio(t.dn), sistema: "agua_fria", grupo: g.id, ref: "af" }); });
      }
      pendVent.splice(0).forEach(emitirVent);
    }
    /* -------- ops (trecho → acessório) */
    trechos.forEach(function (t) {
      t.id = novoId(t.sistema);
      var oT = { op: "trecho", id: t.id, sistema: t.sistema, material: t.material, dn: t.dn, p1: { x: r4(t.p1.x), y: r4(t.p1.y), z: r4(t.p1.z) }, p2: { x: r4(t.p2.x), y: r4(t.p2.y), z: r4(t.p2.z) } };
      if (t.pecaFim) oT.pecaFim = t.pecaFim;
      if (t.transpLado) oT.transpLado = t.transpLado;   /* curva de transposição atrás de uma subida: o lado do arco */
      if (t.aplicacao) oT.aplicacao = t.aplicacao;
      /* DESCIDA DE RAMAL NÃO É TUBO DE QUEDA (17/11/2026, prova no projeto real copiado: o auditor (js/hides.js) trata todo trecho de esgoto vertical sem
         aplicacao "ramal" como TUBO DE QUEDA e cobrava "ventilação primária no topo" da descida de 0,26–0,68 m do chuveiro/pia). O roteador nunca monta tubo
         de queda — ele é do projetista/HidPredio —: o trecho vertical de esgoto que sai daqui é descida do ramal (a definição de tubo de queda na seção de definições da NBR 8160:
         tubulação vertical que recebe subcoletor, ramal de esgoto e ramal de descarga de vários níveis); fica marcado "ramal", como já fazia a descida do par de cubas. */
      else if (t.sistema === "esgoto" && Math.abs(t.p1.x - t.p2.x) < 1e-4 && Math.abs(t.p1.z - t.p2.z) < 1e-4 && Math.abs(t.p1.y - t.p2.y) > 1e-4) oT.aplicacao = "ramal";   // hid:ok tolerância de verticalidade (0,1 mm)
      saida.ops.push(oT);
    });
    saida.familias.forEach(function (op) { saida.ops.push(op); });
    trechos.forEach(function (t) {
      if (!t.registro) return;
      var id = P.prefixo + chave + "-rg-" + (acessorios.length + 1);
      acessorios.push(id);
      /* PENDÊNCIAS FINAIS (18/10/2026): o registro do RAMAL do ambiente é EMBUTIDO na parede — base de latão com acabamento
         cromado (a SINAPI do latão com acabamento; o 3D mostra a base + o acabamento), pela regra do BimInst.varianteAuto */
      var BIr = dep("BimInst", "./biminst.js"), tipoRg = BIr && BIr.varianteAuto ? BIr.varianteAuto("registro_gaveta", { sistema: t.sistema, material: t.material, aplicacao: "ramal" }) : "acabamento";
      var opRg = { op: "acessorio", id: id, famId: REGISTRO_FAM, tipoId: tipoRg, trecho: t.id, novoId: t.id + "b", x: t.registro.x, y: t.registro.y, z: t.registro.z, comprimento: t.registro.comprimento };
      /* FRENTE B (19/10/2026, D-01): o volante para DENTRO do ambiente que o registro isola (o eixo do acessório = p1→p2 do trecho) */
      var BIC = dep("BimInstColocar", "./biminstcolocar.js"), gRg = t.registro.frente && BIC && BIC.giroPara ? BIC.giroPara({ x: t.p2.x - t.p1.x, y: t.p2.y - t.p1.y, z: t.p2.z - t.p1.z }, t.registro.frente) : 0;
      if (gRg) opRg.giro = gRg;
      saida.ops.push(opRg);
    });
    /* -------- interferências 3D entre sistemas (água × esgoto/ventilação) */
    for (var i = 0; i < trechos.length; i++) for (var j = i + 1; j < trechos.length; j++) {
      var a = trechos[i], b = trechos[j]; if (a.sistema === b.sistema) continue;
      /* a subida da ventilação NASCE no ramal de esgoto (contato de propósito) */
      if ((a.tipo === "subida" && b.sistema === "esgoto") || (b.tipo === "subida" && a.sistema === "esgoto")) continue;
      /* ⚠ as descidas do MESMO aparelho (esgoto e água do lavatório, 10 cm entre os pontos pela regra do Deca) ficam
         onde a louça manda: o afastamento entre elas não é escolha do traçado — só a colisão física conta (QUALIDADE VISUAL 2) */
      var mesmoAp = a.ap != null && a.ap === b.ap;
      var lim = !mesmoAp && (a.sistema === "agua_fria" || b.sistema === "agua_fria") ? P.afastamento : 0, dd = segSeg3(a.p1, a.p2, b.p1, b.p2) - raio(a.dn) - raio(b.dn);
      /* o ramal baixo que passa por cima do joelho/descida de esgoto do lavatório: a altura dos dois pontos é da louça, como no mesmo aparelho */
      if (lim > 0 && (sobreADescida(a, b) || sobreADescida(b, a))) lim = P.folga;
      if (dd <= EPS) { saida.colisoes.push({ a: a.id, b: b.id }); continue; }   // rota:colisao3d
      if (dd < lim - EPS) saida.interferencias = (saida.interferencias || 0) + 1;
      if (dd < lim - EPS) saida.avisos.push(prob("interferência: " + a.id + " × " + b.id + " a " + fcm(Math.max(0, dd)) + " cm (mínimo " + fcm(lim) + " cm) — confira", [a.id, b.id], { tipo: "ajustar", ids: [a.id, b.id] }));
    }
    /* ⚠ ÁGUA NOVA × ESGOTO QUE FICOU (27/12/2026, lavabo com o esgoto mantido e o ramal na altura do lavatório): o ramal era conferido só contra os tubos desta mesma proposta e passava por
       dentro do tubo de queda da louça que já estava no modelo. Cada batida pesa no custo: a altura (ou a estratégia) sem batida ganha; sem nenhuma limpa, a conferência do fim acusa */
    saida.batidas = 0;
    (function rec(L) { arr(L).forEach(function (op) {
      if (!op) return; if (op.op === "lote") { rec(op.ops); return; }
      if (op.op !== "trecho" || !/^(esgoto|ventilacao|pluvial)$/.test(String(op.sistema)) || !ponto3(op.p1) || !ponto3(op.p2)) return;
      var ma = ponto3(op.p1), mb = ponto3(op.p2), mr = raio(num(op.dn, 0));
      trechos.forEach(function (t) { if (t.sistema === "agua_fria" && segSeg3(t.p1, t.p2, ma, mb) - raio(t.dn) - mr < -BATIDA) saida.batidas++; });
    }); })(entrada.opsModelo);
    /* -------- nenhum tubo DENTRO de uma louça/equipamento (conferência 3D pelo eixo; 2 mm de casca:
       o toco que ENCOSTA no ponto da face não é travessia). Achou → a estratégia não serve. */
    var CASCA = 0.002;   // hid:ok 2 mm de tolerância de encosto na face
    arr(O.familias).forEach(function (v) {
      var pts = []; EN.aparelhos.forEach(function (a) { if (String(a.id) === String(v.id)) a.conectores.forEach(function (c) { pts.push(c.ponta || c); }); });
      trechos.forEach(function (t) {
        /* ⚠ A LIGAÇÃO DO PRÓPRIO APARELHO não "atravessa" a louça dele (ao vivo, 18/10/2026, lavatório de coluna f29): o ponto de
           ligação mora DENTRO do volume (2,3 cm à frente da parede, na placa do respaldo) e a descida/subida na vertical do ponto
           passa pela coluna — a rota PLANEJA ignorando o volume do aparelho de origem (ign[f.ref]) e esta conferência não ignorava:
           toda estratégia caía e o ambiente inteiro saía com 0 tubo. O tubo que NASCE no conector do aparelho (a ponta no ponto)
           e desce/sobe na vertical do ponto, ou sai do volume por um toco curto, é a ligação dele; um tubo do aparelho que
           ATRAVESSA o corpo na horizontal, ou o tubo de OUTRO aparelho, continua travessia. */
        if (t.ap != null && String(t.ap) === String(v.id) && ligacaoDoProprioAparelho(v, t, pts, raio(t.dn), CASCA)) return;
        if (!B.tuboEmVolume(v, t.p1, t.p2, raio(t.dn), pts, CASCA)) return;
        var ptsAp = []; if (t.ap != null && String(t.ap) !== String(v.id)) EN.aparelhos.forEach(function (a) { if (String(a.id) === String(t.ap)) a.conectores.forEach(function (c) { ptsAp.push(c.ponta || c); }); });
        if (tocoNoPontoFixo(t, v, ptsAp)) { saida.avisos.push(prob("a ligação de " + t.ap + " fica atrás de " + v.id + ": confira se dá para apertar o engate, ou afaste as duas peças", [t.ap, v.id], { tipo: "ajustar", ids: [t.ap, v.id] })); return; }
        saida.colisoes.push({ a: t.id, b: v.id, familia: true });   // rota:conferenciaFamilia
      });
    });
    /* -------- CRITÉRIO DE PROJETISTA (js/hidcriterios.js): a estratégia inteira em 3D — vão de porta/janela, verga, pilar, viga,
       parede de quarto, registro, zigue-zague… PROIBIDO → a estratégia sai (r.violacoes, com o porquê e as opções); o resto vira
       custo (metros equivalentes) e a nota da opção. A louça e o afastamento água × esgoto já são do motor (acima). */
    var Hc = HC();
    saida.violacoes = [];
    if (Hc) {
      var apar = EN.aparelhos.map(function (a) { var pts = []; a.conectores.forEach(function (c) { pts.push({ sistema: c.sistema, x: c.x, y: c.y, z: c.z }); if (c.ponta) pts.push({ sistema: c.sistema, x: c.ponta.x, y: c.ponta.y, z: c.ponta.z }); }); return { id: a.id, aparelho: a.aparelho, pontos: pts }; });
      var acs = saida.ops.filter(function (o) { return o.op === "acessorio"; }).map(function (o) { return { id: o.id, acessorio: "registro_gaveta", trecho: o.trecho, centro: { x: o.x, y: o.y, z: o.z } }; });
      var cxs = saida.familias.map(function (o) { return { id: o.id, tipo: "caixa_gordura", x: o.x, y: o.y, z: o.z }; }).concat(arr(EN.caixasGordura).map(function (c) { return { id: c.id, tipo: "caixa_gordura", x: c.entrada.x, y: c.entrada.y, z: c.entrada.z }; }));
      var pcs = []; EN.grupos.forEach(function (g) { arr(g.pecas).forEach(function (k) { pcs.push({ id: k.id, peca: k.peca, x: k.x, y: k.y, z: k.z, r: k.r }); }); });
      var parC = {}; Object.keys(P.criterios || {}).forEach(function (k) { parC[k] = P.criterios[k]; });
      parC.atravessarViga = P.atravessarViga; if (parC.afastamento == null) parC.afastamento = P.afastamento;
      parC.limiteDnEmbutirCintaMm = P.limiteDnCintaMm;
      var Aud = Hc.auditar({ trechos: trechos.map(function (t) { return { id: t.id, sistema: t.sistema, dn: t.dn, material: t.material, p1: t.p1, p2: t.p2, ap: t.ap }; }),
                             acessorios: acs, pecas: pcs, caixas: cxs, aparelhos: apar, obstaculos: entrada.obstaculos || {}, ambientes: (entrada.obstaculos || {}).ambientes, parametros: parC, piso: EN.grupos.length ? EN.grupos[0].piso : null });
      saida.criterios = Aud;
      saida.violacoes = Aud.apontamentos.filter(function (a) { return a.gravidade === "dura" && !CRIT_DO_MOTOR[a.regra]; });   // rota:criterioDura
    }
    saida.trechos = trechos; saida.contatos = idsPorTipo.contato;
    saida.cruz = W.cruz; saida.idsCruz = W.idsCruz; saida.furosLaje = furosLaje;
    saida.comprimento = r4(trechos.reduce(function (s, t) { return s + d3(t.p1, t.p2); }, 0));
    return saida;
  }
  function uniq(l) { var o = []; l.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }

  /* ================================================ SHAFT NO CANTO (cinta: tubo acima do DN-limite)
     Decisão do Rogério (06/11/2026): o tubo vertical com DN > limite_dn_embutir_cinta_mm (padrão 50) NÃO passa dentro da cinta; sobe/desce
     num SHAFT ao lado, no CANTO da parede (o canto mais perto do ponto). Aqui só o CAMINHO e o aviso — nenhum elemento de arquitetura novo
     (o fechamento do shaft é decisão do projeto de arquitetura). O canto é a junção de duas paredes (eixos que se cruzam); o prumo fica
     encostado nas duas faces, fora de qualquer parede/pilar. */
  function shaftNoCanto(obst, pt, dnMm, P) {
    obst = obst || {};
    var g = num(P && P.folga, GEO.folga), r = num(dnMm, 0) / 2000, M = r + g;   // hid:ok DN mm → raio m
    var ws = arr(obst.paredes).map(function (w) { var b = retSeg(w.p1, w.p2, num(w.espessura, 0)); if (b) b.id = w.id; return b; }).filter(Boolean);
    var bloq = ws.slice();
    arr(obst.pilares).forEach(function (c) { var lx = num(c.largura, 0), lz = num(c.profundidade, lx); if (lx > 0 && lz > 0 && isFinite(num(c.x, NaN))) { var b = retCentro(num(c.x, 0), num(c.z, 0), lx, lz, c.rotY); b.id = c.id; bloq.push(b); } });
    var melhor = null;
    for (var i = 0; i < ws.length; i++) for (var j = i + 1; j < ws.length; j++) {
      var a = ws[i], b = ws[j], det = a.ux * b.uz - a.uz * b.ux;
      if (Math.abs(det) < 0.5) continue;   // hid:ok paredes quase paralelas não formam canto (sen 30°)
      var dx = b.cx - a.cx, dz = b.cz - a.cz, s = (dx * b.uz - dz * b.ux) / det, t = (dx * a.uz - dz * a.ux) / det;
      if (Math.abs(s) > a.hl + b.hw + EPS || Math.abs(t) > b.hl + a.hw + EPS) continue;   // o canto tem de estar nas duas paredes (com a espessura da outra)
      var X = { x: a.cx + a.ux * s, z: a.cz + a.uz * s };
      [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (sg) {
        var q = { x: X.x + sg[0] * a.ux * (b.hw + M) + sg[1] * b.ux * (a.hw + M), z: X.z + sg[0] * a.uz * (b.hw + M) + sg[1] * b.uz * (a.hw + M) };
        if (bloq.some(function (o) { return dentro(o, q.x, q.z, M - 0.001); })) return;   // hid:ok 1 mm: o prumo encosta na folga, não conta como dentro
        /* do MESMO lado das duas paredes que o ponto (o cômodo dele): nunca para fora da casa nem para o cômodo vizinho */
        var lado = [a, b].every(function (w) { var lp = local(w, pt.x, pt.z).v, lq = local(w, q.x, q.z).v; return Math.abs(lp) <= w.hw + EPS || lp * lq > 0; });
        if (!lado) return;
        var d = d2(q, pt);
        if (!melhor || d < melhor.dist - EPS) melhor = { x: r4(q.x), z: r4(q.z), canto: { x: r4(X.x), z: r4(X.z) }, paredes: [a.id, b.id], dist: r4(d) };
      });
    }
    return melhor;
  }
  /* desloca para o shaft do canto os verticais com DN > limite que atravessam uma CINTA; o resto das ops fica como veio.
     Devolve { ops, avisos[], pendencias[], deslocados[] }. Ponta LIGADA (outro trecho, ou o ponto do aparelho) ganha um trecho deitado
     com a declividade mínima do DN (esgoto desce no sentido do fluxo, a base do vertical sobe o que o deitado precisa). */
  function shaftsDaCinta(ops, obst, P, pontos) {
    var out = { ops: arr(ops).slice(), avisos: [], pendencias: [], deslocados: [] };
    obst = obst || {};
    var lim = limiteCintaMm(P), cintas = [];
    arr(obst.vigas).forEach(function (v) { if (!v || !v.cinta) return; var b = retSeg(v.p1, v.p2, num(v.largura, 0)); if (!b) return; b.id = v.id; b.y0 = num(v.topo, 0) - num(v.altura, 0); b.y1 = num(v.topo, 0); cintas.push(b); });
    if (!cintas.length) return out;
    var g = num(P && P.folga, GEO.folga), TOLE = 0.01;   // hid:ok 1 cm: ponta de um trecho "toca" a de outro
    var NRM = null; try { NRM = Normas(NN().contexto(), []); } catch (e) { NRM = null; }
    function ligada(op, k) {
      var q = op[k];
      if (op.ap != null && q.y >= Math.max(op.p1.y, op.p2.y) - EPS) return true;   // a ponta de cima da descida do aparelho é o ponto dele
      if (arr(pontos).some(function (pp) { return pp && d3(pp, q) <= TOLE * 2; })) return true;   // o ponto de um aparelho, peça ou caixa já no modelo
      return arr(ops).some(function (o) { return o !== op && o.op === "trecho" && o.p1 && o.p2 && (d3(o.p1, q) <= TOLE || d3(o.p2, q) <= TOLE); }) ||
             arr(ops).some(function (o) { return o.op === "peca" && Math.abs(num(o.x, 1e9) - q.x) <= TOLE && Math.abs(num(o.z, 1e9) - q.z) <= TOLE && Math.abs(num(o.y, 1e9) - q.y) <= TOLE * 5; });   // hid:ok sentinela de coordenada ausente e casas de arredondamento
    }
    var novos = [];
    arr(ops).forEach(function (op, idx) {
      if (!op || op.op !== "trecho" || !op.p1 || !op.p2 || !(num(op.dn, 0) > lim + EPS)) return;
      var dxz = Math.abs(op.p1.x - op.p2.x) + Math.abs(op.p1.z - op.p2.z);
      if (dxz > EPS || Math.abs(op.p1.y - op.p2.y) < EPS) return;   // só o vertical
      var r = num(op.dn, 0) / 2000, y0 = Math.min(op.p1.y, op.p2.y), y1 = Math.max(op.p1.y, op.p2.y);   // hid:ok DN mm → raio m
      var c = cintas.filter(function (b) { return faixaCruza(y0, y1, b.y0, b.y1) && dentro(b, op.p1.x, op.p1.z, r + g); })[0];
      if (!c) return;
      var S = shaftNoCanto(obst, { x: op.p1.x, z: op.p1.z }, op.dn, P);
      if (!S) { out.pendencias.push({ regra: "rota.shaft_cinta", texto: "o tubo " + op.id + " (DN " + op.dn + " > " + lim + " mm) atravessa a cinta " + c.id + " e não achei canto livre para o shaft — decisão do projeto", elementos: [op.id, c.id] }); return; }
      var i = 1.0;   // hid:ok 1 % de reserva se a tabela de declividade não responde
      try { var dd = NRM && NRM.decl ? NRM.decl(num(op.dn, 0), P) : null; if (dd && dd.i > 0) i = dd.i; } catch (e2) {}
      var alto = op.p1.y >= op.p2.y ? "p1" : "p2", baixo = alto === "p1" ? "p2" : "p1";
      var Ea = copia(op[alto]), Eb = copia(op[baixo]);
      function deitado(id, p1, p2) { var n = copia(op); n.id = id; n.p1 = p1; n.p2 = p2; delete n.continua; delete n.tomada; delete n.ap; n.ambParte = "shaft_cinta"; return n; }
      var v = copia(op); v.shaft = true; v.ambParte = "shaft_cinta"; delete v.continua; delete v.tomada;
      v[alto] = { x: S.x, y: Ea.y, z: S.z }; v[baixo] = { x: S.x, y: Eb.y, z: S.z };
      var extra = [], dy = d2(Ea, S) * i / 100;
      if (ligada(op, alto)) {
        v[alto].y = r4(Ea.y - dy);
        var dA = deitado(op.id + "-sh1", { x: Ea.x, y: Ea.y, z: Ea.z }, { x: S.x, y: v[alto].y, z: S.z });
        if (op.continua === alto || op.continua === "ambos") dA.continua = "p1";
        if (op.tomada != null) dA.tomada = op.tomada;
        if (op.ap != null) dA.ap = op.ap;
        extra.push(dA);
      }
      if (ligada(op, baixo)) {
        v[baixo].y = r4(Eb.y + d2(Eb, S) * i / 100);
        var dB = deitado(op.id + "-sh2", { x: S.x, y: v[baixo].y, z: S.z }, { x: Eb.x, y: Eb.y, z: Eb.z });
        if (op.continua === baixo || op.continua === "ambos") dB.continua = "p2";
        extra.push(dB);
      }
      out.ops[idx] = v;
      novos = novos.concat(extra);
      out.deslocados.push(op.id);
      out.avisos.push(prob("shaft no canto (DN " + op.dn + " > " + lim + " mm): o prumo " + op.id + " cruzaria a cinta " + c.id + " e foi para o canto das paredes " + S.paredes.join(" / ") + ", em " + fxz(S.x, S.z) + " — o tubo acima de DN " + lim + " não embute na cinta", [op.id, c.id].concat(S.paredes.filter(function (q) { return q != null; })), null));
    });
    out.ops = out.ops.concat(novos);
    return out;
  }

  /* ================================================ VALIDAÇÃO pelo biminst */
  /* o estado do modelo + as ops da opção, as famílias dos aparelhos (pontos em
     coordenadas do mundo) → BimInst.verificar. É o que a tela também usa para
     mostrar "o que o modelador acharia" antes do clique. */
  function modeloBase(entrada) {
    if (Array.isArray(entrada.opsModelo)) return entrada.opsModelo.slice();
    var ops = [];
    arr(entrada.pecas).forEach(function (k) { ops.push({ op: "peca", id: k.id, peca: k.peca, sistema: k.sistema || "esgoto", x: k.x, y: k.y, z: k.z }); });
    return ops;
  }
  /* os pontos de uma família proposta (op "familia" do BimEdit): avaliados pela própria família */
  function conectoresFamilia(op) {
    var Fm = dep("Familia", "./familia.js"), HF = dep("HidFamilias", "./hidfamilias.js"), spec = HF && HF.porId ? HF.porId(op.famId) : null;
    if (!Fm || !spec) return [];
    var av = null; try { av = Fm.avaliar(spec, op.tipoId, op.inst || {}); } catch (e) { av = null; }
    return av ? BI().conectoresDe(av, { id: op.id, x: op.x, y: op.y, z: op.z, rotY: op.rotY }).map(function (k) { return { id: BI().cidDoPonto(k.id), sistema: k.sistema, dn: k.dn, x: k.x, y: k.y, z: k.z }; }) : [];
  }
  function familias(entrada, opsFam) {
    var fams = [], con = {};
    arr(entrada.aparelhos).forEach(function (a) { fams.push(a.id); con[a.id] = arr(a.conectores); });
    arr(entrada.caixasGordura).forEach(function (cg) { if (cg && cg.id != null && !con[cg.id]) { fams.push(String(cg.id)); con[cg.id] = arr(cg.conectores); } });
    arr(opsFam).forEach(function (op) { if (!con[op.id]) { fams.push(String(op.id)); con[op.id] = conectoresFamilia(op); } });
    var ds = entrada.destinos || {};
    Object.keys(ds).forEach(function (s) { var d = ds[s]; if (d && d.conector) { var id = String(d.id || "destino-" + s); fams.push(id); con[id] = [{ id: "entrada", sistema: s, dn: num(d.conector.dn, 0), x: d.conector.x, y: d.conector.y, z: d.conector.z }]; } });
    arr(entrada.grupos).forEach(function (g) { Object.keys((g && g.destinos) || {}).forEach(function (s) { var d = g.destinos[s]; if (d && d.conector) { var id = String(d.id || "destino-" + s + "-" + g.id); if (!con[id]) { fams.push(id); con[id] = [{ id: "entrada", sistema: s, dn: num(d.conector.dn, 0), x: d.conector.x, y: d.conector.y, z: d.conector.z }]; } } }); });
    return {
      estado: fams.map(function (id) { return { id: id, famId: "hidrota:aparelho", tipoId: "", inst: { id: id, x: 0, y: 0, z: 0, rotY: 0 }, x: 0, y: 0, z: 0, rotY: 0 }; }),
      avaliar: function (famId, tipoId, inst) { var cs = con[inst && inst.id]; return cs ? { conectores: cs.map(function (c) { return { id: c.id, sistema: c.sistema, dn: num(c.dn, 0), x: c.x, y: c.y, z: c.z, nome: c.id }; }) } : null; }
    };
  }
  /* 27/10/2026 (Casa 487, print do Rogério: "o modelador recusou 1 operação(ões): kf78-ch-rp" — sem dizer por quê): a CONDIÇÃO que o
     modelador (BimInst.aplicarOp) não aceitou, em português, para a pessoa saber o que corrigir. O estado é o de ANTES da operação. */
  function motivoRecusa(est, o) {
    if (!o) return "operação vazia";
    var id = o.id, rot = String(o.op || "?");
    if (id != null && (est.trechos[id] || est.pecas[id] || (est.acessorios && est.acessorios[id]))) return "o id " + id + " já existe no modelo (repetido)";
    if (o.op === "acessorio") {
      if (o.trecho == null) return "registro sem o tubo em que ele entra";
      var t = est.trechos[o.trecho];
      if (!t) return "o tubo " + o.trecho + " em que o registro entra não existe (foi apagado ou ainda não foi lançado)";
      if (o.novoId != null && (est.trechos[o.novoId] || est.pecas[o.novoId] || (est.acessorios && est.acessorios[o.novoId]))) return "o id " + o.novoId + " da metade nova do tubo já existe";
      var p1 = t.p1, p2 = t.p2, L = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2) + Math.pow(p2.z - p1.z, 2)), c = num(o.comprimento, 0);
      if (L > 0) {
        var u = { x: (p2.x - p1.x) / L, y: (p2.y - p1.y) / L, z: (p2.z - p1.z) / L }, s = (num(o.x, 0) - p1.x) * u.x + (num(o.y, 0) - p1.y) * u.y + (num(o.z, 0) - p1.z) * u.z;
        var qx = p1.x + u.x * s - num(o.x, 0), qy = p1.y + u.y * s - num(o.y, 0), qz = p1.z + u.z * s - num(o.z, 0);
        if (Math.sqrt(qx * qx + qy * qy + qz * qz) > 0.05) return "o ponto do registro não está no eixo do tubo " + o.trecho;   // hid:ok mesma tolerância do modelador (5 cm)
        if (s - c / 2 < 0.001 || s + c / 2 > L - 0.001) return "o registro (" + Math.round(c * 1000) + " mm) não cabe no tubo " + o.trecho + " (" + Math.round(L * 1000) + " mm): falta tubo de um dos lados";   // hid:ok 1 mm = TOL do modelador
      }
      return "o modelador não aceitou o registro (dados ou material do tubo " + o.trecho + " incompatíveis)";
    }
    if (o.op === "trecho" || o.op === "peca") return "o modelador não aceitou " + (o.op === "peca" ? "a peça" : "o tubo") + " (dado inválido: ponto, DN ou material)";
    return "o modelador não aceitou a operação " + rot;
  }
  function validar(entrada, ops) {
    var B = BI(), est = B.novoEstado(), recusadas = [], motivos = [];
    /* op "familia" é do BimEdit (a caixa de gordura proposta): vira família com os pontos dela */
    var opsFam = arr(ops).filter(function (o) { return o && o.op === "familia"; });
    /* 22/12/2026 (print do Rogério: "o modelador recusou … lig-amb3-el-12"): a operação que JÁ ESTAVA no modelo e o modelador não aceita (eletroduto da iluminação com menos de 5 mm, peça
       velha com dado inválido) não é do traçado: não existe para o cálculo e não derruba a estratégia. Só a operação do PRÓPRIO plano recusa. */
    var recusadasDoModelo = [];
    modeloBase(entrada).forEach(function (o) { if (!B.aplicarOp(est, o)) recusadasDoModelo.push(o && o.id); });
    arr(ops).filter(function (o) { return !(o && o.op === "familia"); }).forEach(function (o) { if (!B.aplicarOp(est, o)) { var m0 = null; try { m0 = motivoRecusa(est, o); } catch (eM) { m0 = null; } recusadas.push(o.id); motivos.push(m0); } });
    opsFam.forEach(function (o) { if (!conectoresFamilia(o).length) { recusadas.push(o.id); motivos.push("a família " + o.famId + " não tem ponto de ligação reconhecido"); } });
    var F = familias(entrada, opsFam), estado = { instalacoes: B.fechar(est), familias: F.estado };
    return { recusadas: recusadas, recusadasDoModelo: recusadasDoModelo, motivos: motivos, verificacao: B.verificar(estado, F.avaliar), estado: estado, avaliarFam: F.avaliar };
  }

  /* ===================================================== PROPOR */
  /* ⚠ ORIGEM LOCAL: a busca roda com a obra transladada para o destino (0; 0) e o
     resultado volta ao mundo no fim. Com coordenadas do mundo (x = 40,37), empates de
     custo e nós no limite exato de uma folga decidiam por erro de ponto flutuante — a
     mesma cena deslocada dava outra rota, e no modelo da tela dava ZERO opções. */
  function origemDe(e) {
    var ds = (e && e.destinos) || {}, ordem = ["esgoto", "agua_fria", "ventilacao"];
    for (var i = 0; i < ordem.length; i++) { var d = normDestino(ds[ordem[i]], ordem[i]); if (d) return { x: d.x, z: d.z }; }
    var a = arr(e && e.aparelhos)[0], c = a ? arr(a.conectores)[0] : null;
    return c && isFinite(num(c.x, NaN)) && isFinite(num(c.z, NaN)) ? { x: r4(num(c.x, 0)), z: r4(num(c.z, 0)) } : { x: 0, z: 0 };
  }
  /* desloca em planta tudo o que tem coordenada: entrada (para) e resultado (volta) */
  function moverPt(p, dx, dz) { if (p && typeof p === "object") { if (isFinite(num(p.x, NaN))) p.x = r4(num(p.x, 0) + dx); if (isFinite(num(p.z, NaN))) p.z = r4(num(p.z, 0) + dz); } return p; }
  function moverEntrada(e, dx, dz) {
    e = copia(e);
    arr(e.aparelhos).forEach(function (a) { arr(a && a.conectores).forEach(function (c) { moverPt(c, dx, dz); }); });
    arr(e.pecas).forEach(function (k) { moverPt(k, dx, dz); });
    arr(e.reservaAQ).forEach(function (q) { moverPt(q, dx, dz); });
    arr(e.caixasGordura).forEach(function (cg) { arr(cg && cg.conectores).forEach(function (c) { moverPt(c, dx, dz); }); });
    if (e.parametros && e.parametros.areaTecnica) moverPt(e.parametros.areaTecnica, dx, dz);
    function dests(ds) { Object.keys(ds || {}).forEach(function (k) { var d = ds[k]; if (d) { moverPt(d, dx, dz); if (d.conector) moverPt(d.conector, dx, dz); } }); }
    dests(e.destinos); arr(e.grupos).forEach(function (g) { if (g) dests(g.destinos); });
    var o = e.obstaculos || {};
    ["paredes", "aberturas", "vigas"].forEach(function (k) { arr(o[k]).forEach(function (w) { if (w) { moverPt(w.p1, dx, dz); moverPt(w.p2, dx, dz); } }); });
    arr(o.pilares).forEach(function (c) { moverPt(c, dx, dz); });
    arr(o.familias).forEach(function (v) { if (v) { if (isFinite(num(v.cx, NaN))) v.cx = r4(num(v.cx, 0) + dx); if (isFinite(num(v.cz, NaN))) v.cz = r4(num(v.cz, 0) + dz); } });
    /* critério de projetista: cômodos, divisa do lote, a dobradiça da porta, passantes/shafts */
    arr(o.ambientes).forEach(function (a) { arr(a && a.contorno).forEach(function (q) { moverPt(q, dx, dz); }); });
    arr(o.divisas).forEach(function (dv) { arr(dv && dv.contorno).forEach(function (q) { moverPt(q, dx, dz); }); });
    arr(o.aberturas).forEach(function (a) { if (a && a.dobradica) moverPt(a.dobradica, dx, dz); });
    function caixaXZ(q) { if (!q) return; ["x0", "x1"].forEach(function (k) { if (isFinite(num(q[k], NaN))) q[k] = r4(num(q[k], 0) + dx); }); ["z0", "z1"].forEach(function (k) { if (isFinite(num(q[k], NaN))) q[k] = r4(num(q[k], 0) + dz); }); }
    /* o telhado: o plano y = a + bx·x + bz·z segue a translação (a' = a − bx·dx − bz·dz) e o polígono vai junto */
    arr(o.telhados).forEach(function (t) { arr(t && t.planos).forEach(function (pl) { pl.a = r4(num(pl.a, 0) - num(pl.bx, 0) * dx - num(pl.bz, 0) * dz); arr(pl.poligonos).forEach(function (pg) { arr(pg).forEach(function (q) { moverPt(q, dx, dz); }); }); }); });
    arr(o.shafts).forEach(caixaXZ); arr(o.lajes).forEach(function (l) { arr(l && l.passantes).forEach(caixaXZ); });
    arr(o.lajes).forEach(function (l) { if (!l) return; ["x0", "x1"].forEach(function (k) { if (isFinite(num(l[k], NaN))) l[k] = r4(num(l[k], 0) + dx); }); ["z0", "z1"].forEach(function (k) { if (isFinite(num(l[k], NaN))) l[k] = r4(num(l[k], 0) + dz); }); });
    arr(e.opsModelo).forEach(function (op) { if (!op) return; if (op.p1 || op.p2) { moverPt(op.p1, dx, dz); moverPt(op.p2, dx, dz); } else moverPt(op, dx, dz); });
    return e;
  }
  function moverResultado(r, dx, dz) {
    function els(l) { arr(l).forEach(function (x) { if (x && typeof x === "object") moverPt(x, dx, dz); }); }
    function probs(l) { arr(l).forEach(function (p) { if (p) els(p.elementos); }); }
    r.opcoes.forEach(function (o) {
      o.ops.forEach(function (op) { if (op.op === "trecho") { moverPt(op.p1, dx, dz); moverPt(op.p2, dx, dz); } else moverPt(op, dx, dz); });
      probs(o.problemas); probs(o.pendencias);
    });
    probs(r.descartadas); probs(r.pendencias);
    return r;
  }
  function propor(entrada) {
    entrada = entrada || {};
    var O0 = origemDe(entrada);   // rota:origem
    if (!(O0.x || O0.z)) return proporLocal(entrada);
    ORIG = O0;
    try { return moverResultado(proporLocal(moverEntrada(entrada, -O0.x, -O0.z)), O0.x, O0.z); } finally { ORIG = { x: 0, z: 0 }; }
  }
  function proporLocal(entrada) {
    var pend = [], P0 = parametros(entrada), P = P0, ctx = NN().contexto(), NRM = Normas(ctx, pend);
    var EN = normEntrada(entrada, P, pend), opcoes = [], descartadas = [];
    if (P.gorduraRecusada.length) pend.push(pend0("rota.gordura_recusada", "paraCaixaGordura pediu " + P.gorduraRecusada.join(", ") + ": o tanque e a máquina de lavar roupa nunca deságuam na caixa de gordura nem a montante dela (regra de projeto) — seguem pelo ramal do esgoto e caem na caixa de inspeção depois da caixa de gordura", [], null));
    var base = validar(entrada, []), textosBase = {};
    base.verificacao.itens.forEach(function (i) { textosBase[i.texto] = (textosBase[i.texto] || 0) + 1; });
    var nConBase = base.verificacao.rede.conexoes.length;
    function descarte(chave, r) {
      return { estrategia: chave, nome: estDe(chave, P).nome, motivo: r.erro, texto: r.erro, elementos: arr(r.elementos), acao: r.acao || null };
    }
    /* ⚠ RAMAL BAIXO (27/12/2026, prancha do banheiro do Rogério: "monte de joelho"). O ramal embutido só existia na altura do registro (1,80 m): o chuveiro, com o registro de
       pressão a 1,30 m, tinha de descer do ramal e subir de novo (o U com 3 joelhos), e cada louça ganhava uma descida longa. Quem instala corre o ramal na altura do lavatório:
       o lavatório e a máquina ligam direto, a bacia desce um palmo e o chuveiro sobe reto pelo registro. A estratégia "parede" passa a testar as DUAS alturas e fica a de menor
       custo (tubo + conexões); a alta continua valendo onde a baixa não passa (porta, armário, janela até o chão). */
    var degrauNaAlta = false;
    function alturaBaixa() {
      if (entrada.parametros && entrada.parametros.ramalBaixo === false) return null;
      var c = {}, tem = [], todas = [];
      EN.aparelhos.forEach(function (a) { a.conectores.forEach(function (k) { if (k.sistema !== "agua_fria") return; var g = EN.grupos.filter(function (q) { return String(q.id) === String(a.grupo); })[0], h = r4(k.y - num(g && g.piso, 0)); todas.push(h); if (h < RAMAL_BAIXO.min - EPS || h > RAMAL_BAIXO.max + EPS) return; if (!c[h]) { c[h] = 0; tem.push(h); } c[h]++; }); });
      tem.sort(function (a, b) { return c[b] - c[a] || Math.abs(a - RAMAL_BAIXO.usual) - Math.abs(b - RAMAL_BAIXO.usual); });
      var h0 = tem.length ? tem[0] : RAMAL_BAIXO.usual;
      /* ⚠ O DEGRAU QUE NÃO CABE (27/12/2026, área gourmet: pia a 1,10 m e torneira do tanque a 1,15 m). Com o ramal na altura de uma, a outra ficava num toco de 5 cm, menor que as
         duas bolsas. O ramal desce até a primeira altura em que toda torneira fica nele ou longe o bastante para as duas conexões. */
      function cabe(h) { return todas.every(function (q) { var d = Math.abs(q - h); return d < EPS * 10 || d > RAMAL_BAIXO.degrau - EPS; }); }   // hid:ok mesma altura
      degrauNaAlta = !cabe(P0.alturaRamalAF);
      if (!cabe(h0)) for (var kH = 1, hN; (hN = r4(h0 - 0.05 * kH)) >= RAMAL_BAIXO.min - EPS; kH++) if (cabe(hN)) { h0 = hN; break; }   // hid:ok passo de 5 cm
      return h0 < P0.alturaRamalAF - P0.margemNo * 2 ? h0 : null;
    }
    function tentar(chave) {
      if (chave !== "forro" || P0.parcial || (entrada.parametros && entrada.parametros.aguaNaParede === false)) return tentarAlturas(chave);
      /* o esgoto no forro de baixo com a água na parede; a água no forro só se por ali ela não passar */
      var nF = opcoes.length, nDf = descartadas.length;
      P0.aguaNaParede = true; try { tentarAlturas(chave); } finally { delete P0.aguaNaParede; P = P0; }
      if (opcoes.length > nF) return;
      descartadas.length = nDf; tentarAlturas(chave);
    }
    function tentarAlturas(chave) {
      var hb = (chave === "parede" || P0.aguaNaParede) && !P0.parcial ? alturaBaixa() : null, nO = opcoes.length, nD = descartadas.length;
      P0.alturaRG = P0.alturaRamalAF; P = P0; tentarUma(chave);
      /* ⚠ A ÁGUA NÃO ACHOU CAMINHO (27/12/2026, test-hid-rota A3 e test-hid-rota-parcial): pelo contrapiso a água e o esgoto dividem a mesma faixa, e a ordem de menor custo do esgoto podia
         fechar a passagem do chuveiro; a estratégia inteira sumia da lista. Refaz com a ordem de sempre dos aparelhos */
      if (opcoes.length === nO && descartadas.slice(nD).some(function (q) { return /^água fria/.test(String(q.motivo || "")); })) {
        var antesD = descartadas.slice(nD); descartadas.length = nD; P = copia(P0); P.ordemFixa = true;
        try { tentarUma(chave); } finally { P = P0; }
        if (opcoes.length === nO) { descartadas.length = nD; antesD.forEach(function (q) { descartadas.push(q); }); }
      }
      if (hb == null) return;
      var alta = opcoes.slice(nO)[0], quedas = descartadas.slice(nD); opcoes.length = nO; descartadas.length = nD;
      P = copia(P0); P.alturaRamalAF = hb; P.eixoRamalAF = true;
      try { tentarUma(chave); } finally { P = P0; }
      var baixa = opcoes.slice(nO)[0]; opcoes.length = nO; if (baixa) descartadas.length = nD;
      if (baixa && (!alta || degrauNaAlta || baixa.custo < alta.custo - EPS)) { if (alta) baixa.justificativa.push("ramal baixo, a " + f2(hb) + " m do piso: " + baixa.conexoes + " conexões contra " + alta.conexoes + " com o ramal a " + f2(P0.alturaRamalAF) + " m"); opcoes.push(baixa); }
      else if (alta) { descartadas.length = nD; opcoes.push(alta); }
      else { descartadas.length = nD; quedas.forEach(function (q) { descartadas.push(q); }); }
    }
    function tentarUma(chave) {
      var O = normObstaculos(entrada.obstaculos, P);
      var EN2 = { aparelhos: copia(EN.aparelhos), pecas: copia(EN.pecas), grupos: copia(EN.grupos), caixasGordura: copia(EN.caixasGordura) };
      var r = estrategia(chave, entrada, EN2, P, O, NRM);
      if (r.erro) {
        /* ⚠ viga no caminho: a viga é PROIBIDA por padrão (furo é decisão do estrutural).
           Se a estratégia fecha furando, o descarte diz QUAL viga e a ação que libera —
           a pessoa decide com o estrutural, o traçado não decide por ela */
        var d = descarte(chave, r);
        if (!P.atravessarViga && arr((entrada.obstaculos || {}).vigas).length) {
          var P2 = copia(P); P2.atravessarViga = true;
          var r2 = estrategia(chave, entrada, { aparelhos: copia(EN.aparelhos), pecas: copia(EN.pecas), grupos: copia(EN.grupos), caixasGordura: copia(EN.caixasGordura) }, P2, normObstaculos(entrada.obstaculos, P2), NRM);
          /* ⚠ só oferece o furo se, furando, nada mais fica proibido (o furo fora da zona da NBR 6118 também é proibido) */
          var vigas = !r2.erro && !arr(r2.violacoes).length && r2.idsCruz && r2.idsCruz.viga ? r2.idsCruz.viga : [];
          if (vigas.length) {
            d.texto = d.motivo = r.erro + " — fecha se furar a viga " + vigas.join(", ") + " (com o aval do estrutural)";
            d.elementos = vigas.slice(); d.acao = { tipo: "permitirFuroViga", ids: vigas.slice(), parametros: { atravessarViga: true } };
          }
        }
        descartadas.push(d); return;
      }
      /* ⚠ tubo dentro de tubo (água × esgoto) não vira opção "aplicável com aviso": descarta, com os ids */
      if (r.colisoes.length) {
        var ids0 = uniq([].concat.apply([], r.colisoes.map(function (c) { return [c.a, c.b]; }))), soFam = r.colisoes.every(function (c) { return c.familia; });
        descartadas.push(descarte(chave, falha((soFam ? "tubo atravessando louça/equipamento (" : "colisão física entre tubos de sistemas diferentes (") + r.colisoes.map(function (c) { return c.a + " × " + c.b; }).join("; ") + ")", ids0,
          soFam ? { tipo: "ajustar", ids: ids0.slice() } : { tipo: "parametro", campo: "afastamento", sugerido: r4(P.afastamento * 2) }))); return;
      }
      /* ⚠ CRITÉRIO DE PROJETISTA: o que um projetista não aceita (tubo no vão/verga da janela, pilar, viga sem aval…) não vira
         opção "aplicável com aviso" — sai com o motivo, a regra e o que fazer; sem nenhuma estratégia limpa, o sistema NÃO inventa */
      if (r.violacoes && r.violacoes.length) {
        var v0 = r.violacoes[0], idsV = uniq([].concat.apply([], r.violacoes.map(function (a) { return a.ids; })).concat(r.violacoes.map(function (a) { return a.obstaculo; }).filter(Boolean)));
        var dV = descarte(chave, falha("critério de projetista — " + r.violacoes.slice(0, 2).map(function (a) { return a.titulo + ": " + a.texto; }).join(" · ") + (r.violacoes.length > 2 ? " (+" + (r.violacoes.length - 2) + ")" : ""), idsV,
          { tipo: "criterio", regra: v0.regra, ids: idsV.slice(), texto: v0.corrigir && v0.corrigir.texto, opcoes: OPCOES_CRIT[v0.regra.split(".")[0]] || OPCOES_CRIT.outro }));
        dV.criterios = r.violacoes; descartadas.push(dV); return;
      }
      /* CINTA (decisão do Rogério, 06/11/2026): o vertical com DN acima do limite que cruzaria a cinta vai para o SHAFT no canto, com aviso */
      var ptsLig = []; arr(entrada.aparelhos).forEach(function (a) { arr(a.conectores).forEach(function (c) { ptsLig.push({ x: num(c.x, 0), y: num(c.y, 0), z: num(c.z, 0) }); if (c.ponta) ptsLig.push({ x: num(c.ponta.x, 0), y: num(c.ponta.y, 0), z: num(c.ponta.z, 0) }); }); });
      arr(entrada.pecas).forEach(function (k) { ptsLig.push({ x: num(k.x, 0), y: num(k.y, 0), z: num(k.z, 0) }); });
      arr(entrada.caixasGordura).forEach(function (cg) { arr(cg.conectores).forEach(function (c) { ptsLig.push({ x: num(c.x, 0), y: num(c.y, 0), z: num(c.z, 0) }); }); });
      var shC = shaftsDaCinta(r.ops, entrada.obstaculos, P, ptsLig);
      if (shC.deslocados.length) r.ops = shC.ops;
      shC.pendencias.forEach(function (pe) { r.pendencias.push(pend0(pe.regra, pe.texto, pe.elementos, null)); });
      var V = validar(entrada, r.ops), avisos = r.avisos.slice().concat(shC.avisos), vistos = {};
      if (V.recusadas.length) { descartadas.push(descarte(chave, falha("o modelador recusou " + V.recusadas.length + " operação(ões): " + V.recusadas.map(function (idR, iR) { return idR + (V.motivos[iR] ? " (" + V.motivos[iR] + ")" : ""); }).join("; "), V.recusadas, { tipo: "ajustar", ids: V.recusadas.slice() }))); return; }
      /* 27/10/2026 (Casa 487, pedido do Rogério): NADA SOBRE O TELHADO — o tubo horizontal (água, esgoto, ventilação) fica abaixo da face de baixo da
         cobertura; a estratégia que passa por cima da telha (ou a atravessa) sai com o porquê. O terminal da ventilação (vertical) é o que atravessa. */
      var telObs = arr(entrada.obstaculos && entrada.obstaculos.telhados), sobreTel = [];
      if (telObs.length) arr(r.ops).forEach(function (op) {
        if (!op || op.op !== "trecho" || !op.p1 || !op.p2) return;
        var st = tuboSobreTelhado(telObs, op.p1, op.p2, num(op.dn, 0) / 2000, 0);   // hid:ok DN em mm → raio em m
        if (st) sobreTel.push({ id: String(op.id), telhado: st.id, onde: st.onde, y: st.y });
      });
      if (sobreTel.length) { descartadas.push(descarte(chave, falha("tubo sobre o telhado — " + sobreTel.slice(0, 2).map(function (s) { return s.id + " passa a " + f2(s.onde.y) + " m onde a face de baixo do telhado " + s.telhado + " está a " + f2(s.y) + " m"; }).join(" · ") + (sobreTel.length > 2 ? " (+" + (sobreTel.length - 2) + ")" : "") + ". A horizontal corre abaixo da cobertura (sobre a laje, ou no entreforro) e desce embutida na parede", sobreTel.map(function (s) { return s.id; }), { tipo: "ajustar", ids: sobreTel.map(function (s) { return s.id; }) }))); return; }
      V.verificacao.itens.forEach(function (it) {
        if (textosBase[it.texto] && (vistos[it.texto] = (vistos[it.texto] || 0) + 1) <= textosBase[it.texto]) return;
        var onde = it.x == null ? [] : [pt3(it.x, it.y, it.z)];
        var contato = it.tipo === "ponta" && r.contatos.some(function (c) { return Math.abs(c.x - it.x) < CASAS_MIN * CASAS_MIN_F && Math.abs(c.z - it.z) < CASAS_MIN * CASAS_MIN_F; });
        if (contato) { avisos.push(prob("ligação da ventilação no ramal de esgoto em " + fxz(it.x, it.z) + ": o modelador não liga sistemas diferentes (aparece como ponta solta) — é a junção de ventilação", arr(it.ids).concat(onde), { tipo: "orcarAParte", item: "junção 45° esgoto × ventilação", ids: arr(it.ids).slice() })); return; }
        avisos.push(prob("[" + it.rotuloTipo + "] " + it.texto, arr(it.ids).concat(onde), arr(it.ids).length ? { tipo: "ajustar", ids: arr(it.ids).slice() } : null));
      });
      var nCon = V.verificacao.rede.conexoes.length - nConBase;
      var pz = P.pesos, cCrit = r.criterios ? r.criterios.custoMotor : 0, custo = r.comprimento + pz.conexao * nCon + pz.parede * r.cruz.parede + pz.laje * r.furosLaje + pz.viga * r.cruz.viga + pz.interferencia * r.interferencias + pz.criterio * cCrit + CUSTO_BATIDA * num(r.batidas, 0);
      var just = [estDe(chave, P).nome + ": " + estDe(chave, P).texto + "."].concat(r.justificativa);
      just.push("custo " + f2(custo) + " m equivalentes = " + f2(r.comprimento) + " m de tubo + " + nCon + " conexões × " + f2(pz.conexao) +
                (r.cruz.parede ? " + " + r.cruz.parede + " travessias de parede × " + f2(pz.parede) : "") + (r.furosLaje ? " + " + r.furosLaje + " furos de laje × " + f2(pz.laje) : "") +
                (r.cruz.viga ? " + " + r.cruz.viga + " furos de viga × " + f2(pz.viga) : "") + (r.interferencias ? " + " + r.interferencias + " interferências × " + f2(pz.interferencia) : "") + (r.batidas ? " + " + r.batidas + " cruzamentos com tubo que já está no modelo × " + f2(CUSTO_BATIDA) : "") +
                (cCrit ? " + " + f2(cCrit) + " m de critério de projetista × " + f2(pz.criterio) : ""));
      if (r.criterios) just.push(HC().resumo(r.criterios) + (r.criterios.apontamentos.length ? " " + uniq(r.criterios.apontamentos.map(function (a) { return a.titulo; })).join("; ") + "." : ""));
      if (P.assumidos.length) just.push("assumido (informe o do projeto): " + P.assumidos.filter(function (k) { return ROTULO_GEO[k]; }).map(function (k) { return ROTULO_GEO[k] + " " + f2(P[k]) + (k === "maxEstados" ? "" : " m"); }).join("; "));
      /* avisos = os TEXTOS (a tela de hoje lê strings); problemas = os mesmos, na mesma ordem,
         com elementos e ação — a tela passa a ler estes quando ligar o "Corrigir" */
      opcoes.push({ estrategia: chave, nome: estDe(chave, P).nome, ops: r.ops, comprimento: r.comprimento, conexoes: nCon,
                    travessias: { parede: r.cruz.parede, laje: r.furosLaje, viga: r.cruz.viga }, elementosTravessia: copia(r.idsCruz || {}),
                    custo: r4(custo), justificativa: just, avisos: avisos.map(function (a) { return a.texto; }), problemas: avisos, pendencias: r.pendencias,
                    criterios: r.criterios ? { nota: r.criterios.nota, conceito: r.criterios.conceito, contagem: r.criterios.contagem, custo: r.criterios.custoMotor, apontamentos: r.criterios.apontamentos } : null });
      if (P.parcial) { var op0 = opcoes[opcoes.length - 1]; op0.parcial = true; var tP = "TRAÇADO PARCIAL: nenhuma estratégia fechou o ambiente inteiro — saiu o que tem caminho; o que falhou está nas pendências"; op0.avisos.unshift(tP); op0.problemas.unshift(prob(tP, [], null)); }
    }
    if (EN.aparelhos.length) { if (P.rapido) P.estrategias.some(function (ch) { tentar(ch); return opcoes.length > 0; }); else P.estrategias.forEach(tentar); }
    /* rota:parcial — nenhuma estratégia fechou inteira: o 2º passe traça o que tem caminho (a falha de um sistema não apaga o outro) */
    if (!opcoes.length && EN.aparelhos.length && P.tracadoParcial) { P.parcial = true; P.estrategias.forEach(tentar); P.parcial = false; }
    /* ⚠ ordem = custo (empate: a ordem das estratégias) — a 1ª nunca é pior */
    opcoes.sort(function (a, b) { return a.custo - b.custo || ORDEM.indexOf(a.estrategia) - ORDEM.indexOf(b.estrategia); });   // rota:ordem
    opcoes = opcoes.slice(0, ORDEM.length);
    var menor = opcoes.length ? opcoes[0].custo : 0;
    opcoes.forEach(function (o, i) { o.ordem = i + 1; o.custoRelativo = menor > 0 ? Math.round(o.custo / menor * 100) / 100 : 1; });
    /* pendência de tabela: a solução é carregar a tabela (a tela abre a fonte da norma pela chave) */
    var pendTudo = pend.concat(ctx.pendencias().map(function (p) { var q = pend0(p.chave, p.motivo, [], { tipo: "tabela", chave: p.chave }); q.usadoEm = p.usadoEm; return q; }));
    opcoes.forEach(function (o) { o.pendencias.forEach(function (p) { if (!pendTudo.some(function (q) { return q.chave === p.chave && q.motivo === p.motivo; })) pendTudo.push(p); }); });
    descartadas.forEach(function (d) { pendTudo.push(pend0("rota.estrategia." + d.estrategia, d.nome + " descartada: " + d.motivo, d.elementos, d.acao)); });
    if (!opcoes.length && EN.aparelhos.length) pendTudo.push(pend0("rota.sem_opcao", "nenhuma estratégia fechou: veja os motivos em descartadas", [], descartadas.filter(function (d) { return d.acao; }).map(function (d) { return d.acao; })[0] || null));
    return { versao: 1, fixture: !!ctx.fixture, opcoes: opcoes, descartadas: descartadas, pendencias: pendTudo, normas: ctx.normas() };
  }
  var CASAS_MIN_F = 10;   // hid:ok tolerância de 1 cm para casar a ponta solta com o contato da ventilação

  /* ===================================================== ADAPTADORES DO BIM */
  /* obstáculos a partir do estado do BimEdit (caixas parede/laje/viga/pilar e
     os vãos das famílias hospedadas). Parede CURVA entra pela corda (v1). */
  /* a face de baixo do telhado (a menor, se há águas sobrepostas) no ponto (x, z) de planta: { y, id } ou null fora de qualquer telhado */
  function pontoNoPoligono(x, z, pg) {
    var dentro = false;
    for (var i = 0, j = pg.length - 1; i < pg.length; j = i++) {
      var a = pg[i], b = pg[j];
      if (((a.z > z) !== (b.z > z)) && (x < (b.x - a.x) * (z - a.z) / (b.z - a.z) + a.x)) dentro = !dentro;
    }
    return dentro;
  }
  function telhadoAbaixoDe(telhados, x, z) {
    var melhor = null;
    arr(telhados).forEach(function (t) {
      arr(t && t.planos).forEach(function (pl) {
        if (!arr(pl.poligonos).some(function (pg) { return pontoNoPoligono(x, z, pg); })) return;
        var y = num(pl.a, 0) + num(pl.bx, 0) * x + num(pl.bz, 0) * z;
        if (!melhor || y < melhor.y) melhor = { y: r4(y), id: String(t.id), topo: r4(y + num(t.esp, 0)) };
      });
    });
    return melhor;
  }
  /* o tubo horizontal (a, b) de raio r fica ACIMA da face de baixo do telhado (menos a folga) em algum ponto do caminho? → { id, y, onde } ou null.
     O trecho VERTICAL (|dy| > 90 % do comprimento: o terminal da ventilação, a coluna) não conta — é o que atravessa o telhado. A amostra é a
     cada passo (a face do telhado é plana por água; o passo cobre a quebra na cumeeira e no polígono). */
  var PASSO_TELHADO = 0.1;   // hid:ok passo da amostra do tubo contra o telhado (m): menor que um nó de conexão
  function tuboSobreTelhado(telhados, a, b, r, folga) {
    if (!arr(telhados).length) return null;
    var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, L = Math.sqrt(dx * dx + dy * dy + dz * dz);
    if (!(L > 0) || Math.abs(dy) > 0.9 * L) return null;   // hid:ok 90 %: acima disto o trecho é vertical
    var n = Math.max(1, Math.ceil(L / PASSO_TELHADO)), achado = null;
    for (var i = 0; i <= n && !achado; i++) {
      var t = i / n, x = a.x + dx * t, y = a.y + dy * t, z = a.z + dz * t, tel = telhadoAbaixoDe(telhados, x, z);
      if (tel && y + num(r, 0) > tel.y - num(folga, 0) + EPS) achado = { id: tel.id, y: tel.y, onde: { x: r4(x), y: r4(y), z: r4(z) } };
    }
    return achado;
  }
  /* B2b (06/11/2026, Casa 487): o elemento DEMOLIDO (faseDemolida, que não seja "Nenhum") não existe no estado final que o traçado projeta. Antes as
     14 paredes "D-" da reforma (demolidas na Construção nova) seguiam como obstáculo e como parede que hospeda tubo: a ventilação do banho da suíte
     subia DENTRO da parede D-DEPF-C, que vira a viga VS; o hidpluvial e o hidgasrede já as tiravam */
  function demolida(c) { return !!(c && c.faseDemolida && String(c.faseDemolida) !== "Nenhum"); }
  function obstaculosDoBim(estado, avaliarFam, opc) {
    var out = { paredes: [], aberturas: [], vigas: [], pilares: [], lajes: [], familias: [], ambientes: [], divisas: [], telhados: [], baldrames: [] }, porId = {}, famPorId = {};
    /* BALDRAME (20/12/2026, decisão do Rogério: "passagem sob parede pode liberar quando tiver baldrame"): a viga de fundação sob a parede.
       Vem da fundação tipo baldrame (js/bimfundacao.js: x,z → x1,z1, largura) e da viga marcada como baldrame (função/nome/marca "baldrame" ou VB).
       Só dados: quem usa é a conferência das pernas (js/hidligar.js bate45). */
    arr(estado && estado.fundacoes).forEach(function (f) {
      if (!f || f.tipoFundacao !== "baldrame" || f.ok === false || demolida(f)) return;
      var x0 = Number(f.x), z0 = Number(f.z), x1 = Number(f.x1), z1 = Number(f.z1);
      if (!isFinite(x0) || !isFinite(z0) || !isFinite(x1) || !isFinite(z1)) return;
      out.baldrames.push({ id: String(f.id), p1: { x: x0, z: z0 }, p2: { x: x1, z: z1 }, largura: num(f.largura, 0) });
    });
    /* 27/10/2026 (Casa 487): o TELHADO é obstáculo para o tubo horizontal (água, esgoto, ventilação): a horizontal corre ABAIXO da cobertura
       (sobre a laje sob o telhado, ou no entreforro), nunca por cima da telha nem atravessando-a — só o terminal da ventilação a atravessa.
       Aqui só os dados (a face de baixo de cada água do telhado: plano y = a + bx·x + bz·z sobre o polígono em planta); a conta é telhadoAbaixoDe. */
    arr(estado && estado.telhados).forEach(function (t) {
      if (!t || !t.ok && !arr(t.aguasCalc).length) return;
      var planos = [];
      arr(t.aguasCalc).forEach(function (ag) {
        if (!ag || !ag.plano) return;
        planos.push({ a: num(ag.plano.a, 0), bx: num(ag.plano.bx, 0), bz: num(ag.plano.bz, 0), poligonos: arr(ag.pecas).map(function (pc) { return arr(pc.pts).map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0) }; }); }).filter(function (pg) { return pg.length >= PONTOS_CANTO; }) });
      });
      if (planos.length) out.telhados.push({ id: String(t.id), esp: num(t.espessura, 0), planos: planos });
    });
    arr(estado && estado.familias).forEach(function (f) { if (f && f.id != null) famPorId[String(f.id)] = f; });
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.id == null || demolida(c)) return;
      var cs = Math.cos(num(c.rotY, 0)), sn = Math.sin(num(c.rotY, 0)), h = num(c.comprimento, 0) / 2;
      var p1 = { x: c.cx - h * cs, z: c.cz + h * sn }, p2 = { x: c.cx + h * cs, z: c.cz - h * sn }, alt = num(c.altura, 0);
      if (c.tipo === "parede" && !c.shaft) {   /* N23: o fechamento do SHAFT (js/hidpredio.js) não é parede para o traçado: os tubos passam dentro dele */
       var w = { id: c.id, p1: p1, p2: p2, espessura: c.espessura, base: c.cy - alt / 2, altura: alt }; if (c.tipoParede) w.tipoParede = c.tipoParede; out.paredes.push(w); porId[c.id] = { c: c, cs: cs, sn: sn }; }
      else if (c.tipo === "viga") { var vg = { id: c.id, p1: p1, p2: p2, largura: c.espessura, altura: alt, topo: c.cy + alt / 2 }; if (ehCinta(c)) vg.cinta = true; out.vigas.push(vg);
        if (ehBaldrame(c)) out.baldrames.push({ id: String(c.id), p1: p1, p2: p2, largura: num(c.espessura, 0) }); }
      else if (c.tipo === "pilar") out.pilares.push({ id: c.id, x: c.cx, z: c.cz, largura: c.comprimento, profundidade: c.espessura, rotY: c.rotY, base: c.cy - alt / 2, altura: alt });
      else if (c.tipo === "laje") {
        /* ⚠ laje girada: a projeção é a caixa ENVOLVENTE dos 4 cantos (antes cx ± comprimento/2 sem o giro) */
        var hw = num(c.espessura, 0) / 2, xs = [], zs = [];
        [[-h, -hw], [h, -hw], [h, hw], [-h, hw]].forEach(function (q) { xs.push(c.cx + q[0] * cs + q[1] * sn); zs.push(c.cz - q[0] * sn + q[1] * cs); });
        out.lajes.push({ id: c.id, x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), z0: Math.min.apply(null, zs), z1: Math.max.apply(null, zs), topo: c.cy + alt / 2, espessura: alt, tipoPiso: c.tipoPiso || null });
      }
    });
    /* PISO NO CHÃO (16/11/2026, pedido do Rogério): o térreo é CONTRAPISO sobre o solo, não laje — a caixa sifonada, o ralo, a CI e a CG
       podem descer abaixo do piso e o tubo corre no solo. Parâmetro da laje (tipoPiso: "contrapiso" | "radier" | "laje"); sem ele, a laje
       mais baixa do modelo, com o topo até 1 m (o térreo ≈ cota 0), é contrapiso; as de cima são laje estrutural. Contrapiso sai da lista
       de obstáculos (não há laje a furar nem a respeitar); radier e laje continuam obstáculo e o auditor acusa o corpo da caixa dentro deles. */
    var finas = out.lajes.filter(function (l) { return num(l.espessura, 0) > LAJE_MIN; }), baixa = finas.length ? Math.min.apply(null, finas.map(function (l) { return l.topo; })) : INF;
    out.lajes = out.lajes.filter(function (l) {
      var tp = l.tipoPiso === "contrapiso" || l.tipoPiso === "radier" || l.tipoPiso === "laje" ? l.tipoPiso : (l.topo <= baixa + 1 + EPS && l.topo <= 1 + EPS ? "contrapiso" : "laje");
      l.tipoPiso = tp; return tp !== "contrapiso";
    });
    if (typeof avaliarFam === "function" && BI().volumesFamilias) out.familias = BI().volumesFamilias(estado, avaliarFam);
    if (opc && opc.leve) return out;   /* leve (aviso de conflito ao vivo): pilares, vigas e louças bastam; cômodos, divisas e vãos ficam de fora */
    /* CRITÉRIO DE PROJETISTA: os cômodos (nome → uso: molhado, permanência prolongada) e a divisa do lote */
    arr(estado && estado.ambientes).forEach(function (a) {
      var cl = a && a.calc, ct = arr(cl && cl.contorno); if (ct.length < PONTOS_CANTO) return;
      out.ambientes.push({ id: a.id, nome: txt(a.nome) || txt(cl.numeroAuto) || String(a.id), contorno: ct.map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0) }; }), base: num(cl.base, 0), topo: num(cl.topo, INF) });
    });
    arr(estado && estado.terreno && estado.terreno.divisas).forEach(function (dv) { if (dv && dv.ok !== false && arr(dv.contorno).length >= PONTOS_CANTO) out.divisas.push({ id: dv.id, contorno: dv.contorno.map(function (q) { return { x: num(q.x, 0), z: num(q.z, 0) }; }) }); });
    var BE = dep("BimEdit", "./bimedit.js");
    if (BE && BE.vaosDasParedes && typeof avaliarFam === "function") {
      var vaos = BE.vaosDasParedes(estado, avaliarFam);
      Object.keys(vaos).forEach(function (pid) {
        var ref = porId[pid]; if (!ref) return;
        var c = ref.c, base = c.cy - num(c.altura, 0) / 2;
        arr(vaos[pid].aceitos).forEach(function (v) {
          /* HIDRÔMETRO (21/12/2026): o vão do abrigo é DO PRÓPRIO kit — o tubo que liga na entrada/saída entra por ele. Tratado como janela, o auditor reprovava toda ligação
             ("tubo no vão da janela hm1") e o Unir à conexão recusava (e2e-hid-hidrometro-unir). O vão continua descontado da parede (BimEdit.vaosDasParedes). */
          var ehHm = !!(famPorId[String(v.id)] && famPorId[String(v.id)].famId === "hid-hidrometro");
          var ab = { id: v.id, tipo: v.y0 <= EPS ? "porta" : "janela", espessura: c.espessura,
                     p1: { x: c.cx + v.x0 * ref.cs, z: c.cz - v.x0 * ref.sn }, p2: { x: c.cx + v.x1 * ref.cs, z: c.cz - v.x1 * ref.sn }, y0: base + v.y0, y1: base + v.y1 };
          /* CRITÉRIO DE PROJETISTA (registro atrás da porta): a dobradiça e o lado do giro, da própria família (a maçaneta fica
             em +x local → a dobradiça em −x; a folha abre para o lado Lado_folha do z local) */
          var fp = famPorId[String(v.id)];
          if (ab.tipo === "porta" && fp) {
            var av = null; try { av = avaliarFam(fp.famId, fp.tipoId, fp.inst || {}); } catch (eA) { av = null; }
            var vl = (av && av.valores) || {}, Lf = num(vl.Largura, NaN), bt = num(vl.Batente, 0), lado = num(vl.Lado_folha, NaN), rf = num(fp.rotY, 0);
            if (isFinite(Lf) && isFinite(lado)) {
              var lx = { x: Math.cos(rf), z: -Math.sin(rf) }, lz = { x: Math.sin(rf), z: Math.cos(rf) }, hx = -(Lf / 2 + bt);
              ab.largura = r4(Lf); ab.dobradica = { x: r4(num(fp.x, 0) + lx.x * hx), z: r4(num(fp.z, 0) + lx.z * hx) };
              ab.folha = { x: r4(-lx.x), z: r4(-lx.z) }; ab.lado = { x: r4(lz.x * lado), z: r4(lz.z * lado) };
            }
          }
          if (ehHm) ab.hidrometro = String(v.id);   /* o abrigo CONTINUA obstáculo para todo tubo; só o trecho ligado à entrada/saída DESTA instância passa (hidcriterios.auditar) */
          out.aberturas.push(ab);
        });
      });
    }
    return out;
  }
  /* a entrada a partir do modelo: aparelhos (famílias com pontos), peças de
     esgoto e obstáculos; destinos, grupos e parâmetros vêm da tela (extra) */
  function entradaDoModelo(estado, avaliarFam, extra) {
    extra = extra || {};
    var B = BI(), AF = dep("HidAF", "./hidaf.js"), porFam = {}, ordem = [];
    B.conectoresDoEstado(estado, avaliarFam).forEach(function (k) {
      if (!porFam[k.famInst]) { porFam[k.famInst] = []; ordem.push(k.famInst); }
      porFam[k.famInst].push({ id: B.cidDoPonto(k.id) || k.sistema, sistema: k.sistema, dn: k.dn, x: k.x, y: k.y, z: k.z, parede: k.parede || null });
    });
    var famDe = {}, instDe = {}, tipoIdDe = {}; arr(estado && estado.familias).forEach(function (f) { famDe[f.id] = f.famId; instDe[f.id] = f.inst; tipoIdDe[f.id] = f.tipoId; });
    var forcado = extra.aparelhos || {}, grupoDe = extra.grupoDe || {}, ESm = dep("HidES", "./hides.js");
    var caixasGordura = ordem.filter(function (id) { return famDe[id] === FAM_GORDURA; }).map(function (id) { return { id: String(id), grupo: grupoDe[id] != null ? grupoDe[id] : null, conectores: porFam[id] }; });
    ordem = ordem.filter(function (id) { return famDe[id] !== FAM_GORDURA; });
    var aparelhos = ordem.map(function (id) {
      var ap = forcado[id] || (AF && AF.aparelhoDaFamilia ? AF.aparelhoDaFamilia(famDe[id], tipoIdDe[id], (instDe[id] || {}).Uso) : null) || "";
      var apEs = ap === "mictorio" && ESm && ESm.mictorioDe ? ESm.mictorioDe(instDe[id]).aparelho : null;   /* mictório: linha da Tabela 3 pelo Tipo_descarga */
      return { id: String(id), aparelho: ap, aparelhoEs: apEs, saidaEsgoto: saidaEsgoto(instDe[id]), grupo: grupoDe[id] != null ? grupoDe[id] : null, conectores: porFam[id] };
    }).filter(function (a) { return !extra.so || extra.so.indexOf(a.id) >= 0; });
    var pecas = arr(estado && estado.instalacoes && estado.instalacoes.pecas).filter(function (p) { return p.sistema === "esgoto" && RECEPTOR[p.peca] || p.peca === "ralo_seco" || p.peca === "espera_maquina"; })
      .map(function (p) { return { id: p.id, peca: p.peca, sistema: p.sistema, dn: p.dn, x: p.x, y: p.y, z: p.z, grupo: grupoDe[p.id] != null ? grupoDe[p.id] : null }; });
    return { aparelhos: aparelhos, pecas: pecas, caixasGordura: caixasGordura, obstaculos: obstaculosDoBim(estado, avaliarFam), destinos: extra.destinos || {}, grupos: extra.grupos || [],
             piso: extra.piso, parametros: extra.parametros || {}, opsModelo: extra.opsModelo };
  }

  /* ENTRADA (resumo — cenários completos no tools/test-hid-rota.js):
   * { aparelhos: [{ id, aparelho, grupo?, conectores: [{ id, sistema, dn, x, y, z }] }],   ← mundo, m
   *   pecas:     [{ id, peca: "caixa_sifonada"|"ralo_sifonado"|"ralo_seco", x, y, z, grupo? }],   ← já no modelo
   *   destinos:  { esgoto:     { tipo: "tubo_queda", id, x, z, yBase, yTopo, existente?, ventilado? }
   *                           | { tipo: "ponto", id, conector: { x, y, z, dn } }  (caixa de gordura/inspeção),
   *                agua_fria:  { tipo: "coluna", id, x, z, yBase, yTopo } | { tipo: "ponto", x, y, z },
   *                ventilacao: { tipo: "coluna", id, x, z, yBase, yTopo } },
   *   grupos:    [{ id, piso, destinos? }],  piso,
   *   obstaculos: (normObstaculos acima)  — ou HidRota.obstaculosDoBim(estado, avaliarFam),
   *   opsModelo: [ops do biminst já no modelo] (validação: TQ, colunas, peças),
   *   parametros: { estrategias, terreo, atravessarViga, dn: {"<aparelho>:<ponto>": dn}, declividade, material, prefixo, pesos, + GEO } } */

  var HidRota = {
    VERSAO: 1, GEO: GEO, PESOS: PESOS, ESTRATEGIAS: ESTRATEGIAS, ORDEM: ORDEM,
    BACIA: BACIA, RECEPTOR: RECEPTOR, PARA_CAIXA: PARA_CAIXA, SIFAO_PROPRIO: SIFAO_PROPRIO,
    CHAVE_SAIDA_ES: CHAVE_SAIDA_ES, SAIDA_CURVA: SAIDA_CURVA, SAIDA_JOELHO: SAIDA_JOELHO, saidaEsgoto: saidaEsgoto, pernaJoelho: pernaJoelho, opcoesSaida: opcoesSaida,   /* saída do esgoto do aparelho: curva longa × joelho */
    propor: propor, validar: validar, obstaculosDoBim: obstaculosDoBim, demolida: demolida, entradaDoModelo: entradaDoModelo,
    NUNCA_NA_GORDURA: NUNCA_NA_GORDURA, ehCinta: ehCinta, cintaPassa: cintaPassa, shaftNoCanto: shaftNoCanto, shaftsDaCinta: shaftsDaCinta, LIMITE_DN_CINTA_MM: LIMITE_DN_CINTA_MM,   /* cinta não é bloqueio: o tubo até o DN-limite embute */
    telhadoAbaixoDe: telhadoAbaixoDe, tuboSobreTelhado: tuboSobreTelhado,   /* 27/10/2026: o telhado como obstáculo (nada de tubo horizontal sobre a telha) */
    tocoNoPontoFixo: tocoNoPontoFixo, ligacaoDoProprioAparelho: ligacaoDoProprioAparelho,   /* a mesma regra no auditor (js/hidcriterios.js): motor e auditor não discordam */
    _int: { frenteRegistro: frenteRegistro, juncaoDoPe: juncaoDoPe, uniaoCubas: uniaoCubas, saidaDaCaixa: saidaDaCaixa, Arvore: Arvore, Mundo: Mundo, LAJE_MIN: LAJE_MIN, FOLGA_CRUZA: FOLGA_CRUZA, contextoRota: contextoRota, aEstrela: aEstrela, Grade: Grade, eixo: eixo, corta: corta, retSeg: retSeg, retCentro: retCentro, segSeg3: segSeg3, chanfrar: chanfrar, normObstaculos: normObstaculos, parametros: parametros }
  };
  global.HidRota = HidRota;
  if (typeof module !== "undefined" && module.exports) module.exports = HidRota;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
