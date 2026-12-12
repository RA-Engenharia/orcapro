/* =====================================================================
 * infagua.js — ÁGUA CORRENDO NA SUPERFÍCIE (INF-H1, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testável e usável num Web Worker.
 *
 * O QUE FAZ: chove (IDF informada, hietograma de blocos alternados, ou chuva constante) sobre uma grade regular amostrada da superfície do terreno;
 * parte da chuva se infiltra (SCS-CN ou Horton, por material); o resto escoa em 2D por ÁGUAS RASAS — esquema INERCIAL LOCAL (Bates, P.D., Horritt, M.S. e
 * Fewtrell, T.J., 2010, "A simple inertial formulation of the shallow water equations for efficient two-dimensional flood inundation modelling", Journal of
 * Hydrology 387(1-2), 33-45, doi:10.1016/j.jhydrol.2010.03.027; a ponderação theta de q segue de Almeida, G.A.M., Bates, P., Freer, J.E. e Souvignet, M., 2012,
 * "Improving the stability of a simple formulation of the shallow water equations for 2-D flood modeling", Water Resources Research 48(5), W05528,
 * doi:10.1029/2011WR011570. Título, volume, número e páginas conferidos no registro do DOI (Crossref) em 04/12/2026; o número W05528 veio do registro do
 * repositório da Univ. de Southampton. Os valores theta = 0,9 e limite de Froude 1 são ESCOLHA do programa, não lidos do artigo):
 *
 *   q_face(t+dt) = [ theta·q(t) + (1-theta)/2·(q_vizinho_esq + q_vizinho_dir) - g·h_f·dt·(eta_b - eta_a)/dx ] / [ 1 + g·dt·n²·|q(t)| / h_f^(7/3) ]
 *     h_f = max(eta_a, eta_b) - max(z_a, z_b)   (profundidade na face; eta = cota do fundo + lâmina)     q em m²/s por metro de face
 *   dt = alfa·dx / sqrt(g·h_max)   (condição de Courant; alfa = 0,7 por padrão)
 *   molhamento/secagem: face com h_f <= hmin não transporta; um limitador impede a célula de entregar mais água do que tem (a massa FECHA).
 *
 * UNIDADES: metros e segundos; chuva em mm/h na entrada e m/s por dentro. O eixo vertical do modelo é y; a planta é (x, z). Aqui `zb` é a COTA DO FUNDO.
 * CONTORNOS por lado (x-, x+, z-, z+): "parede" ou "livre" (profundidade normal de Manning com a declividade do fundo; mínimo declivSaida).
 * SUMIDOUROS: célula que perde min(qmax, o que há) — a boca de lobo simplificada, pronta para a INF-6 ligar à rede depois.
 *
 * O QUE NÃO ESTÁ: infiltração com redistribuição no solo, evaporação, interceptação, bueiro/ponte, rede (INF-H2), sedimento (INF-H3). Veja o memorial.
 * Teste: node tools/test-infagua.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var G = 9.81;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(v); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }

  /* ------------------------------------------------------------------ chuva */
  /* IDF: i (mm/h) = K·Tr^a / (t + b)^c, t em minutos. Parâmetros SEMPRE informados pelo usuário com a fonte (equação publicada para a cidade). */
  function intensidadeIDF(idf, Tr, tMin) {
    var K = num(idf && idf.K, NaN), a = num(idf && idf.a, NaN), b = num(idf && idf.b, NaN), c = num(idf && idf.c, NaN);
    if (!fin(K) || !fin(a) || !fin(b) || !fin(c) || !(Tr > 0) || !(tMin + b > 0)) return NaN;
    return K * Math.pow(Tr, a) / Math.pow(tMin + b, c);
  }
  /* blocos alternados: o maior bloco no centro (posicao 0..1, padrao 0,5), os seguintes alternando direita/esquerda. Devolve mm/h por bloco. */
  function hietogramaBlocos(idf, Tr, duracaoMin, passoMin, posicao) {
    if (!(duracaoMin > 0) || !(passoMin > 0)) return { ok: false, motivo: "Duração e passo precisam ser positivos." };
    var n = Math.max(1, Math.round(duracaoMin / passoMin)), P = [0], k, inc = [];
    if (Math.abs(n * passoMin - duracaoMin) > 1e-6) return { ok: false, motivo: "A duração (" + duracaoMin + " min) não é múltipla do passo da chuva (" + passoMin + " min): ajuste um dos dois, senão a chuva simulada teria " + (n * passoMin) + " min e não " + duracaoMin + " min." };
    for (k = 1; k <= n; k++) { var i = intensidadeIDF(idf, Tr, k * passoMin); if (!fin(i)) return { ok: false, motivo: "Parâmetros da IDF (K, a, b, c) incompletos ou inválidos." }; P.push(i * (k * passoMin) / 60); }
    for (k = 1; k <= n; k++) inc.push(P[k] - P[k - 1]);   /* mm por bloco, decrescente */
    var pos = Math.min(0.999, Math.max(0, num(posicao, 0.5))), centro = Math.min(n - 1, Math.floor(pos * n)), out = new Array(n), esq = centro - 1, dir = centro + 1, alt = true;
    out[centro] = inc[0];
    for (k = 1; k < n; k++) {
      if ((alt && dir < n) || esq < 0) { out[dir++] = inc[k]; } else { out[esq--] = inc[k]; }
      alt = !alt;
    }
    var mmh = out.map(function (mm) { return mm * 60 / passoMin; });
    return { ok: true, passoS: passoMin * 60, mmh: mmh, totalMm: P[n], picoMmh: mmh.reduce(function (m, v) { return Math.max(m, v); }, 0) };
  }
  function chuvaConstante(mmh, duracaoMin) { return { ok: true, passoS: duracaoMin * 60, mmh: [mmh], totalMm: mmh * duracaoMin / 60, picoMmh: mmh }; }

  /* ------------------------------------------------------------------ materiais
   * Rótulos conhecidos para o usuário. O motor NÃO traz n nem CN: quem monta a configuração informa. Os PADRÕES com fonte (n da tab. 3-1 p. 3-3, CN das
   * tabs. 2-2a p. 2-5 e 2-2c p. 2-7 do TR-55, USDA-NRCS, 2ª ed., jun/1986, lidos do original) ficam em js/infaguatabelas.js e a tela os oferece editáveis. */
  var MATERIAIS_ROTULO = [["natural", "Terreno natural"], ["grama", "Grama"], ["solo", "Solo exposto"], ["asfalto", "Asfalto"], ["concreto", "Concreto"], ["plataforma", "Plataforma"], ["talude", "Talude"]];

  function scsS(cn) { return 25400 / cn - 254; }   /* mm (SCS, SI) */
  function scsQ(Pmm, cn, lambda) {   /* escoamento acumulado (mm) para precipitação acumulada Pmm */
    var S = scsS(cn), Ia = lambda * S;
    if (Pmm <= Ia) return 0;
    return (Pmm - Ia) * (Pmm - Ia) / (Pmm - Ia + S);
  }

  /* ------------------------------------------------------------------ grade a partir de uma função de cota */
  /* cotaFn(x,z) -> cota ou null (fora da superfície); matFn(x,z) -> índice do material (0-based). caixa [x0,z0,x1,z1]. */
  function montarGrade(cotaFn, matFn, caixa, dx, opts) {
    opts = opts || {};
    var maxCel = num(opts.maxCelulas, 400000), avisos = [], bx = caixa[2] - caixa[0], bz = caixa[3] - caixa[1];
    if (!(bx > 0) || !(bz > 0) || !(dx > 0)) return { ok: false, motivo: "Caixa ou resolução inválida." };
    var nx = Math.ceil(bx / dx), nz = Math.ceil(bz / dx), d0 = dx;
    if (nx * nz > maxCel) { dx = Math.sqrt(bx * bz / maxCel); nx = Math.ceil(bx / dx); nz = Math.ceil(bz / dx); avisos.push("Resolução pedida (" + d0 + " m) daria " + Math.round(bx / d0) * Math.round(bz / d0) + " células; usei " + (Math.round(dx * 100) / 100) + " m (limite de " + maxCel + " células)."); }
    var zb = new Float64Array(nx * nz), ativo = new Uint8Array(nx * nz), mat = new Uint8Array(nx * nz), i, j, nAt = 0;
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      var x = caixa[0] + (i + 0.5) * dx, z = caixa[1] + (j + 0.5) * dx, y = cotaFn(x, z), c = j * nx + i;
      if (y == null || !fin(y)) continue;
      zb[c] = y; ativo[c] = 1; nAt++; mat[c] = matFn ? (matFn(x, z) | 0) : 0;
    }
    if (!nAt) return { ok: false, motivo: "Nenhuma célula caiu sobre a superfície." };
    return { ok: true, x0: caixa[0], z0: caixa[1], dx: dx, nx: nx, nz: nz, zb: zb, ativo: ativo, mat: mat, nAtivas: nAt, avisos: avisos };
  }

  /* ------------------------------------------------------------------ o simulador */
  function validar(cfg) {
    var m = [];
    if (!cfg || !cfg.nx || !cfg.nz || !(cfg.dx > 0)) m.push("Grade ausente.");
    if (!cfg || !cfg.chuva || !cfg.chuva.mmh || !cfg.chuva.mmh.length || !(cfg.chuva.passoS > 0)) m.push("Chuva ausente.");
    arr(cfg && cfg.materiais).forEach(function (mt, k) {
      var rot = mt.nome || ("material " + (k + 1));
      if (!(num(mt.n, 0) > 0)) m.push("Falta o n de Manning de '" + rot + "' (informar com fonte).");
      if (mt.metodo === "scs" && !(num(mt.cn, 0) > 0 && mt.cn <= 100)) m.push("Falta o CN de '" + rot + "' (informar com fonte).");
      if (mt.metodo === "horton" && !(num(mt.f0, -1) >= 0 && num(mt.fc, -1) >= 0 && num(mt.k, 0) > 0)) m.push("Faltam f0, fc e k (Horton) de '" + rot + "' (informar com fonte).");
    });
    if (!arr(cfg && cfg.materiais).length) m.push("Nenhum material definido.");
    return m;
  }

  function criar(cfg) {
    var pend = validar(cfg);
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend };
    var nx = cfg.nx, nz = cfg.nz, N = nx * nz, dx = cfg.dx, A = dx * dx;
    var zb = cfg.zb, act = cfg.ativo, mat = cfg.mat || new Uint8Array(N), MT = cfg.materiais;
    var alfa = num(cfg.alfa, 0.7), theta = num(cfg.theta, 0.9), hmin = num(cfg.hmin, 0.001), dtMax = num(cfg.dtMax, 10), frMax = num(cfg.frMax, 1), declMin = num(cfg.declivSaida, 0.001);
    var tFim = num(cfg.tFim, 3600), passoSaida = num(cfg.passoSaidaS, 60), passoVis = num(cfg.passoVisS, 0);
    var bordas = cfg.bordas || {};
    var h = new Float64Array(N), eta = new Float64Array(N), nC = new Float64Array(N), qx = new Float64Array((nx + 1) * nz), qz = new Float64Array(nx * (nz + 1));
    var limX = new Uint8Array(qx.length), limZ = new Uint8Array(qz.length), rapMax = new Uint8Array(N), rapN = new Uint32Array(N), molN = new Uint32Array(N), hfx = new Float32Array(qx.length), hfz = new Float32Array(qz.length), VX = 0, VZ = 0, qxN = new Float64Array(qx.length), qzN = new Float64Array(qz.length), outSum = new Float64Array(N), div = new Float64Array(N), sc = new Float64Array(N);
    var hmax = new Float32Array(N), vmax = new Float32Array(N), rmax = new Float32Array(N), cmax = new Uint8Array(N), i, j, c;
    /* classes de perigo (opcional): cfg.classesRisco = [[dv_max, d_max, v_max] ordenadas de H1 a H5]; célula que não cabe em nenhuma é H6 (= length+1). cmax guarda a PIOR classe de cada célula ao longo do tempo. */
    var gancho = typeof cfg.aoPasso === "function", hPrev = gancho ? new Float64Array(N) : null, excP = gancho ? new Float32Array(N) : null;   /* INF-H3: só existem com o gancho */
    var CR = arr(cfg.classesRisco);
    function classeDe(d, v) { var dv = d * v, k; for (k = 0; k < CR.length; k++) if (dv <= CR[k][0] && d <= CR[k][1] && v <= CR[k][2]) return k + 1; return CR.length + 1; }
    for (c = 0; c < N; c++) { nC[c] = act[c] ? MT[mat[c]].n : 0.03; eta[c] = zb[c]; }
    /* faces de contorno: célula ativa cujo vizinho não existe ou é inativo */
    var bnd = [];   /* [célula, lado 0..3 (x-, x+, z-, z+), S, eh_saida_livre] */
    function ativoEm(ii, jj) { return ii >= 0 && ii < nx && jj >= 0 && jj < nz && act[jj * nx + ii] === 1; }
    var nomes = ["x-", "x+", "z-", "z+"], DI = [-1, 1, 0, 0], DJ = [0, 0, -1, 1];
    /* EXTERIOR: célula inativa ligada (4 vizinhos) à borda da caixa da grade, ou o que está fora da caixa. Célula inativa que não encosta na borda é FURO INTERNO (parede):
       a água não sai por ali, mesmo com a borda "livre". */
    var ext = new Uint8Array(N), fila = [];
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) if (!act[j * nx + i] && (i === 0 || j === 0 || i === nx - 1 || j === nz - 1)) { ext[j * nx + i] = 1; fila.push(j * nx + i); }
    while (fila.length) { c = fila.pop(); var ci = c % nx, cj = (c - ci) / nx; for (var s0 = 0; s0 < 4; s0++) { var ni = ci + DI[s0], nj = cj + DJ[s0]; if (ni >= 0 && ni < nx && nj >= 0 && nj < nz && !act[nj * nx + ni] && !ext[nj * nx + ni]) { ext[nj * nx + ni] = 1; fila.push(nj * nx + ni); } } }
    function exterior(ii, jj) { return ii < 0 || ii >= nx || jj < 0 || jj >= nz || ext[jj * nx + ii] === 1; }
    for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
      c = j * nx + i; if (!act[c]) continue;
      for (var s = 0; s < 4; s++) if (!ativoEm(i + DI[s], j + DJ[s]) && exterior(i + DI[s], j + DJ[s])) {
        var livre = bordas[nomes[s]] === "livre", S = declMin;
        if (livre && ativoEm(i - DI[s], j - DJ[s])) S = Math.max(declMin, (zb[(j - DJ[s]) * nx + (i - DI[s])] - zb[c]) / dx);
        if (livre) bnd.push([c, s, S]);
      }
    }
    /* ENTRADAS: vazão por metro de face (m²/s) pelo lado x- (ex.: canal alimentado a montante); entra na conta de massa */
    var entr = [];
    arr(cfg.entradas).forEach(function (en) {
      var q0 = num(en.q, 0);
      if (en.lado === "x-") for (j = 0; j < nz; j++) { if (act[j * nx]) entr.push([j * nx, q0]); }
      else if (en.lado === "x+") for (j = 0; j < nz; j++) { if (act[j * nx + nx - 1]) entr.push([j * nx + nx - 1, q0]); }
      else if (en.lado === "z-") for (i = 0; i < nx; i++) { if (act[i]) entr.push([i, q0]); }
      else if (en.lado === "z+") for (i = 0; i < nx; i++) { if (act[(nz - 1) * nx + i]) entr.push([(nz - 1) * nx + i, q0]); }
    });
    /* sumidouros */
    var sumi = [];
    arr(cfg.sumidouros).forEach(function (sm) {
      var ii = Math.floor((sm.x - cfg.x0) / dx), jj = Math.floor((sm.z - cfg.z0) / dx);
      if (ativoEm(ii, jj)) sumi.push({ c: jj * nx + ii, qmax: Math.max(0, num(sm.qmax, 0)), vol: 0, id: sm.id, qfn: typeof sm.qfn === "function" ? sm.qfn : null });   /* INF-6: qfn(h, t) opcional (m3/s) - captacao que depende da lamina e da rede; sem ele vale qmax */
    });
    var contMat = [], k;
    for (k = 0; k < MT.length; k++) contMat.push(0);
    for (c = 0; c < N; c++) if (act[c]) contMat[mat[c]]++;
    var nAt = 0; for (c = 0; c < N; c++) nAt += act[c];
    var chuva = cfg.chuva, tChuva = chuva.mmh.length * chuva.passoS;
    var st = { t: 0, passos: 0, Pmm: 0, Ventrada: 0, Vchuva: 0, Vinf: 0, Vsaida: 0, Vsumi: 0, hmaxPasso: 0, tHorton: 0,
               acSaida: 0, tUltSaida: 0, hidro: [[0, 0, 0]], proxSaida: passoSaida, proxVis: passoVis > 0 ? passoVis : Infinity, ultSaida: 0 };
    var sim = { ok: true, cfg: cfg, st: st, h: h, zb: zb, qx: qx, qz: qz, hmax: hmax, vmax: vmax, rmax: rmax, cmax: cmax, nAtivas: nAt, area: nAt * A, tFim: tFim, fim: false,
                avisos: (cfg.avisos || []).slice(), sumidouros: sumi, hidrograma: st.hidro };

    /* velocidade da célula = média das velocidades NAS FACES molhadas (q / profundidade da face); dividir pela lâmina da célula inflava a velocidade
       em célula quase seca ao lado de uma face molhada (visto na e2e: 3,9 m/s com 0,15 m de lâmina) */
    function celVel(i, j) {
      var fW = j * (nx + 1) + i, fE = fW + 1, fN = j * nx + i, fS = fN + nx, sx = 0, nxx = 0, sz = 0, nzz = 0;
      if (hfx[fW] > hmin) { sx += qx[fW] / hfx[fW]; nxx++; } if (hfx[fE] > hmin) { sx += qx[fE] / hfx[fE]; nxx++; }
      if (hfz[fN] > hmin) { sz += qz[fN] / hfz[fN]; nzz++; } if (hfz[fS] > hmin) { sz += qz[fS] / hfz[fS]; nzz++; }
      VX = nxx ? sx / nxx : 0; VZ = nzz ? sz / nzz : 0;
    }
    /* ESCOAMENTO RÁPIDO (Fr > 1): o limitador q <= frMax·h·sqrt(g·h) prende a lâmina na profundidade crítica e a velocidade sai baixa demais. Na célula em que ele atuou
       numa das faces, a lâmina e a velocidade DE EXIBIÇÃO (mapa, máximos, d·v e classes H1-H6) vêm da normal de Manning com a vazão por metro das faces e a declividade da
       superfície da água: h = (|q|·n/sqrt(S))^0,6 e v = |q|/h. A água do motor (e a conservação de massa) não muda. HD = lâmina de exibição, RAP = 1 se corrigida. */
    var HD = 0, RAP = 0;
    function celExib(i, j) {
      celVel(i, j); var c0 = j * nx + i; HD = h[c0]; RAP = 0;
      var fW = j * (nx + 1) + i, fE = fW + 1, fN = j * nx + i, fS = fN + nx;
      if (!(limX[fW] || limX[fE] || limZ[fN] || limZ[fS])) return;
      var qa = 0, na = 0, qb2 = 0, nb = 0;
      if (hfx[fW] > hmin) { qa += qx[fW]; na++; } if (hfx[fE] > hmin) { qa += qx[fE]; na++; }
      if (hfz[fN] > hmin) { qb2 += qz[fN]; nb++; } if (hfz[fS] > hmin) { qb2 += qz[fS]; nb++; }
      var qxm = na ? qa / na : 0, qzm = nb ? qb2 / nb : 0, qm = Math.sqrt(qxm * qxm + qzm * qzm); if (!(qm > 0)) return;
      var e0 = zb[c0] + h[c0], eW = i > 0 && act[c0 - 1] ? zb[c0 - 1] + h[c0 - 1] : e0, eE = i < nx - 1 && act[c0 + 1] ? zb[c0 + 1] + h[c0 + 1] : e0, eN = j > 0 && act[c0 - nx] ? zb[c0 - nx] + h[c0 - nx] : e0, eS = j < nz - 1 && act[c0 + nx] ? zb[c0 + nx] + h[c0 + nx] : e0;
      var gx = (eE - eW) / (((i < nx - 1 && act[c0 + 1]) ? 1 : 0) + ((i > 0 && act[c0 - 1]) ? 1 : 0) || 1) / dx, gz = (eS - eN) / (((j < nz - 1 && act[c0 + nx]) ? 1 : 0) + ((j > 0 && act[c0 - nx]) ? 1 : 0) || 1) / dx;
      var S = Math.max(declMin, Math.sqrt(gx * gx + gz * gz)), hn = Math.pow(qm * nC[c0] / Math.sqrt(S), 0.6);
      if (!(hn > 0)) return;
      HD = hn; VX = qxm / hn; VZ = qzm / hn; RAP = 1;
    }
    function mmhEm(t) { var b = Math.floor(t / chuva.passoS); return b >= 0 && b < chuva.mmh.length ? chuva.mmh[b] : 0; }

    /* um passo de tempo */
    function passo() {
      var t = st.t, hm = Math.max(st.hmaxPasso, 0.005), dt = Math.min(dtMax, alfa * dx / Math.sqrt(G * hm));
      var proxBloco = (Math.floor(t / chuva.passoS + 1e-9) + 1) * chuva.passoS;
      if (t < tChuva && proxBloco - t < dt) dt = proxBloco - t;
      if (st.proxSaida - t < dt) dt = st.proxSaida - t;
      if (st.proxVis - t < dt) dt = st.proxVis - t;
      if (tFim - t < dt) dt = tFim - t;
      if (dt < 1e-6) dt = 1e-6;
      var th1 = (1 - theta) / 2, q, hf, ea, eb, za, zb2, num_, den, a, b, f;
      for (c = 0; c < N; c++) eta[c] = zb[c] + h[c];
      /* faces em x */
      for (j = 0; j < nz; j++) for (i = 1; i < nx; i++) {
        f = j * (nx + 1) + i; a = j * nx + i - 1; b = a + 1;
        limX[f] = 0;
        if (!act[a] || !act[b]) { qxN[f] = 0; hfx[f] = 0; continue; }
        ea = eta[a]; eb = eta[b]; hf = Math.max(ea, eb) - Math.max(zb[a], zb[b]);
        if (hf <= hmin) { qxN[f] = 0; hfx[f] = 0; continue; }
        hfx[f] = hf;
        var ql = (i > 1 && act[a - 1]) ? qx[f - 1] : qx[f], qr = (i < nx - 1 && act[b + 1]) ? qx[f + 1] : qx[f], nf = 0.5 * (nC[a] + nC[b]);
        num_ = theta * qx[f] + th1 * (ql + qr) - G * hf * dt * (eb - ea) / dx;
        den = 1 + G * dt * nf * nf * Math.abs(qx[f]) / Math.pow(hf, 7 / 3);
        q = num_ / den; var qL = frMax * hf * Math.sqrt(G * hf); if (q > qL) { q = qL; limX[f] = 1; } else if (q < -qL) { q = -qL; limX[f] = 1; }
        qxN[f] = q;
      }
      /* faces em z */
      for (j = 1; j < nz; j++) for (i = 0; i < nx; i++) {
        f = j * nx + i; a = (j - 1) * nx + i; b = a + nx;
        limZ[f] = 0;
        if (!act[a] || !act[b]) { qzN[f] = 0; hfz[f] = 0; continue; }
        ea = eta[a]; eb = eta[b]; hf = Math.max(ea, eb) - Math.max(zb[a], zb[b]);
        if (hf <= hmin) { qzN[f] = 0; hfz[f] = 0; continue; }
        hfz[f] = hf;
        var ql2 = (j > 1 && act[a - nx]) ? qz[f - nx] : qz[f], qr2 = (j < nz - 1 && act[b + nx]) ? qz[f + nx] : qz[f], nf2 = 0.5 * (nC[a] + nC[b]);
        num_ = theta * qz[f] + th1 * (ql2 + qr2) - G * hf * dt * (eb - ea) / dx;
        den = 1 + G * dt * nf2 * nf2 * Math.abs(qz[f]) / Math.pow(hf, 7 / 3);
        q = num_ / den; var qL2 = frMax * hf * Math.sqrt(G * hf); if (q > qL2) { q = qL2; limZ[f] = 1; } else if (q < -qL2) { q = -qL2; limZ[f] = 1; }
        qzN[f] = q;
      }
      /* saída por célula (para o limitador): o que sai pelas faces, pelos contornos livres e pelos sumidouros */
      for (c = 0; c < N; c++) outSum[c] = 0;
      for (j = 0; j < nz; j++) for (i = 1; i < nx; i++) { f = j * (nx + 1) + i; q = qxN[f]; if (q > 0) outSum[j * nx + i - 1] += q; else if (q < 0) outSum[j * nx + i] -= q; }
      for (j = 1; j < nz; j++) for (i = 0; i < nx; i++) { f = j * nx + i; q = qzN[f]; if (q > 0) outSum[(j - 1) * nx + i] += q; else if (q < 0) outSum[j * nx + i] -= q; }
      var qb = new Array(bnd.length), n_, hb;
      for (k = 0; k < bnd.length; k++) {
        c = bnd[k][0]; hb = h[c]; qb[k] = 0;
        if (hb > hmin) { qb[k] = Math.pow(hb, 5 / 3) * Math.sqrt(bnd[k][2]) / nC[c]; var qLim = frMax * hb * Math.sqrt(G * hb); if (qb[k] > qLim) qb[k] = qLim; outSum[c] += qb[k]; }
      }
      var qsm = new Array(sumi.length);
      for (k = 0; k < sumi.length; k++) { c = sumi[k].c; qsm[k] = 0; if (h[c] > hmin) { qsm[k] = (sumi[k].qfn ? Math.max(0, sumi[k].qfn(h[c], t, dt, A)) : sumi[k].qmax) / dx; outSum[c] += qsm[k]; } }   /* qsm em m²/s equivalente (m³/s ÷ dx) para entrar na mesma conta */
      for (c = 0; c < N; c++) { sc[c] = 1; if (outSum[c] > 0) { var disp = h[c] * dx / dt; if (outSum[c] > disp) sc[c] = disp / outSum[c]; } }
      /* aplica o limitador (fator da célula doadora) e atualiza a lâmina */
      for (c = 0; c < N; c++) div[c] = 0;
      for (j = 0; j < nz; j++) for (i = 1; i < nx; i++) {
        f = j * (nx + 1) + i; q = qxN[f]; if (q === 0) { qx[f] = 0; continue; }
        a = j * nx + i - 1; b = a + 1;
        if (q > 0) q *= sc[a]; else q *= sc[b];
        qx[f] = q; div[a] -= q; div[b] += q;
      }
      for (j = 1; j < nz; j++) for (i = 0; i < nx; i++) {
        f = j * nx + i; q = qzN[f]; if (q === 0) { qz[f] = 0; continue; }
        a = (j - 1) * nx + i; b = a + nx;
        if (q > 0) q *= sc[a]; else q *= sc[b];
        qz[f] = q; div[a] -= q; div[b] += q;
      }
      var vSai = 0;
      for (k = 0; k < bnd.length; k++) { c = bnd[k][0]; q = qb[k] * sc[c]; div[c] -= q; vSai += q * dx * dt; }
      var vEnt = 0;
      for (k = 0; k < entr.length; k++) { c = entr[k][0]; div[c] += entr[k][1]; vEnt += entr[k][1] * dx * dt; }
      var vSum = 0;
      for (k = 0; k < sumi.length; k++) { c = sumi[k].c; q = qsm[k] * sc[c]; div[c] -= q; var vv = q * dx * dt; sumi[k].vol += vv; vSum += vv; }
      /* chuva e infiltração: por material (a chuva é uniforme no espaço) */
      var i_ms = mmhEm(t) / 3600000, dP = i_ms * dt, P0 = st.Pmm, P1 = P0 + dP * 1000, dQm = new Array(MT.length), capM = new Array(MT.length), mt;
      for (k = 0; k < MT.length; k++) {
        mt = MT[k]; dQm[k] = dP; capM[k] = Infinity;
        if (mt.metodo === "scs") { var lam = num(mt.lambda, 0.2); dQm[k] = (scsQ(P1, mt.cn, lam) - scsQ(P0, mt.cn, lam)) / 1000; }
        else if (mt.metodo === "horton") { capM[k] = (mt.fc + (mt.f0 - mt.fc) * Math.exp(-mt.k * st.tHorton / 3600)) / 3600000 * dt; }   /* f0, fc em mm/h, k em 1/h */
      }
      if (dP > 0 || st.Pmm > 0) st.tHorton += dt;   /* relógio do Horton: tempo desde o início da chuva */
      st.Pmm = P1;
      var hmaxN = 0, vInf = 0, vCh = 0;
      if (gancho) hPrev.set(h);   /* INF-H3: a lâmina ANTES do passo, para a qualidade da água (volume de que a massa sai) */
      for (c = 0; c < N; c++) {
        if (!act[c]) continue;
        var m_ = mat[c], hn = h[c] + dt * div[c] / dx + dQm[m_];
        if (MT[m_].metodo === "horton") { var inf = Math.min(capM[m_], Math.max(0, hn));   /* a chuva entra na lâmina e infiltra até a capacidade */
          hn -= inf; vInf += inf; vCh += dP; if (gancho) excP[c] = Math.max(0, dP - inf); }
        else { vInf += dP - dQm[m_]; vCh += dP; if (gancho) excP[c] = dQm[m_]; }
        if (hn < 0) { if (hn < -1e-9) sim.avisos.push("lâmina negativa corrigida"); hn = 0; }
        h[c] = hn; if (hn > hmaxN) hmaxN = hn;
      }
      st.Ventrada += vEnt; st.Vchuva += vCh * A; st.Vinf += vInf * A; st.Vsaida += vSai; st.Vsumi += vSum; st.acSaida += vSai;
      st.hmaxPasso = hmaxN; st.t = t + dt; st.passos++;
      /* INF-H3 (js/infquim.js): gancho OPCIONAL de qualidade da água. Recebe o simulador, o passo dt (s) e os fluxos finais do passo; NÃO altera a água. Sem cfg.aoPasso este trecho não faz nada. */
      if (gancho) cfg.aoPasso(sim, dt, { hPrev: hPrev, excP: excP, qx: qx, qz: qz, bnd: bnd, qb: qb, sc: sc, sumi: sumi, qsm: qsm });
      /* extremos (velocidade só onde há lâmina suficiente para o número fazer sentido) */
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) {
        c = j * nx + i; var hc = h[c];
        if (hc > 0.01 && act[c]) {
          celExib(i, j); var v = Math.sqrt(VX * VX + VZ * VZ), hd = HD; molN[c]++; if (RAP) rapN[c]++;
          if (hd > hmax[c]) hmax[c] = hd;
          if (v > vmax[c]) vmax[c] = v; if (v * hd > rmax[c]) rmax[c] = v * hd;
          if (CR.length) { var kc = classeDe(hd, v); if (kc > cmax[c]) cmax[c] = kc; }
        } else if (hc > hmax[c]) hmax[c] = hc;
      }
      if (st.t >= st.proxSaida - 1e-9) {
        var dtS = st.t - st.ultSaida; st.hidro.push([st.t, dtS > 0 ? st.acSaida / dtS : 0, mmhEm(st.t - 1e-6)]);
        st.acSaida = 0; st.ultSaida = st.t; st.proxSaida += passoSaida;
      }
      if (st.t >= tFim - 1e-9) sim.fim = true;
    }

    /* avança até o tempo `ate` (s) ou até `maxPassos` passos (para o Worker devolver o controle e mandar quadros) */
    sim.avancar = function (ate, maxPassos) {
      var n = 0; ate = Math.min(ate == null ? tFim : ate, tFim);
      while (!sim.fim && st.t < ate - 1e-9 && n < (maxPassos || 1e9)) { passo(); n++; }
      return n;
    };
    sim.visPronta = function () { if (st.t >= st.proxVis - 1e-9) { st.proxVis += passoVis; return true; } return false; };
    /* campo de velocidade da célula (m/s) para a visualização */
    sim.exibicao = function () {   /* lâmina (m) e velocidade (m/s) de EXIBIÇÃO por célula; nas células em escoamento rápido (Fr>1) vêm da normal de Manning */
      var u = new Float32Array(N), w = new Float32Array(N), hd = new Float32Array(N), rp = new Uint8Array(N);
      for (j = 0; j < nz; j++) for (i = 0; i < nx; i++) { c = j * nx + i; var hc = h[c]; hd[c] = hc; if (hc > 0.01) { celExib(i, j); u[c] = VX; w[c] = VZ; hd[c] = HD; rp[c] = RAP; } }
      return { h: hd, u: u, w: w, rapido: rp };
    };
    sim.velocidades = function () { var e = sim.exibicao(); return { u: e.u, w: e.w }; };
    /* máscara de escoamento rápido: célula em que o limitador atuou em pelo menos metade dos passos em que ela esteve molhada (>1 cm) e em pelo menos 5 passos; o limitador também
       dispara por instantes na frente de molhamento de um escoamento lento, e isso NÃO é regime supercrítico. */
    sim.rapidas = function () { var m = new Uint8Array(N); for (var k3 = 0; k3 < N; k3++) if (rapN[k3] >= 5 && rapN[k3] >= 0.5 * molN[k3]) m[k3] = 1; return m; };
    sim.nRapidas = function () { var n = 0, m = sim.rapidas(); for (var k3 = 0; k3 < N; k3++) n += m[k3]; return n; };
    sim.armazenado = function () { var v = 0; for (c = 0; c < N; c++) v += h[c]; return v * A; };
    sim.balanco = function () {
      var arm = sim.armazenado(), ent = st.Vchuva + st.Ventrada, sai = st.Vinf + st.Vsaida + st.Vsumi + arm, erro = ent > 0 ? Math.abs(ent - sai) / ent : 0;
      return { chuva: st.Vchuva, entradas: st.Ventrada, entrou: ent, infiltrado: st.Vinf, saida: st.Vsaida, sumidouros: st.Vsumi, armazenado: arm, erroRel: erro };
    };
    sim.resumo = function () {
      var bal = sim.balanco(), pico = 0, tPico = 0, hH = 0, vV = 0, rr = 0, k2;
      st.hidro.forEach(function (p) { if (p[1] > pico) { pico = p[1]; tPico = p[0]; } });
      for (k2 = 0; k2 < N; k2++) { if (hmax[k2] > hH) hH = hmax[k2]; if (vmax[k2] > vV) vV = vmax[k2]; if (rmax[k2] > rr) rr = rmax[k2]; }
      var areaClasse = []; if (CR.length) { for (k2 = 0; k2 <= CR.length; k2++) areaClasse.push(0); for (k2 = 0; k2 < N; k2++) if (act[k2] && cmax[k2] > 0) areaClasse[cmax[k2] - 1] += A; }
      return { nRapidas: sim.nRapidas(), areaClasse: areaClasse, balanco: bal, picoQ: pico, tPicoS: tPico, hMax: hH, vMax: vV, hvMax: rr, passos: st.passos, tS: st.t, areaM2: sim.area, chuvaMm: bal.chuva / sim.area * 1000 };
    };
    return sim;
  }

  /* ------------------------------------------------------------------ atalhos */
  function simular(cfg, ate) { var s = criar(cfg); if (!s.ok) return s; s.avancar(ate); return s; }
  /* hidrograma em CSV (separador ;, decimal vírgula, o padrão do Brasil) */
  function csvHidrograma(sim) {
    var l = ["tempo_min;vazao_saida_m3_s;intensidade_mm_h"];
    sim.hidrograma.forEach(function (p) { l.push([p[0] / 60, p[1], p[2]].map(function (v) { return (Math.round(v * 1e5) / 1e5).toString().replace(".", ","); }).join(";")); });
    return l.join("\r\n");
  }

  function avisoRapido(n) { return n + (n === 1 ? " célula em escoamento rápido" : " células em escoamento rápido") + " (Fr>1): velocidade e lâmina corrigidas pela normal de Manning; o esquema inercial local não representa regime supercrítico."; }
  var API = { avisoRapido: avisoRapido, G: G, intensidadeIDF: intensidadeIDF, hietogramaBlocos: hietogramaBlocos, chuvaConstante: chuvaConstante, MATERIAIS_ROTULO: MATERIAIS_ROTULO,
    scsQ: scsQ, scsS: scsS, montarGrade: montarGrade, validar: validar, criar: criar, simular: simular, csvHidrograma: csvHidrograma };
  global.InfAgua = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
