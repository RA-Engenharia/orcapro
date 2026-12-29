/* =====================================================================
 * concescada.js — ESCADA de concreto armado: lance em laje armada no comprimento (com patamares), lance armado na
 * largura (entre vigas ou paredes) e degraus isolados em balanço. Motor PURO (ES5). Cálculo de apoio — o engenheiro
 * responsável confere e assina (ART).
 *
 * Esquemas e cargas pela apostila "Escadas" de C. P. Machado (FDTE/EPUSP/IPT, 1983; wwwp.feb.unesp.br/pbastos/
 * concreto3/): viga inclinada de vão horizontal entre eixos dos apoios, cargas por m² de projeção horizontal com
 * g = γ·(h/cos α + e/2), degrau isolado com 2,5 kN na ponta. Sobrecarga da NBR 6120:2019 (Tabela 10). Flexão, mínimos
 * e flecha pelo mesmo motor das vigas (js/concviga.js); cortante de laje sem estribo pela NBR 6118 19.4.1.
 *
 * ⚠ Tudo biapoiado (ou em balanço): engastamento nas vigas NÃO é considerado — o momento no vão fica a favor da
 * segurança, e por isso o desenho pede armadura mínima em cima nos apoios.
 *
 *   ConcEscada.calcular({ tipo "longitudinal"|"transversal"|"degraus", e, p (cm), n (espelhos do lance), a, b (patamar
 *       de baixo e de cima, cm, até o eixo do apoio), largura, vao (cm, só transversal; vazio = largura), h, cob (cm),
 *       fck, uso "privativa"|"comum", rev (kN/m²), mureta (kN/m) })
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function VG() { return dep("ConcViga", "./concviga.js"); }
  function cv(k, d) { var X = dep("ConcDadosCalc", "./concdadoscalc.js"); return X ? X.v(k, d) : d; }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  var PI = Math.PI, BITOLAS = [6.3, 8, 10, 12.5];
  function area(phi) { return PI * phi * phi / 400; }
  var GF = 1.4;

  /* viga biapoiada com cargas uniformes por trecho [{x0, x1, p}] (m, kN/m): reações, momento máximo e onde */
  function viga(L, trechos) {
    var Ra = 0, tot = 0, i;
    for (i = 0; i < trechos.length; i++) { var t = trechos[i], Q = t.p * (t.x1 - t.x0); tot += Q; Ra += Q * (L - (t.x0 + t.x1) / 2) / L; }
    var V = Ra, M = 0, Mmax = 0, xm = 0, x = 0;
    for (i = 0; i < trechos.length; i++) {
      var s = trechos[i], len = s.x1 - s.x0;
      if (V > 0 && V - s.p * len <= 0) { var z = V / s.p, m = M + V * z - s.p * z * z / 2; if (m > Mmax) { Mmax = m; xm = x + z; } }
      M += V * len - s.p * len * len / 2; V -= s.p * len; x = s.x1;
      if (M > Mmax) { Mmax = M; xm = x; }
    }
    return { Ra: Ra, Rb: tot - Ra, Mmax: Mmax, x: xm };
  }

  /* barras por metro: a menor bitola que respeita o espaçamento; `smax` em cm */
  function porMetro(As, h, smax) {
    var i, ult = null;
    for (i = 0; i < BITOLAS.length; i++) {
      var phi = BITOLAS[i]; if (phi > 10 * h / 8 + 1e-9) break;
      var s = Math.min(smax, Math.floor(100 * area(phi) / As * 2) / 2);
      ult = { phi: phi, s: s, As: 100 * area(phi) / s };
      if (s >= 7) return ult;
    }
    return ult && ult.s >= 5 ? ult : null;
  }

  function vrd1(mat, bw, d, As) {
    var tRd = cv("lajeVrd1TauCoef", 0.25) * mat.fctd, k = Math.max(1, cv("lajeVrd1KBase", 1.6) - d / 100), r1 = Math.min(cv("lajeVrd1Rho1Max", 0.02), As / (bw * d));
    return tRd * k * (cv("lajeVrd1Coef1", 1.2) + cv("lajeVrd1Coef2", 40) * r1) * bw * d;
  }

  function balancoE(e) { return e.tipo === "degraus"; }
  function calcular(e) {
    var N = NC(), V = VG(); e = e || {};
    var tipo = e.tipo === "transversal" || e.tipo === "degraus" ? e.tipo : "longitudinal";
    var esp = num(e.e, 0), pis = num(e.p, 0), n = Math.round(num(e.n, 0)), a = Math.max(0, num(e.a, 0)), b = Math.max(0, num(e.b, 0)), larg = num(e.largura, 0), h = num(e.h, 0), cob = num(e.cob, 2.5), fck = num(e.fck, 25), apoio = num(e.apoio, 0) || 14;
    var rev = num(e.rev, 1), mureta = Math.max(0, num(e.mureta, 0)), comum = e.uso === "comum", q = cv(comum ? "sobrecargaEscadaComumKNm2" : "sobrecargaEscadaUnidadeKNm2", comum ? 3 : 2.5);
    if (!(esp > 0 && pis > 0)) return N.invalido("escada", "Informe o espelho e o piso do degrau.");
    if (!(larg > 0)) return N.invalido("escada", "Informe a largura da escada.");
    if (!(h > 0)) return N.invalido("escada", tipo === "degraus" ? "Informe a espessura do degrau." : "Informe a espessura da laje.");
    if (tipo === "longitudinal" && !(n >= 2)) return N.invalido("escada", "Informe quantos espelhos tem o lance.");
    if (!(fck >= 20 && fck <= 50)) return N.invalido("escada", "fck fora do intervalo do motor (C20 a C50).");
    var mat = V.material(fck); if (!mat.ok) return N.invalido("escada", mat.motivo);
    if (!balancoE(e) && !(apoio >= 8 && apoio <= 100)) return N.invalido("escada", "Largura do apoio fora do que faz sentido (8 a 100 cm).");
    var d = h - cob - 0.5; if (!(d >= 3)) return N.invalido("escada", "Espessura pequena demais para o cobrimento.");
    var cos = pis / Math.sqrt(pis * pis + esp * esp), balanco = tipo === "degraus";
    var gn = balanco && h < cv("lajeGammaNBalancoHMinimoUnitarioCm", 19) ? cv("lajeGammaNBalancoA", 1.95) - cv("lajeGammaNBalancoB", 0.05) * h : 1;
    var psi2 = cv("psi_resid_2", 0.3), gLance = 25 * (h / cos + esp / 2) / 100 + rev, gPat = 25 * h / 100 + rev;

    var res = N.novo("escada");
    res.norma("ABNT NBR 6120:2019 (Tabela 10)"); res.norma("ABNT NBR 6118 (13.2.4, 17, 19)");
    res.premissa("Sobrecarga de uso", fmt(q, 1) + " kN/m² (escada " + (comum ? "de uso comum" : "dentro de unidade") + ")", "NBR 6120, Tabela 10");
    res.pendencia("Sobrecarga só de escada residencial (privativa ou comum). Outro uso (público, comercial, escola, saída de emergência) pede carga maior: não usar este cálculo.");
    res.premissa("Revestimento", fmt(rev, 2) + " kN/m²", num(e.rev, null) == null ? "adotado" : "projetista");
    res.premissa("Materiais", "C" + fck + ", CA-50, cobrimento " + fmt(cob, 1) + " cm", "projetista");
    res.premissa("Altura útil d", fmt(d, 1) + " cm (h − cobrimento − 0,5)", "adotado");

    var out = { tipo: tipo, e: esp, p: pis, n: n, a: a, b: b, largura: larg, h: h, d: d, cob: cob, fck: fck, apoio: apoio, cos: cos, q: q, rev: rev, mureta: mureta, gn: gn };
    var M, Vmax, bw, Lc, pQP;                          /* M (kN·m) e V (kN) de cálculo na faixa de largura bw (cm) */
    if (tipo === "longitudinal") {
      var L1 = (n - 1) * pis, L = a + L1 + b, gm = mureta / (larg / 100);
      var T = function (qd) { var lst = []; if (a > 0) lst.push({ x0: 0, x1: a / 100, p: qd(gPat) }); lst.push({ x0: a / 100, x1: (a + L1) / 100, p: qd(gLance) }); if (b > 0) lst.push({ x0: (a + L1) / 100, x1: L / 100, p: qd(gPat) }); return lst; };
      var tk = T(function (g) { return g + gm + q; }), td = T(function (g) { return GF * (g + gm + q); });
      var est = viga(L / 100, td), qp = viga(L / 100, T(function (g) { return g + gm + psi2 * q; }));
      M = est.Mmax; Vmax = Math.max(est.Ra, est.Rb) ; bw = 100; Lc = L; pQP = 8 * qp.Mmax / Math.pow(L / 100, 2);
      var car = viga(L / 100, tk);
      out.L = L; out.L1 = L1; out.trechos = tk; out.xM = est.x * 100; out.Ra = car.Ra; out.Rb = car.Rb; out.Mqp = qp.Mmax;
      res.premissa("Esquema", "viga inclinada biapoiada, vão horizontal " + fmt(L / 100, 2) + " m, faixa de 1 m", "apostila de Machado (EPUSP/IPT)");
    } else if (tipo === "transversal") {
      var lv = num(e.vao, 0) || larg, pk = (gLance + q) * cos, pm = mureta;
      M = GF * pk * Math.pow(lv / 100, 2) / 8; Vmax = GF * pk * lv / 200; bw = 100; Lc = lv; pQP = (gLance + psi2 * q) * cos;
      out.L = lv; out.Ra = out.Rb = pk * lv / 200; out.Mqp = pQP * Math.pow(lv / 100, 2) / 8; out.pk = pk;
      res.premissa("Esquema", "faixa de 1 m (medida na rampa) biapoiada na largura, vão " + fmt(lv / 100, 2) + " m; a colaboração dos degraus é desprezada", "apostila de Machado (EPUSP/IPT)");
      if (pm > 0) res.pendencia("Mureta em escada armada na largura: ela descarrega direto na viga ou parede do lado — some lá, não na laje.");
    } else {
      var l = larg / 100, gk = 25 * pis / 100 * h / 100 + rev * pis / 100, qk = q * pis / 100, Pk = 2.5;
      var M1 = (gk + qk) * l * l / 2, M2 = gk * l * l / 2 + Pk * l, ponta = M2 > M1;
      M = gn * GF * Math.max(M1, M2); Vmax = gn * GF * (ponta ? gk * l + Pk : (gk + qk) * l); bw = pis; Lc = larg; pQP = gk + psi2 * qk;
      out.L = larg; out.gk = gk; out.qk = qk; out.P = Pk; out.ponta = ponta; out.Mqp = pQP * l * l / 2; out.Ra = ponta ? gk * l + Pk : (gk + qk) * l;
      res.premissa("Esquema", "cada degrau é um balanço de " + fmt(l, 2) + " m com seção " + fmt(pis, 0) + " × " + fmt(h, 0) + " cm", "apostila de Machado (EPUSP/IPT)");
      res.premissa("Carga na ponta", "2,5 kN no lugar da sobrecarga distribuída, quando for pior", "apostila de Machado — conferir o item na NBR 6120");
      if (gn > 1) res.premissa("Coeficiente adicional γn", fmt(gn, 2) + " (balanço com h < 19 cm)", "NBR 6118 13.2.4.1");
      if (mureta > 0) res.pendencia("Mureta ou guarda-corpo pesado em degrau isolado não entra nesta conta.");
      res.pendencia("A viga ou parede que engasta os degraus recebe torção e tem de ser calculada à parte; a armadura de cada degrau precisa de ancoragem dentro dela.");
    }
    out.M = M; out.V = Vmax; out.bw = bw;

    var hmin = cv(balanco ? "lajeEspessuraMinBalancoCm" : "lajeEspessuraMinPisoCm", balanco ? 10 : 8);
    res.ver("Espessura mínima", hmin, h, "cm", { norma: "NBR 6118", item: "13.2.4.1" });
    var sec = { bw: bw, h: h, d: d, dl: cob + 0.5 }, fl = V.flexao(sec, M * 100, mat), mn = V.asMin(sec, mat), arm = null, As = 0;
    if (!fl.ok || fl.dupla) res.ver("Flexão sem armadura de compressão (x/d ≤ 0,45)", M, 0, "kN·m", { norma: "NBR 6118", item: "14.6.4.3", obs: "aumente a espessura" });
    else {
      As = Math.max(fl.As, mn.As); out.AsCalc = fl.As; out.AsMin = mn.As; out.As = As; out.x = fl.x;
      res.ver("Ductilidade x/d", fl.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3" });
      if (balanco) {
        var nb, phi = 0, i;
        for (i = 1; i < BITOLAS.length && !phi; i++) { nb = Math.max(2, Math.ceil(As / area(BITOLAS[i]) - 1e-9)); if (nb < 2 || (pis - 2 * cob) / (nb - 1) >= 5) phi = BITOLAS[i]; }
        if (phi) { nb = Math.max(2, Math.ceil(As / area(phi) - 1e-9)); arm = { n: nb, phi: phi, As: nb * area(phi), face: "superior" }; }
      } else {
        var pm2 = porMetro(As, h, Math.min(cv("lajeEspacamentoMaxFracaoH", 2) * h, cv("lajeEspacamentoMaxCm", 20)));
        if (pm2) {
          arm = { phi: pm2.phi, s: pm2.s, As: pm2.As, face: "inferior" };
          var rhoMin = mn.As / (bw * h), Ad = Math.max(cv("lajeSecundariaFracaoPrincipal", 0.2) * pm2.As, cv("lajeSecundariaMinCm2m", 0.9), cv("lajeSecundariaFracaoRhoMin", 0.5) * rhoMin * 100 * h);
          var pd = porMetro(Ad, h, cv("lajeEspacamentoMaxSecundariaCm", 33)), pn = porMetro(mn.As, h, cv("lajeEspacamentoMaxCm", 20));
          out.distribuicao = pd ? { phi: pd.phi, s: pd.s, As: pd.As, nec: Ad } : null; out.negativa = pn ? { phi: pn.phi, s: pn.s, As: pn.As } : null;
        }
      }
      if (!arm) res.ver("As barras cabem na seção", As, 0, "cm²", { obs: "aumente a espessura" });
      out.armadura = arm;
      var vr = vrd1(mat, bw, d, arm ? arm.As : As);
      res.ver("Força cortante sem estribo", Vmax, vr, "kN", { norma: "NBR 6118", item: "19.4.1", obs: "valor de cálculo no eixo do apoio, a favor da segurança" });
      out.VRd1 = vr;
      if (!balanco && arm) {
        /* ⚠ a barra de baixo tem de ENTRAR no apoio, contada da face: parar no eixo deixava 5 cm dentro de uma parede de 14 */
        var AsA = 1.5 * Vmax / mat.fyd /* laje sem estribo: aℓ = 1,5 d */, an = V.ancoragemNecessaria(arm.phi, mat, Math.min(AsA, arm.As), arm.As, { aderencia: "boa" });
        out.entraNoApoio = an.lbNec; res.premissa("Largura do apoio (viga ou parede)", fmt(apoio, 0) + " cm", num(e.apoio, 0) ? "projetista" : "adotada");
        res.ver("Barra de baixo dentro do apoio, desde a face", an.lbNec, apoio - cob, "cm", { soAviso: true, norma: "NBR 6118", item: "9.4.2.5", obs: "se não couber, dobrar a ponta para cima dentro do apoio" });
      }
      /* flecha: caso equivalente de carga uniforme com o mesmo momento; no lance inclinado, divide por cos α */
      var caso = balanco ? { tipo: "balanco", p: pQP / 100, L: Lc } : { tipo: "biapoiada", p: pQP / 100 / (tipo === "longitudinal" ? cos : 1), L: Lc };
      var f = V.flecha(sec, arm ? arm.As : As, 0, out.Mqp * 100, mat, { caso: caso, limite: "visual", L: balanco ? 2 * Lc : Lc });
      if (f.ok) { out.flecha = f.at; out.flechaLim = f.limite; res.ver("Flecha total (quase permanente, com fluência)", f.at, f.limite, "cm", { norma: "NBR 6118", item: "Tabela 13.3" }); }
    }
    var bl = 2 * esp + pis;
    res.ver("Conforto do degrau: 2 espelhos + piso entre 61 e 65 cm", bl < 61 ? 61 : bl, bl < 61 ? bl : 65, "cm", { soAviso: true, fonte: "apostila de Machado (regra de Blondel)" });
    res.ver("Espelho entre 16 e 19 cm", esp < 16 ? 16 : esp, esp < 16 ? esp : 19, "cm", { soAviso: true, fonte: "apostila de Machado" });
    res.ver("Piso de pelo menos 28 cm", 28, pis, "cm", { soAviso: true, fonte: "apostila de Machado" });
    if (tipo === "longitudinal" && n > 19) res.ver("Lance sem patamar intermediário: até 19 degraus", n, 19, "", { soAviso: true, fonte: "apostila de Machado" });
    res.pendencia("Largura, patamares, corrimão e rota de fuga (acessibilidade e incêndio) não são conferidos aqui.");
    if (tipo === "longitudinal" && (a > 0 || b > 0)) res.aviso("Nos encontros do lance com os patamares as barras se cruzam retas, sem dobrar junto da face (empuxo ao vazio): seguir o corte.");
    if (!balanco) res.pendencia("As reações nos apoios (" + fmt(out.Ra, 1) + " e " + fmt(out.Rb, 1) + " kN por metro, sem majorar) têm de entrar nas vigas ou paredes.");
    out.assinatura = N.assinatura(e); out.gLance = gLance; out.gPat = gPat;
    return res.fechar(out);
  }

  var ConcEscada = { calcular: calcular, viga: viga, porMetro: porMetro };
  global.ConcEscada = ConcEscada;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcEscada;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
