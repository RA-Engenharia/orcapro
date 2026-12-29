/* =====================================================================
 * RA Engenharia — TROCAR LUMINÁRIA (Propriedades do ponto de luz)
 * ---------------------------------------------------------------------
 * 28/12/2026 (Rogério: "quando eu clicar numa luminária, tenho a opção de
 * selecionar uma ou outra"). Com a luminária selecionada, as Propriedades
 * mostram onde aplicar (só esta, as iguais do ambiente ou todas as iguais
 * do projeto) e o botão que abre os modelos COM FOTO que servem naquele
 * ponto: de teto por de teto, de parede por de parede (js/elesimbolos.js).
 * É o mesmo seletor por foto das peças (js/biminsttipos.js). A troca é um
 * lote só: um Ctrl+Z desfaz. Circuito, comando e altura ficam; a potência
 * de projeto segue a regra de sempre (js/elecircuitos.js: o mínimo da
 * NBR 5410 pela área, ou a soma das lâmpadas quando for maior).
 * ===================================================================== */
(function (global) {
  "use strict";
  var CAT = "luminaria-troca", alvoAtual = null, escopo = "esta";
  var ESCOPOS = [["esta", "Só esta"], ["ambiente", "As iguais do ambiente"], ["projeto", "Todas as iguais do projeto"]];
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function ES() { return dep("EleSimbolos", "./elesimbolos.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function famDe(estado, id) { return arr(estado && estado.familias).filter(function (f) { return f && txt(f.id) === txt(id); })[0] || null; }
  function defDe(ctx, famId) { try { return ctx.deps && ctx.deps.familia ? ctx.deps.familia(famId) : null; } catch (e) { return null; } }
  /* ponto de luz = família de luminária que faz parte do projeto elétrico (abajur e luminária de piso são móveis, não) */
  function ehPontoLuz(ctx, famId) { var d = defDe(ctx, famId); return ES().tipoDe(famId, d && d.mep && d.mep.peca) === "luminaria"; }

  /* os tipos que servem no lugar desta: a mesma montagem (teto × parede) e a mesma forma (js/elesimbolos.js mesmaMontagem) */
  function catalogo(ctx, famId) {
    var E = ES(), out = [];
    var fams = ctx.catalogos && ctx.catalogos.familiasDaCategoria ? ctx.catalogos.familiasDaCategoria("luminaria") : [];
    arr(fams).forEach(function (f) {
      if (!f || !ehPontoLuz(ctx, f.id) || !E.mesmaMontagem(famId, f.id)) return;
      arr(f.tipos).forEach(function (t) {
        if (t.legado) return;
        out.push({ id: CAT + ":" + f.id + ":" + t.id, famId: txt(f.id), tipoId: txt(t.id), nome: txt(t.nome), familia: txt(f.nome || f.id), grupo: txt(f.nome || f.id), foto: "luminaria" });
      });
    });
    return out;
  }
  /* quais luminárias recebem a troca: a selecionada e, conforme o escolhido, as IGUAIS (mesma família e tipo) do ambiente ou do projeto */
  function alvos(estado, avaliarFam, ids, onde) {
    var base = arr(ids).map(function (i) { return famDe(estado, i); }).filter(Boolean), out = {}, lista;
    base.forEach(function (f) { out[txt(f.id)] = 1; });
    if (onde !== "ambiente" && onde !== "projeto") return Object.keys(out);
    var amb = {};
    if (onde === "ambiente") {
      var EA = dep("EleAuto", "./eleauto.js"), L = null;
      try { L = EA.leitura(estado, avaliarFam); } catch (e) { L = null; }
      arr(L && L.pontos).forEach(function (q) { var f = famDe(estado, q.id); amb[txt(q.id)] = txt((f && f.inst && f.inst.Ambiente_ligacao) || q.amb); });
    }
    lista = arr(estado && estado.familias);
    base.forEach(function (b) {
      lista.forEach(function (f) {
        if (!f || txt(f.famId) !== txt(b.famId) || txt(f.tipoId) !== txt(b.tipoId)) return;
        if (onde === "ambiente" && (!amb[txt(b.id)] || amb[txt(f.id)] !== amb[txt(b.id)])) return;
        out[txt(f.id)] = 1;
      });
    });
    return Object.keys(out);
  }
  /* aplica o modelo escolhido: um lote só (um Ctrl+Z) */
  function trocar(ctx, ids, t, onde) {
    var P = global.BimPropsUI; if (!P || !t) return { ok: false, erro: "Modelo não encontrado." };
    var avaliar = function (f, tp, i) { return global.BIM && global.BIM.familiaAvaliar ? global.BIM.familiaAvaliar(f, tp, i) : null; };
    var todos = alvos(ctx.estado, avaliar, ids, onde);
    var r = P.opsTrocarTipo(ctx, todos, "luminaria", { id: t.famId + "|" + t.tipoId, nome: t.nome, origem: "familia", famId: t.famId, tipoFam: t.tipoId });
    if (!r.ok) return r;
    if (!P.despachar(r.ops, "Trocar luminária")) return { ok: false, erro: "O editor recusou a troca." };
    return { ok: true, ops: r.ops, n: r.ops.length };
  }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function registrar() {
    var T = global.BimInstTipos; if (!T || !T.registrarCategoria) return false;
    T.registrarCategoria(CAT, {
      rotulo: "Trocar luminária",
      galeria: { grupo: function (t) { return t.grupo; }, modelos: null, dica: "Clique na foto do modelo." },
      catalogo: function () { return alvoAtual ? catalogo(alvoAtual.ctx, alvoAtual.famId) : []; },
      contexto: function (esq) { return esq; }, aplicar: function () { return false; }, esquecer: function () {}
    });
    return true;
  }
  /* abre os modelos ao lado do botão; ids = as luminárias selecionadas */
  function abrir(ancora, ctx, ids) {
    var T = global.BimInstTipos, e0 = famDe(ctx.estado, arr(ids)[0]); if (!T || !T.abrirLista || !e0 || !registrar()) return false;
    alvoAtual = { ctx: ctx, famId: txt(e0.famId) };
    T.abrirLista(ancora, { cat: CAT, atual: T.tipo(CAT + ":" + e0.famId + ":" + txt(e0.tipoId)), alvo: {}, escolher: function (t) {
      var r = trocar(ctx, ids, t, escopo);
      if (!r.ok) status(r.erro); else status("Luminária trocada: " + t.familia + " — " + t.nome + (r.n > 1 ? " (" + r.n + " pontos)" : "") + ". Ctrl+Z desfaz.");
    } });
    return true;
  }
  /* o bloco das Propriedades; null = a seleção não é ponto de luz */
  function bloco(doc, ctx, md) {
    var ids = arr(md && md.ids), e0 = famDe(ctx.estado, ids[0]);
    if (!e0 || !ids.every(function (i) { var f = famDe(ctx.estado, i); return f && ehPontoLuz(ctx, f.famId) && ES().ehParede(f.famId) === ES().ehParede(e0.famId); })) return null;
    var cx = doc.createElement("div"); cx.className = "rv-tipo-linha bp1-trocaluz"; cx.setAttribute("data-bp1", "troca-luz");
    /* ⚠ um embaixo do outro: lado a lado, o painel estreito espremia o alcance em 40 px e não se lia o que estava escolhido */
    cx.style.flexDirection = "column"; cx.style.alignItems = "stretch"; cx.style.gap = "6px";
    var sel = doc.createElement("select"); sel.className = "bp1-filtro"; sel.setAttribute("aria-label", "Onde aplicar a troca da luminária"); sel.setAttribute("data-bp1-foco", "troca-luz-onde");
    ESCOPOS.forEach(function (e) { var o = doc.createElement("option"); o.value = e[0]; o.textContent = e[1]; sel.appendChild(o); });
    sel.value = escopo; sel.onchange = function () { escopo = sel.value; };
    var bt = doc.createElement("button"); bt.type = "button"; bt.className = "bp1-tipo"; bt.textContent = "Trocar luminária";
    bt.setAttribute("data-bp1", "troca-luz-abrir"); bt.setAttribute("data-bp1-foco", "troca-luz"); bt.setAttribute("aria-haspopup", "listbox");
    bt.onclick = function () { abrir(bt, ctx, ids); };
    cx.appendChild(bt); cx.appendChild(sel);
    return cx;
  }

  var EleTrocaLuz = { CAT: CAT, ESCOPOS: ESCOPOS, catalogo: catalogo, alvos: alvos, trocar: trocar, abrir: abrir, bloco: bloco, definirEscopo: function (e) { escopo = e; } };
  global.EleTrocaLuz = EleTrocaLuz;
  if (typeof module !== "undefined" && module.exports) module.exports = EleTrocaLuz;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
