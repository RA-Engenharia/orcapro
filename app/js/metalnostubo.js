/*RA:52998d378059a6f834bd018389bf765b:bf1029e1abe3262c94364df7163548c2*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; try { if (typeof require === "function") return require(p); } catch (q) { } return null; }
function c() { return b("AcoLigCalc2", "./acoligcalc2.js"); }
function d() { return b("PerfisAco", "./perfisaco.js"); }
function e(o) { return Array.isArray(o) ? o : []; }
function f(o, p) { var q = +o; return isFinite(q) ? q : p; }
function g(o, p) { return (Math.round(o * Math.pow(10, p)) / Math.pow(10, p)).toFixed(p).replace(".", ","); }
function h(o, p) { return [o[0] - p[0], o[1] - p[1], o[2] - p[2]]; }
function i(o) { var p = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]) || 1; return [o[0] / p, o[1] / p, o[2] / p]; }
function j(o, p) { return o[0] * p[0] + o[1] * p[1] + o[2] * p[2]; }
function k(o) {
var p = d(), q = p && p.obter ? p.obter(o) : null;
if (!q || !/^tubo/.test(q.forma)) return null;
if (q.forma === "tubo-circ") { var r = f(q.d, NaN); if (!(r > 0)) { var s = /([\d,\.]+)\s*x\s*([\d,\.]+)/i.exec(String(o)); r = s ? +s[1].replace(",", ".") : NaN; } return { forma: "CHS", d: r, t: f(q.t, 0) }; }
return { forma: "RHS", h: f(q.h, 0), b: f(q.b, 0), t: f(q.t, 0) };
}
function l(o) {
var p = { nos: [], n: 0, reprovados: 0, naoVerificados: 0, foraDoEscopo: 0, pior: null, resumo: "" };
var q = c(); if (!q || !q.noTubular || !o || !o.modelo) { p.erro = "motor de nós (js/acoligcalc2.js) não carregado"; return p; }
var r = e(o.modelo.membros), s = o.modelo.noInfo || {}, t = o.membros || {};
function u(B) { var C = s[B]; return C && C.P; }
function v(B) { return /banzo/i.test(String(B.nome || "") + " " + String(B.papelLivre || "")); }
var w = r.filter(function (B) { return B.calc && B.calc.tuboSoldado && !v(B) && k(B.secao && B.secao.nome); });
var x = {}, y = [];
w.forEach(function (B) {
var C = e(B.nos); if (C.length < 2) return;
[C[0], C[C.length - 1]].forEach(function (D, E) {
var F = r.filter(function (K) { return K !== B && e(K.nos).indexOf(D) >= 0 && (v(K) || !(K.calc && K.calc.tuboSoldado) || (e(K.nos).indexOf(D) > 0 && e(K.nos).indexOf(D) < e(K.nos).length - 1)); });
var G = F.filter(function (K) { return k(K.secao && K.secao.nome); }), H = function (K) { var L = e(K.nos).indexOf(D); return L > 0 && L < e(K.nos).length - 1; };
var I = G.filter(v)[0] || G.filter(H)[0] || G[0];
if (!I) { if (F.length) { p.foraDoEscopo++; y.push({ b: B, no: D, ch: F }); } return; }
var J = D + "|" + I.id;
(x[J] = x[J] || { no: D, banzo: I, barras: [] }).barras.push({ m: B, outra: E === 0 ? C[C.length - 1] : C[0] });
});
});
Object.keys(x).forEach(function (B) {
var C = x[B], D = C.banzo, E = k(D.secao.nome), F = u(C.no); if (!F || !E) return;
var G = e(D.nos), H = G.indexOf(C.no), I = G[H + 1] != null ? G[H + 1] : G[H - 1], J = u(I); if (!J) return;
var K = i(h(J, F));
var L = C.barras.map(function ($) {
var aa = u($.outra), ba = aa ? i(h(aa, F)) : [0, 1, 0], ca = Math.abs(j(ba, K)), da = Math.acos(Math.min(1, ca)) * 180 / Math.PI;
var ea = k($.m.secao.nome), fa = t[$.m.id] || {}, ga = Math.abs(f(fa.pior && fa.pior.N, 0));
return { id: $.m.id, nome: $.m.nome, perfil: $.m.secao.nome, d: ea, theta: da, N: ga, fy1: f($.m.aco && $.m.aco.fy, 250) };
}).sort(function ($, aa) { return aa.N - $.N; });
var M = t[D.id] || {}, N = f(M.pior && M.pior.N, 0), O = f(D.secao.mm && D.secao.mm.A, 0), P = N < 0 && O > 0 ? -N * 1000 / O : 0;
var Q = f(D.aco && D.aco.fy, 250), R = L.length >= 2 ? "K" : "T";
function S($, aa) { return [$[1] * aa[2] - $[2] * aa[1], $[2] * aa[0] - $[0] * aa[2], $[0] * aa[1] - $[1] * aa[0]]; }
var T = u(C.barras[0].outra), U = T ? S(K, i(h(T, F))) : null, V = U ? Math.sqrt(j(U, U)) : 0;
if (V > 1e-6) U = [U[0] / V, U[1] / V, U[2] / V]; else U = null;
function W($, aa) { if (!U || !$.ey || aa.forma !== "RHS") return null; return Math.abs(j(i($.ey), U)) > 0.7 ? { b: aa.h, h: aa.b } : { b: aa.b, h: aa.h }; }
var X = W(D, E);
var Y = X ? [[X.b, X.h]] : E.forma === "RHS" ? (Math.abs(E.h - E.b) > 1e-6 ? [[E.b, E.h], [E.h, E.b]] : [[E.b, E.h]]) : [[E.d, E.d]];
L.forEach(function ($) { var aa = r.filter(function (ca) { return ca.id === $.id; })[0], ba = aa ? W(aa, $.d) : null; if (ba) $.d = { forma: "RHS", b: ba.b, h: ba.h, t: $.d.t }; });
var Z = null;
Y.forEach(function ($) {
var aa = $[0], ba = $[1];
var ca = L.map(function (oa) { var pa = oa.d; return pa.forma === "RHS" ? { b1: pa.b, h1: pa.h, t1: pa.t, theta: oa.theta, N: oa.N, fy1: oa.fy1 } : { d1: pa.d, t1: pa.t, theta: oa.theta, N: oa.N, fy1: oa.fy1 }; });
var da = null;
if (R === "K") {
var ea = L[0].theta * Math.PI / 180, fa = L[1].theta * Math.PI / 180, ga = ca[0].h1 || ca[0].d1, ha = ca[1].h1 || ca[1].d1;
da = (ba / 2) * Math.sin(ea + fa) / (Math.sin(ea) * Math.sin(fa)) - ga / (2 * Math.sin(ea)) - ha / (2 * Math.sin(fa));
}
var ia = 0;
if (R === "K" && da < 0) {
var ja = Math.max((ca[0].h1 || ca[0].d1) / Math.sin(L[0].theta * Math.PI / 180), (ca[1].h1 || ca[1].d1) / Math.sin(L[1].theta * Math.PI / 180));
ia = Math.min(100, -da / ja * 100);
}
var ka = { banzo: E.forma === "RHS" ? { forma: "RHS", b0: aa, h0: ba, t0: E.t, fy0: Q } : { forma: "CHS", d0: E.d, t0: E.t, fy0: Q }, diagonais: ca, g: da > 0 ? da : null, ov: ia, sigma0: P };
var la = q.noTubular(ka, { tipo: R });
var ma = e(la.bloqueante), na = ma.length ? Infinity : f(la.razao, Infinity);
if (!Z || na > Z.razao) Z = { razao: na, b0: aa, h0: ba, g: da, ov: ia, res: la, bloqueante: ma };
});
var _ = { no: C.no, banzo: D.id, banzoPerfil: D.secao.nome, tipo: R, barras: L.map(function ($) { return { id: $.id, perfil: $.perfil, N: Math.round($.N * 10) / 10, theta: Math.round($.theta * 10) / 10 }; }),
b0: Z.b0, g: Z.g, ov: Z.ov, sigma0: Math.round(P * 10) / 10, razao: Z.razao, bloqueante: Z.bloqueante, governante: Z.res.governante,
ok: !Z.bloqueante.length && Z.razao <= 1 + 1e-9, verificacoes: Z.res.verificacoes };
p.nos.push(_); p.n++;
if (_.bloqueante.length) p.naoVerificados++; else if (!_.ok) p.reprovados++;
if (!_.bloqueante.length && (!p.pior || _.razao > p.pior.razao)) p.pior = _;
});
var z = b("MetalTuboU", "./metaltubou.js");
if (z && y.length) {
var A = z.verificar(o, { pontas: y }); p.tuboU = A;
p.foraDoEscopo = A.naoVerificados; p.reprovados += A.reprovados;
}
p.resumo = p.n + " nó(s) tubo-tubo verificados (NBR 16239:2013 / EN 1993-1-8:2005, Tabelas 7.10 e 7.12): " + p.reprovados + " reprovado(s), " + p.naoVerificados + " fora da validade" +
(p.pior ? "; pior razão " + g(p.pior.razao, 3) + " (nó " + p.pior.no + ", " + p.pior.tipo + ", banzo " + p.pior.banzoPerfil + ", " + p.pior.governante + ")" : "") +
(p.tuboU ? "; pontas no U da coluna: " + p.tuboU.resumo : "") +
(p.foraDoEscopo ? "; " + p.foraDoEscopo + " ponta(s) de tubo em perfil aberto sem verificação (peça do nó não é U)" : "");
return p;
}
function m(o, p) {
p = p || {};
var q = { trocas: [], semSolucao: [] }, r = p.candidatos || function () { return []; }, s = p.proibido || function () { return false; };
if (!o || !o.modelo) return q;
var t = o.nosTubo || l(o), u = e(o.modelo.membros), v = {};
u.forEach(function (D) { v[D.id] = D; });
function w(D) { return e(D.bloqueante).some(function (E) { return /sobrepost|λov|afaste/i.test(E); }); }
var x = e(t.nos).filter(function (D) { return !D.ok && !w(D); });
e(t.nos).filter(function (D) { return !D.ok && w(D); }).forEach(function (D) { q.semSolucao.push({ no: D.no, motivo: D.bloqueante[0] }); });
if (!x.length) return q;
function y(D) {
var E = u.map(function (G) { var H = D[String(G.peca)]; if (!H) return G; var I = {}; Object.keys(G).forEach(function (J) { I[J] = G[J]; }); I.secao = { nome: H, mm: G.secao && G.secao.mm, forma: G.secao && G.secao.forma }; return I; });
var F = {}; Object.keys(o.modelo).forEach(function (G) { F[G] = o.modelo[G]; }); F.membros = E;
return { ok: true, modelo: F, membros: o.membros };
}
function z(D, E) { var F = {}; e(D.nos).forEach(function (G) { F[G.no + "|" + G.banzo] = G; }); return E.every(function (G) { var H = F[G]; return !H || H.ok; }); }
var A = {}, B = [];
x.forEach(function (D) { var E = v[D.banzo]; if (!E) return; var F = String(E.peca); if (!A[F]) { A[F] = { peca: F, de: D.banzoPerfil, nos: [], chaves: [] }; B.push(F); } A[F].nos.push(D.no); A[F].chaves.push(D.no + "|" + D.banzo); });
var C = {};
B.forEach(function (D) {
var E = A[D], F = r(E.de).filter(function (I) { return !s(D, I); });
for (var G = 0; G < F.length; G++) {
var H = {}; H[D] = F[G];
if (z(l(y(H)), E.chaves)) { q.trocas.push({ peca: D, papel: "banzo", de: E.de, para: F[G], nos: E.nos, motivo: "o nó passa com o banzo " + F[G] }); E.chaves.forEach(function (I) { C[I] = true; }); return; }
}
});
x.filter(function (D) { return !C[D.no + "|" + D.banzo]; }).forEach(function (D) {
var E = false;
e(D.barras).forEach(function (F) {
if (E) return; var G = v[F.id]; if (!G) return; var H = String(G.peca);
if (q.trocas.some(function (L) { return L.peca === H; })) { E = true; return; }
var I = r(F.perfil).filter(function (L) { return !s(H, L); });
for (var J = 0; J < I.length; J++) {
var K = {}; K[H] = I[J];
if (z(l(y(K)), [D.no + "|" + D.banzo])) { q.trocas.push({ peca: H, papel: "alma", de: F.perfil, para: I[J], nos: [D.no], motivo: "o nó passa com a barra " + I[J] }); E = true; return; }
}
});
if (!E) q.semSolucao.push({ no: D.no, motivo: (D.bloqueante && D.bloqueante[0]) || ("razão " + g(D.razao, 2) + " — nenhum tubo da família resolve") });
});
return q;
}
var n = { verificar: l, dims: k, precisa: m };
a.MetalNosTubo = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
