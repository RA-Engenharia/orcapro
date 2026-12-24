/* =====================================================================
 * bimdelimita.js (BimDelimita) — A DELIMITAÇÃO DO REVESTIMENTO NA PAREDE
 * (24/12/2026, motor PURO, ES5, sem DOM e sem three.js)
 *
 * Pedido do RT da RA: "se ele quiser mudar a altura ou até delimitar com
 * ferramentas de delimitação vai ser possível, podendo fazer a textura ficar
 * só onde ele delimitou… ferramentas comuns: traços, curvas, arcos etc."
 *
 * A FORMA é o desenho que a pessoa faz olhando a parede de frente. Vale para
 * pedra, ripado, grama, azulejo e tinta: o js/bimpintar.js grava o texto dela
 * na aplicação e o js/bimrevestcena.js recorta o revestimento por ela.
 *
 * COORDENADAS: u = metros a partir do INÍCIO da parede (o começo do eixo, o
 * mesmo dos vãos), y = metros a partir da base. Não dependem do lado de quem
 * olha: a tela é que espelha a face externa.
 *
 * O TEXTO (uma linha, para caber na op e na nuvem, que recusa lista dentro de
 * lista) é a soma das formas, na ordem do desenho, separadas por ";":
 *   +r u0 y0 u1 y1            retângulo
 *   +c u y raio               círculo
 *   +e u y ru ry giro         elipse (giro em graus)
 *   +p u y L u y A mu my …    contorno fechado: cada vértice traz o lado que
 *                             sai dele: L reta · A mu my arco que passa por
 *                             (mu, my) · S curva suave; o último fecha no 1º
 * "+" põe o revestimento, "-" tira dali. O 1º "+" troca a parede toda pela
 * forma; se o 1º é "-", parte-se da parede toda.
 *
 * ⚠ O arco e a curva são gravados como a pessoa desenhou (os pontos dela), não
 * como dezenas de retas: reabrir a edição mostra o arco com as alças dele.
 *
 * Teste: node tools/test-bimdelimita.js
 * ===================================================================== */
