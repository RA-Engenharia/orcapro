/*RA:82f75c7173efb542c216a9c4ca0d27a2:494e8c88967e2d1cd7476f5136d37a20*/
(function (a) {
"use strict";
var b = a.EsquadriaReal || (typeof require === "function" ? require("./esquadriareal.js") : null);
if (!b) return;
var c = b._int, d = b.PECAS;
var e = c.nova, f = c.caixa, g = c.quadro, h = c.prisma, i = c.torno, j = c.tubo, k = c.solido, l = c.n, m = c.sinal, n = c.txtMat, o = c.simnao;
var p = c.CROMADO, q = c.BORRACHA, r = "Borda do vidro";
function s(T, U, V) { T.l.push(U[0], U[1], U[2], V[0], V[1], V[2]); }
function t(T, U, V, W) { return { x0: T, x1: U, y0: V, y1: W }; }
function u(T, U, V, W, X) { X = X || 0.0008; return [[T, V + X], [T + X, V], [U - X, V], [U, V + X], [U, W - X], [U - X, W], [T + X, W], [T, W - X]]; }
function v(T, U, V, W, X, Y) { c.palhetas(T, U, V, W, X - 0.005, Y, 0.036, 0.009); }
function w(T, U, V, W, X, Y) { if (Y.f.length) T.push(k("s" + U, "Fundo " + V, W, X, Y, { trato: "fresta" })); }
function x(T, U, V, W, X) { g(T, t(U.x0 + V, U.x1 - V, U.y0 + V, U.y1 - V), u(0, V, W - X / 2, W + X / 2, 0.0016), 4); }
function y(T, U, V, W, X) {
var Y = 0.0022;
f(T, V.x0 + Y, V.x1 - Y, V.y0 + Y, V.y1 - Y, W - X / 2, W + X / 2, 0, true);
g(U, t(V.x0 + Y, V.x1 - Y, V.y0 + Y, V.y1 - Y), [[0, W - X / 2], [Y, W - X / 2], [Y, W + X / 2], [0, W + X / 2]], 4, { semLinha: true });
[W - X / 2, W + X / 2].forEach(function (Z) {
s(T, [V.x0, V.y0, Z], [V.x1, V.y0, Z]); s(T, [V.x1, V.y0, Z], [V.x1, V.y1, Z]); s(T, [V.x1, V.y1, Z], [V.x0, V.y1, Z]); s(T, [V.x0, V.y1, Z], [V.x0, V.y0, Z]);
});
}
function z(T, U, V, W, X, Y, Z, _) {
[[Math.max(X, Y), 1], [Math.min(X, Y), -1]].forEach(function ($) {
var aa = $[0] + $[1] * _;
i(T, [U, V, aa], "y", 1, [[0, 0], [Z - 0.0015, 0], [Z, 0.0015], [Z, W - V - 0.0015], [Z - 0.0015, W - V], [0, W - V]], 14);
s(T, [U - Z, V, aa], [U - Z, W, aa]); s(T, [U + Z, V, aa], [U + Z, W, aa]);
[V + (W - V) * 0.14, W - (W - V) * 0.14].forEach(function (ba) {
i(T, [U, ba, $[0]], "z", $[1], [[Z * 0.75, 0], [Z * 0.75, _]], 10);
i(T, [U, ba, $[0]], "z", $[1], [[0, 0], [Z * 1.25, 0], [Z * 1.25, 0.003], [Z * 0.75, 0.004]], 12);
});
});
}
function A(T, U, V, W, X, Y, Z, _) {
(T.dobras = T.dobras || []).push({ x: U, z: W + X * 0.004, s: X, m1: Y, ys: V });
V.forEach(function ($) {
i(T, [U, $ - _ / 2, W + X * 0.004], "y", 1, [[0, 0], [Z, 0], [Z, _ * 0.33], [Z * 0.88, _ * 0.33], [Z * 0.88, _ * 0.345], [Z, _ * 0.345], [Z, _ * 0.655], [Z * 0.88, _ * 0.655], [Z * 0.88, _ * 0.67], [Z, _ * 0.67], [Z, _], [0, _]], 10);
f(T, U, U + Y * 0.0022, $ - _ / 2, $ + _ / 2, W - X * 0.030, W + X * 0.002, 0, true);
});
}
function B(T, U, V, W, X) {
[[Math.max(W, X), 1], [Math.min(W, X), -1]].forEach(function (Y) {
i(T, [U, V, Y[0]], "z", Y[1], [[0, 0], [0.026, 0], [0.026, 0.004], [0.023, 0.007], [0, 0.007]], 18, 2);
i(T, [U, V + 0.004, Y[0] + Y[1] * 0.007], "z", Y[1], [[0.0082, 0], [0.0082, 0.002], [0, 0.002]], 10, 1);
f(T, U - 0.0035, U + 0.0035, V - 0.015, V + 0.002, Y[0] + Y[1] * 0.0068, Y[0] + Y[1] * 0.009, 0, true);
});
}
function C(T, U, V, W, X, Y) {
if (U.Com_pingadeira != null && !o(U.Com_pingadeira)) return;
var Z = e(); c.peitoril(Z, V, W, X, Y); T.push(k("pi", "Peitoril com pingadeira", "Granito", "", Z));
}
function D(T, U, V, W, X, Y, Z, _, $, aa, ba, ca) {
var da = e(), ea = e(), fa = e();
c.folhaVidro(da, ea, fa, X, Y, Z, _, $, ca);
T.push(k("v" + U, V + " (vidro)", ba, W, fa), k("fe" + U, "Quadro: " + V.toLowerCase(), aa, W, da), k("bo" + U, "Borracha: " + V.toLowerCase(), q, W, ea));
}
function E(T, U, V) {
var W = l(T.Largura, U ? 1.5 : 3), X = l(T.Altura, U ? 1.2 : 2.1), Y = U ? l(T.Peitoril, 1.1) : 0, Z = l(T.Marco, U ? 0.045 : 0.05), _ = l(T.Espessura_parede, 0.15);
var $ = m(T.Lado_folha), aa = m(T.Sinal_mao), ba = V === 3 ? 3 : 2, ca = U ? 0.039 : 0.048, da = ba * ca, ea = U ? 0.024 : 0.030, fa = U ? 0.004 : 0.006;
var ga = U ? Math.max(0.025, l(T.Perfil_folha, 0.03)) + 0.006 : Math.max(0.03, l(T.Perfil_folha, 0.04)), ha = W - 2 * Z, ia = ha / V, ja, ka, la = e();
var ma = n(T.Material_marco, "Alumínio"), na = n(U ? T.Material_vidro : T.Material_folha, "Vidro"), oa = U ? Y + Z - 0.010 : 0.014, pa = Y + X - Z + 0.010;
c.marcoCanais(la, t(-ha / 2, ha / 2, U ? Y + Z : 0, Y + X - Z), Z, da, ba, U ? 4 : 3);
if (!U) c.trilho(la, ha, 0, da, ba);
ka = [k(U ? "mi" : "me", U ? "Marco com trilhos" : "Marco e trilho", ma, "", la)];
if (V === 4) ja = [
{ x0: -ha / 2 - 0.010, x1: -ha / 4 + ga / 2, z: -$ * ca / 2 }, { x0: -ha / 4 - ga / 2, x1: -0.0012, z: $ * ca / 2, parte: "folha2", pega: 1 },
{ x0: 0.0012, x1: ha / 4 + ga / 2, z: $ * ca / 2, parte: "folha3", pega: -1 }, { x0: ha / 4 - ga / 2, x1: ha / 2 + 0.010, z: -$ * ca / 2 }];
else ja = [0, 1, 2].map(function (qa) {
var ra = ha / 2 - ia * qa + (qa ? ga / 2 : 0.010), sa = ha / 2 - ia * (qa + 1) - (qa < 2 ? ga / 2 : 0.010);
return { x0: Math.min(aa * ra, aa * sa), x1: Math.max(aa * ra, aa * sa), z: (qa - 1) * $ * ca, parte: qa ? "folha" + (qa + 1) : "", pega: qa === 2 ? -aa : 0 };
});
ja.forEach(function (qa, ra) {
D(ka, ra + 1, "Folha " + (ra + 1), qa.parte || "", t(qa.x0, qa.x1, oa, pa), ga, qa.z, ea, fa, ma, na, U ? null : { baixo: ga + 0.035 });
if (!qa.pega) return;
var sa = e(), ta = e(), ua = qa.pega > 0 ? qa.x1 - ga / 2 : qa.x0 + ga / 2;
if (U) { if (qa.pega > 0) c.fecho(sa, ua, Y + X / 2, qa.z + $ * ea / 2, $); }
else [1, -1].forEach(function (va) { c.concha(sa, ta, ua, 1.02, qa.z + va * ea / 2, va, 0.17); });
if (sa.f.length) ka.push(k((U ? "fc" : "pu") + (ra + 1), U ? "Fecho" : "Puxador da folha " + (ra + 1), p, qa.parte, sa));
if (ta.f.length) ka.push(k("pb" + (ra + 1), "Cavidade do puxador " + (ra + 1), q, qa.parte, ta));
});
if (U) C(ka, T, W, Y, _, -$);
return ka;
}
function F(T) {
var U = l(T.Largura, 1), V = l(T.Altura, 2.1), W = l(T.Espessura_folha, 0.045), X = l(T.Batente, 0.05), Y = l(T.Espessura_parede, 0.15), Z = m(T.Lado_folha), _ = m(T.Sinal_mao), $ = l(T.Pivo_dist, 0.15);
var aa = n(T.Material_batente, "Madeira"), ba = n(T.Material_folha, "Madeira"), ca = n(T.Material_puxador, "Metal preto"), da = e(), ea = e(), fa = e(), ga = -_ * (U / 2 - $), ha;
var ia = t(-U / 2, U / 2, 0, V), ja = l(T.Guarnicao_esp, 0.012), ka = l(T.Guarnicao_larg, X);
g(da, ia, u(0, X, -Y / 2, Y / 2, 0.001), 3, { semJunta: true });
[1, -1].forEach(function (oa) { g(da, ia, u(0.006, 0.006 + ka - 0.006, oa > 0 ? Y / 2 : -Y / 2 - ja, oa > 0 ? Y / 2 + ja : -Y / 2, 0.002), 3); });
i(fa, [ga, 0, 0], "y", 1, [[0, 0], [0.030, 0], [0.030, 0.003], [0.012, 0.004], [0.012, 0.010], [0, 0.010]], 18, 1);
i(fa, [ga, V - 0.005, 0], "y", 1, [[0, 0], [0.012, 0], [0.012, 0.005], [0, 0.005]], 14);
var la = Math.min(l(T.Puxador_alt, 1.2), V - 0.5), ma = Math.max(0.15 + la / 2, 1.05), na = _ * (U / 2 - 0.10);
z(ea, na, ma - la / 2, ma + la / 2, W / 2, -W / 2, 0.016, 0.055);
B(ea, _ * (U / 2 - 0.045), 1.0, W / 2, -W / 2);
ha = [k("be", "Batente e guarnição", aa, "", da)];
c.folhaDePau(ha, T, "fo", "Folha", ba, "folha", { x0: -U / 2 + 0.004, x1: U / 2 - 0.004, y0: 0.010, y1: V - 0.005, z0: -W / 2, z1: W / 2, fora: -Z }, Math.round(l(T.Modelo_folha, 5)));
return ha.concat([k("pv", "Pivô", p, "", fa), k("ma", "Puxador e fechadura", ca, "folha", ea)]);
}
function G(T, U) {
var V = l(T.Largura, 0.8), W = l(T.Altura, 2.1), X = l(T.Marco, 0.04), Y = l(T.Espessura_parede, 0.15), Z = l(T.Espessura_folha, 0.032), _ = m(T.Lado_folha), $ = m(T.Sinal_mao);
var aa = n(T.Material_marco, "Alumínio branco"), ba = n(T.Material_vidro, "Vidro"), ca = V - 2 * X, da = W - X, ea = _ * Y / 2, fa = _ * (Y / 2 - Z), ga = (ea + fa) / 2, ha = 0.012, ia = Y / 2 - Z - 0.003;
var ja = e(), ka = e(), la = e(), ma = e(), na = e(), oa = e(), pa = e(), qa = 0.068, ra = t(-ca / 2 + 0.003, ca / 2 - 0.003, 0.008, da - 0.004), sa, ta, ua;
var va = t(-ca / 2, ca / 2, 0, da);
g(ja, va, [[0, Y / 2], [X, Y / 2], [X, -Y / 2], [-ha, -Y / 2], [-ha, ia], [0, ia]].map(function (Ca) { return [Ca[0], Ca[1] * _]; }), 3, { semJunta: true });
[1, -1].forEach(function (Ca) { g(ja, va, u(0.004, X, Ca > 0 ? Y / 2 : -Y / 2 - 0.007, Ca > 0 ? Y / 2 + 0.007 : -Y / 2, 0.0012), 3); });
g(la, va, [[-ha, ia], [-ha + 0.006, ia], [-ha + 0.006, ia + 0.0025], [-ha, ia + 0.0025]].map(function (Ca) { return [Ca[0], Ca[1] * _]; }), 3, { semLinha: true });
if (U === "vidro") c.folhaVidro(ka, la, ma, ra, qa, ga, Z, 0.006, { baixo: 0.14 });
else {
x(ka, ra, qa, ga, Z);
var wa = 0.98, xa = ra.x0 + qa, ya = ra.x1 - qa, za = [[ra.y0 + qa + 0.055, wa - 0.05], [wa + 0.05, ra.y1 - qa]];
f(ka, xa, ya, ra.y0 + qa - 0.001, ra.y0 + qa + 0.055, ga - Z / 2 + 0.001, ga + Z / 2 - 0.001, 0.0008); f(ka, xa, ya, wa - 0.05, wa + 0.05, ga - Z / 2 + 0.001, ga + Z / 2 - 0.001, 0.0008);
za.forEach(function (Ca) {
if (U === "veneziana") { v(ka, na, t(xa, ya, Ca[0], Ca[1]), ga, Z, -_); return; }
var Da = Math.max(3, Math.round((Ca[1] - Ca[0]) / 0.10)), Ea = (Ca[1] - Ca[0]) / Da;
for (ta = 0; ta < Da; ta++) f(ka, xa, ya, Ca[0] + ta * Ea, Ca[0] + (ta + 1) * Ea, ga - 0.008, ga + 0.008, 0.0035);
});
}
ua = $ * (ca / 2 - 0.003);
c.dobradicas(oa, -ua, da, ea, _, -$);
c.macaneta(pa, ua - $ * qa / 2, 1.05, ea, fa, -$); c.testeira(pa, ua, 1.05, ea, fa, $);
sa = [k("be", "Marco e alizar", aa, "", ja), k("fo", "Folha", aa, "folha", ka)];
if (ma.f.length) sa.push(k("vf", "Vidro da folha", ba, "folha", ma));
w(sa, "fo", "da folha", aa, "folha", na);
sa.push(k("bo", "Borracha de vedação", q, "", la.f.length && U === "vidro" ? Ba(la) : la));
if (U === "vidro") { var Aa = e(); c.folhaVidro(e(), Aa, e(), ra, qa, ga, Z, 0.006, { baixo: 0.14 }); sa.push(k("bv", "Borracha do vidro", q, "folha", Aa)); }
return sa.concat([k("dob0", "Dobradiças", p, "", oa), k("ma", "Maçaneta e fechadura", p, "folha", pa)]);
function Ba() { var Ca = e(); g(Ca, va, [[-ha, ia], [-ha + 0.006, ia], [-ha + 0.006, ia + 0.0025], [-ha, ia + 0.0025]].map(function (Da) { return [Da[0], Da[1] * _]; }), 3, { semLinha: true }); return Ca; }
}
function H(T) {
var U = l(T.Largura, 0.9), V = l(T.Altura, 2.1), W = l(T.Espessura_folha, 0.035), X = l(T.Batente, 0.05), Y = l(T.Espessura_parede, 0.15), Z = m(T.Lado_folha), _ = m(T.Sinal_mao), $ = 0.05;
var aa = n(T.Material_batente, "Madeira"), ba = n(T.Material_folha, "Madeira"), ca = n(T.Material_trilho, "Metal preto"), da = e(), ea = e(), fa = e(), ga = e();
var ha = t(-U / 2, U / 2, 0, V), ia = l(T.Guarnicao_esp, 0.012), ja = l(T.Guarnicao_larg, X), ka = Y / 2 + ia + 0.010, la = ka + W, ma = V + X + 0.075, na = la - W / 2, oa = V + 0.03;
g(da, ha, u(0, X, -Y / 2, Y / 2, 0.001), 3, { semJunta: true });
[1, -1].forEach(function (xa) { g(da, ha, u(0.006, ja, xa > 0 ? Y / 2 : -Y / 2 - ia, xa > 0 ? Y / 2 + ia : -Y / 2, 0.002), 3); });
var pa = _ * (U / 2 + $ + 0.03), qa = -_ * (1.5 * U + 2 * $ + 0.03), ra, sa = [];
f(ea, pa, qa, ma - 0.020, ma + 0.020, Z * (na - 0.003), Z * (na + 0.003), 0.0008);
for (ra = 0; ra < 5; ra++) sa.push(pa + (qa - pa) * (0.04 + 0.23 * ra));
sa.forEach(function (xa) { i(ea, [xa, ma, Z * Y / 2], "z", Z, [[0.011, 0], [0.011, na - 0.003 - Y / 2]], 12); i(ea, [xa, ma, Z * (na + 0.003)], "z", Z, [[0, 0], [0.012, 0], [0.012, 0.006], [0, 0.006]], 6, 2); });
[pa - _ * 0.012, qa + _ * 0.012].forEach(function (xa) { f(ea, xa - 0.012, xa + 0.012, ma + 0.018, ma + 0.052, Z * (na - 0.010), Z * (na + 0.010), 0.002); });
[-1, 1].forEach(function (xa) {
var ya = xa * (U / 2 + $ - 0.12), za = 0.045, Aa = ma + 0.020 + za - 0.006;
i(fa, [ya, Aa, Z * (na - 0.011)], "z", Z, [[0, 0], [za + 0.006, 0], [za + 0.006, 0.006], [za, 0.007], [za, 0.015], [za + 0.006, 0.016], [za + 0.006, 0.022], [0, 0.022]], 26, 1);
f(fa, ya - 0.020, ya + 0.020, oa - 0.20, Aa + 0.018, Z * (la + 0.0004), Z * (la + 0.0064), 0.0012);
[oa - 0.17, oa - 0.07, Aa].forEach(function (Ba) { i(fa, [ya, Ba, Z * (la + 0.006)], "z", Z, [[0, 0], [0.010, 0], [0.010, 0.006], [0, 0.006]], 6, 2); });
});
var ta = _ * (U / 2 - 0.02), ua = e(), va = Z * la;
i(ga, [ta, 0.90, va + Z * 0.040], "y", 1, [[0, 0], [0.009, 0], [0.010, 0.001], [0.010, 0.299], [0.009, 0.30], [0, 0.30]], 14);
s(ga, [ta - 0.010, 0.90, va + Z * 0.040], [ta - 0.010, 1.20, va + Z * 0.040]); s(ga, [ta + 0.010, 0.90, va + Z * 0.040], [ta + 0.010, 1.20, va + Z * 0.040]);
[0.94, 1.16].forEach(function (xa) { i(ga, [ta, xa, va], "z", Z, [[0.0075, 0], [0.0075, 0.040]], 10); i(ga, [ta, xa, va], "z", Z, [[0, 0], [0.015, 0], [0.015, 0.003], [0.0075, 0.004]], 14, 1); });
c.concha(ga, ua, ta, 1.05, Z * ka, -Z, 0.17);
var wa = [k("be", "Batente e guarnição", aa, "", da)];
c.folhaDePau(wa, T, "fo", "Folha", ba, "folha", { x0: -U / 2 - $, x1: U / 2 + $, y0: 0.012, y1: oa, z0: Z * ka, z1: Z * la, fora: Z }, Math.round(l(T.Modelo_folha, 0)));
return wa.concat([k("tr", "Trilho aparente", ca, "", ea), k("ro", "Roldanas", ca, "folha", fa), k("ma", "Puxador", ca, "folha", ga), k("cb", "Cavidade do puxador", q, "folha", ua)]);
}
function I(T, U) {
var V = l(T.Largura, 0.9), W = l(T.Altura, 2.1), X = l(T.Espessura_folha, 0.010), Y = m(T.Sinal_mao), Z = l(T.Pivo_dist, 0.055), _ = 0.004, $ = [], aa = e();
var ba = n(T.Material_vidro, "Vidro temperado"), ca = n(T.Material_ferragem, p), da = 0.010, ea = W - 0.006;
var fa = U === 2 ? [{ h: -1, x0: -V / 2 + _, x1: -0.002, parte: "folha_e", t: " esquerda" }, { h: 1, x0: 0.002, x1: V / 2 - _, parte: "folha_d", t: " direita" }] : [{ h: -Y, x0: -V / 2 + _, x1: V / 2 - _, parte: "folha", t: "" }];
fa.forEach(function (ga, ha) {
var ia = e(), ja = e(), ka = e(), la = e(), ma = ga.h < 0 ? ga.x0 : ga.x1, na = ga.h < 0 ? ga.x1 : ga.x0, oa = -ga.h;
y(ia, ja, t(ga.x0, ga.x1, da, ea), 0, X);
[[da - 0.004, da + 0.050], [ea - 0.050, ea + 0.004]].forEach(function (pa) { f(ka, ma, ma + oa * 0.165, pa[0], pa[1], -0.016, 0.016, 0.002); });
i(ka, [ga.h * (V / 2 - Z), 0, 0], "y", 1, [[0, 0], [0.011, 0], [0.011, 0.008], [0, 0.008]], 12);
f(ka, na, na - oa * 0.085, 0.955, 1.045, -0.014, 0.014, 0.002);
B(la, na - oa * 0.045, 1.0, 0.014, -0.014);
z(la, na - oa * 0.150, 0.80, 1.25, X / 2, -X / 2, 0.0125, 0.045);
f(aa, ga.h * V / 2, ga.h * V / 2 - ga.h * 0.30, 0, 0.002, -0.052, 0.052, 0.0008);
$.push(k("v" + (ha + 1), "Vidro da folha" + ga.t, ba, ga.parte, ia), k("bv" + (ha + 1), "Borda do vidro" + ga.t, r, ga.parte, ja), k("fg" + (ha + 1), "Ferragens da folha" + ga.t, ca, ga.parte, ka), k("ma" + (ha + 1), "Puxador e fechadura" + ga.t, ca, ga.parte, la));
});
$.push(k("mo", "Mola de piso", ca, "", aa));
return $;
}
function J(T, U) {
var V = l(T.Largura, 0.9), W = l(T.Altura, 2.1), X = l(T.Espessura_folha, 0.05), Y = l(T.Batente, 0.05), Z = l(T.Espessura_parede, 0.15), _ = U === 2 ? (o(T.Abre_para_fora) ? 1 : -1) : m(T.Lado_folha), $ = m(T.Sinal_mao);
var aa = n(T.Material_batente, "Aço pintado cinza"), ba = n(T.Material_folha, "Aço pintado cinza"), ca = _ * Z / 2, da = _ * (Z / 2 - X), ea = e(), fa = e(), ga, ha = t(-V / 2, V / 2, 0, W), ia = 0.018, ja = Z / 2 - X - 0.004;
g(ea, ha, [[0, Z / 2 + 0.002], [Y, Z / 2 + 0.002], [Y, -Z / 2 - 0.002], [-ia, -Z / 2 - 0.002], [-ia, ja], [0, ja]].map(function (la) { return [la[0], la[1] * _]; }), 3, { semJunta: true });
ga = [k("be", "Batente de chapa", aa, "", ea)];
var ka = U === 2 ? [{ h: -1, x0: -V / 2 + 0.004, x1: -0.002, parte: "folha_e", t: " esquerda", i: "e" }, { h: 1, x0: 0.002, x1: V / 2 - 0.004, parte: "folha_d", t: " direita", i: "d" }] : [{ h: -$, x0: -V / 2 + 0.004, x1: V / 2 - 0.004, parte: "folha", t: "", i: "o" }];
ka.forEach(function (la) {
var ma = e(), na = e(), oa = la.h < 0 ? la.x1 : la.x0, pa = la.h < 0 ? la.x0 : la.x1, qa = -la.h, ra = la.x1 - la.x0;
f(ma, la.x0, la.x1, 0.008, W - 0.004, ca, da, 0.0025);
if (U === 2 && la.h < 0) f(ma, -0.028, 0.028, 0.008, W - 0.004, ca, ca + _ * 0.004, 0.001);
A(fa, pa, [0.25, W / 2, W - 0.25], ca, _, la.h, 0.010, 0.13);
if (o(T.Barra_antipanico)) {
var sa = da - _ * 0.052, ta = 1.0;
f(na, oa - qa * 0.03, oa - qa * 0.075, ta - 0.10, ta + 0.10, da, da - _ * 0.045, 0.004);
f(na, pa + qa * 0.05, pa + qa * 0.095, ta - 0.045, ta + 0.045, da, da - _ * 0.045, 0.004);
j(na, [[oa - qa * 0.052, ta, da - _ * 0.030], [oa - qa * 0.060, ta, sa], [oa - qa * 0.085, ta, sa - _ * 0.012], [pa + qa * 0.105, ta, sa - _ * 0.012], [pa + qa * 0.082, ta, sa], [pa + qa * 0.072, ta, da - _ * 0.030]], 0.0125, 0.0125, 12);
s(na, [oa - qa * 0.085, ta + 0.0125, sa - _ * 0.012], [pa + qa * 0.105, ta + 0.0125, sa - _ * 0.012]); s(na, [oa - qa * 0.085, ta - 0.0125, sa - _ * 0.012], [pa + qa * 0.105, ta - 0.0125, sa - _ * 0.012]);
if (U === 1 || la.h > 0) K(na, oa - qa * 0.075, 1.0, ca, _, -qa);
} else c.macaneta(na, oa - qa * 0.075, 1.05, ca, da, -qa);
ga.push(k("f" + la.i, "Folha" + la.t, ba, la.parte, ma), k("ma" + la.i, (o(T.Barra_antipanico) ? "Barra antipânico" : "Maçaneta") + la.t, o(T.Barra_antipanico) ? "Metal cromado" : p, la.parte, na));
});
ga.push(k("dob0", "Dobradiças", p, "", fa));
return ga;
}
function K(T, U, V, W, X, Y) {
var Z = 0.026;
i(T, [U, V, W], "z", X, [[0, 0], [Z, 0], [Z, 0.005], [Z - 0.003, 0.008], [0, 0.008]], 20, 2);
i(T, [U, V, W + X * 0.008], "z", X, [[0.0095, 0], [0.0085, 0.028]], 10);
j(T, [[U - Y * 0.010, V, W + X * 0.044], [U + Y * 0.004, V, W + X * 0.045], [U + Y * 0.060, V, W + X * 0.047], [U + Y * 0.112, V, W + X * 0.045], [U + Y * 0.124, V, W + X * 0.041]], 0.0065, 0.0095, 8);
}
function L(T) {
var U = l(T.Largura, 1.2), V = l(T.Altura, 1), W = l(T.Peitoril, 1.1), X = l(T.Marco, 0.045), Y = l(T.Espessura_parede, 0.15), Z = Math.max(0.025, l(T.Perfil_folha, 0.03)) + 0.008, _ = -m(T.Lado_folha), $ = m(T.Sinal_mao);
var aa = 0.036, ba = 3 * aa, ca = 0.024, da = U - 2 * X, ea = e(), fa = n(T.Material_marco, "Alumínio branco"), ga = n(T.Material_vidro, "Vidro"), ha = W + X - 0.010, ia = W + V - X + 0.010, ja;
c.marcoCanais(ea, t(-da / 2, da / 2, W + X, W + V - X), X, ba, 3, 4);
ja = [k("mi", "Marco com trilhos", fa, "", ea)];
function ka(ma) { var na = ma * (da / 2 + 0.010), oa = -ma * Z / 2; return t(Math.min(na, oa), Math.max(na, oa), ha, ia); }
D(ja, 1, "Folha 1", "folha1", ka(-$), Z, -_ * aa, ca, 0.004, fa, ga);
[[2, "Folha 2 (veneziana)", "folha2", ka(-$), 0], [3, "Folha 3 (veneziana parada)", "", ka($), _ * aa]].forEach(function (ma) {
var na = e(), oa = e(), pa = ma[3];
x(na, pa, Z, ma[4], ca); v(na, oa, t(pa.x0 + Z, pa.x1 - Z, pa.y0 + Z, pa.y1 - Z), ma[4], ca, _);
ja.push(k("v" + ma[0], ma[1], fa, ma[2], na)); w(ja, "v" + ma[0], "da folha " + ma[0], fa, ma[2], oa);
});
var la = e(); c.fecho(la, -$ * (da / 2 + 0.010 - Z / 2 - 0.004), W + V / 2, -_ * (aa + ca / 2), -_); ja.push(k("fc", "Fecho", p, "folha1", la));
C(ja, T, U, W, Y, _);
return ja;
}
function M(T) {
var U = l(T.Largura, 1.2), V = l(T.Altura, 1.2), W = l(T.Peitoril, 1.1), X = l(T.Marco, 0.045), Y = l(T.Espessura_parede, 0.15), Z = Math.max(0.025, l(T.Perfil_folha, 0.03)) + 0.006, _ = m(T.Lado_folha), $ = -_, aa = m(T.Sinal_mao), ba = l(T.Caixa_persiana, 0.17);
var ca = 0.039, da = 3 * ca, ea = 0.024, fa = U - 2 * X, ga = W + V - ba, ha = e(), ia = n(T.Material_marco, "Alumínio branco"), ja = n(T.Material_vidro, "Vidro"), ka = n(T.Material_persiana, ia), la;
c.marcoCanais(ha, t(-fa / 2, fa / 2, W + X, ga), X, da, 3, 4);
var ma = e(); f(ma, -U / 2, U / 2, ga + X - 0.001, W + V, -da / 2 - 0.010, da / 2 + 0.010, 0.004);
[1, -1].forEach(function (za) { s(ma, [-U / 2 + 0.02, ga + X + 0.018, za * (da / 2 + 0.0102)], [U / 2 - 0.02, ga + X + 0.018, za * (da / 2 + 0.0102)]); });
la = [k("mi", "Marco com trilhos", ia, "", ha), k("cp", "Caixa da persiana", ia, "", ma)];
[["folha1", -aa, -$ * ca], ["", aa, 0]].forEach(function (za, Aa) {
var Ba = za[1] * (fa / 2 + 0.010), Ca = -za[1] * Z / 2;
D(la, Aa + 1, "Folha " + (Aa + 1), za[0], t(Math.min(Ba, Ca), Math.max(Ba, Ca), W + X - 0.010, ga + 0.010), Z, za[2], ea, 0.004, ia, ja);
});
var na = e(); c.fecho(na, 0, W + (V - ba) / 2, -$ * (ca + ea / 2), -$); la.push(k("fc", "Fecho", p, "folha1", na));
var oa = Math.max(0, Math.min(1, l(T.Persiana_baixada, 0.3))), pa = ga - W - X, qa = pa * oa;
if (qa > 0.05) {
var ra = e(), sa = $ * ca, ta = 0.038, ua = Math.floor((qa - 0.040) / ta), va, wa = ga - qa;
f(ra, -fa / 2 + 0.002, fa / 2 - 0.002, wa, wa + 0.042, sa - 0.006, sa + 0.006, 0.0015);
for (va = 0; va < ua + 1; va++) {
var xa = wa + 0.042 + va * ta, ya = Math.min(xa + ta, ga + 0.004); if (ya - xa < 0.004) break;
h(ra, [[xa + 0.0012, sa - $ * 0.004], [xa + 0.0012, sa + $ * 0.002], [xa + (ya - xa) * 0.3, sa + $ * 0.0050], [xa + (ya - xa) * 0.7, sa + $ * 0.0050], [ya, sa + $ * 0.002], [ya, sa - $ * 0.004]], "x", -fa / 2 + 0.002, fa / 2 - 0.002, { semLinha: true });
s(ra, [-fa / 2, xa, sa + $ * 0.002], [fa / 2, xa, sa + $ * 0.002]);
}
la.push(k("ps", "Persiana", ka, "", ra));
}
C(la, T, U, W, Y, $);
return la;
}
function N(T) {
var U = l(T.Largura, 0.8), V = l(T.Altura, 0.6), W = l(T.Peitoril, 1.5), X = l(T.Marco, 0.035), Y = l(T.Espessura_parede, 0.15), Z = Math.max(0.025, l(T.Perfil_folha, 0.035)), _ = m(T.Lado_folha), $ = 0.060, aa = 0.026, ba = _ * 0.008;
var ca = n(T.Material_marco, "Alumínio branco"), da = n(T.Material_vidro, "Vidro"), ea = e(), fa = e(), ga = e(), ha, ia = t(-U / 2 + X, U / 2 - X, W + X, W + V - X);
g(ea, ia, [[0, $ / 2], [X, $ / 2], [X, -$ / 2], [-0.010, -$ / 2], [-0.010, -0.0085], [0, -0.0085]].map(function (la) { return [la[0], la[1] * _]; }), 4);
g(fa, ia, [[-0.010, -0.0085], [-0.004, -0.0085], [-0.004, -0.0055], [-0.010, -0.0055]].map(function (la) { return [la[0], la[1] * _]; }), 4, { semLinha: true });
ha = [k("mi", "Marco", ca, "", ea), k("bm", "Borracha do marco", q, "", fa)];
D(ha, 1, "Folha", "folha", t(ia.x0 + 0.002, ia.x1 - 0.002, ia.y0 + 0.002, ia.y1 - 0.002), Z, ba, aa, 0.004, ca, da);
var ja = ba - _ * aa / 2, ka = ia.y0 + 0.002 + Z / 2;
f(ga, -0.030, 0.030, ka - 0.010, ka + 0.010, ja, ja - _ * 0.012, 0.002);
j(ga, [[0, ka, ja - _ * 0.010], [0.012, ka + 0.004, ja - _ * 0.026], [0.055, ka + 0.010, ja - _ * 0.030], [0.080, ka + 0.012, ja - _ * 0.028]], 0.0045, 0.007, 8);
ha.push(k("fc", "Fecho", p, "folha", ga));
C(ha, T, U, W, Y, _);
return ha;
}
function O(T) {
var U = l(T.Largura, 1), V = l(T.Altura, 1), W = l(T.Peitoril, 1.1), X = l(T.Marco, 0.035), Y = l(T.Espessura_parede, 0.15), Z = 0.050, _ = 0.006, $ = -m(T.Lado_folha), aa = n(T.Material_marco, "Alumínio preto"), ba = e(), ca = e(), da = e(), ea;
var fa = t(-U / 2 + X, U / 2 - X, W + X, W + V - X), ga = 0.0025, ha = 0.014;
g(ba, fa, u(0, X, -Z / 2, Z / 2, 0.0012), 4);
[1, -1].forEach(function (ia) {
g(ba, t(fa.x0 + ha, fa.x1 - ha, fa.y0 + ha, fa.y1 - ha), [[0.001, ia * (_ / 2 + 0.003)], [ha, ia * (_ / 2 + 0.003)], [ha, ia * 0.018], [0.004, ia * 0.018], [0, ia * 0.013]], 4);
g(ca, t(fa.x0 + ha, fa.x1 - ha, fa.y0 + ha, fa.y1 - ha), [[-ga, ia * _ / 2], [0.004, ia * _ / 2], [0.004, ia * (_ / 2 + 0.003)], [-ga * 0.4, ia * (_ / 2 + 0.003)]], 4, { semLinha: true });
});
f(da, fa.x0, fa.x1, fa.y0, fa.y1, -_ / 2, _ / 2, 0, true);
ea = [k("mi", "Marco", aa, "", ba), k("v1", "Vidro fixo", n(T.Material_vidro, "Vidro"), "", da), k("bo", "Borracha do vidro", q, "", ca)];
if (W > 0.05) C(ea, T, U, W, Y, $);
return ea;
}
function P(T) {
var U = l(T.Largura, 1.2), V = l(T.Altura, 1.2), W = l(T.Peitoril, 1), X = l(T.Batente, 0.045), Y = l(T.Espessura_parede, 0.15), Z = l(T.Espessura_folha, 0.035), _ = m(T.Lado_folha), $ = Math.round(l(T.Modelo_folha, 3));
var aa = n(T.Material_batente, "Madeira"), ba = n(T.Material_folha, "Madeira"), ca = n(T.Material_vidro, "Vidro"), da = U - 2 * X, ea = _ * Y / 2, fa = _ * (Y / 2 - Z), ga = 0.012, ha = Y / 2 - Z - 0.003, ia = e(), ja = e(), ka;
var la = t(-da / 2, da / 2, W + X, W + V - X);
g(ia, la, [[0, Y / 2], [X, Y / 2], [X, -Y / 2], [-ga, -Y / 2], [-ga, ha], [0, ha]].map(function (ma) { return [ma[0], ma[1] * _]; }), 4, { semJunta: true });
[1, -1].forEach(function (ma) { g(ia, la, [[0.006, Y / 2], [X, Y / 2], [X, Y / 2 + 0.009], [X - 0.004, Y / 2 + 0.012], [0.018, Y / 2 + 0.012], [0.008, Y / 2 + 0.006], [0.006, Y / 2 + 0.004]].map(function (na) { return [na[0], na[1] * ma]; }), 4); });
ka = [k("mi", "Batente e guarnição", aa, "", ia)];
[["1", "esquerda", "folha_e", -1, -da / 2 + 0.003, -0.0015], ["2", "direita", "folha_d", 1, 0.0015, da / 2 - 0.003]].forEach(function (ma) {
var na = e(), oa = e(), pa = e(), qa = { x0: ma[4], x1: ma[5], y0: la.y0 + 0.003, y1: la.y1 - 0.003, z0: ea, z1: fa, fora: _ };
function ra(ta) { if (ma[3] < 0) f(ta, -0.016, 0.016, qa.y0, qa.y1, ea, ea + _ * 0.008, 0.002); }
A(ja, ma[3] * (da / 2 - 0.003), [qa.y0 + 0.16, qa.y1 - 0.16], ea, _, ma[3], 0.006, 0.075);
if ($ === 4) c.folhaDePau(ka, T, "f" + ma[0], "Folha " + ma[1], ba, ma[2], qa, 4, ra);
else { Q(na, oa, qa); ra(na); ka.push(k("f" + ma[0], "Folha " + ma[1], ba, ma[2], na), k("v" + ma[0], "Vidro da folha " + ma[1], ca, ma[2], oa)); }
if (ma[3] > 0) {
var sa = (qa.y0 + qa.y1) / 2;
f(pa, 0.010, 0.034, sa - 0.045, sa + 0.045, fa, fa - _ * 0.004, 0.001); i(pa, [0.022, sa - 0.040, fa - _ * 0.009], "y", 1, [[0, 0], [0.005, 0], [0.005, 0.080], [0, 0.080]], 10); i(pa, [0.022, sa + 0.010, fa - _ * 0.009], "z", -_, [[0.004, 0], [0.004, 0.016], [0.006, 0.017], [0.006, 0.022], [0, 0.022]], 10);
ka.push(k("fc", "Tarjeta", p, ma[2], pa));
}
});
ka.push(k("dob0", "Dobradiças", p, "", ja));
C(ka, T, U, W, Y, _);
return ka;
}
function Q(T, U, V) {
var W = V.x0, X = V.x1, Y = Math.min(V.z0, V.z1), Z = Math.max(V.z0, V.z1), _ = (Y + Z) / 2, $ = 0.055, aa = 0.075, ba = W + $, ca = X - $, da = V.y0 + aa, ea = V.y1 - $, fa = 0.0015, ga;
f(T, W, ba, V.y0, V.y1, Y, Z, fa); f(T, ca, X, V.y0, V.y1, Y, Z, fa); f(T, ba, ca, V.y0, da, Y, Z, fa); f(T, ba, ca, ea, V.y1, Y, Z, fa);
var ha = ca - ba > 0.30 ? 2 : 1, ia = Math.max(2, Math.round((ea - da) / ((ca - ba) / ha * 1.25))), ja = 0.011;
for (ga = 1; ga < ha; ga++) f(T, ba + (ca - ba) * ga / ha - ja, ba + (ca - ba) * ga / ha + ja, da, ea, _ - 0.013, _ + 0.013, 0.003);
for (ga = 1; ga < ia; ga++) f(T, ba, ca, da + (ea - da) * ga / ia - ja, da + (ea - da) * ga / ia + ja, _ - 0.0128, _ + 0.0128, 0.003);
f(U, ba, ca, da, ea, _ - 0.002, _ + 0.002, 0, true);
}
function R(T, U) {
var V = l(T.Largura, 1.2), W = l(T.Altura, 1), X = l(T.Peitoril, 1.1), Y = l(T.Espessura_parede, 0.15), Z = l(T.Espessura_vidro, 0.008), _ = m(T.Lado_folha), $ = m(T.Sinal_mao), aa = 0.052, ba = 0.012, ca = 0.045, da = 0.024, ea = 0.020;
var fa = n(T.Material_marco, "Alumínio"), ga = n(T.Material_vidro, "Vidro temperado"), ha = n(T.Material_ferragem, p), ia = e(), ja, ka = X + 0.012, la = X + W - ca + 0.018, ma, na = V - 2 * ea;
h(ia, [[X + W, -aa / 2], [X + W, aa / 2], [X + W - ca, aa / 2], [X + W - ca, aa / 2 - 0.003], [X + W - 0.008, aa / 2 - 0.003], [X + W - 0.008, -aa / 2 + 0.003], [X + W - ca, -aa / 2 + 0.003], [X + W - ca, -aa / 2]], "x", -V / 2, V / 2);
h(ia, [[X, aa / 2], [X, -aa / 2], [X + da, -aa / 2], [X + da, -aa / 2 + 0.003], [X + 0.006, -aa / 2 + 0.003], [X + 0.006, -0.002], [X + da, -0.002], [X + da, 0.002], [X + 0.006, 0.002], [X + 0.006, aa / 2 - 0.003], [X + da, aa / 2 - 0.003], [X + da, aa / 2]], "x", -V / 2, V / 2);
[-1, 1].forEach(function (oa) { f(ia, oa * V / 2, oa * (V / 2 - 0.004), X + da, X + W - ca, -aa / 2, aa / 2, 0.0008); [-1, 1].forEach(function (pa) { f(ia, oa * (V / 2 - 0.004), oa * (V / 2 - ea), X + da, X + W - ca, pa * aa / 2, pa * (aa / 2 - 0.003), 0.0006); }); });
ja = [k("mi", "Trilhos e perfis", fa, "", ia)];
if (U === 4) ma = [{ x0: -V / 2 + 0.006, x1: -na / 4 + 0.025, z: -_ * ba }, { x0: -na / 4 - 0.025, x1: -0.0015, z: _ * ba, parte: "folha2", pega: 1 }, { x0: 0.0015, x1: na / 4 + 0.025, z: _ * ba, parte: "folha3", pega: -1 }, { x0: na / 4 - 0.025, x1: V / 2 - 0.006, z: -_ * ba }];
else ma = [{ q: -$, z: _ * ba, parte: "folha1", pega: -$ }, { q: $, z: -_ * ba }].map(function (oa) { var pa = oa.q * (V / 2 - 0.006), qa = -oa.q * 0.025; oa.x0 = Math.min(pa, qa); oa.x1 = Math.max(pa, qa); return oa; });
ma.forEach(function (oa, pa) {
var qa = e(), ra = e(), sa = e(), ta = oa.parte || "";
y(qa, ra, t(oa.x0, oa.x1, ka, la), oa.z, Z);
ja.push(k("v" + (pa + 1), "Folha " + (pa + 1) + " (vidro)", ga, ta, qa), k("bv" + (pa + 1), "Borda da folha " + (pa + 1), r, ta, ra));
if (!oa.pega) return;
var ua = oa.pega > 0 ? oa.x1 : oa.x0, va = -oa.pega, wa = X + W / 2;
[1, -1].forEach(function (xa) { var ya = oa.z + xa * Z / 2; f(sa, ua + va * 0.002, ua + va * 0.042, wa - 0.030, wa + 0.030, ya, ya + xa * 0.008, 0.002); i(sa, [ua + va * 0.022, wa, ya + xa * 0.008], "z", xa, [[0, 0], [0.008, 0], [0.008, 0.003], [0, 0.003]], 12, 1); });
ja.push(k("fc" + (pa + 1), "Fecho da folha " + (pa + 1), ha, ta, sa));
});
C(ja, T, V, X, Y, -_);
return ja;
}
d["ra-porta-pivotante"] = F;
d["ra-porta-aluminio-vidro"] = function (T) { return G(T, "vidro"); };
d["ra-porta-aluminio-veneziana"] = function (T) { return G(T, "veneziana"); };
d["ra-porta-aluminio-lambril"] = function (T) { return G(T, "lambril"); };
d["ra-porta-correr-3f"] = function (T) { return E(T, false, 3); };
d["ra-porta-correr-4f"] = function (T) { return E(T, false, 4); };
d["ra-porta-correr-aparente"] = H;
d["ra-porta-vidro-temperado"] = function (T) { return I(T, 1); };
d["ra-porta-vidro-temperado-2f"] = function (T) { return I(T, 2); };
d["ra-porta-corta-fogo"] = function (T) { return J(T, 1); };
d["ra-porta-corta-fogo-2f"] = function (T) { return J(T, 2); };
d["ra-janela-correr-4f"] = function (T) { return E(T, true, 4); };
d["ra-janela-veneziana"] = L;
d["ra-janela-integrada"] = M;
d["ra-janela-maxim-ar"] = N;
d["ra-janela-vidro-fixo"] = O;
d["ra-janela-abrir-madeira"] = P;
d["ra-janela-temperado-2f"] = function (T) { return R(T, 2); };
d["ra-janela-temperado-4f"] = function (T) { return R(T, 4); };
var S = { IDS: ["ra-porta-pivotante", "ra-porta-aluminio-vidro", "ra-porta-aluminio-veneziana", "ra-porta-aluminio-lambril", "ra-porta-correr-3f", "ra-porta-correr-4f", "ra-porta-correr-aparente", "ra-porta-vidro-temperado", "ra-porta-vidro-temperado-2f",
"ra-porta-corta-fogo", "ra-porta-corta-fogo-2f", "ra-janela-correr-4f", "ra-janela-veneziana", "ra-janela-integrada", "ra-janela-maxim-ar", "ra-janela-vidro-fixo", "ra-janela-abrir-madeira", "ra-janela-temperado-2f", "ra-janela-temperado-4f"] };
a.EsquadriaModelos = S;
if (typeof module !== "undefined" && module.exports) module.exports = S;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
