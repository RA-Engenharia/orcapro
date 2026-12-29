/* =====================================================================
 * concferrosui.js — a tela "Ferros de vigas e pilares": a pessoa escolhe quantas barras, a bitola, o estribo e a pele
 * de cada peça do último Calcular, vê na hora se atende e quanto de aço muda, e manda usar nos desenhos.
 * Fiação fina: a conta está em js/concedita.js (que chama os motores do Calcular e do detalhamento).
 * ===================================================================== */
(function (global) {
  "use strict";
  function arr(v) { return Array.isArray(v) ? v : []; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function fmt(v, n) { n = n == null ? 1 : n; return (Math.round(v * Math.pow(10, n)) / Math.pow(10, n)).toFixed(n).replace(".", ","); }
  function num(v) { var n = Number(String(v == null ? "" : v).replace(",", ".")); return isFinite(n) && n > 0 ? n : 0; }
  function CE() { return global.ConcEdita; }
  function NC() { return global.NativCalc; }
  function liberada() { try { var D = global.BimDisciplinas; return !(D && typeof D.trancada === "function" && D.trancada("estrutura")); } catch (e) { return true; } }
  function status(t) { try { global.BimShell.status(t); } catch (e) { /* sem barra */ } }

  /* o pacote AUTOMÁTICO do último Calcular (os ferros gravados não entram: é a base de comparação) */
  var MEMO = { r: null, pac: null };
  function pacote() {
    var U = global.ConcUI, M = global.ConcMemorial, r = U && U.ultimoCalculo ? U.ultimoCalculo() : null;
    if (!r || !M) return null;
    if (MEMO.r !== r) { MEMO.r = r; MEMO.pac = M.pacoteDe(r, { semFerros: true }); }
    return MEMO.pac;
  }
  function salvos() { return CE().ler(global.localStorage, CE().obraAtual()); }

  var BITOLAS = [["", "automático"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"], ["16", "16"], ["20", "20"], ["25", "25"]];
  var ESTRIBOS = [["", "automático"], ["5", "5 (CA-60)"], ["6.3", "6,3"], ["8", "8"], ["10", "10"]];
  function ehViga(v) { return String(v.ref || "").indexOf("v:") === 0; }
  function ehPilar(v) { return String(v.ref || "").indexOf("p:") === 0; }
  function cam(k, rotulo, grupo, se, extra) { var c = { k: k, rotulo: rotulo, grupo: grupo, se: se, tipo: "num" }, q; for (q in extra || {}) c[q] = extra[q]; return c; }
  function sel(k, rotulo, grupo, se, opc) { return cam(k, rotulo, grupo, se, { tipo: "sel", opcoes: opc }); }
  var G1 = "Embaixo, no vão", G2 = "Em cima, apoio esquerdo", G3 = "Em cima, apoio direito", G4 = "Porta-estribo", G5 = "Estribo", G6 = "Armadura de pele, por face";
  var CAMPOS = [
    { k: "ref", rotulo: "Peça do último Calcular", tipo: "sel", aoMudar: function (v) { return v.ref ? doAgora(v.ref) : preencher("", {}); }, ajuda: "Os campos vêm com os ferros de hoje. Mude o que quiser e clique em Calcular.", opcoes: function () { var p = pacote(), l = p ? CE().listar(p) : []; return l.length ? [["", "escolha a peça"]].concat(l.map(function (q) { return [q.ref, q.rotulo]; })) : [["", "rode o Calcular estrutura primeiro"]]; }, grupo: "Peça" },
    cam("posN", "Número de barras", G1, ehViga), sel("posPhi", "Bitola (mm)", G1, ehViga, BITOLAS),
    cam("eN", "Número de barras", G2, ehViga), sel("ePhi", "Bitola (mm)", G2, ehViga, BITOLAS),
    cam("dN", "Número de barras", G3, ehViga), sel("dPhi", "Bitola (mm)", G3, ehViga, BITOLAS),
    cam("ptN", "Número de barras", G4, ehViga), sel("ptPhi", "Bitola (mm)", G4, ehViga, BITOLAS),
    sel("phi", "Bitola (mm)", "Barras do pilar", ehPilar, BITOLAS),
    cam("bx", "Barras na face menor do desenho em x (com os cantos)", "Barras do pilar", ehPilar), cam("by", "Barras na face em y (com os cantos)", "Barras do pilar", ehPilar),
    sel("estPhi", "Bitola (mm)", G5, function (v) { return ehViga(v) || ehPilar(v); }, ESTRIBOS),
    cam("estSp", "Espaçamento junto dos apoios", G5, ehViga, { un: "cm", ajuda: "Menor que o do meio: vale em pelo menos um quarto do vão em cada ponta." }), cam("estS", "Espaçamento no meio", G5, ehViga, { un: "cm" }),
    cam("estSc", "Espaçamento", G5, ehPilar, { un: "cm" }),
    cam("peleN", "Número de barras (0 = sem)", G6, ehViga), sel("pelePhi", "Bitola (mm)", G6, ehViga, [["", "automático"], ["5", "5"], ["6.3", "6,3"], ["8", "8"], ["10", "10"], ["12.5", "12,5"]])
  ];
  var CHAVES = CAMPOS.map(function (c) { return c.k; }).filter(function (k) { return k !== "ref" && k !== "opc"; });
  /* as opções prontas da peça que está escolhida (js/concedita.js, otimizar) */
  var OPC = { ref: null, pac: null, lista: [] };
  function temOpcoes(v) { return !!v.ref && OPC.ref === v.ref && OPC.pac === MEMO.pac && OPC.lista.length > 0; }
  CAMPOS.splice(1, 0, { k: "opc", rotulo: "Opção", tipo: "sel", largo: true, grupo: "Opções prontas", se: temOpcoes,
    opcoes: function () { return [["", "escolha uma para preencher os campos"]].concat(OPC.lista.map(function (o) { return [o.id, CE().rotuloOpcao(o)]; })); },
    aoMudar: function (v) {
      var o = OPC.lista.filter(function (x) { return x.id === v.opc; })[0]; if (!o) return {};
      var a = doAutomatico(v.ref), s = o.fixo ? doSalvo({ fixo: o.fixo }) : {}, x = {}, k;
      for (k in a) x[k] = a[k]; for (k in s) x[k] = s[k];
      var r = preencher(v.ref, x); r.opc = v.opc; return r;
    } });
  function acaoOtimizar(vals) {
    if (!vals.ref) return { erro: "Escolha a peça primeiro." };
    var pac = pacote(); if (!pac) return { erro: "Rode o Calcular estrutura primeiro." };
    var r = CE().otimizar(pac, vals.ref);
    if (!r.ok) return { erro: r.motivo };
    var n = r.opcoes.length - 1;
    OPC = { ref: vals.ref, pac: pac, lista: n ? r.opcoes : [] };
    return { valores: { opc: "" }, msg: n ? n + (n > 1 ? " opções conferidas" : " opção conferida") + ". Escolha em “Opções prontas” e clique em Calcular." : "Não achei arranjo melhor que o automático para esta peça." };
  }

  function txt(v) { return v ? String(v) : ""; }
  /* os valores de agora da peça: o automático do Calcular, em forma de campo */
  var AUTO = { pac: null, por: {} };
  function doAutomatico(ref) {
    var pac = pacote(), p = pac && CE().achar(pac, ref), v = {};
    if (!p) return v;
    if (AUTO.pac !== pac) AUTO = { pac: pac, por: {} };
    if (AUTO.por[ref]) return AUTO.por[ref];
    AUTO.por[ref] = v;
    if (p.tipo === "viga") {
      var t = p.t, tr = t.trechos, cis = t.cisalhamento, B = function (x) { return x && x.barras ? x.barras : null; };
      [["pos", B(tr.positivo)], ["e", B(tr.negEsq)], ["d", B(tr.negDir)]].forEach(function (q) { v[q[0] + "N"] = q[1] ? String(q[1].n) : ""; v[q[0] + "Phi"] = q[1] ? String(q[1].phi) : ""; });
      var c = CE().conferir(pac, ref, {}), pe = c.ok && c.det ? c.det.posicoes.filter(function (x) { return x.tipo === "porta-estribo"; })[0] : null;
      v.ptN = pe ? String(pe.qtd) : ""; v.ptPhi = pe ? String(pe.phi) : "";
      v.estPhi = String(Math.max(cis.esq.estribo.phi, cis.meio.estribo.phi, cis.dir.estribo.phi));
      v.estSp = String(Math.min(cis.esq.estribo.s, cis.dir.estribo.s)); v.estS = String(cis.meio.estribo.s);
      v.peleN = t.pele && t.pele.necessaria ? String(t.pele.nPorFace) : "0"; v.pelePhi = t.pele && t.pele.necessaria ? txt(t.pele.phi) : "";
    } else {
      var a = p.q.armadura, es = p.q.estribos;
      v.phi = String(a.phi); v.bx = String(a.nx + 2); v.by = String(a.ny + 2);
      v.estPhi = es ? String(es.phiT) : ""; v.estSc = es ? String(es.s) : "";
    }
    return v;
  }
  function doSalvo(g) {
    var f = g.fixo || {}, v = {};
    [["pos", f.positivo], ["e", f.negEsq], ["d", f.negDir], ["pt", f.porta]].forEach(function (q) { if (q[1]) { v[q[0] + "N"] = String(q[1].n); v[q[0] + "Phi"] = String(q[1].phi); } });
    if (f.estribo) { v.estPhi = String(f.estribo.phi); v.estS = String(f.estribo.s); v.estSp = String(f.estribo.sPontas || f.estribo.s); }
    if (f.pele) { v.peleN = String(f.pele.n); v.pelePhi = txt(f.pele.phi); }
    if (f.phi) { v.phi = String(f.phi); v.bx = String(f.nx + 2); v.by = String(f.ny + 2); v.estPhi = txt(f.phiT); v.estSc = txt(f.s); }
    return v;
  }
  function preencher(ref, v) {
    var o = {}; CHAVES.forEach(function (k) { o[k] = v[k] == null ? "" : v[k]; }); o.ref = ref; return o;
  }
  /* o que a tela mostra ao escolher a peça: o automático, com o que a pessoa já gravou por cima */
  function doAgora(ref) {
    var v = {}, a = doAutomatico(ref), g = salvos().pecas[ref], s = g ? doSalvo(g) : {}, k;
    for (k in a) v[k] = a[k]; for (k in s) v[k] = s[k];
    return preencher(ref, v);
  }
  /* campos da tela → opc.fixo do motor. Só entra o grupo que a pessoa MUDOU em relação ao automático (o resto segue
   * automático e se ajusta sozinho); dentro do grupo, o campo vazio é completado com o automático. */
  function fixoDe(vals, auto) {
    var f = {};
    function mudou() { return Array.prototype.some.call(arguments, function (k) { var x = String(vals[k] == null ? "" : vals[k]).trim(); return x !== "" && x.replace(",", ".") !== String(auto[k] == null ? "" : auto[k]); }); }
    if (ehViga(vals)) {
      [["pos", "positivo"], ["e", "negEsq"], ["d", "negDir"], ["pt", "porta"]].forEach(function (q) {
        if (!mudou(q[0] + "N", q[0] + "Phi")) return;
        var n = num(vals[q[0] + "N"]), phi = num(vals[q[0] + "Phi"]);
        n = n || num(auto[q[0] + "N"]); phi = phi || num(auto[q[0] + "Phi"]); if (n && phi) f[q[1]] = { n: n, phi: phi };
      });
      if (mudou("estPhi", "estS", "estSp")) f.estribo = { phi: num(vals.estPhi) || num(auto.estPhi), s: num(vals.estS) || num(auto.estS), sPontas: num(vals.estSp) || num(vals.estS) || num(auto.estSp) };
      /* quem apertou só o meio não quer a ponta mais aberta que ele: o cortante é maior na ponta */
      if (f.estribo && !mudou("estSp") && f.estribo.sPontas > f.estribo.s) f.estribo.sPontas = f.estribo.s;
      var pn = String(vals.peleN == null ? "" : vals.peleN).trim();
      if (mudou("peleN", "pelePhi")) { var n2 = pn !== "" ? Number(pn) : num(auto.peleN), ph = num(vals.pelePhi) || num(auto.pelePhi) || 6.3; f.pele = { n: n2, phi: n2 ? ph : 0 }; }
    } else {
      if (mudou("phi", "bx", "by")) f.nx = Math.max(0, (num(vals.bx) || num(auto.bx)) - 2), f.ny = Math.max(0, (num(vals.by) || num(auto.by)) - 2), f.phi = num(vals.phi) || num(auto.phi);
      if (mudou("estPhi") && num(vals.estPhi)) f.phiT = num(vals.estPhi);
      if (mudou("estSc") && num(vals.estSc)) f.s = num(vals.estSc);
      if ((f.phiT || f.s) && !f.phi) f.nx = Math.max(0, num(auto.bx) - 2), f.ny = Math.max(0, num(auto.by) - 2), f.phi = num(auto.phi);
    }
    return f;
  }

  /* ⚠ número que não dá para ler (texto, negativo, meia barra) virava "vazio" e o cálculo seguia com o automático, calado */
  function campoRuim(v) {
    var ruim = null;
    CAMPOS.forEach(function (c) {
      if (ruim || c.tipo !== "num" || (c.se && !c.se(v))) return;
      var t = String(v[c.k] == null ? "" : v[c.k]).trim(), n = Number(t.replace(",", ".")); if (t === "") return;
      if (!isFinite(n) || n < 0 || (n === 0 && c.k !== "peleN") || (!c.un && n !== Math.round(n))) ruim = c.grupo + ", " + c.rotulo.toLowerCase() + ": \"" + t + "\" não serve. Use um número " + (c.un ? "maior que zero" : "inteiro") + " ou deixe vazio para o automático.";
      else if (/^b[xy]$/.test(c.k) && n < 2) ruim = c.rotulo + ": são pelo menos 2, as dos cantos.";
    });
    return ruim;
  }

  function calcular(e) {
    var N = NC(), pac = pacote();
    if (!pac) return N.invalido("conc-ferros", "Rode o Calcular estrutura primeiro: os ferros saem das peças do último cálculo.");
    var U = global.ConcUI;
    if (U && U.modeloMudou && U.modeloMudou(pac)) return N.invalido("conc-ferros", "O modelo mudou depois do último Calcular: calcule de novo antes de escolher os ferros.");
    if (!e.ref) return N.invalido("conc-ferros", "Escolha a peça.");
    if (e.erro) return N.invalido("conc-ferros", e.erro);
    var p = CE().achar(pac, e.ref), c = CE().conferir(pac, e.ref, e.fixo);
    if (!c.ok) return N.invalido("conc-ferros", c.motivo);
    var res = N.novo("conc-ferros");
    res.norma("ABNT NBR 6118"); res.premissa("Peça", p.rotulo);
    res.premissa("Esforços", "os do último Calcular estrutura", "OrçaPRO");
    c.verificacoes.forEach(function (v) { res.ver(v.nome, v.valor, 1, "", { norma: "NBR 6118" }); });
    if (!c.verificacoes.length) res.ver("Aproveitamento da peça", c.res.aproveitamento, 1, "", { norma: "NBR 6118" });
    if (!c.atende && !res.temFalha()) res.ver("Peça com esses ferros", 2, 1, "", { obs: c.res.motivo || "não atende" });
    arr(c.res.avisos).concat(arr(c.avisosDet)).forEach(function (a) { res.aviso(a); });
    var vazio = !Object.keys(e.fixo).length;
    return res.fechar({ ref: e.ref, fixo: e.fixo, automatico: vazio, rotuloPeca: p.rotulo, det: c.det, detAuto: c.auto.det, atende: c.atende, assinatura: N.assinatura(e) });
  }
  function destaques(l) { return '<div class="nc-destaques">' + l.map(function (x) { return "<div><span>" + esc(x[0]) + "</span><b>" + esc(x[1]) + "</b></div>"; }).join("") + "</div>"; }
  function kgDe(det) { return det && det.tabela ? det.tabela.totalKg : 0; }
  function resumo(r) {
    var a = kgDe(r.det), b = kgDe(r.detAuto), d = a - b;
    return destaques([["Aço com estes ferros", fmt(a, 1) + " kg"], ["Aço no automático", fmt(b, 1) + " kg"],
      ["Diferença", (d > 0.05 ? "gasta " + fmt(d, 1) + " kg a mais" : (d < -0.05 ? "economiza " + fmt(-d, 1) + " kg" : "a mesma coisa")) + (b && Math.abs(d) > 0.05 ? " (" + fmt(Math.abs(100 * d / b), 0) + " %)" : "")],
      ["Situação", r.atende ? "atende" : "NÃO atende"]]);
  }
  function tabelaDet(det) {
    if (!det) return "<p>Sem detalhamento.</p>";
    return '<table class="nc-tab"><thead><tr><th>Posição</th><th>Ø (mm)</th><th>Qtd.</th><th>Comp. (cm)</th><th>kg</th></tr></thead><tbody>' +
      det.posicoes.map(function (p) { return "<tr><td>" + esc(p.id + " — " + p.nome) + "<small>" + esc(p.aco) + "</small></td><td>" + fmt(p.phi, p.phi % 1 ? 1 : 0) + "</td><td>" + p.qtd + "</td><td>" + fmt(p.comprimentoCm, 0) + "</td><td>" + fmt(p.kg, 1) + "</td></tr>"; }).join("") +
      '<tr><td colspan="4"><b>Total sem perdas</b></td><td><b>' + fmt(det.tabela.totalKg, 1) + "</b></td></tr></tbody></table>";
  }
  /* o MESMO desenho da prancha, com os ferros escolhidos; ferro que não atende não ganha desenho */
  function figuras(r) {
    var P = global.ConcPranchas, pac = pacote(), p = pac && CE().achar(pac, r.ref);
    if (!P || !p || !r.atende) return [];
    var d = { v: 1, pecas: {} }; if (!r.automatico) d.pecas[r.ref] = { sig: p.sig, fixo: r.fixo };
    var x = P.pecaSvg(CE().aplicar(pac, d).pac, p.tipo === "viga" ? p.v.marca : p.q.marca, {});
    return x && x.ok ? [{ titulo: x.titulo, svg: x.svg.replace(/ width="[\d.]+mm" height="[\d.]+mm"/, ' style="width:100%;height:auto;display:block;background:#fff"') }] : [];
  }
  function gravar(r) {
    var pac = pacote();
    if (!pac || !r || !r.ref) return { ok: false, msg: "Calcule a peça antes." };
    if (!r.atende) return { ok: false, msg: "Não gravei: com esses ferros a peça não atende. Aumente o aço ou volte ao automático." };
    var d = CE().definir(salvos(), pac, r.ref, r.automatico ? null : r.fixo);
    if (!CE().gravar(global.localStorage, CE().obraAtual(), d)) return { ok: false, msg: "Não consegui gravar (armazenamento do navegador cheio)." };
    if (global.ConcUI && global.ConcUI.ferrosMudaram) global.ConcUI.ferrosMudaram();
    return { ok: true, msg: r.automatico ? "Peça no automático: as pranchas e a tabela de aço usam o resultado do Calcular." : "Gravado. Pranchas, 3D, memorial e tabela de aço desta peça saem com estes ferros." };
  }

  /* ---- ações da aba Dados ---- */
  function acaoSelecionada() {
    var pac = pacote(), B = global.BIM, s = B && B.selecao ? B.selecao() : null, id = s && s.uids && s.uids.length === 1 ? String(s.uids[0]).replace(/^edit:/, "") : "";
    if (!pac) return { erro: "Rode o Calcular estrutura primeiro." };
    var barras = arr(pac.an.modelo.barras), l = CE().listar(pac).filter(function (q) { var bid = q.ref.slice(2); return barras.some(function (b) { return b.id === bid && String(b.peca) === id; }); });
    if (!id || !l.length) return { erro: "Selecione no 3D uma viga ou um pilar calculado (uma peça só)." };
    return { valores: doAgora(l[0].ref), msg: (l.length > 1 ? "A peça tem " + l.length + " trechos: carreguei o primeiro; os outros estão na lista. " : "") + "Mude o que quiser e clique em Calcular." };
  }
  function acaoAutomatico(vals) {
    if (!vals.ref) return { erro: "Escolha a peça primeiro." };
    var pac = pacote(); if (!pac) return { erro: "Rode o Calcular estrutura primeiro." };
    var d = salvos(), tinha = !!d.pecas[vals.ref];
    CE().gravar(global.localStorage, CE().obraAtual(), CE().definir(d, pac, vals.ref, null));
    if (global.ConcUI && global.ConcUI.ferrosMudaram) global.ConcUI.ferrosMudaram();
    return { valores: doAgora(vals.ref), msg: tinha ? "Apaguei os ferros gravados: a peça voltou ao automático." : "Campos de volta ao automático." };
  }

  var FERRAMENTA = {
    id: "ferros", titulo: "Ferros de vigas e pilares", semSalvar: true,
    dados: CAMPOS, cargas: [], abas: ["dados", "resultados", "detalhe", "docs"],
    acoesDados: [{ rotulo: "Usar a peça selecionada no 3D", fn: acaoSelecionada }, { rotulo: "Ver opções otimizadas", fn: acaoOtimizar }, { rotulo: "Voltar ao automático", fn: acaoAutomatico }],
    entrada: function (v) { var auto = v.ref ? doAutomatico(v.ref) : {}; var x = { ref: v.ref || "", fixo: v.ref ? fixoDe(v, auto) : {} }, r = v.ref ? campoRuim(v) : null; if (r) x.erro = r; return x; },
    calcular: calcular,
    resumo: resumo,
    detalhe: function (r) { return tabelaDet(r.det); },
    figuras: figuras,
    aplicar: gravar, aplicarRotulo: "Usar estes ferros nos desenhos",
    memorial: function (r) { return { titulo: "Ferros escolhidos — " + r.rotuloPeca, tabela: r.det ? r.det.tabela : null, secoes: [{ titulo: "Comparação", html: resumo(r) }], figuras: figuras(r), quantitativos: [["Aço com estes ferros (sem perdas)", fmt(kgDe(r.det), 1) + " kg"], ["Aço no automático", fmt(kgDe(r.detAuto), 1) + " kg"]], fontes: ["ABNT NBR 6118."] }; }
  };

  function abrir() {
    if (!liberada()) { status("A disciplina Estrutura não está liberada nesta licença."); return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(FERRAMENTA) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg) return false;
    R.acrescentar("estrutura", "Estrutura", "Concreto especial", [
      { id: "conc-ferros", rotulo: "Ferros", icone: "calculadora", grande: true, dica: "Escolher as barras, estribos, porta-estribo e pele das vigas e pilares calculados, com conferência na hora e comparação de aço. Cálculo de apoio — o engenheiro confere e assina (ART)." }]);
    reg["conc-ferros"] = function () { abrir(); return true; };
    return true;
  }

  var ConcFerrosUI = { FERRAMENTA: FERRAMENTA, abrir: abrir, registrar: registrar, fixoDe: fixoDe, campoRuim: campoRuim };
  global.ConcFerrosUI = ConcFerrosUI;
  if (typeof module !== "undefined" && module.exports) module.exports = ConcFerrosUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
