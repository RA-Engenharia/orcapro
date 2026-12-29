/* =====================================================================
 * eleopcoes.js — AS DUAS OPÇÕES DE TRAÇADO, LADO A LADO (29/12/2026, pedido #244). Motor PURO, ES5, Node-testável.
 *
 * O pedido do Rogério: "trazer 2 opções" de caminho do eletroduto antes de aplicar. Este arquivo faz o projeto elétrico completo das duas sobre o MESMO modelo
 * (js/eleprojeto.js gerar, sem mexer em nada), mede as duas e diz qual indica e por quê. Quem mostra é o js/eleprojetoui.js; quem aplica é a pessoa.
 *
 *   EleOpcoes.passos({ ops, avaliarFam, criterios, ambientes?, preco? }) → { teto(), parede(), fim() }   (a tela chama um por vez, para não travar calada)
 *   EleOpcoes.comparar(o) → os três de uma vez:
 *     { ok, motivo?, atual: "teto" | "parede" | null (o que o projeto pronto já usa; null = ainda não traçado),
 *       teto, parede: { id, nome, ok, motivo?, res (o retorno do EleProjeto.gerar: res.lote é o que se aplica), m (as medidas) },
 *       indicada: { id, motivo } }
 *   EleOpcoes.medir(estado, avaliarFam, criterios, preco) →
 *     { eletroduto (m, com as curvas — o mesmo do quantitativo), porOnde: { laje, forro, parede, piso }, cabo (m), corteVertical, corteHorizontal, semCorte (m), curvas, caixas, bocas (o maior
 *       número de eletrodutos numa caixa), ligacoesParede (de tomada a tomada), queda (a maior, %), quedaCircuito, custo: { total, completo, semPreco: [rótulos], itens: [{ codigo, rotulo, unidade, quantidade, unitario, total }] } | null }
 *
 * ⚠ O CUSTO só soma composição que já existe: o eletroduto, o cabo e as caixas pelas linhas que o orçamento do modelo usa (BimInst e EleCircuitos servicosOrc) e o corte da parede pela
 *   SINAPI 90447 (rasgo para eletroduto até 40 mm) e 104766 (chumbamento). preco(codigo) → R$ | null vem da base que a pessoa carregou. Código sem preço NÃO vira zero: a opção fica
 *   com custo incompleto, a tela lista o que falta e a indicação não usa o custo. O corte da parede entra só nesta comparação: o orçamento do modelo ainda não cobra o rasgo da elétrica.
 * Teste: node tools/test-ele-parede.js
 * ===================================================================== */
