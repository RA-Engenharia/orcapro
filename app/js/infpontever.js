/*RA:98e31f15e5a0f8c92d30efe26fcf1fa8:2fb36910015aecd10e75be9689c508ec*/
(function (a) {
"use strict";
function b(H, I) { if (a[H]) return a[H]; if (typeof require === "function") { try { return require(I); } catch (J) {} } return null; }
function c() { return b("ConcViga", "./concviga.js"); }
function d() { return b("ConcDadosCalc", "./concdadoscalc.js"); }
function e() { return b("InfPonteDados", "./infpontedados.js"); }
function f(H) { return Array.isArray(H) ? H : []; }
function g(H) { return typeof H === "number" && isFinite(H); }
function h(H, I) { if (H == null || H === "") return I; var J = Number(String(H).replace(",", ".")); return isFinite(J) ? J : I; }
function i(H) { return Math.round(H * 100) / 100; }
function j(H) { return Math.round(H * 1000) / 1000; }
function k(H, I) { var J = d(); return J ? J.v(H, I) : I; }
function l(H, I) { return g(H) ? (Math.round(H * Math.pow(10, I)) / Math.pow(10, I)).toString().replace(".", ",") : "—"; }
function m(H) { return Math.PI * (H / 10) * (H / 10) / 4; }
function n(H) { var I = d(); return I ? I.fonteDe(H) : ""; }
function o(H) {
var I = 0, J = 0, K = 0;
H.forEach(function (N) {
var O = 0, P = 0, Q = 0, R;
for (R = 0; R < N.length; R++) { var S = N[R], T = N[(R + 1) % N.length], U = S[0] * T[1] - T[0] * S[1]; O += U; P += (S[1] + T[1]) * U; Q += (S[1] * S[1] + S[1] * T[1] + T[1] * T[1]) * U; }
var V = O < 0 ? -1 : 1; I += V * O / 2; J += V * P / 6; K += V * Q / 12;
});
var L = J / I, M = K - I * L * L;
return { A: I, yg: L, Ic: M };
}
function p(H, I, J) {
var K = function (O) { return O * 100; }, L = H.h - H.ts - H.ti, M = K(I), N;
N = [[-K(H.bs) / 2, M], [K(H.bs) / 2, M], [K(H.bs) / 2, M + K(H.ts)], [K(H.tw) / 2, M + K(H.ts)], [K(H.tw) / 2, M + K(H.ts + L)], [K(H.bi) / 2, M + K(H.ts + L)], [K(H.bi) / 2, M + K(H.h)], [-K(H.bi) / 2, M + K(H.h)], [-K(H.bi) / 2, M + K(H.ts + L)], [-K(H.tw) / 2, M + K(H.ts + L)], [-K(H.tw) / 2, M + K(H.ts)], [-K(H.bs) / 2, M + K(H.ts)]];
return [[[-J / 2, 0], [J / 2, 0], [J / 2, K(I)], [-J / 2, K(I)]], N];
}
function q(H, I, J) {
var K = c(), L = H.h - I.yg, M = I.Ic / L, N = k("mdMinCoefW0", 0.8) * M * J.fctkSup, O = K.flexao({ bw: H.bw, h: H.h, d: H.d, dl: H.dl, bf: H.bf, hf: H.hf }, N, J), P = O.ok ? O.As : 0, Q = k("taxaMinAbsolutaFlexao", 0.0015), R = Q * I.A, S = Math.max(P, R);
return { As: S, AsMd: P, AsRho: R, Ac: I.A, Mmin: N, W0: M, passos: [{ id: "min.W0", nome: "Módulo de resistência da seção REAL (mesa + alma + bulbo), fibra tracionada", valor: M, unidade: "cm³", formula: "W0 = Ic/yt", item: "NBR 6118 17.3.5.2.1" }, { id: "min.Mdmin", nome: "Momento mínimo", valor: N, unidade: "kN·cm", formula: "Md,mín = 0,8·W0·fctk,sup", item: "NBR 6118 17.3.5.2.1" }, { id: "min.AsMd", nome: "Armadura que equilibra Md,mín", valor: P, unidade: "cm²", formula: "dimensionamento da seção T a Md,mín", item: "NBR 6118 17.3.5.2.1" }, { id: "min.AsRho", nome: "Armadura pela taxa mínima absoluta", valor: R, unidade: "cm²", formula: "ρmín·Ac = 0,15 % · " + l(I.A, 1) + " cm² (área real)", item: "NBR 6118 17.3.5.2.1" }, { id: "min.As", nome: "Armadura mínima de tração", valor: S, unidade: "cm²", formula: "As,mín = maior dos dois", item: "NBR 6118 17.3.5.2.1" }] };
}
function r(H) {
var I = H.envs, J = I[0].x.length, K = { x: I[0].x.slice(), Msd: [], Vsd: [], Mg: [], Mqk: [], Mfreq: [], Mqp: [], Vg: [], Vqk: [], Mrara: [] }, L, M;
for (L = 0; L < J; L++) {
var N = { Msd: -Infinity, Vsd: 0, Mg: -Infinity, Mqk: -Infinity, Mfreq: -Infinity, Mqp: -Infinity, Vg: 0, Vqk: 0, Mrara: -Infinity };
for (M = 0; M < I.length; M++) {
var O = I[M];
N.Msd = Math.max(N.Msd, O.MsdELU[L]); N.Vsd = Math.max(N.Vsd, Math.abs(O.VsdELU[L]), Math.abs(O.VsdNeg[L])); N.Mg = Math.max(N.Mg, O.Mg[L]); N.Mqk = Math.max(N.Mqk, O.Mqk[L]);
N.Mfreq = Math.max(N.Mfreq, O.MfreqELS[L]); N.Mqp = Math.max(N.Mqp, O.MqpELS[L]); N.Mrara = Math.max(N.Mrara, O.MraraELS[L]); N.Vg = Math.max(N.Vg, Math.abs(O.Vg[L])); N.Vqk = Math.max(N.Vqk, Math.abs(O.VqkMax[L]), Math.abs(O.VqkMin[L]));
}
Object.keys(N).forEach(function (P) { K[P].push(N[P]); });
}
return K;
}
function s(H, I, J, K, L) {
var M = c(), N = K * Math.PI / 180, O = M.cisalhamento(H, I, J, L || {});
var P = H.bw, Q = H.d, R = 1 - J.fck / k("alphaV2Divisor", 250), S = 1 / Math.tan(N), T = Math.sin(N);
if (!(K >= 30 - 1e-9 && K <= 45 + 1e-9)) return { ok: false, motivo: "θ do modelo II fora de 30° a 45° (17.4.2.3)", modelo: "II" };
var U = 0.54 * R * J.fcd * P * Q * T * T * S;
var V = { ok: true, modelo: "II", theta: K, VRd2: U, Vsd: I, passos: [], avisos: [] };
if (I > U) { V.ok = false; V.motivo = "VSd > VRd2 (modelo II, θ = " + K + "°): esmagamento da biela — aumente bw, h, fck ou θ"; V.razaoBiela = I / U; return V; }
var W = O.Vc0 != null ? O.Vc0 : k("vc0Coef", 0.6) * J.fctd * P * Q, X = I <= W ? W : Math.max(0, W * (U - I) / (U - W));
var Y = Math.max(I - X, 0), Z = O.fywd, _ = Y / (k("bracoZCoef", 0.9) * Q * Z * S);
V.Vc0 = W; V.Vc = X; V.Vsw = Y; V.fywd = Z; V.AswSCalc = _ * 100; V.AswSMin = O.AswSMin; V.AswS = Math.max(_ * 100, O.AswSMin);
V.governa = _ * 100 >= O.AswSMin ? "cálculo" : "mínima"; V.alfa = O.alfa;
var $ = I > k("estriboLimiarVd", 0.67) * U, aa = I <= k("estriboStLimiarVd", 0.2) * U;
V.smax = $ ? Math.min(k("estriboSmaxFracaoD2", 0.3) * Q, k("estriboSmaxTeto2Mm", 200) / 10) : Math.min(k("estriboSmaxFracaoD1", 0.6) * Q, k("estriboSmaxTeto1Mm", 300) / 10);
V.stmax = aa ? Math.min(k("estriboStMaxFracaoD1", 1) * Q, k("estriboStTeto1Mm", 800) / 10) : Math.min(k("estriboStMaxFracaoD2", 0.6) * Q, k("estriboStTeto2Mm", 350) / 10);
V.al = 0.5 * Q * S;
V.al = Math.max(V.al, 0.5 * Q);
return V;
}
function t(H, I, J, K, L, M, N, O) {
var P = c(), Q = H.props, R = k("wkLimiteCAAmm", [0.4, 0.3, 0.3, 0.2])[Math.max(1, Math.min(4, Math.round(M))) - 1], S = I.alphaE;
var T = k("mrAlphaT", 1.2), U = H.h - Q.yg, V = T * I.fctkInf * Q.Ic / U;
if (L <= V) return { ok: true, fissurada: false, wk: 0, limite: R, razao: 0, Mr: V, nota: "Mser ≤ Mr (estádio I): sem fissura" };
var W = P.estadioII({ bw: H.bw, d: H.d, dl: H.dl, bf: H.bf, hf: H.hf }, J, 0, S), X = L * (H.d - W.x) * S / W.III;
var Y = P.areaEnvolvimento(H.bi, N, O, { phi: K.phi, n: K.camadas[0] }, H.h, W.x), Z = m(K.phi) / Y.Acr, _ = P.abertura(K.phi / 10, X, Z, I.fctm, I.Es);
return { ok: true, fissurada: true, wk: _.wk * 10, wk1: _.wk1 * 10, wk2: _.wk2 * 10, sigma: X, xII: W.x, III: W.III, rho: Z, Acr: Y.Acr, Mr: V, limite: R, razao: _.wk * 10 / R };
}
function u(H, I, J, K, L, M, N, O) {
var P = c(), Q = H.props, R = I.alphaE, S = H.h - Q.yg, T = k("mrAlphaT", 1.2) * I.fctm * Q.Ic / S, U = Q.Ic, V = I.Ecs * U;
var W = P.estadioII({ bw: H.bw, d: H.d, dl: H.dl, bf: H.bf, hf: H.hf }, J, 0, R), X = K > T, Y = X ? Math.pow(T / K, 3) : 1;
var Z = X ? Math.min(I.Ecs * (Y * U + (1 - Y) * W.III), V) : V;
var _ = 5 * K * L * L / (48 * Z), $ = h(M, 70), aa = Math.max(0.1, h(N, 1)), ba = P.xiTempo($) - P.xiTempo(aa), ca = ba / 1;
var da = _ * (1 + ca), ea = L / k("flechaLimiteVisualDivisor", 250);
var fa = null;
if (O && O.Mqk > 0) {
var ga = O.Mtot > 0 ? O.Mtot : O.Mqk, ha = ga > T, ia = ha ? Math.pow(T / ga, 3) : 1, ja = ha ? Math.min(I.Ecs * (ia * U + (1 - ia) * W.III), V) : V;
var ka = 5 * O.Mqk * L * L / (48 * ja), la = L / k("vibracaoLimiteDivisor", 350);
fa = { ok: ka <= la + 1e-9, a: ka, limite: la, razao: ka / la, Mqk: O.Mqk, Ma: ga, EI: ja };
}
return { ok: true, fissurada: X, Mr: T, EI: Z, Ic: U, III: W.III, xII: W.x, ai: _, alphaF: ca, at: da, limite: ea, razao: da / ea, t: $, t0: aa, vibracao: fa };
}
function v(H, I) { var J = Object.keys(I).map(Number).sort(function (M, N) { return M - N; }), K, L = null; for (K = 0; K < J.length; K++) { if (H <= J[K] + 1e-9) { L = I[String(J[K])]; if (L == null) L = I[J[K]]; break; } } if (L == null) { L = I[String(J[J.length - 1])]; if (L == null) L = I[J[J.length - 1]]; } return L; }
function w(H, I, J, K, L, M, N, O) {
var P = c(), Q = N.alfaEFad.valor, R = P.estadioII({ bw: H.bw, d: H.d, dl: H.dl, bf: H.bf, hf: H.hf }, J, 0, Q), S = Q * M * L * (H.d - R.x) / R.III * 10;
var T = Math.round(O) === 4 ? N.dfsdMarinhoIV.valor : v(K, N.dfsdRetas.valor), U = N.gammaFFad.valor;
return { ok: U * S <= T + 1e-9, dSigma: S, limite: T, razao: U * S / T, psi1: M, dM: L, xII: R.x, III: R.III, alfaE: Q, gammaF: U, phi: K, caa: O };
}
function x(H, I, J, K, L, M, N, O, P, Q) {
var R = H.d, S = O.vcFadFator.valor, T = O.gammaFFad.valor, U = k("bracoZCoef", 0.9) * R;
var V = Q > 0 && Q < 45 - 1e-9 ? 1 / Math.sqrt(Math.tan(Q * Math.PI / 180)) : 1;
function W($) { var aa = Math.max(0, $ - S * M); return J > 0 ? aa / (U * (J / 100) * V) * 10 : Infinity; }
var X = W(K + N * L), Y = W(K), Z = X - Y, _ = Math.round(P) === 4 ? O.dfsdMarinhoIV.valor : O.dfsdEstribo.valor;
return { ok: T * Z <= _ + 1e-9, dSigma: Z, sigmaMax: X, sigmaMin: Y, limite: _, razao: T * Z / _, psi1: N, fVc: S, cotThetaCor: V };
}
function y(H, I, J, K, L) {
var M = c(), N = L.alfaEFad.valor, O = M.estadioII({ bw: H.bw, d: H.d, dl: H.dl, bf: H.bf, hf: H.hf }, J, 0, N), P = K * O.x / O.III * 10, Q = Math.max(0, (O.x - 30) / O.x);
var R = 1 / (1.5 - 0.5 * Q), S = L.gammaFFad.valor, T = L.fcdFadFator.valor * I.fcd * 10;
return { ok: R * S * P <= T + 1e-9, sigmaMax: P, eta: R, razaoSigma: Q, limite: T, razao: R * S * P / T, Mfad: K, xII: O.x, III: O.III };
}
function z(H, I, J) {
var K = k("estriboEspMinCm", 7), L = [6.3, 8, 10, 12.5].filter(function (T) { return T <= k("estriboPhiMaxFracaoBw", 0.1) * I * 10 + 1e-9; }), M = I >= 30 ? [2, 4] : [2], N, O;
for (O = 0; O < M.length; O++) for (N = 0; N < L.length; N++) {
var P = L[N], Q = M[O], R = Q * m(P) * 100 / H, S = Math.floor(Math.min(R, J) / 0.5) * 0.5;
if (S >= K) return { ok: true, phi: P, s: S, pernas: Q, AswSEf: Q * m(P) * 100 / S, aco: "CA50" };
}
return { ok: false, motivo: "nenhuma bitola de estribo atende Asw/s = " + l(H, 1) + " cm²/m com a alma de " + l(I, 0) + " cm (φ ≤ bw/10; s ≥ " + K + " cm): aumente a alma (bw), a altura ou o fck" };
}
function A(H, I, J, K, L, M, N) {
var O = c(), P = J.viga, Q = H._g.G, R = Q.hL, S = Q.n, T = Q.esp, U = I.vao.Lt, V = U * 100;
var W = (R + P.h) * 100, X = P.tw * 100, Y = P.bi * 100, Z = R * 100, _ = K.caa, $ = O.cobrimento(_, L.fck, K.controleRigoroso), aa = k("dmaxAgregadoMm", 19);
var ba = Infinity, ca = null, da;
for (da = 0; da < S; da++) {
var ea = Q.xs[da], fa = da === 0 ? { b4: (ea - Q.xL - P.tw / 2) * 100 } : { b2: (T - P.tw) * 100 }, ga = da === S - 1 ? { b4: (Q.xR - ea - P.tw / 2) * 100 } : { b2: (T - P.tw) * 100 };
var ha = O.larguraColaborante(X, V, "biapoiado", [fa, ga]);
if (ha.ok && ha.bf < ba) { ba = ha.bf; ca = ha; }
}
var ia = Math.min(ba, (T + 0) * 100);
var ja = r(I), ka = ja.x.length, la;
var ma = Math.max.apply(null, ja.Msd), na = ja.Msd.indexOf(ma), oa = Math.max.apply(null, ja.Vsd);
var pa = { n: I.vao.n, Lt: U, ok: true, avisos: [], pendencias: [], env: ja, secao: { h: W, bw: X, bi: Y, bf: ia, hf: Z, cob: $, bfInfo: ca ? ca.passos : [], bfLimitadoPorEsp: ia < ba - 1e-9 } };
var qa = ma * 100;
var ra = o(p(P, R, ia)), sa = 8, ta = $ + sa / 10 + 1.0, ua = W - ($ + sa / 10 + 3.0), va = null, wa = null, xa = null, ya;
for (ya = 0; ya < 8; ya++) {
wa = O.flexao({ bw: X, h: W, d: ua, dl: ta, bf: ia, hf: Z }, qa, L);
if (!wa.ok) { pa.ok = false; pa.motivo = "Flexão: " + wa.motivo; return pa; }
xa = q({ bw: X, h: W, d: ua, dl: ta, bf: ia, hf: Z }, ra, L);
va = O.escolherBarras(Math.max(wa.As, xa.As), Y, $, sa, aa, { phiMin: 16, phiMax: 32 });
if (!va.ok) { pa.ok = false; pa.motivo = "Barras da longarina: " + va.motivo; return pa; }
var za = W - va.acg; if (Math.abs(za - ua) < 0.05) { ua = za; break; } ua = za;
}
wa = O.flexao({ bw: X, h: W, d: ua, dl: ta, bf: ia, hf: Z }, qa, L);
var Aa = Math.max(wa.As, xa.As);
if (va.AsEf + 1e-9 < Aa) { va = O.escolherBarras(Aa * 1.0001, Y, $, sa, aa, { phiMin: 16, phiMax: 32 }); ua = W - va.acg; wa = O.flexao({ bw: X, h: W, d: ua, dl: ta, bf: ia, hf: Z }, qa, L); }
var Ba = O.resistente({ bw: X, h: W, d: ua, dl: ta, bf: ia, hf: Z }, va.AsEf, 0, L);
var Ca = O.asMax({ bw: X, h: W, bf: ia, hf: Z }, { mesaComprimida: true });
pa.flexao = { Md: ma, As: wa.As, AsMin: xa.As, AsReq: Math.max(wa.As, xa.As), AsEf: va.AsEf, dominio: wa.dominio, xd: wa.xd, modo: wa.modo, dupla: wa.dupla, d: ua, dl: ta, Mrd: Ba.Mrd / 100, razao: ma / (Ba.Mrd / 100), AsMax: Ca.valor, posX: I.vao.Lt * na / (ka - 1), passos: wa.passos, passosMin: xa.passos, ok: !wa.dupla && wa.dominio !== 4 && va.AsEf >= Aa - 1e-9 && ma <= Ba.Mrd / 100 + 1e-6 && va.AsEf <= Ca.valor };
if (wa.dupla) pa.avisos.push("Vão " + pa.n + ": a flexão pede armadura dupla (x/d > 0,45): aumente a altura da viga ou o fck — não resolvido automaticamente.");
if (wa.dominio === 4) pa.avisos.push("Vão " + pa.n + ": domínio 4 (superarmada): aumente a seção.");
pa.barras = { phi: va.phi, n: va.n, camadas: va.camadas, AsEf: va.AsEf, acg: va.acg, ah: va.ah, av: va.av, texto: va.texto };
var Da = ua, Ea = [[0, 0.25], [0.25, 0.75], [0.75, 1]], Fa = [], Ga = true;
Ea.forEach(function (Ua, Va) {
var Wa = 0, Xa; for (Xa = 0; Xa < ka; Xa++) { var Ya = Xa / (ka - 1); if (Ya >= Ua[0] - 1e-9 && Ya <= Ua[1] + 1e-9 && ja.Vsd[Xa] > Wa) Wa = ja.Vsd[Xa]; }
var Za = K.modeloCis === "II" ? s({ bw: X, d: Da }, Wa, L, K.theta, { fywkMPa: K.fyk }) : O.cisalhamento({ bw: X, d: Da }, Wa, L, { fywkMPa: K.fyk });
if (!Za.ok) { Ga = false; Fa.push({ zona: Va + 1, Vsd: Wa, ok: false, motivo: Za.motivo, razaoBiela: Za.razaoBiela, x0: Ua[0] * U, x1: Ua[1] * U }); return; }
var _a = -1, $a = 0, ab; for (ab = 0; ab < ka; ab++) { var bb = ab / (ka - 1); if (bb >= Ua[0] - 1e-9 && bb <= Ua[1] + 1e-9 && ja.Vqk[ab] > $a) { $a = ja.Vqk[ab]; _a = ab; } }
var cb = M.psi1FadViga.valor, db = M.vcFadFator.valor, eb = Za.Vc, fb = Za.theta || 45, gb = fb < 45 - 1e-9 ? 1 / Math.sqrt(Math.tan(fb * Math.PI / 180)) : 1, hb = _a >= 0 ? ja.Vg[_a] : 0;
var ib = Math.max(0, hb + cb * $a - db * eb) - Math.max(0, hb - db * eb), jb = ib > 0 ? ib / (k("bracoZCoef", 0.9) * Da * gb * ((Math.round(_) === 4 ? M.dfsdMarinhoIV.valor : M.dfsdEstribo.valor) / 10)) * 100 : 0;
var kb = Math.max(Za.AswS, jb), lb = z(kb, X, Za.smax);
if (!lb.ok) { Ga = false; Fa.push({ zona: Va + 1, Vsd: Wa, ok: false, motivo: lb.motivo, x0: Ua[0] * U, x1: Ua[1] * U }); return; }
Fa.push({ zona: Va + 1, Vsd: Wa, ok: true, modelo: Za.modelo || "I", theta: Za.theta || 45, VRd2: Za.VRd2, Vc: Za.Vc, Vsw: Za.Vsw, AswS: kb, AswSELU: Za.AswS, AswSFad: jb, AswSCalc: Za.AswSCalc, AswSMin: Za.AswSMin, governa: jb > Za.AswS + 1e-9 ? "fadiga" : Za.governa, smax: Za.smax, stmax: Za.stmax, phi: lb.phi, s: lb.s, AswSEf: lb.AswSEf, pernas: lb.pernas, al: Za.al != null ? Za.al : O.decalagem(Wa, Za.Vc, Da, 90).a,
x0: Ua[0] * U, x1: Ua[1] * U, Vc0: Za.Vc0, Vg: hb, Vqk: $a, passos: Za.passos });
});
pa.cisalhamento = { ok: Ga, zonas: Fa, modelo: K.modeloCis === "II" ? "II" : "I", theta: K.modeloCis === "II" ? K.theta : 45, d: Da };
if (!Ga) { pa.ok = false; pa.motivo = "Cisalhamento: " + Fa.filter(function (Ua) { return !Ua.ok; }).map(function (Ua) { return "zona " + Ua.zona + ": " + Ua.motivo; }).join("; "); }
var Ha = o(p(P, R, ia)), Ia = { h: W, bw: X, bi: Y, bf: ia, hf: Z, d: ua, dl: ta, props: Ha };
pa.secao.A = Ha.A; pa.secao.Ic = Ha.Ic; pa.secao.yg = Ha.yg;
var Ja = Math.max.apply(null, ja.Mfreq) * 100, Ka = Math.max.apply(null, ja.Mqp) * 100, La = Ga ? Fa[0].phi : sa;
var Ma = t(Ia, L, va.AsEf, va, Ja, _, $, La), Na = u(Ia, L, va.AsEf, Ka, V, K.tMeses, K.t0Meses, { Mqk: Math.max.apply(null, ja.Mqk) * 100, Mtot: Math.max.apply(null, ja.Mg.map(function (Ua, Va) { return Ua + ja.Mqk[Va]; })) * 100 });
pa.els = { wk: Ma, flecha: Na, Mfreq: Ja / 100, Mqp: Ka / 100, ok: Ma.razao <= 1 + 1e-9 && Na.razao <= 1 + 1e-9 && (!Na.vibracao || Na.vibracao.ok) };
if (!pa.els.ok) pa.avisos.push("Vão " + pa.n + ": ELS " + (Ma.razao > 1 ? "abertura de fissura wk = " + l(Ma.wk, 3) + " mm > " + Ma.limite + " mm" : "") + (Na.razao > 1 ? (Ma.razao > 1 ? "; " : "") + "flecha " + l(Na.at, 2) + " cm > " + l(Na.limite, 2) + " cm" : "") + (Na.vibracao && !Na.vibracao.ok ? (Ma.razao > 1 || Na.razao > 1 ? "; " : "") + "vibração (carga acidental) " + l(Na.vibracao.a, 2) + " cm > ℓ/350 = " + l(Na.vibracao.limite, 2) + " cm" : "") + ".");
var Oa = Math.max.apply(null, ja.Mqk) * 100, Pa = w(Ia, L, va.AsEf, va.phi, Oa, M.psi1FadViga.valor, M, _);
var Qa = null, Ra = [];
if (Ga) Fa.forEach(function (Ua) { var Va = x(Ia, L, Ua.AswSEf, Ua.Vg, Ua.Vqk, Ua.Vc, M.psi1FadViga.valor, M, _, Ua.theta); Va.zona = Ua.zona; Ra.push({ zona: Ua.zona, dSigma: Va.dSigma, razao: Va.razao }); if (!Qa || Va.razao > Qa.razao) Qa = Va; });
var Sa = 0; for (la = 0; la < ka; la++) Sa = Math.max(Sa, (ja.Mg[la] + M.psi1FadViga.valor * ja.Mqk[la]) * 100);
var Ta = y(Ia, L, va.AsEf, Sa, M);
pa.fadiga = { flexao: Pa, estribo: Qa, estriboPorZona: Ra, concreto: Ta, ok: Pa.ok && (!Qa || Qa.ok) && Ta.ok };
if (!Ta.ok) pa.avisos.push("Vão " + pa.n + ": fadiga do concreto à compressão: ηc·σc,máx = " + l(Ta.eta * Ta.sigmaMax, 2) + " MPa > 0,45·fcd = " + l(Ta.limite, 2) + " MPa (23.5.4.1).");
if (!Pa.ok) pa.avisos.push("Vão " + pa.n + ": fadiga da armadura longitudinal: Δσs = " + l(Pa.dSigma, 1) + " MPa > " + l(Pa.limite, 0) + " MPa (NBR 6118:2014 Tabela 23.2).");
if (Qa && !Qa.ok) pa.avisos.push("Vão " + pa.n + ": fadiga dos estribos: Δσsw = " + l(Qa.dSigma, 1) + " MPa > " + l(Qa.limite, 0) + " MPa.");
pa.pele = O.pele(X, W, ua, W - va.acg - 2 * $);
pa.ok = pa.ok && pa.flexao.ok && Ga && pa.els.ok && pa.fadiga.ok;
return pa;
}
function B(H, I, J) {
var K = k("lajeEspacamentoMaxFracaoH", 2), L = k("lajeEspacamentoMaxCm", 20), M = Math.min(L, K * I), N, O = null;
var P = [10, 12.5, 16, 20];
for (N = 0; N < P.length; N++) {
var Q = P[N], R = m(Q), S = Math.floor(Math.min(100 * R / H, M) / 2.5) * 2.5;
if (S >= 10) { O = { phi: Q, s: S, AsEf: 100 * R / S, n1: Math.round(100 / S) }; break; }
}
return O;
}
function C(H, I, J, K, L, M, N, O, P, Q) {
var R = c(), S = { bw: 100, h: M, d: M - (N + 0.8), dl: 4 }, T = R.flexao(S, I * 100, O);
if (!T.ok) return { nome: H, ok: false, motivo: T.motivo };
var U = R.asMin(S, O, { mesaComprimida: false }), V = Math.max(T.As, U.As), W = B(V, M, S.d);
if (!W) return { nome: H, ok: false, motivo: "nenhuma bitola de laje fecha As = " + l(V, 2) + " cm²/m: aumente a espessura" };
S.d = M - (N + W.phi / 20); T = R.flexao(S, I * 100, O); U = R.asMin(S, O, { mesaComprimida: false }); V = Math.max(T.As, U.As); W = B(V, M, S.d);
if (!W) return { nome: H, ok: false, motivo: "nenhuma bitola de laje fecha As = " + l(V, 2) + " cm²/m: aumente a espessura" };
var X = R.resistente(S, W.AsEf, 0, O).Mrd / 100, Y = R.fissuracao(S, W.AsEf, 0, J * 100, O, { phi: W.phi, n1: W.n1, AsEf: W.AsEf }, P.caa, N, 0);
var Z = w({ bw: 100, d: S.d, dl: 4, bf: 0, hf: 0 }, O, W.AsEf, W.phi, L * 100, Q.psi1FadLaje.valor, Q, P.caa);
return { nome: H, ok: I <= X + 1e-6 && Y.razao <= 1 + 1e-9 && Z.ok && !T.dupla, Md: I, Mfreq: J, Mqp: K, Mqk: L, As: T.As, AsMin: U.As, AsReq: V, phi: W.phi, s: W.s, AsEf: W.AsEf, d: S.d, Mrd: X, razao: I / X, dominio: T.dominio, dupla: T.dupla, wk: Y, fadiga: Z, passos: T.passos };
}
function D(H, I, J, K) {
var L = H._g.P, M = H._g.G, N = H.op.tipo, O = M.hL, P = O * 100, Q = e(), R = L.premissas, S = L.secao, T = M.esp, U = b("InfPonteCarga", "./infpontecarga.js"), V = b("InfPonte", "./infponte.js");
var W = (k("lajeCobrimentoCAAmm", [20, 25, 35, 45])[Math.max(1, Math.min(4, Math.round(I.caa))) - 1]) / 10, X = { tipo: N, ok: true, avisos: [], cob: W, hCm: P };
var Y = H.op.carga || {}, Z = h(Y.P, Q.VEICULO.cargaRoda.valor), _ = Q.ARM_PREMISSAS;
if (N === "laje") {
var $ = r(H._g.cargaInterna[0]), aa = I.kConcLaje, ba = Math.max.apply(null, $.Msd) / M.B * aa, ca = Math.max.apply(null, $.Mfreq) / M.B * aa, da = Math.max.apply(null, $.Mqp) / M.B * aa, ea = Math.max.apply(null, $.Mqk) / M.B * aa;
X.principal = C("Principal (longitudinal, por metro)", ba, ca, da, ea, P, W, J, I, K); X.principal.kConc = aa; X.principal.Vsd = Math.max.apply(null, $.Vsd) / M.B * aa;
X.distribuicao = { AsMin: Math.max(0.2 * (X.principal.AsEf || 0), k("lajeDistribuicaoMinCm2PorM", 0.9)), s: k("lajeEspacamentoMaxSecundariaCm", 33) };
X.avisos.push("Pontilhão de laje maciça: o momento por metro é a MÉDIA pela largura total" + (aa === 1 ? " (fator de concentração = 1,0: NÃO conservador para a roda; informe um fator)" : " × " + l(aa, 2) + " (fator de concentração informado)") + ".");
X.ok = !!X.principal.ok; return X;
}
var fa = L.viga.tw, ga = Math.min(fa / 2, 0.3 * O), ha = T - fa + 2 * ga, ia = S.ePav, ja = R.gammaC * O, ka = R.gammaPav * ia + R.recap, la = ja + ka;
var ma = _.lajeContinuidadePermanente.valor, na = U.civ(ha, Y).valor, oa = R.cia !== false ? h(Y.ciaValor, Q.COEF.ciaConcreto.valor) : 1, pa = _.lajeCoefContinuidade.valor;
var qa = 0.2 + 2 * (ia + O / 2), ra = I.lajeBef > 0 ? I.lajeBef : qa + 0.5 * ha;
var sa = la * ha * ha / ma, ta = Z * ha / 4 / ra * pa, ea = ta * na * oa, ua = Q.COMB.gammaQ.valor, va = Q.COMB.gMoldadoLocal.valor, wa = Q.COMB.gConstrutivos.valor;
var xa = va * ja * ha * ha / ma + wa * ka * ha * ha / ma + ua * ea, ca = sa + Q.COMB.psi1.valor * ea, da = sa + Q.COMB.psi2.valor * ea;
X.painel = { lef: ha, a1: ga, g: la, gLaje: ja, gPav: ka, Mgk: sa, bLong: qa, bef: ra, civ: na, cia: oa, coef: pa, kCont: ma, Mq0: ta, Mqk: ea, Md: xa, Mfreq: ca, Mqp: da, P: Z };
X.vao = C("Positiva (vão entre longarinas)", xa, ca, da, ea, P, W, J, I, K);
X.apoio = C("Negativa (sobre as longarinas)", xa, ca, da, ea, P, W, J, I, K);
var ya = M.balanco + (M.xs[0] - M.xL - M.balanco) + 0, za = M.wb, Aa = S.passeioEsq, Ba = H._g.barPoly ? V.areaPoly(H._g.barPoly) * R.gammaC : 0;
ya = M.xs[0] - M.xL;
var Ca = ya - Aa - za / 2, Da = Math.max(0.1, ya - Aa - za - _.lajeRodaBalanco.valor), Ea = qa + Da, Fa = Z * Da / Ea * na * oa;
var Ga = (ja + ka) * ya * ya / 2 + Ba * Ca, Ha = va * (ja * ya * ya / 2 + Ba * Ca) + wa * ka * ya * ya / 2 + ua * Fa;
X.balanco = C("Negativa do balanço (engaste na longarina externa)", Ha, Ga + Q.COMB.psi1.valor * Fa, Ga + Q.COMB.psi2.valor * Fa, Fa, P, W, J, I, K);
X.balanco.L = ya; X.balanco.braco = Da; X.balanco.Mgk = Ga; X.balanco.Mqk = Fa; X.balanco.gBarreira = Ba;
X.distribuicao = { AsMin: Math.max(0.2 * Math.max(X.vao.AsEf || 0, X.apoio.AsEf || 0, X.balanco.AsEf || 0), k("lajeDistribuicaoMinCm2PorM", 0.9)), s: k("lajeEspacamentoMaxSecundariaCm", 33) };
X.ok = !!(X.vao.ok && X.apoio.ok && X.balanco.ok);
if (!X.ok) X.avisos.push("Laje do tabuleiro: " + [X.vao, X.apoio, X.balanco].filter(function (Ia) { return Ia && !Ia.ok; }).map(function (Ia) { return Ia.nome + (Ia.motivo ? " (" + Ia.motivo + ")" : " não atende (MRd, fissura ou fadiga)"); }).join("; ") + ".");
return X;
}
function E(H) {
var I = H.arm || {};
return { fck: h(I.fck, 35), fyk: h(I.fyk, 500), caa: Math.max(1, Math.min(4, Math.round(h(I.caa, 3)))), controleRigoroso: !!I.controleRigoroso, modeloCis: I.modeloCis === "II" ? "II" : "I", theta: Math.max(30, Math.min(45, h(I.theta, 30))), tMeses: h(I.tMeses, 70), t0Meses: Math.max(0.1, h(I.t0Meses, 1)), kConcLaje: h(I.kConcLaje, 1) || 1, lajeBef: h(I.lajeBef, 0) };
}
function F(H, I) {
I = I || {}; var J = c(), K = e();
if (!H || !H._g || !J || !K) return { ok: false, motivo: "Sem ponte resolvida ou sem o motor de concreto (js/concviga.js).", vaos: [], naoConferido: [], fontes: [] };
var L = H._g.P, M = E(L), N = H.op.tipo, O = K.ARM;
var P = O;
var Q = J.material(M.fck, M.fyk, {});
var R = { ok: true, rotulo: "Cálculo de apoio — o engenheiro responsável confere e assina (ART). NÃO VERIFICADO CONTRA A NBR 7187/7188 (fora da biblioteca).", premissas: M, tipo: N, vaos: [], laje: null, avisos: [], pendencias: [], naoConferido: [], fontes: [] };
if (!Q.ok) { R.ok = false; R.motivo = Q.motivo; return R; }
R.mat = { fck: Q.fck, fyk: Q.fyk, fcd: Q.fcd, fyd: Q.fyd, fctm: Q.fctm, Ecs: Q.Ecs, alphaE: Q.alphaE };
if (N === "vigas") {
H._g.cargaInterna.forEach(function (S) { var T; try { T = A(H, S, L, M, Q, P, R.avisos); } catch (U) { T = { n: S.vao.n, ok: false, motivo: "falha interna: " + (U && U.message ? U.message : U), avisos: [] }; } R.vaos.push(T); (T.avisos || []).forEach(function (U) { R.avisos.push(U); }); if (!T.ok) R.ok = false; });
} else if (N === "mista") {
R.pendencias.push("Ponte mista: a longarina é de AÇO e o aço NÃO é verificado neste módulo (só geometria e peso); a laje de concreto é verificada abaixo.");
}
try { R.laje = D(H, M, Q, P, R.avisos); } catch (S) { R.laje = { ok: false, motivo: "falha interna: " + (S && S.message ? S.message : S) }; }
if (R.laje) { (R.laje.avisos || []).forEach(function (S) { R.avisos.push(S); }); if (!R.laje.ok) R.ok = false; }
Object.keys(K.ARM_PREMISSAS).forEach(function (S) { R.naoConferido.push({ chave: S, item: K.ARM_PREMISSAS[S] }); });
R.fontes = [
{ item: "Flexão (domínios), As,mín, As,máx, pele, cisalhamento modelo I, escolha de barras, estádio II, abertura de fissura, flecha com fluência", fonte: n("lambdaRetangulo") },
{ item: "Abertura de fissura: limite por classe de agressividade (Tabela 13.4)", fonte: n("wkLimiteCAAmm") },
{ item: "Flecha: limite ℓ/250 (Tabela 13.3) e fluência ξ(t)", fonte: n("flechaLimiteVisualDivisor") },
{ item: "Cobrimento por classe (Tabela 7.2)", fonte: n("cobrimentoVigaCAAmm") },
{ item: "Cisalhamento modelo II", fonte: O.modeloII.fonte + ", " + O.modeloII.pagina },
{ item: "Largura colaborante da mesa (14.6.2.2)", fonte: O.larguraColaborante.fonte + ", " + O.larguraColaborante.pagina },
{ item: "Vão efetivo da laje (14.6.2.4)", fonte: O.vaoEfetivo.fonte + ", " + O.vaoEfetivo.pagina },
{ item: "Fadiga: ψ1 por peça (0,5 vigas; 0,7 transversinas; 0,8 lajes)", fonte: O.psi1FadViga.fonte + ", " + O.psi1FadViga.pagina },
{ item: "Fadiga: Δfsd,fad (Tabela 23.2), αe = 10, γf = 1,0, Vc × 0,5", fonte: O.dfsdRetas.fonte + ", " + O.dfsdRetas.pagina + "; " + O.gammaFFad.pagina }
];
return R;
}
var G = { VERSAO: 1, verificar: F, verificarVao: A, verificarLaje: D, cisalhamentoII: s, wkLongarina: t, flechaLongarina: u, fadigaFlexao: w, fadigaEstribo: x,
fadigaConcreto: y, asMinReal: q, propsPoly: o, polysLongarina: p, envolvente: r, premissas: E, dfsdDe: v, escolherBarrasLaje: B };
a.InfPonteVer = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
