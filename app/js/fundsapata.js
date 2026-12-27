/* =====================================================================
 * fundsapata.js — SAPATA ISOLADA de concreto armado: dimensionamento geométrico e estrutural. Motor PURO (ES5, sem DOM).
 * Cálculo de apoio — o engenheiro responsável confere e assina (ART). Números em js/funddados.js, cada um com fonte.
 * Método: Bastos, "Sapatas de fundação" (UNESP, 2023) — áreas com balanços iguais, rigidez da NBR 6118 22.6.1,
 * flexão pelo CEB-70 (ou bielas), punção da NBR 6118 19.5, estabilidade 1.8. Conferido com os exemplos da apostila
 * (tools/test-fund-sapata.js).
 *
 *   FundSapata.calcular({ pilar:{ap,bp,phi,gancho,n}, cargas:{N,MA,MB,HA,HB,MgA,MgB}, solo:{sigmaAdm,phi,c},
 *                         mat:{fck,cob,phiSapata}, geo:{A,B,h,h0}, opc:{kmaj,metodo,tipo} })
 *   Unidades: cm na geometria, kN e kN·m nas ações, kPa no solo, mm nas bitolas. A = lado paralelo a x (dimensão ap do pilar).
 *   MA = momento característico que desloca a resultante ao longo de A; HA = força horizontal no topo da sapata.
 *
 * ⚠ LIMITES (viram pendência ou aviso, nunca silêncio): σadm é dado do laudo (o app não a tira do SPT); sem recalque;
 *   pilar centrado na sapata (divisa e viga de equilíbrio são outro motor); sem armadura de punção (se C' reprova, aumentar h).
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function D() { return dep("FundDados", "./funddados.js"); }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function NA() { return dep("NativArmadura", "./nativarmadura.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function CD() { return dep("ConcDetalhe", "./concdetalhe.js"); }
  function cv(k, d) { var X = D(); return X ? X.v(k, d) : d; }
  function fonte(k) { var X = D(); return X ? X.fonteDe(k) : ""; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function teto(v, p) { return Math.ceil(v / p - 1e-7) * p; }
  function areaBarra(phi) { return Math.PI * phi * phi / 400; }
  var BITOLAS = [8, 10, 12.5, 16, 20, 25];

  /* ------------------------------------------------------------ pressão no solo: plano sem tração (NBR 6122 7.6.2)
   * σ(x,z) = a + b·x + c·z cortado em zero sobre o retângulo A×B (m). Resolve a, b, c por Newton (integrais exatas
   * do polígono comprimido): é a mesma conta do ábaco de flexão oblíqua, sem a leitura do gráfico. */
  function recorta(poli, f) {
    var out = [], i, n = poli.length;
    for (i = 0; i < n; i++) {
      var P = poli[i], Q = poli[(i + 1) % n], fp = f(P), fq = f(Q);
      if (fp >= 0) out.push(P);
      if ((fp >= 0) !== (fq >= 0)) { var t = fp / (fp - fq); out.push([P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])]); }
    }
    return out;
  }
  function momentosPoli(p) {
    var S = 0, Sx = 0, Sz = 0, Sxx = 0, Szz = 0, Sxz = 0, i, n = p.length;
    for (i = 0; i < n; i++) {
      var x0 = p[i][0], z0 = p[i][1], x1 = p[(i + 1) % n][0], z1 = p[(i + 1) % n][1], k = x0 * z1 - x1 * z0;
      S += k; Sx += (x0 + x1) * k; Sz += (z0 + z1) * k;
      Sxx += (x0 * x0 + x0 * x1 + x1 * x1) * k; Szz += (z0 * z0 + z0 * z1 + z1 * z1) * k;
      Sxz += (x0 * z1 + 2 * x0 * z0 + 2 * x1 * z1 + x1 * z0) * k;
    }
    return { S: S / 2, Sx: Sx / 6, Sz: Sz / 6, Sxx: Sxx / 12, Szz: Szz / 12, Sxz: Sxz / 24 };
  }
  function resolve3(M, F) {
    var a = [M[0].concat(F[0]), M[1].concat(F[1]), M[2].concat(F[2])], i, j, k;
    for (i = 0; i < 3; i++) {
      var p = i; for (k = i + 1; k < 3; k++) if (Math.abs(a[k][i]) > Math.abs(a[p][i])) p = k;
      var t = a[i]; a[i] = a[p]; a[p] = t;
      if (Math.abs(a[i][i]) < 1e-14) return null;
      for (k = i + 1; k < 3; k++) { var f = a[k][i] / a[i][i]; for (j = i; j < 4; j++) a[k][j] -= f * a[i][j]; }
    }
    var x = [0, 0, 0];
    for (i = 2; i >= 0; i--) { var s = a[i][3]; for (j = i + 1; j < 3; j++) s -= a[i][j] * x[j]; x[i] = s / a[i][i]; }
    return x;
  }
  /* A, B em m; N em kN; eA, eB em m → σ em kPa */
  function pressoes(A, B, N, eA, eB) {
    var ret = [[-A / 2, -B / 2], [A / 2, -B / 2], [A / 2, B / 2], [-A / 2, B / 2]];
    if (!(N > 0) || Math.abs(eA) >= A / 2 || Math.abs(eB) >= B / 2) return { ok: false, motivo: "a resultante cai fora da base: a sapata tomba" };
    var F = [N, N * eA, N * eB], c = null, poli = ret, it;
    function G(k) { if (!k) return 0; var p = recorta(ret, function (q) { return k[0] + k[1] * q[0] + k[2] * q[1]; }); if (p.length < 3) return 1e30; var m = momentosPoli(p); return 0.5 * (k[0] * (m.S * k[0] + m.Sx * k[1] + m.Sz * k[2]) + k[1] * (m.Sx * k[0] + m.Sxx * k[1] + m.Sxz * k[2]) + k[2] * (m.Sz * k[0] + m.Sxz * k[1] + m.Szz * k[2])) - (k[0] * F[0] + k[1] * F[1] + k[2] * F[2]); }
    for (it = 0; it < 200; it++) {
      var m = momentosPoli(poli), novo = resolve3([[m.S, m.Sx, m.Sz], [m.Sx, m.Sxx, m.Sxz], [m.Sz, m.Sxz, m.Szz]], F);
      if (!novo) break;
      if (c) {
        var passo = 1, g0 = G(c), tent = novo;
        while (G(tent) > g0 + 1e-9 * Math.abs(g0) && passo > 1e-3) { passo /= 2; tent = [c[0] + passo * (novo[0] - c[0]), c[1] + passo * (novo[1] - c[1]), c[2] + passo * (novo[2] - c[2])]; }
        novo = tent;
      }
      var dif = c ? Math.abs(novo[0] - c[0]) + Math.abs(novo[1] - c[1]) * A + Math.abs(novo[2] - c[2]) * B : 1e30;
      c = novo;
      poli = recorta(ret, function (q) { return c[0] + c[1] * q[0] + c[2] * q[1]; });
      if (poli.length < 3) return { ok: false, motivo: "não foi possível equilibrar a base" };
      if (dif < 1e-7 * N / (A * B)) break;
    }
    /* confere o equilíbrio do resultado: quem não fecha é reprovação, nunca número solto */
    var mm = momentosPoli(poli), Nr = c[0] * mm.S + c[1] * mm.Sx + c[2] * mm.Sz, MA = c[0] * mm.Sx + c[1] * mm.Sxx + c[2] * mm.Sxz, MB = c[0] * mm.Sz + c[1] * mm.Sxz + c[2] * mm.Szz;
    if (Math.abs(Nr - N) > 1e-3 * N || Math.abs(MA - F[1]) > 1e-3 * N * A || Math.abs(MB - F[2]) > 1e-3 * N * B) return { ok: false, motivo: "não foi possível equilibrar a base" };
    var cantos = ret.map(function (q) { return c[0] + c[1] * q[0] + c[2] * q[1]; });
    return { ok: true, a: c[0], b: c[1], c: c[2], cantos: cantos, max: Math.max.apply(null, cantos), min: Math.max(0, Math.min.apply(null, cantos)), areaFracao: Math.min(1, mm.S / (A * B)), poligono: poli, A: A, B: B };
  }
  /* momento e cortante da pressão além da seção x = xs (dir "A") ou z = zs (dir "B"), do lado mais carregado.
   * Excentricidade numa direção só: a faixa inteira (é o equilíbrio da seção, como nos Ex. 1 a 3 do Bastos).
   * Nas DUAS direções: integra a metade mais carregada e dobra, a favor da segurança (o Ex. 4 também simplifica para cima). */
  function alemDaSecao(pr, dir, s) {
    var obliqua = Math.abs(pr.b) > 1e-9 && Math.abs(pr.c) > 1e-9, melhor = { M: 0, V: 0 }, k = obliqua ? 2 : 1;
    [1, -1].forEach(function (lado) {
      (obliqua ? [1, -1] : [0]).forEach(function (metade) {
        var p = pr.poligono;
        p = recorta(p, function (q) { return (dir === "A" ? q[0] : q[1]) * lado - s; });
        if (metade) p = recorta(p, function (q) { return (dir === "A" ? q[1] : q[0]) * metade; });
        if (p.length < 3) return;
        var m = momentosPoli(p), V = pr.a * m.S + pr.b * m.Sx + pr.c * m.Sz, M;
        if (dir === "A") M = lado * (pr.a * m.Sx + pr.b * m.Sxx + pr.c * m.Sxz) - s * V;
        else M = lado * (pr.a * m.Sz + pr.b * m.Sxz + pr.c * m.Szz) - s * V;
        if (k * M > melhor.M) melhor = { M: k * M, V: k * V };
      });
    });
    return melhor;
  }

  /* K da Tabela 19.2 (C1 na direção do momento) */
  function coefK(C1, C2) {
    var t = cv("kTabela", [[0.5, 0.45], [1, 0.6], [2, 0.7], [3, 0.8]]), r = C1 / C2, i;
    if (r <= t[0][0]) return t[0][1];
    for (i = 1; i < t.length; i++) if (r <= t[i][0]) return t[i - 1][1] + (t[i][1] - t[i - 1][1]) * (r - t[i - 1][0]) / (t[i][0] - t[i - 1][0]);
    return t[t.length - 1][1];
  }
  /* módulo plástico do contorno a uma distância `a` do pilar retangular (NBR 6118 19.5.2.2; com a = 2d dá a fórmula da norma) */
  function wpRet(C1, C2, a) { return C1 * C1 / 2 + C1 * C2 + 2 * C2 * a + 4 * a * a + Math.PI * a * C1; }

  function escolheBarras(AsReq, largura, cob, phiMin) {
    var sMin = cv("espacamentoMinCm", 10), sMax = cv("espacamentoMaxCm", 20), i, ultimo = null;
    for (i = 0; i < BITOLAS.length; i++) {
      var phi = BITOLAS[i]; if (phi < phiMin - 1e-9) continue;
      var util = largura - 2 * cob - phi / 10, n = Math.max(Math.ceil(AsReq / areaBarra(phi) - 1e-7), Math.ceil(util / sMax - 1e-7) + 1, 2), s = util / (n - 1);
      ultimo = { phi: phi, n: n, s: s, As: n * areaBarra(phi), largura: largura };
      if (s >= sMin - 0.5) return ultimo;
    }
    return ultimo;
  }

  function calcular(e) {
    e = e || {};
    var N = NC(), pil = e.pilar || {}, cg = e.cargas || {}, solo = e.solo || {}, mat = e.mat || {}, geo = e.geo || {}, opc = e.opc || {};
    var ap = num(pil.ap, 0), bp = num(pil.bp, 0), Nk = num(cg.N, 0), sAdm = num(solo.sigmaAdm, 0);
    if (!(ap > 0 && bp > 0)) return N.invalido("sapata", "Informe as dimensões do pilar (ap e bp).");
    if (!(Nk > 0)) return N.invalido("sapata", "Informe a carga vertical característica do pilar (compressão).");
    if (!(sAdm > 0)) return N.invalido("sapata", "Informe a tensão admissível do solo (σadm, do laudo de sondagem). O app não a calcula a partir do SPT.");
    var fck = num(mat.fck, 25), V = VG(), m = V.material(fck, cv("fykMPa", 500), {});
    if (!m || m.ok === false) return N.invalido("sapata", (m && m.motivo) || "fck fora do intervalo do motor (C20 a C50).");
    var cob = num(mat.cob, cv("cobrimentoCm", 4.5)), phiS = num(mat.phiSapata, cv("phiInicialMm", 10)), phiP = num(pil.phi, 12.5), gancho = pil.gancho !== false;
    var MA = num(cg.MA, 0), MB = num(cg.MB, 0), HA = num(cg.HA, 0), HB = num(cg.HB, 0), gf = cv("gammaF", 1.4);
    var excentrica = !!(MA || MB || HA || HB), metodo = opc.metodo === "bielas" ? "bielas" : "ceb70", tipoPedido = opc.tipo || "auto";
    var bielasTrocada = metodo === "bielas" && excentrica; if (bielasTrocada) metodo = "ceb70";   /* Lebelle é de carga centrada */
    var anc = V.ancoragemNecessaria(phiP, m, 1, 1, { gancho: gancho }), lbPilar = anc.lbNec;
    var kmaj = num(opc.kmaj, tipoPedido === "flexivel" ? cv("kmajFlexivel", 1.05) : cv("kmajRigida", 1.1));
    var dimMin = cv("dimensaoMinimaCm", 60), mult = cv("multiploLadoCm", 5), div = cv("rigidezDivisor", 3);

    function alturaPara(A, B) {
      if (num(geo.h, 0) > 0) return num(geo.h);
      var cA = Math.max((A - ap) / 2, (B - bp) / 2), hmin = Math.max(lbPilar + cob + phiS / 10, cA / cv("cebBalancoMaxFracaoH", 2), 20);
      if (tipoPedido !== "flexivel") hmin = Math.max(hmin, (A - ap) / div, (B - bp) / div);
      return teto(hmin, cv("multiploAlturaCm", 5));
    }
    function excentr(A, B, h, Ma, Mb, Ha, Hb) { return { A: (Ma + Ha * h / 100) / Nk, B: (Mb + Hb * h / 100) / Nk }; }
    function criterios(A, B) {
      var h = alturaPara(A, B), ec = excentr(A, B, h, MA, MB, HA, HB), Ftot = kmaj * Nk, med = Ftot / (A * B / 1e4);
      if (med > sAdm * (1 + 1e-9)) return false;
      if (!excentrica) return true;
      var pr = pressoes(A / 100, B / 100, Ftot, ec.A, ec.B);
      if (!pr.ok) return false;
      /* dimensionamento automático: tensão de borda ≤ σadm (sem usar a majoração de borda), 2/3 comprimidos e tombamento */
      return pr.max <= sAdm * (1 + 1e-6) && pr.areaFracao >= cv("areaComprimidaCaracteristicaMin", 2 / 3) - 1e-6 &&
        Math.pow(ec.A / (A / 100), 2) + Math.pow(ec.B / (B / 100), 2) <= cv("tombamentoMetadeArea", 1 / 9) + 1e-9;
    }

    /* ---- dimensões em planta: balanços iguais (Bastos 1.6.3.1), crescendo de 5 em 5 cm até o solo atender */
    var A = num(geo.A, 0), B = num(geo.B, 0), imposto = A > 0 && B > 0;
    if (!imposto) {
      var S = kmaj * Nk / sAdm * 1e4, dif = ap - bp;
      var B0 = -dif / 2 + Math.sqrt(dif * dif / 4 + S);
      B = Math.max(teto(B0, mult), dimMin); A = Math.max(teto(B + dif, mult), dimMin);
      var voltas = 0;
      while (!criterios(A, B) && voltas++ < 400) { A += mult; B += mult; }
      if (voltas > 400) return N.invalido("sapata", "Não foi possível achar uma sapata isolada que atenda o solo com estas ações: use viga de equilíbrio, sapata associada ou fundação profunda.");
    }
    var h = alturaPara(A, B);
    var cA = (A - ap) / 2, cB = (B - bp) / 2, cMax = Math.max(cA, cB), cMin = Math.min(cA, cB);
    if (!(cA > 0 && cB > 0)) return N.invalido("sapata", "A sapata precisa ser maior que o pilar nas duas direções.");
    var h0 = num(geo.h0, 0);
    if (!(h0 > 0)) h0 = Math.min(h, teto(Math.max(h * cv("h0FracaoH", 1 / 3), cv("h0MinimoCm", 15), h - Math.tan(cv("anguloTaludeGraus", 30) * Math.PI / 180) * cMin), cv("multiploAlturaCm", 5)));
    var d = num(geo.d, h - cob - phiS / 10);
    if (!(d > 0)) return N.invalido("sapata", "Altura menor que o cobrimento: aumente h.");
    var rigida = h >= (A - ap) / div - 1e-9 && h >= (B - bp) / div - 1e-9;

    var res = N.novo("sapata");
    res.norma("ABNT NBR 6118 (citada pela apostila)").norma("ABNT NBR 6122 (citada pela apostila)");
    res.premissa("Tensão admissível do solo", fmt(sAdm, 0) + " kPa (informada: conferir com o laudo)", "projetista");
    res.premissa("Concreto e aço", "C" + fck + ", CA-50", "projetista");
    res.premissa("Cobrimento", fmt(cob, 1) + " cm", fonte("cobrimentoCm"));
    res.premissa("Majorador do peso próprio e solo (Kmaj)", fmt(kmaj, 2), fonte(tipoPedido === "flexivel" ? "kmajFlexivel" : "kmajRigida"));
    res.premissa("γf, γc, γs", fmt(gf, 2) + " / " + fmt(cv("gammaC", 1.4), 2) + " / " + fmt(cv("gammaS", 1.15), 2), fonte("gammaF"));
    res.premissa("Classificação", rigida ? "sapata rígida (h ≥ (A − ap)/3)" : "sapata flexível (h < (A − ap)/3)", fonte("rigidezDivisor"));
    if (bielasTrocada) res.aviso("O método das bielas é de carga centrada: com momento ou força horizontal foi usado o CEB-70.");
    if (opc.recalqueConferido) res.premissa("Recalque", "conferido com o laudo pelo projetista (declarado)", "projetista");
    else res.pendencia("Recalque não calculado: conferir o estado-limite de serviço com o laudo.");
    if (kmaj * Nk < Nk * (1 + cv("pesoMinimoFracao", 0.05)) - 1e-9) res.pendencia("Kmaj menor que 1,05: a NBR 6122 pede no mínimo 5 % da carga permanente como peso próprio.");

    /* ---- solo */
    var ec = excentr(A, B, h, MA, MB, HA, HB), Ftot = kmaj * Nk, areaM = A * B / 1e4, sMed = Ftot / areaM;
    res.ver("Tensão média no solo", sMed, sAdm, "kPa", { norma: "NBR 6122", fonte: "σ = Kmaj·N/(A·B)" });
    var prSolo = pressoes(A / 100, B / 100, Ftot, ec.A, ec.B);
    if (excentrica) {
      if (!prSolo.ok) res.ver("Equilíbrio da base", 1, 0, "", { obs: prSolo.motivo });
      else {
        res.ver("Tensão máxima de borda", prSolo.max, cv("tensaoBordaMajoracao", 1.3) * sAdm, "kPa", { fonte: fonte("tensaoBordaMajoracao"), ressalva: prSolo.max > sAdm * (1 + 1e-6), obs: prSolo.max > sAdm * (1 + 1e-6) ? "acima de σadm, dentro do 1,3·σadm da borda" : "" });
        res.ver("Área comprimida mínima", cv("areaComprimidaCaracteristicaMin", 2 / 3), prSolo.areaFracao, "× A·B", { norma: "NBR 6122", item: "7.6.2", fonte: fonte("areaComprimidaCaracteristicaMin") });
      }
      res.ver("Tombamento (metade da área comprimida)", Math.pow(ec.A / (A / 100), 2) + Math.pow(ec.B / (B / 100), 2), cv("tombamentoMetadeArea", 1 / 9), "", { fonte: fonte("tombamentoMetadeArea") });
      [["A", MA, HA, A], ["B", MB, HB, B]].forEach(function (q) {
        var Mt = Math.abs(q[1] + q[2] * h / 100); if (!(Mt > 0)) return;
        res.ver("Tombamento na direção " + q[0], cv("fsTombamento", 1.5), Nk * q[3] / 200 / Mt, "coef. de segurança", { fonte: fonte("fsTombamento"), obs: "sem contar o peso próprio e o solo (a favor da segurança)" });
      });
      var H = Math.sqrt(HA * HA + HB * HB);
      if (H > 0) {
        var phiSoil = num(solo.phi, NaN), coes = num(solo.c, 0);
        if (!isFinite(phiSoil)) res.pendencia("Deslizamento não conferido: informe o ângulo de atrito do solo.");
        else {
          var Fest = Nk * Math.tan(cv("atritoFracaoPhi", 2 / 3) * phiSoil * Math.PI / 180) + areaM * cv("coesaoFracao", 2 / 3) * coes;
          res.ver("Deslizamento", cv("fsDeslizamento", 1.5), Fest / H, "coef. de segurança", { fonte: fonte("fsDeslizamento"), obs: "empuxo passivo desprezado" });
        }
      }
      if (cg.MgA != null || cg.MgB != null) {
        var eg = excentr(A, B, h, num(cg.MgA, 0), num(cg.MgB, 0), 0, 0);
        res.ver("Cargas permanentes: base toda comprimida", Math.abs(eg.A) / (A / 100) + Math.abs(eg.B) / (B / 100), cv("nucleoCentralFracao", 1 / 6), "", { fonte: fonte("nucleoCentralFracao") });
      } else if (MA || MB) res.aviso("Informe a parcela permanente dos momentos para conferir a base toda comprimida sob cargas permanentes.");
    }

    /* ---- geometria */
    res.ver("Dimensão mínima em planta", dimMin, Math.min(A, B), "cm", { norma: "NBR 6122", item: "7.7.1", fonte: fonte("dimensaoMinimaCm") });
    res.ver("Relação entre os lados", Math.max(A, B) / Math.min(A, B), cv("relacaoLadosMax", 3), "", { soAviso: true, fonte: fonte("relacaoLadosMax") });
    res.ver("Altura mínima da borda (h0)", Math.max(h * cv("h0FracaoH", 1 / 3), cv("h0MinimoCm", 15)), h0, "cm", { soAviso: true, fonte: fonte("h0FracaoH") });
    var angulo = Math.atan((h - h0) / cMin) * 180 / Math.PI;
    res.ver("Inclinação da face superior", angulo, cv("anguloTaludeGraus", 30), "°", { soAviso: true, fonte: fonte("anguloTaludeGraus") });
    res.ver("Ancoragem das barras do pilar na sapata", lbPilar, d, "cm", { norma: "NBR 6118", item: "9.4.2", obs: "φ" + fmt(phiP, 1) + (gancho ? " com gancho" : " reta") });
    if (metodo === "ceb70") {
      res.ver("CEB-70: balanço mínimo (h/2 ≤ c)", h * cv("cebBalancoMinFracaoH", 0.5), cMin, "cm", { soAviso: true, fonte: fonte("cebBalancoMinFracaoH") });
      res.ver("CEB-70: balanço máximo (c ≤ 2h)", cMax, h * cv("cebBalancoMaxFracaoH", 2), "cm", { fonte: fonte("cebBalancoMaxFracaoH") });
    } else res.ver("Bielas: altura útil mínima (A − ap)/4", Math.max((A - ap) / 4, (B - bp) / 4), d, "cm", { fonte: fonte("bielaDivisor") });

    /* ---- flexão: pressão líquida (sem peso próprio), majorada */
    var eL = excentr(A, B, h, MA, MB, HA, HB), prLiq = pressoes(A / 100, B / 100, Nk, eL.A, eL.B);
    if (!prLiq.ok) return res.fechar({ assinatura: N.assinatura(e), dims: { A: A, B: B, h: h, h0: h0, d: d, ap: ap, bp: bp }, motivo: prLiq.motivo });
    var fyd = m.fyd, z = cv("cebBracoZ", 0.85), fr = cv("cebSecaoFracaoAp", 0.15);
    function flexao(dir) {
      var lado = dir === "A" ? A : B, p = dir === "A" ? ap : bp, c = (lado - p) / 2;
      if (metodo === "bielas") {
        var T = Nk * (lado - p) / (8 * d);
        return { dir: dir, T: T, As: gf * T / fyd, d: d, c: c };
      }
      var xs = p / 2 - fr * p, al = alemDaSecao(prLiq, dir, xs / 100), Md = gf * al.M * 100;
      var dS = Math.min(d, cv("cebDMaxFracaoC", 1.5) * c);
      return { dir: dir, x: c + fr * p, c: c, Md: Md, Vd: gf * al.V, d: dS, As: Md / (z * dS * fyd) };
    }
    var fA = flexao("A"), fB = flexao("B"), razao = cv("asRazaoMinima", 0.2), maior = Math.max(fA.As, fB.As);
    [fA, fB].forEach(function (f) { f.AsCalc = f.As; f.As = Math.max(f.As, razao * maior); });
    /* ⚠ e nunca menos que 0,10 % de b·d (o mesmo da sapata corrida e da fundação da alvenaria): em solo fraco a sapata fica alta e o
       calculado saía perto da metade disso. A NBR 6118 não fixa mínimo para sapata */
    var minFr = cv("asMinSapataFracao", 0.001); fA.AsMin = minFr * B * fA.d; fB.AsMin = minFr * A * fB.d;
    [fA, fB].forEach(function (f) { f.As = Math.max(f.As, f.AsMin); });
    res.premissa("Armadura mínima", "0,10 % de b·d: " + fmt(fA.AsMin, 2) + " cm² paralela a A (cálculo: " + fmt(fA.AsCalc, 2) + ") e " + fmt(fB.AsMin, 2) + " cm² paralela a B (cálculo: " + fmt(fB.AsCalc, 2) + ")", "escolha do OrçaPRO; a NBR 6118 não fixa mínimo para sapata");
    /* barras paralelas a A distribuídas na largura B, e vice-versa (NBR 6118 22.6.4.1.1: uniforme) */
    var bA = escolheBarras(fA.As, B, cob, phiS), bB = escolheBarras(fB.As, A, cob, phiS);
    res.ver("Armadura paralela ao lado A", fA.As, bA.As, "cm²", { norma: "NBR 6118", item: "22.6.4.1.1", fonte: fonte(metodo === "bielas" ? "bielaDivisor" : "cebBracoZ") });
    res.ver("Armadura paralela ao lado B", fB.As, bB.As, "cm²", { norma: "NBR 6118", item: "22.6.4.1.1", fonte: fonte(metodo === "bielas" ? "bielaDivisor" : "cebBracoZ") });
    [["A", bA], ["B", bB]].forEach(function (q) { if (q[1].s < cv("espacamentoMinCm", 10) - 0.5) res.aviso("Armadura " + q[0] + ": barras a cada " + fmt(q[1].s, 1) + " cm (abaixo de 10 cm). Aumente h ou a bitola."); });

    /* ---- diagonal comprimida (contorno C) */
    var FSd = gf * Nk, u0 = 2 * (ap + bp), fcd = m.fcd, av = 1 - fck / cv("alphaV2Divisor", 250), tRd2 = cv("tauRd2Coef", 0.27) * av * fcd;
    var tau0 = FSd / (u0 * d), tauM = 0, MdA = gf * Math.abs(MA + HA * h / 100) * 100, MdB = gf * Math.abs(MB + HB * h / 100) * 100;
    if (MdA) tauM += coefK(ap, bp) * MdA / (wpRet(ap, bp, 0) * d);
    if (MdB) tauM += coefK(bp, ap) * MdB / (wpRet(bp, ap, 0) * d);
    var puncao = { u0: u0, FSd: FSd, tauCentrado: tau0 * 10, tau: (tau0 + tauM) * 10, tauRd2: tRd2 * 10 };
    res.ver("Compressão diagonal junto ao pilar (contorno C)", puncao.tau, puncao.tauRd2, "MPa", { norma: "NBR 6118", item: "19.5.3.1", fonte: fonte("tauRd2Coef") });

    /* ---- punção em C' e cortante, só na sapata flexível */
    var dEm = function (dist) { var mesa = cv("mesaMinimaCm", 3), t = Math.max(0, Math.min(1, (dist - mesa) / Math.max(1, cMin - mesa))); return h - (h - h0) * t - cob - phiS / 10; };
    if (!rigida) {
      var rhoA = Math.min(1, bA.As / (B * d)), rhoB = Math.min(1, bB.As / (A * d)), rho = Math.min(cv("tauRd1RhoMax", 0.02), Math.sqrt(rhoA * rhoB));
      var pior = null, fcd2 = cv("fcd2Coef", 0.6) * av * fcd, passoA = Math.max(1, d / 20), a;
      /* a* ≤ 2d com o d DA PRÓPRIA seção do contorno (face inclinada: a altura diminui para a borda) */
      for (a = d / 2; a <= cMin + 1e-9; a += passoA) {
        var da = dEm(a); if (!(da > 0) || a > 2 * da + 1e-9) break;
        var u = 2 * ap + 2 * bp + 2 * Math.PI * a, areaC = ap * bp + 2 * (ap + bp) * a + Math.PI * a * a;
        var red = Math.max(0, FSd - gf * Nk * areaC / (A * B)), tSd = red / (u * da);
        if (MdA) tSd += coefK(ap, bp) * MdA / (wpRet(ap, bp, a) * da);
        if (MdB) tSd += coefK(bp, ap) * MdB / (wpRet(bp, ap, a) * da);
        var ke = Math.min(2, 1 + Math.sqrt(20 / da)), tRd = Math.min(cv("tauRd1Coef", 0.13) * ke * Math.pow(100 * rho * fck, 1 / 3) / 10 * (2 * da / a), cv("tauRd1TetoFracaoFcd2", 0.5) * fcd2);
        if (!pior || tSd / tRd > pior.razao) pior = { a: a, d: da, u: u, FSd: red, tau: tSd * 10, tauRd1: tRd * 10, razao: tSd / tRd, rho: rho };
      }
      if (pior) {
        puncao.cLinha = pior;
        res.ver("Punção no contorno C' (a* = " + fmt(pior.a, 0) + " cm)", pior.tau, pior.tauRd1, "MPa", { norma: "NBR 6118", item: "19.5.3.2", fonte: fonte("tauRd1Coef"), obs: "armadura de punção não é tratada: se reprovar, aumentar h" });
      }
      /* cortante em uma direção, como laje sem estribo (NBR 6118 19.4.1), na seção a d da face do pilar */
      [["A", cA, B, bA, fA], ["B", cB, A, bB, fB]].forEach(function (q) {
        var c = q[1], larg = q[2]; if (c <= d) return;
        var dir = q[0], p = dir === "A" ? ap : bp, al = alemDaSecao(prLiq, dir, (p / 2 + d) / 100), Vsd = gf * al.V, ds = dEm(d);
        var tauRd = 0.25 * m.fctd, k = Math.max(1, 1.6 - ds / 100), rho1 = Math.min(0.02, q[3].As / (larg * ds)), VRd1 = tauRd * k * (1.2 + 40 * rho1) * larg * ds;
        res.ver("Cortante a d do pilar, direção " + dir, Vsd, VRd1, "kN", { norma: "NBR 6118", item: "19.4.1", fonte: "Bastos 1.7: VRd1 = τRd·k·(1,2 + 40ρ1)·bw·d" });
      });
    }

    /* ---- escorregamento da armadura grossa (Bastos 1.9) */
    var fbd = V.ancoragemBasica(phiS, m, {}).fbd;
    [["A", bA, fA], ["B", bB, fB]].forEach(function (q) {
      if (q[1].phi < cv("aderenciaPhiMinMm", 20) || q[2].Vd == null) return;
      var lim = cv("aderenciaCoef", 0.87) * V.ancoragemBasica(q[1].phi, m, {}).fbd * q[1].n * Math.PI * q[1].phi / 10 * d;
      res.ver("Aderência da armadura " + q[0], q[2].Vd, lim, "kN", { fonte: fonte("aderenciaCoef") });
    });

    /* ---- armadura em 3D e tabela */
    var det = detalhar({ A: A, B: B, h: h, h0: h0, d: d, ap: ap, bp: bp, cob: cob, bA: bA, bB: bB, fbd: fbd, m: m, phiP: phiP, gancho: gancho, nPilar: num(pil.n, 0), nx: num(pil.nx, 0), nz: num(pil.nz, 0) });
    var ret = NA().ret, mesa = cv("mesaMinimaCm", 3), a1 = A * B, a2 = (ap + 2 * mesa) * (bp + 2 * mesa), am = ((A + ap + 2 * mesa) / 2) * ((B + bp + 2 * mesa) / 2);
    var vol = (a1 * h0 + (h - h0) / 6 * (a1 + 4 * am + a2)) / 1e6, lastro = cv("lastroMinimoCm", 5);
    det.concreto = [{ tipo: "prisma", base: ret(A, B), y0: 0, y1: h0 }, { tipo: "prisma", base: ret(A, B), topo: ret(ap + 2 * mesa, bp + 2 * mesa), y0: h0, y1: h }, { tipo: "prisma", base: ret(ap, bp), y0: h, y1: h + 40, esboco: true }];
    var tab = det.tabela;
    /* sapata flexível com face inclinada que reprova na punção: sobe a borda h0 de 5 em 5 cm (até a face plana) antes de reprovar */
    if (!rigida && !(num(geo.h0, 0) > 0) && !opc._h0Fixo && puncao.cLinha && puncao.cLinha.tau > puncao.cLinha.tauRd1) {
      for (var hb = h0 + 5; hb <= h + 1e-9; hb += 5) {
        var g2 = {}, k; for (k in geo) g2[k] = geo[k]; g2.h0 = hb; g2.A = A; g2.B = B; g2.h = h;
        var e2 = {}; for (k in e) e2[k] = e[k]; e2.geo = g2; e2.opc = {}; for (k in opc) e2.opc[k] = opc[k]; e2.opc._h0Fixo = true;
        var r2b = calcular(e2);
        if (r2b.puncao && r2b.puncao.cLinha && r2b.puncao.cLinha.tau <= r2b.puncao.cLinha.tauRd1) { r2b.assinatura = N.assinatura(e); r2b.imposto = imposto; return r2b; }
      }
    }
    var quant = { concretoM3: vol, lastroM3: (A + 10) * (B + 10) * lastro / 1e6, formaM2: 2 * (A + B) * h0 / 1e4, acoKg: tab ? tab.totalKg : null, taxaKgM3: tab && vol > 0 ? tab.totalKg / vol : null };

    return res.fechar({
      assinatura: N.assinatura(e), rigida: rigida, metodo: metodo, imposto: imposto,
      dims: { A: A, B: B, h: h, h0: h0, d: d, ap: ap, bp: bp, cA: cA, cB: cB, angulo: angulo, lastro: lastro, cob: cob },
      solo: { sigmaAdm: sAdm, sigmaMed: sMed, excentrica: excentrica, pressao: prSolo, pressaoLiquida: prLiq, eA: ec.A, eB: ec.B, kmaj: kmaj },
      flexao: { A: fA, B: fB }, armadura: { A: bA, B: bB }, puncao: puncao, lbPilar: lbPilar,
      detalhe: det, quantitativos: quant
    });
  }

  /* barras da base (ganchos verticais até h0 − 10 cm e, se faltar ancoragem, o resto volta para dentro — Bastos, Ex. 3) e esperas do pilar */
  function detalhar(q) {
    var na = NA(), C = CD(), pos = [], lbA = VG().ancoragemBasica(q.bA.phi, q.m, {}).lb, lbB = VG().ancoragemBasica(q.bB.phi, q.m, {}).lb;
    function pernas(phi, lb) {
      var gmin = C ? C.ganchoTracao(phi, 90) : 8 * phi / 10, v = Math.max(gmin, q.h0 - 10, 0);
      v = Math.min(v, q.h0 - 2 * q.cob);
      var inc = Math.max(0, lb - v);
      return { v: Math.round(v), inc: inc > 0 ? teto(inc, 5) : 0 };
    }
    var yA = q.cob + q.bA.phi / 20, yB = q.cob + q.bA.phi / 10 + q.bB.phi / 20;
    var pA = pernas(q.bA.phi, lbA), pB = pernas(q.bB.phi, lbB);
    var cpA = na.distribuir(q.bA.n, q.B - 2 * q.cob - q.bA.phi / 10).map(function (z) { return [0, yA, z]; });
    var cpB = na.distribuir(q.bB.n, q.A - 2 * q.cob - q.bB.phi / 10).map(function (x) { return [x, yB, 0]; });
    pos.push(na.posicao({ id: "N1", elemento: "Sapata", nome: "paralela a A, c/" + fmt(q.bA.s, 1), phi: q.bA.phi, pontos: na.barraComGanchos("x", q.A - 2 * q.cob, pA.v, pA.inc), copias: cpA }));
    pos.push(na.posicao({ id: "N2", elemento: "Sapata", nome: "paralela a B, c/" + fmt(q.bB.s, 1), phi: q.bB.phi, pontos: na.barraComGanchos("z", q.B - 2 * q.cob, pB.v, pB.inc), copias: cpB }));
    /* esperas (arranques) do pilar: só quando o número de barras foi informado */
    if (C) {
      var l0 = teto(C.traspasseComprimida(q.phiP, q.m, {}).l0c, 5);
      pos.push.apply(pos, na.esperas({ ap: q.ap, bp: q.bp, nx: q.nx, nz: q.nz, n: q.nPilar, phi: q.phiP, yb: yB + q.bB.phi / 20 + q.phiP / 20, alto: q.h + l0, ys: [q.h - 10, q.h + l0 / 3, q.h + 2 * l0 / 3], elemento: "Sapata", traspasse: l0 }));
    }
    var tabela = C ? C.tabelaAco(pos) : null;
    return { posicoes: pos, tabela: tabela, ganchos: { A: pA, B: pB } };
  }

  var FundSapata = { calcular: calcular, pressoes: pressoes, alemDaSecao: alemDaSecao, coefK: coefK, wpRet: wpRet };
  global.FundSapata = FundSapata;
  if (typeof module !== "undefined" && module.exports) module.exports = FundSapata;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
