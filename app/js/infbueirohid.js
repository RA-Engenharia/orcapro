/* =====================================================================
 * infbueirohid.js — HIDROLOGIA E HIDRÁULICA DOS BUEIROS (INF-13, NativBIM Infra). Motor PURO, ES5, sem DOM, Node-testável.
 * Dados e fontes em js/infbueirodados.js (cada número com documento e página). Reaproveita a IDF da drenagem (js/infdren.js: intensidade) — não há segunda IDF.
 *
 * O QUE FAZ
 *  1. TEMPO DE CONCENTRAÇÃO (IPR-715, cap. 6.5.1, p. 84-90): Kirpich, Kirpich modificada, DNOS, George Ribeiro, Ven Te Chow, U.S. Corps of Engineers, Picking e Giandotti. Pasini e Ventura NÃO entram: o texto do PDF
 *     perdeu o símbolo de raiz das duas fórmulas e não se adivinha expoente de fórmula.
 *  2. VAZÃO: MÉTODO RACIONAL Q = c i A / 3,6 (A em km², i em mm/h) com o fator de distribuição n = A^-0,10 acima de 1 km² (IPR-715, p. 123-124 e 127) e HIDROGRAMA UNITÁRIO TRIANGULAR do SCS (IPR-715, p. 79-98):
 *     TP = DU/2 + 0,6 TC; TB = 8/3 TP; QP = A / (0,03 TB) [m³/s por mm de deflúvio, A km², TB min]; deflúvio de Mockus d = (P - 0,2 S)² / (P + 0,8 S), S = 254 (100/CN - 1) (p. 71-72).
 *  3. DIMENSIONAMENTO (IPR-724, p. 91-100, "Circular nº 5 do Bureau of Public Roads"): CONTROLE DE SAÍDA H = (1 + Ke + 2 g n² L / R^1,33) V²/2g (eq. 2.03), HW = H + ho - L Io (eq. 2.04), ho = TW ou (dc + D)/2;
 *     CONTROLE DE ENTRADA pelas EQUAÇÕES do FHWA HDS-5 (apêndice A) — o IPR-724 só as traz como nomogramas (p. 99-100) e o próprio HDS-5 diz que os nomogramas têm precisão de ±10 % sobre elas (p. A.7).
 *     O maior HW governa (IPR-724, etapa IV, p. 98). Velocidade de saída (etapa VI, p. 98), limite de erosão do concreto 4,5 m/s (Tabela 25), dissipador (DEB do IPR-736).
 * ⚠ NÃO assume Tr, IDF, C, CN, n de Manning, cota d'água de jusante nem HW admissível: sem eles o motor devolve "pendente", nunca um número de memória.
 * Teste: node tools/test-infbueirohid.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function DD() { return dep("InfBueiroDados", "./infbueirodados.js"); }
  function DR() { return dep("InfDren", "./infdren.js"); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  var G = 9.81;

  /* ------------------------------------------------------------------ TEMPO DE CONCENTRAÇÃO (minutos) */
  /* L em km, H em m (desnível máximo), A em km², I em m/m. Cada fórmula leva o rótulo, a fonte, as unidades e o aviso de uso do próprio manual. */
  var TC_FORMULAS = {
    kirpich: { nome: "Kirpich", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 0,95 (L³/H)^0,385 [h; L km; H m]", aviso: "desenvolvida para bacias menores que 0,8 km² (mesma p. 84); o manual a recomenda também para bacias maiores, com velocidades altas", f: function (p) { return 60 * 0.95 * Math.pow(Math.pow(p.L, 3) / p.H, 0.385); } },
    kirpichMod: { nome: "Kirpich modificada", fonte: "IPR-715, p. 86 [pdf 90]", eq: "Tc = 1,42 (L³/H)^0,385 [h]", aviso: "recomendada para qualquer tamanho de bacia (p. 90); tempos 50 % maiores que a Kirpich, para o hidrograma unitário do SCS", f: function (p) { return 60 * 1.42 * Math.pow(Math.pow(p.L, 3) / p.H, 0.385); } },
    dnos: { nome: "DNOS", fonte: "IPR-715, p. 85 [pdf 89]", eq: "Tc = 10 A^0,3 L^0,2 / (K I^0,4) [min; A ha; L m; I %]", aviso: "K de 2,0 a 5,5 conforme o terreno (p. 85); aceitável para qualquer tamanho de bacia", needK: true, f: function (p) { return 10 * Math.pow(p.A * 100, 0.3) * Math.pow(p.L * 1000, 0.2) / (p.K * Math.pow(100 * p.H / (p.L * 1000), 0.4)); } },
    georgeRibeiro: { nome: "George Ribeiro", fonte: "IPR-715, p. 86 [pdf 90]", eq: "Tc = 16 L / ((1,05 - 0,2 pr)(100 I)^0,04) [min; L km; I m/m]", aviso: "pr = parcela da bacia coberta por vegetação (0 a 1)", needPr: true, f: function (p) { return 16 * p.L / ((1.05 - 0.2 * p.pr) * Math.pow(100 * p.H / (p.L * 1000), 0.04)); } },
    venTeChow: { nome: "Ven Te Chow", fonte: "IPR-715, p. 85 [pdf 89]", eq: "Tc = 25,2 (L / raiz(I))^0,64 [min; L km; I %]", aviso: "o manual não a recomenda para bacias maiores (p. 85). ⚠ ERRATA: a raiz quadrada de I se perdeu na leitura do PDF; a forma com raiz reproduz a Tabela 13 (p. 83)", f: function (p) { return 25.2 * Math.pow(p.L / Math.sqrt(100 * p.H / (p.L * 1000)), 0.64); } },
    corps: { nome: "U.S. Corps of Engineers", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 0,30 (L / I^(1/4))^0,76 [h; L km; I %]", aviso: "o manual não a indica para bacias maiores (p. 84)", f: function (p) { return 60 * 0.30 * Math.pow(p.L / Math.pow(100 * p.H / (p.L * 1000), 0.25), 0.76); } },
    picking: { nome: "Picking", fonte: "IPR-715, p. 84 [pdf 88]", eq: "Tc = 5,3 (L²/I)^(1/3) [min; L km; I m/m]", aviso: "o manual não a indica para bacias maiores (p. 84). ⚠ ERRATA: o texto da p. 84 diz horas, mas a Tabela 13 (p. 83) só fecha com o resultado em MINUTOS (sem o fator 60): o código usa minutos", f: function (p) { return 5.3 * Math.pow(p.L * p.L / (p.H / (p.L * 1000)), 1 / 3); } },
    giandotti: { nome: "Giandotti", fonte: "IPR-715, p. 87 [pdf 91]", eq: "Tc = (4 raiz(A) + 1,5 L) / (0,8 raiz(H)) [h; A km²; L km; H m]", aviso: "pouco recomendável para bacias pequenas (p. 88)", f: function (p) { return 60 * (4 * Math.sqrt(p.A) + 1.5 * p.L) / (0.8 * Math.sqrt(p.H)); } }
  };
  /* p = { L (km), H (m), A (km²), K, pr } → { ok, tcMin, formula, fonte, eq, aviso, avisos, pendencias } */
  function tempoConcentracao(metodo, p) {
    var F = TC_FORMULAS[metodo], av = [], pend = [];
    if (!F) return { ok: false, motivo: "Método de tc desconhecido: " + metodo, pendencias: ["escolha uma fórmula da lista"] };
    p = p || {};
    var L = num(p.L, NaN), H = num(p.H, NaN), A = num(p.A, NaN);
    if (!(L > 0)) pend.push("pendente: comprimento do talvegue (L, km).");
    if (!(H > 0)) pend.push("pendente: desnível máximo do talvegue (H, m).");
    if ((metodo === "dnos" || metodo === "giandotti") && !(A > 0)) pend.push("pendente: área da bacia (km²).");
    if (F.needK && !(num(p.K, 0) > 0)) pend.push("pendente: coeficiente K do DNOS (2,0 a 5,5 conforme o terreno; IPR-715, p. 85) — informado pelo projetista.");
    if (F.needPr && !fin(num(p.pr, NaN))) pend.push("pendente: parâmetro pr (parcela da bacia coberta por vegetação) da fórmula de George Ribeiro.");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, formula: F.nome, fonte: F.fonte, eq: F.eq, aviso: F.aviso };
    var t = F.f({ L: L, H: H, A: A, K: num(p.K, NaN), pr: num(p.pr, NaN) });
    if (!fin(t) || !(t > 0)) return { ok: false, motivo: "A fórmula " + F.nome + " não deu um tempo válido para esses dados.", pendencias: ["conferir L, H e A"], formula: F.nome, fonte: F.fonte, eq: F.eq, aviso: F.aviso };
    if (metodo === "kirpich" && A > DD().LIMITES.kirpichL.km2) av.push("Kirpich: bacia de " + A.toFixed(2).replace(".", ",") + " km² acima dos 0,8 km² da origem da fórmula (" + DD().LIMITES.kirpichL.fonte + ").");
    return { ok: true, tcMin: t, formula: F.nome, fonte: F.fonte, eq: F.eq, aviso: F.aviso, avisos: av, pendencias: [] };
  }

  /* ------------------------------------------------------------------ CHUVA (a IDF vem da drenagem) */
  function intensidade(idf, Tr, tMin) { var D = DR(); return D ? D.intensidade(idf, Tr, tMin) : NaN; }
  function pendenciasChuva(idf, Tr) { var D = DR(); return D ? D.pendenciasChuva(idf, Tr) : ["pendente: motor de chuva (js/infdren.js) não carregou."]; }

  /* ------------------------------------------------------------------ MÉTODO RACIONAL */
  /* b = { areaKm2, C, tcMin }; ctx = { idf, Tr, distribuicao (padrão true), tcMinimo } → { ok, Q, i, n, C, areaKm2, tcMin, avisos, pendencias, metodo, fonte } */
  function racional(b, ctx) {
    ctx = ctx || {}; b = b || {};
    var tab = tabValida(ctx.tabela), iInf = num(ctx.intensidadeMmH, NaN), av = [], pend = fin(iInf) ? [] : (tab ? (num(ctx.Tr, NaN) > 0 ? [] : ["pendente: período de retorno Tr (anos)."]) : pendenciasChuva(ctx.idf, ctx.Tr)), A = num(b.areaKm2, NaN), C = num(b.C, NaN), tc = num(b.tcMin, NaN);
    if (fin(iInf) && !(iInf > 0)) pend.push("intensidade informada inválida (mm/h).");
    if (!(A > 0)) pend.push("pendente: área da bacia (km²).");
    if (!(C > 0 && C <= 1)) pend.push("pendente: coeficiente de deflúvio c (0 a 1) — informado pelo projetista (IPR-715, Tabelas 24 e 25, p. 128-129).");
    if (!(tc > 0)) pend.push("pendente: tempo de concentração.");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, avisos: av };
    var tcm = num(ctx.tcMinimo, null); if (tcm != null && tc < tcm) { av.push("tc " + tc.toFixed(1) + " min abaixo do mínimo adotado (" + tcm + " min): usado o mínimo."); tc = tcm; }
    /* a duração da chuva é tc, salvo se o projetista fixar outra (o exemplo 2 do manual, p. 127, toma a chuva de 40 min com tc = 75 min) */
    var td = num(ctx.duracaoChuvaMin, tc), i;
    if (fin(iInf)) i = iInf; else if (tab) { var Pt = interpTab(ctx.tabela, td); i = Pt == null ? NaN : Pt * 60 / td; } else i = intensidade(ctx.idf, Number(ctx.Tr), td);
    if (!fin(i)) return { ok: false, motivo: "A chuva informada não dá intensidade para " + td.toFixed(1) + " min.", pendencias: ["conferir a IDF ou a tabela P x D"], avisos: av };
    /* ⚠ fator de distribuição n = A^-0,10: DESLIGADO por padrão — os exemplos do manual (p. 126-127: 12,31 e 107,9 m³/s) NÃO o aplicam; o projetista liga se quiser (p. 127-128) */
    var Lm = DD().LIMITES.distribuicao, usar = ctx.distribuicao === true, n = 1;
    if (usar && A > Lm.km2) n = Math.pow(A, -Lm.expoente);
    if (A > Lm.km2 && !usar) av.push("Fator de distribuição n = A^-0,10 NÃO aplicado (bacia de " + A.toFixed(2).replace(".", ",") + " km²; os exemplos do manual, p. 126-127, não o aplicam). Ligue-o se o projeto adotar: " + Lm.fonte + ".");
    av.push("O IPR-715 não fixa um limite de área para o método racional (p. 125): conferir se o método é adequado a esta bacia.");
    return { ok: true, Q: n * C * i * A / 3.6, i: i, n: n, C: C, areaKm2: A, tcMin: tc, duracaoChuvaMin: td, distribuicaoAplicada: n !== 1, avisos: av, pendencias: [], metodo: "racional: Q = c i A / 3,6" + (n !== 1 ? " x n = A^-0,10" : ""), fonte: "IPR-715, p. 123-124 [pdf 127-128]; fator de distribuição p. 127 [pdf 131]" };
  }

  /* ------------------------------------------------------------------ CHUVA DE PROJETO E HIDROGRAMA UNITÁRIO TRIANGULAR (IPR-715, 6.5 e 6.6) */
  function mockusS(CN) { return 254 * (100 / CN - 1); }
  function mockusD(P, CN) { var S = mockusS(CN); return P <= 0.2 * S ? 0 : (P - 0.2 * S) * (P - 0.2 * S) / (P + 0.8 * S); }
  function log10(x) { return Math.log(x) / Math.LN10; }
  /* tabela P x D achatada [D(min), P(mm), D, P, ...] (lista simples: a nuvem não aceita lista dentro de lista); crescente em D; interpolação LINEAR (IPR-715, 6.6.2.3: "efetuam-se interpolações lineares") */
  function interpTab(tab, D) {
    var n = tab.length / 2, i; if (n < 2 || !(D >= tab[0]) || D > tab[2 * (n - 1)] + 1e-9) return null;
    for (i = 0; i + 1 < n; i++) { var d0 = tab[2 * i], d1 = tab[2 * i + 2]; if (D >= d0 - 1e-12 && D <= d1 + 1e-12) return tab[2 * i + 1] + (tab[2 * i + 3] - tab[2 * i + 1]) * (D - d0) / (d1 - d0); }
    return null;
  }
  function tabValida(tab) { if (!Array.isArray(tab) || tab.length < 4 || tab.length % 2) return false; for (var i = 0; i < tab.length; i++) if (!fin(tab[i])) return false; for (i = 2; i < tab.length; i += 2) if (!(tab[i] > tab[i - 2])) return false; return tab[0] > 0; }
  /* P(D) em mm: da tabela do posto, ou da IDF (P = i D / 60) */
  function fnChuva(ctx) {
    if (tabValida(ctx.tabela)) return { origem: "tabela P x D do projetista (interpolação linear)", P: function (D) { return interpTab(ctx.tabela, D); }, Dmax: ctx.tabela[ctx.tabela.length - 2] };
    return { origem: "IDF informada", P: function (D) { var i = intensidade(ctx.idf, Number(ctx.Tr), D); return fin(i) && i > 0 ? i * D / 60 : null; }, Dmax: Infinity };
  }
  /* fator de simultaneidade (IPR-715, 6.6.2.1, p. 103): FS = C1 (1 - C2) / (C1 + log²(D/DR)) + C2; C1 = 1,5; C2 = 0,57 TR^-0,18; DR = 4 DU */
  function fatorFS(D, DR, TR) { var C1 = 1.5, C2 = 0.57 * Math.pow(TR, -0.18), l = log10(D / DR); return C1 * (1 - C2) / (C1 + l * l) + C2; }
  /* redução em área, metodologia A (6.3.3, p. 67-69 e 6.6.2.1, p. 104): FA = Y / (Y + log²(AR/C6)); Y = C3 log(C4 D + C5), D em horas; C3 = 35, C4 = 0,70, C5 = 1, C6 = 5.
     ⚠ A expressão é lida das Tabelas 17 e 19 (a fórmula impressa perdeu o expoente 2 do log na extração do PDF; a leitura reproduz FA de ambas as tabelas, ver tools/test-infbueirohid.js).
     p. 70: "válida somente para áreas maiores que 5 km²; para menores FA = 1" — mas a Tabela 19 (AR = 2,4 km²) aplica a expressão. Padrão aqui: o TEXTO (FA = 1 abaixo de faMinKm2 = 5); a paridade da Tabela 19 usa faMinKm2 = 0. */
  function fatorFA_A(Dh, AR, faMinKm2) { if (AR <= faMinKm2) return 1; var Y = 35 * log10(0.70 * Dh + 1), l = log10(AR / 5); return Y / (Y + l * l); }
  /* metodologia B (p. 70 e 104): FA = 1 - 0,10 log(AR/25), no máximo 1 (valor 1 para áreas < 25 km²) */
  function fatorFA_B(AR) { return Math.min(1, 1 - 0.10 * log10(AR / 25)); }

  /* efetivos: a sequência de acréscimos de precipitação (já na ordem de ocorrência) → acréscimos de precipitação EFETIVA, com a perda mínima (6.6.3.1, p. 108-109):
     Mockus sobre a precipitação ACUMULADA rearranjada; perda = acréscimo - efetiva; se a perda < PM·intervalo, vale PM·intervalo (nunca mais que o próprio acréscimo). */
  function efetivos(blocos, CN, PM) {
    var acum = 0, peAnt = 0, out = [];
    blocos.forEach(function (b) {
      var dP = b.dP; acum += dP; var pe = mockusD(Math.max(acum, 0), CN), dPE = pe - peAnt; peAnt = pe;
      var pmin = PM * b.tau / 60, perda, acr;
      if (!(dP > 0)) { acr = 0; perda = dP; }
      else { perda = dP - dPE; if (perda < pmin) perda = Math.min(pmin, dP); acr = Math.max(0, dP - perda); }
      out.push({ tau: b.tau, dP: dP, Pacum: acum, PEraw: pe, perda: perda, acr: acr, N: b.N, k: b.k });
    });
    return out;
  }
  /* composição discreta (6.6.4, p. 111-112): Q(n) = Σ E(m) u((n-m+1) DU), u = ordenada do hidrograma unitário triangular (m³/s por mm) */
  function compor(E, DU, TP, TB, QP) {
    var ini = 0, fim = E.length - 1; while (ini <= fim && !(E[ini] > 1e-12)) ini++; while (fim >= ini && !(E[fim] > 1e-12)) fim--;
    if (fim < ini) return { Q: 0, tPico: 0, hid: [] };
    var el = E.slice(ini, fim + 1), J = Math.ceil(TB / DU) + 1, M = el.length, n, m, hid = [], pico = 0, tp = 0;
    function u(t) { return t <= 0 || t >= TB ? 0 : (t <= TP ? QP * t / TP : QP * (TB - t) / (TB - TP)); }
    for (n = 1; n <= M + J; n++) { var q = 0; for (m = Math.max(1, n - J); m <= Math.min(n, M); m++) q += el[m - 1] * u((n - m + 1) * DU); hid.push(q); if (q > pico) { pico = q; tp = n * DU; } }
    return { Q: pico, tPico: tp, hid: hid };
  }
  function duPadrao(tc) { return Math.max(5, Math.round(tc / 7 / 5) * 5); }

  /* b = { areaKm2, CN, tcMin }; ctx = { idf, Tr, tabela (P x D achatada), metodoHut "B" (padrão) | "A", duMin, tpcMin (60), duracaoMin (Tmax da B; padrão máx(120, 3 tc)), pmMmH (perda mínima, mm/h), faMinKm2 (5), daDias (5), totalDias (15) }
     → { ok, Q (pico do hidrograma TOTAL), QP, TP, TB, DU, ... } — Metodologias A e B do IPR-715, 6.6 (paridade: Tabelas 19 e 20, tools/test-infbueirohid.js).
     ⚠ Esta função SUBSTITUI a versão anterior (chuva de intensidade constante i(tc) repartida em blocos), que dava Q = 0 no exemplo da Tabela 19: o manual não usa chuva uniforme, usa a chuva de projeto rearranjada. */
  function hut(b, ctx) {
    ctx = ctx || {}; b = b || {};
    var av = [], A = num(b.areaKm2, NaN), CN = num(b.CN, NaN), tc = num(b.tcMin, NaN), met = String(ctx.metodoHut || "B").toUpperCase() === "A" ? "A" : "B", Tr = num(ctx.Tr, NaN), pend = [];
    var chuva = fnChuva(ctx);
    if (tabValida(ctx.tabela)) { if (!(Tr > 0)) pend.push("pendente: período de retorno Tr (anos)."); } else pend = pend.concat(pendenciasChuva(ctx.idf, ctx.Tr));
    if (!(A > 0)) pend.push("pendente: área da bacia (km²).");
    if (!(CN > 0 && CN <= 100)) pend.push("pendente: número de curva CN (IPR-715, Tabelas 10 e 11, p. 72-75) — informado pelo projetista" + (met === "A" ? "; na metodologia A o CN é MENOR que o da B (umidade antecedente, p. 104)." : "."));
    if (!(tc > 0)) pend.push("pendente: tempo de concentração.");
    if (met === "A" && !tabValida(ctx.tabela)) pend.push("pendente: a metodologia A (5 dias de chuva antecedente) pede a chuva de 5 min a 16 dias do posto (tabela P x D, como a Tabela 15 do manual): uma IDF não vale além de 1 dia. Informe a tabela ou use a metodologia B.");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, avisos: av };
    var DU = num(ctx.duMin, duPadrao(tc)), PM = num(ctx.pmMmH, 0), faMin = num(ctx.faMinKm2, 5);
    if (!(DU > 0)) return { ok: false, motivo: "Duração unitária inválida.", pendencias: ["conferir DU"], avisos: av };
    if (DU > tc / 5 + 1e-9) av.push("Duração unitária de " + DU + " min acima de 1/5 do tc (" + (tc / 5).toFixed(1).replace(".", ",") + " min): o manual recomenda DU entre 1/5 e 1/8 de tc (p. 95 e 111).");
    if (DU < tc / 8 - 1e-9) av.push("Duração unitária de " + DU + " min abaixo de 1/8 do tc (" + (tc / 8).toFixed(1).replace(".", ",") + " min): fora da faixa recomendada pelo manual (p. 111).");
    if (!(PM > 0)) av.push("Perda mínima por infiltração PM não informada: adotada nula (conservador: maior vazão). IPR-715, p. 108-109: informe PM do solo.");
    var TP = DU / 2 + 0.6 * tc, TB = 8 / 3 * TP, QP = A / (0.03 * TB), blocos = [], D = [], k, P1, FS, FA, rot = [];
    var det = { metodo: met, DU: DU, PM: PM };
    if (met === "A") {
      var DR = 4 * DU, DA = num(ctx.daDias, 5) * 1440, TOT = num(ctx.totalDias, 15) * 1440, d = DU, S = 0; D.push(DU);
      for (k = 2; k < 60; k++) {
        var nx = d * 2;
        if (k % 2 === 1) { var iv = nx - d; if (S + iv >= DA - 1e-9) { D.push(d + (DA - S)); D.push(TOT); break; } S += iv; }
        D.push(nx); d = nx;
      }
      if (D[D.length - 1] !== TOT) return { ok: false, motivo: "Não foi possível montar as durações da metodologia A para DU = " + DU + " min.", pendencias: ["conferir DU"], avisos: av };
      var prev = 0, linhas = [];
      D.forEach(function (Dk, i) {
        var Pk = chuva.P(Dk); if (Pk == null) { linhas = null; return; }
        if (!linhas) return;
        FS = fatorFS(Dk, DR, Tr); FA = fatorFA_A(Dk / 60, A, faMin); P1 = Pk * FS * FA;
        linhas.push({ k: i + 1, D: Dk, Pk: Pk, FS: FS, FA: FA, P1: P1, dP: P1 - prev, tau: Dk - (i ? D[i - 1] : 0) }); prev = P1;
      });
      if (!linhas) return { ok: false, motivo: "A tabela P x D não cobre a duração de " + D[D.length - 1] + " min (16 dias).", pendencias: ["estender a tabela até a duração total da chuva de projeto"], avisos: av };
      /* rearranjo (6.6.3.1, p. 108): o maior acréscimo (o da duração unitária) no centro; os seguintes alternadamente depois (k par) e antes (k ímpar) → no tempo: ..., 5, 3, 1, 2, 4, ... */
      var impares = linhas.filter(function (l) { return l.k % 2 === 1 && l.k >= 3; }).reverse(), pares = linhas.filter(function (l) { return l.k % 2 === 0; }), ord = impares.concat([linhas[0]]).concat(pares);
      var ef = efetivos(ord.map(function (l) { return { dP: l.dP, tau: l.tau, N: Math.max(1, Math.round(l.tau / DU)), k: l.k }; }), CN, PM), E = [];
      ef.forEach(function (e) { for (var j = 0; j < e.N; j++) E.push(e.acr / e.N); });
      var cp = compor(E, DU, TP, TB, QP);
      det.duracoes = D; det.linhas = linhas; det.rearranjo = ef; det.fonte = "IPR-715, 6.6.2.1, 6.6.3.1 e 6.6.4 (p. 102-112); paridade: Tabela 19 (p. 116)";
      var Pe = ef.reduce(function (s, e) { return s + e.acr; }, 0);
      return montar(cp, Pe, linhas[linhas.length - 1].P1);
    }
    /* metodologia B (6.6.2.2, 6.6.3.2): durações em PA de DU até Tmax; FS = 1; FA = 1 - 0,1 log(AR/25); blocos de TPC/4 com o pico no 4º */
    var tpc = num(ctx.tpcMin, 60), m = Math.max(1, Math.ceil(tpc / 4 / DU - 1e-9)), tmax = num(ctx.duracaoMin, Math.max(120, 3 * tc)), bloco = m * DU, nb = Math.max(1, Math.ceil(tmax / bloco - 1e-9)), n = nb * m;
    if (m > 1 && Math.abs(m * DU - tpc / 4) > 1e-9) av.push("TPC ajustado para " + (4 * m * DU) + " min (a quarta parte, " + (m * DU) + " min, é múltiplo inteiro de DU = " + DU + " min; p. 110).");
    FA = fatorFA_B(A); var inc = [], prevP = 0, j;
    for (j = 1; j <= n; j++) { var Pj = chuva.P(j * DU); if (Pj == null) return { ok: false, motivo: "A chuva (" + chuva.origem + ") não dá precipitação para D = " + (j * DU) + " min.", pendencias: ["conferir a IDF ou a tabela até Tmax = " + (n * DU) + " min"], avisos: av }; P1 = Pj * FA; inc.push(P1 - prevP); prevP = P1; }
    var bl = [], i2;
    for (i2 = 0; i2 < nb; i2++) { var sub = inc.slice(i2 * m, (i2 + 1) * m); bl.push({ idx: i2, sub: sub, soma: sub.reduce(function (s, v) { return s + v; }, 0) }); }
    var rk = bl.slice().sort(function (a, c) { return c.soma - a.soma || a.idx - c.idx; }), seq = [];
    [6, 4, 3, 1, 2, 5].forEach(function (r) { if (r <= nb) seq.push(rk[r - 1]); }); for (i2 = 7; i2 <= nb; i2++) seq.push(rk[i2 - 1]);
    var pos = seq.indexOf(rk[0]), subs = [];
    seq.forEach(function (bk, ix) { var s2 = bk.sub.slice().sort(function (a, c) { return ix <= pos ? a - c : c - a; }); s2.forEach(function (v) { subs.push(v); }); });
    var efB = efetivos(subs.map(function (v, ix) { return { dP: v, tau: DU, N: 1, k: ix + 1 }; }), CN, PM), EB = efB.map(function (e) { return e.acr; }), cpB = compor(EB, DU, TP, TB, QP);
    if (tmax < 2 * tc) av.push("Duração total da chuva (" + tmax + " min) menor que 2 tc: o ramo descendente do hidrograma pode ficar mal definido.");
    av.push("Confira se a chuva (" + chuva.origem + ") vale até " + (n * DU) + " min.");
    if (A > 25) av.push("Bacia de " + A.toFixed(1).replace(".", ",") + " km² acima de 25 km²: FA = " + FA.toFixed(3).replace(".", ",") + " (IPR-715, p. 70).");
    det.duracoes = []; for (j = 1; j <= n; j++) det.duracoes.push(j * DU); det.TPC = 4 * m * DU; det.Tmax = n * DU; det.FA = FA; det.rearranjo = efB; det.fonte = "IPR-715, 6.6.2.2, 6.6.3.2 e 6.6.4 (p. 104-112); paridade: Tabela 20 (p. 117-118)";
    return montar(cpB, efB.reduce(function (s, e) { return s + e.acr; }, 0), prevP);

    function montar(cp, Pe, Ptot) {
      if (!(cp.Q > 0)) av.push("Sem deflúvio: a chuva de projeto (" + Ptot.toFixed(1).replace(".", ",") + " mm) não supera a perda inicial 0,2 S = " + (0.2 * mockusS(CN)).toFixed(1).replace(".", ",") + " mm (ou fica toda na perda mínima).");
      av.push("IPR-715, p. 80-81: o hidrograma sintético do SCS é restrito para pequenas bacias porque o CN depende da extensão da bacia.");
      return { ok: true, Q: cp.Q, QP: QP, TP: TP, TB: TB, DU: DU, i: null, P: Ptot, Pe: Pe, S: mockusS(CN), tPicoMin: cp.tPico, hidrograma: cp.hid, detalhe: det, blocos: (det.rearranjo || []).length, avisos: av, pendencias: [],
        metodo: "hidrograma unitário triangular do SCS, chuva de projeto da metodologia " + met + " (IPR-715, 6.6): TP = DU/2 + 0,6 tc; TB = 8/3 TP; QP = A/(0,03 TB); Mockus PE = (P-0,2S)²/(P+0,8S); perda mínima PM; composição por defasagem de DU",
        fonte: "IPR-715, p. 71-81 (Mockus), p. 95-99 (hidrograma unitário) e p. 102-112 (chuva de projeto e composição)" };
    }
  }

  /* escolha DECLARADA: auto = racional, salvo se o projetista fixou um limite de área (km²) e a bacia passa dele com CN informado */
  /* o método que vale: racional ou hut (a escolha declarada) */
  function escolherMetodo(b, ctx) {
    ctx = ctx || {}; b = b || {}; var m = ctx.metodo || "auto", lim = num(ctx.limiteRacionalKm2, null), A = num(b.areaKm2, 0), usar = m;
    if (m === "auto") usar = (lim != null && A > lim && fin(num(b.CN, NaN))) ? "hut" : "racional";
    return usar === "hut" ? "hut" : "racional";
  }
  /* ⚠ tc padrão POR MÉTODO: a Kirpich modificada tem os tempos 50 % maiores e é justificada pelo manual só para o hidrograma unitário do SCS (p. 86); no racional vale a Kirpich (p. 84) */
  var TC_PADRAO = { racional: "kirpich", hut: "kirpichMod" };
  function vazao(b, ctx) {
    ctx = ctx || {}; var m = ctx.metodo || "auto", lim = num(ctx.limiteRacionalKm2, null), A = num(b.areaKm2, 0), usar = escolherMetodo(b, ctx);
    var r = usar === "hut" ? hut(b, ctx) : racional(b, ctx);
    r.escolha = usar === "hut" ? "hidrograma unitário triangular" + (m === "auto" ? " (área acima do limite de " + lim + " km² informado)" : " (escolhido)") : "racional" + (m === "auto" ? (lim == null ? " (sem limite de área informado: as fontes não fixam um)" : " (área dentro do limite de " + lim + " km² informado)") : " (escolhido)");
    return r;
  }

  /* ------------------------------------------------------------------ SEÇÕES */
  function secCirc(Dm) {
    function th(y) { return 2 * Math.acos(Math.max(-1, Math.min(1, 1 - 2 * y / Dm))); }
    return { forma: "circ", D: Dm, H: Dm, cheia: Math.PI * Dm * Dm / 4, perCheio: Math.PI * Dm, yMaxManning: 0.938 * Dm,
      area: function (y) { var t = th(y); return Dm * Dm / 8 * (t - Math.sin(t)); }, topo: function (y) { return Dm * Math.sin(th(y) / 2); }, perim: function (y) { return Dm * th(y) / 2; } };
  }
  function secCel(B, H) {
    return { forma: "cel", D: H, H: H, B: B, cheia: B * H, perCheio: 2 * (B + H), yMaxManning: H, area: function (y) { return B * y; }, topo: function () { return B; }, perim: function (y) { return B + 2 * y; } };
  }
  function bisseccao(f, a, b) { var fa = f(a), m, k; for (k = 0; k < 120; k++) { m = (a + b) / 2; var fm = f(m); if ((fm < 0) === (fa < 0)) { a = m; fa = fm; } else b = m; if (b - a < 1e-10) break; } return (a + b) / 2; }
  /* profundidade crítica de UM barril e a carga específica Hc = dc + (A/T)/2; dc limitado a D (IPR-724, p. 95) */
  function critico(sec, q) {
    var g2 = q * q / G, yh = sec.H * (1 - 1e-7);
    function f(y) { return Math.pow(sec.area(y), 3) / sec.topo(y) - g2; }
    if (f(yh) < 0) return { dc: sec.H, cheio: true, Hc: sec.H + Math.pow(q / sec.cheia, 2) / (2 * G) };
    var dc = bisseccao(f, 1e-6, yh);
    return { dc: dc, cheio: false, Hc: dc + sec.area(dc) / (2 * sec.topo(dc)) };
  }
  function normal(sec, q, nM, S) {
    if (!(S > 0)) return { ok: false, motivo: "declividade nula ou negativa" };
    function cap(y) { var A = sec.area(y), P = sec.perim(y); return A * Math.pow(A / P, 2 / 3) * Math.sqrt(S) / nM; }
    var ym = sec.yMaxManning; if (q > cap(ym)) return { ok: false, motivo: "vazão acima da capacidade a seção plena (escoamento sob pressão)", capacidade: cap(ym) };
    var y = bisseccao(function (z) { return cap(z) - q; }, 1e-6, ym); var A = sec.area(y);
    return { ok: true, y: y, V: q / A, A: A, capacidade: cap(ym) };
  }

  /* ------------------------------------------------------------------ CONTROLE DE ENTRADA (HDS-5, apêndice A) */
  function entrada(p) {
    var D = DD(), c = D.HDS5_ENTRADA[p.hds];
    if (!c) return { ok: false, motivo: "Sem constantes do HDS-5 para a boca '" + p.hds + "'." };
    var sec = p.sec, q = p.Q / p.n, qad = q / (sec.cheia * Math.sqrt(sec.H)), x = D.KU_SI * qad, S = p.S, Lm = D.HDS5_LIMITES;
    var cr = critico(sec, q), hdU = cr.Hc / sec.H + c.K * Math.pow(x, c.M) - 0.5 * S, hdA = c.c * x * x + c.Y - 0.5 * S, hd, reg;
    if (qad <= Lm.naoAfogadaAte) { hd = hdU; reg = "não afogada (forma 1)"; }
    else if (qad >= Lm.afogadaDe) { hd = hdA; reg = "afogada"; }
    else {
      var xu = D.KU_SI * Lm.naoAfogadaAte, xa = D.KU_SI * Lm.afogadaDe, hu = cr.Hc / sec.H + c.K * Math.pow(xu, c.M) - 0.5 * S, ha = c.c * xa * xa + c.Y - 0.5 * S;
      /* a carga específica crítica muda com q: recalcula nas pontas para a interpolação ser coerente */
      var cu = critico(sec, Lm.naoAfogadaAte * sec.cheia * Math.sqrt(sec.H)); hu = cu.Hc / sec.H + c.K * Math.pow(xu, c.M) - 0.5 * S;
      hd = hu + (ha - hu) * (qad - Lm.naoAfogadaAte) / (Lm.afogadaDe - Lm.naoAfogadaAte); reg = "transição (interpolação linear entre as curvas, HDS-5 A.2)";
    }
    return { ok: true, HWD: hd, HW: hd * sec.H, regime: reg, qad: qad, dc: cr.dc, Hc: cr.Hc, constantes: c, fonte: "HDS-5, apêndice A, eq. A.1 e A.3, Tabela A.1 (" + c.rot + ")" };
  }

  /* ------------------------------------------------------------------ CONTROLE DE SAÍDA (IPR-724, eq. 2.02 a 2.04) */
  function saida(p) {
    var sec = p.sec, q = p.Q / p.n, A = sec.cheia, R = A / sec.perCheio, V = q / A, nM = p.nM, L = p.L, S = p.S, TW = p.TW == null ? 0 : p.TW;
    var Hf = 2 * G * nM * nM * L / Math.pow(R, 1.33) * V * V / (2 * G), Hv = V * V / (2 * G), He = p.Ke * Hv, H = Hv + He + Hf, cr = critico(sec, q);
    var ho = TW >= sec.H ? TW : Math.max(TW, (cr.dc + sec.H) / 2), HW = H + ho - L * S;
    return { ok: true, HW: HW, HWD: HW / sec.H, H: H, Hv: Hv, He: He, Hf: Hf, ho: ho, dc: cr.dc, V: V, TW: TW, imprecisoAbaixo075D: HW < 0.75 * sec.H, fonte: "IPR-724, eq. 2.02 a 2.04, p. 92-95 [pdf 96-99]" };
  }

  /* ------------------------------------------------------------------ AVALIAÇÃO COMPLETA DE UMA ALTERNATIVA */
  /* cfg = { forma: "tubular"|"celular", tipo: "BSTC".., dn | B,H, Q, L, cotaMont, cotaJus (geratriz inferior interna), nM, keId, TW, HWadm (m), cotaGreide, recobrimentoMin (m), QdProjeto (kN/m) } */
  function avaliar(cfg) {
    var D = DD(), pend = [], av = [], ver = [];
    var forma = cfg.forma === "celular" ? "celular" : "tubular", tipo = cfg.tipo || (forma === "celular" ? "BSCC" : "BSTC"), fam = (forma === "celular" ? D.CELULAR : D.TUBULAR)[tipo];
    if (!fam) return { ok: false, motivo: "Tipo de bueiro desconhecido: " + tipo, pendencias: ["escolha BSTC, BDTC, BTTC, BSCC, BDCC ou BTCC"] };
    var n = fam.linhas, sec, Dm, Bm = null, Q = num(cfg.Q, NaN), L = num(cfg.L, NaN), zm = num(cfg.cotaMont, NaN), zj = num(cfg.cotaJus, NaN);
    if (forma === "tubular") { Dm = num(cfg.dn, NaN); if (fam.dn.map(D.chaveDN).indexOf(D.chaveDN(Dm)) < 0) return { ok: false, motivo: tipo + " não tem projeto-tipo com Ø " + Dm + " m.", pendencias: ["escolha um dos diâmetros de " + tipo + ": " + fam.dn.join(", ") + " m"] }; sec = secCirc(Dm); }
    else { Bm = num(cfg.B, NaN); Dm = num(cfg.H, NaN); sec = secCel(Bm, Dm); }
    if (!(Q > 0)) pend.push("pendente: vazão de projeto (m³/s).");
    if (!(L > 0)) pend.push("pendente: comprimento do bueiro (m).");
    if (!fin(zm) || !fin(zj)) pend.push("pendente: cotas de fundo de montante e de jusante do bueiro.");
    var nM = num(cfg.nM, D.N_CONCRETO), keo = D.ke(forma, cfg.keId || (forma === "celular" ? "alas30" : "bolsa"));
    if (!keo) pend.push("pendente: tipo de boca de entrada (Ke).");
    if (keo && keo.bloqueada) pend.push("bloqueado: " + keo.rotulo + " — " + keo.bloqueada);
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend, tipo: tipo };
    var S = (zm - zj) / L;
    if (!(S > 0)) av.push("Declividade do bueiro " + (S * 100).toFixed(2).replace(".", ",") + " % (nula ou contra o fluxo): conferir as cotas.");
    var en = entrada({ sec: sec, n: n, Q: Q, S: S, hds: keo.hds }), TW = cfg.TW == null || cfg.TW === "" ? 0 : num(cfg.TW, 0);
    var sa = saida({ sec: sec, n: n, Q: Q, L: L, S: S, nM: nM, Ke: keo.ke, TW: TW });
    if (cfg.TW == null || cfg.TW === "") av.push("Sem cota d'água de jusante (TW) informada: adotado TW = 0 (jusante sem remanso); informe o nível de jusante para o controle de saída ser conservador.");
    var HW = Math.max(en.HW, sa.HW), ctrl = en.HW >= sa.HW ? "entrada" : "saída", cotaAgua = zm + HW;
    /* velocidade de saída: IPR-724, etapa VI, p. 98 [pdf 102] */
    var q1 = Q / n, Vs, areaS;
    if (ctrl === "saída") { var yS = TW >= sec.H ? sec.H : Math.min(sec.H, Math.max(TW, sa.dc)); areaS = yS >= sec.H ? sec.cheia : sec.area(yS); Vs = q1 / areaS; }
    else { var nn = normal(sec, q1, nM, S); if (nn.ok) { Vs = nn.V; areaS = nn.A; } else { Vs = q1 / sec.cheia; areaS = sec.cheia; } }
    var vmax = D.V_MAX_CONCRETO, dissip = Vs > vmax, deb = forma === "tubular" && D.DEB[tipo] ? D.DEB[tipo][D.chaveDN(Dm)] : null;
    /* verificações */
    var HWadm = num(cfg.HWadm, NaN);
    if (fin(HWadm)) ver.push({ id: "hw", ok: HW <= HWadm, texto: "HW = " + HW.toFixed(2) + " m " + (HW <= HWadm ? "≤" : ">") + " HW admissível " + HWadm.toFixed(2) + " m", fonte: "IPR-724, etapa I-d, p. 97 [pdf 101]" });
    else ver.push({ id: "hw", ok: null, texto: "pendente: informe a altura admissível de represamento HW (m) do projeto", fonte: "IPR-724, etapa I-d, p. 97" });
    /* ⚠ o limite de 2 D (IPR-724, p. 87) só diz até onde a FÓRMULA DE ORIFÍCIO vale; não é critério de aprovação do bueiro (revisão adversarial): aqui é informativo (ok sempre true) e, fora do limite, vira aviso */
    var cg = HW - sec.H / 2, lim = D.LIMITES.cargaCG.x * sec.H;
    ver.push({ id: "carga", ok: true, info: true, texto: "validade da fórmula de orifício: carga sobre o centro da seção " + cg.toFixed(2) + " m " + (cg <= lim ? "≤" : ">") + " 2 D = " + lim.toFixed(2) + " m (informativo, não reprova)", fonte: D.LIMITES.cargaCG.fonte });
    if (cg > lim) av.push("Carga sobre o centro da seção acima de 2 D: a fórmula de orifício do controle de saída perde a validade (IPR-724, p. 87); o resultado é só indicativo.");
    /* a cota d'água de montante contra o GREIDE menos a folga (premissa editável) */
    var zg = num(cfg.cotaGreide, NaN), folga = num(cfg.folgaGreide, D.FOLGA_GREIDE.m);
    if (fin(zg)) ver.push({ id: "greide", ok: cotaAgua <= zg - folga + 1e-9, texto: "cota d'água a montante " + cotaAgua.toFixed(2).replace(".", ",") + " m " + (cotaAgua <= zg - folga + 1e-9 ? "≤" : ">") + " greide " + zg.toFixed(2).replace(".", ",") + " m - folga " + folga.toFixed(2).replace(".", ",") + " m (" + (fin(num(cfg.folgaGreide, NaN)) ? "folga informada" : "folga PADRÃO RA, premissa editável") + ")", fonte: D.FOLGA_GREIDE.fonte });
    else ver.push({ id: "greide", ok: null, texto: "pendente: cota do greide sobre o bueiro para conferir o nível d'água de montante", fonte: D.FOLGA_GREIDE.fonte });
    ver.push({ id: "vel", ok: Vs <= vmax, texto: "velocidade de saída " + Vs.toFixed(2).replace(".", ",") + " m/s " + (Vs <= vmax ? "≤" : ">") + " " + vmax + " m/s (limite de erosão do concreto)", fonte: D.LIMITES.velocidade.fonte });
    if (sa.imprecisoAbaixo075D && ctrl === "saída") av.push("HW de controle de saída abaixo de 0,75 D: o método fica pouco preciso (" + D.LIMITES.hwPrecisao.fonte + ").");
    if (!en.ok) av.push(en.motivo);
    var areaTot = sec.cheia * n;
    return { ok: true, tipo: tipo, forma: forma, linhas: n, D: Dm, B: Bm, Q: Q, q1: q1, L: L, S: S, nM: nM, ke: keo, entrada: en, saida: sa, HW: HW, HWD: HW / sec.H, controle: ctrl, cotaAgua: cotaAgua, V: Vs, areaSaida: areaS, Vcheia: q1 / sec.cheia,
      dissipador: dissip, deb: dissip ? (deb || (forma === "celular" ? "pendente: dissipador de saída de celular (desenhos 5.x/7.x do IPR-736 não lidos)" : null)) : null, areaTotal: areaTot, verificacoes: ver, avisos: av, pendencias: [],
      aprovado: ver.every(function (v) { return v.ok !== false; }) && ver.some(function (v) { return v.id === "hw" && v.ok === true; }) };
  }

  /* alternativas: percorre as seções com projeto-tipo, da menor área para a maior; a 1ª aprovada é a sugestão */
  function alternativas(cfgBase, opc) {
    var D = DD(), lista = [], forma = cfgBase.forma === "celular" ? "celular" : "tubular", T = forma === "celular" ? D.CELULAR : D.TUBULAR;
    Object.keys(T).forEach(function (tipo) {
      var f = T[tipo];
      (forma === "celular" ? f.secoes : f.dn).forEach(function (s) {
        var c = {}, k; for (k in cfgBase) c[k] = cfgBase[k];
        c.tipo = tipo; if (forma === "celular") { c.B = s[0]; c.H = s[1]; } else c.dn = s;
        var r = avaliar(c); if (!r.ok) return; r.rotulo = tipo + " " + (forma === "celular" ? s[0] + " x " + s[1] + " m" : "Ø " + Math.round(s * 100) + " cm"); lista.push(r);
      });
    });
    lista.sort(function (a, b) { return a.areaTotal - b.areaTotal || a.linhas - b.linhas; });
    var sug = null; lista.forEach(function (r) { if (!sug && r.aprovado) sug = r; });
    return { lista: lista, sugestao: sug };
  }

  /* ------------------------------------------------------------------ RECOBRIMENTO E CLASSE DO TUBO */
  /* topo externo do tubo na boca de montante e de jusante; recobrimento = cota do greide - topo externo mais alto. dn em m. */
  function recobrimento(cfg) {
    var D = DD(), e = cfg.forma === "celular" ? D.CEL_PAREDE : (D.TUBO_E[D.chaveDN(cfg.dn)] || null), H = cfg.forma === "celular" ? num(cfg.H, NaN) : num(cfg.dn, NaN), pend = [];
    var zm = num(cfg.cotaMont, NaN), zj = num(cfg.cotaJus, NaN), zg = num(cfg.cotaGreide, NaN);
    if (e == null) pend.push("espessura da parede do tubo sem fonte para este diâmetro");
    if (!fin(zg)) pend.push("pendente: cota do greide da via sobre o bueiro (eixo e greide da INF-3)");
    if (pend.length) return { ok: false, motivo: pend[0], pendencias: pend };
    var topoM = zm + H + e, topoJ = zj + H + e, /* recobrimento (o MENOR) = greide - topo externo mais ALTO; aterro MÁXIMO (para a classe do tubo) = greide - topo externo mais BAIXO */
    topo = Math.max(topoM, topoJ), topoBaixo = Math.min(topoM, topoJ), rec = zg - topo, aterroMax = zg - topoBaixo, min = num(cfg.recobrimentoMin, NaN), r = { ok: true, recobrimento: rec, aterroMax: aterroMax, topoExterno: topo, topoExternoBaixo: topoBaixo, e: e, avisos: [], pendencias: [] };
    r.minimo = fin(min) ? min : null;
    r.ok2 = fin(min) ? rec >= min : null;
    if (!fin(min)) r.pendencias.push("pendente: recobrimento mínimo do projeto (IPR-724, p. 29 [pdf 33]: os recobrimentos máximo e mínimo devem constar do projeto do bueiro). Referência do álbum 2018: " + D.RECOB_MIN_CA.toFixed(2).replace(".", ",") + " m (desenho 6.2, classe CA-1, altura de aterro de 1,0 a 3,5 m).");
    if (cfg.forma !== "celular") { var cls = classeCA(aterroMax); r.classeCA = cls; }
    return r;
  }
  /* classe CA do desenho 6.2 (2018, SUPERADO pela Emenda 3, que não obtivemos): menor classe cuja faixa de altura de aterro contém H (H = o aterro MÁXIMO sobre o tubo).
     ⚠ NÃO CONFERIDO com a Emenda 3: serve de referência, nunca de especificação (campo superada = true). */
  function classeCA(H) {
    var D = DD(), i;
    if (H < D.RECOB_MIN_CA) return { classe: null, motivo: "aterro de " + H.toFixed(2).replace(".", ",") + " m abaixo de 1,0 m, o mínimo do desenho 6.2 (IPR-736, 2018)" };
    for (i = 0; i < D.CLASSES_CA.length; i++) if (H >= D.CLASSES_CA[i].min && H <= D.CLASSES_CA[i].max) return { classe: D.CLASSES_CA[i].id, superada: true, fonte: "IPR-736, desenho 6.2 (2018, SUBSTITUÍDO pela Emenda 3 — NÃO CONFERIDO) [pdf 78]", aviso: "faixas da edição 2018, superadas pela Emenda 3 (não obtida): referência apenas, confirmar a classe no IPR-736 vigente" };
    return { classe: null, motivo: "aterro de " + H.toFixed(2).replace(".", ",") + " m acima de 8,5 m, o máximo do desenho 6.2 (IPR-736, 2018): exige cálculo específico" };
  }
  /* menor classe PA1..PA4 da NBR 8890:2020 (Tabela A.5) cuja força isenta de fissura (Qd x DN) atende a carga de projeto informada (kN/m) */
  function classeNBR8890(dn, cargaKNm) {
    var D = DD(), c = num(cargaKNm, NaN);
    if (!fin(c)) return { classe: null, pendente: true, motivo: "pendente: informe a carga de projeto do tubo (kN/m) calculada para o recobrimento e o tipo de berço (Marston-Spangler/ABTC); a NBR 8890 dá a resistência das classes, não a carga do solo." };
    for (var i = 0; i < D.NBR8890.classes.length; i++) { var k = D.NBR8890.classes[i], F = k.fissura * dn; if (F >= c) return { classe: k.id, forcaFissura: F, forcaRuptura: k.ruptura * dn, fonte: D.NBR8890.fonte, exemplarLicenciado: false }; }
    return { classe: null, motivo: "carga acima da classe PA4 (" + (D.NBR8890.classes[3].fissura * dn).toFixed(0) + " kN/m): fora do que as classes do tubo cobrem; estudar outra solução (a indicação de galeria celular que havia aqui NÃO foi conferida na norma e foi retirada)." };
  }

  var Hid = { VERSAO: 2, TC_FORMULAS: TC_FORMULAS, TC_PADRAO: TC_PADRAO, escolherMetodo: escolherMetodo, interpTab: interpTab, tabValida: tabValida, fatorFS: fatorFS, fatorFA_A: fatorFA_A, fatorFA_B: fatorFA_B, efetivos: efetivos, tempoConcentracao: tempoConcentracao, intensidade: intensidade, racional: racional, hut: hut, vazao: vazao, mockusS: mockusS, mockusD: mockusD,
    secCirc: secCirc, secCel: secCel, critico: critico, normal: normal, entrada: entrada, saida: saida, avaliar: avaliar, alternativas: alternativas, recobrimento: recobrimento, classeCA: classeCA, classeNBR8890: classeNBR8890, G: G };
  global.InfBueiroHid = Hid;
  if (typeof module !== "undefined" && module.exports) module.exports = Hid;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
