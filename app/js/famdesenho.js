/* =====================================================================
 * famdesenho.js (FamDesenho) — o DESENHO COTADO da família (motor PURO, ES5). 28/12/2026.
 *
 * Vista frontal, lateral e planta (1º diedro: a lateral fica à direita da frontal e a planta embaixo), tiradas da própria geometria
 * do 3D (js/familia.js, avaliar()), só com as linhas que se veem. As três cotas são a largura, a altura e a profundidade.
 *
 *   svg(av, parametros) → { svg, cotas: [{ eixo, mm, doCatalogo }], cortado } ou null (família sem forma)
 *
 * ⚠ COTA QUE NÃO BATE COM PARÂMETRO SAI COM "≈" e a nota: é a medida do nosso desenho 3D, não a do catálogo. Sem isso, a
 *   proporção tirada de uma foto passaria por medida do fabricante.
 * ⚠ Peça comprida e fina (haste de aterramento) sai INTERROMPIDA no meio, com o sinal de corte: inteira viraria um risco.
 * Teste: node tools/test-famficha.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(a) { return Array.isArray(a) ? a : []; }
  function br(v) { var s = (Math.round(v * 10) / 10).toFixed(1); return s.replace(/\.0$/, "").replace(".", ","); }

  /* ------------------------------------------------------------- os triângulos de cada sólido, no espaço da peça */
  function girar(s, p) {
    var r = (s.rot || 0) * Math.PI / 180; if (!r) return [s.x + p[0], s.y + p[1], s.z + p[2]];
    var c = Math.cos(r), n = Math.sin(r);
    return [s.x + p[0] * c + p[2] * n, s.y + p[1], s.z - p[0] * n + p[2] * c];
  }
  function caixaTris(s) {
    var a = s.dx / 2, h = s.dy, b = s.dz / 2;
    var v = [[-a, 0, -b], [a, 0, -b], [a, 0, b], [-a, 0, b], [-a, h, -b], [a, h, -b], [a, h, b], [-a, h, b]].map(function (p) { return girar(s, p); });
    var f = [[0, 1, 2, 3], [4, 7, 6, 5], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]], out = [];
    f.forEach(function (q) { out.push([v[q[0]], v[q[1]], v[q[2]]], [v[q[0]], v[q[2]], v[q[3]]]); });
    return out;
  }
  function cilindroTris(s) {
    var N = 36, out = [], i, p0 = [], p1 = [];
    for (i = 0; i < N; i++) {
      var an = 2 * Math.PI * i / N, c = Math.cos(an) * s.raio, n = Math.sin(an) * s.raio, h = s.altura;
      if (s.eixo === "x") { p0.push(girar(s, [0, c, n])); p1.push(girar(s, [h, c, n])); }
      else if (s.eixo === "z") { p0.push(girar(s, [c, n, 0])); p1.push(girar(s, [c, n, h])); }
      else { p0.push(girar(s, [c, 0, n])); p1.push(girar(s, [c, h, n])); }
    }
    for (i = 0; i < N; i++) {
      var j = (i + 1) % N;
      out.push([p0[i], p0[j], p1[j]], [p0[i], p1[j], p1[i]]);
      if (i > 0 && j) out.push([p0[0], p0[j], p0[i]], [p1[0], p1[i], p1[j]]);
    }
    return out;
  }
  /* corte por orelha: o contorno da extrusão pode ser côncavo (perfil em L, chanfro) */
  function orelhas(c) {
    var idx = c.map(function (q, i) { return i; }), out = [], area = 0, i;
    for (i = 0; i < c.length; i++) { var a = c[i], b = c[(i + 1) % c.length]; area += a[0] * b[1] - b[0] * a[1]; }
    var s = area >= 0 ? 1 : -1;
    function cruz(a, b, p) { return s * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])); }
    var volta = 0;
    while (idx.length > 3 && volta < 2000) {
      volta++; var achou = false;
      for (i = 0; i < idx.length; i++) {
        var p = c[idx[(i + idx.length - 1) % idx.length]], q = c[idx[i]], r = c[idx[(i + 1) % idx.length]];
        if (cruz(p, q, r) <= 0) continue;
        var dentro = idx.some(function (k) { var w = c[k]; return w !== p && w !== q && w !== r && cruz(p, q, w) > 0 && cruz(q, r, w) > 0 && cruz(r, p, w) > 0; });
        if (dentro) continue;
        out.push([idx[(i + idx.length - 1) % idx.length], idx[i], idx[(i + 1) % idx.length]]); idx.splice(i, 1); achou = true; break;
      }
      if (!achou) break;
    }
    if (idx.length === 3) out.push([idx[0], idx[1], idx[2]]);
    return out;
  }
  function extrusaoTris(s) {
    var c = arr(s.contorno), h = s.altura, frente = s.plano === "frente", out = [];
    function P(q, t) { return girar(s, frente ? [q[0], q[1], t] : [q[0], t, q[1]]); }
    orelhas(c).forEach(function (t) { out.push([P(c[t[0]], 0), P(c[t[1]], 0), P(c[t[2]], 0)], [P(c[t[0]], h), P(c[t[1]], h), P(c[t[2]], h)]); });
    c.forEach(function (q, i) { var r = c[(i + 1) % c.length]; out.push([P(q, 0), P(r, 0), P(r, h)], [P(q, 0), P(r, h), P(q, h)]); });
    return out;
  }
  function malhaTris(s) {
    var m = s.lod && s.lod[0] && s.f.length > 24000 ? s.lod[0] : s, out = [], i;   /* malha muito densa: o nível médio basta para o traço */
    function P(k) { return girar(s, [m.v[3 * k], m.v[3 * k + 1], m.v[3 * k + 2]]); }
    for (i = 0; i + 2 < m.f.length; i += 3) out.push([P(m.f[i]), P(m.f[i + 1]), P(m.f[i + 2])]);
    return out;
  }
  function solidos(av) {
    return arr(av && av.solidos).map(function (s) {
      var t = s.forma === "caixa" ? caixaTris(s) : s.forma === "cilindro" ? cilindroTris(s) : s.forma === "malha" ? malhaTris(s) : s.forma === "extrusao" ? extrusaoTris(s) : [];
      return t;
    }).filter(function (t) { return t.length; });
  }
  function limites(S) {
    var b = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
    S.forEach(function (ts) { ts.forEach(function (t) { t.forEach(function (p) { for (var k = 0; k < 3; k++) { if (p[k] < b[k]) b[k] = p[k]; if (p[k] > b[k + 3]) b[k + 3] = p[k]; } }); }); });
    return b;
  }

  /* ------------------------------------------------------------- as arestas que contam: borda aberta, quina viva e contorno visto */
  function normal(t) {
    var a = t[0], b = t[1], c = t[2], u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    var n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], m = Math.sqrt(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
    return m > 1e-14 ? [n[0] / m, n[1] / m, n[2] / m] : null;
  }
  function arestas(S) {
    var out = [];
    S.forEach(function (ts) {
      var mapa = {};
      function ch(p) { return Math.round(p[0] * 2e4) + "," + Math.round(p[1] * 2e4) + "," + Math.round(p[2] * 2e4); }
      ts.forEach(function (t) {
        var n = normal(t); if (!n) return;
        for (var k = 0; k < 3; k++) {
          var a = t[k], b = t[(k + 1) % 3], ka = ch(a), kb = ch(b); if (ka === kb) continue;
          var id = ka < kb ? ka + "|" + kb : kb + "|" + ka, e = mapa[id] || (mapa[id] = { a: a, b: b, n: [] });
          e.n.push(n);
        }
      });
      Object.keys(mapa).forEach(function (k) { out.push(mapa[k]); });
    });
    return out;
  }
  var COS_QUINA = Math.cos(32 * Math.PI / 180);
  function conta(e, dir) {
    if (e.n.length === 1) return true;
    var i, j;
    for (i = 0; i < e.n.length; i++) for (j = i + 1; j < e.n.length; j++) {
      var a = e.n[i], b = e.n[j], cos = a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
      if (Math.abs(cos) < COS_QUINA) return true;
      var fa = a[0] * dir[0] + a[1] * dir[1] + a[2] * dir[2], fb = b[0] * dir[0] + b[1] * dir[1] + b[2] * dir[2];
      if (e.n.length === 2 && (fa > 1e-3) !== (fb > 1e-3)) return true;   /* um lado se vê, o outro não (a face chata vista de fio conta) */
    }
    return false;
  }

  /* ------------------------------------------------------------- uma vista: profundidade por pixel e só o traço visível */
  var VISTAS = {
    frente: { u: function (p) { return p[0]; }, v: function (p) { return p[1]; }, d: function (p) { return p[2]; }, dir: [0, 0, 1] },
    lado: { u: function (p) { return p[2]; }, v: function (p) { return p[1]; }, d: function (p) { return -p[0]; }, dir: [-1, 0, 0] },
    planta: { u: function (p) { return p[0]; }, v: function (p) { return -p[2]; }, d: function (p) { return p[1]; }, dir: [0, 1, 0] }
  };
  var SUP = 2;   /* amostras de profundidade por unidade do desenho */
  function vista(S, E, V, b, s) {
    var u0 = Infinity, u1 = -Infinity, v0 = Infinity, v1 = -Infinity;
    [[b[0], b[1], b[2]], [b[3], b[4], b[5]]].forEach(function (p) { var u = V.u(p), v = V.v(p); u0 = Math.min(u0, u); u1 = Math.max(u1, u); v0 = Math.min(v0, v); v1 = Math.max(v1, v); });
    var k = s * SUP, W = Math.ceil((u1 - u0) * k) + 3, H = Math.ceil((v1 - v0) * k) + 3, Z = [], i;
    for (i = 0; i < W * H; i++) Z.push(-Infinity);
    function px(p) { return [(V.u(p) - u0) * k + 1, (v1 - V.v(p)) * k + 1, V.d(p)]; }
    S.forEach(function (ts) {
      ts.forEach(function (t) {
        var A = px(t[0]), B = px(t[1]), C = px(t[2]);
        var den = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]); if (Math.abs(den) < 1e-9) return;
        var x0 = Math.max(0, Math.floor(Math.min(A[0], B[0], C[0]))), x1 = Math.min(W - 1, Math.ceil(Math.max(A[0], B[0], C[0])));
        var y0 = Math.max(0, Math.floor(Math.min(A[1], B[1], C[1]))), y1 = Math.min(H - 1, Math.ceil(Math.max(A[1], B[1], C[1])));
        for (var y = y0; y <= y1; y++) for (var x = x0; x <= x1; x++) {
          var l1 = ((B[1] - C[1]) * (x - C[0]) + (C[0] - B[0]) * (y - C[1])) / den, l2 = ((C[1] - A[1]) * (x - C[0]) + (A[0] - C[0]) * (y - C[1])) / den, l3 = 1 - l1 - l2;
          if (l1 < -0.001 || l2 < -0.001 || l3 < -0.001) continue;
          var d = l1 * A[2] + l2 * B[2] + l3 * C[2], q = y * W + x; if (d > Z[q]) Z[q] = d;
        }
      });
    });
    var folga = 2.2 / k;
    function visivel(x, y, d) {
      var xi = Math.round(x), yi = Math.round(y), min = Infinity, dx, dy;
      for (dy = -1; dy <= 1; dy++) for (dx = -1; dx <= 1; dx++) { var a = xi + dx, c = yi + dy; if (a < 0 || c < 0 || a >= W || c >= H) return true; if (Z[c * W + a] < min) min = Z[c * W + a]; }
      return d >= min - folga;
    }
    var tracos = [], ja = {};
    E.forEach(function (e) {
      if (!conta(e, V.dir)) return;
      var A = px(e.a), B = px(e.b), comp = Math.sqrt(Math.pow(B[0] - A[0], 2) + Math.pow(B[1] - A[1], 2));
      if (comp < 0.6) return;
      var n = Math.max(2, Math.ceil(comp / 2)), ini = null, fim = null, t;
      function soltar() {
        if (ini && fim && (Math.abs(fim[0] - ini[0]) + Math.abs(fim[1] - ini[1])) > 0.8) {
          var p = [ini[0] / SUP, ini[1] / SUP, fim[0] / SUP, fim[1] / SUP].map(function (z) { return (Math.round(z * 10) / 10); }), ch = p.join(" ");
          if (!ja[ch]) { ja[ch] = 1; tracos.push("M" + p[0] + " " + p[1] + "L" + p[2] + " " + p[3]); }
        }
        ini = fim = null;
      }
      for (t = 0; t <= n; t++) {
        var f = t / n, x = A[0] + (B[0] - A[0]) * f, y = A[1] + (B[1] - A[1]) * f;
        if (visivel(x, y, A[2] + (B[2] - A[2]) * f)) { if (!ini) ini = [x, y]; fim = [x, y]; } else soltar();
      }
      soltar();
    });
    return { d: tracos.join(""), w: (u1 - u0) * s, h: (v1 - v0) * s };
  }

  /* ------------------------------------------------------------- a peça comprida: interrompe o meio */
  var PONTA = 0.3;   /* m que fica de cada ponta */
  function cortar(S, b) {
    var dx = b[3] - b[0], dy = b[4] - b[1], dz = b[5] - b[2], vao = 0.12;
    if (!(dy > 1.2 && dy > 6 * Math.max(dx, dz))) return null;
    var yb = b[1] + PONTA, yt = b[4] - PONTA, meio = yt - yb;
    var novo = S.map(function (ts) {
      return ts.map(function (t) { return t.map(function (p) { var y = p[1] <= yb ? p[1] : p[1] >= yt ? p[1] - meio + vao : yb + (p[1] - yb) / meio * vao; return [p[0], y, p[2]]; }); });
    });
    return { S: novo, y: yb + vao / 2 };
  }

  /* o parâmetro de comprimento (m) ou numérico em mm que vale aquela medida: a cota é do catálogo; senão é do desenho */
  function doParametro(mm, parametros, valores) {
    var achado = null;
    arr(parametros).forEach(function (p) {
      var v = valores && valores[p.nome] != null ? +valores[p.nome] : NaN; if (!isFinite(v)) return;
      var m = p.tipoDado === "comprimento" ? v * 1000 : /_mm$/i.test(p.nome) ? v : NaN;
      if (isFinite(m) && Math.abs(m - mm) <= Math.max(0.6, mm * 0.004) && (achado == null || Math.abs(m - mm) < Math.abs(achado - mm))) achado = m;
    });
    return achado;
  }

  var LARG = 520, ALT = 420, VAO = 34, MARG = 46;
  function svg(av, parametros) {
    var S = solidos(av); if (!S.length) return null;
    var b = limites(S), real = [b[3] - b[0], b[4] - b[1], b[5] - b[2]];
    var corte = cortar(S, b); if (corte) { S = corte.S; b = limites(S); }
    var dx = b[3] - b[0], dy = b[4] - b[1], dz = b[5] - b[2]; if (!(dx > 0 || dy > 0 || dz > 0)) return null;
    var s = Math.min((LARG - MARG - VAO - 10) / Math.max(dx + dz, 1e-4), (ALT - MARG - VAO - 10) / Math.max(dy + dz, 1e-4));
    var E = arestas(S), F = vista(S, E, VISTAS.frente, b, s), L = vista(S, E, VISTAS.lado, b, s), P = vista(S, E, VISTAS.planta, b, s);
    var colF = Math.max(F.w, P.w, 30), linF = Math.max(F.h, 12), xF = MARG, yF = MARG, xL = xF + colF + VAO, yP = yF + linF + VAO;
    var usado = Math.ceil(xL + Math.max(L.w, 30) + 14), W = Math.max(usado, LARG), H = Math.ceil(yP + P.h + 22), folga = Math.round((W - usado) / 2);   /* largura fixa: a letra fica do mesmo tamanho em todo desenho */
    xF += folga; xL += folga;
    var cotas = [["largura", real[0]], ["altura", real[1]], ["profundidade", real[2]]].map(function (c) {
      var mm = c[1] * 1000, m = doParametro(mm, parametros, av.valores); return { eixo: c[0], mm: Math.round((m == null ? mm : m) * 10) / 10, doCatalogo: m != null };
    });
    function rot(c) { return (c.doCatalogo ? "" : "≈ ") + br(c.mm) + " mm"; }
    function cotaH(x, w, y, t) { return '<path class="c" d="M' + x + " " + y + "h" + w + "M" + x + " " + (y - 4) + "v8M" + (x + w) + " " + (y - 4) + 'v8"/><text x="' + (x + w / 2) + '" y="' + (y - 6) + '" text-anchor="middle">' + t + "</text>"; }
    function cotaV(y, h, x, t) { var cy = y + h / 2; return '<path class="c" d="M' + x + " " + y + "v" + h + "M" + (x - 4) + " " + y + "h8M" + (x - 4) + " " + (y + h) + 'h8"/><text transform="translate(' + (x - 6) + " " + cy + ') rotate(-90)" text-anchor="middle">' + t + "</text>"; }
    function g(v, x, y) { return '<g transform="translate(' + Math.round(x * 10) / 10 + " " + Math.round(y * 10) / 10 + ')"><path class="l" d="' + v.d + '"/></g>'; }
    function nome(x, y, t) { return '<text class="n" x="' + x + '" y="' + y + '">' + t + "</text>"; }
    var h = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Vista frontal, lateral e planta com as medidas" font-family="Inter,Segoe UI,Arial,sans-serif" font-size="11">' +
      '<style>.l{fill:none;stroke:#111827;stroke-width:.9;stroke-linecap:round}.c{fill:none;stroke:#1d4ed8;stroke-width:.8}text{fill:#1d4ed8}.n{fill:#4b5563;font-size:10.5px}.k{stroke:#111827;fill:none;stroke-width:.8}</style>' +
      g(F, xF, yF) + g(L, xL, yF) + g(P, xF, yP) +
      cotaH(xF, F.w, yF - 14, rot(cotas[0])) + cotaV(yF, F.h, xF - 14, rot(cotas[1])) + cotaH(xL, L.w, yF - 14, rot(cotas[2])) +
      nome(xF, yF + F.h + 14, "Frente") + nome(xL, yF + L.h + 14, "Lado") + nome(xF, yP + P.h + 14, "Planta");
    if (corte) {   /* o sinal de interrupção, na frente e no lado */
      var yc = yF + (b[4] - corte.y) * s;
      [[xF, F.w], [xL, L.w]].forEach(function (p) { var x0 = p[0] - 5, x1 = p[0] + p[1] + 5, m = (x0 + x1) / 2; h += '<path class="k" d="M' + x0 + " " + (yc - 2) + "H" + (m - 3) + "l3 -6l3 12l3 -6H" + x1 + '"/>'; });
    }
    return { svg: h + "</svg>", cotas: cotas, cortado: !!corte };
  }

  var API = { VERSAO: 1, svg: svg };
  global.FamDesenho = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
