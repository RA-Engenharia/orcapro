/* =====================================================================
 * bimnavegador.js — REGISTRO DE RAMOS do Navegador de projeto (P6, Frente D
 * do plano do BIM).
 *
 * POR QUE EXISTE: o Navegador (js/gestao.js `_nivArvore`) é montado numa
 * função só, e cada fase que trazia um ramo novo editava essa função (a P2-D
 * pôs "Ambientes" com um concat no meio dela). Com P5 (Tabelas), P6 (Vistas)
 * e P8 (Folhas) mexendo ao mesmo tempo, a função virava o ponto de conflito
 * de todo junta-ramo. Agora cada módulo REGISTRA o seu ramo aqui, e a árvore
 * de base só chama `aplicar` uma vez no fim.
 *
 *   BimNavegador.registrar({
 *     id: "tabelas",            // id do nó (o mesmo id SUBSTITUI o nó da base)
 *     dentro: "vistas",         // opcional: entra nos filhos deste nó
 *     depois: "folhas",         // ou antes: "niveis" — sem os dois, vai no fim
 *     montar: function (ctx) { return nó | null }   // null = não entra agora
 *   });
 *
 * `ctx` é o que a base sabe (os nós dela já montados, quem é a tela). O
 * registro é idempotente: registrar de novo o mesmo id (no mesmo `dentro`)
 * troca o anterior. Puro, sem DOM — tools/test-bimmodelovista.js.
 *
 * ORGANIZAÇÃO ("Organização do navegador"): a escolha do usuário
 * fica neste aparelho (localStorage); quem monta o ramo das vistas lê daqui.
 * ===================================================================== */
