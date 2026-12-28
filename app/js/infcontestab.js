/* =====================================================================
 * infcontestab.js — ESTABILIDADE DE TALUDES POR FATIAS (INF-10, NativBIM Infra). Motor PURO (ES5, Node-testável), sem tela.
 *   InfContEstab.modelo(def)                      -> M  (normaliza perfil, camadas, água, sobrecarga, blocos) com M.pendencias (o que o projetista não informou)
 *   InfContEstab.fatiar(M, xc, yc, R, N)          -> { ok, fatias:[…], xa, xb, dir } do círculo (fatias verticais; base = arco inferior)
 *   InfContEstab.fs(fatias, metodo)               -> FS de UM círculo, "fellenius" ou "bishop"
 *   InfContEstab.buscar(M, metodo, opts)          -> círculo crítico: grade de CENTROS × RAIOS e refino por busca em padrão
 * MÉTODO DECLARADO (os resultados mudam de um método para outro; a tela e o memorial dizem qual foi usado):
 *   Fellenius (ordinário):  FS = Σ[c·l + (W·cosα − u·l)·tgφ] / Σ(W·senα)
 *   Bishop simplificado:    FS = Σ{[c·b + (W − u·b)·tgφ]/mα} / Σ(W·senα),  mα = cosα + senα·tgφ/FS   (iterativo)
 *   α = inclinação da base da fatia (positiva a favor do movimento); l = b/cosα; u = pressão neutra no meio da base.
 * MODELO: perfil do terreno de PROJETO (lista achatada [X,Y,X,Y…], X crescente, Y = cota); camadas HORIZONTAIS por cota ({topo, γ, γsat, c, φ}; a 1ª vai até o terreno, a última até o fundo);
 *   água por LINHA PIEZOMÉTRICA (u = γw·(cota piezométrica − cota da base), equipotenciais horizontais) ou por ru (u = ru·γ·h); sobrecarga uniforme em faixa; blocos rígidos convexos (muro).
 * TRINCA DE TRAÇÃO (d.trinca): "auto" = no topo da massa, até a profundidade em que o empuxo ativo de Rankine deixa de ser tração (2c'/(γ·√Ka) em solo homogêneo),
 *   limitada à metade da altura do círculo e ao nível d'água; número = profundidade máxima informada (m); vazio = sem trinca. d.trincaAgua = trinca cheia d'água (empuxo ½·γw·z²).
 *   ⚠ Círculo com o centro abaixo da saída é impossível e é SEMPRE recusado, a não ser que o trecho vertical caiba na trinca. Antes ele era aceito e valia por uma trinca
 *   sem limite: em corte íngreme com coesão dava FS MENOR que o do solo intacto em uns casos e MAIOR que o do solo trincado em outros (revisão de 27/12/2026).
 * ⚠ NÃO cobre: ancoragens, sismo, superfície não circular, fluxo (u pela rede), ruptura em camada inclinada. O que o projetista não informa (γ, c', φ', γsat com água) vira PENDÊNCIA: o motor não assume.
 * Testes: tools/test-infcontestab.js (paridade: ACADS 1(a) e Yamagami & Ueta 1988, com a página; controles negativos).
 * ===================================================================== */
