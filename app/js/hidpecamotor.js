/* =====================================================================
 * hidpecamotor.js (HidPecaMotor) — O ACABAMENTO DE TODA CONEXÃO (motor puro, ES5, sem three.js).
 *
 * Pedido do Rogério (27/12/2026): "um motor seguindo o mesmo parâmetro que modelou a caixa de inspeção e a de gordura para modelar as outras conexões… de forma leve, mas com
 * ultra qualidade". O escâner (tools/escaner) mede a foto da ficha e mostra o que falta; o que faltava em TODAS as conexões era a mesma coisa: borda e ombro arredondados e a
 * boca escura por dentro. Em vez de refazer peça por peça, a correção mora aqui e a construção (js/biminstgeo.js varrer) passa por ela.
 *
 *   arredondar(perfil, fechado, fino) → o perfil com os cantos vivos trocados por arco, cada ponto do arco já com a normal dele
 *   fundido(conta, caixa, passo)   → a peça de latão fundido (registro) a partir da conta da forma, com as junções em curva
 *   interior(partes, portas, P)       → a sombra de contato (esc) da boca, pela conta fechada do cilindro; sem raio lançado: é o que o 3D da obra usa
 *   realcar(partes)                   → a sombra de contato completa, com raios (js/hidpecafoto.js oclusao): miniatura, folha e bancada
 *   rebote(esc, cor)                  → quanto da luz sobra no ponto tapado, contando a luz que a própria peça devolve (plástico claro escurece menos que o marrom)
 *
 * ⚠ NADA AQUI MUDA COTA NEM PORTA: o arco só tira a quina; a face, o Ø externo, o furo e o fundo da bolsa ficam onde estavam (tools/test-hid-peca-motor.js cobra).
 * ===================================================================== */
