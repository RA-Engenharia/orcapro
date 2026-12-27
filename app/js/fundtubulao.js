/* =====================================================================
 * fundtubulao.js — TUBULÃO a céu aberto com base alargada (circular ou falsa elipse). Motor PURO (ES5).
 *
 *   FundTubulao.calcular({ N (kN, no topo), sigma (kPa, na cota da base, do laudo), L (m, profundidade da base),
 *       pilar:{ap, bp} (cm), fuste (cm; 0 = calcular), B (cm; base falsa elipse com esta largura; 0 = circular),
 *       fck, pesoProprio (bool), phi (mm, arranque), momento (bool: há momento ou força horizontal no topo) })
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
    var Af = Math.PI * F * F / 4, D = 0, x = 0, H = 0, Hc = 0, Ab = Af, vb = 0, vf = 0, W = 0, reqMax = 0, ite;
    for (ite = 0; ite < 30; ite++) {
      var req = reqMax = Math.max(reqMax, (N + W) / sigma * 1e4);   /* cm²; só cresce, para o arredondamento de 5 cm não oscilar */
      if (req <= Af) { D = F; x = 0; Ab = Af; Hc = 0; H = 0; }
      else if (B > 0) {
        D = B; x = Math.max(0, (req - Math.PI * B * B / 4) / B); x = acima5(x);
        if (x === 0) { D = Math.max(F, acima5(Math.sqrt(4 * req / Math.PI))); }
        Ab = areaBase(D, x);
      } else { D = acima5(Math.sqrt(4 * req / Math.PI)); x = 0; Ab = areaBase(D, 0); }
      if (D > F || x > 0) { Hc = Math.max(0, (Math.max(D + x, D) - F) / 2) * Math.tan(LIM.betaGraus * Math.PI / 180); H = acima5(Hc + LIM.rodapeCm); Hc = H - LIM.rodapeCm; }
      vb = H > 0 ? (Ab * LIM.rodapeCm + Hc / 3 * (Ab + Af + Math.sqrt(Ab * Af))) / 1e6 : 0;
      vf = Af * Math.max(0, L * 100 - H) / 1e6;
      var novo = pp ? gama * (vb + vf) : 0;
      if (Math.abs(novo - W) < 0.5) { W = novo; break; }
      W = novo;
    }
    var sBase = (N + W) / (Ab / 1e4), sFuste = (N / (Af / 1e4) + (pp ? gama * Math.max(0, L - H / 100) : 0)) / 1000;
    var res = C.novo("tubulao");
    res.norma("ABNT NBR 6122 (critérios do projeto de revisão em consulta pública)").norma("NR-18");
    res.premissa("Tubulão", "a céu aberto, escavação manual, concreto C" + fck, "projetista");
    res.premissa("Tensão admissível do solo", fmt(sigma, 0) + " kPa na cota da base", "laudo de sondagem");
    res.premissa("Carga na base", fmt(N, 0) + " kN do pilar" + (pp ? " + " + fmt(W, 0) + " kN de peso próprio" : " (peso próprio não somado)"), pp ? "a favor da segurança" : "projetista");
    res.premissa("Atrito lateral", "não considerado", "OrçaPRO");
    res.premissa("Base", "tronco de cone com β = 60° acima do rodapé de 20 cm", "NBR 6122 (projeto de revisão), 8.2.3.6.1");
    res.ver("Tensão no solo sob a base", sBase, sigma, "kPa", { fonte: "σ = carga / área da base" });
    res.ver("Tensão média no fuste sem armadura", sFuste, LIM.sigmaSemArmaduraMPa, "MPa", { norma: "NBR 6122", item: "Tabela 4", fonte: pp ? "no pé do fuste, com o peso dele" : "", obs: sFuste > LIM.sigmaSemArmaduraMPa ? "aumente o fuste (o fuste armado não é calculado aqui)" : "" });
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
    if (e.momento) res.pendencia("Momento ou força horizontal no topo NÃO considerados: verificar o tubulão à flexão.");
    if (fck < 25) res.aviso("A Tabela 4 da NBR 6122 (projeto de revisão) pede C25 para CAA I e II.");
    /* arranque: 0,4 % da área do fuste, no comprimento da Tabela 4 */
    var As = LIM.asMinFrac * Af, A1 = Math.PI * Math.pow(phi / 10, 2) / 4, n = Math.max(6, Math.ceil(As / A1 - 1e-9)), comp = Math.min(LIM.compArmM, L) * 100, cob = 7;
    var NA = dep("NativArmadura", "./nativarmadura.js"), raio = F / 2 - cob - 0.63 - phi / 20, barras = [], estr = [], i, k;
    for (i = 0; i < n; i++) { var a = 2 * Math.PI * i / n, px = raio * Math.cos(a), pz = raio * Math.sin(a); barras.push([[px, 40, pz], [px, -comp, pz]]); }
    var anel = []; for (k = 0; k <= 32; k++) { var t = 2 * Math.PI * k / 32, r = raio + phi / 20 + 0.32; anel.push([r * Math.cos(t), 0, r * Math.sin(t)]); }
    var nEst = Math.floor(comp / 20) + 1;
    for (i = 0; i < nEst; i++) { var y = -Math.min(comp - 3, 5 + i * 20); estr.push(anel.map(function (v) { return [v[0], y, v[2]]; })); }
    var cEst = Math.round(2 * Math.PI * (raio + phi / 20 + 0.32) + 30);
    var posicoes = [NA.posicao({ id: "N1", elemento: "tubulão", nome: "Arranque (0,4 % do fuste)", phi: phi, pontos: barras[0], copias: barras.map(function (b) { return [b[0][0] - barras[0][0][0], 0, b[0][2] - barras[0][0][2]]; }), comprimentoCm: Math.round(comp + 40) }),
      NA.posicao({ id: "N2", elemento: "tubulão", nome: "Estribo circular c/20", phi: 6.3, pontos: estr[0], copias: estr.map(function (b) { return [0, b[0][1] - estr[0][0][1], 0]; }), comprimentoCm: cEst })];
    var tabela = dep("ConcDetalhe", "./concdetalhe.js").tabelaAco(posicoes);
    return res.fechar({ assinatura: C.assinatura(e), N: N, W: W, sigma: sigma, sBase: sBase, sFuste: sFuste, dims: { fuste: F, fusteMin: phiMin, D: D, x: x, H: H, Hc: Hc, L: L, Ab: Ab / 1e4, Af: Af / 1e4, rodape: LIM.rodapeCm }, arranque: { n: n, phi: phi, As: As, comp: comp },
      detalhe: { posicoes: posicoes, tabela: tabela }, quantitativos: { concretoM3: vb + vf, baseM3: vb, fusteM3: vf, escavacaoM3: vb + vf, acoKg: tabela.totalKg } });
  }

  var FundTubulao = { calcular: calcular, contorno: contorno, areaBase: areaBase, LIM: LIM };
  global.FundTubulao = FundTubulao;
  if (typeof module !== "undefined" && module.exports) module.exports = FundTubulao;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
