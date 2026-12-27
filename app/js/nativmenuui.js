/* =====================================================================
 * nativmenuui.js — a TELA do NATIV Menu (27/12/2026). Fiação fina: o
 * catálogo (disciplina → módulo → ferramentas) e o estado de cada cartão
 * são do js/nativmenu.js; abrir a ferramenta é o mesmo BimShell.executar da
 * fita (trava e teste incluídos).
 *
 * Três peças:
 *   faixa(vao)         na tela inicial do BIM (chamada pelo js/bimprojetosui.js)
 *   abrir(disc)        a janela com os módulos
 *   abrirModulo(id)    o AMBIENTE do módulo: o BIM com as ferramentas dele ao lado
 * Aparência: css/nativmenu.css. Tema: o mesmo da barra do BIM (data-rv-tema).
 * ===================================================================== */
(function (global) {
  "use strict";
  var doc = global.document;

  function M() { return global.NativMenu; }
  function R() { return global.BimRibbon; }
  function D() { return global.BimDisciplinas; }
  function S() { return global.BimShell; }
  function arr(v) { return Object.prototype.toString.call(v) === "[object Array]" ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }

  var ICONE_DISC = { arquitetura: "parede", paredes: "parede", concreto: "estrutura", fundacoes: "estrutura", contencao: "via", metalica: "perfil", madeira: "madeira", hidro: "tubo", incendio: "alerta", eletrica: "raio", climatizacao: "vento", infra: "via", orcamento: "tabela", documentos: "prancha" };
  function icone(nome, tam, cmd) { var I = global.IconesBim; if (!I) return ""; try { return I.get(nome, tam, cmd) || ""; } catch (e) { return ""; } }
  function iconeDe(t, disc, tam, p) {
    var c = t && t.cmd ? p.comando(t.cmd) : null;
    return (c && c.icone ? icone(c.icone, tam, c.id) : "") || icone(ICONE_DISC[disc], tam);
  }

  /* o que o programa sabe, para o NativMenu.estado */
  function porta() {
    var r = R(), d = D();
    return {
      comando: function (id) { return r ? r.comando(id) : null; },
      abaDe: function (id) {
        var out = "";
        arr(r && r.ABAS).forEach(function (a) {
          arr(a.paineis).forEach(function (p) {
            arr(p.comandos).forEach(function (c) {
              if (out) return;
              if (c.id === id || arr(c.itens).some(function (i) { return i.id === id; })) out = a.id;
            });
          });
        });
        return out;
      },
      visivel: function (c) { try { return r.visivel ? !!r.visivel(c) : true; } catch (e) { return false; } },
      discs: d ? d.lista().map(function (x) { return x.id; }) : ["completo"],
      trancada: function (x) { return d ? !!d.trancada(x) : false; },
      oculta: function (x) { try { return !!(d && d.oculta && d.oculta(x)); } catch (e) { return false; } },
      mostra: function (cmd, aba, x) { return d ? !!d.mostra(cmd, aba, x) : true; },
      atual: function () { return d ? d.atual() : "completo"; }
    };
  }

  var SELO = { pronta: "Abrir", trancada: "Licença", breve: "Em breve", indisponivel: "Prévia", ausente: "Em breve" };

  /* o tema é o do botão da barra do BIM; a janela mora no <body> e precisa carregar o atributo dela */
  function tema() {
    var s = S(), r = s && s.raiz ? s.raiz() : null;
    var t = r ? r.getAttribute("data-rv-tema") : (s && s.temaSalvo ? s.temaSalvo() : "claro");
    return t === "escuro" ? "escuro" : "claro";
  }

  var U = {
    _el: null, _disc: "arquitetura", _busca: "", _voltar: null, _tecla: null, _vigia: null, _amb: null,

    /* ------------------------------------------------ a faixa na tela inicial */
    faixa: function (vao) {
      if (!vao || !M()) return;
      var tela = vao.closest ? vao.closest(".bp-inicio") : null;
      if (!vao.getAttribute("data-nm-ok")) {
        vao.setAttribute("data-nm-ok", "1");
        vao.innerHTML = '<section class="nm-faixa" id="nativ-faixa" aria-labelledby="nm-faixa-t">' +
          '<div class="nm-faixa-topo"><div><h3 id="nm-faixa-t">NATIV Menu</h3><p>Os módulos do NativBIM por disciplina, do terreno à entrega.</p></div>' +
          '<button type="button" class="nm-abrir" data-nm="abrir">Abrir o NATIV Menu</button></div>' +
          '<div class="nm-chips">' + M().DISCIPLINAS.map(function (x) {
            var n = M().contar(x);
            return '<button type="button" class="nm-chip" data-nm="abrir" data-nm-disc="' + esc(x.id) + '" style="--nm-cor:' + x.cor + '"><i aria-hidden="true"></i><b>' + esc(x.nome) + "</b><span>" + plural(n.total, "módulo", "módulos") + "</span></button>";
          }).join("") + "</div></section>";
      }
      if (tela && !tela.getAttribute("data-nm-ligada")) {
        tela.setAttribute("data-nm-ligada", "1");
        tela.addEventListener("click", function (e) {
          var b = e.target && e.target.closest ? e.target.closest('[data-nm="abrir"]') : null;
          if (b) U.abrir(b.getAttribute("data-nm-disc") || "", b);
        });
      }
      /* a entrada no menu do alto (as outras são do js/biminicio.js, montadas uma vez só) */
      var nav = tela && tela.querySelector('[data-bi-vao="nav"]');
      if (nav && !nav.querySelector('[data-nm="abrir"]')) {
        var bt = doc.createElement("button");
        bt.type = "button"; bt.className = "bi-ir nm-ir"; bt.setAttribute("data-nm", "abrir"); bt.textContent = "NATIV Menu";
        nav.insertBefore(bt, nav.firstChild);
      }
    },

    /* ------------------------------------------------ a janela dos módulos */
    aberto: function () { return !!this._el; },
    abrir: function (disc, origem) {
      if (!M()) return false;
      if (disc && M().disciplina(disc)) this._disc = disc;
      if (this._el) { this._pintar(); return true; }
      /* ⚠ no <body>, não dentro da casca: o cartão que segura o BIM cria camada própria (animação de entrada) e, no
         celular, o cabeçalho do app ficava POR CIMA do botão Fechar. z-index 40: abaixo dos modais (50) e dos avisos (100) */
      var el = doc.createElement("div");
      el.id = "nativ-menu";
      el.setAttribute("data-tema", tema());
      el.innerHTML = '<div class="nm-janela" role="dialog" aria-modal="true" aria-labelledby="nm-titulo">' +
        '<header class="nm-cab">' + (global.IconesBim ? global.IconesBim.marca(28) : "") +
        '<div class="nm-tit"><h2 id="nm-titulo">NATIV Menu</h2><p>NativBIM 2027</p></div>' +
        '<input type="search" class="nm-busca" placeholder="Buscar módulo ou ferramenta" aria-label="Buscar módulo ou ferramenta">' +
        '<button type="button" class="nm-x" data-nm="fechar" aria-label="Fechar o NATIV Menu">Fechar</button></header>' +
        '<div class="nm-corpo"><nav class="nm-lado" aria-label="Disciplinas"></nav><div class="nm-conteudo"></div></div>' +
        '<footer class="nm-pe"><p class="nm-legenda"><span><i class="nm-sel nm-s-pronta">Abrir</i> funciona hoje</span><span><i class="nm-sel nm-s-trancada">Licença</i> fora da sua licença</span><span><i class="nm-sel nm-s-breve">Em breve</i> ainda não existe</span></p></footer></div>';
      /* ⚠ as janelas de ferramenta (js/janflut.js) flutuam em z 100000+: aberto pelo "Trocar de módulo", o menu ficava atrás
         delas. Empata com a mais alta e vence por vir depois no <body>; janela que abrir depois continua por cima */
      var topo = 0;
      [].forEach.call(doc.querySelectorAll(".jn-janela, #jn-doca"), function (j) {
        if (!j.getClientRects().length) return;
        var z = +(global.getComputedStyle ? global.getComputedStyle(j).zIndex : j.style.zIndex) || 0;
        if (z > topo) topo = z;
      });
      if (topo > 40) el.style.zIndex = String(topo);
      doc.body.appendChild(el);
      this._el = el;
      this._voltar = origem || doc.activeElement;
      this._busca = "";
      el.addEventListener("click", function (e) { U._clique(e); });
      el.querySelector(".nm-busca").addEventListener("input", function (e) { U._busca = e.target.value; U._pintar(); });
      this._tecla = function (ev) {
        if (!U._el || doc.querySelector(".modal-bg")) return;   /* um modal por cima (aviso de versão) fica com o teclado */
        if (ev.key === "Escape") { ev.preventDefault(); ev.stopPropagation(); U.fechar(); return; }
        if (ev.key !== "Tab") return;
        /* o foco fica dentro da janela */
        var f = [].slice.call(U._el.querySelectorAll("button, input")).filter(function (x) { return x.offsetParent !== null; });
        if (!f.length) return;
        var i = f.indexOf(doc.activeElement), j = ev.shiftKey ? i - 1 : i + 1;
        if (i < 0 || j < 0 || j >= f.length) { ev.preventDefault(); f[ev.shiftKey ? f.length - 1 : 0].focus(); }
      };
      doc.addEventListener("keydown", this._tecla, true);
      /* como mora no <body>, não some sozinho com a tela: saiu do BIM (voltar do navegador), fecha */
      if (global.MutationObserver && doc.body.classList.contains("bim-app")) {
        this._vigia = new global.MutationObserver(function () { if (!doc.body.classList.contains("bim-app")) U.fechar(); });
        this._vigia.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
      }
      this._pintar();
      var at = el.querySelector('.nm-lado [aria-current="true"]');
      try { (at || el.querySelector(".nm-x")).focus(); } catch (e) {}
      return true;
    },
    fechar: function () {
      if (!this._el) return;
      if (this._el.parentNode) this._el.parentNode.removeChild(this._el);
      this._el = null;
      if (this._vigia) { this._vigia.disconnect(); this._vigia = null; }
      if (this._tecla) { doc.removeEventListener("keydown", this._tecla, true); this._tecla = null; }
      var v = this._voltar; this._voltar = null;
      try { if (v && v.focus && doc.body.contains(v)) v.focus(); } catch (e) {}
    },

    _cartao: function (x, md, p) {
      var st = M().estadoModulo(md, p);
      if (st.estado === "oculta") return "";
      var l = M().itens(md), nomes = l.slice(0, 5).map(function (t) { return t.nome; }).join(", ");
      var clica = st.estado === "pronta" || st.estado === "trancada";
      var tag = clica ? "button" : "div";
      return "<" + tag + (clica ? ' type="button" data-nm="modulo"' : "") + ' class="nm-card nm-c-' + st.estado + '" data-nm-id="' + esc(md.id) + '" data-nm-estado="' + st.estado + '">' +
        '<span class="nm-ic" aria-hidden="true">' + iconeDe(l[0], x.id, 40, p) + "</span>" +
        '<span class="nm-txt"><b>' + esc(md.nome) + '</b><span class="nm-entrega">' + esc(md.entrega) + "</span>" +
        (l.length > 1 ? '<span class="nm-dentro">' + esc(nomes) + (l.length > 5 ? " e mais " + (l.length - 5) : "") + "</span>" : "") + "</span>" +
        '<span class="nm-rodape"><i class="nm-sel nm-s-' + st.estado + '">' + SELO[st.estado] + "</i>" +
        (l.length ? "<span>" + plural(l.length, "ferramenta", "ferramentas") + "</span>" : "") + "</span></" + tag + ">";
    },
    _bloco: function (x, p, comTitulo) {
      var busca = this._busca, self = this;
      var cs = x.modulos.filter(function (md) { return M().bate(x, md, busca); }).map(function (md) { return self._cartao(x, md, p); }).join("");
      if (!cs) return "";
      return '<section class="nm-grupo" style="--nm-cor:' + x.cor + '">' + (comTitulo ? "<h4>" + esc(x.nome) + "</h4>" : "") + '<div class="nm-grade">' + cs + "</div></section>";
    },
    _pintar: function () {
      var el = this._el; if (!el) return;
      var p = porta(), self = this, atual = M().disciplina(this._disc) || M().DISCIPLINAS[0], buscando = !!String(this._busca).replace(/\s+/g, "");
      var lado = el.querySelector(".nm-lado"), cont = el.querySelector(".nm-conteudo"), rolLado = lado.scrollTop;
      lado.innerHTML = M().DISCIPLINAS.map(function (x) {
        var n = M().contar(x), sel = !buscando && x.id === atual.id;
        return '<button type="button" data-nm="disc" data-nm-disc="' + esc(x.id) + '"' + (sel ? ' aria-current="true"' : "") + ' style="--nm-cor:' + x.cor + '"><i aria-hidden="true"></i><b>' + esc(x.nome) + "</b><span>" +
          plural(n.total, "módulo", "módulos") + (n.roteiro ? " · " + n.roteiro + " em breve" : "") + "</span></button>";
      }).join("");
      lado.scrollTop = rolLado;
      if (buscando) {
        var tudo = M().DISCIPLINAS.map(function (x) { return self._bloco(x, p, true); }).join("");
        cont.innerHTML = tudo || '<p class="nm-vazio">Nenhum módulo com “' + esc(this._busca) + '”.</p>';
      } else {
        cont.innerHTML = '<div class="nm-disc-cab" style="--nm-cor:' + atual.cor + '"><h3>' + esc(atual.nome) + "</h3><p>" + esc(atual.sub) + "</p></div>" + this._bloco(atual, p, false);
      }
      cont.scrollTop = 0;
      var ligado = lado.querySelector('[aria-current="true"]');
      /* no celular a lista é uma fileira que rola: a disciplina escolhida fica à vista */
      try { if (ligado && lado.scrollWidth > lado.clientWidth) lado.scrollLeft = ligado.offsetLeft - 12; } catch (e) {}
    },

    _clique: function (e) {
      var el = this._el, b = e.target && e.target.closest ? e.target.closest("[data-nm]") : null;
      if (e.target === el) { this.fechar(); return; }
      if (!b) return;
      var a = b.getAttribute("data-nm");
      if (a === "fechar") { this.fechar(); return; }
      if (a === "disc") {
        this._disc = b.getAttribute("data-nm-disc"); this._busca = ""; el.querySelector(".nm-busca").value = "";
        this._pintar();
        try { el.querySelector('.nm-lado [aria-current="true"]').focus(); } catch (eF) {}
        return;
      }
      if (a === "modulo") this.abrirModulo(b.getAttribute("data-nm-id"));
    },

    /* ------------------------------------------------ o ambiente do módulo */
    abrirModulo: function (id) {
      var md = M().modulo(id);
      if (!md) return { ok: false, motivo: "Módulo desconhecido." };
      var p = porta(), st = M().estadoModulo(md, p), s = S();
      if (st.estado === "trancada") {
        /* a oferta que já existe para a disciplina (js/modela.js); o menu não inventa preço */
        this.fechar();
        if (s && s.escolherDisciplina) s.escolherDisciplina(st.disc);
        return { ok: false, trancada: true };
      }
      if (st.estado !== "pronta" || !s) return { ok: false, motivo: "Ainda não disponível." };
      this.fechar();
      /* sai da tela inicial do mesmo jeito que um comando da fita: sem projeto aberto, entra sem projeto */
      var P = global.BimProjetosUI;
      try { if (P && P.antesDoComando) P.antesDoComando(); } catch (eP) {}
      /* o ambiente é o da disciplina do módulo (fita e cor), quando a licença deixa */
      var dono = M().disciplina(md.disciplina), disc = dono && p.discs.indexOf(dono.disc) >= 0 && !p.trancada(dono.disc) ? dono.disc : st.disc;
      if (disc && disc !== p.atual()) s.escolherDisciplina(disc);
      return { ok: this._ambiente(md) };
    },
    fecharAmbiente: function () {
      if (this._amb && this._amb.parentNode) this._amb.parentNode.removeChild(this._amb);
      this._amb = null;
    },
    _ambiente: function (md) {
      this.fecharAmbiente();
      var s = S(), raiz = s && s.raiz ? s.raiz() : null, palco = raiz && raiz.querySelector(".rv-palco");
      if (!palco) return false;
      var x = M().disciplina(md.disciplina), p = porta();
      var el = doc.createElement("aside");
      el.id = "nativ-ambiente";
      el.setAttribute("aria-label", "Módulo " + md.nome);
      el.setAttribute("data-na-modulo", md.id);
      el.style.setProperty("--nm-cor", x.cor);
      el.innerHTML = '<header><i aria-hidden="true"></i><div><b>' + esc(md.nome) + "</b><span>" + esc(x.nome) + "</span></div>" +
        '<button type="button" data-na="recolher" aria-expanded="true" title="Recolher" aria-label="Recolher as ferramentas do módulo">−</button>' +
        '<button type="button" data-na="fechar" title="Fechar o módulo" aria-label="Fechar o módulo">×</button></header>' +
        '<div class="na-corpo">' + md.grupos.map(function (g) {
          var bts = g.itens.map(function (t) {
            var st = M().estado(t, p);
            if (st.estado === "oculta") return "";
            var clica = st.estado === "pronta" || st.estado === "trancada";
            return '<button type="button" data-na="ferramenta" data-nm-id="' + esc(t.id) + '" data-nm-estado="' + st.estado + '" title="' + esc(t.desc) + '"' + (clica ? "" : " disabled") + ">" +
              '<span class="na-ic" aria-hidden="true">' + iconeDe(t, md.disciplina, 24, p) + "</span><span>" + esc(t.nome) + "</span>" +
              (st.estado === "pronta" ? "" : '<i class="na-sel">' + SELO[st.estado] + "</i>") + "</button>";
          }).join("");
          if (!bts) return "";
          return (md.grupos.length > 1 ? "<h5>" + esc(g.nome) + "</h5>" : "") + bts;
        }).join("") + "</div>" +
        '<footer><p class="na-aviso" role="status" aria-live="polite"></p><button type="button" data-na="trocar">Trocar de módulo</button></footer>';
      /* o que acontece no painel não é clique no desenho: sem isto, tocar numa ferramenta podia marcar um ponto no modelo */
      ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "wheel", "dblclick", "contextmenu"].forEach(function (ev) {
        el.addEventListener(ev, function (e) { e.stopPropagation(); });
      });
      el.addEventListener("click", function (e) {
        e.stopPropagation();
        var b = e.target && e.target.closest ? e.target.closest("[data-na]") : null;
        if (!b) return;
        var a = b.getAttribute("data-na");
        if (a === "fechar") U.fecharAmbiente();
        else if (a === "recolher") U._recolher(el.getAttribute("data-na-fechado") !== "1");
        else if (a === "trocar") U.abrir(md.disciplina, b);
        else if (a === "ferramenta") U.usar(b.getAttribute("data-nm-id"));
      });
      /* no celular a vista tem menos de 300 px de altura: presa nela, a folha mostrava duas ferramentas. Vai na casca. */
      var estreita = global.matchMedia && global.matchMedia("(max-width: 720px)").matches;
      (estreita ? raiz : palco).appendChild(el);
      this._amb = el;
      return true;
    },
    _recolher: function (sim) {
      var el = this._amb; if (!el) return;
      el.setAttribute("data-na-fechado", sim ? "1" : "0");
      var b = el.querySelector('[data-na="recolher"]');
      b.textContent = sim ? "+" : "−";
      b.setAttribute("aria-expanded", sim ? "false" : "true");
      b.title = sim ? "Mostrar" : "Recolher";
      b.setAttribute("aria-label", (sim ? "Mostrar" : "Recolher") + " as ferramentas do módulo");
    },
    _aviso: function (texto) {
      var a = this._amb && this._amb.querySelector(".na-aviso");
      if (a) a.textContent = texto || "";
    },

    /* abre a ferramenta: o mesmo caminho do clique na fita */
    usar: function (id) {
      var t = M().ferramenta(id);
      if (!t) return { ok: false, motivo: "Ferramenta desconhecida." };
      var p = porta(), st = M().estado(t, p), s = S();
      if (st.estado === "trancada") {
        if (s && s.escolherDisciplina) s.escolherDisciplina(st.disc);
        return { ok: false, trancada: true };
      }
      if (st.estado !== "pronta" || !s) return { ok: false, motivo: "Ainda não disponível." };
      var dispo = R().disponibilidade(t.cmd);
      if (!dispo.ok) {
        this._recolher(false);
        this._aviso(t.nome + ": " + dispo.motivo);
        return { ok: false, motivo: dispo.motivo };
      }
      this._aviso("");
      if (st.disc && st.disc !== p.atual()) s.escolherDisciplina(st.disc);
      var res = s.executar(t.cmd);
      if (res && res.ok !== false) {
        /* no celular o painel sai da frente do que a ferramenta abriu */
        if (global.matchMedia && global.matchMedia("(max-width: 720px)").matches) this._recolher(true);
        if (t.ir) this.mostrarTrecho(t.ir);
      }
      return res;
    },
    /* o painel de instalações carrega o cálculo sob demanda: espera o trecho aparecer, abre os recolhidos e rola até ele */
    mostrarTrecho: function (seletor) {
      var voltas = 0, achou = 0;
      (function procurar() {
        var x = null;
        try { x = doc.querySelector(seletor); } catch (e) { return; }
        if (x) {
          var n = x;
          while (n) { if (n.tagName === "DETAILS") n.open = true; n = n.parentNode; }
          try { x.scrollIntoView({ block: "start" }); } catch (e2) {}
          achou++;
        }
        voltas++;
        /* acha e confere uma segunda vez: o painel redesenha quando o cálculo termina de carregar */
        if (voltas < 40 && achou < 3) global.setTimeout(procurar, x ? 500 : 150);
      })();
    }
  };

  global.NativMenuUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
