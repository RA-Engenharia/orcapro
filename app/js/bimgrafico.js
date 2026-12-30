/* =====================================================================
 * OrçaPRO — BimGrafico: o PADRÃO GRÁFICO do desenho 2D (29/12/2026). ES5 puro; motor em Node: node tools/test-bimgrafico.js
 *
 * O PROBLEMA (Rogério, com o print da planta e das folhas): "muito com cara de programa simples". Toda categoria saía em PRETO na mesma
 * pena de vista: a cadeira, a planta do jardim e o piso tinham o mesmo peso da porta, e a parede sumia no meio. Nenhum desenho de
 * projeto se lê assim.
 *
 * A REGRA: o que é CORTADO é preto e grosso; o que se VÊ clareia conforme a importância (data/estilos-objeto-ra.json `cor`), e a parede
 * cortada tem miolo cinza limpo (Desenho2D.PAREDES_FOLHA). A tela, a folha, o PDF e o DXF leem os mesmos dados: acertar aqui acerta os quatro.
 *
 * A PORTA: `modo("preto")` devolve o desenho de antes (tudo preto, parede hachurada), neste aparelho. Vale para quem plota em preto
 * absoluto ou já entregou metade do jogo no padrão antigo. O botão fica em Gerenciar › Estilos de objeto.
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "orcapro:bim:padraografico:v1", PRETO = "#000000", PAREDE = "cinza";
  var memoria = null;   /* o modo lido; null = ainda não leu (o localStorage é consultado uma vez, o desenho pergunta a cada redesenho) */

  function guarda() { try { return global.localStorage || null; } catch (e) { return null; } }
  function modo(novo) {
    if (novo === "preto" || novo === "hierarquia") {
      memoria = novo; var g = guarda();
      try { if (g) { if (novo === "preto") g.setItem(CHAVE, "preto"); else g.removeItem(CHAVE); } } catch (e) { /* sem espaço: vale até fechar */ }
      return novo;
    }
    if (memoria === null) { var l = guarda(), v = null; try { v = l && l.getItem(CHAVE); } catch (e2) { v = null; } memoria = v === "preto" ? "preto" : "hierarquia"; }
    return memoria;
  }
  function ativo() { return modo() === "hierarquia"; }

  /* os estilos de objeto como eram: uma CÓPIA com a cor que esta regra clareou de volta em preto. ⚠ Só quem tem tinta própria daqui volta:
     o cinza dos vínculos e das imagens (meioTom) já era cinza antes e continua */
  function emPreto(estilos) {
    if (!estilos || !estilos.categorias) return estilos;
    var o = {}, k; for (k in estilos) if (Object.prototype.hasOwnProperty.call(estilos, k)) o[k] = estilos[k];
    o.categorias = {};
    Object.keys(estilos.categorias).forEach(function (id) {
      var c = estilos.categorias[id], n = {}, q;
      for (q in c) if (Object.prototype.hasOwnProperty.call(c, q) && q !== "corCorte") n[q] = c[q];
      if (!c.meioTom) n.cor = PRETO;
      o.categorias[id] = n;
    });
    return o;
  }
  function estilos(crus) { return ativo() ? crus : emPreto(crus); }

  /* a parede cortada da vista: quem já escolheu (a folha na norma) manda. null = o desenho de sempre */
  function parede(est) { return est && est.parede ? est.parede : ativo() ? PAREDE : null; }
  /* o estilo da vista com a parede do padrão e a marca `grafico` (a projeção acima do corte em cinza, js/desenho2d.js svgAcima); devolve o MESMO
     objeto quando não há o que pôr. ⚠ É uma cópia: o que vem daqui é só para DESENHAR. Gravado na vista, o padrão ficaria preso nela mesmo
     depois de a pessoa voltar ao "tudo preto" (js/bim2dui.js _estiloGravar tira os dois campos) */
  function vestirVista(est) {
    var p = parede(est), g = ativo(); if (!est || (!g && !p) || (est.parede === p && !!est.grafico === g)) return est;
    var o = {}; Object.keys(est).forEach(function (k) { o[k] = est[k]; }); if (p) o.parede = p; if (g) o.grafico = 1; else delete o.grafico; return o;
  }
  function despir(est) { if (est) { delete est.parede; delete est.grafico; delete est.visual; delete est.visualTipo; delete est.visualTudo; delete est.visualCotas; } return est; }

  /* INSTALAÇÃO DE FUNDO NA TELA: na planta de Coordenação (a que segue a fita), com a pessoa numa aba que não é de instalação, o tubo e o
     eletroduto ficam finos e claros por trás da arquitetura. ⚠ Só na TELA e por CSS (css/bim-revit.css data-d2-leve): a folha não muda, a peça
     continua clicável e, ao entrar numa aba de instalação, tudo volta à cor cheia na hora, sem redesenhar. */
  var ABAS_INST = { instalacoes: 1, eletrica: 1, infraestrutura: 1 }, ABAS_ARQ = { arquitetura: 1, cobertura: 1, alvenaria: 1, estrutura: 1, metalica: 1, marcenaria: 1, acabamentos: 1, volume: 1, "massa-terreno": 1 };
  /* a aba escolhida → a marca na casca do BIM. ⚠ Modificar, Vista, Anotar, Analisar… são neutras: selecionar um tubo abre a aba Modificar, e o
     desenho não pode apagar o tubo que a pessoa acabou de clicar */
  function marcarAba(raiz, aba) {
    if (!raiz || !raiz.setAttribute) return null;
    if (ABAS_INST[aba]) raiz.setAttribute("data-rv-inst", "1"); else if (ABAS_ARQ[aba]) raiz.removeAttribute("data-rv-inst");
    return !!raiz.getAttribute("data-rv-inst");
  }
  function instLeve(ef, daVista) { return !!(ativo() && ef && ef.discExp !== true && !(ef.travados && ef.travados.disciplina) && (!daVista || daVista(ef.disciplina) === "coordenacao")); }

  /* VISTA DE ARQUITETURA SEM INSTALAÇÃO: a tomada, o eletroduto e o tubo em meio-tom enchiam a planta de arquitetura de símbolo que não é dela.
     Ficam a louça, o ralo, o reservatório e o equipamento de ar (fazem parte do projeto de arquitetura) e, na planta de forro, as luminárias.
     → fn(disciplina da vista, tipo IFC, disciplina gravada) | null quando a vista não é de arquitetura. ⚠ Só o desenho 2D: o 3D segue a regra
     de sempre do foco (js/bimfoco.js), com a instalação esmaecida. */
  var FICA_NA_ARQ = { aparelhos: 1, reservatorios: 1, equipclima: 1 };
  function foraDaArquitetura(ef, F) {
    if (!ativo() || !ef || ef.detalhe || !F || !F.daVista || F.daVista(ef.disciplina) !== "arquitetura") return null;
    var forro = ef.tipo === "forro";
    return function (vd, tipo, discPeca) {
      var d = F.disciplinaDe(tipo, discPeca); if (d === "arquitetura" || d === "estrutura") return false;
      var c = F.categoriaDe(tipo, discPeca).id; if (FICA_NA_ARQ[c] || /WASTETERMINAL/i.test(String(tipo || ""))) return false;
      return !(forro && (c === "luminarias" || c === "difusores"));
    };
  }

  /* O TERRENO QUE ENGOLIA O CORTE E A FACHADA: o bloco de solo do modelo desce 5 ou 6 m, e metade da vista (e da folha) era uma caixa vazia
     embaixo da casa. O desenho para um pouco abaixo do que é construção; o solo segue inteiro no modelo.
     → a altura (y do desenho, para baixo) onde a vista termina, ou null quando não há o que aparar */
  var SOLO = /^IFC(GEOGRAPHICELEMENT|SITE|BUILDINGELEMENTPROXY|BUILTELEMENT|EARTHWORKS|GEOTECHNICAL|PAVEMENT|COURSE)/, ENTERRADO = /^IFC(FOOTING|PILE|DEEPFOUNDATION|CAISSON|PIPE|FLOW|DUCT|CABLE|JUNCTION|DISTRIBUTIONCHAMBER|VALVE|TANK)/;
  var FOLGA_CORTE = 0.3, FOLGA_FACHADA = 0.3, FUNDACAO = 1.2, MINIMO = 0.6;
  function fimDoSolo(dados, tipo, disciplina) {
    if (!ativo() || !dados || (tipo !== "corte" && tipo !== "elevacao") || disciplina === "estrutural") return null;   /* no corte estrutural a estaca inteira é o desenho */
    var obra = -Infinity, fund = -Infinity, tudo = -Infinity, L = dados.linhas || [], I = dados.linhasIfc || [], i, y, t;
    function ve(tp, yy) { t = String(tp || "").toUpperCase(); if (yy > tudo) tudo = yy; if (!t || SOLO.test(t)) return; if (ENTERRADO.test(t)) { if (yy > fund) fund = yy; } else if (yy > obra) obra = yy; }
    for (i = 0; i < L.length; i++) ve(I[i], Math.max(L[i][1], L[i][3]));
    (dados.cortes || []).forEach(function (c) { (c.pts || []).forEach(function (q) { ve(c.t, q[1]); }); });
    if (!isFinite(obra)) return null;
    /* no corte a sapata e o tubo enterrado aparecem; a estaca de 6 m sai interrompida, como se desenha à mão */
    y = tipo === "elevacao" ? obra + FOLGA_FACHADA : Math.max(obra, Math.min(fund, obra + FUNDACAO)) + FOLGA_CORTE;
    return tudo - y >= MINIMO ? y : null;   /* sobra pouca: fica como está (o talude e a calçada fazem parte do desenho) */
  }

  /* O CHÃO DO CORTE (29/12/2026): o solo cortado saía como uma caixa branca de contorno fino, igual a uma parede vazia, com a piscina e o fundo do lote aparecendo por dentro da
     terra. Vira a convenção de desenho: linha de terra grossa com os tracinhos de solo embaixo, e o que está enterrado atrás do plano some (a fundação e o tubo ficam).
     → { segs: [[x0, y0, x1, y1]] da linha de terra, tira: [x0, x1, y0, y1] das peças cortadas encostadas nela (ali não vai tracinho) } ou null */
  var CHAO_LARG = 3, CHAO_FUNDO = 0.25;
  function chao(dados) {
    if (!ativo() || !dados) return null;
    var C = dados.cortes || [], obra = -Infinity, terra = [], segs = [], tira = [], topo = Infinity;
    function cx(c) { var b = [Infinity, -Infinity, Infinity, -Infinity]; (c.pts || []).forEach(function (q) { b[0] = Math.min(b[0], q[0]); b[1] = Math.max(b[1], q[0]); b[2] = Math.min(b[2], q[1]); b[3] = Math.max(b[3], q[1]); }); return b; }
    function tipo(c) { return String(c.t || c.ifc || "").toUpperCase(); }
    C.forEach(function (c) { var t = tipo(c); if (t && !SOLO.test(t) && !ENTERRADO.test(t)) obra = Math.max(obra, cx(c)[3]); });
    if (!isFinite(obra)) return null;
    /* ⚠ o piso acabado, a impermeabilização e a laje de cobertura também chegam como "peça genérica": é solo só o que é largo e desce abaixo de toda a construção */
    C.forEach(function (c) { var b = cx(c); if (c.fechado && SOLO.test(tipo(c)) && b[1] - b[0] >= CHAO_LARG && b[3] >= obra + CHAO_FUNDO) terra.push(c); });
    if (!terra.length) return null;
    /* o pedaço estreito do MESMO solo (a sobra do lote entre a piscina e a divisa): desce até o mesmo fundo do solo já achado. Sem isto virava um bloco cheio enterrado */
    var fundos = terra.map(function (c) { return cx(c)[3]; });
    C.forEach(function (c) { if (terra.indexOf(c) >= 0 || !c.fechado || !SOLO.test(tipo(c))) return; var b = cx(c); if (b[1] - b[0] >= 0.3 && b[3] - b[2] >= CHAO_FUNDO && fundos.some(function (y) { return Math.abs(y - b[3]) < 0.02; })) terra.push(c); });
    function dentro(P, x, y) { var d = false, i, j, a, b; for (i = 0, j = P.length - 1; i < P.length; j = i++) { a = P[i]; b = P[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) d = !d; } return d; }
    function emTerra(x, y) { return terra.some(function (c) { return dentro(c.pts, x, y); }); }
    terra.forEach(function (c) {
      c.pts.forEach(function (a, i) {
        var b = c.pts[(i + 1) % c.pts.length], x = (a[0] + b[0]) / 2, y = (a[1] + b[1]) / 2;
        if (Math.abs(b[0] - a[0]) < 0.02 || !emTerra(x, y + 0.01) || emTerra(x, y - 0.01)) return;   /* só a face de cima */
        var sg = a[0] < b[0] ? [a[0], a[1], b[0], b[1]] : [b[0], b[1], a[0], a[1]]; if (c.agua) sg.push(1);   /* 5º campo = espelho d'água: linha fina, sem os riscos de terra */
        segs.push(sg); topo = Math.min(topo, a[1], b[1]);
      });
    });
    if (!segs.length) return null;
    C.forEach(function (c) { if (terra.indexOf(c) >= 0 || SOLO.test(tipo(c))) return; var b = cx(c); if (b[3] > topo - 0.05) tira.push(b); });
    return { segs: segs, tira: tira, terra: terra };
  }
  /* o que está enterrado atrás do plano de corte: a linha da peça genérica (solo, piscina, fundo do lote) inteira abaixo da linha de terra */
  function enterrada(l, tipo, ch) {
    if (!SOLO.test(String(tipo || "").toUpperCase())) return false;
    /* ⚠ o que está dentro da piscina cortada se vê: sem isto o fundo dela sumia junto com o solo, e o corte mostrava duas paredes soltas */
    var x0 = Math.min(l[0], l[2]), x1 = Math.max(l[0], l[2]); if (ch.segs.some(function (s) { return s[4] && x1 - x0 > 0.3 && x0 >= s[0] - 0.5 && x1 <= s[2] + 0.5; })) return false;
    function y(x) { var i, s; for (i = 0; i < ch.segs.length; i++) { s = ch.segs[i]; if (x >= s[0] - 0.05 && x <= s[2] + 0.05) return s[1] + (s[3] - s[1]) * Math.max(0, Math.min(1, (x - s[0]) / (s[2] - s[0]))); } return null; }
    var a = y(l[0]), b = y(l[2]); return a != null && b != null && Math.max(l[1], l[3]) > Math.max(a, b) + 0.02 && Math.min(l[1] - a, l[3] - b) > -0.02;
  }

  /* A BEIRA DA LAJE NO CORTE E NA FACHADA: o cinza claro do piso é para a planta (a junta e a soleira não competem com a parede). De frente, a mesma categoria é a faixa da
     laje e da platibanda, contorno da casa: sai na tinta do telhado. Sem isto o alto da fachada saía mais claro que a porta */
  var EM_PE = { OST_Floors: "#3d4248", OST_Ramps: "#3d4248" };
  function corDaVista(cat, tipo, cor) { return ativo() && (tipo === "corte" || tipo === "elevacao") && EM_PE[cat] ? EM_PE[cat] : cor; }

  /* a ordem de pintar: a linha clara primeiro, a preta por último. Duas peças dividem a mesma aresta o tempo todo (piso e parede, móvel e
     parede); quem é pintado depois fica por cima, e o cinza por cima do preto deixava a parede falhada. */
  function claridade(cor) {
    var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(cor || "")); if (!m) return 0;
    return Math.round((parseInt(m[1], 16) * 299 + parseInt(m[2], 16) * 587 + parseInt(m[3], 16) * 114) / 1000);
  }

  var BimGrafico = { CHAVE: CHAVE, modo: modo, ativo: ativo, estilos: estilos, emPreto: emPreto, parede: parede, vestirVista: vestirVista, despir: despir, marcarAba: marcarAba, instLeve: instLeve, foraDaArquitetura: foraDaArquitetura, fimDoSolo: fimDoSolo, corDaVista: corDaVista, chao: chao, enterrada: enterrada, claridade: claridade, _esquecer: function () { memoria = null; } };
  global.BimGrafico = BimGrafico;
  if (typeof module !== "undefined" && module.exports) module.exports = BimGrafico;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
