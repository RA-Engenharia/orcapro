/* =====================================================================
 * manutencao.js — A AGENDA DE MANUTENÇÃO DO EQUIPAMENTO (motor puro).
 *
 * "Limpar o filtro a cada 3 meses": quando é a próxima, o que está atrasado,
 * quem fez e o que achou. Sem DOM, sem Store. Especificação:
 * ESPEC-GEMEO-DA-OBRA.md, §7.1. A tela é o js/manutencaoui.js.
 *
 * Um registro por tarefa, plano, na entidade `bim_manutencoes`:
 *   tipo "plano" — o que fazer, a cada quanto, desde quando, quem, FONTE;
 *   tipo "feita" — quando foi feito, por quem, o que achou.
 *
 * ⚠ A PRÓXIMA DATA NÃO É GRAVADA. Sai da última feita; sem nenhuma, do início
 *   do plano. Gravada, ficaria velha na primeira correção.
 * ⚠ PLANO SEM FONTE NÃO GERA DATA. O sistema não sabe de quanto em quanto
 *   tempo se limpa um filtro: quem sabe é o manual, e a pessoa diz qual.
 * ⚠ O id da "feita" é estável por plano e data: tocar duas vezes em "Feito",
 *   ou marcar em dois aparelhos sem sinal, não cria dois registros.
 * ⚠ "Feita" não se apaga: anula-se, com motivo. É prova de que foi feito.
 * ===================================================================== */
