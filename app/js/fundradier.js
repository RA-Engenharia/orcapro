/* =====================================================================
 * fundradier.js — RADIER liso retangular de espessura constante, como placa sobre base elástica (js/fundplaca.js).
 * Motor PURO (ES5). Pressão no solo, recalque, distorção entre pilares, armadura das duas faces (momentos de
 * Wood-Armer) e punção em C e C' (NBR 6118 19.5). Cálculo de apoio — o engenheiro confere (ART).
 *
 *   FundRadier.calcular({ A, B (m), h (cm), kv (kN/m³), sigma (kPa), q (kPa, sobre o radier), fck, cob (cm),
 *                         pilares:[{ nome, x, y (m, do canto), N (kN), ap (cm, na direção A), bp (cm) }] })
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function cv(k, d) { var X = dep("FundDados", "./funddados.js"); return X ? X.v(k, d) : d; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var BIT = [8, 10, 12.5, 16, 20, 25], DISTORCAO_LIM = 1 / 500;
  function area1(phi) { return Math.PI * phi * phi / 400; }

  /* "2 2 500 30 30; 6 2 800 30 40" → pilares (x, y, N, ap, bp) */
  function lerPilares(t) {
    return String(t || "").split(/[;\n]+/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l, i) {
      var v = l.split(/\s+/).map(function (x) { return num(x, NaN); });
      return { nome: "P" + (i + 1), x: v[0], y: v[1], N: v[2], ap: v.length > 3 ? v[3] : 30, bp: v.length > 4 ? v[4] : (v.length > 3 ? v[3] : 30) };
    });
  }

  /* barras por metro: a menor bitola que dá As com espaçamento de 10 a 20 cm */
  function porMetro(As, phiMin) {
    var sMin = cv("espacamentoMinCm", 10), sMax = cv("espacamentoMaxCm", 20), i, ult = null;
    for (i = 0; i < BIT.length; i++) {
      if (BIT[i] < (phiMin || 0) - 1e-9) continue;
      var s = Math.min(sMax, Math.floor(area1(BIT[i]) / As * 100 * 2) / 2);
      ult = { phi: BIT[i], s: s, As: area1(BIT[i]) / s * 100 };
      if (s >= sMin) return ult;
    }
    return ult;
  }

  /* momentos de projeto de Wood-Armer: [inferior x, inferior y, superior x, superior y], todos ≥ 0 */
  function woodArmer(Mx, My, Mxy) {
    var t = Math.abs(Mxy), bx = Mx + t, by = My + t, sx = Mx - t, sy = My - t;
    if (bx < 0) { bx = 0; by = My + Math.abs(Mx ? Mxy * Mxy / Mx : 0); }
    if (by < 0) { by = 0; bx = Mx + Math.abs(My ? Mxy * Mxy / My : 0); }
    if (sx > 0) { sx = 0; sy = My - Math.abs(Mx ? Mxy * Mxy / Mx : 0); }
    if (sy > 0) { sy = 0; sx = Mx - Math.abs(My ? Mxy * Mxy / My : 0); }
    return [Math.max(0, bx), Math.max(0, by), Math.max(0, -sx), Math.max(0, -sy)];
  }

  /* O que falta no momento sob o pilar por causa da malha (kN·m/m), direções A e B.
     ⚠ não tirar: a carga de um pilar fora do nó, ou menor que o elemento, espalha nos nós vizinhos e o pico some. Num radier
     comum (elemento de 33 cm, pilar de 40 no meio dele) faltavam 15 %; com elemento de 71 cm, até 40 %. O pico da carga
     concentrada cresce com P(1 + ν)/(4π)·ln(s/c) (Westergaard); o corte 1,25 − 0,8·desvio foi ajustado contra malha fina
     (tools/test-fund-radier.js), sempre para mais. Na borda livre o momento paralelo a ela dobra. */
  function faltaDaMalha(fem, p, A, B) {
    var s = Math.max(fem.dx, fem.dy), c = Math.sqrt(p.ap * p.bp) / 100, ox = Math.abs(p.x / fem.dx - Math.round(p.x / fem.dx)), oy = Math.abs(p.y / fem.dy - Math.round(p.y / fem.dy));
    var f = p.N * 1.2 / (4 * Math.PI) * Math.log(Math.max(1, s / c / (1.25 - 0.8 * (ox + oy))));
    var bA = Math.min(p.x, A - p.x) < 1.5 * p.ap / 100, bB = Math.min(p.y, B - p.y) < 1.5 * p.bp / 100;
    return [f * (bA ? 0.5 : bB ? 2 : 1), f * (bB ? 0.5 : bA ? 2 : 1)];
  }

  function calcular(e) {
    e = e || {};
    var N = NC(), P = dep("FundPlaca", "./fundplaca.js"), A = num(e.A, 0), B = num(e.B, 0), h = num(e.h, 0), kv = num(e.kv, 0), sigma = num(e.sigma, 0), q = num(e.q, 0), fck = num(e.fck, 25), cob = num(e.cob, cv("cobrimentoCm", 4.5));
    var pils = (e.pilares || []).map(function (p, i) { return { nome: p.nome || "P" + (i + 1), x: p.x, y: p.y, N: p.N, ap: p.ap || 30, bp: p.bp || 30 }; });
    if (!(A >= 1 && B >= 1 && A <= 40 && B <= 40)) return N.invalido("radier", "Informe os lados do radier (de 1 a 40 m).");
    if (!(h >= 15 && h <= 200)) return N.invalido("radier", "Informe a espessura do radier (15 a 200 cm).");
    if (!(kv > 0)) return N.invalido("radier", "Informe o coeficiente de reação do solo kv (kN/m³), do laudo de sondagem.");
    if (!(sigma > 0)) return N.invalido("radier", "Informe a tensão admissível do solo σadm.");
    if (!pils.length) return N.invalido("radier", "Informe os pilares: x, y (m), carga (kN) e seção (cm).");
    var fora = pils.filter(function (p) { return !(p.x >= 0 && p.x <= A && p.y >= 0 && p.y <= B && p.N > 0); });
    if (fora.length) return N.invalido("radier", "Pilar fora do radier ou sem carga: " + fora.map(function (p) { return p.nome; }).join(", ") + ".");
    var V = VG(), mat = V.material(fck, cv("fykMPa", 500), {}); if (!mat || mat.ok === false) return N.invalido("radier", "fck fora do intervalo do motor (C20 a C50).");
    var pp = 25 * h / 100, passo = Math.max(0.2, Math.min(0.35, h / 100));
    function par(n) { n = Math.max(8, Math.min(56, Math.ceil(n))); return n + n % 2; }
    var fem = P.resolver({ A: A, B: B, nx: par(A / passo), ny: par(B / passo), E: mat.Ecs * 1e4, nu: 0.2, h: h / 100, kv: kv, q: pp + q, cargas: pils.map(function (p) { return { x: p.x, y: p.y, P: p.N, ax: p.ap / 100, by: p.bp / 100 }; }) });
    if (!fem.ok) return N.invalido("radier", fem.motivo);

    var res = N.novo("radier");
    res.norma("ABNT NBR 6118:2023").norma("ABNT NBR 6122");
    res.premissa("Modelo", "placa sobre molas (Winkler), elementos finitos " + fem.nx + " × " + fem.ny + ", rigidez bruta; molas que puxariam são retiradas", "OrçaPRO");
    res.premissa("Coeficiente de reação kv", fmt(kv, 0) + " kN/m³", "projetista (laudo)");
    res.premissa("Cargas", "pilares característicos; peso próprio " + fmt(pp, 2) + " kPa; sobre o radier " + fmt(q, 2) + " kPa", "projetista");
    res.premissa("Momentos de armar", "Wood-Armer, γf = 1,4", "NBR 6118 14.7");
    res.premissa("Pico sob o pilar", "momento da malha mais P(1 + ν)/(4π)·ln(s/c), quando o elemento é maior que o pilar ou o pilar cai fora do nó", "Westergaard; ajuste do OrçaPRO contra malha fina");
    res.pendencia("O recalque e os momentos dependem do kv: confirmar o valor com o laudo (recalques por adensamento de argila não entram).");
    res.pendencia("Texto das normas não lido diretamente nas fundações; punção e flexão como nas demais fundações do app.");

    var pMed = fem.reacao / (A * B);
    res.ver("Tensão média no solo", pMed, sigma, "kPa", { norma: "NBR 6122" });
    res.ver("Tensão máxima no solo", fem.pMax, sigma, "kPa", { obs: fem.pMax > sigma ? "pico sob a borda ou o pilar: engrossar ou aumentar o radier" : "" });
    if (fem.soltos) res.aviso(fmt(100 * fem.soltos / fem.nos.length, 0) + " % do radier descola do solo (resultante excêntrica).");

    /* momentos: fora das zonas dos pilares dão a malha; dentro delas, o reforço */
    var zonas = pils.map(function (p) { return { p: p, x0: p.x - (p.ap / 100 + 3 * h / 100) / 2, x1: p.x + (p.ap / 100 + 3 * h / 100) / 2, y0: p.y - (p.bp / 100 + 3 * h / 100) / 2, y1: p.y + (p.bp / 100 + 3 * h / 100) / 2, m: [0, 0, 0, 0] }; });
    var base = [0, 0, 0, 0], tudo = [0, 0, 0, 0], k;
    fem.nos.forEach(function (o) {
      var m = woodArmer(o.Mx, o.My, o.Mxy), dentro = false;
      zonas.forEach(function (z) { if (o.x >= z.x0 - 1e-9 && o.x <= z.x1 + 1e-9 && o.y >= z.y0 - 1e-9 && o.y <= z.y1 + 1e-9) { dentro = true; for (k = 0; k < 4; k++) z.m[k] = Math.max(z.m[k], m[k]); } });
      for (k = 0; k < 4; k++) { tudo[k] = Math.max(tudo[k], m[k]); if (!dentro) base[k] = Math.max(base[k], m[k]); }
    });

    zonas.forEach(function (z) { var fm = faltaDaMalha(fem, z.p, A, B); z.falta = fm; for (k = 0; k < 2; k++) if (z.m[k] > 0) { z.m[k] += fm[k]; tudo[k] = Math.max(tudo[k], z.m[k]); } });
    /* ⚠ a altura útil é a da barra que saiu, por camada: direção A na camada de fora, B na de dentro. Fixa em Ø12,5 ela passava da real */
    var phiRef = 12.5, d = h - cob - phiRef / 10, volta, maiorPhi;
    if (!(h - cob - 3.75 > 5)) return N.invalido("radier", "Espessura pequena demais para o cobrimento.");
    function asDe(m, k2) {
      var sec = { bw: 100, h: h, d: h - cob - (k2 % 2 ? 1.5 : 0.5) * phiRef / 10, dl: cob + 1 }, f = V.flexao(sec, 1.4 * m * 100, mat);
      return f.ok && !f.dupla ? Math.max(f.As, V.asMin(sec, mat).As) : null;
    }
    for (volta = 0; volta < 6; volta++) {
      maiorPhi = 0;
      for (k = 0; k < 4; k++) {
        var a0 = asDe(base[k], k); if (a0 == null) continue;
        var b0 = porMetro(a0); maiorPhi = Math.max(maiorPhi, b0.phi);
        zonas.forEach(function (z) { var a1 = asDe(Math.max(z.m[k], base[k]), k), fi0 = a1 == null ? null : BIT.filter(function (b) { return area1(b) / b0.s * 100 >= a1 - b0.As - 1e-9; })[0]; if (fi0 && a1 - b0.As > 0.01) maiorPhi = Math.max(maiorPhi, fi0); });
      }
      if (maiorPhi <= phiRef) break;
      phiRef = maiorPhi;
    }
    d = h - cob - phiRef / 10;
    var NOMES = ["inferior, direção A", "inferior, direção B", "superior, direção A", "superior, direção B"], malha = [], reforcos = [], falhou = false;
    for (k = 0; k < 4; k++) {
      var As = asDe(base[k], k);
      if (As == null) { res.ver("Flexão " + NOMES[k], 1, 0, "", { obs: "momento de " + fmt(base[k], 1) + " kN·m/m não cabe na espessura: aumente h" }); falhou = true; malha.push(null); continue; }
      var bar = porMetro(As);
      malha.push({ As: As, m: base[k], phi: bar.phi, s: bar.s, AsEf: bar.As });
      res.ver("Armadura " + NOMES[k] + " (cm²/m)", As, bar.As, "", { norma: "NBR 6118", item: "17.2.2" });
      zonas.forEach(function (z) {
        if (z.m[k] <= base[k] + 1e-9) return;
        var Az = asDe(z.m[k], k);
        if (Az == null) { res.ver("Flexão " + NOMES[k] + " sob " + z.p.nome, 1, 0, "", { obs: "aumente h" }); falhou = true; return; }
        var falta = Az - bar.As; if (falta <= 0.01) return;
        var fi = BIT.filter(function (b) { return area1(b) / bar.s * 100 >= falta - 1e-9; })[0];
        if (!fi) { res.ver("Reforço " + NOMES[k] + " sob " + z.p.nome, falta, area1(25) / bar.s * 100, "cm²", { obs: "aumente h" }); falhou = true; return; }
        reforcos.push({ k: k, zona: z, pilar: z.p.nome, phi: fi, s: bar.s, As: area1(fi) / bar.s * 100, falta: falta });
      });
    }

    /* punção */
    var fcd = mat.fcd, av = 1 - fck / cv("alphaV2Divisor", 250), tRd2 = cv("tauRd2Coef", 0.27) * av * fcd * 10, dp = d;
    pils.forEach(function (pl) {
      var ap = pl.ap, bp = pl.bp, a = 2 * dp, u0 = 2 * (ap + bp), FSd = 1.4 * pl.N, z = zonas.filter(function (q2) { return q2.p === pl; })[0];
      /* reação líquida do solo dentro do contorno C' (tira do que punciona) e perímetro que fica dentro da placa */
      var soma = 0, ar = 0, m = 24, i2, j2, hx = ap / 200 + a / 100, hy = bp / 200 + a / 100;
      for (i2 = 0; i2 < m; i2++) for (j2 = 0; j2 < m; j2++) {
        var dx = hx * (2 * (i2 + 0.5) / m - 1), dy = hy * (2 * (j2 + 0.5) / m - 1), ex = Math.max(0, Math.abs(dx) - ap / 200), ey = Math.max(0, Math.abs(dy) - bp / 200);
        if (ex * ex + ey * ey > a * a / 1e4) continue;
        var x = pl.x + dx, y = pl.y + dy; if (x < 0 || x > A || y < 0 || y > B) continue;
        var cel = 4 * hx * hy / (m * m); ar += cel; soma += (P.em(fem, x, y, "p") - pp - q) * cel;
      }
      var red = Math.max(0, FSd - 1.4 * Math.max(0, soma)), u = 0, total = 2 * (ap + bp) + 2 * Math.PI * a, n = 400, t;
      for (t = 0; t < n; t++) {
        var s2 = (t + 0.5) / n * total, px, py, q4 = Math.PI * a / 2, lados = [ap, q4, bp, q4, ap, q4, bp, q4], trecho = 0;
        while (s2 > lados[trecho]) { s2 -= lados[trecho]; trecho++; }
        var th = s2 / a;
        if (trecho === 0) { px = -ap / 2 + s2; py = -bp / 2 - a; } else if (trecho === 1) { px = ap / 2 + a * Math.sin(th); py = -bp / 2 - a * Math.cos(th); }
        else if (trecho === 2) { px = ap / 2 + a; py = -bp / 2 + s2; } else if (trecho === 3) { px = ap / 2 + a * Math.cos(th); py = bp / 2 + a * Math.sin(th); }
        else if (trecho === 4) { px = ap / 2 - s2; py = bp / 2 + a; } else if (trecho === 5) { px = -ap / 2 - a * Math.sin(th); py = bp / 2 + a * Math.cos(th); }
        else if (trecho === 6) { px = -ap / 2 - a; py = bp / 2 - s2; } else { px = -ap / 2 - a * Math.cos(th); py = -bp / 2 - a * Math.sin(th); }
        var gx = pl.x + px / 100, gy = pl.y + py / 100; if (gx >= 0 && gx <= A && gy >= 0 && gy <= B) u += total / n;
      }
      var interno = u >= total - total / n * 2;
      /* ⚠ borda e canto: a norma reduz também os lados perpendiculares à borda, a 1,5d ou meio pilar (u* e u0*, 19.5.2.3 e
         19.5.2.4). Cortar só o contorno na borda deixava o perímetro até 25 % maior, e o contorno C contava os quatro lados */
      var tx = Math.max(0, Math.min(pl.x, A - pl.x) * 100 - ap / 2), ty = Math.max(0, Math.min(pl.y, B - pl.y) * 100 - bp / 2), CP = dep("ConcPuncao", "./concpuncao.js");
      /* pilar recuado da borda: os lados que vão até ela ganham o recuo, até o contorno fechado */
      var reduz = function (g, folga) { u = Math.min(u, CP.contorno(g, a, dp).u + folga); u0 = Math.min(u0, CP.contorno(g, 0, dp).u + folga); };
      if (tx < a) reduz({ posicao: "borda", c1: ap, c2: bp }, 2 * tx);
      if (ty < a) reduz({ posicao: "borda", c1: bp, c2: ap }, 2 * ty);
      if (tx < a && ty < a) reduz({ posicao: "canto", c1: ap, c2: bp }, tx + ty);
      var rb = 0, rc = 0; if (malha[0] && malha[1]) { rb = malha[0].AsEf; rc = malha[1].AsEf; reforcos.forEach(function (r) { var lt = r.k === 0 ? bp : ap; /* a taxa é a média na largura do pilar + 3d de cada lado; o reforço cobre só o pilar + 3h */
        var parte = r.As * Math.min(1, (lt + 3 * h) / (lt + 6 * dp)); if (r.zona === z && r.k === 0) rb += parte; if (r.zona === z && r.k === 1) rc += parte; }); }
      var rho = Math.min(cv("tauRd1RhoMax", 0.02), Math.sqrt(rb * rc) / (100 * dp)), ke = Math.min(2, 1 + Math.sqrt(20 / dp));
      var tau = red / (Math.max(u, 1) * dp) * 10, tRd1 = cv("tauRd1Coef", 0.13) * ke * Math.pow(100 * rho * fck, 1 / 3), tau0 = FSd / (u0 * dp) * 10;
      pl.puncao = { tau0: tau0, tauRd2: tRd2, tau: tau, tauRd1: tRd1, u: u, FSd: red, interno: interno, rho: rho };
      res.ver(pl.nome + ": compressão diagonal junto ao pilar (C)", tau0, tRd2, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
      if (!falhou) res.ver(pl.nome + ": punção no contorno C' (a 2d)", tau, tRd1, "MPa", { norma: "NBR 6118", item: "19.5.3.2", ressalva: !interno, obs: tau > tRd1 ? "armadura de punção não é tratada: aumentar h" : "" });
      else res.pendencia(pl.nome + ": punção em C' não conferida porque a armadura de flexão não coube.");
      if (!interno) res.pendencia(pl.nome + " é de borda ou canto: a punção foi conferida com o perímetro reduzido da norma (19.5.2.3 e 19.5.2.4). Momento na base do pilar não entra no radier: se houver, conferir à parte.");
      pl.w = P.em(fem, pl.x, pl.y, "w") * 1000;
    });

    /* cortante numa seção que corta o radier inteiro, nas duas direções (NBR 6118 19.4.1), média na largura */
    var pior = null;
    if (!falhou) [0, 1].forEach(function (dir) {
      var comp = dir ? B : A, larg = dir ? A : B, n2 = dir ? fem.ny : fem.nx, passo2 = comp / n2, i3, bar2 = [malha[dir], malha[dir + 2]], dv = h - cob - (dir ? 1.5 : 0.5) * phiRef / 10;
      for (i3 = 0; i3 < n2; i3++) {
        var xc = (i3 + 0.5) * passo2, soma2 = 0;
        if (pils.some(function (p) { return Math.abs((dir ? p.y : p.x) - xc) < (dir ? p.bp : p.ap) / 200 + dv / 100; })) continue;   /* a menos de d do pilar a carga vai direto */
        fem.nos.forEach(function (o, t) { if ((dir ? o.y : o.x) < xc) soma2 += (o.p - pp - q) * fem.area[t]; });
        pils.forEach(function (p) { if ((dir ? p.y : p.x) < xc) soma2 -= p.N; });
        var Vsd = 1.4 * Math.abs(soma2) / larg; if (!pior || Vsd > pior.V) pior = { V: Vsd, dir: dir, x: xc, d: dv, As: Math.min(bar2[0].AsEf, bar2[1].AsEf) };
      }
    });
    if (pior) {
      var VRd1 = 0.25 * mat.fctd * Math.max(1, 1.6 - pior.d / 100) * (1.2 + 40 * Math.min(0.02, pior.As / (100 * pior.d))) * 100 * pior.d;
      res.ver("Cortante na seção inteira, a " + fmt(pior.x, 2) + " m na direção " + (pior.dir ? "B" : "A"), pior.V, VRd1, "kN/m", { norma: "NBR 6118", item: "19.4.1", obs: "média na largura, sem estribo" });
    }

    /* recalque */
    var dist = { v: 0, a: "", b: "", dw: 0 };
    pils.forEach(function (p1, i) { pils.slice(i + 1).forEach(function (p2) { var L = Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2)); if (!(L > 0)) return; var v = Math.abs(p1.w - p2.w) / 1000 / L; if (v > dist.v) dist = { v: v, a: p1.nome, b: p2.nome, dw: Math.abs(p1.w - p2.w) }; }); });
    if (dist.v > 0) res.ver("Distorção angular entre " + dist.a + " e " + dist.b + " (×1000)", dist.v * 1000, DISTORCAO_LIM * 1000, "", { soAviso: true, fonte: "limite usual 1/500 (Bjerrum, 1963)" });

    /* armadura no espaço (cm, origem no centro, y = 0 na face de baixo) e tabela de aço */
    var NA = dep("NativArmadura", "./nativarmadura.js"), posicoes = [], n0 = 1;
    function barrasDir(dir, face, phi, s, desloc, x0, x1, y0, y1, extra) {
      /* barras na direção `dir` (0 = A, 1 = B) dentro do retângulo [x0,x1]×[y0,y1] (m) */
      var comprido = dir === 0 ? [x0 * 100, x1 * 100] : [y0 * 100, y1 * 100], transv = dir === 0 ? [y0 * 100, y1 * 100] : [x0 * 100, x1 * 100];
      var alt = face === 0 ? cob + (dir === 0 ? 0.5 : 1.5) * phi / 10 : h - cob - (dir === 0 ? 0.5 : 1.5) * phi / 10;
      var perna = extra ? 0 : Math.max(0, h - 2 * cob), sinal = face === 0 ? 1 : -1, out = [], t;
      for (t = transv[0] + desloc; t <= transv[1] + 1e-6; t += s) {
        var pts = [[comprido[0], alt, t], [comprido[1], alt, t]];
        if (perna) { pts.unshift([comprido[0], alt + sinal * perna, t]); pts.push([comprido[1], alt + sinal * perna, t]); }
        out.push(pts.map(function (v) { return dir === 0 ? [v[0] - A * 50, v[1], v[2] - B * 50] : [v[2] - A * 50, v[1], v[0] - B * 50]; }));
      }
      return out;
    }
    function juntar(nome, lista, phi, comp) {
      if (!lista.length) return;
      var p0 = lista[0][0];
      posicoes.push(NA.posicao({ id: "N" + (n0++), elemento: "radier", nome: nome, phi: phi, pontos: lista[0], copias: lista.map(function (b) { return [b[0][0] - p0[0], b[0][1] - p0[1], b[0][2] - p0[2]]; }), comprimentoCm: comp }));
    }
    var c = cob / 100;
    if (!falhou) {
      malha.forEach(function (m, i) {
        var dir = i % 2, face = i < 2 ? 0 : 1, reto = (dir === 0 ? A : B) * 100 - 2 * cob;
        juntar("Malha " + NOMES[i] + " c/" + fmt(m.s, m.s % 1 ? 1 : 0), barrasDir(dir, face, m.phi, m.s, 0, c, A - c, c, B - c, false), m.phi, reto + 2 * Math.max(0, h - 2 * cob));
      });
      reforcos.forEach(function (r) {
        var dir = r.k % 2, face = r.k < 2 ? 0 : 1, lb = V.ancoragemBasica(r.phi, mat, { aderencia: "boa" }).lb / 100, z = r.zona;
        var x0 = Math.max(c, z.x0 - (dir === 0 ? lb : 0)), x1 = Math.min(A - c, z.x1 + (dir === 0 ? lb : 0)), y0 = Math.max(c, z.y0 - (dir === 1 ? lb : 0)), y1 = Math.min(B - c, z.y1 + (dir === 1 ? lb : 0));
        juntar("Reforço " + r.pilar + " " + NOMES[r.k] + " c/" + fmt(r.s, r.s % 1 ? 1 : 0), barrasDir(dir, face, r.phi, r.s, r.s / 2, x0, x1, y0, y1, true), r.phi, (dir === 0 ? x1 - x0 : y1 - y0) * 100);
      });
      if (Math.max(A, B) > 12) res.aviso("Barras com mais de 12 m: prever emenda por traspasse (não somada na tabela).");
    }
    var tabela = posicoes.length ? dep("ConcDetalhe", "./concdetalhe.js").tabelaAco(posicoes) : null;
    var conc = A * B * h / 100;
    return res.fechar({ assinatura: N.assinatura(e), dims: { A: A, B: B, h: h, d: d, cob: cob }, kv: kv, sigma: sigma, q: q, pp: pp, pilares: pils, fem: fem, pMed: pMed, momentos: { base: base, max: tudo }, malha: malha,
      reforcos: reforcos.map(function (r) { return { k: r.k, pilar: r.pilar, phi: r.phi, s: r.s, As: r.As }; }), recalque: { max: fem.wMax * 1000, min: fem.wMin * 1000, distorcao: dist }, detalhe: { posicoes: posicoes, tabela: tabela },
      quantitativos: { concretoM3: conc, lastroM3: (A + 0.2) * (B + 0.2) * 0.05, formaM2: 2 * (A + B) * h / 100, acoKg: tabela ? tabela.totalKg : null, taxaKgM3: tabela ? tabela.totalKg / conc : null } });
  }

  var FundRadier = { calcular: calcular, lerPilares: lerPilares, faltaDaMalha: faltaDaMalha, woodArmer: woodArmer, porMetro: porMetro };
  global.FundRadier = FundRadier;
  if (typeof module !== "undefined" && module.exports) module.exports = FundRadier;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
