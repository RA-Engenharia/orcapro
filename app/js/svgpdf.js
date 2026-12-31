/*RA:f4b28586e402fad6869c584b7ca91083:70e95c7cd21190dca456f29434e12f53*/
(function (a) {
"use strict";
var b = 72 / 25.4;
function c(C) { return C == null ? "" : String(C); }
function d(C, D) { var E = parseFloat(C); return isFinite(E) ? E : D; }
function e(C) { var D = Math.round(C * 100) / 100; return String(Math.abs(D) < 1e-9 ? 0 : D); }
var f = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,
1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,
333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
var g = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,
975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,
333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
function h(C) { return typeof C.normalize === "function" ? C.normalize("NFD").replace(/[̀-ͯ]/g, "") : C; }
function i(C, D, E) {
var F = h(c(C)), G = 0, H = E ? g : f;
for (var I = 0; I < F.length; I++) { var J = F.charCodeAt(I); G += J >= 32 && J <= 126 ? H[J - 32] : 556; }
return G / 1000 * D;
}
var j = { 0x20ac: 0x80, 0x201a: 0x82, 0x192: 0x83, 0x201e: 0x84, 0x2026: 0x85, 0x2020: 0x86, 0x2021: 0x87, 0x2c6: 0x88, 0x2030: 0x89, 0x160: 0x8a, 0x2039: 0x8b, 0x152: 0x8c, 0x17d: 0x8e,
0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97, 0x2dc: 0x98, 0x2122: 0x99, 0x161: 0x9a, 0x203a: 0x9b, 0x153: 0x9c, 0x17e: 0x9e, 0x178: 0x9f,
0x2265: 0x3e, 0x2264: 0x3c, 0x2192: 0x3e };
function k(C) {
var D = "";
for (var E = 0; E < C.length; E++) {
var F = C.charCodeAt(E), G = F < 0x80 || (F >= 0xa0 && F <= 0xff) ? F : (j[F] || 0x3f), H = String.fromCharCode(G);
D += H === "(" || H === ")" || H === "\\" ? "\\" + H : H;
}
return D;
}
function l(C) { return c(C).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&#(\d{2,5});/g, function (D, E) { return String.fromCharCode(+E); }).replace(/&amp;/g, "&"); }
var m = { black: "#000000", white: "#ffffff", red: "#ff0000", gray: "#808080", grey: "#808080" };
function n(C, D) { return D >= 1 ? C : [1 - D + C[0] * D, 1 - D + C[1] * D, 1 - D + C[2] * D]; }
function o(C, D) {
var E = c(C).trim().toLowerCase(); if (!E || E === "none" || E === "transparent") return null;
var F = D == null || !isFinite(D) ? 1 : Math.max(0, Math.min(1, D)), G;
if (F <= 0) return null;
var H = /^var\(\s*--[\w-]+\s*(?:,\s*([^)]+))?\)$/.exec(E);
if (H) { if (!H[1]) return null; E = H[1].trim(); }
if (m[E]) E = m[E];
if (/^url\(/.test(E)) return n([0.82, 0.82, 0.82], F);
if (E === "currentcolor") return n([0, 0, 0], F);
var I = /^rgba?\(\s*([\d.]+%?)[\s,]+([\d.]+%?)[\s,]+([\d.]+%?)(?:[\s,\/]+([\d.]+%?))?\s*\)$/.exec(E);
if (I) {
var J = function (L) { return /%$/.test(L) ? parseFloat(L) / 100 : parseFloat(L) / 255; };
var K = I[4] == null ? 1 : (/%$/.test(I[4]) ? parseFloat(I[4]) / 100 : parseFloat(I[4]));
if (K <= 0) return null;
return n([Math.min(1, J(I[1])), Math.min(1, J(I[2])), Math.min(1, J(I[3]))], Math.min(1, K) * F);
}
I = /^#([0-9a-f])([0-9a-f])([0-9a-f])$/.exec(E); if (I) E = "#" + I[1] + I[1] + I[2] + I[2] + I[3] + I[3];
I = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})?$/.exec(E); if (!I) return null;
G = [parseInt(I[1], 16) / 255, parseInt(I[2], 16) / 255, parseInt(I[3], 16) / 255];
return n(G, (I[4] ? parseInt(I[4], 16) / 255 : 1) * F);
}
function p(C) {
var D = {}, E = /([\w:-]+)\s*=\s*"([^"]*)"/g, F; while ((F = E.exec(C))) D[F[1]] = l(F[2]);
if (D.style) D.style.split(";").forEach(function (G) { var H = G.indexOf(":"); if (H < 1) return; var I = G.slice(0, H).trim().toLowerCase(), J = G.slice(H + 1).trim(); if (/^(fill|stroke|stroke-width|stroke-dasharray|fill-opacity|stroke-opacity|opacity|font-size|font-weight|font-style|text-anchor|display|fill-rule)$/.test(I)) D[I] = J; });
return D;
}
function q(C) { var D = c(C).trim().split(/[\s,]+/).map(Number), E = []; for (var F = 0; F + 1 < D.length; F += 2) E.push([D[F], D[F + 1]]); return E; }
function r(C) { var D = /translate\(\s*(-?[\d.]+)[\s,]+(-?[\d.]+)\s*\)/.exec(c(C)); return D ? [+D[1], +D[2]] : [0, 0]; }
function s(C) { var D = /scale\(\s*(-?[\d.e-]+)(?:[\s,]+(-?[\d.e-]+))?\s*\)/.exec(c(C)); return D && +D[1] > 0 ? +D[1] : 1; }
function t(C) { var D = /rotate\(\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+)[\s,]+(-?[\d.]+))?\s*\)/.exec(c(C)); return D ? { a: +D[1], cx: D[2] != null ? +D[2] : null, cy: D[3] != null ? +D[3] : null } : null; }
function u(C) {
var D = c(C), E = /<svg\b([^>]*)>/.exec(D); if (!E) return null;
var F = p(E[1]), G = c(F.viewBox).split(/[\s,]+/).map(Number), H = G.length === 4 ? G[2] : d(F.width, 210), I = G.length === 4 ? G[3] : d(F.height, 297);
var J = ["1 J 1 j"], K = [{ tx: 0, ty: 0, k: 1, M: [1, 0, 0, 1, 0, 0], rot: false, fill: null, stroke: null, sw: null, fs: null, anchor: null, peso: null, oculto: false }], L = /<(\/?)([a-zA-Z]+)\b([^>]*?)(\/?)>|([^<]+)/g, M, N = null, O = false;
var P = 0, Q = 0, R = 0, S = 0, T = {}, U = {}, V = null, W = false;
var X = {}, Y = null, Z = null;
var _ = {}, $ = {}, aa = 0, ba = 0;
function ca(qb) {
return c(qb).split("+").map(function (rb) { return rb.trim(); }).filter(Boolean).map(function (rb) {
var sb = $[rb]; if (!sb) { sb = "OC" + (++aa); $[rb] = sb; _[sb] = [rb]; }
return "/OC /" + sb + " BDC";
});
}
function da(qb) { for (var rb = 0; rb < qb; rb++) J.push("EMC"); }
function ea(qb, rb) { return (qb * rb.k + rb.tx) * b; }
function fa(qb, rb) { return (I - (qb * rb.k + rb.ty)) * b; }
function ga(qb, rb, sb) { var tb = sb.M; return [(tb[0] * qb + tb[2] * rb + tb[4]) * b, (I - (tb[1] * qb + tb[3] * rb + tb[5])) * b]; }
function ha(qb, rb, sb) { if (sb.rot) { var tb = ga(qb, rb, sb); return e(tb[0]) + " " + e(tb[1]); } return e(ea(qb, sb)) + " " + e(fa(rb, sb)); }
function ia(qb, rb) { return [qb[0] * rb[0] + qb[2] * rb[1], qb[1] * rb[0] + qb[3] * rb[1], qb[0] * rb[2] + qb[2] * rb[3], qb[1] * rb[2] + qb[3] * rb[3], qb[0] * rb[4] + qb[2] * rb[5] + qb[4], qb[1] * rb[4] + qb[3] * rb[5] + qb[5]]; }
function ja(qb, rb) {
var sb = [1, 0, 0, 1, 0, 0], tb = /(translate|scale|rotate)\(([^)]*)\)/g, ub;
while ((ub = tb.exec(c(qb)))) {
var vb = ub[2].trim().split(/[\s,]+/).map(Number), wb = null;
if (ub[1] === "translate") wb = [1, 0, 0, 1, vb[0] || 0, vb[1] || 0];
else if (ub[1] === "scale") { var xb = vb[0], yb = vb.length > 1 ? vb[1] : vb[0]; if (xb > 0 && yb > 0) wb = [xb, 0, 0, yb, 0, 0]; }
else if (!rb) { var zb = (vb[0] || 0) * Math.PI / 180, Ab = Math.cos(zb), Bb = Math.sin(zb); wb = [Ab, Bb, -Bb, Ab, 0, 0]; if (vb.length >= 3) wb = ia(ia([1, 0, 0, 1, vb[1], vb[2]], wb), [1, 0, 0, 1, -vb[1], -vb[2]]); }
if (wb) sb = ia(sb, wb);
}
return sb;
}
function ka(qb, rb) {
var sb = K[K.length - 1], tb = { tx: sb.tx, ty: sb.ty, k: sb.k, M: sb.M, rot: sb.rot, fill: sb.fill, stroke: sb.stroke, sw: sb.sw, fs: sb.fs, anchor: sb.anchor, peso: sb.peso, clip: false, oculto: !!sb.oculto || /^none$/.test(c(qb.display)) };
if (/rotate\(/.test(c(qb.transform)) && rb) {
var ub = ia(sb.M, ja(qb.transform, false)); tb.M = ub; tb.rot = Math.abs(ub[1]) > 1e-9 || Math.abs(ub[2]) > 1e-9 || Math.abs(ub[0] - ub[3]) > 1e-9;
tb.k = Math.sqrt(Math.abs(ub[0] * ub[3] - ub[1] * ub[2])); tb.tx = ub[4]; tb.ty = ub[5];
} else {
var vb = r(qb.transform); tb.tx += vb[0] * sb.k; tb.ty += vb[1] * sb.k; tb.k = sb.k * s(qb.transform);
tb.M = sb.rot ? ia(sb.M, ja(qb.transform, true)) : [tb.k, 0, 0, tb.k, tb.tx, tb.ty]; tb.rot = sb.rot;
if (sb.rot) { tb.k = Math.sqrt(Math.abs(tb.M[0] * tb.M[3] - tb.M[1] * tb.M[2])); tb.tx = tb.M[4]; tb.ty = tb.M[5]; }
}
if (qb.fill != null) tb.fill = qb.fill; if (qb.stroke != null) tb.stroke = qb.stroke; if (qb["stroke-width"] != null) tb.sw = qb["stroke-width"];
if (qb["font-size"] != null) tb.fs = qb["font-size"]; if (qb["text-anchor"] != null) tb.anchor = qb["text-anchor"]; if (qb["font-weight"] != null) tb.peso = qb["font-weight"];
return tb;
}
function la(qb, rb, sb, tb) {
var ub = d(qb.opacity, 1), vb = o(qb.fill != null ? qb.fill : (rb.fill != null ? rb.fill : (tb ? "#000" : "none")), d(qb["fill-opacity"], 1) * ub), wb = o(qb.stroke != null ? qb.stroke : rb.stroke, d(qb["stroke-opacity"], 1) * ub);
if (!wb && !tb && qb.stroke == null && rb.stroke == null) { wb = [0.07, 0.07, 0.07]; S++; }
var xb = d(qb["stroke-width"] != null ? qb["stroke-width"] : rb.sw, 0.25) * rb.k, yb = /evenodd/.test(c(qb["fill-rule"])) ? "*" : "";
if (wb) { J.push(e(wb[0]) + " " + e(wb[1]) + " " + e(wb[2]) + " RG", e(Math.max(0.05, xb) * b) + " w"); var zb = c(qb["stroke-dasharray"]).trim(); J.push(zb && zb !== "none" ? "[" + zb.split(/[\s,]+/).map(function (Ab) { return e(d(Ab, 1) * rb.k * b); }).join(" ") + "] 0 d" : "[] 0 d"); }
if (vb) J.push(e(vb[0]) + " " + e(vb[1]) + " " + e(vb[2]) + " rg");
J.push(vb && wb ? (sb ? "b" + yb : "B" + yb) : (vb ? "f" + yb : (wb ? (sb ? "s" : "S") : "n")));
Q++;
}
function ma(qb, rb, sb, tb, ub, vb, wb, xb, yb) {
sb = Math.abs(sb); tb = Math.abs(tb);
if (!isFinite(xb) || !isFinite(yb) || !isFinite(qb) || !isFinite(rb)) return [];
if (!isFinite(sb) || !isFinite(tb) || !sb || !tb || (qb === xb && rb === yb)) return [[qb, rb, xb, yb, xb, yb]];
var zb = (ub || 0) * Math.PI / 180, Ab = Math.cos(zb), Bb = Math.sin(zb), Cb = (qb - xb) / 2, Db = (rb - yb) / 2, Eb = Ab * Cb + Bb * Db, Fb = -Bb * Cb + Ab * Db;
var Gb = Eb * Eb / (sb * sb) + Fb * Fb / (tb * tb); if (Gb > 1) { var Hb = Math.sqrt(Gb); sb *= Hb; tb *= Hb; }
var Ib = sb * sb * tb * tb - sb * sb * Fb * Fb - tb * tb * Eb * Eb, Jb = sb * sb * Fb * Fb + tb * tb * Eb * Eb, Kb = (vb === wb ? -1 : 1) * Math.sqrt(Math.max(0, Ib / Jb));
var Lb = Kb * sb * Fb / tb, Mb = -Kb * tb * Eb / sb, Nb = Ab * Lb - Bb * Mb + (qb + xb) / 2, Ob = Bb * Lb + Ab * Mb + (rb + yb) / 2;
function Pb(fc, gc, hc, ic) { var jc = Math.atan2(fc * ic - gc * hc, fc * hc + gc * ic); return jc; }
var Qb = Pb(1, 0, (Eb - Lb) / sb, (Fb - Mb) / tb), Rb = Pb((Eb - Lb) / sb, (Fb - Mb) / tb, (-Eb - Lb) / sb, (-Fb - Mb) / tb);
if (!wb && Rb > 0) Rb -= 2 * Math.PI; else if (wb && Rb < 0) Rb += 2 * Math.PI;
function Sb(fc, gc) { return [Ab * sb * fc - Bb * tb * gc + Nb, Bb * sb * fc + Ab * tb * gc + Ob]; }
var Tb = Math.max(1, Math.ceil(Math.abs(Rb) / (Math.PI / 2) - 1e-9)), Ub = [], Vb = Rb / Tb, Wb = 4 / 3 * Math.tan(Vb / 4), Xb;
for (Xb = 0; Xb < Tb; Xb++) {
var Yb = Qb + Xb * Vb, Zb = Yb + Vb, _b = Math.cos(Yb), $b = Math.sin(Yb), ac = Math.cos(Zb), bc = Math.sin(Zb);
var cc = Sb(_b - Wb * $b, $b + Wb * _b), dc = Sb(ac + Wb * bc, bc - Wb * ac), ec = Sb(ac, bc);
Ub.push([cc[0], cc[1], dc[0], dc[1], ec[0], ec[1]]);
}
return Ub;
}
function na(qb, rb, sb) {
var tb = c(qb).match(/[a-zA-Z]|-?\d*\.?\d+(?:e-?\d+)?/g) || [], ub = 0, vb = "", wb = 0, xb = 0, yb = 0, zb = 0, Ab = false, Bb = false;
function Cb() { return parseFloat(tb[ub++]); }
function Db(Tb, Ub) {
if (sb && sb.cur) { if (Tb < sb.cur.x0) sb.cur.x0 = Tb; if (Tb > sb.cur.x1) sb.cur.x1 = Tb; if (Ub < sb.cur.y0) sb.cur.y0 = Ub; if (Ub > sb.cur.y1) sb.cur.y1 = Ub; }
if (sb) { if (Tb < sb.x0) sb.x0 = Tb; if (Tb > sb.x1) sb.x1 = Tb; if (Ub < sb.y0) sb.y0 = Ub; if (Ub > sb.y1) sb.y1 = Ub; }
if (Z) { var Vb = Z(Tb, Ub); Tb = Vb[0]; Ub = Vb[1]; }
return ha(Tb, Ub, rb);
}
while (ub < tb.length) {
if (/^[a-zA-Z]$/.test(tb[ub])) vb = tb[ub++]; else if (vb === "M") vb = "L"; else if (vb === "m") vb = "l";
var Eb = vb === vb.toLowerCase(), Fb = vb.toUpperCase(), Gb = Eb ? wb : 0, Hb = Eb ? xb : 0, Ib, Jb, Kb, Lb, Mb, Nb;
if (Fb === "Z") { J.push("h"); wb = yb; xb = zb; Bb = true; continue; }
if (Fb === "M") { Ib = Cb() + Gb; Jb = Cb() + Hb; if (sb && sb.subs) { sb.cur = { x0: 1e18, y0: 1e18, x1: -1e18, y1: -1e18 }; sb.subs.push(sb.cur); } J.push(Db(Ib, Jb) + " m"); wb = yb = Ib; xb = zb = Jb; Ab = true; }
else if (Fb === "L") { Ib = Cb() + Gb; Jb = Cb() + Hb; J.push(Db(Ib, Jb) + " l"); wb = Ib; xb = Jb; }
else if (Fb === "H") { Ib = Cb() + Gb; J.push(Db(Ib, xb) + " l"); wb = Ib; }
else if (Fb === "V") { Jb = Cb() + Hb; J.push(Db(wb, Jb) + " l"); xb = Jb; }
else if (Fb === "C") { Kb = [Cb() + Gb, Cb() + Hb]; Lb = [Cb() + Gb, Cb() + Hb]; Mb = [Cb() + Gb, Cb() + Hb]; J.push(Db(Kb[0], Kb[1]) + " " + Db(Lb[0], Lb[1]) + " " + Db(Mb[0], Mb[1]) + " c"); wb = Mb[0]; xb = Mb[1]; }
else if (Fb === "Q") { Kb = [Cb() + Gb, Cb() + Hb]; Mb = [Cb() + Gb, Cb() + Hb]; J.push(Db(wb + 2 / 3 * (Kb[0] - wb), xb + 2 / 3 * (Kb[1] - xb)) + " " + Db(Mb[0] + 2 / 3 * (Kb[0] - Mb[0]), Mb[1] + 2 / 3 * (Kb[1] - Mb[1])) + " " + Db(Mb[0], Mb[1]) + " c"); wb = Mb[0]; xb = Mb[1]; }
else if (Fb === "A") {
var Ob = Cb(), Pb = Cb(), Qb = Cb(), Rb = Cb(), Sb = Cb(); Ib = Cb() + Gb; Jb = Cb() + Hb;
ma(wb, xb, Ob, Pb, Qb, Rb, Sb, Ib, Jb).forEach(function (Tb) { J.push(Db(Tb[0], Tb[1]) + " " + Db(Tb[2], Tb[3]) + " " + Db(Tb[4], Tb[5]) + " c"); });
if (!isFinite(Ib) || !isFinite(Jb)) { Ib = wb; Jb = xb; }
wb = Ib; xb = Jb;
}
else { ub++; }
Nb = 0;
}
return Ab ? { fechado: Bb } : null;
}
function oa(qb, rb, sb) {
if (!qb.length) return false;
if (Z) qb = qb.map(function (ub) { return Z(ub[0], ub[1]); });
J.push(ha(qb[0][0], qb[0][1], rb) + " m");
for (var tb = 1; tb < qb.length; tb++) J.push(ha(qb[tb][0], qb[tb][1], rb) + " l");
if (sb) J.push("h");
return true;
}
function pa(qb, rb, sb) {
var tb = qb.w, ub = qb.h; if (!(tb > 0 && ub > 0) || sb.x1 < sb.x0) return false;
var vb = qb.rot * Math.PI / 180, wb = Math.cos(vb), xb = Math.sin(vb), yb = [], zb = [];
[[sb.x0, sb.y0], [sb.x1, sb.y0], [sb.x0, sb.y1], [sb.x1, sb.y1]].forEach(function (Sb) { yb.push(wb * Sb[0] + xb * Sb[1]); zb.push(-xb * Sb[0] + wb * Sb[1]); });
var Ab = Math.floor(Math.min.apply(null, yb) / tb), Bb = Math.ceil(Math.max.apply(null, yb) / tb), Cb = Math.floor(Math.min.apply(null, zb) / ub), Db = Math.ceil(Math.max.apply(null, zb) / ub);
var Eb = function (Sb, Tb) { return [wb * Sb - xb * Tb, xb * Sb + wb * Tb]; }, Fb = (Bb - Ab + 1) * (Db - Cb + 1), Gb = 1e-6, Hb = [];
if (Fb > 400000) return false;
qb.filhos.forEach(function (Sb) {
var Tb = Sb.a, Ub = Sb.s;
if (Sb.nome === "rect" && Tb.fill != null && Tb.stroke == null && o(Tb.fill)) {
var Vb = o(Tb.fill, d(Tb["fill-opacity"], 1)); if (!Vb) return;
if (rb.rot) J.push(e(Vb[0]) + " " + e(Vb[1]) + " " + e(Vb[2]) + " rg " + ha(sb.x0, sb.y0, rb) + " m " + ha(sb.x1, sb.y0, rb) + " l " + ha(sb.x1, sb.y1, rb) + " l " + ha(sb.x0, sb.y1, rb) + " l h f");
else J.push(e(Vb[0]) + " " + e(Vb[1]) + " " + e(Vb[2]) + " rg " + e(ea(sb.x0, rb)) + " " + e(fa(sb.y1, rb)) + " " + e((sb.x1 - sb.x0) * rb.k * b) + " " + e((sb.y1 - sb.y0) * rb.k * b) + " re f");
return;
}
var Wb = d(Tb["stroke-width"], 1) * Ub;
if (Sb.nome === "line") {
var Xb = d(Tb.x1, 0) * Ub, Yb = d(Tb.y1, 0) * Ub, Zb = d(Tb.x2, 0) * Ub, _b = d(Tb.y2, 0) * Ub, $b = { stroke: Tb.stroke, "stroke-width": String(Wb), "stroke-opacity": Tb["stroke-opacity"], opacity: Tb.opacity };
var ac = Math.abs(Xb - Zb) < Gb && Math.min(Yb, _b) <= Gb && Math.max(Yb, _b) >= ub - Gb, bc = Math.abs(Yb - _b) < Gb && Math.min(Xb, Zb) <= Gb && Math.max(Xb, Zb) >= tb - Gb;
if (ac) { for (var cc = Ab; cc <= Bb; cc++) { var dc = Eb(cc * tb + Xb, Cb * ub), ec = Eb(cc * tb + Xb, (Db + 1) * ub); if (oa([dc, ec], rb, false)) la($b, rb, false, false); } return; }
if (bc) { for (var fc = Cb; fc <= Db; fc++) { var gc = Eb(Ab * tb, fc * ub + Yb), hc = Eb((Bb + 1) * tb, fc * ub + Yb); if (oa([gc, hc], rb, false)) la($b, rb, false, false); } return; }
}
Hb.push(Sb);
});
if (Hb.length) {
var Ib = [], Jb = sb.subs && sb.subs.length ? sb.subs : [sb];
for (var Kb = Ab; Kb <= Bb; Kb++) for (var Lb = Cb; Lb <= Db; Lb++) {
var Mb = [Eb(Kb * tb, Lb * ub), Eb((Kb + 1) * tb, Lb * ub), Eb(Kb * tb, (Lb + 1) * ub), Eb((Kb + 1) * tb, (Lb + 1) * ub)], Nb = Math.min(Mb[0][0], Mb[1][0], Mb[2][0], Mb[3][0]), Ob = Math.max(Mb[0][0], Mb[1][0], Mb[2][0], Mb[3][0]), Pb = Math.min(Mb[0][1], Mb[1][1], Mb[2][1], Mb[3][1]), Qb = Math.max(Mb[0][1], Mb[1][1], Mb[2][1], Mb[3][1]);
if (Jb.some(function (Sb) { return !(Sb.x1 < Nb || Sb.x0 > Ob || Sb.y1 < Pb || Sb.y0 > Qb); })) Ib.push([Kb, Lb]);
}
if (Ib.length * Hb.length > 40000) return false;
var Rb = Z;
Ib.forEach(function (Sb) { var Tb = Sb[0], Ub = Sb[1]; Hb.forEach(function (Vb) {
var Wb = Vb.a, Xb = Vb.s, Yb = {}; Object.keys(Wb).forEach(function (hc) { Yb[hc] = Wb[hc]; }); if (Wb.stroke != null || Wb["stroke-width"] != null) Yb["stroke-width"] = String(d(Wb["stroke-width"], 1) * Xb);
Z = function (hc, ic) { return Eb(hc * Xb + Tb * tb, ic * Xb + Ub * ub); };
if (Vb.nome === "path" && c(Wb.d).trim()) { var Zb = na(Wb.d, rb); if (Zb) la(Yb, rb, Zb.fechado, true); }
else if (Vb.nome === "line") { if (oa([[d(Wb.x1, 0), d(Wb.y1, 0)], [d(Wb.x2, 0), d(Wb.y2, 0)]], rb, false)) la(Yb, rb, false, false); }
else if (Vb.nome === "circle") { var _b = d(Wb.cx, 0), $b = d(Wb.cy, 0), ac = d(Wb.r, 0), bc = []; for (var cc = 0; cc < 12; cc++) bc.push([_b + ac * Math.cos(cc * Math.PI / 6), $b + ac * Math.sin(cc * Math.PI / 6)]); if (ac > 0 && oa(bc, rb, true)) la(Yb, rb, true, true); }
else if (Vb.nome === "polygon" || Vb.nome === "polyline") { if (oa(q(Wb.points), rb, Vb.nome === "polygon")) la(Yb, rb, Vb.nome === "polygon", true); }
else if (Vb.nome === "rect") { var dc = d(Wb.width, 0), ec = d(Wb.height, 0), fc = d(Wb.x, 0), gc = d(Wb.y, 0); if (dc > 0 && ec > 0 && oa([[fc, gc], [fc + dc, gc], [fc + dc, gc + ec], [fc, gc + ec]], rb, true)) la(Yb, rb, true, true); }
}); });
Z = Rb;
}
return true;
}
while ((M = L.exec(D))) {
if (ba) { da(ba); ba = 0; }
if (M[5] != null) { if (N && !O) N.t += M[5]; continue; }
var qa = M[1] === "/", ra = M[2].toLowerCase(), sa = p(M[3]), ta = M[4] === "/";
if (ra === "svg") continue;
if (ra === "title" || ra === "desc") { O = !qa && !ta; continue; }
if (ra === "clippath") { V = qa || ta ? null : (sa.id || ""); continue; }
if (V != null) { if (ra === "rect" && !qa) U[V] = { x: d(sa.x, 0), y: d(sa.y, 0), w: d(sa.width, 0), h: d(sa.height, 0) }; continue; }
if (ra === "pattern") {
if (qa) { if (Y && Y.id) X[Y.id] = Y; Y = null; }
else { var ua = t(sa.patternTransform); Y = { id: sa.id || "", w: d(sa.width, 0), h: d(sa.height, 0), rot: ua ? ua.a : 0, filhos: [], sc: [1] }; if (ta) { if (Y.id) X[Y.id] = Y; Y = null; } }
continue;
}
if (Y) {
if (ra === "g") { if (qa) { if (Y.sc.length > 1) Y.sc.pop(); } else if (!ta) Y.sc.push(Y.sc[Y.sc.length - 1] * s(sa.transform)); }
else if (!qa && /^(line|path|rect|circle|polygon|polyline)$/.test(ra)) Y.filhos.push({ nome: ra, a: sa, s: Y.sc[Y.sc.length - 1] });
continue;
}
if (ra === "g") {
if (qa) { if (K.length > 1) { var va = K.pop(); if (va.clip) J.push("Q"); if (va.oc) da(va.oc); } }
else if (!ta) {
var wa = ka(sa, true), xa = /url\(\s*#([^)\s]+)\s*\)/.exec(c(sa["clip-path"])), ya = xa ? U[xa[1]] : null;
if (sa["data-ocg"]) { var za = ca(sa["data-ocg"]); za.forEach(function (qb) { J.push(qb); }); wa.oc = za.length; }
if (ya && ya.w > 0 && ya.h > 0) { J.push(wa.rot ? "q " + ha(ya.x, ya.y, wa) + " m " + ha(ya.x + ya.w, ya.y, wa) + " l " + ha(ya.x + ya.w, ya.y + ya.h, wa) + " l " + ha(ya.x, ya.y + ya.h, wa) + " l h W n" : "q " + e(ea(ya.x, wa)) + " " + e(fa(ya.y + ya.h, wa)) + " " + e(ya.w * wa.k * b) + " " + e(ya.h * wa.k * b) + " re W n"); wa.clip = true; }
K.push(wa);
}
continue;
}
var Aa = K[K.length - 1];
if ((Aa.oculto || /^none$/.test(c(sa.display))) && ra !== "text") continue;
if (ra === "text") {
if (!qa) { N = { a: sa, g: ka(sa), t: "" }; if (ta) N = null; continue; }
if (!N) continue;
if (N.g.oculto || /^none$/.test(c(N.a.display))) { N = null; continue; }
var Ba = N.g, Ca = N.a, Da = /white-space:\s*pre/.test(c(Ca.style)) ? l(N.t).replace(/[\r\n\t]/g, " ") : l(N.t).replace(/\s+/g, " ").trim(); N = null;
if (!Da) continue;
var Ea = /courier|monospace/i.test(c(Ca["font-family"])), Fa = d(Ba.fs, 3) * Ba.k, Ga = /bold|[6-9]00/.test(c(Ba.peso)), Ha = Ea ? Da.length * 0.6 * Fa : i(Da, Fa, Ga), Ia = Ba.anchor || "start";
if (Ea) W = true;
var Ja = Ia === "middle" ? -Ha / 2 : (Ia === "end" ? -Ha : 0), Ka = d(Ca.x, 0) * Ba.k, La = d(Ca.y, 0) * Ba.k, Ma = t(Ca.transform), Na = Ma ? Ma.a * Math.PI / 180 : 0;
var Oa = !!Ba.rot, Pa = Oa ? Math.atan2(Ba.M[1], Ba.M[0]) : 0;
if (Oa) Na += Pa;
var Qa = Math.cos(Na), Ra = Math.sin(Na), Sa = Ka + Ja * Qa, Ta = La + Ja * Ra, Ua = { tx: Ba.tx, ty: Ba.ty, k: 1 }, Va = o(Ba.fill != null ? Ba.fill : "#000") || [0, 0, 0];
J.push(e(Va[0]) + " " + e(Va[1]) + " " + e(Va[2]) + " rg");
var Wa = /italic|oblique/.test(c(Ca["font-style"])) ? 0.2 : 0;
J.push("BT /" + (Ea ? "F5" : Ga ? "F2" : "F1") + " " + e(Fa * b) + " Tf " + e(Qa) + " " + e(-Ra) + " " + e(Ra + Wa * Qa) + " " + e(Qa - Wa * Ra) + " " + (Oa ? (function () { var qb = Math.cos(Na - Pa), rb = Math.sin(Na - Pa), sb = ga(d(Ca.x, 0) + Ja / Ba.k * qb, d(Ca.y, 0) + Ja / Ba.k * rb, Ba); return e(sb[0]) + " " + e(sb[1]); })() : e(ea(Sa, Ua)) + " " + e(fa(Ta, Ua))) + " Tm (" + k(Da) + ") Tj ET");
P++;
continue;
}
if (qa) continue;
if (sa["data-ocg"] && ra !== "text") { var Xa = ca(sa["data-ocg"]); Xa.forEach(function (qb) { J.push(qb); }); ba = Xa.length; }
if (ra === "line") { if (oa([[d(sa.x1, 0), d(sa.y1, 0)], [d(sa.x2, 0), d(sa.y2, 0)]], Aa, false)) la(sa, Aa, false, false); }
else if (ra === "path") {
if (!/^none$/.test(c(sa.display)) && c(sa.d).trim()) {
var Ya = /^url\(\s*#([^)\s]+)\s*\)/.exec(c(sa.fill != null ? sa.fill : Aa.fill)), Za = Ya ? X[Ya[1]] : null, _a = { x0: 1e18, y0: 1e18, x1: -1e18, y1: -1e18, subs: [], cur: null };
if (Za && Za.filhos.length) {
var $a = /evenodd/.test(c(sa["fill-rule"])) ? "*" : "", ab = J.length;
J.push("q"); na(sa.d, Aa, _a); J.push("W" + $a + " n");
if (pa(Za, Aa, _a)) {
J.push("Q"); var bb = {}; Object.keys(sa).forEach(function (qb) { bb[qb] = sa[qb]; }); bb.fill = "none";
var cb = na(sa.d, Aa); if (cb) la(bb, Aa, cb.fechado, true);
continue;
}
J.length = ab;
}
var db = na(sa.d, Aa); if (db) la(sa, Aa, db.fechado, true);
}
}
else if (ra === "polyline") { if (oa(q(sa.points), Aa, false)) la(sa, Aa, false, true); }
else if (ra === "polygon") { if (oa(q(sa.points), Aa, true)) la(sa, Aa, true, true); }
else if (ra === "rect") {
var eb = d(sa.x, 0), fb = d(sa.y, 0), gb = d(sa.width, 0), hb = d(sa.height, 0);
var F = Math.min(d(sa.rx, d(sa.ry, 0)), gb / 2, hb / 2);
if (gb > 0 && hb > 0 && F > 0) { var ib = "M" + (eb + F) + " " + fb + "H" + (eb + gb - F) + "A" + F + " " + F + " 0 0 1 " + (eb + gb) + " " + (fb + F) + "V" + (fb + hb - F) + "A" + F + " " + F + " 0 0 1 " + (eb + gb - F) + " " + (fb + hb) + "H" + (eb + F) + "A" + F + " " + F + " 0 0 1 " + eb + " " + (fb + hb - F) + "V" + (fb + F) + "A" + F + " " + F + " 0 0 1 " + (eb + F) + " " + fb + "Z";
if (na(ib, Aa)) la(sa, Aa, true, true); }
else if (gb > 0 && hb > 0) { if (Aa.rot) oa([[eb, fb], [eb + gb, fb], [eb + gb, fb + hb], [eb, fb + hb]], Aa, true); else J.push(e(ea(eb, Aa)) + " " + e(fa(fb + hb, Aa)) + " " + e(gb * Aa.k * b) + " " + e(hb * Aa.k * b) + " re"); la(sa, Aa, true, true); }
} else if (ra === "circle") {
var jb = d(sa.cx, 0), kb = d(sa.cy, 0), lb = d(sa.r, 0), mb = 0.5523 * lb;
if (lb > 0) {
var nb = function (qb, rb) { return ha(qb, rb, Aa); };
J.push(nb(jb + lb, kb) + " m", nb(jb + lb, kb + mb) + " " + nb(jb + mb, kb + lb) + " " + nb(jb, kb + lb) + " c", nb(jb - mb, kb + lb) + " " + nb(jb - lb, kb + mb) + " " + nb(jb - lb, kb) + " c",
nb(jb - lb, kb - mb) + " " + nb(jb - mb, kb - lb) + " " + nb(jb, kb - lb) + " c", nb(jb + mb, kb - lb) + " " + nb(jb + lb, kb - mb) + " " + nb(jb + lb, kb) + " c", "h");
la(sa, Aa, true, true);
}
} else if (ra === "image") {
var ob = c(sa["data-im"]).replace(/[^A-Za-z0-9]/g, "");
if (ob && d(sa.width, 0) > 0 && d(sa.height, 0) > 0) { if (/rotate\(/.test(c(sa.transform))) { var pb = ia(Aa.rot ? Aa.M : [Aa.k, 0, 0, Aa.k, Aa.tx, Aa.ty], ja(sa.transform, false)); Aa = { tx: Aa.tx, ty: Aa.ty, k: Aa.k, M: pb, rot: true }; }
J.push(Aa.rot ? (function () { var qb = Aa.M, rb = d(sa.width, 0), sb = d(sa.height, 0), tb = d(sa.x, 0), ub = d(sa.y, 0), vb = [qb[0] * tb + qb[2] * (ub + sb) + qb[4], qb[1] * tb + qb[3] * (ub + sb) + qb[5]]; return "q " + e(qb[0] * rb * b) + " " + e(-qb[1] * rb * b) + " " + e(-qb[2] * sb * b) + " " + e(qb[3] * sb * b) + " " + e(vb[0] * b) + " " + e((I - vb[1]) * b) + " cm /Im_" + ob + " Do Q"; })() : "q " + e(d(sa.width, 0) * Aa.k * b) + " 0 0 " + e(d(sa.height, 0) * Aa.k * b) + " " + e(ea(d(sa.x, 0), Aa)) + " " + e(fa(d(sa.y, 0) + d(sa.height, 0), Aa)) + " cm /Im_" + ob + " Do Q"); T[ob] = 1; } else R++;
}
}
if (ba) da(ba);
return { w: H, h: I, ocs: _, ops: J, nTexto: P, nTraco: Q, nPulado: R, nSemEstilo: S, ims: Object.keys(T), mono: W };
}
function v(C) { var D = c(C), E = "FEFF"; for (var F = 0; F < D.length; F++) E += ("0000" + D.charCodeAt(F).toString(16)).slice(-4); return "<" + E + ">"; }
function w(C) { return c(C).replace(/[^\x21-\x7e]/g, function (D) { return encodeURIComponent(D); }).replace(/[()\\]/g, function (D) { return "%" + D.charCodeAt(0).toString(16).toUpperCase(); }); }
function x(C) { return c(C || "application/octet-stream").replace(/[^A-Za-z0-9.+\-]/g, function (D) { return "#" + ("0" + D.charCodeAt(0).toString(16)).slice(-2).toUpperCase(); }); }
function y(C) { return (Array.isArray(C) ? C : [C]).map(u).filter(Boolean); }
function z(C, D) {
D = D || {};
var E = y(C), F = [];
var G = D.camadas || null, H = [];
E.forEach(function (ta) { Object.keys(ta.ocs || {}).forEach(function (ua) { ta.ocs[ua].forEach(function (va) { if (H.indexOf(va) < 0) H.push(va); }); }); });
var I = 5 + 2 * E.length + (Array.isArray(D.imagens) ? (D.imagens || []).filter(function (ta) { return ta && typeof ta.jpeg === "string" && ta.jpeg.length > 4 && d(ta.pxW, 0) > 0 && d(ta.pxH, 0) > 0 && E[d(ta.pagina, 0)]; }).length : 0);
var J = D.imagensPorChave || {}, K = 0, L = [];
E.forEach(function (ta) { (ta.ims || []).forEach(function (ua) { if (J[ua] && (typeof J[ua].jpeg === "string" || typeof J[ua].flate === "string") && L.indexOf(ua) < 0) { L.push(ua); K++; if (J[ua].alfa) K++; } }); });
var M = I + K + 1, N = {}, O = [];
if (H.length) {
H.forEach(function (ta, ua) { N[ta] = M + ua; O.push("<< /Type /OCG /Name (" + k(c(G && G.nomes && G.nomes[ta] || ta)) + ") /Intent /View >>"); });
}
var P = function (ta) { return N[ta] + " 0 R"; };
var Q = function (ta) { return (ta || []).map(function (ua) { return Array.isArray(ua) ? "[" + Q(ua) + "]" : (N[ua] && H.indexOf(ua) >= 0 ? P(ua) : ""); }).filter(function (ua) { return ua && ua !== "[]"; }).join(" "); };
var R = D.interativo || null, S = {}, T = [], U = M + H.length, V = {}, W = 0, X = [], Y = [];
function Z() { T.push(null); return U + T.length - 1; }
function _(ta, ua) { T[ta - U] = ua; }
function $(ta, ua) { return "[" + e(ta.x * b) + " " + e((ua - ta.y - ta.h) * b) + " " + e((ta.x + ta.w) * b) + " " + e((ua - ta.y) * b) + "]"; }
function aa(ta) {
var ua = E[d(ta && ta.pg, 0)]; if (!ua) return null;
var va = (6 + 2 * d(ta.pg, 0)) + " 0 R";
if (ta.w > 0 && ta.h > 0) return "[" + va + " /FitR " + e(ta.x * b) + " " + e((ua.h - ta.y - ta.h) * b) + " " + e((ta.x + ta.w) * b) + " " + e((ua.h - ta.y) * b) + "]";
return "[" + va + " /Fit]";
}
if (R) {
(R.anexos || []).filter(function (ta) { return ta && typeof ta.dados === "string" && ta.dados.length && c(ta.nome); }).sort(function (ta, ua) { return c(ta.nome) < c(ua.nome) ? -1 : 1; }).forEach(function (ta) {
var ua = Z(), va = Z();
_(ua, "<< /Type /EmbeddedFile /Subtype /" + x(ta.mime) + " /Params << /Size " + ta.dados.length + " >> /Length " + ta.dados.length + " >>\nstream\n" + ta.dados + "\nendstream");
_(va, "<< /Type /Filespec /F (" + k(c(ta.nome)) + ") /UF " + v(ta.nome) + " /Desc " + v(ta.desc || ta.nome) + " /AFRelationship /Supplement /EF << /F " + ua + " 0 R /UF " + ua + " 0 R >> >>");
S[c(ta.nome)] = va; X.push("(" + k(c(ta.nome)) + ") " + va + " 0 R"); Y.push(va + " 0 R");
});
(R.anot || []).forEach(function (ta) {
var ua = E[d(ta.pg, 0)]; if (!ua || !(ta.w > 0 && ta.h > 0)) return;
var va = ta.tipo || "ir", wa = "/Type /Annot /Rect " + $(ta, ua.h) + " /F 4", xa = ta.titulo ? " /Contents " + v(ta.titulo) : "", ya = null;
if (va === "ir") { var za = aa(ta.dest); if (!za) return; ya = "<< " + wa + " /Subtype /Link /Border [0 0 0]" + xa + " /A << /S /GoTo /D " + za + " >> >>"; }
else if (va === "uri") { if (!/^(https?:\/\/|mailto:)/i.test(c(ta.uri))) return; ya = "<< " + wa + " /Subtype /Link /Border [0 0 0]" + xa + " /A << /S /URI /URI (" + w(ta.uri) + ") >> >>"; }
else if (va === "nota") {
var Aa = Z(), Ba = Z();
_(Aa, "<< " + wa + " /Subtype /Square /Border [0 0 0] /BS << /W 0 >> /C [0.12 0.45 0.78] /CA 0.01 /T " + v(ta.titulo || "") + " /Contents " + v(ta.texto || "") + " /Popup " + Ba + " 0 R /Subj " + v("Ficha") + " >>");
_(Ba, "<< /Type /Annot /Subtype /Popup /Rect " + $({ x: ta.x + ta.w, y: ta.y, w: 70, h: 40 }, ua.h) + " /Parent " + Aa + " 0 R /Open false /F 28 >>");
(V[ta.pg] = V[ta.pg] || []).push(Aa + " 0 R"); V[ta.pg].push(Ba + " 0 R"); return;
}
else if (va === "modo") {
var Ca = [];
(ta.acoes || []).forEach(function (Ea) { (Ea.desliga || []).forEach(function (Fa) { if (N[Fa] && H.indexOf(Fa) >= 0) Ca.push("/OFF " + P(Fa)); }); (Ea.liga || []).forEach(function (Fa) { if (N[Fa] && H.indexOf(Fa) >= 0) Ca.push("/ON " + P(Fa)); }); });
if (!Ca.length) return;
ya = "<< " + wa + " /Subtype /Link /Border [0 0 0]" + xa + " /A << /S /SetOCGState /State [" + Ca.join(" ") + "] /PreserveRB false >> >>";
}
else if (va === "anexo") { if (!S[c(ta.nome)]) return; ya = "<< " + wa + " /Subtype /FileAttachment /FS " + S[c(ta.nome)] + " 0 R /Name /PushPin" + xa + " >>"; }
else if (va === "extra") { ya = ta.obj; if (!ya) return; }
if (!ya) return;
var Da = Z(); _(Da, ya); (V[ta.pg] = V[ta.pg] || []).push(Da + " 0 R");
});
var ba = function (ta) { var ua = 0; (ta || []).forEach(function (va) { ua += 1 + ba(va.f); }); return ua; };
if (ba(R.outline) > 0) {
W = Z();
var ca = function (ta, ua) {
var va = ta.map(function () { return Z(); }), wa = 0;
ta.forEach(function (xa, ya) {
var za = (xa.f && xa.f.length) ? ca(xa.f, va[ya]) : null, Aa = aa({ pg: xa.pg });
var Ba = "<< /Title " + v(xa.t) + " /Parent " + ua + " 0 R" + (ya > 0 ? " /Prev " + va[ya - 1] + " 0 R" : "") + (ya < ta.length - 1 ? " /Next " + va[ya + 1] + " 0 R" : "") +
(Aa ? " /Dest " + Aa : "") + (za ? " /First " + za.p + " 0 R /Last " + za.u + " 0 R /Count " + za.n : "") + " >>";
_(va[ya], Ba); wa += 1 + (za ? za.n : 0);
});
return { p: va[0], u: va[va.length - 1], n: wa };
};
var da = ca(R.outline, W);
_(W, "<< /Type /Outlines /First " + da.p + " 0 R /Last " + da.u + " 0 R /Count " + da.n + " >>");
}
}
var ea = "<< /Type /Catalog /Pages 2 0 R";
if (H.length) {
var fa = H.filter(function (ta) { return G && G.off && G.off[ta]; }).map(P).join(" "), ga = ((G && G.radios) || []).map(function (ta) { return ta.filter(function (ua) { return H.indexOf(ua) >= 0; }); }).filter(function (ta) { return ta.length > 1; });
var ha = ((R && R.modos) || []).map(function (ta) {
var ua = (ta.desliga || []).filter(function (va) { return H.indexOf(va) >= 0; }).map(P).join(" ");
return "<< /Name (" + k(c(ta.nome)) + ") /BaseState /ON" + (ua ? " /OFF [" + ua + "]" : "") + " >>";
});
ea += (W ? " /PageMode /UseOutlines" : " /PageMode /UseOC") + " /OCProperties << /OCGs [" + H.map(P).join(" ") + "] /D << /Name (Camadas) /BaseState /ON" + (fa ? " /OFF [" + fa + "]" : "") +
" /Order [" + Q((G && G.ordem) || H) + "]" + (ga.length ? " /RBGroups [" + ga.map(function (ta) { return "[" + ta.map(P).join(" ") + "]"; }).join(" ") + "]" : "") + " /ListMode /AllPages >>" + (ha.length ? " /Configs [" + ha.join(" ") + "]" : "") + " >>";
} else if (W) ea += " /PageMode /UseOutlines";
if (W) ea += " /Outlines " + W + " 0 R";
if (X.length) ea += " /Names << /EmbeddedFiles << /Names [" + X.join(" ") + "] >> >> /AF [" + Y.join(" ") + "]";
if (R) ea += " /Lang (" + k(c(R.idioma || "pt-BR")) + ") /ViewerPreferences << /DisplayDocTitle true >>";
F.push(ea + " >>");
F.push("<< /Type /Pages /Kids [" + E.map(function (ta, ua) { return (6 + 2 * ua) + " 0 R"; }).join(" ") + "] /Count " + E.length + " >>");
F.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
F.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
F.push("<< /Title (" + k(c(D.titulo || "Desenho")) + ") /Producer (OrcaPRO) /Creator (NativBIM) >>");
var ia = (Array.isArray(D.imagens) ? D.imagens : []).filter(function (ta) { return ta && typeof ta.jpeg === "string" && ta.jpeg.length > 4 && d(ta.pxW, 0) > 0 && d(ta.pxH, 0) > 0 && E[d(ta.pagina, 0)]; });
var ja = 6 + 2 * E.length, ka = D.imagensPorChave || {}, la = [];
E.forEach(function (ta) { (ta.ims || []).forEach(function (ua) { if (ka[ua] && (typeof ka[ua].jpeg === "string" || typeof ka[ua].flate === "string") && la.indexOf(ua) < 0) la.push(ua); }); });
var ma = ja + ia.length;
E.forEach(function (ta, ua) {
var va = ta.ops.join("\n"), wa = [];
ia.forEach(function (ya, za) {
if (d(ya.pagina, 0) !== ua) return;
wa.push("/Im" + za + " " + (ja + za) + " 0 R");
va += "\nq " + e(d(ya.w, 10) * b) + " 0 0 " + e(d(ya.h, 10) * b) + " " + e(d(ya.x, 0) * b) + " " + e((ta.h - d(ya.y, 0) - d(ya.h, 10)) * b) + " cm /Im" + za + " Do Q";
});
(ta.ims || []).forEach(function (ya) { var za = la.indexOf(ya); if (za >= 0) wa.push("/Im_" + ya + " " + (ma + za) + " 0 R"); });
var xa = Object.keys(ta.ocs || {}).map(function (ya) { return "/" + ya + " " + N[ta.ocs[ya].join("+")] + " 0 R"; });
F.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + e(ta.w * b) + " " + e(ta.h * b) + "] /Resources << /Font << /F1 3 0 R /F2 4 0 R" + (ta.mono ? " /F5 << /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>" : "") + " >>" + (wa.length ? " /XObject << " + wa.join(" ") + " >>" : "") + (xa.length ? " /Properties << " + xa.join(" ") + " >>" : "") + " >> /Contents " + (7 + 2 * ua) + " 0 R" + (V[ua] ? " /Annots [" + V[ua].join(" ") + "] /Tabs /S" : "") + " >>");
F.push("<< /Length " + va.length + " >>\nstream\n" + va + "\nendstream");
});
ia.forEach(function (ta) {
F.push("<< /Type /XObject /Subtype /Image /Width " + Math.round(d(ta.pxW, 1)) + " /Height " + Math.round(d(ta.pxH, 1)) + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + ta.jpeg.length + " >>\nstream\n" + ta.jpeg + "\nendstream");
});
var na = [];
la.forEach(function (ta) { var ua = ka[ta], va = typeof ua.flate === "string", wa = va ? ua.flate : ua.jpeg, xa = "";
if (ua.alfa) { xa = " /SMask " + (ma + la.length + na.length) + " 0 R"; na.push("<< /Type /XObject /Subtype /Image /Width " + Math.round(d(ua.pxW, 1)) + " /Height " + Math.round(d(ua.pxH, 1)) + " /ColorSpace /DeviceGray /BitsPerComponent 8 /Filter /FlateDecode /Length " + ua.alfa.length + " >>\nstream\n" + ua.alfa + "\nendstream"); }
F.push("<< /Type /XObject /Subtype /Image" + xa + " /Width " + Math.round(d(ua.pxW, 1)) + " /Height " + Math.round(d(ua.pxH, 1)) + " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /" + (va ? "FlateDecode" : "DCTDecode") + " /Length " + wa.length + " >>\nstream\n" + wa + "\nendstream"); });
na.forEach(function (ta) { F.push(ta); });
O.forEach(function (ta) { F.push(ta); });
T.forEach(function (ta) { F.push(ta || "null"); });
var oa = (R ? "%PDF-1.7" : H.length ? "%PDF-1.5" : "%PDF-1.4") + "\n%\xe2\xe3\xcf\xd3\n", pa = [];
F.forEach(function (ta, ua) { pa.push(oa.length); oa += (ua + 1) + " 0 obj\n" + ta + "\nendobj\n"; });
var qa = oa.length;
oa += "xref\n0 " + (F.length + 1) + "\n0000000000 65535 f \n";
pa.forEach(function (ta) { oa += ("0000000000" + ta).slice(-10) + " 00000 n \n"; });
oa += "trailer\n<< /Size " + (F.length + 1) + " /Root 1 0 R /Info 5 0 R >>\nstartxref\n" + qa + "\n%%EOF\n";
var ra = new Uint8Array(oa.length); for (var sa = 0; sa < oa.length; sa++) ra[sa] = oa.charCodeAt(sa) & 255;
return ra;
}
function A(C) {
var D = ""; for (var E = 0; E < C.length; E++) D += String.fromCharCode(C[E]);
var F = (D.match(/\/Type \/Page\b(?!s)/g) || []).length, G = [], H = [], I = [];
D.replace(/\/MediaBox \[0 0 ([\d.]+) ([\d.]+)\]/g, function (M, N, O) { H.push([Math.round(+N / b), Math.round(+O / b)]); return M; });
D.replace(/\/F[125] ([\d.]+) Tf[^(]*\(((?:\\.|[^\\)])*)\) Tj/g, function (M, N, O) { I.push(+N / b); G.push(O.replace(/\\(.)/g, "$1")); return M; });
var J = /startxref\n(\d+)\n%%EOF\s*$/.exec(D), K = !!J && D.substr(+J[1], 4) === "xref";
var L = (D.match(/\/Subtype \/Image\b/g) || []).length;
return { ok: /^%PDF-1\.\d/.test(D) && K, paginas: F, tamanhos: H, textos: G, corpos: I, imagens: L, camadas: (D.match(/\/Type \/OCG\b/g) || []).length };
}
var B = { pagina: u, paginas: y, pdf: z, ler: A, largura: i, PT: b };
a.SvgPdf = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
