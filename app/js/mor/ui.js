/*RA:4717912f3ce64a3148866d3f62fb046e:f8675d6ac830b9ef8fa0a3fe35915ff3*/
(function (a) {
"use strict";
var b = "orcapro:tela:motor:v1";
var c = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
var d = a.MorManual || (typeof require === "function" ? require("./manual.js") : null);
function e(k) { return String(k == null ? "" : k).replace(/[&<>"']/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[l]; }); }
function f(k) { return String(Math.round((Number(k) || 0) * 100) / 100).replace(".", ","); }
function g(k) { return k === undefined || k === null || k === ""; }
var h = { alta: "ok", media: "info", pendente: "alerta" };
function i(k, l) { return (a.Modulo && Modulo.pilula) ? Modulo.pilula(k, l) : '<span class="mod-pil mod-pil-' + l + '">' + e(k) + "</span>"; }
var j = {
CHAVE: b,
_st: null,
ativo: function () {
try { var k = typeof localStorage !== "undefined" ? localStorage.getItem(b) : null; return !!k && JSON.parse(k).motor === true; } catch (l) { return false; }
},
campoTipo: function (k) {
var l = '<option value="">— não usar o assistente de etapas —</option>' + c.tipologias().map(function (m) {
return '<option value="' + e(m.id) + '"' + (m.id === k ? " selected" : "") + ">" + e(m.rotulo) + "</option>";
}).join("");
return '<div class="field" id="mor-campo-tipo"><label for="mor-tipologia">Tipo de obra <span class="muted" style="font-weight:400">(prévia)</span></label>' +
'<select id="mor-tipologia">' + l + "</select>" +
'<span class="muted" style="font-size:12px">Escolhendo, o orçamento já nasce com as etapas padrão e os Serviços Preliminares. Nenhum item entra sozinho: cada etapa abre um painel com perguntas e a prévia dos itens.</span>' +
j.blocoDocumento() + "</div>";
},
blocoDocumento: function () {
return '<details id="mor-doc" style="margin-top:8px"><summary><b>Gerar a partir de documento</b> <span class="muted" style="font-weight:400">(prévia — sem IA)</span></summary>' +
'<div class="field"><label for="mor-doc-txt">Cole o escopo, o memorial ou o objeto do edital</label><textarea id="mor-doc-txt" rows="5" placeholder="Ex.: Casa térrea de 120 m², 3 quartos, fundação em sapatas, telha cerâmica…"></textarea></div>' +
'<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><input type="file" id="mor-doc-arq" accept=".txt,.pdf,.docx,.xlsx,.xls,.csv,.ifc,.dxf,.dwg" aria-label="Arquivo do documento (texto, PDF, Word, planilha; projeto IFC/DXF/DWG vai para o Orçar pelo modelo)"> <button type="button" class="btn sm" id="mor-doc-ler">Ler o documento</button> <button type="button" class="btn sm ghost" id="mor-doc-mem">Memória do Motor</button></div>' +
'<div id="mor-doc-res" aria-live="polite"></div></details>';
},
htmlPlano: function (k) {
var l = '<div class="mor-doc-plano" style="margin-top:8px">';
var m = [["Tipo de obra", k.tipologia ? ((c.tipologia(k.tipologia) || {}).rotulo || k.tipologia) : "não identificado"], ["Área", k.obra && k.obra.area !== undefined ? f(k.obra.area) + " m²" : "não informada — o Manual vai pedir"]];
["pavimentos", "quartos", "banheiros", "peDireito", "padrao", "perimetro"].forEach(function (o) { if (k.obra && k.obra[o] !== undefined) m.push([o, String(k.obra[o])]); });
m.push(["Etapas encontradas", k.etapas.length ? k.etapas.map(function (o) { return o.nome; }).join("; ") : "nenhuma"]);
var n = Object.keys(k.respostas || {}).map(function (o) { var p = c.pergunta(o); return (p ? p.txt : o) + " = " + ((p && p.rotulos && p.rotulos[k.respostas[o]]) || k.respostas[o]); });
m.push(["Respostas implícitas", n.length ? n.join("; ") : "nenhuma"]);
if (k.prazo) m.push(["Prazo", k.prazo.valor + " " + k.prazo.unidade]);
if (k.edital) m.push(["Edital", (k.edital.bases || []).map(function (o) { return o.ordem + "º " + o.fonte; }).join(", ") + (k.edital.competencia ? " · " + k.edital.competencia : "") + (k.edital.uf ? " · " + k.edital.uf : "") + (k.edital.bdi ? " · BDI " + f(k.edital.bdi.percentual) + "%" : "") + (k.edital.presetId ? " · tipo: " + k.edital.presetId : "")]);
l += '<table class="tbl"><tbody>' + m.map(function (o) { return "<tr><th>" + e(o[0]) + "</th><td>" + e(o[1]) + "</td></tr>"; }).join("") + "</tbody></table>";
if (k.itens.length) {
l += '<div class="row" style="gap:6px;margin-top:8px"><span class="muted" style="font-size:12px">Só entra no orçamento o que estiver marcado. Vêm marcados os de confiança alta; confira os demais.</span> <button type="button" class="btn sm ghost" data-mor-doc-todos="1">Marcar todos com código</button> <button type="button" class="btn sm ghost" data-mor-doc-todos="0">Desmarcar</button></div>';
l += '<table class="tbl" style="margin-top:6px"><thead><tr><th>Entra</th><th>Item do documento</th><th>Un</th><th class="right">Qtd</th><th>Base</th></tr></thead><tbody>' + k.itens.map(function (o, p) {
var q = o.resolucao || {}, r, s;
if (q.estado === "casado" || q.estado === "codigo-do-documento") { r = (q.fonte || "SINAPI") + " " + q.codigo + (q.estado === "casado" ? " · casado (" + Math.round((q.confianca || 0) * 100) + "%) — confira" : " · código do documento"); s = q.estado === "casado" ? "info" : "ok"; }
else if (q.estado === "composto") { r = "composição sugerida " + (q.composicao ? q.composicao.familia : "") + " — a gravar"; s = "alerta"; }
else { r = "pendente — " + String(q.motivo || "").slice(0, 80); s = "alerta"; }
var t = (q.estado === "composto" && q.composicao && q.composicao.comp) ? ' <button type="button" class="btn sm" data-mor-aceitar="' + p + '" title="Grava esta composição na base PRÓPRIA e na memória da empresa (só com o seu clique)">Aceitar composição</button>' : "";
if (q.via === "memoria" || q.confiancaTexto === "memória") r = (q.fonte || "SINAPI") + " " + q.codigo + " · memória (decidido igual antes)";
if (q.escolhido) r = (q.fonte || "SINAPI") + " " + q.codigo + " · escolhido por você";
var u = "";
if (!q.codigo) u = j.htmlSugestoes(p, q);
var v = (q.codigo && (q.estado === "casado" || q.estado === "codigo-do-documento")) ? '<input type="checkbox" data-mor-doc-item="' + p + '"' + (o.marcado === true ? " checked" : "") + ' aria-label="Incluir ' + e(o.bruto) + '">' : '<span class="muted">—</span>';
return "<tr><td>" + v + "</td><td>" + e(o.bruto) + "</td><td>" + e(o.unidade) + '</td><td class="right">' + f(o.quantidade) + "</td><td>" + i(r, s) + t + u + "</td></tr>";
}).join("") + "</tbody></table>";
}
if (k.conflitos.length) l += '<p class="muted" style="font-size:12px"><b>Conflitos (' + k.conflitos.length + "):</b> " + k.conflitos.map(function (o) { return e(o.motivo); }).join(" · ") + "</p>";
if (k.negados.length) l += '<p class="muted" style="font-size:12px"><b>Marcado como “sem/não” (' + k.negados.length + "):</b> " + k.negados.map(function (o) { return e(o.termo); }).join(", ") + "</p>";
if (k.naoEntendidas.length) l += '<div class="mod-aviso mod-aviso-alerta" role="status"><div class="mod-aviso-txt"><b>Não entendi ' + k.naoEntendidas.length + " frase(s)</b><span>" + k.naoEntendidas.map(function (o, p) { return "«" + e(o.bruto.slice(0, 120)) + "»" + j.htmlEnsinar(p, o.bruto); }).join(" ") + "</span></div></div>";
(k.avisos || []).forEach(function (o) { l += '<p class="muted" style="font-size:12px">' + e(o) + "</p>"; });
l += '<p class="muted" style="font-size:12px">Ao criar o orçamento entram: as etapas, as respostas e os itens com código na base. O que ficou pendente é guardado no orçamento (orc.mor.documento) — nada some e nada é inventado.</p></div>';
return l;
},
marcaItem: function (k, l) {
if (!j.ativo() || !l || !l.mor || !a.MorPorque) return "";
var m = e(k.id + "|" + l.id);
var n = ' <button type="button" class="btn sm ico" data-mor-porque="' + m + '" title="Por quê? — a regra, a conta e a origem desta linha" aria-label="Por quê?">?</button>';
if (a.MorPorque.precisaConferir(l)) n += ' <span class="g-pill" style="background:#f6d94d66;color:#7a5f00;font-weight:700;font-size:10px" title="Linha do motor que espera o seu OK">conferir</span> <button type="button" class="btn sm" data-mor-ok="' + m + '" title="Está certo: tirar a marca">OK</button>';
else if (l.mor.conferido === true) n += ' <span class="muted" style="font-size:10px" title="Conferido por ' + e(l.mor.conferidoPor || "") + '">✓ conferido</span>';
return n;
},
htmlPorque: function (k) {
var l = a.MorPorque.explicar(k); if (!l.tem) return '<p class="muted">Esta linha não foi gerada pelo motor (foi digitada ou importada).</p>';
var m = Object.keys(l.variaveis).map(function (o) { return "<code>" + e(o) + "</code> = " + e(typeof l.variaveis[o] === "number" ? f(l.variaveis[o]) : String(l.variaveis[o])); }).join(" · ");
var n = '<table class="tbl"><tbody>' +
"<tr><th>Regra</th><td><code>" + e(l.regra || "—") + "</code></td></tr>" +
"<tr><th>Conta</th><td>" + (l.formulaNumeros ? "<b>" + e(l.formulaNumeros) + "</b>" : "—") + (l.formula ? '<div class="muted" style="font-size:12px">fórmula: <code>' + e(l.formula) + "</code></div>" : "") + (m ? '<div class="muted" style="font-size:12px">' + m + "</div>" : "") + "</td></tr>" +
"<tr><th>Origem</th><td>" + e(l.origem.rotulo) + "</td></tr>" +
(l.porque ? "<tr><th>Por que entrou</th><td>" + e(l.porque) + "</td></tr>" : "") +
"<tr><th>Elemento de origem</th><td>" + (l.elemento ? e(l.elemento) : '<span class="muted">— (não veio de um elemento do modelo/documento)</span>') + "</td></tr>" +
(l.casamento ? "<tr><th>Código</th><td>" + e(l.casamento.motivo || "") + "</td></tr>" : "") +
"<tr><th>Premissas</th><td>" + (l.premissas.length ? "<ul style=\"margin:0;padding-left:18px\">" + l.premissas.map(function (o) { return "<li>" + e(o) + "</li>"; }).join("") + "</ul>" : "—") + "</td></tr>" +
"<tr><th>Situação</th><td>" + (l.conferido ? "conferido (OK) em " + e(l.conferidoEm.slice(0, 10)) : (l.conferir ? i("conferir", "alerta") + " espera o seu OK" : "sem pendência")) + "</td></tr></tbody></table>";
return n;
},
_acharItem: function (k, l, m) {
var n = null; (k.etapas || []).forEach(function (o) { if (o.id === l) (o.itens || []).forEach(function (p) { if (p.id === m) n = { e: o, it: p }; }); });
return n;
},
porque: function (k, l, m) {
var n = k && k.orcAtual, o = n ? j._acharItem(n, l, m) : null; if (!o) return;
var p = [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }];
if (a.MorPorque.precisaConferir(o.it)) p.push({ texto: "OK, está certo", classe: "primary", onClick: function () { j.confirmarOk(k, l, m); UI.fecharModal(); } });
UI.modal("Por quê? — " + String(o.it.descricao).slice(0, 70), j.htmlPorque(o.it), p);
},
confirmarOk: function (k, l, m) {
var n = k && k.orcAtual; if (!n) return 0;
var o = ""; try { o = (typeof Auth !== "undefined" && Auth.usuario && (Auth.usuario() || {}).nome) || ""; } catch (q) {}
var p = a.MorPorque.conferir(n, l, m, o);
if (p) { try { k.persistir(); } catch (q) {} try { k.render(); } catch (q) {} UI.toast(p + " linha(s) conferida(s) — marca «conferir» retirada.", "ok"); }
return p;
},
htmlConferencia: function (k) {
var l = [];
(k.etapas || []).forEach(function (m) { (m.itens || []).forEach(function (n) { if (a.MorPorque.precisaConferir(n)) l.push({ e: m, it: n }); }); });
if (!l.length) return '<p class="muted">Nada a conferir: todas as linhas do motor têm OK (ou não precisam).</p>';
return '<table class="tbl"><thead><tr><th>Etapa</th><th>Linha</th><th>Origem</th><th></th></tr></thead><tbody>' + l.map(function (m) {
var n = a.MorPorque.origemDe(m.it.mor), o = e(m.e.id + "|" + m.it.id);
return "<tr><td>" + e(m.e.nome) + "</td><td>" + e(m.it.descricao) + "</td><td>" + e(n) + '</td><td><button type="button" class="btn sm" data-mor-porque="' + o + '">Por quê?</button> <button type="button" class="btn sm" data-mor-ok="' + o + '">OK</button></td></tr>';
}).join("") + "</tbody></table>";
},
abrirConferencia: function (k) {
var l = k && k.orcAtual; if (!l) return;
UI.modal("Conferência — linhas do motor", j.htmlConferencia(l), [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Como foi montado (relatório)", classe: "", onClick: function () { j.abrirRelatorio(k); } },
{ texto: "Automações", classe: "", onClick: function () { j.abrirAutomacoes(k); } },
{ texto: "OK todos", classe: "primary", onClick: function () { j.confirmarOk(k, "", ""); UI.fecharModal(); } }
]);
},
_auto: null,
_autoBase: function () { var k = a.Sinapi; return { uf: String((k && k.uf) || (a.App && a.App._baseUf) || ""), competencia: String((k && k.competencia) || "") }; },
_historicoOrc: function (k) {
try { if (typeof Store === "undefined" || !Store.listarOrcamentos) return []; return Store.listarOrcamentos(j._empresaId()).filter(function (l) { return l && l.id !== k.id; }); } catch (l) { return []; }
},
autoCalcular: function (k, l) {
var m = { orc: k };
m.abc = a.MorAbc.curva(k);
m.coer = a.MorCoerencia.verificar(k);
m.faixa = a.MorFaixa.analisar(k, j._historicoOrc(k), { cub: null });
m.pedido = a.MorPedidoCot.itensParaCotar(k);
m.base = j._autoBase();
m.plano = null;
return m;
},
htmlPlanoRecot: function (k) {
if (!k) return '<p class="muted">Ainda não comparado. Use os botões acima (a base carregada é a UF/competência vigente neste aparelho).</p>';
if (!k.ok) return '<p class="muted">' + e(k.motivo || "Sem base carregada.") + "</p>";
var l = k.resumo, m = k.contexto, n = '<p class="muted" style="font-size:12.5px">Orçamento: ' + e((m.ufOrc || "?") + " " + (m.compOrc || "")) + " · base carregada: " + e((m.ufBase || "?") + " " + (m.compBase || "")) + (m.troca ? " — <b>troca de UF/competência</b>" : "") + ".</p>";
n += "<p><b>" + l.nMudaram + "</b> preço(s) mudaram · " + l.nIguais + " iguais · " + l.nPreservados + " preservados (cotação/ajuste seu)" + (k.modo === "recasar" ? " · <b>" + l.nPendentes + " pendente(s)</b> (código não existe na base nova; valor ainda na base antiga R$ " + f(l.valorPendente) + ")" : " · " + l.nAusentes + " sem código na base") + (l.nSemPreco ? " · " + l.nSemPreco + " sem preço na base" : "") + ".</p>";
n += "<p>Antes R$ " + f(l.totalAntes) + " → depois R$ " + f(l.totalDepois) + " · diferença <b>R$ " + f(l.diferenca) + "</b> (" + f(l.pct) + "%) nos itens que mudaram.</p>";
var o = k.linhas.filter(function (p) { return p.estado === "mudou" || p.estado === "pendente"; });
if (o.length) n += '<table class="tbl"><thead><tr><th>Item</th><th class="right">Antes</th><th class="right">Depois</th><th class="right">Diferença</th></tr></thead><tbody>' + o.slice(0, 200).map(function (p) {
return "<tr><td>" + e(p.codigo + " — " + p.descricao) + (p.estado === "pendente" ? "<br>" + i("pendente", "alerta") : "") + '</td><td class="right">' + f(p.antes) + '</td><td class="right">' + (p.estado === "pendente" ? "—" : f(p.depois)) + '</td><td class="right">' + (p.estado === "pendente" ? "—" : f(p.diferenca)) + "</td></tr>";
}).join("") + "</tbody></table>" + (o.length > 200 ? '<p class="muted">…e mais ' + (o.length - 200) + " (todos entram ao aplicar).</p>" : "");
if (o.length) n += '<button type="button" class="btn sm primary" data-mor-auto="aplicar">Aplicar ' + (k.modo === "recasar" ? "a troca" : "a recotação") + " (peço o seu OK)</button>";
return n;
},
htmlAutomacoes: function (k) {
var l = k.abc, m = '<div class="mor-auto">';
m += '<h3 style="margin:0 0 4px">1 e 2 · Recotação e troca de UF/competência</h3><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="btn sm" data-mor-auto="recotar">Recotar na base carregada</button> <button type="button" class="btn sm" data-mor-auto="recasar">Re-casar na base carregada (troca de UF/competência)</button></div><div id="mor-auto-plano" aria-live="polite">' + j.htmlPlanoRecot(k.plano) + "</div>";
m += '<h3 style="margin:14px 0 4px">3 · Pedido de cotação a fornecedor</h3>';
if (!k.pedido.length) m += '<p class="muted">Nenhum item sob consulta ou sem preço.</p>';
else m += "<p>" + k.pedido.length + ' item(ns) sem preço / sob consulta.</p><button type="button" class="btn sm" data-mor-auto="pedido">Gerar o pedido (WhatsApp, e-mail e página para imprimir)</button><div id="mor-auto-pedido"></div>' +
'<table class="tbl" style="margin-top:6px"><thead><tr><th>Item</th><th>Resposta do fornecedor (preço · fornecedor · data DD/MM/AAAA)</th></tr></thead><tbody>' + k.pedido.map(function (n, o) {
return "<tr><td>" + e(n.descricao) + '<br><span class="muted">' + e(n.motivo) + " · " + e(f(n.quantidade) + " " + n.unidade) + '</span></td><td><input id="mor-resp-p-' + o + '" placeholder="preço un." size="8" aria-label="Preço"> <input id="mor-resp-f-' + o + '" placeholder="fornecedor" size="14" aria-label="Fornecedor"> <input id="mor-resp-d-' + o + '" placeholder="DD/MM/AAAA" size="10" aria-label="Data"> <button type="button" class="btn sm" data-mor-auto="resp|' + o + '">Gravar no item</button></td></tr>';
}).join("") + "</tbody></table>";
m += '<h3 style="margin:14px 0 4px">4 · Curva ABC</h3><p>' + e(l.texto) + "</p>";
if (l.linhas.length) m += '<table class="tbl"><thead><tr><th>Cl.</th><th>Item</th><th class="right">Valor</th><th class="right">% acum.</th></tr></thead><tbody>' + l.linhas.slice(0, 25).map(function (n) { return "<tr><td>" + n.classe + "</td><td>" + e(n.descricao) + (n.classe === "A" && !n.cotado ? " " + i("cotar primeiro", "alerta") : "") + '</td><td class="right">' + f(n.valor) + '</td><td class="right">' + f(n.acumPct) + "</td></tr>"; }).join("") + "</tbody></table>" + (l.linhas.length > 25 ? '<p class="muted">Mostrando os 25 maiores de ' + l.linhas.length + ".</p>" : "");
m += '<h3 style="margin:14px 0 4px">5 · Coerência</h3>';
if (!k.coer.avisos.length) m += '<p class="muted">Nenhum par faltando' + (k.coer.ok.length ? " (" + k.coer.ok.length + " regra(s) conferida(s))" : "") + ".</p>";
else m += k.coer.avisos.map(function (n) { return '<div class="mod-aviso mod-aviso-alerta" role="status"><div class="mod-aviso-txt"><b>' + e(n.gatilhos.length + " item(ns): " + n.gatilhos[0].descricao.slice(0, 60)) + "</b><span>" + e(n.aviso) + "</span></div></div>"; }).join("");
m += '<h3 style="margin:14px 0 4px">6 · Faixa de custo por m²</h3>' + k.faixa.textos.map(function (n) { return "<p>" + e(n) + "</p>"; }).join("");
return m + "</div>";
},
abrirAutomacoes: function (k) {
var l = k && k.orcAtual; if (!l) return;
if (!a.MorAbc || !a.MorRecotar || !a.MorCoerencia || !a.MorFaixa || !a.MorPedidoCot) { UI.toast("Automações indisponíveis nesta versão.", "erro"); return; }
j._auto = j.autoCalcular(l, null);
UI.modal("Automações do orçamento", '<div id="mor-auto-corpo">' + j.htmlAutomacoes(j._auto) + "</div>", [{ texto: "Fechar", classe: "primary", onClick: function () { j._auto = null; UI.fecharModal(); } }]);
},
_autoRefazer: function () {
var k = j._auto, l = document.getElementById("mor-auto-corpo"); if (!k || !l) return;
var m = k.plano; j._auto = j.autoCalcular(k.orc, null); j._auto.plano = m; l.innerHTML = j.htmlAutomacoes(j._auto);
},
_autoCtx: function (k) { var l = j._ctxBases(k), m = j._autoBase(); if (l) { l.uf = m.uf; l.competencia = m.competencia; } return l; },
acaoAutomacao: function (k) {
var l = j._auto, m = a.App; if (!l || !m || !m.orcAtual) return;
var n = m.orcAtual, o = String(k).split("|"), p = "";
try { p = (typeof Auth !== "undefined" && Auth.usuario && (Auth.usuario() || {}).nome) || ""; } catch (F) {}
var q = false; try { q = !!(a.Orcamento && a.Orcamento.travadoPorAprovacao && a.Orcamento.travadoPorAprovacao(n)); } catch (F) {}
var r = function () { var F = document.getElementById("mor-auto-plano"); if (F) F.innerHTML = j.htmlPlanoRecot(l.plano); };
if (o[0] === "recotar" || o[0] === "recasar") {
var s = j._autoCtx(m); if (!s) { UI.toast("Base de preços indisponível.", "erro"); return; }
l.plano = o[0] === "recotar" ? a.MorRecotar.comparar(n, s, l.base) : a.MorRecotar.recasar(n, s, l.base);
r(); return;
}
if (o[0] === "aplicar") {
var t = l.plano; if (!t || !t.ok) return;
var u = t.modo === "recasar" ? "Aplicar a troca? " + t.resumo.nMudaram + " preço(s) mudam (diferença R$ " + f(t.resumo.diferenca) + "), " + t.resumo.nPendentes + " item(ns) ficam pendentes e o orçamento passa para " + (t.contexto.ufBase || "?") + " " + (t.contexto.compBase || "") + "."
: "Aplicar a recotação? " + t.resumo.nMudaram + " preço(s) mudam; diferença total R$ " + f(t.resumo.diferenca) + ". Cotações de fornecedor e ajustes seus são preservados.";
if (typeof window !== "undefined" && window.confirm && !window.confirm(u)) return;
var v = a.MorRecotar.aplicar(n, t, { confirmado: true, travado: q, quem: p, atualizarOrcamento: t.modo === "recasar" });
if (!v.ok) { UI.toast(v.motivo, "erro"); return; }
try { var w = m.persistir(); m.render(); if (m._gravou && !m._gravou(w)) return; } catch (F) {}
l.plano = null; j._autoRefazer();
UI.toast(v.aplicados + " preço(s) atualizado(s)" + (v.pendentes ? "; " + v.pendentes + " item(ns) pendente(s) na base nova" : "") + ".", "ok"); return;
}
if (o[0] === "pedido") {
var x = ""; try { x = (typeof Empresa !== "undefined" && Empresa.dados && (Empresa.dados() || {}).nome) || ""; } catch (F) {}
var y = a.MorPedidoCot.gerar(n, l.pedido, { empresa: x });
j._auto.ultimoPedido = y;
var z = document.getElementById("mor-auto-pedido");
if (z) z.innerHTML = '<label for="mor-auto-ptxt">Texto para WhatsApp / e-mail (copie)</label><textarea id="mor-auto-ptxt" rows="8" style="width:100%">' + e(y.texto) + '</textarea><button type="button" class="btn sm" data-mor-auto="pagina">Abrir a página para imprimir</button>';
return;
}
if (o[0] === "pagina") { if (l.ultimoPedido) j.imprimirRelatorio(l.ultimoPedido.html); return; }
if (o[0] === "resp") {
var A = Number(o[1]), B = l.pedido[A]; if (!B) return;
var C = function (F) { var G = document.getElementById("mor-resp-" + F + "-" + A); return G ? G.value : ""; };
var D = a.MorPedidoCot.registrarResposta(n, B.etapaId, B.itemId, { preco: C("p"), fornecedor: C("f"), data: C("d") }, { travado: q, quem: p, agora: new Date().toISOString(), Orcamento: a.Orcamento });
if (!D.ok) { UI.toast(D.motivo, "erro"); return; }
try { var E = m.persistir(); m.render(); if (m._gravou && !m._gravou(E)) return; } catch (F) {}
j._autoRefazer(); UI.toast("Preço gravado no item com a fonte «cotação fornecedor».", "ok");
}
},
relatorioHtml: function (k) {
var l = j.memoria(), m = null;
try { m = j.perfilDe(k); } catch (p) { m = null; }
var n = a.MorRelatorio.montar(k, { catalogo: c, memoria: l ? l.mem : null, perfil: m });
var o = ""; try { o = (typeof Empresa !== "undefined" && Empresa.dados && (Empresa.dados() || {}).nome) || ""; } catch (p) {}
return { rel: n, html: a.MorRelatorio.html(n, { empresa: o, data: new Date().toISOString().slice(0, 10) }) };
},
imprimirRelatorio: function (k) {
var l = window.open("", "_blank"); if (!l) { UI.toast("O navegador bloqueou a janela do relatório — libere pop-ups.", "erro"); return false; }
l.document.open(); l.document.write(k.replace("</body>", "<script>window.onload=function(){setTimeout(function(){window.print()},400)}<\/script></body>")); l.document.close();
return true;
},
abrirRelatorio: function (k) {
var l = k && k.orcAtual; if (!l) return;
var m = j.relatorioHtml(l);
UI.modal("Como este orçamento foi montado", '<iframe title="Relatório" style="width:100%;height:52vh;border:1px solid var(--linha)" srcdoc="' + e(m.html) + '"></iframe>', [
{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Baixar em PDF", classe: "primary", onClick: function () { j.imprimirRelatorio(m.html); } }
]);
},
irPasso: function (k, l) {
var m = k && k.orcAtual; if (!m) return;
if (l === "tipo") return j.abrirTipo(k);
if (l === "parametros") return j.abrirParametros(k);
if (l === "conferencia") return j.abrirConferencia(k);
if (l === "etapas") {
var n = null; (m.etapas || []).forEach(function (o) { if (!n && !(o.itens || []).length && c.etapaPorNome(o.nome)) n = o; });
if (n) { if (k.aba !== "planilha") k.aba = "planilha"; try { k.render(); } catch (o) {} j.abrirEtapa(k, n.id); }
else { if (k.aba !== "planilha") k.aba = "planilha"; try { k.render(); } catch (o) {} }
}
},
abrirTipo: function (k) {
var l = k.orcAtual, m = d.garantir(l);
UI.modal("Tipo de obra", '<p class="muted">As etapas padrão e os Serviços Preliminares já nascem (nenhum item entra sozinho).</p>' + j.campoTipo(m.tipologia || ""), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Criar as etapas", classe: "primary", onClick: function () {
var n = j.lerTipoDoAssistente(); if (!n) { UI.toast("Escolha o tipo de obra.", "info"); return; }
var o = d.nascer(l, n, a.Orcamento); try { k.persistir(); } catch (p) {} UI.fecharModal(); k.render();
UI.toast(o.erro ? o.erro : (o.criadas.length + " etapa(s) criada(s)."), o.erro ? "erro" : "ok");
} }
]);
j._escutarDoc();
},
abrirParametros: function (k) {
var l = k.orcAtual, m = d.garantir(l), n = {};
d.CAMPOS_OBRA.forEach(function (p) { if (!g(m.params[p])) n[p] = m.params[p]; });
var o = '<div class="row" style="flex-wrap:wrap;gap:8px">' + c.PERGUNTAS_OBRA.map(function (p) {
var q = g(n[p.id]) ? (p.opcional ? "" : p.padrao) : n[p.id];
return '<div style="flex:1 1 150px">' + j._campo({ id: p.id, txt: p.txt, op: p.op, rotulos: p.rotulos, num: p.num }, q, "mor-o-") + "</div>";
}).join("") + "</div>";
UI.modal("Parâmetros da obra / documento", o + j.blocoDocumento(), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: "Salvar parâmetros", classe: "primary", onClick: function () {
var p = {}; c.PERGUNTAS_OBRA.forEach(function (r) { var s = document.getElementById("mor-o-" + r.id); if (s) p[r.id] = String(s.value || "").replace(/^\s+|\s+$/g, ""); });
d.definirParams(l, p);
if (j._plano) { try { var q = j._aplicarPlano(l, j._plano); UI.toast("Documento aplicado: " + q.inseridos + " item(ns), " + q.pendentes + " pendente(s).", "ok"); } catch (r) { UI.toast("Não consegui aplicar o documento: " + ((r && r.message) || r), "erro"); } j._plano = null; }
try { k.persistir(); } catch (r) {} UI.fecharModal(); k.render();
} }
]);
j._escutarDoc();
},
bdiOculto: function (k) { return !!(k && k.mor && k.mor.proposta && k.mor.proposta.mostrarBdi === false); },
textoPreviaBdi: function (k, l) {
var m = 0; try { m = Number(k.bdi && k.bdi.percentual) || 0; } catch (n) {}
return l ? ('A proposta cita o BDI (' + f(m) + '%): «Os preços já incluem o BDI (' + f(m) + '%)», a metodologia do Acórdão TCU e a nota «Valores com BDI de ' + f(m) + '% incluso».')
: "O documento não terá NENHUMA menção a BDI: nem percentual, nem metodologia, nem «preços já incluem». Os preços seguem iguais; o BDI só não é dito.";
},
chaveBdi: function (k) {
var l = !j.bdiOculto(k);
return '<div id="mor-bdi-chave" class="mod-aviso" style="margin:0 0 10px;padding:10px;border:2px solid var(--p-aco,#2e6f9e);border-radius:6px"><label style="display:flex;gap:10px;align-items:center;font-size:15px;font-weight:700;cursor:pointer"><input type="checkbox" id="mor-bdi-ck" data-mor-bdi="1" style="width:22px;height:22px"' + (l ? " checked" : "") + '> Mostrar BDI na proposta <span id="mor-bdi-est" class="g-pill" style="background:' + (l ? "#16a34a22;color:#16a34a" : "#b4231822;color:#b42318") + ';font-weight:700">' + (l ? "LIGADO" : "DESLIGADO") + '</span></label><div id="mor-bdi-previa" class="muted" style="font-size:12.5px;margin-top:4px">' + e(j.textoPreviaBdi(k, l)) + "</div></div>";
},
definirMostrarBdi: function (k, l) {
var m = d.garantir(k); m.proposta = m.proposta || {}; m.proposta.mostrarBdi = !!l; return m.proposta.mostrarBdi;
},
injetarChaveBdi: function (k) {
if (!j.ativo() || typeof document === "undefined") return false;
var l = document.querySelector("#modal-bg .body"); if (!l || document.getElementById("mor-bdi-chave")) return false;
var m = document.createElement("div"); m.innerHTML = j.chaveBdi(k); l.insertBefore(m.firstChild, l.firstChild); return true;
},
semBdiNoModelo: function (k, l) {
if (!j.bdiOculto(l)) return k;
var m = JSON.parse(JSON.stringify(k));
(m.paginas || []).forEach(function (n) {
if (n.mostrarBdi !== undefined) n.mostrarBdi = false;
if (n.mostrarBdiTcu !== undefined) n.mostrarBdiTcu = false;
n.mostrarBdi = false; n.mostrarBdiTcu = false;
var o = function (p) {
Object.keys(p).forEach(function (q) {
if (typeof p[q] === "string") p[q] = a.Proposta && a.Proposta.semBdiTexto ? a.Proposta.semBdiTexto(p[q]) : p[q];
else if (p[q] && typeof p[q] === "object") o(p[q]);
});
};
o(n);
});
return m;
},
aceitarComposicao: function (k) {
var l = j._plano, m = a.App; if (!l || !l.itens[k]) return { ok: false, motivo: "item inexistente" };
var n = l.itens[k], o = n.resolucao || {}, p = o.composicao && o.composicao.comp;
if (o.estado !== "composto" || !p) return { ok: false, motivo: "este item não tem composição proposta" };
if (!m || typeof m._propriaGravarVarios !== "function") return { ok: false, motivo: "a base PRÓPRIA não está disponível aqui" };
var q = m._cpCodigosExistentes ? m._cpCodigosExistentes() : [];
var r = JSON.parse(JSON.stringify(p));
if (q.some(function (u) { return String(u).toLowerCase() === String(r.codigo).toLowerCase(); }) && a.MorCompositor) r.codigo = a.MorCompositor.gerarCodigoAuto(q);
var s = new Date().toISOString(); r.criadoEm = r.criadoEm || s; r.atualizadoEm = s;
try { m._propriaGravarVarios([r]); } catch (u) { return { ok: false, motivo: "não consegui gravar: " + ((u && u.message) || u) }; }
var t = j.memoria();
if (t) { a.MorMemoria.registrarComposicao(t.mem, n.descricao, r, { unidade: n.unidade }); t.salvar(); }
n.marcado = true;
n.resolucao = { estado: "casado", codigo: r.codigo, fonte: "PROPRIA", confianca: 0.9, escolhido: true, aceita: true, motivo: "composição própria aceita por você (" + (o.composicao.familia || "") + ")", sugestoes: [] };
l.relatorio.compostos = Math.max(0, l.relatorio.compostos - 1); l.relatorio.casados++;
return { ok: true, codigo: r.codigo };
},
_obterBase: function (k, l) {
try {
var m = String(l || "").toUpperCase(), n = String(k);
if (m && m !== "SINAPI" && typeof Bases !== "undefined" && Bases.obter) { var o = Bases.obter(m, n); return o || null; }
if (/^PROP/i.test(n) && typeof Bases !== "undefined" && Bases.obter) { var p = Bases.obter("PROPRIA", n); if (p) return p; }
return (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(n) : null;
} catch (q) { return null; }
},
confiancaAlta: function (k) {
var l = (k && k.resolucao) || {};
if (!l.codigo) return false;
if (l.estado === "codigo-do-documento" || l.escolhido === true || l.aceita === true || l.via === "memoria") return true;
return l.estado === "casado" && Number(l.confianca) >= 0.9;
},
htmlSugestoes: function (k, l) {
var m = (l.sugestoes || []).filter(function (n) { return Number(n.confianca) >= 0.7; }).slice(0, 3);
if (!m.length) return "";
return '<div class="mor-sugs" style="margin-top:4px;display:flex;flex-direction:column;gap:3px">' + m.map(function (n) {
return '<button type="button" class="btn sm ghost" data-mor-sug="' + k + "|" + e(n.codigo) + "|" + e(n.fonte || "SINAPI") + '" title="' + e((n.aviso ? n.aviso + " — " : "") + n.descricao) + '">' + (n.memoria ? "<b>memória</b> · " : "") + e((n.fonte || "SINAPI") + " " + n.codigo) + " · " + (n.memoria ? "usado antes" : Math.round((n.confianca || 0) * 100) + "%") + " — " + e(String(n.descricao).slice(0, 70)) + "</button>";
}).join("") + "</div>";
},
htmlEnsinar: function (k, l) {
var m = a.MorIntencoes ? a.MorIntencoes.entradas().filter(function (n) { return n.origem === "dicionario" && /^[SM]$/.test(n.tipo); }).map(function (n) { return '<option value="' + e(n.id) + '">' + e(n.id) + "</option>"; }).join("") : "";
return ' <details style="display:inline-block"><summary class="muted" style="font-size:12px;cursor:pointer">ensinar</summary><span class="row" style="gap:4px;flex-wrap:wrap"><input data-mor-ens-txt="' + k + '" value="' + e(l.slice(0, 120)) + '" aria-label="Trecho da frase" style="min-width:220px"><select data-mor-ens-int="' + k + '" aria-label="Intenção">' + m + '</select><button type="button" class="btn sm" data-mor-ens="' + k + '">Ensinar</button></span></details>';
},
_ufEmpresa: function () { try { var k = a.App; return String((k && k._baseUf) || (typeof Sinapi !== "undefined" && Sinapi.uf) || "").toUpperCase(); } catch (l) { return ""; } },
_empresaId: function () { try { return (typeof Auth !== "undefined" && Auth.empresaId) ? Auth.empresaId() : ""; } catch (k) { return ""; } },
memoria: function () {
if (!a.MorMemoria || typeof localStorage === "undefined") return null;
var k = j._empresaId();
if (!j._mem || j._memEmp !== k) {
var l = a.MorMemNuvem, m = (typeof Store !== "undefined") ? Store : null, n;
try { n = l ? l.carregar(a.MorMemoria, localStorage, k, m) : a.MorMemoria.carregar(localStorage, k); } catch (o) { n = a.MorMemoria.carregar(localStorage, k); }
j._mem = { mem: n.mem, avisos: n.avisos, conhecidos: n.conhecidos || {}, salvar: function () {
if (!l) return a.MorMemoria.salvar(localStorage, k, j._mem.mem);
try { return l.salvar(a.MorMemoria, localStorage, k, j._mem.mem, m, j._mem.conhecidos); } catch (o) { return a.MorMemoria.salvar(localStorage, k, j._mem.mem); }
} };
j._memEmp = k;
}
return j._mem;
},
_optsLeitor: function () { var k = j.memoria(); return { frases: k ? a.MorMemoria.frasesEnsinadas(k.mem) : [], ufEmpresa: j._ufEmpresa() }; },
_padroes: function (k) {
try { var l = j.memoria(); if (!l) return null; var m = k && k.mor && k.mor.tipologia; return m ? a.MorMemoria.padroes(l.mem, m, c) : null; } catch (n) { return null; }
},
escolherSugestao: function (k, l, m) {
var n = j._plano; if (!n || !n.itens[k]) return false;
var o = n.itens[k], p = o.resolucao || {}, q = (p.sugestoes || []).filter(function (s) { return String(s.codigo) === String(l); })[0];
o.resolucao = { estado: "casado", codigo: String(l), fonte: m || "SINAPI", confianca: q ? q.confianca : 0, escolhido: true, motivo: "escolhido por você entre as sugestões", sugestoes: p.sugestoes || [] }; o.marcado = true;
n.relatorio.pendentes = Math.max(0, n.relatorio.pendentes - 1); n.relatorio.casados++;
var r = j.memoria();
if (r) { a.MorMemoria.registrarCasamento(r.mem, o.descricao, { codigo: l, fonte: m || "SINAPI" }, { corrigido: true, unidade: o.unidade }); r.salvar(); }
return true;
},
ensinar: function (k, l, m) {
var n = j.memoria(); if (!n) return { ok: false, motivo: "sem armazenamento neste aparelho" };
var o = a.MorMemoria.ensinarFrase(n.mem, l, m); if (o.ok) n.salvar(); return o;
},
perfilDe: function (k) {
var l = a.Orcamento.calcular(k), m = Number(k.mor && k.mor.params && k.mor.params.area), n = {};
(k.etapas || []).forEach(function (o, p) { var q = c.etapaPorNome(o.nome); if (q && l.porEtapa[p] && l.porEtapa[p].custoDireto > 0) n[q.id] = l.porEtapa[p].custoDireto; });
return { orcId: k.id, tipologia: k.mor && k.mor.tipologia, area: m, etapas: n };
},
perfilEAlertas: function (k) {
var l = j.memoria(); if (!l || !a.Orcamento) return [];
var m = j.perfilDe(k), n = [];
if (!(m.area > 0) || !m.tipologia) return n;
Object.keys(m.etapas).forEach(function (o) {
var p = a.MorMemoria.faixa(l.mem, m.tipologia, o, m.etapas[o] / m.area, { ignorarOrc: k.id });
if (p.alerta) n.push((c.etapa(o) || {}).etapa + " " + p.texto);
});
a.MorMemoria.registrarPerfil(l.mem, m); l.salvar();
return n;
},
htmlMemoria: function (k) {
var l = a.MorMemoria.resumo(k), m = '<div class="mor-memoria">';
m += '<p class="muted">O motor aprende com o que você escolhe. Fica neste aparelho (não vai para a nuvem). Resumo: <b>' + l.casamentos + "</b> casamento(s) (" + l.corrigidos + " corrigido(s) por você), <b>" + l.composicoes + "</b> composição(ões) aceita(s), <b>" + l.perfis + "</b> orçamento(s) no perfil de custo, <b>" + l.frases + "</b> frase(s) ensinada(s).</p>";
var n = Object.keys(k.casamentos);
if (n.length) m += '<table class="tbl"><thead><tr><th>Intenção</th><th>Código</th><th class="right">Usos</th><th></th></tr></thead><tbody>' + n.map(function (p) { var q = k.casamentos[p]; return "<tr><td>" + e(q.intencao) + "</td><td>" + e(q.fonte + " " + q.codigo) + (q.corrigido ? " " + i("corrigido por você", "ok") : "") + '</td><td class="right">' + q.usos + '</td><td><button type="button" class="btn sm ghost" data-mor-esq="casamento|' + e(p) + '">Esquecer</button></td></tr>'; }).join("") + "</tbody></table>";
var o = Object.keys(k.frases);
if (o.length) m += '<table class="tbl" style="margin-top:6px"><thead><tr><th>Frase ensinada</th><th>Intenção</th><th></th></tr></thead><tbody>' + o.map(function (p) { var q = k.frases[p]; return "<tr><td>" + e(q.frase) + "</td><td>" + e(q.entrada) + '</td><td><button type="button" class="btn sm ghost" data-mor-esq="frase|' + e(p) + '">Esquecer</button></td></tr>'; }).join("") + "</tbody></table>";
m += '<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap"><button type="button" class="btn sm" data-mor-mem="exportar">Exportar JSON</button> <input type="file" id="mor-mem-arq" accept=".json" aria-label="Importar memória (JSON)"> <button type="button" class="btn sm" data-mor-mem="importar">Importar (somar)</button> <button type="button" class="btn sm ghost" data-mor-esq="tudo|">Esquecer tudo</button></div><textarea id="mor-mem-json" rows="4" style="width:100%;margin-top:6px" placeholder="O JSON exportado aparece aqui"></textarea></div>';
return m;
},
abrirMemoria: function () {
var k = j.memoria(); if (!k) { UI.toast("Sem armazenamento neste aparelho.", "erro"); return; }
UI.modal("Memória do Motor", '<div id="mor-mem-corpo">' + j.htmlMemoria(k.mem) + "</div>", [{ texto: "Fechar", classe: "primary", onClick: function () { UI.fecharModal(); } }], { destacavel: true });
},
_etapasArquivo: function (k) {
if (/\.(xlsx|xls|csv)$/.test(k)) return [{ id: "ler", nome: "Lendo o arquivo", peso: 3 }, { id: "interpretar", nome: "Interpretando a planilha", peso: 1, medida: false }];
if (/\.pdf$/.test(k)) return [{ id: "ler", nome: "Lendo o arquivo", peso: 1 }, { id: "paginas", nome: "Lendo as páginas do PDF", peso: 4 }, { id: "interpretar", nome: "Interpretando o escopo", peso: 1, medida: false }];
if (/\.docx$/.test(k)) return [{ id: "ler", nome: "Lendo o arquivo", peso: 3 }, { id: "abrir", nome: "Abrindo o documento Word", peso: 2, medida: false }, { id: "interpretar", nome: "Interpretando o escopo", peso: 1, medida: false }];
return [{ id: "ler", nome: "Lendo o arquivo", peso: 3 }, { id: "interpretar", nome: "Interpretando o texto", peso: 1, medida: false }];
},
_lerArquivo: function (k, l, m) {
var n = String(k.name || "").toLowerCase(), o = a.App, p = a.MorProgresso;
var q = function (t, u, v) {
if (p && m) { p.lerArquivo(k, t, m, u, function (x, y) { if (x === null || x === undefined) { l(null, y === "cancelado" ? "cancelado" : (y || "Falha ao ler o arquivo.")); return; } v(x); }); return; }
var w = new FileReader();
w.onload = function () { v(w.result); };
w.onerror = function () { l(null, "Falha ao ler o arquivo."); };
if (t === "buffer") w.readAsArrayBuffer(k); else w.readAsText(k);
};
if (/\.(xlsx|xls|csv)$/.test(n)) {
if (!o || !o._lerPlanilha) { l(null, "Leitor de planilha indisponível."); return; }
o._lerPlanilha(k, function (t, u) {
if (!t) { l(null, u || "Não consegui ler a planilha."); return; }
l(a.MorLeitor.dePlanilha(t, j._optsLeitor()), null);
}, m);
return;
}
if (/\.(pdf|docx)$/.test(n)) {
if (typeof CplproTpl === "undefined" || !CplproTpl.memorialParaEscopo) { l(null, "Leitor de memorial indisponível."); return; }
var r = function (t) { if (m && m.cancelado) { l(null, "cancelado"); return; } if (!t.ok) l(null, t.erro); else l(a.MorLeitor.deMemorial(t.texto, j._optsLeitor()), null); };
if (/\.pdf$/.test(n)) {
var s = m ? { aoProgresso: function (t, u, v) { m.avancar(t === "bytes" ? "ler" : "paginas", u, v, { unidade: t }); }, cancelado: function () { return !!m.cancelado; } } : undefined;
CplproTpl.memorialParaEscopo(k.name, null, null, (typeof Gestao !== "undefined" && Gestao._pdfTexto) ? function (t) { Gestao._pdfTexto(k, function (u) { if (m) m.iniciar("interpretar"); t(u); }, s); } : null).then(r);
return;
}
q("buffer", "ler", function (t) {
if (m) m.iniciar("abrir");
var u = (typeof DecompressionStream === "undefined" || typeof Response === "undefined") ? null : function (v) { var w = new DecompressionStream("deflate-raw"); return new Response(new Blob([v]).stream().pipeThrough(w)).arrayBuffer().then(function (x) { return new Uint8Array(x); }); };
CplproTpl.memorialParaEscopo(k.name, new Uint8Array(t), u, null).then(function (v) { if (m) m.iniciar("interpretar"); r(v); });
});
return;
}
q("texto", "ler", function (t) { if (m) m.iniciar("interpretar"); l(a.MorLeitor.deMemorial(String(t), j._optsLeitor()), null); });
},
_encaminharProjeto: function (k, l) {
var m = String(k.name || ""), n = /\.dwg$/i.test(m), o = a.ProjOrcar;
j._arqProjeto = k;
var p = n ? ((o && o.AVISO_DWG) || "DWG é formato fechado: o sistema não lê. Abra no AutoCAD e use Salvar como → DXF, depois escolha o DXF.") : "";
var q = !!(a.MorIfcUI && a.MorIfcUI.abrir);
l.innerHTML = '<div data-mor-doc-projeto="1" role="status" style="margin-top:8px;padding:8px;border:1px solid rgba(128,128,128,.4);border-radius:6px;font-size:13px">' +
"<b>«" + e(m) + "»</b> é um arquivo de projeto (" + e((m.split(".").pop() || "").toUpperCase()) + "), não um documento de texto — o leitor de documento não lê projeto. " +
(n ? "<br>" + e(p) + "<br>" : "") +
(q ? 'Quem lê projeto e monta o orçamento é o <b>Orçar pelo modelo</b>. <button type="button" class="btn sm" data-mor-doc-abrir-projeto="1">Abrir Orçar pelo modelo</button> <span class="muted" style="font-size:12px">(o arquivo já vai escolhido; esta janela fecha)</span>'
: "Use o botão «Orçar pelo modelo» do quantitativo (BIM) para ler este arquivo.") + "</div>";
},
abrirProjeto: function () {
var k = j._arqProjeto; if (!k) return;
if (!a.MorIfcUI || !a.MorIfcUI.abrir) { UI.toast("«Orçar pelo modelo» não está disponível nesta tela.", "info"); return; }
a.MorIfcUI.abrir(a.App, { elementos: [], arquivos: [k], auto: !/\.dwg$/i.test(k.name) });
},
lerDocumento: function () {
var k = document, l = k.getElementById("mor-doc-res"), m = a.App;
if (!l || !a.MorLeitor) return;
var n = k.getElementById("mor-doc-arq"), o = k.getElementById("mor-doc-txt");
var p = function (x, y) {
if (!x) { l.innerHTML = '<p class="muted">' + e(y || "Não consegui ler.") + "</p>"; return; }
var z = j._ctxBases(m), A = j.memoria();
var B = a.MorLeitor.montar(x, z, { memoria: A ? A.mem : null });
j._leitura = x;
if (o && /edital|licita/i.test(String(o.value).slice(0, 400))) { try { B.edital = a.MorLeitor.deEdital(String(o.value), { ufEmpresa: j._ufEmpresa() }); } catch (D) { } }
B.itens.forEach(function (D) { D.marcado = j.confiancaAlta(D); });
j._plano = B;
l.innerHTML = j.htmlPlano(B);
var C = k.getElementById("mor-tipologia");
if (C && B.tipologia && c.tipologia(B.tipologia)) C.value = B.tipologia;
};
if (n && n.files && n.files[0]) {
var q = n.files[0], r = String(q.name || "").toLowerCase(), s = a.MorProgresso;
if (/\.(ifc|dxf|dwg)$/.test(r)) { j._encaminharProjeto(q, l); return; }
var t = s ? s.criar(j._etapasArquivo(r), { tamanho: q.size, cancelavel: true }) : null;
var u = t ? s.montar(l, t, { acao: "tente de novo; se repetir, salve o documento como .txt ou .pdf menor (ou divida em partes) e escolha-o outra vez." }) : null;
if (!t) l.innerHTML = '<p class="muted">Lendo…</p>';
var v = false;
var w = function (x, y) {
if (v) return; v = true;
if (u) u.parar();
if (t && t.cancelado) { l.innerHTML = '<p class="muted">Leitura cancelada. Escolha o arquivo de novo quando quiser.</p>'; return; }
if (!x && t) { t.falhar(y || "Não consegui ler o arquivo."); l.innerHTML = s.html(t.snap(), { acao: "tente de novo; se repetir, salve o documento como .txt ou .pdf menor (ou divida em partes) e escolha-o outra vez." }); return; }
if (t) t.finalizar();
try { p(x, y); } catch (z) { l.innerHTML = '<p class="muted">Falha ao ler: ' + e((z && z.message) || z) + "</p>"; }
};
try { j._lerArquivo(q, w, t); } catch (x) { w(null, "Falha ao ler: " + ((x && x.message) || x)); }
return;
}
if (!o || !String(o.value || "").trim()) { l.innerHTML = '<p class="muted">Cole um texto ou escolha um arquivo.</p>'; return; }
p(a.MorLeitor.deMemorial(String(o.value), j._optsLeitor()), null);
},
_escutarDoc: function () {
if (j._escutando || typeof document === "undefined") return;
j._escutando = true;
document.addEventListener("change", function (k) {
var l = k.target;
if (l && l.getAttribute && l.getAttribute("data-mor-bdi")) {
var m = a.App, n = m && m.orcAtual; if (!n) return;
var o = !!l.checked; j.definirMostrarBdi(n, o); try { m.persistir({ semBackupModal: true }); } catch (r) {}
var p = document.getElementById("mor-bdi-est"), q = document.getElementById("mor-bdi-previa");
if (p) { p.textContent = o ? "LIGADO" : "DESLIGADO"; p.style.background = o ? "#16a34a22" : "#b4231822"; p.style.color = o ? "#16a34a" : "#b42318"; }
if (q) q.textContent = j.textoPreviaBdi(n, o);
}
});
document.addEventListener("click", function (k) {
var l = k.target;
var m = l && l.getAttribute && l.getAttribute("data-mor-doc-item");
if (m !== null && m !== undefined && m !== "" && j._plano && j._plano.itens[Number(m)]) { j._plano.itens[Number(m)].marcado = !!l.checked; return; }
var n = l && l.getAttribute && l.getAttribute("data-mor-doc-todos");
if (n !== null && n !== undefined && j._plano) {
j._plano.itens.forEach(function (P) { var Q = P.resolucao || {}; if (Q.codigo && (Q.estado === "casado" || Q.estado === "codigo-do-documento")) P.marcado = n === "1"; });
var o = document.getElementById("mor-doc-res"); if (o) o.innerHTML = j.htmlPlano(j._plano); return;
}
if (l && l.getAttribute && l.getAttribute("data-mor-doc-abrir-projeto")) { k.preventDefault(); j.abrirProjeto(); return; }
var p = l && l.getAttribute && l.getAttribute("data-mor-aceitar");
if (p !== null && p !== undefined && p !== "" ) {
var q = j.aceitarComposicao(Number(p));
if (q.ok) { var r = document.getElementById("mor-doc-res"); if (r) r.innerHTML = j.htmlPlano(j._plano); UI.toast("Composição " + q.codigo + " gravada na base PRÓPRIA e na memória.", "ok"); } else UI.toast(q.motivo, "erro");
return;
}
var s = l && l.closest && l.closest("#modal-bg");
if (s && l.getAttribute && l.getAttribute("data-mor-porque")) { var t = l.getAttribute("data-mor-porque").split("|"); j.porque(a.App, t[0], t[1]); return; }
if (s && l.getAttribute && l.getAttribute("data-mor-ok")) { var u = l.getAttribute("data-mor-ok").split("|"); j.confirmarOk(a.App, u[0], u[1]); var v = document.querySelector("#modal-bg .body"); if (v && /Conferência/.test(((document.querySelector("#modal-bg h2") || {}).textContent) || "")) v.innerHTML = j.htmlConferencia(a.App.orcAtual); return; }
var w = l && l.getAttribute && l.getAttribute("data-mor-sug");
if (w) { var x = w.split("|"); if (j.escolherSugestao(Number(x[0]), x[1], x[2])) { var y = document.getElementById("mor-doc-res"); if (y) y.innerHTML = j.htmlPlano(j._plano); } return; }
var z = l && l.getAttribute && l.getAttribute("data-mor-ens");
if (z) {
var A = document.querySelector('[data-mor-ens-txt="' + z + '"]'), B = document.querySelector('[data-mor-ens-int="' + z + '"]');
var C = A && B ? j.ensinar(Number(z), A.value, B.value) : { ok: false, motivo: "campos ausentes" };
if (C.ok) j.lerDocumento(); else UI.toast(C.motivo || "Não consegui ensinar.", "erro");
return;
}
var D = l && l.getAttribute && l.getAttribute("data-mor-esq");
if (D) { var E = D.split("|"), F = j.memoria(); if (F && a.MorMemoria.esquecer(F.mem, E[0], E[1])) { F.salvar(); var G = document.getElementById("mor-mem-corpo"); if (G) G.innerHTML = j.htmlMemoria(F.mem); } return; }
var H = l && l.getAttribute && l.getAttribute("data-mor-mem");
if (H) {
var I = j.memoria(), J = document.getElementById("mor-mem-json");
if (H === "exportar" && I && J) J.value = a.MorMemoria.exportar(I.mem);
if (H === "importar" && I) {
var K = document.getElementById("mor-mem-arq"), L = function (P) { var Q = a.MorMemoria.importar(I.mem, P, "mesclar"); if (!Q.ok) { UI.toast(Q.motivo, "erro"); return; } I.mem = Q.mem; j._mem.mem = Q.mem; I.salvar(); var R = document.getElementById("mor-mem-corpo"); if (R) R.innerHTML = j.htmlMemoria(Q.mem); UI.toast("Memória importada (somada à atual; correções suas vencem).", "ok"); };
if (K && K.files && K.files[0]) { var M = new FileReader(); M.onload = function () { L(String(M.result)); }; M.readAsText(K.files[0]); } else if (J && J.value.trim()) L(J.value);
else UI.toast("Escolha um arquivo .json ou cole o JSON.", "info");
}
return;
}
var N = l && l.getAttribute && l.getAttribute("data-mor-auto");
if (N) { try { j.acaoAutomacao(N); } catch (P) { UI.toast("Falha na automação: " + ((P && P.message) || P), "erro"); } return; }
if (l && l.id === "mor-doc-mem") { k.preventDefault(); j.abrirMemoria(); return; }
if (l && l.id === "mor-doc-ler") { k.preventDefault(); try { j.lerDocumento(); } catch (P) { var O = document.getElementById("mor-doc-res"); if (O) O.innerHTML = '<p class="muted">Falha ao ler: ' + e((P && P.message) || P) + "</p>"; } }
});
},
_aplicarPlano: function (k, l) {
var m = a.Orcamento, n = d.garantir(k), o, p = { etapas: 0, inseridos: 0, pendentes: 0, semPreco: 0 };
d.definirParams(k, l.obra || {});
for (o in (l.respostas || {})) if (Object.prototype.hasOwnProperty.call(l.respostas, o)) d.definirResposta(k, o, l.respostas[o]);
var q = {}; (k.etapas || []).forEach(function (u) { q[c.semAcento(u.nome)] = u; });
l.etapas.forEach(function (u) { if (!q[c.semAcento(u.nome)]) { m.addEtapa(k, u.nome); p.etapas++; } });
(k.etapas || []).forEach(function (u) { q[c.semAcento(u.nome)] = u; });
var r = m.garantirConfig ? m.garantirConfig(k) : {}, s = {}, t = [];
l.itens.forEach(function (u, v) {
var w = u.resolucao || {};
if ((w.estado === "casado" || w.estado === "codigo-do-documento") && w.codigo && u.marcado === true) {
var x = u.etapa ? c.etapa(u.etapa) : null, y = x ? x.etapa : (u.etapaNome || "SERVIÇOS DO DOCUMENTO");
var z = q[c.semAcento(y)];
if (!z) { m.addEtapa(k, y); (k.etapas || []).forEach(function (A) { q[c.semAcento(A.nome)] = A; }); z = q[c.semAcento(y)]; }
(s[z.id] = s[z.id] || []).push({
etapa: y, codigo: w.codigo, fonte: w.fonte || "SINAPI", descricao: u.descricao, unidade: u.unidade, quantidade: u.quantidade, formula: "do documento: " + u.bruto, estado: "ok",
mor: { regra: "doc." + (v + 1), formula: "", premissas: ["Quantidade escrita no documento: " + u.bruto], origem: w.aceita ? "composta" : (w.estado === "casado" ? (w.via === "memoria" ? "memoria" : "casador") : "documento"), confianca: w.estado === "casado" ? "media" : "alta", codigos: [w.codigo], intencao: u.busca || "", elementoOrigem: u.bruto || "", vars: {}, conferido: false, casamento: w.estado === "casado" ? { confianca: w.confianca, motivo: w.motivo } : undefined }
});
} else t.push({ bruto: u.bruto, quantidade: u.quantidade, unidade: u.unidade, etapa: u.etapa || u.etapaNome || "", motivo: ((w.estado === "casado" || w.estado === "codigo-do-documento") && w.codigo) ? "resolvido (" + w.fonte + " " + w.codigo + ") mas NÃO marcado na prévia — marque para entrar" : (w.motivo || ""), sugestoes: (w.sugestoes || []).map(function (A) { return A.codigo; }), composicao: w.composicao ? { codigo: w.composicao.codigo, familia: w.composicao.familia, referencia: w.composicao.referencia } : null });
});
Object.keys(s).forEach(function (u) {
var v = s[u], w = v.map(function (y) { return y.mor.regra; });
var x = d.inserir(k, u, { itens: v }, w, {
Orcamento: m, permitirZerado: !!r.permitirZerado,
obter: function (y, z) { return j._obterBase(y, z); },
totalItens: m.totais(k).qtdItens, limiteItens: (typeof Auth !== "undefined" && Auth.limite) ? Auth.limite("limiteItensPorOrcamento") : 0
});
p.inseridos += x.inseridos; p.semPreco += x.semPreco.length;
});
p.pendentes = t.length;
n.documento = { v: 1, origem: l.origem, tipologia: l.tipologia, pendentes: t, naoEntendidas: l.naoEntendidas, conflitos: l.conflitos, negados: l.negados, prazo: l.prazo || null, edital: l.edital || null, relatorio: l.relatorio, em: new Date().toISOString() };
return p;
},
_campo: function (k, l, m) {
var n = m + k.id, o = l;
if (k.tipo === "bool" || k.bool) return '<label class="ow-check" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="' + e(n) + '"' + (o ? " checked" : "") + "> <span>" + e(k.txt) + "</span></label>";
var p = '<div class="field"><label for="' + e(n) + '">' + e(k.txt) + (k.daMemoria ? ' <span class="muted" style="font-weight:400;font-size:12px">(padrão da sua empresa)</span>' : "") + "</label>";
if (k.op) {
p += '<select id="' + e(n) + '">' + k.op.map(function (q) { return '<option value="' + e(q) + '"' + (q === o ? " selected" : "") + ">" + e((k.rotulos && k.rotulos[q]) || q) + "</option>"; }).join("") + "</select>";
} else {
p += '<input id="' + e(n) + '" inputmode="decimal" value="' + e(g(o) ? "" : String(o).replace(".", ",")) + '">';
}
return p + "</div>";
},
htmlPainel: function (k) {
var l = k.previa, m = "";
var n = !!(l && l.precisaObra) || g(k.obra.area);
m += '<details' + (n ? " open" : "") + ' class="mor-obra"><summary><b>Parâmetros da obra</b>' + (k.tipologiaRotulo ? ' <span class="muted">— ' + e(k.tipologiaRotulo) + "</span>" : "") + "</summary>" +
'<div class="row" style="flex-wrap:wrap;gap:8px">' + c.PERGUNTAS_OBRA.map(function (q) {
var r = { id: q.id, txt: q.txt, op: q.op, rotulos: q.rotulos, num: q.num };
var s = g(k.obra[q.id]) ? (q.opcional ? "" : q.padrao) : k.obra[q.id];
return '<div style="flex:1 1 150px">' + j._campo(r, s, "mor-o-") + "</div>";
}).join("") + "</div>" +
'<span class="muted" style="font-size:12px">Sem banheiros, quartos e perímetro o motor estima (e diz isso nas premissas). Informe o real para mais precisão.</span></details>';
if (!l || !l.ok) {
return m + '<div class="mod-aviso mod-aviso-alerta" role="status" style="margin-top:10px"><div class="mod-aviso-txt"><b>Falta um dado para calcular</b><span>' + e(((l && l.erros) || ["Informe a área da obra."]).join(" ")) + "</span></div></div>";
}
if (l.perguntas.length) {
m += '<div class="mod-sec" style="margin-top:10px"><div class="mod-sec-cab"><div><h2>Perguntas desta etapa</h2><p class="mod-sub">Já vêm com o padrão marcado — mude só o que for diferente.</p></div></div><div class="mod-sec-corpo"><div class="row" style="flex-wrap:wrap;gap:8px">' +
l.perguntas.map(function (q) { return '<div style="flex:1 1 200px">' + j._campo(q, q.valor, "mor-q-") + "</div>"; }).join("") + "</div></div></div>";
}
var o = l.itens.length, p = 0;
l.itens.forEach(function (q) { if (k.marcadas[q.mor.regra]) p++; });
m += '<div class="mod-sec" style="margin-top:10px"><div class="mod-sec-cab"><div><h2>Prévia dos itens</h2><p class="mod-sub">' + o + " item(ns) · " + p + ' marcado(s). Nada entra no orçamento até confirmar.</p></div>' +
'<div class="mod-sec-acoes"><button type="button" class="btn sm" data-mor-todos="1">Marcar todos</button> <button type="button" class="btn sm ghost" data-mor-todos="0">Desmarcar</button></div></div>' +
'<div class="mod-sec-corpo">';
if (!o) m += '<p class="muted">Com estas respostas nenhum item desta etapa se aplica.</p>';
else {
m += '<table class="tbl"><thead><tr><th></th><th>Item</th><th>Un</th><th class="right">Qtd</th><th>Origem</th></tr></thead><tbody>' + l.itens.map(function (q) {
var r = k.marcadas[q.mor.regra] ? " checked" : "";
var s = q.estado === "erro" ? "erro" : (h[q.mor.confianca] || "neutro");
var t = q.estado === "erro" ? "Fórmula inválida" : (q.estado === "qtdpendente" ? "Quantidade do projeto" : (q.codigo ? "SINAPI " + q.codigo : "Sem código — pendente"));
if (q.mor.origem === "casador" && q.codigo) t = (q.fonte || "SINAPI") + " " + q.codigo + " · casado pelo texto (" + Math.round((q.mor.casamento && q.mor.casamento.confianca || 0) * 100) + "%) — confira";
else if (q.mor.propostaComposicao) t = "Composição sugerida (" + q.mor.propostaComposicao.familia + ", ref. SINAPI " + q.mor.propostaComposicao.referencia.codigo + ") — a gravar na base própria";
return '<tr><td><input type="checkbox" data-mor-item="' + e(q.mor.regra) + '"' + r + ' aria-label="Incluir ' + e(q.descricao) + '"></td>' +
"<td><b>" + e(q.descricao) + '</b><div class="muted" style="font-size:12px">' + e(q.formula) + (q.erro ? " — " + e(q.erro) : "") + "</div></td>" +
"<td>" + e(q.unidade) + '</td><td class="right" title="' + e(q.mor.formula) + '">' + (q.estado === "qtdpendente" || q.estado === "erro" ? "—" : f(q.quantidade)) + "</td>" +
"<td>" + i(t, s) + "</td></tr>";
}).join("") + "</tbody></table>";
}
m += "</div></div>";
if (l.premissas && l.premissas.length) m += '<details style="margin-top:8px"><summary>Premissas desta estimativa (' + l.premissas.length + ")</summary><ul>" + l.premissas.map(function (q) { return "<li>" + e(q) + "</li>"; }).join("") + "</ul></details>";
if (l.avisos && l.avisos.length) m += '<p class="muted" style="font-size:12px">' + l.avisos.map(e).join(" ") + "</p>";
return m;
},
campoTipoSeAtivo: function (k) { if (!j.ativo()) return ""; j._escutarDoc(); return j.campoTipo(k); },
lerTipoDoAssistente: function () { var k = typeof document !== "undefined" ? document.getElementById("mor-tipologia") : null; return k ? String(k.value || "") : ""; },
aoCriarOrcamento: function (k, l) {
if (!j.ativo() || !l) return null;
try {
var m = d.nascer(k, l, a.Orcamento);
if (j._plano) { try { m.documento = j._aplicarPlano(k, j._plano); } catch (n) { m.documento = { erro: String((n && n.message) || n) }; } j._plano = null; }
return m;
} catch (n) { return { criadas: [], jaExistiam: [], erro: String((n && n.message) || n) }; }
},
botaoEtapa: function (k) {
if (!j.ativo() || !k || !c.etapaPorNome(k.nome)) return "";
var l = 0; try { var m = a.App && a.App.orcAtual; if (m && a.MorPorque) l = a.MorPorque.contar(m, k.id); } catch (n) { l = 0; }
return '<button class="btn sm" data-mor-etapa="' + e(k.id) + '" title="Perguntas desta etapa e prévia dos itens (você confirma o que entra)">Itens guiados</button>' +
(l ? ' <button class="btn sm" data-mor-ok-etapa="' + e(k.id) + '" title="Tirar a marca «conferir» de todas as linhas desta etapa">OK todos (' + l + ")</button>" : "");
},
aoAdicionarEtapa: function (k, l) {
if (!j.ativo() || !k || !k.orcAtual || !c.etapaPorNome(l)) return false;
var m = null, n = k.orcAtual.etapas || [];
for (var o = n.length - 1; o >= 0; o--) if (c.semAcento(n[o].nome) === c.semAcento(l)) { m = n[o]; break; }
if (!m) return false;
j.abrirEtapa(k, m.id);
return true;
},
_ctxBases: function (k) {
try {
if (!k || typeof k._orcmCtx !== "function") return null;
var l = k._orcmCtx({ fontes: ["SINAPI"], elaborar: false });
var m = typeof Analitico !== "undefined" && Analitico.carregado;
if (m) {
l.analitico = Analitico.todos();
l.competencia = Analitico.competencia || "";
l.resolve = function (n, o) { return k._cpResolve ? k._cpResolve(n, o) : null; };
l.codigosExistentes = k._cpCodigosExistentes ? k._cpCodigosExistentes() : [];
}
return l;
} catch (n) { return null; }
},
_resolver: function (k) {
try {
var l = k.previa; if (!l || !l.ok || !a.Mor || !a.Mor.resolverPendentes) return;
var m = l.itens.filter(function (o) { return !o.codigo && o.estado !== "erro"; });
if (!m.length) return;
k.cacheRes = k.cacheRes || {};
var n = [];
m.forEach(function (o) {
var p = k.cacheRes[o.mor.regra];
if (p) { o.codigo = p.codigo; o.fonte = p.fonte; o.mor = p.mor; if (p.compPropria) o.compPropria = p.compPropria; } else n.push(o);
});
if (!n.length) return;
if (!k.ctxBases) k.ctxBases = j._ctxBases(k.app);
if (!k.ctxBases) return;
a.Mor.resolverPendentes(n, k.ctxBases, {});
n.forEach(function (o) {
if (o.mor.origem === "composta") {
o.mor.propostaComposicao = o.mor.composicao; delete o.mor.composicao; delete o.compPropria;
o.codigo = ""; o.fonte = ""; o.mor.origem = "catalogo"; o.mor.confianca = "pendente";
}
k.cacheRes[o.mor.regra] = { codigo: o.codigo, fonte: o.fonte, mor: o.mor };
});
} catch (o) { }
},
_marcarTudo: function (k) {
var l = j._st; if (!l || !l.previa || !l.previa.itens) return;
l.previa.itens.forEach(function (m) { if (k) l.marcadas[m.mor.regra] = true; else delete l.marcadas[m.mor.regra]; });
},
_recalcular: function () {
var k = j._st, l = document, m;
if (!k) return;
c.PERGUNTAS_OBRA.forEach(function (o) { var p = l.getElementById("mor-o-" + o.id); if (p) k.obra[o.id] = String(p.value || "").replace(/^\s+|\s+$/g, ""); });
var n = k.previa && k.previa.perguntas || [];
n.forEach(function (o) {
var p = l.getElementById("mor-q-" + o.id); if (!p) return;
var q = o.tipo === "bool" ? p.checked : p.value;
if (String(q) !== String(o.valor)) k.respostas[o.id] = q;
});
Array.prototype.forEach.call(l.querySelectorAll("[data-mor-item]"), function (o) { if (o.checked) k.marcadas[o.getAttribute("data-mor-item")] = true; else delete k.marcadas[o.getAttribute("data-mor-item")]; });
j._atualizar();
},
_atualizar: function () {
var k = j._st, l = k.app, m = l.orcAtual;
k.previa = d.previa(m, k.catId, k.respostas, k.obra, j._padroes(m));
j._resolver(k);
var n = document.getElementById("mor-corpo");
if (n) { n.innerHTML = j.htmlPainel(k); j._ligar(n); }
},
_ligar: function (k) {
Array.prototype.forEach.call(k.querySelectorAll("input,select"), function (l) {
l.addEventListener("change", function () { j._recalcular(); });
});
Array.prototype.forEach.call(k.querySelectorAll("[data-mor-todos]"), function (l) {
l.addEventListener("click", function () { j._marcarTudo(l.getAttribute("data-mor-todos") === "1"); j._atualizar(); });
});
},
abrirEtapa: function (k, l) {
var m = k && k.orcAtual; if (!m) return;
var n = null; (m.etapas || []).forEach(function (t) { if (t.id === l) n = t; });
var o = n ? c.etapaPorNome(n.nome) : null;
if (!o) { UI.toast("Esta etapa ainda não tem itens guiados no catálogo.", "info"); return; }
if (Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(m)) { UI.toast("Este orçamento está aprovado — crie uma revisão para acrescentar itens.", "erro"); return; }
var p = d.garantir(m), q = c.tipologia(p.tipologia);
var r = {}; d.CAMPOS_OBRA.forEach(function (t) { if (!g(p.params[t])) r[t] = p.params[t]; });
j._st = { app: k, etapaOrcId: n.id, catId: o.id, obra: r, respostas: {}, marcadas: {}, previa: null, tipologiaRotulo: q ? q.rotulo : "" };
j._st.previa = d.previa(m, o.id, {}, r, j._padroes(m));
j._resolver(j._st);
UI.modal("Itens guiados — " + n.nome,
'<div id="mor-corpo">' + j.htmlPainel(j._st) + "</div>",
[
{ texto: "Cancelar", classe: "ghost", onClick: function () { j._st = null; UI.fecharModal(); } },
{ texto: "Inserir os itens marcados", classe: "primary", onClick: function () { j.confirmar(); } }
]);
var s = document.getElementById("mor-corpo"); if (s) j._ligar(s);
},
confirmar: function () {
var k = j._st; if (!k) return;
j._recalcular();
var l = k.app, m = l.orcAtual, n = k.previa;
if (!n || !n.ok) { UI.toast("Informe a área da obra para calcular as quantidades.", "erro"); return; }
var o = Object.keys(k.marcadas);
if (!o.length) { UI.toast("Marque ao menos um item na prévia.", "info"); return; }
d.definirParams(m, k.obra);
Object.keys(k.respostas).forEach(function (w) { d.definirResposta(m, w, k.respostas[w]); });
var p = Orcamento.garantirConfig(m);
var q = d.inserir(m, k.etapaOrcId, n, o, {
Orcamento: Orcamento, permitirZerado: !!p.permitirZerado,
obter: function (w, x) { return j._obterBase(w, x); },
totalItens: Orcamento.totais(m).qtdItens, limiteItens: Auth.limite("limiteItensPorOrcamento")
});
if (q.recusado && !q.inseridos) { UI.toast(q.recusado, "erro"); return; }
if (l.expandirEtapa) { try { l.expandirEtapa(k.etapaOrcId, ""); } catch (w) {} }
var r = j.memoria(), s = [];
if (r) {
var t = m.mor && m.mor.tipologia;
Object.keys(k.respostas).forEach(function (w) { a.MorMemoria.registrarResposta(r.mem, t, w, k.respostas[w]); });
r.salvar();
}
try { s = j.perfilEAlertas(m); } catch (w) { s = []; }
var u = l.persistir(); UI.fecharModal(); l.render(); j._st = null;
if (l._gravou && !l._gravou(u)) return;
var v = q.inseridos + " item(ns) inserido(s)";
if (q.jaExistiam) v += "; " + q.jaExistiam + " já estava(m) na etapa";
if (q.pendentes) v += "; " + q.pendentes + " pendente(s) de código ou quantidade";
if (q.semPreco.length) v += ". " + q.semPreco.length + " ficou(aram) de fora por falta de preço na base — libere “Permitir insumos com preço zerado” em Parâmetros ou resolva no Orçamentista";
if (s.length) v += ". Confira a faixa: " + s.slice(0, 3).join("; ");
UI.toast(v + ".", (q.semPreco.length || s.length) ? "info" : "ok", (q.semPreco.length || s.length) ? 9000 : 4000);
}
};
if (typeof module !== "undefined" && module.exports) module.exports = j;
a.MorUI = j;
})(typeof window !== "undefined" ? window : globalThis);
