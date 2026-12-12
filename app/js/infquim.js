/* =====================================================================
 * infquim.js — QUÍMICA E SEDIMENTO DA ÁGUA QUE CORRE (INF-H3, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testável e usável num Web Worker.
 * Estende a água da INF-H1 (js/infagua.js) por um GANCHO opcional (cfg.aoPasso): o escoamento NÃO muda; a qualidade só lê lâmina, fluxos e chuva excedente.
 *
 * 1) ACÚMULO por uso do solo (SWMM 5, Reference Manual Vol. III - Water Quality, EPA/600/R-16/093, jul/2016, cap. 3, eq. 3-1a/b/c, p. 49-50; inversa eq. 3-2, p. 52):
 *      potência   B = min(Bmax, KB·t^NB)      exponencial   B = Bmax·(1 − e^(−KB·t))      saturação   B = Bmax·t/(KB + t)          (t em dias; B em kg/ha)
 *    Passo a passo do SWMM (p. 54): célula "seca" (escoamento < 0,001 pol/h = 0,0254 mm/h) acumula: acha o t da B atual pela inversa, soma dt e reavalia.
 * 2) LAVAGEM EXPONENCIAL (mesmo manual, cap. 4, eq. 4-7, p. 64): w = C1·q^C2·B (massa/h; q = escoamento por unidade de área em mm/h; C1 em (mm/h)^−C2·h^−1).
 *    Dentro do passo (q constante) integra-se a eq. 4-2 EXATA: lavado = B·(1 − e^(−C1·q^C2·dt)) (é a eq. 4-3 do manual); o SWMM subtrai w·dt (Euler). Sem lavagem com q < 0,0254 mm/h (p. 72).
 *    ⚠ q aqui é a VAZÃO QUE SAI da célula dividida pela área dela (m³/s ÷ m², em mm/h), como o escoamento da sub-bacia no SWMM (que continua depois da chuva, p. 71). Ela INCLUI a água de montante que atravessa a célula
 *    (por isso lava mais nas células de jusante). A célula só ACUMULA quando não sai água dela e a chuva excedente também é menor que 0,0254 mm/h; chuva caindo sem sair água (empoçada): nem acumula nem lava.
 * 3) TRANSPORTE COM A ÁGUA: a massa lavada entra na água da célula e anda com a vazão das faces da H1 (contra-vento / a montante), concentração C = M/(h·A) da lâmina ANTES do passo.
 *    Sai pelas bordas livres (exutório) e pelos sumidouros (bocas de lobo). Sem mistura numérica além da do contra-vento, sem decaimento, sem sedimentação, sem infiltração de soluto (a massa fica na célula quando a lâmina seca).
 * 4) EROSÃO (MUSLE, Williams 1975): sed = a·(Q·qp)^b·K·LS·C·P, a = 11,8 e b = 0,56 (Q em m³, qp em m³/s, sedimento em t, K AMERICANO em t·acre·h/(100 acre·pé·tonf·pol)). Por SUB-BACIA e por EVENTO. Q = volume de chuva excedente gerado
 *    na sub-bacia; qp = pico da vazão (média em janelas de passoSaidaS): com UMA sub-bacia (a área inteira) é o pico na SAÍDA; com várias é o pico da vazão GERADA (sem o amortecimento da rota), que tende a SUPERESTIMAR.
 *    K: cfgQ.musle.unidadeK = "us" (americano, usado como veio) ou "si" (t·h/(MJ·mm), dividido por 0,1317 antes do cálculo; obrigatório informar). C e P por uso do solo, INFORMADOS com fonte.
 *    SDR = 1 por padrão; ⚠ a MUSLE já estima o sedimento ENTREGUE na saída, então SDR ≠ 1 conta a perda duas vezes (aviso).
 * 5) LS pela superfície da grade (método declarado): (a) Desmet e Govers (1996): L = [(Ain + D²)^(m+1) − Ain^(m+1)] / [D^(m+2)·x^m·22,13^m], x = |sen α| + |cos α|, S de McCool (S = 10,8·sen θ + 0,03 se
 *    declive < 9 %, S = 16,8·sen θ − 0,50 se ≥ 9 %), equações 3 e 4 de Winchell e Jackson, J. Soil Water Conserv. 63(3):105-111 (2008), p. 106-107; m = β/(1+β), β = (sen θ/0,0896)/(3·sen^0,8 θ + 0,56) (RUSLE, Renard et al. 1997,
 *    como reproduzido na tabela 6 de Hess 22, 6059-6086 (2018)); Ain pelo escoamento MÚLTIPLO (Quinn et al. 1991: peso ∝ tan β · comprimento de contorno). (b) Moore e Burch (1986): LS = (m+1)·(As/22,13)^m·(sen θ/0,0896)^n (m = 0,4 e n = 1,3 por padrão, informáveis), As = (Ain + D²)/D (mesma tabela 6).
 *    COMPRIMENTO DE RAMPA LIMITADO A 333 m (1.000 pés): Ain é limitado a 333·D − D² (assim (Ain + D²)/D ≤ 333 m), como em Winchell e Jackson (2008), p. 107; opts.LmaxM muda o limite (0 desliga).
 * O QUE NÃO ESTÁ: deposição/transporte de sedimento célula a célula (a MUSLE é por evento; o sedimento chega ao exutório distribuído no tempo como a vazão de saída), reação química, decaimento, concentração de poluente na chuva ou nas
 * entradas (água limpa), interação sedimento-poluente, rede de galerias com qualidade (só a captação nas bocas é contabilizada). Valores típicos NÃO existem aqui: tudo vem do usuário, com fonte.
 * Teste: node tools/test-infquim.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var LRAMPA_MAX = 333;   /* m (1.000 pés), Winchell e Jackson 2008, p. 107 */
  var K_SI_PARA_US = 0.1317;   /* K americano = K SI / 0,1317 (t·h/(MJ·mm) -> t·acre·h/(100 acre·pé·tonf·pol)) */
  var LIM_SECO = 0.001 * 25.4;   /* 0,001 pol/h em mm/h (SWMM, vol. III p. 54 e 72) */
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ------------------------------------------------------------------ acúmulo e lavagem */
  function acumulo(tipo, p, tDias) {
    var t = Math.max(0, tDias);
    if (!(t < Infinity)) return p.Bmax;
    if (tipo === "exp") return p.Bmax * (1 - Math.exp(-p.KB * t));
    if (tipo === "sat") return p.Bmax * t / (p.KB + t);
    return Math.min(p.Bmax, p.KB * Math.pow(t, p.NB));
  }
  /* inversa (eq. 3-2): dias para atingir B; B >= Bmax -> Infinity (exp e sat); potência: o t em que KB·t^NB = B */
  function tempoDe(tipo, p, B) {
    if (!(B > 0)) return 0;
    if (tipo === "exp") return B >= p.Bmax ? Infinity : -Math.log(1 - B / p.Bmax) / p.KB;
    if (tipo === "sat") return B >= p.Bmax ? Infinity : p.KB * B / (p.Bmax - B);
    if (p.NB === 0) return 0;
    return Math.pow(B / p.KB, 1 / p.NB);
  }
  /* massa lavada num passo dtS com escoamento q (mm/h): integral exata de dB/dt = −C1·q^C2·B */
  function lavar(m, q, C1, C2, dtS) {
    if (!(m > 0) || !(q >= LIM_SECO)) return 0;
    return m * (1 - Math.exp(-C1 * Math.pow(q, C2) * dtS / 3600));
  }

  /* ------------------------------------------------------------------ MUSLE */
  function musle(Qm3, qpm3s, K, LS, C, P, a, b) {
    a = num(a, 11.8); b = num(b, 0.56);
    if (!(Qm3 > 0) || !(qpm3s > 0)) return 0;
    return a * Math.pow(Qm3 * qpm3s, b) * K * LS * C * P;
  }

  /* ------------------------------------------------------------------ LS pela superfície */
  /* g: { nx, nz, dx, zb, ativo }. devolve sen θ, |gx|, |gz| (declive central; lado de fora ou inativo: diferença de um lado) */
  function declividade(g) {
    var nx = g.nx, nz = g.nz, N = nx * nz, sen = new Float32Array(N), ax = new Float32Array(N), az = new Float32Array(N), i, j, c, d = g.dx;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; if (!g.ativo[c]) continue;
      var e = i < nx - 1 && g.ativo[c + 1], w = i > 0 && g.ativo[c - 1], s = j < nz - 1 && g.ativo[c + nx], n = j > 0 && g.ativo[c - nx], gx = 0, gz = 0;
      if (e && w) gx = (g.zb[c + 1] - g.zb[c - 1]) / (2 * d); else if (e) gx = (g.zb[c + 1] - g.zb[c]) / d; else if (w) gx = (g.zb[c] - g.zb[c - 1]) / d;
      if (s && n) gz = (g.zb[c + nx] - g.zb[c - nx]) / (2 * d); else if (s) gz = (g.zb[c + nx] - g.zb[c]) / d; else if (n) gz = (g.zb[c] - g.zb[c - nx]) / d;
      var gr = Math.sqrt(gx * gx + gz * gz); sen[c] = gr / Math.sqrt(1 + gr * gr); ax[c] = Math.abs(gx); az[c] = Math.abs(gz);
    }
    return { sen: sen, ax: ax, az: az };
  }
  /* área a montante na ENTRADA da célula (m², sem a própria célula), escoamento múltiplo (Quinn et al. 1991): do alto para o baixo, peso ∝ tan β · comprimento de contorno (0,5·dx; 0,354·dx na diagonal) */
  function areaMontante(g) {
    var nx = g.nx, nz = g.nz, N = nx * nz, A = g.dx * g.dx, Ain = new Float64Array(N), ord = [], c, k, i, j;
    for (c = 0; c < N; c++) if (g.ativo[c]) ord.push(c);
    ord.sort(function (p, q) { return g.zb[q] - g.zb[p]; });
    var DI = [-1, 1, 0, 0, -1, 1, -1, 1], DJ = [0, 0, -1, 1, -1, -1, 1, 1], DD = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2], LC = [0.5, 0.5, 0.5, 0.5, 0.354, 0.354, 0.354, 0.354];
    for (k = 0; k < ord.length; k++) {
      c = ord[k]; i = c % nx; j = (c - i) / nx; var tot = Ain[c] + A, w = [0, 0, 0, 0, 0, 0, 0, 0], sw = 0, s;
      for (s = 0; s < 8; s++) {
        var ni = i + DI[s], nj = j + DJ[s]; if (ni < 0 || nj < 0 || ni >= nx || nj >= nz) continue;
        var nc = nj * nx + ni; if (!g.ativo[nc]) continue;
        var dz = g.zb[c] - g.zb[nc]; if (dz > 0) { w[s] = dz / (DD[s] * g.dx) * LC[s] * g.dx; sw += w[s]; }
      }
      if (sw > 0) for (s = 0; s < 8; s++) if (w[s] > 0) Ain[(j + DJ[s]) * nx + (i + DI[s])] += tot * w[s] / sw;
    }
    return Ain;
  }
  /* m do RUSLE (Renard et al. 1997, tabela 6 de Hess 22, 2018): m = beta/(1+beta), beta = (sen θ/0,0896)/(3·sen^0,8 θ + 0,56) */
  function expoenteM(sen) { var b = (sen / 0.0896) / (3 * Math.pow(sen, 0.8) + 0.56); return b / (1 + b); }
  /* LS por célula. opts: { metodo: "desmet-govers" | "moore-burch", mMB, nMB } -> { ok, ls:Float32Array, metodo, avisos } */
  function fatorLS(g, opts) {
    opts = opts || {}; var LMAX = opts.LmaxM == null ? LRAMPA_MAX : num(opts.LmaxM, LRAMPA_MAX); var metodo = opts.metodo === "moore-burch" ? "moore-burch" : "desmet-govers", N = g.nx * g.nz, D = g.dx, D2 = D * D, ls = new Float32Array(N), c;
    var dc = declividade(g), Ain = areaMontante(g), mMB = num(opts.mMB, 0.4), nMB = num(opts.nMB, 1.3);
    for (c = 0; c < N; c++) {
      if (!g.ativo[c]) continue;
      var s = Math.max(dc.sen[c], 1e-6), AinC = Ain[c];
      if (LMAX > 0 && AinC > LMAX * D - D2) AinC = Math.max(0, LMAX * D - D2);   /* rampa limitada a 333 m (W&J 2008, p. 107) */
      if (metodo === "moore-burch") { var As = (AinC + D2) / D; ls[c] = (mMB + 1) * Math.pow(As / 22.13, mMB) * Math.pow(s / 0.0896, nMB); continue; }
      var m = expoenteM(s), gr = dc.ax[c] + dc.az[c], rr = Math.sqrt(dc.ax[c] * dc.ax[c] + dc.az[c] * dc.az[c]), xx = rr > 0 ? gr / rr : 1;
      var L = (Math.pow(AinC + D2, m + 1) - Math.pow(AinC, m + 1)) / (Math.pow(D, m + 2) * Math.pow(xx, m) * Math.pow(22.13, m));
      var S = (s / Math.sqrt(1 - s * s)) < 0.09 ? 10.8 * s + 0.03 : 16.8 * s - 0.50;
      ls[c] = L * S;
    }
    return { ok: true, ls: ls, metodo: metodo, ain: Ain, sen: dc.sen };
  }

  /* ------------------------------------------------------------------ validação */
  /* cfgQ: { poluentes:[{id, nome}], classes:[{nome, fonte, poluentes:{ID:{tipo,Bmax,KB,NB,C1,C2,fonte}|null}, musle:{K,C,P,fonte}}], lu:Uint8Array, diasSecos, sub:Uint8Array, subNomes:[], ls:Float32Array, musle:{a,b,SDR,ativo} } */
  function validar(cfgQ, g) {
    var m = [], P = arr(cfgQ && cfgQ.poluentes), CL = arr(cfgQ && cfgQ.classes);
    if (!P.length) m.push("Nenhum poluente escolhido.");
    if (!CL.length) m.push("Nenhum uso do solo definido.");
    if (!cfgQ || !cfgQ.lu || !g || cfgQ.lu.length !== g.nx * g.nz) m.push("Mapa de uso do solo ausente ou de tamanho diferente da grade.");
    if (!(num(cfgQ && cfgQ.diasSecos, -1) >= 0)) m.push("Falta o número de dias secos antes da chuva (acúmulo inicial).");
    CL.forEach(function (c) {
      P.forEach(function (p) {
        var q = c.poluentes ? c.poluentes[p.id] : undefined;
        if (q === null) return;   /* uso que NÃO gera este poluente, declarado */
        if (!q) { m.push("Uso '" + c.nome + "' / " + p.id + ": faltam os parâmetros de acúmulo e lavagem (informar com fonte)."); return; }
        if (["pot", "exp", "sat"].indexOf(q.tipo) < 0) m.push("Uso '" + c.nome + "' / " + p.id + ": escolha a forma do acúmulo.");
        if (!(num(q.Bmax, -1) >= 0)) m.push("Uso '" + c.nome + "' / " + p.id + ": falta Bmax.");
        if (!(num(q.KB, 0) > 0) && !(q.tipo === "pot" && num(q.KB, -1) >= 0)) m.push("Uso '" + c.nome + "' / " + p.id + ": falta KB.");
        if (q.tipo === "pot" && !(num(q.NB, -1) >= 0)) m.push("Uso '" + c.nome + "' / " + p.id + ": falta NB.");
        if (!(num(q.C1, -1) >= 0) || !(num(q.C2, -1) >= 0)) m.push("Uso '" + c.nome + "' / " + p.id + ": faltam C1 e C2 da lavagem.");
      });
      if (cfgQ && cfgQ.musle && cfgQ.musle.ativo) {
        var mu = c.musle;
        if (!mu || !(num(mu.K, -1) >= 0) || !(num(mu.C, -1) >= 0) || !(num(mu.P, -1) >= 0)) m.push("Uso '" + c.nome + "': faltam K, C e P da MUSLE (informar com fonte).");
      }
    });
    if (cfgQ && cfgQ.musle && cfgQ.musle.ativo && cfgQ.musle.unidadeK !== "us" && cfgQ.musle.unidadeK !== "si") m.push("Informe a unidade do K da MUSLE (americano ou SI): a constante 11,8 exige o K americano.");
    if (cfgQ && cfgQ.musle && cfgQ.musle.ativo && !(cfgQ.ls && g && cfgQ.ls.length === g.nx * g.nz)) m.push("LS da superfície não calculado.");
    return m;
  }

  /* ------------------------------------------------------------------ o acoplamento */
  function criar(cfgQ, g) {
    var pend = validar(cfgQ, g);
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend };
    var nx = g.nx, nz = g.nz, N = nx * nz, dx = g.dx, A = dx * dx, ha = A / 1e4, act = g.ativo, P = cfgQ.poluentes, np = P.length, CL = cfgQ.classes, lu = cfgQ.lu;
    var dias = num(cfgQ.diasSecos, 0), MU = cfgQ.musle && cfgQ.musle.ativo ? cfgQ.musle : null, sub = cfgQ.sub || new Uint8Array(N), ns = Math.max(1, arr(cfgQ.subNomes).length);
    var m = [], teq = [], modo = [], mini = [], lav = [], Mw = [], C0 = [], dMw = [], p, c, k;
    var tot = []; var prm = [];   /* prm[p][classe] = parâmetros ou null */
    for (p = 0; p < np; p++) {
      m.push(new Float64Array(N)); teq.push(new Float64Array(N)); modo.push(new Uint8Array(N)); mini.push(new Float32Array(N)); lav.push(new Float64Array(N)); Mw.push(new Float64Array(N)); C0.push(new Float64Array(N)); dMw.push(new Float64Array(N));
      tot.push({ M0: 0, adicionado: 0, lavado: 0, exportado: 0, sumidouros: 0 });
      prm.push(CL.map(function (cl) { var q = cl.poluentes[P[p].id]; return q ? { tipo: q.tipo, Bmax: Number(q.Bmax), KB: Number(q.KB), NB: num(q.NB, 1), C1: Number(q.C1), C2: Number(q.C2) } : null; }));
      for (c = 0; c < N; c++) if (act[c]) {
        var pr = prm[p][lu[c]]; if (!pr) continue;
        var B0 = acumulo(pr.tipo, pr, dias); m[p][c] = B0 * ha; teq[p][c] = dias; modo[p][c] = 2; mini[p][c] = B0; tot[p].M0 += B0 * ha;
      }
    }
    var avisos = [], nAt = 0; for (c = 0; c < N; c++) nAt += act[c];
    if (MU && num(MU.SDR, 1) !== 1) avisos.push("SDR diferente de 1: a MUSLE ja estima o sedimento ENTREGUE na saida da bacia; aplicar o SDR conta a perda duas vezes.");
    var passoOut = 60, prox = null, janela = { t: [], volOut: [], massa: [], genSub: [], vol0: 0 };
    var acc = { volOut: 0, massa: new Float64Array(np), gen: new Float64Array(ns) };
    var outv = new Float64Array(N), genTot = new Float64Array(ns), cumVol = 0, expMassa = new Float64Array(np);
    var sumiVol = [], sumiMassa = [];   /* por sumidouro: massa (kg) por poluente */
    var feito = false, tAnt = 0;

    function materializa(p2, c2, pr2) { var nv = acumulo(pr2.tipo, pr2, teq[p2][c2]) * ha; tot[p2].adicionado += nv - m[p2][c2]; m[p2][c2] = nv; }

    function aoPasso(sim, dt, ctx) {
      var t = sim.st.t, i, j, f, a, b, q, vol, dm, pp, hP = ctx.hPrev, ex = ctx.excP;
      if (prox === null) { passoOut = num(sim.cfg.passoSaidaS, 60); prox = passoOut; tAnt = 0; sumiVol = sim.sumidouros.map(function () { return 0; }); sumiMassa = sim.sumidouros.map(function () { return new Float64Array(np); }); }
      outv.fill(0);   /* volume que SAI de cada célula neste passo (m3): base do q da lavagem */
      /* 1) concentração da lâmina antes do passo */
      for (pp = 0; pp < np; pp++) { var Cp = C0[pp], Mp = Mw[pp], Dm = dMw[pp]; for (c = 0; c < N; c++) { Dm[c] = 0; var V = hP[c] * A; Cp[c] = act[c] && V > 1e-6 ? Mp[c] / V : 0; } }
      /* 2) o que anda com a água: faces em x e em z (contra-vento) */
      for (j = 0; j < nz; j++) for (i = 1; i < nx; i++) {
        f = j * (nx + 1) + i; q = ctx.qx[f]; if (q === 0) continue; a = j * nx + i - 1; b = a + 1; vol = Math.abs(q) * dx * dt;
        var dn = q > 0 ? a : b, rc = q > 0 ? b : a; outv[dn] += vol;
        for (pp = 0; pp < np; pp++) { dm = vol * C0[pp][dn]; dMw[pp][dn] -= dm; dMw[pp][rc] += dm; }
      }
      for (j = 1; j < nz; j++) for (i = 0; i < nx; i++) {
        f = j * nx + i; q = ctx.qz[f]; if (q === 0) continue; a = (j - 1) * nx + i; b = a + nx; vol = Math.abs(q) * dx * dt;
        var dn2 = q > 0 ? a : b, rc2 = q > 0 ? b : a; outv[dn2] += vol;
        for (pp = 0; pp < np; pp++) { dm = vol * C0[pp][dn2]; dMw[pp][dn2] -= dm; dMw[pp][rc2] += dm; }
      }
      /* bordas livres (exutório) e sumidouros */
      for (k = 0; k < ctx.bnd.length; k++) {
        c = ctx.bnd[k][0]; q = ctx.qb[k] * ctx.sc[c]; if (!(q > 0)) continue; vol = q * dx * dt; acc.volOut += vol; outv[c] += vol;
        for (pp = 0; pp < np; pp++) { dm = vol * C0[pp][c]; dMw[pp][c] -= dm; acc.massa[pp] += dm; tot[pp].exportado += dm; }
      }
      for (k = 0; k < ctx.sumi.length; k++) {
        c = ctx.sumi[k].c; q = ctx.qsm[k] * ctx.sc[c]; if (!(q > 0)) continue; vol = q * dx * dt; sumiVol[k] += vol; outv[c] += vol;
        for (pp = 0; pp < np; pp++) { dm = vol * C0[pp][c]; dMw[pp][c] -= dm; sumiMassa[k][pp] += dm; tot[pp].sumidouros += dm; }
      }
      for (pp = 0; pp < np; pp++) { var M2 = Mw[pp], D2 = dMw[pp]; for (c = 0; c < N; c++) { var nv = M2[c] + D2[c]; M2[c] = nv > 0 ? nv : 0; } }
      /* 3) acúmulo (seco) e lavagem (molhado) por célula */
      var dDias = dt / 86400;
      for (c = 0; c < N; c++) {
        if (!act[c]) continue;
        var qmm = outv[c] / (A * dt) * 3.6e6, qexc = ex[c] / dt * 3.6e6;   /* mm/h: vazao que sai da celula / area, e chuva excedente */
        if (ex[c] > 0) { var gi = sub[c]; acc.gen[gi] += ex[c] * A; genTot[gi] += ex[c] * A; }
        for (pp = 0; pp < np; pp++) {
          var pr = prm[pp][lu[c]]; if (!pr) continue;
          if (qmm < LIM_SECO) {
            if (qexc < LIM_SECO) {   /* seca de verdade: nao sai agua e nao ha chuva excedente */
              if (modo[pp][c] === 0) { var B = m[pp][c] / ha, te = tempoDe(pr.tipo, pr, B); teq[pp][c] = te; }
              teq[pp][c] += dDias; modo[pp][c] = 1;
            }
          } else {
            if (modo[pp][c] === 1) materializa(pp, c, pr);
            var w = lavar(m[pp][c], qmm, pr.C1, pr.C2, dt);
            if (w > 0) { m[pp][c] -= w; lav[pp][c] += w; Mw[pp][c] += w; tot[pp].lavado += w; }
            modo[pp][c] = 0;
          }
        }
      }
      /* 4) janela de saída */
      if (t >= prox - 1e-9) {
        janela.t.push(t); janela.volOut.push(acc.volOut); janela.massa.push(Array.prototype.slice.call(acc.massa)); janela.genSub.push(Array.prototype.slice.call(acc.gen));
        acc.volOut = 0; for (pp = 0; pp < np; pp++) acc.massa[pp] = 0; for (k = 0; k < ns; k++) acc.gen[k] = 0; prox += passoOut;
      }
    }

    /* ao fim: materializa o acúmulo, fecha as janelas, MUSLE, mapas, balanço, primeira chuva */
    function finalizar(sim) {
      var t = sim.st.t, pp, c2, k2, w;
      if (prox !== null && (!janela.t.length || janela.t[janela.t.length - 1] < t - 1e-9)) {   /* janela parcial final */
        janela.t.push(t); janela.volOut.push(acc.volOut); janela.massa.push(Array.prototype.slice.call(acc.massa)); janela.genSub.push(Array.prototype.slice.call(acc.gen));
      }
      for (pp = 0; pp < np; pp++) for (c2 = 0; c2 < N; c2++) if (act[c2] && modo[pp][c2] === 1) { materializa(pp, c2, prm[pp][lu[c2]]); modo[pp][c2] = 0; }
      var nj = janela.t.length, dts = [], tprev = 0;
      for (k2 = 0; k2 < nj; k2++) { dts.push(Math.max(1e-9, janela.t[k2] - tprev)); tprev = janela.t[k2]; }
      var serie = { t: janela.t.slice(), Q: [], carga: [], conc: [] };
      for (k2 = 0; k2 < nj; k2++) serie.Q.push(janela.volOut[k2] / dts[k2]);
      for (pp = 0; pp < np; pp++) {
        var cg = [], cc = []; for (k2 = 0; k2 < nj; k2++) { var ms = janela.massa[k2][pp]; cg.push(ms / dts[k2]); cc.push(janela.volOut[k2] > 1e-12 ? ms / janela.volOut[k2] * 1000 : 0); }   /* kg/s ; kg/m³ -> mg/L */
        serie.carga.push(cg); serie.conc.push(cc);
      }
      var tots = [], ff = [], mapas = { acumuloInicial: [], acumuloFinal: [], lavado: [] };
      for (pp = 0; pp < np; pp++) {
        var rest = 0, naAgua = 0, ini = new Float32Array(N), fim = new Float32Array(N), lv = new Float32Array(N);
        for (c2 = 0; c2 < N; c2++) { if (!act[c2]) continue; rest += m[pp][c2]; naAgua += Mw[pp][c2]; ini[c2] = mini[pp][c2]; fim[c2] = m[pp][c2] / ha; lv[c2] = lav[pp][c2] / ha; }
        var T = tot[pp], bal = T.M0 + T.adicionado - rest - T.lavado, bal2 = T.lavado - T.exportado - T.sumidouros - naAgua, ref = Math.max(T.M0 + T.adicionado, 1e-30);
        tots.push({ id: P[pp].id, nome: P[pp].nome, M0: T.M0, adicionado: T.adicionado, lavado: T.lavado, exportado: T.exportado, sumidouros: T.sumidouros, naAgua: naAgua, restante: rest, erroAcumulo: Math.abs(bal) / ref, erroTransporte: Math.abs(bal2) / Math.max(T.lavado, 1e-30) });
        mapas.acumuloInicial.push(ini); mapas.acumuloFinal.push(fim); mapas.lavado.push(lv);
        /* primeira chuva: parcela da carga exportada pelos primeiros 30 % do volume que saiu (e a curva M(V)) */
        var cv = 0, cm = 0, Vt = 0, Mt = 0, curva = [[0, 0]]; for (k2 = 0; k2 < nj; k2++) { Vt += janela.volOut[k2]; Mt += janela.massa[k2][pp]; }
        for (k2 = 0; k2 < nj; k2++) { cv += janela.volOut[k2]; cm += janela.massa[k2][pp]; if (Vt > 0 && Mt > 0) curva.push([cv / Vt, cm / Mt]); }
        var ff30 = null; if (curva.length > 1) { var u; for (u = 1; u < curva.length; u++) if (curva[u][0] >= 0.3) { var a0 = curva[u - 1], b0 = curva[u]; ff30 = a0[1] + (b0[1] - a0[1]) * (0.3 - a0[0]) / Math.max(1e-12, b0[0] - a0[0]); break; } }
        ff.push({ id: P[pp].id, ff30: ff30, curva: curva });
      }
      var sed = null;
      if (MU) {
        var SDR = num(MU.SDR, 1), Kf = MU.unidadeK === "si" ? 1 / K_SI_PARA_US : 1, a = num(MU.a, 11.8), b = num(MU.b, 0.56), subs = [], erosao = new Float32Array(N), sedTotal = 0, ks;
        var wk = new Float64Array(N), wsum = new Float64Array(ns), asum = new Float64Array(ns);
        for (c2 = 0; c2 < N; c2++) { if (!act[c2]) continue; var mu = CL[lu[c2]].musle; wk[c2] = Number(mu.K) * Kf * cfgQ.ls[c2] * Number(mu.C) * Number(mu.P); wsum[sub[c2]] += wk[c2] * A; asum[sub[c2]] += A; }
        for (ks = 0; ks < ns; ks++) {
          var qp = 0, vol = 0, qpGer = 0, qpSai = 0, qpModo = "gerado"; for (k2 = 0; k2 < nj; k2++) { var gq = janela.genSub[k2][ks] / dts[k2]; if (gq > qpGer) qpGer = gq; var sq = janela.volOut[k2] / dts[k2]; if (sq > qpSai) qpSai = sq; }
          qp = qpGer; if (ns === 1 && qpSai > 0) { qp = qpSai; qpModo = "saida"; }   /* area inteira: o pico na SAIDA (amortecido pela rota) */
          vol = genTot[ks]; var fator = asum[ks] > 0 ? wsum[ks] / asum[ks] : 0, sd = musle(vol, qp, 1, 1, 1, 1, a, b) * fator * SDR;
          subs.push({ nome: arr(cfgQ.subNomes)[ks] || ("Sub-bacia " + (ks + 1)), areaHa: asum[ks] / 1e4, Q: vol, qp: qp, qpModo: qpModo, qpGerado: qpGer, KLSCP: fator, sed: sd });
          sedTotal += sd;
          if (wsum[ks] > 0) for (c2 = 0; c2 < N; c2++) if (act[c2] && sub[c2] === ks) erosao[c2] = sd * (wk[c2] * A / wsum[ks]) / ha;   /* t/ha */
        }
        /* sedimentograma: o total chega ao exutório distribuído como a vazão de saída (limitação declarada) */
        var Vout = 0; for (k2 = 0; k2 < nj; k2++) Vout += janela.volOut[k2];
        var sg = { t: janela.t.slice(), tph: [], conc: [] };
        for (k2 = 0; k2 < nj; k2++) { var tm = Vout > 0 ? sedTotal * janela.volOut[k2] / Vout : 0; sg.tph.push(tm / (dts[k2] / 3600)); sg.conc.push(janela.volOut[k2] > 1e-12 ? tm * 1e6 / janela.volOut[k2] : 0); }   /* t -> g (1e6 g/t); g/m³ = mg/L */
        sed = { subbacias: subs, total: sedTotal, sedimentograma: sg, erosao: erosao, ls: cfgQ.ls, SDR: SDR, unidadeK: MU.unidadeK, Kfator: Kf, LmaxM: LRAMPA_MAX, a: a, b: b, entregueNoExutorio: Vout > 0, avisoSemSaida: Vout > 0 ? "" : "Nenhuma água saiu pelas bordas livres: o sedimento não é entregue a nenhum exutório (fica na superfície)." };
      }
      var sums = sim.sumidouros.map(function (s, ix) { return { id: s.id == null ? "sumidouro " + (ix + 1) : s.id, vol: sumiVol[ix] || 0, massa: (sumiMassa[ix] ? Array.prototype.slice.call(sumiMassa[ix]) : []).map(function (x) { return x; }) }; });
      feito = true;
      return { ok: true, poluentes: P.map(function (x) { return { id: x.id, nome: x.nome }; }), serie: serie, totais: tots, primeiraChuva: ff, mapas: mapas, sedimento: sed, sumidouros: sums, volumeSaida: janela.volOut.reduce(function (s2, v) { return s2 + v; }, 0), avisos: avisos, nAtivas: nAt };
    }
    return { ok: true, aoPasso: aoPasso, finalizar: finalizar };
  }

  var API = { LIM_SECO: LIM_SECO, LRAMPA_MAX: LRAMPA_MAX, K_SI_PARA_US: K_SI_PARA_US, expoenteM: expoenteM, acumulo: acumulo, tempoDe: tempoDe, lavar: lavar, musle: musle, declividade: declividade, areaMontante: areaMontante, fatorLS: fatorLS, validar: validar, criar: criar };
  global.InfQuim = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
