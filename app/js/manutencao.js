/*RA:7dc75ff679233fcf4d013cdf51c8d594:cddf71c1f07d736c5c8421abf6f98cfc*/
(function (a) {
"use strict";
var b = [["meses", "meses"], ["dias", "dias"]];
var c = {
atrasada: { rotulo: "Atrasada", tom: "erro" }, proxima: { rotulo: "Próxima", tom: "alerta" },
emdia: { rotulo: "Em dia", tom: "ok" }, pendente: { rotulo: "Pendente", tom: "neutro" }
};
var d = { atrasada: 0, proxima: 1, pendente: 2, emdia: 3 };
var e = 30, f = { meses: 600, dias: 3650 };
function g() { return a.Ativos || (typeof require === "function" ? require("./ativos.js") : null); }
function h(E, F) { var G = E == null ? "" : String(E).trim(); return F ? G.slice(0, F) : G; }
function i(E) { var F = {}, G; for (G in E || {}) if (Object.prototype.hasOwnProperty.call(E, G)) F[G] = E[G]; return F; }
function j(E) { var F = h(E); return /^\d{1,6}$/.test(F) ? parseInt(F, 10) : NaN; }
function k(E) { return g().FONTES.some(function (F) { return F[0] && F[0] === E; }); }
function l(E) { return (Array.isArray(E) ? E : []).map(function (F) { return h(F, 80); }).filter(function (F, G, H) { return F && H.indexOf(F) === G; }); }
function m(E) {
var F = i(E), G = j(F.aCada);
["ativoId", "obraId"].forEach(function (H) { F[H] = h(F[H], 80); });
F.obraNome = h(F.obraNome, 160); F.titulo = h(F.titulo, 160);
F.hist = Array.isArray(F.hist) ? F.hist : [];
if (F.tipo === "feita") {
F.planoId = h(F.planoId, 80); F.data = g().dataOk(F.data) ? F.data : ""; F.prevista = g().dataOk(F.prevista) ? F.prevista : "";
F.quem = h(F.quem, 160); F.achado = h(F.achado, 1000); F.docIds = l(F.docIds);
F.situacao = F.situacao === "anulada" ? "anulada" : "valida"; F.motivo = F.situacao === "anulada" ? h(F.motivo, 300) : "";
return F;
}
F.tipo = "plano";
F.unidade = F.unidade === "dias" ? "dias" : "meses";
F.aCada = G >= 1 && G <= f[F.unidade] ? G : 0;
F.inicio = g().dataOk(F.inicio) ? F.inicio : "";
F.instrucao = h(F.instrucao, 1000); F.responsavel = h(F.responsavel, 160);
F.fonte = k(F.fonte) ? F.fonte : ""; F.ref = h(F.ref, 200);
F.situacao = F.situacao === "encerrado" ? "encerrado" : "ativo";
return F;
}
function n(E, F) { return "bmf_" + h(E, 60) + "_" + h(F).replace(/-/g, ""); }
function o(E) {
E = E || {};
var F = [], G = j(E.aCada), H = E.unidade === "dias" ? "dias" : "meses";
function I(J, K) { F.push({ campo: J, msg: K }); }
if (!h(E.titulo)) I("titulo", "Diga o que fazer. Ex.: limpar o filtro.");
if (!(G >= 1 && G <= f[H])) I("aCada", "Diga de quanto em quanto tempo, em número inteiro (até " + f[H] + " " + H + ").");
if (h(E.inicio) && !g().dataOk(h(E.inicio))) I("inicio", "Esta data não existe. Confira o dia e o mês.");
return { ok: !F.length, erros: F };
}
function p(E, F) {
E = E || {};
var G = [];
if (!g().dataOk(h(E.data))) G.push({ campo: "data", msg: "Informe o dia em que foi feito." });
else if (g().diasEntre(F, E.data) > 0) G.push({ campo: "data", msg: "Esta data ainda não chegou. Registre só o que já foi feito." });
if (!h(E.quem)) G.push({ campo: "quem", msg: "Diga quem fez." });
return { ok: !G.length, erros: G };
}
function q(E, F) {
var G = String(E).split("-"), H = new Date(Date.UTC(+G[0], +G[1] - 1, +G[2] + F));
return H.toISOString().slice(0, 10);
}
function r(E, F) { return F.unidade === "dias" ? q(E, F.aCada) : g().somarMeses(E, F.aCada); }
function s(E) {
var F = E.unidade === "dias" ? E.aCada : E.aCada * 30;
return Math.max(1, Math.min(e, Math.floor(F / 4)));
}
function t(E) { return !!E && E.tipo === "feita" && E.situacao !== "anulada" && g().dataOk(E.data); }
function u(E, F) {
var G = null;
(F || []).forEach(function (H) { if (t(H) && H.planoId === E.id && (!G || H.data > G.data)) G = H; });
return G;
}
function v(E, F, G) {
var H = m(E), I = g().dataOk(G) ? G : g().hojeLocal(), J = u(H, F), K = J ? J.data : H.inicio, L = [];
if (!H.aCada) L.push("de quanto em quanto tempo");
if (!K) L.push("a data de início");
if (!H.fonte) L.push("quem definiu o prazo");
if (L.length) return { estado: "pendente", data: "", dias: null, ultima: J, motivo: "Falta " + (L.length < 2 ? L[0] : L.slice(0, -1).join(", ") + " e " + L[L.length - 1]) + "." };
var M = r(K, H), N = g().diasEntre(I, M);
return { estado: N < 0 ? "atrasada" : N <= s(H) ? "proxima" : "emdia", data: M, dias: N, ultima: J, motivo: "" };
}
function w(E) { return E + (E === 1 ? " dia" : " dias"); }
function x(E) {
if (E.estado === "pendente") return E.motivo;
var F = g().dataBR(E.data);
return E.estado === "atrasada" ? "Era para " + F + " (" + w(-E.dias) + " de atraso)" : E.dias === 0 ? "É para hoje" : "Próxima em " + F + (E.estado === "proxima" ? " (" + (E.dias === 1 ? "amanhã" : "em " + w(E.dias)) + ")" : "");
}
function y(E) {
var F = +E.aCada || 0; if (!F) return "Sem intervalo";
return E.unidade === "dias" ? (F === 1 ? "Todo dia" : "A cada " + F + " dias") : F === 1 ? "Todo mês" : F === 12 ? "Uma vez por ano" : "A cada " + F + " meses";
}
function z(E, F, G) {
var H = {}, I = {}, J = [];
(F || []).forEach(function (K) { if (g().ehAtiva(K)) H[K.id] = K; });
(E || []).forEach(function (K) { if (t(K)) (I[K.planoId] = I[K.planoId] || []).push(K); });
(E || []).forEach(function (K) {
if (!K || K.tipo !== "plano" || K.situacao === "encerrado" || !Object.prototype.hasOwnProperty.call(H, K.ativoId)) return;
J.push({ plano: K, ficha: H[K.ativoId], x: v(K, I[K.id], G) });
});
return J.sort(function (K, L) {
return d[K.x.estado] - d[L.x.estado] || (K.x.data < L.x.data ? -1 : K.x.data > L.x.data ? 1 : 0) || String(K.ficha.nome).localeCompare(String(L.ficha.nome), "pt-BR", { numeric: true });
});
}
function A(E) { var F = { atrasada: 0, proxima: 0, emdia: 0, pendente: 0 }; (E || []).forEach(function (G) { F[G.x.estado]++; }); return F; }
function B(E) { var F = {}; (E || []).forEach(function (G) { if (!Object.prototype.hasOwnProperty.call(F, G.ficha.id)) F[G.ficha.id] = G; }); return F; }
function C(E, F) { var G = i(E); if (F && h(F.nome)) G.obraNome = h(F.nome, 160); G.obraId = ""; return G; }
var D = { UNIDADES: b, ESTADOS: c, normalizar: m, idFeita: n, validarPlano: o, validarFeita: p,
antecedencia: s, valida: t, ultima: u, proxima: v, texto: x, cada: y, agenda: z, contar: A, porFicha: B, soltarObra: C };
if (typeof module !== "undefined" && module.exports) module.exports = D;
a.Manutencao = D;
})(typeof window !== "undefined" ? window : this);
