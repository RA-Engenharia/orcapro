/* =====================================================================
 * hidetiquetasui.js — ETIQUETAS DE TUBO E PRUMADA na tela (fiação FINA do js/hidetiquetas.js e do js/hidprumadas.js; F4 da noite de 01/12/2026). ES5.
 * Global: HidEtiquetasUI.
 *
 *  · aba Hidrossanitário, painel "Anotar" (js/bimfita.js ABA_INSTALACOES):
 *      Etiquetar todos (dialogo: sistema, DN mínimo, comprimento mínimo, material, prumadas) · Só os sem etiqueta · Arrumar as etiquetas ·
 *      Seta de escoamento (liga/desliga na vista) · Cota de fundo (CF, liga/desliga na vista) — as duas também em Propriedades da vista;
 *  · botão direito na prumada (tubo vertical): "Nome da prumada…" (op instPrumada, UM lote, Ctrl+Z);
 *  · aba contextual de tubos: "Nome da prumada" (js/bimfita.js, ctx-nome-prumada).
 * A etiqueta é o IDENTIFICADOR do js/bimanot.js (categorias tubo/prumada): seleciona, arrasta e apaga pelo js/bimanot2dui.js, como a de porta.
 * Tudo vai num LOTE só (BIM.editarLote): um Ctrl+Z desfaz o gesto inteiro. ⚠ Nunca mexe no estado direto.
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — daqui até o marcador de fim, todo número é DESENHO da anotação (mm de papel, tolerância de geometria, formatação de texto): nenhum valor de norma */
  function arr(a) { return Array.isArray(a) ? a : []; }
  function B() { return global.BIM || null; }
  function HE() { return global.HidEtiquetas || null; }
  function HP() { return global.HidPrumadas || null; }
  function status(t) { try { if (global.BimShell && BimShell.status) BimShell.status(t); } catch (e) {} }
  function toast(t, tipo) { try { if (global.UI && UI.toast) UI.toast(t, tipo || "info"); } catch (e) {} }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function plural(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function num(v, d) { var n = Number(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) ? n : d; }

  var U = {
    VERSAO: 1,
    _filtros: { sistemas: null, dnMin: 0, compMin: 0.6, material: false, prumadas: false },
    /* só com a prévia hidro — o mesmo critério dos outros menus do hidro */
    _ativo: function () { var P = global.BimPrevia; if (!P || typeof P.hidro !== "function") return true; try { return !!P.hidro(); } catch (e) { return true; } },
    _estado: function () { var b = B(), e = null; try { e = b && b.editarEstado ? b.editarEstado() : null; } catch (x) { e = null; } return e && e.estado ? e.estado : null; },
    _planta: function () {
      var AN = global.BimAnot, P5U = AN && AN.P5UI, d = null;
      try { d = P5U && P5U._plantaAtiva ? P5U._plantaAtiva(true) : null; } catch (e) { d = null; }
      return d;
    },
    _vista: function (d) {
      var P2 = global.Bim2D, esc0 = 50, yt = d.nivel.y + d.altura + 3;
      try { esc0 = P2.estilo(d.id).escala || 50; } catch (e1) { esc0 = 50; }
      try { if (P2.instTopo) yt = P2.instTopo(d); } catch (e2) { yt = d.nivel.y + d.altura + 3; }
      return { id: d.id, k: esc0 / 1000, yFundo: d.nivel.y - Math.max(d.abaixo || 0.8, 0.8), yCorte: d.nivel.y + d.altura, yTopo: yt, piso: d.nivel.y };
    },
    _precisaPlanta: function () { var t = "Abra uma planta (Vista › Planta baixa) com a rede hidrossanitária: a etiqueta é da vista."; status(t); toast(t, "aviso"); return false; },
    /* as caixas das etiquetas que NÃO são de tubo (porta, janela, parede…): o arrumador não cai em cima delas */
    _obstaculos: function (estado, d, vista) {
      var out = [], AN = global.BimAnot, P5 = AN && AN.P5, P5U = AN && AN.P5UI, H = HE();
      try {
        var r = P5U && P5U._res ? P5U._res() : { res: null, deps: {} }, pecas = {};
        P5.pecasNaPlanta(estado, d, r.deps).forEach(function (p) { pecas[p.id] = p; });
        arr(estado.identificadores).forEach(function (x) {
          if (!x || x.vista !== d.id || H.ehParamInst(x.param) || !pecas[x.alvo]) return;
          var tx = P5.textoDe(r.res, x.alvo, x.param), q = P5.posicao(pecas[x.alvo], vista.k, tx);
          out.push(H.caixaDe(q.x + (+x.dx || 0), q.y + (+x.dy || 0), q.ancora, tx, vista.k));
        });
      } catch (e) { /* sem obstáculos de fora: só as etiquetas de tubo */ }
      return out;
    },
    /* o gesto inteiro: etiquetar (todos | faltam | arrumar) com os filtros — UM lote */
    etiquetar: function (modo, filtros) {
      var H = HE(), b = B(); if (!H || !b) return { ok: false };
      var estado = U._estado(), d = U._planta(); if (!estado || !d) { U._precisaPlanta(); return { ok: false }; }
      var vista = U._vista(d), f = filtros || U._filtros;
      var MV = global.BimModeloVista, raiz = null; try { raiz = MV && MV.raizAnotacao ? MV.raizAnotacao(d.id) : null; } catch (eR) { raiz = null; }
      var r = H.etiquetar(estado, vista, modo, { sistemas: f.sistemas, dnMin: f.dnMin, compMin: f.compMin, material: f.material, prumadas: f.prumadas, raiz: raiz, obstaculos: U._obstaculos(estado, d, vista) });
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      var lote = { op: "lote", id: "etq" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "etiquetar-vista", pedido: ({ todos: "Etiquetar todos os tubos", faltam: "Etiquetar os tubos sem etiqueta", arrumar: "Arrumar as etiquetas dos tubos" })[modo] + " (" + r.n + ")", ops: r.ops };
      var ok = false; try { ok = !!b.editarLote(lote); } catch (e) { ok = false; }
      if (!ok) { status("Etiquetar a vista: não foi possível gravar."); return { ok: false, erro: "não gravou" }; }
      try { if (global.Bim2D && Bim2D._cache && Bim2D._cache[d.id]) Bim2D.redesenhar(d.id, false); } catch (eD) {}
      var msg = modo === "arrumar" ? plural(r.movidas, "etiqueta reposicionada", "etiquetas reposicionadas") + " de " + r.n
        : plural(r.novas, "etiqueta nova", "etiquetas novas") + " (" + r.n + " no total" + (r.movidas ? ", " + r.movidas + " em lugar livre" : "") + ")";
      status("Etiquetar a vista: " + msg + (r.sobrepostas ? ". Atenção: " + plural(r.sobrepostas, "etiqueta não achou lugar livre", "etiquetas não acharam lugar livre") : "") + ". Um Ctrl+Z desfaz.");
      r.vista = d.id;
      return r;
    },
    /* o diálogo de filtros (todos | faltam) */
    dialogo: function (modo) {
      var H = HE(), estado = U._estado(), d = U._planta(); if (!H || !estado || !d) return U._precisaPlanta();
      if (!global.UI || !UI.modal) return !!U.etiquetar(modo).ok;
      var vista = U._vista(d), al = H.alvosDaVista(estado, vista, { compMin: 0 }), presentes = [];
      al.tubos.forEach(function (p) { if (presentes.indexOf(p.sistema) < 0) presentes.push(p.sistema); });
      if (!al.tubos.length && !al.prumadas.length) { var t0 = "Esta planta não tem tubo da rede hidrossanitária na faixa de altura dela."; status(t0); toast(t0, "aviso"); return false; }
      var F = U._filtros, nomeS = function (s) { return global.BimInst && BimInst.SISTEMAS[s] ? BimInst.SISTEMAS[s].nome : s; };
      var h = '<div data-hetq="dlg"><p style="margin:0 0 8px">' + (modo === "faltam" ? "Etiqueta só os tubos desta planta que ainda não têm etiqueta; as que existem ficam onde estão." : "Etiqueta todos os tubos desta planta; as que já existem são refeitas e arrumadas.") + "</p>" +
        '<div style="margin:0 0 6px"><b>Sistemas</b><br>' + presentes.map(function (s) { return '<label style="margin-right:10px"><input type="checkbox" data-hetq-sis="' + esc(s) + '" ' + (!F.sistemas || F.sistemas.indexOf(s) >= 0 ? "checked" : "") + "> " + esc(nomeS(s)) + "</label>"; }).join("") + "</div>" +
        '<div style="margin:0 0 6px"><label>DN mínimo (mm) <input type="number" min="0" step="5" value="' + esc(F.dnMin) + '" data-hetq="dn" style="width:70px"></label> ' +
        '<label style="margin-left:12px">Comprimento mínimo (m) <input type="text" value="' + esc(String(F.compMin).replace(".", ",")) + '" data-hetq="comp" style="width:60px"></label></div>' +
        '<div><label><input type="checkbox" data-hetq="mat" ' + (F.material ? "checked" : "") + '> Mostrar o material</label> ' +
        '<label style="margin-left:12px"><input type="checkbox" data-hetq="prum" ' + (F.prumadas ? "checked" : "") + '> Etiquetar também as prumadas</label></div>' +
        '<p class="muted" style="margin:8px 0 0">O texto é o do padrão de apresentação (sistema e DN; esgoto e pluvial com a inclinação). As etiquetas se arrastam e se apagam como as de porta; o rótulo automático do tubo some enquanto ele tem etiqueta. Um Ctrl+Z desfaz.</p></div>';
      UI.modal(modo === "faltam" ? "Etiquetar os tubos sem etiqueta" : "Etiquetar todos os tubos", h, [
        { texto: "Etiquetar", classe: "primary", onClick: function () {
          var q = function (s) { return document.querySelector('[data-hetq="' + s + '"]'); }, sel = [];
          Array.prototype.forEach.call(document.querySelectorAll("[data-hetq-sis]"), function (c) { if (c.checked) sel.push(c.getAttribute("data-hetq-sis")); });
          U._filtros = { sistemas: sel.length === presentes.length ? null : sel, dnMin: Math.max(0, num(q("dn") && q("dn").value, 0)), compMin: Math.max(0, num(q("comp") && q("comp").value, 0.6)), material: !!(q("mat") && q("mat").checked), prumadas: !!(q("prum") && q("prum").checked) };
          UI.fecharModal();
          U.etiquetar(modo, U._filtros);
        } },
        { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); status("Nada foi etiquetado."); } }
      ]);
      return true;
    },
    /* V/G da vista: seta de escoamento e cota de fundo (liga/desliga) */
    alternarVista: function (que) {
      var d = U._planta(); if (!d || !global.Bim2D || !Bim2D._mudar) return U._precisaPlanta();
      var pid = que === "cf" ? "cotaFundo" : "setaEscoamento", atual = que === "cf" ? Bim2D._cotaFundoLigada(d) : Bim2D._setaLigada(d);
      Bim2D._mudar(d.id, pid, !atual);
      status((que === "cf" ? "Cota de fundo (CF) do esgoto" : "Seta de escoamento") + (!atual ? " ligada" : " desligada") + " na " + d.nome + ".");
      return true;
    },

    /* ---------------------------------------------------------------- NOME DA PRUMADA */
    _tuboDe: function (uid) { return String(uid == null ? "" : uid).replace(/^edit:/, ""); },
    prumadaDe: function (uid) {
      var estado = U._estado(), P = HP(); if (!estado || !P) return null;
      return P.nomear(estado, null, {}).de(U._tuboDe(uid));
    },
    /* grava o nome (UM lote; nome vazio = volta ao automático) */
    gravarNome: function (uid, nome) {
      var estado = U._estado(), P = HP(), b = B(); if (!estado || !P || !b) return { ok: false };
      var r = P.opNome(estado, null, U._tuboDe(uid), nome);
      if (!r.ok) { status(r.motivo); toast(r.motivo, "aviso"); return r; }
      var lote = { op: "lote", id: "prm" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "nome-prumada", pedido: "Nome da prumada " + r.prumada.codigo + (r.nome ? " → " + r.nome : ""), ops: r.ops };
      var ok = false; try { ok = r.ops.length === 1 && b.instOp ? !!b.instOp(r.ops[0]) : !!b.editarLote(lote); } catch (e) { ok = false; }
      if (!ok) { status("Nome da prumada: não foi possível gravar."); return { ok: false }; }
      try { var P2 = global.Bim2D; if (P2 && P2._cache) Object.keys(P2._cache).forEach(function (k) { if (P2.ehPlanta && P2.ehPlanta(k)) P2.redesenhar(k, false); }); } catch (eD) {}
      status("Prumada " + r.prumada.codigo + " agora é \"" + r.nome + "\" na planta, no isométrico e nas pranchas. Um Ctrl+Z desfaz.");
      return r;
    },
    nomePrumada: function (uid) {
      var sel = [], b = B(); try { sel = (b && b.selecao ? b.selecao().uids : []) || []; } catch (e) { sel = []; }
      var alvo = uid || sel.filter(function (u) { return U.prumadaDe(u); })[0], p = alvo ? U.prumadaDe(alvo) : null;
      if (!p) { var t = "Selecione uma prumada (tubo vertical com pelo menos 1 m) para dar nome."; status(t); toast(t, "aviso"); return false; }
      if (!global.UI || !UI.modal) return false;
      var h = '<div><p style="margin:0 0 8px">' + esc(HP().NOME_PREFIXO[p.prefixo] || "Prumada") + ' <b>' + esc(p.codigo) + "</b> — " + plural(p.ids.length, "trecho", "trechos") + ", " + String(Math.round(p.L * 100) / 100).replace(".", ",") + " m, DN " + esc(p.dn) + '.</p>' +
        '<label>Nome da prumada <input type="text" maxlength="60" value="' + esc(p.auto ? "" : p.nome) + '" placeholder="' + esc(p.codigo) + '" data-hetq="nome" style="width:220px"></label>' +
        '<p class="muted" style="margin:8px 0 0">Vale na planta, no isométrico, no esquema vertical e nas pranchas. Vazio volta ao nome automático (' + esc(p.codigo) + "). A rede (sistema) não muda de nome.</p></div>";
      UI.modal("Nome da prumada", h, [
        { texto: "Gravar", classe: "primary", onClick: function () { var i = document.querySelector('[data-hetq="nome"]'); UI.fecharModal(); U.gravarNome(alvo, i ? i.value : ""); } },
        { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }
      ]);
      return true;
    },

    /* ---------------------------------------------------------------- BOTÃO DIREITO */
    itensMenu: function (o) {
      o = o || {}; if (!o.uid || !U._ativo() || !HP()) return [];
      var p = null; try { p = U.prumadaDe(o.uid); } catch (e) { p = null; }
      if (!p) return [];
      var uid = o.uid;
      return [{ id: "hid-nome-prumada", rotulo: "Nome da prumada… (" + p.nome + ")", fn: function () { U.nomePrumada(uid); } }];
    },

    /* ---------------------------------------------------------------- FITA */
    registrar: function (reg, G) {
      var R = global.BimRibbon; if (!R || !reg || !R.acrescentar) return false;
      R.acrescentar("instalacoes", "Instalações", "Anotar", [
        { id: "hid-etq-todos", rotulo: "Etiquetar\ntodos os tubos", icone: "nota", grande: true, dica: "Etiqueta TODOS os tubos da planta aberta (sistema + DN; esgoto e pluvial com a inclinação), cada uma num lugar livre, sem cair em cima de outra etiqueta ou texto. Filtros: sistema, DN mínimo, comprimento mínimo. As etiquetas se arrastam e se apagam como as de porta; o rótulo automático do tubo some enquanto ele tem etiqueta. Um Ctrl+Z desfaz tudo." },
        { id: "hid-etq-faltam", rotulo: "Só os sem\netiqueta", icone: "lista", grande: true, dica: "Etiqueta só os tubos da planta que ainda não têm etiqueta. As que já existem (e as que você arrastou) ficam onde estão." },
        { id: "hid-etq-arrumar", rotulo: "Arrumar as\netiquetas", icone: "grade", grande: true, dica: "Reposiciona as etiquetas de tubo da planta para não se sobreporem: testa o tubo todo, dos dois lados, e foge de outras etiquetas e textos. Não troca o conteúdo." },
        { id: "hid-etq-seta", rotulo: "Seta de\nescoamento", icone: "seta", grande: true, dica: "Liga/desliga a seta de escoamento (esgoto e pluvial, a favor do escoamento) na planta aberta — a mesma das pranchas. Também em Propriedades da vista." },
        { id: "hid-etq-cf", rotulo: "Cota de\nfundo (CF)", icone: "regua", grande: true, dica: "Liga/desliga a cota de fundo do tubo (CF -0,45, relativa ao piso do nível) nas pontas do esgoto e do pluvial deitados da planta aberta. Também em Propriedades da vista." }
      ]);
      reg["hid-etq-todos"] = function () { return U.dialogo("todos"); };
      reg["hid-etq-faltam"] = function () { return U.dialogo("faltam"); };
      reg["hid-etq-arrumar"] = function () { return !!U.etiquetar("arrumar").ok || true; };
      reg["hid-etq-seta"] = function () { return U.alternarVista("seta"); };
      reg["hid-etq-cf"] = function () { return U.alternarVista("cf"); };
      reg["ctx-nome-prumada"] = function () { return U.nomePrumada() || true; };
      return true;
    },
    /* ⚠ o grupo hidro carrega DEPOIS da casca do BIM ter montado a fita (o mesmo caso do js/hidkitui.js): inscrito só na raiz de anotação, o registro já
       tinha passado e os cinco botões de etiqueta não existiam na fita — só apareciam para quem saía do BIM e entrava de novo (achado em 25/12/2026) */
    _registrarTarde: function () {
      try {
        var R = global.BimRibbon, Cm = global.BimCmd; if (!R || !Cm || !R.aba || !R.aba("instalacoes") || (R.comando && R.comando("hid-etq-todos"))) return false;
        var reg = {}; U.registrar(reg, global.Gestao); Cm.registrar(reg);
        var Sh = global.BimShell; if (Sh && Sh.pintarFita && Sh._raiz) Sh.pintarFita();
        return true;
      } catch (e) { return false; }
    }
  };

  /* hid:geometria-fim */
  /* entra na raiz de anotação (js/bimanot.js): a fita e o registro dos botões vêm junto dos outros comandos de Anotar */
  try {
    if (global.BimAnot && BimAnot.parte) BimAnot.parte({ nome: "hid-etiquetas", ativo: function () { return false; }, fita: function (reg, G) { return U.registrar(reg, G); } });
  } catch (e0) {}
  global.HidEtiquetasUI = U;
  if (global.document && global.setTimeout) global.setTimeout(function () { U._registrarTarde(); }, 0);
  if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
