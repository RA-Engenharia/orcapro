/*RA:e180f40ede80071e4e16339cc03e7175:bef62511f388294d509eeb8375e744ee*/
(function (a) {
"use strict";
var b = { aba: "rev", exc: "", previa: null, cmpRev: null, cmpBases: null, bases: [], ofertas: [], item: null, escolha: "",
eqv: null, eqvFiltro: "todos", eqvRodando: false, conf: null, confTipo: "" };
var c = { assin: "", idx: null };
var d = { em: 0, idx: null, todas: [] };
function e(t) { return (a.Util && Util.esc) ? Util.esc(t) : String(t == null ? "" : t).replace(/[&<>"']/g, function (u) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[u]; }); }
function f(t) { return Util.fmtMoeda(t); }
function g(t) { return t == null ? "—" : (t > 0 ? "+" : "") + Util.fmtNum(t, 1) + "%"; }
function h(t) { return (t > 0.004 ? "+" : t < -0.004 ? "−" : "") + f(Math.abs(t)); }
function i(t, u) { return (typeof Modulo !== "undefined" && Modulo.pilula) ? Modulo.pilula(t, u) : "<span>" + e(t) + "</span>"; }
function j(t) { return document.getElementById(t); }
function k() { return Auth.empresaId(); }
function l() { try { return (Auth.usuario() || {}).email || ""; } catch (t) { return ""; } }
function m(t) { var u = String(t || ""); return /^\d{4}-\d{2}-\d{2}/.test(u) ? u.slice(8, 10) + "/" + u.slice(5, 7) + "/" + u.slice(0, 4) : u; }
function n(t) { var u = String(t || ""); return /^\d{4}-\d{2}-\d{2}T/.test(u) ? m(u) + " " + u.slice(11, 16) : m(u); }
function o(t) { var u = String(t || ""); return /^\d{4}-\d{2}/.test(u) ? u.slice(5, 7) + "/" + u.slice(0, 4) : u; }
function p() {
var t = [], u = [];
try { t = Store.listar(k(), "cotacoes") || []; } catch (w) {}
try {
var v = (Store.lerBasesExtras(k()) || []).filter(function (w) { return String(w.fonte).toUpperCase() === "PROPRIA"; })[0];
u = (v && v.dados) || [];
} catch (w) {}
return CotPreco.ofertas(t, u);
}
function q() {
var t = Date.now();
if (!d.idx || t - d.em > 4000) {
var u = p(), v = { cod: {}, desc: {} };
function chave(w) { return String(w || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
u.forEach(function (w) {
var x = String(w.codigo || "").trim().toLowerCase(), y = chave(w.descricao);
if (x && x !== "—") (v.cod[x] = v.cod[x] || []).push(w);
if (y) (v.desc[y] = v.desc[y] || []).push(w);
});
d = { em: t, idx: v, todas: u };
}
return d;
}
function r(t) {
try {
var u = q(), v = String(t.codigo || "").trim().toLowerCase(), w = String(t.descricao || "").toLowerCase().replace(/[^a-z0-9]/g, "");
var x = (v && u.idx.cod[v] ? u.idx.cod[v] : []).concat(w && u.idx.desc[w] ? u.idx.desc[w] : []);
return CotPreco.sugeridas(t, x).length > 0;
} catch (y) { return false; }
}
var s = {
seloHtml: function (t, u) {
if (typeof CotPreco === "undefined" || !CotPreco.vigente(u)) return "";
var v = u.cotacao;
return '<button class="selo-ajuste novo" data-acao="orcprec-cotar" data-item="' + e(t + "|" + u.id) + '" title="' + e("Preço de " + CotPreco.rotulo(v) + ". Clique para trocar ou voltar ao preço da base.") + '">Cotação</button>';
},
botaoHtml: function (t, u) {
if (typeof CotPreco === "undefined" || CotPreco.vigente(u) || !r(u)) return "";
return '<button class="btn sm" data-acao="orcprec-cotar" data-item="' + e(t + "|" + u.id) + '" title="Há preço de fornecedor (cotação ou catálogo) para este item. Escolha qual usar no lugar do preço da base.">Cotação</button>';
},
secaoRelatorio: function (t) {
if (typeof CotPreco === "undefined") return "";
var u = CotPreco.resumo(t);
if (!u.n) return "";
var v = '<table class="tbl"><thead><tr><th>Código</th><th>Descrição</th><th>Un</th><th class="num">Qtd</th><th class="num">Preço da base</th><th class="num">Preço cotado</th><th class="num">Efeito</th><th>Fornecedor e origem</th></tr></thead><tbody>';
u.linhas.forEach(function (w) {
v += "<tr><td>" + e(w.codigo) + "</td><td>" + e(w.descricao.slice(0, 60)) + "</td><td>" + e(Util.unidadeExibir ? Util.unidadeExibir(w.unidade) : w.unidade) + '</td><td class="num">' + Util.fmtNum(w.quantidade, 2) +
'</td><td class="num">' + f(w.antes) + '</td><td class="num"><b>' + f(w.preco) + '</b></td><td class="num">' + h(w.impacto) + "</td><td>" + e(w.rotulo) + "</td></tr>";
});
v += "</tbody></table>";
return Modulo.secao({ titulo: "Preços de fornecedor", sub: u.n + " item(ns) com preço de cotação ou catálogo no lugar da base. Efeito total sobre o custo: " + h(u.impacto) + ".", corpoHtml: v });
},
acao: function (t, u, v) {
var w = (v && v.dataset) || {};
switch (u) {
case "orcprec-hub": b.aba = "rev"; b.previa = null; b.cmpRev = null; b.cmpBases = null; b.exc = ""; b.eqv = null; this.hub(t); break;
case "orcprec-aba": b.aba = w.aba || "rev"; b.previa = null; b.cmpRev = null; b.cmpBases = null; b.exc = ""; if (b.aba === "conf") this.confRodar(t, true); else this.hub(t); break;
case "orcprec-conf": b.aba = "conf"; b.previa = null; b.cmpRev = null; b.cmpBases = null; b.exc = ""; this.confRodar(t, true); break;
case "orcprec-conf-rodar": this.confRodar(t, false); break;
case "orcprec-eqv": this.eqvRodar(t); break;
case "orcprec-eqv-filtro": b.eqvFiltro = w.filtro || "todos"; this.hub(t); break;
case "orcprec-eqv-csv": this.eqvCsv(t); break;
case "orcprec-rev-salvar": this.revSalvar(t); break;
case "orcprec-rev-excluir": b.exc = w.id || ""; this.hub(t); break;
case "orcprec-rev-excluir-sim": this.revExcluir(t, w.id); break;
case "orcprec-rev-cancelar": b.exc = ""; this.hub(t); break;
case "orcprec-rev-comparar": this.revComparar(t, w.id); break;
case "orcprec-atu-previa": this.atuPrevia(t); break;
case "orcprec-atu-aplicar": this.atuAplicar(t); break;
case "orcprec-cmp-bases": this.cmpBases(t); break;
case "orcprec-cotar": this.cotar(t, String(w.item || "")); break;
case "orcprec-cot-usar": this.cotUsar(t, parseInt(w.ix, 10)); break;
case "orcprec-cot-voltar": this.cotVoltar(t); break;
}
},
_aprovado: function (t) { return !!(Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(t)); },
_bases: function () {
var t = [];
try { t = Bases.lista().filter(function (u) { return u.ativa !== false && u.total > 0; }); } catch (u) {}
return t.map(function (u) {
var v = u.fonte === "SINAPI_DES" ? "desonerada" : (u.fonte === "SINAPI" ? "não desonerada" : (u.desonerado === true ? "desonerada" : (u.desonerado === false ? "não desonerada" : "")));
return { fonte: u.fonte, label: u.label || u.fonte, competencia: u.competencia || "", uf: u.uf || "", regime: v, total: u.total,
texto: (u.label || u.fonte) + (u.competencia ? " " + o(u.competencia) : "") + (u.uf ? "/" + u.uf : "") + (v ? ", " + v : "") };
});
},
_resolver: function (t, u) {
if (String(t).toUpperCase() === "SINAPI") return (typeof Sinapi !== "undefined" && Sinapi.obter) ? Sinapi.obter(u) : null;
return Bases.obter(t, u);
},
hub: function (t) {
var u = t.orcAtual; if (!u) return;
var v = this, w = this._aprovado(u);
var x = [["rev", "Revisões"], ["atu", "Atualizar preços"], ["cmp", "Comparar bases"], ["eqv", "Outras bases"], ["conf", "Conferência"]];
var y = '<div class="tabs" role="tablist" style="margin-bottom:12px;flex-wrap:wrap;overflow:visible">' + x.map(function (z) {
return '<button type="button" class="tab' + (b.aba === z[0] ? " ativo active" : "") + '" role="tab" aria-selected="' + (b.aba === z[0]) + '" data-acao="orcprec-aba" data-aba="' + z[0] + '">' + z[1] + "</button>";
}).join("") + "</div>";
if (b.aba === "rev") y += this._htmlRev(u, w);
else if (b.aba === "atu") y += this._htmlAtu(u, w);
else if (b.aba === "eqv") y += this._htmlEqv(u);
else if (b.aba === "conf") y += this._htmlConf(u);
else y += this._htmlCmp(u);
y = '<style>.orcprec .mod-pil-alerta{color:#8f5200}[data-tema="dark"] .orcprec .mod-pil-alerta{color:var(--amarelo)}' +
'@media (max-width:640px){.orcprec .orcprec-cartoes thead{display:none}.orcprec .orcprec-cartoes tr{display:block;padding:8px 0;border-bottom:1px solid var(--linha)}.orcprec .orcprec-cartoes td{display:block;padding:2px 0;text-align:left;border:0}.orcprec .orcprec-cartoes td[data-r]::before{content:attr(data-r) ": ";color:var(--texto-fraco)}.orcprec .orcprec-cartoes td.right{padding-top:6px}}</style><div class="orcprec">' + y + "</div>";
UI.modal("Revisões e preços", y, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
UI.modalConsulta();
},
_htmlRev: function (t, u) {
var v = OrcRevisao.lista(t), w = "";
if (u) w += '<p class="muted" style="margin-top:0">Orçamento aprovado: o retrato não é guardado aqui (o aprovado não grava). Para mexer nele, use <b>Criar revisão</b> do aprovado.</p>';
else w += '<div class="flex" style="gap:8px;align-items:flex-end;flex-wrap:wrap;margin-bottom:12px"><div class="field" style="flex:1;min-width:220px;margin:0"><label for="orcprec-motivo">Motivo da revisão</label>' +
'<input id="orcprec-motivo" maxlength="300" placeholder="Ex.: versão enviada ao cliente"></div>' +
'<button class="btn primary" data-acao="orcprec-rev-salvar">Salvar revisão ' + ("R" + (function () { var A = 0; v.forEach(function (B) { if (B.n >= A) A = B.n + 1; }); return A < 10 ? "0" + A : A; })()) + "</button></div>";
if (!v.length) return w + '<p class="muted">Nenhuma revisão guardada. A primeira (R00) congela o orçamento como está agora: itens, quantidades, preços e total.</p>';
w += '<table class="tbl orcprec-cartoes"><thead><tr><th>Revisão</th><th>Data</th><th>Motivo</th><th class="num">Itens</th><th class="num">Total</th><th></th></tr></thead><tbody>';
v.slice().reverse().forEach(function (A) {
var B = b.exc === A.id;
w += '<tr><td><b>' + e(A.rotulo) + "</b>" + (A.auto ? " " + i("automática", "neutro") : "") + '</td><td data-r="Data">' + e(n(A.em)) + '</td><td data-r="Motivo">' + e(A.motivo || "—") + '</td><td class="num" data-r="Itens">' + A.nItens + '</td><td class="num" data-r="Total">' + f(A.total) + '</td><td class="right">' +
'<button class="btn sm" data-acao="orcprec-rev-comparar" data-id="' + e(A.id) + '" title="Compara esta revisão com o orçamento como está agora">Comparar com o atual</button> ' +
(B ? '<button class="btn sm danger" data-acao="orcprec-rev-excluir-sim" data-id="' + e(A.id) + '">Confirmar exclusão</button> <button class="btn sm ghost" data-acao="orcprec-rev-cancelar">Manter</button>'
: '<button class="btn sm ghost" data-acao="orcprec-rev-excluir" data-id="' + e(A.id) + '" title="Exclui só este retrato; o orçamento não muda">Excluir</button>') + "</td></tr>";
});
w += "</tbody></table>";
var x = v.slice().reverse().map(function (A) { return '<option value="' + e(A.id) + '">' + e(A.rotulo + " de " + m(A.em)) + "</option>"; }).join("");
var y = '<option value="__atual">Atual (como está agora)</option>' + x, z = x + '<option value="__atual">Atual (como está agora)</option>';
w += '<div class="flex" style="gap:8px;align-items:flex-end;flex-wrap:wrap;margin:14px 0 6px"><div class="field" style="margin:0"><label for="orcprec-ra">De</label><select id="orcprec-ra">' + z + '</select></div>' +
'<div class="field" style="margin:0"><label for="orcprec-rb">Para</label><select id="orcprec-rb">' + y + '</select></div>' +
'<button class="btn" data-acao="orcprec-rev-comparar" data-id="__duas">Comparar as duas</button></div>';
if (b.cmpRev) w += this._htmlCmpRev(b.cmpRev);
w += '<p class="muted" style="font-size:var(--t-micro)">Guardado dentro do orçamento, de forma enxuta (' + Math.round(OrcRevisao.bytes(t) / 1000) + " KB de " + Math.round(OrcRevisao.MAX_BYTES / 1000) + " KB; até " + OrcRevisao.MAX + " revisões). É um retrato para conferir, não um backup para restaurar.</p>";
return w;
},
_htmlCmpRev: function (t) {
var u = t.r, v = '<div style="margin-top:12px;border-top:1px solid var(--linha);padding-top:12px"><h3 style="margin:0 0 8px;font-size:var(--t-corpo)">' + e(t.nomeA) + " para " + e(t.nomeB) + "</h3>" +
'<div class="flex" style="gap:18px;flex-wrap:wrap;margin-bottom:10px"><div><div class="muted" style="font-size:var(--t-micro)">' + e(t.nomeA) + '</div><b style="font-variant-numeric:tabular-nums">' + f(u.totalA) + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">' + e(t.nomeB) + '</div><b style="font-variant-numeric:tabular-nums">' + f(u.totalB) + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Diferença</div><b style="font-variant-numeric:tabular-nums">' + h(u.dif) + (u.pct != null ? " (" + g(u.pct) + ")" : "") + "</b></div></div>";
if (!u.incluidos.length && !u.excluidos.length && !u.alterados.length) return v + '<p class="muted">Nenhuma diferença: os dois estão iguais.</p></div>';
function w(x, y, z, A) {
if (!y.length) return "";
var B = '<h4 style="margin:12px 0 4px;font-size:var(--t-corpo)">' + x + " (" + y.length + ')</h4><div style="overflow-x:auto"><table class="tbl"><thead><tr>' + z + "</tr></thead><tbody>";
y.slice(0, 40).forEach(function (C) { B += A(C); });
if (y.length > 40) B += '<tr><td colspan="6" class="muted">… e mais ' + (y.length - 40) + " (mostrando os 40 de maior valor)</td></tr>";
return B + "</tbody></table></div>";
}
v += w("Alterados, " + h(u.difAlterados), u.alterados, '<th>Item</th><th>O que mudou</th><th class="num">Quantidade</th><th class="num">Custo unitário</th><th class="num">Efeito no preço</th>', function (x) {
return "<tr><td>" + e(x.item.codigo) + " " + e(x.item.descricao.slice(0, 50)) + "</td><td>" + e(x.campos.join(", ")) + '</td><td class="num">' + Util.fmtNum(x.antes.quantidade, 2) + " para " + Util.fmtNum(x.item.quantidade, 2) + '</td><td class="num">' + f(x.antes.custoUnitario) + " para " + f(x.item.custoUnitario) + '</td><td class="num">' + h(x.dif) + "</td></tr>";
});
v += w("Incluídos, " + h(u.difIncluidos), u.incluidos, '<th>Item</th><th>Etapa</th><th class="num">Qtd</th><th class="num">Preço</th>', function (x) {
return "<tr><td>" + e(x.codigo) + " " + e(x.descricao.slice(0, 50)) + "</td><td>" + e(x.etapa) + '</td><td class="num">' + Util.fmtNum(x.quantidade, 2) + '</td><td class="num">' + f(x.preco) + "</td></tr>";
});
v += w("Excluídos, " + h(u.difExcluidos), u.excluidos, '<th>Item</th><th>Etapa</th><th class="num">Qtd</th><th class="num">Preço</th>', function (x) {
return "<tr><td>" + e(x.codigo) + " " + e(x.descricao.slice(0, 50)) + "</td><td>" + e(x.etapa) + '</td><td class="num">' + Util.fmtNum(x.quantidade, 2) + '</td><td class="num">' + f(x.preco) + "</td></tr>";
});
return v + "</div>";
},
revSalvar: function (t, u, v) {
var w = t.orcAtual; if (!w) return { ok: false };
var x = j("orcprec-motivo"), y = u != null ? u : (x ? x.value : "");
var z = OrcRevisao.salvar(w, y, { agoraISO: Util.agoraISO(), por: l(), auto: !!(v && v.auto) });
if (!z.ok) { UI.toast(z.motivo, "erro", 9000); return z; }
var A = t.persistir();
if (!t._gravou(A)) { OrcRevisao.excluir(w, z.rev.id); return { ok: false, motivo: "não gravou" }; }
if (u == null) { this.hub(t); UI.toast("Revisão " + z.rev.rotulo + " guardada.", "ok"); }
return z;
},
revExcluir: function (t, u) {
var v = t.orcAtual; if (!v) return;
OrcRevisao.excluir(v, u); b.exc = ""; b.cmpRev = null;
var w = t.persistir(); this.hub(t);
if (t._gravou(w)) UI.toast("Revisão excluída.", "ok");
},
revComparar: function (t, u) {
var v = t.orcAtual; if (!v) return;
var w = OrcRevisao.instantaneo(v), x, y, z, A;
function B(E) { if (E === "__atual") return { s: w, n: "Atual" }; var F = OrcRevisao.obter(v, E); return F ? { s: F, n: F.rotulo + " de " + m(F.em) } : null; }
var C, D;
if (u === "__duas") { C = B((j("orcprec-ra") || {}).value); D = B((j("orcprec-rb") || {}).value); }
else { C = B(u); D = B("__atual"); }
if (!C || !D) { UI.toast("Escolha as duas revisões.", "erro"); return; }
x = C.s; y = D.s; z = C.n; A = D.n;
b.cmpRev = { r: OrcRevisao.comparar(x, y), nomeA: z, nomeB: A };
this.hub(t);
},
_optsBases: function (t) {
b.bases = this._bases();
return b.bases.map(function (u, v) { return '<option value="' + v + '"' + (t === v ? " selected" : "") + ">" + e(u.texto) + "</option>"; }).join("");
},
_htmlAtu: function (t, u) {
var v = this._bases();
if (!v.length) return '<p class="muted">Nenhuma base de preços instalada. Instale uma em Bases e Composições.</p>';
var w = '<p style="margin-top:0">Escolha a base já instalada para onde levar os preços. Cada item é conferido pelo <b>código</b>, na <b>mesma base</b> em que foi lançado; o que a base nova não tem fica como está, marcado. Nada é estimado.</p>';
w += '<div class="flex" style="gap:8px;align-items:flex-end;flex-wrap:wrap"><div class="field" style="margin:0;min-width:260px"><label for="orcprec-alvo">Base e competência</label><select id="orcprec-alvo">' + this._optsBases(b.previa ? b.previa.ix : -1) + "</select></div>" +
'<button class="btn" data-acao="orcprec-atu-previa">Ver a prévia</button></div>';
w += '<p class="muted" style="font-size:var(--t-micro);margin:6px 0 0">Só há uma competência de cada base instalada por vez. Para outra competência da SINAPI, instale-a antes em Bases e Composições.</p>';
if (b.previa) w += this._htmlPrevia(b.previa.p, u);
return w;
},
_htmlPrevia: function (t, u) {
var v = t.contagem, w = '<div style="margin-top:14px;border-top:1px solid var(--linha);padding-top:12px">';
w += '<div class="flex" style="gap:18px;flex-wrap:wrap;margin-bottom:8px">' +
'<div><div class="muted" style="font-size:var(--t-micro)">Total antes</div><b style="font-variant-numeric:tabular-nums">' + f(t.antes.total) + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Total depois</div><b style="font-variant-numeric:tabular-nums">' + f(t.depois.total) + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Diferença</div><b style="font-variant-numeric:tabular-nums">' + h(t.dif) + (t.pct != null ? " (" + g(t.pct) + ")" : "") + "</b></div></div>";
w += '<p style="margin:0 0 8px">Mudam de preço: <b>' + v.atualizar + "</b>. Já estão iguais: " + v.igual + ". Sem correspondência na base: <b>" + v.sem_correspondencia + "</b>. Mantidos (cotação, preço seu, outra base ou item próprio): " + v.mantidos + ".</p>";
var x = t.linhas.slice().sort(function (z, A) {
var B = z.estado === "atualizar" ? 0 : z.estado === "sem_correspondencia" ? 1 : 2, C = A.estado === "atualizar" ? 0 : A.estado === "sem_correspondencia" ? 1 : 2;
return B - C || Math.abs(A.dif) - Math.abs(z.dif);
}).filter(function (z) { return z.estado !== "igual"; });
var y = { atualizar: "neutro", sem_correspondencia: "alerta" };
w += '<div style="max-height:320px;overflow:auto;border:1px solid var(--linha);border-radius:var(--raio-lg,8px)"><table class="tbl"><thead><tr><th>Item</th><th>Un</th><th class="num">Qtd</th><th class="num">Antes</th><th class="num">Depois</th><th class="num">Variação</th><th>Situação</th></tr></thead><tbody>';
x.slice(0, 300).forEach(function (z) {
w += "<tr><td>" + e(z.codigo) + " " + e(z.descricao.slice(0, 48)) + "</td><td>" + e(z.unidade) + '</td><td class="num">' + Util.fmtNum(z.quantidade, 2) + '</td><td class="num">' + f(z.antes) + '</td><td class="num">' + (z.estado === "atualizar" ? "<b>" + f(z.depois) + "</b>" : "—") +
'</td><td class="num">' + (z.estado === "atualizar" ? g(z.pct) : "—") + "</td><td>" + i(z.motivo, y[z.estado] || "neutro") + "</td></tr>";
});
if (x.length > 300) w += '<tr><td colspan="7" class="muted">… e mais ' + (x.length - 300) + " linhas.</td></tr>";
if (!x.length) w += '<tr><td colspan="7" class="muted">Todos os itens já estão com o preço desta base.</td></tr>';
w += "</tbody></table></div>";
if (u) w += '<p class="muted" style="margin-top:10px">Orçamento aprovado não muda de preço. Crie a revisão do aprovado e atualize nela.</p>';
else if (v.atualizar) w += '<div style="margin-top:12px"><button class="btn primary" data-acao="orcprec-atu-aplicar">Atualizar ' + v.atualizar + ' preço(s)</button> <span class="muted" style="font-size:var(--t-micro)">Antes de atualizar, o sistema guarda uma revisão automática do orçamento como está.</span></div>';
return w + "</div>";
},
_alvoSel: function () {
var t = j("orcprec-alvo"), u = t ? parseInt(t.value, 10) : -1;
b.bases = this._bases();
return b.bases[u] ? { ix: u, b: b.bases[u] } : null;
},
atuPrevia: function (t) {
var u = t.orcAtual, v = this._alvoSel(); if (!u || !v) { UI.toast("Escolha a base.", "erro"); return; }
b.previa = { ix: v.ix, alvo: { fonte: v.b.fonte, competencia: v.b.competencia, uf: v.b.uf, label: v.b.texto }, p: OrcBases.prever(u, { fonte: v.b.fonte, competencia: v.b.competencia, uf: v.b.uf, label: v.b.texto }, this._resolver) };
this.hub(t);
},
atuAplicar: function (t) {
var u = t.orcAtual; if (!u || !b.previa) return;
var v = b.previa.alvo, w = this;
if (this._aprovado(u)) { UI.toast("Orçamento aprovado não muda de preço. Crie a revisão do aprovado.", "erro"); return; }
var x = this.revSalvar(t, "Antes de atualizar os preços para " + v.label, { auto: true });
if (!x || !x.ok) { UI.toast("Nada foi atualizado: a revisão de segurança não pôde ser guardada.", "erro", 9000); return; }
var y = OrcBases.aplicar(u, v, this._resolver);
if (!y.ok) { UI.toast(y.motivo, "erro"); return; }
var z = t.persistir();
if (!t._gravou(z)) return;
b.previa = null; b.aba = "rev"; UI.fecharModal(); t.render();
UI.toast(y.n + " preço(s) atualizado(s) para " + v.label + ". Revisão " + x.rev.rotulo + " guardada antes; compare por Mais, Revisões e preços.", "ok", 9000);
},
_htmlCmp: function (t) {
var u = this._bases();
if (u.length < 2) return '<p class="muted">Para comparar, instale ao menos duas bases (por exemplo SINAPI e SINAPI desonerada) em Bases e Composições.</p>';
var v = b.cmpBases ? b.cmpBases.ia : 0, w = b.cmpBases ? b.cmpBases.ib : 1;
var x = '<p style="margin-top:0">O orçamento recalculado em cada base, item a item. Somente leitura: nada no orçamento muda.</p>' +
'<div class="flex" style="gap:8px;align-items:flex-end;flex-wrap:wrap"><div class="field" style="margin:0;min-width:230px"><label for="orcprec-ba">Base A</label><select id="orcprec-ba">' + this._optsBases(v) + "</select></div>" +
'<div class="field" style="margin:0;min-width:230px"><label for="orcprec-bb">Base B</label><select id="orcprec-bb">' + this._optsBases(w) + "</select></div>" +
'<button class="btn" data-acao="orcprec-cmp-bases">Comparar</button></div>';
if (b.cmpBases && b.cmpBases.r) x += this._htmlCmpBases(b.cmpBases.r);
return x;
},
cmpBases: function (t) {
var u = t.orcAtual; if (!u) return;
var v = parseInt((j("orcprec-ba") || {}).value, 10), w = parseInt((j("orcprec-bb") || {}).value, 10);
b.bases = this._bases();
var x = b.bases[v], y = b.bases[w];
if (!x || !y) { UI.toast("Escolha as duas bases.", "erro"); return; }
if (v === w) { UI.toast("Escolha duas bases diferentes.", "erro"); return; }
b.cmpBases = { ia: v, ib: w, r: OrcBases.comparar(u, { fonte: x.fonte, label: x.texto }, { fonte: y.fonte, label: y.texto }, this._resolver) };
this.hub(t);
},
_htmlCmpBases: function (t) {
var u = '<div style="margin-top:14px;border-top:1px solid var(--linha);padding-top:12px"><div class="flex" style="gap:18px;flex-wrap:wrap;margin-bottom:8px">' +
'<div><div class="muted" style="font-size:var(--t-micro)">' + e(t.a.label) + '</div><b style="font-variant-numeric:tabular-nums">' + f(t.totalA) + '</b><div class="muted" style="font-size:var(--t-micro)">custo direto; com BDI ' + f(t.comBdiA) + "</div></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">' + e(t.b.label) + '</div><b style="font-variant-numeric:tabular-nums">' + f(t.totalB) + '</b><div class="muted" style="font-size:var(--t-micro)">custo direto; com BDI ' + f(t.comBdiB) + "</div></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Diferença nos ' + t.nComum + ' itens das duas bases</div><b style="font-variant-numeric:tabular-nums">' + h(t.difComum) + '</b><div class="muted" style="font-size:var(--t-micro)">com BDI ' + h(t.difComumComBdi) + "</div></div></div>";
u += '<p style="margin:0 0 8px">A base A tem preço para ' + t.coberturaA + " item(ns) e não tem para " + t.semA + "; a base B tem para " + t.coberturaB + " e não tem para " + t.semB + ". O total de cada lado soma só o que a base cobre; a diferença só conta os itens que as duas cobrem. Item sem código ou próprio não entra.</p>";
var v = t.linhas.slice().sort(function (w, x) { return Math.abs(x.difTotal || 0) - Math.abs(w.difTotal || 0); });
u += '<div style="max-height:320px;overflow:auto;border:1px solid var(--linha);border-radius:var(--raio-lg,8px)"><table class="tbl"><thead><tr><th>Item</th><th>Un</th><th class="num">Qtd</th><th class="num">' + e(t.a.label) + '</th><th class="num">' + e(t.b.label) + '</th><th class="num">Variação</th><th class="num">Efeito no custo</th></tr></thead><tbody>';
v.slice(0, 300).forEach(function (w) {
u += "<tr><td>" + e(w.codigo) + " " + e(w.descricao.slice(0, 48)) + "</td><td>" + e(w.unidade) + '</td><td class="num">' + Util.fmtNum(w.quantidade, 2) + '</td><td class="num">' + (w.a != null ? f(w.a) : i("sem preço", "alerta")) + '</td><td class="num">' + (w.b != null ? f(w.b) : i("sem preço", "alerta")) +
'</td><td class="num">' + (w.pct != null ? g(w.pct) : "—") + '</td><td class="num">' + (w.difTotal != null ? h(w.difTotal) : "—") + "</td></tr>";
});
if (v.length > 300) u += '<tr><td colspan="7" class="muted">… e mais ' + (v.length - 300) + " linhas.</td></tr>";
return u + "</tbody></table></div></div>";
},
_fontesEqv: function () {
var t = [];
try {
if (typeof Sinapi !== "undefined" && Sinapi.carregado && Bases.sinapiAtiva !== false && Sinapi._itens && Sinapi._itens.length)
t.push({ fonte: "SINAPI", label: "SINAPI" + (Sinapi.uf ? "/" + Sinapi.uf : "") + (Sinapi.competencia ? " " + o(Sinapi.competencia) : ""), competencia: Sinapi.competencia || "", uf: Sinapi.uf || "", itens: Sinapi._itens });
} catch (u) {}
try {
(Bases.extras() || []).forEach(function (u) {
if (!Bases.usavel(u) || !u.itens || !u.itens.length) return;
var v = u.desonerado === true ? ", desonerada" : (u.desonerado === false ? ", não desonerada" : "");
t.push({ fonte: u.fonte, label: (u.label || u.fonte) + (u.uf ? "/" + u.uf : "") + (u.competencia ? " " + o(u.competencia) : "") + v, competencia: u.competencia || "", uf: u.uf || "", itens: u.itens });
});
} catch (u) {}
return t;
},
_indiceEqv: function () {
var t = this._fontesEqv();
var u = t.map(function (v) { return v.fonte + ":" + v.competencia + ":" + v.uf + ":" + v.itens.length; }).join("|");
if (c.assin !== u || !c.idx) c = { assin: u, idx: OrcEquiv.indexar(t) };
return c.idx;
},
_htmlEqv: function (t) {
var u = this._fontesEqv().length;
var v = '<p style="margin-top:0">Para cada item, o serviço equivalente nas <b>outras bases instaladas</b>, achado pela descrição e pela <b>mesma unidade</b>, com os mesmos números (diâmetro, espessura, traço). Mostra a faixa de preço (menor, mediana e maior) e onde o seu custo fica nela. Serve de pesquisa de preços para justificar o orçamento (Lei 14.133/2021, art. 23).</p>' +
'<p class="muted" style="font-size:var(--t-micro);margin:0 0 8px">Somente leitura: nada no orçamento muda. Descrição parecida não é serviço igual: confira a ficha na base antes de usar um preço. Confiança "média" pede mais atenção.</p>';
if (u < 2) return v + '<p class="muted">Instale ao menos mais uma base além da que o orçamento usa (por exemplo SINAPI e SEINFRA, ORSE ou SICRO) em Bases e Composições.</p>';
if (b.eqvRodando) return v + '<p><b>Pesquisando nas ' + u + ' bases instaladas…</b></p>';
if (b.eqv && b.eqv.orcId !== t.id) b.eqv = null;
v += '<button class="btn" data-acao="orcprec-eqv">' + (b.eqv ? "Pesquisar de novo" : "Pesquisar nas " + u + " bases instaladas") + "</button>";
if (b.eqv) v += this._htmlEqvRes(b.eqv);
return v;
},
eqvRodar: function (t) {
var u = t.orcAtual, v = this; if (!u) return;
b.eqvRodando = true; b.eqv = null; this.hub(t);
setTimeout(function () {
try {
var w = Orcamento.calcular(u).linhas || [];
b.eqv = OrcEquiv.mapa(w, v._indiceEqv());
b.eqv.orcId = u.id;
} catch (x) { UI.toast("Não foi possível pesquisar nas outras bases: " + (x && x.message || x), "erro", 9000); b.eqv = null; }
b.eqvRodando = false; b.eqvFiltro = "todos";
if (t.orcAtual === u) v.hub(t);
}, 30);
},
_htmlEqvRes: function (t) {
var u = '<div style="margin-top:14px;border-top:1px solid var(--linha);padding-top:12px"><div class="flex" style="gap:18px;flex-wrap:wrap;margin-bottom:8px">' +
'<div><div class="muted" style="font-size:var(--t-micro)">Com referência em outra base</div><b>' + t.comReferencia + " de " + t.total + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Acima da faixa (+' + Math.round(t.tolerancia * 100) + '%)</div><b>' + t.acima + "</b></div>" +
'<div><div class="muted" style="font-size:var(--t-micro)">Abaixo da faixa (−' + Math.round(t.tolerancia * 100) + '%)</div><b>' + t.abaixo + "</b></div></div>";
var v = [["todos", "Com referência"], ["acima", "Acima"], ["abaixo", "Abaixo"], ["sem", "Sem referência"]];
u += '<div class="flex" style="gap:6px;flex-wrap:wrap;margin-bottom:8px">' + v.map(function (z) {
return '<button class="btn sm' + (b.eqvFiltro === z[0] ? " primary" : "") + '" data-acao="orcprec-eqv-filtro" data-filtro="' + z[0] + '">' + z[1] + "</button>";
}).join("") + ' <button class="btn sm" data-acao="orcprec-eqv-csv" title="Planilha com cada item e as referências achadas, para anexar à justificativa de preços">Baixar planilha (CSV)</button></div>';
var w = t.linhas.filter(function (z) {
if (b.eqvFiltro === "sem") return !z.equivalentes.length;
if (b.eqvFiltro === "acima") return z.posicao === "acima";
if (b.eqvFiltro === "abaixo") return z.posicao === "abaixo";
return z.equivalentes.length > 0;
});
if (b.eqvFiltro === "acima" || b.eqvFiltro === "abaixo") w.sort(function (z, A) { return Math.abs(A.pctMediana || 0) - Math.abs(z.pctMediana || 0); });
var x = { acima: "alerta", abaixo: "alerta", dentro: "neutro" }, y = { acima: "acima", abaixo: "abaixo", dentro: "dentro" };
u += '<div style="max-height:360px;overflow:auto;border:1px solid var(--linha);border-radius:var(--raio-lg,8px)"><table class="tbl orcprec-cartoes"><thead><tr><th>Item</th><th>Un</th><th class="num">Seu custo</th><th class="num">Faixa nas outras bases</th><th>Posição</th><th>Referências</th></tr></thead><tbody>';
w.slice(0, 300).forEach(function (z) {
var A = z.equivalentes.map(function (C) {
return '<div style="font-size:var(--t-micro)"><b>' + e(C.label) + "</b> " + e(C.codigo) + ": " + f(C.preco) + (C.confianca === "media" ? " " + i("conferir", "alerta") : "") +
'<div class="muted">' + e(C.descricao.slice(0, 90)) + "</div></div>";
}).join("") || '<span class="muted">Nenhum serviço equivalente com a mesma unidade.</span>';
var B = !z.faixa ? "—" : (z.faixa.n === 1 ? f(z.faixa.min) + '<div class="muted" style="font-size:var(--t-micro)">1 base</div>'
: f(z.faixa.min) + " a " + f(z.faixa.max) + '<div class="muted" style="font-size:var(--t-micro)">mediana ' + f(z.faixa.mediana) + " · " + z.faixa.n + " bases</div>");
u += '<tr><td data-r="Item">' + e(z.numero) + " " + e(z.codigo) + " " + e(z.descricao.slice(0, 60)) + '</td><td data-r="Un">' + e(z.unidade) + '</td><td class="num" data-r="Seu custo">' + f(z.atual) +
'</td><td class="num" data-r="Faixa">' + B + '</td><td data-r="Posição">' + (z.posicao ? i(y[z.posicao] + (z.pctMediana != null ? " " + g(z.pctMediana) : ""), x[z.posicao]) : "—") + '</td><td data-r="Referências">' + A + "</td></tr>";
});
if (w.length > 300) u += '<tr><td colspan="6" class="muted">… e mais ' + (w.length - 300) + " itens (todos estão na planilha CSV).</td></tr>";
if (!w.length) u += '<tr><td colspan="6" class="muted">Nenhum item neste filtro.</td></tr>';
u += "</tbody></table></div>";
u += '<p class="muted" style="font-size:var(--t-micro);margin:6px 0 0">Bases pesquisadas: ' + t.bases.map(function (z) { return e(z.label); }).join(", ") + ". A base do próprio item não entra (o código dela já é a referência). A % compara o seu custo com a mediana.</p>";
return u + "</div>";
},
eqvCsv: function (t) {
var u = b.eqv, v = t.orcAtual; if (!u || !v) return;
function w(A) { var B = String(A == null ? "" : A).replace(/"/g, '""'); return /[;"\n]/.test(B) ? '"' + B + '"' : B; }
function x(A) { return A == null || A === "" ? "" : Util.fmtNum(A, 2); }
var y = ["Item", "Código", "Base do item", "Descrição", "Unidade", "Quantidade", "Custo unitário", "Faixa menor", "Faixa mediana", "Faixa maior", "Posição", "% sobre a mediana",
"Base de referência", "Código de referência", "Descrição de referência", "Unidade de referência", "Preço de referência", "Confiança"];
var z = [y.join(";")];
u.linhas.forEach(function (A) {
var B = [A.numero, A.codigo, A.fonte, A.descricao, A.unidade, x(A.quantidade), x(A.atual), A.faixa ? x(A.faixa.min) : "", A.faixa ? x(A.faixa.mediana) : "", A.faixa ? x(A.faixa.max) : "",
A.posicao, A.pctMediana != null ? Util.fmtNum(A.pctMediana, 1) : ""];
if (!A.equivalentes.length) z.push(B.concat(["", "", "sem serviço equivalente com a mesma unidade", "", "", ""]).map(w).join(";"));
A.equivalentes.forEach(function (C) { z.push(B.concat([C.label, C.codigo, C.descricao, C.unidade, x(C.preco), C.confianca === "alta" ? "alta" : "média (conferir)"]).map(w).join(";")); });
});
Util.baixar((v.numero || "orcamento") + "-pesquisa-de-precos.csv", "\ufeff" + z.join("\r\n"), "text/csv;charset=utf-8");
},
confRodar: function (t, u) {
var v = t.orcAtual; if (!v) return;
var w = j("orcprec-conf-tipo"); if (w && !u) b.confTipo = w.value;
try { b.conf = OrcConferencia.conferir(v, { resolver: this._resolver, tipoObra: b.confTipo || "edificacoes" }); b.conf.orcId = v.id; }
catch (x) { b.conf = null; UI.toast("A conferência não pôde rodar: " + (x && x.message || x), "erro", 9000); }
this.hub(t);
},
_htmlConf: function (t) {
var u = (typeof Bdi !== "undefined" && Bdi.FAIXAS_TCU) || {}, v = b.confTipo || "edificacoes";
var w = '<p style="margin-top:0">Tudo o que convém olhar antes de gerar a proposta, num lugar só: itens sem preço ou sem quantidade, BDI fora da faixa do TCU, itens repetidos, parcelas que não fecham, unidade diferente da base e os avisos da licitação. Somente leitura.</p>' +
'<div class="flex" style="gap:8px;align-items:flex-end;flex-wrap:wrap"><div class="field" style="margin:0;min-width:260px"><label for="orcprec-conf-tipo">Tipo de obra (faixa do BDI, Acórdão TCU 2.622/2013)</label><select id="orcprec-conf-tipo">' +
Object.keys(u).map(function (A) { return '<option value="' + e(A) + '"' + (A === v ? " selected" : "") + ">" + e(u[A].label) + "</option>"; }).join("") + "</select></div>" +
'<button class="btn" data-acao="orcprec-conf-rodar">Conferir de novo</button></div>';
var x = b.conf; if (!x || x.orcId !== t.id) return w;
var y = x.contagem;
w += '<div style="margin-top:14px;border-top:1px solid var(--linha);padding-top:12px">';
if (x.ok && !x.naoVerificadas.length) w += '<p>' + i("tudo certo", "ok") + " Nenhum erro ou alerta nas " + x.verificadas.length + " conferências, em " + x.itens + " itens.</p>";
else w += '<p style="margin:0 0 8px"><b>' + y.erro + "</b> erro(s), <b>" + y.alerta + "</b> alerta(s)" + (y.info ? ", " + y.info + " informação(ões)" : "") + ", em " + x.itens + " itens.</p>";
var z = { erro: "erro", alerta: "conferir", info: "informação" };
x.grupos.forEach(function (A) {
w += '<div style="border:1px solid var(--linha);border-radius:var(--raio-lg,8px);padding:10px 12px;margin-bottom:8px">' +
'<div class="flex" style="gap:8px;align-items:center;flex-wrap:wrap">' + i(z[A.tom], A.tom === "erro" ? "erro" : (A.tom === "alerta" ? "alerta" : "neutro")) + " <b>" + e(A.titulo) + "</b>" +
(A.ocorrencias.length ? ' <span class="muted">(' + A.ocorrencias.length + ")</span>" : "") + "</div>" +
'<div style="margin-top:4px">' + e(A.texto) + "</div>";
if (A.ocorrencias.length) {
w += '<ul style="margin:6px 0 0;padding-left:18px;max-height:180px;overflow:auto">' + A.ocorrencias.slice(0, 80).map(function (B) {
return "<li><b>" + e(B.numero) + "</b> " + e(B.codigo) + " " + e(B.descricao.slice(0, 70)) + (B.detalhe ? ' <span class="muted">(' + e(B.detalhe) + ")</span>" : "") + "</li>";
}).join("") + (A.ocorrencias.length > 80 ? '<li class="muted">… e mais ' + (A.ocorrencias.length - 80) + "</li>" : "") + "</ul>";
}
w += "</div>";
});
if (x.naoVerificadas.length) w += '<div class="muted" style="font-size:var(--t-micro)"><b>Não conferido:</b> ' + x.naoVerificadas.map(function (A) { return e(A.motivo); }).join(" ") + "</div>";
return w + "</div>";
},
_achar: function (t, u) {
var v = String(u || "").split("|"), w = (t.etapas || []).filter(function (y) { return y.id === v[0]; })[0];
var x = w && (w.itens || []).filter(function (y) { return y.id === v[1]; })[0];
return x ? { e: w, it: x } : null;
},
cotar: function (t, u) {
var v = t.orcAtual; if (!v) return;
var w = this._achar(v, u); if (!w) return;
if (this._aprovado(v)) { UI.toast("Orçamento aprovado não muda o preço. Crie uma revisão.", "erro"); return; }
d.em = 0;
var x = q().todas, y = CotPreco.sugeridas(w.it, x);
var z = x.filter(function (E) { return y.indexOf(E) < 0; });
b.item = { e: w.e.id, i: w.it.id }; b.ofertas = y.concat(z);
var A = w.it, B = Util.num(A.custoUnitario);
var C = '<p style="margin-top:0"><b>' + e(A.codigo) + "</b> " + e(A.descricao) + ' <span class="muted">(' + e(A.unidade) + ")</span><br>Preço atual: <b>" + f(B) + "</b>" +
(CotPreco.vigente(A) ? ", de " + e(CotPreco.rotulo(A.cotacao)) + ". Preço da base antes: " + f(A.cotacao.antes) + "." : ".") + "</p>";
if (CotPreco.vigente(A)) C += '<p><button class="btn" data-acao="orcprec-cot-voltar">Voltar ao preço da base</button></p>';
if (!b.ofertas.length) C += '<p class="muted">Não há cotação nem catálogo com preço para este item. Cotações ficam em Compras, Cotações; catálogos, em Fornecedores.</p>';
else {
C += '<div class="field" style="margin:0 0 8px"><label for="orcprec-busca">Filtrar ofertas</label><input id="orcprec-busca" placeholder="Fornecedor ou descrição"></div>';
C += '<div style="max-height:340px;overflow:auto;border:1px solid var(--linha);border-radius:var(--raio-lg,8px)"><table class="tbl"><thead><tr><th>Fornecedor</th><th>Origem</th><th>Data</th><th>Descrição</th><th class="num">Preço</th><th class="num">Contra o atual</th><th></th></tr></thead><tbody>';
b.ofertas.slice(0, 80).forEach(function (E, F) {
var G = y.indexOf(E) >= 0, H = CotPreco.casa(A, E);
var I = B > 0 ? ((E.preco - B) / B) * 100 : null;
C += '<tr data-busca="' + e((E.fornecedor + " " + E.descricao + " " + E.numero).toLowerCase()) + '"' + (G ? "" : ' data-outro="1" style="display:none"') + "><td>" + e(E.fornecedor) + (G && F === 0 ? " " + i("menor preço", "ok") : "") + "</td><td>" + (E.origem === "cotacao" ? e("Cotação " + E.numero) : "Catálogo") + "</td><td>" + e(m(E.data)) + "</td><td>" + e(E.descricao.slice(0, 44)) +
'</td><td class="num"><b>' + f(E.preco) + '</b> <span class="muted">/' + e(E.unidade) + '</span></td><td class="num">' + g(I) + "</td><td>" +
(H.mesmaUnidade ? '<button class="btn sm' + (G ? " primary" : "") + '" data-acao="orcprec-cot-usar" data-ix="' + F + '">Usar</button>' + (G ? "" : " " + i("outro item, confira", "alerta")) : i("unidade diferente", "alerta")) + "</td></tr>";
});
C += "</tbody></table></div>";
C += '<p class="muted" style="font-size:var(--t-micro)">Aparecem as ofertas que casam com o item (mesmo código ou descrição, na mesma unidade); para usar o preço de outro item, digite no filtro. O preço entra como alteração sua: o selo do item mostra o preço da base e dá o caminho de volta. Frete e condição de pagamento não entram.</p>';
}
UI.modal("Usar preço de cotação", C, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
UI.modalConsulta();
var D = j("orcprec-busca");
if (D) D.oninput = function () {
var E = String(D.value || "").toLowerCase().replace(/^\s+|\s+$/g, "");
var F = document.querySelectorAll("#modal-bg tr[data-busca]");
for (var G = 0; G < F.length; G++) {
var H = F[G].getAttribute("data-outro") === "1";
F[G].style.display = ((H ? E.length >= 2 : true) && (!E || F[G].getAttribute("data-busca").indexOf(E) >= 0)) ? "" : "none";
}
};
},
cotUsar: function (t, u) {
var v = t.orcAtual, w = b.ofertas[u]; if (!v || !w || !b.item) return;
var x = CotPreco.aplicar(v, b.item.e, b.item.i, w, { agoraISO: Util.agoraISO(), por: l() });
if (!x.ok) { UI.toast(x.motivo, "erro", 8000); return; }
var y = t.persistir(); UI.fecharModal(); t.render();
if (t._gravou(y)) UI.toast("Preço de " + CotPreco.rotulo(w) + " aplicado: " + f(x.preco) + " (antes " + f(x.antes) + ").", "ok", 7000);
},
cotVoltar: function (t) {
var u = t.orcAtual; if (!u || !b.item) return;
var v = CotPreco.voltar(u, b.item.e, b.item.i);
if (!v.ok) { UI.toast(v.motivo, "erro"); return; }
var w = t.persistir(); UI.fecharModal(); t.render();
if (t._gravou(w)) UI.toast("Voltou ao preço da base: " + f(v.preco) + ".", "ok");
}
};
a.OrcPrecosUI = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
