/*RA:177a8eaf32edfe6e2540ff9cd2bc438d:8c5a01b51e48ba3c1aed5d9d661d5698*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c(N) { return b("EleRegras", "./eleregras.js").TRAJETO[N].valor; }
function d(N) { return Array.isArray(N) ? N : []; }
function e(N, O) { var P = Number(N); return N != null && N !== "" && isFinite(P) ? P : O; }
function f(N) { return N == null ? "" : String(N); }
function g(N, O) { var P = N[0] - O[0], Q = N[1] - O[1], R = N[2] - O[2]; return Math.sqrt(P * P + Q * Q + R * R); }
function h(N) { return String(Math.round(N * 1000) / 10).replace(".", ","); }
var i = 0.0125, j = 0.04, k = 0.026, l = 0.06, m = 0.035;
function n(N) {
var O = N && N.tipoParede && typeof N.tipoParede === "object" ? N.tipoParede : null, P = b("AlvTipos", "./alvtipos.js"), Q = O && P && P.TIPOS ? P.TIPOS[f(O.id)] : null;
if (N && N.graute && N.graute.ativo) return "estrutural";
var R = O && (O.funcao || (Q && Q.funcao)); if (R) return f(R);
var S = b("AlvAssentamento3d", "./alvassentamento3d.js"), T = b("AlvUnidades", "./alvunidades.js"), U = null;
try { U = S && S.familiaDe && T && T.familia ? T.familia(S.familiaDe(N, false)) : null; } catch (V) { U = null; }
return U && U.funcao ? f(U.funcao) : "";
}
function o(N) {
var O = N && N.tipoParede && typeof N.tipoParede === "object" ? N.tipoParede : null, P = O && d(O.camadas).filter(function (Q) { return Q && Q.face === "nucleo"; })[0];
return f(O && O.rotulo) + " " + f(P && (f(P.material) + " " + f(P.rotulo))) + " " + f(N && N.material);
}
function p(N, O, P) {
var Q = o(N), R = n(N), S = e(O, e(N && N.espessura, 0)), T = f(N && N.id), U = e(P, 0.03 + i);
if (R === "estrutural") return { ok: false, tipo: "estrutural", motivo: "a parede " + T + " é de bloco estrutural" };
if (N && N.muro) return { ok: false, tipo: "muro", motivo: "a parede " + T + " é muro" };
if ((N && N.drywall) || (N && N.tipoParede && N.tipoParede.seco) || /drywall|gesso acartonado|(steel|wood) ?frame/i.test(Q)) return { ok: true, semRasgo: true, tipo: "seca", motivo: "" };
if (/concreto/i.test(Q) && !/bloco/i.test(Q)) return { ok: false, tipo: "concreto", motivo: "a parede " + T + " é de concreto" };
if (U > S * c("rasgoFracao") + 1e-9) return { ok: false, tipo: "fina", motivo: "a parede " + T + " tem " + h(S) + " cm e o rasgo de " + h(U) + " cm passa de um terço dela" };
return { ok: true, semRasgo: false, tipo: "vedacao", semTipo: !R, motivo: "" };
}
function q(N) { return n(N) === "estrutural"; }
function r(N, O, P) { return (O - N.c[0]) * N.u[0] + (P - N.c[1]) * N.u[1]; }
function s(N, O, P) { return (O - N.c[0]) * N.n[0] + (P - N.c[1]) * N.n[1]; }
function t(N, O) { return Math.abs(r(N, O[0], O[2])) <= N.h + 0.002 && Math.abs(s(N, O[0], O[2])) <= N.e + 0.002 && O[1] >= N.y0 - 0.01 && O[1] <= N.y1 + 0.01; }
function u(N, O) { return Math.abs(N.u[0] * O.u[1] - N.u[1] * O.u[0]) < 0.02; }
function v(N, O, P, Q) { var R = O[0] * Q[1] - O[1] * Q[0]; if (Math.abs(R) < 0.05) return null; var S = ((P[0] - N[0]) * Q[1] - (P[1] - N[1]) * Q[0]) / R; return [N[0] + O[0] * S, N[1] + O[1] * S]; }
function w(N, O, P, Q) {
var R = g(N, O), S = Math.max(1, Math.ceil(R / 0.02)), T = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], U = T[0] * T[0] + T[1] * T[1] + T[2] * T[2] || 1e-12, V = 1e9;
for (var W = 0; W <= S; W++) { var X = [N[0] + (O[0] - N[0]) * W / S, N[1] + (O[1] - N[1]) * W / S, N[2] + (O[2] - N[2]) * W / S], Y = Math.max(0, Math.min(1, ((X[0] - P[0]) * T[0] + (X[1] - P[1]) * T[1] + (X[2] - P[2]) * T[2]) / U)); V = Math.min(V, g(X, [P[0] + T[0] * Y, P[1] + T[1] * Y, P[2] + T[2] * Y])); }
return V;
}
function x(N, O) { N._cl = N._cl || {}; var P = f(O.w.id); if (!N._cl[P]) { var Q = N.caixaDe ? N.caixaDe(P) : null; N._cl[P] = p(Q || O.w, 2 * O.e, 0.03 + i); } return N._cl[P]; }
function y(N, O, P, Q, R, S) {
var T = g(O, P), U = Math.max(1, Math.ceil(T / 0.04)), V = 0, W = {}, X, Y;
var Z = S != null ? S : !R ? 0.05 : (Math.abs(P[1] - O[1]) > 0.2 * T ? c("rasgoFolgaVao") - 0.002 : 0.02);
for (Y = 0; Y <= U; Y++) {
var _ = [O[0] + (P[0] - O[0]) * Y / U, O[1] + (P[1] - O[1]) * Y / U, O[2] + (P[2] - O[2]) * Y / U], $ = N.PW.filter(function (pa) { return t(pa, _); });
if (!$.length) return { tipo: "sem parede", motivo: "não há parede de um ponto ao outro" };
for (X = 0; X < $.length; X++) {
var aa = $[X], ba = x(N, aa); if (!ba.ok && (R || ba.tipo !== "estrutural")) return { tipo: ba.tipo, motivo: ba.motivo, parede: f(aa.w.id) };
var ca = c("rasgoFolgaVao"), da = N.vaoCruza ? N.vaoCruza(aa, r(aa, _[0], _[2]), _[1] - ca, _[1] + ca, Z) : null;
if (da) return { tipo: da.tipo === "pilar" || da.tipo === "tubo" ? da.tipo : "vão", motivo: (da.tipo === "pilar" ? "o pilar " + da.id : (da.tipo === "tubo" ? "o tubo " + da.id : "a " + (da.tipo === "janela" ? "janela " : (da.tipo === "porta" ? "porta " : "abertura ")) + da.id)) + " está no caminho", vao: da, parede: f(aa.w.id) };
W[f(aa.w.id)] = 1;
}
if ($.every(function (pa) { return x(N, pa).semRasgo; })) V += T / (U + 1);
}
var ea = d(N.tubos).filter(function (pa) { return w(O, P, pa.a, pa.b) < pa.r + i + c("folgaTubo") - 0.002; })[0]; if (ea) return { tipo: "tubo", motivo: "o tubo " + ea.id + " está no caminho" };
var fa = d(N.caixas).filter(function (pa) { return !Q[pa.id] && w(O, P, pa.p, pa.p) < (S != null ? m + i : l); })[0]; if (fa) return { tipo: "caixa", motivo: "a caixa " + fa.id + " está no caminho" };
if (N.quadro && N.quadro.p) {
var ga = N.quadro, ha = ga.u || [1, 0], ia = e(ga.largura, 0.4) / 2 + 0.05, ja = e(ga.altura, 0.5) / 2 + 0.05;
for (Y = 0; Y <= U; Y++) { var ka = [O[0] + (P[0] - O[0]) * Y / U - ga.p[0], O[1] + (P[1] - O[1]) * Y / U - ga.p[1], O[2] + (P[2] - O[2]) * Y / U - ga.p[2]], la = ka[0] * ha[0] + ka[2] * ha[1], ma = -ka[0] * ha[1] + ka[2] * ha[0]; if (Math.abs(la) < ia && Math.abs(ka[1]) < ja && Math.abs(ma) < 0.15) return { tipo: "quadro", motivo: "o quadro está no caminho" }; }
}
var na = d(N.rasgos).filter(function (pa) { return T > 0.12 && A(O, P, pa.p, pa.q); })[0]; if (na) return { tipo: "rasgo", motivo: "a parede já está cortada ali, do outro lado" };
var oa = d(N.postos).filter(function (pa) { return T > 0.12 && B(O, P, pa[0], pa[1]); })[0]; if (oa) return { tipo: "ocupado", motivo: "já há eletroduto nesse lugar" };
return { semRasgo: V, W: Object.keys(W) };
}
function z(N, O, P, Q) {
var R = g(N, O), S = g(P, Q); if (R < 0.05 || S < 0.05) return null;
var T = [(O[0] - N[0]) / R, (O[1] - N[1]) / R, (O[2] - N[2]) / R], U = [(Q[0] - P[0]) / S, (Q[1] - P[1]) / S, (Q[2] - P[2]) / S]; if (Math.abs(T[0] * U[0] + T[1] * U[1] + T[2] * U[2]) < 0.98) return null;
function V(Z) { return (Z[0] - N[0]) * T[0] + (Z[1] - N[1]) * T[1] + (Z[2] - N[2]) * T[2]; }
var W = V(P), X = [P[0] - N[0] - T[0] * W, P[1] - N[1] - T[1] * W, P[2] - N[2] - T[2] * W], Y = V(Q);
return { m: Math.min(R, Math.max(W, Y)) - Math.max(0, Math.min(W, Y)), lado: Math.sqrt(X[0] * X[0] + X[2] * X[2]), alto: Math.abs(X[1]) };
}
function A(N, O, P, Q) { var R = z(N, O, P, Q); return !!R && R.m > 0.10 && R.lado > 0.025 && R.lado < 0.30 && R.alto < c("rasgoFaces"); }
function B(N, O, P, Q) { var R = z(N, O, P, Q); return !!R && R.m > 0.05 && R.lado <= 0.025 && R.alto < 0.025; }
function C(N, O, P) {
var Q = O.W, R = P.W; if (!Q || !R) return { tipo: "sem parede", motivo: "o ponto não está em parede" };
var S = [O.p[0], O.p[2]], T = [P.p[0], P.p[2]], U = [], V = null, W = null, X = {}; X[O.id] = 1; X[P.id] = 1; d(O.ids).concat(d(P.ids)).forEach(function (ea) { X[ea] = 1; });
if (u(Q, R)) { if (Math.abs(s(Q, T[0], T[1]) - s(Q, S[0], S[1])) < 0.012) U.push([S, T]); }
else { var Y = v(S, Q.u, T, R.u); if (Y) U.push([S, Y, T]); }
N.PW.forEach(function (ea) {
if (ea === Q || ea === R || u(ea, Q) || u(ea, R)) return;
[-1, 1].forEach(function (fa) { var ga = fa * (ea.e - 0.03), ha = [ea.c[0] + ea.n[0] * ga, ea.c[1] + ea.n[1] * ga], ia = v(S, Q.u, ha, ea.u), ja = v(ha, ea.u, T, R.u); if (ia && ja && Math.abs(ia[0] - ja[0]) + Math.abs(ia[1] - ja[1]) > 0.12) U.push([S, ia, ja, T]); });
});
var Z = c("pesoParede"), _ = c("pesoParedeSeca"), $ = c("rasgoMax"), aa = b("EleTabelas", "./eletabelas.js").ELETRODUTO;
U.forEach(function (ea) {
var fa = 0; for (var ga = 1; ga < ea.length; ga++) fa += Math.sqrt(Math.pow(ea[ga][0] - ea[ga - 1][0], 2) + Math.pow(ea[ga][1] - ea[ga - 1][1], 2));
if (fa > $ + 1e-9) { W = W || { tipo: "longe", motivo: "o corte na horizontal passaria de " + String($).replace(".", ",") + " m" }; return; }
if (fa < 0.15 && Math.abs(O.p[1] - P.p[1]) < 0.25) return;
var ha = [Math.min(O.p[1], P.p[1]), Math.max(O.p[1], P.p[1])], ia = {};
for (var ja = 0; ja < ha.length && ja < 6; ja++) {
var ka = ha[ja], la = Math.round(ka * 1000); if (ia[la]) continue; ia[la] = 1;
[0, 0.04, -0.04].some(function (na) {
var oa = da(ea, ka + na, fa);
if (oa.motivo) {
if (!W || W.tipo === "longe" || W.tipo === "sem parede") W = oa;
if (oa.vao && e(oa.vao.peitoril, 0) > 0.35 && !na) { var pa = N.PW.filter(function (ra) { return f(ra.w.id) === oa.parede; })[0], qa = pa ? pa.y0 + e(oa.vao.peitoril, 0) - c("rasgoFolgaVao") - 0.02 : null; if (qa != null && qa < ka - 0.01) ha.push(qa); }
return oa.tipo !== "ocupado" && oa.tipo !== "rasgo";
}
if (!V || oa.custo < V.custo - 1e-6) V = oa; return true;
});
ca(ea, ka, fa);
}
var ma = Math.abs(P.p[1] - O.p[1]); if (ma > 0.25 && ma <= (fa - 2 * j) * D() + 1e-9) [0, 0.04, -0.04].some(function (na) { var oa = da(ea, O.p[1] + na, fa, { reta: na }); return ba(oa) || (oa.tipo !== "ocupado" && oa.tipo !== "rasgo"); });
});
return V || W || { tipo: "sem parede", motivo: "não há parede de um ponto ao outro" };
function ba(ea) { if (ea.motivo) return false; if (!V || ea.custo < V.custo - 1e-6) V = ea; return true; }
function ca(ea, fa, ga) {
if (ga < 0.05) return; var ha = Math.abs(fa - O.p[1]), ia = Math.abs(fa - P.p[1]); if (ha <= 0.25 && ia <= 0.25) return;
ba(da(ea, fa, ga, { corte: 1, boca: 0 })) || ba(da(ea, fa, ga, { corte: 1, boca: c("diagonalBoca") })) || ba(da(ea, fa, ga, { corte: 0.5, boca: c("diagonalBoca") }));
}
function da(ea, fa, ga, ha) {
var ia = [], ja = ea.length - 1, ka = P.p[1] - O.p[1], la = !!ha && ha.reta != null, ma = la || (Math.abs(ka) <= 0.25 && fa >= Math.min(O.p[1], P.p[1]) - 0.045 && fa <= Math.max(O.p[1], P.p[1]) + 0.045), na = la ? ha.reta : (ma ? fa - (Math.abs(fa - O.p[1]) < Math.abs(fa - P.p[1]) ? O.p[1] : P.p[1]) : 0), oa = 0, pa = ja - 1;
if (ha && !la && ma) return { tipo: "curva", motivo: "já vai inclinado" };
function qa(Ia, Ja) { var Ka = Math.sqrt(Math.pow(ea[Ja][0] - ea[Ia][0], 2) + Math.pow(ea[Ja][1] - ea[Ia][1], 2)) || 1; return [(ea[Ja][0] - ea[Ia][0]) / Ka, (ea[Ja][1] - ea[Ia][1]) / Ka]; }
function ra(Ia) { if (!ma) return fa; for (var Ja = 1, Ka = 0; Ja <= Ia; Ja++) Ka += Math.sqrt(Math.pow(ea[Ja][0] - ea[Ja - 1][0], 2) + Math.pow(ea[Ja][1] - ea[Ja - 1][1], 2)); return O.p[1] + na + ka * (Ia ? Ka / ga : 0); }
var sa = qa(0, 1), ta = qa(ja, ja - 1), ua = !ma && Math.abs(fa - O.p[1]) > 0.045, va = !ma && Math.abs(fa - P.p[1]) > 0.045;
if ((ua && Math.abs(fa - O.p[1]) < 0.25) || (va && Math.abs(fa - P.p[1]) < 0.25)) return { tipo: "curva", motivo: "não há altura para a curva do eletroduto" };
if (ga < 0.05) ia.push([S[0], O.p[1] + (ka > 0 ? k : -k), S[1]], [T[0], P.p[1] + (ka > 0 ? -k : k), T[1]]);
else { if (ua) { ia.push([S[0], O.p[1] + (fa > O.p[1] ? k : -k), S[1]], [S[0], fa, S[1]]); pa++; } else ia.push([S[0] + sa[0] * j, ra(0), S[1] + sa[1] * j]);
for (var wa = 1; wa < ja; wa++) ia.push([ea[wa][0], ra(wa), ea[wa][1]]);
if (va) { ia.push([T[0], fa, T[1]], [T[0], P.p[1] + (fa > P.p[1] ? k : -k), T[1]]); pa++; } else ia.push([T[0] + ta[0] * j, ra(ja), T[1] + ta[1] * j]); }
if (ha && !la && !Fa()) return { tipo: "curva", motivo: "não há lugar para a diagonal" };
var xa = 0, ya = 0, za = 0, Aa = 0, Ba = {};
for (wa = 1; wa < ia.length; wa++) {
var Ca = Math.abs(ia[wa][0] - ia[wa - 1][0]) + Math.abs(ia[wa][2] - ia[wa - 1][2]) > 0.005, Da = g(ia[wa - 1], ia[wa]); if (Da < 0.005) continue;
var Ea = y(N, ia[wa - 1], ia[wa], X, Ca); if (Ea.motivo) return Ea;
xa += Da; if (Ca) ya += Da; else za += Da; Aa += Ea.semRasgo; Ea.W.forEach(function (Ia) { Ba[Ia] = 1; });
}
if (pa > aa.curvasMax || xa > aa.trechoInterno_m - aa.reducaoPorCurva_m * pa) return { tipo: "longe", motivo: "o trecho passaria de " + aa.curvasMax + " curvas ou do comprimento sem caixa" };
return { P: ia, L: xa, horizontal: ya, vertical: za, semRasgo: Aa, curvas: pa, paredes: Object.keys(Ba), custo: (xa - Aa) * Z + Aa * _ };
function Fa() {
if (!ua && !va) return false;
var Ia = ia.length, Ja = [], Ka = [], La = Ia === 3 ? ha.boca : (ua && va && Ia === 4 ? 0 : 0.15);
if (ua) { var Ma = g(ia[1], ia[2]) - La, Na = Ga(g(ia[0], ia[1]), va && Ia === 4 ? Ma / 2 : Ma); if (Na == null || (Ia === 3 && !ha.boca && Ma - Na > 0.01)) return false; Ka = [ia[0], Ha(ia[1], ia[0], Na)].concat(g(ia[1], ia[2]) - Na > 0.01 ? [Ha(ia[1], ia[2], Na)] : []); if (Ka.length < 3) pa -= 0.5; } else Ka = [ia[0]];
if (va) { var Oa = ia[Ia - 3], Pa = ia[Ia - 2], Qa = g(Oa, Pa) - La, Ra = Ga(g(Pa, ia[Ia - 1]), ua && Ia === 4 ? Qa / 2 : Qa); if (Ra == null || (Ia === 3 && !ha.boca && Qa - Ra > 0.01)) return false; Ja = (g(Oa, Pa) - Ra > 0.01 ? [Ha(Pa, Oa, Ra)] : []).concat([Ha(Pa, ia[Ia - 1], Ra), ia[Ia - 1]]); if (Ja.length < 3) pa -= 0.5; } else Ja = [ia[Ia - 1]];
ia = Ka.concat(ia.slice(ua ? 2 : 1, va ? Ia - 2 : Ia - 1), Ja); return true;
}
function Ga(Ia, Ja) { var Ka = Math.min(Ia - 0.10, Ja) * ha.corte; return Ka >= 0.10 ? Ka : null; }
function Ha(Ia, Ja, Ka) { var La = g(Ia, Ja) || 1; return [Ia[0] + (Ja[0] - Ia[0]) * Ka / La, Ia[1] + (Ja[1] - Ia[1]) * Ka / La, Ia[2] + (Ja[2] - Ia[2]) * Ka / La]; }
}
}
function D() { return Math.tan(c("diagonalGraus") * Math.PI / 180); }
function E(N, O) {
var P = O.W, Q = r(P, O.p[0], O.p[2]), R = s(P, O.p[0], O.p[2]), S = O.sJ > Q ? 1 : -1, T = Math.abs(O.sJ - Q), U = c("rasgoMax"), V = c("diagonalBoca"), W = null, X = {}, Y, Z, _, $;
[O.id].concat(d(O.ids)).forEach(function (la) { if (la != null) X[la] = 1; });
if (T > U + 1e-9) return { tipo: "longe", motivo: "o corte passaria de " + String(U).replace(".", ",") + " m" };
function aa(la, ma) { return [P.c[0] + P.u[0] * la + P.n[0] * R, ma, P.c[1] + P.u[1] * la + P.n[1] * R]; }
function ba(la) { if (la.motivo && !W) W = la; return !!la.motivo; }
var ca = [0, 0.04, -0.04], da = O.direta || T - j - V < 0.15 ? [0] : [V, 0];
for (Y = 0; Y < ca.length; Y++) for (Z = 0; Z < da.length; Z++) {
var ea = O.p[1] + ca[Y], fa = T - j - da[Z], ga = aa(Q + S * (j + da[Z]), ea), ha = aa(Q + S * j, ea); if (fa < 0.05) continue;
if (da[Z]) { $ = y(N, ga, ha, X, true); if (ba($)) continue; }
for (_ = Math.min(fa * D(), O.alto - ea - 0.15); _ >= 0.10; _ -= 0.05) {
var ia = aa(O.sJ, ea + _); $ = y(N, ia, ga, X, true);
if (!ba($)) return { P: da[Z] ? [ia, ga, ha] : [ia, ha], L: g(ia, ga) + da[Z], sobe: _, curvas: da[Z] ? 1 : 1 - Math.atan2(_, fa) / (Math.PI / 2) };
if (x(N, P).ok === false) return $;
}
}
for (Y = 0; Y < ca.length; Y++) { var ja = aa(O.sJ, O.p[1] + ca[Y]), ka = aa(Q + S * j, O.p[1] + ca[Y]); if (g(ja, ka) > 0.05 && !ba(y(N, ja, ka, X, true))) return { P: [ja, ka], L: g(ja, ka), sobe: 0, curvas: 1 }; }
return W || { tipo: "curva", motivo: "não há lugar para a curva do eletroduto" };
}
function F(N, O, P) {
var Q = N.map(function (ga, ha) { return { nos: [ha], S: U(ga.S), raiz: ga.raiz, fixo: !!ga.fixo, ar: [] }; }), R = N.map(function (ga, ha) { return ha; }), S = N.map(function () { return 1; }), T = e(P.grauMax, 3);
function U(ga) { var ha = {}; Object.keys(ga || {}).forEach(function (ia) { ha[ia] = 1; }); return ha; }
function V(ga, ha) { var ia = U(ga); Object.keys(ha).forEach(function (ja) { ia[ja] = 1; }); return ia; }
for (;;) {
var W = null;
for (var X = 0; X < N.length; X++) for (var Y = X + 1; Y < N.length; Y++) {
var Z = Q[R[X]], _ = Q[R[Y]]; if (Z === _ || (Z.fixo && _.fixo) || S[X] >= T || S[Y] >= T) continue;
var $ = V(Z.S, _.S); if (P.pesoDe($) > P.K + 1e-9 || Object.keys($).length > P.maxCirc) continue;
var aa = O(X, Y, $, Z, _); if (!aa) continue;
var ba = (Z.fixo ? _.raiz : (_.fixo ? Z.raiz : Math.max(Z.raiz, _.raiz))) - aa.custo;
if (ba > e(P.ganhoMin, 0.05) && (!W || ba > W.g + 1e-6)) W = { g: ba, i: X, j: Y, e: aa, S: $ };
}
if (!W) break;
var ca = Q[R[W.i]], da = Q[R[W.j]], ea = Q.indexOf(ca), fa = Q.indexOf(da);
ca.nos = ca.nos.concat(da.nos); ca.S = W.S; ca.raiz = ca.fixo ? ca.raiz : (da.fixo ? da.raiz : Math.min(ca.raiz, da.raiz)); ca.fixo = ca.fixo || da.fixo; ca.ar = ca.ar.concat(da.ar, [{ i: W.i, j: W.j, r: W.e.r }]);
da.nos.forEach(function (ga) { R[ga] = ea; }); Q[fa] = null; S[W.i]++; S[W.j]++; if (P.aceitou) P.aceitou(W.e);
}
return Q.filter(Boolean);
}
function G(N, O, P) {
var Q = {}, R = []; N.ar.forEach(function (S) { (Q[S.i] = Q[S.i] || []).push({ k: S.j, e: S, inv: false }); (Q[S.j] = Q[S.j] || []).push({ k: S.i, e: S, inv: true }); });
(function S(T, U) {
var V = {}; Object.keys(P[T].S).forEach(function (W) { V[W] = 1; });
d(Q[T]).forEach(function (W) { if (W.k === U) return; var X = { de: T, para: W.k, r: W.e.r, inv: W.inv, S: null }; R.push(X); X.S = S(W.k, T); Object.keys(X.S).forEach(function (Y) { V[Y] = 1; }); });
return V;
})(O, null);
return R;
}
function H(N) {
return d(N && N.caixas).filter(function (O) { return O && O.tipo === "parede" && !(O.faseDemolida && O.faseDemolida !== "Nenhum"); }).map(function (O) {
var P = e(O.rotY, 0), Q = e(O.altura, 0); return { w: O, c: [e(O.cx, 0), e(O.cz, 0)], u: [Math.cos(P), -Math.sin(P)], n: [Math.sin(P), Math.cos(P)], h: e(O.comprimento, 0) / 2, e: e(O.espessura, 0.15) / 2, y0: e(O.cy, 0) - Q / 2, y1: e(O.cy, 0) + Q / 2 };
});
}
function I(N) { return !N || N.sistema !== "eletrica" || !N.p1 || !N.p2; }
function J(N) { return [e(N.x, 0), e(N.y, 0), e(N.z, 0)]; }
function K(N) {
var O = H(N).filter(function (T) { return q(T.w); }), P = [], Q = {}; if (!O.length) return P;
var R = d(N.instalacoes && N.instalacoes.pecas).filter(function (T) { return T && /^caixa_/.test(f(T.peca)); }).map(function (T) { return [e(T.x, 0), e(T.y, 0), e(T.z, 0)]; });
function S(T) { return R.some(function (U) { return Math.abs(U[1] - T[1]) <= 0.12 && Math.sqrt(Math.pow(U[0] - T[0], 2) + Math.pow(U[2] - T[2], 2)) <= 0.07; }); }
d(N.instalacoes && N.instalacoes.trechos).forEach(function (T) {
if (I(T) || (T.aplicacao && T.aplicacao !== "parede")) return;
var U = J(T.p1), V = J(T.p2), W = Math.max(1, Math.ceil(g(U, V) / 0.02));
O.some(function (X) {
var Y = 0, Z = Math.abs(r(X, V[0], V[2]) - r(X, U[0], U[2])) / W;
for (var _ = 0; _ < W; _++) { var $ = (_ + 0.5) / W; if (t(X, [U[0] + (V[0] - U[0]) * $, U[1] + (V[1] - U[1]) * $, U[2] + (V[2] - U[2]) * $])) Y += Z; }
if (Y > 0.15) { P.push({ id: f(T.id), parede: f(X.w.id), m: Y }); return true; }
if (Y > 0.02) (Q[f(X.w.id)] = Q[f(X.w.id)] || []).push({ id: f(T.id), m: Y, e: [U, V], g: null }); return false;
});
});
Object.keys(Q).forEach(function (T) {
var U = Q[T]; U.forEach(function (V, W) { V.g = W; });
U.forEach(function (V, W) { U.slice(W + 1).forEach(function (X) { if (V.g === X.g || !V.e.some(function (_) { return !S(_) && X.e.some(function ($) { return g(_, $) <= 0.03; }); })) return; var Y = X.g, Z = V.g; U.forEach(function (_) { if (_.g === Y) _.g = Z; }); }); });
U.forEach(function (V, W) { var X = U.filter(function (Z) { return Z.g === V.g; }), Y = X.reduce(function (Z, _) { return Z + _.m; }, 0); if (X.length > 1 && Y > 0.15) P.push({ id: V.id, parede: T, m: V.m }); });
});
return P;
}
function L(N) {
var O = H(N), P = { vertical: 0, horizontal: 0, semCorte: 0, diagonal: 0 };
d(N && N.instalacoes && N.instalacoes.trechos).forEach(function (Q) {
if (I(Q) || Q.aplicacao !== "parede") return;
var R = J(Q.p1), S = J(Q.p2), T = g(R, S), U = [(R[0] + S[0]) / 2, (R[1] + S[1]) / 2, (R[2] + S[2]) / 2], V = Math.sqrt(Math.pow(R[0] - S[0], 2) + Math.pow(R[2] - S[2], 2));
var W = O.filter(function (Y) { return t(Y, U); }), X = W.length && W.every(function (Y) { var Z = p(Y.w, 2 * Y.e); return Z.semRasgo || Z.tipo === "estrutural"; });
if (X) P.semCorte += T; else if (V > 0.5 * T) { P.horizontal += T; if (Math.abs(R[1] - S[1]) > 0.17 * T) P.diagonal += T; } else P.vertical += T;
});
return P;
}
var M = { cortavel: p, estrutural: q, funcaoDe: n, corrida: C, chega: E, encadeia: F, arvore: G, cortesEstruturais: K, cortes: L, livre: y };
a.EleParede = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
