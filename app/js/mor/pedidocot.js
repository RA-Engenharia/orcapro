/*RA:ec3add7aea44caeef137deb9865d07e0:9d5a346b683cc45df6a3d55559021381*/
(function (a) {
"use strict";
var b = "cotação fornecedor";
function c(r) { return Object.prototype.toString.call(r) === "[object Array]" ? r : []; }
function d(r) { r = Number(r); return isFinite(r) ? r : 0; }
function e(r) { return Math.round(d(r) * 100) / 100; }
function f(r) { return r == null ? "" : String(r).replace(/^\s+|\s+$/g, ""); }
function g(r) { return String(r == null ? "" : r).replace(/[&<>"']/g, function (s) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[s]; }); }
function h(r) { return String(Math.round(d(r) * 1000) / 1000).replace(".", ","); }
function i(r) { return f(r).toLowerCase().replace(/²/g, "2").replace(/³/g, "3").replace(/\s+/g, "").replace(/\./g, ""); }
var j = /sob consulta|a cotar|sob medida/i;
function k(r) {
var s = [];
c(r && r.etapas).forEach(function (t) {
c(t && t.itens).forEach(function (u) {
if (!u) return;
var v = !!(u.cotacao && typeof u.cotacao === "object") && d(u.custoUnitario) > 0;
if (v) return;
var w = "";
if (!(d(u.custoUnitario) > 0)) w = "sem preço";
else if (j.test(String(u.descricao || "")) || j.test(String(u.codigo || ""))) w = "sob consulta";
if (!w) return;
s.push({ etapaId: t.id, itemId: u.id, etapa: t.nome || "", descricao: f(u.descricao), unidade: f(u.unidade), quantidade: d(u.quantidade), motivo: w });
});
});
return s;
}
function l(r) { var s = /^(\d{4})-(\d{2})-(\d{2})/.exec(r || ""); return s ? s[3] + "/" + s[2] + "/" + s[1] : ""; }
function m(r, s, t) {
t = t || {};
var u = c(s).filter(function (H) { return H && f(H.descricao); });
var v = f(t.cidade) || f(r && r.obra && r.obra.local) || "";
var w = f(t.empresa), x = f(t.contato), y = d(t.prazoDias);
var z = l(String(t.agora || new Date().toISOString()));
var A = v || "a informar";
var B = function (H) { return d(H.quantidade) > 0 ? h(H.quantidade) + " " + H.unidade : "quantidade a confirmar (" + (H.unidade || "un") + ")"; };
var C = ["Olá! Pedido de cotação" + (w ? " — " + w : "") + ".", "Obra em: " + A + ".", "Preciso do preço unitário POSTO NA OBRA (com frete) e prazo de entrega de:", ""];
u.forEach(function (H, I) { C.push((I + 1) + ") " + H.descricao + " — " + B(H)); });
C.push("");
C.push("Por favor responda, para cada item: preço unitário, frete, prazo de entrega, validade da proposta" + (y > 0 ? " e responda em até " + y + " dia(s)" : "") + ".");
if (x) C.push("Contato: " + x + ".");
C.push("Obrigado!");
var D = C.join("\n");
var E = "Pedido de cotação — obra em " + A + (w ? " — " + w : "");
var F = "Prezados,\n\n" + C.slice(1).join("\n") + (w ? "\n\n" + w : "");
var G = '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>' + g(E) + '</title><style>' +
"body{font-family:Arial,Helvetica,sans-serif;color:#111;margin:24px}h1{font-size:18px;margin:0 0 4px}p{margin:4px 0;font-size:13px}" +
"table{border-collapse:collapse;width:100%;margin-top:12px;font-size:12.5px}th,td{border:1px solid #444;padding:6px;vertical-align:top;text-align:left}th{background:#eee}" +
".r{text-align:right;white-space:nowrap}.v{height:28px}@media print{body{margin:10mm}}</style></head><body>" +
"<h1>Pedido de cotação</h1>" + (w ? "<p><b>" + g(w) + "</b></p>" : "") +
"<p>Obra em: <b>" + g(A) + "</b> · Data do pedido: " + g(z) + "</p>" +
"<p>Informe o preço unitário POSTO NA OBRA (com frete), o prazo de entrega e a validade da proposta." + (y > 0 ? " Resposta em até " + y + " dia(s)." : "") + "</p>" +
(x ? "<p>Contato: " + g(x) + "</p>" : "") +
'<table><thead><tr><th>Item</th><th>Especificação</th><th>Un</th><th class="r">Qtd</th><th>Preço unitário (R$)</th><th>Frete (R$)</th><th>Prazo (dias)</th></tr></thead><tbody>' +
u.map(function (H, I) { return "<tr><td>" + (I + 1) + "</td><td>" + g(H.descricao) + "</td><td>" + g(H.unidade) + '</td><td class="r">' + (d(H.quantidade) > 0 ? g(h(H.quantidade)) : "a confirmar") + '</td><td class="v"></td><td class="v"></td><td class="v"></td></tr>'; }).join("") +
'</tbody></table><p style="margin-top:14px">Fornecedor: ______________________________ CNPJ: ____________________ Data: ___/___/______ Assinatura: ____________________</p></body></html>';
return { texto: D, assunto: E, email: F, html: G, itens: u };
}
function n(r) {
r = f(r);
var s = /^(\d{4})-(\d{2})-(\d{2})$/.exec(r), t, u, v;
if (s) { t = +s[1]; u = +s[2]; v = +s[3]; }
else { s = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(r); if (!s) return ""; v = +s[1]; u = +s[2]; t = +s[3]; }
var w = new Date(Date.UTC(t, u - 1, v));
if (w.getUTCFullYear() !== t || w.getUTCMonth() !== u - 1 || w.getUTCDate() !== v) return "";
return (t < 10 ? "000" + t : t) + "-" + (u < 10 ? "0" + u : u) + "-" + (v < 10 ? "0" + v : v);
}
function o(r, s, t) {
var u = null;
c(r && r.etapas).forEach(function (v) { if (v && v.id === s) c(v.itens).forEach(function (w) { if (w && w.id === t) u = w; }); });
return u;
}
function p(r, s, t, u, v) {
v = v || {}; u = u || {};
var w = o(r, s, t);
if (!w) return { ok: false, motivo: "item não encontrado" };
if (v.travado) return { ok: false, motivo: "orçamento aprovado não muda o preço: crie uma revisão" };
var x = (typeof u.preco === "string") ? Number(u.preco.replace(/\./g, "").replace(",", ".")) : Number(u.preco);
if (!isFinite(x) || !(x > 0)) return { ok: false, motivo: "o preço precisa ser maior que zero" };
x = e(x);
var y = f(u.fornecedor);
if (!y) return { ok: false, motivo: "informe o fornecedor" };
var z = n(u.data);
if (!z) return { ok: false, motivo: "data inválida (use DD/MM/AAAA)" };
if (f(u.unidade) && i(u.unidade) !== i(w.unidade)) return { ok: false, motivo: "unidade diferente (item em " + f(w.unidade) + ", resposta em " + f(u.unidade) + "): o preço não é comparável" };
if (w.modoCusto === "mo") return { ok: false, motivo: "este item cobra só mão de obra; preço de fornecedor é de material" };
var A = w.cotacao && w.cotacao.antes != null ? d(w.cotacao.antes) : d(w.custoUnitario);
var B = v.Orcamento;
if (B && typeof B.atualizarItem === "function") { try { B.atualizarItem(r, s, t, { custoUnitario: x }); } catch (C) { } }
if (d(w.custoUnitario) !== x) w.custoUnitario = x;
w.cotacao = { origem: "cotacao", fonte: b, cotacaoId: "", numero: "", data: z, status: "", fornecedorId: "", fornecedor: y, cnpj: f(u.cnpj), link: f(u.link), preco: x, antes: A, em: f(v.agora), por: f(v.quem) };
return { ok: true, motivo: "", preco: x, antes: A };
}
var q = { FONTE: b, itensParaCotar: k, gerar: m, registrarResposta: p, _dataValida: n };
if (typeof module !== "undefined" && module.exports) module.exports = q;
a.MorPedidoCot = q;
})(typeof window !== "undefined" ? window : globalThis);
