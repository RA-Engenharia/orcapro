/* =====================================================================
 * hidsemsubir.js — PRESSÃO BAIXA SEM SUBIR A CAIXA D'ÁGUA (29/12/2026, pedido 261). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "a única coisa que é pedir para confirmar só a altura da caixa d'água (...) se o usuário falar que não, ele vai achar uma outra
 * solução, mexer em conexões, aumentar o... ou ele vai colocar um pressurizador". Quem pergunta é o cartão do Traçar (js/hidkitui.js); aqui fica o "não":
 *   1. o tubo maior nos trechos que o próprio cálculo pode mudar (o que a pessoa desenhou e travou fica);
 *   2. o tubo maior também nos travados (opção "b" do js/hidpressao.js);
 *   3. o pressurizador do catálogo (opção "c"); 4. o conjunto predial (opção "d").
 * Vale a PRIMEIRA que atende, e atender é MEDIDO: a rede com a solução é calculada de novo e todo ponto tem de passar da mínima dele.
 *
 *   HidSemSubir.resolver({ ops (o lote da prévia), minimos: { famInst: { kpa, fonte } }, entrada: function (ops) → entrada do HidDimensionar })
 *     → { ok, modo: "atende"|"dn"|"dn_travado"|"pressurizador"|"conjunto", ops (o lote novo), mudancas: [{ id, de, para }], texto, custo, elementos, resultado, tentou: [{ modo, motivo }] }
 *
 * ⚠ A MÍNIMA É A DA PEÇA: a conferência do barrilete reprova pela pressão que o fabricante pede (chuveiro: 19,6 kPa) e o dimensionamento, sem saber dela, aprova pelos 10 kPa da
 *   norma. Sem passar `minimos` o "não" respondia "já atende" com o cartão ainda vermelho.
 * ⚠ O TUBO QUE CRESCEU LEVA `dnPressao: 1`: o cálculo seguinte (que olha a mínima da norma) devolveria o DN de antes e os documentos acusariam "DN diferente do calculado". A marca
 *   entra nos travados (js/hidkit.js).
 * Teste: node tools/test-hid-sem-subir.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(n, arq) { if (global[n]) return global[n]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function copia(o) { return JSON.parse(JSON.stringify(o)); }
  function f1(v) { return String(Math.round(v * 10) / 10).replace(".", ","); }   // hid:ok uma casa no texto
  function afDe(r) { return r && r.sistemas && r.sistemas.agua_fria; }

  function calcular(o, ops) {
    var HD = dep("HidDimensionar", "./hiddimensionar.js"), en = o.entrada(ops); if (!HD || !en) return null;
    en.opcoes = en.opcoes || {}; en.opcoes.pressaoMinimaPontos = o.minimos || {};
    return HD.calcular(en);
  }
  /* todo ponto acima da mínima e nenhuma verificação de pressão da rede reprovada; ponto sem conta não vale como "atende" */
  function falhas(r) {
    var af = afDe(r); if (!af || !arr(af.pontos).length) return null;
    var L = arr(af.pontos).filter(function (p) { return p.ok !== true; }).map(function (p) { return { id: String(p.famInst), p: num(p.pressaoDinamica_kpa, null), min: num(p.pressaoMinima_kpa, null) }; });
    arr(af.verificacoes).forEach(function (v) { if (v.ok === false && /press/i.test(String(v.nome)) && !/no ponto/.test(String(v.nome))) L.push({ id: String(v.alvo), p: num(v.valor, null), min: num(v.limite, null), rede: true }); });
    return L;
  }
  function achata(ops, f) { arr(ops).forEach(function (o) { if (!o) return; if (o.op === "lote") achata(o.ops, f); else f(o); }); }
  /* o DN novo no lote: na op do tubo quando ele nasce aqui; no que já existe (ou nasceu de um registro que o partiu), por instAlterar */
  function comDn(ops, mud) {
    var out = copia(ops), por = {}, feitos = {}; mud.forEach(function (m) { por[String(m.id)] = m.para; });
    var ult = {}; achata(out, function (o) { if (o.op === "trecho" && por[String(o.id)] != null) ult[String(o.id)] = o; });
    Object.keys(ult).forEach(function (id) { ult[id].dn = por[id]; ult[id].dnPressao = 1; feitos[id] = 1; });
    achata(out, function (o) { if (o.op === "instAlterar" && o.dn != null && por[String(o.id)] != null) { o.dn = por[String(o.id)]; o.dnPressao = 1; feitos[String(o.id)] = 1; } });
    /* ⚠ o pedaço que o registro cria ("Xb") nasce com o DN da mãe: a mãe que cresceu levava junto um pedaço que o cálculo não mandou crescer; todos vão escritos */
    mud.forEach(function (m) { if (!feitos[String(m.id)]) out.push({ op: "instAlterar", id: String(m.id), dn: m.para, dnPressao: 1 }); });
    return out;
  }
  function maiores(r) {
    var v = {}, L = [];
    arr(afDe(r) && afDe(r).trechos).forEach(function (t) { if (t.tipo !== "tubo" || t.id == null || v[String(t.id)] || !(num(t.dn, 0) > num(t.dnModelo, 0))) return; v[String(t.id)] = 1; L.push({ id: String(t.id), de: num(t.dnModelo, 0), para: num(t.dn, 0) }); });
    return L;
  }
  function pior(r) { return arr(afDe(r) && afDe(r).pontos).reduce(function (m, p) { var s = num(p.pressaoDinamica_kpa, 0) - num(p.pressaoMinima_kpa, 0); return !m || s < m.s ? { s: s, id: String(p.famInst), p: num(p.pressaoDinamica_kpa, 0), min: num(p.pressaoMinima_kpa, 0) } : m; }, null); }
  function comoFicou(r, nomes) { var q = pior(r); return q ? " O ponto mais fraco (" + (nomes && nomes[q.id] || q.id) + ") fica com " + f1(q.p) + " kPa; precisa de " + f1(q.min) + " kPa." : ""; }
  /* na mensagem vai o nome da peça ("chuveiro do BANHO SOCIAL"); tubo da rede sem nome vira "no próprio tubo", porque o id não diz nada a quem lê */
  function lista(f, nomes) { var v = {}; return f.map(function (x) { return nomes && nomes[x.id] || (x.rede ? "um trecho da rede" : x.id); }).filter(function (t) { if (v[t]) return false; v[t] = 1; return true; }).join(", "); }
  function dnTexto(mud) {
    var g = {}; mud.forEach(function (m) { var k = m.de + " para " + m.para; (g[k] = g[k] || []).push(m.id); });
    return Object.keys(g).map(function (k) { return g[k].length + (g[k].length === 1 ? " trecho" : " trechos") + " de DN " + k; }).join(", ");
  }

  function resolver(o) {
    var tentou = [], r0 = calcular(o, o.ops), f0 = falhas(r0);
    if (!f0) return { ok: false, tentou: tentou, motivo: "o cálculo da água fria não rodou (confira se a caixa d'água está ligada aos aparelhos)" };
    /* ⚠ o cálculo ENTREGA os DN já aumentados: "sem falha" aqui quer dizer que os diâmetros novos atendem, não que o desenho atende */
    var mud = maiores(r0);
    function tenta(modo, ops, mudancas, frase, custo, elementos) {
      var r = calcular(o, ops), f = falhas(r);
      if (f && !f.length) return { ok: true, modo: modo, ops: ops, mudancas: mudancas, texto: frase + comoFicou(r, o.nomes), custo: custo || null, elementos: elementos, resultado: r, tentou: tentou };
      /* a bomba entra e a água é que chega fraca nela (caixa quase encostada no teto): dizer isso, e não o id do niple de sucção */
      var suc = f && f.filter(function (x) { return x.rede && /^pz/.test(x.id); })[0];
      tentou.push({ modo: modo, motivo: suc ? "a caixa está baixa demais até para ele: a água chegaria na bomba com " + f1(suc.p) + " kPa e a norma pede " + f1(suc.min) + " kPa" : f ? "ainda falta pressão em " + lista(f, o.nomes) : "o cálculo não fechou" }); return null;
    }
    if (!f0.length) {
      if (!mud.length) return { ok: true, modo: "atende", ops: o.ops, mudancas: [], texto: "Com os diâmetros do cálculo a pressão já atende." + comoFicou(r0, o.nomes), custo: null, elementos: [], resultado: r0, tentou: tentou };
      var R1 = tenta("dn", comDn(o.ops, mud), mud, "Resolvi sem subir a caixa: tubo maior em " + dnTexto(mud) + ".", null, mud.map(function (m) { return m.id; })); if (R1) return R1;
    } else tentou.push({ modo: "dn", motivo: "não basta, falta pressão em " + lista(f0, o.nomes) });
    var casos = arr(r0.pressurizacao && r0.pressurizacao.casos), ops2 = arr(casos[0] && casos[0].opcoes), res = null;
    [["b", "dn_travado"], ["c", "pressurizador"], ["d", "conjunto"]].forEach(function (q) {
      if (res) return; var p = ops2.filter(function (x) { return x.id === q[0]; })[0]; if (!p) return;
      if (!p.resolve || !arr(p.ops).length) { tentou.push({ modo: q[1], motivo: String(p.consequencia || "não resolve") }); return; }
      var custo = p.custo && p.custo.texto || null, valor = p.custo && p.custo.total != null ? p.custo.total : null;
      if (q[0] === "b") {
        var dnA = {}; arr(afDe(r0).trechos).forEach(function (t) { dnA[String(t.id)] = num(t.dnModelo, 0); });
        var m2 = p.ops.map(function (x) { return { id: String(x.id), de: dnA[String(x.id)] || 0, para: num(x.dn, 0) }; }).filter(function (m) { return m.para > m.de; });
        res = m2.length ? tenta("dn_travado", comDn(o.ops, m2), m2, "Resolvi sem subir a caixa: tubo maior em " + dnTexto(m2) + ", inclusive em tubo que estava com o diâmetro fixo.", custo, m2.map(function (m) { return m.id; })) : null; return;
      }
      /* ⚠ o apoio é obra: a base fica sobre a laje ou o forro, e só quem está na obra sabe se ele aguenta */
      var opi = casos[0].entradas && casos[0].entradas.origemPiso, apoio = opi ? " A base fica " + (/^sobre /.test(opi) ? opi : "no nível de: " + opi) + "." : "";
      var nome = p.escolha ? p.escolha.nome : p.titulo;
      /* o conjunto entra no lote com o DN que o cálculo pediu para o resto da rede */
      res = tenta(q[1], comDn(o.ops, mud).concat(copia(p.ops)), mud, "Resolvi sem subir a caixa: pus um " + (q[0] === "c" ? "pressurizador" : "conjunto de pressurização") + " (" + nome + ") na saída da caixa, com registros, desvio para faltar energia e ponto de força." + apoio, custo, arr(p.pecas).slice());
    });
    if (res) return res;
    return { ok: false, tentou: tentou, resultado: r0, motivo: tentou.map(function (t) { return ({ dn: "tubo maior", dn_travado: "tubo maior também nos de diâmetro fixo", pressurizador: "pressurizador", conjunto: "conjunto predial" })[t.modo] + ": " + t.motivo; }).join("; ") };
  }

  var HidSemSubir = { VERSAO: 1, resolver: resolver, _int: { falhas: falhas, comDn: comDn, maiores: maiores } };
  global.HidSemSubir = HidSemSubir;
  if (typeof module !== "undefined" && module.exports) module.exports = HidSemSubir;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
