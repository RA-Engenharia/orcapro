/* =====================================================================
 * bimfavoritosui.js — a GALERIA de favoritos e recentes da caixa de
 * ferramentas, e o ARMAR com uma receita (16/12/2026, Fase 2).
 *
 * O motor (receita, documento gravado, miniatura, nome) é o js/bimfavoritos.js.
 * Aqui:
 *  · a SETINHA de cada ferramenta com tipo na caixa (o slot que a Fase 1
 *    deixou: .bcx-seta). Abre a galeria: clique na setinha (o canto de baixo
 *    à direita do botão), botão direito no botão, toque longo, ou a seta →
 *    / tecla de menu com o botão em foco;
 *  · a galeria: Favoritos e Recentes com a miniatura do tipo, "Guardar o
 *    atual como favorito" e, no grupo Documentar, "Mais ferramentas"
 *    (Medir e Região preenchida, que saíram da caixa para ela caber);
 *  · aplicar(receita): arma a ferramenta pelo MESMO caminho do clique na caixa
 *    (BimShell.executar com o id da fita) e depois põe o tipo e as opções pelo
 *    MESMO caminho de quem muda na Barra de opções / Propriedades
 *    (BimBarraOpcoes._campo, BimArqTipos.aplicar, BimArqUI.cfg). Nada de atalho
 *    paralelo: se a fita mudar a ferramenta, o favorito acompanha;
 *  · o RECENTE: a receita da ferramenta armada é lida ao armar e a cada pintura
 *    da Barra de opções; ao sair, se a ferramenta modelou algo, ela entra nos
 *    recentes (js/bimbarraopcoes.js armou chama aoArmar).
 * Prova: tools/test-bimfavoritos.js (puro) e tools/e2e-bim-favoritos.js.
 * ===================================================================== */
