/* =====================================================================
 * hidpavimentosui.js — COPIAR PARA PAVIMENTOS na tela (fiação FINA do js/hidpavimentos.js; rodada 2 do Hidro, frente 3, 02/12/2026). ES5. Global: HidPavimentosUI.
 *
 *  · aba contextual de tubos e de peças (js/bimfita.js, painel "Copiar", ctx-hid-pavimentos);
 *  · botão direito no tubo, na conexão, no registro e na louça (js/gestao.js → itensMenu): "Copiar para pavimentos…";
 *  · o diálogo lista os pavimentos do projeto (BimEdit.niveisAtuais) com caixas de marcar, já SEM o pavimento de origem (que sai da seleção; dá para trocar);
 *  · copia a seleção (tubos, conexões, registros, caixas e louças) para cada pavimento marcado, com dy = cota do destino − cota da origem, e liga o ramal
 *    nas prumadas que já passam; o que não liga vira aviso na barra de estado e no balão. TUDO num LOTE só (BIM.editarLote): um Ctrl+Z desfaz todos os pavimentos.
 * ⚠ Nunca mexe no estado direto.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — texto e tela: nenhum valor de norma */
  function arr(a) { return Array.isArray(a) ? a : []; }
  function B() { return global.BIM || null; }
  function HV() { return global.HidPavimentos || null; }
  function HT() { return global.HidTransformar || null; }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "info"); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cotaTxt(v) { return (v >= 0 ? "+" : "") + String(Math.round(v * 100) / 100).replace(".", ",") + " m"; }   // hid:ok m com 2 casas

  var U = {
    VERSAO: 1,
    /* só com a prévia hidro — o mesmo critério dos outros menus do hidro */
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _estado: function () { var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; } return e && e.estado ? e.estado : null; },
    _selecao: function () { var b = B(); try { return (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { return []; } },
    _niveis: function () { var E = global.BimEdit, L = []; try { L = E && E.niveisAtuais ? E.niveisAtuais() : []; } catch (e) { L = []; } return HV() ? HV().niveisDe(L) : []; },
    /* o que da seleção pode ser copiado: tubo, peça, registro (instalações) e louça (família não hospedada) */
    _ids: function (estado) {
      var uids = U._selecao(), H = HT(); if (!H || !estado) return [];
      var sem = uids.map(function (u) { return String(u).replace(/^edit:/, ""); }), inst = H.idsInstalacao(estado, sem), fam = [];
      arr(estado.familias).forEach(function (f) { if (f && !f.host && sem.indexOf(String(f.id)) >= 0) fam.push(String(f.id)); });
      return inst.concat(fam);
    },
    /* dá para oferecer o comando? (o botão direito) */
    pode: function () { var e = U._estado(); return !!(e && U._ids(e).length); },

    /* o gesto inteiro: UM lote */
    copiar: function (destinos, origem, ids) {
      var V = HV(), b = B(), estado = U._estado(); if (!V || !b || !estado) return { ok: false };
      ids = ids || U._ids(estado);
      var hist = []; try { hist = b.editarOps ? b.editarOps() : []; } catch (eH) { hist = []; }
      var r = V.opsCopiar(estado, ids, destinos, { origem: origem, avaliarFam: b.familiaAvaliar, ops: hist });
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      if (r.vazio || !r.lote) { var t0 = r.motivo || "Nada foi copiado."; status(t0); toast(t0, "aviso"); return r; }
      var ok = false; try { ok = !!b.editarLote(r.lote); } catch (e) { ok = false; }
      if (!ok) { status("Copiar para pavimentos: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
      try { var P2 = global.Bim2D; if (P2 && P2._cache) Object.keys(P2._cache).forEach(function (k) { if (P2.ehPlanta && P2.ehPlanta(k)) P2.redesenhar(k, false); }); } catch (eD) {}
      var av = r.avisos.length ? " Atenção: " + r.avisos.slice(0, 3).join(" ") + (r.avisos.length > 3 ? " (+" + (r.avisos.length - 3) + " avisos)" : "") : "";
      status(r.resumo + av + " Um Ctrl+Z desfaz todos os pavimentos.");
      if (r.avisos.length) toast(r.avisos.slice(0, 2).join(" "), "aviso");
      return r;
    },

    /* o diálogo */
    abrir: function () {
      var V = HV(), estado = U._estado();
      if (!V || !estado) return false;
      var ids = U._ids(estado);
      if (!ids.length) { var t = "Selecione tubos, conexões, registros ou louças do hidrossanitário para copiar."; status(t); toast(t, "aviso"); return false; }
      var niveis = U._niveis();
      if (niveis.length < 2) { var t2 = "O projeto tem menos de dois pavimentos (níveis): crie os níveis em Gerenciar › Níveis antes de copiar."; status(t2); toast(t2, "aviso"); return false; }
      if (!global.UI || !UI.modal) return false;
      var infoO = V.origemInfo ? V.origemInfo(estado, ids, global.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []) : { origem: null, aviso: null };
      var ori = infoO.origem || niveis[0];
      if (infoO.aviso) { status(infoO.aviso); toast(infoO.aviso, "aviso"); }   /* RODADA 3: a seleção tem peças de pavimentos diferentes — o mais citado é a origem */
      function linhas(oriNome) {
        return niveis.map(function (n, i) {
          var eh = n.nome === oriNome;
          return '<label style="display:block;margin:2px 0;' + (eh ? "opacity:.5" : "") + '"><input type="checkbox" data-hpv-dest="' + i + '"' + (eh ? " disabled" : "") + "> " + esc(n.nome) + ' <span class="muted">(' + cotaTxt(n.cota) + ")</span>" + (eh ? ' <span class="muted">— origem</span>' : "") + "</label>";
        }).join("");
      }
      var h = '<div data-hpv="dlg"><p style="margin:0 0 8px">Copia a seleção (' + ids.length + (ids.length === 1 ? " item" : " itens") + ': tubos, conexões, registros e louças) para os pavimentos marcados. O ramal copiado liga na prumada que já passa em cada pavimento; o que não ligar vira aviso. A prumada que já passa não é duplicada.</p>' +
        '<div style="margin:0 0 6px"><label><b>Pavimento de origem</b> <select data-hpv="origem">' + niveis.map(function (n, i) { return '<option value="' + i + '"' + (n.nome === ori.nome ? " selected" : "") + ">" + esc(n.nome) + " (" + cotaTxt(n.cota) + ")</option>"; }).join("") + "</select></label></div>" +
        (infoO.aviso ? '<p data-hpv="aviso" style="margin:0 0 6px;color:#b45309">' + esc(infoO.aviso) + "</p>" : "") +
        '<div style="margin:0 0 6px"><b>Copiar para</b><div data-hpv="lista">' + linhas(ori.nome) + "</div></div>" +
        '<p class="muted" style="margin:8px 0 0">A cota de cada cópia = cota do pavimento de destino − cota do de origem (a elevação do nível). Um Ctrl+Z desfaz todos os pavimentos de uma vez.</p></div>';
      UI.modal("Copiar para pavimentos", h, [
        { texto: "Copiar", classe: "primary", onClick: function () {
          var o = document.querySelector('[data-hpv="origem"]'), io = o ? +o.value : 0, dest = [];
          Array.prototype.forEach.call(document.querySelectorAll("[data-hpv-dest]"), function (c) { if (c.checked && !c.disabled) dest.push(niveis[+c.getAttribute("data-hpv-dest")]); });
          UI.fecharModal();
          if (!dest.length) { status("Nenhum pavimento marcado: nada foi copiado."); return; }
          U.copiar(dest, niveis[io] || ori, ids);
        } },
        { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); status("Nada foi copiado."); } }
      ]);
      /* trocar a origem refaz a lista (a origem sai das caixas) */
      try {
        var sel = document.querySelector('[data-hpv="origem"]');
        if (sel) sel.onchange = function () { var l = document.querySelector('[data-hpv="lista"]'); if (l) l.innerHTML = linhas(niveis[+sel.value].nome); };
      } catch (eS) {}
      return true;
    },

    /* ---------------------------------------------------------------- O PAVIMENTO DA PEÇA (rodada 3, 02/12/2026) */
    /* o nível da PLANTA ativa (id) — só aqui há "nível claro": no 3D, no corte, no forro e numa planta de nível que não é pavimento (terreno, fundação, cobertura) devolve null */
    nivelAtivo: function () {
      try {
        var I = global.BimInstUI, a = I && I._vistaAtiva ? I._vistaAtiva() : null; if (!a || a.tipo !== "2d") return null;
        var b2 = global.Bim2D, d = b2 && b2.def ? b2.def(a.id) : null;
        if (!d || d.tipo !== "planta" || d.p6 === "forro" || d.p6base === "forro" || !d.nivel || d.nivel.id == null) return null;
        return U._niveis().some(function (n) { return String(n.id) === String(d.nivel.id); }) ? String(d.nivel.id) : null;
      } catch (e) { return null; }
    },
    /* o ponto único de entrada das ops novas (js/bim.js editOp) chama isto: grava o nivelId da planta ativa nas peças NOVAS (ver HidPavimentos.carimbar) */
    carimbar: function (op) {
      var V = HV(); if (!V || !V.carimbar) return 0;
      var id = U.nivelAtivo(); if (!id) return 0;
      var L = []; try { L = global.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []; } catch (e) { L = []; }   /* a lista crua: o motor confere a cota da peça na faixa do pavimento */
      return V.carimbar(op, id, U._estado(), L);
    },
    /* ATRIBUIR PAVIMENTO: grava o nivelId escolhido na seleção, sem mover nada; UM lote (um Ctrl+Z). `nivel` = { id, nome, cota } de _niveis(). */
    atribuir: function (nivel, ids) {
      var V = HV(), b = B(), estado = U._estado(); if (!V || !b || !estado) return { ok: false };
      ids = ids || U._ids(estado);
      var L = []; try { L = global.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []; } catch (e) { L = []; }
      var r = V.opsAtribuir(estado, ids, nivel, { niveis: L });
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      if (r.vazio || !r.lote) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      var ok = false; try { ok = !!b.editarLote(r.lote); } catch (eL) { ok = false; }
      if (!ok) { status("Atribuir pavimento: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
      status(r.resumo + " Um Ctrl+Z desfaz.");
      return r;
    },
    abrirAtribuir: function () {
      var V = HV(), estado = U._estado(); if (!V || !estado) return false;
      var ids = U._ids(estado);
      if (!ids.length) { var t = "Selecione tubos, conexões, peças ou louças do hidrossanitário para atribuir a um pavimento."; status(t); toast(t, "aviso"); return false; }
      var niveis = U._niveis();
      if (!niveis.length) { var t2 = "O projeto não tem pavimentos (níveis): crie os níveis em Gerenciar › Níveis antes de atribuir."; status(t2); toast(t2, "aviso"); return false; }
      if (!global.UI || !UI.modal) return false;
      var infoO = V.origemInfo ? V.origemInfo(estado, ids, global.BimEdit && BimEdit.niveisAtuais ? BimEdit.niveisAtuais() : []) : { origem: null, aviso: null };
      var atual = infoO.origem || niveis[0], ativo = U.nivelAtivo(), pre = niveis.filter(function (n) { return String(n.id) === String(ativo); })[0] || atual;
      if (infoO.aviso) { status(infoO.aviso); toast(infoO.aviso, "aviso"); }
      var cnt = V.contarAtribuivel ? V.contarAtribuivel(estado, ids) : { gravaveis: ids.length, registros: 0 };
      var h = '<div data-hpv="dlgatr"><p style="margin:0 0 8px">Marca a seleção (' + cnt.gravaveis + (cnt.gravaveis === 1 ? " item" : " itens") + (cnt.registros ? "; " + cnt.registros + (cnt.registros === 1 ? " registro não tem" : " registros não têm") + " pavimento próprio e acompanha" + (cnt.registros === 1 ? "" : "m") + " os tubos" : "") + ') como parte do pavimento escolhido. <b>Nada muda de lugar</b>: só o pavimento a que cada peça pertence é gravado (a cópia para outro pavimento usa essa marca como origem). Um Ctrl+Z desfaz.</p>' +
        (infoO.aviso ? '<p data-hpv="aviso" style="margin:0 0 6px;color:#b45309">' + esc(infoO.aviso) + "</p>" : "") +
        '<label><b>Pavimento</b> <select data-hpv="pav">' + niveis.map(function (n) { return '<option value="' + esc(n.id) + '"' + (String(n.id) === String(pre.id) ? " selected" : "") + ">" + esc(n.nome) + " (" + cotaTxt(n.cota) + ")</option>"; }).join("") + "</select></label></div>";
      UI.modal("Atribuir pavimento", h, [
        { texto: "Atribuir", classe: "primary", onClick: function () {
          var s = document.querySelector('[data-hpv="pav"]'), n = s ? (niveis.filter(function (q) { return String(q.id) === String(s.value); })[0] || null) : null;   /* por id: o nível não vira outro se a lista mudar */
          UI.fecharModal(); if (!n) return; U.atribuir(n, ids);
        } },
        { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); status("Nada foi atribuído."); } }
      ]);
      return true;
    },

    /* ---------------------------------------------------------------- BOTÃO DIREITO */
    itensMenu: function (o) {
      o = o || {}; if (!U._ativo() || !o.uid) return [];
      var sel = U._selecao(); if (sel.indexOf(o.uid) < 0) return [];   /* só com a peça sob o cursor dentro da seleção */
      if (!U.pode()) return [];
      return [{ id: "hid-copiar-pavimentos", rotulo: "Copiar para pavimentos…", fn: function () { U.abrir(); } }];
    }
  };
  /* hid:geometria-fim */
  global.HidPavimentosUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
