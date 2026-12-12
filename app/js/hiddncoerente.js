/* =====================================================================
 * hiddncoerente.js — DESENHO = CÁLCULO (BACKLOG #87, defeito D1 da revisão do especialista, 11/12/2026).
 * Motor PURO, ES5, Node-testável.
 *
 * O defeito: o Traçar gravava o DN "maior a jusante" e o Dimensionar só DEVOLVIA o DN calculado (resultado.ops), sem aplicar.
 * Orçamento, planilha e prancha leem o modelo — saía tubo menor que o calculado (barrilete DN 50 desenhado contra 60 calculado,
 * ramais da válvula DN 20 contra 32) e nada impedia o memorial de dizer DN 60 ao lado de um quantitativo de DN 50.
 *
 *   HidDnCoerente.passada(opsDoLote, entradaDe)  → { ok, alterados:[{id,de,para,sistema}], mantidos, resultado, motivo }
 *     Roda o HidDimensionar UMA vez sobre o estado COM o lote (entradaDe(opsDoLote) monta a entrada do cálculo) e reescreve, no
 *     PRÓPRIO lote, o dn dos trechos de água fria, esgoto e ventilação. Trecho travado (opcoes.travados) fica como está.
 *     Uma passada só, sem laço: o lote continua sendo UM lote (um Ctrl+Z desfaz tudo).
 *   HidDnCoerente.pendentes(resultado, estado) → as trocas de DN do resultado.ops que o modelo ainda não tem (a trava dos documentos)
 *   HidDnCoerente.mapaConferencia(resultado, estado) → { idDoTrecho: { desenhado, calculado, igual } } (a coluna da planilha)
 * ===================================================================== */
