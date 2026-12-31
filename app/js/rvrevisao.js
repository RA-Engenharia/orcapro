/*RA:08dd69112e7f07f0b493689d617970b2:faa046c72c2abe6b7b50f6540836d91c*/
(function (a) {
"use strict";
function b(l) { return typeof l === "number" && isFinite(l); }
function c(l) { return Math.round(l * 10000) / 10000; }
function d(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(l, m) { for (var n = 0; n < (l || []).length; n++) if (String(l[n].id) === String(m)) return l[n]; return null; }
function f(l) { return (l || []).filter(function (m) { return m && m.campo && m.campo.revisao; }); }
function g(l) { return f(l).filter(function (m) { return (m.campo.revisao.situacao || "pendente") === "pendente"; }); }
function h(l, m, n, o) {
if (!m || !o || o.length !== 3 || !b(o[0]) || !b(o[1]) || !b(o[2])) return { motivo: "O pedido não trouxe o lugar novo." };
var p = /^edit:(.+)$/.exec(String(l || ""));
if (!p) return { motivo: "Esta peça veio de um arquivo importado: mova no programa que a criou." };
var q = p[1], r = o[0], s = o[1], t = o[2], u = Math.abs(s) >= 0.005, v = [], w = "";
var x = e(m.familias, q), y = e(m.caixas, q), z = e(m.coberturas, q), A = e(m.volumes, q);
if (x) {
if (x.host) {
if (!n) return { motivo: "Não achei a peça na tela para calcular o lugar." };
v.push({ op: "mover", id: x.id, cx: c(n[0] + r), cz: c(n[2] + t) });
if (u) w = "A altura é ajustada nas Propriedades (peça presa na parede).";
} else {
v.push({ op: "mover", id: x.id, cx: c((+x.x || 0) + r), cz: c((+x.z || 0) + t) });
if (u) v.push({ op: "instancia", id: x.id, y: c((+x.y || 0) + s) });
}
} else if (y) {
v.push({ op: "mover", id: y.id, cx: c((+y.cx || 0) + r), cz: c((+y.cz || 0) + t) });
if (u) w = "A altura é ajustada nas Propriedades.";
} else if (z) {
v.push({ op: "mover", id: z.id, cx: c((z.x0 + z.x1) / 2 + r), cz: c((z.z0 + z.z1) / 2 + t) });
if (u) w = "A altura é ajustada nas Propriedades.";
} else if (A) {
v.push({ op: "mover", id: A.id, dx: c(r), dz: c(t) });
if (u) w = "A altura é ajustada nas Propriedades.";
} else return { motivo: "Tubo ou conexão não se move pelo pedido: a peça fica selecionada para você ajustar o traçado." };
if (Math.abs(r) < 0.005 && Math.abs(t) < 0.005) v = v.filter(function (B) { return B.op !== "mover"; });
if (!v.length) return { motivo: w || "O deslocamento pedido é zero." };
return { ops: v, aviso: w };
}
function i(l) { if (!l) return "—"; var m = new Date(l); function n(o) { return (o < 10 ? "0" : "") + o; } return n(m.getDate()) + "/" + n(m.getMonth() + 1) + "/" + m.getFullYear(); }
function j(l, m) {
m = m || {};
var n = a.RvNuvem, o = f(l).slice().sort(function (w, x) { return (w.campo.criado || 0) - (x.campo.criado || 0); });
var p = m.empresa || {}, q = m.fotos || {};
var r = 'style="border:1px solid #bbb;padding:5px 6px;font-size:11px;vertical-align:top"', s = 'style="border:1px solid #bbb;padding:6px;font-size:10.5px;text-align:left"';
var t = o.map(function (w, x) {
var y = w.campo, z = y.revisao, A = (w.comentarios && w.comentarios[0] && w.comentarios[0].texto) || "";
var B = z.acao === "mudar" ? n.textoDeslocamento(z.desloc) : "";
return "<tr style='page-break-inside:avoid'><td " + r + ">" + (x + 1) + "</td><td " + r + ">" + i(y.criado) + "<br>" + d(y.autor) + "</td><td " + r + ">" + d(y.elemento || "—") + "</td>" +
"<td " + r + "><b>" + d(n.rotuloAcao(z.acao)) + "</b>" + (B ? "<br>" + d(B) : "") + "</td><td " + r + ">" + d(A) +
(q[w.id] ? "<br><img src='" + d(q[w.id]) + "' style='max-width:150px;max-height:110px;margin-top:4px;border-radius:4px'>" : "") + "</td>" +
"<td " + r + "><b>" + d(n.rotuloSituacao(z.situacao)) + "</b></td></tr>";
}).join("");
var u = {}; o.forEach(function (w) { var x = w.campo.revisao.situacao || "pendente"; u[x] = (u[x] || 0) + 1; });
var v = n.SITUACOES_REVISAO.filter(function (w) { return u[w.id]; }).map(function (w) { return w.rotulo + ": " + u[w.id]; }).join(" · ");
return '<div style="font-family:Arial,Helvetica,sans-serif;color:#111;max-width:760px;margin:0 auto;font-size:12px">' +
'<div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #16a34a;padding-bottom:10px;margin-bottom:12px"><div>' + (m.logo || "") + '</div>' +
'<div style="text-align:center;flex:1"><b style="font-size:14px">' + d(p.nome || "") + '</b>' + (p.cnpj ? '<br><span style="font-size:9px">CNPJ ' + d(p.cnpj) + '</span>' : '') + '</div>' +
'<div style="text-align:right"><b style="font-size:13px;color:#16a34a">REVISÕES DO CLIENTE</b><br>' + d(m.hoje || i(Date.now())) + '</div></div>' +
'<p style="margin:0 0 10px"><b>Obra:</b> ' + d(m.obra || "—") + ' &nbsp; <b>Pedidos:</b> ' + o.length + (v ? " (" + d(v) + ")" : "") + '</p>' +
(o.length ? '<table style="width:100%;border-collapse:collapse"><thead><tr style="background:#0f2740;color:#fff"><th ' + s + '>Nº</th><th ' + s + '>Data e quem pediu</th><th ' + s + '>Peça</th><th ' + s + '>Pedido</th><th ' + s + '>Explicação</th><th ' + s + '>Situação</th></tr></thead><tbody>' + t + '</tbody></table>'
: '<p>Nenhum pedido de revisão nesta obra.</p>') +
'<p style="font-size:10px;color:#555;margin-top:10px">Os pedidos não alteram o projeto: cada mudança é feita e conferida por quem projeta.</p></div>';
}
var k = { doCliente: f, pendentes: g, operacoesMover: h, relatorio: j };
a.RvRevisao = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : global);