(function (global) {
  "use strict";
  var GW = 9.81;
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function rad(g) { return g * Math.PI / 180; }

  /* ---------- perfil ---------- */
  function perfilDe(flat) {
    var X = [], Y = [], i, L = arr(flat);
    for (i = 0; i + 1 < L.length; i += 2) { var x = num(L[i], NaN), y = num(L[i + 1], NaN); if (fin(x) && fin(y)) { X.push(x); Y.push(y); } }
    /* ordena por X (estável) — o perfil é função de X */
    var idx = X.map(function (_, k) { return k; }).sort(function (a, b) { return X[a] - X[b] || a - b; });
    var X2 = idx.map(function (k) { return X[k]; }), Y2 = idx.map(function (k) { return Y[k]; });
    return { X: X2, Y: Y2, n: X2.length, xmin: X2[0], xmax: X2[X2.length - 1] };
  }
  function yEm(P, x, preso) {
    var n = P.n; if (n < 2) return null;
    if (x < P.xmin - 1e-9 || x > P.xmax + 1e-9) { if (!preso) return null; return x < P.xmin ? P.Y[0] : P.Y[n - 1]; }
    var lo = 0, hi = n - 1, m;
    while (hi - lo > 1) { m = (lo + hi) >> 1; if (P.X[m] <= x) lo = m; else hi = m; }
    var dx = P.X[hi] - P.X[lo]; if (dx < 1e-12) return Math.max(P.Y[lo], P.Y[hi]);
    return P.Y[lo] + (P.Y[hi] - P.Y[lo]) * (x - P.X[lo]) / dx;
  }

  /* ---------- modelo ---------- */
  function modelo(d) {
    d = d || {}; var pend = [], i;
    var P = perfilDe(d.perfil); if (P.n < 2) pend.push("pendente: perfil do terreno de projeto (mínimo 2 pontos).");
    var cam = arr(d.camadas).map(function (c) { return { nome: String(c && c.nome || ""), topo: num(c && c.topo, null), gamma: num(c && c.gamma, null), gsat: num(c && c.gsat, null), c: num(c && c.c, null), phi: num(c && c.phi, null) }; });
    if (!cam.length) pend.push("pendente: camadas de solo (γ, c', φ').");
    cam.sort(function (a, b) { return (b.topo == null ? Infinity : b.topo) - (a.topo == null ? Infinity : a.topo); });
    if (cam.length) cam[0].topo = Infinity;
    var ag = d.agua || {}, modoAgua = ag.modo === "piezo" ? "piezo" : (ag.modo === "ru" ? "ru" : "nenhum"), Wp = null, ru = 0;
    if (modoAgua === "piezo") { Wp = perfilDe(ag.pts); if (Wp.n < 1) { pend.push("pendente: linha piezométrica (pontos X, cota)."); modoAgua = "nenhum"; } else if (Wp.n === 1) { Wp = { X: [Wp.X[0] - 1, Wp.X[0] + 1], Y: [Wp.Y[0], Wp.Y[0]], n: 2, xmin: Wp.X[0] - 1, xmax: Wp.X[0] + 1 }; } }
    if (modoAgua === "ru") { ru = num(ag.ru, NaN); if (!fin(ru) || ru < 0 || ru > 1) { pend.push("pendente: ru informado (0 a 1)."); ru = 0; modoAgua = "nenhum"; } }
    cam.forEach(function (c, k) {
      var r = c.nome || ("camada " + (k + 1));
      if (c.gamma == null) pend.push("pendente: γ da camada \"" + r + "\"."); if (c.c == null) pend.push("pendente: c' da camada \"" + r + "\"."); if (c.phi == null) pend.push("pendente: φ' da camada \"" + r + "\".");
      if (modoAgua === "piezo" && c.gsat == null) pend.push("pendente: γ saturado da camada \"" + r + "\" (há linha piezométrica).");
    });
    var sob = arr(d.sobrecarga).map(function (s) { return { q: num(s && s.q, 0), x0: num(s && s.x0, NaN), x1: num(s && s.x1, NaN) }; }).filter(function (s) { return s.q > 0 && fin(s.x0) && fin(s.x1) && s.x1 > s.x0; });
    var blocos = arr(d.blocos).map(function (b) { return { poly: arr(b.poly).map(function (p) { return [Number(p[0]), Number(p[1])]; }), gamma: num(b.gamma, null) }; }).filter(function (b) { return b.poly.length >= 3; });
    blocos.forEach(function (b) { if (b.gamma == null) pend.push("pendente: γ do material do muro."); b.xmin = Math.min.apply(null, b.poly.map(function (p) { return p[0]; })); b.xmax = Math.max.apply(null, b.poly.map(function (p) { return p[0]; })); });
    var ymin = Infinity, ymax = -Infinity; for (i = 0; i < P.n; i++) { ymin = Math.min(ymin, P.Y[i]); ymax = Math.max(ymax, P.Y[i]); }
    var fundo = num(d.fundo, NaN); if (!fin(fundo)) { fundo = null; pend.push("pendente: cota do fundo do modelo (limite inferior dos círculos)."); }
    /* tamanho mínimo do círculo (premissa editável): largura mínima da massa deslizante; padrão max(0,5 m; 5 % de H). Evita "micro-círculos" de poucos centímetros virarem o crítico. */
    var Hm = ymax - ymin, tamMin = num(d.tamanhoMinCirculo, NaN); if (!fin(tamMin) || tamMin < 0) tamMin = Math.max(0.5, 0.05 * (fin(Hm) ? Hm : 0));
    return { P: P, trinca: d.trinca === "auto" ? "auto" : Math.max(0, num(d.trinca, 0)), trincaAgua: !!d.trincaAgua, saidaMax: num(d.saidaMax, null), tamMin: tamMin, camadas: cam, modoAgua: modoAgua, Wp: Wp, ru: ru, sobrecarga: sob, blocos: blocos, fundo: fundo, ymin: ymin, ymax: ymax, pendencias: pend, ok: pend.length === 0 };
  }
  function camadaEm(M, y) {
    var cs = M.camadas, i, n = cs.length; if (!n) return null;
    for (i = n - 1; i >= 0; i--) if (y <= cs[i].topo + 1e-12) return cs[i];   /* de baixo para cima: a 1ª cujo topo está acima de y */
    return cs[0];
  }
  /* dentro de um polígono CONVEXO (ordem qualquer, orientação qualquer) */
  function dentroConv(poly, x, y) {
    var s = 0, n = poly.length, i;
    for (i = 0; i < n; i++) { var a = poly[i], b = poly[(i + 1) % n], cr = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (cr > 1e-12) { if (s < 0) return false; s = 1; } else if (cr < -1e-12) { if (s > 0) return false; s = -1; } }
    return true;
  }
  /* intervalo vertical [lo, hi] do convexo em x (ou null) */
  function intervaloConv(poly, x) {
    var n = poly.length, lo = Infinity, hi = -Infinity, i, hit = false;
    for (i = 0; i < n; i++) {
      var a = poly[i], b = poly[(i + 1) % n], x0 = a[0], x1 = b[0];
      if (Math.abs(x1 - x0) < 1e-12) { if (Math.abs(x - x0) < 1e-9) { lo = Math.min(lo, a[1], b[1]); hi = Math.max(hi, a[1], b[1]); hit = true; } continue; }
      var t = (x - x0) / (x1 - x0); if (t < -1e-12 || t > 1 + 1e-12) continue;
      var y = a[1] + (b[1] - a[1]) * t; lo = Math.min(lo, y); hi = Math.max(hi, y); hit = true;
    }
    return hit && hi > lo + 1e-12 ? [lo, hi] : null;
  }
  function cotaAgua(M, x) { return M.modoAgua === "piezo" ? yEm(M.Wp, x, true) : null; }

  /* ---------- fatias de um círculo ---------- */
  function interCirculo(P, xc, yc, R) {
    var xs = [], i;
    for (i = 0; i + 1 < P.n; i++) {
      var x0 = P.X[i], y0 = P.Y[i], dx = P.X[i + 1] - x0, dy = P.Y[i + 1] - y0, fx = x0 - xc, fy = y0 - yc;
      var A = dx * dx + dy * dy, B = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - R * R, D = B * B - 4 * A * C;
      if (A < 1e-18 || D < 0) continue; var sq = Math.sqrt(D), t1 = (-B - sq) / (2 * A), t2 = (-B + sq) / (2 * A);
      if (t1 >= -1e-12 && t1 <= 1 + 1e-12) xs.push([x0 + dx * t1, y0 + dy * t1]); if (t2 >= -1e-12 && t2 <= 1 + 1e-12 && sq > 1e-12) xs.push([x0 + dx * t2, y0 + dy * t2]);
    }
    return xs;
  }
  /* a MASSA que desliza: o trecho contínuo de solo acima do arco que contém a saída mais alta.
     ⚠ usar só o primeiro e o último cruzamento juntava ao talude o chão da frente: o círculo que sai no pé de um corte íngreme continua por baixo do terreno e reaparece
     adiante, e aí o FS dele dobrava e o círculo crítico de verdade era descartado. E em face vertical a saída tem de levar a cota do cruzamento, não a do topo da face. */
  function trechoQueDesliza(P, pts, xc, yc, R) {
    var i, m = null; pts.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    for (i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1]; if (b[0] - a[0] < 1e-9) continue;
      var xm = (a[0] + b[0]) / 2, dx = xm - xc; if (Math.abs(dx) >= R || yEm(P, xm, true) <= yc - Math.sqrt(R * R - dx * dx) + 1e-9) continue;
      var alt = Math.max(a[1], b[1]); if (!m || alt > m.alt + 1e-9 || (alt > m.alt - 1e-9 && b[0] - a[0] > m.b[0] - m.a[0])) m = { a: a, b: b, alt: alt };
    }
    return m;
  }
  /* o arco inferior entra no bloco? (contorno do polígono com pontos dentro E fora do círculo, cruzando abaixo do centro)
     ⚠ só conferir o meio de cada fatia deixava passar fuste FINO (muro de flexão): com 30 fatias o círculo atravessava o
     concreto entre dois meios, o FS global saía menor que o real e, como a conferência final com 90 fatias recusava o
     círculo, a busca devolvia o próprio círculo inválido (27/12/2026) */
  function cortaBloco(poly, xc, yc, R) {
    var n = poly.length, i, dentro = false, fora = false, baixo = false;
    for (i = 0; i < n; i++) {
      var a = poly[i], b = poly[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], fx = a[0] - xc, fy = a[1] - yc;
      if (Math.sqrt(fx * fx + fy * fy) > R + 1e-6) fora = true; else if (Math.sqrt(fx * fx + fy * fy) < R - 1e-6) dentro = true;
      var A = dx * dx + dy * dy; if (A < 1e-18) continue;
      var t0 = Math.max(0, Math.min(1, -(fx * dx + fy * dy) / A)), px = fx + t0 * dx, py = fy + t0 * dy;
      if (Math.sqrt(px * px + py * py) < R - 1e-6) dentro = true;
      var B = 2 * (fx * dx + fy * dy), C = fx * fx + fy * fy - R * R, D = B * B - 4 * A * C;
      if (D > 0) { var rz = Math.sqrt(D), j, ts = [(-B - rz) / (2 * A), (-B + rz) / (2 * A)]; for (j = 0; j < 2; j++) if (ts[j] >= 0 && ts[j] <= 1 && a[1] + ts[j] * dy < yc) baixo = true; }
    }
    return dentro && fora && baixo;
  }
  /* profundidade até onde o topo pode trincar em x (m): enquanto Ka·σv − 2c·√Ka < 0, camada a camada; para no nível d'água */
  function trincaMax(M, x) {
    if (M.trinca !== "auto") return M.trinca || 0;
    var yg = yEm(M.P, x, true), y = yg, sv = 0, yw = cotaAgua(M, x), i;
    for (i = 0; i < M.camadas.length; i++) {
      var c = M.camadas[i], base = i + 1 < M.camadas.length ? M.camadas[i + 1].topo : -Infinity; if (base >= y) continue;
      var rk = Math.tan(Math.PI / 4 - rad(c.phi || 0) / 2), svLim = 2 * (c.c || 0) / rk, fim = c.gamma > 0 ? y - (svLim - sv) / c.gamma : y;
      if (fim >= y) break; if (yw != null && yw > Math.max(fim, base)) { y = Math.min(y, yw); break; }
      if (fim >= base) { y = fim; break; }
      sv += c.gamma * (y - base); y = base;
    }
    return Math.max(0, yg - y);
  }
  /* corta o círculo na trinca: devolve o X onde a base do arco fica a zt do terreno, a partir da saída de cima; null = trecho vertical maior que a trinca possível */
  function cortarNaTrinca(M, xc, yc, R, xTopo, xPe, zt) {
    function d(x) { return yEm(M.P, x, true) - (yc - Math.sqrt(Math.max(0, R * R - (x - xc) * (x - xc)))); }
    var d0 = d(xTopo); if (d0 > zt + 1e-6) return null;
    var n = 40, i, a = xTopo, b; for (i = 1; i <= n; i++) {
      b = xTopo + (xPe - xTopo) * i / n;
      if (d(b) >= zt) { for (var k = 0; k < 40; k++) { var m = (a + b) / 2; if (d(m) >= zt) b = m; else a = m; } return b; }
      a = b;
    }
    return xTopo;   /* círculo mais raso que a trinca: fica inteiro */
  }
  function fatiar(M, xc, yc, R, N) {
    var bk; for (bk = 0; bk < M.blocos.length; bk++) if (cortaBloco(M.blocos[bk].poly, xc, yc, R)) return { ok: false, motivo: "o círculo atravessa o muro" };
    var P = M.P, tr = trechoQueDesliza(P, interCirculo(P, xc, yc, R), xc, yc, R); if (!tr) return { ok: false, motivo: "o círculo não corta o terreno" };
    var xa = tr.a[0], xb = tr.b[0]; if (xb - xa < 1e-6) return { ok: false, motivo: "corte vazio" };
    var ya = tr.a[1], yb2 = tr.b[1], dir = ya >= yb2 ? 1 : -1, tri = null;
    /* ⚠ centro ABAIXO de uma das saídas: o pedaço da massa acima do centro teria de entrar no terreno para girar. No pé é sempre impossível; no topo só vale se o trecho vertical couber na trinca */
    if (yc < Math.min(ya, yb2) - 1e-6) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
    /* solo grampeado: superfície que sai pela face ACIMA da cota dada teria de rasgar o paramento pronto (ver js/contgrampo.js) */
    if (M.saidaMax != null && Math.min(ya, yb2) > M.saidaMax + 1e-6) return { ok: false, motivo: "o círculo sai acima da cota permitida" };
    var xT = dir > 0 ? xa : xb, zt = M.trinca ? Math.min(trincaMax(M, xT), Math.abs(ya - yb2) / 2) : 0;
    if (zt > 0.01) {
      var xc2 = cortarNaTrinca(M, xc, yc, R, xT, dir > 0 ? xb : xa, zt);
      if (xc2 == null) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
      if (Math.abs(xc2 - xT) > 1e-9 || yc < Math.max(ya, yb2) - 1e-6) { var yT = yEm(P, xc2, true); tri = { x: xc2, topo: yT, fundo: yc - Math.sqrt(Math.max(0, R * R - (xc2 - xc) * (xc2 - xc))) }; tri.z = tri.topo - tri.fundo; if (dir > 0) xa = xc2; else xb = xc2; }
    } else if (yc < Math.max(ya, yb2) - 1e-6) return { ok: false, motivo: "o centro fica abaixo da saída do círculo" };
    if (M.tamMin != null && xb - xa < M.tamMin - 1e-9) return { ok: false, motivo: "círculo menor que o mínimo (" + M.tamMin + " m de largura)" };
    /* ⚠ o limite de baixo vale para o arco DENTRO do terreno: num corte íngreme o ponto mais baixo do círculo cai fora da massa e recusar por ele escondia o círculo crítico */
    if (M.fundo != null && (xc > xa && xc < xb ? yc - R : Math.min(yc - Math.sqrt(Math.max(0, R * R - (xa - xc) * (xa - xc))), yc - Math.sqrt(Math.max(0, R * R - (xb - xc) * (xb - xc))))) < M.fundo - 1e-6) return { ok: false, motivo: "o círculo passa abaixo do fundo do modelo" };
    /* ⚠ a fatia muda de camada exatamente onde o arco cruza a divisa: com a divisa no meio da fatia, a coesão e o atrito eram os de um lado só e o FS oscilava até 2% com o número de fatias */
    var ed = [], out = [], i, nValidas = 0, sumB = 0, lc; for (i = 0; i <= N; i++) ed.push(xa + (xb - xa) * i / N);
    for (lc = 1; lc < M.camadas.length; lc++) { var hc = yc - M.camadas[lc].topo; if (!(hc > 0 && hc < R)) continue; var mc = Math.sqrt(R * R - hc * hc); [xc - mc, xc + mc].forEach(function (x) { if (x > xa + 1e-6 && x < xb - 1e-6) ed.push(x); }); }
    if (ed.length > N + 1) ed.sort(function (p, q) { return p - q; });
    for (i = 0; i + 1 < ed.length; i++) {
      var b = ed[i + 1] - ed[i]; if (b < 1e-9) continue;
      var xm = ed[i] + 0.5 * b, dx = xm - xc; if (Math.abs(dx) >= R) return { ok: false, motivo: "base vertical" };
      var sq = Math.sqrt(R * R - dx * dx), yb = yc - sq, yg = yEm(P, xm, true); if (yg == null || yg - yb <= 1e-6) continue;
      /* o ponto da base não pode estar dentro do muro (o círculo tem de passar por baixo) */
      var k, emBloco = false; for (k = 0; k < M.blocos.length; k++) { var bl = M.blocos[k]; if (xm >= bl.xmin && xm <= bl.xmax && dentroConv(bl.poly, xm, yb + 1e-7)) { emBloco = true; break; } }
      if (emBloco) return { ok: false, motivo: "o círculo atravessa o muro" };
      var cam = camadaEm(M, yb + 1e-9); if (!cam) return { ok: false, motivo: "sem camada" };
      /* peso da coluna por sub-intervalos (camadas, linha d'água e blocos) */
      var bp = [yb, yg], ci, yw = cotaAgua(M, xm), ivs = [];
      for (ci = 1; ci < M.camadas.length; ci++) { var tp = M.camadas[ci].topo; if (tp > yb && tp < yg) bp.push(tp); }
      if (yw != null && yw > yb && yw < yg) bp.push(yw);
      for (k = 0; k < M.blocos.length; k++) { var iv = intervaloConv(M.blocos[k].poly, xm); if (iv) { ivs.push([iv, M.blocos[k].gamma]); if (iv[0] > yb && iv[0] < yg) bp.push(iv[0]); if (iv[1] > yb && iv[1] < yg) bp.push(iv[1]); } }
      bp.sort(function (p, q) { return p - q; });
      var Wc = 0, Ws = 0, j; /* Wc: kPa total da coluna; Ws: só solo (ru) */
      for (j = 0; j + 1 < bp.length; j++) {
        var y0 = bp[j], y1 = bp[j + 1], h = y1 - y0; if (h <= 1e-12) continue; var ym = (y0 + y1) / 2, mat = null, g;
        for (k = 0; k < ivs.length; k++) if (ym > ivs[k][0][0] && ym < ivs[k][0][1]) { mat = ivs[k][1]; break; }
        if (mat != null) { Wc += mat * h; continue; }
        var cm = camadaEm(M, ym); g = (yw != null && ym < yw && cm.gsat != null) ? cm.gsat : cm.gamma; if (g == null) return { ok: false, motivo: "peso específico pendente" };
        Wc += g * h; Ws += g * h;
      }
      /* linha piezométrica ACIMA do terreno (lagoa/alagamento): a lâmina d'água pesa sobre a fatia (γw·(yw − yg)·b) e u já usa yw − yb */
      /* ÁGUA ACIMA DO TERRENO: a lâmina empurra a superfície com pressão γw·(yw − yg) NORMAL ao terreno (e não só vertical). Vertical = peso da lâmina (entra em W); a componente horizontal Fx = Fv·(dyg/dx)
         entra no momento atuante em relação ao centro (braço yc − yg). Sem isso o peso da lâmina, sozinho, falseia o momento (FS 0,2 num talude submerso). */
      var tw = 0;
      if (M.modoAgua === "piezo" && yw != null && yw > yg) { var hl = yw - yg; Wc += GW * hl; var sg = (yEm(P, xm + b / 2, true) - yEm(P, xm - b / 2, true)) / b, Fx = GW * hl * b * sg; tw = dir * (yc - yg) * Fx / R; }
      var q = 0; for (k = 0; k < M.sobrecarga.length; k++) { var s = M.sobrecarga[k], ov = Math.min(s.x1, xm + b / 2) - Math.max(s.x0, xm - b / 2); if (ov > 0) q += s.q * ov / b; }
      var u = 0; if (M.modoAgua === "piezo" && yw != null) u = GW * Math.max(0, yw - yb); else if (M.modoAgua === "ru") u = M.ru * Ws;
      var cosA = sq / R, sinA = -dir * dx / R, W = (Wc + q) * b;
      if (cam.phi == null || cam.c == null) return { ok: false, motivo: "parâmetro pendente" };
      out.push({ x: xm, b: b, l: b / cosA, W: W, tw: tw, ul: M.modoAgua === "piezo" ? u * b * cosA : u * b / cosA, sinA: sinA, cosA: cosA, c: cam.c, tanPhi: Math.tan(rad(cam.phi)), u: u, yb: yb, yg: yg });
      nValidas++; sumB += b;
    }
    if (nValidas < N * 0.6) return { ok: false, motivo: "círculo quase fora do terreno" };
    /* água na trinca: ½·γw·z² a z/3 do fundo dela, no momento atuante (vai na fatia da ponta) */
    if (tri && M.trincaAgua && tri.z > 0) out[dir > 0 ? 0 : out.length - 1].tw += 0.5 * GW * tri.z * tri.z * (yc - tri.fundo - tri.z / 3) / R;
    return { ok: true, fatias: out, xa: xa, xb: xb, dir: dir, trinca: tri };
  }
  /* ---------- FS de um círculo ---------- */
  /* Fellenius: N' = W·cosα − u·l (ru) ou W·cosα − u·b·cosα (= u·l·cos²α) com LINHA PIEZOMÉTRICA: a pressão neutra é hidrostática e N' = (W − u·b)·cosα é a forma consistente com a água
     acima do terreno (talude submerso = talude seco com γ'); com u·l a água ficava superestimada nos círculos inclinados. */
  function fsFellenius(sl) {
    var num_ = 0, den = 0, i; for (i = 0; i < sl.length; i++) { var s = sl[i]; num_ += s.c * s.l + Math.max(0, s.W * s.cosA - (s.ul != null ? s.ul : s.u * s.l)) * s.tanPhi; den += s.W * s.sinA + (s.tw || 0); }
    var f = den > 1e-9 ? num_ / den : null; return f != null && fin(f) && f > 0 ? f : null;   /* N' = max(0, …): a água não "puxa" a fatia para cima; FS ≤ 0 é rejeitado (como no Bishop) */
  }
  /* ref (opcional, solo grampeado): { T: momento resistente dos reforços ÷ R, tv: componente vertical por fatia }.
     A força do reforço já chega ADMISSÍVEL (dividida pelo FS do material e do arrancamento) e é descontada do esforço que desliza; só o solo é dividido pelo FS global.
     ⚠ é o método das tensões admissíveis do FHWA (NHI-17-068). Até 27/12/2026 a força também era dividida pelo FS global: segurança contada duas vezes, FS uns 15% menor. Sem ref, a conta é a de sempre. */
  function fsBishop(sl, info, ref) {
    var den = 0, i; for (i = 0; i < sl.length; i++) den += sl[i].W * sl[i].sinA + (sl[i].tw || 0); if (den <= 1e-9) return null;
    if (ref) { den -= ref.T; if (den <= 1e-9) return 999; }   /* os reforços seguram a massa inteira sozinhos: não é "sem resultado" */
    var fs = fsFellenius(sl); if (fs == null || !fin(fs) || fs <= 0) fs = 1;
    for (var it = 0; it < 80; it++) {
      var nu = 0; for (i = 0; i < sl.length; i++) { var s = sl[i], ma = s.cosA + s.sinA * s.tanPhi / fs; if (ma < 0.2) { if (info) info.mAlfa = true; return null; } nu += (s.c * s.b + (s.W - s.u * s.b + (ref ? ref.tv[i] : 0)) * s.tanPhi) / ma; }
      var nv = nu / den; if (!fin(nv) || nv <= 0) return null; if (Math.abs(nv - fs) < 1e-8) return nv; fs = nv;
    }
    return fs;
  }
  function fs(sl, metodo, info, ref) { return metodo === "fellenius" ? fsFellenius(sl) : fsBishop(sl, info, ref); }
  function avaliar(M, xc, yc, yLow, metodo, N, info) {
    var R = yc - yLow; if (R <= 1e-6) return null;
    var f = fatiar(M, xc, yc, R, N); if (!f.ok) return null; var inf = {}, v = fs(f.fatias, metodo, inf, M.reforco ? M.reforco(f, xc, yc, R) : null); if (v == null || !fin(v)) { if (inf.mAlfa && info) info.mAlfa++; return null; }
    return { FS: v, xc: xc, yc: yc, R: R, yLow: yLow, xa: f.xa, xb: f.xb, dir: f.dir, fatias: f.fatias, trinca: f.trinca };
  }
  /* ⚠ a trinca é uma POSSIBILIDADE, não um alívio: em talude suave tirar a cunha do topo tira peso que empurra e o FS subia até 1%. Vale o menor entre o círculo com trinca e o inteiro */
  function semTrinca(M) { var o = {}, k; for (k in M) o[k] = M[k]; o.trinca = 0; return o; }
  function avaliarMenor(M, xc, yc, yLow, metodo, N) {
    var a = avaliar(M, xc, yc, yLow, metodo, N), b = M.trinca && (!a || a.trinca) ? avaliar(semTrinca(M), xc, yc, yLow, metodo, N) : null;
    return a && b ? (b.FS < a.FS ? b : a) : (a || b);
  }
  /* ---------- busca do círculo crítico ---------- */
  function buscar(M, metodo, opts) {
    opts = opts || {}; metodo = metodo === "fellenius" ? "fellenius" : "bishop";
    if (!M || M.pendencias.length) return { ok: false, metodo: metodo, pendencias: M ? M.pendencias.slice() : ["pendente: modelo"], avisos: [] };
    var P = M.P, H = M.ymax - M.ymin, g = opts.malha || {}, nx = g.nx || 24, ny = g.ny || 18, nr = opts.nRaios || 26, N = opts.fatias || 36;
    var x0 = fin(g.x0) ? g.x0 : P.xmin, x1 = fin(g.x1) ? g.x1 : P.xmax, y0 = fin(g.y0) ? g.y0 : M.ymax + 0.05 * H, y1 = fin(g.y1) ? g.y1 : M.ymax + 2.5 * H;
    var lowMax = fin(g.lowMax) ? g.lowMax : M.ymax - 0.05 * H, lowMin = M.fundo;   /* até perto da crista: inclui os círculos RASOS da face (antes cortava em ymin + 0,5·H) */
    var dx = (x1 - x0) / Math.max(1, nx - 1), dy = (y1 - y0) / Math.max(1, ny - 1), dl = (lowMax - lowMin) / Math.max(1, nr - 1), n = 0, i, j, k, cand = [], info = { mAlfa: 0 };
    for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) for (k = 0; k < nr; k++) {
      var xc = x0 + i * dx, yc = y0 + j * dy, yl = lowMin + k * dl; n++;
      var r = avaliar(M, xc, yc, yl, metodo, N, info); if (r) { r.ij = [i, j, k]; r.fatias = null; cand.push(r); }   /* sem guardar as fatias de milhares de círculos: era metade do tempo da busca */
    }
    /* ⚠ segunda varredura: círculos por SAÍDA × ENTRADA × abertura. Em corte íngreme o vale do FS é uma faixa fina que a grade de centros pula:
       num corte de 75° ela parava em 0,86 onde o mínimo é 0,84 (conferido por outro programa em 27/12/2026) */
    var vx = [], porA = {}, ABERT = [0.03, 0.08, 0.18, 0.32, 0.5, 0.75], a1;
    for (i = 1; i + 1 < P.n; i++) {
      var i0 = Math.atan2(P.Y[i] - P.Y[i - 1], P.X[i] - P.X[i - 1]), i2 = Math.atan2(P.Y[i + 1] - P.Y[i], P.X[i + 1] - P.X[i]); vx.push([Math.abs(i2 - i0), P.X[i], P.Y[i]]);
    }
    vx.sort(function (p, q) { return q[0] - p[0]; }); var pon = vx.slice(0, 5).map(function (v) { return [v[1], v[2]]; });
    for (i = 0; i <= 18; i++) { var xq = P.xmin + (P.xmax - P.xmin) * i / 18; pon.push([xq, yEm(P, xq, true)]); }
    pon.slice(0, Math.min(5, vx.length)).forEach(function (v) { [0.15, 0.4, 0.8].forEach(function (f) { [-1, 1].forEach(function (s) { var x = v[0] + s * f * H; if (x > P.xmin && x < P.xmax) pon.push([x, yEm(P, x, true)]); }); }); });
    pon.forEach(function (pe) { pon.forEach(function (to) {
      var dh = to[1] - pe[1]; if (!(dh > 0.15 * H) || Math.abs(to[0] - pe[0]) < 0.02 * H) return;
      var yt = to[1] - (M.trinca ? Math.min(trincaMax(M, to[0]), dh / 2) : 0), s = to[0] > pe[0] ? 1 : -1, cx = Math.abs(to[0] - pe[0]), cy = yt - pe[1], L = Math.sqrt(cx * cx + cy * cy), al = Math.atan2(cy, cx);
      for (a1 = 0; a1 < ABERT.length; a1++) {
        var Rr = L / 2 / Math.sin(ABERT[a1]), an = al - ABERT[a1], xcc = pe[0] - s * Rr * Math.sin(an), ycc = pe[1] + Rr * Math.cos(an); n++;
        var rr = avaliar(M, xcc, ycc, ycc - Rr, metodo, N, info); if (rr && (!porA[a1] || rr.FS < porA[a1].FS)) { rr.ij = [-1, -1, -1]; rr.fatias = null; porA[a1] = rr; }
      }
    }); });
    for (a1 in porA) if (Object.prototype.hasOwnProperty.call(porA, a1)) cand.push(porA[a1]);
    /* ⚠ terceira varredura: círculos TANGENTES às divisas de camada. Uma camada fraca e fina cabe entre dois raios da grade, e o círculo crítico corre pelo fundo dela:
       sem isto o FS saía até 13% maior que o mínimo (27/12/2026) */
    var porT = {}, tang = [];
    for (k = 1; k < M.camadas.length; k++) { var tk = M.camadas[k].topo; if (fin(tk) && tk < lowMax) { if (tk + 0.01 >= lowMin) tang.push(tk + 0.01); if (tk - 0.01 >= lowMin) tang.push(tk - 0.01); } }
    tang.slice(0, 12).forEach(function (yt2, q) { for (i = 0; i < nx; i += 2) for (j = 0; j < ny; j += 2) { n++; var rt = avaliar(M, x0 + i * dx, y0 + j * dy, yt2, metodo, N, info); if (rt && (!porT[q] || rt.FS < porT[q].FS)) { rt.ij = [-1, -1, -1]; rt.fatias = null; porT[q] = rt; } } });
    for (a1 in porT) if (Object.prototype.hasOwnProperty.call(porT, a1)) cand.push(porT[a1]);
    if (!cand.length) return { ok: false, metodo: metodo, motivo: "nenhum círculo válido na grade (confira o perfil, as camadas e o fundo do modelo)", avaliados: n, pendencias: [], avisos: info.mAlfa ? ["" + info.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop não confiável nesses círculos)."] : [] };
    /* refino a partir dos MELHORES círculos da grade (até 5, em regiões diferentes) — o mínimo pode estar longe do melhor ponto da grade grossa */
    cand.sort(function (a, b) { return a.FS - b.FS; });
    /* semente = o melhor círculo de CADA profundidade (k) da grade, os 8 mais baixos: garante candidatos em profundidades diferentes (rasa, pé, profunda) */
    var porK = {}, sem = [];
    for (i = 0; i < cand.length; i++) if (cand[i].ij[2] >= 0 && !porK[cand[i].ij[2]]) porK[cand[i].ij[2]] = cand[i];
    for (i in porK) if (Object.prototype.hasOwnProperty.call(porK, i)) sem.push(porK[i]);
    sem.sort(function (a, b) { return a.FS - b.FS; }); sem = sem.slice(0, 8);
    var semA = []; for (a1 in porA) if (Object.prototype.hasOwnProperty.call(porA, a1)) semA.push(porA[a1]); semA.sort(function (a, b) { return a.FS - b.FS; }); sem = semA.slice(0, 3).concat(sem);
    var semT = []; for (a1 in porT) if (Object.prototype.hasOwnProperty.call(porT, a1)) semT.push(porT[a1]); semT.sort(function (a, b) { return a.FS - b.FS; }); sem = semT.slice(0, 3).concat(sem);
    var melhor = null, h, seed = 12345;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 * 2 - 1; }
    function padrao(cur, sx, sy, sl) {
      var rod = 0, a, b2, c2;
      while (rod < 9) {
        var ach = false;
        for (a = -1; a <= 1; a++) for (b2 = -1; b2 <= 1; b2++) for (c2 = -1; c2 <= 1; c2++) {
          if (!a && !b2 && !c2) continue; n++;
          var r2 = avaliar(M, cur.xc + a * sx, cur.yc + b2 * sy, cur.yLow + c2 * sl, metodo, N, info); if (r2 && r2.FS < cur.FS - 1e-10) { r2.ij = cur.ij; cur = r2; ach = true; }
        }
        if (!ach) { sx /= 2; sy /= 2; sl /= 2; rod++; }
      }
      return cur;
    }
    /* Nelder–Mead em (xc, yc, yLow): o vale do FS é estreito e DIAGONAL, onde a busca em padrão por eixos trava */
    function nm(cur, passo) {
      var V = [[cur.xc, cur.yc, cur.yLow], [cur.xc + passo[0], cur.yc, cur.yLow], [cur.xc, cur.yc + passo[1], cur.yLow], [cur.xc, cur.yc, cur.yLow + passo[2]]], F = [], R = [], k2, it, best = cur;
      function f(v) { n++; var r = avaliar(M, v[0], v[1], v[2], metodo, N, info); if (r && r.FS < best.FS) { r.ij = cur.ij; best = r; } return r ? r.FS : 1e9; }
      for (k2 = 0; k2 < 4; k2++) F[k2] = f(V[k2]);
      for (it = 0; it < 140; it++) {
        var o = [0, 1, 2, 3].sort(function (a, b) { return F[a] - F[b]; }); V = o.map(function (q) { return V[q]; }); F = o.map(function (q) { return F[q]; });
        if (F[3] - F[0] < 1e-9 && F[3] < 1e8) break;
        var c = [0, 1, 2].map(function (d) { return (V[0][d] + V[1][d] + V[2][d]) / 3; });
        function pt(t) { return [0, 1, 2].map(function (d) { return c[d] + t * (V[3][d] - c[d]); }); }
        var xr = pt(-1), fr = f(xr);
        if (fr < F[0]) { var xe = pt(-2), fe = f(xe); if (fe < fr) { V[3] = xe; F[3] = fe; } else { V[3] = xr; F[3] = fr; } }
        else if (fr < F[2]) { V[3] = xr; F[3] = fr; }
        else { var xk = pt(fr < F[3] ? -0.5 : 0.5), fk = f(xk); if (fk < Math.min(fr, F[3])) { V[3] = xk; F[3] = fk; } else { for (k2 = 1; k2 < 4; k2++) { V[k2] = [0, 1, 2].map(function (d) { return V[0][d] + 0.5 * (V[k2][d] - V[0][d]); }); F[k2] = f(V[k2]); } } }
      }
      return best;
    }
    for (h = 0; h < sem.length; h++) {
      var cur = padrao(sem[h], dx / 2, dy / 2, Math.max(dl, 0.05) / 2), esc;
      for (esc = 2; esc >= 0.25; esc /= 2) cur = nm(cur, [dx * esc, dy * esc, Math.max(dl, 0.05) * esc]);
      cur = padrao(cur, dx / 8, dy / 8, Math.max(dl, 0.05) / 8);
      if (!melhor || cur.FS < melhor.FS) melhor = cur;
    }
    /* recomeços ao redor do melhor: com camadas o FS tem degraus e o refino para num vale vizinho do mínimo (sorteio de semente fixa: o resultado se repete) */
    if (M.camadas.length > 1) for (h = 0; h < 16; h++) {
      var amp = h % 2 ? 0.25 : 0.08, tent = null, tq; for (tq = 0; tq < 6 && !tent; tq++) { tent = avaliar(M, melhor.xc + rnd() * amp * H, melhor.yc + rnd() * amp * 2 * H, melhor.yLow + rnd() * amp * H * 0.5, metodo, N, info); n++; }
      if (!tent) continue; tent.ij = melhor.ij; tent = nm(tent, [dx / 2, dy / 2, Math.max(dl, 0.05) / 2]); if (tent.FS < melhor.FS - 1e-9) melhor = tent;
    }
    if (M.trinca && melhor.trinca) { var Mt = M, inteiro; M = semTrinca(Mt); inteiro = avaliar(M, melhor.xc, melhor.yc, melhor.yLow, metodo, N); if (inteiro) { inteiro.ij = melhor.ij; inteiro = nm(padrao(inteiro, dx / 2, dy / 2, Math.max(dl, 0.05) / 2), [dx, dy, Math.max(dl, 0.05)]); if (inteiro.FS < melhor.FS) melhor = inteiro; } M = Mt; }
    var nFim = opts.fatiasFinal || 90, fim = avaliarMenor(M, melhor.xc, melhor.yc, melhor.yLow, metodo, nFim); if (!fim) { fim = avaliarMenor(M, melhor.xc, melhor.yc, melhor.yLow, metodo, N); nFim = N; }
    var avisos = [], tocaBorda = melhor.ij && (melhor.ij[0] === 0 || melhor.ij[0] === nx - 1 || melhor.ij[1] === ny - 1 || melhor.ij[2] === 0);
    if (tocaBorda) avisos.push("O círculo crítico ficou na borda da grade de centros/raios: amplie a grade para confirmar o mínimo.");
    if (M.fundo != null && Math.abs(fim.yLow - M.fundo) < 1e-6) avisos.push("O círculo crítico encosta no fundo do modelo (cota " + M.fundo + "): a profundidade do fundo condiciona o resultado.");
    if (info.mAlfa) avisos.push("" + info.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop simplificado não confiável nesses círculos, em geral muito íngremes): confira também com Fellenius.");
    return { ok: true, metodo: metodo, FS: fim.FS, nFatias: nFim, circulo: { xc: fim.xc, yc: fim.yc, R: fim.R, yLow: fim.yLow }, xa: fim.xa, xb: fim.xb, trinca: fim.trinca, fatias: fim.fatias, avaliados: n, grade: { x0: x0, x1: x1, nx: nx, y0: y0, y1: y1, ny: ny, nr: nr, lowMin: lowMin, lowMax: lowMax }, avisos: avisos, pendencias: [] };
  }
  /* FS de um círculo dado (fatias do usuário) */
  function fsCirculo(M, xc, yc, R, metodo, N) {
    var f = fatiar(M, xc, yc, R, N || 90), r = f.ok || M.trinca ? avaliarMenor(M, xc, yc, yc - R, metodo === "fellenius" ? "fellenius" : "bishop", N || 90) : null;
    return r ? { ok: true, FS: r.FS, fatias: r.fatias, xa: r.xa, xb: r.xb, trinca: r.trinca } : { ok: false, motivo: f.motivo || "FS indefinido" };
  }
  /* pontos [x, y] da superfície de ruptura para desenho: o arco e, se houver, a trinca vertical até o terreno */
  function superficie(r, n) {
    var c = r.circulo, p = [], i; for (i = 0; i <= n; i++) { var x = r.xa + (r.xb - r.xa) * i / n; p.push([x, c.yc - Math.sqrt(Math.max(0, c.R * c.R - (x - c.xc) * (x - c.xc)))]); }
    if (r.trinca) { if (Math.abs(r.trinca.x - r.xa) < Math.abs(r.trinca.x - r.xb)) p.unshift([r.trinca.x, r.trinca.topo]); else p.push([r.trinca.x, r.trinca.topo]); }
    return p;
  }
  /* a escolha da trinca nas ferramentas de cálculo ("" = automática e seca, "agua", "nao") e a frase do memorial: uma só para todas */
  function opcaoTrinca(op) { return { trinca: op === "nao" ? null : "auto", trincaAgua: op === "agua" }; }
  function textoTrinca(op, r) {
    if (op === "nao") return "desligada pelo projetista: em solo coesivo e corte íngreme o FS sai maior que o real";
    var t = r && r.trinca; return "onde o empuxo ativo seria tração (2c'/(γ·√Ka)), " + (op === "agua" ? "cheia d'água" : "seca") + (t ? ": " + t.z.toFixed(2).replace(".", ",") + " m no círculo crítico" : ": o círculo crítico não tem trinca");
  }
  var InfContEstab = { VERSAO: 1, modelo: modelo, fatiar: fatiar, fs: fs, fsFellenius: fsFellenius, fsBishop: fsBishop, buscar: buscar, fsCirculo: fsCirculo, superficie: superficie, trincaMax: trincaMax, opcaoTrinca: opcaoTrinca, textoTrinca: textoTrinca, perfilDe: perfilDe, yEm: yEm, camadaEm: camadaEm, dentroConv: dentroConv, GAMMA_AGUA: GW };
  global.InfContEstab = InfContEstab;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContEstab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
