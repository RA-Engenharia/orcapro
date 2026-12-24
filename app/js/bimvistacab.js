/* =====================================================================
 * bimvistacab.js — O QUADRO DE CADA VISTA LADO A LADO (23/12/2026)
 *
 * Pedido do RT da RA: "quando eu separo para ver vista lado a lado, não tenho um nome que mostra ali certinho. Essas vistas
 * tinham que estar com o nome da vista, a opção de eu colocar escala em cada uma."
 * Roteiro do defeito (medido na 1.2.609, com 3 vistas em lado a lado):
 *   · o nome era um texto solto no canto de baixo e, no quadro da esquerda, saía por cima do selo "NativBIM · Coordenação";
 *   · a escala era uma só, na barra da janela, e valia para a vista ativa sem dizer qual;
 *   · a grade era ceil(raiz de n) colunas com linhas iguais: com 3 vistas sobrava um retângulo cinza vazio.
 *
 * O que este arquivo faz:
 *   MOTOR (puro, tools/test-bimvistacab.js): `distribuir` (n vistas sem vão), `lerEscala`, `listaEscalas`, `iconeDe`;
 *   TELA: um quadro por vista (cabeçalho com ícone, nome, maximizar e fechar; barra do pé com a escala DAQUELA vista e os
 *         controles dela), só quando há mais de uma vista lado a lado — com uma vista a aba já diz o nome.
 *
 * ⚠ O quadro NÃO mora dentro da .bim-tela: o 3D mede a tela inteira (js/bim.js redimVista, resize) e o 2D também. Uma barra por
 *   cima do desenho taparia a cota de baixo e o cubo. O quadro é irmão da tela, e a tela encolhe para caber dentro dele.
 * ⚠ A escala é da VISTA (BimModeloVista.mudar "escala": grava no projeto, Ctrl+Z volta, a folha segue). Nada aqui muda o modelo.
 *   No 3D só existe escala em ortogonal, e ela é a aproximação daquela câmera (js/bim.js _escalaOrto): em perspectiva o botão
 *   diz "Perspectiva", porque um objeto longe e um perto não estão na mesma escala.
 * Quem manda nas vistas continua sendo o js/gestao.js (_bimVx*): aqui só se pede (ativar, fechar, layout).
 * ===================================================================== */
