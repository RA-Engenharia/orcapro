/*RA:e13907c4d08dca2deeac1ccf9db9c40b:2bc58b5a788e46a882242d7a37c7985a*/
(function (a) {
"use strict";
if (typeof App === "undefined" || typeof UI === "undefined") return;
var b = function (i, j) { return (typeof Icones !== "undefined" && Icones.get) ? Icones.get(i, j || 15) : ""; };
var c = function (i) { return Util.esc(String(i == null ? "" : i)); };
var d = { casado: "Casado", revisar: "Revisar", propria: "Própria", pendente: "Pendente" };
var e = { casado: "#16a34a", revisar: "#f59e0b", propria: "#2e6f9e", pendente: "#dc2626" };
var f = { codigo: "código na base declarada", "codigo-inferido": "código nas bases", "descricao-exata": "descrição idêntica", descricao: "descrição parecida", "analogia-oficial": "análoga oficial", analogia: "composição própria (analogia)", ia: "escolha da IA", nenhum: "sem correspondência" };
UI.renderOrcamentistaConfig = function (i) {
var j = (typeof Bases !== "undefined" && Bases.lista) ? Bases.lista() : [];
j.sort(function (q, r) { return (q.fonte === "SINAPI" ? 0 : 1) - (r.fonte === "SINAPI" ? 0 : 1); });
var k = j.map(function (q) {
var r = q.ativa !== false;
return '<label style="display:flex;gap:8px;align-items:center;padding:6px 8px;border:1px solid var(--linha);border-radius:8px;margin-bottom:6px">' +
'<input type="checkbox" class="orcm-fonte" value="' + c(q.fonte) + '"' + (r ? " checked" : "") + '>' +
'<span class="pill ' + c((q.cor || q.fonte || "").toLowerCase()) + '">' + c(q.label || q.fonte) + '</span>' +
'<span class="muted" style="font-size:12px">' + c((q.competencia || "") + (q.uf ? " · " + q.uf : "")) + " · " + Util.fmtNum(q.total || 0, 0) + " itens</span>" +
'<span style="flex:1"></span><label style="font-size:11px;display:flex;align-items:center;gap:4px">prioridade <input type="number" class="orcm-prio" data-fonte="' + c(q.fonte) + '" min="1" max="99" value="' + (q.fonte === "SINAPI" ? 1 : 2) + '" style="width:52px;padding:2px 4px"></label></label>';
}).join("");
var l = {};
(i.etapas || []).forEach(function (q) { (q.itens || []).forEach(function (r) { if (r.fonte) l[r.fonte] = (l[r.fonte] || 0) + 1; }); });
var m = Object.keys(l).map(function (q) { return q + " (" + l[q] + ")"; }).join(", ");
var n = (App._orcmFamiliaLic && App._orcmFamiliaLic()) || null, o = "";
if (n && typeof Licitacao !== "undefined") {
var p = Licitacao.basesExigidas(App.orcAtual).filter(function (q) { return q.catId === n; })[0];
o = '<p style="font-size:12.5px;margin:0 0 8px;padding:6px 8px;border-left:3px solid var(--amarelo,#b45309);background:rgba(234,88,12,.08)"><b>Licitação:</b> o edital exige ' +
c(p ? Licitacao.fmtBase(p) : n) + ". Para item SINAPI o Orçamentista usa <b>só " + (n === "SINAPI_DES" ? "a SINAPI desonerada" : "a SINAPI onerada") +
"</b> (mesmo desmarcada abaixo) — nunca a do outro regime.</p>";
}
return '<p style="font-size:13px;margin:0 0 8px">O agente vai casar <b>' + i.total + ' item(ns)</b> pelo <b>código</b> (na base que a planilha declara, depois nas bases abaixo, na ordem de prioridade), depois pela <b>descrição</b>; o que não existir em nenhuma base vira <b>composição própria com insumos e coeficientes</b>, elaborada por analogia com a base analítica SINAPI.</p>' +
o +
(m ? '<p class="muted" style="font-size:12px;margin:0 0 8px">Fontes declaradas na planilha: ' + c(m) + '.</p>' : '') +
(j.length ? k : '<p class="muted">Nenhuma base carregada — abra Tabelas e carregue a SINAPI ou importe a planilha do órgão.</p>') +
'<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px">' +
'<label style="font-size:12.5px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="orcm-elaborar" checked> Elaborar composição própria (analogia, com coeficientes)</label>' +
'<label style="font-size:12.5px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="orcm-planilha-vence" checked> Preço da planilha prevalece quando existir</label>' +
(i.modo === "orcamento" ? '<label style="font-size:12.5px;display:flex;gap:6px;align-items:center"><input type="checkbox" id="orcm-so-sem-preco" checked> Só itens sem preço (desmarque para reprocessar todos)</label>' : '') +
'</div>' +
'<p class="muted" style="font-size:11px;margin:10px 0 0">Nada é inventado: sem correspondência e sem análoga, o item fica <b>pendente</b> (casca de composição própria, para você completar). Toda decisão sai com fonte, código, confiança e motivo.</p>';
};
UI.renderOrcamentistaRevisao = function (i) {
var j = i.plano || [], k = (typeof Orcamentista !== "undefined") ? Orcamentista.resumo(j) : {};
var l = function (p) { return '<span class="g-pill" style="background:' + e[p] + '22;color:' + e[p] + '">' + d[p] + ': <b>' + (k[p] || 0) + '</b></span>'; };
var m = i.filtro || "todos";
var n = '<p id="orcm-recado" role="alert" style="color:var(--vermelho,#b91c1c);font-weight:600;font-size:12.5px;margin:0 0 8px' + (i.recado ? "" : ";display:none") + '">' + c(i.recado || "") + "</p>";
n += '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:8px">' + l("casado") + l("revisar") + l("propria") + l("pendente") +
'<span class="muted" style="font-size:12.5px">' + k.total + " itens · custo direto " + Util.fmtMoeda(k.custoDireto || 0) + (k.semPreco ? " · " + k.semPreco + " sem preço" : "") + "</span>" +
'<span style="flex:1"></span><select id="orcm-filtro" style="font-size:12px;padding:3px 6px">' +
["todos", "revisar", "pendente", "propria", "casado"].map(function (p) { return '<option value="' + p + '"' + (m === p ? " selected" : "") + ">" + (p === "todos" ? "Todos" : d[p]) + "</option>"; }).join("") + "</select></div>";
var o = [];
j.forEach(function (p) {
if (m !== "todos" && p.status !== m) return;
var q = p.item, r = "";
p.candidatos.forEach(function (v, w) {
var x = "[" + v.fonte + "] " + v.item.codigo + " · " + String(v.item.descricao || "").slice(0, 70) + " · " + Util.unidadeExibir(v.item.unidade || "") + " · " + Util.fmtMoeda(v.item.custoUnitario || 0) + " (" + Math.round(v.score * 100) + "%)";
r += '<option value="c' + w + '"' + ((p.status === "casado" || p.status === "revisar") && p.escolhido === w ? " selected" : "") + ">" + c(x) + "</option>";
});
if (p.comp && (p.comp.insumos || []).length) r += '<option value="propria"' + (p.status === "propria" ? " selected" : "") + ">" + c("[PRÓPRIA] " + (p.comp.codigo || "nova") + " · " + p.comp.insumos.length + " insumos · " + Util.fmtMoeda(p.custoUnitario) + "/" + Util.unidadeExibir(p.comp.unidade || q.unidade)) + "</option>";
r += '<option value="pendente"' + (p.status === "pendente" ? " selected" : "") + ">— Pendente (casca de composição própria, sem preço) —</option>";
var s = Number(q.custoUnitario) > 0 ? '<div class="muted" style="font-size:11px">planilha: ' + Util.fmtMoeda(q.custoUnitario) + "</div>" : "";
var t = (p.avisos || []).length ? '<div class="muted" style="font-size:11px;margin-top:3px;color:var(--amarelo,#92400e)" title="' + c(p.avisos.join("\n")) + '">' + p.avisos.map(function (v) { v = String(v); return c(v.length > 220 ? v.slice(0, 217) + "…" : v); }).join("<br>") + "</div>" : "";
var u = (p.status === "propria" && p.comp) ? ' <button class="btn ghost sm" data-orcm-ver="' + p.i + '" title="Ver insumos e coeficientes">' + b("tabela", 13) + "</button>" : "";
o.push('<tr data-orcm-i="' + p.i + '"><td style="font-size:11px;color:var(--fraca)">' + c(q.numero || (p.i + 1)) + "</td>" +
"<td><div>" + c(q.descricao) + '</div><div class="muted" style="font-size:11px">' + c((q.fonte ? q.fonte + " " : "") + (p.codigoLido || "sem código")) + " · " + c(Util.unidadeExibir(q.unidade)) + " · qtd " + Util.fmtNum(q.quantidade, 2) + "</div></td>" +
'<td><select class="orcm-dec" data-i="' + p.i + '" style="max-width:420px;font-size:12px">' + r + "</select>" + u +
'<div class="muted" style="font-size:11px;margin-top:3px">' + c(f[p.via] || p.via) + (p.motivo ? " — " + c(p.motivo) : "") + "</div>" + t + "</td>" +
'<td class="num">' + Util.fmtMoeda(p.status === "pendente" ? 0 : p.custoUnitario) + s + "</td>" +
'<td><span class="g-pill" style="background:' + e[p.status] + '22;color:' + e[p.status] + '">' + d[p.status] + (p.confianca ? " " + p.confianca + "%" : "") + "</span></td></tr>");
});
n += '<div style="max-height:420px;overflow:auto;border:1px solid var(--linha);border-radius:8px"><table class="tbl"><thead><tr><th>#</th><th>Item da planilha</th><th>Decisão do orçamentista</th><th class="num">Custo unit.</th><th>Status</th></tr></thead><tbody>' +
(o.join("") || '<tr><td colspan="5" class="muted">Nada neste filtro.</td></tr>') + "</tbody></table></div>";
n += '<p class="muted" style="font-size:11px;margin:8px 0 0">Bases varridas, na ordem: <b>' + c((i.fontes || []).join(" › ")) + '</b>. Composições próprias são gravadas na sua base PRÓPRIA com os insumos e coeficientes (analítico disponível no orçamento). Itens pendentes entram com custo R$ 0,00 e uma casca de composição para você completar.</p>';
return '<div id="orcm-body">' + n + "</div>";
};
App.orcamentistaDaImportacao = function () {
if (this._trialBloqueado && this._trialBloqueado()) { this._avisoTrial(); return; }
if (this._orcNovoRecusado && this._orcNovoRecusado()) return;
var i = this._imp && this._imp.res;
if (!i || !i.etapas || !i.etapas.length) { UI.toast("Nada para o orçamentista — ajuste o mapeamento das colunas e clique Reanalisar.", "erro"); return; }
var j = String(this._imp.nome || "Orçamento importado").replace(/\.(xlsx|xls|csv)$/i, "");
this._orcm = { modo: "importacao", etapas: i.etapas, nome: j, total: i.resumo.itens };
this._orcmAbrirConfig();
};
App.orcamentistaDoOrcamento = function () {
var i = this.orcAtual; if (!i) return;
if (this._trialBloqueado && this._trialBloqueado()) { this._avisoTrial(); return; }
if (typeof Licitacao !== "undefined" && Licitacao.temBasesExigidas && Licitacao.temBasesExigidas(i) && this._licCtxBases) {
var j = Licitacao.basesPendentes(i, this._licCtxBases());
if (j.length) {
UI.modal(b("alerta") + " Bases exigidas pelo edital — o Orçamentista espera",
'<p style="font-size:13px;margin-top:0">O edital fixa a tabela de preços, e ' + (j.length === 1 ? "esta" : "estas " + j.length) +
' ainda não ' + (j.length === 1 ? "está" : "estão") + ' em uso. Instale a exigida ou registre o uso de outra — a escolha sai na justificativa de preços.</p>' +
UI._licBasesLinhas(j),
[{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
return;
}
}
if (typeof Orcamento !== "undefined" && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(i)) {
var k = this;
UI.modal(b("cadeado") + " Orçamento aprovado — o Orçamentista não roda nele",
'<p style="font-size:13px">O <b>' + c(i.numero || i.nome || "") + '</b> está <b>aprovado</b>. ' +
'O Orçamentista troca código e preço dos itens, e o que foi aprovado é o preço que chegou ao cliente.</p>' +
'<p class="muted" style="font-size:12.5px">O caminho é a <b>revisão</b>: ela nasce como orçamento próprio, com todo o conteúdo copiado, e o aprovado fica intacto para consulta. Dentro dela, clique em Orçamentista de novo.</p>',
[
{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); } },
{ texto: b("mais") + " Criar revisão", classe: "success", onClick: function () { UI.fecharModal(); k.criarRevisao(i); } }
]);
return;
}
var l = [];
Util.arr(i.etapas).forEach(function (n) {
var o = { nome: n.nome, codigo: n.codigo, itens: [] };
Util.arr(n.itens).forEach(function (p) {
var q = p.codigo && p.codigo !== "—" ? String(p.codigo) : "", r = p.baseFonte || (p.origem === "SINAPI" ? "SINAPI" : "");
var s = "";
if (q && r === "PROPRIA" && typeof Bases !== "undefined") {
var t = Bases.obter("PROPRIA", q);
if (t && (t.pendente || !((t.insumos || []).length) && !(Number(t.custoUnitario) > 0))) { s = q; q = ""; r = ""; }
}
o.itens.push({ _ref: p, codigo: q, fonte: r, cascaCodigo: s, descricao: p.descricao, unidade: p.unidade, quantidade: p.quantidade, custoUnitario: 0, custoPlanilha: Number(p.custoUnitario) || 0 });
});
if (o.itens.length) l.push(o);
});
var m = 0; l.forEach(function (n) { m += n.itens.length; });
if (!m) { UI.toast("O orçamento não tem itens.", "erro"); return; }
this._orcm = { modo: "orcamento", etapas: l, nome: i.nome, total: m, orcId: i.id, carimboEm: i.atualizadoEm };
this._orcmAbrirConfig();
};
App._orcmAbrirConfig = function () {
var i = this, j = this._orcm;
UI.modal(b("ia") + " Orçamentista — bases e regras", UI.renderOrcamentistaConfig(j), [
{ texto: "Cancelar", classe: "ghost", onClick: function () { UI.fecharModal(); if (j.modo === "importacao") i._abrirImportPreview(); } },
{ texto: b("ia") + " Rodar o orçamentista", classe: "primary", onClick: function () { i._orcmRodar(); } }
]);
};
App._orcmLerConfig = function () {
var i = [], j = {};
Array.prototype.forEach.call(document.querySelectorAll(".orcm-prio"), function (l) { j[l.dataset.fonte] = parseInt(l.value, 10) || 99; });
Array.prototype.forEach.call(document.querySelectorAll(".orcm-fonte:checked"), function (l) { i.push(l.value); });
i.sort(function (l, m) { return (j[l] || 99) - (j[m] || 99); });
var k = function (l) { var m = document.getElementById(l); return m ? !!m.checked : false; };
return { fontes: i, elaborar: k("orcm-elaborar"), planilhaVence: k("orcm-planilha-vence"), soSemPreco: document.getElementById("orcm-so-sem-preco") ? k("orcm-so-sem-preco") : false };
};
var g = { SINAPI: 1, SINAPI_DES: 1 };
App._orcmFamiliaLic = function () {
var i = this._orcm, j = this.orcAtual;
if (!i || i.modo !== "orcamento" || !j || j.id !== i.orcId || typeof Licitacao === "undefined" || !Licitacao.familiaSinapiExigida) return null;
return Licitacao.familiaSinapiExigida(j);
};
App._orcmFontesLic = function (i, j) {
if (!j) return i.slice();
var k = i.filter(function (l) { return !g[l] || l === j; });
if (k.indexOf(j) < 0) k.unshift(j);
return k;
};
App._orcmCtx = function (i) {
var j = this, k = this._orcmFamiliaLic();
var l = function (m) { return !!(k && g[m] && m !== k); };
return {
fontes: this._orcmFontesLic(i.fontes, k),
familiaLicitacao: k,
normalizar: function (m) { return Util.normalizar(m); },
unidadeChave: function (m) { return Util.unidadeChave ? Util.unidadeChave(m) : String(m || "").toLowerCase(); },
sinonimos: (typeof Escopo !== "undefined" && Escopo.SINONIMOS) || null,
ehCasca: function (m) { return !!m && m.origem === "PROPRIA" && (m.pendente || (!((m.insumos || []).length) && !(Number(m.custoUnitario) > 0))); },
obter: function (m, n) {
if (l(m)) return null;
var o = (m === "SINAPI") ? ((typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(n) : null)
: ((typeof Bases !== "undefined" && Bases.obter) ? Bases.obter(m, n) : null);
return (m === "PROPRIA" && this.ehCasca(o)) ? null : o;
},
itensDe: function (m) {
if (l(m)) return [];
if (m === "SINAPI") return (typeof Sinapi !== "undefined" && Sinapi._itens) || [];
var n = (typeof Bases !== "undefined" && Bases.extras) ? Bases.extras().filter(function (p) { return p.fonte === m; })[0] : null;
var o = n ? n.itens : [];
return m === "PROPRIA" ? o.filter(function (p) { return !this.ehCasca(p); }, this) : o;
},
buscar: function (m, n) {
if (typeof Bases === "undefined" || !Bases.buscar) return [];
var o = this;
return Bases.buscar(m, { max: (n && n.max) || 120, fontes: (n && n.fontes) || o.fontes, tipo: n && n.tipo })
.filter(function (p) { return !(p.fonte === "PROPRIA" && o.ehCasca(p.item)) && !l(p.fonte); })
.map(function (p) { return { item: p.item, fonte: p.fonte }; });
},
elaborar: i.elaborar ? function (m, n) {
if (typeof ComposicaoPropria === "undefined" || typeof Analitico === "undefined" || !Analitico.carregado) return { ok: false, erro: "analítico não carregado" };
return ComposicaoPropria.elaborar(m, {
analitico: Analitico.todos(),
resolve: function (o, p) { return j._cpResolve(o, p); },
precoOficial: function (o) { return j._cpPrecoOficial(o); },
codigosExistentes: j._cpCodigosExistentes().concat(n.codigosExistentes || []),
unidade: n.unidade || ""
});
} : null
};
};
App._orcmRodar = function () {
var i = this, j = this._orcm, k = this._orcmLerConfig();
if (!k.fontes.length) { UI.toast("Escolha pelo menos uma base para varrer.", "erro"); return; }
j.cfg = k;
var l = j.etapas;
if (j.modo === "orcamento" && k.soSemPreco) {
l = j.etapas.map(function (o) { return { nome: o.nome, codigo: o.codigo, itens: o.itens.filter(function (p) { return !(p.custoPlanilha > 0); }) }; }).filter(function (o) { return o.itens.length; });
if (!l.length) { UI.toast("Todos os itens já têm preço — desmarque 'só itens sem preço' para reprocessar.", "ok"); return; }
}
j.etapasRodadas = l;
UI.fecharModal();
var m = function () {
var o = i._orcmCtx(k); j.ctx = o;
UI.loading("Orçamentista: casando e precificando…");
var p = function (q) { var r = document.getElementById("ui-loading"), s = r && r.firstElementChild, t = s && s.lastChild; if (t && t.nodeType === 3) t.nodeValue = q; };
Orcamentista.planejarAsync(l, o, function (q, r) { p("Orçamentista: " + q + " de " + r + " itens…"); })
.then(function (q) { UI.loadingFim(); j.plano = q.plano; j.fontes = q.fontes; j.filtro = "todos"; i._orcmAbrirRevisao(); })
.catch(function (q) { UI.loadingFim(); UI.toast("O orçamentista falhou: " + (q && q.message ? q.message : q), "erro"); });
};
if (!k.elaborar || (typeof Analitico !== "undefined" && Analitico.carregado)) { m(); return; }
var n = this._prepararAnalitico();
UI.loading("Carregando a base analítica (insumos e coeficientes)…");
Analitico.carregarArquivo(n.alts).then(function () { UI.loadingFim(); m(); })
.catch(function () { UI.loadingFim(); UI.toast("Não consegui carregar o analítico — o orçamentista vai casar e precificar, mas sem elaborar composições próprias.", "erro"); k.elaborar = false; m(); });
};
App._orcmAbrirRevisao = function () {
var i = this, j = this._orcm;
var k = [
{ texto: "Voltar", classe: "ghost", onClick: function () { i._orcmAbrirConfig(); } },
{ texto: b("alvo") + " Refinar com IA", classe: "", onClick: function () { i._orcmRefinarIA(); } },
{ texto: b("check") + (j.modo === "importacao" ? " Criar orçamento com estas decisões" : " Aplicar no orçamento"), classe: "success", onClick: function () { i._orcmAplicar(); } }
];
var l = UI.modal(b("ia") + " Orçamentista — revisão das decisões (" + c(j.nome) + ")", UI.renderOrcamentistaRevisao(j), k);
var m = l && l.querySelector(".modal"); if (m) m.style.maxWidth = "1100px";
this._orcmLigar();
};
App._orcmLigar = function () {
var i = this, j = this._orcm, k = document.getElementById("orcm-body"); if (!k) return;
var l = document.getElementById("orcm-filtro");
if (l) l.onchange = function () { j.filtro = l.value; k.outerHTML = UI.renderOrcamentistaRevisao(j); i._orcmLigar(); };
Array.prototype.forEach.call(k.querySelectorAll(".orcm-dec"), function (m) {
m.onchange = function () {
var n = j.plano[parseInt(m.dataset.i, 10)]; if (!n) return;
var o = m.value;
if (o === "pendente") { n.status = "pendente"; n.via = "nenhum"; n.escolhido = -1; n.confianca = 0; n.motivo = "deixado pendente por você"; }
else if (o === "propria") { n.status = "propria"; n.via = "analogia"; n.escolhido = -1; n.fonte = "PROPRIA"; n.codigo = n.comp.codigo; n.motivo = "composição própria escolhida por você"; }
else { Orcamentista.aplicarCandidato(n, parseInt(o.slice(1), 10), null, j.ctx); n.motivo = "escolhido por você: " + n.motivo; }
n.decididoPeloUsuario = true;
var p = m.closest("tr"); if (p) { var q = document.createElement("tbody"); q.innerHTML = UI.renderOrcamentistaRevisao({ plano: [n], filtro: "todos", fontes: j.fontes }).match(/<tbody>([\s\S]*)<\/tbody>/)[1]; p.replaceWith(q.firstElementChild); i._orcmLigar(); }
};
});
Array.prototype.forEach.call(k.querySelectorAll("[data-orcm-ver]"), function (m) {
m.onclick = function () {
var n = j.plano[parseInt(m.dataset.orcmVer, 10)]; if (!n || !n.comp) return;
var o = n.comp, p = ComposicaoPropria.custo(o.insumos, o.metodo || "truncar2");
var q = { codigo: o.codigo || "(nova)", descricao: o.descricao, unidade: o.unidade, grupo: o.grupo || "Composição própria", custoUnitario: p.total, custoMO: p.mo, custoMAT: p.mat, custoEQ: p.eq,
insumos: (o.insumos || []).map(function (s) { return { tipo: "INSUMO", codigo: s.codigo, descricao: s.descricao, unidade: s.unidade, coeficiente: Number(s.coeficiente) || 0, custoUnitario: Number(s.custoUnitario) || 0, custoTotal: (Number(s.coeficiente) || 0) * (Number(s.custoUnitario) || 0), categoria: s.categoria || "MAT" }; }) };
var r = { st: j };
UI.modal(b("tabela") + " Composição própria elaborada — " + c(o.codigo || "") + (n.referencia ? " (a partir da " + c(n.referencia.codigo) + ")" : ""),
'<p class="muted" style="font-size:12px">' + c(o.observacao || "") + "</p>" + UI.renderInsumos(q, String(i._baseUf || (typeof Sinapi !== "undefined" ? Sinapi.uf : "") || "")),
[{ texto: "Voltar à revisão", classe: "primary", onClick: function () { i._orcm = r.st; i._orcmAbrirRevisao(); } }]);
};
});
};
App._orcmRaiz = function () {
var i = this._orcm;
if (i.raiz) return i.raiz;
var j = ((i.modo === "orcamento" || i.modo === "escopo" || i.modo === "pendentes") && this.orcAtual && this.orcAtual.id === i.orcId) ? this.orcAtual : null, k = "";
if (j) {
k = j.orcmRaiz || "";
if (!k) {
var l = [];
try { l = (typeof Store !== "undefined" && Store.listarOrcamentos) ? (Store.listarOrcamentos(Auth.empresaId()) || []) : []; } catch (q) { l = []; }
var m = {}; l.forEach(function (q) { if (q && q.id) m[q.id] = q; });
var n = j, o = 0;
while (n && !n.orcmRaiz && n.revisaoDe && m[n.revisaoDe] && o < 50) { n = m[n.revisaoDe]; o++; }
k = (n && (n.orcmRaiz || n.id)) || j.id || "";
}
}
k = String(k || "").replace(/[^A-Za-z0-9_.:-]/g, "").slice(0, 80);
if (!k) { var p = this._orcmAssinatura().slice().sort(); k = "imp_" + p.length.toString(36) + "_" + this._orcmHash(p.join(",")); }
return (i.raiz = k);
};
App._orcmHash = function (i) {
var j = 0x811c9dc5;
i = String(i || "");
for (var k = 0; k < i.length; k++) { j ^= i.charCodeAt(k); j = (j + (j << 1) + (j << 4) + (j << 7) + (j << 8) + (j << 24)) >>> 0; }
return ("0000000" + j.toString(16)).slice(-8);
};
App._orcmAssinatura = function () {
if (this._orcm && (this._orcm.modo === "escopo" || this._orcm.modo === "pendentes") && this._orcm.assinaturaEscopo) return this._orcm.assinaturaEscopo.slice();
var i = this, j = {}, k = [];
Util.arr(this._orcm && this._orcm.plano).forEach(function (l) {
var m = String((typeof Util !== "undefined" && Util.normalizar) ? Util.normalizar(l.item.descricao || "") : (l.item.descricao || "")).toUpperCase().replace(/\s+/g, " ").trim();
if (!m) return;
var n = i._orcmHash(m);
if (!j[n]) { j[n] = 1; k.push(n); }
});
return k.slice(0, 2000);
};
App._orcmPrecoModal = function (i, j) {
var k = this, l = i.regra || {}, m = i.precoCent > 0, n = !m || !!(i.carteira && i.carteira.suficiente);
var o = function (r) { return r === 1 ? "1 revisão incluída" : r + " revisões incluídas"; };
var p = '<p style="font-size:14px;margin-top:0" data-orcm="preco-texto"><b>' + c(i.texto || "") + "</b></p>";
if (l.escopo) {
p += '<p class="muted" style="font-size:12.5px">A IA estrutura o escopo, casa cada serviço com as bases e cria a composição própria do que nenhuma base tem. Ela nunca inventa código nem preço.</p>' +
'<p class="muted" style="font-size:12.5px">Regra: ' + (l.gratisPorMes === 1 ? "1 orçamento" : c(String(l.gratisPorMes)) + " orçamentos") + " por IA por mês incluído" + (l.gratisPorMes === 1 ? "" : "s") +
" no plano; depois, cada orçamento tem o preço calculado pelo tamanho do escopo, mostrado aqui ANTES de gerar. Confirmado, a IA fica liberada neste orçamento por " + c(String(l.janelaHoras || "")) +
" h. Se ela não entregar, o valor volta para a carteira.</p>";
} else if (l.porUso) {
p += '<p class="muted" style="font-size:12.5px">A IA escolhe entre os candidatos que o Orçamentista achou nas bases e propõe a estrutura das composições que nenhuma base tem. Ela nunca inventa código nem preço.</p>' +
'<p class="muted" style="font-size:12.5px">Regra: ' + (l.gratisPorMes === 1 ? "1 orçamento" : c(String(l.gratisPorMes)) + " orçamentos") + " por IA por mês incluído" + (l.gratisPorMes === 1 ? "" : "s") +
" no plano; depois, você paga " + c(l.preco || "o custo do uso") + (l.minimo ? " (mínimo " + c(l.minimo) + ")" : "") +
", calculado pelo número de linhas que a IA vai trabalhar e mostrado aqui ANTES. Confirmado, a IA fica liberada neste orçamento por " + c(String(l.janelaHoras || "")) +
" h. Se ela não responder, o valor volta para a carteira.</p>";
} else p +=
'<p class="muted" style="font-size:12.5px">A IA escolhe entre os candidatos que o Orçamentista achou nas bases e propõe a estrutura das composições que nenhuma base tem. Ela nunca inventa código nem preço.</p>' +
'<p class="muted" style="font-size:12.5px">Regra: ' + (l.gratisPorMes === 1 ? "1 orçamento" : c(String(l.gratisPorMes)) + " orçamentos") + " por IA por mês incluído" + (l.gratisPorMes === 1 ? "" : "s") + " no plano; depois, " + c(l.preco || "") +
" por orçamento, com " + o(l.revisoesIncluidas) + "; revisão extra, " + c(l.revisao || "") + ". Confirmado, a IA fica liberada neste orçamento por " + c(String(l.janelaHoras || "")) +
" h. Se ela não responder, o valor volta para a carteira.</p>";
if (m) p += '<p style="font-size:13px">Saldo da carteira de créditos: <b>' + c((i.carteira && i.carteira.saldo) || "") + "</b>" + (n ? "" : " — insuficiente.") + "</p>" +
(n ? "" : '<p class="muted" style="font-size:12.5px">' + c((i.compraCreditos && i.compraCreditos.texto) || "") + "</p>");
var q = [{ texto: "Voltar", classe: "ghost", onClick: function () { UI.fecharModal(); k._orcmVoltar(true); } }];
if (n) q.push({ texto: b("alvo") + (m ? " Confirmar " + c(i.preco || "") + " e usar a IA" : " Usar a IA (incluído)"), classe: "success", onClick: function () { j(); } });
else if (i.compraCreditos && i.compraCreditos.pix && typeof IAAcabamento !== "undefined" && IAAcabamento.comprarCreditos) q.push({ texto: "Comprar créditos (PIX)", classe: "success", onClick: function () {
var r = Math.max(0, (Number(i.precoCent) || 0) - (Number(i.carteira && i.carteira.saldoCent) || 0));
IAAcabamento.comprarCreditos({ valorCent: r, aoCreditar: function () { var s = k._orcm; if (s && (s.modo === "escopo" || s.modo === "pendentes") && s.retomarIA) s.retomarIA(); else k._orcmRefinarIA(); }, aoFechar: function () { k._orcmVoltar(true); } });
} });
UI.modal(b("ia") + " IA do Orçamentista — " + (m ? "o preço antes de usar" : "incluído no plano"), p, q);
};
App._orcmVoltar = function (i) {
var j = this._orcm;
if (j && (j.modo === "escopo" || j.modo === "pendentes")) {
UI.fecharModal();
if (i && typeof j.aoDesistir === "function") { var k = j.aoDesistir; j.aoDesistir = null; k(); }
return;
}
this._orcmAbrirRevisao();
};
App._orcmJanelaIA = function (i, j) {
var k = this, l = this._orcm;
if (l.janela && l.janela.ate > new Date().getTime() + 60000) { j(l.janela.id); return; }
var m = { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") };
var n = { raiz: this._orcmRaiz(), assinatura: this._orcmAssinatura() };
if (l.modo === "escopo" && l.escopo) n.escopo = l.escopo;
else if (l.uso) n.uso = l.uso;
var o = function (r, s) {
return fetch(i + r, { method: "POST", headers: m, body: JSON.stringify(s) })
.then(function (t) { return t.json().then(function (u) { return { status: t.status, j: u || {} }; }, function () { return { status: t.status, j: {} }; }); });
};
var p = function () { UI.loadingFim(); UI.toast("Sem conexão com o servidor de IA — nada foi cobrado.", "erro"); if (l.modo === "escopo" || l.modo === "pendentes") k._orcmVoltar(true); };
var q = function (r) {
var s = { raiz: n.raiz, assinatura: n.assinatura };
if (n.escopo) s.escopo = n.escopo;
if (n.uso) s.uso = n.uso;
if (r) s.orcamentoId = r;
UI.loading("Liberando a IA neste orçamento…");
o("/ia/orcamentista/abrir", s).then(function (t) {
UI.loadingFim();
if (t.status !== 200 || !t.j.ok) { UI.toast(t.j.error || ("Não consegui liberar a IA (HTTP " + t.status + ") — nada foi cobrado."), "erro"); UI.fecharModal(); k._orcmVoltar(true); return; }
l.janela = { id: t.j.sessao, ate: Date.parse(t.j.ate) || (new Date().getTime() + 3600000) };
if (t.j.cobrado) UI.toast("Cobrado " + t.j.cobrado.texto + " da carteira de créditos (saldo: " + t.j.cobrado.saldo + ").", "ok");
UI.fecharModal(); k._orcmVoltar(false);
j(l.janela.id);
}, p);
};
UI.loading("Consultando o preço da IA…");
o("/ia/orcamentista/preco", n).then(function (r) {
UI.loadingFim();
if (r.status === 404 || r.status === 503) { j(null); return; }
if (r.status !== 200 || !r.j.ok) { UI.toast(r.j.error || ("Não consegui consultar o preço da IA (HTTP " + r.status + ")."), "erro"); if (l.modo === "escopo" || l.modo === "pendentes") k._orcmVoltar(true); return; }
if (r.j.situacao === "aberta") { q(null); return; }
k._orcmPrecoModal(r.j, function () { q(r.j.orcamentoId || null); });
}, p);
};
App._orcmRefinarIA = function () {
var i = this, j = this._orcm, k = (typeof CONFIG !== "undefined" && CONFIG.iaBackend) ? CONFIG.iaBackend : "";
if (!k) { UI.toast("Servidor de IA não configurado.", "erro"); return; }
var l = j.plano.filter(function (n) { return n.status === "revisar" && n.candidatos.length >= 2 && !n.decididoPeloUsuario && !n.refinadoIA; });
var m = j.plano.filter(function (n) { return n.status === "pendente" && !n.decididoPeloUsuario && !n.refinadoIA; });
if (!l.length && !m.length) { UI.toast("Nada para a IA refinar: sem linhas em revisão ou pendentes.", "ok"); return; }
j.uso = { revisar: l.length, pendentes: m.length };
this._orcmJanelaIA(k, function (n) { i._orcmRefinarIAComJanela(k, n, l, m); });
};
App._orcmRefinarIAComJanela = function (i, j, k, l) {
var m = this, n = this._orcm;
var o = { "Content-Type": "application/json", "x-licenca": (typeof Licenca !== "undefined" ? Licenca.chave() : "") };
if (j) o["x-orcm-sessao"] = j;
UI.toast(b("alvo") + " IA: " + k.length + " em revisão, " + l.length + " pendente(s)…", "ok");
var p = 0, q = 0, r = false, s = "";
var t = function (y) {
if (y.status === 402 || (y.j && y.j.devolvido)) { s = (y.j && y.j.error) || "A janela da IA deste orçamento foi encerrada — confirme de novo."; n.janela = null; return true; }
return false;
};
var u = []; for (var v = 0; v < k.length; v += 6) u.push(k.slice(v, v + 6));
var w = u.reduce(function (y, z) {
return y.then(function () {
if (r || s) return;
var A = z.map(function (B) { return { descricao: B.item.descricao, unidade: B.item.unidade || "", candidatos: B.candidatos.slice(0, 3).map(function (C) { return { codigo: C.item.codigo, descricao: String(C.item.descricao || "").slice(0, 70), unidade: C.item.unidade }; }) }; });
return fetch(i + "/ia/casar", { method: "POST", headers: o, body: JSON.stringify({ itens: A }) })
.then(function (B) { return B.json().then(function (C) { return { status: B.status, j: C }; }, function () { return { status: B.status, j: {} }; }); })
.then(function (B) {
var C = B.j;
if (t(B)) return;
if (!C.ok && (B.status === 429 || /rate limit|429/i.test(String(C.error || "")))) { r = true; return; }
if (!C.ok || !C.escolhas) return;
C.escolhas.forEach(function (D) {
var E = z[D.i]; if (!E) return; E.refinadoIA = true;
if (!D.codigo) return;
for (var F = 0; F < E.candidatos.length; F++) {
if (String(E.candidatos[F].item.codigo) === String(D.codigo)) { Orcamentista.aplicarCandidato(E, F, "ia", n.ctx); E.motivo = "IA escolheu entre os candidatos do motor: " + E.motivo; p++; break; }
}
});
}, function () {});
});
}, Promise.resolve());
var x = w.then(function () {
if (r || s || !l.length) return;
var y = l.slice(0, 20).map(function (z) { return { i: z.i, descricao: z.item.descricao, unidade: z.item.unidade || "" }; });
return fetch(i + "/ia/compor", { method: "POST", headers: o, body: JSON.stringify({ itens: y }) })
.then(function (z) { return z.json().then(function (A) { return { status: z.status, j: A }; }, function () { return { status: z.status, j: {} }; }); })
.then(function (z) {
if (t(z)) return;
if (z.status === 404) { UI.toast("O servidor de IA ainda não tem a rota /ia/compor — pendentes ficam para você completar.", "erro"); return; }
var A = z.j; if (!A || !A.ok || !Array.isArray(A.composicoes)) return;
A.composicoes.forEach(function (B) {
var C = n.plano[B.i]; if (!C || C.status !== "pendente") return;
var D = Orcamentista.validarComposicaoIA(C, B, n.ctx); C.refinadoIA = true;
if (!D) return;
var E = m._cpCodigosExistentes().concat(n.ctx.codigosGerados || []);
var F = ComposicaoPropria.gerarCodigoLegivel("OUTROS", E); (n.ctx.codigosGerados = n.ctx.codigosGerados || []).push(F);
C.comp = { codigo: F, codigoSec: "", descricao: C.item.descricao, grupo: "OUTROS", unidade: D.unidade, modeloRef: "SINAPI", metodo: "truncar2", maoDeObra: D.insumos.some(function (G) { return G.categoria === "MO"; }), observacao: "Estrutura proposta pela IA e validada contra as bases (" + D.aCotar + " insumo(s) a cotar). Confira coeficiente por coeficiente.", insumos: D.insumos };
C.status = "propria"; C.via = "ia"; C.fonte = "PROPRIA"; C.codigo = F; C.custoUnitario = D.custo.total; C.custoMO = D.custo.mo; C.custoMAT = D.custo.mat; C.custoEQ = D.custo.eq;
C.confianca = 30; C.motivo = "composição proposta pela IA (insumos casados nas bases; " + D.aCotar + " a cotar)"; C.avisos.push(D.aviso); q++;
});
}, function () {});
});
x.then(function () {
var y = document.getElementById("orcm-body"); if (y) { y.outerHTML = UI.renderOrcamentistaRevisao(n); m._orcmLigar(); }
if (s) { UI.toast(s + (p || q ? " (antes disso: " + p + " escolha(s), " + q + " composição(ões))" : ""), "erro"); return; }
UI.toast("IA: " + p + " escolha(s) refinada(s), " + q + " composição(ões) proposta(s)." + (r ? " ⏳ Limite da IA por minuto — clique de novo daqui ~1 min." : ""), r ? "erro" : "ok");
});
};
App._orcmItemPropria = function (i) {
var j = i.comp, k = ComposicaoPropria.custo(j.insumos || [], j.metodo || "truncar2");
return {
codigo: j.codigo, codigoSecundario: j.codigoSec || "", descricao: j.descricao, unidade: j.unidade || i.item.unidade || "un",
custoUnitario: k.total, custoMO: k.mo, custoMAT: k.mat, custoEQ: k.eq, tipoItem: "composicao", origem: "PROPRIA",
grupo: j.grupo || "OUTROS", metodo: j.metodo || "truncar2", modeloRef: j.modeloRef || "SINAPI", maoDeObra: !!j.maoDeObra,
observacao: (j.observacao || "") + " [Orçamentista v" + (typeof CONFIG !== "undefined" ? CONFIG.versao : "") + ": " + (f[i.via] || i.via) + (i.referencia ? ", referência " + i.referencia.codigo : "") + "]",
referenciaCodigo: (i.referencia && i.referencia.codigo) || "", criadoEm: Util.agoraISO ? Util.agoraISO() : new Date().toISOString(),
criadoPor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "", insumos: j.insumos || []
};
};
App._orcmRecado = function (i) {
var j = this._orcm; if (!j) return;
j.recado = String(i == null ? "" : i);
if (j.modo === "escopo" || j.modo === "pendentes") { if (j.recado) UI.toast(j.recado, "erro"); return; }
var k = document.getElementById("orcm-recado");
if (k) { k.textContent = j.recado; k.style.display = j.recado ? "" : "none"; try { k.scrollIntoView({ block: "nearest" }); } catch (l) {} }
else if (j.recado) this._orcmAbrirRevisao();
};
var h = { leu: "o Orçamentista o leu", refazer: "rode o Orçamentista de novo" };
App._orcmAplicar = function () {
var i = this, j = this._orcm, k = j.plano || [];
if (!k.length) return;
var l = function () { return i._iaPorqueNaoGravou ? i._iaPorqueNaoGravou(false, h) : "o motivo está no aviso que apareceu"; };
this._orcmRecado("");
if (this._trialBloqueado && this._trialBloqueado()) { this._orcmRecado("Nada foi aplicado: " + l() + ". As decisões continuam neste quadro."); return; }
if (j.modo === "importacao") {
var m = (typeof Auth !== "undefined" && Auth.orcNovoRestrito) ? Auth.orcNovoRestrito() : "";
if (m) { this._orcmRecado("Nada foi criado: " + m); return; }
}
var n = null, o = null, p = [];
if (j.modo !== "importacao") {
n = this.orcAtual;
if (!n || n.id !== j.orcId) { UI.fecharModal(); this._orcm = null; UI.toast("Você saiu do orçamento em que o Orçamentista rodou — nada foi aplicado.", "erro"); return; }
if (String(n.atualizadoEm || "") !== String(j.carimboEm || "")) {
this._orcmRecado("Nada foi aplicado: este orçamento foi alterado depois que o Orçamentista o leu — feche este quadro, confira o que está salvo e rode o Orçamentista de novo.");
return;
}
o = Util.clone(n);
if (!o || o === n) { this._orcmRecado("Nada foi aplicado: não consegui preparar a cópia de segurança deste orçamento. Recarregue o app (F5) e rode o Orçamentista de novo."); return; }
Util.arr(n.etapas).forEach(function (G, H) {
var I = Util.arr(o.etapas)[H];
Util.arr(G.itens).forEach(function (J, K) { p.push([J, (I && Util.arr(I.itens)[K]) || null]); });
});
}
var q = this._cpCodigosExistentes(), r = {}, s = [];
k.forEach(function (G) {
if (G.status === "propria" && G.comp && (G.comp.insumos || []).length) {
if (!G.comp.codigo) G.comp.codigo = ComposicaoPropria.gerarCodigoLegivel(G.comp.grupo || "OUTROS", q.concat(s));
if (!r[G.comp.codigo]) { r[G.comp.codigo] = i._orcmItemPropria(G); s.push(G.comp.codigo); }
G.codigo = G.comp.codigo;
} else if (G.status === "pendente") {
var H = Util.normalizar(G.item.descricao) + "|" + String(G.item.unidade || "");
j._cascas = j._cascas || {};
if (G.item.cascaCodigo && !j._cascas[H]) { j._cascas[H] = G.item.cascaCodigo; }
if (!j._cascas[H]) {
var I = ComposicaoPropria.gerarCodigoLegivel("OUTROS", q.concat(s));
j._cascas[H] = I; s.push(I);
r[I] = { codigo: I, codigoSecundario: "", descricao: G.item.descricao, unidade: G.item.unidade || "un", custoUnitario: 0, custoMO: 0, custoMAT: 0, custoEQ: 0, tipoItem: "composicao", origem: "PROPRIA", grupo: "OUTROS", metodo: "truncar2", modeloRef: "SINAPI", maoDeObra: false,
observacao: "PENDENTE — casca criada pelo Orçamentista: nenhuma base escolhida tem este serviço e não houve análoga. Informe os insumos e coeficientes.", referenciaCodigo: "", criadoEm: Util.agoraISO ? Util.agoraISO() : new Date().toISOString(), criadoPor: (typeof Auth !== "undefined" && Auth.nome) ? Auth.nome() : "", insumos: [], pendente: true };
}
G.comp = G.comp || {}; G.comp.codigo = j._cascas[H]; G.codigo = G.comp.codigo; G.fonte = "PROPRIA";
}
});
var t = 0;
if (s.length) { try { t = this._propriaGravarVarios(s.map(function (G) { return r[G]; })); } catch (G) { UI.toast("Não consegui gravar as composições próprias: " + G.message, "erro"); return; } }
var u = !!(j.cfg && j.cfg.planilhaVence);
var v = { casado: 0, revisar: 0, propria: 0, pendente: 0 };
if (j.modo === "importacao") {
var w = Orcamento.novo({ nome: j.nome });
var x = {}, y = {}, z = {};
j.etapasRodadas.forEach(function (G, H) {
var I = G.pai || null, J;
if (I) {
if (!y[I]) { Orcamento.addEtapa(w, I); y[I] = w.etapas[w.etapas.length - 1].id; }
J = y[I];
var K = Orcamento.addSubEtapa(w, J, G.nome || "Etapa", false);
x[H] = { etapaId: J, subId: K ? K.id : "" };
} else {
if (!y[G.nome]) { Orcamento.addEtapa(w, G.nome || "Etapa"); y[G.nome] = w.etapas[w.etapas.length - 1].id; }
x[H] = { etapaId: y[G.nome], subId: "" };
}
});
k.forEach(function (G) {
var H = x[G.etapaIdx] || x[0];
var I = Orcamentista.itemParaOrcamento(G);
if (!u && (G.status === "casado" || G.status === "revisar" || G.status === "propria")) { I.custoUnitario = Number(G.custoUnitario) || 0; I.custoMO = Number(G.custoMO) || 0; I.custoMAT = Number(G.custoMAT) || 0; I.custoEQ = Number(G.custoEQ) || 0; }
var J = Util.arr(w.etapas).filter(function (M) { return M.id === H.etapaId; })[0], K = {};
Util.arr(J && J.itens).forEach(function (M) { K[M.id] = 1; });
Orcamento.addItem(w, H.etapaId, I, G.item.quantidade, H.subId || undefined);
var L = Util.arr(J && J.itens).filter(function (M) { return !K[M.id]; })[0];
if (L && I.orcamentista) L.orcamentista = I.orcamentista;
v[G.status]++;
});
w.orcamentista = { em: new Date().toISOString(), fontes: j.fontes, resumo: v, versao: (typeof CONFIG !== "undefined" ? CONFIG.versao : "") };
if (j.raiz) w.orcmRaiz = j.raiz;
if (!Store.salvarOrcamento(Auth.empresaId(), w)) {
this._orcmRecado("O orçamento NÃO foi criado: " + l() + ". " +
(t ? t + " composição(ões) própria(s) já ficaram na sua base PRÓPRIA. " : "") + "As decisões continuam neste quadro.");
return;
}
UI.fecharModal();
this.orcAtual = w; this.tela = "editor"; this.aba = "planilha"; this.render();
} else {
var A = 0;
if (j.modo === "escopo") {
var B = {};
Util.arr(o.etapas).forEach(function (G) { B[String(G.nome || "").trim().toUpperCase()] = G.id; });
var C = function (G) {
var H = String(G || "SERVIÇOS GERAIS").trim().toUpperCase();
if (!B[H]) { Orcamento.addEtapa(o, G || "SERVIÇOS GERAIS"); B[H] = o.etapas[o.etapas.length - 1].id; }
return B[H];
};
k.forEach(function (G) {
var H = (j.etapasRodadas || [])[G.etapaIdx] || {};
var I = C(H.nome);
var J = Orcamentista.itemParaOrcamento(G);
if (G.status !== "pendente") { J.custoUnitario = Number(G.custoUnitario) || 0; J.custoMO = Number(G.custoMO) || 0; J.custoMAT = Number(G.custoMAT) || 0; J.custoEQ = Number(G.custoEQ) || 0; }
var K = Util.arr(o.etapas).filter(function (N) { return N.id === I; })[0], L = {};
Util.arr(K && K.itens).forEach(function (N) { L[N.id] = 1; });
Orcamento.addItem(o, I, J, G.item.quantidade);
var M = Util.arr(K && K.itens).filter(function (N) { return !L[N.id]; })[0];
if (M) {
if (J.orcamentista) M.orcamentista = J.orcamentista;
if (G.item.formula && !M.memoriaCalculo) M.memoriaCalculo = String(G.item.formula);
}
v[G.status]++;
});
if (j.escopoGerado) o.escopoGerado = j.escopoGerado;
} else k.forEach(function (G) {
var H = G.item._ref; if (!H) return;
var I = null;
for (var J = 0; J < p.length; J++) { if (p[J][0] === H) { I = p[J][1]; break; } }
if (!I) { A++; return; }
var K = Orcamentista.itemParaOrcamento(G);
if (G.status === "pendente") { I.codigo = K.codigo || I.codigo; I.baseFonte = K.baseFonte || I.baseFonte; I.orcamentista = K.orcamentista; v.pendente++; return; }
I.codigo = K.codigo; I.baseFonte = K.baseFonte;
I.origem = (Orcamento._origemDe) ? Orcamento._origemDe(K.codigo, K.baseFonte) : (K.baseFonte || "SINAPI");
var L = Number(G.custoUnitario) || 0;
if (!(G.item.custoPlanilha > 0) || !u) { I.custoUnitario = L; I.custoMO = Number(G.custoMO) || 0; I.custoMAT = Number(G.custoMAT) || 0; I.custoEQ = Number(G.custoEQ) || 0; }
I.orcamentista = K.orcamentista; v[G.status]++;
});
o.orcamentista = { em: new Date().toISOString(), fontes: j.fontes, resumo: v, versao: (typeof CONFIG !== "undefined" ? CONFIG.versao : "") };
if (j.raiz && !o.orcmRaiz) o.orcmRaiz = j.raiz;
var D = false, E = null;
this.orcAtual = o;
try { D = this.persistir ? this.persistir({ semBackupModal: true, rotulo: "decisões do Orçamentista" }) : !!Store.salvarOrcamento(Auth.empresaId(), o); }
catch (G) { E = G; D = false; }
if (!D) {
if (this.orcAtual === o) this.orcAtual = n;
var F = E ? "a gravação falhou (" + String((E && E.message) || E).slice(0, 120) + ")" : l();
this._orcmRecado("As decisões do Orçamentista NÃO foram gravadas: " + F + ". " +
"O orçamento ficou como estava" + (t ? "; " + t + " composição(ões) própria(s) já ficaram na sua base PRÓPRIA" : "") + "." +
(/feche este quadro/i.test(F) ? "" : " As decisões continuam neste quadro."));
return;
}
UI.fecharModal();
this.render();
}
try { if (typeof Telemetria !== "undefined") Telemetria.contaModulo("orcamentista"); } catch (G) {}
UI.toast("Orçamentista: " + v.casado + " casados · " + v.revisar + " para revisar · " + v.propria + " composições próprias · " + v.pendente + " pendentes" + (t ? " · " + t + " composição(ões) gravada(s) na base PRÓPRIA" : "") +
(A ? " · ⚠ " + A + " item(ns) do plano não estão mais neste orçamento e ficaram de fora" : "") + ".", (v.pendente || A) ? "erro" : "ok");
return true;
};
})(typeof window !== "undefined" ? window : this);