(function (global) {
  "use strict";

  var UNIDADES = [["meses", "meses"], ["dias", "dias"]];
  var ESTADOS = {
    atrasada: { rotulo: "Atrasada", tom: "erro" }, proxima: { rotulo: "Próxima", tom: "alerta" },
    emdia: { rotulo: "Em dia", tom: "ok" }, pendente: { rotulo: "Pendente", tom: "neutro" }
  };
  var ORDEM = { atrasada: 0, proxima: 1, pendente: 2, emdia: 3 };
  var AVISO_MAX = 30, MAX = { meses: 600, dias: 3650 };

  function A() { return global.Ativos || (typeof require === "function" ? require("./ativos.js") : null); }
  function str(v, max) { var s = v == null ? "" : String(v).trim(); return max ? s.slice(0, max) : s; }
  function copia(o) { var r = {}, k; for (k in o || {}) if (Object.prototype.hasOwnProperty.call(o, k)) r[k] = o[k]; return r; }
  function inteiro(v) { var s = str(v); return /^\d{1,6}$/.test(s) ? parseInt(s, 10) : NaN; }
  function fonteOk(f) { return A().FONTES.some(function (x) { return x[0] && x[0] === f; }); }
  function ids(l) { return (Array.isArray(l) ? l : []).map(function (x) { return str(x, 80); }).filter(function (x, i, t) { return x && t.indexOf(x) === i; }); }

  /* ------------------------------------------------------------ registro
   * Campo desconhecido é PRESERVADO, como na ficha: outro aparelho pode estar
   * numa versão mais nova. */
  function normalizar(r) {
    var o = copia(r), n = inteiro(o.aCada);
    ["ativoId", "obraId"].forEach(function (k) { o[k] = str(o[k], 80); });
    o.obraNome = str(o.obraNome, 160); o.titulo = str(o.titulo, 160);
    o.hist = Array.isArray(o.hist) ? o.hist : [];
    if (o.tipo === "feita") {
      o.planoId = str(o.planoId, 80); o.data = A().dataOk(o.data) ? o.data : ""; o.prevista = A().dataOk(o.prevista) ? o.prevista : "";
      o.quem = str(o.quem, 160); o.achado = str(o.achado, 1000); o.docIds = ids(o.docIds);
      o.situacao = o.situacao === "anulada" ? "anulada" : "valida"; o.motivo = o.situacao === "anulada" ? str(o.motivo, 300) : "";
      return o;
    }
    o.tipo = "plano";
    o.unidade = o.unidade === "dias" ? "dias" : "meses";
    o.aCada = n >= 1 && n <= MAX[o.unidade] ? n : 0;
    o.inicio = A().dataOk(o.inicio) ? o.inicio : "";
    o.instrucao = str(o.instrucao, 1000); o.responsavel = str(o.responsavel, 160);
    o.fonte = fonteOk(o.fonte) ? o.fonte : ""; o.ref = str(o.ref, 200);
    o.situacao = o.situacao === "encerrado" ? "encerrado" : "ativo";
    return o;
  }
  function idFeita(planoId, data) { return "bmf_" + str(planoId, 60) + "_" + str(data).replace(/-/g, ""); }

  /* recebe o DIGITADO, antes de normalizar (que apagaria a data impossível junto com o erro) */
  function validarPlano(r) {
    r = r || {};
    var e = [], n = inteiro(r.aCada), un = r.unidade === "dias" ? "dias" : "meses";
    function erro(c, m) { e.push({ campo: c, msg: m }); }
    if (!str(r.titulo)) erro("titulo", "Diga o que fazer. Ex.: limpar o filtro.");
    if (!(n >= 1 && n <= MAX[un])) erro("aCada", "Diga de quanto em quanto tempo, em número inteiro (até " + MAX[un] + " " + un + ").");
    if (str(r.inicio) && !A().dataOk(str(r.inicio))) erro("inicio", "Esta data não existe. Confira o dia e o mês.");
    return { ok: !e.length, erros: e };
  }
  function validarFeita(r, hoje) {
    r = r || {};
    var e = [];
    if (!A().dataOk(str(r.data))) e.push({ campo: "data", msg: "Informe o dia em que foi feito." });
    else if (A().diasEntre(hoje, r.data) > 0) e.push({ campo: "data", msg: "Esta data ainda não chegou. Registre só o que já foi feito." });
    if (!str(r.quem)) e.push({ campo: "quem", msg: "Diga quem fez." });
    return { ok: !e.length, erros: e };
  }

  /* ------------------------------------------------------------ datas */
  function somarDias(d, n) {
    var p = String(d).split("-"), t = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n));
    return t.toISOString().slice(0, 10);
  }
  function somar(d, plano) { return plano.unidade === "dias" ? somarDias(d, plano.aCada) : A().somarMeses(d, plano.aCada); }
  /* com 30 dias fixos, a limpeza quinzenal viveria "próxima" e o aviso viraria ruído: um quarto do intervalo, até 30 dias */
  function antecedencia(plano) {
    var dias = plano.unidade === "dias" ? plano.aCada : plano.aCada * 30;
    return Math.max(1, Math.min(AVISO_MAX, Math.floor(dias / 4)));
  }
  function valida(f) { return !!f && f.tipo === "feita" && f.situacao !== "anulada" && A().dataOk(f.data); }
  function ultima(plano, feitas) {
    var u = null;
    (feitas || []).forEach(function (f) { if (valida(f) && f.planoId === plano.id && (!u || f.data > u.data)) u = f; });
    return u;
  }
  function proxima(plano, feitas, hoje) {
    var p = normalizar(plano), h = A().dataOk(hoje) ? hoje : A().hojeLocal(), u = ultima(p, feitas), base = u ? u.data : p.inicio, falta = [];
    if (!p.aCada) falta.push("de quanto em quanto tempo");
    if (!base) falta.push("a data de início");
    if (!p.fonte) falta.push("quem definiu o prazo");
    if (falta.length) return { estado: "pendente", data: "", dias: null, ultima: u, motivo: "Falta " + (falta.length < 2 ? falta[0] : falta.slice(0, -1).join(", ") + " e " + falta[falta.length - 1]) + "." };
    var d = somar(base, p), n = A().diasEntre(h, d);
    return { estado: n < 0 ? "atrasada" : n <= antecedencia(p) ? "proxima" : "emdia", data: d, dias: n, ultima: u, motivo: "" };
  }
  function plural(n) { return n + (n === 1 ? " dia" : " dias"); }
  function texto(x) {
    if (x.estado === "pendente") return x.motivo;
    var d = A().dataBR(x.data);
    return x.estado === "atrasada" ? "Era para " + d + " (" + plural(-x.dias) + " de atraso)" : x.dias === 0 ? "É para hoje" : "Próxima em " + d + (x.estado === "proxima" ? " (" + (x.dias === 1 ? "amanhã" : "em " + plural(x.dias)) + ")" : "");
  }
  function cada(p) {
    var n = +p.aCada || 0; if (!n) return "Sem intervalo";
    return p.unidade === "dias" ? (n === 1 ? "Todo dia" : "A cada " + n + " dias") : n === 1 ? "Todo mês" : n === 12 ? "Uma vez por ano" : "A cada " + n + " meses";
  }

  /* ------------------------------------------------------------ a agenda
   * Só plano ativo de equipamento EM USO. Quem chama passa as fichas que a
   * pessoa pode ver: plano sem ficha na lista não aparece. */
  function agenda(regs, fichas, hoje) {
    var porId = {}, porPlano = {}, out = [];
    (fichas || []).forEach(function (f) { if (A().ehAtiva(f)) porId[f.id] = f; });
    (regs || []).forEach(function (r) { if (valida(r)) (porPlano[r.planoId] = porPlano[r.planoId] || []).push(r); });
    (regs || []).forEach(function (r) {
      if (!r || r.tipo !== "plano" || r.situacao === "encerrado" || !Object.prototype.hasOwnProperty.call(porId, r.ativoId)) return;
      out.push({ plano: r, ficha: porId[r.ativoId], x: proxima(r, porPlano[r.id], hoje) });
    });
    return out.sort(function (a, b) {
      return ORDEM[a.x.estado] - ORDEM[b.x.estado] || (a.x.data < b.x.data ? -1 : a.x.data > b.x.data ? 1 : 0) || String(a.ficha.nome).localeCompare(String(b.ficha.nome), "pt-BR", { numeric: true });
    });
  }
  function contar(linhas) { var n = { atrasada: 0, proxima: 0, emdia: 0, pendente: 0 }; (linhas || []).forEach(function (l) { n[l.x.estado]++; }); return n; }

  /* a pior situação de cada equipamento; quem não tem plano não aparece. A agenda já vem em ordem de urgência */
  function porFicha(linhas) { var o = {}; (linhas || []).forEach(function (l) { if (!Object.prototype.hasOwnProperty.call(o, l.ficha.id)) o[l.ficha.id] = l; }); return o; }

  /* excluída a obra, o registro fica (como a ficha, decisão D1) e continua dizendo de onde veio */
  function soltarObra(r, obra) { var o = copia(r); if (obra && str(obra.nome)) o.obraNome = str(obra.nome, 160); o.obraId = ""; return o; }

  var Manutencao = { UNIDADES: UNIDADES, ESTADOS: ESTADOS, normalizar: normalizar, idFeita: idFeita, validarPlano: validarPlano, validarFeita: validarFeita,
    antecedencia: antecedencia, valida: valida, ultima: ultima, proxima: proxima, texto: texto, cada: cada, agenda: agenda, contar: contar, porFicha: porFicha, soltarObra: soltarObra };
  if (typeof module !== "undefined" && module.exports) module.exports = Manutencao;
  global.Manutencao = Manutencao;
})(typeof window !== "undefined" ? window : this);
