/*RA:a821fec82d9d0e6931a691c694f076ca:8d278d607f0a4b228aea7cf2164c2f93*/
(function (a) {
"use strict";
function b(u) { return typeof u === "number" && isFinite(u); }
function c(u) { return Array.isArray(u) ? u : []; }
function d(u) { return u == null ? "" : String(u); }
function e(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function f(u, v) { return b(u) ? (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ",") : "—"; }
var g = "DNIT IPR-723 (Manual de Estudos de Tráfego, 2006)";
var h = "DNIT IPR-719 (Manual de Pavimentação, 2006)";
var i = { ESRS: "Eixo simples, rodagem simples", ESRD: "Eixo simples, rodagem dupla", ETD: "Eixo tandem duplo", ETT: "Eixo tandem triplo" };
var j = {
ESRS: { lim: 8, k1: 2.0782e-4, e1: 4.0175, k2: 1.8320e-6, e2: 6.2542 },
ESRD: { lim: 8, k1: 2.0782e-4, e1: 4.0175, k2: 1.8320e-6, e2: 6.2542 },
ETD: { lim: 11, k1: 1.5920e-4, e1: 3.472, k2: 1.5280e-6, e2: 5.484 },
ETT: { lim: 18, k1: 8.0359e-5, e1: 3.3549, k2: 1.3229e-7, e2: 5.5789 }
};
var k = { ESRS: { a: 7.77, e: 4.32 }, ESRD: { a: 8.17, e: 4.32 }, ETD: { a: 15.08, e: 4.14 }, ETT: { a: 22.95, e: 4.22 } };
var l = [
{ faixas: "2 (pista simples)", c: "50", fonte: g + ", Tabela 43, p. 246" },
{ faixas: "4 (pista dupla)", c: "35 a 48", fonte: g + ", Tabela 43, p. 246" },
{ faixas: "6 ou mais (pista dupla)", c: "25 a 48", fonte: g + ", Tabela 43, p. 246" }
];
var m = 60;
function n(u, v, w) {
v = Number(v); if (!b(v) || v < 0) return null;
if (w === "aashto") { var x = k[u]; return x ? Math.pow(v / x.a, x.e) : null; }
var y = j[u]; if (!y) return null;
return v < y.lim ? y.k1 * Math.pow(v, y.e1) : y.k2 * Math.pow(v, y.e2);
}
function o(u, v) {
var w = 0, x, y, z;
for (x = 0; x < c(u).length; x++) { y = u[x]; z = y ? n(y.tipo, y.carga, v) : null; if (z == null) return null; w += z; }
return c(u).length ? w : null;
}
function p(u) {
var v = 0, w = 0;
c(u).forEach(function (x) { if (b(x.vmd) && b(x.fv) && x.vmd > 0) { v += x.vmd; w += x.vmd * x.fv; } });
return v > 0 ? w / v : null;
}
function q(u, v, w, x) {
if (!(u >= 0) || !(w > 0)) return null;
var y = v / 100;
if (x === "geometrica") return Math.abs(y) < 1e-12 ? 365 * u * w : 365 * u * ((Math.pow(1 + y, w) - 1) / y);
return 365 * w * (u * (2 + (w - 1) * y) / 2);
}
function r(u, v) {
var w = c(u.periodos).filter(function (y) { return y && b(Number(y.ate)) && b(e(y.taxa, NaN)); }).sort(function (y, z) { return y.ate - z.ate; }), x;
for (x = 0; x < w.length; x++) if (v <= Number(w[x].ate)) return e(w[x].taxa, 0);
return w.length ? e(w[w.length - 1].taxa, 0) : e(u.taxa, NaN);
}
function s(u) {
u = u || {}; var v = { ok: false, N: null, modo: u.modo === "direto" ? "direto" : "vmd", avisos: [], pendencias: [], fontes: [], anos: [], classes: [] };
var w = e(u.FR, 1);
if (!(w > 0)) { v.motivo = "Fator climático regional FR inválido."; return v; }
v.FR = w;
if (w === 1) v.fontes.push(h + ", p. 146 (PDF 149): FR = 1,0 face às pesquisas do IPR/DNER");
else v.avisos.push("FR = " + f(w, 2) + " (o manual adota 1,0; qualquer outro valor é decisão do projetista — informar a fonte).");
if (v.modo === "direto") {
var x = e(u.Ndireto, NaN);
if (!b(x) || !(x > 0)) { v.motivo = "Informe N (maior que zero)."; return v; }
v.N = x * w; v.ok = true;
if (!d(u.fonteN).trim()) v.pendencias.push("N informado direto sem fonte: dizer de onde veio (contagem, estudo de tráfego, projeto).");
v.fontes.push("N informado pelo projetista" + (d(u.fonteN).trim() ? ": " + d(u.fonteN).trim() : ""));
return v;
}
var y = Math.round(e(u.periodo, NaN)), z = u.metodoFC === "aashto" ? "aashto" : "usace", A = u.crescimento === "aritmetica" || u.crescimento === "geometrica" ? u.crescimento : "anual";
if (!b(y) || y < 1 || y > m) { v.motivo = "Período de projeto em anos (1 a " + m + ") é obrigatório."; return v; }
var B = c(u.classes);
if (!B.length) { v.motivo = "Informe ao menos uma classe de veículo com VMD."; return v; }
v.periodo = y; v.metodoFC = z; v.crescimento = A;
v.fontes.push(g + ", Tabela " + (z === "usace" ? "42, p. 244 (USACE)" : "41, p. 244 (AASHTO)") + ": fator de equivalência de carga");
var C = [], D;
for (D = 0; D < B.length; D++) {
var E = B[D] || {}, F = d(E.nome).trim() || ("Classe " + (D + 1)), G = e(E.vmd, NaN), H = null, I = "";
if (!b(G) || G < 0) { v.pendencias.push(F + ": VMD não informado."); continue; }
if (E.fv != null && E.fv !== "" && b(e(E.fv, NaN))) { H = e(E.fv, NaN); I = "FV informado"; }
else if (c(E.eixos).length) { H = o(E.eixos, z); I = "FV pelos eixos (Σ FC)"; if (H == null) { v.pendencias.push(F + ": eixo com tipo ou carga inválidos."); continue; } }
else { v.pendencias.push(F + ": informe o fator de veículo (FV) ou as cargas por eixo."); continue; }
if (!(H >= 0)) { v.pendencias.push(F + ": FV inválido."); continue; }
C.push({ nome: F, vmd: G, fv: H, origem: I, taxa: E.taxa != null && E.taxa !== "" ? e(E.taxa, null) : null, periodos: c(E.periodos) });
}
v.classes = C;
if (v.pendencias.length || !C.length) { v.motivo = "Dados de tráfego incompletos: " + (v.pendencias[0] || "sem classe válida"); return v; }
var J = p(C); v.FVmedio = J;
if (A === "anual") {
var K = e(u.c, NaN);
if (!b(K) || !(K > 0) || K > 100) { v.motivo = "Informe o percentual c de veículos na faixa de projeto (sugestão: Tabela 43 do IPR-723, p. 246)."; v.pendencias.push("c (% de veículos comerciais na faixa de projeto) não informado."); return v; }
v.c = K; v.fontes.push(g + ", 9.5, p. 245-246 (PDF 249-250): Na = 365 · Σ(VMD · FV) · c ; N = Σ Na");
var L = c(u.periodos).length > 0 || b(e(u.taxa, NaN)), M = C.filter(function (W) { return !L && W.taxa == null && !W.periodos.length; }).map(function (W) { return W.nome; });
if (M.length) { v.pendencias.push("Taxa de crescimento do tráfego não informada" + (C.length > 1 ? " (classe: " + M.join(", ") + ")" : "") + ": campo vazio não vale como 0 % (digite 0 se o tráfego não cresce)."); v.motivo = "Informe a taxa de crescimento do tráfego (% ao ano); campo vazio não é 0 %."; return v; }
var N = Math.round(e(u.anoInicial, 1)), O = C.map(function (W) { return W.vmd; }), P, Q = 0;
for (P = 1; P <= y; P++) {
var R = 0; C.forEach(function (W, X) { R += O[X] * W.fv; });
var S = 365 * R * (K / 100); Q += S;
v.anos.push({ ano: N + P - 1, vmd: O.slice(), Na: S, Nacum: Q });
C.forEach(function (W, X) {
var Y = W.periodos.length ? r(W, P) : (W.taxa != null ? W.taxa : r(u, P));
O[X] = O[X] * (1 + Y / 100);
});
}
v.N = Q * w;
v.fontes.push("Crescimento geométrico ano a ano, por período de taxa, como no exemplo do " + g + ", p. 248-249 (Tabela 46)");
} else {
var T = e(u.taxa, NaN); if (!b(T)) { v.pendencias.push("Taxa de crescimento do tráfego não informada: campo vazio não vale como 0 % (digite 0 se o tráfego não cresce)."); v.motivo = "Informe a taxa de crescimento do tráfego (% ao ano); campo vazio não é 0 %."; return v; }
var U = 0; C.forEach(function (W) { U += W.vmd; });
var V = q(U, T, y, A);
v.Vt = V; v.c = null;
v.N = V * J * w;
v.fontes.push(h + ", p. 143-144 (PDF 146-147): " + (A === "aritmetica" ? "Vm = V1·[2 + (P − 1)·t/100]/2 ; Vt = 365·P·Vm" : "Vt = 365·V1·[((1 + t/100)^P − 1)/(t/100)]") + " ; N = Vt · FV");
v.avisos.push("Modo do IPR-719: o VMD deve ser o de UM SENTIDO (não há percentual c); o FV é a média ponderada pelo VMD das classes.");
}
if (v.N > 0) v.ok = true; else { v.motivo = "N resultou zero: confira VMD e FV."; }
if (v.pendencias.length) v.avisos = v.avisos.concat(v.pendencias);
return v;
}
var t = { VERSAO: 1, EIXOS: i, USACE: j, AASHTO: k, TABELA_43: l, fatorEquivalencia: n, fatorVeiculo: o, fatorVeiculoMedio: p,
volumeTotal: q, calcularN: s, FONTE_723: g, FONTE_719: h };
a.InfPavTrafego = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
