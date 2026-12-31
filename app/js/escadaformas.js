/*RA:816b908439e97e6bd8f8a82a9bc43aec:b58acb4ef6aba44d412a785569d3606c*/
(function (a) {
"use strict";
var b = 0.55, c = 2.10;
function d(H) { return Array.isArray(H) ? H : []; }
function e(H, I) { var J = Number(H); return H != null && H !== "" && isFinite(J) ? J : I; }
function f(H) { return Math.round(H * 1e6) / 1e6; }
function g(H) { return Math.round(H * 1e4) / 1e4; }
function h(H) { return (Math.round(H * 1000) / 10).toFixed(1).replace(".", ","); }
function i(H) { var I = 0, J, K, L; for (J = 0; J < H.length; J++) { K = H[J]; L = H[(J + 1) % H.length]; I += K[0] * L[1] - L[0] * K[1]; } return I / 2; }
function j(H) { var I = 0, J, K, L; for (J = 0; J < H.length; J++) { K = H[J]; L = H[(J + 1) % H.length]; I += Math.sqrt((K[0] - L[0]) * (K[0] - L[0]) + (K[1] - L[1]) * (K[1] - L[1])); } return I; }
function k(H) { return { x: f(H[0]), z: f(H[1]) }; }
var l = {
retaP: "Reta com patamar",
tres: "Três lances (dois patamares)",
leque: "Em L com degraus em leque",
caracol: "Caracol (coluna no centro)",
helicoidal: "Helicoidal (vazio no centro)"
};
function m(H, I) {
var J = Math.max(0.05, Math.min(H - 0.02, e(I, 0.15))), K = (H - J) / b;
return { teta: K, ri: H / K - b, estreito: J };
}
function n() {
this.vol = 0; this.pisos = 0; this.fundo = 0; this.lateral = 0; this.aPiso = 0;
this.bb = { x0: Infinity, x1: -Infinity, z0: Infinity, z1: -Infinity, y0: Infinity, y1: -Infinity };
this.lances = []; this.prismas = [];
}
n.prototype.pt = function (H, I, J) { var K = this.bb; if (H < K.x0) K.x0 = H; if (H > K.x1) K.x1 = H; if (J < K.z0) K.z0 = J; if (J > K.z1) K.z1 = J; if (I < K.y0) K.y0 = I; if (I > K.y1) K.y1 = I; };
n.prototype.lance = function (H, I, J, K, L, M, N, O, P, Q) {
var R = H.perfilLance(I, O, P, Q), S = Math.abs(i(R.pts)), T = [-L[1], L[0]], U = this;
this.lances.push({ perfil: R.pts.map(function (V) { return { u: f(V[0]), y: f(V[1]) }; }), largura: N, x: f(J), z: f(K), ang: f(Math.atan2(L[1], L[0])), y: f(M), k: I, area: f(S) });
this.vol += S * N; this.pisos += I - 1; this.lateral += 2 * S; this.fundo += N * R.fundo; this.aPiso += (I - 1) * P * N;
R.pts.forEach(function (V) { [-N / 2, N / 2].forEach(function (W) { U.pt(J + V[0] * L[0] + W * T[0], M + V[1], K + V[0] * L[1] + W * T[1]); }); });
};
n.prototype.prisma = function (H, I, J, K, L) {
var M = Math.abs(i(I)), N = K - J, O = { papel: H, pts: I.map(k), y0: f(J), y1: f(K) }, P = this; if (L != null) O.n = L;
this.prismas.push(O); this.vol += M * N;
if (H === "patamar") { this.aPiso += M; this.fundo += M + j(I) * N; }
else if (H === "degrau") { this.aPiso += M; this.fundo += M; this.pisos++; }
I.forEach(function (Q) { P.pt(Q[0], J, Q[1]); P.pt(Q[0], K, Q[1]); });
return O;
};
function o(H, I, J) {
for (var K = 1; K <= 3; K++) { var L = (2 * H + I) * K + I; if (L >= J - 1e-6) return { valor: g(L), n: K }; }
return { valor: g(Math.max(J, (2 * H + I) * 3 + I)), n: 3 };
}
function p(H, I) { var J = [], K, L = H; for (K = 0; K < I; K++) { var M = Math.ceil(L / (I - K)); J.push(M); L -= M; } return J; }
function q(H, I, J, K, L, M, N) {
var O = J.n, P = J.e, Q = J.p, R = e(I.desnivel, 0), S = I.forma, T = I.giro === "esquerda" ? -1 : 1, U = new n(), V = {}, W = [O], X = [], Y = {}, Z = 0.05, _ = K / 2 - Z, $, aa;
var ba = [Math.cos(I.ang), Math.sin(I.ang)], ca = [-ba[1], ba[0]], da = [e(I.x, 0), e(I.z, 0)];
function ea(_a, $a, ab, bb) { var cb = [-$a[1], $a[0]]; return [_a[0] + ab * $a[0] + bb * cb[0], _a[1] + ab * $a[1] + bb * cb[1]]; }
function fa(_a, $a) { return { x: f(_a[0]), y: f(M + $a), z: f(_a[1]) }; }
function ga(_a, $a, ab, bb, cb, db) { return [ea(_a, $a, ab, cb), ea(_a, $a, bb, cb), ea(_a, $a, bb, db), ea(_a, $a, ab, db)]; }
if (S === "retaP") {
var ha = Math.max(2, Math.round(e(I.lancos, 0)) || Math.ceil(O / Math.max(1, Math.floor(3.2 / P + 1e-6)))), ia = e(I.patamarMin, 1.20);
if (O < 3 * ha) { ha = Math.max(2, Math.floor(O / 3)); }
if (O < 6) return null;
W = p(O, ha); var ja = e(I.patamar, 0) >= 0.6 ? e(I.patamar, 0) : o(P, Q, ia).valor, ka = da.slice(), la = 0; V = { direita: [], esquerda: [] }; aa = 0;
W.forEach(function (_a, $a) {
U.lance(H, _a, ka[0], ka[1], ba, M + la * P, K, P, Q, L);
var ab = (_a - 1) * Q; [["direita", _], ["esquerda", -_]].forEach(function (bb) { V[bb[0]].push(fa(ea(ka, ba, 0, bb[1]), (la + 1) * P), fa(ea(ka, ba, ab, bb[1]), (la + _a) * P)); });
la += _a; aa += ab;
if ($a < ha - 1) { U.prisma("patamar", ga(ka, ba, ab, ab + ja, -K / 2, K / 2), M + la * P - L, M + la * P);
[["direita", _], ["esquerda", -_]].forEach(function (bb) { V[bb[0]].push(fa(ea(ka, ba, ab + ja, bb[1]), la * P)); }); aa += ja; ka = ea(ka, ba, ab + ja, 0); }
});
Y.patamar = ja; Y.lancos = ha;
} else if (S === "tres") {
if (O < 9) return null;
var ma = Math.max(3, Math.min(O - 6, Math.round(e(I.k2, 0)) || Math.max(3, Math.round(O / 4)))), na = p(O - ma, 2); W = [na[0], ma, na[1]];
var oa = [T * ca[0], T * ca[1]], pa = [-ba[0], -ba[1]], qa = (W[0] - 1) * Q, ra = (ma - 1) * Q, sa = (W[2] - 1) * Q, ta = W[0] * P, ua = (W[0] + ma) * P;
U.lance(H, W[0], da[0], da[1], ba, M, K, P, Q, L);
U.prisma("patamar", ga(da, ba, qa, qa + K, -K / 2, K / 2), M + ta - L, M + ta);
var va = ea(ea(da, ba, qa + K / 2, 0), oa, K / 2, 0); U.lance(H, ma, va[0], va[1], oa, M + ta, K, P, Q, L);
var wa = ea(va, oa, ra, 0); U.prisma("patamar", ga(wa, oa, 0, K, -K / 2, K / 2), M + ua - L, M + ua);
var xa = ea(ea(wa, oa, K / 2, 0), pa, K / 2, 0); U.lance(H, W[2], xa[0], xa[1], pa, M + ua, K, P, Q, L);
V.externo = [fa(ea(da, ba, 0, -T * _), P), fa(ea(da, ba, qa, -T * _), ta), fa(ea(da, ba, qa + K - Z, -T * _), ta), fa(ea(va, oa, 0, -T * _), ta), fa(ea(va, oa, 0, -T * _), ta + P), fa(ea(va, oa, ra, -T * _), ua), fa(ea(va, oa, ra + K - Z, -T * _), ua), fa(ea(xa, pa, 0, -T * _), ua), fa(ea(xa, pa, 0, -T * _), ua + P), fa(ea(xa, pa, sa, -T * _), R)];
V.interno = [fa(ea(da, ba, 0, T * _), P), fa(ea(da, ba, qa, T * _), ta), fa(ea(va, oa, 0, T * _), ta + P), fa(ea(va, oa, ra, T * _), ua), fa(ea(xa, pa, 0, T * _), ua + P), fa(ea(xa, pa, sa, T * _), R)];
aa = qa + K + ra + K + sa; Y.k2 = ma;
} else {
var ya = S === "leque" ? Math.PI / 2 : null, za = e(I.estreito, S === "helicoidal" ? 0.15 : 0.07), Aa = m(Q, za), Ba = Aa.teta, Ca = Aa.ri, Da;
if (S === "leque") { Da = Math.max(3, Math.ceil(ya / Ba - 1e-9)); Ba = ya / Da; Ca = Q / Ba - b; Y.leque = Da; }
if (S === "helicoidal" && e(I.raio, 0) > Ca) { Ca = e(I.raio, 0); Ba = Q / (Ca + b); Y.raio = f(Ca); }
if (S === "caracol" && e(I.coluna, 0) > 0.03) { Ca = e(I.coluna, 0) / 2; Ba = Q / (Ca + b); Y.coluna = f(2 * Ca); }
if (K < b + 0.05) X.push("Largura de " + h(K) + " cm: a linha de percurso fica a 55 cm da borda de dentro (IT 08, 5.7.3.1 c).");
if (Ca * Ba < 0.07 - 1e-4) X.push("A parte estreita do degrau tem " + h(Ca * Ba) + " cm; o mínimo é 7 cm na escada de acesso restrito (IT 08, 5.7.5.1 f).");
var Ea = Ca + K, Fa, Ga = 0, Ha = function (_a, $a, ab, bb) {
var cb = Math.max(1, Math.ceil(($a - _a) / 0.105)), db = [], eb, fb;
for (eb = 0; eb <= cb; eb++) { fb = _a + ($a - _a) * eb / cb; db.push(Ia(bb, fb)); }
if (ab > 1e-4) for (eb = cb; eb >= 0; eb--) { fb = _a + ($a - _a) * eb / cb; db.push(Ia(ab, fb)); } else db.push(Fa.slice());
return db;
}, Ia = function (_a, $a) { return [Fa[0] + _a * (Math.cos($a) * -T * ca[0] + Math.sin($a) * ba[0]), Fa[1] + _a * (Math.cos($a) * -T * ca[1] + Math.sin($a) * ba[1])]; };
if (S === "leque") {
var Ja = O - 1 - Da; if (Ja < 2) return null;
var Ka = I.k1 != null && I.k1 >= 1 && I.k1 <= Ja - 1 ? Math.round(I.k1) : Math.ceil(Ja / 2), La = Ja - Ka, Ma = ea(da, ba, Ka * Q, 0);
Fa = ea(Ma, ba, 0, T * (Ca + K / 2)); W = [Ka + 1, Da - 1, La + 1];
U.lance(H, Ka + 1, da[0], da[1], ba, M, K, P, Q, L);
for ($ = 0; $ < Da; $++) U.prisma("degrau", Ha($ * Ba, ($ + 1) * Ba, Ca, Ea), M + (Ka + $) * P - L, M + (Ka + 1 + $) * P, Ka + 1 + $);
var Na = [T * ca[0], T * ca[1]], Oa = Ia(Ca + K / 2, ya); U.lance(H, La + 1, Oa[0], Oa[1], Na, M + (Ka + Da) * P, K, P, Q, L);
V = { externo: [], interno: [] }; [["externo", Ea - Z, -T * _], ["interno", Ca + Z, T * _]].forEach(function (_a) {
var $a = V[_a[0]]; $a.push(fa(ea(da, ba, 0, _a[2]), P)); for ($ = 0; $ <= Da; $++) $a.push(fa(Ia(_a[1], $ * Ba), (Ka + 1 + $) * P)); $a.push(fa(ea(Oa, Na, La * Q, _a[2]), R)); });
aa = Ka * Q + ya * (Ca + b) + La * Q; Y.giroTotal = 90;
} else {
Fa = ea(da, ba, 0, T * (Ca + K / 2)); Ga = 0; var Pa = S === "caracol" || I.material === "aco" || I.material === "madeira", Qa = I.material === "madeira" ? 0.045 : 0.05, Ra = Ba * (O - 1);
for ($ = 1; $ < O; $++) {
U.prisma("degrau", Ha(($ - 1) * Ba, $ * Ba, S === "caracol" ? Ca * 0.96 : Ca, Ea), M + $ * P - (Pa ? Qa : ($ === 1 ? P : P + L)), M + $ * P, $);
if (Pa && S === "helicoidal") U.prisma("espelho", Ha(($ - 1) * Ba, ($ - 1) * Ba + 0.02 / (Ca + b), Ca, Ea), M + ($ - 1) * P, M + $ * P - Qa, $);
}
if (Pa && S === "helicoidal") for ($ = 1; $ < O; $++) [[Ca - 0.012, Ca], [Ea, Ea + 0.012]].forEach(function (_a) { U.prisma("viga", Ha(($ - 1) * Ba, $ * Ba, _a[0], _a[1]), M + Math.max(0, ($ - 1) * P - 0.10), M + $ * P + 0.03); });
if (S === "caracol") { var Sa = [], Ta; for (Ta = 0; Ta < 24; Ta++) Sa.push(Ia(Ca, Ta * Math.PI / 12)); U.prisma("coluna", Sa, M, M + R + e(I.colunaAcima, 1.10)); }
V = S === "caracol" ? { externo: [] } : { externo: [], interno: [] };
Object.keys(V).forEach(function (_a) { for ($ = 1; $ <= O; $++) V[_a].push(fa(Ia(_a === "externo" ? Ea - Z : Ca + Z, ($ - 1) * Ba), $ * P)); });
aa = Ra * (Ca + b); Y.giroTotal = g(Ra * 180 / Math.PI);
var Ua = 2 * Math.PI / Ba, Va = Ua * P - (Pa ? Qa : P + L); if (O - 1 > Ua) { Y.alturaLivre = g(Va); if (Va < c - 1e-6) X.push("Entre uma volta e outra a altura livre é de " + h(Va) + " cm (critério RA: 210 cm)."); }
}
Y.centro = k(Fa); Y.ri = f(Ca); Y.re = f(Ea); Y.teta = f(Ba); Y.estreito = g(Ca * Ba);
}
var Wa = O * P * K, Xa = U.bb, Ya = U.fundo + U.lateral + Wa;
var Za = {
tipo: "escada", ifc: "IFCSTAIR", b2: 1,
cx: f((Xa.x0 + Xa.x1) / 2), cz: f((Xa.z0 + Xa.z1) / 2), cy: f((Xa.y0 + Xa.y1) / 2),
comprimento: f(Math.max(0.01, Xa.x1 - Xa.x0)), espessura: f(Math.max(0.01, Xa.z1 - Xa.z0)), altura: f(Math.max(0.01, Xa.y1 - Xa.y0)), rotY: 0,
escada: { par: s(I, { x: da[0], z: da[1], base: M, desnivel: R, largura: K, espessura: L, forma: S, giro: T < 0 ? "esquerda" : "direita", tipoId: J.tipoId }), calc: J, k: W, lances: U.lances, patamar: null, prismas: U.prismas, geo: Y, caminhos: V },
area: g(U.aPiso), volume: f(U.vol),
medidas: { volume: f(U.vol), area: g(U.aPiso), areaEspelho: g(Wa), areaForma: g(Ya), comprimento: g(aa), un: 1, espelhos: O, pisos: U.pisos }
};
if (X.length) Za.escada.avisos = X;
if (N) N(Za, { area: U.aPiso, volume: U.vol, medidas: { volume: U.vol, area: U.aPiso, areaEspelho: Wa, areaForma: Ya, comprimento: aa } });
return Za;
}
var r = ["ang", "emax", "n", "pmin", "piso", "larguraMin", "guarda", "regra", "k1", "k2", "lancos", "patamar", "patamarMin", "estreito", "raio", "coluna", "colunaAcima", "material", "abrirLaje", "modelo", "revPiso", "revEspelho", "matPiso", "matEspelho"];
function s(H, I) { r.forEach(function (J) { if (H[J] != null && H[J] !== "") I[J] = JSON.parse(JSON.stringify(H[J])); }); if (I.guarda == null) I.guarda = "dois"; return I; }
var t = {
aco: { rho: 7850, long: { h: 0.25, b: 0.07, tw: 0.0063, tf: 0.0095 }, degrau: 0.00475, dobra: 0.05, espelho: 0.003, pat: 0.00635, vigaPat: 0.20, nome: "Aço" },
madeira: { rho: 850, long: { h: 0.28, b: 0.06 }, degrau: 0.04, espelho: 0.02, pat: 0.04, vigaPat: 0.20, nome: "Madeira" }
};
function u(H, I) {
var J = H.escada, K = J.par && J.par.material, L = t[K]; if (!L) return H;
J.par.material = K; var M = J.calc.e, N = J.calc.p, O = 0, P = [];
if (J.lances.length) {
J.lances.forEach(function (R, S) {
var T = R.largura, U = [Math.cos(R.ang), Math.sin(R.ang)], V = [-U[1], U[0]], W = R.k, X, Y = (W - 1) * N, Z = M / N, _ = L.long.h * Math.sqrt(1 + Z * Z), $ = T - 2 * L.long.b;
function aa(ca, da, ea, fa) { var ga = Math.abs(i(da)); P.push({ papel: ca, lance: S, perfil: da.map(function (ha) { return { u: f(ha[0]), y: f(ha[1]) }; }), largura: f(ea), x: f(R.x + fa * V[0]), z: f(R.z + fa * V[1]), ang: R.ang, y: R.y }); O += ga * ea; }
function ba(ca, da) {
var ea = function (ia) { return M + ia * Z + 0.03; }, fa = [], ga = 0, ha = function (ia, ja) { return ea(ia) - ja; };
if (ha(0, ca) >= 0) fa = [[0, ha(0, ca)], [0, ha(0, da)], [Y, ha(Y, da)], [Y, ha(Y, ca)]];
else { ga = Math.min(Y, -ha(0, ca) / Z); fa = []; if (ha(0, da) > 0) fa.push([0, 0], [0, ha(0, da)]); else fa.push([Math.min(Y, -ha(0, da) / Z), 0]); fa.push([Y, ha(Y, da)], [Y, Math.max(0, ha(Y, ca))]); if (ga < Y - 1e-6) fa.push([ga, 0]); }
return fa;
}
[-1, 1].forEach(function (ca) {
var da = ca * (T / 2 - L.long.b / 2);
if (K === "aco") { aa("longarina", ba(_, 0), L.long.tw, ca * (T / 2 - L.long.tw / 2)); [[L.long.tf, 0], [_, _ - L.long.tf]].forEach(function (ea) { aa("longarina", ba(ea[0], ea[1]), L.long.b, da); }); }
else aa("longarina", ba(_, 0), L.long.b, da);
});
for (X = 1; X < W; X++) {
aa("degrau", [[(X - 1) * N - 0.015, X * M - L.degrau], [X * N, X * M - L.degrau], [X * N, X * M], [(X - 1) * N - 0.015, X * M]], $, 0);
if (L.dobra) aa("degrau", [[(X - 1) * N - 0.015, X * M - L.dobra], [(X - 1) * N - 0.015 + L.degrau, X * M - L.dobra], [(X - 1) * N - 0.015 + L.degrau, X * M - L.degrau], [(X - 1) * N - 0.015, X * M - L.degrau]], $, 0);
}
for (X = 1; X <= W; X++) aa("espelho", [[(X - 1) * N, (X - 1) * M], [(X - 1) * N + L.espelho, (X - 1) * M], [(X - 1) * N + L.espelho, X * M - (X < W ? L.degrau : 0)], [(X - 1) * N, X * M - (X < W ? L.degrau : 0)]], $, 0);
});
J.pecas = P;
var Q = d(J.prismas).slice(); if (J.patamar) Q.push({ papel: "patamar", pts: J.patamar.pts, y0: J.patamar.y0, y1: J.patamar.y1 });
J.patamar = null; J.prismas = [];
Q.forEach(function (R) {
var S = R.pts.map(function (ca) { return [ca.x, ca.z]; }), T = R.papel === "patamar" ? L.pat : R.y1 - R.y0; J.prismas.push({ papel: R.papel, pts: R.pts, y0: f(R.papel === "patamar" ? R.y1 - T : R.y0), y1: R.y1, n: R.n }); O += Math.abs(i(S)) * T;
if (R.papel === "patamar") for (var U = 0; U < S.length; U++) {
var V = S[U], W = S[(U + 1) % S.length], X = Math.sqrt((W[0] - V[0]) * (W[0] - V[0]) + (W[1] - V[1]) * (W[1] - V[1])), Y = [(W[0] - V[0]) / X, (W[1] - V[1]) / X], Z = i(S) > 0 ? 1 : -1, _ = [-Y[1] * Z, Y[0] * Z], $ = K === "aco" ? 0.0063 : 0.06, aa = R.y1 - T;
var ba = [V, W, [W[0] + _[0] * $, W[1] + _[1] * $], [V[0] + _[0] * $, V[1] + _[1] * $]]; J.prismas.push({ papel: "viga", pts: ba.map(k), y0: f(aa - L.vigaPat), y1: f(aa) }); O += X * $ * L.vigaPat;
}
});
} else d(J.prismas).forEach(function (R) {
var S = R.pts.map(function (V) { return [V.x, V.z]; }), T = Math.abs(i(S)), U = R.y1 - R.y0;
if (K === "aco") O += R.papel === "degrau" ? T * L.degrau + j(S) * L.dobra * L.degrau : (R.papel === "coluna" ? j(S) * 0.008 * U : (R.papel === "espelho" ? T * U * L.espelho / 0.02 : T * U));
else O += T * U;
});
H.volume = f(O); H.medidas.volume = f(O); H.medidas.areaForma = 0; H.medidas.massa = g(O * L.rho); H.escada.avisos = d(H.escada.avisos).concat("Corpo em " + L.nome.toLowerCase() + " com bitola de partida: dimensionar a estrutura antes de executar.");
if (I && H._exato) { H._exato.volume = O; if (H._exato.medidas) { H._exato.medidas.volume = O; H._exato.medidas.areaForma = 0; } }
return H;
}
function v(H) {
function I(ca, da) { var ea = []; H.forEach(function (fa) { ea.push(fa[ca], fa[da]); }); ea.sort(function (fa, ga) { return fa - ga; }); return ea.filter(function (fa, ga) { return !ga || fa - ea[ga - 1] > 1e-6; }); }
var J = I(0, 1), K = I(2, 3), L = J.length - 1, M = K.length - 1, N = {}, O, P;
function Q(ca, da) { return ca + "," + da; }
for (O = 0; O < L; O++) for (P = 0; P < M; P++) { var R = (J[O] + J[O + 1]) / 2, S = (K[P] + K[P + 1]) / 2; if (H.some(function (ca) { return R > ca[0] && R < ca[1] && S > ca[2] && S < ca[3]; })) N[Q(O, P)] = 1; }
var T = {}, U = []; for (O = -1; O <= L; O++) for (P = -1; P <= M; P++) if (O < 0 || P < 0 || O === L || P === M) { T[Q(O, P)] = 1; U.push([O, P]); }
while (U.length) { var V = U.pop(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (ca) { var da = V[0] + ca[0], ea = V[1] + ca[1]; if (da < 0 || ea < 0 || da >= L || ea >= M || N[Q(da, ea)] || T[Q(da, ea)]) return; T[Q(da, ea)] = 1; U.push([da, ea]); }); }
var W = {}; function X(ca, da) { return !T[Q(ca, da)]; }
for (O = 0; O < L; O++) for (P = 0; P < M; P++) if (X(O, P)) {
if (!X(O, P - 1)) W[Q(O, P)] = [O + 1, P]; if (!X(O + 1, P)) W[Q(O + 1, P) + "d"] = [O + 1, P + 1]; if (!X(O, P + 1)) W[Q(O + 1, P + 1) + "t"] = [O, P + 1]; if (!X(O - 1, P)) W[Q(O, P + 1) + "e"] = [O, P];
}
var Y = [], Z = Object.keys(W)[0], _, $, aa = 0; if (!Z) return null; _ = Z.replace(/[dte]$/, ""); $ = _;
do { Y.push($.split(",").map(Number)); var ba = null; ["", "d", "t", "e"].some(function (ca) { if (W[$ + ca]) { ba = W[$ + ca]; delete W[$ + ca]; return true; } return false; }); if (!ba) return null; $ = Q(ba[0], ba[1]); } while ($ !== _ && aa++ < 400);
Y = Y.map(function (ca) { return [J[ca[0]], K[ca[1]]]; });
return Y.filter(function (ca, da) { var ea = Y[(da + Y.length - 1) % Y.length], fa = Y[(da + 1) % Y.length]; return Math.abs((ca[0] - ea[0]) * (fa[1] - ca[1]) - (ca[1] - ea[1]) * (fa[0] - ca[0])) > 1e-9; });
}
function w(H) {
var I = H && H.escada, J = I && I.par, K = J && J.abrirLaje; if (!K || !I.calc) return null;
var L = I.calc.e, M = I.calc.p, N = I.calc.n, O = e(J.desnivel, 0), P = Math.max(0, e(K.folga, 0.02)), Q = O - e(K.esp, 0.15) - c + 1e-6, R = e(J.largura, 1), S = I.geo || {}, T = J.giro === "esquerda" ? -1 : 1;
var U = [Math.cos(J.ang), Math.sin(J.ang)], V = [-U[1], U[0]], W = e(J.base, 0);
function X(Ca) { return { x: f(J.x + Ca[0] * U[0] + Ca[1] * V[0]), z: f(J.z + Ca[0] * U[1] + Ca[1] * V[1]) }; }
function Y(Ca, Da) { return [(Ca - J.x) * U[0] + (Da - J.z) * U[1], (Ca - J.x) * V[0] + (Da - J.z) * V[1]]; }
if (J.forma === "caracol" || J.forma === "helicoidal") {
var Z = 1; while (Z < N && Z * L <= Q) Z++; var _ = (N - 1) * S.teta, $ = Math.max((Z - 1) * S.teta, _ - 2 * Math.PI + Math.PI / 3), aa = [0, T * (S.ri + R / 2)], ba = [], ca = Math.ceil((_ - $) / 0.13), da, ea, fa = S.re + P, ga = _ - $ > Math.PI * 1.2;
for (da = 0; da <= ca; da++) { ea = $ + (_ - $) * da / ca; ba.push([aa[0] + fa * Math.sin(ea), aa[1] - T * fa * Math.cos(ea)]); }
if (ga || J.forma === "caracol") { var ha = ($ + _) / 2 + Math.PI, ia = S.ri + 0.02; [_, _ + (ha - _) / 2, ha, ha + ($ + 2 * Math.PI - ha) / 2, $ + 2 * Math.PI].forEach(function (Ca) { ba.push([aa[0] + ia * Math.sin(Ca), aa[1] - T * ia * Math.cos(Ca)]); }); }
else { for (da = ca; da >= 0; da--) { ea = $ + (_ - $) * da / ca; ba.push([aa[0] + (S.ri - P) * Math.sin(ea), aa[1] - T * (S.ri - P) * Math.cos(ea)]); } }
return ba.map(X);
}
var ja = [], ka = 0, la = I.lances.length - 1;
function ma(Ca) { var Da = Ca.map(function (Fa) { return Fa[0]; }), Ea = Ca.map(function (Fa) { return Fa[1]; }); return [Math.min.apply(null, Da), Math.max.apply(null, Da), Math.min.apply(null, Ea), Math.max.apply(null, Ea)]; }
if (J.forma === "leque") {
var na = [], oa = [], pa = R / 2 + P, qa = I.caminhos.externo, ra = I.caminhos.interno, sa = 0, ta = 0.05 + P;
while (sa < qa.length - 2 && qa[sa + 1].y - W <= Q) sa++;
var ua = function (Ca, Da) { var Ea = [], Fa; for (Fa = sa; Fa < Ca.length; Fa++) { var Ga = Y(Ca[Fa].x, Ca[Fa].z), Ha = Ca[Fa].y - W; if (Fa === sa && Ca[Fa + 1].y - Ca[Fa].y > 1e-6 && Ha < Q) { var Ia = Y(Ca[Fa + 1].x, Ca[Fa + 1].z), Ja = Math.min(1, (Q - Ha) / (Ca[Fa + 1].y - Ca[Fa].y)); Ga = [Ga[0] + (Ia[0] - Ga[0]) * Ja, Ga[1] + (Ia[1] - Ga[1]) * Ja]; }
var Ka = Y(S.centro.x, S.centro.z), La = Fa >= 1 && Fa <= Ca.length - 2, Ma, Na, Oa; if (La) { Ma = Ga[0] - Ka[0]; Na = Ga[1] - Ka[1]; Oa = Math.sqrt(Ma * Ma + Na * Na); Ma /= Oa; Na /= Oa; } else if (Fa === 0) { Ma = 0; Na = -T; } else { Ma = 1; Na = 0; } Ea.push([Ga[0] + Ma * ta * Da, Ga[1] + Na * ta * Da]); } return Ea; };
na = ua(qa, 1); oa = ua(ra, -1); void pa; return na.concat(oa.reverse()).map(X);
}
I.lances.forEach(function (Ca, Da) {
var Ea = [Math.cos(Ca.ang), Math.sin(Ca.ang)], Fa = [-Ea[1], Ea[0]], Ga = 1; while (Ga < Ca.k && (ka + Ga) * L <= Q) Ga++;
if (Ga < Ca.k) { var Ha = (Ga - 1) * M, Ia = (Ca.k - 1) * M, Ja = R / 2 + P; void la; void Da;
ja.push(ma([[Ha, -Ja], [Ia, -Ja], [Ia, Ja], [Ha, Ja]].map(function (Ka) { return Y(Ca.x + Ka[0] * Ea[0] + Ka[1] * Fa[0], Ca.z + Ka[0] * Ea[1] + Ka[1] * Fa[1]); }))); }
ka += Ca.k;
});
d(I.prismas).concat(I.patamar ? [{ papel: "patamar", pts: I.patamar.pts, y1: I.patamar.y1 }] : []).forEach(function (Ca) { if (Ca.papel !== "patamar" || Ca.y1 - W <= Q) return; var Da = ma(Ca.pts.map(function (Ea) { return Y(Ea.x, Ea.z); })); ja.push([Da[0] - P, Da[1] + P, Da[2] - P, Da[3] + P]); });
if (!ja.length) return null;
if ((J.forma === "U" || J.forma === "tres") && ja.length > 2) { var va = ja[0], wa = null, xa = I.lances[I.lances.length - 1], ya = Y(xa.x, xa.z), za = ya[0] - (xa.k - 1) * M, Aa = ya[1]; if (I.lances.length > 1 && va[1] - va[0] > 0) { wa = [Math.max(za, va[0]), ya[0], Math.min(0, Aa), Math.max(0, Aa)]; if (wa[1] - wa[0] > 0.01) ja.push(wa); } }
var Ba = v(ja.map(function (Ca) { return Ca.map(function (Da) { return Math.round(Da * 1e5) / 1e5; }); })); return Ba ? Ba.map(X) : null;
}
function x(H, I) {
var J = H.escada, K = J.par, L = e(K.base, 0), M = e(K.desnivel, 0), N = {}, O = 0, P = y(H), Q; if (!I || !P) return N;
for (Q = 0; Q < I.length; Q++) {
var R = I[Q], S = I[(Q + 1) % I.length], T = (R.x + S.x) / 2, U = (R.z + S.z) / 2, V = Math.sqrt((R.x - S.x) * (R.x - S.x) + (R.z - S.z) * (R.z - S.z)), W = (T - P.x) * P.dx + (U - P.z) * P.dz, X = Math.abs(-(T - P.x) * P.dz + (U - P.z) * P.dx);
var Y = Math.abs((S.x - R.x) * P.dx + (S.z - R.z) * P.dz) / (V || 1);
if (Y < 0.2 && Math.abs(W) < 0.06 && X < e(K.largura, 1) / 2 + 0.1 && V <= e(K.largura, 1) + 0.2) continue;
if (Y < 0.2 && Math.abs(W) < 0.06) {
var Z = e(K.largura, 1) / 2 + 0.02, _ = -(R.x - P.x) * P.dz + (R.z - P.z) * P.dx, $ = -(S.x - P.x) * P.dz + (S.z - P.z) * P.dx, aa = Math.min(_, $), ba = Math.max(_, $), ca = W;
[[aa, Math.min(ba, -Z)], [Math.max(aa, Z), ba]].forEach(function (la) { if (la[1] - la[0] < 0.15) return; var ma = function (na) { return { x: f(P.x + ca * P.dx - na * P.dz), y: f(L + M), z: f(P.z + ca * P.dz + na * P.dx) }; }; N["vao" + (++O)] = [ma(la[0]), ma(la[1])]; }); continue; }
if (V < 0.05) continue; N["vao" + (++O)] = [{ x: R.x, y: f(L + M), z: R.z }, { x: S.x, y: f(L + M), z: S.z }];
}
if (J.par.forma === "caracol" || J.par.forma === "helicoidal" || J.par.forma === "leque") { var da = Object.keys(N), ea = {}, fa = 0, ga = null; da.forEach(function (la) { var ma = N[la], na = ga && ga[ga.length - 1]; if (na && Math.abs(na.x - ma[0].x) + Math.abs(na.z - ma[0].z) < 1e-4) ga.push(ma[1]); else { ga = ma.slice(); ea["vao" + (++fa)] = ga; } });
if (J.par.forma === "caracol") Object.keys(ea).forEach(function (la) { ea[la] = ea[la].filter(function (ma, na, oa) { function pa(qa) { return Math.sqrt(Math.pow(qa.x - J.geo.centro.x, 2) + Math.pow(qa.z - J.geo.centro.z, 2)) < J.geo.re * 0.8; } return !pa(ma) || na + 1 < oa.length && !pa(oa[na + 1]); }); if (ea[la].length < 2) delete ea[la]; });
var ha = Object.keys(ea), ia, ja; if (ha.length === 2) { ia = ea[ha[0]]; ja = ea[ha[1]]; var ka = ja[ja.length - 1]; if (Math.abs(ka.x - ia[0].x) + Math.abs(ka.z - ia[0].z) < 1e-4) ea = { vao1: ja.concat(ia.slice(1)) }; } return ea; }
return N;
}
function y(H) {
var I = H.escada, J = I.lances, K = I.calc.p, L = I.par, M = I.geo || {}, N = J[J.length - 1], O = L.giro === "esquerda" ? -1 : 1;
if (N) { var P = [Math.cos(N.ang), Math.sin(N.ang)], Q = (N.k - 1) * K; return { x: f(N.x + Q * P[0]), z: f(N.z + Q * P[1]), dx: P[0], dz: P[1] }; }
if (!M.centro) return null; var R = (I.calc.n - 1) * M.teta, S = [Math.cos(L.ang), Math.sin(L.ang)], T = [-S[1], S[0]], U = M.ri + e(L.largura, 1) / 2;
return { x: f(M.centro.x + U * (Math.cos(R) * -O * T[0] + Math.sin(R) * S[0])), z: f(M.centro.z + U * (Math.cos(R) * -O * T[1] + Math.sin(R) * S[1])), dx: -Math.sin(R) * -O * T[0] + Math.cos(R) * S[0], dz: -Math.sin(R) * -O * T[1] + Math.cos(R) * S[1] };
}
function z(H) {
var I = H.escada, J = I.par, K = I.geo || {}, L = [], M = J.giro === "esquerda" ? -1 : 1, N = [Math.cos(J.ang), Math.sin(J.ang)], O = [-N[1], N[0]], P = I.calc.n, Q = I.calc.p, R, S;
function T(da, ea, fa) { var ga = Math.max(2, Math.ceil((ea - da) / 0.12)); for (S = 0; S <= ga; S++) { var ha = da + (ea - da) * S / ga; L.push([K.centro.x + fa * (Math.cos(ha) * -M * O[0] + Math.sin(ha) * N[0]), K.centro.z + fa * (Math.cos(ha) * -M * O[1] + Math.sin(ha) * N[1])]); } }
var U = e(J.largura, 1), V = K.ri + U / 2;
if (J.forma === "caracol" || J.forma === "helicoidal") { T(0, (P - 1) * K.teta, K.ri + Math.min(b, U / 2)); return L; }
if (J.forma === "leque") { var W = I.lances[0], X = I.lances[1], Y = [Math.cos(X.ang), Math.sin(X.ang)]; L.push([W.x, W.z]); T(0, Math.PI / 2, V); L.push([X.x + Y[0] * (X.k - 1) * Q, X.z + Y[1] * (X.k - 1) * Q]); return L; }
for (R = 0; R < I.lances.length; R++) { var Z = I.lances[R], _ = [Math.cos(Z.ang), Math.sin(Z.ang)], $ = (Z.k - 1) * Q, aa; if (R && J.forma === "tres") { aa = I.lances[R - 1]; var ba = [Math.cos(aa.ang), Math.sin(aa.ang)], ca = (aa.k - 1) * Q + U / 2; L.push([aa.x + ba[0] * ca, aa.z + ba[1] * ca]); } L.push([Z.x, Z.z], [Z.x + _[0] * $, Z.z + _[1] * $]); }
return L;
}
function A(H) {
var I = Math.max(2, Math.ceil(H.ang / 0.09)), J = [], K = [], L, M = [];
function N(Y, Z, _) { return [H.C[0] + Y * (Math.cos(Z) * H.ex[0] + Math.sin(Z) * H.ey[0]), _, H.C[1] + Y * (Math.cos(Z) * H.ex[1] + Math.sin(Z) * H.ey[1])]; }
var O = H.ex[0] * H.ey[1] - H.ex[1] * H.ey[0] > 0 ? 1 : -1;
for (L = 0; L <= I; L++) { var P = L / I, Q = H.a0 + H.ang * P, R = H.y0 + (H.y1 - H.y0) * P, S = Math.max(H.y0, R - H.t); K.push([N(H.ri, Q, R), N(H.re, Q, R), N(H.re, Q, S), N(H.ri, Q, S)]); }
function T(Y, Z, _, $) { var aa = [Y, Z, _], ba = [Y, _, $]; [aa, ba].forEach(function (ca) { var da = [ca[1][0] - ca[0][0], ca[1][1] - ca[0][1], ca[1][2] - ca[0][2]], ea = [ca[2][0] - ca[0][0], ca[2][1] - ca[0][1], ca[2][2] - ca[0][2]], fa = [da[1] * ea[2] - da[2] * ea[1], da[2] * ea[0] - da[0] * ea[2], da[0] * ea[1] - da[1] * ea[0]]; if (fa[0] * fa[0] + fa[1] * fa[1] + fa[2] * fa[2] < 1e-14) return; J.push(O > 0 ? [ca[0], ca[2], ca[1]] : ca); }); }
for (L = 0; L < I; L++) { var U = K[L], V = K[L + 1]; T(U[0], U[1], V[1], V[0]); T(U[3], V[3], V[2], U[2]); T(U[1], U[2], V[2], V[1]); T(U[0], V[0], V[3], U[3]); }
var W = K[I]; T(W[0], W[1], W[2], W[3]); var X = K[0]; T(X[0], X[3], X[2], X[1]); void M;
return J;
}
function B(H) { var I = 0; H.forEach(function (J) { var K = J[0], L = J[1], M = J[2]; I += (K[0] * (L[1] * M[2] - L[2] * M[1]) - K[1] * (L[0] * M[2] - L[2] * M[0]) + K[2] * (L[0] * M[1] - L[1] * M[0])) / 6; }); return I; }
function C(H) { return (Math.round(H * 100) / 100).toFixed(2).replace(".", ","); }
function D(H, I) {
I = I || {}; H = e(H, 0); var J = [0.16, 0.18], K = [0.28, 0.32], L = [0.63, 0.64], M = null, N;
if (!(H >= J[0] * 2 - 1e-9)) return { ok: false, motivo: "O desnível de " + C(H) + " m é menor que dois degraus: use rampa." };
for (N = Math.max(2, Math.ceil(H / J[1] - 1e-9)); N <= Math.floor(H / J[0] + 1e-9); N++) {
var O = H / N, P = Math.min(K[1], Math.floor((L[1] - 2 * O) * 200 + 1e-6) / 200); if (P < K[0] - 1e-9 || 2 * O + P < L[0] - 1e-6) continue;
if (I.n && I.n !== N) continue; var Q = O * 100, R = Math.abs(Q * 2 - Math.round(Q * 2)) > 0.01 ? 1.5 : 0, S = Math.abs(Q - 17) + R;
if (!M || S < M.custo - 1e-6) M = { ok: true, n: N, e: O, p: g(P), soma: g(2 * O + P), custo: S };
}
if (M) return M;
return { ok: false, motivo: "Nenhum número de degraus vence " + C(H) + " m com espelho de 16 a 18 cm" + (I.n ? " em " + I.n + " espelhos" : "") + ". Mude a altura entre os pisos em alguns centímetros ou use rampa." };
}
function E(H) {
var I = H.escada || H.rampa, J = I.par, K = [Math.cos(J.ang), Math.sin(J.ang)], L = { x: J.x, z: J.z, dx: K[0], dz: K[1] }, M;
if (H.escada) M = y(H);
else { var N = I.lances[I.lances.length - 1]; if (N.curvo) { var O = I.calc, P = N.a0 + N.da, Q = O.raio + N.largura / 2; M = { x: O.centro.x + Q * (Math.cos(P) * O.ex[0] + Math.sin(P) * O.ey[0]), z: O.centro.z + Q * (Math.cos(P) * O.ex[1] + Math.sin(P) * O.ey[1]), dx: -Math.sin(P) * O.ex[0] + Math.cos(P) * O.ey[0], dz: -Math.sin(P) * O.ex[1] + Math.cos(P) * O.ey[1] }; } else { var R = e(I.calc.comprimentoSegmento, 0); M = { x: N.x + R * Math.cos(N.ang), z: N.z + R * Math.sin(N.ang), dx: Math.cos(N.ang), dz: Math.sin(N.ang) }; } }
return { ini: L, fim: M };
}
function F(H) {
var I = H && H.familias; if (!Array.isArray(I) || !I.some(function (K) { return K && K.segue; })) return; var J = {}; (H.caixas || []).forEach(function (K) { if (K && (K.escada || K.rampa)) J[K.id] = K; });
H.familias = I.filter(function (K) {
if (!K || !K.segue) return true; var L = J[K.segue.id]; if (!L) return false; var M = E(L)[K.segue.ponta === "fim" ? "fim" : "ini"], N = (L.escada || L.rampa).par, O = (Number(K.segue.u) || 0) + (L.escada ? (Number(K.segue.k) || 0) * L.escada.calc.p : 0);
K.x = g(M.x + O * M.dx); K.z = g(M.z + O * M.dz); K.y = g(N.base + (K.segue.ponta === "fim" ? N.desnivel : 0)); K.rotY = g(Math.atan2(-M.dx, -M.dz)); return true;
});
}
var G = { FORMAS: l, LINHA: b, H_LIVRE: c, LEVE: t, curva: m, patamarReto: o, escada: q, leve: u, abertura: w, bordas: x, chegada: y, pontas: E, seguir: F, degraus: D, eixo: z, uniao: v, malhaRampa: A, volumeMalha: B };
a.EscadaFormas = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
