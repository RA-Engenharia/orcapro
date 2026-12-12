/* =====================================================================
 * bimalinhar3dui.js — ALINHAR (AL) E AS SETAS DO TOPO/BASE DA PAREDE NO 3D
 * (12/12/2026). A conta é a do corte (js/bimcortealinhar.js: plano, arraste,
 * arestas3d, pegar3d, yNaVertical); a gravação é a do corte
 * (BimCorteAlinharUI._gravar: vínculos + UM lote = um Ctrl+Z).
 *
 * Pedido do Rogério: o mesmo do corte, no 3D — "clico na parede que eu quero
 * primeiro como referência, depois clico na outra que vai subir ou baixar; e
 * clicar na parede e subir ou descer o topo ou a parte de baixo pelo mouse".
 *
 * 1. AL no 3D: com o Alinhar armado, o cursor perto (10 px) de uma ARESTA
 *    HORIZONTAL do topo ou da base de parede, pilar, laje ou viga acende o
 *    contorno daquela face; o 1º clique pega a cota (a referência mora no
 *    Alinhar de sempre, js/bimprecisaoui.js — a mesma do corte: dá para pegar
 *    a referência num e alinhar no outro); o 2º clique na aresta do topo ou da
 *    base de uma PAREDE leva essa face até a cota. Longe de aresta horizontal
 *    (o meio da face, a quina vertical) o clique é o Alinhar de sempre (em
 *    planta, js/bimprecisao.js opAlinhar). Câmera olhando de cima (topo e base
 *    caem na mesma linha da tela): só o Alinhar de sempre.
 * 2. As SETAS: parede selecionada sozinha (sem ferramenta) ganha uma seta no
 *    meio do topo e outra no meio da base (botões da camada `.bp-camada`, como
 *    as alças de esticar). Arrastar: a cota sai do ponto da VERTICAL da seta
 *    mais perto do raio do mouse; agarra nas arestas das outras peças e nos
 *    níveis (10 px na tela), senão vai no passo (1 cm, ou o da grade); cota
 *    temporária (altura e o quanto andou) e o contorno fantasma da face nova.
 *    Esc cancela; soltar grava UM lote.
 * Quem chama: js/bimprecisaoui.js (mover/clique do 3D, montarTemporarias,
 * posicionar, Esc). Sem este arquivo, o 3D fica como estava.
 * ===================================================================== */
