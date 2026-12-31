/*RA:d3ceb0e1211962a44bce3732b706a994:15025a88fc253c87455e2a896f741d41*/
(function (a) {
"use strict";
var b = 9.81;
function c(s) { return typeof s === "number" && isFinite(s); }
function d(s, t) { if (s == null || s === "") return t; var u = Number(s); return isFinite(u) ? u : t; }
function e(s) { return Array.isArray(s) ? s : []; }
function f(s, t, u) {
var v = d(s && s.K, NaN), w = d(s && s.a, NaN), x = d(s && s.b, NaN), y = d(s && s.c, NaN);
if (!c(v) || !c(w) || !c(x) || !c(y) || !(t > 0) || !(u + x > 0)) return NaN;
return v * Math.pow(t, w) / Math.pow(u + x, y);
}
function g(s, t, u, v, w) {
if (!(u > 0) || !(v > 0)) return { ok: false, motivo: "Duração e passo precisam ser positivos." };
var x = Math.max(1, Math.round(u / v)), y = [0], z, A = [];
if (Math.abs(x * v - u) > 1e-6) return { ok: false, motivo: "A duração (" + u + " min) não é múltipla do passo da chuva (" + v + " min): ajuste um dos dois, senão a chuva simulada teria " + (x * v) + " min e não " + u + " min." };
for (z = 1; z <= x; z++) { var B = f(s, t, z * v); if (!c(B)) return { ok: false, motivo: "Parâmetros da IDF (K, a, b, c) incompletos ou inválidos." }; y.push(B * (z * v) / 60); }
for (z = 1; z <= x; z++) A.push(y[z] - y[z - 1]);
var C = Math.min(0.999, Math.max(0, d(w, 0.5))), D = Math.min(x - 1, Math.floor(C * x)), E = new Array(x), F = D - 1, G = D + 1, H = true;
E[D] = A[0];
for (z = 1; z < x; z++) {
if ((H && G < x) || F < 0) { E[G++] = A[z]; } else { E[F--] = A[z]; }
H = !H;
}
var I = E.map(function (J) { return J * 60 / v; });
return { ok: true, passoS: v * 60, mmh: I, totalMm: y[x], picoMmh: I.reduce(function (J, K) { return Math.max(J, K); }, 0) };
}
function h(s, t) { return { ok: true, passoS: t * 60, mmh: [s], totalMm: s * t / 60, picoMmh: s }; }
var i = [["natural", "Terreno natural"], ["grama", "Grama"], ["solo", "Solo exposto"], ["asfalto", "Asfalto"], ["concreto", "Concreto"], ["plataforma", "Plataforma"], ["talude", "Talude"]];
function j(s) { return 25400 / s - 254; }
function k(s, t, u) {
var v = j(t), w = u * v;
if (s <= w) return 0;
return (s - w) * (s - w) / (s - w + v);
}
function l(s, t, u, v, w) {
w = w || {};
var x = d(w.maxCelulas, 400000), y = [], z = u[2] - u[0], A = u[3] - u[1];
if (!(z > 0) || !(A > 0) || !(v > 0)) return { ok: false, motivo: "Caixa ou resolução inválida." };
var B = Math.ceil(z / v), C = Math.ceil(A / v), D = v;
if (B * C > x) { v = Math.sqrt(z * A / x); B = Math.ceil(z / v); C = Math.ceil(A / v); y.push("Resolução pedida (" + D + " m) daria " + Math.round(z / D) * Math.round(A / D) + " células; usei " + (Math.round(v * 100) / 100) + " m (limite de " + x + " células)."); }
var E = new Float64Array(B * C), F = new Uint8Array(B * C), G = new Uint8Array(B * C), H, I, J = 0;
for (I = 0; I < C; I++) for (H = 0; H < B; H++) {
var K = u[0] + (H + 0.5) * v, L = u[1] + (I + 0.5) * v, M = s(K, L), N = I * B + H;
if (M == null || !c(M)) continue;
E[N] = M; F[N] = 1; J++; G[N] = t ? (t(K, L) | 0) : 0;
}
if (!J) return { ok: false, motivo: "Nenhuma célula caiu sobre a superfície." };
return { ok: true, x0: u[0], z0: u[1], dx: v, nx: B, nz: C, zb: E, ativo: F, mat: G, nAtivas: J, avisos: y };
}
function m(s) {
var t = [];
if (!s || !s.nx || !s.nz || !(s.dx > 0)) t.push("Grade ausente.");
if (!s || !s.chuva || !s.chuva.mmh || !s.chuva.mmh.length || !(s.chuva.passoS > 0)) t.push("Chuva ausente.");
e(s && s.materiais).forEach(function (u, v) {
var w = u.nome || ("material " + (v + 1));
if (!(d(u.n, 0) > 0)) t.push("Falta o n de Manning de '" + w + "' (informar com fonte).");
if (u.metodo === "scs" && !(d(u.cn, 0) > 0 && u.cn <= 100)) t.push("Falta o CN de '" + w + "' (informar com fonte).");
if (u.metodo === "horton" && !(d(u.f0, -1) >= 0 && d(u.fc, -1) >= 0 && d(u.k, 0) > 0)) t.push("Faltam f0, fc e k (Horton) de '" + w + "' (informar com fonte).");
});
if (!e(s && s.materiais).length) t.push("Nenhum material definido.");
return t;
}
function n(s) {
var t = m(s);
if (t.length) return { ok: false, motivo: t[0], pendencias: t };
var u = s.nx, v = s.nz, w = u * v, x = s.dx, y = x * x;
var z = s.zb, A = s.ativo, B = s.mat || new Uint8Array(w), C = s.materiais;
var D = d(s.alfa, 0.7), E = d(s.theta, 0.9), F = d(s.hmin, 0.001), G = d(s.dtMax, 10), H = d(s.frMax, 1), I = d(s.declivSaida, 0.001);
var J = d(s.tFim, 3600), K = d(s.passoSaidaS, 60), L = d(s.passoVisS, 0);
var M = s.bordas || {};
var N = new Float64Array(w), O = new Float64Array(w), P = new Float64Array(w), Q = new Float64Array((u + 1) * v), R = new Float64Array(u * (v + 1));
var S = new Uint8Array(Q.length), T = new Uint8Array(R.length), U = new Uint8Array(w), V = new Uint32Array(w), W = new Uint32Array(w), X = new Float32Array(Q.length), Y = new Float32Array(R.length), Z = 0, _ = 0, $ = new Float64Array(Q.length), aa = new Float64Array(R.length), ba = new Float64Array(w), ca = new Float64Array(w), da = new Float64Array(w);
var ea = new Float32Array(w), fa = new Float32Array(w), ga = new Float32Array(w), ha = new Uint8Array(w), ia, ja, ka;
var la = typeof s.aoPasso === "function", ma = la ? new Float64Array(w) : null, na = la ? new Float32Array(w) : null;
var oa = e(s.classesRisco);
function pa(Va, Wa) { var Xa = Va * Wa, Ya; for (Ya = 0; Ya < oa.length; Ya++) if (Xa <= oa[Ya][0] && Va <= oa[Ya][1] && Wa <= oa[Ya][2]) return Ya + 1; return oa.length + 1; }
for (ka = 0; ka < w; ka++) { P[ka] = A[ka] ? C[B[ka]].n : 0.03; O[ka] = z[ka]; }
var qa = [];
function ra(Va, Wa) { return Va >= 0 && Va < u && Wa >= 0 && Wa < v && A[Wa * u + Va] === 1; }
var sa = ["x-", "x+", "z-", "z+"], ta = [-1, 1, 0, 0], ua = [0, 0, -1, 1];
var va = new Uint8Array(w), wa = [];
for (ja = 0; ja < v; ja++) for (ia = 0; ia < u; ia++) if (!A[ja * u + ia] && (ia === 0 || ja === 0 || ia === u - 1 || ja === v - 1)) { va[ja * u + ia] = 1; wa.push(ja * u + ia); }
while (wa.length) { ka = wa.pop(); var xa = ka % u, ya = (ka - xa) / u; for (var za = 0; za < 4; za++) { var Aa = xa + ta[za], Ba = ya + ua[za]; if (Aa >= 0 && Aa < u && Ba >= 0 && Ba < v && !A[Ba * u + Aa] && !va[Ba * u + Aa]) { va[Ba * u + Aa] = 1; wa.push(Ba * u + Aa); } } }
function Ca(Va, Wa) { return Va < 0 || Va >= u || Wa < 0 || Wa >= v || va[Wa * u + Va] === 1; }
for (ja = 0; ja < v; ja++) for (ia = 0; ia < u; ia++) {
ka = ja * u + ia; if (!A[ka]) continue;
for (var Da = 0; Da < 4; Da++) if (!ra(ia + ta[Da], ja + ua[Da]) && Ca(ia + ta[Da], ja + ua[Da])) {
var Ea = M[sa[Da]] === "livre", Fa = I;
if (Ea && ra(ia - ta[Da], ja - ua[Da])) Fa = Math.max(I, (z[(ja - ua[Da]) * u + (ia - ta[Da])] - z[ka]) / x);
if (Ea) qa.push([ka, Da, Fa]);
}
}
var Ga = [];
e(s.entradas).forEach(function (Va) {
var Wa = d(Va.q, 0);
if (Va.lado === "x-") for (ja = 0; ja < v; ja++) { if (A[ja * u]) Ga.push([ja * u, Wa]); }
else if (Va.lado === "x+") for (ja = 0; ja < v; ja++) { if (A[ja * u + u - 1]) Ga.push([ja * u + u - 1, Wa]); }
else if (Va.lado === "z-") for (ia = 0; ia < u; ia++) { if (A[ia]) Ga.push([ia, Wa]); }
else if (Va.lado === "z+") for (ia = 0; ia < u; ia++) { if (A[(v - 1) * u + ia]) Ga.push([(v - 1) * u + ia, Wa]); }
});
var Ha = [];
e(s.sumidouros).forEach(function (Va) {
var Wa = Math.floor((Va.x - s.x0) / x), Xa = Math.floor((Va.z - s.z0) / x);
if (ra(Wa, Xa)) Ha.push({ c: Xa * u + Wa, qmax: Math.max(0, d(Va.qmax, 0)), vol: 0, id: Va.id, qfn: typeof Va.qfn === "function" ? Va.qfn : null });
});
var Ia = [], Ja;
for (Ja = 0; Ja < C.length; Ja++) Ia.push(0);
for (ka = 0; ka < w; ka++) if (A[ka]) Ia[B[ka]]++;
var Ka = 0; for (ka = 0; ka < w; ka++) Ka += A[ka];
var La = s.chuva, Ma = La.mmh.length * La.passoS;
var Na = { t: 0, passos: 0, Pmm: 0, Ventrada: 0, Vchuva: 0, Vinf: 0, Vsaida: 0, Vsumi: 0, hmaxPasso: 0, tHorton: 0,
acSaida: 0, tUltSaida: 0, hidro: [[0, 0, 0]], proxSaida: K, proxVis: L > 0 ? L : Infinity, ultSaida: 0 };
var Oa = { ok: true, cfg: s, st: Na, h: N, zb: z, qx: Q, qz: R, hmax: ea, vmax: fa, rmax: ga, cmax: ha, nAtivas: Ka, area: Ka * y, tFim: J, fim: false,
avisos: (s.avisos || []).slice(), sumidouros: Ha, hidrograma: Na.hidro };
function Pa(Va, Wa) {
var Xa = Wa * (u + 1) + Va, Ya = Xa + 1, Za = Wa * u + Va, _a = Za + u, $a = 0, ab = 0, bb = 0, cb = 0;
if (X[Xa] > F) { $a += Q[Xa] / X[Xa]; ab++; } if (X[Ya] > F) { $a += Q[Ya] / X[Ya]; ab++; }
if (Y[Za] > F) { bb += R[Za] / Y[Za]; cb++; } if (Y[_a] > F) { bb += R[_a] / Y[_a]; cb++; }
Z = ab ? $a / ab : 0; _ = cb ? bb / cb : 0;
}
var Qa = 0, Ra = 0;
function Sa(Va, Wa) {
Pa(Va, Wa); var Xa = Wa * u + Va; Qa = N[Xa]; Ra = 0;
var Ya = Wa * (u + 1) + Va, Za = Ya + 1, _a = Wa * u + Va, $a = _a + u;
if (!(S[Ya] || S[Za] || T[_a] || T[$a])) return;
var ab = 0, bb = 0, cb = 0, db = 0;
if (X[Ya] > F) { ab += Q[Ya]; bb++; } if (X[Za] > F) { ab += Q[Za]; bb++; }
if (Y[_a] > F) { cb += R[_a]; db++; } if (Y[$a] > F) { cb += R[$a]; db++; }
var eb = bb ? ab / bb : 0, fb = db ? cb / db : 0, gb = Math.sqrt(eb * eb + fb * fb); if (!(gb > 0)) return;
var hb = z[Xa] + N[Xa], ib = Va > 0 && A[Xa - 1] ? z[Xa - 1] + N[Xa - 1] : hb, jb = Va < u - 1 && A[Xa + 1] ? z[Xa + 1] + N[Xa + 1] : hb, kb = Wa > 0 && A[Xa - u] ? z[Xa - u] + N[Xa - u] : hb, lb = Wa < v - 1 && A[Xa + u] ? z[Xa + u] + N[Xa + u] : hb;
var mb = (jb - ib) / (((Va < u - 1 && A[Xa + 1]) ? 1 : 0) + ((Va > 0 && A[Xa - 1]) ? 1 : 0) || 1) / x, nb = (lb - kb) / (((Wa < v - 1 && A[Xa + u]) ? 1 : 0) + ((Wa > 0 && A[Xa - u]) ? 1 : 0) || 1) / x;
var ob = Math.max(I, Math.sqrt(mb * mb + nb * nb)), pb = Math.pow(gb * P[Xa] / Math.sqrt(ob), 0.6);
if (!(pb > 0)) return;
Qa = pb; Z = eb / pb; _ = fb / pb; Ra = 1;
}
function Ta(Va) { var Wa = Math.floor(Va / La.passoS); return Wa >= 0 && Wa < La.mmh.length ? La.mmh[Wa] : 0; }
function Ua() {
var Va = Na.t, Wa = Math.max(Na.hmaxPasso, 0.005), Xa = Math.min(G, D * x / Math.sqrt(b * Wa));
var Ya = (Math.floor(Va / La.passoS + 1e-9) + 1) * La.passoS;
if (Va < Ma && Ya - Va < Xa) Xa = Ya - Va;
if (Na.proxSaida - Va < Xa) Xa = Na.proxSaida - Va;
if (Na.proxVis - Va < Xa) Xa = Na.proxVis - Va;
if (J - Va < Xa) Xa = J - Va;
if (Xa < 1e-6) Xa = 1e-6;
var Za = (1 - E) / 2, _a, $a, ab, bb, cb, db, eb, fb, gb, hb, ib;
for (ka = 0; ka < w; ka++) O[ka] = z[ka] + N[ka];
for (ja = 0; ja < v; ja++) for (ia = 1; ia < u; ia++) {
ib = ja * (u + 1) + ia; gb = ja * u + ia - 1; hb = gb + 1;
S[ib] = 0;
if (!A[gb] || !A[hb]) { $[ib] = 0; X[ib] = 0; continue; }
ab = O[gb]; bb = O[hb]; $a = Math.max(ab, bb) - Math.max(z[gb], z[hb]);
if ($a <= F) { $[ib] = 0; X[ib] = 0; continue; }
X[ib] = $a;
var jb = (ia > 1 && A[gb - 1]) ? Q[ib - 1] : Q[ib], kb = (ia < u - 1 && A[hb + 1]) ? Q[ib + 1] : Q[ib], lb = 0.5 * (P[gb] + P[hb]);
eb = E * Q[ib] + Za * (jb + kb) - b * $a * Xa * (bb - ab) / x;
fb = 1 + b * Xa * lb * lb * Math.abs(Q[ib]) / Math.pow($a, 7 / 3);
_a = eb / fb; var mb = H * $a * Math.sqrt(b * $a); if (_a > mb) { _a = mb; S[ib] = 1; } else if (_a < -mb) { _a = -mb; S[ib] = 1; }
$[ib] = _a;
}
for (ja = 1; ja < v; ja++) for (ia = 0; ia < u; ia++) {
ib = ja * u + ia; gb = (ja - 1) * u + ia; hb = gb + u;
T[ib] = 0;
if (!A[gb] || !A[hb]) { aa[ib] = 0; Y[ib] = 0; continue; }
ab = O[gb]; bb = O[hb]; $a = Math.max(ab, bb) - Math.max(z[gb], z[hb]);
if ($a <= F) { aa[ib] = 0; Y[ib] = 0; continue; }
Y[ib] = $a;
var nb = (ja > 1 && A[gb - u]) ? R[ib - u] : R[ib], ob = (ja < v - 1 && A[hb + u]) ? R[ib + u] : R[ib], pb = 0.5 * (P[gb] + P[hb]);
eb = E * R[ib] + Za * (nb + ob) - b * $a * Xa * (bb - ab) / x;
fb = 1 + b * Xa * pb * pb * Math.abs(R[ib]) / Math.pow($a, 7 / 3);
_a = eb / fb; var qb = H * $a * Math.sqrt(b * $a); if (_a > qb) { _a = qb; T[ib] = 1; } else if (_a < -qb) { _a = -qb; T[ib] = 1; }
aa[ib] = _a;
}
for (ka = 0; ka < w; ka++) ba[ka] = 0;
for (ja = 0; ja < v; ja++) for (ia = 1; ia < u; ia++) { ib = ja * (u + 1) + ia; _a = $[ib]; if (_a > 0) ba[ja * u + ia - 1] += _a; else if (_a < 0) ba[ja * u + ia] -= _a; }
for (ja = 1; ja < v; ja++) for (ia = 0; ia < u; ia++) { ib = ja * u + ia; _a = aa[ib]; if (_a > 0) ba[(ja - 1) * u + ia] += _a; else if (_a < 0) ba[ja * u + ia] -= _a; }
var rb = new Array(qa.length), sb, tb;
for (Ja = 0; Ja < qa.length; Ja++) {
ka = qa[Ja][0]; tb = N[ka]; rb[Ja] = 0;
if (tb > F) { rb[Ja] = Math.pow(tb, 5 / 3) * Math.sqrt(qa[Ja][2]) / P[ka]; var ub = H * tb * Math.sqrt(b * tb); if (rb[Ja] > ub) rb[Ja] = ub; ba[ka] += rb[Ja]; }
}
var vb = new Array(Ha.length);
for (Ja = 0; Ja < Ha.length; Ja++) { ka = Ha[Ja].c; vb[Ja] = 0; if (N[ka] > F) { vb[Ja] = (Ha[Ja].qfn ? Math.max(0, Ha[Ja].qfn(N[ka], Va, Xa, y)) : Ha[Ja].qmax) / x; ba[ka] += vb[Ja]; } }
for (ka = 0; ka < w; ka++) { da[ka] = 1; if (ba[ka] > 0) { var wb = N[ka] * x / Xa; if (ba[ka] > wb) da[ka] = wb / ba[ka]; } }
for (ka = 0; ka < w; ka++) ca[ka] = 0;
for (ja = 0; ja < v; ja++) for (ia = 1; ia < u; ia++) {
ib = ja * (u + 1) + ia; _a = $[ib]; if (_a === 0) { Q[ib] = 0; continue; }
gb = ja * u + ia - 1; hb = gb + 1;
if (_a > 0) _a *= da[gb]; else _a *= da[hb];
Q[ib] = _a; ca[gb] -= _a; ca[hb] += _a;
}
for (ja = 1; ja < v; ja++) for (ia = 0; ia < u; ia++) {
ib = ja * u + ia; _a = aa[ib]; if (_a === 0) { R[ib] = 0; continue; }
gb = (ja - 1) * u + ia; hb = gb + u;
if (_a > 0) _a *= da[gb]; else _a *= da[hb];
R[ib] = _a; ca[gb] -= _a; ca[hb] += _a;
}
var xb = 0;
for (Ja = 0; Ja < qa.length; Ja++) { ka = qa[Ja][0]; _a = rb[Ja] * da[ka]; ca[ka] -= _a; xb += _a * x * Xa; }
var yb = 0;
for (Ja = 0; Ja < Ga.length; Ja++) { ka = Ga[Ja][0]; ca[ka] += Ga[Ja][1]; yb += Ga[Ja][1] * x * Xa; }
var zb = 0;
for (Ja = 0; Ja < Ha.length; Ja++) { ka = Ha[Ja].c; _a = vb[Ja] * da[ka]; ca[ka] -= _a; var Ab = _a * x * Xa; Ha[Ja].vol += Ab; zb += Ab; }
var Bb = Ta(Va) / 3600000, Cb = Bb * Xa, Db = Na.Pmm, Eb = Db + Cb * 1000, Fb = new Array(C.length), Gb = new Array(C.length), Hb;
for (Ja = 0; Ja < C.length; Ja++) {
Hb = C[Ja]; Fb[Ja] = Cb; Gb[Ja] = Infinity;
if (Hb.metodo === "scs") { var Ib = d(Hb.lambda, 0.2); Fb[Ja] = (k(Eb, Hb.cn, Ib) - k(Db, Hb.cn, Ib)) / 1000; }
else if (Hb.metodo === "horton") { Gb[Ja] = (Hb.fc + (Hb.f0 - Hb.fc) * Math.exp(-Hb.k * Na.tHorton / 3600)) / 3600000 * Xa; }
}
if (Cb > 0 || Na.Pmm > 0) Na.tHorton += Xa;
Na.Pmm = Eb;
var Jb = 0, Kb = 0, Lb = 0;
if (la) ma.set(N);
for (ka = 0; ka < w; ka++) {
if (!A[ka]) continue;
var Mb = B[ka], Nb = N[ka] + Xa * ca[ka] / x + Fb[Mb];
if (C[Mb].metodo === "horton") { var Ob = Math.min(Gb[Mb], Math.max(0, Nb));
Nb -= Ob; Kb += Ob; Lb += Cb; if (la) na[ka] = Math.max(0, Cb - Ob); }
else { Kb += Cb - Fb[Mb]; Lb += Cb; if (la) na[ka] = Fb[Mb]; }
if (Nb < 0) { if (Nb < -1e-9) Oa.avisos.push("lâmina negativa corrigida"); Nb = 0; }
N[ka] = Nb; if (Nb > Jb) Jb = Nb;
}
Na.Ventrada += yb; Na.Vchuva += Lb * y; Na.Vinf += Kb * y; Na.Vsaida += xb; Na.Vsumi += zb; Na.acSaida += xb;
Na.hmaxPasso = Jb; Na.t = Va + Xa; Na.passos++;
if (la) s.aoPasso(Oa, Xa, { hPrev: ma, excP: na, qx: Q, qz: R, bnd: qa, qb: rb, sc: da, sumi: Ha, qsm: vb });
for (ja = 0; ja < v; ja++) for (ia = 0; ia < u; ia++) {
ka = ja * u + ia; var Pb = N[ka];
if (Pb > 0.01 && A[ka]) {
Sa(ia, ja); var Qb = Math.sqrt(Z * Z + _ * _), Rb = Qa; W[ka]++; if (Ra) V[ka]++;
if (Rb > ea[ka]) ea[ka] = Rb;
if (Qb > fa[ka]) fa[ka] = Qb; if (Qb * Rb > ga[ka]) ga[ka] = Qb * Rb;
if (oa.length) { var Sb = pa(Rb, Qb); if (Sb > ha[ka]) ha[ka] = Sb; }
} else if (Pb > ea[ka]) ea[ka] = Pb;
}
if (Na.t >= Na.proxSaida - 1e-9) {
var Tb = Na.t - Na.ultSaida; Na.hidro.push([Na.t, Tb > 0 ? Na.acSaida / Tb : 0, Ta(Na.t - 1e-6)]);
Na.acSaida = 0; Na.ultSaida = Na.t; Na.proxSaida += K;
}
if (Na.t >= J - 1e-9) Oa.fim = true;
}
Oa.avancar = function (Va, Wa) {
var Xa = 0; Va = Math.min(Va == null ? J : Va, J);
while (!Oa.fim && Na.t < Va - 1e-9 && Xa < (Wa || 1e9)) { Ua(); Xa++; }
return Xa;
};
Oa.visPronta = function () { if (Na.t >= Na.proxVis - 1e-9) { Na.proxVis += L; return true; } return false; };
Oa.exibicao = function () {
var Va = new Float32Array(w), Wa = new Float32Array(w), Xa = new Float32Array(w), Ya = new Uint8Array(w);
for (ja = 0; ja < v; ja++) for (ia = 0; ia < u; ia++) { ka = ja * u + ia; var Za = N[ka]; Xa[ka] = Za; if (Za > 0.01) { Sa(ia, ja); Va[ka] = Z; Wa[ka] = _; Xa[ka] = Qa; Ya[ka] = Ra; } }
return { h: Xa, u: Va, w: Wa, rapido: Ya };
};
Oa.velocidades = function () { var Va = Oa.exibicao(); return { u: Va.u, w: Va.w }; };
Oa.rapidas = function () { var Va = new Uint8Array(w); for (var Wa = 0; Wa < w; Wa++) if (V[Wa] >= 5 && V[Wa] >= 0.5 * W[Wa]) Va[Wa] = 1; return Va; };
Oa.nRapidas = function () { var Va = 0, Wa = Oa.rapidas(); for (var Xa = 0; Xa < w; Xa++) Va += Wa[Xa]; return Va; };
Oa.armazenado = function () { var Va = 0; for (ka = 0; ka < w; ka++) Va += N[ka]; return Va * y; };
Oa.balanco = function () {
var Va = Oa.armazenado(), Wa = Na.Vchuva + Na.Ventrada, Xa = Na.Vinf + Na.Vsaida + Na.Vsumi + Va, Ya = Wa > 0 ? Math.abs(Wa - Xa) / Wa : 0;
return { chuva: Na.Vchuva, entradas: Na.Ventrada, entrou: Wa, infiltrado: Na.Vinf, saida: Na.Vsaida, sumidouros: Na.Vsumi, armazenado: Va, erroRel: Ya };
};
Oa.resumo = function () {
var Va = Oa.balanco(), Wa = 0, Xa = 0, Ya = 0, Za = 0, _a = 0, $a;
Na.hidro.forEach(function (bb) { if (bb[1] > Wa) { Wa = bb[1]; Xa = bb[0]; } });
for ($a = 0; $a < w; $a++) { if (ea[$a] > Ya) Ya = ea[$a]; if (fa[$a] > Za) Za = fa[$a]; if (ga[$a] > _a) _a = ga[$a]; }
var ab = []; if (oa.length) { for ($a = 0; $a <= oa.length; $a++) ab.push(0); for ($a = 0; $a < w; $a++) if (A[$a] && ha[$a] > 0) ab[ha[$a] - 1] += y; }
return { nRapidas: Oa.nRapidas(), areaClasse: ab, balanco: Va, picoQ: Wa, tPicoS: Xa, hMax: Ya, vMax: Za, hvMax: _a, passos: Na.passos, tS: Na.t, areaM2: Oa.area, chuvaMm: Va.chuva / Oa.area * 1000 };
};
return Oa;
}
function o(s, t) { var u = n(s); if (!u.ok) return u; u.avancar(t); return u; }
function p(s) {
var t = ["tempo_min;vazao_saida_m3_s;intensidade_mm_h"];
s.hidrograma.forEach(function (u) { t.push([u[0] / 60, u[1], u[2]].map(function (v) { return (Math.round(v * 1e5) / 1e5).toString().replace(".", ","); }).join(";")); });
return t.join("\r\n");
}
function q(s) { return s + (s === 1 ? " célula em escoamento rápido" : " células em escoamento rápido") + " (Fr>1): velocidade e lâmina corrigidas pela normal de Manning; o esquema inercial local não representa regime supercrítico."; }
var r = { avisoRapido: q, G: b, intensidadeIDF: f, hietogramaBlocos: g, chuvaConstante: h, MATERIAIS_ROTULO: i,
scsQ: k, scsS: j, montarGrade: l, validar: m, criar: n, simular: o, csvHidrograma: p };
a.InfAgua = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
