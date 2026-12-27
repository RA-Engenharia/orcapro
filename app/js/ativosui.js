/* =====================================================================
 * ativosui.js — TELA das fichas de equipamento ("Gêmeo da Obra").
 *
 * O motor é o js/ativos.js. Aqui: lista por obra, ficha em três blocos,
 * nota e documento ligados por ESCOLHA da pessoa, substituir, retirar,
 * excluir. Especificação: ESPEC-GEMEO-DA-OBRA.md.
 *
 * A tela mora DENTRO de Obras (não é módulo novo no menu): a permissão é a de
 * Obras. Nasce atrás de `?previa=ativos`.
 *
 * ⚠ TODA GRAVAÇÃO PASSA POR `podeGravar`: licença, módulo e obra são três
 *   perguntas diferentes, e esconder o botão não responde nenhuma.
 * ⚠ `Auth.podeObra("")` é VERDADEIRO (sem obra = despesa geral). Ficha sem
 *   obra é de obra EXCLUÍDA: só o administrador vê e mexe.
 * ⚠ A nota é só um APONTAMENTO: nada aqui grava em fiscal, financeiro,
 *   compras ou patrimônio.
 * ===================================================================== */
(function (global) {
  "use strict";
  if (typeof global.Gestao === "undefined") return;

  var G = global.Gestao;
  var K = G.ui;
  /* ⚠ uma constante por linha terminada em ";" — é assim que o test-v12-escopo reconhece que a entidade é lida */
  var ENT = "bim_ativos";
  var CHAVE_TELA = "orcapro:tela:ativos:v1";

  function M() { return global.Ativos; }
  function eid() { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : "default"; }
  function esc(s) { return Util.esc(s == null ? "" : String(s)); }
  function agora() { return Util.agoraISO(); }
  function quem() { try { var u = (typeof Auth !== "undefined" && Auth._usuario) || {}; return u.nome || u.email || "usuário"; } catch (e) { return "usuário"; } }
  function ehAdmin() { return typeof Auth === "undefined" || !Auth.ehAdmin || !!Auth.ehAdmin(); }
  function temModulo(m) { return typeof Auth === "undefined" || !Auth.podeModulo || !!Auth.podeModulo(m); }
  /* ⚠ no BIM não: App.render() remonta a casca do 3D e fecha a gaveta. Lá quem redesenha é o painel (`aoSalvar`, js/ativosbim.js) */
  function rerender() { if (typeof App !== "undefined" && App.render && App.view !== "bim") App.render(); }
  function el(id) { return document.getElementById(id); }
  function val(id) { var e = el(id); return e ? String(e.value).trim() : ""; }

  /* ligada nesta instalação? (`?previa=ativos`, js/app.js) */
  G._atvLigado = function () {
    try { var o = JSON.parse(localStorage.getItem(CHAVE_TELA) || "null"); return !!(o && o.ativos === true) && !!M(); } catch (e) { return false; }
  };

  /* ------------------------------------------------------------ permissão */
  function podeVer(r) {
    if (!r) return false;
    if (!r.obraId) return ehAdmin();
    return typeof Auth === "undefined" || !Auth.podeObra || Auth.podeObra(r.obraId);
  }
  /* devolve "" quando pode, ou o motivo (vazio de texto = o recado já saiu) */
  function podeGravar(obraIds) {
    if (G._bloqueado && G._bloqueado()) return { ok: false, msg: "" };
    if (!temModulo("obras") && !temModulo("bim")) return { ok: false, msg: "Seu usuário não tem permissão para mexer nas fichas de equipamento." };
    for (var i = 0; i < obraIds.length; i++) if (!podeVer({ obraId: obraIds[i] })) {
      return { ok: false, msg: obraIds[i] ? "Seu usuário não acompanha esta obra." : "Ficha sem obra é só do administrador. Escolha a obra." };
    }
    return { ok: true, msg: "" };
  }
  function barrado(obraIds) {
    var p = podeGravar(obraIds);
    if (!p.ok && p.msg) UI.toast(p.msg, "erro");
    return !p.ok;
  }

  /* ------------------------------------------------------------ leitura */
  function fichas() { return K.lista(ENT).filter(podeVer); }
  /* sem filtro de obra: "esta peça já tem dona?" precisa enxergar todas */
  function todas() { try { return Store.listar(eid(), ENT) || []; } catch (e) { return []; } }
  function achar(id) { var r = null; try { r = Store.obter(eid(), ENT, id); } catch (e) {} return podeVer(r) ? r : null; }
  function obraDe(id) { if (!id) return null; try { return Store.obter(eid(), "obras", id) || null; } catch (e) { return null; } }
  function notaDe(id) { if (!id) return null; try { return Store.obter(eid(), "fiscal", id) || null; } catch (e) { return null; } }

  /* ------------------------------------------------------------ campos
   * Próprios, e não `K.inp`: aquele passa o valor por numBR, e número de série
   * "4.100" não é número. E aqui o rótulo é ligado ao campo (`for`). */
  function campo(id, rot, html, dica) {
    return '<div class="field"><label for="' + id + '">' + rot + "</label>" + html + (dica ? '<small class="muted" id="' + id + '-dica">' + dica + "</small>" : "") + "</div>";
  }
  function inp(id, v, ph, tipo) {
    return '<input id="' + id + '" type="' + (tipo || "text") + '"' + (tipo === "number" ? ' min="0" step="1" inputmode="numeric"' : "") + ' value="' + esc(v == null ? "" : v) + '" placeholder="' + esc(ph || "") + '" autocomplete="off">';
  }
  function opcoes(l, atual) {
    return l.map(function (o) { var i = o.id === undefined ? o[0] : o.id, r = o.rotulo === undefined ? o[1] : o.rotulo; return '<option value="' + esc(i) + '"' + (String(i) === String(atual == null ? "" : atual) ? " selected" : "") + ">" + esc(r) + "</option>"; }).join("");
  }
  function sel(id, l, atual) { return '<select id="' + id + '">' + opcoes(l, atual) + "</select>"; }

  /* ------------------------------------------------------------ a lista */
  var TOM = { vigente: "ok", vencendo: "alerta", vencida: "erro", pendente: "neutro" };
  function textoGarantia(g) {
    var m = M();
    if (g.estado === "pendente") return g.motivo;
    return "Até " + m.dataBR(g.ate) + (g.estado === "vencendo" ? (g.dias === 0 ? " (vence hoje)" : " (faltam " + g.dias + " dia" + (g.dias === 1 ? "" : "s") + ")") : "");
  }
  function pilGarantia(g) { return global.Modulo.pilula(M().ESTADOS[g.estado].rotulo, TOM[g.estado]); }
  function local(r) { return [r.pavimento, r.ambiente].filter(Boolean).join(", "); }
  function semAcento(s) { s = String(s == null ? "" : s).toLowerCase(); return s.normalize ? s.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : s; }

  /* a obra não vem da ficha a cada linha: numa lista de 300, seriam 300 leituras do Store */
  function preparar(l) {
    var m = M(), hoje = m.hojeLocal(), cache = {};
    return l.map(function (r) {
      if (r.obraId && cache[r.obraId] === undefined) cache[r.obraId] = obraDe(r.obraId);
      var o = r.obraId ? cache[r.obraId] : null;
      return { r: r, g: m.garantia(r, o, hoje), falta: m.pendencias(r, { obra: o, hoje: hoje }), obra: o };
    });
  }
  function filtrar(l, t) {
    var q = semAcento(t.busca).trim();
    return l.filter(function (x) {
      var r = x.r;
      if (t.estado === "fora") { if (M().ehAtiva(r)) return false; }
      else { if (!M().ehAtiva(r)) return false; if (t.estado && x.g.estado !== t.estado) return false; }
      if (t.categoria && r.categoria !== t.categoria) return false;
      if (t.pav && r.pavimento !== t.pav) return false;
      return !q || semAcento([r.nome, r.marca, r.modelo, r.serie, r.pavimento, r.ambiente, r.fornecedorNome, String(r.id).slice(-6) /* o código da etiqueta */].join(" ")).indexOf(q) >= 0;
    });
  }
  var ORDEM = { vencida: 0, vencendo: 1, pendente: 2, vigente: 3 };

  G.abrirAtivos = function (obraId, filtro) {
    if (!G._atvLigado()) return;
    var t = { obraId: obraId || "", estado: (filtro && filtro.estado) || "", categoria: "", pav: "", busca: "" };
    if (App.irPara("obras") === false) return;
    G._atvTela = t;
    rerender();
    var mn = el("main"); if (mn) mn.scrollTop = 0;
  };

  G.renderAtivos = function () {
    var m = M(), t = G._atvTela || {}, Mo = global.Modulo;
    var obras = K.lista("obras");
    if (t.obraId && t.obraId !== "_sem" && !obras.some(function (o) { return String(o.id) === String(t.obraId); })) t.obraId = "";
    if (t.obraId === "_sem" && !ehAdmin()) t.obraId = "";
    var tudo = fichas(), daObra = tudo.filter(function (r) { return !t.obraId || (t.obraId === "_sem" ? !r.obraId : String(r.obraId) === String(t.obraId)); });
    var prep = preparar(daObra), ativos = prep.filter(function (x) { return m.ehAtiva(x.r); });
    var n = { vigente: 0, vencendo: 0, vencida: 0, pendente: 0 };
    ativos.forEach(function (x) { n[x.g.estado]++; });
    var nFora = prep.length - ativos.length, obra = t.obraId && t.obraId !== "_sem" ? obraDe(t.obraId) : null;

    var selObra = '<select data-gacao="atv-obra" aria-label="Obra" title="Equipamentos de qual obra"><option value="">Todas as obras</option>' +
      obras.map(function (o) { return '<option value="' + esc(o.id) + '"' + (String(o.id) === String(t.obraId) ? " selected" : "") + ">" + esc(o.nome || "Obra") + "</option>"; }).join("") +
      (tudo.some(function (r) { return !r.obraId; }) ? '<option value="_sem"' + (t.obraId === "_sem" ? " selected" : "") + ">Sem obra (obra excluída)</option>" : "") + "</select>";
    var acoes = ['<button type="button" class="btn" data-gacao="atv-voltar">Voltar às obras</button>'];
    /* o cabeçalho mostra as duas primeiras; a entrega se informa uma vez só e vai para o “Mais” quando a etiqueta existe */
    var btQr = obra && ativos.length && G._atvQrBotao ? G._atvQrBotao(obra) : ''; if (btQr) acoes.push(btQr);
    if (obra) acoes.push('<button type="button" class="btn" data-gacao="atv-entrega" title="A garantia que conta da entrega usa esta data">' + (m.dataOk(obra.entregaEm) ? "Entregue em " + m.dataBR(obra.entregaEm) : "Informar a entrega da obra") + "</button>");
    var h = '<div id="atv-tela">' + Mo.cab({ icone: "obras", titulo: "Equipamentos e garantias",
      sub: ativos.length + " equipamento(s) em uso" + (nFora ? " · " + nFora + " substituído(s) ou retirado(s)" : ""),
      obraHtml: selObra, acoes: acoes, primariaHtml: '<button type="button" class="btn primary" data-gacao="atv-nova">+ Nova ficha</button>' });
    if (G._manAbas && daObra.length) h += G._manAbas(t, daObra);
    if (G._manTela && daObra.length && t.aba === "man") return h + G._manTela(t, daObra) + "</div>";
    if (!daObra.length) {
      return h + K.vazioKit({ icone: "obras", titulo: "Nenhum equipamento registrado", texto: "Bomba, quadro, ar-condicionado, aquecedor: registre o que foi instalado, de quem veio e até quando tem garantia." }) + "</div>";
    }
    var pavs = {}; daObra.forEach(function (r) { if (r.pavimento) pavs[r.pavimento] = 1; });
    var cats = {}; daObra.forEach(function (r) { cats[r.categoria] = 1; });
    h += Mo.filtros([
      '<div class="field"><label for="atv-busca">Buscar</label><input id="atv-busca" type="search" placeholder="Nome, série, local ou código" value="' + esc(t.busca) + '"></div>',
      '<div class="field"><label for="atv-f-estado">Garantia</label><select id="atv-f-estado" data-gacao="atv-estado">' + opcoes([["", "Todas"], ["vencendo", "Vencendo"], ["vencida", "Vencida"], ["pendente", "Pendente"], ["vigente", "Em garantia"], ["fora", "Substituídos e retirados"]], t.estado) + "</select></div>",
      '<div class="field"><label for="atv-f-cat">Tipo</label><select id="atv-f-cat" data-gacao="atv-cat">' + opcoes([["", "Todos"]].concat(m.CATEGORIAS.filter(function (c) { return cats[c.id]; }).map(function (c) { return [c.id, c.rotulo]; })), t.categoria) + "</select></div>",
      Object.keys(pavs).length > 1 ? '<div class="field"><label for="atv-f-pav">Pavimento</label><select id="atv-f-pav" data-gacao="atv-pav">' + opcoes([["", "Todos"]].concat(Object.keys(pavs).sort().map(function (p) { return [p, p]; })), t.pav) + "</select></div>" : ""
    ]);
    h += Mo.kpis([
      { rotulo: "Em garantia", valor: n.vigente, tom: n.vigente ? "pos" : "" }, { rotulo: "Vencendo em " + m.AVISO_DIAS + " dias", valor: n.vencendo, tom: n.vencendo ? "alerta" : "" },
      { rotulo: "Vencida", valor: n.vencida, tom: n.vencida ? "neg" : "" }, { rotulo: "Pendente", valor: n.pendente, sub: "falta prazo, data ou fonte" }]);
    var l = filtrar(prep, t);
    l.sort(function (a, b) { return ORDEM[a.g.estado] - ORDEM[b.g.estado] || (a.g.ate < b.g.ate ? -1 : a.g.ate > b.g.ate ? 1 : 0) || String(a.r.nome).localeCompare(String(b.r.nome), "pt-BR", { numeric: true }); });
    if (!l.length) return h + Mo.vazio({ titulo: "Nenhum equipamento com estes filtros", acaoHtml: '<button type="button" class="btn" data-gacao="atv-limpar">Limpar filtros</button>' }) + "</div>";
    var TETO = 300, corte = !t.tudo && l.length > TETO;
    var corpo = '<table class="tbl atv-tab"><thead><tr><th>Equipamento</th><th>Local</th><th>Marca e modelo</th><th>Garantia</th><th>O que falta</th><th><span class="atv-sr">Ações</span></th></tr></thead><tbody>' +
      (corte ? l.slice(0, TETO) : l).map(function (x) { return linha(x, !t.obraId); }).join("") + "</tbody></table>" +
      (corte ? '<p style="text-align:center"><button type="button" class="btn" data-gacao="atv-tudo">Ver todos os ' + l.length + "</button></p>" : "");
    return h + Mo.secao({ titulo: "Equipamentos", corpoHtml: corpo }) + "</div>";
  };
  function linha(x, comObra) {
    var r = x.r, m = M(), ativa = m.ehAtiva(r);
    return '<tr data-atv="' + esc(r.id) + '"><td data-r="Equipamento"><b>' + esc(r.nome) + "</b>" + (r.qtd > 1 ? " (" + r.qtd + " peças)" : "") +
      '<div class="muted">' + esc(m.rotulo(m.CATEGORIAS, r.categoria)) + (comObra ? " · " + esc((x.obra && x.obra.nome) || r.obraNome || "Sem obra") : "") + "</div></td>" +
      '<td data-r="Local">' + (esc(local(r)) || "—") + '</td><td data-r="Marca e modelo">' + (esc([r.marca, r.modelo].filter(Boolean).join(" ")) || "—") + "</td>" +
      '<td data-r="Garantia">' + (ativa ? pilGarantia(x.g) : global.Modulo.pilula(m.rotulo(m.SITUACOES, r.situacao), "neutro")) + '<div class="muted">' + esc(textoGarantia(x.g)) + "</div></td>" +
      '<td data-r="O que falta">' + (ativa && x.falta.length ? '<span title="' + esc(x.falta.join("\n")) + '">' + x.falta.length + " " + (x.falta.length === 1 ? "item" : "itens") + "</span>" : "—") + "</td>" +
      '<td class="atv-ac"><button type="button" class="btn sm" data-gacao="atv-ficha" data-id="' + esc(r.id) + '" aria-label="Abrir a ficha de ' + esc(r.nome) + '">Abrir</button></td></tr>';
  }

  /* ------------------------------------------------------------ a ficha
   * `opc.substitui` = ficha antiga: salvar grava as duas JUNTAS.
   * `opc.aoSalvar(reg)` = quem abriu (o 3D) redesenha o que é dele. */
  var ROTULOS = { obraId: "obra", nome: "nome", categoria: "tipo", qtd: "quantidade", situacao: "situação", pavimento: "pavimento", ambiente: "ambiente", marca: "marca", modelo: "modelo", serie: "série", fornecedorId: "fornecedor",
    notaId: "nota", notaItem: "item da nota", instaladoEm: "instalação", instaladoPor: "instalador", garantiaMeses: "prazo da garantia", garantiaBase: "base da garantia", garantiaInicio: "início da garantia", garantiaFonte: "fonte da garantia",
    garantiaRef: "referência da garantia", docIds: "documentos", obs: "observação", chaves: "peça do modelo" };

  function formFicha(reg, opc) {
    opc = opc || {};
    var m = M(), novo = !reg.id, r = m.normalizar(reg), st = { notaId: r.notaId, notaItem: r.notaItem, docIds: r.docIds.slice(), chaves: r.chaves.slice() };
    var obras = K.lista("obras"), forn = K.lista("fornecedores").slice().sort(function (a, b) { return String(a.nome).localeCompare(String(b.nome), "pt-BR"); });
    var optObra = [["", "— escolha a obra —"]].concat(obras.map(function (o) { return [o.id, o.nome || "Obra"]; }));
    if (r.obraId && !obras.some(function (o) { return o.id === r.obraId; })) optObra.push([r.obraId, r.obraNome || "Obra não encontrada"]);
    var optForn = [["", "—"]].concat(forn.map(function (f) { return [f.id, f.nome]; }));
    if (r.fornecedorId && !forn.some(function (f) { return f.id === r.fornecedorId; })) optForn.push([r.fornecedorId, (r.fornecedorNome || "Fornecedor") + " (cadastro excluído)"]);
    var situ = r.situacao === "substituido" ? [["substituido", "Substituído"]] : [["ativo", "Em uso"], ["retirado", "Retirado"]];
    var lista = '<datalist id="atv-pavs">' + unicos("pavimento", r.obraId) + '</datalist><datalist id="atv-ambs">' + unicos("ambiente", r.obraId) + "</datalist>";
    var corpo = '<div id="atv-erros" role="alert"></div>' +
      '<fieldset class="atv-bloco"><legend>O que é</legend><div class="row">' + campo("atv-nome", "Nome *", inp("atv-nome", r.nome, "Ex.: Bomba de recalque 1")) + campo("atv-categoria", "Tipo", sel("atv-categoria", m.CATEGORIAS, r.categoria)) + "</div>" +
        '<div class="row">' + campo("atv-obraId", "Obra", sel("atv-obraId", optObra, r.obraId)) + campo("atv-pavimento", "Pavimento", inp("atv-pavimento", r.pavimento, "Ex.: Cobertura").replace("<input", '<input list="atv-pavs"')) +
          campo("atv-ambiente", "Ambiente", inp("atv-ambiente", r.ambiente, "Ex.: Casa de máquinas").replace("<input", '<input list="atv-ambs"')) + "</div>" +
        '<div class="row">' + campo("atv-marca", "Marca", inp("atv-marca", r.marca)) + campo("atv-modelo", "Modelo", inp("atv-modelo", r.modelo)) + campo("atv-serie", "Número de série", inp("atv-serie", r.serie)) + "</div>" +
        '<div class="row">' + campo("atv-qtd", "Peças iguais nesta ficha", inp("atv-qtd", r.qtd, "", "number")) + (novo ? "" : campo("atv-situacao", "Situação", sel("atv-situacao", situ, r.situacao))) + "</div>" + lista + "</fieldset>" +
      '<fieldset class="atv-bloco"><legend>Compra e garantia</legend><div class="row">' + campo("atv-fornecedorId", "Fornecedor", sel("atv-fornecedorId", optForn, r.fornecedorId)) + campo("atv-instaladoEm", "Instalado em", inp("atv-instaladoEm", r.instaladoEm, "", "date")) +
          campo("atv-instaladoPor", "Instalado por", inp("atv-instaladoPor", r.instaladoPor, "Empresa ou pessoa")) + "</div>" +
        '<div class="field"><span class="atv-rot">Nota fiscal</span><div id="atv-nota"></div></div>' +
        '<div class="row">' + campo("atv-garantiaMeses", "Garantia (meses)", inp("atv-garantiaMeses", r.garantiaMeses || "", "Ex.: 12", "number")) + campo("atv-garantiaBase", "Conta a partir de", sel("atv-garantiaBase", m.BASES, r.garantiaBase)) +
          campo("atv-garantiaInicio", "Início", inp("atv-garantiaInicio", r.garantiaInicio, "", "date")) + "</div>" +
        '<div class="row">' + campo("atv-garantiaFonte", "Quem dá este prazo", sel("atv-garantiaFonte", m.FONTES, r.garantiaFonte)) + campo("atv-garantiaRef", "Onde está escrito", inp("atv-garantiaRef", r.garantiaRef, "Ex.: certificado, p. 2")) + "</div>" +
        '<div id="atv-garantia" class="atv-gar" role="status"></div></fieldset>' +
      (G._manFicha ? '<fieldset class="atv-bloco"><legend>Manutenção</legend><div id="atv-man">' + (novo ? '<p class="muted">Salve a ficha para cadastrar a manutenção.</p>' : "") + "</div></fieldset>" : "") +
      '<fieldset class="atv-bloco"><legend>Documentos e observação</legend><div id="atv-docs"></div>' + campo("atv-obs", "Observação", '<textarea id="atv-obs" rows="2">' + esc(r.obs) + "</textarea>") + "</fieldset>" +
      (novo || !r.hist.length ? "" : '<details class="atv-hist"><summary>Histórico (' + r.hist.length + ")</summary><ul>" + r.hist.slice().reverse().map(function (h) {
        return "<li><b>" + esc(h.acao) + "</b> por " + esc(h.por || "—") + ", " + esc(h.em ? new Date(h.em).toLocaleString("pt-BR") : "—") + (h.detalhe ? '<div class="muted">' + esc(h.detalhe) + "</div>" : "") + "</li>"; }).join("") + "</ul></details>");

    var botoes = [{ texto: "Cancelar", classe: "ghost", onClick: function () {
      if (UI.temTrabalhoNaoSalvo() && !global.confirm("Descartar o que foi preenchido nesta ficha?")) return;
      UI.fecharModal(); } }];
    if (!novo) {
      botoes.push({ texto: "Excluir", classe: "danger", onClick: function () { semPerder(function () { excluir(r.id); }); } });
      if (m.ehAtiva(r)) botoes.push({ texto: "Substituir", classe: "", onClick: function () { semPerder(function () { substituir(r.id, opc); }); } });
    }
    botoes.push({ texto: "Salvar ficha", classe: "primary", onClick: function () { salvar(); } });
    UI.modal(opc.substitui ? "Substituir " + opc.substitui.nome : novo ? "Nova ficha de equipamento" : "Ficha do equipamento", corpo, botoes);

    function semPerder(fn) { if (UI.temTrabalhoNaoSalvo() && !global.confirm("Há mudança não salva nesta ficha. Continuar sem salvar?")) return; fn(); }
    function tocado() { var bg = el("modal-bg"); if (bg) bg._tocado = true; }

    function ler() {
      var o = {};
      ["nome", "categoria", "obraId", "pavimento", "ambiente", "marca", "modelo", "serie", "qtd", "fornecedorId", "instaladoEm", "instaladoPor", "garantiaMeses", "garantiaBase", "garantiaInicio", "garantiaFonte", "garantiaRef", "obs"].forEach(function (k) { o[k] = val("atv-" + k); });
      if (el("atv-situacao")) o.situacao = val("atv-situacao");
      /* data impossível num <input type=date> chega como "" (o navegador recusa): sem isto a data digitada sumiria calada */
      ["instaladoEm", "garantiaInicio"].forEach(function (k) { var e = el("atv-" + k); if (e && e.validity && e.validity.badInput) o[k] = "data incompleta"; });
      ["qtd", "garantiaMeses"].forEach(function (k) { var e = el("atv-" + k); if (e && e.validity && e.validity.badInput) o[k] = "inválido"; });
      var f = forn.filter(function (x) { return x.id === o.fornecedorId; })[0];
      if (!o.fornecedorId) o.fornecedorNome = ""; else if (f) o.fornecedorNome = f.nome || "";
      o.notaId = st.notaId; o.notaItem = st.notaItem; o.docIds = st.docIds.slice(); o.chaves = st.chaves.slice();
      return o;
    }
    function pintarGarantia() {
      var o = ler(), obra = obraDe(o.obraId), alvo = el("atv-garantia"), ini = el("atv-garantiaInicio"); if (!alvo || !ini) return;
      /* conta da entrega: a data é a DA OBRA, e o campo só a mostra */
      var daEntrega = o.garantiaBase === "entrega" && !!obra;
      ini.disabled = daEntrega;
      if (daEntrega) ini.value = m.dataOk(obra.entregaEm) ? obra.entregaEm : "";
      var g = m.garantia(m.normalizar(o), obra, m.hojeLocal());
      alvo.innerHTML = pilGarantia(g) + " <span>" + esc(textoGarantia(g)) + (daEntrega && !m.dataOk(obra.entregaEm) ? " Informe na lista, em “Informar a entrega da obra”." : "") + "</span>";
    }

    /* NOTA: a pessoa escolhe a nota e depois o item. Nada é sugerido por semelhança de texto. */
    var buscaNota = "", escolhendo = false;
    function pintarNota() {
      var cx = el("atv-nota"); if (!cx) return;
      var nf = notaDe(st.notaId), pode = temModulo("fiscal");
      if (st.notaId && !escolhendo) {
        var it = nf ? Util.arr(nf.itens).filter(function (x, i) { return +(x && x.numero || i + 1) === +st.notaItem; })[0] : null;
        cx.innerHTML = "<div>" + (nf ? "<b>NF " + esc(nf.numero || "s/n") + "</b> · " + esc(nf.parceiro || "—") + (m.dataOk(nf.dataEmissao) ? " · emitida em " + m.dataBR(nf.dataEmissao) : "") : "<b>Nota não encontrada.</b> Ela pode ter sido excluída do Fiscal.") +
          (it ? '<div class="muted">Item ' + st.notaItem + ": " + esc(it.descricao || "") + "</div>" : nf && !st.notaItem ? '<div class="muted">Nenhum item escolhido.</div>' : "") + "</div>" +
          '<div class="atv-bts">' + (pode ? '<button type="button" class="btn sm" data-atv-n="trocar">' + (st.notaItem ? "Trocar" : "Escolher o item") + '</button><button type="button" class="btn sm ghost" data-atv-n="tirar">Desligar a nota</button>' : "") +
          (nf && m.dataOk(nf.dataEmissao) ? '<button type="button" class="btn sm ghost" data-atv-n="data">Usar ' + m.dataBR(nf.dataEmissao) + " como início da garantia</button>" : "") + "</div>";
      } else if (!pode) {
        cx.innerHTML = '<p class="muted">Ligar a nota é de quem tem o módulo Fiscal.</p>';
      } else if (!escolhendo) {
        cx.innerHTML = '<button type="button" class="btn sm" data-atv-n="abrir">Escolher nota</button>';
      } else if (st.notaId && nf) {
        var itens = Util.arr(nf.itens), cortou = Util.num(nf.itensTruncados);
        cx.innerHTML = '<div class="atv-esc"><b>NF ' + esc(nf.numero || "s/n") + ": qual item?</b>" + (cortou > 0 ? '<p class="atv-av">Esta nota tem ' + cortou + " item(ns) que não foram importados. Se o seu não aparecer, ligue só a nota.</p>" : "") +
          '<div class="atv-ops">' + (itens.length ? itens.map(function (x, i) { var num = +(x && x.numero || i + 1); return '<button type="button" data-atv-item="' + num + '"' + (num === +st.notaItem ? ' class="on"' : "") + ">" + num + ". " + esc(x.descricao || "sem descrição") + "</button>"; }).join("") : '<p class="muted">Esta nota não tem itens importados.</p>') + "</div>" +
          '<div class="atv-bts"><button type="button" class="btn sm" data-atv-n="so-nota">Ligar só a nota</button><button type="button" class="btn sm ghost" data-atv-n="outra">Escolher outra nota</button></div></div>';
      } else {
        var ob = val("atv-obraId"), q = semAcento(buscaNota).trim();
        var ns = K.lista("fiscal").filter(function (n) { return n && n.tipo !== "saida" && n.status !== "cancelada"; }).map(function (n) {
          return { n: n, da: !!ob && (n.obraId === ob || Util.arr(n.itens).some(function (x) { return x && x.obraId === ob; })) }; })
          .filter(function (x) { return !q || semAcento([x.n.numero, x.n.parceiro].concat(Util.arr(x.n.itens).map(function (i) { return i && i.descricao; })).join(" ")).indexOf(q) >= 0; });
        ns.sort(function (a, b) { return (b.da ? 1 : 0) - (a.da ? 1 : 0) || String(b.n.dataEmissao || "").localeCompare(String(a.n.dataEmissao || "")); });
        cx.innerHTML = '<div class="atv-esc"><label for="atv-nota-q">Procurar nota por número, fornecedor ou item</label><input id="atv-nota-q" type="search" value="' + esc(buscaNota) + '" autocomplete="off"><div class="atv-ops">' +
          (ns.length ? ns.slice(0, 40).map(function (x) { return '<button type="button" data-atv-nf="' + esc(x.n.id) + '">NF ' + esc(x.n.numero || "s/n") + " · " + esc(x.n.parceiro || "—") + (m.dataOk(x.n.dataEmissao) ? " · " + m.dataBR(x.n.dataEmissao) : "") + (x.da ? " · desta obra" : "") + "</button>"; }).join("") +
            (ns.length > 40 ? '<p class="muted">Mostrando 40 de ' + ns.length + ". Procure para achar as outras.</p>" : "") : '<p class="muted">Nenhuma nota de entrada encontrada.</p>') + "</div>" +
          '<div class="atv-bts"><button type="button" class="btn sm ghost" data-atv-n="fechar">Fechar</button></div></div>';
      }
    }
    /* DOCUMENTOS: apontam para o arquivo da obra; o PDF continua morando lá */
    function pintarDocs() {
      var cx = el("atv-docs"); if (!cx) return;
      if (!temModulo("documentos")) { cx.innerHTML = '<p class="muted">' + (st.docIds.length ? st.docIds.length + " documento(s) ligado(s). " : "") + "Ver e ligar documentos é de quem tem o módulo Documentos da obra.</p>"; return; }
      var ob = val("atv-obraId"), ds = K.lista("obra_docs"), porId = {}; ds.forEach(function (d) { porId[d.id] = d; });
      var livres = ds.filter(function (d) { return ob && d.obraId === ob && d.situacao !== "cancelado" && st.docIds.indexOf(d.id) < 0; });
      livres.sort(function (a, b) { function p(d) { return d.tipo === "manual" || d.tipo === "termo_garantia" ? 0 : 1; } return p(a) - p(b) || String(a.titulo).localeCompare(String(b.titulo), "pt-BR"); });
      cx.innerHTML = (st.docIds.length ? '<ul class="atv-doc">' + st.docIds.map(function (id) { var d = porId[id];
          return "<li><span>" + (d ? esc(d.titulo || "Documento") + ' <span class="muted">· ' + esc(DocObra.rotuloTipo(d.tipo)) + "</span>" : "Documento excluído do arquivo da obra") + "</span>" + (d ? '<button type="button" class="btn sm ghost" data-gacao="dob-abrir" data-id="' + esc(id) + '">Abrir</button>' : "") +
            '<button type="button" class="btn sm ghost" data-atv-doc="' + esc(id) + '">Desligar</button></li>'; }).join("") + "</ul>" : "") +
        (livres.length ? '<div class="field"><label for="atv-doc-novo">Ligar manual, termo de garantia ou outro documento</label><select id="atv-doc-novo">' + opcoes([["", "— escolha —"]].concat(livres.map(function (d) { return [d.id, (d.titulo || "Documento") + " · " + DocObra.rotuloTipo(d.tipo)]; })), "") + "</select></div>"
          : '<p class="muted">' + (ob ? "Nenhum outro documento guardado nesta obra. Guarde o PDF em Documentos da obra e ligue aqui." : "Escolha a obra para ligar os documentos dela.") + "</p>");
    }

    var bg = el("modal-bg");
    bg.addEventListener("input", function (e) {
      if (e.target.id === "atv-nota-q") { buscaNota = e.target.value; clearTimeout(bg._atvT); bg._atvT = setTimeout(function () { pintarNota(); var q = el("atv-nota-q"); if (q) { q.focus(); q.setSelectionRange(q.value.length, q.value.length); } }, 250); return; }
      pintarGarantia();
    });
    bg.addEventListener("change", function (e) {
      if (e.target.id === "atv-obraId") { pintarDocs(); if (escolhendo) pintarNota(); }
      if (e.target.id === "atv-doc-novo" && e.target.value) { st.docIds.push(e.target.value); pintarDocs(); }
      pintarGarantia();
    });
    bg.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-atv-n],[data-atv-nf],[data-atv-item],[data-atv-doc]") : null; if (!b) return;
      var a = b.getAttribute("data-atv-n"), nf = b.getAttribute("data-atv-nf"), it = b.getAttribute("data-atv-item"), dc = b.getAttribute("data-atv-doc");
      if (dc) { st.docIds = st.docIds.filter(function (x) { return x !== dc; }); tocado(); pintarDocs(); return; }
      if (nf) { st.notaId = nf; st.notaItem = 0; tocado(); }
      else if (it) { st.notaItem = +it; escolhendo = false; tocado(); }
      else if (a === "abrir" || a === "trocar") escolhendo = true;
      else if (a === "outra") { st.notaId = ""; st.notaItem = 0; tocado(); }
      else if (a === "so-nota") { st.notaItem = 0; escolhendo = false; tocado(); }
      else if (a === "fechar") escolhendo = false;
      else if (a === "tirar") { st.notaId = ""; st.notaItem = 0; escolhendo = false; tocado(); }
      else if (a === "data") { var n = notaDe(st.notaId); el("atv-garantiaBase").value = "nota"; el("atv-garantiaInicio").value = n.dataEmissao; tocado(); pintarGarantia(); return; }
      pintarNota();
      var foco = el("atv-nota-q") || document.querySelector("#atv-nota button"); if (foco) foco.focus();
    });
    pintarNota(); pintarDocs(); pintarGarantia();
    if (!novo && G._manFicha) G._manFicha(el("atv-man"), r, { sair: semPerder, reabrir: function () { abrirFicha(r.id, opc); }, aoSalvar: opc.aoSalvar });
    if (!r.nome) el("atv-nome").focus();

    function mostrarErros(l) {
      var cx = el("atv-erros"); if (!cx) return;
      Array.prototype.forEach.call(document.querySelectorAll("#modal-bg [aria-invalid]"), function (e) { e.removeAttribute("aria-invalid"); });
      cx.innerHTML = l.length ? global.Modulo.aviso({ tom: "erro", titulo: "A ficha não foi salva", textoHtml: "<span>" + l.map(function (e) { return esc(e.msg); }).join("<br>") + "</span>" }) : "";
      l.forEach(function (e) { var c = el("atv-" + e.campo); if (c) c.setAttribute("aria-invalid", "true"); });
      var p = l.length && el("atv-" + l[0].campo); if (p && p.focus) p.focus(); else if (l.length) cx.scrollIntoView({ block: "nearest" });
    }
    function salvar() {
      var o = ler(), atual = null;
      if (barrado([r.obraId].filter(function () { return !novo; }).concat([o.obraId]))) return;
      if (!novo) {
        /* o que está no disco AGORA, não o que estava quando a janela abriu: o sync pode ter trazido outra edição */
        atual = achar(r.id);
        if (!atual) return mostrarErros([{ campo: "", msg: "Esta ficha foi excluída em outro aparelho." }]);
      }
      var base = {}, k; for (k in (atual || reg)) if (Object.prototype.hasOwnProperty.call(atual || reg, k)) base[k] = (atual || reg)[k];
      var antes = m.normalizar(base);
      for (k in o) if (Object.prototype.hasOwnProperty.call(o, k)) base[k] = o[k];
      if (novo) base.id = Util.uid("bia");
      /* a MESMA peça pode estar em duas obras (casas repetidas usam o mesmo IFC): a disputa é só dentro da obra */
      var outras = todas().filter(function (x) { return o.obraId && x.obraId === o.obraId; }); if (opc.substitui) outras = outras.filter(function (x) { return x.id !== opc.substitui.id; });
      var v = m.validar(base, { fichas: outras, nota: notaDe(o.notaId) });
      if (!v.ok) return mostrarErros(v.erros);
      var obra = obraDe(o.obraId);
      base = m.normalizar(base);
      if (obra) base = m.congelarEntrega(base, obra);
      var feito, avisoTxt;
      if (opc.substitui) {
        var velha = achar(opc.substitui.id); if (!velha) return mostrarErros([{ campo: "", msg: "A ficha antiga foi excluída em outro aparelho." }]);
        var s = m.substituir(velha, base, { por: quem(), em: agora() }); if (!s.ok) return mostrarErros([{ campo: "", msg: s.motivo }]);
        base = s.nova; feito = Store.salvarVarios(eid(), ENT, [s.antiga, s.nova]) === 2; avisoTxt = "Substituição registrada. A ficha antiga ficou no histórico." + (G._manContar && G._manContar(s.antiga.id) ? " Cadastre a manutenção da nova pelo manual dela." : "");
      } else {
        var mud = Object.keys(ROTULOS).filter(function (c) { return JSON.stringify(antes[c]) !== JSON.stringify(base[c]); }).map(function (c) { return ROTULOS[c]; });
        if (!novo && !mud.length) { UI.fecharModal(); UI.toast("Nada mudou nesta ficha.", "ok"); return; }
        base = m.evento(base, novo ? "criada" : "editada", quem(), novo ? "" : "Mudou: " + mud.join(", "), agora());
        feito = !!Store.salvar(eid(), ENT, base); avisoTxt = novo ? "Ficha criada." : "Ficha salva.";
      }
      if (!feito) return mostrarErros([{ campo: "", msg: "O navegador recusou a gravação (armazenamento cheio ou bloqueado). O que você preencheu continua aqui: libere espaço e salve de novo." }]);
      if (!novo && G._manSeguirObra && !G._manSeguirObra(base)) UI.toast("A ficha foi salva, mas a manutenção dela continuou na obra anterior. Salve a ficha de novo.", "erro");
      UI.fecharModal(); UI.toast(avisoTxt, "ok"); rerender();
      if (opc.aoSalvar) opc.aoSalvar(base);
    }
  }
  function unicos(c, obraId) {
    var v = {}; fichas().forEach(function (r) { if ((!obraId || r.obraId === obraId) && r[c]) v[r[c]] = 1; });
    return Object.keys(v).sort().map(function (x) { return '<option value="' + esc(x) + '"></option>'; }).join("");
  }

  function novaFicha(pre, opc) {
    var r = pre || {}, t = G._atvTela || {}, obras = K.lista("obras");
    if (!r.obraId) r.obraId = t.obraId && t.obraId !== "_sem" ? t.obraId : obras.length === 1 ? obras[0].id : "";
    if (!obras.length) { UI.toast("Cadastre a obra primeiro: a ficha é do equipamento instalado nela.", "erro"); return; }
    formFicha(r, opc);
  }
  function abrirFicha(id, opc) {
    var r = achar(id);
    if (!r) { UI.toast("Ficha não encontrada. Ela pode ter sido excluída em outro aparelho.", "erro"); rerender(); return; }
    formFicha(r, opc);
  }
  function substituir(id, opc) {
    var a = achar(id); if (!a) { UI.toast("Ficha não encontrada.", "erro"); return; }
    /* a nova nasce no mesmo lugar e SEM marca, série, nota e garantia: é outro equipamento */
    formFicha({ nome: a.nome, categoria: a.categoria, qtd: a.qtd, obraId: a.obraId, obraNome: a.obraNome, pavimento: a.pavimento, ambiente: a.ambiente, chaves: a.chaves }, { substitui: a, aoSalvar: opc && opc.aoSalvar });
  }
  function excluir(id) {
    var r = achar(id), nMan = G._manContar ? G._manContar(id) : 0; if (!r) return;
    var botoes = [{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
    if (M().ehAtiva(r)) botoes.push({ texto: "Marcar como retirado", classe: "primary", onClick: function () {
      var a = achar(id); if (!a || barrado([a.obraId])) return;
      a = M().evento(a, "retirado", quem(), "", agora()); a.situacao = "retirado";
      if (!Store.salvar(eid(), ENT, M().normalizar(a))) { UI.toast("Não consegui gravar: o armazenamento do navegador recusou. Nada mudou.", "erro"); return; }
      UI.fecharModal(); UI.toast("Marcado como retirado. O histórico continua guardado.", "ok"); rerender();
    } });
    botoes.push({ texto: "Excluir a ficha", classe: "danger", onClick: function () {
      var a = achar(id); if (!a) { UI.fecharModal(); rerender(); return; }
      if (barrado([a.obraId])) return;
      if (Store.excluir(eid(), ENT, id) === false) { UI.toast("Não consegui excluir: o armazenamento do navegador recusou.", "erro"); return; }
      if (G._manExcluirDo) G._manExcluirDo(a);
      UI.fecharModal(); UI.toast("Ficha excluída.", "ok"); rerender();
    } });
    UI.modal("Excluir a ficha?", "<p>A ficha de <b>" + esc(r.nome) + "</b> some em todos os aparelhos, com a garantia e o histórico" + (nMan ? ", e também " + (nMan === 1 ? "1 registro" : nMan + " registros") + " de manutenção" : "") + ". Não pode ser desfeito.</p>" +
      (M().ehAtiva(r) ? "<p>Se o equipamento saiu do lugar, marque como retirado: ele sai da lista e o histórico fica.</p>" : ""), botoes);
  }
  /* a data que serve de base à garantia. ⚠ não é `obra.termino` (previsão) nem o fim da execução */
  function informarEntrega() {
    var t = G._atvTela || {}, o = obraDe(t.obraId), m = M(); if (!o) return;
    UI.modal("Entrega da obra", "<p>Dia em que <b>" + esc(o.nome) + "</b> foi entregue ao cliente. As garantias que contam da entrega usam esta data.</p>" + campo("atv-entregaEm", "Entregue em", inp("atv-entregaEm", m.dataOk(o.entregaEm) ? o.entregaEm : "", "", "date"), "Deixe em branco se ainda não foi entregue."), [
      { texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
      { texto: "Salvar", classe: "primary", onClick: function () {
        if (!temModulo("obras") || barrado([o.id])) return;
        var c = el("atv-entregaEm"), d = val("atv-entregaEm");
        if ((c.validity && c.validity.badInput) || (d && !m.dataOk(d))) { UI.toast("Esta data não existe. Confira o dia e o mês.", "erro"); c.focus(); return; }
        var a = obraDe(o.id); if (!a) return;
        a.entregaEm = d;
        if (!Store.salvar(eid(), "obras", a)) { UI.toast("Não consegui gravar: o armazenamento do navegador recusou.", "erro"); return; }
        UI.fecharModal(); UI.toast(d ? "Entrega registrada em " + m.dataBR(d) + "." : "Data de entrega retirada.", "ok"); rerender();
      } }]);
  }

  /* ------------------------------------------------------------ ações e fiação */
  function filtro(c) { return function (d) { if (!G._atvTela) return; G._atvTela[c] = (d && d.value) || ""; rerender(); }; }
  G.registrarAcoes("obras", {
    "atv-abrir": function (d) { G.abrirAtivos(d && d.id); },
    "atv-vencendo": function () { G.abrirAtivos("", { estado: "vencendo" }); },
    "atv-voltar": function () { G._atvTela = null; rerender(); },
    "atv-obra": function (d) { if (!G._atvTela) return; G._atvTela.obraId = (d && d.value) || ""; G._atvTela.pav = ""; rerender(); },
    "atv-estado": filtro("estado"), "atv-cat": filtro("categoria"), "atv-pav": filtro("pav"),
    "atv-limpar": function () { var t = G._atvTela; if (!t) return; t.estado = t.categoria = t.pav = t.busca = ""; rerender(); },
    "atv-tudo": function () { if (G._atvTela) { G._atvTela.tudo = true; rerender(); } },
    "atv-nova": function () { novaFicha(); },
    "atv-ficha": function (d) { abrirFicha(d && d.id); },
    "atv-entrega": function () { informarEntrega(); }
  });
  G.registrarWire("obras", function () {
    if (G._manWire) G._manWire();
    /* ⚠ campo de digitar NÃO leva data-gacao (ver a nota do registrarWire) */
    var b = el("atv-busca"); if (!b) return;
    var espera = null;
    b.oninput = function () {
      clearTimeout(espera);
      espera = setTimeout(function () {
        if (!G._atvTela || !el("atv-busca")) return;
        G._atvTela.busca = b.value; rerender();
        var nb = el("atv-busca"); if (nb) { nb.focus(); nb.setSelectionRange(nb.value.length, nb.value.length); }
      }, 300);
    };
  });

  /* o sino (js/avisos-ui.js): só o que vence nos próximos 60 dias, das obras que a pessoa vê */
  G._atvAvisos = function () {
    if (!G._atvLigado()) return [];
    return preparar(fichas().filter(M().ehAtiva)).filter(function (x) { return x.g.estado === "vencendo"; }).map(function (x) {
      return { id: x.r.id, nome: x.r.nome, obraNome: (x.obra && x.obra.nome) || x.r.obraNome, estado: x.g.estado, ate: x.g.ate, dias: x.g.dias };
    });
  };

  /* para o 3D (js/ativosbim.js) e para a suíte de navegador */
  G._atv = { fichas: fichas, todas: todas, achar: achar, nova: novaFicha, abrir: abrirFicha, podeGravar: podeGravar, barrado: barrado, quem: quem, ENT: ENT, campos: { campo: campo, inp: inp, sel: sel } };
})(typeof window !== "undefined" ? window : this);
