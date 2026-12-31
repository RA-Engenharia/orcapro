/*RA:722ad2e287ebd2830a5432dbe6313de5:d4fee1213e4a5c9811f30b2e5d220da0*/
(function (a) {
"use strict";
function b(z, A) { if (a[z]) return a[z]; if (typeof require === "function") { try { return require(A); } catch (B) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("BimTerreno", "./bimterreno.js"); }
function f() { return b("InfEixo", "./infeixo.js"); }
function g() { return b("InfEixoPerfil", "./infeixoperfil.js"); }
function h(z) { return Array.isArray(z) ? z : []; }
function i(z) { return z == null ? "" : String(z); }
function j(z) { return typeof z === "number" && isFinite(z); }
function k(z) { return j(z) ? String(Math.round(z * 1000) / 1000) : "NaN"; }
function l(z) { return i(z).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function m(z, A) { return z != null && j(Number(z)) ? (Math.round(Number(z) * Math.pow(10, A)) / Math.pow(10, A)).toFixed(A).replace(".", ",") : "—"; }
function n(z) { return ("0" + z).slice(-2); }
function o() { var z = new Date(); return n(z.getDate()) + "/" + n(z.getMonth() + 1) + "/" + z.getFullYear(); }
var p = "#c00000";
var q = [10, 20, 25, 50, 75, 100, 125, 150, 200, 250, 500, 1000];
function r(z, A) {
var B = b("InfTerraPranchas", "./infterrapranchas.js");
if (B && B.recortar) return B.recortar(z, A);
return [z];
}
function s(z, A, B, C) {
var D = C * A / 1000, E = z.def.estacaInicial, F = z.sFim, G = F - E, H = [];
if (G <= D) return [{ a: E, b: F, W: D }];
var I = D - B, J = 0;
while (true) {
var K = E + J * I, L = Math.min(F, K + D);
H.push({ a: K, b: L, W: D });
if (L >= F - 1e-9) break;
J++;
}
return H;
}
function t(z, A, B, C) {
var D = [], E;
for (E = A; E <= B + 1e-9; E += C) D.push(Math.min(E, B));
z.notaveis.forEach(function (F) { if (F.s > A && F.s < B) D.push(F.s); });
D.sort(function (F, G) { return F - G; });
return D.filter(function (F, G) { return G === 0 || F - D[G - 1] > 1e-9; });
}
function u(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = z.d, F = E.A, G = E.G, H = E.S, I = f(), J = g(), K = e(), L = D.area, M = z.w, N = z.ordem, O = z.nF, P = z.opcoes;
var Q = z.escH, R = 1000 / Q;
var S = 30, T = L.x + S + 2, U = L.w - S - 2 - 6, V = M.a, W = M.b, X = z.ov;
function Y(jb) { return T + (jb - V) * R; }
function Z(jb, kb, lb, mb, nb, ob) { var pb = [Math.max(mb[0], nb[0] + 1), Math.max(mb[1], nb[1] + 1), Math.min(mb[2], nb[2] - 1), Math.min(mb[3], nb[3] - 1)]; return A.textoLivre([Math.min(Math.max(jb[0], pb[0]), pb[2]), Math.min(Math.max(jb[1], pb[1]), pb[3])], kb, lb, pb, ob); }
A.texto(L.x + 4, L.y + 8, "PLANTA E PERFIL DO EIXO " + i(E.nome || F.def.nome || "").toUpperCase() + " — FOLHA " + n(N + 1) + " DE " + n(O), C.titulo, { peso: 0.3 });
var _ = L.y + 22, $ = 188, aa = _ + $ / 2;
var ba = I.polilinha(F, 1), ca = I.coordenada(F, V, 0), da = I.coordenada(F, W, 0);
var ea = da.x - ca.x, fa = da.z - ca.z, ga = Math.sqrt(ea * ea + fa * fa) || 1, ha = ea / ga, ia = fa / ga, ja = -ia, ka = ha;
var la = (ca.x + da.x) / 2, ma = (ca.z + da.z) / 2;
var na = Infinity, oa = -Infinity;
ba.forEach(function (jb) { if (jb.s >= V - 1e-9 && jb.s <= W + 1e-9) { var kb = (jb.x - la) * ja + (jb.z - ma) * ka; if (kb < na) na = kb; if (kb > oa) oa = kb; } });
var pa = (na + oa) / 2;
if ((oa - na) * R > $ - 16) z.avisos.push("Folha " + n(N + 1) + ": o eixo se afasta " + m(oa - na, 0) + " m da corda na planta e passa da faixa de " + m($, 0) + " mm na escala 1:" + Q + ": a planta corta o eixo (usar escala menor ou mais folhas).");
function qa(jb, kb) { return (jb - la) * ha + (kb - ma) * ia; }
function ra(jb, kb) { return (jb - la) * ja + (kb - ma) * ka; }
var sa = T + (W - V) / 2 * R;
function ta(jb, kb) { return [sa + qa(jb, kb) * R, aa + (ra(jb, kb) - pa) * R]; }
var ua = [T, _, T + U, _ + $];
A.ret(T, _, U, $, "MET-TABELA");
if (H && H.ok && K && K.curvas) {
var va = P.passoCurvas > 0 ? P.passoCurvas : Math.max(0.5, Math.round((H.zmax - H.zmin) / 25 * 2) / 2 || 1);
z.passoCurvas = va;
K.curvas(H, va).forEach(function (jb) {
var kb = jb.pts.map(function (lb) { return ta(lb[0], lb[1]); });
r(kb, ua).forEach(function (lb) { A.poli(lb, jb.mestra ? "MET-CONTEXTO" : "MET-HACHURA", false); });
});
}
var wa = ba.filter(function (jb) { return jb.s >= V - 1.5 && jb.s <= W + 1.5; });
r(wa.map(function (jb) { return ta(jb.x, jb.z); }), ua).forEach(function (jb) { A.poli(jb, "MET-PRINCIPAL", false); });
if (E.via && E.via.ok) {
[-1, 1].forEach(function (jb) {
var kb = [];
for (var lb = Math.max(V, F.def.estacaInicial); lb <= Math.min(W, F.sFim) + 1e-9; lb += 2) { var mb = E.via.secaoNoEixo(Math.min(lb, W)), nb = jb < 0 ? mb.bordaE : mb.bordaD; kb.push(ta(nb.x, nb.z)); }
r(kb, ua).forEach(function (ob) { A.poli(ob, "MET-SECUNDARIO", false); });
});
}
I.estacas(F, F.estaca, false).forEach(function (jb) {
if (jb.s < V - 1e-9 || jb.s > W + 1e-9) return;
var kb = I.coordenada(F, jb.s, 0), lb = ta(kb.x, kb.z), mb = Math.round(jb.s / F.estaca), nb = mb % 5 === 0, ob = nb ? 3.4 : 1.8;
var pb = I.coordenada(F, jb.s, 1), qb = ta(pb.x, pb.z), rb = qb[0] - lb[0], sb = qb[1] - lb[1], tb = Math.sqrt(rb * rb + sb * sb) || 1; rb /= tb; sb /= tb;
if (lb[0] < ua[0] + 0.5 || lb[0] > ua[2] - 0.5 || lb[1] < ua[1] + 0.5 || lb[1] > ua[3] - 0.5) return;
A.linha(lb[0] - rb * ob, lb[1] - sb * ob, lb[0] + rb * ob, lb[1] + sb * ob, "MET-EIXO");
if (nb) {
var ub = [lb[0] - rb * (ob + 5), lb[1] - sb * (ob + 5)];
Z(ub, I.estacaTxt(jb.s, F.estaca), C.nota * 0.9, [ub[0] - 16, ub[1] - 8, ub[0] + 16, ub[1] + 8], ua, { passo: 0.6 });
}
});
F.pis.forEach(function (jb, kb) {
if (kb + 1 >= F.pis.length) return;
var lb = F.pis[kb + 1], mb = ta(jb.x, jb.z), nb = ta(lb.x, lb.z);
r([mb, nb], ua).forEach(function (ob) { A.poli(ob, "MET-OCULTA", false); });
});
F.pis.forEach(function (jb, kb) {
var lb = ta(jb.x, jb.z);
if (lb[0] < ua[0] + 2 || lb[0] > ua[2] - 2 || lb[1] < ua[1] + 2 || lb[1] > ua[3] - 2) return;
A.circ(lb[0], lb[1], 1.2, "MET-EIXO");
var mb = F.curvas.filter(function (wb) { return wb.pi === kb && wb.tem; })[0];
var nb = "PI" + kb + (mb ? "  R=" + m(mb.r, 2) + (mb.ls > 0 ? "  Ls=" + m(mb.ls, 2) : "") + "  AC=" + I.azTxt(mb.ac, 0) + " " + mb.sentido : "");
if (mb && mb.centro) {
var ob = ta(mb.centro[0], mb.centro[1]), pb = lb[0] - ob[0], qb = lb[1] - ob[1], rb = Math.sqrt(pb * pb + qb * qb) || 1; pb /= rb; qb /= rb;
var sb = nb.length * C.nota * 0.62, tb = C.nota * 1.2, ub = 6 + Math.abs(pb) * sb / 2 + Math.abs(qb) * tb / 2;
var vb = [lb[0] + pb * ub, lb[1] + qb * ub];
A.linha(lb[0] + pb * 1.6, lb[1] + qb * 1.6, lb[0] + pb * 5, lb[1] + qb * 5, "MET-OCULTA");
Z(vb, nb, C.nota, [vb[0] - sb / 2 - 6, vb[1] - tb / 2 - 6, vb[0] + sb / 2 + 6, vb[1] + tb / 2 + 6], ua, { passo: 0.7 });
} else Z([lb[0], lb[1] + 10], nb, C.nota, [lb[0] - 50, lb[1] + 3, lb[0] + 50, lb[1] + 40], ua, { passo: 0.7 });
});
F.notaveis.forEach(function (jb) {
if (jb.tipo === "INICIO" || jb.tipo === "FIM" || jb.s < V - 1e-9 || jb.s > W + 1e-9) return;
var kb = ta(jb.x, jb.z);
if (kb[0] < ua[0] + 1 || kb[0] > ua[2] - 1 || kb[1] < ua[1] + 1 || kb[1] > ua[3] - 1) return;
A.ponto(kb[0], kb[1], 0.8, "#000");
Z([kb[0], kb[1] - 7], jb.rotulo + "  " + jb.estaca, C.nota * 0.9, [kb[0] - 40, kb[1] - 30, kb[0] + 40, kb[1] - 2], ua, { passo: 0.6 });
});
var xa = T + U - 14, ya = _ + 26, za = -ia, Aa = -ha;
A.linha(xa, ya, xa + za * 12, ya + Aa * 12, "MET-PRINCIPAL");
A.cheio([[xa + za * 14, ya + Aa * 14], [xa + za * 9 - Aa * 2, ya + Aa * 9 + za * 2], [xa + za * 9 + Aa * 2, ya + Aa * 9 - za * 2]], "#000");
A.texto(xa + za * 18, ya + Aa * 18, "N", C.cota, { al: "C", meio: true });
A.texto(T + 2, _ - 1.2, "PLANTA  ·  CURVAS DE NÍVEL A CADA " + m(z.passoCurvas || 0, 2) + " m  ·  A CORDA DA FOLHA FICA NA HORIZONTAL", C.nota * 0.9);
var Ba = _ + $ + 14, Ca = 142, Da = Ba + Ca;
var Ea = E.perfil, Fa = Ea && Ea.ok ? Ea.pontos.filter(function (jb) { return jb.s >= V - 1e-9 && jb.s <= W + 1e-9; }) : [];
var Ga = t(G, V, W, 2), Ha = Infinity, Ia = -Infinity;
function Ja(jb) { if (jb == null) return; if (jb < Ha) Ha = jb; if (jb > Ia) Ia = jb; }
Fa.forEach(function (jb) { Ja(jb.y); }); Ga.forEach(function (jb) { Ja(J.cota(G, jb)); });
if (!isFinite(Ha)) { Ha = 0; Ia = 1; }
var Ka = Math.floor(Ha - 0.5), La = Math.max(Ia - Ka + 0.8, 1), Ma = q[q.length - 1], Na;
for (Na = 0; Na < q.length; Na++) if (q[Na] >= z.escVpedida && La * 1000 / q[Na] <= Ca - 10) { Ma = q[Na]; break; }
var Oa = 1000 / Ma;
z.escVs.push("1:" + Ma);
function Pa(jb) { return Da - 4 - (jb - Ka) * Oa; }
A.ret(T, Ba, U, Ca, "MET-TABELA");
A.texto(T + 2, Ba - 1.2, "PERFIL LONGITUDINAL  ·  H 1:" + Q + "  V 1:" + Ma + "  (EXAGERO " + m(Q / Ma, 1) + " x)  ·  COTA DE REFERÊNCIA " + m(Ka, 2) + " m", C.nota * 0.9);
A.texto(L.x + 4, L.y + 8 + C.escala * 1.5, "ESTACAS " + I.estacaTxt(V, F.estaca) + " A " + I.estacaTxt(W, F.estaca) + "   ·   ESCALA H 1:" + Q + "   V 1:" + Ma + "   (EXAGERO VERTICAL " + m(Q / Ma, 1) + " x)   ·   ESTACAS DE " + m(F.estaca, 0) + " m   ·   COTAS EM METROS", C.escala);
var Qa = Oa >= 7 ? 1 : (Oa >= 3.5 ? 2 : 5);
for (var Ra = Math.ceil(Ka / Qa) * Qa; Ra <= Ia + 0.8 + 1e-9; Ra += Qa) {
if (Pa(Ra) < Ba + 2) break;
A.linha(T - 1.6, Pa(Ra), T, Pa(Ra), "MET-COTA"); A.linha(T, Pa(Ra), T + U, Pa(Ra), "MET-HACHURA");
A.texto(T - 2.4, Pa(Ra), m(Ra, 2), C.nota * 0.85, { al: "D", meio: true });
}
var Sa = [T, Ba, T + U, Da];
var Ta = [], Ua = 0;
function Va() { if (Ta.length > 1) A.poli(Ta, "MET-OCULTA", false); Ta = []; }
Fa.forEach(function (jb) { if (jb.y == null) { Va(); Ua++; } else Ta.push([Y(jb.s), Pa(jb.y)]); });
Va();
r(Ga.map(function (jb) { return [Y(jb), Pa(J.cota(G, jb))]; }), [T, Ba, T + U, Da]).forEach(function (jb) { A.poli(jb, "MET-PRINCIPAL", false); });
G.notaveis.forEach(function (jb) {
if (jb.s < V - 1e-9 || jb.s > W + 1e-9) return;
var kb = Y(jb.s), lb = Pa(jb.y);
if (jb.tipo === "PIV") { A.linha(kb, lb - 3, kb, lb + 3, "MET-EIXO"); A.circ(kb, lb, 1.1, "MET-EIXO"); Z([kb, lb - 9], jb.rotulo + "  " + I.estacaTxt(jb.s, F.estaca) + "  COTA " + m(jb.y, 3), C.nota * 0.9, [kb - 60, lb - 40, kb + 60, lb - 3], Sa, { passo: 0.6 }); }
else if (jb.tipo === "PCV" || jb.tipo === "PTV") { A.linha(kb, lb - 1.8, kb, lb + 1.8, "MET-EIXO"); Z([kb, lb + 8], jb.rotulo, C.nota * 0.85, [kb - 14, lb + 2, kb + 14, lb + 24], Sa, { passo: 0.5 }); }
else { A.ponto(kb, lb, 0.8, "#000"); Z([kb, lb - 8], jb.rotulo + " " + m(jb.y, 3), C.nota * 0.85, [kb - 30, lb - 24, kb + 30, lb - 2], Sa, { passo: 0.5 }); }
});
G.segmentos.forEach(function (jb) {
if (jb.tipo !== "rampa" || jb.s1 < V || jb.s0 > W) return;
var kb = Math.max(V, jb.s0), lb = Math.min(W, jb.s1), mb = (kb + lb) / 2, nb = Y(mb), ob = Pa(J.cota(G, mb));
if ((lb - kb) * R < 28) return;
Z([nb, ob + 9], m(jb.g0 * 100, 3) + " %", C.nota * 0.9, [nb - 30, ob + 3, nb + 30, ob + 30], Sa, { passo: 0.6 });
});
var Wa = Da + 3, Xa = 5.4;
var Ya = [["ESTACA", null], ["COTA TERRENO", null], ["COTA GREIDE", null], ["COTA VERMELHA", p]];
Ya.forEach(function (jb, kb) { A.ret(T - S, Wa + kb * Xa, S, Xa, "MET-TABELA"); A.ret(T, Wa + kb * Xa, U, Xa, "MET-TABELA"); A.texto(T - S + 1.2, Wa + kb * Xa + Xa / 2, jb[0], C.nota * 0.85, { meio: true }); });
var Za = I.estacas(F, F.estaca, false).filter(function (jb) { return jb.s >= V - 1e-9 && jb.s <= W + 1e-9; });
var _a = c().largTexto("000,00", C.nota * 0.85), $a = F.estaca * R, ab = Math.max(1, Math.ceil((_a + 1.6) / $a));
Za.forEach(function (jb, kb) {
var lb = Y(jb.s); A.linha(lb, Da, lb, Da + 3, "MET-COTA"); A.linha(lb, Wa, lb, Wa + 4 * Xa, "MET-TABELA");
var mb = Math.round(jb.s / F.estaca);
if (mb % ab !== 0) return;
var nb = J.cotaTerreno(Ea, jb.s), ob = J.cota(G, jb.s), pb = nb != null ? ob - nb : null;
var qb = [jb.estaca.replace(/\+0,00$/, ""), nb != null ? m(nb, 2) : "—", m(ob, 2), pb != null ? (pb >= 0 ? "+" : "-") + m(Math.abs(pb), 2) : "—"];
qb.forEach(function (rb, sb) { A.texto(lb, Wa + sb * Xa + Xa / 2, rb, C.nota * 0.85, { al: "C", meio: true, cor: sb === 3 ? p : undefined }); });
});
function bb(jb, kb, lb) {
var mb = Y(jb);
A.linha(mb, _ - 2, mb, Wa + 4 * Xa + 2, "MET-OCULTA");
A.texto(mb + (lb > 0 ? -2 : 2), _ + $ + 6.5, kb, C.nota * 0.85, { al: lb > 0 ? "D" : "E" });
}
if (N < O - 1) bb(W - X / 2, "EMENDA - VER FOLHA " + n(N + 2) + " (ESTACA " + I.estacaTxt(W - X / 2, F.estaca) + ")", 1);
if (N > 0) bb(V + X / 2, "EMENDA - VER FOLHA " + n(N) + " (ESTACA " + I.estacaTxt(V + X / 2, F.estaca) + ")", -1);
var cb = Wa + 4 * Xa + 7;
A.texto(T - S, cb + C.nota * 0.6, "QUADRO DE CURVAS DESTA FOLHA", C.nota * 1.1, { peso: 0.25 }); cb += C.nota * 1.6;
var db = I.tabelaCurvas(F).filter(function (jb) { return jb.st >= V && jb.ts <= W; });
var eb = [{ t: "CURVA", w: 18 }, { t: "ESTACA PI", w: 26 }, { t: "AC", w: 30 }, { t: "SENT.", w: 14 }, { t: "R (m)", w: 22 }, { t: "Ls (m)", w: 20 }, { t: "Tt (m)", w: 24 }, { t: "Dc (m)", w: 24 }, { t: "E (m)", w: 20 }, { t: "TS / PC", w: 30 }, { t: "SC", w: 28 }, { t: "CS", w: 28 }, { t: "ST / PT", w: 30 }];
var fb = db.map(function (jb) { return ["C" + jb.n, jb.estacaPITxt, jb.acTxt, jb.sentido, m(jb.r, 2), jb.ls > 0 ? m(jb.ls, 2) : "—", m(jb.tt, 3), m(jb.dc, 3), m(jb.e, 3), jb.estacaTS, jb.estacaSC || "—", jb.estacaCS || "—", jb.estacaST]; });
var gb = Math.floor((L.y + L.h - 2 - cb - 8) / 4.8) - 1;
if (!fb.length) fb = [["—", "SEM CURVA NESTA FOLHA", "", "", "", "", "", "", "", "", "", "", ""]];
var hb = Math.max(0, fb.length - Math.max(1, gb));
if (hb) fb = fb.slice(0, Math.max(1, gb));
var ib = A.tabela(T - S, cb, eb, fb, { fs: C.nota * 0.9, fsc: C.nota * 0.9, hl: 4.8 });
if (hb) A.texto(T - S + ib.w + 3, cb + 6, "+ " + hb + " CURVA(S): VER A FOLHA DE QUADROS", C.nota * 0.85, { cor: p });
z.gaps = Ua;
return { escala: "H 1:" + Q + " V 1:" + Ma };
}
function v(z) {
var A = z.D, B = z.E, C = B.T, D = z.geo, E = z.d, F = E.A, G = E.G, H = f(), I = D.area, J = I.y + 10;
A.texto(I.x + 4, J, "QUADROS DO EIXO " + i(E.nome || F.def.nome || "").toUpperCase() + " — CURVAS HORIZONTAIS, GREIDE E SUPERELEVAÇÃO", C.titulo, { peso: 0.3 }); J += 8;
A.texto(I.x + 4, J + C.quadro * 0.76, "CURVAS HORIZONTAIS", C.quadro, { peso: 0.28 }); J += C.quadro * 1.8;
var K = H.tabelaCurvas(F);
var L = [{ t: "CURVA", w: 17 }, { t: "PI", w: 12 }, { t: "ESTACA PI", w: 25 }, { t: "TIPO", w: 22 }, { t: "SENT.", w: 13 }, { t: "AC", w: 28 }, { t: "R (m)", w: 17 }, { t: "Ls (m)", w: 16 }, { t: ["θs", "(graus)"], w: 19 }, { t: "Xs (m)", w: 17 }, { t: "Ys (m)", w: 16 }, { t: "p (m)", w: 14 }, { t: "q (m)", w: 16 }, { t: "Tt (m)", w: 17 }, { t: "Dc (m)", w: 17 }, { t: "E (m)", w: 15 }, { t: "TS / PC", w: 24 }, { t: "SC", w: 22 }, { t: "CS", w: 22 }, { t: "ST / PT", w: 24 }];
var M = K.map(function ($) { return ["C" + $.n, $.pi, $.estacaPITxt, $.tipo === "espiral" ? "TRANSIÇÃO" : "CIRCULAR", $.sentido, $.acTxt, m($.r, 2), $.ls > 0 ? m($.ls, 2) : "—", m($.thetaGraus, 4), m($.xs, 3), m($.ys, 3), m($.p, 3), m($.q, 3), m($.tt, 3), m($.dc, 3), m($.e, 3), $.estacaTS, $.estacaSC || "—", $.estacaCS || "—", $.estacaST]; });
if (!M.length) M = [["—", "", "O EIXO NÃO TEM CURVA", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]];
var N = A.tabela(I.x + 4, J, L, M.slice(0, 14), { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 }); J += N.h + 8;
A.texto(I.x + 4, J + C.quadro * 0.76, "TANGENTES", C.quadro, { peso: 0.28 });
var O = I.x + 4 + 170 + 14;
A.texto(O, J + C.quadro * 0.76, "GREIDE: PIVs E RAMPAS", C.quadro, { peso: 0.28 }); J += C.quadro * 1.8;
var P = [{ t: "DE", w: 14 }, { t: "A", w: 14 }, { t: "PI-PI (m)", w: 24 }, { t: "LIVRE (m)", w: 24 }, { t: "AZIMUTE", w: 30 }, { t: "RUMO", w: 36 }];
var Q = F.tangentes.slice(0, 14).map(function ($) { return ["PI" + $.de, "PI" + $.ate, m($.comprimentoPI, 3), m($.livre, 3), $.azTxt, $.rumo]; });
var R = A.tabela(I.x + 4, J, P, Q, { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 });
var S = [{ t: "PIV", w: 14 }, { t: "ESTACA", w: 28 }, { t: "COTA (m)", w: 24 }, { t: "RAMPA SEGUINTE (%)", w: 38 }, { t: "L (m)", w: 18 }, { t: "K (m/%)", w: 20 }];
var T = G.def.pivs.map(function ($, aa) { var ba = G.curvas.filter(function (da) { return da.piv === aa && da.tem; })[0], ca = G.rampas[aa]; return [String(aa), H.estacaTxt($.s, F.estaca), m($.y, 3), ca ? m(ca.pct, 3) : "—", ba ? m(ba.l, 2) : "—", ba ? m(ba.k, 2) : "—"]; });
var U = A.tabela(O, J, S, T.slice(0, 14), { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 });
J += Math.max(R.h, U.h) + 8;
var V = G.curvas.filter(function ($) { return $.tem; });
A.texto(I.x + 4, J + C.quadro * 0.76, "CURVAS VERTICAIS", C.quadro, { peso: 0.28 }); J += C.quadro * 1.8;
var W = [{ t: "PIV", w: 14 }, { t: "TIPO", w: 22 }, { t: "A (%)", w: 20 }, { t: "L (m)", w: 18 }, { t: "K (m/%)", w: 18 }, { t: "PCV", w: 28 }, { t: "COTA PCV", w: 24 }, { t: "PTV", w: 28 }, { t: "COTA PTV", w: 24 }, { t: "FLECHA (m)", w: 22 }, { t: "MÁX / MÍN", w: 60 }];
var X = V.map(function ($) { return [String($.piv), $.tipo.toUpperCase(), m($.Apct, 3), m($.l, 2), m($.k, 2), H.estacaTxt($.pcv, F.estaca), m($.yPCV, 3), H.estacaTxt($.ptv, F.estaca), m($.yPTV, 3), m($.flecha, 3), $.sExt != null ? $.extremo.toUpperCase() + " " + H.estacaTxt($.sExt, F.estaca) + " COTA " + m($.yExt, 3) : "—"]; });
if (!X.length) X = [["—", "SEM CURVA VERTICAL", "", "", "", "", "", "", "", "", ""]];
var Y = A.tabela(I.x + 4, J, W, X.slice(0, 8), { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 }); J += Y.h + 8;
if (E.via && E.via.ok) {
A.texto(I.x + 4, J + C.quadro * 0.76, "SUPERELEVAÇÃO (GIRO EM TORNO DO EIXO; CAIMENTO NORMAL " + m(E.via.secao.caimento * 100, 2) + " %)", C.quadro, { peso: 0.28 }); J += C.quadro * 1.8;
var Z = [{ t: "PI", w: 14 }, { t: "TIPO", w: 24 }, { t: "e (%)", w: 18 }, { t: "LT (m)", w: 18 }, { t: "INÍCIO DA TRANSIÇÃO", w: 40 }, { t: "FIM (e CHEIA)", w: 34 }, { t: "INÍCIO DA SAÍDA", w: 34 }, { t: "FIM DA SAÍDA", w: 34 }, { t: "SUPERLARG. (m)", w: 28 }];
var _ = E.via.diagramas.map(function ($) { return ["PI" + $.pi, $.tipo === "espiral" ? "TRANSIÇÃO" : "CIRCULAR", m($.e * 100, 2), m($.lt, 2), H.estacaTxt($.in0, F.estaca), H.estacaTxt($.in1, F.estaca), H.estacaTxt($.out0, F.estaca), H.estacaTxt($.out1, F.estaca), m($.sl, 2)]; });
if (!_.length) _ = [["—", "NENHUMA CURVA COM SUPERELEVAÇÃO INFORMADA", "", "", "", "", "", "", ""]];
A.tabela(I.x + 4, J, Z, _.slice(0, 8), { fs: C.nota * 0.85, fsc: C.nota * 0.85, hl: 4.8 });
}
return { escala: "—" };
}
function w(z, A, B) {
var C = z.A, D = z.G, E = [], F = C.def.anguloNorte, G = f();
h(C.pendencias).concat(h(D.pendencias), z.via ? h(z.via.pendencias) : [], h(z.pendencias)).forEach(function (I) { E.push({ t: I, cor: p }); });
h(C.avisos).concat(z.via ? h(z.via.avisos) : [], h(D.avisos), h(B.avisos)).forEach(function (I) { E.push({ t: I, cor: p }); });
var H = []; B.escVs.forEach(function (I) { if (H.indexOf(I) < 0) H.push(I); });
return [
{ titulo: "NOTAS GERAIS", numerar: true, itens: [
"Estaqueamento contínuo de " + m(C.estaca, 0) + " em " + m(C.estaca, 0) + " m, a partir da estaca " + G.estacaTxt(C.def.estacaInicial, C.estaca) + ". Rótulo a cada 100 m na planta.",
"Azimutes a partir do norte do projeto" + (F ? ", somados " + m(F, 4) + " graus ao norte verdadeiro" : "") + ", no sentido horário. Afastamentos positivos à direita do estaqueamento.",
"Curvas com transição em clotoide simétrica: θs = Ls/2R; Xs e Ys pela série de Fresnel; p = Ys - R(1 - cos θs); q = Xs - R sen θs; Tt = q + (R + p) tg(AC/2); E = (R + p)/cos(AC/2) - R. Curva circular simples: Ls = 0.",
"Terreno: superfície triangulada do levantamento; cota em cada estaca e em cada cruzamento do eixo com uma aresta da triangulação (interpolação exata nos trechos retos).",
"Cota vermelha = cota do greide - cota do terreno: positiva = aterro, negativa = corte. Curvas verticais parabólicas simétricas; rampas em %.",
"Escalas: horizontal 1:" + B.escH + "; vertical " + (H.length ? H.join(", ") : "indicada") + " (declarada em cada folha). Folhas com sobreposição de " + m(B.ov, 0) + " m e linha de emenda tracejada.",
"Todas as cotas e dimensões em metros." ] },
{ titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: E.length ? E : ["Sem pendências registradas."] }
];
}
function x(z, A) {
A = A || {};
var B = [], C = c(), D = d(), E = f(), F = g();
if (!C || !D || !D.carimboRA || !E || !F) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou do eixo não carregado."] };
if (!z || !z.A || !z.A.ok) return { ok: false, folhas: [], avisos: ["Sem eixo válido: não há pranchas de planta-perfil."] };
if (!z.G || !z.G.ok) return { ok: false, folhas: [], avisos: ["Sem greide válido: não há perfil para desenhar (crie o greide)."] };
var G = z.A, H = "A1", I = D.geometria(H, "paisagem", "RA"), J = C.estilo(A.padrao), K = C.Desenho;
var L = I.area.w - 30 - 2 - 6;
var M = A.escalaV > 0 ? Number(A.escalaV) : 100, N = A.escalaH > 0 ? Number(A.escalaH) : 0;
if (!(N > 0)) {
var O = E.polilinha(G, 2), P = O[O.length - 1].x - O[0].x, Q = O[O.length - 1].z - O[0].z, R = Math.sqrt(P * P + Q * Q) || 1, S = -Q / R, T = P / R, U = Infinity, V = -Infinity;
O.forEach(function (na) { var oa = (na.x - O[0].x) * S + (na.z - O[0].z) * T; if (oa < U) U = oa; if (oa > V) V = oa; });
var W = [100, 200, 250, 500, 750, 1000], X = G.sFim - G.def.estacaInicial;
N = W[W.length - 1];
for (var Y = 0; Y < W.length; Y++) if (X * 1000 / W[Y] <= L && (V - U) * 1000 / W[Y] <= 170) { N = W[Y]; break; }
}
var Z = A.sobreposicao != null && A.sobreposicao >= 0 ? Number(A.sobreposicao) : 30;
Z = Math.min(Z, L * N / 1000 / 3);
if (!z.perfil && z.S && z.S.ok) z.perfil = F.perfilTerreno(G, z.S);
if (!z.perfil || !z.perfil.ok) B.push("Sem terreno: a folha sai só com o greide (sem terreno, sem cota vermelha).");
var _ = s(G, N, Z, L), $ = _.length;
var aa = { escH: N, escVpedida: M, ov: Z, nF: $, avisos: B, escVs: [] };
var ba = _.map(function (na, oa) {
return { id: "pp" + (oa + 1), titulo: "PLANTA E PERFIL DO EIXO", fn: function (pa) { return u(Object.assign({}, aa, pa, { w: na, ordem: oa })); } };
});
ba.push({ id: "quadros", titulo: "QUADROS DO EIXO, GREIDE E SUPERELEVAÇÃO", fn: function (na) { return v(na); } });
var ca = i(A.codigo).trim() || "EIXO", da = (i(A.revisao).trim() || "R00").toUpperCase(), ea = i(A.data).trim() || o(), fa = da.replace(/^R/i, "") || "00";
var ga = A.empresa, ha = ga && typeof ga === "object" ? ga : null, ia = ba.length, ja = [];
ba.forEach(function (na, oa) {
var pa = new K(J, null), qa = { D: pa, E: J, geo: I, d: z, opcoes: A }, ra = {};
try { ra = na.fn(qa) || {}; } catch (sa) { B.push("Folha " + n(oa + 1) + " (" + na.titulo + "): " + (sa && sa.message ? sa.message : sa)); pa.texto(I.area.x + 10, I.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (sa && sa.message ? sa.message : sa), 3, { cor: p }); }
ja.push({ def: na, D: pa, escala: ra.escala || "INDICADA", rotulo: n(oa + 1) });
});
var ka = w(z, A, aa);
var la = D.normalizar({ id: "eixo", nome: "Eixo - planta e perfil", formato: H, orientacao: "paisagem", origem: "eixo",
carimbo: { modelo: "RA", empresa: ha ? "" : i(ga), responsavel: i(A.responsavel), registro: i(A.registro), titulo: i(A.tituloProfissional), obra: i(A.obra), proprietario: i(A.proprietario),
contratante: i(A.contratante), local: i(A.local), codigo: ca, data: ea, revisoes: [[fa, i(A.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO EIXO", ea]] },
folhas: ja.map(function (na, oa) { return { id: na.def.id, n: oa + 1, conteudo: na.def.titulo, escala: na.escala, numero: ca + " " + da }; }) });
var ma = [];
ja.forEach(function (na, oa) {
var pa = new K(J, null), qa = la.folhas[oa], ra = I.papel.w, sa = I.papel.h, ta = I.moldura;
pa.ret(ta.x, ta.y, ta.w, ta.h, "MET-MOLDURA");
if (!C.colunaNotas(pa, I, ka) && oa === 0) B.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
C.carimbo(pa, la, qa, I, ha, A.logo || null, na.rotulo + "/" + n(ia));
var ua = ca + "-EIX-" + na.rotulo;
var va = '<svg xmlns="http://www.w3.org/2000/svg" width="' + k(ra) + 'mm" height="' + k(sa) + 'mm" viewBox="0 0 ' + k(ra) + " " + k(sa) + '" font-family="' + C.FONTE + '" data-folha="' + na.def.id + '" data-numero="' + l(ua) + '">' +
"<title>" + l(ua + " - " + na.def.titulo + " - " + da) + "</title>" + '<rect x="0" y="0" width="' + k(ra) + '" height="' + k(sa) + '" fill="#fff"/>' + '<g data-corpo="1">' + na.D.svg() + "</g>" + pa.svg() + "</svg>";
ma.push({ id: na.def.id, rotulo: na.rotulo, numero: ua, titulo: na.def.titulo, formato: H, escala: na.escala, svg: va, caixas: na.D.tb.concat(pa.tb), area: I.area });
});
ma.forEach(function (na) { if (/NaN|undefined/.test(na.svg)) B.push("Folha " + na.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: ma, avisos: B, janelas: _, sobreposicao: Z };
}
var y = { VERSAO: 1, gerar: x, janelas: s };
a.InfEixoPranchas = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
