/* =====================================================================
 * basesauto.js — TODOS OS BANCOS DE COMPOSIÇÕES INSTALADOS SOZINHOS
 *
 * Pedido do Rogério (14/12/2026): "deve ficar instalado em todos os usuários
 * todos os nossos bancos de dados de composições que já temos, pois às vezes
 * o usuário não sabe instalar — isso deve ser automático, sem ninguém ter que
 * fazer nada". Antes cada banco estadual (SETOP, SEINFRA, ORSE, SICRO…) só
 * existia para quem abria Tabelas e clicava em Instalar.
 *
 * Este arquivo é o MOTOR: decide O QUE instalar. Quem instala é
 * App._basesAuto (js/app.js), pelo MESMO Bases.instalar do botão de Tabelas —
 * a mesma conferência de arquivo, a mesma gravação.
 *
 * Regras (cada uma impede um defeito):
 * - ⚠ BANCO QUE A PESSOA REMOVEU NÃO VOLTA. Reinstalar sozinho o que ela tirou
 *   seria desfazer a decisão dela toda vez que o app abre.
 * - ⚠ SINAPI DESONERADA FICA DE FORA: é a MESMA tabela de códigos da SINAPI em
 *   outro regime. Ativa junto, a busca mostraria o 87401 duas vezes, com dois
 *   preços, e o orçamento misturaria os regimes sem ninguém perceber. Regime é
 *   decisão do orçamento (Tabelas / edital), não da instalação.
 * - Banco por estado (eixo "uf": SICRO) entra no estado do usuário; se o
 *   servidor diz quais estados existem e o dele não está, não instala o de
 *   outro estado no lugar.
 * - Só banco com fonte conectada (BasesCat.avaliar → podeUsar).
 * - Banco de OUTRO estado instala, mas fica desligado na sessão (Bases.carregar,
 *   setInativaPorUf) — preço regional errado em proposta é bug de valor. Ele
 *   entra quando o orçamento for daquele estado.
 * ===================================================================== */
(function (global) {
  "use strict";

  function up(s) { return String(s || "").toUpperCase(); }

  /* fora da instalação automática, com o porquê no cabeçalho */
  var FORA = { SINAPI: 1, SINAPI_DES: 1, PROPRIA: 1 };

  var BasesAuto = {
    FORA: FORA,

    /* ctx = { instaladas: [{fonte, catId}], recusadas: {ID:1}, uf: "MG",
               avaliar(e) → {podeUsar}, selPadrao(id) → sel, opcoesUf(e) → ["MG",…] | [] }
       → [{ catId, nome, sel, pesoMb }] na ordem do catálogo */
    plano: function (catalogo, ctx) {
      ctx = ctx || {};
      var tem = {}, nao = {}, uf = up(ctx.uf), out = [];
      (ctx.instaladas || []).forEach(function (b) { if (b) { tem[up(b.catId || b.fonte)] = 1; tem[up(b.fonte)] = 1; } });
      for (var k in (ctx.recusadas || {})) if (ctx.recusadas[k]) nao[up(k)] = 1;
      (catalogo || []).forEach(function (e) {
        var id = up(e && e.id);
        if (!id || FORA[id] || e.principal || !e.entrega || e.entrega.autoral) return;
        if (tem[id] || nao[id]) return;
        if (ctx.avaliar && !(ctx.avaliar(e) || {}).podeUsar) return;
        var sel = (ctx.selPadrao && ctx.selPadrao(e.id)) || {};
        var porUf = (e.eixos || []).some(function (x) { return x.id === "uf"; });
        if (porUf) {
          if (!uf) return;
          var ops = (ctx.opcoesUf && ctx.opcoesUf(e)) || [];
          if (ops.length && ops.map(up).indexOf(uf) < 0) return;
          sel.uf = uf;
        }
        /* "mais recente": a competência anda com a atualização automática */
        if (Object.prototype.hasOwnProperty.call(sel, "competencia")) sel.competencia = "";
        out.push({ catId: e.id, nome: String(e.nome || e.id), sel: sel, pesoMb: e.pesoMb || 0 });
      });
      return out;
    },

    /* recado final: o que entrou e onde fica — nunca "tudo instalado" quando faltou algum */
    recado: function (feitos, falhas) {
      feitos = feitos || []; falhas = falhas || [];
      if (!feitos.length) return "";
      return "Bancos de composições instalados automaticamente: " + feitos.join(", ") + ". " +
        "Ficam em Tabelas; os de outro estado entram quando o orçamento for daquele estado." +
        (falhas.length ? " Ainda faltam " + falhas.join(", ") + " — o app tenta de novo na próxima vez que abrir." : "");
    }
  };

  global.BasesAuto = BasesAuto;
  if (typeof module !== "undefined" && module.exports) module.exports = BasesAuto;
})(typeof window !== "undefined" ? window : this);
