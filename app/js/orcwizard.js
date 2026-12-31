/*RA:d60095858728281645af437f58b283af:fad13e57d71fc613724eb37e1788e36d*/
(function (a) {
"use strict";
function b(h) { return Util.esc(String(h == null ? "" : h)); }
function c(h) { var i = UI.el(h); return i ? i.value : ""; }
function d(h) { var i = UI.el(h); return !!(i && i.checked); }
function e(h) {
var i = document.querySelectorAll('input[name="' + h + '"]');
for (var j = 0; j < i.length; j++) { if (i[j].checked) return i[j].value; }
return "";
}
var f = [
"Concorrência", "Pregão eletrônico", "Pregão presencial", "Tomada de preços",
"Convite", "RDC — Regime Diferenciado de Contratações", "Dispensa de licitação",
"Inexigibilidade", "Chamada pública", "Cotação de preços"
];
var g = {
TIPOS_LICITACAO: f,
_st: null,
_app: null,
abrir: function (h, i) {
this._app = h || a.App;
var j = Orcamento.configPadrao();
var k = 0;
try { k = Bdi.calcular(Bdi.paramsDoModelo("padrao")); } catch (l) {}
this._bdiPadraoCalc = k;
this._st = {
passo: 1,
aoCriar: i || null,
numero: "ORC-" + new Date().getFullYear() + "-" + Math.floor(Math.random() * 9000 + 1000),
nome: "", cliente: "", obra: "", local: "",
categoria: "", prazoEntrega: "", controlarPrazo: false, permitirZerado: false,
memorial: { laudo: true, excel: true, proposta: false },
licitacao: { ativo: false, tipo: "", abertura: "", processo: "", obra: false },
arredondamento: j.arredondamento,
bdiIncidencia: j.bdiIncidencia,
bdiPercentual: k, bdiInicial: k, bdiEraManual: false, bdiManual: false,
encargos: { tipo: "desonerado", horista: 0, mensalista: 0 },
uf: (this._app && this._app._baseUf) || (a.Sinapi ? Sinapi.uf : "") || CONFIG.sinapi.ufPadrao,
competencia: (a.Sinapi ? Sinapi.competencia : "") || CONFIG.sinapi.competenciaPadrao,
basesExtras: []
};
this._render();
},
editarParametros: function (h, i) {
this._app = h || a.App;
var j = Orcamento.garantirConfig(i);
this._st = {
passo: 0, aoCriar: null, orc: i,
numero: i.numero || "", nome: i.nome || "",
cliente: (i.cliente && i.cliente.nome) || "", obra: (i.obra && i.obra.nome) || "",
categoria: j.categoria || "", prazoEntrega: j.prazoEntrega || "", controlarPrazo: !!j.controlarPrazo,
permitirZerado: !!j.permitirZerado,
memorial: {
laudo: !j.memorial || j.memorial.laudo !== false,
excel: !(j.memorial && Number(j.memorial.v) >= 2) || j.memorial.excel !== false,
proposta: !!(j.memorial && j.memorial.proposta)
},
licitacao: {
ativo: !!(j.licitacao && j.licitacao.ativo),
tipo: (j.licitacao && j.licitacao.tipo) || "",
abertura: (j.licitacao && j.licitacao.abertura) || "",
processo: (j.licitacao && j.licitacao.processo) || "",
obra: !!(j.licitacao && j.licitacao.obra === true),
obraInformada: !!(j.licitacao && j.licitacao.obraInformada),
certamepro: !!(j.licitacao && j.licitacao.certamepro),
encargosProposta: (j.licitacao && (j.licitacao.encargosProposta === "sinapi" || j.licitacao.encargosProposta === "empresa")) ? j.licitacao.encargosProposta : "orgao"
},
arredondamento: j.arredondamento,
bdiIncidencia: j.bdiIncidencia,
bdiPercentual: Util.num(i.bdi && i.bdi.percentual),
bdiInicial: Util.num(i.bdi && i.bdi.percentual),
bdiEraManual: !(i.bdi && i.bdi.params),
bdiManual: !(i.bdi && i.bdi.params),
encargos: {
tipo: (j.encargos && j.encargos.tipo) || "desonerado",
horista: Util.num(j.encargos && j.encargos.horista),
mensalista: Util.num(j.encargos && j.encargos.mensalista)
},
uf: i.uf || "", competencia: i.competenciaSinapi || "", basesExtras: []
};
var k = this;
var l = "";
try {
this._st._estados = null; this._st._srv = null;
this._st._p3 = BasesUI.estadoInicial(this._ctx3(), Util.arr(j.basesExcluidas));
this._st._p3.somenteMarcar = true;
l = '<div class="ow-sec"><h4>Bancos de preço neste orçamento</h4>' +
'<div id="ow-p3">' + this._tabela3() + "</div></div>";
} catch (p) { l = ""; }
var m = this._st.encargos.tipo === "desonerado" ? "Desonerado" : "Não desonerado";
var n = '<div class="ow-ctx">' +
'<span><small>Base</small><b>SINAPI' + (this._st.uf ? " · " + b(this._st.uf) : "") + '</b></span>' +
'<span><small>Competência</small><b>' + b(this._st.competencia || "—") + '</b></span>' +
'<span><small>Regime</small><b>' + m + '</b></span>' +
'<span><small>BDI atual</small><b>' + Util.fmtPct(this._st.bdiPercentual) + '</b></span>' +
'<small class="ow-ctx-dica">Estado e competência trocam em ' + (typeof Icones !== 'undefined' ? Icones.get('tabela', 15) : '') + ' Tabelas — aqui ajustam-se os critérios de cálculo.</small></div>';
var o =
'<p class="muted ow-nota" style="margin-top:0">Mudanças aqui <b>recalculam todos os totais</b> deste orçamento — inclusive o que já foi exportado. Confira antes de reemitir a planilha.</p>' +
n +
'<div class="ow-sec"><h4>Dados do orçamento</h4>' + this._corpo1() + "</div>" +
this._corpo2() + l;
UI.modal("" + (typeof Icones !== "undefined" ? Icones.get("ajustes", 15) : "") + " Parâmetros do orçamento", o, [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar", classe: "primary", onClick: function () { k._salvarParametros(); } }
]);
this._injetarCss();
this._bind(1); this._bind(2);
if (l) { try { this._bindTabela3(); } catch (p) {} }
},
_editarEncargosEmpresa: function () {
var h = this._app, i = this._st, j = i && i.orc;
if (!h || typeof h._licEncargosEmpresaEditor !== "function") { UI.toast("Editor da tabela de encargos indisponível nesta tela.", "erro"); return; }
if (!j) { UI.toast("Crie o orçamento primeiro; depois edite a tabela em ⚙ Parâmetros.", "erro"); return; }
var k = document.getElementById("modal-bg");
if (k) { k.id = "modal-bg-pausa"; k.style.display = "none"; }
var l = function () {
UI.fecharModal();
var m = document.getElementById("modal-bg-pausa");
if (m) { m.id = "modal-bg"; m.style.display = ""; }
};
try {
h._licEncargosEmpresaEditor(j, { regime: i.encargos && i.encargos.tipo === "desonerado" ? true : (i.encargos && i.encargos.tipo ? false : null), aoFechar: l });
} catch (m) { l(); UI.toast("Não consegui abrir a tabela de encargos: " + (m && m.message ? m.message : m), "erro"); }
},
_salvarParametros: function () {
if (!this._coletar1() || !this._coletar2()) return;
var h = this._st, i = h.orc, j = this._app;
if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(i)) {
if (typeof UI !== "undefined") UI.toast("Orçamento aprovado não muda — crie uma revisão.", "erro");
return;
}
var k = JSON.stringify(i);
i.numero = h.numero; i.nome = h.nome;
i.cliente = i.cliente || {}; i.cliente.nome = h.cliente;
i.obra = i.obra || {}; i.obra.nome = h.obra;
i.desonerado = (h.encargos.tipo === "desonerado");
i.bdi = i.bdi || {}; i.bdi.percentual = h.bdiPercentual;
if (h.bdiManual) { i.bdi.modeloId = "manual"; i.bdi.params = null; }
var l = Orcamento.garantirConfig(i);
l.categoria = h.categoria; l.prazoEntrega = h.prazoEntrega; l.controlarPrazo = !!h.controlarPrazo;
l.memorial = { v: 2, laudo: !!h.memorial.laudo, excel: !!h.memorial.excel, proposta: !!h.memorial.proposta };
l.permitirZerado = h.permitirZerado;
l.arredondamento = h.arredondamento; l.bdiIncidencia = h.bdiIncidencia;
l.encargos = { tipo: h.encargos.tipo, horista: h.encargos.horista, mensalista: h.encargos.mensalista };
var m = (l.licitacao && typeof l.licitacao === "object") ? l.licitacao : {};
if (a.Licitacao && Licitacao.mesclarParametros) {
l.licitacao = Licitacao.mesclarParametros(m, h.licitacao);
} else {
var n = {};
for (var o in m) { if (Object.prototype.hasOwnProperty.call(m, o)) n[o] = m[o]; }
n.ativo = !!h.licitacao.ativo;
n.tipo = h.licitacao.ativo ? h.licitacao.tipo : "";
n.abertura = h.licitacao.ativo ? h.licitacao.abertura : "";
n.processo = h.licitacao.ativo ? h.licitacao.processo : "";
l.licitacao = n;
}
if (h._p3 && UI.el("ow-p3")) {
this._lerTabela3();
l.basesExcluidas = BasesUI.coletar(h._p3, this._ctx3()).excluir;
}
var p = Store.salvarOrcamento(Auth.empresaId(), i);
if (!p) {
try {
if (j && typeof j._iaRestaurar === "function") j._iaRestaurar(i, k);
else { var q = JSON.parse(k), r; for (r in i) if (Object.prototype.hasOwnProperty.call(i, r)) delete i[r]; for (r in q) if (Object.prototype.hasOwnProperty.call(q, r)) i[r] = q[r]; }
} catch (u) {}
var s = Store.ultimaRecusa, t;
if (s && j && typeof j._recadoRecusa === "function") {
t = j._recadoRecusa(s, { rotulo: "parâmetros do orçamento" });
UI.toast(t, "erro", (typeof j._msRecado === "function") ? j._msRecado(t) : 12000);
try { if (typeof j._relerAberto === "function") j._relerAberto("recusa"); } catch (u) {}
} else {
t = "Parâmetros NÃO salvos: o armazenamento deste aparelho recusou (cheio?). Os totais continuam como estavam — faça 💾 Backup e veja o que ocupa espaço em 🗂 Tabelas › Saúde do armazenamento.";
UI.toast(t, "erro", 10000);
}
return;
}
UI.fecharModal();
if (j) { j.orcAtual = i; j.render(); }
UI.toast("Parâmetros salvos — totais recalculados (" + Arred.rotulo(l.arredondamento).toLowerCase() + ").", "ok");
this._st = null;
},
_gravarNoVivo: function (h, i) {
var j = Auth.empresaId(), k = this._app || a.App, l = h && h.id;
var m = null;
try { m = l ? Store.obterOrcamento(j, l) : null; } catch (r) { m = null; }
if (!m) return { ok: false, sumiu: true, alvo: null, recusa: null };
var n = String(m.atualizadoEm || "");
var o = (k && k.orcAtual && k.orcAtual.id === l) ? k.orcAtual : null;
var p = (o && String(o.atualizadoEm || "") === n) ? o
: (String(h.atualizadoEm || "") === n ? h : m);
i(p);
var q = Store.salvarOrcamento(j, p);
if (q && o && p !== o) { try { if (typeof k._relerAberto === "function") k._relerAberto("gravador"); } catch (r) {} }
return { ok: !!q, sumiu: false, alvo: p, recusa: q ? null : Store.ultimaRecusa };
},
_trilha: function (h) {
var i = ["Dados do orçamento", "Configurações de cálculo", "Bases de preços"];
var j = '<div class="ow-trilha">';
for (var k = 1; k <= 3; k++) {
var l = k < h ? "ok" : (k === h ? "on" : "");
j += '<div class="ow-step ' + l + '"><span class="n">' + (k < h ? "✓" : k) + "</span><b>" + i[k - 1] + "</b></div>";
}
return j + "</div>";
},
_html1: function () { return this._trilha(1) + this._corpo1(); },
_corpo1: function () {
var h = this._st;
var i = ['<option value="">— selecione —</option>'].concat(
Orcamento.CATEGORIAS_OBRA.map(function (k) {
return '<option value="' + b(k) + '"' + (h.categoria === k ? " selected" : "") + ">" + b(k) + "</option>";
})).join("");
var j = f.map(function (k) {
return '<option value="' + b(k) + '"' + (h.licitacao.tipo === k ? " selected" : "") + ">" + b(k) + "</option>";
}).join("");
return '<div class="row"><div class="field"><label>Código do orçamento</label><input id="ow-numero" value="' + b(h.numero) + '"></div>' +
'<div class="field"><label>Prazo de entrega</label><input id="ow-prazo" type="date" value="' + b(h.prazoEntrega) + '">' +
'<label class="ow-check" style="margin-top:6px;font-size:12px"><input type="checkbox" id="ow-controlar-prazo"' +
(h.controlarPrazo ? " checked" : "") + '> Acompanhar este prazo na lista de orçamentos</label>' +
'</div></div>' +
'<div class="field"><label>Descrição do orçamento *</label><input id="ow-nome" value="' + b(h.nome) + '" placeholder="Ex.: Reforma da Escola Municipal — Bloco A"></div>' +
'<div class="row"><div class="field"><label>Cliente</label><input id="ow-cliente" value="' + b(h.cliente) + '" placeholder="Nome do contratante"></div>' +
'<div class="field"><label>Obra / Local</label><input id="ow-obra" value="' + b(h.obra) + '" placeholder="Ex.: Bairro Centro"></div></div>' +
'<div class="field"><label>Categoria da obra</label><select id="ow-categoria">' + i + "</select></div>" +
(typeof MorUI !== "undefined" ? MorUI.campoTipoSeAtivo(h.morTipologia || "") : "") +
'<label class="ow-check"><input type="checkbox" id="ow-zerado"' + (h.permitirZerado ? " checked" : "") + '> ' +
"<span>Permitir insumos com preço zerado <small>(itens sem preço na base entram com R$ 0,00 em vez de bloquear o lançamento)</small></span></label>" +
'<label class="ow-check"><input type="checkbox" id="ow-mem-laudo"' + (h.memorial.laudo ? " checked" : "") + '> ' +
"<span>Memória de cálculo no <b>laudo</b> <small>(justificativa das quantidades e dos coeficientes)</small></span></label>" +
'<label class="ow-check"><input type="checkbox" id="ow-mem-excel"' + (h.memorial.excel ? " checked" : "") + '> ' +
"<span>Memória de cálculo no <b>Excel</b> <small>(coluna ao lado do item na Analítica + aba própria com a justificativa dos coeficientes)</small></span></label>" +
'<label class="ow-check"><input type="checkbox" id="ow-mem-proposta"' + (h.memorial.proposta ? " checked" : "") + '> ' +
"<span>Memória de cálculo na <b>proposta comercial</b> <small>(pense duas vezes: expõe a sua conta ao cliente)</small></span></label>" +
'<label class="ow-check"><input type="checkbox" id="ow-lic"' + (h.licitacao.ativo ? " checked" : "") + '> ' +
"<span><b>Este orçamento é para LICITAÇÃO</b> <small>(os dados abaixo saem no cabeçalho da planilha e do laudo)</small></span></label>" +
'<div id="ow-licbox" class="ow-box"' + (h.licitacao.ativo ? "" : ' style="display:none"') + ">" +
'<div class="field"><label>Modalidade / tipo</label><select id="ow-lic-tipo"><option value="">— selecione —</option>' + j + "</select></div>" +
'<div class="row"><div class="field"><label>Data e hora da abertura</label><input id="ow-lic-abertura" type="datetime-local" value="' + b(h.licitacao.abertura) + '"></div>' +
'<div class="field"><label>Nº do processo / edital</label><input id="ow-lic-processo" value="' + b(h.licitacao.processo) + '" placeholder="Ex.: 001/2026"></div></div>' +
'<label class="ow-check"><input type="checkbox" id="ow-lic-obra"' + (h.licitacao.obra ? " checked" : "") + "> " +
"<span><b>Obra ou serviço de engenharia (limites de 75%/85%)</b> <small>(Lei 14.133/2021, art. 59, §§ 4º e 5º: abaixo de 75% do valor orçado pela Administração a proposta é considerada inexequível; abaixo de 85%, o vencedor presta garantia adicional. Desmarcado, esses limites não são aplicados.)</small></span></label>" +
(h.licitacao.certamepro && !h.licitacao.obraInformada
? '<small class="ow-hint" id="ow-lic-obra-hint">O pacote do certame não informou se o objeto é obra ou serviço de engenharia — por isso a caixa está desmarcada e os limites não estão sendo aplicados. Marque se for.</small>' : "") +
'<div class="field"><label>Encargos sociais na proposta</label><select id="ow-lic-enc">' +
'<option value="orgao"' + (h.licitacao.encargosProposta === "orgao" || !h.licitacao.encargosProposta ? " selected" : "") + ">Tabela do edital; sem ela, a da empresa ou a SINAPI oficial</option>" +
'<option value="sinapi"' + (h.licitacao.encargosProposta === "sinapi" ? " selected" : "") + ">SINAPI oficial da UF (regime do orçamento)</option>" +
'<option value="empresa"' + (h.licitacao.encargosProposta === "empresa" ? " selected" : "") + ">Tabela da empresa (cadastro por CNPJ)</option></select>" +
'<small class="ow-hint">A tabela de encargos da proposta é da empresa licitante. Só a seção de encargos do documento muda; a planilha e as composições seguem iguais.</small> ' +
'<button type="button" class="btn ghost sm" id="ow-lic-enc-edit">Editar tabela de encargos da empresa</button></div>' +
"</div>";
},
_coletar1: function () {
var h = this._st;
h.numero = c("ow-numero").trim();
h.nome = c("ow-nome").trim();
h.cliente = c("ow-cliente").trim();
h.obra = c("ow-obra").trim();
h.categoria = c("ow-categoria");
if (typeof MorUI !== "undefined" && document.getElementById("mor-tipologia")) h.morTipologia = MorUI.lerTipoDoAssistente();
h.prazoEntrega = c("ow-prazo");
h.controlarPrazo = d("ow-controlar-prazo");
h.permitirZerado = d("ow-zerado");
h.memorial = { laudo: d("ow-mem-laudo"), excel: d("ow-mem-excel"), proposta: d("ow-mem-proposta") };
var i = h.licitacao || {};
h.licitacao = {
ativo: d("ow-lic"),
tipo: c("ow-lic-tipo"),
abertura: c("ow-lic-abertura"),
processo: c("ow-lic-processo").trim(),
obra: d("ow-lic-obra"),
encargosProposta: c("ow-lic-enc") || "orgao",
obraInformada: !!i.obraInformada,
certamepro: !!i.certamepro
};
if (!h.nome) { UI.toast("Dê uma descrição ao orçamento para continuar.", "erro"); return false; }
return true;
},
_html2: function () { return this._trilha(2) + this._corpo2(); },
_corpo2: function () {
var h = this._st;
var i = Arred.MODOS.map(function (l) {
return '<label class="ow-radio' + (h.arredondamento === l.id ? " on" : "") + '">' +
'<input type="radio" name="ow-arred" value="' + b(l.id) + '"' + (h.arredondamento === l.id ? " checked" : "") + "> " +
"<span>" + b(l.rotulo) + (l.selo ? ' <i class="ow-selo">' + b(l.selo) + "</i>" : "") + "</span></label>";
}).join("");
var j = Arred.INCIDENCIAS.map(function (l) {
return '<label class="ow-radio' + (h.bdiIncidencia === l.id ? " on" : "") + '">' +
'<input type="radio" name="ow-inc" value="' + b(l.id) + '"' + (h.bdiIncidencia === l.id ? " checked" : "") + "> " +
"<span>" + b(l.rotulo) + (l.selo ? ' <i class="ow-selo">' + b(l.selo) + "</i>" : "") + "</span></label>";
}).join("");
var k = h.encargos.tipo === "desonerado";
return '<div class="ow-sec"><h4>Arredondamento</h4>' +
'<p class="muted ow-nota">Define como cada valor é fechado em 2 casas. Em obra pública o TCU manda <b>truncar</b> — arredondar para cima já rendeu impugnação por centavo no preço unitário.</p>' +
i + "</div>" +
'<div class="ow-sec"><h4>Encargos sociais</h4>' +
'<div class="ow-radio-lin">' +
'<label class="ow-radio' + (k ? " on" : "") + '"><input type="radio" name="ow-enc" value="desonerado"' + (k ? " checked" : "") + "> <span>Desonerado</span></label>" +
'<label class="ow-radio' + (!k ? " on" : "") + '"><input type="radio" name="ow-enc" value="nao_desonerado"' + (!k ? " checked" : "") + "> <span>Não desonerado</span></label>" +
"</div>" +
'<div class="row"><div class="field"><label>Horista (%)</label><input id="ow-enc-h" type="number" step="0.01" value="' + b(h.encargos.horista || "") + '" placeholder="Ex.: 84,45"></div>' +
'<div class="field"><label>Mensalista (%)</label><input id="ow-enc-m" type="number" step="0.01" value="' + b(h.encargos.mensalista || "") + '" placeholder="Ex.: 45,52"></div></div>' +
'<p class="muted ow-nota">Este bloco é <b>declaratório</b>: o regime e os percentuais saem no cabeçalho da planilha, do laudo e da proposta (a Lei 14.133 exige a declaração), mas <b>não recalculam</b> os preços da base. Para orçar com preços desonerados, filtre por “Desonerado” na busca de composições ao lançar os itens.</p></div>' +
'<div class="ow-sec"><h4>BDI</h4>' +
'<div class="field" style="max-width:220px"><label>BDI (%)</label><input id="ow-bdi" type="number" step="0.01" value="' + b(h.bdiPercentual) + '"></div>' +
'<p class="muted ow-nota">Onde o BDI incide:</p>' + j +
'<p class="muted ow-nota">Depois, na aba <b>BDI</b>, dá para abrir a fórmula do Acórdão TCU 2.622/2013 (AC, S, R, G, DF, L, I) e conferir se o percentual está dentro da faixa do tipo de obra.</p></div>';
},
_coletar2: function () {
var h = this._st;
h.arredondamento = Arred.normalizar(e("ow-arred"));
h.bdiIncidencia = Arred.normalizarIncidencia(e("ow-inc"));
h.encargos = {
tipo: e("ow-enc") === "nao_desonerado" ? "nao_desonerado" : "desonerado",
horista: Util.numMaquina(c("ow-enc-h")),
mensalista: Util.numMaquina(c("ow-enc-m"))
};
var i = String(c("ow-bdi") || "").trim();
if (!i) { UI.toast("Informe o BDI (%). Se quiser mesmo orçar sem BDI, digite 0.", "erro"); return false; }
var j = Util.numMaquina(i);
if (j < 0 || j > 200) { UI.toast("BDI fora do intervalo aceitável (0 a 200%).", "erro"); return false; }
h.bdiPercentual = j;
h.bdiManual = h.bdiEraManual || (Math.abs(j - Util.num(h.bdiInicial)) > 0.005);
return true;
},
_ctx3: function () {
var h = this._st, i = {};
try {
(Bases.lista() || []).forEach(function (l) {
i[l.fonte] = { competencia: l.competencia, uf: l.uf, total: l.total, sel: l.sel || null };
});
} catch (l) {}
var j = (h._estados || []).map(function (l) { return { v: l.uf, r: l.uf + (l.competencia ? " · " + BasesCat.fmtVersao(l.competencia) : "") }; });
if (!j.length && h.uf) j = [{ v: h.uf, r: h.uf }];
var k = h._srv || {};
return {
instaladas: i,
servidor: k,
historico: (typeof App !== "undefined" && App._basesHistorico) || null,
estados: j,
sicroUfs: (k.sicroUfs || []).map(function (l) { return { v: l, r: l }; }),
sinapiDesUfs: (k.sinapiDesoneradaUfs || []).map(function (l) { return { v: l, r: l }; })
};
},
_html3: function () {
var h = this._st;
if (!h._p3) {
var i = [];
try { i = Util.arr((h.orc && h.orc.config && h.orc.config.basesExcluidas) || h.basesExcluidas || []); } catch (j) {}
h._p3 = BasesUI.estadoInicial(this._ctx3(), i);
}
return this._trilha(3) +
'<p class="muted ow-nota" style="margin-top:0">Marque os bancos que <b>este orçamento</b> pode usar para lançar itens (busca de itens, Escopo Inteligente e Parede-Cebola). ' +
'Regime declarado no passo anterior: <b>' + (h.encargos.tipo === "desonerado" ? "desonerado" : "não desonerado") + "</b>.</p>" +
'<div id="ow-p3">' + this._tabela3() + "</div>";
},
_tabela3: function () {
var h = [];
try { h = Bases.lista() || []; } catch (i) {}
return BasesUI.tabela(this._st._p3, this._ctx3(), h);
},
_redesenhar3: function () {
var h = UI.el("ow-p3"); if (!h) return;
h.innerHTML = this._tabela3();
this._bindTabela3();
},
_normComp: function (h) {
h = String(h == null ? "" : h).trim();
try { if (a.Atualizacao && Atualizacao._normComp) return Atualizacao._normComp(h); } catch (j) {}
var i = h.match(/^(\d{2})[\/\-](\d{4})$/);
return i ? (i[2] + "-" + i[1]) : h;
},
_popularComp: function (h, i) {
var j = UI.el("ow-comp"); if (!j) return;
var k = this, l = this._st;
var m = "";
try { m = ((this._app && this._app._baseUf) || (a.Sinapi ? Sinapi.uf : "") || "").toUpperCase(); } catch (v) {}
var n = String(i || l.uf || "").toUpperCase();
var o = "";
try { o = (a.Sinapi && Sinapi.competencia) || ""; } catch (v) {}
var p = (l._compEscolhida && n === String(l._compEscolhidaUf || "").toUpperCase()) ? l._compEscolhida : "";
var q = p || ((n && n === m && o) ? o : (h || l.competencia || ""));
var r = this._competenciasDisponiveis(q, n);
var s = q || r[0] || "";
var t = false;
r.forEach(function (v) { if (k._normComp(v) === k._normComp(s)) t = true; });
if (!t && s) r.unshift(s);
j.innerHTML = r.map(function (v) {
var w = (typeof BasesCat !== "undefined") ? BasesCat.fmtVersao(v) : v;
return '<option value="' + b(v) + '"' + (k._normComp(v) === k._normComp(s) ? " selected" : "") + ">" + b(w || v) + "</option>";
}).join("");
j.value = s;
l.competencia = s;
var u = UI.el("ow-comp-hint");
if (u) {
u.innerHTML = r.length > 1
? "Competências instaladas neste computador. A base da competência escolhida é carregada ao criar."
: "Só esta competência está instalada. Para orçar em outra data-base, baixe a versão em <b>" + (typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas</b>.";
}
},
_competenciasDisponiveis: function (h, i) {
var j = this, k = {}, l = [];
function m(o) {
o = String(o || "").trim(); if (!o) return;
var p = j._normComp(o);
if (!k[p]) { k[p] = 1; l.push(o); }
}
m(h);
try { if (a.Sinapi && Sinapi.competencia) m(Sinapi.competencia); } catch (o) {}
try { m(CONFIG.sinapi.competenciaPadrao); } catch (o) {}
try {
(Bases.lista() || []).forEach(function (o) { if (String(o.fonte).toUpperCase() === "SINAPI") m(o.competencia); });
} catch (o) {}
try {
var n = a.App;
if (n && n.competenciasDaUf) n.competenciasDaUf(i).forEach(m);
} catch (o) {}
l.sort(function (o, p) {
var q = j._normComp(o), r = j._normComp(p);
return q < r ? 1 : (q > r ? -1 : 0);
});
return l;
},
_lerTabela3: function () {
var h = this._st; if (!h._p3) return;
var i = document.querySelectorAll("#ow-p3 [data-base]");
for (var j = 0; j < i.length; j++) {
var k = BasesUI.linhaDe(h._p3, i[j].getAttribute("data-base"));
if (k) k.marcada = !!i[j].checked;
}
var l = document.querySelectorAll("#ow-p3 [data-eixo]");
for (var m = 0; m < l.length; m++) {
var n = l[m].getAttribute("data-eixo-base");
if (n === "SINAPI") continue;
var o = BasesUI.linhaDe(h._p3, n);
if (o) { o.sel = o.sel || {}; o.sel[l[m].getAttribute("data-eixo")] = l[m].value; }
}
},
_coletar3: function () {
var h = this._st;
this._lerTabela3();
h.uf = (c("ow-uf") || h.uf || "").toUpperCase();
var i = c("ow-comp"); if (i) h.competencia = i;
var j = BasesUI.coletar(h._p3, this._ctx3());
h.basesExtras = j.usar.map(function (k) { return k.catId; });
h.basesUsar = j.usar;
h.basesExcluidas = j.excluir;
h._basesTocado = true;
return true;
},
_render: function () {
var h = this, i = this._st, j = i.passo;
var k = j === 1 ? this._html1() : (j === 2 ? this._html2() : this._html3());
var l = [];
if (j > 1) l.push({ texto: "‹ Voltar", classe: "ghost", onClick: function () { h._ir(-1); } });
else l.push({ texto: "Cancelar", classe: "ghost", onClick: function () {
if (UI.temTrabalhoNaoSalvo() && !window.confirm("Descartar este orçamento e perder o que foi preenchido?")) return;
UI.fecharModal();
} });
l.push(j < 3
? { texto: "Avançar ›", classe: "primary", onClick: function () { h._ir(1); } }
: { texto: "" + (typeof Icones !== "undefined" ? Icones.get("check", 15) : "") + " Criar orçamento", classe: "primary", onClick: function () { h._criar(); } });
UI.modal("Novo orçamento — passo " + j + " de 3", k, l);
if (j === 3) { var m = document.querySelector("#modal-bg .modal"); if (m) m.style.maxWidth = "980px"; }
UI.modalSujo(function () { return j > 1; });
this._injetarCss();
this._bind(j);
},
_ir: function (h) {
var i = this._st;
if (h > 0) {
if (i.passo === 1 && !this._coletar1()) return;
if (i.passo === 2 && !this._coletar2()) return;
} else {
if (i.passo === 2) { try { this._coletar2(); } catch (j) {} }
if (i.passo === 3) { try { this._coletar3(); } catch (j) {} }
}
i.passo = Math.max(1, Math.min(3, i.passo + h));
this._render();
},
_bind: function (h) {
var i = this;
if (h === 1) {
var j = UI.el("ow-lic");
if (j) j.addEventListener("change", function () {
var p = UI.el("ow-licbox"); if (p) p.style.display = j.checked ? "" : "none";
});
var k = UI.el("ow-lic-enc-edit");
if (k) k.addEventListener("click", function () { i._editarEncargosEmpresa(); });
var l = UI.el("ow-nome"); if (l) l.focus();
}
if (h === 2) {
["ow-arred", "ow-inc", "ow-enc"].forEach(function (p) {
var q = document.querySelectorAll('input[name="' + p + '"]');
for (var r = 0; r < q.length; r++) {
q[r].addEventListener("change", function () {
for (var s = 0; s < q.length; s++) {
var t = q[s].parentNode;
if (t && t.classList) t.classList.toggle("on", q[s].checked);
}
});
}
});
}
if (h === 3) {
var m = this, n = this._app, o = this._st;
this._bindTabela3();
if (n && n._carregarEstados && !o._estados) {
n._carregarEstados().then(function (p) {
if (!UI.el("ow-p3")) return;
if (!p || !p.length) {
p = ["AC", "AL", "AM", "AP", "BA", "CE", "DF", "ES", "GO", "MA", "MG", "MS", "MT", "PA", "PB", "PE", "PI", "PR", "RJ", "RN", "RO", "RR", "RS", "SC", "SE", "SP", "TO"].map(function (q) { return { uf: q }; });
}
o._estados = p;
m._redesenhar3();
}).catch(function () {});
}
if (typeof App !== "undefined" && !App._basesHistorico && !o._histPedido && App._carregarHistoricoBases) {
o._histPedido = true;
App._carregarHistoricoBases().then(function (p) { if (p && UI.el("ow-p3")) m._redesenhar3(); }).catch(function () {});
}
if (!o._srv && typeof Atualizacao !== "undefined" && Atualizacao.statusServidor) {
Atualizacao.statusServidor().then(function (p) {
if (!UI.el("ow-p3") || !p) return;
o._srv = p;
m._redesenhar3();
}).catch(function () { o._srv = {}; });
}
}
},
_bindTabela3: function () {
var h = this, i = this._st, j = UI.el("ow-p3");
if (!j) return;
var k = j.querySelectorAll("[data-base]");
for (var l = 0; l < k.length; l++) {
k[l].addEventListener("change", function () {
var s = this.getAttribute("data-base");
var t = j.querySelector('tr[data-lin="' + s + '"]');
if (t) t.classList.toggle("p3-on", this.checked);
var u = j.querySelectorAll('[data-eixo-base="' + s + '"]');
for (var v = 0; v < u.length; v++) { if (u[v].id !== "ow-uf") u[v].disabled = !this.checked; }
h._lerTabela3();
h._plano3();
});
}
var m = j.querySelectorAll("[data-eixo]");
for (var n = 0; n < m.length; n++) {
m[n].addEventListener("change", function () { h._lerTabela3(); });
}
var o = j.querySelector("[data-p3-toggle]");
if (o) o.addEventListener("click", function () {
h._lerTabela3();
i._p3.mostrarAusentes = !i._p3.mostrarAusentes;
h._redesenhar3();
});
var p = UI.el("ow-uf");
if (p && i._estados && i._estados.length) {
var q = i.uf;
p.innerHTML = i._estados.map(function (s) {
return '<option value="' + b(s.uf) + '"' + (s.uf === q ? " selected" : "") + ">" + b(s.uf) + (s.competencia ? " · " + b(BasesCat.fmtVersao(s.competencia)) : "") + "</option>";
}).join("");
p.value = q;
p.addEventListener("change", function () {
i.uf = p.value.toUpperCase();
var s = null;
for (var t = 0; t < i._estados.length; t++) { if (i._estados[t].uf === p.value) s = i._estados[t]; }
h._popularComp(s && s.competencia, p.value);
});
}
this._popularComp(this._st.competencia, this._st.uf);
var r = UI.el("ow-comp");
if (r) r.addEventListener("change", function () {
i.competencia = r.value;
i._compEscolhida = r.value;
i._compEscolhidaUf = String(i.uf || "").toUpperCase();
});
this._plano3();
},
_plano3: function () {
var h = UI.el("ow-p3"); if (!h) return;
var i = BasesUI.plano(this._st._p3, this._ctx3());
var j = h.querySelector(".p3-plano");
if (!i.baixar.length) { if (j) j.parentNode.removeChild(j); return; }
var k = "Ao criar, o app vai instalar " + i.baixar.length + (i.baixar.length === 1 ? " banco" : " bancos") +
(i.mb ? " (~" + String(i.mb).replace(".", ",") + " MB)" : "") + ": " + i.baixar.join(", ") + ".";
if (!j) {
j = document.createElement("p");
j.className = "p3-plano";
h.appendChild(j);
}
j.textContent = k;
},
_criar: function () {
var h = (typeof Auth !== "undefined" && Auth.orcNovoRestrito) ? Auth.orcNovoRestrito() : "";
if (h) { UI.toast(h, "erro", 10000); return; }
if (!this._coletar3()) return;
var i = this._st, j = this, k = this._app;
var l = Orcamento.novo({ numero: i.numero, nome: i.nome, cliente: i.cliente, obra: i.obra });
l.uf = i.uf || l.uf;
l.competenciaSinapi = i.competencia || l.competenciaSinapi;
l.desonerado = (i.encargos.tipo === "desonerado");
l.bdi.percentual = i.bdiPercentual;
if (i.bdiManual) { l.bdi.modeloId = "manual"; l.bdi.params = null; }
l.config = {
categoria: i.categoria,
prazoEntrega: i.prazoEntrega,
controlarPrazo: !!i.controlarPrazo,
memorial: { v: 2, laudo: !!i.memorial.laudo, excel: !!i.memorial.excel, proposta: !!i.memorial.proposta },
arredondamento: i.arredondamento,
bdiIncidencia: i.bdiIncidencia,
encargos: { tipo: i.encargos.tipo, horista: i.encargos.horista, mensalista: i.encargos.mensalista },
permitirZerado: i.permitirZerado,
licitacao: {
ativo: !!i.licitacao.ativo,
tipo: i.licitacao.ativo ? i.licitacao.tipo : "",
abertura: i.licitacao.ativo ? i.licitacao.abertura : "",
processo: i.licitacao.ativo ? i.licitacao.processo : "",
obra: i.licitacao.obra === true,
obraInformada: i.licitacao.obra === true,
encargosProposta: i.licitacao.encargosProposta
},
bases: [{ fonte: "SINAPI", uf: i.uf, competencia: i.competencia }].concat(
i.basesExtras.map(function (p) {
var q = null;
try { q = (Bases.lista() || []).filter(function (r) { return r.fonte === p; })[0]; } catch (r) {}
return { fonte: p, uf: (q && q.uf) || "", competencia: (q && q.competencia) || "" };
})),
basesExcluidas: i.basesExcluidas || [],
basesV2: {
v: 1,
principal: { catId: "SINAPI", uf: i.uf, competencia: i.competencia, confirmado: false },
extras: (i.basesUsar || []).map(function (p) {
return { catId: p.catId, sel: p.sel || null, confirmado: false };
})
}
};
Orcamento.garantirConfig(l);
try {
if (typeof Aprovacao !== "undefined" && Aprovacao.carimbarAutor) {
Aprovacao.carimbarAutor(l, (Auth.usuario && Auth.usuario()) || {});
}
} catch (p) {}
if (typeof MorUI !== "undefined" && i.morTipologia) { try { MorUI.aoCriarOrcamento(l, i.morTipologia); } catch (p) {} }
Store.salvarOrcamento(Auth.empresaId(), l);
UI.fecharModal();
var m = Date.now(), n = null;
try { n = this._resolverDivergencias(l, i) || []; } catch (p) { n = false; }
var o = function () { j._criarFim(l, i, n); };
if (k && typeof k._aposDialogo === "function") k._aposDialogo(m, o); else o();
},
_criarFim: function (h, i, j) {
var k = this, l = this._app;
this._instalarMarcadas(h, i, j);
if (i.aoCriar) { try { i.aoCriar(h); } catch (u) {} }
if (l) {
l.orcAtual = h; l.tela = "editor"; l.aba = "planilha"; l.view = "orcamentos";
l.render();
if (!i.aoCriar && !Util.arr(h.etapas).length && l.addEtapa) {
setTimeout(function () {
if (l.tela !== "editor" || l.view !== "orcamentos" || l.orcAtual !== h) return;
if (Util.arr(h.etapas).length) return;
if (document.getElementById("modal-bg")) return;
try { l.addEtapa(); } catch (u) {}
}, 240);
}
var m = (l._baseUf || (a.Sinapi ? Sinapi.uf : "") || "").toUpperCase();
var n = (a.Sinapi && Sinapi.competencia) || "";
var o = !!(h.uf && h.uf !== m);
var p = !!(h.competenciaSinapi && n && this._normComp(h.competenciaSinapi) !== this._normComp(n));
if ((o || p) && l.trocarBaseSinapi) {
var q = h.uf || m, r = h.competenciaSinapi || "";
var s = h.id;
h.uf = m || h.uf;
h.competenciaSinapi = n || h.competenciaSinapi;
Store.salvarOrcamento(Auth.empresaId(), h);
l.trocarBaseSinapi(q, p ? r : "", function (u) {
var v = (l._baseUf || (a.Sinapi ? Sinapi.uf : "") || "").toUpperCase();
var w = (l.orcAtual && l.orcAtual.id === s) ? l.orcAtual : h;
if (u && v === q) {
var x = (a.Sinapi && Sinapi.competencia) || "";
var y = k._gravarNoVivo(h, function (z) {
z.uf = q;
if (x) z.competenciaSinapi = x;
});
if (!y.ok) {
UI.toast("A base de " + q + " carregou, mas o orçamento NÃO foi atualizado para declará-la: " +
(y.sumiu ? "ele não está mais neste aparelho (excluído em outra janela?)." :
(y.recusa ? "não consegui conferir o que está gravado — recarregue o app (F5) e troque em Tabelas." : "o armazenamento deste aparelho recusou (cheio?).")) +
" Ele continua declarando " + (w.uf || "—") + " · " + (w.competenciaSinapi || "—") + ".", "erro", 12000);
}
} else {
UI.toast("Não deu para carregar a base de " + q + (p ? " · " + r : "") +
". O orçamento continua em " + (w.uf || "—") + " · " + (w.competenciaSinapi || "—") +
" — troque em " + (typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas quando quiser.", "erro");
}
if (l.tela === "editor") (l.renderFundo || l.render).call(l);
});
}
}
var t = Arred.ehPadraoTcu(h.config.arredondamento) ? " (padrão do TCU)" : "";
UI.toast("Orçamento criado — " + Arred.rotulo(h.config.arredondamento).toLowerCase() + t + ".", "ok");
if (k._st === i) k._st = null;
},
_divergencias: function (h) {
var i = [];
try {
var j = {};
(Bases.lista() || []).forEach(function (k) { j[k.fonte] = k; });
(h.basesUsar || []).forEach(function (k) {
var l = j[k.catId]; if (!l || !k.sel) return;
var m = l.sel || null;
if (!m) return;
var n = false;
Object.keys(k.sel).forEach(function (o) { if (String(k.sel[o]) !== String(m[o])) n = true; });
if (n) i.push({ catId: k.catId, pedida: k.sel, instalada: m });
});
} catch (k) {}
return i;
},
_quemUsa: function (h, i) {
var j = [];
try {
var k = Store.listarOrcamentos(Auth.empresaId()) || [];
var l = (typeof Auth !== "undefined" && Auth.filtrarOrcamentos) ? Auth.filtrarOrcamentos(k) : k, m = {};
l.forEach(function (n) { if (n) m[String(n.id)] = 1; });
k.forEach(function (n) {
if (!n || n.id === i) return;
var o = n.config && n.config.basesV2;
var p = false;
if (o && o.extras) o.extras.forEach(function (q) { if (String(q.catId) === String(h)) p = true; });
if (!p) {
Util.arr(n.config && n.config.bases).forEach(function (q) { if (String(q.fonte).toUpperCase() === String(h).toUpperCase()) p = true; });
}
if (p) j.push(m[String(n.id)] === 1 ? (n.numero || n.nome || n.id) : "(orçamento de obra fora do seu acesso)");
});
} catch (n) {}
return j;
},
_resolverDivergencias: function (h, i) {
var j = this._divergencias(i);
if (!j.length) return;
var k = this;
j.forEach(function (l) {
var m = BasesCat.get(l.catId);
var n = function (r) {
var s = [];
Object.keys(r).forEach(function (t) {
var u = r[t];
(m.eixos || []).forEach(function (v) {
if (v.id !== t) return;
(v.opcoes || []).forEach(function (w) { if (String(w.v) === String(u)) u = w.r; });
});
s.push(u);
});
return s.join(" · ");
};
var o = k._quemUsa(l.catId, h.id);
var p = "A " + m.nome + " já está instalada como “" + n(l.instalada) + "” e este orçamento pediu “" + n(l.pedida) + "”.\n\n" +
"Só existe uma cópia de cada banco no aplicativo — trocar muda o preço para " +
(o.length ? "os " + o.length + " outros orçamentos que usam esta base:\n  " + o.slice(0, 8).join("\n  ") + (o.length > 8 ? "\n  …e mais " + (o.length - 8) : "") : "qualquer outro orçamento que venha a usá-la") + "\n\n" +
"OK = trocar para “" + n(l.pedida) + "”\nCancelar = manter “" + n(l.instalada) + "” (este orçamento passa a declarar essa)";
if (window.confirm(p)) {
l.trocar = true;
} else {
(i.basesUsar || []).forEach(function (r) { if (r.catId === l.catId) r.sel = l.instalada; });
var q = h.config && h.config.basesV2;
if (q && q.extras) q.extras.forEach(function (r) { if (r.catId === l.catId) r.sel = l.instalada; });
}
});
return j.filter(function (l) { return l.trocar; });
},
_instalarMarcadas: function (h, i, j) {
var k = [];
try {
var l = {};
if (j === false) return;
((j && typeof j.length === "number") ? j : (this._resolverDivergencias(h, i) || [])).forEach(function (q) { l[q.catId] = 1; });
var m = this._ctx3();
(i.basesUsar || []).forEach(function (q) {
var r = BasesCat.get(q.catId); if (!r) return;
var s = BasesCat.avaliar(r, m);
if (s.podeUsar && (!s.instalada || l[q.catId])) k.push(q);
});
} catch (q) { return; }
if (!k.length) { this._selarBases(h, i); return; }
var n = this, o = [], p = [];
UI.toast("Instalando " + k.length + (k.length === 1 ? " banco" : " bancos") + " de preço…", "ok");
k.reduce(function (q, r) {
return q.then(function () {
var s = BasesCat.get(r.catId);
return Bases.instalar(r.catId, r.sel, { pesoMb: s.pesoMb })
.then(function () { o.push(s.nome); })
.catch(function (t) { p.push(s.nome + " (" + t.message + ")"); });
});
}, Promise.resolve()).then(function () {
n._selarBases(h, i);
if (o.length) UI.toast("Instalado: " + o.join(", ") + ".", "ok");
if (p.length) {
UI.toast("Não consegui instalar: " + p.join("; ") +
". O orçamento foi criado sem esses bancos — instale em " +
(typeof Icones !== "undefined" ? Icones.get("tabela", 15) : "") + " Tabelas quando tiver conexão.", "erro");
}
if (n._app && n._app.tela === "editor") n._app.render();
});
},
_selarBases: function (h, i) {
var j = null;
try {
if (!h || !(h.config && h.config.basesV2)) return;
var k = {};
(Bases.lista() || []).forEach(function (l) { k[l.fonte] = l; });
j = this._gravarNoVivo(h, function (l) {
var m = l.config || {};
var n = m.basesV2; if (!n) return;
var o = (k.SINAPI && k.SINAPI.uf) || "";
n.principal.confirmado = !!(k.SINAPI && String(o).toUpperCase() === String(n.principal.uf || "").toUpperCase());
var p = [];
if (n.principal.confirmado) p.push({ fonte: "SINAPI", uf: n.principal.uf, competencia: (k.SINAPI && k.SINAPI.competencia) || n.principal.competencia });
n.extras.forEach(function (q) {
var r = k[q.catId];
q.confirmado = !!r;
if (r && r.sel) q.sel = r.sel;
if (r) p.push({ fonte: q.catId, uf: r.uf || "", competencia: r.competencia || "" });
});
m.bases = p;
});
} catch (l) { j = { ok: false, erro: String((l && l.message) || l) }; }
if (j && !j.ok && !j.sumiu) {
try {
UI.toast("As bases de preço deste orçamento NÃO foram registradas nele: " +
(j.recusa ? "não consegui conferir o que está gravado — recarregue o app (F5) e confira em ⚙ Parâmetros." :
(j.erro ? "falha ao registrar (" + j.erro.slice(0, 80) + ")." : "o armazenamento deste aparelho recusou (cheio?).")), "erro", 12000);
} catch (l) {}
}
},
_injetarCss: function () {
if (document.getElementById("ow-css")) return;
var h = document.createElement("style");
h.id = "ow-css";
h.textContent = [
".ow-trilha{display:flex;gap:8px;margin:0 0 16px}",
".ow-step{flex:1;display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:10px;background:var(--fundo-2,rgba(127,127,127,.08));opacity:.6}",
".ow-step b{font-size:11.5px;font-weight:700;line-height:1.2}",
".ow-step .n{width:20px;height:20px;flex:0 0 20px;border-radius:99px;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;background:rgba(127,127,127,.25)}",
".ow-step.on{opacity:1;box-shadow:inset 0 0 0 1px var(--aco,#2e6f9e)}",
".ow-step.on .n{background:var(--aco,#2e6f9e);color:var(--sobre-aco,#fff)}",
".ow-step.ok{opacity:.95}.ow-step.ok .n{background:#16a34a;color:#fff}",
".ow-sec{margin:0 0 16px;padding:14px;border:1px solid var(--linha,#c9d6e4);border-radius:12px;background:var(--surface,transparent)}",
".ow-sec h4{margin:-14px -14px 12px;padding:9px 14px;font-size:12px;font-weight:800;color:var(--aco,#2e6f9e);text-transform:uppercase;letter-spacing:.5px;border-bottom:1px solid var(--linha,#c9d6e4);background:rgba(46,111,158,.05);border-radius:12px 12px 0 0}",
".ow-ctx{display:flex;gap:18px;flex-wrap:wrap;align-items:center;padding:11px 14px;margin:0 0 14px;border:1px solid var(--linha-forte,#a6bdd2);border-radius:12px;background:rgba(46,111,158,.06)}",
".ow-ctx span{display:flex;flex-direction:column;gap:1px}",
".ow-ctx small{font-size:9.5px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;opacity:.65}",
".ow-ctx b{font-size:13px}",
".ow-ctx-dica{flex-basis:100%;font-size:10.5px;opacity:.7;margin-top:2px}",
".ow-nota{font-size:11.5px;margin:4px 0 10px;line-height:1.5}",
".ow-radio{display:flex;gap:9px;align-items:flex-start;padding:9px 11px;margin-bottom:6px;border-radius:9px;cursor:pointer;box-shadow:inset 0 0 0 1px rgba(127,127,127,.2);font-size:12.5px;line-height:1.4}",
".ow-radio.on{box-shadow:inset 0 0 0 2px var(--aco,#2e6f9e);background:rgba(46,111,158,.08)}",
".ow-radio input{margin-top:2px}",
".ow-radio-lin{display:flex;gap:8px;margin-bottom:10px}.ow-radio-lin .ow-radio{flex:1;margin-bottom:0}",
".ow-selo{display:inline-block;font-style:normal;font-size:10px;font-weight:800;padding:2px 7px;border-radius:99px;background:#16a34a;color:#fff;margin-left:6px;vertical-align:1px}",
".ow-check{display:flex;gap:9px;align-items:flex-start;padding:9px 2px;cursor:pointer;font-size:12.5px;line-height:1.45}",
".ow-check input{margin-top:3px}.ow-check small{display:block;font-size:11px;opacity:.72;margin-top:2px}",
".ow-base{padding:9px 11px;border-radius:9px;box-shadow:inset 0 0 0 1px rgba(127,127,127,.18);margin-bottom:6px}",
".ow-box{padding:12px;border-radius:10px;background:rgba(127,127,127,.07);margin-top:6px}",
"@media (max-width:620px){.ow-step b{display:none}.ow-trilha{gap:6px}.ow-radio-lin{flex-direction:column}}",
".p3-wrap{margin:0 0 4px}",
".p3-tab{width:100%;border-collapse:collapse;font-size:12px}",
".p3-tab thead th{text-align:left;padding:6px 10px;font-size:9.5px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;opacity:.6;border-bottom:1px solid var(--linha,#c9d6e4)}",
".p3-cab td{padding:14px 10px 6px;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:.05em;color:var(--aco,#2e6f9e)}",
".p3-cab small{font-weight:600;text-transform:none;letter-spacing:0;opacity:.6;margin-left:6px}",
".p3-lin td{padding:8px 10px;border-top:1px solid rgba(127,127,127,.16);vertical-align:top}",
".p3-lin.p3-on td{background:rgba(46,111,158,.10)}",
".p3-lin.p3-on td:first-child{box-shadow:inset 3px 0 0 var(--aco,#2e6f9e)}",
".p3-ausente td{opacity:.55}",
".p3-marca{display:flex;gap:7px;align-items:center;cursor:pointer}",
".p3-marca b{font-size:12.5px}",
".p3-off{cursor:default;padding-left:20px}",
".p3-c-base small{display:block;font-size:10.5px;opacity:.66;line-height:1.35;margin-top:2px;padding-left:20px;max-width:34ch}",
".p3-itens{font-variant-numeric:tabular-nums}",
".p3-sel{width:100%;max-width:210px;font-size:11.5px;padding:4px 6px;margin-bottom:4px}",
".p3-sel[disabled]{opacity:.45}",
".p3-fixo{font-size:11.5px;opacity:.7}",
".p3-versao{font-weight:700;font-variant-numeric:tabular-nums}",
".p3-c-versao small,.p3-c-sit small{display:block;font-size:10px;opacity:.66;line-height:1.35;margin-top:2px;max-width:30ch}",
".p3-nova{color:var(--amarelo,#b45309);font-weight:700;opacity:1!important}",
".p3-hist{display:block;font-size:11px}.p3-hist-ok{color:var(--verde,#166534)}.p3-hist-nd,.p3-hist-0{opacity:.7}.p3-lac{color:var(--amarelo,#b45309);font-weight:600;opacity:1!important}",
".p3-lacunas{margin:8px 0;font-size:12px}.p3-lacunas ul{margin:4px 0 0 18px;padding:0}",
".p3-selo{display:inline-block;font-size:9.5px;font-weight:800;padding:2px 7px;border-radius:99px;white-space:nowrap}",
".p3-g1{background:rgba(127,127,127,.18)}",
".p3-g2{background:rgba(46,111,158,.16);color:var(--aco,#2e6f9e)}",
".p3-g3{background:rgba(22,163,74,.16);color:var(--verde,#15803d)}",
".p3-nota{font-style:italic}",
".p3-toggle{margin-top:12px;background:none;border:0;padding:4px 0;font:inherit;font-size:11.5px;font-weight:700;color:var(--aco,#2e6f9e);cursor:pointer;text-decoration:underline}",
".p3-rodape{font-size:11px;opacity:.72;line-height:1.5;margin:8px 0 0}",
".p3-plano{font-size:11.5px;font-weight:700;margin:10px 0 0;padding:8px 11px;border-radius:9px;background:rgba(46,111,158,.10)}",
"@media (max-width:760px){.p3-tab thead{display:none}.p3-tab,.p3-tab tbody,.p3-lin,.p3-lin td{display:block;width:auto}",
".p3-lin{border-top:1px solid rgba(127,127,127,.2);padding:4px 0}.p3-lin td{border-top:0;padding:3px 10px}",
".p3-lin.p3-on td:first-child{box-shadow:none}.p3-lin.p3-on{box-shadow:inset 3px 0 0 var(--aco,#2e6f9e);background:rgba(46,111,158,.10)}",
".p3-sel{max-width:none}.p3-c-base small,.p3-c-versao small,.p3-c-sit small{max-width:none}}"
].join("");
document.head.appendChild(h);
}
};
a.OrcWizard = g;
})(window);