(function (global) {
  "use strict";

  function F() { return global.BimFavoritos || null; }
  function R() { return global.BimRibbon || null; }
  function SH() { return global.BimShell || null; }
  function BO() { return global.BimBarraOpcoes || null; }
  function AU() { return global.BimArqUI || null; }
  function AT() { return global.BimArqTipos || null; }
  function G() { return global.Gestao || null; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function ico(nome, tam, id) { try { if (global.IconesBim && global.IconesBim.get) return global.IconesBim.get(nome, tam || 16, id) || ""; return global.Icones && global.Icones.get ? (global.Icones.get(nome, tam || 16) || "") : ""; } catch (e) { return ""; } }
  function status(t) { try { var s = SH(); if (s && s.status) s.status(t); } catch (e) {} }
  function toast(t, k) { try { if (global.UI && global.UI.toast) global.UI.toast(t, k || "info"); } catch (e) {} }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function armazenamento() { try { return global.localStorage || null; } catch (e) { return null; } }
  function usuario() { try { var A = global.Auth && global.Auth._usuario; if (A) return String(A.uid || A.id || A.email || "local"); } catch (e) {} return "local"; }
  function rotulo(c) { return String((c && c.rotulo) || "").split("\n").join(" ").replace(/\s+/g, " ").replace(/^\s+|\s+$/g, ""); }
  function comRetrato() { var P = global.RetratoPeca; return !!(P && P.disponivel && P.disponivel()); }
  function nOps() { try { var b = global.BIM; return b && b.editarOps ? (b.editarOps() || []).length : 0; } catch (e) { return 0; } }

  /* a ferramenta da FITA que corresponde à ferramenta armada no editor (a família: pela categoria dela) */
  var SUB_FERR = { parede: "parede", laje: "piso", pilar: "pilar", viga: "viga" };
  /* o grupo Documentar ganha a galeria "Mais ferramentas" (o que saiu da caixa para ela caber a 900 px de altura) */
  var MAIS = ["medir", "p7-regiao"];

  var BimFavoritosUI = {
    _gal: null, _armado: null,

    /* ------------------------------------------------------------ dependências do motor (nome e miniatura) */
    deps: function () {
      return {
        rotuloParede: function (id) { var A = global.AlvTipos; return A && A.TIPOS && A.TIPOS[id] ? A.TIPOS[id].rotulo : ""; },
        rotuloLaje: function (id) { var B = global.BimArq, t = B && B.TIPOS_LAJE ? B.TIPOS_LAJE.filter(function (x) { return x.id === id; })[0] : null; return t ? t.rotulo : ""; },
        espessuraLaje: function (id) { var B = global.BimArq, t = B && B.TIPOS_LAJE ? B.TIPOS_LAJE.filter(function (x) { return x.id === id; })[0] : null; return t ? t.espessura : null; },
        camadasParede: function (id) {
          var A = global.AlvTipos, B = global.BimArq; if (!A || !B || !B.tipoParede || !A.tipo || !A.TIPOS || !A.TIPOS[id]) return null;
          var t = B.tipoParede(A.tipo(id)); return t ? t.camadas : null;
        },
        nomeFamilia: function (famId, tipoId) { var it = BimFavoritosUI._itemFamilia(famId, tipoId); return it ? it.nome : ""; },
        iconeFamilia: function (famId, tipoId) {
          var it = BimFavoritosUI._itemFamilia(famId, tipoId); if (!it) return "";
          if (it.foto && comRetrato()) return it.icone || "";   /* o retrato entra no cartão logo depois (_retrato): desenhar a miniatura antes seria trabalho jogado fora */
          try { if (typeof it.miniatura === "function") { var m = it.miniatura(); if (m) return m; } } catch (e) {}
          return it.icone || "";
        }
      };
    },
    /* a FOTO da porta, da janela ou do componente no cartão (js/retratopeca.js), no lugar do ícone igual para todos */
    _retrato: function (b, r) {
      var P = global.RetratoPeca, t = comRetrato() ? this._itemFamilia(r.famId, r.tipoId) : null, cx = b.querySelector(".bfv-mini");
      if (!t || !t.foto || !cx) return;
      function por(src) { if (!src) return; var im = document.createElement("img"); im.className = "bfv-img"; im.alt = ""; im.src = src; cx.innerHTML = ""; cx.appendChild(im); }
      cx.className += " bfv-mini-foto";
      por(P.pedir(t.famId, t.tipoId, P.medida("cartao", ""), por));   /* deitada também na porta: o cartão é mais largo que alto */
    },
    /* o item do seletor de tipos (js/bimarqtipos.js) da família/tipo — o mesmo que o clique na lista arma */
    _itemFamilia: function (famId, tipoId) {
      var A = AT(); if (!A || !A.catalogo) return null;
      var cats = A.ORDEM || ["porta", "janela", "componente"], achou = null;
      cats.some(function (cat) {
        achou = A.catalogo(cat).filter(function (t) { return t.famId === famId && String(t.tipoId) === String(tipoId == null ? "" : tipoId); })[0] || null;
        return !!achou;
      });
      return achou;
    },
    /* a categoria de uma família (porta, janela ou a do componente) pela biblioteca do seletor */
    categoriaFamilia: function (famId) {
      var A = AT(), f = null; if (!A || !A.fontes) return "";
      try { (A.fontes() || []).some(function (x) { if (x && x.id === famId) { f = x; return true; } return false; }); } catch (e) { f = null; }
      return f ? String(f.categoria || "") : "";
    },

    /* ------------------------------------------------------------ a RECEITA da ferramenta como ela está agora */
    receitaAtual: function (ferr) {
      var r = { ferr: ferr }, Bo = BO(), U = AU(), c = null;
      try {
        if (ferr === "parede") {
          var g = G(); c = Bo ? Bo.cfg("parede") : {};
          r.tipoParede = g && g._alvTipoId ? g._alvTipoId : ""; r.linhaLoc = c.linhaLoc; r.encadear = c.encadear; r.unir = c.unir; r.desloc = c.desloc; r.raio = c.raio;
        } else if (ferr === "piso") {
          c = U && U.cfg ? U.cfg() : {}; r.tipoLaje = c.tipoLajeId;
        } else if (ferr === "pilar" || ferr === "viga") {
          c = U && U.cfg ? U.cfg() : {}; var pil = ferr === "pilar";
          r.perfil = clone(pil ? c.perfilPilar : c.perfilViga); r.material = pil ? c.materialPilar : c.materialViga; if (pil) r.giro = +c.giroPilar || 0;
        } else if (ferr === "porta" || ferr === "janela" || ferr === "componente") {
          var A = AT(), t = A && A.atual ? A.atual(ferr) : null;
          if (t) { r.famId = t.famId; r.tipoId = t.tipoId; r.cat = ferr; }
          /* o peitoril é da instância: vale o da barra (o que vai na próxima) só se a família armada é esta */
          var eq = Bo && Bo._esquadria ? Bo._esquadria() : null, P = global.BimPlantaModelar, a = P && P.api ? P.api() : null, tr = null;
          try { tr = a && a.traco ? a.traco() : null; } catch (eT) { tr = null; }
          if (eq && eq.peitoril != null && tr && tr.famSel && t && tr.famSel.famId === t.famId) r.peitoril = eq.peitoril;
          if (Bo && ferr !== "componente") { r.virar = !!Bo.cfg("familia").virar; r.mao = !!Bo.cfg("familia").mao; }
        }
      } catch (e) { /* lê o que der */ }
      return F() ? F().sanear(r) : r;
    },

    /* ------------------------------------------------------------ ARMAR com a receita */
    aplicar: function (receita) {
      var Fv = F(), r = Fv ? Fv.sanear(receita) : null, s = SH(), Rb = R(); if (!r || !s || !Rb) return false;
      var cm = Rb.comando ? Rb.comando(r.ferr) : null;
      if (!cm) { toast("A ferramenta deste favorito (" + r.ferr + ") não está na fita desta disciplina.", "aviso"); return false; }
      /* ⚠ ferramenta que liga/desliga JÁ ligada não recebe o executar: ele a desligaria (o mesmo cuidado do duplo clique da caixa) */
      var alterna = (cm.tipo || "botao") === "alterna";
      if (!alterna || !Rb.ativo(r.ferr)) { var X = global.BimCaixaUI; if (X && X.executar) X.executar(r.ferr); else s.executar(r.ferr); }
      if (alterna && !Rb.ativo(r.ferr)) { status("Não consegui armar " + rotulo(cm) + "."); return false; }
      var Bo = BO(), U = AU(), sub = Bo && Bo.ferramenta ? Bo.ferramenta() : null, faltou = "";
      try {
        if (r.ferr === "parede" && Bo && sub) {
          var AT2 = global.AlvTipos;
          if (r.tipoParede) { if (AT2 && AT2.TIPOS && AT2.TIPOS[r.tipoParede]) Bo._campo(sub, "tipoParede", r.tipoParede); else faltou = "o tipo de parede " + r.tipoParede; }
          if (r.linhaLoc) Bo._campo(sub, "linhaLoc", r.linhaLoc);
          ["encadear", "unir"].forEach(function (k) { if (typeof r[k] === "boolean") { Bo.mudar(sub, k, r[k]); Bo._aplicar(sub, k); } });
          ["desloc", "raio"].forEach(function (k) { if (fin(r[k])) Bo._campo(sub, k, String(r[k])); });
          if (U && U._repintar) U._repintar();
        } else if (r.ferr === "piso" && Bo && sub) {
          if (r.tipoLaje) Bo._campo(sub, "tipoLaje", r.tipoLaje);
          if (U && U._repintar) U._repintar();
        } else if ((r.ferr === "pilar" || r.ferr === "viga") && U && U.cfg) {
          var c = U.cfg(), pil = r.ferr === "pilar";
          if (r.perfil) { if (pil) c.perfilPilar = clone(r.perfil); else c.perfilViga = clone(r.perfil); }
          if (r.material) { if (pil) c.materialPilar = r.material; else c.materialViga = r.material; }
          if (pil && fin(r.giro)) c.giroPilar = r.giro;
          if (U.enviar) U.enviar();
          if (U._repintar) U._repintar();
        } else if (r.famId) {
          var it = this._itemFamilia(r.famId, r.tipoId), A = AT();
          if (it && A && A.aplicar) A.aplicar(it); else faltou = "a família " + r.famId;
          sub = Bo && Bo.ferramenta ? Bo.ferramenta() : sub;
          if (Bo && sub === "familia") {
            if (fin(r.peitoril) && Bo._esquadria && Bo._esquadria() && Bo._esquadria().peitoril != null) Bo._campo(sub, "fam:peitoril", String(r.peitoril));
            if (typeof r.virar === "boolean" && r.ferr !== "componente" && !!Bo.cfg("familia").virar !== r.virar) {
              var PM = global.BimPlantaModelar; if (PM && PM.familiaVirar) PM.familiaVirar(r.virar);
              Bo.mudar(sub, "virar", r.virar);
            }
            /* o lado da dobradiça (24/12/2026): favorito guardado antes disso não tem o campo e deixa a mão como está */
            if (typeof r.mao === "boolean" && r.ferr !== "componente" && !!Bo.cfg("familia").mao !== r.mao) {
              var PM2 = global.BimPlantaModelar; if (PM2 && PM2.familiaPor) PM2.familiaPor({ Mao_direita: r.mao });
              Bo.mudar(sub, "mao", r.mao);
            }
          }
        }
        if (Bo && Bo.pintar) Bo.pintar();
      } catch (e) { faltou = faltou || "parte das opções"; }
      var nm = Fv.nome(r, this.deps()), det = Fv.detalhe(r);
      if (faltou) toast(rotulo(cm) + " armada, mas " + faltou + " não existe mais nesta biblioteca: ficou o tipo de antes.", "aviso");
      else status(rotulo(cm) + " armada: " + nm + (det ? " (" + det + ")" : "") + ". Clique no modelo para colocar.");
      this._lerArmado();
      return !faltou;
    },

    /* ------------------------------------------------------------ RECENTES (chamado pelo js/bimbarraopcoes.js armou e pintar) */
    _ferrDoSub: function (sub) {
      if (SUB_FERR[sub]) return SUB_FERR[sub];
      if (sub !== "familia") return null;
      var P = global.BimPlantaModelar, a = P && P.api ? P.api() : null, tr = null;
      try { tr = a && a.traco ? a.traco() : null; } catch (e) { tr = null; }
      var fid = tr && tr.famSel ? tr.famSel.famId : null; if (!fid) return null;
      var cat = this.categoriaFamilia(fid), Fv = F();
      if (cat === "porta" || cat === "janela") return cat;
      return Fv && Fv.COMPONENTE.indexOf(cat) >= 0 ? "componente" : null;
    },
    _lerArmado: function () {
      var a = this._armado; if (!a) return;
      var f = this._ferrDoSub(a.sub) || a.ferr; if (!f) return;
      a.ferr = f; a.r = this.receitaAtual(f);
    },
    aoArmar: function (sub) {
      var a = this._armado, self = this;
      if (a && a.sub !== sub) {
        /* saiu da ferramenta: se ela modelou alguma coisa, a receita entra nos recentes */
        if (a.r && nOps() > a.n0) this.usar(a.r);
        this._armado = null;
      }
      if (sub && (!this._armado || this._armado.sub !== sub)) {
        this._armado = { sub: sub, n0: nOps(), ferr: null, r: null };
        this._lerArmado();
        /* o tipo pode chegar logo depois do armar (o seletor de tipos repinta): lê de novo no próximo instante */
        setTimeout(function () { if (self._armado && self._armado.sub === sub) self._lerArmado(); }, 0);
      }
    },
    aoPintarBarra: function () { this._lerArmado(); },
    usar: function (receita) {
      var Fv = F(); if (!Fv) return null;
      var st = armazenamento(), u = usuario(), d = Fv.ler(st, u), id = Fv.usar(d, receita, Date.now());
      if (id) Fv.gravar(st, u, d);
      return id;
    },
    guardar: function (receita, nome) {
      var Fv = F(); if (!Fv) return null;
      var r = Fv.sanear(receita); if (!r) return null;
      if (nome) r.nome = nome;
      var st = armazenamento(), u = usuario(), d = Fv.ler(st, u), id = Fv.guardar(d, r, Date.now());
      if (id && !Fv.gravar(st, u, d)) return null;
      return id;
    },
    lista: function (ferr) { var Fv = F(); return Fv ? Fv.daFerramenta(Fv.ler(armazenamento(), usuario()), ferr) : { favoritos: [], recentes: [] }; },

    /* ------------------------------------------------------------ A GALERIA */
    /* tem galeria? (ferramenta com tipo, ou do grupo Documentar — onde mora o "Mais ferramentas") */
    temGaleria: function (id, grupo) { var Fv = F(); return !!(Fv && (Fv.temGaleria(id) || grupo === "documentar")); },
    aberta: function () { return !!(this._gal && this._gal.isConnected); },
    fechar: function (devolverFoco) {
      var g = this._gal; if (!g) return false;
      this._gal = null;
      if (g.parentNode) g.parentNode.removeChild(g);
      if (this._fora) { document.removeEventListener("pointerdown", this._fora, true); this._fora = null; }
      var bt = this._bt; this._bt = null;
      if (bt) bt.setAttribute("aria-expanded", "false");
      if (devolverFoco && bt && bt.isConnected) { try { bt.focus(); } catch (e) {} }
      return true;
    },
    abrir: function (id, bt, grupo) {
      var Fv = F(), s = SH(), Rb = R(); if (!Fv || !s || !Rb || !bt) return false;
      this.fechar(false);
      var raiz = (s.raiz && s.raiz()) || document.body, self = this, cm = Rb.comando(id);
      var nomeF = rotulo(cm) || id, comTipo = Fv.temGaleria(id), deps = this.deps();
      var g = el("div", "bfv-gal"); g.setAttribute("role", "dialog"); g.setAttribute("aria-label", nomeF + (comTipo ? " — favoritos e recentes" : " — mais ferramentas"));
      g.setAttribute("data-bfv-gal", id);
      var cab = el("div", "bfv-cab");
      cab.appendChild(el("span", "bfv-tit", nomeF));
      var x = el("button", "bfv-x"); x.type = "button"; x.title = "Fechar (Esc)"; x.setAttribute("aria-label", "Fechar"); x.innerHTML = ico("fechar", 16) || "×";
      x.onclick = function () { self.fechar(true); };
      cab.appendChild(x); g.appendChild(cab);
      if (comTipo) {
        var L = this.lista(id);
        g.appendChild(this._secao("Favoritos", L.favoritos, id, deps, "Nenhum favorito ainda. Ajuste o tipo e as opções e clique em “Guardar o atual”."));
        g.appendChild(this._secao("Recentes", L.recentes, id, deps, "Os tipos que você usar com esta ferramenta aparecem aqui."));
        var gd = el("button", "bfv-guardar"); gd.type = "button"; gd.setAttribute("data-bfv", "guardar");
        var atual = this.receitaAtual(id), nmA = Fv.nome(atual, deps);
        gd.innerHTML = (ico("estrela", 16) || "") + "<span>Guardar o atual como favorito</span>";
        gd.title = "Guarda " + nomeF.toLowerCase() + ": " + nmA + (Fv.detalhe(atual) ? " (" + Fv.detalhe(atual) + ")" : "") + " — o tipo e as opções da Barra de opções.";
        gd.onclick = function () {
          var idF = self.guardar(self.receitaAtual(id));
          if (idF) { status("Favorito guardado: " + Fv.nome(self.receitaAtual(id), deps) + "."); self.abrir(id, bt, grupo); }
          else toast("Não consegui guardar o favorito (armazenamento cheio ou limite de " + Fv.FAVORITOS_MAX + " favoritos).", "aviso");
        };
        g.appendChild(gd);
      }
      if (grupo === "documentar" || !comTipo) {
        var mais = MAIS.filter(function (k) { var c = Rb.comando(k); return c && (!Rb.visivel || Rb.visivel(c)); });
        if (mais.length) {
          var sec = el("div", "bfv-sec"); sec.appendChild(el("div", "bfv-sec-tit", "Mais ferramentas"));
          var lm = el("div", "bfv-mais");
          mais.forEach(function (k) {
            var c = Rb.comando(k), b = el("button", "bfv-mais-bt"); b.type = "button"; b.setAttribute("data-bfv-cmd", k);
            var nIco = global.Icones && global.Icones.deComando ? global.Icones.deComando(k, c.icone) : c.icone;
            b.innerHTML = ico(nIco || "quadrado", 16, k) + "<span>" + esc(rotulo(c)) + "</span>";
            b.title = rotulo(c) + (c.dica ? " — " + c.dica : "");
            b.onclick = function () { self.fechar(false); var X = global.BimCaixaUI; if (X && X.executar) X.executar(k); else s.executar(k); };
            lm.appendChild(b);
          });
          sec.appendChild(lm); g.appendChild(sec);
        }
      }
      g.addEventListener("keydown", function (ev) {
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); self.fechar(true); return; }
        var k = ev.key; if (k !== "ArrowDown" && k !== "ArrowUp" && k !== "ArrowLeft" && k !== "ArrowRight" && k !== "Home" && k !== "End") return;
        var Ls = [].filter.call(g.querySelectorAll("button"), function (b) { return !b.disabled && b.getClientRects().length > 0; });
        var i = Ls.indexOf(document.activeElement), n = Ls.length; if (!n) return;
        var a = k === "Home" ? 0 : k === "End" ? n - 1 : (k === "ArrowDown" || k === "ArrowRight") ? (i + 1) % n : (i <= 0 ? n - 1 : i - 1);
        try { Ls[a].focus(); } catch (e) {} ev.preventDefault(); ev.stopPropagation();
      });
      raiz.appendChild(g);
      /* lugar: à direita da caixa, na altura do botão; sem passar da tela */
      var cx = bt.closest ? bt.closest(".rv-caixa") : null, rc = (cx || bt).getBoundingClientRect(), rb = bt.getBoundingClientRect();
      var alt = global.innerHeight || 800, h = g.offsetHeight || 300;
      g.style.left = Math.round(rc.right + 6) + "px";
      g.style.top = Math.round(Math.max(8, Math.min(rb.top - 8, alt - h - 8))) + "px";
      this._gal = g; this._bt = bt; bt.setAttribute("aria-expanded", "true");
      this._fora = function (ev) { if (self._gal && !self._gal.contains(ev.target) && !(self._bt && self._bt.contains(ev.target))) self.fechar(false); };
      document.addEventListener("pointerdown", this._fora, true);
      var prim = g.querySelector(".bfv-card, .bfv-guardar, .bfv-mais-bt"); if (prim) { try { prim.focus(); } catch (e) {} }
      return true;
    },
    _secao: function (titulo, itens, ferr, deps, vazio) {
      var Fv = F(), self = this, sec = el("div", "bfv-sec");
      sec.setAttribute("data-bfv-sec", titulo === "Favoritos" ? "fav" : "rec");
      sec.appendChild(el("div", "bfv-sec-tit", titulo));
      if (!itens.length) { sec.appendChild(el("div", "bfv-vazio", vazio)); return sec; }
      var grade = el("div", "bfv-grade");
      itens.forEach(function (it) {
        var w = el("div", "bfv-item"), b = el("button", "bfv-card"); b.type = "button"; b.setAttribute("data-bfv-id", it.id);
        var nm = Fv.nome(it.r, deps), det = Fv.detalhe(it.r), mini = Fv.miniatura(it.r, deps);
        b.title = nm + (det ? " — " + det : "") + "\nClique: arma a ferramenta com este tipo e estas opções.";
        b.innerHTML = '<span class="bfv-mini">' + (mini || ico("quadrado", 16)) + '</span><span class="bfv-nome">' + esc(nm) + "</span>" + (det ? '<span class="bfv-det">' + esc(det) + "</span>" : "");
        b.onclick = function () { self.fechar(false); self.aplicar(it.r); };
        if (it.r.famId) self._retrato(b, it.r);
        w.appendChild(b);
        if (it.fav) {
          var rm = el("button", "bfv-rm"); rm.type = "button"; rm.setAttribute("data-bfv-rm", it.id);
          rm.title = "Tirar dos favoritos"; rm.setAttribute("aria-label", "Tirar " + nm + " dos favoritos"); rm.innerHTML = ico("fechar", 16) || "×";
          rm.onclick = function (ev) {
            ev.stopPropagation();
            var st = armazenamento(), u = usuario(), d = Fv.ler(st, u);
            if (Fv.remover(d, it.id)) Fv.gravar(st, u, d);
            var bt = self._bt, gr = bt && bt.closest && bt.closest("[data-bcx-grupo]");
            if (bt) self.abrir(ferr, bt, gr ? gr.getAttribute("data-bcx-grupo") : null);
          };
          w.appendChild(rm);
        }
        grade.appendChild(w);
      });
      sec.appendChild(grade);
      return sec;
    },

    /* ------------------------------------------------------------ a fiação na caixa (js/bimcaixaui.js chama na montagem) */
    ligarCaixa: function (corpo) {
      if (!corpo || corpo.__bfv) return; corpo.__bfv = true;
      var self = this, longo = null;
      function botao(ev) { return ev.target && ev.target.closest ? ev.target.closest(".bcx-bt") : null; }
      function grupoDe(b) { var g = b.closest ? b.closest("[data-bcx-grupo]") : null; return g ? g.getAttribute("data-bcx-grupo") : null; }
      function podeAbrir(b) { if (!b || b.disabled) return false; var s = b.parentNode && b.parentNode.querySelector(".bcx-seta"); return !!(s && !s.hidden); }
      function abrir(b) { return self.abrir(b.getAttribute("data-bcx-cmd"), b, grupoDe(b)); }
      corpo.addEventListener("contextmenu", function (ev) { var b = botao(ev); if (!podeAbrir(b)) return; ev.preventDefault(); abrir(b); });
      /* o clique no canto da setinha (12 × 12 px, embaixo à direita) abre a galeria em vez de armar */
      corpo.addEventListener("click", function (ev) {
        var b = botao(ev); if (!podeAbrir(b) || ev.detail === 0) return;
        var r = b.getBoundingClientRect();
        if (ev.clientX >= r.right - 12 && ev.clientY >= r.bottom - 12) { ev.preventDefault(); ev.stopImmediatePropagation(); abrir(b); }
      }, true);
      /* toque longo (dedo ou caneta): 450 ms parado abre; o clique que viria depois não arma */
      corpo.addEventListener("pointerdown", function (ev) {
        var b = botao(ev); if (!podeAbrir(b) || ev.pointerType === "mouse") return;
        var x0 = ev.clientX, y0 = ev.clientY;
        clearTimeout(longo && longo.t);
        longo = { b: b, x: x0, y: y0, t: setTimeout(function () { longo.feito = true; abrir(b); }, 450) };
      });
      function cancelar(ev) { if (!longo) return; if (ev && ev.type === "pointermove" && Math.abs(ev.clientX - longo.x) + Math.abs(ev.clientY - longo.y) < 8) return; clearTimeout(longo.t); if (!longo.feito) longo = null; }
      corpo.addEventListener("pointermove", cancelar); corpo.addEventListener("pointercancel", cancelar);
      corpo.addEventListener("pointerup", function () { if (longo && !longo.feito) { clearTimeout(longo.t); longo = null; } });
      corpo.addEventListener("click", function (ev) { if (longo && longo.feito) { longo = null; ev.preventDefault(); ev.stopImmediatePropagation(); } }, true);
      /* teclado: → ou a tecla de menu (Shift+F10) com o botão em foco */
      corpo.addEventListener("keydown", function (ev) {
        var b = botao(ev); if (!podeAbrir(b)) return;
        if (ev.key === "ArrowRight" || ev.key === "ContextMenu" || (ev.key === "F10" && ev.shiftKey)) { ev.preventDefault(); ev.stopPropagation(); abrir(b); }
      });
    },
    /* a setinha de um botão da caixa (js/bimcaixaui.js _desenhar): à vista só onde há galeria */
    prepararSeta: function (seta, id, grupo, bt) {
      if (!seta) return;
      var tem = this.temGaleria(id, grupo);
      seta.hidden = !tem;
      if (bt) {
        if (tem) { bt.setAttribute("aria-haspopup", "dialog"); bt.setAttribute("aria-expanded", "false"); }
        else { bt.removeAttribute("aria-haspopup"); bt.removeAttribute("aria-expanded"); }
      }
    }
  };

  global.BimFavoritosUI = BimFavoritosUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimFavoritosUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
