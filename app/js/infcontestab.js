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
 * ⚠ NÃO cobre: fenda de tração, ancoragens, sismo, superfície não circular, fluxo (u pela rede), ruptura em camada inclinada. O que o projetista não informa (γ, c', φ', γsat com água) vira PENDÊNCIA: o motor não assume.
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
    return { P: P, tamMin: tamMin, camadas: cam, modoAgua: modoAgua, Wp: Wp, ru: ru, sobrecarga: sob, blocos: blocos, fundo: fundo, ymin: ymin, ymax: ymax, pendencias: pend, ok: pend.length === 0 };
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
      if (t1 >= -1e-12 && t1 <= 1 + 1e-12) xs.push(x0 + dx * t1); if (t2 >= -1e-12 && t2 <= 1 + 1e-12 && sq > 1e-12) xs.push(x0 + dx * t2);
    }
    return xs;
  }
  function fatiar(M, xc, yc, R, N) {
    var P = M.P, xs = interCirculo(P, xc, yc, R); if (xs.length < 2) return { ok: false, motivo: "o círculo não corta o terreno" };
    var xa = Math.min.apply(null, xs), xb = Math.max.apply(null, xs); if (xb - xa < 1e-6) return { ok: false, motivo: "corte vazio" };
    if (M.tamMin != null && xb - xa < M.tamMin - 1e-9) return { ok: false, motivo: "círculo menor que o mínimo (" + M.tamMin + " m de largura)" };
    var ya = yEm(P, xa, true), yb2 = yEm(P, xb, true), dir = ya >= yb2 ? 1 : -1, b = (xb - xa) / N, out = [], i, nValidas = 0, sumB = 0;
    for (i = 0; i < N; i++) {
      var xm = xa + (i + 0.5) * b, dx = xm - xc; if (Math.abs(dx) >= R) return { ok: false, motivo: "base vertical" };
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
    return { ok: true, fatias: out, xa: xa, xb: xb, dir: dir };
  }
  /* ---------- FS de um círculo ---------- */
  /* Fellenius: N' = W·cosα − u·l (ru) ou W·cosα − u·b·cosα (= u·l·cos²α) com LINHA PIEZOMÉTRICA: a pressão neutra é hidrostática e N' = (W − u·b)·cosα é a forma consistente com a água
     acima do terreno (talude submerso = talude seco com γ'); com u·l a água ficava superestimada nos círculos inclinados. */
  function fsFellenius(sl) {
    var num_ = 0, den = 0, i; for (i = 0; i < sl.length; i++) { var s = sl[i]; num_ += s.c * s.l + Math.max(0, s.W * s.cosA - (s.ul != null ? s.ul : s.u * s.l)) * s.tanPhi; den += s.W * s.sinA + (s.tw || 0); }
    var f = den > 1e-9 ? num_ / den : null; return f != null && fin(f) && f > 0 ? f : null;   /* N' = max(0, …): a água não "puxa" a fatia para cima; FS ≤ 0 é rejeitado (como no Bishop) */
  }
  function fsBishop(sl, info) {
    var den = 0, i; for (i = 0; i < sl.length; i++) den += sl[i].W * sl[i].sinA + (sl[i].tw || 0); if (den <= 1e-9) return null;
    var fs = fsFellenius(sl); if (fs == null || !fin(fs) || fs <= 0) fs = 1;
    for (var it = 0; it < 80; it++) {
      var nu = 0; for (i = 0; i < sl.length; i++) { var s = sl[i], ma = s.cosA + s.sinA * s.tanPhi / fs; if (ma < 0.2) { if (info) info.mAlfa = true; return null; } nu += (s.c * s.b + (s.W - s.u * s.b) * s.tanPhi) / ma; }
      var nv = nu / den; if (!fin(nv) || nv <= 0) return null; if (Math.abs(nv - fs) < 1e-8) return nv; fs = nv;
    }
    return fs;
  }
  function fs(sl, metodo, info) { return metodo === "fellenius" ? fsFellenius(sl) : fsBishop(sl, info); }
  function avaliar(M, xc, yc, yLow, metodo, N, info) {
    var R = yc - yLow; if (R <= 1e-6) return null; if (M.fundo != null && yLow < M.fundo - 1e-9) return null;
    var f = fatiar(M, xc, yc, R, N); if (!f.ok) return null; var inf = {}, v = fs(f.fatias, metodo, inf); if (v == null || !fin(v)) { if (inf.mAlfa && info) info.mAlfa++; return null; }
    return { FS: v, xc: xc, yc: yc, R: R, yLow: yLow, xa: f.xa, xb: f.xb, dir: f.dir, fatias: f.fatias };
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
      var r = avaliar(M, xc, yc, yl, metodo, N, info); if (r) { r.ij = [i, j, k]; cand.push(r); }
    }
    if (!cand.length) return { ok: false, metodo: metodo, motivo: "nenhum círculo válido na grade (confira o perfil, as camadas e o fundo do modelo)", avaliados: n, pendencias: [], avisos: info.mAlfa ? ["" + info.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop não confiável nesses círculos)."] : [] };
    /* refino a partir dos MELHORES círculos da grade (até 5, em regiões diferentes) — o mínimo pode estar longe do melhor ponto da grade grossa */
    cand.sort(function (a, b) { return a.FS - b.FS; });
    /* semente = o melhor círculo de CADA profundidade (k) da grade, os 8 mais baixos: garante candidatos em profundidades diferentes (rasa, pé, profunda) */
    var porK = {}, sem = [];
    for (i = 0; i < cand.length; i++) if (!porK[cand[i].ij[2]]) porK[cand[i].ij[2]] = cand[i];
    for (i in porK) if (Object.prototype.hasOwnProperty.call(porK, i)) sem.push(porK[i]);
    sem.sort(function (a, b) { return a.FS - b.FS; }); sem = sem.slice(0, 8);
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
    var fim = avaliar(M, melhor.xc, melhor.yc, melhor.yLow, metodo, opts.fatiasFinal || 90) || melhor;
    var avisos = [], tocaBorda = melhor.ij && (melhor.ij[0] === 0 || melhor.ij[0] === nx - 1 || melhor.ij[1] === ny - 1 || melhor.ij[2] === 0);
    if (tocaBorda) avisos.push("O círculo crítico ficou na borda da grade de centros/raios: amplie a grade para confirmar o mínimo.");
    if (M.fundo != null && Math.abs(fim.yLow - M.fundo) < 1e-6) avisos.push("O círculo crítico encosta no fundo do modelo (cota " + M.fundo + "): a profundidade do fundo condiciona o resultado.");
    if (info.mAlfa) avisos.push("" + info.mAlfa + " círculo(s) descartado(s) por mα < 0,2 (Bishop simplificado não confiável nesses círculos, em geral muito íngremes): confira também com Fellenius.");
    return { ok: true, metodo: metodo, FS: fim.FS, circulo: { xc: fim.xc, yc: fim.yc, R: fim.R, yLow: fim.yLow }, xa: fim.xa, xb: fim.xb, fatias: fim.fatias, avaliados: n, grade: { x0: x0, x1: x1, nx: nx, y0: y0, y1: y1, ny: ny, nr: nr, lowMin: lowMin, lowMax: lowMax }, avisos: avisos, pendencias: [] };
  }
  /* FS de um círculo dado (fatias do usuário) */
  function fsCirculo(M, xc, yc, R, metodo, N) {
    var f = fatiar(M, xc, yc, R, N || 90); if (!f.ok) return { ok: false, motivo: f.motivo }; var v = fs(f.fatias, metodo === "fellenius" ? "fellenius" : "bishop"); return v == null ? { ok: false, motivo: "FS indefinido" } : { ok: true, FS: v, fatias: f.fatias, xa: f.xa, xb: f.xb };
  }
  var InfContEstab = { VERSAO: 1, modelo: modelo, fatiar: fatiar, fs: fs, fsFellenius: fsFellenius, fsBishop: fsBishop, buscar: buscar, fsCirculo: fsCirculo, perfilDe: perfilDe, yEm: yEm, camadaEm: camadaEm, dentroConv: dentroConv, GAMMA_AGUA: GW };
  global.InfContEstab = InfContEstab;
  if (typeof module !== "undefined" && module.exports) module.exports = InfContEstab;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
