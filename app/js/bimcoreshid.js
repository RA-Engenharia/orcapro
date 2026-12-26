/* =====================================================================
 * bimcoreshid.js — AS CORES DO HIDRÁULICO, numa tabela só, para a TELA e para a PRANCHA (25/12/2026). Global: HidCores. ES5, puro.
 *
 * A regra por FUNÇÃO (a água fria que abastece o reservatório, o extravasor, o ramal de gordura) já existia na prancha (js/hidpranchas.js) e a tela não a
 * tinha. Ela mora aqui agora e os dois lados perguntam à mesma função. ⚠ Cor escolhida à mão continua valendo: isto é só o padrão.
 * Teste: tools/test-bimcoreshid.js
 * ===================================================================== */
(function (global) {
  "use strict";
  var TABELA = { af: "#0080FF", descarga: "#FF8040", extravasor: "#000080", bombeamento: "#0080C0", abastecimento: "#00FFFF", aq: "#FF0000", es: "#008000",
    ve: "#808080", ap: "#8080C0", reuso: "#00FF00", irrigacao: "#800040", gordura: "#808120", gas: "#E9E050", dreno: "#AD9059" };
  /* o nome que o quadro de cores da prancha usa → a chave da tabela */
  var FUNCOES = { "Água fria - Distribuição": "af", "Água fria - Válv. de descarga": "descarga", "Água fria - Extravasor": "extravasor", "Água fria - Bombeamento": "bombeamento",
    "Água fria - Abastecimento": "abastecimento", "Água quente - Distribuição": "aq", "Esgoto": "es", "Esgoto - Gordura": "gordura", "Ventilação": "ve", "Pluvial": "ap",
    "Reuso": "reuso", "Irrigação": "irrigacao" };
  var SISTEMA = { agua_fria: "af", agua_quente: "aq", esgoto: "es", ventilacao: "ve", pluvial: "ap", gas: "gas", dreno: "dreno" };
  /* aparelho e ponto em que a ligação diz a função (os mesmos da prancha) */
  var LINHAS = [[/caixa-?d-?agua|reserv|cisterna/, /:entrada$/, "Água fria - Abastecimento"], [/caixa-?d-?agua|reserv|cisterna/, /:(extravasor|limpeza)$/, "Água fria - Extravasor"], [/caixa-?gordura/, /:entrada$/, "Esgoto - Gordura"]];
  function arr(a) { return Array.isArray(a) ? a : []; }
  function txt(v) { return v == null ? "" : String(v); }
  function cor(nome) { var k = FUNCOES[nome]; return k ? TABELA[k] : null; }
  /* rede = BimInst.rede(); est = o estado do editor. → { trechoId: cor da função } só para o trecho que TEM função (o resto fica com a cor do sistema) */
  function mapa(R, est) {
    R = R || {};
    var pai = {}, sis = {}, fam = {}, nos = {}, func = {}, out = {}, tol = 200;   // hid:ok nó a 5 mm (1/200 m)
    function raiz(x) { while (pai[x] !== x) { pai[x] = pai[pai[x]]; x = pai[x]; } return x; }
    function une(a, b) { if (pai[a] != null && pai[b] != null && sis[a] === sis[b]) pai[raiz(a)] = raiz(b); }
    arr(R.trechos).forEach(function (t) { pai[t.id] = t.id; sis[t.id] = t.sistema; });
    arr(R.trechos).forEach(function (t) { [t.p1, t.p2].forEach(function (q) { var k = Math.round(q.x * tol) + "|" + Math.round(q.y * tol) + "|" + Math.round(q.z * tol); if (nos[k] != null) une(t.id, nos[k]); else nos[k] = t.id; }); });
    arr(R.conexoes).forEach(function (k) { arr(k.ramos).forEach(function (id) { une(id, arr(k.ramos)[0]); }); });
    arr(est && est.familias).forEach(function (f) { fam[f.id] = txt(f.famId); });
    var ac = {}; arr(R.ligacoes).forEach(function (l) { if (l && l.tipo === "acessorio") { if (ac[l.famInst] != null) une(l.trecho, ac[l.famInst]); else ac[l.famInst] = l.trecho; } });
    arr(R.ligacoes).forEach(function (l) {
      if (!l || l.tipo !== "aparelho" || pai[l.trecho] == null) return;
      var f = fam[l.famInst] || "", r = raiz(l.trecho), nome = null;
      LINHAS.forEach(function (q) { if (!nome && q[0].test(f) && q[1].test(txt(l.alvo))) nome = q[2]; });
      if (!nome && /:saida\d*$/.test(txt(l.alvo)) && !/hidrometro/.test(f)) nome = "-";   /* sai de reservatório ou de caixa: é distribuição */
      if (nome) (func[r] = func[r] || {})[nome] = 1;
    });
    Object.keys(pai).forEach(function (id) { var q = Object.keys(func[raiz(id)] || {}); if (q.length === 1 && q[0] !== "-") out[id] = cor(q[0]); });
    return out;
  }
  /* os sistemas do motor (BimInst.SISTEMAS) saem da mesma tabela */
  function aplicar(S) { Object.keys(SISTEMA).forEach(function (k) { if (S && S[k]) S[k].cor = TABELA[SISTEMA[k]]; }); return S; }
  var API = { TABELA: TABELA, FUNCOES: FUNCOES, SISTEMA: SISTEMA, cor: cor, mapa: mapa, aplicar: aplicar, doSistema: function (s) { return SISTEMA[s] ? TABELA[SISTEMA[s]] : null; } };
  global.HidCores = API;
  if (typeof module !== "undefined" && module.exports) module.exports = API;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
