/*RA:e58808080ef62a1a01899758e41cd37b:3d68ad761573db33c047b51a53dbceb0*/
(function (a) {
"use strict";
function b(C, D) { return a[C] || (typeof require === "function" ? require("./" + D) : null); }
var c = b("MadT3TU", "madt3tu.js"), d = b("MadT3L", "madt3l.js"), e = d._util, f = e.D, g = e.rd, h = e.linspace, i = e.ext, j = e.norm, k = e.mescla, l = e.subdiv, m = e.hyp, n = e.br;
var o = 1e-6;
var p = i({}, d.PADRAO); delete p.a; delete p.b; delete p.c; delete p.bb; p.nome = "Telhado de 4 águas em L/T/U";
function q(C) {
var D = k(p, C || {}), E = D.beiral, F, G, H;
if (E && typeof E === "object") { var I = [E.frente, E.fundo, E.esq, E.dir].filter(function (N) { return N != null; }); if (!I.length) E = 0.8; else { if (I.some(function (N) { return Math.abs(N - I[0]) > 1e-9; })) throw new Error("madt3tu: o espigão e o rincão a 45° exigem o MESMO beiral em todos os lados (informado: " + I.join("; ") + ")"); E = I[0]; } }
D.assento = Math.max(0.30, Number(D.assento) || 0); D.beiral = Number(E); F = D.a = Number(C.a); G = D.b = Number(C.b);
if (C.anel) {
var J = D.c = Number(C.c), K = D.wV = Number(C.wV); D.anel = true;
if (!(G >= 3) || !(K >= 3)) throw new Error("madt3tu: faixa do anel de " + n(Math.min(G, K)) + " m: mínimo de 3 m em cada lado");
if (K > G + 1e-9) throw new Error("madt3tu: as faixas N e S (ao longo de X) são as LARGAS: faixa L/O de " + n(K) + " m > " + n(G) + " m; gire a planta");
if (G - K > 1e-6 && G - K < 0.5) throw new Error("madt3tu: faixas de " + n(G) + " e " + n(K) + " m (diferença entre 0 e 0,5 m): use larguras IGUAIS ou afaste-as de pelo menos 0,5 m");
var L = Number(E); if (!(F - 2 * K >= 2 * L + 0.5 - 1e-9 && J - 2 * G >= 2 * L + 0.5 - 1e-9)) throw new Error("madt3tu: pátio de " + n(F - 2 * K) + " × " + n(J - 2 * G) + " m pequeno: com beiral de " + n(L) + " m exige >= 2 x beiral + 0,5 = " + n(2 * L + 0.5) + " m em cada lado (os beirais do pátio se encontram)");
C = i({}, C); C.legs = [{ x0: 0, w: K, c: J }, { x0: F - K, w: K, c: J }];
}
H = (C.legs || []).map(function (N) { return { x0: Number(N.x0), w: Number(N.w), c: Number(N.c) }; }).sort(function (N, O) { return N.x0 - O.x0; });
if (!(D.beiral >= 0 && D.beiral <= 2.5)) throw new Error("madt3tu: beiral fora de 0 a 2,5 m");
if (!(D.incl > 0.05)) throw new Error("madt3tu: inclinação mínima de 5 % (telha)");
if (!H.length || H.length > 2) throw new Error("madt3tu: a planta precisa de 1 ou 2 pernas (L, T ou U)");
if (!(G >= 3)) throw new Error("madt3tu: vão mínimo de 3 m na barra");
if (F < G + 0.5 - 1e-9) throw new Error("madt3tu: comprimento da barra a = " + n(F) + " m curto: exige a >= b + 0,5 m");
H.forEach(function (N, O) {
N.flushL = N.x0 < 1e-6; N.flushR = Math.abs(N.x0 + N.w - F) < 1e-6; N.xl = N.x0; N.xr = N.x0 + N.w; N.xc = N.x0 + N.w / 2; N.zE = D.anel ? N.c - G - D.assento : N.c - N.w / 2; N.zm = G + D.assento; N.igual = Math.abs(G - N.w) < 1e-6; N.j = O; N.sf = O === 0 ? "b" : "c"; N.asa = O === 0 ? "B" : "C";
if (!(N.w >= 3)) throw new Error("madt3tu: vão mínimo de 3 m em cada perna");
if (N.w > G + 1e-9) throw new Error("madt3tu: a barra (ao longo de X) é a LARGA: perna de " + n(N.w) + " m > barra de " + n(G) + " m; gire a planta");
if (G - N.w > 1e-6 && G - N.w < 0.5) throw new Error("madt3tu: b − w = " + n(G - N.w) + " m (entre 0 e 0,5 m): use larguras IGUAIS ou afaste-as de pelo menos 0,5 m");
if (!D.anel && N.c < G + D.assento + N.w / 2 - 1e-9) throw new Error("madt3tu: comprimento da perna c = " + n(N.c) + " m curto: exige c >= b + assento + w/2 = " + n(G + D.assento + N.w / 2) + " m");
if (D.anel && N.zE - N.zm > 1e-6 && N.zE - N.zm < 0.5) throw new Error("madt3tu: pátio de " + n(N.c - 2 * G) + " m de altura: as tesouras das faixas L/O ficariam a menos de 0,5 m (aumente o pátio)");
if (!D.anel && N.c - N.w / 2 - N.zm > 1e-6 && N.c - N.w / 2 - N.zm < 0.5) throw new Error("madt3tu: comprimento da perna c = " + n(N.c) + " m curto: a tesoura da boca e a da ponta ficariam a menos de 0,5 m (exige c >= " + n(G + D.assento + N.w / 2 + 0.5) + " m ou c = " + n(G + D.assento + N.w / 2) + " m)");
if (N.xl < -1e-9 || N.xr > F + 1e-9) throw new Error("madt3tu: perna fora da barra");
if (O > 0 && N.xl < H[O - 1].xr + 1e-9) throw new Error("madt3tu: pernas sobrepostas");
});
if (H.length === 2 && !(H[0].flushL && H[1].flushR)) throw new Error("madt3tu: duas pernas só são calculadas como U (uma em cada ponta da barra)");
if (H.length === 2 && !D.anel) { var M = H[1].xl - H[0].xr; if (M < 2 * D.beiral + 0.5 - 1e-9) throw new Error("madt3tu: fenda do U de " + n(M) + " m entre os braços é estreita: com beiral de " + n(D.beiral) + " m exige fenda >= 2 x beiral + 0,5 = " + n(2 * D.beiral + 0.5) + " m (os beirais dos dois braços se encontram)"); }
if (D.tesoura.tipo !== "pratt" && D.tesoura.tipo !== "howe") throw new Error("madt3tu: tesoura.tipo deve ser \"pratt\" ou \"howe\"");
D.legs = H; D._tu = true; D.planta = D.anel ? "P" : H.length === 2 ? "U" : (H[0].flushL || H[0].flushR ? "L" : "T"); return D;
}
function r(C) {
var D = C.a, E = C.b, F = [], G = 0, H = C.legs;
if (C.anel) return [[0, 0], [D, 0], [D, C.c], [0, C.c]];
H.forEach(function (P) { if (P.x0 > G + o) F.push([G, P.x0, E]); F.push([P.x0, P.x0 + P.w, P.c]); G = P.x0 + P.w; });
if (G < D - o) F.push([G, D, E]);
var I = [[0, 0], [D, 0]], J;
for (J = F.length - 1; J >= 0; J--) { I.push([F[J][1], F[J][2]]); I.push([F[J][0], F[J][2]]); }
var K = []; I.forEach(function (P) { var Q = K.length; if (Q && Math.abs(K[Q - 1][0] - P[0]) < o && Math.abs(K[Q - 1][1] - P[1]) < o) return; K.push(P); });
var L = true; while (L) { L = false; for (J = 0; J < K.length; J++) { var M = K[(J + K.length - 1) % K.length], N = K[J], O = K[(J + 1) % K.length]; if ((Math.abs(M[0] - N[0]) < o && Math.abs(N[0] - O[0]) < o) || (Math.abs(M[1] - N[1]) < o && Math.abs(N[1] - O[1]) < o)) { K.splice(J, 1); L = true; break; } } }
return K;
}
function s(C) { return C && C.anel ? [[C.wV, C.b], [C.wV, C.c - C.b], [C.a - C.wV, C.c - C.b], [C.a - C.wV, C.b]] : null; }
function t(C, D, E) {
E = E == null ? 0.02 : E;
function F(T) { var U = T.map(function (W) { return W[0]; }), V = T.map(function (W) { return W[1]; }); return [Math.min.apply(null, U), Math.max.apply(null, U), Math.min.apply(null, V), Math.max.apply(null, V)]; }
function G(T) { if (T.length !== 4) return false; var U = F(T); return T.every(function (V) { return (Math.abs(V[0] - U[0]) < E || Math.abs(V[0] - U[1]) < E) && (Math.abs(V[1] - U[2]) < E || Math.abs(V[1] - U[3]) < E); }); }
if (!G(C)) return { ok: false, motivo: "o contorno externo do anel não é um retângulo" };
if (!G(D)) return { ok: false, motivo: "o furo (pátio) não é retangular com lados paralelos ao contorno" };
var H = F(C), I = F(D), J = I[0] - H[0], K = H[1] - I[1], L = I[2] - H[2], M = H[3] - I[3];
if (!(J > 0 && K > 0 && L > 0 && M > 0)) return { ok: false, motivo: "o furo não está inteiro dentro do contorno externo" };
if (Math.abs(J - K) > 0.5 || Math.abs(L - M) > 0.5) return { ok: false, motivo: "faixas do anel diferentes entre lados opostos (leste/oeste " + n(K) + " e " + n(J) + " m; norte/sul " + n(L) + " e " + n(M) + " m): o motor aceita lados opostos IGUAIS (diferença de até 0,5 m é tomada pela média)" };
var N = (J + K) / 2, O = (L + M) / 2, P = H[1] - H[0], Q = H[3] - H[2], R = [];
if (Math.abs(J - K) > 0.02 + 1e-9) R.push("faixas leste/oeste do anel diferentes (" + n(J) + " e " + n(K) + " m): adotada a média de " + n(N) + " m nas duas");
if (Math.abs(L - M) > 0.02 + 1e-9) R.push("faixas norte/sul do anel diferentes (" + n(L) + " e " + n(M) + " m): adotada a média de " + n(O) + " m nas duas");
var S = R.length ? R.join("; ") : null;
if (N > O + 1e-6) { return { ok: true, a: Q, b: N, c: P, wV: O, quadro: { O: [H[0], H[2]], u: [0, 1], v: [1, 0] }, girado: true, avisoFaixas: S }; }
return { ok: true, a: P, b: O, c: Q, wV: N, quadro: { O: [H[0], H[2]], u: [1, 0], v: [0, 1] }, girado: false, avisoFaixas: S };
}
function u(C) {
var D = (C || []).map(function (W) { return [Number(W[0]), Number(W[1])]; }), E = D.length, F, G = "o contorno não é uma barra com 1 ou 2 pernas (L, T ou U)";
if (E < 6) return { ok: false, motivo: "contorno com menos de 6 vértices" };
for (F = 0; F < 8; F++) {
var H = F % 4, I = F >= 4, J = [[1, 0], [0, 1], [-1, 0], [0, -1]][H], K = [[0, 1], [-1, 0], [0, -1], [1, 0]][H];
if (I) K = [-K[0], -K[1]];
var L = D.map(function (W) { return [W[0] * J[0] + W[1] * J[1], W[0] * K[0] + W[1] * K[1]]; });
var M = Math.min.apply(null, L.map(function (W) { return W[0]; })), N = Math.min.apply(null, L.map(function (W) { return W[1]; })); L = L.map(function (W) { return [W[0] - M, W[1] - N]; });
var O = L.map(function (W) { return W[0]; }).sort(function (W, X) { return W - X; }).filter(function (W, X, Y) { return !X || W - Y[X - 1] > o; }), P = [], Q = true;
O.forEach(function (W, X) {
if (X + 1 >= O.length) return; var Y = (W + O[X + 1]) / 2, Z = [];
L.forEach(function (_, $) { var aa = L[($ + 1) % L.length]; if (Math.abs(_[1] - aa[1]) < o && Math.min(_[0], aa[0]) < Y && Math.max(_[0], aa[0]) > Y) Z.push(_[1]); });
Z.sort(function (_, $) { return _ - $; }); if (Z.length !== 2 || Math.abs(Z[0]) > o) Q = false; else P.push([W, O[X + 1], Z[1]]);
});
if (!Q || !P.length) continue;
var R = O[O.length - 1], S = Math.min.apply(null, P.map(function (W) { return W[2]; })), T = [];
P.forEach(function (W) { if (W[2] > S + o) { var X = T[T.length - 1]; if (X && Math.abs(X.x0 + X.w - W[0]) < o && Math.abs(X.c - W[2]) < o) X.w += W[1] - W[0]; else T.push({ x0: W[0], w: W[1] - W[0], c: W[2] }); } });
if (!T.length || T.length > 2) continue;
var U = r({ a: R, b: S, legs: T }); if (U.length !== L.length) continue;
var V = U.every(function (W) { return L.some(function (X) { return Math.abs(X[0] - W[0]) < 1e-4 && Math.abs(X[1] - W[1]) < 1e-4; }); }); if (!V) continue;
if (T.some(function (W) { return W.w > S + 1e-6; })) { G = "a barra (ao longo de X) precisa ser a LARGA (perna mais larga que a barra)"; continue; }
if (T.length === 2 && !(T[0].x0 < o && Math.abs(T[1].x0 + T[1].w - R) < o)) { G = "duas pernas só como U (uma em cada ponta da barra)"; continue; }
return { ok: true, a: R, b: S, legs: T, quadro: { O: [J[0] * M + K[0] * N, J[1] * M + K[1] * N], u: J, v: K } };
}
return { ok: false, motivo: G };
}
function v(C, D, E) { return C[0] * D + C[1] * E + C[2]; }
function w(C, D) { var E = [], F = C.length, G; for (G = 0; G < F; G++) { var H = C[G], I = C[(G + 1) % F], J = v(D, H[0], H[1]), K = v(D, I[0], I[1]), L = J <= 1e-12, M = K <= 1e-12; if (L) E.push(H); if (L !== M) { var N = J / (J - K); E.push([H[0] + (I[0] - H[0]) * N, H[1] + (I[1] - H[1]) * N]); } } return E; }
function x(C) { var D = 0, E; for (E = 0; E < C.length; E++) { var F = C[E], G = C[(E + 1) % C.length]; D += F[0] * G[1] - G[0] * F[1]; } return Math.abs(D / 2); }
function y(C, D, E, F) {
var G = 0; C.pecas.forEach(function (H) { var I = w(H, [D[0], D[1], D[2] - F]); if (I.length >= 3) I = w(I, [-D[0], -D[1], -D[2] + E]); if (I.length >= 3) G += x(I); }); return G;
}
function z(C, D, E) {
var F = D[0] === 0, G = [];
C.pecas.forEach(function (I) {
var J = [], K = I.length, L;
for (L = 0; L < K; L++) {
var M = I[L], N = I[(L + 1) % K], O = v(D, M[0], M[1]) - E, P = v(D, N[0], N[1]) - E;
if (Math.abs(O) < 1e-7) J.push(M);
if ((O < -1e-7 && P > 1e-7) || (O > 1e-7 && P < -1e-7)) { var Q = O / (O - P); J.push([M[0] + (N[0] - M[0]) * Q, M[1] + (N[1] - M[1]) * Q]); }
}
if (J.length < 2) return;
var R = F ? 0 : 1; J.sort(function (U, V) { return U[R] - V[R]; });
var S = J[0], T = J[J.length - 1]; if (T[R] - S[R] > 1e-6) G.push({ a: S, b: T, ix: R });
});
G.sort(function (I, J) { return I.a[I.ix] - J.a[J.ix]; });
var H = [];
G.forEach(function (I) { var J = H[H.length - 1]; if (J && I.a[I.ix] <= J.b[J.ix] + 1e-6) { if (I.b[I.ix] > J.b[J.ix]) J.b = I.b; } else H.push({ a: I.a, b: I.b, ix: I.ix }); });
return H;
}
function A(C) {
var D = C && C._tu ? C : q(C), E = D.a, F = D.b, G = D.legs, H = D.peDireito + D.baseZ, I = D.incl, J = Math.sqrt(1 + I * I), K = D.beiral, L = D.cobertura, M = K * J, N = D.tesoura.tipo === "howe", O = [], P, Q;
var R = r(D), S = c.geometria(R, { incl: I, beiral: K, peDireito: D.peDireito, baseZ: D.baseZ, furo: s(D) }), T = D.anel ? D.c : 0, U = !!D.anel, V = function (ob, pb, qb) { return [ob, pb, qb]; };
if (D.avisoFaixas) S.avisos.push("Anel (pátio): " + D.avisoFaixas);
var W = Math.max(2, Math.ceil((F / 2) * J / L.sTercaMax - 1e-9)), X = (F / 2) / W, Y = X * J, Z = function (ob) { return H + I * ob; };
var _ = [0]; for (Q = 1; Q <= W; Q++) _.push(Q * X);
G.forEach(function (ob) {
var pb = Math.ceil(ob.w / 2 / X - 1e-9) - 1; if (pb > 1 && ob.w / 2 - pb * X < 0.3 * X) pb--; if (pb < 0) pb = 0; ob.kB = pb;
ob.dl = [0]; for (Q = 1; Q <= pb; Q++) ob.dl.push(Q * X); ob.dl.push(ob.w / 2); ob.nHB = ob.dl.length - 1;
ob.zs = ob.zE - ob.zm < 1e-6 ? [ob.zE] : h(ob.zm, ob.zE, Math.max(1, Math.ceil((ob.zE - ob.zm) / D.tesoura.sTes - 1e-9)) + 1);
ob.hB = Z(ob.w / 2); ob.V = V(ob.xc, F - ob.w / 2, ob.hB);
});
var $ = [[F / 2, E - F / 2]];
G.forEach(function (ob) {
if (ob.flushL) $[0][0] = Math.max($[0][0], ob.xr + D.assento);
else if (ob.flushR) $[$.length - 1][1] = Math.min($[$.length - 1][1], ob.xl - D.assento);
});
G.forEach(function (ob) {
if (ob.flushL || ob.flushR) return; var pb = ob.xl - D.assento, qb = ob.xr + D.assento, rb = [];
$.forEach(function (sb) { if (qb <= sb[0] || pb >= sb[1]) { rb.push(sb); return; } if (sb[0] < pb - 1e-9) rb.push([sb[0], pb]); if (sb[1] > qb + 1e-9) rb.push([qb, sb[1]]); }); $ = rb;
});
$ = $.filter(function (ob) { return ob[1] >= ob[0] - 1e-9; });
if (!$.length) throw new Error("madt3tu: a barra não tem posição para tesoura (pernas muito largas/próximas das pontas): aumente a barra");
var aa = $.map(function (ob) { return ob[1] - ob[0] < 1e-6 ? [ob[1]] : h(ob[0], ob[1], Math.max(1, Math.ceil((ob[1] - ob[0]) / D.tesoura.sTes - 1e-9)) + 1); });
var ba = []; aa.forEach(function (ob) { ba = ba.concat(ob); });
var ca = G.some(function (ob) { return ob.flushL; }), da = G.some(function (ob) { return ob.flushR; });
var ea = Z(F / 2), fa = V(F / 2, F / 2, ea), ga = V(E - F / 2, F / 2, ea);
var ha = function (ob, pb) { return ob < 0 ? H + I * ob : (ob > pb ? H + I * (pb - ob) : H + I * Math.min(ob, pb - ob)); };
function ia(ob) { ob.p0 = ob.p0.map(function (pb) { return g(pb, 4); }); ob.p1 = ob.p1.map(function (pb) { return g(pb, 4); }); if (ob.nos) ob.nos = ob.nos.map(function (pb) { return pb.map(function (qb) { return g(qb, 4); }); }); O.push(ob); return ob; }
var ja = [];
var ka = S.contorno.length + (S.furo ? S.furo.length : 0), la = [];
for (Q = 0; Q < ka; Q++) {
var ma = Q < S.contorno.length ? S.contorno : S.furo, na = Q < S.contorno.length ? Q : Q - S.contorno.length;
var oa = ma[na], pa = ma[(na + 1) % ma.length], qa = Math.abs(oa[1] - pa[1]) < o, ra = qa ? 0 : 0, sa;
var ta = pa[0] - oa[0], ua = pa[1] - oa[1], va = ua, wa = -ta;
sa = qa ? (wa > 0 ? "direita" : "esquerda") : (va > 0 ? "fundo" : "frente");
var xa = qa ? Math.min(oa[0], pa[0]) : Math.min(oa[1], pa[1]), ya = qa ? Math.max(oa[0], pa[0]) : Math.max(oa[1], pa[1]), za = [xa, ya], Aa = oa[1], Ba = oa[0];
if (qa) {
if (Math.abs(Aa) < o || Math.abs(Aa - F) < o || (U && (Math.abs(Aa - (T - F)) < o || Math.abs(Aa - T) < o))) ba.forEach(function (ob) { za.push(ob); });
if (!U) G.forEach(function (ob) { if (Math.abs(Aa - ob.c) < o) za.push(ob.xc); });
} else {
if (Math.abs(Ba) < o || Math.abs(Ba - E) < o) { za.push(F / 2); if (U) za.push(T - F / 2); }
G.forEach(function (ob) { if (Math.abs(Ba - ob.xl) < o || Math.abs(Ba - ob.xr) < o) ob.zs.forEach(function (pb) { za.push(pb); }); });
}
var Ca = [], Da;
za = za.filter(function (ob) { return ob >= xa - 1e-9 && ob <= ya + 1e-9; }).sort(function (ob, pb) { return ob - pb; }).filter(function (ob, pb, qb) { return !pb || ob - qb[pb - 1] > 1e-6; });
Da = l(za, D.vMaxPilar);
la.push({ id: "E" + (Q + 1), p0: qa ? [xa, Aa] : [Ba, xa], p1: qa ? [ya, Aa] : [Ba, ya], t: qa ? "x" : "z", face: sa, S: Da, k: Q });
}
var Ea = {}, Fa = [];
la.forEach(function (ob) {
ob.S.forEach(function (pb, qb) {
var rb = ob.t === "x" ? [pb, ob.p0[1]] : [ob.p0[0], pb], sb = Math.round(rb[0] * 1e4) + "," + Math.round(rb[1] * 1e4), tb = ((qb > 0 ? pb - ob.S[qb - 1] : 0) + (qb < ob.S.length - 1 ? ob.S[qb + 1] - pb : 0)) / 2;
if (!Ea[sb]) { Ea[sb] = { pt: rb, partes: [], vertice: (qb === 0 || qb === ob.S.length - 1), emX: false }; Fa.push(sb); }
Ea[sb].partes.push([ob.face, pb, tb]); if (ob.t === "x" || qb === 0 || qb === ob.S.length - 1) Ea[sb].emX = true;
});
});
var Ga = 0, Ha = 0;
Fa.forEach(function (ob) { var pb = Ea[ob], qb = pb.emX ? "P" : "PO"; ia({ id: qb + (qb === "P" ? ++Ga : ++Ha), g: qb, p0: V(pb.pt[0], pb.pt[1], D.baseZ), p1: V(pb.pt[0], pb.pt[1], H), partes: pb.partes, pinJ: true }); });
function Ia(ob, pb, qb, rb, sb, tb, ub, vb, wb, xb, yb) {
var zb = tb.length - 1, Ab = sb / 2, Bb = [];
for (P = 1; P < zb; P++) Bb.push(vb(tb[P], H)); Bb.push(vb(Ab, H)); for (P = zb - 1; P >= 1; P--) Bb.push(vb(sb - tb[P], H));
ia({ id: "BI" + pb + rb, g: "BI", tes: rb, asa: ob, plano: ub, p0: vb(0, H), p1: vb(sb, H), nos: Bb, pinI: true, pinJ: true });
[[yb[0], -1, wb], [yb[1], 1, xb]].forEach(function (Cb) {
var Db = Cb[0], Eb = Cb[1], Fb = Cb[2], Gb = function (Jb) { return Eb < 0 ? tb[Jb] : sb - tb[Jb]; }, Hb = Fb ? (Eb < 0 ? -M / J : sb + M / J) : (Eb < 0 ? 0 : sb), Ib = (Fb && M > 0) ? [vb(Eb < 0 ? 0 : sb, H)] : [];
for (P = 1; P < zb; P++) Ib.push(vb(Gb(P), Z(tb[P])));
ia({ id: "BS" + Db + pb + rb, g: "BS", tes: rb, asa: ob, plano: ub, agua: Db, p0: vb(Hb, Fb ? ha(Hb, sb) : H), p1: vb(Ab, ha(Ab, sb)), nos: Ib });
for (P = 1; P <= zb; P++) {
if (P < zb || Eb < 0) ia({ id: "PD" + Db + P + "_" + pb + rb, g: "PD", tes: rb, asa: ob, plano: ub, p0: vb(Gb(P), H), p1: vb(Gb(P), Z(tb[P])), pinI: true, pinJ: true });
if (P >= 2) ia({ id: "DG" + Db + P + "_" + pb + rb, g: "DG", tes: rb, asa: ob, plano: ub, agua: Db, p0: N ? vb(Gb(P - 1), Z(tb[P - 1])) : vb(Gb(P - 1), H), p1: N ? vb(Gb(P), H) : vb(Gb(P), Z(tb[P])), pinI: true, pinJ: true });
}
});
}
var Ja = function (ob) { return G.every(function (pb) { return ob >= pb.xr + K - 1e-9 || ob <= pb.xl - K + 1e-9; }); };
ba.forEach(function (ob, pb) { Ia("A", "", ob, pb, F, _, "z", function (qb, rb) { return V(ob, qb, rb); }, true, Ja(ob), ["F", "B"]); ja.push({ o: "x", t: ob, lat: [-K - 1e-9, F + K + 1e-9] }); });
if (U) ba.forEach(function (ob, pb) { Ia("A", "d", ob, pb, F, _, "z", function (qb, rb) { return V(ob, T - qb, rb); }, true, Ja(ob), ["B", "F"]); ja.push({ o: "x", t: ob, lat: [T - F - K - 1e-9, T + K + 1e-9] }); });
G.forEach(function (ob) {
ob.zs.forEach(function (pb, qb) { var rb = pb >= F + K - 1e-9 && (!U || pb <= T - F - K + 1e-9); Ia(ob.asa, ob.sf, pb, qb, ob.w, ob.dl, "x", function (sb, tb) { return V(ob.xl + sb, pb, tb); }, ob.flushL || rb, ob.flushR || rb, ["W" + (ob.j ? "2" : ""), "I" + (ob.j ? "2" : "")]); ja.push({ o: "z", t: pb, lat: [ob.xl - K - 1e-9, ob.xr + K + 1e-9] }); });
});
function Ka(ob, pb, qb, rb, sb) {
var tb = rb.length - 1, ub = rb[tb], vb = K > 0 ? [qb(0, H)] : [];
for (P = 1; P < tb; P++) vb.push(qb(rb[P], Z(rb[P])));
ia({ id: "MS" + ob, g: "MS", plano: sb, agua: pb, pinJ: true, p0: qb(-K, Z(-K)), p1: qb(ub, Z(ub)), nos: vb });
var wb = []; for (P = 1; P < tb; P++) wb.push(qb(rb[P], H));
ia({ id: "MI" + ob, g: "MI", plano: sb, agua: pb, p0: qb(0, H), p1: qb(ub, H), nos: wb, pinI: true, pinJ: true });
for (P = 1; P < tb; P++) ia({ id: "MP" + ob + P, g: "MP", plano: sb, agua: pb, p0: qb(rb[P], H), p1: qb(rb[P], Z(rb[P])), pinI: true, pinJ: true });
for (P = 2; P <= tb; P++) ia({ id: "MG" + ob + P, g: "MG", plano: sb, agua: pb, p0: N ? qb(rb[P - 1], Z(rb[P - 1])) : qb(rb[P - 1], H), p1: N ? qb(rb[P], H) : qb(rb[P], Z(rb[P])), pinI: true, pinJ: true });
}
if (!U && !da) { Ka("E", "E", function (ob, pb) { return V(E - ob, F / 2, pb); }, _, "x"); ja.push({ o: "z", t: F / 2, lat: [E - F / 2 - 1e-9, E + K + 1e-9] }); }
if (!U && !ca) { Ka("W", "W", function (ob, pb) { return V(ob, F / 2, pb); }, _, "x"); ja.push({ o: "z", t: F / 2, lat: [-K - 1e-9, F / 2 + 1e-9] }); }
if (!U) G.forEach(function (ob) { Ka("N" + (ob.j ? "2" : ""), "N", function (pb, qb) { return V(ob.xc, ob.c - pb, qb); }, ob.dl, "z"); ja.push({ o: "x", t: ob.xc, lat: [ob.c - ob.w / 2 - 1e-9, ob.c + K + 1e-9] }); });
[false, true].forEach(function (ob) { if (ob && !U) return; G.forEach(function (pb) {
if (!pb.flushL && !pb.flushR) return;
var qb = ob ? T - F / 2 : F / 2, rb = pb.flushL, sb = rb ? 1 : -1, tb = function (Db) { return rb ? Db : E - Db; }, ub = rb ? (ob ? V(F / 2, qb, ea) : fa) : (ob ? V(E - F / 2, qb, ea) : ga), vb = (rb ? "W" : "E") + (ob ? "s" : ""), wb = rb ? aa[0] : aa[aa.length - 1], xb = rb ? wb[0] : wb[wb.length - 1];
var yb = K > 0 ? [V(tb(0), qb, H)] : [], zb = []; for (Q = 1; Q < W; Q++) zb.push(Q * X);
var Ab = zb.concat([pb.w / 2]).filter(function (Db, Eb, Fb) { return Fb.indexOf(Db) === Eb; }).sort(function (Db, Eb) { return Db - Eb; }); Ab.forEach(function (Db) { if (Db > 1e-6 && Db < F / 2 - 1e-6) yb.push(V(tb(Db), qb, Z(Db))); });
ia({ id: "CB" + vb, g: "CB", agua: vb.charAt(0), pinJ: true, p0: V(tb(-K), qb, Z(-K)), p1: ub, nos: yb, pe: V(tb(0), qb, H) });
var Bb = [], Cb = []; for (P = 1; P < 2 * pb.nHB; P++) if (P !== pb.nHB) Cb.push(P <= pb.nHB ? pb.dl[P] : pb.w - pb.dl[2 * pb.nHB - P]);
Cb.forEach(function (Db) { var Eb = pb.xl + Db; if (rb ? Eb < xb - 1e-6 : Eb > xb + 1e-6) Bb.push(V(Eb, qb, H)); });
ia({ id: "MI" + vb, g: "MI", plano: "x", agua: vb.charAt(0), p0: V(rb ? 0 : E, qb, H), p1: V(xb, qb, H), nos: Bb, pinI: true, pinJ: true });
ja.push({ o: "z", t: qb, lat: rb ? [-K - 1e-9, F / 2 + 1e-9] : [E - F / 2 - 1e-9, E + K + 1e-9] });
}); });
var La = S.furo ? S.contorno.concat(S.furo) : S.contorno;
function Ma(ob) { var pb = null, qb = 1e9; La.forEach(function (rb) { var sb = Math.sqrt(Math.pow(rb[0] - ob[0], 2) + Math.pow(rb[1] - ob[1], 2)); if (sb < qb) { qb = sb; pb = rb; } }); return [pb, qb]; }
function Na(ob, pb, qb) {
var rb = ob.p0.slice(), sb = ob.p1.slice(); if (sb[2] < rb[2] - 1e-6) { var tb = rb; rb = sb; sb = tb; }
var ub = Math.abs(rb[2] - (H - I * K)) < 1e-6, vb = Ma(rb), wb = null, xb = null, yb = 1, zb = 1;
if (ub && vb[1] < K * Math.SQRT2 + 1e-4) { wb = vb[0].slice(); xb = K > 0 ? V(wb[0], wb[1], H) : null; }
if (wb) { var Ab = qb === "RC" ? rb[0] - wb[0] : wb[0] - rb[0], Bb = qb === "RC" ? rb[1] - wb[1] : wb[1] - rb[1]; yb = Ab >= 0 ? 1 : -1; zb = Bb >= 0 ? 1 : -1; if (K === 0) { yb = sb[0] >= rb[0] ? (qb === "RC" ? -1 : 1) : (qb === "RC" ? 1 : -1); zb = sb[1] >= rb[1] ? (qb === "RC" ? -1 : 1) : (qb === "RC" ? 1 : -1); } }
else { yb = sb[0] >= rb[0] ? 1 : -1; zb = sb[1] >= rb[1] ? 1 : -1; }
var Cb = xb ? [xb] : [];
var Db = { id: pb, g: qb, p0: rb, p1: sb, nos: Cb, canto: wb, sx: yb, sz: zb, pinJ: true, tip: xb };
if (qb === "E" && !wb) Db.interior = true; if (qb === "RC") Db.concavo = true; return ia(Db);
}
S.espigoes.forEach(function (ob, pb) { Na(ob, "E" + (pb + 1), "E"); });
S.rincoes.forEach(function (ob, pb) { Na(ob, "RC" + (pb + 1), "RC"); });
var Oa = S.aguas, Pa = function (ob) { return ob[0] > 0 ? "W" : ob[0] < 0 ? "E" : ob[1] > 0 ? "F" : "B"; };
var Qa = S.cumeeiras.map(function (ob) { return { a: [ob.p0[0], ob.p0[1]], b: [ob.p1[0], ob.p1[1]], planos: ob.planos }; });
Oa.forEach(function (ob) {
var pb = S.planos[ob.plano].f; ob.f = pb; ob.sl = Pa(pb); ob.topo = 0;
ob.pecas.forEach(function (qb) { qb.forEach(function (rb) { var sb = v(pb, rb[0], rb[1]); if (sb > ob.topo) ob.topo = sb; }); }); ob.topo -= K;
ob.ridges = [];
Qa.forEach(function (qb) {
if (qb.planos.indexOf(ob.plano) < 0) return; var rb = false;
ob.pecas.forEach(function (tb) { var ub = tb.length, vb; for (vb = 0; vb < ub; vb++) { var wb = Math.sqrt(Math.pow(tb[(vb + 1) % ub][0] - tb[vb][0], 2) + Math.pow(tb[(vb + 1) % ub][1] - tb[vb][1], 2)); if (wb > 1e-6 && Ra(tb[vb], tb[(vb + 1) % ub], qb.a, qb.b) > 1e-6) rb = true; } });
if (rb) { var sb = g(v(pb, (qb.a[0] + qb.b[0]) / 2, (qb.a[1] + qb.b[1]) / 2) - K, 5); if (ob.ridges.indexOf(sb) < 0) ob.ridges.push(sb); }
});
});
function Ra(ob, pb, qb, rb) { var sb = pb[0] - ob[0], tb = pb[1] - ob[1], ub = Math.sqrt(sb * sb + tb * tb); if (ub < o) return 0; var vb = sb / ub, wb = tb / ub; function xb(Ab) { return Math.abs((Ab[0] - ob[0]) * wb - (Ab[1] - ob[1]) * vb); } if (xb(qb) > 1e-6 || xb(rb) > 1e-6) return 0; var yb = (qb[0] - ob[0]) * vb + (qb[1] - ob[1]) * wb, zb = (rb[0] - ob[0]) * vb + (rb[1] - ob[1]) * wb; return Math.max(0, Math.min(ub, Math.max(yb, zb)) - Math.max(0, Math.min(yb, zb))); }
var Sa = [], Ta = 0, Ua = 0;
Qa.forEach(function (ob) { Sa.push({ a: ob.a, b: ob.b, planos: ob.planos, faces: [] }); });
Oa.forEach(function (ob) {
var pb = ob.f, qb = ob.ridges.some(function (yb) { return Math.abs(yb - ob.topo) < 1e-6; });
var rb = (K > 0 ? [{ d: -K, nome: "tip" }] : []).concat([{ d: 0, nome: "fr" }]);
for (Q = 1; ; Q++) {
var sb = Q * X; if (sb >= ob.topo - 1e-6) break;
var tb = true; ob.ridges.concat([ob.topo]).forEach(function (yb) { if (Math.abs(yb - sb) < 1e-6) tb = false; if (yb - sb > 1e-9 && yb - sb < 0.3 * X - 1e-9 && Q > 1) tb = false; });
if (tb) rb.push({ d: sb, nome: "t" });
}
ob.ridges.forEach(function (yb) { if (yb < ob.topo - 1e-6) rb.push({ d: yb, nome: "cm" }); });
rb.sort(function (yb, zb) { return yb.d - zb.d; });
var ub = rb[rb.length - 1].d, vb = qb ? ub + (ob.topo - ub) / 2 : ob.topo;
if (Math.abs(ub - ob.topo) < 1e-9) vb = ob.topo;
rb.forEach(function (yb, zb) {
var Ab = zb === 0 ? yb.d : (rb[zb - 1].d + yb.d) / 2, Bb = zb === rb.length - 1 ? vb : (yb.d + rb[zb + 1].d) / 2, Cb = y(ob, pb, Ab + K, Bb + K), Db = Cb * J, Eb = y(ob, pb, K, Bb + K) * J;
var Fb = z(ob, pb, yb.d + K), Gb = yb.nome === "fr" ? H : Z(yb.d); if (yb.nome === "fr") ob.frSegs = Fb;
if (yb.nome === "cm") { Fb.forEach(function (Kb) { Sa.push({ a: Kb.a, b: Kb.b, planos: [ob.plano], faces: [], interno: true, w: ob, ar: Db, nivel: yb.d }); }); return; }
var Hb = 0; Fb.forEach(function (Kb) { Hb += Math.sqrt(Math.pow(Kb.b[0] - Kb.a[0], 2) + Math.pow(Kb.b[1] - Kb.a[1], 2)); }); if (!(Hb > 0)) return;
var Ib = Db / Hb, Jb = yb.nome === "tip" ? 0 : (yb.nome === "fr" ? Eb / Hb : Ib);
Fb.forEach(function (Kb, Lb) {
var Mb = V(Kb.a[0], Kb.a[1], Gb), Nb = V(Kb.b[0], Kb.b[1], Gb), Ob;
if (yb.nome === "fr") Ob = ia({ id: "FR" + (++Ta), g: "FR", pinI: true, pinJ: true, p0: Mb, p1: Nb, nos: [] });
else {
var Pb = [], Qb = pb[0] !== 0, Rb = Qb ? Mb[1] : Mb[0], Sb = Qb ? Nb[1] : Nb[0];
ja.forEach(function (Tb) { if ((Tb.o === "z") !== Qb) return; var Ub = Qb ? Mb[0] : Mb[1]; if (Ub < Tb.lat[0] || Ub > Tb.lat[1]) return; if (Tb.t > Math.min(Rb, Sb) + 1e-6 && Tb.t < Math.max(Rb, Sb) - 1e-6) Pb.push(Qb ? V(Mb[0], Tb.t, Gb) : V(Tb.t, Mb[1], Gb)); });
Ob = ia({ id: "T" + ob.id + "_" + (yb.nome === "tip" ? 0 : Math.round(yb.d / X)) + (Fb.length > 1 ? "_" + (Lb + 1) : ""), g: "T", agua: ob.sl, aguaId: ob.id, p0: Mb, p1: Nb, nos: Pb, artic: true, ends: true });
}
Ob.faces = [{ sl: ob.sl, ws: Ib, wsIn: Jb }]; Ob.ws = Ib; Ob.wp = Ib / J; Ob.d = yb.d; Ob.linha = yb.d;
});
});
if (qb) { var wb = rb[rb.length - 1].d, xb = wb + (ob.topo - wb) / 2; ob.faixaCumeeira = { ar: y(ob, pb, xb + K, ob.topo + K) * J, lo: xb, hi: ob.topo }; }
ob.dsL = rb;
});
function Va(ob, pb) { var qb = Math.max(Math.min(ob.a[0], ob.b[0]), pb[0]), rb = Math.min(Math.max(ob.a[0], ob.b[0]), pb[1]), sb = Math.max(Math.min(ob.a[1], ob.b[1]), pb[2]), tb = Math.min(Math.max(ob.a[1], ob.b[1]), pb[3]); return Math.max(0, rb - qb) + Math.max(0, tb - sb) > 1e-6 && (rb - qb >= -1e-9) && (tb - sb >= -1e-9) ? Math.max(0, rb - qb) + Math.max(0, tb - sb) : 0; }
var Wa = [{ asa: "A", r: [0, E, 0, F] }].concat(G.map(function (ob) { return { asa: ob.asa, r: [ob.xl, ob.xr, F, ob.c] }; })).concat(U ? [{ asa: "D", r: [0, E, T - F, T] }] : []);
Oa.forEach(function (ob) {
ob.asas = []; Wa.forEach(function (pb) { if ((ob.frSegs || []).some(function (qb) { return Va(qb, pb.r) > 1e-6; })) ob.asas.push(pb.asa); }); if (!ob.asas.length) ob.asas = ["A"];
ob.cabeceira = (ob.sl === "W" || ob.sl === "E") && ob.asas.indexOf("A") >= 0 && (ob.frSegs || []).some(function (pb) { return Math.abs(pb.a[0] - pb.b[0]) < 1e-6 && (Math.abs(pb.a[0]) < 1e-6 || Math.abs(pb.a[0] - E) < 1e-6); });
});
var Xa = [];
Sa.forEach(function (ob) {
var pb = Math.abs(ob.b[0] - ob.a[0]) > Math.abs(ob.b[1] - ob.a[1]) ? 0 : 1, qb = 1 - pb, rb = Math.min(ob.a[pb], ob.b[pb]), sb = Math.max(ob.a[pb], ob.b[pb]), tb = ob.a[qb], ub = null;
Xa.forEach(function (vb) { if (vb.ix === pb && Math.abs(vb.cst - tb) < 1e-4 && rb <= vb.s1 + 1e-6 && sb >= vb.s0 - 1e-6) ub = vb; });
if (ub) { ub.s0 = Math.min(ub.s0, rb); ub.s1 = Math.max(ub.s1, sb); ub.planos = ub.planos.concat(ob.planos); ub.itens.push(ob); }
else Xa.push({ ix: pb, cst: tb, s0: rb, s1: sb, planos: ob.planos.slice(), itens: [ob] });
});
Xa.sort(function (ob, pb) { return ob.ix - pb.ix || ob.cst - pb.cst || ob.s0 - pb.s0; });
Xa.forEach(function (ob) {
var pb = function (yb) { return ob.ix === 0 ? [yb, ob.cst] : [ob.cst, yb]; }, qb = pb(ob.s0), rb = pb(ob.s1), sb = ob.s1 - ob.s0, tb = g(v(S.planos[ob.planos[0]].f, qb[0], qb[1]) - K, 5), ub = Z(tb), vb = [], wb = 0;
Oa.forEach(function (yb) {
var zb = yb.ridges.some(function (Fb) { return Math.abs(Fb - tb) < 1e-4; }) && ob.planos.indexOf(yb.plano) >= 0 && yb.pecas.some(function (Fb) { var Gb = Fb.length, Hb; for (Hb = 0; Hb < Gb; Hb++) if (Ra(Fb[Hb], Fb[(Hb + 1) % Gb], qb, rb) > 1e-6) return true; return false; });
if (!zb) return; var Ab;
if (Math.abs(yb.topo - tb) < 1e-6 && yb.faixaCumeeira) Ab = yb.faixaCumeeira.ar;
else { var Bb = yb.dsL.filter(function (Fb) { return Math.abs(Fb.d - tb) < 1e-6 && Fb.nome === "cm"; })[0], Cb = yb.dsL.indexOf(Bb), Db = (yb.dsL[Cb - 1].d + tb) / 2, Eb = Cb === yb.dsL.length - 1 ? yb.topo : (tb + yb.dsL[Cb + 1].d) / 2; Ab = y(yb, yb.f, Db + K, Eb + K) * J; }
vb.push({ sl: yb.sl, ws: Ab / sb, wsIn: Ab / sb, aguaId: yb.id }); wb += Ab / sb;
});
var xb = []; ja.forEach(function (yb) { if ((yb.o === "x") !== (ob.ix === 0)) return; if (yb.t >= ob.s0 - 1e-6 && yb.t <= ob.s1 + 1e-6 && ob.cst >= yb.lat[0] - 1e-6 && ob.cst <= yb.lat[1] + 1e-6) xb.push(ob.ix === 0 ? V(yb.t, ob.cst, ub) : V(ob.cst, yb.t, ub)); });
ia({ id: "CM" + (++Ua), g: "CM", agua: "R", p0: V(qb[0], qb[1], ub), p1: V(rb[0], rb[1], ub), nos: xb, faces: vb, artic: true, ends: true, ws: wb, wp: wb / J, d: tb, linha: tb });
});
var Ya = {}; O.forEach(function (ob) { if (ob.g === "CM") Ya[ob.id] = ob; });
var Za = ba[0], _a = ba[ba.length - 1];
for (P = 1; P < 2 * W; P++) {
var $a = P * X, ab = ca ? Za : 0, bb = da ? _a : E;
if (P === W) { if (ba.length >= 2) ia({ id: "LB" + P, g: "LB", uni: true, asa: "A", p0: V(Za, $a, H), p1: V(_a, $a, H), nos: ba.slice(1, ba.length - 1).map(function (ob) { return V(ob, $a, H); }), linha: $a }); }
else ia({ id: "LB" + P, g: "LB", uni: true, asa: "A", p0: V(ab, $a, H), p1: V(bb, $a, H), nos: ba.filter(function (ob) { return ob > ab + 1e-6 && ob < bb + 1e-6 || (bb === _a && ob === _a); }).map(function (ob) { return V(ob, $a, H); }), linha: $a });
if (U) { var cb = T - $a; if (P === W) { if (ba.length >= 2) ia({ id: "LBd" + P, g: "LB", uni: true, asa: "A", p0: V(Za, cb, H), p1: V(_a, cb, H), nos: ba.slice(1, ba.length - 1).map(function (ob) { return V(ob, cb, H); }), linha: $a }); }
else ia({ id: "LBd" + P, g: "LB", uni: true, asa: "A", p0: V(ab, cb, H), p1: V(bb, cb, H), nos: ba.filter(function (ob) { return ob > ab + 1e-6 && ob < bb + 1e-6 || (bb === _a && ob === _a); }).map(function (ob) { return V(ob, cb, H); }), linha: $a }); }
}
G.forEach(function (ob) {
var pb = ob.flushL || ob.flushR, qb;
for (P = 1; P < 2 * ob.nHB; P++) {
qb = P <= ob.nHB ? ob.dl[P] : ob.w - ob.dl[2 * ob.nHB - P]; var rb = ob.xl + qb;
if (P === ob.nHB) { if (ob.zs.length >= 2) ia({ id: "LB" + ob.sf + P, g: "LB", uni: true, asa: ob.asa, p0: V(rb, ob.zs[0], H), p1: V(rb, ob.zs[ob.zs.length - 1], H), nos: ob.zs.slice(1, ob.zs.length - 1).map(function (sb) { return V(rb, sb, H); }), linha: qb }); }
else ia({ id: "LB" + ob.sf + P, g: "LB", uni: true, asa: ob.asa, p0: V(rb, pb ? 0 : ob.zs[0], H), p1: V(rb, ob.c, H), nos: ob.zs.map(function (sb) { return V(rb, sb, H); }).concat(pb ? [V(rb, F / 2, H)] : []).concat(U ? [V(rb, T - F / 2, H)] : []), linha: qb });
}
});
var db = 0, eb = 0, fb = f().MT.T2;
function gb(ob) { var pb = []; ob.forEach(function (qb) { for (Q = 0; Q < qb.length - 1; Q++) pb.push([qb[Q], qb[Q + 1]]); }); return pb; }
function hb(ob) { return ob.length < 2 ? ob : fb.baiasContraventadas(ob).map(function (pb) { return ob[pb]; }); }
var ib = []; aa.forEach(function (ob) { ib = ib.concat(hb(gb([ob]))); });
var jb = {};
G.forEach(function (ob) {
if (ob.flushL || ob.flushR) return;
aa.forEach(function (pb) { if (pb.length < 2) return; var qb = pb[pb.length - 1] <= ob.xl + 1e-6 ? "esq" : (pb[0] >= ob.xr - 1e-6 ? "dir" : null); if (!qb) return; jb[(qb === "esq" ? pb[pb.length - 2] : pb[0]) + "|" + (qb === "esq" ? pb[pb.length - 1] : pb[1])] = 1; });
});
ib.forEach(function (ob) {
[["F", 0, 1], ["B", F, -1]].forEach(function (qb) {
var rb = [qb[1]], sb; for (sb = 1; sb <= W; sb++) rb.push(qb[1] + qb[2] * _[sb]);
rb.slice(0, rb.length - 1).forEach(function (tb, ub) { var vb = rb[ub + 1]; if (ub === 0 && (jb[ob[0] + "|" + ob[1]] || jb[ob[1] + "|" + ob[0]])) return; [[ob[0], ob[1]], [ob[1], ob[0]]].forEach(function (wb) { ia({ id: "DX" + (++db), g: "DX", agua: qb[0], asa: "A", p0: V(wb[0], tb, ha(tb, F)), p1: V(wb[1], vb, ha(vb, F)), tracao: true, mad: true }); }); });
});
for (Q = 1; Q < 2 * W; Q++) { var pb = Q * X; [[ob[0], ob[1]], [ob[1], ob[0]]].forEach(function (qb) { ia({ id: "DV" + (++eb), g: "DV", asa: "A", p0: V(qb[0], pb, H), p1: V(qb[1], pb, ha(pb, F)), tracao: true, mad: true }); }); }
});
if (U) ib.forEach(function (ob) {
[["B", T, -1], ["F", T - F, 1]].forEach(function (qb) {
var rb = [qb[1]], sb; for (sb = 1; sb <= W; sb++) rb.push(qb[1] + qb[2] * _[sb]);
rb.slice(0, rb.length - 1).forEach(function (tb, ub) { var vb = rb[ub + 1]; [[ob[0], ob[1]], [ob[1], ob[0]]].forEach(function (wb) { ia({ id: "DX" + (++db), g: "DX", agua: qb[0], asa: "A", p0: V(wb[0], tb, ha(T - tb, F)), p1: V(wb[1], vb, ha(T - vb, F)), tracao: true, mad: true }); }); });
});
for (Q = 1; Q < 2 * W; Q++) { var pb = T - Q * X; [[ob[0], ob[1]], [ob[1], ob[0]]].forEach(function (qb) { ia({ id: "DV" + (++eb), g: "DV", asa: "A", p0: V(qb[0], pb, H), p1: V(qb[1], pb, ha(Q * X, F)), tracao: true, mad: true }); }); }
});
G.forEach(function (ob) {
if (ob.flushL || ob.flushR) return;
aa.forEach(function (pb) {
if (pb.length < 2) return; var qb = pb[pb.length - 1] <= ob.xl + 1e-6 ? "esq" : (pb[0] >= ob.xr - 1e-6 ? "dir" : null); if (!qb) return;
var rb = qb === "esq" ? pb[pb.length - 1] : pb[0], sb = qb === "esq" ? pb[pb.length - 2] : pb[1], tb = [0], ub; for (ub = 1; ub < 2 * W; ub++) tb.push(ub * X); tb.push(F);
tb.slice(0, tb.length - 1).forEach(function (vb, wb) { var xb = tb[wb + 1]; [[rb, sb], [sb, rb]].forEach(function (yb) { ia({ id: "DX" + (++db), g: "DX", asa: "A", boca: true, p0: V(yb[0], vb, H), p1: V(yb[1], xb, H), tracao: true, mad: true }); }); });
});
});
G.forEach(function (ob) {
hb(gb([ob.zs])).forEach(function (pb) {
var qb = Math.abs(pb[1] - pb[0]), rb = function (zb, Ab) { return Math.atan2(Math.sqrt(Math.pow(Ab - zb, 2) + Math.pow(ha(Ab, ob.w) - ha(zb, ob.w), 2)), qb) * 180 / Math.PI; },
sb = [0], tb = [ob.w], ub; for (ub = 1; ub <= ob.nHB; ub++) { sb.push(ob.dl[ub]); tb.push(ob.w - ob.dl[ub]); }
var vb = rb(sb[ob.nHB - 1], sb[ob.nHB]) < 10;
[["W" + (ob.j ? "2" : ""), sb], ["I" + (ob.j ? "2" : ""), tb]].forEach(function (zb) {
var Ab = zb[1];
Ab.slice(0, Ab.length - 1).forEach(function (Bb, Cb) { var Db = Ab[Cb + 1]; if (vb && Cb === Ab.length - 2) return; [[pb[0], pb[1]], [pb[1], pb[0]]].forEach(function (Eb) { ia({ id: "DX" + (++db), g: "DX", agua: zb[0], asa: ob.asa, p0: V(ob.xl + Bb, Eb[0], ha(Bb, ob.w)), p1: V(ob.xl + Db, Eb[1], ha(Db, ob.w)), tracao: true, mad: true }); }); });
});
if (vb) { var wb = sb[ob.nHB - 1], xb = tb[ob.nHB - 1]; [[pb[0], pb[1]], [pb[1], pb[0]]].forEach(function (zb) { ia({ id: "DX" + (++db), g: "DX", agua: "W" + (ob.j ? "2" : ""), asa: ob.asa, p0: V(ob.xl + wb, zb[0], ha(wb, ob.w)), p1: V(ob.xl + xb, zb[1], ha(xb, ob.w)), tracao: true, mad: true }); }); }
for (Q = 1; Q < 2 * ob.nHB; Q++) { var yb = Q <= ob.nHB ? ob.dl[Q] : ob.w - ob.dl[2 * ob.nHB - Q]; [[pb[0], pb[1]], [pb[1], pb[0]]].forEach(function (zb) { ia({ id: "DV" + (++eb), g: "DV", asa: ob.asa, p0: V(ob.xl + yb, zb[0], H), p1: V(ob.xl + yb, zb[1], ha(yb, ob.w)), tracao: true, mad: true }); }); }
});
});
var kb = [];
if (!D.vedacaoRigida) {
var lb = 0;
la.forEach(function (ob) {
var pb = d.paineisDP(ob.S); if (pb.curto) kb.push(ob.id);
pb.forEach(function (qb) { [[qb[0], qb[1]], [qb[1], qb[0]]].forEach(function (rb) { lb++; var sb = ob.t === "x" ? V(rb[0], ob.p0[1], D.baseZ) : V(ob.p0[0], rb[0], D.baseZ), tb = ob.t === "x" ? V(rb[1], ob.p0[1], H) : V(ob.p0[0], rb[1], H); ia({ id: "DP" + lb, g: "DP", p0: sb, p1: tb, tracao: true, mad: true }); }); });
});
}
var mb = []; O.forEach(function (ob) { if (ob.tracao) return; mb.push(ob.p0); mb.push(ob.p1); (ob.nos || []).forEach(function (pb) { mb.push(pb); }); });
O.forEach(function (ob) {
if (!/^(FR|E|RC|CM|CB|MI|MS|T|LB)$/.test(ob.g)) return;
var pb = [ob.p1[0] - ob.p0[0], ob.p1[1] - ob.p0[1], ob.p1[2] - ob.p0[2]], qb = pb[0] * pb[0] + pb[1] * pb[1] + pb[2] * pb[2], rb = {};
(ob.nos || []).concat([ob.p0, ob.p1]).forEach(function (sb) { rb[sb.map(function (tb) { return Math.round(tb * 1e3); }).join(",")] = 1; });
mb.forEach(function (sb) {
var tb = ((sb[0] - ob.p0[0]) * pb[0] + (sb[1] - ob.p0[1]) * pb[1] + (sb[2] - ob.p0[2]) * pb[2]) / qb; if (tb < 1e-6 || tb > 1 - 1e-6) return;
var ub = [ob.p0[0] + pb[0] * tb, ob.p0[1] + pb[1] * tb, ob.p0[2] + pb[2] * tb]; if (j(ub, sb) > 2e-3) return; var vb = sb.map(function (wb) { return Math.round(wb * 1e3); }).join(","); if (rb[vb]) return; rb[vb] = 1; (ob.nos = ob.nos || []).push(sb.slice());
});
});
var nb = { tipologia: "T3TU", planta: D.planta, tesouraTipo: N ? "howe" : "pratt", xs: ba, grupos: aa, nH: W, dz: X, lp: Y, sc: J, Hp: H, a: E, b: F, incl: I, beiral: K, hA: ea, La: E - F, pir: false,
pernas: G.map(function (ob) { return { j: ob.j, asa: ob.asa, xl: ob.xl, xr: ob.xr, xc: ob.xc, w: ob.w, c: ob.c, zs: ob.zs, dl: ob.dl, nHB: ob.nHB, kB: ob.kB, hB: ob.hB, V: ob.V, zE: ob.zE, flushL: ob.flushL, flushR: ob.flushR, igual: ob.igual }; }),
dlA: _, yT: function (ob) { return ha(ob, F); }, yTs: ha, cmax: Math.max.apply(null, G.map(function (ob) { return ob.c; })), zsTotal: G.reduce(function (ob, pb) { return ob + pb.zs.length; }, 0),
reflexos: (function () { var ob = [], pb = S.contorno.length, qb; for (qb = 0; qb < pb; qb++) { var rb = S.contorno[(qb + pb - 1) % pb], sb = S.contorno[qb], tb = S.contorno[(qb + 1) % pb]; if ((sb[0] - rb[0]) * (tb[1] - sb[1]) - (sb[1] - rb[1]) * (tb[0] - sb[0]) < 0) ob.push([sb[0], sb[1]]); } if (S.furo) S.furo.forEach(function (ub) { ob.push([ub[0], ub[1]]); }); return ob; })(),
anel: U ? { c: T, wV: D.wV, b: F, furo: S.furo } : null,
assento: D.assento, dpCurto: kb, edges: la.map(function (ob) { return { id: ob.id, p0: ob.p0, p1: ob.p1, S: ob.S, t: ob.t }; }),
areaTotal: S.areaInc, areaEsperada: S.areaIncEsperada, areaPlantaL: S.areaPlanta, aguas: Oa.map(function (ob) { return { id: ob.id, plano: ob.plano, sl: ob.sl, topo: ob.topo, ridges: ob.ridges, areaProj: ob.areaProj, areaInc: ob.areaInc, asas: ob.asas, compartilhada: ob.asas.length > 1, cabeceira: ob.cabeceira }; }), avisos: S.avisos };
return { p: D, membros: O, info: nb, roof: S };
}
var B = { parametros: q, canonizar: u, canonizarAnel: t, furoDe: s, contornoDe: r, geometriaMembros: A, PADRAO: p };
if (typeof module !== "undefined" && module.exports) module.exports = B;
else a.MadT3TUMembros = B;
})(typeof window !== "undefined" ? window : this);
