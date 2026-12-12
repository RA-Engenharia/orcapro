/* =====================================================================
 * infesgotoaud.js — AUDITOR DE INTERFERENCIA da rede de esgoto (INF-7, NativBIM Infra). Motor puro ES5, Node-testavel.
 * Cruza as tubulacoes da rede de esgoto com a rede de agua (js/infrede.js) e com o eixo das ruas (js/infeixo.js) — e com qualquer outra rede que entregue a mesma lista de tubulacoes.
 *   TUBULACAO = { rede, id, a:{x,z,fundo}, b:{x,z,fundo}, dExt (m) }   (fundo = cota da geratriz INFERIOR externa; o topo e fundo + dExt; x,z em planta)
 *   CRUZAMENTO (as duas retas se cruzam em planta): no ponto do cruzamento le-se a cota dos dois tubos (interpolada pelo comprimento em planta);
 *      folga vertical = menor distancia entre a parede de um e a do outro (negativa = os tubos se ocupam: COLISAO).
 *   PROXIMIDADE (nao se cruzam): afastamento horizontal = distancia em planta menos os dois raios (parede a parede).
 * Os afastamentos minimos (vertical e horizontal) sao ENTRADAS do projetista (NBR 9649 / concessionaria): sem numero informado, so a colisao fisica e acusada e a pendencia aparece.
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r3(v) { return Math.round(v * 1000) / 1000; }

  /* a partir do resultado de InfEsgoto.calcular: o fundo e a geratriz inferior INTERNA; espParede (m) soma na parede para a face externa */
  function tubulacoesEsgoto(res, nos, opc) {
    opc = opc || {}; var esp = num(opc.espParede, 0), pos = {}; arr(nos).forEach(function (n) { pos[String(n.id)] = n; });
    return arr(res && res.listaTrechos).map(function (r) {
      var a = pos[r.de], b = pos[r.para];
      return { rede: "esgoto", id: r.id, a: { x: a.x, z: a.z, fundo: r.cotaFundoMont - esp }, b: { x: b.x, z: b.z, fundo: r.cotaFundoJus - esp }, dExt: r.diam / 1000 + 2 * esp };
    });
  }
  /* rede de agua (js/infrede.js): tubo enterrado com a geratriz inferior em cota do terreno - prof */
  function tubulacoesAgua(m, prof, opc) {
    opc = opc || {}; var esp = num(opc.espParede, 0), ix = {}, p = num(prof, NaN);
    if (!isFinite(p)) return [];
    arr(m && m.nos).forEach(function (n) { ix[n.id] = n; });
    return arr(m && m.trechos).filter(function (t) { return t.tipo === "tubo" && ix[t.de] && ix[t.para]; }).map(function (t) {
      var a = ix[t.de], b = ix[t.para];
      return { rede: "agua", id: t.id, a: { x: a.x, z: a.z, fundo: a.cota - p }, b: { x: b.x, z: b.z, fundo: b.cota - p }, dExt: num(t.diam, 0) / 1000 + 2 * esp };
    });
  }
  /* interseccao de segmentos em planta: {t,u,x,z} ou null (inclui toque nas pontas) */
  function cruza(A, B) {
    var rx = A.b.x - A.a.x, rz = A.b.z - A.a.z, sx = B.b.x - B.a.x, sz = B.b.z - B.a.z, den = rx * sz - rz * sx;
    if (Math.abs(den) < 1e-12) return null;
    var qx = B.a.x - A.a.x, qz = B.a.z - A.a.z, t = (qx * sz - qz * sx) / den, u = (qx * rz - qz * rx) / den;
    if (t < -1e-9 || t > 1 + 1e-9 || u < -1e-9 || u > 1 + 1e-9) return null;
    return { t: Math.max(0, Math.min(1, t)), u: Math.max(0, Math.min(1, u)), x: A.a.x + rx * t, z: A.a.z + rz * t };
  }
  function ptSeg(px, pz, a, b) {
    var dx = b.x - a.x, dz = b.z - a.z, L2 = dx * dx + dz * dz, t = L2 > 0 ? ((px - a.x) * dx + (pz - a.z) * dz) / L2 : 0; t = Math.max(0, Math.min(1, t));
    var qx = a.x + dx * t, qz = a.z + dz * t; return { d: Math.sqrt((px - qx) * (px - qx) + (pz - qz) * (pz - qz)), t: t, x: qx, z: qz };
  }
  /* par mais proximo (nao cruzado): entre os 4 pontos das pontas */
  function maisProximo(A, B) {
    var c = [], q;
    q = ptSeg(A.a.x, A.a.z, B.a, B.b); c.push({ d: q.d, ta: 0, tb: q.t, x: (A.a.x + q.x) / 2, z: (A.a.z + q.z) / 2 });
    q = ptSeg(A.b.x, A.b.z, B.a, B.b); c.push({ d: q.d, ta: 1, tb: q.t, x: (A.b.x + q.x) / 2, z: (A.b.z + q.z) / 2 });
    q = ptSeg(B.a.x, B.a.z, A.a, A.b); c.push({ d: q.d, ta: q.t, tb: 0, x: (B.a.x + q.x) / 2, z: (B.a.z + q.z) / 2 });
    q = ptSeg(B.b.x, B.b.z, A.a, A.b); c.push({ d: q.d, ta: q.t, tb: 1, x: (B.b.x + q.x) / 2, z: (B.b.z + q.z) / 2 });
    c.sort(function (p, r) { return p.d - r.d; }); return c[0];
  }
  function fundoEm(T, t) { return T.a.fundo + (T.b.fundo - T.a.fundo) * t; }
  function dist(a, b) { return Math.sqrt((b.x - a.x) * (b.x - a.x) + (b.z - a.z) * (b.z - a.z)); }

  /* conjA x conjB (listas de tubulacoes); crit = { distVert, distHor, distEixoMin }; opc.eixos = [{id, pol:[{x,z}]}] para medir o afastamento do eixo (so em conjA) */
  function auditar(conjA, conjB, crit, opc) {
    crit = crit || {}; opc = opc || {};
    var dv = num(crit.distVert, null), dh = num(crit.distHor, null), de = num(crit.distEixoMin, null), conf = [], pend = [], i, j, pares = 0, cruz = 0;
    if (dv == null) pend.push("Informar o afastamento VERTICAL minimo entre redes (NBR 9649 / concessionaria): so a colisao fisica foi acusada.");
    if (dh == null) pend.push("Informar o afastamento HORIZONTAL minimo entre redes (NBR 9649 / concessionaria): a proximidade nao foi avaliada.");
    arr(conjA).forEach(function (A) {
      arr(conjB).forEach(function (B) {
        pares++;
        var c = cruza(A, B), DA = A.dExt, DB = B.dExt;
        if (c) {
          cruz++;
          var fa = fundoEm(A, c.t), fb = fundoEm(B, c.u), ta = fa + DA, tb = fb + DB, gap, pos;
          if (fa >= tb) { gap = fa - tb; pos = A.rede + " acima"; } else if (fb >= ta) { gap = fb - ta; pos = A.rede + " abaixo"; } else { gap = -(Math.min(ta, tb) - Math.max(fa, fb)); pos = "ocupam o mesmo nivel"; }
          var colide = gap < 0, abaixo = dv != null && gap < dv - 1e-9;
          conf.push({ tipo: colide ? "colisao" : "cruzamento", a: A.rede + ":" + A.id, b: B.rede + ":" + B.id, x: r3(c.x), z: r3(c.z), vertical: r3(gap), horizontal: 0, posicao: pos, cotaA: r3(fa), cotaB: r3(fb), conflito: colide || abaixo,
            mensagem: "Cruzamento " + A.rede + " " + A.id + " x " + B.rede + " " + B.id + " em (" + r3(c.x) + "; " + r3(c.z) + "): " + pos + ", folga vertical " + r3(gap) + " m" + (colide ? " (COLISAO)" : (abaixo ? " (abaixo do minimo " + dv + " m)" : "")) });
        } else {
          var p = maisProximo(A, B), clr = p.d - (DA + DB) / 2;
          if (dh != null && clr < dh - 1e-9) {
            var fa2 = fundoEm(A, p.ta), fb2 = fundoEm(B, p.tb);
            conf.push({ tipo: "proximidade", a: A.rede + ":" + A.id, b: B.rede + ":" + B.id, x: r3(p.x), z: r3(p.z), vertical: r3(Math.abs(fa2 - fb2)), horizontal: r3(clr), conflito: true,
              mensagem: "Proximidade " + A.rede + " " + A.id + " e " + B.rede + " " + B.id + " perto de (" + r3(p.x) + "; " + r3(p.z) + "): afastamento horizontal " + r3(clr) + " m (parede a parede) abaixo do minimo " + dh + " m" });
          }
        }
      });
    });
    /* afastamento do eixo (informativo; conflito so com o minimo informado) */
    var eixo = [];
    arr(opc.eixos).forEach(function (E) {
      arr(conjA).forEach(function (A) {
        var L = dist(A.a, A.b), n = Math.max(2, Math.ceil(L)), k, mn = Infinity, mx = -Infinity, lado = 0;
        for (k = 0; k <= n; k++) {
          var f = k / n, x = A.a.x + (A.b.x - A.a.x) * f, z = A.a.z + (A.b.z - A.a.z) * f, best = Infinity, sg = 0, q;
          for (q = 0; q + 1 < arr(E.pol).length; q++) { var s = ptSeg(x, z, E.pol[q], E.pol[q + 1]); if (s.d < best) { best = s.d; var tx = E.pol[q + 1].x - E.pol[q].x, tz = E.pol[q + 1].z - E.pol[q].z; sg = (tx * (z - s.z) - tz * (x - s.x)) >= 0 ? 1 : -1; } }
          if (best < mn) mn = best; if (best > mx) mx = best; lado += sg;
        }
        if (!isFinite(mn)) return;
        var viol = de != null && mn - A.dExt / 2 < de - 1e-9;
        eixo.push({ tubo: A.rede + ":" + A.id, eixo: E.id, min: r3(mn), max: r3(mx), lado: lado > 0 ? "esquerda" : (lado < 0 ? "direita" : "sobre o eixo"), conflito: viol });
        if (viol) conf.push({ tipo: "eixo", a: A.rede + ":" + A.id, b: "eixo:" + E.id, x: null, z: null, vertical: null, horizontal: r3(mn - A.dExt / 2), conflito: true, mensagem: "Tubo " + A.id + " a " + r3(mn - A.dExt / 2) + " m do eixo " + E.id + " (minimo informado " + de + " m)" });
      });
    });
    if (arr(opc.eixos).length && de == null) pend.push("Informar o afastamento minimo ao eixo da rua (concessionaria / projeto de vias) para acusar conflito com o eixo: o afastamento medido e so informativo.");
    var conflitos = conf.filter(function (c) { return c.conflito; });
    return { ok: true, conflitos: conflitos, todos: conf, eixo: eixo, pendencias: pend, resumo: { pares: pares, cruzamentos: cruz, conflitos: conflitos.length, colisoes: conf.filter(function (c) { return c.tipo === "colisao"; }).length } };
  }
  var Aud = { VERSAO: 1, tubulacoesEsgoto: tubulacoesEsgoto, tubulacoesAgua: tubulacoesAgua, auditar: auditar, cruza: cruza };
  global.InfEsgotoAud = Aud;
  if (typeof module !== "undefined" && module.exports) module.exports = Aud;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
