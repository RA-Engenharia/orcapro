/* =====================================================================
 * orcconferencia.js — CONFERÊNCIA ANTES DE ENVIAR (motor)
 *
 * Um raio-x do orçamento num lugar só, antes de gerar a proposta. Cada conferência
 * já existia espalhada (itens sem preço trava a finalização, a faixa do BDI vira um
 * toast ao salvar, os avisos da licitação ficam no painel da licitação); quem vai
 * protocolar quer UMA lista: o que é erro, o que é para conferir, e onde está.
 *
 * ⚠ SÓ LÊ. Nenhuma conferência corrige nada sozinha.
 * ⚠ RECADO QUE MENTE É PIOR QUE NENHUM. Conferência que não pôde rodar (sem a base
 *   instalada, sem o módulo de licitação) vai para `naoVerificadas` com o motivo —
 *   nunca some, e a tela nunca diz "tudo certo" sem dizer o que ficou de fora.
 * ⚠ DUPLICADO É "CONFIRA", NÃO ERRO. Medido em 14/12/2026 numa base real: 53 repetições
 *   dentro da mesma etapa em 43 orçamentos, e parte delas é legítima (mesmo serviço em
 *   locais diferentes; planilha do órgão que repete item). Por isso conta só dentro da
 *   mesma etapa E sub-etapa, e item travado da planilha do órgão não entra (é do órgão).
 * ⚠ AS PARCELAS (MO+MAT+EQ) SEGUEM O MODO DE CUSTO do item: "só MO" compara com a MO,
 *   "só MAT+EQ" com MAT+EQ — a mesma regra do Orcamento.calcular.
 * Motor puro, ES5, Node-testável: tools/test-orcconferencia.js.
 * ===================================================================== */
