/*RA:e89383bdeab3982037dde12759b3bdaa:c022e139d4a89ef7f9746253f206e119*/
(function (a) {
"use strict";
var b = a.MorCatalogo || (typeof require === "function" ? require("./catalogo.js") : null);
var c = a.MorPorque || (typeof require === "function" ? require("./porque.js") : null);
var d = function () { return a.OrcGuia || (typeof require === "function" ? (function () { try { return require("../orcguia.js"); } catch (j) { return null; } })() : null); };
function e(j) { return Object.prototype.toString.call(j) === "[object Array]" ? j : []; }
function f(j) { j = Number(j); return isFinite(j) ? j : 0; }
var g = ["Tipo de obra", "Parâmetros / Documento", "Etapas & prévias", "Conferência", "BDI e condições", "Proposta"];
function h(j, k) {
var l = d().passos(j, k || {});
var m = l[0], n = l[1], o = l[2], p = l[3];
var q = (j && j.mor) || {}, r = (k && k.totais) || {}, s = f(r.qtdItens);
var t = q.tipologia ? b.tipologia(q.tipologia) : null;
var u = t ? { estado: "ok", resumo: t.rotulo + " — " + t.etapas.length + " etapas padrão.", pendencias: [] }
: { estado: "falta", resumo: "Escolha o tipo de obra: as etapas padrão e os Serviços Preliminares já nascem.", pendencias: [{ texto: "Falta o tipo de obra.", alvo: "tipo" }] };
var v = f(q.params && q.params.area), w = q.documento || null, x = [];
if (!(v > 0)) x.push({ texto: "Falta a área da obra (sem ela não há quantidade por regra).", alvo: "parametros" });
var y = { estado: x.length ? "falta" : "ok", pendencias: x };
if (w && e(w.naoEntendidas).length) { y.pendencias.push({ texto: e(w.naoEntendidas).length + " frase(s) do documento não foram entendidas — ensine ou ignore.", alvo: "parametros" }); if (y.estado === "ok") y.estado = "aviso"; }
y.resumo = v > 0 ? ("Área " + String(v).replace(".", ",") + " m²" + (w ? " · lido de documento (" + (w.origem || "texto") + ")" : "") + (y.pendencias.length && v > 0 ? " · " + y.pendencias[0].texto : "")) : x[0].texto;
var z = t ? t.etapas.length : 0, A = 0;
e(j && j.etapas).forEach(function (J) { if (e(J.itens).length && b.etapaPorNome(J.nome)) A++; });
var B = [];
if (m.estado === "falta") m.pendencias.forEach(function (J) { B.push(J); });
if (s < 1) B.push({ texto: "Nenhuma etapa tem item ainda: abra «Itens guiados» em cada etapa.", alvo: "etapas" });
var C = { estado: B.length ? "falta" : "ok", pendencias: B, resumo: B.length ? B[0].texto : (A + " de " + z + " etapas com itens · " + s + " item(ns).") };
if (!B.length && n.estado === "falta") { C.estado = "falta"; C.pendencias = n.pendencias; C.resumo = n.resumo; }
var D = c.contar(j), E = e(k && k.semPreco).length, F = [];
if (E) F.push({ texto: E + (E === 1 ? " item sem preço." : " itens sem preço."), alvo: "preco" });
if (D) F.push({ texto: D + (D === 1 ? " linha do motor ainda espera o seu OK." : " linhas do motor ainda esperam o seu OK."), alvo: "conferencia" });
var G = { estado: E ? "falta" : (D ? "aviso" : "ok"), pendencias: F, resumo: F.length ? F.map(function (J) { return J.texto.replace(/\.$/, ""); }).join("; ") + "." : (s ? "Tudo conferido." : "Nada a conferir ainda.") };
if (!s) { G.estado = "falta"; G.resumo = "Nada a conferir ainda: gere os itens primeiro."; G.pendencias = []; }
var H = [u, y, C, G, o, p], I = -1;
H.forEach(function (J, K) { if (I < 0 && J.estado === "falta") I = K; });
if (I < 0) I = H.length - 1;
return H.map(function (J, K) {
var L = ["tipo", "parametros", "etapas", "conferencia", "bdi", "proposta"];
return { id: L[K], rotulo: g[K], num: K + 1, estado: J.estado, resumo: J.resumo, pendencias: J.pendencias, atual: K === I };
});
}
var i = { ROTULOS: g, passos: h };
if (typeof module !== "undefined" && module.exports) module.exports = i;
a.MorRoteiro = i;
})(typeof window !== "undefined" ? window : globalThis);
