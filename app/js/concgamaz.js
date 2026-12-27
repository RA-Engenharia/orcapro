/* =====================================================================
 * concgamaz.js — ESTABILIDADE GLOBAL pelo coeficiente γz (NBR 6118 15.5.3 e 15.7.2). Motor PURO (ES5). Cálculo de
 * apoio — o engenheiro responsável confere e assina (ART).
 *
 *   γz = 1 / (1 − ΔM / M1)    M1 = Σ F·z (momento das forças horizontais na base)
 *                             ΔM = Σ P·u (cargas verticais vezes o deslocamento horizontal de 1ª ordem)
 *
 * O cálculo da estrutura do app (js/concanalise.js) já tira o γz e majora os pilares. Aqui se vê o resultado dele ou
 * se calcula à mão, com os deslocamentos de outra análise. Os limites vêm de js/concdadoscalc.js (lidos na norma).
 *
 *   ConcGamaZ.calcular({ modo "tabela"|"calculo", niveis "z F P u; …" (m, kN, kN, mm) , combinacoes [{nome,M1,dM}],
 *                        andares })
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) { /* sem o módulo */ } } return null; }
  function NC() { return dep("NativCalc", "./nativcalc.js"); }
  function cv(k, d) { var X = dep("ConcDadosCalc", "./concdadoscalc.js"); return X ? X.v(k, d) : d; }
  function fmt(v, n) { return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }

  /* "3 10 800 2,1; 6 12 800 5" → [{z, F, P, u}]; aceita vírgula decimal (os campos se separam por espaço) */
  function lerNiveis(txt) {
    var out = [], erro = "";
    String(txt || "").split(/[;\n]+/).forEach(function (l, i) {
      var c = l.trim().split(/\s+/); if (!l.trim()) return;
      var v = c.map(function (x) { return Number(x.replace(",", ".")); });
      if (c.length !== 4 || v.some(function (x) { return !isFinite(x); }) || !(v[0] > 0) || v[2] < 0) { erro = erro || "Nível " + (i + 1) + ": são quatro números (cota, força horizontal, carga vertical, deslocamento)."; return; }
      out.push({ z: v[0], F: v[1], P: v[2], u: v[3] });
    });
    out.sort(function (a, b) { return a.z - b.z; });
    return { niveis: out, erro: erro };
  }
  function gz(M1, dM) { var r = M1 > 0 ? dM / M1 : NaN; return !(M1 > 0) ? NaN : (r < 1 ? 1 / (1 - r) : Infinity); }

  function calcular(e) {
    var N = NC(); e = e || {};
    var modo = e.modo === "calculo" ? "calculo" : "tabela", fix = cv("gammaZNosFixosMax", 1.1), teto = cv("gammaZTetoProcessoAproximado", 1.3), fator = cv("gammaZFatorEsforcosHorizontais", 0.95), minAnd = cv("gammaZMinAndares", 4);
    var combos = [], niveis = [], andares;
    if (modo === "calculo") {
      combos = (e.combinacoes || []).map(function (c) { return { nome: c.nome, M1: c.M1, dM: c.dM, gammaZ: gz(c.M1, c.dM) }; }).filter(function (c) { return !isNaN(c.gammaZ); });
      andares = e.andares || 0;
      if (!combos.length) return N.invalido("gamaz", "O cálculo da estrutura não tem γz: rode o cálculo com vento informado.");
    } else {
      var lido = lerNiveis(e.niveis);
      if (lido.erro) return N.invalido("gamaz", lido.erro);
      niveis = lido.niveis; andares = niveis.length;
      if (!niveis.length) return N.invalido("gamaz", "Informe uma linha por pavimento: cota, força horizontal, carga vertical e deslocamento.");
      var M1 = 0, dM = 0;
      niveis.forEach(function (n) { M1 += n.F * n.z; dM += n.P * n.u / 1000; });
      if (M1 < 0) { M1 = -M1; dM = -dM; }
      if (!(M1 > 0)) return N.invalido("gamaz", "Sem força horizontal não há γz.");
      if (dM < 0) return N.invalido("gamaz", "Os deslocamentos têm o sentido contrário ao das forças: confira os sinais.");
      combos = [{ nome: "Valores informados", M1: M1, dM: dM, gammaZ: gz(M1, dM) }];
    }
    var pior = combos.reduce(function (p, c) { return !p || c.gammaZ > p.gammaZ ? c : p; }, null), g = pior.gammaZ;
    var res = N.novo("gamaz");
    res.norma("ABNT NBR 6118 (15.5.3 e 15.7.2)");
    res.premissa("Origem dos valores", modo === "calculo" ? "cálculo da estrutura do app (rigidez reduzida do 15.7.3)" : "informados pelo projetista", modo === "calculo" ? "modelo" : "projetista");
    if (modo === "tabela") res.premissa("Deslocamentos", "de 1ª ordem, com as cargas de cálculo e a rigidez reduzida: pilares 0,8, vigas 0,4 ou 0,5 e lajes 0,3 × Ecs·Ic (NBR 6118 15.7.3)", "conferir na análise de origem");
    res.ver("Processo aproximado vale (γz ≤ " + fmt(teto, 1) + ")", g, teto, "", { norma: "NBR 6118", item: "15.7.2", obs: g === Infinity ? "ΔM ≥ M1: a estrutura é instável com estes deslocamentos; precisa de mais rigidez" : g > teto ? "acima disso é preciso análise de 2ª ordem (P-Δ) ou uma estrutura mais rígida" : "" });
    res.ver("Nós fixos (γz ≤ " + fmt(fix, 1) + "): efeitos globais de 2ª ordem dispensados", g, fix, "", { soAviso: true, norma: "NBR 6118", item: "15.5.3" });
    if (andares && andares < minAnd) res.pendencia("γz vale para estrutura reticulada de pelo menos " + minAnd + " andares; esta tem " + andares + ": o número é só informativo.");
    if (!andares) res.pendencia("Número de andares não conhecido: o γz vale para pelo menos " + minAnd + ".");
    var classe = g <= fix + 1e-9 ? "fixos" : g <= teto + 1e-9 ? "moveis" : "fora", mult = classe === "moveis" ? fator * g : 1;
    res.pendencia("Desaprumo, vento e os efeitos locais nos pilares continuam sendo verificados no dimensionamento.");
    return res.fechar({ assinatura: N.assinatura(e), modo: modo, combinacoes: combos, pior: pior, gammaZ: g, classe: classe, multiplicador: mult, niveis: niveis, andares: andares, limites: { fix: fix, teto: teto }, cotas: e.cotas || [] });
  }

  var ConcGamaZ = { calcular: calcular, lerNiveis: lerNiveis, gz: gz };
  global.ConcGamaZ = ConcGamaZ;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcGamaZ;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
