/* =====================================================================
 * infdrendet.js - RESERVATORIO DE DETENCAO (INF-6, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testavel.            global InfDrenDet
 * 1) CURVA COTA x VOLUME EXATA a partir da superficie do terreno (a mesma estrutura S do js/bimterreno.js / js/infsuperficie.js): para cada triangulo, a parte dentro da regiao
 *    (poligono; sem poligono, o triangulo inteiro) e a parte com agua (cota da lamina h acima do terreno) e recortada por Sutherland-Hodgman; como a profundidade d = h - z(x,z) e LINEAR no
 *    triangulo, o volume da peca = area x d(centroide) (exato, o mesmo principio de InfSuperficie.volumeEntre). Area do espelho = soma das pecas molhadas.
 * 2) ESTRUTURA DE SAIDA: orificios (HEC-22 eq. 10.23, p. 204: Q = Co A raiz(2 g H), Co = 0,6 borda viva) e vertedores retangulares (eq. 10.32, p. 209: Q = Cw L raiz(2 g) H^1,5, Cw = 0,37 tipico,
 *    faixa 0,27 a 0,38). Orificio so parcialmente coberto (lamina entre a geratriz inferior e a superior): aproximacao com a AREA MOLHADA e a carga ate o centroide dela (nao e do HEC-22; marcada no resultado).
 *    Sem influencia de nivel de jusante (saida livre): pendencia declarada.
 * 3) ROUTING POR PULS (storage-indication; HEC-22 eq. 10.45, p. 226): (2 S2/dt + O2) = (I1 + I2) + (2 S1/dt - O1), O = f(h), S = f(h).
 * ENTRADAS (sem valor padrao): hidrograma de entrada, curva de volume, estrutura de saida. Cota de transbordo (crista) e entrada; acima dela o volume e sangrado como EXTRAVASAMENTO (registrado).
 * ===================================================================== */
