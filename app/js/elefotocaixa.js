/* =====================================================================
 * elefotocaixa.js (EleFotoCaixa) — AS CAIXAS DE LUZ DE EMBUTIR COMO NO CATÁLOGO (motor puro, Node-testável, sem three.js).
 *
 * Pedido do Rogério (28/12/2026): as peças elétricas no mesmo padrão das caixas de esgoto do catálogo, porque a prancha mostra o detalhe real delas.
 * A 4×2, a 4×4 e a octogonal eram bandejas lisas com discos escuros colados. No produto a medalha de cada entrada é CORTADA na parede (a foto mostra a luz passando
 * pelos dois rasgos), a boca tem a cinta onde outra caixa se solda e a orelha do parafuso é um triângulo com dois alívios. Mesmo núcleo das outras peças (js/hidpecafoto.js).
 *
 * ⚠ ORIGEM DAS MEDIDAS (nenhum arquivo do fabricante é lido ou embutido; a malha é nossa)
 *   modelo 0, PVC amarelo       ficha Tigre "Tigreflex", JULHO/2025, p. 2 (entradas de cada face: 1/2, 3/4 e 1″), p. 3 (4×2 e 4×4: A, B, C, F, F1; 3×3) e p. 4 (octogonal de fundo
 *                               móvel). Lido no desenho em escala: cinta da boca de 9,3 mm, orelha de 17,7 mm de base, posição das medalhas do fundo e das laterais.
 *   modelo 1, PVC preto         ficha Amanco Wavin "Eletroduto Soldável e Roscável", p. 13, código 11557 (4×4 para eletroduto rígido): A a E, 45 e 84 mm entre parafusos, corpo em
 *                               cunha, medalhas de 21, 26 e 33 mm (medidas no desenho; a tabela conta 10 entradas de 20 e 6 de 25 mm).
 *   modelo 2, aço estampado     foto e furação da Steel Multi-Box (caixas de aço galvanizado: medalha dupla de 1 1/8″ e 7/8″). O site não publica largura, altura nem chapa por modelo:
 *                               as medidas são as da família, usuais, a conferir.
 *   ⚠ A altura das medalhas LATERAIS é a da boca do eletroduto na família (meio da profundidade; 55 % na octogonal): no desenho da ficha elas ficam 4 a 8 mm mais perto do fundo. A boca
 *     não anda porque há projeto salvo com eletroduto ligado nela; se a medalha andasse sozinha, o tubo entraria pela parede inteira.
 *
 * SISTEMA: mm. x para a direita, y para cima (0 = centro da caixa), z = 0 na boca e −D no fundo. A octogonal nasce assim e vira para a laje (boca para baixo) no fim.
 *   o.nivel: 0 = perto (e folha), com o rasgo passando · 1 = médio, rasgo desenhado · 2 = longe
 * ===================================================================== */
