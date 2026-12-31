/*RA:5d82f78fae1c3237608b9667aa755658:ac3b8c52949d6a2d192884d35502b289*/
(function (a) {
"use strict";
function b(fb, gb) {
if (a[fb]) return a[fb];
if (typeof require === "function") { try { return require(gb); } catch (hb) { } }
return null;
}
function c(fb, gb) { if (fb == null || fb === "") return gb; var hb = Number(fb); return isFinite(hb) ? hb : gb; }
function d(fb) { return typeof fb === "number" && isFinite(fb); }
function e(fb) { return Array.isArray(fb) ? fb : []; }
function f(fb) { return Math.round(fb * 1000) / 1000; }
function g(fb) { return Math.round(fb * 10000) / 10000; }
function h(fb, gb) { gb = gb == null ? 2 : gb; var hb = Number(fb); return isFinite(hb) ? hb.toFixed(gb).replace(".", ",") : "—"; }
function i(fb) { return fb == null ? fb : JSON.parse(JSON.stringify(fb)); }
function j(fb) { for (var gb = 1; gb < arguments.length; gb++) for (var hb in arguments[gb]) if (Object.prototype.hasOwnProperty.call(arguments[gb], hb)) fb[hb] = arguments[gb][hb]; return fb; }
function k() { return b("BimTelhado", "./bimtelhado.js"); }
function l() { return b("BimTelhadoEstrut", "./bimtelhadoestrut.js"); }
function m() { return b("MadEngEntrada", "./madengentrada.js"); }
function n() { return b("MadDim", "./maddim7190.js"); }
function o() { return b("MadMateriais", "./madmateriais.js"); }
function p() { return b("AcoCargas", "./acocargas.js"); }
var q = 2;
var r = 5.0;
var s = "mlc:GL24h";
var t = { ceramica: 0.55, concreto: 0.55, generico: 0.55, outra: 0.12 };
var u = 3.2;
function v(fb, gb, hb, ib, jb, kb) {
var lb = [], mb, nb;
for (mb = fb; mb <= gb + 1e-9; mb += hb) for (nb = ib; nb <= jb + 1e-9; nb += kb) if (nb >= mb - 1e-9) lb.push({ b: f(mb), h: f(nb) });
lb.sort(function (ob, pb) { return ob.b * ob.h - pb.b * pb.h || ob.h - pb.h; });
return lb;
}
var w = v(0.06, 0.16, 0.02, 0.12, 0.36, 0.04);
var x = v(0.05, 0.08, 0.01, 0.06, 0.14, 0.02);
var y = v(0.08, 0.20, 0.02, 0.16, 0.48, 0.04);
function z(fb, gb) { var hb = k(); if (hb && hb.dentro) return hb.dentro(fb, gb); var ib = false, jb, kb; for (jb = 0, kb = gb.length - 1; jb < gb.length; kb = jb++) if (((gb[jb][1] > fb[1]) !== (gb[kb][1] > fb[1])) && (fb[0] < (gb[kb][0] - gb[jb][0]) * (fb[1] - gb[jb][1]) / (gb[kb][1] - gb[jb][1]) + gb[jb][0])) ib = !ib; return ib; }
function A(fb, gb, hb) {
if (z(fb, gb)) return true;
var ib, jb = gb.length; for (ib = 0; ib < jb; ib++) {
var kb = gb[ib], lb = gb[(ib + 1) % jb], mb = lb[0] - kb[0], nb = lb[1] - kb[1], ob = mb * mb + nb * nb, pb = ob > 0 ? Math.max(0, Math.min(1, ((fb[0] - kb[0]) * mb + (fb[1] - kb[1]) * nb) / ob)) : 0;
if (Math.sqrt(Math.pow(fb[0] - (kb[0] + pb * mb), 2) + Math.pow(fb[1] - (kb[1] + pb * nb), 2)) <= hb) return true;
}
return false;
}
function B(fb, gb) { var hb = fb.x - gb.x, ib = fb.z - gb.z; return Math.sqrt(hb * hb + ib * ib); }
var C = { dup: 0.01, colDist: 0.01, colAng: 1, dente: 0.10, area: 0.005 };
function D(fb) { var gb = 0, hb, ib = fb.length; for (hb = 0; hb < ib; hb++) { var jb = fb[hb], kb = fb[(hb + 1) % ib]; gb += jb[0] * kb[1] - kb[0] * jb[1]; } return gb / 2; }
function E(fb, gb) { return Math.sqrt(Math.pow(fb[0] - gb[0], 2) + Math.pow(fb[1] - gb[1], 2)); }
function F(fb, gb) {
if (fb == null || gb == null) return true;
if (!!fb.define !== !!gb.define) return false;
if (fb.define && Math.abs(c(fb.inclinacao, 0) - c(gb.inclinacao, 0)) > 0.01) return false;
return Math.abs(c(fb.beiralM, 0) - c(gb.beiralM, 0)) <= 0.005;
}
function G(fb, gb, hb) {
var ib = j({}, C, hb || {}), jb = e(gb), kb = e(fb).map(function (_b, $b) { return { p: [Number(_b[0]), Number(_b[1])], e: jb.length === fb.length ? jb[$b] : null }; });
var lb = { duplicados: 0, colineares: 0, dentes: 0 }, mb = Math.abs(D(kb.map(function (_b) { return _b.p; }))), nb = 0, ob = true;
function pb(_b, $b) { return ((_b % $b) + $b) % $b; }
function qb(_b, $b) { var ac = E(_b, $b); return ac > 0 ? [($b[0] - _b[0]) / ac, ($b[1] - _b[1]) / ac] : [0, 0]; }
function rb(_b, $b) { return Math.abs(_b[0] * $b[0] + _b[1] * $b[1]) < 0.05; }
function sb(_b) { return _b.map(function ($b) { return $b.p; }); }
function tb(_b) { return Math.abs(Math.abs(D(sb(_b))) - mb); }
function ub(_b) { return tb(_b) <= ib.area * mb; }
function vb(_b) { return _b.map(function ($b) { return { p: $b.p.slice(), e: $b.e }; }); }
while (ob && nb++ < 60 && kb.length > 3) {
ob = false; var wb = kb.length, xb;
for (xb = 0; xb < wb && !ob; xb++) {
var yb = (xb + 1) % wb; if (E(kb[xb].p, kb[yb].p) < ib.dup) { kb[xb].e = kb[yb].e; kb.splice(yb, 1); lb.duplicados++; ob = true; }
}
if (ob) continue;
for (xb = 0; xb < wb && !ob; xb++) {
var zb = kb[pb(xb - 1, wb)].p, Ab = kb[xb].p, Bb = kb[(xb + 1) % wb].p, Cb = qb(zb, Ab), Db = qb(Ab, Bb), Eb = Cb[0] * Db[0] + Cb[1] * Db[1], Fb = Cb[0] * Db[1] - Cb[1] * Db[0];
var Gb = Math.abs(Math.atan2(Fb, Eb)) * 180 / Math.PI, Hb = E(zb, Bb), Ib = Hb > 0 ? Math.abs((Bb[0] - zb[0]) * (zb[1] - Ab[1]) - (zb[0] - Ab[0]) * (Bb[1] - zb[1])) / Hb : 0;
if (Eb > 0 && (Gb < ib.colAng || Ib < ib.colDist) && F(kb[pb(xb - 1, wb)].e, kb[xb].e)) { kb.splice(xb, 1); lb.colineares++; ob = true; }
}
if (ob) continue;
for (xb = 0; xb < wb && !ob; xb++) {
var Jb = pb(xb - 1, wb), Kb = xb, Lb = (xb + 1) % wb, Mb = (xb + 2) % wb, Nb = kb[Jb].p, Ob = kb[Kb].p, Pb = kb[Lb].p, Qb = kb[Mb].p, Rb = E(Ob, Pb);
if (!(Rb >= ib.dup && Rb < ib.dente)) continue;
var Sb = qb(Nb, Ob), Tb = qb(Ob, Pb), Ub = qb(Pb, Qb);
if (!rb(Sb, Tb) || !rb(Ub, Tb)) continue;
if (Sb[0] * Ub[0] + Sb[1] * Ub[1] > 0) {
var Vb = [], Wb, Xb;
if (rb(qb(Qb, kb[(xb + 3) % wb].p), Ub)) { Wb = vb(kb); Wb[Lb].p = Ob.slice(); Wb[Mb].p = [Qb[0] + Ob[0] - Pb[0], Qb[1] + Ob[1] - Pb[1]]; Vb.push(Wb); }
if (rb(qb(kb[pb(xb - 2, wb)].p, Nb), Sb)) { Xb = vb(kb); Xb[Kb].p = Pb.slice(); Xb[Jb].p = [Nb[0] + Pb[0] - Ob[0], Nb[1] + Pb[1] - Ob[1]]; Vb.push(Xb); }
Vb = Vb.filter(ub).sort(function (_b, $b) { return tb(_b) - tb($b); });
if (Vb.length) { kb = Vb[0]; lb.dentes++; ob = true; }
} else if (Math.abs(E(Nb, Ob) - E(Pb, Qb)) <= ib.dup) {
var Yb = vb(kb).filter(function (_b, $b) { return $b !== Kb && $b !== Lb; });
if (Yb.length >= 3 && ub(Yb)) { kb = Yb; lb.dentes++; ob = true; }
}
}
}
var Zb = sb(kb);
return { pts: Zb, props: kb.map(function (_b) { return _b.e; }), removidos: lb, areaAntes: mb, areaDepois: Math.abs(D(Zb)), n: Zb.length };
}
function H(fb) {
var gb = fb.length, hb, ib = true, jb = [], kb = D(fb) >= 0 ? 1 : -1, lb = 0, mb = [];
for (hb = 0; hb < gb; hb++) {
var nb = fb[(hb + gb - 1) % gb], ob = fb[hb], pb = fb[(hb + 1) % gb], qb = [ob[0] - nb[0], ob[1] - nb[1]], rb = [pb[0] - ob[0], pb[1] - ob[1]], sb = Math.sqrt(qb[0] * qb[0] + qb[1] * qb[1]), tb = Math.sqrt(rb[0] * rb[0] + rb[1] * rb[1]);
if (!(sb > 0 && tb > 0) || Math.abs(qb[0] * rb[0] + qb[1] * rb[1]) / (sb * tb) > 0.03) ib = false;
var ub = (qb[0] * rb[1] - qb[1] * rb[0]) * kb; jb.push(ub < 0 ? "R" : "C"); if (ub < 0) { lb++; mb.push(hb); }
}
if (!ib) return "polígono irregular (há ângulos que não são de 90°)";
if (gb === 4) return "retângulo";
if (lb === 0) return "polígono ortogonal convexo de " + gb + " lados";
if (gb === 6 && lb === 1) return "L ortogonal";
if (gb === 8 && lb === 2) {
var vb = (mb[1] - mb[0] + gb) % gb, wb = Math.min(vb, gb - vb);
return wb === 1 ? "U" : wb === 3 ? "T" : wb === 4 ? "Z/S (escada)" : "polígono ortogonal de 8 lados";
}
if (gb === 12 && lb === 4) return "cruz (+)";
return "polígono ortogonal de " + gb + " lados com " + lb + " cantos côncavos";
}
function I(fb) {
var gb = fb.map(function (jb) { return [jb.parede.a.x, jb.parede.a.z]; }), hb = G(gb, fb);
if (hb.removidos.duplicados + hb.removidos.colineares + hb.removidos.dentes === 0) return { ar: fb, info: hb, mudou: false };
var ib = hb.pts.map(function (jb, kb) {
var lb = hb.pts[(kb + 1) % hb.pts.length], mb = hb.props[kb] || fb[0], nb = j({}, mb.parede || {});
nb.a = { x: g(jb[0]), z: g(jb[1]) }; nb.b = { x: g(lb[0]), z: g(lb[1]) };
return j({}, mb, { parede: nb });
});
return { ar: ib, info: hb, mudou: true };
}
function J(fb) { return fb.map(function (gb, hb) { return h(E(gb, fb[(hb + 1) % fb.length])) + " m"; }).join(" · "); }
function K(fb) { return fb.map(function (gb, hb) { return (hb + 1) + "=(" + h(gb[0]) + "; " + h(gb[1]) + ")"; }).join("  "); }
function L(fb) {
var gb = fb.length, hb = [], ib, jb = D(fb) >= 0 ? 1 : -1;
for (ib = 0; ib < gb; ib++) {
var kb = fb[(ib + gb - 1) % gb], lb = fb[ib], mb = fb[(ib + 1) % gb], nb = [lb[0] - kb[0], lb[1] - kb[1]], ob = [mb[0] - lb[0], mb[1] - lb[1]], pb = Math.sqrt(nb[0] * nb[0] + nb[1] * nb[1]), qb = Math.sqrt(ob[0] * ob[0] + ob[1] * ob[1]);
var rb = !(pb > 0 && qb > 0) || Math.abs(nb[0] * ob[0] + nb[1] * ob[1]) / (pb * qb) > 0.03, sb = (nb[0] * ob[1] - nb[1] * ob[0]) * jb < 0;
if (rb || sb) hb.push({ i: ib + 1, x: f(lb[0]), z: f(lb[1]), motivo: rb ? "ângulo diferente de 90°" : "canto côncavo" });
}
return hb;
}
function M(fb, gb, hb, ib) {
var jb = hb.map(function (Ib) { return [Ib.parede.a.x, Ib.parede.a.z]; }), kb = [], lb;
for (lb = 0; lb < ib; lb++) { var mb = jb[lb], nb = jb[(lb + 1) % ib]; kb.push(Math.sqrt(Math.pow(nb[0] - mb[0], 2) + Math.pow(nb[1] - mb[1], 2))); }
var ob = kb.reduce(function (Ib, Jb) { return Ib + Jb; }, 0) / ib; if (!(ob > 0.5)) return null;
if (kb.some(function (Ib) { return Math.abs(Ib - ob) > 0.02 * ob; })) return null;
var pb = 360 / ib, qb = 0;
for (lb = 0; lb < ib; lb++) {
var rb = jb[lb], sb = jb[(lb + 1) % ib], tb = jb[(lb + 2) % ib], ub = sb[0] - rb[0], vb = sb[1] - rb[1], wb = tb[0] - sb[0], xb = tb[1] - sb[1];
var yb = Math.atan2(ub * xb - vb * wb, ub * wb + vb * xb) * 180 / Math.PI; if (lb === 0) qb = yb > 0 ? 1 : -1;
if (Math.abs(yb * qb - pb) > 2) return null;
}
var zb = hb.map(function (Ib) { return Ib.define ? c(Ib.inclinacao, 0) : null; });
if (zb.some(function (Ib) { return Ib == null; })) return { ok: false, motivo: "Polígono regular de " + ib + " lados: no sextavado/oitavado TODAS as arestas definem a inclinação (as águas têm a mesma inclinação ⊥ ao lado)." };
if (zb.some(function (Ib) { return Math.abs(Ib - zb[0]) > 0.01; })) return { ok: false, motivo: "As águas têm inclinações diferentes: o módulo Madeira calcula inclinação única (T4)." };
if (!(zb[0] >= 5)) return { ok: false, motivo: "Inclinação de " + h(zb[0], 1) + " %: o módulo exige no mínimo 5 % (telha)." };
var Ab = hb.map(function (Ib) { return c(Ib.beiralM, c(fb.beiral, 0)); });
if (Ab.some(function (Ib) { return Math.abs(Ib - Ab[0]) > 0.005; })) return { ok: false, motivo: "O beiral é diferente entre os lados: o T4 exige o MESMO beiral nos " + ib + " lados." };
var Bb = ob / (2 * Math.sin(Math.PI / ib)), Cb = 0, Db = 0; jb.forEach(function (Ib) { Cb += Ib[0] / ib; Db += Ib[1] / ib; });
if (Bb < 1.8 || Bb > 12) return { ok: false, motivo: "Raio de " + h(Bb) + " m: o módulo calcula T4 de 1,8 a 12 m de raio." };
var Eb = k(), Fb = Eb && Eb.telha ? Eb.telha(fb.tipoId) : null, Gb = c(fb.elevNivel, 0), Hb = c(fb.deslocBaseEf, c(fb.cotaApoio, 0) - Gb);
return { ok: true, id: String(gb), t: fb, tipo: "T4", n: ib, R: f(Bb), a: f(2 * Bb), b: f(2 * Bb * Math.cos(Math.PI / ib)), incl: zb[0], beiral: Ab[0], baseZ: Gb, peDireito: Hb, cotaApoio: c(fb.cotaApoio, 0), cotaCumeeira: c(fb.cotaCumeeira, c(fb.cotaApoio, 0)),
telha: Fb, tipoId: fb.tipoId || null, nAguas: c(fb.nAguas, 0), eave: [], gable: [], eixoA: "x", kA: 0, eixoD: [0, 0, 0, 0], beiralLat: [Ab[0], Ab[0]], lados: kb, centro: [f(Cb), f(Db)], contorno: jb, areaProjecao: c(fb.areaProjecao, 0) };
}
function N(fb, gb, hb) {
var ib = hb.map(function (Wb) { return [Wb.parede.a.x, Wb.parede.a.z]; }), jb = 6, kb, lb = 0, mb = hb.slice();
for (kb = 0; kb < jb; kb++) { var nb = ib[kb], ob = ib[(kb + 1) % jb]; lb += nb[0] * ob[1] - ob[0] * nb[1]; }
if (!(Math.abs(lb) > 1e-6)) return null;
if (lb < 0) { ib = ib.slice().reverse(); mb = mb.slice().reverse(); }
var pb = -1, qb = 0;
for (kb = 0; kb < jb; kb++) {
var rb = ib[(kb + jb - 1) % jb], sb = ib[kb], tb = ib[(kb + 1) % jb], ub = [sb[0] - rb[0], sb[1] - rb[1]], vb = [tb[0] - sb[0], tb[1] - sb[1]], wb = Math.sqrt(ub[0] * ub[0] + ub[1] * ub[1]), xb = Math.sqrt(vb[0] * vb[0] + vb[1] * vb[1]);
if (!(wb > 0.2 && xb > 0.2) || Math.abs(ub[0] * vb[0] + ub[1] * vb[1]) / (wb * xb) > 0.02) return null;
var yb = ub[0] * vb[1] - ub[1] * vb[0]; if (yb < 0) { qb++; pb = kb; } }
if (qb !== 1) return null;
var zb = ib[(pb + 3) % jb], Ab = ib[(pb + 4) % jb], Bb = ib[(pb + 5) % jb], Cb = ib[(pb + 1) % jb], Db = ib[(pb + 2) % jb];
function Eb(Wb, Xb) { return Math.sqrt(Math.pow(Wb[0] - Xb[0], 2) + Math.pow(Wb[1] - Xb[1], 2)); }
function Fb(Wb, Xb) { var Yb = Eb(Wb, Xb) || 1; return [(Xb[0] - Wb[0]) / Yb, (Xb[1] - Wb[1]) / Yb]; }
var Gb = Eb(zb, Ab), Hb = Eb(Ab, Bb), Ib = Eb(Cb, Db), Jb = Eb(zb, Db);
var Kb = mb.map(function (Wb) { return Wb.define ? c(Wb.inclinacao, 0) : null; });
if (Kb.some(function (Wb) { return Wb == null; })) return { ok: false, motivo: "Planta em L: TODAS as 6 arestas definem a inclinação (as 6 águas têm a mesma inclinação, a 4 águas em L com rincão)." };
if (Kb.some(function (Wb) { return Math.abs(Wb - Kb[0]) > 0.01; })) return { ok: false, motivo: "Planta em L: as águas têm inclinações diferentes (" + Kb.map(function (Wb) { return h(Wb, 1) + " %"; }).join(", ") + "); o módulo Madeira calcula inclinação única." };
if (!(Kb[0] >= 5)) return { ok: false, motivo: "Inclinação de " + h(Kb[0], 1) + " %: o módulo exige no mínimo 5 % (telha)." };
var Lb = mb.map(function (Wb) { return c(Wb.beiralM, c(fb.beiral, 0)); });
if (Lb.some(function (Wb) { return Math.abs(Wb - Lb[0]) > 0.005; })) return { ok: false, motivo: "Planta em L: o beiral é diferente entre os lados (" + Lb.map(function (Wb) { return h(Wb); }).join("; ") + " m); o espigão e o rincão a 45° exigem o MESMO beiral nos 6 lados." };
var Mb = b("MadT3L", "./madt3l.js"); if (!Mb) return { ok: false, motivo: "O motor da planta em L (js/madt3l.js) não carregou." };
var Nb = [{ a: Gb, b: Hb, c: Jb, bb: Ib, X: Fb(zb, Ab), Z: Fb(zb, Db) }, { a: Jb, b: Ib, c: Gb, bb: Hb, X: Fb(zb, Db), Z: Fb(zb, Ab) }], Ob = null, Pb = "";
Nb.forEach(function (Wb) { if (Ob) return; try { Mb.parametros({ a: f(Wb.a), b: f(Wb.b), c: f(Wb.c), bb: f(Wb.bb), incl: Kb[0] / 100, beiral: Lb[0] }); Ob = Wb; } catch (Xb) { if (!Pb) Pb = String(Xb.message || Xb).replace(/^madt3l:\s*/, ""); } });
if (!Ob) return { ok: false, motivo: "Planta em L (asas " + h(Gb) + " × " + h(Hb) + " m e " + h(Jb) + " × " + h(Ib) + " m): " + Pb + "." };
var Qb = k(), Rb = Qb && Qb.telha ? Qb.telha(fb.tipoId) : null, Sb = c(fb.elevNivel, 0), Tb = c(fb.deslocBaseEf, c(fb.cotaApoio, 0) - Sb), Ub = 0, Vb = 0; ib.forEach(function (Wb) { Ub += Wb[0] / jb; Vb += Wb[1] / jb; });
return { ok: true, id: String(gb), t: fb, tipo: "T3L", a: f(Ob.a), b: f(Ob.b), c: f(Ob.c), bb: f(Ob.bb), incl: Kb[0], beiral: Lb[0], baseZ: Sb, peDireito: Tb, cotaApoio: c(fb.cotaApoio, 0), cotaCumeeira: c(fb.cotaCumeeira, c(fb.cotaApoio, 0)),
telha: Rb, tipoId: fb.tipoId || null, nAguas: c(fb.nAguas, 0), eave: [0, 1, 2, 3, 4, 5], gable: [], virtualDe: fb.virtualDe || null, eixoA: "x", kA: 0, eixoD: [0, 0, 0, 0], beiralLat: [Lb[0], Lb[0]], lados: [Gb, Hb, Eb(Bb, ib[pb]), Eb(ib[pb], Cb), Ib, Jb], contorno: ib, centro: [f(Ub), f(Vb)],
quadroL: { O: [zb[0], zb[1]], u: Ob.X, v: Ob.Z }, areaProjecao: c(fb.areaProjecao, Ob.a * Ob.b + Ob.bb * (Ob.c - Ob.b)) };
}
function O(fb) {
var gb = fb.length, hb, ib = 0, jb = [1, 0];
for (hb = 0; hb < gb; hb++) { var kb = fb[(hb + 1) % gb], lb = Math.sqrt(Math.pow(kb[0] - fb[hb][0], 2) + Math.pow(kb[1] - fb[hb][1], 2)); if (lb > ib) { ib = lb; jb = [(kb[0] - fb[hb][0]) / lb, (kb[1] - fb[hb][1]) / lb]; } }
var mb = [-jb[1], jb[0]], nb = fb.map(function (qb) { return [(qb[0] - fb[0][0]) * jb[0] + (qb[1] - fb[0][1]) * jb[1], (qb[0] - fb[0][0]) * mb[0] + (qb[1] - fb[0][1]) * mb[1]]; });
[0, 1].forEach(function (qb) {
var rb = nb.map(function (wb) { return wb[qb]; }).sort(function (wb, xb) { return wb - xb; }), sb = [], tb = [rb[0]], ub;
for (ub = 1; ub < rb.length; ub++) { if (rb[ub] - rb[ub - 1] <= 0.02) tb.push(rb[ub]); else { sb.push(tb); tb = [rb[ub]]; } } sb.push(tb);
var vb = sb.map(function (wb) { return { min: wb[0], max: wb[wb.length - 1], m: wb.reduce(function (xb, yb) { return xb + yb; }, 0) / wb.length }; });
nb.forEach(function (wb) { vb.forEach(function (xb) { if (wb[qb] >= xb.min - 1e-12 && wb[qb] <= xb.max + 1e-12) wb[qb] = Math.round(xb.m * 1000) / 1000; }); });
});
for (hb = 0; hb < gb; hb++) { var ob = nb[hb], pb = nb[(hb + 1) % gb]; if (!(Math.abs(ob[0] - pb[0]) < 1e-9 || Math.abs(ob[1] - pb[1]) < 1e-9)) return null; }
return { P: nb, O: [fb[0][0], fb[0][1]], u: jb, v: mb };
}
function P(fb, gb, hb) {
var ib = hb.length, jb = hb.map(function (Fb) { return [Fb.parede.a.x, Fb.parede.a.z]; }), kb = hb.slice(), lb, mb = 0;
if (ib !== 8) return null;
for (lb = 0; lb < ib; lb++) { var nb = jb[lb], ob = jb[(lb + 1) % ib]; mb += nb[0] * ob[1] - ob[0] * nb[1]; }
if (!(Math.abs(mb) > 1e-6)) return null;
if (mb < 0) { jb = jb.slice().reverse(); kb = kb.slice().reverse(); }
var pb = H(jb); if (pb !== "T" && pb !== "U") return null;
var qb = kb.map(function (Fb) { return Fb.define ? c(Fb.inclinacao, 0) : null; });
if (qb.some(function (Fb) { return Fb == null; })) return { ok: false, motivo: "Planta em " + pb + ": TODAS as 8 arestas definem a inclinação (as 8 águas têm a mesma inclinação, a 4 águas em " + pb + " com um rincão por canto côncavo)." };
if (qb.some(function (Fb) { return Math.abs(Fb - qb[0]) > 0.01; })) return { ok: false, motivo: "Planta em " + pb + ": as águas têm inclinações diferentes (" + qb.map(function (Fb) { return h(Fb, 1) + " %"; }).join(", ") + "); o módulo Madeira calcula inclinação única." };
if (!(qb[0] >= 5)) return { ok: false, motivo: "Inclinação de " + h(qb[0], 1) + " %: o módulo exige no mínimo 5 % (telha)." };
var rb = kb.map(function (Fb) { return c(Fb.beiralM, c(fb.beiral, 0)); });
if (rb.some(function (Fb) { return Math.abs(Fb - rb[0]) > 0.005; })) return { ok: false, motivo: "Planta em " + pb + ": o beiral é diferente entre os lados (" + rb.map(function (Fb) { return h(Fb); }).join("; ") + " m); o espigão e o rincão a 45° exigem o MESMO beiral nos 8 lados." };
var sb = b("MadT3TUMembros", "./madt3tumembros.js"); if (!sb) return { ok: false, motivo: "O motor da planta em T/U (js/madt3tumembros.js) não carregou." };
var tb = O(jb); if (!tb) return { ok: false, motivo: "Planta em " + pb + ": os lados não são paralelos aos eixos da planta (tolerância de 2 cm)." };
var ub = sb.canonizar(tb.P); if (!ub.ok) return { ok: false, motivo: "Planta em " + pb + ": " + ub.motivo + "." };
var vb = ub.quadro, wb = { O: [tb.O[0] + vb.O[0] * tb.u[0] + vb.O[1] * tb.v[0], tb.O[1] + vb.O[0] * tb.u[1] + vb.O[1] * tb.v[1]], u: [vb.u[0] * tb.u[0] + vb.u[1] * tb.v[0], vb.u[0] * tb.u[1] + vb.u[1] * tb.v[1]], v: [vb.v[0] * tb.u[0] + vb.v[1] * tb.v[0], vb.v[0] * tb.u[1] + vb.v[1] * tb.v[1]] };
var xb = ub.legs.map(function (Fb) { return { x0: f(Fb.x0), w: f(Fb.w), c: f(Fb.c) }; });
try { sb.parametros({ a: f(ub.a), b: f(ub.b), legs: xb, incl: qb[0] / 100, beiral: rb[0] }); } catch (Fb) { return { ok: false, motivo: "Planta em " + pb + " (barra " + h(ub.a) + " × " + h(ub.b) + " m): " + String(Fb.message || Fb).replace(/^madt3tu:\s*/, "") + "." }; }
var yb = k(), zb = yb && yb.telha ? yb.telha(fb.tipoId) : null, Ab = c(fb.elevNivel, 0), Bb = c(fb.deslocBaseEf, c(fb.cotaApoio, 0) - Ab), Cb = 0, Db = 0; jb.forEach(function (Fb) { Cb += Fb[0] / ib; Db += Fb[1] / ib; });
function Eb(Fb, Gb) { return Math.sqrt(Math.pow(Fb[0] - Gb[0], 2) + Math.pow(Fb[1] - Gb[1], 2)); }
return { ok: true, id: String(gb), t: fb, tipo: "T3TU", planta: pb, a: f(ub.a), b: f(ub.b), legs: xb, incl: qb[0], beiral: rb[0], baseZ: Ab, peDireito: Bb, cotaApoio: c(fb.cotaApoio, 0), cotaCumeeira: c(fb.cotaCumeeira, c(fb.cotaApoio, 0)),
telha: zb, tipoId: fb.tipoId || null, nAguas: c(fb.nAguas, 0), eave: [0, 1, 2, 3, 4, 5, 6, 7], gable: [], virtualDe: fb.virtualDe || null, eixoA: "x", kA: 0, eixoD: [0, 0, 0, 0], beiralLat: [rb[0], rb[0]], lados: jb.map(function (Fb, Gb) { return Eb(Fb, jb[(Gb + 1) % ib]); }), contorno: jb, centro: [f(Cb), f(Db)],
quadroTU: wb, areaProjecao: c(fb.areaProjecao, Math.abs(mb) / 2) };
}
function Q(fb, gb, hb, ib) {
var jb = hb.length, kb = hb.map(function (Ib) { return [Ib.parede.a.x, Ib.parede.a.z]; }), lb = hb.slice(), mb = 0, nb;
if (ib.length > 1) return { ok: false, motivo: "Telhado com " + ib.length + " furos: o módulo Madeira calcula UM pátio retangular (anel)." };
if (jb !== 4) return { ok: false, motivo: "Telhado com pátio e contorno externo de " + jb + " lados: o anel só é calculado com o contorno externo RETANGULAR." };
for (nb = 0; nb < jb; nb++) { var ob = kb[nb], pb = kb[(nb + 1) % jb]; mb += ob[0] * pb[1] - pb[0] * ob[1]; }
if (!(Math.abs(mb) > 1e-6)) return { ok: false, motivo: "Contorno do telhado com área nula." };
if (mb < 0) { kb = kb.slice().reverse(); lb = lb.slice().reverse(); }
var qb = lb.map(function (Ib) { return Ib.define ? c(Ib.inclinacao, 0) : null; });
if (qb.some(function (Ib) { return Ib == null; })) return { ok: false, motivo: "Anel (pátio): TODAS as 4 arestas externas definem a inclinação (a água do pátio tem a MESMA inclinação)." };
if (qb.some(function (Ib) { return Math.abs(Ib - qb[0]) > 0.01; })) return { ok: false, motivo: "Anel (pátio): as águas têm inclinações diferentes (" + qb.map(function (Ib) { return h(Ib, 1) + " %"; }).join(", ") + "); o módulo Madeira calcula inclinação única." };
if (!(qb[0] >= 5)) return { ok: false, motivo: "Inclinação de " + h(qb[0], 1) + " %: o módulo exige no mínimo 5 % (telha)." };
var rb = lb.map(function (Ib) { return c(Ib.beiralM, c(fb.beiral, 0)); });
if (rb.some(function (Ib) { return Math.abs(Ib - rb[0]) > 0.005; })) return { ok: false, motivo: "Anel (pátio): o beiral é diferente entre os lados; o espigão e o rincão a 45° exigem o MESMO beiral." };
var sb = b("MadT3TUMembros", "./madt3tumembros.js"); if (!sb || !sb.canonizarAnel) return { ok: false, motivo: "O motor da planta em anel (js/madt3tumembros.js) não carregou." };
var tb = O(kb); if (!tb) return { ok: false, motivo: "Anel (pátio): os lados externos não são paralelos aos eixos (tolerância de 2 cm)." };
var ub = ib[0].map(function (Ib) { var Jb = Ib[0] - tb.O[0], Kb = Ib[1] - tb.O[1]; return [Math.round((Jb * tb.u[0] + Kb * tb.u[1]) * 1000) / 1000, Math.round((Jb * tb.v[0] + Kb * tb.v[1]) * 1000) / 1000]; });
var vb = sb.canonizarAnel(tb.P, ub, 0.02); if (!vb.ok) return { ok: false, motivo: "Anel (pátio): " + vb.motivo + "." };
var wb = Math.min(vb.b, vb.wV), xb = 2 * rb[0] + 0.5;
if (vb.b < xb - 1e-9 || vb.wV < xb - 1e-9) return { ok: false, motivo: "Anel (pátio): faixa de " + h(wb) + " m menor que 2 × beiral + 0,5 = " + h(xb) + " m." };
var yb = vb.quadro, zb = { O: [tb.O[0] + yb.O[0] * tb.u[0] + yb.O[1] * tb.v[0], tb.O[1] + yb.O[0] * tb.u[1] + yb.O[1] * tb.v[1]], u: [yb.u[0] * tb.u[0] + yb.u[1] * tb.v[0], yb.u[0] * tb.u[1] + yb.u[1] * tb.v[1]], v: [yb.v[0] * tb.u[0] + yb.v[1] * tb.v[0], yb.v[0] * tb.u[1] + yb.v[1] * tb.v[1]] };
var Ab = [{ x0: 0, w: f(vb.wV), c: f(vb.c) }, { x0: f(vb.a - vb.wV), w: f(vb.wV), c: f(vb.c) }];
try { sb.parametros({ a: f(vb.a), b: f(vb.b), c: f(vb.c), wV: f(vb.wV), anel: true, incl: qb[0] / 100, beiral: rb[0] }); } catch (Ib) { return { ok: false, motivo: "Anel (pátio) " + h(vb.a) + " × " + h(vb.c) + " m (faixas " + h(vb.b) + " e " + h(vb.wV) + " m): " + String(Ib.message || Ib).replace(/^madt3tu:\s*/, "") + "." }; }
var Bb = k(), Cb = Bb && Bb.telha ? Bb.telha(fb.tipoId) : null, Db = c(fb.elevNivel, 0), Eb = c(fb.deslocBaseEf, c(fb.cotaApoio, 0) - Db), Fb = 0, Gb = 0; kb.forEach(function (Ib) { Fb += Ib[0] / jb; Gb += Ib[1] / jb; });
function Hb(Ib, Jb) { return Math.sqrt(Math.pow(Ib[0] - Jb[0], 2) + Math.pow(Ib[1] - Jb[1], 2)); }
return { ok: true, id: String(gb), t: fb, tipo: "T3TU", planta: "P", anel: true, avisoFaixas: vb.avisoFaixas || null, a: f(vb.a), b: f(vb.b), c: f(vb.c), wV: f(vb.wV), legs: Ab, incl: qb[0], beiral: rb[0], baseZ: Db, peDireito: Eb, cotaApoio: c(fb.cotaApoio, 0), cotaCumeeira: c(fb.cotaCumeeira, c(fb.cotaApoio, 0)),
telha: Cb, tipoId: fb.tipoId || null, nAguas: c(fb.nAguas, 0), eave: [0, 1, 2, 3], gable: [], virtualDe: fb.virtualDe || null, eixoA: "x", kA: 0, eixoD: [0, 0, 0, 0], beiralLat: [rb[0], rb[0]], lados: kb.map(function (Ib, Jb) { return Hb(Ib, kb[(Jb + 1) % jb]); }), contorno: kb, furo: ib[0], centro: [f(Fb), f(Gb)],
quadroTU: zb, areaProjecao: c(fb.areaProjecao, Math.abs(mb) / 2) };
}
function R(fb) { return fb.map(function (gb) { return [gb.parede.a.x, gb.parede.a.z]; }); }
function S(fb, gb, hb, ib) {
var jb = [0, 0, 0, 0], kb = 0, lb = 0, mb;
fb.forEach(function (Eb) { kb += Eb[0] / fb.length; lb += Eb[1] / fb.length; });
var nb = e(ib).filter(function (Eb) { return Eb && Eb.tipo === "parede" && c(Eb.cy, 0) + c(Eb.altura, 0) / 2 >= hb - 0.6 && c(Eb.cy, 0) - c(Eb.altura, 0) / 2 < hb; });
if (!nb.length) return jb;
for (mb = 0; mb < 4; mb++) {
var ob = fb[mb], pb = fb[(mb + 1) % 4], qb = pb[0] - ob[0], rb = pb[1] - ob[1], sb = Math.sqrt(qb * qb + rb * rb); if (!(sb > 0)) continue;
var tb = qb / sb, ub = rb / sb, vb = -ub, wb = tb; if ((kb - ob[0]) * vb + (lb - ob[1]) * wb < 0) { vb = -vb; wb = -wb; }
var xb = [], yb, zb = 0;
for (yb = 1; yb <= 9; yb++) {
var Ab = ob[0] + qb * yb / 10, Bb = ob[1] + rb * yb / 10, Cb = null;
nb.forEach(function (Eb) {
var Fb = c(Eb.rotY, 0), Gb = Math.cos(Fb), Hb = -Math.sin(Fb);
if (Math.abs(tb * Hb - ub * Gb) > 0.05) return;
if (!_({ cx: c(Eb.cx, 0), cz: c(Eb.cz, 0), ux: Gb, uz: Hb, hx: c(Eb.comprimento, 0) / 2, hz: c(Eb.espessura, 0.15) / 2 }, Ab, Bb, 0.12)) return;
var Ib = (c(Eb.cx, 0) - ob[0]) * vb + (c(Eb.cz, 0) - ob[1]) * wb;
if (Cb == null || Math.abs(Ib) < Math.abs(Cb)) Cb = Ib;
});
if (Cb != null) { xb.push(Cb); zb++; }
}
if (zb >= 5) { xb.sort(function (Eb, Fb) { return Eb - Fb; }); var Db = xb[Math.floor(xb.length / 2)]; Db = Math.round(Db * 1000) / 1000; jb[mb] = Math.abs(Db) < 0.002 || Db < -0.05 || Db > 0.6 ? 0 : Db; }
}
void gb; return jb;
}
function T(fb) {
var gb = fb.eixoD || [0, 0, 0, 0]; if (!gb.some(function (nb) { return Math.abs(nb) > 1e-6; })) return fb;
var hb = j({}, fb), ib = fb.kA, jb = gb[(ib + 1) % 4], kb = gb[(ib + 3) % 4], lb = gb[ib], mb = gb[(ib + 2) % 4];
hb.a = f(fb.a - jb - kb); hb.b = f(fb.b - lb - mb);
if (typeof fb.beiral === "number") { hb.beiral = f(fb.beiral + gb[ib]); hb.erroEixo = [0, 1, 2, 3].some(function (nb) { return Math.abs(fb.beiral + gb[nb] - hb.beiral) > 0.005; }) ? "As paredes do contorno têm espessuras/posições diferentes: o beiral entre eixos não é igual nos 4 lados (as 4 águas exigem o mesmo beiral)." : null; }
else hb.beiral = { eave: fb.beiral.eave.map(function (nb, ob) { return f(nb + gb[fb.eave[ob]]); }), gable: fb.beiral.gable.map(function (nb, ob) { return f(nb + gb[fb.gable[ob]]); }), todos: fb.beiral.todos.map(function (nb, ob) { return f(nb + gb[ob]); }) };
return hb;
}
function U(fb, gb) { var hb = e(fb && fb.telhados); for (var ib = 0; ib < hb.length; ib++) if (hb[ib] && String(hb[ib].id) === String(gb)) return hb[ib]; return null; }
function V(fb, gb) { return W(U(fb, gb), gb, fb && fb.caixas); }
function W(fb, gb, hb) {
if (!fb) return { ok: false, motivo: "O telhado " + gb + " não existe no modelo." };
if (!fb.ok) return { ok: false, motivo: "O telhado " + gb + " não fechou a geometria (veja os avisos do telhado)." };
if (fb.modo === "extrusao") {
var ib = k(), jb = ib && ib.perimetroVirtual ? ib.perimetroVirtual(fb) : null;
if (!jb) return { ok: false, motivo: "O telhado por extrusão só ganha a madeira calculada quando o perfil é SIMÉTRICO de 2 águas (3 pontos: beiral, cumeeira no meio, beiral na mesma cota) sobre retângulo. Perfil assimétrico, curvo ou com mais pontos: use o telhado por contorno." };
fb = jb;
}
var kb = e(fb.arestasCalc), lb = kb.length, mb = null;
var nb = k() && k().furosDe ? k().furosDe(fb) : [];
if (nb.length) { if (lb > 4) { mb = I(kb); if (mb.mudou) { kb = mb.ar; lb = kb.length; } } return Q(fb, gb, kb, nb); }
if (lb > 4) { mb = I(kb); if (mb.mudou) { kb = mb.ar; lb = kb.length; } }
if (lb === 6 || lb === 8) { var ob = M(fb, gb, kb, lb); if (ob) return ob; }
if (lb === 6) { var pb = N(fb, gb, kb); if (pb) return pb; }
if (lb === 8) { var qb = P(fb, gb, kb); if (qb) return qb; }
if (lb !== 4) {
var rb = kb.map(function (Wb) { return [Wb.parede.a.x, Wb.parede.a.z]; }), sb = H(rb), tb = mb && mb.mudou ? " (já limpo: eram " + e(fb.arestasCalc).length + " lados; saíram " + mb.info.removidos.duplicados + " repetido(s), " + mb.info.removidos.colineares + " alinhado(s) e " + mb.info.removidos.dentes + " dente(s) < 10 cm)" : "";
return { ok: false, forma: sb, nLados: lb, vertices: L(rb), contornoCalculo: rb, motivo: "A delimitação tem " + lb + " lados" + tb + "; forma detectada: " + sb + ". Lados: " + J(rb) + ". Vértices (x; z em m): " + K(rb) + ". O módulo Madeira calcula cobertura RETANGULAR de 1, 2 ou 4 águas. Só são calculados o retângulo (1, 2 ou 4 águas), a planta em L ORTOGONAL de 6 lados, o T e o U ORTOGONAIS de 8 lados (4 águas, com rincão em cada canto côncavo) e o sextavado/oitavado regulares; outras plantas (pátio, cruz, E, poligonal irregular) precisam de tesouras de canto que ainda não são calculadas — desenhe a cobertura em retângulos separados (Unir telhado) ou use o modelo de madeira sem cálculo." };
}
var ub = [], vb;
for (vb = 0; vb < 4; vb++) ub.push(B(kb[vb].parede.a, kb[vb].parede.b));
var wb = true;
for (vb = 0; vb < 4; vb++) {
var xb = kb[vb].parede, yb = kb[(vb + 1) % 4].parede, zb = (xb.b.x - xb.a.x) / (ub[vb] || 1), Ab = (xb.b.z - xb.a.z) / (ub[vb] || 1), Bb = (yb.b.x - yb.a.x) / (ub[(vb + 1) % 4] || 1), Cb = (yb.b.z - yb.a.z) / (ub[(vb + 1) % 4] || 1);
if (Math.abs(zb * Bb + Ab * Cb) > 0.02) wb = false;
}
if (!wb || Math.abs(ub[0] - ub[2]) > 0.03 || Math.abs(ub[1] - ub[3]) > 0.03) return { ok: false, motivo: "A delimitação não é um retângulo (lados " + ub.map(function (Wb) { return h(Wb); }).join(" × ") + " m): o módulo Madeira calcula só retângulo. Ajuste o contorno." };
var Db = [], Eb = [];
kb.forEach(function (Wb, Xb) { if (Wb.define) { Db.push(Xb); Eb.push(c(Wb.inclinacao, 0)); } });
var Fb = Eb.length ? Eb[0] : 0;
if (Eb.some(function (Wb) { return Math.abs(Wb - Fb) > 0.01; })) return { ok: false, motivo: "As águas têm inclinações diferentes (" + Eb.map(function (Wb) { return h(Wb, 1) + " %"; }).join(", ") + "): o módulo Madeira calcula inclinação única. Use a mesma inclinação nas arestas." };
if (!(Fb >= 5)) return { ok: false, motivo: "Inclinação de " + h(Fb, 1) + " %: o módulo exige no mínimo 5 % (telha)." };
var Gb, Hb, Ib, Jb = [], Kb = [], Lb = 0;
if (Db.length === 4) { Gb = "T3"; Hb = Math.max(ub[0], ub[1]); Ib = Math.min(ub[0], ub[1]); Jb = [0, 1, 2, 3]; Lb = ub[0] >= ub[1] ? 0 : 1; }
else if (Db.length === 2 && Db[1] - Db[0] === 2) {
Gb = "T2"; Jb = Db.slice(); Kb = [(Db[0] + 1) % 4, (Db[0] + 3) % 4]; Lb = Db[0];
Hb = ub[Db[0]]; Ib = ub[(Db[0] + 1) % 4];
if (Hb < Ib - 1e-6) return { ok: false, motivo: "Duas águas com a cumeeira no lado MENOR (cumeeira " + h(Hb) + " m, vão " + h(Ib) + " m): o módulo exige a cumeeira no lado maior. Gire o caimento (arestas que definem a inclinação nos lados maiores)." };
} else if (Db.length === 1) { Gb = "T1"; Jb = Db.slice(); Hb = ub[Db[0]]; Ib = ub[(Db[0] + 1) % 4]; Lb = Db[0]; }
else return { ok: false, motivo: "As águas definidas (" + Db.length + " arestas" + (Db.length === 2 ? " adjacentes" : "") + ") não formam 1 água, 2 águas (lados opostos) nem 4 águas: o módulo Madeira não calcula esta forma (meia-água de canto, 3 águas)." };
var Mb = kb.map(function (Wb) { return c(Wb.beiralM, c(fb.beiral, 0)); });
var Nb;
if (Gb === "T3") {
if (Mb.some(function (Wb) { return Math.abs(Wb - Mb[0]) > 0.005; })) return { ok: false, motivo: "O beiral é diferente entre os lados (" + Mb.map(function (Wb) { return h(Wb); }).join("; ") + " m): o espigão a 45° das 4 águas exige o MESMO beiral nos 4 lados." };
Nb = Mb[0];
} else Nb = { eave: Jb.map(function (Wb) { return Mb[Wb]; }), gable: Kb.map(function (Wb) { return Mb[Wb]; }), todos: Mb };
if (Gb === "T3" && Hb - Ib > 1e-6 && Hb - Ib < 0.5) return { ok: false, motivo: "A diferença entre os lados é " + h(Hb - Ib) + " m (entre 0 e 0,5 m): use planta quadrada (pirâmide) ou afaste os lados em pelo menos 0,5 m." };
if (Ib < 3 && Gb !== "T1") return { ok: false, motivo: "Vão de " + h(Ib) + " m: o módulo calcula vão mínimo de 3 m." };
var Ob = kb[Lb].parede, Pb = Math.abs(Ob.b.x - Ob.a.x) >= Math.abs(Ob.b.z - Ob.a.z) ? "x" : "z";
var Qb = Jb.length ? Jb[0] : 0, Rb = [Mb[(Qb + 1) % 4], Mb[(Qb + 3) % 4]];
var Sb = k(), Tb = Sb && Sb.telha ? Sb.telha(fb.tipoId) : null;
var Ub = c(fb.elevNivel, 0), Vb = c(fb.deslocBaseEf, c(fb.cotaApoio, 0) - Ub);
return { ok: true, id: String(gb), t: fb, tipo: Gb, a: f(Hb), b: f(Ib), incl: Fb, beiral: Nb, baseZ: Ub, peDireito: Vb, cotaApoio: c(fb.cotaApoio, 0), cotaCumeeira: c(fb.cotaCumeeira, c(fb.cotaApoio, 0)),
telha: Tb, tipoId: fb.tipoId || null, nAguas: c(fb.nAguas, 0), eave: Jb, gable: Kb, virtualDe: fb.virtualDe || null, eixoA: Pb, kA: Lb, eixoD: hb ? S(R(kb), Lb, c(fb.cotaApoio, 0), hb) : [0, 0, 0, 0], beiralLat: Rb, lados: ub, contorno: kb.map(function (Wb) { return [Wb.parede.a.x, Wb.parede.a.z]; }), areaProjecao: c(fb.areaProjecao, Hb * Ib) };
}
function X(fb) { return c(fb.cy, 0) + c(fb.altura, 0) / 2; }
function Y(fb) { return c(fb.cy, 0) - c(fb.altura, 0) / 2; }
function Z(fb) { var gb = c(fb.rotY, 0); return { cx: c(fb.cx, 0), cz: c(fb.cz, 0), ux: Math.cos(gb), uz: -Math.sin(gb), hx: c(fb.comprimento, 0) / 2, hz: c(fb.espessura, 0.15) / 2 }; }
function _(fb, gb, hb, ib) { var jb = gb - fb.cx, kb = hb - fb.cz, lb = jb * fb.ux + kb * fb.uz, mb = -jb * fb.uz + kb * fb.ux; return Math.abs(lb) <= fb.hx + ib && Math.abs(mb) <= fb.hz + ib; }
function $(fb, gb) {
var hb = fb.map(function (qb) { return qb[0]; }), ib = fb.map(function (qb) { return qb[1]; }), jb = Math.min.apply(null, hb), kb = Math.max.apply(null, hb), lb = Math.min.apply(null, ib), mb = Math.max.apply(null, ib), nb = [], ob, pb;
for (ob = jb + gb / 2; ob < kb; ob += gb) for (pb = lb + gb / 2; pb < mb; pb += gb) if (z([ob, pb], fb)) nb.push([ob, pb]);
return nb;
}
function aa(fb) {
if (e(fb.contorno).length >= 3) return fb.contorno.map(function (nb) { return [c(nb.x, 0), c(nb.z, 0)]; });
var gb = c(fb.cx, 0), hb = c(fb.cz, 0), ib = c(fb.comprimento, 0) / 2, jb = c(fb.largura != null ? fb.largura : fb.profundidade, c(fb.espessura, 0)) / 2, kb = c(fb.rotY, 0), lb = Math.cos(kb), mb = -Math.sin(kb);
return [[-ib, -jb], [ib, -jb], [ib, jb], [-ib, jb]].map(function (nb) { return [gb + nb[0] * lb - nb[1] * mb, hb + nb[0] * mb + nb[1] * lb]; });
}
function ba(fb, gb, hb) {
hb = hb || {};
var ib = gb.contorno, jb = gb.cotaApoio, kb = e(fb && fb.caixas), lb = { lajes: [], paredes: [], pilares: [], coberturaLaje: 0, coberturaParede: 0 };
var mb = $(ib, 0.5), nb = kb.filter(function (Fb) { return Fb && Fb.tipo === "laje" && Math.abs(X(Fb) - jb) <= 0.35; });
if (nb.length && mb.length) {
var ob = nb.map(aa), pb = 0;
mb.forEach(function (Fb) { if (ob.some(function (Gb) { return z(Fb, Gb); })) pb++; });
lb.coberturaLaje = pb / mb.length; if (lb.coberturaLaje > 0) nb.forEach(function (Fb) { lb.lajes.push(String(Fb.id)); });
}
var qb = kb.filter(function (Fb) { return Fb && Fb.tipo === "parede" && X(Fb) >= jb - 0.6 && Y(Fb) < jb; }), rb = 0, sb = 0, tb;
for (tb = 0; tb < ib.length; tb++) {
var ub = ib[tb], vb = ib[(tb + 1) % ib.length], wb = Math.sqrt(Math.pow(vb[0] - ub[0], 2) + Math.pow(vb[1] - ub[1], 2)), xb = Math.max(2, Math.ceil(wb / 0.25)), yb;
for (yb = 0; yb < xb; yb++) { var zb = (yb + 0.5) / xb, Ab = ub[0] + (vb[0] - ub[0]) * zb, Bb = ub[1] + (vb[1] - ub[1]) * zb; rb++; if (qb.some(function (Fb) { return _(Z(Fb), Ab, Bb, 0.12); })) sb++; }
}
lb.coberturaParede = rb ? sb / rb : 0;
qb.forEach(function (Fb) { lb.paredes.push(String(Fb.id)); });
lb.rets = qb.map(Z);
kb.forEach(function (Fb) {
if (!Fb || Fb.tipo !== "pilar" || !(X(Fb) >= jb - 3.0 && X(Fb) <= jb + 0.05)) return;
var Gb = [c(Fb.cx, 0), c(Fb.cz, 0)], Hb = Math.max(0.3, c(Fb.comprimento, 0.2) / 2 + 0.1);
if (!A(Gb, ib, Hb)) return;
var Ib = String(Fb.material || Fb.mat || (Fb.cob && Fb.cob.material) || Fb.materialNome || "").toLowerCase();
lb.pilares.push({ id: String(Fb.id), x: g(Gb[0]), z: g(Gb[1]), madeira: /madeira|mlc|wood|pinus|eucalipto|nibra/.test(Ib), circ: Fb.forma === "circular" || Fb.secaoForma === "circular" || d(Number(Fb.diametro)), d: d(Number(Fb.diametro)) ? Number(Fb.diametro) : c(Fb.comprimento, 0.2), b: c(Fb.comprimento, 0.2), h: c(Fb.espessura, c(Fb.comprimento, 0.2)), mat: Ib, topo: f(X(Fb)) });
});
var Cb = e(hb.pontos).filter(function (Fb) { return Fb && d(Number(Fb.x)) && d(Number(Fb.z)); }).map(function (Fb) { return { x: g(Number(Fb.x)), z: g(Number(Fb.z)) }; });
var Db = hb.apoio === "laje" || hb.apoio === "paredes" || hb.apoio === "pilares" ? hb.apoio : null, Eb = !Db;
if (!Db) {
if (Cb.length >= 2) Db = "pilares";
else if (lb.coberturaLaje >= 0.6) Db = "laje";
else if (lb.coberturaParede >= 0.85) Db = "paredes";
else if (lb.pilares.length >= 2) Db = "pilares";
}
lb.tipo = Db; lb.automatico = Eb; lb.pontosMarcados = Cb;
lb.pontos = Db === "pilares" ? (Cb.length ? Cb : lb.pilares.map(function (Fb) { return { x: Fb.x, z: Fb.z }; })) : [];
if (!Db) lb.motivo = "Não achei apoio sob a cobertura: lance paredes no contorno, uma laje na cota de apoio ou pilares (ou marque os pontos de apoio).";
else if (Db === "laje" && lb.coberturaLaje < 0.6) lb.aviso = "Apoio \"laje\" escolhido à mão, mas a laje cobre só " + Math.round(lb.coberturaLaje * 100) + " % da planta.";
else if (Db === "paredes" && lb.coberturaParede < 0.85) lb.aviso = "Apoio \"paredes\" escolhido à mão, mas as paredes cobrem só " + Math.round(lb.coberturaParede * 100) + " % do contorno.";
else if (Db === "pilares" && lb.pontos.length < 2) lb.aviso = "Apoio \"pilares\" pede ao menos 2 pilares ou pontos marcados.";
return lb;
}
function ca(fb, gb) {
var hb = gb.telha ? gb.telha.familia : "generico", ib = fb === "tesoura", jb = hb === "fibrocimento" || hb === "sanduiche" || hb === "metalica";
if (fb === "vigas") return jb ? "mad-viga" : "mad-viga-cr";
if (ib) { if (hb === "fibrocimento" || hb === "sanduiche" || hb === "metalica") return "mad-tesoura-terca"; if (hb === "ecologica") return "mad-onduline"; if (hb === "shingle") return "mad-shingle"; return "mad-tesoura"; }
return hb === "fibrocimento" || hb === "sanduiche" || hb === "metalica" ? "mad-terca-direta" : "mad-terca";
}
function da(fb, gb) {
var hb = l(), ib = hb && hb.MODELOS ? hb.MODELOS[gb] : null, jb = fb.telha, kb = jb && d(jb.vaoMaxEntreApoios) ? jb.vaoMaxEntreApoios : null, lb;
if (!ib) return null;
if (!ib.caibro) lb = kb != null ? kb : 1.5;
else if (jb && d(jb.tercaMaxM)) lb = jb.tercaMaxM; else lb = hb.ESPAC.terca.m;
var mb = jb && d(jb.caibroM) ? jb.caibroM : hb.ESPAC.caibro.m, nb = jb && jb.galga && d(jb.galga.m) ? jb.galga.m : null;
return { M: ib, caibro: !!ib.caibro, ripa: !!ib.ripa, espTerca: lb, espCaibro: mb, galga: nb, secRipa: jb && jb.ripaSecao ? jb.ripaSecao : hb.SEC.ripa, secCaibro: hb.SEC.caibro };
}
function ea(fb, gb) {
var hb = fb.telha, ib = hb ? hb.familia : "generico", jb = [], kb, lb = [];
if (hb && d(hb.pesoKgM2)) { kb = hb.pesoKgM2 * 0.00980665; lb.push("telha " + h(hb.pesoKgM2, 2) + " kg/m² do catálogo (" + (hb.pesoFonte || "fabricante") + ")"); }
else { kb = t[ib] != null ? t[ib] : t.outra; lb.push("peso da telha NÃO verificado no catálogo: valor de partida do motor " + h(kb, 2) + " kN/m² (conferir com o fabricante)"); }
var mb = 0;
var nb = !(hb && d(hb.pesoKgM2)) && (ib === "ceramica" || ib === "concreto" || ib === "generico");
if (gb && !nb) {
if (gb.ripa && gb.galga) { mb += gb.secRipa.b * gb.secRipa.h / gb.galga * r; jb.push("ripas"); }
if (gb.caibro) { mb += gb.secCaibro.b * gb.secCaibro.h / gb.espCaibro * r; jb.push("caibros"); }
if (jb.length) lb.push((jb.join(" e ")) + " do modelo (" + h(r, 1) + " kN/m³)");
} else if (nb) lb.push("ripas e caibros já incluídos no valor de partida da telha cerâmica");
return { telha: g(kb), trama: g(mb), total: g(kb + mb), fontes: lb };
}
function fa(fb) {
var gb = o(); if (!gb) throw new Error("madmateriais.js não carregou");
var hb = fb || {};
return gb.perfil2022({ carregamento: "longa", umidade: c(hb.umidade, 3), produto: "serrada", betaC: 0.1, limVao: 300, limBalanco: 150 });
}
function ga(fb) { var gb = fb || {}; return o().perfil2022({ carregamento: "curta", umidade: c(gb.umidade, 3), produto: "serrada", betaC: 0.1, limVao: 300, limBalanco: 150 }); }
var ha = [0.08, 0.10, 0.12, 0.14, 0.16, 0.20], ia = [0.08, 0.10, 0.12, 0.14, 0.16, 0.20, 0.25, 0.30];
function ja(fb, gb) {
var hb = b("AcoVento", "./acovento.js"), ib = m(), jb = j({}, ib ? ib.estadoPadrao().obra : {}, i(gb || {}));
if (!hb) return { ok: false, motivo: "o motor de vento (js/acovento.js) não carregou" };
if (jb.lat == null || jb.lon == null) return { ok: false, motivo: "falta a localização da obra (cidade ou coordenadas) para achar o V0 da NBR 6123" };
var kb = Math.atan(fb.incl / 100) * 180 / Math.PI, lb = { a: fb.a, b: fb.b, h: Math.max(fb.peDireito, 1.2), hCumeeira: Math.max(fb.cotaCumeeira - fb.baseZ, fb.peDireito + 0.1), inclinacaoGraus: kb, cobertura: fb.tipo === "T1" ? "uma-agua" : "duas-aguas", nervuras: "retangulares" };
if (fb.tipo === "T1") lb.ladoAlto = "esquerda";
var mb = { local: { lat: c(jb.lat, null), lon: c(jb.lon, null), descricao: jb.local || "" }, s1: { tipo: jb.s1tipo === "plano" ? "plano" : jb.s1tipo, valor: c(jb.s1, 1) }, categoria: jb.categoria, grupoS3: c(jb.grupoS3, 2), geometria: lb, faces: i(jb.faces) };
var nb; try { nb = hb.calcular(mb, { todasDirecoes: true, obliquos: false, aberturaDominantePropria: true }); } catch (qb) { return { ok: false, motivo: "vento: " + (qb && qb.message ? qb.message : qb) }; }
if (!nb || !nb.ok) return { ok: false, motivo: "vento: " + JSON.stringify(nb && nb.erros || "sem resultado").slice(0, 160) };
var ob = 0, pb = 0; e(nb.casos).forEach(function (qb) { e(qb.pressao && qb.pressao.cobertura).forEach(function (rb) { if (d(rb.p)) { if (rb.p < ob) ob = rb.p; if (rb.p > pb) pb = rb.p; } }); });
return { ok: true, pmin: g(ob), pmax: g(pb), q: g(c(nb.q, 0)), v0: nb.v0, premissa: fb.tipo === "T2" ? null : "vento: a NBR 6123 não traz coeficientes de cobertura para " + ((fb.tipo === "T3" || fb.tipo === "T3L" || fb.tipo === "T3TU") ? "4 águas" : "1 água") + " — campo de pressões de 2 águas (Tabela 5) adotado como premissa; confirmar com o RT",
texto: "NBR 6123 (AcoVento), campo de pressões da cobertura de duas águas (Tabela 5) — sucção máxima " + h(-ob, 3) + " kN/m², pressão máxima " + h(pb, 3) + " kN/m², V0 " + h(nb.v0, 0) + " m/s" + (nb.s3Info ? ", S3 " + h(nb.s3Info.valor, 2) + " (grupo " + nb.s3Info.grupo + " da NBR 6123:" + nb.s3Info.edicao + ")" : ""), avisoS3: hb.avisoS3 ? hb.avisoS3(mb.grupoS3) : "" };
}
function ka(fb, gb) { var hb = 0, ib; for (ib in fb.reacoes) { var jb = gb * (fb.reacoes[ib][0] + fb.reacoes[ib][1]); if (jb > hb) hb = jb; } return hb; }
function la(fb, gb) { var hb = Infinity, ib; for (ib in fb.reacoes) { var jb = gb * (fb.reacoes[ib][0] + fb.reacoes[ib][1]); if (jb < hb) hb = jb; } return hb; }
function ma(fb) {
var gb = n(), hb = fb.L, ib = fb.apoios, jb = fb.cosT, kb = fb.sinT;
if (!ib || ib.length < 2) return { eta: Infinity, ok: false, Rcomp: 0, Rup: 0, parte: {}, motivo: "apenas " + (ib ? ib.length : 0) + " linha(s) de apoio: com menos de 2 apoios a peça não fica estável nem se verifica" };
var lb = fb.gArea * fb.trib + r * fb.b * fb.h + (fb.extraLinear || 0), mb = fb.q * fb.trib * jb, nb = lb * jb, ob = mb * jb, pb = lb * kb, qb = mb * kb;
function rb(Nb, Ob, Pb, Qb, Rb, Sb) { return gb.vigaFletida({ L: hb, apoios: ib, G: { d: [[0, hb, Nb]] }, Q: { d: Ob ? [[0, hb, Ob]] : [], p: Pb || [] }, b: Rb, h: Sb, classe: fb.classe, perfil: Qb }); }
var sb = rb(nb, ob, null, fb.perfilL, fb.b, fb.h), tb = sb.eta, ub = { gravidade: sb.eta, flexao: sb.eta_flexao, cisalhamento: sb.eta_cisalh, flecha: sb.eta_flecha }, vb = ka(sb, fb.perfilL.gamaQ || 1.4), wb = 0;
if (tb > 1 + 1e-9) return { eta: tb, ok: false, Rcomp: vb, Rup: 0, parte: ub };
if (fb.conc) {
var xb = ib.slice().sort(function (Nb, Ob) { return Nb - Ob; }), yb = 0, zb = hb / 2, Ab;
for (Ab = 0; Ab + 1 < xb.length; Ab++) if (xb[Ab + 1] - xb[Ab] > yb) { yb = xb[Ab + 1] - xb[Ab]; zb = (xb[Ab + 1] + xb[Ab]) / 2; }
var Bb = rb(nb, 0, [[zb, 1.0 * jb]], fb.perfilL, fb.b, fb.h), Cb = Bb.eta, Db = hb - xb[xb.length - 1];
if (Db > 0.05) { var Eb = rb(nb, 0, [[hb, 1.0 * jb]], fb.perfilL, fb.b, fb.h); Cb = Math.max(Cb, Eb.eta); ub.balanco = f(Db); }
ub.concentrada = Cb; tb = Math.max(tb, Cb);
}
if (fb.oblq) {
var Fb = rb(pb, qb, null, fb.perfilL, fb.h, fb.b), Gb = sb.eta_flexao, Hb = Fb.eta_flexao, Ib = fb.perfilL.kM != null ? fb.perfilL.kM : 0.7, Jb = Math.max(Gb + Ib * Hb, Ib * Gb + Hb);
ub.oblíqua = Jb; tb = Math.max(tb, Jb);
}
if (fb.vento) {
if (fb.vento.pmax > 0) { var Kb = rb(nb, fb.vento.pmax * fb.trib, null, fb.perfilC, fb.b, fb.h); ub.ventoPressao = Kb.eta; tb = Math.max(tb, Kb.eta); }
if (fb.vento.pmin < 0) {
var Lb = rb(nb / 1.4, fb.vento.pmin * fb.trib, null, fb.perfilC, fb.b, fb.h); ub.ventoSuccao = Lb.eta; tb = Math.max(tb, Lb.eta);
var Mb = la(Lb, 1.4); if (Mb < 0) wb = -Mb;
}
}
return { eta: tb, ok: tb <= 1 + 1e-9, Rcomp: vb, Rup: wb, parte: ub };
}
function na(fb, gb, hb, ib, jb, kb) {
var lb = n(), mb = kb ? [kb] : (jb ? ia : ha), nb;
for (nb = 0; nb < mb.length; nb++) {
var ob = mb[nb], pb = kb ? kb : ob, qb;
if (jb) qb = lb.circular2022({ N: -fb, d: pb, L0: Math.max(gb, 0.1), classe: hb, perfil: ib });
else qb = lb.compressao2022({ N: fb, Mx: 0, My: 0, b: pb, h: pb, L0x: Math.max(gb, 0.1), L0y: Math.max(gb, 0.1), classe: hb, perfil: ib });
if (qb.ok) return { ok: true, b: pb, h: pb, eta: f(qb.eta), N: f(fb), H: f(gb), circ: !!jb, lambda: f(Array.isArray(qb.lambda) ? Math.max(qb.lambda[0], qb.lambda[1]) : qb.lambda) };
}
return { ok: false, N: f(fb), H: f(gb), circ: !!jb, motivo: kb ? "o pilar/pontalete de " + h(kb * 100, 0) + " cm NÃO fecha à compressão e flambagem com N = " + h(fb, 1) + " kN e H = " + h(gb, 2) + " m" : "nenhum pontalete até " + h(mb[mb.length - 1] * 100, 0) + " cm fecha à compressão e flambagem (N = " + h(fb, 1) + " kN, H = " + h(gb, 2) + " m)" };
}
function oa(fb, gb, hb, ib, jb, kb) {
if (!(fb > 0)) return { ok: true, F: 0, n: 0, texto: kb + ": sem arrancamento líquido (o peso próprio vence a sucção)" };
var lb = b("MadLig", "./madligacoes.js"), mb = o(); if (!lb || !lb.pinosAxiais) return { ok: false, F: f(fb), texto: kb + ": o motor de ligações não carregou" };
var nb = ga(jb), ob = mb.classe2022(ib), pb = lb.cfg({ kmod: nb.kmod, kmod1: nb.kmod1, kmod2: nb.kmod2, rhok: ob.rhok, k90Tipo: ob.grupo === "dicotiledonea" ? "folhosa" : "conifera" });
var qb; try { qb = lb.pinosAxiais(pb, kb, fb, 0.001, gb, hb, 0.008, {}); } catch (sb) { qb = null; }
var rb = !!(qb && qb.ok);
return { ok: rb, F: f(fb), n: qb && qb.n ? qb.n : 0, d: qb && qb.d ? qb.d : 0, texto: kb + ": Fd = " + h(fb, 2) + " kN → " + (rb ? qb.n + " pinos Ø" + Math.round((qb.d || 0) * 1000) + " mm com chapa de 8 mm (madligacoes)" : "NÃO fecha com os pinos da biblioteca (aumente a seção ou a chapa)") };
}
function pa(fb, gb) { for (var hb = 0; hb < fb.length; hb++) { var ib = gb(fb[hb]); if (ib.ok) return { sec: fb[hb], r: ib }; } return null; }
function qa(fb) {
var gb = b("MadViga", "./madviga.js"), hb = gb ? gb.passo : undefined;
if (gb) gb.passo = 0.1;
try { return ra(fb); } finally { if (gb) gb.passo = hb; }
}
function ra(fb) {
var gb = p(), hb = Math.atan(fb.incl / 100), ib = Math.cos(hb), jb = Math.sin(hb), kb = gb.sobrecargaCobertura(fb.incl, {});
if (!kb.ok) return { ok: false, motivo: kb.motivo };
var lb = fa(fb.obra), mb = ga(fb.obra), nb = fb.classe || s, ob = [], pb = null, qb = fb.vento && fb.vento.ok ? fb.vento : null, rb = fb.ex;
var sb = fb.p.total, tb = fb.p.telha + (fb.p.trama - (fb.tr.caibro ? fb.tr.secCaibro.b * fb.tr.secCaibro.h / fb.tr.espCaibro * r : 0));
var ub = rb.lo - fb.bl, vb = (rb.hi + fb.br) - ub, wb;
function xb(Pb) {
if (fb.apoio === "laje") { var Qb = Math.max(1, Math.ceil((rb.hi - rb.lo) / Pb - 1e-9)), Rb = [], Sb; for (Sb = 0; Sb <= Qb; Sb++) Rb.push(rb.lo + Sb * (rb.hi - rb.lo) / Qb); return Rb.map(function (Tb) { return g(Tb - ub); }); }
if (fb.apoio === "pilares") return e(fb.lines).map(function (Tb) { return g(Tb - ub); });
return [g(rb.lo - ub), g(rb.hi - ub)];
}
wb = fb.apoio === "laje" ? fb.vaos : [0];
function yb(Pb, Qb) { return ma({ b: Pb.b, h: Pb.h, L: vb, apoios: Qb, trib: fb.esp, gArea: sb, q: kb.q, cosT: ib, sinT: jb, classe: nb, perfilL: lb, perfilC: mb, vento: qb, conc: true, oblq: true }); }
wb.forEach(function (Pb) {
var Qb = xb(Pb), Rb = pa(w, function (Tb) { return yb(Tb, Qb); }), Sb = null;
if (Rb) { Sb = Rb.sec.b * Rb.sec.h / fb.esp; if (fb.apoio === "laje") Sb += 0.08 * 0.08 * Math.max(0.2, fb.pontaleteH || 0.5) / (Pb * fb.esp); }
ob.push({ vao: fb.apoio === "laje" ? Pb : null, apoios: Qb.length, secao: Rb ? Rb.sec : null, eta: Rb ? f(Rb.r.eta) : null, custoM3porM2: Sb != null ? g(Sb) : null });
if (Rb && (!pb || Sb < pb.custo - 1e-9)) pb = { vao: Pb, ap: Qb, sec: Rb.sec, r: Rb.r, custo: Sb };
});
var zb = w[w.length - 1], Ab = xb(wb[0]);
if (!pb) return { ok: false, semSolucao: true, historico: ob, motivo: Ab.length < 2 ? "Só " + Ab.length + " linha de apoio real (pilar, ponto, parede ou laje) sob a cobertura: com menos de 2 apoios a terça não fica estável. Acrescente pilares ou pontos de apoio." : "Nenhuma terça até " + h(zb.b * 100, 0) + "×" + h(zb.h * 100, 0) + " cm fecha (gravidade, flexão oblíqua" + (qb ? ", vento" : "") + ") com " + Ab.length + " apoios e balanço de " + h(fb.bl, 2) + "/" + h(fb.br, 2) + " m. Aumente os apoios ou use tesouras." };
var Bb = Math.max(pb.ap[0], vb - pb.ap[pb.ap.length - 1]), Cb = pb.r.parte;
var Db = { ok: true, historico: ob, terca: { b: pb.sec.b, h: pb.sec.h, vao: pb.vao, apoios: pb.ap.length, balanco: f(Math.max(pb.ap[0], vb - pb.ap[pb.ap.length - 1])), eta: f(pb.r.eta), etaFlexao: f(Cb.flexao), etaCisalh: f(Cb.cisalhamento), etaFlecha: f(Cb.flecha), etaConcentrada: f(Cb.concentrada),
etaObliqua: Cb.oblíqua != null ? f(Cb.oblíqua) : null, etaVentoSuccao: Cb.ventoSuccao != null ? f(Cb.ventoSuccao) : null, etaVentoPressao: Cb.ventoPressao != null ? f(Cb.ventoPressao) : null },
sobrecarga: { q: kb.q, texto: kb.texto }, classe: nb, perfil: lb.nome, avisos: e(kb.avisos).slice(), ligacoes: [], vento: qb ? { pmin: qb.pmin, pmax: qb.pmax, v0: qb.v0, texto: qb.texto, premissa: qb.premissa } : null, balancoTerca: f(Bb) };
Db.ligacoes.push(oa(pb.r.Rup, pb.sec.b, pb.sec.h, nb, fb.obra, "terça × apoio (arrancamento)"));
var Eb = pb.r.Rcomp;
if (fb.viga) {
var Fb = pa(y, function (Pb) { return ma({ b: Pb.b, h: Pb.h, L: fb.viga.L, apoios: fb.viga.apoios, trib: fb.viga.trib, gArea: sb, extraLinear: r * pb.sec.b * pb.sec.h * fb.viga.trib / fb.esp, q: kb.q, cosT: ib, sinT: jb, classe: nb, perfilL: lb, perfilC: mb, vento: qb, conc: false, oblq: false }); });
if (Fb) { Db.viga = { b: Fb.sec.b, h: Fb.sec.h, vao: f(fb.viga.L), apoios: fb.viga.apoios.length, trib: f(fb.viga.trib), eta: f(Fb.r.eta) }; Db.ligacoes.push(oa(Fb.r.Rup, Fb.sec.b, Fb.sec.h, nb, fb.obra, "viga × pilar (arrancamento)")); Eb = 2 * Fb.r.Rcomp; }
else { var Gb = ma({ b: y[0].b, h: y[0].h, L: fb.viga.L, apoios: fb.viga.apoios, trib: fb.viga.trib, gArea: sb, q: kb.q, cosT: ib, sinT: jb, classe: nb, perfilL: lb, perfilC: mb, vento: qb, conc: false }); Db.ok = false; Db.semSolucao = true; Db.motivo = Gb.motivo ? "Viga: " + Gb.motivo : "Nenhuma viga até " + h(y[y.length - 1].b * 100, 0) + "×" + h(y[y.length - 1].h * 100, 0) + " cm fecha com vão de " + h(fb.viga.L) + " m entre pilares e terças a " + h(fb.viga.trib) + " m. Acrescente pilares (ou marque pontos de apoio)."; }
}
if (Db.ok && (fb.apoio === "laje" || fb.viga)) {
var Hb = Math.max(0.3, fb.pontaleteH || 0.5), Ib = fb.pilares || null, Jb = Ib && Ib.madeira, Kb = Jb ? (Ib.circ ? Ib.d : Math.max(Ib.b || 0.2, 0.08)) : null;
var Lb = na(Eb, Hb, nb, lb, !!(Jb && Ib.circ), Jb ? Kb : null);
Db.pontalete = Lb; if (!Lb.ok) { Db.ok = false; Db.semSolucao = true; Db.motivo = Lb.motivo; }
}
if (fb.tr.caibro && Db.ok) {
var Mb = fb.cb.L, Nb = fb.cb.apoios, Ob = pa(x, function (Pb) { return ma({ b: Pb.b, h: Pb.h, L: Mb, apoios: Nb, trib: fb.tr.espCaibro, gArea: tb, q: kb.q, cosT: ib, sinT: jb, classe: nb, perfilL: lb, perfilC: mb, vento: qb, conc: true, oblq: false }); });
if (Ob) { Db.caibro = { b: Ob.sec.b, h: Ob.sec.h, vao: f(fb.esp), balanco: f(Math.max(Nb[0], Mb - Nb[Nb.length - 1])), eta: f(Ob.r.eta) }; Db.ligacoes.push(oa(Ob.r.Rup, Ob.sec.b, Ob.sec.h, nb, fb.obra, "caibro × terça (arrancamento)")); }
else { Db.ok = false; Db.semSolucao = true; Db.motivo = "Nenhum caibro até " + h(x[x.length - 1].b * 100, 0) + "×" + h(x[x.length - 1].h * 100, 0) + " cm fecha com terças a " + h(fb.esp) + " m e balanço de beiral (caibros a " + h(fb.tr.espCaibro) + " m)."; }
}
Db.Rcomp = f(Eb); return Db;
}
function sa(fb) {
var gb = fb.t, hb = e(gb.aguasCalc).slice().sort(function (sb, tb) { return c(tb.area, 0) - c(sb.area, 0); }), ib = hb[0], jb = ib && ib.plano ? ib.plano : null; if (!jb) return null;
var kb = Math.sqrt(jb.bx * jb.bx + jb.bz * jb.bz); if (!(kb > 1e-9)) return null;
var lb = [jb.bx / kb, jb.bz / kb], mb = [-lb[1], lb[0]], nb = fb.contorno, ob = Infinity, pb = -Infinity, qb = Infinity, rb = -Infinity;
nb.forEach(function (sb) { var tb = mb[0] * sb[0] + mb[1] * sb[1], ub = lb[0] * sb[0] + lb[1] * sb[1]; if (tb < ob) ob = tb; if (tb > pb) pb = tb; if (ub < qb) qb = ub; if (ub > rb) rb = ub; });
return { d: lb, td: mb, lo: ob, hi: pb, dlo: qb, dhi: rb, s: kb, f: Math.sqrt(1 + kb * kb) };
}
function ta(fb, gb) { var hb = fb.slice().sort(function (jb, kb) { return jb - kb; }), ib = []; hb.forEach(function (jb) { if (!ib.length || jb - ib[ib.length - 1] > gb) ib.push(jb); else ib[ib.length - 1] = (ib[ib.length - 1] + jb) / 2; }); return ib; }
function ua(fb, gb, hb, ib) {
var jb = sa(fb); if (!jb) return null;
var kb = e(gb).map(function (tb) { return jb.td[0] * tb.x + jb.td[1] * tb.z; }).filter(function (tb) { return tb >= jb.lo - 0.1 && tb <= jb.hi + 0.1; }), lb = ta(kb, 0.3);
var mb = [], nb; for (nb = 1; nb < lb.length; nb++) mb.push(lb[nb] - lb[nb - 1]);
var ob = 0; lb.forEach(function (tb, ub) { var vb = ub === 0 ? (tb - (jb.lo - (hb || 0))) : (tb - lb[ub - 1]) / 2, wb = ub === lb.length - 1 ? ((jb.hi + (ib || 0)) - tb) : (lb[ub + 1] - tb) / 2; if (vb + wb > ob) ob = vb + wb; });
var pb = ta(e(gb).map(function (tb) { return jb.d[0] * tb.x + jb.d[1] * tb.z; }), 0.3), qb = (jb.dlo + jb.dhi) / 2;
var rb = pb.filter(function (tb) { return tb >= jb.dlo - 0.1 && tb <= qb + 0.1; }), sb = rb.map(function (tb) { return g((tb - jb.dlo) * jb.f); });
return { linhas: lb, vaoMax: f(mb.length ? Math.max.apply(null, mb) : 0), nLinhas: lb.length, trib: f(ob), eixo: jb, viga: { apoios: sb, L: f((qb - jb.dlo) * jb.f), trib: f(ob) } };
}
function va(fb, gb, hb, ib) {
if (ib === 1) {
var jb = [1, fb.tipo, fb.a, fb.b, f(fb.incl), typeof fb.beiral === "number" ? f(fb.beiral) : fb.beiral.todos.map(f).join("/"), fb.tipoId || "-", f(fb.cotaApoio), f(fb.baseZ),
hb ? hb.tipo : "-", (gb && gb.tesoura) || "-", gb && gb.aparente ? "A" : "-", e(hb && hb.pontos).map(function (pb) { return f(pb.x) + "," + f(pb.z); }).join(";"), gb && gb.classe || "-"].join("|");
var kb = 5381, lb; for (lb = 0; lb < jb.length; lb++) kb = ((kb << 5) + kb + jb.charCodeAt(lb)) | 0;
return (kb >>> 0).toString(16) + ":" + jb.length;
}
var mb = [q, fb.tipo, fb.a, fb.b, f(fb.incl), typeof fb.beiral === "number" ? f(fb.beiral) : fb.beiral.todos.map(f).join("/"), fb.tipoId || "-", f(fb.cotaApoio), f(fb.baseZ),
hb ? hb.tipo : "-", e(fb.eixoD).map(f).join("/"), (gb && gb.tesoura) || "-", fb.tipo === "T4" ? ((gb && gb.fechamento) || (hb && hb.tipo === "pilares" ? "aberto" : "fechado")) : "-", gb && gb.aparente ? "A" : "-", e(hb && hb.pontos).map(function (pb) { return f(pb.x) + "," + f(pb.z); }).join(";"), gb && gb.classe || "-"].concat(gb && gb._pil ? [gb._pil] : []).join("|");
if (fb.tipo === "T3L") mb += "|L:" + fb.c + "|" + fb.bb + "|" + e(fb.contorno).map(function (pb) { return f(pb[0]) + "," + f(pb[1]); }).join(";");
if (fb.tipo === "T3TU") mb += "|" + fb.planta + ":" + e(fb.legs).map(function (pb) { return f(pb.x0) + "/" + f(pb.w) + "/" + f(pb.c); }).join(";") + "|" + e(fb.contorno).map(function (pb) { return f(pb[0]) + "," + f(pb[1]); }).join(";") + (fb.anel ? "|furo:" + e(fb.furo).map(function (pb) { return f(pb[0]) + "," + f(pb[1]); }).join(";") : "");
var nb = 5381, ob; for (ob = 0; ob < mb.length; ob++) nb = ((nb << 5) + nb + mb.charCodeAt(ob)) | 0;
return (nb >>> 0).toString(16) + ":" + mb.length;
}
function wa(fb, gb, hb) {
if ((gb.tipo === "paredes" && (fb.tipo === "T2" || fb.tipo === "T3" || fb.tipo === "T3L" || fb.tipo === "T3TU" || fb.tipo === "T4")) || (gb.tipo === "pilares" && fb.tipo === "T4")) return { sistema: "tesoura", via: "motor" };
if (gb.tipo === "pilares" && fb.tipo === "T2") { var ib = ya(fb, gb, hb); if (ib && ib.ok) return { sistema: "tesoura", via: "motor", quiosque: ib }; }
if (gb.tipo === "pilares") return { sistema: "vigas", via: "laco" };
return { sistema: "terca", via: "laco" };
}
var xa = 0.15;
function ya(fb, gb, hb) {
hb = hb || {};
if (!fb || fb.tipo !== "T2" || !gb || gb.tipo !== "pilares" || hb.aparente || hb.sistema === "laco" || (hb.pontos && hb.pontos.length)) return null;
var ib = b("MadTelhadoDes", "./madtelhadodesenhado.js"); if (!ib || !ib.quadro) return null;
var jb = e(gb.pilares); if (jb.length < 2) return null;
var kb = T(fb); if (kb.erroEixo) return null;
var lb = kb.a, mb = kb.b, nb = ib.quadro(fb), ob = [], pb = [], qb = 0;
jb.forEach(function (Fb) {
var Gb = Fb.x - nb.O[0], Hb = Fb.z - nb.O[1], Ib = Gb * nb.u[0] + Hb * nb.u[1], Jb = Gb * nb.v[0] + Hb * nb.v[1];
if (Ib < -xa || Ib > lb + xa) return;
var Kb = { pl: Fb, X: Ib, Y: Jb };
if (Math.abs(Jb) <= xa) { Kb.face = "frente"; ob.push(Kb); } else if (Math.abs(Jb - mb) <= xa) { Kb.face = "fundo"; pb.push(Kb); } else qb++;
});
function rb(Fb) { return Fb.map(function (Gb) { return Gb.X; }).sort(function (Gb, Hb) { return Gb - Hb; }); }
function sb(Fb, Gb) { return !Fb.some(function (Hb) { return Math.abs(Hb.X - Gb) <= xa; }); }
var tb = function (Fb) { return "x " + h(Fb) + " m"; }, ub = null;
[[ob, "frente (z = 0)"], [pb, "fundo (z = " + h(mb) + " m)"]].forEach(function (Fb) { [0, lb].forEach(function (Gb) { if (!ub && sb(Fb[0], Gb)) ub = "não há pilar do modelo no canto " + tb(Gb) + " da face " + Fb[1]; }); });
if (!ub) ob.forEach(function (Fb) { if (!ub && sb(pb, Fb.X)) ub = "o pilar em " + tb(Fb.X) + " da face da frente não tem par na face do fundo"; });
if (!ub) pb.forEach(function (Fb) { if (!ub && sb(ob, Fb.X)) ub = "o pilar em " + tb(Fb.X) + " da face do fundo não tem par na face da frente"; });
if (ub) return { ok: false, motivo: "Quiosque sobre pilares (tesoura do motor T2): " + ub + ". Lance os pilares nos 4 cantos do vão (e nas linhas das tesouras) ou use \"aparente\" (vigas + terças)." };
var vb = rb(ob), wb = [], xb;
vb.forEach(function (Fb) { if (!wb.length || Fb - wb[wb.length - 1] > xa) wb.push(Fb); });
function yb(Fb) { var Gb, Hb = true; wb.forEach(function (Ib) { var Jb = Infinity; for (Gb = 0; Gb <= Fb; Gb++) Jb = Math.min(Jb, Math.abs(lb * Gb / Fb - Ib)); if (Jb > xa) Hb = false; }); return Hb; }
var zb = null, Ab = null, Bb = Math.max(1, Math.ceil(lb / 3.2 - 1e-9)), Cb = Math.max(1, Math.ceil(lb / 2.4 - 1e-9));
for (xb = Bb; xb <= Bb + 3 && zb == null; xb++) if (yb(xb)) zb = xb;
if (zb == null) return { ok: false, motivo: "Quiosque sobre pilares (tesoura do motor T2): os pilares estão em " + wb.map(tb).join("; ") + " e não caem numa grade regular de tesouras de até 3,2 m (a ≤ 15 cm). Alinhe os pilares em espaçamento regular ou use \"aparente\" (vigas + terças)." };
for (xb = Math.max(Cb, zb + 1); xb <= Cb + 3 && Ab == null; xb++) if (yb(xb)) Ab = xb;
var Db = 0; for (xb = 1; xb < wb.length; xb++) Db = Math.max(Db, wb[xb] - wb[xb - 1]);
var Eb = [];
[ob, pb].forEach(function (Fb) { Fb.forEach(function (Gb) { Eb.push({ id: Gb.pl.id, pl: Gb.pl, X: f(Gb.X), face: Gb.face }); }); });
return { ok: true, pilaresX: wb.map(function (Fb, Gb) { return Gb === 0 ? 0 : (Gb === wb.length - 1 ? lb : f(Fb)); }), usados: Eb, nCol: zb, tentativas: Ab ? [lb / zb, lb / Ab] : [lb / zb], vMax: Math.max(4, f(Db), lb / zb + 1e-6), interiores: qb };
}
function za(fb, gb, hb) {
var ib = b("MadTelhadoDes", "./madtelhadodesenhado.js"); if (!ib || !ib.escolher || !gb || !gb.tipo) return null;
var jb = wa(fb, gb, hb), kb = da(fb, ca(jb.sistema, fb)); if (!kb) return null;
var lb = T(fb);
return ib.escolher(lb && !lb.erroEixo ? lb : fb, gb, jb.quiosque ? j({}, hb || {}, { _quiosque: true }) : (hb || {}), kb);
}
function Aa(fb, gb, hb) {
var ib = gb && gb.variante ? j({}, fb || {}, { tesoura: gb.variante }) : (fb || {});
if (gb && gb.quiosque && hb) ib = j({}, ib, { _pil: e(hb.pilares).slice().sort(function (jb, kb) { return String(jb.id) < String(kb.id) ? -1 : 1; }).map(function (jb) { return [jb.id, f(jb.b), f(jb.h), f(jb.d), jb.circ ? "c" : "r", jb.madeira ? "M" : "-", jb.mat || ""].join(":"); }).join(";") });
return ib;
}
function Ba(fb) { var gb = fb && fb.cfg || {}; return (!gb.sistema && !fb.motor && /laço/i.test(String(fb.sistema || ""))) ? j({}, gb, { sistema: "laco" }) : gb; }
function Ca(fb, gb, hb, ib) {
hb = hb || {}; ib = ib || {};
var jb = V(fb, gb); if (!jb.ok) return jb;
var kb = ba(fb, jb, hb);
if (!kb.tipo && jb.virtualDe) return { ok: false, motivo: "Telhado por extrusão (perfil simétrico): as paredes precisam estar nas PONTAS do perfil (a até ~12 cm do contorno do perfil) para o frechal assentar nelas; senão a madeira ficaria no ar. Mova as paredes para as pontas do perfil ou use o telhado por contorno com o beiral desejado.", apoio: kb };
if (!kb.tipo) return { ok: false, motivo: kb.motivo, apoio: kb };
var lb, mb, nb = jb.tipo === "T2" && kb.tipo === "pilares" ? ya(jb, kb, hb) : null;
if ((kb.tipo === "paredes" && (jb.tipo === "T2" || jb.tipo === "T3" || jb.tipo === "T3L" || jb.tipo === "T3TU" || jb.tipo === "T4")) || (kb.tipo === "pilares" && jb.tipo === "T4") || (nb && nb.ok)) { lb = "tesoura"; mb = "motor"; }
else if (jb.tipo === "T4") return { ok: false, motivo: "Telhado sextavado/oitavado (T4): o módulo calcula sobre PAREDES em todo o contorno (os pilares são os do próprio motor). Lance as paredes no perímetro." };
else if (kb.tipo === "pilares") { lb = "vigas"; mb = "laco"; }
else { lb = "terca"; mb = "laco"; }
var ob = ca(lb, jb), pb = da(jb, ob); if (!pb) return { ok: false, motivo: "Modelo de madeira desconhecido: " + ob };
var qb = ea(jb, pb), rb = hb.classe || s;
var sb = za(jb, kb, hb), tb = Aa(hb, sb, kb);
var ub = { ok: true, id: String(gb), lido: jb, apoio: kb, cfg: i(hb), via: mb, sistema: lb, modelo: ob, trama: pb, pesos: qb, classe: rb, chave: va(jb, tb, kb), avisos: [], tipologia: sb };
if (kb.aviso) ub.avisos.push(kb.aviso);
if (nb && nb.ok) ub.quiosque = nb;
else if (nb) ub.avisos.push(nb.motivo + " Calculei pelo laço de vigas + terças.");
if (mb === "motor") {
if (jb.tipo === "T4" && kb.tipo === "pilares") {
var vb = [];
jb.contorno.forEach(function (Sb, Tb) { if (!kb.pilares.some(function (Ub) { return Math.sqrt(Math.pow(Ub.x - Sb[0], 2) + Math.pow(Ub.z - Sb[1], 2)) <= 0.15; })) vb.push("vértice " + (Tb + 1) + " (x " + h(Sb[0]) + "; z " + h(Sb[1]) + ")"); });
if (vb.length) return { ok: false, motivo: "Telhado " + (jb.n === 6 ? "sextavado" : "oitavado") + " sobre pilares: o motor T4 assenta o frechal em UM pilar por vértice do perímetro e não há pilar do modelo com o EIXO a até 15 cm do vértice em " + vb.length + " vértice(s): " + vb.join("; ") + ". Lance os pilares nos vértices do polígono ou apoie o telhado em paredes." };
}
var wb = T(jb);
if (wb.erroEixo) return { ok: false, motivo: wb.erroEixo };
if (wb.b < 3 - 1e-6) return { ok: false, motivo: "Vão de " + h(wb.b) + " m entre os eixos das paredes: o módulo calcula vão mínimo de 3 m." };
var xb = m(); if (!xb) return { ok: false, motivo: "O motor da madeira engenharada (js/madengentrada.js) não carregou." };
var yb = sb && sb.variante ? sb.variante : (hb.tesoura === "howe" || hb.tesoura === "fink" ? hb.tesoura : "pratt");
if ((jb.tipo === "T3" || jb.tipo === "T3L" || jb.tipo === "T3TU") && yb === "fink") { yb = "pratt"; ub.avisos.push("Tesoura Fink só existe para 2 águas; nas 4 águas usei Pratt."); }
if (jb.anel && yb === "howe") { yb = "pratt"; ub.avisos.push("Anel (pátio): tesoura Howe ainda não é detalhada nas barras N/S espelhadas; usei Pratt."); }
if (sb && sb.aviso) ub.avisos.push(sb.aviso);
var zb = u, Ab = hb.tentativas || (ub.quiosque ? ub.quiosque.tentativas.slice() : (jb.tipo === "T4" ? [3.2] : [3.2, 2.4]));
ub.tesoura = yb; ub.tentativas = Ab.slice(); ub.tentativa = 0; ub.sTes = Ab[0];
var Bb = xb.estadoPadrao(), Cb = ib.obra || {};
Bb.tip = (jb.tipo === "T3L" || jb.tipo === "T3TU") ? "T3" : jb.tipo; Bb.obra = j({}, Bb.obra, i(Cb));
void zb;
ub.estadoMad = Da(Bb, ub);
var Db = xb.validar(ub.estadoMad);
if (!Db.ok) {
var Eb = Db.falta.some(function (Sb) { return /cidade|coordenad|V0/i.test(Sb.texto); });
return { ok: false, pendente: Eb ? "local" : "entrada", motivo: Db.falta.map(function (Sb) { return Sb.texto; }).join(" "), prep: ub };
}
var Fb = b("MadEngWorker", "./madengworker.js"); if (!Fb) return { ok: false, motivo: "O orquestrador do motor (js/madengworker.js) não carregou." };
ub.sol = Fb.solicitacao(ub.estadoMad, "A");
} else {
var Gb = c(jb.beiralLat && jb.beiralLat[0], 0), Hb = c(jb.beiralLat && jb.beiralLat[1], 0), Ib = sa(jb);
if (!Ib) return { ok: false, motivo: "Não consegui achar o sentido do caimento da cobertura." };
var Jb = { incl: jb.incl, esp: pb.espTerca, tr: pb, p: qb, obra: ib.obra || {}, classe: rb, apoio: kb.tipo, ex: Ib, bl: Gb, br: Hb, pontaleteH: Math.max(0.3, jb.cotaCumeeira - jb.cotaApoio + 0.1) };
var Kb = jb.t.pacote && e(jb.t.pacote.aguas)[0], Lb = Kb && d(Kb.rampa) ? Kb.rampa : ((Ib.dhi - Ib.dlo) / 2 + Math.max(Gb, Hb, 0.3)) * Ib.f, Mb = Kb && Kb.nTercas ? Kb.nTercas : Math.max(2, Math.ceil((Lb - 0.35) / pb.espTerca) + 1), Nb = [], Ob;
for (Ob = 0; Ob < Mb; Ob++) Nb.push(g(0.25 + Ob * (Lb - 0.35) / Math.max(1, Mb - 1)));
Jb.cb = { L: f(Lb), apoios: Nb };
if (kb.tipo === "laje") Jb.vaos = [1.5, 1.8, 2.0, 2.4, 2.8, 3.2, 3.6, 4.0];
else if (kb.tipo === "pilares") {
var Pb = ua(jb, kb.pontos, Gb, Hb);
if (!Pb || Pb.nLinhas < 1) return { ok: false, motivo: "Os pilares/pontos não formam linhas de apoio dentro da cobertura." };
Jb.lines = Pb.linhas; ub.linhasPilares = Pb; Jb.viga = Pb.viga;
var Qb = kb.pilares.length ? kb.pilares : [], Rb = Qb.length > 0 && Qb.every(function (Sb) { return Sb.madeira; });
Jb.pilares = { madeira: Rb, circ: Qb.some(function (Sb) { return Sb.circ; }), d: Math.max.apply(null, Qb.map(function (Sb) { return Sb.d; }).concat([0.2])), b: Math.max.apply(null, Qb.map(function (Sb) { return Sb.b; }).concat([0.2])), topoMin: Qb.length ? Math.min.apply(null, Qb.map(function (Sb) { return Sb.topo; })) : jb.cotaApoio };
Jb.pontaleteH = Math.max(0.3, jb.cotaCumeeira - Jb.pilares.topoMin + 0.1);
} else ub.avisos.push("Terças contínuas entre as paredes (frechais) com o beiral em balanço (sem pontaletes intermediários).");
Jb.vento = ja(jb, ib.obra || {});
if (Jb.vento.avisoS3) ub.avisos.unshift(Jb.vento.avisoS3);
ub.ctx = Jb; ub.estado = fb;
}
return ub;
}
function Da(fb, gb) {
var hb = T(gb.lido), ib = fb.obra, jb = gb.pesos;
var kb = (hb.telha ? (hb.telha.produto || hb.telha.familia) : "telha do modelo") + " + trama do modelo";
if (hb.tipo === "T4") {
var lb = gb.cfg && (gb.cfg.fechamento === "aberto" || gb.cfg.fechamento === "fechado") ? gb.cfg.fechamento : (gb.apoio && gb.apoio.tipo === "pilares" ? "aberto" : "fechado");
fb.t4 = { fechamento: lb, n: String(hb.n), R: hb.R, peDireito: Math.max(hb.peDireito, 1.2), incl: hb.incl, cotaPiso: hb.baseZ, beiral: hb.beiral, vMaxPilar: gb.apoio && gb.apoio.tipo === "pilares" ? Math.max(4.0, hb.lados[0] * 1.02) : 4.0, sTercaMax: gb.trama.espTerca, telhaPeso: jb.total, telhaDescricao: kb, pilarCentral: "nao", caibroMeio: "auto" };
} else if (hb.tipo === "T3L") {
fb.t3 = { planta: "L", vao: hb.b, comp: hb.a, vaoB: hb.bb, compB: hb.c, peDireito: Math.max(hb.peDireito, 1.2), incl: hb.incl, cotaPiso: hb.baseZ, beiral: hb.beiral, sTes: gb.sTes, sTercaMax: gb.trama.espTerca, vMaxPilar: 4.0, telhaPeso: jb.total, telhaDescricao: kb, tesoura: gb.tesoura === "howe" ? "howe" : "pratt" };
} else if (hb.tipo === "T3TU") {
fb.t3 = { planta: "TU", anel: !!hb.anel, compC: hb.anel ? hb.c : undefined, wV: hb.anel ? hb.wV : undefined, avisoFaixas: hb.anel ? (hb.avisoFaixas || undefined) : undefined, vao: hb.b, comp: hb.a, legs: i(hb.legs), peDireito: Math.max(hb.peDireito, 1.2), incl: hb.incl, cotaPiso: hb.baseZ, beiral: hb.beiral, sTes: gb.sTes, sTercaMax: gb.trama.espTerca, vMaxPilar: 4.0, telhaPeso: jb.total, telhaDescricao: kb, tesoura: gb.tesoura === "howe" ? "howe" : "pratt" };
} else if (hb.tipo === "T3") {
fb.t3 = { vao: hb.b, comp: hb.a, peDireito: Math.max(hb.peDireito, 1.2), incl: hb.incl, cotaPiso: hb.baseZ, beiral: hb.beiral, sTes: gb.sTes, sTercaMax: gb.trama.espTerca, vMaxPilar: 4.0, telhaPeso: jb.total, telhaDescricao: kb, tesoura: gb.tesoura === "howe" ? "howe" : "pratt" };
} else {
var mb = hb.beiral;
fb.t2 = { vao: hb.b, comp: hb.a, peDireito: Math.max(hb.peDireito, 1.2), incl: hb.incl, cotaPiso: hb.baseZ, beiral: { frente: mb.eave[0], fundo: mb.eave[1], esq: mb.gable[0], dir: mb.gable[1] }, sistema: gb.tesoura === "howe" ? "tesoura-howe" : (gb.tesoura === "fink" ? "tesoura-fink" : "tesoura"),
sTes: gb.sTes, sCaibro: 1.0, vMaxCumeeira: 4.0, sTercaMax: gb.trama.espTerca, telhaPeso: jb.total, telhaDescricao: kb, assento: "deslizante", vergasVidro: false };
if (gb.quiosque) { fb.t2.pilaresX = gb.quiosque.pilaresX.slice(); fb.t2.semPilarOitao = true; fb.t2.vMaxCumeeira = gb.quiosque.vMax; }
}
void ib;
return fb;
}
var Ea = { perna: ["BS", "MS"], linha: ["BI", "MI"], pendural: ["PD", "MP"], escora: ["DG", "MG"], terca: ["T"], espigao: ["E"] };
var Fa = { LB: "contraventamento", DX: "contraventamento", DP: "contraventamento", DV: "contraventamento" };
var Ga = { FR: "frechal", P: "pilar", PO: "pilar", PC: "pilar", CM: "cumeeira", LB: "contravento", DX: "contravento", DP: "contravento", DV: "contravento" };
function Ha(fb, gb) {
var hb = {}, ib = fb && fb.secoes || {}, jb = [];
Object.keys(Ea).forEach(function (kb) {
var lb = null; Ea[kb].forEach(function (mb) { var nb = ib[mb]; if (nb && d(nb.b) && d(nb.h) && (!lb || nb.b * nb.h > lb.b * lb.h)) lb = { b: f(nb.b), h: f(nb.h) }; });
if (lb) hb[kb] = lb;
});
if (!(gb && gb.tesoura === "howe")) { if (hb.escora) jb.push("escora do BIM sem grupo calculado equivalente (a diagonal da " + (gb && gb.tesoura === "fink" ? "Fink" : "Pratt") + " é tracionada, a escora é comprimida)"); delete hb.escora; }
return { secoes: hb, semPeca: jb };
}
function Ia(fb, gb, hb, ib) {
var jb = [];
if (fb.lido.tipo === "T3L") jb.push("vento: a NBR 6123 não traz coeficientes de cobertura para 4 águas em planta em L — campo de 2 águas (Tabela 5) calculado por asa (cada asa com a sua cumeeira) adotado como premissa; confirmar com o RT");
if (fb.lido.tipo === "T3TU") jb.push("vento: a NBR 6123 não traz coeficientes de cobertura para 4 águas em planta em " + fb.lido.planta + " — campo de 2 águas (Tabela 5) calculado por asa adotado como premissa; sobrepressão local na reentrância de cada rincão e sombreamento entre as asas pendentes ao RT");
if (fb.lido.tipo === "T3TU") { var kb = e(gb && gb.naoVerificado); if (kb.length) kb.forEach(function (mb) { jb.push("T/U: NÃO VERIFICADO — " + String(mb).replace(/ — confirmar pelo RT\.?$/, "") + "; confirmar pelo RT"); }); else if (!(gb && gb.ligacoesT3)) jb.push("T/U: ligações detalhadas dos nós NÃO verificadas (o cálculo não trouxe a verificação detalhada); o orçamento traz pinos e chapas por estimativa pelo critério do L"); }
if (fb.lido.tipo === "T3") jb.push("vento: a NBR 6123 não traz coeficientes de cobertura para 4 águas — campo de 2 águas (Tabela 5) adotado como premissa; confirmar com o RT");
if (ib) jb.push("peças do modelo SEM grupo calculado pelo motor (marcadas calcNao): caibros e ripas — seguem o SINAPI/catálogo da telha; a estrutura de madeira (tesouras, terças, espigões, frechal, cumeeira) é a do motor, com os sólidos cortados");
else jb.push("peças do modelo SEM grupo calculado pelo motor (marcadas calcNao): montante (sarrafos), caibros e ripas" + (hb.semPeca.length ? "; " + hb.semPeca.join("; ") : "") + " — seguem o SINAPI/catálogo; a geometria da tesoura do BIM é a do SINAPI, as seções são as do motor");
var lb = 0; try { Object.keys(gb.reacoes || {}).forEach(function (mb) { var nb = gb.reacoes[mb]; (Array.isArray(nb) ? nb : [nb]).forEach(function (ob) { if (d(ob) && ob < lb) lb = ob; }); }); } catch (mb) { lb = 0; }
if (fb.quiosque) {
jb.push("vento: o motor T2 calcula a edificação FECHADA (Tabela 5 da NBR 6123, pressão nas faces levada aos pilares, abertura dominante); a cobertura isolada de quiosque ABERTO (coeficientes próprios da norma) NÃO foi verificada — confirmar com o RT");
jb.push("pilares do modelo: base (chumbadores/fundação), contraventamento no plano dos pilares e ligação frechal × topo do pilar NÃO verificados" + (lb < 0 ? " — arrancamento de " + h(-lb, 1) + " kN no apoio" : "") + ": projeto do RT");
} else jb.push("ligação frechal × parede (chumbador/cinta) NÃO verificada" + (lb < 0 ? " — arrancamento de " + h(-lb, 1) + " kN no apoio" : "") + ": projeto do RT");
return jb;
}
function Ja(fb, gb) {
var hb = fb.lido, ib = e(gb && gb.t3 && gb.t3.membros).concat(e(gb && gb.t2 && gb.t2.membros)), jb = gb && gb.secoes || {}, kb = hb.contorno, lb = [], mb = [], nb = null;
var ob = kb.map(function (xb) { return xb[0]; }), pb = kb.map(function (xb) { return xb[1]; }), qb = Math.min.apply(null, ob), rb = Math.max.apply(null, ob), sb = Math.min.apply(null, pb), tb = Math.max.apply(null, pb);
var ub = kb.every(function (xb) { return (Math.abs(xb[0] - qb) < 1e-3 || Math.abs(xb[0] - rb) < 1e-3) && (Math.abs(xb[1] - sb) < 1e-3 || Math.abs(xb[1] - tb) < 1e-3); });
var vb = {}, wb = 0;
ib.forEach(function (xb) {
var yb = Ga[xb.g]; if (!yb) return;
var zb = jb[xb.g === "DV" ? "DX" : xb.g]; if (!zb) return;
var Ab = d(zb.b) ? zb.b : zb.d, Bb = d(zb.h) ? zb.h : zb.d; if (!(Ab > 0) || !(Bb > 0)) return;
if (!ub) { vb[xb.g] = 1; return; }
function Cb(Fb) { var Gb = Fb[0], Hb = Fb[1], Ib = Fb[2]; return hb.eixoA === "x" ? [qb + Gb, Ib, sb + Hb] : [qb + Hb, Ib, sb + Gb]; }
var Db = Cb(xb.p0), Eb = Cb(xb.p1);
if (yb === "pilar" && e(fb.apoio && fb.apoio.rets).some(function (Fb) { return _(Fb, Db[0], Db[2], 0.25); })) { wb++; return; }
lb.push({ r: yb, b: f(Ab), h: f(Bb), x0: f(Db[0]), y0: f(Db[1]), z0: f(Db[2]), x1: f(Eb[0]), y1: f(Eb[1]), z1: f(Eb[2]) });
});
if (!ub) { nb = hb.tipo === "T3TU" ? "planta em " + hb.planta + ": frechal, pilares e contraventamento do motor ficam só na lista de peças do módulo Madeira" : "retângulo fora dos eixos: frechal, pilares e contraventamento do motor ficam só na lista de peças do módulo Madeira"; Object.keys(vb).forEach(function (xb) { mb.push(xb + " (" + Ga[xb] + ")"); }); }
if (wb) nb = (nb ? nb + "; " : "") + wb + " pilar(es) do motor ficam SOBRE parede do modelo: o frechal assenta na parede e não se cria pilar";
return { lista: lb.slice(0, 90), semPeca: mb, aviso: nb, truncado: lb.length > 90, pilaresSobreParede: wb };
}
function Ka(fb, gb) {
var hb = { motivos: [], avisos: [] }, ib = fb.apoio, jb = gb && gb.secoes && gb.secoes.P, kb = fb.quiosque;
if (kb && ib && ib.tipo === "pilares" && fb.lido && fb.lido.tipo === "T2") return La(fb, gb, kb, jb);
if (!(fb.lido && fb.lido.tipo === "T4" && ib && ib.tipo === "pilares" && jb)) return hb;
var lb = d(jb.b) ? jb.b : jb.d, mb = d(jb.h) ? jb.h : jb.d; if (!(lb > 0) || !(mb > 0)) return hb;
var nb = [lb, mb].sort(function (sb, tb) { return sb - tb; }), ob = function (sb) { return h(sb * 100, 0); }, pb = [], qb = [], rb = {};
fb.lido.contorno.forEach(function (sb, tb) {
var ub = null, vb = Infinity; e(ib.pilares).forEach(function (zb) { var Ab = Math.sqrt(Math.pow(zb.x - sb[0], 2) + Math.pow(zb.z - sb[1], 2)); if (Ab <= 0.15 && Ab < vb) { vb = Ab; ub = zb; } });
if (!ub || rb[ub.id]) return; rb[ub.id] = 1;
var wb = ub.circ ? ub.d : ub.b, xb = ub.circ ? ub.d : (ub.h != null ? ub.h : ub.b), yb = [wb, xb].sort(function (zb, Ab) { return zb - Ab; });
if (yb[0] < nb[0] - 0.004 || yb[1] < nb[1] - 0.004) pb.push("pilar do modelo " + ub.id + " " + ob(wb) + "×" + ob(xb) + " cm < calculado " + ob(lb) + "×" + ob(mb) + " cm (vértice " + (tb + 1) + ")");
if (!ub.madeira) qb.push("pilar do modelo " + ub.id + " (vértice " + (tb + 1) + ")" + (ub.mat ? " é \"" + ub.mat + "\"" : " sem material de madeira informado"));
});
if (pb.length) hb.motivos.push("T4 sobre pilares do modelo: " + pb.join("; ") + " — o cálculo vale para o pilar calculado, não para o do modelo");
if (qb.length) hb.motivos.push("T4 sobre pilares do modelo: " + qb.join("; ") + " — não é de madeira; o cálculo (NBR 7190) assume pilar de madeira " + ob(lb) + "×" + ob(mb) + " cm");
if (hb.motivos.length) hb.avisos.push("Pilar calculado pelo motor: " + ob(lb) + "×" + ob(mb) + " cm (madeira). Troque os pilares do modelo por essa seção (ou maior) e recalcule para fechar.");
return hb;
}
function La(fb, gb, hb, ib) {
var jb = { motivos: [], avisos: [] }, kb = function (Eb) { return h(Eb * 100, 0); }, lb = ib && (d(ib.b) ? ib.b : ib.d), mb = ib && (d(ib.h) ? ib.h : ib.d);
if (!(lb > 0) || !(mb > 0)) { jb.motivos.push("T2 sobre pilares do modelo: o motor não devolveu a seção do pilar — não há como conferir os pilares do modelo"); return jb; }
var nb = [lb, mb].sort(function (Eb, Fb) { return Eb - Fb; }), ob = [], pb = [], qb = {};
hb.usados.forEach(function (Eb) {
var Fb = Eb.pl, Gb = "(" + (Eb.face === "frente" ? "frente" : "fundo") + ", " + "x " + h(Eb.X) + " m)";
if (qb[Fb.id]) return; qb[Fb.id] = 1;
var Hb = Fb.circ ? Fb.d : Fb.b, Ib = Fb.circ ? Fb.d : (Fb.h != null ? Fb.h : Fb.b), Jb = [Hb, Ib].sort(function (Kb, Lb) { return Kb - Lb; });
if (Jb[0] < nb[0] - 0.004 || Jb[1] < nb[1] - 0.004) ob.push("pilar do modelo " + Fb.id + " " + kb(Hb) + "×" + kb(Ib) + " cm < calculado " + kb(lb) + "×" + kb(mb) + " cm " + Gb);
if (!Fb.madeira) pb.push("pilar do modelo " + Fb.id + " " + Gb + (Fb.mat ? " é \"" + Fb.mat + "\"" : " sem material de madeira informado"));
});
if (ob.length) jb.motivos.push("T2 sobre pilares do modelo: " + ob.join("; ") + " — o cálculo vale para o pilar calculado, não para o do modelo");
if (pb.length) jb.motivos.push("T2 sobre pilares do modelo: " + pb.join("; ") + " — não é de madeira; o cálculo (NBR 7190) assume pilar de madeira " + kb(lb) + "×" + kb(mb) + " cm");
if (jb.motivos.length) jb.avisos.push("Pilar calculado pelo motor: " + kb(lb) + "×" + kb(mb) + " cm (madeira). Troque os pilares do modelo por essa seção (ou maior) e recalcule para fechar.");
if (hb.interiores) jb.avisos.push(hb.interiores + " pilar(es) do modelo fora das 2 faces (no interior da planta) NÃO entram no cálculo: a tesoura vence o vão entre as faces.");
var rb = gb && gb.secoes && gb.secoes.FR, sb = rb && (d(rb.b) ? rb.b : rb.d), tb = rb && (d(rb.h) ? rb.h : rb.d), ub = gb && gb.pior && gb.pior.FR;
if (!(sb > 0) || !(tb > 0)) jb.motivos.push("T2 sobre pilares do modelo: o frechal (viga que liga os pilares) saiu SEM seção calculada pelo motor");
else if (!(d(Number(ub)))) jb.motivos.push("T2 sobre pilares do modelo: o frechal " + kb(sb) + "×" + kb(tb) + " cm não tem η verificado no resultado do motor");
else if (Number(ub) > 1 + 1e-9) jb.motivos.push("T2 sobre pilares do modelo: o frechal " + kb(sb) + "×" + kb(tb) + " cm reprova (η = " + h(Number(ub), 2) + ")");
var vb = b("MadTipologias", "./madtipologias.js");
if (vb && vb.T2 && fb.sol && fb.sol.proj && fb.sol.proj.params) {
try {
var wb = vb.T2.geometria(i(fb.sol.proj.params)), xb = wb.membros.filter(function (Eb) { return Eb.g === "FR"; }), yb = wb.membros.filter(function (Eb) { return Eb.g === "BI"; }), zb = wb.membros.filter(function (Eb) { return Eb.g === "P"; });
var Ab = function (Eb) { return xb.length > 0 && xb.every(function (Fb) { return e(Fb.nos).some(function (Gb) { return Math.abs(Gb[0] - Eb) < 1e-6; }); }); };
var Bb = yb.filter(function (Eb) { return !Ab(Eb.p0[0]); }).length + zb.filter(function (Eb) { return !Ab(Eb.p0[0]); }).length, Cb = yb.filter(function (Eb) { return !zb.some(function (Fb) { return Math.abs(Fb.p0[0] - Eb.p0[0]) < 1e-6; }); }).length, Db = 0;
zb.map(function (Eb) { return Eb.p0[0]; }).filter(function (Eb, Fb, Gb) { return Gb.indexOf(Eb) === Fb; }).sort(function (Eb, Fb) { return Eb - Fb; }).forEach(function (Eb, Fb, Gb) { if (Fb) Db = Math.max(Db, Eb - Gb[Fb - 1]); });
if (Bb) jb.motivos.push("T2 sobre pilares do modelo: " + Bb + " tesoura(s)/pilar(es) do motor não caem em nó do frechal — o apoio da tesoura na viga não se confirma");
else if (sb > 0 && tb > 0) jb.avisos.push("Tesouras apoiadas no frechal (viga sobre os pilares, " + kb(sb) + "×" + kb(tb) + " cm, vão máximo entre pilares " + h(Db) + " m): " + yb.length + " tesoura(s), " + (yb.length - Cb) + " sobre pilar e " + Cb + " no meio do vão, apoiada(s) no frechal.");
} catch (Eb) { jb.motivos.push("T2 sobre pilares do modelo: não consegui conferir o apoio das tesouras no frechal (" + String(Eb && Eb.message || Eb).slice(0, 80) + ")"); }
}
return jb;
}
function Ma(fb, gb) {
var hb = fb.lido.quadroTU, ib = fb.apoio || {}, jb = e(ib.rets), kb = e(ib.paredes), lb = {}, mb = [];
if (!hb) return [];
e(gb.cargasNasParedes).forEach(function (nb) {
var ob = hb.O[0] + nb.x * hb.u[0] + nb.z * hb.v[0], pb = hb.O[1] + nb.x * hb.u[1] + nb.z * hb.v[1], qb = -1, rb;
for (rb = 0; rb < jb.length; rb++) if (_(jb[rb], ob, pb, 0.25)) { qb = rb; break; }
var sb = qb >= 0 && kb[qb] != null ? String(kb[qb]) : "pilar (" + h(ob) + "; " + h(pb) + ")";
if (!lb[sb]) { lb[sb] = { apoio: sb, kN: 0, vigas: 0, kNk: 0 }; mb.push(sb); }
lb[sb].kN += c(nb.kN, 0); lb[sb].kNk += c(nb.kNk, 0); lb[sb].vigas++;
});
return mb.map(function (nb) { return { apoio: lb[nb].apoio, kN: f(lb[nb].kN), vigas: lb[nb].vigas, kNk: f(lb[nb].kNk) }; });
}
function Na(fb, gb) {
var hb = b("MadEngSaidas", "./madengsaidas.js"), ib = hb && hb.preliminar ? hb.preliminar(gb) : { preliminar: !gb.ok, motivos: [] };
var jb = Ha(gb, fb), kb = Ja(fb, gb), lb = e(ib.motivos).slice();
if (gb.semSolucao && !lb.length) lb.push("o motor não achou seção no catálogo que feche");
var mb = 0; Object.keys(gb.pior || {}).forEach(function (xb) { var yb = Number(gb.pior[xb]); if (isFinite(yb) && yb > mb) mb = yb; });
var nb = { sTes: fb.sTes, ok: !!gb.ok && !gb.semSolucao };
var ob = !ib.preliminar && !gb.semSolucao;
var pb = b("MadTelhadoDes", "./madtelhadodesenhado.js"), qb = !!(pb && pb.payload && pb.payload(fb, gb)), rb = Ia(fb, gb, jb, qb);
var sb = Ka(fb, gb); rb = sb.motivos.concat(rb);
if (!ob && fb.tentativa + 1 < fb.tentativas.length) return { ok: true, repetir: true, tentativa: nb, motivo: lb[0] || "não fechou" };
var tb = Wa(fb, { sistema: "tesouras " + (fb.tesoura === "howe" ? "Howe" : fb.tesoura === "fink" ? "Fink" : "Pratt") + " (" + fb.lido.tipo + ", motor de madeira engenharada)", secoes: jb.secoes, semPeca: qb ? [] : jb.semPeca.concat(kb.semPeca), preliminar: !ob || rb.length > 0, motivos: lb.concat(rb),
espApoio: fb.sTes, espTerca: fb.trama.espTerca, eta: { max: f(mb) }, v0: gb.v0, avisos: sb.avisos.concat(e(gb.avisos).slice(0, 3), kb.aviso ? [kb.aviso] : []), pecasMotor: kb.lista,
naoVerificado: fb.quiosque ? ["ligação frechal × topo do pilar, base e contraventamento dos pilares; vento de cobertura isolada"] : ["ligação frechal × parede (chumbador/cinta)"], tentativas: nb });
if (fb.lido.tipo === "T3TU") {
tb.cargasNasParedes = Ma(fb, gb);
tb.planta = fb.lido.planta; tb.pendenciasRT = e(gb.pendenciasRT).map(function (xb) { return String(xb.texto || "").slice(0, 240); }).slice(0, 8);
tb.pranchas = { ok: true, aviso: "Pranchas detalhadas do T/U, manual de montagem e fichas de corte: no módulo Madeira (entrada desta cobertura) e em Saídas do telhado" }; tb.naoVerificado = e(tb.naoVerificado).concat(e(gb.naoVerificado).map(function (xb) { return String(xb).slice(0, 260); }));
if (gb.reacoesParedes && gb.reacoesParedes.soma) tb.equilibrioReacoes = { ok: !!gb.reacoesParedes.ok, erro: gb.reacoesParedes.erro, soma: gb.reacoesParedes.soma, cargas: gb.reacoesParedes.cargas };
}
var ub = b("MadTelhadoDes", "./madtelhadodesenhado.js"); if (ub && ub.payload) { var vb = ub.payload(fb, gb); if (vb) { tb.motor = vb; delete tb.pecasMotor; } }
if (fb.tipologia) tb.tipologia = { tipo: fb.tipologia.tipo, variante: fb.tipologia.variante, auto: !!fb.tipologia.auto, criterio: fb.tipologia.criterio, fonte: fb.tipologia.fonte };
var wb = e(gb.orcamento && gb.orcamento.itens).filter(function (xb) { return /pino|chapa|parafuso|chumbador|aço|aco|cinta|sela|cubo/i.test(String(xb.descricao || "")) && !/MLC|frete|montagem|ícamento|içamento|verniz|stain/i.test(String(xb.descricao || "")); });
if (wb.length) tb.ligOrc = wb.slice(0, 12).map(function (xb) { return { d: String(xb.descricao).slice(0, 110), un: String(xb.un || ""), q: g(c(xb.qtd, 0)) }; });
tb.secoesMotor = {}; ["FR", "P", "PO", "CM"].forEach(function (xb) { var yb = gb.secoes && gb.secoes[xb]; if (yb && (d(yb.b) || d(yb.d))) tb.secoesMotor[xb] = { b: f(d(yb.b) ? yb.b : yb.d), h: f(d(yb.h) ? yb.h : yb.d) }; });
return { ok: true, calc: tb, resumo: db(tb), resultadoMotor: { ok: gb.ok, semSolucao: gb.semSolucao, secoes: gb.secoes } };
}
var Oa = "pilares, pórtico e contraventamento não verificados — projeto do RT";
var Pa = "confirmar a laje com o RT: os pontaletes descarregam cargas concentradas na laje (ver cargasNaLaje)";
var Qa = ["terça CONTÍNUA sobre os apoios, com emendas SOBRE os apoios (peça comercial de até 6 m — a mais comprida é cortada na linha de apoio no modelo); o que passa do último apoio é balanço verificado (limBalanco), inclusive o beiral",
"terça SEM correntes: flexão oblíqua verificada (σx/f + km·σy/f nos dois eixos) com a componente paralela ao plano; o caibro NÃO é contado como travamento",
"pontalete rotulado nas duas pontas, L0 = H, travado por mão-francesa nas duas direções (peças no modelo); compressão e flambagem pela NBR 7190-1:2022 (circular pelo circular2022)"];
function Ra(fb, gb) {
var hb = [], ib = {}, jb = ["componente paralela ao plano nas vigas e nos caibros (axial, resolvida pelo contraventamento e pela fixação — conferir)", "detalhe do aparelho de apoio e das emendas (o desenho marca o corte; o detalhe é do projeto)"], kb = fb.apoio, lb = kb.tipo;
var mb = "laço de terças (" + lb + ")";
if (!gb.ok) {
hb.push(gb.motivo || "não fechou");
var nb = Wa(fb, { sistema: mb, secoes: {}, preliminar: true, motivos: hb.concat(lb === "pilares" ? [Oa] : []), espTerca: fb.trama.espTerca, naoVerificado: jb, avisos: [] });
nb.semSolucao = true; nb.premissas = Qa.slice(0, 1);
return { ok: true, calc: nb, resumo: "SEM SOLUÇÃO — " + hb[0] };
}
ib.terca = { b: gb.terca.b, h: gb.terca.h };
if (gb.caibro) ib.caibro = { b: gb.caibro.b, h: gb.caibro.h };
if (gb.viga) ib.viga = { b: gb.viga.b, h: gb.viga.h };
var ob = fb.ctx && fb.ctx.pilares;
if (gb.pontalete && gb.pontalete.ok && !(lb === "pilares" && ob && ob.madeira)) ib.pontalete = { b: gb.pontalete.b, h: gb.pontalete.h };
var pb = gb.vento, qb = e(gb.ligacoes);
if (!pb) { var rb = fb.ctx && fb.ctx.vento && fb.ctx.vento.motivo ? fb.ctx.vento.motivo : "sem V0"; hb.push("vento NÃO verificado: " + rb + " — informe a cidade/coordenadas e recalcule"); }
else if (pb.premissa) hb.push(pb.premissa);
qb.forEach(function (vb) { if (!vb.ok) hb.push("ligação: " + vb.texto); });
if (lb === "pilares") hb.push(Oa);
if (lb === "laje") hb.push(Pa);
if (lb === "paredes") hb.push("ligação frechal × parede (chumbador/cinta) NÃO verificada" + (qb.length && qb[0].F ? " — arrancamento de " + h(qb[0].F, 2) + " kN por apoio" : "") + ": projeto do RT");
var sb = Wa(fb, { sistema: mb, secoes: ib, preliminar: hb.length > 0, motivos: hb, espApoio: lb === "pilares" ? Math.max(gb.terca.vao || 0, fb.linhasPilares ? fb.linhasPilares.vaoMax : 0.5, 0.5) : gb.terca.vao, espTerca: fb.trama.espTerca,
eta: { terca: gb.terca.eta, caibro: gb.caibro ? gb.caibro.eta : null, viga: gb.viga ? gb.viga.eta : null, flexao: gb.terca.etaFlexao, cisalhamento: gb.terca.etaCisalh, flecha: gb.terca.etaFlecha, concentrada: gb.terca.etaConcentrada, obliqua: gb.terca.etaObliqua, ventoSuccao: gb.terca.etaVentoSuccao, ventoPressao: gb.terca.etaVentoPressao, pontalete: gb.pontalete ? gb.pontalete.eta : null },
avisos: e(gb.avisos), naoVerificado: jb, v0: pb ? pb.v0 : null });
sb.laco = { vao: gb.terca.vao, apoios: gb.terca.apoios, balanco: gb.terca.balanco, classe: gb.classe, sobrecarga: gb.sobrecarga.q, historico: e(gb.historico).slice(0, 10) };
sb.continua = true; sb.contravento = !!(gb.pontalete); sb.premissas = Qa.slice();
if (pb) sb.vento = { pmin: pb.pmin, pmax: pb.pmax, v0: pb.v0, texto: pb.texto };
if (gb.pontalete) sb.pontalete = { ok: gb.pontalete.ok === true, b: gb.pontalete.b, h: gb.pontalete.h, H: gb.pontalete.H, N: gb.pontalete.N, eta: gb.pontalete.eta, circ: gb.pontalete.circ, pilarMadeira: !!(ob && ob.madeira) };
sb.ligacoes = qb.map(function (vb) { return { ok: vb.ok, F: vb.F, n: vb.n || 0, texto: vb.texto }; }).slice(0, 6);
if (lb === "laje") {
sb.distMeio = d(fb.cfg.distMeio) ? fb.cfg.distMeio : (d(fb.lido.t.distMeio) ? fb.lido.t.distMeio : (b("BimTelhadoAuto", "./bimtelhadoauto.js") || { DIST_MEIO: 0.5 }).DIST_MEIO);
sb.cargasNaLaje = Sa(fb, sb, gb);
var tb = sb.cargasNaLaje.vigas; delete sb.cargasNaLaje.vigas;
if (tb.length) {
var ub = Va(fb, gb, tb);
sb.vigasDistribuicao = { ok: ub.ok, secao: ub.secao, vigas: ub.vigas, calco: ub.calco, pontalete: ub.pontalete, limites: ub.limites, alfaN: ub.alfaN, premissa: ub.premissa, cargaPontalete_kN: ub.cargaPontalete_kN, criterio: "pontalete a mais de " + h(sb.distMeio) + " m do eixo da parede/viga mais perto = meio da laje" };
sb.cargasNasParedes = ub.cargasNasParedes;
if (ub.secao) sb.secoes.vigadist = { b: ub.secao.b, h: ub.secao.h };
if (ub.ok) { sb.secoes.vigadist = { b: ub.secao.b, h: ub.secao.h }; sb.motivos.push("viga de distribuição " + h(ub.secao.b * 100, 0) + "×" + h(ub.secao.h * 100, 0) + " cm (" + tb.length + " viga(s), " + sb.cargasNaLaje.viaVigaDistribuicao + " pontaletes do meio da laje): " + ub.premissa); }
else { sb.preliminar = true; sb.semSolucao = true; sb.motivos.unshift(ub.motivo); }
sb.motivos = sb.motivos.slice(0, 8);
}
}
return { ok: true, calc: sb, resumo: db(sb) };
}
function Sa(fb, gb, hb) {
var ib = l(), jb = { aviso: "confirmar a laje com o RT (punção, flexão local e carga total)", porPonto_kN: f((hb.Rcomp || 0) / 1.4), n: 0, total_kN: 0, pontos: [], viaVigaDistribuicao: 0, vigas: [] };
if (!ib || !ib.modelar || !fb.estado) return jb;
try {
var kb = i(fb.lido.t); kb.modelo = gb.modelo; kb.calcMadeira = gb;
var lb = ib.modelar(kb, fb.estado, {}), mb = [];
e(lb && lb.pecas).forEach(function (nb) {
if (nb.p === "pontalete" && nb.apoio === "laje") { if (nb.viga) jb.viaVigaDistribuicao++; else mb.push({ x: f(nb.a[0]), z: f(nb.a[2]), kN: jb.porPonto_kN }); }
if (nb.p === "vigadist") jb.vigas.push({ id: nb.vd, L: f(nb.L - (nb.ext0 || 0) - (nb.ext1 || 0)), Lfis: f(nb.L), espApoio: nb.espApoio, apoios: e(nb.apoiosVd), cargas: e(nb.cargas).map(function (ob) { return { x: ob.x, z: ob.z, s: ob.s }; }) });
});
jb.n = mb.length; jb.total_kN = f(mb.length * jb.porPonto_kN); jb.pontos = mb.slice(0, 60);
} catch (nb) { jb.erro = String(nb && nb.message || nb).slice(0, 80); }
return jb;
}
var Ta = 1.0;
function Ua() { var fb = b("BimTelhadoAuto", "./bimtelhadoauto.js"); return fb && fb.limitesSerrada ? fb.limitesSerrada() : { hMax: 0.25, Lmax: 5, mlc: false }; }
function Va(fb, gb, hb) {
var ib = n(), jb = fa(fb.ctx.obra), kb = gb.classe || s, lb = (gb.Rcomp || 0) / 1.4, mb = null, nb, ob = Ua();
var pb = ib.perfilEResist(kb, jb), qb = 0.25 * pb.f.fc0d * Ta, rb = gb.pontalete && gb.pontalete.b ? gb.pontalete.b : 0.08, sb = jb.limVao || 300;
var tb = y.filter(function (Ib) { return Ib.h <= ob.hMax + 1e-9; });
var ub = Math.max.apply(null, hb.map(function (Ib) { return Ib.Lfis || Ib.L; })), vb = 1.4 * lb;
function wb(Ib) {
var Jb = [], Kb = true;
hb.forEach(function (Lb) {
var Mb = Lb.L, Nb = ib.vigaFletida({ L: Mb, apoios: [0, Mb], G: { d: [[0, Mb, r * Ib.b * Ib.h]], p: Lb.cargas.map(function (_b) { return [Math.max(0.05, Math.min(Mb - 0.05, _b.s)), lb]; }) }, Q: { d: [], p: [] }, b: Ib.b, h: Ib.h, classe: kb, perfil: jb });
var Ob = Object.keys(Nb.reacoes).sort(function (_b, $b) { return Number(_b) - Number($b); }), Pb = 1.4 * (Nb.reacoes[Ob[0]][0] + Nb.reacoes[Ob[0]][1]), Qb = 1.4 * (Nb.reacoes[Ob[Ob.length - 1]][0] + Nb.reacoes[Ob[Ob.length - 1]][1]);
var Rb = Nb.Md / (Ib.b * Ib.h * Ib.h / 6) / 1e3, Sb = ib.estabilidadeLateral2022({ b: Ib.b, h: Ib.h, L1: Mb, sigmaMd: Rb, classe: kb, perfil: jb });
var Tb = Lb.espApoio ? Lb.espApoio[0] : 0.15, Ub = Lb.espApoio ? Lb.espApoio[1] : 0.15, Vb = Pb / (Ib.b * Tb) / 1e3, Wb = Qb / (Ib.b * Ub) / 1e3, Xb = Math.max(Vb, Wb);
var Yb = Nb.eta_flecha * Mb / sb;
var Zb = Nb.ok && Sb.ok && Xb <= qb + 1e-9;
Jb.push({ id: Lb.id, L: f(Mb), Lfisico: f(Lb.Lfis || Mb), apoios: Lb.apoios, nPontaletes: Lb.cargas.length, eta: f(Nb.eta), etaFlexao: f(Nb.eta_flexao), etaCisalh: f(Nb.eta_cisalh), etaFlecha: f(Nb.eta_flecha), flecha_mm: f(Yb * 1000),
etaLateral: f(Sb.eta), lateralDispensada: !!Sb.dispensa, L1: f(Mb), sigmaC90_MPa: f(Xb), etaC90Apoio: f(Xb / qb), reacaoApoio_kN: f(Math.max(Pb, Qb)), reacoes: [f(Pb), f(Qb)], ok: Zb });
if (!Zb) Kb = false;
});
return { ok: Kb, lista: Jb };
}
var xb = vb / (rb * rb) / 1e3 / qb, yb = xb <= 1 + 1e-9;
if (ub <= ob.Lmax + 1e-9) for (nb = 0; nb < tb.length; nb++) { var zb = wb(tb[nb]); if (zb.ok) { mb = { ok: true, secao: { b: tb[nb].b, h: tb[nb].h }, vigas: zb.lista }; break; } }
if (!mb) {
var Ab = tb[tb.length - 1], Bb = wb(Ab);
mb = { ok: false, secao: null, vigas: Bb.lista, motivo: (ub > ob.Lmax + 1e-9 ? "A viga de distribuição teria " + h(ub) + " m (o catálogo de madeira serrada vai até " + h(ob.Lmax, 0) + " m). " : "Nenhuma viga serrada até " + h(Ab.b * 100, 0) + "×" + h(Ab.h * 100, 0) + " cm (limite do catálogo: h ≤ " + h(ob.hMax * 100, 0) + " cm) fecha com " + h(lb, 1) + " kN por pontalete (flexão, flecha, estabilidade lateral e σc90). ") +
(ob.mlc ? "Use MLC do catálogo." : "O catálogo NÃO tem MLC: resultado PRELIMINAR — ponha apoio intermediário de CONCRETO (parede ou viga de concreto) perto dos pontaletes ou aumente o espaçamento das terças.") };
}
var Cb = Math.max.apply(null, mb.vigas.map(function (Ib) { return Ib.flecha_mm; })) / 1000, Db = Math.max(0.05, Math.ceil((Cb + 0.01) * 100 - 1e-9) / 100), Eb = mb.secao ? mb.secao.b : 0.08;
var Fb = Math.max.apply(null, mb.vigas.map(function (Ib) { return Ib.sigmaC90_MPa; })), Gb = Fb <= qb + 1e-9;
mb.calco = { b: Eb, h: Db, lb: "= espessura da parede (a viga vai até a face oposta)", folga_mm: f(Db * 1000 - Cb * 1000), flecha_mm: f(Cb * 1000), sigmaC90_MPa: f(Fb), fc90d_MPa: f(qb), eta: f(Fb / qb), ok: Gb && mb.ok };
mb.pontalete = { sigmaC90_MPa: f(vb / (rb * rb) / 1e3), fc90d_MPa: f(qb), eta: f(xb), ok: yb, bPontalete: rb };
if (!yb) { mb.ok = false; mb.motivo = (mb.motivo ? mb.motivo + " " : "") + "σc90 sob o pontalete (" + h(mb.pontalete.sigmaC90_MPa, 2) + " MPa) passa de fc90,d = " + h(qb, 2) + " MPa: aumente a seção do pontalete (a viga não resolve)."; }
var Hb = {}; mb.vigas.forEach(function (Ib, Jb) { [0, 1].forEach(function (Kb) { var Lb = hb[Jb].apoios[Kb]; Hb[Lb] = Hb[Lb] || { apoio: Lb, kN: 0, vigas: 0 }; Hb[Lb].kN += Ib.reacoes[Kb]; Hb[Lb].vigas++; }); });
mb.cargasNasParedes = Object.keys(Hb).map(function (Ib) { return { apoio: Hb[Ib].apoio, kN: f(Hb[Ib].kN), vigas: Hb[Ib].vigas }; });
mb.limites = { hMax_m: ob.hMax, Lmax_m: ob.Lmax, mlcNoCatalogo: ob.mlc, fonte: "catálogo de madeira serrada (js/madcatalogo.js); h ≤ 25 cm e L ≤ 5 m salvo se o catálogo tiver mais" };
mb.cargaPontalete_kN = f(lb); mb.alfaN = Ta;
mb.premissa = "viga biapoiada nas paredes, sem a ajuda da laje, sobre COXINS de madeira com folga acima da flecha; estabilidade lateral com L1 = o vão (sem travamento); σc90 no apoio com lb = espessura da parede e sob o pontalete, fc90,d = 0,25·fc0,d·αn com αn = " + h(Ta, 1) + " (adotado, conservador); carga = reação de cálculo do pontalete; seção única (a pior). Resistência da alvenaria/concreto sob o coxim e a laje sob as cargas diretas: RT";
return mb;
}
function Wa(fb, gb) {
var hb = fb.lido, ib = fb.apoio, jb = {
versao: q, tipo: hb.tipo, sistema: gb.sistema, apoio: ib.tipo, apoioAuto: !!ib.automatico, aparente: !!fb.cfg.aparente, ligacaoOculta: !!fb.cfg.ligacaoOculta,
preliminar: !!gb.preliminar, motivos: e(gb.motivos).slice(0, 8), secoes: gb.secoes, chave: fb.chave, classe: fb.classe,
pesoTelha: fb.pesos.telha, pesoTrama: fb.pesos.total - fb.pesos.telha, pesoTotal: fb.pesos.total, modelo: fb.modelo,
cfg: { apoio: fb.cfg.apoio || null, tesoura: fb.cfg.tesoura || null, fechamento: fb.cfg.fechamento || null, aparente: !!fb.cfg.aparente, ligacaoOculta: !!fb.cfg.ligacaoOculta, forro: !!fb.cfg.forro }
};
if (fb.cfg.sistema === "laco") jb.cfg.sistema = "laco";
if (gb.espApoio != null) jb.espApoio = f(gb.espApoio);
if (gb.espTerca != null) jb.espTerca = f(gb.espTerca);
if (ib.tipo === "pilares" && ib.pontos.length) jb.pontosApoio = ib.pontos.slice(0, 48);
if (gb.eta) jb.eta = gb.eta;
if (gb.semPeca && gb.semPeca.length) jb.semPeca = gb.semPeca.slice(0, 12);
if (gb.pecasMotor && gb.pecasMotor.length) jb.pecasMotor = gb.pecasMotor;
if (gb.v0 != null) jb.v0 = gb.v0;
jb.avisos = e(gb.avisos).concat(fb.avisos).slice(0, 12);
jb.naoVerificado = e(gb.naoVerificado).slice(0, 8);
if (gb.tentativas) jb.tentativas = gb.tentativas;
return jb;
}
function Xa(fb) { return Ra(fb, qa(fb.ctx)); }
function Ya(fb, gb, hb, ib) {
ib = ib || {};
var jb = Ca(fb, gb, hb, ib); if (!jb.ok) return jb;
if (jb.via === "laco") return j({ prep: jb }, Xa(jb));
var kb = b("MadEngWorker", "./madengworker.js"), lb, mb = [];
for (;;) {
var nb = kb.rodar(jb.sol, ib.progresso || null);
lb = Na(jb, nb);
if (!lb.repetir) break;
mb.push(lb.tentativa);
jb = Za(jb);
}
if (lb.calc && mb.length) lb.calc.tentativas = { anteriores: mb, final: lb.calc.tentativas };
lb.prep = jb; return lb;
}
function Za(fb) {
var gb = j({}, fb); gb.tentativa = fb.tentativa + 1; gb.sTes = fb.tentativas[gb.tentativa];
gb.estadoMad = Da(i(fb.estadoMad), gb);
var hb = b("MadEngWorker", "./madengworker.js"); gb.sol = hb.solicitacao(gb.estadoMad, "A"); gb.avisos = fb.avisos.concat(["Espaçamento das tesouras reduzido para " + h(gb.sTes) + " m (a tentativa anterior não fechou)."]);
return gb;
}
function _a(fb, gb) {
var hb = { op: "telhado", id: String(fb), calcMadeira: gb };
if (gb && gb.modelo) hb.modelo = gb.modelo;
return hb;
}
function $a(fb) { return { op: "telhado", id: String(fb), calcMadeira: null }; }
function ab(fb, gb) {
var hb = U(fb, gb); if (!hb) return { calculado: false, motivo: "telhado inexistente" };
var ib = hb.calcMadeira; if (!ib) return { calculado: false };
var jb = V(fb, gb);
if (!jb.ok) return { calculado: true, desatualizado: true, preliminar: !!ib.preliminar, motivo: jb.motivo, calc: ib };
var kb = Ba(ib), lb = ba(fb, jb, kb), mb, nb = null;
if ((ib.versao || 1) === 1 && !ib.motor) mb = va(jb, ib.cfg || {}, lb, 1);
else mb = va(jb, Aa(kb, za(jb, lb, kb), lb), lb);
if (kb !== (ib.cfg || {}) && jb.tipo === "T2" && lb.tipo === "pilares") {
var ob = ya(jb, lb, j({}, ib.cfg || {}));
if (ob && ob.ok) nb = { tesoura: true, texto: "Este telhado de 2 águas sobre pilares foi calculado pelo laço de vigas + terças. Os pilares do modelo encaixam na TESOURA T2 apoiada no frechal (PRELIMINAR): o cálculo atual foi mantido; use \"Trocar para tesoura\" para recalcular." };
}
return { calculado: true, desatualizado: mb !== ib.chave, preliminar: !!ib.preliminar, calc: ib, chaveNova: mb, sugestaoTesoura: nb };
}
function bb(fb) {
var gb = {}; e(fb && fb.pacote && fb.pacote.pecas).forEach(function (hb) { if (!hb.calc) return; var ib = hb.p; gb[ib] = gb[ib] || { n: 0, b: hb.w, h: hb.h, m: 0 }; gb[ib].n++; gb[ib].m += hb.L || 0; });
return gb;
}
function cb(fb, gb) {
var hb = a.MadEncaixe || (typeof require === "function" ? (function () { try { return require("./madencaixe.js"); } catch (ib) { return null; } })() : null);
if (hb && hb.aplicarCobertura) { try { return { ok: true, usado: true, r: hb.aplicarCobertura(fb, gb) }; } catch (ib) { return { ok: false, usado: true, motivo: String(ib && ib.message || ib) }; } }
return { ok: true, usado: false, motivo: "js/madencaixe.js ainda não está no sistema: as peças saem retas, sem corte de encaixe." };
}
function db(fb) {
if (!fb) return "";
var gb = fb.secoes || {}, hb = Object.keys(gb).map(function (ib) { return ib + " " + h(gb[ib].b * 100, 0) + "×" + h(gb[ib].h * 100, 0) + " cm"; });
return (fb.preliminar ? "PRELIMINAR — " : "") + fb.sistema + (fb.aparente ? ", aparente" : "") + ": " + (hb.length ? hb.join("; ") : "sem seções") + (fb.espApoio ? "; apoios a ≤ " + h(fb.espApoio) + " m" : "") + ".";
}
var eb = {
VERSAO: q, GRADE_TERCA: w, GRADE_CAIBRO: x, MAPA_GRUPOS: Ea, CLASSE_PADRAO: s,
lerTelhado: V, lerTelhadoObj: W, axisLido: T, normalizarContorno: G, normalizarArestas: I, descreverForma: H, tipologiaDe: za, detectarApoio: ba, modeloMadeira: ca, trama: da, pesos: ea, lacoVigas: qa,
preparar: Ca, concluirMotor: Na, concluirLaco: Ra, rodarLaco: Xa, proximaTentativa: Za, calcularSync: Ya,
secoesDoMotor: Ha, pecasDoMotor: Ja, opAplicar: _a, opLimpar: $a, situacao: ab, pecasCalculadas: bb, encaixe: cb, resumo: db, chaveDe: va,
cfgEfetiva: Ba, montarEstadoMadeira: Da, vaosDosPontos: ua, pilaresTesoura: ya, pilaresDoModelo: Ka
};
a.MadCobertura = eb;
if (typeof module !== "undefined" && module.exports) module.exports = eb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
