/* =====================================================================
 * fechamento.js — FECHAR O ORÇAMENTO EM UM VALOR ALVO
 *
 * O problema real: a planilha deu R$ 130.000 e o negócio precisa fechar em
 * R$ 150.000 (ou o cliente pediu desconto e tem de sair R$ 120.000). Hoje
 * isso se resolve na unha, item a item, e o que sobra é uma planilha que
 * ninguém consegue explicar depois.
 *
 * ⚠ ONDE A DIFERENÇA CAI NÃO É DETALHE — É A DIFERENÇA ENTRE UM ORÇAMENTO
 *   DEFENSÁVEL E UM QUE NÃO SE SUSTENTA NUMA ANÁLISE.
 *
 *   BDI é o único lugar onde a diferença é HONESTA por natureza: o custo
 *   continua sendo o custo (o que a obra consome de verdade), e o que muda é
 *   a remuneração. Por isso é o padrão. Mexer em custo unitário faz o item
 *   DIVERGIR da base oficial — é legítimo (preço de mercado difere da
 *   referência), mas exige justificativa escrita quando o orçamento vai para
 *   órgão público (Lei 14.133/2021, art. 23). Este módulo registra essa
 *   justificativa item a item, via Ajustes, para que a divergência nunca seja
 *   silenciosa.
 *
 * ⚠ TRUNCAMENTO, NÃO ARREDONDAMENTO. O motor da casa TRUNCA em 2 casas
 *   (padrão TCU). Isso significa que multiplicar tudo por um fator k e
 *   truncar SEMPRE dá um total MENOR que o pretendido — o erro é de um lado
 *   só, não se compensa como no arredondamento. Um fator aplicado uma vez
 *   erra o alvo por dezenas de reais num orçamento grande. Por isso este
 *   módulo ITERA e depois joga o resíduo em um item, em vez de confiar na
 *   multiplicação (ver `_convergir` e `_resolverResiduo`).
 *
 * Módulo PURO: sem DOM, sem rede, testável no Node.
 * ===================================================================== */
