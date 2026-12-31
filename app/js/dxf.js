/*RA:1b62af2893f44abc2633a28502cbdc53:c7de54b1a6fad080325dfac8d53920ca*/
(function (a) {
"use strict";
var b = { 0: 0, 1: 0.0254, 2: 0.3048, 4: 0.001, 5: 0.01, 6: 1, 7: 1000, 8: 0.0000254, 9: 0.0254 / 1000, 10: 0.9144 };
var c = 8;
var d = { LINE: 1, LWPOLYLINE: 1, POLYLINE: 1, ARC: 1, CIRCLE: 1, POINT: 1, VERTEX: 1, SEQEND: 1 };
var e = { LWPOLYLINE: 1, ARC: 1, CIRCLE: 1, TEXT: 1, MTEXT: 1, INSERT: 1, HATCH: 1, ATTRIB: 1 };
function f(p) {
var q = String(p || "");
if (q.indexOf("\n") < 0 && q.indexOf("\r") >= 0) q = q.replace(/\r/g, "\n");
this.t = q; this.p = 0; this.n = q.length;
}
f.prototype.linha = function () {
if (this.p >= this.n) return null;
var p = this.t.indexOf("\n", this.p); if (p < 0) p = this.n;
var q = this.t.slice(this.p, p); this.p = p + 1;
if (q.length && q.charCodeAt(q.length - 1) === 13) q = q.slice(0, -1);
return q;
};
f.prototype.par = function () {
for (;;) {
var p = this.linha(); if (p === null) return null;
var q = parseInt(p, 10);
if (isNaN(q)) continue;
var r = this.linha(); if (r === null) return null;
return [q, r.trim()];
}
};
function g(p, q, r, s, t, u, v) {
var w = s * Math.PI / 180, x = t * Math.PI / 180;
while (x <= w) x += Math.PI * 2;
var y = Math.max(4, Math.ceil((x - w) / (Math.PI / 8)));
var z = p + r * Math.cos(w), A = q + r * Math.sin(w);
for (var B = 1; B <= y; B++) {
var C = w + (x - w) * B / y;
var D = p + r * Math.cos(C), E = q + r * Math.sin(C);
u.push({ x1: z, y1: A, x2: D, y2: E, layer: v, curva: true });
z = D; A = E;
}
}
var h = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0, id: true };
function i(p, q) {
return { a: p.a * q.a + p.c * q.b, b: p.b * q.a + p.d * q.b, c: p.a * q.c + p.c * q.d, d: p.b * q.c + p.d * q.d, e: p.a * q.e + p.c * q.f + p.e, f: p.b * q.e + p.d * q.f + p.f };
}
var j = { a: -1, b: 0, c: 0, d: 1, e: 0, f: 0 };
function k(p, q, r) {
var s = parseFloat(r);
if (p.tipo === "HATCH") { if (q === 8) p.layer = r; else if (q === 67) { if (parseInt(r, 10) === 1) p.paper = true; } else if (q === 230) p.ez = s; else if (q === 2 && !p.padrao) p.padrao = r; p.raw.push([q, s, r]); return; }
if (p.tipo === "POLYLINE" && p._vert) {
if (q === 10) p._vert.x = s;
else if (q === 20) { p._vert.y = s; if (p._vert.x != null) { p.verts.push([p._vert.x, p._vert.y]); p._vert = { x: null, y: null }; } }
else if (q === 30) { var t = p.verts[p.verts.length - 1]; if (t && p._vert.x == null) t[3] = s; }
else if (q === 42) { var u = p.verts[p.verts.length - 1]; if (u) u[2] = s; }
else if (q === 8) p.layer = r;
else if (q === 70 && (parseInt(r, 10) & 1)) p.fechada = true;
return;
}
var v = p.tipo === "INSERT";
if (p.tipo === "DIMENSION") { if (q === 13) p.x13 = s; else if (q === 23) p.y23 = s; else if (q === 14) p.x14 = s; else if (q === 24) p.y24 = s; else if (q === 42) p.medida = s; else if (q === 1) { p.txt = r; return; } }
switch (q) {
case 8: p.layer = r; break;
case 67: if (parseInt(r, 10) === 1) p.paper = true; break;
case 2: if (v || p.tipo === "ATTRIB") p.nome = r; break;
case 10: if (p.tipo === "LWPOLYLINE") p.verts.push([s, null, 0]); else p.x10 = s; break;
case 20:
if (p.tipo === "LWPOLYLINE") { var w = p.verts[p.verts.length - 1]; if (w && w[1] === null) w[1] = s; }
else p.y20 = s; break;
case 11: p.x11 = s; break;
case 21: p.y21 = s; break;
case 30: p.z10 = s; break;
case 31: p.z11 = s; break;
case 38: p.elev = s; break;
case 40: p.r = s; break;
case 41: if (v) p.sx = s; break;
case 42: if (p.tipo === "LWPOLYLINE") { var x = p.verts[p.verts.length - 1]; if (x) x[2] = s; } else if (v) p.sy = s; break;
case 43: if (v) p.sz = s; break;
case 44: if (v) p.dc = s; break;
case 45: if (v) p.dl = s; break;
case 50: p.a0 = s; break;
case 51: p.a1 = s; break;
case 66: if (v && parseInt(r, 10) === 1) p.temAtrib = true; break;
case 70: if (v) p.nc = parseInt(r, 10) || 1; else if (parseInt(r, 10) & 1) p.fechada = true; break;
case 71: if (v) p.nl = parseInt(r, 10) || 1; break;
case 230: p.ez = s; break;
case 1: p.txt = (p.txt || "") + r; break;
case 3: p.txt = (p.txt || "") + r; break;
}
}
function l(p) {
var q = [], r = 0, s = p.length;
while (r < s && p[r][0] !== 91) r++;
if (r >= s) return q;
var t = p[r][1] | 0; r++;
function u(K, L, M, N, O, P, Q) {
if (!P) { var R = -O, S = -N; N = R; O = S; }
var T = N * Math.PI / 180, U = O * Math.PI / 180; while (U <= T) U += Math.PI * 2;
var V = Math.max(3, Math.ceil((U - T) / (Math.PI / 8)));
for (var W = 0; W <= V; W++) { var X = T + (U - T) * W / V; Q.push([K + M * Math.cos(X), P ? L + M * Math.sin(X) : L - M * Math.sin(X)]); }
if (!P) { }
}
for (var v = 0; v < t && r < s; v++) {
while (r < s && p[r][0] !== 92) r++;
if (r >= s) break;
var w = p[r][1] | 0; r++;
var x = [];
if (w & 2) {
var y = 0, z = 0;
while (r < s && p[r][0] !== 93) { if (p[r][0] === 72) y = p[r][1] | 0; r++; }
z = r < s ? p[r][1] | 0 : 0; r++;
for (var A = 0; A < z && r < s; A++) {
var B = null, C = null;
while (r < s && p[r][0] !== 10) r++;
if (r < s) { B = p[r][1]; r++; }
if (r < s && p[r][0] === 20) { C = p[r][1]; r++; }
if (y && r < s && p[r][0] === 42) r++;
if (B != null && C != null) x.push([B, C]);
}
} else {
while (r < s && p[r][0] !== 93) r++;
var D = r < s ? p[r][1] | 0 : 0; r++;
for (var E = 0; E < D && r < s; E++) {
while (r < s && p[r][0] !== 72) r++;
if (r >= s) break;
var F = p[r][1] | 0; r++;
var G = {};
while (r < s && p[r][0] !== 72 && p[r][0] !== 97 && p[r][0] !== 92) {
var H = p[r][0];
if (G[H] === undefined) G[H] = p[r][1];
r++;
if (F === 1 && G[21] !== undefined) break;
if (F === 2 && G[73] !== undefined) break;
}
if (F === 1 && G[10] !== undefined) { if (!x.length) x.push([G[10], G[20]]); x.push([G[11], G[21]]); }
else if (F === 2 && G[40] > 0) { var I = []; u(G[10], G[20], G[40], G[50] || 0, G[51] || 0, G[73] !== 0, I); for (var J = 0; J < I.length; J++) x.push(I[J]); }
}
}
while (r < s && p[r][0] !== 97) { if (p[r][0] === 92) break; r++; }
if (x.length >= 3) q.push(x);
}
return q;
}
function m(p) {
return String(p || "").replace(/\\U\+([0-9A-Fa-f]{4})/g, function (q, r) { return String.fromCharCode(parseInt(r, 16)); })
.replace(/%%[cC]/g, "Ø").replace(/%%[dD]/g, "°").replace(/%%[pP]/g, "±").replace(/%%%/g, "%");
}
function n(p) { var q = 0; for (var r = 0; r < p.length; r++) { var s = p[r], t = p[(r + 1) % p.length]; q += s[0] * t[1] - t[0] * s[1]; } return Math.abs(q) / 2; }
var o = {
UNIDADES: b,
_decodTxt: m,
_job: function (p, q) {
q = q || {};
var r = new f(p);
var s = [], t = [], u = {}, v = 0, w = [];
var x = [], y = [], z = {}, A = [], B = [];
var C = { ignoradas: {} }, D = { dimensoes: 0, blocosFaltando: {}, ciclos: 0, profundos: 0, atributos: 0 };
var E = "", F, G = false, H = false;
var I = null, J = false, K = null, L = null, M = null;
function N() {
if (!K) return;
var X = K; K = null;
if (X.tipo === "ATTRIB") { if (L && X.nome) { L.atribs = L.atribs || {}; L.atribs[X.nome] = m(X.txt); } if (M === A) D.atributos++; return; }
if (X.tipo === "SEQEND" && L) { L = null; return; }
if (X.tipo === "VERTEX" || X.tipo === "SEQEND" || X.tipo === "ENDBLK" || X.tipo === "ATTDEF") { if (X.tipo === "ATTDEF") C.ignoradas.ATTDEF = (C.ignoradas.ATTDEF || 0) + 0; return; }
L = (X.tipo === "INSERT" && X.temAtrib) ? X : null;
if (M) M.push(X);
}
var O = false;
function P(X) {
var Y = 0;
while (!O && Y++ < X) {
F = r.par(); if (F === null) { N(); O = true; break; }
var Z = F[0], _ = F[1];
if (Z === 0 && _ === "SECTION") { N(); G = true; E = ""; continue; }
if (G && Z === 2) { E = _; G = false; M = E === "ENTITIES" ? A : null; continue; }
if (Z === 0 && _ === "ENDSEC") { N(); if (E === "ENTITIES") { E = ""; M = null; } else { E = ""; M = null; } I = null; continue; }
if (Z === 0 && _ === "EOF") { N(); O = true; break; }
if (E === "HEADER") {
if (Z === 9) H = _ === "$INSUNITS";
else if (H && Z === 70) { v = parseInt(_, 10) || 0; H = false; }
continue;
}
if (E === "BLOCKS") {
if (Z === 0 && _ === "BLOCK") { N(); I = { nome: "", bx: 0, by: 0, ents: [] }; J = true; M = null; continue; }
if (Z === 0 && _ === "ENDBLK") { N(); if (I && I.nome) z[I.nome] = I; I = null; J = false; M = null; continue; }
if (J) {
if (Z === 0) { J = false; M = I ? I.ents : null; }
else { if (Z === 2 && I) I.nome = _; else if (Z === 10 && I) I.bx = parseFloat(_) || 0; else if (Z === 20 && I) I.by = parseFloat(_) || 0; continue; }
}
if (!I) continue;
} else if (E !== "ENTITIES") continue;
if (Z === 0) {
if (_ === "VERTEX" && K && K.tipo === "POLYLINE") { K._vert = { x: null, y: null }; continue; }
if (_ === "SEQEND" && K && K.tipo === "POLYLINE") { N(); continue; }
N();
K = { tipo: _, verts: [] };
if (_ === "HATCH") K.raw = [];
continue;
}
if (K) k(K, Z, _);
}
return O;
}
var Q = {};
function R(X, Y) {
if (Q[X] !== undefined) return Q[X];
Q[X] = null;
var Z = z[X]; if (!Z) return null;
var _ = { segs: [], x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
var $ = { a: 1, b: 0, c: 0, d: 1, e: -Z.bx, f: -Z.by };
Z.ents.forEach(function (ba) { S(ba, $, null, 1, X, Y.concat([X]), _); });
var aa = isFinite(_.x0) ? { x0: _.x0, y0: _.y0, x1: _.x1, y1: _.y1 } : null;
Q[X] = aa;
return aa;
}
function S(X, Y, Z, _, $, aa, ba) {
if (_ === 0 && X.paper) { C.ignoradas["paper-space"] = (C.ignoradas["paper-space"] || 0) + 1; return; }
var ca = X.layer || "0";
if (Z && ca === "0") ca = Z;
if (X.ez < 0 && e[X.tipo]) Y = i(Y, j);
var da = !!ba || _ === 0 || q.blocos === true;
var ea = Y === h;
function fa(ua, va) { return ea ? [ua, va] : [Y.a * ua + Y.c * va + Y.e, Y.b * ua + Y.d * va + Y.f]; }
var ga = isFinite(X.elev) ? X.elev : (isFinite(X.z10) ? X.z10 : null);
function ha(ua, va, wa, xa, ya, za, Aa) {
if (!isFinite(ua) || !isFinite(va) || !isFinite(wa) || !isFinite(xa)) return;
if (ua === wa && va === xa) return;
if (!ea) { var Ba = fa(ua, va), Ca = fa(wa, xa); ua = Ba[0]; va = Ba[1]; wa = Ca[0]; xa = Ca[1]; }
if (ba) {
if (ua < ba.x0) ba.x0 = ua; if (wa < ba.x0) ba.x0 = wa; if (va < ba.y0) ba.y0 = va; if (xa < ba.y0) ba.y0 = xa;
if (ua > ba.x1) ba.x1 = ua; if (wa > ba.x1) ba.x1 = wa; if (va > ba.y1) ba.y1 = va; if (xa > ba.y1) ba.y1 = xa;
return;
}
var Da = { x1: ua, y1: va, x2: wa, y2: xa, layer: ca, curva: !!ya };
if ($) Da.bloco = $;
if (ea && za != null && Aa != null && isFinite(za) && isFinite(Aa)) { Da.z1 = za; Da.z2 = Aa; }
s.push(Da);
u[ca] = (u[ca] || 0) + 1;
}
var ia = X.tipo;
if (ia === "INSERT") { T(X, Y, ca, _, $, aa, ba); return; }
if (ia === "DIMENSION") { if (!ba) { D.dimensoes++; if (isFinite(X.x13) && isFinite(X.x14)) { var ja = fa(X.x13, X.y23 || 0), ka = fa(X.x14, X.y24 || 0); B.push({ x1: ja[0], y1: ja[1], x2: ka[0], y2: ka[1], medida: isFinite(X.medida) ? X.medida : null, texto: X.txt ? m(X.txt) : "", layer: ca }); } if (_ === 0) C.ignoradas.DIMENSION = (C.ignoradas.DIMENSION || 0) + 1; } return; }
if (ia === "HATCH") {
if (!ba && da) {
var la = l(X.raw || []).map(function (ua) { return ua.map(function (va) { return fa(va[0], va[1]); }); });
if (la.length) y.push({ layer: ca, padrao: X.padrao || "", contornos: la, bloco: $ || "" });
}
if (_ === 0) C.ignoradas.HATCH = (C.ignoradas.HATCH || 0) + 1;
return;
}
if (!da) return;
if (ia === "LINE") ha(X.x10, X.y20, X.x11, X.y21, false, X.z10, isFinite(X.z11) ? X.z11 : X.z10);
else if (ia === "POINT") { if (!ba && isFinite(X.x10) && isFinite(X.y20)) { var ma = fa(X.x10, X.y20); w.push({ x: ma[0], y: ma[1], z: isFinite(X.z10) ? X.z10 : null, layer: ca }); } }
else if (ia === "LWPOLYLINE" || ia === "POLYLINE") {
var na = X.verts || [];
var oa = function (ua, va) {
var wa = ua[2] || 0;
var xa = isFinite(ua[3]) ? ua[3] : ga, ya = isFinite(va[3]) ? va[3] : ga;
if (!wa || !isFinite(wa)) { ha(ua[0], ua[1], va[0], va[1], false, xa, ya); return; }
var za = 4 * Math.atan(wa);
var Aa = va[0] - ua[0], Ba = va[1] - ua[1], Ca = Math.sqrt(Aa * Aa + Ba * Ba) / 2;
if (!(Ca > 0)) return;
var Da = wa * Ca;
var Ea = (Ca * Ca + Da * Da) / (2 * Math.abs(Da) || 1e-12);
var Fa = (ua[0] + va[0]) / 2, Ga = (ua[1] + va[1]) / 2;
var Ha = -Ba / (2 * Ca), Ia = Aa / (2 * Ca);
var Ja = wa > 0 ? 1 : -1;
var Ka = Fa - Ha * (Ea - Math.abs(Da)) * Ja, La = Ga - Ia * (Ea - Math.abs(Da)) * Ja;
var Ma = Math.atan2(ua[1] - La, ua[0] - Ka), Na = Math.max(3, Math.ceil(Math.abs(za) / (Math.PI / 8)));
var Oa = ua[0], Pa = ua[1];
for (var Qa = 1; Qa <= Na; Qa++) {
var Ra = Ma + za * Qa / Na;
var Sa = Ka + Ea * Math.cos(Ra), Ta = La + Ea * Math.sin(Ra);
ha(Oa, Pa, Sa, Ta, true, xa, ya); Oa = Sa; Pa = Ta;
}
};
for (var pa = 0; pa + 1 < na.length; pa++) oa(na[pa], na[pa + 1]);
if (X.fechada && na.length > 2) oa(na[na.length - 1], na[0]);
}
else if ((ia === "ARC" || ia === "CIRCLE") && X.r > 0) {
var qa = [];
g(X.x10, X.y20, X.r, ia === "ARC" ? (X.a0 || 0) : 0, ia === "ARC" ? (X.a1 != null ? X.a1 : 360) : 360, qa, ca);
for (var ra = 0; ra < qa.length; ra++) ha(qa[ra].x1, qa[ra].y1, qa[ra].x2, qa[ra].y2, true, ga, ga);
}
if (ba) return;
if ((ia === "TEXT" || ia === "MTEXT") && X.txt) {
var sa = fa(X.x10 || 0, X.y20 || 0);
var ta = { txt: m(X.txt).replace(/\\P/g, " ").replace(/\{[^}]*\}|\\[A-Za-z][^;]*;/g, "").trim(), x: sa[0], y: sa[1], layer: ca };
if ($) ta.bloco = $;
t.push(ta);
}
else if (_ === 0 && ia && !d[ia] && ia !== "TEXT" && ia !== "MTEXT") C.ignoradas[ia] = (C.ignoradas[ia] || 0) + 1;
}
function T(X, Y, Z, _, $, aa, ba) {
if (_ === 0) C.ignoradas.INSERT = (C.ignoradas.INSERT || 0) + 1;
var ca = X.nome || "", da = z[ca];
if (!da) { if (!ba) D.blocosFaltando[ca] = (D.blocosFaltando[ca] || 0) + 1; return; }
if (aa.indexOf(ca) >= 0) { D.ciclos++; return; }
if (_ >= c) { D.profundos++; return; }
var ea = isFinite(X.sx) && X.sx !== 0 ? X.sx : 1, fa = isFinite(X.sy) && X.sy !== 0 ? X.sy : 1;
var ga = (X.a0 || 0) * Math.PI / 180, ha = Math.cos(ga), ia = Math.sin(ga);
var ja = Math.max(1, X.nc || 1), ka = Math.max(1, X.nl || 1), la = X.dc || 0, ma = X.dl || 0;
for (var na = 0; na < ja; na++) for (var oa = 0; oa < ka; oa++) {
var pa = na * la, qa = oa * ma;
var ra = (X.x10 || 0) + pa * ha - qa * ia, sa = (X.y20 || 0) + pa * ia + qa * ha;
var ta = ea * ha, ua = ea * ia, va = -fa * ia, wa = fa * ha;
var xa = { a: ta, b: ua, c: va, d: wa, e: ra - (ta * da.bx + va * da.by), f: sa - (ua * da.bx + wa * da.by) };
var ya = i(Y, xa);
if (!ba) {
var za = R(ca, aa), Aa = { nome: ca, layer: Z, x: 0, y: 0, rot: 0, sx: ea, sy: fa, espelhado: (ya.a * ya.d - ya.b * ya.c) < 0, atribs: X.atribs ? JSON.parse(JSON.stringify(X.atribs)) : {}, nivel: _, pai: $ || "" };
Aa.x = Y.a * ra + Y.c * sa + Y.e; Aa.y = Y.b * ra + Y.d * sa + Y.f;
Aa.rot = Math.round(Math.atan2(ya.b, ya.a) * 180 / Math.PI * 1000) / 1000;
if (za) {
var Ba = (za.x0 + za.x1) / 2, Ca = (za.y0 + za.y1) / 2;
var Da = i(ya, { a: 1, b: 0, c: 0, d: 1, e: da.bx, f: da.by });
Aa.cx = Da.a * Ba + Da.c * Ca + Da.e; Aa.cy = Da.b * Ba + Da.d * Ca + Da.f;
var Ea = Math.sqrt(Math.abs(ya.a * ya.d - ya.b * ya.c)) || 1, Fa = Math.sqrt(ya.a * ya.a + ya.b * ya.b), Ga = Math.sqrt(ya.c * ya.c + ya.d * ya.d);
Aa.w = (za.x1 - za.x0) * (Fa || Ea); Aa.h = (za.y1 - za.y0) * (Ga || Ea);
}
x.push(Aa);
z[ca].usos = (z[ca].usos || 0) + 1;
if (q.blocos === true && X.atribs) Object.keys(X.atribs).forEach(function (Ja) { if (X.atribs[Ja]) t.push({ txt: X.atribs[Ja], x: Aa.x, y: Aa.y, layer: Z, bloco: ca, atrib: Ja }); });
}
var Ha = aa.concat([ca]);
for (var Ia = 0; Ia < da.ents.length; Ia++) S(da.ents[Ia], ya, Z, _ + 1, ca, Ha, ba);
}
}
var U = 0;
function V(X) {
var Y = 0;
while (U < A.length && Y++ < X) S(A[U++], h, null, 0, "", [], null);
return U >= A.length;
}
function W() {
var X = Infinity, Y = Infinity, Z = -Infinity, _ = -Infinity;
s.forEach(function (da) {
if (da.x1 < X) X = da.x1; if (da.x2 < X) X = da.x2;
if (da.y1 < Y) Y = da.y1; if (da.y2 < Y) Y = da.y2;
if (da.x1 > Z) Z = da.x1; if (da.x2 > Z) Z = da.x2;
if (da.y1 > _) _ = da.y1; if (da.y2 > _) _ = da.y2;
});
var $, aa;
if (q.fatorUnidade > 0) { $ = q.fatorUnidade; aa = "usuario"; }
else if (v && b[v]) { $ = b[v]; aa = "insunits"; }
else {
var ba = Math.max(Z - X, _ - Y) || 0;
if (ba > 2000) { $ = 0.001; aa = "heuristica-mm"; }
else if (ba > 200) { $ = 0.01; aa = "heuristica-cm"; }
else { $ = 1; aa = "heuristica-m"; }
}
if ($ > 0 && $ !== 1) {
s.forEach(function (da) { da.x1 *= $; da.y1 *= $; da.x2 *= $; da.y2 *= $; if (da.z1 != null) { da.z1 *= $; da.z2 *= $; } });
w.forEach(function (da) { da.x *= $; da.y *= $; if (da.z != null) da.z *= $; });
t.forEach(function (da) { da.x *= $; da.y *= $; });
B.forEach(function (da) { da.x1 *= $; da.y1 *= $; da.x2 *= $; da.y2 *= $; if (da.medida != null) da.medida *= $; });
x.forEach(function (da) { da.x *= $; da.y *= $; if (da.cx != null) { da.cx *= $; da.cy *= $; da.w *= $; da.h *= $; } });
y.forEach(function (da) { da.contornos.forEach(function (ea) { ea.forEach(function (fa) { fa[0] *= $; fa[1] *= $; }); }); });
X *= $; Y *= $; Z *= $; _ *= $;
}
y.forEach(function (da) { da.area = da.contornos.reduce(function (ea, fa) { return ea + n(fa); }, 0); });
var ca = {};
Object.keys(z).forEach(function (da) { ca[da] = { n: z[da].ents.length, usos: z[da].usos || 0 }; });
return {
segmentos: s, textos: t, layers: u, pontos: w,
unidade: { insunits: v, fator: $, origem: aa },
extents: s.length ? { x0: X, y0: Y, x1: Z, y1: _ } : null,
inserts: x, hachuras: y, blocos: ca, cotas: B,
stats: { segmentos: s.length, textos: t.length, ignoradas: C.ignoradas, inserts: x.length, hachuras: y.length, dimensoes: D.dimensoes, blocos: Object.keys(z).length, blocosFaltando: D.blocosFaltando, ciclos: D.ciclos, profundos: D.profundos, atributos: D.atributos }
};
}
return {
passo1: P, passo2: V, concluir: W,
prog: function () { return { pos: r.p, n: r.n, topo: U, ntopo: A.length }; }
};
}
};
o.parse = function (p, q) {
var r = o._job(p, q);
while (!r.passo1(1e9)) { }
while (!r.passo2(1e9)) { }
return r.concluir();
};
o.parseAsync = function (p, q, r, s, t) {
var u, v = 1;
try { u = o._job(p, q); } catch (x) { s(null, x.message || String(x)); return; }
function w() {
try {
if (t && t()) { s(null, "cancelado"); return; }
var x, y;
if (v === 1) { y = u.passo1(20000); x = u.prog(); if (r) r(x.n ? Math.min(1, x.pos / x.n) * 0.6 : 0, "linhas"); if (y) v = 2; }
else { y = u.passo2(4000); x = u.prog(); if (r) r(0.6 + (x.ntopo ? x.topo / x.ntopo : 1) * 0.4, "geometria"); if (y) { s(u.concluir(), null); return; } }
setTimeout(w, 0);
} catch (z) { s(null, z.message || String(z)); }
}
w();
};
a.DXF = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : globalThis);
