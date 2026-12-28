/* =====================================================================
 * elealimdesenho.js — DESENHOS dos circuitos e alimentadores BT (27/12/2026). Motor PURO (ES5): resultado do js/elealim.js
 * → SVG (diagrama unifilar e curva tempo × corrente) e cena 3D do quadro (js/nativ3d.js, medidas em cm).
 * ===================================================================== */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  var SIT = { ok: "#1f9d55", atencao: "#e67e22", falha: "#d93025", pendente: "#8a8f98" };
  function corDe(r) { return r && r.cor ? r.cor : "#8a8f98"; }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function L(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : "") + "/>"; }
  function disj(x, y) { return L(x, y, x, y + 6) + '<path d="M' + x + " " + (y + 24) + " L" + (x - 8) + " " + (y + 8) + '" stroke="#1d2733" stroke-width="1.8" fill="none"/>' + L(x, y + 24, x, y + 30) + '<circle cx="' + x + '" cy="' + (y + 6) + '" r="2" fill="#1d2733"/>'; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }

  /* unifilar: entrada → alimentador → barramento → circuitos (um circuito sozinho sai do barramento de origem) */
  function unifilar(r) {
    var itens = r.itens ? r.itens : [{ nome: "Circuito", fases: r.e.sistema === "FN" ? "F+N" : "", r: r }];
    var passo = 118, W = Math.max(420, 80 + passo * itens.length), H = 360, s = "", x0 = W / 2;
    var al = r.alimentador;
    s += T(10, 18, r.itens ? "Diagrama unifilar do quadro" : "Diagrama unifilar", { b: 1, s: 13 });
    if (al) {
      s += L(x0, 30, x0, 46) + disj(x0, 46) + L(x0, 76, x0, 128);
      s += T(x0 + 14, 62, al.In + " A  " + (al.iccFim != null && r.e.iccOrig > 0 ? "(Icn ≥ " + f1(r.e.iccOrig) + " kA)" : ""), { s: 10 });
      s += T(x0 + 14, 98, al.condutores, { s: 10 }) + T(x0 + 14, 111, f1(al.e.L) + " m  ΔV " + f2(al.dv) + " %", { s: 10, c: corDe(al) });
    } else s += L(x0, 30, x0, 128);
    var xs = itens.map(function (_, i) { return 60 + passo * i + (W - 80 - passo * itens.length) / 2 + 18; });
    s += L(Math.min(x0, xs[0]) - 20, 128, Math.max(x0, xs[xs.length - 1]) + 20, 128, "#1d2733", 4);
    if (r.iccQuadro != null) s += T(Math.min(x0, xs[0]) - 20, 121, "Barramento " + r.V + " V — Icc " + f2(r.iccQuadro) + " kA", { s: 10 });
    itens.forEach(function (it, i) {
      var x = xs[i], c = it.r;
      s += L(x, 128, x, 140) + disj(x, 140) + L(x, 170, x, 262, corDe(c), 2);
      if (!c.ok) { s += T(x, 280, "não calculado", { a: "middle", c: SIT.falha }); return; }
      s += T(x + 7, 158, c.In + " A " + (c.e.curva || ""), { s: 10 });
      s += '<g transform="translate(' + (x - 4) + ',258) rotate(-90)">' + T(0, 0, c.condutores, { s: 9 }) + "</g>";
      s += c.e.uso === "motor" ? '<circle cx="' + x + '" cy="276" r="13" fill="none" stroke="#1d2733" stroke-width="1.5"/>' + T(x, 280, "M", { a: "middle", b: 1 }) : '<rect x="' + (x - 12) + '" y="262" width="24" height="20" fill="none" stroke="#1d2733" stroke-width="1.5"/>';
      s += T(x, 304, String(it.nome).slice(0, 18), { a: "middle", b: 1, s: 10 });
      s += T(x, 317, f1(c.S_kVA) + " kVA " + (it.fases || ""), { a: "middle", s: 10 });
      s += T(x, 330, "ΔV " + f2(c.dvTotal) + " %", { a: "middle", s: 10, c: corDe(c) });
    });
    return svg(W, H, s);
  }

  /* curva tempo × corrente (log-log): suportabilidade do cabo k²S² e as faixas do disjuntor */
  function curva(r) {
    var In = r.In, S = r.secao * r.nCabos, K = 115, mag = { B: [3, 5], C: [5, 10], D: [10, 20] }[r.e.curva] || [5, 10];
    var W = 560, H = 360, ml = 56, mb = 40, mt = 28, mr = 16;
    var xmin = In, xmax = Math.max(In * 100, (r.e.iccOrig > 0 ? r.e.iccOrig * 1000 : 0) * 2), ymin = 0.01, ymax = 10000;
    function X(i) { return ml + (Math.log(i / xmin) / Math.log(xmax / xmin)) * (W - ml - mr); }
    function Y(t) { return mt + (1 - Math.log(t / ymin) / Math.log(ymax / ymin)) * (H - mt - mb); }
    var s = T(10, 18, "Tempo × corrente — disjuntor " + In + " A curva " + r.e.curva + " e cabo " + r.condutores, { b: 1, s: 12 }), d;
    for (d = Math.pow(10, Math.ceil(Math.log(xmin) / Math.LN10)); d <= xmax; d *= 10) s += L(X(d), mt, X(d), H - mb, "#dde1e6", 1) + T(X(d), H - mb + 14, d + " A", { a: "middle", s: 10 });
    for (d = ymin; d <= ymax * 1.001; d *= 10) s += L(ml, Y(d), W - mr, Y(d), "#dde1e6", 1) + T(ml - 6, Y(d) + 4, d < 1 ? String(d.toFixed(2)).replace(".", ",") : String(Math.round(d)), { a: "end", s: 10 });
    s += T(14, mt + (H - mt - mb) / 2, "s", { s: 10 });
    /* cabo: t = (k·S / I)² */
    var pts = [], i;
    for (i = 0; i <= 80; i++) { var I = xmin * Math.pow(xmax / xmin, i / 80), t = Math.pow(K * S / I, 2); if (t >= ymin && t <= ymax) pts.push(X(I).toFixed(1) + "," + Y(t).toFixed(1)); }
    if (pts.length > 1) s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="#c0392b" stroke-width="2"/>';
    /* zona magnética (instantâneo) e os dois pontos convencionais do térmico (1,13 e 1,45 × In em 1 h) */
    s += '<rect x="' + X(mag[0] * In) + '" y="' + Y(0.1) + '" width="' + (X(mag[1] * In) - X(mag[0] * In)) + '" height="' + (Y(ymin) - Y(0.1)) + '" fill="#2d6cdf" fill-opacity="0.18" stroke="#2d6cdf"/>';
    s += L(X(1.13 * In), Y(3600), X(1.13 * In), Y(ymax), "#2d6cdf", 2) + L(X(1.45 * In), Y(3600), X(1.45 * In), Y(ymax), "#2d6cdf", 2, "4 3");
    s += '<circle cx="' + X(1.45 * In) + '" cy="' + Y(3600) + '" r="4" fill="#2d6cdf"/>';
    s += L(X(mag[1] * In), Y(0.1), X(mag[1] * In), mt, "#2d6cdf", 1, "2 3");
    if (r.e.iccOrig > 0) { s += L(X(r.e.iccOrig * 1000), mt, X(r.e.iccOrig * 1000), H - mb, "#8e44ad", 1.5, "6 3") + T(X(r.e.iccOrig * 1000) - 4, mt + 12, "Icc origem " + f1(r.e.iccOrig) + " kA", { a: "end", s: 10, c: "#8e44ad" }); }
    if (r.iccMin != null) { s += L(X(Math.max(xmin, r.iccMin * 1000)), mt, X(Math.max(xmin, r.iccMin * 1000)), H - mb, "#16a085", 1.5, "3 3") + T(X(Math.max(xmin, r.iccMin * 1000)) + 4, mt + 26, "Icc mín. no fim " + Math.round(r.iccMin * 1000) + " A", { s: 10, c: "#16a085" }); }
    s += '<rect x="' + ml + '" y="' + mt + '" width="' + (W - ml - mr) + '" height="' + (H - mt - mb) + '" fill="none" stroke="#555"/>';
    s += L(70, H - 10, 92, H - 10, "#c0392b", 2) + T(96, H - 6, "cabo k²S² (0,1 a 5 s)", { s: 10 }) + '<rect x="190" y="' + (H - 15) + '" width="20" height="10" fill="#2d6cdf" fill-opacity="0.18" stroke="#2d6cdf"/>' + T(214, H - 6, "disparo magnético (" + mag[0] + " a " + mag[1] + " × In)", { s: 10 }) + T(430, H - 6, "• 1,45 In em 1 h", { s: 10, c: "#2d6cdf" });
    return svg(W, H, s);
  }

  /* 3D do quadro: caixa, barramentos (A, B, C, N, PE), um disjuntor por circuito e os cabos saindo — a cor do cabo é a situação */
  function cena(r) {
    var itens = r.itens ? r.itens : [{ nome: "Circuito", r: r }];
    var n = itens.length, pitch = 9, larg = Math.max(50, n * pitch + 16), alt = 80, prof = 18;
    var sol = [], bar = [], rot = [];
    function box(x0, x1, y0, y1, z0, z1, cor, op) { sol.push({ base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: y0, y1: y1, cor: cor, opacidade: op == null ? 1 : op, grupo: "concreto" }); }
    var yq = 90;
    box(-larg / 2, larg / 2, yq, yq + alt, -prof / 2, -prof / 2 + 1.5, "#cfd6dd");            /* fundo */
    box(-larg / 2, -larg / 2 + 1.2, yq, yq + alt, -prof / 2, prof / 2, "#b8c2cc", 0.6);
    box(larg / 2 - 1.2, larg / 2, yq, yq + alt, -prof / 2, prof / 2, "#b8c2cc", 0.6);
    box(-larg / 2, larg / 2, yq + alt - 1.2, yq + alt, -prof / 2, prof / 2, "#b8c2cc", 0.6);
    box(-larg / 2, larg / 2, yq, yq + 1.2, -prof / 2, prof / 2, "#b8c2cc", 0.6);
    var coresBar = [["#c0392b", 58], ["#2c3e50", 53], ["#8e44ad", 48]];
    coresBar.forEach(function (k) { box(-larg / 2 + 4, larg / 2 - 4, yq + k[1], yq + k[1] + 2, -5, -3.5, k[0]); });
    box(-larg / 2 + 4, larg / 2 - 4, yq + 8, yq + 10, -5, -3.5, "#2d9cdb"); box(-larg / 2 + 4, larg / 2 - 4, yq + 4, yq + 6, -5, -3.5, "#27ae60");
    /* geral */
    box(-6, 6, yq + 64, yq + 74, -4, 4, "#34495e");
    var al = r.alimentador || (r.itens ? null : r);
    bar.push({ pontos: [[0, yq + alt + 40, 0], [0, yq + 74, 0]], phi: Math.max(12, Math.sqrt((al ? al.secao : 16)) * 3), cor: al ? al.cor : "#34495e", grupo: "aco", etapa: 0 });
    coresBar.forEach(function (k, i) { bar.push({ pontos: [[-4 + 4 * i, yq + 64, -1], [-4 + 4 * i, yq + k[1] + 1, -3]], phi: 8, cor: k[0], grupo: "aco", etapa: 1 }); });
    itens.forEach(function (it, i) {
      var x = -((n - 1) * pitch) / 2 + i * pitch, c = it.r, ok = c && c.ok;
      var polos = ok ? (c.e.sistema === "FN" ? 1 : (c.e.sistema === "FF" ? 2 : 3)) : 1;
      box(x - 3.6, x + 3.6, yq + 30, yq + 40, -4, -4 + 2 + polos * 1.6, "#ecf0f1");
      box(x - 1.2, x + 1.2, yq + 34, yq + 37, -4 + 2 + polos * 1.6, -4 + 3.4 + polos * 1.6, ok ? c.cor : "#d93025");
      bar.push({ pontos: [[x, yq + 40, -2], [x, yq + 48, -4]], phi: 6, cor: coresBar[i % 3][0], grupo: "aco", etapa: 2 });
      var saida = -((n - 1) * pitch * 1.8) / 2 + i * pitch * 1.8;
      bar.push({ pontos: [[x, yq + 30, -2], [x, yq + 12, -1], [x, yq - 4, 0], [saida, yq - 45, 0], [saida, 0, 0]], phi: Math.max(9, Math.sqrt(ok ? c.secao * c.nCabos : 2.5) * 3), cor: ok ? c.cor : "#d93025", grupo: "aco", etapa: 3 });
      if (n <= 8 || i % 2 === 0) rot.push({ x: saida, y: -8 - (i % 2) * 8, z: 6, texto: String(it.nome).slice(0, 16), escala: 0.45, grupo: "solo" });
    });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 4, alturaPeca: yq + alt, cargas: [], alvoY: yq + alt / 2 };
  }

  /* triângulo de potências antes e depois do banco de capacitores */
  function triangulo(r) {
    var W = 520, H = 280, x0 = 60, y0 = 230, k = Math.min(380 / r.P, 180 / Math.max(r.Q1, Math.abs(r.Q2), 1)), px = x0 + r.P * k;
    var s = T(10, 18, "Triângulo de potências", { b: 1, s: 13 }) + L(x0, y0, px, y0, "#1d2733", 2.5) + T((x0 + px) / 2, y0 + 16, "P = " + f1(r.P) + " kW", { a: "middle" });
    s += L(px, y0, px, y0 - r.Q1 * k, "#d93025", 2.5) + L(x0, y0, px, y0 - r.Q1 * k, "#d93025", 1.5, "6 4") + T(px + 8, y0 - r.Q1 * k + 10, "Q antes " + f1(r.Q1) + " kvar (fp " + f2(r.fp1) + ")", { s: 10, c: "#d93025" });
    s += L(x0, y0, px, y0 - r.Q2 * k, "#1f9d55", 2) + T(px + 8, y0 - r.Q2 * k - 4, "Q depois " + f1(r.Q2) + " kvar (fp " + f2(r.fpFinal) + ")", { s: 10, c: "#1f9d55" });
    s += L(px - 14, y0 - r.Q1 * k, px - 14, y0 - r.Q2 * k, "#2d6cdf", 4) + T(px - 22, y0 - (r.Q1 + r.Q2) * k / 2, "banco " + r.banco + " kvar", { a: "end", s: 11, c: "#2d6cdf", b: 1 });
    return svg(W, H, s);
  }

  var EleAlimDesenho = { unifilar: unifilar, curva: curva, cena: cena, triangulo: triangulo };
  global.EleAlimDesenho = EleAlimDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAlimDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