(function (global) {
  "use strict";
  function dep(nome, arq) { if (global[nome]) return global[nome]; if (typeof require === "function") { try { return require(arq); } catch (e) {} } return null; }
  function arr(a) { return Array.isArray(a) ? a : []; }
  function num(v, d) { var n = Number(v); return v != null && v !== "" && isFinite(n) ? n : d; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function br(v, c) { return Number(v).toFixed(c == null ? 1 : c).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  var NOME = { teto: "Pelo teto", parede: "Pela parede" };
  /* RASGO: as composições do corte na alvenaria para eletroduto (js/mor/catalogo-dados/codigos-f3.js rasgoEle e chumbEle) */
  var RASGO = [["90447", "Rasgo na alvenaria para eletroduto até 40 mm"], ["104766", "Chumbamento do rasgo do eletroduto até 40 mm"]];

  function medir(estado, avaliarFam, criterios, preco) {
    var EC = dep("EleCircuitos", "./elecircuitos.js"), Tr = dep("EleTracado", "./eletracado.js"), EP = dep("EleParede", "./eleparede.js"), BI = dep("BimInst", "./biminst.js");
    var A = EC.analisar({ estado: estado, avaliarFam: avaliarFam, criterios: criterios }); if (!A.ok) return null;
    var I = estado.instalacoes || {}, eT = arr(I.trechos).filter(function (t) { return t && t.sistema === "eletrica" && t.p1 && t.p2; }), eP = arr(I.pecas).filter(function (k) { return k && /^caixa_(4x|octog)/.test(String(k.peca)) && (!k.sistema || k.sistema === "eletrica"); });
    var cv = BI && BI.curvasDe ? BI.curvasDe(I.trechos, I.pecas) : {}, m = { eletroduto: 0, porOnde: { laje: 0, forro: 0, parede: 0, piso: 0 }, curvas: 0, caixas: eP.length, bocas: 0, ligacoesParede: 0, queda: 0, quedaCircuito: "" };
    eT.forEach(function (t) { var L = cv[t.id] ? cv[t.id].real : Math.sqrt(Math.pow(t.p1.x - t.p2.x, 2) + Math.pow(t.p1.y - t.p2.y, 2) + Math.pow(t.p1.z - t.p2.z, 2)); m.eletroduto += L; m.porOnde[t.aplicacao] = (m.porOnde[t.aplicacao] || 0) + L; });
    var c = EP ? EP.cortes(estado) : { vertical: 0, horizontal: 0, semCorte: 0 }; m.corteVertical = r2(c.vertical); m.corteHorizontal = r2(c.horizontal); m.semCorte = r2(c.semCorte);
    var bo = {}, DE = { tug: 1, tue: 1, interruptor: 1 };
    arr(Tr.caminhos({ estado: estado, avaliarFam: avaliarFam, analise: A }).caminhos).forEach(function (k) {
      [k.de, k.para].forEach(function (e) { if (e && e.id && e.tipo !== "quadro") bo[e.id] = (bo[e.id] || 0) + 1; }); arr(k.passagem).forEach(function (e) { bo[e.id] = (bo[e.id] || 0) + 2; });
      m.curvas += arr(k.pontos).filter(function (p) { return p.raio > 0; }).length; if (k.onde === "parede" && DE[k.de.tipo] && DE[k.para.tipo]) m.ligacoesParede++;
    });
    Object.keys(bo).forEach(function (id) { m.bocas = Math.max(m.bocas, bo[id]); });
    m.cabo = 0; arr(EC.cabos(A)).forEach(function (x) { m.cabo += num(x.metros, 0); });
    A.circuitos.forEach(function (x) { var q = num(x.dim && x.dim.dv, 0); if (q > m.queda) { m.queda = q; m.quedaCircuito = x.id; } });
    m.eletroduto = r2(m.eletroduto); m.cabo = r2(m.cabo); Object.keys(m.porOnde).forEach(function (k) { m.porOnde[k] = r2(m.porOnde[k]); });
    m.custo = typeof preco === "function" ? custo() : null;
    return m;
    /* o que muda de uma opção para a outra: eletroduto, cabo, caixas e o corte da parede (pontos, disjuntores e quadro são os mesmos) */
    function custo() {
      var ids = {}, por = {}, ord = [], falta = {}, tot = 0; eT.concat(eP).forEach(function (x) { ids[String(x.id)] = 1; });
      function soma(cod, rot, un, q, motivo) { var k = cod || "?" + rot; if (!(q > 0)) return; if (!por[k]) { por[k] = { codigo: cod || "", rotulo: rot, unidade: un, quantidade: 0, motivo: motivo || "" }; ord.push(k); } por[k].quantidade += q; }
      var so = {}; Object.keys(estado).forEach(function (k) { so[k] = estado[k]; }); so.familias = []; so.instalacoes = { trechos: eT, pecas: eP, ligacoes: [], isolamentos: [] };
      try { arr(BI && BI.servicosOrc ? BI.servicosOrc(so, avaliarFam) : []).forEach(function (l) { if (ids[String(l.id)]) soma(l.codigo, l.descricao || l.rotulo, l.unidade, num(l.quantidade, 0), l.motivo); }); } catch (e) { falta["eletrodutos e caixas (" + (e && e.message) + ")"] = 1; }
      arr(EC.servicosOrc(estado, avaliarFam, { criterios: criterios })).forEach(function (l) { if (/^ele-cabo-/.test(String(l.id))) soma(l.codigo, l.rotulo.replace(/ \(.*$/, ""), l.unidade, num(l.quantidade, 0), l.motivo); });
      RASGO.forEach(function (x) { soma(x[0], x[1], "m", m.corteVertical + m.corteHorizontal); });
      var itens = ord.map(function (k) {
        var x = por[k], u = null; if (x.codigo) { try { u = preco(x.codigo); } catch (e) { u = null; } u = num(u && typeof u === "object" ? u.valor : u, null); if (!(u > 0)) u = null; }
        if (u == null) falta[(x.codigo ? x.codigo + " " : "") + x.rotulo] = 1; else tot += u * x.quantidade;
        return { codigo: x.codigo, rotulo: x.rotulo, unidade: x.unidade, quantidade: r2(x.quantidade), unitario: u, total: u == null ? null : r2(u * x.quantidade) };
      });
      return { total: r2(tot), completo: !Object.keys(falta).length && itens.length > 0, semPreco: Object.keys(falta), itens: itens };
    }
  }

  /* qual indicar, com o motivo em números. Regra (critério RA): erro na auditoria e queda acima do limite tiram a opção; depois o custo, se as duas têm todos os preços e a diferença passa de
     1 %; senão, os metros de eletroduto, acima de 2 %; empate = pelo teto, que corta menos parede na horizontal */
  function indicar(T, P) {
    if (!P || !P.ok || !P.m) return { id: "teto", motivo: "A opção pela parede não pôde ser calculada" + (P && P.motivo ? ": " + P.motivo : "") + "." };
    if (!T || !T.ok || !T.m) return { id: "parede", motivo: "A opção pelo teto não pôde ser calculada" + (T && T.motivo ? ": " + T.motivo : "") + "." };
    if (!P.m.ligacoesParede) return { id: "teto", motivo: "Nenhuma tomada pôde ser ligada pela parede com economia: as duas saem iguais." };
    function err(x) { var a = (x.res && x.res.auditoria) || {}; return num(a.pontos && a.pontos.erros, 0) + num(a.circuitos && a.circuitos.erros, 0); }
    var eT = err(T), eP = err(P); if (eT !== eP) return eT < eP ? { id: "teto", motivo: "Pela parede a auditoria acusa " + (eP - eT) + " erro(s) a mais." } : { id: "parede", motivo: "Pelo teto a auditoria acusa " + (eT - eP) + " erro(s) a mais." };
    var a = T.m, b = P.m, dm = a.eletroduto - b.eletroduto, cT = a.custo, cP = b.custo;
    if (cT && cP && cT.completo && cP.completo) {
      var d = cT.total - cP.total, pc = Math.abs(d) / Math.max(cT.total, cP.total, 1), det = " (" + (dm >= 0 ? "menos " : "mais ") + br(Math.abs(dm)) + " m de eletroduto; corte na parede: " + br(b.corteVertical + b.corteHorizontal) + " m contra " + br(a.corteVertical + a.corteHorizontal) + " m)";
      if (pc >= 0.01) return d > 0 ? { id: "parede", motivo: "Pela parede sai R$ " + br(d, 2) + " mais barato" + det + "." } : { id: "teto", motivo: "Pelo teto sai R$ " + br(-d, 2) + " mais barato" + (dm > 0 ? ": pela parede são menos " + br(dm) + " m de eletroduto, mas o corte e o chumbamento custam mais que isso" : "") + "." };
      return { id: "teto", motivo: "O custo das duas é praticamente o mesmo (diferença de R$ " + br(Math.abs(d), 2) + "): pelo teto há menos corte na horizontal." };
    }
    if (dm / Math.max(a.eletroduto, 1) >= 0.02) return { id: "parede", motivo: "Pela parede são menos " + br(dm) + " m de eletroduto (" + br(100 * dm / a.eletroduto, 0) + " %)." + (cT ? " O custo não entrou: falta preço na base carregada." : "") };
    return { id: "teto", motivo: "As duas gastam quase o mesmo eletroduto (diferença de " + br(Math.abs(dm)) + " m): pelo teto há menos corte na horizontal." };
  }

  function passos(o) {
    o = o || {}; var EP = dep("EleProjeto", "./eleprojeto.js"), EC = dep("EleCircuitos", "./elecircuitos.js"), BE = dep("BimEdit", "./bimedit.js"), out = { ok: false, atual: null, teto: null, parede: null, indicada: null }, guarda = {};
    function uma(id) {
      var x = { id: id, nome: NOME[id], ok: false, res: null, m: null };
      try { x.res = EP.gerar({ ops: o.ops, avaliarFam: o.avaliarFam, criterios: o.criterios, ambientes: o.ambientes, tracado: id, guarda: guarda.acc ? null : guarda, partida: guarda.acc ? guarda : null }); } catch (e) { x.res = { ok: false, motivo: "falhou: " + (e && e.message ? e.message : e) }; }
      x.ok = !!x.res.ok; if (!x.ok) x.motivo = x.res.motivo; else x.m = medir(x.res.estadoFinal, o.avaliarFam, o.criterios, o.preco);
      out[id] = x; return x;
    }
    return { teto: function () { return uma("teto"); }, parede: function () { return uma("parede"); }, fim: function () {
      out.ok = !!((out.teto && out.teto.ok) || (out.parede && out.parede.ok)); if (!out.ok) out.motivo = (out.teto && out.teto.motivo) || (out.parede && out.parede.motivo) || "não calculado";
      /* o que o projeto pronto já usa (só vale se há circuito gravado e eletroduto do sistema no modelo) */
      try { var e0 = BE.aplicar(JSON.parse(JSON.stringify(arr(o.ops)))), q = EC.quadroDe(e0, o.avaliarFam); if (q && q.projeto && arr(q.projeto.circuitos).length && arr(e0.instalacoes && e0.instalacoes.trechos).some(function (t) { return t && /^elec-/.test(String(t.id)); })) out.atual = EC.modoTracado(null, q.projeto); } catch (e) { out.atual = null; }
      out.indicada = indicar(out.teto, out.parede); return out;
    } };
  }
  function comparar(o) { var p = passos(o); p.teto(); p.parede(); return p.fim(); }

  var EleOpcoes = { NOME: NOME, RASGO: RASGO, medir: medir, indicar: indicar, passos: passos, comparar: comparar };
  global.EleOpcoes = EleOpcoes;
  if (typeof module !== "undefined" && module.exports) module.exports = EleOpcoes;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
