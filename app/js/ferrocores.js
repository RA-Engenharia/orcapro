/* =====================================================================
 * ferrocores.js (FerroCores) — CADA BITOLA DE AÇO COM A SUA COR, no 3D e na prancha, e a legenda (motor puro, ES5). 27/12/2026.
 *
 * Pedido do Rogério: "a questão das cores das armações. Cada bitola é uma cor diferente para sair aí. E colocar a legenda. Legenda de armações, de bitolas."
 * Antes o ferro saía em dois marrons (barra e estribo): num bloco com 6,3, 10 e 12,5 mm não dava para dizer qual era qual.
 *
 * ⚠ É A TABELA ÚNICA: o 3D (js/bimarmadura3d.js), as folhas (js/concpranchas.js, js/alvarmacao.js) e a legenda leem daqui. Cor repetida em outro arquivo
 *   faz a barra vermelha do 3D sair azul na prancha. Não é cor de norma nem de fabricante: é convenção do sistema, e a legenda diz isso ao lado do desenho.
 * As vizinhas (que aparecem juntas na mesma peça) têm matiz e claridade diferentes, para quem não distingue verde de vermelho.
 *
 *   cor(phi) → "#rrggbb"   ·   num(phi) → 0xrrggbb   ·   nome(phi) → "Ø 6,3"   ·   ordenar([phi…])
 *   linhas({ phi: kg }) → [{ phi, cor, nome, kg, aco }] da menor para a maior
 * Teste: node tools/test-estacagaiola.js (parte 5)
 * ===================================================================== */
(function (global) {
  "use strict";
  /* bitolas comerciais de CA-60 e CA-50 (NBR 7480) */
  var TAB = [[4.2, "#7b8794"], [5, "#8e44ad"], [6.3, "#12805c"], [8, "#e07b00"], [10, "#1565c0"], [12.5, "#c62828"], [16, "#00a5b5"], [20, "#d6249f"], [22, "#a08a00"], [25, "#6d4326"], [32, "#1f2937"], [40, "#5b6b2f"]];
  function achar(phi) { var p = Number(phi), m = null, d = 1e9; if (!(p > 0)) return null; TAB.forEach(function (t) { var e = Math.abs(t[0] - p); if (e < d) { d = e; m = t; } }); return m; }
  function cor(phi) { var t = achar(phi); return t ? t[1] : "#111111"; }
  function numero(phi) { return parseInt(cor(phi).slice(1), 16); }
  function br(v) { return String(Math.round(Number(v) * 10) / 10).replace(".", ","); }
  function nome(phi) { return "Ø " + br(phi); }
  function ordenar(l) { var v = {}, o = []; (l || []).forEach(function (p) { p = Number(p); if (p > 0 && !v[p]) { v[p] = 1; o.push(p); } }); return o.sort(function (a, b) { return a - b; }); }
  /* CA-60 só até 5 mm (4,2 e 5,0); de 6,3 para cima, CA-50 */
  function aco(phi) { return Number(phi) <= 5.01 ? "CA-60" : "CA-50"; }
  function linhas(por) { por = por || {}; return ordenar(Object.keys(por)).map(function (p) { return { phi: p, cor: cor(p), nome: nome(p), kg: Number(por[p]) || 0, aco: aco(p) }; }); }
  var FerroCores = { TAB: TAB, cor: cor, num: numero, nome: nome, ordenar: ordenar, aco: aco, linhas: linhas };
  global.FerroCores = FerroCores;
  if (typeof module !== "undefined" && module.exports) module.exports = FerroCores;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
