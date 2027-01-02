/*RA:6ae8004247e21c7242ce36f7e2063995:99b8a28f9e18a38e33cd5159a5c0dfed*/
(function (a) {
"use strict";
var b = 0, c = 1, d = 2, e = 3, f = -9.81, g = 0.16;
function h(j) {
var k = j.h || 0.005, l = Math.ceil((j.x1 - j.x0) / k) + 2, m = Math.ceil((j.y1 - j.y0) / k) + 2, n = l * m, o = j.x0 - k, p = j.y0 - k, q = Math.round(n * 5), r = 7;
function s() { r = (r * 16807) % 2147483647; return r / 2147483647; }
var t = new Float32Array(n), u = new Float32Array(n), v = new Float32Array(n), w = new Float32Array(n), x = new Float32Array(n), y = new Float32Array(n), z = new Float32Array(n), A = new Float32Array(n), B = new Uint8Array(n), C = new Float32Array(n), D = new Uint8Array(n), E = new Float32Array(n);
var F = new Float32Array(q), G = new Float32Array(q), H = new Float32Array(q), I = new Float32Array(q), J = new Uint8Array(q), K = 0, L = 4, M, N, O;
var P = k * 0.3, Q = 2.2 * P, R = Math.ceil(l * k / Q) + 1, S = Math.ceil(m * k / Q) + 1, T = new Int32Array(R * S + 1), U = new Int32Array(q);
for (M = 0; M < l; M++) for (N = 0; N < m; N++) z[M * m + N] = M === 0 || N === 0 || M === l - 1 || j.solido(o + (M + 0.5) * k, p + (N + 0.5) * k) ? 0 : 1;
function V(ya, za) { var Aa = Math.floor((ya - o) / k), Ba = Math.floor((za - p) / k); return Aa > 0 && Ba > 0 && Aa < l && Ba < m && z[Aa * m + Ba] > 0; }
function W(ya, za, Aa, Ba, Ca) { if (K >= q) return; F[K] = ya; G[K] = za; H[K] = Aa; I[K] = Ba; J[K] = Ca; K++; }
function X(ya) { K--; F[ya] = F[K]; G[ya] = G[K]; H[ya] = H[K]; I[ya] = I[K]; J[ya] = J[K]; }
for (M = 1; M < l; M++) for (N = 1; N < m; N++) for (O = 0; O < 4; O++) {
var Y = o + (M + 0.25 + 0.5 * (O & 1)) * k, Z = p + (N + 0.25 + 0.5 * (O >> 1)) * k; if (Z > j.nivel || !V(Y, Z)) continue;
W(Y + (s() - 0.5) * 0.1 * k, Z + (s() - 0.5) * 0.1 * k, 0, 0, Z > j.nivel - (j.oleo || 0) && !(j.noSifao && j.noSifao(Y, Z)) ? c : b);
}
var _ = K, $ = 0, aa = 0, ba = 0, ca = 0, da = 0, ea = 0, fa = 0; for (O = 0; O < K; O++) if (J[O] === c) $++; ea = $;
for (M = 1; M < l; M++) if (V(o + (M + 0.5) * k, j.nivel + k)) da += k;
var ga = l * 2, ha = m * 2, ia = new Float32Array(ga * ha * 4), ja = new Float32Array(ga * ha * 4), ka = new Float32Array(ga), la = new Float32Array(ga), ma = new Float32Array(ga);
var na = new Float32Array(ga * ha); (function () { var ya, za, Aa, Ba, Ca, Da, Ea; for (M = 1; M < l; M++) for (N = 1; N < m; N++) { if (!z[M * m + N]) continue; for (O = 0; O < 4; O++) { ya = (M + 0.25 + 0.5 * (O & 1)) * 2 - 0.5; za = (N + 0.25 + 0.5 * (O >> 1)) * 2 - 0.5; Aa = Math.round(ya); Ba = Math.round(za); for (Ca = -1; Ca <= 1; Ca++) for (Da = -1; Da <= 1; Da++) { if (Aa + Ca < 0 || Ba + Da < 0 || Aa + Ca >= ga || Ba + Da >= ha) continue; Ea = 1 - ((ya - Aa - Ca) * (ya - Aa - Ca) + (za - Ba - Da) * (za - Ba - Da)) / 3.4; if (Ea > 0) na[(Ba + Da) * ga + Aa + Ca] += Ea * Ea; } } } for (O = 0; O < na.length; O++) na[O] = Math.max(1.0, na[O]) * 0.6; })();
function oa() {
var ya, za, Aa, Ba, Ca, Da, Ea, Fa, Ga = 4 * P * P, Ha, Ia, Ja; T.fill(0);
for (ya = 0; ya < K; ya++) T[Math.min(R - 1, Math.floor((F[ya] - o) / Q)) * S + Math.min(S - 1, Math.floor((G[ya] - p) / Q))]++;
for (za = 0, Ba = 0; za < R * S; za++) { Ba += T[za]; T[za] = Ba; } T[R * S] = Ba;
for (ya = 0; ya < K; ya++) U[--T[Math.min(R - 1, Math.floor((F[ya] - o) / Q)) * S + Math.min(S - 1, Math.floor((G[ya] - p) / Q))]] = ya;
for (ya = 0; ya < K; ya++) {
Ia = Math.floor((F[ya] - o) / Q); Ja = Math.floor((G[ya] - p) / Q);
for (za = Math.max(0, Ia - 1); za <= Math.min(R - 1, Ia + 1); za++) for (Aa = Math.max(0, Ja - 1); Aa <= Math.min(S - 1, Ja + 1); Aa++)
for (Ba = T[za * S + Aa]; Ba < T[za * S + Aa + 1]; Ba++) {
Ca = U[Ba]; if (Ca <= ya) continue; Da = F[Ca] - F[ya]; Ea = G[Ca] - G[ya]; Fa = Da * Da + Ea * Ea; if (Fa > Ga || Fa === 0) continue;
Ha = Math.sqrt(Fa); Ha = 0.5 * (2 * P - Ha) / Ha; Da *= Ha; Ea *= Ha; if (V(F[ya] - Da, G[ya] - Ea)) { F[ya] -= Da; G[ya] -= Ea; } if (V(F[Ca] + Da, G[Ca] + Ea)) { F[Ca] += Da; G[Ca] += Ea; }
}
}
}
function pa() {
var ya, za, Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa; x.set(t); y.set(u); v.fill(0); w.fill(0); t.fill(0); u.fill(0); C.fill(0); D.fill(0);
for (ya = 0; ya < n; ya++) B[ya] = z[ya] ? 0 : 2;
for (ya = 0; ya < K; ya++) { Da = Math.floor((F[ya] - o) / k) * m + Math.floor((G[ya] - p) / k); if (B[Da] === 0) B[Da] = 1; if (D[Da] < 250) D[Da]++; if (J[ya] === c) C[Da]++; }
for (ya = 0; ya < n; ya++) if (D[ya]) C[ya] /= D[ya];
for (za = 0; za < 2; za++) {
Aa = za ? u : t; var Pa = za ? w : v, Qa = za ? I : H, Ra = za ? 0.5 : 0, Sa = za ? 0 : 0.5;
for (ya = 0; ya < K; ya++) {
Ba = (F[ya] - o) / k - Ra; Ca = (G[ya] - p) / k - Sa; Da = Math.max(0, Math.min(l - 2, Math.floor(Ba))); Ea = Math.max(0, Math.min(m - 2, Math.floor(Ca))); Fa = Ba - Da; Ga = Ca - Ea;
Ha = (1 - Fa) * (1 - Ga); Ia = Fa * (1 - Ga); Ja = Fa * Ga; Ka = (1 - Fa) * Ga; La = Da * m + Ea; Ma = Qa[ya];
Aa[La] += Ma * Ha; Pa[La] += Ha; Aa[La + m] += Ma * Ia; Pa[La + m] += Ia; Aa[La + m + 1] += Ma * Ja; Pa[La + m + 1] += Ja; Aa[La + 1] += Ma * Ka; Pa[La + 1] += Ka;
}
for (ya = 0; ya < n; ya++) if (Pa[ya] > 0) Aa[ya] /= Pa[ya];
}
for (Na = 0; Na < l; Na++) for (Oa = 0; Oa < m; Oa++) { ya = Na * m + Oa; if (B[ya] === 2 || (Na > 0 && B[ya - m] === 2)) t[ya] = 0; if (B[ya] === 2 || (Oa > 0 && B[ya - 1] === 2)) u[ya] = 0; }
x.set(t); y.set(u);
}
function qa() {
var ya, za, Aa, Ba, Ca, Da, Ea, Fa; A.fill(0);
for (ya = 0; ya < K; ya++) { za = (F[ya] - o) / k - 0.5; Aa = (G[ya] - p) / k - 0.5; Ba = Math.floor(za); Ca = Math.floor(Aa); if (Ba < 0 || Ca < 0 || Ba > l - 2 || Ca > m - 2) continue; Da = za - Ba; Ea = Aa - Ca; Fa = Ba * m + Ca;
A[Fa] += (1 - Da) * (1 - Ea); A[Fa + m] += Da * (1 - Ea); A[Fa + m + 1] += Da * Ea; A[Fa + 1] += (1 - Da) * Ea; }
}
function ra(ya, za) {
var Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka;
for (Da = 0; Da < n; Da++) { if (B[Da] !== 1) { E[Da] = 0; continue; } Ja = E[Da] *= 0.97; if (!Ja) continue; t[Da] -= z[Da - m] * Ja; t[Da + m] += z[Da + m] * Ja; u[Da] -= z[Da - 1] * Ja; u[Da + 1] += z[Da + 1] * Ja; }
for (Aa = 0; Aa < ya; Aa++) for (Ba = 1; Ba < l - 1; Ba++) for (Ca = 1; Ca < m - 1; Ca++) {
Da = Ba * m + Ca; if (B[Da] !== 1) continue; Ea = z[Da - m]; Fa = z[Da + m]; Ha = z[Da - 1]; Ga = z[Da + 1]; Ia = Ea + Fa + Ha + Ga; if (!Ia) continue;
Ja = t[Da + m] - t[Da] + u[Da + 1] - u[Da]; Ka = A[Da] - L; if (Ka > 0) Ja -= 0.18 * Ka * k / za * 0.25;
Ja = -1.9 * Ja / Ia; E[Da] += Ja; t[Da] -= Ea * Ja; t[Da + m] += Fa * Ja; u[Da] -= Ha * Ja; u[Da + 1] += Ga * Ja;
}
var La = Math.pow(0.02, za * 2.2); for (Da = m; Da < n; Da++) { if (C[Da] > 0.5 && p + (Da % m) * k > j.nivel + fa - 1.5 * Math.max(0.02, ea * k * k / 4 / Math.max(da, 0.05))) { t[Da] *= La; u[Da] *= La; } }
}
function sa(ya) {
var za, Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja, Ka, La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua = Math.exp(-ya * 0.8);
for (Aa = 0; Aa < 2; Aa++) {
Ma = Aa ? u : t; Na = Aa ? y : x; Oa = Aa ? w : v; Ra = Aa ? I : H; Pa = Aa ? 0.5 : 0; Qa = Aa ? 0 : 0.5;
for (za = 0; za < K; za++) {
Ba = (F[za] - o) / k - Pa; Ca = (G[za] - p) / k - Qa; Da = Math.max(0, Math.min(l - 2, Math.floor(Ba))); Ea = Math.max(0, Math.min(m - 2, Math.floor(Ca))); Fa = Ba - Da; Ga = Ca - Ea; Ha = Da * m + Ea;
Ia = Oa[Ha] > 0 ? (1 - Fa) * (1 - Ga) : 0; Ja = Oa[Ha + m] > 0 ? Fa * (1 - Ga) : 0; Ka = Oa[Ha + m + 1] > 0 ? Fa * Ga : 0; La = Oa[Ha + 1] > 0 ? (1 - Fa) * Ga : 0; var Va = Ia + Ja + Ka + La; if (Va <= 0) continue;
Sa = (Ia * Ma[Ha] + Ja * Ma[Ha + m] + Ka * Ma[Ha + m + 1] + La * Ma[Ha + 1]) / Va; Ta = Sa - (Ia * Na[Ha] + Ja * Na[Ha + m] + Ka * Na[Ha + m + 1] + La * Na[Ha + 1]) / Va;
Ra[za] = (J[za] === c ? Sa : g * Sa + (1 - g) * (Ra[za] + Ta)) * Ua;
}
}
}
function ta(ya, za) {
var Aa, Ba, Ca, Da, Ea, Fa, Ga = j.nivel + fa - 1.5 * Math.max(0.02, ea * k * k / 4 / Math.max(da, 0.05)); for (Aa = 0; Aa < K; Aa++) {
I[Aa] += za * ya * (J[Aa] === c ? 0.9 : J[Aa] === e ? 0.997 : 1);
Ba = F[Aa] + H[Aa] * ya; Ca = G[Aa] + I[Aa] * ya;
if (J[Aa] === c) { Da = Math.floor((F[Aa] - o) / k); Ea = Math.floor((G[Aa] - p) / k); Fa = Da * m + Ea; if (B[Fa + 1] === 1 && (C[Fa + 1] < 0.9 || Ca < Ga)) Ca += (Ca < Ga ? 0.13 : 0.06) * ya; }
if (V(Ba, Ca)) { F[Aa] = Ba; G[Aa] = Ca; } else if (V(Ba, G[Aa])) { F[Aa] = Ba; I[Aa] = 0; } else if (V(F[Aa], Ca)) { G[Aa] = Ca; H[Aa] = 0; } else { H[Aa] = 0; I[Aa] = 0; }
}
}
function ua(ya, za) {
var Aa = j.entrada, Ba, Ca, Da, Ea, Fa = za.Q > 0 ? za.Q / 1000 / (za.largura || 0.24) / (k * k / 4) * ya : 0; ba += Fa; Ca = Math.floor(ba); ba -= Ca;
for (Ba = 0; Ba < Ca; Ba++) { Da = Aa.x + s() * k * 2; Ea = s() < (za.sabao || 0) ? d : s() < (za.oleo || 0) ? c : b; if (V(Da, Aa.y + k)) W(Da, Aa.y + k * (0.3 + 1.6 * s()), (za.v || 0.5) * 0.6, 0, Ea); }
var Ga = _ + (za.sobe || 0) * da * 4 / (k * k), Ha = Math.ceil(Fa * 2 + 2); ca = K - Ga;
for (Ba = K - 1; Ba >= 0 && ca > 0.5 && Ha > 0; Ba--) if (F[Ba] > j.saida.x && G[Ba] > j.nivel - k) { if (J[Ba] === c || J[Ba] === e) aa++; X(Ba); ca--; Ha--; }
}
function va(ya) {
var za, Aa, Ba = 1 - Math.exp(-ya * 1.6); var Ca = xa._sb || (xa._sb = new Uint8Array(n)); Ca.fill(0);
for (za = 0; za < K; za++) if (J[za] === d) { Aa = Math.floor((F[za] - o) / k) * m + Math.floor((G[za] - p) / k); Ca[Aa] = 1; Ca[Aa + 1] = 1; Ca[Aa - 1] = 1; Ca[Aa + m] = 1; Ca[Aa - m] = 1; }
for (za = 0; za < K; za++) if (J[za] === c) { Aa = Math.floor((F[za] - o) / k) * m + Math.floor((G[za] - p) / k); if (Ca[Aa] && s() < Ba) J[za] = e; }
}
function wa(ya, za) {
var Aa, Ba, Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja = k / 2, Ka, La, Ma = Math.min(1, ya * 14); ja.fill(0);
for (Aa = 0; Aa < K; Aa++) {
Ba = (F[Aa] - o) / Ja - 0.5; Ca = (G[Aa] - p) / Ja - 0.5; Da = Math.round(Ba); Ea = Math.round(Ca); Ka = J[Aa]; La = Math.min(1, Math.sqrt(H[Aa] * H[Aa] + I[Aa] * I[Aa]) * 1.6);
for (Fa = -1; Fa <= 1; Fa++) for (Ga = -1; Ga <= 1; Ga++) { var Na = Da + Fa, Oa = Ea + Ga; if (Na < 0 || Oa < 0 || Na >= ga || Oa >= ha) continue; var Pa = Ba - Na, Qa = Ca - Oa; Ha = 1 - (Pa * Pa + Qa * Qa) / 3.4; if (Ha <= 0) continue; Ha *= Ha; Ia = (Oa * ga + Na) * 4; ja[Ia] += Ha; if (Ka === c) ja[Ia + 1] += Ha; else if (Ka === e) ja[Ia + 2] += Ha; else if (Ka === d) ja[Ia + 2] += Ha * 0.45; ja[Ia + 3] += Ha * La; }
}
for (Aa = 0; Aa < ia.length; Aa += 4) { Ha = ja[Aa]; var Ra = Ha > 1e-4 ? 1 / Ha : 0; ia[Aa] += (Math.min(1, Ha / na[Aa >> 2]) - ia[Aa]) * Ma; for (Fa = 1; Fa < 4; Fa++) if (Ra) ia[Aa + Fa] += (ja[Aa + Fa] * Ra - ia[Aa + Fa]) * Ma; }
for (Da = 0; Da < ga; Da++) { ma[Da] = -1e9; for (Ea = ha - 1; Ea > 0; Ea--) if (ia[(Ea * ga + Da) * 4] > 0.5) { ma[Da] = p + (Ea + 0.5) * Ja; break; } }
var Sa = za && za.sabao > 0 && za.Q > 0 ? 0.0042 * za.sabao * Math.min(1, za.Q / 0.3) : 0, Ta = j.entrada.x; la.set(ka);
for (Da = 1; Da < ga - 1; Da++) {
if (ma[Da] < -1e8 || (j.noSifao && j.noSifao(o + (Da + 0.5) * Ja, j.nivel - k))) { ka[Da] = 0; continue; }
var Ua = ma[Da - 1] > -1e8 ? la[Da - 1] : la[Da], Va = ma[Da + 1] > -1e8 && !(j.noSifao && j.noSifao(o + (Da + 1.5) * Ja, j.nivel - k)) ? la[Da + 1] : la[Da], Wa = (o + Da * Ja - Ta) / 0.11;
ka[Da] = Math.max(0, Math.min(j.y1 - ma[Da] - 0.004, la[Da] + 0.42 * (Ua + Va - 2 * la[Da]) + ya * (Sa * (0.55 + 1.1 * Math.exp(-Wa * Wa)) - la[Da] * 0.028)));
}
}
var xa = {
nx: ga, ny: ha, campo: ia, espuma: ka, topo: ma, x0: o, y0: p, x1: o + l * k, y1: p + m * k, h: k,
passo: function (ya, za) {
za = za || {}; ya = Math.min(ya, 1 / 30); var Aa = Math.max(2, Math.ceil(ya * 120)), Ba = ya / Aa, Ca;
for (Ca = 0; Ca < Aa; Ca++) { ua(Ba, za); ta(Ba, f); if (Ca === 0) oa(); pa(); qa(); ra(xa.iteracoes, Ba); sa(Ba); }
va(ya); if (za.colher) for (Ca = K - 1; Ca >= 0; Ca--) if (J[Ca] === c && s() < za.colher * ya) X(Ca);
ea = 0; for (Ca = 0; Ca < K; Ca++) if (J[Ca] === c) ea++; fa = za.sobe || 0; wa(ya, za);
},
iteracoes: 18,
contar: function () { var ya = [0, 0, 0, 0], za; for (za = 0; za < K; za++) ya[J[za]]++; return { total: K, agua: ya[0], oleo: ya[1], sabao: ya[2], emulsao: ya[3], oleoInicial: $, oleoSaiu: aa, inicial: _ }; },
altura: function (ya) { var za, Aa = 0, Ba = 0; for (za = 0; za < K; za++) if (J[za] === ya) { Aa += G[za]; Ba++; } return Ba ? Aa / Ba : null; },
particulas: function () { return { n: K, x: F, y: G, tipo: J }; }
};
wa(1, null);
return xa;
}
var i = { VERSAO: 1, criar: h, TIPOS: { AGUA: b, OLEO: c, SABAO: d, EMULSAO: e } };
a.HidSimFluido = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
