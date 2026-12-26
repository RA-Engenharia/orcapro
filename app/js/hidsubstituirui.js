/* =====================================================================
 * hidsubstituirui.js (HidSubstituirUI) — a janela "Substituir por…" da conexão, com a foto de cada peça (fiação FINA do js/hidsubstituir.js). ES5. 26/12/2026.
 *
 * Três portas para a mesma janela: botão direito na conexão (3D e 2D; js/gestao.js), o botão ao lado da conexão selecionada (js/hidselecaoui.js) e
 * Propriedades › Trocar a conexão (js/biminstui.js). Um clique na foto troca a peça, em UMA op (um Ctrl+Z desfaz), e o nó continua selecionado.
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "hid-substituir";
  function B() { return global.BIM || null; }
  function M() { return global.HidSubstituir || null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function estilo() {
    var d = global.document; if (!d || d.getElementById("hsb-estilo")) return;
    var s = d.createElement("style"), linha = "var(--linha,rgba(127,127,127,.35))", suave = "var(--texto-suave,var(--muted,#5b6b7b))"; s.id = "hsb-estilo";
    s.textContent = ".hsb{font-size:13px} .hsb p{margin:0 0 10px;color:" + suave + "} .hsb h4{margin:14px 0 6px;font-size:13px;font-weight:700}" +
      ".hsb-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:8px}" +
      ".hsb-c{appearance:none;display:flex;flex-direction:column;min-width:0;padding:0;border:1px solid " + linha + ";border-radius:8px;overflow:hidden;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}" +
      ".hsb-c:hover:not([disabled]),.hsb-c:focus-visible{border-color:var(--aco,#0d6ebd);box-shadow:0 0 0 1px var(--aco,#0d6ebd);outline:none}" +
      ".hsb-c.atual{border-color:var(--verde,#15803d);box-shadow:0 0 0 1px var(--verde,#15803d);cursor:default}" +
      ".hsb-c[disabled]{opacity:1;cursor:not-allowed;color:" + suave + "} .hsb-c[disabled] .hsb-f img{opacity:.38;filter:grayscale(1)}" +
      ".hsb-f{height:96px;padding:6px;box-sizing:border-box;background:#fff;color:#5b6b7b;font-size:12px;display:flex;align-items:center;justify-content:center;border-bottom:1px solid " + linha + "}" +
      ".hsb-f img{max-width:100%;max-height:100%;object-fit:contain}" +
      ".hsb-t{padding:6px 8px 8px} .hsb-t b{display:block;font-size:12.5px;line-height:1.3} .hsb-t span{display:block;margin-top:2px;font-size:11.5px;line-height:1.35;color:" + suave + "} .hsb-t em{font-style:normal;font-weight:700;color:var(--verde,#15803d)}" +
      ".hsb-r{margin-top:12px}";
    d.head.appendChild(s);
  }
  function cartao(x) {
    return '<button type="button" class="hsb-c' + (x.atual ? " atual" : "") + '" data-hsb="' + esc(x.id) + '" data-tipo="' + esc(x.tipo) + '"' + (x.ok ? "" : " disabled") + (x.atual ? ' aria-current="true"' : "") + ' title="' + esc(x.ok ? (x.atual ? "É a peça que está aqui" : "Substituir por " + x.nome) : x.motivo) + '">' +
      '<span class="hsb-f">' + (x.foto && x.foto.src ? '<img src="' + esc(x.foto.src) + '" alt="">' : "sem foto") + '</span><span class="hsb-t"><b>' + esc(x.nome) + "</b>" +
      (x.atual ? "<span><em>Está aqui</em></span>" : ((x.ok ? x.faz : x.motivo) ? "<span>" + esc(x.ok ? x.faz : x.motivo) + "</span>" : "")) + "</span></button>";
  }
  var U = {
    VERSAO: 1, _no: null,
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    /* ⚠ a rede é refeita do estado de AGORA: com a última guardada, a peça desfeita pelo Ctrl+Z ainda apareceria como a atual */
    _ctx: function (uid) {
      var b = B(), I = global.BimInst, e = null, id = String(uid || "").replace(/^edit:/, ""); try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; }
      if (!e || !e.estado || !I) return null;
      var aval = function (f, t, i) { return b.familiaAvaliar ? b.familiaAvaliar(f, t, i) : null; }, R = null; try { R = I.rede(e.estado, aval); } catch (eR) { R = null; }
      var no = R ? arr(R.conexoes).filter(function (c) { return c.id === id; })[0] : null;
      return no ? { b: b, estado: e.estado, aval: aval, no: no, o: { rede: R, avaliar: aval, ops: b.editarOps ? b.editarOps() : [] } } : null;
    },
    serve: function (uid) { var R = global.BimInstUI && global.BimInstUI._ultimaRede, id = String(uid || "").replace(/^edit:/, ""), n = R ? arr(R.conexoes).filter(function (c) { return c.id === id; })[0] : null; return !!(n && M() && U._ativo() && !/^(eletrica|ar|frigorigeno|bandeja)$/.test(String(n.sistema || ""))); },
    itensMenu: function (o) { var uid = o && o.uid ? String(o.uid) : ""; return uid && U.serve(uid) ? [{ id: "hid-substituir", rotulo: "Substituir por…", topo: true, fn: function () { U.abrir(uid); } }] : []; },
    html: function (r, dn) {
      var sim = r.itens.filter(function (x) { return x.ok; }), nao = r.itens.filter(function (x) { return !x.ok; });
      return '<div class="hsb"><p>Clique na peça que você quer neste ponto' + (dn ? " (DN " + esc(dn) + ")" : "") + ". A rede, o 3D e o orçamento acompanham.</p>" +
        '<div class="hsb-g">' + sim.map(cartao).join("") + "</div>" + (nao.length ? '<h4>Não servem neste ponto</h4><div class="hsb-g">' + nao.map(cartao).join("") + "</div>" : "") +
        (r.auto ? '<div class="hsb-r"><button type="button" class="btn sm" data-hsb="auto:">Voltar à conexão automática</button></div>' : "") + "</div>";
    },
    abrir: function (uid) {
      var c = U._ctx(uid), J = global.JanelasFlut; if (!c || !M() || !J) { status("Clique numa conexão da rede para substituir a peça."); return null; }
      var r = M().opcoes(c.estado, c.aval, c.no, c.o); if (!r.ok) { status(r.motivo); return null; }
      estilo();
      try { var sel = c.b.selecao ? arr(c.b.selecao().uids) : []; if (sel.length !== 1 || sel[0] !== "edit:" + c.no.id) c.b.selecionar(["edit:" + c.no.id], "trocar"); } catch (eS) {}
      var el = J.abrir({ id: ID, tipo: ID, titulo: "Substituir a conexão", html: U.html(r, c.no.dn2 && c.no.dn2 !== c.no.dn ? c.no.dn + " × " + c.no.dn2 : c.no.dn), largura: 660, aoFechar: function () { U._no = null; } });
      U._no = { id: c.no.id, P: { x: c.no.x, y: c.no.y, z: c.no.z } };
      if (el) el.addEventListener("click", function (e) { var bt = e.target && e.target.closest ? e.target.closest("[data-hsb]") : null; if (bt && !bt.disabled && !/ atual/.test(bt.className)) U.trocar(bt.getAttribute("data-hsb")); });
      return r;
    },
    trocar: function (id) {
      var a = U._no, c = a ? U._ctx(a.id) : null, n = c && c.no;
      if (!n || Math.abs(n.x - a.P.x) + Math.abs(n.y - a.P.y) + Math.abs(n.z - a.P.z) > 0.05) { status("A conexão mudou enquanto a janela estava aberta: clique nela de novo."); U.fechar(); return { ok: false }; }   // hid:ok 5 cm: o mesmo nó
      var r = M().aplicar(c.estado, c.aval, n, id, c.o);
      if (!r.ok) { status(r.motivo); return r; }
      if (r.op.op === "lote") c.b.editarLote(r.op); else c.b.instOp(r.op);
      status("Agora é " + r.nome + ". O orçamento conta a peça nova. Ctrl+Z desfaz.");
      U.fechar(); if (global.HidSelecaoUI && global.HidSelecaoUI.reselecionar) global.HidSelecaoUI.reselecionar("edit:" + n.id, r.P);
      return r;
    },
    fechar: function () { var d = global.document, x = d ? d.querySelector("#" + ID + " [data-jn-acao=fechar]") : null; if (x) x.click(); }
  };
  global.HidSubstituirUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
