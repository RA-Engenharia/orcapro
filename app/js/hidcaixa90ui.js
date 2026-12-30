/* =====================================================================
 * hidcaixa90ui.js (HidCaixa90UI) — "TROCAR CONEXÃO POR CAIXA" na tela (fiação FINA do js/hidcaixa90.js; pedido 273, 30/12/2026). ES5.
 *
 * O pedido do Rogério: "eu selecionar uma área e tiver dentro dessa área tubos e conexões, a conexão que tiver dentro dessa área eu tenho a opção
 * de falar que eu quero colocar uma caixa de [inspeção], uma caixa de gordura, etc. E ele já ajustar com a altura, com tudo que precisa."
 *
 * Três portas para a mesma janela: a fita (Hidrossanitário › Ligar e corrigir), a aba da seleção e o botão direito (js/gestao.js). A janela mostra as
 * caixas do catálogo com a foto; a que não cabe ali aparece apagada COM O MOTIVO. O clique abre a prévia de sempre (js/hidkitui.js): Enter aplica
 * num lote só (um Ctrl+Z), Esc cancela.
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "hid-trocar-caixa";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function B() { return global.BIM || null; }
  function M() { return dep("HidCaixa90", "./hidcaixa90.js"); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function aviso(t) { status(t); try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} }
  /* a foto de catálogo de cada opção (js/hidgaleria.js); a de areia é a caixa de alvenaria da obra: sem foto de produto */
  var FOTO = { inspecao: { famId: "hid-caixa-inspecao" }, gordura: { famId: "hid-caixa-gordura" }, sifonada: { tipo: "caixa_sifonada", material: "pvc_esgoto" }, areia: null };
  function foto(id) { var G = dep("HidGaleria", "./hidgaleria.js"), f = null; try { f = G && FOTO[id] ? G.foto(FOTO[id]) : null; } catch (e) { f = null; } return f ? f.src : null; }

  function estilo() {
    var d = global.document; if (!d || d.getElementById("hcx-estilo")) return;
    var s = d.createElement("style"), linha = "var(--linha,rgba(127,127,127,.35))", suave = "var(--texto-suave,var(--muted,#5b6b7b))"; s.id = "hcx-estilo";
    s.textContent = ".hcx{font-size:13px} .hcx p{margin:0 0 10px;color:" + suave + "}" +
      ".hcx-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}" +
      ".hcx-c{appearance:none;display:flex;flex-direction:column;min-width:0;padding:0;border:1px solid " + linha + ";border-radius:8px;overflow:hidden;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}" +
      ".hcx-c:hover:not([disabled]),.hcx-c:focus-visible{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 1px var(--aco,#0d6ebd);outline:none}" +
      ".hcx-c[disabled]{opacity:1;cursor:not-allowed;color:" + suave + "} .hcx-c[disabled] .hcx-f img{opacity:.38;filter:grayscale(1)}" +
      ".hcx-f{height:96px;padding:6px;box-sizing:border-box;background:#fff;color:#5b6b7b;font-size:12px;display:flex;align-items:center;justify-content:center;text-align:center;border-bottom:1px solid " + linha + "}" +
      ".hcx-f img{max-width:100%;max-height:100%;object-fit:contain}" +
      ".hcx-t{padding:6px 8px 8px} .hcx-t b{display:block;font-size:12.5px;line-height:1.3} .hcx-t span{display:block;margin-top:2px;font-size:11.5px;line-height:1.35;color:" + suave + "}";
    d.head.appendChild(s);
  }
  function cartao(x) {
    var f = foto(x.id), txt = x.cabe ? (x.n === 1 ? "1 caixa" : x.n + " caixas, uma em cada ponto") + (x.motivo ? ". " + x.motivo : "") : x.motivo;
    return '<button type="button" class="hcx-c" data-hcx="' + esc(x.id) + '"' + (x.cabe ? "" : " disabled") + ' title="' + esc(x.cabe ? "Pôr " + x.nome.toLowerCase() + " (mostra a prévia antes)" : x.motivo) + '">' +
      '<span class="hcx-f">' + (f ? '<img src="' + esc(f) + '" alt="">' : esc(x.nome)) + '</span><span class="hcx-t"><b>' + esc(x.nome) + "</b><span>" + esc(txt) + "</span></span></button>";
  }

  var U = {
    VERSAO: 1, ID_CMD: ID, _aberto: null,
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _sel: function () { var b = B(); try { return arr(b && b.selecao ? b.selecao().uids : []); } catch (e) { return []; } },
    _ctx: function () {
      var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; }
      return e && e.estado && M() ? { b: b, estado: e.estado, avaliarFam: b.familiaAvaliar, ops: b.editarOps ? b.editarOps() : [] } : null;
    },
    /* a fita pergunta a cada clique na seleção: aqui só o barato (há conexão da rede, ou dois tubos que podem ter uma entre eles?); a conta fica para o clique */
    temConexao: function (uids) {
      var L = arr(uids || U._sel()).map(String); if (!L.length) return false;
      if (L.some(function (u) { return /^edit:cx\d/.test(u); })) return true;   /* o id que o BimInst.rede dá à conexão: cx1, cx1-1, cx1es-2 */
      if (L.length < 2) return false;
      var c = U._ctx(), T = {}, n = 0; if (!c) return false;
      arr(c.estado.instalacoes && c.estado.instalacoes.trechos).forEach(function (t) { if (t.sistema === "esgoto" || t.sistema === "pluvial") T["edit:" + t.id] = 1; });
      L.forEach(function (u) { if (T[u]) n++; }); return n > 1;
    },
    /* as opções para a seleção (ou para os uids dados): { ok, opcoes, vertices, ignoradas } */
    opcoes: function (uids) {
      var c = U._ctx(); if (!c) return { ok: false, motivo: "Abra o projeto no BIM primeiro." };
      var H = M(), BI = global.BimInst, R = null; try { R = BI ? BI.rede(c.estado, c.avaliarFam) : null; } catch (e) { R = null; }
      var v = H.vertices(c.estado, c.avaliarFam, arr(uids).length ? uids : U._sel(), R);
      if (!v.lista.length) return { ok: false, motivo: v.ignoradas ? "As conexões da seleção são de água, gás ou ventilação: a caixa entra só no esgoto e na água pluvial." : "Selecione a conexão (ou uma área com ela dentro): clique no joelho, ou arraste uma janela em volta dos tubos." };
      var par = {}; try { par = global.HidKitUI && global.HidKitUI.parametros ? global.HidKitUI.parametros() : {}; } catch (eP) { par = {}; }
      return { ok: true, c: c, vertices: v.lista, ignoradas: v.ignoradas, opcoes: H.opcoes(c, v.lista, { rede: R, parametros: par }) };
    },
    html: function (r) {
      var n = r.vertices.length;
      return '<div class="hcx"><p>' + (n === 1 ? "1 ponto da rede na seleção" : n + " pontos da rede na seleção (as curvas encostadas contam como um)") + ". Escolha a caixa: a conexão sai, os tubos entram nela e a altura é acertada.</p>" +
        '<div class="hcx-g">' + r.opcoes.filter(function (x) { return x.cabe; }).concat(r.opcoes.filter(function (x) { return !x.cabe; })).map(cartao).join("") + "</div></div>";
    },
    abrir: function (uids) {
      var r = U.opcoes(uids), J = global.JanelasFlut; if (!r.ok) { aviso(r.motivo); return r; }
      U._aberto = r; if (!J || !J.abrir) return r;
      estilo();
      var el = J.abrir({ id: ID, tipo: ID, titulo: "Trocar conexão por caixa", html: U.html(r), largura: 680, aoFechar: function () { U._aberto = null; } });   // hid:ok px: quatro caixas lado a lado
      if (el) el.addEventListener("click", function (e) { var bt = e.target && e.target.closest ? e.target.closest("[data-hcx]") : null; if (bt && !bt.disabled) U.escolher(bt.getAttribute("data-hcx")); });
      status("Trocar conexão por caixa: escolha a caixa. A que não cabe neste ponto aparece apagada, com o motivo.");
      return r;
    },
    /* a caixa escolhida → a prévia; quem grava é o Enter do cartão */
    escolher: function (id) {
      var a = U._aberto, K = global.HidKitUI, HC = global.HidCorrigir || (global.HidCriterios && global.HidCriterios.corrigir), c = U._ctx(); if (!a || !c) return null;
      if (c.ops.length !== a.c.ops.length) { U.fechar(); aviso("O modelo mudou enquanto a janela estava aberta: selecione a conexão de novo."); return null; }
      var x = a.opcoes.filter(function (q) { return q.id === id; })[0], r = x && x.proposta; if (!r || !r.ok) { aviso(x ? x.nome + ": " + x.motivo : "Caixa desconhecida."); return r || null; }
      /* a mesma recusa do Corrigir: nenhuma ponta solta, ponto sem tubo ou inclinação nova por causa da troca */
      if (HC && HC._int && HC._int.naoPiora) { var np = HC._int.naoPiora({ estado: c.estado, avaliarFam: c.avaliarFam, ops: c.ops }, r.ops, "caixa90", null); if (!np.ok) { aviso(x.nome + ": " + np.motivo + ". Nada foi mudado."); return { ok: false, motivo: np.motivo }; } }
      U.fechar();
      if (!K || !K._planoCorrigir) { aviso("A prévia do hidrossanitário não carregou."); return null; }
      var restam = r.recusas.map(function (q) { return { titulo: "ponto que fica como está", texto: q.motivo, ids: q.vertice.pontas.map(function (p) { return p.id; }) }; });
      var P = K._planoCorrigir(K._ctx(), { ops: r.ops, texto: r.texto, mudados: r.mudados.concat(r.caixas.map(function (k) { return k.id; })), apagados: r.apagados, restam: restam }, x.nome + " no lugar da conexão");
      K._plano = P; K._planoUids = []; K._previa(P.ops); K._cardMostrar(P);
      status("Prévia: " + r.texto + ". Enter aplica, Esc cancela; um Ctrl+Z desfaz.");
      return P;
    },
    fechar: function () { var d = global.document, x = d ? d.querySelector("#" + ID + " [data-jn-acao=fechar]") : null; U._aberto = null; if (x) x.click(); },

    /* botão direito (js/gestao.js): na conexão, ou em qualquer peça de uma seleção que tenha conexão dentro */
    itensMenu: function (o) {
      var uid = o && o.uid ? String(o.uid) : "", sel = U._sel(), usa = uid && sel.indexOf(uid) >= 0 && sel.length > 1 ? sel : (uid ? [uid] : sel); if (!U._ativo() || !U.temConexao(usa)) return [];
      if (usa.length === 1) { var R = global.BimInstUI && global.BimInstUI._ultimaRede, id = usa[0].replace(/^edit:/, ""), n = R ? arr(R.conexoes).filter(function (c) { return c.id === id; })[0] : null; if (n && n.sistema && n.sistema !== "esgoto" && n.sistema !== "pluvial") return []; }
      return [{ id: ID, rotulo: "Trocar conexão por caixa…", topo: true, fn: function () { U.abrir(usa); } }];
    },

    registrar: function (reg, R) {
      R = R || global.BimRibbon; if (!R || !reg) return false;
      if (!(R.comando && R.comando(ID))) try {
        R.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [{ id: "hid-trocar-caixa", rotulo: "Conexão\npor caixa", icone: "conexao",
          dica: "Selecione a conexão do esgoto (ou uma área com tubos e conexões) e escolha a caixa: inspeção, gordura, sifonada ou de areia. A conexão sai, os tubos entram na caixa e a altura e o caimento são acertados. Mostra a prévia; Enter aplica, um Ctrl+Z desfaz." }]);
      } catch (e) {}
      reg[ID] = function () { U.abrir(); return true; };
      try { var BD = global.BimDisciplinas; if (BD && BD.declarar) BD.declarar([ID], "hidraulica"); } catch (eD) {}
      return true;
    },
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando(ID))) return false;
        var reg = {}; U.registrar(reg, R); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    }
  };
  /* o mesmo gancho do js/hideditarui.js: o registrar do projeto inteligente chama o meu */
  (function embrulhar() {
    var K = global.HidKitUI; if (!K || K._hidCaixa90Embrulho) return;
    K._hidCaixa90Embrulho = true;
    var origR = K.registrar;
    if (typeof origR === "function") K.registrar = function (reg, R) { var r = origR.apply(this, arguments); try { U.registrar(reg, R); } catch (e) {} return r; };
  })();
  global.HidCaixa90UI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