(function (global) {
  "use strict";

  var TOL_PX = 10, COR = 0x1e88e5;
  function CA() { return global.BimCorteAlinhar || null; }
  function CAU() { return global.BimCorteAlinharUI || null; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); } catch (e) {} }

  /* ctx = { THREE, S, scene, camera(), canvas, camada, estado(), hint(t), ferramenta(), passo(), ref(), refVertical(ref), feito(msg), fechou(), tela(p, y), ativo() } */
  function montar(ctx) {
    var THREE = ctx.THREE, grp = new THREE.Group(); grp.name = "alinhar-3d"; grp.renderOrder = 999; ctx.scene.add(grp);
    var matHover = new THREE.LineBasicMaterial({ color: COR, depthTest: false, transparent: true, opacity: 1 });
    var matRef = new THREE.LineDashedMaterial({ color: COR, depthTest: false, dashSize: 0.18, gapSize: 0.1, transparent: true, opacity: 0.95 });
    var matFant = new THREE.LineBasicMaterial({ color: 0x3fb5e5, depthTest: false, transparent: true, opacity: 0.95 });
    var st = { hover: null, ref: null, setas: [], arr: null, vis: null, visT: 0, visEst: null, cota: null };

    /* ------------------------------------------------ a câmera e a cena */
    function cam() { return ctx.camera(); }
    function rect() { return ctx.canvas.getBoundingClientRect(); }
    /* mundo → px do cliente, com a distância à câmera (a aresta escondida atrás da peça da frente sai) */
    function proj(x, y, z) {
      var c = cam(), v = new THREE.Vector3(x, y, z), d = v.distanceTo(c.position); v.project(c);
      var r = rect();
      return { x: r.left + (v.x + 1) / 2 * r.width, y: r.top + (1 - v.y) / 2 * r.height, d: d, atras: v.z > 1 };
    }
    function raio(e) {
      var r = rect(), rc = new THREE.Raycaster();
      rc.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1), cam());
      return { origem: [rc.ray.origin.x, rc.ray.origin.y, rc.ray.origin.z], direcao: [rc.ray.direction.x, rc.ray.direction.y, rc.ray.direction.z] };
    }
    /* olhando de cima (ou de baixo): o topo e a base caem na mesma linha — o AL vertical não se aplica */
    function deCima(e) { var d = raio(e).direcao; return Math.abs(d[1]) > 0.94; }
    /* as peças do editor que a cena mostra (V/G, isolar, ocultar: o que não aparece não é referência) */
    function visiveis() {
      var agora = Date.now(), est = ctx.estado();
      if (st.vis && st.visEst === est && agora - st.visT < 600) return st.vis;
      var S = ctx.S, mo = S && S.modelos ? S.modelos.filter(function (m) { return m && m.mid === "edit"; })[0] : null, mapa = {};
      if (!mo || !mo.grupo) return null;
      function vivo(o) { for (var x = o; x; x = x.parent) if (x.visible === false) return false; return true; }
      mo.grupo.traverse(function (o) { if (o.isMesh && o.userData && o.userData.expressID != null && vivo(o)) mapa[String(o.userData.expressID)] = 1; });
      st.vis = mapa; st.visT = agora; st.visEst = est;
      return mapa;
    }
    function arestas() { var M = CA(); return M ? M.arestas3d(ctx.estado(), { visiveis: visiveis() }) : []; }
    function idDoHit(hit) { var m = hit && hit.object; return m && m.userData && m.userData.mid === "edit" && m.userData.expressID != null ? String(m.userData.expressID) : null; }
    /* a aresta horizontal sob o cursor → { linha, px, p } | null */
    function pegar(e, hit, o) {
      var M = CA(); if (!M || !e || !fin(e.clientX) || deCima(e)) return null;
      o = o || {};
      return M.pegar3d(arestas(), proj, e.clientX, e.clientY, TOL_PX, { soParede: o.soParede, excluir: o.excluir, preferir: idDoHit(hit), distHit: hit && fin(hit.distance) ? hit.distance : undefined });
    }
    function niveis() {
      try { var P2 = global.Bim2D; return (P2 && P2.niveis ? P2.niveis() : []).filter(function (n) { return n && fin(+n.y); }).map(function (n) { return { id: "nivel:" + n.id, tipo: "nivel", face: "nivel", y: +n.y, nome: n.nome || "" }; }); } catch (e) { return []; }
    }

    /* ------------------------------------------------ o desenho por cima */
    function limparGrp() { grp.children.slice().forEach(function (o) { grp.remove(o); if (o.geometry) o.geometry.dispose(); }); }
    function contorno(id, y, mat) {
      var M = CA(), c = (ctx.estado().caixas || []).filter(function (x) { return String(x.id) === String(id); })[0], cp = M && c ? M.cantosPlanta(c) : null;
      if (!cp) return;
      var pts = [];
      for (var i = 0; i < cp.length; i++) { var a = cp[i], b = cp[(i + 1) % cp.length]; pts.push(new THREE.Vector3(a.x, y, a.z), new THREE.Vector3(b.x, y, b.z)); }
      var ls = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), mat);
      if (mat.isLineDashedMaterial) ls.computeLineDistances();
      ls.renderOrder = 999; ls.frustumCulled = false; ls.raycast = function () {};
      grp.add(ls);
    }
    function linha3(a, b, mat) {
      var ls = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(a[0], a[1], a[2]), new THREE.Vector3(b[0], b[1], b[2])]), mat);
      ls.renderOrder = 999; ls.frustumCulled = false; ls.raycast = function () {}; grp.add(ls);
    }
    function alArmado() { return ctx.ativo() && ctx.ferramenta() === "alinhar" && (ctx.passo() === "linhaRef" || ctx.passo() === "linhaAlvo"); }
    function desenhar() {
      limparGrp();
      if (alArmado()) {
        var r = ctx.ref();
        if (r && r.corte && r.tres && r.id != null && ctx.passo() === "linhaAlvo") contorno(r.id, r.y, matRef);
        if (st.hover) [0, 0.012, -0.012].forEach(function (dy) { contorno(st.hover.id, st.hover.y + dy, matHover); });   /* traço mais grosso (a linha do WebGL é de 1 px) */
      } else st.hover = null;
      var a = st.arr;
      if (a) {
        contorno(a.wid, a.y, matFant);
        if (a.linha && a.linha.tipo !== "nivel") contorno(a.linha.id, a.linha.y, matRef);
        /* a COTA TEMPORÁRIA: na ponta da parede, da outra face até a nova */
        linha3([a.canto.x, a.outra, a.canto.z], [a.canto.x, a.y, a.canto.z], matHover);
      }
    }
    function cotaDom(a) {
      var M = CA();
      if (!a) { if (st.cota && st.cota.parentNode) st.cota.parentNode.removeChild(st.cota); st.cota = null; return; }
      if (!st.cota) {
        st.cota = document.createElement("span"); st.cota.className = "bp-cota-tmp bp-a3-cota"; st.cota.setAttribute("data-a3-cota", "1");
        st.cota.style.pointerEvents = "none";
      }
      if (st.cota.parentNode !== ctx.camada) ctx.camada.appendChild(st.cota);
      var H = Math.abs(a.y - a.outra);
      st.cota.textContent = M.br(H) + " m (" + M.sinal(a.y - a.y0) + ")";
      var t = ctx.tela({ x: a.canto.x, z: a.canto.z }, (a.y + a.outra) / 2);
      st.cota.style.left = (t.x + 34) + "px"; st.cota.style.top = t.y + "px"; st.cota.style.display = t.fora ? "none" : "";
    }

    /* ------------------------------------------------ 1. AL no 3D */
    /* o cursor: acende a aresta que o clique pegaria. → true = há aresta (a marca do snap de planta sai) */
    function hover(e, hit) {
      if (!alArmado()) { if (st.hover) { st.hover = null; desenhar(); } return false; }
      var r = ctx.ref(), alvo = ctx.passo() === "linhaAlvo";
      if (alvo && !(r && r.corte)) { if (st.hover) { st.hover = null; desenhar(); } return false; }   /* referência de planta: o de sempre */
      var c = pegar(e, hit, alvo ? { soParede: true, excluir: r.tipo === "nivel" ? null : r.id } : {});
      var l = c ? c.linha : null, k = l ? l.id + "|" + l.face : null, k0 = st.hover ? st.hover.id + "|" + st.hover.face : null;
      if (k !== k0) { st.hover = l ? { id: l.id, tipo: l.tipo, face: l.face, y: l.y } : null; desenhar(); }
      return !!l;
    }
    /* 1º clique: a aresta horizontal vira a referência (a cota). → false = não é aresta horizontal: o Alinhar de sempre */
    function cliqueRef(e, hit) {
      var M = CA(); if (!M) return false;
      var c = pegar(e, hit, {}); if (!c) return false;
      var l = c.linha;
      ctx.refVertical({ corte: true, tres: true, vista: "3d", id: l.id, tipo: l.tipo, face: l.face, y: l.y, rotulo: M.rotulo(l) });
      st.hover = null; desenhar();
      return true;
    }
    /* 2º clique (a referência é uma cota): a aresta do topo/base da PAREDE que muda. Sempre consome o clique. */
    function cliqueAlvo(e, hit) {
      var M = CA(), U = CAU(), r = ctx.ref(); if (!M || !U || !r || !r.corte) return false;
      var c = pegar(e, hit, { soParede: true, excluir: r.tipo === "nivel" ? null : r.id });
      if (!c) {
        ctx.hint(deCima(e) ? "Alinhar: olhando de cima o topo e a base se confundem — gire o 3D para ver a parede de lado. Esc recomeça."
                           : "Alinhar: clique a aresta do TOPO ou da BASE de uma parede criada no OrçaPRO (a referência é o " + r.rotulo + "). Esc recomeça.");
        return true;
      }
      var l = c.linha, pl = M.plano(ctx.estado(), l.id, l.face, r.y);
      if (!pl.ok) { ctx.hint("Alinhar: " + pl.erro); return true; }
      var g = U._gravar(pl, "Alinhar " + l.face + " no 3D", e);
      st.hover = null;
      if (!g.ok) { ctx.hint("Alinhar: " + g.erro); desenhar(); return true; }
      try { ctx.fechou(); } catch (eF) {}
      ctx.feito("Alinhado: " + g.texto + " Clique outra referência, ou Esc.");
      desenhar();
      return true;
    }

    /* ------------------------------------------------ 2. as setas */
    function seta(k) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "bp-seta-v"; b.setAttribute("data-bp-alcav", k);
      b.setAttribute("aria-label", k === "topo" ? "Seta do topo da parede — arraste para subir ou descer" : "Seta da base da parede — arraste para subir ou descer");
      b.title = (k === "topo" ? "Topo" : "Base") + " da parede: arraste para subir/descer (encaixa nas outras peças e nos níveis; Esc cancela).";
      b.innerHTML = '<svg viewBox="0 0 16 12" width="16" height="12" aria-hidden="true"><path d="' + (k === "topo" ? "M8 0L16 12H0Z" : "M8 12L16 0H0Z") + '"/></svg>';
      return b;
    }
    /* a parede selecionada sozinha (chamado pelo montarTemporarias, que acabou de limpar a camada) */
    function montarSetas(id) {
      if (st.arr) { st.arr = null; cotaDom(null); desenhar(); }   /* a cena se refez no meio do arraste: a seta velha saiu da tela */
      st.setas = [];
      var M = CA(); if (!M || id == null) return;
      M.alcas3d(ctx.estado(), id).forEach(function (q) { var b = seta(q.k); b.setAttribute("data-bp-id", String(id)); ctx.camada.appendChild(b); st.setas.push({ k: q.k, p: q.p, id: String(id), dom: b }); });
      posicionar();
    }
    function posicionar() {
      st.setas.forEach(function (s) {
        if (!s.dom || !s.dom.parentNode) return;
        var y = st.arr && st.arr.face === s.k ? st.arr.y : s.p.y, t = ctx.tela({ x: s.p.x, z: s.p.z }, y);
        s.dom.style.display = t.fora ? "none" : ""; s.dom.style.left = t.x + "px"; s.dom.style.top = (t.y + (s.k === "topo" ? -14 : 14)) + "px";
      });
      if (st.arr) cotaDom(st.arr);
    }
    function iniciar(e, s) {
      var M = CA(), est = ctx.estado(); if (!M || !s) return false;
      var c = (est.caixas || []).filter(function (x) { return String(x.id) === s.id; })[0], fv = M.faixaV(c); if (!c || !fv) return false;
      if (c.fixo) { status("Parede fixada: use Desafixar antes (a peça fixada não muda)."); return false; }
      if (s.k === "topo" && (c.anexarTopo || c.anexarTelhado === "sim")) { status(M.plano(est, c.id, "topo", fv.topo + 1).erro); return false; }
      var y0 = fv[s.k], yM = M.yNaVertical(raio(e).origem, raio(e).direcao, s.p);
      if (!fin(yM)) { status("Gire o 3D: olhando de cima a seta não mostra a altura."); return false; }
      var cp = M.cantosPlanta(c) || [{ x: s.p.x, z: s.p.z }], canto = cp.length > 1 ? cp[1] : cp[0];
      st.arr = { wid: s.id, face: s.k, y0: y0, y: y0, off: y0 - yM, outra: s.k === "topo" ? fv.base : fv.topo, p: s.p, canto: canto, linha: null,
                 L: arestas().concat(niveis()) };
      return true;
    }
    function arrastar(e) {
      var M = CA(), a = st.arr, U = CAU(); if (!M || !a) return;
      var yM = M.yNaVertical(raio(e).origem, raio(e).direcao, a.p); if (!fin(yM)) return;
      var p0 = proj(a.p.x, a.y, a.p.z), p1 = proj(a.p.x, a.y + 1, a.p.z), pxm = Math.sqrt((p1.x - p0.x) * (p1.x - p0.x) + (p1.y - p0.y) * (p1.y - p0.y)) || 100;
      var r = M.arraste(ctx.estado(), a.wid, a.face, yM + a.off, a.L, { tol: TOL_PX / pxm, passo: U && U._passo ? U._passo() : 0.01 });
      if (!r) return;
      a.y = r.y; a.linha = r.linha; a.limitado = r.limitado;
      var H = a.face === "topo" ? a.y - a.outra : a.outra - a.y;
      status((a.face === "topo" ? "Topo" : "Base") + ": " + M.br(a.y) + " m (" + M.sinal(a.y - a.y0) + ") · altura " + M.br(H) + " m" +
        (r.linha ? " · agarrou no " + M.rotulo(r.linha) : "") + (r.limitado ? " · mínimo de " + M.br(M.MIN_ALTURA) + " m de altura" : "") + " (Esc cancela).");
      desenhar(); posicionar();
    }
    function soltar(e) {
      var M = CA(), U = CAU(), a = st.arr; st.arr = null; cotaDom(null); desenhar();
      if (!M || !U || !a) return false;
      if (Math.abs(a.y - a.y0) < 1e-4) { status("A parede ficou como estava."); posicionar(); return false; }
      var pl = M.plano(ctx.estado(), a.wid, a.face, a.y);
      if (!pl.ok) { status(pl.erro); posicionar(); return false; }
      var g = U._gravar(pl, (a.face === "topo" ? "Topo" : "Base") + " da parede pela seta (3D)", e);
      status(g.ok ? g.texto : g.erro);
      posicionar();
      return g.ok;
    }
    function cancelar() { if (!st.arr) return false; st.arr = null; cotaDom(null); desenhar(); posicionar(); status("Cancelado."); return true; }
    var capturado = null;
    ctx.camada.addEventListener("pointerdown", function (e) {
      var b = e.target && e.target.closest ? e.target.closest("[data-bp-alcav]") : null; if (!b) return;
      var s = st.setas.filter(function (x) { return x.dom === b; })[0]; if (!s) return;
      e.preventDefault(); e.stopPropagation();
      if (!iniciar(e, s)) return;
      try { b.setPointerCapture(e.pointerId); capturado = b; } catch (eC) { capturado = null; }
      arrastar(e);
    });
    /* o movimento e o soltar na CAPTURA da janela: a seta pode sair da tela no meio (a cena se refaz), e o arraste não pode ficar
       pendurado esperando um soltar que não chega a ela */
    function fimPonteiro(e, cancelou) {
      if (!st.arr) return;
      try { if (capturado) capturado.releasePointerCapture(e.pointerId); } catch (eR) {}
      capturado = null;
      e.stopPropagation();
      if (cancelou) cancelar(); else soltar(e);
    }
    global.addEventListener("pointermove", function (e) { if (st.arr) { e.stopPropagation(); arrastar(e); } }, true);
    global.addEventListener("pointerup", function (e) { fimPonteiro(e, false); }, true);
    global.addEventListener("pointercancel", function (e) { fimPonteiro(e, true); }, true);

    return {
      hover: hover, cliqueRef: cliqueRef, cliqueAlvo: cliqueAlvo,
      montarSetas: montarSetas, posicionar: posicionar,
      arrastando: function () { return !!st.arr; }, cancelar: cancelar,
      limpar: function () { st.hover = null; desenhar(); },
      /* para o e2e e o suporte (só leitura) */
      estado: function () {
        var r = ctx.ref();
        return { hover: st.hover ? { id: st.hover.id, face: st.hover.face, y: st.hover.y } : null, desenhado: grp.children.length,
                 ref: r && r.corte ? { id: r.id, face: r.face, y: r.y, tres: !!r.tres } : null,
                 arrasto: st.arr ? { id: st.arr.wid, face: st.arr.face, y: st.arr.y, linha: st.arr.linha ? st.arr.linha.id + "|" + st.arr.linha.face : null } : null,
                 setas: st.setas.filter(function (s) { return s.dom && s.dom.parentNode; }).map(function (s) { var b = s.dom.getBoundingClientRect(); return { k: s.k, id: s.id, x: b.left + b.width / 2, y: b.top + b.height / 2, visivel: s.dom.style.display !== "none" }; }) };
      }
    };
  }

  var BimAlinhar3DUI = { montar: montar, TOL_PX: TOL_PX };
  global.BimAlinhar3DUI = BimAlinhar3DUI;
  if (typeof module !== "undefined" && module.exports) module.exports = BimAlinhar3DUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
