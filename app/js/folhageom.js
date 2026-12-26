/* =====================================================================
 * folhageom.js — GEOMETRIA DA FOLHA (26/12/2026): o motor PURO (ES5, sem DOM) das ferramentas de desenho manual da folha:
 * arco por 3 pontos, hachura recortada no contorno, encaixe (ponta, meio, centro, interseção, borda), orto, medida digitada.
 * Tudo em mm de PAPEL, com y para BAIXO. ⚠ Ângulo sempre no sentido do desenho técnico (anti-horário na tela, 0° para a direita):
 * é o mesmo do DXF, e a troca de sinal do y acontece só aqui.
 * A hachura vira LINHA DE VERDADE (não <pattern>): o PDF vetorial troca pattern por cinza e o DXF não o conhece; com linhas,
 * tela, PDF e DXF mostram o mesmo desenho.
 * Teste: node tools/test-folha-formas.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { var n = +v; return isFinite(n) ? n : d; }
  function r3(v) { var n = Math.round(v * 1000) / 1000; return n === 0 ? 0 : n; }
  function dist(a, b) { var dx = b[0] - a[0], dy = b[1] - a[1]; return Math.sqrt(dx * dx + dy * dy); }
  function angulo(c, p) { var a = Math.atan2(-(p[1] - c[1]), p[0] - c[0]) * 180 / Math.PI; return a < 0 ? a + 360 : a; }
  function polar(c, r, graus) { var a = graus * Math.PI / 180; return [r3(c[0] + r * Math.cos(a)), r3(c[1] - r * Math.sin(a))]; }
  function volta(a) { a = a % 360; return a < 0 ? a + 360 : a; }

  /* ------------------------------------------------------------ arco: começa em p1, passa por p2, termina em p3 */
  function arco3(p1, p2, p3) {
    var ax = p1[0], ay = p1[1], bx = p2[0], by = p2[1], cx = p3[0], cy = p3[1];
    var d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-6) return null;   /* os três em linha reta: não há círculo */
    var a2 = ax * ax + ay * ay, b2 = bx * bx + by * by, c2 = cx * cx + cy * cy;
    var c = [(a2 * (by - cy) + b2 * (cy - ay) + c2 * (ay - by)) / d, (a2 * (cx - bx) + b2 * (ax - cx) + c2 * (bx - ax)) / d];
    var r = dist(c, p1), s = angulo(c, p1), m = angulo(c, p2), e = angulo(c, p3);
    var passa = volta(m - s) <= volta(e - s);   /* indo no anti-horário de p1 a p3, passa por p2? */
    var a0 = passa ? s : e, a1 = passa ? e : s;
    return { x: c[0], y: c[1], r: r, a0: a0, a1: a1 };
  }
  function arcoPontos(q, passoGraus) {
    var sw = volta(q.a1 - q.a0) || 360, n = Math.max(2, Math.ceil(sw / (passoGraus || 5))), out = [];
    for (var i = 0; i <= n; i++) out.push(polar([q.x, q.y], q.r, q.a0 + sw * i / n));
    return out;
  }
  function caixa(pts) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (var i = 0; i < pts.length; i++) { var p = pts[i]; if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < y0) y0 = p[1]; if (p[1] > y1) y1 = p[1]; }
    return pts.length ? { x: x0, y: y0, w: x1 - x0, h: y1 - y0 } : { x: 0, y: 0, w: 0, h: 0 };
  }
  /* a caixa do arco: as duas pontas e os quadrantes que ele atravessa */
  function caixaArco(q) {
    var pts = [polar([q.x, q.y], q.r, q.a0), polar([q.x, q.y], q.r, q.a1)], sw = volta(q.a1 - q.a0) || 360;
    [0, 90, 180, 270].forEach(function (g) { if (volta(g - q.a0) <= sw) pts.push(polar([q.x, q.y], q.r, g)); });
    return caixa(pts);
  }

  function dentro(p, pol) {
    var d = false;
    for (var i = 0, j = pol.length - 1; i < pol.length; j = i++) {
      var a = pol[i], b = pol[j];
      if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) d = !d;
    }
    return d;
  }
  function giro(p, graus) { var a = graus * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }

  /* linhas paralelas de um contorno. dir = direção das linhas (graus, horário na tela). A fase é presa à ORIGEM DO PAPEL:
     duas hachuras vizinhas continuam alinhadas. Regra par-ímpar (contorno côncavo não vaza). */
  function varrer(pol, dir, passo) {
    var R = pol.map(function (p) { return giro(p, -dir); }), c = caixa(R), out = [];
    var k0 = Math.ceil(c.y / passo - 1e-9), k1 = Math.floor((c.y + c.h) / passo + 1e-9);
    for (var k = k0; k <= k1; k++) {
      var y = k * passo + 1e-7, xs = [];
      for (var i = 0, j = R.length - 1; i < R.length; j = i++) {
        var a = R[i], b = R[j];
        if ((a[1] > y) !== (b[1] > y)) xs.push(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]));
      }
      xs.sort(function (u, v) { return u - v; });
      for (var m = 0; m + 1 < xs.length; m += 2) {
        if (xs[m + 1] - xs[m] < 0.05) continue;
        var p = giro([xs[m], y], dir), q = giro([xs[m + 1], y], dir);
        out.push([r3(p[0]), r3(p[1]), r3(q[0]), r3(q[1])]);
      }
    }
    return out;
  }

  /* ⚠ os NOMES são os mesmos dos padrões das vistas (BimAnot2D.PADROES): o teste confere. Passo em mm de papel. */
  var PADROES = {
    "Diagonal ascendente": { linhas: [45], passo: 1.5 }, "Diagonal descendente": { linhas: [-45], passo: 1.5 },
    "Hachura cruzada": { linhas: [0, 90], passo: 2.0 }, "Hachura cruzada diagonal": { linhas: [45, -45], passo: 2.0 },
    "Alvenaria - Tijolo": { linhas: [45], passo: 1.0 }, "Concreto": { concreto: true, passo: 4.0 }, "Areia": { pontos: true, passo: 1.6 },
    "Terra": { terra: true, passo: 3.0 }, "Madeira 1": { madeira: true, passo: 2.4 }, "Aço": { linhas: [45], passo: 0.6 },
    "Isolamento - Rígido": { linhas: [60, -60], passo: 3.0 }, "Argamassa-Gesso": { pontos: true, passo: 0.9 },
    "<Preenchimento sólido>": { solido: true }, "Cinza claro (RA)": { cinza: true }
  };
  var TETO_TRACOS = 3000;   /* uma hachura fina numa área grande não pode estourar o arquivo: o passo dobra até caber */
  function hachura(nome, pol, fator, angExtra) {
    var P = PADROES[nome] || PADROES["Diagonal ascendente"], o = { linhas: [], pontos: [], polis: [], solido: !!P.solido, cinza: !!P.cinza };
    if (!pol || pol.length < 3 || P.solido || P.cinza) return o;
    var g = (P.passo || 1.5) * Math.max(0.25, Math.min(8, num(fator, 1))), c = caixa(pol), ex = num(angExtra, 0);
    while (c.w * c.h / (g * g) * (P.linhas ? 0.15 : 4) > TETO_TRACOS) g *= 2;
    if (P.linhas) {
      P.linhas.forEach(function (a) { o.linhas = o.linhas.concat(varrer(pol, 90 + a - ex, g)); });
      return o;
    }
    /* padrões de motivo: o motivo repete numa grade presa à origem; só entra o que fica INTEIRO dentro do contorno */
    var i0 = Math.floor(c.x / g), i1 = Math.floor((c.x + c.w) / g), j0 = Math.floor(c.y / g), j1 = Math.floor((c.y + c.h) / g);
    function todos(pts) { for (var i = 0; i < pts.length; i++) if (!dentro(pts[i], pol)) return false; return true; }
    function traco(pts) { if (todos(pts)) o.polis.push(pts.map(function (p) { return [r3(p[0]), r3(p[1])]; })); }
    function ponto(x, y, r) { if (dentro([x, y], pol)) o.pontos.push({ x: r3(x), y: r3(y), r: r3(r) }); }
    for (var i = i0; i <= i1; i++) for (var j = j0; j <= j1; j++) {
      var x = i * g, y = j * g, at = function (u, v) { return [x + u * g, y + v * g]; };
      if (P.concreto) {
        ponto(x + 0.2 * g, y + 0.3 * g, g * 0.05); ponto(x + 0.7 * g, y + 0.75 * g, g * 0.04);
        traco([at(0.55, 0.15), at(0.71, 0.2), at(0.61, 0.33), at(0.55, 0.15)]);
        traco([at(0.12, 0.7), at(0.24, 0.64), at(0.26, 0.78), at(0.12, 0.7)]);
      } else if (P.pontos) {
        [[0.15, 0.2], [0.6, 0.1], [0.4, 0.55], [0.85, 0.5], [0.2, 0.85], [0.7, 0.85]].forEach(function (q) { ponto(x + q[0] * g, y + q[1] * g, g * 0.04); });
      } else if (P.terra) {
        traco([at(0.1, 0.3), at(0.4, 0.3)]); traco([at(0.15, 0.42), at(0.35, 0.42)]); traco([at(0.55, 0.78), at(0.85, 0.78)]); traco([at(0.6, 0.9), at(0.8, 0.9)]);
      } else if (P.madeira) {
        [0.3, 0.8].forEach(function (v) { var w = []; for (var k = 0; k <= 8; k++) w.push(at(k / 8, v - 0.1 * Math.sin(k / 8 * 2 * Math.PI))); traco(w); });
      }
    }
    return o;
  }

  /* ------------------------------------------------------------ encaixe */
  function cruzar(a, b, c, d) {
    var r = [b[0] - a[0], b[1] - a[1]], s = [d[0] - c[0], d[1] - c[1]], den = r[0] * s[1] - r[1] * s[0];
    if (Math.abs(den) < 1e-9) return null;
    var t = ((c[0] - a[0]) * s[1] - (c[1] - a[1]) * s[0]) / den, u = ((c[0] - a[0]) * r[1] - (c[1] - a[1]) * r[0]) / den;
    if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) return null;
    return [a[0] + t * r[0], a[1] + t * r[1]];
  }
  function projetar(p, a, b) {
    var dx = b[0] - a[0], dy = b[1] - a[1], l = dx * dx + dy * dy, t = l ? ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / l : 0;
    t = Math.max(0, Math.min(1, t)); return [a[0] + t * dx, a[1] + t * dy];
  }
  var TIPO_ENCAIXE = { ponta: "Ponta", meio: "Meio", centro: "Centro", inter: "Interseção", borda: "Borda" };
  /* alvos = { pts: [{ p:[x,y], t }], segs: [{ a, b, borda }] } → { p, t } | null. Ponto notável vence a borda lisa. */
  function encaixar(p, alvos, tol) {
    var best = null, bd = tol;
    function tenta(q, t, peso) { var d = dist(p, q) * (peso || 1); if (d <= bd) { bd = d; best = { p: [r3(q[0]), r3(q[1])], t: t }; } }
    (alvos.pts || []).forEach(function (q) { tenta(q.p, q.t, q.t === "meio" || q.t === "centro" ? 1.02 : 1); });
    var perto = (alvos.segs || []).filter(function (s) { return dist(p, projetar(p, s.a, s.b)) <= tol; }).slice(0, 40);
    for (var i = 0; i < perto.length; i++) for (var j = i + 1; j < perto.length; j++) { var x = cruzar(perto[i].a, perto[i].b, perto[j].a, perto[j].b); if (x) tenta(x, "inter", 1.01); }
    if (best) return best;
    bd = tol;
    perto.forEach(function (s) { if (s.borda) tenta(projetar(p, s.a, s.b), "borda"); });
    return best;
  }
  function alvosRet(al, x, y, w, h) {
    var c = [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    for (var i = 0; i < 4; i++) { var a = c[i], b = c[(i + 1) % 4]; al.pts.push({ p: a, t: "ponta" }); al.pts.push({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t: "meio" }); al.segs.push({ a: a, b: b, borda: true }); }
    al.pts.push({ p: [x + w / 2, y + h / 2], t: "centro" });
  }
  function alvosPrim(al, q) {
    function seg(a, b) { al.segs.push({ a: a, b: b, borda: true }); al.pts.push({ p: a, t: "ponta" }); al.pts.push({ p: b, t: "ponta" }); al.pts.push({ p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], t: "meio" }); }
    if (q.t === "linha") seg([q.p[0], q.p[1]], [q.p[2], q.p[3]]);
    else if (q.t === "poli") {
      if (q.curva) { q.pts.forEach(function (p, i) { if (i) al.segs.push({ a: q.pts[i - 1], b: p, borda: true }); }); return; }   /* curva desenhada por pontos: só a borda */
      for (var i = 0; i + 1 < q.pts.length; i++) seg(q.pts[i], q.pts[i + 1]);
      if (q.fechada && q.pts.length > 2) seg(q.pts[q.pts.length - 1], q.pts[0]);
    } else if (q.t === "circulo") {
      al.pts.push({ p: [q.x, q.y], t: "centro" });
      [0, 90, 180, 270].forEach(function (g) { al.pts.push({ p: polar([q.x, q.y], q.r, g), t: "ponta" }); });
    } else if (q.t === "arco") {
      var P = arcoPontos(q, 5); al.pts.push({ p: [q.x, q.y], t: "centro" }); al.pts.push({ p: P[0], t: "ponta" }); al.pts.push({ p: P[P.length - 1], t: "ponta" }); al.pts.push({ p: polar([q.x, q.y], q.r, q.a0 + (volta(q.a1 - q.a0) || 360) / 2), t: "meio" });
      P.forEach(function (p, i) { if (i) al.segs.push({ a: P[i - 1], b: p, borda: true }); });
    }
  }

  function orto(base, p) { return Math.abs(p[0] - base[0]) >= Math.abs(p[1] - base[1]) ? [p[0], base[1]] : [base[0], p[1]]; }

  /* medida digitada: "25" · "25,5" · "25<45" · "2,5m" · "2,5 m<30" (m/cm = medida REAL, na escala da vista embaixo) · "40;25" (duas medidas) */
  function lerMedida(s) {
    var m = /^\s*(\d+(?:[.,]\d+)?|[.,]\d+)\s*(mm|cm|m)?\s*(?:<\s*(-?\d+(?:[.,]\d+)?))?\s*(?:;\s*(\d+(?:[.,]\d+)?)\s*)?$/i.exec(String(s == null ? "" : s));
    if (!m) return null;
    var f = function (x) { return parseFloat(String(x).replace(",", ".")); }, u = (m[2] || "").toLowerCase(), v = f(m[1]);
    if (!(v > 0)) return null;
    return { v: u === "cm" ? v / 100 : v, real: u === "m" || u === "cm", ang: m[3] != null ? f(m[3]) : null, v2: m[4] != null ? (u === "cm" ? f(m[4]) / 100 : f(m[4])) : null };
  }
  /* mm de papel de uma medida digitada; real sem escala = null (a tela avisa) */
  function emPapel(valor, real, escala) { return real ? (escala > 0 ? valor * 1000 / escala : null) : valor; }
  function fmt(v, casas) { return (Math.round(v * Math.pow(10, casas)) / Math.pow(10, casas)).toFixed(casas).replace(".", ","); }

  var FolhaGeom = { r3: r3, dist: dist, angulo: angulo, polar: polar, volta: volta, arco3: arco3, arcoPontos: arcoPontos, caixa: caixa, caixaArco: caixaArco, dentro: dentro, varrer: varrer,
    PADROES: PADROES, hachura: hachura, cruzar: cruzar, projetar: projetar, encaixar: encaixar, alvosRet: alvosRet, alvosPrim: alvosPrim, TIPO_ENCAIXE: TIPO_ENCAIXE, orto: orto, lerMedida: lerMedida, emPapel: emPapel, fmt: fmt };
  global.FolhaGeom = FolhaGeom;
  if (typeof module !== "undefined" && module.exports) module.exports = FolhaGeom;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
