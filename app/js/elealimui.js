/* =====================================================================
 * elealimui.js — TELAS de baixa tensão na janela única NATIV (27/12/2026): circuito/alimentador, quadro com alimentadores,
 * curto-circuito do quadro do modelo e correção do fator de potência. Só tela: a conta mora no js/elealim.js.
 * Fita: Instalações › Força e média tensão (ele-alim, ele-quadro-alim, ele-curto, ele-capacitor).
 * ===================================================================== */
(function (global) {
  "use strict";
  var CHAVE = "raerp:eletrica:";
  var TRANCADA = "Os cálculos elétricos fazem parte do NativBIM Elétrica & Dados: a disciplina não está liberada nesta conta.";

  function E() { return global.EleAlim; }
  function D() { return global.EleAlimDesenho; }
  function status(t) { try { if (global.BimShell && global.BimShell.status) global.BimShell.status(t); else if (global.UI && global.UI.toast) global.UI.toast(t); } catch (e) { /* sem barra */ } }
  function liberada() { try { var Dd = global.BimDisciplinas; return !(Dd && typeof Dd.trancada === "function" && Dd.trancada("eletrica")); } catch (e) { return true; } }
  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function f2(v) { return v == null || !isFinite(v) ? "-" : (Math.round(v * 100) / 100).toFixed(2).replace(".", ","); }
  /* o resultado guarda a assinatura do que a TELA mandou: mudou um campo, a janela avisa "desatualizado" */
  function assinar(r, e) { if (r && r.ok && global.NativCalc) r.assinatura = global.NativCalc.assinatura(e); return r; }
  function destaques(lista) { return '<div class="nc-destaques">' + lista.map(function (x) { return "<div><b>" + esc(x[1]) + "</b><span>" + esc(x[0]) + "</span></div>"; }).join("") + "</div>"; }
  var LEGENDA = '<p class="nc-nota">Cor do disjuntor e do cabo de saída: verde atende, laranja atende com ressalva ou pendência, vermelho não atende. Fases em vermelho, preto e roxo; neutro azul; terra verde.</p>';
  var FONTES = ["ABNT NBR 5410:2004 (edição original, sem a Errata 1/2008 — conferir na vigente): Tabelas 33, 36, 38, 40, 42, 47 e 58; itens 5.3.4.1, 5.3.5.5, 6.2.7", "IEC 60228 (resistência dos condutores, por tabela de fabricante)", "NBR NM 60898 (faixas magnéticas B, C e D)"];

  var SISTEMAS = [["3FN", "Trifásico com neutro (3F+N)"], ["3F", "Trifásico sem neutro (3F)"], ["FF", "Bifásico (2F)"], ["FN", "Monofásico (F+N)"]];
  var USOS = [["forca", "Força / tomadas"], ["luz", "Iluminação"], ["motor", "Motor"], ["alimentador", "Alimentador de quadro"]];
  var UNS = [["kW", "kW"], ["cv", "cv (motor)"], ["kVA", "kVA"], ["A", "A"]];
  var CURVAS = [["B", "B (3 a 5 × In)"], ["C", "C (5 a 10 × In)"], ["D", "D (10 a 20 × In)"]];
  var ORIGENS = [["propria", "Transformador próprio (7 % de queda total)"], ["publica", "Rede pública (5 % de queda total)"]];
  var HARMS = [["nao", "Até 15 %"], ["h15", "De 15 a 33 % (neutro carregado)"], ["h33", "Acima de 33 %"]];
  function metodos() { var M = E() ? E().METODOS : {}; return Object.keys(M).map(function (k) { return [k, M[k]]; }); }
  function eMotor(v) { return v.uso === "motor"; }

  var CARGA = [
    { k: "uso", rotulo: "Uso", tipo: "sel", opcoes: USOS, padrao: "forca", grupo: "Carga" },
    { k: "pot", rotulo: "Potência (motor: no eixo)", tipo: "num", padrao: "", grupo: "Carga" },
    { k: "potUn", rotulo: "Unidade", tipo: "sel", opcoes: UNS, padrao: "kW", grupo: "Carga" },
    { k: "fp", rotulo: "Fator de potência", tipo: "num", padrao: "0,92", grupo: "Carga" },
    { k: "rend", rotulo: "Rendimento do motor", tipo: "num", padrao: "0,9", grupo: "Carga", se: eMotor },
    { k: "ipIn", rotulo: "Corrente de partida Ip/In", tipo: "num", padrao: "7", grupo: "Carga", se: eMotor, ajuda: "da placa do motor; com soft-starter ou inversor use o valor do equipamento" },
    { k: "fd", rotulo: "Fator de demanda", tipo: "num", padrao: "1", grupo: "Carga" }];
  var INSTAL = [
    { k: "sistema", rotulo: "Sistema", tipo: "sel", opcoes: SISTEMAS, padrao: "3FN", grupo: "Circuito" },
    { k: "V", rotulo: "Tensão", un: "V", tipo: "num", padrao: "220", grupo: "Circuito", ajuda: "trifásico e bifásico: tensão de linha; monofásico: fase-neutro" },
    { k: "ref", rotulo: "Método de instalação", tipo: "sel", opcoes: metodos, padrao: "B1", grupo: "Circuito" },
    { k: "temp", rotulo: "Temperatura ambiente (enterrado: do solo)", un: "°C", tipo: "num", padrao: "30", grupo: "Circuito" },
    { k: "harm", rotulo: "Terceira harmônica na corrente", tipo: "sel", opcoes: HARMS, padrao: "nao", grupo: "Circuito", se: function (v) { return v.sistema === "3FN"; }, ajuda: "LED, informática e inversores aumentam" },
    { k: "nAgrup", rotulo: "Circuitos no mesmo eletroduto/bandeja", tipo: "num", padrao: "1", grupo: "Circuito" },
    { k: "L", rotulo: "Comprimento", un: "m", tipo: "num", padrao: "20", grupo: "Circuito" },
    { k: "quedaMax", rotulo: "Queda máxima neste trecho", un: "%", tipo: "num", padrao: "4", grupo: "Queda de tensão" },
    { k: "quedaMontante", rotulo: "Queda já existente a montante", un: "%", tipo: "num", padrao: "0", grupo: "Queda de tensão" },
    { k: "origem", rotulo: "Alimentação da instalação", tipo: "sel", opcoes: ORIGENS, padrao: "propria", grupo: "Queda de tensão" },
    { k: "iccOrig", rotulo: "Curto-circuito na origem do circuito", un: "kA", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" },
    { k: "icn", rotulo: "Capacidade de interrupção do disjuntor", un: "kA", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" },
    { k: "curva", rotulo: "Curva do disjuntor", tipo: "sel", opcoes: CURVAS, padrao: "C", grupo: "Curto-circuito e proteção" },
    { k: "i2t", rotulo: "Energia passante do disjuntor no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção", ajuda: "I²t do catálogo" },
    { k: "tTermico", rotulo: "Tempo de atuação (só fusível ou retardo)", un: "s", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção", ajuda: "a partir de 0,1 s; vazio para disparo instantâneo" },
    { k: "secao", rotulo: "Forçar seção (vazio = o programa escolhe)", un: "mm²", tipo: "num", padrao: "", grupo: "Curto-circuito e proteção" }];

  function memorialBase(titulo, r, figuras, secoes, quant) {
    return { titulo: titulo, secoes: secoes || [], figuras: figuras, tituloQuantidades: "Resumo", quantitativos: quant, fontes: FONTES };
  }
  function figurasCircuito(r) { return [{ titulo: "Diagrama unifilar", svg: D().unifilar(r) }, { titulo: "Curva tempo × corrente", svg: D().curva(r) }]; }

  var CIRCUITO = {
    id: "ele-alim", chave: CHAVE, titulo: "Circuito ou alimentador (baixa tensão)", dados: INSTAL, cargas: CARGA,
    entrada: function (v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; },
    calcular: function (e) { return assinar(E().calcular(e), e); },
    resumo: function (r) { return destaques([["Cabos", r.condutores], ["Disjuntor", r.In + " A"], ["Corrente de projeto", f2(r.Ib) + " A"], ["Queda no trecho", f2(r.dv) + " %"]]); },
    opcoes3d: [], legenda3d: function () { return LEGENDA; },
    cena: function (r) { return D().cena(r); }, figuras: figurasCircuito,
    docsTexto: "Memorial com premissas, verificações (norma e item), unifilar e curva do disjuntor com o cabo.",
    memorial: function (r) { return memorialBase("Circuito " + r.condutores, r, figurasCircuito(r), [], [["Cabos", r.condutores], ["Disjuntor", r.In + " A curva " + r.e.curva], ["Capacidade corrigida", f2(r.izc) + " A"], ["Queda acumulada", f2(r.dvTotal) + " %"]]); }
  };

  /* ------------------------------------------------------------------ QUADRO */
  function lerLista(s) { try { var L = JSON.parse(s || "[]"); return Object.prototype.toString.call(L) === "[object Array]" ? L : []; } catch (e) { return []; } }
  var LISTA_ATUAL = [];
  var CAMPOS_ITEM = ["uso", "pot", "potUn", "fp", "rend", "ipIn", "fd", "sistema", "L", "ref", "temp", "nAgrup", "curva", "icn"];
  function cItem(k, rotulo, tipo, padrao, extra) { var c = { k: k, rotulo: rotulo, tipo: tipo, padrao: padrao, grupo: "Circuito a acrescentar" }; for (var x in extra || {}) c[x] = extra[x]; return c; }
  var ITENS = [
    { k: "remover", rotulo: "Circuitos na lista", tipo: "sel", padrao: "", grupo: "Lista do quadro", se: function (v) { LISTA_ATUAL = lerLista(v.lista); return true; },
      opcoes: function () { return LISTA_ATUAL.length ? LISTA_ATUAL.map(function (x, i) { return [String(i), (i + 1) + ". " + x.nome + " — " + x.pot + " " + x.potUn + " " + x.sistema + ", " + x.L + " m"]; }) : [["", "nenhum circuito ainda"]]; } },
    { k: "lista", rotulo: "lista", tipo: "txt", padrao: "", se: function () { return false; } },
    cItem("nome", "Nome", "txt", ""), cItem("uso", "Uso", "sel", "forca", { opcoes: USOS }), cItem("sistema", "Sistema", "sel", "3FN", { opcoes: SISTEMAS }),
    cItem("pot", "Potência", "num", ""), cItem("potUn", "Unidade", "sel", "kW", { opcoes: UNS }), cItem("fp", "Fator de potência", "num", "0,92"),
    cItem("rend", "Rendimento do motor", "num", "0,9", { se: eMotor }), cItem("ipIn", "Ip/In", "num", "7", { se: eMotor }), cItem("fd", "Fator de demanda", "num", "1"),
    cItem("L", "Comprimento", "num", "20", { un: "m" }), cItem("ref", "Método", "sel", "B1", { opcoes: metodos }), cItem("temp", "Temperatura", "num", "30", { un: "°C" }),
    cItem("nAgrup", "Circuitos agrupados", "num", "1"), cItem("curva", "Curva", "sel", "C", { opcoes: CURVAS }), cItem("icn", "Capacidade de interrupção", "num", "", { un: "kA" })];
  var QUADRO_DADOS = [
    { k: "V", rotulo: "Tensão de linha", un: "V", tipo: "num", padrao: "220", grupo: "Quadro" },
    { k: "origem", rotulo: "Alimentação", tipo: "sel", opcoes: ORIGENS, padrao: "propria", grupo: "Quadro" },
    { k: "iccOrig", rotulo: "Curto-circuito na origem do alimentador", un: "kA", tipo: "num", padrao: "", grupo: "Quadro" },
    { k: "fdGeral", rotulo: "Fator de demanda geral do quadro", tipo: "num", padrao: "1", grupo: "Quadro" },
    { k: "aL", rotulo: "Comprimento do alimentador", un: "m", tipo: "num", padrao: "30", grupo: "Alimentador do quadro" },
    { k: "aref", rotulo: "Método de instalação", tipo: "sel", opcoes: metodos, padrao: "B1", grupo: "Alimentador do quadro" },
    { k: "atemp", rotulo: "Temperatura", un: "°C", tipo: "num", padrao: "30", grupo: "Alimentador do quadro" },
    { k: "aharm", rotulo: "Terceira harmônica na corrente", tipo: "sel", opcoes: HARMS, padrao: "nao", grupo: "Alimentador do quadro", ajuda: "LED, informática e inversores aumentam" },
    { k: "aquedaMax", rotulo: "Queda máxima no alimentador", un: "%", tipo: "num", padrao: "2", grupo: "Alimentador do quadro" },
    { k: "aicn", rotulo: "Capacidade de interrupção do geral", un: "kA", tipo: "num", padrao: "", grupo: "Alimentador do quadro" },
    { k: "ai2t", rotulo: "Energia passante do geral no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Alimentador do quadro", ajuda: "I²t do catálogo" },
    { k: "i2t", rotulo: "Energia passante dos disjuntores dos circuitos", un: "A²s", tipo: "num", padrao: "", grupo: "Quadro", ajuda: "I²t do catálogo" }];

  var QUADRO = {
    id: "ele-quadro-alim", chave: CHAVE, titulo: "Quadro de cargas com alimentadores", dados: QUADRO_DADOS, cargas: ITENS,
    acoesCargas: [
      { rotulo: "Acrescentar à lista", fn: function (v) {
        var it = { nome: String(v.nome || "").trim() }; CAMPOS_ITEM.forEach(function (k) { it[k] = v[k]; });
        var L = lerLista(v.lista); if (!it.nome) it.nome = "Circuito " + (L.length + 1);
        it.V = ""; var ti = {}; Object.keys(it).forEach(function (k) { ti[k] = it[k]; }); ti.V = it.sistema === "FN" ? 127 : 220;
        var t = E().calcular(ti);
        if (!t.ok) return { erro: t.motivo };
        L.push(it); return { valores: { lista: JSON.stringify(L), nome: "", pot: "" }, msg: it.nome + " entrou na lista (" + L.length + " circuitos)." };
      } },
      { rotulo: "Tirar o escolhido", fn: function (v) { var L = lerLista(v.lista), i = Number(v.remover); if (v.remover === "" || !(i >= 0 && i < L.length)) i = 0; if (!L.length) return { erro: "A lista está vazia." }; var x = L.splice(i, 1)[0]; return { valores: { lista: JSON.stringify(L), remover: "" }, msg: x.nome + " saiu da lista." }; } }],
    entrada: function (v) {
      return { V: v.V, origem: v.origem, iccOrig: v.iccOrig, fdGeral: v.fdGeral, i2t: v.i2t, alim: { L: v.aL, ref: v.aref, temp: v.atemp, harm: v.aharm, quedaMax: v.aquedaMax, icn: v.aicn, i2t: v.ai2t },
        itens: lerLista(v.lista).map(function (it) { var o = {}; Object.keys(it).forEach(function (k) { if (k !== "V") o[k] = it[k]; }); return o; }) };
    },
    calcular: function (e) { return assinar(E().quadro(e), e); },
    resumo: function (r) {
      return destaques([["Demanda do alimentador", f2(r.demanda_kVA) + " kVA"], ["Alimentador", r.alimentador.condutores], ["Disjuntor geral", r.alimentador.In + " A"], ["Curto no quadro", r.iccQuadro == null ? "não informado" : f2(r.iccQuadro) + " kA"]]) +
        '<table class="nc-tab"><thead><tr><th>Circuito</th><th>Cabos</th><th>Disj.</th><th>ΔV total</th></tr></thead><tbody>' + r.itens.map(function (x) { return x.r.ok ? "<tr><td>" + esc(x.nome) + " <small>" + esc(x.fases) + "</small></td><td>" + esc(x.r.condutores) + "</td><td>" + x.r.In + " A</td><td>" + f2(x.r.dvTotal) + " %</td></tr>" : "<tr><td>" + esc(x.nome) + '</td><td colspan="3">' + esc(x.r.motivo) + "</td></tr>"; }).join("") + "</tbody></table>";
    },
    opcoes3d: [], legenda3d: function () { return LEGENDA; },
    cena: function (r) { return D().cena(r); }, figuras: function (r) { return [{ titulo: "Diagrama unifilar", svg: D().unifilar(r) }]; },
    docsTexto: "Memorial com a tabela de cargas, verificações do alimentador e de cada circuito e o unifilar.",
    memorial: function (r) {
      var tab = '<table class="t"><thead><tr><th>Circuito</th><th>Fases</th><th>Carga (kVA)</th><th>Cabos</th><th>Disjuntor</th><th>ΔV total (%)</th></tr></thead><tbody>' +
        r.itens.map(function (x) { return "<tr><td>" + esc(x.nome) + "</td><td>" + esc(x.fases) + "</td><td>" + (x.r.ok ? f2(x.r.S_kVA) : "-") + "</td><td>" + esc(x.r.ok ? x.r.condutores : x.r.motivo) + "</td><td>" + (x.r.ok ? x.r.In + " A " + x.r.e.curva : "-") + "</td><td>" + (x.r.ok ? f2(x.r.dvTotal) : "-") + "</td></tr>"; }).join("") + "</tbody></table>";
      return memorialBase("Quadro de cargas com alimentadores", r, [{ titulo: "Diagrama unifilar", svg: D().unifilar(r) }], [{ titulo: "Quadro de cargas", html: tab }], [["Demanda", f2(r.demanda_kVA) + " kVA"], ["Alimentador", r.alimentador.condutores + " — " + r.alimentador.In + " A"]]);
    }
  };

  /* ------------------------------------------------------------------ CURTO NO MODELO */
  function estado() { var B = global.BIM, Ed = global.BimEdit; if (!B || !B.editarOps || !Ed) return null; try { return Ed.aplicar(B.editarOps()); } catch (e) { return null; } }
  function analiseModelo() {
    var st = estado(), EC = global.EleCircuitos, B = global.BIM; if (!EC) return { ok: false, motivo: "Motor de circuitos não carregado." };
    if (!st) return { ok: false, motivo: "Abra o projeto no 3D do BIM." };
    var av = B && B.familiaAvaliar ? function (f, t, i) { return B.familiaAvaliar(f, t, i); } : null;
    var obra = ""; try { obra = String((global.Gestao && global.Gestao._bimSel) || ""); } catch (e) { obra = ""; }
    try { return EC.analisar({ estado: st, avaliarFam: av, criterios: EC.criteriosGravados ? EC.criteriosGravados(obra) : {} }); }
    catch (e2) { return { ok: false, motivo: "Não consegui analisar os circuitos do modelo: " + (e2 && e2.message || e2) }; }
  }
  var CURTO = {
    id: "ele-curto", chave: CHAVE, titulo: "Curto-circuito do quadro do modelo", abas: ["dados", "resultados", "simulacao", "docs"],
    dados: [
      { k: "iccEntrada", rotulo: "Curto-circuito no ponto de entrega", un: "kA", tipo: "num", padrao: "", grupo: "Rede", ajuda: "a concessionária informa" },
      { k: "icnGeral", rotulo: "Capacidade de interrupção do disjuntor geral", un: "kA", tipo: "num", padrao: "", grupo: "Disjuntores" },
      { k: "icn", rotulo: "Capacidade de interrupção dos circuitos", un: "kA", tipo: "num", padrao: "3", grupo: "Disjuntores" },
      { k: "curva", rotulo: "Curva dos disjuntores dos circuitos", tipo: "sel", opcoes: CURVAS, padrao: "C", grupo: "Disjuntores" },
      { k: "i2tGeral", rotulo: "Energia passante do geral no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "I²t do catálogo" },
      { k: "i2t", rotulo: "Energia passante dos circuitos no curto", un: "A²s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "I²t do catálogo" },
      { k: "tTermico", rotulo: "Tempo de atuação (só fusível ou retardo)", un: "s", tipo: "num", padrao: "", grupo: "Disjuntores", ajuda: "a partir de 0,1 s; vazio para disparo instantâneo" }], cargas: [],
    entrada: function (v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; },
    calcular: function (e) { var o = { analise: analiseModelo() }; Object.keys(e).forEach(function (k) { o[k] = e[k]; }); return assinar(E().conferirModelo(o), e); },
    resumo: function (r) { return destaques([["Curto no quadro", f2(r.iccQuadro) + " kA"], ["Circuitos conferidos", String(r.linhas.length)], ["Sem disparo magnético no fim", String(r.linhas.filter(function (l) { return !l.ok; }).length)]]); },
    opcoes3d: [], legenda3d: function () { return LEGENDA; },
    cena: function (r) {
      return D().cena({ itens: r.linhas.map(function (l) { return { nome: l.id + " " + l.nome, r: { ok: true, e: { sistema: "FN" }, secao: l.secao, nCabos: 1, cor: l.ok ? "#1f9d55" : "#e67e22" } }; }), alimentador: { secao: 16, cor: "#34495e" } });
    },
    memorial: function (r) {
      var tab = '<table class="t"><thead><tr><th>Circuito</th><th>Seção</th><th>Disjuntor</th><th>Comprimento (m)</th><th>Icc mín. no fim (A)</th></tr></thead><tbody>' + r.linhas.map(function (l) { return "<tr><td>" + esc(l.id + " " + l.nome) + "</td><td>" + l.secao + " mm²</td><td>" + l.In + " A " + r.curva + "</td><td>" + f2(l.L) + "</td><td>" + Math.round(l.iccMin * 1000) + "</td></tr>"; }).join("") + "</tbody></table>";
      return memorialBase("Curto-circuito dos circuitos", r, [], [{ titulo: "Circuitos", html: tab }], [["Curto no quadro", f2(r.iccQuadro) + " kA"]]);
    }
  };

  /* ------------------------------------------------------------------ FATOR DE POTÊNCIA */
  var FP = {
    id: "ele-capacitor", chave: CHAVE, titulo: "Correção do fator de potência", abas: ["dados", "resultados", "detalhe", "docs"],
    dados: [
      { k: "P", rotulo: "Potência ativa", un: "kW", tipo: "num", padrao: "", grupo: "Instalação" },
      { k: "fp1", rotulo: "Fator de potência atual", tipo: "num", padrao: "", grupo: "Instalação", ajuda: "da conta de energia ou medição" },
      { k: "fpAlvo", rotulo: "Fator de potência desejado", tipo: "num", padrao: "0,95", grupo: "Instalação" },
      { k: "V", rotulo: "Tensão de linha", un: "V", tipo: "num", padrao: "380", grupo: "Instalação" },
      { k: "trafo", rotulo: "Transformador", un: "kVA", tipo: "num", padrao: "", grupo: "Ressonância" },
      { k: "z", rotulo: "Impedância do transformador", un: "%", tipo: "num", padrao: "", grupo: "Ressonância" }], cargas: [],
    entrada: function (v) { var e = {}; Object.keys(v).forEach(function (k) { e[k] = v[k]; }); return e; },
    calcular: function (e) { return assinar(E().capacitor(e), e); },
    resumo: function (r) { return destaques([["Banco", r.banco + " kvar"], ["fp obtido", f2(r.fpFinal)], ["Corrente do banco", f2(r.Ic) + " A"], ["Ordem de ressonância", r.ressonancia == null ? "-" : f2(r.ressonancia)]]); },
    figuras: function (r) { return [{ titulo: "Triângulo de potências", svg: D().triangulo(r) }]; },
    memorial: function (r) { return memorialBase("Correção do fator de potência", r, [{ titulo: "Triângulo de potências", svg: D().triangulo(r) }], [], [["Banco", r.banco + " kvar"], ["Disjuntor", r.In ? r.In + " A" : "-"]]); }
  };

  function abrir(f) {
    if (!liberada()) { status(TRANCADA); return null; }
    return global.NativCalcUI ? global.NativCalcUI.abrir(f) : null;
  }
  function registrar(reg) {
    var R = global.BimRibbon; if (!R || !reg || !global.EleAlim) return false;
    R.acrescentar("instalacoes", "Instalações", "Força e média tensão", [
      { id: "ele-alim", rotulo: "Circuito e\nalimentador", icone: "calculadora", grande: true, dica: "Dimensiona um circuito ou alimentador de baixa tensão (comércio, indústria, motor): seção, disjuntor, queda de tensão, curto-circuito, cabos em paralelo, unifilar, curva e memorial." },
      { id: "ele-quadro-alim", rotulo: "Quadro de\ncargas", icone: "quadro-eletrico", grande: true, dica: "Quadro com vários alimentadores: divide as fases, dimensiona cada circuito e o alimentador, soma a queda de tensão e leva o curto-circuito até o quadro, com unifilar, 3D e memorial." },
      { id: "ele-curto", rotulo: "Curto-circuito\ndo quadro", icone: "raio", grande: true, dica: "Confere os circuitos já dimensionados no modelo: capacidade de interrupção dos disjuntores, seção para o curto e disparo magnético no fim de cada circuito." },
      { id: "ele-capacitor", rotulo: "Fator de\npotência", icone: "calculadora", grande: true, dica: "Banco de capacitores: potência reativa, banco comercial, proteção e ressonância com o transformador." }]);
    reg["ele-alim"] = function () { abrir(CIRCUITO); return true; };
    reg["ele-quadro-alim"] = function () { abrir(QUADRO); return true; };
    reg["ele-curto"] = function () { abrir(CURTO); return true; };
    reg["ele-capacitor"] = function () { abrir(FP); return true; };
    return true;
  }

  var EleAlimUI = { registrar: registrar, abrir: abrir, CIRCUITO: CIRCUITO, QUADRO: QUADRO, CURTO: CURTO, FP: FP, liberada: liberada };
  global.EleAlimUI = EleAlimUI;
  if (typeof module !== "undefined" && module.exports) module.exports = EleAlimUI;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
