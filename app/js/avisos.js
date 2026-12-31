/*RA:e0fc8f7cdf66287042ec1042dda5e034:9860c946cae05433999a2d1af1b88976*/
(function (a) {
"use strict";
var b = 86400000;
var c = { "pendente": 1, "aguardando-aprovacao": 1, "pendente-aprovacao": 1, "enviada": 1 };
function d(n) {
if (typeof n !== "string") return null;
var o = n.match(/^(\d{4})-(\d{2})-(\d{2})/);
if (!o) return null;
var p = +o[2], q = +o[3];
if (p < 1 || p > 12 || q < 1 || q > 31) return null;
return n.slice(0, 10);
}
function e(n) {
return Date.UTC(+n.slice(0, 4), +n.slice(5, 7) - 1, +n.slice(8, 10));
}
function f(n, o) {
return Math.round((e(o) - e(n)) / b);
}
function g(n, o) {
var p = new Date(e(n) + o * b);
function q(r) { return (r < 10 ? "0" : "") + r; }
return p.getUTCFullYear() + "-" + q(p.getUTCMonth() + 1) + "-" + q(p.getUTCDate());
}
function h(n) { return n.slice(8, 10) + "/" + n.slice(5, 7) + "/" + n.slice(0, 4); }
function i(n) { return n + " dia" + (n === 1 ? "" : "s"); }
function j(n) {
var o = {};
(n || []).forEach(function (p) { if (p && p.id != null) o[p.id] = String(p.nome || ""); });
return o;
}
function k(n, o) { return (o != null && n[o]) || ""; }
function l(n) {
return function (o, p) { return o[n] < p[n] ? -1 : (o[n] > p[n] ? 1 : 0); };
}
var m = {
STATUS_APROVAR: c,
diasEntre: function (n, o) {
var p = d(n), q = d(o);
return (p && q) ? f(p, q) : null;
},
somarDias: function (n, o) {
var p = d(n);
return p ? g(p, Math.round(+o) || 0) : null;
},
calcular: function (n, o) {
var p = d(o);
if (!p) return { total: 0, grupos: [] };
n = n || {};
var q = j(n.obras);
var r = g(p, 7);
var s = g(p, 30);
var t = [];
(n.medicoes || []).forEach(function (N) {
if (!N || N.id == null) return;
var O = String(N.status == null ? "" : N.status).toLowerCase();
if (!c[O]) return;
var P = k(q, N.obraId);
t.push({
id: N.id,
titulo: "Medição Nº " + (N.numero != null ? N.numero : N.id) + " aguardando aprovação",
detalhe: P ? "Obra " + P : "Obra não identificada",
view: "medicoes", prioridade: 1
});
});
var u = [], v = [];
var w = String((n.eu == null ? "" : n.eu)).trim().toLowerCase();
(n.rdos || []).forEach(function (N) {
if (!N || N.id == null) return;
var O = String(N.estado == null ? "" : N.estado);
var P = k(q, N.obraId);
var Q = d(N.data);
var R = (P ? "Obra " + P : "Obra não identificada") + (Q ? " — " + h(Q) : "");
if (O === "em_revisao" && w && String(N.autorId || "").trim().toLowerCase() === w) {
u.push({
id: N.id, _d: Q || "",
titulo: "Diário " + (N.numero || N.id) + " devolvido para revisão",
detalhe: (N.revisaoMotivo ? "“" + String(N.revisaoMotivo).slice(0, 120) + "”" : "sem motivo registrado")
+ " · " + R,
view: "rdo", prioridade: 1
});
}
if (O === "em_aprovacao" && n.souAprovador &&
!(w && String(N.autorId || "").trim().toLowerCase() === w)) {
v.push({
id: N.id, _d: Q || "",
titulo: "Diário " + (N.numero || N.id) + " aguardando sua aprovação",
detalhe: R + (N.autor ? " · elaborado por " + N.autor : ""),
view: "rdo", prioridade: 1
});
}
});
u.sort(l("_d")); u.forEach(function (N) { delete N._d; });
v.sort(l("_d")); v.forEach(function (N) { delete N._d; });
var x = [];
(n.tarefas || []).forEach(function (N) {
if (!N || N.id == null || N.concluida) return;
var O = d(N.prazo);
if (!O || !(O < p)) return;
var P = k(q, N.obraId);
x.push({
id: N.id, _prazo: O,
titulo: String(N.titulo || ("Tarefa " + N.id)),
detalhe: "venceu há " + i(f(O, p)) + (P ? " — Obra " + P : ""),
view: "tarefas", prioridade: 1
});
});
x.sort(l("_prazo"));
x.forEach(function (N) { delete N._prazo; });
var y = [];
(n.restricoes || []).forEach(function (N) {
if (!N || N.id == null) return;
if (String(N.status == null ? "" : N.status).toLowerCase() === "resolvida") return;
var O = d(N.prazo);
var P = !O || O < r;
var Q;
if (!O) Q = "crítica — sem prazo definido";
else if (O < p) Q = "crítica — prazo vencido em " + h(O);
else if (P) Q = "crítica — prazo " + h(O);
else Q = "prazo " + h(O);
var R = k(q, N.obraId);
y.push({
id: N.id, _ordem: (P ? "0" : "1") + (O || ""), critica: P,
titulo: String(N.desc || ("Restrição " + N.id)),
detalhe: Q + (R ? " — Obra " + R : ""),
view: "lastplanner", prioridade: 2
});
});
y.sort(l("_ordem"));
y.forEach(function (N) { delete N._ordem; });
var z = [];
(n.contratos || []).forEach(function (N) {
if (!N || N.id == null) return;
var O = String(N.status == null ? "" : N.status).toLowerCase();
if (O && O !== "ativo") return;
var P = d(N.fim);
if (!P || P > s) return;
var Q;
if (P < p) Q = "vencido há " + i(f(P, p));
else if (P === p) Q = "vence hoje";
else Q = "vence em " + i(f(p, P));
z.push({
id: N.id, _fim: P,
titulo: String(N.titulo || ("Contrato " + N.id)),
detalhe: Q, view: "contratos", prioridade: 3
});
});
z.sort(l("_fim"));
z.forEach(function (N) { delete N._fim; });
var A = [], B = [], C = [];
var D = (typeof ComprasLinha !== "undefined") ? ComprasLinha : null;
if (D) (n.compras || []).forEach(function (N) {
if (!N || N.id == null) return;
var O = D.situacao(N, p);
var P = k(q, N.obraId);
var Q = N.fornecedorNome ? String(N.fornecedorNome) : "fornecedor";
var R = "Pedido " + (N.numero || N.id) + " — " + Q;
if (O.atrasado) A.push({ id: N.id, _d: O.diasAtraso, titulo: R + " atrasado " + i(O.diasAtraso),
detalhe: (P ? "Obra " + P + " · " : "") + "previsto " + O.dataVigente.slice(8, 10) + "/" + O.dataVigente.slice(5, 7), view: "compras", prioridade: 1 });
else if (O.status === "enviado" && O.parado) B.push({ id: N.id, _d: O.diasParado, titulo: R + " sem confirmação",
detalhe: (P ? "Obra " + P + " · " : "") + O.motivoParado, view: "compras", prioridade: 2 });
else if (O.parado) C.push({ id: N.id, _d: O.diasParado, titulo: R + " parado",
detalhe: (P ? "Obra " + P + " · " : "") + O.motivoParado, view: "compras", prioridade: 3 });
});
[A, B, C].forEach(function (N) {
N.sort(function (O, P) { return P._d - O._d; });
N.forEach(function (O) { delete O._d; });
});
var E = [], F = [];
(n.crono || []).forEach(function (N) {
if (!N || !N.itens || !N.itens.length) return;
var O = [];
N.itens.forEach(function (Q) {
if (!Q || Q.id == null) return;
O.push({ id: Q.id, titulo: String(Q.titulo || ""), detalhe: String(Q.detalhe || ""), acao: Q.acao || null, chave: Q.chave || Q.id,
chaves: Q.chaves || null, nivel: Q.nivel, niveis: Q.niveis || null, n: Q.n || 1, prioridade: N.prioridade === 1 ? 1 : 2, crono: true });
});
if (!O.length) return;
var P = { tipo: String(N.tipo || "crono"), rotulo: String(N.rotulo || "Cronograma"), prioridade: N.prioridade === 1 ? 1 : 2, itens: O, crono: true };
(P.prioridade === 1 ? E : F).push(P);
});
var G = [];
(n.catalogos || []).forEach(function (N) {
if (!N || N.id == null || !N.whatsapp) return;
G.push({ id: N.id, titulo: "Catálogo de " + String(N.nome || "fornecedor") + ": pedir atualização",
detalhe: (+N.passados || 0) + " dias sem catálogo novo" + (N.email ? " · o e-mail sai sozinho" : "") + " · WhatsApp: 1 clique",
view: "fornecedores", prioridade: 3, catalogo: true });
});
var H = [];
(n.garantias || []).forEach(function (N) {
if (!N || N.id == null || N.estado !== "vencendo" || !d(N.ate)) return;
H.push({ id: N.id, _ate: N.ate, titulo: String(N.nome || "Equipamento"),
detalhe: (N.obraNome ? "Obra " + N.obraNome + " · " : "") + (N.dias > 0 ? "garantia vence em " + i(N.dias) : "garantia vence hoje"), view: "obras", prioridade: 3 });
});
H.sort(l("_ate"));
H.forEach(function (N) { delete N._ate; });
var I = [], J = [];
(n.manutencoes || []).forEach(function (N) {
if (!N || N.id == null || typeof N.dias !== "number") return;
var O = N.estado === "atrasada"; if (!O && N.estado !== "proxima") return;
(O ? I : J).push({ id: N.id, titulo: String(N.titulo || "Manutenção") + " · " + String(N.nome || "Equipamento"),
detalhe: (N.obraNome ? "Obra " + N.obraNome + " · " : "") + (O ? i(-N.dias) + " de atraso" : N.dias > 0 ? "em " + i(N.dias) : "é para hoje"), view: "obras", prioridade: O ? 2 : 3 });
});
var K = [];
(n.etiquetas || []).forEach(function (N) {
if (!N || N.id == null || typeof N.dias !== "number") return;
K.push({ id: N.id, titulo: "Etiquetas da obra " + String(N.obraNome || ""), detalhe: (N.dias > 0 ? "param de abrir em " + i(N.dias) : "pararam de abrir") + ": o servidor não está renovando. Confira a licença ou fale com a RA Engenharia", view: "obras", prioridade: 2 });
});
var L = [];
if (A.length) L.push({ tipo: "compra-atrasada", rotulo: "Compras atrasadas", prioridade: 1, itens: A });
if (u.length) L.push({ tipo: "rdo-revisao", rotulo: "Diários devolvidos para você", prioridade: 1, itens: u });
if (v.length) L.push({ tipo: "rdo-aprovar", rotulo: "Diários a aprovar", prioridade: 1, itens: v });
if (t.length) L.push({ tipo: "medicao-aprovar", rotulo: "Medições a aprovar", prioridade: 1, itens: t });
if (x.length) L.push({ tipo: "tarefa-atrasada", rotulo: "Tarefas atrasadas", prioridade: 1, itens: x });
E.forEach(function (N) { L.push(N); });
if (y.length) L.push({ tipo: "restricao-aberta", rotulo: "Restrições abertas", prioridade: 2, itens: y });
if (B.length) L.push({ tipo: "compra-sem-confirmacao", rotulo: "Pedidos sem confirmação do fornecedor", prioridade: 2, itens: B });
F.forEach(function (N) { L.push(N); });
if (I.length) L.push({ tipo: "manutencao-atrasada", rotulo: "Manutenções atrasadas", prioridade: 2, itens: I, acao: { valor: "man-abrir", id: "atrasada" } });
if (K.length) L.push({ tipo: "etiqueta-parando", rotulo: "Etiquetas de equipamento", prioridade: 2, itens: K, acao: { valor: "atv-abrir", id: "" } });
if (C.length) L.push({ tipo: "compra-parada", rotulo: "Pedidos parados", prioridade: 3, itens: C });
if (z.length) L.push({ tipo: "contrato-vencendo", rotulo: "Contratos vencendo", prioridade: 3, itens: z });
if (H.length) L.push({ tipo: "garantia-vencendo", rotulo: "Garantias vencendo", prioridade: 3, itens: H, acao: { valor: "atv-vencendo", id: "" } });
if (J.length) L.push({ tipo: "manutencao-proxima", rotulo: "Próximas manutenções", prioridade: 3, itens: J, acao: { valor: "man-abrir", id: "proxima" } });
if (G.length) L.push({ tipo: "catalogo-atualizar", rotulo: "Catálogos de fornecedor", prioridade: 3, itens: G });
var M = 0;
L.forEach(function (N) { M += N.itens.length; });
return { total: M, grupos: L };
}
};
a.Avisos = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
