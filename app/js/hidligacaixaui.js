/* =====================================================================
 * hidligacaixaui.js (HidLigaCaixaUI) — A CAIXA POSTA À MÃO ENTRA LIGADA, na tela (fiação FINA do js/hidligacaixa.js; pedidos 274 e 275, 30/12/2026). ES5.
 *
 *  · pose(…)      o ímã: com a caixa na mão perto de um tubo, a prévia já sai na posição, no giro e na altura em que ela fica (js/biminstcolocar.js)
 *  · aoColocar(…) o clique: a caixa e os tubos num lote só — um Ctrl+Z tira tudo (js/bim.js e js/biminstcolocar.js)
 *  · barra        depois do clique, só quando há escolha: "Alinhar esta caixa" (já aplicada) · "Alinhar a outra caixa" · "Deixar como está", e o que só muda
 *                 com o sim da pessoa (o caimento de um tubo desenhado, o sentido dele). Trocar = desfaz o lote e grava o outro: continua um Ctrl+Z.
 *  · itensMenu    botão direito na caixa que já está no modelo: "Alinhar com a caixa vizinha…"
 *
 * ⚠ A barra não prende ninguém: não tem fundo, não pega o teclado (a não ser o Esc) e some no clique seguinte, em qualquer edição nova ou depois de um tempo.
 *   A pessoa que está pondo cinco caixas em seguida não pode parar em cada uma.
 * ===================================================================== */