(function (global) {
  "use strict";

  function _dep(nome) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") {
      try { var m = require("./" + nome.toLowerCase() + ".js"); if (m) return m; } catch (e) {}
    }
    return null;
  }
  function U() { return _dep("Util"); }
  function O() { return _dep("Orcamento"); }
  function A() { return global.Arred || _dep("Arred") || null; }

  function num(v) { var U0 = U(); return U0 ? U0.num(v) : (Number(v) || 0); }
  function tr2(v) {
    var A0 = A();
    if (A0 && A0.valor) return A0.valor(v, "truncar2");
    var n = Number(v); if (!isFinite(n)) return 0;
    var s = n < 0 ? -1 : 1;
    return s * (Math.floor(Math.abs(n) * 100 + 1e-9) / 100);
  }

  /* ===================================================================
   * OS MODOS. Cada um responde "de onde sai (ou para onde vai) o dinheiro".
   * A ordem aqui é a ordem de recomendação.
   * =================================================================== */
  var MODOS = {
    bdi: {
      id: "bdi",
      rotulo: "No BDI (lucro e despesas indiretas)",
      resumo: "Não toca em nenhum custo. O custo direto continua sendo o que a obra consome; muda a sua remuneração.",
      quando: "É o mais defensável e o padrão. Use sempre que puder.",
      mexeEmCusto: false
    },
    total: {
      id: "total",
      rotulo: "Distribuído em todos os itens",
      resumo: "Rateia proporcionalmente no custo de cada item, respeitando o peso de cada um no orçamento.",
      quando: "Quando o preço de mercado do seu fornecedor realmente difere da base de referência.",
      mexeEmCusto: true, parcela: null
    },
    mo: {
      id: "mo",
      rotulo: "Somente na mão de obra",
      resumo: "A diferença inteira cai na parcela de MO dos itens que têm mão de obra.",
      quando: "Quando o seu custo de equipe difere do encargo da base (produtividade própria, região).",
      mexeEmCusto: true, parcela: "custoMO"
    },
    mat: {
      id: "mat",
      rotulo: "Somente no material",
      resumo: "A diferença inteira cai na parcela de material dos itens que têm material.",
      quando: "Quando você tem cotação de fornecedor diferente da referência.",
      mexeEmCusto: true, parcela: "custoMAT"
    },
    eq: {
      id: "eq",
      rotulo: "Somente em equipamento",
      resumo: "A diferença inteira cai na parcela de equipamento.",
      quando: "Frota própria ou locação com preço diferente da referência.",
      mexeEmCusto: true, parcela: "custoEQ"
    }
  };
  var ORDEM_MODOS = ["bdi", "total", "mo", "mat", "eq"];

  /* ===================================================================
   * O VALOR QUE SE FECHA — o da PROPOSTA, sem os adicionais opcionais
   *
   * ⚠ ROTEIRO DO DEFEITO (revisão de 13/09/2026). A proposta clássica, o
   *   WhatsApp e o slide passaram a imprimir `precoObrigatorio` (o escopo
   *   contratado; os adicionais saem à parte). Este módulo continuava mirando
   *   `precoVenda`, que SOMA as etapas opcionais. Pelo fluxo do app
   *   (Orcamento.novo → addEtapa → addItem → marcarEtapaOpcional), um
   *   orçamento de R$ 163.380,35 com R$ 11.681,35 de adicionais, "Fechar em
   *   R$ 150.000": a tela confirmava "Orçamento fechado em R$ 150.000,66" e a
   *   capa da proposta saía com R$ 139.274,96 — o número que a pessoa digitou
   *   não aparecia em papel nenhum.
   *
   * ⚠ A MESMA REGRA DE `_totalDoPapel` (js/proposta.js): "tem opcional" é a
   *   MARCA na etapa, e sem etapa opcional o alvo é o próprio `precoVenda` —
   *   nenhum orçamento sem opcional muda um centavo (tools/test-fechamento.js
   *   continua cobrando os mesmos alvos).
   *
   * ⚠ OS ITENS DAS ETAPAS OPCIONAIS NÃO RECEBEM O RATEIO: mexer no custo
   *   deles não move o valor da proposta, e distribuir ali seria dar desconto
   *   (ou acréscimo) num adicional que ninguém pediu para mudar. O BDI é um
   *   só para o orçamento inteiro — no modo BDI os adicionais mudam junto, e
   *   a simulação DIZ quanto eles passam a valer.
   * =================================================================== */
  function temOpcional(orc) {
    var ets = (orc && orc.etapas) || [];
    for (var i = 0; i < ets.length; i++) if (ets[i] && ets[i].opcional) return true;
    return false;
  }
  function precoAlvoDe(orc, t) {
    return temOpcional(orc) ? num(t.precoObrigatorio) : num(t.precoVenda);
  }
  /* custo direto que forma o valor da proposta: sem opcional, o de sempre */
  function custoAlvoDe(orc, t) {
    if (!temOpcional(orc)) return num(t.custoDireto);
    var Orc = O(), c = 0;
    try { c = num(Orc.calcular(orc).custoOpcional); } catch (e) { c = 0; }
    return Math.round((num(t.custoDireto) - c) * 100) / 100;
  }

  /* Item entra no rateio? Fora ficam os que não têm o que ratear e os que o
     usuário travou. Item pendente de quantidade não pode participar: ele não
     soma no total hoje, então distribuir nele é jogar dinheiro num buraco. */
  /* As parcelas que realmente COMPÕEM o preço faturado do item, respeitando o
     modo de custo (v1.1.232). Item "só MO" fatura apenas custoMO; "só MAT+EQ"
     fatura MAT e EQ. Sem esta noção, o fechamento tratava todo item como
     MO+MAT+EQ — e recobrava do cliente a parte que ele mesmo forneceria. */
  function parcelasAtivas(it) {
    if (it && it.modoCusto === "mo") return ["custoMO"];
    if (it && it.modoCusto === "matEq") return ["custoMAT", "custoEQ"];
    return ["custoMO", "custoMAT", "custoEQ"];
  }

  /* ===================================================================
   * A DIVISÃO MO/MAT/EQ DO ITEM QUE CHEGOU SÓ COM O PREÇO
   *
   * ⚠ ROTEIRO DO DEFEITO (26/12/2026). Orçamento importado (planilha, pacote
   *   de licitação) traz o preço do item e deixa custoMO/MAT/EQ em zero. A
   *   planilha mostra a divisão mesmo assim, porque js/colunas.js a lê nos
   *   insumos do item ou na composição da base; este módulo só olhava as
   *   parcelas gravadas. Resultado: num orçamento de R$ 4 milhões, "somente no
   *   material" enxergava 41 itens e recusava um desconto que cabia, dizendo
   *   que não havia material. A regra passa a ser UMA: Colunas.categoriasItem.
   *
   * ⚠ GUARDA PROPORÇÃO, NÃO VALOR. Num combinado o custo do item muda no meio
   *   da cascata; valor guardado ficaria velho, a proporção não.
   *
   * ⚠ ITEM SEM COMPOSIÇÃO CONTINUA DE FORA. Rateio médio seria inventar o
   *   material de um item. Ele é contado e avisado (ver semDivisaoDe).
   *
   * `ctx` é o App._colunasCtx. Sem ele valem só os insumos do próprio item.
   * =================================================================== */
  function temParcelas(it) {
    return num(it.custoMO) + num(it.custoMAT) + num(it.custoEQ) > 0;
  }
  function mapaDivisao(orc, ctx) {
    var C = _dep("Colunas"), mapa = {};
    if (!C || !C.categoriasItem) return mapa;
    ((orc && orc.etapas) || []).forEach(function (e) {
      ((e && e.itens) || []).forEach(function (it) {
        if (!it || it.id == null || temParcelas(it)) return;
        var c = null;
        try { c = C.categoriasItem(it, ctx || null); } catch (eC) { c = null; }
        var soma = c ? num(c.mo) + num(c.mat) + num(c.eq) : 0;
        if (!(soma > 0)) return;
        mapa[it.id] = { custoMO: num(c.mo) / soma, custoMAT: num(c.mat) / soma, custoEQ: num(c.eq) / soma };
      });
    });
    return mapa;
  }
  function _divisaoDe(orc, opts) {
    return (opts && opts.divisao) || mapaDivisao(orc, null);
  }
  /* As três parcelas do item, somando o custo unitário dele. null = o item não
     tem divisão conhecida. A repartição é a de Orcamento.repartirParcelas: a
     mesma que será gravada, para a simulação não prometer outro centavo. */
  function parcelasDe(it, div) {
    if (temParcelas(it)) return { custoMO: num(it.custoMO), custoMAT: num(it.custoMAT), custoEQ: num(it.custoEQ) };
    var d = div && it.id != null ? div[it.id] : null, Orc = O();
    if (!d || !Orc || !Orc.repartirParcelas) return null;
    var p = { custoMO: d.custoMO, custoMAT: d.custoMAT, custoEQ: d.custoEQ };
    if (it.modoCusto) p.modoCusto = it.modoCusto;
    return Orc.repartirParcelas(p, num(it.custoUnitario), "truncar2") ? p : null;
  }
  /* Grava no item a divisão que o rateio vai mexer. Depois de baixar só o
     material, a proporção da base deixa de valer para este item: sem gravar, a
     planilha continuaria mostrando a mão de obra reduzida junto. O desfazer
     volta às parcelas do snapshot, tirado ANTES daqui. */
  function _gravarDivisao(it, div) {
    if (temParcelas(it)) return;
    var p = parcelasDe(it, div);
    if (!p) return;
    it.custoMO = num(p.custoMO); it.custoMAT = num(p.custoMAT); it.custoEQ = num(p.custoEQ);
  }
  /* itens que somam no preço e não têm divisão conhecida */
  function semDivisaoDe(orc, div) {
    var r = { n: 0, custo: 0 };
    itensElegiveis(orc, null).forEach(function (x) {
      if (parcelasDe(x.item, div)) return;
      r.n++; r.custo += num(x.item.quantidade) * num(x.item.custoUnitario);
    });
    r.custo = tr2(r.custo);
    return r;
  }

  function elegivel(it, parcela, div) {
    if (!it) return false;
    if (it.fechamentoTravado) return false;
    if (it.qtdPendente) return false;
    if (!(num(it.quantidade) > 0)) return false;
    if (!(num(it.custoUnitario) > 0)) return false;
    if (parcela) {
      /* ⚠ a parcela precisa EXISTIR no item E compor o preço dele. Distribuir
         "somente no material" num item lançado como "só mão de obra" somava
         dinheiro de material num preço que não fatura material — o cliente
         pagava o que tinha combinado fornecer. */
      if (parcelasAtivas(it).indexOf(parcela) < 0) return false;
      var pcs = parcelasDe(it, div);
      return !!pcs && num(pcs[parcela]) > 0;
    }
    return true;
  }

  /* Base de rateio: o total (em R$) sobre o qual o fator vai incidir. */
  function baseDe(orc, parcela, div) {
    var soma = 0;
    ((orc && orc.etapas) || []).forEach(function (e) {
      if (e && e.opcional) return;   // ver "O VALOR QUE SE FECHA"
      (e.itens || []).forEach(function (it) {
        if (!elegivel(it, parcela, div)) return;
        soma += num(it.quantidade) * num(parcela ? parcelasDe(it, div)[parcela] : it.custoUnitario);
      });
    });
    return tr2(soma);
  }

  /* O que a parcela vale em PREÇO, e o fator que leva custo a preço NELA. Com
     BDI diferenciado, item de fornecimento tem BDI menor: pelo fator geral a
     tela recusava desconto que cabia ("R$ 300 é maior que R$ 1.280") e até
     acréscimo. Sem diferenciado, é o próprio 1 + BDI. */
  function _tetoDe(orc, parcela, div) {
    var Orc = O(), c = Orc.calcular(orc), pct = {}, base = 0, venda = 0;
    (c.linhas || []).forEach(function (L) { pct[L.itemId] = num(L.bdiPct); });
    var geral = 1 + num((orc.bdi || {}).percentual) / 100;
    itensElegiveis(orc, parcela, div).forEach(function (x) {
      var v = num(x.item.quantidade) * num(parcelasDe(x.item, div)[parcela]);
      base += v; venda += v * (pct[x.item.id] != null ? 1 + pct[x.item.id] / 100 : geral);
    });
    return { fator: base > 0 ? venda / base : geral, maximo: tr2(venda) };
  }

  function itensElegiveis(orc, parcela, div) {
    var out = [];
    ((orc && orc.etapas) || []).forEach(function (e) {
      if (e && e.opcional) return;   // ver "O VALOR QUE SE FECHA"
      (e.itens || []).forEach(function (it) { if (elegivel(it, parcela, div)) out.push({ etapa: e, item: it }); });
    });
    return out;
  }

  /* ===================================================================
   * SIMULAR — calcula o que aconteceria, SEM tocar no orçamento.
   * É o que a tela mostra antes de o usuário confirmar. Devolve os avisos
   * que importam, porque a decisão de seguir ou não é dele.
   * =================================================================== */
  function simular(orc, alvo, modoId, opts) {
    opts = opts || {};
    var Orc = O();
    if (!Orc) return { ok: false, erro: "Motor de orçamento indisponível." };
    var modo = MODOS[modoId];
    if (!modo) return { ok: false, erro: "Forma de distribuição desconhecida." };

    var t = Orc.totais(orc);
    var opc = temOpcional(orc);
    var atual = precoAlvoDe(orc, t), custo = custoAlvoDe(orc, t);
    alvo = num(alvo);

    if (!(alvo > 0)) return { ok: false, erro: "Informe o valor final desejado." };
    if (opc && !(custo > 0) && num(t.custoDireto) > 0) {
      return { ok: false, erro: "Todas as etapas com custo estão marcadas como opcionais: o valor da proposta (sem os adicionais) é " +
        fmt(atual) + " e não há o que fechar. Desmarque “opcional” nas etapas que fazem parte do escopo contratado e tente de novo." };
    }
    if (!(custo > 0)) return { ok: false, erro: "O orçamento não tem custo lançado — não há o que distribuir." };
    if (Math.abs(alvo - atual) < 0.01) return { ok: false, erro: "O orçamento já está nesse valor." };

    var delta = tr2(alvo - atual);
    var avisos = [], bloqueios = [];
    /* BDI DIFERENCIADO: o rateio converte o alvo em custo pelo BDI GERAL (`fatorBdi`, abaixo); item de fornecimento tem BDI menor, então a
       primeira estimativa erra e quem fecha é a convergência pelo motor. No modo "BDI" só o percentual GERAL se mexe, e o item de fornecimento
       fica fora — pode não haver BDI que feche o alvo. Avisa antes, em vez de a pessoa descobrir pelo centavo que sobrou. */
    try {
      var _cDif = Orc.calcular(orc);
      if (_cDif.pctDiferenciado > 0 && _cDif.linhas.some(function (L) { return L.bdiDiferenciado; })) {
        avisos.push("O orçamento tem item com BDI diferenciado (" + fmtPct(_cDif.pctDiferenciado) + "). " +
          (modoId === "bdi" ? "Nesta forma só o BDI geral muda; os itens de fornecimento ficam como estão, e o alvo pode não fechar. Prefira distribuir nos itens."
            : "O ajuste é conferido pelo motor item a item; confira o total final e a sobra de centavos, se houver."));
      }
    } catch (eDif) {}
    var out = {
      ok: true, modo: modoId, alvo: alvo, atual: atual, delta: delta,
      sentido: delta > 0 ? "acrescimo" : "desconto",
      custoAtual: custo, bdiAtual: num(t.bdiPercentual)
    };
    /* com adicional: a tela diz que o alvo é o valor da proposta SEM eles */
    if (opc) { out.semOpcionais = true; out.opcionaisAtual = num(t.precoOpcional); }

    if (modoId === "bdi") {
      /* pct' tal que custo × (1+pct'/100) = alvo.
         O custo NÃO muda — é isso que torna este modo o mais limpo. */
      var novoPct = (alvo / custo - 1) * 100;
      out.bdiNovo = Math.round(novoPct * 10000) / 10000;
      out.itensAfetados = 0;
      if (novoPct < 0) {
        bloqueios.push("O valor pedido (" + fmt(alvo) + ") é MENOR que o custo direto (" + fmt(custo) +
          "). Isso é BDI negativo: você venderia abaixo do que a obra consome, com prejuízo de " +
          fmt(custo - alvo) + " antes de qualquer imprevisto.");
      } else if (novoPct < 5) {
        avisos.push("BDI de " + fmtPct(novoPct) + " não cobre nem os impostos na maioria dos casos (só o ISS + PIS/COFINS já passa de 8%). Confira se sobra lucro.");
      }
      if (novoPct > 40) {
        avisos.push("BDI de " + fmtPct(novoPct) + " fica acima da faixa do Acórdão TCU 2.622/2013 para praticamente todo tipo de obra. Em licitação isso é questionado.");
      }
      if (orc && orc.config && orc.config.licitacao && orc.config.licitacao.ativo && novoPct > 30) {
        avisos.push("Este orçamento está marcado como LICITAÇÃO e o BDI passaria de 30% — prepare a justificativa.");
      }
      /* o BDI é um só: os adicionais opcionais mudam junto, e isso não pode
         aparecer só depois, na capa. Conta numa CÓPIA, pelo motor. */
      if (opc && novoPct >= 0 && num(t.precoOpcional) > 0) {
        try {
          var cp = JSON.parse(JSON.stringify(orc));
          cp.bdi = cp.bdi || {}; cp.bdi.percentual = Math.round(novoPct * 1e6) / 1e6;
          var opcDepois = num(Orc.totais(cp).precoOpcional);
          out.opcionaisDepois = opcDepois;
          avisos.push("O BDI vale para o orçamento inteiro: os adicionais opcionais, que ficam fora deste valor, passam de " +
            fmt(num(t.precoOpcional)) + " para cerca de " + fmt(opcDepois) + ". Para não mexer neles, distribua nos itens em vez do BDI.");
        } catch (eO) {}
      }
      out.avisos = avisos; out.bloqueios = bloqueios;
      return out;
    }

    // ---- modos que mexem em custo ----
    var parcela = modo.parcela;
    var div = parcela ? _divisaoDe(orc, opts) : null;
    var base = baseDe(orc, parcela, div);
    var elegiveis = itensElegiveis(orc, parcela, div);
    out.itensAfetados = elegiveis.length;
    out.base = base;
    if (parcela) {
      out.semDivisao = semDivisaoDe(orc, div);
      out.pelaComposicao = elegiveis.filter(function (x) { return !temParcelas(x.item); }).length;
    }

    if (!elegiveis.length) {
      return { ok: false, semDivisao: out.semDivisao, erro: (parcela && opts.naoCarregada)
        ? "Ainda não dá para saber quanto há de " + nomeParcela(parcela) + " neste orçamento: a composição dos itens não foi carregada da base."
        : parcela
        ? "Nenhum item deste orçamento tem " + nomeParcela(parcela) + " com valor — não há onde distribuir. Escolha outra forma." +
          (out.semDivisao.n ? " " + _textoSemDivisao(out.semDivisao, opts) : "")
        : "Nenhum item elegível para receber a diferença." };
    }

    /* O alvo é de PREÇO DE VENDA; o rateio acontece no CUSTO. Com o BDI fixo,
       o custo que leva ao alvo é alvo/(1+bdi). É essa a conta que o usuário
       não faz de cabeça e é onde o "distribuí na mão" costuma errar. */
    var fatorBdi = 1 + num(t.bdiPercentual) / 100;
    var custoAlvo = fatorBdi > 0 ? (alvo / fatorBdi) : alvo;
    var deltaCusto = custoAlvo - custo;
    if (parcela) {
      /* na parcela, o que conta é quanto o PREÇO tem de andar, pelo BDI dos itens dela */
      var teto = _tetoDe(orc, parcela, div);
      deltaCusto = teto.fator > 0 ? (alvo - atual) / teto.fator : (alvo - atual);
      custoAlvo = custo + deltaCusto;
      out.maximo = teto.maximo;
    }
    out.custoAlvo = tr2(custoAlvo);
    out.deltaCusto = tr2(deltaCusto);

    var novaBase = base + deltaCusto;
    out.fator = base > 0 ? (novaBase / base) : 0;
    /* ⚠ O TETO É DITO NA MESMA MOEDA DO PEDIDO. A mensagem comparava o desconto
       (preço, COM BDI) com a parcela (custo, SEM BDI): "R$ 907.452 é maior que
       R$ 274.615" — a recusa estava certa e os dois números não se comparam. */

    if (novaBase <= 0) {
      if (parcela) out.semTeto = true;
      bloqueios.push("O desconto pedido (" + fmt(Math.abs(delta)) + ") é maior que " +
        (parcela ? _P(parcela).todo + " do orçamento, que com BDI vale " + fmt(out.maximo) + (opts.naoCarregada ? " (contando só os itens com a composição já carregada)" : "") : "o custo inteiro") + "." +
        (parcela ? (opts.parcial ? "" : " Mesmo zerando " + _P(parcela).o + ", o orçamento só desce até " + fmt(tr2(atual - out.maximo)) + ".")
                 : " Não dá para tirar mais do que existe."));
    } else if (parcela && out.fator > 3) {
      avisos.push(_P(parcela).O + " teria de " + (out.fator > 1 ? "subir" : "cair") + " " +
        fmtPct((out.fator - 1) * 100) + " para absorver a diferença, porque representa só " +
        fmtPct(base / custo * 100) + " do custo. O preço unitário desses itens vai ficar irreconhecível — considere distribuir em todos os itens ou no BDI.");
    } else if (parcela && out.fator < 0.4) {
      avisos.push(_P(parcela).O + " cairia " + fmtPct((1 - out.fator) * 100) +
        ". Confira se o custo restante ainda paga a execução.");
    }

    if (parcela && out.semDivisao.n) avisos.push(_textoSemDivisao(out.semDivisao, opts));
    if (parcela && novaBase > 0) {
      var igual = elegiveis.filter(function (x) {
        var pcs = parcelasDe(x.item, div);
        return !_composicaoSepara(x.item, parcela, pcs, num(pcs[parcela]) * (out.fator - 1));
      }).length;
      out.composicaoPorIgual = igual;
      if (igual) avisos.push((igual === 1 ? "Em 1 item a composição não separa " : "Em " + igual + " itens a composição não separa ") + _P(parcela).o +
        " do resto (traz composição dentro de composição, ou não fecha com o custo do item). O preço do item sai certo, mas ali todos os insumos mudam na mesma proporção, inclusive " +
        (parcela === "custoMO" ? "o material" : "a mão de obra") + ". Confira " + (igual === 1 ? "essa composição" : "essas composições") + " antes de imprimir.");
    }

    /* Itens SINAPI com custo alterado divergem da base oficial. Não é
       proibido — é o que exige justificativa por escrito. */
    var nOficiais = 0;
    elegiveis.forEach(function (x) {
      var f = String(x.item.baseFonte || x.item.origem || "").toUpperCase();
      if (f && f !== "PROPRIA" && f !== "PROPRIO" && f !== "OUTRA") nOficiais++;
    });
    if (nOficiais > 0) {
      avisos.push(nOficiais + " item(ns) vêm de base oficial e ficarão com preço diferente da referência. " +
        "O sistema registra a justificativa em cada um, e ela sai na aba de justificativas do Excel — exigência da Lei 14.133 em obra pública.");
    }

    out.avisos = avisos; out.bloqueios = bloqueios;
    return out;
  }

  /* ===================================================================
   * COMBINAR CRITÉRIOS — "metade no BDI, metade na mão de obra"
   *
   * ⚠ A ORDEM NÃO É LIVRE, e é aqui que uma implementação ingênua erra.
   *   Os critérios NÃO são independentes: o BDI é um PERCENTUAL sobre o custo,
   *   então mexer no custo depois de fixar o BDI muda quanto o BDI rende. Se as
   *   duas coisas acontecem "ao mesmo tempo", nenhuma das duas fecha.
   *
   *   A solução é aplicar em CASCATA, cada critério mirando um alvo
   *   intermediário, com o BDI SEMPRE POR ÚLTIMO. Duas razões:
   *     · o BDI absorve sem distorcer nada — é o único que não mexe em custo;
   *     · ele tem a granularidade mais fina, então é quem consegue fechar o
   *       centavo depois que os custos já se acomodaram.
   *
   * A divisão padrão é PROPORCIONAL AO PESO de cada base no orçamento, não
   * meio a meio: pedir que uma parcela de 5% do custo carregue metade da
   * diferença é o mesmo erro que o modo único já avisa.
   * =================================================================== */
  function pesosSugeridos(orc, modos, opts) {
    var Orc = O(), div = _divisaoDe(orc, opts);
    var t = Orc ? Orc.totais(orc) : { custoDireto: 0, bdiValor: 0 };
    /* o peso é o do que se fecha: sem opcional, bdiValor e custoDireto de sempre */
    var cAlvo = Orc ? custoAlvoDe(orc, t) : 0;
    var bdiAlvo = (Orc && temOpcional(orc)) ? (precoAlvoDe(orc, t) - cAlvo) : num(t.bdiValor);
    var pesos = {}, soma = 0;
    modos.forEach(function (id) {
      var M = MODOS[id], p;
      if (!M) return;
      if (id === "bdi") p = num(bdiAlvo);
      else if (id === "total") p = Orc ? cAlvo : num(t.custoDireto);
      else p = baseDe(orc, M.parcela, div);
      p = Math.max(p, 0.01);            // base zerada ainda participa, com peso mínimo
      pesos[id] = p; soma += p;
    });
    var out = [];
    modos.forEach(function (id) {
      if (pesos[id] == null) return;
      out.push({ modo: id, pct: soma > 0 ? (pesos[id] / soma * 100) : (100 / modos.length) });
    });
    return out;
  }

  /* Ordena a cascata: custos primeiro, BDI por último. */
  function _ordenarCascata(criterios) {
    var custos = [], bdiC = [];
    criterios.forEach(function (c) { (c.modo === "bdi" ? bdiC : custos).push(c); });
    return custos.concat(bdiC);
  }

  function simularMulti(orc, alvo, criterios, opts) {
    var Orc = O();
    if (!Orc) return { ok: false, erro: "Motor de orçamento indisponível." };
    criterios = (criterios || []).filter(function (c) { return c && MODOS[c.modo] && num(c.pct) > 0; });
    if (!criterios.length) return { ok: false, erro: "Escolha ao menos uma forma de distribuir a diferença." };
    if (criterios.length === 1) return simular(orc, alvo, criterios[0].modo, opts);

    var div = _divisaoDe(orc, opts);
    var oS = { divisao: div, parcial: true, motivosSemDivisao: opts && opts.motivosSemDivisao, naoCarregada: !!(opts && opts.naoCarregada) };
    var t = Orc.totais(orc);
    var atual = precoAlvoDe(orc, t);   // ver "O VALOR QUE SE FECHA"
    alvo = num(alvo);
    if (!(alvo > 0)) return { ok: false, erro: "Informe o valor final desejado." };
    if (Math.abs(alvo - atual) < 0.01) return { ok: false, erro: "O orçamento já está nesse valor." };

    var somaPct = 0;
    criterios.forEach(function (c) { somaPct += num(c.pct); });
    if (somaPct <= 0) return { ok: false, erro: "As porcentagens somam zero." };

    var delta = tr2(alvo - atual);
    var ordem = _ordenarCascata(criterios);
    var partes = [], avisos = [], bloqueios = [], semTeto = false;

    /* Simula a cascata numa CÓPIA: o usuário tem de ver o efeito real de cada
       etapa antes de qualquer coisa ser gravada. Copiar o orçamento inteiro é
       barato perto de aplicar e descobrir depois que um dos passos não cabia. */
    var copia = JSON.parse(JSON.stringify(orc));
    var acumulado = atual;
    ordem.forEach(function (c) {
      var fatia = delta * (num(c.pct) / somaPct);
      var alvoParcial = tr2(acumulado + fatia);
      var s = simular(copia, alvoParcial, c.modo, oS);
      var parte = { modo: c.modo, pct: num(c.pct), valor: tr2(fatia), alvoParcial: alvoParcial, ok: !!s.ok };
      if (!s.ok) { parte.erro = s.erro; bloqueios.push(MODOS[c.modo].rotulo + ": " + s.erro); }
      else {
        if (s.bloqueios && s.bloqueios.length) {
          parte.bloqueio = s.bloqueios[0];
          if (s.semTeto) semTeto = true;
          bloqueios.push(MODOS[c.modo].rotulo + ": " + s.bloqueios[0] +
            (s.semTeto ? " Ali cabem no máximo " + fmtPct(Math.floor(s.maximo / Math.abs(delta) * somaPct * 100) / 100) + " da diferença." : ""));
        }
        (s.avisos || []).forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); });
        if (c.modo === "bdi") parte.bdiNovo = s.bdiNovo;
        else { parte.itens = s.itensAfetados; parte.fator = s.fator; }
        /* parcela que não paga a fatia não é aplicada nem na cópia: forçar aqui
           zerava item por item atrás de um valor impossível, a cada tecla */
        /* ⚠ e o acumulado NÃO anda: andando, a próxima parcela recebia a fatia dela
           mais a que falhou, e a tela recusava um equipamento que cabia ou
           inventava "BDI negativo" (revisão de 26/12/2026) */
        if (s.semTeto) { partes.push(parte); return; }
        var r = aplicar(copia, alvoParcial, c.modo, { forcar: true, silencioso: true, divisao: div });
        if (r.ok) acumulado = num(r.atingido);
      }
      partes.push(parte);
    });

    /* TETO DO CONJUNTO. Só parcelas marcadas e nem todas juntas pagam o desconto:
       uma frase só, com o valor a que se chega, em vez de uma recusa por linha. */
    var soParcelas = ordem.every(function (c) { return !!MODOS[c.modo].parcela; });
    if (semTeto && soParcelas) {
      var teto = 0;
      ordem.forEach(function (c) { teto += _tetoDe(orc, MODOS[c.modo].parcela, div).maximo; });
      teto = tr2(teto);
      if (Math.abs(delta) >= teto) {
        var nomes = ordem.map(function (c) { return nomeParcela(MODOS[c.modo].parcela); });
        var juntos = nomes.slice(0, -1).join(", ") + " e " + nomes[nomes.length - 1];
        bloqueios = ["O desconto pedido (" + fmt(Math.abs(delta)) + ") é maior que " + juntos + " juntos, que com BDI valem " + fmt(teto) + (oS.naoCarregada ? " (contando só os itens com a composição já carregada)" : "") +
          ". Mesmo zerando tudo isso, o orçamento só desce até " + fmt(tr2(atual - teto)) + "."];
      }
    }

    var outM = {
      ok: true, multi: true, alvo: alvo, atual: atual, delta: delta,
      sentido: delta > 0 ? "acrescimo" : "desconto",
      custoAtual: custoAlvoDe(orc, t), bdiAtual: num(t.bdiPercentual),
      partes: partes, previsto: tr2(acumulado),
      avisos: avisos, bloqueios: bloqueios
    };
    if (ordem.filter(function (c) { return MODOS[c.modo].mexeEmCusto; }).length > 1) outM.itensUnicos = _itensUnicos(orc, ordem, div);
    if (semTeto) outM.semTeto = true;
    if (temOpcional(orc)) { outM.semOpcionais = true; outM.opcionaisAtual = num(t.precoOpcional); }
    return outM;
  }

  /* item com material E equipamento é um item só: somar por parcela dizia "5
     itens" num orçamento de 2 */
  function _itensUnicos(orc, criterios, div) {
    var vistos = {}, n = 0;
    criterios.forEach(function (c) {
      if (!MODOS[c.modo].mexeEmCusto) return;
      itensElegiveis(orc, MODOS[c.modo].parcela, div).forEach(function (x) { if (!vistos[x.item.id]) { vistos[x.item.id] = 1; n++; } });
    });
    return n;
  }

  function aplicarMulti(orc, alvo, criterios, opts) {
    opts = opts || {};
    var Orc = O();
    criterios = (criterios || []).filter(function (c) { return c && MODOS[c.modo] && num(c.pct) > 0; });
    if (!criterios.length) return { ok: false, erro: "Escolha ao menos uma forma de distribuir a diferença." };
    if (criterios.length === 1) return aplicar(orc, alvo, criterios[0].modo, opts);

    /* a divisão é lida UMA vez, antes de qualquer escrita */
    var div = _divisaoDe(orc, opts);
    var sim = simularMulti(orc, alvo, criterios, { divisao: div, motivosSemDivisao: opts.motivosSemDivisao });
    if (!sim.ok) return { ok: false, erro: sim.erro };
    if (sim.bloqueios && sim.bloqueios.length && !opts.forcar) {
      return { ok: false, erro: sim.bloqueios[0], bloqueios: sim.bloqueios };
    }

    /* UM snapshot só, antes de tudo — o desfazer tem de voltar o combinado
       inteiro, não a última etapa da cascata. */
    var antes = { bdiPercentual: (orc.bdi ? num(orc.bdi.percentual) : 0), itens: [] };
    var vistos = {};
    ["custoMO", "custoMAT", "custoEQ", null].forEach(function (p) {
      itensElegiveis(orc, p).forEach(function (x) {
        if (vistos[x.item.id]) return;
        vistos[x.item.id] = 1;
        antes.itens.push({
          etapaId: x.etapa.id, itemId: x.item.id,
          custoUnitario: num(x.item.custoUnitario), custoMO: num(x.item.custoMO),
          custoMAT: num(x.item.custoMAT), custoEQ: num(x.item.custoEQ),
          custoBase: x.item.custoBase != null ? num(x.item.custoBase) : null,
          insumos: _copiaIns(x.item)
        });
      });
    });

    var heranca = _heranca(orc);
    var somaPct = 0;
    criterios.forEach(function (c) { somaPct += num(c.pct); });
    var delta = num(sim.delta);
    var ordem = _ordenarCascata(criterios);
    var motivo = opts.motivo || ("Fechamento do orçamento em " + fmt(num(sim.alvo)) + " (combinado: " +
      ordem.map(function (c) { return MODOS[c.modo].rotulo + " " + fmtPct(num(c.pct)); }).join(" + ") + ")");

    var acumulado = num(sim.atual), aplicadas = [], avisos = [];
    ordem.forEach(function (c) {
      var fatia = delta * (num(c.pct) / somaPct);
      var alvoParcial = tr2(acumulado + fatia);
      var r = aplicar(orc, alvoParcial, c.modo, { forcar: true, motivo: motivo, silencioso: true, semHeranca: true, por: opts.por, divisao: div, motivosSemDivisao: opts.motivosSemDivisao });
      if (!r.ok) { aplicadas.push({ modo: c.modo, ok: false, erro: r.erro }); return; }
      acumulado = num(r.atingido);
      aplicadas.push({ modo: c.modo, ok: true, pct: num(c.pct), valor: tr2(fatia),
                       atingido: acumulado, itens: r.itensAfetados || 0, bdiNovo: r.bdiNovo });
      (r.avisos || []).forEach(function (a) { if (avisos.indexOf(a) < 0) avisos.push(a); });
    });

    // o registro do combinado sobrepõe os parciais que cada `aplicar` gravou
    orc.fechamento = {
      em: opts.agora || (U() && U().agoraISO ? U().agoraISO() : new Date().toISOString()),
      alvo: num(sim.alvo), antes: antes, modo: "combinado", motivo: motivo,
      criterios: ordem.map(function (c) { return { modo: c.modo, pct: num(c.pct) }; }),
      valorAnterior: num(sim.atual), delta: delta, por: opts.por || ""
    };
    if (sim.semOpcionais) orc.fechamento.base = "semOpcionais";
    _herdar(orc, heranca);

    /* AJUSTE FINO NO FIM DA CASCATA. O BDI fecha por último e tem degraus (o
       preço é a soma de unitários truncados), então sobram alguns reais. Se
       algum critério de CUSTO estiver na combinação, ele consegue o ajuste ao
       centavo que o percentual não alcança — o troco do troco. */
    var fim = Orc.totais(orc);
    var sobra = tr2(num(sim.alvo) - precoAlvoDe(orc, fim));
    var parcelaU = null, temParcela = ordem.some(function (c) { return !!MODOS[c.modo].parcela; }), antesTroco = null;
    if (Math.abs(sobra) >= 0.01) {
      var deCusto = ordem.filter(function (c) { return MODOS[c.modo].mexeEmCusto; });
      if (deCusto.length) {
        var ultimo = deCusto[deCusto.length - 1];
        parcelaU = MODOS[ultimo.modo].parcela;
        var listaU = itensElegiveis(orc, parcelaU);
        if (listaU.length) {
          /* o troco tem o SEU retrato: cada passo já alinhou a composição do que mexeu */
          antesTroco = listaU.map(function (x) {
            return { etapaId: x.etapa.id, itemId: x.item.id, custoUnitario: num(x.item.custoUnitario),
                     custoMO: num(x.item.custoMO), custoMAT: num(x.item.custoMAT), custoEQ: num(x.item.custoEQ) };
          });
          _resolverResiduo(orc, { alvo: num(sim.alvo) }, parcelaU, listaU);
          fim = Orc.totais(orc);
          sobra = tr2(num(sim.alvo) - precoAlvoDe(orc, fim));
        }
      }
    }
    /* cada passo já alinhou a composição pela parcela que mexeu; aqui falta só o
       troco, que caiu em parcelaU. Alinhar por igual desfaria a separação. */
    if (!temParcela) _alinharInsumos(orc, antes.itens);
    else if (antesTroco) _alinharInsumos(orc, antesTroco, parcelaU);
    if (Math.abs(sobra) >= 0.01) {
      avisos.push("Cheguei a " + fmt(precoAlvoDe(orc, fim)) + " — " + fmt(Math.abs(sobra)) +
        (sobra > 0 ? " abaixo" : " acima") + " do alvo. É o degrau de arredondamento do orçamento; " +
        "incluir a opção “distribuído em todos os itens” na combinação costuma fechar exato.");
    }
    return { ok: true, modo: "combinado", alvo: num(sim.alvo), atingido: precoAlvoDe(orc, fim),
             sobra: sobra, partes: aplicadas, avisos: avisos,
             itensAfetados: sim.itensUnicos != null ? sim.itensUnicos : aplicadas.reduce(function (s, a) { return s + (a.itens || 0); }, 0) };
  }

  /* ⚠ FECHAR VALOR EM CUSTO E A COMPOSIÇÃO DO ÓRGÃO (revisão de 09/11/2026, M6). Os modos de custo (total, MO, material, equipamento) mexem no
     custoUnitario do item; a composição (insumos) ficava no preço cheio e o documento da licitação RECUSAVA ("a composição soma R$ 504,41 e o custo na
     planilha é R$ 479,47") — a -0,5% já bloqueava, justo no botão usado para adequar a proposta ao último lance. Agora os insumos andam junto, como no
     desconto linear: cada unitário de insumo recebe o MESMO fator (custo novo / soma da composição), e o desfazer devolve os insumos de antes. */
  function _copiaIns(it) {
    return (it && Array.isArray(it.insumos) && it.insumos.length) ? JSON.parse(JSON.stringify(it.insumos)) : null;
  }
  /* ⚠ "SOMENTE NO MATERIAL" NÃO PODE BAIXAR A HORA DO PEDREIRO. O fator único
     mexia em todos os insumos; com a parcela escolhida, só os insumos DELA
     mudam, e mudam pelo MESMO VALOR que a parcela mudou no item.

     ⚠ É A DIFERENÇA, NUNCA "custo do item menos os outros insumos" (revisão de
       26/12/2026). Se a composição já não fechava com o custo (preço digitado
       na planilha, reajuste), aquela conta jogava a defasagem inteira na
       parcela: preço digitado 120, desconto de 5% só no material, e o insumo de
       material SUBIA de 12,50 para 16,00, com a soma fechando e ninguém vendo.

     Devolve false, sem tocar em nada, quando não dá para separar: aí vale o
     fator único, e a tela avisa quantos itens são (simular). */
  function _parcelaDoInsumo(i) {
    if (String(i.tipo || "").toUpperCase() === "COMPOSICAO") {
      /* "SERVENTE COM ENCARGOS COMPLEMENTARES" vem como composição e é mão de
         obra pura: a régua é a do analítico (Execucao.ehMoPura) */
      var E = _dep("Execucao");
      return (E && E.ehMoPura && E.ehMoPura(i.descricao)) ? "custoMO" : "";
    }
    var c = String(i.categoria || i.cat || "").toUpperCase();
    return c === "MO" ? "custoMO" : (c === "MAT" ? "custoMAT" : (c === "EQ" ? "custoEQ" : ""));
  }
  function _somaIns(insumos) {
    var t = 0;
    insumos.forEach(function (i) { if (i && typeof i === "object") t += num(i.coeficiente) * num(i.custoUnitario); });
    return t;
  }
  function _fechaCom(soma, cu, pct) { return Math.abs(soma - cu) <= Math.max(0.02, cu * (pct || 0.01)); }
  /* composição e custo com `dif` a mais dos dois lados. Depois, a folga é menor: a proposta recusa acima de 1% e o preço caiu */
  function _seguemFechando(soma, cu, dif) { return _fechaCom(soma, cu) && _fechaCom(soma + dif, cu + dif, 0.009); }
  /* Os fatores por parcela, ou null. `difs` = quanto cada parcela muda no item;
     `antes` = quanto ela valia. Os insumos identificados têm de explicar a
     parcela (10%): o diesel da betoneira, que mora numa sub-composição, não
     impede; metade do material escondida em sub-composição impede. */
  function _fatoresPorParcela(insumos, difs, antes) {
    var movel = { custoMO: 0, custoMAT: 0, custoEQ: 0 }, k = {}, ok = true;
    insumos.forEach(function (i) {
      if (!i || typeof i !== "object") return;
      var p = _parcelaDoInsumo(i);
      if (p) movel[p] += num(i.coeficiente) * num(i.custoUnitario);
    });
    Object.keys(difs).forEach(function (p) {
      var d = num(difs[p]), m = movel[p], a = num(antes[p]);
      if (Math.abs(d) < 1e-9) return;
      if (!(m > 0) || Math.abs(m - a) > 0.1 * a + 0.02 || m + d < -0.02) { ok = false; return; }
      k[p] = Math.max(0, (m + d) / m);
    });
    return ok ? k : null;
  }
  function moverComposicao(insumos, difs, antes) {
    var k = _fatoresPorParcela(insumos, difs, antes);
    if (!k) return false;
    insumos.forEach(function (i) {
      if (!i || typeof i !== "object") return;
      var p = _parcelaDoInsumo(i);
      if (p && k[p] != null) _escalarInsumo(i, k[p]);
    });
    return true;
  }
  /* a composição do item aceita mexer só nesta parcela? (sem composição gravada: nada a separar) */
  function _composicaoSepara(it, parcela, pcs, dif) {
    if (!Array.isArray(it.insumos) || !it.insumos.length) return true;
    var soma = _somaIns(it.insumos), d = {};
    if (!(soma > 0)) return true;
    d[parcela] = dif;
    /* a mesma conta de _alinharInsumos, senão a tela promete o que o motor não faz */
    return _seguemFechando(soma, num(it.custoUnitario), dif) && !!_fatoresPorParcela(it.insumos, d, pcs);
  }
  function _escalarInsumo(i, k) {
    i.custoUnitario = Math.round(num(i.custoUnitario) * k * 1e4) / 1e4;
    if (i.custoTotal != null) i.custoTotal = Math.round(num(i.coeficiente) * num(i.custoUnitario) * 1e4) / 1e4;
  }
  function _alinharInsumos(orc, itensAntes, parcela, div) {
    var porEtapa = {};
    ((orc && orc.etapas) || []).forEach(function (e) { porEtapa[e.id] = e; });
    (itensAntes || []).forEach(function (a) {
      var e = porEtapa[a.etapaId];
      var it = e && (e.itens || []).filter(function (x) { return x.id === a.itemId; })[0];
      if (!it || !Array.isArray(it.insumos) || !it.insumos.length) return;
      var cu0 = num(a.custoUnitario), cu1 = num(it.custoUnitario);
      if (!(cu0 > 0) || !(cu1 > 0) || Math.abs(cu1 - cu0) < 1e-9) return;   // custo não mexeu: composição intacta
      var soma = _somaIns(it.insumos);
      if (!(soma > 0)) return;
      if (parcela && _seguemFechando(soma, cu0, cu1 - cu0)) {
        var p0 = parcelasDe({ id: a.itemId, modoCusto: it.modoCusto, custoUnitario: cu0, custoMO: a.custoMO, custoMAT: a.custoMAT, custoEQ: a.custoEQ }, div);
        var difs = {}; difs[parcela] = cu1 - cu0;
        if (p0 && moverComposicao(it.insumos, difs, p0)) return;
      }
      var k = cu1 / soma;
      if (Math.abs(k - 1) < 1e-9) return;
      it.insumos.forEach(function (i) { if (i && typeof i === "object") _escalarInsumo(i, k); });
    });
  }

  /* "a material" saía na tela: cada parcela com o seu artigo */
  function _P(p) {
    return p === "custoMO" ? { o: "a mão de obra", O: "A mão de obra", todo: "toda a mão de obra" }
      : (p === "custoMAT" ? { o: "o material", O: "O material", todo: "todo o material" }
                          : { o: "o equipamento", O: "O equipamento", todo: "todo o equipamento" });
  }
  function _textoSemDivisao(sd, opts) {
    return (sd.n === 1 ? "1 item, que soma " : sd.n + " itens, que somam ") + fmt(sd.custo) + " de custo, " +
      (sd.n === 1 ? "ficou" : "ficaram") + " fora desta conta: não há como separar mão de obra, material e equipamento " +
      (sd.n === 1 ? "dele" : "deles") + "." + (opts && opts.motivosSemDivisao ? " Motivo: " + opts.motivosSemDivisao + "." : "");
  }
  function nomeParcela(p) {
    return p === "custoMO" ? "mão de obra" : (p === "custoMAT" ? "material" : (p === "custoEQ" ? "equipamento" : "parcela"));
  }
  function fmt(v) { var U0 = U(); return U0 && U0.fmtMoeda ? U0.fmtMoeda(v) : ("R$ " + Number(v).toFixed(2)); }
  function fmtPct(v) { var U0 = U(); return (U0 && U0.fmtNum ? U0.fmtNum(v, 2) : Number(v).toFixed(2)) + "%"; }

  /* ===================================================================
   * APLICAR
   * =================================================================== */
  function aplicar(orc, alvo, modoId, opts) {
    opts = opts || {};
    var Orc = O();
    var div = (MODOS[modoId] && MODOS[modoId].parcela) ? _divisaoDe(orc, opts) : null;
    var sim = simular(orc, alvo, modoId, { divisao: div, motivosSemDivisao: opts.motivosSemDivisao });
    if (!sim.ok) return { ok: false, erro: sim.erro };
    if (sim.bloqueios && sim.bloqueios.length && !opts.forcar) {
      return { ok: false, erro: sim.bloqueios[0], bloqueios: sim.bloqueios };
    }

    // snapshot ANTES de qualquer escrita: é ele que faz o desfazer existir
    var antes = { bdiPercentual: (orc.bdi ? num(orc.bdi.percentual) : 0), itens: [] };
    var heranca = opts.semHeranca ? null : _heranca(orc);
    var motivo = opts.motivo || ("Fechamento do orçamento em " + fmt(sim.alvo) +
                 " (" + (sim.sentido === "acrescimo" ? "acréscimo" : "desconto") + " de " + fmt(Math.abs(sim.delta)) + ")");

    if (modoId === "bdi") {
      orc.bdi = orc.bdi || {};
      antes.itens = [];
      orc.bdi.modeloId = "manual";
      orc.bdi.params = null;
      orc.bdiEraManual = true;
      var achado = _melhorBdi(orc, sim.alvo, sim.bdiNovo);
      orc.bdi.percentual = achado.pct;
      var depoisB = Orc.totais(orc);
      orc.fechamento = registro(sim, modoId, antes, motivo, opts);
      _herdar(orc, heranca);
      var resB = { ok: true, modo: modoId, alvo: sim.alvo, atingido: precoAlvoDe(orc, depoisB),
                   bdiNovo: achado.pct, itensAfetados: 0, avisos: (sim.avisos || []).slice() };
      /* Quando o BDI incide no unitário, o preço final é a SOMA de valores
         truncados item a item — uma função ESCADA do percentual. Pode
         simplesmente não existir um BDI que dê o alvo ao centavo. Nesse caso
         entrega-se o degrau mais próximo e DIZ-SE isso, em vez de mostrar o
         alvo na tela e gravar outro número na planilha. */
      var sobraB = tr2(sim.alvo - precoAlvoDe(orc, depoisB));
      if (Math.abs(sobraB) >= 0.01) {
        resB.sobra = sobraB;
        resB.avisos.push("Com o BDI embutido no preço unitário, o total é a soma de valores arredondados item a item — o mais perto que dá deste alvo é " +
          fmt(precoAlvoDe(orc, depoisB)) + " (" + (sobraB > 0 ? "faltam " : "passou ") + fmt(Math.abs(sobraB)) +
          "). Para bater exato ao centavo, distribua nos itens em vez do BDI.");
      }
      return resB;
    }

    var parcela = MODOS[modoId].parcela;
    var lista = itensElegiveis(orc, parcela, div);
    lista.forEach(function (x) {
      antes.itens.push({
        etapaId: x.etapa.id, itemId: x.item.id,
        custoUnitario: num(x.item.custoUnitario), custoMO: num(x.item.custoMO),
        custoMAT: num(x.item.custoMAT), custoEQ: num(x.item.custoEQ),
        /* custoBase junto (o combinado, em aplicarMulti, já salvava): o
           fechamento escala o custo cheio do item com modo de custo, e sem
           isto no snapshot o desfazer devolvia o preço mas deixava a base
           esticada — "voltar ao custo cheio" traria outro número. */
        custoBase: x.item.custoBase != null ? num(x.item.custoBase) : null,
        insumos: _copiaIns(x.item)
      });
    });

    if (parcela) lista.forEach(function (x) { _gravarDivisao(x.item, div); });   // depois do snapshot, nunca antes
    var res = _convergir(orc, sim, parcela, lista);
    _alinharInsumos(orc, antes.itens, parcela, div);
    _registrarJustificativas(orc, antes, lista, motivo);
    orc.fechamento = registro(sim, modoId, antes, motivo, opts);
    _herdar(orc, heranca);

    var avisosC = (sim.avisos || []).slice();
    /* ⚠ O ALVO NEM SEMPRE É ALCANÇÁVEL, e isso não é defeito — é aritmética.
       O menor movimento possível é 1 centavo no custo unitário, que vale
       `quantidade × 0,01 × (1+BDI)` no total. Se o item mais leve elegível tem
       120 m³, o passo mínimo é R$ 1,50: um resíduo de R$ 0,80 simplesmente não
       existe nessa moeda. Dizer isso é obrigatório — mostrar o alvo na tela e
       gravar outro número na planilha seria a pior saída possível. */
    if (Math.abs(num(res.sobra)) >= 0.01) {
      var menorQ = null;
      lista.forEach(function (x) { var q = num(x.item.quantidade); if (q > 0 && (menorQ === null || q < menorQ)) menorQ = q; });
      var passoMin = menorQ ? tr2(menorQ * 0.01 * (1 + num(sim.bdiAtual) / 100)) : 0;
      /* A saída sugerida só faz sentido se houver outra: quem JÁ está no modo
         que usa todos os itens não tem para onde mandar — ali o limite é do
         próprio orçamento, e dizer "tente distribuir em todos os itens" para
         quem acabou de fazer isso é o tipo de conselho que destrói a
         confiança na ferramenta. */
      var saida = modoId === "total"
        ? "É o limite deste orçamento: com as quantidades que ele tem, nenhuma combinação de centavos chega mais perto."
        : "Distribuir em todos os itens costuma fechar exato, porque entram itens de quantidade menor.";
      avisosC.push("Cheguei a " + fmt(num(res.atingido)) + " — " + fmt(Math.abs(num(res.sobra))) +
        (num(res.sobra) > 0 ? " abaixo" : " acima") + " do alvo. O menor ajuste possível aqui é " + fmt(passoMin) +
        " (um centavo no item de menor quantidade), então esta diferença não cabe em nenhum item. " + saida);
    }

    return { ok: true, modo: modoId, alvo: sim.alvo, atingido: res.atingido,
             itensAfetados: lista.length, sobra: res.sobra, voltas: res.voltas,
             avisos: avisosC };
  }

  /* Busca o percentual que chega mais perto do alvo. A fórmula direta
     (alvo/custo − 1) erra: ela supõe preço = custo × (1+BDI), mas quando o BDI
     entra no unitário o preço é a soma de unitários TRUNCADOS, e o erro de
     cada item se acumula — medido, R$ 92 de diferença num orçamento de R$ 400
     mil. Busca binária sobre o valor que o motor realmente devolve. */
  function _melhorBdi(orc, alvo, chute) {
    var Orc = O();
    var base = num(chute);
    var lo = Math.max(0, base - 5), hi = base + 5;
    var melhor = { pct: base, erro: Infinity };
    var testar = function (p) {
      orc.bdi.percentual = Math.round(p * 1e6) / 1e6;
      var v = precoAlvoDe(orc, Orc.totais(orc));
      var e = Math.abs(alvo - v);
      if (e < melhor.erro) melhor = { pct: orc.bdi.percentual, erro: e };
      return v;
    };
    testar(base);
    for (var i = 0; i < 60 && melhor.erro >= 0.005; i++) {
      var meio = (lo + hi) / 2;
      var v = testar(meio);
      if (v < alvo) lo = meio; else hi = meio;
      if (hi - lo < 1e-9) break;
    }
    orc.bdi.percentual = melhor.pct;
    return melhor;
  }

  function registro(sim, modoId, antes, motivo, opts) {
    var r = {
      em: opts.agora || (U() && U().agoraISO ? U().agoraISO() : new Date().toISOString()),
      alvo: sim.alvo, antes: antes, modo: modoId, motivo: motivo,
      valorAnterior: sim.atual, delta: sim.delta,
      por: opts.por || ""
    };
    /* o selo da planilha (js/ui.js) diz que alvo e valor anterior são SEM os
       adicionais — ao lado de um "Preço de venda" que os soma */
    if (sim.semOpcionais) r.base = "semOpcionais";
    return r;
  }

  /* ⚠ O CORAÇÃO. Por que iterar em vez de multiplicar uma vez:
     o motor TRUNCA cada unitário em 2 casas. Truncar sempre puxa para BAIXO,
     e o erro de 60 itens não se cancela — ele se soma. Medido: num orçamento
     de R$ 130 mil, o fator aplicado uma vez erra o alvo em dezenas de reais,
     sempre para menos. Cada volta recalcula o fator sobre o que FALTA, e o
     resíduo final (centavos que nenhum fator alcança) vai para um item só. */
  function _convergir(orc, sim, parcela, lista) {
    var Orc = O();
    var campo = parcela || "custoUnitario";
    var voltas = 0, MAX = 12;

    for (voltas = 1; voltas <= MAX; voltas++) {
      var t = Orc.totais(orc);
      var falta = sim.alvo - precoAlvoDe(orc, t);
      if (Math.abs(falta) < 0.005) break;

      /* com BDI diferenciado MAIOR que o geral, o fator geral passava do ponto, k ia a zero e a sobra zerava item por item */
      var fatorBdi = (parcela && orc.bdiDiferenciado) ? _tetoDe(orc, parcela, null).fator : 1 + num(t.bdiPercentual) / 100;
      var faltaCusto = fatorBdi > 0 ? (falta / fatorBdi) : falta;
      var baseAtual = baseDe(orc, parcela);
      if (!(baseAtual > 0)) break;
      var k = (baseAtual + faltaCusto) / baseAtual;
      if (!isFinite(k) || k <= 0) break;

      lista.forEach(function (x) {
        var it = x.item;
        var antesParcela = num(it[campo]);
        var novo = antesParcela * k;
        // não deixa nenhuma parcela virar negativa por efeito do fator
        if (novo < 0) novo = 0;
        novo = tr2(novo);
        if (parcela) {
          var dif = novo - antesParcela;
          it[campo] = novo;
          it.custoUnitario = tr2(num(it.custoUnitario) + dif);
          if (it.custoUnitario < 0) it.custoUnitario = 0;
        } else {
          /* Rateio no custo cheio. ⚠ AQUI MORARAM DOIS BUGS, e o segundo era
             pior que o primeiro.
             (1) Escalar as três parcelas e o unitário de forma independente
                 trunca QUATRO vezes, e os truncamentos não fecham entre si —
                 medido, o item de concreto ficou com parcelas somando 208,45
                 contra um unitário de 208,57. Doze centavos que fazem a aba
                 Insumos e a Curva ABC mentirem.
             (2) A correção de então foi escalar as parcelas e fazer o unitário
                 ser a SOMA delas. Só que isso PRESSUPÕE que a soma já valia o
                 unitário — e não valia quando o usuário tinha editado o preço
                 na planilha (cotação do fornecedor). O item cotado a 80,00 com
                 parcelas de 50,00 voltava a 50,00 escalado: o preço negociado
                 era jogado fora e a diferença ia calada para os outros itens.
                 O total batia o alvo ao centavo, então nada avisava.
             Agora a ordem é a inversa e não depende de premissa nenhuma: o
             unitário novo sai do PRÓPRIO unitário (`novo`, já escalado por k),
             e as parcelas são rateadas dentro dele. A coerência
             unitário = Σ parcelas continua sendo o jeito de calcular.
             ⚠ SÓ as parcelas ATIVAS do modo de custo (v1.1.232): o unitário de
             um item "só MO" É o custoMO — reparti-lo entre MO+MAT+EQ fazia o
             fechamento devolver ao preço o material que o cliente forneceria.
             Item sem parcelas discriminadas segue pelo caminho simples. */
          it.custoUnitario = novo;
          var Orc0 = O();
          if (Orc0 && Orc0.repartirParcelas) Orc0.repartirParcelas(it, novo, "truncar2", antesParcela);
        }
      });
    }

    var sobra = _resolverResiduo(orc, sim, parcela, lista);
    var fim = Orc.totais(orc);
    return { atingido: precoAlvoDe(orc, fim), sobra: sobra, voltas: voltas };
  }

  /* Os centavos que sobram depois da convergência. Um fator multiplicativo
     não consegue mover R$ 0,03 — mas o total tem de FECHAR, senão o usuário
     digita 150.000 e a tela mostra 149.999,97, o que destrói a confiança no
     recurso inteiro. O resíduo vai para o item de MAIOR valor: é onde ele
     representa a menor distorção percentual. */
  /* ⚠ ISTO É UM PROBLEMA DE TROCO, e a primeira versão errou por não ver isso.
     O menor movimento possível num item é UM CENTAVO no custo unitário — e
     esse centavo vale `quantidade × 0,01 × (1+BDI)` no preço final. No item de
     aço do teste (8.500 kg), um único centavo move R$ 106: não existe ajuste
     fino nele. Jogar o resíduo "no item de maior valor" (a intuição óbvia, e o
     que eu tinha feito) simplesmente NÃO MUDAVA NADA, porque o incremento
     necessário era menor que um centavo e o truncamento o engolia — o alvo
     ficava errando por R$ 5 a R$ 17, sempre para menos.
     O jeito certo é pagar o resíduo como se paga troco: com as moedas
     disponíveis, da menor para a maior. Item de quantidade PEQUENA é a moeda
     pequena — é ele que permite chegar ao centavo exato. */
  function _resolverResiduo(orc, sim, parcela, lista) {
    var Orc = O();
    var campo = parcela || "custoUnitario";

    // moedas disponíveis: o passo (em R$ de venda) de 1 centavo em cada item
    var moedas = lista.map(function (x) {
      return { it: x.item, q: num(x.item.quantidade) };
    }).filter(function (m) { return m.q > 0; });
    if (!moedas.length) return num(sim.alvo) - precoAlvoDe(orc, Orc.totais(orc));
    moedas.sort(function (a, b) { return a.q - b.q; }); // moeda pequena primeiro

    for (var passada = 0; passada < 4; passada++) {
      var t = Orc.totais(orc);
      var falta = num(sim.alvo) - precoAlvoDe(orc, t);
      if (Math.abs(falta) < 0.005) return 0;
      var fatorBdi = 1 + num(t.bdiPercentual) / 100;
      var faltaCusto = fatorBdi > 0 ? (falta / fatorBdi) : falta;
      var mexeu = false;

      for (var i = 0; i < moedas.length && Math.abs(faltaCusto) >= 0.005; i++) {
        var m = moedas[i];
        // quantos centavos no unitário deste item cobrem o que falta
        var centavos = Math.round(faltaCusto / 0.01 / m.q);
        if (!centavos) continue;
        var delta = tr2(centavos * 0.01);
        var atualC = num(m.it[campo]);
        var novoC = tr2(atualC + delta);
        if (novoC < 0) { novoC = 0; delta = tr2(novoC - atualC); }
        if (Math.abs(delta) < 0.005) continue;

        if (parcela) {
          m.it[campo] = novoC;
          m.it.custoUnitario = tr2(num(m.it.custoUnitario) + delta);
          if (m.it.custoUnitario < 0) m.it.custoUnitario = 0;
        } else {
          /* mesmo cuidado da convergência, e pelo MESMO motivo: o unitário
             manda, as parcelas o acompanham. Somar o resíduo numa parcela e
             refazer o unitário como a soma delas repetia aqui o defeito do
             `_convergir` — num item de preço editado à mão, o último centavo
             derrubava o unitário para a soma das parcelas antigas. */
          var atualU = num(m.it.custoUnitario);
          m.it.custoUnitario = novoC;
          var Orc1 = O();
          if (Orc1 && Orc1.repartirParcelas) Orc1.repartirParcelas(m.it, novoC, "truncar2", atualU);
        }
        /* relê do motor em vez de deduzir: o truncamento por item faz o efeito
           real diferir da conta de guardanapo, e é o motor que manda */
        var novoFalta = num(sim.alvo) - precoAlvoDe(orc, Orc.totais(orc));
        faltaCusto = fatorBdi > 0 ? (novoFalta / fatorBdi) : novoFalta;
        mexeu = true;
      }
      if (!mexeu) break;
    }
    return tr2(num(sim.alvo) - precoAlvoDe(orc, Orc.totais(orc)));
  }

  /* Cada item que mudou de preço ganha o registro do PORQUÊ. Sem isto, seis
     meses depois ninguém sabe por que aquele item está R$ 12 acima da SINAPI
     — e em obra pública isso é o que o analista pergunta primeiro. */
  function _registrarJustificativas(orc, antes, lista, motivo) {
    if (typeof Ajustes === "undefined" || !Ajustes.registrar) return;
    var porId = {};
    antes.itens.forEach(function (a) { porId[a.itemId] = a; });
    lista.forEach(function (x) {
      var a = porId[x.item.id];
      if (!a) return;
      if (Math.abs(num(x.item.custoUnitario) - a.custoUnitario) < 0.005) return;
      try {
        Ajustes.registrar(x.item, "custoUnitario", a.custoUnitario, num(x.item.custoUnitario), {
          motivo: motivo,
          fonte: x.item.baseFonte || x.item.origem || "",
          competencia: (orc && orc.competenciaSinapi) || "",
          uf: (orc && orc.uf) || ""
        });
      } catch (e) {}
    });
  }

  /* ===================================================================
   * DESFAZER — volta exatamente ao estado anterior.
   * Um recurso que mexe no preço de todos os itens SEM ter volta é um
   * recurso que ninguém usa duas vezes.
   * =================================================================== */
  function desfazer(orc) {
    var f = orc && orc.fechamento;
    if (!f || !f.antes) return { ok: false, erro: "Este orçamento não tem fechamento para desfazer." };

    /* ⚠ RESTAURA OS DOIS, SEMPRE. Aqui havia um `if (modo === "bdi") … else …`
       que quebrou no instante em que passou a existir fechamento COMBINADO:
       modo "combinado" caía no `else`, os custos voltavam e o BDI ficava para
       trás — o desfazer devolvia um orçamento que nunca existiu. Medido: saiu
       de R$ 346.281,20, fechou em R$ 400.000 e "desfez" para R$ 371.210,71.
       Restaurar os dois é correto em todos os casos: no modo BDI a lista de
       itens vem vazia, e nos modos de custo o percentual salvo é o mesmo que
       já está lá. */
    orc.bdi = orc.bdi || {};
    orc.bdi.percentual = num(f.antes.bdiPercentual);
    {
      var porEtapa = {};
      ((orc.etapas) || []).forEach(function (e) { porEtapa[e.id] = e; });
      (f.antes.itens || []).forEach(function (a) {
        var e = porEtapa[a.etapaId];
        if (!e) return;
        var it = (e.itens || []).filter(function (x) { return x.id === a.itemId; })[0];
        if (!it) return;
        it.custoUnitario = a.custoUnitario;
        it.custoMO = a.custoMO; it.custoMAT = a.custoMAT; it.custoEQ = a.custoEQ;
        // o fechamento escala custoBase junto (item com modo de custo) — volta tambem
        if (a.custoBase != null) it.custoBase = a.custoBase;
        if (a.insumos) it.insumos = a.insumos;   // a composição de antes (os insumos andaram junto com o custo)
        // tira o selo de "alterado por você" que o fechamento criou
        try { if (typeof Ajustes !== "undefined" && Ajustes.restaurar) Ajustes.restaurar(it, "custoUnitario"); } catch (eR) {}
      });
    }
    var alvoAntigo = f.alvo;
    delete orc.fechamento;
    if (f.heranca) orc.fechamentoAnterior = f.heranca;   // o fechamento de baixo continua no preço
    var Orc = O();
    return { ok: true, voltouPara: Orc ? precoAlvoDe(orc, Orc.totais(orc)) : 0, alvoDesfeito: alvoAntigo };
  }

  function ativo(orc) { return !!(orc && orc.fechamento); }

  /* ⚠ FECHAMENTO POR CIMA DE FECHAMENTO (2ª revisão de 26/12/2026). O registro guarda só o último: fechar no material e depois no BDI, ou
     desfazer o segundo, apagava o rastro do primeiro, que continuava no preço. A proposta voltava ao fator único e baixava a hora de mão de
     obra em 116 de 126 CPUs, sem nada na pendência. A herança leva adiante o que ainda está no preço: que parcelas já foram mexidas sozinhas
     e como cada item era antes do PRIMEIRO fechamento. É leve de propósito (só números; dos insumos, só o preço unitário). */
  function _parcelasDoRegistro(f) {
    var r = [];
    [f && f.modo].concat(((f && f.criterios) || []).map(function (c) { return c && c.modo; })).forEach(function (m) {
      var p = m && MODOS[m] && MODOS[m].parcela;
      if (p && r.indexOf(p) < 0) r.push(p);
    });
    return r;
  }
  function _heranca(orc) {
    var f = orc && orc.fechamento, h = (f && f.heranca) || (orc && orc.fechamentoAnterior) || null;
    if (!f) return h;
    var parcelas = ((h && h.parcelas) || []).slice(), itens = ((h && h.itens) || []).slice(), vistos = {};
    _parcelasDoRegistro(f).forEach(function (p) { if (parcelas.indexOf(p) < 0) parcelas.push(p); });
    itens.forEach(function (x) { vistos[x.itemId] = 1; });
    ((f.antes && f.antes.itens) || []).forEach(function (x) {
      if (vistos[x.itemId]) return;
      var n = { itemId: x.itemId, custoUnitario: x.custoUnitario, custoMO: x.custoMO, custoMAT: x.custoMAT, custoEQ: x.custoEQ };
      if (x.custoBase != null) n.custoBase = x.custoBase;
      if (Array.isArray(x.insumos)) n.precos = x.insumos.map(function (i) { return num(i && i.custoUnitario); });
      itens.push(n);
    });
    return (parcelas.length || itens.length) ? { parcelas: parcelas, itens: itens } : null;
  }
  function _herdar(orc, h) {
    if (h) orc.fechamento.heranca = h;
    delete orc.fechamentoAnterior;
  }

  /* As parcelas mexidas sozinhas por fechamentos que ainda estão no preço.
     Quem imprime a composição aberta pela base (js/licitacaodocs.js) precisa
     saber: ali o fator único baixaria a hora de mão de obra de um desconto que
     foi só em material. */
  function parcelasMexidas(orc) {
    var h = _heranca(orc);
    return (h && h.parcelas) || [];
  }
  function mexeuEmParcela(orc) { return parcelasMexidas(orc).length > 0; }

  /* custo de cada item antes do primeiro fechamento: { itemId: custoUnitario } */
  function custosAntes(orc) {
    var h = _heranca(orc), r = {};
    ((h && h.itens) || []).forEach(function (x) { r[x.itemId] = num(x.custoUnitario); });
    return r;
  }

  /* O usuário mandou o item voltar ao preço da base (tela de ajustes). As
     parcelas e a composição que o fechamento mexeu têm de voltar junto: ficando,
     a planilha repartiria o preço restaurado na proporção do desconto, e os
     insumos somariam R$ 88 num item de R$ 100. Vale o estado de antes do
     PRIMEIRO fechamento. */
  function aoRestaurarPreco(orc, it) {
    var f = orc && orc.fechamento, h = (f && f.heranca) || (orc && orc.fechamentoAnterior), a = null, u = null, id = it && it.id;
    ((h && h.itens) || []).forEach(function (x) { if (x.itemId === id) a = x; });
    ((f && f.antes && f.antes.itens) || []).forEach(function (x) { if (x.itemId === id) u = x; });
    var primeiro = !a;
    a = a || u;
    if (!a) return false;
    var cu = num(it.custoUnitario), cu0 = num(a.custoUnitario), igual = Math.abs(cu0 - cu) < 0.005;
    it.custoMO = num(a.custoMO); it.custoMAT = num(a.custoMAT); it.custoEQ = num(a.custoEQ);
    if (a.custoBase != null) it.custoBase = igual || !(cu0 > 0) ? a.custoBase : Math.round(num(a.custoBase) * cu / cu0 * 100) / 100;
    if (!igual && temParcelas(it) && O().repartirParcelas) O().repartirParcelas(it, cu, "truncar2");
    if (primeiro && Array.isArray(a.insumos)) it.insumos = JSON.parse(JSON.stringify(a.insumos));
    else if (Array.isArray(a.precos) && Array.isArray(it.insumos) && a.precos.length === it.insumos.length) {
      it.insumos.forEach(function (i, n) {
        if (!i || typeof i !== "object" || num(i.custoUnitario) === a.precos[n]) return;
        i.custoUnitario = a.precos[n];
        _escalarInsumo(i, 1);
      });
    }
    /* preço digitado antes do fechamento: a composição acompanha o que foi restaurado */
    if (!igual && Array.isArray(it.insumos)) {
      var soma = _somaIns(it.insumos);
      if (soma > 0 && !_fechaCom(soma, cu)) it.insumos.forEach(function (i) { if (i && typeof i === "object") _escalarInsumo(i, cu / soma); });
    }
    return true;
  }

  global.Fechamento = {
    MODOS: MODOS, ORDEM_MODOS: ORDEM_MODOS,
    simular: simular, aplicar: aplicar, desfazer: desfazer, ativo: ativo,
    simularMulti: simularMulti, aplicarMulti: aplicarMulti, pesosSugeridos: pesosSugeridos,
    baseDe: baseDe, itensElegiveis: itensElegiveis, elegivel: elegivel,
    mapaDivisao: mapaDivisao, parcelasDe: parcelasDe,
    moverComposicao: moverComposicao, mexeuEmParcela: mexeuEmParcela, parcelasMexidas: parcelasMexidas, custosAntes: custosAntes, aoRestaurarPreco: aoRestaurarPreco
  };
  if (typeof module !== "undefined" && module.exports) module.exports = global.Fechamento;
})(typeof window !== "undefined" ? window : globalThis);
