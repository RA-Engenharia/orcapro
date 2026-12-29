/* =====================================================================
 * elefvdesenho.js — DESENHOS do fotovoltaico (28/12/2026). Motor PURO (ES5): resultado do js/elefv.js → planta do telhado com as
 * strings, diagrama unifilar, geração por mês e a cena 3D (js/nativ3d.js, cm; phi das barras em mm).
 * ===================================================================== */
(function (global) {
  "use strict";
  function qtos(n, um, varios) { return n + " " + (n === 1 ? um : varios); }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f1(v) { return (Math.round(v * 10) / 10).toFixed(1).replace(".", ","); }
  function f2(v) { return (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  function T(x, y, s, o) { o = o || {}; return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 11) + '" text-anchor="' + (o.a || "start") + '" fill="' + (o.c || "#1d2733") + '"' + (o.b ? ' font-weight="bold"' : "") + ">" + esc(s) + "</text>"; }
  function L(x1, y1, x2, y2, c, w, d) { return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + (c || "#1d2733") + '" stroke-width="' + (w || 1.5) + '"' + (d ? ' stroke-dasharray="' + d + '"' : "") + "/>"; }
  function R(x, y, w, h, fill, st) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + (fill || "none") + '" stroke="' + (st || "#1d2733") + '"/>'; }
  function svg(w, h, corpo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" width="100%" style="max-width:' + w + 'px;background:#fff;font-family:Arial,Helvetica,sans-serif">' + corpo + "</svg>"; }
  var CORES = ["#1f4e8c", "#8c3b1f", "#1f7a4c", "#6b3fa0", "#a07a12", "#126e82", "#9b2743", "#4d5a66"];
  function cor(s) { return CORES[s % CORES.length]; }

  /* posição de cada módulo (m, centro do telhado na origem), fileira a fileira em zigue-zague, que é a ordem da fiação */
  function posicoes(r) {
    var t = r.telhado, e = r.e, out = [], i;
    var mw = t ? t.mw : 1.13, mh = t ? t.mh : 2.28, g = t ? t.gap : 0.02;
    var cols = t && t.cols > 0 ? t.cols : Math.ceil(Math.sqrt(r.n * 2)), passo = t ? t.passo : mh + g;
    var linhas = Math.ceil(r.n / cols), maxCabe = t ? t.capacidade : r.n;
    var rl = t ? e.rl : cols * (mw + g) + 1, rw = t ? e.rw : linhas * passo + 1, m = t ? e.margem : 0.5;
    for (i = 0; i < Math.min(r.n, maxCabe); i++) {
      var ln = Math.floor(i / cols), col = i % cols; if (ln % 2) col = cols - 1 - col;
      out.push({ x: -rl / 2 + m + col * (mw + g), z: -rw / 2 + m + ln * passo, w: mw, h: t ? t.proj : mh, s: Math.floor(i / r.ns), i: i });
    }
    return { itens: out, rl: rl, rw: rw, fora: r.n - out.length, mh: mh };
  }

  function planta(r) {
    var p = posicoes(r), W = 600, k = Math.min(520 / p.rl, 360 / p.rw), ox = 40, oy = 36, H = oy + p.rw * k + 70;
    function X(x) { return ox + (x + p.rl / 2) * k; } function Y(z) { return oy + (z + p.rw / 2) * k; }
    var s = T(10, 18, "Planta do telhado: " + qtos(r.n, "módulo", "módulos") + " em " + qtos(r.nstr, "string", "strings") + " de " + r.ns, { b: 1, s: 13 });
    s += R(X(-p.rl / 2), Y(-p.rw / 2), p.rl * k, p.rw * k, "#f1f3f5");
    p.itens.forEach(function (m) {
      s += R(X(m.x), Y(m.z), m.w * k, m.h * k, cor(m.s), "#fff");
      if (m.w * k > 16) s += T(X(m.x + m.w / 2), Y(m.z + m.h / 2) + 3, "S" + (m.s + 1), { a: "middle", s: 9, c: "#fff" });
    });
    s += T(X(0), Y(p.rw / 2) + 16, f1(p.rl) + " m", { a: "middle", b: 1 }) + T(X(-p.rl / 2) - 6, Y(0), f1(p.rw) + " m", { a: "end", b: 1 });
    if (!r.telhado) s += T(10, H - 8, "Arranjo esquemático: informe o telhado e o tamanho do módulo para posicionar de verdade.", { s: 10, c: "#b45309" });
    else if (p.fora > 0) s += T(10, H - 8, (p.fora === 1 ? "Não cabe " : "Não cabem ") + qtos(p.fora, "módulo", "módulos") + " nesta área.", { s: 11, c: "#d93025", b: 1 });
    var i, x = 10;
    for (i = 0; i < Math.min(r.nstr, 8); i++) { s += R(x, H - 36, 10, 10, cor(i), cor(i)) + T(x + 14, H - 27, "S" + (i + 1), { s: 10 }); x += 52; }
    return svg(W, H, s);
  }

  /* ⚠ um ramo por MPPT: strings de MPPTs diferentes NUNCA se unem (unidas, o fusível dispensado passava a ser necessário) */
  function unifilar(r) {
    var W = 660, e = r.e, m = Math.min(r.mppts, 6), i, k, por = [], s = T(10, 18, "Diagrama unifilar", { b: 1, s: 13 });
    for (i = 0; i < m; i++) por.push([]);
    for (i = 0; i < r.nstr; i++) if (i % r.mppts < m) por[i % r.mppts].push(i + 1);
    var y = 38, meios = [], alturas = por.map(function (l) { return Math.max(48, Math.min(l.length, 4) * 24 + 8); });
    for (i = 0; i < m; i++) {
      var l = por[i], vis = Math.min(l.length, 4), meio = y + alturas[i] / 2, topo = meio - (vis - 1) * 12;
      for (k = 0; k < vis; k++) {
        var ys = topo + k * 24;
        s += R(10, ys - 10, 92, 20, "#eaf0f7") + T(56, ys + 4, "S" + l[k] + ": " + r.ns + " mód.", { a: "middle", s: 10 }) + L(102, ys, 150, ys);
        if (r.precisaFusivel && r.fusivel) s += R(114, ys - 5, 18, 10, "#fff") + T(123, ys - 7, r.fusivel + " A", { a: "middle", s: 8 });
        if (vis > 1) s += L(150, ys, 150, meio);
      }
      if (l.length > vis) s += T(56, topo + vis * 24 - 6, "… mais " + (l.length - vis), { a: "middle", s: 8 });
      s += L(150, meio, 176, meio) + R(176, meio - 18, 74, 36, "#fff") + T(213, meio - 3, "DPS CC", { a: "middle", s: 10, b: 1 }) + T(213, meio + 11, "Uc ≥ " + Math.ceil(r.uc) + " V", { a: "middle", s: 8 });
      s += L(250, meio, 264, meio) + R(264, meio - 18, 60, 36, "#fff") + T(294, meio - 3, "Seccion.", { a: "middle", s: 10, b: 1 }) + T(294, meio + 11, "MPPT " + (i + 1), { a: "middle", s: 8 });
      s += L(324, meio, 350, meio);
      meios.push(meio); y += alturas[i] + 6;
    }
    var H = Math.max(190, y + 46), ym = (meios[0] + meios[meios.length - 1]) / 2, topoInv = meios[0] - 22, baseInv = meios[meios.length - 1] + 22;
    s += R(350, topoInv, 84, baseInv - topoInv, "#fff") + T(392, ym - 4, "Inversor", { a: "middle", s: 10, b: 1 }) + T(392, ym + 11, f1(e.pac) + " kW", { a: "middle", s: 9 });
    function bloco(x, w, t1, t2) { return R(x, ym - 22, w, 44, "#fff") + T(x + w / 2, ym - 4, t1, { a: "middle", s: 10, b: 1 }) + T(x + w / 2, ym + 11, t2, { a: "middle", s: 9 }); }
    s += L(434, ym, 462, ym) + bloco(462, 88, "Disjuntor", r.ca.In + " A + DPS") + L(550, ym, 576, ym) + bloco(576, 70, "Quadro", "rede");
    s += T(10, H - 22, "CC: " + e.secdc + " mm² solar · CA: " + r.ca.condutores, { s: 10 });
    s += T(10, H - 8, "Molduras e estrutura aterradas no barramento da instalação." + (r.mppts > m ? " Mais " + (r.mppts - m) + " MPPT(s) iguais." : ""), { s: 10 });
    return svg(W, H, s);
  }

  function geracao(r) {
    var W = 560, H = 240, i, nomes = global.EleFv ? global.EleFv.MESES : ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
    var max = Math.max(r.meta, Math.max.apply(null, r.mensal)) * 1.15 || 1, x0 = 40, y0 = H - 30, alt = H - 70;
    var s = T(10, 18, "Geração estimada por mês (kWh)", { b: 1, s: 13 });
    s += L(x0, y0, W - 10, y0, "#7f8c8d");
    for (i = 0; i < 12; i++) {
      var h = r.mensal[i] / max * alt, x = x0 + 6 + i * 42;
      s += R(x, y0 - h, 30, h, "#e0a100", "#b58100") + T(x + 15, y0 - h - 4, String(Math.round(r.mensal[i])), { a: "middle", s: 9 }) + T(x + 15, y0 + 14, nomes[i], { a: "middle", s: 10 });
    }
    if (r.meta > 0) { var ym = y0 - r.meta / max * alt; s += L(x0, ym, W - 10, ym, "#2d6cdf", 1.6, "5 3") + T(W - 10, ym - 4, "a compensar " + Math.round(r.meta) + " kWh", { a: "end", s: 10, c: "#2d6cdf" }); }
    return svg(W, H, s);
  }

  function cena(r) {
    var p = posicoes(r), t = r.telhado, H = 300, sol = [], bar = [], rot = [], rl2 = p.rl * 50, rw2 = p.rw * 50;
    var beta = t ? t.beta * Math.PI / 180 : 0, alto = beta > 0 ? p.mh * Math.sin(beta) * 100 : 0;
    sol.push({ base: [[-rl2, -rw2], [rl2, -rw2], [rl2, rw2], [-rl2, rw2]], y0: 0, y1: H, cor: "#cfd6dd", opacidade: 0.5, grupo: "concreto" });
    p.itens.forEach(function (m) {
      var x0 = m.x * 100, x1 = (m.x + m.w) * 100, z0 = m.z * 100, z1 = (m.z + m.h) * 100, c = cor(m.s);
      if (!(alto > 0)) { sol.push({ base: [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], y0: H + 6, y1: H + 10, cor: c, grupo: "concreto" }); return; }
      /* na laje: a borda baixa na frente (z maior), a alta atrás, sobre dois pés */
      var yb = H + 10, ya = yb + alto;
      bar.push({ pontos: [[x0, yb, z1], [x1, yb, z1], [x1, ya, z0], [x0, ya, z0], [x0, yb, z1]], phi: 60, cor: c, grupo: "aco", etapa: 2 });
      var k; for (k = 1; k <= 3; k++) { var f = k / 4; bar.push({ pontos: [[x0, yb + alto * f, z1 + (z0 - z1) * f], [x1, yb + alto * f, z1 + (z0 - z1) * f]], phi: 40, cor: c, grupo: "aco", etapa: 2 }); }
      bar.push({ pontos: [[x0 + 5, H, z0], [x0 + 5, ya, z0]], phi: 30, cor: "#7f8c8d", grupo: "aco", etapa: 1 });
      bar.push({ pontos: [[x1 - 5, H, z0], [x1 - 5, ya, z0]], phi: 30, cor: "#7f8c8d", grupo: "aco", etapa: 1 });
    });
    /* trilhos sob os módulos no telhado inclinado/coplanar */
    if (!(alto > 0)) {
      var vistos = {};
      p.itens.forEach(function (m) {
        if (vistos[m.z]) return; vistos[m.z] = 1;
        var linha = p.itens.filter(function (o) { return o.z === m.z; });
        var a = Math.min.apply(null, linha.map(function (o) { return o.x; })) * 100, b = Math.max.apply(null, linha.map(function (o) { return o.x + o.w; })) * 100;
        [0.22, 0.78].forEach(function (f) { var z = (m.z + m.h * f) * 100; bar.push({ pontos: [[a, H + 3, z], [b, H + 3, z]], phi: 50, cor: "#9aa4ad", grupo: "aco", etapa: 1 }); });
      });
    }
    rot.push({ x: 0, y: H + alto + 90, z: -rw2, texto: r.n + " módulos · " + f2(r.pdc) + " kWp", escala: 0.8, grupo: "solo" });
    return { solidos: sol, barras: bar, rotulos: rot, etapas: 3, alturaPeca: H + alto, cargas: [] };
  }

  var EleFvDesenho = { planta: planta, unifilar: unifilar, geracao: geracao, cena: cena, posicoes: posicoes };
  global.EleFvDesenho = EleFvDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFvDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
