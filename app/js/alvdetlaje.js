/*RA:d5a76fa162dfa28c2248d926bdd7ccc6:0b4e41bd867cb0ebeab40bc1ea73b5a0*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d(v) { return Array.isArray(v) ? v : []; }
function e(v) { return String(Math.round(v * 10) / 10).replace(".", ","); }
var f = "#0F4FA3", g = "#c0392b", h = "#e07b00", i = "#9a9a9a", j = "#0fa3a3", k = "#8d8d8d", l = "#cfd4da", m = "#d9d6cf";
var n = 8;
function o(v) {
var w = b("Alvenaria", "./alvenaria.js"), x = (w && w.EMENDA) || { 15: 53, 20: 43.7, 25: 37.7 }, y = Object.keys(x).map(Number).sort(function (A, B) { return A - B; }), z = x[y[0]];
y.forEach(function (A) { if (v >= A) z = x[A]; }); return z;
}
function p(v) {
var w = 0; d(v && v.pavs).forEach(function (x) {
x.paredes.forEach(function (y) { var z = y.g && y.g.cfg; if (z && z.origem && z.origem.transpasse === "projeto" && z.transpasse > w) w = z.transpasse; else if (z && !x.bloco) w = Math.max(w, o(z.fgk || 20)); });
if (x.bloco && x.bloco.fgk) w = Math.max(w, o(x.bloco.fgk));
});
return w || o(20);
}
function q(v, w) { return Math.ceil(Math.max(20, 1.5 * w, p(v) * w / 10) / 5 - 1e-6) * 5; }
function r(v, w) {
var x = q(v, n) / 100, y = 0; ["ini", "fim"].forEach(function (z) { var A = w.entrada && w.entrada[z], B = A && A.tipo; y += B === "L" ? 1 : (B === "T" ? 2 : 0); });
return { barras: y, m: y * 2 * x + 2 * Math.max(0, Math.ceil(w.pag.L / 12 - 1e-6) - 1) * x };
}
function s(v) {
var w = null; d(v.pavs).forEach(function (x) { x.paredes.forEach(function (y) { var z = y.g && y.g.cfg; if (z && d(y.pts).length && (!w || z.bitola > w.fi)) w = { n: z.barras || 1, fi: z.bitola }; }); });
return w || { n: 1, fi: 10 };
}
function t(v, w) {
var x = v.D, y = v.geo.area, z = b("AlvUnidades", "./alvunidades.js"), A = z.unidade(z.familia(v.fam).pecas.inteiro), B = Math.round(A.l * 1000) / 10, C = Math.round(A.a * 1000) / 10;
var D = w.jDoProjeto(v.d), E = D.j || { alta: 19, baixa: 11, laje: 11, esp: 10 }, F = q(v.d, n), G = s(v.d), H = q(v.d, G.fi), I = G.n + "Ø" + e(G.fi), J = 2.5, K = 4.6;
var L = 3, M = 5, N = (y.w - 4 - (L - 1) * M) / L, O = [(y.h - 18 - M) * 0.575, (y.h - 18 - M) * 0.425];
c().tituloVista(x, y.x + 4, y.y + 2, "LAJE, CINTA E CANALETAS: JUNÇÃO E FERRAGEM", "MEDIDAS EM CENTÍMETROS");
function P(ba, ca, da) {
function ea(fa, ga) { return [ba + fa * da, ca - ga * da]; }
return { p: ea, k: da,
ret: function (fa, ga, ha, ia, ja, ka, la) { var ma = ea(fa, ga + ia); w.caixa(x, ma[0], ma[1], ha * da, ia * da, ja, ka, la); },
pol: function (fa, ga, ha, ia, ja) { w.poli(x, fa.map(function (ka) { return ea(ka[0], ka[1]); }), ga, ha, ia, ja); },
lin: function (fa, ga, ha, ia, ja) { var ka = ea(fa, ga), la = ea(ha, ia); x.linha(ka[0], ka[1], la[0], la[1], ja || "MET-SECUNDARIO"); },
fe: function (fa, ga, ha) { for (var ia = 0; ia + 1 < fa.length; ia++) { var ja = ea(fa[ia][0], fa[ia][1]), ka = ea(fa[ia + 1][0], fa[ia + 1][1]); w.ferro(x, ja[0], ja[1], ka[0], ka[1], ha || 0.6, ga); } },
bola: function (fa, ga, ha, ia) { var ja = ea(fa, ga); w.bola(x, ja[0], ja[1], ha || 0.9, ia); },
cota: function (fa, ga, ha, ia, ja, ka) { var la = ea(fa, ga), ma = ea(ha, ia); x.cota(la[0], la[1], ma[0], ma[1], ja, ka); },
quebra: function (fa, ga, ha) { var ia = ea(fa, ga), ja = ea(fa, ha), ka = (ia[1] + ja[1]) / 2; x.linha(ia[0], ia[1] + 2, ia[0], ka + 1.5, "MET-FINA"); x.linha(ia[0], ka + 1.5, ia[0] - 1.5, ka + 0.5, "MET-FINA"); x.linha(ia[0] - 1.5, ka + 0.5, ia[0] + 1.5, ka - 0.5, "MET-FINA"); x.linha(ia[0] + 1.5, ka - 0.5, ia[0], ka - 1.5, "MET-FINA"); x.linha(ia[0], ka - 1.5, ia[0], ja[1] - 2, "MET-FINA"); } };
}
function Q(ba, ca, da, ea, fa, ga) {
var ha = fa.map(function (qa) { return { a: ba.p(qa[0], qa[1]), ls: qa[2] }; }); if (!ga) ha.sort(function (qa, ra) { return qa.a[1] - ra.a[1]; });
var ia = 2.5 * 1.45, ja = ha.map(function (qa) { return qa.ls.length * ia + 3; }), ka = ja.reduce(function (qa, ra) { return qa + ra; }, 0), la = Math.max(0, (ea - da - ka) / Math.max(1, ha.length - 1)), ma = da;
var na = []; ha.forEach(function (qa, ra) { ma = Math.max(ma + ja[ra], Math.min(qa.a[1], ma + ja[ra] + la * 2)); na.push(ma); });
var oa = ea; for (var pa = ha.length - 1; pa >= 0; pa--) { if (na[pa] > oa) na[pa] = oa; oa = na[pa] - ja[pa]; }
ha.forEach(function (qa, ra) { x.chamada(qa.a[0], qa.a[1], ca, na[ra], qa.ls, { h: 2.5, dir: 1 }); });
}
function R(ba, ca, da, ea) { var fa = [5, 7.5, 10, 12.5, 15, 20], ga; for (ga = 0; ga < fa.length; ga++) if (ba * 10 / fa[ga] <= da && ca * 10 / fa[ga] <= ea) break; return fa[Math.min(ga, fa.length - 1)]; }
function S(ba, ca, da) { ba.ret(0, ca, B, 1, m, 1, 0.1); ba.ret(J, ca, B - 2 * J, da + 1, k, 0.35, 0.1); ba.ret(0, ca + 1, J, da, i, 0.55, 0.25); ba.ret(B - J, ca + 1, J, da, i, 0.55, 0.25); }
function T(ba, ca, da, ea, fa) {
var ga = fa ? E.alta : 19, ha = fa ? E.laje : 19, ia = Math.max(ha + E.esp, fa ? ga : 0), ja = -1 - (C + 1) * 1.25, ka = fa ? 34 : 24, la = fa ? 0 : 14, ma = H + 16, na = B + ka + la, oa = ia + ma - ja, pa = R(na, oa, da - 88, ea - 6), qa = 10 / pa;
var ra = P(ba + 16 + la * qa, ca + 3 + (ia + ma) * qa, qa), sa;
ra.ret(J, ja, B - 2 * J, -1 - (C + 1) - ja, k, 0.35, 0.1); ra.ret(0, ja, J, -(C + 1) - ja - 1, i, 0.55, 0.25); ra.ret(B - J, ja, J, -(C + 1) - ja - 1, i, 0.55, 0.25); S(ra, -(C + 2), C); ra.ret(0, -1, B, 1, m, 1, 0.1);
var ta = 2.2, ua = fa ? E.baixa : 19;
ra.ret(J, J, B - 2 * J, ha - J, k, 0.55, 0.1); ra.ret(B / 2 - ta, -1, 2 * ta, 1 + J, k, 0.55, 0.1);
ra.ret(J, 0, B / 2 - ta - J, J, j, 0.55, 0.25); ra.ret(B / 2 + ta, 0, B / 2 - ta - J, J, j, 0.55, 0.25);
ra.ret(0, 0, J, ga, j, 0.55, 0.35); ra.ret(B - J, 0, J, ua, j, 0.55, 0.35);
if (fa) ra.ret(J, ha, B - J + ka, E.esp, l, 0.9, 0.5); else ra.ret(-la, ha, B + ka + la, E.esp, l, 0.9, 0.5);
ra.quebra(B + ka, ha, ha + E.esp); if (!fa) ra.quebra(-la, ha, ha + E.esp);
var va = ia, wa = Math.ceil((H + 4) / (C + 1)); if (ia > ha + E.esp + 0.05) ra.ret(J, ha + E.esp, B - J, ia - ha - E.esp, m, 1, 0.1);
for (sa = 0; sa < wa; sa++) { var xa = va + sa * (C + 1), ya = Math.min(C, ia + ma - 6 - xa - 1); if (ya > 1) S(ra, xa, ya); }
ra.ret(B - J - 0.2, va + 1, J + 0.4, 10, h, 0.9, 0.25);
var za = ha + 2, Aa = ha + E.esp - 2;
if (fa) { ra.fe([[4.2, za], [B + ka - 3, za]], f, 0.45); ra.fe([[4.2, J + 3.4], [4.2, Aa], [B + ka - 8, Aa]], f, 0.45); } else { ra.fe([[-la + 3, za], [B + ka - 3, za]], f, 0.45); ra.fe([[-la + 6, Aa], [B + ka - 8, Aa]], f, 0.45); }
ra.bola(K + 0.8, J + 2.6); ra.bola(B - K, J + 2.6);
ra.fe([[B / 2 - 0.7, ja + 1], [B / 2 - 0.7, ia + H]], g, 0.7); ra.fe([[B / 2 + 0.7, ia + 1], [B / 2 + 0.7, ia + ma - 4]], g, 0.7);
ra.cota(0, ia, 0, ia + H, fa ? 8 : 8, String(H));
if (fa) ra.cota(0, 0, 0, ga, 8, e(ga)); else ra.cota(-la, ha, -la, ha + E.esp, 5, e(E.esp));
ra.cota(0, ja, B, ja, -5, e(B));
var Ba = [[B / 2 + 0.7, ia + ma - 9, ["FERRO DA PAREDE DE CIMA", I + " (VER PLANTA)"]], [B / 2 - 0.7, ia + H - 4, ["N4: ESPERA " + I, "TRANSPASSE " + H]], [B - 1, va + 6, ["BOCA DE VISITA NA 1ª FIADA"]], [B + ka * 0.55, Aa, ["FERRO DE CIMA DA LAJE", fa ? "DOBRADO DENTRO DA CINTA" : "PASSA SOBRE A PAREDE"]], [B + ka * 0.7, ha + E.esp / 2, ["LAJE DE " + e(E.esp)]], [B + ka * 0.4, za, ["FERRO DE BAIXO DA LAJE", fa ? "ENTRA ATÉ A FACE DE FORA" : "PASSA SOBRE A PAREDE"]], [B - K, J + 2.6, ["N1: " + w.CONSTR + " CORRIDO", "EMENDA " + F]],
[B - 1, Math.min(ua, 19) * 0.22, fa ? ["CANALETA J " + e(B) + "×" + e(E.alta) + "/" + e(E.baixa)] : ["CANALETA U " + e(B) + "×19"]], [B / 2 + ta - 0.5, 0.6, ["FUNDO ABERTO NO PONTO", "DE GRAUTE"]], [B / 2 + 1.5, ja + 9, ["FURO CHEIO DE GRAUTE"]]];
Q(ra, ba + da - 58, ca + 6, ca + ea - 4, Ba);
return pa;
}
function U(ba, ca, da, ea, fa) {
var ga = F + 14, ha = fa ? 2 * F + 14 + B : B + ga, ia = B + ga, ja = R(ha, ia, da - 34, ea - 22), ka = 10 / ja, la = fa ? ha / 2 - B / 2 : 0, ma = P(ba + (fa ? (da - ha * ka) / 2 : 22), ca + 18, ka), na, oa = fa ? 0 : 0;
ma.pol(fa ? [[oa, 0], [ha, 0], [ha, -B], [la + B, -B], [la + B, -ia], [la, -ia], [la, -B], [oa, -B]] : [[0, 0], [ha, 0], [ha, -B], [B, -B], [B, -ia], [0, -ia]], k, 0.22, 0.1);
function pa(wa, xa, ya, za, Aa) { ma.ret(wa, xa, ya, za, Aa || j, 0.55, 0.3); }
if (fa) { pa(oa, -J, ha, J); pa(oa, -B, la, J); pa(la + B, -B, ha - la - B, J); pa(la, -ia, J, ia - B); pa(la + B - J, -ia, J, ia - B); }
else { pa(0, -J, ha, J); pa(B, -B, ha - B, J); pa(0, -B, J, B - J, "#a9713d"); pa(0, -ia, J, ia - B); pa(B - J, -ia, J, ia - B); }
for (na = 1; fa ? la + B + na * 20 < ha : B + na * 20 < ha; na++) { var qa = (fa ? la + B : B) + na * 20; ma.lin(qa, 0, qa, -J, "MET-FINA"); ma.lin(qa, -B + J, qa, -B, "MET-FINA"); if (fa) { ma.lin(ha - qa, 0, ha - qa, -J, "MET-FINA"); ma.lin(ha - qa, -B + J, ha - qa, -B, "MET-FINA"); } }
for (na = 1; B + na * 20 < ia; na++) { ma.lin(la, -B - na * 20, la + J, -B - na * 20, "MET-FINA"); ma.lin(la + B - J, -B - na * 20, la + B, -B - na * 20, "MET-FINA"); }
var ra = K, sa = B - K, ta = Math.max(0.9, 1.3 / ka), ua = [];
if (fa) {
ma.fe([[oa + 1, -ra], [ha - 1, -ra]]); ma.fe([[oa + 1, -sa], [ha - 1, -sa]]); ma.fe([[la + ra, -ia + 1], [la + ra, -ra - ta]]); ma.fe([[la + sa, -ia + 1], [la + sa, -ra - ta]]);
ma.fe([[la + ra + ta, -ra - ta - F], [la + ra + ta, -ra - ta], [la + ra + ta - F, -ra - ta]], f, 0.8); ma.fe([[la + sa - ta, -ra - ta - F], [la + sa - ta, -ra - ta], [la + sa - ta + F, -ra - ta]], f, 0.8);
ma.cota(la + sa - ta, 0, la + sa - ta + F, 0, 6, String(F)); ma.cota(la + ra + ta - F, 0, la + ra + ta, 0, 6, String(F)); ma.bola(la + B / 2, -B / 2, 1.1);
ua = [[la + B + 11, -ra - ta, ["N3: 2Ø8, UMA PARA CADA LADO"]], [la + B + 5, -sa, ["N1 DA PAREDE QUE PASSA", w.CONSTR]], [la + B / 2, -B / 2, ["N4 NO FURO DO ENCONTRO"]], [la + B - 0.6, -B - 4, ["ABA ABERTA ONDE A OUTRA", "PAREDE CHEGA"]], [la + sa - ta, -B - F * 0.45, ["N3: PERNA DE " + F + " AO LADO", "DO N1 QUE CHEGA"]], [la + sa, -ia + 5, ["N1 DA PAREDE QUE CHEGA", w.CONSTR]]];
Q(ma, ma.p(la + B + 14, 0)[0], ma.p(0, -B)[1] + 5, ca + ea - 4, ua, true);
} else {
ma.fe([[ra, -ra], [ha - 1, -ra]]); ma.fe([[ra, -sa], [ha - 1, -sa]]); ma.fe([[ra, -ra], [ra, -ia + 1]]); ma.fe([[sa, -ra], [sa, -ia + 1]]);
ma.fe([[ra + F, -sa + ta], [ra + ta, -sa + ta], [ra + ta, -sa + ta - F]], f, 0.8); ma.fe([[sa - ta, -ra - ta - F], [sa - ta, -ra - ta], [sa - ta + F, -ra - ta]], f, 0.8);
ma.cota(sa - ta, 0, sa - ta + F, 0, 7, String(F)); ma.cota(0, -sa + ta - F, 0, -sa + ta, 7, String(F)); ma.bola(B / 2, -B / 2, 1.1);
ua = [[B + 15, -ra - ta, ["N2: 2Ø8, UMA EM CADA SENTIDO"]], [B + 8, -sa, ["N1 DAS DUAS PAREDES", w.CONSTR]], [B / 2, -B / 2, ["N4 NO FURO DO CANTO"]], [B - 0.6, -B - 3, ["ABAS DE DENTRO ABERTAS", "PARA A BARRA PASSAR"]], [sa - ta, -B - F * 0.4, ["N2: DA FACE DE DENTRO DE UMA", "PARA A FACE DE FORA DA OUTRA"]], [1.2, -ia + 6, ["CANALETA (J OU U)"]]];
Q(ma, ma.p(B + 18, 0)[0], ma.p(0, -B)[1] + 5, ca + ea - 4, ua, true);
var va = ma.p(J / 2, -B / 2); x.linha(va[0], va[1], va[0] - 8, va[1] - 14, "MET-FINA"); x.texto(va[0] - 9 - 8, va[1] - 15.2 - 3.6, "FORMA DE", 2.5, {}); x.texto(va[0] - 9 - 8, va[1] - 15.2, "MADEIRA", 2.5, {});
}
return ja;
}
function V(ba, ca, da, ea) {
var fa = 0.62, ga = 0.36, ha = 84, ia = 34, ja = Math.max(E.laje + E.esp, E.alta), ka = Math.max(H + 6, 2 * (C + 1) + 2), la = -1 - 2 * (C + 1), ma = B + ia + ha * fa, na = ja + ka - la + ha * ga, oa = Math.min((da - 76) / ma, (ea - 10) / na), pa = ba + 8, qa = ca + 5 + (ja + ka + ha * ga) * oa;
function ra(Ka, La, Ma) { return [pa + (Ka + Ma * fa) * oa, qa - (La + Ma * ga) * oa]; }
function sa(Ka, La, Ma) { w.poli(x, Ka.map(function (Na) { return ra(Na[0], Na[1], Na[2]); }), La, 1, Ma || 0.25); }
function ta(Ka, La) { var Ma = ra(Ka[0], Ka[1], Ka[2]), Na = ra(La[0], La[1], La[2]); x.linha(Ma[0], Ma[1], Na[0], Na[1], "MET-FINA"); }
function ua(Ka, La, Ma) { var Na = ra(Ka[0], Ka[1], Ka[2]), Oa = ra(La[0], La[1], La[2]); w.ferro(x, Na[0], Na[1], Oa[0], Oa[1], 0.8, Ma); }
function va(Ka, La, Ma, Na, Oa, Pa, Qa) { sa([[Ka, Na, Oa], [La, Na, Oa], [La, Na, Pa], [Ka, Na, Pa]], Qa[0]); sa([[La, Ma, Oa], [La, Ma, Pa], [La, Na, Pa], [La, Na, Oa]], Qa[2]); sa([[Ka, Ma, Oa], [La, Ma, Oa], [La, Na, Oa], [Ka, Na, Oa]], Qa[1]); }
var wa = ["#d6d6d6", "#c6c6c6", "#b3b3b3"], xa = ["#a5dede", "#7fcaca", "#5bb3b3"], ya = ["#9b9b9b", "#868686", "#747474"], za = ["#e8ebef", "#d3d8de", "#bcc3cb"], Aa, Ba;
function Ca(Ka, La, Ma, Na) {
for (var Oa = 0; Oa < La; Oa++) { var Pa = Ka + Oa * (C + 1), Qa = Ma + Oa * Na; va(0, B, Pa, Pa + C + 1, Qa, ha, wa); for (Ba = (Oa % 2 ? 40 : 20); Ba < ha; Ba += 40) if (Ba > Qa + 1) ta([B, Pa + 1, Ba], [B, Pa + C + 1, Ba]); ta([B, Pa + 1, Qa], [B, Pa + 1, ha]); ta([0, Pa + 1, Qa], [B, Pa + 1, Qa]); }
}
Ca(la + 1, 2, 0, 0);
[B / 2].forEach(function (Ka) { ua([Ka, 0, 4], [Ka, 9, 4], g); });
var Da = 10, Ea = 30, Fa = 46, Ga = 60;
sa([[J, J, Da], [J, E.alta, Da], [J, E.alta, ha], [J, J, ha]], xa[2]); sa([[J, J, Da], [B - J, J, Da], [B - J, J, ha], [J, J, ha]], xa[0]);
ua([K + 0.8, J + 2.6, Da - 8], [K + 0.8, J + 2.6, Ea], g); ua([B - K, J + 2.6, Da - 8], [B - K, J + 2.6, Ea], g);
va(J, B - J, J, E.laje, Ea, ha, ya);
sa([[B - J, E.baixa, Da], [B, E.baixa, Da], [B, E.baixa, ha], [B - J, E.baixa, ha]], xa[0]); sa([[B, 0, Da], [B, 0, ha], [B, E.baixa, ha], [B, E.baixa, Da]], xa[2]); for (Aa = Da + 20; Aa < ha; Aa += 20) ta([B, 0, Aa], [B, E.baixa, Aa]);
sa([[0, E.alta, Da], [J, E.alta, Da], [J, E.alta, ha], [0, E.alta, ha]], xa[0]);
sa([[0, 0, Da], [B, 0, Da], [B, E.baixa, Da], [B - J, E.baixa, Da], [B - J, J, Da], [J, J, Da], [J, E.alta, Da], [0, E.alta, Da]], xa[1], 0.35);
va(J, B + ia, E.laje, E.laje + E.esp, Fa, ha, za);
if (ja > E.laje + E.esp + 0.05) va(J, B, E.laje + E.esp, ja, Fa, ha, za);
[Fa - 4, Ea + 5].forEach(function (Ka) { ua([4.2, E.laje - 7, Ka], [4.2, E.laje + E.esp - 2, Ka], f); ua([4.2, E.laje + E.esp - 2, Ka], [B + ia - 8, E.laje + E.esp - 2, Ka], f); ua([4.2, E.laje + 2, Ka], [B + ia - 4, E.laje + 2, Ka], f); });
Ca(ja, 2, Ga, 12); ua([B / 2, ja, Fa + 6], [B / 2, ja + H, Fa + 6], g);
var Ha = { p: function (Ka, La) { return ra(Ka, La, arguments[2] || 0); } }, Ia = [];
function Ja(Ka, La, Ma, Na) { var Oa = ra(Ka, La, Ma); Ia.push([Oa[0], Oa[1], Na]); }
Ja(B / 2, ja + H - 3, Fa + 6, ["N4: ESPERA DO PONTO", "DE GRAUTE"]); Ja(B, ja + 10, Ga + 16, ["PAREDE DE CIMA"]); Ja(B + ia * 0.75, E.laje + E.esp, Fa + 14, ["LAJE"]); Ja(B + ia * 0.6, E.laje + 2, Ea + 5, ["FERRO DA LAJE", "DENTRO DA CINTA"]); Ja(B - J - 1.5, E.laje, Ea + 3, ["GRAUTE DA CINTA"]); Ja(B - K, J + 2.6, Da - 6, ["N1: " + w.CONSTR + " CORRIDO"]); Ja(B, 5, Da + 9, ["CANALETA J, LADO BAIXO", "PARA A LAJE"]); Ja(B, la + 12, 12, ["PAREDE DE BAIXO"]);
Ha.p = function (Ka, La) { return [Ka, La]; }; Q(Ha, ba + da - 54, ca + 8, ca + ea - 4, Ia);
}
function W(ba, ca, da) {
var ea = [{ t: "POS.", w: 14 }, { t: "FERRO", w: 24 }, { t: "FORMA", w: 48 }, { t: "MEDIDA", w: 46 }, { t: "ONDE", w: da - 8 - 132 }], fa = 17, ga = String(F);
var ha = [["N1", w.CONSTR, "", "CORRIDO", "TODA A CINTA"], ["N2", "2Ø8", "", ga + " + " + ga, "2 EM CADA CANTO"], ["N3", "2Ø8", "", ga + " + " + ga, "2 EM CADA ENCONTRO EM T"], ["N4", I, "", "ESPERA " + H, G.n + " POR PONTO DE GRAUTE"]];
x.tabela(ba + 4, ca, ea, ha, { fs: 2.5, fsc: 2.5, hl: fa }); var ia = 2.5 * 1.3 + 2.4, ja = ba + 4 + 14 + 24, ka = function (ma) { return ca + ia + (ma + 0.5) * fa; };
function la(ma, na, oa, pa, qa) { w.ferro(x, ma, na, oa, pa, 0.7, qa || g); }
la(ja + 5, ka(0) - 1, ja + 30, ka(0) - 1); la(ja + 18, ka(0) + 1, ja + 43, ka(0) + 1); x.cota(ja + 18, ka(0) + 1, ja + 30, ka(0) + 1, -3.5, ga);
[1, 2].forEach(function (ma) { la(ja + 12, ka(ma) - 5.5, ja + 36, ka(ma) - 5.5, f); la(ja + 12, ka(ma) - 5.5, ja + 12, ka(ma) + 6, f); x.texto(ja + 25, ka(ma) - 1.8, ga, 2.5, { al: "C" }); x.texto(ja + 14, ka(ma) + 4.5, ga, 2.5, {}); });
la(ja + 12, ka(3) + 6.5, ja + 12, ka(3) - 3); la(ja + 13.6, ka(3) + 2, ja + 13.6, ka(3) - 7); x.cota(ja + 13.6, ka(3) + 2, ja + 13.6, ka(3) - 3, -4, String(H));
return ca + ia + 4 * fa;
}
var X, Y, Z, _, $ = "Dobra do Ø8: pino de " + e(5 * n / 10) + " cm; ponta reta nunca menor que " + e(Math.ceil(8 * n / 5) * 0.5) + " cm (NBR 6118:2014, 9.4.2.3).";
var aa = [
["PAREDE DE BORDA: CANALETA J, LAJE E PAREDE DE CIMA (CORTE)", function (ba, ca, da, ea) { X = T(ba, ca, da, ea, true); return X; }, ["Corte no ponto de graute. A aba alta da J é a forma da laje pelo lado de fora.", "A laje é concretada por cima da cinta, com o ferro dela já dentro da canaleta. Bitola, passo e comprimento do ferro da laje: projeto da laje.", "No último pavimento a espera não sobe: dobra dentro da cinta."].concat(D.j ? [] : [D.semJ ? "ATENÇÃO: não há canaleta J que feche a altura da laje deste projeto. Medidas de exemplo: conferir o arremate." : "SEM PAREDE DE BORDA COM LAJE NO MODELO: medidas de exemplo."])],
["PAREDE INTERNA: CANALETA U E LAJE DOS DOIS LADOS (CORTE)", function (ba, ca, da, ea) { Y = T(ba, ca, da, ea, false); return Y; }, ["Corte no ponto de graute. Encher a canaleta até a borda antes de apoiar a laje.", "Laje de vigota: a ponta da vigota e o ferro dela entram na cinta; capa e ferro de cima passam por cima da parede."]],
["JUNÇÃO EM PERSPECTIVA", function (ba, ca, da, ea) { V(ba, ca, da, ea); return 0; }, ["Cada camada foi recuada para mostrar a de dentro: bloco, canaleta J, N1, graute, ferro da laje, laje, espera e parede de cima."]],
["CANTO DA CINTA (PLANTA)", function (ba, ca, da, ea) { Z = U(ba, ca, da, ea, false); return Z; }, ["Barra da face de dentro dobra na face de fora da outra parede. Nunca dobrar pelo canto de dentro.", $]],
["ENCONTRO EM T DA CINTA (PLANTA)", function (ba, ca, da, ea) { _ = U(ba, ca, da, ea, true); return _; }, ["As duas barras da parede que chega vão até a face oposta e dobram uma para cada lado.", "A cinta da parede que passa não é interrompida."]],
["LISTA DOS FERROS E ORDEM DO SERVIÇO", function (ba, ca, da, ea) {
var fa = W(ba, ca + 3, da) + 5; ["1. Assentar a última fiada em canaleta (J na borda, U por dentro) e abrir o fundo nos pontos de graute.", "2. Abrir as abas nos cantos e encontros e fechar as pontas com forma de madeira.", "3. Pôr o N1, com as emendas das duas barras desencontradas, e depois N2 e N3.", "4. Pôr o N4 no furo, com a espera para o pavimento de cima.", "5. Limpar, molhar e encher de graute os furos e a canaleta, até a altura em que a laje apoia.", "6. Montar a laje escorada, com o ferro dela dentro da canaleta, e concretar.", "7. Marcar a 1ª fiada de cima com a boca de visita em cada espera."].forEach(function (ha) { fa += x.textos(ba + 4, fa, [ha], 2.5, { wmax: da - 8, recuo: 3 }) + 0.8; });
var ga = 0; v.d.pavs.forEach(function (ha) { if (ha.bloco && ha.bloco.fgk) ga = ga ? Math.min(ga, ha.bloco.fgk) : ha.bloco.fgk; });
fa += 2; ["Emenda = " + e(p(v.d)) + " Ø" + (ga ? ", para graute de " + e(ga) + " MPa" : "") + ", arredondada para cima (Ø8: " + F + " cm; Ø" + e(G.fi) + ": " + H + " cm). Conferir no exemplar da NBR 16868-1:2020.", "Barra com outra bitola na planta: emenda na mesma proporção."].forEach(function (ha) { fa += x.textos(ba + 4, fa, [{ t: ha, cor: g }], 2.5, { wmax: da - 8 }) + 0.8; }); return 0; }, []]
];
aa.forEach(function (ba, ca) {
var da = y.x + 2 + (ca % L) * (N + M), ea = O[ca < L ? 0 : 1], fa = y.y + 16 + (ca < L ? 0 : O[0] + M), ga = 0; x.ret(da, fa, N, ea, "MET-FINA"); x.circ(da + 6, fa + 6, 3.6, "MET-SECUNDARIO"); x.texto(da + 6, fa + 6, String(ca + 1), 3, { al: "C", meio: true });
ba[2].forEach(function (ka) { ga += c().quebrar(ka, 2.5, N - 8).length * 2.5 * 1.45 + 0.6; });
var ha = ba[1](da, fa + 13, N, ea - 13 - ga - 5), ia = c().quebrar(ba[0] + (ha ? " - 1:" + e(ha) : ""), 3, N - 16); ia.forEach(function (ka, la) { x.texto(da + 12, fa + 7 + la * 4.2, ka, 3, { peso: 0.2 }); });
var ja = fa + ea - 2.5 - ga; ba[2].forEach(function (ka) { ja += x.textos(da + 4, ja, [/^(ATEN|SEM PAREDE)/.test(ka) ? { t: ka, cor: g } : ka], 2.5, { wmax: N - 8 }) + 0.6; });
});
return { escala: "INDICADA" };
}
var u = { folha: t, emenda: q, fator: p, acoCinta: r, FI_CINTA: n };
a.AlvDetLaje = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
