/*RA:3e6f1e538077e008307382d7a7d5d599:c86becfb15b0aeca61f4e19ebc83fcdb*/
(function (a) {
"use strict";
function b(H, I) { if (a[H]) return a[H]; if (typeof require === "function") { try { return require(I); } catch (J) { return null; } } return null; }
function c(H) { return Array.isArray(H) ? H : []; }
function d(H) { return H == null ? "" : String(H); }
function e(H, I) { var J = Number(H); return H != null && H !== "" && isFinite(J) ? J : I; }
function f(H) { if (Array.isArray(H)) return H; var I = []; for (var J in H || {}) I.push(H[J]); return I; }
function g() { return b("ElePranchasDet", "./elepranchasdet.js")._int; }
var h = "#7f8892", i = "#a9b0b8", j = "#f5f6f7", k = "#f2c500";
var l = Math.PI / 4.6, m = Math.PI / 5.4, n = 1.7 , o = 0.018, p = 2500;
var q = { alto: { cor: "#dd6a12", nome: "Eletroduto na parede e no forro" }, chao: { cor: "#2f3338", nome: "Eletroduto enterrado" }, aparente: { cor: "#7d848c", nome: "Eletroduto aparente" } };
var r = /^(ra-tomada|ra-interruptor|ele-caixa-(4x2|4x4|octogonal))/, s = /^(ele-|ra-(quadro|tomada|interruptor|luminaria|lumin))/;
var t = { caixa_4x2: 1, caixa_4x4: 1, caixa_octogonal: 1 };
function u(H, I) {
var J = H.comprimento / 2 + (I || 0), K = H.espessura / 2 + (I || 0), L = Math.cos(e(H.rotY, 0)), M = Math.sin(e(H.rotY, 0));
return { cx: H.cx, cz: H.cz, ux: L, uz: -M, L: J, e: K };
}
function v(H, I, J) { return [H.cx + I * H.ux + J * H.uz, H.cz + I * H.uz - J * H.ux]; }
function w(H, I) { var J = I[0] - H.cx, K = I[1] - H.cz; return Math.abs(J * H.ux + K * H.uz) < H.L && Math.abs(J * H.uz - K * H.ux) < H.e; }
function x(H, I, J) {
var K = [0, 1], L = I[0] - H[0], M = I[1] - H[1];
J.forEach(function (T) {
var U = L * T.ux + M * T.uz, V = L * T.uz - M * T.ux, W = (H[0] - T.cx) * T.ux + (H[1] - T.cz) * T.uz, X = (H[0] - T.cx) * T.uz - (H[1] - T.cz) * T.ux;
if (Math.abs(U) > 1e-9) K.push((T.L - W) / U, (-T.L - W) / U);
if (Math.abs(V) > 1e-9) K.push((T.e - X) / V, (-T.e - X) / V);
});
K = K.filter(function (T) { return T >= 0 && T <= 1; }).sort(function (T, U) { return T - U; });
var N = [], O = null, P;
for (P = 0; P + 1 < K.length; P++) {
if (K[P + 1] - K[P] < 1e-7) continue;
var Q = (K[P] + K[P + 1]) / 2, R = [H[0] + L * Q, H[1] + M * Q], S = !J.some(function (T) { return w(T, R); });
if (S) { if (O === null) O = K[P]; if (P + 2 === K.length || K[P + 2] === undefined) { N.push([O, K[P + 1]]); O = null; } }
else if (O !== null) { N.push([O, K[P]]); O = null; }
}
if (O !== null) N.push([O, 1]);
return N.map(function (T) { return [[H[0] + L * T[0], H[1] + M * T[0]], [H[0] + L * T[1], H[1] + M * T[1]]]; });
}
function y(H, I) {
var J = c(H.caixas).filter(function (N) { return N && N.tipo === "parede" && N.comprimento > 0.02 && N.altura > 0.05; }), K = [], L = a.BimEdit, M = {};
try { M = L && L.vaosDasParedes ? L.vaosDasParedes(H, I) || {} : {}; } catch (N) { M = {}; }
J.forEach(function (N) {
var O = u(N, 0), P = N.cy - N.altura / 2, Q = N.cy + N.altura / 2;
var R = J.filter(function (T) { return T !== N && T.cy - T.altura / 2 < Q - 0.1 && T.cy + T.altura / 2 > P + 0.1; }).map(function (T) { return u(T, 0.001); });
var S = [v(O, -O.L, -O.e), v(O, O.L, -O.e), v(O, O.L, O.e), v(O, -O.L, O.e)];
S.forEach(function (T, U) {
x(T, S[(U + 1) % 4], R).forEach(function (V) { K.push({ a: [V[0][0], Q, V[0][1]], b: [V[1][0], Q, V[1][1]], t: "topo" }, { a: [V[0][0], P, V[0][1]], b: [V[1][0], P, V[1][1]], t: "base" }); });
if (!R.some(function (V) { return w(V, T); })) K.push({ a: [T[0], P, T[1]], b: [T[0], Q, T[1]], t: "canto" });
});
c(M[N.id] && M[N.id].aceitos).forEach(function (T) {
var U = [[T.x0, T.y0], [T.x1, T.y0], [T.x1, T.y1], [T.x0, T.y1]];
[-1, 1].forEach(function (V) { U.forEach(function (W, X) { var Y = U[(X + 1) % 4], Z = v(O, W[0], V * O.e), _ = v(O, Y[0], V * O.e); K.push({ a: [Z[0], P + W[1], Z[1]], b: [_[0], P + Y[1], _[1]], t: "vao" }); }); });
U.forEach(function (V) { var W = v(O, V[0], -O.e), X = v(O, V[0], O.e); K.push({ a: [W[0], P + V[1], W[1]], b: [X[0], P + V[1], X[1]], t: "vao" }); });
});
});
return { linhas: K, n: J.length };
}
function z(H) { var I = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; H.forEach(function (J) { for (var K = 0; K < J.pos.length; K += 3) for (var L = 0; L < 3; L++) { I[L] = Math.min(I[L], J.pos[K + L]); I[L + 3] = Math.max(I[L + 3], J.pos[K + L]); } }); return I; }
function A(H, I) {
var J = e(I.rotY, e(I.inst && I.inst.rotY, 0)), K = Math.cos(J), L = Math.sin(J);
return H.map(function (M) { var N = {}, O = [], P; for (var Q in M) N[Q] = M[Q]; for (P = 0; P < M.pos.length; P += 3) O.push(e(I.x, 0) + M.pos[P] * K + M.pos[P + 2] * L, e(I.y, 0) + M.pos[P + 1], e(I.z, 0) - M.pos[P] * L + M.pos[P + 2] * K); N.pos = O; return N; });
}
function B(H) { return H.reduce(function (I, J) { return I + J.idx.length / 3; }, 0); }
function C(H, I) {
var J = b("BimInst", "./biminst.js"), K = g(), L = b("HidPecaReal", "./hidpecareal.js"), M = b("EleGeo", "./elegeo.js"), N = { tubos: [], caixas: [], pecas: [], tipos: {}, quadro: null, padrao: null, enterradas: [] };
if (!J || !K || !L || !H) return N;
var O = J.rede(H, I), P = y(H, I); N.casa = P.linhas; N.paredes = P.n; N.rede = O;
c(O.trechos).forEach(function (R) {
if (R.sistema !== "eletrica" || !R.p1 || !R.p2) return;
var S = R.aplicacao === "enterrada" ? "chao" : R.aplicacao === "aparente" ? "aparente" : "alto", T = null, U = null;
try { U = M && M.caminho ? M.caminho(R, { semRecuoCaixa: true }) : null; } catch (V) { U = null; }
if (U && c(U.pts).length > 1) T = U.pts.map(function (V) { return Array.isArray(V) ? V : [V.x, V.y, V.z]; });
if (!T || T.some(function (V) { return !V.every(isFinite); })) T = [[R.p1.x, R.p1.y, R.p1.z], [R.p2.x, R.p2.y, R.p2.z]];
N.tipos[S] = 1; N.tubos.push({ id: R.id, tipo: S, pts: T, dn: e(R.dn, 25), circ: R.circuitos });
});
c(O.pecas).forEach(function (R) {
if (R.sistema !== "eletrica" || !t[R.peca]) return;
var S = R.peca === "caixa_4x4" ? 0.055 : 0.05, T = [], U = R.peca === "caixa_octogonal" ? 8 : 4, V; for (V = 0; V < U; V++) { var W = (V + 0.5) * 2 * Math.PI / U, X = U === 8 ? S * 1.08 : S * 1.35; T.push([R.x + X * Math.cos(W), R.z + X * Math.sin(W)]); }
var Y = U === 8 ? L.prisma(T, R.y - 0.03, R.y + 0.03, {}) : L.prisma(T, R.y - 0.055, R.y + 0.055, {}); Y.cor = k; Y.id = R.id; N.caixas.push({ id: R.id, peca: R.peca, x: R.x, y: R.y, z: R.z, m: Y });
});
var Q = {};
f(H.familias).forEach(function (R) {
if (!R || !s.test(d(R.famId)) || !isFinite(e(R.x, NaN))) return;
var S = R.famId + "|" + R.tipoId + "|" + JSON.stringify(R.inst || {}).slice(0, 4000), T = Q[S];
if (!T) { try { T = K.malhas(I(R.famId, R.tipoId, R.inst || {})); } catch (_) { T = []; } Q[S] = T; }
T = T.filter(function (_) { return _.pos && _.pos.length; }); if (!T.length) return;
var U = z(T), V = Math.max(U[3] - U[0], U[4] - U[1], U[5] - U[2]);
if (r.test(R.famId) || (V < 0.7 && B(T) > p && !/quadro/.test(R.famId))) { var W = [[U[0], U[2]], [U[3], U[2]], [U[3], U[5]], [U[0], U[5]]], X = L.prisma(W, U[1], U[4], {}); X.cor = /^ele-caixa/.test(R.famId) ? k : /lumin/.test(R.famId) ? "#fff3c4" : "#ffffff"; X.id = R.id; T = [X]; }
var Y = A(T, R), Z = { id: R.id, famId: R.famId, ms: Y, b: z(Y) }; N.pecas.push(Z);
if (/quadro/.test(R.famId) && !N.quadro) N.quadro = Z; if (/padrao/.test(R.famId)) N.padrao = Z; if (/^ele-caixa-(enterrada|passagem|aterr)/.test(R.famId)) N.enterradas.push(Z);
});
return N;
}
function D(H, I, J) { var K = H.tubo(I.pts, Math.max(o, I.dn / 2000) * J, q[I.tipo].cor, "eletroduto"); K.id = "tb-" + I.id; return K; }
function E(H) {
var I = null; H.caixas.forEach(function (J) {
var K = 0; H.tubos.forEach(function (L) { [L.pts[0], L.pts[L.pts.length - 1]].forEach(function (M) { if (Math.abs(M[0] - J.x) < 0.08 && Math.abs(M[1] - J.y) < 0.08 && Math.abs(M[2] - J.z) < 0.08) K++; }); });
if (K >= 2 && (!I || K > I.n)) I = { c: J, n: K };
}); return I;
}
function F(H, I, J, K, L, M, N) {
var O = H.D, P = g(), Q = b("HidPecaReal", "./hidpecareal.js"), R = C(K, L); if (!R.tubos.length) return null;
var S = Q.axono(l, m); function T(wa) { return [S.u[0] * wa[0] + S.u[1] * wa[1] + S.u[2] * wa[2], -(S.v[0] * wa[0] + S.v[1] * wa[1] + S.v[2] * wa[2])]; }
var U = R.tubos.map(function (wa) { return D(P, wa, n); }).concat(R.caixas.map(function (wa) { return wa.m; })); R.pecas.forEach(function (wa) { U = U.concat(wa.ms); });
var V = Q.janelaDe(U, { base: S }, 0.05);
R.casa.forEach(function (wa) { [wa.a, wa.b].forEach(function (xa) { var ya = T(xa); V.u0 = Math.min(V.u0, ya[0] - 0.05); V.u1 = Math.max(V.u1, ya[0] + 0.05); V.v0 = Math.min(V.v0, ya[1] - 0.05); V.v1 = Math.max(V.v1, ya[1] + 0.05); }); });
var W = N ? N.w - 6 : Math.min(150, J.w * 0.24), X = N ? J.w - 4 : J.w - W - 12, Y = J.h - 22, Z = P.escala([20, 25, 30, 40, 50, 60, 75, 100, 125, 150, 200, 250, 300, 400, 500], V.u1 - V.u0, V.v1 - V.v0, X, Y) || 500, _ = 1000 / Z;
var $ = Q.vista(U, { base: S, k: _, px: 6, janela: V }), aa = J.x + (X - $.w) / 2, ba = J.y + 16 + (Y - $.h) / 2;
function ca(wa) { var xa = T(wa); return [aa + (xa[0] - V.u0) * _, ba + (V.v1 - xa[1]) * _]; }
P.tituloVista(O, J.x + 2, J.y + 2, "ISOMÉTRICO GERAL - INSTALAÇÕES ELÉTRICAS", "ESCALA 1:" + Z);
c(I && I._A && I._A.leitura && I._A.leitura.ambientes).forEach(function (wa) {
var xa = c(wa.pts); if (xa.length < 3) return; var ya = e(wa.cota, 0), za = xa.map(function (Aa) { return ca([Array.isArray(Aa) ? Aa[0] : Aa.x, ya, Array.isArray(Aa) ? Aa[Aa.length - 1] : Aa.z]); }); P.poli(O, za, j, null, 0, true);
});
var da = { topo: [0.18, h], canto: [0.18, h], base: [0.13, i], vao: [0.13, i] };
R.casa.forEach(function (wa) { var xa = ca(wa.a), ya = ca(wa.b), za = da[wa.t]; P.ln(O, xa[0], xa[1], ya[0], ya[1], za[0], za[1], null, true); });
Q.desenhar(O, $, aa, ba, { camada: "ELE-SIMBOLO" });
R.tubos.forEach(function (wa) { var xa = wa.pts.map(ca), ya = Math.max(o, wa.dn / 2000) * n * _ + 0.6; [[0, 0], [ya, 0], [-ya, 0], [0, ya], [0, -ya]].forEach(function (za) { O.traco(xa.map(function (Aa) { return [Aa[0] + za[0], Aa[1] + za[1]]; })); }); });
var ea = [J.x, J.y + 14, J.x + X, J.y + J.h];
function fa(wa, xa) { if (!wa) return; var ya = null; wa.ms.forEach(function (Aa) { for (var Ba = 0; Ba < Aa.pos.length; Ba += 3) if (!ya || Aa.pos[Ba + 1] > ya[1]) ya = [Aa.pos[Ba], Aa.pos[Ba + 1], Aa.pos[Ba + 2]]; }); var za = ca(ya); if (!P.rotulo(O, ea, za[0], za[1], xa, { h: 3, rMin: 6, rMax: 90 })) M.push("Isométrico geral: o nome \"" + xa[0] + "\" não coube na folha."); }
fa(R.quadro, ["QUADRO DE DISTRIBUIÇÃO"]); fa(R.padrao, ["PADRÃO DE ENTRADA"]); R.enterradas.forEach(function (wa, xa) { fa(wa, ["CAIXA NO PISO " + (xa + 1)]); });
var ga = N ? N.x + 3 : J.x + J.w - W, ha = (N ? N.y : J.y) + 3, ia = E(R), ja = Math.min(W - 4, 150);
if (ia) {
var ka = T([ia.c.x, ia.c.y, ia.c.z]), la = 0.22, ma = ja / (2 * la), na = { u0: ka[0] - la, u1: ka[0] + la, v0: ka[1] - la, v1: ka[1] + la };
var oa = R.tubos.filter(function (wa) { return wa.pts.some(function (xa, ya) { if (!ya) return false; var za = wa.pts[ya - 1], Aa, Ba; for (Aa = 0; Aa <= 20; Aa++) { Ba = [0, 1, 2].map(function (Ca) { return za[Ca] + (xa[Ca] - za[Ca]) * Aa / 20 - [ia.c.x, ia.c.y, ia.c.z][Ca]; }); if (Ba[0] * Ba[0] + Ba[1] * Ba[1] + Ba[2] * Ba[2] < 0.16) return true; } return false; }); });
var pa = oa.map(function (wa) { return D(P, wa, 1); }).concat([ia.c.m]), qa = Q.vista(pa, { base: S, k: ma, px: 7, janela: na });
P.tituloVista(O, ga, ha, "CAIXA AMPLIADA", ia.n + " eletrodutos"); ha += 14;
Q.desenhar(O, qa, ga, ha, { camada: "ELE-SIMBOLO" }); P.poli(O, P.ret(ga, ha, ja, ja), null, "#2b2b2b", 0.3);
var ra = ca([ia.c.x, ia.c.y, ia.c.z]), sa = Math.max(3.5, la * _), ta = [], ua; for (ua = 0; ua < 40; ua++) ta.push([ra[0] + sa * Math.cos(ua * Math.PI / 20), ra[1] + sa * Math.sin(ua * Math.PI / 20)]);
P.poli(O, ta, null, "#2b2b2b", 0.3); var va = Math.atan2(ha + ja / 2 - ra[1], ga - ra[0]); P.ln(O, ra[0] + sa * Math.cos(va), ra[1] + sa * Math.sin(va), ga, ha + ja / 2, 0.18, "#2b2b2b", null, true); ha += ja + 10;
}
P.T(O, ga, ha + 3.4, "LEGENDA", 3.2, { peso: 0.2 }); ha += 9;
["alto", "aparente", "chao"].forEach(function (wa) { if (!R.tipos[wa]) return; P.poli(O, P.ret(ga, ha - 0.2, 14, 1.8), q[wa].cor, "#1b1b1b", 0.1); P.T(O, ga + 18, ha + 1.9, q[wa].nome, 2.5); ha += 6; });
if (R.caixas.length) { P.poli(O, P.ret(ga + 5, ha - 1.2, 4, 4), k, "#1b1b1b", 0.1); P.T(O, ga + 18, ha + 1.9, "Caixa de embutir ou de teto", 2.5); ha += 6; }
P.ln(O, ga, ha + 0.8, ga + 14, ha + 0.8, 0.18, h); P.T(O, ga + 18, ha + 1.9, "Paredes, portas e janelas (só o contorno)", 2.5); ha += 9;
P.para(O, ga, ha, W - 4, "Desenho feito com o modelo. O eletroduto está mais grosso que a escala para aparecer; medidas e bitolas: planta e quadro de cargas.", 2.5);
return { tubos: R.tubos.length, caixas: R.caixas.length, pecas: R.pecas.length, paredes: R.paredes, escala: Z, padrao: !!R.padrao, ampliada: ia ? ia.n : 0 };
}
var G = { folha: F, cena: C, linhasCasa: y, caixaCheia: E, TIPO: q, _int: { foraDe: x, retParede: u } };
a.EleIsoGeral = G; if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : globalThis);
