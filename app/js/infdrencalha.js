/* =====================================================================
 * infdrencalha.js - CALHAS A PARTIR DO CORREDOR DA VIA                          global InfDrenCalha
 * Le o resultado do corredor (R.estacoes[].perfil.trechos, x/z/az/cotaEixo) e monta, por lado, a calha que
 * InfDrenSarjeta.varrer espera: pts{s,x,z,y} na linha da sarjeta junto ao meio-fio, Sx (queda da pista),
 * W (largura da sarjeta), a (depressao = (Sw - Sx) W), h (altura da face da guia).
 * NAO inventa: n, C e tempo de entrada vem em opts; se faltarem, ficam indefinidos e o varrer marca pendencia.
 * Largura de contribuicao padrao = pista + sarjeta + calcada do lado (tudo que escoa para a sarjeta); pode ser dada em opts.
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function trechosDoLado(perf, lado) { return perf.trechos.filter(function (t) { return lado > 0 ? t.off1 > 1e-9 && t.off0 >= -1e-9 : t.off0 < -1e-9 && t.off1 <= 1e-9; }); }
  /* lado: +1 direita, -1 esquerda. Devolve null se a secao do lado nao tem sarjeta. */
  function secaoDoLado(est, lado) {
    var perf = est.perfil; if (!perf || !perf.trechos) return null;
    var ts = trechosDoLado(perf, lado); if (!ts.length) return null;
    var ordem = lado > 0 ? ts : ts.slice().reverse();      /* do eixo para fora */
    var sj = null, mf = null, pistaW = 0, calcW = 0, Sx = null, i;
    for (i = 0; i < ordem.length; i++) {
      var t = ordem[i];
      if (t.cls === "sarjeta" && !sj) sj = t; else if (t.cls === "meio_fio" && !mf) mf = t;
      else if (t.cls === "pista" && !sj) { pistaW += t.larg; Sx = Math.abs(t.y1 - t.y0) / Math.max(t.larg, 1e-9); }
      else if (t.cls === "calcada") calcW += t.larg;
    }
    if (!sj) return null;
    var W = sj.larg, Sw = Math.abs(sj.y1 - sj.y0) / Math.max(W, 1e-9);
    /* linha da sarjeta: o ponto da sarjeta junto ao meio-fio = o mais baixo */
    var offB = lado > 0 ? sj.off1 : sj.off0, yB = lado > 0 ? sj.y1 : sj.y0;
    var hGuia = mf ? Math.abs(mf.y1 - mf.y0) : null;
    if (mf && !(hGuia > 1e-6)) { /* meio-fio de aresta vertical: altura pela maior diferenca entre os vertices */ var yy = []; if (mf.sub) mf.sub.forEach(function (p) { yy.push(p[1]); }); if (yy.length) hGuia = Math.max.apply(null, yy) - Math.min.apply(null, yy); }
    return { offB: offB, yB: yB, Sx: Sx, W: W, Sw: Sw, a: Math.max(0, (Sw - (Sx || 0)) * W), h: hGuia, pistaW: pistaW, sarjetaW: W, calcadaW: calcW };
  }
  /* opts: { n, C, tEntrada, largContrib (m, vence o padrao), lados:[1,-1], prefixo } */
  function deCorredor(R, opts) {
    opts = opts || {}; var est = (R && R.estacoes) || [], out = [], avisos = [], lados = opts.lados || [1, -1];
    lados.forEach(function (lado) {
      var pts = [], sec0 = null, ok = true, i;
      for (i = 0; i < est.length; i++) {
        var e = est[i]; if (!e || e.ok === false) continue;
        var sd = secaoDoLado(e, lado); if (!sd) { ok = false; continue; }
        if (!sec0) sec0 = sd;
        var nn = e.nn || [Math.cos(e.az), Math.sin(e.az)];
        pts.push({ s: e.s, x: e.x + nn[0] * sd.offB, z: e.z + nn[1] * sd.offB, y: sd.yB });
      }
      if (pts.length < 2 || !sec0) { avisos.push("Lado " + (lado > 0 ? "direito" : "esquerdo") + ": secao sem sarjeta; sem calha."); return; }
      var lc = fin(opts.largContrib) ? opts.largContrib : sec0.pistaW + sec0.sarjetaW + sec0.calcadaW;
      out.push({ id: (opts.prefixo || (R.id || "VIA")) + (lado > 0 ? "-D" : "-E"), lado: lado, pts: pts, Sx: sec0.Sx, W: sec0.W, a: sec0.a, h: sec0.h, n: opts.n, C: opts.C, tEntrada: opts.tEntrada, largContrib: lc });
    });
    return { calhas: out, avisos: avisos };
  }
  var API = { deCorredor: deCorredor, secaoDoLado: secaoDoLado };
  global.InfDrenCalha = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : this);
