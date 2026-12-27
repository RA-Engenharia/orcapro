/* =====================================================================
 * manutencaoui.js — TELA da agenda de manutenção do equipamento.
 *
 * O motor é o js/manutencao.js. Três lugares, um registro só: a aba
 * "Manutenção" de Equipamentos, a seção dentro da ficha e o painel do 3D.
 * Mora atrás da mesma prévia da ficha (`?previa=ativos`).
 *
 * ⚠ Quem pode ver o equipamento vê a manutenção dele: a lista parte das
 *   fichas que a pessoa enxerga, nunca dos registros soltos.
 * ⚠ TODA GRAVAÇÃO PASSA POR `barrado` (licença, módulo e obra).
 * ⚠ O sistema não sugere intervalo. Quem cadastra diz de onde ele veio.
 * ===================================================================== */
(function (global) {
  "use strict";
  if (typeof global.Gestao === "undefined" || !global.Gestao._atv) return;

  var G = global.Gestao;
  var K = G.ui;
  /* ⚠ uma constante por linha terminada em ";" (test-v12-escopo) */
  var ENT = "bim_manutencoes";

  function M() { return global.Manutencao; }
  function At() { return global.Ativos; }
  function A() { return G._atv; }
  function eid() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
  function esc(s) { return Util.esc(s == null ? "" : String(s)); }
  function el(id) { return document.getElementById(id); }
  function val(id) { var e = el(id); return e ? String(e.value).trim() : ""; }
  function rerender() { if (typeof App !== "undefined" && App.render && App.view !== "bim") App.render(); }
  function todos() { try { return Store.listar(eid(), ENT) || []; } catch (e) { return []; } }
  function achar(id) { try { return Store.obter(eid(), ENT, id) || null; } catch (e) { return null; } }
  function doAtivo(id) { return K.lista(ENT).filter(function (r) { return r.ativoId === id; }); }
  function feitasDo(planoId, l) { return (l || todos()).filter(function (r) { return r.tipo === "feita" && r.planoId === planoId; }).sort(function (a, b) { return a.data < b.data ? 1 : -1; }); }
  function pilula(x) { var e = M().ESTADOS[x.estado]; return global.Modulo.pilula(e.rotulo, e.tom); }
  function semAcento(s) { s = String(s == null ? "" : s).toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }
  function erros(l, titulo) {
    var cx = el("man-erros"); if (!cx) return;
    Array.prototype.forEach.call(document.querySelectorAll("#modal-bg [aria-invalid]"), function (e) { e.removeAttribute("aria-invalid"); });
    cx.innerHTML = l.length ? global.Modulo.aviso({ tom: "erro", titulo: titulo, textoHtml: "<span>" + l.map(function (e) { return esc(e.msg); }).join("<br>") + "</span>" }) : "";
    l.forEach(function (e) { var c = el("man-" + e.campo); if (c) c.setAttribute("aria-invalid", "true"); });
    var p = l.length && el("man-" + l[0].campo); if (p) p.focus();
  }
  var CHEIO = "O navegador recusou a gravação (armazenamento cheio ou bloqueado). O que você preencheu continua aqui: libere espaço e salve de novo.";
  function numeroRuim(id) { var e = el(id); return !!(e && e.validity && e.validity.badInput); }
  function cancelar(volta) {
    return { texto: volta ? "Voltar" : "Cancelar", classe: "ghost", onClick: function () {
      if (UI.temTrabalhoNaoSalvo() && !global.confirm("Descartar o que foi preenchido?")) return;
      UI.fecharModal(); if (volta) volta(); } };
  }
  function pronto(msg, opc) { UI.fecharModal(); UI.toast(msg, "ok"); rerender(); if (opc.aoSalvar) opc.aoSalvar(); if (opc.voltar) opc.voltar(); }
  /* a data e o nome da obra andam com o equipamento */
  function daFicha(f) { return { ativoId: f.id, obraId: f.obraId || "", obraNome: f.obraNome || "" }; }
  function mesclar(a, b) { var o = {}, k; for (k in a) if (Object.prototype.hasOwnProperty.call(a, k)) o[k] = a[k]; for (k in b) if (Object.prototype.hasOwnProperty.call(b, k)) o[k] = b[k]; return o; }

  /* ------------------------------------------------------------ a aba em Equipamentos */
  function linhasDe(fichas) { return M().agenda(K.lista(ENT), fichas); }
  G._manAbas = function (t, fichas) {
    var n = M().contar(linhasDe(fichas)).atrasada;
    return global.Modulo.abas([{ rotulo: "Garantias", ativa: t.aba !== "man", attrs: 'data-gacao="man-aba" data-id=""' },
      { rotulo: "Manutenção" + (n ? " (" + n + " atrasada" + (n === 1 ? "" : "s") + ")" : ""), ativa: t.aba === "man", attrs: 'data-gacao="man-aba" data-id="man"' }]);
  };
  G._manTela = function (t, fichas) {
    var Mo = global.Modulo, m = M(), todas = linhasDe(fichas), n = m.contar(todas), resp = {};
    var btNovo = '<button type="button" class="btn primary" data-gacao="man-novo">+ Novo plano</button>';
    if (!todas.length) return Mo.vazio({ icone: "calendario", titulo: "Nenhum plano de manutenção", texto: "Limpar o filtro do ar-condicionado, trocar o ânodo do boiler, lavar a caixa d'água: diga o que fazer, de quanto em quanto tempo e de onde vem esse prazo.", acaoHtml: btNovo });
    todas.forEach(function (l) { if (l.plano.responsavel) resp[l.plano.responsavel] = 1; });
    var q = semAcento(t.manBusca).trim(), l = todas.filter(function (x) {
      return (!t.manEstado || x.x.estado === t.manEstado) && (!t.manResp || x.plano.responsavel === t.manResp) &&
        (!q || semAcento([x.ficha.nome, x.plano.titulo, x.plano.responsavel, x.ficha.pavimento, x.ficha.ambiente, x.ficha.marca].join(" ")).indexOf(q) >= 0); });
    function ops(o, a) { return o.map(function (x) { return '<option value="' + esc(x[0]) + '"' + (x[0] === (a || "") ? " selected" : "") + ">" + esc(x[1]) + "</option>"; }).join(""); }
    var h = Mo.filtros([
      '<div class="field"><label for="man-busca">Buscar</label><input id="man-busca" type="search" placeholder="Equipamento, serviço, local" value="' + esc(t.manBusca || "") + '"></div>',
      '<div class="field"><label for="man-f-estado">Situação</label><select id="man-f-estado" data-gacao="man-estado">' + ops([["", "Todas"], ["atrasada", "Atrasadas"], ["proxima", "Próximas"], ["pendente", "Pendentes"], ["emdia", "Em dia"]], t.manEstado) + "</select></div>",
      Object.keys(resp).length ? '<div class="field"><label for="man-f-resp">Responsável</label><select id="man-f-resp" data-gacao="man-resp">' + ops([["", "Todos"]].concat(Object.keys(resp).sort().map(function (r) { return [r, r]; })), t.manResp) + "</select></div>" : ""
    ], { direitaHtml: btNovo });
    h += Mo.kpis([{ rotulo: "Atrasadas", valor: n.atrasada, tom: n.atrasada ? "neg" : "" }, { rotulo: "Próximas", valor: n.proxima, tom: n.proxima ? "alerta" : "" },
      { rotulo: "Em dia", valor: n.emdia, tom: n.emdia ? "pos" : "" }, { rotulo: "Pendentes", valor: n.pendente, sub: "falta prazo, início ou fonte" }]);
    if (!l.length) return h + Mo.vazio({ titulo: "Nenhuma manutenção com estes filtros", acaoHtml: '<button type="button" class="btn" data-gacao="man-limpar">Limpar filtros</button>' });
    var TETO = 300, corte = !t.manTudo && l.length > TETO;
    return h + Mo.secao({ titulo: "Agenda", corpoHtml: '<table class="tbl atv-tab man-tab"><thead><tr><th>O que fazer</th><th>Equipamento</th><th>Próxima</th><th>Última feita</th><th>Responsável</th><th><span class="atv-sr">Ações</span></th></tr></thead><tbody>' +
      (corte ? l.slice(0, TETO) : l).map(function (x) { return linha(x, !t.obraId); }).join("") + "</tbody></table>" +
      (corte ? '<p style="text-align:center"><button type="button" class="btn" data-gacao="man-tudo">Ver todas as ' + l.length + "</button></p>" : "") });
  };
  function nomeObra(f) { var o = null; try { o = f.obraId && Store.obter(eid(), "obras", f.obraId); } catch (e) {} return (o && o.nome) || f.obraNome || "Sem obra"; }
  function linha(l, comObra) {
    var p = l.plano, f = l.ficha, x = l.x, m = M(), onde = [f.pavimento, f.ambiente].filter(Boolean).join(", ");
    return '<tr data-man="' + esc(p.id) + '"><td data-r="O que fazer"><b>' + esc(p.titulo) + '</b><div class="muted">' + esc(m.cada(p)) + "</div></td>" +
      '<td data-r="Equipamento"><span>' + esc(f.nome) + (onde || comObra ? '<span class="muted man-sub">' + esc([onde, comObra ? nomeObra(f) : ""].filter(Boolean).join(" · ")) + "</span>" : "") + "</span></td>" +
      '<td data-r="Próxima">' + pilula(x) + '<div class="muted">' + esc(m.texto(x)) + "</div></td>" +
      '<td data-r="Última feita"><span>' + (x.ultima ? At().dataBR(x.ultima.data) + '<span class="muted man-sub">' + esc(x.ultima.quem) + "</span>" : "Nenhuma") + '</span></td><td data-r="Responsável">' + (esc(p.responsavel) || "—") + "</td>" +
      '<td class="atv-ac"><div class="man-ac"><button type="button" class="btn sm primary" data-gacao="man-feito" data-id="' + esc(p.id) + '" aria-label="Marcar como feito: ' + esc(p.titulo + ", " + f.nome) + '">Feito</button>' +
      '<button type="button" class="btn sm" data-gacao="man-ver" data-id="' + esc(f.id) + '" aria-label="Abrir a ficha de ' + esc(f.nome) + '">Abrir ficha</button></div></td></tr>';
  }
  G.abrirManutencao = function (obraId, filtro) {
    G.abrirAtivos(obraId);
    if (!G._atvTela) return;
    G._atvTela.aba = "man"; G._atvTela.manEstado = (filtro && filtro.estado) || ""; rerender();
  };

  /* ------------------------------------------------------------ a seção dentro da ficha
   * `opc.sair(fn)` pergunta antes de trocar de janela com a ficha por salvar;
   * `opc.reabrir()` traz a ficha de volta depois de gravar. */
  G._manFicha = function (cx, ficha, opc) {
    if (!cx) return;
    var m = M(), regs = doAtivo(ficha.id), emUso = At().ehAtiva(ficha), planos = regs.filter(function (r) { return r.tipo === "plano"; }), porId = {};
    planos.forEach(function (p) { porId[p.id] = p; });
    var ag = m.agenda(regs, [ficha]), fim = planos.filter(function (p) { return p.situacao === "encerrado"; });
    var hist = regs.filter(function (r) { return r.tipo === "feita"; }).sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : 0; });
    var h = "";
    if (!emUso) h += '<p class="muted">Equipamento fora de uso: os planos não geram mais data. O que foi feito continua guardado.</p>';
    else if (!ag.length) h += '<p class="muted">Nenhum plano. Cadastre o que o manual ou o contrato manda fazer.</p>';
    if (ag.length) h += '<ul class="man-l">' + ag.map(function (l) {
      return '<li data-p="' + esc(l.plano.id) + '"><div class="man-tx"><b>' + esc(l.plano.titulo) + "</b> " + pilula(l.x) + '<div class="muted">' + esc([m.cada(l.plano), l.plano.responsavel].filter(Boolean).join(" · ")) + "</div><div>" + esc(m.texto(l.x)) + "</div></div>" +
        '<div class="atv-bts"><button type="button" class="btn sm primary" data-m="feito">Feito</button><button type="button" class="btn sm" data-m="plano">Editar</button></div></li>'; }).join("") + "</ul>";
    if (emUso) h += '<div class="atv-bts"><button type="button" class="btn sm" data-m="novo">+ Plano de manutenção</button></div>';
    if (hist.length) h += '<details class="atv-hist"' + (hist.length <= 3 ? " open" : "") + "><summary>O que já foi feito (" + hist.filter(m.valida).length + ')</summary><ul class="man-l">' + hist.map(function (f) {
      var an = f.situacao === "anulada";
      return '<li data-f="' + esc(f.id) + '"' + (an ? ' class="man-an"' : "") + '><div class="man-tx"><b>' + At().dataBR(f.data) + "</b> · " + esc(f.titulo || (porId[f.planoId] || {}).titulo || "Manutenção") + " · " + esc(f.quem) + (an ? " · anulada: " + esc(f.motivo) : "") +
        (f.achado ? '<div class="muted">' + esc(f.achado) + "</div>" : "") + (f.docIds && f.docIds.length ? '<div class="muted">' + f.docIds.length + " documento(s) ligado(s)</div>" : "") + "</div>" +
        (an ? "" : '<div class="atv-bts"><button type="button" class="btn sm ghost" data-m="corrigir">Corrigir</button></div>') + "</li>"; }).join("") + "</ul></details>";
    if (fim.length) h += '<details class="atv-hist"><summary>Planos encerrados (' + fim.length + ')</summary><ul class="man-l">' + fim.map(function (p) {
      return '<li data-p="' + esc(p.id) + '"><div class="man-tx">' + esc(p.titulo) + '<div class="muted">' + esc(m.cada(p)) + '</div></div><div class="atv-bts"><button type="button" class="btn sm ghost" data-m="plano">Abrir</button></div></li>'; }).join("") + "</ul></details>";
    cx.innerHTML = h;
    cx.onclick = function (e) {
      var b = e.target.closest ? e.target.closest("[data-m]") : null; if (!b) return;
      var a = b.getAttribute("data-m"), li = b.closest("li"), pid = li && li.getAttribute("data-p"), fid = li && li.getAttribute("data-f"), o = { voltar: opc.reabrir, aoSalvar: opc.aoSalvar };
      opc.sair(function () {
        if (a === "novo") formPlano(null, ficha, o);
        else if (a === "plano") formPlano(achar(pid), ficha, o);
        else if (a === "feito") formFeita(achar(pid), null, ficha, o);
        else if (a === "corrigir") { var f = achar(fid); formFeita(f && achar(f.planoId), f, ficha, o); }
      });
    };
  };

  /* ------------------------------------------------------------ o plano */
  function formPlano(reg, ficha, opc) {
    opc = opc || {};
    var m = M(), c = A().campos, novo = !reg, r = m.normalizar(reg || { inicio: ficha ? ficha.instaladoEm : "" }), id = novo ? Util.uid("bmp") : r.id;
    var usados = A().fichas().filter(At().ehAtiva), t = G._atvTela || {};
    if (!ficha) {
      if (t.obraId) usados = usados.filter(function (f) { return t.obraId === "_sem" ? !f.obraId : f.obraId === t.obraId; });
      if (!usados.length) { UI.toast("Registre o equipamento primeiro: o plano é de um equipamento em uso.", "erro"); return; }
      usados.sort(function (a, b) { return String(a.nome).localeCompare(String(b.nome), "pt-BR", { numeric: true }); });
    }
    var temFeita = !novo && feitasDo(r.id).length > 0, fim = r.situacao === "encerrado";
    var resp = {}; K.lista(ENT).forEach(function (x) { if (x.responsavel) resp[x.responsavel] = 1; if (x.quem) resp[x.quem] = 1; });
    var corpo = '<div id="man-erros" role="alert"></div>' +
      (ficha ? "<p>Equipamento: <b>" + esc(ficha.nome) + "</b></p>" : c.campo("man-ativoId", "Equipamento *", c.sel("man-ativoId", [["", "— escolha —"]].concat(usados.map(function (f) { return [f.id, [f.nome, f.pavimento, t.obraId ? "" : nomeObra(f)].filter(Boolean).join(" · ")]; })), ""))) +
      c.campo("man-titulo", "O que fazer *", c.inp("man-titulo", r.titulo, "Ex.: Limpar o filtro")) +
      '<div class="row">' + c.campo("man-aCada", "A cada *", c.inp("man-aCada", r.aCada || "", "Ex.: 3", "number")) + c.campo("man-unidade", "Unidade", c.sel("man-unidade", m.UNIDADES, r.unidade)) + c.campo("man-inicio", "Conta a partir de", c.inp("man-inicio", r.inicio, "", "date"), "Só até a primeira vez feita.") + "</div>" +
      c.campo("man-responsavel", "Responsável", c.inp("man-responsavel", r.responsavel, "Empresa ou pessoa").replace("<input", '<input list="man-gente"')) + gente(resp) +
      '<div class="row">' + c.campo("man-fonte", "Quem definiu este prazo", c.sel("man-fonte", At().FONTES, r.fonte)) + c.campo("man-ref", "Onde está escrito", c.inp("man-ref", r.ref, "Ex.: manual, p. 14")) + "</div>" +
      c.campo("man-instrucao", "Como fazer", '<textarea id="man-instrucao" rows="2">' + esc(r.instrucao) + "</textarea>") + '<div id="man-prev" class="atv-gar" role="status"></div>';
    var bts = [cancelar(opc.voltar)];
    if (!novo && !temFeita) bts.push({ texto: "Excluir", classe: "danger", onClick: function () {
      if (barra(ficha)) return;
      if (feitasDo(id).length) return erros([{ campo: "", msg: "Este plano já tem execução registrada em outro aparelho. Encerre em vez de excluir." }], "O plano não foi excluído");
      if (!global.confirm("Excluir este plano? Ele ainda não tem nada feito.")) return;
      if (Store.excluir(eid(), ENT, id) === false) return erros([{ campo: "", msg: CHEIO }], "O plano não foi excluído");
      pronto("Plano excluído.", opc);
    } });
    if (temFeita && !fim) bts.push({ texto: "Encerrar", classe: "", onClick: function () { gravar("encerrado", "encerrado", "Plano encerrado. O que foi feito continua no histórico."); } });
    bts.push(fim ? { texto: "Reativar", classe: "primary", onClick: function () { gravar("ativo", "reativado", "Plano reativado."); } } : { texto: "Salvar plano", classe: "primary", onClick: function () { gravar("ativo", novo ? "criado" : "editado", novo ? "Plano criado." : "Plano salvo."); } });
    UI.modal(novo ? "Novo plano de manutenção" : "Plano de manutenção", corpo, bts);
    var bg = el("modal-bg"); bg.addEventListener("input", previa); bg.addEventListener("change", previa); previa();
    if (novo) el(ficha ? "man-titulo" : "man-ativoId").focus();

    function ler() {
      var o = {}; ["titulo", "aCada", "unidade", "inicio", "responsavel", "fonte", "ref", "instrucao"].forEach(function (k) { o[k] = val("man-" + k); });
      if (numeroRuim("man-inicio")) o.inicio = "data incompleta"; if (numeroRuim("man-aCada")) o.aCada = "inválido";
      return o;
    }
    function previa(e) {
      if (e && e.target && e.target.removeAttribute) e.target.removeAttribute("aria-invalid");
      var cx = el("man-prev"); if (!cx) return;
      var p = mesclar(r, ler()); p.id = id;
      var x = m.proxima(p, feitasDo(id)); cx.innerHTML = pilula(x) + " <span>" + esc(m.texto(x)) + (x.estado === "pendente" ? " O plano pode ser salvo assim, mas não gera data." : "") + "</span>";
    }
    function gravar(situacao, acao, msg) {
      var o = ler(), v = m.validarPlano(o), f = ficha || A().achar(val("man-ativoId"));
      if (!f) v.erros.unshift({ campo: "ativoId", msg: "Escolha o equipamento." });
      if (v.erros.length) return erros(v.erros, "O plano não foi salvo");
      if (barra(f)) return;
      var atual = novo ? {} : achar(id);
      if (!atual) return erros([{ campo: "", msg: "Este plano foi excluído em outro aparelho." }], "O plano não foi salvo");
      var antes = m.normalizar(atual), base = m.normalizar(mesclar(mesclar(atual, o), mesclar(daFicha(f), { id: id, tipo: "plano", situacao: situacao })));
      var R = { titulo: "o que fazer", aCada: "intervalo", unidade: "unidade", inicio: "início", responsavel: "responsável", fonte: "quem definiu", ref: "onde está escrito", instrucao: "como fazer" };
      var mud = Object.keys(R).filter(function (k) { return antes[k] !== base[k]; }).map(function (k) { return R[k]; });
      if (acao === "editado" && !mud.length) { UI.fecharModal(); UI.toast("Nada mudou neste plano.", "ok"); if (opc.voltar) opc.voltar(); return; }
      base = At().evento(base, acao, A().quem(), novo || !mud.length ? "" : "Mudou: " + mud.join(", "), Util.agoraISO());
      if (!Store.salvar(eid(), ENT, base)) return erros([{ campo: "", msg: CHEIO }], "O plano não foi salvo");
      pronto(msg, opc);
    }
  }
  function gente(r) { return '<datalist id="man-gente">' + Object.keys(r).sort().map(function (x) { return '<option value="' + esc(x) + '"></option>'; }).join("") + "</datalist>"; }
  /* relê a ficha: ela pode ter mudado de obra, ou sumido, depois que a janela abriu */
  function barra(f) {
    var a = f && A().achar(f.id);
    if (!a) { UI.toast("Esta ficha foi excluída em outro aparelho.", "erro"); return true; }
    return A().barrado([a.obraId]);
  }

  /* ------------------------------------------------------------ "Feito" */
  function formFeita(plano, reg, ficha, opc) {
    opc = opc || {};
    var m = M(), c = A().campos, hoje = At().hojeLocal();
    if (!plano) { UI.toast("O plano desta manutenção não foi encontrado. Ele pode ter sido excluído em outro aparelho.", "erro"); return; }
    ficha = ficha || A().achar(plano.ativoId);
    if (!ficha) { UI.toast("Ficha não encontrada. Ela pode ter sido excluída em outro aparelho.", "erro"); return; }
    var corrige = !!reg, r = m.normalizar(reg || { tipo: "feita", data: hoje, quem: plano.responsavel || A().quem() }), docs = r.docIds.slice(), x = m.proxima(plano, feitasDo(plano.id));
    var resp = {}; K.lista(ENT).forEach(function (y) { if (y.responsavel) resp[y.responsavel] = 1; if (y.quem) resp[y.quem] = 1; });
    var corpo = '<div id="man-erros" role="alert"></div><p><b>' + esc(plano.titulo) + "</b> · " + esc(ficha.nome) + '<br><span class="muted">' + esc(corrige ? m.cada(plano) : m.texto(x)) + "</span></p>" + (plano.instrucao && !corrige ? '<p class="muted man-pre">' + esc(plano.instrucao) + "</p>" : "") +
      '<div class="row">' + c.campo("man-data", "Feito em *", c.inp("man-data", r.data, "", "date").replace("<input", "<input" + (corrige ? " disabled" : ' max="' + hoje + '"')), corrige ? "Data errada? Anule e registre de novo." : "") +
        c.campo("man-quem", "Quem fez *", c.inp("man-quem", r.quem, "Empresa ou pessoa").replace("<input", '<input list="man-gente"')) + "</div>" + gente(resp) +
      c.campo("man-achado", "O que encontrou", '<textarea id="man-achado" rows="3" placeholder="Ex.: filtro com desgaste, trocar na próxima">' + esc(r.achado) + "</textarea>") + '<div id="man-docs"></div>';
    var bts = [cancelar(opc.voltar)];
    if (corrige) bts.push({ texto: "Anular", classe: "danger", onClick: anular });
    bts.push({ texto: corrige ? "Salvar correção" : "Registrar como feito", classe: "primary", onClick: salvar });
    UI.modal(corrige ? "Corrigir o que foi feito" : "Marcar como feito", corpo, bts);
    pintarDocs();
    el("modal-bg").addEventListener("change", function (e) { if (e.target.id === "man-doc-novo" && e.target.value) { docs.push(e.target.value); pintarDocs(); } });
    el("man-docs").onclick = function (e) { var b = e.target.closest ? e.target.closest("[data-d]") : null; if (!b) return; docs = docs.filter(function (d) { return d !== b.getAttribute("data-d"); }); el("modal-bg")._tocado = true; pintarDocs(); };

    function pintarDocs() {
      var cx = el("man-docs"); if (!cx) return;
      if (typeof Auth !== "undefined" && Auth.podeModulo && !Auth.podeModulo("documentos")) { cx.innerHTML = docs.length ? '<p class="muted">' + docs.length + " documento(s) ligado(s).</p>" : ""; return; }
      var ds = K.lista("obra_docs"), porId = {}; ds.forEach(function (d) { porId[d.id] = d; });
      var livres = ds.filter(function (d) { return ficha.obraId && d.obraId === ficha.obraId && d.situacao !== "cancelado" && docs.indexOf(d.id) < 0; });
      cx.innerHTML = (docs.length ? '<ul class="atv-doc">' + docs.map(function (d) { return "<li><span>" + esc(porId[d] ? porId[d].titulo || "Documento" : "Documento excluído do arquivo da obra") + '</span><button type="button" class="btn sm ghost" data-d="' + esc(d) + '">Desligar</button></li>'; }).join("") + "</ul>" : "") +
        (livres.length ? c.campo("man-doc-novo", "Ligar laudo, recibo ou outro documento da obra", c.sel("man-doc-novo", [["", "— escolha —"]].concat(livres.map(function (d) { return [d.id, d.titulo || "Documento"]; })), "")) : "");
    }
    function salvar() {
      var o = { data: corrige ? r.data : val("man-data"), quem: val("man-quem"), achado: val("man-achado") }; if (numeroRuim("man-data")) o.data = "data incompleta";
      var v = m.validarFeita(o, hoje); if (!v.ok) return erros(v.erros, "Não foi registrado");
      if (barra(ficha)) return;
      var id = corrige ? r.id : m.idFeita(plano.id, o.data), atual = achar(id), f = A().achar(ficha.id);
      if (corrige && !atual) return erros([{ campo: "", msg: "Este registro não existe mais neste aparelho." }], "Não foi registrado");
      if (!corrige && m.valida(atual)) return erros([{ campo: "data", msg: "Já está registrado em " + At().dataBR(o.data) + ", por " + atual.quem + ". Para mudar, abra a ficha e use Corrigir." }], "Este dia já tem registro");
      var antes = atual ? m.normalizar(atual) : null;
      var base = m.normalizar(mesclar(mesclar(atual || {}, daFicha(f)), { id: id, tipo: "feita", planoId: plano.id, titulo: corrige ? r.titulo || plano.titulo : plano.titulo, data: o.data, prevista: corrige ? r.prevista : x.data, quem: o.quem, achado: o.achado, docIds: docs.slice(), situacao: "valida" }));
      var mud = !antes ? "" : [["quem", "quem fez"], ["achado", "o que encontrou"], ["docIds", "documentos"]].filter(function (k) { return JSON.stringify(antes[k[0]]) !== JSON.stringify(base[k[0]]); })
        .map(function (k) { return k[1] + (k[0] === "docIds" ? "" : " (era: " + (antes[k[0]] || "vazio") + ")"); }).join(", ");
      if (corrige && !mud) { UI.fecharModal(); UI.toast("Nada mudou neste registro.", "ok"); if (opc.voltar) opc.voltar(); return; }
      base = At().evento(base, corrige ? "corrigida" : "registrada", A().quem(), mud ? "Mudou: " + mud : "", Util.agoraISO());
      if (!Store.salvar(eid(), ENT, base)) return erros([{ campo: "", msg: CHEIO }], "Não foi registrado");
      var px = m.proxima(plano, feitasDo(plano.id));
      pronto((corrige ? "Correção salva." : "Registrado como feito em " + At().dataBR(o.data) + ".") + (px.data && plano.situacao !== "encerrado" ? " Próxima em " + At().dataBR(px.data) + "." : ""), opc);
    }
    function anular() {
      var mot = global.prompt("Por que este registro deve ser anulado? Ele continua no histórico, marcado como anulado."); if (mot == null) return;
      if (!mot.trim()) return erros([{ campo: "", msg: "Escreva o motivo para anular." }], "Não foi anulado");
      if (barra(ficha)) return;
      var atual = achar(r.id); if (!atual) return erros([{ campo: "", msg: "Este registro não existe mais neste aparelho." }], "Não foi anulado");
      var b = At().evento(m.normalizar(mesclar(atual, { situacao: "anulada", motivo: mot })), "anulada", A().quem(), mot, Util.agoraISO());
      if (!Store.salvar(eid(), ENT, b)) return erros([{ campo: "", msg: CHEIO }], "Não foi anulado");
      pronto("Registro anulado. A próxima data voltou a contar da vez anterior.", opc);
    }
  }

  /* ------------------------------------------------------------ o que acontece com a ficha acontece com a manutenção */
  G._manContar = function (ativoId) { return todos().filter(function (r) { return r.ativoId === ativoId; }).length; };
  G._manSeguirObra = function (f) {
    var fora = todos().filter(function (r) { return r.ativoId === f.id && (r.obraId || "") !== (f.obraId || ""); }); if (!fora.length) return true;
    if (A().barrado([f.obraId])) return false;
    return Store.salvarVarios(eid(), ENT, fora.map(function (r) { return mesclar(r, daFicha(f)); })) === fora.length;
  };
  G._manExcluirDo = function (f) {
    var l = todos().filter(function (r) { return r.ativoId === f.id; }); if (!l.length) return true;
    if (A().barrado([f.obraId])) return false;
    return Store.excluirVarios(eid(), ENT, l.map(function (r) { return r.id; })) === l.length;
  };

  /* o sino (js/avisos-ui.js) */
  G._manAvisos = function () {
    if (!G._atvLigado()) return [];
    return linhasDe(A().fichas()).filter(function (l) { return l.x.estado === "atrasada" || l.x.estado === "proxima"; }).map(function (l) {
      return { id: l.plano.id, nome: l.ficha.nome, titulo: l.plano.titulo, obraNome: nomeObra(l.ficha), estado: l.x.estado, dias: l.x.dias }; });
  };
  /* o painel do 3D (js/ativosbim.js): a pior situação de cada equipamento */
  G._manPorFicha = function (fichas) { return M().porFicha(linhasDe(fichas)); };

  function filtro(k) { return function (d) { if (!G._atvTela) return; G._atvTela[k] = (d && d.value) || ""; rerender(); }; }
  G.registrarAcoes("obras", {
    "man-aba": function (d) { if (!G._atvTela) return; G._atvTela.aba = (d && d.id) || ""; rerender(); },
    "man-estado": filtro("manEstado"), "man-resp": filtro("manResp"),
    "man-limpar": function () { var t = G._atvTela; if (!t) return; t.manEstado = t.manResp = t.manBusca = ""; rerender(); },
    "man-tudo": function () { if (G._atvTela) { G._atvTela.manTudo = true; rerender(); } },
    "man-abrir": function (d) { G.abrirManutencao("", { estado: (d && d.id) || "" }); },
    "man-ver": function (d) { A().abrir(d && d.id); },
    "man-novo": function () { formPlano(null, null, {}); },
    "man-feito": function (d) { formFeita(achar(d && d.id), null, null, {}); }
  });
  /* ⚠ o registrarWire guarda UM por tela: quem registra é o js/ativosui.js, e ele chama este */
  G._manWire = function () {
    var b = el("man-busca"), espera = null; if (!b) return;
    b.oninput = function () {
      clearTimeout(espera);
      espera = setTimeout(function () {
        if (!G._atvTela || !el("man-busca")) return;
        G._atvTela.manBusca = b.value; rerender();
        var nb = el("man-busca"); if (nb) { nb.focus(); nb.setSelectionRange(nb.value.length, nb.value.length); }
      }, 300);
    };
  };
})(typeof window !== "undefined" ? window : this);
