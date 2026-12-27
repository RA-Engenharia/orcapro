/* =====================================================================
 * nativcalc.js — CONTRATO ÚNICO dos motores de cálculo do NATIV (BASE). Motor PURO (ES5, sem DOM, Node-testável).
 * Todo motor novo devolve o mesmo formato, para a tela, a simulação e o memorial serem iguais em todas as disciplinas:
 *
 *   calcular(entrada) → { ok, status, cor, verificacoes[], pendencias[], premissas[], avisos[], normas[], assinatura, ... }
 *   verificação = { nome, solicitante, resistente, unidade, razao, sit, norma, item, fonte, obs }
 *
 * REGRA DE OURO: toda verificação é "o que se exige ≤ o que se tem" (razão = solicitante/resistente ≤ 1 atende).
 *   Um mínimo (ex.: dimensão ≥ 60 cm) entra com solicitante = 60 e resistente = o valor adotado.
 * CORES (o mesmo sentido em todo lugar): verde = atende · laranja = atende com ressalva ou há item pendente
 *   · vermelho = não atende · cinza = sem cálculo.
 * ⚠ Nada é verde por omissão: sem nenhuma verificação o status é cinza; número ausente vira pendência, nunca zero.
 * ===================================================================== */
(function (global) {
  "use strict";

  var COR = { verde: "#1f9d55", laranja: "#e67e22", vermelho: "#d93025", cinza: "#8a8f98" };
  var TEXTO = { verde: "Atende", laranja: "Atende com ressalva ou pendência", vermelho: "Não atende", cinza: "Sem cálculo" };
  var ROTULO = "Cálculo de apoio — o engenheiro responsável confere e assina (ART)";

  function ehNum(v) { return typeof v === "number" && isFinite(v); }
  function unicos(a) { var v = {}, s = []; (a || []).forEach(function (x) { if (x != null && x !== "" && !v[x]) { v[x] = 1; s.push(x); } }); return s; }

  function novo(motor) {
    var R = [], P = [], PM = [], AV = [], NM = [];
    var B = {
      /* opc: { norma, item, fonte, obs, sit, razao, ressalva (passa, mas pede atenção), soAviso (não passar vira laranja, não vermelho) } */
      ver: function (nome, solicitante, resistente, unidade, opc) {
        opc = opc || {};
        var v = { nome: nome, solicitante: solicitante, resistente: resistente, unidade: unidade || "", norma: opc.norma || "", item: opc.item || "", fonte: opc.fonte || "", obs: opc.obs || "" };
        /* opc.sit: a situação já vem decidida por outro motor (js/metalnativ.js traduz os cálculos de aço), com a razão dele —
           os números podem nem existir (reprovação por campo de validade), e isso não é "pendente" */
        if (opc.sit) { v.sit = opc.sit; v.razao = ehNum(opc.razao) ? opc.razao : null; }
        else if (!ehNum(solicitante) || !ehNum(resistente) || (resistente <= 0 && solicitante > 0)) {
          v.razao = null;
          /* ⚠ solicitação INFINITA é instabilidade (ex.: γz com ΔM ≥ M1), não falta de dado: reprova. Em 27/12/2026 ela saía
             como pendência, e uma estrutura instável aparecia em laranja. NaN continua sendo pendência */
          var infinita = solicitante === Infinity && ehNum(resistente);
          /* ⚠ resistência nula com solicitação positiva NÃO é "sem dado": é reprovação */
          v.sit = infinita || (ehNum(solicitante) && ehNum(resistente)) ? (opc.soAviso ? "atencao" : "falha") : "pendente";
          if (v.sit === "pendente") P.push(nome + ": sem valor para verificar");
        } else {
          v.razao = resistente > 0 ? solicitante / resistente : 0;
          if (v.razao > 1 + 1e-6) v.sit = opc.soAviso ? "atencao" : "falha";
          else v.sit = opc.ressalva ? "atencao" : "ok";
        }
        if (opc.norma) NM.push(opc.norma);
        R.push(v); return v;
      },
      pendencia: function (t) { P.push(t); return B; },
      premissa: function (nome, valor, fonte) { PM.push({ nome: nome, valor: valor, fonte: fonte || "" }); return B; },
      aviso: function (t) { AV.push(t); return B; },
      norma: function (n) { NM.push(n); return B; },
      temFalha: function () { return R.some(function (v) { return v.sit === "falha"; }); },
      fechar: function (extra) {
        var pend = unicos(P), av = unicos(AV), falha = B.temFalha();
        var atencao = R.some(function (v) { return v.sit === "atencao" || v.sit === "pendente"; }) || pend.length > 0;
        var status = falha ? "vermelho" : (!R.length ? "cinza" : (atencao ? "laranja" : "verde"));
        var out = { ok: true, motor: motor || "", status: status, cor: COR[status], situacao: TEXTO[status], rotulo: ROTULO, verificacoes: R, pendencias: pend, premissas: PM, avisos: av, normas: unicos(NM) };
        if (extra) Object.keys(extra).forEach(function (k) { out[k] = extra[k]; });
        return out;
      }
    };
    return B;
  }

  /* entrada inválida: nunca devolve resultado parcial com cara de cálculo */
  function invalido(motor, motivo) { return { ok: false, motor: motor, motivo: motivo, status: "cinza", cor: COR.cinza, situacao: TEXTO.cinza, rotulo: ROTULO, verificacoes: [], pendencias: [motivo], premissas: [], avisos: [], normas: [] }; }

  /* assinatura estável da entrada: chaves ordenadas, para o mesmo dado dar o mesmo resultado em qualquer máquina */
  function estavel(v) {
    if (v === null || v === undefined) return "null";
    if (typeof v === "number") return isFinite(v) ? String(Math.round(v * 1e6) / 1e6) : "null";
    if (typeof v !== "object") return JSON.stringify(v);
    if (Object.prototype.toString.call(v) === "[object Array]") return "[" + v.map(estavel).join(",") + "]";
    return "{" + Object.keys(v).filter(function (k) { return v[k] !== undefined && typeof v[k] !== "function"; }).sort().map(function (k) { return JSON.stringify(k) + ":" + estavel(v[k]); }).join(",") + "}";
  }
  function assinatura(v) {
    var s = estavel(v), h = 2166136261, i;
    for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0; }
    return ("0000000" + h.toString(16)).slice(-8) + "-" + s.length;
  }
  function desatualizado(res, entradaAtual) { return !!(res && res.assinatura && res.assinatura !== assinatura(entradaAtual)); }

  var NativCalc = { COR: COR, TEXTO: TEXTO, ROTULO: ROTULO, novo: novo, invalido: invalido, assinatura: assinatura, estavel: estavel, desatualizado: desatualizado };
  global.NativCalc = NativCalc;
  if (typeof module !== "undefined" && module.exports) module.exports = NativCalc;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