(function (global) {
  "use strict";

  function txt(v) { return v == null ? "" : String(v); }
  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function num(v) { v = Number(v); return isFinite(v) ? v : 0; }
  function norm(s) {
    if (global.Util && Util.normalizar) return Util.normalizar(s);
    return txt(s).toLowerCase().replace(/\s+/g, " ").trim();
  }
  function unk(u) { return (global.Util && Util.unidadeChave) ? Util.unidadeChave(u) : norm(u).replace(/[^a-z0-9]/g, ""); }
  function fmtPct(v) { return (global.Util && Util.fmtNum) ? Util.fmtNum(v, 2) + "%" : num(v).toFixed(2) + "%"; }

  var TOM_ORDEM = { erro: 0, alerta: 1, info: 2 };

  function ocorr(L, detalhe) {
    return { numero: txt(L.numero), etapaId: txt(L.etapaId), itemId: txt(L.itemId), codigo: txt(L.codigo), descricao: txt(L.descricao), detalhe: detalhe || "" };
  }

  var OrcConferencia = {};

  /* opts:
       resolver(fonte, codigo) → item da base | null   (sem ele, a unidade × base não é conferida)
       tipoObra                → chave de Bdi.FAIXAS_TCU (padrão: edificacoes)
     Devolve { grupos:[{chave,tom,titulo,texto,ocorrencias:[…]}], contagem:{erro,alerta,info}, verificadas:[…], naoVerificadas:[{chave,motivo}], ok } */
  OrcConferencia.conferir = function (orc, opts) {
    opts = opts || {};
    var O = global.Orcamento, grupos = [], verificadas = [], naoVer = [];
    if (!orc || !O || !O.calcular) return { grupos: [], contagem: { erro: 0, alerta: 0, info: 0 }, verificadas: [], naoVerificadas: [{ chave: "tudo", motivo: "Orçamento ou motor de cálculo indisponível." }], ok: false };
    var calc = O.calcular(orc), linhas = arr(calc.linhas);
    function add(g) { if (g.ocorrencias && !g.ocorrencias.length && !g.semItens) return; grupos.push(g); }
    function travado(it) { try { return !!(O._travadoOrgao && O._travadoOrgao(orc, it)); } catch (e) { return false; } }

    /* 1) itens sem preço — a mesma régua que trava a finalização */
    verificadas.push("sem-preco");
    var semPreco = O.itensSemPreco ? O.itensSemPreco(orc) : [];
    var porNum = {}; linhas.forEach(function (L) { porNum[L.numero] = L; });
    add({ chave: "sem-preco", tom: "erro", titulo: "Itens sem preço",
      texto: "Custo unitário zerado. A proposta não pode ser finalizada assim: cote e preencha, ou retire o item.",
      ocorrencias: semPreco.map(function (s) { return ocorr(porNum[s.numero] || s, ""); }) });

    /* 2) quantidade zerada (fora da etapa opcional) */
    verificadas.push("qtd-zero");
    add({ chave: "qtd-zero", tom: "erro", titulo: "Itens com quantidade zero",
      texto: "Item com quantidade zero não entra no valor, mas sai na planilha. Informe a quantidade ou retire o item.",
      ocorrencias: linhas.filter(function (L) { return !L.opcional && !(num(L.quantidade) > 0); }).map(function (L) { return ocorr(L, ""); }) });

    /* 3) BDI */
    verificadas.push("bdi");
    var pct = num(orc.bdi && orc.bdi.percentual);
    if (!(pct > 0)) {
      add({ chave: "bdi-zero", tom: "alerta", titulo: "BDI zerado", semItens: true, ocorrencias: [],
        texto: "O orçamento está sem BDI: o preço de venda é igual ao custo, sem lucro, administração e impostos. Se for intencional, ignore; senão, defina o BDI em Parâmetros." });
    } else if (global.Bdi && Bdi.avisoFaixa && Bdi.FAIXAS_TCU) {
      var tipo = opts.tipoObra && Bdi.FAIXAS_TCU[opts.tipoObra] ? opts.tipoObra : "edificacoes";
      var aviso = Bdi.avisoFaixa(pct, tipo);
      if (aviso) add({ chave: "bdi-faixa", tom: "alerta", titulo: "BDI fora da faixa do TCU", semItens: true, ocorrencias: [], texto: aviso });
    } else {
      naoVer.push({ chave: "bdi-faixa", motivo: "Tabela de faixas do TCU indisponível." });
    }

    /* 4) duplicados na mesma etapa e sub-etapa */
    verificadas.push("duplicado");
    var vistos = {}, dup = [];
    linhas.forEach(function (L) {
      var it = L.item || {};
      if (!txt(L.codigo).trim() || travado(it)) return;
      var k = L.etapaId + "|" + (L.subEtapaId || "") + "|" + txt(L.codigo).trim() + "|" + norm(L.descricao) + "|" + unk(L.unidade);
      if (vistos[k]) { if (vistos[k].n === 1) dup.push(ocorr(vistos[k].L, "primeira ocorrência")); vistos[k].n++; dup.push(ocorr(L, "repete o item " + vistos[k].L.numero)); }
      else vistos[k] = { L: L, n: 1 };
    });
    add({ chave: "duplicado", tom: "alerta", titulo: "Itens repetidos na mesma etapa",
      texto: "Mesmo código, descrição e unidade duas vezes no mesmo grupo. Pode ser intencional (locais diferentes); se não for, some as quantidades num item só.",
      ocorrencias: dup });

    /* 5) parcelas MO+MAT+EQ × custo unitário */
    verificadas.push("parcelas");
    add({ chave: "parcelas", tom: "alerta", titulo: "Parcelas que não fecham com o custo unitário",
      texto: "A soma de mão de obra, material e equipamento do item é diferente do custo unitário. A curva ABC, o resumo por parcela e o analítico vão mostrar um valor e a planilha outro.",
      ocorrencias: linhas.filter(function (L) {
        var it = L.item || {}, mo = num(it.custoMO), mat = num(it.custoMAT), eq = num(it.custoEQ);
        if (!(mo + mat + eq > 0)) return false;
        var esp = it.modoCusto === "mo" ? mo : (it.modoCusto === "matEq" ? mat + eq : mo + mat + eq);
        return Math.abs(esp - num(it.custoUnitario)) > 0.011;
      }).map(function (L) {
        var it = L.item, mo = num(it.custoMO), mat = num(it.custoMAT), eq = num(it.custoEQ);
        var esp = it.modoCusto === "mo" ? mo : (it.modoCusto === "matEq" ? mat + eq : mo + mat + eq);
        return ocorr(L, "parcelas somam " + esp.toFixed(2).replace(".", ",") + "; custo unitário " + num(it.custoUnitario).toFixed(2).replace(".", ","));
      }) });

    /* 6) unidade do item × unidade da base */
    if (typeof opts.resolver === "function") {
      verificadas.push("unidade-base");
      var semBase = 0;
      add({ chave: "unidade-base", tom: "alerta", titulo: "Unidade diferente da base de preço",
        texto: "O item está numa unidade e a composição da base em outra. O preço unitário da base vale para a unidade dela: confira a quantidade ou troque a unidade.",
        ocorrencias: linhas.filter(function (L) {
          var it = L.item || {}, f = txt(it.baseFonte || it.origem).toUpperCase(), c = txt(L.codigo).trim();
          if (!c || !f || f === "PROPRIO" || f === "PROPRIA") return false;
          var bi = null; try { bi = opts.resolver(f, c); } catch (e) { bi = null; }
          if (!bi) { semBase++; return false; }
          return unk(bi.unidade) && unk(L.unidade) && unk(bi.unidade) !== unk(L.unidade);
        }).map(function (L) {
          var it = L.item, bi = opts.resolver(txt(it.baseFonte || it.origem).toUpperCase(), txt(L.codigo).trim());
          return ocorr(L, "item em " + txt(L.unidade) + "; base em " + txt(bi.unidade));
        }) });
      if (semBase) naoVer.push({ chave: "unidade-base", motivo: semBase + " item(ns) com código de uma base que não está instalada agora: a unidade deles não foi conferida." });
    } else {
      naoVer.push({ chave: "unidade-base", motivo: "Bases de preço indisponíveis: a unidade dos itens contra a base não foi conferida." });
    }

    /* 7) licitação: os avisos que já existem, trazidos para cá */
    var L0 = global.Licitacao;
    if (L0 && L0.ativo && L0.ativo(orc)) {
      verificadas.push("licitacao");
      var av = null; try { av = L0.avisos(orc); } catch (e) { av = null; }
      if (!av) naoVer.push({ chave: "licitacao", motivo: "Os avisos da licitação não puderam ser calculados." });
      else arr(av.resumo).forEach(function (r) {
        var tom = r.tom === "erro" ? "erro" : (r.tom === "alerta" ? "alerta" : "info");
        var oc = r.chave === "itens" ? arr(av.itens).map(function (a) { return { numero: txt(a.numero), itemId: txt(a.itemId), codigo: txt(a.codigo), descricao: txt(a.descricao), detalhe: "acima da referência em " + fmtPct(a.excessoPct) }; }) : [];
        grupos.push({ chave: "licitacao-" + txt(r.chave), tom: tom, titulo: "Licitação", texto: txt(r.texto), ocorrencias: oc, semItens: !oc.length });
      });
    }

    grupos.sort(function (a, b) { return TOM_ORDEM[a.tom] - TOM_ORDEM[b.tom]; });
    var cont = { erro: 0, alerta: 0, info: 0 };
    grupos.forEach(function (g) { cont[g.tom]++; });
    return { grupos: grupos, contagem: cont, verificadas: verificadas, naoVerificadas: naoVer, itens: linhas.length,
      ok: cont.erro === 0 && cont.alerta === 0 };
  };

  global.OrcConferencia = OrcConferencia;
  if (typeof module !== "undefined" && module.exports) module.exports = OrcConferencia;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
