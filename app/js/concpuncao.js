/* =====================================================================
 * concpuncao.js — PUNÇÃO em laje lisa ou cogumelo, pilar interno, de borda e de canto, com momento e com armadura de
 * conectores ou estribos (NBR 6118 19.5). Motor PURO (ES5). Cálculo de apoio — o engenheiro responsável confere e
 * assina (ART).
 * Conferido (tools/test-conc-puncao.js) com o exemplo de pilar interno de 20×30 cm publicado em monografia da UFMG
 * (repositorio.ufmg.br/bitstream/1843/45313): u e Wp nos três contornos e as tensões em C, C' e C''. Borda e canto saem
 * da definição Wp = ∮|e|·dℓ sobre os contornos da norma: NÃO foram comparados com exemplo resolvido.
 *
 *   ConcPuncao.calcular({ posicao "interno"|"borda"|"canto", forma "ret"|"circ",
 *       c1 (cm; na borda, o lado PERPENDICULAR à borda), c2, D (circular), N (kN), M1 (kN·m, no plano de c1),
 *       M2 (kN·m, no plano de c2), h, cob (cm), d (opcional), Asx, Asy (cm²/m, negativa sobre o pilar), fck,
 *       furo (cm perdidos no contorno C' por abertura), tipoArm "conector"|"estribo", AsInf (cm², barras de baixo
 *       que atravessam o pilar) })
 *   SINAL (só na borda e no canto): positivo é o momento do vão interno, que traciona a laje em cima, na face de dentro
 *   do pilar; negativo é o sentido contrário e perde o alívio FSd·e* do contorno reduzido.
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var PI = Math.PI, BITOLAS = [6.3, 8, 10, 12.5, 16];
  function area(phi) { return PI * phi * phi / 400; }

  /* coeficiente K da Tabela 19.2 (parcela do momento que passa por cisalhamento) */
  function coefK(r) {
    var T = [[0.5, 0.45], [1, 0.6], [2, 0.7], [3, 0.8]], i;
    if (r <= 0.5) return 0.45;
    for (i = 1; i < T.length; i++) if (r <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (r - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
    return 0.8;
  }

  /* o contorno a `a` cm do pilar: perímetro u e, para cada verificação, os termos de momento {eixo, K, Wp, estar} */
  function contorno(g, a, d) {
    var c1 = g.c1, c2 = g.c2;
    if (g.forma === "circ") return { u: PI * (g.D + 2 * a), termos: [[{ eixo: "R", K: 0.6, Wp: Math.pow(g.D + 2 * a, 2), estar: 0 }]] };
    if (g.posicao === "interno") return { u: 2 * (c1 + c2) + 2 * PI * a, termos: [[
      { eixo: "1", K: coefK(c1 / c2), Wp: c1 * c1 / 2 + c1 * c2 + 2 * a * c2 + 4 * a * a + PI * a * c1, estar: 0 },
      { eixo: "2", K: coefK(c2 / c1), Wp: c2 * c2 / 2 + c1 * c2 + 2 * a * c1 + 4 * a * a + PI * a * c2, estar: 0 }]] };
    var r1 = Math.min(1.5 * d, 0.5 * c1), r2 = Math.min(1.5 * d, 0.5 * c2), arco = function (c) { return PI * a * c / 4 + a * a; }; /* ∫ (c/2 + a·senθ)·a dθ */
    if (g.posicao === "borda") {
      var u = 2 * r1 + c2 + PI * a, e1 = (2 * r1 * (c1 / 2 - r1 / 2) + 2 * arco(c1) + c2 * (c1 / 2 + a)) / u;
      return { u: u, termos: [[
        { eixo: "1", K: coefK(c1 / c2), Wp: c1 * c1 / 2 + c1 * c2 / 2 + c2 * a + 2 * a * a + PI * a * c1 / 2, estar: e1 },
        { eixo: "2", K: coefK(c2 / (2 * c1)), Wp: c2 * c2 / 4 + c1 * c2 + 2 * a * c1 + 2 * a * a + PI * a * c2 / 2, estar: 0 }]] };
    }
    var uc = r1 + r2 + PI * a / 2;
    var ex = (r1 * (c1 / 2 - r1 / 2) + arco(c1) + r2 * (c1 / 2 + a)) / uc, ey = (r2 * (c2 / 2 - r2 / 2) + arco(c2) + r1 * (c2 / 2 + a)) / uc;
    /* canto: cada borda é verificada separada, sem somar os momentos */
    return { u: uc, termos: [
      [{ eixo: "1", K: coefK(c1 / c2), Wp: c1 * c1 / 4 + c1 * c2 / 2 + a * c2 + a * a + PI * a * c1 / 4, estar: ex }],
      [{ eixo: "2", K: coefK(c2 / c1), Wp: c2 * c2 / 4 + c1 * c2 / 2 + a * c1 + a * a + PI * a * c2 / 4, estar: ey }]] };
  }

  /* τSd (kN/cm²) no contorno: a pior das verificações. FSd em kN, momentos em kN·cm */
  function tensao(g, a, d, FSd, M, perda) {
    var c = contorno(g, a, d), u = c.u * (1 - (perda || 0)), pior = null;
    c.termos.forEach(function (lista) {
      var tau = FSd / (u * d), det = [];
      lista.forEach(function (t) {
        var Ms = t.eixo === "R" ? Math.sqrt(M[0] * M[0] + M[1] * M[1]) : M[t.eixo === "1" ? 0 : 1], Msd = t.estar > 0 ? Ms : Math.abs(Ms);
        /* na borda e no canto o contorno reduzido já tem excentricidade: desconta FSd·e*, sem ficar negativo.
           ⚠ só o momento no sentido normal (vão interno puxando a laje, positivo) tem esse alívio. O contrário SOMA FSd·e*:
           com Math.abs, um momento invertido ganhava desconto que não existe */
        var liq = Msd >= 0 ? Math.max(0, Msd - FSd * t.estar) : -Msd + FSd * t.estar, parc = t.K * liq / (t.Wp * d);
        tau += parc; det.push({ eixo: t.eixo, K: t.K, Wp: t.Wp, estar: t.estar, MSd: Msd, liquido: liq, tau: parc });
      });
      if (!pior || tau > pior.tau) pior = { tau: tau, u: u, termos: det, a: a };
    });
    return pior;
  }

  function calcular(e) {
    e = e || {};
    var N = NC(), posicao = e.posicao || "interno", forma = e.forma || "ret", Nk = num(e.N, 0), h = num(e.h, 0), fck = num(e.fck, 25);
    var c1 = num(e.c1, 0), c2 = num(e.c2, 0), D = num(e.D, 0), Asx = num(e.Asx, 0), Asy = num(e.Asy, 0), cob = num(e.cob, 2.5);
    if (forma === "circ") { if (!(D > 0)) return N.invalido("puncao", "Informe o diâmetro do pilar."); if (posicao !== "interno") return N.invalido("puncao", "Pilar circular de borda ou canto não é tratado: use a seção retangular equivalente."); }
    else if (!(c1 > 0 && c2 > 0)) return N.invalido("puncao", "Informe os dois lados do pilar.");
    if (!(Nk > 0)) return N.invalido("puncao", "Informe a força normal que a laje entrega ao pilar.");
    if (!(h > 0)) return N.invalido("puncao", "Informe a espessura da laje (no capitel, se houver).");
    if (!(Asx > 0 && Asy > 0)) return N.invalido("puncao", "Informe a armadura de flexão sobre o pilar nas duas direções (cm²/m): a resistência depende dela.");
    if (!(fck >= 20 && fck <= 50)) return N.invalido("puncao", "fck fora do intervalo do motor (C20 a C50).");
    var d = num(e.d, 0) || h - cob - 1.25; if (!(d > 3)) return N.invalido("puncao", "Altura útil pequena demais.");
    var gf = 1.4, FSd = gf * Nk, M = [gf * num(e.M1, 0) * 100, gf * num(e.M2, 0) * 100], furo = Math.max(0, num(e.furo, 0));
    var g = { posicao: posicao, forma: forma, c1: c1, c2: c2, D: D }, a2 = 2 * d, perda = furo > 0 ? Math.min(0.9, furo / contorno(g, a2, d).u) : 0;
    var rho = Math.min(0.02, Math.sqrt((Asx / (100 * d)) * (Asy / (100 * d)))), ke = Math.min(2, 1 + Math.sqrt(20 / d));
    var fcd = fck / 1.4, tRd2 = 0.27 * (1 - fck / 250) * fcd / 10, tRd1 = 0.13 * ke * Math.pow(100 * rho * fck, 1 / 3) / 10;
    var C = tensao(g, 0, d, FSd, M, 0), Cl = tensao(g, a2, d, FSd, M, perda);
    var res = N.novo("puncao");
    res.norma("ABNT NBR 6118 (19.5)");
    res.premissa("Pilar", (forma === "circ" ? "circular Ø " + fmt(D, 0) : fmt(c1, 0) + " × " + fmt(c2, 0)) + " cm, " + { interno: "interno", borda: "de borda", canto: "de canto" }[posicao], "projetista");
    res.premissa("Altura útil d", fmt(d, 1) + " cm" + (num(e.d, 0) ? "" : " (h − cobrimento − 1,25)"), num(e.d, 0) ? "projetista" : "adotado");
    res.premissa("Taxa de flexão ρ = √(ρx·ρy)", fmt(100 * rho, 3) + " % (limite 2 %)", "NBR 6118 19.5.3.2");
    res.premissa("Força de cálculo", "FSd = 1,4·N = " + fmt(FSd, 0) + " kN, sem descontar a carga dentro do contorno (a favor da segurança)", "NBR 6118");
    if (posicao !== "interno") res.premissa("Sentido do momento", "positivo = do vão interno (traciona a laje em cima, na face de dentro do pilar); negativo = contrário, sem o alívio FSd·e*", "NBR 6118 19.5.2.3 e 19.5.2.4");
    if (posicao !== "interno") res.pendencia("Borda e canto: contornos e Wp calculados pela definição, sem comparação com exemplo resolvido.");
    res.ver("Compressão diagonal no contorno C (face do pilar)", C.tau * 10, tRd2 * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.1" });
    var precisa = Cl.tau > tRd1 + 1e-12, arm = null, Cll = null;
    if (!precisa) res.ver("Punção no contorno C' (2d), sem armadura", Cl.tau * 10, tRd1 * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.2" });
    else {
      var tipo = e.tipoArm === "estribo" ? "estribo" : "conector", fywd = tipo === "estribo" ? 25 : 30; /* kN/cm² */
      var sr = Math.floor(0.75 * d * 2) / 2, s0 = Math.floor(0.5 * d * 2) / 2, tc = 0.10 * ke * Math.pow(100 * rho * fck, 1 / 3) / 10;
      var AswNec = Math.max(0, Cl.tau - tc) * Cl.u * d * sr / (1.5 * d * fywd);
      res.premissa("Armadura de punção", (tipo === "estribo" ? "estribos" : "conectores (studs)") + ", fywd = " + fywd * 10 + " MPa (sem o aumento permitido em laje espessa)", "NBR 6118 19.4.2");
      var nl = 3, rl, i, esc = null;
      while (nl <= 40) { rl = s0 + (nl - 1) * sr; if (tensao(g, rl + a2, d, FSd, M, perda).tau <= tRd1) break; nl++; }
      if (nl > 40) res.ver("Contorno C'' além da armadura", tensao(g, rl + a2, d, FSd, M, perda).tau * 10, tRd1 * 10, "MPa", { obs: "a armadura não resolve: aumente a laje, o pilar ou use capitel" });
      else {
        var uUlt = contorno(g, rl, d).u, nMin = Math.max(posicao === "interno" ? 8 : posicao === "borda" ? 6 : 4, Math.ceil(uUlt / (2 * d)));
        for (i = 0; i < BITOLAS.length; i++) {
          var n = Math.max(nMin, Math.ceil(AswNec / area(BITOLAS[i]) - 1e-9));
          esc = { phi: BITOLAS[i], porLinha: n, Asw: n * area(BITOLAS[i]) };
          if (contorno(g, s0, d).u / n >= 4) break;
        }
        Cll = tensao(g, rl + a2, d, FSd, M, perda);
        var tRd3 = tc + 1.5 * (d / sr) * esc.Asw * fywd / (Cl.u * d);
        arm = { tipo: tipo, phi: esc.phi, porLinha: esc.porLinha, linhas: nl, s0: s0, sr: sr, Asw: esc.Asw, AswNec: AswNec, rUltima: rl, tauRd3: tRd3 * 10, total: nl * esc.porLinha, comprimento: Math.max(5, h - 2 * cob) };
        res.ver("Punção no contorno C' (2d), com armadura", Cl.tau * 10, tRd3 * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.3" });
        res.ver("Contorno C'' (2d além da última linha), sem armadura", Cll.tau * 10, tRd1 * 10, "MPa", { norma: "NBR 6118", item: "19.5.3.4" });
        res.ver("Espaçamento das barras na primeira linha", 4, contorno(g, s0, d).u / esc.porLinha, "cm", { soAviso: true, fonte: "folga mínima adotada para montar" });
        res.ver("Espaçamento na última linha (se ≤ 2d)", uUlt / esc.porLinha, 2 * d, "cm", { norma: "NBR 6118", item: "20.4" });
      }
    }
    var AsNec = 1.5 * 1.2 * Nk / (50 / 1.15), AsInf = num(e.AsInf, 0);
    if (AsInf > 0) res.ver("Colapso progressivo: barras inferiores pelo pilar (fyd·As ≥ 1,5·FSd)", AsNec, AsInf, "cm²", { norma: "NBR 6118", item: "19.5.4", fonte: "FSd com γf = 1,2; soma das faces atravessadas" });
    else res.pendencia("Colapso progressivo: precisam atravessar o pilar " + fmt(AsNec, 2) + " cm² de barras inferiores ancoradas (soma das faces). Informe o que há para conferir.");
    res.ver("Espessura mínima da laje lisa", 16, h, "cm", { soAviso: true, fonte: "NBR 6118 13.2.4.1 (16 cm lisa; 14 cm cogumelo) — valor não conferido no texto" });
    res.pendencia("Se a estabilidade do edifício depender da laje lisa, a norma pede armadura de punção mesmo sem necessidade: não conferido.");
    res.pendencia("A armadura de flexão e a flecha da laje não são calculadas aqui.");
    return res.fechar({ assinatura: N.assinatura(e), posicao: posicao, forma: forma, geo: g, d: d, h: h, cob: cob, FSd: FSd, M: M, rho: rho, ke: ke, tauRd1: tRd1 * 10, tauRd2: tRd2 * 10,
      C: C, Cl: Cl, Cll: Cll, armadura: arm, precisaArmadura: precisa, AsColapso: AsNec, N: Nk, fck: fck });
  }

  var ConcPuncao = { calcular: calcular, contorno: contorno, tensao: tensao, coefK: coefK };
  global.ConcPuncao = ConcPuncao;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcPuncao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
