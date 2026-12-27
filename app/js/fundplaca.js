/* =====================================================================
 * fundplaca.js — placa retangular sobre base elástica (Winkler) por elementos finitos. Motor PURO (ES5).
 * Elemento de placa de 4 nós e 12 graus de liberdade (Adini-Clough-Melosh), mola concentrada em cada nó, solver de
 * banda. Serve ao radier e, sem a base elástica, às paredes e tampas de reservatório. Unidades: m, kN, kN·m.
 *
 *   FundPlaca.resolver({ A, B, nx, ny, E (kPa), nu, h (m), kv (kN/m³), cargas:[{x,y,P,ax,by}], q (kN/m²),
 *                        qf(x, y) (kN/m², carga que varia: empuxo de água ou de terra), semDescolar,
 *                        fixos:[índice de nó com w = 0, ou { no, rx, ry } para também travar ∂w/∂x e ∂w/∂y] })
 *     → { nos:[{x,y,w,Mx,My,Mxy,p}], nx, ny, dx, dy, wMax, wMin, pMax, soltos, reacao, carga }
 *
 * Sinais: w positivo para BAIXO; M positivo traciona a face de BAIXO.
 * Conferido contra Timoshenko (placa apoiada) e Westergaard/Hertz (carga num ponto sobre base elástica).
 * ===================================================================== */
