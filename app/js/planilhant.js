/* =====================================================================
 * planilhant.js — PLANILHA DO EDITOR EM MODO LEITURA (desenho do NT Orça)
 *
 * Pedido do Rogério (14/12/2026), com prints do NT Orça: "gostei dessa
 * estrutura… a leitura dos itens está bem melhor". Na 1ª tentativa o modo
 * leitura era a planilha clássica com CSS por cima, e ele respondeu "não ficou
 * igual": banco e código juntos, descrição quebrando em 4 linhas, a barra de
 * botões sem o rótulo embaixo. Esta é uma tabela PRÓPRIA, coluna por coluna:
 *
 *   [✓] [#] ITEM · BANCO · CÓDIGO · DESCRIÇÃO · QUANT. · UND · V. UNIT ·
 *   V. UNIT (BDI) · TOTAL · PESO
 *
 * - a etapa é uma faixa escura (a sub etapa, cinza), com o total e o peso dela;
 * - os botões da linha ficam numa barra com ícone e nome embaixo, que aparece
 *   no item apontado (sem mouse, sempre à mostra) — os MESMOS data-* da planilha
 *   clássica, então as ações do App são as mesmas;
 * - o total (custo, BDI e total global) é o pé da tabela, sempre à vista ao rolar.
 *
 * ⚠ NENHUM NÚMERO É CALCULADO AQUI. Tudo vem do `c = Orcamento.calcular(orc)`
 *   que o renderPlanilha já fez (a fonte única do Excel, do relatório e do
 *   laudo). O peso é a única conta: preço da linha ÷ soma das linhas, a mesma
 *   coluna que a pessoa lê ao lado (com o BDI no preço final as linhas saem a
 *   custo, e dividir pelo total com BDI faria o peso não fechar 100%).
 * ⚠ É PREFERÊNCIA DE TELA (App._plLeitura, localStorage orcapro:plLeitura): o
 *   orçamento não guarda nada disto.
 * ===================================================================== */
