/* =====================================================================
 * folhaeditarui.js — SELEÇÃO MÚLTIPLA E EDIÇÃO NA FOLHA (26/12/2026): Shift/Ctrl+clique soma e tira da seleção; Shift/Ctrl+
 * arraste no papel vazio seleciona por janela (para a direita: o que está inteiro dentro; para a esquerda: o que ela tocar);
 * arrastar um selecionado leva todos; menu Editar: girar, espelhar, repetir, alinhar, distribuir, agrupar, travar, ordem.
 * A conta é o js/folhaeditar.js; aqui só a fiação sobre o BimFolhaUI. Cada operação é UMA gravação (um Ctrl+Z).
 * Teste: node tools/test-folha-editar.js e node tools/e2e-folha-manual-editar.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var MM_PX = 96 / 25.4;
  function arr(a) { return a && a.length ? a : []; }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function E() { return global.FolhaEditar; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.status) global.UI.status(t); } catch (e) {} }
  function aviso(t) { try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} status(t); }

  /* as operações do menu: [id, rótulo, mínimo de itens, atalho] */
  var OPS = [
    ["girar-h", "Girar 90° horário", 1], ["girar-a", "Girar 90° anti-horário", 1], ["girar", "Girar por um ângulo…", 1],
    ["espelhar-h", "Espelhar (esquerda ↔ direita)", 1], ["espelhar-v", "Espelhar (cima ↔ baixo)", 1],
    ["repetir", "Repetir em linha ou grade…", 1], ["duplicar", "Duplicar (Ctrl+D)", 1],
    ["al-esquerda", "Alinhar à esquerda", 2], ["al-centro", "Alinhar ao centro (vertical)", 2], ["al-direita", "Alinhar à direita", 2],
    ["al-topo", "Alinhar pelo topo", 2], ["al-meio", "Alinhar ao meio (horizontal)", 2], ["al-base", "Alinhar pela base", 2],
    ["dist-h", "Distribuir na horizontal", 3], ["dist-v", "Distribuir na vertical", 3],
    ["vistas-x", "Alinhar vistas pelo modelo (na vertical)", 2], ["vistas-y", "Alinhar vistas pelo modelo (na horizontal)", 2],
    ["agrupar", "Agrupar (Ctrl+G)", 2], ["desagrupar", "Desagrupar (Ctrl+Shift+G)", 1],
    ["travar", "Travar (cadeado)", 1], ["soltar", "Soltar o cadeado", 1],
    ["frente", "Trazer para a frente", 1], ["tras", "Enviar para trás", 1],
    ["apagar", "Apagar (Delete)", 1]
  ];

  var F = {
    OPS: OPS,
    /* os índices selecionados nesta folha */
    ixs: function (U, id) {
      var s = U._sel; if (!s || s.id !== id) return [];
      var a = U.achar(id), n = a ? a.folha.blocos.length : 0;
      return (s.ixs || [s.ix]).filter(function (i) { return i >= 0 && i < n; });
    },
    /* a seleção ao clicar no bloco ix: o grupo inteiro */
    selecao: function (U, id, ix) {
      if (ix < 0) return null;
      var a = U.achar(id); if (!a || !a.folha.blocos[ix]) return { id: id, ix: ix };
      return { id: id, ix: ix, ixs: E().grupoDe(a.folha.blocos, ix) };
    },
    definir: function (U, id, ixs) {
      U._sel = ixs.length ? { id: id, ix: ixs[ixs.length - 1], ixs: ixs.slice() } : null;
      U._marcarSel(id, U._sel ? U._sel.ix : -1); U._pintarProps();
      status(ixs.length ? ixs.length + (ixs.length === 1 ? " item selecionado." : " itens selecionados. Arraste para mover todos; botão direito ou Editar para girar, alinhar, agrupar…") : "Nada selecionado.");
    },
    alternar: function (U, id, ix) {
      var a = U.achar(id); if (!a) return;
      var sel = this.ixs(U, id), g = E().grupoDe(a.folha.blocos, ix), tem = sel.indexOf(ix) >= 0;
      var novo = tem ? sel.filter(function (i) { return g.indexOf(i) < 0; }) : sel.concat(g.filter(function (i) { return sel.indexOf(i) < 0; }));
      this.definir(U, id, novo);
    },
    tudo: function (U, id) { var a = U.achar(id); if (a) this.definir(U, id, a.folha.blocos.map(function (b, i) { return i; })); },

    /* grava a folha com os blocos novos e mantém a seleção nos índices dados */
    gravar: function (U, id, blocos, ixs, msg) {
      var a = U.achar(id); if (!a) return false;
      var f = clone(a.folha); f.blocos = blocos;
      U.gravarFolha(a, f);
      U._sel = ixs.length ? { id: id, ix: ixs[ixs.length - 1], ixs: ixs.slice() } : null;
      U.pintar(id); U._pintarProps(); if (msg) status(msg);
      return true;
    },

    executar: function (U, id, op, arg) {
      var a = U.achar(id), e = E(), self = this; if (!a || !e) return false;
      var blocos = a.folha.blocos, ixs = this.ixs(U, id), def = OPS.filter(function (o) { return o[0] === op; })[0];
      if (!ixs.length) { aviso("Selecione primeiro (clique; Shift+clique soma; Shift+arraste faz a janela)."); return false; }
      if (def && ixs.length < def[2]) { aviso(def[1] + " precisa de pelo menos " + def[2] + " itens selecionados."); return false; }
      var sel = ixs.map(function (i) { return blocos[i]; }), presos = sel.filter(function (b) { return b.fixa; }).length;
      var soltos = sel.filter(function (b) { return !b.fixa; }), c = e.caixaSel(soltos.length ? soltos : sel);
      var mexe = !/^(travar|soltar|agrupar|desagrupar|frente|tras|duplicar|repetir)$/.test(op);
      if (mexe && !soltos.length) { aviso("Está travado (cadeado). Use Editar › Soltar o cadeado."); return false; }
      var nota = presos && mexe ? " " + presos + " travado(s) ficaram no lugar." : "";
      var trocar = function (lista, msg) { var n = blocos.slice(); ixs.forEach(function (i, k) { n[i] = lista[k]; }); return self.gravar(U, id, n, ixs, msg + nota); };
      var cada = function (f) { return sel.map(function (b) { return b.fixa ? b : f(b); }); };
      if (op === "girar-h" || op === "girar-a") return trocar(cada(function (b) { return e.girar(b, c.cx, c.cy, op === "girar-h" ? -90 : 90); }), "Girado 90°.");
      if (op === "girar") {
        if (arg == null) return this.dialogoGirar(U, id);
        var g = parseFloat(String(arg).replace(",", ".")); if (!isFinite(g)) { aviso("Ângulo inválido: digite um número (ex.: 30 ou -45)."); return false; }
        return trocar(cada(function (b) { return e.girar(b, c.cx, c.cy, g); }), "Girado " + String(g).replace(".", ",") + "° (anti-horário).");
      }
      if (op === "espelhar-h" || op === "espelhar-v") return trocar(cada(function (b) { return e.espelhar(b, op === "espelhar-v" ? "v" : "h", c.cx, c.cy); }), "Espelhado.");
      if (op === "vistas-x" || op === "vistas-y") {
        var vbs = sel.map(function (b) {
          if (b.tipo !== "viewport") return null;
          if (b.recorte) return { x: b.recorte.x0, y: b.recorte.y0, w: b.recorte.x1 - b.recorte.x0, h: b.recorte.y1 - b.recorte.y0 };
          var dz = U.desenhoVp(b); return dz && dz.vb ? dz.vb : null;
        });
        var av = e.alinharModelo(sel, vbs, op === "vistas-y" ? "y" : "x");
        if (!av.movidos) { aviso("Selecione pelo menos duas vistas 2D sem giro e sem cadeado."); return false; }
        return trocar(av.blocos, av.movidos + " vista(s) alinhada(s) pelo modelo" + (av.fora ? "; " + av.fora + " ficou no lugar (girada, travada ou sem desenho)." : "."));
      }
      if (op.indexOf("al-") === 0) return trocar(e.alinhar(sel, op.slice(3), c), "Alinhado.");
      if (op === "dist-h" || op === "dist-v") return trocar(e.distribuir(sel, op === "dist-v" ? "v" : "h"), "Distribuído com o mesmo espaço.");
      if (op === "travar" || op === "soltar") return trocar(sel.map(function (b) { var n = clone(b); if (op === "travar") n.fixa = true; else delete n.fixa; return n; }), op === "travar" ? "Travado: não move, não gira e não é apagado sem soltar." : "Cadeado solto.");
      if (op === "agrupar") return this.gravar(U, id, e.agrupar(blocos, ixs, "g" + Date.now().toString(36)), ixs, "Agrupado: um clique seleciona o grupo.");
      if (op === "desagrupar") return this.gravar(U, id, e.desagrupar(blocos, ixs), ixs, "Desagrupado.");
      if (op === "frente" || op === "tras") { var r = e.ordem(blocos, ixs, op); return this.gravar(U, id, r.blocos, r.ixs, op === "frente" ? "Trazido para a frente." : "Enviado para trás."); }
      if (op === "apagar") {
        if (presos) aviso(presos + " item(ns) travado(s) não foram apagados.");
        var tirar = ixs.filter(function (i) { return !blocos[i].fixa; }); if (!tirar.length) return false;
        return this.gravar(U, id, blocos.filter(function (b, i) { return tirar.indexOf(i) < 0; }), [], tirar.length + " item(ns) apagado(s). Ctrl+Z desfaz.");
      }
      if (op === "duplicar") return this.copias(U, id, 2, 1, 6, 0, true);
      if (op === "repetir") { if (arg == null) return this.dialogoRepetir(U, id); return this.copias(U, id, arg.nx, arg.ny, arg.dx, arg.dy); }
      return false;
    },
    copias: function (U, id, nx, ny, dx, dy, duplicar) {
      var a = U.achar(id), ixs = this.ixs(U, id); if (!a || !ixs.length) return false;
      var sel = ixs.map(function (i) { return a.folha.blocos[i]; }).filter(function (b) { return b.tipo !== "viewport" && b.tipo !== "vista"; });
      if (!sel.length) { aviso("A vista não se repete aqui: arraste-a outra vez do Navegador."); return false; }
      var novos = E().repetir(sel, nx, ny, dx, duplicar ? 6 : dy, "g" + Date.now().toString(36));
      if (!novos.length) { aviso("Nada para repetir (ou passa de " + E().TETO_COPIAS + " cópias)."); return false; }
      var n = a.folha.blocos.concat(novos), ni = []; for (var i = a.folha.blocos.length; i < n.length; i++) ni.push(i);
      return this.gravar(U, id, n, ni, duplicar ? "Duplicado (6 mm ao lado)." : novos.length + " cópias criadas.");
    },

    dialogo: function (titulo, html, ok) {
      if (!global.UI || !global.UI.modal) return false;
      global.UI.modal(titulo, html, [{ texto: "Cancelar", classe: "ghost", onClick: function () { global.UI.fecharModal(); } },
        { texto: "Aplicar", classe: "primary", onClick: function () { var v = {}; [].forEach.call(document.querySelectorAll("[data-pv-campo]"), function (e) { v[e.getAttribute("data-pv-campo")] = e.value; }); global.UI.fecharModal(); ok(v); } }]);
      return true;
    },
    dialogoGirar: function (U, id) {
      var self = this;
      return this.dialogo("Girar", '<label style="display:block;font-size:13px">Ângulo em graus (positivo = anti-horário)<br><input data-pv-campo="ang" value="45" style="width:120px"></label>', function (v) { self.executar(U, id, "girar", v.ang); });
    },
    dialogoRepetir: function (U, id) {
      var self = this, a = U.achar(id), ixs = this.ixs(U, id), c = E().caixaSel(ixs.map(function (i) { return a.folha.blocos[i]; }));
      var campo = function (k, r, v) { return '<label style="display:inline-block;width:46%;margin:4px 2%;font-size:12.5px">' + r + '<br><input data-pv-campo="' + k + '" value="' + v + '" style="width:100%"></label>'; };
      return this.dialogo("Repetir em linha ou grade", campo("nx", "Colunas (contando o original)", 3) + campo("ny", "Linhas", 1) + campo("dx", "Passo horizontal (mm)", Math.round(c.w + 5)) + campo("dy", "Passo vertical (mm)", Math.round(c.h + 5)), function (v) {
        var n = function (x) { return parseFloat(String(x).replace(",", ".")); };
        if (!isFinite(n(v.nx)) || !isFinite(n(v.ny)) || !isFinite(n(v.dx)) || !isFinite(n(v.dy))) { aviso("Preencha os quatro campos com números."); return; }
        self.executar(U, id, "repetir", { nx: n(v.nx), ny: n(v.ny), dx: n(v.dx), dy: n(v.dy) });
      });
    },

    /* ------------------------------------------------------------ menu, barra e propriedades */
    itensMenu: function (U, id) {
      var n = this.ixs(U, id).length;
      return OPS.map(function (o) { return { op: o[0], rotulo: o[1], motivo: n < o[2] ? (o[2] > 1 ? "Selecione pelo menos " + o[2] + " itens" : "Selecione um item") : "" }; });
    },
    menu: function (U, id, cx, cy) {
      var t = U._telas[id], self = this; if (!t) return null;
      U._fecharMenu();
      var m = document.createElement("div"); m.className = "pv-menu pv-menu-editar"; m.setAttribute("data-pv-menu", "editar");
      m.innerHTML = this.itensMenu(U, id).map(function (o) { return '<button type="button" data-pv-op="' + o.op + '"' + (o.motivo ? ' disabled title="' + o.motivo + '"' : "") + ">" + o.rotulo + "</button>"; }).join("") +
        '<button type="button" data-pv-op="tudo">Selecionar tudo (Ctrl+A)</button>' + (U._clip ? '<button type="button" data-pv-op="colar">Colar (Ctrl+V)</button>' : "") + '<button type="button" data-pv-op="copiar"' + (this.ixs(U, id).length ? "" : " disabled") + ">Copiar (Ctrl+C)</button>";
      var rc = t.el.getBoundingClientRect();
      m.style.left = (cx - rc.left + t.el.scrollLeft) + "px"; m.style.top = (cy - rc.top + t.el.scrollTop + 4) + "px";
      t.el.appendChild(m); U._menu = m;
      var rm = m.getBoundingClientRect();
      if (rm.bottom > rc.bottom - 4) m.style.top = Math.max(t.el.scrollTop + 4, t.el.scrollTop + rc.height - rm.height - 4) + "px";
      if (rm.right > rc.right - 4) m.style.left = Math.max(t.el.scrollLeft + 4, cx - rc.left + t.el.scrollLeft - rm.width) + "px";
      m.addEventListener("click", function (ev) {
        var q = ev.target.closest("[data-pv-op]"); if (!q || q.disabled) return; var op = q.getAttribute("data-pv-op"); U._fecharMenu();
        try { t.el.focus({ preventScroll: true }); } catch (eF) {}   /* o botão do menu some: sem isto o Delete e o Ctrl+Z iam para o nada */
        if (op === "tudo") self.tudo(U, id); else if (op === "colar") U.colarNaFolha(id); else if (op === "copiar") U.copiarSelecao(); else self.executar(U, id, op);
      });
      return m;
    },
    botaoBarra: function () { return '<button type="button" data-pv-acao="editar" title="Girar, espelhar, repetir, alinhar, distribuir, agrupar, travar e ordem (Shift+clique soma à seleção)">&#9998;&#8202;<small>Editar &#9662;</small></button>'; },
    /* Propriedades com vários selecionados */
    propsVarios: function (U, id) {
      var ixs = this.ixs(U, id); if (ixs.length < 2) return null;
      var self = this, a = U.achar(id), sel = ixs.map(function (i) { return a.folha.blocos[i]; });
      var des = sel.filter(function (b) { return b.tipo === "desenho" && b.esp != null; });
      var graf = [], acoes = [];
      if (des.length) {
        graf.push({ id: "m:esp", rotulo: "Espessura (todos os traços)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "(várias)" }].concat(["0.13", "0.18", "0.25", "0.35", "0.5", "0.7", "1", "1.4", "2"].map(function (v) { return { id: v, rotulo: v.replace(".", ",") + " mm" }; })) });
        graf.push({ id: "m:cor", rotulo: "Cor (todos os traços)", tipo: "lista", valor: "", opcoes: [{ id: "", rotulo: "(várias)" }, { id: "#000000", rotulo: "Preto" }, { id: "#ff0000", rotulo: "Vermelho" }, { id: "#0000ff", rotulo: "Azul" }, { id: "#008000", rotulo: "Verde" }, { id: "#ff8c00", rotulo: "Laranja" }, { id: "#808080", rotulo: "Cinza" }] });
      }
      this.itensMenu(U, id).forEach(function (o) { if (!o.motivo) acoes.push({ id: "op:" + o.op, rotulo: "", tipo: "botao", rotuloBotao: o.rotulo, fn: function () { self.executar(U, id, o.op); } }); });
      var secs = []; if (graf.length) secs.push({ nome: "Gráficos", params: graf }); secs.push({ nome: "Editar", params: acoes });
      return { daVista: true, semEditarTipo: true, titulo: ixs.length + " itens da folha", icone: "prancha", secoes: secs,
        onMudar: function (pid, valor) {
          var k = String(pid).slice(2); if (!valor || (k !== "esp" && k !== "cor")) return U.propsViewport(id, ixs[0]);
          var n = U.achar(id).folha.blocos.map(function (b, i) { if (ixs.indexOf(i) < 0 || b.tipo !== "desenho" || b.esp == null) return b; var q = clone(b); q[k] = k === "esp" ? +valor : String(valor); return global.FolhaDesenho.normalizar(q) || b; });
          self.gravar(U, id, n, ixs, "Aplicado a todos.");
          return U.propsViewport(id, ixs[ixs.length - 1]);
        } };
    },

    tecla: function (U, id, ev) {
      var k = String(ev.key || "").toLowerCase(), ctrl = ev.ctrlKey || ev.metaKey;
      if (!ctrl || ev.altKey) return false;
      if (k === "a") { this.tudo(U, id); return true; }
      if (k === "g") { this.executar(U, id, ev.shiftKey ? "desagrupar" : "agrupar"); return true; }
      if (k === "d") { this.executar(U, id, "duplicar"); return true; }
      return false;
    },

    /* ------------------------------------------------------------ eventos (depois dos do desenho, antes dos do bimfolhaui) */
    ligar: function (U, c, id) {
      var self = this, arrasto = null;
      function fora(ev) { return ev.target && ev.target.closest && (ev.target.closest(".pv-barra") || ev.target.closest(".pv-menu") || ev.target.closest(".pv-edit") || ev.target.closest("[data-pv-alca]") || ev.target.closest("[data-pv-colh]")); }
      function parar(ev) { ev.preventDefault(); ev.stopImmediatePropagation(); }
      c.addEventListener("pointerdown", function (ev) {
        var t = U._telas[id];
        if (ev.button !== 0 || U._editor || U._ferr || fora(ev) || (t && t.ativa)) return;
        var p = U._mm(id, ev), b = ev.target && ev.target.closest ? ev.target.closest("[data-pv-bloco]") : null, ix = b ? +b.getAttribute("data-pv-bloco") : -1;
        var soma = ev.shiftKey || ev.ctrlKey || ev.metaKey;
        if (soma) {
          if (!ev.target.closest(".pv-papel") || !p) return;
          parar(ev); U._fecharMenu(); try { c.focus({ preventScroll: true }); } catch (e) {}
          if (ix >= 0) { self.alternar(U, id, ix); return; }
          arrasto = { modo: "janela", x0: p.x, y0: p.y, x1: p.x, y1: p.y };
          try { c.setPointerCapture(ev.pointerId); } catch (e1) {}
          return;
        }
        var sel = self.ixs(U, id);
        if (ix >= 0 && sel.length > 1 && sel.indexOf(ix) >= 0 && p) {   /* arrastar um do conjunto leva todos */
          parar(ev); try { c.focus({ preventScroll: true }); } catch (e2) {}
          var a = U.achar(id);
          var els = sel.filter(function (i) { return a.folha.blocos[i] && !a.folha.blocos[i].fixa; }).map(function (i) { return t.el.querySelector('[data-pv-bloco="' + i + '"]'); }).filter(Boolean);
          arrasto = { modo: "mover", x0: p.x, y0: p.y, dx: 0, dy: 0, ixs: sel, els: els.map(function (e) { return { e: e, x: parseFloat(e.style.left), y: parseFloat(e.style.top) }; }) };
          try { c.setPointerCapture(ev.pointerId); } catch (e3) {}
        }
      }, true);
      c.addEventListener("pointermove", function (ev) {
        if (!arrasto) return; var p = U._mm(id, ev), t = U._telas[id]; if (!p || !t || !t.papel) return;
        ev.stopImmediatePropagation();
        if (arrasto.modo === "mover") {
          arrasto.dx = p.x - arrasto.x0; arrasto.dy = p.y - arrasto.y0;
          arrasto.els.forEach(function (q) { q.e.style.left = (q.x + arrasto.dx) + "mm"; q.e.style.top = (q.y + arrasto.dy) + "mm"; });
          return;
        }
        arrasto.x1 = p.x; arrasto.y1 = p.y;
        var el = t.papel.querySelector("[data-pv-janela]");
        if (!el) { el = document.createElement("div"); el.setAttribute("data-pv-janela", "1"); el.style.cssText = "position:absolute;pointer-events:none;z-index:8;box-sizing:border-box"; t.papel.appendChild(el); }
        var cruza = p.x < arrasto.x0;
        el.style.border = (1 / (t.escalaTela || 1)) + "px " + (cruza ? "dashed #0a8a3a" : "solid #1a6cb5"); el.style.background = cruza ? "rgba(10,138,58,.08)" : "rgba(26,108,181,.08)";
        el.style.left = Math.min(arrasto.x0, p.x) + "mm"; el.style.top = Math.min(arrasto.y0, p.y) + "mm"; el.style.width = Math.abs(p.x - arrasto.x0) + "mm"; el.style.height = Math.abs(p.y - arrasto.y0) + "mm";
      }, true);
      c.addEventListener("pointerup", function (ev) {
        if (!arrasto) return; var m = arrasto, t = U._telas[id]; arrasto = null; ev.stopImmediatePropagation();
        var a = U.achar(id); if (!a) return;
        if (m.modo === "janela") {
          [].forEach.call(t.el.querySelectorAll("[data-pv-janela]"), function (e) { e.parentNode.removeChild(e); });
          if (Math.abs(m.x1 - m.x0) < 1 && Math.abs(m.y1 - m.y0) < 1) return;
          var novos = E().naJanela(a.folha.blocos, m.x0, m.y0, m.x1, m.y1, m.x1 < m.x0), sel = self.ixs(U, id);
          novos.forEach(function (i) { E().grupoDe(a.folha.blocos, i).forEach(function (j) { if (sel.indexOf(j) < 0) sel.push(j); }); });
          self.definir(U, id, sel); return;
        }
        if (Math.abs(m.dx) < 0.5 && Math.abs(m.dy) < 0.5) return;
        var n = a.folha.blocos.map(function (b, i) { return m.ixs.indexOf(i) >= 0 && !b.fixa ? E().mover(b, Math.round(m.dx * 10) / 10, Math.round(m.dy * 10) / 10) : b; });
        self.gravar(U, id, n, m.ixs, "Movidos " + m.els.length + " itens.");
      }, true);
      c.addEventListener("keydown", function (ev) {
        var tg = ev.target, t = U._telas[id]; if (tg && (tg.tagName === "INPUT" || tg.tagName === "TEXTAREA" || tg.isContentEditable)) return;
        if (U._ferr || (t && t.ativa)) return;
        if (self.tecla(U, id, ev)) parar(ev);
      }, true);
    }
  };
  global.FolhaEditarUI = F;
  if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
