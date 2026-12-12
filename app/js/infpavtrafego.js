/* =====================================================================
 * infpavtrafego.js — NÚMERO N DO TRÁFEGO PARA O PAVIMENTO (INF-9, NativBIM Infra). Motor PURO (ES5, Node-testável), sem DOM.
 *
 * O QUE FAZ: do volume diário de cada classe de veículo (VMD), da taxa de crescimento, do período de projeto e do fator de veículo (FV) tira o número N
 * de repetições do eixo-padrão de 8,2 tf (18 000 lb, 80 kN) — o parâmetro de tráfego do método do DNER (js/infpavflex.js). Aceita também N informado direto.
 *
 * FONTES (todas lidas nos PDFs da biblioteca de normas da RA; "p." = número impresso no rodapé do manual, "PDF" = página do arquivo):
 *   · DNIT IPR-723, Manual de Estudos de Tráfego (2006, com errata 1):
 *       Tabela 42 (p. 244, PDF 248) — fatores de equivalência de carga do USACE por eixo (FC, P em tf), com os limites de carga de cada faixa;
 *       Tabela 41 (p. 244) — os da AASHTO;
 *       item 9.5 (p. 245-246, PDF 249-250) — N = Σ Na (a = 1…p); Na = 365 · Σ(VMDia · FVi) · c; FVi = Σ FCj (FC de cada eixo do veículo);
 *       Tabela 43 (p. 246) — percentual c de veículos comerciais na faixa de projeto (pista simples 50 %; 4 faixas 35 a 48 %; 6 ou mais 25 a 48 %);
 *       Exemplo de aplicação (p. 247-250, Tabelas 44 a 48): usado como PARIDADE em tools/test-infpavtrafego.js.
 *   · DNIT IPR-719, Manual de Pavimentação (2006, errata 1), p. 143-146 (PDF 146-149), "Tráfego":
 *       progressão aritmética  Vm = V1 · [2 + (P − 1) · t/100] / 2 ;  Vt = 365 · P · Vm ;
 *       progressão geométrica  Vt = 365 · V1 · [((1 + t/100)^P − 1) / (t/100)] ;
 *       N = Vt · FV ; fator climático regional FR = 1,0 adotado nas pesquisas do IPR/DNER (p. 146); N de projeto = N · FR.
 *
 * ⚠ NENHUM valor padrão de VMD, de taxa, de FV ou de N por classe de via urbana (local, coletora, arterial) está aqui: as fontes lidas (IPR-723, IPR-719, IPR-740) não trazem
 *   tabela de N por classe de via. Os campos entram vazios e o resultado sai PENDENTE até o projetista informar (e dizer a fonte). O único "sugerido" é o c da Tabela 43.
 * ⚠ O FC do USACE tem salto nas fronteiras de faixa (a própria Tabela 42 do manual é assim: 8 tf dá 0,890 pela faixa de baixo e 0,811 pela de cima). Segue-se o manual:
 *   a faixa de baixo vale para P < limite; a de cima para P ≥ limite.
 * Teste: node tools/test-infpavtrafego.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function num(v, d) { if (v == null || v === "") return d; var n = Number(String(v).replace(",", ".")); return isFinite(n) ? n : d; }
  function fmt(v, c) { return fin(v) ? (Math.round(v * Math.pow(10, c)) / Math.pow(10, c)).toFixed(c).replace(".", ",") : "—"; }

  var FONTE_723 = "DNIT IPR-723 (Manual de Estudos de Tráfego, 2006)";
  var FONTE_719 = "DNIT IPR-719 (Manual de Pavimentação, 2006)";
  /* tipos de eixo (IPR-723, exemplo p. 247): ESRS simples de rodagem simples · ESRD simples de rodagem dupla · ETD tandem duplo · ETT tandem triplo */
  var EIXOS = { ESRS: "Eixo simples, rodagem simples", ESRD: "Eixo simples, rodagem dupla", ETD: "Eixo tandem duplo", ETT: "Eixo tandem triplo" };
  /* IPR-723 Tabela 42 (p. 244): FC = k · P^e, P em tf; { lim, k1, e1 (P < lim), k2, e2 (P ≥ lim) } */
  var USACE = {
    ESRS: { lim: 8, k1: 2.0782e-4, e1: 4.0175, k2: 1.8320e-6, e2: 6.2542 },
    ESRD: { lim: 8, k1: 2.0782e-4, e1: 4.0175, k2: 1.8320e-6, e2: 6.2542 },
    ETD: { lim: 11, k1: 1.5920e-4, e1: 3.472, k2: 1.5280e-6, e2: 5.484 },
    ETT: { lim: 18, k1: 8.0359e-5, e1: 3.3549, k2: 1.3229e-7, e2: 5.5789 }
  };
  /* IPR-723 Tabela 41 (p. 244): FC = (P / a)^e */
  var AASHTO = { ESRS: { a: 7.77, e: 4.32 }, ESRD: { a: 8.17, e: 4.32 }, ETD: { a: 15.08, e: 4.14 }, ETT: { a: 22.95, e: 4.22 } };
  /* IPR-723 Tabela 43 (p. 246): SUGESTÃO do percentual c — o projetista confirma */
  var TABELA_43 = [
    { faixas: "2 (pista simples)", c: "50", fonte: FONTE_723 + ", Tabela 43, p. 246" },
    { faixas: "4 (pista dupla)", c: "35 a 48", fonte: FONTE_723 + ", Tabela 43, p. 246" },
    { faixas: "6 ou mais (pista dupla)", c: "25 a 48", fonte: FONTE_723 + ", Tabela 43, p. 246" }
  ];
  var N_MAX_ANOS = 60;

  /* FC de UM eixo. metodo "usace" (padrão do método do DNER, IPR-723 p. 244) ou "aashto". null se o dado não presta. */
  function fatorEquivalencia(tipo, P, metodo) {
    P = Number(P); if (!fin(P) || P < 0) return null;
    if (metodo === "aashto") { var A = AASHTO[tipo]; return A ? Math.pow(P / A.a, A.e) : null; }
    var U = USACE[tipo]; if (!U) return null;
    return P < U.lim ? U.k1 * Math.pow(P, U.e1) : U.k2 * Math.pow(P, U.e2);
  }
  /* FV = Σ FC dos eixos do veículo (IPR-723 p. 246). eixos: [{ tipo, carga (tf) }] */
  function fatorVeiculo(eixos, metodo) {
    var s = 0, i, e, fc;
    for (i = 0; i < arr(eixos).length; i++) { e = eixos[i]; fc = e ? fatorEquivalencia(e.tipo, e.carga, metodo) : null; if (fc == null) return null; s += fc; }
    return arr(eixos).length ? s : null;
  }
  /* média ponderada pelo VMD (IPR-719 p. 145: FV = Σ(Pi · FVi)/100; IPR-723 p. 249, Tabela 47). itens: [{ vmd, fv }] */
  function fatorVeiculoMedio(itens) {
    var sv = 0, sf = 0;
    arr(itens).forEach(function (it) { if (fin(it.vmd) && fin(it.fv) && it.vmd > 0) { sv += it.vmd; sf += it.vmd * it.fv; } });
    return sv > 0 ? sf / sv : null;
  }
  /* Vt pelas formulas do IPR-719 (p. 143): V1 = volume médio diário NO ANO DE ABERTURA, num sentido; t em %; P em anos */
  function volumeTotal(V1, t, P, tipo) {
    if (!(V1 >= 0) || !(P > 0)) return null;
    var tt = t / 100;
    if (tipo === "geometrica") return Math.abs(tt) < 1e-12 ? 365 * V1 * P : 365 * V1 * ((Math.pow(1 + tt, P) - 1) / tt);
    return 365 * P * (V1 * (2 + (P - 1) * tt) / 2);
  }
  /* taxa do ano a→a+1 numa lista de períodos [{ ate (ano do projeto, 1-baseado, inclusive), taxa (%) }]; sem período vale a taxa única */
  function taxaDoAno(entrada, a) {
    var ps = arr(entrada.periodos).filter(function (p) { return p && fin(Number(p.ate)) && fin(num(p.taxa, NaN)); }).sort(function (x, y) { return x.ate - y.ate; }), i;
    for (i = 0; i < ps.length; i++) if (a <= Number(ps[i].ate)) return num(ps[i].taxa, 0);
    return ps.length ? num(ps[ps.length - 1].taxa, 0) : num(entrada.taxa, NaN);
  }

  /* calcularN(entrada) → { ok, N, modo, metodo, FR, c, anos[], classes[], avisos[], pendencias[], fontes[], motivo? }
     entrada: { modo: "direto"|"vmd", Ndireto, fonteN,
                periodo (anos), anoInicial, metodoFC "usace"|"aashto", crescimento "anual"|"aritmetica"|"geometrica", taxa (%), periodos[{ate,taxa}], c (% da faixa de projeto), FR (padrão 1,0),
                classes:[{ nome, vmd (veículos/dia no ano de abertura), fv (informado) OU eixos:[{tipo,carga}], taxa (própria da classe, opcional) }] }
     "anual" = IPR-723 (ano a ano, geométrica por período, com c); "aritmetica"/"geometrica" = IPR-719 p. 143 (V1 NUM SENTIDO: c não entra). */
  function calcularN(e) {
    e = e || {}; var out = { ok: false, N: null, modo: e.modo === "direto" ? "direto" : "vmd", avisos: [], pendencias: [], fontes: [], anos: [], classes: [] };
    var FR = num(e.FR, 1);
    if (!(FR > 0)) { out.motivo = "Fator climático regional FR inválido."; return out; }
    out.FR = FR;
    if (FR === 1) out.fontes.push(FONTE_719 + ", p. 146 (PDF 149): FR = 1,0 face às pesquisas do IPR/DNER");
    else out.avisos.push("FR = " + fmt(FR, 2) + " (o manual adota 1,0; qualquer outro valor é decisão do projetista — informar a fonte).");
    if (out.modo === "direto") {
      var Nd = num(e.Ndireto, NaN);
      if (!fin(Nd) || !(Nd > 0)) { out.motivo = "Informe N (maior que zero)."; return out; }
      out.N = Nd * FR; out.ok = true;
      if (!txt(e.fonteN).trim()) out.pendencias.push("N informado direto sem fonte: dizer de onde veio (contagem, estudo de tráfego, projeto).");
      out.fontes.push("N informado pelo projetista" + (txt(e.fonteN).trim() ? ": " + txt(e.fonteN).trim() : ""));
      return out;
    }
    var P = Math.round(num(e.periodo, NaN)), metodoFC = e.metodoFC === "aashto" ? "aashto" : "usace", cresc = e.crescimento === "aritmetica" || e.crescimento === "geometrica" ? e.crescimento : "anual";
    if (!fin(P) || P < 1 || P > N_MAX_ANOS) { out.motivo = "Período de projeto em anos (1 a " + N_MAX_ANOS + ") é obrigatório."; return out; }
    var cls = arr(e.classes);
    if (!cls.length) { out.motivo = "Informe ao menos uma classe de veículo com VMD."; return out; }
    out.periodo = P; out.metodoFC = metodoFC; out.crescimento = cresc;
    out.fontes.push(FONTE_723 + ", Tabela " + (metodoFC === "usace" ? "42, p. 244 (USACE)" : "41, p. 244 (AASHTO)") + ": fator de equivalência de carga");
    var itens = [], i;
    for (i = 0; i < cls.length; i++) {
      var k = cls[i] || {}, nome = txt(k.nome).trim() || ("Classe " + (i + 1)), vmd = num(k.vmd, NaN), fv = null, origem = "";
      if (!fin(vmd) || vmd < 0) { out.pendencias.push(nome + ": VMD não informado."); continue; }
      if (k.fv != null && k.fv !== "" && fin(num(k.fv, NaN))) { fv = num(k.fv, NaN); origem = "FV informado"; }
      else if (arr(k.eixos).length) { fv = fatorVeiculo(k.eixos, metodoFC); origem = "FV pelos eixos (Σ FC)"; if (fv == null) { out.pendencias.push(nome + ": eixo com tipo ou carga inválidos."); continue; } }
      else { out.pendencias.push(nome + ": informe o fator de veículo (FV) ou as cargas por eixo."); continue; }
      if (!(fv >= 0)) { out.pendencias.push(nome + ": FV inválido."); continue; }
      itens.push({ nome: nome, vmd: vmd, fv: fv, origem: origem, taxa: k.taxa != null && k.taxa !== "" ? num(k.taxa, null) : null, periodos: arr(k.periodos) });
    }
    out.classes = itens;
    if (out.pendencias.length || !itens.length) { out.motivo = "Dados de tráfego incompletos: " + (out.pendencias[0] || "sem classe válida"); return out; }
    var FVm = fatorVeiculoMedio(itens); out.FVmedio = FVm;
    if (cresc === "anual") {
      var c = num(e.c, NaN);
      if (!fin(c) || !(c > 0) || c > 100) { out.motivo = "Informe o percentual c de veículos na faixa de projeto (sugestão: Tabela 43 do IPR-723, p. 246)."; out.pendencias.push("c (% de veículos comerciais na faixa de projeto) não informado."); return out; }
      out.c = c; out.fontes.push(FONTE_723 + ", 9.5, p. 245-246 (PDF 249-250): Na = 365 · Σ(VMD · FV) · c ; N = Σ Na");
      /* ⚠ taxa de crescimento VAZIA não é zero: sem taxa (geral, por período ou da classe) o N não é calculado — 0 % só vale se a pessoa digitar 0 (revisão 06/12) */
      var geral = arr(e.periodos).length > 0 || fin(num(e.taxa, NaN)), semTaxa = itens.filter(function (it) { return !geral && it.taxa == null && !it.periodos.length; }).map(function (it) { return it.nome; });
      if (semTaxa.length) { out.pendencias.push("Taxa de crescimento do tráfego não informada" + (itens.length > 1 ? " (classe: " + semTaxa.join(", ") + ")" : "") + ": campo vazio não vale como 0 % (digite 0 se o tráfego não cresce)."); out.motivo = "Informe a taxa de crescimento do tráfego (% ao ano); campo vazio não é 0 %."; return out; }
      var anoIni = Math.round(num(e.anoInicial, 1)), vol = itens.map(function (it) { return it.vmd; }), a, tot = 0;
      for (a = 1; a <= P; a++) {
        var s = 0; itens.forEach(function (it, j) { s += vol[j] * it.fv; });
        var Na = 365 * s * (c / 100); tot += Na;
        out.anos.push({ ano: anoIni + a - 1, vmd: vol.slice(), Na: Na, Nacum: tot });
        itens.forEach(function (it, j) {
          /* a taxa da própria classe (períodos ou única) vale antes da taxa geral: ônibus e carga crescem diferente (IPR-723 Tabela 46) */
          var t = it.periodos.length ? taxaDoAno(it, a) : (it.taxa != null ? it.taxa : taxaDoAno(e, a));
          vol[j] = vol[j] * (1 + t / 100);
        });
      }
      out.N = tot * FR;
      out.fontes.push("Crescimento geométrico ano a ano, por período de taxa, como no exemplo do " + FONTE_723 + ", p. 248-249 (Tabela 46)");
    } else {
      var t = num(e.taxa, NaN); if (!fin(t)) { out.pendencias.push("Taxa de crescimento do tráfego não informada: campo vazio não vale como 0 % (digite 0 se o tráfego não cresce)."); out.motivo = "Informe a taxa de crescimento do tráfego (% ao ano); campo vazio não é 0 %."; return out; }
      var V1 = 0; itens.forEach(function (it) { V1 += it.vmd; });
      var Vt = volumeTotal(V1, t, P, cresc);
      out.Vt = Vt; out.c = null;
      out.N = Vt * FVm * FR;
      out.fontes.push(FONTE_719 + ", p. 143-144 (PDF 146-147): " + (cresc === "aritmetica" ? "Vm = V1·[2 + (P − 1)·t/100]/2 ; Vt = 365·P·Vm" : "Vt = 365·V1·[((1 + t/100)^P − 1)/(t/100)]") + " ; N = Vt · FV");
      out.avisos.push("Modo do IPR-719: o VMD deve ser o de UM SENTIDO (não há percentual c); o FV é a média ponderada pelo VMD das classes.");
    }
    if (out.N > 0) out.ok = true; else { out.motivo = "N resultou zero: confira VMD e FV."; }
    if (out.pendencias.length) out.avisos = out.avisos.concat(out.pendencias);
    return out;
  }

  var InfPavTrafego = { VERSAO: 1, EIXOS: EIXOS, USACE: USACE, AASHTO: AASHTO, TABELA_43: TABELA_43, fatorEquivalencia: fatorEquivalencia, fatorVeiculo: fatorVeiculo, fatorVeiculoMedio: fatorVeiculoMedio,
    volumeTotal: volumeTotal, calcularN: calcularN, FONTE_723: FONTE_723, FONTE_719: FONTE_719 };
  global.InfPavTrafego = InfPavTrafego;
  if (typeof module !== "undefined" && module.exports) module.exports = InfPavTrafego;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
