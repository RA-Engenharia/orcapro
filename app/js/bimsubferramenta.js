/* =====================================================================
 * bimsubferramenta.js — o encaixe de uma FERRAMENTA DE CLIQUE nova no
 * editor do BIM, sem cada uma abrir o seu buraco em js/bim.js.
 *
 * Por que existe (pedido 263): abertura, vaga e plano de referência pedem a
 * mesma fiação (armar pela fita, dica na linha de status, clique na planta e
 * no 3D, prévia, campos na barra de opções, Esc). O editor chama este
 * registro; quem não está registrado segue o caminho de sempre.
 *
 *   BimSubFerr.registrar(sub, {
 *     comando,                      id do botão "alterna" na fita
 *     rotulo,                       nome na barra de opções
 *     dica(),                       o próximo passo
 *     clique(e, hit, p),            planta (e._planta) e 3D
 *     mover3d(e), previaPlanta(p),  a prévia antes do próximo clique
 *     campos(campoNum, campoSel),   html da barra de opções (id "ex:<k>")
 *     mudar(k, valor),
 *     aoSub(sub)                    a ferramenta do editor mudou
 *   })
 * ===================================================================== */
(function (global) {
  "use strict";

  var T = {}, atual = null, ultMov = 0;

  function de(sub) { return sub && Object.prototype.hasOwnProperty.call(T, sub) ? T[sub] : null; }
  function chamar(o, f, args) { if (!o || typeof o[f] !== "function") return undefined; try { return o[f].apply(o, args || []); } catch (e) { if (global.console) global.console.error("BimSubFerr." + f, e); return undefined; } }

  var BimSubFerr = {
    registrar: function (sub, def) {
      if (!sub || !def) return false;
      T[sub] = def;
      var B = global.BimBarraOpcoes;
      if (B && B.declarar) B.declarar(sub, { rotulo: def.rotulo, traco: false });
      return true;
    },
    tem: function (sub) { return !!de(sub); },
    clique: function (sub, e, hit, p) { var o = de(sub); if (!o) return false; chamar(o, "clique", [e, hit, p]); return true; },
    dica: function (sub) { return chamar(de(sub), "dica") || ""; },
    mover3d: function (sub, e) {
      var o = de(sub); if (!o) return false;
      var t = Date.now(); if (t - ultMov >= 33) { ultMov = t; chamar(o, "mover3d", [e]); }   /* um raio por quadro basta */
      return true;
    },
    previaPlanta: function (sub, p) { return chamar(de(sub), "previaPlanta", [p]) || []; },
    campos: function (sub, campoNum, campoSel) { return chamar(de(sub), "campos", [campoNum, campoSel]) || ""; },
    mudar: function (sub, k, valor) { return chamar(de(sub), "mudar", [k, valor]); },
    /* o editor mudou de ferramenta: quem saiu larga o ponto pendente e apaga o botão; quem entrou acende */
    aoSub: function (sub) {
      atual = sub || null;
      var R = global.BimRibbon, mudou = false;
      Object.keys(T).forEach(function (k) {
        var o = T[k]; chamar(o, "aoSub", [atual]);
        if (R && o.comando && R.comando(o.comando) && R.ativo(o.comando) !== (k === atual)) { R.setAtivo(o.comando, k === atual); mudou = true; }
      });
      if (mudou && global.BimShell && global.BimShell.pintarFita) { try { global.BimShell.pintarFita(); } catch (e) {} }
    },
    /* o botão da fita: arma, ou desarma se já estava armado */
    armar: function (sub) {
      var B = global.BIM;
      if (!B || !B.editarArmar) { if (global.BimShell && global.BimShell.status) global.BimShell.status("O editor 3D não está aberto."); return false; }
      if (atual === sub) { B.editarArmar(null); return false; }
      return B.editarArmar(sub) !== false;
    },
    atual: function () { return atual; },
    /* ⚠ o recado vai para a dica do editor E para a barra: depois do clique a planta reescreve a barra com a última dica do
       editor (bimplantamodelar _status), e o que só fosse para a barra sumia no mesmo instante */
    status: function (t) {
      try { if (global.BIM && global.BIM.dica) global.BIM.dica(t); } catch (e) {}
      try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e2) {}
    },
    /* ⚠ acrescentar é por LOTE (um Ctrl+Z). BIM.editarAplicar TROCA a lista inteira de operações do projeto: serve para
       reabrir o projeto salvo, nunca para uma ferramenta pôr uma peça (apagaria tudo que foi modelado) */
    gravar: function (id, ops) { var B = global.BIM; return !!(B && B.editarLote && B.editarLote({ op: "lote", id: "L" + id, ops: ops })); }
  };

  global.BimSubFerr = BimSubFerr;
  if (typeof module !== "undefined" && module.exports) module.exports = BimSubFerr;
})(typeof window !== "undefined" ? window : globalThis);
