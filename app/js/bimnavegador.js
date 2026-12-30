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
  /* 29/12/2026 (pedido 263): os botões viraram uma fileira de ÍCONES e ganharam os ramos que se procura sozinhos (legendas, tabelas, famílias, grupos, vínculos): RAMO diz qual */
  var FILTROS = { tudo: "Tudo", vistas: "Vistas", legendas: "Legendas", tabelas: "Tabelas", folhas: "Folhas", familias: "Famílias", grupos: "Grupos", vinculos: "Vínculos", modelo: "Modelo", publicar: "Publicar" };
  var RAMO = { legendas: "legendas", tabelas: "tabelas", familias: "fam", grupos: "grupos", vinculos: "mods" };
  var ICONES_FILTRO = { tudo: "pasta", vistas: "planta", legendas: "lista", tabelas: "tabela", folhas: "prancha", familias: "familia", grupos: "camadas", vinculos: "link", modelo: "cubo", publicar: "imprimir" };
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

  /* ===== A ÁRVORE INTERLIGADA (24/12/2026, pedido do RT da RA: "ter esse controle de como que elas estão interligadas") =====
     A tela (js/bimnavegadorui.js) desenha as linhas, a caixinha [+]/[−] e os botões da direita; aqui fica o que se prova sem tela:
       · chaves(no)    — a ABA que o nó abre e o id com que ele entra numa FOLHA (o mesmo desenho pode aparecer em nós diferentes);
       · folhasDe(arv) — em que folhas cada vista está, lido do próprio ramo Folhas (`vistaRef` + `folha` nos nós da js/bimfolhaui.js):
                         nada de reler e normalizar as pranchas de novo a cada pintura;
       · situacao()    — a cor do nome: ABERTA (verde) ganha de EM PRANCHA (azul), que ganha de FORA (preto). Nó que não é vista não tem;
       · plano()       — o que se pinta: já com o aberto/fechado e o oculto DESTA obra, a pesquisa e o filtro por situação.
     ⚠ Ocultar é só do Navegador: a vista continua no projeto, na folha e na pesquisa. */
  var CHAVE_ARV = "orcapro:bim:navegador:arvore:", MAX_ARV = 1500;
  function chaveDoPapel(v) { return v === "d3:atual" ? "3d" : /^d3:/.test(v) ? "pv:" + v.slice(3) : v; }
  function chaves(no) {
    var id = String((no && no.id) || ""), m;
    if (no && no.vistaRef) return { aba: chaveDoPapel(String(no.vistaRef)), papel: String(no.vistaRef), tipo: "quadro" };   /* a vista DENTRO da folha */
    if (id === "3d") return { aba: "3d", papel: "d3:atual", tipo: "vista" };
    if ((m = /^d2:(d2[a-z]-.+)$/.exec(id))) return { aba: m[1], papel: m[1], tipo: "vista" };   /* "d2:novo", "d2:long"… são ações, não vistas */
    if ((m = /^vx:(.+)$/.exec(id))) return { aba: m[1], papel: "", tipo: "vista" };
    if ((m = /^v3s:(.+)$/.exec(id))) return { aba: "pv:" + m[1], papel: "d3:" + m[1], tipo: "vista" };
    if ((m = /^pv:(.+)$/.exec(id)) && m[1] !== "vazio") return { aba: "pv:" + m[1], papel: "d3:" + m[1], tipo: "ponto" };
    if ((m = /^fl:(fl-.+--.+)$/.exec(id))) return { aba: m[1], papel: "", tipo: "folha" };
    if ((m = /^p5t:(.+)$/.exec(id)) && !no.nova) return { aba: "d2t-" + m[1], papel: "", tipo: "tabela" };
    return null;
  }
  function andar(nos, fn) { arr(nos).forEach(function (n) { if (!n) return; fn(n); if (n.filhos) andar(n.filhos, fn); }); }
  function folhasDe(arvore) {
    var r = {};
    andar(arvore, function (n) { if (!n.vistaRef || !n.folha) return; var L = r[n.vistaRef] || (r[n.vistaRef] = []); if (!L.some(function (f) { return f.id === n.folha.id; })) L.push(n.folha); });
    return r;
  }
  /* ctx = { abertas: { aba: 1 }, ativa: aba, folhas: folhasDe(arvore) } */
  function situacao(no, ctx) {
    var k = chaves(no); if (!k) return null;
    ctx = ctx || {};
    var F = k.papel ? arr((ctx.folhas || {})[k.papel]) : [], ab = !!(ctx.abertas || {})[k.aba];
    return { est: ab ? "aberta" : k.tipo === "quadro" || F.length ? "folha" : k.tipo === "vista" ? "fora" : "",
             ativa: ab && ctx.ativa === k.aba, aba: k.aba, folhas: F, tipo: k.tipo };
  }
  function passaSit(no, ctx, qual) {
    var s = situacao(no, ctx); if (!s || s.tipo === "quadro") return false;
    if (qual === "aberta") return s.est === "aberta";
    return s.tipo === "vista" && (qual === "folha" ? s.folhas.length > 0 : !s.folhas.length);
  }
  /* a legenda: quantas abertas, em prancha e fora — a mesma vista em dois nós conta uma vez; "em prancha" conta também a que está aberta */
  function contar(arvore, ctx) {
    var v = {}, r = { aberta: 0, folha: 0, fora: 0 };
    andar(arvore, function (n) {
      var k = chaves(n); if (!k || k.tipo === "quadro") return;
      ["aberta", "folha", "fora"].forEach(function (q) { var c = q === "aberta" ? "a:" + k.aba : "p:" + (k.papel || k.aba); if (v[q + c] || !passaSit(n, ctx, q)) return; v[q + c] = 1; r[q]++; });
    });
    return r;
  }
  function semAcento(t) { t = String(t == null ? "" : t).toLowerCase(); try { t = t.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (e) { /* motor sem normalize: compara com acento */ } return t.trim(); }

  /* o que o usuário deixou nesta obra: a = { idDoGrupo: 1 aberto | 0 fechado }, o = { id: 1 oculto } */
  function normArv(e) {
    var r = { a: {}, o: {} };
    if (!e || typeof e !== "object") return r;
    Object.keys(e.a || {}).slice(-MAX_ARV).forEach(function (k) { r.a[k] = e.a[k] ? 1 : 0; });
    Object.keys(e.o || {}).slice(-MAX_ARV).forEach(function (k) { if (e.o[k]) r.o[k] = 1; });
    return r;
  }
  function lerArv(obra) { var t = null; try { t = JSON.parse(global.localStorage.getItem(CHAVE_ARV + (obra || "geral")) || "null"); } catch (e) { t = null; } return normArv(t); }
  function gravarArv(obra, e) { try { global.localStorage.setItem(CHAVE_ARV + (obra || "geral"), JSON.stringify(normArv(e))); return true; } catch (x) { return false; } }
  function por(mapa, k, v) { delete mapa[k]; mapa[k] = v; }   /* o mais recente no fim: o teto corta o mais antigo */
  /* a raiz mostrada sozinha por um filtro (Vistas, Folhas…) guarda o dela à parte: recolhida no "Tudo", ela abre no filtro */
  function chaveAberto(no, raiz, filtro) { return raiz && filtro && filtro !== "tudo" ? filtro + "|" + no.id : String(no.id); }
  function abertoDe(est, no, ch) { var v = est.a[ch == null ? no.id : ch]; return v == null ? no.aberto !== false : !!v; }

  /* op = { estado, ctx, texto, sit: ""|"aberta"|"folha"|"fora", verOcultas, filtro } → { itens: [{ no, tem, aberto, oculto, filhos, ocultas }], ocultas } */
  function plano(arvore, op) {
    op = op || {};
    var est = op.estado || { a: {}, o: {} }, ctx = op.ctx || {}, q = semAcento(op.texto), sit = op.sit || "";
    function ramo(nos, raiz, herdado) {
      var itens = [], ocultas = 0, achou = false;
      arr(nos).forEach(function (no) {
        if (!no) return;
        var oc = !!est.o[no.id]; if (oc) ocultas++;
        if (oc && !op.verOcultas && !q) return;   /* a pesquisa acha a oculta também (apagada): quem procura pelo nome não pode concluir que ela sumiu */
        var texto = !q || semAcento(no.rotulo).indexOf(q) >= 0, eu = texto && (!sit || passaSit(no, ctx, sit)), tem = arr(no.filhos).length > 0;
        var sub = tem ? ramo(no.filhos, false, herdado || (!!q && !sit && texto)) : { itens: [], ocultas: 0, achou: false };
        if ((q || sit) && !eu && !herdado && !sub.achou) return;
        if (eu || sub.achou) achou = true;
        itens.push({ no: no, tem: tem, oculto: oc, filhos: sub.itens, ocultas: sub.ocultas, chave: chaveAberto(no, raiz, op.filtro),
                     aberto: tem && ((q || sit) && sub.achou ? true : abertoDe(est, no, chaveAberto(no, raiz, op.filtro))) });
      });
      return { itens: itens, ocultas: ocultas, achou: achou && !!(q || sit) };
    }
    var r = ramo(arvore, true, false);
    return { itens: r.itens, ocultas: r.ocultas };
  }

  var BimNavegador = {
    ORGANIZACOES: ORGANIZACOES,
    chaves: chaves, folhasDe: folhasDe, situacao: situacao, contar: contar, plano: plano, andar: andar,
    estadoArvore: lerArv,
    definirAberto: function (obra, chave, sim) { var e = lerArv(obra); por(e.a, String(chave), sim ? 1 : 0); return gravarArv(obra, e); },
    /* abre ou recolhe o ramo inteiro (sem `raizes` = a árvore toda); `filtro` = o filtro rápido em que a tela está */
    definirTodos: function (obra, nos, sim, filtro) {
      var e = lerArv(obra), n = 0;
      arr(nos).forEach(function (r) { if (r && arr(r.filhos).length) { por(e.a, chaveAberto(r, true, filtro), sim ? 1 : 0); n++; } andar(r && r.filhos, function (x) { if (arr(x.filhos).length) { por(e.a, String(x.id), sim ? 1 : 0); n++; } }); });
      gravarArv(obra, e); return n;
    },
    ocultar: function (obra, id, sim) { var e = lerArv(obra); if (sim) por(e.o, String(id), 1); else delete e.o[String(id)]; return gravarArv(obra, e); },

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

    FILTROS: FILTROS, ICONES_FILTRO: ICONES_FILTRO,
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
      return raiz.filter(function (n) { return n && (RAMO[f] ? n.id === RAMO[f] : categoria(n.id) === f); }).map(function (n) {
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
