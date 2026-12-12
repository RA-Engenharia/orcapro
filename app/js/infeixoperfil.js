/* =====================================================================
 * infeixoperfil.js — PERFIL LONGITUDINAL E GREIDE (INF-3, NativBIM Infra). Motor PURO (ES5, Node-testável).
 *
 * PERFIL DO TERRENO — perfilTerreno(A, S, opts)
 *   Cota do terreno (BimTerreno.cota) ao longo do eixo (js/infeixo.js): em cada estaca (20 m), em cada ponto notável e,
 *   para ficar EXATO, em cada ponto onde o eixo cruza uma aresta da triangulação (TIN) — entre dois cruzamentos o
 *   terreno é um só plano, logo o perfil é linear e a interpolação entre os pontos devolve a cota exata. Nos trechos em
 *   reta o cruzamento é exato; nas curvas o eixo é uma polilinha de ≤ 1 m (diferença de milímetros, declarada).
 *
 * GREIDE — greide(def)   def = { pivs: [{ s, y, l, k }], criterio }
 *   PIVs (estaca, cota) com curva vertical parabólica simétrica em cada PIV interior, dada pelo comprimento L (m) ou pelo
 *   parâmetro K = L / |A%| (m por %; L = K·|A%|; se vierem os dois vale L).  g = rampa (m/m); A = g2 − g1.
 *     PCV = sPIV − L/2     PTV = sPIV + L/2     yPCV = yPIV − g1·L/2
 *     y(x) = yPCV + g1·x + (A / 2L)·x²   (x a partir do PCV)       rampa(x) = g1 + (A / L)·x
 *     ponto de máximo/mínimo: x* = −g1·L / A (quando está dentro da curva, g1·g2 < 0)
 *     flecha (externa) = |A|·L / 8
 *   Cota vermelha = cota do greide − cota do terreno (+ aterro, − corte).
 *
 * CRITÉRIO (ENTRADA, sem padrão embutido): { rampaMax, rampaMin (%), kMinConvexa, kMinConcava, fonte }; faltou → pendência.
 * Teste: node tools/test-infeixoperfil.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function EX() { return dep("InfEixo", "./infeixo.js"); }
  function BT() { return dep("BimTerreno", "./bimterreno.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }

  /* ------------------------------------------------------------------ CRUZAMENTOS COM O TIN */
  /* parâmetros t ∈ [0, 1] em que o segmento a→b cruza arestas da triangulação S (ordenados, sem repetição) */
  function cruzamentos(S, ax, az, bx, bz) {
    if (!S || !S.ok || !S._g) return [];
    var G = S._g, dx = bx - ax, dz = bz - az, L = Math.sqrt(dx * dx + dz * dz); if (L < 1e-12) return [];
    var h = Math.min(G.cx, G.cz) / 2, N = Math.min(40000, Math.max(1, Math.ceil(L / h))), seen = {}, tris = [], ts = [], i, k, a, b;
    for (i = 0; i <= N; i++) {
      var x = ax + dx * i / N, z = az + dz * i / N, ci = Math.floor((x - G.x0) / G.cx), cj = Math.floor((z - G.z0) / G.cz);
      for (a = -1; a <= 1; a++) for (b = -1; b <= 1; b++) { var ks = G.g[(ci + a) + "|" + (cj + b)]; if (!ks) continue; for (k = 0; k < ks.length; k++) if (!seen[ks[k]]) { seen[ks[k]] = 1; tris.push(ks[k]); } }
    }
    tris.forEach(function (kt) {
      var t = S.T[kt], V = [S.P[t[0]], S.P[t[1]], S.P[t[2]]];
      for (var e = 0; e < 3; e++) {
        var c = V[e], d = V[(e + 1) % 3], sx = d[0] - c[0], sz = d[1] - c[1], den = dx * sz - dz * sx;
        if (Math.abs(den) < 1e-14 * Math.max(1, L)) continue;
        var qx = c[0] - ax, qz = c[1] - az, tt = (qx * sz - qz * sx) / den, uu = (qx * dz - qz * dx) / den;
        if (tt >= -1e-12 && tt <= 1 + 1e-12 && uu >= -1e-12 && uu <= 1 + 1e-12) ts.push(Math.min(1, Math.max(0, tt)));
      }
    });
    ts.sort(function (p, q) { return p - q; });
    var out = []; ts.forEach(function (t) { if (!out.length || t - out[out.length - 1] > 1e-12) out.push(t); });
    return out;
  }

  /* cota do terreno em (x, z); no limite exato da superfície o ruído de ponto flutuante pode dar "fora": tenta de novo 1e-7 m em direção ao centro da caixa da superfície (tx, tz só valem se a superfície não tiver caixa) */
  function cotaTol(S, x, z, tx, tz) {
    var B = BT(), y = B.cota(S, x, z); if (y != null) return y;
    var cx = S && S._g ? S._g.caixa : null; if (cx) { tx = (cx[0] + cx[2]) / 2; tz = (cx[1] + cx[3]) / 2; }
    var dx = tx - x, dz = tz - z, L = Math.sqrt(dx * dx + dz * dz); if (L < 1e-12) return null;
    return B.cota(S, x + dx / L * 1e-7, z + dz / L * 1e-7);
  }
  /* ------------------------------------------------------------------ PERFIL DO TERRENO */
  function perfilTerreno(A, S, opts) {
    opts = opts || {};
    var X = EX(), B = BT();
    if (!A || !A.ok) return { ok: false, motivo: "Eixo inválido.", pontos: [] };
    if (!S || !S.ok) return { ok: false, motivo: "Sem terreno (superfície).", pontos: [] };
    var pts = [], poli = X.polilinha(A, opts.passoCurva > 0 ? opts.passoCurva : 1), k, i;
    var mid = X.coordenada(A, (A.def.estacaInicial + A.sFim) / 2, 0);
    function ponto(s, tipo) { var q = X.coordenada(A, s, 0), y = cotaTol(S, q.x, q.z, mid.x, mid.z); pts.push({ s: s, y: y, x: q.x, z: q.z, tipo: tipo }); }
    var ncruz = 0;
    for (k = 0; k + 1 < poli.length; k++) {
      var a = poli[k], b = poli[k + 1], ts = cruzamentos(S, a.x, a.z, b.x, b.z);
      for (i = 0; i < ts.length; i++) { var sc = a.s + (b.s - a.s) * ts[i]; ponto(sc, "TIN"); ncruz++; }
      ponto(a.s, "VERTICE");
    }
    if (poli.length) ponto(poli[poli.length - 1].s, "VERTICE");
    X.estacas(A, opts.passo > 0 ? opts.passo : A.estaca, true).forEach(function (e) { ponto(e.s, e.tipo === "ESTACA" ? "ESTACA" : e.tipo); });
    pts.sort(function (p, q) { return p.s - q.s; });
    /* junta pontos com a mesma estaca (1e-9); fica o que tem cota */
    var f = [];
    pts.forEach(function (p) { var u = f[f.length - 1]; if (u && Math.abs(u.s - p.s) < 1e-9) { if (u.y == null && p.y != null) { u.y = p.y; u.x = p.x; u.z = p.z; } if (p.tipo !== "TIN" && p.tipo !== "VERTICE") u.tipo = p.tipo; } else f.push(p); });
    var fora = [], ini = null;
    f.forEach(function (p, j) { if (p.y == null) { if (ini == null) ini = p.s; } else if (ini != null) { fora.push([ini, f[j - 1] ? f[j - 1].s : ini]); ini = null; } });
    if (ini != null) fora.push([ini, f[f.length - 1].s]);
    return { ok: true, pontos: f, fora: fora, cruzamentos: ncruz, n: f.length, s0: A.def.estacaInicial, s1: A.sFim,
      texto: "Perfil do terreno sob o eixo: cota da superfície em cada estaca, em cada ponto notável e em cada cruzamento do eixo com uma aresta da triangulação (" + ncruz + " cruzamentos), de modo que a interpolação linear entre os pontos devolve a cota exata do terreno nos trechos retos; nas curvas o eixo foi tratado como polilinha de até 1 m." + (fora.length ? " Em " + fora.length + " trecho(s) o eixo sai da área levantada (sem cota; nada é extrapolado)." : "") };
  }
  /* cota do terreno em s, interpolando o perfil (null fora da área levantada) */
  function cotaTerreno(P, s) {
    var p = P && P.pontos; if (!p || !p.length) return null;
    if (s < p[0].s - 1e-9 || s > p[p.length - 1].s + 1e-9) return null;
    var lo = 0, hi = p.length - 1;
    while (hi - lo > 1) { var m = (lo + hi) >> 1; if (p[m].s <= s) lo = m; else hi = m; }
    var a = p[lo], b = p[hi];
    if (a.y == null || b.y == null) return Math.abs(s - a.s) < 1e-9 && a.y != null ? a.y : (Math.abs(s - b.s) < 1e-9 && b.y != null ? b.y : null);
    if (b.s - a.s < 1e-12) return a.y;
    return a.y + (b.y - a.y) * (s - a.s) / (b.s - a.s);
  }

  /* ------------------------------------------------------------------ GREIDE */
  function normalizar(def) {
    def = def || {};
    var c = def.criterio || {};
    var pivs = arr(def.pivs).map(function (p) { return { s: num(p && p.s, NaN), y: num(p && p.y, NaN), l: Math.max(0, num(p && p.l, 0)), k: Math.max(0, num(p && p.k, 0)) }; });
    pivs.sort(function (a, b) { return a.s - b.s; });
    return { id: def.id, nome: def.nome == null ? "" : String(def.nome), pivs: pivs, criterio: { rampaMax: num(c.rampaMax, null), rampaMin: num(c.rampaMin, null), kMinConvexa: num(c.kMinConvexa, null), kMinConcava: num(c.kMinConcava, null), fonte: c.fonte == null ? "" : String(c.fonte) } };
  }
  function greide(defIn) {
    var def = normalizar(defIn), V = def.pivs, n = V.length, avisos = [], pend = [], i;
    var G = { ok: false, def: def, avisos: avisos, pendencias: pend, curvas: [], segmentos: [], rampas: [], notaveis: [] };
    if (n < 2) { G.motivo = "O greide precisa de pelo menos 2 PIVs (início e fim)."; return G; }
    for (i = 0; i < n; i++) if (!fin(V[i].s) || !fin(V[i].y)) { G.motivo = "PIV " + i + " sem estaca ou cota."; return G; }
    for (i = 0; i + 1 < n; i++) if (V[i + 1].s - V[i].s < 1e-9) { G.motivo = "PIVs " + i + " e " + (i + 1) + " na mesma estaca."; return G; }
    var g = [];
    for (i = 0; i + 1 < n; i++) g.push((V[i + 1].y - V[i].y) / (V[i + 1].s - V[i].s));
    G.rampas = g.map(function (x, k) { return { de: k, ate: k + 1, s0: V[k].s, s1: V[k + 1].s, g: x, pct: x * 100 }; });
    var cr = def.criterio, cv = [];
    for (i = 1; i < n - 1; i++) {
      var A = g[i] - g[i - 1], Apct = A * 100, L = V[i].l;
      if (!(L > 0) && V[i].k > 0) L = V[i].k * Math.abs(Apct);
      var c = { piv: i, s: V[i].s, y: V[i].y, g1: g[i - 1], g2: g[i], A: A, Apct: Apct, tipo: A < 0 ? "convexa" : (A > 0 ? "concava" : "reta"), l: Math.abs(A) < 1e-12 ? 0 : L, tem: false };
      if (c.l > 0 && Math.abs(A) > 1e-12) {
        c.tem = true; c.k = c.l / Math.abs(Apct); c.pcv = V[i].s - c.l / 2; c.ptv = V[i].s + c.l / 2; c.yPCV = V[i].y - g[i - 1] * c.l / 2; c.yPTV = V[i].y + g[i] * c.l / 2; c.flecha = Math.abs(A) * c.l / 8;
        if (c.g1 * c.g2 < 0) { c.xExt = -c.g1 * c.l / A; c.sExt = c.pcv + c.xExt; c.yExt = c.yPCV + c.g1 * c.xExt + A / (2 * c.l) * c.xExt * c.xExt; c.extremo = A < 0 ? "máximo" : "mínimo"; }
        if (c.pcv < V[0].s - 1e-9) avisos.push("PIV " + i + ": a curva vertical começa antes do início do greide (PCV " + fmt(c.pcv, 2) + " m).");
        if (c.ptv > V[n - 1].s + 1e-9) avisos.push("PIV " + i + ": a curva vertical termina depois do fim do greide (PTV " + fmt(c.ptv, 2) + " m).");
      } else if (Math.abs(A) > 1e-12 && !(L > 0)) avisos.push("PIV " + i + ": quebra de rampa de " + fmt(Apct, 3) + " % sem curva vertical (informar L ou K).");
      cv.push(c);
    }
    var ok = true;
    for (i = 0; i + 1 < cv.length; i++) if (cv[i].tem && cv[i + 1].tem && cv[i].ptv > cv[i + 1].pcv + 1e-9) { ok = false; avisos.push("As curvas verticais dos PIVs " + cv[i].piv + " e " + cv[i + 1].piv + " se SOBREPÕEM (PTV " + fmt(cv[i].ptv, 2) + " m passa do PCV " + fmt(cv[i + 1].pcv, 2) + " m)."); }
    for (i = 0; i < cv.length; i++) {
      if (!cv[i].tem) continue;
      /* a curva não pode engolir o PIV vizinho sem curva: precisa caber entre os PIVs vizinhos */
      var prev = i === 0 ? V[0].s : (cv[i - 1].tem ? cv[i - 1].ptv : V[cv[i].piv - 1].s), next = i === cv.length - 1 ? V[n - 1].s : (cv[i + 1].tem ? cv[i + 1].pcv : V[cv[i].piv + 1].s);
      if (cv[i].pcv < prev - 1e-9 || cv[i].ptv > next + 1e-9) { ok = false; avisos.push("PIV " + cv[i].piv + ": a curva vertical (" + fmt(cv[i].l, 2) + " m) não cabe entre os PIVs vizinhos."); }
    }
    G.curvas = cv;
    if (!ok) { G.motivo = "Curvas verticais que se sobrepõem ou não cabem."; return G; }
    /* segmentos (rampa, curva, rampa…) na ordem */
    var seg = [], s0 = V[0].s, y0 = V[0].y;
    for (i = 0; i < n - 1; i++) {
      var cI = i >= 1 ? cv[i - 1] : null, cF = i + 1 <= n - 2 ? cv[i] : null;   /* curva no PIV i (início do trecho) e no PIV i+1 (fim) */
      var a0 = cI && cI.tem ? cI.ptv : V[i].s, ya = cI && cI.tem ? cI.yPTV : V[i].y, a1 = cF && cF.tem ? cF.pcv : V[i + 1].s;
      if (cI && cI.tem) seg.push({ tipo: "curva", s0: cI.pcv, s1: cI.ptv, y0: cI.yPCV, g0: cI.g1, A: cI.A, l: cI.l, piv: cI.piv });
      if (a1 > a0 + 1e-12) seg.push({ tipo: "rampa", s0: a0, s1: a1, y0: ya, g0: g[i], piv: i });
    }
    var ult = cv.length ? cv[cv.length - 1] : null;
    if (ult && ult.tem) seg.push({ tipo: "curva", s0: ult.pcv, s1: ult.ptv, y0: ult.yPCV, g0: ult.g1, A: ult.A, l: ult.l, piv: ult.piv });
    /* a ordem pode ter ficado fora por causa da forma de inserir: ordena e remove duplicados da curva final */
    seg.sort(function (a, b) { return a.s0 - b.s0 || (a.tipo === "rampa" ? -1 : 1); });
    var u = []; seg.forEach(function (q) { var l = u[u.length - 1]; if (l && l.tipo === q.tipo && Math.abs(l.s0 - q.s0) < 1e-9 && l.piv === q.piv) return; u.push(q); });
    G.segmentos = u; G.s0 = V[0].s; G.s1 = V[n - 1].s; G.ok = true;
    /* notáveis */
    G.notaveis.push({ tipo: "PIV", rotulo: "PIV0", s: V[0].s, y: V[0].y, piv: 0 });
    cv.forEach(function (c) {
      G.notaveis.push({ tipo: "PIV", rotulo: "PIV" + c.piv, s: c.s, y: c.y, piv: c.piv });
      if (c.tem) { G.notaveis.push({ tipo: "PCV", rotulo: "PCV" + c.piv, s: c.pcv, y: c.yPCV, piv: c.piv }, { tipo: "PTV", rotulo: "PTV" + c.piv, s: c.ptv, y: c.yPTV, piv: c.piv }); if (c.sExt != null) G.notaveis.push({ tipo: c.extremo === "máximo" ? "MAX" : "MIN", rotulo: (c.extremo === "máximo" ? "MÁX" : "MÍN") + c.piv, s: c.sExt, y: c.yExt, piv: c.piv }); }
    });
    G.notaveis.push({ tipo: "PIV", rotulo: "PIV" + (n - 1), s: V[n - 1].s, y: V[n - 1].y, piv: n - 1 });
    G.notaveis.sort(function (a, b) { return a.s - b.s; });
    /* verificações com o critério informado */
    G.rampas.forEach(function (r) {
      if (fin(cr.rampaMax) && Math.abs(r.pct) > cr.rampaMax + 1e-9) avisos.push("Rampa PIV " + r.de + "–" + r.ate + " de " + fmt(r.pct, 3) + " % passa da rampa máxima informada (" + fmt(cr.rampaMax, 2) + " %" + (cr.fonte ? ", " + cr.fonte : "") + ").");
      if (fin(cr.rampaMin) && Math.abs(r.pct) < cr.rampaMin - 1e-9) avisos.push("Rampa PIV " + r.de + "–" + r.ate + " de " + fmt(r.pct, 3) + " % abaixo da rampa mínima informada (" + fmt(cr.rampaMin, 2) + " %" + (cr.fonte ? ", " + cr.fonte : "") + ").");
    });
    cv.forEach(function (c) {
      if (!c.tem) return;
      var km = c.tipo === "convexa" ? cr.kMinConvexa : cr.kMinConcava;
      if (fin(km) && c.k < km - 1e-9) avisos.push("PIV " + c.piv + ": K = " + fmt(c.k, 2) + " m/% abaixo do K mínimo informado para curva " + c.tipo + " (" + fmt(km, 2) + (cr.fonte ? ", " + cr.fonte : "") + ").");
    });
    var temCr = fin(cr.rampaMax) || fin(cr.rampaMin) || fin(cr.kMinConvexa) || fin(cr.kMinConcava);
    if (!temCr) pend.push("Informar critério de projeto do greide (rampa máxima e mínima, K mínimo convexo e côncavo, e a fonte): o greide não foi verificado.");
    return G;
  }
  function segEm(G, s) {
    var S = G.segmentos, lo = 0, hi = S.length - 1;
    if (s <= S[0].s0) return S[0];
    if (s >= S[hi].s1) return S[hi];
    while (lo < hi) { var m = (lo + hi + 1) >> 1; if (S[m].s0 <= s) lo = m; else hi = m - 1; }
    return S[lo];
  }
  /* cota do greide em s (fora do greide: prolonga a rampa da ponta) */
  function cota(G, s) {
    if (!G || !G.ok) return null;
    var q = segEm(G, s), x = s - q.s0;
    return q.tipo === "curva" ? q.y0 + q.g0 * x + q.A / (2 * q.l) * x * x : q.y0 + q.g0 * x;
  }
  /* rampa em s (m/m) */
  function rampa(G, s) {
    if (!G || !G.ok) return null;
    var q = segEm(G, s), x = s - q.s0;
    return q.tipo === "curva" ? q.g0 + q.A / q.l * x : q.g0;
  }
  function cotaVermelha(G, P, s) { var y = cota(G, s), t = cotaTerreno(P, s); return y == null || t == null ? null : y - t; }
  /* a tabela do greide (PIVs, rampas e curvas) para a prancha e o CSV */
  function tabelaGreide(G) {
    if (!G || !G.ok) return { pivs: [], curvas: [] };
    return {
      pivs: G.def.pivs.map(function (p, k) { return { i: k, s: p.s, y: p.y }; }),
      rampas: G.rampas,
      curvas: G.curvas.filter(function (c) { return c.tem; })
    };
  }

  var InfEixoPerfil = { VERSAO: 1, cruzamentos: cruzamentos, perfilTerreno: perfilTerreno, cotaTol: cotaTol, cotaTerreno: cotaTerreno, normalizar: normalizar, greide: greide, cota: cota, rampa: rampa, cotaVermelha: cotaVermelha, tabelaGreide: tabelaGreide };
  global.InfEixoPerfil = InfEixoPerfil;
  if (typeof module !== "undefined" && module.exports) module.exports = InfEixoPerfil;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
