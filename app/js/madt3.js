/*RA:f3785d90bfbc3dffdf3db4135077b7de:b0530693bf3cd06197142ac538badb6b*/
(function (a) {
"use strict";
function b(C, D) { return a[C] || (typeof require === "function" ? require("./" + D) : null); }
function c() {
return { AN: b("AcoAnalise", "acoanalise.js"), VE: b("AcoVento", "acovento.js"), CA: b("AcoCargas", "acocargas.js"), MM: b("MadMateriais", "madmateriais.js"), MD: b("MadDim", "maddim7190.js"),
MT: b("MadTipologias", "madtipologias.js"), ML: b("MadLig", "madligacoes.js"), D2: b("MadDimensionar2", "maddimensionar2.js") };
}
function d(C, D) { return Number(C.toFixed(D)); }
function e(C) { return Math.round(C * 1000) / 1000; }
function f(C, D, E) { var F = [], G; if (E === 1) return [C]; for (G = 0; G < E; G++) F.push(C + (D - C) * G / (E - 1)); return F; }
function g(C, D) { return Math.sqrt(Math.pow(C[0] - D[0], 2) + Math.pow(C[1] - D[1], 2) + Math.pow(C[2] - D[2], 2)); }
function h(C, D) { return Math.sqrt(C * C + D * D); }
function i(C) { for (var D = 1; D < arguments.length; D++) for (var E in arguments[D]) if (Object.prototype.hasOwnProperty.call(arguments[D], E)) C[E] = arguments[D][E]; return C; }
function j(C, D) { var E = {}, F; for (F in C) E[F] = (C[F] && typeof C[F] === "object" && !Array.isArray(C[F])) ? j(C[F], (D || {})[F]) : ((D || {})[F] != null ? D[F] : C[F]); for (F in (D || {})) if (!(F in E)) E[F] = D[F]; return E; }
function k(C) { return JSON.parse(JSON.stringify(C)); }
function l(C, D) { var E = [C[0]], F, G, H; for (F = 1; F < C.length; F++) { H = Math.max(1, Math.ceil((C[F] - C[F - 1]) / D - 1e-9)); for (G = 1; G <= H; G++) E.push(C[F - 1] + (C[F] - C[F - 1]) * G / H); } return E; }
function m(C, D) { return (D == null ? C.toFixed(2) : C.toFixed(D)).replace(".", ","); }
var n = 0.010;
var o = "MLC GL24h (EN 14080) — pinus/eucalipto, cola PUR/MUF classe de serviço 3", p = "aço inox AISI 316 (A4)", q = "aço ASTM A36 galvanizado a fogo (NBR 6323)";
var r = {
a: 12, b: 8, peDireito: 3.0, baseZ: 0, incl: 0.30, beiral: 0.8, vMaxPilar: 4.0, telha: { peso: 0.55, descricao: "telha cerâmica com ripas" }, cobertura: { sTercaMax: 1.4, travBaixo: null },
tesoura: { sTes: 4.0, tipo: "pratt" }, contraventamento: { tipo: "madeira" }, vedacaoRigida: false, origem: { x: 0, y: 0 }, nome: "Telhado de 4 águas"
};
function s(C) {
var D = j(r, C || {}), E = D.beiral;
if (E && typeof E === "object") {
var F = [E.frente, E.fundo, E.esq, E.dir].filter(function (G) { return G != null; });
if (!F.length) E = 0.8; else { if (F.some(function (G) { return Math.abs(G - F[0]) > 1e-9; })) throw new Error("madt3: o espigão a 45° exige o MESMO beiral nos 4 lados (informado: " + F.join("; ") + ")"); E = F[0]; }
}
D.beiral = Number(E);
if (!(D.beiral >= 0 && D.beiral <= 2.5)) throw new Error("madt3: beiral fora de 0 a 2,5 m");
if (!(D.incl > 0.05)) throw new Error("madt3: inclinação mínima de 5 % (telha)");
if (D.a < D.b - 1e-9) throw new Error("madt3: a ≥ b (a cumeeira corre pela maior dimensão; NBR 6123 Tabela 5): gire a planta 90°");
if (D.a - D.b > 1e-6 && D.a - D.b < 0.5) throw new Error("madt3: a − b = " + m(D.a - D.b) + " m (entre 0 e 0,5 m): use planta QUADRADA (a = b, pirâmide) ou afaste a de b (cumeeira de pelo menos 0,5 m)");
if (D.tesoura.tipo !== "pratt" && D.tesoura.tipo !== "howe") throw new Error("madt3: tesoura.tipo deve ser \"pratt\" ou \"howe\"");
if (!(D.b >= 3)) throw new Error("madt3: vão mínimo de 3 m");
D._t3 = true; return D;
}
function t(C) {
var D = [C.p1[0] - C.p0[0], C.p1[1] - C.p0[1], C.p1[2] - C.p0[2]], E = Math.sqrt(D[0] * D[0] + D[1] * D[1] + D[2] * D[2]), F = h(D[0], D[1]);
if (C.up) return C.up;
if (F < 0.02 * E) return C.plano === "x" ? [1, 0, 0] : (C.plano === "z" ? [0, 1, 0] : [1, 0, 0]);
if (Math.abs(D[2]) < 0.02 * E) return [0, 0, 1];
var G = F / E, H = D[2] / E, I = D[0] / F, J = D[1] / F;
return [-H * I, -H * J, G];
}
function u(C) {
var D = C && C._t3 ? C : s(C), E = D.a, F = D.b, G = D.peDireito + D.baseZ, H = D.incl, I = Math.sqrt(1 + H * H), J = D.beiral, K = D.cobertura, L = [], M, N;
var O = Math.max(2, Math.ceil((F / 2) * I / K.sTercaMax - 1e-9)), P = (F / 2) / O, Q = P * I, R = E - F, S = R < 0.05, T = D.tesoura.tipo === "howe", U = J * I;
var V; if (S) V = [E / 2]; else { var W = Math.max(1, Math.ceil(R / D.tesoura.sTes - 1e-9)); V = f(F / 2, E - F / 2, W + 1); }
var X = function (xa) { return G + H * xa; };
var Y = function (xa) { return xa < 0 ? G + H * xa : (xa > F ? G + H * (F - xa) : G + H * Math.min(xa, F - xa)); };
var Z = function (xa) { return xa * P; };
var _ = function (xa, ya, za) { return [xa, ya, za]; };
var $ = [0].concat(V.filter(function (xa) { return xa > 1e-6 && xa < E - 1e-6; })).concat([E]), aa = l($, D.vMaxPilar), ba = l([0, F / 2, F], D.vMaxPilar);
var ca = {}, da = 0;
function ea(xa) { xa.p0 = xa.p0.map(function (ya) { return d(ya, 4); }); xa.p1 = xa.p1.map(function (ya) { return d(ya, 4); }); if (xa.nos) xa.nos = xa.nos.map(function (ya) { return ya.map(function (za) { return d(za, 4); }); }); L.push(xa); return xa; }
function fa(xa, ya) { return ((ya > 0 ? xa[ya] - xa[ya - 1] : 0) + (ya < xa.length - 1 ? xa[ya + 1] - xa[ya] : 0)) / 2; }
[0, F].forEach(function (xa) {
aa.forEach(function (ya, za) {
var Aa = [[xa === 0 ? "esquerda" : "direita", ya, fa(aa, za)]];
if (za === 0 || za === aa.length - 1) Aa.push([za === 0 ? "frente" : "fundo", xa, fa(ba, xa === 0 ? 0 : ba.length - 1)]);
ea({ id: "P" + (++da), g: "P", p0: _(ya, xa, D.baseZ), p1: _(ya, xa, G), partes: Aa, pinJ: true });
});
});
var ga = 0;
[0, E].forEach(function (xa) { ba.forEach(function (ya, za) { if (za === 0 || za === ba.length - 1) return; ea({ id: "PO" + (++ga), g: "PO", p0: _(xa, ya, D.baseZ), p1: _(xa, ya, G), partes: [[xa === 0 ? "frente" : "fundo", ya, fa(ba, za)]], pinJ: true }); }); });
V.forEach(function (xa, ya) {
ea({ id: "BI" + ya, g: "BI", tes: ya, plano: "z", p0: _(xa, 0, G), p1: _(xa, F, G), nos: f(0, F, 2 * O + 1).slice(1, 2 * O).map(function (za) { return _(xa, za, G); }), pinI: true, pinJ: true });
[["F", -1, U], ["B", 1, U]].forEach(function (za) {
var Aa = za[0], Ba = za[1], Ca = Ba < 0 ? 0 : F, Da = za[2], Ea = Da > 0 ? [_(xa, Ca, G)] : [], Fa = Ba < 0 ? -Da / I : F + Da / I;
for (M = 1; M < O; M++) Ea.push(_(xa, Ba < 0 ? Z(M) : F - Z(M), Y(Z(M))));
ea({ id: "BS" + Aa + ya, g: "BS", plano: "z", agua: Aa, tes: ya, p0: _(xa, Fa, Y(Fa)), p1: _(xa, F / 2, Y(F / 2)), nos: Ea });
for (M = 1; M <= O; M++) {
var Ga = Ba < 0 ? Z(M) : F - Z(M);
if (M < O || Aa === "F") ea({ id: "PD" + Aa + M + "_" + ya, g: "PD", plano: "z", tes: ya, p0: _(xa, Ga, G), p1: _(xa, Ga, Y(Ga)), pinI: true, pinJ: true });
if (M >= 2) {
var Ha = Ba < 0 ? Z(M - 1) : F - Z(M - 1);
ea({ id: "DG" + Aa + M + "_" + ya, g: "DG", plano: "z", tes: ya, agua: Aa, p0: T ? _(xa, Ha, Y(Ha)) : _(xa, Ha, G), p1: T ? _(xa, Ga, G) : _(xa, Ga, Y(Ga)), pinI: true, pinJ: true });
}
}
});
});
[["W", 0, 1], ["E", E, -1]].forEach(function (xa) {
var ya = xa[0], za = xa[1], Aa = xa[2], Ba = function (Ga) { return Aa > 0 ? za + Ga : za - Ga; }, Ca = ya;
var Da = J > 0 ? [_(za, F / 2, G)] : [];
for (M = 1; M < O; M++) Da.push(_(Ba(Z(M)), F / 2, X(Z(M))));
ea({ id: "MS" + Ca, g: "MS", plano: "x", agua: ya, pinJ: true, p0: _(Ba(-J), F / 2, X(-J)), p1: _(Ba(F / 2), F / 2, X(F / 2)), nos: Da });
ea({ id: "MI" + Ca, g: "MI", plano: "x", agua: ya, p0: _(za, F / 2, G), p1: _(Ba(F / 2), F / 2, G), nos: f(0, F / 2, O + 1).slice(1, O).map(function (Ga) { return _(Ba(Ga), F / 2, G); }), pinI: true, pinJ: true });
for (M = 1; M < O; M++) ea({ id: "MP" + Ca + M, g: "MP", plano: "x", agua: ya, p0: _(Ba(Z(M)), F / 2, G), p1: _(Ba(Z(M)), F / 2, X(Z(M))), pinI: true, pinJ: true });
for (M = 2; M <= O; M++) {
var Ea = Z(M - 1), Fa = Z(M);
ea({ id: "MG" + Ca + M, g: "MG", plano: "x", agua: ya, p0: T ? _(Ba(Ea), F / 2, X(Ea)) : _(Ba(Ea), F / 2, G), p1: T ? _(Ba(Fa), F / 2, G) : _(Ba(Fa), F / 2, X(Fa)), pinI: true, pinJ: true });
}
});
var ha = [[0, 0, 1, 1], [0, F, 1, -1], [E, 0, -1, 1], [E, F, -1, -1]];
ha.forEach(function (xa, ya) {
var za = xa[0], Aa = xa[1], Ba = xa[2], Ca = xa[3], Da = [];
if (J > 0) Da.push(_(za, Aa, G));
for (M = 1; M < O; M++) Da.push(_(za + Ba * Z(M), Aa + Ca * Z(M), X(Z(M))));
ea({ id: "E" + (ya + 1), g: "E", p0: _(za - Ba * J, Aa - Ca * J, X(-J)), p1: _(za + Ba * F / 2, Aa + Ca * F / 2, X(F / 2)), nos: Da, canto: [za, Aa], sx: Ba, sz: Ca, pinJ: true, tip: J > 0 ? _(za, Aa, G) : null });
});
var ia = [];
if (J > 0) ia.push({ k: 0, d: -J, lo: -J, hi: -J / 2, nome: "tip" });
ia.push({ k: "FR", d: 0, lo: J > 0 ? -J / 2 : 0, hi: P / 2, nome: "fr" });
for (N = 1; N < O; N++) ia.push({ k: N, d: N * P, lo: N * P - P / 2, hi: N === O - 1 ? "topo" : N * P + P / 2, nome: "t" });
function ja(xa, ya, za, Aa, Ba) { var Ca = xa - 2 * Aa; return Ca > 1e-6 ? ((xa - (ya + za)) * (za - ya) * I) / Ca * (Ba || 1) : 0; }
function ka(xa, ya) {
var za = (xa === "F" || xa === "B") ? E : F, Aa = ya.hi === "topo" ? (((xa === "F" || xa === "B") && !S) ? ya.d + P / 2 : F / 2) : ya.hi, Ba = ya.d, Ca = ja(za, ya.lo, Aa, Ba);
var Da = ya.nome === "tip" ? 0 : (ya.nome === "fr" ? ja(za, 0, Aa, 0) : Ca);
var Ea = ya.nome === "fr" ? "FR" : (ya.nome === "tip" ? "T" + xa + "0" : "T" + xa + ya.k);
var Fa;
if (ya.nome === "fr") {
if (xa === "F") Fa = ea({ id: "FR1", g: "FR", pinI: true, pinJ: true, p0: _(0, 0, G), p1: _(E, 0, G), nos: aa.slice(1, -1).map(function (Ha) { return _(Ha, 0, G); }) });
else if (xa === "B") Fa = ea({ id: "FR2", g: "FR", pinI: true, pinJ: true, p0: _(0, F, G), p1: _(E, F, G), nos: aa.slice(1, -1).map(function (Ha) { return _(Ha, F, G); }) });
else if (xa === "W") Fa = ea({ id: "FR3", g: "FR", pinI: true, pinJ: true, p0: _(0, 0, G), p1: _(0, F, G), nos: ba.slice(1, -1).map(function (Ha) { return _(0, Ha, G); }) });
else Fa = ea({ id: "FR4", g: "FR", pinI: true, pinJ: true, p0: _(E, 0, G), p1: _(E, F, G), nos: ba.slice(1, -1).map(function (Ha) { return _(E, Ha, G); }) });
} else {
var Ga = X(Ba);
if (xa === "F") Fa = ea({ id: Ea, g: "T", agua: "F", p0: _(Ba, Ba, Ga), p1: _(E - Ba, Ba, Ga), nos: V.map(function (Ha) { return _(Ha, Ba, Ga); }), artic: true, ends: true });
else if (xa === "B") Fa = ea({ id: Ea, g: "T", agua: "B", p0: _(Ba, F - Ba, Ga), p1: _(E - Ba, F - Ba, Ga), nos: V.map(function (Ha) { return _(Ha, F - Ba, Ga); }), artic: true, ends: true });
else if (xa === "W") Fa = ea({ id: Ea, g: "T", agua: "W", p0: _(Ba, Ba, Ga), p1: _(Ba, F - Ba, Ga), nos: [_(Ba, F / 2, Ga)], artic: true, ends: true });
else Fa = ea({ id: Ea, g: "T", agua: "E", p0: _(E - Ba, Ba, Ga), p1: _(E - Ba, F - Ba, Ga), nos: [_(E - Ba, F / 2, Ga)], artic: true, ends: true });
}
Fa.faces = [{ sl: xa, ws: Ca, wsIn: Da }]; Fa.ws = Ca; Fa.wp = Ca / I; Fa.d = Ba; Fa.linha = Ba;
}
["F", "B", "W", "E"].forEach(function (xa) { ia.forEach(function (ya) { ka(xa, ya); }); });
if (!S) {
var la = F / 2 - P / 2;
var ma = (E - (la + F / 2)) * (F / 2 - la) * I;
var na = 2 * ma / R;
ea({ id: "CM", g: "CM", agua: "R", p0: _(F / 2, F / 2, X(F / 2)), p1: _(E - F / 2, F / 2, X(F / 2)), nos: V.map(function (xa) { return _(xa, F / 2, X(F / 2)); }), faces: [{ sl: "F", ws: na / 2, wsIn: na / 2 }, { sl: "B", ws: na / 2, wsIn: na / 2 }], artic: true, ends: true, ws: na, wp: na / I, d: F / 2, linha: F / 2 });
}
for (M = 1; M < 2 * O; M++) {
if (M === O) { if (V.length >= 2) ea({ id: "LB" + M, g: "LB", uni: true, p0: _(V[0], Z(M), G), p1: _(V[V.length - 1], Z(M), G), nos: V.slice(1, V.length - 1).map(function (xa) { return _(xa, Z(M), G); }), linha: Z(M) }); }
else ea({ id: "LB" + M, g: "LB", uni: true, p0: _(0, Z(M), G), p1: _(E, Z(M), G), nos: V.map(function (xa) { return _(xa, Z(M), G); }), linha: Z(M) });
}
[3, 4].forEach(function (xa) { var ya = L.filter(function (za) { return za.id === "FR" + xa; })[0]; if (!ya) return; for (M = 1; M < 2 * O; M++) if (M !== O) ya.nos.push(_(xa === 3 ? 0 : E, Z(M), G)); });
var oa = 0, pa = [], qa; for (N = 0; N < V.length - 1; N++) pa.push([V[N], V[N + 1]]);
var ra = pa.length < 2 ? pa : c().MT.T2.baiasContraventadas(pa).map(function (xa) { return pa[xa]; });
ra.forEach(function (xa) {
[["F", 0], ["B", F]].forEach(function (ya) {
var za = [ya[1]], Aa; for (Aa = 1; Aa <= O; Aa++) za.push(ya[1] === 0 ? Z(Aa) : F - Z(Aa));
za.slice(0, za.length - 1).forEach(function (Ba, Ca) { var Da = za[Ca + 1]; [[xa[0], xa[1]], [xa[1], xa[0]]].forEach(function (Ea) { ea({ id: "DX" + (++oa), g: "DX", agua: ya[0], p0: _(Ea[0], Ba, Y(Ba)), p1: _(Ea[1], Da, Y(Da)), tracao: true, mad: true }); }); });
});
});
var sa = 0;
ra.forEach(function (xa) { for (N = 1; N < 2 * O; N++) { var ya = Z(N); [[xa[0], xa[1]], [xa[1], xa[0]]].forEach(function (za) { ea({ id: "DV" + (++sa), g: "DV", p0: _(za[0], ya, G), p1: _(za[1], ya, Y(ya)), tracao: true, mad: true }); }); } });
if (!D.vedacaoRigida) {
var ta = 0, ua = function (xa, ya, za) { ta++; var Aa = ya === "x" ? _(xa[0], za, D.baseZ) : _(za, xa[0], D.baseZ), Ba = ya === "x" ? _(xa[1], za, G) : _(za, xa[1], G); return { id: "DP" + ta, g: "DP", p0: Aa, p1: Ba, tracao: true, mad: true }; };
var va = [[aa[0], aa[1]], [aa[aa.length - 2], aa[aa.length - 1]]], wa = [[ba[0], ba[1]], [ba[ba.length - 2], ba[ba.length - 1]]];
[0, F].forEach(function (xa) { va.forEach(function (ya) { [[ya[0], ya[1]], [ya[1], ya[0]]].forEach(function (za) { ea(ua(za, "x", xa)); }); }); });
[0, E].forEach(function (xa) { wa.forEach(function (ya) { [[ya[0], ya[1]], [ya[1], ya[0]]].forEach(function (za) { ea(ua(za, "z", xa)); }); }); });
}
return { p: D, membros: L, info: { tesouraTipo: T ? "howe" : "pratt", xs: V, nH: O, dz: P, lp: Q, sc: I, Hp: G, yT: Y, yD: X, a: E, b: F, incl: H, beiral: J, tipE: U, pX: aa, pZ: ba, pir: S, La: R, baias: ra } };
}
function v() {
var C = [];
return { pecas: C, add: function (D) {
if (D.qtd == null) D.qtd = 1; if (!D.unidade) D.unidade = "peça";
if (D.p0 && D.p1) { var E = g(D.p0, D.p1); D.comprimento_m = d(E, 3); var F = D.secao; if (F) { var G = F.tipo === "ret" ? F.b * F.h : F.tipo === "circ" ? Math.PI * F.d * F.d / 4 : (F.area_media || 0); D.volume_m3 = d(G * E * D.qtd, 4); } }
D.p0 = D.p0 ? D.p0.map(function (H) { return d(H, 4); }) : null; D.p1 = D.p1 ? D.p1.map(function (H) { return d(H, 4); }) : null; if (D.secao === undefined) D.secao = null; C.push(D); return D;
} };
}
function w(C) { return d(C * 100, 0); }
var x = { P: ["Telhado 4 águas — pilares", "Pilar do perímetro"], PO: ["Telhado 4 águas — pilares", "Pilar de cabeceira"], FR: ["Telhado 4 águas — frechal (anel)", "Frechal em anel (viga de respaldo; cinta do canto)"],
BS: ["Tesouras principais", "Banzo superior da tesoura"], BI: ["Tesouras principais", "Banzo inferior (tirante) da tesoura"], PD: ["Tesouras principais", "Montante da tesoura"], DG: ["Tesouras principais", "Diagonal da tesoura"],
MS: ["Meias-tesouras (cabeceiras)", "Banzo superior da meia-tesoura"], MI: ["Meias-tesouras (cabeceiras)", "Banzo inferior da meia-tesoura"], MP: ["Meias-tesouras (cabeceiras)", "Montante da meia-tesoura"], MG: ["Meias-tesouras (cabeceiras)", "Diagonal da meia-tesoura"],
E: ["Espigões", "Espigão (viga inclinada na aresta saliente)"], T: ["Cobertura — terças", "Terça (ponta em bisel de 45° no espigão)"], CM: ["Cobertura — cumeeira", "Viga de cumeeira"],
LB: ["Contraventamento — linhas do banzo inferior", "Linha longitudinal do banzo inferior (6.6.4)"], DX: ["Contraventamento — águas (madeira)", "Diagonal de madeira em X no plano das águas (6.6.2 e 6.6.4)"],
DV: ["Contraventamento — vertical (madeira)", "Diagonal de madeira em X nos planos verticais entre tesouras (6.6.4, Figura 5)"], DP: ["Contraventamento — paredes (madeira)", "Diagonal de madeira em X nos painéis das paredes (pilar → frechal)"] };
var y = { T: 1, CM: 1, FR: 1, LB: 1, E: 1 };
function z(C, D, E, F) {
E = E || {}; var G = u(C), H = v(), I = G.membros, J = G.info, K = {}, L = [], M = {};
var N = String(E.classe || "mlc:GL24h").split(":")[1] || "GL24h";
function O(T) { ["material", "especificacao", "descricao"].forEach(function (U) { if (typeof T[U] === "string") T[U] = T[U].replace(/GL24h/g, N); }); return H.add(T); }
if (F) I = F.membros;
I.forEach(function (T) {
if (!x[T.g]) return;
var U = D[T.g === "DV" ? "DX" : T.g] || {}, V = g(T.p0, T.p1), W = !!y[T.g], X = [T.g, d(V, 3), W ? T.id : "", JSON.stringify(U), T.bisel ? 1 : 0].join("|");
if (!K[X]) { K[X] = { m: T, qtd: 0, sec: U }; L.push(X); }
K[X].qtd++;
});
L.forEach(function (T) {
var U = K[T], V = U.m, W = x[V.g], X = U.sec, Y = !!y[V.g], Z = X.forma === "circular" ? { tipo: "circ", d: X.d } : { tipo: "ret", b: X.b, h: X.h }, _ = t(V);
M[V.g] = (M[V.g] || 0) + 1;
var $ = W[1]; if (J.tesouraTipo === "howe" && (V.g === "DG" || V.g === "MG")) $ = "Diagonal da " + (V.g === "MG" ? "meia-tesoura" : "tesoura") + " Howe (comprimida sob gravidade)"; if (J.tesouraTipo === "howe" && (V.g === "PD" || V.g === "MP")) $ = "Montante da " + (V.g === "MP" ? "meia-tesoura" : "tesoura") + " Howe (tracionado sob gravidade)";
var aa = { id: Y ? V.id : V.g + M[V.g], marca: V.g, grupo: W[0], descricao: $, material: o, especificacao: "MLC GL24h " + (X.forma === "circular" ? "Ø" + w(X.d) : w(X.b) + "×" + w(X.h)) + " cm", secao: Z, p0: V.p0, p1: V.p1, up: _, qtd: U.qtd };
if (V.bisel) { aa.bisel = V.bisel; aa.especificacao += "; pontas em bisel (folga ≥ 10 mm, carga só por chapa + pinos)"; }
if (V.g === "T") aa.especificacao += "; extremidades em bisel de 45° (assentam no espigão / na cabeceira)";
O(aa);
});
var P = I.filter(function (T) { return T.g === "BI"; }).length, Q = I.filter(function (T) { return T.g === "MI"; }).length, R = I.filter(function (T) { return T.g === "E"; }).length;
if (P) O({ id: "LIG-TES", grupo: "Ligações — tesouras", descricao: "Nós da tesoura principal: chapa interna de aço + pinos (grupos dimensionados pela NBR 7190-1)", material: p, especificacao: "chapa t = 8 mm + pinos inox, por nó", secao: null, qtd: P * (2 * J.nH * 2 + 2) });
if (Q) O({ id: "LIG-MTS", grupo: "Ligações — meias-tesouras", descricao: "Nós da meia-tesoura e ligação meia-tesoura × tesoura de extremidade: chapa interna + pinos inox", material: p, especificacao: "chapa t = 8 mm + pinos inox, por nó", secao: null, qtd: Q * (2 * J.nH + 2) });
if (R) O({ id: "LIG-ESP", grupo: "Ligações — espigões", descricao: "Espigão × cumeeira/tesoura (ponta) e espigão × canto (frechal + pilar + cinta): chapa interna + pinos inox + cinta de aço", material: p, especificacao: "chapa t = 8 mm + pinos inox; cinta de aço galvanizado no canto", secao: null, qtd: R * 2 });
var S = I.filter(function (T) { return T.g === "DX" || T.g === "DV" || T.g === "DP"; }).length;
if (S) O({ id: "LIG-DX", grupo: "Ligações — contraventamento", descricao: "Pontas das diagonais de madeira do contraventamento: chapa interna de aço + pinos inox (NBR 7190-1:2022, cap. 7)", material: p, especificacao: "chapa t = 8 mm + pinos inox, por ponta de diagonal", secao: null, qtd: S * 2 });
return { pecas: H.pecas, membros: I, info: J };
}
function A(C) { return c().MT.volumePorMaterial(C); }
var B = { PADRAO: r, parametros: s, geometria: u, fonte: z, upDe: t, FOLGA: n, volumePorMaterial: A, _util: { linspace: f, subdiv: l, norm: g, rd: d, copia: k, ext: i, mescla: j, hyp: h, r2: e, br: m, D: c } };
if (typeof module !== "undefined" && module.exports) module.exports = B;
else a.MadT3 = B;
})(typeof window !== "undefined" ? window : this);
