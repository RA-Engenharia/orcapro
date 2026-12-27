/* =====================================================================
 * concescadadesenho.js — desenhos (SVG) e o contorno da escada para o 3D. Motor PURO (ES5): recebe o resultado do
 * ConcEscada. Coordenadas em cm: x ao longo do vão (do eixo do apoio de baixo), y para cima a partir da face de baixo
 * do patamar (ou do apoio) de baixo.
 * ===================================================================== */
(function (global) {
  "use strict";

  function fmt(v, n) { n = n == null ? 0 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function svg(w, h, corpo, titulo) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + r1(w) + " " + r1(h) + '" width="' + r1(w) + '" height="' + r1(h) + '" role="img" aria-label="' + titulo + '" style="max-width:100%;height:auto;background:#fff">' + corpo + "</svg>"; }
  function texto(x, y, s, extra) { return '<text x="' + r1(x) + '" y="' + r1(y) + '" font-family="Arial, sans-serif" font-size="11" fill="#1d2733"' + (extra || ' text-anchor="middle"') + ">" + s + "</text>"; }
  function nb(phi) { return fmt(phi, phi % 1 ? 1 : 0); }

  /* face de baixo (no eixo da peça) e contorno completo da escada longitudinal */
  function geometria(res) {
    var a = res.a, b = res.b, p = res.p, e = res.e, n = res.n, h = res.h, L1 = (n - 1) * p, L = a + L1 + b, H = n * e, i;
    var tg = e / p, hv = h / res.cos;                      /* espessura medida na vertical, no lance */
    /* topo: patamar de baixo na cota 0 + h, degraus, patamar de cima em H + h */
    var topo = [[0, h]];
    if (a > 0) topo.push([a, h]);
    for (i = 0; i < n - 1; i++) { topo.push([a + i * p, h + (i + 1) * e]); topo.push([a + (i + 1) * p, h + (i + 1) * e]); }
    topo.push([a + L1, h + H]);
    if (b > 0) topo.push([L, h + H]);
    /* baixo: reta paralela à linha dos cantos internos, a h de espessura, quebrando nos patamares */
    var y0 = h - hv;                                       /* cota da face inclinada em x = a */
    var baixo = [], xq0 = a + (0 - y0) / tg, xq1 = a + (H - y0) / tg;
    if (a > 0) { baixo.push([0, 0]); baixo.push([Math.min(L, xq0), 0]); } else baixo.push([0, y0]);
    if (b > 0) { baixo.push([Math.min(L, xq1), H]); baixo.push([L, H]); } else baixo.push([L, y0 + L1 * tg]);
    return { L: L, L1: L1, H: H, topo: topo, baixo: baixo, contorno: topo.concat(baixo.slice().reverse()), y0: y0, tg: tg };
  }
  /* cota da face de baixo em x */
  function yBaixo(g, x) {
    var q = g.baixo, i;
    for (i = 1; i < q.length; i++) if (x <= q[i][0] + 1e-9) return q[i - 1][1] + (q[i][1] - q[i - 1][1]) * (x - q[i - 1][0]) / ((q[i][0] - q[i - 1][0]) || 1);
    return q[q.length - 1][1];
  }
  /* barra paralela à face de baixo, a `c` cm dela, do começo ao fim */
  function barraBaixo(g, c, cos) {
    return g.baixo.map(function (q, i) { var ultimo = i === g.baixo.length - 1; return [i === 0 ? q[0] + 2 : (ultimo ? q[0] - 2 : q[0]), q[1] + c / ((q[1] === (g.baixo[i + 1] || g.baixo[i - 1])[1]) ? 1 : cos)]; });
  }

  /* As barras de baixo e as de cima dos apoios, uma por trecho. ⚠ no canto REENTRANTE a barra dobrada junto da face é puxada para
     fora e arranca o cobrimento (empuxo ao vazio). Isso acontece embaixo, no encontro do lance com o patamar de cima, e em
     cima, no encontro com o patamar de baixo. Ali são duas barras que se cruzam: cada uma segue reta até a face oposta e
     corre junto dela até somar o comprimento de ancoragem. Nos outros dois cantos a dobra empurra para dentro e a barra passa. */
  function ancora(phi) { return 4 * phi; }                                            /* cm: 40 vezes a bitola */
  /* cotas das linhas no lance a c cm da face de baixo (cima = false) ou de cima do concreto liso, e o x onde cruzam a cota y */
  function noLance(g, res, c, cima) { var k = g.y0 + (cima ? res.h - c : c) / res.cos; return { y: function (x) { return k + (x - res.a) * g.tg; }, x: function (y) { return res.a + (y - k) / g.tg; } }; }
  function barrasBaixo(g, res, phi) {
    var c = res.cob + phi / 20, l = barraBaixo(g, c, res.cos); if (!(res.b > 0)) return [l];
    var bx = noLance(g, res, c, false), cm = noLance(g, res, c, true), lb = ancora(phi), yp = g.H + c, yt = g.H + res.h - c, xf = g.L - 2;
    var x1 = Math.min(bx.x(yt), xf), q = [x1, bx.y(x1)], reto1 = (x1 - bx.x(yp)) / res.cos, sobe = l.slice(0, l.length - 2).concat([q]);
    if (x1 < xf - 1 && lb > reto1) sobe.push([Math.min(xf, x1 + lb - reto1), yt]);
    var x2 = Math.max(cm.x(yp), res.a), reto2 = bx.x(yp) - x2, pat = [[x2, yp], [xf, yp]];
    if (lb > reto2) { var x3 = Math.max(res.a, x2 - (lb - reto2) * res.cos); pat.unshift([x3, cm.y(x3)]); }
    return [sobe, pat];
  }
  /* de cima, nos apoios, até 1/4 do vão */
  function barrasCima(g, res, phi) {
    var c = res.cob + phi / 20, lg = g.L / 4, bx = noLance(g, res, c, false), cm = noLance(g, res, c, true), lb = ancora(phi), yt = res.h - c, out = [], xl = Math.min(g.L - 2, res.a + g.L1);
    if (!(res.a > 0)) out.push([[2, cm.y(2)], [lg, cm.y(lg)]]);
    else if (lg <= res.a) out.push([[2, yt], [lg, yt]]);
    else {
      var xq = cm.x(yt), x1 = bx.x(yt), l1 = [[2, yt], [x1, yt]];                      /* a do patamar entra reta no lance até embaixo */
      if (lb > x1 - xq) { var xe = x1 + (lb - (x1 - xq)) * res.cos; l1.push([xe, bx.y(xe)]); }
      var x0 = Math.max(2, cm.x(c)), fim = Math.max(lg, xq + 10), l2 = [[x0, cm.y(x0)], [fim, cm.y(fim)]], r2 = (xq - x0) / res.cos;   /* a do lance desce reta no patamar */
      if (lb > r2 && x0 > 3) l2.unshift([Math.max(2, x0 - (lb - r2)), c]);
      out.push(l1, l2);
    }
    var yT = g.H + res.h - c, xk = cm.x(yT), xi = g.L - lg;
    if (!(res.b > 0)) out.push([[xi, cm.y(xi)], [xl, cm.y(xl)]]);
    else if (xi >= xk) out.push([[xi, yT], [g.L - 2, yT]]);
    else out.push([[xi, cm.y(xi)], [xk, yT], [g.L - 2, yT]]);
    return out;
  }

  function corteLongitudinal(res) {
    var g = geometria(res), k = Math.min(560 / g.L, 340 / (g.H + res.h + 20)), M = 40, W = g.L * k + 2 * M, Hh = (g.H + res.h) * k + 2 * M + 30;
    function X(x) { return M + x * k; }
    function Y(y) { return M + (g.H + res.h - y) * k; }
    function pts(l) { return l.map(function (q) { return r1(X(q[0])) + "," + r1(Y(q[1])); }).join(" "); }
    var c = '<polygon points="' + pts(g.contorno) + '" fill="#dbe2ea" stroke="#1d2733" stroke-width="1.2"/>';
    [[0, g.baixo[0][1]], [g.L, g.baixo[g.baixo.length - 1][1]]].forEach(function (s) { c += '<polygon points="' + [r1(X(s[0])) + "," + r1(Y(s[1])), r1(X(s[0]) - 9) + "," + r1(Y(s[1]) + 14), r1(X(s[0]) + 9) + "," + r1(Y(s[1]) + 14)].join(" ") + '" fill="#8b97a6"/>'; });
    var ar = res.armadura;
    if (ar) {
      barrasBaixo(g, res, ar.phi).forEach(function (l) { c += '<polyline fill="none" stroke="#c0392b" stroke-width="2" points="' + pts(l) + '"/>'; });
      var xm = g.L * 0.55;
      c += texto(X(xm), Y(yBaixo(g, xm)) + 24, "Ø" + nb(ar.phi) + " c/ " + fmt(ar.s, 1) + " (embaixo)", ' text-anchor="start"');
    }
    if (res.negativa) {
      barrasCima(g, res, res.negativa.phi).forEach(function (l) { c += '<polyline fill="none" stroke="#1b4f8a" stroke-width="2" points="' + pts(l) + '"/>'; });
      c += texto(X(2), Y(g.H + res.h) - 8, "Ø" + nb(res.negativa.phi) + " c/ " + fmt(res.negativa.s, 1) + " (em cima, apoios)", ' text-anchor="start"');
    }
    c += texto(W / 2, Hh - 26, "Vão " + fmt(g.L / 100, 2) + " m · " + res.n + " espelhos de " + fmt(res.e, 1) + " cm · piso " + fmt(res.p, 1) + " cm · laje " + fmt(res.h, 0) + " cm");
    if (res.distribuicao) c += texto(W / 2, Hh - 9, "Distribuição (atravessada): Ø" + nb(res.distribuicao.phi) + " c/ " + fmt(res.distribuicao.s, 1));
    return svg(W, Hh, c, "Corte da escada");
  }

  /* corte na largura (transversal) ou o degrau em balanço */
  function corteLargura(res) {
    var balanco = res.tipo === "degraus", L = res.L, h = res.h, k = 420 / L, M = 50, W = 420 + 2 * M, Y0 = 50, esp = Math.max(14, h * k), Hh = Y0 + esp + 80;
    var c = '<rect x="' + M + '" y="' + Y0 + '" width="420" height="' + r1(esp) + '" fill="#dbe2ea" stroke="#1d2733"/>';
    c += '<rect x="' + (M - 18) + '" y="' + (Y0 - 14) + '" width="18" height="' + r1(esp + 40) + '" fill="#8b97a6"/>';
    if (!balanco) c += '<rect x="' + (M + 420) + '" y="' + (Y0 - 14) + '" width="18" height="' + r1(esp + 40) + '" fill="#8b97a6"/>';
    var ar = res.armadura, y = balanco ? Y0 + esp * res.cob / h : Y0 + esp - esp * res.cob / h;
    if (ar) c += '<line x1="' + (M - (balanco ? 16 : 6)) + '" y1="' + r1(y) + '" x2="' + (M + 420 + (balanco ? -6 : 6)) + '" y2="' + r1(y) + '" stroke="#c0392b" stroke-width="2.5"/>' +
      texto(M + 210, balanco ? Y0 - 8 : Y0 + esp + 18, balanco ? ar.n + " Ø" + nb(ar.phi) + " em cima, em cada degrau" : "Ø" + nb(ar.phi) + " c/ " + fmt(ar.s, 1) + " (embaixo, na largura)");
    if (balanco) c += '<line x1="' + (M + 420) + '" y1="10" x2="' + (M + 420) + '" y2="' + (Y0 - 4) + '" stroke="#1d2733"/><polygon points="' + (M + 420) + "," + Y0 + " " + (M + 415) + "," + (Y0 - 10) + " " + (M + 425) + "," + (Y0 - 10) + '" fill="#1d2733"/>' + texto(M + 410, 20, "2,5 kN", ' text-anchor="end"');
    c += texto(M + 210, Hh - 30, (balanco ? "Balanço " : "Vão ") + fmt(L / 100, 2) + " m · " + (balanco ? "degrau " + fmt(res.p, 0) + " × " + fmt(h, 0) + " cm" : "laje " + fmt(h, 0) + " cm"));
    if (res.distribuicao) c += texto(M + 210, Hh - 12, "Distribuição (ao longo da escada): Ø" + nb(res.distribuicao.phi) + " c/ " + fmt(res.distribuicao.s, 1));
    return svg(W, Hh, c, balanco ? "Degrau em balanço" : "Corte na largura");
  }

  /* diagrama de momento de cálculo */
  function momento(res) {
    var L = res.L / 100, pts = [], i, n = 60, max = res.M, balanco = res.tipo === "degraus";
    var W = 520, Hh = 190, M0 = 40, k = (W - 2 * M0) / L, ky = 110 / (max || 1);
    for (i = 0; i <= n; i++) {
      var x = L * i / n, m;
      if (balanco) m = max * Math.pow((L - x) / L, res.ponta ? 1 : 2);
      else if (res.tipo === "transversal") m = 4 * max * x * (L - x) / (L * L);
      else {
        var Ra = 0, tot = 0; res.trechos.forEach(function (t) { var Q = 1.4 * t.p * (t.x1 - t.x0); tot += Q; Ra += Q * (L - (t.x0 + t.x1) / 2) / L; });
        m = Ra * x; res.trechos.forEach(function (t) { var u = Math.min(t.x1, x) - t.x0; if (u > 0) m -= 1.4 * t.p * u * (x - t.x0 - u / 2); });
      }
      pts.push(r1(M0 + x * k) + "," + r1(40 + (balanco ? -m : m) * ky + (balanco ? 110 : 0)));
    }
    var eixo = balanco ? 150 : 40;
    var c = '<polygon points="' + M0 + "," + eixo + " " + pts.join(" ") + " " + (W - M0) + "," + eixo + '" fill="#cfe0f3" stroke="#1b4f8a"/><line x1="' + M0 + '" y1="' + eixo + '" x2="' + (W - M0) + '" y2="' + eixo + '" stroke="#1d2733"/>';
    c += texto(W / 2, 20, "Momento de cálculo: máximo " + fmt(max, 2) + (balanco ? " kN·m por degrau" : " kN·m por metro"));
    return svg(W, Hh, c, "Momento fletor");
  }

  function figuras(res) {
    return [res.tipo === "longitudinal" ? { titulo: "Corte com as barras", svg: corteLongitudinal(res) } : { titulo: res.tipo === "degraus" ? "Degrau engastado" : "Corte na largura", svg: corteLargura(res) }, { titulo: "Diagrama de momento", svg: momento(res) }];
  }

  var ConcEscadaDesenho = { geometria: geometria, yBaixo: yBaixo, barraBaixo: barraBaixo, barrasBaixo: barrasBaixo, barrasCima: barrasCima, figuras: figuras, corteLongitudinal: corteLongitudinal, corteLargura: corteLargura, momento: momento };
  global.ConcEscadaDesenho = ConcEscadaDesenho;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcEscadaDesenho;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
