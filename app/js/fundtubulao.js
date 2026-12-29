/* =====================================================================
 * fundtubulao.js — TUBULÃO a céu aberto com base alargada (circular ou falsa elipse). Motor PURO (ES5).
 *
 *   FundTubulao.calcular({ N (kN, no topo), sigma (kPa, na cota da base, do laudo), L (m, profundidade da base),
 *       pilar:{ap, bp} (cm), fuste (cm; 0 = calcular), B (cm; base falsa elipse com esta largura; 0 = circular),
 *       fck, pesoProprio (bool), phi (mm), M (kN·m, resultante no topo), Hh (kN, horizontal no topo), kh (kN/m³, do laudo;
 *       0 = sem reação lateral), khPerfil: "constante" | "crescente" (kh = nh·z/D), momento (bool antigo: só avisa) })
 *
 * COM MOMENTO OU FORÇA HORIZONTAL (28/12/2026):
 *  - fuste = viga sobre apoios elásticos (Winkler), k(z) = kh(z)·D. O pé é calculado nos DOIS extremos (livre para
 *    girar e engastado) e vale o pior de cada ponto: assim não se precisa do coeficiente vertical da base.
 *  - sem kh, o solo lateral não ajuda: M(z) = M + H·z e tudo chega à base (a favor da segurança).
 *  - M e H são somados no mesmo sentido (pior caso).
 *  - armadura do fuste pela flexo-compressão da seção circular (parábola-retângulo, NBR 6118 17.2.2), γc = 2,2
 *    (NBR 6122, projeto de revisão, Tabela 4). Cortante e 2ª ordem NÃO são verificados: viram pendência.
 *
 * Regras numéricas e de onde vêm (⚠ não trocar sem a fonte na mão):
 *  - NBR 6122, PROJETO DE REVISÃO em consulta pública (2018) — o texto final de 2019 não foi lido:
 *    base com no máximo 1,8 m, rodapé de 20 cm, β ≥ 60°; fuste não encamisado sem armadura abaixo de 5 MPa de
 *    tensão média; armadura mínima 0,4 % em 3 m (Tabela 4).
 *  - NR-18 (texto vigente no gov.br): escavação manual com Ø mínimo 0,90 m, profundidade máxima 15 m,
 *    encamisamento em toda a extensão, sondagem acima de 3 m; tubulão a ar comprimido proibido.
 *  - Área da base = carga / σadm e volume da base: prática de Alonso, "Exercícios de fundações".
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function acima5(v) { return Math.ceil(v / 5 - 1e-9) * 5; }

  var LIM = { fusteMin: 90, profMax: 15, baseMaxCm: 180, rodapeCm: 20, sigmaSemArmaduraMPa: 5, asMinFrac: 0.004, compArmM: 3, betaGraus: 60 };

  /* área (cm²) de uma base: círculo de diâmetro B mais um trecho reto x */
  function areaBase(B, x) { return Math.PI * B * B / 4 + B * x; }

  /* contorno da base em planta, com a MESMA ordem de pontos do círculo do fuste (o tronco liga um ao outro) */
  function contorno(B, x, n) {
    var out = [], i, m = n || 32;
    for (i = 0; i < m; i++) { var a = 2 * Math.PI * (i + 0.5) / m, c = Math.cos(a), s = Math.sin(a); out.push([B / 2 * c + (c >= 0 ? x / 2 : -x / 2), B / 2 * s]); }
    return out;
  }

  /* módulo secante do concreto, MPa (NBR 6118 8.2.8, agregado de granito αE = 1,0) — a conferir no texto */
  function ecs(fck) { return Math.min(1, 0.8 + 0.2 * fck / 80) * 5600 * Math.sqrt(fck); }

  /* FUSTE NO SOLO: viga de Euler sobre molas (elementos finitos). Unidades: m, kN. q = { L, D, EI (kN·m²), kh, perfil,
     H, M, engastado (rotação do pé presa), n }. Momento e força no topo no mesmo sentido. */
  function lateral(q) {
    var n = q.n || 200, l = q.L / n, N = 2 * (n + 1), K = [], f = [], i, a, b, khz = function (z) { return q.perfil === "crescente" ? q.kh * z / q.D : q.kh; };
    for (i = 0; i < N; i++) { K.push([0, 0, 0, 0]); f.push(0); }   /* banda superior: K[i][j−i], j−i ≤ 3 */
    var c = q.EI / (l * l * l), ke = [[12, 6 * l, -12, 6 * l], [6 * l, 4 * l * l, -6 * l, 2 * l * l], [-12, -6 * l, 12, -6 * l], [6 * l, 2 * l * l, -6 * l, 4 * l * l]];
    for (i = 0; i < n; i++) for (a = 0; a < 4; a++) for (b = a; b < 4; b++) K[2 * i + a][b - a] += c * ke[a][b];
    var mola = []; for (i = 0; i <= n; i++) { mola.push(khz(i * l) * q.D * (i === 0 || i === n ? l / 2 : l)); K[2 * i][0] += mola[i]; }
    f[0] = q.H; f[1] = -q.M;
    if (q.engastado) { var r = N - 1; for (a = 1; a < 4; a++) if (r - a >= 0) K[r - a][a] = 0; K[r] = [1, 0, 0, 0]; f[r] = 0; }
    /* Gauss na banda (matriz positiva definida: não precisa trocar linhas) */
    for (i = 0; i < N; i++) for (a = 1; a < 4 && i + a < N; a++) { var m = K[i][a] / K[i][0]; if (!m) continue; for (b = a; b < 4; b++) K[i + a][b - a] -= m * K[i][b]; f[i + a] -= m * f[i]; }
    var u = []; for (i = N - 1; i >= 0; i--) { var s = f[i]; for (a = 1; a < 4 && i + a < N; a++) s -= K[i][a] * u[i + a]; u[i] = s / K[i][0]; }
    var pts = [];
    for (i = 0; i <= n; i++) pts.push({ z: i * l, y: u[2 * i], p: khz(i * l) * u[2 * i], M: 0, V: 0 });
    for (i = 0; i < n; i++) {
      var ue = [u[2 * i], u[2 * i + 1], u[2 * i + 2], u[2 * i + 3]], fe = [0, 1, 2, 3].map(function (k) { return c * (ke[k][0] * ue[0] + ke[k][1] * ue[1] + ke[k][2] * ue[2] + ke[k][3] * ue[3]); });
      pts[i].M = Math.max(pts[i].M, Math.abs(fe[1])); pts[i + 1].M = Math.max(pts[i + 1].M, Math.abs(fe[3]));
      pts[i].V = Math.max(pts[i].V, Math.abs(fe[0])); pts[i + 1].V = Math.max(pts[i + 1].V, Math.abs(fe[2]));
    }
    return pts;
  }

  /* envoltória do fuste: com kh, pé livre e pé engastado; sem kh, balanço com o solo sem ajudar */
  function esforcosFuste(q) {
    var pts, i;
    if (!(q.kh > 0)) {
      pts = []; for (i = 0; i <= 100; i++) { var z = q.L * i / 100; pts.push({ z: z, y: null, p: 0, M: q.M + q.H * z, V: q.H }); }
      return { pts: pts, Mbase: q.M + q.H * q.L, comSolo: false };
    }
    var livre = lateral(q), o = {}, k; for (k in q) o[k] = q[k]; o.engastado = true;
    var eng = lateral(o);
    pts = livre.map(function (p, j) { var g = eng[j]; return { z: p.z, y: Math.abs(p.y) >= Math.abs(g.y) ? p.y : g.y, p: Math.abs(p.p) >= Math.abs(g.p) ? p.p : g.p, M: Math.max(p.M, g.M), V: Math.max(p.V, g.V) }; });
    return { pts: pts, Mbase: eng[eng.length - 1].M, comSolo: true };
  }

  /* SEÇÃO CIRCULAR: esforços resistentes para a linha neutra x (cm, a partir da borda comprimida). D cm; barras no raio
     rs; fcd, fyd em kN/cm². Compressão positiva; M em torno do centro, kN·cm. Parábola-retângulo, εc2 = 2 ‰, εcu = 3,5 ‰. */
  function secaoX(x, D, n, A1, rs, fcd, fyd, giro) {
    var r = D / 2, Es = 21000, dt = r + rs, x23 = 3.5 / 13.5 * dt, i;
    var etop = x <= x23 ? 0.010 * x / (dt - x) : (x <= D ? 0.0035 : 0.002 * x / (x - 3 / 7 * D));
    function eps(y) { return etop * (x - y) / x; }
    function sc(e) { return e <= 0 ? 0 : (e >= 0.002 ? 0.85 * fcd : 0.85 * fcd * (1 - Math.pow(1 - e / 0.002, 2))); }
    var N = 0, M = 0, NF = 400, h = D / NF;
    for (i = 0; i < NF; i++) { var y = (i + 0.5) * h, w = 2 * Math.sqrt(Math.max(0, r * r - (r - y) * (r - y))), F = sc(eps(y)) * w * h; N += F; M += F * (r - y); }
    for (i = 0; i < n; i++) {
      var a = 2 * Math.PI * i / n + (giro || 0), yb = r - rs * Math.cos(a), e = eps(yb), ss = Math.max(-fyd, Math.min(fyd, Es * e)), Fs = (ss - sc(e)) * A1;
      N += Fs; M += Fs * (r - yb);
    }
    return { N: N, M: M };
  }
  /* momento resistente (kN·m) para a força normal N (kN, de cálculo): o pior de duas posições das barras */
  function momentoResistente(N, D, n, phi, rs, fcd, fyd) {
    var A1 = Math.PI * Math.pow(phi / 10, 2) / 4;
    return Math.min.apply(null, [0, Math.PI / n].map(function (giro) {
      var lo = 1e-3, hi = 100 * D, k;
      if (secaoX(hi, D, n, A1, rs, fcd, fyd, giro).N < N) return 0;
      for (k = 0; k < 60; k++) { var md = (lo + hi) / 2; if (secaoX(md, D, n, A1, rs, fcd, fyd, giro).N < N) lo = md; else hi = md; }
      return Math.max(0, secaoX(hi, D, n, A1, rs, fcd, fyd, giro).M / 100);
    }));
  }
  var COB = 7;   /* cobrimento do fuste, cm: escolha do OrçaPRO (contra o solo) */
  function raioBarras(F, phi) { return F / 2 - COB - 0.63 - phi / 20; }
  /* menor número de barras que resiste; null se não couber (4 % da seção ou vão livre mínimo) */
  function armarFuste(F, phi, fck, Nsds, Msd) {
    var Ac = Math.PI * F * F / 4, A1 = Math.PI * Math.pow(phi / 10, 2) / 4, rs = raioBarras(F, phi), livre = Math.max(2.5, phi / 10);
    var n0 = Math.max(6, Math.ceil(LIM.asMinFrac * Ac / A1 - 1e-9)), nMax = Math.min(Math.floor(0.04 * Ac / A1), Math.floor(2 * Math.PI * rs / (phi / 10 + livre)));
    var fcd = fck / 10 / 2.2, fyd = 50 / 1.15, n, ult = null;
    for (n = n0; n <= nMax; n++) {
      ult = pior(n);
      if (ult.ok) return ult;
    }
    return ult || pior(n0);
    function pior(n) {
      var p = Nsds.map(function (q) { return { N: q, MSd: Msd(q), MRd: momentoResistente(q, F, n, phi, rs, fcd, fyd) }; }).sort(function (a, b) { return (a.MRd - a.MSd) - (b.MRd - b.MSd); })[0];
      return { ok: p.MRd >= p.MSd - 1e-6, n: n, As: n * A1, MSd: p.MSd, MRd: p.MRd, NSd: p.N };
    }
  }
  /* seção da base para momento: módulo resistente na direção mais fraca (cm³) */
  function moduloBase(D, x) { return (Math.PI * Math.pow(D, 4) / 64 + x * Math.pow(D, 3) / 12) / (D / 2); }

  function calcular(e) {
    e = e || {};
    var C = NC(), N = num(e.N, 0), sigma = num(e.sigma, 0), L = num(e.L, 0), pil = e.pilar || {}, ap = num(pil.ap, 0), bp = num(pil.bp, 0), fck = num(e.fck, 25), B = num(e.B, 0), phi = num(e.phi, 16);
    if (!(N > 0)) return C.invalido("tubulao", "Informe a carga do pilar no topo do tubulão.");
    if (!(sigma > 0)) return C.invalido("tubulao", "Informe a tensão admissível do solo na cota da base (do laudo).");
    if (!(L > 0)) return C.invalido("tubulao", "Informe a profundidade da base.");
    var pp = e.pesoProprio !== false, gama = 25;
    /* fuste: o menor múltiplo de 5 cm que respeita a NR-18 e fica abaixo da tensão sem armadura */
    /* ⚠ a seção crítica do fuste é o pé dele: a tensão leva o peso do próprio fuste (γ·L), senão um tubulão fundo passa acima do limite */
    var phiMin = acima5(Math.max(LIM.fusteMin, Math.sqrt(4 * N / (Math.PI * Math.max(500, LIM.sigmaSemArmaduraMPa * 1000 - (pp ? gama * L : 0)))) * 100));
    var F = num(e.fuste, 0) || phiMin;
    if (F < 30 || F > 400) return C.invalido("tubulao", "Diâmetro do fuste fora do razoável.");
    var M = Math.abs(num(e.M, 0)), Hh = Math.abs(num(e.Hh, 0)), flex = M > 0 || Hh > 0, kh = Math.max(0, num(e.kh, 0)), perfil = e.khPerfil === "crescente" ? "crescente" : "constante";
    var esf = null, arm = null, Mmax = 0, zMmax = 0;
    function flexao(F) {
      var D = F / 100, EI = ecs(fck) * 1000 * Math.PI * Math.pow(D, 4) / 64;
      var es = esforcosFuste({ L: L, D: D, EI: EI, kh: kh, perfil: perfil, H: Hh, M: M }), mm = 0, zm = 0;
      es.pts.forEach(function (p) { if (p.M > mm) { mm = p.M; zm = p.z; } });
      /* N de cálculo sem e com o peso do fuste acima da seção; momento mínimo de 1ª ordem (NBR 6118 11.3.3.4.3) */
      /* ⚠ 1,0·N entra sempre: a compressão AJUDA a seção pouco comprimida, e a normal permanente favorável não leva 1,4
         (NBR 6118, Tabela 11.1). Só com 1,4·N o fuste saía com aço de menos. O outro extremo é o pé, com o peso todo */
      var Nsds = [N, 1.4 * N]; if (pp) Nsds.push(1.4 * (N + gama * Math.PI * D * D / 4 * L));
      var a = armarFuste(F, phi, fck, Nsds, function (q) { return Math.max(1.4 * mm, q * (1.5 + 0.03 * F) / 100); });
      return { es: es, Mmax: mm, zMmax: zm, arm: a };
    }
    if (flex) {
      var fx = flexao(F);
      /* sem diâmetro informado: o fuste cresce até a armadura caber */
      if (!num(e.fuste, 0)) while (!fx.arm.ok && F + 5 <= 300) { F += 5; fx = flexao(F); }
      esf = fx.es; arm = fx.arm; Mmax = fx.Mmax; zMmax = fx.zMmax;
    }
    var Af = Math.PI * F * F / 4, D = 0, x = 0, H = 0, Hc = 0, Ab = Af, vb = 0, vf = 0, W = 0, reqMax = 0, ite;
    for (ite = 0; ite < 30; ite++) {
      var req = reqMax = Math.max(reqMax, (N + W) / sigma * 1e4);   /* cm²; só cresce, para o arredondamento de 5 cm não oscilar */
      if (req <= Af) { D = F; x = 0; Ab = Af; Hc = 0; H = 0; }
      else if (B > 0) {
        D = B; x = Math.max(0, (req - Math.PI * B * B / 4) / B); x = acima5(x);
        if (x === 0) { D = Math.max(F, acima5(Math.sqrt(4 * req / Math.PI))); }
        Ab = areaBase(D, x);
      } else { D = acima5(Math.sqrt(4 * req / Math.PI)); x = 0; Ab = areaBase(D, 0); }
      /* com momento na base: alarga até não descolar e a borda ficar em até 1,3·σadm */
      if (flex) {
        if (D < F) D = F;
        var g2 = 0;
        while (g2++ < 200 && D < 600) {
          var sm = (N + W) / (areaBase(D, x) / 1e4), dm = esf.Mbase / (moduloBase(D, x) / 1e6);
          if (sm + dm <= 1.3 * sigma && sm - dm >= -1e-9) break;
          if (B > 0) x += 5; else D += 5;
          if (x > 1.5 * D) break;
        }
        Ab = areaBase(D, x);
      }
      if (D > F || x > 0) { Hc = Math.max(0, (Math.max(D + x, D) - F) / 2) * Math.tan(LIM.betaGraus * Math.PI / 180); H = acima5(Hc + LIM.rodapeCm); Hc = H - LIM.rodapeCm; }
      vb = H > 0 ? (Ab * LIM.rodapeCm + Hc / 3 * (Ab + Af + Math.sqrt(Ab * Af))) / 1e6 : 0;
      vf = Af * Math.max(0, L * 100 - H) / 1e6;
      var novo = pp ? gama * (vb + vf) : 0;
      if (Math.abs(novo - W) < 0.5) { W = novo; break; }
      W = novo;
    }
    var sBase = (N + W) / (Ab / 1e4), sFuste = (N / (Af / 1e4) + (pp ? gama * Math.max(0, L - H / 100) : 0)) / 1000;
    var dM = flex ? esf.Mbase / (moduloBase(D, x) / 1e6) : 0, sMaxB = sBase + dM, sMinB = sBase - dM;
    var res = C.novo("tubulao");
    res.norma("ABNT NBR 6122 (critérios do projeto de revisão em consulta pública)").norma("NR-18");
    res.premissa("Tubulão", "a céu aberto, escavação manual, concreto C" + fck, "projetista");
    res.premissa("Tensão admissível do solo", fmt(sigma, 0) + " kPa na cota da base", "laudo de sondagem");
    res.premissa("Carga na base", fmt(N, 0) + " kN do pilar" + (pp ? " + " + fmt(W, 0) + " kN de peso próprio" : " (peso próprio não somado)"), pp ? "a favor da segurança" : "projetista");
    res.premissa("Atrito lateral", "não considerado", "OrçaPRO");
    res.premissa("Base", "tronco de cone com β = 60° acima do rodapé de 20 cm", "NBR 6122 (projeto de revisão), 8.2.3.6.1");
    res.ver("Tensão no solo sob a base", sBase, sigma, "kPa", { fonte: "σ = carga / área da base" });
    res.ver("Tensão média no fuste" + (flex ? "" : " sem armadura"), sFuste, LIM.sigmaSemArmaduraMPa, "MPa", { norma: "NBR 6122", item: "Tabela 4", fonte: pp ? "no pé do fuste, com o peso dele" : "", soAviso: flex, obs: sFuste > LIM.sigmaSemArmaduraMPa ? (flex ? "a armadura abaixo foi calculada pela NBR 6118" : "aumente o fuste (o fuste armado não é calculado aqui)") : "" });
    res.ver("Diâmetro mínimo do fuste (escavação manual)", LIM.fusteMin, F, "cm", { norma: "NR-18", item: "18.7.2.17" });
    res.ver("Profundidade máxima (escavação manual)", L, LIM.profMax, "m", { norma: "NR-18", item: "18.7.2.16" });
    res.ver("Altura da base", H, LIM.baseMaxCm, "cm", { norma: "NBR 6122", item: "8.2.3.6.1", obs: H > LIM.baseMaxCm ? "aumente o fuste ou divida a carga em dois tubulões" : "" });
    res.ver("Base menor que o fuste enterrado", H / 100, L, "m", { obs: "a base precisa caber na profundidade" });
    if (x > 0) res.ver("Falsa elipse (A+B)/B", (x + D) / D, 2.5, "", { fonte: "Alonso", soAviso: true });
    if (ap > 0 && bp > 0) res.ver("Pilar dentro do fuste (diagonal)", Math.sqrt(ap * ap + bp * bp), F, "cm", { soAviso: true, obs: "se não couber, use bloco de transição" });
    res.pendencia("Liberar o solo da base com inspeção de profissional habilitado antes de concretar.");
    res.pendencia("NR-18: encamisamento em toda a extensão" + (L > 3 ? ", sondagem ou estudo geotécnico" : "") + " e plano de resgate.");
    res.pendencia("Critérios da NBR 6122 lidos no projeto de revisão (2018): conferir no texto publicado.");
    res.pendencia("Recalque: conferir com o laudo.");
    if (e.momento && !flex) res.pendencia("Momento ou força horizontal no topo NÃO considerados: verificar o tubulão à flexão.");
    var mom = null;
    if (flex) {
      var Vmax = 0, pmax = 0, zp = 0, y0 = esf.comSolo ? esf.pts[0].y : null;
      esf.pts.forEach(function (p) { if (p.V > Vmax) Vmax = p.V; if (Math.abs(p.p) > pmax) { pmax = Math.abs(p.p); zp = p.z; } });
      res.premissa("Cargas no topo", "M = " + fmt(M, 1) + " kN·m e H = " + fmt(Hh, 1) + " kN, somados no mesmo sentido", "pior caso");
      res.premissa("Solo lateral", esf.comSolo ? (perfil === "crescente" ? "kh = nh·z/D, nh = " : "kh constante = ") + fmt(kh, 0) + " kN/m³; pé livre e pé engastado, vale o pior" : "não considerado: todo o momento chega à base", esf.comSolo ? "laudo / projetista" : "a favor da segurança");
      res.premissa("Armadura do fuste", "flexo-compressão da seção circular; γf 1,4, γc 2,2, γs 1,15; CA-50; cobrimento " + COB + " cm; força normal com 1,0 (favorável) e 1,4: vale o pior", "NBR 6118 17.2.2 e 11.7; NBR 6122 (projeto de revisão), Tabela 4");
      if (esf.comSolo) res.premissa("Módulo do concreto", "Ecs = " + fmt(ecs(fck), 0) + " MPa", "NBR 6118 8.2.8 — a conferir");
      res.ver("Flexo-compressão do fuste", arm.MSd, arm.MRd, "kN·m", { norma: "NBR 6118", item: "17.2.2", fonte: "N de cálculo = " + fmt(arm.NSd, 0) + " kN", obs: arm.MSd > arm.MRd ? "a armadura não cabe (4 % ou vão livre): aumente o fuste" : "" });
      res.ver("Borda comprimida da base (σmax)", sMaxB, 1.3 * sigma, "kPa", { fonte: "σ = N/A + M/W na direção mais fraca; 1,3·σadm como na sapata com momento", ressalva: sMaxB > sigma * (1 + 1e-6) });
      res.ver("Base sem descolar (momento na base)", dM, sBase, "kPa", { fonte: "M/W ≤ N/A" });
      if (esf.comSolo) res.pendencia("Pressão lateral no solo de até " + fmt(pmax, 0) + " kPa a " + fmt(zp, 2) + " m: conferir com o empuxo passivo do laudo (NBR 6122 pede considerar a plastificação do solo).");
      else res.pendencia("Informe o coeficiente de reação horizontal do laudo (kh ou nh) para o solo lateral ajudar; sem ele o momento na base fica alto.");
      res.pendencia("Cortante no fuste NÃO verificado: VSd = " + fmt(1.4 * Vmax, 0) + " kN.");
      res.pendencia("Efeitos de 2ª ordem e flambagem no trecho sem apoio do solo não verificados.");
      mom = { M: M, H: Hh, Mmax: Mmax, zMmax: zMmax, Mbase: esf.Mbase, Vmax: Vmax, pmax: pmax, zp: zp, y0mm: y0 == null ? null : y0 * 1000, comSolo: esf.comSolo, kh: kh, perfil: perfil, MSd: arm.MSd, MRd: arm.MRd, NSd: arm.NSd, sMax: sMaxB, sMin: sMinB,
        curva: esf.pts.filter(function (p, i) { return i % (esf.pts.length > 150 ? 4 : 2) === 0; }).map(function (p) { return { z: p.z, M: p.M, p: p.p }; }) };
    }
    if (fck < 25) res.aviso("A Tabela 4 da NBR 6122 (projeto de revisão) pede C25 para CAA I e II.");
    /* sem momento: arranque de 0,4 % no comprimento da Tabela 4; com momento: armadura em todo o fuste */
    var A1 = Math.PI * Math.pow(phi / 10, 2) / 4, n = flex ? arm.n : Math.max(6, Math.ceil(LIM.asMinFrac * Af / A1 - 1e-9)), As = flex ? arm.As : LIM.asMinFrac * Af;
    var comp = flex ? Math.round(L * 100 - COB) : Math.min(LIM.compArmM, L) * 100;
    var passo = flex ? Math.max(5, Math.floor(Math.min(20, 1.2 * phi) / 5 + 1e-9) * 5) : 20, phiE = flex ? Math.max(6.3, phi / 4 > 6.3 ? 8 : 6.3) : 6.3;
    var NA = dep("NativArmadura", "./nativarmadura.js"), raio = raioBarras(F, phi), barras = [], estr = [], i, k;
    for (i = 0; i < n; i++) { var a = 2 * Math.PI * i / n, px = raio * Math.cos(a), pz = raio * Math.sin(a); barras.push([[px, 40, pz], [px, -comp, pz]]); }
    var anel = []; for (k = 0; k <= 32; k++) { var t = 2 * Math.PI * k / 32, r = raio + phi / 20 + phiE / 20; anel.push([r * Math.cos(t), 0, r * Math.sin(t)]); }
    var nEst = Math.floor(comp / passo) + 1;
    for (i = 0; i < nEst; i++) { var y = -Math.min(comp - 3, 5 + i * passo); estr.push(anel.map(function (v) { return [v[0], y, v[2]]; })); }
    var cEst = Math.round(2 * Math.PI * (raio + phi / 20 + phiE / 20) + 30);
    var posicoes = [NA.posicao({ id: "N1", elemento: "tubulão", nome: flex ? "Longitudinal do fuste (flexo-compressão)" : "Arranque (0,4 % do fuste)", phi: phi, pontos: barras[0], copias: barras.map(function (b) { return [b[0][0] - barras[0][0][0], 0, b[0][2] - barras[0][0][2]]; }), comprimentoCm: Math.round(comp + 40) }),
      NA.posicao({ id: "N2", elemento: "tubulão", nome: "Estribo circular c/" + passo, phi: phiE, pontos: estr[0], copias: estr.map(function (b) { return [0, b[0][1] - estr[0][0][1], 0]; }), comprimentoCm: cEst })];
    if (comp + 40 > 1200) res.pendencia("Barras longitudinais passam de 12 m: prever emenda por traspasse.");
    var tabela = dep("ConcDetalhe", "./concdetalhe.js").tabelaAco(posicoes);
    return res.fechar({ assinatura: C.assinatura(e), N: N, W: W, sigma: sigma, sBase: sBase, sFuste: sFuste, dims: { fuste: F, fusteMin: phiMin, D: D, x: x, H: H, Hc: Hc, L: L, Ab: Ab / 1e4, Af: Af / 1e4, rodape: LIM.rodapeCm }, arranque: { n: n, phi: phi, As: As, comp: comp, passo: passo, armado: flex }, momento: mom,
      detalhe: { posicoes: posicoes, tabela: tabela }, quantitativos: { concretoM3: vb + vf, baseM3: vb, fusteM3: vf, escavacaoM3: vb + vf, acoKg: tabela.totalKg } });
  }

  var FundTubulao = { calcular: calcular, contorno: contorno, areaBase: areaBase, lateral: lateral, secaoX: secaoX, momentoResistente: momentoResistente, ecs: ecs, LIM: LIM };
  global.FundTubulao = FundTubulao;
  if (typeof module !== "undefined" && module.exports) module.exports = FundTubulao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
