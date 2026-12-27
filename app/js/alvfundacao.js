/* =====================================================================
 * alvfundacao.js — FUNDAÇÃO DAS PAREDES DE ALVENARIA ESTRUTURAL (motor puro, ES5, Node-testável). 27/12/2026.
 * Pedido do Rogério: "a opção também de calcular com sapata corrida, radier ou vigas baldrames com blocos sobre estacas".
 *
 *   AlvFundacao.doCalculo(E, r)      → { paredes, lajes, casos } a partir do cálculo das paredes (js/alvestrutural.js): só o pavimento de baixo
 *   AlvFundacao.calcular(dados, op)  → resultado; op.tipo = "corrida" | "radier" | "baldrame"
 *     comum:    sigAdm (kPa), kv (kN/m³), fck (25), cob (cm; padrão 4 com lastro), hBase (altura da peça, m; vazio = o programa escolhe)
 *     prof: do pé da parede até o topo da sapata ou da viga (m); esse pedaço de parede entra cheio de graute, com 25 kN/m³
 *     corrida:  larguraMin (0,40)       radier: borda (0,30), cargaPiso (kN/m² do térreo)
 *     baldrame: estaca { d (m), carga (kN), L (m, para o desenho), folga (m) }, vaoMax (3,0), vigaB, vigaH
 *   AlvFundacao.ops(res, ctx)        → operações do editor (js/bimfundacao.js) que desenham a fundação calculada
 *
 * MODELOS
 *   · Sapata corrida: largura pela tensão admissível com 5% de peso próprio; peça rígida, h ≥ (A − ap)/3 (NBR 6118 22.6.1); ferro principal pelo
 *     método das bielas, T = N(A − ap)/(8d); distribuição ≥ 1/5 da principal e ≥ 0,9 cm²/m; biela comprimida τ ≤ 0,27·αv·fcd. Roteiro e exemplos de
 *     BASTOS, P. S. S., Sapatas de fundação, UNESP. Ao longo da parede ela é uma viga apoiada no solo (js/placaelastica.js): sob porta e janela a
 *     reação do solo a dobra para cima e pede ferro em cima.
 *   · Radier: placa no solo elástico com a carga de cada trecho de parede no lugar. O solo não puxa. Ferro por Mx, Mz + |Mxz| nas duas faces.
 *   · Baldrame: viga contínua sobre os blocos (canto, encontro e, no vão longo, bloco no meio); a parede NÃO alivia a viga (sem efeito arco: a favor da
 *     segurança). Bloco de 1 estaca: estribo para 0,25·N; de 2 estacas: bielas de Blévot. BASTOS, Blocos de fundação, UNESP, out/2023.
 *   · As sapatas corridas formam uma grelha: afundam juntas nos encontros, e o solo não puxa (placaelastica.js, grelha).
 *   · Vento: sopra nos dois sentidos e desce até a base. Tensão no solo e carga na estaca podem passar 15% (NBR 6122:2022, 6.3.2); base comprimida em pelo menos 2/3 (7.6.2); lastro de 5 cm (7.7.3).
 * ⚠ Não faz: recalque por camadas, recalque diferencial, capacidade da estaca no solo (é dado de entrada ou vem da sondagem) nem empuxo ou força horizontal na fundação
 *   (deslizamento da sapata, flexão da estaca: NBR 6122, 7.6.3).
 * ⚠ A tensão admissível é do projetista: sem ela não há dimensionamento. O programa não escolhe solo sozinho.
 * Teste: node tools/test-alvfundacao.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function CV() { return dep("ConcViga", "./concviga.js"); }
  function CL() { return dep("ConcLaje", "./conclaje.js"); }
  function PE() { return dep("PlacaElastica", "./placaelastica.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function br(v, c) { return Number(v).toFixed(c == null ? 2 : c).replace(".", ","); }
  function sobe(v, p) { return r3(Math.ceil(v / p - 1e-6) * p); }
  function maxAbs(a) { return arr(a).reduce(function (m, v) { return Math.max(m, Math.abs(v)); }, 0); }
  function areaB(mm) { return Math.PI * mm * mm / 400; }
  var K_PESO = 1.05, K_VENTO = 1.15, GAMA = 1.4, RIGIDO = 1e8, G_CONC = 25;
  var FONTE = ["ABNT NBR 6118 (concreto) e ABNT NBR 6122:2022 (fundações)", "BASTOS, P. S. S. Sapatas de fundação. UNESP, Bauru", "BASTOS, P. S. S. Blocos de fundação. UNESP, Bauru, 2023"];

  /* ------------------------------------------------ entrada */
  function doCalculo(E, r) {
    var por = {}, ps = [];
    arr(r && r.trechos).filter(function (t) { return t.pav === 0; }).forEach(function (t) {
      var w = por[t.parede], dx = t.b.x - t.a.x, dz = t.b.z - t.a.z, L = Math.sqrt(dx * dx + dz * dz) || 1;
      if (!w) { w = por[t.parede] = { id: t.parede, nome: t.nome, t: t.t, dir: [dx / L, dz / L], o: [t.a.x - dx / L * t.s0, t.a.z - dz / L * t.s0], L: 0, trechos: [] }; ps.push(w); }
      w.L = Math.max(w.L, t.s1); w.trechos.push({ s0: t.s0, s1: t.s1, G: t.G, Q: t.Q, Ga: num(t.Ga, 0), Mw: arr(t.Mw).slice(), Md: arr(t.Mdes).slice(), Vw: arr(t.Vw).slice(), Vd: arr(t.Vdes).slice() });
    });
    /* a parede vai até a ponta desenhada, mesmo com porta encostada nela */
    arr(E && E.paredes).forEach(function (p) { var w = por[p.id]; if (w && p.a && p.b) w.L = Math.max(w.L, r3(Math.sqrt(Math.pow(p.b.x - p.a.x, 2) + Math.pow(p.b.z - p.a.z, 2)))); });
    ps.forEach(function (w) { w.trechos.sort(function (a, b) { return a.s0 - b.s0; }); });
    return { paredes: ps, lajes: arr(E && E.lajes).filter(function (l) { return !l.pav; }).map(function (l) { return arr(l.contorno).map(function (q) { return [q.x, q.z]; }); }).filter(function (c) { return c.length > 2; }), gama: r && r.gama, vedacao: arr(E && E.vedacaoTerreo) };
  }
  function pt(w, s) { return [w.o[0] + w.dir[0] * s, w.o[1] + w.dir[1] * s]; }
  function casosDe(ps) { var n = 0; ps.forEach(function (w) { w.trechos.forEach(function (t) { n = Math.max(n, arr(t.M).length); }); }); return n; }
  /* a carga do trecho por metro nas duas pontas: vertical + momento no plano (N/L ± 6M/L²) */
  function cargaLinear(t, n, M) { var L = t.s1 - t.s0, d = 6 * M / (L * L); return [n / L - d, n / L + d]; }
  function geral(ps) { var x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; ps.forEach(function (w) { [0, w.L].forEach(function (s) { var p = pt(w, s); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); z0 = Math.min(z0, p[1]); z1 = Math.max(z1, p[1]); }); }); return { x0: x0, x1: x1, z0: z0, z1: z1 }; }
  function matDe(op) { return CV().material(num(op.fck, 25), 500); }
  function malha(AsReq, hCm, sec) { var b = CL().escolherBarras(AsReq, hCm, sec ? { secundaria: true } : {}); return b.ok ? { ok: true, phi: b.phi, s: b.s, As: b.AsEf, texto: "Ø " + br(b.phi, b.phi % 1 ? 1 : 0) + " a cada " + br(b.s, b.s % 1 ? 1 : 0) + " cm", Req: AsReq } : { ok: false, motivo: b.motivo, Req: AsReq }; }
  function flex(bw, h, d, M, mat) { /* cm e kN·cm → cm² */ if (!(M > 0)) return { ok: true, As: 0 }; var f = CV().flexao({ bw: bw, h: h, d: d, dl: Math.max(h - d, 3) }, M, mat); return f.ok && !f.dupla ? { ok: true, As: f.As } : { ok: false, motivo: f.motivo || "falta altura" }; }

  /* ------------------------------------------------ SAPATA CORRIDA */
  function tensoesParede(w, sig, kW) {
    var n0 = 0, nw = 0, vento = casosDe([w]) > 0; w.trechos.forEach(function (t) { var L = t.s1 - t.s0, N = (t.G + t.Q) / L, M = 6 * maxAbs(t.M) / (L * L); n0 = Math.max(n0, N); nw = Math.max(nw, N + M); });
    return { n: n0, nVento: nw, comVento: vento, req: n0 / sig * K_PESO };
  }
  /* seção da sapata por metro: ferro das bielas e biela comprimida. N em kN/m, A, ap, h em m */
  function secaoCorrida(N, A, ap, h, op, mat) {
    var cob = num(op.cob, 4), d = h * 100 - cob - 1, o = { A: A, h: h, d: d / 100, rigida: h >= (A - ap) / 3 - 1e-9, bielaOk: d / 100 >= (A - ap) / 4 - 1e-9 };
    o.T = N * (A - ap) / (8 * d / 100); o.AsCalc = GAMA * o.T / mat.fyd; o.AsMin = 0.001 * 100 * d; o.As = Math.max(o.AsCalc, o.AsMin);
    o.tau = GAMA * N / (2 * 100 * d); o.tauMax = 0.27 * (1 - mat.fck / 250) * mat.fcd;   /* duas faces de 1 m */
    o.ok = o.rigida && o.bielaOk && o.tau <= o.tauMax;
    return o;
  }
  /* combinações: vertical inteira; com cada vento, a vertical inteira e só a permanente (a favorável). ⚠ 27/12/2026: na "só G" a água da caixa (Ga) sai, porque a caixa pode estar vazia
     justo quando venta: ela segurava a ponta da fundação que o vento levanta */
  function vertical(t, g, q) { return (t.G - (q ? 0 : num(t.Ga, 0))) * g + t.Q * q; }
  function combinacoes(nc) { var l = [{ nome: "G + Q", g: 1, q: 1, c: -1 }], i; for (i = 0; i < nc; i++) l.push({ nome: "vento " + (i + 1), g: 1, q: 1, c: i }, { nome: "vento " + (i + 1) + ", só G", g: 1, q: 0, c: i }); return l; }
  /* a carga em degraus iguais perde 1/n² do momento (2,8% com 6): a correção devolve o valor exato */
  function degraus(n) { return n * n / (n * n - 1); }
  function cargasDaParede(w, cb) {
    var q = [], nd = 6; w.trechos.forEach(function (t) { var l = cargaLinear(t, vertical(t, cb.g, cb.q), cb.c < 0 ? 0 : num(arr(t.M)[cb.c], 0) * degraus(nd)), T = t.s1 - t.s0; for (var j = 0; j < nd; j++) q.push({ x0: t.s0 + T * j / nd, x1: t.s0 + T * (j + 1) / nd, q: l[0] + (l[1] - l[0]) * (j + 0.5) / nd }); });
    return q;
  }
  /* AS SAPATAS TRABALHAM JUNTAS (27/12/2026, revisão do cálculo): cada parede sozinha tombava com vento forte e a conta antiga deixava o solo PUXAR
     para fechar; a parede atravessada é que segura. Grelha de vigas no solo, que só empurra. Onde duas faixas ocupam o mesmo chão, o chão conta uma vez:
     no T a que termina não leva solo sob a que passa; na cruz cada uma leva metade; no canto as duas metades que faltam por fora compensam. */
  function grelhaSapatas(ps, ns, larg, alt, kv, mat) {
    return PE().grelha({
      passo: Math.max(0.2, ps.reduce(function (s, w) { return s + w.L; }, 0) / 320),
      vigas: ps.map(function (w, i) {
        var cz = []; ns.forEach(function (n) { var q = n.ws.filter(function (z) { return z.w === w; })[0]; if (!q || n.ws.length < 2) return; function passa(z) { return z.s > 0.35 && z.s < z.w.L - 0.35; }
          var np = n.ws.filter(passa).length, f = passa(q) ? 1 / np : (np ? 0 : Math.min(1, 2 / n.ws.length)), b = 0; n.ws.forEach(function (z) { if (z.w !== w) b = Math.max(b, larg[ps.indexOf(z.w)] / 2); }); cz.push({ s: q.s, b: b, f: f }); });
        var xs = []; w.trechos.forEach(function (t) { xs.push(t.s0, t.s1); }); cz.forEach(function (c) { xs.push(c.s, c.s - c.b, c.s + c.b); });
        return { L: w.L, EI: mat.Ecs * 1e4 * larg[i] * Math.pow(alt[i], 3) / 12, xs: xs, p: function (x) { return pt(w, x); }, k: function (x) { var f = 1; cz.forEach(function (c) { if (Math.abs(x - c.s) < c.b) f = Math.min(f, c.f); }); return kv * larg[i] * f; } };
      }),
      lig: ns.filter(function (n) { return n.ws.length > 1; }).map(function (n) { return n.ws.map(function (q) { return { v: ps.indexOf(q.w), x: q.s }; }); })
    });
  }
  function corrida(D, op) {
    var R = { ok: true, tipo: "corrida", nome: "Sapata corrida", erros: [], avisos: [], pecas: [], fonte: FONTE }, sig = num(op.sigAdm, 0), kv = num(op.kv, 0), mat = matDe(op), Amin = num(op.larguraMin, 0.4), ps = D.paredes, fixo = num(op.hBase, 0), kW = D.kW, Amax = 3;
    if (!mat.ok) { R.ok = false; R.erros.push(mat.motivo); return R; }
    var fator = 1, nc = casosDe(ps), volta, larg, un, media, ns = nosDe(ps), cbs = combinacoes(nc), alt, res, T = ps.map(function (w) { return tensoesParede(w, sig, kW); });
    /* nos cantos e encontros duas sapatas ocupam o mesmo chão: a área conta uma vez só. Alarga todas até o conjunto passar */
    for (volta = 0; volta < 12; volta++) {
      larg = ps.map(function (w, i) { return sobe(Math.max(Amin, w.t + 0.1, T[i].req * fator), 0.05); });
      var N = ps.reduce(function (s, w) { return s + w.trechos.reduce(function (a, t) { return a + t.G + t.Q; }, 0); }, 0); un = areaUniao(ps, larg); media = N * K_PESO / un.area;
      if (media <= sig * 1.0001) break; fator *= Math.max(1.03, media / sig);
    }
    function hMin(i) { var A = larg[i], t = ps[i].t; return sobe(Math.max(0.2, (A - t) / 3, (A - t) / 4 + (num(op.cob, 4) + 1) / 100), 0.05); }
    alt = ps.map(function (w, i) { return fixo || hMin(i); });
    function solver() {
      var g = grelhaSapatas(ps, ns, larg, alt, kv, mat), o = { ok: true, solto: 0, por: ps.map(function () { return { p: 0, pw: 0, lista: [], solto: 0 }; }) };
      cbs.forEach(function (cb) {
        if (!o.ok) return; var r = g.resolver(ps.map(function (w) { return cargasDaParede(w, cb); })); if (!r.ok) { o.ok = false; o.motivo = r.motivo; return; }
        if (cb.c >= 0) o.solto = Math.max(o.solto, r.solto);
        r.vigas.forEach(function (v, i) { var q = o.por[i], pr = kv * v.wmax * K_PESO; if (cb.c < 0) q.p = pr; else { q.pw = Math.max(q.pw, pr); q.solto = Math.max(q.solto, v.solto / ps[i].L); } q.lista.push({ combo: cb, r: v }); });
      });
      return o;
    }
    var viga = [];
    for (volta = 0; volta < 40; volta++) {
      res = solver(); if (!res.ok) break; var mudou = false; viga = [];
      ps.forEach(function (w, i) {
        var q = res.por[i], x = Math.max(q.p / sig, q.pw / (kW * sig)), s, b, A = larg[i], h = alt[i];
        if (x > 1.0001 && A < Amax - 1e-9) { larg[i] = Math.min(Amax, sobe(Math.max(A + 0.05, A * Math.min(1.5, 1 + (x - 1) * 0.7)), 0.05)); if (!fixo) alt[i] = Math.max(alt[i], hMin(i)); mudou = true; return; }
        /* o ferro atravessado e a biela são para a maior reação do solo, com ou sem vento */
        var Nsec = Math.max(T[i].n, q.p * A / K_PESO, q.pw * A / K_PESO); s = secaoCorrida(Nsec, A, w.t, h, op, mat); b = longitudinal(q.lista, A, h, op, mat, Math.max(s.As / 5, 0.9) * A); viga[i] = { s: s, b: b, N: Nsec };
        if (!(s.ok && b.ok) && !fixo && h < 1.5) { alt[i] = r3(h + 0.05); mudou = true; }
      });
      if (!mudou) break;
    }
    if (!res.ok) { R.ok = false; R.erros.push("Com as sapatas trabalhando juntas, " + res.motivo + ". Use radier, ou aumente as paredes que seguram o vento."); return R; }
    un = areaUniao(ps, larg); media = N * K_PESO / un.area;
    R.area = r2(un.area); R.areaEdificio = r2(un.casca); R.tensaoMedia = r2(media); R.ocupacao = un.casca ? un.area / un.casca : 0; R.solto = r3(res.solto);
    ps.forEach(function (w, i) {
      var A = larg[i], h = alt[i], q = res.por[i], v = viga[i]; if (!v) { var N1 = Math.max(T[i].n, q.p * A / K_PESO, q.pw * A / K_PESO), s1 = secaoCorrida(N1, A, w.t, h, op, mat); v = { s: s1, N: N1, b: longitudinal(q.lista, A, h, op, mat, Math.max(s1.As / 5, 0.9) * A) }; }
      var s = v.s, b = v.b, p = { id: w.id, nome: w.nome, tipo: "corrida", t: w.t, L: w.L, A: A, h: h, d: s.d, N: r2(Math.max(T[i].n, q.p * A / K_PESO)), Nvento: r2(q.pw * A / K_PESO), Nsec: r2(v.N), tensao: r2(Math.max(T[i].n * K_PESO / A, q.p)), tensaoVento: T[i].comVento ? r2(q.pw) : null, principal: malha(s.As, h * 100), sec: s, longo: b, wmax: b.w, solto: r3(q.solto) };
      p.a = pt(w, 0); p.b = pt(w, w.L);
      p.uso = Math.max(p.tensao / sig, p.tensaoVento != null ? p.tensaoVento / (kW * sig) : 0);
      if (p.uso > 1.0005) R.erros.push("Parede " + w.nome + ": mesmo com sapata de " + br(A, 2) + " m a pressão no solo passa do admissível (" + br(Math.max(p.tensao, p.tensaoVento || 0), 0) + " kPa). Use radier ou estacas.");
      if (!s.ok) R.erros.push("Parede " + w.nome + ": com " + br(h, 2) + " m de altura a sapata de " + br(A, 2) + " m " + (!s.rigida || !s.bielaOk ? "não é rígida; use pelo menos " + br(sobe(Math.max((A - w.t) / 3, (A - w.t) / 4 + 0.05), 0.05), 2) + " m." : "esmaga a biela de concreto; aumente a altura."));
      if (!b.ok) R.erros.push("Parede " + w.nome + ": " + b.motivo);
      if (!p.principal.ok) R.erros.push("Parede " + w.nome + ": " + p.principal.motivo);
      R.pecas.push(p);
    });
    if (res.solto > 1 / 3) R.erros.push("Com vento, " + Math.round(res.solto * 100) + "% das sapatas levantam do solo; a NBR 6122 (7.6.2) pede pelo menos 2/3 comprimidos. Use radier, ou aumente as paredes que seguram o vento.");
    if (R.ocupacao > 0.6) R.avisos.push("As sapatas ocupam " + Math.round(R.ocupacao * 100) + "% da área da casa: compare com o radier.");
    if (fator > 1.001) R.avisos.push("As sapatas foram alargadas em " + Math.round((fator - 1) * 100) + "% porque nos cantos e encontros elas dividem o mesmo solo.");
    var est = R.pecas.filter(function (p) { return p.solto > 1 / 3; });
    if (est.length) R.avisos.push("Com vento, mais de 1/3 da sapata de " + est.map(function (w) { return w.nome; }).join(", ") + " perde o contato com o solo. O conjunto das sapatas segura e o ferro corrido já conta com isso: não interromper esse ferro nos cantos.");
    return R;
  }
  /* a sapata ao longo da parede: ferro embaixo (sob a parede) e em cima (nos vãos), e o cortante sem estribo */
  function longitudinal(viga, A, h, op, mat, distr) {
    var o = { ok: true, Mi: 0, Ms: 0, V: 0, w: 0, wmin: 1e9, combo: "" }, H = h * 100, d = H - num(op.cob, 4) - 1.5, b = A * 100;
    viga.forEach(function (v) { if (!v.r.ok) { o.ok = false; o.motivo = v.r.motivo; return; } if (v.r.Mmax > o.Mi) o.Mi = v.r.Mmax; if (-v.r.Mmin > o.Ms) { o.Ms = -v.r.Mmin; o.combo = v.combo.nome; } o.V = Math.max(o.V, v.r.Vmax); if (v.combo.c < 0) { o.w = v.r.wmax; o.wmin = v.r.wmin; } if (v.r.wmin < 0) o.levanta = v.combo.nome; });
    if (!o.ok) return o;
    var fi = flex(b, H, d, GAMA * o.Mi * 100, mat), fs = flex(b, H, d, GAMA * o.Ms * 100, mat); if (!fi.ok || !fs.ok) { o.ok = false; o.motivo = "a sapata precisa de mais altura para vencer os vãos das portas."; return o; }
    /* mínimo contra a ruptura ao fissurar; dispensado com ferro para o dobro do momento (NBR 6118:2023, 17.3.5.2.1) */
    var mn = CV().asMin({ bw: b, h: H, d: d, dl: 5 }, mat, { mesaComprimida: false }).As;
    function comMin(As) { return As > 0.05 ? Math.max(As, Math.min(mn, As * 2)) : 0; }
    o.AsInf = Math.max(comMin(fi.As), distr);   /* o ferro corrido de baixo também é o de distribuição */
    o.AsSup = Math.max(comMin(fs.As), 2 * areaB(8)); o.sup = barras(o.AsSup, b, op); o.inf = barras(o.AsInf, b, op);
    var cs = CL().cortante(o.V / A, GAMA, 1, o.AsInf / A, d, mat, {}); o.cortante = r2(cs.razao); if (!cs.ok) { o.ok = false; o.motivo = "a sapata precisa de mais altura para o cortante ao lado das portas."; }
    return o;
  }
  /* barras corridas: a combinação de menor sobra entre 8 e 16 mm, de 2 em 2 no mínimo, a até 25 cm uma da outra */
  function barras(As, bCm, op) {
    var util = bCm - 2 * num(op && op.cob, 4), nMin = Math.max(2, Math.ceil(util / 25 - 1e-6)), m = null;
    [8, 10, 12.5, 16].forEach(function (p) { var n = Math.max(nMin, Math.ceil(As / areaB(p) - 1e-9)); if ((n - 1) * 7 > util && n > 2) return; var a = n * areaB(p); if (!m || a < m.As - 1e-9) m = { n: n, phi: p, As: a }; });
    if (!m) return { ok: false, texto: "não cabe" }; m.ok = true; m.texto = m.n + " Ø " + br(m.phi, m.phi % 1 ? 1 : 0); return m;
  }
  /* área de chão coberta pelas faixas (cada pedaço conta uma vez) e a área da casa por fora */
  function areaUniao(ps, larg) {
    var g = geral(ps), m = Math.max.apply(null, larg) / 2, x0 = g.x0 - m, z0 = g.z0 - m, X = g.x1 + m - x0, Z = g.z1 + m - z0, c = Math.max(0.05, Math.sqrt(X * Z / 60000)), nx = Math.ceil(X / c), nz = Math.ceil(Z / c), a = new Uint8Array(nx * nz), i, j, n = 0;
    ps.forEach(function (w, k) { var b = larg[k] / 2, p = pt(w, 0), q = pt(w, w.L), xa = Math.min(p[0], q[0]) - b, xb = Math.max(p[0], q[0]) + b, za = Math.min(p[1], q[1]) - b, zb = Math.max(p[1], q[1]) + b;
      for (i = Math.max(0, Math.floor((xa - x0) / c)); i < Math.min(nx, Math.ceil((xb - x0) / c)); i++) for (j = Math.max(0, Math.floor((za - z0) / c)); j < Math.min(nz, Math.ceil((zb - z0) / c)); j++) {
        var x = x0 + (i + 0.5) * c - p[0], z = z0 + (j + 0.5) * c - p[1], s = x * w.dir[0] + z * w.dir[1], u = Math.abs(-x * w.dir[1] + z * w.dir[0]); if (u <= b && s >= -w.t / 2 && s <= w.L + w.t / 2) a[i * nz + j] = 1; } });
    for (i = 0; i < a.length; i++) n += a[i];
    var f = fora(a, nx, nz), dentro = 0; for (i = 0; i < f.length; i++) if (!f[i]) dentro++;
    return { area: n * c * c, casca: dentro * c * c };
  }
  /* o que se alcança vindo de fora sem atravessar parede: 1 = fora */
  function fora(a, nx, nz) {
    var f = new Uint8Array(nx * nz), pil = [], i, j; function p(i, j) { var k = i * nz + j; if (i >= 0 && j >= 0 && i < nx && j < nz && !a[k] && !f[k]) { f[k] = 1; pil.push(k); } }
    for (i = 0; i < nx; i++) { p(i, 0); p(i, nz - 1); } for (j = 0; j < nz; j++) { p(0, j); p(nx - 1, j); }
    while (pil.length) { var k = pil.pop(); i = k / nz | 0; j = k % nz; p(i + 1, j); p(i - 1, j); p(i, j + 1); p(i, j - 1); }
    return f;
  }

  /* ------------------------------------------------ RADIER */
  /* ⚠ A malha tem linha em cima do eixo de cada parede e na borda dela (27/12/2026): com a malha corrida de 25 cm o pico do momento caía entre dois
     nós e o ferro de baixo saía até 37% menor. xs e zs contam a partir de (x0, z0). */
  function malhaRadier(D, borda, limite) {
    var ps = D.paredes, g = geral(ps), e = Math.max.apply(null, ps.map(function (w) { return w.t; })) / 2 + borda, x0 = g.x0 - e, z0 = g.z0 - e, X = g.x1 + e - x0, Z = g.z1 + e - z0, i, j, c, xs, zs;
    function linhas(k, o, T, c) {
      var ax = [], bd = [], l = [0, T], out = []; ps.forEach(function (w) { [0, w.L].forEach(function (s) { var v = pt(w, s)[k] - o; ax.push(v); bd.push(v - w.t / 2 - borda, v + w.t / 2 + borda); }); });
      ax.concat(bd).forEach(function (v) { if (v > 0.045 && v < T - 0.045 && !l.some(function (q) { return Math.abs(q - v) < 0.045; })) l.push(v); }); l.sort(function (a, b) { return a - b; });
      l.forEach(function (v, i) { if (!i) { out.push(v); return; } var u = l[i - 1], n = Math.max(1, Math.ceil((v - u) / c - 1e-6)); for (var q = 1; q <= n; q++) out.push(u + (v - u) * q / n); }); return out;
    }
    for (c = 0.25; c < 3; c *= 1.12) { xs = linhas(0, x0, X, c); zs = linhas(1, z0, Z, c); if (xs.length * zs.length <= limite) break; }
    var nx = xs.length - 1, nz = zs.length - 1;
    /* grade fina: chão a menos de "borda" da face de alguma parede, mais tudo que as paredes ou a laje cercam */
    var f = 4, fx = nx * f, fz = nz * f, a = new Uint8Array(fx * fz);
    function meio(v, i) { var k = i / f | 0; return v[k] + (v[k + 1] - v[k]) * (i % f + 0.5) / f; }
    for (i = 0; i < fx; i++) for (j = 0; j < fz; j++) {
      var x = x0 + meio(xs, i), z = z0 + meio(zs, j), d = false;
      ps.some(function (w) { var rx = x - w.o[0], rz = z - w.o[1], s = rx * w.dir[0] + rz * w.dir[1], u = Math.abs(-rx * w.dir[1] + rz * w.dir[0]), b = w.t / 2 + borda; return (d = u <= b + 1e-6 && s >= -b - 1e-6 && s <= w.L + b + 1e-6); });
      if (d) a[i * fz + j] = 1;
    }
    var out = fora(a, fx, fz), at = new Uint8Array(nx * nz);
    for (i = 0; i < nx; i++) for (j = 0; j < nz; j++) { var n = 0; for (var p = 0; p < f; p++) for (var q = 0; q < f; q++) if (!out[(i * f + p) * fz + j * f + q]) n++; at[i * nz + j] = n >= f * f / 2 ? 1 : 0; }
    function ativa(i, j) { return !!at[i * nz + j]; }
    /* há placa neste ponto da planta? */
    function tem(x, z) { x -= x0; z -= z0; if (x < 0 || z < 0 || x > X || z > Z) return false; var i = 0, j = 0; while (i < nx - 1 && x > xs[i + 1]) i++; while (j < nz - 1 && z > zs[j + 1]) j++; return ativa(i, j); }
    return { x0: x0, z0: z0, nx: nx, nz: nz, xs: xs, zs: zs, passo: c, ativa: ativa, tem: tem };
  }
  function radier(D, op, leve, h0) {   /* leve = só a procura da altura, na malha leve; h0 = altura já achada numa volta anterior */
    var R = { ok: true, tipo: "radier", nome: "Radier", erros: [], avisos: [], pecas: [], fonte: FONTE }, sig = num(op.sigAdm, 0), kv = num(op.kv, 0), mat = matDe(op), P = PE(), nc = casosDe(D.paredes), kW = D.kW, m = malhaRadier(D, num(op.borda, 0.3), nc ? 1700 : 4000), mL = nc ? malhaRadier(D, num(op.borda, 0.3), 700) : m, h = num(op.hBase, 0) || Math.max(0.12, h0 || 0), tenta, S;
    if (!mat.ok) { R.ok = false; R.erros.push(mat.motivo); return R; }
    /* a altura é procurada na malha leve, com todos os casos de vento; a malha fina confere a altura achada com os casos que mandaram
       (57 s numa casa de 4 pavimentos quando tudo rodava na fina, 27/12/2026) */
    var soltos = {}, passo = 0.02, SL = null;
    for (tenta = 0; tenta < 40; tenta++) {
      /* longe da altura certa: só os casos que mandaram na volta anterior, e de 4 em 4 cm. Passou: confere com todos */
      S = placaCom(h, mL, SL); if (num(op.hBase, 0) || S.semSaida) break;
      if (S.ok) { if (SL) { SL = null; if (passo > 0.03) { h = r3(h - 0.02); passo = 0.02; } continue; } break; }
      SL = nc && S.quais ? S : null; passo = nc && passo > 0.03 || (nc && S.cort && S.cort.uso > 1.2 && !tenta) ? (S.cort && S.cort.uso > 1.2 ? 0.04 : 0.02) : 0.02; h = r3(h + passo); if (h > 0.6) break;
    }
    if (nc && S.pl && !leve) for (; tenta < 26; tenta++) { S = placaCom(h, m, S); if (S.ok || num(op.hBase, 0) || S.semSaida || !S.quais) break; h = r3(h + 0.02); }
    function placaCom(h, m, antes) {
      var o = { ok: true, motivos: [] }, pl = P.placa({ xs: m.xs, zs: m.zs, ativa: m.ativa, E: mat.Ecs * 1e4, nu: 0.2, h: h, kv: kv }), perdeu = 0;
      function monta(g, q, c, peso) {
        var F = pl.novaCarga(); pl.nos.forEach(function (n, i) { F[i] = (peso * (G_CONC * h) + q * num(op.cargaPiso, 2.5)) * n.area; });
        D.paredes.forEach(function (w) { w.trechos.forEach(function (t) {
          var L = t.s1 - t.s0, n = Math.max(4, Math.ceil(L / 0.1)), ds = L / n, l = cargaLinear(t, vertical(t, g, q), c < 0 ? 0 : num(arr(t.M)[c], 0) * degraus(n));
          /* a carga entra no eixo da parede, em cima da linha de nós: o momento é o do eixo, a favor da segurança */
          for (var k = 0; k < n; k++) { var x = (k + 0.5) / n, v = (l[0] + (l[1] - l[0]) * x) * ds, p = pt(w, t.s0 + L * x); if (!pl.carga(F, p[0] - m.x0, p[1] - m.z0, v)) perdeu += v; }
        }); });
        /* parede de vedação que nasce no chão: não segura nada, mas pesa no radier */
        arr(D.vedacao).forEach(function (r) { var L = Math.sqrt(Math.pow(r.b.x - r.a.x, 2) + Math.pow(r.b.z - r.a.z, 2)), n = Math.max(2, Math.ceil(L / 0.1)); for (var k = 0; k < n; k++) { var u = (k + 0.5) / n, x = r.a.x + (r.b.x - r.a.x) * u, z = r.a.z + (r.b.z - r.a.z) * u; if (m.tem(x, z)) pl.carga(F, x - m.x0, z - m.z0, r.g * L / n); else o.vedFora = true; } });
        return F;
      }
      var N = pl.nos.length, env = { ix: new Float64Array(N), iz: new Float64Array(N), sx: new Float64Array(N), sz: new Float64Array(N) }, cb = [{ g: 1, q: 1, c: -1 }], i, serv = null;
      for (i = 0; i < nc; i++) cb.push({ g: 1, q: 1, c: i }, { g: 1, q: 0, c: i });
      o.pmax = 0; o.pventoMax = 0; o.solto = 0; o.quais = antes && antes.quais || null; var manda = {}, pico = {}; function rei(k, v, i) { if (!(v <= pico[k])) { pico[k] = v; manda[k] = i; } }
      cb.forEach(function (b, ib) {
        if (o.quais && ib && o.quais.indexOf(ib) < 0) return;
        var r = pl.resolver(monta(b.g, b.q, b.c, 1), m === mL ? soltos[ib] : null); if (m === mL) soltos[ib] = r.solto; if (!r.ok) { o.ok = false; o.semSaida = true; o.motivos.push(r.motivo); return; }
        var pm = Math.max.apply(null, r.p); if (b.c < 0) { o.pmax = pm; serv = r; } else { o.pventoMax = Math.max(o.pventoMax, pm); o.solto = Math.max(o.solto, r.soltos / N); }
        for (var k = 0; k < N; k++) { var t = Math.abs(r.Mxz[k]); env.ix[k] = Math.max(env.ix[k], r.Mx[k] + t); env.iz[k] = Math.max(env.iz[k], r.Mz[k] + t); env.sx[k] = Math.max(env.sx[k], t - r.Mx[k]); env.sz[k] = Math.max(env.sz[k], t - r.Mz[k]); if (!o.quais) { rei("ix", r.Mx[k] + t, ib); rei("iz", r.Mz[k] + t, ib); rei("sx", t - r.Mx[k], ib); rei("sz", t - r.Mz[k], ib); } }
        if (!o.quais && ib) { rei("p", pm, ib); rei("solto", r.soltos, ib); }
      });
      if (!o.ok) return o;
      if (!o.quais) { o.quais = [0]; Object.keys(manda).forEach(function (k) { if (o.quais.indexOf(manda[k]) < 0) o.quais.push(manda[k]); }); }
      o.pl = pl; o.serv = serv; o.env = env; o.wmax = Math.max.apply(null, serv.w); o.wmin = Math.min.apply(null, serv.w); o.carga = serv.reacao;
      if (perdeu > 0.01 * serv.reacao) { o.ok = false; o.semSaida = true; o.motivos.push("Parte das paredes ficou fora do radier (" + br(perdeu, 1) + " kN)."); }
      if (o.pmax > sig * 1.0001) { o.ok = false; o.motivos.push("A pressão no solo chega a " + br(o.pmax, 0) + " kPa e o admissível é " + br(sig, 0) + "."); }
      if (o.pventoMax > kW * sig * 1.0001) { o.ok = false; o.motivos.push("Com vento a pressão chega a " + br(o.pventoMax, 0) + " kPa; o limite é " + br(kW * sig, 0) + "."); }
      var H = h * 100, cob = num(op.cob, 4), d = H - cob - 1; o.d = d / 100; o.ferro = {};
      [["ix", "Embaixo, na horizontal da planta"], ["iz", "Embaixo, na vertical da planta"], ["sx", "Em cima, na horizontal da planta"], ["sz", "Em cima, na vertical da planta"]].forEach(function (k) {
        var M = Math.max.apply(null, env[k[0]]) * num(op.majora, 1), f = flex(100, H, d - (k[0].charAt(1) === "z" ? 1 : 0), GAMA * M * 100, mat), mn = CV().asMin({ bw: 100, h: H, d: 0.8 * H, dl: 4 }, mat, { mesaComprimida: false }).As, b;
        if (!f.ok) { o.ok = false; o.motivos.push("Falta altura para o momento de " + br(M, 1) + " kN·m/m."); return; }
        b = malha(Math.max(f.As, mn), H); b.M = r2(M); b.AsCalc = r2(f.As); b.AsMin = r2(mn); b.nome = k[1]; o.ferro[k[0]] = b; if (!b.ok) { o.ok = false; o.motivos.push(b.motivo); }
      });
      /* cortante ao lado da parede: o que sobra da carga de linha depois do solo sob ela, a uma altura útil da face */
      var Vm = 0, nomeV = ""; D.paredes.forEach(function (w) { var T = tensoesParede(w, sig, kW), bl = num(op.borda, 0.3), pm = o.serv.reacao / pl.nos.reduce(function (s, n) { return s + n.area; }, 0); var borda = naBorda(m, w, bl), V = borda ? T.nVento - pm * (Math.min(bl, d / 100) + w.t + d / 100) : (T.nVento - pm * (w.t + 2 * d / 100)) / 2; if (V > Vm) { Vm = V; nomeV = w.nome; } });
      var cs = CL().cortante(Vm, GAMA, 1, o.ferro.ix && o.ferro.ix.ok ? Math.min(o.ferro.ix.As, o.ferro.iz && o.ferro.iz.ok ? o.ferro.iz.As : 1e9) : 1.5, d, mat, {}); o.cort = { V: r2(Vm), uso: r2(cs.razao), parede: nomeV }; if (!cs.ok) { o.ok = false; o.motivos.push("Falta altura para o cortante ao lado da parede " + nomeV + "."); }
      return o;
    }
    if (leve) return { h: h, pecas: [] };
    R.h = h; R.malha = m; if (!S.pl) { R.ok = false; R.erros = S.motivos; return R; }
    R.area = r2(S.pl.nos.reduce(function (s, n) { return s + n.area; }, 0)); R.contorno = contorno(m); R.d = S.d;
    R.ferro = S.ferro; R.pressao = r2(S.pmax); R.pressaoVento = nc ? r2(S.pventoMax) : null; R.wmax = S.wmax; R.wmin = S.wmin; R.cortante = S.cort; R.carga = r2(S.carga); R.uso = Math.max(S.pmax / sig, S.pventoMax / (kW * sig));
    R.campo = { x0: m.x0, z0: m.z0, nos: S.pl.nos, con: S.pl.con, w: S.serv.w, p: S.serv.p, Mx: S.serv.Mx, Mz: S.serv.Mz, ix: S.env.ix, iz: S.env.iz, sx: S.env.sx, sz: S.env.sz };
    R.ok = S.ok; if (!S.ok) R.erros = S.motivos;
    if (S.vedFora) R.avisos.push("Há parede de vedação no térreo fora do radier: ela precisa de fundação própria.");
    if (S.solto > 0.02) R.avisos.push("Com vento, " + Math.round(S.solto * 100) + "% do radier perde o contato com o solo; o cálculo já conta só com a parte apoiada" + (S.solto > 1 / 3 ? ", mas a NBR 6122 (7.6.2) pede pelo menos 2/3 comprimidos." : "."));
    if (S.solto > 1 / 3) { R.ok = false; R.erros.push("Com vento, mais de 1/3 do radier levanta do solo."); }
    if ((S.wmax - S.wmin) > 0.01) R.avisos.push("O recalque varia " + br((S.wmax - S.wmin) * 1000, 0) + " mm de um ponto a outro do radier: conferir a fissuração das paredes.");
    return R;
  }
  /* a parede está na borda quando, em algum pedaço dela, não há placa além da borda de um dos lados */
  function naBorda(m, w, borda) { var e = w.t / 2 + borda + 0.15; return [0.1, 0.3, 0.5, 0.7, 0.9].some(function (u) { var p = pt(w, w.L * u); return !m.tem(p[0] - w.dir[1] * e, p[1] + w.dir[0] * e) || !m.tem(p[0] + w.dir[1] * e, p[1] - w.dir[0] * e); }); }
  /* o contorno de fora da malha, em metros (um polígono, sentido único) */
  function contorno(m) {
    var ar = {}, i, j, ini = null; function A(i, j) { return i >= 0 && j >= 0 && i < m.nx && j < m.nz && m.ativa(i, j); }
    function lado(a, b) { ar[a.join()] = (ar[a.join()] || []).concat([b]); if (!ini || a[0] < ini[0] || (a[0] === ini[0] && a[1] < ini[1])) ini = a; }
    for (i = 0; i < m.nx; i++) for (j = 0; j < m.nz; j++) if (A(i, j)) { if (!A(i, j - 1)) lado([i, j], [i + 1, j]); if (!A(i + 1, j)) lado([i + 1, j], [i + 1, j + 1]); if (!A(i, j + 1)) lado([i + 1, j + 1], [i, j + 1]); if (!A(i - 1, j)) lado([i, j + 1], [i, j]); }
    if (!ini) return []; var P = [ini], at = ini, n = 0, vem = null;
    do { var op = ar[at.join()], k = op[0]; if (op.length > 1 && vem) { /* dois quadros se tocam pela ponta: vira para não atravessar */ k = op.filter(function (q) { return (q[0] - at[0]) * vem[1] - (q[1] - at[1]) * vem[0] < 0; })[0] || op[0]; } vem = [k[0] - at[0], k[1] - at[1]]; at = k; P.push(at); } while (at.join() !== ini.join() && n++ < 20000);
    P.pop(); P = P.filter(function (p, i) { var a = P[(i + P.length - 1) % P.length], b = P[(i + 1) % P.length]; return (p[0] - a[0]) * (b[1] - p[1]) !== (p[1] - a[1]) * (b[0] - p[0]); });
    return P.map(function (p) { return [r3(m.x0 + m.xs[p[0]]), r3(m.z0 + m.zs[p[1]])]; });
  }

  /* ------------------------------------------------ VIGA BALDRAME SOBRE BLOCOS E ESTACAS */
  function nosDe(ps) {
    var ns = [];
    function no(p) { var o = ns.filter(function (n) { return Math.abs(n.p[0] - p[0]) < 0.3 && Math.abs(n.p[1] - p[1]) < 0.3; })[0]; if (o) o.desv = Math.max(o.desv || 0, Math.abs(o.p[0] - p[0]), Math.abs(o.p[1] - p[1])); if (!o) { o = { p: [r3(p[0]), r3(p[1])], ws: [] }; ns.push(o); } return o; }
    function poe(n, w, s) { if (!n.ws.some(function (q) { return q.w === w; })) n.ws.push({ w: w, s: Math.min(w.L, Math.max(0, s)) }); }
    ps.forEach(function (a, i) { ps.forEach(function (b, j) { if (j <= i) return; var c = a.dir[0] * b.dir[1] - a.dir[1] * b.dir[0], rx = b.o[0] - a.o[0], rz = b.o[1] - a.o[1]; if (Math.abs(c) < 0.02) return;
      var s = (rx * b.dir[1] - rz * b.dir[0]) / c, u = (rx * a.dir[1] - rz * a.dir[0]) / c, ta = b.t / 2 + 0.12, tb = a.t / 2 + 0.12; if (s < -ta || s > a.L + ta || u < -tb || u > b.L + tb) return; var n = no(pt(a, s)); poe(n, a, s); poe(n, b, u); }); });
    ps.forEach(function (w) { [0, w.L].forEach(function (s) { if (ns.some(function (n) { return n.ws.some(function (q) { return q.w === w && Math.abs(q.s - s) < 0.35; }); })) return; poe(no(pt(w, s)), w, s); }); });
    ns.forEach(function (n) { n.fixo = true; });
    return ns;
  }
  function baldrame(D, op) {
    var R = { ok: true, tipo: "baldrame", nome: "Viga baldrame com blocos sobre estacas", erros: [], avisos: [], pecas: [], blocos: [], fonte: FONTE }, mat = matDe(op), ps = D.paredes, nc = casosDe(ps), est = op.estaca || {}, dE = num(est.d, 0.3), Pest = num(est.carga, 0), Pmax = num(est.cargaMax, 1e9), kW = D.kW, hs = op._hs || {}, bMax = num(op.vigaB, 0) || sobe(Math.max.apply(null, ps.map(function (w) { return Math.max(w.t, 0.15); })), 0.05), P = PE(), cob = num(op.cob, 4);
    if (!mat.ok) { R.ok = false; R.erros.push(mat.motivo); return R; }
    /* com vento, 15% a mais no solo (NBR 6122, 6.3.2), nunca acima do que o concreto da estaca aguenta */
    var PestW = Math.max(Pest, Math.min(kW * Pest, Pmax));
    if (!(Pest > 0)) { R.ok = false; R.erros.push("Informe a carga admissível da estaca, ou escolha um furo de sondagem."); return R; }
    var ns = nosDe(ps), vaoMax = num(op.vaoMax, 3), eMin = Math.max(3 * dE, 0.6), volta, res, seg = [];
    ps.forEach(function (w) { var s = ns.map(function (n) { var q = n.ws.filter(function (z) { return z.w === w; })[0]; return q ? { s: q.s, n: n } : null; }).filter(Boolean).sort(function (a, b) { return a.s - b.s; }); w._nos = s; for (var i = 1; i < s.length; i++) if (s[i].s - s[i - 1].s > 0.4) seg.push({ w: w, a: s[i - 1], b: s[i], n: Math.max(0, Math.ceil((s[i].s - s[i - 1].s) / vaoMax - 1e-6) - 1) }); });
    /* carga que passa de duas estacas por bloco: aproxima os blocos do trecho até caber */
    for (volta = 0; volta < 40; volta++) {
      var todos = ns.slice(); seg.forEach(function (g) { g.meio = []; for (var i = 1; i <= g.n; i++) { var s = g.a.s + (g.b.s - g.a.s) * i / (g.n + 1), n = { p: pt(g.w, s).map(r3), ws: [{ w: g.w, s: s }], seg: g }; g.meio.push(n); todos.push(n); } });
      res = resolver(todos); var cheio = todos.filter(function (n) { return n.precisa > 2; }), mudou = false;
      if (!cheio.length) break;
      cheio.forEach(function (n) { var gs = n.seg ? [n.seg] : seg.filter(function (g) { return g.a.n === n || g.b.n === n; }); gs.sort(function (a, b) { return (b.b.s - b.a.s) / (b.n + 1) - (a.b.s - a.a.s) / (a.n + 1); }); gs.some(function (g) { if ((g.b.s - g.a.s) / (g.n + 2) < Math.max(2 * eMin, 1)) return false; if (g._v === volta) return true; g._v = volta; g.n++; mudou = true; return true; }); });
      if (!mudou) break;
    }
    function resolver(todos) {
      var o = {}, vs = []; todos.forEach(function (n) { n.R = 0; n.Rw = []; n.Rmin = []; for (var i = 0; i < nc; i++) { n.Rw.push(0); n.Rmin.push(0); } });
      ps.forEach(function (w) {
        var aps = []; todos.forEach(function (n) { n.ws.forEach(function (q) { if (q.w === w) aps.push({ x: q.s, k: RIGIDO, n: n }); }); }); aps.sort(function (a, b) { return a.x - b.x; });
        var vao = 0; for (var i = 1; i < aps.length; i++) vao = Math.max(vao, aps[i].x - aps[i - 1].x);
        var b = num(op.vigaB, 0) || sobe(Math.max(w.t, 0.15), 0.05), h = num(op.vigaH, 0) || Math.max(0.3, sobe(vao / 10, 0.05), hs[w.id] || 0), EI = mat.Ecs * 1e4 * b * h * h * h / 12, pp = G_CONC * b * h;
        /* a reação de cada parede vai para o bloco dela; no encontro as duas somam */
        function roda(g, q, c) { var qs = cargasDaParede(w, { g: g, q: q, c: c }); qs.push({ x0: 0, x1: w.L, q: pp });
          /* retorno de parede que só alcança um bloco: a carga toda vai para ele e a viga é um balanço */
          if (aps.length === 1) { var Rt = 0, Mt = 0, Vt = 0; qs.forEach(function (t) { var F = t.q * (t.x1 - t.x0), d = (t.x0 + t.x1) / 2 - aps[0].x; Rt += F; Mt += Math.abs(F * d); Vt += Math.abs(F); }); return { ok: true, Mmax: 0, Mmin: -Mt, Vmax: Vt, wmax: 0, reacoes: [{ x: aps[0].x, R: Rt }] }; }
          return P.viga({ L: w.L, EI: EI, n: 80, q: qs, apoios: aps }); }
        var v = { w: w, b: b, h: h, vao: vao, Mi: 0, Ms: 0, V: 0, fl: 0, aps: aps, casos: [] }, c0 = roda(1, 1, -1); if (!c0.ok) { v.erro = c0.motivo; vs.push(v); return; }
        function junta(r, serv) { v.Mi = Math.max(v.Mi, r.Mmax); v.Ms = Math.max(v.Ms, -r.Mmin); v.V = Math.max(v.V, r.Vmax); if (serv) { v.fl = r.wmax; v.MiS = r.Mmax; } }
        junta(c0, true); c0.reacoes.forEach(function (q, k) { aps[k].n.R += q.R; });
        for (var c = 0; c < nc; c++) { var r1 = roda(1, 1, c), r0 = roda(1, 0, c); junta(r1); junta(r0); r1.reacoes.forEach(function (q, k) { aps[k].n.Rw[c] += q.R; }); r0.reacoes.forEach(function (q, k) { aps[k].n.Rmin[c] += q.R; }); }
        vs.push(v);
      });
      todos.forEach(function (n) { var mw = Math.max.apply(null, n.Rw.concat([0])), k = 1; for (; k < 9; k++) { var B = blocoGeo(k, dE, est, bMax), pb = G_CONC * B.A * B.B * B.h; if ((n.R + pb) / k <= Pest * 1.0001 && (mw + pb) / k <= PestW * 1.0001) break; } n.precisa = k; n.RwMax = mw; n.Rmenor = Math.min.apply(null, n.Rmin.concat([n.R])); });
      o.vigas = vs; o.nos = todos; return o;
    }
    /* vigas */
    res.vigas.forEach(function (v) {
      var w = v.w, p, b = v.b * 100, h, d, f1, f2, cis, estr, tenta, fl, inf, sup, bom; if (v.erro) { R.erros.push("Parede " + w.nome + ": " + v.erro); return; }
      var hIni = v.h, cgi = 1.3, phiE = 6.3; for (tenta = 0; tenta < 30; tenta++) {
        h = v.h * 100; d = h - cob - cgi; f1 = flex(b, h, d, GAMA * v.Mi * 100, mat); f2 = flex(b, h, d, GAMA * v.Ms * 100, mat); cis = CV().cisalhamento({ bw: b, h: h, d: d }, GAMA * v.V, mat, {});
        var mn = CV().asMin({ bw: b, h: h, d: d, dl: 4 }, mat, { mesaComprimida: false }).As; bom = f1.ok && f2.ok && cis.ok;
        if (bom) { inf = CV().escolherBarras(Math.max(f1.As, mn), b, cob, phiE, 19, { phiMin: 8, phiMax: 20 }); sup = CV().escolherBarras(Math.max(f2.As, mn), b, cob, phiE, 19, { phiMin: 8, phiMax: 20 }); estr = CV().escolherEstribo(cis.AswS, b, cis.smax, { aco: "CA60" }); bom = inf.ok && sup.ok && estr.ok && inf.nCamadas < 3;
          /* o ferro em duas camadas (ou o estribo mais grosso) sobe o centro das barras: refaz a conta com a altura útil de verdade (revisão de 27/12/2026: passava até 5%) */
          if (bom) { var cgR = Math.max(inf.acg, sup.acg) - cob; if (cgR > cgi + 0.02 || estr.phi > phiE + 0.01) { cgi = Math.max(cgi, cgR); phiE = Math.max(phiE, estr.phi); bom = false; continue; } } }
        if (bom && v.vao > 0) { fl = CV().flecha({ bw: b, h: h, d: d, dl: 4 }, inf.AsEf, sup.AsEf, Math.max(v.MiS, 0.01) * 100, mat, { aElastica: v.fl * 100, L: v.vao * 100, limite: "alvenaria" }); bom = fl.ok && fl.razao <= 1.0001; }
        if (bom || num(op.vigaH, 0)) break; v.fl *= Math.pow(v.h / (v.h + 0.05), 3); v.h = r3(v.h + 0.05); cgi = 1.3; phiE = 6.3; bom = false;
      }
      p = { id: w.id, nome: w.nome, tipo: "baldrame", t: w.t, L: w.L, b: v.b, h: v.h, d: d / 100, vao: r2(v.vao), Mi: r2(v.Mi), Ms: r2(v.Ms), V: r2(v.V), inf: inf && inf.ok ? { ok: true, n: inf.n, phi: inf.phi, As: inf.AsEf, texto: inf.n + " Ø " + br(inf.phi, inf.phi % 1 ? 1 : 0) } : null, sup: sup && sup.ok ? { ok: true, n: sup.n, phi: sup.phi, As: sup.AsEf, texto: sup.n + " Ø " + br(sup.phi, sup.phi % 1 ? 1 : 0) } : null, estribo: estr && estr.ok ? { phi: estr.phi, s: estr.s, texto: "Ø " + br(estr.phi, estr.phi % 1 ? 1 : 0) + " a cada " + br(estr.s, estr.s % 1 ? 1 : 0) + " cm" } : null, flecha: fl && fl.ok ? r2(fl.at * 10) : null, flechaLim: fl && fl.ok ? r2(fl.limite * 10) : null, a: pt(w, 0), b1: pt(w, w.L), apoios: v.aps.map(function (a) { return r3(a.x); }) };
      p.hIni = hIni; hs[w.id] = v.h; p.uso = fl && fl.ok ? fl.razao : (bom ? 0 : 1); if (!bom) R.erros.push("Viga da parede " + w.nome + ": " + br(v.b * 100, 0) + " x " + br(v.h * 100, 0) + " cm não passa no vão de " + br(v.vao, 2) + " m. Diminua a distância entre blocos ou aumente a viga."); R.pecas.push(p);
    });
    /* blocos */
    var bvig = Math.max.apply(null, res.vigas.map(function (v) { return v.b; }));
    res.nos.forEach(function (n, i) {
      var k = n.precisa, B, bl;
      if (k > 2) { R.erros.push("O bloco em " + n.ws.map(function (q) { return q.w.nome; }).join(" e ") + " recebe " + br(n.R, 0) + " kN: passa de duas estacas de " + br(Pest, 0) + " kN mesmo com os blocos mais próximos. Use estaca de maior carga."); k = 2; }
      B = blocoGeo(k, dE, est, bvig); var N = Math.max(n.R, n.RwMax) + G_CONC * B.A * B.B * B.h; bl = blocoFerro(k, N, B, dE, bvig, mat); bl.n = i + 1; bl.nome = "B" + (i + 1); bl.p = n.p; bl.estacas = k; bl.R = r2(n.R); bl.Rvento = nc ? r2(n.RwMax) : null; bl.porEstaca = r2((n.R + G_CONC * B.A * B.B * B.h) / k); bl.uso = Math.max(bl.porEstaca / Pest, nc ? (n.RwMax + G_CONC * B.A * B.B * B.h) / k / PestW : 0); bl.nMax = r2((Math.max(n.R, nc ? n.RwMax : 0) + G_CONC * B.A * B.B * B.h) / k); bl.dir = n.ws[0].w.dir; bl.paredes = n.ws.map(function (q) { return q.w.nome; });
      if (bl.uso > 1.0005 && n.precisa <= 2) R.erros.push("Bloco " + bl.nome + ": a estaca recebe " + br(bl.uso * 100, 0) + "% do que pode. Aproxime os blocos ou use estaca de maior carga.");
      if (!bl.ok) R.erros.push("Bloco " + bl.nome + ": " + bl.motivo); if (bl.esmaga) R.esmaga = true;
      if (n.Rmenor < 0) R.erros.push("Bloco " + bl.nome + " (" + bl.paredes.join(" e ") + "): com vento ele é puxado para cima com " + br(-n.Rmenor, 0) + " kN. A estaca precisa ser calculada para arrancamento, o que este cálculo não faz.");
      R.blocos.push(bl);
    });
    R.nEstacas = R.blocos.reduce(function (s, b) { return s + b.estacas; }, 0); R.estaca = { d: dE, carga: Pest };
    R.estaca.ferro = estacaFerro(est, dE, Math.max.apply(null, R.blocos.map(function (b) { return b.nMax; }).concat([0])));
    if (R.estaca.ferro && !R.estaca.ferro.ok) R.erros.push(R.estaca.ferro.motivo);
    if (R.estaca.ferro && R.estaca.ferro.passoMax) R.avisos.push("O passo do estribo da estaca ficou em " + R.estaca.ferro.passoMax + " cm, o máximo permitido para ela.");
    if (R.estaca.ferro && R.estaca.ferro.ok && !(num(est.L, 0) > 0) && (R.estaca.ferro.inteira || String(est.armar) === "inteira")) R.avisos.push("Informe o comprimento da estaca: sem ele o ferro da estaca inteira não entra no desenho nem na lista.");
    if (R.estaca.ferro && R.estaca.ferro.curta) R.avisos.push("A estaca tem menos de " + br(R.estaca.ferro.Lmin, 1) + " m, o comprimento mínimo do ferro na NBR 6122, Tabela 4: o arranque sai do tamanho dela."); R.carga = r2(res.nos.reduce(function (s, n) { return s + n.R; }, 0)); R.uso = Math.max.apply(null, R.blocos.map(function (b) { return b.uso; }).concat([0]));
    var bv = {}; R.pecas.forEach(function (p) { bv[br(p.b * 100, 0) + " x " + br(p.h * 100, 0)] = 1; }); if (Object.keys(bv).length > 2) R.avisos.push("As vigas saíram com " + Object.keys(bv).length + " seções diferentes. Para facilitar a fôrma, fixe a altura da viga.");
    var dv = R.blocos.filter(function (b, i) { return res.nos[i].desv > 0.1; }); if (dv.length) R.avisos.push("No bloco " + dv.map(function (b) { return b.nome; }).join(", ") + " chegam vigas com eixos afastados até 30 cm: conferir a excentricidade no detalhamento do bloco.");
    if (R.blocos.some(function (b) { return b.estacas === 1; })) R.avisos.push("Bloco de uma estaca só tem travamento pelas vigas: manter vigas nas duas direções em todo bloco, ou prever estaca com armadura para o desvio de execução (NBR 6122, 8.5.6).");
    R.hs = hs; R.ok = !R.erros.length; return R;
  }
  /* O FERRO DA ESTACA (NBR 6122:2022, 8.6.3 e Tabela 4; anexos G e I). Só comprimida e abaixo da tensão da tabela, a estaca moldada no local leva o
     arranque: 0,4% da seção, em 2 m (escavada, Strauss) ou 4 m (hélice), contando o trecho dentro do bloco. Acima da tensão ela é armada
     inteira (o.exige), como pilar sem excentricidade, com o γc da tabela (concreto C25 ou C30, agressividade I e II). A pré-moldada vem armada do fabricante.
     A gaiola (est.gaiola, js/estacagaiola.js) e a estaca inteira por opção (est.armar) são escolha do usuário. */
  function estacaFerro(est, dE, N) {
    var t = String((est && est.tipo) || "escavada"); if (t === "cravada" || !(dE > 0)) return null;
    var he = t === "helice", o = { ok: true, tipo: he ? "helice" : "escavada", Lmin: he ? 4 : 2, sigLim: he ? 6 : 5, fck: he ? 30 : 25, gc: he ? 2.7 : 3.1, cob: 5, N: r2(N) }, EG = dep("EstacaGaiola", "./estacagaiola.js"), ga = EG.tipo(est && est.gaiola), pd = num(est && est.passo, 0), Ac = Math.PI * dE * dE / 4 * 1e4, L = num(est && est.L, 0);
    o.sig = r2(N / Ac * 10); o.exige = N / Ac * 10 > o.sigLim + 1e-9; o.inteira = o.exige || (String(est && est.armar) === "inteira" && L > 0); if (o.inteira && ga === "soltas") ga = "aneis"; o.gaiola = ga; o.AsMin = r2(0.004 * Ac); o.As = 0.004 * Ac;
    if (o.exige) { var s = 0.85 * o.fck / 10 / o.gc; o.As = Math.max(o.As, (GAMA * N - s * Ac) / (42 - s)); }   /* 42 kN/cm²: aço no encurtamento de 0,2% */
    var m = null, hx = ga === "hexagonal"; (hx ? [10, 12.5, 16, 20, 25] : [10, 12.5, 16, 20]).forEach(function (p) {
      var n = Math.max(o.inteira || hx ? 6 : 4, Math.ceil(o.As / areaB(p) - 1e-9)), rr = EG.raioBarra(ga, dE * 100, o.cob, 6.3, p); if ((hx && n > 6) || !(rr > 0) || 2 * rr * Math.sin(Math.PI / n) < p / 10 + Math.max(2, p / 10)) return;
      if (!m || n * areaB(p) < m.As - 1e-9) m = { n: n, phi: p, As: n * areaB(p), raio: rr };
    });
    if (!m || o.As > 0.04 * Ac) { o.ok = false; o.motivo = hx && o.As <= 0.04 * Ac ? "A gaiola hexagonal tem 6 barras e elas não bastam na estaca de Ø " + br(dE * 100, 0) + " cm. Use a gaiola em espiral ou de estribos circulares, ou uma estaca de diâmetro maior." : "A estaca de Ø " + br(dE * 100, 0) + " cm recebe " + br(N, 0) + " kN (" + br(o.sig, 1) + " MPa) e o ferro necessário não cabe nela. Use estaca de diâmetro maior ou aproxime os blocos."; return o; }
    o.n = m.n; o.phi = m.phi; o.AsEf = r2(m.As); o.raio = m.raio; o.As = r2(o.As);
    var sm = Math.floor(o.exige ? Math.min(20, dE * 100, 1.2 * m.phi) : 30); if (ga !== "soltas") { o.estribo = { phi: 6.3, s: pd > 0 ? Math.max(5, Math.min(sm, pd)) : Math.min(sm, 20, Math.floor(dE * 100)) }; if (pd > sm) o.passoMax = sm; }
    o.L = o.inteira ? (L > 0 ? L : null) : o.Lmin; if (!o.inteira && L > 0 && L < o.Lmin) o.curta = true;
    o.texto = m.n + " Ø " + br(m.phi, m.phi % 1 ? 1 : 0) + (o.inteira ? " na estaca inteira" : ", arranque de " + br(o.Lmin, 2) + " m") + (o.estribo ? ", " + EG.NOMES[ga] + " Ø 6,3 " + (ga === "espiral" ? "com passo de " : "a cada ") + br(o.estribo.s, o.estribo.s % 1 ? 1 : 0) + " cm" : ""); return o;
  }
  /* quilos de ferro de uma estaca; H = trecho dentro do bloco (m) */
  function estacaKg(f, L, H, dE) { if (!f || !f.ok) return 0; var EG = dep("EstacaGaiola", "./estacagaiola.js"), D = dep("ConcDetalhe", "./concdetalhe.js"), c = f.inteira ? num(L, 0) - 0.1 + H : Math.min(f.Lmin, L > 0 ? L - 0.1 + H : f.Lmin), m = f.estribo && c > H ? EG.medida(f.gaiola, dE * 100, f.cob, f.estribo.phi, f.estribo.s, (c - H) * 100, D ? D.ganchoEstribo(f.estribo.phi, 135) : 8) : null; return 0.785 * (f.n * areaB(f.phi) * Math.max(0, c) + (m ? areaB(f.estribo.phi) * m.qtd * m.C / 100 : 0)); }
  /* medidas do bloco: 1 ou 2 estacas (de 3 em diante só estima o peso para a conta) */
  function blocoGeo(k, dE, est, bv) {
    var f = num(est && est.folga, 0.1), e = k > 1 ? sobe(Math.max(num(est && est.espacamento, 0), 3 * dE), 0.05) : 0, B = sobe(Math.max(dE + 2 * f, bv + 0.05), 0.05), ae = Math.sqrt(Math.PI) / 2 * dE, dl = Math.max(0.05, ae / 5), d, h;
    if (k === 1) { d = 1.2 * dE; h = sobe(Math.max(0.3, d + 0.05), 0.05); return { A: B, B: B, h: h, d: h - 0.05, e: 0 }; }
    d = 0.55 * (e - bv / 2); h = sobe(d + dl, 0.05); return { A: sobe(e + dE + 2 * Math.max(f, 0.15), 0.05), B: B, h: h, d: h - dl, e: e };
  }
  function blocoFerro(k, N, B, dE, ap, mat) {
    var Nd = GAMA * N, o = { ok: true, A: B.A, B: B.B, h: B.h, d: B.d, e: B.e, N: r2(N) };
    if (k === 1) { o.Td = 0.25 * Nd; o.As = o.Td / mat.fyd; var n = Math.max(3, Math.ceil(o.As / (2 * areaB(6.3)) - 1e-9)); o.ferro = n + " estribos Ø 6,3 deitados, mais estribos em pé Ø 6,3 nas duas direções"; o.nEst = n; return o; }
    var alfa = Math.atan(B.d / (B.e / 2 - ap / 4)), g = alfa * 180 / Math.PI, Ap = ap * ap * 1e4, Ae = Math.PI * dE * dE / 4 * 1e4, s2 = Math.pow(Math.sin(alfa), 2), lim = 1.4 * 0.95 * mat.fcd;
    o.angulo = r2(g); o.sigPilar = Nd / (Ap * s2); o.sigEstaca = Nd / (2 * Ae * s2); o.limite = lim; o.As = 1.15 * Nd * (2 * B.e - ap) / (8 * B.d * mat.fyd); o.AsSup = 0.2 * o.As; o.AsPele = 0.075 * B.B * 100;
    if (g < 40 || g > 57) { o.ok = false; o.motivo = "biela a " + br(g, 0) + " graus, fora de 40 a 55."; } if (o.sigPilar > lim || o.sigEstaca > lim) { o.ok = false; o.esmaga = true; o.motivo = "a biela de concreto esmaga. Aumente o fck ou a largura da viga."; }
    var m = null; [10, 12.5, 16, 20].forEach(function (p) { var n = Math.max(3, Math.ceil(o.As / areaB(p) - 1e-9)); if ((n - 1) * (p / 10 + 3) + p / 10 > dE * 100 + 10) return; if (!m || n * areaB(p) < m.As - 1e-9) m = { n: n, phi: p, As: n * areaB(p) }; }); if (!m) { o.ok = false; o.motivo = o.motivo || "o ferro principal não cabe sobre as estacas."; return o; }
    o.principal = { n: m.n, phi: m.phi, As: m.As, texto: m.n + " Ø " + br(m.phi, m.phi % 1 ? 1 : 0) }; o.superior = barras(o.AsSup, B.B * 100, {}); var sp = Math.min(20, B.d * 100 / 3), a8 = [6.3, 8, 10].filter(function (p) { return areaB(p) * 100 / o.AsPele >= 8; })[0] || 10, s = Math.floor(Math.min(sp, areaB(a8) * 100 / o.AsPele)); o.pele = { phi: a8, s: s, texto: "Ø " + br(a8, a8 % 1 ? 1 : 0) + " a cada " + s + " cm" };
    o.ferro = o.principal.texto + " embaixo, " + o.superior.texto + " em cima, " + o.pele.texto + " nas laterais e nos estribos"; return o;
  }

  /* ------------------------------------------------ */
  /* AS CARGAS NA BASE DA FUNDAÇÃO. M de cada caso = ±(|Mw| + |Md| + (|Vw| + |Vd|)·(prof + h)).
     ⚠ O cálculo das paredes só traz o vento soprando em +x e +z, porque lá o módulo serve para as duas pontas. Aqui o lado importa (canto que recebe,
     canto que levanta): todo caso entra também ao contrário (revisão de 27/12/2026: o canto de trás saía com uma estaca a menos).
     Os 15% a mais no solo só valem com vento de verdade: desaprumo sozinho não dá direito a eles. */
  function preparar(D, prof, h) {
    var vento = false, o = { gama: D.gama, lajes: D.lajes, vedacao: D.vedacao };
    o.paredes = D.paredes.map(function (w) {
      var v = {}, k, cheio = w.trechos.reduce(function (s, x) { return s + x.s1 - x.s0; }, 0); for (k in w) v[k] = w[k];
      v.trechos = w.trechos.map(function (x) {
        var M = [], n = Math.max(arr(x.Mw).length, arr(x.Md).length), i, y = { s0: x.s0, s1: x.s1, G: x.G, Q: x.Q, Ga: num(x.Ga, 0), Mw: x.Mw, Md: x.Md };
        /* a parede enterrada corre por baixo das portas: o peso desse pedaço vai para os trechos */
        if (prof > 0) y.G += prof * w.t * G_CONC * (x.s1 - x.s0) * (cheio > 0 ? Math.max(1, w.L / cheio) : 1);
        for (i = 0; i < n; i++) { var mw = num(arr(x.Mw)[i], 0), m = Math.abs(mw) + Math.abs(num(arr(x.Md)[i], 0)) + (Math.abs(num(arr(x.Vw)[i], 0)) + Math.abs(num(arr(x.Vd)[i], 0))) * (prof + h); if (Math.abs(mw) > 1e-9) vento = true; M.push((mw < 0 ? -1 : (mw > 0 ? 1 : (num(arr(x.Md)[i], 0) < 0 ? -1 : 1))) * m); }
        y.M = M.concat(M.map(function (q) { return -q; })); return y;
      });
      return v;
    });
    if (!o.paredes.some(function (w) { return w.trechos.some(function (t) { return maxAbs(t.M) > 1e-9; }); })) o.paredes.forEach(function (w) { w.trechos.forEach(function (t) { t.M = []; }); });
    o.kW = vento ? K_VENTO : 1; return o;
  }
  /* ⚠ RADIER DE CASA GIRADA (27/12/2026, revisão do cálculo): a malha só tem linha em cima da parede quando a parede corre no sentido dela. Numa casa a
     45° o ferro de baixo saía 23% menor e o contorno virava escada. A planta gira para o sentido das paredes, calcula, e o resultado volta ao lugar.
     Parede que sobra na diagonal continua com o pico achatado: aí o momento é majorado (DIAGONAL). */
  var DIAGONAL = 1.3;
  function sentido(ps) {   /* o ângulo que mais comprimento de parede segue, entre -45° e 45° */
    var l = ps.map(function (w) { var a = Math.atan2(w.dir[1], w.dir[0]) * 180 / Math.PI; a = ((a + 45) % 90 + 90) % 90 - 45; return { a: a, L: w.L }; }), m = null;
    function dif(a, b) { var d = Math.abs(a - b) % 90; return Math.min(d, 90 - d); }
    l.forEach(function (q) { var s = l.reduce(function (t, x) { return t + (dif(x.a, q.a) < 0.5 ? x.L : 0); }, 0); if (!m || s > m.s + 1e-6) m = { a: q.a, s: s }; });
    return { giro: Math.abs(m.a) < 0.3 ? 0 : m.a, fora: l.filter(function (q) { return dif(q.a, m.a) > 2; }).length };
  }
  function girador(gr) { var c = Math.cos(gr * Math.PI / 180), s = Math.sin(gr * Math.PI / 180); return function (p) { return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }; }
  function radierGirado(D, op, gr) {
    var f = girador(-gr), v = girador(gr), k, D2 = {}; for (k in D) D2[k] = D[k];
    function xz(p) { var q = f([p.x, p.z]); return { x: q[0], z: q[1] }; } function copia(o) { var n = {}, k; for (k in o) n[k] = o[k]; return n; }
    D2.paredes = D.paredes.map(function (w) { w = copia(w); w.o = f(w.o); w.dir = f(w.dir); return w; });
    D2.lajes = arr(D.lajes).map(function (l) { return l.map(f); }); D2.vedacao = arr(D.vedacao).map(function (r) { r = copia(r); r.a = xz(r.a); r.b = xz(r.b); return r; });
    var R = calcularReto(D2, op), C = R.campo; if (!R.paredes) return R; R.giro = r2(gr);
    R.paredes = R.paredes.map(function (w) { w = copia(w); w.o = v(w.o); w.dir = v(w.dir); return w; });
    if (R.contorno) R.contorno = R.contorno.map(function (p) { p = v(p); return [r3(p[0]), r3(p[1])]; });
    if (C) { C.nos = C.nos.map(function (n) { var q = v([C.x0 + n.x, C.z0 + n.z]); n = copia(n); n.x = q[0]; n.z = q[1]; return n; }); C.x0 = C.z0 = 0; }
    /* na planta girada "horizontal" não diz nada: o sentido do ferro passa a ser o de uma parede */
    var a = D2.paredes.slice().sort(function (x, y) { return y.L - x.L; }).filter(function (w) { return Math.abs(w.dir[1]) < 0.02; })[0], b = a || D2.paredes.slice().sort(function (x, y) { return y.L - x.L; }).filter(function (w) { return Math.abs(w.dir[0]) < 0.02; })[0];
    R.sentidos = { x: (a ? "ao longo" : "atravessado") + " da parede " + b.nome, z: (a ? "atravessado" : "ao longo") + " da parede " + b.nome };
    R.sentidos.x = R.sentidos.x.replace("atravessado da", "atravessado à"); R.sentidos.z = R.sentidos.z.replace("atravessado da", "atravessado à");
    for (k in R.ferro) R.ferro[k].nome = (k.charAt(0) === "i" ? "Embaixo, " : "Em cima, ") + R.sentidos[k.charAt(1)];
    return R;
  }
  function calcular(D, op) {
    if (!op || op.tipo !== "radier" || !D || !arr(D.paredes).length) return calcularReto(D, op);
    var s = sentido(D.paredes), k, o2 = {}, R; for (k in op) o2[k] = op[k]; o2.majora = s.fora ? DIAGONAL : 1;
    R = s.giro ? radierGirado(D, o2, s.giro) : calcularReto(D, o2);
    if (s.fora) R.avisos.push("Há " + s.fora + (s.fora > 1 ? " paredes" : " parede") + " em diagonal com as outras: os momentos do radier foram aumentados em " + Math.round((DIAGONAL - 1) * 100) + "% para cobrir a malha do cálculo.");
    return R;
  }
  function calcularReto(D, op) {
    op = op || {}; var er = [], t = op.tipo; if (!D || !arr(D.paredes).length) er.push("Não há parede estrutural calculada no pavimento de baixo.");
    if (t !== "corrida" && t !== "radier" && t !== "baldrame") er.push("Escolha o tipo de fundação."); if (t !== "baldrame" && !(num(op.sigAdm, 0) > 0)) er.push("Informe a tensão admissível do solo, escolha o solo pelo nome ou use uma sondagem.");
    if (t !== "baldrame" && !(num(op.kv, 0) > 0)) er.push("Falta a mola do solo (kv)."); if (!CV() || !CL() || !PE()) er.push("O cálculo de concreto não carregou. Recarregue a página.");
    if (er.length) return { ok: false, tipo: t, erros: er, avisos: [], pecas: [], fonte: FONTE };
    var prof = t === "radier" ? 0 : Math.max(0, num(op.prof, 0)), D0 = D, hf = num(t === "baldrame" ? op.vigaH : op.hBase, 0) || (t === "radier" ? 0.2 : (t === "corrida" ? 0.2 : 0.3)), R, bv = num(op.vigaB, 0), o2, k, volta, hr, ha = 0;
    /* a força do vento desce até a base: a altura da fundação entra no momento, e o momento muda a altura */
    for (volta = 0; volta < 5; volta++) {
      D = preparar(D0, prof, hf); R = roda(D, op, t === "radier" && casosDe(D.paredes) > 0); ha = R.h || 0; hr = R.h || Math.max.apply(null, R.pecas.map(function (p) { return p.h; }).concat([0]));
      if (!(hr > hf + 1e-6) || casosDe(D.paredes) === 0) break; hf = hr;
    }
    if (t === "radier" && casosDe(D.paredes) > 0) { R = roda(D, op); if (R.h > hf + 1e-6) { D = preparar(D0, prof, R.h); R = roda(D, op); } }
    /* a viga que cresceu pesa mais: refaz com a altura achada, até a carga dos blocos ser a da viga desenhada */
    function roda(D, op, leve) { if (t === "corrida") return corrida(D, op); if (t === "radier") return radier(D, op, leve, ha); var o3 = {}, k, x, R, i, a; for (k in op) o3[k] = op[k]; for (i = 0; i < 6; i++) { a = o3._hs || {}; x = {}; for (k in a) x[k] = a[k]; o3._hs = x; R = baldrame(D, o3); if (!R.hs || !R.pecas.some(function (p) { return p.h > p.hIni + 1e-6; })) break; o3._hs = R.hs; } return R; }
    /* a biela do bloco esmaga por viga estreita: alarga a viga até 30 cm antes de devolver o problema */
    if (t === "baldrame" && !bv) for (bv = R.pecas.length ? Math.max.apply(null, R.pecas.map(function (p) { return p.b; })) : 1; R.esmaga && bv < 0.3 - 1e-6;) { bv = r3(bv + 0.05); o2 = {}; for (k in op) o2[k] = op[k]; o2.vigaB = bv; R = roda(D, o2); R.alargou = bv; }
    if (R.alargou) R.avisos.push("As vigas foram alargadas para " + br(R.alargou * 100, 0) + " cm para o concreto dos blocos de duas estacas resistir."); R.op = op; R.ok = R.ok && !R.erros.length; R.nParedes = D.paredes.length; R.prof = prof; R.kW = D.kW; R.paredes = D.paredes; pontas(R, D.paredes); quantidades(R, op);
    if (t !== "radier" && arr(D.vedacao).length) R.avisos.push("Há " + D.vedacao.length + (D.vedacao.length > 1 ? " paredes" : " parede") + " de vedação no térreo sem fundação neste cálculo: apoiar no contrapiso armado ou em baldrame próprio.");
    return R;
  }
  /* no canto, uma faixa passa inteira e a outra para na face dela: sem concreto contado duas vezes nem peça sobreposta no desenho */
  function pontas(R, ps) {
    if (R.tipo === "radier") return; var por = {}; R.pecas.forEach(function (p) { por[p.id] = p; p.e0 = p.e1 = p.t / 2; });
    function larg(p) { return p.A || p.b; }
    nosDe(ps).forEach(function (n) {
      var l = n.ws.map(function (q) { var p = por[q.w.id]; return p ? { p: p, w: q.w, fim: q.s < 0.35 ? "e0" : (q.s > q.w.L - 0.35 ? "e1" : ""), sobra: q.s < 0.35 ? q.s : (q.s > q.w.L - 0.35 ? q.w.L - q.s : 0) } : null; }).filter(Boolean); if (l.length < 2) return;
      var passa = l.filter(function (q) { return !q.fim; })[0] || l.slice().sort(function (a, b) { return larg(b.p) - larg(a.p); })[0];
      l.forEach(function (q) { if (!q.fim) return; if (q === passa) { var o = l.filter(function (x) { return x !== q; })[0]; q.p[q.fim] = larg(o.p) / 2 - q.sobra; } else if (Math.abs(q.w.dir[0] * passa.w.dir[1] - q.w.dir[1] * passa.w.dir[0]) > 0.5) q.p[q.fim] = -larg(passa.p) / 2 - q.sobra; });
    });
  }
  /* o eixo da peça já com as pontas acertadas */
  function eixo(p) { var b = p.b1 || p.b, a = p.a, L = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2)) || 1, u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]; return { a: [r3(a[0] - u[0] * p.e0), r3(a[1] - u[1] * p.e0)], b: [r3(b[0] + u[0] * p.e1), r3(b[1] + u[1] * p.e1)], L: L + p.e0 + p.e1 }; }
  /* concreto, lastro, fôrma e aço (comprimento de projeto mais 10% de emendas e dobras; com o ferro da estaca moldada no local) */
  function quantidades(R, op) {
    var q = { concreto: 0, lastro: 0, forma: 0, estacas: 0, aco: 0 }, L = 0.05, KG = 0.785, cob = num(op.cob, 4) / 100;
    function kg(cm2) { return cm2 * KG * 1.1; }   /* cm² corridos por 1 m */
    if (R.tipo === "corrida") R.pecas.forEach(function (p) { var C = eixo(p).L; q.concreto += p.A * p.h * C; q.lastro += p.A * L * C; q.forma += 2 * p.h * C; /* o ferro atravessado termina em gancho nas duas pontas, o mesmo do desenho */ q.aco += p.aco = kg((p.principal.ok ? p.principal.As : 0) * (p.A - 2 * cob + 2 * Math.min(0.1, p.h - 2 * cob))) * C + kg((p.longo.inf && p.longo.inf.ok ? p.longo.inf.As : 0) + (p.longo.sup && p.longo.sup.ok ? p.longo.sup.As : 0)) * C; p.taxaAco = p.aco / (p.A * p.h * C); });
    else if (R.tipo === "radier" && R.contorno) { var C = R.contorno, s = 0, per = 0, a = 0; C.forEach(function (a, i) { var b = C[(i + 1) % C.length]; s += a[0] * b[1] - b[0] * a[1]; per += Math.sqrt(Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2)); }); s = Math.abs(s) / 2; q.concreto = s * R.h; q.lastro = s * L; q.forma = per * R.h; for (a in R.ferro) if (R.ferro[a].ok) q.aco += kg(R.ferro[a].As) * s; R.taxaAco = q.aco / q.concreto; }
    else {
      R.pecas.forEach(function (p) { var C = eixo(p).L; q.concreto += p.b * p.h * C; q.lastro += p.b * L * C; q.forma += 2 * p.h * C; p.aco = kg((p.inf ? p.inf.As : 0) + (p.sup ? p.sup.As : 0)) * C + (p.estribo ? kg(areaB(p.estribo.phi)) * 2 * (p.b + p.h - 4 * cob + 0.1) * C / (p.estribo.s / 100) : 0); q.aco += p.aco; p.taxaAco = p.aco / (p.b * p.h * C); });
      arr(R.blocos).forEach(function (b) { var V = b.A * b.B * b.h; q.concreto += V; q.lastro += b.A * b.B * L; q.forma += 2 * (b.A + b.B) * b.h; q.estacas += b.estacas;
        /* 1 estaca: estribos deitados e em pé nas duas direções; 2 estacas: tirante, ferro de cima, pele e estribos em pé */
        b.aco = b.estacas === 1 ? kg(areaB(6.3)) * (b.nEst * 2 * (b.A + b.B - 4 * cob) + 2 * (Math.ceil((b.A - 2 * cob) / 0.15 - 1e-9) + 1) * 2 * (b.B + b.h - 4 * cob)) : kg((b.principal ? b.principal.As : 0) + (b.superior && b.superior.ok ? b.superior.As : 0)) * (b.A + 2 * b.h) + (b.pele ? kg(areaB(b.pele.phi)) * (Math.ceil(b.h * 100 / b.pele.s) * 2 * (b.A + b.B - 4 * cob) + Math.ceil(b.A * 100 / b.pele.s) * 2 * (b.B + b.h - 4 * cob)) : 0);
        q.aco += b.aco; b.taxaAco = b.aco / V; var ke = 1.1 * estacaKg(R.estaca.ferro, num((op.estaca || {}).L, 0), b.h - cob - 0.03, R.estaca.d); q.aco += ke * b.estacas; R.estaca.kg = r2(ke); });
    }
    Object.keys(q).forEach(function (k) { q[k] = r2(q[k]); }); R.quant = q;
  }
  /* A FUNDAÇÃO NO MODELO: as mesmas peças do comando Fundação (js/bimfundacao.js), com nome fixo por posição, para refazer por cima da anterior.
     ctx = { y0: cota do pé da parede, nivelId, elev: cota desse nível, antigas: [ids "alvfu-…" que já estão no desenho] } */
  function ops(R, ctx) {
    ctx = ctx || {}; if (!R || !R.quant) return { ok: false, motivo: "Calcule a fundação primeiro.", ops: [] }; var o = [], usadas = {}, det = ctx.det && ctx.det.ok ? ctx.det : null, armas = [], base = ctx.nivelId != null ? {} : null, y0 = num(ctx.y0, 0), e0 = ctx.nivelId != null ? num(ctx.elev, y0) : y0;
    var est = (R.op || {}).estaca || {}, hv = 0; if (R.tipo === "baldrame" && !(num(est.L, 0) >= 0.3)) return { ok: false, motivo: "Informe o comprimento da estaca para desenhar.", ops: [] };
    function poe(id, c, k0) { var k, x = { op: "fundacao", id: "alvfu-" + id, x: null, z: null, x1: null, z1: null, giro: null, contorno: null, largura: null, comprimento: null, altura: null, alturaBase: null, larguraTopo: null, comprimentoTopo: null, nEstacas: null, diametro: null, comprimentoEstaca: null, espacamento: null, taxaAcoEstaca: null, lastro: 0.05, fck: num((R.op || {}).fck, 25) }; if (base) x.nivelId = String(ctx.nivelId); else { x.nivelId = null; x.base = r3(y0); } for (k in c) x[k] = c[k]; x.deslocTopo = r3(num(c.deslocTopo, 0) + y0 - e0); if (x.taxaAco != null) x.taxaAco = Math.round(x.taxaAco * 10) / 10; usadas[x.id] = 1; o.push(x); arma(x, k0); }
    /* A ARMADURA vai junto (27/12/2026): o mesmo ferro da folha, guardado na peça para aparecer no 3D. Texto fora do limite do editor não entra: um item recusado derrubaria o desenho inteiro */
    function arma(x, d) {
      var A = global.BimArmadura || (typeof require === "function" ? require("./bimarmadura.js") : null), q, m = {}, k; if (!A) return;
      if (d && d.arm) { for (k in x) m[k] = x[k]; m.tipo = "fundacao"; q = A.op(x.id, d.arm, A.medidas(m)); if (A.validaOp(q) === true) { armas.push(q); return; } }
      if (arr(ctx.antigas).indexOf(x.id) >= 0) armas.push(A.op(x.id, null));
    }
    if (R.tipo === "radier") poe("r1", { tipoFundacao: "radier", contorno: R.contorno.map(function (p) { return { x: p[0], z: p[1] }; }), altura: R.h, taxaAco: R.taxaAco }, det && det.radier);
    else R.pecas.forEach(function (p, i) { var x = eixo(p); if (x.L < 0.1) return; hv = Math.max(hv, p.h); poe("p" + (i + 1), { tipoFundacao: R.tipo, x: x.a[0], z: x.a[1], x1: x.b[0], z1: x.b[1], largura: p.A || p.b, altura: p.h, deslocTopo: -R.prof, taxaAco: p.taxaAco }, det && det.porPeca[i]); });
    /* o bloco fica com o fundo pelo menos 10 cm abaixo do fundo da viga, para a viga entrar nele */
    arr(R.blocos).forEach(function (b, i) { poe("b" + (i + 1), { tipoFundacao: "bloco", x: b.p[0], z: b.p[1], giro: Math.round(Math.atan2(b.dir[1], b.dir[0]) * 18000 / Math.PI) / 100, largura: b.A, comprimento: b.B, altura: b.h, nEstacas: b.estacas, diametro: R.estaca.d, comprimentoEstaca: num(est.L, 0), taxaAcoEstaca: R.estaca.kg ? Math.round(R.estaca.kg / (Math.PI * R.estaca.d * R.estaca.d / 4 * num(est.L, 1)) * 10) / 10 : null, espacamento: b.e || null, deslocTopo: -R.prof - Math.max(0, r3(hv + 0.1 - b.h)), taxaAco: b.taxaAco }, det && det.porBloco[i]); });
    var ap = arr(ctx.antigas).filter(function (id) { return /^alvfu-/.test(String(id)) && !usadas[id]; }).map(function (id) { return { op: "apagar", id: id }; });
    return { ok: true, ops: ap.concat(o, armas), armadas: armas.filter(function (q) { return q.arm; }).length, novas: o.length, apagadas: ap.length };
  }

  var AlvFundacao = { doCalculo: doCalculo, calcular: calcular, preparar: preparar, secaoCorrida: secaoCorrida, blocoGeo: blocoGeo, blocoFerro: blocoFerro, estacaFerro: estacaFerro, ops: ops, eixo: eixo, nosDe: nosDe, FONTE: FONTE, K_VENTO: K_VENTO };
  global.AlvFundacao = AlvFundacao;
  if (typeof module !== "undefined" && module.exports) module.exports = AlvFundacao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
