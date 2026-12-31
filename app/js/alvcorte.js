/*RA:f0a62c23aec1699f2269c60ef21a3541:d92375afea3bd98bc622fe9be69980ed*/
(function (a) {
"use strict";
function b(y, z) { if (a[y]) return a[y]; if (typeof require === "function") { try { return require(z); } catch (A) {} } return null; }
function c() { return b("AlvUnidades", "./alvunidades.js"); }
function d() { return b("AlvPlanta", "./alvplanta.js"); }
function e() { return b("BimVistaPlano", "./bimvistaplano.js"); }
function f() { return b("AlvCaderno", "./alvcaderno.js"); }
function g(y) { return Array.isArray(y) ? y : []; }
function h(y, z) { var A = Number(y); return y != null && isFinite(A) ? A : z; }
function i(y) { return Math.round(y * 10000) / 10000; }
function j(y) { return String(y == null ? "" : y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(y, z) {
var A = Math.max(y[0], z[0]), B = Math.max(y[1], z[1]), C = Math.min(y[2], z[2]), D = Math.min(y[3], z[3]);
if (C - A < 1e-4 || D - B < 1e-4) return [y];
var E = [];
if (B - y[1] > 1e-4) E.push([y[0], y[1], y[2], B]);
if (y[3] - D > 1e-4) E.push([y[0], D, y[2], y[3]]);
if (A - y[0] > 1e-4) E.push([y[0], B, A, D]);
if (y[2] - C > 1e-4) E.push([C, B, y[2], D]);
return E;
}
function l(y, z) { var A = [y]; g(z).forEach(function (B) { var C = []; A.forEach(function (D) { C = C.concat(k(D, B)); }); A = C; }); return A; }
function m(y, z) {
var A = e(), B = A.pontos3d ? A.pontos3d(y) : [], C = 1e9, D = -1e9, E = 1e9, F = -1e9, G = 1e9, H = B.length, I, J;
function K(O) { var P = A.daVista(z, O), Q = A.profundidade(z, O); if (Q < -1e-6) return; C = Math.min(C, P[0]); D = Math.max(D, P[0]); E = Math.min(E, P[1]); F = Math.max(F, P[1]); G = Math.min(G, Q); }
for (I = 0; I < H; I++) K(B[I]);
for (I = 0; I < H; I++) for (J = I + 1; J < H; J++) {
var L = A.profundidade(z, B[I]), M = A.profundidade(z, B[J]); if (L * M >= 0) continue; var N = L / (L - M);
K({ x: B[I].x + (B[J].x - B[I].x) * N, y: B[I].y + (B[J].y - B[I].y) * N, z: B[I].z + (B[J].z - B[I].z) * N });
}
return D - C > 1e-4 && F - E > 1e-4 ? { r: [C, E, D, F], dmin: Math.max(0, G) } : null;
}
function n(y, z) {
var A = e(), B = y.f, C = y.c, D = B.co, E = -B.si, F = h(C.cy, 0) - h(C.altura, 0) / 2, G = o(C);
var H = D * z.r[0] + E * z.r[1], I = D * z.n[0] + E * z.n[1], J = B.cx + G * B.si, K = B.cz + G * B.co, L = { x: J, y: F, z: K };
var M = { w: y, base: F, ur: H, un: I, x: A.daVista(z, L)[0], d: A.profundidade(z, L) };
if (Math.abs(H) > 0.985) {
M.face = M.d - y.l / 2; M.tipo = M.d + y.l / 2 > 0.005 && (z.prof == null || M.face < z.prof) ? "frente" : "fora";
return M;
}
if (Math.abs(I) > 0.3) {
var N = -M.d / I, O = N + B.L / 2, P = f().extremos(y);
if (O > P.a - 1e-6 && O < P.b + 1e-6) { M.tipo = "corte"; M.s = O; M.xc = M.x + N * H; return M; }
}
M.tipo = "fora"; return M;
}
function o(y) { var z = b("ParedeCamadas", "./paredecamadas.js"); try { if (z && z.ehCamadas(y)) { var A = z.layout(y), B = A.camadas[A.nucleo]; if (B) return (B.w0 + B.w1) / 2 * A.sgn; } } catch (C) {} return 0; }
function p(y, z, A, B) {
var C = f(), D = y.w, E = D.pag, F = E.L, G = E.H, H = E.junta || 0.01, I = [], J = y.ur > 0 ? 1 : -1, K = y.x - J * F / 2;
function L(X) { return K + J * X; } function M(X) { return -(y.base + X); }
function N(X, Y, Z, _, $, aa) { var ba = [Math.min(L(Y), L(Z)), M($), Math.max(L(Y), L(Z)), M(_)]; var ca = l(ba, B); ca.forEach(function (da) { var ea = { k: X, r: da.map(i) }; if (ca.length > 1 || da[0] !== ba[0] || da[2] !== ba[2] || da[1] !== ba[1] || da[3] !== ba[3]) ea.parcial = true; Object.keys(aa || {}).forEach(function (fa) { ea[fa] = aa[fa]; }); I.push(ea); }); }
function O(X, Y, Z, _, $, aa) { var ba = L(X), ca = L(Z), da = Math.abs(ca - ba) < 1e-6, ea = 0.0005, fa = [Math.min(ba, ca) - (da ? ea : 0), Math.min(M(Y), M(_)) - (da ? 0 : ea), Math.max(ba, ca) + (da ? ea : 0), Math.max(M(Y), M(_)) + (da ? 0 : ea)]; l(fa, B).forEach(function (ga) { I.push({ k: "ferro", cl: aa || "", pena: $, a: da ? [i(ba), i(ga[1])] : [i(ga[0]), i(M(Y))], b: da ? [i(ba), i(ga[3])] : [i(ga[2]), i(M(Y))] }); }); }
var P = { ini: D.entrada.ini, fim: D.entrada.fim }, Q = g(D.entrada.vaos), R = C.extremos(D);
E.fiadas.forEach(function (X) {
g(D.entrada.interrupcoes).forEach(function (_) { if (_.paridade == null || X.k % 2 === _.paridade) N("outra", _.x0 + H, _.x1 - H, X.y, X.y + X.a); });
var Y = 1e9, Z = -1e9; E.pecas.forEach(function (_) { if (Math.abs(_.y - X.y) < 0.02) { Y = Math.min(Y, _.x); Z = Math.max(Z, _.x + _.c); } }); if (Z < Y) return;
if (P.ini && P.ini.tipo && P.ini.tipo !== "livre" && Y > R.a + H + 0.03 && Y < R.a + 1.5 * R.ti) N("outra", R.a, Y - H, X.y, X.y + X.a);
if (P.fim && P.fim.tipo && P.fim.tipo !== "livre" && Z < R.b - H - 0.03 && Z > R.b - 1.5 * R.tf) N("outra", Z + H, R.b, X.y, X.y + X.a);
});
E.pecas.forEach(function (X) { N("peca", X.x, X.x + X.c, X.y, X.y + X.a, { t: C.tipoPeca(X), c: X.c }); });
g(E.vergas).forEach(function (X) {
var Y = X.tipo === "verga" ? C.vergaDe(z, A, D, X) : null, Z = X.modo === "concreto", _ = Y && Y.fiadas > 1 && !Z ? Y.fiadas : 0, $ = _ ? Math.min(G, X.y0 + 0.2 * _) : X.y1;
if (Z) {
N("viga", X.x0, X.x1, X.y0, X.y1); var aa = Y && Y.viga, ba = aa && aa.posicoes.filter(function (ga) { return ga.tipo === "estribo"; })[0], ca = 0.03; if (!aa) return;
O(X.x0 + ca, X.y0 + ca + 0.012, X.x1 - ca, X.y0 + ca + 0.012, 0.5, "verga"); O(X.x0 + ca, X.y1 - ca - 0.01, X.x1 - ca, X.y1 - ca - 0.01, 0.35, "verga"); for (var da = 0; ba && da < ba.zonas[0].n; da++) { var ea = X.x0 + ca + (X.x1 - X.x0 - 2 * ca) * da / (ba.zonas[0].n - 1); O(ea, X.y0 + ca, ea, X.y1 - ca, 0.18, "estribo"); }
return;
}
if (_) N("graute", X.x0, X.x1, X.y0, $, { verga: 1 });
if (X.modo !== "canaleta") N("verga", X.x0, X.x1, X.y0, X.y1);
O(X.x0 + 0.02, X.y0 + 0.05, X.x1 - 0.02, X.y0 + 0.05, 0.35, "verga");
if (Y && Y.estribo) for (var fa = X.x0 + 0.05; fa < X.x1 - 0.03; fa += Y.estribo.s) O(fa, X.y0 + 0.03, fa, $ - 0.03, 0.18, "estribo");
});
var S = E.pecas.filter(function (X) { return X.cinta; })[0]; if (S) O(R.a + 0.03, S.y + 0.05, R.b - 0.03, S.y + 0.05, 0.35, "cinta");
g(D.pts).forEach(function (X) {
if (Q.some(function (Z) { return X.s > Z.x0 && X.s < Z.x1; })) return;
var Y = !!(X.q && X.q.semFerro); N("graute", X.s - 0.055, X.s + 0.055, 0, Y ? Math.min(G, X.q.ate) : G); if (!Y) O(X.s, 0.02, X.s, G - 0.05, 0.5, "vertical"); N("visita", X.s - 0.0375, X.s + 0.0375, 0.03, 0.13);
});
g(D.telas).forEach(function (X) { X.ys.forEach(function (Y) { N("tela", X.s0, X.s1, Y - 0.006, Y + 0.006); }); });
function T(X, Y) { return !B.some(function (Z) { return X > Z[0] && X < Z[2] && Y > Z[1] && Y < Z[3]; }); }
Q.forEach(function (X, Y) {
var Z = g(E.vergas).filter(function (ba) { return ba.vao === Y && ba.tipo === "verga"; })[0]; if (!Z) return; var _ = C.vergaDe(z, A, D, Z), $ = L((X.x0 + X.x1) / 2), aa = M((X.y0 + X.y1) / 2);
if (T($, aa)) I.push({ k: "texto", cl: "verga", x: i($), y: i(aa), larg: X.x1 - X.x0, t: Z.modo === "concreto" ? "VIGA DE CONCRETO" + (_ && _.ok ? " " + _.barras.texto.replace("φ", "Ø") : ": NÃO PASSA") : _ && !_.ok ? "VERGA NÃO PASSA" : "VERGA " + (_ && _.barras ? _.barras.texto.replace("φ", "Ø") : "CONSTRUTIVA") + (_ && _.fiadas > 1 ? ", " + _.fiadas + " FIADAS" : "") });
});
var U = [0]; Q.slice().sort(function (X, Y) { return X.x0 - Y.x0; }).forEach(function (X) { U.push(X.x0, X.x1); }); U.push(F); var V = null;
for (var W = 0; W < U.length; W += 2) if (!V || U[W + 1] - U[W] > V[1] - V[0]) V = [U[W], U[W + 1]];
if (V && T(L((V[0] + V[1]) / 2), M(G / 2))) I.push({ k: "texto", cl: "nome", x: i(L((V[0] + V[1]) / 2)), y: i(M(G / 2)), larg: V[1] - V[0], t: D.nome });
E.fiadas.forEach(function (X) { var Y = Math.min(L(R.a), L(R.b)), Z = M(X.y + X.a / 2); if (T(Y, Z)) I.push({ k: "fiada", x: i(Y), y: i(Z), a: X.a, n: X.k + 1 }); });
return I;
}
function q(y, z, A) {
var B = f(), C = c(), D = y.w, E = D.pag, F = E.L, G = B.extremos(D), H = Math.max(G.a + 0.03, Math.min(G.b - 0.03, y.s)), I = [], J = 1 / Math.abs(y.un), K = E.junta || 0.01;
var L = y.q.r[0] * D.f.si + y.q.r[1] * D.f.co >= 0 ? 1 : -1;
function M(Q, R, S, T, U, V) { var W = y.xc + L * R * J, X = y.xc + L * S * J, Y = { k: Q, corte: true, r: [i(Math.min(W, X)), i(-(y.base + U)), i(Math.max(W, X)), i(-(y.base + T))] }; Object.keys(V || {}).forEach(function (Z) { Y[Z] = V[Z]; }); I.push(Y); }
function N(Q, R, S) { I.push({ k: "bola", cl: S, x: i(y.xc + L * Q * J), y: i(-(y.base + R)) }); }
var O = g(D.entrada.vaos).filter(function (Q) { return H > Q.x0 && H < Q.x1; }), P = g(D.pts).filter(function (Q) { return Math.abs(Q.s - H) < 0.075; })[0];
if (O.length) P = null;
E.fiadas.forEach(function (Q) {
var R = Q.y + Q.a / 2; if (O.some(function (ba) { return R > ba.y0 && R < ba.y1; }) && !E.pecas.some(function (ba) { return Math.abs(ba.y - Q.y) < 0.02 && H > ba.x - K && H < ba.x + ba.c + K; })) return;
M("fundo", -D.l / 2, D.l / 2, Math.max(0, Q.y - K), Q.y + Q.a);
var S = null; E.pecas.forEach(function (ba) { if (Math.abs(ba.y - Q.y) < 0.02 && H >= ba.x - K / 2 - 1e-6 && H <= ba.x + ba.c + K / 2 + 1e-6 && !S) S = ba; });
if (!S) { M("outra", -D.l / 2, D.l / 2, Q.y, Q.y + Q.a); return; }
var T = C.geometria(S.u, { c: S.c, a: S.a, inv: !!S.inv }), U = B.tipoPeca(S), V = Math.max(0.001, Math.min(S.c - 0.001, H - S.x)), W = T && T.furos.filter(function (ba) { return ba.canal; })[0], X = S.lado === -1 ? -1 : 1;
if (!T) { M("massa", -D.l / 2, D.l / 2, Q.y, Q.y + Q.a, { t: U, c: S.c }); return; }
var Y = T.furos.filter(function (ba) { return ba.eixo === "y" && !ba.oculto; });
if (Y.length) { var Z = null, _ = 1e9; Y.forEach(function (ba) { var ca = V < ba.x ? ba.x - V : (V > ba.x + ba.w ? V - ba.x - ba.w : 0); if (ca < _) { _ = ca; Z = ba; } }); if (_ > 0 && _ < 0.08) V = Z.x + Z.w / 2; }
T.caixas.forEach(function (ba) { if (V < ba.x - 1e-6 || V > ba.x + ba.w + 1e-6) return; var ca = X * ba.z, da = X * (ba.z + ba.d); M("massa", Math.min(ca, da), Math.max(ca, da), S.y + ba.y, S.y + ba.y + ba.h, { t: U, c: S.c }); });
if (W) { var $ = X * W.z, aa = X * (W.z + W.d); M("graute", Math.min($, aa), Math.max($, aa), S.y + W.y, S.y + W.y + W.h); }
else if (P) Y.forEach(function (ba) { if (V > ba.x && V < ba.x + ba.w) if (!(P.q && P.q.semFerro && S.y > P.q.ate - 0.05)) M("graute", ba.z, ba.z + ba.d, Math.max(0, S.y - K), S.y + S.a); });
});
g(E.vergas).forEach(function (Q) {
if (H < Q.x0 || H > Q.x1) return; var R = Q.tipo === "verga" ? B.vergaDe(z, A, D, Q) : null, S = R && R.barras ? R.barras.n : 2, T = D.l / 2 - 0.045, U;
if (Q.modo === "concreto") {
M("viga", -D.l / 2, D.l / 2, Q.y0, Q.y1); if (!R || !R.viga) return; var V = D.l / 2 - 0.042, W = Q.y0 + 0.042, X = Q.y1 - 0.042; M("estriboC", -D.l / 2 + 0.03, D.l / 2 - 0.03, Q.y0 + 0.03, Q.y1 - 0.03);
for (U = 0; U < S; U++) N(S > 1 ? -V + 2 * V * U / (S - 1) : 0, W, "verga"); N(-V, X, "cinta"); N(V, X, "cinta"); return;
}
if (Q.modo !== "canaleta") M("verga", -D.l / 2, D.l / 2, Q.y0, Q.y1);
if (R && R.fiadas > 1) M("graute", -D.l / 2 + 0.025, D.l / 2 - 0.025, Q.y1, Math.min(E.H, Q.y0 + 0.2 * R.fiadas), { verga: 1 });
for (U = 0; U < S; U++) N(S > 1 ? -T + 2 * T * U / (S - 1) : 0, Q.y0 + 0.05, "verga");
});
E.pecas.filter(function (Q) { return Q.cinta && H >= Q.x - K && H <= Q.x + Q.c + K; }).slice(0, 1).forEach(function (Q) { var R = D.l / 2 - 0.045; N(-R, Q.y + 0.05, "cinta"); N(R, Q.y + 0.05, "cinta"); });
if (P && !(P.q && P.q.semFerro)) I.push({ k: "ferro", cl: "vertical", corte: true, pena: 0.5, a: [i(y.xc), i(-(y.base + 0.02))], b: [i(y.xc), i(-(y.base + E.H - 0.05))] });
I.push({ k: "texto", cl: "nome", corte: true, x: i(y.xc), y: i(-(y.base + E.H / 2)), larg: D.l, t: D.nome, deitado: true });
return I;
}
function r(y, z, A) {
A = A || {}; var B = { ok: false, frente: [], corte: [], paredes: [], tipos: {} }; if (!y || !y.pavs || !z || z.tipo !== "corte" || !f() || !e() || !c()) return B;
var C = [], D = {};
y.pavs.forEach(function (F) { F.paredes.forEach(function (G) { if (A.oculta && A.oculta(G.id)) return; var H = n(G, z); H.p = F; H.q = z; if (H.tipo !== "fora") C.push(H); D[G.id] = 1; }); });
var E = g(A.caixas).filter(function (F) { return F && /^(parede|laje|viga|pilar)$/.test(F.tipo) && !F.arco && !(A.oculta && A.oculta(F.id)); }).map(function (F) { var G = m(F, z); return G ? { id: String(F.id), r: G.r, dmin: G.dmin, par: F.tipo === "parede" } : null; }).filter(Boolean);
C.filter(function (F) { return F.tipo === "frente"; }).sort(function (F, G) { return G.d - F.d; }).forEach(function (F) {
var G = E.filter(function (I) { return I.id !== String(F.w.id) && I.dmin < Math.max(0, F.face) - 0.03; }).map(function (I) { return I.r; });
var H = s(p(F, y, F.p, G), A.recorte); if (!H.some(function (I) { return I.k === "peca"; })) return;
B.frente.push({ id: F.w.id, nome: F.w.nome, itens: H }); B.paredes.push({ id: F.w.id, nome: F.w.nome, tipo: "frente" });
});
C.filter(function (F) { return F.tipo === "corte"; }).forEach(function (F) {
var G = s(q(F, y, F.p), A.recorte); if (!G.some(function (H) { return H.k !== "texto"; })) return;
B.corte.push({ id: F.w.id, nome: F.w.nome, itens: G }); B.paredes.push({ id: F.w.id, nome: F.w.nome, tipo: "corte" });
});
B.frente.concat(B.corte).forEach(function (F) { F.itens.forEach(function (G) { if (G.t && (G.k === "peca" || G.k === "massa")) B.tipos[G.t] = Math.max(B.tipos[G.t] || 0, G.c || 0); }); });
B.ok = B.paredes.length > 0; return B;
}
function s(y, z) {
if (!z) return y; var A = [];
y.forEach(function (B) {
if (B.r) { var C = [Math.max(B.r[0], z[0]), Math.max(B.r[1], z[1]), Math.min(B.r[2], z[2]), Math.min(B.r[3], z[3])]; if (C[2] - C[0] > 1e-4 && C[3] - C[1] > 1e-4) { if (C.join() !== B.r.join()) B.parcial = true; B.r = C; A.push(B); } return; }
if (B.b) { var D = [Math.max(z[0], Math.min(z[2], B.a[0])), Math.max(z[1], Math.min(z[3], B.a[1]))], E = [Math.max(z[0], Math.min(z[2], B.b[0])), Math.max(z[1], Math.min(z[3], B.b[1]))]; if ((Math.abs(D[0] - E[0]) > 1e-4 || Math.abs(D[1] - E[1]) > 1e-4) && (B.a[0] !== B.b[0] || (B.a[0] >= z[0] && B.a[0] <= z[2])) && (B.a[1] !== B.b[1] || (B.a[1] >= z[1] && B.a[1] <= z[3]))) { B.a = D; B.b = E; A.push(B); } return; }
if (B.x >= z[0] && B.x <= z[2] && B.y >= z[1] && B.y <= z[3]) A.push(B);
});
return A;
}
function t(y, z) {
var A = z.k, B = z.ns || "", C = d().CORES, D = z.px || 3.7795;
function E(L) { return Math.round(L * 100000) / 100000; }
function F(L) { return E(L * D); }
function G(L) { return "M" + E(L[0]) + " " + E(L[1]) + "H" + E(L[2]) + "V" + E(L[3]) + "H" + E(L[0]) + "Z"; }
var H = "stroke:var(--d2-tinta,#111111)";
function I(L, M, N, O, P, Q) { return '<text x="' + E(L) + '" y="' + E(M) + '" font-size="' + E(O * A) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + P + '" paint-order="stroke" stroke="#ffffff" stroke-width="' + E(0.7 * A) + '" style="stroke:var(--d2-papel,#ffffff)' + (P === "#111111" ? ";fill:var(--d2-tinta,#111111)" : "") + '"' + (Q || "") + ">" + j(N) + "</text>"; }
function J(L, M) {
var N = {}, O = [], P = "", Q = {};
function R(T, U, V) { if (!N[T]) { N[T] = { at: U, d: "" }; O.push(T); } N[T].d += V; }
L.itens.forEach(function (T) {
if (T.k === "fundo") R("0fundo", 'fill="#ffffff" stroke="none" style="fill:var(--d2-papel,#ffffff)"', G(T.r));
else if (T.k === "outra") R("1outra", 'fill="#c9c9c9" fill-opacity="0.7" stroke="#111111" stroke-width="' + F(0.13) + '" ' + B + ' style="' + H + '"', G(T.r));
else if (T.k === "peca" || T.k === "massa") {
var U = C[T.t] || C.inteiro; R("2" + T.t, 'data-tipo="' + j(T.t) + '" fill="' + U.cor + '" fill-opacity="' + (M ? Math.max(0.6, U.op) : U.op) + '" stroke="#111111" stroke-width="' + F(M ? 0.2 : 0.18) + '" ' + B + ' style="' + H + '"', G(T.r));
if (!M && U.marca && !T.parcial) { var V = T.r; R("3marca", 'fill="none" stroke="#111111" stroke-width="' + F(0.13) + '" ' + B + ' style="' + H + '"', (U.marca !== "\\" ? "M" + E(V[0]) + " " + E(V[3]) + "L" + E(V[2]) + " " + E(V[1]) : "") + (U.marca !== "/" ? "M" + E(V[0]) + " " + E(V[1]) + "L" + E(V[2]) + " " + E(V[3]) : "")); }
}
else if (T.k === "verga") R("4verga", 'fill="#0fa3a3" fill-opacity="0.35" stroke="#111111" stroke-width="' + F(0.25) + '" ' + B + ' style="' + H + '"', G(T.r));
else if (T.k === "viga") R("4viga", 'fill="#9aa3ad" fill-opacity="' + (M ? 0.85 : 0.6) + '" stroke="#111111" stroke-width="' + F(M ? 0.35 : 0.25) + '" ' + B + ' style="' + H + '"', G(T.r));
else if (T.k === "estriboC") R("8estribo", 'fill="none" stroke="#d42a20" stroke-width="' + F(0.25) + '" ' + B, G(T.r));
else if (T.k === "graute") R("5graute", 'fill="#4a4a4a" fill-opacity="' + (M ? 0.72 : 0.32) + '" stroke="#4a4a4a" stroke-width="' + F(0.13) + '" ' + B, G(T.r));
else if (T.k === "tela") R("7tela", 'fill="#B0127B" stroke="#B0127B" stroke-width="' + F(0.25) + '" ' + B, G(T.r));
else if (T.k === "visita") R("6visita", 'fill="#f07d00" fill-opacity="0.9" stroke="#111111" stroke-width="' + F(0.18) + '" ' + B + ' style="' + H + '"', G(T.r));
else if (T.k === "ferro") { Q[T.pena] = (Q[T.pena] || "") + "M" + E(T.a[0]) + " " + E(T.a[1]) + "L" + E(T.b[0]) + " " + E(T.b[1]); }
else if (T.k === "bola") P += '<circle class="d2-alv-barra" cx="' + E(T.x) + '" cy="' + E(T.y) + '" r="' + E(Math.max(0.005, 0.45 * A)) + '" fill="#d42a20"/>';
else if (T.k === "fiada") { if (T.a / A < 2.7) return; var W = 1.65 * A, X = T.x - 2.6 * A, Y = T.n % 2 === 1; P += '<circle class="d2-alv-fiada" cx="' + E(X) + '" cy="' + E(T.y) + '" r="' + E(W) + '" fill="' + (Y ? "#14233B" : "#ffffff") + '" stroke="#14233B" stroke-width="' + F(0.13) + '" ' + B + '/><text x="' + E(X) + '" y="' + E(T.y + 0.72 * A) + '" font-size="' + E(2 * A) + '" font-family="Arial, Helvetica, sans-serif" text-anchor="middle" fill="' + (Y ? "#ffffff" : "#14233B") + '">' + T.n + "</text>"; }
else if (T.k === "texto") {
if (T.deitado) { P += I(T.x, T.y, T.t, 2.2, "#111111", ' font-weight="bold" transform="rotate(-90 ' + E(T.x) + " " + E(T.y) + ')" dy="' + E(0.8 * A) + '"'); return; }
var Z = T.cl === "nome" ? 3.2 : 1.9, _ = T.t.split(", "); if (Math.max.apply(null, _.map(function ($) { return $.length; })) * Z * 0.6 * A > T.larg) return;
_.forEach(function ($, aa) { P += I(T.x, T.y + ((T.cl === "nome" ? 1.1 : 0.7) + (aa - (_.length - 1) / 2) * Z * 1.3) * A, $, Z, T.cl === "nome" ? "#111111" : "#d42a20", T.cl === "nome" ? ' font-weight="bold"' : ""); });
}
});
var S = ""; O.sort().forEach(function (T) { S += '<path class="d2-alv-' + (T.charAt(0) === "2" ? "peca" : T.slice(1)) + '" d="' + N[T].d + '" ' + N[T].at + "/>"; });
Object.keys(Q).forEach(function (T) { S += '<path class="d2-alv-ferro" d="' + Q[T] + '" fill="none" stroke="#d42a20" stroke-width="' + F(+T) + '" ' + B + "/>"; });
return '<g class="d2-alv-parede" data-alv="' + j(L.id) + '" data-alv-tipo="' + (M ? "corte" : "frente") + '">' + S + P + "</g>";
}
function K(L, M) { return L.length ? '<g class="d2-alv-montagem" style="pointer-events:none">' + L.map(function (N) { return J(N, M); }).join("") + "</g>" : ""; }
return { frente: K(y.frente, false), corte: K(y.corte, true) };
}
function u(y, z) {
var A = z.k, B = z.ns || "", C = z.px || 3.7795, D = d(), E = 0, F = 0, G = Math.max(z.w, 60 * A), H = "", I = [], J = {}, K = 0;
y.frente.concat(y.corte).forEach(function (M) { M.itens.forEach(function (N) { J[N.k] = 1; }); });
D.ORDEM.forEach(function (M) { if (y.tipos[M]) I.push({ t: D.nomePeca(M, y.tipos[M]), c: D.CORES[M].cor, o: D.CORES[M].op, m: D.CORES[M].marca }); });
if (J.viga) I.push({ t: "Viga de concreto", c: "#9aa3ad", o: 0.75 });
if (J.graute) I.push({ t: "Graute", c: "#4a4a4a", o: 0.5 }); if (J.ferro || J.bola) I.push({ t: "Ferro", l: 1 });
if (J.visita) I.push({ t: "Boca de visita", c: "#f07d00", o: 0.9 }); if (J.tela) I.push({ t: "Tela de amarração", c: "#B0127B", o: 1 }); if (J.outra) I.push({ t: "Bloco da outra parede", c: "#c9c9c9", o: 0.7 });
function L(M) { return Math.round(M * 100000) / 100000; }
I.forEach(function (M) {
var N = (8 + M.t.length * 2.3 * 0.56 + 5) * A; if (E > 0 && E + N > G) { E = 0; F += 5 * A; } var O = z.x + E, P = z.y + F;
if (M.l) H += '<path d="M' + L(O) + " " + L(P + 1.5 * A) + "h" + L(6 * A) + '" stroke="#d42a20" stroke-width="' + L(0.5 * C) + '" ' + B + "/>";
else H += '<rect x="' + L(O) + '" y="' + L(P) + '" width="' + L(6 * A) + '" height="' + L(3 * A) + '" fill="' + M.c + '" fill-opacity="' + M.o + '" stroke="#111111" stroke-width="' + L(0.18 * C) + '" ' + B + ' style="stroke:var(--d2-tinta,#111111)"/>' +
(M.m ? '<path d="' + (M.m !== "\\" ? "M" + L(O) + " " + L(P + 3 * A) + "L" + L(O + 6 * A) + " " + L(P) : "") + (M.m !== "/" ? "M" + L(O) + " " + L(P) + "L" + L(O + 6 * A) + " " + L(P + 3 * A) : "") + '" stroke="#111111" stroke-width="' + L(0.13 * C) + '" ' + B + ' style="stroke:var(--d2-tinta,#111111)"/>' : "");
H += '<text x="' + L(O + 7.5 * A) + '" y="' + L(P + 2.3 * A) + '" font-size="' + L(2.3 * A) + '" font-family="Arial, Helvetica, sans-serif" fill="#111111" style="fill:var(--d2-tinta,#111111)">' + j(M.t) + "</text>";
E += N; K = Math.max(K, E);
});
return { svg: I.length ? '<g class="d2-alv-legenda">' + H + "</g>" : "", h: I.length ? F + 5 * A : 0, w: K };
}
function v(y, z, A) {
if (!z || z.tipo !== "corte") return false;
return g(y).some(function (B) {
if (!B || B.tipo !== "parede" || B.arco || !(B.graute && B.graute.ativo) || (A && A(B.id))) return false; var C = h(B.rotY, 0);
return n({ c: B, l: h(B.espessura, 0.14), f: { cx: h(B.cx, 0), cz: h(B.cz, 0), co: Math.cos(C), si: Math.sin(C), L: h(B.comprimento, 0) } }, z).tipo !== "fora";
});
}
function w(y, z) {
var A = h(y.rotY, 0), B = Math.cos(A), C = Math.sin(A), D = h(y.comprimento, 0), E = h(y.espessura, 0.14), F = h(y.altura, 0), G = 0.6, H = { "1": 0, "-1": 0 };
g(z).forEach(function (O) {
if (!O || O.tipo !== "parede" || O.id === y.id || Math.abs(h(O.cy, 0) - h(y.cy, 0)) > F / 2) return;
var P = h(O.rotY, 0), Q = h(O.comprimento, 0) / 2, R = Math.cos(P) * Q, S = -Math.sin(P) * Q;
[[O.cx - R, O.cz - S], [O.cx + R, O.cz + S]].forEach(function (T) { var U = T[0] - y.cx, V = T[1] - y.cz, W = U * B - V * C, X = U * C + V * B; if (Math.abs(W) < D / 2 + E && Math.abs(X) > E) H[X > 0 ? "1" : "-1"] += 1; });
});
var I = H["1"] <= H["-1"] ? 1 : -1, J = I * (E / 2 + 0.01), K = D / 2 + G;
var L = [y.cx - K * B * I + J * C, y.cz + K * C * I + J * B], M = [y.cx + K * B * I + J * C, y.cz - K * C * I + J * B], N = h(y.cy, 0) - F / 2;
return { linha: { ax: i(L[0]), az: i(L[1]), bx: i(M[0]), bz: i(M[1]), inv: false, prof: i(E + 0.03) }, recorte: { ativo: true, visivel: false, x0: 0, y0: i(-(N + F + 0.35)), x1: i(2 * K), y1: i(-(N - 0.35)) }, lado: I };
}
var x = { montar: r, svg: t, legenda: u, tem: v, linhaDaParede: w, _menos: l, _situar: n };
a.AlvCorte = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
