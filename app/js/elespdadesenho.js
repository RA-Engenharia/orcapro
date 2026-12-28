/* =====================================================================
 * elespdadesenho.js — DESENHOS do SPDA (28/12/2026). Motor PURO (ES5): resultado do js/elespda.js → planta da cobertura,
 * elevação com a esfera rolante, gráfico do risco e a cena 3D (js/nativ3d.js, cm).
 * ===================================================================== */
(function (global) {
  "use strict";
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function L(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : "") + "/>"; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }
  var CU = "#b87333", DESC = "#c0392b", TERRA = "#27ae60", ESF = "#2d6cdf";

  function planta(r) {
    var e = r.e, W = 560, k = Math.min(440 / (e.L + 2), 320 / (e.W + 2)), ox = W / 2, oy = 40 + (e.W + 2) * k / 2, H = oy + (e.W + 2) * k / 2 + 70, i;
    function X(x) { return ox + x * k; } function Y(z) { return oy + z * k; }
    var s = T(10, 18, "Planta: captação, descidas e anel de aterramento", { b: 1, s: 13 });
    s += '<rect x="' + X(-e.L / 2 - 1) + '" y="' + Y(-e.W / 2 - 1) + '" width="' + (e.L + 2) * k + '" height="' + (e.W + 2) * k + '" fill="none" stroke="' + TERRA + '" stroke-width="1.6" stroke-dasharray="6 3"/>';
    s += '<rect x="' + X(-e.L / 2) + '" y="' + Y(-e.W / 2) + '" width="' + e.L * k + '" height="' + e.W * k + '" fill="#f1f3f5" stroke="' + CU + '" stroke-width="2.4"/>';
    if (r.malha) {
      for (i = 1; i < r.malha.mx; i++) s += L(X(-e.L / 2 + i * r.malha.dx), Y(-e.W / 2), X(-e.L / 2 + i * r.malha.dx), Y(e.W / 2), CU, 1.4);
      for (i = 1; i < r.malha.my; i++) s += L(X(-e.L / 2), Y(-e.W / 2 + i * r.malha.dy), X(e.L / 2), Y(-e.W / 2 + i * r.malha.dy), CU, 1.4);
    }
    (r.ligacoes || []).forEach(function (z) { s += L(X(-e.L / 2), Y(z), X(e.L / 2), Y(z), CU, 1.4); });
    r.hastes.forEach(function (p) { s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="4" fill="' + CU + '" stroke="#1d2733"/>'; });
    r.descidas.forEach(function (p) { s += '<rect x="' + (X(p[0]) - 4) + '" y="' + (Y(p[1]) - 4) + '" width="8" height="8" fill="' + DESC + '"/>'; if (r.lv > 0) s += '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="7" fill="none" stroke="' + TERRA + '" stroke-width="1.4"/>'; });
    s += T(X(0), Y(-e.W / 2 - 1) - 6, f1(e.L) + " m", { a: "middle", b: 1 }) + T(X(-e.L / 2 - 1) - 6, Y(0), f1(e.W) + " m", { a: "end", b: 1 });
    var ly = H - 34;
    s += L(20, ly - 4, 40, ly - 4, CU, 2.4) + T(46, ly, "captação" + (r.malha ? " (malha " + f1(r.malha.dx) + " × " + f1(r.malha.dy) + " m)" : ""), { s: 10 });
    s += '<rect x="250" y="' + (ly - 8) + '" width="8" height="8" fill="' + DESC + '"/>' + T(264, ly, r.nd + " descidas", { s: 10 });
    if (r.hastes.length) s += '<circle cx="380" cy="' + (ly - 4) + '" r="4" fill="' + CU + '"/>' + T(390, ly, r.hastes.length + " captores de " + f2(r.hHaste) + " m", { s: 10 });
    s += L(20, ly + 14, 40, ly + 14, TERRA, 1.6, "6 3") + T(46, ly + 18, "anel a 1 m das paredes, enterrado" + (r.lv > 0 ? " (+ haste " + f2(r.lv) + " m por descida)" : ""), { s: 10 });
    return svg(W, H, s);
  }

  /* elevação da fachada maior: esfera rolante apoiada no solo e no beiral e, com captores, entre dois deles */
  function elevacao(r) {
    var e = r.e, R = r.K.esfera, W = 620, H = 380, a = r.hastes.length ? e.L / (r.nx - 1) : e.L, h = r.hHaste;
    var xs = e.H < R ? -e.L / 2 - Math.sqrt(R * R - Math.pow(R - e.H, 2)) : -e.L / 2 - R;
    var minX = Math.min(xs - 2, -e.L / 2 - 4), maxX = e.L / 2 + 4, topo = e.H + Math.max(h, 1) + 6;
    var k = Math.min((W - 40) / (maxX - minX), (H - 80) / topo), ox = 20 - minX * k, oy = H - 40;
    function X(x) { return ox + x * k; } function Y(y) { return oy - y * k; }
    var s = T(10, 18, "Elevação com a esfera rolante de " + R + " m (classe " + r.classe + ")", { b: 1, s: 13 });
    s += L(10, Y(0), W - 10, Y(0), "#7f8c8d", 2);
    s += '<rect x="' + X(-e.L / 2) + '" y="' + Y(e.H) + '" width="' + e.L * k + '" height="' + e.H * k + '" fill="#eef1f4" stroke="#1d2733"/>';
    s += L(X(-e.L / 2), Y(e.H), X(e.L / 2), Y(e.H), CU, 3);
    /* arco da esfera encostada no solo e no beiral esquerdo (ou na fachada, se o prédio for mais alto que R) */
    var cx = e.H < R ? xs : -e.L / 2 - R, cy = R, pts = [], i, ang0 = -Math.PI / 2, ang1 = e.H < R ? Math.atan2(e.H - cy, -e.L / 2 - cx) : 0;
    for (i = 0; i <= 40; i++) { var t = ang0 + (ang1 - ang0) * i / 40; pts.push(X(cx + R * Math.cos(t)).toFixed(1) + "," + Y(cy + R * Math.sin(t)).toFixed(1)); }
    s += '<polyline points="' + pts.join(" ") + '" fill="none" stroke="' + ESF + '" stroke-width="1.8" stroke-dasharray="5 3"/>';
    if (r.hastes.length) {
      for (i = 0; i < r.nx; i++) { var px = -e.L / 2 + a * i; s += L(X(px), Y(e.H), X(px), Y(e.H + h), CU, 3); }
      if (a / 2 < R) {
        var zc = e.H + h + Math.sqrt(R * R - a * a / 4);
        for (i = 0; i < r.nx - 1; i++) {
          var xm = -e.L / 2 + a * (i + 0.5), t0 = Math.atan2(e.H + h - zc, -a / 2), t1 = Math.atan2(e.H + h - zc, a / 2), q = [];
          for (var j = 0; j <= 20; j++) { var tt = t0 + (t1 - t0) * j / 20; q.push(X(xm + R * Math.cos(tt)).toFixed(1) + "," + Y(zc + R * Math.sin(tt)).toFixed(1)); }
          s += '<polyline points="' + q.join(" ") + '" fill="none" stroke="' + ESF + '" stroke-width="1.8"/>';
        }
        if (isFinite(r.flecha)) s += T(X(0), Y(e.H + h) - 6, "flecha entre captores " + f2(r.flecha) + " m (na diagonal)", { a: "middle", s: 10, c: ESF });
      }
      if (!isFinite(r.flecha)) s += T(X(0), Y(e.H + h) - 6, "a esfera passa entre os captores (diagonal maior que o diâmetro)", { a: "middle", s: 10, c: DESC, b: 1 });
    }
    if (e.hObj > 0) s += '<rect x="' + X(-0.8) + '" y="' + Y(e.H + e.hObj) + '" width="' + 1.6 * k + '" height="' + e.hObj * k + '" fill="#9fb3c2" stroke="#1d2733"/>';
    s += T(X(e.L / 2) + 4, Y(e.H / 2), f1(e.H) + " m", { s: 10 }) + T(X(0), Y(0) + 16, f1(e.L) + " m", { a: "middle", s: 10 });
    return svg(W, H, s);
  }

  /* risco por classe, escala logarítmica, com a linha do tolerável */
  /* R1 de cada combinação de proteção avaliada, em escala logarítmica, com o limite de 10⁻⁵ (NBR 5419-2:2026) */
  /* ⚠ a barra começa depois do nome mais comprido (em negrito quando é o indicado) e o valor tem coluna própria: antes a barra
     cobria o fim de "…para NP II, sem SPDA" e a linha do tolerável riscava os números, na tela e no memorial */
  function riscoGrafico(r) {
    var W = 640, X0 = 290, y = 40, i, lo = Math.log(1e-8), hi = Math.log(1e-2);
    r.casos.forEach(function (c) { hi = Math.max(hi, Math.log(c.R1 * 2)); });
    function X(v) { return X0 + Math.max(0, (Math.log(Math.max(v, 1e-8)) - lo) / (hi - lo)) * 250; }
    var s = T(10, 18, "Risco de perda de vida R1 por proteção", { b: 1, s: 13 });
    for (i = 0; i < r.casos.length; i++) {
      var c = r.casos[i], ok = c.R1 <= r.RT1, cor = ok ? "#1f9d55" : "#d93025";
      s += T(10, y + 11, c.rot, { s: 10, b: c === r.indicado }) + '<rect x="' + X0 + '" y="' + y + '" width="' + Math.max(1, X(c.R1) - X0) + '" height="14" fill="' + cor + '"/>' + T(W - 10, y + 11, c.R1 > 0 ? (c.R1 / 1e-5 >= 0.01 ? f2(c.R1 / 1e-5) : "< 0,01") + " × 10⁻⁵" : "0", { a: "end", s: 10 });
      y += 22;
    }
    s += L(X(r.RT1), 32, X(r.RT1), y, "#1d2733", 1.6, "4 3") + T(X(r.RT1), y + 14, "tolerável 10⁻⁵", { a: "middle", s: 10 });
    return svg(W, y + 24, s);
  }

  function cena(r) {
    var e = r.e, sol = [], bar = [], rot = [], i, L2 = e.L * 50, W2 = e.W * 50, H = e.H * 100, h = r.hHaste * 100, R = r.K.esfera * 100;
    /* traço proporcional ao prédio: com 9 cm num galpão de 40 m os condutores sumiam na vista 3D */
    var phi = Math.max(80, Math.max(e.L, e.W, e.H) * 6), y = H + phi / 20;   /* phi em mm no visor, coordenadas em cm */
    sol.push({ base: [[-L2, -W2], [L2, -W2], [L2, W2], [-L2, W2]], y0: 0, y1: H, cor: "#cfd6dd", opacidade: 0.45, grupo: "concreto" });
    function barra(a, cor, et, d) { bar.push({ pontos: a, phi: d || phi, cor: cor, grupo: "aco", etapa: et }); }
    barra([[-L2, y, -W2], [L2, y, -W2], [L2, y, W2], [-L2, y, W2], [-L2, y, -W2]], CU, 2);
    if (r.malha) {
      for (i = 1; i < r.malha.mx; i++) { var x = -L2 + i * r.malha.dx * 100; barra([[x, y, -W2], [x, y, W2]], CU, 2); }
      for (i = 1; i < r.malha.my; i++) { var z = -W2 + i * r.malha.dy * 100; barra([[-L2, y, z], [L2, y, z]], CU, 2); }
    }
    (r.ligacoes || []).forEach(function (zl) { barra([[-L2, y, zl * 100], [L2, y, zl * 100]], CU, 2); });
    r.hastes.forEach(function (p) { barra([[p[0] * 100, H, p[1] * 100], [p[0] * 100, H + h, p[1] * 100]], CU, 3, phi * 1.4); });
    r.descidas.forEach(function (p) {
      var x = p[0] * 100 * (1 + 0.1 / Math.max(e.L, 1)), z = p[1] * 100 * (1 + 0.1 / Math.max(e.W, 1));
      barra([[p[0] * 100, y, p[1] * 100], [x, y, z], [x, -50, z], [x * (e.L + 2) / e.L, -50, z * (e.W + 2) / e.W]], DESC, 1);
      if (r.lv > 0) barra([[x * (e.L + 2) / e.L, -50, z * (e.W + 2) / e.W], [x * (e.L + 2) / e.L, -50 - r.lv * 100, z * (e.W + 2) / e.W]], TERRA, 0);
    });
    for (i = 1; i <= r.aneis; i++) { var ya = H * i / (r.aneis + 1); barra([[-L2, ya, -W2], [L2, ya, -W2], [L2, ya, W2], [-L2, ya, W2], [-L2, ya, -W2]], DESC, 1); }
    var ax = L2 + 100, az = W2 + 100;
    barra([[-ax, -50, -az], [ax, -50, -az], [ax, -50, az], [-ax, -50, az], [-ax, -50, -az]], TERRA, 0);
    /* a esfera rolante em corte: encostada no solo e no beiral, à esquerda, na fachada da frente */
    var xs = H < R ? -L2 - Math.sqrt(R * R - Math.pow(R - H, 2)) : -L2 - R, a0 = -Math.PI / 2, a1 = H < R ? Math.atan2(H - R, -L2 - xs) : 0, q = [];
    for (i = 0; i <= 32; i++) { var t = a0 + (a1 - a0) * i / 32; q.push([xs + R * Math.cos(t), R + R * Math.sin(t), W2]); }
    barra(q, ESF, 4, phi * 0.7);
    if (r.hastes.length && e.L / (r.nx - 1) / 2 < r.K.esfera) {
      var a = e.L / (r.nx - 1) * 100, zc = H + h + Math.sqrt(R * R - a * a / 4);
      for (i = 0; i < r.nx - 1; i++) {
        var xm = -L2 + a * (i + 0.5), t0 = Math.atan2(H + h - zc, -a / 2), t1 = Math.atan2(H + h - zc, a / 2), qq = [];
        for (var j = 0; j <= 16; j++) { var tt = t0 + (t1 - t0) * j / 16; qq.push([xm + R * Math.cos(tt), zc + R * Math.sin(tt), W2]); }
        barra(qq, ESF, 4, phi * 0.7);
      }
    }
    if (e.hObj > 0) sol.push({ base: [[-80, -60], [80, -60], [80, 60], [-80, 60]], y0: H, y1: H + e.hObj * 100, cor: "#7c99ad", grupo: "concreto" });
    rot.push({ x: L2, y: H + h + 120, z: W2, texto: "SPDA classe " + r.classe + " · " + r.nd + " descidas", escala: 0.8, grupo: "solo" });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 5, alturaPeca: H + h, cargas: [] };
  }

  var EleSpdaDesenho = { planta: planta, elevacao: elevacao, risco: riscoGrafico, cena: cena };
  global.EleSpdaDesenho = EleSpdaDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleSpdaDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