(function (global) {
  "use strict";
  var ID = "hid-alinhar-caixa", VIDA = 14000;   // hid:ok ms: a barra fica este tempo na tela
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function B() { return global.BIM || null; }
  function L() { return dep("HidLigaCaixa", "./hidligacaixa.js"); }
  function esc(s) { return txt(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function aviso(t) { status(t); try { if (global.UI && global.UI.toast) global.UI.toast(t, "aviso"); } catch (e) {} }
  function parametros() { try { return global.HidKitUI && global.HidKitUI.parametros ? global.HidKitUI.parametros() : {}; } catch (e) { return {}; } }
  function com(o, mais) { var q = {}; [o || {}, mais || {}].forEach(function (x) { Object.keys(x).forEach(function (k) { q[k] = x[k]; }); }); return q; }

  var U = {
    VERSAO: 1, ID_CMD: ID, trocar: false, _memo: null, _barra: null, motivo: null,
    ativo: function () { return !!(L() && global.HidCaixa90 !== undefined && dep("HidCaixa90", "./hidcaixa90.js")); },
    /* o que a ferramenta tem na mão, no formato do motor (null = não é caixa) */
    item: function (it, cfg) {
      var H = L(); if (!H || !it) return null; var q = it;
      if (it.tipo === "peca") { q = { tipo: "peca", peca: it.peca, sistema: (cfg && cfg.sistema) === "pluvial" ? "pluvial" : "esgoto" }; if (cfg && cfg.pecaDn) q.dn = cfg.pecaDn; if (cfg && cfg.tipoCaixa) q.tipoCaixa = cfg.tipoCaixa; }
      return H.aceita(q) ? q : null;
    },
    /* a pose da prévia e do clique. cur = o ponto em planta; null = nenhum tubo perto (a caixa vai solta, como sempre) */
    pose: function (ctx, item, cur, o) {
      var H = L(); U.motivo = null; if (!H || !item || !cur || !ctx || !ctx.estado) return null;
      var ch = [cur.x, cur.z, U.trocar ? 1 : 0, ctx.ops ? ctx.ops.length : 0, item.famId || item.peca, item.tipoId || item.sistema, JSON.stringify(item.inst || {}), o && o.yPiso].join("|");
      if (U._memo && U._memo.ch === ch && U._memo.e === ctx.estado) { U.motivo = U._memo.m; return U._memo.r; }
      var r = null, m = null; try { r = H.propor(ctx, item, cur, com(o, { trocar: U.trocar, parametros: U._par || (U._par = parametros()) })); } catch (e) { r = null; }
      if (r && !r.ok) { m = r.motivo; r = null; }
      U._memo = { ch: ch, e: ctx.estado, r: r, m: m }; U.motivo = m; return r;
    },
    /* a dica da barra de status com a caixa na mão */
    dica: function (r) {
      var n = txt(L().nome(r.item)), boca = r.bocas.filter(function (b) { return b.ligado; })[0];
      return n.charAt(0).toUpperCase() + n.slice(1) + " no tubo " + (boca ? boca.ligado : "") + " pela " + (boca && boca.papel === "saida" ? "saída" : "entrada") + (r.ligados.length > 1 ? ", e o tubo " + r.ligados[1].t.id + " na outra boca" : "") +
        (r.prolongador > 0.005 ? ", com prolongador de " + String(Math.round(r.prolongador * 100)) + " cm" : "") + ". Clique para colocar; " + (r.item.tipo === "familia" ? "Espaço troca entrada e saída; " : "") + "Tab percorre os encaixes; Esc encerra." + (r.avisos.length ? " Atenção: " + r.avisos[0] + "." : "");   // hid:ok 5 mm; m → cm
    },
    /* o lote do clique: os tubos e a caixa juntos. opF = a op que o editor ia gravar; r = a proposta da pose */
    lote: function (opF, r, item) {
      var q = com(opF, r.opCaixa); q.id = opF.id; if (opF.nome) q.nome = opF.nome;
      if (item && item.tipo === "peca") delete q.saidaGirada;
      return { op: "lote", id: "liga-" + txt(opF.id), origem: "hid-liga-caixa", pedido: r.texto, ops: r.ops.concat([q]) };
    },
    /* chamado no clique, ANTES de gravar: devolve o lote e guarda as outras saídas para a barra (a conta usa o modelo de antes) */
    aoColocar: function (opF, r, ctx, item, cur, o) {
      var base = com(o, { trocar: U.trocar, parametros: parametros() }), dados = { opF: opF, item: item, cur: cur, o: base, r: r, ctx: { estado: ctx.estado, avaliarFam: ctx.avaliarFam, ops: arr(ctx.ops).slice() } };
      U.trocar = false; U._memo = null; U._pend = dados;
      return U.lote(opF, r, item);
    },
    /* depois de gravado: a barra, se há o que escolher */
    depois: function () {
      var d = U._pend; U._pend = null; if (!d) return null; var H = L(), a = null;
      /* de novo daqui a pouco: o editor escreve a dica da ferramenta logo depois de gravar, e a pessoa não chegava a ler o que mudou */
      function diz() { status(d.r.texto + ". Um Ctrl+Z desfaz tudo." + (d.r.avisos.length ? " Atenção: " + d.r.avisos.join("; ") + "." : "")); }
      diz(); setTimeout(diz, 60);   // hid:ok ms
      if (d.r.desvio > H.GEO.noEixo) { try { a = H.alternativas(d.ctx, d.item, d.cur, d.o); } catch (e) { a = null; } }
      d.alt = a; d.modo = d.r.modo; d.lote = U._topo(); if (!a && !d.r.caimento && !d.r.inverte && !d.r.avisos.length && !d.r.soltos.length) { U.fechar(); return d; }
      U._mostrar(d); return d;
    },
    _topo: function () { var b = B(), l = b && b.editarOps ? b.editarOps() : []; return { n: l.length, id: l.length ? l[l.length - 1].id : null }; },
    /* troca a escolha: tira o lote de agora (só se ele ainda é o último) e grava o outro */
    _regravar: function (d, r, modo) {
      var b = B(), t = U._topo(); if (!b || !d.lote || t.n !== d.lote.n || t.id !== d.lote.id) { U.fechar(); aviso(d.html ? "O modelo mudou depois da ligação: a escolha não vale mais. Desfaça com Ctrl+Z, se for o caso." : "O modelo mudou depois da caixa: a escolha não vale mais. Use o botão direito na caixa › Alinhar com a caixa vizinha."); return false; }
      if (!b.desfazer()) return false;
      var lt = d.aplicar ? d.aplicar(r) : U.lote(d.opF, r, d.item), ok = b.editarLote(lt); if (!ok) { aviso("Não consegui gravar a troca."); return false; }
      d.r = r; d.modo = modo; d.lote = U._topo(); status(r.texto + ". Um Ctrl+Z desfaz tudo."); U._mostrar(d); return true;
    },
    escolher: function (k) {
      var d = U._barra && U._barra.d, H = L(); if (!d) return false;
      if (k === "fechar") { U.fechar(); return true; }
      if (d.escolher) return d.escolher(k);   /* a barra emprestada (js/hidpontasui.js): uma barra só na tela, com as mesmas regras de sumir */
      if (k === "caimento" || k === "inverter") {
        var o = com(d.o, { modo: d.modo === "outra" ? "ficar" : d.modo }); if (k === "caimento") o.caimento = true; else { if (!d.r.inverte) return false; o.inverter = d.r.inverte.ids; o.trocar = d.r.inverte.trocar; }
        if (d.o.inverter && k !== "inverter") o.inverter = d.o.inverter;
        var p = null; try { p = H.propor(d.ctx, d.item, d.cur, o); } catch (e) { p = null; }
        if (!p || !p.ok) { aviso(p ? p.motivo : "Não consegui refazer a ligação."); return false; }
        d.o = com(d.o, k === "caimento" ? { caimento: true } : { inverter: o.inverter, trocar: o.trocar }); if (d.alt && k === "inverter") { try { d.alt = H.alternativas(d.ctx, d.item, d.cur, d.o); } catch (e2) {} }
        return U._regravar(d, p, p.modo);
      }
      var q = d.alt && d.alt[k]; if (!q || !q.ok || k === d.modo) return false;
      return U._regravar(d, q.proposta, k);
    },
    html: function (d) {
      if (d.html) return d.html(d) + '<button type="button" class="hlc-x" data-hlc="fechar" aria-label="Fechar" title="Fechar (Esc)">×</button>';
      var a = d.alt, h = "", ops = [["esta", "Alinhar esta caixa"], ["outra", "Alinhar a outra caixa"], ["ficar", "Deixar como está"]];
      if (a) {
        ops.forEach(function (x) { var q = a[x[0]]; if (!q) return; if (x[0] === "outra" && !a.outraCaixa) x[1] = "Alinhar o outro tubo";
          h += '<button type="button" data-hlc="' + x[0] + '"' + (d.modo === x[0] ? ' class="on" aria-pressed="true"' : ' aria-pressed="false"') + (q.ok ? "" : " disabled") + ' title="' + esc(q.ok ? q.proposta.texto : q.motivo) + '">' + esc(x[1]) + "</button>"; });
        var ap = ops.map(function (x) { return a[x[0]]; }).filter(function (q) { return q && !q.ok; })[0]; if (ap) h += '<span class="hlc-m">' + esc(ap.motivo) + "</span>";
      }
      if (d.r.caimento) h += '<button type="button" data-hlc="caimento" title="' + esc("O tubo não chega na altura da boca com o caimento que tem. O caimento de um tubo desenhado só muda com o seu sim.") + '">' + esc(d.r.caimento.texto) + "</button>";
      if (d.r.inverte) h += '<button type="button" data-hlc="inverter" title="' + esc("Hoje ele desce ao contrário do que a boca pede. Invertido, guarda o mesmo caimento, para o outro lado.") + '">' + esc(d.r.inverte.texto) + "</button>";
      var L2 = d.r.soltos.map(function (s) { return "O tubo " + s.id + " não ligou: " + s.motivo; }).concat(d.r.avisos);
      if (L2.length) h += '<span class="hlc-m" data-hlc-aviso>' + esc(L2.slice(0, 2).join(". ")) + ".</span>";   // hid:ok dois recados na barra; o resto está na barra de status
      return h + '<button type="button" class="hlc-x" data-hlc="fechar" aria-label="Fechar" title="Fechar (Esc)">×</button>';
    },
    _estilo: function (doc) {
      if (doc.getElementById("hlc-estilo")) return; var s = doc.createElement("style"), li = "var(--rv-linha-forte,var(--border,#c3d0df))"; s.id = "hlc-estilo";
      s.textContent = ".hlc{position:fixed;z-index:62;display:flex;flex-wrap:wrap;align-items:center;gap:4px;max-width:min(560px,calc(100vw - 24px));padding:5px 6px;border-radius:8px;border:1px solid " + li + ";background:var(--rv-painel-bg,var(--surface,#fff));color:var(--rv-painel-tx,var(--texto,#1a1a1a));box-shadow:0 6px 20px rgba(0,0,0,.28);font-size:12.5px;line-height:1.3}" +
        ".hlc button{appearance:none;font:inherit;color:inherit;background:none;border:1px solid " + li + ";border-radius:6px;padding:4px 9px;cursor:pointer} .hlc button:hover:not([disabled]),.hlc button:focus-visible{border-color:var(--aco,#0d6ebd);outline:none;box-shadow:0 0 0 1px var(--aco,#0d6ebd)}" +
        ".hlc button.on{background:var(--aco,#0d6ebd);border-color:var(--aco,#0d6ebd);color:#fff} .hlc button[disabled]{opacity:.5;cursor:not-allowed} .hlc .hlc-x{border-color:transparent;padding:4px 7px;font-size:15px;line-height:1} .hlc .hlc-m{flex-basis:100%;order:9;padding:2px 4px;color:inherit;font-size:12px}";
      doc.head.appendChild(s);
    },
    /* onde a caixa está na tela: a barra fica ao lado, nunca em cima dela */
    _lugar: function (el, d) {
      var b = B(), p = d.r.pose, q = null, w = el.offsetWidth || 420, h = el.offsetHeight || 40, W = global.innerWidth, H = global.innerHeight, T = global.BimInstColocar && global.BimInstColocar.tela;   // hid:ok px: tamanho da barra antes do primeiro desenho
      /* a vista ABERTA em que a caixa aparece: pelo menu não há ferramenta na mão para dizer qual é, e perguntar ao 3D escondido punha a barra no canto da tela */
      function dentro(r, s) { return !!(s && r && r.width > 1 && r.height > 1 && s.x >= r.left && s.x <= r.right && s.y >= r.top && s.y <= r.bottom); }   // hid:ok px: elemento escondido mede zero
      try {
        var D = global.Bim2D, C2 = D && D._cache ? D._cache : {};
        Object.keys(C2).some(function (id) { var g = C2[id] && C2[id].svg, s2 = g && g.getClientRects().length && T ? T.naTela2d(id, p) : null; if (dentro(s2 && g.getBoundingClientRect(), s2)) q = s2; return !!q; });
        if (!q && b && b.telaDe) { var s = b.telaDe(p.x, p.y, p.z), cv = [].slice.call(global.document.querySelectorAll(".bim-revit canvas")).filter(function (c) { return s && dentro(c.getBoundingClientRect(), s); })[0]; if (s && !s.atras && cv) q = s; }
      } catch (e) { q = null; }
      if (!q) q = { x: W / 2, y: H - 150 };   // hid:ok px: sem lugar conhecido, embaixo, no meio
      el.style.left = Math.round(Math.max(8, Math.min(W - w - 8, q.x + 34))) + "px"; el.style.top = Math.round(Math.max(8, Math.min(H - h - 40, q.y + 34))) + "px";   // hid:ok px de folga da peça e da borda
    },
    _mostrar: function (d) {
      var doc = global.document; if (!doc || !doc.body) return; U.fechar(); U._estilo(doc);
      var el = doc.createElement("div"); el.className = "hlc"; el.setAttribute("role", "toolbar"); el.setAttribute("aria-label", d.titulo || "Como alinhar a caixa"); el.setAttribute("data-hid-liga-barra", d.modo || ""); el.innerHTML = U.html(d); (doc.querySelector(".bim-revit") || doc.body).appendChild(el);   /* dentro do BIM: as cores (claro e escuro) são as dele */
      U._barra = { el: el, d: d }; U._lugar(el, d);
      el.addEventListener("pointerdown", function (e) { e.stopPropagation(); }); el.addEventListener("click", function (e) { var bt = e.target && e.target.closest ? e.target.closest("[data-hlc]") : null; e.stopPropagation(); if (bt && !bt.disabled) U.escolher(bt.getAttribute("data-hlc")); });
      U._fora = function (e) { if (U._barra && !U._barra.el.contains(e.target)) U.fechar(); };
      U._tecla = function (e) { if (e.key === "Escape" || ((e.ctrlKey || e.metaKey) && /^[zy]$/i.test(e.key || ""))) U.fechar(); };   /* sem parar o evento: o Esc continua encerrando a ferramenta, e o Ctrl+Z desfazendo */
      doc.addEventListener("pointerdown", U._fora, true); global.addEventListener("keydown", U._tecla, true);   /* ⚠ na JANELA: com a peça selecionada o Esc é tratado lá (js/bim.js) e não chega ao documento — a barra ficava na tela depois do Esc e do Ctrl+Z */
      function vencer() { if (!U._barra || U._barra.el !== el) return; if (el.matches(":hover") || el.contains(doc.activeElement)) { U._tempo = setTimeout(vencer, 2000); return; } U.fechar(); }   // hid:ok ms: com o mouse em cima ela espera
      /* o tempo conta do 1º quadro desenhado: num PC engasgado (projeto grande redesenhando) a barra vencia antes de alguém vê-la (30/12/2026) */
      function contar() { if (U._barra && U._barra.el === el && !U._tempo) U._tempo = setTimeout(vencer, VIDA); }
      if (global.requestAnimationFrame) global.requestAnimationFrame(function () { global.requestAnimationFrame(contar); }); else contar();
    },
    fechar: function () {
      var x = U._barra, doc = global.document; U._barra = null; if (U._tempo) { clearTimeout(U._tempo); U._tempo = null; }
      if (doc && U._fora) { doc.removeEventListener("pointerdown", U._fora, true); global.removeEventListener("keydown", U._tecla, true); U._fora = null; }
      if (x && x.el.parentNode) x.el.parentNode.removeChild(x.el);
    },

    /* ==================================================== A CAIXA QUE JÁ ESTÁ NO MODELO */
    _ctx: function () { var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; } return e && e.estado && L() ? { b: b, estado: e.estado, avaliarFam: b.familiaAvaliar, ops: b.editarOps ? b.editarOps() : [] } : null; },
    ehCaixa: function (uid) {
      var c = U._ctx(), id = txt(uid).replace(/^edit:/, ""), H = L(); if (!c || !H) return false;
      var f = arr(c.estado.familias).filter(function (q) { return txt(q.id) === id; })[0]; if (f) return H.aceita({ tipo: "familia", famId: f.famId });
      var k = arr(c.estado.instalacoes && c.estado.instalacoes.pecas).filter(function (q) { return txt(q.id) === id; })[0]; return !!k && H.aceita({ tipo: "peca", peca: k.peca });
    },
    alinhar: function (uid) {
      var c = U._ctx(), b = B(), id = txt(uid).replace(/^edit:/, ""); if (!c) { aviso("Abra o projeto no BIM primeiro."); return null; }
      var r = null; try { r = L().alinhar(c, id, { parametros: parametros() }); } catch (e) { r = { ok: false, motivo: "não consegui fazer a conta (" + (e && e.message) + ")" }; }
      if (!r.ok) { aviso(r.motivo); return r; }
      var a = r.alternativas, k = ["esta", "outra"].filter(function (m) { return a[m] && a[m].ok; })[0]; if (!k) { aviso("Não deu para alinhar: " + (a.esta && a.esta.motivo) + (a.outra && a.outra.motivo ? "; " + a.outra.motivo : "") + "."); return r; }
      function lote(p) { return { op: "lote", id: "alinha-" + id + "-" + Date.now().toString(36), origem: "hid-liga-caixa", pedido: p.texto, ops: p.ops }; }   // hid:ok base 36 do id
      var p = a[k].proposta; if (!b.editarLote(lote(p))) { aviso("Não consegui gravar o alinhamento."); return r; }
      if (k === "outra") status("Esta caixa não pôde andar (" + a.esta.motivo + "): a outra foi alinhada."); else status(p.texto + ". Um Ctrl+Z desfaz.");
      a.ficar = null;
      U._mostrar({ r: p, alt: a, modo: k, item: r.item, o: {}, ctx: c, cur: null, lote: U._topo(), aplicar: lote }); return r;
    },
    itensMenu: function (o) {
      var uid = o && o.uid ? txt(o.uid) : ""; if (!uid || !U.ehCaixa(uid)) return [];
      return [{ id: ID, rotulo: "Alinhar com a caixa vizinha", topo: true, fn: function () { U.alinhar(uid); } }];
    }
  };
  global.HidLigaCaixaUI = U;
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
