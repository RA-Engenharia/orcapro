/* =====================================================================
 * elefotodin.js (EleFotoDin) — DISJUNTOR, DR E DPS DE TRILHO COMO NA FOTO DO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças elétricas no mesmo padrão das caixas de esgoto do catálogo, porque a prancha mostra o detalhe real
 * delas. O dispositivo era uma pilha de caixas com letra de 15 quadradinhos; aqui ele tem o perfil lateral do desenho da ficha, o colar e a
 * fenda do parafuso, o tambor com a alavanca e a gravação do produto. Mesmo núcleo das outras peças (js/hidpecafoto.js), outra ficha.
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   disjuntor 2 a 63 A    ficha técnica Steck FT-86/01, p. 5, e o desenho técnico do SDD61C50 no site: 17,7 mm por polo; 80 (com a trava) e 79 mm
 *                         de altura; face de 44,8; 5,5 atrás do trilho; 39 até o colar do parafuso, 61 até a face e 73 com a alavanca.
 *   disjuntor 80 a 125 A  FT-86/01, p. 6: 27 mm por polo; 86,4 (com a trava) e 80,6; face de 45; 5,5 / 44 / 72,5.
 *   DR (IDR)              ficha FT-46/00, p. 4: 36 e 72 mm de largura; 78 com a alavanca; face de 45 e corpo de 50, no máximo.
 *   DPS de cartucho       catálogo Steck, p. 64: 18 × 92 × 70 mm; 44 do trilho à frente do corpo.
 *   O resto (centro do parafuso, tambor, alavanca, botão, chanfros, posição e altura da gravação) foi lido no desenho em escala e na foto do produto.
 *
 * ⚠ DE ONDE SE MEDE: no disjuntor as profundidades partem do PLANO DO TRILHO e a peça ainda passa 5,5 mm para trás dele; no DR e no DPS a
 *   profundidade total já conta esses 5,5. Aqui z = 0 é sempre o FUNDO da peça e o plano do trilho fica em z = TRAS.
 *
 * SISTEMA: mm. x para a direita, y para cima (0 = eixo do trilho), z para fora da parede.
 *   o.nivel: 0 = perto (e folha) · 1 = médio (é o de dentro do quadro) · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — DESENHO: proporção de forma, chanfro e segmentos de malha; nenhum valor de norma */
  var TAU = Math.PI * 2, PI = Math.PI, TRAS = 5.5;
  function F() { if (global.HidPecaFoto) return global.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (e) { return null; } } return null; }

  /* ------------------------------------------------------------------ PERFIL LATERAL e barra
   * V = [[z, y, r]…]: cada canto pode ter arredondamento r (medido ao longo das duas arestas); k = trechos da curva */
  function perfil(V, k) {
    var o = [], n = V.length, i, j;
    for (i = 0; i < n; i++) {
      var p = V[i], a = V[(i + n - 1) % n], b = V[(i + 1) % n], r = p[2] || 0, da = Math.sqrt((a[0] - p[0]) * (a[0] - p[0]) + (a[1] - p[1]) * (a[1] - p[1])), db = Math.sqrt((b[0] - p[0]) * (b[0] - p[0]) + (b[1] - p[1]) * (b[1] - p[1]));
      r = Math.min(r, da * 0.48, db * 0.48); if (!(r > 0.05) || !k) { o.push([p[0], p[1]]); continue; }
      var A = [p[0] + (a[0] - p[0]) * r / da, p[1] + (a[1] - p[1]) * r / da], B = [p[0] + (b[0] - p[0]) * r / db, p[1] + (b[1] - p[1]) * r / db];
      for (j = 0; j <= k; j++) { var t = j / k, u = 1 - t; o.push([A[0] * u * u + p[0] * 2 * u * t + B[0] * t * t, A[1] * u * u + p[1] * 2 * u * t + B[1] * t * t]); }
    }
    /* dois arredondamentos vizinhos quase se tocam numa aresta curta: os pontos a menos de 0,08 mm somem, senão sai um triângulo sem área e a tampa fica aberta */
    o = o.filter(function (p, q) { var a = o[(q + o.length - 1) % o.length]; return (p[0] - a[0]) * (p[0] - a[0]) + (p[1] - a[1]) * (p[1] - a[1]) > 0.0064; });
    return F().chapa.virado(o);
  }
  /* o contorno recuado d para dentro, ponto a ponto (vale para canto reentrante) */
  function recuo(P, d) {
    var n = P.length; if (!d) return P;
    return P.map(function (p, i) {
      var a = P[(i + n - 1) % n], b = P[(i + 1) % n], u = [p[0] - a[0], p[1] - a[1]], w = [b[0] - p[0], b[1] - p[1]], lu = Math.sqrt(u[0] * u[0] + u[1] * u[1]) || 1, lw = Math.sqrt(w[0] * w[0] + w[1] * w[1]) || 1;
      var n1 = [-u[1] / lu, u[0] / lu], n2 = [-w[1] / lw, w[0] / lw], s = [n1[0] + n2[0], n1[1] + n2[1]], c = 1 + n1[0] * n2[0] + n1[1] * n2[1]; if (c < 0.35) c = 0.35;
      return [p[0] + s[0] * d / c, p[1] + s[1] * d / c];
    });
  }
  /* o perfil (z, y) puxado em x de x0 a x1, com a quina chanfrada em `ch`; `gira` leva [z, y] do perfil para a posição final */
  function barra(m, P, x0, x1, ch, gira) {
    var H = F(), D = recuo(P, ch || 0); D.forEach(function (q, i) { var a = i ? D[i - 1] : null; if (a && Math.abs(q[0] - a[0]) + Math.abs(q[1] - a[1]) < 0.09) D[i] = a; });   /* o chanfro encurta a aresta: ponta quase igual vira a mesma, senão a tampa sai com uma fresta */
    var pts = D.slice(), fo = P.map(function (q, i) { return i; }), T = H.chapa.triangular(pts, fo, []), X = ch ? [[x0, D], [x0 + ch, P], [x1 - ch, P], [x1, D]] : [[x0, P], [x1, P]];
    H.abrir(m); var A = X.map(function (e) { return H.anel(m, e[1].map(function (q) { var g = gira ? gira(q[0], q[1]) : q; return [e[0], g[1], g[0], 0]; })); }), i;
    for (i = 1; i < A.length; i++) H.liga(m, A[i], A[i - 1]);
    T.forEach(function (t) { H.tri(m, A[0].i + t[0], A[0].i + t[1], A[0].i + t[2]); H.tri(m, A[A.length - 1].i + t[0], A[A.length - 1].i + t[2], A[A.length - 1].i + t[1]); });
    H.fechar(m);
  }
  /* bloco reto com a borda da frente chanfrada: x, y do centro; z do fundo à frente */
  function bloco(m, x, y, w, h, z0, z1, ch) {
    function r(d, z) { return [[x - w / 2 + d, y - h / 2 + d, z, 0], [x + w / 2 - d, y - h / 2 + d, z, 0], [x + w / 2 - d, y + h / 2 - d, z, 0], [x - w / 2 + d, y + h / 2 - d, z, 0]]; }
    F().loft(m, ch ? [r(0, z0), r(0, z1 - ch), r(ch, z1)] : [r(0, z0), r(0, z1)]);
  }

  /* pastilha de cantos redondos (a janela do DPS e a moldura dela) */
  function pastilha(m, x, y, w, h, r, z0, z1) {
    function anel(z) { var o = []; [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]].forEach(function (c) { [0, 45, 90].forEach(function (g) { var a = (c[2] + g) * PI / 180; o.push([x + c[0] * (w / 2 - r) + r * Math.cos(a), y + c[1] * (h / 2 - r) + r * Math.sin(a), z, 0]); }); }); return o; }
    F().loft(m, [anel(z0), anel(z1)]);
  }

  /* ------------------------------------------------------------------ GRAVAÇÃO: letra de traço (fita chata), 4 × 6 quadros por letra */
  var LETRA = {
    "0": "10 01 05 16 36 45 41 30 10", "1": "04 26 20", "2": "05 16 36 45 44 00 40", "3": "05 16 36 45 44 33 13|33 42 41 30 10 01", "4": "40 46 02 42", "5": "46 06 03 33 42 41 30 10 01", "6": "45 36 16 05 01 10 30 41 42 33 03", "7": "06 46 10",
    "8": "13 04 05 16 36 45 44 33 13 02 01 10 30 41 42 33", "9": "01 10 30 41 45 36 16 05 04 13 43", A: "00 26 40|11 31", B: "03 06 36 45 44 33 03 00 30 41 42 33", C: "45 36 16 05 01 10 30 41", D: "00 06 26 44 42 20 00", E: "46 06 00 40|03 33", F: "46 06 00|03 33",
    G: "45 36 16 05 01 10 30 41 43 23", H: "00 06|40 46|03 43", I: "20 26", K: "00 06|46 02|13 40", L: "06 00 40", M: "00 06 22 46 40", N: "00 06 40 46", O: "10 01 05 16 36 45 41 30 10", P: "00 06 36 45 44 33 03", R: "00 06 36 45 44 33 03|23 40", S: "45 36 16 05 04 13 33 42 41 30 10 01",
    T: "06 46|26 20", U: "06 01 10 30 41 46", V: "06 20 46", X: "00 46|06 40", W: "06 10 23 30 46", J: "46 41 30 10 01", Q: "10 01 05 16 36 45 41 30 10|22 40", Y: "06 23 46|23 20", "(": "26 15 11 20", ")": "26 35 31 20", "+": "03 43|21 25", "'": "26 24", Z: "06 46 00 40", "/": "00 46", "-": "13 33", ".": "20 21", ",": "21 10", ":": "21 22|24 25", "~": "03 14 32 43", "=": "02 42|04 44", "\u00b7": "23 24", "\u0394": "00 26 40 00"
  };
  /* o nome do circuito vem do projeto, com acento: letra que a tabela não tem saía em branco ("ILUMINA  O"). Letra base + a marca, na mesma grade (a cedilha desce da linha) */
  var ACENTO = { "\u00c1": "A1", "\u00c0": "A2", "\u00c2": "A3", "\u00c3": "A4", "\u00c9": "E1", "\u00ca": "E3", "\u00cd": "I1", "\u00d3": "O1", "\u00d4": "O3", "\u00d5": "O4", "\u00da": "U1", "\u00dc": "U5", "\u00c7": "C6", "\u2013": "-", "\u2014": "-", "\u00b2": "2", "\u00ba": "O", "\u00aa": "A" };
  var MARCA = { "1": "27 38", "2": "27 18", "3": "17 28 37", "4": "07 18 37 48", "5": "17 18|37 38" }, CEDILHA = [[2, 0], [2.6, -1], [1.2, -1.7]];
  function larguraTexto(s, h, esp, lx) { return s.length ? s.length * h * 4 / 6 * (lx || 1) + (s.length - 1) * h * (esp == null ? 0.32 : esp) : 0; }
  /* poe(x, y) → [x, y, z] da face; o.peso = peso do traço (fração da altura), o.esp = espaço entre letras, o.lx = letra mais estreita */
  function texto(m, s, x, y, h, poe, o) {
    o = o || {}; s = String(s == null ? "" : s).toUpperCase(); var q = h / 6, lx = o.lx || 1, larg = larguraTexto(s, h, o.esp, lx), px = o.alinha === "centro" ? x - larg / 2 : o.alinha === "direita" ? x - larg : x, w = h * (o.peso || 0.13) / 2, H = F(), i;
    for (i = 0; i < s.length; i++) {
      var ch = s.charAt(i), ac = ACENTO[ch] || ch, mk = ac.length > 1 ? ac.charAt(1) : "";
      if (mk === "6") fita(m, CEDILHA.map(function (c) { return [px + c[0] * q * lx, y - h / 2 + c[1] * q]; }), w, poe, H, o.luz);
      ((LETRA[ac.charAt(0)] || "") + (MARCA[mk] ? "|" + MARCA[mk] : "")).split("|").forEach(function (l) {
        if (!l) return; var P = l.split(" ").map(function (c) { return [px + (+c.charAt(0)) * q * lx, y - h / 2 + (+c.charAt(1)) * q]; }); fita(m, P, w, poe, H, o.luz);
      });
      px += h * 4 / 6 * lx + h * (o.esp == null ? 0.32 : o.esp);
    }
  }
  /* linha chata de meia largura w sobre a face `poe`; luz < 0 = mais escura que a peça (sulco) */
  function fita(m, P, w, poe, H, luz) {
    var n = P.length, fecha = n > 2 && Math.abs(P[0][0] - P[n - 1][0]) < 1e-9 && Math.abs(P[0][1] - P[n - 1][1]) < 1e-9, i, L = [];
    function dir(a, b) { var x = b[0] - a[0], y = b[1] - a[1], c = Math.sqrt(x * x + y * y) || 1; return [x / c, y / c]; }
    for (i = 0; i < n; i++) {
      var a = i ? P[i - 1] : fecha ? P[n - 2] : null, b = i < n - 1 ? P[i + 1] : fecha ? P[1] : null, d1 = a ? dir(a, P[i]) : dir(P[i], b), d2 = b ? dir(P[i], b) : d1, nx = -(d1[1] + d2[1]), ny = d1[0] + d2[0], c = 1 + d1[0] * d2[0] + d1[1] * d2[1], p = P[i];
      if (c < 0.3) c = 0.3; nx = nx / c * w; ny = ny / c * w;
      if (!a || !b) { var s = a ? 1 : -1, e = a ? d1 : d2; p = [p[0] + e[0] * w * s, p[1] + e[1] * w * s]; }
      var u = poe(p[0] + nx, p[1] + ny), v = poe(p[0] - nx, p[1] - ny); m.v.push([u[0], u[1], u[2], luz || 0], [v[0], v[1], v[2], luz || 0]); L.push(m.v.length - 2);
    }
    for (i = 1; i < n; i++) { H.tri(m, L[i - 1], L[i - 1] + 1, L[i]); H.tri(m, L[i], L[i - 1] + 1, L[i] + 1); }
  }
  function tarja(m, x0, x1, y0, y1, poe, luz) { var i = m.v.length; [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(function (q) { var p = poe(q[0], q[1]); m.v.push([p[0], p[1], p[2], luz || 0]); }); F().tri(m, i, i + 1, i + 2); F().tri(m, i, i + 2, i + 3); }

  /* ------------------------------------------------------------------ PARAFUSO DO BORNE (fenda em cruz) e COLAR em volta dele */
  function parafuso(G, x, y, z, R, nv, giro, chao) {   /* chao = até onde a fenda pode descer (o fundo escuro do poço fica logo abaixo) */
    var H = F(), i, a, c = Math.cos(giro), s = Math.sin(giro), g = R * 0.17, b = R * 0.72;
    function cruz(k) { return [[b, g], [g, g], [g, b], [-g, b], [-g, g], [-b, g], [-b, -g], [-g, -g], [-g, -b], [g, -b], [g, -g], [b, -g]].map(function (q) { return [q[0] * c * k - q[1] * s * k, q[0] * s * k + q[1] * c * k]; }); }
    if (nv === 2) return;
    if (nv === 1) {
      H.torno(G.metal, [[z - 1, R], [z, R]], 8, { eixo: [0, 0, 1], c: [x, y, 0], fase: PI / 8 });
      [[b, g], [g, b]].forEach(function (d) { var k = G.escuro.v.length; [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (e) { G.escuro.v.push([x + e[0] * d[0] * c - e[1] * d[1] * s, y + e[0] * d[0] * s + e[1] * d[1] * c, z + 0.06, 0]); }); H.tri(G.escuro, k, k + 1, k + 2); H.tri(G.escuro, k, k + 2, k + 3); });
      return;
    }
    var m = G.metal, n = 18, fo = [], fu = [], pts = [], cr = cruz(1), base;
    H.abrir(m); base = m.v.length;
    for (i = 0; i < n; i++) { a = TAU * i / n; pts.push([R * 0.94 * Math.cos(a), R * 0.94 * Math.sin(a)]); fo.push(i); }
    cr.forEach(function (q, j) { pts.push(q); fu.push(n + j); });
    pts.forEach(function (q) { m.v.push([x + q[0], y + q[1], z, 0]); });
    H.chapa.triangular(pts, fo, [fu]).forEach(function (t) { H.tri(m, base + t[0], base + t[1], base + t[2]); });
    var fora = H.anel(m, pts.slice(0, n).map(function (q) { return [x + q[0] / 0.94, y + q[1] / 0.94, z - 0.35, 0]; })), fim = H.anel(m, pts.slice(0, n).map(function (q) { return [x + q[0] / 0.94, y + q[1] / 0.94, z - 2, 0]; }));
    H.liga(m, { i: fora.i, n: n }, { i: base, n: n }); H.liga(m, fim, fora); for (i = 1; i < n - 1; i++) H.tri(m, fim.i, fim.i + i + 1, fim.i + i);
    var fundo = H.anel(m, cruz(0.82).map(function (q) { return [x + q[0], y + q[1], Math.max(z - 1.2, chao), -0.82]; })); H.liga(m, { i: base + n, n: 12 }, fundo);
    var k = m.v.length; m.v.push([x, y, Math.max(z - 1.2, chao), -0.86]); for (i = 0; i < 12; i++) H.tri(m, k, fundo.i + i, fundo.i + (i + 1) % 12);
  }
  /* o anel de plástico em volta do parafuso, com o poço dele: r0 embaixo, r1 em cima, ri por dentro. z = face do corpo, alto = quanto sobe */
  function colar(G, x, y, z, alto, r0, r1, ri, nv) {
    var H = F(), n = nv === 0 ? 24 : 10; if (nv === 2) return;
    var S = alto > 0.2 ? [[z - 0.6, r0], [z, r0], [z + alto - 0.3, r1 + 0.15], [z + alto, r1 - 0.15], [z + alto, ri + 0.2], [z + alto - 0.3, ri], [z - 0.6, ri]] : [[z - 0.6, r0], [z + 0.05, r0], [z + 0.12, r1], [z + 0.12, ri + 0.15], [z - 0.1, ri], [z - 0.6, ri]];
    if (nv === 1) S = [[z - 0.6, r0], [z + Math.max(0.12, alto), r1], [z + Math.max(0.12, alto), ri], [z - 0.6, ri]];
    H.torno(G.corpo, S, n, { volta: true, eixo: [0, 0, 1], c: [x, y, 0] });
    var k = G.escuro.v.length, i; G.escuro.v.push([x, y, z + 0.03, 0]); for (i = 0; i < n; i++) G.escuro.v.push([x + (ri + 0.05) * Math.cos(TAU * i / n), y + (ri + 0.05) * Math.sin(TAU * i / n), z + 0.03, 0]); for (i = 0; i < n; i++) H.tri(G.escuro, k, k + 1 + i, k + 1 + (i + 1) % n);
  }

  /* ------------------------------------------------------------------ TAMBOR E ALAVANCA
   * o = { y (centro), zf (face), fundo (quanto o centro fica para dentro da face), R (tambor), Rb (bochecha), x0, x1 (tambor), b: [[x0, x1]…] (bochechas), ponta (raio da ponta), ang, meia } */
  function setor(R, fundo, k, folga) {   /* a calota que sai da face: [z − zf, y − yc] */
    var a = Math.acos(fundo / R), o = [], i; for (i = 0; i <= k; i++) { var t = -a + 2 * a * i / k; o.push([R * Math.cos(t) - fundo, R * Math.sin(t)]); }
    o.push([-(folga || 1), o[o.length - 1][1]]); o.push([-(folga || 1), o[0][1]]); return F().chapa.virado(o);
  }
  function tambor(G, xc, o, nv) {
    var k = nv === 0 ? 10 : nv === 1 ? 4 : 2, D = setor(o.R, o.fundo, k), B = setor(o.Rb, o.fundo, k);
    function em(z, y) { return [o.zf + z, o.y + y]; }
    barra(G.manopla, D, xc + o.x0, xc + o.x1, 0, em);
    if (nv < 2) o.b.forEach(function (b) { barra(G.corpo, B, xc + b[0], xc + b[1], nv === 0 ? 0.35 : 0, em); });
  }
  /* corte da alavanca no plano (r, t): r = distância ao centro do tambor; t = de través. Cabo reto e, no disjuntor, a cabeça mais grossa que ele */
  function corteAlavanca(o, k, soCabeca) {
    var p = o.ponta, h = o.meia, c = o.colo;
    if (c == null) return perfil([[o.R - 0.8, -h, 0], [p, -h * 0.8, h * 0.9], [p, h * 0.8, h * 0.9], [o.R - 0.8, h, 0]], k);
    if (soCabeca) return perfil([[c, -h, 1.1], [p, -h, h * 0.75], [p, h, h * 0.75], [c, h, 1.1]], k);
    return perfil([[o.R - 0.8, -h * 0.66, 0], [c, -h * 0.66, 0], [c + 0.4, -h, 0.3], [p, -h, h * 0.75], [p, h, h * 0.75], [c + 0.4, h, 0.3], [c, h * 0.66, 0], [o.R - 0.8, h * 0.66, 0]], k);
  }
  function giraAlavanca(o) { var c = Math.cos(o.ang), s = Math.sin(o.ang), z0 = o.zf - o.fundo; return function (r, t) { return [z0 + r * c - t * s, o.y + r * s + t * c]; }; }
  function naFrenteDoTambor(o, x, grau) { var z0 = o.zf - o.fundo, a = grau * PI / 180, c = Math.cos(a), s = Math.sin(a), R = o.R + 0.06; return function (u, v) { return [x + u, o.y + R * s + v * c, z0 + R * c - v * s]; }; }

  /* ------------------------------------------------------------------ FICHAS DE FORMA (mm). Só o que a família não dá: ela manda largura, altura, profundidade e face */
  var ORIGEM = { FT86: "Steck FT-86/01, p. 5 e 6", FT46: "Steck FT-46/00, p. 4", DPS: "catálogo Steck, p. 64 e 65" };
  var FICHA = {
    mini: { passo: 17.7, alto: 38.5, baixo: -37.9, trava: -40.5, corpo: 36.9, colar: 2.1, face: 61, r: 3.5, px: 0, py: [32.2, -31.8], pr: 3.6, c0: 5.85, c1: 5.0, ci: 4.1,
      tam: { y: -8.1, fundo: 6.6, R: 9.35, Rb: 9.05, x0: -5, x1: 5, b: [[-8.3, -5.05], [5.05, 8.1]], ponta: 17.9, meia: 3, colo: 13.2, ang: -PI / 4 }, marca: [15.3, 2.7, 11.7, 8.4, 5.3, 1.9, 1.25], fonte: ORIGEM.FT86 },
    geral: { passo: 27, alto: 40.4, baixo: -40.2, trava: -46, corpo: 44, colar: 0, face: 60, r: 3, px: -4.6, py: [31.2, -29.6], pr: 3.9, c0: 5, c1: 4.8, ci: 4.4,
      tam: { y: -8.3, fundo: 6.4, R: 9.35, Rb: 9.05, x0: -5.5, x1: 6.7, b: [[-11.6, -5.55], [6.75, 12.6]], ponta: 18.4, meia: 3.4, colo: 13, ang: -PI / 4 }, marca: [16.9, 2.8, 12.1, 9, 6, 1.85, 1.2], fonte: ORIGEM.FT86 },
    dr: { passo: 18, alto: 41, baixo: -39.6, trava: -41, corpo: 50, face: 65.9, r: 2, py: [33.5, -31.5], pr: 3.6, c0: 5.6, c1: 5.5, ci: 4.2,
      tam: { y: -8.2, fundo: 3.7, R: 8.9, Rb: 9.3, x0: -14.1, x1: -0.6, b: [[-16.6, -14.15], [-0.55, 2.1]], ponta: 18.3, meia: 2.2, colo: null, ang: -42 * PI / 180 }, fonte: ORIGEM.FT46 },
    dps: { passo: 18, alto: 45.2, baixo: -44.8, trava: -45.8, corpo: 49.5, face: 70, r: 3, py: [37.6, -37.1], pr: 3.6, c0: 4.6, c1: 4.5, ci: 4.1, fonte: ORIGEM.DPS }
  };
  /* o perfil lateral inteiro: corpo, face, encaixe do trilho (35 mm) e, no mini e no DPS, a corcova do topo e da base */
  function lado(q, nv) {
    var c = q.zc, f = q.zf, h = q.hf, a = q.ya, b = q.yb, r = q.r, V;
    if (nv === 2) V = [[0, a], [c, a], [c, h], [f, h], [f, -h], [c, -h], [c, b], [0, b], [0, -18.5], [TRAS, -18.5], [TRAS, 17.5], [0, 17.5]];
    else V = (q.corcova ? [[0, a - 2, 0.8], [8.7, a - 2, 0], [16, a, 3], [23.5, a, 0], [26, a + 1, 0.8], [29, a + 1, 0.8], [31.5, a, 0]] : [[1.2, a, 0.5]]).concat([[c, a, 0.9], [c, h + 4, 0], [c, h, 0], [f, h, r]].concat(nv === 0 ? [[f, 7, 0], [f, 3, 0]] : [], [[f, -h, r], [c, -h, 0], [c, -h - 4, 0], [c, b, 0.9]]),   /* os pontos no meio da face seguram a sombra da alavanca e do degrau perto deles: sem eles ela descia pela face inteira */
      q.corcova ? [[31.5, b, 0], [29, b - 1, 0.8], [26, b - 1, 0.8], [23.5, b, 0], [16, b, 3], [8.7, b + 2, 0], [0, b + 2, 0.8]] : [[0, b, 0.8]], [[0, -21, 0.6], [2, -19, 0], [TRAS, -19, 0], [TRAS, 17.5, 0], [4.6, 17.5, 0], [3.8, 16.2, 0.5], [0, 16.2, 0.8]]);
    return perfil(V, nv === 0 ? 3 : 1);
  }
  function novas() { var G = {}, H = F(); ["corpo", "manopla", "metal", "escuro", "janela", "botao", "preto", "cor", "branco", "trava", "costura", "teste", "moldura"].forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; }); return G; }
  function bocaDoFio(G, x, a, b, zc, w, nv) {   /* a entrada do cabo, no topo e na base */
    if (nv === 2) return; var H = F(); [[a, 1], [b, -1]].forEach(function (e) { var k = G.escuro.v.length, y = e[0] + e[1] * 0.04; [[x - w / 2, zc - 15], [x + w / 2, zc - 15], [x + w / 2, zc - 7], [x - w / 2, zc - 7]].forEach(function (p) { G.escuro.v.push([p[0], y, p[1], 0]); }); if (e[1] > 0) { H.tri(G.escuro, k, k + 2, k + 1); H.tri(G.escuro, k, k + 3, k + 2); } else { H.tri(G.escuro, k, k + 1, k + 2); H.tri(G.escuro, k, k + 2, k + 3); } });
  }
  function clipe(G, x, w, yb, yt, nv) { if (nv < 2) { bloco(G.trava, x, (yb + 1 + yt) / 2, w, yb + 1 - yt, 3.9, 5.7, 0); if (nv === 0) barra(G.trava, F().chapa.virado([[0.4, -20.4], [3.4, -20.4], [3.4, -14.2], [0.4, -17.4]]), x - w / 2, x + w / 2, 0); } }

  /* o flanco da caixa: as duas costuras em S, os rebites e a janela de identificação, lidos no desenho lateral */
  function flanco(m, s, xf, ya, yb, geral, hf) {
    var H = F(), x = s * (xf + 0.04); function poe(z, y) { return [x, y, z]; }
    function risca(P) { fita(m, P, 0.11, poe, H, -0.4); }
    function vira(k0) { if (s > 0) for (var i = k0; i < m.f.length; i++) m.f[i] = [m.f[i][0], m.f[i][2], m.f[i][1]]; }   /* no plano (z, y) o sentido da volta é o contrário do de (x, y) */
    var k0 = m.f.length;
    if (geral) { risca([[17.5, ya - 0.5], [17.5, 17], [11.5, 9], [11.5, -8], [17.5, -16], [17.5, yb + 0.5]]); risca([[38, ya - 0.5], [38, 25], [42.7, 19], [42.7, -21], [38, -28], [38, yb + 0.5]]); }
    else { risca([[18, ya - 0.5], [18, 33.7], [15.4, 29.9], [11.5, 23.2], [11.5, -21.8], [15.4, -28.7], [18, -33.5], [18, yb + 0.5]]); risca([[34.8, ya - 0.5], [34.8, 24.8], [39.4, 16.4], [39.4, -13], [34.8, -21.4], [34.8, yb + 0.5]]); }
    (geral ? [[10, 29, 2.4], [11, -19, 2.4], [55, 18.5, 2.3], [55, -18.5, 2.3]] : [[13, 34.2, 2.2], [6.1, 27.8, 1.75], [12.4, -33.3, 2.2], [39.8, 24.6, 1.9], [39.8, -23.9, 1.9], [61.5, -8.1, 2.2], [54.4, -18.5, 1.8], [58.8, -18.9, 1.8]]).forEach(function (r) { risca(H.chapa.circulo(r[2], 12).concat([[r[2], 0]]).map(function (q) { return [r[0] + q[0], r[1] + q[1]]; })); });
    if (!geral) risca([[42.4, hf - 9.3], [56.5, hf - 9.3], [56.5, hf - 1.8], [42.4, hf - 1.8], [42.4, hf - 9.3]]);
    vira(k0);
  }
  /* o símbolo do polo: entrada, contato, térmico e magnético, saída */
  function simbolo(m, x, y, num1, poe) {
    var H = F(), w = 0.075; texto(m, String(num1), x - 0.9, y + 0.3, 1.1, poe, { alinha: "centro", peso: 0.12 }); texto(m, String(num1 + 1), x - 0.9, y - 5.6, 1.1, poe, { alinha: "centro", peso: 0.12 });
    [[[x, y + 0.9], [x, y - 0.8]], [[x - 0.45, y - 0.35], [x + 0.45, y - 1.25]], [[x + 0.45, y - 0.35], [x - 0.45, y - 1.25]], [[x - 0.9, y - 1.3], [x, y - 2.5], [x, y - 2.8], [x + 0.7, y - 2.8], [x + 0.7, y - 3.6], [x, y - 3.6], [x, y - 3.9], [x + 0.6, y - 4.1], [x + 0.75, y - 4.6], [x + 0.5, y - 5.1], [x, y - 5.2], [x, y - 6.1]]].forEach(function (P) { fita(m, P, w, poe, H); });
  }

  /* DISJUNTOR de n polos */
  function disjuntor(o) {
    var K = o.geral ? FICHA.geral : FICHA.mini, G = novas(), nv = o.nivel || 0, n = o.n, P = o.W / n, i, kp = P / K.passo;
    var zc = TRAS + (o.Dc - (K.colar || 0)), zf = TRAS + o.Dt - (o.geral ? 12.5 : 12), ya = K.alto * o.alt / (o.geral ? 86.4 : 80), yb = K.baixo * o.alt / (o.geral ? 86.4 : 80), hf = o.Hf / 2;
    var L = lado({ zc: zc, zf: zf, hf: hf, ya: ya, yb: yb, r: K.r, corcova: !o.geral }, nv), T = {}, k; for (k in K.tam) T[k] = K.tam[k]; T.zf = zf; if (o.ligado) T.ang = PI / 4;
    function frente(x, y) { return [x, y, zf + 0.05]; }
    if (nv === 2) barra(G.corpo, L, -o.W / 2, o.W / 2, 0);
    for (i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * P;
      if (nv < 2) barra(G.corpo, L, x - P / 2 + 0.03, x + P / 2 - 0.03, nv === 0 ? 0.4 : 0);
      var To = {}; for (k in T) To[k] = T[k]; tambor(G, x, To, nv);
      [0, 1].forEach(function (s) { var y = K.py[s] * (s ? yb / K.baixo : ya / K.alto); colar(G, x + K.px * kp, y, zc, K.colar || 0, K.c0, K.c1, K.ci, nv); parafuso(G, x + K.px * kp, y, zc + (K.colar ? 0.9 : 0.14), K.pr, nv, 0.35 + i * 0.5 + s * 0.8, zc + 0.06);
        if (nv === 0 && n > 1 && !o.geral) bloco(G.corpo, x - 1.4, (s ? -1 : 1) * (hf + 1.5), 6, 3, zc - 0.5, zc + 1.5, 0.3); });
      bocaDoFio(G, x + K.px * kp, ya, yb, zc, 8.5, nv);
      if (nv < 2 && (i === 0 || i === n - 1)) clipe(G, x, 8, yb, K.trava * o.alt / (o.geral ? 86.4 : 80), nv);
      /* a alavanca: solta no monopolar; ligada pela travessa nos demais */
      var g = giraAlavanca(T), corte = corteAlavanca(T, nv === 0 ? 3 : 1);
      if (n === 1) barra(G.manopla, corte, x + T.x0 + 0.3, x + T.x1 - 0.3, nv === 0 ? 0.5 : 0, g);
      else if (nv < 2) barra(G.manopla, perfil([[T.R - 0.8, -T.meia * 0.66, 0], [T.colo + 0.6, -T.meia * 0.66, 0], [T.colo + 0.6, T.meia * 0.66, 0], [T.R - 0.8, T.meia * 0.66, 0]], 0), x + T.x0 + 0.3, x + T.x1 - 0.3, 0, g);
      if (nv === 0) { var tb = naFrenteDoTambor(T, x + (T.x0 + T.x1) / 2, o.ligado ? -20 : 21); if (o.ligado) texto(G.branco, "I\u00b7ON", 0, 0, 1.6, tb, { alinha: "centro" }); else texto(G.branco, "O\u00b7OFF", 0, 0, 1.6, tb, { alinha: "centro" }); }
      /* a janela da posição dos contatos: cinza com a faixa branca na ponta com o disjuntor desligado (foto ampliada). A ficha não diz a cor do ligado: aí ela fica escura, sem cor inventada */
      if (o.geral && nv < 2) { bloco(o.ligado ? G.escuro : G.janela, x + 9.6, 3.8, 7.4, 2.6, zf - 0.6, zf + 0.08, 0); if (!o.ligado && nv === 0) tarja(G.branco, x + 11.1, x + 12.7, 2.6, 5, function (u, v) { return [u, v, zf + 0.12]; }); }
    }
    if (n > 1) {
      barra(G.manopla, corteAlavanca(T, nv === 0 ? 3 : 1, true), -o.W / 2 + 0.4, o.W / 2 - 0.4, nv === 0 ? 0.9 : 0, giraAlavanca(T));
      if (nv === 0) [-1, 1].forEach(function (s) { var g2 = giraAlavanca(T), q = [[15, -T.meia - 0.04], [17, -T.meia - 0.04], [17, -T.meia + 0.5], [15, -T.meia + 0.5]]; barra(G.escuro, F().chapa.virado(q), s * P * 0.5 - 2.2, s * P * 0.5 + 2.2, 0, g2); });
    }
    if (nv === 0) [-1, 1].forEach(function (s) { flanco(G.costura, s, o.W / 2, ya, yb, o.geral, hf); });
    /* a gravação da face: a marca e o que identifica o disjuntor. A corrente vai grande, no vão que o produto deixa para ela */
    var M = K.marca, xe = -o.W / 2 + 1.3, xd = -o.W / 2 + P - 1.3;
    if (nv === 0) {
      if (o.marca) { texto(G.cor, "STECK", xe, M[0], M[1], frente, { peso: 0.24, esp: 0.17 }); var fim = xe + larguraTexto("STECK", M[1], 0.17) + 0.8; if (o.geral) tarja(G.cor, fim, xd + 0.4, M[0] - 1.6, M[0] + 1.6, frente); for (i = 1; i < n; i++) { var xp = -o.W / 2 + i * P; tarja(G.cor, xp + (o.geral ? 1 : i === 1 ? 0.2 : -0.2), xp + P - (i === n - 1 || o.geral ? 1 : 0), M[0] - 1.6, M[0] + 1.6, frente); } }
      texto(G.preto, o.serie || "SD", xe, M[2], M[5], frente); texto(G.preto, n + "P", xd - (o.geral ? 9.5 : 0), M[2], M[5], frente, { alinha: "direita" });
      [n > 1 ? "400V~" : "230/400V~", "50/60HZ", o.norma || "", (o.kA ? Math.round(o.kA * 1000) + "A" : "")].forEach(function (s, j) { if (s) texto(G.preto, s, xe, M[4] - j * 1.95, M[6] * 1.08, frente, { peso: 0.12, esp: 0.2, lx: 0.72 }); });
      if (o.geral) for (i = 0; i < n; i++) simbolo(G.preto, xd - 0.4 - (n - 1 - i) * 2.7, 11.6, 2 * i + 1, frente);
      else for (i = 0; i < n; i++) simbolo(G.preto, n > 1 ? xd + 3 + i * 2.9 : xd - 0.7, M[4] + 0.6, 2 * i + 1, frente);
    }
    if (nv < 2 && o.rotulo) texto(G.preto, o.rotulo, xe, nv === 0 ? M[3] : 9, nv === 0 ? 2.3 : 3.4, frente, { peso: nv === 0 ? 0.17 : 0.18 });
    return G;
  }

  /* o esquema do DR: polos com contato, o toroide em volta deles, o disparador e o botão de teste com o resistor */
  function esquemaDr(m, x, y, n, poe) {
    var H = F(), w = 0.08, p = n > 2 ? 1.9 : 2.2, x1 = x + 4.6, xf = x1 + (n - 1) * p, i, yt = y - 6.2; function r(P) { fita(m, P, w, poe, H); }
    for (i = 0; i < n; i++) { var q = x1 + i * p; r([[q, y], [q, y - 1.2]]); r([[q - 0.7, y - 1.4], [q, y - 2.9], [q, y - 8.2]]); texto(m, i ? String(2 * i - 1) : "N", q - 0.8, y + 0.1, 1, poe, { alinha: "centro" }); texto(m, i ? String(2 * i) : "N", q - 0.8, y - 8.3, 1, poe, { alinha: "centro" }); }
    r([[x1 - 1.1, yt + 1], [xf + 1.1, yt + 1], [xf + 1.7, yt], [xf + 1.1, yt - 1], [x1 - 1.1, yt - 1], [x1 - 1.7, yt], [x1 - 1.1, yt + 1]]);
    r([[xf + 1.7, yt], [xf + 2.4, yt]]); r([[xf + 2.4, yt - 0.9], [xf + 3.7, yt - 0.9], [xf + 3.7, yt + 1.1], [xf + 2.4, yt + 1.1], [xf + 2.4, yt - 0.9]]); r([[xf + 3, yt + 1.1], [xf + 3, y - 2.2]]);
    for (i = 0; i < 4; i++) r([[x1 + i * (xf + 2.2 - x1) / 4, y - 2.1], [x1 + (i + 0.55) * (xf + 2.2 - x1) / 4, y - 2.1]]);
    r([[x1, y - 0.6], [x + 1.4, y - 0.6], [x + 1.4, y - 1.8]]); r([[x + 0.8, y - 2], [x + 1.4, y - 3.2], [x + 1.4, y - 4.4]]); r([[x + 1, y - 4.4], [x + 1.8, y - 4.4], [x + 1.8, y - 6.4], [x + 1, y - 6.4], [x + 1, y - 4.4]]); r([[x + 1.4, y - 6.4], [x + 1.4, y - 7.6], [x1 + p * (n - 1), y - 7.6]]); texto(m, "T", x + 0.1, y - 2.4, 1, poe, { alinha: "centro" });
  }

  /* INTERRUPTOR DIFERENCIAL de 2 ou 4 polos: botão de teste e alavanca à esquerda, gravação à direita */
  function diferencial(o) {
    var K = FICHA.dr, G = novas(), nv = o.nivel || 0, n = o.n, W = o.W, x0 = -W / 2, zc = o.Dc, zf = o.Dt - 12.1, hf = o.Hf / 2, e = o.alt / 82, ya = K.alto * e, yb = K.baixo * e, i, T = {}, k, dx = x0 + 18;
    for (k in K.tam) T[k] = K.tam[k]; T.zf = zf; if (o.ligado) T.ang = 42 * PI / 180;
    function frente(x, y) { return [x, y, zf + 0.05]; }
    function noCorpo(x, y) { return [x, y, zc + 0.05]; }
    barra(G.corpo, lado({ zc: zc, zf: zf, hf: hf, ya: ya, yb: yb, r: K.r }, nv), x0, W / 2, nv === 0 ? 0.5 : 0);
    tambor(G, dx, T, nv); barra(G.manopla, corteAlavanca(T, nv === 0 ? 3 : 1), dx + T.x0 + 0.2, dx + T.x1 - 0.2, nv === 0 ? 0.5 : 0, giraAlavanca(T));
    /* o bloco do botão de teste e o botão */
    if (nv < 2) { bloco(G.corpo, dx - 7.3, 13.9, 18.8, 17, zf - 0.5, zf + 5.2, nv === 0 ? 1 : 0); bloco(G.botao, dx - 7.35, 15.2, 13.5, 10.5, zf + 5, zf + 8.3, nv === 0 ? 0.9 : 0.6); }
    else bloco(G.botao, dx - 7.35, 15.2, 13.5, 10.5, zf - 0.5, zf + 8.3, 0);
    if (nv < 2) texto(G.teste, "T", dx - 7.35, 15.2, 5, function (x, y) { return [x, y, zf + 8.35]; }, { alinha: "centro", peso: 0.16, luz: -0.4 });
    if (nv === 0) texto(G.costura, "TEST", dx - 7.35, 8.1, 1.9, function (x, y) { return [x, y, zf + 5.25]; }, { alinha: "centro", luz: -0.25 });
    for (i = 0; i < n; i++) {
      var x = (i - (n - 1) / 2) * W / n + 0.2;
      [0, 1].forEach(function (s) { var y = K.py[s] * e; colar(G, x, y, zc, 0, K.c0, K.c1, K.ci, nv); parafuso(G, x, y, zc + 0.14, K.pr, nv, 0.3 + i * 0.6 + s, zc + 0.06);
        if (nv === 0) [-4.6, 4.6].forEach(function (d) { var b = s ? yb : ya, c = s ? -1 : 1; tarja(G.costura, x + d - 0.12, x + d + 0.12, Math.min(y + c * 3.4, b - c * 0.4), Math.max(y + c * 3.4, b - c * 0.4), noCorpo, -0.35); }); });
      if (nv < 2) { var yv = -hf - 2.6; bloco(G.escuro, x, yv, 11.3, 3.8, zc - 0.4, zc + 0.06, 0); if (nv === 0) [-0.9, 0.9].forEach(function (d) { bloco(G.corpo, x, yv + d, 11.3, 0.9, zc - 0.3, zc + 0.35, 0.15); }); }
      bocaDoFio(G, x, ya, yb, zc, 9, nv);
    }
    if (nv === 0) { texto(G.branco, o.ligado ? "I\u00b7ON" : "O\u00b7OFF", 0, 0, 2.1, naFrenteDoTambor(T, dx + (T.x0 + T.x1) / 2, o.ligado ? -22 : 22), { alinha: "centro" }); [ya - 2.4, yb + 2.4].forEach(function (y) { texto(G.costura, "N", x0 + 1.2, y, 2.6, noCorpo, { luz: -0.25 }); }); }
    if (nv < 2) clipe(G, x0 + W / 2, 12, yb, K.trava * e, nv);
    var xe = dx + 4.3, xd = n === 2 ? W / 2 - 1.6 : xe + 13;
    if (nv === 0) {
      if (o.marca) { texto(G.cor, "STECK", xe, 17.7, 2.1, frente, { peso: 0.24, esp: 0.17 }); if (n > 2) tarja(G.cor, xe + 13.5, W / 2 - 1.6, 16, 19, frente); }
      texto(G.preto, "SDR", xe, 13.9, 1.9, frente); texto(G.preto, n + "P", xd, 13.9, 1.9, frente, { alinha: "direita" });
      texto(G.preto, (n > 2 ? "400" : "230") + "V~", xe, 7.6, 1.2, frente, { esp: 0.24 }); bloco(G.janela, xe + 2.8, 4, 4.5, 2.6, zf - 0.5, zf + 0.06, 0);
      ["I\u0394N " + String(o.sens / 1000).replace(".", ",") + "A", o.kA ? "INC=" + Math.round(o.kA * 1000) + "A" : "", "IEC 61008-1"].forEach(function (s, j) { if (s) texto(G.preto, s, xe, 0.4 - j * 2.3, 1.15, frente, { peso: 0.12, esp: 0.2, lx: 0.8 }); });
      esquemaDr(G.preto, xe, -7.6, n, frente);
    }
    if (nv < 2 && o.rotulo) texto(G.preto, o.rotulo, xe, nv === 0 ? 10.7 : 9, nv === 0 ? 2.3 : 3.4, frente, { peso: 0.17 });
    return G;
  }

  /* DPS de cartucho, um polo */
  function protetor(o) {
    var K = FICHA.dps, G = novas(), nv = o.nivel || 0, W = o.W, zc = TRAS + o.Dc, zf = o.Dt, hf = o.Hf / 2, e = o.alt / 92, ya = K.alto * e, yb = K.baixo * e, L = -W / 2 + 1.4;
    function frente(x, y) { return [x, y, zf + 0.05]; }
    function noCorpo(x, y) { return [x, y, zc + 0.05]; }
    barra(G.corpo, lado({ zc: zc, zf: zf, hf: hf, ya: ya, yb: yb, r: K.r, corcova: true }, nv), -W / 2, W / 2, nv === 0 ? 0.45 : 0);
    [0, 1].forEach(function (s) { var y = K.py[s] * e; colar(G, 0, y, zc, 0, K.c0, K.c1, K.ci, nv); parafuso(G, 0, y, zc + 0.14, K.pr, nv, 0.4 + s, zc + 0.06); });
    bocaDoFio(G, 0, ya, yb, zc, 9, nv); if (nv < 2) clipe(G, 0, 8, yb, K.trava * e, nv);
    if (nv < 2) { bloco(G.escuro, 0, hf + 2.4, 2, 4.8, zc - 0.5, zc + 0.05, 0); bloco(G.escuro, 0, -hf - 2.4, 2.9, 4.8, zc - 0.5, zc + 0.05, 0); bloco(G.corpo, 0, hf + 2.4, 1.3, 4.2, zc - 0.4, zc + 0.4, 0); bloco(G.corpo, 0, -hf - 2.4, 2.2, 4.2, zc - 0.4, zc + 0.4, 0); }
    /* a janela de estado: verde-clara = em funcionamento, de cantos redondos e com a moldura branca (foto) */
    if (nv < 2) pastilha(G.moldura, 1.4, 11.05, 5.7, 4.1, 1.5, zf - 0.4, zf + 0.06); pastilha(G.janela, 1.25, 11.25, 4.5, 2.9, 1.1, zf - 0.4, zf + 0.12);
    var tx = o.claro ? G.preto : G.branco;
    if (nv === 0) {
      if (o.marca) texto(o.claro ? G.cor : G.branco, "STECK", 0, 18.2, 2.5, frente, { peso: 0.24, esp: 0.17, alinha: "centro" });
      texto(tx, "L/N", -W / 2 + 0.55, K.py[0] * e, 1.5, noCorpo, { lx: 0.85 });
      [[-2, 2], [-1.2, 1.2], [-0.5, 0.5]].forEach(function (q, j) { tarja(tx, 5.9 + q[0], 5.9 + q[1], yb + 8 - j, yb + 8.3 - j, noCorpo); }); tarja(tx, 5.75, 6.05, yb + 8.3, yb + 10.2, noCorpo);
      ["CLASSE II", "IMAX: " + o.imax + "KA", o.inom ? "IN: " + o.inom + "KA" : "", "UC: " + o.uc + "VCA", o.up ? "UP: " + String(o.up).replace(".", ",") + "KV" : ""].forEach(function (s, j) { if (s) texto(tx, s, L - 0.2, -3.8 - j * 2.75, 1.65, frente, { esp: 0.2, lx: 0.85 }); });
      texto(tx, "STATUS", L + 2.6, 7.9, 1.4, frente, { esp: 0.2, lx: 0.85 }); tarja(tx, 6.8, 7, 7.2, 8.2, frente); fita(tx, [[6.4, 8], [6.9, 8.7], [7.4, 8]], 0.1, frente, F());
    } else if (nv === 1) texto(tx, o.imax + "KA", 0, -6, 3.2, frente, { alinha: "centro", peso: 0.17 });
    return G;
  }
  /* tampa cega de um módulo (a reserva do quadro) */
  function cega(o) { var G = novas(), nv = o.nivel || 0, h = o.Hf / 2, z1 = TRAS + o.Dt - 12; barra(G.corpo, perfil([[z1 - 16, h, 0], [z1, h, nv === 2 ? 0 : 2.5], [z1, -h, nv === 2 ? 0 : 2.5], [z1 - 16, -h, 0]], nv === 0 ? 3 : 1), -o.W / 2 + 0.05, o.W / 2 - 0.05, nv === 0 ? 0.4 : 0); return G; }

  /* ------------------------------------------------------------------ GERADOR: P em METROS, como as fórmulas da família
   * tp: 0 disjuntor até 63 A · 1 DR · 2 DPS · 3 tampa cega · 4 disjuntor de 80 a 125 A. n polos; W, alt, Dc, Dt, Hf as cotas da ficha; lig 1 = ligado; vm 1 = manopla vermelha (a da ficha), 0 = preta;
   * claro 1 = DPS de corpo claro; in, cv (0 sem, 1 B, 2 C, 3 D), ka, sens, imax, inom, uc, up: o que vai gravado */
  var CURVA = ["", "B", "C", "D"];
  var PARTES = [["corpo", "corpo", "Corpo", "plástico cinza din"], ["manopla", "manopla", "Alavanca", "manípulo vermelho"], ["trava", "trava", "Trava do trilho", "manípulo vermelho"], ["botao", "botao", "Botão de teste", "manípulo vermelho"], ["metal", "borne", "Parafusos dos bornes", "aço galvanizado estampado"],
    ["escuro", "vao", "Vãos", "borracha preta", "plana"], ["janela", "janela", "Janela", "indicador dps verde"], ["preto", "gravacao", "Gravação", "borracha preta", "plana"], ["cor", "marca", "Marca", "manípulo vermelho", "plana"], ["branco", "letra", "Letra clara", "Plástico branco", "plana"], ["costura", "costura", "Sulcos e relevos do corpo", "plástico cinza din", "plana"], ["teste", "teste", "Letra do botão de teste", "manípulo vermelho", "plana"], ["moldura", "moldura", "Moldura da janela", "Plástico branco"]];
  /* TOM MEDIDO NA FOTO (28/12/2026, mediana da área iluminada, 0 a 255): disjuntor 216 neutro; DR de 2 polos cinza-claro quente (204 a 223, 199 a 219, 197 a 216); DR de 4 polos quase branco (236);
     vermelho do disjuntor e do DR de 2 polos (198, 49, 49) a (219, 44, 56); do DPS e do DR de 4 polos (240, 67, 76) a (254, 53, 69). Cada tom é um material do js/bim.js (FAM_PBR) */
  var TOM = { quente: "plástico cinza quente din", branco: "plástico branco din", vivo: "plástico vermelho din", visor: "visor cinza din" };
  function troca(cor, de, para) { cor.forEach(function (d) { if (d[3] === de) d[3] = para; }); }
  function dispositivo(P, nivel) {
    var tp = Math.round(P.tp), n = Math.max(1, Math.round(P.n || 1)), o = { n: n, W: P.W * 1000, alt: P.alt * 1000, Dc: P.Dc * 1000, Dt: P.Dt * 1000, Hf: P.Hf * 1000, nivel: nivel, ligado: P.lig === 1, marca: P.vm === 1, kA: P.ka || 0, geral: tp === 4 };
    if (!(tp >= 0 && tp <= 4)) throw new Error("tipo de dispositivo desconhecido (" + P.tp + ")");
    if (!(o.W > 10 && o.W < 200 && o.alt > 50 && o.alt < 130 && o.Hf > 25 && o.Hf < o.alt - 8 && o.Dc > 25 && o.Dt > o.Dc + 14)) throw new Error("medida fora do esperado (largura " + o.W + ", altura " + o.alt + ", face " + o.Hf + ", corpo " + o.Dc + ", total " + o.Dt + " mm)");
    var G, cor = PARTES.map(function (d) { return d.slice(); }), preta = P.vm !== 1; o.rotulo = P["in"] ? (CURVA[Math.round(P.cv || 0)] || "") + Math.round(P["in"]) + (tp === 1 || (tp === 4 && !P.cv) ? "A" : "") : "";
    if (tp === 0 || tp === 4) { o.norma = tp === 4 ? "NBR IEC 60947-2" : "NBR NM 60898"; G = disjuntor(o); if (tp === 4) cor[6][3] = TOM.visor; }
    else if (tp === 1) { if (n !== 2 && n !== 4) throw new Error("o DR é de 2 ou 4 polos (veio " + n + ")"); o.sens = P.sens || 30; G = diferencial(o); }
    else if (tp === 2) { o.claro = P.claro === 1; o.imax = Math.round(P.imax || 20); o.inom = P.inom || 0; o.uc = Math.round(P.uc || 275); o.up = P.up || 0; G = protetor(o); troca(cor, "manípulo vermelho", TOM.vivo); if (!o.claro) troca(cor, "plástico cinza din", TOM.vivo); }
    else G = cega(o);
    if (tp === 1) { cor[6][3] = "Plástico branco"; troca(cor, "plástico cinza din", n === 2 ? TOM.quente : TOM.branco); if (n === 4) troca(cor, "manípulo vermelho", TOM.vivo); }
    if (preta) cor[1][3] = "manípulo preto";
    return [G, cor];
  }
  /* o que não tem desenho nesta letra (vazio = tudo se escreve) */
  function semLetra(s) { return String(s == null ? "" : s).toUpperCase().split("").filter(function (c) { return c !== " " && !LETRA[(ACENTO[c] || c).charAt(0)]; }); }
  var EleFotoDin = { semLetra: semLetra, VERSAO: 1, GERADORES: { ele_din: dispositivo }, ORCAMENTO: { ele_din: 9500 }, SOMBRA: { ele_din: 0.55 },   /* na foto o borne, embaixo do degrau, tem 0,94 do tom da face */
     FICHA: FICHA, TRAS: TRAS, texto: texto, larguraTexto: larguraTexto, LETRA: LETRA, perfil: perfil, barra: barra };
  /* hid:geometria-fim */
  global.EleFotoDin = EleFotoDin;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoDin;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
