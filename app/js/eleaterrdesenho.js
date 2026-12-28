/* =====================================================================
 * eleaterrdesenho.js — DESENHOS da malha de aterramento (27/12/2026). Motor PURO (ES5): resultado do js/eleaterr.js → planta
 * da malha e mapa da tensão de toque (SVG) e a cena 3D (js/nativ3d.js, cm): malha, hastes e o solo colorido pelo toque.
 * ===================================================================== */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f0(v) { return String(Math.round(v)); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }
  /* verde (longe do limite) → amarelo → vermelho (no limite tolerável ou acima) */
  function cor(f) { var h = Math.round((1 - Math.min(1, Math.max(0, f))) * 120); return f > 1 ? "#8b1a10" : "hsl(" + h + ",75%,48%)"; }

  function planta(r) {
    var m = r.mapa, W = 560, esc0 = Math.min(460 / m.A, 360 / m.B), w = m.A * esc0, h = m.B * esc0, ox = (W - w) / 2, oy = 34, H = h + 96;
    var s = T(10, 18, "Malha em planta e tensão de toque na superfície", { b: 1, s: 13 }), N = m.n, i, k, cw = w / (N + 1), ch = h / (N + 1);
    for (i = 0; i <= N; i++) for (k = 0; k <= N; k++) s += '<rect x="' + (ox + i * cw).toFixed(1) + '" y="' + (oy + k * ch).toFixed(1) + '" width="' + (cw + 0.6).toFixed(1) + '" height="' + (ch + 0.6).toFixed(1) + '" fill="' + cor(m.toque[i * (N + 1) + k] / r.Etoque) + '" fill-opacity="0.75"/>';
    function px(x) { return ox + (x + m.A / 2) * (w - cw) / m.A + cw / 2; }
    function py(z) { return oy + (z + m.B / 2) * (h - ch) / m.B + ch / 2; }
    r.G.linhas.forEach(function (l) { s += '<line x1="' + px(l[0]) + '" y1="' + py(l[1]) + '" x2="' + px(l[2]) + '" y2="' + py(l[3]) + '" stroke="#1d2733" stroke-width="1.6"/>'; });
    r.hastes.forEach(function (p) { s += '<circle cx="' + px(p[0]) + '" cy="' + py(p[1]) + '" r="4" fill="#fff" stroke="#1d2733" stroke-width="2"/>'; });
    var ly = oy + h + 20;
    for (i = 0; i <= 20; i++) s += '<rect x="' + (ox + i * 10) + '" y="' + ly + '" width="10" height="10" fill="' + cor(i / 20) + '"/>';
    s += T(ox, ly + 24, "0 V", { s: 10 }) + T(ox + 210, ly + 24, f0(r.Etoque) + " V (tolerável)", { s: 10, a: "end" }) + T(ox + w, ly + 9, f1(r.Lx) + " × " + f1(r.Ly) + " m", { a: "end", s: 11, b: 1 });
    s += T(ox, ly + 40, "○ haste   — condutor. Vermelho escuro: acima do tolerável. Forma por fontes pontuais; escala pela IEEE 80.", { s: 10, c: "#555" });
    return svg(W, H, s);
  }
  function barras(r) {
    var W = 520, H = 230, itens = [["Toque (malha) Em", r.Em, r.Etoque], ["Passo Es", r.Es, r.Epasso], ["GPR (elevação da malha)", r.GPR, r.Etoque]], max = 0, i;
    itens.forEach(function (x) { max = Math.max(max, x[1], x[2]); });
    var s = T(10, 18, "Tensões calculadas × toleráveis", { b: 1, s: 13 }), y = 40, k = 300 / max;
    for (i = 0; i < itens.length; i++) {
      var it = itens[i], ok = it[1] <= it[2];
      s += T(10, y + 10, it[0], { s: 11 }) + '<rect x="160" y="' + y + '" width="' + Math.max(1, it[1] * k) + '" height="14" fill="' + (i === 2 ? "#5d7384" : (ok ? "#1f9d55" : "#d93025")) + '"/>' + T((i < 2 && it[2] >= it[1] && (it[2] - it[1]) * k < 50 ? 166 + it[2] * k : 166 + it[1] * k), y + 11, f0(it[1]) + " V", { s: 10 });
      if (i < 2) s += '<line x1="' + (160 + it[2] * k) + '" y1="' + (y - 4) + '" x2="' + (160 + it[2] * k) + '" y2="' + (y + 24) + '" stroke="#1d2733" stroke-width="2" stroke-dasharray="3 2"/>' + T(160 + it[2] * k, y + 36, "tolerável " + f0(it[2]) + " V", { s: 10, a: "middle" });
      y += 60;
    }
    return svg(W, H, s);
  }

  function cena(r) {
    var sol = [], bar = [], rot = [], m = r.mapa, A = m.A * 100, B = m.B * 100, N = m.n, i, k;
    var prof = r.h * 100;
    /* a superfície: placas finas coloridas pelo toque e levantadas em proporção dele (o "morro" do potencial) */
    var passo = 2, alt = Math.max(A, B) * 0.12;
    for (i = 0; i < N; i += passo) for (k = 0; k < N; k += passo) {
      var f = 0, n = 0; for (var a = i; a <= i + passo && a <= N; a++) for (var b = k; b <= k + passo && b <= N; b++) { f += m.toque[a * (N + 1) + b]; n++; }
      f = f / n / r.Etoque;
      var x0 = -A / 2 + A * i / N, x1 = -A / 2 + A * Math.min(N, i + passo) / N, z0 = -B / 2 + B * k / N, z1 = -B / 2 + B * Math.min(N, k + passo) / N, y = prof + 60 + alt * Math.min(1.4, f);
      sol.push({ base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y, y1: y + 3, cor: cor(f), opacidade: 0.82, grupo: "solo" });
    }
    r.G.linhas.forEach(function (l) { bar.push({ pontos: [[l[0] * 100, 0, l[1] * 100], [l[2] * 100, 0, l[3] * 100]], phi: Math.max(20, Math.min(A, B) * 0.04), cor: "#b87333", grupo: "aco", etapa: 0 }); });
    r.hastes.forEach(function (p) { bar.push({ pontos: [[p[0] * 100, 0, p[1] * 100], [p[0] * 100, -r.Lr * 100, p[1] * 100]], phi: Math.max(30, Math.min(A, B) * 0.06), cor: "#8b4513", grupo: "aco", etapa: 1 }); });
    rot.push({ x: A / 2, y: prof + alt + 120, z: B / 2, texto: "Rg " + f1(r.Rg) + " Ω · GPR " + f0(r.GPR) + " V", escala: 0.8, grupo: "solo" });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 2, alturaPeca: prof + alt, cargas: [] };
  }

  var EleAterrDesenho = { planta: planta, barras: barras, cena: cena, cor: cor };
  global.EleAterrDesenho = EleAterrDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAterrDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
