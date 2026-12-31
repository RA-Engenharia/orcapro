/*RA:2234fcc9c5488bab4bbeb3278aac4596:907961c87d8fc0525d3f3e0a03e60c1e*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) {} } return null; }
function c() { return b("InfEixo", "./infeixo.js"); }
function d() { return b("InfEixoPerfil", "./infeixoperfil.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("InfTerraBruckner", "./infterrabruckner.js"); }
function g(u) { return typeof u === "number" && isFinite(u); }
function h(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function i(u) { return Array.isArray(u) ? u : []; }
function j(u, v) { return g(u) ? (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ",") : "—"; }
function k(u) {
u = u || {};
var v = h(u.larguraPista, null), w = h(u.larguraE, v != null ? v / 2 : 3.5), x = h(u.larguraD, v != null ? v / 2 : 3.5);
return {
larguraE: Math.max(0, w), larguraD: Math.max(0, x), caimento: Math.max(0, h(u.caimento, 2)) / 100,
super: i(u.super).map(function (y) { return { pi: h(y && y.pi, null), e: Math.max(0, h(y && y.e, 0)) / 100, lt: Math.max(0, h(y && y.lt, 0)), fracao: Math.min(1, Math.max(0, h(y && y.fracao, 0.5))), sl: Math.max(0, h(y && y.sl, 0)) }; }),
criterioSuperelevMax: h(u.superelevMax, null) == null ? null : h(u.superelevMax, null) / 100, fonte: u.fonte == null ? "" : String(u.fonte)
};
}
function l(u, v, w, x) {
var y = [];
i(u.curvas).forEach(function (A) {
if (!A.tem) return;
var B = null; v.super.forEach(function (I) { if (I.pi === A.pi) B = I; });
if (!B || !(B.e > 0)) { x.push("Curva do PI " + A.pi + ": superelevação não informada — a seção fica NORMAL (sem superelevação) nesta curva."); return; }
var C = { pi: A.pi, sentido: A.sentido, sg: A.sg, e: B.e, sl: B.sl, lt: A.ls > 0 ? A.ls : B.lt };
if (A.ls > 0) { C.in0 = A.sTS; C.in1 = A.sSC; C.out0 = A.sCS; C.out1 = A.sST; C.tipo = "espiral"; }
else {
if (!(B.lt > 0)) { x.push("Curva circular simples do PI " + A.pi + ": informar o comprimento de transição da superelevação (lt) — sem ele a seção fica NORMAL."); return; }
C.in0 = A.sTS - B.fracao * B.lt; C.in1 = A.sTS + (1 - B.fracao) * B.lt; C.out0 = A.sST - (1 - B.fracao) * B.lt; C.out1 = A.sST + B.fracao * B.lt; C.tipo = "simples"; C.fracao = B.fracao;
if (C.in1 > C.out0 + 1e-9) { w.push("Curva do PI " + A.pi + ": a transição (" + j(B.lt, 2) + " m) é maior que a curva circular (" + j(A.lc, 2) + " m): a superelevação cheia não é atingida."); }
}
if (C.in0 < u.def.estacaInicial - 1e-9) w.push("Curva do PI " + A.pi + ": a transição começa antes do início do eixo.");
if (C.out1 > u.sFim + 1e-9) w.push("Curva do PI " + A.pi + ": a transição termina depois do fim do eixo.");
if (g(v.criterioSuperelevMax) && B.e > v.criterioSuperelevMax + 1e-12) w.push("Curva do PI " + A.pi + ": superelevação " + j(B.e * 100, 2) + " % passa do máximo informado (" + j(v.criterioSuperelevMax * 100, 2) + " %" + (v.fonte ? ", " + v.fonte : "") + ").");
var D = v.caimento, E = function (I) { return m(A.sg, D, C.e, I); };
var F = Math.min(1, D / (D + C.e)), G = Math.min(1, 2 * D / (D + C.e));
var H = [[0, "início da transição"], [F, "lado de fora plano (desabaulamento)"], [G, "seção num só plano (caimento normal)"], [1, "superelevação cheia"]];
C.nosEntrada = H.map(function (I) { var J = C.in0 + I[0] * (C.in1 - C.in0), K = E(I[0]); return { s: J, u: I[0], iE: K.iE, iD: K.iD, rotulo: I[1] }; });
C.nosSaida = H.slice().reverse().map(function (I) { var J = C.out1 - I[0] * (C.out1 - C.out0), K = E(I[0]); return { s: J, u: I[0], iE: K.iE, iD: K.iD, rotulo: I[1] }; });
y.push(C);
});
y.sort(function (A, B) { return A.in0 - B.in0; });
for (var z = 0; z + 1 < y.length; z++) if (y[z].out1 > y[z + 1].in0 + 1e-9) w.push("As transições de superelevação das curvas dos PIs " + y[z].pi + " e " + y[z + 1].pi + " se sobrepõem (" + j(y[z].out1 - y[z + 1].in0, 2) + " m): a seção usa a curva de maior avanço nesse trecho.");
return y;
}
function m(u, v, w, x) {
var y = v - x * (v + w), z = y >= -v ? v : -y;
return u > 0 ? { iE: y, iD: z } : { iE: z, iD: y };
}
function n(u, v) {
if (v <= u.in0 || v >= u.out1) return 0;
if (v < u.in1) return (v - u.in0) / (u.in1 - u.in0);
if (v <= u.out0) return 1;
return (u.out1 - v) / (u.out1 - u.out0);
}
function o(u, v, w) {
var x = k(w), y = [], z = [];
var A = { ok: false, A: u, G: v, secao: x, avisos: y, pendencias: z, diagramas: [] };
if (!u || !u.ok) { A.motivo = "Eixo inválido."; return A; }
if (!v || !v.ok) { A.motivo = "Greide inválido."; return A; }
A.diagramas = l(u, x, y, z);
if (v.s0 > u.def.estacaInicial + 1e-9 || v.s1 < u.sFim - 1e-9) y.push("O greide (" + j(v.s0, 2) + " a " + j(v.s1, 2) + " m) não cobre o eixo inteiro (" + j(u.def.estacaInicial, 2) + " a " + j(u.sFim, 2) + " m): fora dele a rampa da ponta é prolongada.");
A.ok = true;
A.secaoNoEixo = function (B) { return p(A, B); };
return A;
}
function p(u, v) {
var w = c(), x = d(), y = u.A, z = u.secao, A = w.coordenada(y, v, 0), B = null, C = 0;
u.diagramas.forEach(function (N) { var O = n(N, v); if (O > C + 1e-12) { C = O; B = N; } });
var D = z.caimento, E = B ? m(B.sg, D, B.e, C) : { iE: D, iD: D };
var F = z.larguraE, G = z.larguraD;
if (B && B.sl > 0) { if (B.sg > 0) G += B.sl * C; else F += B.sl * C; }
var H = x.cota(u.G, v), I = w.dirDireita(A.az);
var J = !B || C <= 0 ? "tangente" : (C >= 1 ? "curva" : "transicao");
function K(N, O) { var P = O * N; return { off: P, x: A.x + I[0] * P, z: A.z + I[1] * P }; }
var L = K(F, -1), M = K(G, 1);
L.cota = H - E.iE * F; M.cota = H - E.iD * G;
return { s: v, estaca: w.estacaTxt(v, y.estaca), x: A.x, z: A.z, az: A.az, cotaEixo: H, rampa: x.rampa(u.G, v), curva: B ? B.pi : null, regime: J, u: C,
iE: E.iE, iD: E.iD, superelevacao: (E.iD - E.iE) / 2, larguraE: F, larguraD: G, bordaE: L, bordaD: M };
}
function q(u, v, w) {
var x = e(), y = d(), z = w.x, A = w.z, B = c().dirDireita(w.az);
var C = { x: w.bordaE.x, z: w.bordaE.z }, D = { x: w.bordaD.x, z: w.bordaD.z }, E = w.bordaE.off, F = w.bordaD.off;
var G = y.cruzamentos(v, C.x, C.z, D.x, D.z), H = [E, 0, F], I;
G.forEach(function (V) { H.push(E + V * (F - E)); });
H.sort(function (V, W) { return V - W; });
var J = []; H.forEach(function (V) { if (!J.length || V - J[J.length - 1] > 1e-9) J.push(V); });
function K(V) { return V <= 0 ? w.cotaEixo + (w.bordaE.cota - w.cotaEixo) * (E !== 0 ? V / E : 0) : w.cotaEixo + (w.bordaD.cota - w.cotaEixo) * (F !== 0 ? V / F : 0); }
var L = J.map(function (V) { var W = z + B[0] * V, X = A + B[1] * V, Y = y.cotaTol(v, W, X, z, A); return Y == null ? null : Y - K(V); });
var M = 0, N = 0, O = 0;
for (I = 0; I + 1 < J.length; I++) {
var P = L[I], Q = L[I + 1], R = J[I + 1] - J[I];
if (P == null || Q == null) { if (R > 1e-6) O++; continue; }
if (P >= 0 && Q >= 0) M += (P + Q) / 2 * R;
else if (P <= 0 && Q <= 0) N += -(P + Q) / 2 * R;
else { var S = P / (P - Q) * R, T = Math.abs(P) * S / 2, U = Math.abs(Q) * (R - S) / 2; if (P > 0) { M += T; N += U; } else { N += T; M += U; } }
}
return { corte: M, aterro: N, falhas: O, nQuebras: J.length };
}
function r(u, v, w) {
w = w || {};
var x = c(), y = d(), z = e(), A = f(), B = [], C = [];
var D = { ok: false, avisos: B, pendencias: C, linhas: [] };
if (!u || !u.ok) { D.motivo = "Via inválida."; return D; }
if (!v || !v.ok) { D.motivo = "Sem terreno (superfície)."; return D; }
var E = u.A, F = u.G, G = y.perfilTerreno(E, v, { passo: w.passo }), H = x.estacas(E, w.passo > 0 ? w.passo : E.estaca, true), I = h(w.fh, null);
if (I == null || !(I > 0)) { C.push("Fh (fator de homogeneização) não informado: usado 1,000 — informar com a fonte (ensaio do solo)."); I = 1; }
F.notaveis.forEach(function (Q) { if (Q.tipo === "PCV" || Q.tipo === "PTV" || Q.tipo === "MAX" || Q.tipo === "MIN") if (Q.s >= E.def.estacaInicial - 1e-9 && Q.s <= E.sFim + 1e-9) H.push({ s: Q.s, estaca: x.estacaTxt(Q.s, E.estaca), tipo: Q.tipo, rotulo: Q.rotulo }); });
H.sort(function (Q, R) { return Q.s - R.s || (Q.tipo === "ESTACA" ? 1 : -1); });
var J = []; H.forEach(function (Q) { var R = J[J.length - 1]; if (R && Math.abs(R.s - Q.s) < 1e-6) { if (R.tipo === "ESTACA") { R.tipo = Q.tipo; R.rotulo = Q.rotulo; } } else J.push({ s: Q.s, estaca: Q.estaca, tipo: Q.tipo, rotulo: Q.rotulo }); });
var K = null, L = 0, M = 0, N = 0, O = 0;
J.forEach(function (Q) {
var R = p(u, Q.s), S = y.cotaTerreno(G, Q.s), T = R.cotaEixo;
var U = y.cotaTol(v, R.bordaE.x, R.bordaE.z, R.x, R.z), V = y.cotaTol(v, R.bordaD.x, R.bordaD.z, R.x, R.z);
var W = S != null ? T - S : null;
var X = { s: Q.s, estaca: Q.estaca, tipo: Q.tipo, rotulo: Q.rotulo, x: R.x, z: R.z, cotaTerreno: S, cotaGreide: T, cotaVermelha: W, situacao: W == null ? null : (W > 1e-9 ? "aterro" : (W < -1e-9 ? "corte" : "zero")),
rampaPct: R.rampa != null ? R.rampa * 100 : null, superelevacaoPct: R.superelevacao * 100, regime: R.regime,
offE: R.bordaE.off, offD: R.bordaD.off, cotaBordaE: R.bordaE.cota, cotaBordaD: R.bordaD.cota, terrenoBordaE: U, terrenoBordaD: V,
cvBordaE: U != null ? R.bordaE.cota - U : null, cvBordaD: V != null ? R.bordaD.cota - V : null };
if (S == null) { N++; X.areaCorte = null; X.areaAterro = null; }
else {
var Y = q(u, v, R); X.areaCorte = Y.corte; X.areaAterro = Y.aterro; O += Y.falhas;
if (K && K.areaCorte != null) {
var Z = Q.s - K.s; X.intervalo = Z;
X.volCorte = (K.areaCorte + X.areaCorte) / 2 * Z; X.volAterro = (K.areaAterro + X.areaAterro) / 2 * Z; L += X.volCorte; M += X.volAterro;
}
}
D.linhas.push(X); K = X;
});
if (N) B.push(N + " estaca(s) fora da área levantada: sem terreno, sem cota vermelha e sem volume.");
if (O) B.push(O + " trecho(s) de seção fora da área levantada: a área daquela seção ficou incompleta.");
D.volCorte = L; D.volAterro = M; D.fh = I; D.perfil = G;
var P = D.linhas.filter(function (Q) { return Q.areaCorte != null; }).map(function (Q, R) { return { s: Q.s, volC: Q.volCorte || 0, volA: Q.volAterro || 0, estaca: Q.estaca }; });
if (P.length >= 2 && A) { D.linear = A.linear(P, { fh: I }); D.resumo = D.linear.ok ? A.resumo(D.linear, { dmtBotaFora: w.dmtBotaFora, dmtEmprestimo: w.dmtEmprestimo }) : null; }
D.ok = true;
D.texto = "Notas de serviço do eixo " + (E.def.nome || "") + ": " + D.linhas.length + " estacas. Seção = plataforma da pista (do bordo esquerdo ao direito, passando pelo eixo, com superelevação e superlargura) × terreno, áreas exatas sobre a triangulação (cada quebra do terreno na seção); volume entre estações = média das áreas × distância (mesmo método da terraplenagem). Diagrama de Brückner linear pelas estações, com Fh = " + j(I, 3) + ". Sem taludes, camadas do pavimento, valas e bota-fora de material: isso é da INF-4.";
return D;
}
function s(u, v) {
v = v || {};
var w = v.sep || ";", x = w === ";" ? "," : ".";
function y(B, C) { if (B == null || !isFinite(B)) return ""; var D = (Math.round(B * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C); return x === "," ? D.replace(".", ",") : D; }
function z(B) { return x === "," ? B : String(B).replace(",", "."); }
var A = [["Estaca", "Ponto", "Estaca (m)", "Cota terreno", "Cota greide", "Cota vermelha", "Rampa (%)", "Superelevacao (%)", "Off E", "Cota borda E", "CV borda E", "Off D", "Cota borda D", "CV borda D", "Area corte (m2)", "Area aterro (m2)", "Vol. corte (m3)", "Vol. aterro (m3)"].join(w)];
i(u && u.linhas).forEach(function (B) {
A.push([z(B.estaca), B.rotulo || "", y(B.s, 3), y(B.cotaTerreno, 3), y(B.cotaGreide, 3), y(B.cotaVermelha, 3), y(B.rampaPct, 3), y(B.superelevacaoPct, 2), y(B.offE, 3), y(B.cotaBordaE, 3), y(B.cvBordaE, 3), y(B.offD, 3), y(B.cotaBordaD, 3), y(B.cvBordaD, 3), y(B.areaCorte, 3), y(B.areaAterro, 3), y(B.volCorte, 3), y(B.volAterro, 3)].join(w));
});
if (u && u.ok) { A.push(""); A.push(["Total", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", y(u.volCorte, 3), y(u.volAterro, 3)].join(w)); }
return A.join("\r\n");
}
var t = { VERSAO: 1, normSecao: k, iDe: m, avanco: n, criarVia: o, secaoNoEixo: p, areaSecao: q, notasServico: r, csvNotas: s };
a.InfEixoSecao = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
