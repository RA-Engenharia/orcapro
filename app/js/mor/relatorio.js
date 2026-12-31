/*RA:eacb992620cbbac1bd2d88e3641b53b4:e6265f19d96370a9edba1dee9aec427f*/
(function (a) {
"use strict";
var b = a.MorPorque || (typeof require === "function" ? require("./porque.js") : null);
var c = function () { return a.MorMemoria || (typeof require === "function" ? (function () { try { return require("./memoria.js"); } catch (k) { return null; } })() : null); };
function d(k) { return Object.prototype.toString.call(k) === "[object Array]" ? k : []; }
function e(k) { return String(k == null ? "" : k).replace(/[&<>"']/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[l]; }); }
function f(k) { return String(Math.round((Number(k) || 0) * 100) / 100).replace(".", ","); }
function g(k, l) {
l = l || {};
var m = l.catalogo || a.MorCatalogo, n = (k && k.mor) || {}, o = {
orcamento: { nome: (k && k.nome) || "", numero: (k && k.numero) || "" },
tipologia: n.tipologia || "", obra: n.params || {},
perguntas: [], premissas: [], itensPorOrigem: {}, totalItens: 0, conferir: 0, conferidos: 0,
pendencias: [], naoEntendidas: [], conflitos: [], alertasFaixa: [], documento: n.documento ? { origem: n.documento.origem, em: n.documento.em } : null
};
var p = m && n.tipologia ? m.tipologia(n.tipologia) : null;
if (p) o.tipologiaRotulo = p.rotulo;
Object.keys(n.respostas || {}).forEach(function (s) {
var t = m && m.pergunta ? m.pergunta(s) : null, u = n.respostas[s];
o.perguntas.push({ id: s, txt: t ? t.txt : s, valor: (t && t.rotulos && t.rotulos[u]) || (typeof u === "boolean" ? (u ? "sim" : "não") : u) });
});
var q = {};
d(k && k.etapas).forEach(function (s) {
d(s.itens).forEach(function (t) {
if (!t.mor) return;
o.totalItens++;
var u = b.origemDe(t.mor), v = o.itensPorOrigem[u] = o.itensPorOrigem[u] || { rotulo: b.ROTULOS[u], n: 0, itens: [] };
v.n++; v.itens.push({ etapa: s.nome, descricao: t.descricao, quantidade: t.quantidade, unidade: t.unidade, regra: t.mor.regra, conferido: t.mor.conferido === true });
if (b.precisaConferir(t)) o.conferir++; else if (t.mor.conferido === true) o.conferidos++;
d(t.mor.premissas).forEach(function (w) { if (!q[w]) { q[w] = 1; o.premissas.push(w); } });
if (t.mor.confianca === "pendente" || !(Number(t.custoUnitario) > 0) || t.qtdPendente) {
o.pendencias.push({ etapa: s.nome, descricao: t.descricao, motivo: !(Number(t.custoUnitario) > 0) ? "sem preço na base" : (t.qtdPendente ? "quantidade do projeto" : (t.mor.motivo || "confiança pendente")) });
}
});
});
if (n.documento) {
d(n.documento.pendentes).forEach(function (s) { o.pendencias.push({ etapa: s.etapa || "", descricao: s.bruto, motivo: "do documento, sem código: " + (s.motivo || "") + (d(s.sugestoes).length ? " (sugestões: " + s.sugestoes.join(", ") + ")" : "") }); });
o.naoEntendidas = d(n.documento.naoEntendidas).map(function (s) { return s.bruto; });
o.conflitos = d(n.documento.conflitos).map(function (s) { return s.motivo; });
}
var r = c();
if (r && l.memoria && l.perfil && Number(l.perfil.area) > 0 && l.perfil.tipologia) {
Object.keys(l.perfil.etapas || {}).forEach(function (s) {
var t = r.faixa(l.memoria, l.perfil.tipologia, s, l.perfil.etapas[s] / l.perfil.area, { ignorarOrc: k && k.id });
if (t.alerta) o.alertasFaixa.push({ etapa: (m && m.etapa(s) ? m.etapa(s).etapa : s), texto: t.texto, direcao: t.direcao });
});
}
return o;
}
function h(k, l) { return k.length ? "<ul>" + k.map(function (m) { return "<li>" + e(m) + "</li>"; }).join("") + "</ul>" : '<p class="mut">' + e(l) + "</p>"; }
function i(k, l) {
l = l || {};
var m = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Como este orçamento foi montado</title><style>' +
"@page{size:A4;margin:16mm}body{font:13px/1.45 Arial,Helvetica,sans-serif;color:#1a2632}h1{font-size:19px;margin:0 0 2px}h2{font-size:14px;margin:18px 0 6px;border-bottom:1px solid #c9d3dc;padding-bottom:3px}.sub{color:#5b6b79;margin:0 0 10px}" +
"table{border-collapse:collapse;width:100%}th,td{border:1px solid #d5dde4;padding:4px 6px;text-align:left;vertical-align:top}th{background:#eef2f6}.mut{color:#5b6b79}.alerta{background:#fff7d6;border:1px solid #e6cf6a;padding:6px 8px}.r{text-align:right}</style></head><body>";
m += "<h1>Como este orçamento foi montado</h1><p class=\"sub\">" + e(k.orcamento.nome) + (k.orcamento.numero ? " · " + e(k.orcamento.numero) : "") + (l.empresa ? " · " + e(l.empresa) : "") + (l.data ? " · " + e(l.data) : "") + "</p>";
m += "<h2>Obra</h2><p>" + e(k.tipologiaRotulo || k.tipologia || "tipo de obra não informado") + " · área: " + (k.obra.area !== undefined ? f(k.obra.area) + " m²" : "não informada") +
["pavimentos", "quartos", "banheiros", "peDireito", "padrao", "perimetro"].filter(function (o) { return k.obra[o] !== undefined; }).map(function (o) { return " · " + o + ": " + e(k.obra[o]); }).join("") + "</p>";
if (k.documento) m += '<p class="mut">Gerado em parte a partir de um documento (' + e(k.documento.origem || "texto") + ").</p>";
m += "<h2>Perguntas respondidas</h2>" + (k.perguntas.length ? "<table><thead><tr><th>Pergunta</th><th>Resposta</th></tr></thead><tbody>" + k.perguntas.map(function (o) { return "<tr><td>" + e(o.txt) + "</td><td>" + e(o.valor) + "</td></tr>"; }).join("") + "</tbody></table>" : '<p class="mut">Nenhuma pergunta foi respondida — valeram os padrões do catálogo.</p>');
m += "<h2>Premissas</h2>" + h(k.premissas, "Nenhuma premissa registrada.");
m += "<h2>Itens por origem</h2>";
var n = Object.keys(k.itensPorOrigem);
m += n.length ? "<table><thead><tr><th>Origem</th><th class=\"r\">Itens</th><th>O que significa</th></tr></thead><tbody>" + n.map(function (o) { var p = k.itensPorOrigem[o]; return "<tr><td>" + e(o) + '</td><td class="r">' + p.n + "</td><td>" + e(p.rotulo) + "</td></tr>"; }).join("") + "</tbody></table>" : '<p class="mut">Nenhum item foi gerado pelo motor.</p>';
m += "<p>" + k.totalItens + " item(ns) do motor · <b>" + k.conferir + "</b> ainda a conferir · " + k.conferidos + " conferido(s) com OK.</p>";
m += "<h2>Pendências</h2>" + (k.pendencias.length ? "<table><thead><tr><th>Etapa</th><th>Item</th><th>Motivo</th></tr></thead><tbody>" + k.pendencias.map(function (o) { return "<tr><td>" + e(o.etapa) + "</td><td>" + e(o.descricao) + "</td><td>" + e(o.motivo) + "</td></tr>"; }).join("") + "</tbody></table>" : '<p class="mut">Nenhuma pendência.</p>');
if (k.naoEntendidas.length) m += "<h2>Frases do documento que o motor não entendeu</h2>" + h(k.naoEntendidas, "");
if (k.conflitos.length) m += "<h2>Conflitos no documento</h2>" + h(k.conflitos, "");
m += "<h2>Alertas de faixa de custo</h2>" + (k.alertasFaixa.length ? k.alertasFaixa.map(function (o) { return '<p class="alerta"><b>' + e(o.etapa) + "</b> " + e(o.texto) + ".</p>"; }).join("") : '<p class="mut">Nenhuma etapa fora da faixa dos seus orçamentos anteriores (ou histórico curto: preciso de 3 anteriores).</p>');
m += "</body></html>";
return m;
}
var j = { montar: g, html: i };
if (typeof module !== "undefined" && module.exports) module.exports = j;
a.MorRelatorio = j;
})(typeof window !== "undefined" ? window : globalThis);
