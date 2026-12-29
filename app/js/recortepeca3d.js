/* =====================================================================
 * recortepeca3d.js (RecortePeca3d) — A PEÇA EMBUTIDA À VISTA (29/12/2026, ES5)
 *
 * O quadro elétrico de embutir mora DENTRO da parede. Fechado isso não aparece: a frente tampa. Em "Ver por dentro" a frente sai e quem aparecia
 * era a parede, por cima do trilho, do barramento e de metade dos disjuntores (pedido 251).
 * Aqui a parede é recortada SÓ NO DESENHO, na caixa da peça: seis planos com `clipIntersection` nos materiais do que cruza a caixa, como o vão da
 * prévia da porta (js/vaoprevia3d.js, de onde vêm os planos).
 * ⚠ Não é um nicho no modelo: nicho muda área, volume e blocos da parede, e o orçamento com eles. Ver por dentro não pode mexer em número nenhum.
 * ⚠ O material é de todas as paredes da malha mesclada; o que protege as outras é a caixa ter o tamanho da peça. Por isso cabe UMA peça por vez:
 *   com dois quadros abertos vale o último em que se mexeu.
 * ⚠ Todo material que recebeu os planos os devolve (soltar): esquecido, ele deixa um buraco na parede quando o quadro anda.
 *
 *   caixaDe(v) → { x0…z1 } da caixa do quadro, no sistema da peça (puro)
 *   montar(ctx) → { atualizar(), soltar(), estado() }   (js/bim.js chama atualizar a cada quadro; só trabalha quando algo muda)
 * Teste: node tools/test-ele-quadro-fios.js e tools/e2e-ele-quadro-abre.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { var n = +v; return v != null && v !== "" && isFinite(n) ? n : d; }
  function sim(v) { return v === true || v === 1 || v === "1" || v === "sim" || v === "true"; }
  function aberto(f) { var i = f && f.inst || {}; return !!f && f.famId === "ele-quadro" && i.Frente !== undefined && !sim(i.Frente); }
  /* v = os valores avaliados do quadro. null = de sobrepor (a parede não o cobre). O fundo passa 2 mm e a frente 6 cm (revestimento com volume, contorno da parede) */
  function caixaDe(v) {
    if (!v || String(v.Instalacao) === "sobrepor") return null;
    var L = num(v.Largura, 0) / 2 - 0.005, A = num(v.Altura, 0) / 2 - 0.005, y = num(v.Altura_montagem, 1.5), D = num(v.Profundidade, 0.1); if (!(L > 0.02 && A > 0.02)) return null;
    return { x0: -L, x1: L, y0: y - A, y1: y + A, z0: -0.002, z1: D + 0.06 };
  }

  /* ctx = { THREE, modelo, renderer(), modelos(): os modelos da cena, familias(): as peças do projeto, avaliar(f): valores, bloqueado(): outro dono do recorte, clipEmUso(), sujar(), extras(): a malha mesclada e as linhas de contorno, que nascem depois das peças } */
  function montar(ctx) {
    var T = ctx.THREE, P = { chave: "", alvo: null, planos: null, postos: [], malhas: [], ligou: false, ultimo: null };
    function devolver(c) { if (c.m.clippingPlanes === P.planos || c.m.clippingPlanes === c.meu) { c.m.clippingPlanes = c.pl; c.m.clipIntersection = c.ci; c.m.clipShadows = c.cs; c.m.needsUpdate = true; } }
    function soltar() {
      if (!P.postos.length && !P.planos) return; P.postos.forEach(devolver); P.postos = []; P.malhas = []; P.planos = null; P.alvo = null; P.chave = "";
      if (P.ligou) { P.ligou = false; if (!(ctx.clipEmUso && ctx.clipEmUso())) ctx.renderer().localClippingEnabled = false; } ctx.sujar();
    }
    function chaveDe() { var k = ""; ctx.modelos().forEach(function (m) { if (m.grupo) k += m.grupo.uuid + ":" + m.grupo.children.length + (m._agreg ? "a" : "") + (m.grupo.visible === false ? "x" : "") + "|"; }); return k; }
    function escolher() {   /* o quadro aberto; com mais de um, o que acabou de mudar */
      var L = ctx.familias().filter(aberto), novo; if (!L.length) { P.ultimo = null; return null; }
      if (P.ultimo && P.antes) novo = L.filter(function (f) { return P.antes.indexOf(String(f.id)) < 0; })[0]; P.antes = L.map(function (f) { return String(f.id); });
      var f = novo || L.filter(function (x) { return String(x.id) === P.ultimo; })[0] || L[L.length - 1]; P.ultimo = String(f.id); return f;
    }
    function doQuadro(o, id) { for (; o; o = o.parent) if (o.userData && o.userData.expressID != null) return String(o.userData.expressID) === id; return false; }
    function reunir(f, b) {
      var V = global.VaoPrevia3d, M = ctx.modelo, pose = { x: num(f.x, 0), y: num(f.y, 0), z: num(f.z, 0), rotY: num(f.rotY, 0) }, meus = [], cx = new T.Box3(), i, p = new T.Vector3(), c = Math.cos(pose.rotY), s = Math.sin(pose.rotY), o = new T.Box3(), id = String(f.id);
      M.updateMatrixWorld(); P.planos = V.planos(pose, b).map(function (q) { return new T.Plane(new T.Vector3(q[0], q[1], q[2]), q[3]).applyMatrix4(M.matrixWorld); });
      for (i = 0; i < 8; i++) { var x = i & 1 ? b.x1 : b.x0, y = i & 2 ? b.y1 : b.y0, z = i & 4 ? b.z1 : b.z0; cx.expandByPoint(p.set(pose.x + x * c + z * s, pose.y + y, pose.z - x * s + z * c).applyMatrix4(M.matrixWorld)); }
      P.malhas = [];
      M.traverse(function (m) {
        if (!(m.isMesh || m.isLine) || !m.geometry || !m.material) return;
        if (doQuadro(m, id)) { [].concat(m.material).forEach(function (k) { if (meus.indexOf(k) < 0) meus.push(k); }); return; }
        if (!m.isInstancedMesh) { if (!m.geometry.boundingBox) m.geometry.computeBoundingBox(); if (!m.geometry.boundingBox) return; o.copy(m.geometry.boundingBox).applyMatrix4(m.matrixWorld); if (!o.intersectsBox(cx)) return; }
        P.malhas.push(m);
      });
      P.meus = meus;   /* material que o próprio quadro usa não se corta: ele sumiria junto */
    }
    function aplicar() {
      var novos = 0; P.malhas.concat(ctx.extras ? ctx.extras() : []).forEach(function (m) { [].concat(m.material).forEach(function (k) {
        if (!k || k.clippingPlanes === P.planos || P.meus.indexOf(k) >= 0 || k.isShaderMaterial && !k.clipping) return;
        if (k.clippingPlanes && k.clippingPlanes.length) return;   /* já recortado por outro (a prévia da porta, a cortina da apresentação): não se mexe */
        P.postos.push({ m: k, pl: k.clippingPlanes || null, ci: !!k.clipIntersection, cs: !!k.clipShadows, meu: P.planos }); k.clippingPlanes = P.planos; k.clipIntersection = true; k.clipShadows = true; k.needsUpdate = true; novos++;
      }); });
      if (novos) ctx.sujar();
    }
    function atualizar() {
      if (ctx.bloqueado && ctx.bloqueado()) { if (P.planos) soltar(); return false; }
      var k = chaveDe(), f, v, b, r;
      if (k !== P.chave) {
        P.postos.forEach(devolver); P.postos = []; f = escolher(); try { v = f && ctx.avaliar(f); } catch (e) { v = null; } b = v && global.VaoPrevia3d ? caixaDe(v) : null;
        if (!b) { soltar(); P.chave = k; return false; }
        P.alvo = String(f.id); reunir(f, b); P.chave = k;
      }
      if (!P.planos) return false; r = ctx.renderer(); if (!r.localClippingEnabled) { r.localClippingEnabled = true; P.ligou = true; }
      aplicar(); return true;
    }
    return { atualizar: atualizar, soltar: soltar, estado: function () { return { alvo: P.alvo, materiais: P.postos.length, malhas: P.malhas.length }; } };
  }

  var RecortePeca3d = { aberto: aberto, caixaDe: caixaDe, montar: montar };
  global.RecortePeca3d = RecortePeca3d;
  if (typeof module !== "undefined" && module.exports) module.exports = RecortePeca3d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