(function (global) {
  "use strict";

  /* termos do polinômio w = Σ c·x^i·y^j */
  var TERMOS = [[0, 0], [1, 0], [0, 1], [2, 0], [1, 1], [0, 2], [3, 0], [2, 1], [1, 2], [0, 3], [3, 1], [1, 3]];
  function pot(v, n) { return n < 0 ? 0 : Math.pow(v, n); }
  function w0(x, y) { return TERMOS.map(function (t) { return pot(x, t[0]) * pot(y, t[1]); }); }
  function wx(x, y) { return TERMOS.map(function (t) { return t[0] * pot(x, t[0] - 1) * pot(y, t[1]); }); }
  function wy(x, y) { return TERMOS.map(function (t) { return t[1] * pot(x, t[0]) * pot(y, t[1] - 1); }); }
  function curvaturas(x, y) {
    return [TERMOS.map(function (t) { return t[0] * (t[0] - 1) * pot(x, t[0] - 2) * pot(y, t[1]); }),
      TERMOS.map(function (t) { return t[1] * (t[1] - 1) * pot(x, t[0]) * pot(y, t[1] - 2); }),
      TERMOS.map(function (t) { return 2 * t[0] * t[1] * pot(x, t[0] - 1) * pot(y, t[1] - 1); })];
  }
  function inverter(M) {
    var n = M.length, A = M.map(function (l, i) { var c = l.slice(), k; for (k = 0; k < n; k++) c.push(k === i ? 1 : 0); return c; }), i, j, k;
    for (i = 0; i < n; i++) {
      var p = i; for (j = i + 1; j < n; j++) if (Math.abs(A[j][i]) > Math.abs(A[p][i])) p = j;
      var t = A[i]; A[i] = A[p]; A[p] = t;
      var d = A[i][i]; for (k = i; k < 2 * n; k++) A[i][k] /= d;
      for (j = 0; j < n; j++) if (j !== i && A[j][i]) { var f = A[j][i]; for (k = i; k < 2 * n; k++) A[j][k] -= f * A[i][k]; }
    }
    return A.map(function (l) { return l.slice(n); });
  }
  function mult(A, B) { return A.map(function (l) { return B[0].map(function (_, j) { var s = 0, k; for (k = 0; k < l.length; k++) s += l[k] * B[k][j]; return s; }); }); }
  function transp(A) { return A[0].map(function (_, j) { return A.map(function (l) { return l[j]; }); }); }

  /* rigidez de um elemento a × b (todos iguais na malha) e as matrizes de momento nos quatro cantos */
  function elemento(a, b, D, nu) {
    var cantos = [[0, 0], [a, 0], [a, b], [0, b]], C = [];
    cantos.forEach(function (c) { C.push(w0(c[0], c[1]), wx(c[0], c[1]), wy(c[0], c[1])); });
    var Ci = inverter(C), Db = [[D, D * nu, 0], [D * nu, D, 0], [0, 0, D * (1 - nu) / 2]];
    var g = [[-0.906179845938664, 0.236926885056189], [-0.538469310105683, 0.478628670499366], [0, 0.568888888888889], [0.538469310105683, 0.478628670499366], [0.906179845938664, 0.236926885056189]];
    var S = [], i, j;
    for (i = 0; i < 12; i++) { S.push([]); for (j = 0; j < 12; j++) S[i].push(0); }
    g.forEach(function (gx) {
      g.forEach(function (gy) {
        var x = a * (gx[0] + 1) / 2, y = b * (gy[0] + 1) / 2, peso = gx[1] * gy[1] * a * b / 4, Q = curvaturas(x, y), DQ = mult(Db, Q), r, s;
        for (r = 0; r < 12; r++) for (s = 0; s < 12; s++) S[r][s] += peso * (Q[0][r] * DQ[0][s] + Q[1][r] * DQ[1][s] + Q[2][r] * DQ[2][s]);
      });
    });
    var K = mult(transp(Ci), mult(S, Ci));
    var mom = cantos.map(function (c) { var M = mult(Db, mult(curvaturas(c[0], c[1]), Ci)); return M.map(function (l) { return l.map(function (v) { return -v; }); }); });
    return { K: K, momentos: mom };
  }

  /* Cholesky em banda (simétrica positiva definida): K[i][d] = K(i, i−d) */
  function resolverBanda(K, F, hbw) {
    var n = F.length, i, j, k;
    for (i = 0; i < n; i++) {
      var Li = K[i], jmin = Math.max(0, i - hbw);
      for (j = jmin; j <= i; j++) {
        var s = Li[i - j], Lj = K[j], k0 = Math.max(jmin, j - hbw);
        for (k = k0; k < j; k++) s -= Li[i - k] * Lj[j - k];
        if (i === j) { if (!(s > 0)) return null; Li[0] = Math.sqrt(s); }
        else Li[i - j] = s / Lj[0];
      }
    }
    var x = F.slice();
    for (i = 0; i < n; i++) { var si = x[i]; for (k = Math.max(0, i - hbw); k < i; k++) si -= K[i][i - k] * x[k]; x[i] = si / K[i][0]; }
    for (i = n - 1; i >= 0; i--) { var sj = x[i]; for (k = i + 1; k <= Math.min(n - 1, i + hbw); k++) sj -= K[k][k - i] * x[k]; x[i] = sj / K[i][0]; }
    return x;
  }

  function resolver(e) {
    var A = e.A, B = e.B, nx = e.nx, ny = e.ny, dx = A / nx, dy = B / ny, h = e.h, nu = e.nu == null ? 0.2 : e.nu;
    var D = e.E * h * h * h / (12 * (1 - nu * nu)), el = elemento(dx, dy, D, nu), kv = e.kv || 0, q = e.q || 0;
    var cols = nx + 1, nn = cols * (ny + 1), n = 3 * nn, hbw = 3 * (cols + 1) + 2, i, j, k, r, s;
    function no(ix, iy) { return iy * cols + ix; }
    var area = [], F = [], carga = 0;
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) area.push(dx * dy * (i === 0 || i === nx ? 0.5 : 1) * (j === 0 || j === ny ? 0.5 : 1));
    for (k = 0; k < n; k++) F.push(0);
    for (k = 0; k < nn; k++) { var qk = q + (e.qf ? e.qf(dx * (k % cols), dy * Math.floor(k / cols)) : 0); F[3 * k] += qk * area[k]; carga += qk * area[k]; }
    (e.cargas || []).forEach(function (c) {
      var m = 6, a, b;
      for (a = 0; a < m; a++) for (b = 0; b < m; b++) {   /* a carga do pilar espalha na área dele e cada ponto vai aos 4 nós em volta */
        var x = Math.min(A, Math.max(0, c.x + (c.ax || 0) * ((a + 0.5) / m - 0.5))), y = Math.min(B, Math.max(0, c.y + (c.by || 0) * ((b + 0.5) / m - 0.5))), P = c.P / (m * m);
        var ix = Math.min(nx - 1, Math.floor(x / dx)), iy = Math.min(ny - 1, Math.floor(y / dy)), u = x / dx - ix, v = y / dy - iy;
        F[3 * no(ix, iy)] += P * (1 - u) * (1 - v); F[3 * no(ix + 1, iy)] += P * u * (1 - v); F[3 * no(ix + 1, iy + 1)] += P * u * v; F[3 * no(ix, iy + 1)] += P * (1 - u) * v;
      }
      carga += c.P;
    });
    var solto = [], fixos = {}, x = null, it, nSoltos = 0;
    var giros = [];
    (e.fixos || []).forEach(function (f) { if (typeof f === "object") { fixos[f.no] = true; if (f.rx) giros.push(3 * f.no + 1); if (f.ry) giros.push(3 * f.no + 2); } else fixos[f] = true; });
    for (it = 0; it < 12; it++) {
      var K = []; for (k = 0; k < n; k++) K.push(new Float64Array(hbw + 1));
      for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
        var g = [no(i, j), no(i + 1, j), no(i + 1, j + 1), no(i, j + 1)];
        for (r = 0; r < 12; r++) { var gr = 3 * g[Math.floor(r / 3)] + r % 3; for (s = 0; s < 12; s++) { var gs = 3 * g[Math.floor(s / 3)] + s % 3; if (gs <= gr) K[gr][gr - gs] += el.K[r][s]; } }
      }
      for (k = 0; k < nn; k++) if (!solto[k]) K[3 * k][0] += kv * area[k];
      var Fm = F.slice();
      for (k = 0; k < nn; k++) if (fixos[k]) { K[3 * k][0] += 1e12; Fm[3 * k] = 0; }
      giros.forEach(function (g) { K[g][0] += 1e12; Fm[g] = 0; });
      x = resolverBanda(K, Fm, hbw);
      if (!x) return { ok: false, motivo: "O radier descola inteiro do solo: a resultante das cargas está fora da base." };
      var mudou = false; nSoltos = 0;
      if (!e.semDescolar && kv > 0) for (k = 0; k < nn; k++) { var s2 = x[3 * k] < -1e-9; if (s2 !== !!solto[k]) mudou = true; solto[k] = s2; if (s2) nSoltos++; }
      if (!mudou) break;
    }
    var nos = [], cont = [];
    for (j = 0; j <= ny; j++) for (i = 0; i <= nx; i++) { var w = x[3 * no(i, j)]; nos.push({ x: i * dx, y: j * dy, w: w, Mx: 0, My: 0, Mxy: 0, p: solto[no(i, j)] ? 0 : kv * w }); cont.push(0); }
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) {
      var g2 = [no(i, j), no(i + 1, j), no(i + 1, j + 1), no(i, j + 1)], u2 = [];
      for (r = 0; r < 12; r++) u2.push(x[3 * g2[Math.floor(r / 3)] + r % 3]);
      for (k = 0; k < 4; k++) {
        var M = el.momentos[k].map(function (l) { var s3 = 0, t; for (t = 0; t < 12; t++) s3 += l[t] * u2[t]; return s3; });
        nos[g2[k]].Mx += M[0]; nos[g2[k]].My += M[1]; nos[g2[k]].Mxy += M[2]; cont[g2[k]]++;
      }
    }
    var wMax = -Infinity, wMin = Infinity, pMax = 0, reacao = 0;
    nos.forEach(function (o, t) { o.Mx /= cont[t]; o.My /= cont[t]; o.Mxy /= cont[t]; wMax = Math.max(wMax, o.w); wMin = Math.min(wMin, o.w); pMax = Math.max(pMax, o.p); reacao += o.p * area[t]; });
    return { ok: true, nos: nos, nx: nx, ny: ny, dx: dx, dy: dy, area: area, D: D, wMax: wMax, wMin: wMin, pMax: pMax, soltos: nSoltos, reacao: reacao, carga: carga, iteracoes: it + 1 };
  }

  /* valor no ponto (x, y) por interpolação bilinear dos nós */
  function em(res, x, y, campo) {
    var i = Math.max(0, Math.min(res.nx - 1, Math.floor(x / res.dx))), j = Math.max(0, Math.min(res.ny - 1, Math.floor(y / res.dy))), u = x / res.dx - i, v = y / res.dy - j, c = res.nx + 1;
    var a = res.nos[j * c + i][campo], b = res.nos[j * c + i + 1][campo], d = res.nos[(j + 1) * c + i + 1][campo], e = res.nos[(j + 1) * c + i][campo];
    return a * (1 - u) * (1 - v) + b * u * (1 - v) + d * u * v + e * (1 - u) * v;
  }

  var FundPlaca = { resolver: resolver, em: em };
  global.FundPlaca = FundPlaca;
  if (typeof module !== "undefined" && module.exports) module.exports = FundPlaca;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
