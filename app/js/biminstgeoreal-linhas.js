/*RA:9b3a4de28af5dfde202bf63234ae66f9:118da1ef010ba7d5fc0a7f9cb1d3deb6*/
(function (a) {
"use strict";
function b(E, F) {
if (a[E]) return a[E];
if (typeof require === "function") { try { return require(F); } catch (G) { } }
return null;
}
var c = null, d = 0.001, e = Math.SQRT1_2, f = [], g = "";
function h() { if (!c) c = b("HidGeoRealQuente", "./biminstgeoreal-quente.js").ferramentas; return c; }
function i(E, F) { return E[0] * F[0] + E[1] * F[1] + E[2] * F[2]; }
function j(E, F, G) { var H = E.cotasTubo(F, G); return { mat: F, dn: G, de: H.de, e: H.e || Math.max(1.5, H.de * 0.03) }; }
function k(E) { return E.map(function (F) { return F.length > 2 ? [F[0] * d, F[1] * d, F[2], F[3]] : [F[0] * d, F[1] * d]; }); }
function l(E, F, G, H, I) { var J = new E.Malha(); E.varrer(J, E.reta(F, G), k(H), I, true); return { papel: "corpo", malha: J }; }
function m(E, F, G, H) {
var I = H.de / 2, J = I + 0.9;
var K = E._boca && H.mat !== "pvc_soldavel" && H.dn >= 50 ? E._boca.daLuva({ material: H.mat, dn: H.dn }) : null, L = K ? K.pts.reduce(function (Q, R) { return Math.max(Q, R[1]); }, 0) : 0;
if (!K || !(L > K.rLabio + 1 && K.pts[0][1] * F / L > J + 0.8)) return null;
var M = F / L, N = K.pts.map(function (Q, R) { return [R ? Q[0] : 0, Q[1] * M]; }), O = K.rB * M, P = Math.min(O - I + 1, G - N[N.length - 1][0] - 2);
if (!(P > 0.8)) return null;
N.push([G - P, O], [G, I]); return N;
}
function n(E, F, G, H) { var I = m(E, F, G, H); return I ? I.reduce(function (J, K) { return Math.max(J, K[1] - K[0]); }, 0) : F; }
function o(E, F, G, H, I, J, K) {
var L = h(), M = J.de, N = J.e, O = M / 2 + 0.9, P = M / 2, Q = { F: F, d: G, de: M }, R = m(E, H, I, J);
f.push(Q);
if (R) {
var S = E._boca.comMiolo(R, I, P - N, { prof: I, rTubo: P, parede: N }, null, g);
if (S.aloj[0]) Q.aloj = S.aloj[0]; Q.rLabio = R[0][1];
if (S.loop[0][1] === P - N && S.loop.length === R.length + 2) S.loop = [[0, O]].concat(R, [[I, P - N], [I - 1, O]]);
return l(E, F, G, S.loop, K);
}
var T = Math.max(O + 1.2, Math.min(H - 0.6, P + N + 1.4));
var U = Math.min(I * 0.42, Math.max(5, M * 0.16));
var V = Math.min(I - U - 1.5, Math.max(1.5, T - P + 1));
return L.parte(E, "corpo", F, G, [[0, H - 0.9], [0.9, H], [U, H], [U + 1.2, T], [I - V, T], [I, P]],
[[0, O + 0.5], [0.6, O], [I - 1, O], [I, P - N]], K);
}
function p(E, F, G, H, I, J) { return h().tubo(E, "anel", F, G, 1.2, 5, H, I, J, 0.6); }
function q(E, F, G, H, I, J, K, L, M, N) {
var O = Math.acos(Math.max(-1, Math.min(1, -i(F, G))));
var P = E.cotovelo([0, 0, 0], F, G, H * d, I * d, Math.max(2, J) * d, O / 18);
var Q = P.L / d, R = K - L, S = new E.Malha();
var T = N ? [[0, K - 1.2], [1.2, K], [Q, K]] : [[0, K], [Q, K]];
var U = T.concat([[Q, R], [0, R]]);
E.varrer(S, P, U.map(function (V) { return [V[0] * d, V[1] * d]; }), M, true);
return { papel: "corpo", malha: S };
}
function r(E, F, G) { return Math.max(4, Math.min(E, F)) / Math.tan(G / 2); }
var s = {};
s.curva_bp = function (E, F, G, H, I) {
var J = H.S, K = H.B, L = H.T, M = F.odBolsa / 2, N = F.B - L.de / 2, O = F.A - M;
var P = r(O - F.ponta, N - F.prof, Math.PI / 2);
var Q = [q(E, J, K, O, N - F.prof, P, L.de / 2, L.e, I, true)];
Q.push(o(E, h().mul(K, N * d), h().mul(K, -1), M, F.prof, L, I));
return { partes: Q, z: N, faces: { S: O, B: N }, L: F.A };
};
s.curva_bb = function (E, F, G, H, I) {
var J = H.S, K = H.B, L = H.T, M = F.odBolsa / 2, N = F.A - M, O = r(N - F.prof, N - F.prof, Math.PI / 2);
var P = [q(E, J, K, N - F.prof, N - F.prof, O, L.de / 2, L.e, I)];
[J, K].forEach(function (Q) { P.push(o(E, h().mul(Q, N * d), h().mul(Q, -1), M, F.prof, L, I)); });
return { partes: P, z: N, faces: { S: N, B: N }, L: F.A };
};
s.curva45_bp = function (E, F, G, H, I) {
var J = H.S, K = H.B, L = H.T, M = L.de / 2, N = F.odBolsa / 2;
var O = Math.min(F.A, F.E), P = Math.max(F.A, F.E);
var Q = (O - N - M * e) / e, R = P - Q * e - M * e;
var S = Math.max(4, Math.min(Q - F.ponta, R - F.prof)) / Math.tan(Math.PI / 8);
var T = [q(E, J, K, Q, R - F.prof, S, M, L.e, I, true)];
T.push(o(E, h().mul(K, R * d), h().mul(K, -1), N, F.prof, L, I));
return { partes: T, z: R, faces: { S: Q, B: R }, L: P, nota: "No desenho da ficha as cotas A e E só fecham trocadas" };
};
s.az_anel = function (E, F, G, H, I) {
var J = H.S, K = H.B, L = F.bocaId / 2, M = F.de / 2, N = Math.max(1.8, H.T.e), O = F.C - M, P = r(O - F.prof, O - F.prof, Math.PI / 2);
var Q = F.ponta + Math.max(4, O - F.prof), R = F.A - Q;
if (!(R > L + 1)) return null;
var S = [q(E, J, K, Q, O - F.prof, P, M, N, I, true)], T = h(), U = T.mul(K, O * d), V = T.mul(K, -1);
S.push(T.parte(E, "corpo", U, V, [[0, R - 0.9], [0.9, R], [F.prof * 0.42, R], [F.prof * 0.42 + 1.2, R - 1.6], [F.prof - 2, R - 1.6], [F.prof, M]],
[[0, L], [F.prof - 1, L], [F.prof, M - N]], I));
S.push(p(E, U, V, L, L - 3.2, I));
S.forEach(function (W) { if (W.papel === "corpo") W.papel = "azulDescarga"; });
return { partes: S, z: O, faces: { S: Q, B: O }, L: F.A };
};
s.visita = function (E, F, G, H, I) {
var J = H.S, K = H.B, L = H.T, M = F.odBolsa / 2, N = F.E - L.de / 2, O = h();
var P = Math.max(6, N - F.prof), Q = F.ponta + P, R = j(E, H.mat, G.dn2), S = (F.odRam || R.de * 1.3) / 2, T = F.profRam;
var U = F.A - Q, V = null;
if (!(U > M + 2)) { U = M + T; V = "A cota A impressa na ficha não fecha com o desenho; a altura da boca de visita é de proporção"; }
var W = [q(E, J, K, Q, N - F.prof, r(P, N - F.prof, Math.PI / 2), L.de / 2, L.e, I, true)];
W.push(o(E, O.mul(K, N * d), O.mul(K, -1), M, F.prof, L, I));
var X = O.mul(J, -1);
W.push(O.parte(E, "corpo", [0, 0, 0], X, [[0, L.de / 2 - 0.3], [L.de * 0.4, L.de * 0.44], [L.de * 0.62, R.de / 2]], [[0, L.de / 2 - L.e - 0.3], [L.de * 0.4, L.de * 0.44 - L.e], [L.de * 0.62, R.de / 2 - R.e]], I));
W.push(O.tubo(E, "corpo", [0, 0, 0], X, 0, U - T + 0.5, R.de / 2, R.de / 2 - R.e, I, 0.3));
W.push(o(E, O.mul(X, U * d), J, S, T, R, I));
return { partes: W, z: N, faces: { S: Q, B: N, V: U }, L: Q + U, nota: V };
};
s.adapt_labial = function (E, F, G, H, I) {
var J = H.S, K = h(), L = F.L, M = F.de / 2, N = F.bocaId / 2, O = Math.max(N + 4, F.odBolsa / 2 + 1.5), P = K.mul(J, -L / 2 * d), Q = Math.max(1.5, H.T.e);
var R = [K.parte(E, "corpo", P, J, [[0, O - 0.9], [0.9, O], [F.prof * 0.4, O], [F.prof * 0.4 + 1.2, O - 1.8], [F.prof - 1.5, O - 1.8], [F.prof + 2, M], [L - 1.2, M], [L, M - 1.2]],
[[0, N], [F.prof, N], [F.prof + 2, M - Q], [L, M - Q]], I)];
R.push(p(E, P, J, N, N - 3.5, I));
return { partes: R, faces: { S: L / 2, B: L / 2 }, L: L };
};
s.bucha_eg = function (E, F, G, H, I) {
var J = H.S, K = h(), L = F.L, M = F.de / 2, N = j(E, H.mat, G.dn2), O = N.de / 2 + 0.6, P = O + Math.max(1.6, N.e), Q = K.mul(J, -L / 2 * d), R = F.prof, S = L - F.ponta;
var T = Math.max(1.5, H.T.e);
var U = [K.parte(E, "corpo", Q, J, [[0, P + 2.2], [2.8, P + 2.2], [3.4, P], [Math.max(R, S - (M - P) * 0.9), P], [S, M], [L - 1.2, M], [L, M - 1.2]],
[[0, O], [R, O], [R + 0.3, O - 1.6], [Math.max(R + 0.6, S - (M - P) * 0.9), O - 1.6], [S + 1, M - T], [L, M - T]], I)];
return { partes: U, faces: { S: L / 2, B: L / 2 }, L: L };
};
s.bucha_longa = function (E, F, G, H, I) {
var J = H.S, K = h(), L = F.L, M = F.espiga / 2, N = F.colar / 2, O = F.boca / 2, P = K.mul(J, -L / 2 * d);
var Q = H.pbP, R = H.pbS, S = Math.min(6, Q * 0.3), T = Q + 1, U = Math.max(T + 3, L - R - 1);
var V = [K.parte(E, "corpo", P, J, [[0, N - 0.7], [0.7, N], [S, N], [S + 1, N - 1.4], [T, N - 1.4], [U, M], [L - 0.9, M], [L, M - 0.9]],
[[0, O + 0.4], [0.4, O], [Q, O], [Q + 0.3, O - 1.5], [T, O - 1.5], [U + 1, M - 2.6], [L, M - 2.6]], I)];
return { partes: V, faces: { S: L / 2, B: L / 2 }, L: L };
};
function t(E, F, G, H, I, J) {
var K = h(), L = F.T.de / 2, M = L - F.T.e, N = H - I + 0.5, O = N + G;
return K.parte(E, "corpo", K.mul(F.S, -N * d), F.S, [[0, L - 0.3], [0.3, L], [O - 1.2, L], [O, L - 1.2]], [[0, M], [O, M]], J);
}
s.juncao_dupla = function (E, F, G, H, I) {
var J = h(), K = H.S, L = H.T, M = F.odBolsa / 2, N = n(E, M, F.prof, L), O = (F.B / 2 - N * e) / e;
var P = Math.min(F.A - O * e - N * e, F.A * 0.29), Q = F.A - P, R = J.mul(K, -1);
var S = [t(E, H, P, Q, F.prof, I)];
S.push(o(E, J.mul(R, Q * d), K, M, F.prof, L, I));
H.R.forEach(function (T) {
S.push(v(E, H, T, L, O - F.prof + 0.5, P - 1.5, Q - F.prof, I));
S.push(o(E, J.mul(T, O * d), J.mul(T, -1), M, F.prof, L, I));
});
return { partes: S, faces: { S: P, B: Q, R: O }, zr: Q, zb: O, L: F.A, nota: "A ficha não cota a altura do cruzamento dos ramais (lida do desenho)" };
};
s.juncao_inv = function (E, F, G, H, I) {
var J = h(), K = H.S, L = H.T, M = F.odBolsa / 2, N = F.A * 0.3, O = F.A - N, P = J.mul(K, -1);
var Q = j(E, H.mat, G.dn2 || G.dn), R = (F.odRam || F.odBolsa) / 2, S = F.profRam || F.prof, T = F.A * 0.6, U = H.R[0];
var V = [t(E, H, O, N, F.prof, I)];
V.push(o(E, J.mul(P, N * d), K, M, F.prof, L, I));
V.push(v(E, H, U, Q, T - S + 0.5, O - 1.5, N - F.prof, I));
V.push(o(E, J.mul(U, T * d), J.mul(U, -1), R, S, Q, I));
return { partes: V, faces: { S: O, B: N, R: T }, zr: N, zb: T, L: F.A, nota: "A ficha não cota a posição do ramal da junção invertida (lida do desenho)" };
};
s.plug = function (E, F, G, H, I) {
var J = h(), K = H.S, L = J.mul(K, -1), M = H.T, N = M.de / 2 - 0.15, O = F.odAba, P = F.corpo, Q = F.A, R = M.e;
var S = Math.max(1.6, O * 0.026), T = G.dn < 60, U = O * (T ? 0.275 : 0.21), V = U * 0.94, W = O * (T ? 0.355 : 0.305), X = O * 0.033, Y = Math.min(O * 0.05, (Q - P - S) * 0.35), Z = Math.min(O * 0.02, (Q - P - S) * 0.15);
var _ = Q - X - Y, $ = function (fa, ga, ha, ia, ja, ka) { var la = [], ma, na; for (ma = 0; ma <= ka; ma++) { na = (ia + (ja - ia) * ma / ka) * Math.PI / 180; la.push([fa + ha * Math.sin(na), ga + ha * Math.cos(na)]); } return la; };
var aa = [[0, N - R * 0.55], [1.6, N], [P, N], [P, O / 2 - 0.5], [P + 0.5, O / 2], [P + S - 0.7, O / 2], [P + S, O / 2 - 0.7], [P + S * 1.06, O / 2 - (O / 2 - U) * 0.35], [P + S * 1.15, O / 2 - (O / 2 - U) * 0.65]]
.concat($(P + S * 1.25 + Z, U + Z, Z, 270, 180, 3))
.concat($(_ - Z * 0.7, V + Z * 0.7, Z * 0.7, 180, 90, 2)).concat($(_ + Y / 2, W - Y / 2, Y / 2, -90, 90, 5));
for (var ba = 1; ba <= 4; ba++) { var ca = 1 - ba / 4; aa.push([Q - X * ca * ca, Math.max(0.05, (W - Y / 2) * ca)]); }
var da = [[0, N - R * 0.8], [1, N - R], [P - 0.3, N - R], [P + 0.2, U - R], [Q - X - Y * 0.35, V - R], [Q - R, 0.05]];
var ea = [J.parte(E, "corpo", J.mul(K, P * d), L, aa, da, I)];
return { partes: ea, faces: { S: P, B: Q - P }, L: Q };
};
function u(E, F, G, H, I, J, K) {
var L = h(), M = F.S, N = F.T, O = L.mul(M, -1);
return [t(E, F, G, H, J, K), o(E, L.mul(O, H * d), M, I, J, N, K)];
}
function v(E, F, G, H, I, J, K, L) {
var M = F.T.de / 2, N = H.de / 2, O = Math.abs(i(F.S, G)), P = Math.sqrt(Math.max(0.04, 1 - O * O)), Q = N > M * 0.985; if (Q) N = M - 0.15;
var R = Q ? 0.9 * Math.sqrt(M * M - N * N) : Math.max(1, Math.min(M * 0.5, (M - 1 - N * O) / P));
var S = [[R, N]], T = H.de / 2 - H.e, U = g === "icone" ? Math.floor((I - R) / (0.22 * M)) : 0, V;
if (U > 1) S.push([R + 0.6, N, 0, 1]); for (V = 1; V < U; V++) S.push([R + (I - R) * V / U, N, 0, 1]);
var W = l(E, [0, 0, 0], G, S.concat([[I, N], [I, T], [R, T]]), L);
if (E.filete && g !== "longe") E.filete(W.malha, [0, 0, 0], F.S, G, M, N, I - 0.5, J, K, L, 0, null, Q ? R : 0);
return W;
}
function w(E, F, G, H, I, J, K, L, M, N) {
var O = h();
return [v(E, F, G, H, I - K + 0.5, M - 1.5, N, L), o(E, O.mul(G, I * d), O.mul(G, -1), J, K, H, L)];
}
s.te = function (E, F, G, H, I) {
var J = j(E, H.mat, G.dn2 || G.dn), K = F.ponta + J.de / 2, L = F.A - K, M = F.B - H.T.de / 2, N = F.odBolsa / 2;
var O = (F.odRam || F.odBolsa) / 2, P = F.profRam || F.prof;
return { partes: u(E, H, K, L, N, F.prof, I).concat(w(E, H, H.R[0], J, M, O, P, I, K, L - F.prof)), faces: { S: K, B: L, R: M }, zr: M, zb: M, L: F.A };
};
s.juncao = function (E, F, G, H, I) {
var J = j(E, H.mat, G.dn2 || G.dn), K = H.T.de / 2, L = F.ponta - K + J.de / 2 / e, M = F.A - L, N = (F.odRam || F.odBolsa) / 2, O = F.profRam || F.prof, P = (F.B - K) / e - n(E, N, O, J);
return { partes: u(E, H, L, M, F.odBolsa / 2, F.prof, I).concat(w(E, H, H.R[0], J, P, N, O, I, L, M - F.prof)), faces: { S: L, B: M, R: P }, zr: M, zb: P, L: F.A };
};
s.te_inspecao = function (E, F, G, H, I) {
var J = h(), K = F.A * 0.51, L = F.A - K, M = J.perp(H.S), N = F.B - H.T.de / 2, O = F.odTampa / 2;
var P = u(E, H, K, L, F.odBolsa / 2, F.prof, I);
P.push(J.tubo(E, "corpo", [0, 0, 0], M, 0, N - 8, O * 0.82, 0, I, 0.6));
P.push(J.tubo(E, "corpo", [0, 0, 0], M, N - 8.5, N, O, 0, I, 1.2));
return { partes: P, faces: { S: K, B: L, V: N }, L: F.A, nota: "A ficha não cota a altura da tampa de inspeção (lida do desenho)" };
};
s.cap = function (E, F, G, H, I) {
var J = h(), K = H.S, L = F.L, M = F.prof, N = F.de / 2, O = N + 0.9, P = F.odBolsa / 2, Q = Math.max(O + 1.2, Math.min(P - 0.6, N + H.T.e + 1.4)), R = Math.min(M * 0.42, Math.max(5, F.de * 0.16));
var S = [J.parte(E, "corpo", J.mul(K, M * d), J.mul(K, -1), [[0, P - 0.9], [0.9, P], [R, P], [R + 1.2, Q], [L - 1.5, Q], [L, Q - 1.5]],
[[0, O + 0.5], [0.6, O], [M - 0.5, O], [M, 0.05], [L, 0.05]], I)];
f.push({ F: J.mul(K, M * d), d: J.mul(K, -1), de: F.de });
return { partes: S, faces: { S: M, B: L - M }, L: L };
};
var x = { curva_bb: 1 };
function y(E, F, G) {
var H = (((E.dados ? E.dados() : {}).ft || {})[F.material]) || {}, I = h(), J = I.n(F.dn), K = J, L, M;
G.forEach(function (O) { var P = I.n(O.dn); if (P > 0 && P < K) K = P; });
var N = I.n(F.dn2) || (K < J ? K : 0);
for (L in H) {
M = H[L];
if (M.tipo !== String(F.tipo).replace(/^(te|juncao)_reducao$/, "$1") || M.dn !== J) continue;
if (N && M.dn2 && M.dn2 !== N) continue;
if (N && !M.dn2 && N !== J) continue;
if (!N && M.dn2 && (M.forma === "bucha_eg" || M.forma === "bucha_longa" || M.forma === "juncao_inv" || M.forma === "te" || M.forma === "juncao")) continue;
return { cod: L, e: M };
}
return null;
}
function z(E, F, G) {
var H = 0;
E.forEach(function (I) { var J = I.malha.pos, K, L, M, N, O;
for (K = 0; K + 2 < J.length; K += 3) { M = J[K] / d; N = J[K + 1] / d; O = J[K + 2] / d; L = M * F[0] + N * F[1] + O * F[2];
if (L > H && M * M + N * N + O * O - L * L < G * G) H = L; } });
return H;
}
function A(E, F, G, H, I, J) {
var K = h(), L = [];
H.forEach(function (M) {
var N = j(E, F.material, M.dn || G.dn), O = K.nrmz(K.pv(M.dir)), P = z(I, O, N.de * 0.9);
var Q = M.recuo / d, R = (M.bolsaAtras || 0) / d;
if (Q - R <= P + 0.5) return;
var S = K.tubo(E, "corpo", [0, 0, 0], O, Math.max(0, P - 8), Q + 0.3, N.de / 2 - 0.15, N.de / 2 - N.e, J, 0.3); S.enche = true; L.push(S);
});
return L;
}
function B(E, F, G, H) {
var I = h(), J = G.map(function (T) { return I.nrmz(I.pv(T.dir)); });
var K = { R: [] }, L = -1, M;
((H && H.portas) || []).forEach(function (T) { if (!T.ponta) return; G.forEach(function (U, V) { if (U.trecho === T.trecho && U.lado === T.lado) L = V; }); });
if (/^juncao|^te(_reducao)?$/.test(E.tipo)) {
if (G.length !== (E.tipo === "juncao_dupla" ? 4 : 3)) return null;
var N = null, O = 2, P;
for (M = 0; M < J.length; M++) for (P = M + 1; P < J.length; P++) if (i(J[M], J[P]) < O) { O = i(J[M], J[P]); N = [M, P]; }
var Q = J.filter(function (T, U) { return U !== N[0] && U !== N[1]; });
if (L !== N[0] && L !== N[1]) {
var R = N.filter(function (T) { return G[T].lado === 0; });
if (R.length === 1) L = R[0];
else L = (i(Q[0], J[N[0]]) > 0) === (E.tipo === "juncao_invertida") ? N[0] : N[1];
}
K.S = J[L]; K.R = Q; return K;
}
var S = G.length === 1;
if (F.forma === "plug" || F.forma === "adapt_labial" || F.forma === "cap") { if (S) { K.S = J[0]; return K; } }
else if (G.length < 2) return null;
if (F.dn2 && (F.forma === "bucha_eg" || F.forma === "bucha_longa" || F.forma === "adapt_labial")) {
L = I.n(G[0].dn) >= I.n(G[1].dn) ? 0 : 1;
} else if (L < 0) L = G[1].lado === 0 && G[0].lado !== 0 ? 1 : 0;
K.S = J[L]; K.B = J[L ? 0 : 1];
return K;
}
function C(E, F, G, H) {
if (!F || !G || !G.length || !/^pvc_(esgoto|serie_r|soldavel)$/.test(F.material)) return null;
var I = h(), J = y(E, F, G); if (!J) return null;
var K = J.e, L = K.det, M = {}, N = null;
Object.keys(H || {}).forEach(function (Y) { M[Y] = H[Y]; }); M.semReal = true;
try { N = E.conexao(F, G, M); } catch (Y) { N = null; }
var O = B(F, K, G, N); if (!O) return null;
if (O.B && /^(curva|az_anel|visita)/.test(K.forma)) {
var P = Math.acos(Math.max(-1, Math.min(1, -i(O.S, O.B)))) * 180 / Math.PI;
if (Math.abs(P - (K.forma === "curva45_bp" ? 45 : 90)) > 8) return null;
}
if (K.forma === "te" && Math.abs(i(O.R[0], O.S)) > 0.14) return null;
if (K.forma === "juncao" && Math.abs(Math.acos(Math.max(-1, Math.min(1, -i(O.R[0], O.S)))) * 180 / Math.PI - 45) > 8) return null;
var Q = (H || {}).lod, R = Q === "longe" ? 10 : (Q === "icone" ? 64 : (K.dn >= 75 ? 32 : 24));
if (/^(visita|te|juncao|te_inspecao)$/.test(K.forma) && Q !== "icone" && Q !== "longe") R = 24;
if (/^(te|juncao)$/.test(K.forma) && K.dn < 75 && Q !== "icone" && Q !== "longe") R = 20;
O.mat = F.material; O.T = j(E, F.material, K.dn);
var S = function (Y) { return E.cotasConexao(F.material, "luva", Y).pb; };
if (K.forma === "bucha_longa") { O.pbP = S(K.dn2); O.pbS = S(K.dn); }
f = []; g = Q || "";
var T = s[K.forma](E, L, K, O, R); if (!T) return null;
if (F.material !== "pvc_soldavel") f.forEach(function (Y) {
if (F.material === "pvc_esgoto" && Math.abs(Y.de - j(E, F.material, 40).de) < 0.5) return;
if (Y.rLabio) { var Z = new E.Malha(); E._boca.anel(Z, E.reta(Y.F, Y.d), 0, 1, { de: Y.de, junta: "anel", rMaxAnel: Y.rLabio - 1, aloj: Y.aloj || null, material: "" }, Math.min(R, 24)); T.partes.push({ papel: "anel", malha: Z }); return; }
T.partes.push(p(E, Y.F, Y.d, Y.de / 2 + 0.9, Y.de / 2 - 1.6, Math.min(R, 24)));
});
var U = {}, V = /^(codigoTigre|tigre|chaveTigre|origemFace|fonteReal|real|formaMedida|perfilMedido|divergencia|produto|R)$/;
Object.keys((N && N.cotas) || {}).forEach(function (Y) { if (!V.test(Y)) U[Y] = N.cotas[Y]; });
U.tipo = F.tipo; U.material = F.material; U.dn = K.dn; if (K.dn2) U.dn2 = K.dn2; U.codigo = J.cod; U.L = T.L; U.junta = K.dn > 40 && F.material !== "pvc_soldavel" ? "anel" : "soldavel";
if (L.odBolsa) U.od = L.odBolsa; if (L.prof) U.pb = L.prof;
var W = { L: "catalogo", od: "catalogo", pb: "catalogo" };
if (T.z) { U.z = T.z; W.z = "catalogo"; }
if (T.zr) { U.zr = T.zr; U.zb = T.zb; W.zr = W.zb = T.nota ? "proporcao" : "catalogo"; }
U.origem = W; U.fontes = [K.f]; if (T.nota) U.nota = T.nota;
var X = N && N.portas ? N.portas : [];
if (!N && K.forma === "adapt_labial") G.forEach(function (Y, Z) {
var _ = I.nrmz(I.pv(Y.dir)), $ = i(_, O.S) > 0.9, aa = T.faces.S, ba = I.porta(_, aa, $ ? 0 : L.prof, I.n(Y.dn), false);
ba.trecho = Y.trecho; ba.lado = Y.lado; X.push(ba);
});
if (F.material === "pvc_serie_r") T.partes.forEach(function (Y) { if (Y.papel === "corpo") Y.papel = "corpoCreme"; });
T.partes = T.partes.concat(A(E, F, K, X, T.partes, R));
X = X.map(function (Y) {
var Z = I.nrmz(I.pv(Y.dir)), _ = z(T.partes, Z, j(E, F.material, Y.dn || K.dn).de * 0.9) * d;
var $ = {}; Object.keys(Y).forEach(function (aa) { $[aa] = Y[aa]; });
$.ponta = i(Z, O.S) > 0.9 && K.forma !== "curva_bb" && K.forma !== "cap";
if (_ >= Y.recuo) { $.z = _; $.pb = _ - Y.recuo; }
f.forEach(function (aa) { if (aa.rLabio && i(aa.d, Z) < -0.99) $.rBoca = aa.rLabio; });
return $;
});
I.mover(T.partes, I.pv(F));
return { partes: T.partes, portas: X, cotas: U, aConferir: !!(T.zr && T.nota), real: true, faces: T.faces };
}
var D = { VERSAO: 1, conexao: C };
a.HidGeoRealLinhas = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : this);
