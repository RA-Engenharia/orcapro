/*RA:b74fe8d45b0e76b19de53ce84a7f3024:ff8680ecd90046d7801a239a06ed4d41*/
(function (a) {
"use strict";
function b(db, eb) { if (a[db]) return a[db]; if (typeof require === "function") { try { return require(eb); } catch (fb) {} } return null; }
function c(db, eb) { if (db == null || db === "") return eb; var fb = Number(db); return isFinite(fb) ? fb : eb; }
function d(db) { return Array.isArray(db) ? db : []; }
function e(db) { return Math.round(db * 1000) / 1000; }
function f(db, eb) { var fb = 0; db.forEach(function (gb) { fb += eb(gb); }); return fb; }
function g(db, eb) { var fb = 0; db.forEach(function (gb) { var hb = eb(gb); if (hb > fb) fb = hb; }); return fb; }
var h = {
norma: "ABNT NBR 16868-1:2020",
situacao: "valores conferidos no texto da NBR 16868-1:2020 em cópia de consulta. O responsável técnico confere no exemplar dele antes de assinar.",
exemplarLicenciado: false,
B: "Bastos, P. S. S. Alvenaria Estrutural. UNESP, Bauru, 2021"
};
var i = 2.0, j = 1.15, k = 3.0;
var l = { 1: { g: 1.35, q: 1.5 }, 2: { g: 1.4, q: 1.4 } }, m = 0.9;
var n = { residencial: 0.5, escritorio: 0.7, loja: 0.7, deposito: 0.8 }, o = 0.6;
var p = { concreto: 14, ceramico: 12, ceramico_macica: 14 }, q = 24;
var r = { residencial: 2.5, escritorio: 3, loja: 3, deposito: 3 }, s = 2;
var t = { residencial: 1.5, escritorio: 2.5, loja: 4.0, deposito: 7.5, cobertura: 1.0, revPiso: 1.0, revParede: 0.57, telhado: 0.7, concretoArmado: 25, vedacao: 14 };
var u = 1.20, v = 0.5;
function w(db) { return q * Math.max(0, db - 0.05) * 0.14 / u; }
function x(db) { return q * Math.max(0, db - 0.05) * 0.15; }
var y = 0.075, z = 0.15;
var A = 24, B = 30;
var C = [{ ate: 3.45, a: 0.10, lim: 1.0 }, { ate: 7.0, a: 0.15, lim: 1.4 }, { ate: 1e9, a: 0.35, lim: 1.7 }];
var D = [{ ate: 3.45, v: 0.10 }, { ate: 7.0, v: 0.20 }, { ate: 1e9, v: 0.25 }];
var E = { concreto: [7, 6, 12, 10], ceramico: [10, 8, 12, 10] };
var F = [
{ fbk: 3, fa: 4, fgk: 15, fpk: 2.4, fpkG: 4.8 }, { fbk: 4, fa: 4, fgk: 15, fpk: 3.2, fpkG: 6.4 }, { fbk: 6, fa: 6, fgk: 15, fpk: 4.5, fpkG: 7.9 },
{ fbk: 8, fa: 6, fgk: 20, fpk: 6.0, fpkG: 10.5 }, { fbk: 10, fa: 8, fgk: 20, fpk: 7.0, fpkG: 12.3 }, { fbk: 12, fa: 8, fgk: 25, fpk: 8.4, fpkG: 13.4 },
{ fbk: 14, fa: 12, fgk: 25, fpk: 9.8, fpkG: 15.7 }, { fbk: 16, fa: 12, fgk: 30, fpk: 10.4, fpkG: 16.6 }, { fbk: 18, fa: 14, fgk: 30, fpk: 11.7, fpkG: 18.7 },
{ fbk: 20, fa: 14, fgk: 35, fpk: 12.0, fpkG: 19.2 }, { fbk: 22, fa: 18, fgk: 35, fpk: 12.1, fpkG: 19.4 }, { fbk: 24, fa: 18, fgk: 40, fpk: 13.2, fpkG: 21.1 }];
var G = [
{ fbk: 4, fa: 4, fgk: 15, fpk: 2.0, fpkG: 3.2 }, { fbk: 6, fa: 6, fgk: 15, fpk: 3.0, fpkG: 4.8 }, { fbk: 8, fa: 6, fgk: 20, fpk: 4.0, fpkG: 6.4 },
{ fbk: 10, fa: 8, fgk: 25, fpk: 4.5, fpkG: 7.2 }, { fbk: 12, fa: 8, fgk: 25, fpk: 5.4, fpkG: 8.6 }];
var H = [
{ fbk: 10, fa: 8, fgk: 20, fpk: 6.0, fpkG: 9.6 }, { fbk: 14, fa: 12, fgk: 25, fpk: 8.4, fpkG: 13.4 }, { fbk: 18, fa: 15, fgk: 30, fpk: 10.8, fpkG: 17.3 }];
function I(db) { return db === "concreto" ? F : (db === "ceramico_macica" ? H : G); }
var J = { residencial: 0.4, escritorio: 0.6, loja: 0.6, deposito: 0.7 };
var K = 210000, L = 500;
var M = L / j;
var N = [{ fi: 5, a: 0.196 }, { fi: 6.3, a: 0.312 }, { fi: 8, a: 0.503 }];
var O = [{ fi: 8, a: 0.50 }, { fi: 10, a: 0.785 }, { fi: 12.5, a: 1.227 }, { fi: 16, a: 2.011 }];
var P = 5;
var Q = 6;
var R = 1.5;
function S(db) { return Math.max(0, 1 - Math.pow(db / 40, 3)); }
function T(db, eb) { for (var fb = 0; fb < C.length; fb++) if (db <= C[fb].ate) return Math.min(C[fb].lim, C[fb].a + 0.5 * Math.max(0, eb)); }
function U(db) { for (var eb = 0; eb < D.length; eb++) if (db <= D[eb].ate) return D[eb].v; }
function V(db) { return db > 0 ? Math.min(1 / (100 * Math.sqrt(db)), 1 / (40 * db)) : 0; }
function W(db, eb, fb) {
var gb = I(db);
for (var hb = 0; hb < gb.length; hb++) if ((fb ? gb[hb].fpkG : gb[hb].fpk) >= eb - 1e-9) return gb[hb];
return null;
}
function X(db, eb) { return I(db).filter(function (fb) { return Math.abs(fb.fbk - eb) < 1e-6; })[0] || null; }
function Y(db, eb, fb, gb, hb, ib) {
hb = hb || M;
var jb = fb * 1000, kb = gb / (0.8 * db * jb), lb = eb * eb - 4 * 0.4 * kb;
if (lb < 0) return { ok: false, motivo: "a alvenaria esmaga antes: falta altura" };
var mb = (eb - Math.sqrt(lb)) / (2 * 0.4), nb = Math.min(0.95 * eb, eb - 0.4 * mb);
var ob = gb / (hb * 1000 * nb) * 1e4, pb = 0.0015 * db * (ib || eb) * 1e4;
return { ok: mb <= 0.45 * eb + 1e-9, motivo: mb <= 0.45 * eb + 1e-9 ? null : "linha neutra abaixo de 0,45d: falta altura", x: mb, z: nb, As: ob, AsMin: pb, limite: 0.45 * eb };
}
function Z(db, eb, fb, gb, hb) {
var ib = Math.min(0.02, gb / 1e4 / (db * eb)), jb = Math.min(0.7, 0.35 + 17.5 * ib), kb = jb / i, lb = fb / (db * eb) / 1000, mb = kb * 1000 * db * eb;
if (lb <= kb + 1e-9) return { ok: true, tau: lb, fvd: kb, fvk: jb, asw: 0 };
var nb = fb - mb, ob = 0.4 * db * eb * Math.sqrt(hb) * 1000 / i;
return { ok: nb <= ob + 1e-9, tau: lb, fvd: kb, fvk: jb, Vs: nb, VsLim: ob, asw: nb / (0.75 * M * 1000 * eb) * 1e4 };
}
function _(db, eb, fb) {
var gb = 0, hb = 0, ib = []; for (var jb = 0; jb <= 40; jb++) ib.push(db * jb / 40);
eb.forEach(function (mb) { var nb = mb.w * (mb.b - mb.a); gb += nb; hb += nb * (mb.a + mb.b) / 2 / db; ib.push(mb.a, mb.b); });
fb.forEach(function (mb) { gb += mb.P; hb += mb.P * mb.x / db; ib.push(mb.x); });
var kb = gb - hb, lb = 0;
ib.forEach(function (mb) {
if (mb <= 0 || mb >= db) return; var nb = kb * mb;
eb.forEach(function (ob) { var pb = Math.min(mb, ob.b); if (pb > ob.a) nb -= ob.w * (pb - ob.a) * (mb - (ob.a + pb) / 2); });
fb.forEach(function (ob) { if (ob.x < mb) nb -= ob.P * (mb - ob.x); });
if (nb > lb) lb = nb;
});
return { M: lb, V: Math.max(kb, hb), R1: kb, R2: hb };
}
function $() { return b("AlvVergaConc", "./alvvergaconc.js"); }
function aa(db, eb) {
var fb = Math.ceil((db - 0.025) / 0.20 - 1e-9), gb = [], hb, ib; for (hb = 1; hb <= 5; hb++) { ib = 0.20 * (fb + hb); if (ib > eb + 0.006) break; if (eb - ib < 0.10) ib = eb; if (ib - db >= 0.19 && gb.indexOf(e(ib - db)) < 0) gb.push(e(ib - db)); if (ib === eb) break; } return gb;
}
function ba(db, eb) { var fb = [], gb; for (gb = 1; gb <= 8; gb++) { var hb = e(eb * gb); if (hb >= 0.30 - 1e-6 && hb <= 0.80 + 1e-6 && hb <= db + 0.005) fb.push(hb); } if (!fb.length && db >= 0.20 - 1e-6) fb.push(Math.floor(db * 100 + 1e-6) / 100); return fb; }
function ca(db, eb) { var fb = Math.max(15, Math.min(40, eb)); return (0.0007 + 0.0007 * (fb - 15) / 25) * db * 1e4; }
function da(db, eb) {
var fb = null;
N.forEach(function (gb) {
var hb = Math.min(eb / 2, 0.39, gb.a / Math.max(db, 1e-9)), ib = [0.20, 0.15, 0.10, 0.07].filter(function (jb) { return jb <= hb + 1e-9; })[0]; if (!ib) return;
if (!fb || (fb.s < 0.10 - 1e-9 && ib > fb.s)) fb = { fi: gb.fi, s: ib, area: gb.a, asw: gb.a / ib, req: db, texto: "φ" + String(gb.fi).replace(".", ",") + " c/" + Math.round(ib * 100) };
});
return fb;
}
function ea(db, eb, fb, gb, hb, ib, jb) {
var kb = ib === "ceramico" ? Math.min(12000, 600 * hb.fpkG) : Math.min(16000, (hb.fbk > 20 ? 750 : 800) * hb.fpkG), lb = K / kb * gb / 1e4 / eb, mb = -lb + Math.sqrt(lb * lb + 2 * lb * fb), nb = eb * (mb * mb * mb / 3 + lb * (fb - mb) * (fb - mb));
var ob = 2 * 5 / 48 * jb * db * db / (kb * 1000 * nb), pb = Math.min(db / 500, 0.010); return { w: ob, lim: pb, ok: ob <= pb + 1e-9, E: kb, I: nb };
}
function fa(db, eb, fb) {
var gb = fb / 1000, hb = db - 0.02, ib = hb - 3.5 * gb;
if (hb - db / 2 >= 12 * gb - 1e-6 || hb >= 12 * gb + eb / 2 - 1e-6) return { ok: true, dobra: false };
return { ok: ib >= 4 * gb - 1e-6 && ((ib >= db / 2 && ib - db / 2 >= 2 * gb - 1e-6) || (ib >= eb / 2 && ib >= 2 * gb + eb / 2 - 1e-6)), dobra: true };
}
function ga(db) {
var eb = b("AlvUnidades", "./alvunidades.js"), fb = db.familia && eb ? eb.familia(db.familia) : null, gb = fb && eb.unidade(fb.pecas.inteiro), hb = gb && eb.geometria(gb), ib = hb && hb.furos && hb.furos[0], jb = ib && ib.eixo === "y" ? ib.w : c(db.modulo, 0.20) - 0.0425, kb = ib && ib.eixo === "y" ? ib.d : db.t - (db.t >= 0.185 ? 0.064 : 0.05);
jb = Math.max(0.04, jb); kb = Math.max(0.04, kb); return { l: jb, b: kb, a: jb * kb * 1e4 };
}
function ha(db, eb) {
var fb = db.fi / 1000, gb = Math.max(0.020, 1.5 * fb, 0.0145); function hb(ib) { return Math.floor((ib - 0.03 + gb) / (fb + gb) + 1e-6); }
return Math.max(0, Math.min(2, Math.floor(0.08 * eb.a / (2 * db.a) + 1e-6), Math.floor(hb(eb.l) * hb(eb.b) / 2)));
}
function ia(db, eb, fb, gb) {
var hb = null, ib = Math.max(1, Math.min(6, Math.floor(fb.L / (2 * fb.mod) + 1e-6))), jb = (fb.D - fb.xt) / 3, kb = Math.max(fb.xt / 3, fb.fora + fb.mod / 2), lb = fb.D - kb - jb, mb, nb;
for (mb = 1; mb <= ib; mb++) {
if (mb > 1 && fb.fora + fb.mod * (mb - 0.5) > fb.xt + 1e-9) break; var ob = fb.fora + fb.mod * mb / 2, pb = fb.D - ob - jb, qb = db * (ob > kb && pb > 0 ? Math.max(1, lb / pb) : 1);
O.forEach(function (rb) {
if (gb && Math.abs(rb.fi - gb) > 0.01) return; var sb = ha(rb, eb);
for (nb = 1; nb <= sb; nb++) { var tb = mb * nb * rb.a, ub = tb + 0.15 * mb; if (tb < qb - 1e-9) continue; if (!hb || ub < hb.custo - 1e-9) { var vb = rb.fi === Math.round(rb.fi) ? String(rb.fi) : String(rb.fi).replace(".", ","); hb = { n: mb * nb, fi: rb.fi, area: tb, furos: mb, porFuro: nb, textoFuro: nb + "φ" + vb, texto: mb * nb + "φ" + vb + (mb > 1 ? " em " + mb + " furos" : ""), need: qb, y: fb.mod * mb / 2, custo: ub }; } break; }
});
}
return hb;
}
function ja(db, eb, fb) {
var gb = [{ a: db * eb, s: eb / 2, i: db * eb * eb * eb / 12 }];
d(fb).forEach(function (mb) { if (mb.larg > 0) gb.push({ a: mb.larg * mb.esp, s: mb.s, i: mb.larg * mb.esp * mb.esp * mb.esp / 12 }); });
var hb = f(gb, function (mb) { return mb.a; }), ib = f(gb, function (mb) { return mb.a * mb.s; }) / hb;
var jb = f(gb, function (mb) { return mb.i + mb.a * (mb.s - ib) * (mb.s - ib); }), kb = ib, lb = eb - ib;
d(fb).forEach(function (mb) { if (!(mb.larg > 0)) return; kb = Math.max(kb, ib - mb.s + mb.esp / 2); lb = Math.max(lb, mb.s - ib + mb.esp / 2); });
return { A: hb, alma: db * eb, g: ib, I: jb, W0: jb / kb, W1: jb / lb, c0: kb, c1: lb };
}
function ka(db, eb, fb) {
var gb = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], hb = { x: 0, z: 0 }, ib = f(db, function (mb) { return mb.I; });
if (!(ib > 0)) return null;
hb.x = f(db, function (mb) { return mb.I * mb.x; }) / ib; hb.z = f(db, function (mb) { return mb.I * mb.z; }) / ib;
var jb = db.map(function (mb) { return [mb.c, mb.s, (mb.x - hb.x) * mb.s - (mb.z - hb.z) * mb.c]; });
db.forEach(function (mb, nb) { for (var ob = 0; ob < 3; ob++) for (var pb = 0; pb < 3; pb++) gb[ob][pb] += mb.I * jb[nb][ob] * jb[nb][pb]; });
var kb = [eb.x, eb.z, (fb.x - hb.x) * eb.z - (fb.z - hb.z) * eb.x], lb = la(gb, kb);
if (!lb) return null;
return db.map(function (mb, nb) { return mb.I * (jb[nb][0] * lb[0] + jb[nb][1] * lb[1] + jb[nb][2] * lb[2]); });
}
function la(db, eb) {
var fb = db.map(function (nb, ob) { return nb.concat([eb[ob]]); }), gb = Math.max(db[0][0], db[1][1], 1e-12), hb, ib, jb;
for (hb = 0; hb < 3; hb++) {
var kb = hb; for (ib = hb + 1; ib < 3; ib++) if (Math.abs(fb[ib][hb]) > Math.abs(fb[kb][hb])) kb = ib;
if (Math.abs(fb[kb][hb]) < 1e-7 * gb) return null;
var lb = fb[hb]; fb[hb] = fb[kb]; fb[kb] = lb;
for (ib = 0; ib < 3; ib++) if (ib !== hb) { var mb = fb[ib][hb] / fb[hb][hb]; for (jb = hb; jb < 4; jb++) fb[ib][jb] -= mb * fb[hb][jb]; }
}
return [fb[0][3] / fb[0][0], fb[1][3] / fb[1][1], fb[2][3] / fb[2][2]];
}
function ma(db) { var eb = db.b.x - db.a.x, fb = db.b.z - db.a.z, gb = Math.sqrt(eb * eb + fb * fb); return { L: gb, c: eb / gb, s: fb / gb }; }
function na(db, eb, fb) { var gb = fb.x - db.a.x, hb = fb.z - db.a.z; return { s: gb * eb.c + hb * eb.s, d: -gb * eb.s + hb * eb.c }; }
function oa(db, eb, fb) { return { x: db.a.x + eb.c * fb, z: db.a.z + eb.s * fb }; }
var pa = 0.12;
var qa = 0.05;
var ra = 0.30;
function sa(db) {
var eb = [];
for (var fb = 0; fb < db.length; fb++) for (var gb = fb + 1; gb < db.length; gb++) {
var hb = db[fb], ib = db[gb]; if (hb.pav !== ib.pav || hb.amarrada === false || ib.amarrada === false) continue;
var jb = hb.E.c * ib.E.s - hb.E.s * ib.E.c, kb = Math.max(pa, (hb.t + ib.t) / 2);
if (Math.abs(jb) < 0.25) {
[[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (pb) {
var qb = pb[0] ? hb.b : hb.a, rb = pb[1] ? ib.b : ib.a;
if ((pb[0] ? hb.soltoB : hb.soltoA) && (pb[1] ? ib.soltoB : ib.soltoA)) return;
if (Math.sqrt((qb.x - rb.x) * (qb.x - rb.x) + (qb.z - rb.z) * (qb.z - rb.z)) <= kb) eb.push({ i: fb, si: pb[0] ? hb.E.L : 0, j: gb, sj: pb[1] ? ib.E.L : 0, pontaI: true, pontaJ: true, linha: true });
});
continue;
}
var lb = ib.a.x - hb.a.x, mb = ib.a.z - hb.a.z, nb = (lb * ib.E.s - mb * ib.E.c) / jb, ob = (lb * hb.E.s - mb * hb.E.c) / jb;
if (nb < -kb || nb > hb.E.L + kb || ob < -kb || ob > ib.E.L + kb) continue;
eb.push({ i: fb, si: Math.max(0, Math.min(hb.E.L, nb)), j: gb, sj: Math.max(0, Math.min(ib.E.L, ob)), pontaI: nb < kb || nb > hb.E.L - kb, pontaJ: ob < kb || ob > ib.E.L - kb });
}
return eb;
}
function ta(db, eb) {
var fb = [];
db.forEach(function (gb, hb) {
var ib = 0, jb = gb.E.L;
eb.forEach(function (mb) {
[["i", "si", "pontaI", "pontaJ", "j"], ["j", "sj", "pontaJ", "pontaI", "i"]].forEach(function (nb) {
if (mb.linha || mb[nb[0]] !== hb || !mb[nb[2]] || mb[nb[3]]) return;
var ob = db[mb[nb[4]]].t / 2; if (mb[nb[1]] < gb.E.L / 2) ib = Math.max(ib, ob); else jb = Math.min(jb, gb.E.L - ob);
});
});
var kb = d(gb.vaos).map(function (mb) { return { id: mb.id, x0: Math.max(0, c(mb.x0, 0)), x1: Math.min(gb.E.L, c(mb.x1, 0)), y0: c(mb.y0, 0), y1: c(mb.y1, gb.H), concreto: mb.concreto || null }; })
.filter(function (mb) { return mb.x1 - mb.x0 > 0.01; }).sort(function (mb, nb) { return mb.x0 - nb.x0; });
gb.vs = kb; gb.tr = [];
var lb = ib;
kb.concat([{ x0: jb, x1: jb, fecha: true }]).forEach(function (mb) {
var nb = Math.min(mb.x0, jb);
if (nb - lb >= qa) { var ob = { i: fb.length, w: hb, pav: gb.pav, s0: lb, s1: nb, L: nb - lb, t: gb.t, H: gb.H, G: 0, Q: 0, Gp: 0, abas: [] }; fb.push(ob); gb.tr.push(ob); }
lb = Math.max(lb, mb.x1);
});
});
return fb;
}
function ua(db, eb, fb, gb, hb, ib) {
var jb = fb - eb; if (!db.tr.length) return;
function kb(ob, pb) { ob.G += gb * pb; ob.Q += hb * pb; ob.Ga = c(ob.Ga, 0) + c(ib, 0) * pb; }
function lb(ob, pb) {
var qb = db.tr.filter(function (tb) { return ob >= tb.s0 - 1e-9 && ob <= tb.s1 + 1e-9; })[0]; if (qb) { kb(qb, pb); return; }
var rb = va(db, ob); if (rb.length < 2) { kb(rb[0], pb); return; }
var sb = (ob - rb[0].s1) / (rb[1].s0 - rb[0].s1); kb(rb[0], pb * (1 - sb)); kb(rb[1], pb * sb);
}
if (jb < 1e-9) { lb(eb, 1); return; }
var mb = [eb, fb]; db.tr.forEach(function (ob) { [ob.s0, ob.s1].forEach(function (pb) { if (pb > eb + 1e-9 && pb < fb - 1e-9) mb.push(pb); }); });
mb.sort(function (ob, pb) { return ob - pb; });
for (var nb = 0; nb + 1 < mb.length; nb++) if (mb[nb + 1] - mb[nb] > 1e-9) lb((mb[nb] + mb[nb + 1]) / 2, (mb[nb + 1] - mb[nb]) / jb);
}
function va(db, eb) {
var fb = null, gb = null;
db.tr.forEach(function (hb) { if (hb.s1 <= eb + 1e-9) fb = hb; if (!gb && hb.s0 >= eb - 1e-9) gb = hb; });
return fb && gb && fb !== gb ? [fb, gb] : [fb || gb];
}
function wa(db, eb, fb) {
var gb = false; for (var hb = 0, ib = db.length - 1; hb < db.length; ib = hb++) { var jb = db[hb], kb = db[ib]; if ((jb.z > fb) !== (kb.z > fb) && eb < (kb.x - jb.x) * (fb - jb.z) / (kb.z - jb.z) + jb.x) gb = !gb; }
return gb;
}
function xa(db) { var eb = 0; for (var fb = 0, gb = db.length - 1; fb < db.length; gb = fb++) eb += (db[gb].x + db[fb].x) * (db[gb].z - db[fb].z); return Math.abs(eb) / 2; }
var ya = 0.05;
var za = 6, Aa = 0.35;
function Ba(db, eb, fb, gb) { return db.some(function (hb) { return hb.pav === eb && d(hb.contorno).length >= 3 && wa(hb.contorno, fb, gb) && !d(hb.furos).some(function (ib) { return wa(ib, fb, gb); }); }); }
function Ca(db, eb) { var fb = c(db.cy, 0) - c(db.altura, 0) / 2; return Math.abs(fb - eb) <= 0.35 || Math.abs(fb + c(db.altura, 0) - eb) <= 0.05; }
function Da(db) { return db.contorno && db.contorno.length >= 3 ? db.contorno.map(function (eb) { return { x: c(eb.x, 0), z: c(eb.z, 0) }; }) : $a(db); }
function Ea(db) { return d(db.furos).map(function (eb) { return Array.isArray(eb) ? eb : d(eb && eb.pts); }).filter(function (eb) { return eb.length >= 3; }); }
function Fa(db, eb) {
var fb = c(eb && eb.comprimento, 0), gb = c(eb && eb.altura, 0), hb = c(eb && eb.cy, 0) - gb / 2, ib = [];
if (!(fb > 0.05) || !(gb > 0.05) || eb.arco) return ib;
var jb = d(db && db.caixas).filter(function (zb) { return zb && zb.tipo === "laje" && Ca(zb, hb + gb); }).map(function (zb) {
var Ab = Ea(zb);
var Bb = c(zb.cy, 0) - c(zb.altura, 0) / 2 - hb;
return { pav: 0, contorno: Da(zb), furos: Ab, base: e(Bb), topo: e(Bb + c(zb.altura, 0)) };
});
if (!jb.length) return ib;
var kb = Math.cos(c(eb.rotY, 0)), lb = Math.sin(c(eb.rotY, 0)), mb = Math.max(0.3, c(eb.espessura, 0.14) / 2 + 0.15);
function nb(zb, Ab) { var Bb = zb - fb / 2, Cb = c(eb.cx, 0) + Bb * kb + Ab * mb * lb, Db = c(eb.cz, 0) - Bb * lb + Ab * mb * kb; return jb.filter(function (Eb) { return Ba([Eb], 0, Cb, Db); }); }
var ob = Math.min(0.25, fb / 2), pb = 0.05, qb = null;
for (var rb = 0; rb * pb < fb - 1e-6; rb++) {
var sb = rb * pb, tb = Math.min(fb, sb + pb), ub = Math.min(Math.max((sb + tb) / 2, ob), fb - ob), vb = nb(ub, 1), wb = nb(ub, -1);
var xb = vb.length && !wb.length ? 1 : (wb.length && !vb.length ? -1 : 0), yb = xb ? (xb > 0 ? vb : wb)[0] : null;
if (!xb) { qb = null; continue; }
if (qb && qb.lado === xb && qb.base === yb.base && qb.topo === yb.topo) qb.x1 = e(tb);
else { qb = { x0: e(sb), x1: e(tb), lado: xb, base: yb.base, topo: yb.topo }; ib.push(qb); }
}
return ib;
}
function Ga(db, eb, fb, gb, hb) {
function ib(nb, ob, pb, qb, rb, sb) { return (pb - nb) * (sb - ob) - (qb - ob) * (rb - nb); }
for (var jb = 0, kb = db.length - 1; jb < db.length; kb = jb++) {
var lb = db[kb], mb = db[jb]; if (ib(eb, fb, gb, hb, lb.x, lb.z) * ib(eb, fb, gb, hb, mb.x, mb.z) < 0 && ib(lb.x, lb.z, mb.x, mb.z, eb, fb) * ib(lb.x, lb.z, mb.x, mb.z, gb, hb) < 0) return true;
}
return false;
}
function Ha(db, eb, fb, gb, hb, ib) {
if (hb > Aa) { var jb = Aa / hb, kb = gb.x + (eb - gb.x) * jb, lb = gb.z + (fb - gb.z) * jb; if (!wa(db.contorno, kb, lb) || Ga(db.contorno, eb, fb, kb, lb)) return false; }
var mb = ib / 2 + 0.02; if (hb <= mb) return true;
return !d(db.furos).some(function (nb) { return Ga(nb, eb, fb, gb.x + (eb - gb.x) * mb / hb, gb.z + (fb - gb.z) * mb / hb); });
}
function Ia(db, eb, fb, gb, hb, ib, jb, kb, lb) {
var mb = gb + "|" + Math.round(db.x / 0.05) + "|" + Math.round(db.z / 0.05) + "|" + Math.round(eb * 100) + "|" + Math.round(fb * 100); if (lb && lb[mb] !== undefined) return lb[mb];
var nb = null, ob = ib[gb].t / 2;
hb.forEach(function (qb) {
if (qb === gb) return; var rb = ib[qb], sb = eb * rb.E.s - fb * rb.E.c; if (Math.abs(sb) < 0.17) return;
var tb = rb.a.x - db.x, ub = rb.a.z - db.z, vb = (tb * rb.E.s - ub * rb.E.c) / sb, wb = (tb * fb - ub * eb) / sb; if (wb < -0.1 || wb > rb.E.L + 0.1 || vb < ob + rb.t / 2 + 0.20 || vb > 2 * za) return;
if (!nb || vb < nb.r) nb = { w: qb, s: Math.max(0, Math.min(rb.E.L, wb)), r: vb };
});
if (nb) for (var pb = ob + 0.05; pb < nb.r - Aa; pb += 0.15) if (!Ba(jb, kb, db.x + eb * pb, db.z + fb * pb)) { nb = null; break; }
if (lb) lb[mb] = nb; return nb;
}
function Ja(db, eb, fb, gb, hb, ib, jb, kb, lb) {
if (fb.tipo !== "unidirecional") {
var mb = 1e9, nb = [], ob = 0;
gb.forEach(function (Ub) {
var Vb = hb[Ub], Wb = na(Vb, Vb.E, { x: db, z: eb }), Xb = Math.max(0, Math.min(Vb.E.L, Wb.s)), Yb = Math.sqrt(Wb.d * Wb.d + (Wb.s - Xb) * (Wb.s - Xb)); if (Yb > za || Yb / 1.7321 > mb + 1e-7) return;
var Zb = oa(Vb, Vb.E, Xb); if (!Ha(lb ? { contorno: fb.contorno } : fb, db, eb, Zb, Yb, Vb.t)) return;
var _b = Wb.d >= 0 ? 1 : -1, $b = jb.macica && Ia(Zb, Vb.E.s * _b, -Vb.E.c * _b, Ub, gb, hb, ib, fb.pav, kb) ? Yb / 1.7321 : Yb;
if ($b < mb - 1e-7) { mb = $b; nb = [[Ub, Xb, 1]]; ob = Yb > 1 && !Ia(Zb, -Vb.E.s * _b, Vb.E.c * _b, Ub, gb, hb, ib, fb.pav, kb) ? Yb : 0; } else if ($b <= mb + 1e-7) nb.push([Ub, Xb, 1]);
});
nb.forEach(function (Ub) { Ub[2] = 1 / nb.length; });
if (nb.length) { var pb = hb[nb[0][0]], qb = oa(pb, pb.E, nb[0][1]), rb = Math.sqrt((db - qb.x) * (db - qb.x) + (eb - qb.z) * (eb - qb.z)), sb = Ka(db, eb, fb, nb[0][0], nb[0][1], rb, gb, hb, ib, kb); return { l: sb ? Na(nb, rb, sb.vz) : nb, balanco: false, livre: ob, sacada: !!sb }; }
if (lb || !d(fb.furos).length) return null;
var tb = Ja(db, eb, fb, gb, hb, ib, jb, kb, true); if (tb) tb.contorna = true; return tb;
}
var ub = fb.dir || { x: 1, z: 0 }, vb = Math.sqrt(ub.x * ub.x + ub.z * ub.z) || 1, wb = ub.x / vb, xb = ub.z / vb, yb = null, zb = null;
gb.forEach(function (Ub) {
var Vb = hb[Ub], Wb = wb * Vb.E.s - xb * Vb.E.c; if (Math.abs(Wb) < 0.17) return;
var Xb = Vb.a.x - db, Yb = Vb.a.z - eb, Zb = (Xb * Vb.E.s - Yb * Vb.E.c) / Wb, _b = (Xb * xb - Yb * wb) / Wb, $b = Zb >= 0 ? 1 : -1, ac = Math.abs(Zb);
if (_b < -0.1 || _b > Vb.E.L + 0.1 || ac > 2 * za) return; _b = Math.max(0, Math.min(Vb.E.L, _b));
var bc = { r: ac, w: Ub, s: _b, sg: $b, p: { x: db + wb * Zb, z: eb + xb * Zb } }; if (!Ha(lb ? { contorno: fb.contorno } : fb, db, eb, bc.p, ac, Vb.t)) return;
if ($b > 0 ? (!yb || ac < yb.r) : (!zb || ac < zb.r)) { if ($b > 0) yb = bc; else zb = bc; }
});
function Ab(Ub, Vb) { return jb.nervura ? Ia(Ub.p, wb * Vb, xb * Vb, Ub.w, gb, hb, ib, fb.pav, kb) : null; }
if (yb && zb) {
var Bb = yb.r + zb.r, Cb = zb.r, Db = yb.r, Eb = Ab(zb, -1), Fb = Ab(yb, 1), Gb = Cb * Db * (Bb + Db) / Bb, Hb = Cb * Db * (Bb + Cb) / Bb, Ib = 0, Jb = 0;
if (Bb < 1e-6) return { l: [[yb.w, yb.s, 1]], balanco: false };
if (Eb && Fb) { var Kb = 2 * (Eb.r + Bb), Lb = 2 * (Bb + Fb.r), Mb = Kb * Lb - Bb * Bb; Ib = (Gb * Lb - Hb * Bb) / Mb; Jb = (Hb * Kb - Gb * Bb) / Mb; } else if (Eb) Ib = Gb / (2 * (Eb.r + Bb)); else if (Fb) Jb = Hb / (2 * (Bb + Fb.r));
var Nb = [[yb.w, yb.s, Cb / Bb + (Jb - Ib) / Bb + (Fb ? Jb / Fb.r : 0)], [zb.w, zb.s, Db / Bb + (Ib - Jb) / Bb + (Eb ? Ib / Eb.r : 0)]];
if (Eb && Ib) Nb.push([Eb.w, Eb.s, -Ib / Eb.r]); if (Fb && Jb) Nb.push([Fb.w, Fb.s, -Jb / Fb.r]);
return { l: Nb, balanco: false };
}
var Ob = yb || zb;
if (Ob) { var Pb = Ab(Ob, Ob.sg); return { l: Pb ? [[Ob.w, Ob.s, 1 + Ob.r / Pb.r], [Pb.w, Pb.s, -Ob.r / Pb.r]] : [[Ob.w, Ob.s, 1]], balanco: true, sacada: Ob.r > hb[Ob.w].t / 2 + ya }; }
var Qb = null; gb.forEach(function (Ub) {
var Vb = hb[Ub], Wb = na(Vb, Vb.E, { x: db, z: eb }), Xb = Math.max(0, Math.min(Vb.E.L, Wb.s)), Yb = Math.sqrt(Wb.d * Wb.d + (Wb.s - Xb) * (Wb.s - Xb)); if (Yb > 1.2 || (Qb && Yb >= Qb.d)) return;
if (Ha(fb, db, eb, oa(Vb, Vb.E, Xb), Yb, Vb.t)) Qb = { d: Yb, w: Ub, s: Xb };
});
if (Qb) { var Rb = oa(hb[Qb.w], hb[Qb.w].E, Qb.s), Sb = Qb.d > hb[Qb.w].t / 2 + ya ? Ia(Rb, (Rb.x - db) / Qb.d, (Rb.z - eb) / Qb.d, Qb.w, gb, hb, ib, fb.pav, kb) : null; return { l: Na([[Qb.w, Qb.s, 1]], Qb.d, Sb), balanco: true, sacada: Qb.d > hb[Qb.w].t / 2 + ya }; }
if (lb || !d(fb.furos).length) return null;
var Tb = Ja(db, eb, fb, gb, hb, ib, jb, kb, true); if (Tb) Tb.contorna = true; return Tb;
}
function Ka(db, eb, fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = kb[gb], ob = oa(nb, nb.E, hb); if (ib <= nb.t / 2 + ya) return null;
var pb = (db - ob.x) / ib, qb = (eb - ob.z) / ib; if (Ia(ob, pb, qb, gb, jb, kb, lb, fb.pav, mb)) return null;
var rb = nb.E.c, sb = nb.E.s; if (Math.abs(pb * rb + qb * sb) > 0.98) { rb = -qb; sb = pb; }
if (Ma(db, eb, rb, sb, gb, jb, kb, lb, fb.pav) || Ma(db, eb, -rb, -sb, gb, jb, kb, lb, fb.pav)) return null;
return { vz: Ia(ob, -pb, -qb, gb, jb, kb, lb, fb.pav, mb) };
}
function La(db, eb, fb, gb, hb) { var ib = fb * hb.E.s - gb * hb.E.c; if (Math.abs(ib) < 0.17) return null; var jb = hb.a.x - db, kb = hb.a.z - eb, lb = (jb * hb.E.s - kb * hb.E.c) / ib, mb = (jb * gb - kb * fb) / ib; return lb > 0 && mb >= 0 && mb <= hb.E.L ? lb : null; }
function Ma(db, eb, fb, gb, hb, ib, jb, kb, lb) {
return ib.some(function (mb) { if (mb === hb) return false; var nb = La(db, eb, fb, gb, jb[mb]); if (nb == null || nb > 2 * za) return false; for (var ob = 0.05; ob < nb - Aa; ob += 0.15) if (!Ba(kb, lb, db + fb * ob, eb + gb * ob)) return false; return true; });
}
function Na(db, eb, fb) { if (!fb) return db; var gb = eb / fb.r; db.forEach(function (hb) { hb[2] *= 1 + gb; }); db.push([fb.w, fb.s, -gb]); return db; }
function Oa(db) { var eb = !(db && db.lajeContinua === false); return { macica: eb, nervura: eb && !(db && db.nervuraApoiada) }; }
function Pa(db, eb, fb, gb) {
var hb = { reacoes: [], area: 0, semApoio: 0, avisos: [], total: { g: 0, q: 0 }, sacada: { area: 0, borda: 0, q: 0, parapeito: s } }, ib = Oa(fb), jb = {}; db = d(db);
db.forEach(function (kb) {
var lb = d(kb.contorno); if (lb.length < 3) return;
var mb = lb.map(function (Qb) { return Qb.x; }), nb = lb.map(function (Qb) { return Qb.z; }), ob = Math.min.apply(null, mb), pb = Math.max.apply(null, mb), qb = Math.min.apply(null, nb), rb = Math.max.apply(null, nb);
var sb = xa(lb) - f(d(kb.furos), xa), tb = Math.max(0.05, Math.min(0.20, Math.sqrt(sb / 6000))), ub = Math.max(1, Math.round((pb - ob) / tb)), vb = Math.max(1, Math.round((rb - qb) / tb)), wb = (pb - ob) / ub, xb = (rb - qb) / vb;
var yb = []; eb.forEach(function (Qb, Rb) { if (Qb.pav === kb.pav) yb.push(Rb); });
var zb = [], Ab = 0, Bb = 0, Cb = 0, Db = 0, Eb = 0, Fb = 0, Gb = !!gb && !d(gb.cobertura)[kb.pav];
for (var Hb = 0; Hb < ub; Hb++) for (var Ib = 0; Ib < vb; Ib++) {
var Jb = ob + (Hb + 0.5) * wb, Kb = qb + (Ib + 0.5) * xb;
if (!wa(lb, Jb, Kb) || d(kb.furos).some(function (Qb) { return wa(Qb, Jb, Kb); })) continue;
Ab++; var Lb = Ja(Jb, Kb, kb, yb, eb, db, ib, jb);
if (!Lb) { Bb++; continue; }
if (Lb.balanco) Cb++; if (Lb.contorna) Eb++; Db = Math.max(Db, Lb.livre || 0); if (Lb.sacada && Gb) Fb++;
Lb.l.forEach(function (Qb) { Qb[3] = (Lb.balanco || Lb.sacada) && Qb[2] < 0 ? 0 : Qb[2]; Qb[4] = Lb.sacada && Gb; zb.push(Qb); });
}
if (!Ab) return;
var Mb = sb / Ab, Nb = c(kb.g, 0), Ob = c(kb.q, 0), Pb = Gb ? Math.max(Ob, c(r[gb.uso], 2.5)) : Ob;
hb.area += sb; hb.semApoio += Bb * Mb; hb.total.g += sb * Nb; hb.total.q += sb * Ob + Fb * Mb * (Pb - Ob);
zb.forEach(function (Qb) { var Rb = eb[Qb[0]].E; hb.reacoes.push({ w: Qb[0], s: Qb[1], l: Math.abs(Rb.c) * wb + Math.abs(Rb.s) * xb, g: Nb * Mb * Qb[2], q: (Qb[4] ? Pb : Ob) * Mb * Qb[3] }); });
if (Gb) Qa(kb, yb, eb, db, ib, jb, hb, Fb * Mb, Pb, Ob);
if (Bb) hb.avisos.push("Laje " + (kb.nome || kb.id || "") + ": " + Ra(Bb * Mb, 2) + " m² sem parede estrutural para apoiar" + (kb.tipo === "unidirecional" ? " na direção da nervura" : " (a mais próxima está a mais de " + za + " m, ou fora da laje)") + ". Carga não distribuída: corrija antes de usar o resultado.");
if (Cb) hb.avisos.push("Laje " + (kb.nome || kb.id || "") + ": " + Ra(Cb * Mb, 2) + " m² com apoio de um lado só (balanço, ou nervura que para no furo). A carga foi para a parede de apoio; o momento do balanço e a viga de borda do furo não são verificados aqui.");
if (Db > 1) hb.avisos.push("Laje " + (kb.nome || kb.id || "") + ": balanço de " + Ra(Db, 1) + " m além da parede. A carga entrou na parede de apoio; a flexão do balanço, na laje e na parede, não é verificada aqui.");
if (Eb * Mb > 0.05) hb.avisos.push("Laje " + (kb.nome || kb.id || "") + ": " + Ra(Eb * Mb, 2) + " m² só chegam a uma parede dando a volta no furo. A borda do furo precisa de viga: calcular à parte.");
});
return hb;
}
function Qa(db, eb, fb, gb, hb, ib, jb, kb, lb, mb) {
var nb = 0, ob = 0, pb = "Laje " + (db.nome || db.id || "") + ": "; function qb(rb, sb) { return wa(db.contorno, rb, sb) && !d(db.furos).some(function (tb) { return wa(tb, rb, sb); }); }
[db.contorno].concat(d(db.furos)).forEach(function (rb, sb) {
rb.forEach(function (tb, ub) {
var vb = rb[(ub + 1) % rb.length], wb = Math.sqrt((vb.x - tb.x) * (vb.x - tb.x) + (vb.z - tb.z) * (vb.z - tb.z)), xb = Math.max(1, Math.round(wb / 0.1)), yb = wb / xb, zb, Ab; if (!(wb > 0.01)) return; zb = (vb.x - tb.x) / wb; Ab = (vb.z - tb.z) / wb;
for (var Bb = 0; Bb < xb; Bb++) {
var Cb = tb.x + zb * (Bb + 0.5) * yb, Db = tb.z + Ab * (Bb + 0.5) * yb, Eb = qb(Cb - Ab * 0.02, Db + zb * 0.02) ? 1 : -1, Fb = Cb - Ab * 0.02 * Eb, Gb = Db + zb * 0.02 * Eb; if (!qb(Fb, Gb) || Ba(gb, db.pav, Cb + Ab * 0.12 * Eb, Db - zb * 0.12 * Eb)) continue;
var Hb = Ja(Fb, Gb, db, eb, fb, gb, hb, ib); if (!Hb) continue;
if (Hb.sacada) { nb += yb; Hb.l.forEach(function (Ib) { if (Ib[2] > 0) jb.reacoes.push({ w: Ib[0], s: Ib[1], l: Math.abs(fb[Ib[0]].E.c * zb + fb[Ib[0]].E.s * Ab) * yb, g: 0, q: s * yb * Ib[2] }); }); continue; }
if (!sb && !eb.some(function (Ib) { var Jb = fb[Ib], Kb = na(Jb, Jb.E, { x: Fb, z: Gb }); return Math.abs(Kb.d) <= Jb.t / 2 + 0.12 && Kb.s > -0.12 && Kb.s < Jb.E.L + 0.12; }) && !eb.some(function (Ib) { return La(Fb, Gb, Ab * Eb, -zb * Eb, fb[Ib]) != null; })) ob += yb;
}
});
});
jb.total.q += s * nb; jb.sacada.area += kb; jb.sacada.borda += nb; if (kb > 0) jb.sacada.q = Math.max(jb.sacada.q, lb);
if (kb > 0.05) jb.avisos.push(pb + Ra(kb, 2) + " m² em balanço entraram como sacada: " + Ra(lb, 1) + " kN/m² de uso e " + Ra(s, 0) + " kN/m em " + Ra(nb, 1) + " m de borda (NBR 6120:2019, Tabela 10). O peso do guarda-corpo não entra: desenhe a mureta ou some na laje.");
if (ob > 0.5) jb.avisos.push(pb + Ra(ob, 1) + " m de borda sem parede estrutural embaixo, com a laje apoiada em duas ou mais paredes. Se ali for sacada ou varanda, a carga de uso é maior (" + Ra(lb, 1) + " kN/m² e " + Ra(s, 0) + " kN/m na borda com guarda-corpo; NBR 6120:2019, Tabela 10) e aqui entrou " + Ra(mb, 1) + " kN/m²: conferir.");
}
function Ra(db, eb) { return Number(db).toFixed(eb == null ? 2 : eb).replace(".", ","); }
function Sa(db) {
var eb = [];
db.forEach(function (gb) {
var hb = Math.atan2(gb.E.s, gb.E.c) * 180 / Math.PI; hb = ((hb % 90) + 90) % 90; if (hb < 0.02 || hb > 89.98) hb = 0;
var ib = eb.filter(function (jb) { var kb = Math.abs(jb.g - hb); return Math.min(kb, 90 - kb) < 5; })[0]; if (ib) ib.L += gb.E.L; else eb.push({ g: hb, L: gb.E.L });
});
eb.sort(function (gb, hb) { return hb.L - gb.L; }); var fb = [];
eb.slice(0, 6).forEach(function (gb) { [0, 90].forEach(function (hb) { var ib = (gb.g + hb) * Math.PI / 180; fb.push({ ang: gb.g + hb, u: { x: hb && !gb.g ? 0 : Math.cos(ib), z: !hb && !gb.g ? 0 : Math.sin(ib) }, rot: gb.g ? Math.round(gb.g + hb) + "°" : (hb ? "y" : "x") }); }); });
return fb;
}
function Ta(db) {
var eb = (db || {}).opcoes || {}; if (eb.lajeContinua === false || !d((db || {}).lajes).some(function (lb) { return lb && lb.tipo === "unidirecional"; })) return Ua(db, {});
var fb = Ua(db, {}), gb = Ua(db, { apoiada: true }); if (!fb.pavimentos.length || !gb.pavimentos.length || fb.trechos.length !== gb.trechos.length) return fb;
var hb = fb.pavimentos.map(function (lb, mb) { return Math.max(lb.bloco.fbk, gb.pavimentos[mb].bloco.fbk); });
if (fb.pavimentos.some(function (lb, mb) { return lb.bloco.fbk < hb[mb]; })) fb = Ua(db, { minimo: hb });
if (gb.pavimentos.some(function (lb, mb) { return lb.bloco.fbk < hb[mb]; })) gb = Ua(db, { apoiada: true, minimo: hb });
function ib(lb) { return (lb.ok ? 0 : 100) + (lb.graute ? 10 + c(lb.usoG, 0) : lb.uso); }
fb.trechos = fb.trechos.map(function (lb, mb) {
var nb = gb.trechos[mb], ob = ib(nb) > ib(lb) + 1e-9 ? nb : lb, pb = ob === nb ? lb : nb; ob.hipotese = ob === nb ? "apoiada" : "continua";
if (pb.tracao.As > ob.tracao.As + 1e-9 || (pb.tracao.As === ob.tracao.As && pb.tracao.sigma > ob.tracao.sigma)) ob.tracao = pb.tracao; if (pb.corte.uso > ob.corte.uso) ob.corte = pb.corte;
if (!pb.ok) { ob.ok = false; pb.motivos.forEach(function (qb) { if (ob.motivos.indexOf(qb) < 0) ob.motivos.push(qb); }); } return ob;
});
if (fb.vergas.length === gb.vergas.length) fb.vergas = fb.vergas.map(function (lb, mb) { var nb = gb.vergas[mb]; return (lb.ok && !nb.ok) || (lb.ok === nb.ok && nb.Md > lb.Md) ? nb : lb; });
fb.pavimentos.forEach(function (lb, mb) { var nb = gb.pavimentos[mb]; lb.usoMax = Math.max(lb.usoMax, nb.usoMax); lb.fpkReq = Math.max(lb.fpkReq, nb.fpkReq); });
fb.base = fb.base.map(function (lb, mb) { var nb = gb.base[mb]; return nb && nb.total > lb.total ? nb : lb; });
var jb = {}; fb.trechos.forEach(function (lb) { jb[lb.nome + "|" + lb.pav] = lb.hipotese; });
function kb(lb, mb) { var nb = /^Parede (.+?), (.+?): grautear/.exec(lb); if (!nb) return true; return fb.trechos.some(function (ob) { return ob.nome === nb[1] && ob.graute && ob.hipotese === mb && fb.pavimentos[ob.pav].nome === nb[2]; }); }
fb.avisos = fb.avisos.filter(function (lb) { return kb(lb, "continua"); }); gb.avisos.forEach(function (lb) { if (kb(lb, "apoiada") && fb.avisos.indexOf(lb) < 0) fb.avisos.push(lb); });
gb.erros.forEach(function (lb) { if (fb.erros.indexOf(lb) < 0) fb.erros.push(lb); });
fb.laje.duasHipoteses = true; fb.ok = !fb.erros.length; return fb;
}
function Ua(db, eb) {
var fb = {}, gb = null;
for (var hb = 0; hb < 4; hb++) {
var ib = 0; gb = Va(db, fb, eb);
gb.trechos.forEach(function (jb) { if (jb.graute === "todos" && !fb[jb.i]) { fb[jb.i] = 1; ib++; } });
if (!ib) break;
}
return gb;
}
function Va(db, eb, fb) {
var gb = { ok: false, erros: [], avisos: [], fonte: h, premissas: [], pavimentos: [], trechos: [], vergas: [], grupos: [], base: [], vento: null, naoVerificado: [] };
function hb(vc) { if (gb.erros.indexOf(vc) < 0) gb.erros.push(vc); } function ib(vc) { if (gb.avisos.indexOf(vc) < 0) gb.avisos.push(vc); }
db = db || {}; var jb = { lajeContinua: (db.opcoes || {}).lajeContinua, nervuraApoiada: !!fb.apoiada }; Object.keys(db.opcoes || {}).forEach(function (vc) { jb[vc] = db.opcoes[vc]; });
var kb = db.material === "concreto" ? "concreto" : (db.material === "ceramico_macica" ? "ceramico_macica" : (db.material === "ceramico" ? "ceramico" : null)), lb = d(db.pavimentos), mb = lb.length, nb = db.uso || "residencial";
function ob(vc) { var wc = lb[vc.pav]; return wc ? ", " + wc.nome : ""; }
if (!kb) hb("Diga o bloco: concreto ou cerâmico.");
if (!mb) hb("Nenhum pavimento informado.");
if (!n[nb]) hb("Uso \"" + nb + "\" não está na tabela: escolha residencial, escritório, loja ou depósito e informe a carga.");
var pb = kb === "concreto" ? "concreto" : "ceramico", qb = n[nb] || n.residencial, rb = p[kb] || 14;
var sb = d(db.paredes).map(function (vc) { var wc = {}; Object.keys(vc).forEach(function (xc) { wc[xc] = vc[xc]; }); wc.E = ma(vc); wc.H = c(vc.altura, c((lb[vc.pav] || {}).altura, 0)); wc.t = c(vc.t, 0); return wc; });
sb = sb.filter(function (vc) {
if (!(vc.E.L > 0.05) || !(vc.t > 0) || !(vc.H > 0) || !lb[vc.pav]) { hb("Parede " + Ya(vc) + ob(vc) + ": comprimento, espessura, altura ou pavimento inválido."); return false; }
if (vc.t < 0.09 - 1e-9 || vc.t > 0.50 || vc.H < 1 || vc.H > 12 || vc.E.L > 120) { hb("Parede " + Ya(vc) + ob(vc) + ": espessura " + Ra(vc.t, 3) + " m, altura " + Ra(vc.H, 2) + " m e comprimento " + Ra(vc.E.L, 2) + " m. Fora do que se faz em bloco: conferir a unidade (metros)."); return false; }
return true;
});
if (!sb.length) hb("Nenhuma parede marcada como estrutural.");
function tb(vc) { return typeof vc === "number" && isFinite(vc) && vc >= 0; }
var ub = d(db.lajes), vb = 0;
ub.forEach(function (vc) {
var wc = vc.nome || vc.id || "sem nome"; if (!lb[vc.pav] || d(vc.contorno).length < 3) { hb("Laje " + wc + ": pavimento ou contorno inválido."); return; }
if (!tb(vc.g) || !tb(vc.q)) { hb("Laje " + wc + ": informe a carga permanente e a de uso em kN/m²."); return; }
if (vc.g < 1.5) ib("Laje " + wc + ": permanente de " + Ra(vc.g, 2) + " kN/m². É pouco para laje de concreto: conferir se está em kN/m², e não em tf/m²."); vb = Math.max(vb, vc.q);
});
lb.forEach(function (vc, wc) { if (!ub.some(function (xc) { return xc.pav === wc; })) hb("Pavimento " + (vc.nome || wc + 1) + ": não há laje. Sem ela o topo da parede fica solto e não há quem reparta o vento: este cálculo não vale."); });
var wb = vb > 5 ? 1 : 2, xb = l[wb].g, yb = l[wb].q;
gb.gamas = { tipo: wb, g: xb, q: yb, favoravel: m };
if (gb.erros.length) return gb;
var zb = sa(sb), Ab = ta(sb, zb);
sb.forEach(function (vc) { if (!vc.tr.length) hb("Parede " + Ya(vc) + ob(vc) + ": os vãos tomam a parede inteira; não sobra trecho para apoiar a carga."); });
if (gb.erros.length) return gb;
var Bb = Ab.map(function (vc, wc) { return wc; }); function Cb(vc) { while (Bb[vc] !== vc) { Bb[vc] = Bb[Bb[vc]]; vc = Bb[vc]; } return vc; }
function Db(vc, wc, xc) { return vc.tr.filter(function (yc) { return wc >= yc.s0 - xc && wc <= yc.s1 + xc; })[0] || null; }
var Eb = f(lb, function (vc) { return c(vc.altura, 0) + c(vc.espLaje, 0); });
var Fb = {}; zb.forEach(function (vc) {
if (vc.linha) return; var wc = sb[vc.i], xc = sb[vc.j], yc = Db(wc, vc.si, xc.t), zc = Db(xc, vc.sj, wc.t); if (!yc || !zc) return;
(Fb[zc.i] = Fb[zc.i] || []).push({ s: vc.sj, m: wc.t / 2, de: vc.i }); (Fb[yc.i] = Fb[yc.i] || []).push({ s: vc.si, m: xc.t / 2, de: vc.j });
});
function Gb(vc, wc, xc, yc, zc) {
var Ac = 1e9, Bc = 1; d(Fb[vc.i]).forEach(function (Cc) { if (Cc.de === yc) return; var Dc = (Cc.s - wc) * zc; if (Math.abs(Cc.s - wc) < Cc.m + xc - 1e-6) { Bc++; return; } if (Dc > 0) Ac = Math.min(Ac, (Dc - Cc.m - xc) / 2); }); return { l: Math.max(0, Ac), junto: Bc };
}
zb.forEach(function (vc) {
var wc = sb[vc.i], xc = sb[vc.j], yc = Db(wc, vc.si, xc.t), zc = Db(xc, vc.sj, wc.t); if (!yc || !zc) return;
Bb[Cb(yc.i)] = Cb(zc.i); yc.preso = zc.preso = true;
if (vc.linha) return;
[[yc, wc, vc.si, zc, xc, vc.sj, vc.i], [zc, xc, vc.sj, yc, wc, vc.si, vc.j]].forEach(function (Ac) {
var Bc = Ac[0], Cc = Ac[3], Dc = Ac[5], Ec = Q * Cc.t, Fc = Ac[1].t / 2, Gc = Gb(Cc, Dc, Fc, Ac[6], -1), Hc = Gb(Cc, Dc, Fc, Ac[6], 1), Ic = Math.max(0, Math.min(Ec, Dc - Fc - Cc.s0, Gc.l)), Jc = Math.max(0, Math.min(Ec, Cc.s1 - Dc - Fc, Hc.l)), Kc = Math.min((Ic + Jc) / Gc.junto, Math.max(0, Ac[1].H / 3 - Ac[1].t));
Bc.abas.push({ s: Math.max(0, Math.min(Bc.L, Ac[2] - Bc.s0)), larg: Kc, esp: Cc.t, de: Ac[4].id });
});
});
zb.forEach(function (vc) {
[[vc.i, vc.si, vc.j], [vc.j, vc.sj, vc.i]].forEach(function (wc) { sb[wc[0]].vs.forEach(function (xc) { if (!vc.linha && wc[1] > xc.x0 + 0.02 && wc[1] < xc.x1 - 0.02) hb("Parede " + Ya(sb[wc[0]]) + ", " + (lb[sb[wc[0]].pav].nome || sb[wc[0]].pav + 1) + ": o vão de " + Ra(xc.x1 - xc.x0, 2) + " m está em cima do encontro com a parede " + Ya(sb[wc[2]]) + ". Ali não há bloco para amarrar as duas: afaste o vão do encontro."); }); });
});
sb.forEach(function (vc) {
vc.vs.forEach(function (wc, xc) { var yc = vc.vs[xc + 1]; if (yc && yc.x0 < wc.x1 - 0.005) hb("Parede " + Ya(vc) + ob(vc) + ": dois vãos ocupam o mesmo lugar (de " + Ra(yc.x0, 2) + " a " + Ra(wc.x1, 2) + " m). Trate como um vão só."); });
vc.tr.forEach(function (wc) { if (wc.L < ra - 1e-6 && !wc.preso) hb("Parede " + Ya(vc) + ", " + (lb[vc.pav].nome || vc.pav + 1) + ": pedaço de " + Ra(wc.L * 100, 0) + " cm solto (de " + Ra(wc.s0, 2) + " a " + Ra(wc.s1, 2) + " m). O mínimo é " + Ra(ra * 100, 0) + " cm: junte os vãos, afaste-os ou amarre o pedaço numa parede transversal."); });
});
var Hb = Pa(ub, sb, jb, { uso: nb, cobertura: lb.map(function (vc) { return !!vc.cobertura; }) }); Hb.avisos.forEach(ib);
if (Hb.semApoio > 0.05) hb("Há " + Ra(Hb.semApoio, 2) + " m² de laje sem apoio em parede estrutural. Marque a parede de apoio, ou calcule essa viga à parte.");
var Ib = {};
d(db.pontuais).forEach(function (vc) {
if (!tb(c(vc.g, 0)) || !tb(c(vc.q, 0)) || !(c(vc.g, 0) + c(vc.q, 0) > 0)) { hb((vc.nome || "Carga concentrada") + ": informe o peso em kN."); return; }
var wc = -1, xc = 1e9, yc = 0; sb.forEach(function (zc, Ac) { if (zc.pav !== vc.pav) return; var Bc = na(zc, zc.E, vc), Cc = Math.max(0, Math.min(zc.E.L, Bc.s)), Dc = Math.sqrt(Bc.d * Bc.d + (Bc.s - Cc) * (Bc.s - Cc)); if (Dc < xc - 1e-9) { xc = Dc; wc = Ac; yc = Cc; } });
if (wc < 0) { hb("Carga concentrada " + (vc.nome || "") + ": não há parede estrutural nesse pavimento."); return; }
Hb.reacoes.push({ w: wc, s: yc, g: c(vc.g, 0), q: c(vc.q, 0), ponto: vc.nome || "carga concentrada" }); ib((vc.nome || "Carga concentrada") + ": " + Ra(c(vc.g, 0) + c(vc.q, 0), 1) + " kN na parede " + Ya(sb[wc]) + ", " + (lb[vc.pav].nome || "pavimento " + (vc.pav + 1)) + ", a " + Ra(xc, 2) + " m dela. A laje tem de levar essa carga até a parede: conferir.");
});
var Jb = lb.map(function () { return 0; }), Kb = lb.map(function () { return 0; }), Lb = {}, Mb = {};
d(db.lineares).forEach(function (vc) {
var wc = vc.a && vc.b ? Math.sqrt((vc.b.x - vc.a.x) * (vc.b.x - vc.a.x) + (vc.b.z - vc.a.z) * (vc.b.z - vc.a.z)) : 0, xc = Math.max(1, Math.round(wc / 0.2)), yc = 0, zc = [];
if (!lb[vc.pav] || !(wc > 0) || !tb(vc.g)) { hb((vc.nome || "Parede de vedação") + ": pavimento, comprimento ou peso inválido."); return; }
sb.forEach(function (Gc, Hc) { if (Gc.pav === vc.pav) zc.push(Hc); });
for (var Ac = 0; Ac < xc; Ac++) {
var Bc = vc.a.x + (vc.b.x - vc.a.x) * (Ac + 0.5) / xc, Cc = vc.a.z + (vc.b.z - vc.a.z) * (Ac + 0.5) / xc, Dc = vc.g * wc / xc, Ec = null;
zc.forEach(function (Gc) { var Hc = sb[Gc], Ic = na(Hc, Hc.E, { x: Bc, z: Cc }); if (!Ec && Math.abs(Ic.d) <= Hc.t / 2 + 0.02 && Ic.s >= -0.05 && Ic.s <= Hc.E.L + 0.05) Ec = { l: [[Gc, Math.max(0, Math.min(Hc.E.L, Ic.s)), 1]] }; });
if (!Ec) ub.forEach(function (Gc) { if (!Ec && Gc.pav === vc.pav && wa(Gc.contorno, Bc, Cc)) Ec = Ja(Bc, Cc, Gc, zc, sb, ub, Oa(jb), Lb); });
if (!Ec) { yc += wc / xc; continue; }
(vc.agua ? Kb : Jb)[vc.pav] += Dc; Ec.l.forEach(function (Gc) { Hb.reacoes.push({ w: Gc[0], s: Gc[1], g: Dc * Gc[2], q: 0, a: vc.agua ? Dc * Gc[2] : 0 }); });
}
if (vc.agua) { if (yc > 0.01) { var Fc = vc.pav + "|" + (vc.grupo || vc.nome); Mb[Fc] = Mb[Fc] || { nome: vc.nome || "Caixa d'água", P: 0 }; Mb[Fc].P += yc * vc.g; } return; }
if (yc > 0.25) ib((vc.nome || "Parede de vedação") + ": " + Ra(yc, 2) + " m não estão sobre laje nem sobre parede estrutural. Esse peso (" + Ra(yc * vc.g, 1) + " kN) ficou de fora: conferir onde ela apoia.");
});
Object.keys(Mb).forEach(function (vc) { ib(Mb[vc].nome + ": " + Ra(Mb[vc].P, 1) + " kN de água caem fora da laje e das paredes e ficaram fora da conta. Conferir onde ela apoia."); });
Kb.forEach(function (vc, wc) { if (vc > 0) ib("Caixa d'água sobre a laje do " + (lb[wc].nome || "pavimento " + (wc + 1)) + ": " + Ra(vc, 1) + " kN de água, levados para as paredes que apoiam a laje ali. O peso da caixa vazia e da base não entra. Confira a armação da laje debaixo dela."); });
Jb.forEach(function (vc, wc) { if (vc > 0) ib("Paredes de vedação sobre a laje do " + (lb[wc].nome || "pavimento " + (wc + 1)) + ": " + Ra(vc, 1) + " kN levados para as paredes estruturais que apoiam a laje. A laje tem de ser calculada com essas paredes em cima."); });
Hb.reacoes.forEach(function (vc) {
var wc = Ib[vc.w] = Ib[vc.w] || { m: {}, l: [] }, xc = vc.ponto ? null : (vc.l ? "f" : "p") + Math.round(vc.s / 0.05), yc = xc == null ? null : wc.m[xc], zc = sb[vc.w].E.L, Ac = Math.max(0, vc.s - (vc.l || 0) / 2), Bc = Math.min(zc, vc.s + (vc.l || 0) / 2);
if (yc) { var Cc = yc.g + yc.q + vc.g + vc.q; if (yc.g + yc.q > 0 && vc.g + vc.q > 0) yc.s = (yc.s * (yc.g + yc.q) + vc.s * (vc.g + vc.q)) / Cc; yc.g += vc.g; yc.q += vc.q; yc.a += c(vc.a, 0); if (vc.l) { yc.s0 = Math.min(yc.s0, Ac); yc.s1 = Math.max(yc.s1, Bc); } } else { yc = { s: vc.s, g: vc.g, q: vc.q, a: c(vc.a, 0), ponto: vc.ponto || null }; if (vc.l) { yc.s0 = Ac; yc.s1 = Bc; } if (xc != null) wc.m[xc] = yc; wc.l.push(yc); }
});
var Nb = { g: 0, q: 0 }, Ob = 0, Pb = lb.map(function () { return { P: 0, x: 0, z: 0 }; }), Qb = sb.map(function () { return []; }), Rb = sb.map(function () { return []; });
function Sb(vc, wc, xc, yc, zc, Ac) { var Bc = oa(vc, vc.E, (wc + xc) / 2), Cc = Pb[vc.pav]; ua(vc, wc, xc, yc, zc, Ac); Nb.g += yc; Nb.q += zc; Cc.P += yc + zc; Cc.x += (yc + zc) * Bc.x; Cc.z += (yc + zc) * Bc.z; }
var Tb = c(db.platibanda, 0);
if (Tb > 0 && !sb.some(function (vc) { return vc.pav === mb - 1 && vc.externa; })) ib("Platibanda de " + Ra(Tb, 2) + " m: nenhuma parede do último pavimento está marcada como externa, e o peso dela NÃO entrou na conta. Marque as paredes externas.");
for (var Ub = mb - 1; Ub >= 0; Ub--) {
sb.forEach(function (vc, wc) {
if (vc.pav !== Ub) return;
var xc = vc.gm = rb * vc.t + c(vc.revest, 0) + w(vc.t), yc = x(vc.t);
vc.tr.forEach(function (zc) { var Ac = eb[zc.i] ? Math.max(0, q * v * zc.t - w(zc.t)) : 0; Sb(vc, zc.s0, zc.s1, ((xc + Ac) * vc.H + yc) * zc.L, 0); });
vc.vs.forEach(function (zc) { Sb(vc, zc.x0, zc.x1, (xc * Math.max(0, vc.H - (zc.y1 - zc.y0)) + yc) * (zc.x1 - zc.x0), 0); });
if (Ub === mb - 1 && Tb > 0 && vc.externa) { Rb[wc].push({ s0: 0, s1: vc.E.L, w: xc * Tb }); Sb(vc, 0, vc.E.L, xc * Tb * vc.E.L, 0); }
((Ib[wc] || {}).l || []).forEach(function (zc) { var Ac = zc.s1 > zc.s0 + 1e-9; Sb(vc, Ac ? zc.s0 : zc.s, Ac ? zc.s1 : zc.s, zc.g, zc.q, zc.a); });
});
var Vb = Ab.filter(function (vc) { return vc.pav === Ub; }), Wb = {};
Vb.forEach(function (vc) { var wc = Cb(vc.i); (Wb[wc] = Wb[wc] || []).push(vc); });
Object.keys(Wb).forEach(function (vc) {
var wc = Wb[vc], xc = f(wc, function (Bc) { return Bc.t * Bc.L; }), yc = f(wc, function (Bc) { return Bc.G; }), zc = f(wc, function (Bc) { return Bc.Q; }), Ac = f(wc, function (Bc) { return c(Bc.Ga, 0); });
wc.forEach(function (Bc) {
var Cc = c(Bc.Ga, 0); Bc.Ga = Cc; Bc.grupo = +vc; Bc.Giso = Bc.G; Bc.Qiso = Bc.Q; if (jb.distribuicao !== "isoladas") { Bc.G = yc * Bc.t * Bc.L / xc; Bc.Q = zc * Bc.t * Bc.L / xc; Bc.Ga = Ac * Bc.t * Bc.L / xc; }
var Dc = Bc.Giso + Bc.Qiso > Bc.G + Bc.Q; Bc.Gc = Dc ? Bc.Giso : Bc.G; Bc.Qc = Dc ? Bc.Qiso : Bc.Q;
Bc.Gt = Math.min(Bc.G - Bc.Ga, Bc.Giso - Cc);
});
gb.grupos.push({ pav: Ub, id: +vc, trechos: wc.map(function (Bc) { return Bc.i; }), comprimento: f(wc, function (Bc) { return Bc.L; }), G: yc, Q: zc });
});
if (Ub > 0) {
var Xb = {};
Vb.forEach(function (vc) {
var wc = sb[vc.w], xc = oa(wc, wc.E, vc.s0), yc = oa(wc, wc.E, vc.s1), zc = 0;
sb.forEach(function (Ac, Bc) {
if (Ac.pav !== Ub - 1 || Math.abs(wc.E.c * Ac.E.s - wc.E.s * Ac.E.c) > 0.05 || !Ac.tr.length) return;
var Cc = na(Ac, Ac.E, xc), Dc = na(Ac, Ac.E, yc), Ec = Math.max(wc.t, Ac.t) / 2, Fc = Math.max(Math.abs(Cc.d), Math.abs(Dc.d)); if (Fc > Ec) return;
var Gc = Math.max(-Ec, Math.min(Cc.s, Dc.s)), Hc = Math.min(Ac.E.L + Ec, Math.max(Cc.s, Dc.s)); if (Hc - Gc < 0.01) return;
var Ic = Math.min(1 - zc, (Hc - Gc) / vc.L); if (Ic <= 0) return;
if (Fc > Ac.t / 6 + 1e-3) hb("Parede " + Ya(wc) + " do " + (lb[Ub].nome || Ub + 1) + ": está " + Ra(Fc * 100, 1) + " cm fora do eixo da parede de baixo (" + Ya(Ac) + "). Acima de 1/6 da espessura a parede de baixo abre de um lado: alinhe os eixos.");
else if (Fc > 0.015) ib("Parede " + Ya(wc) + " do " + (lb[Ub].nome || Ub + 1) + ": " + Ra(Fc * 100, 1) + " cm fora do eixo da de baixo. Esse desvio não entra na conta: conferir.");
Gc = Math.max(0, Gc); Hc = Math.min(Ac.E.L, Hc); if (Hc < Gc) { Gc = Hc = Math.max(0, Math.min(Ac.E.L, (Cc.s + Dc.s) / 2)); }
ua(Ac, Gc, Hc, vc.G * Ic, vc.Q * Ic, vc.Ga * Ic); zc += Ic; Xb[vc.w + "|" + Bc] = [vc.w, Bc];
Qb[Bc].push({ s0: Gc, s1: Hc, G: Math.max(vc.G, vc.Giso) * Ic, Q: Math.max(vc.Q, vc.Qiso) * Ic, cheio0: Math.min(Cc.s, Dc.s), cheio1: Math.max(Cc.s, Dc.s), H: wc.H, gm: wc.gm });
});
if (1 - zc > 0.02) { Ob += (vc.G + vc.Q) * (1 - zc); hb("Parede " + Ya(wc) + " do pavimento " + (lb[Ub].nome || Ub + 1) + ": " + Ra((1 - zc) * vc.L, 2) + " m sem parede estrutural embaixo. Isso é transição (viga ou laje que apoia parede): calcule à parte."); }
});
Object.keys(Xb).forEach(function (vc) { var wc = sb[Xb[vc][0]], xc = Xb[vc][1], yc = sb[xc]; wc.vs.forEach(function (zc) { if (!(zc.y0 > 0.05)) return; var Ac = na(yc, yc.E, oa(wc, wc.E, zc.x0)).s, Bc = na(yc, yc.E, oa(wc, wc.E, zc.x1)).s; Rb[xc].push({ s0: Math.min(Ac, Bc), s1: Math.max(Ac, Bc), w: wc.gm * zc.y0 }); }); });
}
}
var Yb = Ab.filter(function (vc) { return vc.pav === 0; }), Zb = f(Yb, function (vc) { return vc.G; }), _b = f(Yb, function (vc) { return vc.Q; });
gb.equilibrio = { aplicadoG: Nb.g, aplicadoQ: Nb.q, baseG: Zb, baseQ: _b, dif: Math.abs(Nb.g + Nb.q - Zb - _b) - Ob };
var $b = [], ac = 0; lb.forEach(function (vc, wc) { ac += c(vc.altura, 0) + c(vc.espLaje, 0); $b[wc] = ac; });
var bc = db.vento || { ativo: false }, cc = bc.ativo !== false, dc = c(bc.v0, 0), ec = b("AcoVento", "./acovento.js"), fc = V(Eb), gc = c(bc.ca, 1.4), hc = bc.vizinhanca ? z : y;
if (cc && !(dc >= 20 && dc <= 60)) { hb("Vento ligado sem velocidade básica V0 válida (de 30 a 50 m/s, mapa da NBR 6123)."); return gb; }
if (cc && !ec) { hb("O motor de vento não carregou."); return gb; }
if (!cc) ib("Vento não considerado: o resultado vale só para a carga vertical e o desaprumo.");
var ic = Sa(sb), jc = g(sb, function (vc) { return vc.t; });
function kc(vc, wc) {
var xc = 1e9, yc = -1e9, zc = 1e9, Ac = -1e9; sb.forEach(function (Bc) { if (wc != null && Bc.pav !== wc) return; [Bc.a, Bc.b].forEach(function (Cc) { var Dc = Cc.x * vc.x + Cc.z * vc.z, Ec = -Cc.x * vc.z + Cc.z * vc.x; xc = Math.min(xc, Ec); yc = Math.max(yc, Ec); zc = Math.min(zc, Dc); Ac = Math.max(Ac, Dc); }); });
return { larg: yc - xc + jc, prof: Ac - zc + jc, l: (xc + yc) / 2, f: (zc + Ac) / 2 };
}
ic.forEach(function (vc) { var wc = kc(vc.u, null), xc = Math.max(wc.larg, Eb); vc.largura = wc.larg; vc.profundidade = wc.prof; vc.classe = bc.classe || (xc <= 20 ? "A" : (xc <= 50 ? "B" : "C")); });
var lc = gb.vento = { ativo: cc, theta: fc, H: Eb, ca: gc, excentricidade: cc ? hc : 0, vizinhanca: !!bc.vizinhanca, direcoes: ic, casos: [], niveis: [], larguraX: ic[0].profundidade, larguraZ: ic[0].largura };
if (cc) { lc.v0 = dc; lc.categoria = bc.categoria || "II"; lc.classe = ic[0].classe === ic[1].classe ? ic[0].classe : ic[0].classe + " e " + ic[1].classe; lc.s1 = c(bc.s1, 1); lc.s3 = c(bc.s3, 1); }
lb.forEach(function (vc, wc) {
var xc = c(vc.altura, 0) + c(vc.espLaje, 0), yc = lb[wc + 1] ? c(lb[wc + 1].altura, 0) + c(lb[wc + 1].espLaje, 0) : 2 * Tb, zc = xc / 2 + yc / 2, Ac = Pb[wc];
var Bc = { pav: wc, z: $b[wc], h: zc, peso: Ac.P, cg: Ac.P > 0 ? { x: Ac.x / Ac.P, z: Ac.z / Ac.P } : null, desaprumo: Ac.P * fc, dir: [] };
ic.forEach(function (Cc) {
var Dc = 0, Ec = 0, Fc = 0, Gc = lb[wc + 1] ? 0 : Tb, Hc = kc(Cc.u, wc); if (cc) { Dc = ec.fatorS2(lc.categoria, Cc.classe, Math.max(5, $b[wc] + Gc)); Dc = typeof Dc === "number" ? Dc : c(Dc && (Dc.valor != null ? Dc.valor : Dc.s2), 0); Ec = dc * lc.s1 * Dc * lc.s3; Fc = 0.613 * Ec * Ec / 1000; }
Bc.dir.push({ s2: Dc, vk: Ec, q: Fc, largura: Hc.larg, F: Fc * gc * Hc.larg * zc, Mp: Fc * gc * Hc.larg * Gc * Gc / 2, e: hc * Hc.larg, l: Hc.l, f: Hc.f });
});
Bc.s2 = Bc.dir[0].s2; Bc.vk = Bc.dir[0].vk; Bc.q = Bc.dir[0].q; Bc.fxVento = Bc.dir[0].F; Bc.fzVento = Bc.dir[1].F; lc.niveis.push(Bc);
});
if (cc && !(lc.niveis[0].s2 > 0)) { hb("Vento: categoria de terreno inválida."); return gb; }
ic.forEach(function (vc, wc) { (cc ? [1, -1] : [0]).forEach(function (xc) { lc.casos.push({ dir: wc, rot: vc.rot, u: vc.u, sinal: xc }); }); });
Ab.forEach(function (vc) { vc.sec = ja(vc.t, vc.L, vc.abas); vc.Vw = []; vc.Mw = []; vc.Vd = []; vc.Md = []; lc.casos.forEach(function () { vc.Vw.push(0); vc.Mw.push(0); vc.Vd.push(0); vc.Md.push(0); }); });
var mc = {};
for (Ub = 0; Ub < mb; Ub++) {
var nc = Ab.filter(function (vc) { return vc.pav === Ub && sb[vc.w].contraventa !== false; }), oc = Ub ? $b[Ub - 1] : 0;
var pc = nc.map(function (vc) { var wc = sb[vc.w], xc = oa(wc, wc.E, (vc.s0 + vc.s1) / 2); return { I: vc.sec.I, x: xc.x, z: xc.z, c: wc.E.c, s: wc.E.s }; });
lc.casos.forEach(function (vc, wc) {
lc.niveis.forEach(function (xc) {
if (xc.pav < Ub) return; var yc = xc.dir[vc.dir], zc = yc.l + vc.sinal * yc.e, Ac = { x: vc.u.x * yc.f - vc.u.z * zc, z: vc.u.z * yc.f + vc.u.x * zc }, Bc = pc.length ? ka(pc, vc.u, Ac) : null, Cc = Bc ? ka(pc, vc.u, xc.cg || Ac) : null;
if (!Bc || !Cc) { mc[vc.rot] = 1; return; }
nc.forEach(function (Dc, Ec) { Dc.Vw[wc] += Bc[Ec] * yc.F; Dc.Mw[wc] += Bc[Ec] * (yc.F * (xc.z - oc) + yc.Mp); Dc.Vd[wc] += Cc[Ec] * xc.desaprumo; Dc.Md[wc] += Cc[Ec] * xc.desaprumo * (xc.z - oc); });
});
});
}
if (Object.keys(mc).length) hb("Sem paredes de contraventamento bastantes (nas duas direções e com braço para a torção): o vento e o desaprumo não têm por onde descer. Faltam paredes estruturais na direção " + Object.keys(mc).join(" e ") + ".");
var qc = jb.argamassa === "parcial" ? 0.8 : 1, rc = mb === 1 && nb === "residencial" && jb.casaTerrea !== false;
Ab.forEach(function (vc) {
var wc = vc.H, xc = wc / vc.t, yc = S(xc), zc = i, Ac = vc.t * vc.L, Bc = vc.L <= P * vc.t + 1e-9, Cc = Bc ? 0.9 : 1, Dc = { itens: [], req: 0 };
vc.lambda = xc; vc.R = yc; vc.pilar = Bc; vc.A = Ac; vc.motivos = [];
if (xc > A + 1e-9) { if (rc && xc <= B + 1e-9) { zc = k; vc.nota = "λ entre 24 e 30 em casa térrea: γm = 3,0"; } else vc.motivos.push("esbeltez " + Ra(xc, 1) + " acima de " + A + ": aumente a espessura ou reduza a altura"); }
if (mb > 2 && vc.t < 0.14 - 1e-9) vc.motivos.push("espessura de " + Ra(vc.t * 100, 0) + " cm: acima de dois pavimentos a parede estrutural tem no mínimo 14 cm");
vc.gm = zc;
function Ec(Jc, Kc, Lc) { var Mc = { nome: Jc, fd: Kc / 1000, fk: Kc * zc / 1000, dados: Lc || {} }; Mc.fpk = Mc.fk / 0.7 / qc; Dc.itens.push(Mc); if (Mc.fpk > Dc.req) { Dc.req = Mc.fpk; vc.governa = Jc; } }
vc.Nd = xb * vc.Gc + yb * vc.Qc; var Fc = xb * vc.Gc + yb * qb * vc.Qc;
Ec("Compressão", vc.Nd / (Ac * yc * Cc), { Nd: vc.Nd });
var Gc = [vc.abas.some(function (Jc) { return Jc.s < vc.t && Jc.larg > 0; }), vc.abas.some(function (Jc) { return Jc.s > vc.L - vc.t && Jc.larg > 0; })], Hc = { s: -1e9 }, Ic = { tau: 0 };
lc.casos.forEach(function (Jc, Kc) {
var Lc = Math.abs(vc.Mw[Kc]), Mc = Math.abs(vc.Md[Kc]), Nc = yb * (Lc + Mc), Oc = yb * (o * Lc + Mc);
[0, 1].forEach(function (Qc) {
var Rc = Qc ? vc.sec.W1 : vc.sec.W0, Sc = R * (Gc[Qc] ? 1 : yc), Tc = vc.Nd / (Ac * yc * Cc) + Oc / (Rc * Sc), Uc = Fc / (Ac * yc * Cc) + Nc / (Rc * Sc), Vc = Tc >= Uc;
Ec("Flexocompressão", Math.max(Tc, Uc), { direcao: Jc.rot, ponta: Qc, Md: Vc ? Oc : Nc, Nd: Vc ? vc.Nd : Fc, principal: Vc ? "uso" : "vento", W: Rc, K: Sc });
var Wc = Nc / Rc - m * vc.Gt / Ac; if (Wc > Hc.s) Hc = { s: Wc, M: Nc, W: Rc, d: Kc, q: Qc, sm: Nc / Rc, sn: m * vc.Gt / Ac };
});
var Pc = Math.abs(vc.Vw[Kc]) + Math.abs(vc.Vd[Kc]); if (yb * Pc / Ac > Ic.tau) Ic = { tau: yb * Pc / Ac, V: yb * Pc, d: Kc };
});
vc.fpkReq = Dc.req; vc.verif = Dc.itens; vc.tracao = Hc; vc.corte = Ic;
});
lb.forEach(function (vc, wc) {
var xc = Ab.filter(function (Dc) { return Dc.pav === wc; }), yc = g(xc, function (Dc) { return Dc.fpkReq; }), zc = c(vc.fbk, 0) > 0 ? X(kb, c(vc.fbk, 0)) : null, Ac = zc || W(kb, yc, false);
if (c(vc.fbk, 0) > 0 && !zc) hb("Pavimento " + (vc.nome || wc + 1) + ": bloco de " + vc.fbk + " MPa fora da tabela (" + I(kb).map(function (Dc) { return Dc.fbk; }).join(", ") + ").");
if (!zc && fb.minimo && Ac && Ac.fbk < fb.minimo[wc]) Ac = X(kb, fb.minimo[wc]) || Ac;
if (!Ac) { var Bc = W(kb, yc, true); Ac = Bc || I(kb)[I(kb).length - 1]; }
var Cc = { pav: wc, id: vc.id, nome: vc.nome || String(wc + 1), altura: c(vc.altura, 0), fpkReq: yc, bloco: Ac, fixado: !!zc, z: $b[wc] }; gb.pavimentos.push(Cc);
xc.forEach(function (Dc) {
Dc.bloco = Ac; Dc.fk = 0.7 * qc * Ac.fpk; Dc.fd = Dc.fk / Dc.gm; Dc.uso = Dc.fpkReq / Ac.fpk; Dc.graute = null;
if (Dc.uso > 1 + 1e-9 || eb[Dc.i]) {
if (Dc.fpkReq <= Ac.fpkG + 1e-9) { Dc.graute = "todos"; Dc.usoG = Dc.fpkReq / Ac.fpkG; ib("Parede " + Ya(sb[Dc.w]) + ", " + Cc.nome + ": grautear todos os furos do trecho (" + Ra(Dc.uso * 100, 0) + "% sem graute, " + Ra(Dc.usoG * 100, 0) + "% com graute)."); }
else Dc.motivos.push("nem com todos os furos grauteados o bloco de " + Ac.fbk + " MPa resiste (precisa de prisma " + Ra(Dc.fpkReq, 1) + " MPa)");
}
var Ec = m * Dc.Gt / Dc.A / 1000, Fc = T(Ac.fa, Ec); Dc.corte = { tau: Dc.corte.tau / 1000, V: Dc.corte.V || 0, d: Dc.corte.d, sigma: Ec, fvk: Fc, fvd: Fc / Dc.gm }; Dc.corte.uso = Dc.corte.tau / Dc.corte.fvd;
var Gc = U(Ac.fa) / Dc.gm, Hc = Dc.tracao, Ic = Hc.s / 1000; Dc.tracao = { sigma: Ic, sn: Hc.sn / 1000, ftd: Gc, Md: Hc.M, W: Hc.W, d: Hc.d, As: 0 };
if (Ic > Gc + 1e-9) {
var Jc = Wa(Dc, Hc, 1, xb * Dc.G + yb * qb * Dc.Q), Kc = Wa(Dc, Hc, 1.4, xb * Dc.G + yb * qb * Dc.Q), Lc = 0.001 * Dc.A * 1e4;
Dc.tracao.Ft = Jc.Ft; Dc.tracao.Ft2 = Jc.Ft2; Dc.tracao.xt = Jc.xt; Dc.tracao.AsCalc = Jc.As; Dc.tracao.AsMin = Lc; Dc.tracao.As14 = Kc.As;
Dc.tracao.As = Math.max(Jc.As, Math.min(Lc, Kc.As));
if (Dc.pilar) { Dc.tracao.AsMin = 0.0015 * Dc.A * 1e4; Dc.tracao.As = Math.max(Jc.As, Dc.tracao.AsMin); Dc.tracao.estribo = "φ5 c/20"; ib("Parede " + Ya(sb[Dc.w]) + ", " + Cc.nome + ", trecho de " + Ra(Dc.L, 2) + " m: é pilar armado. Ferro de 0,30% da seção (metade em cada ponta) e estribo de 5 mm em toda fiada (NBR 16868-1, 12.2 e 12.6)."); }
var Mc = sb[Dc.w], Nc = c(Mc.modulo, 0.20); Dc.furo = ga(Mc);
Dc.tracao.barras = ia(Dc.tracao.As, Dc.furo, { L: Dc.L, D: Dc.sec.c0 + Dc.sec.c1, fora: Math.max(0, Hc.q ? Dc.sec.c1 - (Dc.L - Dc.sec.g) : Dc.sec.c0 - Dc.sec.g), xt: Jc.xt, mod: Nc }, c(jb.bitola, 0));
Dc.corte.dUtil = Math.max(0.5 * Dc.L, Dc.L - (Dc.tracao.barras ? Dc.tracao.barras.y : Nc / 2)); Dc.corte.tau = Dc.corte.V / (Dc.t * Dc.corte.dUtil) / 1000; Dc.corte.uso = Dc.corte.tau / Dc.corte.fvd;
if (!Dc.tracao.barras) Dc.motivos.push("a tração do vento pede " + Ra(Dc.tracao.As, 1) + " cm² em cada ponta, mais do que cabe nos furos da ponta (duas barras por furo, por causa da emenda): ligue outra parede a esta ponta, aumente a espessura ou distribua o vento em mais paredes");
}
if (Dc.corte.uso > 1 + 1e-9) Dc.motivos.push("cisalhamento do vento acima do que a junta resiste (" + Ra(Dc.corte.tau, 2) + " > " + Ra(Dc.corte.fvd, 2) + " MPa)");
Dc.ok = !Dc.motivos.length; Dc.motivos.forEach(function (Oc) { hb("Parede " + Ya(sb[Dc.w]) + ", " + Cc.nome + ", trecho de " + Ra(Dc.s0, 2) + " a " + Ra(Dc.s1, 2) + " m: " + Oc + "."); });
});
Cc.usoMax = g(xc, function (Dc) { return Dc.graute ? Dc.usoG : Dc.uso; });
});
sb.forEach(function (vc, wc) {
var xc = lb[vc.pav].nome || "pavimento " + (vc.pav + 1);
function yc(zc) { var Ac = null; zb.forEach(function (Bc) { if (Bc.i === wc && Math.abs(Bc.si - zc) < 0.02) Ac = { linha: Bc.linha, t: sb[Bc.j].t }; else if (Bc.j === wc && Math.abs(Bc.sj - zc) < 0.02) Ac = { linha: Bc.linha, t: sb[Bc.i].t }; }); return !Ac ? 0 : (Ac.linha ? 1 : Ac.t / 2); }
vc.vs.forEach(function (zc, Ac) {
var Bc = zc.x1 - zc.x0, Cc = vc.H - zc.y1, Dc = gb.pavimentos[vc.pav].bloco, Ec = vc.vs[Ac - 1], Fc = vc.vs[Ac + 1], Gc = "Parede " + Ya(vc) + ", " + xc + ", vão de " + Ra(Bc, 2) + " m";
var Hc = [], Ic = [], Jc = 0, Kc = 0, Lc = false, Mc = false;
function Nc(xd) { return xd.cheio0 <= zc.x0 - 0.30 + 1e-6 && xd.cheio1 >= zc.x1 + 0.30 - 1e-6 && xd.H >= Bc / 2; }
function Oc(xd, yd, zd, Ad, Bd) { xd = Math.max(zc.x0, xd); yd = Math.min(zc.x1, yd); if (yd - xd < 1e-6) return; Hc.push({ a: xd, b: yd, g: zd, q: Ad, local: !!Bd }); Jc += zd * (yd - xd); Kc += Ad * (yd - xd); }
Oc(zc.x0, zc.x1, vc.gm * Math.max(0, Cc) + x(vc.t), 0);
((Ib[wc] || {}).l || []).forEach(function (xd) { if (xd.s1 > xd.s0 + 1e-9) { Oc(xd.s0, xd.s1, xd.g / (xd.s1 - xd.s0), xd.q / (xd.s1 - xd.s0)); return; } if (xd.s > zc.x0 && xd.s < zc.x1) { Ic.push(xd); Jc += xd.g; Kc += xd.q; if (xd.ponto) Mc = true; } });
Rb[wc].forEach(function (xd) { Oc(xd.s0, xd.s1, xd.w, 0); });
Qb[wc].forEach(function (xd) {
if (Math.min(xd.s1, zc.x1) - Math.max(xd.s0, zc.x0) < 1e-6) return;
if (Nc(xd)) { Lc = true; for (var yd = 0; yd < 10; yd++) { var zd = (yd + 0.5) / 10; Oc(zc.x0 + Bc * yd / 10, zc.x0 + Bc * (yd + 1) / 10, xd.gm * Bc * Math.min(zd, 1 - zd), 0); } }
else { Mc = true; Oc(xd.s0, xd.s1, xd.G / (xd.s1 - xd.s0), xd.Q / (xd.s1 - xd.s0), true); }
});
if (Cc < 0.19 - 0.006) {
if (Mc) hb(Gc + ": sobre ele há carga concentrada ou ponta de parede, e só " + Ra(Math.max(0, Cc) * 100, 0) + " cm até a laje. Não cabe canaleta: é preciso uma viga de concreto, calculada à parte.");
else ib(Gc + ": " + (Cc < 0.01 ? "vai até a laje, sem verga" : "só há " + Ra(Cc * 100, 0) + " cm até a laje, e a canaleta tem 19") + ". Quem vence esse vão é a laje, com " + Ra((Jc + Kc) / Bc, 1) + " kN/m em cima: este cálculo não verifica isso, calcular à parte.");
return;
}
var Pc = Bc > 1.0 + 0.005 ? 0.30 : 0.15, Qc = Ec ? zc.x0 - Ec.x1 : zc.x0 + yc(0), Rc = Fc ? Fc.x0 - zc.x1 : vc.E.L - zc.x1 + yc(vc.E.L), Sc = Math.min(Qc, Rc);
if (Sc < 0.15 - 0.005) hb(Gc + ": a verga tem só " + Ra(Math.max(0, Sc) * 100, 0) + " cm de apoio de um lado; o mínimo é 15 cm. Afaste o vão da ponta ou do outro vão.");
else if (Sc < Pc - 0.005) ib(Gc + ": apoio de " + Ra(Sc * 100, 0) + " cm de um lado, e para vão acima de 1,00 m a prática é 30 cm. Grautear o furo do apoio e conferir a compressão ali.");
if (Fc && Fc.x0 - zc.x1 < 2 * Pc - 0.005 && Fc.x0 - zc.x1 >= 0.15 - 0.005) ib(Gc + ": o pedaço de " + Ra((Fc.x0 - zc.x1) * 100, 0) + " cm até o vão seguinte apoia as duas vergas. Fazer uma verga só, corrida sobre os dois vãos, e grautear esse pedaço inteiro.");
var Tc = null, Uc = null, Vc = Math.min(Pc, Sc), Wc = Math.max(1, Math.min(4, Math.floor((Cc + 0.01) / 0.20)));
for (var Xc = 1; Xc <= Wc && !(Tc && Tc.ok && Tc.flecha.ok); Xc++) {
if (Tc && Tc.ok) Uc = Tc;
var Yc = 0.20 * Xc - 0.01, Zc = Yc - (Xc === 1 ? 0.045 : 0.06), _c = Bc + Math.min(Yc, 0.30), $c = 0.7 * qc * Dc.fpkG / i, ad = _c / Yc < 3, bd, cd, dd = _c / Bc;
var ed = _(_c, Hc.map(function (xd) { return { a: (xd.a - zc.x0) * dd, b: (xd.b - zc.x0) * dd, w: (xb * xd.g + yb * xd.q) / (xd.local ? dd : 1) }; }), Ic.map(function (xd) { return { x: (xd.s - zc.x0) * dd, P: (xb * xd.g + yb * xd.q) * (xd.ponto ? 1 : dd) }; })), fd = ed.M, gd = ed.V;
if (ad) { var hd = Y(vc.t, Zc, $c, fd, M, Yc).ok; cd = Math.min(2 / 3 * Yc, 0.7 * _c); bd = { ok: hd, motivo: hd ? null : "a compressão no alto da verga passa do limite: use bloco mais forte ou verga mais alta", As: fd / (M * 1000 * cd) * 1e4, AsMin: 0.0010 * vc.t * Zc * 1e4, x: null, z: cd }; } else bd = Y(vc.t, Zc, $c, fd, M, Yc);
if (bd.As == null) { Tc = { ok: false, motivo: bd.motivo, fiadas: Xc, h: Yc, L: _c, Md: fd, Vd: gd, flecha: { w: 0, lim: 0, ok: false } }; continue; }
var id = Math.max(bd.As, bd.AsMin), jd = function (xd) { return fa(Vc, Zc, xd).ok; }, kd = bb(id, 0, 2, pb, jd), ld = !kd && !!bb(id, 0, 2, pb), md = Z(vc.t, Zc, gd, kd ? kd.area : id, Dc.fpkG), nd = Xc > 1 ? ca(vc.t, Dc.fgk) : 0, od = md.asw > 0 || Xc > 1 ? da(Math.max(md.asw, nd), Zc) : null;
Tc = { ok: bd.ok && !!kd && md.ok && (Xc > 1 ? !!od : !md.asw), motivo: bd.motivo || (ld ? "o ferro não ancora no apoio de " + Ra(Vc * 100, 0) + " cm" : !kd ? "armadura não cabe em duas barras" : (!md.ok ? "o cortante passa do limite da alvenaria" : (md.asw && Xc === 1 ? "precisa de estribo" : (Xc > 1 && !od ? "o estribo não cabe" : null)))), fiadas: Xc, h: Yc, d: Zc, L: _c, Md: fd, Vd: gd, x: bd.x, z: bd.z, AsCalc: bd.As, AsMin: bd.AsMin, As: id, barras: kd, corte: md, estribo: od, aswMin: nd, vigaParede: ad, ancoragem: kd ? fa(Vc, Zc, kd.fi) : null,
pele: Xc >= 4 ? { n: Math.floor((2 / 3 * Yc - 0.05) / 0.20 + 1e-6), fi: 10 } : null };
var pd = _(_c, Hc.map(function (xd) { return { a: (xd.a - zc.x0) * dd, b: (xd.b - zc.x0) * dd, w: (xd.g + J[nb] * xd.q) / (xd.local ? dd : 1) }; }), Ic.map(function (xd) { return { x: (xd.s - zc.x0) * dd, P: (xd.g + J[nb] * xd.q) * (xd.ponto ? 1 : dd) }; }));
Tc.Mserv = pd.M; Tc.flecha = ea(_c, vc.t, Zc, kd ? kd.area : id, Dc, pb, pd.M);
if (!Tc.ok && Xc === Wc && bd.ok && kd && md.ok && od) { Tc.ok = true; Tc.motivo = null; }
}
if (!Tc.ok && Uc) Tc = Uc;
if (Tc.ok && !Tc.flecha.ok) ib(Gc + ": a verga resiste, mas pode descer " + Ra(Tc.flecha.w * 1000, 1) + " mm com o tempo, e a norma aceita " + Ra(Tc.flecha.lim * 1000, 1) + " mm onde há alvenaria em cima (NBR 16868-1, 10.3.1). Se couber, suba a verga ou use viga de concreto; senão, conferir a esquadria e o revestimento.");
function qd(xd, yd) {
var zd = xb * (vc.gm * Math.max(0, Cc) + x(vc.t)) * (yd - xd); function Ad(Bd) { return Math.max(0, Math.min(Bd.s1, yd) - Math.max(Bd.s0, xd)); }
((Ib[wc] || {}).l || []).forEach(function (Bd) { var Cd = xb * Bd.g + yb * Bd.q; if (Bd.s1 > Bd.s0 + 1e-9) zd += Cd * Ad(Bd) / (Bd.s1 - Bd.s0); else if (Bd.s >= xd - 1e-6 && Bd.s <= yd + 1e-6 && !(Bd.s > zc.x0 && Bd.s < zc.x1)) zd += Cd; });
Rb[wc].forEach(function (Bd) { zd += xb * Bd.w * Ad(Bd); });
Qb[wc].forEach(function (Bd) {
var Cd = (xb * Bd.G + yb * Bd.Q) / (Bd.s1 - Bd.s0); zd += Cd * Ad(Bd);
if (Math.min(Bd.s1, zc.x1) - Math.max(Bd.s0, zc.x0) > 1e-6 && Nc(Bd)) zd += Math.max(0, Cd * (Math.min(Bd.s1, zc.x1) - Math.max(Bd.s0, zc.x0)) - xb * Bd.gm * Bc * Bc / 4) / 2;
});
return zd;
}
Tc.canaleta = { ok: Tc.ok, motivo: Tc.motivo, Md: Tc.Md };
if (!Tc.ok) { var rd = 0.20 * Wc - 0.01, sd = rd - (Wc === 1 ? 0.045 : 0.06); Tc.canaleta.MdLimite = $() ? $().limiteCanaleta(vc.t, sd, 0.7 * qc * Dc.fpkG / i) : null; }
if ($() && (zc.concreto || !Tc.ok)) {
var td = Math.min(Ec ? (zc.x0 - Ec.x1) / 2 : zc.x0 - yc(0), Fc ? (Fc.x0 - zc.x1) / 2 : vc.E.L - zc.x1 - yc(vc.E.L)), ud = { a: Bc, t: vc.t, gm: vc.gm, gg: xb, gq: yb, uso: nb, fck: c(jb.fckViga, 25), caa: c(jb.caaViga, 2), sobAlvenaria: Qb[wc].some(function (xd) { return Math.min(xd.s1, zc.x1) - Math.max(xd.s0, zc.x0) > 0.01; }), fd: 0.7 * qc * Dc.fpk / i, fdG: 0.7 * qc * Dc.fpkG / i, revest: c(vc.revest, 0), esforcos: _, sobreApoio: function (xd) { return Math.max(qd(zc.x0 - xd, zc.x0), qd(zc.x1, zc.x1 + xd)); }, nome: "VC",
dist: Hc.map(function (xd) { return { a: xd.a - zc.x0, b: xd.b - zc.x0, g: xd.g, q: xd.q, local: xd.local }; }), conc: Ic.map(function (xd) { return { x: xd.s - zc.x0, g: xd.g, q: xd.q, ponto: xd.ponto }; }) };
if (!zc.concreto) Tc.proposta = Xa($().propor(ud, aa(zc.y1, vc.H), ba(td, c(vc.modulo, 0.20))));
else {
var vd = zc.concreto.h > Cc + 0.006 ? { ok: false, motivo: "a viga de concreto não cabe mais entre o vão e a laje" } : (zc.concreto.ap > td + 0.012 ? { ok: false, motivo: "o apoio da viga de concreto não cabe mais na parede" } : $().propor(ud, [zc.concreto.h], [zc.concreto.ap])), wd = Tc.canaleta;
Tc = { tipo: "concreto", ok: vd.ok, motivo: vd.motivo, fiadas: Math.max(1, Math.round(zc.concreto.h / 0.20)), h: zc.concreto.h, d: vd.d, L: vd.Lef || Bc, Md: vd.Md || 0, Vd: vd.Vd || 0, barras: vd.barras || null, estribo: vd.estribo || null, viga: vd.ok ? vd : null, canaleta: wd, apoioViga: zc.concreto.ap };
if (!vd.ok) Tc.proposta = Xa($().propor(ud, aa(zc.y1, vc.H), ba(td, c(vc.modulo, 0.20)))); else if (vd.contato.graute) ib(Gc + ": o apoio da viga de concreto pede os furos de baixo grauteados até o chão, " + Ra(zc.concreto.ap * 100, 0) + " cm de cada lado.");
if (vd.ok && wd.ok) ib(Gc + ": a canaleta também passa aqui. A viga de concreto pode voltar a ser canaleta.");
}
}
Tc.vaoId = zc.id == null ? null : zc.id; Tc.parede = vc.id; Tc.nome = Ya(vc); Tc.pav = vc.pav; Tc.vao = Bc; Tc.x0 = zc.x0; Tc.x1 = zc.x1; Tc.y1 = zc.y1; Tc.janela = zc.y0 > 0.05; Tc.g = Jc / Bc; Tc.q = Kc / Bc; Tc.apoio = Tc.tipo === "concreto" ? Tc.apoioViga : Pc; Tc.apoioDisponivel = Sc; Tc.arco = Lc; Tc.cargaLocal = Mc;
gb.vergas.push(Tc); if (!Tc.ok) hb("Verga do vão de " + Ra(Bc, 2) + " m da parede " + Tc.nome + " (" + xc + "): " + (Tc.motivo || "não passa") + (Tc.tipo === "concreto" ? ". Refaça a viga, reduza o vão ou afaste o vão da ponta." : ". Suba a verga, reduza o vão ou use viga de concreto.") + (Tc.cargaLocal ? " Se a parede de cima foi desenhada em pedaços que se encontram sobre este vão, desenhe como uma parede só: a carga dela passa a ir para os lados." : ""));
});
});
var sc = g(ic, function (vc) { return vc.largura; });
if (sc > 24) ib("Edificação com " + Ra(sc, 1) + " m em planta: prever junta de dilatação (no máximo a cada 24 m).");
if (kb === "concreto" && sb.some(function (vc) { return Math.abs(vc.t - 0.14) > 0.006; })) ib("A relação entre bloco e prisma usada aqui foi levantada para bloco de concreto de 14 cm. Nas outras larguras, confirmar o prisma com o fabricante ou por ensaio.");
if (kb !== "concreto") ib("O prisma do bloco cerâmico é o valor de referência da Tabela F.1 da NBR 16868-1, para bloco de 14 x 29 cm" + (kb === "ceramico" ? " de parede vazada" : " de parede maciça") + ". Há fabricante que declara menos: confirmar com o fabricante ou por ensaio antes de comprar.");
sb.forEach(function (vc) { var wc = E[pb][(vc.externa ? 0 : 2) + (vc.t >= 0.14 - 1e-9 ? 0 : 1)], xc = wc * (vc.vs.length ? 0.85 : 1), yc = pb === "concreto" ? wc * (vc.vs.length ? 0.70 : 0.80) : xc; if (vc.E.L > yc + 1e-6) ib("Parede " + Ya(vc) + ob(vc) + ": " + Ra(vc.E.L, 2) + " m sem junta de controle; o limite aqui é " + Ra(xc, 1) + " m" + (vc.externa ? " (externa)" : " (interna)") + (yc < xc - 1e-6 ? ", ou " + Ra(yc, 1) + " m se o bloco não for curado a vapor" : "") + ". Prever junta ou armadura horizontal nas juntas."); });
if (mb > 1) ib("Edifício de " + mb + " pavimentos: o dano acidental e o colapso progressivo (NBR 16868-1, Anexo A) não são verificados aqui. Conferir à parte.");
Yb.forEach(function (vc) { var wc = 0; vc.Mw.forEach(function (xc, yc) { wc = Math.max(wc, Math.abs(xc) + Math.abs(vc.Md[yc])); }); gb.base.push({ parede: sb[vc.w].id, nome: Ya(sb[vc.w]), trecho: vc.i, L: vc.L, G: vc.G / vc.L, Q: vc.Q / vc.L, total: (vc.G + vc.Q) / vc.L, M: wc }); });
gb.trechos = Ab.map(function (vc) {
var wc = sb[vc.w], xc = oa(wc, wc.E, vc.s0), yc = oa(wc, wc.E, vc.s1);
return { i: vc.i, parede: wc.id, nome: Ya(wc), pav: vc.pav, s0: e(vc.s0), s1: e(vc.s1), L: vc.L, t: vc.t, H: vc.H, a: xc, b: yc, grupo: vc.grupo, G: vc.G, Q: vc.Q, Giso: vc.Giso, Qiso: vc.Qiso, Gc: vc.Gc, Qc: vc.Qc, Gt: vc.Gt, Ga: vc.Ga, cv: wc.contraventa !== false, g: vc.G / vc.L, q: vc.Q / vc.L, Nd: vc.Nd, lambda: vc.lambda, R: vc.R, pilar: vc.pilar, gm: vc.gm, nota: vc.nota || null,
abas: vc.abas, sec: vc.sec, verif: vc.verif, governa: vc.governa, fpkReq: vc.fpkReq, bloco: vc.bloco, fk: vc.fk, fd: vc.fd, uso: vc.uso, usoG: vc.usoG || null, graute: vc.graute, corte: vc.corte, tracao: vc.tracao, Vw: vc.Vw, Mw: vc.Mw, Vdes: vc.Vd, Mdes: vc.Md, ok: vc.ok, motivos: vc.motivos, pesoM2: wc.gm };
});
gb.laje = { area: Hb.area, g: Hb.total.g, q: Hb.total.q, continua: jb.lajeContinua !== false }; gb.vedacao = f(Jb, function (vc) { return vc; }); gb.agua = f(Kb, function (vc) { return vc; }); gb.sacada = Hb.sacada; gb.material = kb; gb.parcial = qc < 1; gb.distribuicao = jb.distribuicao === "isoladas" ? "isoladas" : "grupos"; gb.psi0 = qb; gb.gama = rb; gb.uso = nb;
gb.pesoGraute = { furoACada: u, parede: w(sb[0].t), cinta: x(sb[0].t) };
gb.naoVerificado = ["fundação (o relatório dá a carga por metro na base)", "as lajes, e o vão de parede que vai até a laje", "compressão localizada no apoio da verga de canaleta", "colapso progressivo", cc ? "fissuração em serviço" : "deslocamento e fissuração em serviço", "flexão da parede fora do plano: vento direto na parede e momento da laje que apoia de um lado só ou em balanço", "a platibanda como peça em balanço", "escada e cobertura leve (arrancamento do vento): entram só como carga, se informadas" + (d(db.aguaFora).length ? "; o peso da água de " + db.aguaFora.join(", ") + ", que não tem como ser lido na ficha" : Object.keys(Mb).length ? "; a parte da caixa d'água que cai fora da laje e das paredes (ver os avisos)" : f(Kb, function (vc) { return vc; }) > 0 ? "" : "; caixa d'água: não há nenhuma sobre as lajes do desenho, e o peso dela não entrou"), "incêndio"];
if (!cc) gb.naoVerificado.unshift("o vento");
var tc = b("AlvMapa", "./alvmapa.js"), uc = gb.estabilidade = tc && tc.estabilidade ? tc.estabilidade(gb) : { ok: false };
if (!uc.ok) { gb.naoVerificado.push("estabilidade global (γz)" + (cc && uc.motivo ? ": " + uc.motivo.charAt(0).toLowerCase() + uc.motivo.slice(1).replace(/\.$/, "") : "")); if (cc && uc.motivo) ib("Estabilidade global não conferida: " + uc.motivo); }
else if (!uc.passa) hb("O prédio inclina demais com o vento: a carga vertical fora do lugar soma " + (isFinite(uc.gz) ? Ra(uc.segunda * 100, 1) : "mais de 100") + "% ao efeito do vento, e a norma aceita 10% (γz " + (isFinite(uc.gz) ? Ra(uc.gz, 3) + ", limite 1,10" : "fora da escala") + "; NBR 16868-1, 9.1.3). Ponha mais parede estrutural na direção do vento, paredes mais compridas ou bloco mais forte.");
gb.ok = !gb.erros.length;
return gb;
}
function Wa(db, eb, fb, gb) {
var hb = m * db.Gt / db.A, ib = (eb.M * fb / eb.W - hb) / 1000, jb = (hb + eb.M * fb / (eb.q ? db.sec.W0 : db.sec.W1)) / 1000, kb = (db.sec.c0 + db.sec.c1) * ib / (ib + jb), lb = 0.5 * ib * 1000 * kb * db.t;
lb += f(db.abas.filter(function (ob) { return eb.q ? ob.s > db.L - kb : ob.s < kb; }), function (ob) { return ob.larg * ob.esp * ib * 1000 * Math.max(0, 1 - (eb.q ? db.L - ob.s : ob.s) / kb); });
var mb = 0; if (db.lambda > 16) { var nb = gb * db.H * db.H / (3600 * db.t); mb = nb * ab(gb / (db.A * db.fk * 1000)) / Math.max(0.1, 0.8 * db.L) * (db.L / db.t); lb += mb; }
return { As: lb / (0.5 * M * 1000) * 1e4, Ft: lb, Ft2: mb, xt: kb };
}
function Xa(db) { return db.ok ? { ok: true, h: db.h, ap: db.ap, w: e(db.a), arm: db.arm, barras: db.barras, estribo: db.estribo, fck: db.fck, Md: db.Md, aproveitamento: db.aproveitamento } : { ok: false, motivo: db.motivo }; }
function Ya(db) { return String(db.nome || db.id); }
function Za(db, eb, fb) {
fb = fb || {}; var gb = { entrada: null, avisos: [], paredes: {} }, hb = fb.cargas || {}, ib = fb.ids || null, jb = fb.uso || "residencial";
var kb = d(db && db.caixas).filter(function (Bb) { return Bb && Bb.tipo === "parede" && c(Bb.comprimento, 0) > 0.05 && (ib ? ib.indexOf(String(Bb.id)) >= 0 : !!(Bb.graute && Bb.graute.ativo)); });
if (!kb.length) { gb.avisos.push("Nenhuma parede marcada como alvenaria estrutural."); return gb; }
if (kb.some(function (Bb) { return !!Bb.arco; })) { gb.avisos.push("Parede curva não entra no cálculo: ela foi deixada de fora."); kb = kb.filter(function (Bb) { return !Bb.arco; }); }
var lb = [], mb = 0;
kb.map(function (Bb) { return { c: Bb, y0: c(Bb.cy, 0) - c(Bb.altura, 0) / 2, H: c(Bb.altura, 0) }; }).sort(function (Bb, Cb) { return Bb.y0 - Cb.y0; }).forEach(function (Bb) {
var Cb = lb.length ? lb[lb.length - 1] : null; if (!Cb || Bb.y0 - Cb.y0 > 0.8) { Cb = { y0: Bb.y0, H: 0, l: [] }; lb.push(Cb); }
Cb.l.push(Bb); Cb.H = Math.max(Cb.H, Bb.H);
});
var nb = d(db.caixas).filter(function (Bb) { return Bb && Bb.tipo === "laje"; }), ob = [], pb = [], qb = [];
var rb = 0, sb = {}; function tb(Bb, Cb) {
function Db(Hb, Ib) { return Math.sqrt((Hb.x - Ib.x) * (Hb.x - Ib.x) + (Hb.z - Ib.z) * (Hb.z - Ib.z)); }
for (var Eb = pb.length - 1; Eb >= 0; Eb--) { var Fb = pb[Eb]; if (Fb.pav >= Cb || sb[Cb + "|" + Fb.nome]) continue; if ((Db(Fb.a, Bb.a) < 0.15 && Db(Fb.b, Bb.b) < 0.15) || (Db(Fb.a, Bb.b) < 0.15 && Db(Fb.b, Bb.a) < 0.15)) { sb[Cb + "|" + Fb.nome] = 1; return Fb.nome; } }
var Gb = "P" + (++rb); sb[Cb + "|" + Gb] = 1; return Gb;
}
lb.forEach(function (Bb) {
var Cb = []; Bb.lj = nb.filter(function (Db) { var Eb = false; Bb.l.forEach(function (Fb) { if (!Ca(Db, Fb.y0 + Fb.H)) return; Eb = true; Fb.temLaje = true; }); return Eb; });
Bb.l.forEach(function (Db) { if (!Db.temLaje) return; var Eb = Cb.filter(function (Fb) { return Math.abs(Fb.H - Db.H) <= 0.05; })[0]; if (!Eb) Cb.push(Eb = { H: Db.H, L: 0 }); Eb.H = Math.max(Eb.H, Db.H); Eb.L += c(Db.c.comprimento, 0); });
Cb.sort(function (Db, Eb) { return Eb.L - Db.L || Eb.H - Db.H; }); if (Cb.length) Bb.H = Cb[0].H;
});
lb.forEach(function (Bb, Cb) {
var Db = Bb.y0 + Bb.H, Eb = Cb === lb.length - 1, Fb = lb[Cb + 1], Gb = Fb ? Fb.y0 - Db : 0, Hb = d(fb.niveis).filter(function (Ub) { return Math.abs(c(Ub.cota, 1e9) - Bb.y0) < 0.4; })[0];
var Ib = Bb.lj, Jb = g(Ib, function (Ub) { return c(Ub.altura, 0); }) || c(fb.espLaje, 0.10);
if (!(Gb > 0.02)) Gb = Jb;
ob.push({ id: "pav" + Cb, nome: (Hb && Hb.nome) || (Cb ? Cb + "º pavimento" : "Térreo"), altura: e(Bb.H), espLaje: e(Gb), fbk: fb.fbk ? fb.fbk[Cb] : null, y0: Bb.y0, cobertura: Eb });
var Kb = Eb ? c(hb.qCob, t.cobertura) : c(hb.q, t[jb] || 1.5), Lb = Eb ? c(hb.telhado, t.telhado) : c(hb.revPiso, t.revPiso);
function Mb(Ub, Vb, Wb, Xb) { var Yb = Ub.map(function (ac) { return ac.x; }), Zb = Ub.map(function (ac) { return ac.z; }), _b = Math.max.apply(null, Yb) - Math.min.apply(null, Yb), $b = Math.max.apply(null, Zb) - Math.min.apply(null, Zb); qb.push({ id: Wb, nome: /^laje suposta/.test(String(Wb)) ? String(Wb) : "L" + (++mb), pav: Cb, contorno: Ub, furos: Xb || [], esp: Vb, g: e((c(hb.gLaje, 0) || Vb * t.concretoArmado) + Lb), extra: e(Lb), q: Kb, tipo: fb.lajeTipo === "unidirecional" ? "unidirecional" : "macica", dir: _b <= $b ? { x: 1, z: 0 } : { x: 0, z: 1 } }); }
Ib.forEach(function (Ub) {
var Vb = Da(Ub); Mb(Vb, c(Ub.altura, 0.1), Ub.id, Ea(Ub));
});
if (!Ib.length && fb.lajeAuto !== false) {
var Nb = []; Bb.l.forEach(function (Ub) { var Vb = _a(Ub.c); Nb.push(Vb.a, Vb.b); });
var Ob = Nb.map(function (Ub) { return Ub.x; }), Pb = Nb.map(function (Ub) { return Ub.z; }), Qb = Math.min.apply(null, Ob), Rb = Math.max.apply(null, Ob), Sb = Math.min.apply(null, Pb), Tb = Math.max.apply(null, Pb);
if (Rb - Qb > 0.5 && Tb - Sb > 0.5) { Mb([{ x: Qb, z: Sb }, { x: Rb, z: Sb }, { x: Rb, z: Tb }, { x: Qb, z: Tb }], c(fb.espLaje, 0.10), "laje suposta " + (Cb + 1)); gb.avisos.push(ob[Cb].nome + ": não há laje modelada sobre estas paredes. Usei o retângulo que envolve as paredes (" + Ra((Rb - Qb) * (Tb - Sb), 1) + " m²), laje de " + Ra(c(fb.espLaje, 0.10) * 100, 0) + " cm. Modele a laje para o cálculo ficar exato. Se ali não houver laje (só telhado), o topo da parede fica solto e este resultado não vale."); }
}
Bb.l.forEach(function (Ub) {
var Vb = Ub.c, Wb = _a(Vb), Xb = fb.familiaDe ? fb.familiaDe(Vb) : null, Yb = (Xb && fb.larguraDe ? fb.larguraDe(Xb) : 0) || c(Vb.espessura, 0.14), Zb = d(eb && eb[Vb.id] && eb[Vb.id].aceitos), _b = tb(Wb, Cb), $b = $() && Vb.graute && Vb.graute.vergas ? $().lerEscolhas(Vb.graute.vergas) : {};
gb.paredes[Vb.id] = { pav: Cb, nome: _b, familia: Xb, t: Yb };
if (!Ub.temLaje && Ub.H - Bb.H > 0.25 && Ib.length) gb.avisos.push("Parede " + _b + " (" + ob[Cb].nome + ") passa " + Ra(Ub.H - Bb.H, 2) + " m da altura da laje: a laje apoia no meio dela, e o trecho de cima entra só como peso. Para o vento nele, informe a medida em Platibanda. Conferir a cinta na altura da laje.");
else if (!Ub.temLaje && Math.abs(Ub.H - Bb.H) > 0.25) gb.avisos.push("Parede " + _b + " (" + ob[Cb].nome + ") tem " + Ra(Ub.H, 2) + " m e o pavimento, " + Ra(Bb.H, 2) + " m: ela não chega à laje. Conferir se é estrutural.");
pb.push({ id: String(Vb.id), nome: _b, pav: Cb, a: Wb.a, b: Wb.b, t: Yb, altura: e(Ub.H), modulo: Xb && fb.moduloDe ? fb.moduloDe(Xb) : null, familia: Xb, revest: c(hb.revParede, Math.max(t.revParede, c(fb.revestDe && fb.revestDe(Vb), 0))), externa: false, soltoA: !!(Vb.vinculoSolto && Vb.vinculoSolto.a), soltoB: !!(Vb.vinculoSolto && Vb.vinculoSolto.b),
vaos: Zb.map(function (ac) { return { id: ac.id, x0: e(c(ac.x0, 0) + Wb.L / 2), x1: e(c(ac.x1, 0) + Wb.L / 2), y0: e(c(ac.y0, 0)), y1: e(c(ac.y1, Ub.H)), concreto: ac.id != null && $b[ac.id] ? $b[ac.id] : null }; }) });
});
});
var ub = {}; kb.forEach(function (Bb) { ub[Bb.id] = 1; }); var vb = [], wb = kb.filter(function (Bb) { return Bb.faseDemolida && String(Bb.faseDemolida) !== "Nenhum"; }).length, xb = [], yb = 0, zb = [];
d(db.caixas).forEach(function (Bb) {
if (!Bb || Bb.tipo !== "parede" || ub[Bb.id] || !(c(Bb.comprimento, 0) > 0.05) || !(c(Bb.altura, 0) > 0.05)) return;
var Cb = c(Bb.cy, 0) - c(Bb.altura, 0) / 2, Db = -1; lb.forEach(function (Gb, Hb) { if (Gb.y0 + Gb.H <= Cb + 0.35) Db = Hb; }); if (Db < 0 && Math.abs(Cb - lb[0].y0) > 0.5) return;
var Eb = _a(Bb), Fb = Eb.L * c(Bb.altura, 0); d(eb && eb[Bb.id] && eb[Bb.id].aceitos).forEach(function (Gb) { Fb -= Math.max(0, c(Gb.x1, 0) - c(Gb.x0, 0)) * Math.max(0, c(Gb.y1, 0) - c(Gb.y0, 0)); });
if (Db < 0) { zb.push({ id: String(Bb.id), a: Eb.a, b: Eb.b, g: e(c(hb.vedacao, t.vedacao) * c(Bb.espessura, 0.14) * Math.max(0, Fb) / Eb.L) }); return; }
xb.push({ id: String(Bb.id), pav: Db, a: Eb.a, b: Eb.b, g: e(c(hb.vedacao, t.vedacao) * c(Bb.espessura, 0.14) * Math.max(0, Fb) / Eb.L), nome: "Parede de vedação " + (++yb) + " sobre a laje do " + ob[Db].nome });
});
d(fb.reservatorios).forEach(function (Bb, Cb) {
var Db = c(Bb.volume_L, 0) * 0.01, Eb = Math.max(0.5, c(Bb.lado, 1)), Fb = Bb.nome || "Caixa d'água", Gb = -1; lb.forEach(function (Hb, Ib) { if (Hb.y0 + Hb.H <= c(Bb.y, -1e9) + 0.35) Gb = Ib; }); if (Gb < 0) return;
if (!(Db > 0)) {
vb.push(Fb + " (" + ob[Gb].nome + ")");
gb.avisos.push(Fb + " sobre a laje do " + ob[Gb].nome + (c(Bb.junto_L, 0) > 0 ? ": " + Ra(Bb.junto_L, 0) + " L de água em caixas que a peça não diz onde apoiam. O peso (" + Ra(Bb.junto_L * 0.01, 1) + " kN) NÃO entrou: desenhe as caixas separadas." : " sem volume na ficha: o peso da água NÃO entrou. Informe o volume no tipo da peça ou use uma caixa que tenha.")); return;
}
[[Eb / 2, 0], [0, Eb / 2]].forEach(function (Hb, Ib) { xb.push({ id: String(Bb.id || "caixa" + Cb) + "-" + Ib, pav: Gb, a: { x: e(Bb.x - Hb[0]), z: e(Bb.z - Hb[1]) }, b: { x: e(Bb.x + Hb[0]), z: e(Bb.z + Hb[1]) }, g: Db / 2 / Eb, agua: true, grupo: String(Bb.id || "caixa" + Cb), nome: Fb + " de " + Ra(c(Bb.volume_L, 0), 0) + " L sobre a laje do " + ob[Gb].nome }); });
});
var Ab = lb.map(function (Bb) { return d(db.caixas).filter(function (Cb) { return Cb && Cb.tipo === "parede" && c(Cb.comprimento, 0) > 0.05 && Math.abs(c(Cb.cy, 0) - c(Cb.altura, 0) / 2 - Bb.y0) < 0.8; }).map(function (Cb) { var Db = _a(Cb); return { a: Db.a, E: ma(Db) }; }); });
pb.forEach(function (Bb) {
var Cb = ma(Bb), Db = [0, 0];
[0.2, 0.5, 0.8].forEach(function (Eb) {
var Fb = oa(Bb, Cb, Cb.L * Eb);
[1, -1].forEach(function (Gb, Hb) {
var Ib = -Cb.s * Gb, Jb = Cb.c * Gb; if (!qb.some(function (Kb) { return Kb.pav === Bb.pav && wa(Kb.contorno, Fb.x + Ib * 0.3, Fb.z + Jb * 0.3); })) { Db[Hb]++; return; }
if (!Ab[Bb.pav].some(function (Kb) { var Lb = Ib * Kb.E.s - Jb * Kb.E.c; if (Math.abs(Lb) < 0.17) return false; var Mb = Kb.a.x - Fb.x, Nb = Kb.a.z - Fb.z, Ob = (Mb * Kb.E.s - Nb * Kb.E.c) / Lb, Pb = (Mb * Jb - Nb * Ib) / Lb; return Ob > 0.3 && Pb > -0.1 && Pb < Kb.E.L + 0.1; })) Db[Hb]++;
});
});
Bb.externa = Db[0] > 1 || Db[1] > 1;
});
if (wb) gb.avisos.push((wb > 1 ? wb + " paredes marcadas como demolidas entraram" : "Uma parede marcada como demolida entrou") + " no cálculo como estrutura. Tire a marca de Graute e armadura " + (wb > 1 ? "delas" : "dela") + " se não vão existir na obra pronta.");
gb.entrada = { obra: fb.obra || "", material: fb.material || "concreto", uso: jb, pavimentos: ob, paredes: pb, lajes: qb, lineares: xb, aguaFora: vb, vedacaoTerreo: zb, pontuais: d(fb.pontuais), vento: fb.vento || { ativo: false }, platibanda: c(fb.platibanda, 0), opcoes: fb.opcoes || {} };
return gb;
}
function _a(db) { var eb = c(db.comprimento, 0), fb = Math.cos(c(db.rotY, 0)), gb = Math.sin(c(db.rotY, 0)); function hb(ib) { return { x: e(c(db.cx, 0) + ib * fb), z: e(c(db.cz, 0) - ib * gb) }; } return { a: hb(-eb / 2), b: hb(eb / 2), L: eb }; }
function $a(db) { var eb = Math.cos(c(db.rotY, 0)), fb = Math.sin(c(db.rotY, 0)), gb = c(db.comprimento, 0) / 2, hb = c(db.espessura, 0) / 2; return [[-gb, -hb], [gb, -hb], [gb, hb], [-gb, hb]].map(function (ib) { return { x: c(db.cx, 0) + ib[0] * eb + ib[1] * fb, z: c(db.cz, 0) - ib[0] * fb + ib[1] * eb }; }); }
function ab(db) { var eb = [[0, 1], [0.1, 0.88], [0.2, 0.77], [0.3, 0.65], [0.4, 0.53], [0.5, 0.42], [0.6, 0.30]]; if (db >= 0.6) return 0.30; for (var fb = 0; fb < 6; fb++) if (db <= eb[fb + 1][0]) return eb[fb][1] + (eb[fb + 1][1] - eb[fb][1]) * (db - eb[fb][0]) / (eb[fb + 1][0] - eb[fb][0]); return 1; }
function bb(db, eb, fb, gb, hb) {
var ib = null; fb = fb || 4;
O.forEach(function (jb) {
if ((eb && Math.abs(jb.fi - eb) > 0.01) || (hb && !hb(jb.fi))) return;
var kb = jb.a * (gb === "ceramico" ? (jb.fi >= 16 ? 0.5 : (jb.fi > 10 ? 0.75 : 1)) : 1), lb = Math.max(1, Math.ceil(db / kb - 1e-9)); if (lb > fb) return;
if (!ib || lb * jb.a < ib.area - 1e-9) ib = { n: lb, fi: jb.fi, area: lb * jb.a, texto: lb + "φ" + String(jb.fi).replace(".", ",") };
});
return ib;
}
var cb = { calcular: Ta, doModelo: Za, apoiosDaLaje: Fa, CARGAS: t, reducaoEsbeltez: S, viga: Y, cortanteViga: Z, fvkJunta: T, ftkJunta: U, secao: ja, repartirVento: ka, desaprumo: V, escolherBloco: W,
cargasDasLajes: function (db, eb, fb, gb) { return Pa(db, d(eb).map(function (hb) { var ib = {}; Object.keys(hb).forEach(function (jb) { ib[jb] = hb[jb]; }); ib.E = ma(hb); return ib; }), fb, gb); }, SACADA: r, PARAPEITO: s,
esforcos: _, estriboMinimo: ca, estriboPara: da, grauteParede: w, grauteCinta: x, direcoesDe: function (db) { return Sa(d(db).map(function (eb) { return { E: ma(eb) }; })); },
barrasPara: bb, ferroDaPonta: ia, barrasNoFuro: ha, furoDaParede: ga, ancoragemVerga: fa, flechaVerga: ea, coefJ: ab, classes: I, FONTE: h, TABELAS: { FVK: C, FTK: D, JUNTA: E, PSI0: n, PESO: p, CONCRETO: F, CERAMICO: G, CERAMICO_MACICA: H }, FYD: M };
a.AlvEstrutural = cb;
if (typeof module !== "undefined" && module.exports) module.exports = cb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
