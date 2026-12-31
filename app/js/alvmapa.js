/*RA:226f3f12b601bd4dbfb9a3a36bba6538:927e3cbcb4ad5023f81005373873a4bd*/
(function (a) {
"use strict";
function b(M) { return Array.isArray(M) ? M : []; }
function c(M, N) { if (M == null || M === "") return N; var O = Number(M); return isFinite(O) ? O : N; }
function d(M, N) { return Number(M).toFixed(N == null ? 2 : N).replace(".", ","); }
function e(M, N) { while (N < 4 && Math.abs(M) * Math.pow(10, N) < 10) N++; return N; }
function f(M) { return d(M * 1000, M > 0 ? e(M * 1000, 1) : 0) + " mm"; }
function g(M) { return String(M == null ? "" : M).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var h = 0.9, i = 0.6, j = 0.30;
var k = [
{ id: "uso", nome: "Uso", un: "%", casas: 0, titulo: "Quanto cada parede usa do que resiste" },
{ id: "carga", nome: "Carga", un: "kN/m", casas: 1, titulo: "Carga vertical da parede, sem ponderar" },
{ id: "momento", nome: "Momento", un: "kN·m", casas: 1, titulo: "Momento do vento e do desaprumo na parede", vento: true },
{ id: "cortante", nome: "Cortante", un: "kN", casas: 1, titulo: "Força horizontal que cada parede segura", vento: true },
{ id: "compressao", nome: "Compressão", un: "MPa", casas: 2, titulo: "Compressão de cálculo: carga vertical com o vento", vento: true },
{ id: "tracao", nome: "Tração", un: "MPa", casas: 2, titulo: "Tração de cálculo: onde a parede precisa de ferro na ponta", vento: true },
{ id: "deslocamento", nome: "Deslocamento", un: "mm", casas: 2, titulo: "Quanto o prédio anda com o vento frequente", vento: true },
{ id: "sobrecarga", nome: "Sobrecarga", un: "kN/m²", casas: 1, titulo: "Carga de uso nas lajes" },
{ id: "vento", nome: "Vento", un: "kN/m²", casas: 2, titulo: "Pressão do vento na fachada e a força em cada laje", vento: true }
];
function l(M) { return k.filter(function (N) { return N.id === M; })[0] || k[0]; }
function m(M, N) { var O = M.vento && M.vento.niveis; return N > 0 && O && O[N - 1] ? O[N - 1].z : 0; }
function n(M, N) { var O = M.vento.casos[N]; if (!O) return ""; return "Vento na direção " + O.rot + (M.vento.casos.length > 2 ? (O.sinal > 0 ? ", torção para um lado" : ", torção para o outro") : ""); }
function o(M, N) {
var O = l(N), P = []; if (N === "sobrecarga") return [{ id: "laje", nome: "Nas lajes (kN/m²)" }, { id: "parede", nome: "O que chega nas paredes (kN/m)" }];
if (!O.vento || !M || !M.vento) return P; if (N !== "vento" && N !== "deslocamento") P.push({ id: "pior", nome: "Pior caso" });
if (N === "vento") b(M.vento.direcoes).forEach(function (Q, R) { P.push({ id: "d" + R, nome: "Direção " + Q.rot }); }); else b(M.vento.casos).forEach(function (Q, R) { P.push({ id: "c" + R, nome: n(M, R) }); });
return P;
}
function p(M, N) { if (N && /^c\d+$/.test(N)) return [+N.slice(1)]; return b(M.Mw).map(function (O, P) { return P; }); }
function q(M, N) { return M.G + M.Q - c(M.pesoM2, 0) * N * M.L; }
function r(M, N, O) { var P = 0; p(M, O).forEach(function (Q) { P = Math.max(P, Math.abs(M.Mw[Q] - M.Vw[Q] * N) + Math.abs(M.Mdes[Q] - M.Vdes[Q] * N)); }); return P; }
function s(M, N) { var O = 0; p(M, N).forEach(function (P) { O = Math.max(O, Math.abs(M.Vw[P]) + Math.abs(M.Vdes[P])); }); return O; }
function t(M, N, O, P, Q, R) {
var S = c(R && R.g, 1.4), T = c(R && R.q, 1.4), U = M.t * M.L, V = c(M.pesoM2, 0) * O * M.L, W = (N - M.sec.g) / M.sec.I, X = /^c\d+$/.test(P || ""), Y = -1e9, Z = -1e9;
var _ = S * (M.Gc - V) + T * M.Qc, $ = S * (M.Gc - V) + T * c(Q, 0.5) * M.Qc, aa = h * (M.Gt - V);
p(M, P).forEach(function (ba) {
var ca = M.Mw[ba] - M.Vw[ba] * O, da = M.Mdes[ba] - M.Vdes[ba] * O, ea = X ? ca * W : Math.abs(ca * W), fa = X ? (ca * da < 0 ? -da : da) * W : Math.abs(da * W);
Y = Math.max(Y, _ / U + T * (i * ea + fa), $ / U + T * (ea + fa)); Z = Math.max(Z, (X ? -1 : 1) * T * (ea + fa) - aa / U);
});
if (Y < -1e8) { Y = _ / U; Z = -aa / U; }
return { c: Y / 1000, t: Z / 1000 };
}
function u(M, N) { var O = M.map(function (W, X) { return W.concat([N[X]]); }), P = 3, Q, R, S; for (Q = 0; Q < P; Q++) { var T = Q; for (R = Q + 1; R < P; R++) if (Math.abs(O[R][Q]) > Math.abs(O[T][Q])) T = R; if (Math.abs(O[T][Q]) < 1e-12) return null; var U = O[Q]; O[Q] = O[T]; O[T] = U; for (R = 0; R < P; R++) if (R !== Q) { var V = O[R][Q] / O[Q][Q]; for (S = Q; S <= P; S++) O[R][S] -= V * O[Q][S]; } } return O.map(function (W, X) { return W[P] / W[X]; }); }
function v(M, N) { var O = M === "concreto", P = O ? (N.fbk <= 20 ? 800 : (N.fbk <= 24 ? 750 : 700)) : 600, Q = P * N.fpk; return { E: Q, G: Q / (2 * (1 + (O ? 0.20 : 0.15))), coef: P }; }
function w(M, N, O, P) {
var Q = N.vento, R = P == null ? j : P, S = { ok: false, niveis: [], caso: O, fracao: R }, T = { x: 0, z: 0 }, U = 0; if (!Q || !Q.ativo || !Q.casos[O]) { S.motivo = "Vento desligado: não há deslocamento para mostrar."; return S; }
N.trechos.forEach(function (ma) { T.x += ma.a.x + ma.b.x; T.z += ma.a.z + ma.b.z; U += 2; }); T.x /= U || 1; T.z /= U || 1; S.O = T;
var V = [0, 0, 0], W = [0, 0, 0], X = Q.casos[O];
S.niveis.push({ z: 0, u: [0, 0, 0] }); S.pav = [];
for (var Y = 0; Y < N.pavimentos.length; Y++) {
var Z = N.trechos.filter(function (ma) { return ma.pav === Y && ma.cv !== false; }), _ = v(N.material, N.pavimentos[Y].bloco), $ = Q.niveis[Y].z - m(N, Y), aa = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], ba = [0, 0, 0], ca = [0, 0, 0], da = 0, ea = 0;
Z.forEach(function (ma) {
var na = (ma.b.x - ma.a.x) / ma.L, oa = (ma.b.z - ma.a.z) / ma.L, pa = [na, oa, ((ma.a.x + ma.b.x) / 2 - T.x) * oa - ((ma.a.z + ma.b.z) / 2 - T.z) * na];
for (var qa = 0; qa < 3; qa++) { for (var ra = 0; ra < 3; ra++) aa[qa][ra] += ma.sec.I * pa[qa] * pa[ra]; ba[qa] += pa[qa] * ma.Mw[O]; ca[qa] += pa[qa] * ma.Vw[O]; }
ea += ma.Vw[O] * ma.Vw[O] / (ma.t * ma.L);
});
Q.niveis.forEach(function (ma) { if (ma.pav >= Y) da += ma.dir[X.dir].F; });
var fa = _.E * 1000, ga = u(aa, ba), ha = u(aa, ca); if (!ga || !ha || !(da > 0)) { S.motivo = "Faltam paredes de contraventamento para calcular o deslocamento."; return S; }
var ia = 1.2 * ea * $ / (_.G * 1000) / da * R, ja = [ia * X.u.x, ia * X.u.z, 0], ka = V.slice(), la = W.slice(); ga = ga.map(function (ma) { return ma / fa * R; }); ha = ha.map(function (ma) { return ma / fa * R; });
S.pav.push({ u0: ka, g0: la, k0: ga, kV: ha, d0: ja, h: $, E: _.E, coef: _.coef });
V = ka.map(function (ma, na) { return ma + la[na] * $ + ga[na] * $ * $ / 2 - ha[na] * $ * $ * $ / 6 + ja[na]; }); W = la.map(function (ma, na) { return ma + ga[na] * $ - ha[na] * $ * $ / 2; });
S.niveis.push({ z: Q.niveis[Y].z, u: V.slice() });
}
S.em = function (ma, na, oa, pa) { var qa = S.pav[ma], ra = [0, 1, 2].map(function (sa) { return qa.u0[sa] + qa.g0[sa] * na + qa.k0[sa] * na * na / 2 - qa.kV[sa] * na * na * na / 6 + qa.d0[sa] * Math.min(1, na / qa.h); }); return { x: ra[0] - (pa - T.z) * ra[2], z: ra[1] + (oa - T.x) * ra[2] }; };
S.max = 0; S.entre = 0; S.usoEntre = 0;
N.trechos.forEach(function (ma) { [ma.a, ma.b].forEach(function (na) { var oa = S.pav[ma.pav].h, pa = S.em(ma.pav, 0, na.x, na.z), qa = S.em(ma.pav, oa, na.x, na.z), ra = Math.sqrt(qa.x * qa.x + qa.z * qa.z), sa = Math.sqrt((qa.x - pa.x) * (qa.x - pa.x) + (qa.z - pa.z) * (qa.z - pa.z)); S.max = Math.max(S.max, ra); if (sa / (oa / 850) > S.usoEntre) { S.usoEntre = sa / (oa / 850); S.entre = sa; S.hEntre = oa; } }); });
S.H = Q.niveis[Q.niveis.length - 1].z; S.limite = S.H / 1700; S.passa = S.max <= S.limite + 1e-12 && S.usoEntre <= 1 + 1e-9; S.ok = true; return S;
}
function x(M, N) {
var O = null, P = null; b(N.vento && N.vento.casos).forEach(function (Q, R) { var S = w(M, N, R); if (!S.ok) { P = P || S.motivo; return; } if (!O || S.max > O.max) O = S; });
if (O && P) { O.passa = false; O.incompleto = P; } return O;
}
var y = 0.8, z = 1.1;
function A(M) {
var N = M.vento, O = M.gamas || {}, P = c(O.g, 1.4), Q = c(O.q, 1.4), R = M.pavimentos.length, S = { ok: false, casos: [], limite: 1 - 1 / z, gzLimite: z, rigidez: y, gamas: { g: P, q: Q }, pavimentos: R };
if (!N || !N.ativo) { S.motivo = "Vento desligado: ligue o vento para conferir a estabilidade global."; return S; }
var T = [], U, V = null; for (U = 0; U <= R; U++) T.push(0); M.trechos.forEach(function (W) { T[W.pav] += P * W.G + Q * W.Q; });
S.P = M.pavimentos.map(function (W, X) { return T[X] - T[X + 1]; });
N.casos.forEach(function (W, X) {
var Y = w(null, M, X, 1); if (!Y.ok) { V = V || Y.motivo; return; }
var Z = 0, _ = 0; N.niveis.forEach(function (da) { Z += da.dir[W.dir].F * da.z + c(da.dir[W.dir].Mp, 0); }); Z *= Q;
for (var $ = 0; $ < R; $++) {
var aa = 0, ba = 0; M.trechos.forEach(function (da) { if (da.pav !== $) return; var ea = Y.em($, Y.pav[$].h, (da.a.x + da.b.x) / 2, (da.a.z + da.b.z) / 2), fa = da.G + da.Q; ba += fa * Math.abs(ea.x * W.u.x + ea.z * W.u.z); aa += fa; });
_ += S.P[$] * (aa > 0 ? ba / aa : 0) * Q / y;
}
var ca = Z > 0 ? _ / Z : 0; S.casos.push({ caso: X, dir: W.dir, M: Z, dM: _, rel: ca, gz: ca < 1 ? 1 / (1 - ca) : Infinity });
});
if (V || !S.casos.length) { S.motivo = V || "Nenhuma direção de vento para conferir."; return S; }
S.pior = S.casos.reduce(function (W, X) { return X.rel > W.rel ? X : W; }); S.gz = S.pior.gz; S.rel = S.pior.rel; S.segunda = S.gz - 1; S.passa = S.gz <= z + 1e-9; S.ok = true; return S;
}
function B(M, N, O) {
O = O || {}; var P = l(O.modo), Q = O.op || (o(N, P.id)[0] || {}).id || "", R = O.malha || 0.35, S = { ok: false, modo: P.id, nome: P.nome, titulo: P.titulo, un: P.un, casas: P.casas, op: Q, quads: [], setas: [], linhas: [], notas: [], maior: null };
if (!M || !N || !b(N.trechos).length) { S.motivo = "Calcule primeiro."; return S; }
if (P.vento && !N.vento.ativo && (P.id === "vento" || P.id === "deslocamento")) { S.motivo = "O vento está desligado nos dados. Ligue o vento, informe a velocidade V0 e calcule de novo."; return S; }
var T = O.pav == null || O.pav === "" ? null : +O.pav, U = null, V = 0, W = -1e9, X = 1e9;
if (P.id === "deslocamento") { U = w(M, N, /^c\d+$/.test(Q) ? +Q.slice(1) : 0); if (!U.ok) { S.motivo = U.motivo; return S; } V = U.max > 0 ? 0.07 * Math.max(U.H, 3) / U.max : 0; S.desloc = U; S.amplia = V; }
function Y(ka, la, ma, na) { var oa = [la, m(N, ka) + ma, na]; if (U) { var pa = U.em(ka, ma, la, na); oa[0] += pa.x * V; oa[2] += pa.z * V; } return oa; }
function Z(ka, la, ma) { if (la != null) { if (la > W) { W = la; } if (la < X) X = la; if (!S.maior || la > S.maior.v) S.maior = { v: la, nome: ma.nome, pav: ma.pav, parede: ma.parede }; } S.quads.push({ p: ka, v: la, nome: ma.nome, pav: ma.pav, parede: ma.parede, laje: !!ma.laje }); }
var _ = null, $ = 1e9; if (P.id === "vento") { _ = N.vento.direcoes[+String(Q).slice(1) || 0].u; if (0.82 * _.z - 0.57 * _.x > 0) _ = { x: -_.x, z: -_.z }; N.trechos.forEach(function (ka) { if ((T == null || ka.pav === T) && ba(ka)) $ = Math.min($, aa(ka)); }); }
function aa(ka) { return (ka.a.x + ka.b.x) / 2 * _.x + (ka.a.z + ka.b.z) / 2 * _.z; }
function ba(ka) { return Math.abs((ka.b.x - ka.a.x) * _.x + (ka.b.z - ka.a.z) * _.z) < 0.3 * ka.L; }
var ca = P.id === "sobrecarga" && Q !== "parede"; if (P.id === "sobrecarga" && !ca) { S.un = "kN/m"; S.titulo = "Carga de uso que chega em cada parede"; }
N.trechos.forEach(function (ka) {
if (T != null && ka.pav !== T) return; var la = (ka.b.x - ka.a.x) / ka.L, ma = (ka.b.z - ka.a.z) / ka.L, na = P.id === "compressao" || P.id === "tracao", oa = na ? Math.max(2, Math.min(24, Math.round(ka.L / R))) : Math.max(1, Math.min(12, Math.round(ka.L / 0.8))), pa = P.id === "uso" || P.id === "cortante" || P.id === "sobrecarga" || P.id === "vento" ? 1 : Math.max(3, Math.min(8, Math.round(ka.H / R))), qa, ra, sa = N.vento.niveis[ka.pav] ? N.vento.niveis[ka.pav].z - m(N, ka.pav) : ka.H;
if (ca) { S.linhas.push([Y(ka.pav, ka.a.x, 0, ka.a.z), Y(ka.pav, ka.b.x, 0, ka.b.z), Y(ka.pav, ka.b.x, sa, ka.b.z), Y(ka.pav, ka.a.x, sa, ka.a.z)]); return; }
for (ra = 0; ra < pa; ra++) for (qa = 0; qa < oa; qa++) {
var ta = ka.L * qa / oa, ua = ka.L * (qa + 1) / oa, va = ka.H * ra / pa, wa = ra === pa - 1 ? sa : ka.H * (ra + 1) / pa, xa = (ta + ua) / 2, ya = (va + wa) / 2, za = null;
if (ra === 0) ya = 0; if (qa === 0) xa = 0; if (qa === oa - 1) xa = ka.L;
if (P.id === "uso") za = 100 * (ka.graute ? ka.usoG : ka.uso); else if (P.id === "carga") za = q(ka, ya) / ka.L; else if (P.id === "momento") za = r(ka, ya, Q); else if (P.id === "cortante") za = s(ka, Q);
else if (na) { var Aa = t(ka, xa, ya, Q, N.psi0, N.gamas); za = P.id === "compressao" ? Math.max(0, Aa.c) : Math.max(0, Aa.t); } else if (U) { var Ba = U.em(ka.pav, ra === pa - 1 ? sa : (va + wa) / 2, ka.a.x + la * xa, ka.a.z + ma * xa); za = 1000 * Math.sqrt(Ba.x * Ba.x + Ba.z * Ba.z); }
else if (P.id === "sobrecarga") za = ka.Q / ka.L; else if (P.id === "vento") { var Ca = N.vento.niveis[ka.pav], Da = Ca && Ca.dir[+String(Q).slice(1) || 0]; za = Da && ba(ka) && aa(ka) < $ + 0.4 ? Da.q * N.vento.ca : null; }
Z([Y(ka.pav, ka.a.x + la * ta, va, ka.a.z + ma * ta), Y(ka.pav, ka.a.x + la * ua, va, ka.a.z + ma * ua), Y(ka.pav, ka.a.x + la * ua, wa, ka.a.z + ma * ua), Y(ka.pav, ka.a.x + la * ta, wa, ka.a.z + ma * ta)], za, ka);
}
});
b(ca ? [] : M.paredes).forEach(function (ka) {
if (T != null && ka.pav !== T || !N.pavimentos[ka.pav]) return; var la = Math.sqrt((ka.b.x - ka.a.x) * (ka.b.x - ka.a.x) + (ka.b.z - ka.a.z) * (ka.b.z - ka.a.z)), ma = (ka.b.x - ka.a.x) / la, na = (ka.b.z - ka.a.z) / la, oa = N.vento.niveis[ka.pav].z - m(N, ka.pav);
b(ka.vaos).forEach(function (pa) { [[0, c(pa.y0, 0)], [c(pa.y1, 0), oa]].forEach(function (qa) { if (qa[1] - qa[0] < 0.02) return; Z([Y(ka.pav, ka.a.x + ma * pa.x0, qa[0], ka.a.z + na * pa.x0), Y(ka.pav, ka.a.x + ma * pa.x1, qa[0], ka.a.z + na * pa.x1), Y(ka.pav, ka.a.x + ma * pa.x1, qa[1], ka.a.z + na * pa.x1), Y(ka.pav, ka.a.x + ma * pa.x0, qa[1], ka.a.z + na * pa.x0)], null, { nome: ka.nome || ka.id, pav: ka.pav, parede: ka.id }); }); });
});
b(M.lajes).forEach(function (ka) {
if (T != null && ka.pav !== T || !N.vento.niveis[ka.pav]) return; var la = N.vento.niveis[ka.pav].z - m(N, ka.pav), ma = b(ka.contorno).map(function (na) { return Y(ka.pav, na.x, la, na.z); }); if (ma.length < 3) return;
if (ca) Z(ma, ka.q, { nome: ka.nome || ka.id, pav: ka.pav, parede: null, laje: true }); else S.linhas.push(ma);
});
if (P.id === "vento") {
var da = +String(Q).slice(1) || 0, ea = _, fa = Math.max.apply(null, N.vento.niveis.map(function (ka) { return ka.dir[da].F; })) || 1;
N.vento.niveis.forEach(function (ka) { if (T != null && ka.pav !== T) return; var la = ka.dir[da], ma = N.vento.direcoes[da].u, na = ma.x * la.f - ma.z * la.l, oa = ma.z * la.f + ma.x * la.l, pa = N.vento.direcoes[da].profundidade / 2 + 0.3, qa = 0.8 + 1.6 * la.F / fa; S.setas.push({ de: [na - ea.x * (pa + qa), ka.z, oa - ea.z * (pa + qa)], ate: [na - ea.x * pa, ka.z, oa - ea.z * pa], texto: d(la.F, 1) + " kN" }); });
}
if (W < -1e8) { S.motivo = ca ? "Não há laje com carga neste pavimento." : "Nada para mostrar."; return S; }
S.min = 0; S.max = P.id === "uso" ? 100 : W; if (P.id === "tracao") S.max = Math.max(S.max, 0.1); if (S.max < 1e-9) S.max = 1; S.vmax = W; S.vmin = X; if (P.casas) S.casas = e(S.max, P.casas);
var ga = S.notas, ha = S.maior && N.pavimentos[S.maior.pav] ? N.pavimentos[S.maior.pav].nome : "";
if (S.maior && W > 0) ga.push("Maior: " + d(W, S.casas) + " " + S.un + (S.maior.nome ? ", " + (ca ? "laje " : "parede ") + S.maior.nome + ", " + ha : "") + ".");
if (P.id === "tracao" && !(W > 0)) ga.push("Nenhuma parede fica tracionada neste caso.");
if (P.id === "tracao" && W > 0) { var ia = N.trechos.filter(function (ka) { return ka.tracao && ka.tracao.As > 0; }).length; ga.push(ia ? ia + (ia > 1 ? " trechos precisam" : " trecho precisa") + " de ferro na ponta: a bitola está na tabela de paredes." : "A junta aguenta essa tração: não precisa de ferro."); }
if (U) { ga.push("Topo: " + f(U.max) + "; limite H/1700 = " + f(U.limite) + ". Entre pavimentos: " + f(U.entre) + "; limite Hi/850 = " + f(U.hEntre / 850) + ". " + (U.passa ? "Passa." : "Não passa.")); ga.push("Vento frequente, 30% do vento de projeto; limites da NBR 16868-1:2020, 10.3.3. Desenho deformado ampliado " + d(V, 0) + " vezes. Parede sem fissura, E = " + U.pav[0].coef + " fpk.");
var ja = N.estabilidade; if (ja && ja.ok) ga.push("Estabilidade global: γz " + (isFinite(ja.gz) ? "= " + d(ja.gz, 3) : "sem valor, a estrutura tomba") + ", limite 1,10. A carga vertical fora do lugar soma " + (isFinite(ja.gz) ? d(ja.segunda * 100, 1) : "mais de 100") + "% ao efeito do vento; a norma aceita 10%. " + (ja.passa ? "Passa." : "Não passa.") + (ja.pavimentos < 4 ? " Com menos de quatro pavimentos o γz é só um indicador." : ""));
else if (ja) ga.push("Estabilidade global não conferida: " + (ja.motivo || "faltam dados")); }
if (P.id === "vento") ga.push("Pressão dinâmica vezes o coeficiente de arrasto " + d(N.vento.ca, 2) + ". A seta é a força que entra em cada laje. O vento age também pelo lado oposto, com a mesma força.");
if (P.id === "compressao") ga.push("Valor de cálculo, antes da redução por esbeltez.");
S.ok = true; return S;
}
var C = [[0, 43, 95, 217], [0.25, 34, 184, 201], [0.5, 70, 190, 96], [0.75, 242, 194, 48], [1, 215, 48, 31]], D = "#c9ced6", E = "#7a0f3c";
function F(M, N) { if (M == null) return D; if (N.modo === "uso" && M > 100.0001) return E; var O = Math.max(0, Math.min(1, (M - N.min) / ((N.max - N.min) || 1))), P = 1; while (P < C.length - 1 && O > C[P][0]) P++; var Q = C[P - 1], R = C[P], S = (O - Q[0]) / (R[0] - Q[0]); return "#" + [1, 2, 3].map(function (T) { return ("0" + Math.round(Q[T] + (R[T] - Q[T]) * S).toString(16)).slice(-2); }).join(""); }
function G(M, N) { return "#" + [1, 3, 5].map(function (O) { return ("0" + Math.max(0, Math.min(255, Math.round(parseInt(M.substr(O, 2), 16) * N))).toString(16)).slice(-2); }).join(""); }
function H(M, N) {
var O = c(N.giro, -35) * Math.PI / 180, P = c(N.incl, 28) * Math.PI / 180, Q = N.w, R = N.h, S = Math.cos(O), T = Math.sin(O), U = Math.cos(P), V = Math.sin(P), W = 1e9, X = -1e9, Y = 1e9, Z = -1e9;
function _(ia) { var ja = ia[0] * S - ia[2] * T, ka = ia[0] * T + ia[2] * S; return [ja, -(ia[1] * U) + ka * V, ka * U + ia[1] * V]; }
function $(ia) { W = Math.min(W, ia[0]); X = Math.max(X, ia[0]); Y = Math.min(Y, ia[1]); Z = Math.max(Z, ia[1]); }
var aa = M.quads.map(function (ia) { var ja = ia.p.map(_), ka = 0; ja.forEach(function (oa) { $(oa); ka += oa[2]; }); var la = ia.p[1][0] - ia.p[0][0], ma = ia.p[1][2] - ia.p[0][2], na = Math.sqrt(la * la + ma * ma) || 1; return { l: ja, d: ka / ja.length + (ia.laje ? 0.01 : 0), q: ia, luz: ia.laje ? 1 : 0.86 + 0.14 * Math.abs((la * S - ma * T) / na) }; });
var ba = M.linhas.map(function (ia) { return ia.map(function (ja) { var ka = _(ja); $(ka); return ka; }); }), ca = M.setas.map(function (ia) { var ja = _(ia.de), ka = _(ia.ate); $(ja); $(ka); return { a: ja, b: ka, texto: ia.texto }; });
var da = c(N.margem, 26), ea = Math.min((Q - 2 * da) / Math.max(0.1, X - W), (R - 2 * da) / Math.max(0.1, Z - Y)) * c(N.zoom, 1), fa = Q / 2 - (W + X) / 2 * ea + c(N.dx, 0), ga = R / 2 - (Y + Z) / 2 * ea + c(N.dy, 0);
function ha(ia) { return [fa + ia[0] * ea, ga + ia[1] * ea]; }
aa.sort(function (ia, ja) { return ia.d - ja.d; });
return { k: ea, polis: aa.map(function (ia) { return { pts: ia.l.map(ha), cor: G(F(ia.q.v, M), ia.luz), q: ia.q }; }), linhas: ba.map(function (ia) { return ia.map(ha); }), setas: ca.map(function (ia) { return { a: ha(ia.a), b: ha(ia.b), texto: ia.texto }; }) };
}
function I(M, N, O) { for (var P = M.polis.length - 1; P >= 0; P--) { var Q = M.polis[P].pts, R = false; for (var S = 0, T = Q.length - 1; S < Q.length; T = S++) if ((Q[S][1] > O) !== (Q[T][1] > O) && N < (Q[T][0] - Q[S][0]) * (O - Q[S][1]) / (Q[T][1] - Q[S][1]) + Q[S][0]) R = !R; if (R) return M.polis[P].q; } return null; }
function J(M, N) { var O = []; for (var P = 0; P <= (N || 5); P++) O.push(M.min + (M.max - M.min) * P / (N || 5)); return O; }
function K(M, N) {
var O = N.w, P = N.h, Q = H(M, { w: O - 74, h: P, giro: N.giro, incl: N.incl, margem: N.margem }), R = [], S = function (Y) { return Math.round(Y * 10) / 10; };
Q.linhas.forEach(function (Y) { R.push('<polygon points="' + Y.map(function (Z) { return S(Z[0]) + "," + S(Z[1]); }).join(" ") + '" fill="none" stroke="#9aa3b0" stroke-width=".6"/>'); });
Q.polis.forEach(function (Y) { R.push('<polygon points="' + Y.pts.map(function (Z) { return S(Z[0]) + "," + S(Z[1]); }).join(" ") + '" fill="' + Y.cor + '" stroke="' + Y.cor + '" stroke-width=".5"/>'); });
Q.setas.forEach(function (Y) { var Z = Y.b[0] - Y.a[0], _ = Y.b[1] - Y.a[1], $ = Math.sqrt(Z * Z + _ * _) || 1; Z /= $; _ /= $; R.push('<path d="M' + S(Y.a[0]) + " " + S(Y.a[1]) + "L" + S(Y.b[0]) + " " + S(Y.b[1]) + "M" + S(Y.b[0] - 7 * Z - 3.5 * _) + " " + S(Y.b[1] - 7 * _ + 3.5 * Z) + "L" + S(Y.b[0]) + " " + S(Y.b[1]) + "L" + S(Y.b[0] - 7 * Z + 3.5 * _) + " " + S(Y.b[1] - 7 * _ - 3.5 * Z) + '" fill="none" stroke="#0D1420" stroke-width="1.6"/><text x="' + S(Y.a[0]) + '" y="' + S(Y.a[1] - 5) + '" font-size="10" text-anchor="middle" fill="#0D1420">' + g(Y.texto) + "</text>"); });
var T = O - 66, U = 24, V = P - 48, W = 24, X; for (X = 0; X < W; X++) R.push('<rect x="' + T + '" y="' + S(U + V * X / W) + '" width="12" height="' + S(V / W + 0.4) + '" fill="' + F(M.max - (M.max - M.min) * (X + 0.5) / W, M) + '"/>');
J(M).forEach(function (Y, Z) { R.push('<text x="' + (T + 16) + '" y="' + S(U + V * (1 - Z / 5) + 3) + '" font-size="9.5" fill="#0D1420">' + d(Y, M.casas) + "</text>"); }); R.push('<text x="' + T + '" y="14" font-size="9.5" fill="#0D1420">' + g(M.un) + "</text>");
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + O + " " + P + '" width="100%" font-family="Arial,Helvetica,sans-serif" data-alvmapa="' + M.modo + '">' + R.join("") + "</svg>";
}
var L = { MODOS: k, modo: l, opcoes: o, mapa: B, cena: H, svg: K, cor: F, marcas: J, noPonto: I, deslocamentos: w, estabilidade: A, piorDesloc: x, elasticidade: v, carga: q, momento: r, cortante: s, tensoes: t, PSI1V: j };
a.AlvMapa = L;
if (typeof module !== "undefined" && module.exports) module.exports = L;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
