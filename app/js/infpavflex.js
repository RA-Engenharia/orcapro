/* =====================================================================
 * infpavflex.js — PAVIMENTO FLEXÍVEL PELO MÉTODO DO DNER (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * FONTE ÚNICA: DNIT IPR-719, Manual de Pavimentação (3ª ed., 2006, versão corrigida com errata 1), "Dimensionamento do pavimento — Pavimento flexível — Método do DNER"
 * (base: Turnbull, Foster e Ahlvin, USACE, e a pista experimental da AASHTO). "p." = número impresso no rodapé; "PDF" = página do arquivo (diferença de 3).
 *   · espessura total em função de N e do CBR — Figura 43 e a equação impressa sob ela:  Ht = 77,67 · N^0,0482 · CBR^−0,598   (cm; p. 149, PDF 152);
 *   · Tabela 31 — coeficientes de equivalência estrutural K (p. 146, PDF 149); Tabela 32 — espessura mínima de revestimento betuminoso por faixa de N (p. 147, PDF 150);
 *   · inequações das camadas (p. 148, PDF 151):  R·KR + B·KB ≥ H20 ;  R·KR + B·KB + h20·KS ≥ Hn ;  R·KR + B·KB + h20·KS + hn·KRef ≥ Hm ;
 *   · classificação e requisitos dos materiais (p. 142, PDF 145): subleito (expansão ≤ 2 %, CBR ≥ 2 %); reforço (CBR maior que o do subleito, expansão ≤ 1 %); sub-base (CBR ≥ 20 %,
 *     IG = 0, expansão ≤ 1 %); base (CBR ≥ 80 %, expansão ≤ 0,5 %, LL ≤ 25 % e IP ≤ 6 %, ou equivalente de areia > 30; com N ≤ 5·10^6 aceita CBR ≥ 60 % e as faixas E e F);
 *   · espessuras de camada granular (p. 147, PDF 150): compactação máxima 20 cm, mínima 10 cm; espessura construtiva mínima 15 cm;
 *   · mesmo com sub-base de CBR maior que 20, a camada que a protege é calculada como se fosse 20 (H20, h20) — p. 147; CBR < 2: substituir, no mínimo 1 m, por material de CBR > 2 — p. 147;
 *   · drenagem superficial adequada e lençol rebaixado a pelo menos 1,50 m do greide de regularização — premissa do gráfico (p. 147).
 *
 * PREMISSAS DESTE MOTOR (não são do manual; ficam escritas no memorial): arredondamento da espessura de cada camada PARA CIMA, ao centímetro (o manual não manda arredondar);
 * a espessura de revestimento é a MÍNIMA da Tabela 32 se a pessoa não informar outra; K da sub-base e do reforço = 1,00 (camadas granulares) se não escolher outro material.
 * ⚠ A equação reproduz o ábaco, mas é o ajuste impresso: para N < 10^5 com CBR baixo ela dá mais que a curva desenhada (leitura da Figura 43: ~55 cm em N = 10^3, CBR 2; a equação dá 72 cm).
 *   O motor avisa quando N < 10^5 ou fora de 10^3 a 10^9 (limites do gráfico).
 * ⚠ Tratamento superficial (N ≤ 10^6, Tabela 32): o manual diz que a espessura "é perfeitamente desprezível" (p. 148); entra como R = 0 na inequação e SEM camada de revestimento
 *   na seção (o revestimento vai por área no orçamento).
 * Teste: node tools/test-infpavflex.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }

  var DOC = "DNIT IPR-719 (Manual de Pavimentação, 2006)";
  var F = {
    eq: DOC + ", Figura 43 e equação Ht = 77,67·N^0,0482·CBR^−0,598, p. 149 (PDF 152)",
    K: DOC + ", Tabela 31, p. 146 (PDF 149)", Rmin: DOC + ", Tabela 32, p. 147 (PDF 150)", ineq: DOC + ", p. 148 (PDF 151): inequações das camadas",
    mat: DOC + ", p. 142 (PDF 145): classificação dos materiais", esp: DOC + ", p. 147 (PDF 150): espessuras de compactação e construtiva", trafego: DOC + ", p. 143-146 (PDF 146-149): tráfego, N e FR"
  };
  /* Tabela 31 (p. 146) */
  var MATERIAIS = {
    cbuq: { rotulo: "Concreto betuminoso (CBUQ)", curto: "CBUQ", K: 2.0, betuminoso: true }, pre_quente: { rotulo: "Pré-misturado a quente, graduação densa", K: 1.7, betuminoso: true },
    pre_frio: { rotulo: "Pré-misturado a frio, graduação densa", K: 1.4, betuminoso: true }, penetracao: { rotulo: "Betuminoso por penetração", K: 1.2, betuminoso: true },
    granular: { rotulo: "Camada granular", K: 1.0, betuminoso: false }, solo_cimento_45: { rotulo: "Solo-cimento, resistência a 7 dias > 45 kg/cm²", K: 1.7, betuminoso: false },
    solo_cimento_28: { rotulo: "Solo-cimento, resistência a 7 dias entre 28 e 45 kg/cm²", K: 1.4, betuminoso: false }, solo_cimento_21: { rotulo: "Solo-cimento, resistência a 7 dias entre 21 e 28 kg/cm²", K: 1.2, betuminoso: false }
  };
  /* Tabela 32 (p. 147): faixas de N. R em cm; tsd = tratamento superficial (espessura desprezível, p. 148) */
  var FAIXAS_R = [
    { ate: 1e6, rotulo: "N ≤ 10^6", tipo: "tsd", cm: 0, texto: "Tratamentos superficiais betuminosos" },
    { ate: 5e6, rotulo: "10^6 < N ≤ 5·10^6", tipo: "revest", cm: 5.0, texto: "Revestimentos betuminosos com 5,0 cm de espessura" },
    { ate: 1e7, rotulo: "5·10^6 < N ≤ 10^7", tipo: "cbuq", cm: 7.5, texto: "Concreto betuminoso com 7,5 cm de espessura" },
    { ate: 5e7, rotulo: "10^7 < N ≤ 5·10^7", tipo: "cbuq", cm: 10.0, texto: "Concreto betuminoso com 10,0 cm de espessura" },
    { ate: Infinity, rotulo: "N > 5·10^7", tipo: "cbuq", cm: 12.5, texto: "Concreto betuminoso com 12,5 cm de espessura" }
  ];
  var LIM = { cbrSubleitoMin: 2, expSubleitoMax: 2, expReforcoMax: 1, cbrSubBaseMin: 20, expSubBaseMax: 1, cbrBaseMin: 80, cbrBaseMinN5: 60, N5: 5e6, expBaseMax: 0.5, llBaseMax: 25, ipBaseMax: 6, eaMin: 30,
    compMax: 20, compMin: 10, construtivaMin: 15, substituicaoM: 1.0, lencolM: 1.5 };

  /* Ht (cm) — Figura 43, p. 149. N = repetições do eixo-padrão de 8,2 tf; cbr em %. */
  function espessuraTotal(N, cbr) { N = Number(N); cbr = Number(cbr); if (!fin(N) || !fin(cbr) || !(N > 0) || !(cbr > 0)) return null; return 77.67 * Math.pow(N, 0.0482) * Math.pow(cbr, -0.598); }
  /* Leitura do ÁBACO (Figura 43, p. 149, PDF 152): cada curva é uma RETA em log N, de 10^3 a 10^9; [H(10^3), H(10^9)] em cm, tirados do desenho vetorial do PDF (moldura 0 a 140 cm).
     ⚠ É só CONFERÊNCIA: a equação impressa fica de 2 a 18 % ACIMA do ábaco para N ≥ 10^5 (maior a diferença com CBR 20 e N alto); o dimensionamento usa a equação (do lado seguro). */
  var ABACO = { 20: [14.9, 29.8], 15: [18.4, 38.9], 12: [20.4, 43.5], 10: [21.9, 50.5], 8: [25.0, 59.0], 7: [26.7, 63.1], 6: [29.5, 68.4], 5: [32.8, 78.4], 4: [35.9, 88.4], 3: [40.0, 102.9], 2: [53.3, 136.4] };
  function espessuraAbaco(N, cbr) {
    N = Number(N); cbr = Number(cbr); if (!fin(N) || !fin(cbr) || N < 1e3 || N > 1e9 || cbr < 2 || cbr > 20) return null;
    var ks = Object.keys(ABACO).map(Number).sort(function (a, b) { return a - b; }), lo = ks[0], hi = ks[ks.length - 1], i, t = (Math.log(N) / Math.LN10 - 3) / 6;
    function h(c) { var a = ABACO[c]; return a[0] + (a[1] - a[0]) * t; }
    for (i = 0; i + 1 < ks.length; i++) if (cbr >= ks[i] - 1e-9 && cbr <= ks[i + 1] + 1e-9) { lo = ks[i]; hi = ks[i + 1]; break; }
    if (hi === lo) return h(lo);
    var f = (Math.log(cbr) - Math.log(lo)) / (Math.log(hi) - Math.log(lo));
    return h(lo) + (h(hi) - h(lo)) * f;
  }
  function faixaR(N) { for (var i = 0; i < FAIXAS_R.length; i++) if (N <= FAIXAS_R[i].ate) return FAIXAS_R[i]; return FAIXAS_R[FAIXAS_R.length - 1]; }
  function espessuraMinimaRevestimento(N) { var f = faixaR(N); return { cm: f.cm, tipo: f.tipo, faixa: f.rotulo, texto: f.texto, fonte: F.Rmin }; }
  function sobe(v, passo) { passo = passo > 0 ? passo : 1; return Math.ceil(v / passo - 1e-9) * passo; }
  function r2(v) { return Math.round(v * 100) / 100; }

  /* verificações de material (p. 142). Ensaio não informado = pendência (não reprova e não aprova). */
  function checarMaterial(papel, m, N, v, pend) {
    function cond(ok, t, extra) { var x = { ok: ok, papel: papel, texto: papel + ": " + t, fonte: F.mat }; if (extra) Object.keys(extra).forEach(function (k) { x[k] = extra[k]; }); v.push(x); }
    function falta(c) { pend.push(papel + ": " + c + " não informado (ensaio do material); conferir antes de adotar."); }
    var cbr = num(m.cbr, NaN), exp = num(m.exp, NaN);
    if (papel === "Subleito") {
      if (fin(cbr)) cond(cbr >= LIM.cbrSubleitoMin - 1e-9, "CBR " + fmt(cbr, 1) + " % (mínimo " + LIM.cbrSubleitoMin + " %)"); else falta("CBR");
      if (fin(exp)) cond(exp <= LIM.expSubleitoMax + 1e-9, "expansão " + fmt(exp, 2) + " % (máximo " + LIM.expSubleitoMax + " %)"); else falta("expansão");
    } else if (papel === "Reforço do subleito") {
      if (fin(exp)) cond(exp <= LIM.expReforcoMax + 1e-9, "expansão " + fmt(exp, 2) + " % (máximo " + LIM.expReforcoMax + " %, sobrecarga de 10 lb)"); else falta("expansão");
    } else if (papel === "Sub-base") {
      if (fin(cbr)) cond(cbr >= LIM.cbrSubBaseMin - 1e-9, "CBR " + fmt(cbr, 1) + " % (mínimo " + LIM.cbrSubBaseMin + " %)", { campo: "cbr", cbr: cbr, minimo: LIM.cbrSubBaseMin }); else falta("CBR");
      if (fin(exp)) cond(exp <= LIM.expSubBaseMax + 1e-9, "expansão " + fmt(exp, 2) + " % (máximo " + LIM.expSubBaseMax + " %)"); else falta("expansão");
      var ig = num(m.ig, NaN); if (fin(ig)) cond(ig === 0, "IG " + fmt(ig, 0) + " (exigido 0)"); else falta("índice de grupo (IG)");
    } else if (papel === "Base") {
      var minB = N <= LIM.N5 ? LIM.cbrBaseMinN5 : LIM.cbrBaseMin;
      if (fin(cbr)) cond(cbr >= minB - 1e-9, "CBR " + fmt(cbr, 1) + " % (mínimo " + minB + " %" + (N <= LIM.N5 ? ", N ≤ 5·10^6, faixas granulométricas E ou F" : "") + ")", { campo: "cbr", cbr: cbr, minimo: minB }); else falta("CBR");
      if (fin(exp)) cond(exp <= LIM.expBaseMax + 1e-9, "expansão " + fmt(exp, 2) + " % (máximo " + LIM.expBaseMax + " %)"); else falta("expansão");
      var ll = num(m.ll, NaN), ip = num(m.ip, NaN), ea = num(m.ea, NaN);
      if (fin(ll) && fin(ip)) { var okLP = ll <= LIM.llBaseMax + 1e-9 && ip <= LIM.ipBaseMax + 1e-9; if (okLP) cond(true, "LL " + fmt(ll, 0) + " % e IP " + fmt(ip, 0) + " % (máximos 25 e 6)"); else cond(fin(ea) && ea > LIM.eaMin, "LL " + fmt(ll, 0) + " % / IP " + fmt(ip, 0) + " % acima de 25 / 6: só vale com equivalente de areia > 30" + (fin(ea) ? " (EA " + fmt(ea, 0) + ")" : " (EA não informado)")); }
      else pend.push("Base: limite de liquidez e índice de plasticidade não informados; conferir antes de adotar.");
    }
  }

  /* dimensionar(e) → { ok, motivo?, N, H:{Hm,Hn,H20}, R:{cm,minimoCm,tsd,...}, camadas:[{id,nome,material,espessura(m)}], detalhe:[{id,nome,material,K,cm,calculadoCm,compactacao}], inequacoes:[…],
        verificacoes:[…], avisos[], pendencias[], fontes[], espessuraPavimentoCm }
     e: { N, cbrSubleito, expSubleito, revestimento:{ material, espessuraCm }, base:{ material, cbr, exp, ll, ip, ea, nome }, subBase:{ material, cbr, exp, ig, nome },
          reforco:{ usar, material, cbr, exp, nome }, arredondarCm (padrão 1) } */
  function dimensionar(e) {
    e = e || {}; var out = { ok: false, avisos: [], pendencias: [], verificacoes: [], fontes: [F.eq, F.K, F.Rmin, F.ineq, F.mat, F.esp], camadas: [], detalhe: [], inequacoes: [] };
    var N = num(e.N, NaN), cbrS = num(e.cbrSubleito, NaN), passo = num(e.arredondarCm, 1);
    if (!(passo > 0) || passo > 5) passo = 1;
    if (!fin(N) || !(N > 0)) { out.motivo = "Informe o número N (maior que zero) — veja o tráfego."; return out; }
    if (!fin(cbrS) || !(cbrS > 0)) { out.motivo = "Informe o CBR do subleito (ensaio, em %)."; return out; }
    out.N = N; out.cbrSubleito = cbrS; out.passoCm = passo;
    if (N < 1e3 || N > 1e9) out.avisos.push("N = " + N.toExponential(2) + " fora do intervalo do gráfico (10^3 a 10^9, Figura 43): a equação extrapola.");
    else if (N < 1e5) out.avisos.push("N abaixo de 10^5: a equação impressa dá espessura MAIOR que a curva desenhada da Figura 43 (do lado seguro); confirmar com a leitura do ábaco se o custo pesar.");
    checarMaterial("Subleito", { cbr: cbrS, exp: e.expSubleito }, N, out.verificacoes, out.pendencias);
    if (cbrS < LIM.cbrSubleitoMin - 1e-9) { out.motivo = "Subleito com CBR " + fmt(cbrS, 1) + " % (< 2 %): substituir o material, no mínimo 1 m, por outro de CBR maior que 2 % (" + DOC + ", p. 147) e dimensionar com o novo CBR."; return out; }
    var expS = num(e.expSubleito, NaN); if (fin(expS) && expS > LIM.expSubleitoMax + 1e-9) { out.motivo = "Subleito com expansão " + fmt(expS, 2) + " % (> 2 %): não atende ao manual; tratar ou substituir o material."; return out; }
    /* espessuras totais */
    var Hm = espessuraTotal(N, cbrS), H20 = espessuraTotal(N, LIM.cbrSubBaseMin), H20eq = H20, ref = e.reforco && e.reforco.usar === true ? e.reforco : null, cbrR = ref ? num(ref.cbr, NaN) : NaN, Hn = null;
    if (ref) {
      if (!fin(cbrR) || !(cbrR > cbrS)) { out.motivo = "Reforço do subleito: o CBR do reforço (" + fmt(cbrR, 1) + " %) tem de ser maior que o do subleito (" + fmt(cbrS, 1) + " %) — " + DOC + ", p. 142."; return out; }
      Hn = espessuraTotal(N, cbrR);
    }
    /* B6 — OPÇÃO CONSERVADORA (desligada por padrão): H20 × 1,2 para N > 10^7. ⚠ Fonte: "DNER 1981" (citada na prática de projeto), NÃO CONFERIDA na biblioteca da RA (o IPR-719 lido não traz esse fator): só entra se a pessoa ligar, e fica registrada como premissa */
    if (e.conservador12H20 === true) {
      if (N > 1e7) { H20eq = H20 * 1.2; out.avisos.push("OPÇÃO CONSERVADORA LIGADA: H20 multiplicado por 1,2 para N > 10^7 (" + fmt(H20, 1) + " → " + fmt(H20eq, 1) + " cm). Fonte: DNER 1981, NÃO CONFERIDO na biblioteca da RA — decisão do projetista."); out.pendencias.push("Fator 1,2·H20 (N > 10^7): fonte DNER 1981 não conferida na biblioteca; confirmar a origem antes de adotar."); out.fator12 = true; }
      else out.avisos.push("Opção conservadora 1,2·H20 ligada, mas N ≤ 10^7: não se aplica (nada mudou).");
    }
    out.H = { Hm: r2(Hm), Hn: Hn == null ? null : r2(Hn), H20: r2(H20), H20adotado: r2(H20eq), CBRm: cbrS, CBRn: ref ? cbrR : null };
    var ab = espessuraAbaco(N, cbrS), ab20 = espessuraAbaco(N, 20); if (ab != null) out.H.abacoHm = r2(ab); if (ab20 != null) out.H.abacoH20 = r2(ab20);
    if (cbrS >= LIM.cbrSubBaseMin - 1e-9) out.avisos.push("Subleito com CBR ≥ 20 %: Hm ≤ H20; a sub-base só entra se a inequação exigir.");
    /* revestimento */
    var rv = e.revestimento || {}, fx = espessuraMinimaRevestimento(N), mR = MATERIAIS[rv.material] || (fx.tipo === "tsd" ? null : MATERIAIS.cbuq), Rcm, KR, tsd = false;
    var Rusr = num(rv.espessuraCm, NaN);
    if (rv.material === "tsd" && fx.tipo !== "tsd") { out.motivo = "Tratamento superficial só vale para N ≤ 10^6 (Tabela 32, " + DOC + ", p. 147); com N = " + N.toExponential(2) + " escolha um revestimento betuminoso."; return out; }
    if (fx.tipo === "tsd" && !(fin(Rusr) && Rusr > 0) && (!rv.material || rv.material === "tsd")) { tsd = true; Rcm = 0; KR = 0; }
    else {
      if (!mR || !mR.betuminoso) { out.motivo = "Revestimento: escolha um material betuminoso (Tabela 31)."; return out; }
      KR = mR.K; Rcm = fx.cm > 0 ? fx.cm : 0;
      if (fin(Rusr) && Rusr > 0) { if (fx.cm > 0 && Rusr < fx.cm - 1e-9) out.avisos.push("Revestimento informado (" + fmt(Rusr, 1) + " cm) abaixo do mínimo da Tabela 32 (" + fmt(fx.cm, 1) + " cm) para " + fx.faixa + ": adotado o mínimo."); else Rcm = Rusr; }
      if (!(Rcm > 0)) { out.motivo = "Revestimento sem espessura: para N ≤ 10^6 a Tabela 32 pede tratamento superficial (sem espessura mínima); escolha tratamento superficial ou informe a espessura do revestimento betuminoso que você quer adotar."; return out; }
      if (fx.tipo === "cbuq" && mR.K < 2 - 1e-9) out.avisos.push("Tabela 32 pede concreto betuminoso nesta faixa de N; o material escolhido (K " + fmt(mR.K, 2) + ") é outro: justificar no projeto.");
    }
    out.R = { cm: Rcm, minimoCm: fx.cm, tsd: tsd, K: KR, faixa: fx.faixa, texto: fx.texto, material: tsd ? "Tratamento superficial betuminoso" : mR.rotulo, fonte: F.Rmin };
    /* base */
    var bs = e.base || {}, mB = MATERIAIS[bs.material] || MATERIAIS.granular, KB = mB.K;
    if (mB.betuminoso) { out.motivo = "Base: este motor dimensiona base granular ou de solo-cimento (Tabela 31); base betuminosa não entra aqui."; return out; }
    if (mB.K === 1.0) checarMaterial("Base", bs, N, out.verificacoes, out.pendencias);
    var B = (H20eq - Rcm * KR) / KB, Bcm = Math.max(B, LIM.construtivaMin);
    Bcm = sobe(Bcm, passo);
    if (B < LIM.construtivaMin) out.avisos.push("Base calculada " + fmt(B, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm (" + DOC + ", p. 147): adotado 15 cm.");
    /* sub-base e reforço */
    var sb = e.subBase || {}, mS = MATERIAIS[sb.material] || MATERIAIS.granular, KS = mS.K, KRef = 1;
    var lhsB = Rcm * KR + Bcm * KB, hS = 0, hR = 0;
    if (mS.betuminoso) { out.motivo = "Sub-base: material granular ou de solo-cimento (Tabela 31)."; return out; }
    var alvoS = ref ? Hn : Hm;   /* sem reforço, a sub-base protege o subleito (Hm); com reforço, protege o reforço (Hn) */
    var faltaS = alvoS - lhsB;
    if (faltaS > 1e-9) { hS = Math.max(sobe(faltaS / KS, passo), LIM.construtivaMin); if (faltaS / KS < LIM.construtivaMin) out.avisos.push("Sub-base calculada " + fmt(faltaS / KS, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm: adotado 15 cm."); }
    if (hS > 0) checarMaterial("Sub-base", sb, N, out.verificacoes, out.pendencias);
    var mRef = ref ? (MATERIAIS[ref.material] || MATERIAIS.granular) : null; if (ref) KRef = mRef.K;
    if (ref) {
      var faltaR = Hm - (lhsB + hS * KS);
      if (faltaR > 1e-9) { hR = Math.max(sobe(faltaR / KRef, passo), LIM.construtivaMin); if (faltaR / KRef < LIM.construtivaMin) out.avisos.push("Reforço calculado " + fmt(faltaR / KRef, 1) + " cm, abaixo da espessura construtiva mínima de 15 cm: adotado 15 cm."); }
      if (hR > 0) checarMaterial("Reforço do subleito", ref, N, out.verificacoes, out.pendencias);
      else out.avisos.push("O reforço informado não é necessário (a base e a sub-base já protegem o subleito): fica fora da seção.");
    }
    /* ineqs (p. 148) com as espessuras ADOTADAS */
    var l1 = Rcm * KR + Bcm * KB, l2 = l1 + hS * KS, l3 = l2 + hR * KRef;
    out.inequacoes.push({ id: "I1", texto: "R·KR + B·KB ≥ H20" + (out.fator12 ? " (× 1,2, opção conservadora)" : ""), esq: r2(l1), dir: r2(H20eq), ok: l1 >= H20eq - 1e-6 });
    if (ref) out.inequacoes.push({ id: "I2", texto: "R·KR + B·KB + h20·KS ≥ Hn", esq: r2(l2), dir: r2(Hn), ok: l2 >= Hn - 1e-6 });
    out.inequacoes.push({ id: ref ? "I3" : "I2", texto: ref ? "R·KR + B·KB + h20·KS + hn·KRef ≥ Hm" : "R·KR + B·KB + h20·KS ≥ Hm", esq: r2(ref ? l3 : l2), dir: r2(Hm), ok: (ref ? l3 : l2) >= Hm - 1e-6 });
    out.espessuraPavimentoCm = Rcm + Bcm + hS + hR;
    /* camadas */
    /* M4: sobrelargura (m por lado, além da borda da pista/sarjeta) é PREMISSA do projetista por camada; vazia = 0 NA CONTA e PENDENTE no orçamento (nunca zero em silêncio) */
    var semSobre = [];
    function sobre(id, obj) { var x = obj && obj.sobrelargura != null && obj.sobrelargura !== "" ? num(obj.sobrelargura, NaN) : null; if (x == null) { if (id !== "rev") semSobre.push(id); return 0; } return fin(x) && x >= 0 && x <= 2 ? x : 0; }
    function det(id, nome, mat, K, calc, cm, ex) { return { id: id, nome: nome, material: mat, K: K, calculadoCm: calc == null ? null : r2(calc), cm: cm, compactacao: cm > 0 ? Math.ceil(cm / LIM.compMax - 1e-9) : 0, excesso: ex || 0 }; }
    var matNome = function (m, d, o) { return txt(o && o.nome).trim() || d; };
    if (!tsd) /* o nome curto "CBUQ" é o da biblioteca de seções (js/infviasecao.js): vias com o mesmo material somam na MESMA linha do orçamento */
    if (!tsd) out.detalhe.push(det("rev", "Revestimento", matNome(mR, mR.curto || mR.rotulo, rv), KR, Rcm, Rcm, 0));
    out.detalhe.push(det("base", "Base", matNome(mB, mB.K === 1 ? "Base granular" : mB.rotulo, bs), KB, B, Bcm, sobre("base", bs)));
    if (hS > 0) out.detalhe.push(det("sub", "Sub-base", matNome(mS, mS.K === 1 ? "Sub-base granular" : mS.rotulo, sb), KS, faltaS / KS, hS, sobre("sub", sb)));
    if (hR > 0) out.detalhe.push(det("ref", "Reforço do subleito", matNome(mRef, mRef.K === 1 ? "Reforço do subleito (solo selecionado)" : mRef.rotulo, ref), KRef, (Hm - (lhsB + hS * KS)) / KRef, hR, sobre("ref", ref)));
    out.detalhe.forEach(function (d) {
      out.camadas.push({ id: d.id, nome: d.nome, material: d.material, espessura: r2(d.cm) / 100, excesso: d.excesso });
      if (d.id !== "rev" && d.cm > 0 && d.compactacao > 1) out.avisos.push(d.nome + " com " + fmt(d.cm, 0) + " cm: executar em " + d.compactacao + " camadas de compactação (máximo 20 cm cada; mínimo 10 cm) — " + DOC + ", p. 147.");
    });
    out.verificacoes.forEach(function (v) { if (!v.ok) out.pendencias.push("NÃO ATENDE: " + v.texto); });
    out.inequacoes.forEach(function (q) { if (!q.ok) out.pendencias.push("Inequação " + q.id + " não atendida (" + q.texto + ": " + fmt(q.esq, 1) + " < " + fmt(q.dir, 1) + ")."); });
    out.pendencias.push("Premissas fora do manual: arredondamento para cima ao " + (passo === 1 ? "centímetro" : fmt(passo, 1) + " cm") + "; ensaios de CBR e expansão dos materiais devem constar do projeto (os números aqui são os informados).");
    out.pendencias.push("Drenagem superficial adequada e lençol freático rebaixado a pelo menos 1,50 m do greide de regularização (premissa do gráfico, " + DOC + ", p. 147): verificar em projeto.");
    if (semSobre.length) { out.sobrelarguraPendente = semSobre.slice(); out.pendencias.push("Sobrelargura (m por lado) da camada " + semSobre.join(", ") + " NÃO informada: a quantidade usa 0 e fica PENDENTE no orçamento (premissa do projetista: base e sub-base costumam passar da borda da pista)."); }
    /* A1 — verificação de material REPROVADA trava o pavimento (ok = false), com o motivo e o número; a pessoa recebe a saída: trocar o material ou engrossar a camada (revisão 06/12) */
    var reprov = out.verificacoes.filter(function (v) { return !v.ok; }); out.reprovadas = reprov.map(function (v) { return v.texto; }); out.sugestoes = [];
    reprov.forEach(function (v) {
      if (v.papel === "Sub-base" && v.campo === "cbr") { var Hc = espessuraTotal(N, v.cbr); out.sugestoes.push("Sub-base com CBR " + fmt(v.cbr, 1) + " %: trocar por material com CBR ≥ " + v.minimo + " % OU, mantendo este material, ele passa a proteger o subleito como se fosse o solo de CBR " + fmt(v.cbr, 1) + " %: seria preciso R·KR + B·KB ≥ H" + fmt(v.cbr, 0) + " = " + fmt(Hc, 1) + " cm (hoje " + fmt(l1, 1) + " cm): engrossar a base em pelo menos " + fmt(Math.max(0, Hc - l1) / KB, 1) + " cm — decisão do projetista (o manual trata a sub-base sempre como CBR 20, " + DOC + ", p. 147)."); }
      else if (v.campo === "cbr") out.sugestoes.push(v.papel + " com CBR " + fmt(v.cbr, 1) + " %: trocar por material com CBR ≥ " + v.minimo + " % (ou estabilizar e ensaiar de novo).");
      else out.sugestoes.push(v.texto + ": trocar o material ou estabilizá-lo e informar o ensaio novo.");
    });
    out.ok = out.inequacoes.every(function (q) { return q.ok; }) && !reprov.length;
    if (reprov.length) out.motivo = "Material NÃO ATENDE ao manual (" + DOC + ", p. 142): " + out.reprovadas.join("; ") + ". " + out.sugestoes.join(" ");
    else if (!out.ok) out.motivo = "Alguma inequação do método não ficou atendida.";
    out.fonteCamadas = "Pavimento flexível pelo método do DNER (" + DOC + ", p. 142-149), N = " + N.toExponential(2) + ", CBR do subleito " + fmt(cbrS, 1) + " %, espessura total " + fmt(out.espessuraPavimentoCm, 0) + " cm";
    return out;
  }

  var InfPavFlex = { VERSAO: 1, MATERIAIS: MATERIAIS, FAIXAS_R: FAIXAS_R, LIM: LIM, FONTES: F, espessuraTotal: espessuraTotal, ABACO: ABACO, espessuraAbaco: espessuraAbaco, espessuraMinimaRevestimento: espessuraMinimaRevestimento, dimensionar: dimensionar, clone: clone };
  global.InfPavFlex = InfPavFlex;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavFlex;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