(function (global) {
  "use strict";
  var PI = Math.PI, TAU = PI * 2;
  function F() { if (global.HidPecaFoto) return global.HidPecaFoto; if (typeof require === "function") { try { return require("./hidpecafoto.js"); } catch (e) { return null; } } return null; }
  function DI() { if (global.EleFotoDin) return global.EleFotoDin; if (typeof require === "function") { try { return require("./elefotodin.js"); } catch (e) { return null; } } return null; }

  /* ------------------------------------------------------------------ CONTORNOS (anti-horários em x, y) */
  function redondo(w, h, d, r, k) {   /* retângulo recuado d, canto de raio r em k trechos: 4·(k+1) pontos, e o lado i vai do último ponto do canto i ao primeiro do seguinte */
    var o = [], a = w / 2 - d, b = h / 2 - d; r = Math.max(0.05, Math.min(r, a - 0.1, b - 0.1));
    [[1, -1, -PI / 2], [1, 1, 0], [-1, 1, PI / 2], [-1, -1, PI]].forEach(function (c) { for (var i = 0; i <= k; i++) { var t = c[2] + PI / 2 * i / k; o.push([c[0] * (a - r) + r * Math.cos(t), c[1] * (b - r) + r * Math.sin(t)]); } });
    return o;
  }
  function octo(face) { var o = [], R = face / 2 / Math.cos(PI / 8), i; for (i = 0; i < 8; i++) { var a = PI / 8 + TAU * i / 8 - PI / 4; o.push([R * Math.cos(a), R * Math.sin(a)]); } return o; }   /* faces voltadas para ±x, ±y e as diagonais; o lado 0 é o de +x */
  function circ(r, n, x, y) { var o = [], i; for (i = 0; i < n; i++) o.push([(x || 0) + r * Math.cos(TAU * i / n), (y || 0) + r * Math.sin(TAU * i / n)]); return o; }

  /* o rasgo da medalha: dois arcos, com o dentinho em cada ponta, separados pelas pontes que se quebram com o dedo. R = raio do rasgo, w = largura, a0 = onde fica a ponte */
  function rasgos(R, w, a0, n) {
    var g = 1.35 / R, dn = 0.8 / R, dente = 1.2, out = [], s;
    for (s = 0; s < 2; s++) {
      var a = a0 + PI * s + g, b = a0 + PI * (s + 1) - g, p = [], i; function em(r, t) { p.push([r * Math.cos(t), r * Math.sin(t)]); }
      em(R - w / 2, a); em(R + w / 2 + dente, a); em(R + w / 2 + dente, a + dn);
      for (i = 0; i <= n; i++) em(R + w / 2, a + dn + (b - a - 2 * dn) * i / n);
      em(R + w / 2 + dente, b - dn); em(R + w / 2 + dente, b); em(R - w / 2, b);
      for (i = 1; i < n; i++) em(R - w / 2, b - (b - a) * i / n);
      out.push(p);
    }
    return out;
  }

  /* ------------------------------------------------------------------ PEDAÇOS DE MALHA */
  function em(m, L, z, luz) { return F().anel(m, L.map(function (p) { return [p[0], p[1], z, luz || 0]; })); }
  /* face plana no plano z com furos; frente = olhando para +z */
  function regiao(m, A, furos, frente) {
    var H = F(), pts = [], id = [], fo = [], fs = [], i; function poe(R, L) { for (i = 0; i < R.n; i++) { L.push(id.length); id.push(R.i + i); var v = m.v[R.i + i]; pts.push([v[0], v[1]]); } }
    poe(A, fo); furos.forEach(function (R) { var l = []; poe(R, l); fs.push(l); });
    H.chapa.triangular(pts, fo, fs).forEach(function (t) { if (frente) H.tri(m, id[t[0]], id[t[1]], id[t[2]]); else H.tri(m, id[t[0]], id[t[2]], id[t[1]]); });
  }
  /* a parede entre dois anéis de mesma contagem; dentro = olhando para o miolo. `pula` = lados que outra rotina fecha (os planos com medalha) */
  function parede(m, A, B, dentro, pula) {   /* A atrás (z menor), B na frente */
    var H = F(), n = A.n, i; for (i = 0; i < n; i++) { if (pula && pula(i)) continue; var j = (i + 1) % n; if (dentro) { H.tri(m, A.i + j, A.i + i, B.i + i); H.tri(m, A.i + j, B.i + i, B.i + j); } else { H.tri(m, A.i + i, A.i + j, B.i + j); H.tri(m, A.i + i, B.i + j, B.i + i); } }
  }
  /* um lado plano furado: P(u, z) → ponto na face; quad = [[u, z] × 4] no contorno (os mesmos pontos dos anéis vizinhos), furos em (u, z) */
  function ladoFurado(m, quad, furos, P, dentro) {
    var H = F(), pts = [], id = [], fo = [], fs = []; function pt(q, L) { var v = P(q[0], q[1]); m.v.push([v[0], v[1], v[2], 0]); id.push(m.v.length - 1); pts.push(q); L.push(id.length - 1); }
    quad.forEach(function (q) { pt(q, fo); }); furos.forEach(function (f) { var l = []; f.forEach(function (q) { pt(q, l); }); fs.push(l); });
    H.chapa.triangular(pts, fo, fs).forEach(function (t) { if (dentro) H.tri(m, id[t[0]], id[t[2]], id[t[1]]); else H.tri(m, id[t[0]], id[t[1]], id[t[2]]); });
    return fs.map(function (l) { return l.map(function (k) { return id[k]; }); });
  }
  /* a parede do rasgo leva vértices só dela, mais escuros: na foto o corte aparece como um traço escuro mesmo quando não se vê através dele */
  function escura(m, l) { return l.map(function (k) { var v = m.v[k]; m.v.push([v[0], v[1], v[2], -0.45]); return m.v.length - 1; }); }
  function lista(R) { var r = [], i; for (i = 0; i < R.n; i++) r.push(R.i + i); return r; }
  function bordaFuro(m, a, b) { a = escura(m, a); b = escura(m, b); var H = F(), n = a.length, i; for (i = 0; i < n; i++) { var j = (i + 1) % n; H.tri(m, a[j], a[i], b[i]); H.tri(m, a[j], b[i], b[j]); } }
  /* risco chapado sobre a face (fora da sombra de contato): arco da medalha no detalhe médio e as fendas de recorte */
  function risco(m, P, x0, x1, y0, y1, luz) { var i = m.v.length; [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].forEach(function (q) { var v = P(q[0], q[1]); m.v.push([v[0], v[1], v[2], luz]); }); F().tri(m, i, i + 1, i + 2); F().tri(m, i, i + 2, i + 3); }
  function arcoRisco(m, P, R, w, a0, n, luz, vao) { for (var s = 0; s < 2; s++) for (var i = 0; i < n; i++) { var g = vao == null ? 0.14 : vao, a = a0 + PI * s + g + (PI - 2 * g) * i / n, b = a0 + PI * s + g + (PI - 2 * g) * (i + 1) / n, k = m.v.length; [[R - w, a], [R + w, a], [R + w, b], [R - w, b]].forEach(function (q) { var v = P(q[0] * Math.cos(q[1]), q[0] * Math.sin(q[1])); m.v.push([v[0], v[1], v[2], luz]); }); F().tri(m, k, k + 1, k + 2); F().tri(m, k, k + 2, k + 3); } }

  /* sólido de contorno C puxado de z0 a z1 (z1 = frente), com furos cegos [{ p, fundo }]; C0 = contorno do fundo (outra forma, mesma contagem) */
  function bloco(m, C, z0, z1, furos, C0) {
    var H = F(); H.abrir(m); var a = em(m, C0 || C, z0), b = em(m, C, z1), fr = []; parede(m, a, b, false); regiao(m, a, [], false);
    (furos || []).forEach(function (f) { var x = em(m, f.p, z1), y = em(m, f.p, f.fundo); parede(m, y, x, true); regiao(m, y, [], true); fr.push(x); });
    regiao(m, b, fr, true); H.fechar(m);
  }

  /* ------------------------------------------------------------------ A CASCA: paredes por fora e por dentro com as medalhas cortadas
   * o = { fora: [{ z, c }…], dentro: [{ z, c }…] (de trás para a frente; mesma contagem em cada lista), faixaF, faixaD (índice do nível onde começa o plano das medalhas),
   *       lados: { índice do ponto: [furos {u, z, R, a}] }, fundo: [furos {x, y, R, a}] ou null (tubo aberto), nv, w } */
  function casca(m, o, risca) {
    var nv = o.nv, A = o.fora.map(function (q) { return em(m, q.c, q.z); }), B = o.dentro.map(function (q) { return em(m, q.c, q.z); }), i, L = o.lados || {}, corta = nv === 0, seg = 9;
    function furosDe(l) { var r = []; l.forEach(function (f) { rasgos(f.R, o.w, f.a || 0, seg).forEach(function (p) { r.push(p.map(function (q) { return [f.u + q[0], f.z + q[1]]; })); }); }); return r; }
    function pula(i) { return corta && !!L[i]; }
    for (i = 1; i < A.length; i++) parede(m, A[i - 1], A[i], false, i - 1 === o.faixaF ? pula : null);
    for (i = 1; i < B.length; i++) parede(m, B[i - 1], B[i], true, i - 1 === o.faixaD ? pula : null);
    /* a face do lado k: o ponto (u, z) anda no trapézio entre os dois níveis; u = 0 no meio do lado. A face é plana, então o círculo continua círculo */
    function face(lista, f, k) {
      var a = lista[f], b = lista[f + 1], n = a.c.length, p = a.c[k], q = a.c[(k + 1) % n], r = b.c[k], s = b.c[(k + 1) % n], wa = Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])), wb = Math.sqrt((s[0] - r[0]) * (s[0] - r[0]) + (s[1] - r[1]) * (s[1] - r[1])), ex = (q[0] - p[0]) / wa, ey = (q[1] - p[1]) / wa;
      function P(u, z) { var t = (z - a.z) / (b.z - a.z); return [(p[0] + q[0]) / 2 * (1 - t) + (r[0] + s[0]) / 2 * t + ex * u, (p[1] + q[1]) / 2 * (1 - t) + (r[1] + s[1]) / 2 * t + ey * u, z]; }
      return { P: P, quad: [[-wa / 2, a.z], [wa / 2, a.z], [wb / 2, b.z], [-wb / 2, b.z]], nx: ey, ny: -ex };
    }
    Object.keys(L).forEach(function (k) {
      k = +k; var e = face(o.fora, o.faixaF, k), d = face(o.dentro, o.faixaD, k);
      if (corta) { var fu = furosDe(L[k]), x = ladoFurado(m, e.quad, fu, e.P, false), y = ladoFurado(m, d.quad, fu, d.P, true); x.forEach(function (l, j) { bordaFuro(m, y[j], l); }); }
      if (risca) {
        var fo = function (u, z) { var v = e.P(u, z); return [v[0] + e.nx * 0.05, v[1] + e.ny * 0.05, v[2]]; }, de = function (u, z) { var v = d.P(-u, z); return [v[0] - d.nx * 0.05, v[1] - d.ny * 0.05, v[2]]; };
        L[k].forEach(function (f) { risca(fo, f.u, f.z, f, true); risca(de, -f.u, f.z, f, false); }); if (o.risca) o.risca(k, fo, de);
      }
    });
    /* o fundo */
    var fo0 = [], fd0 = [], a0 = A[0], b0 = B[0];
    if (o.fundo) {
      if (corta) o.fundo.forEach(function (f) { rasgos(f.R, o.w, f.a || 0, seg).forEach(function (p) { var q = p.map(function (z) { return [f.x + z[0], f.y + z[1]]; }), x = em(m, q, o.fora[0].z), y = em(m, q, o.dentro[0].z); bordaFuro(m, lista(x), lista(y)); fo0.push(x); fd0.push(y); }); });
      regiao(m, a0, fo0, false); regiao(m, b0, fd0, true);
      if (risca) o.fundo.forEach(function (f) { risca(function (x, y) { return [-x, y, o.fora[0].z - 0.05]; }, -f.x, f.y, f, true); risca(function (x, y) { return [x, y, o.dentro[0].z + 0.05]; }, f.x, f.y, f, false); });
    } else coroa(m, a0, b0, false);   /* tubo: a borda de trás liga fora e dentro (mesma contagem) */
    return { fora: A, dentro: B };
  }
  /* a boca: a face da frente entre o contorno de fora e o de dentro */
  function boca(m, r) { coroa(m, r.fora[r.fora.length - 1], r.dentro[r.dentro.length - 1], true); }
  function coroa(m, a, b, frente) { var H = F(), i; for (i = 0; i < a.n; i++) { var j = (i + 1) % a.n; if (frente) { H.tri(m, a.i + i, a.i + j, b.i + j); H.tri(m, a.i + i, b.i + j, b.i + i); } else { H.tri(m, a.i + i, b.i + j, a.i + j); H.tri(m, a.i + i, b.i + i, b.i + j); } } }

  /* ------------------------------------------------------------------ A ORELHA DO PARAFUSO: triângulo de ponta redonda pendurado na borda, com os alívios e o furo cego
   * (x, y) = centro do furo, giro = para onde aponta a parede (rad; +y = PI/2), yw = distância do furo à parede, b = meia base, r = raio da ponta, tipo 0 = dois alívios, 1 = um retangular */
  function orelha(m, x, y, giro, yw, b, r, prof, tipo, nv, z1) {
    var c = Math.cos(giro - PI / 2), s = Math.sin(giro - PI / 2), n = nv === 0 ? 6 : 2, i, C = [], C0 = [], fu = [], z = z1 == null ? -0.8 : z1; function gira(p) { return [x + p[0] * c - p[1] * s, y + p[0] * s + p[1] * c]; }
    C.push([b, yw], [-b, yw]); var in0 = Math.min(0.9, (b - r) / yw), ai = PI - in0 * 0.9, af = TAU + in0 * 0.9; for (i = 0; i <= n; i++) { var t = ai + (af - ai) * i / n; C.push([r * Math.cos(t), r * Math.sin(t)]); }
    C0 = C.map(function (p, k) { return k < 2 ? p : [p[0] * 1.15, p[1] + (yw - p[1]) * 0.55]; });   /* por baixo a orelha volta para a parede em rampa: nada fica pendurado em balanço */
    if (nv === 0) {
      fu.push({ p: circ(1.5, 8), fundo: z - prof * 0.8 });
      function xb(v) { var px = r * Math.cos(af), py = r * Math.sin(af); return px + (b - px) * (v - py) / (yw - py); }   /* na borda de verdade: com o raio inteiro o alívio saía do triângulo */
      if (tipo === 1) fu.push({ p: [[-2.1, 3.1], [2.1, 3.1], [2.1, yw - 1.2], [-2.1, yw - 1.2]], fundo: z - prof * 0.6 });
      else if (yw > 6) [1, -1].forEach(function (l) { var v0 = 2.6, v1 = yw - 1.5, p = [[0.75, v0 + 0.3], [xb(v0) - 1.3, v0], [xb(v1) - 1.5, v1], [0.75, v1]]; if (l < 0) p = p.map(function (q) { return [-q[0], q[1]]; }).reverse(); fu.push({ p: p, fundo: z - prof * 0.6 }); });
    }
    bloco(m, C.map(gira), z - prof, z, fu.map(function (f) { return { p: f.p.map(gira), fundo: f.fundo }; }), C0.map(gira));
  }

  /* ------------------------------------------------------------------ 4×2 e 4×4 */
  function novas() { var G = {}, H = F(); ["corpo", "risco", "marca"].forEach(function (k) { G[k] = H.Bruta(); G[k].luz = true; }); return G; }
  var RASGO = 1;   /* largura do corte (mm), lida na foto: 1/27 do diâmetro da medalha de 3/4 */
  var MED = { P: 10.5, M: 13, G: 16.5 };   /* raio da medalha de 1/2, 3/4 e 1″: o eletroduto de 20, 25 e 32 mm mais 1 mm de folga */
  function semPar(lista, u, v) {   /* tira a medalha que não cabe na medida pedida (projeto com a caixa trocada à mão) */
    return lista.filter(function (f) { return Math.abs(f.u != null ? f.u : f.x) + f.R + 1.4 < u && Math.abs(f.u != null ? 0 : f.y) + f.R + 1.4 < v; });
  }
  /* P: mod, W, H, D, t (m), fv, fh (m, entre os furos das orelhas) */
  function caixaLuz(P, nivel) {
    var mod = Math.round(P.mod || 0), W = P.W * 1000, H = P.H * 1000, D = P.D * 1000, t = P.t * 1000, fv = P.fv * 1000, fh = (P.fh || 0) * 1000, nv = nivel || 0, G = novas(), k = nv === 0 ? 3 : 1, m = G.corpo;
    if (!(W > 35 && H > 35 && D > 25 && t > 0.5 && t < 8)) throw new Error("medida fora do esperado (" + [W, H, D].join(" × ") + ", parede " + t + " mm)");
    var quad = W > 85, zm = -D / 2, fora, dentro, fF, fD, cor = -0.42, lados = {}, fundo, bc, casq, R = F();
    function n(z, d, r) { return { z: z, c: redondo(W, H, d, r, k) }; }
    if (mod === 2) {   /* chapa: canto de fora do fundo bem redondo, boca reta */
      var re = Math.min(5, D * 0.12); fora = nv === 2 ? [n(-D, 0, 4), n(0, 0, 4)] : [n(-D, re, 3), n(-D + re * 0.3, re * 0.3, 5.5), n(-D + re, 0, 6.5), n(0, 0, 6.5)];
      dentro = nv === 2 ? [n(-D + t, t, 3), n(0, t, 3)] : [n(-D + t, re, 2.5), n(-D + re, t, 5.5), n(0, t, 5.5)]; fF = fora.length - 2; fD = dentro.length - 2; bc = [1.2, 0.7];
    } else if (mod === 1) {   /* PVC preto: corpo em cunha até a aba, 4 mm de borda na frente dela */
      fora = nv === 2 ? [n(-D, 4.4, 2), n(0, 1.4, 2)] : [n(-D, 5.6, 1.4), n(-D + 1.4, 4.4, 2.4), n(-7, 2.5, 3), n(-7, 0, 3), n(-4.2, 0, 3), n(-4.2, 1.5, 3), n(0, 1.4, 3)];
      dentro = nv === 2 ? [n(-D + t, 4.4 + t, 2), n(0, 1.4 + t, 2)] : [n(-D + t, 4.4 + t, 1.6), n(-7, 2.6 + t, 2.4), n(0, 1.4 + t, 2.4)]; fF = nv === 2 ? 0 : 1; fD = 0;
    } else {   /* PVC amarelo: degrau de empilhar atrás, corpo, aba e cinta da boca */
      fora = nv === 2 ? [n(-D, 3, 4), n(0, 1, 4)] : [n(-D, 5.4, 2.5), n(-D + 0.8, 3.9, 4), n(-D + 2.4, 3.3, 4.5), n(-D + 3.4, 3.3, 4.5), n(-D + 3.4, 2.1, 5), n(-9.3, 2.1, 5), n(-9.3, 0, 5.5), n(-7.3, 0, 5.5), n(-7.3, 1, 5), n(0, 1, 5)];
      dentro = nv === 2 ? [n(-D + t, 3 + t, 3), n(0, 1 + t, 3)] : [n(-D + t, 3.3 + t, 3), n(-D + 5.2, 3.3 + t, 3), n(-D + 5.2, 2.1 + t, 3.4), n(-9.3, 2.1 + t, 3.4), n(-7.3, 1 + t, 3.8), n(0, 1 + t, 3.8)]; fF = nv === 2 ? 0 : 4; fD = nv === 2 ? 0 : 2;
    }
    /* as medalhas de cada face, na ordem da ficha */
    var zMin = Math.max(fora[fF].z, dentro[fD].z), zMax = fora[fF + 1].z, folga = Math.min(zm - zMin, zMax - zm) - 0.9;
    function lat(lista) { return semPar(lista, 1e9, 1e9).filter(function (f) { return f.R + 0.3 < folga; }); }
    var lv, lh; if (mod === 2) { lv = [[-0.216 * H, 14.3], [0.216 * H, 14.3]]; lh = quad ? [[-0.216 * W, 14.3], [0.216 * W, 14.3]] : [[0, 14.3]]; }
    else if (mod === 1) { lv = [[-39.5, MED.P], [0, MED.M], [39.5, MED.P]]; lh = quad ? lv : [[0, MED.M]]; }
    else { lv = [[-32, MED.M], [0, MED.P], [32, MED.M]]; lh = quad ? lv : [[-14.7, MED.P], [12.5, MED.M]]; }
    var ang = mod === 1 ? 1.1 : mod === 2 ? 0.4 : 0;
    function faz(L, meio, sinal) { return lat(L.map(function (q) { return { u: q[0] * (sinal || 1), z: zm, R: q[1], a: ang }; }).filter(function (f) { return Math.abs(f.u) + f.R + 1.6 < meio; })); }
    var kk = k + 1; lados[k] = faz(lv, H / 2 - 7); lados[k + kk] = faz(lh, W / 2 - 7, -1); lados[k + 2 * kk] = faz(lv, H / 2 - 7, -1); lados[k + 3 * kk] = faz(lh, W / 2 - 7);   /* lado direito, de cima, esquerdo e de baixo */
    Object.keys(lados).forEach(function (q) { if (!lados[q].length) delete lados[q]; });
    if (mod === 2) fundo = quad ? [[-0.23 * W, 0.23 * H], [0.23 * W, 0.23 * H], [-0.23 * W, -0.23 * H], [0.23 * W, -0.23 * H]].map(function (p) { return { x: p[0], y: p[1], R: 14.3, a: 0.4 }; }) : [{ x: 0, y: 0.235 * H, R: 14.3, a: 0.4 }, { x: 0, y: -0.235 * H, R: 14.3, a: 0.4 }];
    else if (mod === 1) fundo = quad ? [{ x: -31.7, y: 22.3, R: MED.M, a: 1.9 }, { x: 28.4, y: 17.8, R: MED.G, a: 1.1 }, { x: 0, y: 0, R: MED.P, a: PI / 2 }, { x: -29, y: -17.3, R: MED.G, a: 1.1 }, { x: 30.9, y: -21.4, R: MED.M, a: 1.9 }] : [{ x: 0, y: 0, R: MED.M, a: 1.1 }];
    else fundo = quad ? [{ x: -26, y: 24.7, R: MED.M }, { x: 26, y: 24.7, R: MED.G }, { x: 0, y: 0, R: MED.M }, { x: -26, y: -24.3, R: MED.G }, { x: 26, y: -24.3, R: MED.M }] : [{ x: 0, y: 33, R: MED.M }, { x: 0, y: 0, R: MED.G, a: -0.6 }, { x: 0, y: -33, R: MED.M }];
    fundo = semPar(fundo, W / 2 - 4.5, H / 2 - 4.5); if (nv === 2) { lados = {}; fundo = []; }
    function risca(Pf, u, v, f, fr) {
      function p(a, b) { return Pf(u + a, v + b); } if (nv === 2) return;
      if (nv === 1) { if (fr || mod !== 2) arcoRisco(G.risco, p, f.R, 0.45, f.a || 0, 6, cor); return; }
      if (mod === 2) { arcoRisco(G.risco, p, 11.3, 0.22, (f.a || 0) + 0.5, 12, -0.3, 0.05); if (fr) arcoRisco(G.risco, p, 3.2, 1.2, 0, 5, -0.12, 0); }   /* a segunda medalha, de 7/8″, dentro da de 1 1/8″ */
    }
    R.abrir(m);
    casq = casca(m, { fora: fora, dentro: dentro, faixaF: fF, faixaD: fD, lados: lados, fundo: fundo, nv: nv, w: RASGO,
      risca: mod === 0 && nv === 0 ? function (i, fo) {   /* as fendas de recorte: duas colunas de dois riscos em cada lateral */
        var g = i === k || i === k + 2 * kk, meia = g ? H / 2 : W / 2, z0 = -D + 5.8, z1 = -11.6; if (meia < 40) return; [-1, 1].forEach(function (s) { [z0, z1].forEach(function (z) { risco(G.risco, fo, s * 15.5 - 10.5, s * 15.5 + 10.5, z - 0.3, z + 0.3, -0.3); }); });
      } : null }, risca);
    boca(m, casq); R.fechar(m);
    if (nv === 2) return G;
    /* o que fica na boca */
    var ti = (mod === 1 ? 1.4 : mod === 2 ? 0 : 1) + t, yw = H / 2 - ti + 0.5 - fv / 2, xs = fh > 5 ? [-fh / 2, fh / 2] : [0];
    if (yw > 2 && fv > 20) xs.forEach(function (x) { [1, -1].forEach(function (s) {
      if (mod === 2) {   /* a lingueta é a própria chapa dobrada para dentro, com o furo roscado */
        var n2 = nv === 0 ? 8 : 4, i, C = [[6.6, yw], [-6.6, yw]]; for (i = 0; i <= n2; i++) C.push([6.6 * Math.cos(PI + PI * i / n2), 6 * Math.sin(PI + PI * i / n2)]); C = C.map(function (p) { return s > 0 ? [x + p[0], fv / 2 + p[1]] : [x - p[0], -fv / 2 - p[1]]; });
        R.abrir(m); var a = em(m, C, -0.4 - t), b = em(m, C, -0.4), f0 = [], f1 = []; parede(m, a, b, false); if (nv === 0) { var q = circ(1.6, 10, x, s * fv / 2), c = em(m, q, -0.4 - t), d = em(m, q, -0.4); parede(m, c, d, true); f0.push(c); f1.push(d); } regiao(m, a, f0, false); regiao(m, b, f1, true); R.fechar(m);
      } else orelha(m, x, s * fv / 2, s * PI / 2, yw, mod === 1 ? 5.4 : 8.8, mod === 1 ? 5.2 : 4, mod === 1 ? 14 : 11, mod, nv);
    }); });
    if (mod === 2) return G;
    /* reforços da borda: dois em cada lado comprido; na 4×4, nos quatro, e a aba abaulada no meio (é ela que faz os 112 mm) */
    var rb = mod === 1 ? 23 : quad ? 14 : 20; if (nv === 0) [[0, W, H], [1, H, W], [2, W, H], [3, H, W]].forEach(function (l) {
      if (!quad && l[0] % 2) return; if (l[2] / 2 < rb + 8) return; var c = Math.cos(l[0] * PI / 2), s = Math.sin(l[0] * PI / 2), e = l[1] / 2;
      function cx(d0, d1, u0, u1, z0, z1) { var q = [[d0, u0], [d1, u0], [d1, u1], [d0, u1]].map(function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }); bloco(m, q, z0, z1); }
      [-rb, rb].forEach(function (u) {
        if (mod === 0) cx(e - 1.6, e - 0.15, u - 0.8, u + 0.8, -7.6, -0.5);
        else { cx(e - 1.9, e - 0.04, u - 2.8, u + 2.8, -8.2, -2); var q0 = [[e - 5.2, u - 4.6], [e - 3.7, u - 4.6], [e - 3.7, u + 4.6], [e - 5.2, u + 4.6]], q1 = [[e - 3.4, u - 2.9], [e - 1.7, u - 2.9], [e - 1.7, u + 2.9], [e - 3.4, u + 2.9]]; function g(p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; } bloco(m, q1.map(g), -D + 1.4, -7.4, [], q0.map(g)); }
      });
    });
    if (nv === 0 && mod === 0) {   /* fendas de recorte no fundo */
      var zf = -D + t + 0.05, Pfd = function (x, y) { return [x, y, zf]; }, Pft = function (x, y) { return [-x, y, -D - 0.05]; };
      [Pfd, Pft].forEach(function (Q) { if (quad) { [-1, 1].forEach(function (s) { risco(G.risco, Q, s * 44 - 0.7, s * 44 + 0.7, -8, 8, -0.3); risco(G.risco, Q, -7.5, 7.5, s * 43 - 0.7, s * 43 + 0.7, -0.3); }); } else [-1, 1].forEach(function (s) { [-1, 1].forEach(function (v) { risco(G.risco, Q, s * 22.4 - 0.3, s * 22.4 + 0.3, v * 17.5 - 10.5, v * 17.5 + 10.5, -0.3); }); }); });
    }
    if (nv === 0 && mod === 1 && quad && DI()) { var T = DI(), po = function (x, y) { return [x, y, -D + t + 0.05]; }; T.texto(G.risco, "100 X 100", 0, -20, 3.4, po, { alinha: "centro", peso: 0.14, luz: 0.5 }); T.texto(G.risco, "4 X 4", 0, -25, 3.4, po, { alinha: "centro", peso: 0.14, luz: 0.5 }); T.texto(G.risco, "NBR 5431", 0, -30, 3.4, po, { alinha: "centro", peso: 0.14, luz: 0.5 }); }   /* gravado no fundo, no desenho da ficha */
    return G;
  }

  /* ------------------------------------------------------------------ OCTOGONAL (laje). P: mod (0 fundo móvel, 1 = 3×3 de anel deslizante, 2 = aço), A (diâmetro do aro), B (entre faces), D, t, recuo (m) */
  function caixaOct(P, nivel) {
    var mod = Math.round(P.mod || 0), A = P.A * 1000, Bf = P.B * 1000, D = P.D * 1000, t = P.t * 1000, nv = nivel || 0, rec = Math.max(0, Math.min((P.recuo || 0) * 1000, D * 0.55)), G = novas(), m = G.corpo, R = F(), n = nv === 0 ? 40 : nv === 1 ? 24 : 12, i;
    if (!(Bf > 50 && D > 30 && t > 0.5 && t < 8 && A >= Bf - 0.1)) throw new Error("medida fora do esperado (aro " + A + ", corpo " + Bf + ", altura " + D + " mm)");
    var zc = -0.55 * D, cor = -0.42, lados = {}, r, ang = 0;   /* 0,55 da altura = a boca do eletroduto na família */
    function risca(Pf, u, v, f, fr) { function p(a, b) { return Pf(u + a, v + b); } if (nv === 2) return; if (nv === 1) { if (fr || mod !== 2) arcoRisco(G.risco, p, f.R, 0.45, f.a || 0, 6, cor); return; } if (mod === 2) { arcoRisco(G.risco, p, 11.3, 0.22, (f.a || 0) + 0.5, 12, -0.3, 0.05); if (fr) arcoRisco(G.risco, p, 3.2, 1.2, 0, 5, -0.12, 0); } }
    function cabe(f, face, z0, z1) { return f.R + 1.72 < face / 2 && f.z - f.R - 1.4 > z0 && f.z + f.R + 1.4 < z1; }
    function faces(ext, zs0, zs1, raio) { var o = {}, fc = (ext - 2 * t) * Math.tan(PI / 8); for (var j = 0; j < 8; j++) { var ra = raio(j); if (!ra) continue; var f = { u: 0, z: zc, R: ra, a: ang }; if (cabe(f, fc, zs0, zs1)) o[j] = [f]; } return nv === 2 ? {} : o; }
    /* disco do fundo com medalhas e a borda */
    function tampa(zb, raio, esp, L, poly) {
      var C = poly || circ(raio, n), fo = [], fd = []; R.abrir(m); var a = em(m, C, zb), b = em(m, C, zb + esp); parede(m, a, b, false);
      if (nv === 0) L.forEach(function (f) { rasgos(f.R, RASGO, f.a || 0, 9).forEach(function (p) { var q = p.map(function (z) { return [f.x + z[0], f.y + z[1]]; }), x = em(m, q, zb), y = em(m, q, zb + esp); bordaFuro(m, lista(x), lista(y)); fo.push(x); fd.push(y); }); });
      regiao(m, a, fo, false); regiao(m, b, fd, true); R.fechar(m);
      if (nv < 2) L.forEach(function (f) { risca(function (x, y) { return [-x, y, zb - 0.05]; }, -f.x, f.y, f, true); risca(function (x, y) { return [x, y, zb + esp + 0.05]; }, f.x, f.y, f, false); });
    }
    function aba(a, r0, r1, z0, z1, furo, b) {   /* a orelha de fora: meia-lua com furo, encostada no aro */
      var k = nv === 0 ? 10 : 4, C = [[r0, -b], [r1 - b, -b]], q; for (q = 1; q < k; q++) { var w = -PI / 2 + PI * q / k; C.push([r1 - b + b * Math.cos(w), b * Math.sin(w)]); } C.push([r1 - b, b], [r0, b]);
      function g(p) { return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; } R.abrir(m); var x = em(m, C.map(g), z0), y = em(m, C.map(g), z1), f0 = [], f1 = []; parede(m, x, y, false);
      if (nv === 0) { var h = circ(furo, 10, r1 - b, 0).map(g), u = em(m, h, z0), v = em(m, h, z1); parede(m, u, v, true); f0.push(u); f1.push(v); } regiao(m, x, f0, false); regiao(m, y, f1, true); R.fechar(m);
    }
    if (mod === 2) {   /* aço: tubo de oito faces dobrado, tampa redonda encaixada por trás com cinco medalhas */
      ang = 0.4; var O = octo(Bf), I = octo(Bf - 2 * t); lados = faces(Bf, -D, 0, function () { return 14.3; });
      R.abrir(m); r = casca(m, { fora: [{ z: -D + t, c: O }, { z: 0, c: O }], dentro: [{ z: -D + t, c: I }, { z: 0, c: I }], faixaF: 0, faixaD: 0, lados: lados, fundo: null, nv: nv, w: RASGO }, risca);
      /* tubo aberto atrás: a borda de trás olha para −z */
      boca(m, r); R.fechar(m); var rt = Bf / 2 / Math.cos(PI / 8) + 0.6;
      if (rec > 1) tampa(-D + rec, 0, t, [], octo(Bf - 2 * t - 0.6)); else tampa(-D, nv === 2 ? rt : rt, t, nv === 2 ? [] : [{ x: 0, y: 0, R: 14.3, a: 0.4 }, { x: 32.5, y: 0, R: 14.3, a: 0.4 }, { x: -32.5, y: 0, R: 14.3, a: 0.4 }, { x: 0, y: 32.5, R: 14.3, a: 0.4 }, { x: 0, y: -32.5, R: 14.3, a: 0.4 }].filter(function (f) { return Math.sqrt(f.x * f.x + f.y * f.y) + f.R + 1.4 < Bf / 2; }));
      if (nv < 2) [0, 1].forEach(function (s) { var a = PI / 8 * 0 + PI / 4 + PI * s, b = a + PI / 2, rr = Bf / 2 - t; aba(a, Bf / 2 - 0.4, Bf / 2 + 14, -1 - t, -1, 1.9, 7); /* de fora: prega na fôrma da laje */ var c = Math.cos(b), d = Math.sin(b), k2 = nv === 0 ? 8 : 4, C = [[6.6, 0.4], [-6.6, 0.4]], q; for (q = 0; q <= k2; q++) C.push([6.6 * Math.cos(PI + PI * q / k2), -7 + 6 * Math.sin(PI + PI * q / k2)]); C = C.map(function (p) { var y = rr + p[1]; return [p[0] * d + y * c, -p[0] * c + y * d]; });
        R.abrir(m); var x = em(m, C, -0.4 - t), y = em(m, C, -0.4), f0 = [], f1 = []; parede(m, x, y, false); if (nv === 0) { var h = circ(1.6, 10, (rr - 7) * c, (rr - 7) * d), u = em(m, h, -0.4 - t), v = em(m, h, -0.4); parede(m, u, v, true); f0.push(u); f1.push(v); } regiao(m, x, f0, false); regiao(m, y, f1, true); R.fechar(m); });
      return paraLaje(G);
    }
    if (nv === 2) { R.abrir(m); r = casca(m, { fora: [{ z: -D + rec, c: circ((A + Bf) / 4, n) }, { z: 0, c: circ(A / 2, n) }], dentro: [{ z: -D + rec + t, c: circ((A + Bf) / 4 - t, n) }, { z: 0, c: circ(A / 2 - t, n) }], faixaF: 0, faixaD: 0, lados: {}, fundo: [], nv: 2, w: 1 }, null); boca(m, r); R.fechar(m); return paraLaje(G); }
    var ext = mod === 1 ? Bf : Bf + 2 * t, inn = ext - 2 * t, C8 = octo(ext), D8 = octo(inn), aro = mod === 1 ? 13 : 13, ra = A / 2;
    lados = faces(ext, -D + (mod === 1 ? 2 : 8), -aro, function (j) { return mod === 1 ? (j % 2 ? 0 : MED.M - 0.25) : (j === 0 || j === 4 ? MED.P : MED.M); });
    R.abrir(m);
    if (mod === 1) {   /* 3×3: caixa de oito faces com fundo fixo; o anel de cima é peça solta, que gira para alinhar os parafusos */
      var c0 = octo(ext - 2.4), a0 = em(m, c0, -D), a1 = em(m, C8, -D + 1.2), a2 = em(m, C8, -aro + 1), b0 = em(m, D8, -D + t), b2 = em(m, D8, -aro + 1), fu = [], fi = [];
      parede(m, a0, a1, false); furado(a1, a2, C8, b0, b2, D8, -D + 1.2, -aro + 1, -D + t);
      var L4 = [{ x: 22.4, y: 0, R: MED.M, a: 0 }, { x: -22.4, y: 0, R: MED.M, a: 0 }, { x: 0, y: 22.6, R: MED.P, a: PI / 2 }, { x: 0, y: -22.6, R: MED.P, a: PI / 2 }].filter(function (f) { return Math.abs(f.x) + Math.abs(f.y) + f.R + 1.2 < inn / 2; });
      if (nv === 0) L4.forEach(function (f) { rasgos(f.R, RASGO, f.a, 9).forEach(function (p) { var q = p.map(function (z) { return [f.x + z[0], f.y + z[1]]; }), x = em(m, q, -D), y = em(m, q, -D + t); bordaFuro(m, lista(x), lista(y)); fu.push(x); fi.push(y); }); });
      regiao(m, a0, fu, false); regiao(m, b0, fi, true); regiao(m, a2, [b2], true); R.fechar(m);
      L4.forEach(function (f) { risca(function (x, y) { return [-x, y, -D - 0.05]; }, -f.x, f.y, f, true); risca(function (x, y) { return [x, y, -D + t + 0.05]; }, f.x, f.y, f, false); });
      if (nv === 0) for (i = 0; i < 8; i += 2) if (lados[i]) ressalto(i, ext, lados[i][0]);
      /* o anel */
      var ri = ra - t, no = nv === 0 ? 48 : 24; R.abrir(m); var e = [[ra - 0.5, -aro], [ra, -aro + 0.6], [ra, -0.5], [ra - 0.5, 0], [ri + 0.3, 0], [ri, -0.4], [ri, -aro]].map(function (q) { return em(m, circ(q[0], no), q[1]); });
      for (i = 0; i < 3; i++) parede(m, e[i], e[i + 1], false); parede(m, e[3], e[4], false); parede(m, e[5], e[4], true); parede(m, e[6], e[5], true); parede(m, e[6], e[0], false); R.fechar(m);
      var pa = circ(ra - 0.8, no), pb = octo(ext - 0.2), p0 = em(m, pa, -aro + 0.3), p1, p2, p3; R.abrir(m); p1 = em(m, pa, -aro + 1.5); p2 = em(m, pb, -aro + 0.3); p3 = em(m, pb, -aro + 1.5); parede(m, p0, p1, false); parede(m, p2, p3, true); regiao(m, p0, [p2], false); regiao(m, p1, [p3], true); R.fechar(m);   /* a aba que fecha o vão entre o anel redondo e o corpo de oito lados */
      [0.38, 0.38 + PI].forEach(function (a) { var rh = 32.5; orelha(m, rh * Math.cos(a), rh * Math.sin(a), a, ri + 0.5 - rh, 6.6, 3.6, 11, 0, nv, -0.6); });
      return paraLaje(G);
    }
    /* fundo móvel 4×4: aro da boca, faixa, corpo de oito faces, aro de trás; o fundo é um disco solto que se solta e desce */
    var rl = ra - 2.6, rb = ra, rm = rl - t, zf = -D + 8, a, b, c, d, e1, f, g, h, o1, o2, q1, q2, q3;
    a = em(m, circ(rl, n), 0); b = em(m, circ(rl, n), -4); c = em(m, circ(rb, n), -4); d = em(m, circ(rb, n), -aro + 0.8); e1 = em(m, circ(rb - 0.8, n), -aro);
    parede(m, b, a, false); regiao(m, c, [b], true); parede(m, d, c, false); parede(m, e1, d, false);
    o1 = em(m, C8, -aro); regiao(m, e1, [o1], false); o2 = em(m, C8, zf);
    q1 = em(m, D8, -aro); q2 = em(m, D8, zf);
    furado(o2, o1, C8, q2, q1, D8, zf, -aro, zf);
    f = em(m, circ(rm, n), 0); g = em(m, circ(rm, n), -aro); parede(m, g, f, true); regiao(m, g, [q1], true); regiao(m, a, [f], true);
    h = em(m, circ(rb, n), zf); regiao(m, h, [o2], true); q3 = em(m, circ(rb, n), -D); parede(m, q3, h, false);
    var rs = rb - 1.7, s0 = em(m, circ(rs, n), -D), s1 = em(m, circ(rs, n), zf - t); parede(m, s0, s1, true); regiao(m, q3, [s0], false); regiao(m, s1, [q2z(zf - t)], false); R.fechar(m);
    function q2z(z) { var x = em(m, D8, z); parede(m, x, q2, true); return x; }
    /* reforços nos oito cantos, descendo para o aro de trás */
    if (nv === 0) for (i = 0; i < 8; i++) { var w = PI / 8 + PI / 4 * i, cw = Math.cos(w), sw = Math.sin(w), Rc = ext / 2 / Math.cos(PI / 8); cunha(cw, sw, Rc - 0.8, rb - 0.6, zf + 0.0, zf + 9); }
    var LF = [{ x: 29.5, y: 0, R: MED.G, a: PI / 2 }, { x: -28.7, y: 0, R: MED.M, a: PI / 2 }, { x: 0, y: 28.9, R: MED.P }, { x: 0, y: -27.8, R: MED.P }], solto = rec > 1; tampa(-D + (solto ? rec : 0.3), solto ? inn / 2 - 0.4 : rs - 0.2, t, LF.filter(function (l) { return Math.abs(l.x) + Math.abs(l.y) + l.R + 1.2 < inn / 2 + (solto ? 0 : 6); }));
    if (nv === 0) {   /* a lingueta do fundo, que segura luminária de até 8 kg (ficha, p. 2) */
      var zt = -D + (solto ? rec : 0.3) + t, Lg = [[-6, 0], [6, 0], [6, 8]]; for (i = 1; i < 6; i++) Lg.push([6 * Math.cos(PI * i / 6), 8 + 6 * Math.sin(PI * i / 6)]); Lg.push([-6, 8]); lingueta(Lg, zt - 0.3); [-1, 1].forEach(function (s) { risco(G.risco, function (x, y) { return [x, y, zt + 0.05]; }, 2, 20, s * 7 - 0.3, s * 7 + 0.3, -0.35); });
    }
    [PI / 8, PI / 8 + PI].forEach(function (x) { aba(x, rb - 1.2, rb + 7.6, -8.4, -5.6, 1.6, 5.4); });
    [PI / 8 + PI / 2, PI / 8 + PI * 1.5].forEach(function (x) { var rh = 41.75; orelha(m, rh * Math.cos(x), rh * Math.sin(x), x, rm + 0.4 - rh, 8.2, 4.2, 14, 0, nv, -0.8); });
    return paraLaje(G);

    /* as oito faces planas, com as medalhas: por fora de A1 (atrás) a A2, por dentro de B1 a B2 */
    function furado(A1, A2, cf, B1, B2, cd, zA, zB, zD) {
      function face(cc, z0, z1, k) { var p = cc[k], q = cc[(k + 1) % 8], L = Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1])), ex = (q[0] - p[0]) / L, ey = (q[1] - p[1]) / L, mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2; return { P: function (u, z) { return [mx + ex * u, my + ey * u, z]; }, quad: [[-L / 2, z0], [L / 2, z0], [L / 2, z1], [-L / 2, z1]], nx: ey, ny: -ex }; }
      function pula(k) { return nv === 0 && !!lados[k]; } parede(m, A1, A2, false, pula); parede(m, B1, B2, true, pula);
      Object.keys(lados).forEach(function (k) {
        k = +k; var ef = face(cf, zA, zB, k), dd = face(cd, zD, zB, k), fl = lados[k][0];
        if (nv === 0) { var fr = rasgos(fl.R, RASGO, fl.a || 0, 9).map(function (p) { return p.map(function (q) { return [fl.u + q[0], fl.z + q[1]]; }); }), x = ladoFurado(m, ef.quad, fr, ef.P, false), y = ladoFurado(m, dd.quad, fr, dd.P, true); x.forEach(function (l, j) { bordaFuro(m, y[j], l); }); }
        risca(function (u, z) { var v = ef.P(u, z); return [v[0] + ef.nx * 0.05, v[1] + ef.ny * 0.05, v[2]]; }, fl.u, fl.z, fl, true); risca(function (u, z) { var v = dd.P(-u, z); return [v[0] - dd.nx * 0.05, v[1] - dd.ny * 0.05, v[2]]; }, -fl.u, fl.z, fl, false);
      });
    }
    function ressalto(k, ext2, fl) {   /* a coroa em volta da medalha da 3×3, saltada da face (foto) */
      var a = PI / 4 * k, cx = Math.cos(a), sx = Math.sin(a), n2 = 24, y0 = ext2 / 2 - 0.3, y1 = ext2 / 2 + 0.7, r0 = fl.R + 0.9, r1 = fl.R + 2.1;
      function an(rr, y) { return F().anel(m, circ(rr, n2).map(function (q) { return [y * cx - q[0] * sx, y * sx + q[0] * cx, fl.z + q[1], 0]; })); }
      R.abrir(m); var p = an(r1, y0), q = an(r1, y1), u = an(r0, y1), v = an(r0, y0); [[p, q], [q, u], [u, v], [v, p]].forEach(function (z) { R.liga(m, z[0], z[1]); }); R.fechar(m);
    }
    function cunha(cw2, sw2, r0, r1, z0, z1) {   /* prisma triangular no plano que passa pelo eixo */
      var e2 = 0.8, T = [[r0, z0 - 0.4], [r1, z0 - 0.4], [r0, z1]], H = F(); H.abrir(m); var x = H.anel(m, T.map(function (q) { return [q[0] * cw2 + e2 * sw2, q[0] * sw2 - e2 * cw2, q[1], 0]; })), y = H.anel(m, T.map(function (q) { return [q[0] * cw2 - e2 * sw2, q[0] * sw2 + e2 * cw2, q[1], 0]; }));
      H.liga(m, x, y); H.tri(m, x.i, x.i + 2, x.i + 1); H.tri(m, y.i, y.i + 1, y.i + 2); H.fechar(m);
    }
    function lingueta(L, z) { var H = F(), e2 = 1.2; H.abrir(m); var x = H.anel(m, L.map(function (q) { return [0 - e2, q[0], z + q[1], 0]; })), y = H.anel(m, L.map(function (q) { return [e2, q[0], z + q[1], 0]; })); H.liga(m, x, y); var c1 = circ(1.7, 8, 0, 7.5), hx = H.anel(m, c1.map(function (q) { return [-e2, q[0], z + q[1], 0]; })), hy = H.anel(m, c1.map(function (q) { return [e2, q[0], z + q[1], 0]; })); H.liga(m, hy, hx);
      tampaYZ(x, hx, true); tampaYZ(y, hy, false); H.fechar(m); }
    function tampaYZ(Ax, Bx, inv) { var H = F(), id = [], pts = [], fo = [], fs = [], j; for (j = 0; j < Ax.n; j++) { fo.push(pts.length); id.push(Ax.i + j); pts.push([m.v[Ax.i + j][1], m.v[Ax.i + j][2]]); } for (j = 0; j < Bx.n; j++) { fs.push(pts.length); id.push(Bx.i + j); pts.push([m.v[Bx.i + j][1], m.v[Bx.i + j][2]]); } H.chapa.triangular(pts, fo, [fs]).forEach(function (T) { if (inv) H.tri(m, id[T[0]], id[T[2]], id[T[1]]); else H.tri(m, id[T[0]], id[T[1]], id[T[2]]); }); }
  }
  /* a boca olha para baixo e o corpo sobe para dentro da laje: (x, y, z) → (x, −z, y), que é giro e não espelho */
  function paraLaje(G) { Object.keys(G).forEach(function (k) { G[k].v = G[k].v.map(function (v) { return [v[0], -v[2], v[1], v[3] || 0]; }); }); return G; }

  /* ------------------------------------------------------------------ GERADORES */
  var PARTES = [["corpo", "corpo", "Caixa", "@"], ["risco", "risco", "Medalhas e fendas de recorte", "@", "plana"]];
  function gLuz(P, nivel) { return [caixaLuz(P, nivel), PARTES]; }
  function gOct(P, nivel) { return [caixaOct(P, nivel), PARTES]; }
  function somb(P) { return Math.round(P.mod || 0) === 2 ? 1 : 0.6; }   /* na foto o fundo da caixa de aço fica bem mais escuro que a lateral; a de PVC, clara, enche de luz por dentro */
  var EleFotoCaixa = { VERSAO: 1, GERADORES: { ele_caixa_luz: gLuz, ele_caixa_oct: gOct }, ORCAMENTO: { ele_caixa_luz: 6500, ele_caixa_oct: 6500 }, SOMBRA: { ele_caixa_luz: somb, ele_caixa_oct: somb }, TOM_A_PARTE: true, MEDALHA: MED, rasgos: rasgos };
  global.EleFotoCaixa = EleFotoCaixa;
  if (typeof module !== "undefined" && module.exports) module.exports = EleFotoCaixa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
