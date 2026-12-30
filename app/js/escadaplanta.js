/* =====================================================================
 * escadaplanta.js — ESCADA E RAMPA DESENHADAS EM PLANTA (motor puro, ES5, sem DOM, Node-testável)
 *
 *   EscadaPlanta.escada(D, M, caixa, o)  uma escada do modelo (js/bimarq.js, caixa.escada) no papel. M = ArqDesenho.mapa
 *       o = { cota: piso do pavimento da planta, corte: altura do corte (1,20), numeros, nome, cor }
 *   EscadaPlanta.rampa(D, M, caixa, o)   a rampa (caixa.rampa): seta, inclinação, comprimento e desnível
 *   EscadaPlanta.doPavimento(estado, cota) → { sobe: [caixa], desce: [caixa] }
 *
 * O QUE A PLANTA MOSTRA (pedido "folhas nas normas", Fase 6): bolinha no início, seta no FIM da subida, "SOBE"/"DESCE", degraus numerados, linha de
 * interrupção, degraus acima do corte tracejados, largura e "n espelhos de x cm / n pisos de y cm". Tudo lido do modelo: nenhum número é digitado aqui.
 * ⚠ A planta de baixo mostra a escada cortada (o resto tracejado); a do pavimento de cima mostra a escada INTEIRA e escreve DESCE. A seta aponta sempre para cima
 *   da escada nas duas, para ninguém ler a subida ao contrário.
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { var x = Number(v); return v != null && v !== "" && isFinite(x) ? x : d; }
  function br(v, c) { return (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ","); }
  function hip(x, y) { return Math.sqrt(x * x + y * y); }
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* ausente */ } } return null; }
  function larg(s, h) { var d = dep("ArqDesenho", "./arqdesenho.js"); return d ? d.largTexto(s, h) : String(s).length * h * 0.6; }

  function base(c) { var p = (c.escada || c.rampa || {}).par || {}; return num(p.base, num(c.cy, 0) - num(c.altura, 0) / 2); }
  function desnivel(c) { var p = (c.escada || c.rampa || {}).par || {}; return num(p.desnivel, num(c.altura, 0)); }
  function doPavimento(estado, cota, tipo) {
    var o = { sobe: [], desce: [] };
    arr(estado && estado.caixas).forEach(function (c) {
      if (!c || c.tipo !== (tipo || "escada") || !(c.escada || c.rampa)) return;
      var b = base(c), t = b + desnivel(c);
      if (Math.abs(b - cota) < 0.35) o.sobe.push(c); else if (Math.abs(t - cota) < 0.35) o.desce.push(c);
    });
    return o;
  }
  /* o eixo da subida: do primeiro bocel até o último, passando pelo meio dos patamares */
  function eixo(c) {
    var EF = dep("EscadaFormas", "./escadaformas.js"), fo = c.escada.par && c.escada.par.forma; if (EF && EF.FORMAS[fo]) return EF.eixo(c);
    var E = c.escada, L = arr(E.lances), p = num(E.calc && E.calc.p, 0.28), out = [];
    L.forEach(function (l, i) { var d = [Math.cos(l.ang), Math.sin(l.ang)], n = Math.max(1, l.k - 1) * p; if (i && out.length) { var a = out[out.length - 1], d0 = [Math.cos(L[i - 1].ang), Math.sin(L[i - 1].ang)], W = l.largura; void a;
        /* no patamar o eixo anda até o meio dele e vira */
        var q = [a[0] + d0[0] * W / 2, a[1] + d0[1] * W / 2]; out.push(q); if (d[0] * d0[0] + d[1] * d0[1] < -0.5) out.push([l.x - d[0] * W / 2, l.z - d[1] * W / 2]); }
      out.push([l.x, l.z], [l.x + d[0] * n, l.z + d[1] * n]); });
    return out;
  }
  function escada(D, M, c, o) {
    o = o || {}; var E = c.escada; if (!E || !(arr(E.lances).length || arr(E.prismas).length)) return null;
    var p = num(E.calc && E.calc.p, 0.28), e = num(E.calc && E.calc.e, 0.17), nE = num(E.calc && E.calc.n, 0), b0 = base(c), desce = o.cota != null && b0 < o.cota - 0.35, hc = b0 + num(o.corte, 1.2), k = 0, cam = o.cam || "ARQ-VAO", traco = o.camOculta || "ARQ-OCULTA", tmark = null;
    function P(x, z) { return M.P(x, z); }
    function L2(a, b, cm) { D.linha(a[0], a[1], b[0], b[1], cm); }
    /* degraus em leque, caracol e helicoidal: cada degrau é o próprio contorno dele; o número vai na linha de percurso (55 cm da borda de dentro) */
    var G = E.geo || {}, leq = arr(E.prismas).filter(function (q) { return q.papel === "degrau"; }), kLeque = leq.length && arr(E.lances).length ? leq.length - 1 : 0, cortou = null;
    leq.forEach(function (q) {
      var alem = !desce && num(q.y1, 0) > hc + 1e-6, C = G.centro, a = q.pts[0], z = q.pts[Math.floor((q.pts.length / 2) - 1)] || q.pts[1], mx, mz, D1; D.poli(q.pts.map(function (v) { return P(v.x, v.z); }), alem ? traco : cam, true);
      if (alem && !cortou && !(kLeque && b0 + num(E.lances[0].k, 0) * e > hc + 1e-6)) { cortou = 1;   /* uma linha de interrupção só: no leque ou no lance, onde o corte passa primeiro */ var de = q.pts[q.pts.length - 1], A1 = P(de.x, de.z), B1 = P(a.x, a.z), tx = B1[0] - A1[0], ty = B1[1] - A1[1], T = hip(tx, ty) || 1, nx = -ty / T, ny = tx / T;
        [0, 0.9].forEach(function (g) { function W(f, s) { return [A1[0] + tx * f + nx * (s + g), A1[1] + ty * f + ny * (s + g)]; } D.poli([W(-0.05, 0), W(0.42, 0), W(0.47, 1.4), W(0.53, -1.4), W(0.58, 0), W(1.05, 0)], cam, false); }); }
      if (o.numeros === false || !C || (alem && !o.numerosTodos) || M.k * p <= 2.4) return; mx = (a.x + z.x) / 2 - C.x; mz = (a.z + z.z) / 2 - C.z; D1 = hip(mx, mz) || 1; var R = Math.min(G.re - 0.15, G.ri + 0.80), t = P(C.x + mx / D1 * R, C.z + mz / D1 * R); D.texto(t[0], t[1], String(q.n), Math.min(1.8, M.k * p * 0.55), { al: "C", meio: true, semCaixa: true });
    });
    arr(E.prismas).forEach(function (q) { if (q.papel === "patamar" || q.papel === "coluna") D.poli(q.pts.map(function (v) { return P(v.x, v.z); }), q.papel === "patamar" && !desce && num(q.y1, 0) > hc ? traco : cam, true); });
    E.lances.forEach(function (l, nl) {
      if (nl && kLeque) k += kLeque;
      var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]], h = l.largura / 2, n = l.k, u;
      function Q(t, w) { return P(l.x + d[0] * t + r[0] * w, l.z + d[1] * t + r[1] * w); }
      for (u = 0; u < n; u++) {   /* cada linha é um bocel */
        k++; var y = b0 + k * e, alem = !desce && y > hc + 1e-6;
        L2(Q(u * p, -h), Q(u * p, h), alem ? traco : cam);
        if (alem && !tmark && !cortou) tmark = { l: l, t: u * p - p / 2, Q: Q, h: h };
        if (u < n - 1) { L2(Q(u * p, -h), Q((u + 1) * p, -h), alem ? traco : cam); L2(Q(u * p, h), Q((u + 1) * p, h), alem ? traco : cam);
          if (o.numeros !== false && M.k * p > 2.4) { var c0 = Q(u * p + p / 2, o.numeroEm != null ? h * o.numeroEm : h - 0.12);   /* numeroEm: na folha da escada o corrimão passa a 13 cm da borda, em cima do número */ if (!alem || o.numerosTodos) D.texto(c0[0], c0[1], String(k), Math.min(1.8, M.k * p * 0.55), { al: "C", meio: true, semCaixa: true }); } }
      }
    });
    if (E.patamar) D.poli(E.patamar.pts.map(function (q) { return P(q.x, q.z); }), !desce && num(E.patamar.y1, 0) > hc ? traco : cam, true);
    if (tmark) {   /* linha de interrupção: dois traços paralelos inclinados com o zigue-zague no meio */
      [0, 0.09].forEach(function (g) { var t = tmark.t + g, A = tmark.Q(t - 0.18, -tmark.h - 0.05), B = tmark.Q(t + 0.18, tmark.h + 0.05), m1 = tmark.Q(t - 0.04, -0.08), m2 = tmark.Q(t + 0.12, -0.02), m3 = tmark.Q(t - 0.12, 0.02), m4 = tmark.Q(t + 0.04, 0.08); D.poli([A, m1, m2, m3, m4, B], cam, false); });
    }
    var X = eixo(c).map(function (q) { return P(q[0], q[1]); }), i, a = X[0], z = X[X.length - 1], y0 = X[X.length - 2];
    for (i = 0; i + 1 < X.length; i++) L2(X[i], X[i + 1], "ARQ-FINA");
    D.circ(a[0], a[1], 0.9, "ARQ-FINA"); var C = hip(z[0] - y0[0], z[1] - y0[1]) || 1, ux = (z[0] - y0[0]) / C, uy = (z[1] - y0[1]) / C;
    D.cheio([[z[0], z[1]], [z[0] - ux * 2.6 - uy * 0.9, z[1] - uy * 2.6 + ux * 0.9], [z[0] - ux * 2.6 + uy * 0.9, z[1] - uy * 2.6 - ux * 0.9]], "#000");
    /* a palavra fica fora da escada, na ponta por onde se entra: o começo do eixo na planta de baixo, o fim na de cima */
    var txtS = desce ? "DESCE" : "SOBE", ex = eixo(c), l0 = E.lances[0] || { largura: num(E.par && E.par.largura, 0) }, e0 = desce ? ex[ex.length - 1] : ex[0], e1 = desce ? ex[ex.length - 2] : ex[1], ce = hip(e1[0] - e0[0], e1[1] - e0[1]) || 1, dd = [(e1[0] - e0[0]) / ce, (e1[1] - e0[1]) / ce], ini = P(e0[0] - dd[0] * 0.05, e0[1] - dd[1] * 0.05), w = larg(txtS, 2.2);
    var vt = Math.abs(dd[1]) > Math.abs(dd[0]), px = ini[0] - dd[0] * (w / 2 + 1.6), py = ini[1] - dd[1] * 2.6;
    D.texto(vt ? ini[0] : px, vt ? py + 0.8 : ini[1] + 0.8, txtS, 2.2, { al: "C" });
    return { espelhos: nE, espelho: e, pisos: nE - 1, piso: p, largura: num(l0.largura, 0), desnivel: desnivel(c), texto: [nE + " espelhos de " + br(e * 100, 1) + " cm", (nE - 1) + " pisos de " + br(p * 100, 1) + " cm", "largura " + br(num(l0.largura, 0), 2) + " m"], caixa: c };
  }
  /* a rampa do modelo (js/bimestrut.js, caixa.rampa): cada segmento com a seta da subida e a inclinação, os patamares com a medida. A de vários segmentos sai com um texto por segmento,
     porque a NBR 9050 limita o desnível de CADA segmento, não o total */
  function rampa(D, M, c, o) {
    o = o || {}; var R = c.rampa; if (!R || !arr(R.lances).length) return null; var cam = o.cam || "ARQ-VAO", K = R.calc || {}, H = desnivel(c), Ls = num(K.comprimentoSegmento, 0), n = R.lances.length, i = num(K.inclinacao, num(R.par && R.par.inclinacao, 0)), ult = null, W = num(R.lances[0].largura, 0), desce = o.cota != null && base(c) < o.cota - 0.35;
    R.lances.forEach(function (l, q) {
      if (l.curvo) { arco(l, q); return; }
      var d = [Math.cos(l.ang), Math.sin(l.ang)], r = [-d[1], d[0]], w = l.largura / 2, h = H / n; function Q(t, s) { return M.P(l.x + d[0] * t + r[0] * s, l.z + d[1] * t + r[1] * s); }
      D.poli([Q(0, -w), Q(Ls, -w), Q(Ls, w), Q(0, w)], cam, true); var a = Q(0.1, 0), b = Q(Ls - 0.1, 0); if (!q) D.circ(a[0], a[1], 0.9, "ARQ-FINA"); D.linha(a[0], a[1], b[0], b[1], "ARQ-FINA");
      var C = hip(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / C, uy = (b[1] - a[1]) / C, an = Math.atan2(uy, ux) * 180 / Math.PI, m = Q(Ls / 2, 0), nx, ny; ult = b; if (an > 90.5) an -= 180; if (an < -89.5) an += 180; if (Math.abs(Math.abs(an) - 90) < 1) an = -90;
      D.cheio([[b[0], b[1]], [b[0] - ux * 2.6 - uy * 0.9, b[1] - uy * 2.6 + ux * 0.9], [b[0] - ux * 2.6 + uy * 0.9, b[1] - uy * 2.6 - ux * 0.9]], "#000");
      nx = Math.sin(an * Math.PI / 180); ny = -Math.cos(an * Math.PI / 180); var tx = (desce ? "DESCE" : "SOBE") + " i = " + br(i, 2) + "%", hh = 2.2; while (hh > 1.6 && larg(tx, hh) > C - 3) hh -= 0.1; D.texto(m[0] + nx * 1.1, m[1] + ny * 1.1, tx, hh, { al: "C", rot: an, semCaixa: true }); var t2 = br(Ls, 2) + " m, h = " + br(h, 2) + " m"; if (C > larg(t2, hh)) D.texto(m[0] - nx * (hh + 0.9), m[1] - ny * (hh + 0.9), t2, hh, { al: "C", rot: an, semCaixa: true });
    });
    /* segmento em curva: o contorno, o eixo com a seta e os textos no meio do arco */
    function arco(l, q) {
      var C = K.centro, ex = K.ex, ey = K.ey, ri = K.raio, W1 = l.largura, N = Math.max(4, Math.ceil(l.da / 0.08)), i1, De = [], Dd = [], Ei = [], h = H / n;
      function p(ro, a) { return M.P(C.x + ro * (Math.cos(a) * ex[0] + Math.sin(a) * ey[0]), C.z + ro * (Math.cos(a) * ex[1] + Math.sin(a) * ey[1])); }
      for (i1 = 0; i1 <= N; i1++) { var a = l.a0 + l.da * i1 / N; De.push(p(ri + W1, a)); Dd.push(p(ri, a)); Ei.push(p(ri + W1 / 2, a)); }
      D.poli(De.concat(Dd.slice().reverse()), cam, true); if (!q) D.circ(Ei[0][0], Ei[0][1], 0.9, "ARQ-FINA"); for (i1 = 0; i1 < N; i1++) D.linha(Ei[i1][0], Ei[i1][1], Ei[i1 + 1][0], Ei[i1 + 1][1], "ARQ-FINA");
      var b = Ei[N], a0 = Ei[N - 1], Cc = hip(b[0] - a0[0], b[1] - a0[1]) || 1, ux = (b[0] - a0[0]) / Cc, uy = (b[1] - a0[1]) / Cc; D.cheio([[b[0], b[1]], [b[0] - ux * 2.6 - uy * 0.9, b[1] - uy * 2.6 + ux * 0.9], [b[0] - ux * 2.6 + uy * 0.9, b[1] - uy * 2.6 - ux * 0.9]], "#000");
      var am = l.a0 + l.da / 2, m1 = p(ri + W1 * 0.78, am), m2 = p(ri + W1 * 0.28, am), t1 = p(ri + W1 / 2, am - 0.05), t2 = p(ri + W1 / 2, am + 0.05), an = Math.atan2(t2[1] - t1[1], t2[0] - t1[0]) * 180 / Math.PI; if (an > 90.5) an -= 180; if (an < -89.5) an += 180;
      var corda = hip(Ei[N][0] - Ei[0][0], Ei[N][1] - Ei[0][1]), tx = (desce ? "DESCE" : "SOBE") + " i = " + br(i, 2) + "%", tz = br(Ls, 2) + " m, h = " + br(h, 2) + " m"; if (corda > larg(tx, 1.8)) D.texto(m1[0], m1[1], tx, 1.8, { al: "C", rot: an, meio: true, semCaixa: true }); if (corda > larg(tz, 1.8)) D.texto(m2[0], m2[1], tz, 1.8, { al: "C", rot: an, meio: true, semCaixa: true });
    }
    arr(R.patamares).forEach(function (p) { D.poli(p.pts.map(function (q) { return M.P(q.x, q.z); }), cam, true); });
    void ult; return { inclinacao: i, comprimento: Ls * n, segmentos: n, largura: W, desnivel: H, texto: [n + (n > 1 ? " segmentos" : " segmento") + " de " + br(Ls, 2) + " m", "inclinação " + br(i, 2) + "%", "desnível " + br(H, 2) + " m, largura " + br(W, 2) + " m"], caixa: c };
  }
  var EscadaPlanta = { escada: escada, rampa: rampa, doPavimento: doPavimento, eixo: eixo, base: base, desnivel: desnivel };
  global.EscadaPlanta = EscadaPlanta;
  if (typeof module !== "undefined" && module.exports) module.exports = EscadaPlanta;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