(function (global) {
  "use strict";
  var G = 9.80665;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function Tab() { return global.InfDrenTabelas || (typeof require === "function" ? require("./infdrentabelas.js") : null); }

  /* ---------------------------------------------------------------- recorte de poligonos */
  function areaPol(p) { var a = 0, i; for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length]; a += p[i][0] * q[1] - q[0] * p[i][1]; } return a / 2; }
  function centroPol(p) { var a = 0, cx = 0, cz = 0, i; for (i = 0; i < p.length; i++) { var q = p[(i + 1) % p.length], c = p[i][0] * q[1] - q[0] * p[i][1]; a += c; cx += (p[i][0] + q[0]) * c; cz += (p[i][1] + q[1]) * c; } if (Math.abs(a) < 1e-14) return null; return [cx / (3 * a), cz / (3 * a)]; }
  /* recorta o poligono `sub` pelo semi-plano f(x,z) >= 0 (f linear: fn(p) devolve o valor) */
  function cortaSemi(sub, fn) {
    var out = [], i, n = sub.length; if (!n) return out;
    for (i = 0; i < n; i++) {
      var a = sub[i], b = sub[(i + 1) % n], fa = fn(a), fb = fn(b);
      if (fa >= 0) out.push(a);
      if ((fa >= 0) !== (fb >= 0)) { var t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); }
    }
    return out;
  }
  /* recorta `sub` pelo poligono CONVEXO `clip` (anti-horario ou horario: normaliza) */
  function cortaConvexo(sub, clip) {
    var c = areaPol(clip) < 0 ? clip.slice().reverse() : clip, out = sub, i;
    for (i = 0; i < c.length && out.length; i++) {
      var a = c[i], b = c[(i + 1) % c.length], ex = b[0] - a[0], ez = b[1] - a[1];
      out = cortaSemi(out, function (p) { return ex * (p[1] - a[1]) - ez * (p[0] - a[0]); });
    }
    return out;
  }
  /* para um triangulo da superficie (tri = [[x,z,y]x3]) e a regiao (poligono qualquer ou null), devolve as pecas da regiao dentro do triangulo */
  function pecaDoTriangulo(tri, regiao) {
    var xz = tri.map(function (q) { return [q[0], q[1]]; });
    if (!regiao) return xz;
    return cortaConvexo(regiao, xz);   /* o poligono (qualquer) recortado pelo triangulo (convexo): a area da peca e correta mesmo com regiao concava */
  }
  /* cota do plano do triangulo no ponto (x,z) */
  function planoTri(tri) {
    var a = tri[0], b = tri[1], c = tri[2], ux = b[0] - a[0], uz = b[1] - a[1], uy = b[2] - a[2], vx = c[0] - a[0], vz = c[1] - a[1], vy = c[2] - a[2], det = ux * vz - uz * vx;
    var gx = (uy * vz - vy * uz) / det, gz = (ux * vy - vx * uy) / det;
    return function (x, z) { return a[2] + gx * (x - a[0]) + gz * (z - a[1]); };
  }
  /* volume e area do espelho da lamina de cota h (m) sobre a superficie S, dentro da regiao */
  function volumeEm(S, regiao, h) {
    var vol = 0, area = 0, areaReg = 0;
    arr(S.T).forEach(function (t) {
      var tri = [S.P[t[0]], S.P[t[1]], S.P[t[2]]], peca = pecaDoTriangulo(tri, regiao); if (peca.length < 3) return;
      var z = planoTri(tri), a0 = Math.abs(areaPol(peca)); areaReg += a0;
      var mol = cortaSemi(peca, function (p) { return h - z(p[0], p[1]); }); if (mol.length < 3) return;
      var am = Math.abs(areaPol(mol)), c = centroPol(mol); if (!c || !(am > 0)) return;
      vol += am * (h - z(c[0], c[1])); area += am;
    });
    return { vol: vol, area: area, areaRegiao: areaReg };
  }
  /* curva cota x volume para a lista de cotas (ou de zmin a zmax em n passos) */
  function curvaVolume(S, regiao, cotas, passos) {
    if (!S || !S.ok) return { ok: false, motivo: "Sem superficie do terreno." };
    var h0 = S.zmin, h1 = S.zmax, hs = arr(cotas).length ? cotas.slice() : (function () { var o = [], k, n = Math.max(2, passos || 20); for (k = 0; k <= n; k++) o.push(h0 + (h1 - h0) * k / n); return o; })();
    hs.sort(function (a, b) { return a - b; });
    var pts = hs.map(function (h) { var r = volumeEm(S, regiao, h); return { h: h, S: r.vol, A: r.area }; });
    return { ok: true, pts: pts, areaRegiao: volumeEm(S, regiao, h0).areaRegiao };
  }
  function interp(pts, key, x, k2) { /* pts crescentes em k2; devolve key em x */
    var n = pts.length, i; if (x <= pts[0][k2]) return pts[0][key]; if (x >= pts[n - 1][k2]) return pts[n - 1][key];
    for (i = 0; i + 1 < n; i++) if (x <= pts[i + 1][k2]) { var f = (x - pts[i][k2]) / (pts[i + 1][k2] - pts[i][k2] || 1); return pts[i][key] + (pts[i + 1][key] - pts[i][key]) * f; }
    return pts[n - 1][key];
  }
  function volumeDeCota(curva, h) { return interp(curva.pts, "S", h, "h"); }

  /* ---------------------------------------------------------------- estrutura de saida */
  /* est = { orificios:[{ cota (geratriz inferior), diam (m) | area (m2, centro), Co }], vertedores:[{ cota (soleira), L (m), Cw }] } ; h = cota da lamina */
  function vazaoOrificio(o, h) {
    var Co = num(o.Co, Tab().dados.coefHidraulicos.coOrificio.valor), D = num(o.diam, NaN);
    if (!fin(D) || !(D > 0)) { var A = num(o.area, 0), H = h - num(o.cota, 0) - 0; return A > 0 && H > 0 ? Co * A * Math.sqrt(2 * G * H) : 0; }   /* area dada: o cota e o CENTRO */
    var y = h - o.cota; if (!(y > 0)) return 0;
    if (y >= D) return Co * Math.PI * D * D / 4 * Math.sqrt(2 * G * (y - D / 2));      /* afogado: HEC-22 eq. 10.23, carga ate o centro */
    var th = 2 * Math.acos(1 - 2 * y / D), A2 = D * D * (th - Math.sin(th)) / 8, zc = o.cota + centroideMolhado(D, y);   /* parcial: aproximacao (area molhada, carga ao centroide) */
    var H2 = h - zc; return H2 > 0 ? Co * A2 * Math.sqrt(2 * G * H2) : 0;
  }
  function centroideMolhado(D, y) { /* altura do centroide do segmento circular molhado acima da geratriz inferior (numerico) */
    var n = 400, s = 0, m = 0, k, dy = y / n; for (k = 0; k < n; k++) { var yy = (k + 0.5) * dy, w = 2 * Math.sqrt(Math.max(0, (D / 2) * (D / 2) - (yy - D / 2) * (yy - D / 2))); s += w * dy; m += w * dy * yy; }
    return s > 0 ? m / s : 0;
  }
  function vazaoVertedor(v, h) { var Cw = num(v.Cw, Tab().dados.coefHidraulicos.cwVertedor.valor), H = h - v.cota; return H > 0 ? Cw * v.L * Math.sqrt(2 * G) * Math.pow(H, 1.5) : 0; }
  function vazaoSaida(est, h) { var q = 0; arr(est && est.orificios).forEach(function (o) { q += vazaoOrificio(o, h); }); arr(est && est.vertedores).forEach(function (v) { q += vazaoSaidaV(v, h); }); return q; }
  function vazaoSaidaV(v, h) { return vazaoVertedor(v, h); }

  /* ---------------------------------------------------------------- Puls */
  /* hid = { dt (s), q:[m3/s] } ; curva = { pts:[{h,S}] } ; est ; opc = { h0, cotaTransbordo, passoH } */
  function puls(hid, curva, est, opc) {
    opc = opc || {}; var dt = num(hid && hid.dt, NaN), I = arr(hid && hid.q), av = [];
    if (!(dt > 0) || !I.length) return { ok: false, motivo: "Hidrograma de entrada sem passo ou sem vazoes." };
    if (!curva || !curva.pts || curva.pts.length < 2) return { ok: false, motivo: "Sem curva cota x volume." };
    if (!arr(est && est.orificios).length && !arr(est && est.vertedores).length) return { ok: false, motivo: "Sem estrutura de saida (orificio ou vertedor)." };
    var hmin = curva.pts[0].h, hmax = num(opc.cotaTransbordo, curva.pts[curva.pts.length - 1].h), tab = [];
    function psiDe(h) { return 2 * volumeDeCota(curva, h) / dt + vazaoSaida(est, h); }
    /* psi cresce com h: inversao exata por bissecao (sem tabela interpolada: o orificio e muito nao linear perto do fundo) */
    function deH(psi) { var lo = hmin, hi = hmax, q, m; for (q = 0; q < 80; q++) { m = (lo + hi) / 2; if (psiDe(m) < psi) lo = m; else hi = m; } return (lo + hi) / 2; }
    var psiTop = psiDe(hmax); tab = [{ h: hmax, S: volumeDeCota(curva, hmax), O: vazaoSaida(est, hmax), psi: psiTop }];
    var h0 = num(opc.h0, hmin), S1 = volumeDeCota(curva, h0), O1 = vazaoSaida(est, h0), I1 = I[0] > 0 ? 0 : 0;
    var res = { t: [0], h: [h0], S: [S1], O: [O1], I: [I[0]] }, extrav = 0, nSteps = I.length + (opc.extra == null ? 20000 : opc.extra), j, cum = { in: 0, out: 0 };
    var Iant = I[0] || 0, pico = { in: I[0] || 0, out: O1, h: h0 };
    for (j = 1; j < nSteps; j++) {
      var Ij = j < I.length ? I[j] : 0, rhs = Iant + Ij + 2 * S1 / dt - O1, psiMax = psiTop, h2, S2, O2;
      if (rhs > psiMax) { /* acima da cota de transbordo: o excedente de volume sai por cima (extravasa) */
        h2 = hmax; S2 = tab[tab.length - 1].S; O2 = tab[tab.length - 1].O; extrav += Math.max(0, (rhs - psiMax)) * dt / 2; }
      else { h2 = deH(rhs); S2 = volumeDeCota(curva, h2); O2 = vazaoSaida(est, h2); }
      cum.in += (Iant + Ij) / 2 * dt; cum.out += (O1 + O2) / 2 * dt;
      res.t.push(j * dt); res.h.push(h2); res.S.push(S2); res.O.push(O2); res.I.push(Ij);
      if (Ij > pico.in) pico.in = Ij; if (O2 > pico.out) { pico.out = O2; pico.h = h2; }
      Iant = Ij; S1 = S2; O1 = O2;
      if (j >= I.length && O1 < 1e-5) break;
    }
    var hMax = Math.max.apply(null, res.h), Smax = Math.max.apply(null, res.S);
    if (extrav > 0) av.push("A lamina chegou a cota de transbordo (" + hmax.toFixed(2) + " m): extravasamento de " + extrav.toFixed(1) + " m3.");
    return { ok: true, t: res.t, h: res.h, S: res.S, O: res.O, I: res.I, dt: dt, picoEntrada: pico.in, picoSaida: pico.out, amortecimento: pico.in > 0 ? 1 - pico.out / pico.in : 0, hMax: hMax, volumeMax: Smax,
      volEntrou: cum.in, volSaiu: cum.out, volFinal: res.S[res.S.length - 1], volInicial: volumeDeCota(curva, h0), extravasado: extrav, extravasa: extrav > 0, avisos: av, tabela: tab,
      metodo: "Puls (storage-indication), HEC-22 eq. 10.45, p. 226: 2S/dt + O = (I1 + I2) + (2 S1/dt - O1)" };
  }
  /* volume de detencao necessario para um pico de saida alvo (m3 entre o pico e a lamina que da Qalvo), por bissecao na cota de soleira do orificio e de diametro: devolve a cota e o volume do pico routado */
  function dimensionarOrificio(hid, curva, orif, Qalvo, opc) {
    opc = opc || {}; var lo = 0.02, hi = 2.0, k, D, r;
    for (k = 0; k < 60; k++) { D = (lo + hi) / 2; r = puls(hid, curva, { orificios: [Object.assign({}, orif, { diam: D })], vertedores: arr(opc.vertedores) }, opc); if (!r.ok) return r; if (r.picoSaida > Qalvo) hi = D; else lo = D; }
    D = (lo + hi) / 2; r = puls(hid, curva, { orificios: [Object.assign({}, orif, { diam: D })], vertedores: arr(opc.vertedores) }, opc); r.diamOrificio = D; return r;
  }
  var API = { VERSAO: 1, G: G, volumeEm: volumeEm, curvaVolume: curvaVolume, volumeDeCota: volumeDeCota, vazaoOrificio: vazaoOrificio, vazaoVertedor: vazaoVertedor, vazaoSaida: vazaoSaida, puls: puls, dimensionarOrificio: dimensionarOrificio, areaPol: areaPol, cortaConvexo: cortaConvexo };
  global.InfDrenDet = API; if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
