/* =====================================================================
 * bimzoomjanelaui.js — ZOOM POR JANELA (ZR) e ZOOM ANTERIOR (ZP): a tela.
 *
 * As contas estão no js/bimzoomjanela.js. Vale na vista que está na frente:
 * planta, corte, elevação, folha e 3D.
 *
 * A janela é desenhada numa lâmina por cima da vista, e não dentro dela: a
 * ferramenta que estiver armada (parede, cota...) continua armada com os
 * pontos já clicados, e nada do que o mouse faz aqui chega ao desenho.
 * Uma janela por vez: depois de ampliar, o comando termina.
 * ===================================================================== */
(function (global) {
  "use strict";

  var ID = "zoom-janela", ID_ANT = "zoom-anterior";
  var armado = null;          /* { v, lamina, caixa, p1, arrastou } */
  var hist = null, relogio = 0, G = null, ligado = false;

  function Z() { return global.BimZoomJanela; }
  function R() { return global.BimRibbon; }
  function B() { return global.BIM; }
  function D2() { return global.Bim2D; }
  function F() { return global.BimFolhaUI; }
  function doc() { return global.document; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function H() { return hist || (hist = Z().historico()); }

  function caixaDe(el) { var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null; return r && r.width > 40 && r.height > 40 ? r : null; }

  /* a vista na frente: { tipo: "2d"|"folha"|"3d", id, el } */
  function vista() {
    var id = "3d";
    try { id = (G && G._bimVxEst ? G._bimVxEst().ativa : "3d") || "3d"; } catch (e) {}
    var f = F(), d = D2(), b = B();
    if (f && f._telas && f._telas[id] && caixaDe(f._telas[id].el)) return { tipo: "folha", id: id, el: f._telas[id].el };
    if (d && d._cache && d._cache[id] && caixaDe(d._cache[id].svg)) return { tipo: "2d", id: id, el: d._cache[id].svg };
    var el = b && b.elemento3d ? b.elemento3d(id) : null;
    return el && caixaDe(el) ? { tipo: "3d", id: id, el: el } : null;
  }

  /* o zoom suave da roda (js/bimzoomsuave.js) entra aos poucos: num computador carregado ele ainda está andando quando o
     botão é apertado, e o que faltava caía POR CIMA da vista reposta (o "anterior" ampliava mais) */
  function animador(v) {
    var o = v.tipo === "2d" ? D2()._cache[v.id] : (v.tipo === "folha" ? F()._telas[v.id] : null);
    return o && o._zs ? o._zs : null;
  }
  function assentar(v) { var z = animador(v); if (z && z.concluir) { try { z.concluir(); } catch (e) {} } }
  function andando(v) {
    var z = animador(v); return !!(z && z.ativo && z.ativo());
    /* o 3D não entra aqui: parado ele não redesenha, e um voo de câmera pela metade ficaria "andando" para sempre — a
       espera para assentar do histórico já basta */
  }

  function ler(v) {
    try {
      if (v.tipo === "2d") { var c = D2()._cache[v.id]; if (!c || !c.vb) { var vb = v.el.viewBox && v.el.viewBox.baseVal; return vb && vb.width ? { x: vb.x, y: vb.y, w: vb.width, h: vb.height } : null; } return { x: c.vb.x, y: c.vb.y, w: c.vb.w, h: c.vb.h }; }
      if (v.tipo === "folha") { var t = F()._telas[v.id]; return t ? { z: t.zoom || 0, l: Math.round(t.el.scrollLeft), t: Math.round(t.el.scrollTop) } : null; }
      var cam = B().camera3d(v.id); return cam ? { pos: cam.pos, alvo: cam.alvo, _near: cam.near } : null;
    } catch (e) { return null; }
  }
  function por(v, e) {
    if (v.tipo === "2d") { D2()._aplicarVb(v.id, e); return true; }
    if (v.tipo === "folha") {
      var f = F(), t = f._telas[v.id]; if (!t) return false;
      t.zoom = e.z || null; f._ajustar(v.id); t.el.scrollLeft = e.l; t.el.scrollTop = e.t; return true;
    }
    return !!B().camera3dPor(v.id, { pos: e.pos, alvo: e.alvo, near: e._near });
  }

  /* a janela (px da tela) vira o enquadramento novo; devolve false se não deu */
  function ampliar(v, r) {
    assentar(v);
    var antes = ler(v); if (!antes) return false;
    var cx = caixaDe(v.el); if (!cx) return false;
    if (v.tipo === "2d") {
      var d = D2(), a = d._ptSvg(v.id, { clientX: r.x, clientY: r.y }), b = d._ptSvg(v.id, { clientX: r.x + r.w, clientY: r.y + r.h });
      var vb = a && b ? Z().vbDaJanela({ x: a[0], y: a[1] }, { x: b[0], y: b[1] }, cx.width / cx.height) : null;
      if (!vb) return false;
      d._aplicarVb(v.id, vb);
    } else if (v.tipo === "folha") {
      var f = F(), t = f._telas[v.id];
      var mx = r.x + r.w / 2, my = r.y + r.h / 2;
      f.zoomTela(v.id, Z().fatorFolha(r, { w: cx.width, h: cx.height }), mx, my);
      /* o meio da janela vai para o meio do quadro */
      v.el.scrollLeft += mx - (cx.left + cx.width / 2); v.el.scrollTop += my - (cx.top + cx.height / 2);
    } else {
      var cam = B().camera3d(v.id);
      if (!cam) return false;
      if (cam.travada) { status("A vista está travada (cadeado): destrave para ampliar."); return null; }
      var prof = B().profundidade3d ? B().profundidade3d(v.id, r.x + r.w / 2, r.y + r.h / 2) : null;
      var n = Z().camera3d(cam, { w: cx.width, h: cx.height }, { x: r.x - cx.left, y: r.y - cx.top, w: r.w, h: r.h }, prof);
      if (!n || !B().camera3dPor(v.id, { pos: n.pos, alvo: n.alvo, near: Math.min(cam.near, Math.max(0.01, n.dist * 0.2)) })) return false;
    }
    var depois = ler(v); if (depois) H().registrar(v.id, antes, depois);
    return true;
  }

  function marcar(on) { var r = R(); if (!r) return; try { r.setAtivo(ID, on); if (global.BimShell && global.BimShell.pintarFita) global.BimShell.pintarFita(); } catch (e) {} }

  function cancelar(msg) {
    if (!armado) return false;
    var a = armado; armado = null;
    if (a.lamina && a.lamina.parentNode) a.lamina.parentNode.removeChild(a.lamina);
    doc().removeEventListener("keydown", tecla, true);
    doc().removeEventListener("pointerdown", fora, true);
    marcar(false);
    if (msg !== null) status(msg || "Zoom por janela cancelado.");
    return true;
  }
  function tecla(e) {
    if (!armado || e.key !== "Escape") return;
    /* só o zoom termina: a ferramenta armada por baixo não perde o que já tinha */
    e.preventDefault(); e.stopImmediatePropagation(); cancelar();
  }
  function fora(e) {
    if (!armado || e.target === armado.lamina || armado.lamina.contains(e.target)) return;
    var bt = e.target && e.target.closest ? e.target.closest("[data-rv-cmd=\"" + ID + "\"]") : null;
    if (!bt) cancelar(null);
  }
  function pintar(a, p) {
    var r = Z().retangulo(a.p1, p), base = a.lamina.getBoundingClientRect(), s = a.caixa.style;
    s.display = "block"; s.left = (r.x - base.left) + "px"; s.top = (r.y - base.top) + "px"; s.width = r.w + "px"; s.height = r.h + "px";
  }
  function concluir(p2) {
    var a = armado, r = Z().retangulo(a.p1, p2);
    if (!Z().janelaValida(r)) return;
    var v = a.v, ok;
    cancelar(null);
    ok = ampliar(v, r);
    if (ok) status("Ampliado. ZP volta ao zoom anterior.");
    else if (ok === false) status("Não consegui ampliar esta vista.");
  }

  function iniciar() {
    var d = doc(); if (!d) return false;
    if (armado) { cancelar(); return true; }
    var v = vista();
    if (!v) { status("Zoom por janela: deixe na frente uma planta, um corte, uma folha ou o 3D."); return false; }
    var cx = caixaDe(v.el);
    var lamina = d.createElement("div"); lamina.id = "bim-zoom-janela";
    lamina.style.cssText = "position:fixed;z-index:99990;cursor:crosshair;touch-action:none;left:" + cx.left + "px;top:" + cx.top + "px;width:" + cx.width + "px;height:" + cx.height + "px";
    var caixa = d.createElement("div");
    caixa.style.cssText = "position:absolute;display:none;pointer-events:none;border:1.5px dashed #1f6fb2;background:rgba(31,111,178,.10)";
    lamina.appendChild(caixa); d.body.appendChild(lamina);
    armado = { v: v, lamina: lamina, caixa: caixa, p1: null };
    lamina.addEventListener("pointerdown", function (e) {
      e.preventDefault(); e.stopPropagation();
      if (e.button === 2) { cancelar(); return; }
      if (e.button !== 0 || !armado) return;
      var p = { x: e.clientX, y: e.clientY };
      if (!armado.p1) { armado.p1 = p; armado.novo = true; try { lamina.setPointerCapture(e.pointerId); } catch (x) {} status("Zoom por janela: arraste até o canto oposto, ou solte e clique nele. Esc cancela."); }
      else concluir(p);
    });
    lamina.addEventListener("pointermove", function (e) { if (armado && armado.p1) pintar(armado, { x: e.clientX, y: e.clientY }); });
    lamina.addEventListener("pointerup", function (e) {
      if (!armado || !armado.p1 || !armado.novo) return;
      armado.novo = false;
      concluir({ x: e.clientX, y: e.clientY });   /* janela pequena demais = foi um clique: espera o segundo canto */
    });
    lamina.addEventListener("contextmenu", function (e) { e.preventDefault(); cancelar(); });
    lamina.addEventListener("wheel", function (e) { e.preventDefault(); e.stopPropagation(); }, { passive: false });
    d.addEventListener("keydown", tecla, true);
    d.addEventListener("pointerdown", fora, true);
    marcar(true);
    status("Zoom por janela: arraste (ou clique dois cantos) sobre a área a ampliar. Esc cancela.");
    return true;
  }

  function anterior() {
    var v = vista();
    if (!v) { status("Zoom anterior: deixe na frente uma planta, um corte, uma folha ou o 3D."); return false; }
    assentar(v);
    var atual = ler(v), alvo = H().anterior(v.id, atual);
    if (!alvo) { status("Não há zoom anterior nesta vista."); return false; }
    if (!por(v, alvo)) { status("Não consegui voltar o zoom desta vista."); return false; }
    status("Zoom anterior.");
    return true;
  }

  /* amostra o enquadramento da vista na frente (ver historico() no motor) */
  function amostrar() {
    if (armado) { var a = vista(); if (!a || a.id !== armado.v.id) cancelar(null); return; }
    var v = vista(); if (!v || andando(v)) return;   /* no meio do movimento não há enquadramento para guardar */
    var e = ler(v); if (e) H().amostrar(v.id, e, Date.now());
  }

  function registrar(reg, Gest) {
    var r = R(); G = Gest || G;
    if (!r || !reg || !Z()) return false;
    r.acrescentar("exibir", "Exibir", "Navegar", [
      { id: "zoom-janela", rotulo: "Zoom por\njanela", icone: "lupa", tipo: "alterna", dica: "Amplia a área que você arrastar, na planta, no corte, na folha ou no 3D (ZR)." },
      { id: "zoom-anterior", rotulo: "Zoom\nanterior", icone: "lupa", dica: "Volta ao enquadramento de antes, na vista que está na frente (ZP)." }
    ]);
    reg[ID] = function () { iniciar(); return true; };
    reg[ID_ANT] = function () { anterior(); return true; };
    if (!ligado && global.setInterval && doc()) { ligado = true; relogio = global.setInterval(amostrar, 250); }
    return true;
  }

  var BimZoomJanelaUI = {
    registrar: registrar, iniciar: iniciar, anterior: anterior, cancelar: cancelar,
    /* gancho de teste */
    _estado: function () { var v = vista(); return { armado: !!armado, p1: !!(armado && armado.p1), vista: v ? { tipo: v.tipo, id: v.id } : null, enquadramento: v ? ler(v) : null, passos: v ? H().passos(v.id) : 0, relogio: relogio }; }
  };
  global.BimZoomJanelaUI = BimZoomJanelaUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimZoomJanelaUI;
})(typeof window !== "undefined" ? window : globalThis);
