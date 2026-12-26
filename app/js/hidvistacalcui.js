/* =====================================================================
 * hidvistacalcui.js — VISTA DE CÁLCULO do hidrossanitário na tela (fiação do js/hidvistacalc.js). ES5. Global: HidVistaCalcUI.
 * Pedido do Rogério (26/12/2026): enquanto modela, no 3D e na planta, ver só o hidrossanitário com cada tubo em verde (passa), amarelo
 * (no limite) ou vermelho (não passa); mexeu na caixa, no diâmetro ou na conexão, o cálculo se refaz sozinho.
 *
 *  · botão "Vista de cálculo" (aba Hidrossanitário › Verificar e documentar): liga e desliga;
 *  · ligada: o hidro fica à vista, a arquitetura vira fundo em meio-tom; quadro com a contagem, o tubo selecionado (situação, motivo,
 *    pressão a montante e a jusante, velocidade) e as saídas, com o ganho calculado ANTES do clique;
 *  · desligada: devolve o que estava oculto ou isolado antes.
 * ⚠ A VISTA SÓ MOSTRA: diâmetro, caixa e conexão mudam só no clique da pessoa, num lote (um Ctrl+Z desfaz).
 * ⚠ O número é o do DESENHO (DN travado no que está desenhado), não o do dimensionamento livre: tubo fino não pode sair verde só porque o
 *   cálculo sabe qual diâmetro resolveria.
 * ⚠ Só a TELA: a folha, o PDF e o DXF leem o desenho sem estas cores.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { if (v === null || v === undefined || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function B() { return global.BIM || null; }
  function V() { return global.HidVistaCalc || null; }
  function C() { return global.HidCalcUI || null; }
  function SI() { return global.BimSelInst || null; }
  function KU() { return global.HidKitUI || null; }
  function D() { return global.document || null; }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "info"); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function f1(v) { v = num(v, null); return v == null ? "—" : (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }   // hid:ok formatação
  function f2(v) { v = num(v, null); return v == null ? "—" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }   // hid:ok formatação
  function mca(kpa) { var H = global.HidHidraulica; return kpa == null || !H ? null : H.kpaParaM(kpa); }
  var NOME = { agua_fria: "Água fria", agua_quente: "Água quente", esgoto: "Esgoto", ventilacao: "Ventilação", pluvial: "Pluvial" };
  var PASSO_MS = 400, QUIETO = 2;   // hid:ok espera sossegar 0,8 s antes de recalcular (tela)
  var SUBIR_PADRAO = 0.5;            // hid:ok valor inicial do campo "subir a caixa" (m), a pessoa muda
  var PLURAL = { passa: "passam", limite: "no limite", falha: "não passam", sem: "não verificados" };
  var ORDEM = ["falha", "limite", "passa", "sem"];

  var U = {
    ligada: false, _C: null, _calc: null, _timer: null, _chave: null, _feito: null, _quieto: 0, _temp: null, _sols: null, _el: null, _calculando: false, _subir: SUBIR_PADRAO, _ms: null,

    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _estado: function () { var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; } return e && e.estado ? e.estado : null; },
    _tubos: function () { var e = U._estado(); return arr(e && e.instalacoes && e.instalacoes.trechos).filter(function (t) { return t && t.id != null && NOME[t.sistema]; }); },
    /* o modelo mudou? o objeto do estado é novo a cada refazer do editor (vale para desfazer, refazer e arraste: a quantidade de operações, sozinha, não muda num Ctrl+Z seguido de outra edição) */
    _chaveModelo: function () { var b = B(); try { var o = b.editarOps(), u = o[o.length - 1]; return o.length + "|" + (u ? JSON.stringify(u) : ""); } catch (e) { return null; } },

    alternar: function () { return U.ligada ? U.desligar() : U.ligar(); },
    ligar: function () {
      if (U.ligada) return true;
      if (!V() || !C() || !C().calculoDoDesenho) { toast("Vista de cálculo: o módulo do cálculo ainda não carregou. Tente de novo em instantes.", "aviso"); return false; }
      if (!U._tubos().length) { toast("Vista de cálculo: desenhe ou trace a rede do hidrossanitário primeiro.", "aviso"); return false; }
      U.ligada = true;
      var si = SI(); U._temp = si && si.estadoTemp ? si.estadoTemp() : null;
      U._isolar(); U._quadro();
      U._chave = U._chaveModelo(); U._feito = null; U._quieto = 0;
      status("Vista de cálculo: calculando a rede desenhada…");
      setTimeout(function () { U._recalcular(); }, 30);   // hid:ok deixa a tela pintar antes da conta
      if (!U._timer) U._timer = setInterval(U._tick, PASSO_MS);
      U._marcarBotao(); return true;
    },
    desligar: function () {
      if (!U.ligada) return false;
      U.ligada = false; clearInterval(U._timer); U._timer = null; U._C = null; U._calc = null; U._sols = null;
      if (U._el && U._el.parentNode) U._el.parentNode.removeChild(U._el); U._el = null;
      if (KU() && KU().mostrarPressao) KU().mostrarPressao(null);
      var si = SI();
      if (si && si.mostrarTodos) { si.mostrarTodos(); if (U._temp && si.restaurarTemp) si.restaurarTemp(U._temp); }
      U._temp = null; U._plantas(); U._marcarBotao();
      status("Vista de cálculo desligada: o modelo voltou às cores de antes.");
      return true;
    },
    /* o botão da fita aceso enquanto a vista está ligada (a fita é redesenhada a toda hora: o vigia repõe) */
    _marcarBotao: function () { try { [].forEach.call(D().querySelectorAll('[data-rv-cmd="hid-vista-calculo"]'), function (b) { var v = U.ligada ? "true" : "false"; if (b.getAttribute("aria-pressed") !== v) b.setAttribute("aria-pressed", v); }); } catch (e) {} },

    /* o hidro e os aparelhos dele normais; o resto da casa de fundo, em meio-tom */
    _isolar: function () {
      var si = SI(), e = U._estado(), I = e && e.instalacoes, HS = global.HidSelRede; if (!si || !si.isolarComContexto || !I) return 0;
      var normais = {}, ctx = [], some = [];
      ["trechos", "conexoes", "pecas", "acessorios"].forEach(function (k) { arr(I[k]).forEach(function (x) { if (x && x.id != null && (k !== "trechos" || NOME[x.sistema])) normais["edit:" + x.id] = 1; }); });
      try {
        var R = HS && HS.redeGuardada ? HS.redeGuardada(e, B().familiaAvaliar, B().editarOps().length) : null;
        arr(R && R.conexoes).forEach(function (x) { if (x && x.id != null && NOME[x.sistema]) normais["edit:" + x.id] = 1; });
        arr(R && R.conectores).forEach(function (c) { if (c && c.famInst != null && NOME[c.sistema]) normais["edit:" + c.famInst] = 1; });
      } catch (eR) {}
      si.itens(null).forEach(function (it) {
        if (!it || it.uid == null || normais[it.uid]) return;
        (/PIPE|DUCT|CABLE|LIGHT|OUTLET|Elet|ROOF|COVERING/i.test(String(it.cat || "")) ? some : ctx).push(it.uid);   /* outras instalações, telhado e forro saem da frente */
      });
      return si.isolarComContexto(Object.keys(normais), { meiotom: ctx, ocultar: some });
    },

    _tick: function () {
      if (!U.ligada) return;
      var b = B(), raiz = D() && D().querySelector(".bim-revit"); if (!b || !raiz) { U.desligar(); return; }
      U._quadro(); U._marcarBotao();
      if (KU() && (KU()._plano || KU()._pressaoPrevia)) return;   /* prévia aberta: as cores são dela */
      var k = U._chaveModelo(); if (k == null) return;
      if (k !== U._chave) { U._chave = k; U._quieto = 0; U._velho(true); return; }
      if (k === U._feito) return;
      if (++U._quieto < QUIETO) return;
      U._recalcular();
    },
    _velho: function (sim) { if (U._el) U._el.setAttribute("data-velho", sim ? "1" : "0"); },
    _recalcular: function () {
      if (!U.ligada || U._calculando) return false;
      U._calculando = true; var t0 = Date.now();
      try {
        U._feito = U._chaveModelo();
        var c = C().calculoDoDesenho(); U._calc = c; U._sols = null;
        U._C = V().classificar({ resultado: c && c.resultado, estado: (c && c.estado) || U._estado(), avaliarFam: c && c.avaliarFam });
        U._erro = c && c.erro ? c.erro : null;
        U._pintar();
      } catch (e) { U._erro = "O cálculo falhou: " + (e && e.message ? e.message : e); U._C = V().classificar({ estado: U._estado() }); U._pintar(); }
      U._ms = Date.now() - t0; U._calculando = false; U._velho(false);
      return true;
    },
    _pintar: function () {
      var k = U._C; if (!k) return;
      if (KU() && KU().mostrarPressao) KU().mostrarPressao({ cores: k.cores, pontos: k.pontos, contagem: {}, sugestoes: [] });
      U._plantas(); U._desenharQuadro();
      var n = k.contagem; status("Vista de cálculo: " + n.falha + " não passa, " + n.limite + " no limite, " + n.passa + " passa, " + n.sem + " não verificado.");
    },
    _plantas: function () { var P = global.Bim2D; if (!P || !P._cache) return; Object.keys(P._cache).forEach(function (id) { if (/^d2t-/.test(id)) return; try { P.redesenhar(id, false); } catch (e) {} }); },
    /* chamado pelo Bim2D ao desenhar a TELA (js/bim2dui.js) */
    aplicar2D: function (id, dados, ex) {
      if (!U.ligada || !U._C || !V() || !ex || !ex.p6 || !dados || dados.tipo === "desenho") return null;
      var r = V().pintar2D(dados, ex.p6.estilos, U._C); ex.p6.estilos = r.estilos; return r.dados;
    },

    /* ---------------------------------------------------------------- o quadro */
    _quadro: function () {
      var d = D(), pai = d && (d.querySelector(".bim-revit .bim-grade") || d.querySelector(".bim-revit")); if (!pai) return null;
      if (U._el && pai.contains(U._el)) return U._el;
      if (!d.getElementById("vcalc-css")) { var s = d.createElement("style"); s.id = "vcalc-css"; s.textContent = CSS; d.head.appendChild(s); }
      var el = U._el || d.createElement("div"); el.className = "vcalc"; el.setAttribute("role", "region"); el.setAttribute("aria-label", "Vista de cálculo");
      if (!U._el) {
        el.innerHTML = "<p>Calculando a rede desenhada…</p>";
        ["pointerdown", "mousedown", "wheel", "dblclick", "contextmenu"].forEach(function (t) { el.addEventListener(t, function (ev) { ev.stopPropagation(); }); });
        el.addEventListener("click", function (ev) { ev.stopPropagation(); var bt = ev.target.closest && ev.target.closest("[data-vc]"); if (bt) U._acao(bt.getAttribute("data-vc"), bt); });
        el.addEventListener("change", function (ev) { if (ev.target.getAttribute("data-vc-subir") != null) { var v = num(String(ev.target.value).replace(",", "."), null); if (v != null && v !== 0) { U._subir = v; U._desenharQuadro(); } } });
        el.addEventListener("keydown", function (ev) { ev.stopPropagation(); });
      }
      if (getComputedStyle(pai).position === "static") pai.style.position = "relative";
      pai.appendChild(el); U._el = el; return el;
    },
    _selecionado: function () {
      var b = B(), s = []; try { s = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { s = []; }
      for (var i = s.length - 1; i >= 0; i--) { var id = String(s[i]).replace(/^edit:/, ""); if (U._C && U._C.trechos[id]) return id; }
      return null;
    },
    aoSelecionar: function () { if (U.ligada && U._C) setTimeout(function () { if (U.ligada) U._desenharQuadro(); }, 0); },
    _bola: function (e) { return '<i style="background:' + V().HEX()[e] + '"></i>'; },
    _pressao: function (kpa) { return kpa == null ? "—" : f2(mca(kpa)) + " mca (" + f1(kpa) + " kPa)"; },
    _desenharQuadro: function () {
      var el = U._quadro(), k = U._C; if (!el || !k) return;
      var R = V().ROTULO, h = '<header><b>Vista de cálculo</b><button type="button" data-vc="fechar" title="Desligar a vista de cálculo" aria-label="Desligar a vista de cálculo">×</button></header>';
      if (U._erro) h += '<p class="vc-erro">' + esc(U._erro) + "</p>";
      arr(k.geral).forEach(function (g) { h += '<p class="vc-erro"><b>' + esc(NOME[g.sistema] || "Rede") + " não calculada.</b> " + esc(g.texto) + "</p>"; });
      h += '<div class="vc-conta">' + ORDEM.map(function (e) { return '<button type="button" data-vc="ver:' + e + '"' + (k.contagem[e] ? "" : " disabled") + ' title="Selecionar estes tubos">' + U._bola(e) + "<b>" + k.contagem[e] + "</b> " + (k.contagem[e] === 1 ? R[e] : PLURAL[e]).toLowerCase() + "</button>"; }).join("") + "</div>";
      var id = U._selecionado(), t = id && k.trechos[id];
      if (t) {
        var dm = U._tubos().filter(function (x) { return String(x.id) === id; })[0] || {};
        h += '<section class="vc-tubo"><p>' + U._bola(t.estado) + "<b>" + esc(NOME[t.sistema] || "Tubo") + " Ø" + esc(dm.dn) + "</b> " + R[t.estado].toLowerCase() + "</p>";
        if (t.pm_kpa != null || t.pj_kpa != null) h += "<dl><dt>Montante</dt><dd>" + U._pressao(t.pm_kpa) + "</dd><dt>Jusante</dt><dd>" + U._pressao(t.pj_kpa) + "</dd>" + (t.v_ms != null ? "<dt>Velocidade</dt><dd>" + f2(t.v_ms) + " m/s</dd>" : "") + "</dl>";
        t.motivos.slice(0, 3).forEach(function (m) { h += '<p class="vc-motivo">' + esc(m) + "</p>"; });   // hid:ok quantos motivos cabem no quadro
        h += "</section>";
      } else h += '<p class="vc-dica">Clique num tubo para ver a pressão e o motivo.</p>';
      if (k.contagem.falha || k.contagem.limite) h += U._htmlSaidas();
      if (el._html !== h) { el._html = h; el.innerHTML = h; }
    },
    _htmlSaidas: function () {
      if (!U._sols) return '<section class="vc-saidas"><button type="button" class="vc-bt" data-vc="saidas">Ver como resolver</button></section>';
      var S = U._sols, h = '<section class="vc-saidas"><b>Como resolver</b>', n = 0, tubos = {}, L = arr(S.lista), todos = L.filter(function (s) { return s.tipo === "dn" && !s.trecho && arr(s.ops).length; })[0];
      U._tubos().forEach(function (t) { tubos[String(t.id)] = t; });
      function linha(txt, ganho, acao, rot, tubo) {
        n++; h += "<div><span>" + (tubo ? '<button type="button" class="vc-link" data-vc="tubo:' + esc(tubo) + '" title="Mostrar o tubo no desenho">' + esc(txt) + "</button>" : esc(txt)) + (ganho ? "<em>" + esc(ganho) + "</em>" : "") + "</span>" +
          (acao ? '<button type="button" class="vc-bt" data-vc="' + acao + '">' + esc(rot) + "</button>" : "") + "</div>";
      }
      function ajuda(g) { return g != null && mca(g) > 0.005; }   // hid:ok ganho menor que a leitura da tela
      function ganho(g) { return ajuda(g) ? "+" + f2(mca(g)) + " mca no ponto pior" : ""; }
      function dn(s, i) {
        var t = s.trecho ? tubos[s.trecho] : null, para = t && s.ops[0].dn;
        linha(t ? "Tubo de Ø" + t.dn + " para Ø" + para : "Usar os diâmetros calculados (" + s.ops.length + (s.ops.length === 1 ? " tubo)" : " tubos)"), ganho(s.ganho_kpa), "sol:" + i, "Trocar", t ? s.trecho : null);
      }
      if (S.caixa) {
        h += '<div><label>Subir a caixa <input data-vc-subir type="text" inputmode="decimal" value="' + f2(U._subir) + '" aria-label="Quanto subir a caixa, em metros"> m<em>' + esc(U._previsaoSubir()) + '</em></label><button type="button" class="vc-bt" data-vc="subir">' + (U._subir < 0 ? "Descer" : "Subir") + "</button></div>"; n++;
      }
      if (todos) dn(todos, L.indexOf(todos));
      L.forEach(function (s, i) {
        if (s === todos || s.tipo === "subir") return;   /* a caixa já está no campo acima, com o número da pessoa */
        if (s.tipo === "dn") { if (arr(s.ops).length && (ajuda(s.ganho_kpa) || !todos)) dn(s, i); }   /* a troca avulsa que não ajuda o ponto pior já está dentro de "usar os diâmetros calculados" */
        else if (s.tipo === "curva") { if (arr(s.ops).length) linha("Trocar " + s.n + (s.n === 1 ? " joelho por curva longa" : " joelhos por curva longa"), ganho(s.ganho_kpa), "sol:" + i, "Trocar", s.trecho); }
        else linha(s.texto, "", null, "");
      });
      if (!n) h += "<p>Não achei uma troca pronta para este caso. Veja o motivo de cada tubo vermelho.</p>";
      return h + "</section>";
    },
    /* a caixa sobe h: a carga sobe h em todos os pontos, menos a perda no tubo a mais (o cálculo, depois do clique, diz o número exato) */
    _previsaoSubir: function () {
      var af = U._calc && U._calc.resultado && U._calc.resultado.sistemas.agua_fria, pc = af && af.pontoCritico, d = U._subir, f = pc ? mca(num(pc.folga_kpa, null)) : null;
      var s = "cerca de " + (d < 0 ? "−" : "+") + f2(Math.abs(d)) + " mca em todos os pontos";
      if (f == null) return s;
      return s + (f + d >= 0 ? "" : "; o ponto pior precisa de +" + f2(-f) + " mca");
    },
    _opSubir: function (id, dy) { var f = arr((U._estado() || {}).familias).filter(function (x) { return String(x.id) === String(id); })[0]; var y = f ? num(f.inst && f.inst.y != null ? f.inst.y : f.y, 0) : 0; return { op: "instancia", id: id, y: Math.round((y + dy) * 10000) / 10000 }; },   // hid:ok arredonda em 0,1 mm
    _acao: function (a, bt) {
      var b = B(), k = U._C;
      if (a === "fechar") return U.desligar();
      if (a.indexOf("ver:") === 0) { var e = a.slice(4), us = Object.keys(k.trechos).filter(function (i) { return k.trechos[i].estado === e; }).map(function (i) { return "edit:" + i; }); if (us.length) b.selecionar(us, "trocar"); return U._desenharQuadro(); }   // hid:ok tamanho de "ver:"
      if (a.indexOf("tubo:") === 0) { b.selecionar(["edit:" + a.slice(5)], "trocar"); try { b.enquadrarUids(["edit:" + a.slice(5)]); } catch (eEn) {} return U._desenharQuadro(); }   // hid:ok tamanho de "tubo:"
      if (a === "saidas") {
        bt.disabled = true; bt.textContent = "Calculando…";
        setTimeout(function () { if (!U.ligada) return; U._sols = C().solucoesDoDesenho(U._calc) || { lista: [] }; U._desenharQuadro(); }, 30);   // hid:ok deixa o botão pintar
        return;
      }
      if (U._chaveModelo() !== U._feito) { status("O modelo mudou: espere o cálculo terminar."); return; }
      /* ⚠ o barrilete sobe JUNTO, no mesmo lote (HidKitUI.refazerBarAoMover, o do Alinhar): só a caixa deixava saída, extravasor e colunas soltos no lugar antigo (e2e, 26/12/2026) */
      if (a === "subir" && U._sols && U._sols.caixa) {
        var cxId = U._sols.caixa.id, opCx = U._opSubir(cxId, U._subir), KB = KU();
        return U._gravar((KB && KB.refazerBarAoMover && KB.refazerBarAoMover(cxId, opCx)) || [opCx], "Caixa d'água " + (U._subir > 0 ? "subiu " : "desceu ") + f2(Math.abs(U._subir)) + " m, com o barrilete. Confira a base de apoio dela.");
      }
      if (a.indexOf("sol:") === 0 && U._sols) { var s = arr(U._sols.lista)[Number(a.slice(4))]; if (s && arr(s.ops).length) return U._gravar(s.ops, s.tipo === "curva" ? "Curva longa no lugar do joelho." : "Diâmetro trocado."); }   // hid:ok tamanho de "sol:"
    },
    _gravar: function (ops, txt) {
      var ok = false; try { ok = B().editarLote({ op: "lote", id: "hid-vcalc-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(ops)) }); } catch (e) { ok = false; }
      if (!ok) { toast("O editor recusou a mudança.", "erro"); return false; }
      U._sols = null; U._velho(true); toast(txt + " Ctrl+Z desfaz.", "ok"); return true;
    },

    /* ---------------------------------------------------------------- FITA */
    registrar: function (reg) {
      var R = global.BimRibbon; if (!R || !reg || !R.acrescentar) return false;
      R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-vista-calculo", rotulo: "Vista de\ncálculo", icone: "alerta",
        dica: "Mostra só o hidrossanitário, no 3D e na planta: verde passa, amarelo está no limite, vermelho não passa, cinza ainda não foi verificado. Mexeu na caixa, no diâmetro ou na conexão, o cálculo se refaz sozinho. Clique de novo para sair." }]);
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar(["hid-vista-calculo"], "hidraulica"); } catch (e) {}
      reg["hid-vista-calculo"] = function () { U.alternar(); return true; };
      return true;
    },
    _registrarTarde: function () {   /* o grupo hidro carrega depois da fita montada (o mesmo caso do js/hidetiquetasui.js) */
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando("hid-vista-calculo"))) return false;
        var reg = {}; U.registrar(reg); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    }
  };

  var CSS = ".vcalc{position:absolute;z-index:30;left:12px;bottom:44px;width:290px;max-height:min(60vh,460px);overflow:auto;background:var(--rv-painel-bg,#fff);color:var(--rv-painel-tx,#1d2733);border:1px solid var(--rv-linha,#c9d2dc);border-radius:8px;box-shadow:0 4px 16px rgba(20,35,55,.18);padding:10px 12px;font-size:12.5px;line-height:1.4}" +
    ".vcalc header{display:flex;align-items:center;justify-content:space-between;font-size:13.5px}.vcalc header button{border:0;background:none;color:inherit;font-size:18px;line-height:1;cursor:pointer;min-width:28px;min-height:28px}" +
    ".vcalc p{margin:4px 0}.vcalc i{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;vertical-align:-1px}" +
    ".vc-conta{display:grid;grid-template-columns:1fr 1fr;gap:2px 8px;margin:4px 0}.vc-conta button{border:0;background:none;color:inherit;font:inherit;text-align:left;padding:4px 2px;cursor:pointer;border-radius:4px}.vc-conta button:disabled{opacity:.55;cursor:default}.vc-conta button:not(:disabled):hover{background:rgba(127,140,160,.16)}" +
    ".vcalc section{border-top:1px solid var(--rv-linha,#dde3ea);margin-top:6px;padding-top:6px}.vcalc dl{display:grid;grid-template-columns:auto 1fr;gap:1px 10px;margin:4px 0}.vcalc dt{opacity:.75}.vcalc dd{margin:0;font-variant-numeric:tabular-nums}" +
    ".vc-saidas>div{display:flex;gap:8px;align-items:center;justify-content:space-between;margin:7px 0}.vc-saidas em{display:block;font-style:normal;font-weight:600}.vc-saidas input{width:52px;padding:3px 5px;font:inherit;border:1px solid var(--rv-linha,#c9d2dc);border-radius:4px;background:var(--rv-tela,#fff);color:inherit}" +
    ".vcalc .vc-link{border:0;background:none;padding:0;font:inherit;color:inherit;text-align:left;text-decoration:underline;text-underline-offset:2px;cursor:pointer}.vcalc input[data-vc-subir]{background:var(--rv-tela,#fff)!important;color:inherit!important}.vc-bt{font:inherit;padding:5px 10px;border:1px solid #1b67b3;background:#1b67b3;color:#fff;border-radius:5px;cursor:pointer;white-space:nowrap}.vc-bt:disabled{opacity:.6}.vcalc button:focus-visible,.vcalc input:focus-visible{outline:2px solid #1b67b3;outline-offset:2px}.vc-erro{color:var(--rv-erro,#b3261e)}.vc-dica,.vc-motivo{opacity:.85}.vcalc[data-velho=\"1\"]{opacity:.7}";

  try { if (global.BimAnot && BimAnot.parte) BimAnot.parte({ nome: "hid-vista-calculo", ativo: function () { return false; }, fita: function (reg) { return U.registrar(reg); } }); } catch (e0) {}
  global.HidVistaCalcUI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
