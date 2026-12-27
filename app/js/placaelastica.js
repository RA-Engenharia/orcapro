/* =====================================================================
 * placaelastica.js — PLACA E VIGA SOBRE APOIO ELÁSTICO (motor puro, ES5, Node-testável). 27/12/2026.
 * Nasceu para a fundação da alvenaria estrutural (js/alvfundacao.js): o radier é uma placa apoiada no solo, a sapata corrida é uma viga
 * apoiada no solo, e a viga baldrame é a mesma viga com apoios rígidos nos blocos.
 *
 *   PlacaElastica.placa({ nx, nz, dx, dz, ativa(i,j), D | (E, nu, h), kv, levanta }) → { nos, resolver(F) → { w, Mx, Mz, Mxz, p, ... } }
 *     malha regular de nx × nz elementos (i em x, j em z); elemento retangular de 12 graus de liberdade (Adini-Clough-Melosh: w, ∂w/∂x, ∂w/∂z
 *     em cada canto); solo de Winkler (kv em kN/m³) na área de influência de cada nó.
 *     xs e zs (posições das linhas da malha) no lugar de nx, nz, dx, dz: malha de passo variável, para o nó cair em cima da parede.
 *     F = forças verticais nos nós (kN, para baixo). w em m para baixo; momentos em kN·m/m, positivos quando tracionam EMBAIXO.
 *     ⚠ O solo não puxa: nó que sobe perde a mola e o sistema é refeito, até parar de mudar (levanta: false desliga isso).
 *   PlacaElastica.viga({ L, EI, k, n, q:[{x0,x1,q}], P:[{x,P}], apoios:[{x,k}] }) → { x, w, M, V, reacoes, ... }
 *     viga de Euler-Bernoulli; k = mola do solo por metro (kN/m²); apoios pontuais com mola (rígido = número grande). Mesmos sinais.
 *
 * Teste: node tools/test-placaelastica.js (placa apoiada de Timoshenko, viga infinita de Hetényi, viga contínua de três momentos).
 * ===================================================================== */
