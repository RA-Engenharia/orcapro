/*RA:554880811e511cc731b599ba6fd2cef9:6e675ced2d8b65186d4fc751b2943759*/
(function (a) {
"use strict";
function b(m) { return String(m == null ? "" : m).trim(); }
function c(m) {
return b(m).normalize("NFD").replace(/[̀-ͯ]/g, "")
.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
}
var d = ("a o e de da do em um uma para por com que nao sim os as dos das no na "
+ "ao aos quando onde como isso isto esse essa este esta ele ela eu voce meu minha "
+ "esta estao ser ter fazer fica ficou muito mais menos ja so tambem se mas").split(" ");
function e(m) {
return c(m).split(" ").filter(function (n) { return n.length > 3 && d.indexOf(n) === -1; });
}
function f(m, n) {
var o = e(m), p = e(n);
if (!o.length || !p.length) return 0;
var q = {}; p.forEach(function (u) { q[u] = 1; });
var r = 0, s = {};
o.forEach(function (u) { if (q[u] && !s[u]) { r++; s[u] = 1; } });
var t = {};
o.concat(p).forEach(function (u) { t[u] = 1; });
return r / Object.keys(t).length;
}
var g = [
{ re: /\b(sumiu|sumiram|perdi|perdeu|perdemos|apagou|apagado|desapareceu|zerou|zerado)\b/, peso: 3, por: "perda de dado" },
{ re: /\b(nao salva|nao salvou|nao grava|nao gravou|nao guarda)\b/, peso: 3, por: "não salva" },
{ re: /\b(valor errado|total errado|nao bate|conta errada|calculo errado|somando errado|a mais|a menos)\b/, peso: 3, por: "erro de dinheiro" },
{ re: /\b(nao abre|nao carrega|travou|travando|congelou|tela branca|fecha sozinho|nao entra)\b/, peso: 2, por: "sistema parado" },
{ re: /\b(erro|falha|bug|quebrou|deu problema)\b/, peso: 1, por: "erro relatado" },
{ re: /\b(lento|demora|devagar|travadinho)\b/, peso: 1, por: "lentidão" }
];
function h(m) {
var n = c(m), o = 0, p = [];
g.forEach(function (q) { if (q.re.test(n)) { o += q.peso; p.push(q.por); } });
return { pontos: o, motivos: p, nivel: o >= 3 ? "alta" : (o >= 1 ? "media" : "baixa") };
}
function i(m, n) {
var o = typeof n === "number" ? n : 0.34;
var p = [];
(m || []).forEach(function (q) {
var r = b(q.titulo) + " " + b(q.texto);
var s = null;
for (var t = 0; t < p.length; t++) {
if (p[t].tipo !== q.tipo) continue;
if (f(p[t].assunto, r) >= o) { s = p[t]; break; }
}
if (!s) {
s = { tipo: q.tipo, assunto: r, titulo: b(q.titulo) || b(q.texto).slice(0, 60),
itens: [], contas: {}, telas: {}, gravidade: { pontos: 0, motivos: [], nivel: "baixa" } };
p.push(s);
}
s.itens.push(q);
if (q.conta) s.contas[q.conta] = 1;
if (q.tela) s.telas[q.tela] = 1;
var u = h(r);
if (u.pontos > s.gravidade.pontos) s.gravidade = u;
});
p.forEach(function (q) {
q.nContas = Object.keys(q.contas).length;
q.nRelatos = q.itens.length;
q.telasLista = Object.keys(q.telas).filter(Boolean);
q.ids = q.itens.map(function (r) { return r.id; });
q.prioridade = q.gravidade.pontos + (q.nContas - 1) * 2;
});
return p.sort(function (q, r) { return r.prioridade - q.prioridade; });
}
function j(m, n) {
var o = n || {};
var p = (m || []).filter(function (t) { return t && t.estado === "novo"; });
var q = i(p);
var r = q.filter(function (t) { return t.tipo === "problema"; });
var s = q.filter(function (t) { return t.tipo === "melhoria"; });
return {
houve: p.length > 0,
nItens: p.length,
problemas: r,
melhorias: s,
marcar: [
{ estado: "para-corrigir", ids: [].concat.apply([], r.map(function (t) { return t.ids; })) },
{ estado: "aguardando-decisao", ids: [].concat.apply([], s.map(function (t) { return t.ids; })) }
].filter(function (t) { return t.ids.length; }),
mensagem: k(r, s, o)
};
}
function k(m, n, o) {
if (!m.length && !n.length) return "";
var p = [];
p.push("*OrçaPRO — relatos dos clientes*");
if (m.length) {
var q = m.filter(function (r) { return r.gravidade.nivel === "alta"; });
p.push("");
p.push("🐞 *" + m.length + " problema(s)* — já entraram na fila de conserto"
+ (q.length ? ", " + q.length + " grave(s)" : "") + ":");
m.slice(0, 8).forEach(function (r) {
p.push("• " + (r.gravidade.nivel === "alta" ? "‼️ " : "") + r.titulo
+ (r.nContas > 1 ? "  (" + r.nContas + " clientes)" : "")
+ (r.gravidade.motivos.length ? "  [" + r.gravidade.motivos[0] + "]" : ""));
});
if (m.length > 8) p.push("• …e mais " + (m.length - 8));
}
if (n.length) {
p.push("");
p.push("💡 *" + n.length + " sugestão(ões)* — *você decide se faz sentido*:");
n.slice(0, 8).forEach(function (r, s) {
p.push("");
p.push((s + 1) + ") " + r.titulo + (r.nContas > 1 ? "  (" + r.nContas + " clientes pediram)" : ""));
p.push("   _" + b(r.itens[0].texto).slice(0, 220).replace(/\n+/g, " ") + "_");
});
if (n.length > 8) p.push("");
if (n.length > 8) p.push("…e mais " + (n.length - 8) + " sugestão(ões) na fila.");
p.push("");
p.push("Responda dizendo quais fazem sentido e como quer o texto — eu passo para programar.");
}
if (o.painel) { p.push(""); p.push(o.painel); }
return p.join("\n");
}
var l = {
normal: c, palavras: e, semelhanca: f,
gravidade: h, agrupar: i, rodada: j, mensagem: k
};
a.Triagem = l;
if (typeof module !== "undefined" && module.exports) module.exports = l;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
