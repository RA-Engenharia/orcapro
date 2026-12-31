/*RA:94d6e4fa0d40764ab9b3c63765e7320a:e1dfe1084b7ae5968dea76ec42c211fc*/
(function (a) {
"use strict";
var b = 333;
var c = 0.1317;
var d = 0.001 * 25.4;
function e(s) { return typeof s === "number" && isFinite(s); }
function f(s, t) { if (s == null || s === "") return t; var u = Number(s); return isFinite(u) ? u : t; }
function g(s) { return Array.isArray(s) ? s : []; }
function h(s, t, u) {
var v = Math.max(0, u);
if (!(v < Infinity)) return t.Bmax;
if (s === "exp") return t.Bmax * (1 - Math.exp(-t.KB * v));
if (s === "sat") return t.Bmax * v / (t.KB + v);
return Math.min(t.Bmax, t.KB * Math.pow(v, t.NB));
}
function i(s, t, u) {
if (!(u > 0)) return 0;
if (s === "exp") return u >= t.Bmax ? Infinity : -Math.log(1 - u / t.Bmax) / t.KB;
if (s === "sat") return u >= t.Bmax ? Infinity : t.KB * u / (t.Bmax - u);
if (t.NB === 0) return 0;
return Math.pow(u / t.KB, 1 / t.NB);
}
function j(s, t, u, v, w) {
if (!(s > 0) || !(t >= d)) return 0;
return s * (1 - Math.exp(-u * Math.pow(t, v) * w / 3600));
}
function k(s, t, u, v, w, x, y, z) {
y = f(y, 11.8); z = f(z, 0.56);
if (!(s > 0) || !(t > 0)) return 0;
return y * Math.pow(s * t, z) * u * v * w * x;
}
function l(s) {
var t = s.nx, u = s.nz, v = t * u, w = new Float32Array(v), x = new Float32Array(v), y = new Float32Array(v), z, A, B, C = s.dx;
for (A = 0; A < u; A++) for (z = 0; z < t; z++) {
B = A * t + z; if (!s.ativo[B]) continue;
var D = z < t - 1 && s.ativo[B + 1], E = z > 0 && s.ativo[B - 1], F = A < u - 1 && s.ativo[B + t], G = A > 0 && s.ativo[B - t], H = 0, I = 0;
if (D && E) H = (s.zb[B + 1] - s.zb[B - 1]) / (2 * C); else if (D) H = (s.zb[B + 1] - s.zb[B]) / C; else if (E) H = (s.zb[B] - s.zb[B - 1]) / C;
if (F && G) I = (s.zb[B + t] - s.zb[B - t]) / (2 * C); else if (F) I = (s.zb[B + t] - s.zb[B]) / C; else if (G) I = (s.zb[B] - s.zb[B - t]) / C;
var J = Math.sqrt(H * H + I * I); w[B] = J / Math.sqrt(1 + J * J); x[B] = Math.abs(H); y[B] = Math.abs(I);
}
return { sen: w, ax: x, az: y };
}
function m(s) {
var t = s.nx, u = s.nz, v = t * u, w = s.dx * s.dx, x = new Float64Array(v), y = [], z, A, B, C;
for (z = 0; z < v; z++) if (s.ativo[z]) y.push(z);
y.sort(function (P, Q) { return s.zb[Q] - s.zb[P]; });
var D = [-1, 1, 0, 0, -1, 1, -1, 1], E = [0, 0, -1, 1, -1, -1, 1, 1], F = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2], G = [0.5, 0.5, 0.5, 0.5, 0.354, 0.354, 0.354, 0.354];
for (A = 0; A < y.length; A++) {
z = y[A]; B = z % t; C = (z - B) / t; var H = x[z] + w, I = [0, 0, 0, 0, 0, 0, 0, 0], J = 0, K;
for (K = 0; K < 8; K++) {
var L = B + D[K], M = C + E[K]; if (L < 0 || M < 0 || L >= t || M >= u) continue;
var N = M * t + L; if (!s.ativo[N]) continue;
var O = s.zb[z] - s.zb[N]; if (O > 0) { I[K] = O / (F[K] * s.dx) * G[K] * s.dx; J += I[K]; }
}
if (J > 0) for (K = 0; K < 8; K++) if (I[K] > 0) x[(C + E[K]) * t + (B + D[K])] += H * I[K] / J;
}
return x;
}
function n(s) { var t = (s / 0.0896) / (3 * Math.pow(s, 0.8) + 0.56); return t / (1 + t); }
function o(s, t) {
t = t || {}; var u = t.LmaxM == null ? b : f(t.LmaxM, b); var v = t.metodo === "moore-burch" ? "moore-burch" : "desmet-govers", w = s.nx * s.nz, x = s.dx, y = x * x, z = new Float32Array(w), A;
var B = l(s), C = m(s), D = f(t.mMB, 0.4), E = f(t.nMB, 1.3);
for (A = 0; A < w; A++) {
if (!s.ativo[A]) continue;
var F = Math.max(B.sen[A], 1e-6), G = C[A];
if (u > 0 && G > u * x - y) G = Math.max(0, u * x - y);
if (v === "moore-burch") { var H = (G + y) / x; z[A] = (D + 1) * Math.pow(H / 22.13, D) * Math.pow(F / 0.0896, E); continue; }
var I = n(F), J = B.ax[A] + B.az[A], K = Math.sqrt(B.ax[A] * B.ax[A] + B.az[A] * B.az[A]), L = K > 0 ? J / K : 1;
var M = (Math.pow(G + y, I + 1) - Math.pow(G, I + 1)) / (Math.pow(x, I + 2) * Math.pow(L, I) * Math.pow(22.13, I));
var N = (F / Math.sqrt(1 - F * F)) < 0.09 ? 10.8 * F + 0.03 : 16.8 * F - 0.50;
z[A] = M * N;
}
return { ok: true, ls: z, metodo: v, ain: C, sen: B.sen };
}
function p(s, t) {
var u = [], v = g(s && s.poluentes), w = g(s && s.classes);
if (!v.length) u.push("Nenhum poluente escolhido.");
if (!w.length) u.push("Nenhum uso do solo definido.");
if (!s || !s.lu || !t || s.lu.length !== t.nx * t.nz) u.push("Mapa de uso do solo ausente ou de tamanho diferente da grade.");
if (!(f(s && s.diasSecos, -1) >= 0)) u.push("Falta o número de dias secos antes da chuva (acúmulo inicial).");
w.forEach(function (x) {
v.forEach(function (z) {
var A = x.poluentes ? x.poluentes[z.id] : undefined;
if (A === null) return;
if (!A) { u.push("Uso '" + x.nome + "' / " + z.id + ": faltam os parâmetros de acúmulo e lavagem (informar com fonte)."); return; }
if (["pot", "exp", "sat"].indexOf(A.tipo) < 0) u.push("Uso '" + x.nome + "' / " + z.id + ": escolha a forma do acúmulo.");
if (!(f(A.Bmax, -1) >= 0)) u.push("Uso '" + x.nome + "' / " + z.id + ": falta Bmax.");
if (!(f(A.KB, 0) > 0) && !(A.tipo === "pot" && f(A.KB, -1) >= 0)) u.push("Uso '" + x.nome + "' / " + z.id + ": falta KB.");
if (A.tipo === "pot" && !(f(A.NB, -1) >= 0)) u.push("Uso '" + x.nome + "' / " + z.id + ": falta NB.");
if (!(f(A.C1, -1) >= 0) || !(f(A.C2, -1) >= 0)) u.push("Uso '" + x.nome + "' / " + z.id + ": faltam C1 e C2 da lavagem.");
});
if (s && s.musle && s.musle.ativo) {
var y = x.musle;
if (!y || !(f(y.K, -1) >= 0) || !(f(y.C, -1) >= 0) || !(f(y.P, -1) >= 0)) u.push("Uso '" + x.nome + "': faltam K, C e P da MUSLE (informar com fonte).");
}
});
if (s && s.musle && s.musle.ativo && s.musle.unidadeK !== "us" && s.musle.unidadeK !== "si") u.push("Informe a unidade do K da MUSLE (americano ou SI): a constante 11,8 exige o K americano.");
if (s && s.musle && s.musle.ativo && !(s.ls && t && s.ls.length === t.nx * t.nz)) u.push("LS da superfície não calculado.");
return u;
}
function q(s, t) {
var u = p(s, t);
if (u.length) return { ok: false, motivo: u[0], pendencias: u };
var v = t.nx, w = t.nz, x = v * w, y = t.dx, z = y * y, A = z / 1e4, B = t.ativo, C = s.poluentes, D = C.length, E = s.classes, F = s.lu;
var G = f(s.diasSecos, 0), H = s.musle && s.musle.ativo ? s.musle : null, I = s.sub || new Uint8Array(x), J = Math.max(1, g(s.subNomes).length);
var K = [], L = [], M = [], N = [], O = [], P = [], Q = [], R = [], S, T, U;
var V = []; var W = [];
for (S = 0; S < D; S++) {
K.push(new Float64Array(x)); L.push(new Float64Array(x)); M.push(new Uint8Array(x)); N.push(new Float32Array(x)); O.push(new Float64Array(x)); P.push(new Float64Array(x)); Q.push(new Float64Array(x)); R.push(new Float64Array(x));
V.push({ M0: 0, adicionado: 0, lavado: 0, exportado: 0, sumidouros: 0 });
W.push(E.map(function (oa) { var pa = oa.poluentes[C[S].id]; return pa ? { tipo: pa.tipo, Bmax: Number(pa.Bmax), KB: Number(pa.KB), NB: f(pa.NB, 1), C1: Number(pa.C1), C2: Number(pa.C2) } : null; }));
for (T = 0; T < x; T++) if (B[T]) {
var X = W[S][F[T]]; if (!X) continue;
var Y = h(X.tipo, X, G); K[S][T] = Y * A; L[S][T] = G; M[S][T] = 2; N[S][T] = Y; V[S].M0 += Y * A;
}
}
var Z = [], _ = 0; for (T = 0; T < x; T++) _ += B[T];
if (H && f(H.SDR, 1) !== 1) Z.push("SDR diferente de 1: a MUSLE ja estima o sedimento ENTREGUE na saida da bacia; aplicar o SDR conta a perda duas vezes.");
var $ = 60, aa = null, ba = { t: [], volOut: [], massa: [], genSub: [], vol0: 0 };
var ca = { volOut: 0, massa: new Float64Array(D), gen: new Float64Array(J) };
var da = new Float64Array(x), ea = new Float64Array(J), fa = 0, ga = new Float64Array(D);
var ha = [], ia = [];
var ja = false, ka = 0;
function la(oa, pa, qa) { var ra = h(qa.tipo, qa, L[oa][pa]) * A; V[oa].adicionado += ra - K[oa][pa]; K[oa][pa] = ra; }
function ma(oa, pa, qa) {
var ra = oa.st.t, sa, ta, ua, va, wa, xa, ya, za, Aa, Ba = qa.hPrev, Ca = qa.excP;
if (aa === null) { $ = f(oa.cfg.passoSaidaS, 60); aa = $; ka = 0; ha = oa.sumidouros.map(function () { return 0; }); ia = oa.sumidouros.map(function () { return new Float64Array(D); }); }
da.fill(0);
for (Aa = 0; Aa < D; Aa++) { var Da = Q[Aa], Ea = P[Aa], Fa = R[Aa]; for (T = 0; T < x; T++) { Fa[T] = 0; var Ga = Ba[T] * z; Da[T] = B[T] && Ga > 1e-6 ? Ea[T] / Ga : 0; } }
for (ta = 0; ta < w; ta++) for (sa = 1; sa < v; sa++) {
ua = ta * (v + 1) + sa; xa = qa.qx[ua]; if (xa === 0) continue; va = ta * v + sa - 1; wa = va + 1; ya = Math.abs(xa) * y * pa;
var Ha = xa > 0 ? va : wa, Ia = xa > 0 ? wa : va; da[Ha] += ya;
for (Aa = 0; Aa < D; Aa++) { za = ya * Q[Aa][Ha]; R[Aa][Ha] -= za; R[Aa][Ia] += za; }
}
for (ta = 1; ta < w; ta++) for (sa = 0; sa < v; sa++) {
ua = ta * v + sa; xa = qa.qz[ua]; if (xa === 0) continue; va = (ta - 1) * v + sa; wa = va + v; ya = Math.abs(xa) * y * pa;
var Ja = xa > 0 ? va : wa, Ka = xa > 0 ? wa : va; da[Ja] += ya;
for (Aa = 0; Aa < D; Aa++) { za = ya * Q[Aa][Ja]; R[Aa][Ja] -= za; R[Aa][Ka] += za; }
}
for (U = 0; U < qa.bnd.length; U++) {
T = qa.bnd[U][0]; xa = qa.qb[U] * qa.sc[T]; if (!(xa > 0)) continue; ya = xa * y * pa; ca.volOut += ya; da[T] += ya;
for (Aa = 0; Aa < D; Aa++) { za = ya * Q[Aa][T]; R[Aa][T] -= za; ca.massa[Aa] += za; V[Aa].exportado += za; }
}
for (U = 0; U < qa.sumi.length; U++) {
T = qa.sumi[U].c; xa = qa.qsm[U] * qa.sc[T]; if (!(xa > 0)) continue; ya = xa * y * pa; ha[U] += ya; da[T] += ya;
for (Aa = 0; Aa < D; Aa++) { za = ya * Q[Aa][T]; R[Aa][T] -= za; ia[U][Aa] += za; V[Aa].sumidouros += za; }
}
for (Aa = 0; Aa < D; Aa++) { var La = P[Aa], Ma = R[Aa]; for (T = 0; T < x; T++) { var Na = La[T] + Ma[T]; La[T] = Na > 0 ? Na : 0; } }
var Oa = pa / 86400;
for (T = 0; T < x; T++) {
if (!B[T]) continue;
var Pa = da[T] / (z * pa) * 3.6e6, Qa = Ca[T] / pa * 3.6e6;
if (Ca[T] > 0) { var Ra = I[T]; ca.gen[Ra] += Ca[T] * z; ea[Ra] += Ca[T] * z; }
for (Aa = 0; Aa < D; Aa++) {
var Sa = W[Aa][F[T]]; if (!Sa) continue;
if (Pa < d) {
if (Qa < d) {
if (M[Aa][T] === 0) { var Ta = K[Aa][T] / A, Ua = i(Sa.tipo, Sa, Ta); L[Aa][T] = Ua; }
L[Aa][T] += Oa; M[Aa][T] = 1;
}
} else {
if (M[Aa][T] === 1) la(Aa, T, Sa);
var Va = j(K[Aa][T], Pa, Sa.C1, Sa.C2, pa);
if (Va > 0) { K[Aa][T] -= Va; O[Aa][T] += Va; P[Aa][T] += Va; V[Aa].lavado += Va; }
M[Aa][T] = 0;
}
}
}
if (ra >= aa - 1e-9) {
ba.t.push(ra); ba.volOut.push(ca.volOut); ba.massa.push(Array.prototype.slice.call(ca.massa)); ba.genSub.push(Array.prototype.slice.call(ca.gen));
ca.volOut = 0; for (Aa = 0; Aa < D; Aa++) ca.massa[Aa] = 0; for (U = 0; U < J; U++) ca.gen[U] = 0; aa += $;
}
}
function na(oa) {
var pa = oa.st.t, qa, ra, sa, ta;
if (aa !== null && (!ba.t.length || ba.t[ba.t.length - 1] < pa - 1e-9)) {
ba.t.push(pa); ba.volOut.push(ca.volOut); ba.massa.push(Array.prototype.slice.call(ca.massa)); ba.genSub.push(Array.prototype.slice.call(ca.gen));
}
for (qa = 0; qa < D; qa++) for (ra = 0; ra < x; ra++) if (B[ra] && M[qa][ra] === 1) { la(qa, ra, W[qa][F[ra]]); M[qa][ra] = 0; }
var ua = ba.t.length, va = [], wa = 0;
for (sa = 0; sa < ua; sa++) { va.push(Math.max(1e-9, ba.t[sa] - wa)); wa = ba.t[sa]; }
var xa = { t: ba.t.slice(), Q: [], carga: [], conc: [] };
for (sa = 0; sa < ua; sa++) xa.Q.push(ba.volOut[sa] / va[sa]);
for (qa = 0; qa < D; qa++) {
var ya = [], za = []; for (sa = 0; sa < ua; sa++) { var Aa = ba.massa[sa][qa]; ya.push(Aa / va[sa]); za.push(ba.volOut[sa] > 1e-12 ? Aa / ba.volOut[sa] * 1000 : 0); }
xa.carga.push(ya); xa.conc.push(za);
}
var Ba = [], Ca = [], Da = { acumuloInicial: [], acumuloFinal: [], lavado: [] };
for (qa = 0; qa < D; qa++) {
var Ea = 0, Fa = 0, Ga = new Float32Array(x), Ha = new Float32Array(x), Ia = new Float32Array(x);
for (ra = 0; ra < x; ra++) { if (!B[ra]) continue; Ea += K[qa][ra]; Fa += P[qa][ra]; Ga[ra] = N[qa][ra]; Ha[ra] = K[qa][ra] / A; Ia[ra] = O[qa][ra] / A; }
var Ja = V[qa], Ka = Ja.M0 + Ja.adicionado - Ea - Ja.lavado, La = Ja.lavado - Ja.exportado - Ja.sumidouros - Fa, Ma = Math.max(Ja.M0 + Ja.adicionado, 1e-30);
Ba.push({ id: C[qa].id, nome: C[qa].nome, M0: Ja.M0, adicionado: Ja.adicionado, lavado: Ja.lavado, exportado: Ja.exportado, sumidouros: Ja.sumidouros, naAgua: Fa, restante: Ea, erroAcumulo: Math.abs(Ka) / Ma, erroTransporte: Math.abs(La) / Math.max(Ja.lavado, 1e-30) });
Da.acumuloInicial.push(Ga); Da.acumuloFinal.push(Ha); Da.lavado.push(Ia);
var Na = 0, Oa = 0, Pa = 0, Qa = 0, Ra = [[0, 0]]; for (sa = 0; sa < ua; sa++) { Pa += ba.volOut[sa]; Qa += ba.massa[sa][qa]; }
for (sa = 0; sa < ua; sa++) { Na += ba.volOut[sa]; Oa += ba.massa[sa][qa]; if (Pa > 0 && Qa > 0) Ra.push([Na / Pa, Oa / Qa]); }
var Sa = null; if (Ra.length > 1) { var Ta; for (Ta = 1; Ta < Ra.length; Ta++) if (Ra[Ta][0] >= 0.3) { var Ua = Ra[Ta - 1], Va = Ra[Ta]; Sa = Ua[1] + (Va[1] - Ua[1]) * (0.3 - Ua[0]) / Math.max(1e-12, Va[0] - Ua[0]); break; } }
Ca.push({ id: C[qa].id, ff30: Sa, curva: Ra });
}
var Wa = null;
if (H) {
var Xa = f(H.SDR, 1), Ya = H.unidadeK === "si" ? 1 / c : 1, Za = f(H.a, 11.8), _a = f(H.b, 0.56), $a = [], ab = new Float32Array(x), bb = 0, cb;
var db = new Float64Array(x), eb = new Float64Array(J), fb = new Float64Array(J);
for (ra = 0; ra < x; ra++) { if (!B[ra]) continue; var gb = E[F[ra]].musle; db[ra] = Number(gb.K) * Ya * s.ls[ra] * Number(gb.C) * Number(gb.P); eb[I[ra]] += db[ra] * z; fb[I[ra]] += z; }
for (cb = 0; cb < J; cb++) {
var hb = 0, ib = 0, jb = 0, kb = 0, lb = "gerado"; for (sa = 0; sa < ua; sa++) { var mb = ba.genSub[sa][cb] / va[sa]; if (mb > jb) jb = mb; var nb = ba.volOut[sa] / va[sa]; if (nb > kb) kb = nb; }
hb = jb; if (J === 1 && kb > 0) { hb = kb; lb = "saida"; }
ib = ea[cb]; var ob = fb[cb] > 0 ? eb[cb] / fb[cb] : 0, pb = k(ib, hb, 1, 1, 1, 1, Za, _a) * ob * Xa;
$a.push({ nome: g(s.subNomes)[cb] || ("Sub-bacia " + (cb + 1)), areaHa: fb[cb] / 1e4, Q: ib, qp: hb, qpModo: lb, qpGerado: jb, KLSCP: ob, sed: pb });
bb += pb;
if (eb[cb] > 0) for (ra = 0; ra < x; ra++) if (B[ra] && I[ra] === cb) ab[ra] = pb * (db[ra] * z / eb[cb]) / A;
}
var qb = 0; for (sa = 0; sa < ua; sa++) qb += ba.volOut[sa];
var rb = { t: ba.t.slice(), tph: [], conc: [] };
for (sa = 0; sa < ua; sa++) { var sb = qb > 0 ? bb * ba.volOut[sa] / qb : 0; rb.tph.push(sb / (va[sa] / 3600)); rb.conc.push(ba.volOut[sa] > 1e-12 ? sb * 1e6 / ba.volOut[sa] : 0); }
Wa = { subbacias: $a, total: bb, sedimentograma: rb, erosao: ab, ls: s.ls, SDR: Xa, unidadeK: H.unidadeK, Kfator: Ya, LmaxM: b, a: Za, b: _a, entregueNoExutorio: qb > 0, avisoSemSaida: qb > 0 ? "" : "Nenhuma água saiu pelas bordas livres: o sedimento não é entregue a nenhum exutório (fica na superfície)." };
}
var tb = oa.sumidouros.map(function (ub, vb) { return { id: ub.id == null ? "sumidouro " + (vb + 1) : ub.id, vol: ha[vb] || 0, massa: (ia[vb] ? Array.prototype.slice.call(ia[vb]) : []).map(function (wb) { return wb; }) }; });
ja = true;
return { ok: true, poluentes: C.map(function (ub) { return { id: ub.id, nome: ub.nome }; }), serie: xa, totais: Ba, primeiraChuva: Ca, mapas: Da, sedimento: Wa, sumidouros: tb, volumeSaida: ba.volOut.reduce(function (ub, vb) { return ub + vb; }, 0), avisos: Z, nAtivas: _ };
}
return { ok: true, aoPasso: ma, finalizar: na };
}
var r = { LIM_SECO: d, LRAMPA_MAX: b, K_SI_PARA_US: c, expoenteM: n, acumulo: h, tempoDe: i, lavar: j, musle: k, declividade: l, areaMontante: m, fatorLS: o, validar: p, criar: q };
a.InfQuim = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
