/*RA:7c36853cdfab266010918d2e69cdedbb:702d9f8f9e424f501548eb88afd322f6*/
(function (a) {
"use strict";
function b(D, E) { if (a[D]) return a[D]; if (typeof require === "function") { try { return require(E); } catch (F) {} } return null; }
function c() { return b("AcoLigConfig", "./acoligconfig.js"); }
function d() { return b("AcoLigTipos", "./acoligtipos.js"); }
function e() { return b("AcoLigSugere", "./acoligsugere.js"); }
function f() { return b("AcoLigCalc2", "./acoligcalc2.js"); }
function g() { return b("AcoLigLote", "./acoliglote.js"); }
function h(D, E) { if (D == null || D === "") return E; var F = Number(D); return isFinite(F) ? F : E; }
function i(D) { return Array.isArray(D) ? D : []; }
function j(D) { return D == null ? D : JSON.parse(JSON.stringify(D)); }
function k(D, E) { return String(D == null ? "" : D).slice(0, E || 80); }
function l(D) {
var E = c(); if (!E) return null;
var F = E.normalizar(D), G = j(F);
G.parafuso = { classe: F.parafuso.classe, diametros: F.parafuso.diametros.join(",") };
return G;
}
function m(D) {
if (!D || typeof D !== "object") return null;
var E = j(D); if (E.parafuso && typeof E.parafuso.diametros === "string") E.parafuso.diametros = E.parafuso.diametros ? E.parafuso.diametros.split(",") : [];
return E;
}
var n = ["pf", "t", "linhas", "a", "cat", "ts"];
function o(D) {
if (!D || typeof D !== "object" || Array.isArray(D)) return false;
return Object.keys(D).every(function (E) { var F = D[E]; return n.indexOf(E) >= 0 && (typeof F === "string" ? F.length <= 40 : typeof F === "number" && isFinite(F) && F > 0); });
}
function p(D) {
var E = d();
if (!D || typeof D !== "object" || !D.id || !D.nome || !D.tipologia) return false;
if (E && !E.obter(D.tipologia)) return false;
if (!o(D.arranjo || {})) return false;
return !("resultado" in D || "passa" in D || "ok" in D || "esforcos" in D || "razao" in D);
}
function q(D) {
if (!D) return undefined;
if (D.op === "metalLigConfig") {
if (D.config === null) return true;
var E = c(); if (!E || !D.config || typeof D.config !== "object") return false;
if (D.config.parafuso && typeof D.config.parafuso.diametros !== "string") return false;
return E.validar(m(D.config)).ok;
}
if (D.op === "metalLigBiblio") {
if (D.acao === "apagar") return typeof D.id === "string" && D.id.length > 0;
if (D.acao === "salvar") return p(D.item);
return false;
}
return undefined;
}
function r(D, E) {
if (!D || (D.op !== "metalLigConfig" && D.op !== "metalLigBiblio")) return false;
if (q(D) !== true) return false;
var F = E.ext || (E.ext = {});
if (D.op === "metalLigConfig") { F.ligConfig = D.config === null ? null : j(D.config); F.ligConfigVisto = true; return true; }
var G = F.ligBib || (F.ligBib = { por: {}, ordem: [] });
if (D.acao === "salvar") { if (!G.por[D.item.id]) G.ordem.push(D.item.id); G.por[D.item.id] = j(D.item); }
else if (G.por[D.id]) { delete G.por[D.id]; G.ordem.splice(G.ordem.indexOf(D.id), 1); }
return true;
}
function s(D, E) {
var F = D && D.ext; if (!F) return;
if (F.ligConfigVisto) E.ligConfig = F.ligConfig ? m(F.ligConfig) : null;
if (F.ligBib) E.ligBiblioteca = F.ligBib.ordem.map(function (G) { return j(F.ligBib.por[G]); });
}
function t(D) {
if (!D || typeof D.estender !== "function") return false;
D.estender({ nome: "metal-lig-obra", aplicar: r, valida: q, fim: s });
return true;
}
function u(D) {
if (D === null) return { op: "metalLigConfig", config: null };
var E = c(), F = E ? E.validar(D) : { ok: false, erros: ["motor da configuração não carregou"] };
if (!F.ok) return { erro: F.erros.join(" ") };
return { op: "metalLigConfig", config: l(F.config) };
}
function v(D, E) {
if (!E || typeof E !== "object") return null;
if (D && D.ligConfig !== undefined) return null;
var F = u(E); return F && !F.erro ? F : null;
}
var w = 0;
function x() { w++; return "lb-" + Date.now().toString(36) + "-" + w; }
function y(D, E, F) {
if (!D || !D.tipologia) return { erro: "sem ligação para salvar" };
var G = g(), H = D.resultado && D.resultado.dimensoes, I = D.entrada || {};
var J = G && G.forcarDe ? G.forcarDe(H) : {};
var K = { id: F || x(), nome: k(E || D.nome || D.tipologia, 60), tipologia: D.tipologia, relacao: k(D.relacao || (I.face === "nenhuma" ? "" : ""), 30),
face: k(I.face || "", 10), arranjo: J,
perfis: k([I.viga && I.viga.nome, I.apoio && I.apoio.nome].filter(Boolean).join(" × "), 80) };
if (!p(K)) return { erro: "a ligação não pôde ser guardada (tipologia ou arranjo inválido)" };
return { ok: true, item: K };
}
function z(D) { return p(D) ? { op: "metalLigBiblio", acao: "salvar", item: j(D) } : { erro: "item inválido" }; }
function A(D) { return { op: "metalLigBiblio", acao: "apagar", id: String(D) }; }
function B(D, E, F) {
var G = e(), H = f(), I = g();
if (!p(D)) return { ok: false, motivo: "item da biblioteca inválido" };
if (!G || !H) return { ok: false, motivo: "motor de ligações não carregou" };
if (!E || !E.ok) return { ok: false, motivo: (E && E.motivo) || "sem encontro de peças" };
var J = G.sugerir(E, F || {});
var K = i(J.todasOpcoes).filter(function (R) { return R.tipologia === D.tipologia; })[0];
if (!K) {
var L = i(J.fora).filter(function (R) { return R.tipologia === D.tipologia; })[0];
return { ok: false, motivo: "a ligação \"" + D.nome + "\" (" + D.tipologia + ") não serve neste nó" + (L ? ": " + L.motivo : " (" + (J.relacao || E.relacao) + ")") };
}
var M = j(K.entrada); M.forcar = j(D.arranjo || {});
var N = H.verificar(D.tipologia, M), O = j(K);
O.entrada = M; O.resultado = N; O.passa = !!(N && N.ok) && !K.bloqueio; O.reforcos = i(N && N.reforcos);
O.origemBiblioteca = { id: D.id, nome: D.nome };
O.avisos = i(K.avisos).filter(function (R) { return !/aproveitamento/.test(R); });
var P = I && I.forcarDe ? I.forcarDe(N && N.dimensoes) : {};
var Q = Object.keys(D.arranjo || {}).filter(function (R) { return JSON.stringify(D.arranjo[R]) !== JSON.stringify(P[R]); });
if (Q.length) O.avisos.unshift("O arranjo salvo não se manteve neste nó (" + Q.map(function (R) { return R + ": " + D.arranjo[R] + " → " + (P[R] == null ? "—" : P[R]); }).join("; ") + "): o motor refez o que esta tipologia não aceita fixo.");
if (K.bloqueio) O.avisos.unshift("Bloqueada neste nó: " + K.bloqueio + ".");
if (N && N.ok === false) O.avisos.unshift("NÃO PASSA neste nó com o arranjo da biblioteca (" + (N.governante || N.motivo || "") + ").");
O.aplicar = G.aplicacao ? G.aplicacao(O, E) : K.aplicar;
return { ok: true, opcao: O, passa: O.passa, mudou: Q };
}
var C = { valida: q, aplicar: r, fim: s, registrar: t, opConfig: u, migracao: v, configParaOp: l, configDaOp: m,
itemDe: y, itemOk: p, opSalvar: z, opApagar: A, reaplicar: B };
t(b("BimEdit", "./bimedit.js"));
a.AcoLigObra = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
