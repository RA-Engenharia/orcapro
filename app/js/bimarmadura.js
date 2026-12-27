/* =====================================================================
 * bimarmadura.js — A ARMADURA DIMENSIONADA DENTRO DA PEÇA (motor puro, ES5, Node-testável).
 *
 * Pedido do Rogério (27/12/2026): "sempre que fizer o dimensionamento e colocar blocos, vigas, radier etc., tudo que tem concreto
 * armado é para colocar a armadura já, certinho, como foi dimensionado, para a gente ver em 3D".
 *
 * A peça guarda a armadura num TEXTO (a nuvem recusa lista dentro de lista): el.armadura = { arm, de }
 *   arm = itens separados por "|"; item = "bitola;tipo;x,y,z x,y,z …;n,dx,dy,dz n,dx,dy,dz"
 *         (medidas em mm, no referencial da peça; a barra se repete n vezes em cada passo, um dentro do outro)
 *   tipo: L inferior/principal · S superior · P pele · E estribo · A arranque/espera
 *   de  = as medidas da peça para a qual o ferro foi calculado. ⚠ A peça mudou de tamanho depois → o ferro não serve mais: quem desenha
 *         esconde e avisa. Mostrar o ferro da medida antiga é pior que não mostrar.
 * REFERENCIAL: y para cima a partir do FUNDO da peça.
 *   viga baldrame e sapata corrida: x do ponto inicial para o final, origem no meio do eixo; z = largura
 *   bloco e sapata: origem no centro; x = largura, z = comprimento (já girados com a peça)
 *   radier: origem no centro da caixa que o envolve; x e z do mundo
 *   viga, pilar e laje do editor (caixas): origem no centro; x ao longo do comprimento, z na espessura
 * A OP (BimEdit.estender): { op:"armadura", id, arm: texto | null, de }.  null tira a armadura.
 * Teste: node tools/test-bimarmadura.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function mm(v) { return Math.round(v); }
  var TIPOS = { L: "Inferior", S: "Superior", P: "Pele", E: "Estribo", A: "Espera" };
  var MAX_TEXTO = 60000;

  /* ---------------------------------------------------------------- montar */
  function item(phi, tipo, pts, reps) {
    return [String(phi), tipo, arr(pts).map(function (p) { return p.map(mm).join(","); }).join(" "), arr(reps).filter(function (r) { return r && r[0] > 1; }).map(function (r) { return [Math.round(r[0])].concat(r.slice(1).map(function (v) { return Math.round(v * 10) / 10; })).join(","); }).join(" ")].join(";");
  }
  function juntar(l) { return arr(l).filter(Boolean).join("|"); }
  /* estribo fechado no plano y-z, na posição x: caixa de fora a fora do ferro (largura b, altura h), centro em zc, fundo em y0, com os ganchos de 135° para dentro */
  function estribo(phi, x, b, h, y0, zc, reps, gancho) {
    var z0 = num(zc, 0) - b / 2, z1 = z0 + b, y1 = y0 + h, g = num(gancho, Math.max(50, 5 * phi)) * 0.7071;
    return item(phi, "E", [[x, y1 - g, z0 + g], [x, y1, z0], [x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0], [x + phi, y1 - g, z0 + g]], reps);
  }

  /* ---------------------------------------------------------------- ler */
  function ler(t) {
    var out = []; if (!t) return out;
    String(t).split("|").forEach(function (s) {
      var p = s.split(";"), phi = num(p[0], NaN); if (p.length < 3 || !(phi > 0) || !TIPOS[p[1]]) return;
      var pts = p[2].split(" ").filter(Boolean).map(function (q) { return q.split(",").map(Number); }), reps = (p[3] || "").split(" ").filter(Boolean).map(function (q) { return q.split(",").map(Number); });
      if (pts.length < 2 || pts.some(function (q) { return q.length !== 3 || q.some(function (v) { return !isFinite(v); }); }) || reps.some(function (r) { return r.length !== 4 || !(r[0] >= 1 && r[0] <= 5000) || r.some(function (v) { return !isFinite(v); }); })) return;
      out.push({ phi: phi, tipo: p[1], pts: pts, reps: reps, n: reps.reduce(function (a, r) { return a * r[0]; }, 1) });
    });
    return out;
  }
  /* as posições (deslocamentos) de um item: [[dx, dy, dz]] */
  function copias(it) {
    var l = [[0, 0, 0]];
    it.reps.forEach(function (r) { var m = []; l.forEach(function (p) { for (var i = 0; i < r[0]; i++) m.push([p[0] + i * r[1], p[1] + i * r[2], p[2] + i * r[3]]); }); l = m; });
    return l;
  }
  function comprimento(it) { var s = 0; for (var i = 1; i < it.pts.length; i++) { var a = it.pts[i - 1], b = it.pts[i]; s += Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2) + Math.pow(b[2] - a[2], 2)); } return s / 1000; }
  function resumo(t) { var n = 0, kg = 0, por = {}; ler(t).forEach(function (it) { var c = comprimento(it) * it.n, k = c * 0.006165 * it.phi * it.phi; n += it.n; kg += k; por[it.phi] = (por[it.phi] || 0) + k; }); return { barras: n, kg: kg, por: por }; }

  /* ---------------------------------------------------------------- a peça */
  function medidas(el) {
    if (!el) return "";
    function m(v) { return String(Math.round(num(v, 0) * 1000)); }
    if (el.tipo === "fundacao") {
      if (el.tipoFundacao === "radier") { var c = arr(el.contorno), a = 0; c.forEach(function (p, i) { var q = c[(i + 1) % c.length]; a += Number(p.x) * Number(q.z) - Number(q.x) * Number(p.z); }); return "R" + c.length + "x" + Math.round(Math.abs(a) * 50) + "x" + m(el.altura); }
      if (el.tipoFundacao === "baldrame" || el.tipoFundacao === "corrida") return m(Math.sqrt(Math.pow(num(el.x1, 0) - num(el.x, 0), 2) + Math.pow(num(el.z1, 0) - num(el.z, 0), 2))) + "x" + m(el.largura) + "x" + m(el.altura);
      return m(el.comprimento) + "x" + m(el.largura) + "x" + m(el.altura);
    }
    var h = el.perfil && el.perfil.h ? el.perfil.h : el.altura, b = el.perfil && el.perfil.b ? el.perfil.b : el.espessura;
    return m(el.comprimento) + "x" + m(b) + "x" + m(h) + (el.tipo === "pilar" ? "x" + m(el.altura) : "");
  }
  function vale(el) { return !!(el && el.armadura && el.armadura.arm && el.armadura.de === medidas(el)); }
  function op(id, arm, de) { return { op: "armadura", id: id, arm: arm || null, de: arm ? String(de || "") : null }; }

  /* ---------------------------------------------------------------- o editor */
  function validaOp(o) {
    if (!o || o.op !== "armadura") return undefined;
    if (!((typeof o.id === "string" && o.id) || typeof o.id === "number")) return false;
    if (o.arm === null) return true;
    return typeof o.arm === "string" && o.arm.length <= MAX_TEXTO && /^[0-9.,;| \-LSEPA]+$/.test(o.arm) && ler(o.arm).length === o.arm.split("|").length && typeof o.de === "string" && o.de.length < 80;
  }
  function aplicarOp(o, ctx) {
    if (validaOp(o) !== true || !ctx) return false;
    var el = (ctx.fundacoes && ctx.fundacoes[o.id]) || (ctx.caixas && ctx.caixas[o.id]); if (!el) return false;
    if (o.arm === null) delete el.armadura; else el.armadura = { arm: o.arm, de: o.de };
    return true;
  }
  function registrar(BE) { if (!BE || typeof BE.estender !== "function") return false; BE.estender({ nome: "armadura", aplicar: aplicarOp, valida: validaOp }); return true; }

  var X = { TIPOS: TIPOS, item: item, juntar: juntar, estribo: estribo, ler: ler, copias: copias, comprimento: comprimento, resumo: resumo, medidas: medidas, vale: vale, op: op, validaOp: validaOp, aplicarOp: aplicarOp, registrar: registrar };
  global.BimArmadura = X;
  if (typeof module !== "undefined" && module.exports) module.exports = X;
  var BEa = global.BimEdit || null; if (!BEa && typeof require === "function") { try { BEa = require("./bimedit.js"); } catch (eB) {} }
  if (BEa) registrar(BEa);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
