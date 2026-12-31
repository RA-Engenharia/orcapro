/*RA:657f1434da63ae0f5e2e6ad1a769ab66:084ccb2b2c03c0d6868bbfc6ea367b2b*/
(function (a) {
"use strict";
function b(wb, xb) { var yb = Number(wb); return isFinite(yb) ? yb : xb; }
function c(wb) { return typeof wb === "number" && isFinite(wb); }
function d(wb) { return Math.round(wb * 10000) / 10000; }
function e(wb, xb) { return { x: wb, z: xb }; }
function f(wb, xb) { var yb = wb.x - xb.x, zb = wb.z - xb.z; return Math.sqrt(yb * yb + zb * zb); }
function g(wb) { return JSON.parse(JSON.stringify(wb)); }
function h(wb) { var xb = wb % (2 * Math.PI); if (xb <= -Math.PI) xb += 2 * Math.PI; if (xb > Math.PI) xb -= 2 * Math.PI; return xb; }
function i(wb) { return { x: Math.cos(wb), z: -Math.sin(wb) }; }
function j(wb) { return { x: Math.sin(wb), z: Math.cos(wb) }; }
function k(wb, xb, yb) { return e(wb.x + xb.x * yb, wb.z + xb.z * yb); }
function l(wb, xb) { return wb.x * xb.x + wb.z * xb.z; }
function m(wb, xb, yb) {
var zb = yb.x - xb.x, Ab = yb.z - xb.z, Bb = zb * zb + Ab * Ab;
if (Bb < 1e-12) return { t: 0, p: e(xb.x, xb.z), d: f(wb, xb) };
var Cb = ((wb.x - xb.x) * zb + (wb.z - xb.z) * Ab) / Bb, Db = e(xb.x + zb * Cb, xb.z + Ab * Cb);
return { t: Cb, p: Db, d: f(wb, Db) };
}
function n(wb, xb, yb) {
var zb = m(wb, xb, yb);
if (zb.t < 0) return f(wb, xb);
if (zb.t > 1) return f(wb, yb);
return zb.d;
}
function o(wb, xb, yb, zb) {
var Ab = xb.x - wb.x, Bb = xb.z - wb.z, Cb = zb.x - yb.x, Db = zb.z - yb.z;
var Eb = Ab * Db - Bb * Cb;
if (Math.abs(Eb) < 1e-10) return null;
var Fb = yb.x - wb.x, Gb = yb.z - wb.z;
var Hb = (Fb * Db - Gb * Cb) / Eb, Ib = (Fb * Bb - Gb * Ab) / Eb;
var Jb = 1e-9;
if (Hb < -Jb || Hb > 1 + Jb || Ib < -Jb || Ib > 1 + Jb) return null;
return e(wb.x + Ab * Hb, wb.z + Bb * Hb);
}
function p(wb, xb, yb, zb) {
var Ab = xb.x * zb.z - xb.z * zb.x;
if (Math.abs(Ab) < 1e-10) return null;
var Bb = yb.x - wb.x, Cb = yb.z - wb.z, Db = (Bb * zb.z - Cb * zb.x) / Ab;
return e(wb.x + xb.x * Db, wb.z + xb.z * Db);
}
function q(wb, xb, yb, zb) {
var Ab = zb.x - yb.x, Bb = zb.z - yb.z, Cb = xb.x * Bb - xb.z * Ab;
if (Math.abs(Cb) < 1e-10) return -1;
var Db = yb.x - wb.x, Eb = yb.z - wb.z;
var Fb = (Db * Bb - Eb * Ab) / Cb, Gb = (Db * xb.z - Eb * xb.x) / Cb;
if (Gb < -1e-9 || Gb > 1 + 1e-9 || Fb < 1e-6) return -1;
return Fb;
}
function r(wb) { var xb = wb % (2 * Math.PI); return xb < 0 ? xb + 2 * Math.PI : xb; }
function s(wb, xb) { if (!xb || !c(xb.a0) || !c(xb.a1)) return true; var yb = r(xb.a1 - xb.a0); if (yb < 1e-9) yb = 2 * Math.PI; return r(wb - xb.a0) <= yb + 1e-9; }
function t(wb, xb) { return e(wb.c.x + wb.r * Math.cos(xb), wb.c.z + wb.r * Math.sin(xb)); }
function u(wb, xb) {
var yb = wb.x - xb.c.x, zb = wb.z - xb.c.z, Ab = Math.sqrt(yb * yb + zb * zb);
if (!(xb.r > 0) || Ab <= xb.r + 1e-9) return [];
var Bb = Math.atan2(zb, yb), Cb = Math.acos(xb.r / Ab);
return [Bb + Cb, Bb - Cb].filter(function (Db) { return s(Db, xb); }).map(function (Db) { return t(xb, Db); });
}
function v(wb) {
var xb = -b(wb.rot, 0), yb = [];
for (var zb = 0; zb < 4; zb++) { var Ab = xb + zb * Math.PI / 2; if (s(Ab, wb)) yb.push(t(wb, Ab)); }
return yb;
}
function w(wb) {
var xb = 0, yb = 0, zb = 0, Ab = wb ? wb.length : 0;
for (var Bb = 0; Bb < Ab; Bb++) {
var Cb = wb[Bb], Db = wb[(Bb + 1) % Ab], Eb = Cb.x * Db.z - Db.x * Cb.z;
xb += Eb; yb += (Cb.x + Db.x) * Eb; zb += (Cb.z + Db.z) * Eb;
}
if (Math.abs(xb) < 1e-12) return Ab ? H(wb) : null;
return e(yb / (3 * xb), zb / (3 * xb));
}
function x(wb, xb, yb) {
var zb = wb.x, Ab = wb.z, Bb = xb.x, Cb = xb.z, Db = yb.x, Eb = yb.z;
var Fb = 2 * (zb * (Cb - Eb) + Bb * (Eb - Ab) + Db * (Ab - Cb)); if (Math.abs(Fb) < 1e-12) return null;
var Gb = ((zb * zb + Ab * Ab) * (Cb - Eb) + (Bb * Bb + Cb * Cb) * (Eb - Ab) + (Db * Db + Eb * Eb) * (Ab - Cb)) / Fb;
var Hb = ((zb * zb + Ab * Ab) * (Db - Bb) + (Bb * Bb + Cb * Cb) * (zb - Db) + (Db * Db + Eb * Eb) * (Bb - zb)) / Fb;
var Ib = e(Gb, Hb), Jb = f(Ib, wb), Kb = Math.atan2(Ab - Hb, zb - Gb), Lb = Math.atan2(Cb - Hb, Bb - Gb), Mb = Math.atan2(Eb - Hb, Db - Gb);
var Nb = { c: Ib, r: Jb, a0: Kb, a1: Mb };
if (!s(Lb, Nb)) Nb = { c: Ib, r: Jb, a0: Mb, a1: Kb };
return Nb;
}
function y(wb, xb) { return wb && xb && c(wb.x) && c(xb.x) ? e(d((wb.x + xb.x) / 2), d((wb.z + xb.z) / 2)) : null; }
function z(wb) {
var xb = Array.isArray(wb) && wb.length ? wb : [90], yb = {}, zb = [];
xb.forEach(function (Ab) { Ab = b(Ab, 90); if (!(Ab > 0)) return; for (var Bb = 0; Bb < 180 - 1e-9; Bb += Ab) { var Cb = Math.round(Bb * 1000); if (yb[Cb]) continue; yb[Cb] = 1; var Db = Bb * Math.PI / 180; zb.push(e(Math.cos(Db), -Math.sin(Db))); } });
return zb;
}
function A(wb) {
var xb = [], yb = [], zb = [], Ab = [];
(wb || []).forEach(function (Bb) {
if (!Bb) return;
if (Bb.circ && Bb.circ.c && Bb.circ.r > 0) { var Cb = { c: e(b(Bb.circ.c.x, 0), b(Bb.circ.c.z, 0)), r: +Bb.circ.r, a0: Bb.circ.a0, a1: Bb.circ.a1, rot: 0, id: Bb.id }; B(Cb, Bb.id, yb, zb); return; }
var Db = (Bb.pts || []).map(function (Hb) { return e(b(Hb.x, 0), b(Hb.z, 0)); });
if (Db.length < 2) { if (Db.length === 1) yb.push({ p: Db[0], tipo: "no", id: Bb.id }); return; }
if (Bb.fechado && Db.length >= 3) { D(Db, Bb.id, "face", xb, yb); yb.push({ p: w(Db), tipo: "centroide", id: Bb.id }); }
else {
for (var Eb = 0; Eb + 1 < Db.length; Eb++) { var Fb = Db[Eb], Gb = Db[Eb + 1]; if (f(Fb, Gb) < 1e-6) continue; xb.push({ a: Fb, b: Gb, id: Bb.id, k: "face" }); yb.push({ p: e((Fb.x + Gb.x) / 2, (Fb.z + Gb.z) / 2), tipo: "meio", id: Bb.id }); }
Db.forEach(function (Hb) { yb.push({ p: Hb, tipo: "fim", id: Bb.id }); });
}
Ab.push({ id: Bb.id });
});
return { els: Ab, segs: xb, pontos: yb, circs: zb };
}
function B(wb, xb, yb, zb) {
wb.id = xb; zb.push(wb);
yb.push({ p: wb.c, tipo: "centro", id: xb });
v(wb).forEach(function (Ab) { yb.push({ p: Ab, tipo: "quadrante", id: xb }); });
if (c(wb.a0) && c(wb.a1)) { yb.push({ p: t(wb, wb.a0), tipo: "fim", id: xb }, { p: t(wb, wb.a1), tipo: "fim", id: xb }); }
}
function C(wb, xb, yb, zb, Ab) {
return [k(k(wb, xb, -zb), yb, -Ab), k(k(wb, xb, zb), yb, -Ab), k(k(wb, xb, zb), yb, Ab), k(k(wb, xb, -zb), yb, Ab)];
}
function D(wb, xb, yb, zb, Ab) {
for (var Bb = 0; Bb < wb.length; Bb++) {
var Cb = wb[Bb], Db = wb[(Bb + 1) % wb.length];
if (f(Cb, Db) < 1e-6) continue;
zb.push({ a: Cb, b: Db, id: xb, k: yb });
Ab.push({ p: Cb, tipo: "fim", id: xb });
Ab.push({ p: e((Cb.x + Db.x) / 2, (Cb.z + Db.z) / 2), tipo: "meio", id: xb });
}
}
function E(wb) { return wb && c(wb.cx) && c(wb.cz) && c(wb.comprimento) && c(wb.espessura); }
function F(wb, xb, yb) {
if (!wb || wb.id == null) return null;
var zb = [], Ab = [], Bb = [], Cb = [], Db = wb.id, Eb = 0, Fb;
if (wb.planos && wb.planos.length) {
wb.planos.forEach(function (cc) {
var dc = i(b(cc.rotY, 0)), ec = j(b(cc.rotY, 0));
var fc = C(e(cc.cx, cc.cz), dc, ec, b(cc.comprimento, 0) / 2, b(cc.largura, 0) * Math.abs(Math.cos(b(cc.rotX, 0))) / 2);
D(fc, Db, "face", zb, Ab); Bb = Bb.concat(fc);
});
Eb = b(wb.planos[0].rotY, 0);
Fb = c(wb.x0) && c(wb.x1) ? e((wb.x0 + wb.x1) / 2, (wb.z0 + wb.z1) / 2) : H(Bb);
Ab.push({ p: Fb, tipo: "centro", id: Db });
return { id: Db, tipo: "cobertura", centro: Fb, rotY: Eb, cantos: Bb, segs: zb, pontos: Ab, circs: Cb };
}
var Gb = c(wb.cy) && c(wb.altura) ? [wb.cy - wb.altura / 2, wb.cy + wb.altura / 2] : null;
function Hb(cc) { if (Gb) cc.forEach(function (dc) { dc.yr = Gb; }); return cc; }
if (Array.isArray(wb.contorno) && wb.contorno.length >= 3 && wb.tipo === "laje") {
Bb = wb.contorno.map(function (cc) { return Array.isArray(cc) ? e(b(cc[0], 0), b(cc[1], 0)) : e(b(cc.x, 0), b(cc.z, 0)); });
D(Bb, Db, "face", zb, Ab); Hb(zb);
Fb = w(Bb); Ab.push({ p: Fb, tipo: "centroide", id: Db });
return { id: Db, tipo: "laje", centro: Fb, rotY: b(wb.rotY, 0), cantos: Bb, segs: zb, pontos: Ab, circs: Cb };
}
if (E(wb)) {
Eb = b(wb.rotY, 0); Fb = e(wb.cx, wb.cz);
var Ib = i(Eb), Jb = j(Eb), Kb = wb.comprimento / 2, Lb = wb.espessura / 2;
Bb = C(Fb, Ib, Jb, Kb, Lb);
var Mb = wb.perfil, Nb = Mb && (Mb.forma === "circ" ? b(Mb.d, 0) / 2 : Mb.forma === "tubo-circ" ? b(Mb.D, 0) / 2 : 0);
if (Nb > 0) {
B({ c: Fb, r: Nb, rot: Eb }, Db, Ab, Cb); Cb[Cb.length - 1].yr = Gb;
return { id: Db, tipo: wb.tipo || "caixa", centro: Fb, rotY: Eb, cantos: Bb, segs: zb, pontos: Ab, circs: Cb, hospedada: false };
}
D(Bb, Db, "face", zb, Ab);
var Ob = wb.tipo === "metal" && wb.metal && wb.metal.kind === "perfil" && wb.metal.ex && Math.abs(b(wb.metal.ex.y, 0)) < 0.9 && Math.abs(b(wb.metal.ex.z, 0)) < 1e-6;
if (wb.tipo === "parede" || wb.tipo === "viga" || Ob) {
var Pb = k(Fb, Ib, -Kb), Qb = k(Fb, Ib, Kb);
zb.push({ a: Pb, b: Qb, id: Db, k: "eixo" });
Ab.push({ p: Pb, tipo: "fim", id: Db, eixo: true }, { p: Qb, tipo: "fim", id: Db, eixo: true }, { p: Fb, tipo: "meio", id: Db, eixo: true });
if (wb.arco && wb.arco.m && c(wb.arco.m.x)) { var Rb = x(Pb, e(wb.arco.m.x, wb.arco.m.z), Qb); if (Rb) { B(Rb, Db, Ab, Cb); Rb.yr = Gb; } }
} else Ab.push({ p: Fb, tipo: "centro", id: Db });
Hb(zb);
var Sb = (c(wb.cy) && c(wb.altura)) ? (wb.tipo === "viga" ? wb.cy + wb.altura / 2 : wb.tipo === "parede" ? wb.cy - wb.altura / 2 : (Ob ? wb.cy : null)) : null;
var Tb = wb.tipo === "viga" ? "topo" : wb.tipo === "parede" ? "base" : "eixo";
if (Sb != null) { zb.forEach(function (cc) { cc.ya = Sb; cc.kya = Tb; }); Ab.forEach(function (cc) { cc.y = Sb; cc.ky = Tb; }); }
return { id: Db, tipo: wb.tipo || "caixa", centro: Fb, rotY: Eb, cantos: Bb, segs: zb, pontos: Ab, circs: Cb, hospedada: false, ya: Sb };
}
if (yb && c(wb.x0) && c(wb.z0) && c(wb.x1) && c(wb.z1) && wb.tipo == null && wb.nome != null) {
var Ub = e(wb.x0, wb.z0), Vb = e(wb.x1, wb.z1);
if (f(Ub, Vb) < 1e-6) return null;
zb.push({ a: Ub, b: Vb, id: Db, k: "eixo-grade" });
Ab.push({ p: Ub, tipo: "fim", id: Db }, { p: Vb, tipo: "fim", id: Db }, { p: e((Ub.x + Vb.x) / 2, (Ub.z + Vb.z) / 2), tipo: "meio", id: Db });
return { id: Db, tipo: "eixo", centro: e((Ub.x + Vb.x) / 2, (Ub.z + Vb.z) / 2), rotY: Math.atan2(-(Vb.z - Ub.z), Vb.x - Ub.x), cantos: [Ub, Vb], segs: zb, pontos: Ab, circs: Cb };
}
if (c(wb.x) && c(wb.z) && wb.famId) {
Eb = b(wb.rotY, 0); Fb = e(wb.x, wb.z);
var Wb = typeof xb === "function" ? xb(wb.famId, wb.tipoId, wb.inst) : null, Xb = Wb && Wb.caixa;
if (Xb && c(Xb.x0) && c(Xb.x1) && c(Xb.z0) && c(Xb.z1)) {
var Yb = i(Eb), Zb = j(Eb);
Bb = [[Xb.x0, Xb.z0], [Xb.x1, Xb.z0], [Xb.x1, Xb.z1], [Xb.x0, Xb.z1]].map(function (cc) { return e(Fb.x + cc[0] * Yb.x + cc[1] * Zb.x, Fb.z + cc[0] * Yb.z + cc[1] * Zb.z); });
D(Bb, Db, "face", zb, Ab);
} else Bb = [Fb];
Ab.push({ p: Fb, tipo: "insercao", id: Db });
return { id: Db, tipo: "familia", centro: Fb, rotY: Eb, cantos: Bb, segs: zb, pontos: Ab, circs: Cb, hospedada: !!wb.host };
}
var _b = wb.contorno || wb.pontos;
if (Array.isArray(_b) && _b.length >= 2) {
Bb = _b.map(function (cc) { return Array.isArray(cc) ? e(b(cc[0], 0), b(cc[1], 0)) : e(b(cc.x, 0), b(cc.z, 0)); });
if (wb.fechado !== false && Bb.length >= 3) { D(Bb, Db, "face", zb, Ab); Fb = w(Bb); Ab.push({ p: Fb, tipo: "centroide", id: Db }); }
else {
for (var $b = 0; $b + 1 < Bb.length; $b++) {
var ac = Bb[$b], bc = Bb[$b + 1]; if (f(ac, bc) < 1e-6) continue;
zb.push({ a: ac, b: bc, id: Db, k: "face" });
Ab.push({ p: e((ac.x + bc.x) / 2, (ac.z + bc.z) / 2), tipo: "meio", id: Db });
}
Bb.forEach(function (cc) { Ab.push({ p: cc, tipo: "fim", id: Db }); });
Fb = H(Bb);
}
Hb(zb);
return { id: Db, tipo: wb.tipo || "poligono", centro: Fb, rotY: b(wb.rotY, 0), cantos: Bb, segs: zb, pontos: Ab, circs: Cb };
}
if (c(wb.x) && c(wb.z)) { Fb = e(wb.x, wb.z); return { id: Db, tipo: wb.tipo || "ponto", centro: Fb, rotY: 0, cantos: [Fb], segs: [], pontos: [{ p: Fb, tipo: "no", id: Db }], circs: Cb }; }
return null;
}
function G(wb, xb, yb, zb) {
if (!xb) return false;
var Ab = (zb || N)[xb.sub || xb.tipo], Bb = Ab <= 1 || xb.tipo === "paralelo" || xb.tipo === "rastreamento";
if (!Bb || wb !== "inst" || xb.id == null || xb.tipo === "insercao" || xb.tipo === "conector") return Bb;
var Cb = (yb || []).some(function (Db) { return Db && Db.id === xb.id && Db.tipo === "familia"; });
return !Cb;
}
function H(wb) { var xb = 0, yb = 0; wb.forEach(function (zb) { xb += zb.x; yb += zb.z; }); return wb.length ? e(xb / wb.length, yb / wb.length) : e(0, 0); }
var I = { removidosIfc: 1, removidosIfcInfo: 1, invalidas: 1, orfas: 1, cotas: 1, anotacoes: 1 };
function J(wb, xb) {
xb = xb || {};
var yb = {}, zb = [], Ab = [], Bb = [], Cb = [];
(xb.excluir || []).forEach(function (Db) { yb[Db] = 1; });
Object.keys(wb || {}).forEach(function (Db) {
if (I[Db] || !Array.isArray(wb[Db])) return;
wb[Db].forEach(function (Eb) {
if (!Eb || typeof Eb !== "object" || yb[Eb.id]) return;
if (Eb.host && yb[Eb.host.id]) return;
var Fb = F(Eb, xb.avaliar, !!xb.eixos); if (!Fb) return;
zb.push(Fb); Ab = Ab.concat(Fb.segs); Bb = Bb.concat(Fb.pontos); if (Fb.circs) Cb = Cb.concat(Fb.circs);
});
});
return { els: zb, segs: Ab, pontos: Bb, circs: Cb };
}
var K = ["fim", "intersecao", "meio", "centro", "centroide", "quadrante", "insercao", "no",
"perpendicular", "tangente", "aparente", "extensao", "paralelo", "rastreamento", "eixo", "proximo", "grade",
"eixos", "vertice", "aresta", "face"];
var L = [
{ id: "pontos", rotulo: "Pontos", tipos: ["fim", "meio", "centro", "centroide", "quadrante", "insercao", "no"] },
{ id: "geometria", rotulo: "Geometria", tipos: ["intersecao", "aparente", "extensao", "eixo", "proximo"] },
{ id: "relacoes", rotulo: "Relações", tipos: ["perpendicular", "paralelo", "tangente"] },
{ id: "referencias", rotulo: "Referências", tipos: ["grade", "eixos", "vertice", "aresta", "face"] },
{ id: "rastreamento", rotulo: "Rastreamento", tipos: ["rastreamento"] }
];
var M = {}; K.forEach(function (wb) { M[wb] = wb !== "face"; });
var N = { fim: 0, intersecao: 0, meio: 0, centro: 0, quadrante: 0, centroide: 0, insercao: 0, no: 0,
perpendicular: 1, tangente: 1, aparente: 1, extensao2: 1, rastreamento2: 1,
extensao: 2, rastreamento: 2, paralelo: 2, eixo: 3, proximo: 3, grade: 4 };
var O = { fim: 0, intersecao: 1, meio: 2, centro: 3, quadrante: 4, centroide: 5, insercao: 6, no: 7,
perpendicular: 8, tangente: 9, aparente: 10, extensao2: 11, rastreamento2: 12,
paralelo: 13, rastreamento: 14, extensao: 15, eixo: 16, proximo: 16, grade: 17 };
var P = 0.3;
function Q(wb, xb) {
if (!wb || !wb.length) return null;
function yb(Bb) { return Bb.reduce(function (Cb, Db) { return !Cb || Db.d < Cb.d ? Db : Cb; }, null); }
var zb = wb.filter(function (Bb) { return Bb.cruzEixos; });
if (zb.length) return yb(zb);
var Ab = wb.filter(function (Bb) { return Bb.tipo === "centro" || Bb.tipo === "insercao"; });
if (Ab.length) return yb(Ab);
return S(wb, xb);
}
function R(wb, xb) {
var yb = false;
for (var zb = 0, Ab = xb.length - 1; zb < xb.length; Ab = zb++) {
var Bb = xb[zb], Cb = xb[Ab];
if (((Bb.z > wb.z) !== (Cb.z > wb.z)) && (wb.x < (Cb.x - Bb.x) * (wb.z - Bb.z) / ((Cb.z - Bb.z) || 1e-12) + Bb.x)) yb = !yb;
}
return yb;
}
function S(wb, xb) {
if (!wb || !wb.length) return null;
var yb = Infinity;
wb.forEach(function (Db) { var Eb = N[Db.sub || Db.tipo]; if (Eb < yb) yb = Eb; });
var zb = wb.filter(function (Db) { return N[Db.sub || Db.tipo] === yb; });
var Ab = Infinity; zb.forEach(function (Db) { if (Db.d < Ab) Ab = Db.d; });
var Bb = P * b(xb, 0.25);
var Cb = zb.filter(function (Db) { return Db.d <= Ab + Bb + 1e-12; });
Cb.sort(function (Db, Eb) { return (O[Db.sub || Db.tipo] - O[Eb.sub || Eb.tipo]) || ((Eb.eixo ? 1 : 0) - (Db.eixo ? 1 : 0)) || (Db.d - Eb.d); });
return Cb[0];
}
var T = M;
function U(wb, xb) { if (!wb.yr || !xb.yr) return true; return wb.yr[0] <= xb.yr[1] + 1e-6 && xb.yr[0] <= wb.yr[1] + 1e-6; }
function V(wb, xb, yb) {
yb = yb || {};
if (yb.on === false || !wb || !c(wb.x) || !c(wb.z)) return [];
var zb = b(yb.tol, 0.25), Ab = yb.tipos || T, Bb = [], Cb = b(yb.alcance, 30);
xb = xb || { segs: [], pontos: [] };
var Db = xb.circs || [], Eb = !!(yb.ref && c(yb.ref.x) && c(yb.ref.z)), Fb = Eb ? e(yb.ref.x, yb.ref.z) : null;
function Gb(dc, ec, fc) {
var gc = f(dc, wb); if (gc > zb) return;
var hc = { p: e(d(dc.x), d(dc.z)), tipo: ec, d: gc };
if (fc) Object.keys(fc).forEach(function (ic) { hc[ic] = fc[ic]; });
Bb.push(hc);
}
xb.pontos.forEach(function (dc) {
if (!Ab[dc.tipo]) return;
var ec = { id: dc.id }; if (dc.eixo) ec.eixo = true; if (c(dc.y)) { ec.y = dc.y; if (dc.ky) ec.ky = dc.ky; }
Gb(dc.p, dc.tipo, ec);
});
var Hb = xb.segs.filter(function (dc) { return n(wb, dc.a, dc.b) <= zb; });
if (Ab.intersecao || Ab.aparente) {
for (var Ib = 0; Ib < Hb.length; Ib++) for (var Jb = Ib + 1; Jb < Hb.length; Jb++) {
if (Hb[Ib].id === Hb[Jb].id) continue;
var Kb = o(Hb[Ib].a, Hb[Ib].b, Hb[Jb].a, Hb[Jb].b); if (!Kb) continue;
var Lb = U(Hb[Ib], Hb[Jb]);
if (Lb && Ab.intersecao) Gb(Kb, "intersecao", { segs: [Hb[Ib], Hb[Jb]] });
else if (!Lb && Ab.aparente) Gb(Kb, "aparente", { segs: [Hb[Ib], Hb[Jb]] });
}
}
if (Ab.perpendicular && Eb) {
xb.segs.forEach(function (dc) {
var ec = m(Fb, dc.a, dc.b);
if (ec.t < -1e-9 || ec.t > 1 + 1e-9 || ec.d < 1e-4) return;
Gb(ec.p, "perpendicular", { seg: dc, guias: [{ a: e(Fb.x, Fb.z), b: ec.p }] });
});
}
if (Ab.tangente && Eb) Db.forEach(function (dc) { u(Fb, dc).forEach(function (ec) { Gb(ec, "tangente", { circ: dc, guias: [{ a: e(Fb.x, Fb.z), b: ec }] }); }); });
var Mb = [];
if (Ab.extensao) {
xb.segs.forEach(function (dc) {
var ec = m(wb, dc.a, dc.b); if (ec.d > zb || (ec.t >= 0 && ec.t <= 1)) return;
var fc = ec.t < 0 ? dc.a : dc.b; if (f(fc, ec.p) > Cb) return;
var gc = f(dc.a, dc.b); if (gc < 0.05) return;
Mb.push({ o: fc, d: e((dc.b.x - dc.a.x) / gc, (dc.b.z - dc.a.z) / gc), foot: ec.p, dd: ec.d, y: c(dc.ya) ? dc.ya : undefined, ky: dc.kya });
});
var Nb = [], Ob = [];
var Pb = xb.pontos.filter(function (dc) { return dc.tipo === "fim"; }).map(function (dc) { Nb.push(c(dc.y) ? dc.y : undefined); Ob.push(dc.ky); return dc.p; });
if (Eb) { Pb.push(e(Fb.x, Fb.z)); Nb.push(c(yb.refY) ? yb.refY : undefined); Ob.push(undefined); }
var Qb = function (dc, ec) {
return Hb.some(function (fc) { var gc = f(fc.a, fc.b); if (gc < 1e-9) return false; var hc = Math.abs(((fc.b.x - fc.a.x) * ec.z - (fc.b.z - fc.a.z) * ec.x) / gc); return hc < 1e-6 && n(dc, fc.a, fc.b) < 1e-6; });
};
Pb.forEach(function (dc, ec) {
if (f(dc, wb) > Cb || f(dc, wb) <= zb) return;
if (Math.abs(wb.z - dc.z) <= zb && !Qb(e(wb.x, dc.z), e(1, 0))) Mb.push({ o: dc, d: e(1, 0), foot: e(wb.x, dc.z), dd: Math.abs(wb.z - dc.z), y: Nb[ec], ky: Ob[ec] });
if (Math.abs(wb.x - dc.x) <= zb && !Qb(e(dc.x, wb.z), e(0, 1))) Mb.push({ o: dc, d: e(0, 1), foot: e(dc.x, wb.z), dd: Math.abs(wb.x - dc.x), y: Nb[ec], ky: Ob[ec] });
});
Mb.forEach(function (dc) { Gb(dc.foot, "extensao", c(dc.y) ? { guias: [{ a: dc.o, b: dc.foot }], y: dc.y, ky: dc.ky } : { guias: [{ a: dc.o, b: dc.foot }] }); });
for (var Rb = 0; Rb < Mb.length; Rb++) for (var Sb = Rb + 1; Sb < Mb.length && Sb < 40; Sb++) {
var Tb = p(Mb[Rb].o, Mb[Rb].d, Mb[Sb].o, Mb[Sb].d); if (!Tb) continue;
Gb(Tb, "extensao", { sub: "extensao2", guias: [{ a: Mb[Rb].o, b: Tb }, { a: Mb[Sb].o, b: Tb }] });
}
}
if (Ab.rastreamento && Array.isArray(yb.adquiridos) && yb.adquiridos.length) {
var Ub = z(yb.incs), Vb = [];
yb.adquiridos.forEach(function (dc, ec) {
if (!dc || !c(dc.x) || !c(dc.z)) return;
var fc = e(dc.x, dc.z); if (f(fc, wb) > Cb) return;
Ub.forEach(function (gc) { var hc = (wb.x - fc.x) * gc.x + (wb.z - fc.z) * gc.z, ic = e(fc.x + gc.x * hc, fc.z + gc.z * hc); Vb.push({ o: fc, d: gc, foot: ic, dd: f(ic, wb), iq: ec }); });
});
Vb.forEach(function (dc) { if (dc.dd <= zb && f(dc.o, wb) > zb) Gb(dc.foot, "rastreamento", { guias: [{ a: dc.o, b: dc.foot }] }); });
var Wb = Vb.filter(function (dc) { return dc.dd <= 3 * zb; });
for (var Xb = 0; Xb < Wb.length; Xb++) for (var Yb = Xb + 1; Yb < Wb.length && Yb < 60; Yb++) {
if (Wb[Xb].iq === Wb[Yb].iq) continue;
var Zb = p(Wb[Xb].o, Wb[Xb].d, Wb[Yb].o, Wb[Yb].d); if (!Zb) continue;
Gb(Zb, "rastreamento", { sub: "rastreamento2", guias: [{ a: Wb[Xb].o, b: Zb }, { a: Wb[Yb].o, b: Zb }] });
}
}
if (Ab.paralelo && Eb && Array.isArray(yb.paralelos)) {
yb.paralelos.forEach(function (dc) {
if (!dc || !dc.a || !dc.b) return;
var ec = f(dc.a, dc.b); if (ec < 1e-6) return;
var fc = e((dc.b.x - dc.a.x) / ec, (dc.b.z - dc.a.z) / ec), gc = (wb.x - Fb.x) * fc.x + (wb.z - Fb.z) * fc.z;
if (Math.abs(gc) < zb) return;
var hc = e(Fb.x + fc.x * gc, Fb.z + fc.z * gc);
Gb(hc, "paralelo", { seg: dc, guias: [{ a: e(Fb.x, Fb.z), b: hc }, { a: dc.a, b: dc.b }] });
});
}
if (Ab.eixo) Hb.forEach(function (dc) {
if (dc.k !== "eixo") return;
var ec = m(wb, dc.a, dc.b), fc = Math.max(0, Math.min(1, ec.t)), gc = { seg: dc, id: dc.id };
if (c(dc.ya)) { gc.y = dc.ya; gc.ky = dc.kya; }
Gb(e(dc.a.x + (dc.b.x - dc.a.x) * fc, dc.a.z + (dc.b.z - dc.a.z) * fc), "eixo", gc);
});
if (Ab.proximo) {
Hb.forEach(function (dc) {
if (Ab.eixo && dc.k === "eixo") return;
var ec = m(wb, dc.a, dc.b); var fc = Math.max(0, Math.min(1, ec.t));
Gb(e(dc.a.x + (dc.b.x - dc.a.x) * fc, dc.a.z + (dc.b.z - dc.a.z) * fc), "proximo", c(dc.ya) ? { seg: dc, y: dc.ya, ky: dc.kya } : { seg: dc });
});
Db.forEach(function (dc) { var ec = wb.x - dc.c.x, fc = wb.z - dc.c.z, gc = Math.sqrt(ec * ec + fc * fc); if (gc < 1e-9) return; var hc = Math.atan2(fc, ec); if (!s(hc, dc)) return; Gb(t(dc, hc), "proximo", { circ: dc }); });
}
if (yb.prefereCentro) {
var _b = {};
(xb.els || []).forEach(function (dc) { if (dc && dc.id != null && dc.cantos && dc.cantos.length >= 3 && R(wb, dc.cantos)) _b[dc.id] = 1; });
Bb = Bb.filter(function (dc) {
if (dc.id != null && _b[dc.id] && /^(fim|meio|proximo|quadrante)$/.test(dc.tipo)) return false;
if (dc.segs && dc.segs.some(function (ec) { return _b[ec.id]; })) return false;
if (dc.seg && _b[dc.seg.id]) return false;
return true;
});
Bb.forEach(function (dc) { if (dc.tipo === "intersecao" && dc.segs && dc.segs.length === 2 && dc.segs.every(function (ec) { return ec.k === "eixo-grade"; })) dc.cruzEixos = true; });
}
var $b = W(Bb, zb, !!yb.prefereCentro);
var ac = b(yb.grade, 0);
if (Ab.grade && ac > 0) {
var bc = yb.origemGrade || e(0, 0);
var cc = e(bc.x + Math.round((wb.x - bc.x) / ac) * ac, bc.z + Math.round((wb.z - bc.z) / ac) * ac);
$b.push({ p: e(d(cc.x), d(cc.z)), tipo: "grade", d: f(cc, wb) });
}
return $b;
}
function W(wb, xb, yb) {
if (!wb || !wb.length) return [];
var zb = yb ? Q(wb, xb) : S(wb, xb);
if (!zb) return [];
function Ab(Db) { return Math.round(Db.p.x * 10000) + ":" + Math.round(Db.p.z * 10000) + ":" + (Db.y == null ? "" : Math.round(Db.y * 10000)); }
var Bb = {}; Bb[Ab(zb)] = 1;
var Cb = wb.filter(function (Db) { return Db !== zb; }).sort(function (Db, Eb) {
return (N[Db.sub || Db.tipo] - N[Eb.sub || Eb.tipo]) || (Db.d - Eb.d) || (O[Db.sub || Db.tipo] - O[Eb.sub || Eb.tipo]);
}).filter(function (Db) { var Eb = Ab(Db); if (Bb[Eb]) return false; Bb[Eb] = 1; return true; });
return [zb].concat(Cb);
}
function X(wb, xb, yb) { var zb = V(wb, xb, yb); return zb.length ? zb[0] : null; }
function Y(wb, xb) { var yb = wb ? wb.length : 0; return yb ? (((xb | 0) + 1) % yb) : 0; }
function Z(wb, xb, yb, zb, Ab) {
var Bb = xb ? xb.length : 0, Cb = Ab != null ? Ab : 4;
if (!wb) wb = {};
var Db = Bb ? (xb[0].tipo + ":" + Math.round(xb[0].p.x * 1000) + ":" + Math.round(xb[0].p.z * 1000) + "/" + Bb) : "";
var Eb = yb && wb.pos ? (Math.abs(yb.x - wb.pos.x) > Cb || Math.abs(yb.y - wb.pos.y) > Cb) : !!(yb && !wb.pos);
if (Eb || wb.sig !== Db) { wb.idx = 0; if (yb) wb.pos = { x: yb.x, y: yb.y }; wb.sig = Db; }
if (!Bb) { wb.idx = 0; return { sn: null, idx: 0, n: 0 }; }
if (zb && Bb > 1) wb.idx = Y(xb, wb.idx | 0);
if ((wb.idx | 0) >= Bb) wb.idx = 0;
return { sn: xb[wb.idx | 0], idx: wb.idx | 0, n: Bb };
}
function _(wb) {
var xb = String(wb == null ? "" : wb).trim().toLowerCase().replace(/\s+/g, "");
var yb = /^(-?\d+(?:[.,]\d+)?)(mm|cm|m)?$/.exec(xb); if (!yb) return null;
var zb = parseFloat(yb[1].replace(",", ".")); if (!isFinite(zb)) return null;
return yb[2] === "cm" ? zb / 100 : yb[2] === "mm" ? zb / 1000 : zb;
}
function $(wb) {
var xb = String(wb == null ? "" : wb).trim().replace(/[°º\s]/g, "").replace(",", ".");
if (!/^-?\d+(\.\d+)?$/.test(xb)) return null;
var yb = parseFloat(xb); return isFinite(yb) ? yb : null;
}
function aa(wb) {
var xb = String(wb == null ? "" : wb).toLowerCase().split(/[x×;*]/);
if (xb.length !== 2) return null;
var yb = _(xb[0]), zb = _(xb[1]);
return yb > 0 && zb > 0 ? { a: yb, b: zb } : null;
}
function ba(wb, xb) {
var yb = xb.x - wb.x, zb = xb.z - wb.z, Ab = Math.atan2(-zb, yb) * 180 / Math.PI;
if (Ab < 0) Ab += 360;
return { dist: Math.sqrt(yb * yb + zb * zb), graus: Math.abs(Ab - 360) < 1e-9 ? 0 : Ab };
}
function ca(wb, xb, yb) { var zb = yb * Math.PI / 180; return e(wb.x + xb * Math.cos(zb), wb.z - xb * Math.sin(zb)); }
function da(wb, xb) { return Math.abs(xb.x - wb.x) >= Math.abs(xb.z - wb.z) ? e(xb.x, wb.z) : e(wb.x, xb.z); }
function ea(wb, xb) { return (Math.round(wb * 100) / 100).toFixed(xb == null ? 2 : xb).replace(".", ","); }
function fa(wb) {
if (!wb || typeof wb !== "object") return false;
if (wb.tipo === "mover") return c(wb.dx) && c(wb.dz);
if (wb.tipo === "girar") return c(wb.cx) && c(wb.cz) && c(wb.graus);
if (wb.tipo === "espelhar") return c(wb.ax) && c(wb.az) && c(wb.bx) && c(wb.bz) && (Math.abs(wb.bx - wb.ax) + Math.abs(wb.bz - wb.az)) > 1e-6;
return false;
}
function ga(wb) { return Math.atan2(-(wb.bz - wb.az), wb.bx - wb.ax); }
function ha(wb, xb) {
if (xb.tipo === "mover") return e(wb.x + xb.dx, wb.z + xb.dz);
if (xb.tipo === "girar") {
var yb = xb.graus * Math.PI / 180, zb = wb.x - xb.cx, Ab = -(wb.z - xb.cz), Bb = Math.cos(yb), Cb = Math.sin(yb);
return e(xb.cx + (zb * Bb - Ab * Cb), xb.cz - (zb * Cb + Ab * Bb));
}
var Db = ga(xb), Eb = Math.cos(Db), Fb = Math.sin(Db), Gb = wb.x - xb.ax, Hb = -(wb.z - xb.az), Ib = 2 * (Gb * Eb + Hb * Fb);
return e(xb.ax + (Ib * Eb - Gb), xb.az - (Ib * Fb - Hb));
}
function ia(wb, xb) {
if (xb.tipo === "girar") return h(wb + xb.graus * Math.PI / 180);
if (xb.tipo === "espelhar") return h(2 * ga(xb) - wb);
return wb;
}
function ja(wb) { return wb.tipo === "girar" ? wb.graus * Math.PI / 180 : wb.tipo === "espelhar" ? 2 * ga(wb) : 0; }
function ka(wb) { return e(d(wb.x), d(wb.z)); }
function la(wb, xb, yb) {
var zb = g(xb), Ab;
if (wb === "caixa") {
Ab = ka(ha(e(xb.cx, xb.cz), yb)); zb.cx = Ab.x; zb.cz = Ab.z; zb.rotY = d(ia(b(xb.rotY, 0), yb));
if (xb.arco && xb.arco.m) { var Bb = ha(e(xb.arco.m.x, xb.arco.m.z), yb); zb.arco = { m: { x: Math.round(Bb.x * 1e6) / 1e6, z: Math.round(Bb.z * 1e6) / 1e6 } }; }
}
else if (wb === "cobertura") {
zb.planos = (xb.planos || []).map(function (Mb) {
var Nb = g(Mb), Ob = ka(ha(e(Mb.cx, Mb.cz), yb));
Nb.cx = Ob.x; Nb.cz = Ob.z; Nb.rotY = d(ia(b(Mb.rotY, 0), yb));
if (yb.tipo === "espelhar") Nb.rotX = d(-b(Mb.rotX, 0));
return Nb;
});
var Cb = ka(ha(e((xb.x0 + xb.x1) / 2, (xb.z0 + xb.z1) / 2), yb)), Db = ja(yb), Eb = Math.abs(Math.cos(Db)), Fb = Math.abs(Math.sin(Db));
var Gb = (xb.x1 - xb.x0) / 2, Hb = (xb.z1 - xb.z0) / 2, Ib = Eb * Gb + Fb * Hb, Jb = Fb * Gb + Eb * Hb;
zb.x0 = d(Cb.x - Ib); zb.x1 = d(Cb.x + Ib); zb.z0 = d(Cb.z - Jb); zb.z1 = d(Cb.z + Jb);
if (Fb > 0.7071 && (xb.eixo === "x" || xb.eixo === "z")) zb.eixo = xb.eixo === "x" ? "z" : "x";
} else if (wb === "familia") {
Ab = ka(ha(e(xb.x, xb.z), yb)); zb.x = Ab.x; zb.z = Ab.z; zb.rotY = d(ia(b(xb.rotY, 0), yb));
if (yb.tipo === "espelhar" && b(yb.v, 1) >= 2) zb.rotY = d(h(ia(b(xb.rotY, 0), yb) + Math.PI));
}
else if (wb === "cota") {
var Kb = ka(ha(e(xb.a.x, xb.a.z), yb)), Lb = ka(ha(e(xb.b.x, xb.b.z), yb));
zb.a.x = Kb.x; zb.a.z = Kb.z; zb.b.x = Lb.x; zb.b.z = Lb.z;
if (yb.tipo === "espelhar") zb.off = d(-b(xb.off, 0));
} else if (wb === "anotacao") { Ab = ka(ha(e(xb.x, xb.z), yb)); zb.x = Ab.x; zb.z = Ab.z; }
return zb;
}
function ma(wb) {
if (!E(wb)) return [];
var xb = b(wb.rotY, 0), yb = i(xb), zb = j(xb), Ab = e(wb.cx, wb.cz);
if (wb.tipo === "parede" || wb.tipo === "viga") return [{ k: "a", p: ka(k(Ab, yb, -wb.comprimento / 2)) }, { k: "b", p: ka(k(Ab, yb, wb.comprimento / 2)) }];
if (wb.tipo === "laje") return C(Ab, yb, zb, wb.comprimento / 2, wb.espessura / 2).map(function (Bb, Cb) { return { k: Cb, p: ka(Bb) }; });
return [];
}
function na(wb, xb, yb, zb) {
if (!E(wb) || !yb || !c(yb.x) || !c(yb.z)) return null;
var Ab = b(wb.rotY, 0), Bb = i(Ab), Cb = j(Ab), Db = e(wb.cx, wb.cz), Eb = null;
if (wb.tipo === "parede" || wb.tipo === "viga") {
if (xb !== "a" && xb !== "b") return null;
var Fb = k(Db, Bb, -wb.comprimento / 2), Gb = k(Db, Bb, wb.comprimento / 2);
if (xb === "a") Fb = yb; else Gb = yb;
Eb = wb.tipo === "parede" ? zb.parede(Fb, Gb, wb.espessura, wb.altura, wb.cy - wb.altura / 2)
: zb.viga(Fb, Gb, wb.espessura, wb.altura, wb.cy + wb.altura / 2);
} else if (wb.tipo === "laje") {
var Hb = Number(xb); if (!(Hb >= 0 && Hb <= 3) || Hb !== Math.floor(Hb)) return null;
var Ib = C(Db, Bb, Cb, wb.comprimento / 2, wb.espessura / 2), Jb = Ib[(Hb + 2) % 4];
var Kb = { u: l(e(yb.x - Db.x, yb.z - Db.z), Bb), n: l(e(yb.x - Db.x, yb.z - Db.z), Cb) }, Lb = { u: l(e(Jb.x - Db.x, Jb.z - Db.z), Bb), n: l(e(Jb.x - Db.x, Jb.z - Db.z), Cb) };
var Mb = Math.abs(Kb.u - Lb.u), Nb = Math.abs(Kb.n - Lb.n);
if (!(Mb > 0.05) || !(Nb > 0.05)) return null;
var Ob = k(k(Db, Bb, (Kb.u + Lb.u) / 2), Cb, (Kb.n + Lb.n) / 2);
Eb = { cx: d(Ob.x), cz: d(Ob.z), cy: wb.cy, comprimento: d(Mb), espessura: d(Nb), altura: wb.altura, rotY: wb.rotY, area: d(Mb * Nb), volume: d(Mb * Nb * wb.altura) };
}
if (!Eb) return null;
var Pb = g(wb);
["cx", "cy", "cz", "comprimento", "altura", "espessura", "rotY", "area", "volume", "comprimentoViga"].forEach(function (Qb) { if (Eb[Qb] != null) Pb[Qb] = Eb[Qb]; });
return Pb;
}
function oa(wb) {
if (!wb) return null;
if (wb.planos) return e((wb.x0 + wb.x1) / 2, (wb.z0 + wb.z1) / 2);
if (E(wb)) return e(wb.cx, wb.cz);
if (c(wb.x) && c(wb.z)) return e(wb.x, wb.z);
return null;
}
function pa(wb, xb) {
var yb = ["caixas", "familias", "coberturas"];
for (var zb = 0; zb < yb.length; zb++) { var Ab = (wb && wb[yb[zb]]) || []; for (var Bb = 0; Bb < Ab.length; Bb++) if (Ab[Bb] && Ab[Bb].id === xb) return Ab[Bb]; }
return null;
}
function qa(wb, xb, yb) {
yb = yb || {};
var zb = pa(wb, xb); if (!zb) return [];
var Ab = J(wb, { avaliar: yb.avaliar }), Bb = null, Cb = b(yb.alcance, 50);
Ab.els.forEach(function (Lb) { if (Lb.id === xb) Bb = Lb; });
if (!Bb) return [];
var Db = i(Bb.rotY), Eb = j(Bb.rotY), Fb = Bb.centro, Gb = [];
var Hb = { up: 0, un: 0, np: 0, nn: 0 };
Bb.cantos.forEach(function (Lb) { var Mb = e(Lb.x - Fb.x, Lb.z - Fb.z), Nb = l(Mb, Db), Ob = l(Mb, Eb); if (Nb > Hb.up) Hb.up = Nb; if (-Nb > Hb.un) Hb.un = -Nb; if (Ob > Hb.np) Hb.np = Ob; if (-Ob > Hb.nn) Hb.nn = -Ob; });
var Ib = [{ k: "u+", d: Db, e: Hb.up }, { k: "u-", d: e(-Db.x, -Db.z), e: Hb.un }, { k: "n+", d: Eb, e: Hb.np }, { k: "n-", d: e(-Eb.x, -Eb.z), e: Hb.nn }];
if (Bb.hospedada) Ib = Ib.slice(0, 2);
var Jb = Ab.segs.filter(function (Lb) { return Lb.id !== xb && Lb.k !== "eixo" && !(zb.host == null && Lb.id != null && ra(wb, Lb.id, xb)); });
Ib.forEach(function (Lb) {
var Mb = k(Fb, Lb.d, Lb.e), Nb = -1, Ob = null;
Jb.forEach(function (Pb) { var Qb = q(Mb, Lb.d, Pb.a, Pb.b); if (Qb > 0 && Qb <= Cb && (Nb < 0 || Qb < Nb)) { Nb = Qb; Ob = Pb.id; } });
if (Nb > 0) Gb.push({ k: Lb.k, dir: ka(Lb.d), de: ka(Mb), ate: ka(k(Mb, Lb.d, Nb)), valor: d(Nb), vizinho: Ob });
});
if (zb.tipo === "parede" || zb.tipo === "viga") {
var Kb = ma(zb);
Gb.push({ k: "comprimento", dir: ka(Db), de: Kb[0].p, ate: Kb[1].p, valor: d(zb.comprimento), vizinho: null });
}
return Gb;
}
function ra(wb, xb, yb) {
var zb = (wb && wb.familias) || [];
for (var Ab = 0; Ab < zb.length; Ab++) if (zb[Ab].id === xb) return !!(zb[Ab].host && zb[Ab].host.id === yb);
return false;
}
function sa(wb, xb, yb, zb) {
var Ab = pa(wb, xb); if (!Ab || !yb || !(zb >= 0) || !c(zb) || Ab.fixo) return null;
if (yb.k === "comprimento") {
if (!(zb > 0.05)) return null;
var Bb = ma(Ab); if (Bb.length < 2) return null;
var Cb = k(Bb[0].p, yb.dir, zb);
return { op: "esticar", id: xb, ponta: "b", x: d(Cb.x), z: d(Cb.z) };
}
var Db = oa(Ab); if (!Db) return null;
var Eb = k(Db, yb.dir, yb.valor - zb);
return { op: "mover", id: xb, cx: d(Eb.x), cz: d(Eb.z) };
}
function ta(wb, xb) {
function yb(zb) { return ((wb && wb[zb]) || []).some(function (Ab) { return Ab && Ab.id === xb; }); }
if (yb("caixas")) return "caixa"; if (yb("coberturas")) return "cobertura"; if (yb("familias")) return "familia";
if (yb("cotas")) return "cota"; if (yb("anotacoes")) return "anotacao"; return null;
}
var ua = { caixa: "e", cobertura: "e", cota: "e", familia: "f", anotacao: "a" };
function va(wb, xb, yb) {
var zb = [], Ab = {};
(xb || []).forEach(function (Bb) { if (!Ab[Bb] && ta(wb, Bb)) { Ab[Bb] = 1; zb.push(Bb); } });
if (yb) ((wb && wb.familias) || []).forEach(function (Bb) { if (Bb.host && Ab[Bb.host.id] && !Ab[Bb.id]) { Ab[Bb.id] = 1; zb.push(Bb.id); } });
return zb;
}
function wa(wb, xb, yb) {
var zb = {}; xb.forEach(function (Ab) { zb[Ab] = yb(ua[ta(wb, Ab)] || "e"); }); return zb;
}
function xa(wb, xb, yb, zb, Ab) {
if (!fa(yb)) return { erro: "Transformação inválida." };
var Bb = va(wb, xb, !!zb);
if (!Bb.length) return { erro: "Selecione um elemento criado no OrçaPRO." };
if (!zb && Bb.some(function (Db) { var Eb = pa(wb, Db); return !!(Eb && Eb.fixo); })) return { erro: "Elemento fixado: use Desafixar antes (a peça fixada não anda nem sai)." };
var Cb = { op: "transformar", ids: Bb, T: g(yb), copia: !!zb };
if (Cb.T && Cb.T.tipo === "espelhar" && Cb.T.v == null) Cb.T.v = 2;
if (zb) { if (typeof Ab !== "function") return { erro: "Sem gerador de id." }; Cb.novos = wa(wb, Bb, Ab); }
return { op: Cb };
}
function ya(wb) {
var xb = Math.floor(b(wb.n, 0)), yb = [];
if (wb.tipo === "linear") for (var zb = 1; zb < xb; zb++) yb.push({ tipo: "mover", dx: d(wb.dx * zb), dz: d(wb.dz * zb) });
else if (wb.tipo === "polar") {
var Ab = b(wb.graus, 360), Bb = Math.abs(Math.abs(Ab) - 360) < 1e-6 ? Ab / xb : Ab / (xb - 1);
for (var Cb = 1; Cb < xb; Cb++) yb.push({ tipo: "girar", cx: wb.cx, cz: wb.cz, graus: d(Bb * Cb) });
}
return yb;
}
function za(wb) {
var xb = b(wb && wb.n, 0);
if (!wb || xb !== Math.floor(xb) || xb < 2 || xb > 200) return false;
if (wb.tipo === "linear") return c(wb.dx) && c(wb.dz) && (Math.abs(wb.dx) + Math.abs(wb.dz)) > 1e-4;
if (wb.tipo === "polar") return c(wb.cx) && c(wb.cz) && c(wb.graus) && Math.abs(wb.graus) > 1e-4;
return false;
}
function Aa(wb, xb, yb, zb) {
var Ab = { tipo: yb && yb.tipo, n: b(yb && yb.n, 0), dx: b(yb && yb.dx, 0), dz: b(yb && yb.dz, 0), cx: b(yb && yb.cx, 0), cz: b(yb && yb.cz, 0), graus: b(yb && yb.graus, 360) };
if (!za(Ab)) return { erro: "Matriz precisa de 2 a 200 itens e de um passo (linear) ou centro e ângulo (polar)." };
var Bb = va(wb, xb, true);
if (!Bb.length) return { erro: "Selecione um elemento criado no OrçaPRO." };
var Cb = { op: "matriz", ids: Bb, tipo: Ab.tipo, n: Ab.n, novos: [] };
if (Ab.tipo === "linear") { Cb.dx = d(Ab.dx); Cb.dz = d(Ab.dz); } else { Cb.cx = d(Ab.cx); Cb.cz = d(Ab.cz); Cb.graus = d(Ab.graus); }
for (var Db = 1; Db < Ab.n; Db++) Cb.novos.push(wa(wb, Bb, zb));
return { op: Cb };
}
function Ba() {
if (a.HidTransformar) return a.HidTransformar;
if (typeof require === "function") { try { return require("./hidtransformar.js"); } catch (wb) {} }
return null;
}
function Ca() { return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function Da(wb, xb, yb) {
var zb = [];
if (wb) { if (wb.op === "lote" && Array.isArray(wb.ops)) zb = wb.ops.slice(); else zb = [wb]; }
zb = zb.concat(xb || []);
if (zb.length === 1) return zb[0];
return { op: "lote", id: (wb && wb.op === "lote" && wb.id) || Ca(), origem: "modificar", pedido: yb || (wb && wb.pedido) || "Transformar com as instalações", ops: zb };
}
function Ea(wb, xb, yb, zb, Ab, Bb) {
if (yb && yb.tipo === "espelhar" && yb.v == null) { yb = g(yb); yb.v = 2; }
var Cb = Ba(), Db = null;
if (Bb && Bb.inst && Bb.inst.length && Cb) {
Db = Cb.opsTransformar(wb, Bb.inst.concat(xb || []), yb, zb ? "copiar" : "mover", { avaliarFam: Bb.avaliarFam, dy: Bb.dy, ops: Bb.ops });
if (!Db.ok) return { erro: Db.erro || Db.motivo };
}
var Eb = !!(Db && Db.ops.length && !(xb && xb.length));
var Fb = Eb ? (fa(yb) ? { op: null } : { erro: "Transformação inválida." }) : xa(wb, xb, yb, zb, Ab);
if (Fb.erro) return Fb;
if (!Db || !Db.ops.length) { if (Db && Db.avisos.length) Fb.avisos = Db.avisos; return Fb; }
return { op: Da(Fb.op, Db.ops, "Transformar com as instalações"), principal: Fb.op, extra: Db.ops, avisos: Db.avisos, inst: Db };
}
function Fa(wb, xb, yb, zb, Ab) {
var Bb = Ba(), Cb = null;
if (Ab && Ab.inst && Ab.inst.length && Bb) {
var Db = { tipo: yb && yb.tipo, n: b(yb && yb.n, 0), dx: b(yb && yb.dx, 0), dz: b(yb && yb.dz, 0), cx: b(yb && yb.cx, 0), cz: b(yb && yb.cz, 0), graus: b(yb && yb.graus, 360) };
if (!za(Db)) return { erro: "Matriz precisa de 2 a 200 itens e de um passo (linear) ou centro e ângulo (polar)." };
if (Db.tipo === "linear") { Db.dx = d(Db.dx); Db.dz = d(Db.dz); } else { Db.cx = d(Db.cx); Db.cz = d(Db.cz); Db.graus = d(Db.graus); }
Cb = Bb.opsMatriz(wb, Ab.inst.concat(xb || []), Db, { avaliarFam: Ab.avaliarFam, dy: Ab.dy, ops: Ab.ops });
if (!Cb.ok) return { erro: Cb.erro || Cb.motivo };
}
var Eb = !!(Cb && Cb.ops.length && !(xb && xb.length));
var Fb = Eb ? { op: null } : Aa(wb, xb, yb, zb);
if (Fb.erro) return Fb;
if (!Cb || !Cb.ops.length) { if (Cb && Cb.avisos.length) Fb.avisos = Cb.avisos; return Fb; }
return { op: Da(Fb.op, Cb.ops, "Matriz com as instalações"), principal: Fb.op, extra: Cb.ops, avisos: Cb.avisos, inst: Cb };
}
function Ga(wb, xb, yb) { var zb = Ba(); return zb && xb && xb.length ? zb.segmentos(wb, xb, yb) : []; }
function Ha(wb, xb, yb, zb) {
if (!wb || !xb || !c(wb.x) || !c(wb.z) || !c(xb.x) || !c(xb.z)) return { erro: "Pontos inválidos." };
if (f(wb, xb) < 0.001) return { erro: "Os dois pontos da cota são o mesmo." };
return { op: { op: "cota", id: zb, a: { x: d(wb.x), y: d(b(wb.y, 0)), z: d(wb.z) }, b: { x: d(xb.x), y: d(b(xb.y, b(wb.y, 0))), z: d(xb.z) }, off: d(b(yb, 0.5)) } };
}
function Ia(wb, xb, yb) {
var zb = f(wb, xb); if (zb < 1e-9) return 0;
var Ab = (xb.z - wb.z) / zb, Bb = -(xb.x - wb.x) / zb;
return d((yb.x - wb.x) * Ab + (yb.z - wb.z) * Bb);
}
function Ja(wb) {
var xb = f(wb.a, wb.b); if (xb < 1e-9) return null;
var yb = (wb.b.z - wb.a.z) / xb, zb = -(wb.b.x - wb.a.x) / xb, Ab = b(wb.off, 0);
var Bb = e(wb.a.x + yb * Ab, wb.a.z + zb * Ab), Cb = e(wb.b.x + yb * Ab, wb.b.z + zb * Ab);
return { l1: Bb, l2: Cb, e1: [e(wb.a.x, wb.a.z), Bb], e2: [e(wb.b.x, wb.b.z), Cb], meio: e((Bb.x + Cb.x) / 2, (Bb.z + Cb.z) / 2), valor: d(xb), nx: yb, nz: zb };
}
function Ka(wb) { return E(wb) && (wb.tipo === "parede" || wb.tipo === "viga"); }
function La() { return a.BimArq || (typeof require === "function" ? (function () { try { return require("./bimarq.js"); } catch (wb) { return null; } })() : null); }
function Ma(wb) { var xb = La(); return wb && wb.tipo === "parede" && wb.linhaLoc && xb && xb.wLinhaLoc ? xb.wLinhaLoc(wb, wb.linhaLoc) : 0; }
function Na(wb) { var xb = i(b(wb.rotY, 0)), yb = j(b(wb.rotY, 0)), zb = Ma(wb); return { p: k(e(wb.cx, wb.cz), yb, zb), u: xb, n: yb, w: zb, c: e(wb.cx, wb.cz) }; }
function Oa(wb, xb) { var yb = f(wb, xb); return yb > 1e-12 ? e((xb.x - wb.x) / yb, (xb.z - wb.z) / yb) : null; }
function Pa(wb, xb) { var yb = pa(wb, xb); if (yb) return yb; var zb = (wb && wb.eixos) || []; for (var Ab = 0; Ab < zb.length; Ab++) if (zb[Ab] && zb[Ab].id === xb) return zb[Ab]; return null; }
function Qa(wb, xb) { var yb = Pa(wb, xb); return !!(yb && yb.fixo); }
var Ra = "Elemento fixado: use Desafixar antes (a peça fixada não anda nem sai).";
function Sa(wb, xb, yb) {
var zb = Na(wb), Ab = l(e(xb.x - zb.c.x, xb.z - zb.c.z), zb.u), Bb = yb ? l(e(yb.x - zb.c.x, yb.z - zb.c.z), zb.u) : null;
var Cb = Bb == null ? (Ab >= 0 ? "b" : "a") : (Bb > Ab ? "a" : "b");
var Db = k(xb, zb.n, -zb.w);
var Eb = ma(wb), Fb = Cb === "a" ? Eb[1].p : Eb[0].p;
if (f(Db, Fb) < 0.05) return null;
return { op: "esticar", id: wb.id, ponta: Cb, x: d(Db.x), z: d(Db.z) };
}
function Ta(wb, xb, yb, zb) {
zb = zb || {};
var Ab = J(wb, { avaliar: zb.avaliar, excluir: zb.excluir, eixos: true }), Bb = null, Cb = b(yb, 0.3);
var Db = a.BimAlinharInst;
if (Db && Db.linhas && zb.inst !== false) { var Eb = {}; (zb.excluir || []).forEach(function (Ib) { Eb[Ib] = 1; }); try { Ab.segs = Ab.segs.concat(Db.linhas(wb, zb.avaliar).filter(function (Ib) { return !Eb[Ib.id]; })); } catch (Ib) {} }
var Fb = zb.paralelaA && zb.paralelaA.a && zb.paralelaA.b ? Oa(zb.paralelaA.a, zb.paralelaA.b) : null, Gb = null, Hb = Cb;
Ab.segs.forEach(function (Ib) {
if (zb.id != null && Ib.id !== zb.id) return;
var Jb = n(xb, Ib.a, Ib.b); if (Jb <= Cb + 1e-12) { Cb = Jb; Bb = Ib; }
if (Fb && Ib.id != null && Jb <= Hb + 1e-12) { var Kb = Oa(Ib.a, Ib.b); if (Kb && Math.abs(Fb.x * Kb.z - Fb.z * Kb.x) <= 1e-3) { Hb = Jb; Gb = Ib; } }
});
if (Gb) { Bb = Gb; Cb = Hb; }
return Bb ? { a: e(Bb.a.x, Bb.a.z), b: e(Bb.b.x, Bb.b.z), id: Bb.id, k: Bb.k, d: Cb } : null;
}
function Ua(wb, xb, yb) {
if (!xb || !yb || !xb.a || !xb.b || !yb.a || !yb.b) return { erro: "Alinhar: clique a linha de referência e depois a linha da peça." };
var zb = a.BimAlinharInst;
if (zb && zb.ehInst(wb, yb.id)) {
if (xb.id != null && xb.id === yb.id) return { erro: "Alinhar: a referência e a peça são a mesma." };
var Ab = Oa(xb.a, xb.b), Bb = Oa(yb.a, yb.b);
if (!Ab || !Bb) return { erro: "Linha de comprimento zero." };
if (Math.abs(Ab.x * Bb.z - Ab.z * Bb.x) > 1e-3) return { erro: "Alinhar: as duas linhas têm de ser paralelas." };
var Cb = e(-Ab.z, Ab.x), Db = l(e(xb.a.x - yb.a.x, xb.a.z - yb.a.z), Cb);
if (Math.abs(Db) < 1e-5) return { erro: "Já está alinhado." };
return zb.alinhar(wb, yb.id, e(Cb.x * Db, Cb.z * Db));
}
var Eb = Pa(wb, yb.id);
if (!Eb || Eb.id == null || !ta(wb, yb.id)) return { erro: "Alinhar: a segunda linha tem de ser de uma peça criada no OrçaPRO." };
if (xb.id != null && xb.id === yb.id) return { erro: "Alinhar: a referência e a peça são a mesma." };
if (Eb.fixo) return { erro: Ra };
var Fb = Oa(xb.a, xb.b), Gb = Oa(yb.a, yb.b);
if (!Fb || !Gb) return { erro: "Linha de comprimento zero." };
if (Math.abs(Fb.x * Gb.z - Fb.z * Gb.x) > 1e-3) return { erro: "Alinhar: as duas linhas têm de ser paralelas." };
var Hb = e(-Fb.z, Fb.x), Ib = l(e(xb.a.x - yb.a.x, xb.a.z - yb.a.z), Hb);
if (Math.abs(Ib) < 1e-5) return { erro: "Já está alinhado." };
var Jb = e(Hb.x * Ib, Hb.z * Ib);
if (Ka(Eb) && Math.abs(l(Gb, i(b(Eb.rotY, 0)))) < 1e-3) {
var Kb = ma(Eb), Lb = e((yb.a.x + yb.b.x) / 2, (yb.a.z + yb.b.z) / 2), Mb = f(Lb, Kb[0].p) <= f(Lb, Kb[1].p) ? 0 : 1, Nb = k(Kb[Mb].p, Jb, 1);
return { op: { op: "esticar", id: Eb.id, ponta: Mb === 0 ? "a" : "b", x: d(Nb.x), z: d(Nb.z) } };
}
var Ob = xa(wb, [Eb.id], { tipo: "mover", dx: d(Jb.x), dz: d(Jb.z) }, false);
if (zb && Eb.famId && Ob && Ob.op && !Ob.erro) {
var Pb = zb.alinhar(wb, Eb.id, Jb, Eb);
if (Pb && Pb.familia) return zb.comFamilia(wb, Ob.op, Pb);
}
return Ob;
}
function Va(wb, xb, yb, zb, Ab, Bb) {
var Cb = pa(wb, xb);
if (!Ka(Cb)) return { erro: "Deslocamento: clique numa parede ou viga criada no OrçaPRO." };
if (!(yb > 0.0005) || !c(yb)) return { erro: "Digite a distância do deslocamento (ex.: 0,15)." };
if (!Ab && Cb.fixo) return { erro: Ra };
var Db = j(b(Cb.rotY, 0)), Eb = e(Cb.cx, Cb.cz), Fb = (zb && c(zb.x) && l(e(zb.x - Eb.x, zb.z - Eb.z), Db) < 0) ? -1 : 1;
var Gb = { op: "transformar", ids: [xb], T: { tipo: "mover", dx: d(Db.x * yb * Fb), dz: d(Db.z * yb * Fb) }, copia: !!Ab };
if (Ab) { if (typeof Bb !== "function") return { erro: "Sem gerador de id." }; Gb.novos = {}; Gb.novos[xb] = Bb("e"); }
return { op: Gb };
}
function Wa(wb, xb, yb, zb) {
var Ab = pa(wb, xb && xb.id), Bb = pa(wb, yb && yb.id);
if (!Ka(Ab) || !Ka(Bb)) return { erro: "Aparar para canto: clique em duas paredes (ou vigas) criadas no OrçaPRO." };
if (Ab.id === Bb.id) return { erro: "Aparar para canto: clique em duas peças diferentes." };
if (Ab.fixo || Bb.fixo) return { erro: Ra };
var Cb = Na(Ab), Db = Na(Bb), Eb = p(Cb.p, Cb.u, Db.p, Db.u);
if (!Eb) return { erro: "Aparar para canto: as duas são paralelas — não há canto." };
var Fb = Sa(Ab, Eb, xb.p), Gb = Sa(Bb, Eb, yb.p), Hb = [Fb, Gb].filter(Boolean);
if (!Hb.length) return { erro: "As duas já chegam ao canto." };
if (Hb.length === 1) return { op: Hb[0] };
return { op: { op: "lote", id: typeof zb === "function" ? zb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Aparar/estender para canto", ops: Hb } };
}
function Xa(wb, xb, yb) {
var zb = pa(wb, yb && yb.id);
if (!Ka(zb)) return { erro: "Aparar/estender: clique numa parede ou viga criada no OrçaPRO." };
if (xb && xb.id != null && xb.id === zb.id) return { erro: "A peça é a própria referência." };
if (zb.fixo) return { erro: Ra };
var Ab = xb && Oa(xb.a, xb.b); if (!Ab) return { erro: "Clique primeiro a linha de referência." };
var Bb = Na(zb), Cb = p(Bb.p, Bb.u, xb.a, Ab);
if (!Cb) return { erro: "A peça é paralela à referência." };
var Db = Sa(zb, Cb, yb.p);
return Db ? { op: Db } : { erro: "A peça já chega à referência." };
}
function Ya(wb, xb, yb, zb) {
var Ab = [], Bb = [];
(yb || []).forEach(function (Cb) { var Db = Xa(wb, xb, Cb); if (Db.op) Ab.push(Db.op); else Bb.push(Db.erro); });
if (!Ab.length) return { erro: Bb[0] || "Nada para aparar." };
return Ab.length === 1 ? { op: Ab[0] } : { op: { op: "lote", id: typeof zb === "function" ? zb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Aparar/estender vários elementos", ops: Ab } };
}
function Za(wb, xb, yb, zb) {
var Ab = pa(wb, xb);
if (!Ka(Ab)) return { erro: "Dividir: clique numa parede ou viga criada no OrçaPRO." };
if (Ab.fixo) return { erro: Ra };
if (!yb || !c(yb.x) || !c(yb.z)) return { erro: "Ponto inválido." };
var Bb = i(b(Ab.rotY, 0)), Cb = l(e(yb.x - Ab.cx, yb.z - Ab.cz), Bb);
if (!(Math.abs(Cb) < Ab.comprimento / 2 - 0.01)) return { erro: "Dividir: clique DENTRO da peça, longe das pontas." };
var Db = k(e(Ab.cx, Ab.cz), Bb, Cb);
return { op: { op: "dividir", id: xb, novo: typeof zb === "function" ? zb("e") : null, x: d(Db.x), z: d(Db.z) } };
}
function _a(wb, xb, yb) {
var zb = (xb || []).filter(function (Bb) { return !!Pa(wb, Bb); });
if (!zb.length) return { erro: (yb ? "Fixar" : "Desafixar") + ": selecione um elemento criado no OrçaPRO (ou um eixo)." };
var Ab = zb.filter(function (Bb) { return Qa(wb, Bb) !== !!yb; });
if (!Ab.length) return { erro: yb ? "Já está fixado." : "Não está fixado." };
return { op: { op: "fixar", ids: Ab, fixo: !!yb } };
}
var $a = ["id", "marca", "comentarios", "fixo", "geoUnioes", "uniaoGeo", "cortesFace", "avisosUniao", "pinturas", "revests", "divFaces", "pinturasCalc", "uniao", "topo", "juntas", "vinculoSolto",
"faces", "medidasCamadas", "recuoIni", "recuoFim", "alturaEfetiva", "avisoNivel", "v1Migrado", "unioes", "comprimentoLiq", "armadura"];
function ab(wb) {
if (!wb) return 0;
if (wb.famId) return wb.host ? 0 : 1;
if (!E(wb)) return 0;
if (wb.tipo === "parede" || wb.tipo === "viga") return 2;
if (wb.tipo === "pilar") return 1;
if (wb.tipo === "laje" && !wb.contorno) return 2;
return 0;
}
function bb(wb, xb, yb, zb) {
var Ab = pa(wb, xb), Bb = ab(Ab);
if (!Ab) return { erro: "Criar similar: clique numa peça criada no OrçaPRO." };
if (!Bb) return { erro: Ab.famId ? "Porta e janela: use Porta/Janela (o vão é aberto na parede)." : (Ab.contorno ? "Laje por contorno: use a ferramenta Laje (o contorno é desenhado)." : "Esta peça não tem Criar similar.") };
if (!yb || yb.length < Bb || yb.slice(0, Bb).some(function (Gb) { return !Gb || !c(Gb.x) || !c(Gb.z); })) return { erro: "Criar similar: faltam " + Bb + " ponto(s)." };
if (typeof zb !== "function") return { erro: "Sem gerador de id." };
if (Ab.famId) return { op: { op: "familia", id: zb("f"), famId: Ab.famId, tipoId: Ab.tipoId, x: d(yb[0].x), y: b(Ab.y, 0), z: d(yb[0].z), rotY: b(Ab.rotY, 0), inst: g(Ab.inst || {}) } };
var Cb = null;
if (Ab.tipo === "parede") Cb = fb && fb.parede(yb[0], yb[1], Ab.espessura, Ab.altura, Ab.cy - Ab.altura / 2);
else if (Ab.tipo === "viga") Cb = fb && fb.viga(yb[0], yb[1], Ab.espessura, Ab.altura, Ab.topoViga != null ? Ab.topoViga : Ab.cy + Ab.altura / 2);
else if (Ab.tipo === "laje") Cb = fb && fb.laje(yb[0], yb[1], Ab.altura, Ab.cy + Ab.altura / 2);
else if (Ab.tipo === "pilar") Cb = { cx: d(yb[0].x), cz: d(yb[0].z) };
if (!Cb) return { erro: "Criar similar: os pontos não formam a peça (comprimento zero?)." };
var Db = g(Ab);
$a.forEach(function (Gb) { delete Db[Gb]; });
["cx", "cy", "cz", "comprimento", "espessura", "rotY", "area", "volume", "comprimentoViga"].forEach(function (Gb) { if (Cb[Gb] != null) Db[Gb] = Cb[Gb]; });
if (Ab.tipo === "viga" && Ab.perfil) { Db.espessura = Ab.espessura; Db.altura = Ab.altura; }
if (Ab.tipo === "parede" && Ab.linhaLoc) { var Eb = j(b(Db.rotY, 0)), Fb = Ma(Db); Db.cx = d(Db.cx - Fb * Eb.x); Db.cz = d(Db.cz - Fb * Eb.z); }
return { op: { op: "criar", id: zb("e"), caixa: Db } };
}
function cb(wb, xb, yb, zb) {
var Ab = pa(wb, xb), Bb = pa(wb, yb);
if (!Ab || !Bb) return { erro: "Corresponder tipo: clique na peça de origem e depois na que muda." };
if (Ab === Bb) return { erro: "A origem e o alvo são a mesma peça." };
var Cb = [];
if (Ab.famId || Bb.famId) {
if (!Ab.famId || !Bb.famId) return { erro: "Corresponder tipo: as duas peças têm de ser da mesma categoria." };
if (Ab.famId !== Bb.famId) return { erro: "Corresponder tipo: as duas têm de ser da mesma família (para trocar a família, use a biblioteca)." };
if (String(Ab.tipoId) === String(Bb.tipoId)) return { erro: "Já são do mesmo tipo." };
Cb.push({ op: "instancia", id: Bb.id, tipoId: String(Ab.tipoId) });
} else {
if (Ab.tipo !== Bb.tipo) return { erro: "Corresponder tipo: as duas peças têm de ser da mesma categoria (" + Ab.tipo + " × " + Bb.tipo + ")." };
var Db = {};
if (Ab.tipo === "parede") {
Db.tipoParede = Ab.tipoParede ? g(Ab.tipoParede) : { id: "auto", rotulo: "Parede " + Math.round(Ab.espessura * 1000) / 10 + " cm", espessura: Ab.espessura, camadas: [] };
var Eb = Ab.virar || {}; if (Ab.virar || Bb.virar) Db.virar = { ext: Eb.ext || null, ins: Eb.ins || null };
} else if (Ab.tipo === "laje") Db.tipoLaje = { id: (Ab.tipoLaje && Ab.tipoLaje.id) || "auto", rotulo: (Ab.tipoLaje && Ab.tipoLaje.rotulo) || "", espessura: Ab.altura };
else if (Ab.tipo === "pilar" || Ab.tipo === "viga") { if (!Ab.perfil) return { erro: "A peça de origem não tem perfil (seção) para copiar." }; Db.perfil = g(Ab.perfil); if (Ab.material) Db.material = Ab.material; }
else return { erro: "Esta categoria não tem tipo para corresponder." };
Cb.push({ op: "ajustar", id: Bb.id, campos: Db });
if (Ab.tipoNomeado != null) Cb.push({ op: "ajustarTipo", categoria: Ab.tipo, tipoId: String(Ab.tipoNomeado), ids: [String(Bb.id)] });
}
if (Cb.length === 1) return { op: Cb[0] };
return { op: { op: "lote", id: typeof zb === "function" ? zb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Corresponder propriedades de tipo", ops: Cb } };
}
function db(wb, xb, yb, zb) {
var Ab = (xb || []).filter(function (Bb) { return Ka(pa(wb, Bb)); });
if (!Ab.length) return { erro: "Escala: selecione parede ou viga (a escala vale para paredes e linhas)." };
if (Ab.some(function (Bb) { return Qa(wb, Bb); })) return { erro: Ra };
if (!c(zb) || zb < 0.01 || zb > 100 || Math.abs(zb - 1) < 1e-9) return { erro: "Fator de escala entre 0,01 e 100 (e diferente de 1)." };
if (!yb || !c(yb.x) || !c(yb.z)) return { erro: "Clique o ponto base da escala." };
return { op: { op: "escala", ids: Ab, cx: d(yb.x), cz: d(yb.z), fator: zb } };
}
function eb(wb, xb, yb) {
var zb = (wb && wb.caixas) || [], Ab = {}, Bb = null, Cb = b(yb, 1);
zb.forEach(function (Db) { if (Db && Db.id != null) Ab[Db.id] = Db; });
zb.forEach(function (Db) {
if (!Db || Db.tipo !== "parede") return;
(Db.juntas || []).forEach(function (Eb) {
var Fb = Ab[Eb.com]; if (!Fb || Eb.tipo === "I") return;
var Gb = p(e(Db.cx, Db.cz), i(b(Db.rotY, 0)), e(Fb.cx, Fb.cz), i(b(Fb.rotY, 0))); if (!Gb) return;
var Hb = f(Gb, xb); if (Hb < Cb) { Cb = Hb; Bb = { a: Db.id, b: Fb.id, tipo: Eb.tipo, ponto: e(d(Gb.x), d(Gb.z)), modo: Eb.modo || null, alternada: !!Eb.alternada, passa: Eb.passa != null ? (Eb.passa ? Db.id : Fb.id) : null }; }
});
});
return Bb;
}
var fb = null;
function gb(wb, xb) {
if (wb.caixas[xb]) return { k: "caixa", el: wb.caixas[xb] };
if (wb.cobs[xb]) return { k: "cobertura", el: wb.cobs[xb] };
if (wb.fams[xb]) return { k: "familia", el: wb.fams[xb] };
if (wb.ext.cotas && wb.ext.cotas[xb]) return { k: "cota", el: wb.ext.cotas[xb] };
if (wb.anot[xb]) return { k: "anotacao", el: wb.anot[xb] };
return null;
}
function hb(wb) { if (!wb.ext.cotas) { wb.ext.cotas = {}; wb.ext.ordemCotas = []; } return wb.ext.cotas; }
function ib(wb, xb, yb, zb) {
zb.id = yb;
var Ab = { caixa: [wb.caixas, wb.ordem], cobertura: [wb.cobs, wb.ordemC], familia: [wb.fams, wb.ordemF], anotacao: [wb.anot, wb.ordemA] }[xb];
if (xb === "cota") { hb(wb); Ab = [wb.ext.cotas, wb.ext.ordemCotas]; }
if (!Ab) return false;
Ab[0][yb] = zb; if (Ab[1].indexOf(yb) < 0) Ab[1].push(yb);
return true;
}
function jb(wb, xb, yb, zb, Ab) {
var Bb = 0, Cb = {};
xb.forEach(function (Fb) { Cb[Fb] = 1; });
var Db = null;
if (zb && Ab) xb.forEach(function (Fb) { var Gb = wb.caixas[Fb]; if (Gb && Gb.pronta && Gb.prontaInfo && Ab[Fb] != null) { Db = Db || {}; Db[String(Gb.pronta)] = String(Gb.pronta) + "~" + String(Ab[Fb]); } });
function Eb(Fb, Gb) {
if (!Db) return;
if (Fb === "caixa" && Gb.pronta != null && Db[String(Gb.pronta)]) { var Hb = Db[String(Gb.pronta)]; Gb.pronta = Hb; if (Gb.prontaInfo) { Gb.prontaInfo = JSON.parse(JSON.stringify(Gb.prontaInfo)); Gb.prontaInfo.id = Hb; } }
else if (Fb === "familia" && Gb.inst && Gb.inst.pronta != null && Db[String(Gb.inst.pronta)]) { Gb.inst = JSON.parse(JSON.stringify(Gb.inst)); Gb.inst.pronta = Db[String(Gb.inst.pronta)]; }
}
[false, true].forEach(function (Fb) {
xb.forEach(function (Gb) {
var Hb = gb(wb, Gb); if (!Hb) return;
var Ib = Hb.k === "familia" && !!Hb.el.host;
if (Ib !== Fb) return;
if (!Ib) {
if (!zb && Hb.el.fixo) return;
var Jb = la(Hb.k, Hb.el, yb);
if (zb) { delete Jb.fixo; delete Jb.geoUnioes; delete Jb.unioes; }
if (zb) { if (Ab && Ab[Gb] != null && !gb(wb, Ab[Gb])) { Eb(Hb.k, Jb); ib(wb, Hb.k, Ab[Gb], Jb); Bb++; } }
else { Jb.id = Gb; ({ caixa: wb.caixas, cobertura: wb.cobs, familia: wb.fams, cota: hb(wb), anotacao: wb.anot })[Hb.k][Gb] = Jb; Bb++; }
return;
}
var Kb = wb.caixas[Hb.el.host.id];
if (zb) {
if (!Ab || Ab[Gb] == null || gb(wb, Ab[Gb])) return;
var Lb = g(Hb.el), Mb = Ab[Hb.el.host.id];
if (Mb != null && wb.caixas[Mb]) Lb.host = { id: Mb, t: Hb.el.host.t };
else if (yb.tipo === "mover" && Kb && fb) Lb.host = { id: Kb.id, t: fb.tNaParede(Kb, ha(fb.posicaoHospedada(Kb, Hb.el.host.t), yb)) };
else return;
ib(wb, "familia", Ab[Gb], Lb); Bb++;
} else {
if (Cb[Hb.el.host.id]) { Bb++; return; }
if (Hb.el.fixo) return;
if (yb.tipo === "mover" && Kb && fb) { Hb.el.host.t = fb.tNaParede(Kb, ha(fb.posicaoHospedada(Kb, Hb.el.host.t), yb)); Bb++; }
}
});
});
return Bb;
}
function kb(wb, xb) {
if (wb.op === "transformar") { if (!fa(wb.T) || !Array.isArray(wb.ids)) return false; return jb(xb, wb.ids, wb.T, !!wb.copia, wb.novos) > 0; }
if (wb.op === "matriz") {
if (!za(wb) || !Array.isArray(wb.ids) || !Array.isArray(wb.novos)) return false;
var yb = ya(wb), zb = 0;
yb.forEach(function (Mb, Nb) { zb += jb(xb, wb.ids, Mb, true, wb.novos[Nb]); });
return zb > 0;
}
if (wb.op === "esticar") {
var Ab = xb.caixas[wb.id]; if (!Ab || !fb || Ab.fixo) return false;
var Bb = na(Ab, wb.ponta, e(wb.x, wb.z), fb); if (!Bb) return false;
if (Ab.tipo === "parede") xb.ordemF.forEach(function (Mb) {
var Nb = xb.fams[Mb]; if (!Nb || !Nb.host || Nb.host.id !== wb.id) return;
Nb.host.t = fb.tNaParede(Bb, fb.posicaoHospedada(Ab, Nb.host.t));
});
Bb.id = wb.id; xb.caixas[wb.id] = Bb;
return true;
}
if (wb.op === "fixar") {
var Cb = 0;
(wb.ids || []).forEach(function (Mb) {
var Nb = xb.caixas[Mb] || xb.fams[Mb] || xb.cobs[Mb] || (xb.eixos && xb.eixos[Mb]); if (!Nb) return;
if (wb.fixo) Nb.fixo = true; else delete Nb.fixo; Cb++;
});
return Cb > 0;
}
if (wb.op === "dividir") {
var Db = xb.caixas[wb.id]; if (!Db || !fb || Db.fixo || !Ka(Db) || xb.caixas[wb.novo]) return false;
var Eb = i(b(Db.rotY, 0)), Fb = l(e(wb.x - Db.cx, wb.z - Db.cz), Eb);
if (!(Math.abs(Fb) < Db.comprimento / 2 - 0.009)) return false;
var Gb = k(e(Db.cx, Db.cz), Eb, Fb), Hb = na(Db, "b", Gb, fb), Ib = na(Db, "a", Gb, fb);
if (!Hb || !Ib) return false;
if (Db.tipo === "parede") xb.ordemF.forEach(function (Mb) {
var Nb = xb.fams[Mb]; if (!Nb || !Nb.host || Nb.host.id !== wb.id) return;
var Ob = fb.posicaoHospedada(Db, Nb.host.t);
if (Nb.host.t > Fb) Nb.host = { id: wb.novo, t: fb.tNaParede(Ib, Ob) }; else Nb.host.t = fb.tNaParede(Hb, Ob);
});
["marca", "fixo", "geoUnioes", "unioes", "pinturas", "divFaces"].forEach(function (Mb) { delete Ib[Mb]; });
if (Ib.revests) { var Jb = a.BimDelimita || (typeof require === "function" ? (function () { try { return require("./bimdelimita.js"); } catch (Mb) { return null; } })() : null), Kb = Fb + Db.comprimento / 2;
Object.keys(Ib.revests).forEach(function (Mb) { var Nb = Ib.revests[Mb], Ob = Nb.forma && Jb ? Jb.ler(Nb.forma) : null; if (Ob) Nb.forma = Jb.escrever(Ob.map(function (Pb) { return Jb.deslocar(Pb, -Kb, 0); })); }); }
if (Hb.vinculoSolto) { delete Hb.vinculoSolto.b; if (!Object.keys(Hb.vinculoSolto).length) delete Hb.vinculoSolto; }
if (Ib.vinculoSolto) { delete Ib.vinculoSolto.a; if (!Object.keys(Ib.vinculoSolto).length) delete Ib.vinculoSolto; }
Hb.id = wb.id; xb.caixas[wb.id] = Hb;
ib(xb, "caixa", wb.novo, Ib);
return true;
}
if (wb.op === "escala") {
var Lb = 0;
(wb.ids || []).forEach(function (Mb) {
var Nb = xb.caixas[Mb]; if (!Nb || Nb.fixo || !Ka(Nb) || !fb) return;
var Ob = ma(Nb), Pb = e(wb.cx, wb.cz);
function Qb(Tb) { return e(Pb.x + (Tb.x - Pb.x) * wb.fator, Pb.z + (Tb.z - Pb.z) * wb.fator); }
var Rb = na(Nb, "a", Qb(Ob[0].p), fb), Sb = Rb && na(Rb, "b", Qb(Ob[1].p), fb);
if (!Sb) return;
if (Nb.tipo === "parede") xb.ordemF.forEach(function (Tb) {
var Ub = xb.fams[Tb]; if (!Ub || !Ub.host || Ub.host.id !== Mb) return;
Ub.host.t = fb.tNaParede(Sb, Qb(fb.posicaoHospedada(Nb, Ub.host.t)));
});
Sb.id = Mb; xb.caixas[Mb] = Sb; Lb++;
});
return Lb > 0;
}
if (wb.op === "cota") {
if (wb.id == null || !wb.a || !wb.b) return false;
ib(xb, "cota", wb.id, { a: g(wb.a), b: g(wb.b), off: b(wb.off, 0.5), valor: d(f(wb.a, wb.b)) });
return true;
}
if (wb.op === "apagar" && xb.ext.cotas && xb.ext.cotas[wb.id]) {
delete xb.ext.cotas[wb.id]; xb.ext.ordemCotas.splice(xb.ext.ordemCotas.indexOf(wb.id), 1);
return true;
}
return false;
}
function lb(wb, xb) {
var yb = wb.ext.cotas || {};
xb.cotas = (wb.ext.ordemCotas || []).map(function (zb) { var Ab = yb[zb]; Ab.valor = d(f(Ab.a, Ab.b)); return Ab; });
}
function mb(wb) { return !!wb && c(wb.x) && c(wb.z) && (wb.y == null || c(wb.y)); }
function nb(wb) {
if (wb.op === "transformar") return Array.isArray(wb.ids) && wb.ids.length > 0 && fa(wb.T) && (!wb.copia || (!!wb.novos && typeof wb.novos === "object"));
if (wb.op === "matriz") return Array.isArray(wb.ids) && wb.ids.length > 0 && za(wb) && Array.isArray(wb.novos) && wb.novos.length === wb.n - 1 && wb.novos.every(function (xb) { return xb && typeof xb === "object"; });
if (wb.op === "esticar") return wb.id != null && c(wb.x) && c(wb.z) && (wb.ponta === "a" || wb.ponta === "b" || (typeof wb.ponta === "number" && wb.ponta >= 0 && wb.ponta <= 3));
if (wb.op === "cota") return wb.id != null && mb(wb.a) && mb(wb.b) && f(wb.a, wb.b) >= 0.001 && (wb.off == null || c(wb.off));
if (wb.op === "fixar") return Array.isArray(wb.ids) && wb.ids.length > 0 && wb.ids.every(function (xb) { return xb != null && typeof xb !== "object"; }) && typeof wb.fixo === "boolean";
if (wb.op === "dividir") return wb.id != null && wb.novo != null && String(wb.id) !== String(wb.novo) && c(wb.x) && c(wb.z);
if (wb.op === "escala") return Array.isArray(wb.ids) && wb.ids.length > 0 && wb.ids.every(function (xb) { return xb != null && typeof xb !== "object"; }) && c(wb.cx) && c(wb.cz) && c(wb.fator) && wb.fator >= 0.01 && wb.fator <= 100 && Math.abs(wb.fator - 1) > 1e-9;
return undefined;
}
function ob(wb) {
if (!wb || typeof wb.estender !== "function") return false;
fb = wb;
wb.estender({ nome: "precisao", aplicar: kb, fim: lb, valida: nb });
return true;
}
var pb = {
fim: '<rect x="2.5" y="2.5" width="11" height="11"/>',
meio: '<path d="M8 2.5 L14 13.5 L2 13.5 Z"/>',
intersecao: '<path d="M2.5 2.5 L13.5 13.5 M13.5 2.5 L2.5 13.5"/>',
centro: '<circle cx="8" cy="8" r="5.5"/>',
perpendicular: '<path d="M2.5 13.5 L13.5 13.5 M8 13.5 L8 2.5"/>',
extensao: '<path d="M5 5 L11 11 M11 5 L5 11"/>',
proximo: '<path d="M3 3 L13 3 L3 13 L13 13 Z"/>',
grade: '<path d="M2.5 5.5 L13.5 5.5 M2.5 10.5 L13.5 10.5 M5.5 2.5 L5.5 13.5 M10.5 2.5 L10.5 13.5"/>',
centroide: '<circle cx="8" cy="8" r="5.5"/><path d="M8 4.5 L8 11.5 M4.5 8 L11.5 8"/>',
quadrante: '<path d="M8 2 L14 8 L8 14 L2 8 Z"/>',
insercao: '<rect x="2.5" y="2.5" width="11" height="11"/><path d="M8 5 L8 11 M5 8 L11 8"/>',
no: '<circle cx="8" cy="8" r="5.5"/><path d="M4.5 4.5 L11.5 11.5 M11.5 4.5 L4.5 11.5"/>',
aparente: '<rect x="2.5" y="2.5" width="11" height="11" stroke-dasharray="2 1.5"/><path d="M4.5 4.5 L11.5 11.5 M11.5 4.5 L4.5 11.5"/>',
paralelo: '<path d="M3 13 L9 3 M7 13 L13 3"/>',
tangente: '<circle cx="8" cy="9.5" r="4.5"/><path d="M1.5 5 L14.5 5"/>',
rastreamento: '<path d="M8 1.5 L8 14.5 M1.5 8 L14.5 8" stroke-dasharray="2 1.5"/><circle cx="8" cy="8" r="1.6"/>',
eixo: '<path d="M1.5 8 L14.5 8" stroke-dasharray="4 1.5 1 1.5"/><path d="M8 5 L8 11"/>',
eixos: '<path d="M5 1.5 L5 14.5 M1.5 11 L14.5 11" stroke-dasharray="4 1.5 1 1.5"/>',
vertice: '<path d="M2.5 13.5 L8 2.5 L13.5 13.5"/>',
aresta: '<path d="M2 13 L14 3"/><circle cx="8" cy="8" r="2"/>',
face: '<path d="M2.5 5 L10 2.5 L13.5 11 L6 13.5 Z"/>'
};
var qb = { fim: "ponto final", intersecao: "interseção", meio: "ponto médio", centro: "centro", perpendicular: "perpendicular", extensao: "extensão", proximo: "próximo", grade: "grade",
centroide: "centro geométrico", quadrante: "quadrante", insercao: "inserção", no: "nó", aparente: "interseção aparente", paralelo: "paralelo",
tangente: "tangente", rastreamento: "rastreamento", eixo: "eixo da peça", eixos: "eixos da grade", vertice: "vértice", aresta: "aresta", face: "face" };
function rb(wb) {
var xb = pb[wb]; if (!xb) return "";
return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">' + xb + "</svg>";
}
var sb = {
modificar: [
{ id: "mover-preciso", sub: "mover", rotulo: "Mover", icone: "avancar", dica: "Move o que está selecionado de um ponto base a um ponto final, com snap — dá para digitar a distância e o ângulo (atalho MV)." },
{ id: "copiar", sub: "copiar", rotulo: "Copiar", icone: "copiar", dica: "Copia o que está selecionado de um ponto base a um ponto final; portas e janelas da parede vão junto (atalho CO)." },
{ id: "espelhar", sub: "espelhar", rotulo: "Espelhar", icone: "corte", dica: "Espelha a seleção por um eixo de dois cliques, mantendo ou não o original (atalho MM)." },
{ id: "girar", sub: "girar", rotulo: "Girar", icone: "ciclo", dica: "Gira a seleção em torno de um centro: clique o centro e digite o ângulo, ou clique a referência e o final (atalho RO)." },
{ id: "matriz", sub: "matriz", rotulo: "Matriz", icone: "grade", dica: "Repete a seleção em linha (passo entre itens) ou em volta de um centro (polar) — n itens (atalho AR)." },
{ id: "snaps-editor", sub: null, rotulo: "Snaps", icone: "ima", dica: "Ponto final, meio, interseção, perpendicular, extensão, centro, próximo e grade — liga e desliga cada um e o passo da grade (F3 liga e desliga todos)." },
{ id: "alinhar", sub: "alinhar", rotulo: "Alinhar", icone: "alvo", dica: "Clique a linha de REFERÊNCIA (face, eixo da parede, eixo da grade, eixo do tubo, eixo ou face da peça, ponto de ligação) e depois a linha da peça que vai encostar nela — a peça anda; aparelho, caixa, ralo e tubo levam a rede junto (o traçado se refaz); na face da ponta, a parede estica. Vários seguidos; Esc sai; o cadeado mantém alinhado (atalho AL)." },
{ id: "deslocamento", sub: "deslocar", rotulo: "Deslocamento", icone: "camadas", dica: "Paralela a uma distância (offset): digite a distância na barra de opções e clique na parede/viga do lado para onde ela vai. Com \"Copiar\" nasce outra peça (atalho OF)." },
{ id: "aparar-canto", sub: "aparar", rotulo: "Aparar para\ncanto", icone: "quadrado", dica: "Aparar/estender para canto. TUBO: clique os dois, na planta, no corte ou no 3D: o tracejado mostra o encontro e a ligação nasce ali (joelho, redução ou tê). PAREDE: clique as duas paredes (ou vigas) do lado que FICA — as duas vão até o encontro das linhas de localização e o canto fecha (atalho TR)." },
{ id: "aparar-varios", sub: "aparar-varios", rotulo: "Aparar/estender\nvários", icone: "lista", dica: "Clique a referência e depois cada parede, viga ou TUBO que vai até ela (a referência fica parada; o lado clicado fica). Esc termina." },
{ id: "dividir-elemento", sub: "dividir", rotulo: "Dividir\nelemento", icone: "corte", dica: "Clique na parede ou viga onde ela se divide em duas; porta e janela ficam no pedaço em que estão (atalho SL)." },
{ id: "fixar", sub: "fixar", rotulo: "Fixar", icone: "cadeado", dica: "Fixa a peça selecionada (ou a que você clicar): ela não anda, não estica e não sai até Desafixar (atalho PN)." },
{ id: "desafixar", sub: "desafixar", rotulo: "Desafixar", icone: "destravado", dica: "Solta a peça fixada (atalho UP)." },
{ id: "criar-similar", sub: "similar", rotulo: "Criar\nsimilar", icone: "editar", dica: "Clique numa peça e desenhe outra igual (mesmo tipo e parâmetros): parede e viga com dois cliques, pilar e família com um (atalho CS)." },
{ id: "escala", sub: "escala", rotulo: "Escala", icone: "expandir", dica: "Paredes e vigas: digite o fator na barra de opções, selecione e clique o ponto base — as pontas vão para base + fator × distância (atalho RE)." },
{ id: "elevar", sub: null, rotulo: "Elevar", icone: "elevar", dica: "Sobe ou desce o que está selecionado: X metros (negativo desce), a base ou o topo num nível com deslocamento, ou o topo da viga no topo do pilar em que ela apoia. As ligadas acompanham (Alt: só a seleção); um Ctrl+Z desfaz (atalho EL)." },
{ id: "apoiar", sub: null, rotulo: "Apoiar em…", icone: "apoiar", dica: "Clique a peça (ou use a seleção) e depois a superfície onde ela apoia — laje, forro, telhado, piso, estrado, terreno ou outra peça: ela sobe ou desce até a face de baixo encostar, sem mexer em X e Z. No telhado inclinado vale o ponto mais alto sob a peça. A prévia mostra a cota; Esc cancela; um Ctrl+Z desfaz (atalho AE)." }
],
geometria: [
{ id: "juntas-parede", sub: "juntas", rotulo: "Juntas de\nparede", icone: "parede", dica: "Escolha Topo, Meia-esquadria ou Esquadrar na barra de opções e clique perto do canto de duas paredes." },
{ id: "fechar-cantos", sub: null, rotulo: "Fechar cantos\nabertos", icone: "quadrado", dica: "Acha as pontas de parede que ficaram perto de outra sem estar no canto (a até 0,30 m, configurável), mostra a lista e fecha tudo de uma vez: até o encontro dos eixos (L) ou até a face (T). Pega a seleção, ou o modelo inteiro. Parede desunida de propósito não é tocada; um Ctrl+Z desfaz tudo." },
{ id: "converter-ifc", sub: null, rotulo: "Converter IFC\ngenérico", icone: "ciclo", dica: "Troca as peças \"elemento genérico\" do IFC (o que o SketchUp exporta) por parede, laje, pilar, viga, porta, janela e telhado do modelador, pela GEOMETRIA. Mostra o que vira o quê, com a confiança de cada categoria, e só grava o que você confirmar — um lote, um Ctrl+Z desfaz tudo e o IFC original volta (ele só fica oculto). O que não for reconhecido com segurança continua genérico." },
{ id: "alternar-uniao", sub: "alternar-uniao", rotulo: "Alternar ordem\nde união", icone: "ciclo", dica: "Clique perto do canto de duas paredes: troca a que passa e a que para (o volume de cada uma muda). Em peças unidas (pilar, viga, laje), clique as duas: troca quem corta quem." },
{ id: "unir-geometria", sub: "unir-geo", rotulo: "Unir\ngeometria", icone: "mais", dica: "Clique duas peças (parede, pilar, viga, laje): a de maior prioridade corta a outra — pilar > viga > laje > parede — e o volume comum não conta duas vezes no orçamento." },
{ id: "desunir-geometria", sub: "desunir-geo", rotulo: "Desunir\ngeometria", icone: "fechar", dica: "Clique as duas peças unidas: cada uma volta inteira (na parede × parede, o canto deixa de ser feito)." }
],
pintar: [
{ id: "pintar-face", sub: "pintar", rotulo: "Pintar", icone: "pincel", dica: "Escolha o material (e a composição, se quiser) na barra de opções e clique na FACE da parede ou laje — a área da face (ou da faixa dela) entra no orçamento (atalho PT)." },
{ id: "dividir-face", sub: "dividir-face", rotulo: "Dividir\nface", icone: "azulejo", dica: "Barrado: digite a altura na barra de opções e clique na face da parede — ela vira duas faixas, e cada uma se pinta com o seu material." },
{ id: "remover-pintura", sub: "remover-pintura", rotulo: "Remover\npintura", icone: "lixeira", dica: "Clique na face (ou faixa) pintada: ela volta ao material da parede." }
],
cotar: [
{ id: "cota-alinhada", sub: "cota", rotulo: "Cota\nalinhada", icone: "regua", dica: "Cota permanente entre dois pontos, com snap: clique o 1º, o 2º e onde passa a linha. Fica gravada e aparece no 3D e na planta (atalho DI)." }
]
};
var tb = { MV: "mover", CO: "copiar", MM: "espelhar", RO: "girar", AR: "matriz", DI: "cota", WA: "parede",
AL: "alinhar", OF: "deslocar", TR: "aparar", SL: "dividir", PN: "fixar", UP: "desafixar", CS: "similar", MA: "corresp-tipo", RE: "escala", PT: "pintar" };
var ub = { EL: "elevar" };
var vb = {
TIPOS: K, CLASSE: N, forteParaTrava: G, ORDEM: O, EMPATE: P, ROTULO: qb, GLIFO: pb, FITA: sb, ATALHOS: tb, ATALHOS_CMD: ub,
GRUPOS: L, PADRAO_TIPOS: M, tangentes: u, quadrantes: v, centroide: w, circ3: x, meio2p: y,
naArco: s, direcoesPolares: z, geoDeLinhas: A, dentroPoli: R, CENTRO_SUB: { fundacao: 1, pilar: 1, "met-pilar": 1 },
projReta: m, distPontoSeg: n, intersecaoSegs: o, intersecaoRetas: p, raioSeg: q,
pegada: F, geometria: J, escolher: S, snap: X, snapTodos: V, proximoDaLista: Y, escolherCiclo: Z,
lerNumero: _, lerAngulo: $, lerRetangulo: aa, distAng: ba, pontoPor: ca, orto: da, fmtM: ea,
validaT: fa, ponto: ha, angulo: ia, transformarEl: la,
alcas: ma, esticarCaixa: function (wb, xb, yb) { return na(wb, xb, yb, fb); },
centroDe: oa, cotasTemporarias: qa, opDaCota: sa,
opTransformar: xa, opMatriz: Aa, passosMatriz: ya, opTransformarInst: Ea, opMatrizInst: Fa, juntarOps: Da, segmentosInst: Ga, opCota: Ha, offsetCota: Ia, desenhoCota: Ja,
tipoNoEstado: ta, aplicarOp: kb, validaOp: nb, registrar: ob, glifoSvg: rb,
segmentoPerto: Ta, cantoPerto: eb, linhaDe: Na, fixado: Qa, pontosSimilar: ab, MSG_FIXO: Ra,
opAlinhar: Ua, opDeslocamento: Va, opAparoCanto: Wa, opAparoAte: Xa, opAparoVarios: Ya,
opDividir: Za, opFixar: _a, opSimilar: bb, opCorresponderTipo: cb, opEscala: db
};
if (a.BimEdit) ob(a.BimEdit);
a.BimPrecisao = vb;
if (typeof module !== "undefined" && module.exports) module.exports = vb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
