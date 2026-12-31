/*RA:034aa65c5db04d9da8250301f310237b:41cd29bdfd31d85e8fb43b342c17e2c6*/
(function (a) {
"use strict";
var b = (typeof require === "function") ? require("./madligcalc.js") : a.MadLigCalc;
var c = {};
function d(o, p) {
var q = o < 0 || (o === 0 && 1 / o < 0);
var r = Math.abs(o);
var s = r.toFixed(p);
var t = r.toFixed(Math.min(100, p + 40));
var u = t.indexOf(".");
var v = t.slice(u + 1).slice(p);
if (v.length && v.charAt(0) === "5" && /^50*$/.test(v)) {
var w = p === 0 ? t.slice(0, u) : t.slice(0, u + 1 + p);
if ((parseInt(w.charAt(w.length - 1), 10) % 2) === 0) { s = w; }
}
return (q ? "-" : "") + s;
}
function e(o, p) { return o === 0 ? o : parseFloat(d(o, p)); }
function f(o, p) {
var q = o % p, r = (o - q) / p, s = Math.floor(r);
if (r - s > 0.5) { s += 1; }
return s;
}
c.pyRound = e;
var g = {
hParede: 2.80,
s: 0.16,
bChapa: 1.20,
tChapa: 11.0,
gChapa: 500.0,
d: 2.4, lp: 38.1,
fu: 600.0,
rhoKMad: 350.0, rhoMMad: 420.0,
rhoKChapa: 400.0,
kmod: 0.90, gamaM: 1.30,
redRigidez: 0.50,
zBase: -0.385, zTopo: 3.15,
aSecao: 0.10 * 0.10,
pregoRef: [2.7, 48.3],
reforco: {
"01": [2, 0.050],
"11": [2, 0.040, [3.4, 55.2]],
"09": [2, 0.075],
"02": [2, 0.075],
"10": [2, 0.075]
},
fonte: "paineis_travamento.py (quiosque de referência, 30/09/2026) — EN 1995-1-1 9.2.4.2 e 8.2.2"
};
function h(o) {
var p = {};
Object.keys(o || {}).forEach(function (q) {
p[q] = o[q].map(function (r) { return Array.isArray(r) ? r.slice() : r; });
});
return p;
}
function i(o, p) {
var q = {};
Object.keys(o).forEach(function (r) { q[r] = o[r]; });
Object.keys(p || {}).forEach(function (r) { q[r] = p[r]; });
q.reforco = h(q.reforco);
q.pregoRef = q.pregoRef.slice();
return q;
}
c.PREMISSAS = g;
c.premissas = function (o) { return i(g, o); };
c.EVOPLY_12 = i(g, {
tChapa: 12.0,
fonte: "Plywood Evoply 12 mm — Nibra Pro 2025 p. 2; G e ρk da chapa: premissa do RT (catálogo não informa)",
catalogo: {
produto: "Plywood Evoply 12 mm", fonte: "Nibra Pro 2025, p. 2",
largura_m: 1.20, altura_m: 2.40, espessura_mm: 12, massa_kg: 19, montantesMaxCm: 60,
decisaoRT: "Decisão do RT (12/10/2026): Plywood Evoply 12 mm do orçamento de materiais (65 chapas) no lugar do OSB da fonte R03",
rhoMedioKgM3: 19 / (1.2 * 2.4 * 0.012),
gChapa: "premissa do RT, catálogo não informa (500 MPa, valor do Python)",
rhoKChapa: "premissa do RT, catálogo não informa (400 kg/m³, valor do Python)"
}
});
c.prego = function (o) {
var p = i(g, o), q = p.d, r = p.lp;
var s = p.tChapa, t = r - p.tChapa;
if (!(t > 0)) { throw new Error("madwoodframe: prego de " + r + " mm não atravessa a chapa de " + p.tChapa + " mm"); }
var u = Math.min(0.11 * p.rhoKChapa * Math.pow(q, -0.3), 65 * Math.pow(q, -0.7) * Math.pow(p.tChapa, 0.1));
var v = 0.082 * p.rhoKMad * Math.pow(q, -0.3);
var w = b.myRk(q, p.fu);
var x = b.corteSimples(u, v, s, t, q, w, 0);
var y = ["a", "b", "c", "d", "e", "f"].map(function (A) { return x.modos[A]; });
var z = Math.min.apply(null, y);
return { fh1: u, fh2: v, My: w, modos: y, modo: x.modo, FvRk: z,
FfRd: p.kmod * z / p.gamaM, Kser: j(p, q) };
};
function j(o, p) { return Math.pow(o.rhoMMad, 1.5) * Math.pow(p, 0.8) / 30.0; }
c.kser = function (o, p) { var q = i(g, o); return j(q, p == null ? q.d : p); };
function k(o, p, q, r, s) {
var t = p * p / r * (p / 6 + q / 2);
var u = q * q / r * (p / 2 + q / 6);
var v = s * t * u / ((t + u) * q * q);
var w = o.gChapa * o.tChapa * (p * 1000) / (q * 1000);
return 1.0 / (1.0 / v + 1.0 / w);
}
c.kChapa = function (o, p, q) {
var r = i(g, p); q = q || {};
return k(r, o, q.h == null ? r.hParede : q.h, q.s == null ? r.s : q.s, q.kser == null ? j(r, r.d) : q.kser);
};
function l(o, p, q, r, s, t) {
var u = f(p, o.bChapa), v = p - u * o.bChapa;
var w = u * k(o, o.bChapa, q, r, t);
if (v > 0.05) { w += k(o, v, q, r, t); }
return w * o.redRigidez * s;
}
c.kTrecho = function (o, p, q) {
var r = i(g, p); q = q || {};
return l(r, o, q.h == null ? r.hParede : q.h, q.s == null ? r.s : q.s,
q.faces == null ? 1 : q.faces, q.kser == null ? j(r, r.d) : q.kser);
};
c.trechosLivres = function (o, p, q) {
var r = (q || []).map(function (u) { return [u[0], u[1]]; });
r.sort(function (u, v) { return u[0] - v[0] || u[1] - v[1]; });
var s = [], t = o;
r.forEach(function (u) {
if (u[0] - t > 1e-3) { s.push([t, u[0]]); }
t = Math.max(t, u[1]);
});
if (p - t > 1e-3) { s.push([t, p]); }
return s;
};
function m(o, p, q) {
var r = o.painel;
var s = (r != null && p.reforco[r]) ? p.reforco[r] : null;
var t = s ? s[0] : 1, u = s ? s[1] : p.s;
var v = q.pg, w = s ? (s.length > 2 ? q.prego(s[2]) : q.pgRef) : v;
var x = o.trechos || c.trechosLivres(o.de, o.ate, o.aberturas);
var y = p.hParede / 4, z = p.hParede / 2;
var A = [], B = 0, C = 0, D = 0, E = 0, F = [];
x.forEach(function (G) {
var H = G[0], I = G[1], J = I - H;
if (J + 1e-9 < y) { return; }
var K = J >= z ? 1.0 : J / z;
var L = v.FfRd * (J * 1000) * K / (p.s * 1000) / 1000.0;
var M = t * w.FfRd * (J * 1000) * K / (u * 1000) / 1000.0;
A.push({ de: H, ate: I, b: e(J, 3), c: e(K, 3), FvRd_kN: e(L, 2), FvRd_reforco_kN: e(M, 2) });
F.push({ b: J, c: K, FvRd_kN: L, FvRd_reforco_kN: M });
B += L; D += M;
C += l(p, J, p.hParede, p.s, 1, q.pg.Kser);
E += l(p, J, p.hParede, u, t, w.Kser);
});
return { conta: A, bruto: F, FvRd: B, K: C, FvRdR: D, KR: E, ref: s, faces: t, sR: u };
}
function n(o) {
var p = {};
p.pg = c.prego(o);
p.pgRef = c.prego(i(o, { d: o.pregoRef[0], lp: o.pregoRef[1] }));
p.prego = function (q) { return c.prego(i(o, { d: q[0], lp: q[1] })); };
return p;
}
c.trechos = function (o, p) {
var q = i(g, p);
return m(o, q, n(q)).conta;
};
c.resistencia = function (o, p) {
var q = i(g, p), r = m(o, q, n(q));
return { FvRd_kN: e(r.FvRd, 2), trechos: r.conta,
reforco: r.ref ? { faces: r.faces, s_m: r.sR, FvRd_kN: e(r.FvRdR, 2) } : null,
bruto: { FvRd_kN: r.FvRd, FvRd_reforco_kN: r.ref ? r.FvRdR : null } };
};
c.rigidez = function (o, p) {
var q = i(g, p), r = m(o, q, n(q));
return { K_kN_m: e(r.K, 1), reforco: r.ref ? { faces: r.faces, s_m: r.sR, K_kN_m: e(r.KR, 1) } : null,
bruto: { K_kN_m: r.K, K_reforco_kN_m: r.ref ? r.KR : null } };
};
c.diagonalEquivalente = function (o, p, q, r) {
var s = i(g, r), t = s.zTopo - s.zBase;
var u = Math.sqrt(Math.pow(q[0] - p[0], 2) + Math.pow(q[1] - p[1], 2));
var v = s.zTopo - s.zBase;
var w = Math.sqrt(u * u + v * v), x = u / w;
var y = o * s.hParede / t;
var z = y * w / (2 * x * x);
return { vao_m: u, diag_m: w, K_vao_kN_m: y, EA_kN: z, E_equiv_MPa: z / s.aSecao / 1000.0 };
};
c.calcular = function (o, p, q) {
var r = i(g, p), s = n(r), t = r.zTopo - r.zBase;
var u = Array.isArray(o) ? o : Object.keys(o).map(function (E) {
var F = o[E];
if (F.painel == null) {
var G = {}; Object.keys(F).forEach(function (H) { G[H] = F[H]; });
G.painel = E; F = G;
}
return F;
});
var v = {}, w = {};
u.forEach(function (E) {
var F = m(E, r, s), G = {};
Object.keys(E).forEach(function (H) { G[H] = E[H]; });
G.trechos = E.trechos || c.trechosLivres(E.de, E.ate, E.aberturas);
G.trechos_que_contam = F.conta;
G.FvRd_kN = e(F.FvRd, 2);
G.K_kN_m = e(F.K, 1);
G.reforco = F.ref ? { faces: F.faces, s_m: F.sR, FvRd_kN: e(F.FvRdR, 2), K_kN_m: e(F.KR, 1) } : null;
v[E.painel] = G;
w[E.painel] = { trechos: F.bruto, FvRd_kN: F.FvRd, K_kN_m: F.K, FvRd_reforco_kN: F.FvRdR, K_reforco_kN_m: F.KR };
});
var x = [], y = [], z = null;
(q || []).forEach(function (E) {
var F = v[E.painel];
var G = c.diagonalEquivalente(F.K_kN_m, E.a, E.b, r);
var H = F.reforco || { K_kN_m: F.K_kN_m, FvRd_kN: F.FvRd_kN };
var I = c.diagonalEquivalente(H.K_kN_m, E.a, E.b, r);
x.push({ plano: E.nome, painel: E.painel, pe_A: E.a, pe_B: E.b, vao_m: e(G.vao_m, 3), diag_m: e(G.diag_m, 3),
K_painel_kN_m: F.K_kN_m, K_vao_kN_m: e(G.K_vao_kN_m, 1), EA_diag_kN: e(G.EA_kN, 0),
E_equiv_MPa: e(G.E_equiv_MPa, 0), FvRd_kN: F.FvRd_kN,
reforco: !!F.reforco, FvRd_reforco_kN: H.FvRd_kN, K_vao_reforco_kN_m: e(I.K_vao_kN_m, 1),
EA_diag_reforco_kN: e(I.EA_kN, 0), A_cype_cm2_E290: e(I.EA_kN / (290.0 * 1000) * 1e4, 1) });
y.push({ i: [E.a[0], E.a[1], r.zBase], j: [E.b[0], E.b[1], r.zTopo], plano: E.nome });
y.push({ i: [E.b[0], E.b[1], r.zBase], j: [E.a[0], E.a[1], r.zTopo], plano: E.nome });
});
x.forEach(function (E) { if (z == null || E.E_equiv_MPa < z) { z = E.E_equiv_MPa; } });
var A = s.pg, B = s.pgRef, C = {};
Object.keys(r.reforco).forEach(function (E) {
var F = r.reforco[E];
C[E] = { faces: F[0], s_m: F[1], prego_mm: F.length > 2 ? F[2].slice() : r.pregoRef.slice() };
});
function D(E) { return e(E, 1); }
return {
premissas: { h_parede_m: r.hParede, s_pregos_m: r.s, chapa_mm: r.tChapa, G_chapa_MPa: r.gChapa, prego_mm: [r.d, r.lp],
rho_k_madeira: r.rhoKMad, rho_m_madeira: r.rhoMMad, rho_k_chapa: r.rhoKChapa, kmod: r.kmod, gama_M: r.gamaM,
reducao_rigidez: r.redRigidez, altura_contraventamento_modelo_m: t, secao_diagonal_m2: r.aSecao,
reforco: C, prego_reforco_mm: r.pregoRef.slice() },
prego: { fh1_MPa: e(A.fh1, 2), fh2_MPa: e(A.fh2, 2), My_Nmm: D(A.My), modos_N: A.modos.map(D),
FvRk_N: D(A.FvRk), FfRd_N: D(A.FfRd), Kser_N_mm: D(A.Kser) },
prego_reforco: { d_mm: r.pregoRef[0], l_mm: r.pregoRef[1], modos_N: B.modos.map(D),
FvRk_N: D(B.FvRk), FfRd_N: D(B.FfRd), Kser_N_mm: D(B.Kser) },
k_chapa_1200_N_mm: D(k(r, r.bChapa, r.hParede, r.s, A.Kser)),
paineis: v, planos: x, E_generico_MPa: z, diagonais: y,
bruto: { prego: A, pregoReforco: B, paineis: w }
};
};
if (typeof module !== "undefined" && module.exports) module.exports = c;
else a.MadWoodFrame = c;
})(typeof window !== "undefined" ? window : this);
