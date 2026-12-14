/* =====================================================================
 * lancrapido.js — LANÇAMENTO RÁPIDO DE ITEM DENTRO DA PLANILHA (modo leitura)
 *
 * Pedido do Rogério (14/12/2026), com prints do NT Orça: "o que eu queria era
 * isso aí, pra colocar os itens mais rápidos" — e "não quero que você copie
 * nada de cor dele". Na barra da linha, Composição ou Insumo abre uma linha de
 * busca LOGO ABAIXO daquele item, dentro da tabela: tipo, base, campo de busca
 * e a lista de resultados. Escolheu (clique ou Enter), o item entra depois da
 * linha e a busca continua aberta para o próximo. Esc fecha.
 *
 * Este arquivo é o MOTOR: estado, filtro, lista e HTML. Não grava nada.
 * Quem insere no orçamento é App._lancarItem (js/app.js) — o MESMO caminho da
 * busca completa (limite do plano, preço zerado, vaga, inserir logo abaixo),
 * para a regra de preço não divergir entre as duas portas.
 * ⚠ Cores: só os tokens do OrçaPRO (css/app.css, bloco "LANÇAMENTO RÁPIDO").
 * ===================================================================== */
(function (global) {
  "use strict";

  var TIPOS = { composicao: "Composição", insumo: "Insumo" };
  var MAX = 30;

  function esc(s) { return Util.esc(s); }
  function up(s) { return String(s || "").toUpperCase(); }

  /* "04/2026", "2026-04" e "2026-04-01" são o MESMO mês → "2026-04" ("" se não for mês) */
  function iso(c) {
    c = String(c || "").trim();
    var m = /^(\d{2})[\/\-](\d{4})$/.exec(c); if (m) return m[2] + "-" + m[1];
    m = /^(\d{4})-(\d{2})/.exec(c); return m ? (m[1] + "-" + m[2]) : "";
  }

  var LancRapido = {
    TIPOS: TIPOS,
    MAX: MAX,
    iso: iso,
    fmtMes: function (c) { var i = iso(c); return i ? i.slice(5) + "/" + i.slice(0, 4) : String(c || ""); },

    /* ===== MÊS DE REFERÊNCIA DE CADA BASE =====
       Pedido do Rogério (14/12/2026), olhando a busca: "deveria ter a opção de escolher o mês de
       referência de cada". Para cada base ativa do orçamento, os meses que dá para usar:
       - SINAPI: os que existem no disco/espelho para a UF carregada (App._compsPorUf);
       - base com histórico (desonerada, SICRO, SETOP, SUDECAP, ORSE…): os que alguma fonte DIZ ter
         (BasesCat.competenciasConhecidas — o mesmo do painel "Bases exigidas pelo edital");
       - as demais: só o mês instalado (acao "fixo"; a tela mostra, não oferece troca).
       ⚠ Nunca oferece mês que ninguém anunciou: escolher e não achar o arquivo seria pior que não
         oferecer. O mês em uso entra sempre, mesmo que nenhuma fonte o liste.
       ctx = { excluidas, compsPorUf, temHistorico(catId), conhecidas(catId, uf, regime) }
       → [{ fonte, catId, rotulo, uf, regime, atual, opcoes:[iso, mais novo primeiro], acao }] */
    mesesDasBases: function (lista, ctx) {
      ctx = ctx || {};
      var fora = {}, out = [], visto = {};
      (ctx.excluidas || []).forEach(function (f) { fora[up(f)] = 1; });
      (lista || []).forEach(function (b) {
        var f = up(b && b.fonte);
        if (!f || !b.ativa || fora[f] || visto[f]) return;
        visto[f] = 1;
        var cat = up(b.catId || f), uf = up(b.uf), atual = iso(b.competencia);
        var regime = b.desonerado === true ? "desonerado" : (b.desonerado === false ? "onerado" : "");
        var acao = "fixo", lst = [];
        if (f === "SINAPI") { acao = "sinapi"; lst = (ctx.compsPorUf && ctx.compsPorUf[uf]) || []; }
        else if (ctx.temHistorico && ctx.temHistorico(cat)) { acao = "historico"; lst = (ctx.conhecidas && ctx.conhecidas(cat, uf, regime)) || []; }
        var ops = [];
        lst.concat(atual ? [atual] : []).forEach(function (c) { var i = iso(c); if (i && ops.indexOf(i) < 0) ops.push(i); });
        ops.sort(function (a, z) { return a < z ? 1 : (a > z ? -1 : 0); });
        if (ops.length < 2) acao = "fixo";
        out.push({ fonte: f, catId: cat, rotulo: String(b.label || f), uf: uf, regime: regime, atual: atual, opcoes: ops, acao: acao });
      });
      return out;
    },

    /* um seletor por base (ou o mês escrito, quando não há troca). attr = nome do data-* que a tela escuta */
    mesesHtml: function (meses, attr) {
      if (!meses || !meses.length) return "";
      return meses.map(function (m) {
        var nome = esc(m.rotulo) + (m.uf ? " " + esc(m.uf) : "");
        if (m.acao === "fixo") return '<span class="mes-base" title="Só este mês está disponível para esta base">' + nome + ' <b>' + esc(m.atual ? LancRapido.fmtMes(m.atual) : "—") + '</b></span>';
        return '<label class="mes-base">' + nome + ' <select ' + attr + '="' + esc(m.fonte) + '" aria-label="Mês de referência da ' + nome + '">' +
          m.opcoes.map(function (c) { return '<option value="' + esc(c) + '"' + (c === m.atual ? " selected" : "") + '>' + esc(LancRapido.fmtMes(c)) + '</option>'; }).join("") +
          '</select></label>';
      }).join("");
    },

    /* estado novo. destino: etapa (obrigatória), sub (""), apos (id do item; "" = fim da etapa/sub) */
    novo: function (etapa, sub, apos, tipo, fonte) {
      if (!etapa) return null;
      return { etapa: String(etapa), sub: String(sub || ""), apos: String(apos || ""),
        tipo: TIPOS[tipo] ? tipo : "composicao", fonte: up(fonte), termo: "", qtd: "" };
    },

    /* onde a linha de busca aparece. Devolve true quando ela vai logo depois de:
       - "item":  o item `id` (apos === id)
       - "fim":   a lista de itens soltos da etapa `id` (sem sub e sem apos)
       - "sub":   a lista da sub etapa `id` (sem apos) */
    mostraApos: function (est, onde, id, etapaId) {
      if (!est || !id) return false;
      if (onde === "item") return est.apos === id && (!etapaId || est.etapa === etapaId);
      if (onde === "fim") return !est.apos && !est.sub && est.etapa === id;
      if (onde === "sub") return !est.apos && est.sub === id && (!etapaId || est.etapa === etapaId);
      return false;
    },

    /* chips de base: "Todas" + as bases instaladas e ativas que o orçamento não desmarcou.
       lista = Bases.lista() ([{fonte,label,ativa}]); excluidas = cfg.basesExcluidas */
    chips: function (lista, excluidas) {
      var fora = {};
      (excluidas || []).forEach(function (f) { fora[up(f)] = 1; });
      var out = [{ fonte: "", rotulo: "Todas" }], visto = {};
      (lista || []).forEach(function (b) {
        var f = up(b && b.fonte);
        if (!f || !b.ativa || fora[f] || visto[f]) return;
        visto[f] = 1;
        out.push({ fonte: f, rotulo: String(b.label || f), mes: iso(b.competencia) });
      });
      return out;
    },

    /* filtro do Bases.buscar. A base escolhida que saiu da lista (desmarcada ou
       desinstalada) volta a "Todas" — filtrar por algo que não está ali devolveria
       lista vazia e a pessoa acharia que o item não existe. */
    filtro: function (est, chips, excluidas) {
      var fonte = est && est.fonte || "";
      if (fonte && !(chips || []).some(function (c) { return c.fonte === fonte; })) fonte = "";
      return { max: MAX, fonte: fonte, excluirFontes: (excluidas && excluidas.length) ? excluidas : null,
        tipo: est && TIPOS[est.tipo] ? est.tipo : "composicao", desonerado: null };
    },

    /* resultado do Bases.buscar → linhas da lista (sem item, sem código: fora) */
    normalizar: function (res, max) {
      var out = [], lim = max || MAX;
      (res || []).forEach(function (r) {
        if (out.length >= lim || !r || !r.item || !r.item.codigo) return;
        var it = r.item, cu = Util.num(it.custoUnitario);
        out.push({ pick: String(it.codigo) + "|" + String(r.fonte || "SINAPI"), codigo: String(it.codigo),
          descricao: String(it.descricao || ""), unidade: String(it.unidade || ""), preco: cu,
          semPreco: !!r.semPrecoUF || !(cu > 0), rotulo: String(r.label || r.fonte || ""), cor: String(r.cor || "sinapi") });
      });
      return out;
    },

    /* seta para cima/baixo na lista, sem dar a volta (no fim, fica no fim) */
    mover: function (i, delta, n) {
      if (!(n > 0)) return -1;
      var j = (i < 0 ? (delta > 0 ? -1 : n) : i) + delta;
      return Math.max(0, Math.min(n - 1, j));
    },

    placeholder: function (est, chips) {
      var nome = "todas as bases";
      (chips || []).forEach(function (c) { if (c.fonte && c.fonte === (est && est.fonte)) nome = c.rotulo; });
      return "Buscar " + (est && est.tipo === "insumo" ? "insumo" : "composição") + " em " + nome + " (código ou descrição)…";
    },

    /* a linha inteira da tabela (colspan) */
    linhaHtml: function (est, chips, cols, cadeia, oculta) {
      var tipos = "";
      for (var k in TIPOS) {
        tipos += '<button type="button" class="lr-tipo' + (est.tipo === k ? " on" : "") + '" data-acao="lr-tipo" data-tipo="' + k + '" aria-pressed="' + (est.tipo === k ? "true" : "false") + '">' + TIPOS[k] + '</button>';
      }
      var ch = (chips || []).map(function (c) {
        var on = (c.fonte || "") === (est.fonte || "");
        return '<button type="button" class="lr-chip' + (on ? " on" : "") + '" data-acao="lr-fonte" data-fonte="' + esc(c.fonte) + '" aria-pressed="' + (on ? "true" : "false") + '"' +
          (c.mes ? ' title="Mês de referência: ' + esc(LancRapido.fmtMes(c.mes)) + '"' : "") + '>' + esc(c.rotulo) + (c.mes ? ' <small>' + esc(LancRapido.fmtMes(c.mes)) + '</small>' : "") + '</button>';
      }).join("") + '<button type="button" class="lr-chip lr-outras" data-acao="lr-avancada" title="Abre a busca completa: outro banco, outro estado, oneração e instalar bases">+ Outras</button>';
      return '<tr class="nt-lanc' + (oculta ? " oculta" : "") + '"' + (cadeia ? ' data-etapa-linhas="' + esc(cadeia) + '"' : "") + '><td colspan="' + cols + '">' +
        '<div class="lr-caixa" role="search">' +
          '<div class="lr-topo">' +
            '<div class="lr-tipos" role="group" aria-label="Tipo de item">' + tipos + '</div>' +
            '<div class="lr-chips" role="group" aria-label="Banco de preços">' + ch + '</div>' +
            '<span class="lr-acoes">' +
              '<button type="button" class="lr-link" data-acao="lr-avancada" title="Busca completa (filtros de banco, estado e oneração)">Avançada</button>' +
              '<button type="button" class="lr-link lr-x" data-acao="lr-fechar" title="Fechar (Esc)" aria-label="Fechar a busca">✕</button>' +
            '</span>' +
          '</div>' +
          (function () {
            var sel = null;
            (chips || []).forEach(function (c) { if (c.fonte && c.fonte === est.fonte && c.meses) sel = c.meses; });
            return sel ? '<div class="lr-meses"><span>Mês de referência:</span>' + LancRapido.mesesHtml([sel], "data-lr-mes") + '</div>' : "";
          })() +
          '<div class="lr-campos">' +
            '<input id="lr-q" class="lr-q" autocomplete="off" spellcheck="false" value="' + esc(est.termo) + '" placeholder="' + esc(LancRapido.placeholder(est, chips)) + '" aria-label="Buscar item" aria-controls="lr-res">' +
            '<input id="lr-qtd" class="lr-qtd" autocomplete="off" inputmode="decimal" value="' + esc(est.qtd) + '" placeholder="Quant." title="Quantidade do item (pode deixar em branco e preencher depois na planilha)" aria-label="Quantidade">' +
          '</div>' +
          '<div id="lr-res" class="lr-res" role="listbox">' + LancRapido.dicaHtml(est.termo) + '</div>' +
        '</div></td></tr>';
    },

    dicaHtml: function (termo) {
      return '<div class="lr-dica">' + (String(termo || "").trim().length < 2
        ? "Digite ao menos 2 letras. <b>↑ ↓</b> escolhem, <b>Enter</b> lança logo abaixo, <b>Esc</b> fecha."
        : "Procurando…") + '</div>';
    },

    resultadosHtml: function (lista, ativo, termo) {
      if (String(termo || "").trim().length < 2) return LancRapido.dicaHtml(termo);
      if (!lista || !lista.length) {
        return '<div class="lr-dica">Nada encontrado para "' + esc(termo) + '" nesta base. Tente outra base, o outro tipo ou a busca <button type="button" class="lr-link" data-acao="lr-avancada">Avançada</button>.</div>';
      }
      return lista.map(function (r, i) {
        return '<div class="lr-item' + (i === ativo ? " on" : "") + '" role="option" aria-selected="' + (i === ativo ? "true" : "false") + '" data-acao="lr-pick" data-pick="' + esc(r.pick) + '" data-i="' + i + '">' +
          '<span class="lr-cod">' + esc(r.codigo) + '</span>' +
          '<span class="lr-desc">' + esc(r.descricao) + '</span>' +
          '<span class="lr-und">' + esc(Util.unidadeExibir ? Util.unidadeExibir(r.unidade) : r.unidade) + '</span>' +
          '<span class="lr-preco' + (r.semPreco ? " sem" : "") + '"' + (r.semPreco ? ' title="Sem preço nesta base: ao escolher, informe o custo unitário"' : "") + '>' + (r.semPreco ? "sem preço" : Util.fmtMoeda(r.preco)) + '</span>' +
          '<span class="pill lr-base ' + esc(r.cor) + '">' + esc(r.rotulo) + '</span></div>';
      }).join("");
    }
  };

  global.LancRapido = LancRapido;
  if (typeof module !== "undefined" && module.exports) module.exports = LancRapido;
})(typeof window !== "undefined" ? window : this);
