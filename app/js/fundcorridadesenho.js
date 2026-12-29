/* =====================================================================
 * fundcorridadesenho.js — desenhos (SVG) da sapata corrida, da sapata de divisa com viga de equilíbrio e da sapata
 * associada: planta, corte e diagramas V/M. Motor PURO (ES5): recebe o resultado do FundCorrida. Cotas em cm.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  var CINZA = "#5f6b78", ACO = "#c0392b", CONC = "#e9ecef", BIELA = "#1b4f8a";
  function linha(x1, y1, x2, y2, cor, esp, extra) { return '<line x1="' + r1(x1) + '" y1="' + r1(y1) + '" x2="' + r1(x2) + '" y2="' + r1(y2) + '" stroke="' + cor + '" stroke-width="' + (esp || 1) + '"' + (extra || "") + "/>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function poli(pts, fill, stroke, esp) { return '<polygon points="' + pts.map(function (p) { return r1(p[0]) + "," + r1(p[1]); }).join(" ") + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (esp || 1) + '"/>'; }
  function circ(x, y, r, fill, stroke) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>'; }
  function cotaH(x1, x2, y, s) { return linha(x1, y, x2, y, CINZA) + linha(x1, y - 4, x1, y + 4, CINZA) + linha(x2, y - 4, x2, y + 4, CINZA) + texto((x1 + x2) / 2, y - 4, s); }
  function cotaV(y1, y2, x, s) { return linha(x, y1, x, y2, CINZA) + linha(x - 4, y1, x + 4, y1, CINZA) + linha(x - 4, y2, x + 4, y2, CINZA) + '<text transform="translate(' + r1(x - 4) + "," + r1((y1 + y2) / 2) + ') rotate(-90)" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#1d2733">' + s + "</text>"; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function barrasDe(p) { return p.barras || p.copias.map(function (c) { return p.pontos.map(function (v) { return [v[0] + c[0], v[1] + c[1], v[2] + c[2]]; }); }); }

  function ret(x, y, w, h, fill, stroke, esp) { return poli([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, stroke || "#1d2733", esp || 1.2); }

  function corridaCorte(res) {
    var d = res.dims, k = 380 / Math.max(d.A, 2 * d.h), W = d.A * k + 120, base = 30 + (d.h + 45) * k, x0 = 60;
    function P(x, y) { return [x0 + x * k, base - y * k]; }
    var a = d.A / 2 - d.ap / 2 - 3, c = poli([P(0, 0), P(d.A, 0), P(d.A, d.h0), P(d.A - a, d.h), P(a, d.h), P(0, d.h0)], CONC, "#1d2733", 1.4);
    c += poli([P(d.A / 2 - d.ap / 2, d.h), P(d.A / 2 + d.ap / 2, d.h), P(d.A / 2 + d.ap / 2, d.h + 45), P(d.A / 2 - d.ap / 2, d.h + 45)], "#dfe3e8", CINZA);
    var y = d.cob + 0.6, i, n = Math.max(2, Math.floor((d.A - 2 * d.cob) / res.dist.s) + 1), p = d.h0 - 6;
    c += '<polyline points="' + [P(d.cob, p), P(d.cob, y), P(d.A - d.cob, y), P(d.A - d.cob, p)].map(function (q) { return r1(q[0]) + "," + r1(q[1]); }).join(" ") + '" fill="none" stroke="' + ACO + '" stroke-width="2"/>';
    for (i = 0; i < n; i++) { var q = P(d.cob + 1 + i * (d.A - 2 * d.cob - 2) / (n - 1), y + 1.4); c += circ(q[0], q[1], 2.2, ACO, ACO); }
    c += texto(x0 + d.A * k / 2, P(0, d.h + 45)[1] - 6, "parede " + fmt(d.ap) + " cm");
    c += cotaH(P(0, 0)[0], P(d.A, 0)[0], base + 22, "A = " + fmt(d.A));
    c += cotaV(P(0, d.h)[1], P(0, 0)[1], 30, "h = " + fmt(d.h));
    c += cotaV(P(0, d.h0)[1], P(0, 0)[1], W - 30, "h0 = " + fmt(d.h0));
    c += texto(x0 + d.A * k / 2, base + 40, "CORTE — principal φ" + fmt(res.barras.phi, 1) + " c/" + fmt(res.barras.s) + " · distribuição φ" + fmt(res.dist.phi, 1) + " c/" + fmt(res.dist.s));
    return svg(W, base + 52, c, "Corte da sapata corrida");
  }

  function divisaPlanta(res) {
    var d = res.dims, s2 = res.sapata2 && res.sapata2.ok ? res.sapata2.dims : null, L = d.z + d.bp1 / 2 + d.f + (s2 ? s2.A / 2 : 60);
    var alt = Math.max(d.A1, s2 ? s2.B : 100), k = Math.min(560 / L, 330 / alt), x0 = 40 + (d.bp1 / 2 + d.f) * k, cy = 30 + alt * k / 2;
    function X(x) { return x0 + x * k; } function Y(z) { return cy + z * k; }
    var xDiv = -d.bp1 / 2 - d.f, c = "";
    c += linha(X(xDiv), 8, X(xDiv), 40 + alt * k, "#b3261e", 1.4, ' stroke-dasharray="9 4 2 4"') + texto(X(xDiv) + 4, 16, "divisa", ' text-anchor="start"');
    c += ret(X(xDiv), Y(-d.A1 / 2), d.B1 * k, d.A1 * k, CONC);
    if (s2) c += ret(X(d.z - s2.A / 2), Y(-s2.B / 2), s2.A * k, s2.B * k, CONC);
    c += ret(X(xDiv), Y(-d.bw / 2), (d.z - xDiv) * k, d.bw * k, "rgba(27,79,138,0.14)", "#1b4f8a");
    c += ret(X(-d.bp1 / 2), Y(-d.ap1 / 2), d.bp1 * k, d.ap1 * k, "#8b97a6") + ret(X(d.z - d.ap2 / 2), Y(-d.bp2 / 2), d.ap2 * k, d.bp2 * k, "#8b97a6");
    c += texto(X(0), Y(-d.ap1 / 2) - 4, "P1") + texto(X(d.z), Y(-d.bp2 / 2) - 4, "P2") + texto(X(d.z / 2 + d.B1 / 2), Y(0) + 4, "viga " + fmt(d.bw) + "×" + fmt(d.h));
    c += cotaH(X(0), X(d.z), 42 + alt * k, "z = " + fmt(d.z)) + cotaH(X(xDiv), X(xDiv + d.B1), 62 + alt * k, "B1 = " + fmt(d.B1));
    c += cotaV(Y(-d.A1 / 2), Y(d.A1 / 2), 24, "A1 = " + fmt(d.A1));
    c += texto(X(d.z / 2), 82 + alt * k, "PLANTA — sapata de divisa P1, viga de equilíbrio e sapata P2" + (s2 ? " " + fmt(s2.A) + "×" + fmt(s2.B) + " h=" + fmt(s2.h) : ""));
    return svg(Math.max(640, X(L) + 40), 92 + alt * k, c, "Planta da divisa com viga de equilíbrio");
  }
  /* diagrama simples: pontos [{x, v}] num eixo horizontal; positivo para baixo quando momento (tração embaixo) */
  function diagrama(pts, W, titulo, un, sinal) {
    var xmax = pts[pts.length - 1].x, vmax = 1e-9, i; for (i = 0; i < pts.length; i++) vmax = Math.max(vmax, Math.abs(pts[i].v));
    var kx = (W - 80) / xmax, ky = 55 / vmax, y0 = 75;
    var poly = [[40, y0]].concat(pts.map(function (p) { return [40 + p.x * kx, y0 + sinal * p.v * ky]; })).concat([[40 + xmax * kx, y0]]);
    var c = poli(poly, "rgba(27,79,138,0.14)", "#1b4f8a", 1.4) + linha(40, y0, W - 40, y0, "#1d2733", 1.2);
    var mn = pts[0], mx = pts[0]; pts.forEach(function (p) { if (p.v < mn.v) mn = p; if (p.v > mx.v) mx = p; });
    [mn, mx].forEach(function (p) { if (Math.abs(p.v) > 1e-6) c += texto(40 + p.x * kx, y0 + sinal * p.v * ky + (sinal * p.v > 0 ? 12 : -4), fmt(p.v, 0)); });
    c += texto(W / 2, 148, titulo + " (" + un + ")");
    return svg(W, 156, c, titulo);
  }
  function divisaDiagramas(res) {
    var e = res.esforcos, d = res.dims, pts = [], i, n = 60, p = e.p, q1 = e.q1;
    for (i = 0; i <= n; i++) {
      var x = d.z * i / n, V, M;
      if (x <= d.bp1) { V = x * (p - q1); M = x * x / 2 * (p - q1); }
      else if (x <= d.B1) { V = p * x - q1 * d.bp1; M = p * x * x / 2 - q1 * d.bp1 * (x - d.bp1 / 2); }
      else { V = p * d.B1 - q1 * d.bp1; M = p * d.B1 * (x - d.B1 / 2) - q1 * d.bp1 * (x - d.bp1 / 2); }
      pts.push({ x: x, V: V, M: M });
    }
    return [diagrama(pts.map(function (q) { return { x: q.x, v: q.V }; }), 620, "Cortante na viga, a partir da face do P1", "kN", -1),
      diagrama(pts.map(function (q) { return { x: q.x, v: q.M / 100 }; }), 620, "Momento fletor na viga (tração em cima)", "kN·m", 1)];
  }

  function assocPlanta(res) {
    var d = res.dims, B1 = d.B1 || d.B, B2 = d.B2 || d.B, Bm = Math.max(B1, B2), k = Math.min(560 / d.A, 280 / Bm), x0 = 70, y0 = 30, W = d.A * k + 150;
    function X(x) { return x0 + x * k; } function Y(z) { return y0 + (z + Bm / 2) * k; }
    function larg(x) { return B1 + (B2 - B1) * x / d.A; }
    var c = poli([[X(0), Y(-B1 / 2)], [X(d.A), Y(-B2 / 2)], [X(d.A), Y(B2 / 2)], [X(0), Y(B1 / 2)]], CONC, "#1d2733", 1.2);
    if (res.comVR) {
      c += ret(X(0), Y(-d.bw / 2), d.A * k, d.bw * k, "rgba(27,79,138,0.14)", BIELA, 1);
      c += texto(X(d.A / 2), Y(-d.bw / 2) - 5, "viga de rigidez " + fmt(d.bw) + " × " + fmt(d.hv));
    } else res.faixas.forEach(function (f, i) {
      var a = i === 0 && d.x1 - d.ap1 / 2 < d.d / 2 ? 0 : f.x - f.w / 2, z = Math.min(d.A, f.x + f.w / 2);
      c += poli([[X(a), Y(-larg(a) / 2)], [X(z), Y(-larg(z) / 2)], [X(z), Y(larg(z) / 2)], [X(a), Y(larg(a) / 2)]], "rgba(192,57,43,0.08)", ACO, 0.8);
    });
    c += ret(X(d.x1 - d.ap1 / 2), Y(-d.bp1 / 2), d.ap1 * k, d.bp1 * k, "#8b97a6") + ret(X(d.x2 - d.ap2 / 2), Y(-d.bp2 / 2), d.ap2 * k, d.bp2 * k, "#8b97a6");
    c += texto(X(d.x1), Y(d.bp1 / 2) + 13, "P1") + texto(X(d.x2), Y(d.bp2 / 2) + 13, "P2");
    var baixo = y0 + Bm * k;
    c += cotaH(X(d.x1), X(d.x2), baixo + 18, fmt(d.z)) + cotaH(X(0), X(d.A), baixo + 40, "A = " + fmt(d.A));
    if (res.forma === "trapezoidal") c += cotaV(Y(-B1 / 2), Y(B1 / 2), 34, "B1 = " + fmt(B1)) + cotaV(Y(-B2 / 2), Y(B2 / 2), W - 30, "B2 = " + fmt(B2));
    else c += cotaV(y0, baixo, 34, "B = " + fmt(d.B));
    c += texto(X(d.A / 2), baixo + 58, "PLANTA — " + (res.comVR ? "sapata armada na transversal a partir da viga" : "faixas sob os pilares com armadura transversal calculada") + " · h = " + fmt(d.h));
    return svg(W, baixo + 68, c, "Planta da sapata associada");
  }
  function assocDiagramas(res) {
    var D = res.esforcos.diagrama;
    return [diagrama(D.map(function (q) { return { x: q.x, v: q.V }; }), 620, "Cortante longitudinal", "kN", -1),
      diagrama(D.map(function (q) { return { x: q.x, v: q.M / 100 }; }), 620, "Momento longitudinal (negativo = tração em cima)", "kN·m", 1)];
  }

  function figuras(res) {
    if (res.tipo === "divisa") { var dd = divisaDiagramas(res); return [{ titulo: "Planta", svg: divisaPlanta(res) }, { titulo: "Cortante", svg: dd[0] }, { titulo: "Momento", svg: dd[1] }]; }
    if (res.tipo === "associada") { var da = assocDiagramas(res); return [{ titulo: "Planta", svg: assocPlanta(res) }, { titulo: "Cortante", svg: da[0] }, { titulo: "Momento", svg: da[1] }]; }
    return [{ titulo: "Corte", svg: corridaCorte(res) }];
  }

  var FundCorridaDesenho = { figuras: figuras };
  global.FundCorridaDesenho = FundCorridaDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = FundCorridaDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
