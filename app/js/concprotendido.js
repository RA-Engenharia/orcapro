/*RA:7da7e3654ddebb6c4f86fb3608696cb8:5d8b0f90c3efd6ece6e70b1ad60fd2de*/
(function (a) {
"use strict";
function b(N, O, P) { return N + " " + (N === 1 ? O : P); }
function c(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) { } } return null; }
function d() { return c("NativCalc", "./nativcalc.js"); }
function e(N, O) { if (N == null || N === "") return O; var P = Number(String(N).replace(",", ".")); return isFinite(P) ? P : O; }
function f(N, O) { return (Math.round(N * Math.pow(10, O)) / Math.pow(10, O)).toFixed(O).replace(".", ","); }
var g = Math.PI;
var h = { "9.5": { A: 0.55, kgm: 0.441, d: 0.95 }, "12.7": { A: 0.99, kgm: 0.792, d: 1.27 }, "15.2": { A: 1.40, kgm: 1.126, d: 1.52 } };
var i = 1900, j = 1710, k = 200000, l = 500 / 1.15, m = 210000;
var n = { res: [0.4, 0.3], com: [0.6, 0.4], dep: [0.7, 0.6] };
var o = { pre: 0.77, pos: 0.74, engraxada: 0.80 };
var p = { viga: [3.0, 3.5, 4.5, 5.5], laje: [2.5, 3.0, 4.0, 5.0] };
var q = [25, 30, 35, 40];
var r = { pre: 0, pos: 0.20, engraxada: 0.05 };
function s(N, O) { return N === "pos" ? { h: Math.max(4, O), v: Math.max(5, O) } : { h: Math.max(2, 2 * O, 2.28), v: Math.max(2, 2 * O, 2.28) }; }
function t(N) {
var O = e(N.bw, 0), P = e(N.h, 0), Q = e(N.bf, 0), R = e(N.hf, 0), S = e(N.bi, 0), T = e(N.hi, 0);
if (N.tipo === "laje") return [{ b: 100, y0: 0, y1: P }];
if (N.forma === "T") return [{ b: Q, y0: 0, y1: R }, { b: O, y0: R, y1: P }];
if (N.forma === "I") return [{ b: Q, y0: 0, y1: R }, { b: O, y0: R, y1: P - T }, { b: S, y0: P - T, y1: P }];
return [{ b: O, y0: 0, y1: P }];
}
function u(N, O) {
var P = 0, Q = 0;
N.forEach(function (R) { var S = Math.min(R.y1, O) - R.y0; if (S > 0) { P += R.b * S; Q += R.b * S * (R.y0 + S / 2); } });
return { A: P, S: Q };
}
function v(N, O) {
var P = N[N.length - 1].y1, Q = u(N, P), R = Q.S / Q.A, S = 0, T = N[0].b + N[N.length - 1].b + 2 * P;
N.forEach(function (U, V) { var W = U.y1 - U.y0; S += U.b * W * W * W / 12 + U.b * W * Math.pow(U.y0 + W / 2 - R, 2); if (V) T += Math.abs(U.b - N[V - 1].b); });
if (O) T = 200;
return { A: Q.A, I: S, yt: R, yb: P - R, h: P, u: T, Wt: S / R, Wb: S / (P - R) };
}
function w(N, O) {
var P = 0.3 * Math.pow(N, 2 / 3), Q = O * 5600 * Math.sqrt(N), R = Math.min(1, 0.8 + 0.2 * N / 80);
return { fck: N, fctm: P, Eci: Q, Ecs: R * Q };
}
var x = {
phi: { "5": [4.6, 3.8, 3.9, 3.3, 2.8, 2.4, 2.0, 1.9], "30": [3.4, 3.0, 2.9, 2.6, 2.2, 2.0, 1.6, 1.5], "60": [2.9, 2.7, 2.5, 2.3, 1.9, 1.8, 1.4, 1.4] },
eps: { "5": [0.53, 0.47, 0.48, 0.43, 0.36, 0.32, 0.18, 0.15], "30": [0.44, 0.45, 0.41, 0.41, 0.33, 0.31, 0.17, 0.15], "60": [0.39, 0.43, 0.36, 0.40, 0.30, 0.31, 0.17, 0.15] }
};
function y(N, O) { var P; if (O <= N[0]) return [0, 0, 0]; for (P = 1; P < N.length; P++) if (O <= N[P]) return [P - 1, P, (O - N[P - 1]) / (N[P] - N[P - 1])]; return [N.length - 1, N.length - 1, 0]; }
function z(N, O, P, Q) {
var R = [5, 30, 60], S = y(R, O), T = y([40, 55, 75, 90], P), U = y([20, 60], Q);
function V(W) { var X = x[N][String(R[W])]; function Y(Z) { return X[2 * Z + U[0]] * (1 - U[2]) + X[2 * Z + U[1]] * U[2]; } return Y(T[0]) * (1 - T[2]) + Y(T[1]) * T[2]; }
return V(S[0]) * (1 - S[2]) + V(S[1]) * S[2];
}
function A(N) { var O = [0.5, 0.6, 0.7, 0.8], P = [0, 1.3, 2.5, 3.5], Q = y(O, N); return (P[Q[0]] * (1 - Q[2]) + P[Q[1]] * Q[2]) / 100; }
function B(N, O, P, Q, R) { return N * (1 - Math.exp(-(O * P + Q * R))); }
function C(N) {
var O = N.Pa / N.A + N.Pa * N.ep * N.ep / N.I - N.Mg * 100 * N.ep / N.I;
return N.Ep / N.Eci * Math.max(0, O) * 10;
}
function D(N) {
var O = Math.max(N.lambda, 1e-7), P = Math.sqrt(N.delta / 1000 * N.Ep / (N.sigmaPi * O)), Q = N.comp;
if (P <= Q) return { X: P, em: function (R) { return R < P ? 2 * N.sigmaPi * O * (P - R) : 0; } };
return { X: P, em: function (R) { return Math.max(0, N.delta / 1000 * N.Ep / Q + N.sigmaPi * O * (Q - 2 * R)); } };
}
function E(N, O) {
var P = i / 1.15, Q = 0.9 * P, R = Q / O;
if (N <= 0) return 0;
if (N <= R) return O * N;
return Math.min(P, Q + (P - Q) * (N - R) / (0.035 - R));
}
function F(N) {
var O = N.faixas, P = O[O.length - 1].y1, Q = N.fck / N.gc / 10, R = N.fck > 40 ? Math.pow(40 / N.fck, 1 / 3) : 1, S = 0.85 * R * Q;
var T = l / 10, U = N.As || 0, V = N.AsC || 0, W = N.d || N.dp, X = N.dC || 4, Y = N.Ap;
var Z = N.Pd / (N.Ep / 10 * Y) + (N.aderente ? (N.Pd / N.A + N.Pd * N.ep * N.ep / N.I) / (N.Ecs / 10) : 0);
function _(ja) { var ka = ja * m / 10; return ka > T ? T : (ka < -T ? -T : ka); }
function $(ja) {
var ka = Math.max(N.dp, U > 0 ? W : 0), la = 0.0035, ma = 3;
if (la * (ka - ja) / ja > 0.010) { la = 0.010 * ja / (ka - ja); ma = 2; }
var na = u(O, Math.min(P, 0.8 * ja)), oa = S * na.A;
var pa = la * (N.dp - ja) / ja, qa = (N.aderente ? E(Z + pa, N.Ep) : Math.min(E(Z, N.Ep), 0.9 * i / 1.15)) / 10;
var ra = _(la * (W - ja) / ja), sa = _(la * (ja - X) / ja);
return { N: oa + V * sa - Y * qa - U * ra, c: na, Rc: oa, sp: qa, ss: ra, sc: sa, eps: la, dEp: pa, dom: ma };
}
var aa = 1e-4, ba = (Math.max(N.dp, W)) - 1e-4, ca, da;
for (ca = 0; ca < 80; ca++) { var ea = (aa + ba) / 2; if ($(ea).N > 0) ba = ea; else aa = ea; }
var fa = (aa + ba) / 2; da = $(fa);
var ga = Y * da.sp * N.dp + U * da.ss * W - da.sc * V * X - S * da.c.S;
var ha = Y * da.sp + U * Math.max(0, da.ss), ia = ha > 0 ? (Y * da.sp * N.dp + U * Math.max(0, da.ss) * W) / ha : N.dp;
return { MRd: ga, x: fa, d: ia, xd: fa / ia, sigmaP: da.sp * 10, preAlongamento: Z, dominio: da.dom, fechou: Math.abs(da.N) < 0.01 * (Math.abs(ha) + 1) };
}
function G(N) {
var O = N.fck / N.gc / 10, P = 0.3 * Math.pow(N.fck, 2 / 3), Q = 0.7 * P / N.gc / 10;
var R = 0.27 * (1 - N.fck / 250) * O * N.bw * N.d, S = 0.6 * Q * N.bw * N.d;
var T = N.Pd * (N.W / N.A + N.ep), U = Math.min(2 * S, S * (1 + Math.max(0, T) / N.MSd));
var V = Math.max(0, N.VSd - U), W = V / (0.9 * N.d * 43.5) * 100, X = 20 * (P / 10) / 50 * N.bw;
return { VRd2: R, Vc0: S, M0: T, Vc: U, Vsw: V, Asw: W, AswMin: X };
}
function H(N) {
var O = N.tipo === "laje" ? "laje" : "viga", P = N.sistema === "pos" || N.sistema === "engraxada" ? N.sistema : "pre";
var Q = {
tipo: O, forma: O === "laje" ? "ret" : (N.forma === "T" || N.forma === "I" ? N.forma : "ret"), bw: e(N.bw, 0), h: e(N.h, 0), bf: e(N.bf, 0), hf: e(N.hf, 0), bi: e(N.bi, 0), hi: e(N.hi, 0),
L: e(N.L, 0), g2: e(N.g2, 0), q: e(N.q, 0), uso: n[N.uso] ? N.uso : "res", fck: e(N.fck, 40), aE: e(N.aE, 1), caa: Math.max(1, Math.min(4, Math.round(e(N.caa, 2)))), prefab: N.prefab === true || N.prefab === "sim",
sistema: P, cord: h[String(N.cord)] ? String(N.cord) : "12.7", n: Math.round(e(N.n, 0)), ycg: e(N.ycg, 0), cob: e(N.cob, 0), bainha: e(N.bainha, 7), ncabos: Math.round(e(N.ncabos, 0)), ancoras: e(N.ancoras, 1) === 2 ? 2 : 1,
escorr: e(N.escorr, 6), pista: e(N.pista, 0), horas: e(N.horas, 24), t0: e(N.t0, 0), umid: e(N.umid, 75), As: Math.max(0, e(N.As, 0)), AsAuto: N.As == null || N.As === "", AsSupAuto: N.AsSup == null || N.AsSup === "", AsSup: Math.max(0, e(N.AsSup, 0)), phiT: e(N.phiT, O === "laje" ? 0 : 6.3), sigmaPi: e(N.sigmaPi, 0), fckj: e(N.fckj, 0)
};
return Q;
}
function I(N) {
var O = N.tipo === "laje";
if (!(N.h > 0)) return O ? "Informe a espessura da laje." : "Informe a altura da viga.";
if (!O && !(N.bw > 0)) return "Informe a largura (alma) da viga.";
if (N.forma !== "ret" && !(N.bf > N.bw && N.hf > 0 && N.hf < N.h)) return "Informe a mesa de cima: largura maior que a alma e espessura menor que a altura.";
if (N.forma === "I" && !(N.bi > N.bw && N.hi > 0 && N.hf + N.hi < N.h)) return "Informe a mesa de baixo: largura maior que a alma, e as duas mesas menores que a altura.";
if (!(N.L >= 2 && N.L <= 60)) return "Informe o vão entre 2 e 60 m.";
if (!(N.g2 >= 0 && N.q >= 0 && N.g2 + N.q > 0)) return "Informe as cargas além do peso próprio.";
if (!(N.fck >= 25 && N.fck <= 50)) return "fck fora do intervalo do motor (C25 a C50).";
if (N.fckj && !(N.fckj >= 15 && N.fckj <= N.fck)) return "A resistência no dia da protensão (fckj) precisa ficar entre 15 MPa e o fck.";
if (!(N.aE >= 0.7 && N.aE <= 1.2)) return "O coeficiente da brita (αE) precisa ficar entre 0,7 e 1,2.";
if (N.escorr < 0 || N.pista < 0 || N.horas < 0 || N.t0 < 0 || N.cob < 0 || N.sigmaPi < 0) return "Escorregamento, pista, horas, idade, cobrimento e tensão não podem ser negativos.";
if (!(N.umid > 0 && N.umid <= 100)) return "Informe a umidade do ambiente entre 1 e 100 %.";
if (N.sistema === "pos" && !(N.bainha >= 2 && N.bainha <= 20)) return "Informe o diâmetro da bainha entre 2 e 20 cm.";
if (O && N.sistema === "pos") return "Faixa de laje: use pré-tração ou cordoalha engraxada.";
return "";
}
function J(N, O, P, Q) {
var R = N.tipo === "laje", S = t(N), T = v(S, R), U = h[N.cord], V = O * U.A, W = N.L, X = N.prefab ? 1.3 : 1.4;
var Y = N.cob || p[N.tipo][N.caa - 1], Z = N.fckj || Math.round(0.75 * N.fck), _ = w(N.fck, N.aE), $ = w(Z, N.aE);
var aa = n[N.uso], ba = N.sistema === "pre" ? (N.caa === 1 ? 1 : (N.caa === 2 ? 2 : 3)) : (N.caa <= 2 ? 1 : 2);
var ca = T.A / 1e4 * 25, da = N.g2, ea = N.q, fa = function (Gc) { return Gc * W * W / 8 * 100; };
var ga = (N.forma === "I" ? N.bi : (R ? 100 : N.bw)) - 2 * (Y + N.phiT / 10), ha = N.sistema === "pos" ? N.bainha : U.d, ia = s(N.sistema, ha);
var ja = N.sistema === "pos" ? Math.max(1, N.ncabos || 2) : O, ka = N.sistema === "pos" ? ja : O, la = Math.max(0, Math.floor((ga + ia.h) / (ha + ia.h))), ma = la ? Math.ceil(ka / la) : 99;
var na = 0, oa; for (oa = 0; oa < ka; oa++) na += Math.floor(oa / Math.max(1, la)) * (ha + ia.v); na /= ka;
var pa = Q || 1, qa = N.ycg || (Y + N.phiT / 10 + pa + ha / 2 + na + (P || 0)), ra = T.yb - qa, sa = T.h - qa;
if (!(ra > 0)) return { erro: "A armadura fica acima do centro de gravidade: aumente a altura ou informe a posição dela." };
var ta = N.sistema === "pre", ua = ta ? ra : 0, va = (ra - ua) / 100;
function wa(Gc) { return ta ? ra : ra * 4 * Gc * (W - Gc) / (W * W); }
function xa(Gc) { return ta ? 0 : 8 * va * Gc / (W * W); }
var ya = r[N.sistema], za = 0.01 * ya;
var Aa = o[N.sistema] * i, Ba = N.sigmaPi || Aa, Ca = V * Ba / 10;
var Da = N.t0 || (ta ? 5 : 7);
var Ea = [], Fa = 20; for (oa = 0; oa <= Fa; oa++) Ea.push(W * oa / Fa);
var Ga = N.pista || 50, Ha = N.ancoras === 2 ? W / 2 : W;
var Ia = ta ? 0 : ya * 8 * va / (W * W) + za;
var Ja = ta ? null : D({ delta: N.escorr, Ep: k, sigmaPi: Ba, lambda: Ia, comp: Ha });
var Ka = ta ? N.escorr / 1000 * k / Ga : 0, La = ta ? A(Ba / i) * Math.pow(N.horas / 1000, 0.15) * Ba : 0;
function Ma(Gc) { var Hc = N.ancoras === 2 ? Math.min(Gc, W - Gc) : Gc; return ta ? 0 : B(Ba, ya, xa(Hc), za, Hc); }
function Na(Gc) { return ta ? 0 : Ja.em(N.ancoras === 2 ? Math.min(Gc, W - Gc) : Gc); }
function Oa(Gc) {
var Hc = Ba - Ka - La - Ma(Gc) - Na(Gc), Ic = N.sistema === "pre" ? 1 : (ja - 1) / (2 * ja);
var Jc = ca * Gc * (W - Gc) / 2;
return Ic * C({ Pa: V * Hc / 10, A: T.A, I: T.I, ep: wa(Gc), Mg: Jc, Ep: k, Eci: $.Eci });
}
var Pa = Ea.map(function (Gc) { return Ba - Ka - La - Ma(Gc) - Na(Gc) - Oa(Gc); });
var Qa = Fa / 2, Ra = Pa[Qa];
if (!(Ra > 0)) return { erro: "As perdas imediatas consomem toda a protensão: revise o escorregamento e o comprimento da pista." };
var Sa = 2 * T.A / T.u, Ta = z("phi", Da, N.umid, Sa), Ua = z("eps", Da, N.umid, Sa) / 1000;
var Va = k / _.Eci, Wa = V / T.A, Xa = 1 + ra * ra * T.A / T.I;
function Ya(Gc, Hc) { var Ic = V * Hc / 10, Jc = wa(Gc), Kc = ca * Gc * (W - Gc) / 2 * 100; return (Ic / T.A + Ic * Jc * Jc / T.I - Kc * Jc / T.I) * 10; }
var Za = N.sistema !== "engraxada", _a, $a, ab = 2.5 * A(Ra / i);
if (Za) {
_a = Ya(W / 2, Ra);
var bb = -Math.log(1 - ab);
$a = (Ua * k + Va * Math.max(0, _a) * Ta + Ra * bb) / ((1 + bb) + (1 + 0.5 * Ta) * Va * Xa * Wa);
} else {
_a = 0; for (oa = 0; oa <= Fa; oa++) _a += Ya(Ea[oa], Pa[oa]) * (oa === 0 || oa === Fa ? 0.5 : 1); _a /= Fa;
var cb = 0; for (oa = 0; oa <= Fa; oa++) cb += (1 + wa(Ea[oa]) * wa(Ea[oa]) * T.A / T.I) * (oa === 0 || oa === Fa ? 0.5 : 1); cb /= Fa;
$a = (Ua * k + Va * Math.max(0, _a) * Ta + 0.8 * ab * Ra) / (1 + Va * Wa * cb * (1 + 0.8 * Ta));
}
var db = Ra - $a, eb = V * db / 10, fb = V * Ra / 10;
var gb = [];
function hb(Gc, Hc) { if (Hc > 1e-9) gb.push({ nome: Gc, MPa: Hc, pct: Hc / Ba * 100 }); }
hb("Escorregamento na ancoragem", ta ? Ka : Na(W / 2)); hb("Relaxação até a transferência", La); hb("Atrito", Ma(W / 2)); hb("Encurtamento elástico", Oa(W / 2)); hb("Fluência, retração e relaxação", $a);
var ib = d().novo("protendido"), jb = [];
var kb = ib.ver; ib.ver = function () { var Gc = kb.apply(ib, arguments); jb.push(Gc); return Gc; };
ib.verificacoesAtuais = function () { return jb; };
ib.norma("ABNT NBR 6118 (9, 13.4 e 17)");
ib.premissa("Sistema", N.sistema === "pre" ? "pré-tração em pista, cabos retos" : (N.sistema === "pos" ? "pós-tração com aderência, cabo parabólico" : "cordoalha engraxada (sem aderência), cabo parabólico"), "projetista");
ib.premissa("Concreto", "C" + N.fck + " (na protensão, fckj = " + f(Z, 0) + " MPa" + (N.fckj ? "" : ", adotado 0,75·fck") + "), αE " + f(N.aE, 1) + ", γc " + f(X, 1), "NBR 6118");
ib.premissa("Cordoalha", "CP-190 RB " + f(Number(N.cord), 1) + " mm, área " + f(U.A, 2) + " cm², Ep 200 GPa", "catálogo (área mínima)");
ib.premissa("Ações", "peso próprio " + f(ca, 2) + " kN/m; ψ1 " + f(aa[0], 1) + " / ψ2 " + f(aa[1], 1) + "; γg = γq = 1,4", "NBR 6118 Tabela 11.2");
ib.premissa("Nível de protensão", "nível " + ba + " (CAA " + ["I", "II", "III", "IV"][N.caa - 1] + ")", "NBR 6118 Tabela 13.4");
ib.premissa("Ambiente", "umidade " + f(N.umid, 0) + " %, protensão aos " + f(Da, 0) + " dias: φ = " + f(Ta, 2) + ", retração " + f(Ua * 1000, 2) + " ‰", "NBR 6118 Tabela 8.1");
if (ta) { ib.premissa("Pista", f(Ga, 0) + " m, escorregamento " + f(N.escorr, 0) + " mm", N.pista ? "projetista" : "adotado"); if (!N.pista) ib.pendencia("Informar o comprimento da pista da fábrica (adotado 50 m)."); }
else ib.premissa("Cabos", b(ja, "cabo", "cabos") + ", até " + b(Math.ceil(O / ja), "cordoalha", "cordoalhas") + " por bainha de " + f(N.bainha, 1) + " cm (o fabricante da ancoragem confirma o diâmetro), estirados " + (N.ancoras === 2 ? "pelas duas pontas" : "por uma ponta") + ", μ " + f(ya, 2) + ", k " + f(za, 4) + " /m, encunhamento " + f(N.escorr, 0) + " mm", "fonte; o fabricante da ancoragem confirma");
ib.ver("fck mínimo do protendido na classe de agressividade", q[N.caa - 1], N.fck, "MPa", { norma: "NBR 6118", item: "Tabela 7.1" });
ib.ver("Tensão no estiramento σpi", Ba, Aa, "MPa", { norma: "NBR 6118", item: "9.6.1.2" });
var lb = Math.max.apply(null, Pa);
ib.ver("Tensão após as perdas imediatas σp0", lb, 0.74 * i, "MPa", { norma: "NBR 6118", item: "9.6.1.2.2" });
function mb(Gc, Hc, Ic, Jc) { Jc = Jc || T; return { t: (-Gc / Jc.A + Gc * Hc * Jc.yt / Jc.I - Ic * Jc.yt / Jc.I) * 10, b: (-Gc / Jc.A - Gc * Hc * Jc.yb / Jc.I + Ic * Jc.yb / Jc.I) * 10 }; }
function nb(Gc) {
if (N.sistema !== "pos") return T;
var Hc = ja * g * ha * ha / 4, Ic = T.A - Hc, Jc = Hc * Gc / Ic, Kc = T.I - Hc * Gc * Gc - Ic * Jc * Jc;
return { A: Ic, I: Kc, yt: T.yt - Jc, yb: T.yb + Jc, de: Jc };
}
var ob = 0.7 * Z, pb = 1.2 * $.fctm, qb = 0, rb = [];
[{ x: W / 2, i: Qa, nome: "meio do vão" }, { x: 0, i: 0, nome: "apoio" }].forEach(function (Gc) {
var Hc = 1.1 * V * Pa[Gc.i] / 10, Ic = nb(wa(Gc.x)), Jc = mb(Hc, wa(Gc.x) + (Ic.de || 0), ca * Gc.x * (W - Gc.x) / 2 * 100, Ic);
rb.push({ onde: Gc.nome, topo: Jc.t, base: Jc.b });
var Kc = Math.max(-Jc.t, -Jc.b, 0), Lc = Math.max(Jc.t, Jc.b, 0);
ib.ver("Ato da protensão, " + Gc.nome + ": compressão", Kc, ob, "MPa", { norma: "NBR 6118", item: "17.2.4.3.2" });
ib.ver("Ato da protensão, " + Gc.nome + ": tração", Lc, pb, "MPa", { norma: "NBR 6118", item: "17.2.4.3.2" });
if (Lc > 1e-6) {
var Mc = Jc.t > Jc.b, Nc = T.h * Lc / (Lc - Math.min(Jc.t, Jc.b)), Oc = 0, Pc, Qc = 60;
for (Pc = 0; Pc < Qc; Pc++) { var Rc = (Pc + 0.5) * Nc / Qc, Sc = Mc ? Rc : T.h - Rc, Tc = 0; S.forEach(function (Vc) { if (Sc >= Vc.y0 && Sc < Vc.y1) Tc = Vc.b; }); Oc += Lc * (1 - Rc / Nc) / 10 * Tc * Nc / Qc; }
var Uc = Oc / 25; if (Mc && Uc > qb) qb = Uc;
if (!Mc) ib.pendencia("Tração na base no ato (" + Gc.nome + "): dispor " + f(Uc, 2) + " cm² na face inferior.");
}
});
if (qb > 0) ib.ver("Armadura de cima para a tração no ato", qb, N.AsSup > 0 ? N.AsSup : qb, "cm²", { norma: "NBR 6118", item: "17.2.4.3.2-c", obs: N.AsSup > 0 ? "" : "adotada a necessária" });
var sb = fa(ca + da), tb = fa(ea), ub = { qp: sb + aa[1] * tb, freq: sb + aa[0] * tb, rara: sb + tb }, vb = {};
Object.keys(ub).forEach(function (Gc) { vb[Gc] = mb(eb, ra, ub[Gc]); });
var wb = 0.7 * _.fctm, xb = { qp: "quase permanente", freq: "frequente", rara: "rara" };
function yb(Gc, Hc) { ib.ver("Compressão em serviço, comb. " + xb[Gc], Math.max(0, -vb[Gc].t, -vb[Gc].b), Hc * N.fck, "MPa", { norma: "NBR 6118", item: "17.2.4.4.1" }); }
function zb(Gc, Hc, Ic) { ib.ver(Gc + ", comb. " + xb[Hc] + " (tração)", Math.max(0, vb[Hc].b, vb[Hc].t), Ic, "MPa", { norma: "NBR 6118", item: "13.4.2 e 17.2.4.4.2" }); }
yb("qp", 0.45); yb("freq", 0.6);
if (ba === 3) { yb("rara", 0.6); zb("ELS-F", "rara", wb); zb("ELS-D", "freq", 0); }
else if (ba === 2) { zb("ELS-F", "freq", wb); zb("ELS-D", "qp", 0); }
else {
zb("ELS-W (sem fissura)", "freq", wb);
ib.premissa("Fissuração no nível 1", "o motor exige seção sem fissura na combinação frequente (wk = 0 ≤ 0,2 mm)", "OrçaPRO, a favor da segurança");
}
var Ab = T.h - (Y + N.phiT / 10 + 0.63), Bb = 0.9 * eb, Cb = 1.4 * (sb + tb), Db = 0.8 * T.Wb * 1.3 * _.fctm / 10;
var Eb = Math.max(N.AsSup, qb), Fb = N.As;
function Gb(Gc) { return F({ faixas: S, A: T.A, I: T.I, ep: ra, dp: sa, Ap: V, Pd: Bb, Ep: k, Ecs: _.Ecs, fck: N.fck, gc: X, As: Gc, d: Ab, AsC: Eb, dC: Y + N.phiT / 10 + 0.63, aderente: Za }); }
var Hb = Gb(Fb), Ib = Math.max(Cb, Db);
if (N.AsAuto && Hb.MRd < Ib && Gb(0.02 * T.A).MRd >= Ib) {
var Jb = 0, Kb = 0.02 * T.A, Lb; for (Lb = 0; Lb < 40; Lb++) { var Mb = (Jb + Kb) / 2; if (Gb(Mb).MRd < Ib) Jb = Mb; else Kb = Mb; }
Fb = Math.ceil(Kb * 10 - 1e-6) / 10; Hb = Gb(Fb);
}
if (N.AsSupAuto && Hb.xd > 0.45) {
var Nb = Eb, Ob = Nb + 0.01 * T.A;
Eb = Ob; if (Gb(Fb).xd <= 0.45) { var Pb = Nb, Qb = Ob, Rb; for (Rb = 0; Rb < 40; Rb++) { var Sb = (Pb + Qb) / 2; Eb = Sb; if (Gb(Fb).xd > 0.45) Pb = Sb; else Qb = Sb; } Eb = Math.ceil(Qb * 10 - 1e-6) / 10; } else Eb = Nb;
Hb = Gb(Fb);
}
ib.ver("Momento de cálculo (ELU)", Cb / 100, Hb.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17" });
ib.ver("Ductilidade x/d", Hb.xd, 0.45, "", { norma: "NBR 6118", item: "14.6.4.3" });
ib.ver("Momento mínimo 0,8·W·fctk,sup", Db / 100, Hb.MRd / 100, "kN·m", { norma: "NBR 6118", item: "17.3.5.2.1" });
if (Fb > 0) ib.premissa("Armadura passiva de baixo", f(Fb, 2) + " cm²" + (N.AsAuto ? " (a necessária para o momento de cálculo)" : " (informada)"), "ELU");
if (!Za) { ib.premissa("Sem aderência", "não se conta acréscimo de tensão na cordoalha no ELU", "a favor da segurança"); ib.pendencia("Armadura passiva mínima da protensão sem aderência: a conferir na NBR 6118."); }
var Tb = Math.max(sa, 0.8 * T.h), Ub = R ? 100 : N.bw, Vb = Tb / 200;
var Wb = Math.min(1, Pa[0] / Ra, Pa[Fa] / Ra), Xb = ta ? 0 : Bb * Wb * 4 * va / W;
var Yb = 1.4 * (ca + da + ea) * (W / 2 - Vb), Zb = Xb * (1 - 2 * Vb / W), _b = Math.max(0, Yb - Zb), $b = Math.max(0, 1.4 * (ca + da + ea) * W / 2 - Xb);
if (N.sistema === "pos" && ha > Ub / 8) {
Ub = N.bw - 0.5 * Math.min(ja, Math.max(1, la)) * ha;
if (!(Ub > 0)) return { erro: "As bainhas ocupam a alma inteira: aumente a largura ou use bainha menor." };
ib.premissa("Alma no cortante", f(Ub, 1) + " cm (descontada metade das bainhas lado a lado)", "NBR 6118 17.4.2.2");
}
var ac = G({ bw: Ub, d: Tb, fck: N.fck, gc: X, VSd: _b, Pd: Bb, MSd: Cb, A: T.A, W: T.Wb, ep: ra }), bc = null;
if (Zb > 0) ib.ver("Armadura no apoio para contar com a componente do cabo", _b, V * 0.9 * i / 1.15 / 10 + Fb * l / 10, "kN", { norma: "NBR 6118", item: "17.4.1.2.2" });
ib.ver("Cortante: biela comprimida VRd2 (face do apoio)", $b, ac.VRd2, "kN", { norma: "NBR 6118", item: "17.4.2.2" });
if (R) {
var cc = 0.25 * 0.7 * _.fctm / X / 10, dc = Math.max(1, 1.6 - sa / 100), ec = Math.min(0.02, Fb / (100 * sa)), fc = ta ? 0 : Bb * Wb / T.A;
var gc = (cc * dc * (1.2 + 40 * ec) + 0.15 * fc) * 100 * sa;
ib.ver("Cortante da laje sem estribo VRd1", _b, gc, "kN", { norma: "NBR 6118", item: "19.4.1", obs: ta ? "sem contar a protensão, que ainda não se transferiu junto ao apoio" : "" });
} else {
var hc = Math.max(ac.Asw, ac.AswMin), ic = $b > 0.67 * ac.VRd2, jc = ic ? Math.min(0.3 * Tb, 20) : Math.min(0.6 * Tb, 30), kc = [6.3, 8, 10], lc;
for (lc = 0; lc < kc.length; lc++) {
var mc = 2 * g * kc[lc] * kc[lc] / 400, nc = Math.min(jc, Math.floor(mc / hc * 100));
bc = { phi: kc[lc], s: Math.floor(nc), Asw: hc, AswEf: mc / Math.floor(nc) * 100 };
if (nc >= 8) break;
}
ib.ver("Estribos (2 ramos): espaçamento possível", 7, bc.s, "cm", { obs: bc.s < 7 ? "aumente a largura da alma" : "" });
ib.premissa("Estribos", "Ø" + f(bc.phi, bc.phi % 1 ? 1 : 0) + " a cada " + bc.s + " cm (Asw = " + f(hc, 2) + " cm²/m)", "NBR 6118 17.4");
}
var oc = _.Ecs / 10 * T.I, pc = W * 100, qc = 5 * (ca + aa[1] * ea + da) / 100 * Math.pow(pc, 4) / (384 * oc);
var rc = ta ? eb * ra * pc * pc / (8 * oc) : 5 * eb * ra * pc * pc / (48 * oc), sc = (qc - rc) * (1 + Ta);
var tc = fb, uc = ta ? tc * ra * pc * pc / (8 * $.Ecs / 10 * T.I) : 5 * tc * ra * pc * pc / (48 * $.Ecs / 10 * T.I), vc = 5 * ca / 100 * Math.pow(pc, 4) / (384 * $.Ecs / 10 * T.I) - uc;
ib.ver("Flecha final (quase permanente, com fluência)", Math.max(0, sc), pc / 250, "cm", { norma: "NBR 6118", item: "Tabela 13.3" });
if (sc < 0) ib.ver("Contraflecha final", -sc, pc / 250, "cm", { soAviso: true, obs: "contraflecha grande: reduza a protensão ou a excentricidade" });
if (!ta) ib.ver("Raio de curvatura do cabo (mínimo 12 m)", 12, W * W / (8 * va), "m", { norma: "NBR 6118", item: "18.6.1.2" });
if (N.ycg) ib.ver("Cobrimento da armadura mais baixa", Y + N.phiT / 10, Math.max(0, qa - na - ha / 2), "cm", { norma: "NBR 6118", item: "Tabela 7.2", obs: "a altura informada deixa o cabo perto demais da face" });
if (ma > 1) { var wc = Math.max(na, (ma - 1) * (ha + ia.v) - na); ib.ver("Camadas afastadas do centro da armadura (10 % de h)", wc, 0.1 * T.h, "cm", { norma: "NBR 6118", item: "17.2.4.1", soAviso: true, obs: wc > 0.1 * T.h ? "a conta concentra as camadas no centro: confira camada por camada" : "" }); }
if (N.sistema === "pos") { var xc = Math.ceil(O / ja) * U.A / (g * ha * ha / 4); ib.ver("Bainha cheia de cordoalha (regra prática: até 45 %)", xc * 100, 45, "%", { soAviso: true, obs: xc > 0.45 ? "use mais cabos ou bainha maior, pelo catálogo da ancoragem" : "" }); }
ib.ver("Armadura cabe na largura (camadas)", ma, 3, "", { obs: ma > 3 ? "aumente a largura da mesa de baixo ou use cordoalha maior" : "" });
if (R) ib.ver("Espaçamento entre cordoalhas", 100 / O, Math.min(6 * N.h, 120), "cm", { soAviso: true, obs: "limite de 6·h e 120 cm — a conferir" });
ib.pendencia("Fretagem das ancoragens e da região de transferência não está calculada.");
if (ta) ib.pendencia("Comprimento de transferência e ancoragem das cordoalhas no apoio não verificados: nas pontas a força ainda não é a cheia.");
else ib.pendencia("Trecho reto do cabo junto às ancoragens (1 m; engraxada 0,5 m) não está no traçado: ajustar com o fabricante.");
if (N.sistema === "engraxada" && N.caa >= 3) ib.pendencia("Classe III ou IV: a cordoalha engraxada pede proteção especial na região das ancoragens.");
ib.pendencia("Este cálculo vale só para peça biapoiada. Não faz " + (R ? "laje contínua, laje lisa, laje em duas direções nem punção." : "viga contínua, balanço nem pórtico."));
if (N.prefab) ib.pendencia("Içamento, transporte e tombamento da peça de fábrica não estão calculados.");
ib.pendencia("Flecha conferida só pelo limite visual (vão/250); com parede ou forro em cima, conferir também vão/500 depois de montados.");
ib.pendencia("Texto da NBR 6118 não lido: fórmulas pela apostila da UNESP.");
function yc(Gc, Hc) {
if (!(Gc > 0)) return null;
var Ic = [6.3, 8, 10, 12.5, 16, 20], Jc;
if (R) { for (Jc = 0; Jc < Ic.length; Jc++) { var Kc = Math.floor(g * Ic[Jc] * Ic[Jc] / 400 / Gc * 100); if (Kc >= 10 || Jc === Ic.length - 1) { Kc = Math.min(20, Math.max(5, Kc)); return { phi: Ic[Jc], s: Kc, texto: "Ø" + f(Ic[Jc], Ic[Jc] % 1 ? 1 : 0) + " c/ " + Kc + " cm", As: g * Ic[Jc] * Ic[Jc] / 400 * 100 / Kc }; } } }
var Lc = c("ConcViga", "./concviga.js").escolherBarras(Gc, Hc, Y, N.phiT, 19, { nMin: 2, phiMin: 8 });
if (!Lc.ok) { ib.ver("Armadura passiva cabe na seção", Gc, 0, "cm²", { obs: Lc.motivo || "não há arranjo de barras" }); return null; }
return { phi: Lc.phi, n: Lc.n, texto: Lc.n + " Ø" + f(Lc.phi, Lc.phi % 1 ? 1 : 0), As: Lc.AsEf, camadas: Lc.camadas.length };
}
var zc = yc(Fb, N.forma === "I" ? N.bi : N.bw), Ac = yc(Eb, R ? 100 : (N.forma === "ret" ? N.bw : N.bf));
if (!N.ycg && zc && zc.phi / 10 > pa + 1e-9) return J(N, O, P, zc.phi / 10);
if (N.ycg && zc && N.ycg - ha / 2 < Y + N.phiT / 10 + zc.phi / 10 - 1e-9) ib.aviso("Na altura informada, o cabo disputa o lugar com as barras comuns de baixo: confira a seção ou deixe a altura em branco.");
var Bc = []; for (oa = 0; oa <= 10; oa++) { var Cc = W * oa / 10; Bc.push({ x: Cc, y: T.yb - wa(Cc) }); }
var Dc = ta ? W : (W + 8 * va * va / (3 * W)) + 2 * 0.6 * N.ancoras / 2 + 0.6 * (2 - N.ancoras);
var Ec = O * Dc * U.kgm, Fc = T.A / 1e4 * W;
return {
res: ib, extra: {
tipo: N.tipo, forma: N.forma, sistema: N.sistema, n: O, cord: N.cord, nCabos: ta || N.sistema === "engraxada" ? O : ja, Ap: V, ycg: qa, ep: ra, dp: sa, cob: Y, camadas: ma, porCamada: la, bainha: N.bainha, larguraUtil: ga,
secao: { faixas: S, A: T.A, I: T.I, yt: T.yt, yb: T.yb, h: T.h, bw: R ? 100 : N.bw }, L: W, tracado: Bc, forcas: { spi: Ba, sigma0: Ra, sigmaInf: db, Pi: Ca, P0: fb, Pinf: eb, alongamento: (Ba - (ta ? 0 : Ma(N.ancoras === 2 ? W / 2 : W) / 2)) / k * (ta ? Ga : W) * 1000 },
perdas: gb, ato: rb, servico: vb, flexao: { MSd: Cb / 100, MRd: Hb.MRd / 100, x: Hb.x, xd: Hb.xd, sigmaP: Hb.sigmaP }, cisalhamento: { VSd: _b, VSdFace: $b, bw: Ub, Vp: Zb, Vc: ac.Vc, VRd2: ac.VRd2, estribo: bc }, flecha: { inicial: vc, final: sc },
AsTopo: qb, As: Fb, AsSup: Eb, barrasInf: zc, barrasSup: Ac, quantitativos: { concretoM3: Fc, cordoalhaKg: Ec, cordoalhaM: O * Dc }
}
};
}
function K(N) {
var O = d(), P = H(N || {}), Q = I(P);
if (Q) return O.invalido("protendido", Q);
var R = null, S = null, T = Infinity, U = "", V = P.tipo === "laje" ? 20 : 60, W, X;
function Y(aa) {
if (aa.erro) { U = aa.erro; return false; }
var ba = aa.res.verificacoesAtuais().filter(function (ea) { return ea.sit === "falha"; }), ca = 0;
ba.forEach(function (ea) { ca = Math.max(ca, ea.razao == null ? 99 : ea.razao); });
var da = ba.length * 100 + ca; if (da < T) { T = da; S = aa; }
return !ba.length;
}
var Z = P.n > 0 ? P.n : 2;
if (P.n > 0) V = P.n;
for (W = Z; W <= V && !R; W++) {
for (X = 0; X <= 24 && !R; X++) {
var _ = J(P, W, X * 2.5);
if (_.erro) { U = _.erro; break; }
if (Y(_)) R = _;
if (P.ycg) break;
}
}
R = R || S;
if (!R) return O.invalido("protendido", U || "Não foi possível montar a seção protendida.");
var $ = R.extra; $.automatico = !(P.n > 0);
if ($.automatico && R.res.temFalha()) R.res.aviso("Nenhuma quantidade de cordoalhas até " + V + " passa em tudo: mude a seção, o concreto ou o sistema. Abaixo, a mais próxima de passar.");
$.assinatura = O.assinatura(N); $.entrada = P;
return R.res.fechar($);
}
function L(N, O) {
var P = N.sistema === "pos", Q = h[N.cord], R = P ? N.nCabos : N.n, S = P ? N.bainha : Q.d, T = s(N.sistema, S).v;
var U = Math.max(1, Math.min(R, N.porCamada || R)), V = 0, W, X, Y = { cordoalhas: [], bainhas: [] };
for (W = 0; W < R; W++) V += Math.floor(W / U) * (S + T);
V /= R;
for (W = 0; W < R; W++) {
var Z = Math.floor(W / U), _ = Math.min(U, R - Z * U), $ = Math.max(0, N.larguraUtil - S);
var aa = _ === 1 ? 0 : -$ / 2 + $ * (W - Z * U) / (_ - 1), ba = O + Z * (S + T) - V;
if (!P) { Y.cordoalhas.push({ y: ba, z: aa }); continue; }
var ca = Math.floor(N.n / R) + (W < N.n % R ? 1 : 0), da = ca > 6 ? ca - 1 : ca, ea = ca > 1 ? 0.3 * S : 0;
Y.bainhas.push({ y: ba, z: aa, d: S, q: ca });
if (ca > 6) Y.cordoalhas.push({ y: ba, z: aa });
for (X = 0; X < da; X++) Y.cordoalhas.push({ y: ba + ea * Math.sin(2 * Math.PI * X / da), z: aa + ea * Math.cos(2 * Math.PI * X / da) });
}
return Y;
}
var M = { posicoes: L, calcular: K, CORD: h, faixas: t, propriedades: v, tabela81: z, psi1000: A, perdaAtrito: B, encurtamento: C, encunhamento: D, mrd: F, cortante: G, espacos: s, sigmaAtivo: E };
a.ConcProtendido = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