(function (global) {
  "use strict";

  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function r4(v) { v = Math.round(v * 1e4) / 1e4; return v === 0 ? 0 : v; }
  function lim(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function dist(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
  function area(p) { var s = 0, n = p.length, i, a, b; for (i = 0; i < n; i++) { a = p[i]; b = p[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
  function copia(f) { return JSON.parse(JSON.stringify(f)); }
  var MAX_TXT = 6000, MAX_FORMAS = 40, MAX_VERT = 200, TOL = 0.001, PI = Math.PI;

  /* ------------------------------------------------------------ texto */
  function ler(texto) {
    if (texto == null || texto === "") return [];
    if (typeof texto !== "string" || texto.length > MAX_TXT || !/^[-+rcepLAS0-9 .;]*$/.test(texto)) return null;
    var out = [], ps = texto.split(";"), i;
    if (ps.length > MAX_FORMAS) return null;
    for (i = 0; i < ps.length; i++) { var f = lerUma(ps[i]); if (!f) return null; out.push(f); }
    return out;
  }
  function lerUma(s) {
    s = s.replace(/^ +| +$/g, ""); var m = /^([-+])([rcep]) (.+)$/.exec(s); if (!m) return null;
    var f = { s: m[1] === "-" ? -1 : 1, t: m[2] }, k = m[3].split(/ +/), i, ok = true;
    function n(v) { var x = /^-?\d+(\.\d+)?$/.test(v || "") ? Number(v) : NaN; if (!isFinite(x) || Math.abs(x) > 1000) { ok = false; return 0; } return x; }
    if (f.t === "r") { if (k.length !== 4) return null; f.a = [n(k[0]), n(k[1])]; f.b = [n(k[2]), n(k[3])]; }
    else if (f.t === "c") { if (k.length !== 3) return null; f.c = [n(k[0]), n(k[1])]; f.r = n(k[2]); }
    else if (f.t === "e") { if (k.length !== 5) return null; f.c = [n(k[0]), n(k[1])]; f.ru = n(k[2]); f.ry = n(k[3]); f.g = n(k[4]); }
    else {
      f.v = [];
      for (i = 0; i < k.length;) {
        var v = { p: [n(k[i]), n(k[i + 1])], l: k[i + 2] }; i += 3;
        if (v.l === "A") { v.m = [n(k[i]), n(k[i + 1])]; i += 2; } else if (v.l !== "L" && v.l !== "S") return null;
        f.v.push(v);
      }
      if (f.v.length > MAX_VERT) return null;
    }
    return ok && existe(f) ? f : null;
  }
  /* a forma tem tamanho? (1 cm no mínimo: menor que isso é clique sem querer) */
  function existe(f) {
    if (f.t === "r") return Math.abs(f.b[0] - f.a[0]) > 0.009 && Math.abs(f.b[1] - f.a[1]) > 0.009;
    if (f.t === "c") return f.r > 0.009;
    if (f.t === "e") return f.ru > 0.009 && f.ry > 0.009;
    return f.v.length > 2 || (f.v.length === 2 && f.v.some(function (v) { return v.l !== "L"; }));
  }
  function escrever(formas) {
    return (formas || []).map(function (f) {
      var c = f.s < 0 ? "-" : "+", x;
      if (f.t === "r") x = [f.a[0], f.a[1], f.b[0], f.b[1]].map(r4);
      else if (f.t === "c") x = [f.c[0], f.c[1], f.r].map(r4);
      else if (f.t === "e") x = [f.c[0], f.c[1], f.ru, f.ry, num(f.g, 0)].map(r4);
      else { x = []; f.v.forEach(function (v) { x.push(r4(v.p[0]), r4(v.p[1]), v.l); if (v.l === "A") x.push(r4(v.m[0]), r4(v.m[1])); }); }
      return c + f.t + " " + x.join(" ");
    }).join(";");
  }
  function valida(texto) { return typeof texto === "string" && !!ler(texto); }

  /* --------------------------------------------------------- contorno */
  /* arco que passa por três pontos → { c, r, a0, da } ou null (alinhados) */
  function arco3(a, m, b) {
    var ax = a[0], ay = a[1], bx = m[0], by = m[1], cx = b[0], cy = b[1], d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    if (Math.abs(d) < 1e-7) return null;
    var A = ax * ax + ay * ay, B = bx * bx + by * by, C = cx * cx + cy * cy, ux = (A * (by - cy) + B * (cy - ay) + C * (ay - by)) / d, uy = (A * (cx - bx) + B * (ax - cx) + C * (bx - ax)) / d, r = dist([ux, uy], a);
    if (r > 500) return null;
    var a0 = Math.atan2(ay - uy, ax - ux), am = Math.atan2(by - uy, bx - ux), a1 = Math.atan2(cy - uy, cx - ux);
    function gira(x) { while (x < 0) x += 2 * PI; while (x >= 2 * PI) x -= 2 * PI; return x; }
    var pos = gira(a1 - a0), pm = gira(am - a0), da = pm < pos ? pos : pos - 2 * PI;
    return { c: [ux, uy], r: r, a0: a0, da: da };
  }
  function nArco(r, ang, tol) { var p = 2 * Math.acos(Math.max(0, 1 - (tol || TOL) / Math.max(r, 1e-4))); return lim(Math.ceil(Math.abs(ang) / Math.max(p, 0.02)), 2, 120); }
  function pontosArco(a, m, b, tol) {
    var q = arco3(a, m, b), out = [], i, n; if (!q) return [a, b];
    n = nArco(q.r, q.da, tol); for (i = 0; i <= n; i++) { var t = q.a0 + q.da * i / n; out.push([q.c[0] + q.r * Math.cos(t), q.c[1] + q.r * Math.sin(t)]); }
    out[0] = a; out[n] = b; return out;
  }
  /* curva suave pelos pontos (Catmull-Rom centrípeta: não faz laço nem passa do ponto como a uniforme). fechada = a curva é a forma toda */
  function pontosCurva(P, fechada) {
    var n = P.length, out = [], i, k; if (n < 2) return P.slice(); if (n === 2) return [P[0], P[1]];
    function at(j) { if (fechada) return P[((j % n) + n) % n]; if (j < 0) return [2 * P[0][0] - P[1][0], 2 * P[0][1] - P[1][1]]; if (j >= n) return [2 * P[n - 1][0] - P[n - 2][0], 2 * P[n - 1][1] - P[n - 2][1]]; return P[j]; }
    for (i = 0; i < (fechada ? n : n - 1); i++) {
      var p0 = at(i - 1), p1 = at(i), p2 = at(i + 1), p3 = at(i + 2), t1 = Math.pow(dist(p0, p1), 0.5) || 1e-4, t2 = t1 + (Math.pow(dist(p1, p2), 0.5) || 1e-4), t3 = t2 + (Math.pow(dist(p2, p3), 0.5) || 1e-4), N = lim(Math.ceil(dist(p1, p2) / 0.05), 4, 18);
      for (k = 0; k < N; k++) {
        var t = t1 + (t2 - t1) * k / N, q = [0, 0], z;
        for (z = 0; z < 2; z++) {
          var A1 = (t1 - t) / t1 * p0[z] + t / t1 * p1[z], A2 = (t2 - t) / (t2 - t1) * p1[z] + (t - t1) / (t2 - t1) * p2[z], A3 = (t3 - t) / (t3 - t2) * p2[z] + (t - t2) / (t3 - t2) * p3[z];
          var B1 = (t2 - t) / t2 * A1 + t / t2 * A2, B2 = (t3 - t) / (t3 - t1) * A2 + (t - t1) / (t3 - t1) * A3; q[z] = (t2 - t) / (t2 - t1) * B1 + (t - t1) / (t2 - t1) * B2;
        }
        out.push(q);
      }
    }
    if (!fechada) out.push(P[n - 1]);
    return out;
  }
  /* cada LADO do contorno (para a tela desenhar e para o clique saber em qual está): [{ i, l, pts }] */
  function lados(f, tol) {
    if (f.t === "r") { var a = f.a, b = f.b, q = [[a[0], a[1]], [b[0], a[1]], [b[0], b[1]], [a[0], b[1]]]; return q.map(function (p, i) { return { i: i, l: "L", pts: [p, q[(i + 1) % 4]] }; }); }
    if (f.t === "c" || f.t === "e") {
      var ru = f.t === "c" ? f.r : f.ru, ry = f.t === "c" ? f.r : f.ry, g = num(f.g, 0) * PI / 180, n = nArco(Math.max(ru, ry), 2 * PI, tol), o = [], k; n = Math.max(24, n);
      for (k = 0; k <= n; k++) { var t = 2 * PI * k / n, x = ru * Math.cos(t), y = ry * Math.sin(t); o.push([f.c[0] + x * Math.cos(g) - y * Math.sin(g), f.c[1] + x * Math.sin(g) + y * Math.cos(g)]); }
      return [{ i: 0, l: "C", pts: o }];
    }
    var V = f.v, m = V.length, out = [], i;
    if (V.every(function (v) { return v.l === "S"; })) {   /* toda suave: uma curva fechada só */
      var P = V.map(function (v) { return v.p; }), C = m > 2 ? pontosCurva(P, true) : P, pos = P.map(function (p) { var best = 0, d = 1e9; C.forEach(function (c, j) { var e = dist(c, p); if (e < d) { d = e; best = j; } }); return best; });
      return V.map(function (v, j) { var a0 = pos[j], a1 = j + 1 < m ? pos[j + 1] : C.length, s = C.slice(a0, a1); s.push(C[a1 % C.length]); return { i: j, l: "S", pts: s }; });
    }
    /* começa num lado que não é curva (ou no fim de uma), para a corrida de lados suaves não ser partida no vértice 0 */
    var ini = 0; for (i = 0; i < m; i++) if (V[(i + m - 1) % m].l !== "S") { ini = i; break; }
    for (i = 0; i < m;) {
      var j = (ini + i) % m, v = V[j], prox = V[(j + 1) % m].p;
      if (v.l === "L") { out.push({ i: j, l: "L", pts: [v.p, prox] }); i++; continue; }
      if (v.l === "A") { out.push({ i: j, l: "A", pts: pontosArco(v.p, v.m, prox, tol) }); i++; continue; }
      var corr = [v.p], ids = [j], z = i; while (z < m && V[(ini + z) % m].l === "S") { corr.push(V[(ini + z + 1) % m].p); z++; if (z < m && V[(ini + z) % m].l === "S") ids.push((ini + z) % m); }
      var cv = pontosCurva(corr, false), at = 0;
      ids.forEach(function (id, k2) { var fim = corr[k2 + 1], e = at + 1, b2 = e, d2 = 1e9; for (; e < cv.length; e++) { var dd = dist(cv[e], fim); if (dd < d2 - 1e-12) { d2 = dd; b2 = e; } if (dd < 1e-9) break; } out.push({ i: id, l: "S", pts: cv.slice(at, b2 + 1) }); at = b2; });
      i = z;
    }
    return out;
  }
  function contorno(f, tol) {
    var out = [];
    lados(f, tol).forEach(function (l) { l.pts.forEach(function (p, i) { if (i === l.pts.length - 1) return; var u = out[out.length - 1]; if (!u || dist(u, p) > 1e-6) out.push([p[0], p[1]]); }); });
    if (out.length > 2 && dist(out[0], out[out.length - 1]) < 1e-6) out.pop();
    return area(out) < 0 ? out.reverse() : out;
  }
  /* o contorno se cruza? (uma forma cruzada não tem dentro nem fora definidos: a tela avisa e não aplica) */
  function seCruza(P) {
    var n = P.length, i, j;
    function lado(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    for (i = 0; i < n; i++) for (j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue;
      var a = P[i], b = P[(i + 1) % n], c = P[j], d = P[(j + 1) % n];
      if (Math.max(a[0], b[0]) < Math.min(c[0], d[0]) || Math.max(c[0], d[0]) < Math.min(a[0], b[0]) || Math.max(a[1], b[1]) < Math.min(c[1], d[1]) || Math.max(c[1], d[1]) < Math.min(a[1], b[1])) continue;
      if (lado(a, b, c) * lado(a, b, d) < -1e-14 && lado(c, d, a) * lado(c, d, b) < -1e-14) return true;
    }
    return false;
  }
  function problema(f) {
    if (!f || !existe(f)) return "A forma ficou sem tamanho. Desenhe com pelo menos 1 cm.";
    var P = contorno(f); if (f.t === "p" && seCruza(P)) return "O contorno se cruza. Mova o ponto que passou por cima do outro lado.";
    if (P.length < 3 || Math.abs(area(P)) < 1e-4) return "A forma ficou sem área. Marque pelo menos três pontos fora da mesma linha.";
    return "";
  }

  /* ------------------------------------------- limites para o recorte */
  /* q = { forma, de, ate } (de/ate = a altura digitada, em metros da base) → [{ s, p }] no plano da face.
     m = { u0, u1: as pontas da face no plano dela · L: comprimento da parede · y0: cota da base · k: escala da face curva }.
     ⚠ A forma que chega na ponta da parede passa dela: no canto a pedra avança a espessura da vizinha (js/bimrevestcena.js), e sem a folga sobrava
     um dente vazio na quina. O mesmo em cima: a forma encostada no topo acompanha a parede inclinada. */
  function limites(q, m) {
    var F = typeof (q && q.forma) === "string" ? ler(q.forma) : (q && q.forma) || [], out = [], k = num(m.k, 1), H = num(m.H, 1e9), de = num(q && q.de, 0), ate = q && q.ate != null && q.ate !== "" ? num(q.ate, null) : null;
    if (!F) F = [];
    if (m.plano) return F.map(function (f) { return { s: f.s, p: contorno(f).map(function (p) { return [m.dx + p[0], m.dy + (m.vira ? -p[1] : p[1])]; }) }; }).filter(function (l) { return l.p.length > 2; });   /* piso e forro: a forma é a planta, sem base nem topo */
    function leva(p) {
      var u = (p[0] - m.L / 2) * k, y = p[1];
      if (p[0] <= 0.002) u = Math.min(u, m.u0) - 1; else if (p[0] >= m.L - 0.002) u = Math.max(u, m.u1) + 1;
      if (y >= H - 0.002) y = Math.max(y, H) + 5; else if (y <= 0.002) y = Math.min(0, y) - 0.5;
      return [u, y + num(m.y0, 0)];
    }
    F.forEach(function (f) { var p = contorno(f).map(leva); if (p.length > 2) out.push({ s: f.s, p: p }); });
    if (de > 0.002 || (ate != null && ate < H - 0.002)) {   /* a faixa corta o que sobrou das formas: o que está abaixo de `de` e acima de `ate` sai */
      var a = m.u0 - 5, b = m.u1 + 5, y0 = num(m.y0, 0);
      if (!out.length) out.push({ s: 1, p: [[a, y0 + (de > 0.002 ? de : -0.5)], [b, y0 + (de > 0.002 ? de : -0.5)], [b, y0 + (ate != null ? ate : 1e4)], [a, y0 + (ate != null ? ate : 1e4)]] });
      else {
        if (de > 0.002) out.push({ s: -1, p: [[a, y0 - 50], [b, y0 - 50], [b, y0 + de], [a, y0 + de]] });
        if (ate != null && ate < H - 0.002) out.push({ s: -1, p: [[a, y0 + ate], [b, y0 + ate], [b, y0 + 1e3], [a, y0 + 1e3]] });
      }
    }
    return out;
  }

  /* o ponto (u, y) da parede está dentro da aplicação? (o clique acha qual delas a pessoa tocou, sem montar polígono nenhum) */
  function contem(q, u, y) {
    var F = typeof (q && q.forma) === "string" ? ler(q.forma) : (q && q.forma) || [], ok; if (!F) F = [];
    if (num(q && q.de, 0) > y + 1e-9 || (q && q.ate != null && q.ate !== "" && num(q.ate, 1e9) < y - 1e-9)) return false;
    ok = !F.length || F[0].s < 0;
    F.forEach(function (f) { if (dentroDe(contorno(f), u, y)) ok = f.s > 0; });
    return ok;
  }
  /* onde a aplicação encosta na faixa [ya, yb] da parede: [[u0, u1]…] em metros do eixo. É por aqui que o rodapé sabe que não passa por baixo da pedra */
  function faixas(q, ya, yb, L) {
    var F = typeof (q && q.forma) === "string" ? ler(q.forma) : (q && q.forma) || [], e = (yb - ya) * 0.05, ys = [ya + e, (ya + yb) / 2, yb - e], us = [-1, 0, L, L + 1], out = [], i, m; if (!F) F = [];
    F.forEach(function (f) { var P = contorno(f), n = P.length; ys.forEach(function (y) { for (var j = 0; j < n; j++) { var a = P[j], b = P[(j + 1) % n]; if ((a[1] > y) !== (b[1] > y)) us.push(a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1])); } }); });
    us.sort(function (a, b) { return a - b; });
    for (i = 0; i + 1 < us.length; i++) {
      if (us[i + 1] - us[i] < 1e-6) continue; m = lim((us[i] + us[i + 1]) / 2, 0.001, L - 0.001);   /* a ponta que passa do eixo (o canto) segue o que está encostado nela */
      if (!ys.some(function (y) { return contem(q, m, y); })) continue;
      if (out.length && us[i] - out[out.length - 1][1] < 1e-6) out[out.length - 1][1] = us[i + 1]; else out.push([us[i], us[i + 1]]);
    }
    return out;
  }
  function dentroDe(P, x, y) { var ok = false, j, z, n = P.length; for (j = 0, z = n - 1; j < n; z = j++) if ((P[j][1] > y) !== (P[z][1] > y) && x < (P[z][0] - P[j][0]) * (y - P[j][1]) / (P[z][1] - P[j][1]) + P[j][0]) ok = !ok; return ok; }

  /* ------------------------------------------------- editar a forma */
  function deslocar(f, du, dy) {
    f = copia(f); function d(p) { p[0] = r4(p[0] + du); p[1] = r4(p[1] + dy); }
    if (f.t === "r") { d(f.a); d(f.b); } else if (f.t === "p") f.v.forEach(function (v) { d(v.p); if (v.m) d(v.m); }); else d(f.c);
    return f;
  }
  /* a parede espelhada (comando Espelhar): u vira L − u */
  function espelhar(formas, L) {
    return (formas || []).map(function (f) {
      f = copia(f); function e(p) { p[0] = r4(L - p[0]); }
      if (f.t === "r") { var a = f.a[0]; f.a[0] = r4(L - f.b[0]); f.b[0] = r4(L - a); } else if (f.t === "p") f.v.forEach(function (v) { e(v.p); if (v.m) e(v.m); }); else { e(f.c); if (f.t === "e") f.g = r4(-num(f.g, 0)); }
      return f;
    });
  }
  /* a forma em outro referencial: p → [m.ax + m.bx·u, m.ay + m.by·y], bx e by = 1 ou −1. A tela desenha sempre como quem olha de frente: a face externa
     vem espelhada (o u cresce para a esquerda) e o piso visto de cima tem o y virado. levar(levar(F, m), inverso(m)) devolve a mesma forma. */
  function levar(formas, m) {
    return (formas || []).map(function (f) {
      f = copia(f); function e(p) { p[0] = r4(m.ax + m.bx * p[0]); p[1] = r4(m.ay + m.by * p[1]); }
      if (f.t === "r") {
        e(f.a); e(f.b); var z;
        if (m.bx < 0) { z = f.a[0]; f.a[0] = f.b[0]; f.b[0] = z; } if (m.by < 0) { z = f.a[1]; f.a[1] = f.b[1]; f.b[1] = z; }   /* o canto de baixo à esquerda continua sendo o `a` */
      } else if (f.t === "p") f.v.forEach(function (v) { e(v.p); if (v.m) e(v.m); });
      else {
        e(f.c); if (f.t === "e" && m.bx * m.by < 0) f.g = r4(-num(f.g, 0));
        if (Math.abs(Math.abs(m.bx) - 1) > 1e-9) f = esticada(f, Math.abs(m.bx));
      }
      return f;
    });
  }
  function inverso(m) { return { ax: -m.ax / m.bx, bx: 1 / m.bx, ay: -m.ay / m.by, by: 1 / m.by }; }
  /* a PAREDE CURVA: a forma é gravada no eixo e a face de fora é mais comprida (a de dentro, mais curta). O círculo desenhado na face vira elipse no eixo,
     e volta círculo na face. k = quanto o x estica */
  function esticada(f, k) {
    var a = f.t === "c" ? f.r : f.ru, b = f.t === "c" ? f.r : f.ry, g = f.t === "e" ? num(f.g, 0) * Math.PI / 180 : 0, co = Math.cos(g), si = Math.sin(g);
    var xx = k * k * (a * a * co * co + b * b * si * si), yy = a * a * si * si + b * b * co * co, xy = k * co * si * (a * a - b * b), m = (xx + yy) / 2, d = Math.sqrt((xx - yy) * (xx - yy) / 4 + xy * xy), A = Math.sqrt(m + d), B = Math.sqrt(Math.max(0, m - d));
    if (d < 1e-4 * m) return { s: f.s, t: "c", c: f.c, r: r4((A + B) / 2) };
    var h = Math.atan2(2 * xy, xx - yy) / 2 * 180 / Math.PI, z = ((num(f.g, 0) - h) % 180 + 180) % 180; if (z > 45 && z < 135) { var q = A; A = B; B = q; h += 90; }   /* o raio de nome "largura" continua sendo ele */
    h = ((h % 180) + 180) % 180; if (h > 90) h -= 180; return { s: f.s, t: "e", c: f.c, ru: r4(A), ry: r4(B), g: r4(h) };
  }

  /* A LINHA QUE CORTA A PAREDE: um traço aberto (retas, arcos, curvas) que vai de uma borda à outra divide a face em duas, e a pessoa clica no lado que
     recebe o revestimento. V = [{ p, l, m }] (o `l` do último vértice não vale) ; B = [x0, y0, x1, y1] da face.
     → [ladoA, ladoB] (dois contornos fechados pelas bordas) ou null se uma ponta ficou solta no meio da parede. */
  function dividir(V, B, tol) {
    var n = V.length, t = num(tol, 0.02); if (n < 2) return null;
    function lado(p) {   /* onde a ponta está no perímetro, medido no sentido anti-horário a partir do canto de baixo à esquerda */
      var L = B[2] - B[0], H = B[3] - B[1];
      if (p[1] <= B[1] + t) return lim(p[0] - B[0], 0, L); if (p[0] >= B[2] - t) return L + lim(p[1] - B[1], 0, H);
      if (p[1] >= B[3] - t) return L + H + lim(B[2] - p[0], 0, L); if (p[0] <= B[0] + t) return 2 * L + H + lim(B[3] - p[1], 0, H); return null;
    }
    var L = B[2] - B[0], H = B[3] - B[1], P = 2 * (L + H), a = lado(V[0].p), b = lado(V[n - 1].p); if (a == null || b == null) return null;
    var C = [[0, [B[0], B[1]]], [L, [B[2], B[1]]], [L + H, [B[2], B[3]]], [2 * L + H, [B[0], B[3]]]], out = [];
    function volta(de, ate) { var fim = ate > de + 1e-6 ? ate : ate + P; return C.concat(C.map(function (c) { return [c[0] + P, c[1]]; })).filter(function (c) { return c[0] > de + 1e-6 && c[0] < fim - 1e-6; }).map(function (c) { return { p: c[1].slice(), l: "L" }; }); }
    /* um contorno segue o traço e volta pela borda no sentido anti-horário; o outro segue o traço ao contrário */
    var ida = V.map(function (v, i) { var o = { p: v.p.slice(), l: i < n - 1 ? v.l : "L" }; if (i < n - 1 && v.m) o.m = v.m.slice(); return o; });
    var volt = []; for (var i = n - 1; i >= 0; i--) { var o = { p: V[i].p.slice(), l: i ? V[i - 1].l : "L" }; if (i && V[i - 1].m) o.m = V[i - 1].m.slice(); volt.push(o); }
    [[ida, volta(b, a)], [volt, volta(a, b)]].forEach(function (x) { var f = { s: 1, t: "p", v: x[0].concat(x[1]) }; if (existe(f) && Math.abs(area(contorno(f))) > 1e-3) out.push(f); });
    return out.length === 2 ? out : null;
  }

  /* as alças: o que a pessoa arrasta. { id, tipo, p } */
  function alcas(f) {
    if (f.t === "r") {
      var a = f.a, b = f.b, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
      return [{ id: "q0", tipo: "vertice", p: [a[0], a[1]] }, { id: "q1", tipo: "vertice", p: [b[0], a[1]] }, { id: "q2", tipo: "vertice", p: [b[0], b[1]] }, { id: "q3", tipo: "vertice", p: [a[0], b[1]] },
              { id: "l0", tipo: "lado", p: [mx, a[1]] }, { id: "l1", tipo: "lado", p: [b[0], my] }, { id: "l2", tipo: "lado", p: [mx, b[1]] }, { id: "l3", tipo: "lado", p: [a[0], my] }];
    }
    if (f.t === "c") return [{ id: "c", tipo: "centro", p: f.c.slice() }, { id: "r", tipo: "raio", p: [f.c[0] + f.r, f.c[1]] }];
    if (f.t === "e") { var g = num(f.g, 0) * PI / 180; return [{ id: "c", tipo: "centro", p: f.c.slice() }, { id: "ru", tipo: "raio", p: [f.c[0] + f.ru * Math.cos(g), f.c[1] + f.ru * Math.sin(g)] }, { id: "ry", tipo: "raio", p: [f.c[0] - f.ry * Math.sin(g), f.c[1] + f.ry * Math.cos(g)] }]; }
    var out = []; f.v.forEach(function (v, i) { out.push({ id: "v" + i, tipo: "vertice", p: v.p.slice() }); }); f.v.forEach(function (v, i) { if (v.l === "A") out.push({ id: "m" + i, tipo: "arco", p: v.m.slice() }); });
    return out;
  }
  function moverAlca(f, id, p) {
    f = copia(f); p = [r4(p[0]), r4(p[1])];
    if (f.t === "r") {
      if (id === "q0" || id === "q3" || id === "l3") f.a[0] = p[0]; if (id === "q1" || id === "q2" || id === "l1") f.b[0] = p[0];
      if (id === "q0" || id === "q1" || id === "l0") f.a[1] = p[1]; if (id === "q2" || id === "q3" || id === "l2") f.b[1] = p[1];
      return f;
    }
    if (id === "c") { f.c = p; return f; }
    if (f.t === "c") { f.r = r4(Math.max(0.01, dist(f.c, p))); return f; }
    if (f.t === "e") { var d = Math.max(0.01, dist(f.c, p)), an = Math.atan2(p[1] - f.c[1], p[0] - f.c[0]) * 180 / PI; if (id === "ru") { f.ru = r4(d); f.g = r4(an); } else { f.ry = r4(d); f.g = r4(an - 90); } return f; }
    var i = +id.slice(1);
    if (id.charAt(0) === "m") { f.v[i].m = p; return f; }
    /* mover o vértice leva junto os arcos que chegam nele: o meio do arco acompanha a metade do passo (o arco não vira do avesso) */
    var n = f.v.length, du = p[0] - f.v[i].p[0], dy = p[1] - f.v[i].p[1]; f.v[i].p = p;
    [i, (i + n - 1) % n].forEach(function (k) { if (f.v[k].l === "A") f.v[k].m = [r4(f.v[k].m[0] + du / 2), r4(f.v[k].m[1] + dy / 2)]; });
    return f;
  }
  /* o retângulo que ganha um arco, uma curva ou um vértice vira contorno livre */
  function livre(f) {
    if (f.t !== "r") return copia(f);
    var u0 = Math.min(f.a[0], f.b[0]), u1 = Math.max(f.a[0], f.b[0]), y0 = Math.min(f.a[1], f.b[1]), y1 = Math.max(f.a[1], f.b[1]);
    return { s: f.s, t: "p", v: [[u0, y0], [u1, y0], [u1, y1], [u0, y1]].map(function (p) { return { p: p, l: "L" }; }) };
  }
  function ladoDeRet(f, i) { return f.t !== "r" ? i : [f.a[1] < f.b[1] ? 0 : 2, f.a[0] < f.b[0] ? 1 : 3, f.a[1] < f.b[1] ? 2 : 0, f.a[0] < f.b[0] ? 3 : 1][i]; }
  /* troca o lado i: L reta, A arco (abaulado para fora, a flecha é 1/5 do vão), S curva */
  function trocarLado(f, i, l) {
    if (f.t === "c" || f.t === "e") return f;
    i = ladoDeRet(f, i); f = livre(f); var v = f.v[i], b = f.v[(i + 1) % f.v.length].p, a = v.p; if (!v) return f;
    v.l = l; delete v.m;
    if (l === "A") { var c = area(contorno({ s: 1, t: "p", v: f.v.map(function (x) { return { p: x.p, l: "L" }; }) })), P = f.v.map(function (x) { return x.p; }), h = area(P) >= 0 ? 1 : -1; if (!c) h = 1; v.m = [r4((a[0] + b[0]) / 2 + h * (b[1] - a[1]) * 0.2), r4((a[1] + b[1]) / 2 - h * (b[0] - a[0]) * 0.2)]; }
    return f;
  }
  function inserirVertice(f, i, p) {
    if (f.t === "c" || f.t === "e") return f;
    i = ladoDeRet(f, i); f = livre(f); var v = f.v[i], novo = { p: [r4(p[0]), r4(p[1])], l: v.l === "A" ? "L" : v.l }; if (v.l === "A") { v.l = "L"; delete v.m; }
    f.v.splice(i + 1, 0, novo); return f;
  }
  function removerVertice(f, i) { if (f.t !== "p" || f.v.length <= 3) return null; f = copia(f); f.v.splice(i, 1); return f; }
  /* a caixa da forma e as medidas que a tela mostra e deixa digitar */
  /* ⚠ a caixa do círculo, da elipse e do arco é a da CURVA, não a dos pontos com que ela se desenha: pelos pontos o arco de 1,25 m media 1,248 na tela */
  function caixa(f) {
    var b = [Infinity, Infinity, -Infinity, -Infinity]; function p1(x, y) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    if (f.t === "c") return [f.c[0] - f.r, f.c[1] - f.r, f.c[0] + f.r, f.c[1] + f.r];
    if (f.t === "e") { var g = num(f.g, 0) * PI / 180, u = Math.sqrt(Math.pow(f.ru * Math.cos(g), 2) + Math.pow(f.ry * Math.sin(g), 2)), v = Math.sqrt(Math.pow(f.ru * Math.sin(g), 2) + Math.pow(f.ry * Math.cos(g), 2)); return [f.c[0] - u, f.c[1] - v, f.c[0] + u, f.c[1] + v]; }
    contorno(f).forEach(function (p) { p1(p[0], p[1]); });
    if (f.t === "p") f.v.forEach(function (q, i) {
      var a = q.l === "A" && q.m ? arco3(q.p, q.m, f.v[(i + 1) % f.v.length].p) : null, k, t; if (!a) return;
      for (k = -4; k <= 4; k++) { t = (k * PI / 2 - a.a0) / a.da; if (t > 0 && t < 1) p1(a.c[0] + a.r * Math.round(Math.cos(k * PI / 2)), a.c[1] + a.r * Math.round(Math.sin(k * PI / 2))); }
    });
    return b;
  }
  function medidas(f) {
    var b = caixa(f), m = { esq: r4(b[0]), base: r4(b[1]), larg: r4(b[2] - b[0]), alt: r4(b[3] - b[1]), topo: r4(b[3]), area: Math.abs(area(contorno(f))) };
    if (f.t === "c") m.raio = f.r; return m;
  }
  /* a medida digitada: esq, base e topo deslocam; larg e alt esticam a partir do canto de baixo à esquerda; raio muda o círculo */
  function ajustar(f, campo, valor) {
    var v = num(valor, NaN), b = caixa(f); if (!isFinite(v)) return null;
    if (campo === "esq") return deslocar(f, v - b[0], 0);
    if (campo === "base") return deslocar(f, 0, v - b[1]);
    if (campo === "raio") { if (f.t !== "c" || !(v > 0.009)) return null; f = copia(f); f.r = r4(v); return f; }
    if (campo === "topo") { if (!(v > b[1] + 0.009)) return null; return escalar(f, b, 1, (v - b[1]) / (b[3] - b[1])); }
    if (campo === "larg") { if (!(v > 0.009)) return null; return escalar(f, b, v / (b[2] - b[0]), f.t === "c" ? v / (b[2] - b[0]) : 1); }
    if (campo === "alt") { if (!(v > 0.009)) return null; return escalar(f, b, f.t === "c" ? v / (b[3] - b[1]) : 1, v / (b[3] - b[1])); }
    return null;
  }
  function escalar(f, b, ku, ky) {
    f = copia(f); function e(p) { p[0] = r4(b[0] + (p[0] - b[0]) * ku); p[1] = r4(b[1] + (p[1] - b[1]) * ky); }
    if (f.t === "r") { e(f.a); e(f.b); }
    else if (f.t === "p") f.v.forEach(function (v) { e(v.p); if (v.m) e(v.m); });
    else if (f.t === "c") {
      if (Math.abs(ku - ky) < 1e-9) { e(f.c); f.r = r4(f.r * ku); } else { e(f.c); f = { s: f.s, t: "e", c: f.c, ru: r4(f.r * ku), ry: r4(f.r * ky), g: 0 }; }
    } else { e(f.c); var g = Math.abs(Math.sin(num(f.g, 0) * PI / 180)); f.ru = r4(f.ru * (ku + (ky - ku) * g)); f.ry = r4(f.ry * (ky + (ku - ky) * g)); }
    return f;
  }
  /* arco no topo do retângulo, porta em arco, meia-lua: as formas prontas que o pedreiro mais faz */
  function pronta(tipo, u, y, larg, alt) {
    if (tipo === "arco-topo") { var r = Math.min(larg / 2, alt * 0.9), y1 = y + alt - r; return { s: 1, t: "p", v: [{ p: [r4(u), r4(y)], l: "L" }, { p: [r4(u + larg), r4(y)], l: "L" }, { p: [r4(u + larg), r4(y1)], l: "A", m: [r4(u + larg / 2), r4(y + alt)] }, { p: [r4(u), r4(y1)], l: "L" }] }; }
    if (tipo === "onda") { var v = [{ p: [r4(u), r4(y)], l: "L" }, { p: [r4(u + larg), r4(y)], l: "L" }], n = 5, i; for (i = 0; i <= n; i++) v.push({ p: [r4(u + larg * (1 - i / n)), r4(y + alt * (i % 2 ? 1 : 0.72))], l: i < n ? "S" : "L" }); return { s: 1, t: "p", v: v }; }
    if (tipo === "diagonal") return { s: 1, t: "p", v: [{ p: [r4(u), r4(y)], l: "L" }, { p: [r4(u + larg), r4(y)], l: "L" }, { p: [r4(u + larg), r4(y + alt)], l: "L" }] };
    return { s: 1, t: "r", a: [r4(u), r4(y)], b: [r4(u + larg), r4(y + alt)] };
  }

  /* --------------------------------------------------------- encaixe
   * alvos = { pontos: [[u, y, rótulo]], us: [[u, rótulo]], ys: [[y, rótulo]], passo } ; tol em metros (a tela converte de pixels).
   * Ordem: ponto notável > alinhamento em u e em y (cada eixo por si) > grade. */
  function encaixar(p, alvos, tol) {
    var i, d, m = tol, r = null, out = { p: [p[0], p[1]], guias: [], rot: "" }; alvos = alvos || {};
    (alvos.pontos || []).forEach(function (q) { d = dist(p, q); if (d < m) { m = d; r = q; } });
    if (r) return { p: [r[0], r[1]], guias: [], rot: r[2] || "ponto", ponto: true };
    function eixo(l, v) { var b = null, e = tol * 0.8; (l || []).forEach(function (q) { var x = Math.abs(q[0] - v); if (x < e) { e = x; b = q; } }); return b; }
    var bu = eixo(alvos.us, p[0]), by = eixo(alvos.ys, p[1]), s = num(alvos.passo, 0);
    if (bu) { out.p[0] = bu[0]; out.guias.push({ e: "u", v: bu[0], rot: bu[1] || "" }); } else if (s) out.p[0] = Math.round((p[0] - num(alvos.u0, 0)) / s) * s + num(alvos.u0, 0);   /* o passo conta a partir da quina da face: é dali que o pedreiro mede */
    if (by) { out.p[1] = by[0]; out.guias.push({ e: "y", v: by[0], rot: by[1] || "" }); } else if (s) out.p[1] = Math.round((p[1] - num(alvos.y0, 0)) / s) * s + num(alvos.y0, 0);
    out.p = [r4(out.p[0]), r4(out.p[1])]; out.rot = out.guias.map(function (g) { return g.rot; }).filter(Boolean).join(" · "); return out;
  }
  /* no esquadro: horizontal, vertical ou 45° a partir do ponto anterior */
  function esquadro(a, p) { var dx = p[0] - a[0], dy = p[1] - a[1], ax = Math.abs(dx), ay = Math.abs(dy); if (ay < ax * 0.4142) return [p[0], a[1]]; if (ax < ay * 0.4142) return [a[0], p[1]]; var m = (ax + ay) / 2; return [r4(a[0] + (dx < 0 ? -m : m)), r4(a[1] + (dy < 0 ? -m : m))]; }
  /* de que forma (a de cima primeiro) e de que lado o ponto está perto: { f, lado } ; dentro: { f } */
  function sob(formas, p, tol) {
    var i, j, k, melhor = null, m = tol;
    for (i = formas.length - 1; i >= 0; i--) { var L = lados(formas[i]); for (j = 0; j < L.length; j++) for (k = 0; k + 1 < L[j].pts.length; k++) { var a = L[j].pts[k], b = L[j].pts[k + 1], dx = b[0] - a[0], dy = b[1] - a[1], t = lim(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / (dx * dx + dy * dy || 1e-12), 0, 1), q = [a[0] + t * dx, a[1] + t * dy], d = dist(p, q); if (d < m) { m = d; melhor = { f: i, lado: L[j].i, p: q }; } } }
    if (melhor) return melhor;
    for (i = formas.length - 1; i >= 0; i--) if (dentroDe(contorno(formas[i]), p[0], p[1])) return { f: i, lado: null };
    return null;
  }

  var BimDelimita = { ler: ler, escrever: escrever, valida: valida, existe: existe, problema: problema, contorno: contorno, lados: lados, seCruza: seCruza, arco3: arco3, pontosArco: pontosArco, pontosCurva: pontosCurva,
    limites: limites, contem: contem, faixas: faixas, dentroDe: dentroDe, deslocar: deslocar, espelhar: espelhar, levar: levar, inverso: inverso, dividir: dividir, alcas: alcas, moverAlca: moverAlca, livre: livre, trocarLado: trocarLado, inserirVertice: inserirVertice, removerVertice: removerVertice,
    caixa: caixa, medidas: medidas, ajustar: ajustar, pronta: pronta, encaixar: encaixar, esquadro: esquadro, sob: sob, area: area, MAX_TXT: MAX_TXT, MAX_FORMAS: MAX_FORMAS };
  if (typeof module !== "undefined" && module.exports) module.exports = BimDelimita;
  global.BimDelimita = BimDelimita;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