(function (global) {
  "use strict";

  function dep(nome, arquivo) {
    if (global[nome]) return global[nome];
    if (typeof require === "function") { try { return require(arquivo); } catch (e) {} }
    return null;
  }
  function arr(a) { return Array.isArray(a) ? a : []; }
  /* os sistemas cujo DN o Dimensionar calcula e o Traçar desenha (a ventilação sai junto do esgoto) */
  var SISTEMAS = { agua_fria: 1, esgoto: 1, ventilacao: 1, agua_quente: 1 };   /* a água quente usa o mesmo motor da água fria (hidaf) */

  /* as ops de DN que o cálculo pede: { id → dn } (só instAlterar com dn) */
  function dnsCalculados(R) {
    var m = {};
    arr(R && R.ops).forEach(function (o) { if (o && o.op === "instAlterar" && o.id != null && o.dn != null && isFinite(Number(o.dn))) m[String(o.id)] = Number(o.dn); });
    return m;
  }
  /* tudo o que o cálculo pode mandar trocar de DN (tubo e o acessório do tubo — registro): id → elemento do estado */
  function elementos(estado) {
    var m = {}, ins = estado && estado.instalacoes;
    ["pecas", "acessorios", "trechos"].forEach(function (k) { arr(ins && ins[k]).forEach(function (t) { if (t && t.id != null) m[String(t.id)] = t; }); });
    return m;
  }
  /* percorre o lote inteiro (lote dentro de lote) e chama f em cada op de trecho */
  function cadaTrecho(ops, f) {
    arr(ops).forEach(function (o) {
      if (!o) return;
      if (o.op === "lote") { cadaTrecho(o.ops, f); return; }
      if (o.op === "trecho") f(o);
    });
  }

  function passada(opsDoLote, entradaDe, opcoes) {
    opcoes = opcoes || {};
    var HD = dep("HidDimensionar", "./hiddimensionar.js");
    if (!HD || typeof entradaDe !== "function") return { ok: false, motivo: "O dimensionamento não está disponível para ajustar os diâmetros do traçado.", alterados: [], mantidos: [], resultado: null };
    var en, R;
    try { en = entradaDe(opsDoLote); R = HD.calcular(en); } catch (e) { return { ok: false, motivo: "O cálculo dos diâmetros falhou (" + (e && e.message ? e.message : e) + ").", alterados: [], mantidos: [], resultado: null }; }
    var calc = dnsCalculados(R), trav = {};
    arr(en && en.opcoes && en.opcoes.travados).forEach(function (id) { trav[String(id)] = 1; });
    var alterados = [], mantidos = [], tratados = {};
    cadaTrecho(opsDoLote, function (o) {
      var id = String(o.id);
      tratados[id] = 1;
      if (calc[id] == null) return;
      if (o.sistema != null && !SISTEMAS[o.sistema]) return;
      if (trav[id]) { mantidos.push({ id: id, dn: o.dn, motivo: "travado" }); return; }
      if (Number(o.dn) === calc[id]) return;
      alterados.push({ id: id, de: o.dn, para: calc[id], sistema: o.sistema });
      o.dn = calc[id];
    });
    /* os trechos que o PRÓPRIO lote cria por divisão (um registro ou conexão parte o tubo: o pedaço novo "Xb" herda o DN do tubo-mãe e não é op de
       trecho do lote): entram no fim do mesmo lote como instAlterar — só os que não existiam antes do lote (opcoes.existentes) */
    var antes = {}; arr(opcoes.existentes).forEach(function (id) { antes[String(id)] = 1; });
    var trs = elementos(en && en.modelo && en.modelo.estado);
    Object.keys(calc).forEach(function (id) {
      var t = trs[id];
      /* id novo por divisão: SEMPRE instAlterar (o pedaço nasce como cópia do tubo-mãe na hora de gravar — o DN que a passada pôs na mãe vale para ele também) */
      if (tratados[id] || antes[id] || !t || (t.sistema != null && !SISTEMAS[t.sistema]) || trav[id]) return;
      opsDoLote.push({ op: "instAlterar", id: id, dn: calc[id] });
      if (Number(t.dn) !== calc[id]) alterados.push({ id: id, de: t.dn, para: calc[id], sistema: t.sistema, divisao: true });   /* a op sai sempre; só conta como ajuste quando o DN muda */
    });
    /* água fria que o cálculo NÃO dimensionou (rede pública sem pressão, alimentação não informada…): o Traçar avisa em vez de dizer "0 ajustados" */
    var afLote = {}, afSem = [];
    cadaTrecho(opsDoLote, function (o) { if (o.sistema === "agua_fria" && !trav[String(o.id)]) afLote[String(o.id)] = 1; });
    var afCalc = {}; arr(R && R.sistemas && R.sistemas.agua_fria && R.sistemas.agua_fria.trechos).forEach(function (t) { afCalc[String(t.id)] = 1; });
    Object.keys(afLote).forEach(function (id) { if (!afCalc[id]) afSem.push(id); });
    var motivoAF = null;
    if (afSem.length && !Object.keys(afCalc).length) {
      var A = R && R.sistemas && R.sistemas.agua_fria, ps = arr(A && A.pendencias).concat(arr(R && R.pendencias).filter(function (p) { return /alimenta|press|entrada\./i.test(JSON.stringify(p)); }));
      var p0 = ps[0]; motivoAF = p0 ? String(p0.motivo || p0.texto || p0.chave || "").slice(0, 160) : "o cálculo da água fria não rodou (confira a alimentação)";   // hid:ok corte de texto da mensagem (160 caracteres), formatação
    }
    return { ok: true, motivo: null, alterados: alterados, mantidos: mantidos, resultado: R, afSemCalculo: afSem.length, afMotivo: motivoAF };
  }

  /* ÁGUA FRIA SEM CÁLCULO: trechos de água fria do modelo que não têm linha no cálculo (sem caixa nem pressão de rede, sem alimentação…) — o DN deles é o do desenho, sem dimensionamento. Travados (kit) ficam de fora */
  function afSemCalculo(R, estado, travados) {
    var tv = {}, L = linhasCalculo(R), out = [], temLinha = arr(R && R.sistemas && R.sistemas.agua_fria && R.sistemas.agua_fria.trechos).length > 0;
    /* só vale quando a água fria NÃO foi calculada de jeito nenhum (zero linhas): trechos de barrilete (extravasor, limpeza, ventilação da caixa) e descidas de descarga ficam sem linha mesmo num modelo calculado */
    if (temLinha) return out;
    arr(travados).forEach(function (id) { tv[String(id)] = 1; });
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      if (!t || t.sistema !== "agua_fria" || tv[String(t.id)]) return;
      if (!L[String(t.id)]) out.push(String(t.id));
    });
    return out;
  }

  /* trocas de DN do resultado.ops que o estado ainda não tem */
  function pendentes(R, estado) {
    var porId = elementos(estado), out = [];
    arr(R && R.ops).forEach(function (o) {
      if (!o || o.op !== "instAlterar" || o.dn == null) return;
      var t = porId[String(o.id)];
      if (t && Number(t.dn) !== Number(o.dn)) out.push({ id: String(o.id), sistema: t.sistema, desenhado: Number(t.dn), calculado: Number(o.dn) });
    });
    return out;
  }

  /* o que o cálculo disse de cada tubo: id → { dn (o maior das partes), travado } — só quem TEM linha de cálculo */
  function linhasCalculo(R) {
    var m = {};
    ["agua_fria", "esgoto", "ventilacao", "agua_quente"].forEach(function (s) {
      arr(R && R.sistemas && R.sistemas[s] && R.sistemas[s].trechos).forEach(function (t) {
        var k = String(t.id), d = Number(t.dn), x = m[k] || (m[k] = { dn: null, travado: false });
        if (isFinite(d) && (x.dn == null || d > x.dn)) x.dn = d;
        if (t.travado) x.travado = true;
      });
    });
    return m;
  }
  /* conferência por tubo: "Sim" só com linha de cálculo e DN igual; "Não" (DN diferente); "Travado"; "Não calculado" (sem linha de cálculo) */
  function mapaConferencia(R, estado, travados) {
    var L = linhasCalculo(R), tv = {}, m = {};
    arr(travados).forEach(function (id) { tv[String(id)] = 1; });
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      var k = String(t.id), c = L[k], d = Number(t.dn), st;
      if (tv[k] || (c && c.travado)) st = "Travado";
      else if (!c || c.dn == null) st = "Não calculado";
      else st = d === c.dn ? "Sim" : "Não";
      m[k] = { desenhado: d, calculado: c && c.dn != null ? c.dn : null, situacao: st, igual: st === "Sim" };
    });
    return m;
  }

  /* a mensagem da trava (objetiva: quantos trechos, o pior exemplo e o que fazer) */
  function textoTrava(p) {
    p = arr(p); if (!p.length) return "";
    var ex = p.slice(0, 3).map(function (x) { return x.id + " (DN " + x.desenhado + " no modelo, DN " + x.calculado + " no cálculo)"; }).join("; ");   // hid:ok quantos exemplos a mensagem mostra (3), formatação
    return "Diâmetros ainda não aplicados: " + p.length + " trecho(s) do modelo têm DN diferente do calculado — " + ex + (p.length > 3 ? "; …" : "") + ". Memorial, planilhas, caderno e orçamento sairiam com o tubo do desenho, diferente do cálculo. Aplique os diâmetros (Ctrl+Z desfaz) e emita de novo.";   // hid:ok quantos exemplos a mensagem mostra (3), formatação
  }
  /* a coluna de conferência da planilha: por sistema + DN de cada linha de tubo; vale a PIOR situação dos trechos do grupo */
  function conferenciaPorGrupo(R, estado, travados) {
    var mp = mapaConferencia(R, estado, travados), g = {}, PESO = { "Sim": 0, "Travado": 1, "Não calculado": 2, "Não": 3 };   // hid:ok rótulo de ordenação (peso 0 a 3), não é valor de norma
    arr(estado && estado.instalacoes && estado.instalacoes.trechos).forEach(function (t) {
      var k = String(t.sistema) + "|" + Number(t.dn), c = mp[String(t.id)];
      if (c && (g[k] == null || PESO[c.situacao] > PESO[g[k]])) g[k] = c.situacao;
    });
    return g;
  }

  var HidDnCoerente = { VERSAO: 1, passada: passada, pendentes: pendentes, afSemCalculo: afSemCalculo, mapaConferencia: mapaConferencia, textoTrava: textoTrava, conferenciaPorGrupo: conferenciaPorGrupo };
  global.HidDnCoerente = HidDnCoerente;
  if (typeof module !== "undefined" && module.exports) module.exports = HidDnCoerente;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