(function (global) {
  "use strict";
  /* hid:geometria-inicio — aparência: raios de arredondamento em proporção do raio da peça (medidos na foto da ficha) e passos de malha; nenhum valor de norma */
  var CONVEXO = 0.12, CONCAVO = 0.09, SUAVE = 0.45, LABIO = 0.035, ARCO_MAX = 0.0035, PARTE_CONV = 0.6, PARTE_CONC = 0.36;   /* raio do arco ÷ raio da peça no ponto: borda de fora, canto de dentro, encontro raso (cone do anel com a bolsa); LABIO = a quina do furo, que na foto é quase viva · o arco nunca come mais que 3,5 mm da borda (na peça grande a proporção tirava a bolsa inteira do Ø da ficha), nem mais que a parte dele do lado: na foto o ombro do anel é redondo e o pé dele é justo, então a quina de fora leva 60 % do lado e a de dentro 36 % */
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { return null; } } return null; }

  /* chanfro miúdo entre dois lados compridos = quina: some e o arco faz o papel dele. Devolve a lista nova ou a mesma */
  function semChanfro(p, fechado) {
    var n = p.length, o = [], i, tira = {}, ini = Infinity, fim = -Infinity; p.forEach(function (q) { ini = Math.min(ini, q[0]); fim = Math.max(fim, q[0]); });
    function q(i) { return p[(i % n + n) % n]; } function d(a, b) { return Math.sqrt((a[0] - b[0]) * (a[0] - b[0]) + (a[1] - b[1]) * (a[1] - b[1])); }
    for (i = 0; i < n; i++) {
      if (!fechado && (i < 1 || i > n - 3)) continue; if (tira[(i - 1 + n) % n] || tira[(i + 1) % n]) continue;
      var a = q(i - 1), b = q(i), c = q(i + 1), e = q(i + 2), L = d(b, c); if (Math.abs(b[0] - c[0]) < 1e-6 && (b[0] < ini + 1e-6 || b[0] > fim - 1e-6)) continue;   /* ⚠ a FACE da ponta (parede fina) não é chanfro: sem isto a redução 100 x 50 encurtava 0,9 mm e a porta andava */
      if (!(L < 0.0014) || L < 1e-6 || d(a, b) < 2 * L || d(c, e) < 2 * L) continue;
      /* o cruzamento dos dois lados */
      var x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = e[0] - c[0], y2 = e[1] - c[1], det = x1 * y2 - y1 * x2; if (Math.abs(det) < 0.35 * d(a, b) * d(c, e)) continue;
      var t = ((c[0] - a[0]) * y2 - (c[1] - a[1]) * x2) / det, X = [a[0] + x1 * t, a[1] + y1 * t]; if (d(X, b) > 1.6 * L || d(X, c) > 1.6 * L || t < 1) continue;
      if (X[1] > Math.max(a[1], b[1], c[1], e[1]) + 1e-4) continue;   /* ⚠ num ressalto de lados inclinados o cruzamento fica ACIMA da peça: o colar do anel engordava 0,7 mm no raio */
      tira[i] = X;
    }
    for (i = 0; i < n; i++) { if (tira[i]) o.push(tira[i]); else if (tira[(i - 1 + n) % n]) continue; else o.push(p[i]); }
    return o;
  }
  /* O PERFIL MEDIDO TRAZ RUÍDO, e ruído de 0,3 mm vira LINHA na peça: a emenda clara no fim da ponta do esgoto (o tubo tem 25,35 de raio e o corpo 25,00), o risco no meio da junção (um vale de
     1 mm onde o ramal atravessa a linha) e o fio no pé do degrau. A foto não tem nenhuma dessas linhas: a peça sai do molde lisa. Só o lado de FORA (s crescente) passa por aqui:
       1 ponto que não muda a forma (menos de 0,4 % do raio e de 0,12 mm fora da reta dos vizinhos) sai;
       2 vale raso e curto entre dois raios iguais (até 2,8 % do raio, mais largo que 4 mm para não pegar filete de rosca) é preenchido;
       3 degrau de até 2,6 % do raio entre dois trechos compridos vira rampa longa com a normal do cilindro: a medida dos dois lados fica, a linha some.
     ⚠ Degrau de bolsa, anel e chanfro são maiores que isso e ficam como estão. */
  function limpa(p) {
    var q = p.slice(), i, j, k, a, b, c, d;
    function fora(a, b) { return b[0] > a[0] - 1e-9; } function manso(a, b) { return b[0] - a[0] >= 0.004 && Math.abs(b[1] - a[1]) < 0.06 * (b[0] - a[0]); }
    for (i = 0; i + 2 < q.length; i++) for (j = Math.min(q.length - 1, i + 6); j > i + 1; j--) {
      a = q[i]; b = q[j]; if (!(b[0] - a[0] > 0.004) || b[0] - a[0] > 0.3 * a[1] || Math.abs(b[1] - a[1]) > 0.02 * a[1]) continue; var mn = 1e9, ok = true;
      for (k = i + 1; k < j; k++) { if (!fora(q[k - 1], q[k]) || q[k][1] > Math.min(a[1], b[1]) + 1e-9 || q[k].length > 2) ok = false; mn = Math.min(mn, q[k][1]); }
      if (!ok || !fora(q[j - 1], b) || a[1] - mn > 0.028 * a[1]) continue; q.splice(i + 1, j - i - 1); break;
    }
    var tirados = [];
    for (i = 1; i + 1 < q.length; i++) {
      a = q[i - 1]; b = q[i]; c = q[i + 1]; if (b.length > 2 || !fora(a, b) || !fora(b, c) || c[0] - a[0] < 1e-4) { tirados = []; continue; }
      var lx = c[0] - a[0], ly = c[1] - a[1], ll = Math.sqrt(lx * lx + ly * ly), lim = Math.min(0.004 * b[1], 1.2e-4);   /* ⚠ teto de 0,12 mm: só a fração do raio, no DN 150 ela comia a quina do ressalto do anel (85,25 → 84,96 mm) */ if (tirados.concat([b]).some(function (t) { return Math.abs((t[0] - a[0]) * ly - (t[1] - a[1]) * lx) / ll > lim; })) { tirados = []; continue; }
      tirados.push(b); q.splice(i, 1); i--;
    }
    for (i = 1; i + 2 < q.length; i++) {
      a = q[i - 1]; b = q[i]; c = q[i + 1]; d = q[i + 2]; var h = Math.abs(c[1] - b[1]); if (b.length > 2 || c.length > 2 || !fora(b, c) || c[0] - b[0] > 0.0012 || h < 1e-6 || h > 0.026 * b[1] || !manso(a, b) || !manso(c, d)) continue;
      var fim = i + 3 >= q.length || Math.abs(q[i + 3][0] - d[0]) < 0.003 || q[i + 3][0] < d[0], r = Math.min(20 * h, 0.45 * ((fim && b[0] - a[0] > d[0] - c[0]) ? b[0] - a[0] : d[0] - c[0]));
      if (fim && b[0] - a[0] > d[0] - c[0]) { b = [c[0] - r, a[1] + (b[1] - a[1]) * (c[0] - r - a[0]) / (b[0] - a[0]), 0, 1]; c = [c[0], c[1], 0, 1]; } else { c = [b[0] + r, c[1] + (d[1] - c[1]) * (b[0] + r - c[0]) / (d[0] - c[0]), 0, 1]; b = [b[0], b[1], 0, 1]; }
      q[i] = b; q[i + 1] = c;
    }
    return q;
  }
  /* perfil = [[s, r]…] em metros, no sentido do varrer (normal = (−dr, ds): o sólido fica à direita). fino = miniatura/folha; senão, o 3D da obra: um passo por canto, só na borda */
  function arredondar(perfil, fechado, fino) {
    var p = semChanfro(limpa(perfil), fechado), n = p.length, o = [], i, ini = Infinity, fim = -Infinity; if (n < 3) return perfil; p.forEach(function (q) { ini = Math.min(ini, q[0]); fim = Math.max(fim, q[0]); });
    for (i = 0; i < n; i++) {
      var b = p[i]; if (b.length > 2 || (!fechado && (i === 0 || i === n - 1))) { o.push(b); continue; }
      var a = p[(i - 1 + n) % n], c = p[(i + 1) % n], x1 = b[0] - a[0], y1 = b[1] - a[1], x2 = c[0] - b[0], y2 = c[1] - b[1], L1 = Math.sqrt(x1 * x1 + y1 * y1), L2 = Math.sqrt(x2 * x2 + y2 * y2);
      if (b[1] < 1e-6 || L1 < 7e-4 || L2 < 7e-4 || (L1 < 0.0022 && L2 < 0.0022)) { o.push(b); continue; }   /* no eixo, degrau miúdo ou filete de rosca: como está */
      x1 /= L1; y1 /= L1; x2 /= L2; y2 /= L2; var giro = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2), g = Math.abs(giro);
      if (g < 0.12 || g > 2.7) { o.push(b); continue; }
      if ((b[0] < ini + 1e-6 || b[0] > fim - 1e-6) && Math.abs(a[0] - b[0]) > 1e-6 && Math.abs(c[0] - b[0]) > 1e-6) { o.push(b); continue; }   /* o bico que é o próprio fim da peça: arredondar encurtaria */
      var raso = g < 0.62, conv = giro < 0, R = b[1] * (raso ? SUAVE : conv ? (x1 < -0.5 || x2 < -0.5 ? LABIO : CONVEXO) : CONCAVO), tg = Math.tan(g / 2), T = Math.min(R * tg, fino ? (conv && !raso ? PARTE_CONV : PARTE_CONC) * Math.min(L1, L2) : 0.42 * Math.min(L1, L2), fino ? ARCO_MAX : 0.00125); R = T / tg;
      if (!fino && (!conv || raso || T < 8e-4 || x1 < -0.5 || x2 < -0.5)) { o.push(b); continue; }   /* na obra só a quina de FORA: o lábio de dentro da boca some atrás do tubo e custava um quarto dos triângulos */
      var passos = fino ? Math.max(1, Math.ceil(g / 0.2)) : 1, n1 = [-y1, x1], s = giro < 0 ? -1 : 1, A = [b[0] - x1 * T, b[1] - y1 * T], C = [A[0] + s * n1[0] * R, A[1] + s * n1[1] * R], k;
      for (k = 0; k <= passos; k++) { var t = giro * k / passos, co = Math.cos(t), se = Math.sin(t), m = [n1[0] * co - n1[1] * se, n1[0] * se + n1[1] * co]; o.push([C[0] - s * m[0] * R, C[1] - s * m[1] * R, m[0], m[1]]); }
    }
    return o;
  }

  /* O LADO DE DENTRO DA BOLSA de junta elástica, da face para o fundo: a aba da boca, o alojamento do anel (o ressalto de fora menos a parede), o cilindro onde o tubo corre e o
     degrau do fundo — os quatro traços que o mapa quente acusava em toda foto de conexão de esgoto. ext = [[u, r]…] o contorno de FORA medido da face (u = 0) para o fundo, em mm.
     o = { prof (face → fundo da bolsa), rTubo, parede, furo, fino }. Devolve { pts: [[u, r]…] da face até o furo, aloj: { a, b, r } | null }, ou null quando a parede não dá.
     ⚠ prof, rTubo e a parede são os da ficha: nada aqui é medida nova, e a porta (onde o tubo encosta) é o mesmo prof de antes. */
  function bolsa(ext, o) {
    var rL = ext[0][1], rT = o.rTubo + 0.3, e = Math.max(1.4, o.parede || 0), prof = o.prof, rM = rL, i; if (!(prof > 4) || rT > rL - 0.6) return null;
    for (i = 0; i < ext.length && ext[i][0] <= prof * 0.72; i++) rM = Math.max(rM, ext[i][1]);
    var fim = o.furo < rT - 0.05 ? [[prof, rT], [prof, o.furo]] : [];   /* luva de correr: não tem batente, o furo segue direto */
    if (rM < rL + 1.2 || !o.fino) return { pts: [[0, rT]].concat(fim), aloj: null };
    var u1 = null, u2 = null, meio = (rM + rL) / 2; for (i = 1; i < ext.length; i++) { if (u1 == null && ext[i][1] >= meio) u1 = ext[i - 1][0]; if (u1 != null && ext[i][0] > u1 && ext[i - 1][1] >= rM - 0.3 && ext[i][1] < meio) { u2 = ext[i - 1][0]; break; } }
    if (u1 == null || u2 == null || u2 - u1 < 3 * e || u2 + 1 > prof) return { pts: [[0, rT]].concat(fim), aloj: null };
    var rA = Math.max(rT + 0.15, rL - e), rG = rM - e, a = Math.max(1.5, u1), b = u2 - e; if (rG < rA + 0.8 || b - a < 2) return { pts: [[0, rT]].concat(fim), aloj: null };
    return { pts: [[0, rA], [a, rA], [a + Math.min(1.2, (b - a) * 0.2), rG], [b, rG], [b + 0.5, rT]].concat(fim), aloj: { a: a + Math.min(1.2, (b - a) * 0.2), b: b, r: rG } };
  }

  /* O ENCONTRO DO RAMAL COM A LINHA: na peça injetada os dois cilindros se juntam por uma curva; na nossa malha um só entrava no outro e ficava a linha viva (o traço frio do mapa).
     Um anel de seção curva cobre o encontro: sai tangente ao ramal, chega tangente à linha. Tudo em metros. m = Malha (v, t, abrir, fechar); C = centro; a = eixo da linha, d = eixo do
     ramal (unitários); rL, rR = raios de fora; o = { T: tamanho do filete, atRamal: até onde o ramal é liso, atA, atB: até onde a linha é lisa nos dois sentidos, n: lados, passos }.
     o.bolsas = { rL, rR, de, atRamal, atA, atB }: no tê da água a bolsa do ramal encosta na bolsa da linha dos dois lados e só no meio aparece o corpo mais fino. Onde o encontro cai a mais de
     "de" do meio da linha valem os raios das bolsas; no meio, os do corpo. É o canto onde os três degraus se juntam na foto.
     o.nasce = onde a malha do ramal começa (escondida dentro da linha, para não atravessar o furo dela). ⚠ Com os dois corpos do mesmo raio o ramal aparece na frente até o EIXO da linha, e entre
     o cruzamento e o começo da malha dele ficava um rasgo: a pele desce do começo do ramal até o cruzamento.
     ⚠ É só pele por cima do encontro: nenhum raio, face ou porta muda. */
  /* o.arco = só o leque de ± arco radianos em volta do lado de dentro (o canto do joelho, onde uma bolsa encosta na outra): a tira é fechada nas duas pontas.
     o.desde = onde a parte lisa da bolsa começa: a pele chega sempre até ela, por cima do degrau; o.rFim = o raio nas pontas do leque (o do corpo), para a tira mergulhar no colo do joelho em vez
     de acabar num degrau. */
  function filete(m, C, a, d, rLc, rRc, o) {
    var rL = rLc, rR = rRc;
    var ca = a[0] * d[0] + a[1] * d[1] + a[2] * d[2], sa = Math.sqrt(Math.max(0, 1 - ca * ca)); if (sa < 0.2 || rR > rL * 1.02) return false;
    var e1 = [(a[0] - d[0] * ca) / sa, (a[1] - d[1] * ca) / sa, (a[2] - d[2] * ca) / sa], e2 = [d[1] * e1[2] - d[2] * e1[1], d[2] * e1[0] - d[0] * e1[2], d[0] * e1[1] - d[1] * e1[0]], N = o.n || 32, K = o.passos || 3, i, k, j, G = [], ok = false;
    function vec(x, y, z) { return [d[0] * x + e1[0] * y + e2[0] * z, d[1] * x + e1[1] * y + e2[1] * z, d[2] * x + e1[2] * y + e2[2] * z]; }
    function pto(l) { return l[0] * l[0] + l[1] * l[1] + l[2] * l[2]; } function un(l) { var q = Math.sqrt(pto(l)) || 1; return [l[0] / q, l[1] / q, l[2] / q]; } function esc(l, m0) { return l[0] * m0[0] + l[1] * m0[1] + l[2] * m0[2]; }
    for (i = 0; i <= N; i++) {
      var t = o.arco ? (2 * i / N - 1) * o.arco : i / N * 2 * Math.PI, co = Math.cos(t), se = Math.sin(t), rr = vec(0, co, se);
      /* onde a reta do ramal sai do cilindro da linha: |parte perpendicular a "a"| = rL */
      var q8 = o.bolsas, L8 = o; if (q8) { rL = q8.rL; rR = q8.rR; L8 = q8; } if (o.arco && o.rFim) { var hA = Math.min(1, Math.abs(t) / o.arco); hA = hA * hA * (3 - 2 * hA); rL = rLc - (rLc - o.rFim) * hA; rR = rRc - (rRc - o.rFim) * hA; } var u0, X0, s0, volta;
      for (volta = 0; volta < 2; volta++) {
        var pp = [rR * rr[0], rR * rr[1], rR * rr[2]], w = esc(pp, a), px = [pp[0] - a[0] * w, pp[1] - a[1] * w, pp[2] - a[2] * w], dx = [d[0] - a[0] * ca, d[1] - a[1] * ca, d[2] - a[2] * ca], A2 = pto(dx), B2 = esc(px, dx), C2 = pto(px) - rL * rL, disc = Math.max(0, B2 * B2 - A2 * C2);
        u0 = (-B2 + Math.sqrt(disc)) / A2; X0 = [pp[0] + d[0] * u0, pp[1] + d[1] * u0, pp[2] + d[2] * u0]; s0 = esc(X0, a);
        if (!q8 || volta || Math.abs(s0) >= q8.de) break; rL = rLc; rR = rRc; L8 = o;
      }
      var nL = un([X0[0] - a[0] * s0, X0[1] - a[1] * s0, X0[2] - a[2] * s0]), cg = esc(nL, rr), T = o.T * Math.min(1, Math.max(o.nasce ? 0.3 : 0, Math.sqrt(Math.max(0, 1 - cg * cg)) * 1.15)); if (o.arco) T = Math.max(T * Math.sqrt(Math.max(0, 1 - t * t / (o.arco * o.arco))), o.desde ? o.desde - u0 : 0);
      T = Math.max(6e-5, Math.min(T, L8.atRamal != null ? L8.atRamal - u0 : T)); if (T > 2e-4) ok = true;   /* ⚠ nunca zero: onde os dois cilindros se tangenciam o anel virava um fio e a casca encostava nela mesma */
      /* na linha: para longe do ramal, pela tangente, e de volta ao raio dela */
      var g = [rr[0] - nL[0] * cg, rr[1] - nL[1] * cg, rr[2] - nL[2] * cg]; g = pto(g) > 1e-12 ? un(g) : [0, 0, 0]; var ga = esc(g, a), lim = ga > 1e-6 ? (L8.atA != null ? (L8.atA - s0) / ga : T) : ga < -1e-6 ? (L8.atB != null ? (L8.atB + s0) / -ga : T) : T, TL = Math.max(3e-5, Math.min(T, lim));
      var X2 = [X0[0] + g[0] * TL, X0[1] + g[1] * TL, X0[2] + g[2] * TL], s2 = esc(X2, a), n2 = un([X2[0] - a[0] * s2, X2[1] - a[1] * s2, X2[2] - a[2] * s2]); X2 = [a[0] * s2 + n2[0] * rL, a[1] * s2 + n2[1] * rL, a[2] * s2 + n2[2] * rL];
      var X1 = [X0[0] + d[0] * T, X0[1] + d[1] * T, X0[2] + d[2] * T], L = [];
      if (o.nasce) { var uT = Math.max(u0 + T + 5e-5, o.nasce + 9e-4) - u0; L.push([[X0[0] + d[0] * uT, X0[1] + d[1] * uT, X0[2] + d[2] * uT], rr]); }
      for (k = 0; k <= K; k++) { var h = k / K, q0 = (1 - h) * (1 - h), q1 = 2 * h * (1 - h), q2 = h * h, X = [0, 1, 2].map(function (j0) { return X1[j0] * q0 + X0[j0] * q1 + X2[j0] * q2; }), tg = [0, 1, 2].map(function (j0) { return (X0[j0] - X1[j0]) * (1 - h) + (X2[j0] - X0[j0]) * h; }), nn, bl = [0, 1, 2].map(function (j0) { return rr[j0] * (1 - h) + n2[j0] * h; }), tt = pto(tg);
        nn = tt > 1e-14 ? un([0, 1, 2].map(function (j0) { return bl[j0] - tg[j0] * esc(bl, tg) / tt; })) : un(bl); L.push([X, nn]); }
      G.push([L, X0, un([rr[0] + n2[0], rr[1] + n2[1], rr[2] + n2[2]])]);
    }
    if (!ok) return false; if (o.nasce) K++; m.abrir();
    function poe(X, nn, f, luz) { var n0 = luz || nn; return m.v([C[0] + X[0] + nn[0] * f, C[1] + X[1] + nn[1] * f, C[2] + X[2] + nn[2] * f], f < 0 ? [-n0[0], -n0[1], -n0[2]] : n0); }
    var pele = { v: m.pos.length / 3, voltas: N + 1, linhas: K + 1, i: m.idx.length }; (m.pele = m.pele || []).push(pele);   /* a miniatura trata esta faixa à parte (realcar) */
    var V = G.map(function (g0) { return g0[0].map(function (x) { return poe(x[0], x[1], 2e-5); }); });
    /* o avesso fecha o anel pela quina do encontro, por dentro dos dois cilindros (pela corda ele ficaria na FRENTE da curva e a sombra de contato a dava como enterrada) */
    var W = G.map(function (g0) { return [poe(g0[0][K][0], g0[0][K][1], 2e-5, g0[2]), poe(g0[1], g0[2], -2e-4), poe(g0[0][0][0], g0[0][0][1], 2e-5, g0[2])]; });   /* as pontas no MESMO ponto da pele: 0,02 mm de folga já deixava o anel aberto */
    for (i = 0; i < N; i++) {
      for (k = 0; k < K; k++) { m.t(V[i][k], V[i][k + 1], V[i + 1][k + 1]); m.t(V[i][k], V[i + 1][k + 1], V[i + 1][k]); }
      for (k = 0; k < 2; k++) { m.t(W[i][k], W[i][k + 1], W[i + 1][k + 1]); m.t(W[i][k], W[i + 1][k + 1], W[i + 1][k]); }
    }
    if (o.arco) [0, N].forEach(function (i0) { var c = V[i0].concat([W[i0][1]]), j1; for (j1 = 1; j1 + 1 < c.length; j1++) if (i0) m.t(c[0], c[j1], c[j1 + 1]); else m.t(c[0], c[j1 + 1], c[j1]); });
    pele.v1 = m.pos.length / 3; pele.i1 = m.idx.length; m.fechar(); return true;
  }

  /* A NERVURA DE APERTO da peça injetada (adaptador, luva com rosca, união, cap): uma tira baixa deitada sobre o corpo, com a borda redonda; a ponta solta é um meio círculo. Acompanha a volta
     do corpo, e por isso a base fica rente em qualquer largura. C = centro da peça, d = eixo, rad = para onde a nervura aponta, tg = d × rad; medidas em mm:
     o = { u0, u1 (no eixo, a partir de C), r (raio do corpo), alt, larg, redondo0, redondo1, fino } */
  function nervura(m, C, d, rad, tg, o) {
    var MIL = 0.001, w = o.larg / 2, h = o.alt, nq = o.fino ? 8 : 3, L = [], i, k, n, a, base = m.pos.length / 3;
    function meia(uc, s, dir) { for (var q = 0; q <= nq; q++) { a = Math.PI * (q / nq - 0.5); L.push([uc + dir * w * Math.cos(a), dir * s * w * Math.sin(a), dir * Math.cos(a), dir * s * Math.sin(a)]); } }
    if (o.redondo1) meia(o.u1 - w, 1, 1); else L.push([o.u1, -w, 0, -1], [o.u1, w, 0, 1]);
    if (o.redondo0) meia(o.u0 + w, 1, -1); else L.push([o.u0, w, 0, 1], [o.u0, -w, 0, -1]);
    n = L.length;
    var f = Math.min(0.5 * w, 1.1 * h), niv = o.fino ? [[0.75 * f, -0.06 * h, 0.35], [0.22 * f, 0.22 * h, 0.72], [-0.2 * f, 0.78 * h, 0.66], [-f, h, 0]] : [[0.5 * f, -0.08 * h, 0.6], [-0.1 * f, 0.72 * h, 0.66], [-f, h, 0]];   /* [para fora do contorno, altura, quanto a normal olha para o lado] */
    function v(p, z) {
      var t = p[1] + p[3] * z[0], g = t / o.r, co = Math.cos(g), se = Math.sin(g), rr = (o.r + z[1]) * MIL, u = (p[0] + p[2] * z[0]) * MIL, up = Math.sqrt(1 - z[2] * z[2]), X = [], N = [], c;
      for (c = 0; c < 3; c++) { var er = rad[c] * co + tg[c] * se, et = tg[c] * co - rad[c] * se; X.push(C[c] + d[c] * u + er * rr); N.push(er * up + (d[c] * p[2] + et * p[3]) * z[2]); }
      return m.v(X, N);
    }
    m.abrir(); var ids = niv.map(function (z) { return L.map(function (p) { return v(p, z); }); });
    function tri(x, y, z) { m.t(x, y, z); }
    for (i = 0; i + 1 < ids.length; i++) for (k = 0; k < n; k++) { var k2 = (k + 1) % n; tri(ids[i][k], ids[i][k2], ids[i + 1][k2]); tri(ids[i][k], ids[i + 1][k2], ids[i + 1][k]); }
    var T = ids[ids.length - 1], B = ids[0]; for (k = 1; k + 1 < n; k++) { tri(T[0], T[k], T[k + 1]); tri(B[0], B[k + 1], B[k]); }   /* a de baixo mora dentro do corpo: só fecha o sólido */
    /* a volta do contorno tem de olhar para fora; se o par (rad, tg) vier trocado, desvira tudo de uma vez */
    var p0 = m.pos.slice(T[0] * 3, T[0] * 3 + 3), p1 = m.pos.slice(T[1] * 3, T[1] * 3 + 3), p2 = m.pos.slice(T[n >> 1] * 3, T[n >> 1] * 3 + 3), e1 = [p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]], e2 = [p2[0] - p0[0], p2[1] - p0[1], p2[2] - p0[2]];
    if ((e1[1] * e2[2] - e1[2] * e2[1]) * rad[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * rad[1] + (e1[0] * e2[1] - e1[1] * e2[0]) * rad[2] < 0) for (i = 0; i < m.idx.length; i += 3) if (m.idx[i] >= base) { k = m.idx[i + 1]; m.idx[i + 1] = m.idx[i + 2]; m.idx[i + 2] = k; }
    m.fechar();
  }

  /* O CORPO FUNDIDO (registro de latão, válvula): a peça sai do molde num bloco só — pescoço, torre e ventre se juntam por curvas largas, sem linha viva. Revolução encostada em revolução
     nunca dá isso (era o "cilindro com dois canos" que o mapa quente acusava). Aqui a forma é uma CONTA (distância até a superfície) e a malha sai dela.
     sdf(x, y, z) → mm até a superfície (negativo por dentro); cx = [x0, y0, z0, x1, y1, z1] em mm; passo = tamanho da malha; o.esconde(x, y, z) = ponto coberto por outra parte (não gasta
     triângulo). Devolve { pos, nrm, idx } em mm: um vértice por célula, puxado para cima da superfície, com a normal da própria conta (lisa mesmo com malha grossa). */
  function fundido(sdf, cx, passo, o) {
    var n = [0, 1, 2].map(function (i) { return Math.max(2, Math.ceil((cx[i + 3] - cx[i]) / passo) + 1); }), h = [0, 1, 2].map(function (i) { return (cx[i + 3] - cx[i]) / (n[i] - 1); }), nx = n[0], ny = n[1], nz = n[2], V = new Float32Array(nx * ny * nz), i, j, k, q, pos = [], nrm = [], idx = [], id = new Int32Array(nx * ny * nz).fill(-1), fora = o && o.esconde, esc = [];
    function I(i0, j0, k0) { return i0 + nx * (j0 + ny * k0); }
    for (k = 0; k < nz; k++) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) V[I(i, j, k)] = sdf(cx[0] + i * h[0], cx[1] + j * h[1], cx[2] + k * h[2]);
    function grad(p) { var e = passo * 0.08, g = [sdf(p[0] + e, p[1], p[2]) - sdf(p[0] - e, p[1], p[2]), sdf(p[0], p[1] + e, p[2]) - sdf(p[0], p[1] - e, p[2]), sdf(p[0], p[1], p[2] + e) - sdf(p[0], p[1], p[2] - e)], l = Math.sqrt(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]) || 1; return [g[0] / l, g[1] / l, g[2] / l]; }
    var ARE = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var c = [V[I(i, j, k)], V[I(i + 1, j, k)], V[I(i, j + 1, k)], V[I(i + 1, j + 1, k)], V[I(i, j, k + 1)], V[I(i + 1, j, k + 1)], V[I(i, j + 1, k + 1)], V[I(i + 1, j + 1, k + 1)]], s = [0, 0, 0], m = 0;
      for (q = 0; q < 12; q++) { var a = ARE[q][0], b = ARE[q][1]; if ((c[a] < 0) === (c[b] < 0)) continue; var t = c[a] / (c[a] - c[b]); s[0] += (a & 1) + ((b & 1) - (a & 1)) * t; s[1] += (a >> 1 & 1) + ((b >> 1 & 1) - (a >> 1 & 1)) * t; s[2] += (a >> 2) + ((b >> 2) - (a >> 2)) * t; m++; }
      if (!m) continue; var p = [cx[0] + (i + s[0] / m) * h[0], cx[1] + (j + s[1] / m) * h[1], cx[2] + (k + s[2] / m) * h[2]], g = grad(p);
      for (q = 0; q < 2; q++) { var d = sdf(p[0], p[1], p[2]); d = Math.max(-passo * 0.5, Math.min(passo * 0.5, d)); p = [p[0] - g[0] * d, p[1] - g[1] * d, p[2] - g[2] * d]; g = grad(p); }
      id[I(i, j, k)] = pos.length / 3; pos.push(p[0], p[1], p[2]); nrm.push(g[0], g[1], g[2]); esc.push(fora ? !!fora(p[0], p[1], p[2]) : false);
    }
    function quad(a, b, c0, d0, vira) { if (a < 0 || b < 0 || c0 < 0 || d0 < 0 || (esc[a] && esc[b] && esc[c0] && esc[d0])) return; if (vira) idx.push(a, c0, b, a, d0, c0); else idx.push(a, b, c0, a, c0, d0); }
    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      var v0 = V[I(i, j, k)] < 0; if (j && k && v0 !== (V[I(i + 1, j, k)] < 0)) quad(id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)], !v0);
      if (i && k && v0 !== (V[I(i, j + 1, k)] < 0)) quad(id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)], !v0);
      if (i && j && v0 !== (V[I(i, j, k + 1)] < 0)) quad(id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)], !v0);
    }
    /* só os vértices usados */
    var mapa = {}, P2 = [], N2 = []; idx = idx.map(function (v) { if (mapa[v] == null) { mapa[v] = P2.length / 3; P2.push(pos[v * 3], pos[v * 3 + 1], pos[v * 3 + 2]); N2.push(nrm[v * 3], nrm[v * 3 + 1], nrm[v * 3 + 2]); } return mapa[v]; });
    return { pos: P2, nrm: N2, idx: idx };
  }
  /* as formas do corpo fundido: união com curva de raio k, prisma de seção arredondada e cilindro com a quina tirada (distâncias em mm) */
  function junta(a, b, k) { var f = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - f * f * k / 4; }
  function caixaArr(x, y, z, a, b, c, r) { var u = Math.abs(x) - a + r, v = Math.abs(y) - b + r, w = Math.abs(z) - c + r, p = Math.max(u, 0), q = Math.max(v, 0), t = Math.max(w, 0); return Math.sqrt(p * p + q * q + t * t) + Math.min(Math.max(u, v, w), 0) - r; }
  function cilindro(ax, rad, L, R, r) { var u = rad - R + r, v = Math.abs(ax) - L + r, p = Math.max(u, 0), q = Math.max(v, 0); return Math.sqrt(p * p + q * q) + Math.min(Math.max(u, v), 0) - r; }

  /* A GRAVAÇÃO EM RELEVO da peça fundida (marca, bitola, seta): cada traço da letra é um cordão baixo que acompanha a superfície da CONTA da peça. Antes a marca era uma faixa de textura
     sobre um cilindro imaginário e, no corpo de faces planas, flutuava 5 mm na frente do metal. TRACO: letra numa caixa de 0,7 × 1 (u, v), linhas com pontos seguidos. */
  var TRACO = {
    A: [[[0, 0], [0.35, 1], [0.7, 0]], [[0.13, 0.36], [0.57, 0.36]]], B: [[[0, 0], [0, 1], [0.42, 1], [0.6, 0.87], [0.6, 0.65], [0.42, 0.53], [0, 0.53]], [[0.42, 0.53], [0.66, 0.4], [0.66, 0.13], [0.45, 0], [0, 0]]],
    C: [[[0.68, 0.82], [0.5, 1], [0.2, 1], [0, 0.78], [0, 0.22], [0.2, 0], [0.5, 0], [0.68, 0.18]]], D: [[[0, 0], [0, 1], [0.42, 1], [0.68, 0.75], [0.68, 0.25], [0.42, 0], [0, 0]]],
    I: [[[0.35, 0], [0.35, 1]]], L: [[[0, 1], [0, 0], [0.62, 0]]], O: [[[0.2, 0], [0, 0.22], [0, 0.78], [0.2, 1], [0.5, 1], [0.7, 0.78], [0.7, 0.22], [0.5, 0], [0.2, 0]]],
    R: [[[0, 0], [0, 1], [0.44, 1], [0.64, 0.87], [0.64, 0.62], [0.44, 0.49], [0, 0.49]], [[0.4, 0.49], [0.68, 0]]], Z: [[[0.02, 1], [0.68, 1], [0.02, 0], [0.68, 0]]],
    "1": [[[0.14, 0.76], [0.38, 1], [0.38, 0]]], "2": [[[0.04, 0.78], [0.2, 1], [0.5, 1], [0.66, 0.8], [0.62, 0.58], [0.04, 0], [0.68, 0]]], "3": [[[0.04, 0.96], [0.62, 0.96], [0.32, 0.58], [0.52, 0.56], [0.68, 0.38], [0.64, 0.12], [0.42, 0], [0.18, 0.02], [0.02, 0.16]]],
    "4": [[[0.5, 0], [0.5, 1], [0, 0.3], [0.7, 0.3]]]
  };
  /* linhas (mm, no plano da frente) de uma palavra centrada em (0, 0) com letra de altura h */
  function palavra(t, h) { var L = [], avanco = 0.98 * h, x = -(t.length * avanco - 0.28 * h) / 2; t.split("").forEach(function (c) { (TRACO[c] || []).forEach(function (l) { L.push(l.map(function (p) { return [x + p[0] * h, (p[1] - 0.5) * h]; })); }); x += avanco; }); return L; }
  /* a bitola como a fundição grava: inteiro na linha, fração em diagonal com a barra (3 em cima, 4 embaixo) */
  function bitola(t, h) {
    var m = /^(?:(\d+) ?)?(?:(\d)\/(\d))?$/.exec(t), L = [], f; if (!m) return L; f = !!m[2]; function some(l, du, dv) { l.forEach(function (s) { L.push(s.map(function (p) { return [p[0] + du, p[1] + dv]; })); }); }
    if (m[1]) some(palavra(m[1], h * (f ? 0.8 : 1)), f ? -h * 0.72 : 0, 0); var x = m[1] && f ? h * 0.24 : 0;
    if (f) { some(palavra(m[2], h * 0.62), x - h * 0.3, h * 0.3); some(palavra(m[3], h * 0.62), x + h * 0.34, -h * 0.28); L.push([[x - h * 0.34, -h * 0.34], [x + h * 0.36, h * 0.3]]); } return L;
  }
  /* linhas → malha. sdf = a conta da peça (mm); zMax = de onde o traço procura a superfície (para dentro, −z); o = { larg, alt (relevo), passo }. Devolve { pos, nrm, idx } em mm */
  function relevo(sdf, linhas, zMax, o) {
    var pos = [], nrm = [], idx = [], lg = o.larg / 2, al = o.alt, ps = o.passo || 1.6;
    function pele(u, v) { var z = zMax, i, d; for (i = 0; i < 60; i++) { d = sdf(u, v, z); if (d < 0.004) return z; z -= Math.max(0.01, d * 0.9); if (z < -zMax) return null; } return z; }
    function norma(u, v, z) { var e = 0.05, g = [sdf(u + e, v, z) - sdf(u - e, v, z), sdf(u, v + e, z) - sdf(u, v - e, z), sdf(u, v, z + e) - sdf(u, v, z - e)], l = Math.sqrt(g[0] * g[0] + g[1] * g[1] + g[2] * g[2]) || 1; return [g[0] / l, g[1] / l, g[2] / l]; }
    linhas.forEach(function (l) {
      var P = [], i, k, ant = null, ini = null; function acaba() { if (ant != null) { if (ant === ini) { pos.length -= 12; nrm.length -= 12; idx.length -= 6; } else idx.push(ant, ant + 2, ant + 1, ant, ant + 3, ant + 2); } ant = null; }
      for (i = 0; i < l.length; i++) { if (i) { var dx = l[i][0] - l[i - 1][0], dy = l[i][1] - l[i - 1][1], n = Math.max(1, Math.ceil(Math.sqrt(dx * dx + dy * dy) / ps)); for (k = 1; k < n; k++) P.push([l[i - 1][0] + dx * k / n, l[i - 1][1] + dy * k / n]); } P.push(l[i]); }
      for (i = 0; i < P.length; i++) {
        var a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], t = [b[0] - a[0], b[1] - a[1]], q = Math.sqrt(t[0] * t[0] + t[1] * t[1]) || 1, s = [-t[1] / q, t[0] / q], z = pele(P[i][0], P[i][1]); if (z == null) { acaba(); continue; }
        var N = norma(P[i][0], P[i][1], z), base = pos.length / 3, z1 = pele(P[i][0] - s[0] * lg, P[i][1] - s[1] * lg), z2 = pele(P[i][0] + s[0] * lg, P[i][1] + s[1] * lg); if (z1 == null || z2 == null) { acaba(); continue; }
        /* seção: pé, topo, topo, pé — o pé entra 0,1 mm no metal para não abrir fresta */
        [[-1, -0.1, z1], [-0.42, al, null], [0.42, al, null], [1, -0.1, z2]].forEach(function (c) { var zc = c[2] == null ? z : c[2], h = c[1], x = P[i][0] + s[0] * lg * c[0] + N[0] * h, y = P[i][1] + s[1] * lg * c[0] + N[1] * h, w = Math.abs(c[0]) > 0.9 ? 1.5 : 0.45, sg = c[0] < 0 ? -1 : 1, m = [N[0] + s[0] * sg * w, N[1] + s[1] * sg * w, N[2]], lm = Math.sqrt(m[0] * m[0] + m[1] * m[1] + m[2] * m[2]); pos.push(x, y, zc + N[2] * h); nrm.push(m[0] / lm, m[1] / lm, m[2] / lm); });
        /* ⚠ o cordão é um sólido fechado (fundo e as duas pontas): aberto, o registro deixava de ser malha estanque e o volume, o corte e o arquivo exportado saíam errados */
        if (ant != null) for (k = 0; k < 4; k++) idx.push(ant + k, base + k, base + (k + 1) % 4, ant + k, base + (k + 1) % 4, ant + (k + 1) % 4);
        else { idx.push(base, base + 1, base + 2, base, base + 2, base + 3); ini = base; }
        ant = base;
      }
      acaba();
    });
    return { pos: pos, nrm: nrm, idx: idx };
  }

  /* fração do céu que a parede de um cilindro de raio 1 vê pela boca, à profundidade x (fator de forma elemento de parede → disco da ponta) */
  function ve(x) { if (x <= 0) return 0.5; var q = Math.sqrt(x * x + 4); return (x * x + 2) / (2 * q) - x / 2; }
  /* só o lado de DENTRO das bocas (normal virada para o eixo): esc = 1 − 2 × o que ele vê da boca mais próxima; no batente, o que o disco do fundo vê. Vale para qualquer conexão que tenha portas.
     ⚠ Estar "virado para o eixo" não basta: o degrau da bolsa da OUTRA perna também olha para o eixo desta, e as costas da curva longa olham para os dois. Sem conferir a distância ao eixo a peça
     saía com meia volta de degrau preta e com um rasgo preto nas costas da curva (28/12/2026). Por isso: fora da bolsa o ponto tem de estar a até um raio de tubo do eixo, e na curva
     (R = raio do eixo, em metros) a profundidade corre pelo arco, com a distância medida ao eixo curvo. */
  function interior(partes, portas, P, R) {
    var X = P ? (P.length === 3 ? P : [Number(P.x) || 0, Number(P.y) || 0, Number(P.z) || 0]) : [0, 0, 0], qs = (portas || []).filter(function (q) { return q && q.dir && q.z > 0; }); if (!qs.length) return partes;
    var A = arcoDe(qs, R), T = A ? A.T : -0.002;
    qs = qs.map(function (q) { var rt = (Number(q.dn) || 0) / 2000; return { d: q.dir, z: q.z, zb: q.z - (Number(q.pb) || 0), rt: rt > 0 ? rt * 1.03 + 5e-4 : 1e9, rb: q.rBoca > 0 ? q.rBoca * 1.13e-3 : rt > 0 ? rt * 1.45 : 1e9 }; });
    /* ⚠ rb = até onde vai o rasgo do anel (o mais fundo, DN 50, tem 1,11 do lábio). Com 1,25 a face de FORA da bolsa da linha, do lado da virilha da junção, contava como dentro da boca do ramal e
       acendia num retângulo claro */
    partes.forEach(function (pt) {
      var ml = pt.malha; if (!ml || ml.esc || pt.decal || pt.papel === "marca" || pt.papel === "marcacao" || !ml.nrm) return;
      var n = ml.pos.length / 3, e = new Array(n), tem = false, i, j, pele = ml.pele || [], k;
      for (k = 0; k < pele.length; k++) for (i = pele[k].v; i < pele[k].v1; i++) e[i] = 0;   /* a pele do filete é sempre lado de fora: na virilha ela encosta no raio do ramal e acendia */
      for (i = 0; i < n; i++) {
        if (e[i] === 0) continue;
        var x = ml.pos[i * 3] - X[0], y = ml.pos[i * 3 + 1] - X[1], z = ml.pos[i * 3 + 2] - X[2], a = ml.nrm[i * 3], b = ml.nrm[i * 3 + 1], c = ml.nrm[i * 3 + 2], v = -1, w;
        for (j = 0; j < qs.length; j++) {
          var q = qs[j], d = q.d, t = x * d[0] + y * d[1] + z * d[2]; if (t < T) continue; var rx = x - t * d[0], ry = y - t * d[1], rz = z - t * d[2], r = Math.sqrt(rx * rx + ry * ry + rz * rz); if (r < 1e-5 || r > (t > q.zb ? q.rb : q.rt)) continue;
          if ((a * rx + b * ry + c * rz) / r <= -0.3) w = 2 * ve((q.z - t) / r);
          else if (t < q.z - 0.0015 && r <= q.rt && Math.abs(t - q.zb) < 0.0012 && a * d[0] + b * d[1] + c * d[2] > 0.6) { w = (q.z - t) / q.rt; w = 1 / (1 + w * w); }
          else continue;
          if (w > v) v = w;
        }
        if (v < 0 && A) { w = A.ve(x, y, z, a, b, c, qs); if (w > v) v = w; }
        if (v >= 0) { e[i] = Math.round((1 - v) * 1000) / 1000; tem = true; } else e[i] = 0;
      }
      if (tem) ml.esc = e;
    });
    return partes;
  }
  /* o trecho em ARCO entre duas bocas (joelho e curva): T = do vértice ao começo do arco, e o que a parede de dentro dele vê da boca mais próxima. null = peça sem curva */
  function arcoDe(qs, R) {
    if (qs.length !== 2 || !(R > 0)) return null; var a = qs[0].dir, b = qs[1].dir, co = a[0] * b[0] + a[1] * b[1] + a[2] * b[2], giro = Math.PI - Math.acos(Math.max(-1, Math.min(1, co))); if (giro < 0.05 || giro > 3) return null;
    var T = Math.min(R * Math.tan(giro / 2), qs[0].z * 0.98, qs[1].z * 0.98), r0 = T / Math.tan(giro / 2), s = [a[0] + b[0], a[1] + b[1], a[2] + b[2]], l = Math.sqrt(s[0] * s[0] + s[1] * s[1] + s[2] * s[2]), O = s.map(function (k) { return k / l * r0 / Math.cos(giro / 2); });
    function raioEm(d) { var u = [d[0] * T - O[0], d[1] * T - O[1], d[2] * T - O[2]]; return u.map(function (k) { return k / r0; }); }
    var u1 = raioEm(a), u2 = raioEm(b), N = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], ln = Math.sqrt(N[0] * N[0] + N[1] * N[1] + N[2] * N[2]); N = N.map(function (k) { return k / ln; });
    return { T: T, ve: function (x, y, z, na, nb, nc, q) {
      var px = x - O[0], py = y - O[1], pz = z - O[2], h = px * N[0] + py * N[1] + pz * N[2]; px -= h * N[0]; py -= h * N[1]; pz -= h * N[2]; var L = Math.sqrt(px * px + py * py + pz * pz); if (L < 1e-6) return -1; px /= L; py /= L; pz /= L;
      var fi = Math.acos(Math.max(-1, Math.min(1, px * u1[0] + py * u1[1] + pz * u1[2]))); if (fi + Math.acos(Math.max(-1, Math.min(1, px * u2[0] + py * u2[1] + pz * u2[2]))) > giro + 0.02) return -1;
      var rx = x - O[0] - px * r0, ry = y - O[1] - py * r0, rz = z - O[2] - pz * r0, r = Math.sqrt(rx * rx + ry * ry + rz * rz); if (r < 1e-5 || r > Math.max(q[0].rt, q[1].rt) || (na * rx + nb * ry + nc * rz) / r > -0.3) return -1;
      return Math.max(2 * ve((q[0].z - T + fi * r0) / r), 2 * ve((q[1].z - T + Math.max(0, giro - fi) * r0) / r));
    } };
  }

  /* A virilha e o degrau do lado de FORA não escurecem no estúdio como a conta do céu tapado diz: a luz vem de todo lado. Medido em 37 fotos de ficha (28/12/2026), ponto com 25 a 70 % do céu
     tapado perde de 1 a 14 % no PVC branco e de 14 a 30 % no marrom; a conta dava até 30 e 50 %, e a virilha da junção saía cinza. De 85 % em diante (fresta de verdade) a foto escurece e vale
     a conta. Dentro da boca nada muda. */
  function porFora(e, dentro) { return e.map(function (v, i) { if (v <= 0.25 || v >= 0.85 || (dentro && dentro[i] > 0)) return v; return v < 0.7 ? 0.25 + 0.35 * (v - 0.25) : 0.4075 + 2.95 * (v - 0.7); }); }
  /* a sombra de contato completa. [{ papel, malha, … }] → cópia com malha.esc (o que vier junto na parte continua) */
  function realcar(partes, o) {
    var PF = dep("HidPecaFoto", "./hidpecafoto.js"); if (!PF) return partes; var L = partes.filter(function (p) { return p.malha && p.malha.idx && p.malha.idx.length && !p.decal; });
    if (!L.length) return partes; var tam = 0, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9], i;
    L.forEach(function (p) { var q = p.malha.pos; for (i = 0; i < q.length; i++) { if (q[i] < mn[i % 3]) mn[i % 3] = q[i]; if (q[i] > mx[i % 3]) mx[i % 3] = q[i]; } }); tam = Math.max(mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]);
    /* a pele do filete recebe sombra mas não faz: ela mora 0,02 mm acima do ramal e da linha, e o começo do ramal, debaixo dela, contava como enterrado e desenhava uma linha escura na emenda */
    var refl = function (p) { return o && o.refl ? o.refl(p) : p.papel === "anel" ? 0.04 : 0.8; }, itens = L.map(function (p) { var g = p.malha.pele || [], f = p.malha.idx; if (g.length) f = f.filter(function (_, i) { return g.every(function (q) { return i < q.i || i >= q.i1; }); }); return { v: p.malha.pos, f: f, r: refl(p) }; }), peles = [];
    L.forEach(function (p, k) { (p.malha.pele || []).forEach(function (q) { peles.push({ k: k, q: q, j: itens.length }); itens.push({ v: p.malha.pos.slice(q.v * 3, q.v1 * 3), f: p.malha.idx.slice(q.i, q.i1).map(function (v) { return v - q.v; }), r: refl(p), tapa: false }); }); });
    var E = PF.oclusao(itens, { alcance: (o && o.alcance) || tam * 1.2, raios: (o && o.raios) || 64, rebote: itens.map(function (t) { return t.r; }) });
    E = E.map(function (e) { return Array.prototype.slice.call(e); }); peles.forEach(function (t) { for (i = t.q.v; i < t.q.v1; i++) E[t.k][i] = E[t.j][i - t.q.v]; });
    return partes.map(function (p) { var k = L.indexOf(p); if (k < 0) return p; var q = {}, m = {}, e = suaviza(p.malha, E[k]), e0 = p.malha.escFixa ? p.malha.esc : null; if (e0 && e0.length === e.length) e = e.map(function (v, j) { return Math.max(v, e0[j]); }); Object.keys(p).forEach(function (c) { q[c] = p[c]; }); Object.keys(p.malha).forEach(function (c) { m[c] = p.malha[c]; }); if (p.malha.esc && !p.malha.escFixa) m.dentro = p.malha.esc;   /* > 0 só no lado de dentro das bocas: a luz medida ali é outra (tools/escaner) */ if (o && o.plastico) e = porFora(e, m.dentro); m.esc = e; q.malha = m; q.esc = e; return q; });
  }
  /* vértice repetido (um por faixa do perfil) fica com a média dos irmãos de mesma normal; e uma volta de média com os vizinhos tira o chuvisco dos raios */
  function suaviza(ml, e) {
    var ch = {}, id = [], n = ml.pos.length / 3, i, j, k, t; for (i = 0; i < n; i++) { k = Math.round(ml.pos[i * 3] * 2e4) + "," + Math.round(ml.pos[i * 3 + 1] * 2e4) + "," + Math.round(ml.pos[i * 3 + 2] * 2e4) + "," + Math.round(ml.nrm[i * 3] * 6) + "," + Math.round(ml.nrm[i * 3 + 1] * 6) + "," + Math.round(ml.nrm[i * 3 + 2] * 6); if (ch[k] == null) ch[k] = i; id.push(ch[k]); }
    /* ⚠ o começo do ramal mora DENTRO da linha: o ponto está enterrado (sombra 1) e o triângulo comprido que sai dali levava a mancha até o meio do pescoço. Ponto enterrado não aparece em lugar
       nenhum: fica com a sombra do vizinho mais claro que aparece */
    var ent = [], qtd = 0; e = Array.prototype.slice.call(e); for (i = 0; i < n; i++) { ent.push(e[i] >= 0.995); if (ent[i]) qtd++; }
    for (t = 0; t < 4 && qtd && qtd < n; t++) {
      var se = new Float64Array(n), ce = new Float64Array(n); for (i = 0; i < ml.idx.length; i += 3) for (j = 0; j < 3; j++) for (k = 1; k < 3; k++) { var p0 = ml.idx[i + j], p1 = ml.idx[i + (j + k) % 3]; if (ent[p0] && !ent[p1]) { se[id[p0]] = ce[id[p0]] ? Math.min(se[id[p0]], e[p1]) : e[p1]; ce[id[p0]] = 1; } }
      for (i = 0; i < n; i++) if (ent[i] && ce[id[i]]) { e[i] = se[id[i]]; ent[i] = false; qtd--; }
    }
    /* a 1ª linha do filete cobre o começo do ramal, que é um polígono: um ponto sim, outro não, ela ficava debaixo da faceta e a pele saía listrada. Ela não pode ser mais escura que a 2ª */
    (ml.pele || []).forEach(function (q) {
      var m = q.voltas - 1; for (i = 0; i <= m; i++) { k = q.v + i * q.linhas; e[k] = Math.min(e[k], e[k + 1]); var w = q.v + q.voltas * q.linhas + i * 3; e[w] = e[k + q.linhas - 1]; e[w + 1] = e[w + 2] = e[k]; }   /* o avesso (3 pontos por volta) não aparece: com a sombra dele a média dos irmãos escurecia a pele */
    });
    for (t = 0; t < 2; t++) {
      var s = new Float64Array(n), c = new Float64Array(n); for (i = 0; i < n; i++) { s[id[i]] += e[i] * 2; c[id[i]] += 2; }
      for (i = 0; i < ml.idx.length; i += 3) for (j = 0; j < 3; j++) { var a = ml.idx[i + j], b = ml.idx[i + (j + 1) % 3]; if (Math.abs(e[a] - e[b]) < 0.25) { s[id[a]] += e[b]; c[id[a]]++; s[id[b]] += e[a]; c[id[b]]++; } }
      e = e.map(function (v, i) { return Math.round(s[id[i]] / c[id[i]] * 1000) / 1000; });
    }
    return e;
  }
  /* luz que chega no ponto tapado: o que ele vê do céu mais o que as paredes da própria peça devolvem (série geométrica dos rebotes). cor = refletância 0–1 */
  function rebote(esc, cor) { var a = 1 - Math.max(0, Math.min(1, esc)); return a / (1 - Math.max(0, Math.min(0.97, cor)) * (1 - a)); }

  var HidPecaMotor = { VERSAO: 1, CONVEXO: CONVEXO, CONCAVO: CONCAVO, SUAVE: SUAVE, limpa: limpa, arredondar: arredondar, semChanfro: semChanfro, ve: ve, interior: interior, bolsa: bolsa, filete: filete, nervura: nervura, fundido: fundido, junta: junta, caixaArr: caixaArr, cilindro: cilindro, palavra: palavra, bitola: bitola, relevo: relevo, realcar: realcar, rebote: rebote };
  /* hid:geometria-fim */
  global.HidPecaMotor = HidPecaMotor;
  if (typeof module !== "undefined" && module.exports) module.exports = HidPecaMotor;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
