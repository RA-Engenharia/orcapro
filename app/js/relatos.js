/*RA:a9f057054934f8022b41608552adc3da:9647750d457cb89e51732a10231c0349*/
(function (a) {
"use strict";
function b(t) { return String(t == null ? "" : t).trim(); }
var c = { problema: "Problema que encontrei", melhoria: "Sugestão de melhoria" };
var d = {
novo: { rotulo: "Recebido", cor: "#64748b", diz: "Chegou aqui. Vou olhar." },
triado: { rotulo: "Em análise", cor: "#0284c7", diz: "Já foi lido e classificado." },
"para-corrigir": { rotulo: "Na fila de conserto", cor: "#c2410c", diz: "Virou tarefa de correção." },
"aguardando-decisao": { rotulo: "Em avaliação", cor: "#7c3aed", diz: "Está com a RA Engenharia para decidir." },
aprovado: { rotulo: "Aprovado", cor: "#0891b2", diz: "Vai ser feito." },
recusado: { rotulo: "Não vai ser feito", cor: "#6b7280", diz: "Foi avaliado e não entrou." },
resolvido: { rotulo: "Pronto", cor: "#16a34a", diz: "Já está no sistema." }
};
function e(t) { return d[t] || d.novo; }
function f(t, u) {
var v = t || {}, w = u || {};
return {
tipo: v.tipo === "melhoria" ? "melhoria" : "problema",
titulo: b(v.titulo).slice(0, 120),
texto: b(v.texto).slice(0, 4000),
tela: b(w.tela).slice(0, 40),
versao: b(w.versao).slice(0, 20)
};
}
function g(t) {
t = t || {};
if (!b(t.texto)) return { ok: false, erro: "Escreva o que aconteceu." };
if (b(t.texto).length < 10) return { ok: false, erro: "Conte um pouco mais — com poucas palavras eu não consigo entender." };
if (!b(t.titulo)) return { ok: false, erro: "Dê um título curto ao seu relato." };
return { ok: true };
}
function h(t) {
t = t || {};
return [
{ campo: "Tipo", valor: c[t.tipo] || c.problema },
{ campo: "Título", valor: t.titulo || "—" },
{ campo: "O que você escreveu", valor: t.texto || "—" },
{ campo: "Tela em que você estava", valor: t.tela || "—" },
{ campo: "Versão do OrçaPRO", valor: t.versao || "—" }
];
}
function i(t) { return String((t && t.url) || "").replace(/\/$/, ""); }
function j(t, u) {
u = u || {};
var v = i(u), w = String(u.licenca || "");
if (!v || !w || typeof u.buscar !== "function") {
return Promise.resolve({ ok: false, erro: "Isto precisa de licença ativa e internet." });
}
var x = g(t);
if (!x.ok) return Promise.resolve({ ok: false, erro: x.erro });
return u.buscar(v + "/api/relato", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": w },
body: JSON.stringify(t)
}).then(function (y) { return y.json(); })
.then(function (y) {
if (y && y.ok) return { ok: true, id: y.id };
return { ok: false, erro: (y && y.erro) || "Não consegui enviar agora." };
})
.catch(function () { return { ok: false, erro: "Sem conexão com o servidor. Tente de novo daqui a pouco." }; });
}
function k(t) {
t = t || {};
var u = i(t), v = String(t.licenca || "");
if (!u || !v || typeof t.buscar !== "function") return Promise.resolve({ itens: [] });
return t.buscar(u + "/api/relato/meus?licenca=" + encodeURIComponent(v))
.then(function (w) { return w.json(); })
.then(function (w) { return { itens: (w && w.itens) || [] }; })
.catch(function () { return { itens: [], erro: true }; });
}
var l = [
{ estado: "triado", rotulo: "Em análise" },
{ estado: "para-corrigir", rotulo: "Vou corrigir" },
{ estado: "aguardando-decisao", rotulo: "Em avaliação" },
{ estado: "aprovado", rotulo: "Vou fazer" },
{ estado: "resolvido", rotulo: "Pronto" },
{ estado: "recusado", rotulo: "Não vou fazer" }
];
function m(t) { return t && (t.estado === "resolvido" || t.estado === "recusado"); }
function n(t) {
return (t || []).slice().sort(function (u, v) {
var w = m(u) ? 1 : 0, x = m(v) ? 1 : 0;
if (w !== x) return w - x;
if (w === 1) return (v.criadoEm || 0) - (u.criadoEm || 0);
return (u.criadoEm || 0) - (v.criadoEm || 0);
});
}
function o(t, u) {
if (!t || m(t)) return 0;
var v = (u || Date.now()) - (t.criadoEm || 0);
if (!(v > 0)) return 0;
return Math.floor(v / 86400000);
}
function p(t, u) {
var v = { total: 0, abertos: 0, problemas: 0, melhorias: 0, naoLidos: 0, maisAntigoDias: 0 };
(t || []).forEach(function (w) {
v.total++;
if (m(w)) return;
v.abertos++;
if (w.tipo === "melhoria") v.melhorias++; else v.problemas++;
if (w.estado === "novo") v.naoLidos++;
var x = o(w, u);
if (x > v.maisAntigoDias) v.maisAntigoDias = x;
});
return v;
}
function q(t, u) {
t = t || {}; u = u || {};
var v = i(t), w = String(t.licenca || "");
if (!v || !w || typeof t.buscar !== "function") {
return Promise.resolve({ ok: false, dono: false });
}
var x = "?licenca=" + encodeURIComponent(w);
if (u.estado) x += "&estado=" + encodeURIComponent(u.estado);
return t.buscar(v + "/api/relato/fila" + x)
.then(function (y) {
if (y && y.status === 401) return { ok: false, dono: false };
return y.json().then(function (z) {
if (z && z.erro) return { ok: false, dono: false, erro: String(z.erro) };
return { ok: true, dono: true, itens: n((z && z.itens) || []) };
});
})
.catch(function () { return { ok: false, dono: true, erro: "rede" }; });
}
function r(t, u) {
t = t || {}; u = u || {};
var v = i(t), w = String(t.licenca || "");
if (!v || !w || typeof t.buscar !== "function") {
return Promise.resolve({ ok: false, erro: "Isto precisa de licença ativa e internet." });
}
var x = (u.ids || []).map(function (z) { return String(z); }).filter(function (z) { return !!z; });
if (!x.length) return Promise.resolve({ ok: false, erro: "Escolha o relato." });
var y = { licenca: w, ids: x };
if (u.estado) y.estado = String(u.estado);
if (u.resposta != null && String(u.resposta) !== "") y.resposta = String(u.resposta).slice(0, 1000);
if (!y.estado && y.resposta == null) return Promise.resolve({ ok: false, erro: "Nada para mudar." });
return t.buscar(v + "/api/relato/estado", {
method: "POST",
headers: { "Content-Type": "application/json", "x-licenca": w },
body: JSON.stringify(y)
}).then(function (z) {
if (z && z.status === 401) return { ok: false, erro: "Esta conta não responde relatos." };
return z.json();
}).then(function (z) {
if (z && z.ok) return { ok: true, alterados: z.alterados || 0 };
if (z && z.ok === false) return z;
return { ok: false, erro: (z && z.erro) || "Não consegui gravar agora." };
}).catch(function () { return { ok: false, erro: "Sem conexão com o servidor. Tente de novo daqui a pouco." }; });
}
var s = {
TIPOS: c, ESTADOS: d, ACOES: l, estadoDe: e,
montar: f, validar: g, previa: h, enviar: j, meus: k,
fila: q, responder: r, ordenar: n, resumo: p,
esperaDias: o, fechado: m
};
a.Relatos = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
