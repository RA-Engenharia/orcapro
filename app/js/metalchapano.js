/*RA:f9829f3bb519ea8aeacb9b21aeb2a2a9:f7192b537c3a5ad9ce775d020e589dba*/
(function (a) {
"use strict";
var b = 485, c = 1.35, d = 1.10, e = 1.35, f = { fy: 250, fu: 400, id: "ASTM A36 (chapa)" }, g = 20, h = 300, i = 800, j = Math.tan(Math.PI / 6);
function k(w) { return Array.isArray(w) ? w : []; }
function l(w, x) { var y = +w; return isFinite(y) ? y : x; }
function m(w, x) { return (Math.round(w * Math.pow(10, x)) / Math.pow(10, x)).toFixed(x).replace(".", ","); }
function n(w, x) { return [w[0] - x[0], w[1] - x[1], w[2] - x[2]]; }
function o(w) { var x = Math.sqrt(w[0] * w[0] + w[1] * w[1] + w[2] * w[2]) || 1; return [w[0] / x, w[1] / x, w[2] / x]; }
function p(w, x) { return w[0] * x[0] + w[1] * x[1] + w[2] * x[2]; }
function q(w) { return w <= 6.35 ? 3 : w <= 12.5 ? 5 : w <= 19 ? 6 : 8; }
function r(w) { return w <= 1.5 ? Math.pow(0.658, w * w) : 0.877 / (w * w); }
function s(w, x) {
var y = (w.analise && w.analise.combinacoes) || {}, z = 0, A = 0, B = false;
Object.keys(y).forEach(function (E) {
if (/^caso_/.test(E) || /ELS|serv|freq|qp|rara/i.test(E)) return;
var F = y[E]; if (!F || !F.barras) return;
k(x.segs).forEach(function (G) { var H = F.barras[G]; if (!H || H.inativa) return; k(H.estacoes).forEach(function (I) { var J = l(I.N, 0); B = true; if (J > z) z = J; if (-J > A) A = -J; }); });
});
if (!B) { var C = w.membros && w.membros[x.id] && w.membros[x.id].pior, D = l(C && C.N, 0); if (D > 0) z = D; else A = -D; }
return { Nt: z, Nc: A, N: Math.max(z, A) };
}
function t(w, x, y, z, A, B) {
var C = w.e, D = Math.max(q(Math.min(w.t, C)), Math.min(Math.floor(w.t), 6)); if (D > w.t) D = Math.max(3, Math.floor(w.t));
var E = 0.6 * b * 0.707 * D / c, F = 0.6 * B.fy * w.t / d, G = 0.6 * f.fy * C / d;
var H = Math.min(4 * E, 4 * F, 2 * G), I = Math.max(40, 4 * D, Math.ceil(x * 1000 / H / 10) * 10), J = true, K = "";
function L(Z) { return Math.max(0.6, Math.min(0.9, 1 - w.xc / Z)); }
var M = function (Z) { return L(Z) * w.A * B.fu / e / 1000; };
while (y > 0 && M(I) < y && I < h) I += 10;
var N = [];
function O(Z, _, $, aa, ba) { var ca = $ > 0 ? aa / $ : (aa > 0 ? Infinity : 0); N.push({ nome: Z, item: _, resistencia: Math.round($ * 10) / 10, solicitante: Math.round(aa * 10) / 10, razao: ca, formula: ba }); }
O("Solda de filete (4 × " + D + " mm × " + I + " mm)", "NBR 8800 6.2.5", H * I / 1000, x, "mín(4·0,6·fw·0,707·dw; 4·0,6·fy·t/γa1; 2·0,6·fy,ch·tg/γa1)·Lw");
if (y > 0) O("Ruptura da seção líquida (Ct = " + m(L(I), 2) + ")", "NBR 8800 5.2.5", M(I), y, "Ct·Ag·fu/γa2, Ct = 1 − xc/Lw");
var P = w.a + 2 * I * j;
if (y > 0) O("Chapa — escoamento na seção de Whitmore (bw = " + m(P, 0) + " mm)", "Whitmore / NBR 8800 5.2.2", P * C * f.fy / d / 1000, y, "bw·tg·fy/γa1");
if (z > 0) {
var Q = g / Math.max(0.2, Math.sin(A)), R = 0.65 * Q * Math.sqrt(12) / C, S = Math.PI * Math.PI * 200000 / (R * R), T = Math.sqrt(f.fy / S), U = r(T);
O("Chapa — compressão na faixa de Whitmore (K·L/r = " + m(R, 1) + ")", "Thornton / NBR 8800 5.3", U * P * C * f.fy / d / 1000, z, "χ·bw·tg·fy/γa1, K = 0,65, L = c0/sen θ");
}
var V = 2 * I * C, W = w.a * C, X = Math.min(0.6 * f.fu * V, 0.6 * f.fy * V) + f.fu * W;
O("Chapa — colapso por rasgamento (bloco de cisalhamento)", "NBR 8800 6.5.6", X / e / 1000, x, "(0,6·fu·Anv + fu·Ant)/γa2 ≤ (0,6·fy·Agv + fu·Ant)/γa2");
if (I > h) { J = false; K = "comprimento de solda " + I + " mm > " + h + " mm (chapa inviável)"; }
var Y = N.reduce(function (Z, _) { return !Z || _.razao > Z.razao ? _ : Z; }, null);
return { dw: D, Lw: I, bw: P, tg: C, verificacoes: N, razao: J ? Y.razao : Infinity, governante: J ? Y.nome : K };
}
function u(w) {
var x = { nos: [], n: 0, reprovados: 0, pior: null, resumo: "", pesoChapas: 0, pesoEspacadores: 0, nEspacadores: 0,
premissas: "chapa de nó ASTM A36 com a espessura da folga da 2L; eletrodo E70XX (fw 485 MPa); folga livre c0 = " + g + " mm entre a ponta da barra e a peça principal; Lw ≤ " + h + " mm; chapa ao longo da peça principal ≤ " + i + " mm" };
if (!w || !w.modelo) return x;
var y = k(w.modelo.membros), z = w.modelo.noInfo || {};
function A(E) { var F = z[E]; return F && F.P; }
function B(E) { var F = E.secao && E.secao.mm; return F && (F.forma === "2L" || F.forma === "L") ? F : null; }
function C(E, F) { var G = k(E.nos).indexOf(F); return G > 0 && G < k(E.nos).length - 1; }
var D = {};
y.forEach(function (E) {
var F = B(E); if (!F || !(E.calc && (E.calc.chapaNo || E.calc.soldaAba))) return;
var G = k(E.nos); if (G.length < 2) return;
[G[0], G[G.length - 1]].forEach(function (H, I) {
(D[H] = D[H] || { no: H, barras: [] }).barras.push({ m: E, s: F, outra: I === 0 ? G[G.length - 1] : G[0] });
});
});
Object.keys(D).forEach(function (E) {
var F = D[E], G = A(E); if (!G) return;
var H = F.barras.map(function (qa) { return qa.m.id; });
function I(qa) { var ra = k(qa.nos), sa = ra.indexOf(E), ta = A(ra[sa + 1] != null ? ra[sa + 1] : ra[sa - 1]); return ta ? o(n(ta, G)) : null; }
function J(qa, ra) { return [qa[1] * ra[2] - qa[2] * ra[1], qa[2] * ra[0] - qa[0] * ra[2], qa[0] * ra[1] - qa[1] * ra[0]]; }
var K = F.barras.map(function (qa) { var ra = A(qa.outra); return ra ? o(n(ra, G)) : null; }).filter(Boolean), L = null;
for (var M = 0; M < K.length && !L; M++) for (var N = M + 1; N < K.length && !L; N++) { var O = J(K[M], K[N]); if (Math.sqrt(p(O, O)) > 0.2) L = o(O); }
var P = y.filter(function (qa) {
if (H.indexOf(qa.id) >= 0 || k(qa.nos).indexOf(E) < 0 || (qa.calc && (qa.calc.escora || qa.calc.tercaDe))) return false;
var ra = I(qa); if (!ra) return false;
if (L) return Math.abs(p(ra, L)) < 0.3;
return Math.abs(ra[2]) < 0.3;
});
var Q = P.filter(function (qa) { return C(qa, E); })[0] || P.filter(function (qa) { var ra = qa.secao && qa.secao.mm && qa.secao.mm.forma; return ra === "frio" || ra === "U" || ra === "2L"; })[0] || null;
var R = F.barras.filter(function (qa) { return qa.s.forma === "2L"; }), S = F.barras.filter(function (qa) { return qa.s.forma === "L"; });
var T = null;
if (Q) { var U = k(Q.nos), V = U.indexOf(E), W = A(U[V + 1] != null ? U[V + 1] : U[V - 1]); if (W) T = o(n(W, G)); }
if (!T && R.length) { var X = A(R[0].outra); T = X ? o(n(X, G)) : [1, 0, 0]; }
var Y = { no: E, principal: Q ? Q.id : null, principalPerfil: Q ? Q.secao.nome : null, barras: [], razao: 0, ok: true, governante: "" };
var Z = 0, _ = 0, $ = 0, aa = 0, ba = 0;
R.forEach(function (qa) {
var ra = A(qa.outra), sa = ra ? o(n(ra, G)) : T, ta = Math.min(1, Math.abs(p(sa, T))), ua = Math.acos(ta), va = s(w, qa.m);
var wa = /banzo/i.test(String(qa.m.nome || "") + " " + String(qa.m.papelLivre || "")) && ta > 0.95;
var xa = { a: qa.s.a, t: qa.s.t, xc: qa.s.xc, A: qa.s.A / 2, e: qa.s.e }, ya = t({ a: xa.a, t: xa.t, xc: xa.xc, A: qa.s.A, e: xa.e }, va.N, va.Nt, va.Nc, Math.max(ua, 0.3), qa.m.aco || { fy: 250, fu: 400 });
ba = Math.max(ba, qa.s.e);
if (!wa || !Q) { Z += va.N * ta; _ += va.N * Math.sin(ua); $ += ya.Lw * ta + qa.s.a / Math.max(0.3, Math.sin(ua)) + g; aa = Math.max(aa, ya.Lw * Math.sin(ua) + g); }
Y.barras.push({ id: qa.m.id, perfil: qa.m.secao.nome, N: Math.round(va.N * 10) / 10, Nt: Math.round(va.Nt * 10) / 10, Nc: Math.round(va.Nc * 10) / 10, theta: Math.round(ua * 1800 / Math.PI) / 10, dw: ya.dw, Lw: ya.Lw, razao: ya.razao, governante: ya.governante, verificacoes: ya.verificacoes });
if (ya.razao > Y.razao) { Y.razao = ya.razao; Y.governante = qa.m.id + ": " + ya.governante; }
});
if (Q && R.length && (Z > 0 || _ > 0)) {
var ca = Q.secao.mm || {}, da = l(ca.t, l(ca.tf, l(ca.tw, 3))), ea = Math.max(q(Math.min(da, ba)), Math.min(Math.floor(Math.min(da, ba)), 6)); if (ea > da) ea = Math.max(3, Math.floor(da));
var fa = Math.sqrt(Z * Z + _ * _), ga = Math.min(2 * 0.6 * b * 0.707 * ea / c, 2 * 0.6 * l(Q.aco && Q.aco.fy, 250) * da / d), ha = Math.min(0.6 * f.fy * ba / d, f.fy * ba / d);
var ia = Math.max(100, Math.ceil($ / 10) * 10, Math.ceil(fa * 1000 / ga / 10) * 10, Math.ceil(Math.sqrt(Z * Z / Math.pow(0.6 * f.fy * ba / d, 2) + _ * _ / Math.pow(f.fy * ba / d, 2)) * 1000 / 10) * 10);
if (ia > i) ia = i;
var ja = 2 * 0.6 * b * 0.707 * ea / c * ia / 1000, ka = 2 * 0.6 * l(Q.aco && Q.aco.fy, 250) * da / d * ia / 1000;
var la = 0.6 * f.fy * ba * ia / d / 1000, ma = f.fy * ba * ia / d / 1000, na = Math.sqrt(Math.pow(Z / la, 2) + Math.pow(_ / ma, 2));
var oa = [{ nome: "Solda chapa → " + Q.secao.nome + " (2 × " + ea + " mm × " + ia + " mm)", item: "NBR 8800 6.2.5", resistencia: Math.round(Math.min(ja, ka) * 10) / 10, solicitante: Math.round(fa * 10) / 10, razao: fa / Math.min(ja, ka) },
{ nome: "Chapa — seção ao longo da peça principal (cisalhamento + normal)", item: "NBR 8800 5.4.3 / 5.2.2", resistencia: null, solicitante: null, razao: na }];
var pa = ca.bf > 0 && ca.bw > 0 && !(ca.a > 0) && (ca.forma === "U" || (ca.forma === "frio" && !/^(Z|Z90|Cr|L)$/.test(String(ca.tipoFrio || "U")))) && /banzo de (fora|dentro)|Banzo da coluna/i.test(String(Q.nome || "") + " " + String(Q.papelLivre || ""));
Y.chapa = { tg: ba, Lg: ia, hg: Math.round(aa + (pa ? l(ca.bf, 75) - l(ca.t, l(ca.tw, 3)) : l(ca.a, l(ca.bw, l(ca.d, 100))))), naAlmaU: pa || undefined, dwPrincipal: ea, Sx: Math.round(Z * 10) / 10, Sy: Math.round(_ * 10) / 10, verificacoes: oa };
oa.forEach(function (qa) { if (qa.razao > Y.razao) { Y.razao = qa.razao; Y.governante = qa.nome; } });
} else if (R.length) Y.chapa = { tg: ba, Lg: Math.max(100, Math.ceil($ / 10) * 10), hg: Math.round(aa + 50), verificacoes: [] };
if (Y.chapa) x.pesoChapas += 7850e-9 * Y.chapa.tg * Y.chapa.Lg * Y.chapa.hg;
S.forEach(function (qa) {
var ra = Q && Q.secao.mm, sa = s(w, qa.m), ta = A(qa.outra), ua = ta ? o(n(ta, G)) : T, va = T ? Math.acos(Math.min(1, Math.abs(p(ua, T)))) : Math.PI / 2;
if (!ra) { Y.barras.push({ id: qa.m.id, perfil: qa.m.secao.nome, N: sa.N, razao: Infinity, governante: "sem peça onde soldar (nó sem U/banzo)" }); Y.razao = Infinity; Y.governante = qa.m.id + ": sem peça principal"; return; }
var wa = l(ra.bf, 0), xa = l(ra.t, l(ra.tf, 3)), ya = qa.s.t, za = Math.max(q(Math.min(ya, xa)), 3); if (za > Math.min(ya, xa)) za = Math.max(3, Math.floor(Math.min(ya, xa)));
var Aa = Math.max(0, wa / Math.max(0.3, Math.sin(va)) - 10), Ba = Math.min(2 * 0.6 * b * 0.707 * za / c, 2 * 0.6 * l(qa.m.aco && qa.m.aco.fy, 250) * ya / d, 2 * 0.6 * l(Q.aco && Q.aco.fy, 250) * xa / d);
var Ca = Math.min(Aa, Math.max(40, 4 * za, Math.ceil(sa.N * 1000 / Ba / 10) * 10)), Da = Math.max(0.6, Math.min(0.9, 1 - l(qa.s.xc, 0) / Math.max(Ca, 1)));
var Ea = [{ nome: "Solda L → aba do " + Q.secao.nome + " (2 × " + za + " mm × " + Math.round(Ca) + " mm, cabe " + Math.round(Aa) + ")", item: "NBR 8800 6.2.5", resistencia: Math.round(Ba * Ca / 100) / 10, solicitante: Math.round(sa.N * 10) / 10, razao: Ca > 0 ? sa.N * 1000 / (Ba * Ca) : Infinity }];
if (sa.Nt > 0) Ea.push({ nome: "Ruptura da seção líquida (Ct = " + m(Da, 2) + ")", item: "NBR 8800 5.2.5", resistencia: Math.round(Da * qa.s.A * l(qa.m.aco && qa.m.aco.fu, 400) / e / 100) / 10, solicitante: Math.round(sa.Nt * 10) / 10, razao: sa.Nt * 1000 / (Da * qa.s.A * l(qa.m.aco && qa.m.aco.fu, 400) / e) });
var Fa = Ea.reduce(function (Ga, Ha) { return Ha.razao > Ga.razao ? Ha : Ga; });
Y.barras.push({ id: qa.m.id, perfil: qa.m.secao.nome, N: Math.round(sa.N * 10) / 10, theta: Math.round(va * 1800 / Math.PI) / 10, dw: za, Lw: Math.round(Ca), razao: Fa.razao, governante: Fa.nome, verificacoes: Ea });
if (Fa.razao > Y.razao) { Y.razao = Fa.razao; Y.governante = qa.m.id + ": " + Fa.nome; }
});
Y.ok = Y.razao <= 1 + 1e-9; Y.tipo = R.length ? "chapa de nó" : "L soldada no U";
x.nos.push(Y); x.n++; if (!Y.ok) x.reprovados++;
if (!x.pior || Y.razao > x.pior.razao) x.pior = Y;
});
y.forEach(function (E) {
var F = E.secao && E.secao.mm; if (!F || F.forma !== "2L" || !(F.rz1 > 0)) return;
var G = E.flambagem || {}, H = l(G.Lx, E.L) * 1000, I = l(G.Ly, E.L) * 1000, J = Math.max(H / F.rx, I / F.ry), K = Math.max(0.5 * J, 1) * F.rz1;
var L = Math.max(1, Math.ceil(E.L * 1000 / K - 1e-9) - 1);
x.nEspacadores += L; x.pesoEspacadores += L * 7850e-9 * F.e * F.a * 60;
});
x.pesoChapas = Math.round(x.pesoChapas * 10) / 10; x.pesoEspacadores = Math.round(x.pesoEspacadores * 10) / 10;
x.resumo = x.n + " nó(s) com chapa/solda verificados (NBR 8800:2008 6.2.5, 5.2.5, 6.5.6; Whitmore/Thornton): " + x.reprovados + " reprovado(s)" +
(x.pior ? "; pior razão " + m(x.pior.razao, 3) + " (nó " + x.pior.no + ", " + x.pior.governante + ")" : "") +
"; chapas de nó ≈ " + m(x.pesoChapas, 0) + " kg, " + x.nEspacadores + " espaçadoras ≈ " + m(x.pesoEspacadores, 0) + " kg";
return x;
}
var v = { verificar: u, ligaBarra: t, dwMin: q, FW: b, GW2: c, CH: f, C0: g, LW_MAX: h };
a.MetalChapaNo = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