(function (global) {
  "use strict";

  var CHAVE_ORG = "orcapro:bim:navegador:org";
  var ORGANIZACOES = {
    tipo: "Todas (por tipo de vista)",
    disciplina: "Disciplina › tipo de vista",
    nivel: "Tipo de vista › nível"
  };

  /* FILTRO RÁPIDO (Fase 3, 17/12/2026 — o "Mapa do projeto / Mapa de vistas / Livro de layouts / Publicador" do Archicad):
     quatro botões no topo do Navegador mostram só uma parte da árvore. A escolha fica neste aparelho.
     O ramo que ninguém classificou cai em MODELO (é onde mora quase tudo: níveis, ambientes, vínculos, famílias…). */
  var CHAVE_FILTRO = "orcapro:bim:navegador:filtro";
  var FILTROS = { tudo: "Tudo", modelo: "Modelo", vistas: "Vistas", folhas: "Folhas", publicar: "Publicar" };
  var CATEGORIA = { vistas: "vistas", legendas: "vistas", tabelas: "vistas", folhas: "folhas", publicar: "publicar" };
  function categoria(id) { return CATEGORIA[String(id || "")] || "modelo"; }

  /* ETAPA DO PROJETO (17/12/2026, "kit de vistas por fase" do plano Archicad): o Navegador mostra só as vistas da etapa
     escolhida — Estudo preliminar (as plantas de piso), Projeto legal (plantas, cortes, fachadas, planta de cobertura) e
     Executivo (tudo). Cada vista tem a etapa AUTOMÁTICA pelo tipo; Propriedades › Etapa do projeto troca só a dela
     (campo `etapaProj` da vista, js/bimmodelovista.js). ⚠ "Etapa" e não "Fase": Fase já é a de construir/demolir. */
  var CHAVE_ETAPA = "orcapro:bim:navegador:etapa";
  var ETAPAS = { todas: "Todas as etapas", estudo: "Estudo preliminar", legal: "Projeto legal", executivo: "Executivo" };
  var ETAPAS_VISTA = { auto: "Automática (pelo tipo)", estudo: "Estudo preliminar", legal: "Projeto legal", executivo: "Executivo", todas: "Todas as etapas" };
  var TODAS = { estudo: 1, legal: 1, executivo: 1 };
  /* it = { tipo, kit, interior, modeloId, etapa } (o item do Navegador, js/bimmodelovista.js itensVistas) → { estudo?, legal?, executivo? } */
  function etapasDe(it) {
    it = it || {};
    if (it.etapa === "todas") return TODAS;
    if (it.etapa && TODAS[it.etapa]) { var o = {}; o[it.etapa] = 1; return o; }
    if (it.modeloId === "ra-planta-cobertura") return { legal: 1, executivo: 1 };
    if (it.tipo === "planta" && !it.kit) return TODAS;
    if (it.tipo === "corte" || (it.tipo === "elevacao" && !it.interior)) return { legal: 1, executivo: 1 };
    return { executivo: 1 };
  }

  function arr(v) { return Array.isArray(v) ? v : []; }
  function acharNo(nos, id) {
    for (var i = 0; i < nos.length; i++) {
      var n = nos[i]; if (!n) continue;
      if (n.id === id) return n;
      if (n.filhos && n.filhos.length) { var f = acharNo(n.filhos, id); if (f) return f; }
    }
    return null;
  }
  function indice(lista, id) { for (var i = 0; i < lista.length; i++) if (lista[i] && lista[i].id === id) return i; return -1; }

  var BimNavegador = {
    ORGANIZACOES: ORGANIZACOES,
    _ramos: [],

    registrar: function (def) {
      if (!def || !def.id || typeof def.montar !== "function") return false;
      var dentro = def.dentro || "";
      this._ramos = this._ramos.filter(function (r) { return !(r.id === def.id && (r.dentro || "") === dentro); });
      this._ramos.push({ id: String(def.id), dentro: dentro, depois: def.depois || "", antes: def.antes || "", montar: def.montar });
      return true;
    },
    remover: function (id, dentro) {
      var n0 = this._ramos.length, d = dentro || "";
      this._ramos = this._ramos.filter(function (r) { return !(r.id === id && (r.dentro || "") === d); });
      return this._ramos.length !== n0;
    },
    ramos: function () { return this._ramos.map(function (r) { return { id: r.id, dentro: r.dentro, depois: r.depois, antes: r.antes }; }); },

    /* a árvore da base + os ramos registrados (cópia rasa: a base não muda) */
    aplicar: function (arvore, ctx) {
      var raiz = arr(arvore).slice();
      this._ramos.forEach(function (r) {
        var no = null;
        try { no = r.montar(ctx || {}); } catch (e) { no = null; }
        if (!no || !no.id) return;
        var lista = raiz;
        if (r.dentro) {
          var pai = acharNo(raiz, r.dentro);
          if (!pai) return;
          pai.filhos = arr(pai.filhos).slice();
          lista = pai.filhos;
        }
        var ix = indice(lista, no.id);
        if (ix >= 0) { lista[ix] = no; return; }
        var ref = r.depois ? indice(lista, r.depois) : -1;
        if (ref >= 0) { lista.splice(ref + 1, 0, no); return; }
        ref = r.antes ? indice(lista, r.antes) : -1;
        if (ref >= 0) { lista.splice(ref, 0, no); return; }
        lista.push(no);
      });
      return raiz;
    },

    organizacao: function () {
      var o = null;
      try { o = global.localStorage ? global.localStorage.getItem(CHAVE_ORG) : null; } catch (e) { o = null; }
      return ORGANIZACOES[o] ? o : "tipo";
    },
    definirOrganizacao: function (o) {
      if (!ORGANIZACOES[o]) return false;
      try { if (global.localStorage) global.localStorage.setItem(CHAVE_ORG, o); } catch (e) { return false; }
      return true;
    },
    acharNo: function (arvore, id) { return acharNo(arr(arvore), id); },

    FILTROS: FILTROS,
    ETAPAS: ETAPAS, ETAPAS_VISTA: ETAPAS_VISTA,
    etapasDe: etapasDe,
    filtrarEtapa: function (itens, e) { if (!ETAPAS[e] || e === "todas") return arr(itens).slice(); return arr(itens).filter(function (it) { return !!etapasDe(it)[e]; }); },
    etapa: function () {
      var e = null;
      try { e = global.localStorage ? global.localStorage.getItem(CHAVE_ETAPA) : null; } catch (x) { e = null; }
      return ETAPAS[e] ? e : "todas";
    },
    definirEtapa: function (e) {
      if (!ETAPAS[e]) return false;
      try { if (global.localStorage) global.localStorage.setItem(CHAVE_ETAPA, e); } catch (x) { return false; }
      return true;
    },
    categoria: categoria,
    /* só os ramos da RAIZ que são da parte pedida; fora do "tudo" a raiz que sobra vem ABERTA (cópia rasa: a árvore não muda) */
    filtrar: function (arvore, f) {
      var raiz = arr(arvore);
      if (!FILTROS[f] || f === "tudo") return raiz.slice();
      return raiz.filter(function (n) { return n && categoria(n.id) === f; }).map(function (n) {
        var c = {}; for (var k in n) if (Object.prototype.hasOwnProperty.call(n, k)) c[k] = n[k];
        c.aberto = true; return c;
      });
    },
    filtro: function () {
      var f = null;
      try { f = global.localStorage ? global.localStorage.getItem(CHAVE_FILTRO) : null; } catch (e) { f = null; }
      return FILTROS[f] ? f : "tudo";
    },
    definirFiltro: function (f) {
      if (!FILTROS[f]) return false;
      try { if (global.localStorage) global.localStorage.setItem(CHAVE_FILTRO, f); } catch (e) { return false; }
      return true;
    }
  };

  /* PUBLICAR: o ramo das saídas (o "Publicador" do Archicad) — cada nó chama o MESMO comando da fita (BimCmd), nada novo */
  BimNavegador.registrar({ id: "publicar", montar: function () {
    return { id: "publicar", rotulo: "Publicar", icone: "imprimir", aberto: false, filhos: [
      { id: "pub:pdf", rotulo: "PDF em lote (folhas)", icone: "imprimir", acao: "pdf-lote" },
      { id: "pub:cad", rotulo: "CAD único (conjunto de folhas aberto)", icone: "exportar", acao: "exportar-cad" },
      { id: "pub:dwg", rotulo: "DWG (conjunto de folhas aberto)", icone: "exportar", acao: "exportar-dwg" },
      { id: "pub:ifc", rotulo: "IFC do modelado", icone: "exportar", acao: "exportar-ifc" }
    ] };
  } });

  global.BimNavegador = BimNavegador;
  if (typeof module !== "undefined" && module.exports) module.exports = BimNavegador;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
