/* =====================================================================
 * alvlaje.js (AlvLaje) — A LAJE DO PRÉDIO DE ALVENARIA ESTRUTURAL: reparte nos painéis entre as paredes, dimensiona e detalha (motor puro, ES5). 27/12/2026.
 *
 * Pedido do Rogério: "gerar a prancha nas folhas A1, A0, A2, tanto da alvenaria estrutural quanto da parte de fundação dela e de laje também. Tudo detalhado
 * na prancha certinho". A laje é modelada inteira (um contorno por pavimento) e quem trabalha é cada painel, de parede a parede.
 *
 * ⚠ NÃO TEM CONTA NOVA DE CONCRETO: flexão, flecha, fissura, cortante e balanço são do js/conclaje.js; comprimento, gancho e quantidade são do
 *   js/concdetalhe.js. Aqui só se decide o que é painel, onde apoia e onde continua.
 *
 * COMO REPARTE
 *  1. as linhas das paredes, do contorno e dos furos formam uma grade no sentido da laje; célula vizinha sem parede no meio é o mesmo painel;
 *  2. painel que não é retângulo vira faixas retangulares. ⚠ O corte entre duas faixas vale como borda LIVRE: cada faixa se segura sozinha nas paredes dela.
 *     É a favor da segurança (equilíbrio sem contar com a vizinha) e não depende de viga embutida que ninguém pediu;
 *  3. quatro lados apoiados: uma ou duas direções (λ > 2); só dois lados opostos: uma direção, entre eles; um lado: balanço; nenhum: fica [pendente];
 *  4. a borda só é engastada quando a vizinha também continua em 2/3 do lado (js/conclaje.js, Eq. 5) e engasta de volta. Laje "só apoiada" (opção do
 *     cálculo): todas simples, com a armadura negativa mínima de borda.
 *  Vão na linha da parede (até 1,30 m, com parede dos dois lados) conta como apoio, e sai o aviso: ali tem de passar cinta ou viga.
 *
 * E = entrada do AlvEstrutural (pavimentos, paredes, lajes, lineares, pontuais). op = { fck (MPa, 25), caa (2), continua (true) }
 *  calcular(E, op) → { ok, pavs: [{ i, nome, tipo, paineis, paredes, contornos, furos, det }], avisos }
 * Teste: node tools/test-alvlaje.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, a) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(a); } catch (e) {} } return null; }
  function LJ() { return dep("ConcLaje", "./conclaje.js"); }
  function DT() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function br(v, n) { return Number(v).toFixed(n == null ? 2 : n).replace(".", ","); }
  /* carga de uso da SACADA, em kN/m² (NBR 6120:2019, Tabela 10: residencial 2,5; comercial, corporativo e escritório 3). Balanço de piso é tratado como sacada; vale a maior entre esta e a do pavimento */
  var SACADA = { residencial: 2.5, escritorio: 3, loja: 3, deposito: 3 };
  var BARRA = 1200, JUNTA = 0.12, VAO_MAX = 1.30, BAL_MAX = 1.5, CHEIO = 0.9, VAZIO = 0.1;
  var LADOS = ["v0", "u1", "v1", "u0"], OPOSTO = { u0: "u1", u1: "u0", v0: "v1", v1: "v0" };   /* na ordem das arestas do polígono (u0,v0) (u1,v0) (u1,v1) (u0,v1) */

  function dentro(P, u, v) { var r = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i].v > v) !== (P[j].v > v) && u < (P[j].u - P[i].u) * (v - P[i].v) / (P[j].v - P[i].v) + P[i].u) r = !r; return r; }
  /* o sentido da laje: o do lado mais comprido do contorno (mod 90°) */
  function giroDe(C) {
    var m = 0, a = 0; C.forEach(function (p, i) { var q = C[(i + 1) % C.length], dx = q.x - p.x, dz = q.z - p.z, l = Math.sqrt(dx * dx + dz * dz); if (l > m + 1e-6) { m = l; a = Math.atan2(dz, dx); } });
    var g = a * 180 / Math.PI; while (g > 45.001) g -= 90; while (g <= -45) g += 90; if (Math.abs(g) < 0.05) g = 0; return g * Math.PI / 180;
  }
  function local(c, s) { return function (p) { return { u: p.x * c + p.z * s, v: -p.x * s + p.z * c }; }; }

  /* ---------------------------------------------------------------- a grade e os painéis de UMA laje */
  function linhas(fortes, fracas) {
    var o = []; fortes.concat([]).sort(function (a, b) { return a - b; }).forEach(function (x) { if (!o.length || x - o[o.length - 1] > JUNTA) o.push(x); });
    /* contorno, furo e ponta de parede encostados no eixo de uma parede são a mesma linha: a laje vai até a face, não até o eixo */
    fracas.forEach(function (x) { if (!o.some(function (y) { return Math.abs(x - y) <= JUNTA; })) o.push(x); }); return o.sort(function (a, b) { return a - b; });
  }
  function grade(l, paredes, soTravessa) {
    var g = giroDe(l.contorno), c = Math.cos(g), s = Math.sin(g), f = local(c, s), C = l.contorno.map(f), F = arr(l.furos).map(function (h) { return h.map(f); }), H = [], V = [], tortas = [];
    paredes.forEach(function (w) {
      var a = f(w.a), b = f(w.b), du = Math.abs(b.u - a.u), dv = Math.abs(b.v - a.v);
      if (dv <= 0.05 + 0.03 * du) H.push({ w: w, em: (a.v + b.v) / 2, a: Math.min(a.u, b.u), b: Math.max(a.u, b.u), t: w.t }); else if (du <= 0.05 + 0.03 * dv) V.push({ w: w, em: (a.u + b.u) / 2, a: Math.min(a.v, b.v), b: Math.max(a.v, b.v), t: w.t }); else tortas.push(w);
    });
    var Cu = [], Cv = []; [C].concat(F).forEach(function (P) { P.forEach(function (p) { Cu.push(p.u); Cv.push(p.v); }); });
    H.forEach(function (w) { Cu.push(w.a, w.b); }); V.forEach(function (w) { Cv.push(w.a, w.b); });
    var U = linhas(V.map(function (w) { return w.em; }), Cu), W = linhas(H.map(function (w) { return w.em; }), Cv), G = { c: c, s: s, giro: g, f: f, U: U, V: W, C: C, F: F, H: H, Vt: V, tortas: tortas, nu: U.length - 1, nv: W.length - 1, tem: {} };
    var i, j; for (i = 0; i < G.nu; i++) for (j = 0; j < G.nv; j++) { var mu = (U[i] + U[i + 1]) / 2, mv = (W[j] + W[j + 1]) / 2; if (dentro(C, mu, mv) && !F.some(function (P) { return dentro(P, mu, mv); })) G.tem[i + "," + j] = 1; }
    /* a parede em cada trecho das linhas. par "u": linha U[k], trecho j; "v": linha V[k], trecho i. Só a travessa: na laje de vigota, a parede paralela não apoia */
    G.ap = { u: {}, v: {} };
    [["u", V, U, W], ["v", H, W, U]].forEach(function (q) {
      if (soTravessa && soTravessa !== q[0]) return;
      q[2].forEach(function (x, k) {
        var ws = q[1].filter(function (w) { return Math.abs(w.em - x) <= JUNTA; }), st = [], n = q[3].length - 1, m;
        for (m = 0; m < n; m++) { var mid = (q[3][m] + q[3][m + 1]) / 2, w = ws.filter(function (z) { return mid > z.a && mid < z.b; })[0]; st.push(w || null); }
        for (m = 0; m < n; m++) {
          if (st[m]) { G.ap[q[0]][k + "," + m] = { w: st[m].w, t: st[m].t }; continue; }
          var a = m, b = m; while (a >= 0 && !st[a]) a--; while (b < n && !st[b]) b++;
          var comp = a >= 0 && b < n ? q[3][b] - q[3][a + 1] : 99; if (comp <= VAO_MAX + 1e-6) G.ap[q[0]][k + "," + m] = { vao: comp, t: st[a].t };
        }
      });
    });
    return G;
  }
  function apoio(G, eixo, k, m) { return G.ap[eixo][k + "," + m] || null; }
  function componentes(G) {
    var vis = {}, o = [];
    Object.keys(G.tem).forEach(function (k0) {
      if (vis[k0]) return; var fila = [k0], c = []; vis[k0] = 1;
      while (fila.length) {
        var k = fila.pop(), p = k.split(","), i = +p[0], j = +p[1]; c.push([i, j]);
        [[i + 1, j, "u", i + 1, j], [i - 1, j, "u", i, j], [i, j + 1, "v", j + 1, i], [i, j - 1, "v", j, i]].forEach(function (q) { var n = q[0] + "," + q[1]; if (!G.tem[n] || vis[n] || apoio(G, q[2], q[3], q[4])) return; vis[n] = 1; fila.push(n); });
      }
      o.push(c);
    }); return o;
  }
  /* um lado do retângulo de células [i0,i1) x [j0,j1): quanto dele tem parede */
  function ladoDe(G, r, lado) {
    var eixo = lado.charAt(0), k = lado === "u0" ? r.i0 : (lado === "u1" ? r.i1 : (lado === "v0" ? r.j0 : r.j1)), a = eixo === "u" ? r.j0 : r.i0, b = eixo === "u" ? r.j1 : r.i1, X = eixo === "u" ? G.V : G.U, tot = 0, ap = 0, t = 0, vao = 0, st = [], m;
    for (m = a; m < b; m++) { var q = apoio(G, eixo, k, m), l = X[m + 1] - X[m]; tot += l; st.push(q ? 1 : 0); if (q) { ap += l; t += q.t * l; if (q.vao) vao = Math.max(vao, q.vao); } }
    return { L: tot, fr: tot > 0 ? ap / tot : 0, t: ap > 0 ? t / ap : 0, vao: vao, st: st, k: k, a: a, b: b, eixo: eixo };
  }
  /* enquanto um lado tiver parede só em parte, corta onde a parede acaba: cada pedaço fica com lado inteiro apoiado ou inteiro solto */
  function partir(G, r, prof) {
    var corte = null; LADOS.forEach(function (n) { var q = ladoDe(G, r, n); if (corte || q.fr >= CHEIO || q.fr <= VAZIO) return; for (var m = 1; m < q.st.length; m++) if (q.st[m] !== q.st[m - 1]) { corte = { eixo: q.eixo, em: q.a + m }; break; } });
    if (!corte || prof > 12) return [r]; var a = { i0: r.i0, i1: r.i1, j0: r.j0, j1: r.j1 }, b = { i0: r.i0, i1: r.i1, j0: r.j0, j1: r.j1 };
    if (corte.eixo === "u") { a.j1 = corte.em; b.j0 = corte.em; } else { a.i1 = corte.em; b.i0 = corte.em; } return partir(G, a, prof + 1).concat(partir(G, b, prof + 1));
  }
  function faixas(cel, deitada) {   /* as células em corridas numa direção, juntando corridas iguais seguidas */
    var L = {}, o = []; cel.forEach(function (c) { var a = deitada ? c[1] : c[0], b = deitada ? c[0] : c[1]; (L[a] = L[a] || []).push(b); });
    Object.keys(L).map(Number).sort(function (a, b) { return a - b; }).forEach(function (a) {
      var l = L[a].sort(function (x, y) { return x - y; }), i = 0; while (i < l.length) { var j = i; while (j + 1 < l.length && l[j + 1] === l[j] + 1) j++; var p = l[i], q = l[j] + 1, ant = o.filter(function (r) { return r.p === p && r.q === q && r.b === a; })[0]; if (ant) ant.b = a + 1; else o.push({ p: p, q: q, a: a, b: a + 1 }); i = j + 1; }
    });
    return o.map(function (r) { return deitada ? { i0: r.p, i1: r.q, j0: r.a, j1: r.b } : { i0: r.a, i1: r.b, j0: r.p, j1: r.q }; });
  }
  /* o que o retângulo consegue ser: { classe, x: eixo do vão } */
  function classe(G, r) {
    var S = {}; LADOS.forEach(function (n) { S[n] = ladoDe(G, r, n); S[n].tem = S[n].fr >= CHEIO; }); var du = G.U[r.i1] - G.U[r.i0], dv = G.V[r.j1] - G.V[r.j0], pu = S.u0.tem && S.u1.tem, pv = S.v0.tem && S.v1.tem, o = { S: S, du: du, dv: dv };
    if (pu && pv) { o.x = du <= dv ? "u" : "v"; o.classe = Math.max(du, dv) / Math.min(du, dv) > 2 + 1e-9 ? "uma" : "duas"; return o; }
    if (pu || pv) { o.x = pu ? "u" : "v"; o.classe = "uma"; return o; }
    var l = LADOS.filter(function (n) { return S[n].tem; }).sort(function (a, b) { return (a.charAt(0) === "u" ? du : dv) - (b.charAt(0) === "u" ? du : dv); })[0];
    if (l) { o.x = l.charAt(0); o.apoio = l; o.classe = (o.x === "u" ? du : dv) <= BAL_MAX ? "balanco" : "pendente"; o.motivo = "só tem parede de um lado e avança " + br(o.x === "u" ? du : dv) + " m: precisa de viga ou parede do outro lado"; return o; }
    o.classe = "pendente"; o.canto = true; o.motivo = "não encosta em parede estrutural nenhuma"; return o;
  }
  function paineisDe(G) {
    var o = []; componentes(G).forEach(function (cel) {
      var I = cel.map(function (c) { return c[0]; }), J = cel.map(function (c) { return c[1]; }), bb = { i0: Math.min.apply(null, I), i1: Math.max.apply(null, I) + 1, j0: Math.min.apply(null, J), j1: Math.max.apply(null, J) + 1 };
      var op = (bb.i1 - bb.i0) * (bb.j1 - bb.j0) === cel.length ? [[bb]] : [faixas(cel, true), faixas(cel, false)];
      op = op.map(function (l) { var s = []; l.forEach(function (r) { s = s.concat(partir(G, r, 0)); }); s = s.map(function (r) { var k = classe(G, r); k.r = r; return k; }); return { l: s, nota: s.reduce(function (t, k) { var a = k.du * k.dv; return t + (k.classe === "pendente" ? 100 * a : 0) + (k.classe === "balanco" ? a : 0) + 0.2; }, 0) }; });
      op.sort(function (a, b) { return a.nota - b.nota; }); op[0].l.forEach(function (k) { k.inteiro = op[0].l.length === 1; o.push(k); });
    }); return o;
  }

  /* ⚠ uma ou duas direções, e qual é o vão menor, pelo VÃO EFETIVO, que é o que o motor da laje usa. Pelo eixo, 3,00 x 6,00 dava "duas direções" aqui e "uma" lá (2,00 x 2,03):
     as negativas de borda sumiam. Quase quadrado com paredes de 19 e 14 trocava x por y, e a negativa ia para a parede errada (revisão de 27/12/2026) */
  function vaoEf(p, eixo, h) { var L = eixo === "u" ? p.du : p.dv, a = p.S[eixo + "0"], b = p.S[eixo + "1"], ta = a.tem ? a.t : 0, tb = b.tem ? b.t : 0; return LJ().vaoEfetivo(L - ta / 2 - tb / 2, ta, tb, h).lef; }
  function acertarEixos(p, h) {
    if (!LADOS.every(function (n) { return p.S[n].tem; })) return; var u = vaoEf(p, "u", h), v = vaoEf(p, "v", h);
    p.x = u <= v ? "u" : "v"; p.classe = Math.max(u, v) / Math.min(u, v) > 2 + 1e-9 ? "uma" : "duas";
  }
  /* ---------------------------------------------------------------- a carga das paredes de vedação em cima do painel */
  /* quanto a parede precisa entrar no painel para pesar nele, em cada lado: perto da parede de apoio ela já está em cima do apoio (10 cm); ⚠ em borda solta conta até a que
     encosta na beira, porque é ali que ela mais pesa (guarda-corpo de alvenaria na ponta do balanço); no corte entre faixas conta nas duas */
  function caiEm(p, u, v, m) { function f(n) { return p.S[n].tem || p.rente[n] ? m : (p.solto[n] < 0.5 ? -0.001 : -0.08); } return u > p.u0 + f("u0") && u < p.u1 - f("u1") && v > p.v0 + f("v0") && v < p.v1 - f("v1"); }
  /* cargas de linha { P (kN/m), s (m) } num vão L → a carga espalhada que dá os mesmos momentos, com as pontas engastadas ou não (e1, e2). 2P/L só vale para o vão biapoiado */
  function equivalente(c, L, e1, e2) {
    if (!c.length) return 0; var troca = e2 && !e1, mx = 0, m0 = 0, m1 = 0, x, k, n = 48; if (troca) { c = c.map(function (q) { return { P: q.P, s: L - q.s }; }); e1 = true; e2 = false; }
    var R = c.map(function (q) { var a = Math.max(0, Math.min(L, q.s)), b = L - a, P = q.P; if (e1 && e2) return { a: a, P: P, R: P * b * b * (3 * a + b) / (L * L * L), M: P * a * b * b / (L * L), N: P * a * a * b / (L * L) }; if (e1) { var M = P * a * b * (b + L) / (2 * L * L); return { a: a, P: P, R: P - P * a * a * (3 * L - a) / (2 * L * L * L), M: M, N: 0 }; } return { a: a, P: P, R: P * b / L, M: 0, N: 0 }; });
    R.forEach(function (r) { m0 += r.M; m1 += r.N; }); var xs = R.map(function (r) { return r.a; }); for (k = 1; k < n; k++) xs.push(L * k / n);
    xs.forEach(function (z) { x = 0; R.forEach(function (r) { x += r.R * z - r.M - (z > r.a ? r.P * (z - r.a) : 0); }); if (x > mx) mx = x; });
    return Math.max(mx * (e1 && e2 ? 24 : e1 ? 128 / 9 : 8), Math.max(m0, m1) * (e1 && e2 ? 12 : 8)) / (L * L);
  }
  function vedacao(p, G, lin) {
    var L = p.x === "u" ? p.du : p.dv, W = p.x === "u" ? p.dv : p.du, n = 0, kN = 0, ag = 0, ao = [], tr = [], inv = p.classe === "balanco" && p.apoio.charAt(1) === "1", faixa = Math.min(p.classe === "balanco" ? L : L / 2, W);   /* ⚠ a faixa que ajuda a carregar não passa da largura da laje */
    lin.forEach(function (r) {
      var a = G.f(r.a), b = G.f(r.b), du = Math.abs(b.u - a.u), dv = Math.abs(b.v - a.v), Lr = Math.sqrt(du * du + dv * dv), k = Math.max(2, Math.ceil(Lr / 0.05)), pts = [], i;
      for (i = 0; i < k; i++) { var t = (i + 0.5) / k, u = a.u + (b.u - a.u) * t, v = a.v + (b.v - a.v) * t, s = p.x === "u" ? u - p.u0 : v - p.v0; if (caiEm(p, u, v, 0.1)) pts.push({ s: Math.max(0, Math.min(L, inv ? L - s : s)), w: p.x === "u" ? v : u }); }
      var dl = Lr / k; if (pts.length * dl < 0.1) return; n++; kN += pts.length * dl * r.g; if (r.agua) ag += pts.length * dl * r.g;
      if ((p.x === "u" ? du : dv) >= Lr * 0.7) { pts.forEach(function (q) { ao.push({ P: r.g * dl / faixa, s: q.s }); }); return; }   /* ao longo do vão: o peso dela na faixa */
      var ws = pts.map(function (q) { return q.w; }), z = { P: r.g, s: pts.reduce(function (m, q) { return m + q.s; }, 0) / pts.length, w0: Math.min.apply(null, ws), w1: Math.max.apply(null, ws) };
      /* cruza o vão. Dois pedaços da mesma linha (com uma porta no meio) são uma parede só; em outra posição do vão, somam */
      var ig = tr.filter(function (q) { return Math.abs(q.s - z.s) < 0.15 && (z.w0 >= q.w1 - 0.05 || z.w1 <= q.w0 + 0.05); })[0]; if (ig) { ig.P = Math.max(ig.P, z.P); ig.w0 = Math.min(ig.w0, z.w0); ig.w1 = Math.max(ig.w1, z.w1); } else tr.push(z);
    });
    if (!n) return { g: 0, ponta: 0 };
    if (p.classe === "duas") return { g: kN / (L * W), ponta: 0, n: n, agua: ag };      /* duas direções: o peso espalhado no painel */
    if (p.classe === "balanco") { var M = 0, V = 0; ao.forEach(function (q) { M += q.P * q.s; V += q.P; }); return { g: Math.max(2 * M / (L * L), V / L), ponta: tr.reduce(function (m, q) { return m + q.P; }, 0), n: n }; }   /* balanço: as que cruzam vão todas para a ponta */
    var M12 = nomesXY(p), Le = vaoEf(p, p.x, p.h), dx = (L - Le) / 2; return { g: equivalente(ao.concat(tr).map(function (q) { return { P: q.P, s: q.s - dx }; }), Le, !!p.eng[M12.x1], !!p.eng[M12.x2]), ponta: 0, n: n };
  }

  /* ---------------------------------------------------------------- continuidade */
  function vizinhos(ps) {
    ps.forEach(function (p) {
      p.viz = {}; LADOS.forEach(function (n) {
        p.viz[n] = []; if (!p.S[n].tem) return; var eu = n.charAt(0) === "u", em = p[n], a = eu ? p.v0 : p.u0, b = eu ? p.v1 : p.u1;
        ps.forEach(function (q) { if (q === p || Math.abs(q[OPOSTO[n]] - em) > 1e-6) return; var c = Math.max(a, eu ? q.v0 : q.u0), d = Math.min(b, eu ? q.v1 : q.u1); if (d - c > 0.05) p.viz[n].push({ q: q, comp: d - c, ini: c - a }); });
      });
    });
  }
  function engastes(ps, continua) {
    function podeSer(p, n) { return p.classe === "duas" || (p.classe === "uma" && n.charAt(0) === p.x); }
    ps.forEach(function (p) { p.eng = {}; LADOS.forEach(function (n) { p.eng[n] = !!(continua && p.S[n].tem && podeSer(p, n)); }); });
    for (var mudou = true, v = 0; mudou && v < 50; v++) {
      mudou = false; ps.forEach(function (p) { LADOS.forEach(function (n) { if (!p.eng[n]) return; var c = p.viz[n].reduce(function (s, z) { return s + (z.q.eng[OPOSTO[n]] && Math.abs(z.q.h - p.h) < 0.006 ? z.comp : 0); }, 0); if (LJ().vinculacaoParcial(c, p.S[n].L) !== "engastada") { p.eng[n] = false; mudou = true; } }); });
    }
  }

  /* ---------------------------------------------------------------- dimensionar e detalhar um painel */
  function nomesXY(p) { return p.x === "u" ? { x1: "u0", x2: "u1", y1: "v0", y2: "v1" } : { x1: "v0", x2: "v1", y1: "u0", y2: "u1" }; }
  function entradaDe(p, o, h) {
    var M = p.M, S = p.S, Lx = p.x === "u" ? p.du : p.dv, Ly = p.x === "u" ? p.dv : p.du, tp = function (r) { var n = M[r]; return !S[n].tem ? "livre" : (p.eng[n] ? "engastada" : "simples"); };
    function ef(L, a, b) { var ta = S[a].tem ? S[a].t : 0, tb = S[b].tem ? S[b].t : 0; return LJ().vaoEfetivo(L - ta / 2 - tb / 2, ta, tb, h).lef; }
    var dg = (h - p.h) * 25, e = { id: p.id, marca: p.nome, h: h, fck: o.fck, caa: o.caa, g: p.g + p.ved.g + dg, q: p.q, uso: o.uso, usoLaje: p.cobertura ? "cobertura" : "piso", limiteFlecha: p.ved.n ? "alvenaria" : undefined };
    if (p.classe === "balanco") { e.lx = Lx; e.ly = Math.max(Ly, Lx); e.balanco = true; e.usoLaje = "balanco"; e.bordas = { x: ["engastada", "livre"], y: ["livre", "livre"] }; e.PgPonta = p.ved.ponta; e.PqPonta = p.cobertura ? 0 : o.parapeito; return e; }
    e.lx = ef(Lx, M.x1, M.x2); e.ly = ef(Ly, M.y1, M.y2); e.bordas = { x: [tp("x1"), tp("x2")], y: [tp("y1"), tp("y2")] };
    if (p.classe === "uma") { e.umaDirecao = true; e.ly = Math.max(e.ly, e.lx); }   /* faixa de 1 m: sem isto o motor trocaria os lados e armaria no sentido sem apoio */
    return e;
  }
  /* o motor da laje em uma direção devolve UMA negativa ("A-x") mesmo com as duas pontas engastadas, e nenhuma nas bordas simples: aqui sai uma por borda */
  function porBorda(p, r) {
    if (p.classe !== "uma" || !r.ok) return; var M = p.M, l = [], neg = null, mat = VG().material(r.entrada.fck, null, {}); r.armaduras.forEach(function (a) { if (a.id === "A-x") neg = a; else l.push(a); });
    ["x1", "x2", "y1", "y2"].forEach(function (b) {
      var n = M[b]; if (!p.S[n].tem) return; if (p.eng[n] && neg) { var k = {}; Object.keys(neg).forEach(function (q) { k[q] = neg[q]; }); k.id = "A-" + b; k.borda = b; k.nome = "Armadura negativa na borda " + b; l.push(k); return; }
      var a = bordaMinima(p, r, b, mat); a.borda = b; l.push(a);
    }); r.armaduras = l;
  }
  function geometria(p, o) {
    var M = p.M, B = {}, Lx = p.x === "u" ? p.du : p.dv, Ly = p.x === "u" ? p.dv : p.du, ts = [];
    ["x1", "x2", "y1", "y2"].forEach(function (b) {
      var n = M[b], S = p.S[n], eng = p.eng[n], bal = p.classe === "balanco" && n === p.apoio, z = p.viz[n].filter(function (k) { return bal ? k.q.classe !== "pendente" : (eng && k.q.eng[OPOSTO[n]]); }), dir = LADOS.indexOf(n) < 2 ? 1 : -1; if (S.tem) ts.push(S.t);
      z = z.slice().sort(function (a, c) { return dir * (a.ini - c.ini); }); var menor = function (q) { return Math.min(q.du, q.dv); };
      B[b] = { tipo: S.tem && (eng || bal || p.viz[n].length) ? "interna" : "periferia", bwCm: S.tem ? S.t * 100 : 0, cotaCm: S.L * 100 };
      if (z.length) { B[b].vizId = z[0].q.id; B[b].vizLxM = Math.max.apply(null, z.map(function (k) { return menor(k.q); })); B[b].vizHCm = z[0].q.h * 100; }
      /* ⚠ borda engastada com vizinha em 2/3 do lado: o resto não tem laje do outro lado e leva a negativa mínima de borda */
      if (eng) { var ate = 0; B[b].restos = []; z.map(function (k) { return [dir > 0 ? k.ini : S.L - k.ini - k.comp, k.comp]; }).sort(function (a, c) { return a[0] - c[0]; }).concat([[S.L, 0]]).forEach(function (k) { if (k[0] - ate > 0.25) B[b].restos.push([ate, k[0] - ate]); ate = Math.max(ate, k[0] + k[1]); }); }
      if (eng) B[b].trechos = z.map(function (k) { return { vizId: k.q.id, cotaCm: k.comp * 100, vizLxM: menor(k.q), vizHCm: k.q.h * 100, ini: dir > 0 ? k.ini : S.L - k.ini - k.comp }; });
    });
    return { fck: o.fck, lxCm: Lx * 100, lyCm: Ly * 100, bwCm: ts.length ? ts.reduce(function (a, c) { return a + c; }, 0) / ts.length * 100 : 0, bordas: B };
  }
  function bordaMinima(p, r, b, mat) { var a = LJ().armar({ id: "A-" + b, nome: "Armadura negativa de borda sem continuidade " + b }, 0, r.entrada.h, r.entrada.dNeg, mat, { fator: 0.67, fatorTexto: "0,67·ρmín (negativa de borda sem continuidade)" }); a.construtiva = true; a.extensao = 0.15 * r.entrada.lx; return a; }
  /* ⚠ sem `a.borda`: o js/concdetalhe.js guarda o aço da borda por esse nome, e o mínimo tomaria o lugar do que vale no encontro com a vizinha */
  function restosDeBorda(p, r) { if (!r.ok) return; var mat = VG().material(r.entrada.fck, null, {}); ["x1", "x2", "y1", "y2"].forEach(function (b) { arr(p.geo.bordas[b].restos).forEach(function (k) { var a = bordaMinima(p, r, b, mat); a.resto = true; a.iniCm = k[0] * 100; a.cotaCm = k[1] * 100; r.armaduras.push(a); }); }); }
  /* O BALANÇO SÓ FICA DE PÉ COM O PESO DA LAJE DE DENTRO: a parede do outro lado dela não pode levantar. Equilíbrio com 1,0 no peso que segura e 1,4 no que tomba (NBR 8681).
     Conta a laje que segue além dela e a parede do andar de cima, se estiver em cima dessa parede. Devolve o vão curto demais, ou null */
  function levanta(p, z, cima, G) {
    var n = p.apoio, eu = n.charAt(0) === "u", L = eu ? p.du : p.dv, q = p.q, ruim = null, M = (p.g + p.ved.g + q) * L * L / 2 + (p.ved.ponta + (p.cobertura ? 0 : p._parapeito)) * L;
    z.forEach(function (k) {
      var d = k.q, Lb = eu ? d.du : d.dv, R = d.g * Lb / 2 - 1.4 * M / Lb, S = d.S[n], em = d[n], a = eu ? d.v0 : d.u0, b = eu ? d.v1 : d.u1;
      arr(d.viz[n]).forEach(function (y) { R += y.q.g * (eu ? y.q.du : y.q.dv) / 2 * y.comp / S.L; });
      cima.forEach(function (w) { var A = G.f(w.a), B = G.f(w.b), ca = eu ? A.u : A.v, cb = eu ? B.u : B.v, da = eu ? A.v : A.u, db = eu ? B.v : B.u, c = Math.min(b, Math.max(da, db)) - Math.max(a, Math.min(da, db)); if (Math.abs(ca - em) < 0.15 && Math.abs(cb - em) < 0.15 && c > 0.3) R += 10 * num(w.t, 0.14) * num(w.altura, 0) * c / S.L; });
      if (R < -1e-6 && (ruim == null || Lb < ruim)) ruim = Lb;
    }); return ruim;
  }
  /* a barra vem da usina com 12 m: passou disso, vai em pedaços iguais emendados por traspasse, com todas as emendas no mesmo lugar (α0t da NBR 6118, 9.5.2.2.1, 100 %) */
  function emendar(p, q) {
    var l0 = Math.ceil(DT().traspasseTracionada(q.phi, VG().material(p.r.entrada.fck, null, {}), 100, { aderencia: "boa" }).l0t / 5 - 1e-9) * 5, n = Math.ceil((q.comprimentoCm - l0) / (BARRA - l0) - 1e-9);
    q.pecas = n; q.l0 = l0; q.nFaixa = q.qtd; q.qtd = q.qtd * n; q.comprimentoCm = Math.ceil((q.comprimentoCm + (n - 1) * l0) / n);
  }
  /* a barra que acaba em borda solta (fora da laje ou furo) para no cobrimento; no corte entre faixas ela passa 5 cm e fica dentro do concreto */
  function acertarSoltas(p, det, cob) {
    det.posicoes.forEach(function (q) {
      if (q.trechosBorda && q.trechosBorda.length) { var t = p.geo.bordas[q.borda] && arr(p.geo.bordas[q.borda].trechos).filter(function (k) { return k.vizId === q.trechosBorda[0].vizId; })[0]; if (t) q.iniBordaCm = t.ini * 100; }
      if (/^(positiva|distribuicao)$/.test(q.tipo) && q.trecho && p.classe !== "balanco") ["1", "2"].forEach(function (k, i) { var n = p.M[q.dir + k]; if (p.S[n].tem || p.solto[n] < 0.5) return; var L = q.dir === "x" ? p.geo.lxCm : p.geo.lyCm, novo = i ? L - cob : cob, d = i ? q.trecho[1] - novo : novo - q.trecho[0]; q.trecho[i] = novo; q.comprimentoCm = Math.round(q.comprimentoCm - d); });
      /* laje de dentro curta: a barra do balanço acaba na face de lá, com gancho. Sem isto ela saía da laje */
      if (q.tipo === "negativa-balanco" && p.limiteCm) { var hk = arr(q.ganchos).reduce(function (s, k) { return s + num(k.pontaCm, 0); }, 0); if (q.comprimentoCm - hk > p.limiteCm - 2 * cob) { var pt = num(q.ganchos[0] && q.ganchos[0].pontaCm, 0); q.ganchos = q.ganchos.concat([{ angulo: 90, pontaCm: pt }]); q.comprimentoCm = Math.floor(p.limiteCm - 2 * cob + hk + pt); } }
      if (q.tipo === "anticolapso") q.trecho = [p.geo.lxCm - cob - q.comprimentoCm, p.geo.lxCm - cob];   /* da ponta do balanço para dentro */
      if (q.comprimentoCm > BARRA) emendar(p, q);
      q.totalM = q.qtd * q.comprimentoCm / 100; q.kg = q.totalM * DT().massaLinear(q.phi);
    });
  }

  function calcular(E, op) {
    op = op || {}; var out = { ok: true, pavs: [], avisos: [] }, uso = { residencial: "resid", escritorio: "comercial", loja: "comercial", deposito: "biblioteca" }[(E || {}).uso] || "resid";
    if (!LJ() || !DT() || !VG()) return { ok: false, pavs: [], avisos: ["O motor de laje não carregou."] };
    var o = { fck: num(op.fck, 25), caa: num(op.caa, 2), uso: uso, continua: op.continua !== false && !((E.opcoes || {}).lajeContinua === false), parapeito: num(op.parapeito, 2) };
    out.opcoes = o; if (!arr(E && E.lajes).length) return { ok: false, pavs: [], avisos: ["Não há laje para detalhar."] };
    /* ⚠ a "laje suposta" é o retângulo que o cálculo usa para carregar a parede quando ninguém desenhou laje: não vira folha de armação, senão a obra recebe ferro de uma laje que não existe */
    var LS = E.lajes.filter(function (l) { return !/^laje suposta/.test(String(l.id)); }); if (!LS.length) return { ok: false, pavs: [], avisos: ["A laje não está modelada: sem o contorno dela não há armação."] };
    arr(E.pavimentos).forEach(function (pv, i) {
      var ls = LS.filter(function (l) { return l.pav === i && arr(l.contorno).length >= 3; }); if (!ls.length) return;
      var P = { i: i, nome: pv.nome || "Pavimento " + (i + 1), grupos: [], paineis: [] }, alt = [], ws = arr(E.paredes).filter(function (w) { return w.pav === i; }), cima = arr(E.paredes).filter(function (w) { return w.pav === i + 1; }), n = 0;
      ls.forEach(function (l) {
        var vig = l.tipo === "unidirecional", G0 = null, so = null; if (vig) { G0 = giroDe(l.contorno); var d = l.dir || { x: 1, z: 0 }; so = Math.abs(d.x * Math.cos(G0) + d.z * Math.sin(G0)) >= Math.abs(-d.x * Math.sin(G0) + d.z * Math.cos(G0)) ? "u" : "v"; }
        var G = grade(l, ws, so), ps = paineisDe(G), h = num(l.esp, 0) || num(pv.espLaje, 0.1); G.tortas.forEach(function (w) { out.avisos.push(P.nome + ": a parede " + w.nome + " está inclinada em relação à laje e não entrou como apoio dela."); });
        ps.sort(function (a, b) { return a.r.j0 - b.r.j0 || a.r.i0 - b.r.i0; }).forEach(function (p) {
          p.nome = "L" + (100 * (i + 1) + ++n); p.id = p.nome; p.h = h; p.g = num(l.g, 0); p.q = num(l.q, 0); p.extra = num(l.extra, Math.max(0, p.g - h * 25)); p.cobertura = !!pv.cobertura; p.u0 = G.U[p.r.i0]; p.u1 = G.U[p.r.i1]; p.v0 = G.V[p.r.j0]; p.v1 = G.V[p.r.j1]; p.vigota = vig; p.G = G; acertarEixos(p, h); p.M = nomesXY(p);
          if (p.classe === "balanco" && p.apoio.charAt(1) === "1") p.M = { x1: p.M.x2, x2: p.M.x1, y1: p.M.y1, y2: p.M.y2 };   /* no balanço, x1 é sempre a parede */
          /* quanto de cada lado sem parede dá para o ar (o resto é corte entre faixas, com laje do outro lado) */
          p.solto = {}; LADOS.forEach(function (q) { var S = p.S[q], ar = 0; for (var m = S.a; m < S.b; m++) { var fora = q.charAt(1) === "0" ? S.k - 1 : S.k; if (!G.tem[S.eixo === "u" ? fora + "," + m : m + "," + fora]) ar++; } p.solto[q] = ar / Math.max(1, S.b - S.a); if (S.vao) out.avisos.push(P.nome + ", laje " + p.nome + ": há um vão de " + br(S.vao) + " m na linha da parede. A laje foi calculada apoiada ali: passe a cinta ou uma viga por cima do vão."); });
          /* na laje de vigota, a parede paralela a ela não é apoio, mas está lá: o que nasce em cima dela desce por ela */
          p.rente = {}; LADOS.forEach(function (q) { var eu = q.charAt(0) === "u", a = eu ? p.v0 : p.u0, b = eu ? p.v1 : p.u1; p.rente[q] = (eu ? G.Vt : G.H).reduce(function (s, w) { return s + (Math.abs(w.em - p[q]) <= JUNTA ? Math.max(0, Math.min(b, w.b) - Math.max(a, w.a)) : 0); }, 0) >= CHEIO * (b - a); });
          /* parede estrutural do andar de cima no meio do painel: não é carga de laje comum, e o resultado sem ela seria falso */
          cima.forEach(function (w) { var a = G.f(w.a), b = G.f(w.b), Lw = Math.sqrt((b.u - a.u) * (b.u - a.u) + (b.v - a.v) * (b.v - a.v)), nk = Math.max(4, Math.ceil(Lw / 0.05)), f = 0, k; for (k = 0; k < nk; k++) { var t = (k + 0.5) / nk; if (caiEm(p, a.u + (b.u - a.u) * t, a.v + (b.v - a.v) * t, 0.15)) f++; } if (f * Lw / nk > 0.3) { p.classe = "pendente"; p.motivo = "a parede estrutural " + w.nome + " do andar de cima apoia no meio dela: precisa de viga ou de parede embaixo"; } });
          arr(E.pontuais).forEach(function (c) { if (c.pav !== i) return; var q = G.f(c); if (q.u > p.u0 && q.u < p.u1 && q.v > p.v0 && q.v < p.v1) out.avisos.push(P.nome + ", laje " + p.nome + ": " + (c.nome || "carga concentrada") + " de " + br(num(c.g, 0) + num(c.q, 0), 1) + " kN em cima dela não entrou na armação. Conferir à parte."); });
        });
        vizinhos(ps); engastes(ps, o.continua && !vig);
        /* depois dos engastes: a carga espalhada que equivale à parede depende de como a borda está presa */
        ps.forEach(function (p) { p.ved = vedacao(p, G, arr(E.lineares).filter(function (r) { return r.pav === i && r.a && r.b; })); p._parapeito = o.parapeito; }); P.grupos.push({ laje: l, G: G, paineis: ps, vigota: vig, h: h }); P.paineis = P.paineis.concat(ps);
      });
      P.paineis.forEach(function (p) {
        if (p.classe === "balanco" && !p.cobertura && p.q < num(SACADA[E.uso], 2.5)) { p.q = num(SACADA[E.uso], 2.5); p.sacada = true; }
        if (p.classe === "balanco") { var z = p.viz[p.apoio].filter(function (k) { return k.q.classe !== "pendente" && k.q.classe !== "balanco"; }), Lx = p.x === "u" ? p.du : p.dv; 
          /* ⚠ o balanço não tem outro apoio: precisa de laje atrás no comprimento TODO. Os 2/3 valem para a continuidade entre lajes; com um furo atrás de 1/3 dele, as barras daquele trecho acabavam no vazio */
          var atras = z.reduce(function (s, k) { return s + k.comp; }, 0), Sp = p.S[p.apoio].L; if (atras < Sp - 0.15) { p.classe = "pendente"; p.motivo = atras > 0.3 ? "balanço de " + br(Lx) + " m com laje do outro lado da parede só em " + br(atras) + " m dos " + br(Sp) + " m dele: o trecho sem laje atrás precisa de viga" : "balanço de " + br(Lx) + " m sem laje do outro lado da parede para segurar"; }
          else { var lim = 1e9; z.forEach(function (k) { var d = k.q, eu = p.x === "u", Sd = d.S[p.apoio], alem = arr(d.viz[p.apoio]).reduce(function (m, y) { return Math.max(m, eu ? y.q.du : y.q.dv); }, 0); if (!Sd.tem && d.solto[p.apoio] < 0.5) alem = 99; lim = Math.min(lim, Lx + (eu ? d.du : d.dv) + (alem || (Sd.tem ? Sd.t / 2 : 0))); }); p.limiteCm = lim * 100; var cur = levanta(p, z, cima, p.G); if (cur != null) p.curta = cur; } }
        if (p.vigota) { if (p.classe !== "pendente") vigotas(p); return; }
        if (p.classe === "pendente") return;
        var r = LJ().dimensionarLaje(entradaDe(p, o, p.h), { agregado: "granito" }); p.r = r; porBorda(p, r);
        if (!r.ok || !r.atende) { p.falha = r.ok ? r.governa : (r.motivo || "não fechou"); for (var hc = Math.ceil(p.h * 100 + 0.01); hc <= 20; hc++) { var r2 = LJ().dimensionarLaje(entradaDe(p, o, hc / 100), { agregado: "granito" }); if (r2.ok && r2.atende) { p.hSugerido = hc; break; } } }
        if (p.curta != null) { p.falha = "a laje de dentro tem só " + br(p.curta) + " m e não segura o balanço: a parede do outro lado dela levanta"; p.hSugerido = null; }
        p.geo = geometria(p, o); restosDeBorda(p, r); p.atende = !!(r.ok && r.atende && !p.falha);
      });
      /* na parede onde nasce um balanço, a negativa dele já passa por cima: a de borda da laje de dentro seria aço em dobro */
      P.paineis.forEach(function (p) { if (p.classe !== "balanco" || !p.r || !p.r.ok) return; p.viz[p.apoio].forEach(function (z) { if (!z.q.r || !z.q.r.ok || z.comp < 0.9 * z.q.S[OPOSTO[p.apoio]].L) return; var b = ["x1", "x2", "y1", "y2"].filter(function (k) { return z.q.M[k] === OPOSTO[p.apoio]; })[0]; z.q.r.armaduras = z.q.r.armaduras.filter(function (a) { return !(a.construtiva && a.borda === b); }); }); });
      /* ⚠ só a que passa: com a reprovada na conta, a negativa do encontro ficava com ela, que não sai na lista, e a vizinha aprovada ia para a obra sem essa barra */
      var ok = P.paineis.filter(function (p) { return p.r && p.r.ok && p.atende; });
      if (ok.length) {
        var an = { modelo: { barras: [], nos: [{ y: 0 }], pecas: { vigas: {}, pilares: {} }, lajes: ok.map(function (p) { return { id: p.id, marca: p.nome, tipo: "macica" }; }) } }, D = DT().detalharDeAnalise(an, null, null, ok.map(function (p) { return { res: p.r, g: p.geo }; }), {});
        D.lajes.forEach(function (d) { var p = ok.filter(function (q) { return q.id === d.id; })[0]; if (!p) return; acertarSoltas(p, d, p.r.entrada.cobrimentoPos); p.det = d; p.lm = { poli: [{ x: p.u0, z: p.v0 }, { x: p.u1, z: p.v0 }, { x: p.u1, z: p.v1 }, { x: p.u0, z: p.v1 }], ed: LADOS.map(function (n) { return { L: p.S[n].L, tipo: p.eng[n] ? "engastada" : "simples" }; }), map: { x1: LADOS.indexOf(p.M.x1), x2: LADOS.indexOf(p.M.x2), y1: LADOS.indexOf(p.M.y1), y2: LADOS.indexOf(p.M.y2) } }; });
        var k = 0; P.paineis.forEach(function (p) { arr(p.det && p.det.posicoes).forEach(function (q) { q.id = "N" + (++k); q.elemento = p.nome; }); });
      }
      P.paineis.forEach(function (p) { if (p.classe === "pendente") out.avisos.push(P.nome + ", laje " + p.nome + " (" + br(p.du) + " x " + br(p.dv) + " m): " + p.motivo + ". Ficou sem armação."); else if (p.falha) out.avisos.push(P.nome + ", laje " + p.nome + ": não passa com " + br(p.h * 100, 0) + " cm (" + p.falha + ")." + (p.hSugerido ? " Com " + p.hSugerido + " cm passa." : p.curta != null ? " Encurte o balanço ou ponha apoio na ponta dele." : " Nem com 20 cm: diminua o vão.")); if (p.r && arr(p.r.pendencias).some(function (t) { return /^Altern/.test(t); })) alt.push(p.nome); });
      /* ⚠ 27/12/2026: a caixa ocupa 1 m² e entra como se cobrisse o painel. Não há no programa conta de placa com carga num pedaço só: avisa em vez de dar o momento por certo */
      P.paineis.forEach(function (p) { if (p.classe !== "pendente" && p.ved && p.ved.agua > 0) out.avisos.push(P.nome + ", laje " + p.nome + ": tem caixa d'água de " + br(p.ved.agua, 1) + " kN em cima. O peso entrou espalhado no painel inteiro, e debaixo da caixa o momento é maior que o desta conta. Apoie a caixa em vigas que descarregam nas paredes ou confira a armação ali à parte."); });
      if (alt.length) out.avisos.push(P.nome + ", laje " + alt.join(", ") + ": a sobrecarga passa de 5 kN/m² ou da metade da carga total. A conta usa a laje toda carregada; carregar um vão e outro não (NBR 6118, 14.7.1) fica para conferir à parte.");
      out.pavs.push(P);
    });
    out.ok = out.pavs.length > 0; out.passa = out.pavs.every(function (P) { return P.paineis.every(function (p) { return p.classe !== "pendente" && !p.falha; }); }); return out;
  }

  /* ---------------------------------------------------------------- laje de vigota treliçada: a série do catálogo que vence o vão */
  function vigotas(p) {
    var LP = dep("LajesPre", "./lajespre.js"), L = p.x === "u" ? p.du : p.dv, W = p.x === "u" ? p.dv : p.du, l = []; p.vao = L; p.larg = W; if (!LP || p.classe === "balanco") { p.classe = "pendente"; p.motivo = p.classe === "balanco" || LP ? "balanço em laje de vigota: arme maciço, com negativa" : "o catálogo de vigotas não carregou"; return; }
    ["trelicada-eps", "trelicada-ceramica"].forEach(function (t) { l = l.concat(LP.escolher({ tipo: t, vaoM: L, sobrecargaKnM2: p.q + p.ved.g, revestimentoKgfM2: p.extra * 101.97, apoio: "simples" }).atendem); });
    l.sort(function (a, b) { return a.h - b.h; }); var cabe = l.filter(function (x) { return x.h <= p.h * 100 + 0.01; }), m = cabe[cabe.length - 1] || l[0];
    if (!m) { p.falha = "nenhuma série do catálogo vence " + br(L) + " m com essa carga"; return; }
    var S = LP.serie(m.serie); p.serie = { nome: m.designacao, h: m.h, intereixo: S.intereixo, enchimento: S.enchimento, reforco: (m.resultado.armaduraAdicional || {}).texto || "sem reforço", fonte: m.resultado.fonte, capa: S.hCapa }; p.nVig = Math.max(1, Math.round(W * 100 / S.intereixo)); p.compVig = L; p.atende = cabe.length > 0;
    if (!cabe.length) { p.falha = "altura menor que a do catálogo"; p.hSugerido = m.h; }
  }

  var AlvLaje = { calcular: calcular, grade: grade, paineisDe: paineisDe, LADOS: LADOS, OPOSTO: OPOSTO };
  global.AlvLaje = AlvLaje;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvLaje;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
