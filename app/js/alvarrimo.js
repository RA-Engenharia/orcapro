/* =====================================================================
 * alvarrimo.js — PAREDE DE BLOCO ESTRUTURAL QUE SEGURA TERRA OU ÁGUA (motor puro, ES5, Node-testável). 27/12/2026, pedido do Rogério:
 * "paredes de contenção feitas com bloco de concreto estrutural, com empuxo paramétrico de acordo com o solo"; no reservatório o empuxo é de dentro
 * para fora e, com solo dos lados, de fora para dentro até o nível da terra e da água.
 *
 *   AlvArrimo.calcular(e) → { ok, erros, avisos, casos, parede(s), base, quant, … }     (contrato no fim do cabeçalho)
 *
 * O MÉTODO
 *   · EMPUXO: js/infcontempuxo.js (Rankine por camadas, coesão desprezada, água hidrostática γw 9,81). Muro livre em cima e dos lados: empuxo ATIVO.
 *     Muro travado em cima ou dos lados e reservatório: a parede não anda o bastante, vale o empuxo EM REPOUSO, K0 = 1 − sen φ' (Jaky).
 *   · ESFORÇOS: placa elástica (js/placaelastica.js) presa na base; lados livres = balanço puro; lados presos = envoltória de lado engastado e lado apoiado
 *     (e, no reservatório, também a base apoiada, porque a laje de fundo gira um pouco). O cortante é a reação da própria placa na borda.
 *   · ALVENARIA ARMADA (NBR 16868-1:2020): parede com TODOS OS FUROS CHEIOS; MRd = As·fs·z, z = d − 0,4x ≤ 0,95d,
 *     x ≤ 0,45d, fd = 0,7·fpk/2,0; ferro principal mínimo 0,10% da seção (dispensa com MRd ≥ 1,4·MSd), o outro sentido 0,05%; cortante fvk = 0,35 + 17,5ρ ≤ 0,7 MPa;
 *     bloco cerâmico de furo liso: 75% da tensão com Ø 12,5 e 50% de Ø 16 para cima; cobrimento de graute de 15 mm.
 *   · RESERVATÓRIO: a tensão do aço cai à metade para segurar a abertura das fissuras (critério de projeto); a parede ainda leva a tração que a vizinha puxa.
 *   · BASE do muro: tombamento, deslizamento e pressão no solo (peso da terra sobre o calcanhar, subpressão da água). FS são critério, editáveis.
 *     Laje de fundo do reservatório: pressão com ele cheio, flutuação com ele vazio (NBR 6122:2022, 6.2.1.1.3: 1,1).
 * ⚠ NÃO FAZ: ruptura global do talude (js/infcontestab.js), recalque, compactação pesada encostada na parede, sismo, laje de tampa.
 * ⚠ Sem nível d'água informado a conta supõe dreno funcionando atrás do muro: o aviso sai sempre.
 *
 * ENTRADA (metros, kN, kPa, graus)
 *   { uso: "arrimo"|"reservatorio", H (altura da parede em bloco), L (comprimento entre travamentos), lados: "livres"|"presos", topo: "livre"|"travado",
 *     A, B (medidas internas do reservatório), t (0.14|0.19), material, fbk, solo: { nome, gama, gsat, phi } ou camadas: [{ topo, gama, gsat, phi, nome }] (topo = altura acima da base),
 *     terra (altura de terra acima da base), na (nível d'água acima da base, null = sem água), q (kPa), agua (lâmina interna), sigAdm (kPa), phiBase, fck, cob,
 *     base: { bp, bt, h } (vazio = o programa escolhe), forma: "t"|"dentro"|"fora", fsTomb, fsDesliz }
 * Teste: node tools/test-alvarrimo.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function AE() { return dep("AlvEstrutural", "./alvestrutural.js"); }
  function PE() { return dep("PlacaElastica", "./placaelastica.js"); }
  function EM() { return dep("InfContEmpuxo", "./infcontempuxo.js"); }
  function CV() { return dep("ConcViga", "./concviga.js"); }
  function CL() { return dep("ConcLaje", "./conclaje.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function sobe(v, p) { return r3(Math.ceil(v / p - 1e-6) * p); }
  function rad(g) { return g * Math.PI / 180; }
  var GW = 9.81, GF = 1.4, GM = 2.0, FYD = 500 / 1.15, G_CONC = 25, G_ALV = 22, FS_FLUT = 1.1;   /* G_ALV: bloco com todos os furos cheios, por baixo (entra a favor do muro) */
  /* casca pelo MENOR furo que a NBR 6136 aceita (70 mm no bloco de 14, 110 mm no de 19): o furo do bloco comprado pode ser maior, nunca menor */
  var CASCA = { "0.14": 0.035, "0.19": 0.040 }, COB_GRAUTE = 0.015, FIADA = 0.20, FURO = 0.20;
  var FBK_SOLO = 8;   /* bloco de concreto em contato com o solo ou com água: classe A da NBR 6136, fbk 8 para cima */
  var AREA = { 8: 0.503, 10: 0.785, 12.5: 1.227, 16: 2.011, 20: 3.142 };
  var FONTE = ["ABNT NBR 16868-1:2020, conferida em cópia de consulta (o responsável técnico confere no exemplar dele antes de assinar)", "ABNT NBR 6122:2022 (flutuação e base)", "GERSCOVICH, D. Empuxos de terra. FEUERJ, 2010 (Rankine)", "UNESP, notas de aula de obras de terra (empuxo em repouso, K0 = 1 − sen φ')"];

  /* ------------------------------------------------ EMPUXO */
  function K0(phi) { return 1 - Math.sin(rad(phi)); }
  /* o ângulo que faz o Rankine ativo dar um K escolhido: assim o repouso usa o mesmo motor de camadas e de água */
  function phiDeK(K) { return 90 - 2 * Math.atan(Math.sqrt(K)) * 180 / Math.PI; }
  /* pressão horizontal da terra + água por fora, em função da altura acima da base → { p(y), E, y, K, u(y) } */
  function empuxoFora(e, repouso) {
    var h = num(e.terra, 0), nada = { p: function () { return 0; }, u: function () { return 0; }, s: function () { return 0; }, E: 0, M: 0, K: 0 }; if (!(h > 0.01)) return nada;
    var cam = arr(e.camadas).length ? e.camadas : [Object.assign ? Object.assign({ topo: h }, e.solo) : (function () { var o = { topo: h }, k; for (k in e.solo) o[k] = e.solo[k]; return o; })()];
    var r = EM().calcular({ teoria: "rankine", modo: "ativo", cotaTopo: h, cotaBase: 0, q: num(e.q, 0), nivelAgua: num(e.na, 0) > 0 ? Math.min(h, num(e.na, 0)) : null, desprezarCoesao: true,
      camadas: cam.map(function (c) { var f = num(c.phi, 0); return { nome: c.nome || "solo", topo: num(c.topo, h), gamma: num(c.gama, null), gsat: num(c.gsat, null), c: 0, phi: repouso ? phiDeK(K0(f)) : f }; }) });
    if (!r.ok) return { erro: r.pendencias.join(" ") };
    var d = r.diagrama;
    function em(y, k) { var z = h - y, i; if (z < -1e-9) return 0; for (i = 0; i + 1 < d.length; i++) if (d[i + 1].z - d[i].z > 1e-9 && z <= d[i + 1].z + 1e-9) { var a = d[i], b = d[i + 1], s = Math.max(0, (z - a.z) / (b.z - a.z)); return a[k] + (b[k] - a[k]) * s; } return d.length ? d[d.length - 1][k] : 0; }
    function s(y) { return em(y, "sEf"); } function u(y) { return em(y, "u"); }
    var K = r.K.map(function (q) { return q.K; });
    return { s: s, u: u, p: function (y) { return s(y) + u(y); }, E: r.Eh + r.Ew, M: r.momento, K: Math.max.apply(null, K), Ks: r.K };
  }
  function integra(p, h) { var n = 400, E = 0, M = 0; for (var i = 0; i < n; i++) { var y = (i + 0.5) * h / n, v = p(y) * h / n; E += v; M += v * y; } return { E: E, M: M }; }

  /* ------------------------------------------------ PLACA: x ao longo da parede, z = altura. Carga positiva empurra para o lado oposto a ela */
  function esforcos(L, H, E, t, p, cond) {
    var livre = cond.lados === "livre", nx = livre ? 4 : Math.max(12, Math.min(48, Math.round(L / 0.2))), nz = Math.max(14, Math.min(30, Math.round(H / 0.1))), tol = 1e-6, LL = livre ? 1 : L;
    /* balanço puro: sem Poisson, para dar o momento exato da faixa de 1 m */
    var pl = PE().placa({ nx: nx, nz: nz, dx: LL / nx, dz: H / nz, E: E, nu: livre ? 0 : 0.2, h: t, kv: 0, levanta: false, presos: function (n) {
      var r = [0, 0, 0]; function s(a) { r = [r[0] || a[0], r[1] || a[1], r[2] || a[2]]; }
      if (n.z < tol) s(cond.base === "apoiada" ? [1, 1, 0] : [1, 1, 1]);
      if (n.z > H - tol && cond.topo === "travado") s([1, 1, 0]);
      if (!livre && (n.x < tol || n.x > LL - tol)) s(cond.lados === "apoiado" ? [1, 0, 1] : [1, 1, 1]);
      return r; } });
    /* carga consistente por faixa: a resultante e o momento da pressão linear não dependem da malha */
    var F = pl.novaCarga(), dz = H / nz, dx = LL / nx;
    pl.con.forEach(function (c) { var z0 = pl.nos[c[0]].z, g = 0.288675, a = 0, b = 0; [-g, g].forEach(function (s) { var u = 0.5 + s, v = p(z0 + u * dz) * dz * dx / 2; a += v * (1 - u); b += v * u; }); F[c[0]] += a / 2; F[c[1]] += a / 2; F[c[2]] += b / 2; F[c[3]] += b / 2; });
    var r = pl.resolver(F); if (!r.ok) return { ok: false, motivo: r.motivo };
    var o = { ok: true, L: LL, H: H, nos: pl.nos, con: pl.con, w: r.w, Mx: r.Mx, Mz: r.Mz, Mxz: r.Mxz, p: pl.nos.map(function (n) { return p(n.z); }), Vbase: 0, Vlado: [], Vtopo: 0 };
    /* reação por metro nas bordas presas, sem os cantos (lá a placa fina concentra uma força que não é cortante) */
    pl.nos.forEach(function (n, i) {
      var R = Math.abs(1e12 * r.w[i]), cx = n.x < tol || n.x > LL - tol, cz = n.z < tol, ct = n.z > H - tol;
      if (cz && !(cx && !livre)) o.Vbase = Math.max(o.Vbase, R / (cx ? dx / 2 : dx));
      if (ct && !cx && cond.topo === "travado") o.Vtopo = Math.max(o.Vtopo, R / dx);
      if (cx && !livre && !cz && !(ct && cond.topo === "travado")) o.Vlado.push({ x: n.x, z: n.z, V: R / (ct ? dz / 2 : dz) });
    });
    /* o pico do lado preso no canto de cima cresce com a malha fina e não é cortante de projeto: vale a média numa faixa de 40 cm */
    o.VladoMax = o.Vlado.reduce(function (m, q) { var a = Math.max(0, Math.min(H - 0.4, q.z - 0.2)), s = 0, c = 0; o.Vlado.forEach(function (r) { if (r.x === q.x && r.z >= a - tol && r.z <= a + 0.4 + tol) { s += r.V; c++; } }); return c ? Math.max(m, s / c) : m; }, 0);
    return o;
  }

  /* ------------------------------------------------ SEÇÃO ARMADA (faixa de 1 m) */
  function tensaoAco(material, fi, tanque) { var f = material === "concreto" || fi <= 10 ? 1 : (fi <= 12.5 ? 0.75 : 0.5); return FYD * f * (tanque ? 0.5 : 1); }
  function mrd(As, d, fd, fs) { var x = As / 1e4 * fs / (0.8 * fd); return x > 0.45 * d ? 0.8 * 0.45 * d * fd * 1000 * (d - 0.4 * 0.45 * d) : As / 1e4 * fs * 1000 * Math.min(0.95 * d, d - 0.4 * x); }
  /* escolhe bitola e passo (múltiplos do furo ou da fiada). Md em kN·m/m, Nd = tração junto (kN/m) */
  function escolher(Md, Nd, o, dDe, passo, minimo) {
    var melhor = null, motivo = "a alvenaria esmaga antes: use bloco mais largo ou de maior fbk", lim = (o.tanque ? 0.2 : Math.min(6 * o.t, minimo === "principal" ? 0.8 : 0.6)) + 1e-9, custo = 1e9;   /* reservatório: barra em todo furo e em toda fiada, para a fissura abrir pouco */
    [8, 10, 12.5, 16, 20].forEach(function (fi) {
      var d = dDe(fi / 1000), fs = tensaoAco(o.material, fi, o.tanque), v = AE().viga(1, d, o.fd, Math.max(Md, 1e-6), fs, o.t); if (!(d > 0.03) || !v.ok) return;
      var As = v.As + Math.max(0, Nd) / (fs * 1000) * 1e4; if (minimo === "principal") { var c = AE().viga(1, d, o.fd, Math.max(1.4 * Md, 1e-6), fs, o.t), amin = 0.001 * o.t * 1e4; As = Math.max(As, c.ok ? Math.min(amin, c.As + Math.max(0, Nd) / (fs * 1000) * 1e4) : amin); } else As = Math.max(As, (o.tanque ? 0.001 : 0.0005) * o.t * 1e4);
      for (var k = 4; k >= 1; k--) { var s = k * passo, a = AREA[fi] / s; if (s > lim || a < As - 1e-9) continue;
        var q = { ok: true, fi: fi, s: r3(s), As: a, AsReq: As, AsCalc: v.As, d: d, fs: fs, MRd: mrd(a - Math.max(0, Nd) / (fs * 1000) * 1e4, d, o.fd, fs) }; var cs = a + (minimo === "principal" ? 0.15 * fi : 0); if (cs < custo - 1e-6 || (Math.abs(cs - custo) < 1e-6 && s > melhor.s)) { melhor = q; custo = cs; } break; }   /* a barra grossa pede base mais alta para ancorar: por isso o peso da bitola */
      motivo = "não cabe o ferro necessário (" + br(As, 1) + " cm²/m) num furo só: use bloco mais largo, contrafortes ou parede mais baixa";
    });
    if (!melhor) return { ok: false, motivo: motivo }; melhor.uso = Md > 1e-9 ? Md / melhor.MRd : 0; melhor.texto = "Ø " + br(melhor.fi, melhor.fi % 1 ? 1 : 0) + " a cada " + br(melhor.s * 100, 0) + " cm"; return melhor;
  }
  /* EMENDA do ferro em pé com a espera da base (m): NBR 16868-1, 12.8, manda seguir a NBR 6118, com todas as barras no mesmo lugar. ⚠ 27/12/2026: era 45 diâmetros fixos, metade do que
   * pede a barra com a tensão toda. A tensão que a barra tem de verdade no pé reduz (As calculado / As posto), com os mínimos da norma. */
  function emendaDe(b, M, o) {
    var CD = dep("ConcDetalhe", "./concdetalhe.js"), r = Math.max(0.05, Math.min(1, GF * M / b.MRd) * b.fs / FYD), mt = CV().material(Math.max(15, num(o.fgk, 20)), 500), q = null; try { q = CD.traspasseTracionada(b.fi, mt, 100, { AsCalc: r, AsEf: 1 }); } catch (e) {}
    if (!q || !(q.l0t > 0)) { var fbd = 2.25 * 0.7 * 0.3 * Math.pow(num(o.fgk, 20), 2 / 3) / 1.4; return sobe(Math.max(2 * b.fi / 4000 * FYD / fbd * r, 0.2), 0.05); } return sobe(q.l0t / 100, 0.05);
  }
  /* inércia fissurada por metro, para o deslocamento */
  function inerciaII(As, d, n) { var a = n * As / 1e4, x = -a + Math.sqrt(a * a + 2 * a * d); return x * x * x / 3 + a * (d - x) * (d - x); }

  /* a parede com os casos dela: cs = [{ nome, p(y), lado: "fora"|"dentro" (de onde vem a carga) }] */
  function parede(nome, L, o, cs) {
    var R = { nome: nome, L: r3(L), H: o.H, t: o.t, ok: true, erros: [], casos: [] }, mods = o.lados === "livres" ? [{ lados: "livre" }].concat(o.topo === "travado" ? [{ lados: "livre", base: "apoiada" }] : []) : [{ lados: "engastado" }, { lados: "apoiado" }, { lados: "engastado", base: "apoiada" }];
    /* ⚠ com o topo ou os lados presos, o pé também é calculado solto: a base sobre o solo gira, e aí o vão recebe mais (27/12/2026, revisão independente) */
    /* env: [face][sentido]: a face é a tracionada, "carga" = do lado de onde vem o empuxo, "oposta" = a outra */
    var pico = { fora: { v: 0, h: 0 }, dentro: { v: 0, h: 0 } }, V = 0, Vh = 0, wm = 0;
    cs.forEach(function (c) {
      var g = null; mods.forEach(function (m) {
        var s = esforcos(L, o.H, o.E, o.t, c.p, { lados: m.lados, base: m.base, topo: o.topo }), N, i; if (!s.ok) { R.ok = false; R.erros.push("Parede " + nome + ": " + s.motivo + "."); return; } N = s.nos.length;
        if (!g) { g = { nome: c.nome, lado: c.lado, L: s.L, H: s.H, nos: s.nos, con: s.con, p: s.p, w: s.w.slice(), Mv: new Float64Array(N), Mh: new Float64Array(N), vc: 0, vo: 0, hc: 0, ho: 0, V: 0, Vh: 0 }; g.vLado = s.Vlado; }
        for (i = 0; i < N; i++) { var tq = Math.abs(s.Mxz[i]); if (Math.abs(s.w[i]) > Math.abs(g.w[i])) g.w[i] = s.w[i];
          var vo = s.Mz[i] + tq, vc = tq - s.Mz[i], ho = s.Mx[i] + tq, hc = tq - s.Mx[i]; g.Mv[i] = Math.max(g.Mv[i], Math.abs(s.Mz[i]) + tq); g.Mh[i] = Math.max(g.Mh[i], Math.abs(s.Mx[i]) + tq);
          g.vo = Math.max(g.vo, vo); g.vc = Math.max(g.vc, vc); g.ho = Math.max(g.ho, ho); g.hc = Math.max(g.hc, hc); }
        g.V = Math.max(g.V, s.Vbase, s.Vtopo); g.Vt = Math.max(g.Vt || 0, s.Vtopo); g.Vh = Math.max(g.Vh, s.VladoMax);
      }); if (!g) return;
      var de = c.lado, para = c.lado === "fora" ? "dentro" : "fora"; pico[de].v = Math.max(pico[de].v, g.vc); pico[de].h = Math.max(pico[de].h, g.hc); pico[para].v = Math.max(pico[para].v, g.vo); pico[para].h = Math.max(pico[para].h, g.ho);
      V = Math.max(V, g.V); Vh = Math.max(Vh, g.Vh); g.Mbase = g.vc; R.casos.push(g);
    });
    if (!R.ok) return R;
    /* no canto do reservatório as duas paredes trocam momento: a curta recebe o da comprida, mesmo sem carga que o peça sozinha */
    if (o.canto) { pico.fora.h = Math.max(pico.fora.h, o.canto.fora); pico.dentro.h = Math.max(pico.dentro.h, o.canto.dentro); } if (o.soEsforco) { R.M = pico; return R; }
    /* ferro: numa face só, encostado na face mais puxada, quando a outra quase não traciona; senão nas duas */
    var casca = CASCA[o.t.toFixed(2)] || 0.025, dv = function (fi) { return o.t - casca - COB_GRAUTE - fi / 2; }, dh = function (fi) { return dv(fi) - 0.0125; };
    var face = pico.fora.v >= pico.dentro.v ? "fora" : "dentro", outra = face === "fora" ? "dentro" : "fora"; R.face = face;
    var dRev = function (fi) { return casca + COB_GRAUTE + fi / 2; };   /* o mesmo ferro visto pela outra face */
    R.v = {}; R.h = {}; R.v[face] = escolher(GF * pico[face].v, 0, o, dv, FURO, "principal");
    function serve(b, M, d) { return b.ok && (M < 1e-9 || mrd(b.As, d, o.fd, tensaoAco(o.material, b.fi, o.tanque)) >= M); }
    if (!serve(R.v[face], GF * pico[outra].v, dRev(R.v[face].fi / 1000))) R.v[outra] = escolher(GF * pico[outra].v, 0, o, dv, FURO, "principal");
    var N = GF * num(o.tracao, 0); R.tracao = num(o.tracao, 0); var dois = !!R.v[outra] || (pico[outra].h > 0.3 * pico[face].h && o.lados !== "livres");
    if (o.lados === "livres") R.h[face] = escolher(0, 0, o, dh, FIADA, "secundario");
    else { R.h[face] = escolher(GF * pico[face].h, dois ? N / 2 : N, o, dh, FIADA, "secundario"); if (dois || !serve(R.h[face], GF * pico[outra].h, dRev(R.h[face].fi / 1000))) R.h[outra] = escolher(GF * pico[outra].h, N / 2, o, dh, FIADA, "secundario"); }
    [["v", "em pé"], ["h", "deitado"]].forEach(function (k) { ["fora", "dentro"].forEach(function (f) { var b = R[k[0]][f]; if (b && !b.ok) { R.ok = false; R.erros.push("Parede " + nome + ", ferro " + k[1] + ": " + b.motivo + "."); } }); });
    R.M = pico; R.V = r2(V); R.Vh = r2(Vh); if (o.topo === "travado") R.Vtopo = r2(Math.max.apply(null, R.casos.map(function (g) { return g.Vt || 0; })));
    if (R.ok) { var soma = 0; ["v", "h"].forEach(function (k) { ["fora", "dentro"].forEach(function (f) { if (R[k][f]) soma += R[k][f].fi / 1000; }); }); var vivo = o.t - 2 * casca - (R.v.fora && R.v.dentro || R.h.fora && R.h.dentro ? 2 : 1) * COB_GRAUTE - soma; R.livre = vivo;
      if (vivo < 0.02) { R.ok = false; R.erros.push("Parede " + nome + ": as barras não cabem no furo com 2 cm livres para o graute (sobram " + br(Math.max(0, vivo) * 100, 1) + " cm). Use bloco mais largo."); } }
    if (R.ok) {
      /* cortante na base (junta deitada, com o ferro em pé atravessando) e no lado (com o ferro deitado) */
      function cis(V, b) { var ro = Math.min(0.02, b.As / 1e4 / b.d), fvd = Math.min(0.7, 0.35 + 17.5 * ro) / GM, tau = GF * V / b.d / 1000; return { tau: tau, fvd: fvd, uso: tau / fvd, d: b.d }; }
      R.cis = cis(V, R.v[face]); if (o.lados !== "livres") { R.cisLado = cis(Vh, R.h[face]); if (R.cisLado.uso > 1.0005) { R.ok = false; R.erros.push("Parede " + nome + ": o cortante no encontro com a parede de lado passa do limite (" + br(R.cisLado.uso * 100, 0) + "%). Use bloco mais largo ou apoios mais próximos."); } }
      if (R.cis.uso > 1.0005) { R.ok = false; R.erros.push("Parede " + nome + ": o cortante na base passa do limite (" + br(R.cis.uso * 100, 0) + "%). Use bloco mais largo, contrafortes mais próximos ou uma parede mais baixa."); }
      var I1 = Math.pow(o.t, 3) / 12, I2 = inerciaII(R.v[face].As, R.v[face].d, 210000 / (o.E / 1000)), f = Math.max(1, I1 / I2); R.casos.forEach(function (g) { for (var i = 0; i < g.w.length; i++) { g.w[i] *= f; wm = Math.max(wm, Math.abs(g.w[i])); } }); R.wmax = wm;
      ["fora", "dentro"].forEach(function (q) { var b = R.v[q]; if (b && b.ok) b.emenda = emendaDe(b, pico[q].v, o); });
      /* deslocamento final = 2 x o inicial, pela fluência (9.2.4); limite de 10.3.2: L/150 em balanço, L/300 nos demais, e 10 mm */
      var bal = o.lados === "livres" && o.topo !== "travado", Lw = bal || o.lados === "livres" ? o.H : Math.min(o.H, L); R.desloc = { w: 2 * wm, lim: Math.min(Lw / (bal ? 150 : 300), 0.010), balanco: bal, vao: Lw }; R.desloc.ok = R.desloc.w <= R.desloc.lim + 1e-9;
      R.uso = Math.max.apply(null, [R.cis.uso, R.cisLado ? R.cisLado.uso : 0].concat(["fora", "dentro"].map(function (f) { return R.v[f] ? GF * pico[f].v / R.v[f].MRd : 0; }), ["fora", "dentro"].map(function (f) { return R.h[f] && o.lados !== "livres" ? GF * pico[f].h / R.h[f].MRd : 0; })));
    }
    return R;
  }

  /* ------------------------------------------------ BASE DO MURO: sapata em faixa. x a partir da ponta de fora (pé); calcanhar embaixo da terra */
  function estabilidade(o, g) {
    var B = g.bp + o.t + g.bt, hT = o.terra, na = num(o.na, 0) > 0 ? Math.min(hT, o.na) : 0, H = hT + g.h, rep = o.repouso, S = o.solo, i;
    /* o empuxo no plano do calcanhar desce até o fundo da sapata */
    var e2 = {}; for (i in o) e2[i] = o[i]; e2.terra = H; e2.na = na > 0 ? na + g.h : null; e2.camadas = arr(o.camadas).map(function (c) { var n = {}, k; for (k in c) n[k] = c[k]; n.topo = num(c.topo, hT) + g.h; return n; }); var E = empuxoFora(e2, rep); if (E.erro) return { ok: false, motivo: E.erro };
    var f = [["parede", g.bp + o.t / 2, G_ALV * o.t * o.H], ["sapata", B / 2, G_CONC * B * g.h]], gT = 0, nh = 40;
    for (i = 0; i < nh; i++) { var y = (i + 0.5) * hT / nh, c = camadaEm(o, y); gT += (y < na ? c.gsat : c.gama) * hT / nh; }
    f.push(["terra", B - g.bt / 2, gT * g.bt]); if (num(o.N, 0) > 0) f.push(["carga de cima", g.bp + o.t / 2, num(o.N, 0)]);
    var V = 0, Mr = 0; f.forEach(function (q) { V += q[2]; Mr += q[2] * q[1]; });
    /* subpressão com o valor total em toda a sapata (NBR 6120:2019, 5.6), sem contar com alívio na ponta de fora */
    var U = na > 0 ? (na + g.h) * GW * B : 0, xU = B / 2, Ms = E.M, Hh = E.E;
    /* parede travada em cima: a laje segura parte do empuxo; na base ficam o momento e o cortante da parede */
    if (o.Mb != null) { Hh = o.Vb + integra(function (y) { return E.p(y); }, g.h).E; Ms = o.Mb + o.Vb * g.h + integra(function (y) { return E.p(y); }, g.h).M; }
    var Vl = V - U, x = Vl > 0 ? (Mr - Ms - U * xU) / Vl : -1, ec = B / 2 - x, s1, s2, mu = Math.tan(rad(2 / 3 * phiDaBase(o)));
    function pressao(N, xx) { var c = B / 2 - xx; if (Math.abs(c) <= B / 6) return [N / B * (1 + 6 * c / B), N / B * (1 - 6 * c / B)]; if (xx > 0 && xx < B) return [c > 0 ? 2 * N / (3 * xx) : 0, c > 0 ? 0 : 2 * N / (3 * (B - xx))]; return [1e9, 0]; }
    var ps = pressao(Vl, x); s1 = ps[0]; s2 = ps[1];
    /* a sobrecarga em cima do calcanhar pesa no solo, mas não conta para segurar o muro */
    var Nq = Vl + num(o.q, 0) * g.bt, pq = Nq > 0 ? pressao(Nq, (Mr + num(o.q, 0) * g.bt * (B - g.bt / 2) - Ms - U * xU) / Nq) : [0, 0], sMax = Math.max(s1, s2, pq[0], pq[1]);
    var r = { ok: true, B: B, V: Vl, U: U, H: Hh, Ms: Ms + U * xU, Mr: Mr, x: x, e: ec, s1: s1, s2: s2, sMax: sMax, mu: mu, fsT: (Ms + U * xU) > 1e-9 ? Mr / (Ms + U * xU) : 99, fsD: Hh > 1e-9 ? Math.max(0, Vl) * mu / Hh : 99, forcas: f, gT: gT, comprimida: Math.abs(ec) <= B / 6 ? 1 : (x > 0 ? Math.min(1, 3 * Math.min(x, B - x) / B) : 0) };
    r.passaT = r.fsT >= o.fsTomb - 1e-6; r.passaD = r.fsD >= o.fsDesliz - 1e-6; r.passaS = sMax <= o.sigAdm + 1e-6 && r.comprimida >= 2 / 3 - 1e-6; r.passa = r.passaT && r.passaD && r.passaS; return r;
  }
  /* o atrito do fundo é o do solo de BAIXO: o informado, senão o da camada mais baixa, senão o de trás */
  function phiDaBase(o) { var l = arr(o.camadas); return num(o.phiBase, num(l.length ? (camadaEm(o, 0) || {}).phi : null, num((o.solo || {}).phi, 0))); }
  /* altura que o arranque com gancho pede dentro da base: fbd = 2,25·fctd (barra em pé, boa aderência), 0,7 pelo gancho, reduzido pelo aço que sobra (NBR 6118, 9.4.2) */
  function arranque(w, o) {
    var m = 0, fck = num(o.fck, 25), fbd = 2.25 * 0.7 * 0.3 * Math.pow(fck, 2 / 3) / 1.4; ["fora", "dentro"].forEach(function (k) { var b = w.v && w.v[k]; if (!b || !b.ok) return; var fi = b.fi / 1000, lb = fi / 4 * b.fs / fbd, r = Math.min(1, GF * w.M[k].v / b.MRd); m = Math.max(m, Math.max(0.7 * lb * r, 0.3 * lb, 10 * fi, 0.1)); });
    return m > 0 ? m + num(o.cob, 4) / 100 + 0.01 : 0;
  }
  function camadaEm(o, y) { var l = arr(o.camadas).slice().sort(function (a, b) { return a.topo - b.topo; }), i; for (i = 0; i < l.length; i++) if (y <= num(l[i].topo, 1e9) + 1e-9) return l[i]; return l.length ? l[l.length - 1] : o.solo; }
  function baseMuro(o, w) {
    var R = { ok: true, erros: [], avisos: [], tipo: "sapata" }, anc = arranque(w, o), hb = num(o.base.h, 0) || Math.max(0.25, sobe(o.H / 10, 0.05), sobe(anc, 0.05)), fixo = num(o.base.bt, null) != null && num(o.base.bp, null) != null, g, e = null, volta;
    for (volta = 0; volta < 12; volta++) {
      if (fixo) { g = { bp: num(o.base.bp, 0), bt: num(o.base.bt, 0), h: hb }; e = estabilidade(o, g); }
      else { var ach = null, B; for (B = sobe(Math.max(0.6, 0.3 * o.H), 0.05); B <= 3 * o.H + 1.5 && !ach; B = r3(B + 0.05)) {
        (o.forma === "dentro" ? [0] : o.forma === "fora" ? [B - o.t] : [0.15, 0.25, 0.35, 0.45, 0.55]).forEach(function (k) { if (ach) return; var bp = o.forma === "fora" ? k : r3(Math.round(k * (B - o.t) / 0.05) * 0.05), q = { bp: bp, bt: r3(B - o.t - bp), h: hb }, s = estabilidade(o, q); if (!s.ok) return; e = s; g = q; if (s.passa) ach = q; }); } }
      if (!e || !e.ok) { R.ok = false; R.erros.push(e && e.motivo || "A base não tem solução com estes dados."); return R; }
      var f = ferroSapata(o, g, e, w); if ((!f.semAltura && f.ok) || num(o.base.h, 0) || hb > 0.8) break; hb = r3(hb + 0.05);
    }
    R.g = g; R.est = e; R.ferro = f;
    if (!e.passaT) R.erros.push("Tombamento: fator " + br(e.fsT) + ", menor que " + br(o.fsTomb, 1) + "." + dica(o)); if (!e.passaD) R.erros.push("Deslizamento: fator " + br(e.fsD) + ", menor que " + br(o.fsDesliz, 1) + "." + dica(o));
    if (!e.passaS) R.erros.push(e.comprimida < 2 / 3 ? "A sapata descola do solo em mais de 1/3 da largura." + dica(o) : "Pressão no solo de " + br(e.sMax, 0) + " kPa, maior que a admissível (" + br(o.sigAdm, 0) + " kPa)." + dica(o));
    if (hb < anc - 0.005) R.erros.push(semAnc(hb, anc));
    if (!f.ok) R.erros.push(f.motivo); R.ok = !R.erros.length; return R;
  }
  function semAnc(h, a) { return "A espera do ferro em pé não ancora numa base de " + br(h * 100, 0) + " cm: precisa de " + br(Math.ceil(a * 100 - 1e-6), 0) + " cm."; }
  function dica(o) { return o.forma === "fora" ? " Sapata só para fora quase não tem terra em cima para segurar: deixe parte dela debaixo da terra." : " Aumente a largura da base" + (num(o.na, 0) > 0 ? " ou drene a água atrás da parede." : "."); }
  /* a sapata é duas abas em balanço: a de fora dobra para cima com a pressão do solo; a de dentro, para baixo com a terra em cima */
  function ferroSapata(o, g, e, w) {
    var mat = CV().material(num(o.fck, 25), 500), H = g.h * 100, cob = num(o.cob, 4), d = H - cob - 0.8, B = e.B, out = { ok: true };
    function sig(x) { if (Math.abs(e.e) <= B / 6) return e.s1 + (e.s2 - e.s1) * x / B; var b = 3 * (e.e > 0 ? e.x : B - e.x); return e.e > 0 ? Math.max(0, e.s1 * (1 - x / b)) : Math.max(0, e.s2 * (1 - (B - x) / b)); }
    function M(x0, x1, face, q) { var n = 60, m = 0, v = 0, i, dx = (x1 - x0) / n; for (i = 0; i < n; i++) { var x = x0 + (i + 0.5) * dx, p = q(x) * dx; m += p * Math.abs(face - x); v += p; } return { M: m, V: v }; }
    var pp = G_CONC * g.h, u = function () { return e.U / B; };
    var pe = M(0, g.bp, g.bp, function (x) { return sig(x) + u(x) - pp; }), ca = M(g.bp + o.t, B, g.bp + o.t, function (x) { return e.gT + num(o.q, 0) + pp - sig(x) - u(x); });
    /* o momento do calcanhar nunca passa do que a parede entrega somado ao da ponta */
    out.pe = pe; out.ca = ca; function peca(q, nome) {
      var f = CV().flexao({ bw: 100, h: H, d: d, dl: 5 }, GF * Math.max(0, q.M) * 100, mat), mn = CV().asMin({ bw: 100, h: H, d: 0.8 * H, dl: 5 }, mat, { mesaComprimida: false }).As; if (!f.ok || f.dupla) { out.ok = false; out.semAltura = true; out.motivo = "A sapata precisa de mais altura para o momento " + nome + "."; return null; }
      var b = CL().escolherBarras(Math.max(f.As, mn), H, {}), cs = CL().cortante(Math.abs(q.V), GF, 1, b.ok ? b.AsEf : mn, d, mat, {}); if (!b.ok) { out.ok = false; out.motivo = b.motivo; return null; } if (!cs.ok) { out.ok = false; out.semAltura = true; out.motivo = "A sapata precisa de mais altura para o cortante " + nome + "."; }
      var ds = CL().escolherBarras(Math.max(0.2 * b.AsEf, 0.9, 0.00075 * 100 * H), H, {}); return { dist: ds.ok ? { As: ds.AsEf, fi: ds.phi, s: ds.s, texto: "Ø " + br(ds.phi, ds.phi % 1 ? 1 : 0) + " a cada " + br(ds.s, ds.s % 1 ? 1 : 0) + " cm" } : null, M: r2(q.M), V: r2(q.V), As: b.AsEf, AsCalc: r2(f.As), fi: b.phi, s: b.s, texto: "Ø " + br(b.phi, b.phi % 1 ? 1 : 0) + " a cada " + br(b.s, b.s % 1 ? 1 : 0) + " cm", cort: r2(cs.razao) };
    }
    out.baixo = peca({ M: Math.max(pe.M, -ca.M), V: pe.V }, "na ponta de fora"); out.cima = peca({ M: Math.max(ca.M, -pe.M), V: ca.V }, "embaixo da terra"); return out;
  }

  /* ------------------------------------------------ FUNDO DO RESERVATÓRIO: laje apoiada no chão */
  /* cheio: o pé da parede puxa o fundo para cima e o peso das paredes faz o solo empurrar o meio. Faixa de 1 m em solo elástico, do mole ao duro: vale a pior */
  function fundoCheio(o, l, ab, h, Mi) {
    var L = l + 2 * ab, ex = 0.02, P = G_ALV * o.t * o.H + num(o.N, 0) / (2 * (o.A + o.B)), m = 0; [2000, 5000, 20000, 60000].forEach(function (k) { var v = PE().viga({ L: L, EI: 28e6 * Math.pow(h, 3) / 12, k: k, n: 120, q: [{ x0: 0, x1: L, q: G_CONC * h }, { x0: ab + o.t / 2, x1: L - ab - o.t / 2, q: GW * num(o.agua, 0) }], P: [{ x: ab, P: P }, { x: ab - ex / 2, P: Mi / ex }, { x: ab + ex / 2, P: -Mi / ex }, { x: L - ab, P: P }, { x: L - ab + ex / 2, P: Mi / ex }, { x: L - ab - ex / 2, P: -Mi / ex }] }); if (v && v.ok !== false && isFinite(v.Mmin)) m = Math.max(m, -v.Mmin); }); return m;
  }
  function baseTanque(o, ws) {
    var R = { ok: true, erros: [], avisos: [], tipo: "laje" }, A = o.A + 2 * o.t, B = o.B + 2 * o.t, ab = num(o.base.bp, 0.1), Ax = A + 2 * ab, Bx = B + 2 * ab, anc = Math.max.apply(null, ws.map(function (w) { return arranque(w, o); })), h = num(o.base.h, 0) || Math.max(0.15, sobe(o.t, 0.05), sobe(anc, 0.05)), mat = CV().material(num(o.fck, 25), 500), cob = num(o.cob, 4), na = o.naFora, volta;
    var Wp = 2 * (A + B - 2 * o.t) * o.t * o.H * G_ALV, Wa = o.A * o.B * num(o.agua, 0) * GW, l = Math.min(o.A, o.B) + o.t, area = Ax * Bx, Mc = 0, Mf = 0, Mi = 0, Vb = 0;
    ws.forEach(function (w) { w.casos.forEach(function (g) { if (g.lado === "dentro") Mi = Math.max(Mi, g.Mbase); else Mf = Math.max(Mf, g.Mbase); if (g.lado === "dentro") Vb = Math.max(Vb, g.V); }); });
    for (volta = 0; volta < 14; volta++) {
      var Wl = G_CONC * area * h, U = na > 0 ? GW * (na + h) * area : 0, W = Wp + Wl, fsF = U > 0 ? W / U : 99, sig = (W + Wa + num(o.N, 0)) / area, H = h * 100, d = H - cob - 1, up, M, f, mn, b, nd;
      /* vazio: o solo (ou a água) devolve o peso das paredes por baixo da laje, que dobra para cima entre elas */
      up = Math.max((Wp + num(o.N, 0)) / area, na > 0 ? GW * (na + h) - G_CONC * h : 0); M = up * l * l / 8; Mc = fundoCheio(o, l, ab + o.t / 2, h, Mi);
      f = {}; var ok = true; mn = CV().asMin({ bw: 100, h: H, d: 0.8 * H, dl: 4 }, mat, { mesaComprimida: false }).As;
      /* em cima da laje: o vão com ela vazia e o canto com a água empurrando a parede para fora; embaixo: o canto com a terra empurrando para dentro. ⚠ o aço do fundo também trabalha à metade */
      [["cima", Math.max(M, Mi, Mc), Vb / 2], ["baixo", Mf, 0]].forEach(function (k) { var q = CV().flexao({ bw: 100, h: H, d: d, dl: 5 }, GF * k[1] * 100, mat); if (!q.ok || q.dupla) { ok = false; return; } nd = GF * k[2] / (0.5 * FYD * 1000) * 1e4; b = CL().escolherBarras(Math.max(2 * q.As + nd, mn), H, {}); if (!b.ok) { ok = false; return; } f[k[0]] = { M: r2(k[1]), As: b.AsEf, AsCalc: r2(2 * q.As + nd), fi: b.phi, s: b.s, texto: "Ø " + br(b.phi, b.phi % 1 ? 1 : 0) + " a cada " + br(b.s, b.s % 1 ? 1 : 0) + " cm" }; });
      if (ok) { var cs = CL().cortante(Math.max(up * l / 2, Vb), GF, 1, f.cima.As, d, mat, {}); ok = cs.ok; R.cort = r2(cs.razao); }
      if ((ok && fsF >= FS_FLUT - 1e-9) || num(o.base.h, 0) || h > 0.95) break; h = r3(h + 0.05);
    }
    R.g = { A: r3(Ax), B: r3(Bx), h: h, aba: ab }; R.ferro = f; R.fsF = fsF; R.sig = r2(sig); R.U = r2(U); R.W = r2(W); R.up = r2(up); R.Mvao = r2(M);
    if (h < anc - 0.005) R.erros.push(semAnc(h, anc)); if (!ok) R.erros.push("A laje de fundo de " + br(h * 100, 0) + " cm não resiste: aumente a altura."); if (fsF < FS_FLUT - 1e-9) R.erros.push("Vazio, o reservatório flutua: peso de " + br(W, 0) + " kN contra " + br(U, 0) + " kN da água por baixo (fator " + br(fsF) + ", mínimo 1,1). Engrosse a laje de fundo, drene ou ancore.");
    if (sig > o.sigAdm + 1e-6) R.erros.push("Cheio, o reservatório aplica " + br(sig, 0) + " kPa no solo; o admissível é " + br(o.sigAdm, 0) + " kPa.");
    R.ok = !R.erros.length; return R;
  }

  /* ------------------------------------------------ */
  /* sem largura ou sem fbk informado, o programa procura o primeiro bloco que passa: 14 antes de 19, do fbk menor para o maior */
  function calcular(e) {
    var R = procurar(e), x, k, d, w; if (!R.paredes || !R.base || R.uso !== "arrimo" || R.e.naFora > 0 || !R.base.g) return R;
    /* NBR 6120:2019, 5.6: olhar também o dreno entupido. Mesmo muro, água até o topo da terra; é situação excepcional: informa, não reprova */
    x = {}; for (k in R.e) x[k] = R.e[k]; x.na = x.terra; x.base = R.base.g; d = um(x); w = d.paredes && d.paredes[0]; if (d.base && d.base.est) { var f = R.paredes[0].face, mr = R.paredes[0].v[f] && R.paredes[0].v[f].MRd; R.entupido = { M: w.M ? w.M[f].v : null, MRd: mr, fsT: d.base.est.fsT, fsD: d.base.est.fsD, passa: !!(w.M && mr && w.M[f].v <= mr && d.base.est.fsT >= 1 && d.base.est.fsD >= 1) };
      R.avisos.push("Se o dreno entupir e a água chegar ao topo da terra, " + (R.entupido.passa ? "a parede ainda fica de pé, sem a folga normal." : "a parede NÃO aguenta: a segurança cai para " + br(R.entupido.fsT) + " no tombamento e " + br(R.entupido.fsD) + " no deslizamento. Deixar o dreno com saída livre e ponto de limpeza, ou calcular já com a água.")); }
    return R;
  }
  function procurar(e) {
    var ts = num(e && e.t, 0) ? [num(e.t, 0)] : [0.14, 0.19], fs = num(e && e.fbk, 0) ? [num(e.fbk, 0)] : null, R = null, i, j, k, x, l; if (!e) return um({});
    for (i = 0; i < ts.length; i++) { l = fs || AE().classes(e.material === "ceramico" ? "ceramico" : "concreto").map(function (c) { return c.fbk; }).filter(function (v) { return v >= (e.material === "ceramico" ? 4 : FBK_SOLO) && v <= 16; }); for (j = 0; j < l.length; j++) { x = {}; for (k in e) x[k] = e[k]; x.t = ts[i]; x.fbk = l[j]; R = um(x); if (R.ok || R.falta) return R; if (R.paredes.every(function (w) { return !w.erros.length; })) return R; } }
    return R;   /* nenhum passa: volta o mais forte, com o que faltou */
  }
  function um(e) {
    var o = {}, k, er = [], av = [], uso = e && e.uso === "reservatorio" ? "reservatorio" : "arrimo", c, cls; for (k in e) o[k] = e[k]; o.uso = uso; o.tanque = uso === "reservatorio";
    o.H = num(o.H, 0); o.t = r3(num(o.t, 0.19)); o.material = o.material === "ceramico" ? "ceramico" : "concreto"; o.topo = o.topo === "travado" ? "travado" : "livre"; o.lados = o.tanque ? "presos" : (o.lados === "presos" ? "presos" : "livres"); o.base = o.base || {}; o.forma = o.forma || "t";
    o.q = Math.max(0, num(o.q, 0)); o.fsTomb = num(o.fsTomb, 2); o.fsDesliz = num(o.fsDesliz, 1.5); o.sigAdm = num(o.sigAdm, 0); o.terra = o.tanque ? Math.max(0, num(o.terra, 0)) : num(o.terra, o.H); o.solo = o.solo || {};
    if (!(o.H >= 0.4 && o.H <= 6)) er.push("Altura da parede: use de 0,40 a 6 m."); if (o.t !== 0.14 && o.t !== 0.19) er.push("Use bloco de 14 ou de 19 cm."); if (o.terra > o.H + 1e-6) er.push("A terra não pode passar do topo da parede.");
    if (!o.tanque && !(o.terra > 0)) er.push("Informe a altura de terra que a parede segura."); if (o.lados === "presos" && !o.tanque && !(num(o.L, 0) >= 0.8)) er.push("Informe a distância entre os contrafortes ou paredes de lado.");
    if (o.tanque && !(num(o.A, 0) >= 0.6 && num(o.B, 0) >= 0.6)) er.push("Informe o comprimento e a largura por dentro do reservatório."); if (o.tanque && !(num(o.agua, 0) > 0)) er.push("Informe a altura da água dentro do reservatório."); if (o.tanque && num(o.agua, 0) > o.H + 1e-6) er.push("A água não pode passar do topo da parede.");
    if (o.terra > 0) { c = arr(o.camadas).length ? o.camadas : [o.solo]; if (c.some(function (q) { return !(num(q.phi, 0) > 0) || !(num(q.gama, 0) > 0) || !(num(q.gsat, 0) > 0); })) er.push("Escolha o solo atrás da parede: faltam o peso e o ângulo de atrito."); }
    function faixa(v, a, b, t) { if (v != null && v !== "" && !(Number(v) >= a && Number(v) <= b)) er.push(t + ": use de " + String(a).replace(".", ",") + " a " + String(b).replace(".", ",") + "."); }
    if (o.terra > 0) (arr(o.camadas).length ? o.camadas : [o.solo]).forEach(function (q) { faixa(q.gama, 10, 24, "Peso do solo (kN/m³)"); faixa(q.gsat, 10, 25, "Peso saturado do solo (kN/m³)"); faixa(q.phi, 10, 45, "Ângulo de atrito (graus)"); if (num(q.gsat, 0) < num(q.gama, 0) - 1e-9) er.push("O peso saturado do solo não pode ser menor que o natural."); });
    faixa(o.phiBase, 10, 45, "Atrito do solo da base (graus)"); faixa(o.fck, 20, 50, "fck da base (MPa)"); faixa(o.fsTomb, 1.2, 5, "Segurança ao tombamento"); faixa(o.fsDesliz, 1.2, 5, "Segurança ao deslizamento"); faixa(o.base.bp, 0, 10, "Base para fora (m)"); faixa(o.base.bt, 0, 15, "Base sob a terra (m)"); faixa(o.base.h, 0.1, 2, "Altura da base (m)"); if (o.sigAdm > 0) faixa(o.sigAdm, 20, 1000, "Tensão admissível da base (kPa)");
    if (!(o.sigAdm > 0)) er.push("Informe a tensão admissível do solo da base."); if (o.tanque && num(o.na, 0) > 0 && !(o.terra > 0)) o.na = null;
    cls = AE().classes(o.material).filter(function (q) { return Math.abs(q.fbk - num(o.fbk, 0)) < 1e-6; })[0]; if (!cls) er.push("Escolha o fbk do bloco."); else if (o.material === "concreto" && cls.fbk < FBK_SOLO) er.push("Em contato com o solo ou com a água, use bloco de concreto classe A (NBR 6136): fbk de 8 MPa ou mais."); if (er.length) return { ok: false, falta: true, uso: uso, erros: er, avisos: av, fonte: FONTE };
    o.fpk = cls.fpkG; o.fgk = cls.fgk; o.fd = 0.7 * cls.fpkG / GM; o.E = (o.material === "concreto" ? Math.min(16000, 800 * cls.fpkG) : Math.min(12000, 600 * cls.fpkG)) * 1000; o.L = num(o.L, 1);
    o.repouso = o.tanque || o.topo === "travado" || o.lados === "presos"; if (num(o.na, 0) > o.terra) { av.push("O nível d'água foi limitado à altura da terra."); o.na = o.terra; }
    o.naFora = o.terra > 0 ? Math.max(0, num(o.na, 0)) : 0;
    var F = empuxoFora(o, o.repouso); if (F.erro) return { ok: false, falta: true, uso: uso, erros: [F.erro], avisos: av, fonte: FONTE };
    var R = { ok: true, uso: uso, erros: [], avisos: av, fonte: FONTE, e: o, classe: cls, K: F.K, repouso: o.repouso, empuxo: { E: r2(F.E), M: r2(F.M) }, paredes: [] };
    if (!o.tanque) { R.paredes.push(parede("do muro", o.L, o, [{ nome: "Terra" + (o.naFora ? " e água" : "") + (o.q ? " com sobrecarga" : ""), lado: "fora", p: F.p }])); }
    else {
      var ha = num(o.agua, 0), cs = [{ nome: "Cheio, sem terra por fora", lado: "dentro", p: function (y) { return y < ha ? GW * (ha - y) : 0; } }]; if (o.terra > 0) cs.push({ nome: "Vazio, com a terra" + (o.naFora ? " e a água" : "") + " por fora", lado: "fora", p: F.p });
      var la = o.A + o.t, lb = o.B + o.t, cantos = { fora: 0, dentro: 0 }, so = {}, kk; for (kk in o) so[kk] = o[kk]; so.soEsforco = true; if (Math.abs(la - lb) >= 0.01) [la, lb].forEach(function (l) { var w = parede("", l, so, cs); if (w.M) { cantos.fora = Math.max(cantos.fora, w.M.fora.h); cantos.dentro = Math.max(cantos.dentro, w.M.dentro.h); } });
      [["de " + br(o.A) + " m", la, lb], ["de " + br(o.B) + " m", lb, la]].forEach(function (q, i) { if (i && Math.abs(la - lb) < 0.01) return;
        /* a parede vizinha, empurrada pela água, puxa esta pelas pontas: metade do vão dela, na faixa de 1 m mais carregada acima do pé (embaixo quem segura é o fundo) */
        var o2 = {}, k; for (k in o) o2[k] = o[k]; o2.tracao = GW * Math.max(0, ha - Math.min(ha, q[2]) / 4) * Math.min(q[2] / 2, ha);
        o2.canto = cantos; R.paredes.push(parede(q[0], q[1], o2, cs)); });
    }
    R.paredes.forEach(function (w) { R.erros = R.erros.concat(w.erros); });
    if (R.paredes.every(function (w) { return w.M; })) {
      if (o.tanque) R.base = baseTanque(o, R.paredes);
      else { var w0 = R.paredes[0]; if (o.topo === "travado") { o.Mb = w0.casos[0].Mbase; o.Vb = w0.casos[0].V; } else if (o.lados === "presos") av.push("Os contrafortes NÃO estão dimensionados: cada um recebe até " + br(F.E * o.L, 0) + " kN de empuxo e " + br(F.M * o.L, 0) + " kN·m no pé. Dimensionar o contraforte, o ferro dele e a base entre eles antes de executar."); R.base = baseMuro(o, w0); }
      R.erros = R.erros.concat(R.base.erros); R.avisos = av = av.concat(R.base.avisos); quantidades(R);
    }
    if (o.terra > 0 && !o.naFora) av.push("Sem nível d'água: a conta supõe dreno de brita com manta e saída de água funcionando atrás da parede. Se a água puder acumular, informe o nível.");
    if (!o.tanque && o.phiBase == null) av.push("O atrito do fundo da base foi tirado do solo de trás (" + br(phiDaBase(o), 0) + " graus). Se o solo de baixo for outro, informe o atrito dele: muda o deslizamento.");
    if (o.topo === "travado" && R.paredes[0].Vtopo) av.push("A laje de cima recebe " + br(R.paredes[0].Vtopo, 1) + " kN por metro de parede, na horizontal: ela e as paredes que a seguram precisam aguentar.");
    R.paredes.forEach(function (w) { if (w.desloc && !w.desloc.ok) av.unshift("Parede " + w.nome + ": resiste, mas com o tempo pode andar " + br(w.desloc.w * 1000, 0) + " mm, e a norma aceita " + br(w.desloc.lim * 1000, 0) + " mm (NBR 16868-1, 10.3.2). Use bloco mais largo, contrafortes ou uma parede mais baixa; se ficar assim, não encostar outra obra nela."); });
    if (o.tanque) av.push("A altura da água é a do extravasor (ladrão): ele precisa existir e não pode ser tampado."); if (o.tanque) av.push("O bloco não veda: impermeabilizar por dentro" + (o.terra > 0 ? " e por fora" : "") + ", com tela nos cantos."); if (o.tanque && o.terra > 0) av.push("O reservatório cheio foi calculado sem a ajuda da terra de fora, como fica antes do reaterro.");
    if (o.topo === "travado") av.push("Só reaterrar depois que a laje de cima estiver pronta e com resistência: ela segura o topo da parede."); R.ok = !R.erros.length; return R;
  }
  function quantidades(R) {
    var o = R.e, KG = 0.785, comp = o.tanque ? 2 * (o.A + o.B) + 4 * o.t : num(o.comprimento, 0) || (o.lados === "presos" ? o.L : 1), area = comp * o.H, q = { comprimento: r2(comp), alvenaria: area, blocos: Math.ceil(area * 12.5 * 1.05), graute: area * o.t * 0.54, acoParede: 0, concreto: 0, lastro: 0, forma: 0, acoBase: 0 };
    R.paredes.forEach(function (w) { var L = o.tanque ? (R.paredes.length > 1 ? 2 : 4) * w.L : comp; ["fora", "dentro"].forEach(function (f) { if (w.v[f] && w.v[f].ok) q.acoParede += w.v[f].As * KG * L * (o.H + num(w.v[f].emenda, 0.045 * w.v[f].fi) + 0.3); if (w.h[f] && w.h[f].ok) q.acoParede += w.h[f].As * KG * o.H * L * 1.1; }); });
    var b = R.base, g = b.g; if (g && o.tanque) { q.concreto = g.A * g.B * g.h; q.lastro = g.A * g.B * 0.05; q.forma = 2 * (g.A + g.B) * g.h; ["cima", "baixo"].forEach(function (k) { if (b.ferro[k]) q.acoBase += 2 * b.ferro[k].As * KG * g.A * g.B * 1.1; }); }
    else if (g) { var B = b.est.B; q.concreto = B * g.h * comp; q.lastro = B * 0.05 * comp; q.forma = 2 * g.h * comp; ["cima", "baixo"].forEach(function (k) { if (b.ferro[k]) q.acoBase += (b.ferro[k].As + (b.ferro[k].dist ? b.ferro[k].dist.As : 0.2 * b.ferro[k].As)) * KG * B * comp * 1.1; }); }
    for (var k in q) q[k] = r2(q[k]); q.aco = r2(q.acoParede + q.acoBase); R.quant = q;
  }

  var AlvArrimo = { calcular: calcular, empuxoFora: empuxoFora, esforcos: esforcos, estabilidade: estabilidade, K0: K0, mrd: mrd, arranque: arranque, emendaDe: emendaDe, fundoCheio: fundoCheio, FONTE: FONTE, GW: GW };
  global.AlvArrimo = AlvArrimo;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvArrimo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
