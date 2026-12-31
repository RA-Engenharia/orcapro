/*RA:eb158d0d6f6c7e1e08e6ec58e532316d:c0c9709158bdf5a1838cced9799915ca*/
(function (a) {
"use strict";
var b = { edicaoFLT: null, sigmaQa2008: "chi" };
function c() { return a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (O) { return null; } })() : null); }
function d() { var O = c(); return O && O.ed8800 ? O.ed8800() : "2008"; }
function e() { return d(); }
function f() { return "NBR 8800:" + d(); }
function g() { return (b.edicaoFLT || d()) === "2008"; }
function h(O, P) { if (O == null || O === "") return P; var Q = Number(O); return isFinite(Q) ? Q : P; }
function i(O) { return Array.isArray(O) ? O : []; }
function j(O) { return O * O; }
function k(O, P) { if (O == null || !isFinite(O)) return "—"; P = P == null ? 2 : P; var Q = (Math.round(O * Math.pow(10, P)) / Math.pow(10, P)).toFixed(P); return Q.replace(".", ","); }
var l = Math.PI;
function m(O) { var P = a.AcoMateriais || (typeof require === "function" ? (function () { try { return require("./acomateriais.js"); } catch (Q) { return null; } })() : null); return P; }
function n() { var O = m(); return O ? O.GAMA : { a1: 1.10, a2: 1.35 }; }
function o(O, P) { if (O === "L") return 3; return P ? 5 : 4; }
function p(O, P, Q, R, S) {
var T = Math.sqrt(Q / P), U, V, W;
if (R === 3) { U = 0.45 * T; V = 0.91 * T; if (O <= U) W = 1; else if (O <= V) W = 1.340 - 0.76 * O * Math.sqrt(P / Q); else W = 0.53 * Q / (P * O * O); }
else if (R === 5) { var X = Math.sqrt(Q / (P / S)); U = 0.64 * X; V = 1.17 * X; if (O <= U) W = 1; else if (O <= V) W = 1.415 - 0.65 * O * Math.sqrt(P / (S * Q)); else W = 0.90 * Q * S / (P * O * O); }
else { U = 0.56 * T; V = 1.03 * T; if (O <= U) W = 1; else if (O <= V) W = 1.415 - 0.74 * O * Math.sqrt(P / Q); else W = 0.69 * Q / (P * O * O); }
return { Qs: Math.min(1, W), lim: U, lim2: V };
}
function q(O, P, Q, R, S) {
var T = Math.sqrt(Q / R), U = 1.92 * P * T * (1 - S / (O / P) * T);
return Math.max(0, Math.min(O, U));
}
function r(O, P, Q, R) {
var S = O.forma, T = [], U = 1, V = 1, W;
if (S === "I") {
var X = O.bf / (2 * O.tf), Y = O.soldado ? O.d - 2 * O.tf : O.h, Z = Y / O.tw;
var _ = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt(Z)));
var $ = p(X, P, Q, O.soldado ? 5 : 4, _); U = $.Qs;
T.push({ rotulo: "Mesa (AL, grupo " + (O.soldado ? 5 : 4) + "): b/t = bf/(2·tf)", valor: k(X, 2), extra: "limite " + k($.lim, 2) + (U < 1 ? " → Qs = " + k(U, 3) : " → Qs = 1") });
W = 1.49 * Math.sqrt(Q / P);
if (Z > W) {
var aa = q(Y, O.tw, Q, R || P, 0.34), ba = O.A - (Y - aa) * O.tw; V = ba / O.A;
T.push({ rotulo: "Alma (AA, grupo 2): h/tw", valor: k(Z, 2), extra: "> " + k(W, 2) + " → bef = " + k(aa, 1) + " mm, Qa = " + k(V, 3) });
} else T.push({ rotulo: "Alma (AA, grupo 2): h/tw", valor: k(Z, 2), extra: "≤ 1,49·√(E/fy) = " + k(W, 2) + " → Qa = 1" });
} else if (S === "U") {
var ca = O.bf / O.tf, da = p(ca, P, Q, 4); U = da.Qs;
T.push({ rotulo: "Mesa (AL, grupo 4): b/t = bf/tf", valor: k(ca, 2), extra: "limite " + k(da.lim, 2) + " → Qs = " + k(U, 3) });
var ea = (O.d - 2 * O.tf) / O.tw; W = 1.49 * Math.sqrt(Q / P);
if (ea > W) { var fa = q(O.d - 2 * O.tf, O.tw, Q, R || P, 0.34); V = (O.A - (O.d - 2 * O.tf - fa) * O.tw) / O.A; }
T.push({ rotulo: "Alma (AA, grupo 2): h/tw", valor: k(ea, 2), extra: "limite " + k(W, 2) + " → Qa = " + k(V, 3) });
} else if (S === "L" || S === "2L") {
var ga = O.t, ha = Math.max(h(O.a, 0), h(O.b, 0)), ia = ha / ga, ja = p(ia, P, Q, 3); U = ja.Qs;
T.push({ rotulo: "Aba da cantoneira (AL, grupo 3): b/t", valor: k(ia, 2), extra: "limite " + k(ja.lim, 2) + " → Qs = " + k(U, 3) });
} else if (S === "tubo-ret") {
var ka = h(O.hPlana, O.h - 3 * O.t), la = h(O.bPlana, O.b - 3 * O.t), ma = 1.40 * Math.sqrt(Q / P), na = 0;
[[ka, 2], [la, 2]].forEach(function (qa) { if (qa[0] / O.t > ma) { var ra = q(qa[0], O.t, Q, R || P, 0.38); na += qa[1] * (qa[0] - ra) * O.t; } });
V = (O.A - na) / O.A;
T.push({ rotulo: "Paredes do tubo (AA, grupo 1): b/t (maior)", valor: k(Math.max(ka, la) / O.t, 2), extra: "limite " + k(ma, 2) + " → Qa = " + k(V, 3) });
} else if (S === "tubo-circ") {
var oa = O.D / O.t, pa = 0.11 * Q / P;
if (oa > pa) V = Math.min(1, 0.038 * Q / (P * oa) + 2 / 3);
T.push({ rotulo: "Tubo circular: D/t", valor: k(oa, 2), extra: "limite 0,11·E/fy = " + k(pa, 2) + " → Q = " + k(V, 3) + (oa > 0.45 * Q / P ? " (⚠ D/t > 0,45·E/fy: fora do campo da norma)" : "") });
}
return { Q: U * V, Qs: U, Qa: V, passos: T };
}
function s(O, P, Q, R, S, T) {
var U = l * l * P * O.Ix / j(R), V = l * l * P * O.Iy / j(S);
var W = h(O.r0, Math.sqrt((O.Ix + O.Iy) / O.A)), X = (l * l * P * h(O.Cw, 0) / j(T) + Q * h(O.J, 0)) / (W * W);
var Y = h(O.x0, 0), Z = h(O.y0, 0), _, $;
if (O.forma === "tubo-ret" || O.forma === "tubo-circ" || O.forma === "circ") { $ = Math.min(U, V); _ = U <= V ? "flexão em x" : "flexão em y"; return { Ne: $, Nex: U, Ney: V, Nez: null, modo: _ }; }
if (Math.abs(Y) < 1e-6 && Math.abs(Z) < 1e-6) {
$ = Math.min(U, V, X); _ = $ === U ? "flexão em x" : $ === V ? "flexão em y" : "torção";
} else if (Math.abs(Z) < 1e-6) {
var aa = 1 - j(Y / W), ba = (U + X) / (2 * aa) * (1 - Math.sqrt(1 - 4 * U * X * aa / j(U + X)));
$ = Math.min(V, ba); _ = $ === V ? "flexão em y" : "flexo-torção (x–z)";
} else if (Math.abs(Y) < 1e-6) {
var ca = 1 - j(Z / W), da = (V + X) / (2 * ca) * (1 - Math.sqrt(1 - 4 * V * X * ca / j(V + X)));
$ = Math.min(U, da); _ = $ === U ? "flexão em x" : "flexo-torção (y–z)";
} else {
var ea = function (ka) { return (ka - U) * (ka - V) * (ka - X) - ka * ka * (ka - V) * j(Y / W) - ka * ka * (ka - U) * j(Z / W); };
var fa = 0, ga = Math.min(U, V, X);
for (var ha = 0; ha < 80; ha++) { var ia = (fa + ga) / 2; if (ea(fa) * ea(ia) <= 0) ga = ia; else fa = ia; }
$ = (fa + ga) / 2; _ = "flexo-torção (assimétrica)";
}
if (O.forma === "L" && h(O.rz, 0) > 0) {
var ja = l * l * P * O.A * j(O.rz) / j(Math.max(R, S));
if (ja < $) { $ = ja; _ = "flexão no eixo de menor inércia (rz)"; }
}
return { Ne: $, Nex: U, Ney: V, Nez: X, modo: _ };
}
function t(O, P, Q) {
var R = Math.sqrt(Q / P), S = [];
if (O.forma === "I") {
var T = O.soldado ? O.d - 2 * O.tf : O.h, U = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt(T / O.tw)));
S.push({ nome: "mesas (AL)", b: O.bf / 2, t: O.tf, lim: O.soldado ? 0.64 * Math.sqrt(Q / (P / U)) : 0.56 * R, c1: 0.22, c2: 1.49, n: 4 });
S.push({ nome: "alma (AA)", b: T, t: O.tw, lim: 1.49 * R, c1: 0.18, c2: 1.31, n: 1 });
} else if (O.forma === "U") {
S.push({ nome: "mesas (AL)", b: O.bf, t: O.tf, lim: 0.56 * R, c1: 0.22, c2: 1.49, n: 2 });
S.push({ nome: "alma (AA)", b: O.d - 2 * O.tf, t: O.tw, lim: 1.49 * R, c1: 0.18, c2: 1.31, n: 1 });
} else if (O.forma === "L" || O.forma === "2L") {
S.push({ nome: "aba maior (AL)", b: Math.max(h(O.a, 0), h(O.b, 0)), t: O.t, lim: 0.45 * R, c1: 0.22, c2: 1.49, n: 1 });
S.push({ nome: "aba menor (AL)", b: Math.min(h(O.a, 0), h(O.b, 0)), t: O.t, lim: 0.45 * R, c1: 0.22, c2: 1.49, n: 1 });
} else if (O.forma === "tubo-ret") {
S.push({ nome: "paredes maiores (tubo)", b: h(O.hPlana, O.h - 3 * O.t), t: O.t, lim: 1.40 * R, c1: 0.20, c2: 1.38, n: 2 });
S.push({ nome: "paredes menores (tubo)", b: h(O.bPlana, O.b - 3 * O.t), t: O.t, lim: 1.40 * R, c1: 0.20, c2: 1.38, n: 2 });
}
return S;
}
function u(O, P) { return O && (O.forma === "tubo-ret" || O.forma === "tubo-circ") && !!P && (P.conformadoFrio === true || /8261/.test(String(P.id || "") + String(P.norma || ""))); }
function v(O, P, Q, R) { var S = (O / P) / (0.95 * Math.sqrt(4 * Q / R)); return { lp: S, bef: S <= 0.673 ? O : Math.max(0, Math.min(O, O * (1 - 0.22 / S) / S)) }; }
function w(O, P, Q) {
var R = [], S = O.A;
[["paredes maiores", h(O.hPlana, O.h - 3 * O.t)], ["paredes menores", h(O.bPlana, O.b - 3 * O.t)]].forEach(function (T) {
var U = v(T[1], O.t, Q, P); S -= 2 * (T[1] - U.bef) * O.t;
R.push({ rotulo: "Largura efetiva (NBR 14762:2010, 9.2.2) — " + T[0] + ": b/t = " + k(T[1] / O.t, 2), formula: "λp = (b/t)/(0,95·√(4E/σ)), σ = χ·fy = " + k(P, 1) + " MPa", valor: "λp = " + k(U.lp, 3) + " → bef = " + k(U.bef, 1) + " mm (de " + k(T[1], 1) + ")" });
});
return { Aef: S, passos: R };
}
function x(O, P, Q, R) {
var S = [], T = O.A;
if (O.forma === "tubo-circ") {
var U = O.D / O.t, V = 0.11 * Q / P, W = 0.45 * Q / P;
if (U > V) T = Math.min(1, 0.038 * Q / (P * U) + 2 / 3) * O.A;
S.push({ rotulo: "Tubo circular: D/t = " + k(U, 1), formula: "Aef = [0,038·E/(fy·D/t) + 2/3]·Ag quando D/t > 0,11·E/fy (= " + k(V, 1) + ")", valor: "Aef/Ag = " + k(T / O.A, 3), extra: U > W ? "⚠ D/t > 0,45·E/fy: fora do campo da norma" : "" });
return { Aef: T, passos: S };
}
t(O, P, Q).forEach(function (X) {
var Y = X.b / X.t, Z = X.lim / Math.sqrt(R), _ = X.b;
if (Y > Z) {
var $ = Math.pow(X.c2 * X.lim / Y, 2) * P, aa = Math.sqrt($ / (R * P));
_ = Math.max(0, Math.min(X.b, X.b * (1 - X.c1 * aa) * aa));
T -= X.n * (X.b - _) * X.t;
}
S.push({ rotulo: "Largura efetiva — " + X.nome + ": b/t = " + k(Y, 2), formula: "(b/t)lim/√χ = " + k(X.lim, 2) + "/√" + k(R, 3) + " = " + k(Z, 2), valor: Y > Z ? "bef = " + k(_, 1) + " mm (de " + k(X.b, 1) + ")" : "bef = b (elemento não esbelto)" });
});
return { Aef: T, passos: S };
}
function y(O, P, Q, R, S, T, U) {
if (U === "2008" && !S.umaAba) return z(O, P, Q, R, S);
var V = (U || e()) === "2008";
var W = n(), X = P.fy, Y = S.Lx * 1000, Z = S.Ly * 1000, _ = h(S.Lz, S.Ly) * 1000, $ = [], aa = [];
var ba = s(O, Q, R, Y, Z, _);
var ca = null;
if (O.forma === "L" && S.umaAba) {
var da = Math.max(Y, Z), ea = h(O.rx, Math.sqrt(O.Ix / O.A)), fa = da / ea, ga = fa <= 80 ? 72 + 0.75 * fa : 32 + 1.25 * fa;
ca = { l1: fa, keq: ga };
ba = { Ne: l * l * Q * O.A / (ga * ga), Nex: null, Ney: null, Nez: null, modo: "esbeltez equivalente 5.3.4.4" };
$.push({ rotulo: "Cantoneira simples ligada por uma aba (NBR 8800, 5.3.4.4)", formula: fa <= 80 ? "K·L/r = 72 + 0,75·L/rx1" : "K·L/r = 32 + 1,25·L/rx1", valor: k(ga, 1), extra: "L/rx1 = " + k(da, 0) + "/" + k(ea, 2) + " = " + k(fa, 1) + (ga > 200 ? " — ⚠ acima de 200" : "") });
}
var ha = Math.sqrt(O.A * X / ba.Ne), ia = ha <= 1.5 ? Math.pow(0.658, ha * ha) : 0.877 / (ha * ha);
var ja = u(O, P) && O.forma === "tubo-ret", ka = ja ? 1.20 : W.a1, la = null;
var ma;
if (ja) ma = w(O, ia * X, Q);
else if (V) {
la = r(O, X, Q, X);
if (la.Qa < 1 && b.sigmaQa2008 !== "fy") la = r(O, X, Q, ia * X);
ha = Math.sqrt(la.Q * O.A * X / ba.Ne); ia = ha <= 1.5 ? Math.pow(0.658, ha * ha) : 0.877 / (ha * ha);
ma = { Aef: la.Q * O.A, passos: la.passos.concat([{ rotulo: "Fator de redução total (Anexo F)", formula: "Q = Qs·Qa", valor: k(la.Q, 3), extra: "Qs = " + k(la.Qs, 3) + "; Qa = " + k(la.Qa, 3) }]) };
} else ma = x(O, X, Q, ia);
var na = ia * ma.Aef * X / ka;
if (ja) aa.push("Tubo com costura conformado a frio (" + (P.id || "NBR 8261") + "): compressão pela NBR 14762:2010, 9.7.2 (largura efetiva 9.2.2, γ = 1,20).");
var oa = Math.max(Y / h(O.rx, Math.sqrt(O.Ix / O.A)), Z / h(O.ry, Math.sqrt(O.Iy / O.A)));
if (O.forma === "L" && O.rz && !ca) oa = Math.max(oa, Math.min(Y, Z) / O.rz);
if (ca) oa = Math.max(ca.keq, Math.max(Y, Z) / h(O.rz, 1e9));
var pa = null;
if (O.forma === "2L" && h(O.rz1, 0) > 0) {
var qa = 0.5 * oa * O.rz1, ra = Math.max(Y, Z), sa = Math.max(0, Math.ceil(ra / qa - 1e-9) - 1);
pa = { lmax: qa, n: sa, L: ra };
$.push({ rotulo: "Chapas espaçadoras (NBR 8800, 5.3.4.2)", formula: "ℓ/rz1 ≤ ½·λ da barra → ℓ ≤ ½·" + k(oa, 0) + "·" + k(O.rz1, 1), valor: sa + " chapa(s) espaçadora(s) (ℓ ≤ " + k(qa, 0) + " mm em " + k(ra, 0) + " mm)" });
}
$.push({ rotulo: "Comprimentos de flambagem (K = 1: análise de 2ª ordem com imperfeições)", valor: "Lx = " + k(Y / 1000, 2) + " m; Ly = " + k(Z / 1000, 2) + " m; Lz = " + k(_ / 1000, 2) + " m" });
$.push({ rotulo: "Força de flambagem elástica Ne (Anexo E) — modo " + ba.modo, formula: "Nex = π²·E·Ix/Lx²; Ney = π²·E·Iy/Ly²" + (ba.Nez != null ? "; Nez = [π²·E·Cw/Lz² + G·J]/r0²" : ""), valor: k(ba.Ne / 1000, 1) + " kN", extra: "Nex = " + k(ba.Nex / 1000, 1) + "; Ney = " + k(ba.Ney / 1000, 1) + (ba.Nez != null ? "; Nez = " + k(ba.Nez / 1000, 1) : "") + " kN" });
$.push(V && !ja ? { rotulo: "Índice de esbeltez reduzido (NBR 8800:2008, 5.3.3.2)", formula: "λ0 = √(Q·Ag·fy/Ne)", valor: k(ha, 3) }
: { rotulo: "Índice de esbeltez reduzido (NBR 8800:2024: sem o fator Q)", formula: "λ0 = √(Ag·fy/Ne)", valor: k(ha, 3) });
$.push({ rotulo: "Fator de redução χ", formula: ha <= 1.5 ? "χ = 0,658^(λ0²)" : "χ = 0,877/λ0²", valor: k(ia, 3) });
ma.passos.forEach(function (ta) { $.push(ta); });
if (!(V && !ja)) $.push({ rotulo: "Área efetiva", formula: "Aef = Ag − Σ(b − bef)·t", valor: k(ma.Aef, 0) + " mm²", extra: "Ag = " + k(O.A, 0) + " mm²" });
$.push({ rotulo: "Força axial resistente de cálculo" + (ja ? " (NBR 14762:2010, 9.7.2)" : ""), formula: ja ? "Nc,Rd = χ·Aef·fy/γ, γ = 1,20" : V ? "Nc,Rd = χ·Q·Ag·fy/γa1" : "Nc,Rd = χ·Aef·fy/γa1", valor: k(na / 1000, 1) + " kN" });
$.push({ rotulo: V ? "Índice de esbeltez KL/r (NBR 8800:2008, 5.3.4.1: não superior a 200)" : "Índice de esbeltez KL/r (recomendado ≤ 200 — 5.3.7.1 da 2024)", valor: k(oa, 0), extra: oa > 200 ? "⚠ acima de 200" : "ok" });
if (oa > 200) aa.push("Esbeltez " + k(oa, 0) + " > 200 na compressão (NBR 8800).");
return { NRd: na / 1000, passos: $, avisos: aa, chi: ia, Q: ma.Aef / O.A, Qs: la ? la.Qs : null, Qa: la ? la.Qa : null, l0: ha, Aef: ma.Aef, esbeltez: oa, Ne: ba.Ne / 1000, modo: ba.modo, espacadores: pa, eqL: ca, edicao: ja ? "NBR 14762:2010" : (V ? "NBR 8800:2008" : "NBR 8800:2024") };
}
function z(O, P, Q, R, S) {
var T = n(), U = P.fy, V = S.Lx * 1000, W = S.Ly * 1000, X = h(S.Lz, S.Ly) * 1000;
var Y = s(O, Q, R, V, W, X), Z = r(O, U, Q, U);
if (Z.Qa < 1 && b.sigmaQa2008 !== "fy") {
var _ = Math.sqrt(O.A * U / Y.Ne), $ = _ <= 1.5 ? Math.pow(0.658, _ * _) : 0.877 / (_ * _);
Z = r(O, U, Q, $ * U);
}
var aa = Math.sqrt(Z.Q * O.A * U / Y.Ne), ba = aa <= 1.5 ? Math.pow(0.658, aa * aa) : 0.877 / (aa * aa);
return { NRd: ba * Z.Q * O.A * U / T.a1 / 1000, chi: ba, Q: Z.Q, Qs: Z.Qs, Qa: Z.Qa, l0: aa, Ne: Y.Ne / 1000, modo: Y.modo, passos: Z.passos, avisos: [] };
}
function A(O, P, Q, R, S) {
var T = n(), U = [], V = [];
var W = O.A * Math.min(1, h(Q && Q.An_Ag, 1)), X = Math.min(1, h(Q && Q.Ct, 1)), Y = X * W;
var Z = O.A * P.fy / T.a1, _ = Y * P.fu / T.a2;
if (O.forma === "circ") {
var $ = 0.75 * O.A; _ = $ * P.fu / T.a2;
U.push({ rotulo: "Escoamento da seção bruta (5.2.2 a)", formula: "Nt,Rd = Ag·fy/γa1", valor: k(Z / 1000, 1) + " kN" });
U.push({ rotulo: "Ruptura da parte rosqueada (6.3.3.1)", formula: "Nt,Rd = 0,75·Ab·fu/γa2", valor: k(_ / 1000, 1) + " kN" });
} else {
U.push({ rotulo: "Escoamento da seção bruta (5.2.2 a)", formula: "Nt,Rd = Ag·fy/γa1", valor: k(Z / 1000, 1) + " kN" });
U.push({ rotulo: "Ruptura da seção líquida efetiva (5.2.2 b)", formula: "Nt,Rd = Ae·fu/γa2; Ae = Ct·An", valor: k(_ / 1000, 1) + " kN", extra: "Ct = " + k(X, 2) + "; An/Ag = " + k(W / O.A, 3) });
var aa = Q && Q.flambagem, ba = h(O.rx, Math.sqrt(O.Ix / O.A)), ca = h(O.ry, Math.sqrt(O.Iy / O.A));
var da = aa ? Math.max(h(aa.Lx, S) * 1000 / ba, h(aa.Ly, S) * 1000 / ca) : S * 1000 / Math.min(ba, ca, h(O.rz, 1e9));
if (R !== "tirante" && da > 300) V.push("Esbeltez (comprimento destravado / r) = " + k(da, 0) + " > 300 na tração (NBR 8800, 5.2.8).");
}
return { NRd: Math.min(Z, _) / 1000, passos: U, avisos: V };
}
function B(O, P, Q, R, S, T, U) {
var V = n(), W = P.fy, X = 0.3 * W, Y = [];
if (U === "y") {
var Z = Math.min(h(O.Zy, 1.5 * O.Wy) * W, 1.5 * O.Wy * W), _ = O.bf / (2 * O.tf), $ = 0.38 * Math.sqrt(Q / W);
var aa = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt((O.soldado ? O.d - 2 * O.tf : O.h) / O.tw)));
var ba = O.soldado ? 0.95 * Math.sqrt(aa * Q / (W - X)) : 0.83 * Math.sqrt(Q / (W - X)), ca = (W - X) * O.Wy, da;
if (_ <= $) da = Z; else if (_ <= ba) da = Z - (Z - ca) * (_ - $) / (ba - $); else da = (O.soldado ? 0.90 * Q * aa : 0.69 * Q) * O.Wy / (_ * _);
Y.push({ rotulo: "Flexão em torno do eixo de menor inércia — FLM (Anexo G)", formula: "λ = bf/(2tf) = " + k(_, 2) + "; λp = " + k($, 2) + "; λr = " + k(ba, 2), valor: "MRd,y = " + k(da / V.a1 / 1e6, 2) + " kN·m" });
return { MRd: da / V.a1 / 1e6, passos: Y };
}
var ea = h(O.Wx, 2 * O.Ix / O.d), fa = Math.min(h(O.Zx, 1.12 * ea) * W, 1.5 * ea * W), ga = (W - X) * ea;
var ha = S / O.ry, ia = 1.76 * Math.sqrt(Q / W), ja = (W - X) * ea / (Q * O.J);
var ka = 1.38 * Math.sqrt(O.Iy * O.J) / (O.ry * O.J * ja) * Math.sqrt(1 + Math.sqrt(1 + 27 * O.Cw * ja * ja / O.Iy));
var la = T * l * l * Q * O.Iy / (S * S) * Math.sqrt(O.Cw / O.Iy * (1 + 0.039 * O.J * S * S / O.Cw));
var ma;
var na = g(), oa = na ? T : 1;
if (ha <= ia) ma = fa; else if (ha <= ka) ma = Math.min(fa, oa * (fa - (fa - ga) * (ha - ia) / (ka - ia))); else ma = Math.min(fa, la);
if (ha > ia && ha <= ka && !na) ma = Math.max(ma, Math.min(fa, la, ga));
Y.push({ rotulo: na ? "FLT — flambagem lateral com torção (NBR 8800:2008, Anexo G: MRk = Cb·[Mpl − (Mpl − Mr)·(λ − λp)/(λr − λp)] ≤ Mpl; Mcr com Cb)" : "FLT — flambagem lateral com torção (Anexo G; Cb só na faixa elástica, a favor da segurança — ver nota)", formula: "λ = Lb/ry = " + k(ha, 1) + "; λp = 1,76·√(E/fy) = " + k(ia, 1) + "; λr = " + k(ka, 1) + "; Cb = " + k(T, 2) + (ha > ka ? "; Mcr = " + k(la / 1e6, 1) + " kN·m" : ""), valor: "MRk = " + k(ma / 1e6, 2) + " kN·m", extra: "Lb = " + k(S / 1000, 2) + " m" });
var pa = O.forma === "U" ? O.bf / O.tf : O.bf / (2 * O.tf), qa = 0.38 * Math.sqrt(Q / W), ra = O.soldado ? O.d - 2 * O.tf : O.h;
var sa = Math.min(0.76, Math.max(0.35, 4 / Math.sqrt(ra / O.tw)));
var ta = O.soldado ? 0.95 * Math.sqrt(sa * Q / (W - X)) : 0.83 * Math.sqrt(Q / (W - X)), ua;
if (pa <= qa) ua = fa; else if (pa <= ta) ua = fa - (fa - ga) * (pa - qa) / (ta - qa); else ua = (O.soldado ? 0.90 * Q * sa : 0.69 * Q) * ea / (pa * pa);
Y.push({ rotulo: "FLM — flambagem local da mesa comprimida", formula: (O.forma === "U" ? "λ = bf/tf = " : "λ = bf/(2tf) = ") + k(pa, 2) + "; λp = " + k(qa, 2) + "; λr = " + k(ta, 2), valor: "MRk = " + k(ua / 1e6, 2) + " kN·m" });
var va = ra / O.tw, wa = 3.76 * Math.sqrt(Q / W), xa = 5.70 * Math.sqrt(Q / W), ya, za = null;
if (va <= wa) ya = fa; else if (va <= xa) ya = fa - (fa - W * ea) * (va - wa) / (xa - wa); else { ya = W * ea; za = "Alma esbelta (h/tw = " + k(va, 1) + " > λr = " + k(xa, 1) + "): viga de alma esbelta — Anexo H, não coberto; trocar o perfil."; }
Y.push({ rotulo: "FLA — flambagem local da alma", formula: "λ = h/tw = " + k(va, 2) + "; λp = 3,76·√(E/fy) = " + k(wa, 2) + "; λr = 5,70·√(E/fy) = " + k(xa, 2), valor: "MRk = " + k(ya / 1e6, 2) + " kN·m" });
var Aa = Math.min(ma, ua, ya, 1.5 * ea * W), Ba = Aa / V.a1;
Y.push({ rotulo: "Momento resistente de cálculo", formula: "MRd = min(FLT, FLM, FLA)/γa1 ≤ 1,5·W·fy/γa1", valor: k(Ba / 1e6, 2) + " kN·m" });
return { MRd: Ba / 1e6, passos: Y, aviso: za, lam: ha, lp: ia, lr: ka, Mcr: la / 1e6 };
}
function C(O, P, Q, R, S, T) {
if (u(O, P)) return D(O, P, Q, T);
var U = n(), V = P.fy, W = [];
var X = T === "y" ? O.Wy : O.Wx, Y = T === "y" ? O.Zy : O.Zx, Z = Math.min(Y * V, 1.5 * X * V);
var _ = (T === "y" ? h(O.hPlana, O.h - 3 * O.t) : h(O.bPlana, O.b - 3 * O.t)) / O.t, $ = (T === "y" ? h(O.bPlana, O.b - 3 * O.t) : h(O.hPlana, O.h - 3 * O.t)) / O.t;
var aa = 1.12 * Math.sqrt(Q / V), ba = 1.40 * Math.sqrt(Q / V), ca;
if (_ <= aa) ca = Z; else if (_ <= ba) ca = Z - (Z - V * X) * (_ - aa) / (ba - aa); else { var da = q(_ * O.t, O.t, Q, V, 0.38); ca = V * X * Math.max(0.5, da / (_ * O.t)); }
var ea = 2.42 * Math.sqrt(Q / V), fa = 5.70 * Math.sqrt(Q / V), ga = $ <= ea ? Z : ($ <= fa ? Z - (Z - V * X) * ($ - ea) / (fa - ea) : V * X);
var ha = Z;
if (T !== "y" && O.h > O.b) {
var ia = O.ry, ja = R / ia, ka = Math.sqrt(O.J * O.A), la = V * X, ma = 0.13 * Q / Z * ka, na = 2.00 * Q / la * ka, oa = 2.00 * S * Q * ka / ja;
ha = ja <= ma ? Z : (ja <= na ? Math.min(Z, S * (Z - (Z - la) * (ja - ma) / (na - ma))) : Math.min(Z, oa));
W.push({ rotulo: "FLT do tubo retangular", formula: "λ = Lb/ry = " + k(ja, 1) + "; λp = " + k(ma, 1) + "; λr = " + k(na, 1), valor: "MRk = " + k(ha / 1e6, 2) + " kN·m" });
}
W.push({ rotulo: "FLM do tubo (b/t = " + k(_, 1) + "; λp = " + k(aa, 1) + "; λr = " + k(ba, 1) + ")", valor: "MRk = " + k(ca / 1e6, 2) + " kN·m" });
W.push({ rotulo: "FLA do tubo (h/t = " + k($, 1) + "; λp = " + k(ea, 1) + "; λr = " + k(fa, 1) + ")", valor: "MRk = " + k(ga / 1e6, 2) + " kN·m" });
var pa = Math.min(ha, ca, ga) / U.a1;
W.push({ rotulo: "Momento resistente de cálculo (eixo " + (T === "y" ? "y" : "x") + ")", valor: k(pa / 1e6, 2) + " kN·m" });
return { MRd: pa / 1e6, passos: W };
}
function D(O, P, Q, R) {
var S = P.fy, T = [], U = R === "y" ? O.Iy : O.Ix, V = R === "y" ? O.b : O.h, W = R === "y" ? h(O.hPlana, O.h - 3 * O.t) : h(O.bPlana, O.b - 3 * O.t);
var X = v(W, O.t, Q, S), Y = (W - X.bef) * O.t, Z = V / 2 - O.t / 2, _ = Y > 0 ? Y * Z / (O.A - Y) : 0;
var $ = U - Y * Z * Z - (O.A - Y) * _ * _, aa = $ / (V / 2 + _), ba = aa * S / 1.10;
T.push({ rotulo: "Mesa comprimida (NBR 14762:2010, 9.2.2): b/t = " + k(W / O.t, 2), formula: "λp = (b/t)/(0,95·√(4E/fy))", valor: "λp = " + k(X.lp, 3) + " → bef = " + k(X.bef, 1) + " mm" });
T.push({ rotulo: "Módulo efetivo", formula: "Wef = Ief/(H/2 + e)", valor: k(aa / 1000, 2) + " cm³", extra: "W bruto = " + k((R === "y" ? O.Wy : O.Wx) / 1000, 2) + " cm³" });
T.push({ rotulo: "Momento resistente de cálculo (NBR 14762:2010, 9.8.2.1)", formula: "MRd = Wef·fy/γ, γ = 1,10", valor: k(ba / 1e6, 2) + " kN·m" });
return { MRd: ba / 1e6, passos: T, aviso: null, norma: "NBR 14762:2010" };
}
function E(O, P, Q) {
var R = n(), S = P.fy, T = O.D / O.t, U = O.Wx, V = O.Zx, W;
if (T <= 0.07 * Q / S) W = Math.min(V * S, 1.5 * U * S);
else if (T <= 0.31 * Q / S) W = (0.021 * Q / T + S) * U;
else W = 0.33 * Q / T * U;
return { MRd: W / R.a1 / 1e6, passos: [{ rotulo: "Flexão do tubo circular (G.2.3)", formula: "D/t = " + k(T, 1) + " (limites 0,07·E/fy = " + k(0.07 * Q / S, 1) + " e 0,31·E/fy = " + k(0.31 * Q / S, 1) + ")", valor: "MRd = " + k(W / R.a1 / 1e6, 2) + " kN·m" }] };
}
function F(O, P, Q) {
var R = n(), S = Q === "y" ? O.Wy : O.Wx;
return { MRd: P.fy * S / R.a1 / 1e6, passos: [{ rotulo: "Flexão — início do escoamento (W·fy/γa1, a favor da segurança)", valor: k(P.fy * S / R.a1 / 1e6, 2) + " kN·m" }] };
}
function G(O) {
var P = O.d, Q = O.bf, R = O.tf, S = O.tw;
if (!(P > 0 && Q > 0 && R > 0 && S > 0)) return null;
var T = 2 * Q * R + (P - 2 * R) * S, U = T / 2 <= S * P ? T / (2 * P) : S + (T / 2 - S * P) / (2 * R);
function V(X, Y, Z) { if (Y <= X) return 0; var _ = function ($) { return ($ - U) * Math.abs($ - U) / 2; }; return Z * (_(Y) - _(X)) * 1; }
function W(X, Y, Z) { if (Y <= X) return 0; if (U <= X || U >= Y) return Math.abs(V(X, Y, Z)); return Math.abs(V(X, U, Z)) + Math.abs(V(U, Y, Z)); }
return W(0, S, P) + W(S, Q, 2 * R);
}
function H(O, P, Q) {
var R = n(), S = P.fy, T = 0.3 * S, U = O.Wy, V = h(O.Zy, null), W = V || G(O) || 1.5 * U, X = [];
var Y = Math.min(W * S, 1.5 * U * S), Z = (S - T) * U;
var _ = O.bf / O.tf, $ = 0.38 * Math.sqrt(Q / S), aa = 0.83 * Math.sqrt(Q / (S - T)), ba;
if (_ <= $) ba = Y; else if (_ <= aa) ba = Y - (Y - Z) * (_ - $) / (aa - $); else ba = 0.69 * Q * U / (_ * _);
var ca = h(O.h, O.d - 2 * O.tf) / O.tw, da = 1.12 * Math.sqrt(Q / S), ea = 1.40 * Math.sqrt(Q / S), fa;
if (ca <= da) fa = Y; else if (ca <= ea) fa = Y - (Y - S * U) * (ca - da) / (ea - da); else { var ga = q(ca * O.tw, O.tw, Q, S, 0.34); fa = S * U * Math.max(0.5, ga / (ca * O.tw)); }
var ha = Math.min(ba, fa) / R.a1;
X.push({ rotulo: "Momento de plastificação (eixo y)", formula: "Mpl = Zy·fy ≤ 1,50·Wy·fy (5.4.2.2)" + (V ? "" : "; Zy pela geometria do perfil = " + k(W / 1000, 2) + " cm³"), valor: k(Y / 1e6, 2) + " kN·m" });
X.push({ rotulo: "FLM — mesa do U (Tabela G.1)", formula: "λ = bf/tf = " + k(_, 2) + "; λp = 0,38·√(E/fy) = " + k($, 2) + "; λr = 0,83·√(E/(fy − σr)) = " + k(aa, 2), valor: "MRk = " + k(ba / 1e6, 2) + " kN·m" });
X.push({ rotulo: "FLA — alma do U comprimida por inteiro (Tabela G.1)", formula: "λ = h/tw = " + k(ca, 2) + "; λp = 1,12·√(E/fy) = " + k(da, 2) + "; λr = 1,40·√(E/fy) = " + k(ea, 2), valor: "MRk = " + k(fa / 1e6, 2) + " kN·m" });
X.push({ rotulo: "Momento resistente de cálculo (eixo y)", formula: "MRd = mín(FLM, FLA)/γa1", valor: k(ha / 1e6, 2) + " kN·m" });
return { MRd: ha / 1e6, passos: X };
}
function I(O, P, Q, R, S, T, U) {
if (O.forma === "U" && U === "y" && O.Wy > 0 && O.tf > 0) return H(O, P, Q);
if (O.forma === "I" || (O.forma === "U" && U !== "y")) return B(O, P, Q, R, S, T, U);
if (O.forma === "tubo-ret") return C(O, P, Q, S, T, U);
if (O.forma === "tubo-circ") return E(O, P, Q);
return F(O, P, U);
}
function J(O, P, Q, R) {
var S = n(), T = P.fy, U, V, W = 5.0, X = [];
if (O.forma === "tubo-circ") {
var Y = O.D / O.t, Z = Math.min(0.60 * T, 0.78 * Q / Math.pow(Y, 1.5)), _ = 0.5 * Z * O.A / S.a1;
return { VRd: _ / 1000, passos: [{ rotulo: "Cortante do tubo circular (5.4.3.5)", formula: "VRd = 0,5·fcr·Ag/γa1", valor: k(_ / 1000, 1) + " kN" }] };
}
if (O.forma === "circ" || O.forma === "L" || O.forma === "2L") { var $ = 0.6 * T * O.A * 0.5 / S.a1; return { VRd: $ / 1000, passos: [{ rotulo: "Cortante (seção maciça/aba — 0,6·fy·A/2/γa1, a favor da segurança)", valor: k($ / 1000, 1) + " kN" }] }; }
if (R === "y") {
if (O.forma === "tubo-ret") { U = 2 * O.b * O.t; V = h(O.bPlana, O.b - 3 * O.t) / O.t; }
else { U = 2 * O.bf * O.tf; V = O.forma === "U" ? O.bf / O.tf : O.bf / (2 * O.tf); W = 1.2; }
} else {
if (O.forma === "tubo-ret") { U = 2 * O.h * O.t; V = h(O.hPlana, O.h - 3 * O.t) / O.t; }
else { U = O.d * O.tw; V = (O.soldado ? O.d - 2 * O.tf : h(O.h, O.d - 2 * O.tf)) / O.tw; }
}
var aa = 1.10 * Math.sqrt(W * Q / T), ba = 1.37 * Math.sqrt(W * Q / T), ca = 0.60 * U * T, da;
if (V <= aa) da = ca / S.a1; else if (V <= ba) da = aa / V * ca / S.a1; else da = 1.24 * j(aa / V) * ca / S.a1;
X.push({ rotulo: "Força cortante resistente (5.4.3)" + (R === "y" ? " — plano das mesas" : ""), formula: "λ = " + k(V, 1) + "; λp = 1,10·√(kv·E/fy) = " + k(aa, 1) + "; λr = " + k(ba, 1) + "; Vpl = 0,60·Aw·fy", valor: "VRd = " + k(da / 1000, 1) + " kN", extra: "Aw = " + k(U, 0) + " mm²; kv = " + k(W, 1) });
return { VRd: da / 1000, passos: X };
}
function K(O) {
var P = Math.abs(O(0.25)), Q = Math.abs(O(0.5)), R = Math.abs(O(0.75)), S = 0;
for (var T = 0; T <= 40; T++) S = Math.max(S, Math.abs(O(T / 40)));
if (!(S > 0)) return 1;
return Math.min(3.0, 12.5 * S / (2.5 * S + 3 * P + 4 * Q + 3 * R));
}
function L(O, P, Q) {
if (!O.length) return 0; if (P <= O[0].x) return O[0][Q]; if (P >= O[O.length - 1].x) return O[O.length - 1][Q];
for (var R = 1; R < O.length; R++) if (P <= O[R].x + 1e-12) { var S = O[R - 1], T = O[R], U = (P - S.x) / Math.max(1e-12, T.x - S.x); return S[Q] + (T[Q] - S[Q]) * U; }
return 0;
}
function M(O) {
var P = O.secao, Q = O.aco, R = m(), S = R ? R.CONST.E : 200000, T = R ? R.CONST.G : 77000;
if (!P || !Q || !(Q.fy > 0)) return { ok: false, motivo: "Seção ou aço ausente." };
var U = h(O.L, 0), V = O.flambagem || { Lx: U, Ly: U, Lz: U };
var W = {}, X = [], Y = [], Z = { razao: 0 };
i(O.estacoes).forEach(function (qa) { (W[qa.comb || "?"] = W[qa.comb || "?"] || []).push(qa); });
var _ = i(O.estacoes).some(function (qa) { return Math.abs(qa.N) > 1e-6; });
var $ = null, aa = null;
var ba = 0, ca = 0; i(O.estacoes).forEach(function (qa) { if (qa.N < ba) ba = qa.N; if (qa.N > ca) ca = qa.N; });
if (ba < -1e-6 && O.papel !== "tirante") $ = y(P, Q, S, T, V, O.papel);
if (ca > 1e-6 || O.papel === "tirante") { var da = {}; Object.keys(O.ligacao || {}).forEach(function (qa) { da[qa] = O.ligacao[qa]; }); da.flambagem = O.flambagem; aa = A(P, Q, da, O.papel, U); }
if ($) X = X.concat($.avisos);
if (aa) X = X.concat(aa.avisos);
var ea = !(P.forma === "circ" || O.papel === "tirante" || O.papel === "contravento");
function fa(qa) { var ra = [0, U].concat(i(qa)).filter(function (ua) { return ua >= -1e-9 && ua <= U + 1e-9; }).sort(function (ua, va) { return ua - va; }), sa = []; for (var ta = 0; ta + 1 < ra.length; ta++) if (ra[ta + 1] - ra[ta] > 1e-6) sa.push([ra[ta], ra[ta + 1]]); return sa; }
var ga = O.travamentos || {}, ha = fa(ga.mais), ia = fa(ga.menos);
var ja = {};
function ka(qa, ra, sa) {
var ta = (ra >= 0 ? ha : ia).filter(function (xa) { return qa >= xa[0] - 1e-9 && qa <= xa[1] + 1e-9; })[0] || [0, U];
var ua = 1;
if (O.cb == null || O.cb === "auto") ua = K(function (xa) { var ya = L(sa, ta[0] + xa * (ta[1] - ta[0]), "Mz"); return (ra >= 0 ? Math.max(0, ya) : Math.max(0, -ya)); });
else ua = h(O.cb, 1);
var va = (ra >= 0 ? "+" : "-") + ta[0].toFixed(3) + "-" + ta[1].toFixed(3) + "-" + ua.toFixed(3);
if (!ja[va]) { var wa = I(P, Q, S, T, (ta[1] - ta[0]) * 1000, ua, "x"); wa.trecho = ta; wa.cb = ua; wa.mesa = ra >= 0 ? "+y" : "−y"; ja[va] = wa; }
return ja[va];
}
var la = ea ? I(P, Q, S, T, Math.max(1, V.Ly * 1000), 1, "y") : null;
var ma = ea ? J(P, Q, S, "x") : null, na = ea ? J(P, Q, S, "y") : null;
Object.keys(W).forEach(function (qa) {
var ra = W[qa].slice().sort(function (sa, ta) { return sa.x - ta.x; });
ra.forEach(function (sa) {
var ta = sa.N, ua = sa.Mz || 0, va = sa.My || 0, wa, xa;
var ya = ta < 0 ? ($ ? $.NRd : null) : (aa ? aa.NRd : null);
var za = ea && Math.abs(ua) > 1e-9 ? ka(sa.x, ua >= 0 ? 1 : -1, ra) : null;
var Aa = ya ? Math.abs(ta) / ya : 0, Ba = za ? Math.abs(ua) / za.MRd : 0, Ca = la && Math.abs(va) > 1e-9 ? Math.abs(va) / la.MRd : 0;
if (Aa >= 0.2) { wa = Aa + 8 / 9 * (Ba + Ca); xa = "NSd/NRd + 8/9·(Mx,Sd/Mx,Rd + My,Sd/My,Rd)"; }
else { wa = Aa / 2 + Ba + Ca; xa = "NSd/(2·NRd) + (Mx,Sd/Mx,Rd + My,Sd/My,Rd)"; }
if (!ea) { wa = Aa; xa = "NSd/NRd"; }
var Da = ma ? Math.abs(sa.Vy || 0) / ma.VRd : 0, Ea = na ? Math.abs(sa.Vz || 0) / na.VRd : 0;
var Fa = Math.max(wa, Da, Ea);
if (Fa > Z.razao) Z = { razao: Fa, comb: qa, x: sa.x, N: ta, Mz: ua, My: va, Vy: sa.Vy, Vz: sa.Vz, rN: Aa, rMz: Ba, rMy: Ca, rV: Math.max(Da, Ea), formula: wa >= Math.max(Da, Ea) ? xa : "VSd/VRd", NRd: ya, MRdz: za ? za.MRd : null, flt: za, MRdy: la ? la.MRd : null };
});
});
if ($) Y.push({ nome: "Compressão", item: $.edicao === "NBR 8800:2008" ? "NBR 8800:2008, 5.3 e Anexos E e F (fator Q)" : $.edicao === "NBR 14762:2010" ? "NBR 14762:2010, 9.7.2" : "NBR 8800:2024, 5.3 e Anexo E (área efetiva)", passos: $.passos, resistencia: $.NRd, unidade: "kN", solicitante: Math.abs(ba), razao: Math.abs(ba) / $.NRd });
if (aa) Y.push({ nome: "Tração", item: f() + ", 5.2", passos: aa.passos, resistencia: aa.NRd, unidade: "kN", solicitante: ca, razao: ca / aa.NRd });
if (Z.flt) Y.push({ nome: "Flexão em torno do eixo de maior inércia (mesa " + Z.flt.mesa + " comprimida, trecho " + k(Z.flt.trecho[0], 2) + "–" + k(Z.flt.trecho[1], 2) + " m)", item: f() + ", 5.4 e Anexo G", passos: Z.flt.passos, resistencia: Z.flt.MRd, unidade: "kN·m", solicitante: Math.abs(Z.Mz), razao: Math.abs(Z.Mz) / Z.flt.MRd });
if (la && Math.abs(h(Z.My, 0)) > 1e-6) Y.push({ nome: "Flexão em torno do eixo de menor inércia", item: f() + ", Anexo G", passos: la.passos, resistencia: la.MRd, unidade: "kN·m", solicitante: Math.abs(Z.My), razao: Math.abs(Z.My) / la.MRd });
if (ma) Y.push({ nome: "Cortante", item: f() + ", 5.4.3", passos: ma.passos, resistencia: ma.VRd, unidade: "kN", solicitante: Math.abs(h(Z.Vy, 0)), razao: Math.abs(h(Z.Vy, 0)) / ma.VRd });
if (ea && _) Y.push({ nome: "Força axial + momentos (interação)", item: f() + ", 5.5.1.2", passos: [{ rotulo: "Situação que governa: combinação " + Z.comb + ", x = " + k(Z.x, 2) + " m", formula: Z.formula, valor: k(Z.razao, 3), extra: "N = " + k(Z.N, 1) + " kN; Mx = " + k(Z.Mz, 2) + " kN·m; My = " + k(Z.My, 2) + " kN·m" }], resistencia: 1, unidade: "", solicitante: Z.razao, razao: Z.razao });
if (Z.flt && Z.flt.aviso) X.push(Z.flt.aviso);
var oa = Math.max.apply(null, [Z.razao].concat(Y.map(function (qa) { return qa.razao || 0; })));
var pa = Y.slice().sort(function (qa, ra) { return (ra.razao || 0) - (qa.razao || 0); })[0];
return { ok: oa <= 1.0 + 1e-9 && !X.some(function (qa) { return /não coberto|fora do campo/.test(qa); }), razao: oa, governante: pa ? pa.nome : null, pior: Z, verificacoes: Y, avisos: X, edicao: f() };
}
var N = { edicao: d, opcoes: b, compressao2008: z, verificarBarra: M, compressao: y, tracao: A, flexao: I, cortante: J, fatorQ: r, Ne: s, Cb: K };
try { Object.defineProperty(N, "ED", { enumerable: true, get: f }); } catch (O) { N.ED = f(); }
a.AcoDim8800 = N;
if (typeof module !== "undefined" && module.exports) module.exports = N;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
