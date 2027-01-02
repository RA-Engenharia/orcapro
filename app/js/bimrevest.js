/*RA:84af9d14f670b21b0784a9e148a3be4e:c67fa4da75f6ce3fdb1f964b956cc140*/
(function (a) {
"use strict";
var b = Math.PI, c = 90000, d = c;
function e(ab, bb) { if (ab == null || ab === "") return bb; var cb = Number(ab); return isFinite(cb) ? cb : bb; }
function f(ab, bb, cb) { return ab < bb ? bb : (ab > cb ? cb : ab); }
function g(ab, bb, cb) { return ab + (bb - ab) * cb; }
function h(ab, bb, cb) { var db = f((cb - ab) / ((bb - ab) || 1e-9), 0, 1); return db * db * (3 - 2 * db); }
function i(ab) { return ab == null ? "" : String(ab); }
function j(ab, bb) {
if (a[ab]) return a[ab];
if (typeof require === "function") { try { return require(bb); } catch (cb) { } }
return null;
}
function k(ab, bb) { var cb = (ab >>> 16) & 0xffff, db = ab & 0xffff, eb = (bb >>> 16) & 0xffff, fb = bb & 0xffff; return ((db * fb) + (((cb * fb + db * eb) << 16) >>> 0)) | 0; }
function l(ab, bb, cb, db) {
var eb = k(ab | 0, 0x9E3779B1) ^ k((bb + 32749) | 0, 0x85EBCA6B) ^ k((cb + 65521) | 0, 0xC2B2AE35) ^ k(((db || 0) + 911) | 0, 0x27D4EB2F);
eb ^= eb >>> 15; eb = k(eb, 0x2C1B3C6D); eb ^= eb >>> 12; eb = k(eb, 0x297A2D39); eb ^= eb >>> 15;
return (eb >>> 0) / 4294967296;
}
function m(ab) { ab = i(ab); var bb = 2166136261, cb; for (cb = 0; cb < ab.length; cb++) bb = k(bb ^ ab.charCodeAt(cb), 16777619); return (bb >>> 0) % 2147483647; }
function n(ab, bb, cb) {
var db = Math.floor(bb), eb = Math.floor(cb), fb = bb - db, gb = cb - eb;
fb = fb * fb * (3 - 2 * fb); gb = gb * gb * (3 - 2 * gb);
return g(g(l(ab, db, eb, 1), l(ab, db + 1, eb, 1), fb), g(l(ab, db, eb + 1, 1), l(ab, db + 1, eb + 1, 1), fb), gb) * 2 - 1;
}
function o(ab) { return ab <= 0.04045 ? ab / 12.92 : Math.pow((ab + 0.055) / 1.055, 2.4); }
function p(ab) { var bb = /^#?([0-9a-f]{6})$/i.exec(i(ab)); var cb = bb ? parseInt(bb[1], 16) : 0x999999; return [o(((cb >> 16) & 255) / 255), o(((cb >> 8) & 255) / 255), o((cb & 255) / 255)]; }
function q(ab, bb) { return [ab[0] * bb, ab[1] * bb, ab[2] * bb]; }
function r(ab) { var bb = 0, cb = ab.length, db, eb, fb; for (db = 0; db < cb; db++) { eb = ab[db]; fb = ab[(db + 1) % cb]; bb += eb[0] * fb[1] - fb[0] * eb[1]; } return bb / 2; }
function s(ab) {
var bb = 0, cb = 0, db = 0, eb = ab.length, fb, gb, hb, ib;
for (fb = 0; fb < eb; fb++) { gb = ab[fb]; hb = ab[(fb + 1) % eb]; ib = gb[0] * hb[1] - hb[0] * gb[1]; bb += ib; cb += (gb[0] + hb[0]) * ib; db += (gb[1] + hb[1]) * ib; }
if (Math.abs(bb) < 1e-14) return [ab[0][0], ab[0][1]];
return [cb / (3 * bb), db / (3 * bb)];
}
function t(ab) { var bb = [Infinity, Infinity, -Infinity, -Infinity], cb; for (cb = 0; cb < ab.length; cb++) { if (ab[cb][0] < bb[0]) bb[0] = ab[cb][0]; if (ab[cb][1] < bb[1]) bb[1] = ab[cb][1]; if (ab[cb][0] > bb[2]) bb[2] = ab[cb][0]; if (ab[cb][1] > bb[3]) bb[3] = ab[cb][1]; } return bb; }
function u(ab, bb) { return ab[0] < bb[2] - 1e-9 && bb[0] < ab[2] - 1e-9 && ab[1] < bb[3] - 1e-9 && bb[1] < ab[3] - 1e-9; }
function v(ab, bb, cb) {
var db = false, eb, fb, gb = ab.length;
for (eb = 0, fb = gb - 1; eb < gb; fb = eb++) if ((ab[eb][1] > cb) !== (ab[fb][1] > cb) && bb < (ab[fb][0] - ab[eb][0]) * (cb - ab[eb][1]) / (ab[fb][1] - ab[eb][1]) + ab[eb][0]) db = !db;
return db;
}
function w(ab, bb, cb) {
var db = Infinity, eb, fb = ab.length, gb, hb, ib, jb, kb, lb, mb, nb;
for (eb = 0; eb < fb; eb++) { gb = ab[eb]; hb = ab[(eb + 1) % fb]; ib = hb[0] - gb[0]; jb = hb[1] - gb[1]; kb = f(((bb - gb[0]) * ib + (cb - gb[1]) * jb) / (ib * ib + jb * jb || 1e-12), 0, 1); lb = gb[0] + kb * ib - bb; mb = gb[1] + kb * jb - cb; nb = lb * lb + mb * mb; if (nb < db) db = nb; }
return Math.sqrt(db);
}
function x(ab, bb, cb, db) {
var eb = [], fb = ab.length, gb, hb, ib, jb, kb, lb;
if (!fb) return eb;
hb = ab[fb - 1]; jb = bb * hb[0] + cb * hb[1] - db;
for (gb = 0; gb < fb; gb++) {
ib = ab[gb]; kb = bb * ib[0] + cb * ib[1] - db;
if (kb <= 1e-9) {
if (jb > 1e-9) { lb = jb / (jb - kb); eb.push([hb[0] + (ib[0] - hb[0]) * lb, hb[1] + (ib[1] - hb[1]) * lb]); }
eb.push(ib);
} else if (jb <= 1e-9) { lb = jb / (jb - kb); eb.push([hb[0] + (ib[0] - hb[0]) * lb, hb[1] + (ib[1] - hb[1]) * lb]); }
hb = ib; jb = kb;
}
return eb;
}
function y(ab, bb) {
var cb = [], db, eb, fb, gb, hb, ib; bb = bb || 1e-6;
for (db = 0; db < ab.length; db++) { fb = cb.length ? cb[cb.length - 1] : null; if (!fb || Math.abs(fb[0] - ab[db][0]) > bb || Math.abs(fb[1] - ab[db][1]) > bb) cb.push(ab[db]); }
while (cb.length > 2 && Math.abs(cb[0][0] - cb[cb.length - 1][0]) <= bb && Math.abs(cb[0][1] - cb[cb.length - 1][1]) <= bb) cb.pop();
var jb = []; eb = cb.length;
for (db = 0; db < eb; db++) {
fb = jb.length ? jb[jb.length - 1] : cb[eb - 1]; gb = cb[db]; hb = db + 1 < eb ? cb[db + 1] : (jb[0] || cb[0]); ib = Math.sqrt((hb[0] - fb[0]) * (hb[0] - fb[0]) + (hb[1] - fb[1]) * (hb[1] - fb[1])) || 1e-9;
if (Math.abs((gb[0] - fb[0]) * (hb[1] - fb[1]) - (gb[1] - fb[1]) * (hb[0] - fb[0])) / ib > bb) jb.push(gb);
}
return jb.length > 2 ? jb : cb;
}
function z(ab, bb, cb, db) { var eb = bb[0] * db[1] - bb[1] * db[0]; if (Math.abs(eb) < 1e-9) return null; var fb = ((cb[0] - ab[0]) * db[1] - (cb[1] - ab[1]) * db[0]) / eb; return [ab[0] + fb * bb[0], ab[1] + fb * bb[1]]; }
function A(ab, bb) {
var cb = y(ab, 1e-5), db, eb, fb, gb, hb, ib, jb, kb, lb, mb, nb, ob;
for (db = 0; db < 12; db++) {
eb = cb.length; if (eb < 3) return null;
gb = [];
for (fb = 0; fb < eb; fb++) { jb = cb[fb]; kb = cb[(fb + 1) % eb]; lb = kb[0] - jb[0]; mb = kb[1] - jb[1]; nb = Math.sqrt(lb * lb + mb * mb) || 1e-9; gb.push({ p: [jb[0] - mb / nb * bb, jb[1] + lb / nb * bb], d: [lb / nb, mb / nb] }); }
hb = [];
for (fb = 0; fb < eb; fb++) { ob = z(gb[(fb + eb - 1) % eb].p, gb[(fb + eb - 1) % eb].d, gb[fb].p, gb[fb].d); hb.push(ob || gb[fb].p); }
ib = -1;
for (fb = 0; fb < eb; fb++) { jb = hb[fb]; kb = hb[(fb + 1) % eb]; if ((kb[0] - jb[0]) * gb[fb].d[0] + (kb[1] - jb[1]) * gb[fb].d[1] <= 1e-7) { ib = fb; break; } }
if (ib < 0) return r(hb) > 1e-7 ? hb : null;
if (eb === 3) return null;
ob = z(cb[(ib + eb - 1) % eb], gb[(ib + eb - 1) % eb].d, cb[(ib + 1) % eb], gb[(ib + 1) % eb].d);
if (!ob) return null;
var pb = []; for (fb = 0; fb < eb; fb++) { if (fb === ib) pb.push(ob); else if (fb !== (ib + 1) % eb) pb.push(cb[fb]); }
cb = pb;
}
return null;
}
function B(ab, bb) {
var cb = ab.length, db = [], eb = [], fb, gb, hb, ib, jb, kb, lb;
for (fb = 0; fb < cb; fb++) { gb = ab[fb]; hb = ab[(fb + 1) % cb]; ib = hb[0] - gb[0]; jb = hb[1] - gb[1]; kb = Math.sqrt(ib * ib + jb * jb); if (kb < 1e-7) return null; db.push({ p: [gb[0] - jb / kb * bb[fb], gb[1] + ib / kb * bb[fb]], d: [ib / kb, jb / kb] }); }
for (fb = 0; fb < cb; fb++) { lb = z(db[(fb + cb - 1) % cb].p, db[(fb + cb - 1) % cb].d, db[fb].p, db[fb].d); if (!lb) lb = db[fb].p; eb.push(lb); }
for (fb = 0; fb < cb; fb++) { gb = eb[fb]; hb = eb[(fb + 1) % cb]; if ((hb[0] - gb[0]) * db[fb].d[0] + (hb[1] - gb[1]) * db[fb].d[1] <= 1e-6) return null; }
return eb;
}
function C(ab, bb, cb) {
var db = ab, eb, fb, gb, hb, ib, jb;
for (eb = 0; eb < (cb || 1); eb++) { jb = []; gb = db.length; for (fb = 0; fb < gb; fb++) { hb = db[fb]; ib = db[(fb + 1) % gb]; jb.push([g(hb[0], ib[0], bb), g(hb[1], ib[1], bb)]); jb.push([g(hb[0], ib[0], 1 - bb), g(hb[1], ib[1], 1 - bb)]); } db = jb; }
return db;
}
function D(ab, bb) {
var cb = [], db = ab.length, eb, fb, gb, hb, ib, jb;
for (eb = 0; eb < db; eb++) { hb = ab[eb]; ib = ab[(eb + 1) % db]; cb.push(hb); jb = Math.sqrt((ib[0] - hb[0]) * (ib[0] - hb[0]) + (ib[1] - hb[1]) * (ib[1] - hb[1])); gb = Math.round(jb / bb); for (fb = 1; fb < gb; fb++) cb.push([g(hb[0], ib[0], fb / gb), g(hb[1], ib[1], fb / gb)]); }
return cb;
}
function E(ab) {
var bb = [], cb = [], db, eb, fb = 0; for (db = 0; db < ab.length; db++) bb.push(db);
function gb(sb, tb, ub) { return (tb[0] - sb[0]) * (ub[1] - sb[1]) - (tb[1] - sb[1]) * (ub[0] - sb[0]); }
while (bb.length > 3 && fb++ < 4000) {
eb = bb.length; var hb = false;
for (db = 0; db < eb; db++) {
var ib = bb[(db + eb - 1) % eb], jb = bb[db], kb = bb[(db + 1) % eb], lb = ab[ib], mb = ab[jb], nb = ab[kb], ob, pb = true;
if (gb(lb, mb, nb) <= 1e-12) { if (Math.abs(gb(lb, mb, nb)) <= 1e-12) { bb.splice(db, 1); hb = true; break; } continue; }
for (ob = 0; ob < eb && pb; ob++) { var qb = bb[ob]; if (qb === ib || qb === jb || qb === kb) continue; var rb = ab[qb]; if (gb(lb, mb, rb) >= -1e-12 && gb(mb, nb, rb) >= -1e-12 && gb(nb, lb, rb) >= -1e-12) pb = false; }
if (pb) { cb.push([ib, jb, kb]); bb.splice(db, 1); hb = true; break; }
}
if (!hb) break;
}
if (bb.length === 3) cb.push([bb[0], bb[1], bb[2]]);
return cb;
}
function F(ab) {
ab = y(ab, 1e-6); if (r(ab) < 0) ab = ab.slice().reverse();
function bb(ob) { var pb = ob.length, qb; for (qb = 0; qb < pb; qb++) { var rb = ab[ob[qb]], sb = ab[ob[(qb + 1) % pb]], tb = ab[ob[(qb + 2) % pb]]; if ((sb[0] - rb[0]) * (tb[1] - sb[1]) - (sb[1] - rb[1]) * (tb[0] - sb[0]) < -1e-10) return false; } return true; }
var cb = []; ab.forEach(function (ob, pb) { cb.push(pb); });
if (bb(cb)) return [ab];
var db = E(ab), eb = true, fb, gb, hb, ib, jb, kb, lb;
while (eb) {
eb = false;
for (fb = 0; fb < db.length && !eb; fb++) for (gb = fb + 1; gb < db.length && !eb; gb++) for (jb = 0; jb < db[fb].length && !eb; jb++) {
hb = db[fb][jb]; ib = db[fb][(jb + 1) % db[fb].length]; kb = -1;
for (lb = 0; lb < db[gb].length; lb++) if (db[gb][lb] === ib && db[gb][(lb + 1) % db[gb].length] === hb) kb = lb;
if (kb < 0) continue;
var mb = [], nb; for (nb = 1; nb <= db[fb].length; nb++) mb.push(db[fb][(jb + nb) % db[fb].length]); for (nb = 2; nb < db[gb].length; nb++) mb.push(db[gb][(kb + nb) % db[gb].length]);
if (bb(mb)) { db[fb] = mb; db.splice(gb, 1); eb = true; }
}
}
return db.map(function (ob) { return ob.map(function (pb) { return ab[pb]; }); });
}
function G(ab) { return ab.map(function (bb, cb) { var db = ab[(cb + 1) % ab.length], eb = db[0] - bb[0], fb = db[1] - bb[1], gb = Math.sqrt(eb * eb + fb * fb) || 1e-9, hb = fb / gb, ib = -eb / gb; return [hb, ib, hb * bb[0] + ib * bb[1]]; }); }
function H(ab) { return { p: ab, bb: t(ab), h: G(ab) }; }
function I(ab, bb) { var cb; for (cb = 0; cb < bb.length; cb++) { ab = x(ab, bb[cb][0], bb[cb][1], bb[cb][2]); if (ab.length < 3) return null; } return Math.abs(r(ab)) > 1e-7 ? ab : null; }
function J(ab, bb) {
if (!u(t(ab), bb.bb) || !I(ab, bb.h)) return [ab];
var cb = [], db = ab, eb, fb;
for (eb = 0; eb < bb.h.length; eb++) {
fb = x(db, -bb.h[eb][0], -bb.h[eb][1], -bb.h[eb][2]);
if (fb.length > 2 && Math.abs(r(fb)) > 1e-6) cb.push(fb);
db = x(db, bb.h[eb][0], bb.h[eb][1], bb.h[eb][2]); if (db.length < 3) break;
}
return cb;
}
function K(ab, bb) {
var cb = bb[0].s > 0 ? [] : ab.slice();
bb.forEach(function (db) {
if (!db.p || db.p.length < 3) return;
var eb = F(db.p).filter(function (gb) { return Math.abs(r(gb)) > 1e-7; }).map(H);
if (db.s > 0) {
var fb = [];
ab.forEach(function (gb) { eb.forEach(function (hb) { var ib = u(gb.bb, hb.bb) ? I(gb.p, hb.h) : null; if (ib) fb.push(ib); }); });
cb.forEach(function (gb) { var hb = []; fb.forEach(function (ib) { hb = hb.concat(J(ib, gb)); }); fb = hb; });
fb.forEach(function (gb) { gb = y(gb, 1e-7); if (gb.length > 2 && Math.abs(r(gb)) > 1e-7) cb.push(H(gb)); });
} else eb.forEach(function (gb) { var hb = []; cb.forEach(function (ib) { J(ib.p, gb).forEach(function (jb) { hb.push(jb === ib.p ? ib : H(y(jb, 1e-7))); }); }); cb = hb.filter(function (ib) { return ib.p.length > 2; }); });
});
return cb;
}
function L(ab) {
var bb = []; ab.partes.forEach(function (cb) { var db = [cb.p]; ab.furos.forEach(function (eb) { var fb = []; db.forEach(function (gb) { fb = fb.concat(J(gb, eb)); }); db = fb; }); bb = bb.concat(db); });
return bb.filter(function (cb) { return Math.abs(r(cb)) > 1e-6; }).map(function (cb) { return r(cb) < 0 ? cb.slice().reverse() : cb; });
}
function M(ab, bb) {
var cb = [], db = 2e-4;
bb.forEach(function (fb, gb) {
var hb = fb[2] - fb[0], ib = fb[3] - fb[1], jb = Math.sqrt(hb * hb + ib * ib); if (jb < 1e-6) return;
var kb = [0, 1], lb = -ib / jb, mb = hb / jb, nb = Math.min(fb[0], fb[2]) - 1e-6, ob = Math.max(fb[0], fb[2]) + 1e-6, pb = Math.min(fb[1], fb[3]) - 1e-6, qb = Math.max(fb[1], fb[3]) + 1e-6;
bb.forEach(function (xb, yb) {
if (gb === yb || Math.max(xb[0], xb[2]) < nb || Math.min(xb[0], xb[2]) > ob || Math.max(xb[1], xb[3]) < pb || Math.min(xb[1], xb[3]) > qb) return;
var zb = xb[2] - xb[0], Ab = xb[3] - xb[1], Bb = hb * Ab - ib * zb;
if (Math.abs(Bb) > 1e-12) { var Cb = ((xb[0] - fb[0]) * Ab - (xb[1] - fb[1]) * zb) / Bb, Db = ((xb[0] - fb[0]) * ib - (xb[1] - fb[1]) * hb) / Bb; if (Cb > 1e-9 && Cb < 1 - 1e-9 && Db > -1e-9 && Db < 1 + 1e-9) kb.push(Cb); }
else if (Math.abs((xb[0] - fb[0]) * ib - (xb[1] - fb[1]) * hb) / jb < 1e-6) [[xb[0], xb[1]], [xb[2], xb[3]]].forEach(function (Eb) { var Fb = ((Eb[0] - fb[0]) * hb + (Eb[1] - fb[1]) * ib) / (jb * jb); if (Fb > 1e-9 && Fb < 1 - 1e-9) kb.push(Fb); });
});
kb.sort(function (xb, yb) { return xb - yb; });
var rb = null, sb;
function tb(xb) { if (rb == null || (xb - rb) * jb < 1e-5) { rb = null; return; } cb.push([fb[0] + hb * rb, fb[1] + ib * rb, fb[0] + hb * xb, fb[1] + ib * xb]); rb = null; }
for (sb = 0; sb + 1 < kb.length; sb++) {
if ((kb[sb + 1] - kb[sb]) * jb < 1e-6) continue;
var ub = (kb[sb] + kb[sb + 1]) / 2, vb = fb[0] + hb * ub, wb = fb[1] + ib * ub;
if (S(ab, vb + lb * db, wb + mb * db) !== S(ab, vb - lb * db, wb - mb * db)) { if (rb == null) rb = kb[sb]; } else tb(kb[sb]);
}
tb(1);
});
var eb = {}; return cb.filter(function (fb) { var gb = Math.round(fb[0] * 1e4) + "," + Math.round(fb[1] * 1e4), hb = Math.round(fb[2] * 1e4) + "," + Math.round(fb[3] * 1e4), ib = gb < hb ? gb + "|" + hb : hb + "|" + gb; if (eb[ib]) return false; eb[ib] = 1; return true; });
}
var N = 0.25;
function O(ab) {
var bb = {};
ab.forEach(function (cb, db) {
var eb = Math.sqrt((cb[2] - cb[0]) * (cb[2] - cb[0]) + (cb[3] - cb[1]) * (cb[3] - cb[1])), fb = Math.max(1, Math.ceil(eb / (N * 0.5))), gb, hb, ib;
for (gb = 0; gb <= fb; gb++) { var jb = cb[0] + (cb[2] - cb[0]) * gb / fb, kb = cb[1] + (cb[3] - cb[1]) * gb / fb; for (hb = -1; hb <= 1; hb++) for (ib = -1; ib <= 1; ib++) { var lb = Math.floor(jb / N + hb * 0.5) + "_" + Math.floor(kb / N + ib * 0.5), mb = bb[lb] || (bb[lb] = []); if (mb[mb.length - 1] !== db && mb.indexOf(db) < 0) mb.push(db); } }
});
return bb;
}
function P(ab, bb, cb) {
var db = y(ab, 1e-6); if (r(db) < 0) db = db.slice().reverse();
var eb = [], fb = (cb || []).filter(function (mb) { return mb && mb.p && mb.p.length > 2; });
(bb || []).forEach(function (mb) { if (!mb || mb.length < 3) return; F(mb).forEach(function (nb) { if (Math.abs(r(nb)) > 1e-6) eb.push(H(nb)); }); });
var gb = F(db).map(H);
if (fb.length) gb = K(gb, fb);
var hb = [Infinity, Infinity, -Infinity, -Infinity], ib = [], jb = 0;
gb.forEach(function (mb) { hb[0] = Math.min(hb[0], mb.bb[0]); hb[1] = Math.min(hb[1], mb.bb[1]); hb[2] = Math.max(hb[2], mb.bb[2]); hb[3] = Math.max(hb[3], mb.bb[3]); });
if (!gb.length) hb = [0, 0, 0, 0];
function kb(mb) { mb.forEach(function (nb, ob) { var pb = mb[(ob + 1) % mb.length]; ib.push([nb[0], nb[1], pb[0], pb[1]]); }); }
kb(db); (bb || []).forEach(function (mb) { if (mb && mb.length > 2) kb(mb); }); fb.forEach(function (mb) { kb(mb.p); });
gb.forEach(function (mb) { var nb = [mb.p]; eb.forEach(function (ob) { var pb = []; nb.forEach(function (qb) { pb = pb.concat(J(qb, ob)); }); nb = pb; }); nb.forEach(function (ob) { jb += Math.abs(r(ob)); }); });
var lb = { poli: db, furos: eb, partes: gb, linhas: ib, u0: hb[0], y0: hb[1], u1: hb[2], y1: hb[3], area: Math.max(0, jb) };
if (eb.length || fb.length) lb.linhas = M(lb, ib);
lb.grade = O(lb.linhas);
return lb;
}
function Q(ab, bb) {
var cb = [], db = t(ab);
bb.partes.forEach(function (eb) {
if (!u(db, eb.bb)) return;
var fb = ab, gb;
for (gb = 0; gb < eb.h.length; gb++) { fb = x(fb, eb.h[gb][0], eb.h[gb][1], eb.h[gb][2]); if (fb.length < 3) return; }
if (Math.abs(r(fb)) < 1e-6) return;
var hb = [fb];
bb.furos.forEach(function (jb) {
if (!u(db, jb.bb)) return;
var kb = [];
hb.forEach(function (lb) {
var mb = lb, nb; for (nb = 0; nb < jb.h.length; nb++) { mb = x(mb, jb.h[nb][0], jb.h[nb][1], jb.h[nb][2]); if (mb.length < 3) break; }
if (mb.length < 3 || Math.abs(r(mb)) < 1e-7) { kb.push(lb); return; }
var ob = lb;
for (nb = 0; nb < jb.h.length; nb++) {
var pb = x(ob, -jb.h[nb][0], -jb.h[nb][1], -jb.h[nb][2]);
if (pb.length > 2 && Math.abs(r(pb)) > 1e-6) kb.push(pb);
ob = x(ob, jb.h[nb][0], jb.h[nb][1], jb.h[nb][2]); if (ob.length < 3) break;
}
});
hb = kb;
});
var ib = hb.length > 1 || bb.partes.length > 1;
hb.forEach(function (jb) { jb = y(jb, 1e-7); if (jb.length > 2 && r(jb) > 1e-6) { if (ib) R(jb, ab, bb); cb.push(jb); } });
});
return cb;
}
function R(ab, bb, cb) {
ab.tp = ab.map(function (db, eb) {
var fb = ab[(eb + 1) % ab.length], gb, hb = bb.length; if (T(cb, db, fb)) return 1;
for (gb = 0; gb < hb; gb++) { var ib = bb[gb], jb = bb[(gb + 1) % hb], kb = jb[0] - ib[0], lb = jb[1] - ib[1], mb = Math.sqrt(kb * kb + lb * lb) || 1e-9; if (Math.abs((db[0] - ib[0]) * lb - (db[1] - ib[1]) * kb) / mb < 2e-6 && Math.abs((fb[0] - ib[0]) * lb - (fb[1] - ib[1]) * kb) / mb < 2e-6) return 0; }
return 2;
});
return ab;
}
function S(ab, bb, cb) {
var db, eb = false; for (db = 0; db < ab.partes.length && !eb; db++) if (bb >= ab.partes[db].bb[0] && bb <= ab.partes[db].bb[2] && cb >= ab.partes[db].bb[1] && cb <= ab.partes[db].bb[3] && v(ab.partes[db].p, bb, cb)) eb = true;
if (!eb) return false;
for (db = 0; db < ab.furos.length; db++) if (bb >= ab.furos[db].bb[0] && bb <= ab.furos[db].bb[2] && cb >= ab.furos[db].bb[1] && cb <= ab.furos[db].bb[3] && v(ab.furos[db].p, bb, cb)) return false;
return true;
}
function T(ab, bb, cb) {
var db, eb, fb, gb, hb, ib = (bb[0] + cb[0]) / 2, jb = (bb[1] + cb[1]) / 2, kb = ab.grade ? ab.grade[Math.floor(ib / N) + "_" + Math.floor(jb / N)] : null, lb = ab.grade ? (kb ? kb.length : 0) : ab.linhas.length;
for (db = 0; db < lb; db++) {
eb = ab.linhas[kb ? kb[db] : db]; fb = eb[2] - eb[0]; gb = eb[3] - eb[1]; hb = Math.sqrt(fb * fb + gb * gb) || 1e-9;
if (Math.abs((bb[0] - eb[0]) * gb - (bb[1] - eb[1]) * fb) / hb < 2e-6 && Math.abs((cb[0] - eb[0]) * gb - (cb[1] - eb[1]) * fb) / hb < 2e-6) {
var mb = ((ib - eb[0]) * fb + (jb - eb[1]) * gb) / (hb * hb); if (mb > -1e-6 && mb < 1 + 1e-6) return true;
}
}
return false;
}
function U() { this.p = []; this.n = []; this.t = []; this.c = []; this.i = []; this.q = 0; }
U.prototype.v = function (ab, bb, cb, db, eb, fb, gb, hb, ib, jb) { if (jb == null) jb = 1; this.p.push(ab, bb, cb); this.n.push(db, eb, fb); this.t.push(gb, hb); this.c.push(ib[0] * jb, ib[1] * jb, ib[2] * jb); return this.q++; };
U.prototype.tri = function (ab, bb, cb) { this.i.push(ab, bb, cb); };
function V(ab, bb, cb, db, eb) { var fb = Math.cos(cb || 0) / ab, gb = Math.sin(cb || 0) / ab, hb = 1 / (bb || 1); db = db || 0; eb = eb || 0; return function (ib, jb) { return [ib * fb + jb * gb + db, (-ib * gb + jb * fb) * hb + eb]; }; }
function W(ab, bb, cb, db, eb, fb, gb, hb, ib, jb) {
var kb = cb[0] - bb[0], lb = cb[1] - bb[1], mb = Math.sqrt(kb * kb + lb * lb); if (mb < 1e-7 || (db - fb < 1e-6 && eb - fb < 1e-6)) return;
var nb = lb / mb, ob = -kb / mb, pb = hb(bb[0], bb[1]), qb = hb(cb[0], cb[1]), rb = hb(cb[0] + nb * (eb - fb), cb[1] + ob * (eb - fb)), sb = hb(bb[0] + nb * (db - fb), bb[1] + ob * (db - fb));
var tb = ab.v(bb[0], bb[1], fb, nb, ob, 0, sb[0], sb[1], gb, jb), ub = ab.v(cb[0], cb[1], fb, nb, ob, 0, rb[0], rb[1], gb, jb), vb = ab.v(cb[0], cb[1], eb, nb, ob, 0, qb[0], qb[1], gb, ib), wb = ab.v(bb[0], bb[1], db, nb, ob, 0, pb[0], pb[1], gb, ib);
ab.tri(tb, ub, vb); ab.tri(tb, vb, wb);
}
function X(ab, bb, cb, db, eb, fb, gb, hb) {
var ib = Math.sqrt(db * db + eb * eb + 1), jb = [], kb, lb;
for (kb = 0; kb < bb.length; kb++) { lb = gb(bb[kb][0], bb[kb][1]); jb.push(ab.v(bb[kb][0], bb[kb][1], cb(bb[kb][0], bb[kb][1]), -db / ib, -eb / ib, 1 / ib, lb[0], lb[1], fb, hb)); }
for (kb = 1; kb + 1 < jb.length; kb++) ab.tri(jb[0], jb[kb], jb[kb + 1]);
}
function Y(ab, bb, cb, db, eb, fb, gb, hb, ib, jb) {
jb = jb || {};
var kb = cb.length, lb, mb, nb = null, ob = [], pb = false, qb = jb.kt == null ? 0.82 : jb.kt, rb = jb.kb == null ? 0.42 : jb.kb;
if (fb > 0) { for (lb = 0; lb < kb; lb++) { var sb = cb.tp ? cb.tp[lb] > 0 : T(bb, cb[lb], cb[(lb + 1) % kb]); ob.push(sb ? 0 : fb); if (!sb) pb = true; } if (pb) nb = B(cb, ob); }
var tb = nb ? eb - gb : eb, ub = jb.gx || 0, vb = jb.gy || 0, wb = s(cb);
function xb(Wb, Xb) { return eb + ub * (Wb - wb[0]) + vb * (Xb - wb[1]); }
function yb(Wb, Xb) { return tb + ub * (Wb - wb[0]) + vb * (Xb - wb[1]); }
X(ab, nb || cb, xb, ub, vb, hb, ib, jb.k);
if (nb) for (lb = 0; lb < kb; lb++) {
mb = (lb + 1) % kb; var zb = cb[lb], Ab = cb[mb], Bb = nb[mb], Cb = nb[lb], Db = yb(zb[0], zb[1]), Eb = yb(Ab[0], Ab[1]), Fb = xb(Bb[0], Bb[1]), Gb = xb(Cb[0], Cb[1]);
var Hb = [Ab[0] - zb[0], Ab[1] - zb[1], Eb - Db], Ib = [Cb[0] - zb[0], Cb[1] - zb[1], Gb - Db], Jb = Hb[1] * Ib[2] - Hb[2] * Ib[1], Kb = Hb[2] * Ib[0] - Hb[0] * Ib[2], Lb = Hb[0] * Ib[1] - Hb[1] * Ib[0], Mb = Math.sqrt(Jb * Jb + Kb * Kb + Lb * Lb);
if (Mb < 1e-12) continue;
Jb /= Mb; Kb /= Mb; Lb /= Mb;
var Nb = ib(zb[0], zb[1]), Ob = ib(Ab[0], Ab[1]), Pb = ib(Bb[0], Bb[1]), Qb = ib(Cb[0], Cb[1]), Rb = jb.kc == null ? 0.96 : jb.kc;
var Sb = ab.v(zb[0], zb[1], Db, Jb, Kb, Lb, Nb[0], Nb[1], hb, Rb), Tb = ab.v(Ab[0], Ab[1], Eb, Jb, Kb, Lb, Ob[0], Ob[1], hb, Rb), Ub = ab.v(Bb[0], Bb[1], Fb, Jb, Kb, Lb, Pb[0], Pb[1], hb, 1), Vb = ab.v(Cb[0], Cb[1], Gb, Jb, Kb, Lb, Qb[0], Qb[1], hb, 1);
ab.tri(Sb, Tb, Ub); ab.tri(Sb, Ub, Vb);
}
for (lb = 0; lb < kb; lb++) { mb = (lb + 1) % kb; if (cb.tp && cb.tp[lb] === 2) continue; if (jb.lado && !jb.lado(cb[lb], cb[mb])) continue; W(ab, cb[lb], cb[mb], yb(cb[lb][0], cb[lb][1]), yb(cb[mb][0], cb[mb][1]), db, hb, ib, qb, rb); }
}
function Z(ab, bb, cb, db, eb, fb) {
fb = fb || {};
bb.partes.forEach(function (gb) {
Q(gb.p, bb).forEach(function (hb) {
X(ab, hb, function () { return cb; }, 0, 0, db, eb, fb.k == null ? 1 : fb.k);
hb.forEach(function (ib, jb) { var kb = hb[(jb + 1) % hb.length]; if (T(bb, ib, kb)) W(ab, ib, kb, cb, cb, 0, db, eb, fb.kt == null ? 0.9 : fb.kt, fb.kb == null ? 0.8 : fb.kb); });
});
});
}
function _(ab) {
var bb = ab.length, cb, db, eb, fb = t(ab), gb = Math.max(fb[2] - fb[0], fb[3] - fb[1]) * 20 + 1, hb = (fb[0] + fb[2]) / 2, ib = (fb[1] + fb[3]) / 2, jb = ab.concat([[hb - gb, ib - gb], [hb + gb, ib - gb], [hb, ib + gb]]);
function kb(tb, ub, vb) {
var wb = jb[tb][0], xb = jb[tb][1], yb = jb[ub][0] - wb, zb = jb[ub][1] - xb, Ab = jb[vb][0] - wb, Bb = jb[vb][1] - xb, Cb = 2 * (yb * Bb - zb * Ab); if (Math.abs(Cb) < 1e-14) Cb = 1e-14;
var Db = yb * yb + zb * zb, Eb = Ab * Ab + Bb * Bb, Fb = (Bb * Db - zb * Eb) / Cb, Gb = (yb * Eb - Ab * Db) / Cb;
return { a: tb, b: ub, c: vb, x: wb + Fb, y: xb + Gb, r: Fb * Fb + Gb * Gb };
}
eb = [kb(bb, bb + 1, bb + 2)];
for (cb = 0; cb < bb; cb++) {
var lb = ab[cb][0], mb = ab[cb][1], nb = {}, ob = [], pb, qb, rb;
for (db = 0; db < eb.length; db++) {
pb = eb[db];
if ((lb - pb.x) * (lb - pb.x) + (mb - pb.y) * (mb - pb.y) < pb.r * (1 + 1e-10)) {
var sb = [[pb.a, pb.b], [pb.b, pb.c], [pb.c, pb.a]];
for (qb = 0; qb < 3; qb++) { rb = sb[qb][0] < sb[qb][1] ? sb[qb][0] + "_" + sb[qb][1] : sb[qb][1] + "_" + sb[qb][0]; if (nb[rb]) nb[rb] = 0; else if (nb[rb] === undefined) nb[rb] = sb[qb]; }
} else ob.push(pb);
}
for (rb in nb) if (nb[rb]) ob.push(kb(nb[rb][0], nb[rb][1], cb));
eb = ob;
}
return eb.filter(function (tb) { return tb.a < bb && tb.b < bb && tb.c < bb; }).map(function (tb) {
var ub = (ab[tb.b][0] - ab[tb.a][0]) * (ab[tb.c][1] - ab[tb.a][1]) - (ab[tb.b][1] - ab[tb.a][1]) * (ab[tb.c][0] - ab[tb.a][0]);
return ub >= 0 ? [tb.a, tb.b, tb.c] : [tb.a, tb.c, tb.b];
});
}
var $ = {
bruta: { lascas: 2, ml: [0.10, 0.34], incl: 0.045, borda: [0.52, 0.74], mb: [0.7, 2.6], alt: [0.84, 1.08], ru: 0.0022, suave: 0.38, passo: 0.058, treme: 0.0045 },
poligonal: { lascas: 5, ml: [0.22, 0.62], incl: 0.10, borda: [0.42, 0.66], mb: [0.6, 2.2], alt: [0.84, 1.12], ru: 0.0024, suave: 0.14, passo: 0.054, treme: 0.0035, queda: 0.5 },
moledo: { lascas: 3, ml: [0.16, 0.46], incl: 0.08, borda: [0.30, 0.52], mb: [0.7, 1.7], alt: [0.78, 1.12], ru: 0.0034, suave: 0.5, passo: 0.056, treme: 0.004, arred: 0.2, voltas: 1 },
chata: { lascas: 1, ml: [0.02, 0.07], incl: 0.012, borda: [0.78, 0.92], mb: [1.6, 4], alt: [0.88, 1.06], ru: 0.0008, suave: 0.2, passo: 0.11, treme: 0.003 },
seixo: { domo: 1, borda: [0.25, 0.35], alt: [0.75, 1.12], ru: 0, suave: 1, passo: 0.05, treme: 0, arred: 0.27, voltas: 1 },
almofada: { lascas: 2, ml: [0.10, 0.30], incl: 0.05, borda: [0.38, 0.56], mb: [0.8, 1.7], alt: [0.86, 1.1], ru: 0.0026, suave: 0.3, passo: 0.05, treme: 0.0025 }
};
function aa(ab, bb, cb, db) {
var eb = s(ab), fb = ab.length, gb, hb = t(ab), ib = Math.min(hb[2] - hb[0], hb[3] - hb[1]) / 2, jb = db * g(cb.alt[0], cb.alt[1], l(bb, 1, 0, 2));
var kb = (l(bb, 2, 0, 3) - 0.5) * 2 * (cb.incl || 0), lb = (l(bb, 3, 0, 4) - 0.5) * 2 * (cb.incl || 0), mb = [], nb = [];
var ob = f(ib / 0.09, 0.45, 1); jb *= g(0.86, 1, ob);
if (cb.domo) return function (Ib, Jb) { var Kb = w(ab, Ib, Jb), Lb = f(Kb / Math.max(ib * 0.92, 1e-4), 0, 1), Mb = db * cb.borda[0]; return Mb + (jb - Mb) * Math.sqrt(Math.max(0, 1 - (1 - Lb) * (1 - Lb))); };
for (gb = 0; gb < fb; gb++) { var pb = ab[gb], qb = ab[(gb + 1) % fb], rb = qb[0] - pb[0], sb = qb[1] - pb[1], tb = Math.sqrt(rb * rb + sb * sb) || 1e-9; mb.push([-sb / tb, rb / tb, pb[0], pb[1], db * g(cb.borda[0], cb.borda[1], l(bb, 10 + gb, 1, 5)), g(cb.mb[0], cb.mb[1], l(bb, 30 + gb, 1, 6))]); }
for (gb = 0; gb < (cb.lascas || 0); gb++) {
var ub = 2 * b * l(bb, 50 + gb, 2, 7), vb = g(0.05, 0.55, l(bb, 60 + gb, 2, 8)), wb = ab[Math.floor(l(bb, 70 + gb, 2, 9) * fb) % fb], xb = g(eb[0], wb[0], vb), yb = g(eb[1], wb[1], vb);
var zb = xb - eb[0], Ab = yb - eb[1], Bb = Math.sqrt(zb * zb + Ab * Ab) || 1, Cb = Math.cos(ub) * 0.55 + zb / Bb, Db = Math.sin(ub) * 0.55 + Ab / Bb, Eb = Math.sqrt(Cb * Cb + Db * Db) || 1;
Cb /= Eb; Db /= Eb;
var Fb = 0.02, Gb; for (Gb = 0; Gb < fb; Gb++) Fb = Math.max(Fb, (ab[Gb][0] - xb) * Cb + (ab[Gb][1] - yb) * Db);
nb.push([xb, yb, Cb, Db, Math.min(g(cb.ml[0], cb.ml[1], l(bb, 80 + gb, 2, 1)), db * (cb.queda || 0.42) / Fb)]);
}
var Hb = db * 0.42;
return function (Ib, Jb) {
var Kb = jb + kb * (Ib - eb[0]) + lb * (Jb - eb[1]), Lb, Mb, Nb;
for (Lb = 0; Lb < nb.length; Lb++) { Mb = (Ib - nb[Lb][0]) * nb[Lb][2] + (Jb - nb[Lb][1]) * nb[Lb][3]; if (Mb > 0) { Nb = jb + kb * (nb[Lb][0] - eb[0]) + lb * (nb[Lb][1] - eb[1]) - nb[Lb][4] * Mb; if (Nb < Kb) Kb = Nb; } }
for (Lb = 0; Lb < mb.length; Lb++) { Nb = (Ib - mb[Lb][2]) * mb[Lb][0] + (Jb - mb[Lb][3]) * mb[Lb][1]; Mb = mb[Lb][4] + mb[Lb][5] * (Nb > 0 ? Nb : 0); if (Mb < Kb) Kb = Mb; }
if (cb.ru) Kb += cb.ru * (n(bb, Ib * 34, Jb * 34) + 0.6 * n(bb + 5, Ib * 71, Jb * 71));
return Kb > Hb ? Kb : Hb;
};
}
function ba(ab, bb, cb, db, eb, fb) {
var gb = A(cb, fb.junta / 2); if (!gb) return 0;
if (eb.arred) gb = C(gb, eb.arred, eb.voltas);
var hb = r(gb); if (hb < (fb.amin || 0.0007)) return 0;
var ib = aa(gb, db, eb, fb.esp), jb = fb.passo, kb, lb;
var mb = D(gb, jb), nb = eb.treme || 0;
if (nb && !eb.domo) {
var ob = mb.length, pb = [];
for (kb = 0; kb < ob; kb++) { var qb = mb[(kb + ob - 1) % ob], rb = mb[(kb + 1) % ob], sb = mb[kb], tb = rb[0] - qb[0], ub = rb[1] - qb[1], vb = Math.sqrt(tb * tb + ub * ub) || 1e-9, wb = nb * l(db, Math.round(sb[0] * 997), Math.round(sb[1] * 997), 3); pb.push([sb[0] - ub / vb * wb, sb[1] + tb / vb * wb]); }
mb = pb;
}
var xb = Q(mb, bb), yb = 0;
if (!xb.length) return 0;
var zb = V(fb.m, fb.asp, (l(db, 5, 5, 1) - 0.5) * (fb.giro == null ? 2.4 : fb.giro), l(db, 6, 5, 1), l(db, 7, 5, 1));
xb.forEach(function (Ab) {
var Bb = t(Ab); if (Math.min(Bb[2] - Bb[0], Bb[3] - Bb[1]) < 0.006) return;
var Cb = [], Db, Eb = D(Ab, jb * 1.35), Fb, Gb;
for (kb = 0; kb < Eb.length; kb++) Cb.push(Eb[kb]); Db = Cb.length;
for (Fb = Math.floor(Bb[0] / jb); Fb * jb < Bb[2]; Fb++) for (Gb = Math.floor(Bb[1] / jb); Gb * jb < Bb[3]; Gb++) {
var Hb = (Fb + 0.5 + 0.7 * (l(db, Fb, Gb, 11) - 0.5) + (Gb & 1 ? 0.25 : -0.25)) * jb, Ib = (Gb + 0.5 + 0.7 * (l(db, Fb, Gb, 12) - 0.5)) * jb;
if (v(Ab, Hb, Ib) && w(Ab, Hb, Ib) > jb * 0.42) Cb.push([Hb, Ib]);
}
if (Cb.length === Db && Db > 6) { var Jb = s(Ab); if (v(Ab, Jb[0], Jb[1])) Cb.push(Jb); }
var Kb = _(Cb).filter(function (Tb) { var Ub = (Cb[Tb[0]][0] + Cb[Tb[1]][0] + Cb[Tb[2]][0]) / 3, Vb = (Cb[Tb[0]][1] + Cb[Tb[1]][1] + Cb[Tb[2]][1]) / 3; return Math.abs((Cb[Tb[1]][0] - Cb[Tb[0]][0]) * (Cb[Tb[2]][1] - Cb[Tb[0]][1]) - (Cb[Tb[1]][1] - Cb[Tb[0]][1]) * (Cb[Tb[2]][0] - Cb[Tb[0]][0])) > 1e-8 && v(Ab, Ub, Vb); });
var Lb = 0; Kb.forEach(function (Tb) { Lb += Math.abs((Cb[Tb[1]][0] - Cb[Tb[0]][0]) * (Cb[Tb[2]][1] - Cb[Tb[0]][1]) - (Cb[Tb[1]][1] - Cb[Tb[0]][1]) * (Cb[Tb[2]][0] - Cb[Tb[0]][0])) / 2; });
if (Math.abs(Lb - r(Ab)) > r(Ab) * 0.03) { Cb = Eb.slice(); Kb = E(Eb); }
var Mb = Cb.map(function (Tb) { return ib(Tb[0], Tb[1]); }), Nb = Cb.map(function () { return [0, 0, 0]; }), Ob = [];
Kb.forEach(function (Tb) {
var Ub = Cb[Tb[0]], Vb = Cb[Tb[1]], Wb = Cb[Tb[2]], Xb = Vb[0] - Ub[0], Yb = Vb[1] - Ub[1], Zb = Mb[Tb[1]] - Mb[Tb[0]], _b = Wb[0] - Ub[0], $b = Wb[1] - Ub[1], ac = Mb[Tb[2]] - Mb[Tb[0]];
var bc = Yb * ac - Zb * $b, cc = Zb * _b - Xb * ac, dc = Xb * $b - Yb * _b, ec = Math.sqrt(bc * bc + cc * cc + dc * dc) || 1e-12;
Ob.push([bc / ec, cc / ec, dc / ec]);
for (lb = 0; lb < 3; lb++) { Nb[Tb[lb]][0] += bc; Nb[Tb[lb]][1] += cc; Nb[Tb[lb]][2] += dc; }
});
Nb.forEach(function (Tb) { var Ub = Math.sqrt(Tb[0] * Tb[0] + Tb[1] * Tb[1] + Tb[2] * Tb[2]) || 1e-12; Tb[0] /= Ub; Tb[1] /= Ub; Tb[2] /= Ub; });
var Pb = Cb.map(function (Tb) { var Ub = w(gb, Tb[0], Tb[1]), Vb = 1 + 0.07 * n(db + 9, Tb[0] * 9, Tb[1] * 9) + 0.04 * n(db + 3, Tb[0] * 31, Tb[1] * 31); return Vb * g(0.8, 1, h(0, 0.016, Ub)); });
var Qb = fb.cor, Rb = Cb.map(function (Tb) { return fb.corEm ? fb.corEm(db, Tb[0], Tb[1], Qb) : Qb; });
Kb.forEach(function (Tb, Ub) {
var Vb = [];
for (lb = 0; lb < 3; lb++) { var Wb = Tb[lb], Xb = Cb[Wb], Yb = Nb[Wb], Zb = Ob[Ub], _b = eb.suave, $b = g(Zb[0], Yb[0], _b), ac = g(Zb[1], Yb[1], _b), bc = g(Zb[2], Yb[2], _b), cc = Math.sqrt($b * $b + ac * ac + bc * bc) || 1, dc = zb(Xb[0], Xb[1]); Vb.push(ab.v(Xb[0], Xb[1], Mb[Wb], $b / cc, ac / cc, bc / cc, dc[0], dc[1], Rb[Wb], Pb[Wb])); }
ab.tri(Vb[0], Vb[1], Vb[2]);
});
for (kb = 0; kb < Eb.length; kb++) { lb = (kb + 1) % Eb.length; var Sb = T(bb, Eb[kb], Eb[lb]); W(ab, Eb[kb], Eb[lb], ib(Eb[kb][0], Eb[kb][1]), ib(Eb[lb][0], Eb[lb][1]), 0, Qb, zb, Sb ? 0.92 : 0.7, Sb ? 0.8 : 0.16); }
yb++;
});
return yb;
}
var ca = [[5, 3, 9], [4, 3, 15], [4, 4, 6], [3, 3, 13], [5, 4, 3], [3, 2, 14], [4, 2, 9], [2, 2, 14], [2, 3, 7], [2, 1, 7], [3, 1, 3], [1, 2, 4], [1, 1, 5]];
function da(ab, bb, cb) {
var db = ab.u1 - ab.u0, eb = ab.y1 - ab.y0, fb = Math.max(1, Math.round(db / cb)), gb = Math.max(1, Math.round(eb / cb)), hb = db / fb, ib = eb / gb, jb = {}, kb = [], lb = {}, mb, nb, ob, pb, qb = 0;
ca.forEach(function (Ib) { qb += Ib[2]; });
function rb(Ib, Jb) { return Ib >= 0 && Ib < fb && Jb >= 0 && Jb < gb && !jb[Ib + "_" + Jb]; }
var sb = {};
for (pb = 0; pb < gb; pb++) for (ob = 0; ob < fb; ob++) {
if (!rb(ob, pb)) continue;
var tb = 0; while (tb < 6 && rb(ob + tb, pb)) tb++;
var ub = null, vb = Infinity, wb;
for (wb = 0; wb < 4; wb++) {
var xb = l(bb, ob, pb, 20 + wb) * qb, yb = ca[ca.length - 1], zb; for (zb = 0; zb < ca.length; zb++) { xb -= ca[zb][2]; if (xb < 0) { yb = ca[zb]; break; } }
var Ab = Math.min(yb[0], tb), Bb = Math.min(yb[1], gb - pb), Cb = (yb[0] - Ab) * 0.8 + (yb[1] - Bb) * 0.4;
if (Ab === 1 && Bb > 2) Bb = 2;
if (tb - Ab === 1) Cb += 0.5;
if (sb[(ob + Ab) + "_" + pb]) Cb += 1.6;
if (kb.length && kb[kb.length - 1].y === pb && kb[kb.length - 1].h === Bb) Cb += 0.7;
if (Cb < vb) { vb = Cb; ub = [Ab, Bb]; }
}
kb.push({ x: ob, y: pb, w: ub[0], h: ub[1] });
for (mb = 0; mb < ub[0]; mb++) for (nb = 0; nb < ub[1]; nb++) jb[(ob + mb) + "_" + (pb + nb)] = 1;
sb[ob + "_" + (pb + ub[1])] = 1; sb[(ob + ub[0]) + "_" + (pb + ub[1])] = 1;
[[0, 0], [1, 0], [1, 1], [0, 1]].forEach(function (Ib) { lb[(ob + Ib[0] * ub[0]) + "_" + (pb + Ib[1] * ub[1])] = 1; });
}
var Db = {};
Object.keys(lb).forEach(function (Ib) {
var Jb = Ib.split("_"), Kb = Number(Jb[0]), Lb = Number(Jb[1]);
Db[Ib] = [ab.u0 + Kb * hb + (Kb === 0 ? -0.02 : (Kb === fb ? 0.02 : (l(bb, Kb, Lb, 31) - 0.5) * 0.66 * hb)), ab.y0 + Lb * ib + (Lb === 0 ? -0.02 : (Lb === gb ? 0.02 : (l(bb, Kb, Lb, 32) - 0.5) * 0.62 * ib))];
});
function Eb(Ib, Jb) { return Db[Ib + "_" + Jb]; }
for (var Fb = 0; Fb < 3; Fb++) kb.forEach(function (Ib) {
var Jb, Kb, Lb, Mb, Nb;
[0, 1].forEach(function (Ob) {
var Pb = Ib.y + Ob * Ib.h; Kb = Eb(Ib.x, Pb); Lb = Eb(Ib.x + Ib.w, Pb);
if (Pb > 0 && Pb < gb) for (Jb = 1; Jb < Ib.w; Jb++) { Mb = Eb(Ib.x + Jb, Pb); if (Mb) { Nb = (Mb[0] - Kb[0]) / ((Lb[0] - Kb[0]) || 1); Mb[1] = g(Kb[1], Lb[1], Nb) + (l(bb, Ib.x + Jb, Pb, 33) - 0.5) * 0.24 * ib; } }
var Qb = Ib.x + Ob * Ib.w; Kb = Eb(Qb, Ib.y); Lb = Eb(Qb, Ib.y + Ib.h);
if (Qb > 0 && Qb < fb) for (Jb = 1; Jb < Ib.h; Jb++) { Mb = Eb(Qb, Ib.y + Jb); if (Mb) { Nb = (Mb[1] - Kb[1]) / ((Lb[1] - Kb[1]) || 1); Mb[0] = g(Kb[0], Lb[0], Nb) + (l(bb, Qb, Ib.y + Jb, 34) - 0.5) * 0.24 * hb; } }
});
});
var Gb = {}, Hb = [];
kb.forEach(function (Ib, Jb) {
var Kb = [], Lb, Mb, Nb = Ib.x * 4099 + Ib.y * 131;
function Ob(gc, hc, ic) { Mb = Eb(gc, hc); if (Mb) Kb.push({ p: Mb, q: ic ? gc + "_" + hc : null, borda: gc === 0 || hc === 0 || gc === fb || hc === gb }); }
for (Lb = 0; Lb < Ib.w; Lb++) Ob(Ib.x + Lb, Ib.y, Lb === 0);
for (Lb = 0; Lb < Ib.h; Lb++) Ob(Ib.x + Ib.w, Ib.y + Lb, Lb === 0);
for (Lb = 0; Lb < Ib.w; Lb++) Ob(Ib.x + Ib.w - Lb, Ib.y + Ib.h, Lb === 0);
for (Lb = 0; Lb < Ib.h; Lb++) Ob(Ib.x, Ib.y + Ib.h - Lb, Lb === 0);
var Pb = Ib.w * Ib.h >= 6, Qb = Ib.w * Ib.h >= 4, Rb = [], Sb = Kb.length;
for (Lb = 0; Lb < Sb; Lb++) {
var Tb = Kb[Lb], Ub = Kb[(Lb + Sb - 1) % Sb].p, Vb = Kb[(Lb + 1) % Sb].p;
if (Tb.q && !Tb.borda && !Gb[Tb.q] && Qb && l(bb, Nb, Lb, 41) < (Pb ? 0.46 : 0.28)) {
var Wb = Math.sqrt((Ub[0] - Tb.p[0]) * (Ub[0] - Tb.p[0]) + (Ub[1] - Tb.p[1]) * (Ub[1] - Tb.p[1])), Xb = Math.sqrt((Vb[0] - Tb.p[0]) * (Vb[0] - Tb.p[0]) + (Vb[1] - Tb.p[1]) * (Vb[1] - Tb.p[1]));
var Yb = (Pb ? 2.1 : 1.05) * cb, Zb = 0.45 * cb, _b = Math.min(Wb * 0.55, g(Zb, Yb, l(bb, Nb, Lb, 42))), $b = Math.min(Xb * 0.55, g(Zb, Yb, l(bb, Nb, Lb, 43)));
var ac = [g(Tb.p[0], Ub[0], _b / Wb), g(Tb.p[1], Ub[1], _b / Wb)], bc = [g(Tb.p[0], Vb[0], $b / Xb), g(Tb.p[1], Vb[1], $b / Xb)];
Gb[Tb.q] = 1; Rb.push(ac); Rb.push(bc); Hb.push({ p: [ac, Tb.p, bc], k: Nb + 100003 + Lb, calco: true });
} else Rb.push(Tb.p);
}
if (!Pb && Ib.w >= 3 && Rb.length === 4 && l(bb, Nb, 0, 44) < 0.42) {
var cc = g(0.34, 0.66, l(bb, Nb, 0, 45)), dc = f(cc + (l(bb, Nb, 0, 46) < 0.5 ? -1 : 1) * g(0.12, 0.3, l(bb, Nb, 0, 47)), 0.2, 0.8);
var ec = [g(Rb[0][0], Rb[1][0], cc), g(Rb[0][1], Rb[1][1], cc)], fc = [g(Rb[3][0], Rb[2][0], dc), g(Rb[3][1], Rb[2][1], dc)];
Hb.push({ p: [Rb[0], ec, fc, Rb[3]], k: Nb + 7 }); Hb.push({ p: [ec, Rb[1], Rb[2], fc], k: Nb + 13 });
} else Hb.push({ p: Rb, k: Nb + 1 });
});
return Hb;
}
function ea(ab, bb, cb, db, eb) {
var fb = ab.u1 - ab.u0, gb = ab.y1 - ab.y0, hb = Math.max(1, Math.round(fb / cb)), ib = Math.max(1, Math.round(gb / db)), jb = fb / hb, kb = gb / ib, lb = {}, mb = {}, nb = [], ob, pb;
if (eb == null) eb = 0.44;
function qb(vb, wb) {
var xb = vb + "_" + wb, yb = lb[xb]; if (yb) return yb;
if (vb < 0) yb = [-qb(-1 - vb, wb)[0], qb(-1 - vb, wb)[1]];
else if (vb >= hb) yb = [2 * fb - qb(2 * hb - 1 - vb, wb)[0], qb(2 * hb - 1 - vb, wb)[1]];
else if (wb < 0) yb = [qb(vb, -1 - wb)[0], -qb(vb, -1 - wb)[1]];
else if (wb >= ib) yb = [qb(vb, 2 * ib - 1 - wb)[0], 2 * gb - qb(vb, 2 * ib - 1 - wb)[1]];
else yb = [f(vb + 0.5 + (wb & 1 ? -0.23 : 0.23) + (l(bb, vb, wb, 51) - 0.5) * 2 * eb, 0.16, hb - 0.16) * jb, f(wb + 0.5 + (l(bb, vb, wb, 52) - 0.5) * 2 * eb, 0.16, ib - 0.16) * kb];
lb[xb] = yb; return yb;
}
function rb(vb, wb, xb) {
var yb = vb(wb, xb), zb = 2.2 * Math.max(jb, kb), Ab = [[yb[0] - zb, yb[1] - zb], [yb[0] + zb, yb[1] - zb], [yb[0] + zb, yb[1] + zb], [yb[0] - zb, yb[1] + zb]], Bb, Cb;
for (Bb = -2; Bb <= 2; Bb++) for (Cb = -2; Cb <= 2; Cb++) { if (!Bb && !Cb) continue; var Db = vb(wb + Bb, xb + Cb), Eb = Db[0] - yb[0], Fb = Db[1] - yb[1]; if (Eb * Eb + Fb * Fb < 1e-12) continue; Ab = x(Ab, Eb, Fb, Eb * (yb[0] + Db[0]) / 2 + Fb * (yb[1] + Db[1]) / 2); if (Ab.length < 3) return []; }
return Ab;
}
function sb(vb, wb) {
var xb = vb + "_" + wb, yb = mb[xb]; if (yb) return yb;
if (vb < 0) yb = [-sb(-1 - vb, wb)[0], sb(-1 - vb, wb)[1]];
else if (vb >= hb) yb = [2 * fb - sb(2 * hb - 1 - vb, wb)[0], sb(2 * hb - 1 - vb, wb)[1]];
else if (wb < 0) yb = [sb(vb, -1 - wb)[0], -sb(vb, -1 - wb)[1]];
else if (wb >= ib) yb = [sb(vb, 2 * ib - 1 - wb)[0], 2 * gb - sb(vb, 2 * ib - 1 - wb)[1]];
else { var zb = rb(qb, vb, wb), Ab = zb.length > 2 ? s(zb) : qb(vb, wb), Bb = qb(vb, wb); yb = [f(g(Bb[0], Ab[0], 0.45), 0.14 * jb, fb - 0.14 * jb), f(g(Bb[1], Ab[1], 0.45), 0.14 * kb, gb - 0.14 * kb)]; }
mb[xb] = yb; return yb;
}
function tb(vb, wb) { return vb < 1e-6 ? -0.02 : (vb > wb - 1e-6 ? wb + 0.02 : vb); }
for (pb = 0; pb < ib; pb++) for (ob = 0; ob < hb; ob++) { var ub = rb(sb, ob, pb); if (ub.length > 2) nb.push({ p: y(ub.map(function (vb) { return [tb(vb[0], fb) + ab.u0, tb(vb[1], gb) + ab.y0]; }), 0.004), k: ob * 4099 + pb * 131 + 1 }); }
return nb;
}
var fa = {
branca: ["#d9d7d1", "#cfcdc7", "#c7c5bf", "#dedad2", "#d3cdc1", "#c2c2bf", "#d6d3cc"],
creme: ["#ebe5da", "#e6ddcd", "#dcdad5", "#cfd2d3", "#eeeae2", "#c6cbce", "#e4d8c5", "#e7e2d8", "#d9d8d4", "#f0ece4"],
moledo: ["#b09d7a", "#9b8d70", "#877d69", "#bb9f6a", "#777164", "#a98446", "#948d7e", "#a39576"],
ferro: ["#5a4a41", "#695446", "#4c4543", "#735743", "#46423f", "#7a5a44", "#574b45"],
saotome: ["#e3d2ac", "#d9c293", "#ecdfc4", "#cfb27f", "#e6d8bc", "#caa671", "#dccaa2"],
saotomebranca: ["#e9e3d6", "#dfd8c8", "#f0ebe1", "#d6cdbb", "#e4ddd0"],
madeiraamarela: ["#c99f60", "#d5b076", "#bb8c53", "#d9bd8d", "#b18250", "#cda86e"],
madeirarosa: ["#c99a86", "#d4ab98", "#ba8672", "#dcbcab", "#c08f7c"],
miracema: ["#8d8d89", "#999893", "#81817d", "#a3a19b", "#757679"],
ardosia: ["#4d5458", "#575e61", "#42494d", "#5f6767", "#3d4346"],
ardosiaverde: ["#5e6a5c", "#6a7566", "#525d51", "#747e6d", "#4c564b"],
basalto: ["#4c4d4f", "#58595b", "#404143", "#636466", "#494a4b"],
goias: ["#cbb88b", "#bdab83", "#d6c8a3", "#a8a481", "#c7af78", "#b9b08e"],
granito: ["#a5a3a0", "#b3b1ad", "#959391", "#bebcb6", "#9d9a96"],
portuguesa: ["#d9d6ce", "#cdcac1", "#e2dfd8", "#c4c1b8"],
portuguesapreta: ["#3c3d3f", "#48494b", "#333436", "#525355"],
hijau: ["#5f7d6c", "#6e8c79", "#4f6b5c", "#7b9682", "#58756a", "#668672"],
seixo: ["#d5cfc3", "#c3baa9", "#e2ddd3", "#a79f92", "#b9b1a3", "#8f8a82"],
seixoescuro: ["#4a4a4b", "#58585a", "#3b3c3e", "#666562"],
travertino: ["#d8c9ae", "#e0d3bb", "#cfbea1"],
tijolo: ["#a9583a", "#b56643", "#9c4d33", "#bd704c", "#8f4932", "#b0603f"],
demolicao: ["#a55a3e", "#b86f50", "#8a4a36", "#c08a6b", "#75402f", "#c9a68c", "#9a5139", "#ad7255"],
tijolopalha: ["#d2b184", "#c9a675", "#dabd94", "#bf9a69"],
tijolobranco: ["#e4e0d8", "#dcd7cd", "#ebe8e1", "#d6d1c6"],
tijolografite: ["#4b4d4f", "#565859", "#414345", "#5f6162"],
folha: ["#4f7a34", "#5d8b3c", "#3f6a2c", "#6d9a47", "#4a7431"],
folhaescura: ["#33592a", "#3f6a31", "#2b4c24", "#4a7638"],
folhaclara: ["#83ab4c", "#96bb5a", "#729c42", "#a7c76b"],
buxo: ["#4c7331", "#587f38", "#40662a", "#658c40"],
primavera: ["#c2256b", "#d23a80", "#ab1d5c", "#dd5a96"]
};
var ga = { madeira_carvalho: "v", madeira_escura_imbuia: "v", madeira_angelim_pedra: "v", madeira_nogueira: "h", madeira_macica: "h", madeira_macica_avermelhada: "h", madeira_clara_freijo: "h", madeira_deck: "h", pvc_amadeirado_caramelo: "h" };
var ha = "rev-pedra", ia = "rev-madeira", ja = "rev-tijolo", ka = "rev-placa", la = "rev-verde";
function ma(ab) { ab.slug = ab.slug || "rocha_bruta"; ab.rug = ab.rug == null ? 0.92 : ab.rug; return ab; }
var na = [
["pedra-bruta-branca", "Pedra bruta branca (fiadas irregulares)", ha, "Pedra irregular", ma({ tipo: "bruta", feitio: "bruta", pal: "branca", esp: 0.045, junta: 0.005, larg: 0.10, corJunta: "#8b877e" })],
["pedra-poligonal-creme", "Pedra poligonal creme e cinza", ha, "Pedra irregular", ma({ tipo: "poligonal", feitio: "poligonal", pal: "creme", mancha: 0.22, esp: 0.045, junta: 0.006, larg: 0.27, alt: 0.24, corJunta: "#8b877e" })],
["pedra-moledo", "Pedra moledo em fiadas", ha, "Pedra irregular", ma({ tipo: "bruta", feitio: "moledo", pal: "moledo", mancha: 0.15, esp: 0.06, junta: 0.010, larg: 0.11, corJunta: "#7d7362" })],
["pedra-moledo-poligonal", "Pedra moledo poligonal", ha, "Pedra irregular", ma({ tipo: "poligonal", feitio: "moledo", pal: "moledo", mancha: 0.2, esp: 0.055, junta: 0.012, larg: 0.25, alt: 0.22, corJunta: "#7d7362" })],
["pedra-clara-lisa", "Pedra clara de junta seca", ha, "Pedra irregular", ma({ tipo: "poligonal", feitio: "chata", pal: "saotomebranca", esp: 0.03, junta: 0.004, larg: 0.42, alt: 0.34, corJunta: "#77736b" })],
["pedra-ferro", "Pedra ferro", ha, "Pedra irregular", ma({ tipo: "bruta", feitio: "bruta", pal: "ferro", mancha: 0.35, esp: 0.04, junta: 0.006, larg: 0.09, corJunta: "#3f3833" })],
["pedra-sao-tome-caco", "Pedra São Tomé em cacos", ha, "Pedra irregular", ma({ tipo: "poligonal", feitio: "chata", pal: "saotome", esp: 0.02, junta: 0.012, larg: 0.32, alt: 0.26, corJunta: "#b9ab8d", slug: "rocha_laminada" })],
["pedra-goias", "Pedra Goiás em cacos", ha, "Pedra irregular", ma({ tipo: "poligonal", feitio: "chata", pal: "goias", esp: 0.02, junta: 0.012, larg: 0.34, alt: 0.28, corJunta: "#a59a7d", slug: "rocha_laminada" })],
["canjiquinha-sao-tome", "Canjiquinha São Tomé (filete)", ha, "Filete e canjiquinha", ma({ tipo: "filete", pal: "saotome", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#6b5c42" })],
["canjiquinha-branca", "Canjiquinha branca (filete)", ha, "Filete e canjiquinha", ma({ tipo: "filete", pal: "branca", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#66635c" })],
["canjiquinha-ferro", "Canjiquinha ferro (filete)", ha, "Filete e canjiquinha", ma({ tipo: "filete", pal: "ferro", esp: 0.035, junta: 0, larg: 0.24, alt: 0.026, corJunta: "#2d2826" })],
["filete-ardosia", "Filete de ardósia", ha, "Filete e canjiquinha", ma({ tipo: "filete", pal: "ardosia", esp: 0.03, junta: 0, larg: 0.30, alt: 0.034, corJunta: "#25292b", slug: "rocha_laminada", rug: 0.78 })],
["pedra-madeira-amarela", "Pedra madeira amarela 11,5x23", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "madeiraamarela", esp: 0.012, junta: 0.004, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#8c7350", slug: "rocha_laminada" })],
["pedra-madeira-rosa", "Pedra madeira rosa 11,5x23", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "madeirarosa", esp: 0.012, junta: 0.004, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#8a6a5d", slug: "rocha_laminada" })],
["pedra-miracema", "Pedra Miracema 11,5x23", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "miracema", esp: 0.015, junta: 0.006, larg: 0.23, alt: 0.115, amarra: 0.5, corJunta: "#6c6b67" })],
["pedra-sao-tome-serrada", "Pedra São Tomé 20x40", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "saotome", esp: 0.02, junta: 0.004, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#a3946f", slug: "rocha_laminada" })],
["ardosia-20x40", "Ardósia 20x40", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "ardosia", esp: 0.012, junta: 0.004, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#2f3436", slug: "rocha_laminada", rug: 0.75 })],
["basalto-rachao", "Basalto rachão 10x20", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "almofada", pal: "basalto", esp: 0.04, junta: 0.008, larg: 0.20, alt: 0.10, amarra: 0.5, corJunta: "#2c2c2d" })],
["granito-almofadado", "Granito bruto almofadado 20x40", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "almofada", pal: "granito", esp: 0.05, junta: 0.008, larg: 0.40, alt: 0.20, amarra: 0.5, corJunta: "#6f6d69" })],
["pedra-hijau", "Pedra hijau 10x20", ha, "Pedra em fiada", ma({ tipo: "fiadas", feitio: "chata", pal: "hijau", esp: 0.012, junta: 0.003, larg: 0.20, alt: 0.10, amarra: 0.5, corJunta: "#3f5247", slug: "rocha_laminada", rug: 0.7 })],
["travertino-30x60", "Travertino bruto 30x60", ha, "Pedra em fiada", { tipo: "fiadas", pal: "travertino", esp: 0.02, junta: 0.002, larg: 0.60, alt: 0.30, amarra: 0.5, chanfro: 0.001, corJunta: "#a08f72", slug: "porcelanato_acetinado_claro", rug: 0.55 }],
["pedra-portuguesa-branca", "Pedra portuguesa branca", ha, "Pedra miúda", ma({ tipo: "poligonal", feitio: "almofada", pal: "portuguesa", esp: 0.03, junta: 0.005, larg: 0.065, alt: 0.06, irreg: 0.27, corJunta: "#8f8b80" })],
["pedra-portuguesa-preta", "Pedra portuguesa preta", ha, "Pedra miúda", ma({ tipo: "poligonal", feitio: "almofada", pal: "portuguesapreta", esp: 0.03, junta: 0.005, larg: 0.065, alt: 0.06, irreg: 0.27, corJunta: "#6b6963" })],
["seixo-rolado", "Seixo rolado claro", ha, "Pedra miúda", ma({ tipo: "poligonal", feitio: "seixo", pal: "seixo", esp: 0.028, junta: 0.002, larg: 0.075, alt: 0.055, irreg: 0.32, corJunta: "#9d9586", rug: 0.6, ns: 0.25 })],
["seixo-escuro", "Seixo rolado escuro", ha, "Pedra miúda", ma({ tipo: "poligonal", feitio: "seixo", pal: "seixoescuro", esp: 0.028, junta: 0.002, larg: 0.075, alt: 0.055, irreg: 0.32, corJunta: "#7a7772", rug: 0.5, ns: 0.25 })],
["ripado-carvalho", "Ripado carvalho", ia, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
["ripado-freijo", "Ripado freijó", ia, "Ripado", { tipo: "ripado", slug: "madeira_clara_freijo", cor: "#bd9566", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
["ripado-angelim", "Ripado angelim", ia, "Ripado", { tipo: "ripado", slug: "madeira_angelim_pedra", rug: 0.6, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
["ripado-imbuia", "Ripado imbuia (escuro)", ia, "Ripado", { tipo: "ripado", slug: "madeira_escura_imbuia", rug: 0.55, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
["ripado-preto", "Ripado preto", ia, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", cor: "#2a2a2b", rug: 0.6, esp: 0.026, larg: 0.03, junta: 0.02, sentido: "v", base: 0.008 }],
["ripado-branco", "Ripado branco", ia, "Ripado", { tipo: "ripado", slug: "", cor: "#efeeea", rug: 0.5, esp: 0.018, larg: 0.03, junta: 0.02, sentido: "v", base: 0.006 }],
["ripado-largo-carvalho", "Ripado largo carvalho 5/5", ia, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.03, larg: 0.05, junta: 0.05, sentido: "v", base: 0.008 }],
["ripado-feltro", "Ripado carvalho com fundo preto", ia, "Ripado", { tipo: "ripado", slug: "madeira_carvalho", rug: 0.55, esp: 0.022, larg: 0.027, junta: 0.013, sentido: "v", base: 0.009, corJunta: "#1c1c1d" }],
["ripado-meia-cana", "Ripado meia-cana freijó", ia, "Ripado", { tipo: "ripado", perfil: "cana", slug: "madeira_clara_freijo", cor: "#bd9566", rug: 0.5, esp: 0.022, larg: 0.03, junta: 0.004, sentido: "v", base: 0.006 }],
["lambri-angelim", "Lambri de madeira 10 cm", ia, "Lambri e painel", { tipo: "tabuas", slug: "madeira_angelim_pedra", rug: 0.6, esp: 0.012, larg: 0.10, junta: 0, chanfro: 0.004, sentido: "v" }],
["lambri-branco", "Lambri branco 10 cm", ia, "Lambri e painel", { tipo: "tabuas", slug: "", cor: "#f0efeb", rug: 0.5, esp: 0.012, larg: 0.10, junta: 0, chanfro: 0.004, sentido: "v" }],
["painel-carvalho", "Painel de madeira carvalho", ia, "Lambri e painel", { tipo: "tabuas", slug: "madeira_carvalho", rug: 0.5, esp: 0.018, larg: 0.60, junta: 0.004, chanfro: 0.0006, sentido: "v" }],
["painel-nogueira", "Painel de madeira nogueira", ia, "Lambri e painel", { tipo: "tabuas", slug: "madeira_nogueira", cor: "#6e4a31", rug: 0.5, esp: 0.018, larg: 0.60, junta: 0.004, chanfro: 0.0006, sentido: "v" }],
["tabua-sobreposta", "Tábua sobreposta (siding)", ia, "Tábua e deck", { tipo: "siding", slug: "madeira_angelim_pedra", rug: 0.7, esp: 0.025, larg: 0.15, junta: 0, sentido: "h" }],
["tabua-sobreposta-branca", "Tábua sobreposta branca (siding)", ia, "Tábua e deck", { tipo: "siding", slug: "", cor: "#eeedea", rug: 0.6, esp: 0.022, larg: 0.15, junta: 0, sentido: "h" }],
["deck-madeira", "Deck de madeira 10 cm", ia, "Tábua e deck", { tipo: "tabuas", slug: "madeira_angelim_pedra", rug: 0.65, esp: 0.03, larg: 0.10, junta: 0.005, chanfro: 0.002, comp: 2.4, sentido: "h", corJunta: "#1e1711", base: 0.006 }],
["deck-cinza", "Deck cinza (madeira envelhecida)", ia, "Tábua e deck", { tipo: "tabuas", slug: "madeira_nogueira", rug: 0.75, esp: 0.03, larg: 0.14, junta: 0.005, chanfro: 0.002, comp: 2.4, sentido: "h", corJunta: "#1b1a19", base: 0.006 }],
["tijolinho-aparente", "Tijolinho aparente com volume", ja, "Tijolinho", { tipo: "fiadas", pal: "tijolo", slug: "rocha_bruta", ns: 0.45, rug: 0.92, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#a9a398" }],
["tijolinho-demolicao", "Tijolinho de demolição", ja, "Tijolinho", { tipo: "fiadas", pal: "demolicao", slug: "rocha_bruta", ns: 0.9, rug: 0.95, esp: 0.025, junta: 0.014, larg: 0.22, alt: 0.06, amarra: 0.5, chanfro: 0.004, solto: 3, corJunta: "#b7ad9b" }],
["tijolinho-palha", "Tijolinho palha", ja, "Tijolinho", { tipo: "fiadas", pal: "tijolopalha", slug: "rocha_bruta", ns: 0.45, rug: 0.92, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#b9ad97" }],
["tijolinho-branco", "Tijolinho branco", ja, "Tijolinho", { tipo: "fiadas", pal: "tijolobranco", slug: "rocha_bruta", ns: 0.6, rug: 0.85, esp: 0.02, junta: 0.010, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.003, solto: 1.5, corJunta: "#d2cec4" }],
["tijolinho-grafite", "Tijolinho grafite", ja, "Tijolinho", { tipo: "fiadas", pal: "tijolografite", slug: "rocha_bruta", ns: 0.45, rug: 0.88, esp: 0.02, junta: 0.012, larg: 0.23, alt: 0.055, amarra: 0.5, chanfro: 0.0025, solto: 1, corJunta: "#8b8a86" }],
["metro-branco", "Azulejo metrô branco 10x20", ja, "Azulejo", { tipo: "fiadas", cor: "#f1f1ee", slug: "", rug: 0.14, esp: 0.009, junta: 0.002, larg: 0.20, alt: 0.10, amarra: 0.5, chanfro: 0.0012, corJunta: "#c9c8c3" }],
["metro-bisotado", "Azulejo metrô bisotado 10x20", ja, "Azulejo", { tipo: "fiadas", cor: "#f1f1ee", slug: "", rug: 0.12, esp: 0.011, junta: 0.002, larg: 0.20, alt: 0.10, amarra: 0.5, chanfro: 0.011, chanfroH: 0.004, corJunta: "#c9c8c3" }],
["metro-verde", "Azulejo metrô verde 7,5x15", ja, "Azulejo", { tipo: "fiadas", cor: "#4f7563", slug: "", rug: 0.14, varia: 0.12, esp: 0.009, junta: 0.002, larg: 0.15, alt: 0.075, amarra: 0.5, chanfro: 0.0012, corJunta: "#d0cfc9" }],
["metro-vertical", "Azulejo palito vertical 5x20", ja, "Azulejo", { tipo: "fiadas", cor: "#d8cdbb", slug: "", rug: 0.2, varia: 0.08, esp: 0.009, junta: 0.002, larg: 0.05, alt: 0.20, amarra: 0, chanfro: 0.0012, corJunta: "#b9b0a1" }],
["hexagonal-branco", "Hexagonal branco 17 cm", ja, "Azulejo", { tipo: "hex", cor: "#eeeeea", slug: "", rug: 0.35, esp: 0.010, junta: 0.003, larg: 0.17, chanfro: 0.0012, corJunta: "#b3b1ab" }],
["hexagonal-cimento", "Hexagonal cimento 20 cm", ja, "Azulejo", { tipo: "hex", slug: "cimento_queimado", rug: 0.75, varia: 0.16, esp: 0.012, junta: 0.003, larg: 0.20, chanfro: 0.0012, corJunta: "#8f8e8a" }],
["pastilha-5x5-azul", "Pastilha 5x5 azul", ja, "Azulejo", { tipo: "fiadas", cor: "#5f93a6", slug: "", rug: 0.18, varia: 0.18, esp: 0.006, junta: 0.003, larg: 0.05, alt: 0.05, amarra: 0, chanfro: 0.001, corJunta: "#d6d8d6" }],
["porcelanato-120-marmore", "Porcelanato 60x120 mármore com junta", ja, "Porcelanato", { tipo: "fiadas", slug: "marmore_branco", cor: "#e6e7ea", rug: 0.18, esp: 0.010, junta: 0.002, larg: 1.20, alt: 0.60, amarra: 0, chanfro: 0.0006, corJunta: "#c4c4c4" }],
["porcelanato-60-cimento", "Porcelanato 60x60 cimento com junta", ja, "Porcelanato", { tipo: "fiadas", slug: "cimento_queimado", cor: "#a3a19c", rug: 0.6, esp: 0.010, junta: 0.002, larg: 0.60, alt: 0.60, amarra: 0, chanfro: 0.0006, corJunta: "#83827e" }],
["placa-concreto", "Placa de concreto com furos", ka, "Concreto e cimento", { tipo: "fiadas", slug: "concreto_liso_claro", cor: "#b4b2ac", rug: 0.8, varia: 0.05, esp: 0.025, junta: 0.006, larg: 1.20, alt: 0.60, amarra: 0, chanfro: 0.0015, furosPlaca: 1, corJunta: "#4d4c49" }],
["placa-cimenticia", "Placa cimentícia", ka, "Concreto e cimento", { tipo: "fiadas", slug: "cimento_queimado", cor: "#9b9a95", rug: 0.8, varia: 0.04, esp: 0.010, junta: 0.005, larg: 1.20, alt: 2.40, amarra: 0, chanfro: 0.0008, corJunta: "#4d4c49" }],
["gesso-ondas", "Gesso 3D ondas", ka, "Gesso 3D", { tipo: "relevo", desenho: "ondas", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.03, junta: 0, larg: 0.125, alt: 0.50 }],
["gesso-diamante", "Gesso 3D diamante", ka, "Gesso 3D", { tipo: "relevo", desenho: "diamante", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.035, junta: 0, larg: 0.25, alt: 0.25 }],
["gesso-trancado", "Gesso 3D trançado", ka, "Gesso 3D", { tipo: "relevo", desenho: "trancado", cor: "#f2f1ed", slug: "", rug: 0.85, esp: 0.035, junta: 0, larg: 0.15, alt: 0.15 }],
["gesso-canelado", "Gesso canelado (meia-cana)", ka, "Gesso 3D", { tipo: "ripado", perfil: "cana", cor: "#f2f1ed", slug: "", rug: 0.8, esp: 0.02, larg: 0.05, junta: 0, sentido: "v", base: 0.004 }],
["boiserie", "Boiserie (molduras)", ka, "Gesso 3D", { tipo: "relevo", desenho: "boiserie", cor: "#efeeea", slug: "", rug: 0.7, esp: 0.02, junta: 0.12, larg: 0.70, alt: 0.90 }],
["jardim-vertical", "Jardim vertical", la, "Planta no muro", { tipo: "folhas", planta: "jardim", esp: 0.16, larg: 0.32, rug: 0.75, corJunta: "#23301b" }],
["hera", "Hera", la, "Planta no muro", { tipo: "folhas", planta: "hera", pal: "folhaescura", esp: 0.09, larg: 0.07, rug: 0.6, corJunta: "#22301a" }],
["unha-de-gato", "Unha-de-gato", la, "Planta no muro", { tipo: "folhas", planta: "unha", pal: "folha", esp: 0.035, larg: 0.03, rug: 0.7, corJunta: "#2c3d20" }],
["primavera", "Primavera (buganvília)", la, "Planta no muro", { tipo: "folhas", planta: "primavera", pal: "folha", esp: 0.22, larg: 0.055, rug: 0.7, corJunta: "#263519" }],
["cerca-viva", "Cerca viva (buxinho)", la, "Planta no muro", { tipo: "folhas", planta: "buxo", pal: "buxo", esp: 0.35, larg: 0.038, rug: 0.75, corJunta: "#22301a" }],
["grama-sintetica", "Grama sintética", la, "Grama", { tipo: "folhas", planta: "grama", pal: "folha", esp: 0.03, larg: 0.03, rug: 0.85, corJunta: "#3a5524", slugBase: "grama" }]
];
function oa(ab) { var bb = j("BimTextura", "./bimtextura.js"); return (ab && bb && bb.BIB && bb.BIB[ab]) || null; }
function pa(ab) { var bb = oa(ab); return bb && bb.media ? [o(bb.media[0]), o(bb.media[1]), o(bb.media[2])] : [1, 1, 1]; }
function qa(ab) { return "#" + ab.map(function (bb) { bb = f(bb, 0, 1); bb = Math.round(255 * (bb <= 0.0031308 ? bb * 12.92 : 1.055 * Math.pow(bb, 1 / 2.4) - 0.055)); return (bb < 16 ? "0" : "") + bb.toString(16); }).join(""); }
function ra(ab) {
var bb = ab && ab.rev ? ab.rev : Pa(ab), cb = bb.cor ? [bb.cor] : (fa[bb.pal] || (bb.tipo === "folhas" ? fa.folhaescura.concat(fa.folhaclara) : null)), db = [0, 0, 0];
if (!cb) return qa(pa(bb.slug));
cb.map(p).forEach(function (eb) { db[0] += eb[0]; db[1] += eb[1]; db[2] += eb[2]; }); return qa(q(db, 1 / cb.length));
}
function sa(ab, bb) {
var cb = ab.cor ? [p(ab.cor)] : (fa[ab.pal] ? fa[ab.pal].map(p) : null), db = pa(ab.slug), eb = e(ab.varia, cb && cb.length > 1 ? 0.13 : 0.07), fb = p(ab.pal === "ferro" ? "#8d5a38" : (ab.pal === "moledo" ? "#a57a45" : "#cf9a68")), gb = cb ? cb.length : 1;
function hb(kb) { return 1 - eb / 2 + eb * l(bb, kb, 3, 4); }
function ib(kb, lb) { return [kb[0] / db[0] * lb, kb[1] / db[1] * lb, kb[2] / db[2] * lb]; }
var jb = { de: function (kb) { return ib(cb ? cb[Math.floor(l(bb, kb, 3, 3) * gb)] : db, hb(kb)); }, em: null };
if (cb && gb > 1 && ab.feitio) jb.em = function (kb, lb, mb) {
var nb = cb[Math.floor(l(bb, kb, 3, 3) * gb)], ob = cb[Math.floor(l(bb, kb, 3, 5) * gb)], pb = f(0.5 + 1.1 * n(kb + 1, lb * 6, mb * 6), 0, 1), qb = hb(kb), rb = 0;
if (ab.mancha && l(bb, kb, 3, 6) < ab.mancha) rb = Math.min(0.75, Math.max(0, n(kb + 17, lb * 8, mb * 8) - 0.12) * 1.7);
return ib([g(g(nb[0], ob[0], pb), fb[0], rb), g(g(nb[1], ob[1], pb), fb[1], rb), g(g(nb[2], ob[2], pb), fb[2], rb)], qb);
};
return jb;
}
function ta(ab, bb, cb, db) {
var eb = oa(ab.slug), fb = eb ? eb.m : 1, gb = eb ? eb.asp : 1, hb = ga[ab.slug], ib = 0;
if (hb) ib = (hb === "v") === !!db ? 0 : b / 2;
else if (ab.giro) ib = (l(bb, cb, 8, 1) - 0.5) * ab.giro;
return V(fb, gb, ib, l(bb, cb, 8, 2), l(bb, cb, 8, 3));
}
function ua(ab, bb, cb, db, eb, fb, gb) {
var hb = [], ib, jb, kb;
for (ib = 0; ib < bb.length; ib++) { jb = fb(bb[ib][0], bb[ib][1]); kb = db(bb[ib][0], bb[ib][1]); hb.push(ab.v(bb[ib][0], bb[ib][1], cb(bb[ib][0], bb[ib][1]), kb[0], kb[1], kb[2], jb[0], jb[1], eb, gb ? gb(bb[ib][0], bb[ib][1]) : 1)); }
for (ib = 1; ib + 1 < hb.length; ib++) ab.tri(hb[0], hb[ib], hb[ib + 1]);
}
function va(ab, bb, cb, db, eb, fb, gb, hb) {
var ib = bb.length, jb, kb, lb = gb(db[0], db[1]);
for (jb = 0; jb < ib; jb++) {
kb = (jb + 1) % ib; var mb = bb[jb], nb = bb[kb], ob = cb(mb[0], mb[1]), pb = cb(nb[0], nb[1]), qb = [nb[0] - mb[0], nb[1] - mb[1], pb - ob], rb = [db[0] - mb[0], db[1] - mb[1], eb - ob];
var sb = qb[1] * rb[2] - qb[2] * rb[1], tb = qb[2] * rb[0] - qb[0] * rb[2], ub = qb[0] * rb[1] - qb[1] * rb[0], vb = Math.sqrt(sb * sb + tb * tb + ub * ub); if (vb < 1e-12) continue;
sb /= vb; tb /= vb; ub /= vb; var wb = gb(mb[0], mb[1]), xb = gb(nb[0], nb[1]);
ab.tri(ab.v(mb[0], mb[1], ob, sb, tb, ub, wb[0], wb[1], fb, hb), ab.v(nb[0], nb[1], pb, sb, tb, ub, xb[0], xb[1], fb, hb), ab.v(db[0], db[1], eb, sb, tb, ub, lb[0], lb[1], fb, 1));
}
}
function wa(ab, bb, cb, db) { return [[ab, bb], [cb, bb], [cb, db], [ab, db]]; }
function xa(ab, bb) { return ab.R.area * bb; }
var ya = {};
function za(ab) {
var bb = ab.r, cb = oa(bb.slug), db = $[bb.feitio] || $.bruta, eb = db.passo, fb;
var gb = Math.min(e(bb.larg, 0.25), e(bb.alt, e(bb.larg, 0.25) * 2.5)); if (bb.tipo !== "bruta") eb = Math.min(eb, Math.max(0.02, gb * (db.domo ? 0.5 : (gb < 0.08 ? 0.45 : 0.34))));
fb = ab.R.area * (4.4 / (eb * eb) + 14 / (gb * eb) * (bb.tipo === "bruta" ? 0.4 : 0.35)); if (fb > d) eb *= Math.sqrt(fb / d);
return { F: db, o: { junta: bb.junta, esp: bb.esp, passo: eb, m: cb ? cb.m : 1, asp: cb ? cb.asp : 1, giro: db.domo ? 6.2 : 2.4, cor: null, corEm: ab.T.em, amin: Math.min(0.0007, gb * gb * 0.12) } };
}
function Aa(ab, bb) {
var cb = za(ab), db = ab.m("peca", ab.r.slug);
if (bb.length * 30 > d * 1.35) {
var eb = !cb.F.domo && bb.length * 22 <= d * 1.7, fb = Math.min(ab.r.larg, ab.r.alt), gb = eb ? Math.min(0.012, fb * 0.13) : 0, hb = eb ? ab.r.esp * 0.38 : 0;
bb.forEach(function (ib) {
var jb = A(ib.p, ab.r.junta / 2); if (!jb) return; if (cb.F.arred) jb = C(jb, cb.F.arred, 1);
var kb = ib.k * 31 + ab.sem % 9973, lb = ab.r.esp * g(0.86, 1, l(kb, 1, 0, 2)), mb = (l(kb, 2, 0, 3) - 0.5) * 0.16, nb = (l(kb, 3, 0, 4) - 0.5) * 0.16, ob = s(jb), pb = ab.T.de(ib.k), qb = V(cb.o.m, cb.o.asp, 0, l(kb, 6, 5, 1), l(kb, 7, 5, 1)), rb = Q(jb, ab.R);
if (rb.length) ab.pecas++;
if (eb) { rb.forEach(function (sb) { ab.cont.push(sb); Y(db, ab.R, sb, 0, lb, gb, hb, pb, qb, { gx: mb * 0.7, gy: nb * 0.7, kt: 0.7, kb: 0.25, kc: 0.85 }); }); return; }
rb.forEach(function (sb) { ab.cont.push(sb); function tb(ub, vb) { return lb + mb * (ub - ob[0]) + nb * (vb - ob[1]); } X(db, sb, tb, mb, nb, pb, qb, 1); sb.forEach(function (ub, vb) { var wb = sb[(vb + 1) % sb.length]; if (T(ab.R, ub, wb)) W(db, ub, wb, tb(ub[0], ub[1]), tb(wb[0], wb[1]), 0, pb, qb, 0.9, 0.8); }); });
});
return;
}
bb.forEach(function (ib) {
cb.o.cor = ab.T.de(ib.k); var jb = ba(db, ab.R, ib.p, ib.k * 31 + ab.sem % 9973, cb.F, cb.o);
if (jb) { ab.pecas++; var kb = A(ib.p, ab.r.junta / 2); if (kb) { if (cb.F.arred) kb = C(kb, cb.F.arred, 1); Q(kb, ab.R).forEach(function (lb) { ab.cont.push(lb); }); } }
});
}
function Ba(ab, bb, cb) { Z(ab.m("fundo", ab.r.slugBase || ""), ab.R, bb, p(ab.r.corJunta || "#8b877e"), V(1, 1, 0, 0, 0), { k: cb == null ? 0.55 : cb }); }
ya.bruta = function (ab) { Aa(ab, da(ab.R, ab.sem, ab.r.larg)); Ba(ab, ab.r.esp * 0.3, 0.5); };
ya.poligonal = function (ab) {
var bb = (ab.R.u1 - ab.R.u0) * (ab.R.y1 - ab.R.y0) / (ab.r.larg * ab.r.alt), cb = $[ab.r.feitio] && $[ab.r.feitio].domo ? 9000 : 18000, db = bb > cb ? Math.sqrt(bb / cb) : 1;
Aa(ab, ea(ab.R, ab.sem, ab.r.larg * db, ab.r.alt * db, ab.r.irreg)); Ba(ab, ab.r.esp * ($[ab.r.feitio] && $[ab.r.feitio].domo ? 0.24 : 0.32), 0.6);
};
ya.fiadas = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.larg, eb = bb.alt, fb = bb.junta, gb = db + fb, hb = eb + fb, ib = e(bb.amarra, 0), jb = cb.u1 - cb.u0, kb = cb.y1 - cb.y0, lb, mb, nb;
var ob = cb.area / (gb * hb), pb = ob * 18 > d ? (ob * 10 > d ? 2 : 1) : 0, qb = [], rb = !!bb.feitio, sb = ab.m("peca", bb.slug), tb = pb ? 0 : e(bb.chanfro, 0), ub = e(bb.chanfroH, tb * 0.8), vb = e(bb.solto, 0) * 0.001;
if (ob > 60000) { var wb = Math.sqrt(ob / 60000); db *= wb; eb *= wb; gb = db + fb; hb = eb + fb; }
for (lb = 0; lb * hb < kb - 1e-6; lb++) {
var xb = ((lb * ib) % 1) * gb;
for (mb = 0; mb * gb - xb < jb - 1e-6; mb++) {
var yb = cb.u0 + mb * gb - xb, zb = cb.y0 + lb * hb; nb = lb * 4099 + mb * 131 + 17;
if (rb) { qb.push({ p: wa(yb - fb / 2, zb - fb / 2, yb + db + fb / 2, zb + eb + fb / 2), k: nb }); continue; }
var Ab = vb ? [[yb + vb * l(nb, 1, 1, 1), zb + vb * l(nb, 1, 1, 2)], [yb + db - vb * l(nb, 1, 1, 3), zb + vb * l(nb, 1, 1, 4)], [yb + db - vb * l(nb, 1, 1, 5), zb + eb - vb * l(nb, 1, 1, 6)], [yb + vb * l(nb, 1, 1, 7), zb + eb - vb * l(nb, 1, 1, 8)]] : wa(yb, zb, yb + db, zb + eb);
var Bb = Q(Ab, cb); if (!Bb.length) continue;
ab.pecas++;
var Cb = ab.T.de(nb), Db = ta(bb, ab.sem, nb, eb > db), Eb = bb.esp - vb * 0.8 * l(nb, 2, 1, 1), Fb = vb ? (l(nb, 2, 1, 2) - 0.5) * vb * 1.6 / db : 0, Gb = vb ? (l(nb, 2, 1, 3) - 0.5) * vb * 1.2 / eb : 0;
Bb.forEach(function (Hb) {
ab.cont.push(Hb);
Y(sb, cb, Hb, 0, Eb, tb, ub, Cb, Db, { gx: Fb, gy: Gb, kt: 0.8, kb: 0.5, lado: pb === 2 ? function (Ib, Jb) { return T(cb, Ib, Jb); } : null });
if (bb.furosPlaca) [[0.16, 0.2], [0.84, 0.2], [0.16, 0.8], [0.84, 0.8]].forEach(function (Ib) { var Jb = yb + db * Ib[0], Kb = zb + eb * Ib[1]; if (v(Hb, Jb, Kb) && w(Hb, Jb, Kb) > 0.02) Ca(sb, Jb, Kb, Eb, 0.013, q(Cb, 0.28)); });
});
}
}
if (rb) Aa(ab, qb);
Ba(ab, rb ? bb.esp * 0.45 : Math.max(0.001, bb.esp - Math.max(0.0015, Math.min(0.006, fb * 0.4)) - vb * 1.6), 0.92);
};
function Ca(ab, bb, cb, db, eb, fb) { var gb = 12, hb, ib = ab.v(bb, cb, db + 0.0006, 0, 0, 1, 0, 0, fb, 1), jb = []; for (hb = 0; hb < gb; hb++) jb.push(ab.v(bb + eb * Math.cos(2 * b * hb / gb), cb + eb * Math.sin(2 * b * hb / gb), db + 0.0006, 0, 0, 1, 0, 0, fb, 1.6)); for (hb = 0; hb < gb; hb++) ab.tri(ib, jb[hb], jb[(hb + 1) % gb]); }
ya.hex = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.larg + bb.junta, eb = bb.larg / Math.sqrt(3), fb = db * Math.sqrt(3) / 2, gb, hb, ib = ab.m("peca", bb.slug), jb = cb.area / (db * fb), kb = jb * 26 > d ? 0 : e(bb.chanfro, 0);
for (gb = 0; gb * fb < cb.y1 - cb.y0 + eb; gb++) for (hb = 0; hb * db < cb.u1 - cb.u0 + db; hb++) {
var lb = cb.u0 + hb * db - (gb & 1 ? db / 2 : 0), mb = cb.y0 + gb * fb, nb = [], ob, pb = gb * 4099 + hb * 131 + 17;
for (ob = 0; ob < 6; ob++) nb.push([lb + eb * Math.cos(b / 6 + ob * b / 3), mb + eb * Math.sin(b / 6 + ob * b / 3)]);
var qb = Q(nb, cb); if (!qb.length) continue;
ab.pecas++; var rb = ab.T.de(pb), sb = ta(bb, ab.sem, pb, false);
qb.forEach(function (tb) { ab.cont.push(tb); Y(ib, cb, tb, 0, bb.esp, kb, kb * 0.8, rb, sb, { kt: 0.8, kb: 0.5 }); });
}
Ba(ab, Math.max(0.001, bb.esp - Math.max(0.0015, bb.junta * 0.5)), 0.92);
};
ya.filete = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.larg, eb = bb.alt, fb = cb.area / (db * eb), gb = 0, hb = cb.y0, ib = ab.m("peca", bb.slug), jb = oa(bb.slug), kb = jb ? jb.m : 1;
var lb = (ab.op && ab.op.quinasX) || [], mb = (ab.op && ab.op.semQ) || ab.sem, nb = lb.length ? sa(bb, mb) : null;
function ob(zb, Ab) { return lb.some(function (Bb) { return Bb[1] > 0 ? Ab > Bb[0] - 0.004 : zb < Bb[0] + 0.004; }); }
if (fb * 13 > d) db *= Math.min(2.9, fb * 13 / d);
while (hb < cb.y1 - 1e-4 && gb < 4000) {
var pb = g(eb * 0.6, eb * 1.5, l(mb, gb, 1, 61)); if (cb.y1 - hb - pb < eb * 0.45) pb = cb.y1 - hb;
var qb = cb.u0 - db * 0.9 * l(ab.sem, gb, 2, 61), rb = 0;
while (qb < cb.u1 - 1e-4) {
var sb = db * g(0.35, 1.7, l(ab.sem, gb, rb, 62)), tb = nb && ob(qb, qb + sb), ub = tb ? mb : ab.sem, vb = tb ? 977 : rb, wb = gb * 4099 + vb * 131 + 17, xb = pb > eb * 1.02 && l(ub, gb, vb, 63) < 0.34, yb = g(0.38, 0.62, l(ub, gb, vb, 64));
(xb ? [[hb, hb + pb * yb], [hb + pb * yb, hb + pb]] : [[hb, hb + pb]]).forEach(function (zb, Ab) {
var Bb = wb + Ab * 7, Cb = 0.0007, Db = Q(wa(qb + Cb, zb[0] + Cb, qb + sb - Cb, zb[1] - Cb), cb); if (!Db.length) return;
ab.pecas++;
var Eb = bb.esp * g(0.42, 1, l(Bb, 1, 7, 1)), Fb = zb[1] - zb[0], Gb = tb ? 0 : (l(Bb, 1, 7, 2) - 0.5) * 0.012 / sb, Hb = (l(Bb, 1, 7, 3) - 0.5) * 0.14, Ib = qb + sb / 2, Jb = (zb[0] + zb[1]) / 2, Kb = tb ? nb.de(Bb) : ab.T.de(Bb), Lb = V(kb, 1, l(Bb, 1, 7, 9) < 0.5 ? 0 : b, l(Bb, 1, 7, 4), l(Bb, 1, 7, 5));
function Mb(Nb, Ob) { return Math.max(0.006, Eb + Gb * (Nb - Ib) + Hb * (Ob - Jb)); }
Db.forEach(function (Nb) {
ab.cont.push(Nb); var Ob = s(Nb), Pb = t(Nb), Qb = Ob[0] + (l(Bb, 1, 7, 6) - 0.5) * 0.5 * (Pb[2] - Pb[0]), Rb = Ob[1] + (l(Bb, 1, 7, 7) - 0.5) * 0.4 * (Pb[3] - Pb[1]);
va(ib, Nb, Mb, [Qb, Rb], Mb(Qb, Rb) + g(0.0005, 0.0035, l(Bb, 1, 7, 8)), Kb, Lb, 0.86);
Nb.forEach(function (Sb, Tb) { var Ub = Nb[(Tb + 1) % Nb.length]; W(ib, Sb, Ub, Mb(Sb[0], Sb[1]), Mb(Ub[0], Ub[1]), 0, Kb, Lb, 0.72, 0.2); });
});
});
qb += sb; rb++;
}
hb += pb; gb++;
}
Ba(ab, 0.004, 0.6);
};
ya.ripado = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.sentido !== "h", eb = db ? cb.u0 : cb.y0, fb = db ? cb.u1 - cb.u0 : cb.y1 - cb.y0, gb = bb.larg, hb = bb.junta, ib = gb + hb, jb = Math.min(e(bb.base, 0.006), bb.esp * 0.7), kb = ab.m("peca", bb.slug), lb, mb, nb = bb.perfil === "cana";
var ob = hb > 0 ? Math.max(1, Math.floor((fb + hb + 1e-6) / ib)) : Math.max(1, Math.ceil(fb / ib - 1e-6)), pb = eb + (fb - (ob * ib - hb)) / 2;
if (bb.corJunta) Ba(ab, jb, 0.95);
else Z(kb, cb, jb, ab.T.de(1), ta(bb, ab.sem, 1, db), { k: 0.5, kt: 0.8, kb: 0.7 });
for (lb = 0; lb < ob; lb++) {
var qb = pb + lb * ib, rb = lb * 131 + 17, sb = ab.T.de(rb), tb = ta(bb, ab.sem, rb, db), ub;
ab.pecas++;
if (!nb) {
ub = Q(db ? wa(qb, cb.y0 - 1, qb + gb, cb.y1 + 1) : wa(cb.u0 - 1, qb, cb.u1 + 1, qb + gb), cb);
ub.forEach(function (Cb) { ab.cont.push(Cb); Y(kb, cb, Cb, jb - 0.0005, bb.esp, Math.min(0.0018, gb * 0.1), Math.min(0.0018, bb.esp * 0.1), sb, tb, { kt: 0.86, kb: 0.4 }); });
continue;
}
Q(db ? wa(qb, cb.y0 - 1, qb + gb, cb.y1 + 1) : wa(cb.u0 - 1, qb, cb.u1 + 1, qb + gb), cb).forEach(function (Cb) { ab.cont.push(Cb); });
var vb = 8;
for (mb = 0; mb < vb; mb++) {
var wb = b * mb / vb, xb = b * (mb + 1) / vb, yb = qb + gb * (1 - Math.cos(wb)) / 2, zb = qb + gb * (1 - Math.cos(xb)) / 2, Ab = jb + (bb.esp - jb) * Math.sin(wb), Bb = jb + (bb.esp - jb) * Math.sin(xb);
ub = Q(db ? wa(yb, cb.y0 - 1, zb, cb.y1 + 1) : wa(cb.u0 - 1, yb, cb.u1 + 1, zb), cb);
(function (Cb, Db, Eb, Fb, Gb, Hb, Ib) {
function Jb(Lb, Mb) { return Eb + ((db ? Lb : Mb) - Cb) / (Db - Cb) * (Fb - Eb); }
function Kb(Lb, Mb) { var Nb = f(((db ? Lb : Mb) - Gb) / (gb / 2), -1, 1), Ob = Math.sqrt(1 - Nb * Nb), Pb = Nb / (gb / 2), Qb = Ob / (bb.esp - jb), Rb = Math.sqrt(Pb * Pb + Qb * Qb) || 1; return db ? [Pb / Rb, 0, Qb / Rb] : [0, Pb / Rb, Qb / Rb]; }
ub.forEach(function (Lb) {
ua(kb, Lb, Jb, Kb, Ib, Hb, function (Mb, Nb) { return g(0.55, 1, h(0, 0.5, (Jb(Mb, Nb) - jb) / (bb.esp - jb))); });
Lb.forEach(function (Mb, Nb) { var Ob = Lb[(Nb + 1) % Lb.length]; if (T(cb, Mb, Ob)) W(kb, Mb, Ob, Jb(Mb[0], Mb[1]), Jb(Ob[0], Ob[1]), 0, Ib, Hb, 0.9, 0.7); });
});
})(yb, zb, Ab, Bb, qb + gb / 2, tb, sb);
}
}
};
ya.tabuas = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.sentido !== "h", eb = db ? cb.u0 : cb.y0, fb = db ? cb.u1 - cb.u0 : cb.y1 - cb.y0, gb = bb.larg, hb = gb + bb.junta, ib = ab.m("peca", bb.slug), jb, kb = e(bb.comp, 0), lb = db ? cb.y0 : cb.u0, mb = db ? cb.y1 : cb.u1;
for (jb = 0; jb * hb < fb - 1e-6; jb++) {
var nb = eb + jb * hb, ob = [[lb - 1, mb + 1]];
if (kb > 0 && mb - lb > kb * 1.05) { ob = []; var pb = lb - kb * g(0.1, 0.9, l(ab.sem, jb, 4, 65)); while (pb < mb) { ob.push([pb, pb + kb - 0.002]); pb += kb; } }
ob.forEach(function (qb, rb) {
var sb = jb * 131 + rb * 7 + 17, tb = Q(db ? wa(nb, qb[0], nb + gb, qb[1]) : wa(qb[0], nb, qb[1], nb + gb), cb); if (!tb.length) return;
ab.pecas++; var ub = ab.T.de(sb), vb = ta(bb, ab.sem, sb, db);
tb.forEach(function (wb) { ab.cont.push(wb); Y(ib, cb, wb, 0, bb.esp, e(bb.chanfro, 0), e(bb.chanfro, 0) * 0.9, ub, vb, { kt: 0.75, kb: 0.3, kc: 0.8 }); });
});
}
if (bb.junta > 0) Ba(ab, e(bb.base, Math.max(0.002, bb.esp - 0.006)), 0.8);
};
ya.siding = function (ab) {
var bb = ab.r, cb = ab.R, db = bb.larg, eb = cb.y1 - cb.y0, fb = ab.m("peca", bb.slug), gb, hb = 3;
for (gb = 0; gb * db < eb - 1e-6; gb++) (function (ib, jb) {
var kb = cb.u0 - hb * g(0.05, 0.95, l(ab.sem, jb, 5, 66)), lb = 0, mb = -bb.esp * 0.62 / db;
function nb(rb, sb) { return bb.esp + mb * (sb - ib); }
while (kb < cb.u1) {
var ob = jb * 131 + lb * 7 + 17, pb = ab.T.de(ob), qb = ta(bb, ab.sem, ob, false);
Q(wa(kb, ib, kb + hb - 0.0015, ib + db), cb).forEach(function (rb) {
ab.cont.push(rb); ab.pecas++;
X(fb, rb, nb, 0, mb, pb, qb, 1);
rb.forEach(function (sb, tb) { var ub = rb[(tb + 1) % rb.length], vb = T(cb, sb, ub), wb = Math.abs(sb[1] - ib) < 1e-6 && Math.abs(ub[1] - ib) < 1e-6; if (vb || wb) W(fb, sb, ub, nb(sb[0], sb[1]), nb(ub[0], ub[1]), 0, pb, qb, wb ? 0.55 : 0.85, wb ? 0.3 : 0.7); });
});
kb += hb; lb++;
}
})(cb.y0 + gb * db, gb);
};
ya.pele = function (ab) { Z(ab.m("peca", ""), ab.R, ab.r.esp, [1, 1, 1], function (bb, cb) { return [bb, cb]; }, { k: 1, kt: 1, kb: 1 }); ab.pecas = 1; };
ya.relevo = function (ab) {
var bb = ab.r, cb = ab.R, db = ab.m("peca", bb.slug), eb = ab.T.de(1), fb = ta(bb, ab.sem, 1, false), gb = bb.larg, hb = bb.alt, ib = bb.esp, jb, kb;
eb = q(eb, 1 / (1 - 0.035 + 0.07 * l(ab.sem, 1, 3, 4)));
function lb(Fb, Gb, Hb) {
var Ib = (Gb[1] - Fb[1]) * (Hb[2] - Fb[2]) - (Gb[2] - Fb[2]) * (Hb[1] - Fb[1]), Jb = (Gb[2] - Fb[2]) * (Hb[0] - Fb[0]) - (Gb[0] - Fb[0]) * (Hb[2] - Fb[2]), Kb = (Gb[0] - Fb[0]) * (Hb[1] - Fb[1]) - (Gb[1] - Fb[1]) * (Hb[0] - Fb[0]); if (Math.abs(Kb) < 1e-12) return;
var Lb = -Ib / Kb, Mb = -Jb / Kb; function Nb(Ob, Pb) { return Fb[2] + Lb * (Ob - Fb[0]) + Mb * (Pb - Fb[1]); }
Q(Kb > 0 ? [[Fb[0], Fb[1]], [Gb[0], Gb[1]], [Hb[0], Hb[1]]] : [[Fb[0], Fb[1]], [Hb[0], Hb[1]], [Gb[0], Gb[1]]], cb).forEach(function (Ob) { X(db, Ob, Nb, Lb, Mb, eb, fb, 1); Ob.forEach(function (Pb, Qb) { var Rb = Ob[(Qb + 1) % Ob.length]; if (T(cb, Pb, Rb)) W(db, Pb, Rb, Nb(Pb[0], Pb[1]), Nb(Rb[0], Rb[1]), 0, eb, fb, 0.95, 0.85); }); });
}
if (bb.desenho === "ondas") {
var mb = Math.ceil((cb.u1 - cb.u0) / gb * 10), nb = Math.max(1, Math.ceil((cb.y1 - cb.y0) / hb * 8)), ob = mb * nb * 2; if (ob > d) { nb = Math.max(1, Math.floor(nb * d / ob)); }
var pb = (cb.u1 - cb.u0) / mb, qb = (cb.y1 - cb.y0) / nb, rb = function (Fb, Gb) { return ib * (0.3 + 0.35 * (1 + Math.cos(2 * b * ((Fb - cb.u0) / gb + 0.32 * Math.sin(2 * b * (Gb - cb.y0) / hb))))); };
var sb = function (Fb, Gb) { var Hb = (rb(Fb + 1e-4, Gb) - rb(Fb - 1e-4, Gb)) / 2e-4, Ib = (rb(Fb, Gb + 1e-4) - rb(Fb, Gb - 1e-4)) / 2e-4, Jb = Math.sqrt(Hb * Hb + Ib * Ib + 1); return [-Hb / Jb, -Ib / Jb, 1 / Jb]; };
for (jb = 0; jb < mb; jb++) for (kb = 0; kb < nb; kb++) Q(wa(cb.u0 + jb * pb, cb.y0 + kb * qb, cb.u0 + (jb + 1) * pb, cb.y0 + (kb + 1) * qb), cb).forEach(function (Fb) {
ua(db, Fb, rb, sb, eb, fb, function (Gb, Hb) { return g(0.86, 1, rb(Gb, Hb) / ib); });
Fb.forEach(function (Gb, Hb) { var Ib = Fb[(Hb + 1) % Fb.length]; if (T(cb, Gb, Ib)) W(db, Gb, Ib, rb(Gb[0], Gb[1]), rb(Ib[0], Ib[1]), 0, eb, fb, 0.95, 0.85); });
});
for (jb = 0; jb * gb < cb.u1 - cb.u0; jb++) Q(wa(cb.u0 + jb * gb, cb.y0 - 1, cb.u0 + (jb + 1) * gb, cb.y1 + 1), cb).forEach(function (Fb) { ab.cont.push(Fb); });
ab.pecas = Math.ceil(cb.area / 0.25); return;
}
if (bb.desenho === "boiserie") { Da(ab, db, eb, fb); return; }
for (jb = 0; jb * gb < cb.u1 - cb.u0 - 1e-6; jb++) for (kb = 0; kb * hb < cb.y1 - cb.y0 - 1e-6; kb++) {
var tb = cb.u0 + jb * gb, ub = cb.y0 + kb * hb, vb = ib * 0.25, wb;
wb = Q(wa(tb, ub, tb + gb, ub + hb), cb); if (!wb.length) continue;
ab.pecas++; wb.forEach(function (Fb) { ab.cont.push(Fb); });
if (bb.desenho === "trancado") {
var xb = (jb + kb) & 1 ? (ib - vb) / gb : 0, yb = (jb + kb) & 1 ? 0 : (vb - ib) / hb, zb = (jb + kb) & 1 ? vb : ib;
(function (Fb, Gb, Hb, Ib, Jb) { function Kb(Lb, Mb) { return Jb + Hb * (Lb - Fb) + Ib * (Mb - Gb); } wb.forEach(function (Lb) { X(db, Lb, Kb, Hb, Ib, eb, fb, 1); Lb.forEach(function (Mb, Nb) { var Ob = Lb[(Nb + 1) % Lb.length]; W(db, Mb, Ob, Kb(Mb[0], Mb[1]), Kb(Ob[0], Ob[1]), 0, eb, fb, 0.8, 0.55); }); }); })(tb, ub, xb, yb, zb);
} else {
var Ab = [tb + gb / 2, ub + hb / 2, ib], Bb = [tb, ub, vb], Cb = [tb + gb, ub, vb], Db = [tb + gb, ub + hb, vb], Eb = [tb, ub + hb, vb];
lb(Bb, Cb, Ab); lb(Cb, Db, Ab); lb(Db, Eb, Ab); lb(Eb, Bb, Ab);
}
}
};
function Da(ab, bb, cb, db) {
var eb = ab.r, fb = ab.R, gb = Math.max(0.04, eb.junta || 0.12), hb = fb.u1 - fb.u0, ib = fb.y1 - fb.y0, jb = Math.max(1, Math.round((hb - gb) / (eb.larg + gb))), kb = (hb - (jb + 1) * gb) / jb, lb = eb.alt, mb = ib > lb + 0.6 ? [[fb.y0 + gb, fb.y0 + lb - gb * 0.6], [fb.y0 + lb + gb * 0.6, fb.y1 - gb]] : [[fb.y0 + gb, fb.y1 - gb]], nb = [[0, 0.1], [0.008, 1], [0.020, 0.72], [0.030, 0.1]], ob = 0.003;
Z(bb, fb, ob, cb, db, { k: 1, kt: 0.95, kb: 0.9 });
function pb(ub, vb, wb, xb, yb, zb) {
var Ab = [ub, vb, xb, wb], Bb = vb[0] - ub[0], Cb = vb[1] - ub[1], Db = Math.sqrt(Bb * Bb + Cb * Cb) || 1, Eb = -Cb / Db, Fb = Bb / Db, Gb = (wb[0] - ub[0]) * Eb + (wb[1] - ub[1]) * Fb, Hb = (zb - yb) / Gb;
Q(Ab, fb).forEach(function (Ib) { X(bb, Ib, function (Jb, Kb) { return yb + Hb * ((Jb - ub[0]) * Eb + (Kb - ub[1]) * Fb); }, Hb * Eb, Hb * Fb, cb, db, 1); });
}
function qb(ub, vb, wb, xb) {
if (wb - ub < 0.16 || xb - vb < 0.16) return;
var yb, zb; ab.pecas++;
for (yb = 0; yb + 1 < nb.length; yb++) {
var Ab = nb[yb], Bb = nb[yb + 1], Cb = wa(ub + Ab[0], vb + Ab[0], wb - Ab[0], xb - Ab[0]), Db = wa(ub + Bb[0], vb + Bb[0], wb - Bb[0], xb - Bb[0]);
for (zb = 0; zb < 4; zb++) pb(Cb[zb], Cb[(zb + 1) % 4], Db[zb], Db[(zb + 1) % 4], ob + (eb.esp - ob) * Ab[1], ob + (eb.esp - ob) * Bb[1]);
}
ab.cont.push(wa(ub, vb, wb, xb)); ab.cont.push(wa(ub + 0.03, vb + 0.03, wb - 0.03, xb - 0.03));
}
var rb;
for (rb = 0; rb < jb; rb++) mb.forEach(function (ub) {
var vb = [fb.u0 + gb + rb * (kb + gb), ub[0], 0, ub[1]], wb = true; vb[2] = vb[0] + kb;
fb.furos.forEach(function (xb) {
var yb = xb.bb, zb = gb * 0.6; if (!wb || vb[2] <= yb[0] - zb || vb[0] >= yb[2] + zb || vb[3] <= yb[1] - zb || vb[1] >= yb[3] + zb) return;
var Ab = [[vb[0], vb[1], yb[0] - zb, vb[3]], [yb[2] + zb, vb[1], vb[2], vb[3]], [vb[0], vb[1], vb[2], yb[1] - zb], [vb[0], yb[3] + zb, vb[2], vb[3]]], Bb = null, Cb = 0;
Ab.forEach(function (Db) { var Eb = Db[2] - Db[0], Fb = Db[3] - Db[1], Gb = Eb > 0.16 && Fb > 0.16 ? Eb * Fb : 0; if (Gb > Cb) { Cb = Gb; Bb = Db; } });
if (Bb) vb = Bb; else wb = false;
});
if (wb) qb(vb[0], vb[1], vb[2], vb[3]);
});
if (mb.length > 1) {
var sb = fb.y0 + lb, tb = 0.035;
Q(wa(fb.u0 - 1, sb - tb, fb.u1 + 1, sb + tb), fb).forEach(function (ub) { ab.cont.push(ub); Y(bb, fb, ub, 0, eb.esp * 1.15, 0.008, 0.008, cb, db, { kt: 0.9, kb: 0.8 }); });
}
}
var Ea = {
oval: { p: [[0, 0, 0], [0.5, 0.42, -1], [0, 1, 0], [-0.5, 0.42, -1]], t: [[0, 1, 2], [0, 2, 3]] },
hera: { p: [[-0.22, 0.18, 0], [0.22, 0.18, 0], [0, 1, 0], [0, 0, 0], [0.56, 0.30, -1], [0.10, 0.58, 0], [-0.10, 0.58, 0], [-0.56, 0.30, -1]], t: [[0, 1, 2], [3, 4, 5], [3, 6, 7]] },
coracao: { p: [[0, 0.10, 0], [0.40, 0, -0.6], [0.50, 0.34, -1], [0, 1, 0], [-0.50, 0.34, -1], [-0.40, 0, -0.6]], t: [[0, 1, 2], [0, 2, 3], [0, 3, 4], [0, 4, 5]] },
tira: { p: [[-0.5, 0, 0], [0.5, 0, 0], [0.42, 0.5, 0], [-0.42, 0.5, 0], [0, 1, 0]], t: [[0, 1, 2], [0, 2, 3], [3, 2, 4]] },
lamina: { p: [[-0.5, 0, 0], [0.5, 0, 0], [0, 1, 0]], t: [[0, 1, 2]] }
};
function Fa(ab, bb, cb, db, eb, fb, gb, hb, ib, jb, kb) {
var lb = Ea[gb], mb = [db[1] * cb[2] - db[2] * cb[1], db[2] * cb[0] - db[0] * cb[2], db[0] * cb[1] - db[1] * cb[0]], nb = [], ob, pb; if (mb[2] < 0) mb = [-mb[0], -mb[1], -mb[2]];
for (ob = 0; ob < lb.p.length; ob++) { var qb = lb.p[ob], rb = qb[1] * eb, sb = qb[0] * fb, tb = qb[2] * fb * 0.16; nb.push([bb[0] + cb[0] * rb + db[0] * sb + mb[0] * tb, bb[1] + cb[1] * rb + db[1] * sb + mb[1] * tb - (kb || 0) * qb[1] * qb[1] * eb, Math.max(0.002, bb[2] + cb[2] * rb + db[2] * sb + mb[2] * tb - (kb || 0) * 0.25 * qb[1] * qb[1] * eb), g(ib, jb, qb[1])]); }
for (ob = 0; ob < lb.t.length; ob++) {
var ub = nb[lb.t[ob][0]], vb = nb[lb.t[ob][1]], wb = nb[lb.t[ob][2]], xb = (vb[1] - ub[1]) * (wb[2] - ub[2]) - (vb[2] - ub[2]) * (wb[1] - ub[1]), yb = (vb[2] - ub[2]) * (wb[0] - ub[0]) - (vb[0] - ub[0]) * (wb[2] - ub[2]), zb = (vb[0] - ub[0]) * (wb[1] - ub[1]) - (vb[1] - ub[1]) * (wb[0] - ub[0]), Ab = Math.sqrt(xb * xb + yb * yb + zb * zb); if (Ab < 1e-14) continue;
if (zb < 0) { pb = vb; vb = wb; wb = pb; xb = -xb; yb = -yb; zb = -zb; }
xb = xb / Ab * 0.6; yb = yb / Ab * 0.6 + 0.14; zb = zb / Ab * 0.6 + 0.4; Ab = Math.sqrt(xb * xb + yb * yb + zb * zb) || 1;
ab.tri(ab.v(ub[0], ub[1], ub[2], xb / Ab, yb / Ab, zb / Ab, 0, 0, hb, ub[3]), ab.v(vb[0], vb[1], vb[2], xb / Ab, yb / Ab, zb / Ab, 0, 0, hb, vb[3]), ab.v(wb[0], wb[1], wb[2], xb / Ab, yb / Ab, zb / Ab, 0, 0, hb, wb[3]));
}
}
var Ga = {
samambaia: { d: 300, f: "tira", c: [0.18, 0.30], l: 0.15, pal: "folhaclara", ab: 0.75, q: 0.75, tri: 3 },
jiboia: { d: 380, f: "coracao", c: [0.08, 0.13], l: 0.85, pal: "folhaclara", ab: 0.45, q: 0, tri: 4 },
clorofito: { d: 520, f: "tira", c: [0.16, 0.26], l: 0.085, pal: "folhaclara", ab: 0.8, q: 0.8, tri: 3 },
peperomia: { d: 560, f: "coracao", c: [0.045, 0.065], l: 0.95, pal: "folhaescura", ab: 0.5, q: 0, tri: 4 },
lambari: { d: 480, f: "oval", c: [0.06, 0.095], l: 0.42, pal: "roxa", ab: 0.5, q: 0.1, tri: 2 },
lirio: { d: 210, f: "coracao", c: [0.13, 0.20], l: 0.5, pal: "folhaescura", ab: 0.6, q: 0.25, tri: 4, flor: "#eceae2", pf: 0.10 },
hera: { d: 430, f: "hera", c: [0.055, 0.085], l: 1.05, pal: "folhaescura", ab: 0.35, q: 0, tri: 3 }
};
fa.roxa = ["#6d3f6b", "#7f4a78", "#57315a", "#8a5a83"];
ya.folhas = function (ab) {
var bb = ab.r, cb = ab.R, db = ab.sem, eb = ab.m("folha", ""), fb = bb.esp, gb = bb.planta, hb, ib, jb = !!ab.op.deitado, kb = Math.min(0.012, fb * 0.4), lb = p(bb.corJunta || "#22301a");
function mb(Jb) { return (bb.cor && Jb !== "primavera" && Jb !== "roxa" ? [p(bb.cor), q(p(bb.cor), 0.82), q(p(bb.cor), 1.15)] : fa[Jb].map(p)); }
function nb(Jb, Kb, Lb) { return Jb[Math.floor(l(Kb, 21, Lb || 0, 5) * Jb.length)]; }
function ob(Jb, Kb, Lb, Mb) {
var Nb = (Mb || cb.area) * Jb * Kb, Ob = d, Pb = Nb > Ob ? Nb / Ob : 1, Qb = Math.sqrt(Pb / Jb), Rb = Math.min(2.2, Math.sqrt(Pb)), Sb = Math.ceil((cb.u1 - cb.u0) / Qb), Tb = Math.ceil((cb.y1 - cb.y0) / Qb), Ub, Vb;
for (Vb = 0; Vb < Tb; Vb++) for (Ub = 0; Ub < Sb; Ub++) { var Wb = cb.u0 + (Ub + l(db, Ub, Vb, 71)) * Qb, Xb = cb.y0 + (Vb + l(db, Ub, Vb, 72)) * Qb; if (S(cb, Wb, Xb)) { Lb(Wb, Xb, (Ub * 7919 + Vb * 104729 + db) | 0, Rb); ab.pecas++; } }
}
function pb(Jb, Kb) { var Lb = Math.sqrt(1 - Kb * Kb); return [Math.cos(Jb) * Lb, Math.sin(Jb) * Lb, Kb]; }
function qb(Jb, Kb) { var Lb = [-Jb[1], Jb[0], 0], Mb = Math.sqrt(Lb[0] * Lb[0] + Lb[1] * Lb[1]) || 1, Nb = (l(Kb, 22, 0, 1) - 0.5) * 0.9; Lb = [Lb[0] / Mb, Lb[1] / Mb, Nb]; Mb = Math.sqrt(Lb[0] * Lb[0] + Lb[1] * Lb[1] + Lb[2] * Lb[2]); return [Lb[0] / Mb, Lb[1] / Mb, Lb[2] / Mb]; }
function rb(Jb, Kb, Lb, Mb) { var Nb; for (Nb = 0; Nb < 3; Nb++) { var Ob = Jb + Lb[0] * Mb, Pb = Kb + Lb[1] * Mb, Qb, Rb = Pb < cb.y0 - 0.01; for (Qb = 0; Qb < cb.furos.length && !Rb; Qb++) if (Ob > cb.furos[Qb].bb[0] && Ob < cb.furos[Qb].bb[2] && Pb > cb.furos[Qb].bb[1] && Pb < cb.furos[Qb].bb[3]) Rb = true; if (!Rb) return Mb; Mb *= 0.6; } return 0; }
if (gb === "grama") {
Z(ab.m("fundo", "grama"), cb, kb, q([1, 1, 1], 0.62), V(2, 1, 0, 0, 0), { k: 1 });
var sb = mb("folha").concat(mb("folhaclara"));
ob(1500, 1, function (Jb, Kb, Lb, Mb) { var Nb = pb(2 * b * l(Lb, 1, 0, 1), g(0.62, 0.97, l(Lb, 1, 0, 2))), Ob = [Math.cos(Lb), Math.sin(Lb), 0]; Fa(eb, [Jb, Kb, kb * 0.6], Nb, Ob, (fb - kb * 0.6) * g(0.75, 1.1, l(Lb, 1, 0, 3)) * Math.min(1.3, Mb), 0.011 * Mb, "lamina", nb(sb, Lb), 0.5, 1.12, jb ? 0 : 0.18); });
Ha(ab, 0.5); return;
}
if (gb === "buxo") {
var tb = mb("buxo"), ub = fb * 0.86;
Z(ab.m("fundo", "grama"), cb, ub, q([1, 1, 1], 0.4), V(1.3, 1, 0, 0, 0), { k: 1, kt: 0.9, kb: 0.8 });
var vb = cb.y1, wb = (cb.u1 - cb.u0) * fb, xb = (cb.y1 - cb.y0) * fb * 2;
ob(2100, 2, function (Jb, Kb, Lb, Mb) { var Nb = ub + (fb - ub) * g(0.1, 1, 0.5 + 0.5 * n(db + 3, Jb * 2.6, Kb * 2.6)) * l(Lb, 1, 0, 4), Ob = pb(2 * b * l(Lb, 1, 0, 1), g(0.1, 0.8, l(Lb, 1, 0, 2))); Fa(eb, [Jb, Kb, Nb], Ob, qb(Ob, Lb), bb.larg * g(0.8, 1.3, l(Lb, 1, 0, 3)) * Mb, bb.larg * 0.62 * Mb, "oval", nb(tb, Lb), 0.6, 1.15, 0); }, cb.area + wb + xb);
var yb = Math.sqrt(1 / Math.min(2100, d / 2 / Math.max(0.1, cb.area + wb + xb))), zb = function (Jb, Kb, Lb) {
var Mb = (Jb * 7907 + Kb * 104723 + db + Lb * 31) | 0, Nb = (Jb + l(Mb, 2, 0, 1)) * yb, Ob = (Kb + l(Mb, 2, 0, 2)) * yb, Pb = Lb === 0 ? cb.u0 + Nb : (Lb < 0 ? cb.u0 + 0.004 : cb.u1 - 0.004), Qb = Lb === 0 ? vb - 0.004 : cb.y0 + Nb;
if (Ob > fb || !S(cb, Pb, Qb)) return;
var Rb = 2 * b * l(Mb, 2, 0, 3), Sb = 0.25 + 0.6 * l(Mb, 2, 0, 4), Tb = Lb === 0 ? [Math.cos(Rb) * 0.7, Sb, Math.sin(Rb) * 0.5] : [Lb * Sb, Math.cos(Rb) * 0.7, Math.sin(Rb) * 0.5], Ub = Math.sqrt(Tb[0] * Tb[0] + Tb[1] * Tb[1] + Tb[2] * Tb[2]);
Tb = [Tb[0] / Ub, Tb[1] / Ub, Tb[2] / Ub]; Fa(eb, [Pb, Qb, Ob], Tb, qb(Tb, Mb), bb.larg * 1.1, bb.larg * 0.62, "oval", nb(tb, Mb), 0.7, 1.15, 0);
};
for (hb = 0; hb * yb < cb.u1 - cb.u0; hb++) for (ib = 0; ib * yb < fb; ib++) zb(hb, ib, 0);
for (hb = 0; hb * yb < cb.y1 - cb.y0; hb++) for (ib = 0; ib * yb < fb; ib++) { zb(hb, ib, -1); zb(hb, ib, 1); }
Ha(ab, 0.4); return;
}
Z(ab.m("fundo", "grama"), cb, kb, q([1, 1, 1], gb === "unha" ? 0.42 : 0.26), V(2, 1, 0, 0, 0), { k: gb === "jardim" ? 1.5 : 1 });
if (gb === "unha") {
var Ab = mb(bb.pal || "folha");
ob(1250, 2, function (Jb, Kb, Lb, Mb) { var Nb = pb(-b / 2 + (l(Lb, 1, 0, 1) - 0.5) * 5, g(0.05, 0.45, l(Lb, 1, 0, 2))), Ob = l(Lb, 1, 0, 4), Pb = g(kb, fb * 0.86, Ob), Qb = rb(Jb, Kb, Nb, bb.larg * g(0.8, 1.35, l(Lb, 1, 0, 3)) * Mb); if (Qb) Fa(eb, [Jb, Kb, Pb], Nb, qb(Nb, Lb), Qb, Qb * 0.78, "oval", nb(Ab, Lb), g(0.5, 0.95, Ob), g(0.7, 1.15, Ob), 0); });
Ha(ab, 0.16); return;
}
if (gb === "primavera") {
var Bb = mb(bb.pal || "folha"), Cb = mb("primavera");
ob(780, 2, function (Jb, Kb, Lb, Mb) {
var Nb = 0.5 + 0.5 * n(db + 11, Jb * 2.1, Kb * 2.1), Ob = n(db + 23, Jb * 3.1, Kb * 3.1) + 0.35 * n(db + 29, Jb * 9, Kb * 9), Pb = l(Lb, 1, 0, 4), Qb = g(kb, fb * g(0.45, 0.95, Nb), Pb), Rb = Ob > 0.02 && Pb > 0.35, Sb = pb(-b / 2 + (l(Lb, 1, 0, 1) - 0.5) * 5.4, g(0.15, 0.75, l(Lb, 1, 0, 2))), Tb = rb(Jb, Kb, Sb, bb.larg * g(0.8, 1.3, l(Lb, 1, 0, 3)) * Mb * (Rb ? 0.72 : 1.15));
if (Tb) Fa(eb, [Jb, Kb, Qb], Sb, qb(Sb, Lb), Tb, Tb * (Rb ? 0.85 : 0.6), "oval", nb(Rb ? Cb : Bb, Lb), g(0.42, 0.92, Pb), g(0.62, 1.2, Pb), 0);
});
Ha(ab, 0.22); return;
}
var Db = gb === "hera" ? ["hera"] : ["samambaia", "jiboia", "clorofito", "peperomia", "lambari", "lirio", "hera", "samambaia", "jiboia"], Eb = Math.max(0.2, bb.larg), Fb = {}, Gb = 0, Hb = 0;
Db.forEach(function (Jb) { Gb = Math.max(Gb, Ga[Jb].d); Hb += Ga[Jb].d * Ga[Jb].tri / Db.length; });
function Ib(Jb, Kb) {
if (Db.length === 1) return Db[0];
Jb += 0.09 * n(db + 41, Jb * 7, Kb * 7); Kb += 0.09 * n(db + 43, Jb * 7, Kb * 7);
var Lb = Math.floor(Jb / Eb), Mb = Math.floor(Kb / Eb), Nb = Infinity, Ob = 0, Pb, Qb;
for (Pb = Lb - 1; Pb <= Lb + 1; Pb++) for (Qb = Mb - 1; Qb <= Mb + 1; Qb++) { var Rb = (Pb + 0.5 + (l(db, Pb, Qb, 73) - 0.5) * 0.9) * Eb, Sb = (Qb + 0.5 + (l(db, Pb, Qb, 74) - 0.5) * 0.9) * Eb, Tb = (Rb - Jb) * (Rb - Jb) + (Sb - Kb) * (Sb - Kb); if (Tb < Nb) { Nb = Tb; Ob = Math.floor(l(db, Pb, Qb, 75) * Db.length); } }
return Db[Ob];
}
ob(Gb, Hb / Gb, function (Jb, Kb, Lb, Mb) {
var Nb = Ib(Jb, Kb), Ob = Ga[Nb]; if (l(Lb, 1, 0, 9) > Ob.d / Gb) return;
var Pb = Fb[Nb] || (Fb[Nb] = mb(Ob.pal)), Qb = Ob.f !== "tira", Rb = l(Lb, 1, 0, 4), Sb = g(kb, fb * (Qb ? 0.72 : 0.4), Rb), Tb = gb === "hera" ? bb.larg / 0.07 : 1;
var Ub = Qb ? -b / 2 + (l(Lb, 1, 0, 1) - 0.5) * 2.5 : -b / 2 + (l(Lb, 1, 0, 1) - 0.5) * 5.2, Vb = pb(Ub, f(Ob.ab * g(0.6, 1.2, l(Lb, 1, 0, 2)), 0.05, 0.95)), Wb = rb(Jb, Kb, Vb, g(Ob.c[0], Ob.c[1], l(Lb, 1, 0, 3)) * Mb * Tb); if (!Wb) return;
Fa(eb, [Jb, Kb, Sb], Vb, qb(Vb, Lb), Wb, Wb * Ob.l, Ob.f, nb(Pb, Lb), g(0.4, 0.9, Rb), g(0.66, 1.18, Rb), jb ? 0 : Ob.q);
if (Ob.flor && l(Lb, 1, 0, 8) < Ob.pf) Fa(eb, [Jb, Kb, fb * 0.8], pb(b / 2 + (l(Lb, 1, 0, 7) - 0.5), 0.6), [1, 0, 0], 0.09, 0.06, "coracao", p(Ob.flor), 0.9, 1.05, 0);
});
Ha(ab, gb === "hera" ? 0.2 : 0.3);
};
function Ha(ab, bb) {
var cb = ab.R, db, eb, fb = Math.ceil((cb.u1 - cb.u0) / bb), gb = Math.ceil((cb.y1 - cb.y0) / bb); if (fb * gb > 4000) { bb *= Math.sqrt(fb * gb / 4000); fb = Math.ceil((cb.u1 - cb.u0) / bb); gb = Math.ceil((cb.y1 - cb.y0) / bb); }
ab.simbolo = true;
for (eb = 0; eb < gb; eb++) for (db = 0; db < fb; db++) { var hb = cb.u0 + (db + g(0.15, 0.85, l(ab.sem, db, eb, 81))) * bb, ib = cb.y0 + (eb + g(0.15, 0.85, l(ab.sem, db, eb, 82))) * bb, jb = 2 * b * l(ab.sem, db, eb, 83), kb = bb * 0.3, lb = kb * 0.32, mb = Math.cos(jb), nb = Math.sin(jb); if (!S(cb, hb, ib) || !S(cb, hb + mb * kb, ib + nb * kb)) continue; ab.cont.push([[hb, ib], [hb + mb * kb * 0.5 - nb * lb, ib + nb * kb * 0.5 + mb * lb], [hb + mb * kb, ib + nb * kb], [hb + mb * kb * 0.5 + nb * lb, ib + nb * kb * 0.5 - mb * lb]]); }
}
var Ia = { esp: [0.003, 0.8], junta: [0, 0.15], larg: [0.01, 3], alt: [0.008, 4], chanfro: [0, 0.03], base: [0.001, 0.2], comp: [0, 6], amarra: [0, 1] };
var Ja = ["tipo", "item", "esp", "junta", "larg", "alt", "semente", "cor", "corJunta", "sentido", "amarra", "pal", "feitio", "slug", "rug", "perfil", "desenho", "planta", "chanfro", "chanfroH", "base", "comp", "mancha", "solto", "varia", "ns", "furosPlaca", "irreg"];
var Ka = {}, La = {};
function Ma(ab) { ab = i(ab); return (ab.normalize ? ab.normalize("NFD").replace(/[̀-ͯ]/g, "") : ab).toLowerCase().replace(/\s+/g, " ").trim(); }
var Na = na.map(function (ab) { var bb = { id: ab[0], nome: ab[1], grupo: ab[2], sub: ab[3], rev: ab[4] }; bb.rev.item = ab[0]; Ka[ab[0]] = bb; La[Ma(ab[1])] = bb; return bb; });
function Oa(ab) { return !!ab && typeof ab === "object" && typeof ab.tipo === "string" && !!ya[ab.tipo]; }
function Pa(ab) {
var bb = Ka[ab && ab.item], cb = bb ? bb.rev : {}, db = {}, eb;
for (eb in cb) if (cb.hasOwnProperty(eb)) db[eb] = cb[eb];
for (eb in (ab || {})) if (ab.hasOwnProperty(eb) && ab[eb] != null && ab[eb] !== "") db[eb] = ab[eb];
for (eb in Ia) if (db[eb] != null) db[eb] = f(e(db[eb], e(cb[eb], Ia[eb][0])), Ia[eb][0], Ia[eb][1]);
db.esp = e(db.esp, 0.02); db.junta = e(db.junta, 0); db.larg = e(db.larg, 0.2); db.alt = e(db.alt, db.larg);
return db;
}
function Qa(ab, bb) {
var cb = typeof ab === "string" ? (Ka[ab] || La[Ma(ab)]) : ab; if (!cb) return null;
var db = {}, eb = bb || {}; Ja.forEach(function (fb) { var gb = eb[fb] != null && eb[fb] !== "" ? eb[fb] : cb.rev[fb]; if (gb != null && gb !== "") db[fb] = gb; });
db.item = cb.id; db.tipo = cb.rev.tipo; return db;
}
function Ra(ab) {
var bb = Ka[ab && ab.item]; if (!bb) return ab && Oa(ab) ? ab : null;
var cb = { item: bb.id, tipo: bb.rev.tipo, esp: Pa(ab).esp };
Ja.forEach(function (db) { if (db !== "item" && db !== "tipo" && db !== "esp" && ab[db] != null && ab[db] !== "" && ab[db] !== bb.rev[db]) cb[db] = ab[db]; });
return cb;
}
function Sa(ab, bb, cb) {
var db = Pa(bb); if (!Oa(db)) return null;
var eb = ab && ab.partes ? ab : P(ab.poli, ab.furos, ab.limites); if (!(eb.area > 1e-4)) return null;
cb = cb || {}; d = cb.teto ? f(e(cb.teto, c), 3000, 200000) : c;
var fb = { R: eb, r: db, sem: Math.abs(e(db.semente, e(cb.semente, 1)) | 0) || 1, op: cb, cont: [], pecas: 0, malhas: {} };
fb.m = function (ib, jb) { var kb = ib + "|" + (jb || ""); if (!fb.malhas[kb]) { var lb = ib === "peca"; fb.malhas[kb] = { papel: ib, slug: jb || "", rug: lb ? e(db.rug, 0.85) : (ib === "folha" ? e(db.rug, 0.7) : 0.95), met: lb ? e(db.met, 0) : 0, ns: lb ? e(db.ns, 1) : 0.6, dupla: ib === "folha", M: new U() }; } return fb.malhas[kb].M; };
fb.T = sa(db, fb.sem);
ya[db.tipo](fb);
var gb = [], hb = 0; Object.keys(fb.malhas).forEach(function (ib) { var jb = fb.malhas[ib]; if (jb.M.i.length) { hb += jb.M.i.length / 3; gb.push({ papel: jb.papel, slug: jb.slug, rug: jb.rug, met: jb.met, ns: jb.ns, dupla: jb.dupla, pos: jb.M.p, nor: jb.M.n, uv: jb.M.t, cor: jb.M.c, idx: jb.M.i }); } });
return { malhas: gb, contornos: fb.cont, simbolo: !!fb.simbolo, pecas: fb.pecas, tri: hb, esp: db.esp, area: eb.area, rev: db, regiao: eb };
}
var Ta = ["sentido", "Sentido", "op", [["v", "Em pé"], ["h", "Deitado"]]], Ua = ["corJunta", "Cor da junta", "cor"], Va = {
bruta: [["larg", "Tamanho médio", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], Ua],
poligonal: [["larg", "Tamanho médio", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], Ua],
filete: [["alt", "Altura do filete", "cm"], ["larg", "Comprimento", "cm"], ["esp", "Espessura", "cm"]],
fiadas: [["larg", "Comprimento", "cm"], ["alt", "Altura", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], ["amarra", "Amarração", "op", [["0", "Alinhada"], ["0.5", "Meia peça"], ["0.3333", "Um terço"]]], Ua],
hex: [["larg", "Tamanho", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], Ua],
ripado: [["larg", "Ripa", "cm"], ["junta", "Vão", "cm"], ["esp", "Profundidade", "cm"], Ta],
tabuas: [["larg", "Tábua", "cm"], ["junta", "Junta", "mm"], ["esp", "Espessura", "cm"], Ta],
siding: [["larg", "Tábua", "cm"], ["esp", "Espessura", "cm"]],
relevo: [["larg", "Largura do desenho", "cm"], ["alt", "Altura do desenho", "cm"], ["esp", "Relevo", "cm"]],
boiserie: [["larg", "Largura do quadro", "cm"], ["alt", "Altura do rodameio", "cm"], ["junta", "Entre quadros", "cm"], ["esp", "Relevo", "cm"]],
jardim: [["larg", "Canteiro", "cm"], ["esp", "Volume da folhagem", "cm"]],
folhas: [["esp", "Volume da folhagem", "cm"]]
}, Wa = { cm: 100, mm: 1000 };
function Xa(ab) {
var bb = Pa(ab), cb = bb.desenho === "boiserie" ? "boiserie" : (bb.planta === "jardim" ? "jardim" : bb.tipo), db = (Va[cb] || []).slice();
if (bb.cor && !bb.pal) db.push(["cor", "Cor", "cor"]);
return db.map(function (eb) {
var fb = { campo: eb[0], rotulo: eb[1], un: eb[2], valor: bb[eb[0]] }, gb = Wa[eb[2]], hb = Ia[eb[0]];
if (gb) { fb.valor = Math.round(e(bb[eb[0]], 0) * gb * 100) / 100; fb.min = hb[0] * gb; fb.max = hb[1] * gb; }
if (eb[3]) { fb.opcoes = eb[3]; fb.valor = eb[0] === "amarra" ? (bb.amarra > 0.4 ? "0.5" : (bb.amarra > 0.1 ? "0.3333" : "0")) : i(bb[eb[0]]); }
return fb;
});
}
function Ya(ab, bb, cb) {
var db = Xa(ab).filter(function (hb) { return hb.campo === bb; })[0], eb = {}, fb, gb = cb; if (!db) return null;
if (Wa[db.un]) { gb = e(i(cb).trim().replace(",", "."), NaN); if (!isFinite(gb) || gb < db.min - 1e-9 || gb > db.max + 1e-9 || (gb === 0 && db.min > 0)) return null; gb = Math.round(gb / Wa[db.un] * 1e5) / 1e5; }
else if (db.un === "cor") { if (!/^#[0-9a-f]{6}$/i.test(i(cb))) return null; }
else if (!db.opcoes.some(function (hb) { return hb[0] === i(cb); })) return null; else if (bb === "amarra") gb = Number(cb);
for (fb in ab) if (ab.hasOwnProperty(fb)) eb[fb] = ab[fb];
eb[bb] = gb; return eb;
}
function Za(ab) { var bb = Pa(ab); return bb.tipo !== "relevo" && !!(bb.pal || bb.slug || bb.tipo === "folhas"); }
var _a = [{ id: ha, rotulo: "Pedras naturais com volume" }, { id: ia, rotulo: "Ripado e madeira com volume" }, { id: ja, rotulo: "Tijolinho e cerâmica com volume" }, { id: ka, rotulo: "Placas e gesso 3D" }, { id: la, rotulo: "Grama e plantas de muro" }];
var $a = {
TETO: c, FEITIO: $, PAL: fa, GRUPOS: _a, ITENS: Na, CAMPOS: Ja, LIMITE: Ia, TIPOS: Object.keys(ya),
porId: function (ab) { return Ka[ab] || null; }, porNome: function (ab) { return La[Ma(ab)] || null; },
valido: Oa, receita: Pa, revDe: Qa, compacta: Ra, ajustes: Xa, comAjuste: Ya, embaralha: Za, regiao: P, pedacos: L, gerar: Sa, semDe: m, lin: p, mediaLin: pa, corMedia: ra,
_g: { sorte: l, ruido: n, area: r, centro: s, corta: x, encolher: A, recuar: B, convexas: F, regiao: P, recortar: Q, naBorda: T, delaunay: _, partBruta: da, partPoligonal: ea, Malha: U, pedra: ba, placa: Y, fundo: Z, uvDe: V, lin: p, vezes: q, semDe: m, pontoNaRegiao: S, face: X, lateral: W, dentro: v }
};
if (typeof module !== "undefined" && module.exports) module.exports = $a;
a.BimRevest = $a;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
