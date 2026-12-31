/*RA:567184f09f5519016d8eba61d02e4b31:ef002cbe8d1d540ba75b4eaf234656cd*/
(function (a) {
"use strict";
var b = {
previsto: { rotulo: "Previsto", cor: "#64748b", aberto: true },
pendente: { rotulo: "Pendente", cor: "#d97706", aberto: true },
agendado: { rotulo: "Agendado", cor: "#2563eb", aberto: true },
pago: { rotulo: "Pago / Recebido", cor: "#16a34a", aberto: false },
falhou: { rotulo: "Falhou", cor: "#dc2626", aberto: true },
cancelado: { rotulo: "Cancelado", cor: "#94a3b8", aberto: false }
};
var c = {
previsto: ["pendente", "agendado", "pago", "cancelado"],
pendente: ["agendado", "pago", "cancelado"],
agendado: ["pago", "falhou", "pendente", "cancelado"],
falhou: ["agendado", "pendente", "pago", "cancelado"],
pago: [],
cancelado: ["pendente"]
};
function d(p) {
if (p == null || String(p).trim() === "") return "pago";
var q = String(p).trim().toLowerCase();
return b[q] ? q : "pendente";
}
function e(p) { return d(p && p.status) === "pago"; }
function f(p) {
var q = b[d(p && p.status)];
return !!(q && q.aberto);
}
function g(p, q) {
if (!f(p)) return false;
var r = String((p && (p.vencimento || p.data)) || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(r)) return false;
return r < String(q || "");
}
function h(p, q) {
if (!f(p)) return false;
var r = String((p && (p.vencimento || p.data)) || "");
if (!/^\d{4}-\d{2}-\d{2}$/.test(r)) return false;
return r <= String(q || "");
}
function i(p, q) {
var r = d(p), s = d(q);
if (r === s) return true;
return (c[r] || []).indexOf(s) > -1;
}
function j(p, q) {
if (!p || !p.id) return true;
return i(p.status, q);
}
function k(p) { return (b[d(p)] || {}).rotulo || "—"; }
function l(p) { return (b[d(p)] || {}).cor || "#64748b"; }
function m() {
return ["previsto", "pendente", "agendado", "pago", "falhou", "cancelado"]
.map(function (p) { return [p, b[p].rotulo]; });
}
function n(p) {
var q = Number(p);
return isFinite(q) ? -Math.round(q) : 0;
}
var o = {
ESTADOS: b, TRANSICOES: c,
norm: d, realizado: e, emAberto: f,
vencido: g, venceAte: h, podeIr: i, podeSalvar: j,
rotulo: k, cor: l, opcoes: m,
valorDoEstorno: n
};
a.FinStatus = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
