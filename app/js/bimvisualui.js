/* =====================================================================
 * bimvisualui.js — a TELA dos MODELOS DE VISTA PRONTOS (js/bimvisual.js): a galeria com miniatura, o seletor da barra de status, e o 3D.
 * ES5. O que muda no desenho mora no motor; aqui só se escolhe, e a escolha é gravada por js/bimmodelovista.js (escolherVisual, uma op, Ctrl+Z).
 *
 * POR QUE UM LUGAR SÓ (Rogério, 29/12/2026): "quando a gente selecionar esse modelo de vista, ele vai alterar o 3D, a planta baixa… se eu
 * gerar uma prancha, ele vai gerar com esse modelo". A escolha é do PROJETO; quem quer uma vista diferente troca só aquela.
 * ===================================================================== */
(function (global) {
  "use strict";

  function B() { return global.BimVisual || null; }
  function MV() { return global.BimModeloVista || null; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var BimVisualUI = {
    /* a vista 2D que está na frente (id) ou null */
    vistaAtiva: function () { try { return global.BimVistasUI && global.BimVistasUI._vista2d ? global.BimVistasUI._vista2d() || null : null; } catch (e) { return null; } },
    doProjeto: function () { var M = MV(), q = null; try { q = M && M.ativo() ? M.visualDe(null) : null; } catch (e) { q = null; } return q ? q.id : ""; },
    /* o 3D segue o modelo do projeto: estilo, aresta, sombra e cor de fundo. ⚠ Só chama o visualizador quando muda: trocar de estilo refaz material */
    _tres: "",
    aplicar3d: function (forcar) {
      var b = global.BIM, id = this.doProjeto(), V = id && B() ? B().ler(id, "tres") : null; if (!b || !b.visual3d) return false;
      if (!forcar && this._tres === id) return false;
      this._tres = id; b.visual3d(V ? V.tres : null);
      /* as texturas da foto da vista já ficam carregadas: a folha é desenhada de uma vez e não espera */
      if (V && V.fundo && b.fundoPreparar) { try { b.fundoPreparar(V.fundo); } catch (e) { /* a foto sai com a cor lisa */ } }
      return true;
    },
    escolher: function (id, soVista, disc) {
      var M = MV(), a = this.vistaAtiva(), ok, q; if (!M || !B()) return false;
      ok = M.escolherVisual(id || "", soVista ? a : null, disc); this.pintar();
      /* a pessoa escolheu o de elétrica olhando a planta de arquitetura: a vista não muda, e sem recado parece que nada aconteceu */
      if (ok && id && !soVista && a && B().disciplina(id)) { q = M.visualDe(a); if ((!q || q.id !== id) && global.UI && global.UI.toast) global.UI.toast("“" + B().nome(id) + "” vale no 3D, na Coordenação e nas vistas e folhas de " + (B().disciplina(id) === "eletrica" ? "elétrica" : "hidrossanitário") + ". Esta vista é de outra disciplina e continua como estava.", "info"); }
      return ok;
    },
    /* ------------------------------------------------------------ a barra de status */
    pintar: function () {
      var cx = typeof document !== "undefined" ? document.querySelector("[data-rv-visual-caixa]") : null, sel = cx && cx.querySelector("select"), M = MV(); if (!cx || !sel) return;
      if (!B() || !M || !M.ativo()) { cx.hidden = true; return; }
      var a = this.vistaAtiva(), q = M.visualDe(a), id = q ? q.id : "", v = a ? M.estado().vistas[a] : null, so = !!(v && v.visual), dig = id + "|" + so; cx.hidden = false;
      if (sel.getAttribute("data-dig") === dig) return;
      function op(o) { return '<option value="' + esc(o.id) + '"' + (o.id === id ? " selected" : "") + ">" + esc(o.nome) + (so && o.id === id ? " (só nesta vista)" : "") + "</option>"; }
      sel.innerHTML = B().SECOES.map(function (S) { return '<optgroup label="' + esc(S.rotulo) + '">' + B().lista().filter(function (o) { return o.disc === S.disc; }).map(op).join("") + "</optgroup>"; }).join("") + '<option value="*">Ver todos com miniatura…</option>';
      sel.value = id; sel.setAttribute("data-dig", dig);
    },
    mudarBarra: function (valor) {
      var a = this.vistaAtiva(), M = MV(), v = a && M ? M.estado().vistas[a] : null, cx = document.querySelector("[data-rv-visual-caixa] select");
      if (cx) cx.removeAttribute("data-dig");
      if (valor === "*") { this.pintar(); this.abrir(); return; }
      this.escolher(valor, !!(v && v.visual));   /* a vista que já tem o modelo só dela continua trocando só o dela */
    },
    /* ------------------------------------------------------------ a galeria */
    abrir: function () {
      var U = global.UI, M = MV(), self = this; if (!U || !M || !B()) return false;
      if (!M.ativo()) { U.toast("Abra um projeto no NativBIM para escolher o modelo de vista.", "aviso"); return false; }
      var a = this.vistaAtiva(), d = a && global.Bim2D ? global.Bim2D.def(a) : null, v = a ? M.estado().vistas[a] : null, onde = v && v.visual ? "vista" : "obra";
      function atual() { var q = M.visualDe(onde === "vista" ? a : null); return q ? q.id : ""; }
      /* uma seção por disciplina: cada uma guarda o seu modelo. O último escolhido é o do 3D e da Coordenação */
      function escolhido(S, id, ob) { var q; if (onde === "vista") return B().disciplina(id) === S.disc ? id : null; if (S.disc) return ob[S.disc] || ""; q = M.visualDaDisciplina("arquitetura"); return q ? q.id : ""; }
      function secao(S, id, ob) {
        var sel = escolhido(S, id, ob), L = B().lista().filter(function (o) { return o.disc === S.disc; });
        if (S.disc && onde !== "vista") L.unshift({ id: "", nome: "Igual ao de arquitetura", para: "Sem modelo próprio", resumo: "As vistas de " + S.rotulo.toLowerCase() + " seguem o modelo escolhido na primeira parte. As folhas geradas saem no padrão de sempre." });
        return '<h3 class="bvz-sec" tabindex="-1" data-bvz-sec="' + (S.disc || "geral") + '">' + esc(S.rotulo) + '</h3><div class="bvz-grade" role="listbox" aria-label="' + esc("Modelos de vista: " + S.rotulo) + '">' + L.map(function (o) {
          return '<button type="button" role="option" class="bvz-item" data-bvz="' + esc(o.id) + '" data-bvz-disc="' + (S.disc || "geral") + '" aria-selected="' + (o.id === sel) + '"><span class="bvz-mini">' + B().miniatura(o.id, S.disc) + '</span><b>' + esc(o.nome) + (o.id && o.id === ob.id && onde !== "vista" ? ' <em class="bvz-3d">no 3D</em>' : "") + "</b><i>" + esc(o.para) + "</i><span>" + esc(o.resumo) + "</span></button>";
        }).join("") + "</div>";
      }
      function corpo() {
        var id = atual(), ob = (M.estado().visual || {}).obra || {}, Vq = id ? B().ler(id, "corte") : null;
        return '<div data-modal-largo class="bvz">' +
          '<p class="muted" style="margin:0 0 10px">O modelo muda a planta, o corte, a fachada, o 3D e a folha: linhas, cores, vidro, piso, cotas e símbolos. Hidrossanitário e elétrica têm os deles, e o último que você escolher vale no 3D. Folha de hidrossanitário ou de elétrica que já estava pronta muda quando você gerar de novo. O seu projeto não muda, e Ctrl+Z desfaz.</p>' +
          (d ? '<div class="bvz-onde" role="radiogroup" aria-label="Onde vale"><label><input type="radio" name="bvz-onde" value="obra"' + (onde === "obra" ? " checked" : "") + '> No projeto inteiro</label><label><input type="radio" name="bvz-onde" value="vista"' + (onde === "vista" ? " checked" : "") + "> Só em " + esc(d.nome) + "</label></div>" : "") +
          '<div class="bvz-ir" role="group" aria-label="Ir para">' + B().SECOES.map(function (S) { return '<button type="button" class="btn sm" data-bvz-ir="' + (S.disc || "geral") + '">' + esc(S.rotulo) + "</button>"; }).join("") + "</div>" +
          B().SECOES.map(function (S) { return secao(S, id, ob); }).join("") +
          (Vq ? '<label class="bvz-cotas">Cotas e níveis <select data-bvz-cotas><option value="">Como o modelo ' + (Vq.cota.ver ? "(mostra)" : "(não mostra)") + '</option><option value="sim"' + (ob.cotas === "sim" ? " selected" : "") + '>Mostrar</option><option value="nao"' + (ob.cotas === "nao" ? " selected" : "") + ">Esconder</option></select></label>" : "") + "</div>";
      }
      var bg = U.modal("Modelos de vista prontos", corpo(), [{ texto: "Fechar", classe: "primary", onClick: function () { U.fecharModal(); } }]), alvo = bg && bg.querySelector ? bg.querySelector(".body") : document.querySelector("#modal-bg .body"); if (!alvo) return false;
      function repinta() { var y = alvo.scrollTop; alvo.innerHTML = corpo(); alvo.scrollTop = y; }
      /* os de hidro e de elétrica ficam abaixo da dobra: sem o atalho, quem procurava por eles via só os de arquitetura */
      function ir(q) { var h = alvo.querySelector('[data-bvz-sec="' + q + '"]'); if (!h) return; alvo.scrollTop += h.getBoundingClientRect().top - alvo.getBoundingClientRect().top - 10; h.focus({ preventScroll: true }); }
      var dv = ""; try { dv = v ? M.efetivo(v, M.estado()).disciplina : ""; } catch (eV) { dv = ""; }
      if (dv === "hidraulica" || dv === "eletrica") ir(dv);
      alvo.addEventListener("click", function (ev) {
        var at = ev.target.closest ? ev.target.closest("[data-bvz-ir]") : null; if (at) { ir(at.getAttribute("data-bvz-ir")); return; }
        var b = ev.target.closest ? ev.target.closest("[data-bvz]") : null; if (!b) return;
        var qual = b.getAttribute("data-bvz"), dq = b.getAttribute("data-bvz-disc");
        self.escolher(qual, onde === "vista", qual ? "" : dq); repinta();
        var f = alvo.querySelector('[data-bvz="' + qual + '"][data-bvz-disc="' + dq + '"]'); if (f) f.focus();
      });
      alvo.addEventListener("change", function (ev) {
        if (ev.target.name === "bvz-onde") { onde = ev.target.value; repinta(); }
        else if (ev.target.hasAttribute("data-bvz-cotas")) { if ((M.estado().visual || {}).obra) M.cotasVisual(ev.target.value); else U.toast("Isto vale para o modelo do projeto inteiro. Escolha um em “No projeto inteiro”.", "aviso"); repinta(); }
      });
      return true;
    },
    _ligar: function () {
      var self = this; if (this._ligado || typeof window === "undefined" || !window.addEventListener) return; this._ligado = true;
      /* modelo aberto ou trocado de obra: o 3D veste o modelo do projeto. ⚠ `forcar` só quando há um: sem modelo o 3D fica como a pessoa deixou */
      window.addEventListener("bim:modelos", function () { try { var id = self.doProjeto(); if (id !== self._tres || id) self.aplicar3d(!!id && id !== self._tres); self.pintar(); } catch (e) { /* a cara do desenho nunca derruba o abrir do modelo */ } });
    }
  };
  BimVisualUI._ligar();
  global.BimVisualUI = BimVisualUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimVisualUI;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