(function (global) {
  "use strict";

  var ESCALAS = [20, 25, 50, 75, 100, 125, 200, 500];
  var CAB = 26, PE = 26;   /* altura do cabeçalho e da barra do pé, em px (alvo de clique de 24) */

  function doc() { return typeof document !== "undefined" ? document : null; }
  function ico(n, t) { if (global.IconesBim && global.IconesBim.get) return global.IconesBim.get(n, t || 14); return global.Icones && global.Icones.solo ? global.Icones.solo(n, t || 14) : ""; }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function G() { return global.Gestao || null; }
  function M() { return global.BimModeloVista || null; }
  function P2() { return global.Bim2D || null; }
  function B() { return global.BIM || null; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }

  /* =============================================================== MOTOR */
  /* n vistas → [{x,y,w,h}] em frações do palco, SEM vão. Mesma ordem de leitura da grade antiga (linha a linha), mas a coluna que
     ficaria com um buraco embaixo estica as vistas dela até o fim: com 3, duas empilhadas à esquerda e uma alta à direita. */
  function distribuir(n) {
    n = Math.max(1, Math.floor(+n || 1));
    var cols = Math.ceil(Math.sqrt(n)), porCol = [], i, out = [];
    for (i = 0; i < cols; i++) porCol.push(0);
    for (i = 0; i < n; i++) porCol[i % cols]++;
    for (i = 0; i < n; i++) {
      var c = i % cols, l = Math.floor(i / cols), q = porCol[c];
      out.push({ x: c / cols, y: l / q, w: 1 / cols, h: 1 / q });
    }
    return out;
  }
  /* "1:75", "75", "1/75", "1:12,5" → 75 (inteiro ≥ 1) ou null */
  function lerEscala(t) {
    var s = String(t == null ? "" : t).replace(/\s+/g, "").replace(",", "."), m = /^(?:1[:\/])?(\d+(?:\.\d+)?)$/.exec(s);
    if (!m) return null;
    var v = Math.round(+m[1]);
    return v >= 1 && v <= 10000 ? v : null;
  }
  /* as escalas do menu; a atual entra na ordem quando não é uma das oito */
  function listaEscalas(atual) {
    var l = ESCALAS.slice(), a = Math.round(+atual || 0);
    if (a >= 1 && l.indexOf(a) < 0) { l.push(a); l.sort(function (x, y) { return x - y; }); }
    return l;
  }
  /* o ícone pelo TIPO da vista (o mesmo do Navegador de projeto) */
  function iconeDe(tipo) {
    return { "3d": "cubo", planta: "planta", forro: "forro", estrutural: "projetoEstrutural", corte: "corte", elevacao: "elevacoes", desenho: "editar",
      chamada: "alvo", folha: "prancha", render: "camera", tabela: "tabela", delim: "revestimento" }[tipo] || "planta";
  }

  /* ================================================================ TELA */
  var Cab = {
    ESCALAS: ESCALAS, CAB: CAB, PE: PE,
    distribuir: distribuir, lerEscala: lerEscala, listaEscalas: listaEscalas, iconeDe: iconeDe,

    /* o tipo da vista `id`: 3d | planta | forro | estrutural | corte | elevacao | desenho | chamada | folha | render */
    tipoDe: function (id) {
      if (id === "3d") return "3d";
      var g = G(), v = g && g._bimVxAchar ? g._bimVxAchar(id) : null;
      if (v && (v.tipo === "folha" || v.tipo === "render" || v.tipo === "delim")) return v.tipo;
      if (v && v.tipo === "2d") {
        var o = this._obj(id); if (o && o.tipo) return o.tipo;
        var d = null; try { d = P2().def(id); } catch (e) {}
        return d ? (d.tipo === "corte" ? "corte" : d.tipo === "planta" ? "planta" : "tabela") : "tabela";
      }
      return "3d";
    },
    _obj: function (id) { try { var d = P2().def(id); return d ? M().vistaObj(id, d) : null; } catch (e) { return null; } },
    /* o que a barra do pé mostra e deixa mudar */
    ler: function (id) {
      var t = this.tipoDe(id), r = { id: id, tipo: t, escala: null, rotulo: "", trav: "", ef: null, orto: false };
      if (t === "3d") {
        var b = B(); try { r.orto = id === "3d" ? !!b.ortogonalAtivo() : !!b.vistaOrtoAtivo(id); } catch (e) {}
        if (r.orto) { try { r.escala = b.escalaOrto(id) || null; } catch (e2) {} }
        r.rotulo = r.escala ? "1:" + Math.round(r.escala) : (r.orto ? "Ortogonal" : "Perspectiva");
        return r;
      }
      if (t === "folha") { r.rotulo = "Folha"; return r; }
      if (t === "render") { r.rotulo = "Imagem"; return r; }
      if (t === "delim") { r.rotulo = "Delimitar"; return r; }
      var v = this._obj(id); if (!v) return r;
      try { r.ef = M().efetivo(v, M().estado()); } catch (e3) { r.ef = null; }
      if (!r.ef) return r;
      r.escala = +r.ef.escala || null; r.trav = (r.ef.travados || {}).escala || "";
      r.rotulo = r.escala ? "1:" + r.escala : "";
      return r;
    },
    /* grava a escala na PRÓPRIA vista. 2D: a propriedade da vista; 3D: liga a ortogonal e aproxima só aquela câmera */
    mudarEscala: function (id, valor) {
      var n = lerEscala(valor); if (!n) return false;
      if (this.tipoDe(id) === "3d") {
        var b = B(); if (!b || !b.escalaOrto) return false;
        if (id === "3d" ? !b.ortogonalAtivo() : !b.vistaOrtoAtivo(id)) this._orto(id, true);
        var ok = !!b.escalaOrto(id, n);
        if (ok) status("Escala da vista: 1:" + n + " (ortogonal). Rodar o mouse aproxima e muda a escala.");
        this.atualizar(); return ok;
      }
      if (!this._obj(id)) return false;
      var r = M().mudar(id, "escala", n);
      this._depois(id);
      return r !== false;
    },
    _orto: function (id, on) {
      var b = B(); if (!b) return;
      try { if (id === "3d") b.ortogonal(on); else b.vistaOrtogonal(id, on); } catch (e) {}
      try { var g = G(); if (g && g._bimVxEst().ativa === id && global.BimRibbon) { global.BimRibbon.setAtivo("ortogonal", on); global.BimShell.pintarFita(); } } catch (e2) {}
      this._depois(id);
    },
    _depois: function (id) {
      try { if (global.BimVistasUI) global.BimVistasUI.atualizar(); } catch (e) {}
      try { if (global.BimShell && global.BimShell.repintarVista) global.BimShell.repintarVista(); } catch (e2) {}
      this.atualizar();
    },
    /* ⚠ os controles que já existiam agem na vista ATIVA (menu do estilo, nível de detalhe, sombras): o botão do pé traz a vista
       dele para a frente antes — sem isto o clique no pé do Corte mudava a Planta */
    _naVista: function (id, fn) {
      var g = G(); try { if (g && g._bimVxEst().ativa !== id) g._bimVxAtivar(id); } catch (e) {}
      var r = null; try { r = fn(); } catch (e2) {}
      this.atualizar(); return r;
    },

    /* ---- o menu, no estilo dos menus da fita; sobe quando não cabe embaixo (a barra mora no pé) ---- */
    _menu: function (ancora, itens, nome) {
      var F = global.BimFita; if (!F || !F._abrirMenu) return null;
      var m = F._abrirMenu(ancora, itens, nome); if (!m) return null;
      var r = ancora.getBoundingClientRect(), h = m.offsetHeight, H = global.innerHeight || 800;
      if (r.bottom + 2 + h > H - 4) m.style.top = Math.max(4, r.top - h - 2) + "px";
      return m;
    },
    menuEscala: function (id, ancora) {
      var self = this, i = this.ler(id), itens, tres = i.tipo === "3d";
      if (i.trav) { status("A escala desta vista é controlada pelo modelo de vista “" + i.trav + "”. Tire o modelo em Propriedades para mudar só aqui."); return null; }
      if (!tres && !i.escala) return null;
      itens = [{ tit: tres ? "Projeção e escala desta vista" : "Escala desta vista" }];
      if (tres) {
        itens.push({ id: "persp", rot: "Perspectiva", check: !i.orto, fn: function () { self._orto(id, false); } });
        itens.push({ id: "orto", rot: "Ortogonal", check: i.orto, fn: function () { self._orto(id, true); } });
        itens.push({ sep: true });
      }
      var at = i.escala ? Math.round(i.escala) : 0;
      (tres ? ESCALAS : listaEscalas(at)).forEach(function (n) {
        itens.push({ id: "esc:" + n, rot: "1:" + n, check: n === at, fn: function () { self.mudarEscala(id, n); } });
      });
      var d = doc(), cx = d.createElement("div"); cx.className = "bvq-outra";
      var lb = d.createElement("label"), inp = d.createElement("input"), ok = d.createElement("button");
      lb.textContent = "Outra 1:"; inp.type = "text"; inp.inputMode = "numeric"; inp.setAttribute("data-bvq-outra", "1"); inp.setAttribute("aria-label", "Outra escala (o número depois de 1:)");
      ok.type = "button"; ok.textContent = "Usar"; ok.setAttribute("data-fx-op", "esc:outra");
      function usar(ev) {
        if (ev) ev.stopPropagation();
        var n = lerEscala(inp.value); if (!n) { inp.setAttribute("aria-invalid", "true"); try { inp.focus(); } catch (e) {} status("Escreva só o número da escala, por exemplo 30 para 1:30."); return; }
        global.BimFita._fecharMenu(); self.mudarEscala(id, n);
      }
      ok.onclick = usar;
      inp.addEventListener("keydown", function (ev) { ev.stopPropagation(); if (ev.key === "Enter") usar(ev); if (ev.key === "Escape") global.BimFita._fecharMenu(); });
      lb.appendChild(inp); cx.appendChild(lb); cx.appendChild(ok);
      itens.push({ sep: true }, { no: cx });
      return this._menu(ancora, itens, "escala-vista");
    },
    menuEstilo: function (id, ancora) {
      var self = this, i = this.ler(id);
      if (i.tipo === "3d") return this._naVista(id, function () { return global.BimEstilo ? global.BimEstilo.menu(ancora) : null; });
      var at = i.ef ? i.ef.estiloVisual : "";
      return this._menu(ancora, [{ tit: "Estilo visual desta vista" }].concat([["linhasOcultas", "Linhas ocultas"], ["aramado", "Aramado"]].map(function (o) {
        return { id: "ev:" + o[0], rot: o[1], check: at === o[0], fn: function () { M().mudar(id, "p6:ev", o[0]); self._depois(id); } };
      })), "estilo-vista");
    },
    menuOcultos: function (id, ancora) {
      var self = this, U = global.BimVistasUI, S = global.BimSelInst; if (!U || !S) return null;
      this._naVista(id, function () {});
      var it = function (k, rot, fn) { return { id: "oc:" + k, rot: rot, fn: function () { self._naVista(id, fn); } }; };
      return this._menu(ancora, [{ tit: "Ocultar e isolar (temporário)" },
        it("ocultar", "Ocultar elemento", function () { U._temp("ocultar", false); }), it("ocultar-cat", "Ocultar categoria", function () { U._temp("ocultar", true); }),
        it("isolar", "Isolar elemento", function () { U._temp("isolar", false); }), it("isolar-cat", "Isolar categoria", function () { U._temp("isolar", true); }), { sep: true },
        it("revelar", S.revelando && S.revelando() ? "Parar de revelar ocultos" : "Revelar ocultos", function () { S.revelar(); U.atualizar(); }),
        it("redefinir", "Redefinir temporário", function () { U._redefinirTemp(); })], "ocultos-vista");
    },

    /* ---- o quadro ---- */
    _bt: function (acao, icone, dica, fn, extra) {
      var b = doc().createElement("button"); b.type = "button"; b.className = "bvq-bt" + (extra ? " " + extra : ""); b.setAttribute("data-bvq", acao);
      b.title = dica; b.setAttribute("aria-label", dica); b.innerHTML = icone;
      b.onclick = function (ev) { ev.stopPropagation(); fn(b); };
      return b;
    },
    _criar: function (id) {
      var self = this, d = doc(), q = d.createElement("div"); q.className = "bvq"; q.setAttribute("data-bvq-vista", id);
      var c = d.createElement("div"); c.className = "bvq-cab";
      var ic = d.createElement("span"); ic.className = "bvq-ico"; c.appendChild(ic);
      var nm = d.createElement("span"); nm.className = "bvq-nome"; c.appendChild(nm);
      c.appendChild(this._bt("max", ico("expandir", 13), "Maximizar esta vista", function () { self.maximizar(id); }));
      if (id !== "3d") c.appendChild(this._bt("fechar", ico("fechar", 13), "Fechar esta vista", function () { var g = G(); if (g) g._bimVxFechar(id); }));
      c.addEventListener("click", function () { var g = G(); if (g && g._bimVxEst().ativa !== id) g._bimVxAtivar(id); });
      c.addEventListener("dblclick", function (ev) { if (ev.target.closest && ev.target.closest(".bvq-bt")) return; self.maximizar(id); });
      c.addEventListener("contextmenu", function (ev) {
        var S = global.BimShell; if (!S || !S._menuDoc) return; ev.preventDefault();
        var dc = (S._estado.docs || []).filter(function (x) { return x.id === id; })[0]; if (!dc) return;
        S._menuDoc(ev.clientX, ev.clientY, dc, function (a, k) { var g = G(); if (g) g._bimVxAcao(a, k); });
      });
      var p = d.createElement("div"); p.className = "bvq-pe"; p.setAttribute("role", "toolbar"); p.setAttribute("aria-label", "Controles desta vista");
      q.appendChild(c); q.appendChild(p);
      this._pe(p, id);
      return q;
    },
    /* a barra do pé: a escala primeiro (à esquerda) e os controles que JÁ existem para aquele tipo de vista */
    _pe: function (p, id) {
      var self = this, t = this.tipoDe(id), d2 = t !== "3d" && t !== "folha" && t !== "render" && t !== "tabela";
      p.setAttribute("data-tipo", t);
      var F = global.BimFolhaUI;
      if (t === "folha") {
        var rf = doc().createElement("span"); rf.className = "bvq-fixo"; rf.textContent = "Folha"; p.appendChild(rf);
        if (F && F.pdfVetorial) p.appendChild(this._bt("pdf", ico("pdf", 14), "Exportar PDF desta folha", function () { F.pdfVetorial([id]); }));
        if (F && F.pdf) p.appendChild(this._bt("plotar", ico("imprimir", 14), "Plotar esta folha (janela de impressão)", function () { F.pdf([id]); }));
        return;
      }
      if (t === "render" || t === "tabela" || t === "delim") { var rr = doc().createElement("span"); rr.className = "bvq-fixo"; rr.textContent = t === "render" ? "Imagem" : t === "delim" ? "Delimitar revestimento" : "Tabela"; p.appendChild(rr); return; }
      p.appendChild(this._bt("escala", '<span class="bvq-esc"></span><span class="bvq-seta" aria-hidden="true">▾</span>', "Escala desta vista", function (b) { self.menuEscala(id, b); }, "bvq-escala"));
      var U = global.BimInstUI;
      if (U && U.menuNivel && U.iconeNivel && U._barraHidro && U._barraHidro()) p.appendChild(this._bt("detalhe", U.iconeNivel("alto", 13), "Nível de detalhe", function (b) { self._naVista(id, function () { U.menuNivel(b); }); }));
      p.appendChild(this._bt("estilo", ico(d2 ? "pincel" : "cubo", 14), "Estilo visual", function (b) { self.menuEstilo(id, b); }));
      if (d2) {
        p.appendChild(this._bt("recorte", ico("recorte", 14), "Recortar a vista", function () { var ef = self.ler(id).ef; if (ef) { M().mudar(id, "p6:rec:ativo", !(ef.recorte && ef.recorte.ativo)); self._depois(id); } }));
        p.appendChild(this._bt("recorte-ver", ico("caixaSel", 14), "Mostrar a região de recorte", function () { var ef = self.ler(id).ef; if (ef) { M().mudar(id, "p6:rec:visivel", !(ef.recorte && ef.recorte.visivel)); self._depois(id); } }));
      } else {
        p.appendChild(this._bt("sombras", ico("sol", 14), "Sombras e sol", function () { self._naVista(id, function () { global.BimShell.executar("sombras"); }); }));
        p.appendChild(this._bt("ceu", ico("nuvem", 14), "Céu com nuvens atrás do modelo (vale para as vistas 3D)", function () { self._naVista(id, function () { global.BimShell.executar("ceu"); }); }));
        p.appendChild(this._bt("caixa", ico("caixaCorte", 14), "Caixa de corte desta vista", function () {
          self._naVista(id, function () { var g = G(), b = B(), on = id === "3d" ? b.caixaCorteAtiva() : b.vistaCaixaAtiva(id); if (id === "3d") b.caixaCorte(!on); else b.vistaCaixaCorte(id, !on);
            try { global.BimRibbon.setAtivo("caixa-corte", id === "3d" ? b.caixaCorteAtiva() : b.vistaCaixaAtiva(id)); global.BimShell.pintarFita(); global.BimShell.repintarVista(); } catch (e) {} return g; });
        }));
      }
      if (global.BimSelInst && global.BimVistasUI) p.appendChild(this._bt("ocultos", ico("olhoFechado", 14), "Ocultar, isolar e revelar ocultos", function (b) { self.menuOcultos(id, b); }));
    },

    /* maximizar ↔ restaurar dentro do lado a lado (o estado é o `max` das vistas em js/gestao.js) */
    maximizar: function (id) {
      var g = G(); if (!g) return;
      var st = g._bimVxEst(); st.max = st.max ? null : id;
      if (st.ativa !== id) g._bimVxAtivar(id); else g._bimVxLayout();
    },

    /* chamado pelo _bimVxLayout: cria, posiciona e tira os quadros. Devolve as vistas que aparecem */
    montar: function (g, st) {
      var self = this, telas = [].slice.call(g.querySelectorAll(".bim-tela")), n = telas.length, on = !!st.lado && n > 1;
      var ids = telas.map(function (t) { return t.getAttribute("data-vista"); });
      if (st.max && (!on || ids.indexOf(st.max) < 0)) st.max = null;
      if (st.max) st.max = ids.indexOf(st.ativa) >= 0 ? st.ativa : st.max;   /* maximizada e trocou de aba: a nova fica no lugar */
      if (on) g.setAttribute("data-quadros", st.max ? "max" : "1"); else g.removeAttribute("data-quadros");
      var shell = global.BimShell && global.BimShell._raiz; if (shell) { if (on) shell.setAttribute("data-rv-quadros", "1"); else shell.removeAttribute("data-rv-quadros"); }
      [].slice.call(g.querySelectorAll(".bvq")).forEach(function (q) { if (!on || ids.indexOf(q.getAttribute("data-bvq-vista")) < 0) g.removeChild(q); });
      if (!on) { telas.forEach(function (t) { t.removeAttribute("data-fora-max"); }); return null; }
      var cel = distribuir(st.max ? 1 : n), k = 0;
      telas.forEach(function (t) {
        var id = t.getAttribute("data-vista"), fora = !!st.max && id !== st.max, r = fora ? null : cel[k++];
        var q = g.querySelector('.bvq[data-bvq-vista="' + id + '"]');
        if (!q) { q = self._criar(id); g.appendChild(q); }
        q.setAttribute("data-ativa", id === st.ativa ? "1" : "0");
        [t, q].forEach(function (e) {
          if (fora) { e.setAttribute("data-fora-max", "1"); return; }
          e.removeAttribute("data-fora-max");
          e.style.setProperty("--vx-x", r.x); e.style.setProperty("--vx-y", r.y); e.style.setProperty("--vx-w", r.w); e.style.setProperty("--vx-h", r.h);
        });
      });
      this.atualizar();
      if (!this._tick) this._tick = setInterval(function () { self.atualizar(); }, 600);   /* a escala do 3D muda com a roda do mouse; Propriedades e Ctrl+Z também mudam a vista */
      return st.max ? [st.max] : ids;
    },
    /* ⚠ a escala do 3D ortogonal é aproximação ÷ altura da vista na tela: maximizar ou arrastar um painel mudava a escala sozinha
       (medido: 1:200 virou 1:93 ao maximizar). Mudou a altura e ninguém aproximou → devolve a escala que a vista tinha. */
    _firmar: function () {
      var g = G(), b = B(), st = g && g._bimVxEst ? g._bimVxEst() : null, self = this; if (!st || !b || !b.escalaOrto) return;
      this._e3 = this._e3 || {};
      ["3d"].concat(st.lista.map(function (v) { return v.tipo ? null : v.id; })).forEach(function (id) {
        if (!id) return;
        var t = g._bimVxTela(id), h = t ? t.clientHeight : 0, e = h ? b.escalaOrto(id) : null, a = self._e3[id];
        if (!h) return;   /* escondida: guarda a que tinha */
        if (!e) { delete self._e3[id]; return; }
        if (a && a.h !== h && Math.abs(a.e * a.h - e * h) < 0.01 * e * h) e = b.escalaOrto(id, a.e) || e;
        self._e3[id] = { h: h, e: e };
      });
    },
    /* repinta o que muda (só escreve no DOM quando mudou) */
    atualizar: function () {
      this._firmar();
      this._barraUnica();
      var g = doc() ? doc().getElementById("bim-grade") : null; if (!g || !g.getAttribute("data-quadros")) return false;
      var self = this, S = global.BimShell, nomes = {}, st = G() ? G()._bimVxEst() : null; if (!st) return false;
      (S && S._estado && S._estado.docs || []).forEach(function (d) { nomes[d.id] = d.nome + (d.fora ? " ↗" : ""); });
      function por(e, k, v) { if (e && e.getAttribute(k) !== v) e.setAttribute(k, v); }
      function pressionado(q, a, on, dica) { var b = q.querySelector('[data-bvq="' + a + '"]'); if (!b) return null; por(b, "aria-pressed", on ? "true" : "false"); if (dica) { por(b, "title", dica); por(b, "aria-label", dica); } return b; }
      [].forEach.call(g.querySelectorAll(".bvq"), function (q) {
        if (q.getAttribute("data-fora-max")) return;
        var id = q.getAttribute("data-bvq-vista"), i = self.ler(id), nome = nomes[id] || id;
        /* o tipo só é conhecido depois que a vista monta (a planta estrutural nasce "planta"): refaz o pé */
        var pe = q.querySelector(".bvq-pe"); if (pe.getAttribute("data-tipo") !== i.tipo) { pe.innerHTML = ""; self._pe(pe, id); }
        var nm = q.querySelector(".bvq-nome"); if (nm.textContent !== nome) nm.textContent = nome;
        por(nm, "title", nome + (st.max ? " — duplo clique restaura" : " — duplo clique maximiza"));
        var ic = q.querySelector(".bvq-ico"), qi = iconeDe(i.tipo); if (ic.getAttribute("data-de") !== qi) { ic.setAttribute("data-de", qi); ic.innerHTML = ico(qi, 14); }
        var mx = q.querySelector('[data-bvq="max"]'), dm = st.max ? "Restaurar: voltar às vistas lado a lado" : "Maximizar esta vista";
        if (mx.title !== dm) { mx.title = dm; mx.setAttribute("aria-label", dm); mx.innerHTML = ico(st.max ? "restaurar" : "expandir", 13); }
        var be = q.querySelector('[data-bvq="escala"]');
        if (be) {
          var tx = be.querySelector(".bvq-esc"); if (tx.textContent !== i.rotulo) tx.textContent = i.rotulo;
          var de = i.trav ? "Escala 1:" + i.escala + ", controlada pelo modelo de vista “" + i.trav + "”" : i.tipo === "3d" ? (i.orto ? "Vista ortogonal, escala na tela " + i.rotulo + " — clique para mudar" : "Perspectiva (sem escala) — clique para passar a ortogonal com escala") : "Escala desta vista: " + i.rotulo + " — clique para mudar";
          por(be, "title", de); por(be, "aria-label", de); por(be, "data-trav", i.trav ? "1" : "0");
        }
        if (i.ef) {
          var rc = i.ef.recorte || {}, tr = !!(i.ef.travados || {}).recorte;
          pressionado(q, "recorte", rc.ativo, rc.ativo ? "Recorte ligado: clique para mostrar a vista inteira" : "Recortar a vista");
          var bv = pressionado(q, "recorte-ver", rc.visivel, rc.ativo ? (rc.visivel ? "Esconder a região de recorte" : "Mostrar a região de recorte") : "Mostrar a região de recorte (ligue o recorte primeiro)");
          if (bv) bv.disabled = tr || !rc.ativo;
          var br = q.querySelector('[data-bvq="recorte"]'); if (br) br.disabled = tr;
        }
        if (i.tipo === "3d") {
          var b = B(), cx = false, sb = false;
          try { cx = id === "3d" ? b.caixaCorteAtiva() : b.vistaCaixaAtiva(id); } catch (e) {}
          try { sb = !!(global.BimRibbon && global.BimRibbon.ativo("sombras")); } catch (e2) {}
          pressionado(q, "caixa", cx); pressionado(q, "sombras", sb);
          var fc = null; try { fc = B() && B().fundoEstado ? B().fundoEstado() : null; } catch (e4) {} pressionado(q, "ceu", !!(fc && fc.ceu));
        }
        var U = global.BimInstUI, bd = q.querySelector('[data-bvq="detalhe"]');
        if (bd && U) {
          var nv = "alto"; try { nv = (i.tipo === "3d" ? U.nivelDaVista3d(id) : U.nivelDaVista2d(id)) || "alto"; } catch (e3) {}
          if (bd.getAttribute("data-nivel") !== nv) { bd.setAttribute("data-nivel", nv); bd.innerHTML = U.iconeNivel(nv, 13); var N = { baixo: "Baixo", medio: "Médio", alto: "Alto" }; bd.title = "Nível de detalhe: " + (N[nv] || nv); bd.setAttribute("aria-label", bd.title); }
        }
        var bo = q.querySelector('[data-bvq="ocultos"]');
        if (bo) { var s = global.BimSelInst, e4 = null; try { e4 = s.estado(); } catch (e5) {} pressionado(q, "ocultos", id === st.ativa && !!(e4 && e4.ocultos)); }
      });
      return true;
    },
    /* UMA VISTA SÓ: a barra da janela é a dela. O 3D ganha ali o mesmo botão de projeção e escala (o 2D já tinha o seletor) */
    _barraUnica: function () {
      var d = doc(), bar = d ? d.querySelector(".rv-vistabar") : null, self = this; if (!bar) return;
      var bt = bar.querySelector('[data-rv-vb="escala-3d"]'), g = G(), st = g && g._bimVxEst ? g._bimVxEst() : null; if (!st) return;
      if (!bt) {
        var rot = bar.querySelector(".rv-vb-rot"); if (!rot) return;
        bt = d.createElement("button"); bt.type = "button"; bt.className = "rv-vb"; bt.setAttribute("data-rv-vb", "escala-3d"); bt.setAttribute("aria-haspopup", "menu"); bt.innerHTML = "<span></span>";
        bt.onclick = function () { self.menuEscala(G()._bimVxEst().ativa, bt); };
        rot.parentNode.insertBefore(bt, rot.nextSibling);
      }
      var i = this.tipoDe(st.ativa) === "3d" ? this.ler(st.ativa) : null, h = !i;
      if (bt.hidden !== h) bt.hidden = h; if (h) return;
      var s = bt.firstChild, dt = i.orto ? "Vista ortogonal, escala na tela " + i.rotulo + " — clique para mudar" : "Perspectiva (sem escala) — clique para passar a ortogonal com escala";
      if (s.textContent !== i.rotulo) s.textContent = i.rotulo;
      if (bt.title !== dt) { bt.title = dt; bt.setAttribute("aria-label", dt); }
    }
  };

  global.BimVistaCab = Cab;
  if (typeof module !== "undefined" && module.exports) module.exports = Cab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
