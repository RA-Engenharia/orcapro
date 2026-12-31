/*RA:2c22b01fed40067d70ebe77f94fc3327:e3df3a87af2041c5949785c32da56b6e*/
(function (a) {
"use strict";
function b(G, H) { if (a[G]) return a[G]; if (typeof require === "function") { try { return require(H); } catch (I) { } } return null; }
function c(G) { return Array.isArray(G) ? G : []; }
function d(G, H) { if (G == null || G === "") return H; var I = Number(G); return isFinite(I) ? I : H; }
function e(G) { return Math.round(G * 100) / 100; }
var f = ["PP", "REV", "ALV"];
function g(G) {
return c(G && G.caixas).filter(function (H) { return H && H.tipo === "pilar" && H.ativo !== false; }).map(function (H, I) {
var J = H.basePilar != null ? d(H.basePilar, 0) : d(H.cy, 0) - d(H.altura, 0) / 2;
return { id: String(H.id), marca: H.marca || "P" + (I + 1), cx: d(H.cx, 0), cz: d(H.cz, 0), rotY: d(H.rotY, 0), apCm: e(d(H.comprimento, 0.2) * 100), bpCm: e(d(H.espessura, 0.2) * 100), base: J };
});
}
function h(G, H, I) {
var J = null;
c(G).forEach(function (K) { var L = Math.sqrt(Math.pow(K.cx - H, 2) + Math.pow(K.cz - I, 2)); if (L <= 0.5 && (!J || L < J.d || (L === J.d && K.base < J.p.base))) J = { p: K, d: L }; });
return J ? J.p : null;
}
function i(G, H, I) {
I = I || b("AcoAnalise", "./acoanalise.js");
var J = G && G.modelo, K = J && J.pecas && J.pecas.pilares && J.pecas.pilares[H];
if (!G || G.ok === false || !J || !G.cargas || !I) return { ok: false, motivo: "Rode o Calcular estrutura antes de puxar as cargas." };
if (!K) return { ok: false, motivo: "Este pilar não entrou no último cálculo." };
if (!c(J.apoios).some(function (U) { return U.no === K.ni; })) return { ok: false, motivo: "A base deste pilar não é um apoio no cálculo (ele nasce em viga ou em outro pilar)." };
var L = J.modelo("bruta"), M = G.cargas.casos;
L.casos = M.map(function (U) { return { id: U.id, nome: U.nome, cargas: U.cargas }; });
var N = {}, O = {};
M.forEach(function (U) { N[U.id] = 1; if (f.indexOf(U.id) >= 0) O[U.id] = 1; });
var P = I.analisar(L, { combinacoes: [{ id: "CAR", fatores: N }, { id: "PERM", fatores: O }], estacoes: 2 });
if (!P.ok) return { ok: false, motivo: P.motivo || "a análise falhou" };
function Q(U) {
var V = P.combinacoes && P.combinacoes[U], W = V && V.reacoes && V.reacoes[K.ni];
if (!W) return null;
var X = W[1], Y = Math.cos(K.rotY), Z = Math.sin(K.rotY);
if (!(X > 0)) return { N: X };
var _ = W[5] / X, $ = -W[3] / X, aa = -W[0], ba = -W[2];
return { N: X, eu: _ * Y - $ * Z, ew: _ * Z + $ * Y, Hu: aa * Y - ba * Z, Hw: aa * Z + ba * Y };
}
var R = Q("CAR"), S = Q("PERM");
if (!R) return { ok: false, motivo: "O cálculo não devolveu a reação deste pilar." };
if (!(R.N > 0)) return { ok: false, motivo: "A base do pilar está sob tração: sapata não resolve." };
var T = { ok: true, N: e(R.N), MA: e(R.N * R.eu), MB: e(R.N * R.ew), HA: e(R.Hu), HB: e(R.Hw), Ng: S && S.N > 0 ? e(S.N) : null, MgA: S && S.N > 0 ? e(S.N * S.eu) : null, MgB: S && S.N > 0 ? e(S.N * S.ew) : null,
avisos: ["Cargas características do cálculo do concreto (pilar " + (K.marca || H) + "). Vento e desaprumo não entram: some o que for o caso."] };
return T;
}
function j(G, H) {
if (!G || !G.dims) return null;
var I = b("BimFundacao", "./bimfundacao.js"), J = G.dims, K = 3, L = H || {};
var M = { tipoFundacao: "sapata", largura: J.A / 100, comprimento: J.B / 100, altura: J.h / 100, alturaBase: J.h0 / 100, larguraTopo: (J.ap + 2 * K) / 100, comprimentoTopo: (J.bp + 2 * K) / 100,
lastro: J.lastro / 100, taxaAco: G.quantitativos && G.quantitativos.taxaKgM3 != null ? Math.round(G.quantitativos.taxaKgM3 * 10) / 10 : null, fck: L.fck };
["x", "z", "base"].forEach(function (O) { if (L[O] != null) M[O] = L[O]; });
if (L.giroGraus != null) M.giro = L.giroGraus;
var N = L.id || "sap-" + String(G.assinatura || "").slice(0, 8) + "-" + Math.round((L.x || 0) * 100) + "-" + Math.round((L.z || 0) * 100);
return I ? I.op(N, M) : null;
}
function k(G, H) {
if (!G || !G.dims) return null;
var I = b("BimFundacao", "./bimfundacao.js"), J = G.dims, K = H || {}, L = G.quantitativos || {};
var M = { tipoFundacao: "tubulao", diametro: J.fuste / 100, comprimentoEstaca: J.L, largura: (J.D + J.x) / 100, comprimento: J.D / 100, alturaBase: J.H > 0 ? J.H / 100 : null,
taxaAco: L.acoKg > 0 && L.concretoM3 > 0 ? Math.round(L.acoKg / L.concretoM3 * 10) / 10 : null, fck: K.fck };
["x", "z", "base"].forEach(function (P) { if (K[P] != null) M[P] = K[P]; });
if (K.giroGraus != null) M.giro = K.giroGraus;
var N = K.id || "tub-" + String(G.assinatura || "").slice(0, 8) + "-" + Math.round((K.x || 0) * 100) + "-" + Math.round((K.z || 0) * 100);
var O = I ? I.op(N, M) : null;
if (O && !(J.H > 0)) O.alturaBase = null;
return O;
}
function l(G, H) {
if (!G || !G.dims || !(G.dims.L > 0)) return null;
var I = b("BimFundacao", "./bimfundacao.js"), J = G.dims, K = H || {};
var L = { tipoFundacao: "bloco", largura: J.Bx / 100, comprimento: J.Wz / 100, altura: J.h / 100, nEstacas: G.n, diametro: J.de / 100, comprimentoEstaca: J.L, espacamento: J.e / 100,
lastro: J.lastro / 100, taxaAco: G.quantitativos && G.quantitativos.taxaKgM3 != null ? Math.round(G.quantitativos.taxaKgM3 * 10) / 10 : null, fck: K.fck };
["x", "z", "base"].forEach(function (N) { if (K[N] != null) L[N] = K[N]; });
if (K.giroGraus != null) L.giro = K.giroGraus;
var M = K.id || "blo-" + String(G.assinatura || "").slice(0, 8) + "-" + Math.round((K.x || 0) * 100) + "-" + Math.round((K.z || 0) * 100);
return I ? I.op(M, L) : null;
}
function m(G, H) {
var I = c(G && G.fundacoes).filter(function (fa) { return fa.tipoFundacao === "baldrame" && c(H).indexOf(String(fa.id)) >= 0; });
if (!I.length) return { ok: false, motivo: "Selecione no 3D um ou mais baldrames da mesma linha." };
var J = I[0], K = d(J.x, 0), L = d(J.z, 0), M = d(J.x1, K) - K, N = d(J.z1, L) - L, O = Math.sqrt(M * M + N * N);
if (!(O > 0.1)) return { ok: false, motivo: "Baldrame sem comprimento." };
var P = M / O, Q = N / O, R = [], S = false;
function T(fa, ga) { return (fa - K) * P + (ga - L) * Q; }
function U(fa, ga) { return Math.abs((fa - K) * Q - (ga - L) * P); }
I.forEach(function (fa) {
var ga = [d(fa.x, 0), d(fa.z, 0)], ha = [d(fa.x1, 0), d(fa.z1, 0)];
if (U(ga[0], ga[1]) > 0.1 || U(ha[0], ha[1]) > 0.1) S = true;
var ia = T(ga[0], ga[1]), ja = T(ha[0], ha[1]); R.push([Math.min(ia, ja), Math.max(ia, ja)]);
});
if (S) return { ok: false, motivo: "Os baldrames escolhidos não estão na mesma linha." };
R.sort(function (fa, ga) { return fa[0] - ga[0]; });
for (var V = 1; V < R.length; V++) if (R[V][0] - R[V - 1][1] > 0.8) return { ok: false, motivo: "Há um buraco entre os baldrames escolhidos: escolha peças em sequência." };
var W = R[0][0], X = R.reduce(function (fa, ga) { return Math.max(fa, ga[1]); }, W);
var Y = g(G).filter(function (fa) { var ga = T(fa.cx, fa.cz); return U(fa.cx, fa.cz) <= 0.35 && ga >= W - 0.5 && ga <= X + 0.5; }).map(function (fa) { var ga = Math.min(1, Math.abs(P * Math.cos(fa.rotY) - Q * Math.sin(fa.rotY)));
return { t: T(fa.cx, fa.cz), lado: e(ga * fa.apCm + Math.sqrt(1 - ga * ga) * fa.bpCm) }; }).sort(function (fa, ga) { return fa.t - ga.t; });
var Z = []; Y.forEach(function (fa) { if (!Z.length || fa.t - Z[Z.length - 1].t > 0.3) Z.push(fa); });
var _ = [], $, aa = 30;
if (Z.length >= 2) {
$ = Z.map(function (fa) { return fa.t; });
aa = Z.reduce(function (fa, ga) { return Math.min(fa, ga.lado); }, Z[0].lado);
if ($[0] - W > 0.6 || X - $[$.length - 1] > 0.6) _.push("O baldrame passa do último pilar (balanço): o balanço NÃO entra neste cálculo.");
} else {
$ = [W]; R.forEach(function (fa) { if (fa[1] - $[$.length - 1] > 0.3) $.push(fa[1]); });
_.push("Sem dois pilares na linha: os apoios foram postos nas pontas de cada peça — confira os vãos e a largura do apoio.");
}
var ba = []; for (var ca = 1; ca < $.length; ca++) ba.push(Math.round(($[ca] - $[ca - 1]) * 100) / 100);
var da = e(d(J.largura, 0) * 100), ea = e(d(J.altura, 0) * 100);
if (I.some(function (fa) { return e(d(fa.largura, 0) * 100) !== da || e(d(fa.altura, 0) * 100) !== ea; })) _.push("As peças têm seções diferentes: usada a da primeira.");
return { ok: true, vaos: ba, bw: da, h: ea, apoioCm: aa, ids: I.map(function (fa) { return String(fa.id); }), avisos: _ };
}
function n(G, H) {
var I = c(G && G.fundacoes).filter(function (R) { return String(R.id) === String(H) && R.tipoFundacao === "radier"; })[0];
if (!I) return { ok: false, motivo: "Selecione no 3D um radier." };
var J = c(I.contorno);
if (J.length !== 4) return { ok: false, motivo: "O cálculo do radier é só para contorno retangular (4 cantos)." };
var K = J[1].x - J[0].x, L = J[1].z - J[0].z, M = J[3].x - J[0].x, N = J[3].z - J[0].z, O = Math.sqrt(K * K + L * L), P = Math.sqrt(M * M + N * N);
if (!(O > 0 && P > 0) || Math.abs(K * M + L * N) > 0.02 * O * P || Math.abs(J[2].x - J[1].x - M) > 0.05 || Math.abs(J[2].z - J[1].z - N) > 0.05) return { ok: false, motivo: "O cálculo do radier é só para contorno retangular." };
K /= O; L /= O; M /= P; N /= P;
var Q = [];
g(G).forEach(function (R) {
var S = (R.cx - J[0].x) * K + (R.cz - J[0].z) * L, T = (R.cx - J[0].x) * M + (R.cz - J[0].z) * N;
if (S < -0.1 || S > O + 0.1 || T < -0.1 || T > P + 0.1) return;
if (Q.some(function (W) { return Math.abs(W.x - S) < 0.2 && Math.abs(W.y - T) < 0.2; })) return;
var U = Math.min(1, Math.abs(K * Math.cos(R.rotY) - L * Math.sin(R.rotY))), V = Math.sqrt(1 - U * U);
Q.push({ id: R.id, marca: R.marca, x: e(Math.max(0, Math.min(O, S))), y: e(Math.max(0, Math.min(P, T))), ap: e(U * R.apCm + V * R.bpCm), bp: e(V * R.apCm + U * R.bpCm), base: R.base });
});
if (!Q.length) return { ok: false, motivo: "Nenhum pilar do modelo está sobre este radier." };
return { ok: true, id: String(I.id), A: e(O), B: e(P), h: e(d(I.altura, 0) * 100), pilares: Q };
}
function o(G, H, I) {
var J = c(G && G.fundacoes).filter(function (L) { return L.tipoFundacao === "sapata" || L.tipoFundacao === "bloco"; });
var K = J.filter(function (L) { return String(L.id) === I; })[0];
if (K) return K;
return J.filter(function (L) { return Math.sqrt(Math.pow(d(L.x, 0) - H.cx, 2) + Math.pow(d(L.z, 0) - H.cz, 2)) <= 0.5; })[0] || null;
}
function p(G, H) {
var I = g(G), J = [];
c(H).forEach(function (U) {
var V = I.filter(function (X) { return X.id === String(U); })[0];
if (!V) { var W = c(G && G.fundacoes).filter(function (X) { return String(X.id) === String(U); })[0]; if (W) V = h(I, d(W.x, 0), d(W.z, 0)); }
if (V && !J.some(function (X) { return Math.abs(X.cx - V.cx) < 0.05 && Math.abs(X.cz - V.cz) < 0.05; })) J.push(V);
});
if (J.length !== 2) return { ok: false, motivo: "Selecione no 3D dois pilares (ou as fundações sob eles)." };
var K = J[0], L = J[1], M = L.cx - K.cx, N = L.cz - K.cz, O = Math.sqrt(M * M + N * N);
if (!(O > 0.3)) return { ok: false, motivo: "Os dois pilares estão no mesmo lugar." };
var P = [M / O, N / O];
function Q(U) { var V = Math.min(1, Math.abs(P[0] * Math.cos(U.rotY) - P[1] * Math.sin(U.rotY))), W = Math.sqrt(1 - V * V); return { id: U.id, marca: U.marca, cx: U.cx, cz: U.cz, rotY: U.rotY, base: U.base, aoLongo: e(V * U.apCm + W * U.bpCm), transversal: e(W * U.apCm + V * U.bpCm) }; }
var R = Q(K), S = Q(L);
var T = [];
if (Math.abs(R.base - S.base) > 0.05) T.push("Os dois pilares nascem em cotas diferentes: a fundação vai na cota do P1.");
return { ok: true, p1: R, p2: S, d: P, z: e(O * 100), avisos: T };
}
function q(G, H, I) {
var J = { ok: true, avisos: [] }, K = H.d;
[["1", H.p1], ["2", H.p2]].forEach(function (L) {
if (!J.ok) return;
var M = i(G, L[1].id, I);
if (!M.ok) { J = { ok: false, motivo: "Pilar " + L[1].marca + ": " + M.motivo }; return; }
var N = Math.cos(L[1].rotY), O = Math.sin(L[1].rotY);
function P(S, T) { var U = S * N + T * O, V = -S * O + T * N; return [e(U * K[0] + V * K[1]), e(-U * K[1] + V * K[0])]; }
var Q = P(M.MA, M.MB), R = P(M.HA, M.HB);
J["N" + L[0]] = M.N; J["M" + L[0]] = Q[0]; J["Mt" + L[0]] = Q[1]; J["H" + L[0]] = R[0]; J["Ht" + L[0]] = R[1];
if (J.avisos.indexOf(M.avisos[0]) < 0 && L[0] === "1") J.avisos.push("Cargas características do cálculo do concreto. Vento e desaprumo não entram: some o que for o caso.");
});
return J;
}
function r(G, H) {
var I = c(G && G.caixas).filter(function (J) { return J && J.tipo === "parede" && String(J.id) === String(H) && J.ativo !== false; })[0];
if (!I || I.arco || !(d(I.comprimento, 0) > 0.2)) return null;
return { id: String(I.id), x: d(I.cx, 0), z: d(I.cz, 0), rotY: d(I.rotY, 0), L: e(d(I.comprimento, 0)), t: e(d(I.espessura, 0.14) * 100), base: d(I.cy, 0) - d(I.altura, 0) / 2 };
}
function s(G, H) {
var I = c(G && G.base).filter(function (L) { return String(L.parede) === String(H); });
if (!I.length) return { ok: false, motivo: "Esta parede não está no último cálculo da alvenaria estrutural." };
function J(L) { return d(L.total, 0) + (L.L > 0 ? 6 * Math.abs(d(L.M, 0)) / (L.L * L.L) : 0); }
var K = I.reduce(function (L, M) { return J(M) > J(L) ? M : L; });
return { ok: true, N: e(K.total), Mp: e(Math.abs(d(K.M, 0))), L: e(K.L), trechos: I.length };
}
function t(G, H) { var I = b("BimFundacao", "./bimfundacao.js"); return I ? I.op(G, H) : null; }
function u(G) { return e(Math.atan2(G[1], G[0]) * 180 / Math.PI); }
function v(G) { return Math.round(G * 1000) / 1000; }
function w(G, H) { return c(G && G.fundacoes).filter(function (I) { return H.indexOf(String(I.id)) >= 0; }).map(function (I) { return { op: "apagar", id: I.id }; }); }
function x(G, H) {
var I = [H.p1, H.p2].filter(function (J) { var K = o(G, J, ""); return K && K.tipoFundacao === "bloco"; })[0];
return I ? "Há um bloco sobre estacas sob o pilar " + I.marca + ": apague o bloco antes de levar a sapata." : "";
}
function y(G) { return G.some(function (H) { return !H; }) ? { ok: false, motivo: "A peça calculada passa dos limites do modelo." } : { ok: true, ops: G }; }
function z(G) { var H = G.quantitativos; return H && H.acoKg > 0 && H.concretoM3 > 0 ? Math.round(H.acoKg / H.concretoM3 * 10) / 10 : null; }
function A(G, H, I) {
var J = G.dims, K = H.L;
return y([t("sap-c-" + H.id, { tipoFundacao: "sapata", x: H.x, z: H.z, giro: e(-H.rotY * 180 / Math.PI), base: H.base,
largura: K, comprimento: v(J.A / 100), altura: v(J.h / 100), alturaBase: v(J.h0 / 100), larguraTopo: K, comprimentoTopo: v(Math.min(J.A, J.ap + 6) / 100), lastro: 0.05,
taxaAco: G.quantitativos.acoKgm > 0 && G.quantitativos.concretoM3m > 0 ? Math.round(G.quantitativos.acoKgm / G.quantitativos.concretoM3m * 10) / 10 : null, fck: I })]);
}
function B(G, H, I, J) {
var K = x(G, I); if (K) return { ok: false, motivo: K };
var L = H.dims, M = I.d, N = H.sapata2 && H.sapata2.ok ? H.sapata2 : null, O = I.p1, P = I.p2;
if (!N) return { ok: false, motivo: "A sapata do pilar P2 não fechou: resolva antes de levar ao modelo." };
function Q(fa) { return { x: E(O.cx + M[0] * fa / 100), z: E(O.cz + M[1] * fa / 100) }; }
var R = o(G, O, "sap-p-" + O.id), S = o(G, P, "sap-p-" + P.id);
var T = R && String(R.id).indexOf("sap-a-") !== 0 ? R.id : "sap-p-" + O.id, U = S && String(S.id).indexOf("sap-a-") !== 0 ? S.id : "sap-p-" + P.id;
var V = L.B1 / 2 - L.bp1 / 2 - L.f, W = Q(V), X = u(M), Y = z(H);
var Z = w(G, ["sap-a-" + O.id + "-" + P.id, "sap-a-" + P.id + "-" + O.id]);
Z.push(t(T, { tipoFundacao: "sapata", x: W.x, z: W.z, giro: X, base: O.base, largura: v(L.B1 / 100), comprimento: v(L.A1 / 100), altura: v(L.h / 100), alturaBase: v(L.h0 / 100),
larguraTopo: v(L.B1 / 100), comprimentoTopo: v(Math.min(L.A1, L.bw + 6) / 100), lastro: 0.05, taxaAco: Y, fck: J }));
var _ = N.dims, $ = Q(L.z);
Z.push(t(U, { tipoFundacao: "sapata", x: $.x, z: $.z, giro: X, base: O.base, largura: v(_.A / 100), comprimento: v(_.B / 100), altura: v(_.h / 100), alturaBase: v(_.h0 / 100),
larguraTopo: v((_.ap + 6) / 100), comprimentoTopo: v((_.bp + 6) / 100), lastro: 0.05, taxaAco: Y, fck: J }));
var aa = V + L.B1 / 2, ba = L.z - _.A / 2, ca = "veq-" + O.id + "-" + P.id;
if (ba - aa >= 10) { var da = Q(aa), ea = Q(ba); Z.push(t(ca, { tipoFundacao: "baldrame", x: da.x, z: da.z, x1: ea.x, z1: ea.z, base: O.base, largura: v(L.bw / 100), altura: v(L.h / 100), lastro: 0.05, taxaAco: Y, fck: J })); }
else Z = Z.concat(w(G, [ca]));
return y(Z);
}
function C(G, H, I, J) {
var K = x(G, I); if (K) return { ok: false, motivo: K };
var L = H.dims, M = I.d, N = I.p1, O = I.p2, P = L.A / 2 - L.x1, Q = "sap-a-" + N.id + "-" + O.id, R = "vr-" + N.id + "-" + O.id;
var S = ["veq-" + N.id + "-" + O.id, "veq-" + O.id + "-" + N.id, "sap-a-" + O.id + "-" + N.id, "vr-" + O.id + "-" + N.id];
[N, O].forEach(function (da) { var ea = o(G, da, "sap-p-" + da.id); if (ea && String(ea.id) !== Q) S.push(String(ea.id)); });
var T = E(N.cx + M[0] * P / 100), U = E(N.cz + M[1] * P / 100), V = H.comVR ? Math.max(0, L.hv - L.h) / 100 : 0;
if (!(V > 0)) S.push(R);
var W = w(G, S);
var X = H.forma === "trapezoidal", Y = X ? L.B1 : L.B, Z = X ? L.B2 : L.B;
function _(da, ea) { return { x: E(T + M[0] * da / 100 - M[1] * ea / 100), z: E(U + M[1] * da / 100 + M[0] * ea / 100) }; }
var $ = t(Q, { tipoFundacao: "sapata", x: T, z: U, giro: u(M), base: N.base, deslocTopo: -v(V), largura: v(L.A / 100), comprimento: v(L.B / 100),
altura: v(L.h / 100), alturaBase: v(L.h / 100), larguraTopo: v(L.A / 100), comprimentoTopo: v(L.B / 100), lastro: 0.05, taxaAco: z(H), fck: J,
contorno: X ? [_(-L.A / 2, -Y / 2), _(L.A / 2, -Z / 2), _(L.A / 2, Z / 2), _(-L.A / 2, Y / 2)] : null });
if ($ && !X) $.contorno = null;
W.push($);
if (V > 0) { var aa = _(-L.A / 2, 0), ba = _(L.A / 2, 0); W.push(t(R, { tipoFundacao: "baldrame", x: aa.x, z: aa.z, x1: ba.x, z1: ba.z, base: N.base, largura: v(L.bw / 100), altura: v(V), lastro: 0, terreno: -v(V), taxaAco: z(H), fck: J })); }
var ca = b("FundCorrida", "./fundcorrida.js");
if (H.status !== "vermelho") W.forEach(function (da) { if (da && da.op === "fundacao" && da.id === Q && ca) da.conferencia = ca.CONFERENCIA; });
return y(W);
}
function D(G) {
var H = b("FundCorrida", "./fundcorrida.js"), I = g(G), J = [];
c(G && G.fundacoes).forEach(function (K) {
var L = String(K.id); if (L.indexOf("sap-a-") !== 0 || d(K.conferencia, 0) >= H.CONFERENCIA || c(K.contorno).length) return;
var M = d(K.largura, 0) * 100, N = d(K.comprimento, 0) * 100, O = d(K.altura, 0) * 100, P = null;
I.forEach(function (S) { I.forEach(function (T) { if (S !== T && L === "sap-a-" + S.id + "-" + T.id) P = [S, T]; }); });
if (!P || !(M > 0 && N > 0 && O > 0)) return;
var Q = p(G, [P[0].id, P[1].id]); if (!Q.ok) return;
if (Q.p1.id !== P[0].id) Q = { p1: Q.p2, p2: Q.p1, d: [-Q.d[0], -Q.d[1]] };
function R(S) { return M / 2 + ((S.cx - d(K.x, 0)) * Q.d[0] + (S.cz - d(K.z, 0)) * Q.d[1]) * 100; }
if (H.associadaARever({ A: M, B: N, h: O, x1: R(Q.p1), x2: R(Q.p2), ap1: Q.p1.aoLongo, bp1: Q.p1.transversal, ap2: Q.p2.aoLongo, bp2: Q.p2.transversal }))
J.push({ id: L, p1: Q.p1.marca, p2: Q.p2.marca, A: Math.round(M), B: Math.round(N), h: Math.round(O) });
});
return J;
}
function E(G) { return Math.round(G * 10000) / 10000; }
var F = { radierDoModelo: n, vaosDoModelo: m, pilaresDoModelo: g, pilarSob: h, cargasDoCalculo: i, opSapata: j, opTubulao: k, opBloco: l,
doisPilaresDoModelo: p, cargasDoisPilares: q, paredeDoModelo: r, cargaDaParede: s, opsCorrida: A, opsDivisa: B, opsAssociada: C, associadasARever: D };
a.FundPonte = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
