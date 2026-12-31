/*RA:da355a87cefc3eca521b0c868decc241:8c226927f8bc6bbbade2d48009ba1cf3*/
(function (a) {
"use strict";
var b = Math.PI;
var c = 10.66683;
var d = 1.852;
var e = 1e8;
var f = 1e-6;
var g = 0.00015;
var h = 2.83e-6;
var i = 0.3048;
var j = 2, k = 10;
function l(R) { return typeof R === "number" && isFinite(R); }
function m(R, S) { if (R == null || R === "") return S; var T = Number(R); return isFinite(T) ? T : S; }
function n(R) { return Array.isArray(R) ? R : []; }
function o(R) { var S = {}, T; for (T = 0; T < R.length; T++) S[String(R[T].id)] = T; return S; }
var p = -2 / Math.LN10;
var q = 5.74 / Math.pow(4000, 0.9);
var r = 1.8 * q * p;
function s(R, S) {
var T, U, V, W, X, Y, Z, _, $, aa, ba;
if (R >= 4000) {
T = S / 3.7 + 5.74 / Math.pow(R, 0.9); U = p * Math.log(T);
V = 1 / (U * U);
W = -2 / (U * U * U) * p * (-0.9 * 5.74 * Math.pow(R, -1.9)) / T;
return { f: V, df: W };
}
if (R > 2000) {
T = S / 3.7 + q; U = p * Math.log(T);
X = 1 / (U * U); Y = (2 + r / (T * U)) * X;
Z = R / 2000;
_ = 7 * X - Y; $ = 0.128 - 17 * X + 2.5 * Y; aa = -0.128 + 13 * X - 2 * Y; ba = 0.032 - 3 * X + 0.5 * Y;
return { f: _ + Z * ($ + Z * (aa + Z * ba)), df: ($ + Z * (2 * aa + 3 * Z * ba)) / 2000 };
}
if (R < 1e-9) return { f: 0.032, df: 0 };
return { f: 64 / R, df: -64 / (R * R) };
}
function t(R) {
var S = n(R).map(function (W) { return { q: m(W.q, NaN) / 1000, h: m(W.h, NaN) }; }).filter(function (W) { return l(W.q) && l(W.h); });
S.sort(function (W, X) { return W.q - X.q; });
if (S.length === 0) return { ok: false, motivo: "Curva da bomba sem pontos." };
if (S.length === 1) {
var T = 1.33334 * S[0].h, U = 2 * S[0].q;
return u(T, S[0].q, S[0].h, U, 0);
}
if (S.length === 3 && S[0].q === 0) return u(S[0].h, S[1].q, S[1].h, S[2].q, S[2].h);
var V; for (V = 1; V < S.length; V++) if (S[V].h > S[V - 1].h + 1e-12 && false) return { ok: false, motivo: "Curva da bomba precisa ser decrescente." };
return { ok: true, tipo: "lista", q: S.map(function (W) { return W.q; }), h: S.map(function (W) { return W.h; }), hmax: S[0].h, qmax: S[S.length - 1].q };
}
function u(R, S, T, U, V) {
var W = R - T, X = R - V;
if (!(W > 0) || !(X > W) || !(U > S) || !(S > 0)) return { ok: false, motivo: "Curva da bomba de 1 ou 3 pontos precisa ser decrescente (H0 > H1 > H2, Q1 < Q2)." };
var Y = Math.log(X / W) / Math.log(U / S);
if (!(Y > 0) || Y > 20) return { ok: false, motivo: "Curva da bomba de 3 pontos fora do ajuste potencia (expoente invalido)." };
var Z = W / Math.pow(S, Y);
return { ok: true, tipo: "pot", h0: R, r: Z, n: Y, hmax: R, qmax: Math.pow(R / Z, 1 / Y) };
}
function v(R, S, T) {
var U, V, W, X;
T = T || 1; X = S / T;
if (R.tipo === "pot") {
U = R.h0 - R.r * Math.pow(X, R.n); V = R.n * R.r * Math.pow(Math.max(X, 1e-12), R.n - 1);
return { h: U * T * T, g: V * T };
}
if (X <= R.q[0]) { W = 0; } else { W = R.q.length - 2; var Y; for (Y = 0; Y < R.q.length - 1; Y++) if (X <= R.q[Y + 1]) { W = Y; break; } }
if (R.q.length < 2) return { h: R.h[0] * T * T, g: f };
var Z = (R.h[W + 1] - R.h[W]) / (R.q[W + 1] - R.q[W]);
U = R.h[W] + Z * (X - R.q[W]);
return { h: U * T * T, g: Math.max(-Z * T, 0) };
}
function w(R) {
var S = [], T = [];
R = R || {};
var U = n(R.nos), V = n(R.trechos);
if (!U.length) S.push("Rede sem nos.");
if (!V.length) S.push("Rede sem trechos.");
var W = o(U), X = {}, Y, Z;
for (Y = 0; Y < U.length; Y++) { var _ = String(U[Y].id); if (X[_]) S.push("No repetido: " + _); X[_] = 1; }
var $ = 0;
for (Y = 0; Y < U.length; Y++) if (U[Y].tipo === "reservatorio" || U[Y].tipo === "tanque") $++;
if (!$) S.push("A rede precisa de ao menos um reservatorio ou tanque.");
var aa = {};
for (Z = 0; Z < V.length; Z++) {
var ba = V[Z], ca = String(ba.id);
if (aa[ca]) S.push("Trecho repetido: " + ca); aa[ca] = 1;
if (W[String(ba.de)] == null || W[String(ba.para)] == null) S.push("Trecho " + ca + " liga no inexistente.");
else if (String(ba.de) === String(ba.para)) S.push("Trecho " + ca + " liga o no a ele mesmo.");
var da = ba.tipo || "tubo";
if (da === "tubo" || da === "valvula") {
if (!(m(ba.diam, 0) > 0)) S.push("Trecho " + ca + " sem diametro.");
if (da === "tubo" && !(m(ba.comp, 0) > 0)) S.push("Trecho " + ca + " sem comprimento.");
if (da === "tubo" && !(m(ba.rug, 0) > 0)) S.push("Trecho " + ca + " sem rugosidade.");
}
if (da === "bomba") { var ea = x(R, ba.curva); if (!ea) S.push("Bomba " + ca + " sem curva."); else { var fa = t(ea.pts); if (!fa.ok) S.push("Bomba " + ca + ": " + fa.motivo); } }
if (da === "valvula" && !(ba.valvTipo === "PRV" || ba.valvTipo === "TCV")) S.push("Valvula " + ca + ": tipo nao suportado (aceita PRV e TCV).");
}
for (Y = 0; Y < U.length; Y++) {
var ga = U[Y];
if (!l(m(ga.cota, NaN))) S.push("No " + ga.id + " sem cota.");
if (ga.tipo === "reservatorio" && !l(m(ga.carga, NaN))) S.push("Reservatorio " + ga.id + " sem nivel (carga).");
if (ga.tipo === "tanque") { if (!(m(ga.diam, 0) > 0)) S.push("Tanque " + ga.id + " sem diametro."); if (!l(m(ga.nivelIni, NaN))) S.push("Tanque " + ga.id + " sem nivel inicial."); }
}
return { ok: S.length === 0, erros: S, avisos: T };
}
function x(R, S) { var T = n(R.curvas), U; for (U = 0; U < T.length; U++) if (String(T[U].id) === String(S)) return T[U]; return null; }
function y(R, S) { var T = n(R.padroes), U; if (S == null || S === "") return null; for (U = 0; U < T.length; U++) if (String(T[U].id) === String(S)) return T[U]; return null; }
function z(R, S) {
var T = [], U, V;
for (U = 0; U < R; U++) T.push([]);
for (V = 0; V < S.length; V++) { var W = S[V][0], X = S[V][1]; if (W !== X) { T[W].push(X); T[X].push(W); } }
var Y = T.map(function (ma) { return ma.length; });
var Z = new Array(R), _ = [];
for (U = 0; U < R; U++) Z[U] = false;
var $ = []; for (U = 0; U < R; U++) $.push(U);
$.sort(function (ma, na) { return Y[ma] - Y[na]; });
var aa;
for (aa = 0; aa < $.length; aa++) {
var ba = $[aa]; if (Z[ba]) continue;
var ca = [ba]; Z[ba] = true; var da = 0;
while (da < ca.length) {
var ea = ca[da++]; _.push(ea);
var fa = T[ea].filter(function (ma) { return !Z[ma]; }); fa.sort(function (ma, na) { return Y[ma] - Y[na]; });
var ga; for (ga = 0; ga < fa.length; ga++) if (!Z[fa[ga]]) { Z[fa[ga]] = true; ca.push(fa[ga]); }
}
}
_.reverse();
var ha = new Array(R); for (U = 0; U < R; U++) ha[_[U]] = U;
var ia = new Array(R); for (U = 0; U < R; U++) ia[U] = U;
for (V = 0; V < S.length; V++) { var ja = ha[S[V][0]], ka = ha[S[V][1]]; if (ja > ka) { if (ka < ia[ja]) ia[ja] = ka; } else if (ja < ka) { if (ja < ia[ka]) ia[ka] = ja; } }
var la = new Array(R + 1); la[0] = 0; for (U = 0; U < R; U++) la[U + 1] = la[U] + (U - ia[U] + 1);
return { n: R, ordem: _, pos: ha, f: ia, off: la, tam: la[R] };
}
function A(R, S, T) {
var U = R.n, V = R.f, W = R.off, X, Y, Z, _;
for (X = 0; X < U; X++) {
var $ = V[X], aa = W[X];
for (Y = $; Y <= X; Y++) {
_ = S[aa + Y - $];
var ba = V[Y], ca = W[Y], da = $ > ba ? $ : ba;
for (Z = da; Z < Y; Z++) _ -= S[aa + Z - $] * S[ca + Z - ba];
if (Y < X) S[aa + Y - $] = _ / S[ca + Y - ba];
else { if (!(_ > 0)) return false; S[aa + X - $] = Math.sqrt(_); }
}
}
for (X = 0; X < U; X++) {
_ = T[X]; var ea = V[X], fa = W[X];
for (Z = ea; Z < X; Z++) _ -= S[fa + Z - ea] * T[Z];
T[X] = _ / S[fa + X - ea];
}
for (X = U - 1; X >= 0; X--) {
var ga = V[X], ha = W[X];
T[X] = T[X] / S[ha + X - ga];
for (Z = ga; Z < X; Z++) T[Z] -= S[ha + Z - ga] * T[X];
}
return true;
}
function B(R, S) {
S = S || {};
var T = R.opcoes || {};
var U = { m: R, g: m(T.g, 9.80665), nu: m(T.viscosidade, 1.004e-6), formula: T.formula === "DW" ? "DW" : "HW" };
var V = n(R.nos), W = n(R.trechos), X, Y;
U.nN = V.length; U.nL = W.length;
U.ixNo = o(V); U.ixTr = o(W);
U.nid = V.map(function (ga) { return String(ga.id); });
U.lid = W.map(function (ga) { return String(ga.id); });
U.cota = V.map(function (ga) { return m(ga.cota, 0); });
U.tipoNo = V.map(function (ga) { return ga.tipo === "reservatorio" ? 1 : (ga.tipo === "tanque" ? 2 : 0); });
U.dem0 = V.map(function (ga) { return m(ga.demanda, 0) / 1000; });
U.demPad = V.map(function (ga) { var ha = ga.padrao != null && ga.padrao !== "" ? ga.padrao : T.padraoPadrao; return ha != null && ha !== "" ? y(R, ha) : null; });
U.demExtra = V.map(function (ga) { return n(ga.demandas).map(function (ha) { return { q: m(ha.vazao, 0) / 1000, pad: ha.padrao != null && ha.padrao !== "" ? y(R, ha.padrao) : null }; }); });
U.fixo = U.tipoNo.map(function (ga) { return ga !== 0; });
U.cargaRes = V.map(function (ga) { return ga.tipo === "reservatorio" ? m(ga.carga, 0) : 0; });
U.resPad = V.map(function (ga) { return ga.tipo === "reservatorio" ? y(R, ga.padrao) : null; });
U.tkA = V.map(function (ga) { return ga.tipo === "tanque" ? b * ga.diam * ga.diam / 4 : 0; });
U.tkMin = V.map(function (ga) { return ga.tipo === "tanque" ? m(ga.nivelMin, 0) : 0; });
U.tkMax = V.map(function (ga) { return ga.tipo === "tanque" ? m(ga.nivelMax, m(ga.nivelIni, 0)) : 0; });
U.tkIni = V.map(function (ga) { return ga.tipo === "tanque" ? m(ga.nivelIni, 0) : 0; });
U.a = []; U.b = []; U.tp = []; U.L = []; U.d = []; U.rug = []; U.r = []; U.mk = []; U.estado0 = []; U.cv = []; U.curva = []; U.vel = []; U.valv = []; U.aj = [];
for (Y = 0; Y < W.length; Y++) {
var Z = W[Y], _ = Z.tipo === "bomba" ? 1 : (Z.tipo === "valvula" ? 2 : 0);
U.a.push(U.ixNo[String(Z.de)]); U.b.push(U.ixNo[String(Z.para)]); U.tp.push(_);
var $ = m(Z.diam, 0) / 1000; U.d.push($);
U.L.push(m(Z.comp, 0)); U.rug.push(m(Z.rug, 0));
U.estado0.push(Z.estado === "fechado" ? 0 : 1);
U.cv.push(!!Z.retencao && _ === 0);
var aa = m(Z.kLocal, 0);
U.mk.push(_ === 1 || !($ > 0) ? 0 : 8 * aa / (b * b * U.g * Math.pow($, 4)));
var ba = 0;
if (_ !== 1 && $ > 0) {
if (U.formula === "HW") ba = c * U.L[Y] / (Math.pow(U.rug[Y], d) * Math.pow($, 4.871));
else ba = 8 * U.L[Y] / (b * b * U.g * Math.pow($, 5));
}
if (_ === 2) ba = 0;
U.r.push(ba);
U.curva.push(_ === 1 ? t((x(R, Z.curva) || {}).pts) : null);
U.vel.push(m(Z.velocidade, 1));
U.valv.push(_ === 2 ? Z.valvTipo : null);
U.aj.push(_ === 2 ? m(Z.ajuste, 0) : 0);
}
U.controles = n(R.controles).map(function (ga) {
return { tipo: ga.tipo, trecho: U.ixTr[String(ga.trecho)], no: ga.no != null ? U.ixNo[String(ga.no)] : null, acao: ga.acao, cond: ga.cond, valor: m(ga.valor, 0), t: m(ga.t, 0) };
}).filter(function (ga) { return ga.trecho != null; });
U.lin = new Array(U.nN); var ca = 0;
for (X = 0; X < U.nN; X++) { if (U.fixo[X]) U.lin[X] = -1; else U.lin[X] = ca++; }
U.nU = ca;
var da = [];
for (Y = 0; Y < U.nL; Y++) { var ea = U.lin[U.a[Y]], fa = U.lin[U.b[Y]]; if (ea >= 0 && fa >= 0) da.push([ea, fa]); }
U.E = z(ca, da);
return U;
}
function C(R, S) { return b * R.d[S] * R.d[S] / 4; }
function D(R, S, T) {
var U = Math.abs(T), V = R.r[S], W = R.mk[S], X, Y;
if (R.formula === "HW") {
X = V * Math.pow(U, d) + W * U * U; Y = d * V * Math.pow(U, d - 1) + 2 * W * U;
} else {
var Z = R.d[S], _ = 4 * U / (b * R.nu * Z), $ = R.rug[S] / 1000 / Z, aa = s(_, $);
var ba = U > 0 ? _ / U : 4 / (b * R.nu * Z);
X = (aa.f * V + W) * U * U; Y = 2 * (aa.f * V + W) * U + V * U * U * aa.df * ba;
}
if (Y < f) { Y = f; X = Y * U; }
return { h: T < 0 ? -X : X, g: Y };
}
function E(R, S) {
var T = R.nU, U = R.nL, V = R.nN, W = R.E, X, Y, Z;
var _ = new Array(U), $ = new Array(U), aa = 1, ba = false, ca = false, da = S.tentativas || 100, ea = S.precisao || 1e-9;
var fa = new Array(W.tam), ga = new Array(T), ha = false;
var ia = S.cargaFixa;
for (X = 1; X <= da; X++) {
var ja = [], ka = [];
for (Y = 0; Y < U; Y++) {
var la = S.st[Y], ma = S.Q[Y];
if (la === 0 || la === 3 || la === 4) { _[Y] = 1 / e; $[Y] = ma; }
else if (R.tp[Y] === 1) {
var na = R.curva[Y], oa = v(na, Math.max(ma, 0), R.vel[Y]);
var pa = Math.max(oa.g, f);
_[Y] = 1 / pa; $[Y] = -oa.h / pa;
} else if (R.tp[Y] === 2 && la === 2) {
_[Y] = 0; $[Y] = 0;
ja.push(R.b[Y]); ka.push(R.cota[R.b[Y]] + R.aj[Y]);
} else {
var qa = D(R, Y, ma);
_[Y] = 1 / qa.g; $[Y] = qa.h / qa.g;
}
}
var ra = fa; for (Z = 0; Z < W.tam; Z++) ra[Z] = 0;
for (Z = 0; Z < T; Z++) ga[Z] = 0;
var sa = new Array(T); for (Z = 0; Z < T; Z++) sa[Z] = 0;
var ta = new Array(T); for (Z = 0; Z < T; Z++) ta[Z] = 0;
for (Z = 0; Z < V; Z++) { var ua = R.lin[Z]; if (ua >= 0) sa[ua] -= S.dem[Z]; }
for (Y = 0; Y < U; Y++) {
var va = S.Q[Y] - $[Y], wa = R.lin[R.a[Y]], xa = R.lin[R.b[Y]], ya = _[Y];
if (wa >= 0) { sa[wa] -= va; ta[wa] += ya; }
if (xa >= 0) { sa[xa] += va; ta[xa] += ya; }
if (wa >= 0 && xa >= 0) {
var za = W.pos[wa], Aa = W.pos[xa], Ba = za > Aa ? za : Aa, Ca = za > Aa ? Aa : za;
ra[W.off[Ba] + Ca - W.f[Ba]] -= ya;
} else if (wa >= 0) sa[wa] += ya * S.H[R.b[Y]];
else if (xa >= 0) sa[xa] += ya * S.H[R.a[Y]];
}
for (Z = 0; Z < ja.length; Z++) { var Da = R.lin[ja[Z]]; if (Da >= 0) { ta[Da] += e; sa[Da] += e * ka[Z]; } }
for (Z = 0; Z < S.ancora.length; Z++) { var Ea = R.lin[S.ancora[Z]]; if (Ea >= 0) { ta[Ea] += e; sa[Ea] += e * R.cota[S.ancora[Z]]; } }
for (Z = 0; Z < T; Z++) { var Fa = W.pos[Z]; ra[W.off[Fa] + Fa - W.f[Fa]] = ta[Z]; ga[Fa] = sa[Z]; }
if (!A(W, ra, ga)) return { ok: false, motivo: "Sistema singular (no isolado ou rede desconectada das fontes).", iter: X };
for (Z = 0; Z < V; Z++) { var Ga = R.lin[Z]; if (Ga >= 0) S.H[Z] = ga[W.pos[Ga]]; else S.H[Z] = ia[Z]; }
var Ha = 0, Ia = 0, Ja = new Array(U);
for (Y = 0; Y < U; Y++) {
if (S.st[Y] === 2 && R.tp[Y] === 2) { Ja[Y] = 0; continue; }
Ja[Y] = S.Q[Y] - $[Y] + _[Y] * (S.H[R.a[Y]] - S.H[R.b[Y]]);
}
for (Y = 0; Y < U; Y++) if (S.st[Y] === 2 && R.tp[Y] === 2) {
var Ka = R.b[Y], La = S.dem[Ka], Ma;
for (Ma = 0; Ma < U; Ma++) { if (Ma === Y) continue; if (R.b[Ma] === Ka) La -= (S.st[Ma] === 2 && R.tp[Ma] === 2 ? S.Q[Ma] : Ja[Ma]); else if (R.a[Ma] === Ka) La += (S.st[Ma] === 2 && R.tp[Ma] === 2 ? S.Q[Ma] : Ja[Ma]); }
Ja[Y] = La;
}
for (Y = 0; Y < U; Y++) { Ha += Math.abs(Ja[Y] - S.Q[Y]); Ia += Math.abs(Ja[Y]); S.Q[Y] = Ja[Y]; }
aa = Ia > 0 ? Ha / Ia : Ha;
var Na = false;
if (X <= k && X % j === 0) Na = F(R, S);
if (aa <= ea && !Na) {
if (F(R, S)) { ba = true; continue; }
ca = true; break;
}
}
for (Y = 0; Y < U; Y++) if (S.st[Y] === 0 || S.st[Y] === 3 || S.st[Y] === 4) S.Q[Y] = 0;
return { ok: true, convergiu: ca, iter: X > da ? da : X, erro: aa };
}
function F(R, S) {
var T, U = false;
for (T = 0; T < R.nL; T++) {
var V = S.st[T], W = R.tp[T], X = R.a[T], Y = R.b[T], Z = S.H[X] - S.H[Y], _ = S.Q[T], $ = V;
if (S.aberto[T] === 0) { continue; }
if (W === 0) {
if (R.cv[T]) { if (V === 3 || V === 4) continue; $ = G(1, Z, _); }
} else if (W === 1) {
if (V === 3) continue;
var aa = R.curva[T], ba = aa.hmax * R.vel[T] * R.vel[T];
$ = (-Z > ba + g) ? 4 : 1;
if ($ === 1 && _ < -h) $ = 4;
} else if (W === 2 && R.valv[T] === "PRV") {
var ca = R.cota[Y] + R.aj[T];
if (V === 3) continue;
if (V === 2) { if (_ < -h) $ = 0; else if (S.H[X] < ca - g) $ = 1; else $ = 2; }
else if (V === 1) { if (_ < -h) $ = 0; else if (S.H[Y] > ca + g) $ = 2; else $ = 1; }
else if (V === 0) { if (S.H[X] >= ca + g && S.H[Y] < ca - g) $ = 2; else if (S.H[X] < ca - g && S.H[X] > S.H[Y] + g) $ = 1; else $ = 0; }
}
if ($ !== V) { S.st[T] = $; U = true; }
}
for (T = 0; T < R.nL; T++) {
if (S.st[T] === 0 || S.st[T] === 3 || S.st[T] === 4 || S.aberto[T] === 0) continue;
var da = R.a[T], ea = R.b[T], fa = -1, ga, ha;
if (R.tipoNo[da] === 2) { fa = da; ga = S.Q[T]; ha = S.H[da] - S.H[ea]; }
else if (R.tipoNo[ea] === 2) { fa = ea; ga = -S.Q[T]; ha = S.H[ea] - S.H[da]; }
if (fa < 0) continue;
var ia = R.cota[fa] + R.tkMax[fa], ja = R.cota[fa] + R.tkMin[fa], ka = false;
if (S.H[fa] >= ia - g) {
if (R.tp[T] === 1) { if (R.b[T] === fa) ka = true; }
else if (G(1, ha, ga) === 0) ka = true;
}
if (S.H[fa] <= ja + g) {
if (R.tp[T] === 1) { if (R.a[T] === fa) ka = true; }
else if (G(1, ha, ga) === 1) ka = true;
}
if (ka) { S.st[T] = 3; U = true; }
}
return U;
}
function G(R, S, T) {
if (Math.abs(S) > g) { if (S < -g) return 0; if (T < -h) return 0; return 1; }
if (T < -h) return 0;
return R;
}
function H(R, S) {
var T = new Array(R.nN), U, V, W = true;
for (U = 0; U < R.nN; U++) T[U] = R.fixo[U];
while (W) {
W = false;
for (V = 0; V < R.nL; V++) {
var X = S.st[V]; if (X === 0 || X === 3 || X === 4) continue;
if (T[R.a[V]] && !T[R.b[V]]) { T[R.b[V]] = true; W = true; } else if (T[R.b[V]] && !T[R.a[V]]) { T[R.a[V]] = true; W = true; }
}
}
var Y = []; for (U = 0; U < R.nN; U++) if (!T[U]) Y.push(U);
return Y;
}
function I(R, S) { if (!R || !n(R.mult).length) return 1; var T = R.mult; return m(T[((S % T.length) + T.length) % T.length], 1); }
function J(R) { return Math.round(m(R, 0) * 3600); }
function K(R, S) {
S = S || {};
var T = w(R);
if (!T.ok) return { ok: false, motivo: T.erros.join(" "), erros: T.erros };
var U = B(R, S), V = R.opcoes || {}, W, X;
var Y = Math.round(m(V.duracao, 0) * 3600), Z = Math.max(1, Math.round(m(V.passoHid, 1) * 3600)), _ = Math.max(1, Math.round(m(V.passoPadrao, 1) * 3600));
var $ = Math.max(1, Math.round(m(V.passoRel, 1) * 3600)), aa = Math.round(m(V.inicioPadrao, 0) * 3600), ba = Math.round(m(V.inicioRelogio, 0) * 3600);
var ca = m(V.multDemanda, 1);
var da = { H: new Array(U.nN), Q: new Array(U.nL), st: new Array(U.nL), dem: new Array(U.nN), aberto: new Array(U.nL), ancora: [], cargaFixa: new Array(U.nN),
precisao: m(S.precisao, 1e-9), tentativas: m(S.tentativas, 100) };
var ea = U.tkIni.slice(), fa = T.avisos.slice();
for (X = 0; X < U.nL; X++) {
da.aberto[X] = U.estado0[X]; da.st[X] = U.estado0[X] ? 1 : 0;
var ga = C(U, X);
if (U.tp[X] === 1) { var ha = U.curva[X]; da.Q[X] = ha.tipo === "pot" ? ha.qmax * 0.5 : ha.qmax * 0.5; if (ha.tipo === "pot") { var ia = ha.hmax; da.Q[X] = Math.pow(0.5 * ha.h0 / ha.r, 1 / ha.n); } }
else da.Q[X] = (U.estado0[X] ? 1 : 0) * 0.3048 * ga + (U.estado0[X] ? 0 : 0);
if (!U.estado0[X]) da.Q[X] = 0;
if (U.tp[X] === 2) { da.st[X] = U.estado0[X] ? 1 : 0; }
}
var ja = { ok: true, nos: U.nid.slice(), trechos: U.lid.slice(), passos: [], avisos: fa, naoConvergiu: 0 };
var ka = 0, la = 0, ma = 0, na = {};
var oa = da.aberto.slice();
while (true) {
for (X = 0; X < U.nL; X++) if (da.st[X] === 3 || da.st[X] === 4) da.st[X] = da.aberto[X] ? 1 : 0;
var pa = Math.floor((ka + aa) / _);
for (W = 0; W < U.nN; W++) {
if (U.tipoNo[W] === 1) da.cargaFixa[W] = U.cargaRes[W] * I(U.resPad[W], pa), da.H[W] = da.cargaFixa[W];
else if (U.tipoNo[W] === 2) { da.cargaFixa[W] = U.cota[W] + ea[W]; da.H[W] = da.cargaFixa[W]; }
else {
var qa = U.dem0[W] * I(U.demPad[W], pa), ra = U.demExtra[W], sa;
for (sa = 0; sa < ra.length; sa++) qa += ra[sa].q * I(ra[sa].pad, pa);
da.dem[W] = qa * ca;
if (ma === 0) da.H[W] = da.H[W] != null && l(da.H[W]) ? da.H[W] : 0;
}
}
if (ma === 0) {
var ta = 0, ua = 0; for (W = 0; W < U.nN; W++) if (U.fixo[W]) { ta += da.cargaFixa[W]; ua++; }
for (W = 0; W < U.nN; W++) if (!U.fixo[W]) da.H[W] = ta / Math.max(ua, 1);
}
N(U, da, ka, ba, ea, na);
for (X = 0; X < U.nL; X++) if (U.tp[X] === 2 && U.valv[X] === "PRV" && da.aberto[X] && da.st[X] === 1 && ma === 0) da.st[X] = 2;
var va = H(U, da);
da.ancora = va;
var wa = E(U, da);
if (!wa.ok) { ja.ok = false; ja.motivo = wa.motivo + " (t = " + (ka / 3600) + " h)"; return ja; }
if (!wa.convergiu) { ja.naoConvergiu++; fa.push("Nao convergiu em t = " + (ka / 3600).toFixed(2) + " h (erro relativo " + wa.erro.toExponential(2) + ")."); }
for (W = 0; W < va.length; W++) da.dem[va[W]] = da.dem[va[W]];
var xa = M(U, da, ka, ea, wa, la === ka || ka === 0 || ka % $ === 0, va);
ja.passos.push(xa);
ma++;
if (ka >= Y) break;
var ya = Z, za = _ - ((ka + aa) % _); if (za > 0 && za < ya) ya = za;
za = $ - (ka % $); if (za > 0 && za < ya) ya = za;
for (W = 0; W < U.nN; W++) if (U.tipoNo[W] === 2) {
var Aa = -da.dem[W];
Aa = xa._qTanque[W]; var Ba = U.tkA[W];
if (Math.abs(Aa) > h) {
if (Aa > 0 && ea[W] < U.tkMax[W]) { za = Math.round((U.tkMax[W] - ea[W]) * Ba / Aa); if (za > 0 && za < ya) ya = za; }
else if (Aa < 0 && ea[W] > U.tkMin[W]) { za = Math.round((U.tkMin[W] - ea[W]) * Ba / Aa); if (za > 0 && za < ya) ya = za; }
}
}
za = O(U, da, ka, ba, ea, xa._qTanque, na); if (za > 0 && za < ya) ya = za;
if (ka + ya > Y) ya = Y - ka;
for (W = 0; W < U.nN; W++) if (U.tipoNo[W] === 2) {
var Ca = ea[W] + xa._qTanque[W] * ya / U.tkA[W];
if (Ca > U.tkMax[W]) Ca = U.tkMax[W]; if (Ca < U.tkMin[W]) Ca = U.tkMin[W];
ea[W] = Ca;
}
ka += ya;
for (X = 0; X < U.nL; X++) delete xa._qTanque;
}
for (W = 0; W < ja.passos.length; W++) delete ja.passos[W]._qTanque;
ja.avisos = fa.concat(L(ja, U));
return ja;
}
function L(R, S) { var T = {}, U = []; R.passos.forEach(function (V) { V.desconectados.forEach(function (W) { T[W] = 1; }); }); Object.keys(T).forEach(function (V) { U.push("No " + V + " sem ligacao com nenhuma fonte (trechos fechados): pressao nao calculada."); }); return U; }
function M(R, S, T, U, V, W, X) {
var Y, Z, _ = R.nN, $ = new Array(_), aa = [], ba = [], ca = [], da = [];
for (Y = 0; Y < _; Y++) $[Y] = 0;
for (Z = 0; Z < R.nL; Z++) { $[R.b[Z]] += S.Q[Z]; $[R.a[Z]] -= S.Q[Z]; }
var ea = {}; X.forEach(function (ra) { ea[ra] = 1; });
var fa = {};
for (Y = 0; Y < _; Y++) {
var ga = !!ea[Y];
aa.push(ga ? null : S.H[Y]);
ba.push(ga ? null : S.H[Y] - R.cota[Y]);
if (R.tipoNo[Y] === 0) { ca.push(ga ? 0 : S.dem[Y] * 1000); da.push(null); }
else { ca.push(-$[Y] * 1000); da.push(R.tipoNo[Y] === 2 ? U[Y] : null); }
}
var ha = [], ia = [], ja = [], ka = [], la = [];
for (Z = 0; Z < R.nL; Z++) {
var ma = S.Q[Z], na = R.tp[Z] === 1 ? 0 : C(R, Z), oa = S.st[Z];
ha.push(ma * 1000);
ia.push(na > 0 ? ma / na : 0);
var pa = S.H[R.a[Z]] - S.H[R.b[Z]];
ja.push(R.tp[Z] === 1 ? -pa : pa);
ka.push(R.tp[Z] === 0 && R.L[Z] > 0 ? Math.abs(pa) / R.L[Z] * 1000 : 0);
la.push(["fechado", "aberto", "ativo", "fechado (tanque)", "fechado (bomba sem carga)"][oa]);
}
var qa = { t: T, relatorio: !!W, carga: aa, pressao: ba, demanda: ca, nivel: da, vazao: ha, velocidade: ia, perda: ja, gradiente: ka, status: la,
iter: V.iter, erro: V.erro, convergiu: V.convergiu, desconectados: X.map(function (ra) { return R.nid[ra]; }) };
qa._qTanque = $;
return qa;
}
function N(R, S, T, U, V, W) {
var X;
for (X = 0; X < R.controles.length; X++) {
var Y = R.controles[X], Z = false;
if (Y.tipo === "tempo") Z = (Math.round(Y.t * 3600) === T);
else if (Y.tipo === "hora") Z = (((T + U) % 86400) === Math.round(Y.t * 3600));
else if (Y.tipo === "nivel" && Y.no != null) {
var _ = R.tipoNo[Y.no] === 2 ? V[Y.no] : S.H[Y.no] - R.cota[Y.no];
if (Y.cond === "abaixo" && _ <= Y.valor + g) Z = true;
else if (Y.cond === "acima" && _ >= Y.valor - g) Z = true;
}
if (!Z) continue;
var $ = Y.trecho;
if (Y.acao === "fechado") { if (S.aberto[$] !== 0) { S.aberto[$] = 0; S.st[$] = 0; } }
else if (Y.acao === "aberto") { if (S.aberto[$] !== 1) { S.aberto[$] = 1; S.st[$] = 1; if (R.tp[$] === 1) S.Q[$] = Math.max(S.Q[$], 1e-4); } }
}
}
function O(R, S, T, U, V, W, X) {
var Y, Z = 0;
for (Y = 0; Y < R.controles.length; Y++) {
var _ = R.controles[Y], $ = 0;
if ((_.acao === "aberto" && S.aberto[_.trecho]) || (_.acao === "fechado" && !S.aberto[_.trecho])) continue;
if (_.tipo === "tempo") { var aa = Math.round(_.t * 3600); if (aa > T) $ = aa - T; }
else if (_.tipo === "hora") { var ba = Math.round(_.t * 3600), ca = (T + U) % 86400; $ = ba > ca ? ba - ca : ba + 86400 - ca; }
else if (_.tipo === "nivel" && _.no != null && R.tipoNo[_.no] === 2) {
var da = V[_.no], ea = W[_.no];
if (_.cond === "abaixo" && ea < 0 && da > _.valor) $ = Math.round((_.valor - da) * R.tkA[_.no] / ea);
else if (_.cond === "acima" && ea > 0 && da < _.valor) $ = Math.round((_.valor - da) * R.tkA[_.no] / ea);
}
if ($ > 0 && (Z === 0 || $ < Z)) Z = $;
}
return Z;
}
function P(R, S) {
var T = JSON.parse(JSON.stringify(R)); T.opcoes = T.opcoes || {}; T.opcoes.duracao = 0;
var U = K(T, S);
if (!U.ok) return U;
var V = U.passos[0];
return { ok: true, nos: U.nos, trechos: U.trechos, carga: V.carga, pressao: V.pressao, demanda: V.demanda, vazao: V.vazao, velocidade: V.velocidade, perda: V.perda, gradiente: V.gradiente, status: V.status, iter: V.iter, erro: V.erro, convergiu: V.convergiu, avisos: U.avisos, desconectados: V.desconectados };
}
var Q = {
VERSAO: 1, K_HW: c, normalizar: w, compilar: B, simular: K, resolver: P, ajustarCurva: t, bombaGanho: v,
atrito: s, perdaTrecho: D, montarEstrutura: z, cholPerfil: A
};
a.InfRede = Q;
if (typeof module !== "undefined" && module.exports) module.exports = Q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
