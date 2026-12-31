/*RA:88db20741b8301eb1dd4a2251ec9fa93:a02bbec1c3ba0ec856ddcb4bb12fa396*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) { return null; } } return null; }
function c() { return b("HidCores", "./bimcoreshid.js"); }
function d(N) { return N && typeof N === "object" ? N : {}; }
function e(N) { return /^#[0-9a-f]{6}$/i.test(String(N)); }
function f(N) { N = String(N == null ? "" : N).toLowerCase(); return /^#[0-9a-f]{3}$/.test(N) ? "#" + N.substr(1).replace(/./g, "$&$&") : N; }
function g(N) { return [parseInt(N.substr(1, 2), 16), parseInt(N.substr(3, 2), 16), parseInt(N.substr(5, 2), 16)]; }
function h(N) { var O = g(N); return (O[0] * 299 + O[1] * 587 + O[2] * 114) / 1000; }
function i(N, O, P) { var Q = g(N), R = g(O); return "#" + [0, 1, 2].map(function (S) { return ("0" + Math.round(Q[S] + (R[S] - Q[S]) * P).toString(16)).slice(-2); }).join(""); }
function j(N) { var O = c(), P = String(N == null ? "" : N); return O && O.SISTEMA[P] ? O.SISTEMA[P] : P; }
function k(N, O) { var P = d(N && N.inst); return d(d(P.sis)[j(O)]); }
function l(N, O) { return !!(N && N.inst && O && d(N.inst.esconde)[O]); }
var m = null;
function n(N) {
if (!m) { m = {}; var O = d((c() || {}).TABELA); Object.keys(O).forEach(function (P) { m[f(O[P])] = P; }); m["#c9a400"] = "gas"; m["#5dade2"] = "dreno"; }
return m[f(N)] || null;
}
function o(N, O, P) {
if (O === "eletrica") return d(d(N && N.inst).ele).eletroduto || P;
var Q = d(d(N && N.inst).sis), R = n(P), S = (R && Q[R]) || Q[j(O)];
return S && S.cor ? S.cor : P;
}
function p(N, O, P) { var Q = o(N, O, P); return Q !== P && e(Q) && h(Q) > 96 ? i(Q, "#000000", 0.42) : Q; }
var q = { "REF-TOM": "tom", "ELE-PONTO-TOM": "tom", "REF-INT": "int", "ELE-PONTO-INT": "int", "REF-LUM": "luz", "REF-LUM2": "luz", "ELE-PONTO-LUZ": "luz", "ELE-PONTO2": "luz",
"REF-QD": "qd", "ELE-PONTO": "qd", "ELE-QUADRO": "qd", "REF-EL-TETO": "eletroduto", "REF-EL-DIRETA": "eletroduto", "REF-EL-PISO": "eletroduto", "ELE-ELETRODUTO": "eletroduto", "ELE-ELETRODUTO-PAR": "eletroduto", "ELE-ELETRODUTO-PISO": "eletroduto",
"REF-FIO-F": "fase", "ELE-COND-F": "fase", "REF-FIO-N": "neutro", "ELE-COND-N": "neutro", "REF-BARRA-N": "neutro", "REF-FIO-PE": "terra", "ELE-COND-T": "terra", "REF-BARRA-PE": "terra", "REF-PE": "terra", "ELE-PE": "terra", "ELE-COND-R": "retorno" };
var r = { "#1479b8": "tom", "#14903e": "int", "#7fd36b": "int", "#1d9db3": "luz", "#e0901f": "luz", "#222222": "qd", "#c62828": "fase", "#1e63c4": "neutro", "#1e5fc4": "neutro", "#1f8a3b": "terra" };
var s = { fase: 1, neutro: 1, terra: 1 };
function t(N, O) {
if (N === "eletrodutos") return "eletroduto";
var P = r[f(O)]; if (P) return P;
return N === "fiacao" && f(O) === "#000000" ? "retorno" : null;
}
function u(N, O, P) {
if (f(P) === "#ffffff") return P;
var Q = d(d(N && N.inst).ele), R = t(O, P); return (R && Q[R]) || P;
}
function v(N, O, P) { var Q = d(N && N.inst); return O === "eletrodutos" && Q.mmEletroduto ? Math.max(P, Q.mmEletroduto) : P; }
function w(N, O, P, Q) {
var R = d(Q.inst), S = /\|inst:([^:|]+)(?::([^|]+))?/.exec(N); if (!S) return P;
var T = S[1], U = S[2] || null, V = k(Q, U), W = /^(p\d)?(tubo|prum)/.test(T);
if (U && l(Q, U)) { P.visivel = false; return P; }
if (!U) return P;
P.cor = o(Q, U, O.cor); if (O.corPreench && P.cor !== O.cor) P.corPreench = P.cor;
if (W) { if (R.pena) { P.proj = Math.max(O.proj || 1, R.pena + (V.pena || 0)); P.corte = Math.max(O.corte || 1, R.pena + (V.pena || 0)); } if (V.padrao) P.padrao = V.padrao; }
else if (R.penaSimbolo) { P.proj = P.corte = Math.max(O.proj || 1, R.penaSimbolo); }
return P;
}
var x = /^(HID|ELE|REF)-ARQ(-|$)/;
function y(N, O, P) { var Q = h(P) - h(N); return Q < 6 ? O : i(O, "#ffffff", Math.min(0.62, Q / 110)); }
function z(N) { var O = g(N), P = Math.max(O[0], O[1], O[2]), Q = Math.min(O[0], O[1], O[2]), R = P - Q, S; if (R < 12) return -1; S = P === O[0] ? ((O[1] - O[2]) / R) % 6 : P === O[1] ? (O[2] - O[0]) / R + 2 : (O[0] - O[1]) / R + 4; return (S * 60 + 360) % 360; }
var A = { AF: ["af", "abastecimento", "extravasor", "bombeamento", "descarga"], AQ: ["aq"], ES: ["es", "gordura"], VE: ["ve"], AP: ["ap"] };
function B(N, O) {
var P = n(O); if (P) return P;
var Q = /^HID-([A-Z]{2})\b/.exec(N), R = Q && A[Q[1]], S = d((c() || {}).TABELA); if (!R) return null;
var T = z(O), U = R[0], V = 999; if (T < 0) return R.length === 1 ? R[0] : null;
R.forEach(function (W) { var X = z(f(S[W])), Y = Math.abs(T - X); Y = Math.min(Y, 360 - Y); if (Y < V) { V = Y; U = W; } }); return U;
}
function C(N, O, P) {
var Q = g(P), R = null, S = 9;
N.forEach(function (U) {
var V = U.v, W = Math.max(V[0], V[1], V[2]), X = Math.min(V[0], V[1], V[2]), Y = (Math.max(Q[0], Q[1], Q[2]) - Math.min(Q[0], Q[1], Q[2])) / (W - X), Z = V.indexOf(X), _ = Q[Z] - X * Y, $;
if (Y < 0.18 || Y > 1.05 || _ < -4) return;
$ = Math.max(Math.abs(V[0] * Y + _ - Q[0]), Math.abs(V[1] * Y + _ - Q[1]), Math.abs(V[2] * Y + _ - Q[2]));
if ($ < S) { S = $; R = { k: U.k, e: Y, b: Math.max(0, _) }; }
});
if (!R || !O[R.k] || !O[R.k].cor) return P;
var T = g(O[R.k].cor); return "#" + T.map(function (U) { return ("0" + Math.max(0, Math.min(255, Math.round(U * R.e + R.b))).toString(16)).slice(-2); }).join("");
}
var D = /fill="(#[0-9a-fA-F]{6})" fill-rule="evenodd" stroke="none"/;
function E(N) {
var O = {}, P = [], Q = new RegExp(D.source, "g"), R, S;
while ((R = Q.exec(N))) { S = n(R[1]); if (S && S !== "ve" && !O[S] && z(f(R[1])) >= 0) { O[S] = 1; P.push({ k: S, v: g(f(R[1])) }); } }
return P;
}
function F(N, O, P, Q, R, S) {
var T = N.inst, U = d(T.arq), V = d(T.sis), W = f(R), X, Y; if (!e(W)) return R;
if (x.test(O)) {
if (W === "#ffffff") return R;
if (/PAREDE|CONTEXTO|PAR$/.test(O)) return Q === "fill" ? (h(W) > 200 ? i(U.parede, "#ffffff", 0.45) : U.parede) || R : U.contorno || R;
return U.linha || R;
}
if (T.disc === "eletrica") {
X = q[O]; if (!X && (O === "REF-REDE" || O === "ELE-SIMBOLO" || (!O && P === "rect")) && s[r[W]]) X = r[W];
if (!X || W === "#ffffff") return /-MOLDURA$/.test(O) && T.moldura ? T.moldura : R;
return d(T.ele)[X] || R;
}
if (/^HID-[A-Z]{2}[A-Z-]*-TUBO$/.test(O) || (!O && P === "rect" && Q === "fill" && n(W))) {
Y = B(O, W); if (!Y || !V[Y] || !V[Y].cor) return R; return y(f(S[Y]), V[Y].cor, W);
}
if (!O && P === "polygon" && Q === "fill" && z(W) >= 0 && (Y = n(W))) return V[Y] && V[Y].cor ? V[Y].cor : R;
if (O === "HID-COTA" && W === "#c00000" && T.chamada) return T.chamada;
if (O === "HID-CONEXAO" && z(W) >= 0 && T.conexao) return Q === "fill" ? T.conexao : "#111111";
if (O === "HID-MOLDURA" && T.moldura) return T.moldura;
return R;
}
function G(N, O) {
if (!O || !O.inst) return N;
var P = d((c() || {}).TABELA), Q = {}, R = d(O.inst.sis), S = O.inst.disc === "hidraulica" ? E(N) : [];
function T(U, V, W, X) { var Y = U + "|" + V + "|" + W + "|" + X, Z = Q[Y]; return Z != null ? Z : (Q[Y] = F(O, U, V, W, X, P)); }
return String(N).replace(/<(line|polyline|polygon|path|rect|circle|ellipse)\b([^>]*?)(\/?)>/g, function (U, V, W, X) {
var Y = /\sdata-cam="([^"]*)"/.exec(W), Z = Y ? Y[1] : "", _ = W, $, aa;
if (!Z && V === "path") return S.length && D.test(W) ? U.replace(D, function (ba, ca) { var da = "luz|" + ca, ea = Q[da] || (Q[da] = C(S, R, f(ca))); return ba.replace(ca, ea); }) : U;
if (!Z && V !== "rect" && V !== "polygon") return U;
W = W.replace(/\s(fill|stroke)="(#[0-9a-fA-F]{3,6})"/g, function (ba, ca, da) { if (ca === "stroke") $ = da; return " " + ca + '="' + T(Z, V, ca, da) + '"'; });
if (Z && O.inst.disc === "hidraulica" && $ && (V === "line" || V === "polyline") && /-TUBO$/.test(Z) && !/stroke-dasharray/.test(W)) { aa = B(Z, f($)); if (aa && R[aa] && R[aa].traco) W += ' stroke-dasharray="' + R[aa].traco.join(" ") + '"'; }
return W === _ ? U : "<" + V + W + X + ">";
});
}
function H(N, O) {
var P = a.BimModeloVista, Q = a.BimVisual, R = null, S;
try { R = P && P.visualDaDisciplina ? P.visualDaDisciplina(O) : null; } catch (T) { R = null; }
if (!R || !Q || !N || !N.folhas) return N;
S = Q.ler(R.id, "planta"); if (!S || !S.inst || S.inst.disc !== O) return N;
N.folhas.forEach(function (T) { if (T && typeof T.svg === "string" && !T.visual) { T.svg = G(T.svg, S); T.visual = R.id; } });
return N;
}
function I() {
var N = a.HidPranchas, O = a.ElePranchaRef;
if (N && N.gerar && !N.gerar._visual) {
var P = N.gerar, Q = N.gerarPassos;
N.gerar = function () { return H(P.apply(this, arguments), "hidraulica"); }; N.gerar._visual = true;
if (Q) { N.gerarPassos = function () { return Q.apply(this, arguments).then(function (S) { return H(S, "hidraulica"); }); }; Object.keys(Q).forEach(function (S) { N.gerarPassos[S] = Q[S]; }); }
}
if (O && O.gerar && !O.gerar._visual) { var R = O.gerar; O.gerar = function () { return H(R.apply(this, arguments), "eletrica"); }; O.gerar._visual = true; }
return !!((N && N.gerar) || (O && O.gerar));
}
var J = { disc: 1, pena: 1, penaSimbolo: 1, mmEletroduto: 1, esconde: 1, sis: 1, ele: 1, arq: 1, moldura: 1, conexao: 1, rotulo: 1, chamada: 1 }, K = { luz: 1, tom: 1, int: 1, qd: 1, eletroduto: 1, fase: 1, neutro: 1, terra: 1, retorno: 1 };
function L(N) {
var O = [], P = d((c() || {}).TABELA); if (!N) return O;
if (N.disc !== "hidraulica" && N.disc !== "eletrica") O.push("inst.disc: " + N.disc);
Object.keys(N).forEach(function (Q) { if (!J[Q]) O.push("campo desconhecido: inst." + Q); });
Object.keys(d(N.sis)).forEach(function (Q) { if (!P[Q]) O.push("inst.sis: " + Q + " não é função de tubo"); if (N.sis[Q].cor && !e(N.sis[Q].cor)) O.push("inst.sis." + Q + ": cor " + N.sis[Q].cor); });
Object.keys(d(N.ele)).forEach(function (Q) { if (!K[Q]) O.push("inst.ele: " + Q); if (!e(N.ele[Q])) O.push("inst.ele." + Q + ": cor " + N.ele[Q]); });
["parede", "contorno", "linha"].forEach(function (Q) { if (!e(d(N.arq)[Q])) O.push("inst.arq." + Q + ": falta a cor da casa de fundo"); });
return O;
}
var M = { corTubo: o, corRotulo: p, esconde: l, regra: k, chaveSis: j, corEle: u, penaEle: v, papelEle: t, vestirChave: w, vestirFolha: G, vestirResultado: H, ligar: I, conferir: L,
PAPEL_COR: r, PAPEL_CAM: q };
a.BimVisualInst = M;
if (typeof window !== "undefined") { I(); if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("load", function (N) { if (N && N.target && N.target.tagName === "SCRIPT") I(); }, true); }
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