(function (global) {
  "use strict";
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ------------------------------------------------ sistema simétrico em banda: A = L·D·Lᵀ, guardado por linha (só o triângulo de baixo) */
  function banda(n, b) { return { n: n, b: b, a: new Float64Array(n * (b + 1)) }; }
  function soma(S, i, j, v) { if (j > i) { var t = i; i = j; j = t; } S.a[i * (S.b + 1) + (j - i + S.b)] += v; }
  function fatorar(S) {
    var n = S.n, b = S.b, m = b + 1, a = S.a, i, j, k, s, j0, k0, oi, oj;
    for (i = 0; i < n; i++) {
      oi = i * m + b - i; j0 = Math.max(0, i - b);
      for (j = j0; j < i; j++) {
        oj = j * m + b - j; s = a[oi + j]; k0 = Math.max(j0, j - b);
        for (k = k0; k < j; k++) s -= a[oi + k] * a[oj + k];
        a[oi + j] = s;                                  /* ainda L·D: divide depois */
      }
      s = a[oi + i];
      for (j = j0; j < i; j++) { var g = a[oi + j], l = g / a[j * m + b]; s -= g * l; a[oi + j] = l; }
      if (!(s > 0)) return false;                       /* sem apoio que segure: quem chamou explica */
      a[oi + i] = s;
    }
    return true;
  }
  /* ⚠ no laço de cima a[oj + k] já é L (linha j pronta) e a[oi + k] ainda é L·D: o produto é L·D·Lᵀ, sem raiz quadrada */
  function resolverBanda(S, f) {
    var n = S.n, b = S.b, m = b + 1, a = S.a, x = Float64Array.from ? Float64Array.from(f) : new Float64Array(f), i, k, s, o;
    for (i = 0; i < n; i++) { o = i * m + b - i; s = x[i]; for (k = Math.max(0, i - b); k < i; k++) s -= a[o + k] * x[k]; x[i] = s; }
    for (i = 0; i < n; i++) x[i] /= a[i * m + b];
    for (i = n - 1; i >= 0; i--) { o = i * m + b - i; s = x[i]; for (k = Math.max(0, i - b); k < i; k++) x[k] -= a[o + k] * s; }
    return x;
  }

  /* ------------------------------------------------ PLACA */
  /* base do polinômio e derivadas em (x, y), com x e y a partir do meio do elemento */
  function pol(x, y) { return [1, x, y, x * x, x * y, y * y, x * x * x, x * x * y, x * y * y, y * y * y, x * x * x * y, x * y * y * y]; }
  function polx(x, y) { return [0, 1, 0, 2 * x, y, 0, 3 * x * x, 2 * x * y, y * y, 0, 3 * x * x * y, y * y * y]; }
  function poly(x, y) { return [0, 0, 1, 0, x, 2 * y, 0, x * x, 2 * x * y, 3 * y * y, x * x * x, 3 * x * y * y]; }
  /* curvaturas: w,xx · w,yy · 2w,xy */
  function curv(x, y) {
    return [[0, 0, 0, 2, 0, 0, 6 * x, 2 * y, 0, 0, 6 * x * y, 0], [0, 0, 0, 0, 0, 2, 0, 0, 2 * x, 6 * y, 0, 6 * x * y], [0, 0, 0, 0, 2, 0, 0, 4 * x, 4 * y, 0, 6 * x * x, 6 * y * y]];
  }
  function inversa(A) {
    var n = A.length, M = A.map(function (l, i) { var r = l.slice(); for (var j = 0; j < n; j++) r.push(i === j ? 1 : 0); return r; }), i, j, k, p, t;
    for (i = 0; i < n; i++) {
      p = i; for (k = i + 1; k < n; k++) if (Math.abs(M[k][i]) > Math.abs(M[p][i])) p = k;
      t = M[i]; M[i] = M[p]; M[p] = t; t = M[i][i];
      for (j = 0; j < 2 * n; j++) M[i][j] /= t;
      for (k = 0; k < n; k++) if (k !== i) { t = M[k][i]; if (t) for (j = 0; j < 2 * n; j++) M[k][j] -= t * M[i][j]; }
    }
    return M.map(function (l) { return l.slice(n); });
  }
  function vezes(A, B) { return A.map(function (l) { return B[0].map(function (_, j) { var s = 0; for (var k = 0; k < l.length; k++) s += l[k] * B[k][j]; return s; }); }); }
  function elemento(a, b, D, nu) {                      /* a × b = lados; nós: (0,0) (1,0) (1,1) (0,1) */
    var cs = [[-a / 2, -b / 2], [a / 2, -b / 2], [a / 2, b / 2], [-a / 2, b / 2]], C = [];
    cs.forEach(function (c) { C.push(pol(c[0], c[1]), polx(c[0], c[1]), poly(c[0], c[1])); });
    var Ci = inversa(C), g = [-Math.sqrt(0.6), 0, Math.sqrt(0.6)], wg = [5 / 9, 8 / 9, 5 / 9], K = [], i, j, r, s;
    var Dm = [[D, nu * D, 0], [nu * D, D, 0], [0, 0, D * (1 - nu) / 2]];
    for (i = 0; i < 12; i++) { K.push([]); for (j = 0; j < 12; j++) K[i].push(0); }
    for (r = 0; r < 3; r++) for (s = 0; s < 3; s++) {
      var B = vezes(curv(g[r] * a / 2, g[s] * b / 2), Ci), DB = vezes(Dm, B), pz = wg[r] * wg[s] * a * b / 4;
      for (i = 0; i < 12; i++) for (j = 0; j < 12; j++) K[i][j] += pz * (B[0][i] * DB[0][j] + B[1][i] * DB[1][j] + B[2][i] * DB[2][j]);
    }
    /* momentos nos quatro cantos do elemento: M = −D·κ, com sinal trocado para "traciona embaixo" quando w é para baixo */
    var Mc = cs.map(function (c) { return vezes(Dm, vezes(curv(c[0], c[1]), Ci)).map(function (l) { return l.map(function (v) { return -v; }); }); });
    return { K: K, Mc: Mc };
  }
  function placa(o) {
    var i, j, XS = o.xs || null, ZS = o.zs || null; if (!XS) { XS = []; for (i = 0; i <= o.nx; i++) XS.push(i * o.dx); } if (!ZS) { ZS = []; for (j = 0; j <= o.nz; j++) ZS.push(j * o.dz); }
    var nx = XS.length - 1, nz = ZS.length - 1, nu = num(o.nu, 0.2), D = o.D != null ? o.D : o.E * Math.pow(o.h, 3) / (12 * (1 - nu * nu));
    var id = new Int32Array((nx + 1) * (nz + 1)).fill(-1), nos = [], els = [], porX = nz <= nx;
    function k(i, j) { return i * (nz + 1) + j; }
    var ativa = o.ativa || function () { return true; };
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) if (ativa(i, j)) els.push([i, j]);
    var usa = {}; els.forEach(function (e) { [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (c) { usa[k(e[0] + c[0], e[1] + c[1])] = 1; }); });
    function por(i, j) { if (usa[k(i, j)]) { id[k(i, j)] = nos.length; nos.push({ i: i, j: j, x: XS[i], z: ZS[j], area: 0 }); } }
    /* a numeração corre pelo lado menor: a banda fica estreita */
    if (porX) { for (i = 0; i <= nx; i++) for (j = 0; j <= nz; j++) por(i, j); } else { for (j = 0; j <= nz; j++) for (i = 0; i <= nx; i++) por(i, j); }
    var N = nos.length, tipos = {}, larg = 0;
    function lx(i) { return XS[i + 1] - XS[i]; } function lz(j) { return ZS[j + 1] - ZS[j]; }
    var EL = els.map(function (e) { var a = lx(e[0]), b = lz(e[1]), c = a.toFixed(5) + "x" + b.toFixed(5); return tipos[c] || (tipos[c] = elemento(a, b, D, nu)); });
    var con = els.map(function (e) { var c = [id[k(e[0], e[1])], id[k(e[0] + 1, e[1])], id[k(e[0] + 1, e[1] + 1)], id[k(e[0], e[1] + 1)]]; larg = Math.max(larg, Math.max.apply(null, c) - Math.min.apply(null, c)); c.forEach(function (q) { nos[q].area += lx(e[0]) * lz(e[1]) / 4; }); return c; });
    var b = 3 * larg + 2, base = banda(3 * N, b);
    con.forEach(function (c, ie) { var K = EL[ie].K; for (var p = 0; p < 12; p++) for (var q = 0; q <= p; q++) soma(base, 3 * c[p / 3 | 0] + p % 3, 3 * c[q / 3 | 0] + q % 3, K[p][q]); });
    var presos = o.presos || null, cheio = null;
    function montar(solto) {
      var S = { n: base.n, b: base.b, a: base.a.slice() };
      nos.forEach(function (q, n) { if (!solto || !solto[n]) soma(S, 3 * n, 3 * n, num(o.kv, 0) * q.area); if (presos) { var pr = presos(q); if (pr) for (var g = 0; g < 3; g++) if (pr[g]) soma(S, 3 * n + g, 3 * n + g, 1e12); } });
      return fatorar(S) ? S : null;
    }
    /* ini = os nós soltos de uma conta parecida (outra altura, mesmo caso): começa por eles e refaz bem menos vezes; o resultado é o mesmo */
    function resolver(F, ini) {
      var f = new Float64Array(3 * N), n, S, u, solto = null, volta = 0, w = new Float64Array(N), n2;
      for (n = 0; n < N; n++) f[3 * n] = F[n];
      if (ini && ini.length === N) { solto = ini; S = montar(solto); if (!S) solto = null; }
      if (!solto) { if (!cheio) cheio = montar(null); S = cheio; }
      if (!S) return { ok: false, motivo: "a placa não tem apoio que a segure" };
      for (;;) {
        u = resolverBanda(S, f); for (n = 0; n < N; n++) w[n] = u[3 * n];
        if (o.levanta === false || !(num(o.kv, 0) > 0) ) break;
        var novo = new Uint8Array(N), muda = 0; for (n = 0; n < N; n++) { novo[n] = w[n] < -1e-9 ? 1 : 0; if (novo[n] !== (solto ? solto[n] : 0)) muda++; }
        if (!muda) break;
        /* ⚠ não convergiu não é resultado: antes saía daqui com o último chute, sem avisar */
        if (++volta > 40) return { ok: false, motivo: "a placa não encontra equilíbrio com o vento" };
        solto = novo; S = montar(solto); if (!S) return { ok: false, motivo: "a placa levanta do solo: a carga vertical não segura o momento" };
      }
      var Mx = new Float64Array(N), Mz = new Float64Array(N), Mxz = new Float64Array(N), cont = new Float64Array(N), ue = new Float64Array(12);
      con.forEach(function (c, ie) {
        var p, q, m, E = EL[ie]; for (p = 0; p < 4; p++) for (q = 0; q < 3; q++) ue[3 * p + q] = u[3 * c[p] + q];
        for (p = 0; p < 4; p++) { m = E.Mc[p]; var a0 = 0, a1 = 0, a2 = 0; for (q = 0; q < 12; q++) { a0 += m[0][q] * ue[q]; a1 += m[1][q] * ue[q]; a2 += m[2][q] * ue[q]; } Mx[c[p]] += a0; Mz[c[p]] += a1; Mxz[c[p]] += a2; cont[c[p]]++; }
      });
      var ps = new Float64Array(N), R = 0, nSolto = 0;
      for (n2 = 0; n2 < N; n2++) { Mx[n2] /= cont[n2]; Mz[n2] /= cont[n2]; Mxz[n2] /= cont[n2]; ps[n2] = solto && solto[n2] ? 0 : num(o.kv, 0) * w[n2]; R += ps[n2] * nos[n2].area; if (solto && solto[n2]) nSolto++; }
      return { ok: true, w: w, Mx: Mx, Mz: Mz, Mxz: Mxz, p: ps, reacao: R, soltos: nSolto, solto: solto, voltas: volta };
    }
    /* carga num ponto qualquer: reparte entre os quatro nós do elemento em que ele cai */
    function carga(F, x, z, v) {
      var i = 0, j = 0; while (i < nx - 1 && x > XS[i + 1] + 1e-9) i++; while (j < nz - 1 && z > ZS[j + 1] + 1e-9) j++;
      var s = Math.min(1, Math.max(0, (x - XS[i]) / lx(i))), t = Math.min(1, Math.max(0, (z - ZS[j]) / lz(j)));
      var c = [id[k(i, j)], id[k(i + 1, j)], id[k(i + 1, j + 1)], id[k(i, j + 1)]]; if (c.some(function (q) { return q < 0; })) return false;
      F[c[0]] += v * (1 - s) * (1 - t); F[c[1]] += v * s * (1 - t); F[c[2]] += v * s * t; F[c[3]] += v * (1 - s) * t; return true;
    }
    return { nos: nos, els: els, con: con, D: D, resolver: resolver, carga: carga, idNo: function (i, j) { return i < 0 || j < 0 || i > nx || j > nz ? -1 : id[k(i, j)]; }, novaCarga: function () { return new Float64Array(N); } };
  }

  /* ------------------------------------------------ VIGA */
  function viga(o) {
    var L = o.L, EI = o.EI, ks = num(o.k, 0), i, j, e;
    /* os nós caem nas divisas das cargas e nos apoios: a reação e o pico do momento saem no lugar certo */
    var xs = [0, L], passo = L / Math.max(8, num(o.n, 60)); arr(o.q).forEach(function (q) { xs.push(q.x0, q.x1); }); arr(o.P).forEach(function (p) { xs.push(p.x); }); arr(o.apoios).forEach(function (a) { xs.push(a.x); });
    xs = xs.filter(function (x) { return x >= -1e-9 && x <= L + 1e-9; }).sort(function (a, b) { return a - b; });
    var X = [xs[0]]; xs.forEach(function (x) { var u = X[X.length - 1], d = x - u; if (d < 1e-6) return; var n = Math.max(1, Math.ceil(d / passo - 1e-9)); for (i = 1; i <= n; i++) X.push(u + d * i / n); });
    var N = X.length, S = banda(2 * N, 3), f = new Float64Array(2 * N), els = [];
    function no(x) { var m = 0; for (var i = 1; i < N; i++) if (Math.abs(X[i] - x) < Math.abs(X[m] - x)) m = i; return m; }
    for (e = 0; e < N - 1; e++) {
      var l = X[e + 1] - X[e], c = EI / (l * l * l), g = ks * l / 420, xm = (X[e] + X[e + 1]) / 2, q = 0;
      arr(o.q).forEach(function (t) { if (xm > t.x0 && xm < t.x1) q += t.q; });
      var Kb = [[12 * c, 6 * l * c, -12 * c, 6 * l * c], [6 * l * c, 4 * l * l * c, -6 * l * c, 2 * l * l * c], [-12 * c, -6 * l * c, 12 * c, -6 * l * c], [6 * l * c, 2 * l * l * c, -6 * l * c, 4 * l * l * c]];
      var Ks = [[156 * g, 22 * l * g, 54 * g, -13 * l * g], [22 * l * g, 4 * l * l * g, 13 * l * g, -3 * l * l * g], [54 * g, 13 * l * g, 156 * g, -22 * l * g], [-13 * l * g, -3 * l * l * g, -22 * l * g, 4 * l * l * g]];
      var fq = [q * l / 2, q * l * l / 12, q * l / 2, -q * l * l / 12];
      for (i = 0; i < 4; i++) { f[2 * e + i] += fq[i]; for (j = 0; j <= i; j++) soma(S, 2 * e + i, 2 * e + j, Kb[i][j] + Ks[i][j]); }
      els.push({ l: l, Kb: Kb, Ks: Ks, fq: fq });
    }
    arr(o.P).forEach(function (p) { f[2 * no(p.x)] += p.P; });
    var ap = arr(o.apoios).map(function (a) { var n = no(a.x); soma(S, 2 * n, 2 * n, a.k); return { n: n, k: a.k }; });
    if (!fatorar(S)) return { ok: false, motivo: "a viga não tem apoio que a segure" };
    var u = resolverBanda(S, f), M = [], V = [], w = [];
    for (e = 0; e < N - 1; e++) {
      var E = els[e], ue = [u[2 * e], u[2 * e + 1], u[2 * e + 2], u[2 * e + 3]], F = [0, 0, 0, 0];
      for (i = 0; i < 4; i++) { F[i] = -E.fq[i]; for (j = 0; j < 4; j++) F[i] += (E.Kb[i][j] + E.Ks[i][j]) * ue[j]; }
      /* forças nas pontas do elemento → cortante e momento (traciona embaixo = positivo) */
      M.push([F[1], -F[3]]); V.push([-F[0], F[2]]);
    }
    var ox = [], oM = [], oV = [], ow = [];
    for (i = 0; i < N; i++) { ow.push(u[2 * i]); ox.push(X[i]); }
    for (e = 0; e < N - 1; e++) { oM.push(M[e]); oV.push(V[e]); }
    var mm = ox.map(function (_, i) { var a = i > 0 ? oM[i - 1][1] : null, b = i < N - 1 ? oM[i][0] : null; return a == null ? b : (b == null ? a : (a + b) / 2); });
    return { ok: true, x: ox, w: ow, M: mm, V: oV, reacoes: ap.map(function (a) { return { x: X[a.n], R: a.k * u[2 * a.n] }; }), Mmax: Math.max.apply(null, mm), Mmin: Math.min.apply(null, mm),
      Vmax: oV.reduce(function (m, v) { return Math.max(m, Math.abs(v[0]), Math.abs(v[1])); }, 0), wmax: Math.max.apply(null, ow), wmin: Math.min.apply(null, ow) };
  }

  /* ------------------------------------------------ GRELHA: vigas no solo que se cruzam e afundam juntas no encontro (sapatas corridas) */
  /* o = { vigas: [{ L, EI, k(x) → kN/m², p(x) → [x, z], xs: [posições obrigatórias] }], lig: [[{ v, x }, …], …], passo }
     → { resolver(qs, solta) → { ok, vigas: [{ x, w, M, V, Mmax, Mmin, Vmax, wmax, wmin, solto (m) }], solto, voltas } }, qs = por viga, [{x0,x1,q}]
     ⚠ O solo não puxa (NBR 6122:2022, 7.6.2): o elemento que sobe perde a mola e o sistema é refeito. A torção no encontro é desprezada: cada
       viga leva o próprio momento, e o encontro só passa força vertical (é a parede atravessada segurando a que quer tombar). */
  function matViga(l, EI, ks) {
    var c = EI / (l * l * l), g = ks * l / 420;
    return { b: [[12 * c, 6 * l * c, -12 * c, 6 * l * c], [6 * l * c, 4 * l * l * c, -6 * l * c, 2 * l * l * c], [-12 * c, -6 * l * c, 12 * c, -6 * l * c], [6 * l * c, 2 * l * l * c, -6 * l * c, 4 * l * l * c]],
      s: [[156 * g, 22 * l * g, 54 * g, -13 * l * g], [22 * l * g, 4 * l * l * g, 13 * l * g, -3 * l * l * g], [54 * g, 13 * l * g, 156 * g, -22 * l * g], [-13 * l * g, -3 * l * l * g, -22 * l * g, 4 * l * l * g]] };
  }
  function grelha(o) {
    var passo = num(o.passo, 0.25), VS = arr(o.vigas).map(function (v) {
      var xs = [0, v.L].concat(arr(v.xs)).filter(function (x) { return x >= -1e-9 && x <= v.L + 1e-9; }).sort(function (a, b) { return a - b; }), X = [xs[0]];
      xs.forEach(function (x) { var u = X[X.length - 1], d = x - u, n, i; if (d < 0.02) return; n = Math.max(1, Math.ceil(d / passo - 1e-9)); for (i = 1; i <= n; i++) X.push(u + d * i / n); });
      X[X.length - 1] = v.L; return { v: v, X: X, nw: X.map(function () { return -1; }), nr: X.map(function () { return -1; }) };
    });
    function perto(V, x) { var m = 0; for (var i = 1; i < V.X.length; i++) if (Math.abs(V.X[i] - x) < Math.abs(V.X[m] - x)) m = i; return m; }
    var nos = [], de = {}; function chave(a, i) { return a + ":" + i; }
    arr(o.lig).forEach(function (l) { var n = null, ks = l.map(function (q) { return chave(q.v, perto(VS[q.v], q.x)); }); ks.forEach(function (k) { if (de[k]) n = de[k]; }); if (!n) { n = { m: [] }; nos.push(n); } ks.forEach(function (k) { if (!de[k]) { de[k] = n; n.m.push(k); } }); });
    VS.forEach(function (V, a) { V.X.forEach(function (x, i) { var k = chave(a, i), n = de[k]; if (!n) { n = de[k] = { m: [k] }; nos.push(n); } if (!n.p) n.p = V.v.p ? V.v.p(x) : [x, a]; }); });
    /* numera pelo lado comprido da casa: a banda fica estreita */
    var mx = nos.map(function (n) { return n.p[0]; }), mz = nos.map(function (n) { return n.p[1]; }), e = Math.max.apply(null, mx) - Math.min.apply(null, mx) >= Math.max.apply(null, mz) - Math.min.apply(null, mz) ? 0 : 1, N = 0, b = 3;
    nos.sort(function (p, q) { return p.p[e] - q.p[e] || p.p[1 - e] - q.p[1 - e]; }).forEach(function (n) { var w = N++; n.m.forEach(function (k) { var q = k.split(":"), V = VS[+q[0]]; V.nw[+q[1]] = w; V.nr[+q[1]] = N++; }); });
    VS.forEach(function (V) { V.els = []; for (var i = 0; i + 1 < V.X.length; i++) { var l = V.X[i + 1] - V.X[i], xm = (V.X[i] + V.X[i + 1]) / 2, g = [V.nw[i], V.nr[i], V.nw[i + 1], V.nr[i + 1]]; b = Math.max(b, Math.max.apply(null, g) - Math.min.apply(null, g)); V.els.push({ l: l, xm: xm, g: g, m: matViga(l, V.v.EI, typeof V.v.k === "function" ? V.v.k(xm) : num(V.v.k, 0)) }); } });
    var cheio = null;
    function montar(solto) { var S = banda(N, b), n = 0; VS.forEach(function (V) { V.els.forEach(function (E) { var s = solto && solto[n++]; for (var i = 0; i < 4; i++) for (var j = 0; j <= i; j++) soma(S, E.g[i], E.g[j], E.m.b[i][j] + (s ? 0 : E.m.s[i][j])); }); }); return fatorar(S) ? S : null; }
    function resolver(qs, solta) {
      var f = new Float64Array(N), i, j;
      VS.forEach(function (V, a) { V.els.forEach(function (E, k) {
        var x0 = V.X[k], x1 = V.X[k + 1], q = 0; arr(qs[a]).forEach(function (t) { var c = Math.min(x1, t.x1) - Math.max(x0, t.x0); if (c > 0) q += t.q * c / E.l; });
        E.fq = [q * E.l / 2, q * E.l * E.l / 12, q * E.l / 2, -q * E.l * E.l / 12]; for (i = 0; i < 4; i++) f[E.g[i]] += E.fq[i];
      }); });
      if (!cheio) cheio = montar(null); var S = cheio, u, solto = null, volta = 0, muda, n; if (!S) return { ok: false, motivo: "a sapata não tem apoio que a segure" };
      for (;;) {
        u = resolverBanda(S, f); if (solta === false) break;
        var novo = []; muda = 0; n = 0; VS.forEach(function (V) { V.els.forEach(function (E) { var s = (u[E.g[0]] + u[E.g[2]]) / 2 < -1e-9 ? 1 : 0; novo.push(s); if (s !== (solto ? solto[n] : 0)) muda++; n++; }); });
        if (!muda) break; if (++volta > 40) return { ok: false, motivo: "a sapata não encontra equilíbrio com o vento" };
        solto = novo; S = montar(solto); if (!S) return { ok: false, motivo: "a parede tomba: a carga vertical não segura o momento do vento" };
      }
      var tot = 0, st = 0; n = 0;
      var out = VS.map(function (V) {
        var r = { ok: true, x: V.X, w: V.nw.map(function (d) { return u[d]; }), M: [], V: [], Mmax: -1e99, Mmin: 1e99, Vmax: 0, solto: 0 };
        V.els.forEach(function (E) {
          var ue = E.g.map(function (d) { return u[d]; }), s = solto && solto[n++], F = [0, 0, 0, 0]; for (i = 0; i < 4; i++) { F[i] = -E.fq[i]; for (j = 0; j < 4; j++) F[i] += (E.m.b[i][j] + (s ? 0 : E.m.s[i][j])) * ue[j]; }
          r.M.push([F[1], -F[3]]); r.V.push([-F[0], F[2]]); r.Mmax = Math.max(r.Mmax, F[1], -F[3]); r.Mmin = Math.min(r.Mmin, F[1], -F[3]); r.Vmax = Math.max(r.Vmax, Math.abs(F[0]), Math.abs(F[2])); tot += E.l; if (s) { r.solto += E.l; st += E.l; }
        });
        r.wmax = Math.max.apply(null, r.w); r.wmin = Math.min.apply(null, r.w); return r;
      });
      /* afundamento que não cabe em nada: o sistema ficou de pé só por arredondamento */
      if (out.some(function (r) { return !(Math.abs(r.wmax) < 10) || !(Math.abs(r.wmin) < 10); })) return { ok: false, motivo: "a parede tomba: a carga vertical não segura o momento do vento" };
      return { ok: true, vigas: out, solto: st / tot, voltas: volta };
    }
    return { resolver: resolver, n: N, banda: b };
  }

  var PlacaElastica = { placa: placa, viga: viga, grelha: grelha };
  global.PlacaElastica = PlacaElastica;
  if (typeof module !== "undefined" && module.exports) module.exports = PlacaElastica;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
