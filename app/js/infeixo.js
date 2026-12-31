/*RA:830e7678e0f461bf6a59e487bcc03c2c:7522899756a0deee670992eaddabaa8e*/
(function (a) {
"use strict";
var b = Math.PI, c = b / 180, d = 180 / b, e = 1e-9;
function f(I) { return typeof I === "number" && isFinite(I); }
function g(I, J) { if (I == null || I === "") return J; var K = Number(String(I).replace(",", ".")); return isFinite(K) ? K : J; }
function h(I) { return Array.isArray(I) ? I : []; }
function i(I) { return I == null ? "" : String(I); }
function j(I, J) { return f(I) ? (Math.round(I * Math.pow(10, J)) / Math.pow(10, J)).toFixed(J).replace(".", ",") : "—"; }
function k(I) { I = I % (2 * b); if (I < 0) I += 2 * b; return I; }
function l(I, J) { return k(Math.atan2(I, -J)); }
function m(I) { return [Math.sin(I), -Math.cos(I)]; }
function n(I) { return [Math.cos(I), Math.sin(I)]; }
function o(I) { while (I > b) I -= 2 * b; while (I <= -b) I += 2 * b; return I; }
function p(I, J, K) {
if (!(K > 0)) return { u: I, v: 0, phi: 0 };
var L = I * I / (2 * J * K), M = L * L, N = 0, O = 0, P = 1, Q = L, R = 1, S = 1, T;
for (T = 0; T < 12; T++) {
if (T > 0) { R *= (2 * T - 1) * (2 * T); S *= (2 * T) * (2 * T + 1); P *= -M; Q *= -M; }
N += P / ((4 * T + 1) * R);
O += Q / ((4 * T + 3) * S);
}
return { u: I * N, v: I * O, phi: L };
}
function q(I, J) {
if (!(I > 0) || !(J > 0)) return { theta: 0, xs: 0, ys: 0, p: 0, q: 0, k: 0 };
var K = J / (2 * I), L = p(J, I, J);
return { theta: K, xs: L.u, ys: L.v, p: L.v - I * (1 - Math.cos(K)), q: L.u - I * Math.sin(K), k: 1 / (2 * I * J) };
}
function r(I, J) {
J = J > 0 ? J : 20;
if (!f(I)) return "—";
var K = I < 0, L = Math.round(Math.abs(I) * 100) / 100, M = Math.floor(L / J + 1e-9), N = Math.round((L - M * J) * 100) / 100;
if (N >= J - 1e-9) { M++; N = 0; }
return (K ? "-" : "") + M + "+" + j(N, 2);
}
function s(I, J) {
J = J > 0 ? J : 20;
var K = /^\s*(-)?\s*(\d+)\s*(?:\+\s*(\d+(?:[.,]\d+)?))?\s*$/.exec(i(I)); if (!K) return null;
var L = Number(K[2]) * J + (K[3] ? Number(String(K[3]).replace(",", ".")) : 0);
return K[1] ? -L : L;
}
function t(I, J) {
var K = Math.floor(I + 1e-12), L = (I - K) * 60, M = Math.floor(L + 1e-9), N = (L - M) * 60;
var O = Math.pow(10, J || 0); N = Math.round(N * O) / O;
if (N >= 60) { N = 0; M++; } if (M >= 60) { M = 0; K++; }
return K + "°" + (M < 10 ? "0" : "") + M + "'" + (N < 10 ? "0" : "") + j(N, J || 0) + "\"";
}
function u(I, J) { var K = (I * d + g(J, 0)) % 360; if (K < 0) K += 360; return t(K, 0); }
function v(I, J) {
var K = (I * d + g(J, 0)) % 360; if (K < 0) K += 360;
var L, M;
if (K <= 90) { L = ["N", "E"]; M = K; } else if (K <= 180) { L = ["S", "E"]; M = 180 - K; } else if (K <= 270) { L = ["S", "W"]; M = K - 180; } else { L = ["N", "W"]; M = 360 - K; }
return L[0] + " " + t(M, 0) + " " + L[1];
}
function w(I) {
I = I || {};
var J = h(I.pis).map(function (L) {
var M = Array.isArray(L) ? { x: L[0], z: L[1], r: L[2], ls: L[3] } : (L || {});
return { x: g(M.x, NaN), z: g(M.z, NaN), r: Math.max(0, g(M.r, 0)), ls: Math.max(0, g(M.ls, 0)) };
});
var K = I.criterio || {};
return {
id: I.id, nome: i(I.nome), pis: J, estacaInicial: g(I.estacaInicial, 0), estaca: g(I.estaca, 20) > 0 ? g(I.estaca, 20) : 20, anguloNorte: g(I.anguloNorte, 0),
criterio: { raioMin: g(K.raioMin, null), lsMin: g(K.lsMin, null), tangenteMin: g(K.tangenteMin, null), superelevMax: g(K.superelevMax, null), fonte: i(K.fonte) }
};
}
function x(I) {
var J = w(I), K = J.pis, L = K.length, M = [], N = [], O;
var P = { ok: false, def: J, avisos: M, pendencias: N, curvas: [], tangentes: [], elementos: [], notaveis: [], estaca: J.estaca };
if (L < 2) { P.motivo = "O eixo precisa de pelo menos 2 PIs (início e fim)."; return P; }
for (O = 0; O < L; O++) if (!f(K[O].x) || !f(K[O].z)) { P.motivo = "PI " + O + " sem coordenada."; return P; }
var Q = [], R = [];
for (O = 0; O + 1 < L; O++) {
var S = K[O + 1].x - K[O].x, T = K[O + 1].z - K[O].z, U = Math.sqrt(S * S + T * T);
if (U < 1e-6) { P.motivo = "PI " + O + " e PI " + (O + 1) + " coincidem."; return P; }
Q.push(l(S, T)); R.push(U);
}
var V = [], W = [];
for (O = 0; O < L; O++) W.push(0);
for (O = 1; O < L - 1; O++) {
var X = K[O], Y = o(Q[O] - Q[O - 1]), Z = Math.abs(Y), _ = { pi: O, r: X.r, ls: X.ls, delta: Y, ac: Z, sentido: Y >= 0 ? "D" : "E", sg: Y >= 0 ? 1 : -1, tem: false };
if (X.r > 0 && Z > 1e-9) {
if (Z > b - 1e-6) { P.motivo = "PI " + O + ": deflexão de 180° (o eixo volta sobre si mesmo)."; P.curvas = V; return P; }
var $ = q(X.r, X.ls), aa = Z - 2 * $.theta;
if (aa < -1e-12) { P.motivo = "PI " + O + ": Ls = " + j(X.ls, 2) + " m é longo demais para R = " + j(X.r, 2) + " m e AC = " + j(Z * d, 4) + "° (2θs = " + j(2 * $.theta * d, 4) + "° passa de AC)."; P.curvas = V; return P; }
_.tem = true; _.esp = $; _.theta = $.theta; _.xs = $.xs; _.ys = $.ys; _.p = $.p; _.q = $.q;
_.tt = $.q + (X.r + $.p) * Math.tan(Z / 2);
_.dc = X.r * Math.max(0, aa); _.lc = _.dc + 2 * X.ls; _.ext = (X.r + $.p) / Math.cos(Z / 2) - X.r;
W[O] = _.tt;
} else if (X.r > 0 && Z <= 1e-9) M.push("PI " + O + ": raio informado mas as tangentes estão alinhadas (deflexão 0): sem curva.");
else if (Z > 1e-9) M.push("PI " + O + ": quebra de direção de " + j(Z * d, 4) + "° sem curva (raio = 0): informar o raio.");
V.push(_);
if (_.tem && X.ls > 0 && _.theta > 0 && _.theta >= b / 4) M.push("PI " + O + ": θs = " + j(_.theta * d, 2) + "° é muito alto para a série da espiral (Ls > R·π/2): conferir Ls.");
}
var ba = true, ca = [];
for (O = 0; O + 1 < L; O++) {
var da = R[O] - W[O] - W[O + 1];
ca.push({ de: O, ate: O + 1, az: Q[O], comprimentoPI: R[O], livre: da });
if (da < -1e-6) {
ba = false;
M.push("As curvas dos PIs " + O + " e " + (O + 1) + " se SOBREPÕEM: a tangente entre elas teria " + j(da, 3) + " m (as duas tangentes totais somam " + j(W[O] + W[O + 1], 3) + " m e o PI-a-PI tem só " + j(R[O], 3) + " m). Reduzir R ou Ls, ou afastar os PIs.");
}
}
P.curvas = V; P.tangentes = ca;
if (!ba) { P.motivo = "Curvas que se sobrepõem."; P.sobreposicao = true; return P; }
var ea = J.criterio, fa = f(ea.raioMin) || f(ea.lsMin) || f(ea.tangenteMin);
V.forEach(function (Ka) {
if (!Ka.tem) return;
if (f(ea.raioMin) && Ka.r < ea.raioMin - 1e-9) M.push("PI " + Ka.pi + ": raio " + j(Ka.r, 2) + " m abaixo do mínimo informado (" + j(ea.raioMin, 2) + " m" + (ea.fonte ? ", " + ea.fonte : "") + ").");
if (f(ea.lsMin) && Ka.ls > 0 && Ka.ls < ea.lsMin - 1e-9) M.push("PI " + Ka.pi + ": Ls " + j(Ka.ls, 2) + " m abaixo do mínimo informado (" + j(ea.lsMin, 2) + " m" + (ea.fonte ? ", " + ea.fonte : "") + ").");
});
if (f(ea.tangenteMin)) ca.forEach(function (Ka) { if (Ka.livre < ea.tangenteMin - 1e-9 && Ka.livre >= -1e-6 && (Ka.de > 0 || Ka.ate < L - 1)) { var La = Ka.de > 0 && Ka.ate < L - 1 && V[Ka.de - 1].tem && V[Ka.ate - 1].tem; if (La) M.push("Tangente entre as curvas dos PIs " + Ka.de + " e " + Ka.ate + ": " + j(Ka.livre, 2) + " m, abaixo do mínimo informado (" + j(ea.tangenteMin, 2) + " m" + (ea.fonte ? ", " + ea.fonte : "") + ")."); } });
if (V.some(function (Ka) { return Ka.tem; }) && !fa) N.push("Informar critério de projeto (raio mínimo, Ls mínimo, tangente mínima e a fonte): as curvas não foram verificadas.");
else if (V.some(function (Ka) { return Ka.tem; })) {
if (!f(ea.raioMin)) N.push("Informar o raio mínimo do critério de projeto (com a fonte).");
if (!f(ea.tangenteMin) && V.filter(function (Ka) { return Ka.tem; }).length > 1) N.push("Informar a tangente mínima entre curvas do critério de projeto (com a fonte).");
}
var ga = J.estacaInicial, ha = [], ia = K[0].x, ja = K[0].z, ka = [];
function la(Ka, La, Ma, Na, Oa, Pa) { ka.push({ tipo: Ka, rotulo: La, s: Ma, estaca: r(Ma, J.estaca), x: Na, z: Oa, curva: Pa }); }
la("INICIO", "INÍCIO", ga, ia, ja, null);
for (O = 0; O < L - 1; O++) {
var ma = m(Q[O]), na = W[O + 1];
var oa = O + 1 < L - 1 ? V[O] : null;
var pa = R[O] - W[O] - na;
var qa = ia, ra = ja;
if (pa > 1e-9 || (O === 0 || O === L - 2)) ha.push({ tipo: "reta", s0: ga, s1: ga + Math.max(0, pa), len: Math.max(0, pa), x0: qa, z0: ra, az: Q[O] });
ga += Math.max(0, pa);
if (oa && oa.tem) {
var sa = [K[O + 1].x - ma[0] * na, K[O + 1].z - ma[1] * na], ta = m(Q[O + 1]), ua = [K[O + 1].x + ta[0] * na, K[O + 1].z + ta[1] * na];
var va = oa.sg, wa = oa.esp, xa = ga, ya = ga + oa.ls, za = ya + oa.dc, Aa = za + oa.ls;
oa.estacaPI = xa + na; oa.sTS = xa; oa.sSC = ya; oa.sCS = za; oa.sST = Aa;
oa.ts = sa; oa.st = ua; oa.azEntrada = Q[O]; oa.azSaida = Q[O + 1];
var Ba, Ca = Q[O] + va * wa.theta;
if (oa.ls > 0) {
ha.push({ tipo: "espiral_in", s0: xa, s1: ya, len: oa.ls, x0: sa[0], z0: sa[1], az: Q[O], sg: va, r: oa.r, ls: oa.ls });
var Da = p(oa.ls, oa.r, oa.ls), Ea = m(Q[O]), Fa = n(Q[O]);
Ba = [sa[0] + Da.u * Ea[0] + va * Da.v * Fa[0], sa[1] + Da.u * Ea[1] + va * Da.v * Fa[1]];
} else Ba = sa;
oa.sc = Ba;
ha.push({ tipo: "arco", s0: ya, s1: za, len: oa.dc, x0: Ba[0], z0: Ba[1], az: Ca, sg: va, r: oa.r });
var Ga = m(Ca), Ha = n(Ca), Ia = oa.dc / oa.r;
oa.cs = [Ba[0] + oa.r * (Math.sin(Ia) * Ga[0] + va * (1 - Math.cos(Ia)) * Ha[0]), Ba[1] + oa.r * (Math.sin(Ia) * Ga[1] + va * (1 - Math.cos(Ia)) * Ha[1])];
if (oa.ls > 0) ha.push({ tipo: "espiral_out", s0: za, s1: Aa, len: oa.ls, x0: ua[0], z0: ua[1], az: Q[O + 1], sg: va, r: oa.r, ls: oa.ls });
oa.centro = [Ba[0] + va * oa.r * Ha[0], Ba[1] + va * oa.r * Ha[1]];
if (oa.ls > 0) {
la("TS", "TS" + oa.pi, xa, sa[0], sa[1], oa.pi); la("SC", "SC" + oa.pi, ya, Ba[0], Ba[1], oa.pi);
la("CS", "CS" + oa.pi, za, oa.cs[0], oa.cs[1], oa.pi); la("ST", "ST" + oa.pi, Aa, ua[0], ua[1], oa.pi);
} else { la("PC", "PC" + oa.pi, xa, sa[0], sa[1], oa.pi); la("PT", "PT" + oa.pi, Aa, ua[0], ua[1], oa.pi); }
ga = Aa; ia = ua[0]; ja = ua[1];
} else {
ia = K[O + 1].x; ja = K[O + 1].z;
if (O + 1 < L - 1) { oa = V[O]; oa.estacaPI = ga; }
}
}
P.sFim = ga; P.comprimento = ga - J.estacaInicial;
la("FIM", "FIM", ga, K[L - 1].x, K[L - 1].z, null);
ka.sort(function (Ka, La) { return Ka.s - La.s; });
P.elementos = ha; P.notaveis = ka; P.ok = true;
P.pis = K.map(function (Ka, La) {
var Ma = La === 0 ? J.estacaInicial : (La === L - 1 ? ga : (V[La - 1].estacaPI != null ? V[La - 1].estacaPI : null));
return { i: La, x: Ka.x, z: Ka.z, r: Ka.r, ls: Ka.ls, s: Ma, estaca: Ma != null ? r(Ma, J.estaca) : "—" };
});
P.tangentes.forEach(function (Ka) {
Ka.azTxt = u(Ka.az, J.anguloNorte); Ka.rumo = v(Ka.az, J.anguloNorte);
});
var Ja = 0;
V.forEach(function (Ka) {
if (!Ka.tem || !Ka.ls) return;
var La = y(ha.filter(function (Na) { return Na.tipo === "espiral_out" && Math.abs(Na.s0 - Ka.sCS) < 1e-9; })[0], Ka.sCS);
var Ma = Math.sqrt(Math.pow(La.x - Ka.cs[0], 2) + Math.pow(La.z - Ka.cs[1], 2)); if (Ma > Ja) Ja = Ma; Ka.erroFechamento = Ma;
});
P.erroFechamento = Ja;
if (Ja > 1e-4) M.push("Fechamento da curva com transição: erro de " + j(Ja, 6) + " m entre o arco e a espiral de saída (conferir R e Ls).");
return P;
}
function y(I, J) {
var K = J - I.s0, L, M, N;
if (I.tipo === "reta") { L = m(I.az); return { x: I.x0 + L[0] * K, z: I.z0 + L[1] * K, az: I.az }; }
if (I.tipo === "espiral_in") {
N = p(K, I.r, I.ls); L = m(I.az); M = n(I.az);
return { x: I.x0 + N.u * L[0] + I.sg * N.v * M[0], z: I.z0 + N.u * L[1] + I.sg * N.v * M[1], az: I.az + I.sg * N.phi };
}
if (I.tipo === "arco") {
var O = K / I.r; L = m(I.az); M = n(I.az);
return { x: I.x0 + I.r * (Math.sin(O) * L[0] + I.sg * (1 - Math.cos(O)) * M[0]), z: I.z0 + I.r * (Math.sin(O) * L[1] + I.sg * (1 - Math.cos(O)) * M[1]), az: I.az + I.sg * O };
}
var P = I.s1 - J; N = p(P, I.r, I.ls);
var Q = I.az + b, R = m(Q), S = n(Q), T = -I.sg;
return { x: I.x0 + N.u * R[0] + T * N.v * S[0], z: I.z0 + N.u * R[1] + T * N.v * S[1], az: I.az - I.sg * N.phi };
}
function z(I, J) {
var K = I.elementos, L = 0, M = K.length - 1;
if (!K.length) return null;
if (J <= K[0].s0) return K[0];
if (J >= K[M].s1) return K[M];
while (L < M) { var N = (L + M + 1) >> 1; if (K[N].s0 <= J) L = N; else M = N - 1; }
return K[L];
}
function A(I, J, K) {
if (!I || !I.ok) return null;
var L = z(I, J); if (!L) return null;
var M = J;
var N = y(L, M), O = g(K, 0), P = n(N.az);
return { x: N.x + O * P[0], z: N.z + O * P[1], az: k(N.az), s: J, off: O };
}
function B(I, J, K) {
if (!I || !I.ok) return null;
var L = null, M = I.elementos;
function N(P, Q) {
var R = y(P, Q), S = n(R.az), T = (J - R.x) * S[0] + (K - R.z) * S[1], U = Math.sqrt((J - R.x) * (J - R.x) + (K - R.z) * (K - R.z));
if (!L || U < L.dist - 1e-12) L = { s: Q, off: T, x: R.x, z: R.z, az: k(R.az), dist: U, elemento: P.tipo };
}
function O(P, Q) { var R = y(P, Q), S = m(R.az); return (R.x - J) * S[0] + (R.z - K) * S[1]; }
M.forEach(function (P, Q) {
var R = P.s0, S = P.s1, T = Q === 0, U = Q === M.length - 1;
if (P.tipo === "reta") {
var V = m(P.az), W = (J - P.x0) * V[0] + (K - P.z0) * V[1];
if (!T && W < 0) W = 0; if (!U && W > P.len) W = P.len;
N(P, P.s0 + W); return;
}
var X = Math.max(8, Math.ceil(P.len / 1.5)), Y = R, Z = Infinity, _, $, aa;
for (_ = 0; _ <= X; _++) { var ba = R + (S - R) * _ / X; $ = y(P, ba); aa = Math.pow($.x - J, 2) + Math.pow($.z - K, 2); if (aa < Z) { Z = aa; Y = ba; } }
var ca = Math.max(R, Y - (S - R) / X), da = Math.min(S, Y + (S - R) / X), ea = O(P, ca), fa = O(P, da);
if (ea > 0) { N(P, ca); return; }
if (fa < 0) { N(P, da); return; }
for (var ga = 0; ga < 70; ga++) { var ha = (ca + da) / 2, ia = O(P, ha); if (ia < 0) ca = ha; else da = ha; }
N(P, (ca + da) / 2);
});
return L;
}
function C(I, J) {
if (!I || !I.ok) return [];
J = J > 0 ? J : 1;
var K = [];
function L(M, N) { var O = y(M, N); K.push({ s: N, x: O.x, z: O.z, az: O.az }); }
I.elementos.forEach(function (M) {
if (M.len <= 1e-9 && M.tipo === "reta") { if (!K.length) L(M, M.s0); return; }
if (M.tipo === "reta") { if (!K.length || Math.abs(K[K.length - 1].s - M.s0) > 1e-9) L(M, M.s0); L(M, M.s1); return; }
var N = Math.max(2, Math.ceil(M.len / J));
for (var O = 0; O <= N; O++) { var P = M.s0 + M.len * O / N; if (O === 0 && K.length && Math.abs(K[K.length - 1].s - P) < 1e-9) continue; L(M, P); }
});
return K;
}
function D(I, J, K) {
if (!I || !I.ok) return [];
J = J > 0 ? J : I.estaca;
var L = [], M = I.def.estacaInicial, N = I.sFim, O = Math.ceil(M / J - 1e-9);
for (var P = O * J; P <= N + 1e-9; P += J) L.push({ s: Math.round(P * 1e6) / 1e6, estaca: r(P, I.estaca), tipo: "ESTACA", rotulo: "" });
if (K !== false) I.notaveis.forEach(function (R) { L.push({ s: R.s, estaca: R.estaca, tipo: R.tipo, rotulo: R.rotulo }); });
L.sort(function (R, S) { return R.s - S.s || (R.tipo === "ESTACA" ? -1 : 1); });
var Q = [];
L.forEach(function (R) { var S = Q[Q.length - 1]; if (S && Math.abs(S.s - R.s) < 1e-6) { if (R.tipo !== "ESTACA") { S.tipo = R.tipo; S.rotulo = R.rotulo; } } else Q.push(R); });
return Q;
}
function E(I) {
if (!I) return [];
return I.curvas.filter(function (J) { return J.tem; }).map(function (J, K) {
var L = J.ls > 0;
return {
n: K + 1, pi: J.pi, estacaPI: J.estacaPI, estacaPITxt: r(J.estacaPI, I.estaca), tipo: L ? "espiral" : "circular", sentido: J.sentido,
deltaGraus: J.delta * d, acGraus: J.ac * d, acTxt: F(J.ac), r: J.r, ls: J.ls, thetaGraus: J.theta * d, xs: J.xs, ys: J.ys, p: J.p, q: J.q,
tt: J.tt, dc: J.dc, lc: J.lc, e: J.ext, ts: J.sTS, sc: L ? J.sSC : null, cs: L ? J.sCS : null, st: J.sST,
rotTS: L ? "TS" : "PC", rotST: L ? "ST" : "PT",
estacaTS: r(J.sTS, I.estaca), estacaSC: L ? r(J.sSC, I.estaca) : "", estacaCS: L ? r(J.sCS, I.estaca) : "", estacaST: r(J.sST, I.estaca),
azEntrada: u(J.azEntrada, I.def.anguloNorte), azSaida: u(J.azSaida, I.def.anguloNorte), rumoEntrada: v(J.azEntrada, I.def.anguloNorte), rumoSaida: v(J.azSaida, I.def.anguloNorte)
};
});
}
function F(I) { return t(I * d, 0); }
function G(I, J) {
J = J || {};
var K = J.sep || ";", L = K === ";" ? "," : ".";
function M(P, Q) { if (!f(P)) return ""; var R = (Math.round(P * Math.pow(10, Q)) / Math.pow(10, Q)).toFixed(Q); return L === "," ? R.replace(".", ",") : R; }
function N(P) { return L === "," ? P : String(P).replace(",", "."); }
var O = [["Curva", "PI", "Tipo", "Sentido", "Estaca PI", "AC (graus)", "R (m)", "Ls (m)", "thetas (graus)", "Xs (m)", "Ys (m)", "p (m)", "q (m)", "Tt (m)", "Dc (m)", "E (m)", "TS/PC", "SC", "CS", "ST/PT"].join(K)];
E(I).forEach(function (P) {
O.push([P.n, P.pi, P.tipo, P.sentido, N(P.estacaPITxt), M(P.acGraus, 6), M(P.r, 3), M(P.ls, 3), M(P.thetaGraus, 6), M(P.xs, 4), M(P.ys, 4), M(P.p, 4), M(P.q, 4), M(P.tt, 3), M(P.dc, 3), M(P.e, 3), N(P.estacaTS), N(P.estacaSC), N(P.estacaCS), N(P.estacaST)].join(K));
});
return O.join("\r\n");
}
var H = {
VERSAO: 1, normalizar: w, calcular: x, coordenada: A, estacaDe: B, polilinha: C, estacas: D,
estacaTxt: r, estacaNum: s, azTxt: u, rumoTxt: v, tabelaCurvas: E, csvCurvas: G,
espiral: q, fresnel: p, posicaoElemento: y, elementoEm: z, azDe: l, dirDe: m, dirDireita: n, normAz: k
};
a.InfEixo = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