(function (global) {
  "use strict";

  var COLS = 12;

  function esc(s) { return Util.esc(s); }
  function ic(nome) { return (typeof Icones !== "undefined") ? Icones.get(nome, 16, "margin-right:0") : ""; }
  /* botão da barra: ícone em cima, nome embaixo (como no NT) */
  function bt(icone, rotulo, attrs, titulo, cls) {
    return '<button type="button" class="nt-bt' + (cls ? " " + cls : "") + '" ' + attrs + ' title="' + esc(titulo || rotulo) + '">' +
      ic(icone) + '<span>' + esc(rotulo) + '</span></button>';
  }
  function vazias(n, cls) { var h = ""; for (var i = 0; i < n; i++) h += '<td' + (cls ? ' class="' + cls + '"' : '') + '></td>'; return h; }
  function pct(v) { return Util.fmtNum(v, 2) + "%"; }
  /* os dois botões do LANÇAMENTO RÁPIDO (js/lancrapido.js): abrem a busca logo abaixo desta linha */
  function btLanc(etapa, sub, apos) {
    var d = esc(etapa) + "|" + esc(sub || "") + "|" + esc(apos || "");
    return bt("mais", "Composição", 'data-acao="lr-abrir" data-lr="' + d + '|composicao"', "Lançar uma COMPOSIÇÃO " + (apos ? "logo abaixo deste item" : "nesta " + (sub ? "sub etapa" : "etapa")) + ": a busca abre aqui na planilha") +
      bt("estoque", "Insumo", 'data-acao="lr-abrir" data-lr="' + d + '|insumo"', "Lançar um INSUMO " + (apos ? "logo abaixo deste item" : "nesta " + (sub ? "sub etapa" : "etapa")) + ": a busca abre aqui na planilha");
  }

  var PlanilhaNT = {
    COLS: COLS,

    /* peso de uma linha (0 quando a soma é zero) */
    peso: function (valor, soma) { return soma > 0 ? Util.num(valor) / soma * 100 : 0; },

    /* o: { lanc (estado do lançamento rápido), lancChips, sel, foco, abcDe, abcModo, licAv, anAtivo, anAbertos, recolhida(id), insSemPreco(it), travado(it) } */
    tabela: function (orc, c, o) {
      o = o || {};
      var sel = o.sel || {}, foco = o.foco || "", abcDe = o.abcDe || null, abcModo = o.abcModo || "";
      var licAv = o.licAv || null, anAtivo = !!o.anAtivo, anAbertos = o.anAbertos || {};
      var recolhida = o.recolhida || function () { return false; };
      var travado = o.travado || function () { return false; };
      var insSem = o.insSemPreco || function () { return false; };
      /* lançamento rápido aberto (App._lancRap) e os chips de base dele */
      var lanc = (o.lanc && typeof LancRapido !== "undefined") ? o.lanc : null, lancChips = o.lancChips || [];
      function lancHtml(cadeia, oculta) { return LancRapido.linhaHtml(lanc, lancChips, COLS, cadeia, oculta); }

      var soma = 0, porItem = {}, vendaEtapa = {}, porSub = {};
      c.linhas.forEach(function (L) {
        soma += Util.num(L.precoTotal);
        porItem[L.etapaIdx + "|" + L.itemIdx] = L;
        vendaEtapa[L.etapaIdx] = (vendaEtapa[L.etapaIdx] || 0) + L.precoTotal;
      });
      Util.arr(c.grupos).forEach(function (g) { porSub[g.subEtapaId] = g; });

      var nItens = c.linhas.length, nSel = 0;
      for (var k in sel) if (sel[k]) nSel++;
      var todos = nItens > 0 && nSel >= nItens;

      var h = '<table class="tbl tbl-nt"><thead><tr>' +
        '<th class="nt-c-chk"><input type="checkbox" data-acao="pl-nt-todos"' + (todos ? " checked" : "") + ' aria-label="Selecionar todos os itens" title="Selecionar todos os itens"></th>' +
        '<th class="nt-c-grip">#</th><th class="nt-c-item">Item</th><th class="nt-c-banco">Banco</th><th class="nt-c-cod">Código</th>' +
        '<th class="nt-c-desc">Descrição</th><th class="num nt-c-q">Quant.</th><th class="nt-c-und">Und</th><th class="num nt-c-vu">V. unit</th>' +
        '<th class="num nt-c-vb" title="Preço unitário com o BDI do orçamento (' + esc(Util.fmtPct(c.pct)) + ')' + (c.bdiNoPU ? '' : '. Neste orçamento o BDI incide sobre o preço final: o unitário sai a custo e o BDI entra no total global') + '">V. unit (BDI)</th>' +
        '<th class="num nt-c-tot">Total</th><th class="num nt-c-peso">Peso</th></tr></thead><tbody>';

      var nEt = orc.etapas.length;
      orc.etapas.forEach(function (e, ei) {
        if (foco && e.id !== foco) return;
        var rec = recolhida(e.id);
        var venda = Arred.valor(vendaEtapa[ei] || 0, c.modo);
        var nIt = (e.itens || []).length;
        var ehIdent = (typeof Licitacao !== "undefined" && Licitacao.ehEtapaIdentificados && Licitacao.ehEtapaIdentificados(e));
        var barraEt = btLanc(e.id, "", "") +
          bt("camadas", "Sub-etapa", 'data-add-sub="' + e.id + '"', "Dividir esta etapa em sub etapas (ex.: 1.1 Canteiro de Obras)") +
          bt("editar", "Renomear", 'data-edit-etapa="' + e.id + '"', "Renomear etapa") +
          bt("estrela", e.opcional ? "Incluir" : "Adicional", 'data-opc-etapa="' + e.id + '"', e.opcional ? "Voltar a ser parte do valor fechado da proposta" : "Marcar como ADICIONAL: na proposta esta etapa sai fora do total, como um opcional", e.opcional ? "on" : "") +
          bt("elevar", "Subir", 'data-mover-etapa="' + e.id + '|-1"' + (ei === 0 ? " disabled" : ""), "Subir etapa") +
          bt("baixar", "Descer", 'data-mover-etapa="' + e.id + '|1"' + (ei === nEt - 1 ? " disabled" : ""), "Descer etapa") +
          bt("lixeira", "Excluir", 'data-del-etapa="' + e.id + '"', "Remover etapa", "perigo");
        h += '<tr class="etapa-row nt-etapa' + (ehIdent ? " etapa-ident" : "") + '">' +
          '<td></td><td class="nt-c-grip"></td>' +
          '<td class="nt-c-item" data-toggle-etapa="' + e.id + '">' + (ei + 1) + '</td><td></td><td></td>' +
          '<td class="nt-c-desc"><span class="nt-nome" data-toggle-etapa="' + e.id + '" title="' + (rec ? "Expandir" : "Recolher") + ' esta etapa">' +
            '<span class="nt-chev" data-chevron-etapa="' + e.id + '">' + (rec ? "▸" : "▾") + '</span>' + esc(e.nome) +
            ' <small>(' + nIt + (nIt === 1 ? " item" : " itens") + ')</small></span>' +
            (ehIdent ? ' <span class="pill ident-edital">fora da planilha do órgão</span>' : '') +
            (e.opcional ? ' <span class="pill nt-adic" title="Na proposta esta etapa sai como adicional, fora do valor total">adicional</span>' : '') +
            '<div class="nt-barra nt-barra-toque">' + barraEt + '</div></td>' +
          vazias(3) + '<td class="nt-c-vb nt-c-acoes"><div class="nt-barra nt-barra-mouse">' + barraEt + '</div></td>' +
          '<td class="num nt-c-tot">' + Util.fmtMoeda(venda) + '</td><td class="num nt-c-peso">' + pct(PlanilhaNT.peso(venda, soma)) + '</td></tr>';

        var subs = Orcamento.subEtapas(e), idxDe = {}, valido = {}, soltos = [], blocos = {};
        /* zebra: conta as linhas de item e recomeça em cada etapa e em cada sub etapa (a sub etapa recolhida esconde o bloco inteiro, então a alternância não quebra) */
        var zebra = 0;
        (e.itens || []).forEach(function (it, ii) { idxDe[it.id] = ii; });
        subs.forEach(function (sx) { valido[sx.id] = true; blocos[sx.id] = []; });
        (e.itens || []).forEach(function (it) {
          var sid = (it.subEtapaId && valido[it.subEtapaId]) ? it.subEtapaId : "";
          if (sid) blocos[sid].push(it); else soltos.push(it);
        });

        function linha(it, subId) {
          var ii = idxDe[it.id], L = porItem[ei + "|" + ii] || { custoTotal: 0, precoTotal: 0, precoUnit: 0, numero: "" };
          var F = UI._fonteItem(it), temCod = !!(it.codigo && it.codigo !== "—");
          var analitico = temCod && (F.ehSinapi || F.ehPropriaDet || F.ehBaseAna);
          var cadeia = subId ? (subId + " " + e.id) : e.id;
          var recL = rec || (subId && recolhida(subId));
          var abc = abcDe ? abcDe[it.id] : "", abcFora = abcModo === "A" && abc !== "A";
          var chave = e.id + "|" + it.id, eSel = !!sel[chave];
          var trav = travado(it);
          var semPreco = !(Util.num(it.custoUnitario) > 0) || insSem(it);
          var banco = F.fonte === "PROPRIO" ? "Próprio" : (Orcamento.ehSinapi(F.fonte) ? "SINAPI" : F.rotuloFonte);
          var barra =
            (semPreco ? bt("ia", "Compor IA", 'data-acao="item-compor-ia" data-item="' + chave + '"', "Gera a composição deste item com a IA: insumos, coeficientes e o preço das bases", "ok") : "") +
            /* ⚠ VAGA DO ÓRGÃO (revisão cruzada da 1.2.537): Composição/Insumo inserem OUTRA linha e a vaga
               ficava vazia, com o número do órgão sem item. Na vaga, o botão é o "Preencher" do modo clássico
               (ocupa a vaga no mesmo lugar e com o mesmo número). */
            (it.vaga === true
              ? bt("mais", "Preencher", 'data-acao="vaga-preencher" data-item="' + chave + '"', "Busca o item na base e ocupa esta vaga, no mesmo lugar e com o mesmo número", "ok")
              : btLanc(e.id, subId, it.id)) +
            (analitico ? bt("camadas", "Analítico", 'data-ver-insumos="' + esc(it.codigo) + '" data-vi-item="' + chave + '"' + F.attrBase, "Analítico do item: os insumos e coeficientes desta composição — ver e ajustar") : "") +
            bt("nota", it.qtdPendente ? "Calcular" : "Memória", 'data-memoria="' + chave + '"', it.qtdPendente ? "CALCULAR A QUANTIDADE — descreva o serviço e o agente monta a conta" : "Memória de cálculo do quantitativo (Lei 14.133)", (it.memoriaCalculo || it.qtdPendente) ? "on" : "") +
            (typeof OrcPrecosUI !== "undefined" && OrcPrecosUI.botaoHtml(e.id, it) ? bt("dinheiro", "Cotação", 'data-acao="orcprec-cotar" data-item="' + chave + '"', "Há preço de fornecedor (cotação ou catálogo) para este item. Escolha qual usar no lugar do preço da base.") : "") +
            (anAtivo ? bt("tabela", anAbertos[it.id] ? "Fechar" : "Abrir", 'data-acao="pl-an-item" data-item="' + chave + '" aria-pressed="' + (anAbertos[it.id] ? "true" : "false") + '"', (anAbertos[it.id] ? "Fechar" : "Abrir") + " o analítico deste item na planilha") : "") +
            (trav ? '<span class="nt-trava" title="Item da planilha do órgão: não pode ser duplicado nem removido no modo licitação.">' + ic("cadeado") + '<span>Do órgão</span></span>'
              : bt("copiar", "Duplicar", 'data-acao="pl-nt-dup" data-item="' + chave + '"', "Duplicar este item logo abaixo") +
                bt("lixeira", "Excluir", 'data-del-item="' + chave + '"', "Remover item", "perigo"));
          var tags =
            (typeof MorUI !== "undefined" ? MorUI.marcaItem(e, it) : "") +
            (it.identificadoEdital && it.aCompor ? ' <span class="pill ident-edital" title="Item identificado no edital, fora da planilha do órgão.">a compor · edital</span>' : "") +
            (it.vaga === true ? ' <span class="pill vaga-pill" title="' + esc(it.vagaMotivo || "item não lido") + '">vaga do órgão</span>' : "") +
            (it.modoCusto && it.modoCusto !== "total" && Orcamento.MODOS_CUSTO[it.modoCusto] ? ' <span class="pill nt-modo" title="' + esc(Orcamento.MODOS_CUSTO[it.modoCusto].ajuda) + '">' + esc(Orcamento.MODOS_CUSTO[it.modoCusto].curto) + '</span>' : "") +
            (licAv && licAv.porItem && licAv.porItem[it.id] ? ' <span class="pill lic-alerta" title="Preço unitário com BDI acima da referência do órgão. Não bloqueia; confira.">acima do órgão</span>' : "");
          var out = '<tr class="lin nt-lin' + (abcFora ? "" : (zebra++ % 2 ? " nt-par" : "")) + (recL ? " oculta" : "") + (abcFora ? " abc-fora" : "") + (eSel ? " lin-sel" : "") + (it.vaga === true ? " lin-vaga" : "") + '" data-etapa-linhas="' + cadeia + '" data-sel="' + chave + '">' +
            '<td class="nt-c-chk"><input type="checkbox" data-acao="pl-nt-sel" data-item="' + chave + '"' + (eSel ? " checked" : "") + ' aria-label="Selecionar o item ' + esc(L.numero) + '"></td>' +
            '<td class="nt-c-grip">' + (trav ? '' : '<span class="nt-grip" draggable="true" data-nt-arrasta="' + chave + '" title="Arraste para mudar a ordem dentro da etapa">⠇⠇</span>') + '</td>' +
            '<td class="nt-c-item num-item" title="Clique para selecionar a linha. Ctrl ou Shift + clique seleciona várias.">' + esc(L.numero || Orcamento.itemNumero(ei, ii)) +
              (abc ? '<span class="abc-marca abc-' + abc.toLowerCase() + '">' + abc + '</span>' : "") + '</td>' +
            '<td class="nt-c-banco"><span class="nt-banco ' + F.pillCls + '"' + (F.fonte === "PROPRIO" ? ' title="Item sem base oficial: preço e composição são da empresa (ou do órgão, sem base informada)"' : "") + '>' + esc(banco) + '</span>' +
              (it.desonerado === true ? '<span class="nt-des" title="SINAPI — encargos COM desoneração">des.</span>' : "") + '</td>' +
            '<td class="nt-c-cod">' + (temCod
              ? '<span class="nt-cod' + (analitico ? ' cod-click" data-ver-insumos="' + esc(it.codigo) + '" data-vi-item="' + chave + '"' + F.attrBase + ' title="Clique para abrir o analítico do item"' : '"') + '>' + esc(it.codigo) + '</span>'
              : '<span class="nt-cod">—</span>') + '</td>' +
            '<td class="nt-c-desc" title="' + esc(it.descricao) + '"><span class="nt-txt">' + esc(it.descricao) + '</span>' + tags + '<div class="nt-barra">' + barra + '</div></td>' +
            '<td class="num nt-c-q"><input class="cell nt-cell' + (it.qtdPendente ? " cell-erro" : "") + '" data-edit="quantidade" data-eta="' + e.id + '" data-itm="' + it.id + '" value="' + (it.qtdPendente ? "" : Util.fmtNum(it.quantidade, 2)) + '"' +
              (trav ? ' readonly title="Item do órgão: quantidade travada no modo licitação (o preço é editável)."' : "") +
              (it.qtdPendente ? ' placeholder="pendente" title="QUANTIDADE PENDENTE — este item não está somando no total."' : "") + '></td>' +
            '<td class="nt-c-und">' + esc(Util.unidadeDe(it.unidade, orc)) + '</td>' +
            '<td class="num nt-c-vu"><input class="cell nt-cell' + (Util.num(it.custoUnitario) > 0 ? "" : " cell-erro") + '" data-edit="custoUnitario" data-eta="' + e.id + '" data-itm="' + it.id + '" value="' + Util.fmtNum(it.custoUnitario, 2) + '"' +
              (Util.num(it.custoUnitario) > 0 ? "" : ' title="SEM PREÇO — informe o custo unitário."') + '>' + UI._seloAjuste(e.id, it) +
              (typeof OrcPrecosUI !== "undefined" ? OrcPrecosUI.seloHtml(e.id, it) : "") + '</td>' +
            '<td class="num nt-c-vb">' + Util.fmtNum(L.precoUnit, 2) + '</td>' +
            '<td class="num nt-c-tot">' + Util.fmtMoeda(L.precoTotal) + '</td>' +
            '<td class="num nt-c-peso">' + pct(PlanilhaNT.peso(L.precoTotal, soma)) + '</td></tr>';
          if (F.ehSinapi && UI._insumosSemPrecoDe) {
            var nS = UI._insumosSemPrecoDe(it.codigo);
            if (nS > 0) out += '<tr class="tr-aviso-insumo' + (recL ? " oculta" : "") + (abcFora ? " abc-fora" : "") + '" data-etapa-linhas="' + cadeia + '"><td colspan="' + COLS + '">' + UI._avisoInsumoHtml(it.codigo, nS) + '</td></tr>';
          }
          if (anAtivo && anAbertos[it.id]) out += '<tr class="tr-analitico-inline' + (recL ? " oculta" : "") + (abcFora ? " abc-fora" : "") + '" data-etapa-linhas="' + cadeia + '"><td colspan="' + COLS + '">' + UI.renderAnaliticoItem(it) + '</td></tr>';
          if (lanc && LancRapido.mostraApos(lanc, "item", it.id, e.id)) out += lancHtml(cadeia, recL);
          return out;
        }

        zebra = 0;
        soltos.forEach(function (it) { h += linha(it, ""); });
        if (lanc && LancRapido.mostraApos(lanc, "fim", e.id)) h += lancHtml(e.id, rec);
        subs.forEach(function (sx, si) {
          var g = porSub[sx.id] || { numero: "", precoTotal: 0, qtdItens: 0 };
          var recS = recolhida(sx.id), lst = blocos[sx.id] || [];
          var barraS = btLanc(e.id, sx.id, "") +
            bt("editar", "Renomear", 'data-edit-sub="' + e.id + '|' + sx.id + '"', "Renomear sub etapa") +
            bt("elevar", "Subir", 'data-mover-sub="' + e.id + '|' + sx.id + '|-1"' + (si === 0 ? " disabled" : ""), "Subir sub etapa") +
            bt("baixar", "Descer", 'data-mover-sub="' + e.id + '|' + sx.id + '|1"' + (si === subs.length - 1 ? " disabled" : ""), "Descer sub etapa") +
            bt("lixeira", "Excluir", 'data-del-sub="' + e.id + '|' + sx.id + '"', "Remover sub etapa (os itens voltam para a etapa)", "perigo");
          h += '<tr class="etapa-row subetapa nt-sub' + (rec ? " oculta" : "") + '" data-etapa-linhas="' + e.id + '">' +
            '<td></td><td class="nt-c-grip"></td><td class="nt-c-item" data-toggle-etapa="' + sx.id + '">' + (g.numero ? esc(g.numero) : '<span title="Recebe o número assim que tiver o primeiro item">—</span>') + '</td><td></td><td></td>' +
            '<td class="nt-c-desc"><span class="nt-nome" data-toggle-etapa="' + sx.id + '" title="' + (recS ? "Expandir" : "Recolher") + ' esta sub etapa">' +
              '<span class="nt-chev" data-chevron-etapa="' + sx.id + '">' + (recS ? "▸" : "▾") + '</span>' + esc(sx.nome) +
              ' <small>(' + g.qtdItens + (g.qtdItens === 1 ? " item" : " itens") + ')</small></span><div class="nt-barra nt-barra-toque">' + barraS + '</div></td>' +
            vazias(3) + '<td class="nt-c-vb nt-c-acoes"><div class="nt-barra nt-barra-mouse">' + barraS + '</div></td>' +
            '<td class="num nt-c-tot">' + Util.fmtMoeda(g.precoTotal) + '</td><td class="num nt-c-peso">' + pct(PlanilhaNT.peso(g.precoTotal, soma)) + '</td></tr>';
          if (!lst.length) h += '<tr data-etapa-linhas="' + sx.id + ' ' + e.id + '"' + ((rec || recS) ? ' class="oculta"' : "") + '><td colspan="' + COLS + '" class="nt-vazia">Sub etapa ainda sem itens — use <b>Composição</b> ou <b>Insumo</b> na barra da linha acima.</td></tr>';
          zebra = 0;
          lst.forEach(function (it) { h += linha(it, sx.id); });
          if (lanc && LancRapido.mostraApos(lanc, "sub", sx.id, e.id)) h += lancHtml(sx.id + " " + e.id, rec || recS);
        });
      });
      /* ⚠ O TOTAL FICA SEMPRE À VISTA. No NT ele fecha a lista; aqui ele é o pé da tabela, preso no fim
         da caixa que rola (css #main.pl-fixa … tfoot), porque o Rogério pediu em 08/11/2026 que títulos e
         total não sumissem ao rolar um orçamento de 461 itens (js/plfixa.js). Mesmos números do motor. */
      var parcial = (typeof Orcamento !== "undefined" && Orcamento.avisoTotalParcial) ? Orcamento.avisoTotalParcial(orc) : "";   /* peça sem SINAPI ainda sem preço */
      h += '</tbody><tfoot><tr class="nt-total"><td colspan="' + COLS + '"><div class="nt-totais">' +
        '<div class="nt-tq">' + c.qtdItens + (c.qtdItens === 1 ? " item" : " itens") + " em " + c.qtdEtapas + (c.qtdEtapas === 1 ? " etapa" : " etapas") + (parcial ? ' <b style="color:var(--perigo,#b42318)">' + esc(parcial) + '</b>' : "") + '</div>' +
        '<div class="nt-tl"><span>Custo total:</span><b>' + Util.fmtMoeda(c.custoDireto) + '</b></div>' +
        '<div class="nt-tl nt-tl-bdi"><span>BDI (' + esc(Util.fmtPct(c.pct)) + ')' + (c.bdiNoPU ? '' : ' no preço final') + ':</span><b>' + Util.fmtMoeda(c.bdiValor) + '</b></div>' +
        '<div class="nt-tg"><span>' + (parcial ? "Total parcial:" : "Total global:") + '</span><b>' + Util.fmtMoeda(c.precoVenda) + '</b></div>' +
        '</div></td></tr></tfoot></table>';
      return h;
    },

    /* ARRASTAR PARA REORDENAR (só dentro da mesma etapa). Puro: devolve o que fazer.
       origem/alvo = "etapaId|itemId"; metade = "cima" | "baixo" do alvo. */
    planoArraste: function (origem, alvo, metade) {
      var a = String(origem || "").split("|"), b = String(alvo || "").split("|");
      if (a.length !== 2 || b.length !== 2 || !a[1] || !b[1]) return { ok: false, motivo: "linha inválida" };
      if (a[0] !== b[0]) return { ok: false, motivo: "outra etapa" };
      if (a[1] === b[1]) return { ok: false, motivo: "mesma linha" };
      return { ok: true, etapaId: a[0], itemId: a[1], alvoId: b[1], antes: metade === "cima" };
    },
    /* aplica o plano no orçamento: inserirApos(item, alvo) e, se era para ficar ANTES, passa o alvo
       para depois dele (a troca só desses dois mantém a ordem dos demais) */
    aplicarArraste: function (orc, p) {
      if (!p || !p.ok) return false;
      Orcamento.inserirApos(orc, p.etapaId, p.itemId, p.alvoId);
      if (p.antes) Orcamento.inserirApos(orc, p.etapaId, p.alvoId, p.itemId);
      return true;
    }
  };

  /* fiação do arrastar (no navegador). Mesmo caminho do ▲▼ da planilha clássica:
     muda a ordem, persistir() e render(). Item do órgão não tem alça. */
  if (typeof document !== "undefined" && document.addEventListener) {
    var arrasto = "";
    document.addEventListener("dragstart", function (ev) {
      var g = ev.target && ev.target.closest ? ev.target.closest("[data-nt-arrasta]") : null;
      if (!g) return;
      arrasto = g.getAttribute("data-nt-arrasta");
      try { ev.dataTransfer.effectAllowed = "move"; ev.dataTransfer.setData("text/plain", arrasto); } catch (e1) {}
      var tr = g.closest("tr"); if (tr) tr.classList.add("nt-arrastando");
    });
    document.addEventListener("dragover", function (ev) {
      if (!arrasto) return;
      var tr = ev.target && ev.target.closest ? ev.target.closest("tr.nt-lin[data-sel]") : null;
      if (!tr) return;
      ev.preventDefault();
      var r = tr.getBoundingClientRect(), cima = ev.clientY < r.top + r.height / 2;
      Array.prototype.forEach.call(document.querySelectorAll(".nt-alvo-cima,.nt-alvo-baixo"), function (x) { x.classList.remove("nt-alvo-cima", "nt-alvo-baixo"); });
      tr.classList.add(cima ? "nt-alvo-cima" : "nt-alvo-baixo");
    });
    document.addEventListener("dragend", function () {
      arrasto = "";
      Array.prototype.forEach.call(document.querySelectorAll(".nt-alvo-cima,.nt-alvo-baixo,.nt-arrastando"), function (x) { x.classList.remove("nt-alvo-cima", "nt-alvo-baixo", "nt-arrastando"); });
    });
    document.addEventListener("drop", function (ev) {
      if (!arrasto) return;
      var tr = ev.target && ev.target.closest ? ev.target.closest("tr.nt-lin[data-sel]") : null;
      var origem = arrasto; arrasto = "";
      if (!tr || typeof App === "undefined" || !App.orcAtual) return;
      ev.preventDefault();
      var r = tr.getBoundingClientRect();
      var p = PlanilhaNT.planoArraste(origem, tr.getAttribute("data-sel"), ev.clientY < r.top + r.height / 2 ? "cima" : "baixo");
      if (!p.ok) { if (p.motivo === "outra etapa" && typeof UI !== "undefined") UI.toast("Arraste dentro da mesma etapa. Para levar a outra etapa, selecione o item e use \"Mover\".", "erro"); return; }
      PlanilhaNT.aplicarArraste(App.orcAtual, p);
      App.persistir(); App.render();
    });
  }

  global.PlanilhaNT = PlanilhaNT;
  if (typeof module !== "undefined" && module.exports) module.exports = PlanilhaNT;
})(typeof window !== "undefined" ? window : this);
