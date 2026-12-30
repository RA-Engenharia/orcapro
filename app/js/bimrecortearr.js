/* =====================================================================
 * bimrecortearr.js — ARRASTAR A BORDA DO RECORTE da vista (planta, corte,
 * elevação) e os três botões da fita, aba Vista: Mostrar ocultos, Recortar
 * a vista e Mostrar a região de recorte.
 *
 * Por que existe (pedido 263): o recorte já existia na barra da vista e a
 * região aparecia tracejada, mas não se arrastava — para ajustar era preciso
 * desenhar a região de novo ou digitar X0/Y0/X1/Y1. Aqui só se arrasta e
 * chama o que já existe: o recorte é do js/bimmodelovista.js (uma op de
 * vista por arraste = um Ctrl+Z) e os ocultos são do js/bimselinst.js.
 *
 * Teste: node tools/test-bimrecortearr.js
 * ===================================================================== */
(function (global) {
  "use strict";

  var MIN = 0.2;          /* m: recorte menor que isso some da vista e não há mais borda onde pegar */
  var PEGA_PX = 8;        /* px: distância da borda que ainda pega */

  function num(v, d) { var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { return Math.round(v * 10000) / 10000; }

  /* ---------- motor puro ---------- */
  function normal(rc) {
    var x0 = num(rc && rc.x0, 0), x1 = num(rc && rc.x1, 0), y0 = num(rc && rc.y0, 0), y1 = num(rc && rc.y1, 0);
    return { x0: Math.min(x0, x1), y0: Math.min(y0, y1), x1: Math.max(x0, x1), y1: Math.max(y0, y1) };
  }
  /* o que há de borda perto do ponto: { x: "x0"|"x1"|null, y: "y0"|"y1"|null } ou null */
  function alca(rc, p, tol) {
    var r = normal(rc), x = p[0], y = p[1], a = { x: null, y: null };
    if (!(r.x1 - r.x0 > 0) || !(r.y1 - r.y0 > 0)) return null;
    if (y >= r.y0 - tol && y <= r.y1 + tol) {
      var e = Math.abs(x - r.x0), d = Math.abs(x - r.x1);
      if (Math.min(e, d) <= tol) a.x = e <= d ? "x0" : "x1";
    }
    if (x >= r.x0 - tol && x <= r.x1 + tol) {
      var c = Math.abs(y - r.y0), b = Math.abs(y - r.y1);
      if (Math.min(c, b) <= tol) a.y = c <= b ? "y0" : "y1";
    }
    return a.x || a.y ? a : null;
  }
  /* a região com a borda levada ao ponto; a oposta fica e a largura nunca passa abaixo do mínimo */
  function arrastar(rc, a, p, min) {
    var r = normal(rc), m = num(min, MIN);
    if (a.x === "x0") r.x0 = r4(Math.min(p[0], r.x1 - m));
    if (a.x === "x1") r.x1 = r4(Math.max(p[0], r.x0 + m));
    if (a.y === "y0") r.y0 = r4(Math.min(p[1], r.y1 - m));
    if (a.y === "y1") r.y1 = r4(Math.max(p[1], r.y0 + m));
    return r;
  }
  function cursor(a) {
    if (!a) return "";
    if (a.x && a.y) return (a.x === "x0") === (a.y === "y0") ? "nwse-resize" : "nesw-resize";
    return a.x ? "ew-resize" : "ns-resize";
  }

  /* ---------- fiação ---------- */
  var arr = null;         /* { id, a, rc, base, el, rect } */
  var sobre = null;       /* elemento com o cursor de borda */

  function M() { return global.BimModeloVista; }
  function P2() { return global.Bim2D; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }
  function ferramentaArmada() {
    try { if (global.BimPlantaModelar && global.BimPlantaModelar.ferramenta && global.BimPlantaModelar.ferramenta()) return true; } catch (e) {}
    try { if (global.BimAnot2DUI && global.BimAnot2DUI._f) return true; } catch (e2) {}
    try { if (P2() && P2()._pick) return true; } catch (e3) {}
    return false;
  }
  /* o recorte EFETIVO da vista (com o modelo de vista), sem criar objeto de vista só por passar o mouse */
  function efetivo(id) {
    var mv = M(); if (!mv || !mv.efetivo) return null;
    var est = mv.estado(), v = est.vistas[id];
    return v ? mv.efetivo(v, est) : null;
  }
  function arrastavel(id) {
    var ef = efetivo(id); if (!ef || !ef.recorte) return null;
    if (!ef.recorte.ativo || !ef.recorte.visivel || (ef.travados || {}).recorte) return null;
    return ef.recorte;
  }
  function escala(id) {
    var c = P2() && P2()._cache ? P2()._cache[id] : null, m = c && c.svg && c.svg.getScreenCTM ? c.svg.getScreenCTM() : null;
    return m && m.a ? Math.abs(m.a) : 0;
  }
  function alcaEm(id, pt) {
    var rc = pt ? arrastavel(id) : null; if (!rc) return null;
    var s = escala(id); if (!s) return null;
    var a = alca(rc, pt, PEGA_PX / s);
    return a ? { a: a, rc: normal(rc) } : null;
  }
  function retangulo(id) {
    var c = P2() && P2()._cache ? P2()._cache[id] : null;
    return c && c.svg ? c.svg.querySelector("rect.d2-p6-recorte") : null;
  }
  function pintar(rect, r) {
    if (!rect) return;
    rect.setAttribute("x", r.x0); rect.setAttribute("y", r.y0); rect.setAttribute("width", r4(r.x1 - r.x0)); rect.setAttribute("height", r4(r.y1 - r.y0));
  }
  function tecla(e) {
    if (!arr || e.key !== "Escape") return;
    e.preventDefault(); e.stopImmediatePropagation();
    pintar(arr.rect, arr.base); soltar(); status("Recorte sem mudança.");
  }
  function soltar() {
    arr = null;
    try { global.removeEventListener("keydown", tecla, true); } catch (e) {}
  }

  function down(id, ev, pt) {
    if (!ev || ev.button !== 0 || ferramentaArmada()) return false;
    var h = alcaEm(id, pt); if (!h) return false;
    arr = { id: id, a: h.a, base: h.rc, rc: h.rc, rect: retangulo(id), moveu: false };
    try { global.addEventListener("keydown", tecla, true); } catch (e) {}
    status("Arrastando a borda do recorte: solte para aplicar, Esc cancela.");
    return true;
  }
  /* true = o movimento é do recorte (arrastando) */
  function move(id, ev, pt, el) {
    if (arr && arr.id === id) {
      if (pt) { arr.rc = arrastar(arr.base, arr.a, pt, MIN); arr.moveu = true; pintar(arr.rect, arr.rc); }
      return true;
    }
    if (el && !(ev && ev.buttons)) {
      var h = ferramentaArmada() ? null : alcaEm(id, pt), c = h ? cursor(h.a) : "";
      if (c) { el.style.cursor = c; var f = el.querySelector("svg"); if (f) f.style.cursor = c; sobre = el; }
      else if (sobre === el) { el.style.cursor = ""; var g = el.querySelector("svg"); if (g) g.style.cursor = ""; sobre = null; }
    }
    return false;
  }
  function up(id, ev, cancelado) {
    if (!arr || arr.id !== id) return false;
    var a = arr; soltar();
    if (cancelado || !a.moveu) { pintar(a.rect, a.base); return true; }
    aplicar(id, a.rc);
    return true;
  }
  /* uma op de vista (o Ctrl+Z volta) e o desenho extraído de novo com o recorte novo */
  function aplicar(id, r) {
    var mv = M(), p2 = P2(); if (!mv || !p2) return false;
    var d = p2.def(id);
    var ret = mv.mutar("Recorte da vista", [{ a: "vistas", k: id }], function () {
      var v = mv.vistaObj(id, d); if (!v) return false;
      v.recorte = { ativo: true, visivel: true, x0: r.x0, y0: r.y0, x1: r.x1, y1: r.y1 };
    });
    if (ret === false) return false;
    mv._redesenhar(id, true);
    try { if (mv._repintarProps) mv._repintarProps(); } catch (e) {}
    status("Recorte ajustado: " + (r.x1 - r.x0).toFixed(2).replace(".", ",") + " × " + (r.y1 - r.y0).toFixed(2).replace(".", ",") + " m. Ctrl+Z volta.");
    return true;
  }

  /* ---------- os botões da fita ---------- */
  function vistaAtiva() { try { return global.Gestao._bimVxEst().ativa; } catch (e) { return null; } }
  function eh2d(id) { return !!(id && P2() && P2().ehVista2d && P2().ehVista2d(id) && !/^d2t-/.test(id)); }
  function acender(cmd, on) {
    var R = global.BimRibbon; if (!R || !R.comando || !R.comando(cmd) || R.ativo(cmd) === !!on) return false;
    R.setAtivo(cmd, !!on); return true;
  }
  /* a fita segue a vista da frente (chamado pelas barras da vista, que já repintam a cada mudança) */
  function sincronizar() {
    var id = vistaAtiva(), ef = null, mudou = false, S = global.BimSelInst;
    if (eh2d(id)) { try { ef = efetivo(id); } catch (e) {} }
    var rc = (ef && ef.recorte) || {};
    mudou = acender("vista-recortar", !!rc.ativo) || mudou;
    mudou = acender("vista-regiao", !!(rc.ativo && rc.visivel)) || mudou;
    mudou = acender("vista-ocultos", !!(S && S.revelando && S.revelando())) || mudou;
    if (mudou && global.BimShell && global.BimShell.pintarFita) { try { global.BimShell.pintarFita(); } catch (e2) {} }
    return mudou;
  }
  function recortar(so) {
    var id = vistaAtiva();
    if (!eh2d(id)) { status("Recorte da vista: deixe uma planta, um corte ou uma elevação na frente (no 3D use a Caixa de corte)."); return false; }
    var mv = M(), d = P2().def(id), v = mv && mv.vistaObj(id, d);
    if (!v) { status("Esta vista não aceita recorte."); return false; }
    var ef = mv.efetivo(v, mv.estado());
    if ((ef.travados || {}).recorte) { status("O recorte desta vista é do modelo de vista: tire o modelo para mudar só nela."); return false; }
    /* ⚠ lido ANTES de mudar: o efetivo devolve o próprio objeto da vista, que o mudar altera */
    var ativo = !!(ef.recorte && ef.recorte.ativo), visivel = !!(ef.recorte && ef.recorte.visivel);
    if (so === "regiao") {
      if (!ativo) { status("Ligue o recorte primeiro (Recortar a vista)."); return false; }
      mv.mudar(id, "p6:rec:visivel", !visivel);
      status(visivel ? "Região de recorte escondida." : "Região de recorte à vista: arraste a borda ou um canto.");
    } else {
      mv.mudar(id, "p6:rec:ativo", !ativo);
      /* ligou: a região vem junto, senão não há borda para arrastar */
      if (!ativo && !visivel) mv.mudar(id, "p6:rec:visivel", true);
      status(ativo ? "Recorte desligado: a vista mostra tudo." : "Recorte ligado: arraste a borda ou um canto da região tracejada.");
    }
    try { if (global.BimVistasUI && global.BimVistasUI.aoMudar) global.BimVistasUI.aoMudar(); } catch (e) {}
    sincronizar();
    return true;
  }
  function revelar() {
    var S = global.BimSelInst; if (!S || !S.revelar) { status("O editor 3D não está aberto."); return false; }
    S.revelar();
    try { if (global.BimVistasUI && global.BimVistasUI.atualizar) global.BimVistasUI.atualizar(); } catch (e) {}
    sincronizar();
    return true;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("vista", "Vista", "Gráficos da vista", [
      { id: "vista-ocultos", rotulo: "Mostrar\nocultos", icone: "olho", tipo: "alterna", dica: "Mostra em magenta o que foi ocultado ou isolado temporariamente, para escolher o que reexibir." },
      { id: "vista-recortar", rotulo: "Recortar\na vista", icone: "recorte", tipo: "alterna", dica: "Liga o recorte da vista 2D. A região tracejada se arrasta pelas bordas e cantos." },
      { id: "vista-regiao", rotulo: "Região de\nrecorte", icone: "caixaSel", tipo: "alterna", dica: "Mostra ou esconde a borda do recorte (o desenho continua recortado)." }
    ]);
    reg["vista-ocultos"] = revelar;
    reg["vista-recortar"] = function () { return recortar("ativo"); };
    reg["vista-regiao"] = function () { return recortar("regiao"); };
    return true;
  }

  var BimRecorteArr = { MIN: MIN, normal: normal, alca: alca, arrastar: arrastar, cursor: cursor, down: down, move: move, up: up, aplicar: aplicar,
    registrar: registrar, sincronizar: sincronizar, _arrastando: function () { return !!arr; } };
  global.BimRecorteArr = BimRecorteArr;
  if (typeof module !== "undefined" && module.exports) module.exports = BimRecorteArr;
})(typeof window !== "undefined" ? window : globalThis);
