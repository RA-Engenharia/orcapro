/*RA:ee1b93c9fa81d9cca57371e9e5cc448d:24c746178d362097b92c62db5a6d0fac*/
(function (a) {
"use strict";
function b(zb, Ab) { var Bb = Number(zb); return isFinite(Bb) ? Bb : Ab; }
function c(zb) { return typeof zb === "number" && isFinite(zb); }
function d(zb) { return Math.round(zb * 10000) / 10000; }
function e(zb, Ab) { return { x: zb, z: Ab }; }
function f(zb, Ab) { var Bb = zb.x - Ab.x, Cb = zb.z - Ab.z; return Math.sqrt(Bb * Bb + Cb * Cb); }
function g(zb) { return JSON.parse(JSON.stringify(zb)); }
function h(zb) { var Ab = zb % (2 * Math.PI); if (Ab <= -Math.PI) Ab += 2 * Math.PI; if (Ab > Math.PI) Ab -= 2 * Math.PI; return Ab; }
function i(zb) { return { x: Math.cos(zb), z: -Math.sin(zb) }; }
function j(zb) { return { x: Math.sin(zb), z: Math.cos(zb) }; }
function k(zb, Ab, Bb) { return e(zb.x + Ab.x * Bb, zb.z + Ab.z * Bb); }
function l(zb, Ab) { return zb.x * Ab.x + zb.z * Ab.z; }
function m(zb, Ab, Bb) {
var Cb = Bb.x - Ab.x, Db = Bb.z - Ab.z, Eb = Cb * Cb + Db * Db;
if (Eb < 1e-12) return { t: 0, p: e(Ab.x, Ab.z), d: f(zb, Ab) };
var Fb = ((zb.x - Ab.x) * Cb + (zb.z - Ab.z) * Db) / Eb, Gb = e(Ab.x + Cb * Fb, Ab.z + Db * Fb);
return { t: Fb, p: Gb, d: f(zb, Gb) };
}
function n(zb, Ab, Bb) {
var Cb = m(zb, Ab, Bb);
if (Cb.t < 0) return f(zb, Ab);
if (Cb.t > 1) return f(zb, Bb);
return Cb.d;
}
function o(zb, Ab, Bb, Cb) {
var Db = Ab.x - zb.x, Eb = Ab.z - zb.z, Fb = Cb.x - Bb.x, Gb = Cb.z - Bb.z;
var Hb = Db * Gb - Eb * Fb;
if (Math.abs(Hb) < 1e-10) return null;
var Ib = Bb.x - zb.x, Jb = Bb.z - zb.z;
var Kb = (Ib * Gb - Jb * Fb) / Hb, Lb = (Ib * Eb - Jb * Db) / Hb;
var Mb = 1e-9;
if (Kb < -Mb || Kb > 1 + Mb || Lb < -Mb || Lb > 1 + Mb) return null;
return e(zb.x + Db * Kb, zb.z + Eb * Kb);
}
function p(zb, Ab, Bb, Cb) {
var Db = Ab.x * Cb.z - Ab.z * Cb.x;
if (Math.abs(Db) < 1e-10) return null;
var Eb = Bb.x - zb.x, Fb = Bb.z - zb.z, Gb = (Eb * Cb.z - Fb * Cb.x) / Db;
return e(zb.x + Ab.x * Gb, zb.z + Ab.z * Gb);
}
function q(zb, Ab, Bb, Cb) {
var Db = Cb.x - Bb.x, Eb = Cb.z - Bb.z, Fb = Ab.x * Eb - Ab.z * Db;
if (Math.abs(Fb) < 1e-10) return -1;
var Gb = Bb.x - zb.x, Hb = Bb.z - zb.z;
var Ib = (Gb * Eb - Hb * Db) / Fb, Jb = (Gb * Ab.z - Hb * Ab.x) / Fb;
if (Jb < -1e-9 || Jb > 1 + 1e-9 || Ib < 1e-6) return -1;
return Ib;
}
function r(zb) { var Ab = zb % (2 * Math.PI); return Ab < 0 ? Ab + 2 * Math.PI : Ab; }
function s(zb, Ab) { if (!Ab || !c(Ab.a0) || !c(Ab.a1)) return true; var Bb = r(Ab.a1 - Ab.a0); if (Bb < 1e-9) Bb = 2 * Math.PI; return r(zb - Ab.a0) <= Bb + 1e-9; }
function t(zb, Ab) { return e(zb.c.x + zb.r * Math.cos(Ab), zb.c.z + zb.r * Math.sin(Ab)); }
function u(zb, Ab) {
var Bb = zb.x - Ab.c.x, Cb = zb.z - Ab.c.z, Db = Math.sqrt(Bb * Bb + Cb * Cb);
if (!(Ab.r > 0) || Db <= Ab.r + 1e-9) return [];
var Eb = Math.atan2(Cb, Bb), Fb = Math.acos(Ab.r / Db);
return [Eb + Fb, Eb - Fb].filter(function (Gb) { return s(Gb, Ab); }).map(function (Gb) { return t(Ab, Gb); });
}
function v(zb) {
var Ab = -b(zb.rot, 0), Bb = [];
for (var Cb = 0; Cb < 4; Cb++) { var Db = Ab + Cb * Math.PI / 2; if (s(Db, zb)) Bb.push(t(zb, Db)); }
return Bb;
}
function w(zb) {
var Ab = 0, Bb = 0, Cb = 0, Db = zb ? zb.length : 0;
for (var Eb = 0; Eb < Db; Eb++) {
var Fb = zb[Eb], Gb = zb[(Eb + 1) % Db], Hb = Fb.x * Gb.z - Gb.x * Fb.z;
Ab += Hb; Bb += (Fb.x + Gb.x) * Hb; Cb += (Fb.z + Gb.z) * Hb;
}
if (Math.abs(Ab) < 1e-12) return Db ? H(zb) : null;
return e(Bb / (3 * Ab), Cb / (3 * Ab));
}
function x(zb, Ab, Bb) {
var Cb = zb.x, Db = zb.z, Eb = Ab.x, Fb = Ab.z, Gb = Bb.x, Hb = Bb.z;
var Ib = 2 * (Cb * (Fb - Hb) + Eb * (Hb - Db) + Gb * (Db - Fb)); if (Math.abs(Ib) < 1e-12) return null;
var Jb = ((Cb * Cb + Db * Db) * (Fb - Hb) + (Eb * Eb + Fb * Fb) * (Hb - Db) + (Gb * Gb + Hb * Hb) * (Db - Fb)) / Ib;
var Kb = ((Cb * Cb + Db * Db) * (Gb - Eb) + (Eb * Eb + Fb * Fb) * (Cb - Gb) + (Gb * Gb + Hb * Hb) * (Eb - Cb)) / Ib;
var Lb = e(Jb, Kb), Mb = f(Lb, zb), Nb = Math.atan2(Db - Kb, Cb - Jb), Ob = Math.atan2(Fb - Kb, Eb - Jb), Pb = Math.atan2(Hb - Kb, Gb - Jb);
var Qb = { c: Lb, r: Mb, a0: Nb, a1: Pb };
if (!s(Ob, Qb)) Qb = { c: Lb, r: Mb, a0: Pb, a1: Nb };
return Qb;
}
function y(zb, Ab) { return zb && Ab && c(zb.x) && c(Ab.x) ? e(d((zb.x + Ab.x) / 2), d((zb.z + Ab.z) / 2)) : null; }
function z(zb) {
var Ab = Array.isArray(zb) && zb.length ? zb : [90], Bb = {}, Cb = [];
Ab.forEach(function (Db) { Db = b(Db, 90); if (!(Db > 0)) return; for (var Eb = 0; Eb < 180 - 1e-9; Eb += Db) { var Fb = Math.round(Eb * 1000); if (Bb[Fb]) continue; Bb[Fb] = 1; var Gb = Eb * Math.PI / 180; Cb.push(e(Math.cos(Gb), -Math.sin(Gb))); } });
return Cb;
}
function A(zb) {
var Ab = [], Bb = [], Cb = [], Db = [];
(zb || []).forEach(function (Eb) {
if (!Eb) return;
if (Eb.circ && Eb.circ.c && Eb.circ.r > 0) { var Fb = { c: e(b(Eb.circ.c.x, 0), b(Eb.circ.c.z, 0)), r: +Eb.circ.r, a0: Eb.circ.a0, a1: Eb.circ.a1, rot: 0, id: Eb.id }; B(Fb, Eb.id, Bb, Cb); return; }
var Gb = (Eb.pts || []).map(function (Kb) { return e(b(Kb.x, 0), b(Kb.z, 0)); });
if (Gb.length < 2) { if (Gb.length === 1) Bb.push({ p: Gb[0], tipo: "no", id: Eb.id }); return; }
if (Eb.fechado && Gb.length >= 3) { D(Gb, Eb.id, "face", Ab, Bb); Bb.push({ p: w(Gb), tipo: "centroide", id: Eb.id }); }
else {
for (var Hb = 0; Hb + 1 < Gb.length; Hb++) { var Ib = Gb[Hb], Jb = Gb[Hb + 1]; if (f(Ib, Jb) < 1e-6) continue; Ab.push({ a: Ib, b: Jb, id: Eb.id, k: "face" }); Bb.push({ p: e((Ib.x + Jb.x) / 2, (Ib.z + Jb.z) / 2), tipo: "meio", id: Eb.id }); }
Gb.forEach(function (Kb) { Bb.push({ p: Kb, tipo: "fim", id: Eb.id }); });
}
Db.push({ id: Eb.id });
});
return { els: Db, segs: Ab, pontos: Bb, circs: Cb };
}
function B(zb, Ab, Bb, Cb) {
zb.id = Ab; Cb.push(zb);
Bb.push({ p: zb.c, tipo: "centro", id: Ab });
v(zb).forEach(function (Db) { Bb.push({ p: Db, tipo: "quadrante", id: Ab }); });
if (c(zb.a0) && c(zb.a1)) { Bb.push({ p: t(zb, zb.a0), tipo: "fim", id: Ab }, { p: t(zb, zb.a1), tipo: "fim", id: Ab }); }
}
function C(zb, Ab, Bb, Cb, Db) {
return [k(k(zb, Ab, -Cb), Bb, -Db), k(k(zb, Ab, Cb), Bb, -Db), k(k(zb, Ab, Cb), Bb, Db), k(k(zb, Ab, -Cb), Bb, Db)];
}
function D(zb, Ab, Bb, Cb, Db) {
for (var Eb = 0; Eb < zb.length; Eb++) {
var Fb = zb[Eb], Gb = zb[(Eb + 1) % zb.length];
if (f(Fb, Gb) < 1e-6) continue;
Cb.push({ a: Fb, b: Gb, id: Ab, k: Bb });
Db.push({ p: Fb, tipo: "fim", id: Ab });
Db.push({ p: e((Fb.x + Gb.x) / 2, (Fb.z + Gb.z) / 2), tipo: "meio", id: Ab });
}
}
function E(zb) { return zb && c(zb.cx) && c(zb.cz) && c(zb.comprimento) && c(zb.espessura); }
function F(zb, Ab, Bb) {
if (!zb || zb.id == null) return null;
var Cb = [], Db = [], Eb = [], Fb = [], Gb = zb.id, Hb = 0, Ib;
if (zb.planos && zb.planos.length) {
zb.planos.forEach(function (fc) {
var gc = i(b(fc.rotY, 0)), hc = j(b(fc.rotY, 0));
var ic = C(e(fc.cx, fc.cz), gc, hc, b(fc.comprimento, 0) / 2, b(fc.largura, 0) * Math.abs(Math.cos(b(fc.rotX, 0))) / 2);
D(ic, Gb, "face", Cb, Db); Eb = Eb.concat(ic);
});
Hb = b(zb.planos[0].rotY, 0);
Ib = c(zb.x0) && c(zb.x1) ? e((zb.x0 + zb.x1) / 2, (zb.z0 + zb.z1) / 2) : H(Eb);
Db.push({ p: Ib, tipo: "centro", id: Gb });
return { id: Gb, tipo: "cobertura", centro: Ib, rotY: Hb, cantos: Eb, segs: Cb, pontos: Db, circs: Fb };
}
var Jb = c(zb.cy) && c(zb.altura) ? [zb.cy - zb.altura / 2, zb.cy + zb.altura / 2] : null;
function Kb(fc) { if (Jb) fc.forEach(function (gc) { gc.yr = Jb; }); return fc; }
if (Array.isArray(zb.contorno) && zb.contorno.length >= 3 && zb.tipo === "laje") {
Eb = zb.contorno.map(function (fc) { return Array.isArray(fc) ? e(b(fc[0], 0), b(fc[1], 0)) : e(b(fc.x, 0), b(fc.z, 0)); });
D(Eb, Gb, "face", Cb, Db); Kb(Cb);
Ib = w(Eb); Db.push({ p: Ib, tipo: "centroide", id: Gb });
return { id: Gb, tipo: "laje", centro: Ib, rotY: b(zb.rotY, 0), cantos: Eb, segs: Cb, pontos: Db, circs: Fb };
}
if (E(zb)) {
Hb = b(zb.rotY, 0); Ib = e(zb.cx, zb.cz);
var Lb = i(Hb), Mb = j(Hb), Nb = zb.comprimento / 2, Ob = zb.espessura / 2;
Eb = C(Ib, Lb, Mb, Nb, Ob);
var Pb = zb.perfil, Qb = Pb && (Pb.forma === "circ" ? b(Pb.d, 0) / 2 : Pb.forma === "tubo-circ" ? b(Pb.D, 0) / 2 : 0);
if (Qb > 0) {
B({ c: Ib, r: Qb, rot: Hb }, Gb, Db, Fb); Fb[Fb.length - 1].yr = Jb;
return { id: Gb, tipo: zb.tipo || "caixa", centro: Ib, rotY: Hb, cantos: Eb, segs: Cb, pontos: Db, circs: Fb, hospedada: false };
}
D(Eb, Gb, "face", Cb, Db);
var Rb = zb.tipo === "metal" && zb.metal && zb.metal.kind === "perfil" && zb.metal.ex && Math.abs(b(zb.metal.ex.y, 0)) < 0.9 && Math.abs(b(zb.metal.ex.z, 0)) < 1e-6;
if (zb.tipo === "parede" || zb.tipo === "viga" || Rb) {
var Sb = k(Ib, Lb, -Nb), Tb = k(Ib, Lb, Nb);
Cb.push({ a: Sb, b: Tb, id: Gb, k: "eixo" });
Db.push({ p: Sb, tipo: "fim", id: Gb, eixo: true }, { p: Tb, tipo: "fim", id: Gb, eixo: true }, { p: Ib, tipo: "meio", id: Gb, eixo: true });
if (zb.arco && zb.arco.m && c(zb.arco.m.x)) { var Ub = x(Sb, e(zb.arco.m.x, zb.arco.m.z), Tb); if (Ub) { B(Ub, Gb, Db, Fb); Ub.yr = Jb; } }
} else Db.push({ p: Ib, tipo: "centro", id: Gb });
Kb(Cb);
var Vb = (c(zb.cy) && c(zb.altura)) ? (zb.tipo === "viga" ? zb.cy + zb.altura / 2 : zb.tipo === "parede" ? zb.cy - zb.altura / 2 : (Rb ? zb.cy : null)) : null;
var Wb = zb.tipo === "viga" ? "topo" : zb.tipo === "parede" ? "base" : "eixo";
if (Vb != null) { Cb.forEach(function (fc) { fc.ya = Vb; fc.kya = Wb; }); Db.forEach(function (fc) { fc.y = Vb; fc.ky = Wb; }); }
return { id: Gb, tipo: zb.tipo || "caixa", centro: Ib, rotY: Hb, cantos: Eb, segs: Cb, pontos: Db, circs: Fb, hospedada: false, ya: Vb };
}
if (Bb && c(zb.x0) && c(zb.z0) && c(zb.x1) && c(zb.z1) && zb.tipo == null && zb.nome != null) {
var Xb = e(zb.x0, zb.z0), Yb = e(zb.x1, zb.z1);
if (f(Xb, Yb) < 1e-6) return null;
Cb.push({ a: Xb, b: Yb, id: Gb, k: "eixo-grade" });
Db.push({ p: Xb, tipo: "fim", id: Gb }, { p: Yb, tipo: "fim", id: Gb }, { p: e((Xb.x + Yb.x) / 2, (Xb.z + Yb.z) / 2), tipo: "meio", id: Gb });
return { id: Gb, tipo: "eixo", centro: e((Xb.x + Yb.x) / 2, (Xb.z + Yb.z) / 2), rotY: Math.atan2(-(Yb.z - Xb.z), Yb.x - Xb.x), cantos: [Xb, Yb], segs: Cb, pontos: Db, circs: Fb };
}
if (c(zb.x) && c(zb.z) && zb.famId) {
Hb = b(zb.rotY, 0); Ib = e(zb.x, zb.z);
var Zb = typeof Ab === "function" ? Ab(zb.famId, zb.tipoId, zb.inst) : null, _b = Zb && Zb.caixa;
if (_b && c(_b.x0) && c(_b.x1) && c(_b.z0) && c(_b.z1)) {
var $b = i(Hb), ac = j(Hb);
Eb = [[_b.x0, _b.z0], [_b.x1, _b.z0], [_b.x1, _b.z1], [_b.x0, _b.z1]].map(function (fc) { return e(Ib.x + fc[0] * $b.x + fc[1] * ac.x, Ib.z + fc[0] * $b.z + fc[1] * ac.z); });
D(Eb, Gb, "face", Cb, Db);
} else Eb = [Ib];
Db.push({ p: Ib, tipo: "insercao", id: Gb });
return { id: Gb, tipo: "familia", centro: Ib, rotY: Hb, cantos: Eb, segs: Cb, pontos: Db, circs: Fb, hospedada: !!zb.host };
}
var bc = zb.contorno || zb.pontos;
if (Array.isArray(bc) && bc.length >= 2) {
Eb = bc.map(function (fc) { return Array.isArray(fc) ? e(b(fc[0], 0), b(fc[1], 0)) : e(b(fc.x, 0), b(fc.z, 0)); });
if (zb.fechado !== false && Eb.length >= 3) { D(Eb, Gb, "face", Cb, Db); Ib = w(Eb); Db.push({ p: Ib, tipo: "centroide", id: Gb }); }
else {
for (var cc = 0; cc + 1 < Eb.length; cc++) {
var dc = Eb[cc], ec = Eb[cc + 1]; if (f(dc, ec) < 1e-6) continue;
Cb.push({ a: dc, b: ec, id: Gb, k: "face" });
Db.push({ p: e((dc.x + ec.x) / 2, (dc.z + ec.z) / 2), tipo: "meio", id: Gb });
}
Eb.forEach(function (fc) { Db.push({ p: fc, tipo: "fim", id: Gb }); });
Ib = H(Eb);
}
Kb(Cb);
return { id: Gb, tipo: zb.tipo || "poligono", centro: Ib, rotY: b(zb.rotY, 0), cantos: Eb, segs: Cb, pontos: Db, circs: Fb };
}
if (c(zb.x) && c(zb.z)) { Ib = e(zb.x, zb.z); return { id: Gb, tipo: zb.tipo || "ponto", centro: Ib, rotY: 0, cantos: [Ib], segs: [], pontos: [{ p: Ib, tipo: "no", id: Gb }], circs: Fb }; }
return null;
}
function G(zb, Ab, Bb, Cb) {
if (!Ab) return false;
var Db = (Cb || O)[Ab.sub || Ab.tipo], Eb = Db <= 1 || Ab.tipo === "paralelo" || Ab.tipo === "rastreamento";
if (!Eb || zb !== "inst" || Ab.id == null || Ab.tipo === "insercao" || Ab.tipo === "conector") return Eb;
var Fb = (Bb || []).some(function (Gb) { return Gb && Gb.id === Ab.id && Gb.tipo === "familia"; });
return !Fb;
}
function H(zb) { var Ab = 0, Bb = 0; zb.forEach(function (Cb) { Ab += Cb.x; Bb += Cb.z; }); return zb.length ? e(Ab / zb.length, Bb / zb.length) : e(0, 0); }
var I = { removidosIfc: 1, removidosIfcInfo: 1, invalidas: 1, orfas: 1, cotas: 1, anotacoes: 1 };
function J(zb, Ab) { if (Ab) for (var Bb = 0; Bb < Ab.length; Bb++) zb.push(Ab[Bb]); }
function K(zb, Ab) {
Ab = Ab || {};
var Bb = {}, Cb = [], Db = [], Eb = [], Fb = [];
(Ab.excluir || []).forEach(function (Gb) { Bb[Gb] = 1; });
Object.keys(zb || {}).forEach(function (Gb) {
if (I[Gb] || !Array.isArray(zb[Gb])) return;
zb[Gb].forEach(function (Hb) {
if (!Hb || typeof Hb !== "object" || Bb[Hb.id]) return;
if (Hb.host && Bb[Hb.host.id]) return;
var Ib = F(Hb, Ab.avaliar, !!Ab.eixos); if (!Ib) return;
Cb.push(Ib); J(Db, Ib.segs); J(Eb, Ib.pontos); J(Fb, Ib.circs);
});
});
return { els: Cb, segs: Db, pontos: Eb, circs: Fb };
}
var L = ["fim", "intersecao", "meio", "centro", "centroide", "quadrante", "insercao", "no",
"perpendicular", "tangente", "aparente", "extensao", "paralelo", "rastreamento", "eixo", "proximo", "grade",
"eixos", "vertice", "aresta", "face"];
var M = [
{ id: "pontos", rotulo: "Pontos", tipos: ["fim", "meio", "centro", "centroide", "quadrante", "insercao", "no"] },
{ id: "geometria", rotulo: "Geometria", tipos: ["intersecao", "aparente", "extensao", "eixo", "proximo"] },
{ id: "relacoes", rotulo: "Relações", tipos: ["perpendicular", "paralelo", "tangente"] },
{ id: "referencias", rotulo: "Referências", tipos: ["grade", "eixos", "vertice", "aresta", "face"] },
{ id: "rastreamento", rotulo: "Rastreamento", tipos: ["rastreamento"] }
];
var N = {}; L.forEach(function (zb) { N[zb] = zb !== "face"; });
var O = { fim: 0, intersecao: 0, meio: 0, centro: 0, quadrante: 0, centroide: 0, insercao: 0, no: 0,
perpendicular: 1, tangente: 1, aparente: 1, extensao2: 1, rastreamento2: 1,
extensao: 2, rastreamento: 2, paralelo: 2, eixo: 3, proximo: 3, grade: 4 };
var P = { fim: 0, intersecao: 1, meio: 2, centro: 3, quadrante: 4, centroide: 5, insercao: 6, no: 7,
perpendicular: 8, tangente: 9, aparente: 10, extensao2: 11, rastreamento2: 12,
paralelo: 13, rastreamento: 14, extensao: 15, eixo: 16, proximo: 16, grade: 17 };
var Q = 0.3;
function R(zb, Ab) {
if (!zb || !zb.length) return null;
function Bb(Eb) { return Eb.reduce(function (Fb, Gb) { return !Fb || Gb.d < Fb.d ? Gb : Fb; }, null); }
var Cb = zb.filter(function (Eb) { return Eb.cruzEixos; });
if (Cb.length) return Bb(Cb);
var Db = zb.filter(function (Eb) { return Eb.tipo === "centro" || Eb.tipo === "insercao"; });
if (Db.length) return Bb(Db);
return T(zb, Ab);
}
function S(zb, Ab) {
var Bb = false;
for (var Cb = 0, Db = Ab.length - 1; Cb < Ab.length; Db = Cb++) {
var Eb = Ab[Cb], Fb = Ab[Db];
if (((Eb.z > zb.z) !== (Fb.z > zb.z)) && (zb.x < (Fb.x - Eb.x) * (zb.z - Eb.z) / ((Fb.z - Eb.z) || 1e-12) + Eb.x)) Bb = !Bb;
}
return Bb;
}
function T(zb, Ab) {
if (!zb || !zb.length) return null;
var Bb = Infinity;
zb.forEach(function (Gb) { var Hb = O[Gb.sub || Gb.tipo]; if (Hb < Bb) Bb = Hb; });
var Cb = zb.filter(function (Gb) { return O[Gb.sub || Gb.tipo] === Bb; });
var Db = Infinity; Cb.forEach(function (Gb) { if (Gb.d < Db) Db = Gb.d; });
var Eb = Q * b(Ab, 0.25);
var Fb = Cb.filter(function (Gb) { return Gb.d <= Db + Eb + 1e-12; });
Fb.sort(function (Gb, Hb) { return (P[Gb.sub || Gb.tipo] - P[Hb.sub || Hb.tipo]) || ((Hb.eixo ? 1 : 0) - (Gb.eixo ? 1 : 0)) || (Gb.d - Hb.d); });
return Fb[0];
}
var U = N;
function V(zb, Ab) { if (!zb.yr || !Ab.yr) return true; return zb.yr[0] <= Ab.yr[1] + 1e-6 && Ab.yr[0] <= zb.yr[1] + 1e-6; }
function W(zb, Ab, Bb) {
Bb = Bb || {};
if (Bb.on === false || !zb || !c(zb.x) || !c(zb.z)) return [];
var Cb = b(Bb.tol, 0.25), Db = Bb.tipos || U, Eb = [], Fb = b(Bb.alcance, 30);
Ab = Ab || { segs: [], pontos: [] };
var Gb = Ab.circs || [], Hb = !!(Bb.ref && c(Bb.ref.x) && c(Bb.ref.z)), Ib = Hb ? e(Bb.ref.x, Bb.ref.z) : null;
function Jb(gc, hc, ic) {
var jc = f(gc, zb); if (jc > Cb) return;
var kc = { p: e(d(gc.x), d(gc.z)), tipo: hc, d: jc };
if (ic) Object.keys(ic).forEach(function (lc) { kc[lc] = ic[lc]; });
Eb.push(kc);
}
Ab.pontos.forEach(function (gc) {
if (!Db[gc.tipo]) return;
var hc = { id: gc.id }; if (gc.eixo) hc.eixo = true; if (c(gc.y)) { hc.y = gc.y; if (gc.ky) hc.ky = gc.ky; }
Jb(gc.p, gc.tipo, hc);
});
var Kb = Ab.segs.filter(function (gc) { return n(zb, gc.a, gc.b) <= Cb; });
if (Db.intersecao || Db.aparente) {
for (var Lb = 0; Lb < Kb.length; Lb++) for (var Mb = Lb + 1; Mb < Kb.length; Mb++) {
if (Kb[Lb].id === Kb[Mb].id) continue;
var Nb = o(Kb[Lb].a, Kb[Lb].b, Kb[Mb].a, Kb[Mb].b); if (!Nb) continue;
var Ob = V(Kb[Lb], Kb[Mb]);
if (Ob && Db.intersecao) Jb(Nb, "intersecao", { segs: [Kb[Lb], Kb[Mb]] });
else if (!Ob && Db.aparente) Jb(Nb, "aparente", { segs: [Kb[Lb], Kb[Mb]] });
}
}
if (Db.perpendicular && Hb) {
Ab.segs.forEach(function (gc) {
var hc = m(Ib, gc.a, gc.b);
if (hc.t < -1e-9 || hc.t > 1 + 1e-9 || hc.d < 1e-4) return;
Jb(hc.p, "perpendicular", { seg: gc, guias: [{ a: e(Ib.x, Ib.z), b: hc.p }] });
});
}
if (Db.tangente && Hb) Gb.forEach(function (gc) { u(Ib, gc).forEach(function (hc) { Jb(hc, "tangente", { circ: gc, guias: [{ a: e(Ib.x, Ib.z), b: hc }] }); }); });
var Pb = [];
if (Db.extensao) {
Ab.segs.forEach(function (gc) {
var hc = m(zb, gc.a, gc.b); if (hc.d > Cb || (hc.t >= 0 && hc.t <= 1)) return;
var ic = hc.t < 0 ? gc.a : gc.b; if (f(ic, hc.p) > Fb) return;
var jc = f(gc.a, gc.b); if (jc < 0.05) return;
Pb.push({ o: ic, d: e((gc.b.x - gc.a.x) / jc, (gc.b.z - gc.a.z) / jc), foot: hc.p, dd: hc.d, y: c(gc.ya) ? gc.ya : undefined, ky: gc.kya });
});
var Qb = [], Rb = [];
var Sb = Ab.pontos.filter(function (gc) { return gc.tipo === "fim"; }).map(function (gc) { Qb.push(c(gc.y) ? gc.y : undefined); Rb.push(gc.ky); return gc.p; });
if (Hb) { Sb.push(e(Ib.x, Ib.z)); Qb.push(c(Bb.refY) ? Bb.refY : undefined); Rb.push(undefined); }
var Tb = function (gc, hc) {
return Kb.some(function (ic) { var jc = f(ic.a, ic.b); if (jc < 1e-9) return false; var kc = Math.abs(((ic.b.x - ic.a.x) * hc.z - (ic.b.z - ic.a.z) * hc.x) / jc); return kc < 1e-6 && n(gc, ic.a, ic.b) < 1e-6; });
};
Sb.forEach(function (gc, hc) {
if (f(gc, zb) > Fb || f(gc, zb) <= Cb) return;
if (Math.abs(zb.z - gc.z) <= Cb && !Tb(e(zb.x, gc.z), e(1, 0))) Pb.push({ o: gc, d: e(1, 0), foot: e(zb.x, gc.z), dd: Math.abs(zb.z - gc.z), y: Qb[hc], ky: Rb[hc] });
if (Math.abs(zb.x - gc.x) <= Cb && !Tb(e(gc.x, zb.z), e(0, 1))) Pb.push({ o: gc, d: e(0, 1), foot: e(gc.x, zb.z), dd: Math.abs(zb.x - gc.x), y: Qb[hc], ky: Rb[hc] });
});
Pb.forEach(function (gc) { Jb(gc.foot, "extensao", c(gc.y) ? { guias: [{ a: gc.o, b: gc.foot }], y: gc.y, ky: gc.ky } : { guias: [{ a: gc.o, b: gc.foot }] }); });
for (var Ub = 0; Ub < Pb.length; Ub++) for (var Vb = Ub + 1; Vb < Pb.length && Vb < 40; Vb++) {
var Wb = p(Pb[Ub].o, Pb[Ub].d, Pb[Vb].o, Pb[Vb].d); if (!Wb) continue;
Jb(Wb, "extensao", { sub: "extensao2", guias: [{ a: Pb[Ub].o, b: Wb }, { a: Pb[Vb].o, b: Wb }] });
}
}
if (Db.rastreamento && Array.isArray(Bb.adquiridos) && Bb.adquiridos.length) {
var Xb = z(Bb.incs), Yb = [];
Bb.adquiridos.forEach(function (gc, hc) {
if (!gc || !c(gc.x) || !c(gc.z)) return;
var ic = e(gc.x, gc.z); if (f(ic, zb) > Fb) return;
Xb.forEach(function (jc) { var kc = (zb.x - ic.x) * jc.x + (zb.z - ic.z) * jc.z, lc = e(ic.x + jc.x * kc, ic.z + jc.z * kc); Yb.push({ o: ic, d: jc, foot: lc, dd: f(lc, zb), iq: hc }); });
});
Yb.forEach(function (gc) { if (gc.dd <= Cb && f(gc.o, zb) > Cb) Jb(gc.foot, "rastreamento", { guias: [{ a: gc.o, b: gc.foot }] }); });
var Zb = Yb.filter(function (gc) { return gc.dd <= 3 * Cb; });
for (var _b = 0; _b < Zb.length; _b++) for (var $b = _b + 1; $b < Zb.length && $b < 60; $b++) {
if (Zb[_b].iq === Zb[$b].iq) continue;
var ac = p(Zb[_b].o, Zb[_b].d, Zb[$b].o, Zb[$b].d); if (!ac) continue;
Jb(ac, "rastreamento", { sub: "rastreamento2", guias: [{ a: Zb[_b].o, b: ac }, { a: Zb[$b].o, b: ac }] });
}
}
if (Db.paralelo && Hb && Array.isArray(Bb.paralelos)) {
Bb.paralelos.forEach(function (gc) {
if (!gc || !gc.a || !gc.b) return;
var hc = f(gc.a, gc.b); if (hc < 1e-6) return;
var ic = e((gc.b.x - gc.a.x) / hc, (gc.b.z - gc.a.z) / hc), jc = (zb.x - Ib.x) * ic.x + (zb.z - Ib.z) * ic.z;
if (Math.abs(jc) < Cb) return;
var kc = e(Ib.x + ic.x * jc, Ib.z + ic.z * jc);
Jb(kc, "paralelo", { seg: gc, guias: [{ a: e(Ib.x, Ib.z), b: kc }, { a: gc.a, b: gc.b }] });
});
}
if (Db.eixo) Kb.forEach(function (gc) {
if (gc.k !== "eixo") return;
var hc = m(zb, gc.a, gc.b), ic = Math.max(0, Math.min(1, hc.t)), jc = { seg: gc, id: gc.id };
if (c(gc.ya)) { jc.y = gc.ya; jc.ky = gc.kya; }
Jb(e(gc.a.x + (gc.b.x - gc.a.x) * ic, gc.a.z + (gc.b.z - gc.a.z) * ic), "eixo", jc);
});
if (Db.proximo) {
Kb.forEach(function (gc) {
if (Db.eixo && gc.k === "eixo") return;
var hc = m(zb, gc.a, gc.b); var ic = Math.max(0, Math.min(1, hc.t));
Jb(e(gc.a.x + (gc.b.x - gc.a.x) * ic, gc.a.z + (gc.b.z - gc.a.z) * ic), "proximo", c(gc.ya) ? { seg: gc, y: gc.ya, ky: gc.kya } : { seg: gc });
});
Gb.forEach(function (gc) { var hc = zb.x - gc.c.x, ic = zb.z - gc.c.z, jc = Math.sqrt(hc * hc + ic * ic); if (jc < 1e-9) return; var kc = Math.atan2(ic, hc); if (!s(kc, gc)) return; Jb(t(gc, kc), "proximo", { circ: gc }); });
}
if (Bb.prefereCentro) {
var bc = {};
(Ab.els || []).forEach(function (gc) { if (gc && gc.id != null && gc.cantos && gc.cantos.length >= 3 && S(zb, gc.cantos)) bc[gc.id] = 1; });
Eb = Eb.filter(function (gc) {
if (gc.id != null && bc[gc.id] && /^(fim|meio|proximo|quadrante)$/.test(gc.tipo)) return false;
if (gc.segs && gc.segs.some(function (hc) { return bc[hc.id]; })) return false;
if (gc.seg && bc[gc.seg.id]) return false;
return true;
});
Eb.forEach(function (gc) { if (gc.tipo === "intersecao" && gc.segs && gc.segs.length === 2 && gc.segs.every(function (hc) { return hc.k === "eixo-grade"; })) gc.cruzEixos = true; });
}
var cc = X(Eb, Cb, !!Bb.prefereCentro);
var dc = b(Bb.grade, 0);
if (Db.grade && dc > 0) {
var ec = Bb.origemGrade || e(0, 0);
var fc = e(ec.x + Math.round((zb.x - ec.x) / dc) * dc, ec.z + Math.round((zb.z - ec.z) / dc) * dc);
cc.push({ p: e(d(fc.x), d(fc.z)), tipo: "grade", d: f(fc, zb) });
}
return cc;
}
function X(zb, Ab, Bb) {
if (!zb || !zb.length) return [];
var Cb = Bb ? R(zb, Ab) : T(zb, Ab);
if (!Cb) return [];
function Db(Gb) { return Math.round(Gb.p.x * 10000) + ":" + Math.round(Gb.p.z * 10000) + ":" + (Gb.y == null ? "" : Math.round(Gb.y * 10000)); }
var Eb = {}; Eb[Db(Cb)] = 1;
var Fb = zb.filter(function (Gb) { return Gb !== Cb; }).sort(function (Gb, Hb) {
return (O[Gb.sub || Gb.tipo] - O[Hb.sub || Hb.tipo]) || (Gb.d - Hb.d) || (P[Gb.sub || Gb.tipo] - P[Hb.sub || Hb.tipo]);
}).filter(function (Gb) { var Hb = Db(Gb); if (Eb[Hb]) return false; Eb[Hb] = 1; return true; });
return [Cb].concat(Fb);
}
function Y(zb, Ab, Bb) { var Cb = W(zb, Ab, Bb); return Cb.length ? Cb[0] : null; }
function Z(zb, Ab) { var Bb = zb ? zb.length : 0; return Bb ? (((Ab | 0) + 1) % Bb) : 0; }
function _(zb, Ab, Bb, Cb, Db) {
var Eb = Ab ? Ab.length : 0, Fb = Db != null ? Db : 4;
if (!zb) zb = {};
var Gb = Eb ? (Ab[0].tipo + ":" + Math.round(Ab[0].p.x * 1000) + ":" + Math.round(Ab[0].p.z * 1000) + "/" + Eb) : "";
var Hb = Bb && zb.pos ? (Math.abs(Bb.x - zb.pos.x) > Fb || Math.abs(Bb.y - zb.pos.y) > Fb) : !!(Bb && !zb.pos);
if (Hb || zb.sig !== Gb) { zb.idx = 0; if (Bb) zb.pos = { x: Bb.x, y: Bb.y }; zb.sig = Gb; }
if (!Eb) { zb.idx = 0; return { sn: null, idx: 0, n: 0 }; }
if (Cb && Eb > 1) zb.idx = Z(Ab, zb.idx | 0);
if ((zb.idx | 0) >= Eb) zb.idx = 0;
return { sn: Ab[zb.idx | 0], idx: zb.idx | 0, n: Eb };
}
function $(zb) {
var Ab = String(zb == null ? "" : zb).trim().toLowerCase().replace(/\s+/g, "");
var Bb = /^(-?\d+(?:[.,]\d+)?)(mm|cm|m)?$/.exec(Ab); if (!Bb) return null;
var Cb = parseFloat(Bb[1].replace(",", ".")); if (!isFinite(Cb)) return null;
return Bb[2] === "cm" ? Cb / 100 : Bb[2] === "mm" ? Cb / 1000 : Cb;
}
function aa(zb) {
var Ab = String(zb == null ? "" : zb).trim().replace(/[°º\s]/g, "").replace(",", ".");
if (!/^-?\d+(\.\d+)?$/.test(Ab)) return null;
var Bb = parseFloat(Ab); return isFinite(Bb) ? Bb : null;
}
function ba(zb) {
var Ab = String(zb == null ? "" : zb).toLowerCase().split(/[x×;*]/);
if (Ab.length !== 2) return null;
var Bb = $(Ab[0]), Cb = $(Ab[1]);
return Bb > 0 && Cb > 0 ? { a: Bb, b: Cb } : null;
}
function ca(zb, Ab) {
var Bb = Ab.x - zb.x, Cb = Ab.z - zb.z, Db = Math.atan2(-Cb, Bb) * 180 / Math.PI;
if (Db < 0) Db += 360;
return { dist: Math.sqrt(Bb * Bb + Cb * Cb), graus: Math.abs(Db - 360) < 1e-9 ? 0 : Db };
}
function da(zb, Ab, Bb) { var Cb = Bb * Math.PI / 180; return e(zb.x + Ab * Math.cos(Cb), zb.z - Ab * Math.sin(Cb)); }
function ea(zb, Ab) { return Math.abs(Ab.x - zb.x) >= Math.abs(Ab.z - zb.z) ? e(Ab.x, zb.z) : e(zb.x, Ab.z); }
function fa(zb, Ab) { return (Math.round(zb * 100) / 100).toFixed(Ab == null ? 2 : Ab).replace(".", ","); }
function ga(zb) {
if (!zb || typeof zb !== "object") return false;
if (zb.tipo === "mover") return c(zb.dx) && c(zb.dz);
if (zb.tipo === "girar") return c(zb.cx) && c(zb.cz) && c(zb.graus);
if (zb.tipo === "espelhar") return c(zb.ax) && c(zb.az) && c(zb.bx) && c(zb.bz) && (Math.abs(zb.bx - zb.ax) + Math.abs(zb.bz - zb.az)) > 1e-6;
return false;
}
function ha(zb) { return Math.atan2(-(zb.bz - zb.az), zb.bx - zb.ax); }
function ia(zb, Ab) {
if (Ab.tipo === "mover") return e(zb.x + Ab.dx, zb.z + Ab.dz);
if (Ab.tipo === "girar") {
var Bb = Ab.graus * Math.PI / 180, Cb = zb.x - Ab.cx, Db = -(zb.z - Ab.cz), Eb = Math.cos(Bb), Fb = Math.sin(Bb);
return e(Ab.cx + (Cb * Eb - Db * Fb), Ab.cz - (Cb * Fb + Db * Eb));
}
var Gb = ha(Ab), Hb = Math.cos(Gb), Ib = Math.sin(Gb), Jb = zb.x - Ab.ax, Kb = -(zb.z - Ab.az), Lb = 2 * (Jb * Hb + Kb * Ib);
return e(Ab.ax + (Lb * Hb - Jb), Ab.az - (Lb * Ib - Kb));
}
function ja(zb, Ab) {
if (Ab.tipo === "girar") return h(zb + Ab.graus * Math.PI / 180);
if (Ab.tipo === "espelhar") return h(2 * ha(Ab) - zb);
return zb;
}
function ka(zb) { return zb.tipo === "girar" ? zb.graus * Math.PI / 180 : zb.tipo === "espelhar" ? 2 * ha(zb) : 0; }
function la(zb) { return e(d(zb.x), d(zb.z)); }
function ma(zb, Ab, Bb) {
var Cb = g(Ab), Db;
if (zb === "caixa") {
Db = la(ia(e(Ab.cx, Ab.cz), Bb)); Cb.cx = Db.x; Cb.cz = Db.z; Cb.rotY = d(ja(b(Ab.rotY, 0), Bb));
if (Ab.arco && Ab.arco.m) { var Eb = ia(e(Ab.arco.m.x, Ab.arco.m.z), Bb); Cb.arco = { m: { x: Math.round(Eb.x * 1e6) / 1e6, z: Math.round(Eb.z * 1e6) / 1e6 } }; }
}
else if (zb === "cobertura") {
Cb.planos = (Ab.planos || []).map(function (Pb) {
var Qb = g(Pb), Rb = la(ia(e(Pb.cx, Pb.cz), Bb));
Qb.cx = Rb.x; Qb.cz = Rb.z; Qb.rotY = d(ja(b(Pb.rotY, 0), Bb));
if (Bb.tipo === "espelhar") Qb.rotX = d(-b(Pb.rotX, 0));
return Qb;
});
var Fb = la(ia(e((Ab.x0 + Ab.x1) / 2, (Ab.z0 + Ab.z1) / 2), Bb)), Gb = ka(Bb), Hb = Math.abs(Math.cos(Gb)), Ib = Math.abs(Math.sin(Gb));
var Jb = (Ab.x1 - Ab.x0) / 2, Kb = (Ab.z1 - Ab.z0) / 2, Lb = Hb * Jb + Ib * Kb, Mb = Ib * Jb + Hb * Kb;
Cb.x0 = d(Fb.x - Lb); Cb.x1 = d(Fb.x + Lb); Cb.z0 = d(Fb.z - Mb); Cb.z1 = d(Fb.z + Mb);
if (Ib > 0.7071 && (Ab.eixo === "x" || Ab.eixo === "z")) Cb.eixo = Ab.eixo === "x" ? "z" : "x";
} else if (zb === "familia") {
Db = la(ia(e(Ab.x, Ab.z), Bb)); Cb.x = Db.x; Cb.z = Db.z; Cb.rotY = d(ja(b(Ab.rotY, 0), Bb));
if (Bb.tipo === "espelhar" && b(Bb.v, 1) >= 2) Cb.rotY = d(h(ja(b(Ab.rotY, 0), Bb) + Math.PI));
}
else if (zb === "cota") {
var Nb = la(ia(e(Ab.a.x, Ab.a.z), Bb)), Ob = la(ia(e(Ab.b.x, Ab.b.z), Bb));
Cb.a.x = Nb.x; Cb.a.z = Nb.z; Cb.b.x = Ob.x; Cb.b.z = Ob.z;
if (Bb.tipo === "espelhar") Cb.off = d(-b(Ab.off, 0));
} else if (zb === "anotacao") { Db = la(ia(e(Ab.x, Ab.z), Bb)); Cb.x = Db.x; Cb.z = Db.z; }
return Cb;
}
function na(zb) {
if (!E(zb)) return [];
var Ab = b(zb.rotY, 0), Bb = i(Ab), Cb = j(Ab), Db = e(zb.cx, zb.cz);
if (zb.tipo === "parede" || zb.tipo === "viga") return [{ k: "a", p: la(k(Db, Bb, -zb.comprimento / 2)) }, { k: "b", p: la(k(Db, Bb, zb.comprimento / 2)) }];
if (zb.tipo === "laje") return C(Db, Bb, Cb, zb.comprimento / 2, zb.espessura / 2).map(function (Eb, Fb) { return { k: Fb, p: la(Eb) }; });
return [];
}
function oa(zb, Ab, Bb, Cb) {
if (!E(zb) || !Bb || !c(Bb.x) || !c(Bb.z)) return null;
var Db = b(zb.rotY, 0), Eb = i(Db), Fb = j(Db), Gb = e(zb.cx, zb.cz), Hb = null;
if (zb.tipo === "parede" || zb.tipo === "viga") {
if (Ab !== "a" && Ab !== "b") return null;
var Ib = k(Gb, Eb, -zb.comprimento / 2), Jb = k(Gb, Eb, zb.comprimento / 2);
if (Ab === "a") Ib = Bb; else Jb = Bb;
Hb = zb.tipo === "parede" ? Cb.parede(Ib, Jb, zb.espessura, zb.altura, zb.cy - zb.altura / 2)
: Cb.viga(Ib, Jb, zb.espessura, zb.altura, zb.cy + zb.altura / 2);
} else if (zb.tipo === "laje") {
var Kb = Number(Ab); if (!(Kb >= 0 && Kb <= 3) || Kb !== Math.floor(Kb)) return null;
var Lb = C(Gb, Eb, Fb, zb.comprimento / 2, zb.espessura / 2), Mb = Lb[(Kb + 2) % 4];
var Nb = { u: l(e(Bb.x - Gb.x, Bb.z - Gb.z), Eb), n: l(e(Bb.x - Gb.x, Bb.z - Gb.z), Fb) }, Ob = { u: l(e(Mb.x - Gb.x, Mb.z - Gb.z), Eb), n: l(e(Mb.x - Gb.x, Mb.z - Gb.z), Fb) };
var Pb = Math.abs(Nb.u - Ob.u), Qb = Math.abs(Nb.n - Ob.n);
if (!(Pb > 0.05) || !(Qb > 0.05)) return null;
var Rb = k(k(Gb, Eb, (Nb.u + Ob.u) / 2), Fb, (Nb.n + Ob.n) / 2);
Hb = { cx: d(Rb.x), cz: d(Rb.z), cy: zb.cy, comprimento: d(Pb), espessura: d(Qb), altura: zb.altura, rotY: zb.rotY, area: d(Pb * Qb), volume: d(Pb * Qb * zb.altura) };
}
if (!Hb) return null;
var Sb = g(zb);
["cx", "cy", "cz", "comprimento", "altura", "espessura", "rotY", "area", "volume", "comprimentoViga"].forEach(function (Tb) { if (Hb[Tb] != null) Sb[Tb] = Hb[Tb]; });
return Sb;
}
function pa(zb) {
if (!zb) return null;
if (zb.planos) return e((zb.x0 + zb.x1) / 2, (zb.z0 + zb.z1) / 2);
if (E(zb)) return e(zb.cx, zb.cz);
if (c(zb.x) && c(zb.z)) return e(zb.x, zb.z);
return null;
}
var qa = typeof WeakMap === "undefined" ? null : new WeakMap();
function ra(zb, Ab) {
var Bb = zb.caixas || null, Cb = zb.familias || null, Db = zb.coberturas || null, Eb = qa.get(zb), Fb = [Bb, Cb, Db], Gb, Hb;
if (!Eb || Eb.c !== Bb || Eb.f !== Cb || Eb.o !== Db || Eb.n !== (Bb ? Bb.length : 0) + (Cb ? Cb.length : 0) * 1e6 + (Db ? Db.length : 0) * 1e12) {
Eb = { c: Bb, f: Cb, o: Db, n: (Bb ? Bb.length : 0) + (Cb ? Cb.length : 0) * 1e6 + (Db ? Db.length : 0) * 1e12, m: new Map() };
for (Gb = 0; Gb < 3; Gb++) for (Hb = 0; Fb[Gb] && Hb < Fb[Gb].length; Hb++) if (Fb[Gb][Hb] && !Eb.m.has(Fb[Gb][Hb].id)) Eb.m.set(Fb[Gb][Hb].id, [Gb, Hb]);
qa.set(zb, Eb);
}
var Ib = Eb.m.get(Ab); if (!Ib) return null;
var Jb = Fb[Ib[0]][Ib[1]]; return Jb && Jb.id === Ab ? Jb : undefined;
}
function sa(zb, Ab) {
var Bb = ["caixas", "familias", "coberturas"];
if (qa && zb && typeof zb === "object") { var Cb = ra(zb, Ab); if (Cb !== undefined) return Cb; }
for (var Db = 0; Db < Bb.length; Db++) { var Eb = (zb && zb[Bb[Db]]) || []; for (var Fb = 0; Fb < Eb.length; Fb++) if (Eb[Fb] && Eb[Fb].id === Ab) return Eb[Fb]; }
return null;
}
function ta(zb, Ab, Bb) {
Bb = Bb || {};
var Cb = sa(zb, Ab); if (!Cb) return [];
var Db = K(zb, { avaliar: Bb.avaliar }), Eb = null, Fb = b(Bb.alcance, 50);
Db.els.forEach(function (Pb) { if (Pb.id === Ab) Eb = Pb; });
if (!Eb) return [];
var Gb = i(Eb.rotY), Hb = j(Eb.rotY), Ib = Eb.centro, Jb = [];
var Kb = { up: 0, un: 0, np: 0, nn: 0 };
Eb.cantos.forEach(function (Pb) { var Qb = e(Pb.x - Ib.x, Pb.z - Ib.z), Rb = l(Qb, Gb), Sb = l(Qb, Hb); if (Rb > Kb.up) Kb.up = Rb; if (-Rb > Kb.un) Kb.un = -Rb; if (Sb > Kb.np) Kb.np = Sb; if (-Sb > Kb.nn) Kb.nn = -Sb; });
var Lb = [{ k: "u+", d: Gb, e: Kb.up }, { k: "u-", d: e(-Gb.x, -Gb.z), e: Kb.un }, { k: "n+", d: Hb, e: Kb.np }, { k: "n-", d: e(-Hb.x, -Hb.z), e: Kb.nn }];
if (Eb.hospedada) Lb = Lb.slice(0, 2);
var Mb = {}; if (Cb.host == null) ((zb && zb.familias) || []).forEach(function (Pb) { if (Pb && !(Pb.id in Mb)) Mb[Pb.id] = !!(Pb.host && Pb.host.id === Ab); });
var Nb = Db.segs.filter(function (Pb) { return Pb.id !== Ab && Pb.k !== "eixo" && !(Cb.host == null && Pb.id != null && Mb[Pb.id]); });
Lb.forEach(function (Pb) {
var Qb = k(Ib, Pb.d, Pb.e), Rb = -1, Sb = null;
Nb.forEach(function (Tb) { var Ub = q(Qb, Pb.d, Tb.a, Tb.b); if (Ub > 0 && Ub <= Fb && (Rb < 0 || Ub < Rb)) { Rb = Ub; Sb = Tb.id; } });
if (Rb > 0) Jb.push({ k: Pb.k, dir: la(Pb.d), de: la(Qb), ate: la(k(Qb, Pb.d, Rb)), valor: d(Rb), vizinho: Sb });
});
if (Cb.tipo === "parede" || Cb.tipo === "viga") {
var Ob = na(Cb);
Jb.push({ k: "comprimento", dir: la(Gb), de: Ob[0].p, ate: Ob[1].p, valor: d(Cb.comprimento), vizinho: null });
}
return Jb;
}
function ua(zb, Ab, Bb) {
var Cb = (zb && zb.familias) || [];
for (var Db = 0; Db < Cb.length; Db++) if (Cb[Db].id === Ab) return !!(Cb[Db].host && Cb[Db].host.id === Bb);
return false;
}
function va(zb, Ab, Bb, Cb) {
var Db = sa(zb, Ab); if (!Db || !Bb || !(Cb >= 0) || !c(Cb) || Db.fixo) return null;
if (Bb.k === "comprimento") {
if (!(Cb > 0.05)) return null;
var Eb = na(Db); if (Eb.length < 2) return null;
var Fb = k(Eb[0].p, Bb.dir, Cb);
return { op: "esticar", id: Ab, ponta: "b", x: d(Fb.x), z: d(Fb.z) };
}
var Gb = pa(Db); if (!Gb) return null;
var Hb = k(Gb, Bb.dir, Bb.valor - Cb);
return { op: "mover", id: Ab, cx: d(Hb.x), cz: d(Hb.z) };
}
function wa(zb, Ab) {
function Bb(Cb) { return ((zb && zb[Cb]) || []).some(function (Db) { return Db && Db.id === Ab; }); }
if (Bb("caixas")) return "caixa"; if (Bb("coberturas")) return "cobertura"; if (Bb("familias")) return "familia";
if (Bb("cotas")) return "cota"; if (Bb("anotacoes")) return "anotacao"; return null;
}
var xa = { caixa: "e", cobertura: "e", cota: "e", familia: "f", anotacao: "a" };
function ya(zb, Ab, Bb) {
var Cb = [], Db = {};
(Ab || []).forEach(function (Eb) { if (!Db[Eb] && wa(zb, Eb)) { Db[Eb] = 1; Cb.push(Eb); } });
if (Bb) ((zb && zb.familias) || []).forEach(function (Eb) { if (Eb.host && Db[Eb.host.id] && !Db[Eb.id]) { Db[Eb.id] = 1; Cb.push(Eb.id); } });
return Cb;
}
function za(zb, Ab, Bb) {
var Cb = {}; Ab.forEach(function (Db) { Cb[Db] = Bb(xa[wa(zb, Db)] || "e"); }); return Cb;
}
function Aa(zb, Ab, Bb, Cb, Db) {
if (!ga(Bb)) return { erro: "Transformação inválida." };
var Eb = ya(zb, Ab, !!Cb);
if (!Eb.length) return { erro: "Selecione um elemento criado no OrçaPRO." };
if (!Cb && Eb.some(function (Gb) { var Hb = sa(zb, Gb); return !!(Hb && Hb.fixo); })) return { erro: "Elemento fixado: use Desafixar antes (a peça fixada não anda nem sai)." };
var Fb = { op: "transformar", ids: Eb, T: g(Bb), copia: !!Cb };
if (Fb.T && Fb.T.tipo === "espelhar" && Fb.T.v == null) Fb.T.v = 2;
if (Cb) { if (typeof Db !== "function") return { erro: "Sem gerador de id." }; Fb.novos = za(zb, Eb, Db); }
return { op: Fb };
}
function Ba(zb) {
var Ab = Math.floor(b(zb.n, 0)), Bb = [];
if (zb.tipo === "linear") for (var Cb = 1; Cb < Ab; Cb++) Bb.push({ tipo: "mover", dx: d(zb.dx * Cb), dz: d(zb.dz * Cb) });
else if (zb.tipo === "polar") {
var Db = b(zb.graus, 360), Eb = Math.abs(Math.abs(Db) - 360) < 1e-6 ? Db / Ab : Db / (Ab - 1);
for (var Fb = 1; Fb < Ab; Fb++) Bb.push({ tipo: "girar", cx: zb.cx, cz: zb.cz, graus: d(Eb * Fb) });
}
return Bb;
}
function Ca(zb) {
var Ab = b(zb && zb.n, 0);
if (!zb || Ab !== Math.floor(Ab) || Ab < 2 || Ab > 200) return false;
if (zb.tipo === "linear") return c(zb.dx) && c(zb.dz) && (Math.abs(zb.dx) + Math.abs(zb.dz)) > 1e-4;
if (zb.tipo === "polar") return c(zb.cx) && c(zb.cz) && c(zb.graus) && Math.abs(zb.graus) > 1e-4;
return false;
}
function Da(zb, Ab, Bb, Cb) {
var Db = { tipo: Bb && Bb.tipo, n: b(Bb && Bb.n, 0), dx: b(Bb && Bb.dx, 0), dz: b(Bb && Bb.dz, 0), cx: b(Bb && Bb.cx, 0), cz: b(Bb && Bb.cz, 0), graus: b(Bb && Bb.graus, 360) };
if (!Ca(Db)) return { erro: "Matriz precisa de 2 a 200 itens e de um passo (linear) ou centro e ângulo (polar)." };
var Eb = ya(zb, Ab, true);
if (!Eb.length) return { erro: "Selecione um elemento criado no OrçaPRO." };
var Fb = { op: "matriz", ids: Eb, tipo: Db.tipo, n: Db.n, novos: [] };
if (Db.tipo === "linear") { Fb.dx = d(Db.dx); Fb.dz = d(Db.dz); } else { Fb.cx = d(Db.cx); Fb.cz = d(Db.cz); Fb.graus = d(Db.graus); }
for (var Gb = 1; Gb < Db.n; Gb++) Fb.novos.push(za(zb, Eb, Cb));
return { op: Fb };
}
function Ea() {
if (a.HidTransformar) return a.HidTransformar;
if (typeof require === "function") { try { return require("./hidtransformar.js"); } catch (zb) {} }
return null;
}
function Fa() { return "l" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
function Ga(zb, Ab, Bb) {
var Cb = [];
if (zb) { if (zb.op === "lote" && Array.isArray(zb.ops)) Cb = zb.ops.slice(); else Cb = [zb]; }
Cb = Cb.concat(Ab || []);
if (Cb.length === 1) return Cb[0];
return { op: "lote", id: (zb && zb.op === "lote" && zb.id) || Fa(), origem: "modificar", pedido: Bb || (zb && zb.pedido) || "Transformar com as instalações", ops: Cb };
}
function Ha(zb, Ab, Bb, Cb, Db, Eb) {
if (Bb && Bb.tipo === "espelhar" && Bb.v == null) { Bb = g(Bb); Bb.v = 2; }
var Fb = Ea(), Gb = null;
if (Eb && Eb.inst && Eb.inst.length && Fb) {
Gb = Fb.opsTransformar(zb, Eb.inst.concat(Ab || []), Bb, Cb ? "copiar" : "mover", { avaliarFam: Eb.avaliarFam, dy: Eb.dy, ops: Eb.ops });
if (!Gb.ok) return { erro: Gb.erro || Gb.motivo };
}
var Hb = !!(Gb && Gb.ops.length && !(Ab && Ab.length));
var Ib = Hb ? (ga(Bb) ? { op: null } : { erro: "Transformação inválida." }) : Aa(zb, Ab, Bb, Cb, Db);
if (Ib.erro) return Ib;
if (!Gb || !Gb.ops.length) { if (Gb && Gb.avisos.length) Ib.avisos = Gb.avisos; return Ib; }
return { op: Ga(Ib.op, Gb.ops, "Transformar com as instalações"), principal: Ib.op, extra: Gb.ops, avisos: Gb.avisos, inst: Gb };
}
function Ia(zb, Ab, Bb, Cb, Db) {
var Eb = Ea(), Fb = null;
if (Db && Db.inst && Db.inst.length && Eb) {
var Gb = { tipo: Bb && Bb.tipo, n: b(Bb && Bb.n, 0), dx: b(Bb && Bb.dx, 0), dz: b(Bb && Bb.dz, 0), cx: b(Bb && Bb.cx, 0), cz: b(Bb && Bb.cz, 0), graus: b(Bb && Bb.graus, 360) };
if (!Ca(Gb)) return { erro: "Matriz precisa de 2 a 200 itens e de um passo (linear) ou centro e ângulo (polar)." };
if (Gb.tipo === "linear") { Gb.dx = d(Gb.dx); Gb.dz = d(Gb.dz); } else { Gb.cx = d(Gb.cx); Gb.cz = d(Gb.cz); Gb.graus = d(Gb.graus); }
Fb = Eb.opsMatriz(zb, Db.inst.concat(Ab || []), Gb, { avaliarFam: Db.avaliarFam, dy: Db.dy, ops: Db.ops });
if (!Fb.ok) return { erro: Fb.erro || Fb.motivo };
}
var Hb = !!(Fb && Fb.ops.length && !(Ab && Ab.length));
var Ib = Hb ? { op: null } : Da(zb, Ab, Bb, Cb);
if (Ib.erro) return Ib;
if (!Fb || !Fb.ops.length) { if (Fb && Fb.avisos.length) Ib.avisos = Fb.avisos; return Ib; }
return { op: Ga(Ib.op, Fb.ops, "Matriz com as instalações"), principal: Ib.op, extra: Fb.ops, avisos: Fb.avisos, inst: Fb };
}
function Ja(zb, Ab, Bb) { var Cb = Ea(); return Cb && Ab && Ab.length ? Cb.segmentos(zb, Ab, Bb) : []; }
function Ka(zb, Ab, Bb, Cb) {
if (!zb || !Ab || !c(zb.x) || !c(zb.z) || !c(Ab.x) || !c(Ab.z)) return { erro: "Pontos inválidos." };
if (f(zb, Ab) < 0.001) return { erro: "Os dois pontos da cota são o mesmo." };
return { op: { op: "cota", id: Cb, a: { x: d(zb.x), y: d(b(zb.y, 0)), z: d(zb.z) }, b: { x: d(Ab.x), y: d(b(Ab.y, b(zb.y, 0))), z: d(Ab.z) }, off: d(b(Bb, 0.5)) } };
}
function La(zb, Ab, Bb) {
var Cb = f(zb, Ab); if (Cb < 1e-9) return 0;
var Db = (Ab.z - zb.z) / Cb, Eb = -(Ab.x - zb.x) / Cb;
return d((Bb.x - zb.x) * Db + (Bb.z - zb.z) * Eb);
}
function Ma(zb) {
var Ab = f(zb.a, zb.b); if (Ab < 1e-9) return null;
var Bb = (zb.b.z - zb.a.z) / Ab, Cb = -(zb.b.x - zb.a.x) / Ab, Db = b(zb.off, 0);
var Eb = e(zb.a.x + Bb * Db, zb.a.z + Cb * Db), Fb = e(zb.b.x + Bb * Db, zb.b.z + Cb * Db);
return { l1: Eb, l2: Fb, e1: [e(zb.a.x, zb.a.z), Eb], e2: [e(zb.b.x, zb.b.z), Fb], meio: e((Eb.x + Fb.x) / 2, (Eb.z + Fb.z) / 2), valor: d(Ab), nx: Bb, nz: Cb };
}
function Na(zb) { return E(zb) && (zb.tipo === "parede" || zb.tipo === "viga"); }
function Oa() { return a.BimArq || (typeof require === "function" ? (function () { try { return require("./bimarq.js"); } catch (zb) { return null; } })() : null); }
function Pa(zb) { var Ab = Oa(); return zb && zb.tipo === "parede" && zb.linhaLoc && Ab && Ab.wLinhaLoc ? Ab.wLinhaLoc(zb, zb.linhaLoc) : 0; }
function Qa(zb) { var Ab = i(b(zb.rotY, 0)), Bb = j(b(zb.rotY, 0)), Cb = Pa(zb); return { p: k(e(zb.cx, zb.cz), Bb, Cb), u: Ab, n: Bb, w: Cb, c: e(zb.cx, zb.cz) }; }
function Ra(zb, Ab) { var Bb = f(zb, Ab); return Bb > 1e-12 ? e((Ab.x - zb.x) / Bb, (Ab.z - zb.z) / Bb) : null; }
function Sa(zb, Ab) { var Bb = sa(zb, Ab); if (Bb) return Bb; var Cb = (zb && zb.eixos) || []; for (var Db = 0; Db < Cb.length; Db++) if (Cb[Db] && Cb[Db].id === Ab) return Cb[Db]; return null; }
function Ta(zb, Ab) { var Bb = Sa(zb, Ab); return !!(Bb && Bb.fixo); }
var Ua = "Elemento fixado: use Desafixar antes (a peça fixada não anda nem sai).";
function Va(zb, Ab, Bb) {
var Cb = Qa(zb), Db = l(e(Ab.x - Cb.c.x, Ab.z - Cb.c.z), Cb.u), Eb = Bb ? l(e(Bb.x - Cb.c.x, Bb.z - Cb.c.z), Cb.u) : null;
var Fb = Eb == null ? (Db >= 0 ? "b" : "a") : (Eb > Db ? "a" : "b");
var Gb = k(Ab, Cb.n, -Cb.w);
var Hb = na(zb), Ib = Fb === "a" ? Hb[1].p : Hb[0].p;
if (f(Gb, Ib) < 0.05) return null;
return { op: "esticar", id: zb.id, ponta: Fb, x: d(Gb.x), z: d(Gb.z) };
}
function Wa(zb, Ab, Bb, Cb) {
Cb = Cb || {};
var Db = K(zb, { avaliar: Cb.avaliar, excluir: Cb.excluir, eixos: true }), Eb = null, Fb = b(Bb, 0.3);
var Gb = a.BimAlinharInst;
if (Gb && Gb.linhas && Cb.inst !== false) { var Hb = {}; (Cb.excluir || []).forEach(function (Lb) { Hb[Lb] = 1; }); try { Db.segs = Db.segs.concat(Gb.linhas(zb, Cb.avaliar).filter(function (Lb) { return !Hb[Lb.id]; })); } catch (Lb) {} }
var Ib = Cb.paralelaA && Cb.paralelaA.a && Cb.paralelaA.b ? Ra(Cb.paralelaA.a, Cb.paralelaA.b) : null, Jb = null, Kb = Fb;
Db.segs.forEach(function (Lb) {
if (Cb.id != null && Lb.id !== Cb.id) return;
var Mb = n(Ab, Lb.a, Lb.b); if (Mb <= Fb + 1e-12) { Fb = Mb; Eb = Lb; }
if (Ib && Lb.id != null && Mb <= Kb + 1e-12) { var Nb = Ra(Lb.a, Lb.b); if (Nb && Math.abs(Ib.x * Nb.z - Ib.z * Nb.x) <= 1e-3) { Kb = Mb; Jb = Lb; } }
});
if (Jb) { Eb = Jb; Fb = Kb; }
return Eb ? { a: e(Eb.a.x, Eb.a.z), b: e(Eb.b.x, Eb.b.z), id: Eb.id, k: Eb.k, d: Fb } : null;
}
function Xa(zb, Ab, Bb) {
if (!Ab || !Bb || !Ab.a || !Ab.b || !Bb.a || !Bb.b) return { erro: "Alinhar: clique a linha de referência e depois a linha da peça." };
var Cb = a.BimAlinharInst;
if (Cb && Cb.ehInst(zb, Bb.id)) {
if (Ab.id != null && Ab.id === Bb.id) return { erro: "Alinhar: a referência e a peça são a mesma." };
var Db = Ra(Ab.a, Ab.b), Eb = Ra(Bb.a, Bb.b);
if (!Db || !Eb) return { erro: "Linha de comprimento zero." };
if (Math.abs(Db.x * Eb.z - Db.z * Eb.x) > 1e-3) return { erro: "Alinhar: as duas linhas têm de ser paralelas." };
var Fb = e(-Db.z, Db.x), Gb = l(e(Ab.a.x - Bb.a.x, Ab.a.z - Bb.a.z), Fb);
if (Math.abs(Gb) < 1e-5) return { erro: "Já está alinhado." };
return Cb.alinhar(zb, Bb.id, e(Fb.x * Gb, Fb.z * Gb));
}
var Hb = Sa(zb, Bb.id);
if (!Hb || Hb.id == null || !wa(zb, Bb.id)) return { erro: "Alinhar: a segunda linha tem de ser de uma peça criada no OrçaPRO." };
if (Ab.id != null && Ab.id === Bb.id) return { erro: "Alinhar: a referência e a peça são a mesma." };
if (Hb.fixo) return { erro: Ua };
var Ib = Ra(Ab.a, Ab.b), Jb = Ra(Bb.a, Bb.b);
if (!Ib || !Jb) return { erro: "Linha de comprimento zero." };
if (Math.abs(Ib.x * Jb.z - Ib.z * Jb.x) > 1e-3) return { erro: "Alinhar: as duas linhas têm de ser paralelas." };
var Kb = e(-Ib.z, Ib.x), Lb = l(e(Ab.a.x - Bb.a.x, Ab.a.z - Bb.a.z), Kb);
if (Math.abs(Lb) < 1e-5) return { erro: "Já está alinhado." };
var Mb = e(Kb.x * Lb, Kb.z * Lb);
if (Na(Hb) && Math.abs(l(Jb, i(b(Hb.rotY, 0)))) < 1e-3) {
var Nb = na(Hb), Ob = e((Bb.a.x + Bb.b.x) / 2, (Bb.a.z + Bb.b.z) / 2), Pb = f(Ob, Nb[0].p) <= f(Ob, Nb[1].p) ? 0 : 1, Qb = k(Nb[Pb].p, Mb, 1);
return { op: { op: "esticar", id: Hb.id, ponta: Pb === 0 ? "a" : "b", x: d(Qb.x), z: d(Qb.z) } };
}
var Rb = Aa(zb, [Hb.id], { tipo: "mover", dx: d(Mb.x), dz: d(Mb.z) }, false);
if (Cb && Hb.famId && Rb && Rb.op && !Rb.erro) {
var Sb = Cb.alinhar(zb, Hb.id, Mb, Hb);
if (Sb && Sb.familia) return Cb.comFamilia(zb, Rb.op, Sb);
}
return Rb;
}
function Ya(zb, Ab, Bb, Cb, Db, Eb) {
var Fb = sa(zb, Ab);
if (!Na(Fb)) return { erro: "Deslocamento: clique numa parede ou viga criada no OrçaPRO." };
if (!(Bb > 0.0005) || !c(Bb)) return { erro: "Digite a distância do deslocamento (ex.: 0,15)." };
if (!Db && Fb.fixo) return { erro: Ua };
var Gb = j(b(Fb.rotY, 0)), Hb = e(Fb.cx, Fb.cz), Ib = (Cb && c(Cb.x) && l(e(Cb.x - Hb.x, Cb.z - Hb.z), Gb) < 0) ? -1 : 1;
var Jb = { op: "transformar", ids: [Ab], T: { tipo: "mover", dx: d(Gb.x * Bb * Ib), dz: d(Gb.z * Bb * Ib) }, copia: !!Db };
if (Db) { if (typeof Eb !== "function") return { erro: "Sem gerador de id." }; Jb.novos = {}; Jb.novos[Ab] = Eb("e"); }
return { op: Jb };
}
function Za(zb, Ab, Bb, Cb) {
var Db = sa(zb, Ab && Ab.id), Eb = sa(zb, Bb && Bb.id);
if (!Na(Db) || !Na(Eb)) return { erro: "Aparar para canto: clique em duas paredes (ou vigas) criadas no OrçaPRO." };
if (Db.id === Eb.id) return { erro: "Aparar para canto: clique em duas peças diferentes." };
if (Db.fixo || Eb.fixo) return { erro: Ua };
var Fb = Qa(Db), Gb = Qa(Eb), Hb = p(Fb.p, Fb.u, Gb.p, Gb.u);
if (!Hb) return { erro: "Aparar para canto: as duas são paralelas — não há canto." };
var Ib = Va(Db, Hb, Ab.p), Jb = Va(Eb, Hb, Bb.p), Kb = [Ib, Jb].filter(Boolean);
if (!Kb.length) return { erro: "As duas já chegam ao canto." };
if (Kb.length === 1) return { op: Kb[0] };
return { op: { op: "lote", id: typeof Cb === "function" ? Cb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Aparar/estender para canto", ops: Kb } };
}
function _a(zb, Ab, Bb) {
var Cb = sa(zb, Bb && Bb.id);
if (!Na(Cb)) return { erro: "Aparar/estender: clique numa parede ou viga criada no OrçaPRO." };
if (Ab && Ab.id != null && Ab.id === Cb.id) return { erro: "A peça é a própria referência." };
if (Cb.fixo) return { erro: Ua };
var Db = Ab && Ra(Ab.a, Ab.b); if (!Db) return { erro: "Clique primeiro a linha de referência." };
var Eb = Qa(Cb), Fb = p(Eb.p, Eb.u, Ab.a, Db);
if (!Fb) return { erro: "A peça é paralela à referência." };
var Gb = Va(Cb, Fb, Bb.p);
return Gb ? { op: Gb } : { erro: "A peça já chega à referência." };
}
function $a(zb, Ab, Bb, Cb) {
var Db = [], Eb = [];
(Bb || []).forEach(function (Fb) { var Gb = _a(zb, Ab, Fb); if (Gb.op) Db.push(Gb.op); else Eb.push(Gb.erro); });
if (!Db.length) return { erro: Eb[0] || "Nada para aparar." };
return Db.length === 1 ? { op: Db[0] } : { op: { op: "lote", id: typeof Cb === "function" ? Cb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Aparar/estender vários elementos", ops: Db } };
}
function ab(zb, Ab, Bb, Cb) {
var Db = sa(zb, Ab);
if (!Na(Db)) return { erro: "Dividir: clique numa parede ou viga criada no OrçaPRO." };
if (Db.fixo) return { erro: Ua };
if (!Bb || !c(Bb.x) || !c(Bb.z)) return { erro: "Ponto inválido." };
var Eb = i(b(Db.rotY, 0)), Fb = l(e(Bb.x - Db.cx, Bb.z - Db.cz), Eb);
if (!(Math.abs(Fb) < Db.comprimento / 2 - 0.01)) return { erro: "Dividir: clique DENTRO da peça, longe das pontas." };
var Gb = k(e(Db.cx, Db.cz), Eb, Fb);
return { op: { op: "dividir", id: Ab, novo: typeof Cb === "function" ? Cb("e") : null, x: d(Gb.x), z: d(Gb.z) } };
}
function bb(zb, Ab, Bb) {
var Cb = (Ab || []).filter(function (Eb) { return !!Sa(zb, Eb); });
if (!Cb.length) return { erro: (Bb ? "Fixar" : "Desafixar") + ": selecione um elemento criado no OrçaPRO (ou um eixo)." };
var Db = Cb.filter(function (Eb) { return Ta(zb, Eb) !== !!Bb; });
if (!Db.length) return { erro: Bb ? "Já está fixado." : "Não está fixado." };
return { op: { op: "fixar", ids: Db, fixo: !!Bb } };
}
var cb = ["id", "marca", "comentarios", "fixo", "geoUnioes", "uniaoGeo", "cortesFace", "avisosUniao", "pinturas", "revests", "divFaces", "pinturasCalc", "uniao", "topo", "juntas", "vinculoSolto",
"faces", "medidasCamadas", "recuoIni", "recuoFim", "alturaEfetiva", "avisoNivel", "v1Migrado", "unioes", "comprimentoLiq", "armadura"];
function db(zb) {
if (!zb) return 0;
if (zb.famId) return zb.host ? 0 : 1;
if (!E(zb)) return 0;
if (zb.tipo === "parede" || zb.tipo === "viga") return 2;
if (zb.tipo === "pilar") return 1;
if (zb.tipo === "laje" && !zb.contorno) return 2;
return 0;
}
function eb(zb, Ab, Bb, Cb) {
var Db = sa(zb, Ab), Eb = db(Db);
if (!Db) return { erro: "Criar similar: clique numa peça criada no OrçaPRO." };
if (!Eb) return { erro: Db.famId ? "Porta e janela: use Porta/Janela (o vão é aberto na parede)." : (Db.contorno ? "Laje por contorno: use a ferramenta Laje (o contorno é desenhado)." : "Esta peça não tem Criar similar.") };
if (!Bb || Bb.length < Eb || Bb.slice(0, Eb).some(function (Jb) { return !Jb || !c(Jb.x) || !c(Jb.z); })) return { erro: "Criar similar: faltam " + Eb + " ponto(s)." };
if (typeof Cb !== "function") return { erro: "Sem gerador de id." };
if (Db.famId) return { op: { op: "familia", id: Cb("f"), famId: Db.famId, tipoId: Db.tipoId, x: d(Bb[0].x), y: b(Db.y, 0), z: d(Bb[0].z), rotY: b(Db.rotY, 0), inst: g(Db.inst || {}) } };
var Fb = null;
if (Db.tipo === "parede") Fb = ib && ib.parede(Bb[0], Bb[1], Db.espessura, Db.altura, Db.cy - Db.altura / 2);
else if (Db.tipo === "viga") Fb = ib && ib.viga(Bb[0], Bb[1], Db.espessura, Db.altura, Db.topoViga != null ? Db.topoViga : Db.cy + Db.altura / 2);
else if (Db.tipo === "laje") Fb = ib && ib.laje(Bb[0], Bb[1], Db.altura, Db.cy + Db.altura / 2);
else if (Db.tipo === "pilar") Fb = { cx: d(Bb[0].x), cz: d(Bb[0].z) };
if (!Fb) return { erro: "Criar similar: os pontos não formam a peça (comprimento zero?)." };
var Gb = g(Db);
cb.forEach(function (Jb) { delete Gb[Jb]; });
["cx", "cy", "cz", "comprimento", "espessura", "rotY", "area", "volume", "comprimentoViga"].forEach(function (Jb) { if (Fb[Jb] != null) Gb[Jb] = Fb[Jb]; });
if (Db.tipo === "viga" && Db.perfil) { Gb.espessura = Db.espessura; Gb.altura = Db.altura; }
if (Db.tipo === "parede" && Db.linhaLoc) { var Hb = j(b(Gb.rotY, 0)), Ib = Pa(Gb); Gb.cx = d(Gb.cx - Ib * Hb.x); Gb.cz = d(Gb.cz - Ib * Hb.z); }
return { op: { op: "criar", id: Cb("e"), caixa: Gb } };
}
function fb(zb, Ab, Bb, Cb) {
var Db = sa(zb, Ab), Eb = sa(zb, Bb);
if (!Db || !Eb) return { erro: "Corresponder tipo: clique na peça de origem e depois na que muda." };
if (Db === Eb) return { erro: "A origem e o alvo são a mesma peça." };
var Fb = [];
if (Db.famId || Eb.famId) {
if (!Db.famId || !Eb.famId) return { erro: "Corresponder tipo: as duas peças têm de ser da mesma categoria." };
if (Db.famId !== Eb.famId) return { erro: "Corresponder tipo: as duas têm de ser da mesma família (para trocar a família, use a biblioteca)." };
if (String(Db.tipoId) === String(Eb.tipoId)) return { erro: "Já são do mesmo tipo." };
Fb.push({ op: "instancia", id: Eb.id, tipoId: String(Db.tipoId) });
} else {
if (Db.tipo !== Eb.tipo) return { erro: "Corresponder tipo: as duas peças têm de ser da mesma categoria (" + Db.tipo + " × " + Eb.tipo + ")." };
var Gb = {};
if (Db.tipo === "parede") {
Gb.tipoParede = Db.tipoParede ? g(Db.tipoParede) : { id: "auto", rotulo: "Parede " + Math.round(Db.espessura * 1000) / 10 + " cm", espessura: Db.espessura, camadas: [] };
var Hb = Db.virar || {}; if (Db.virar || Eb.virar) Gb.virar = { ext: Hb.ext || null, ins: Hb.ins || null };
} else if (Db.tipo === "laje") Gb.tipoLaje = { id: (Db.tipoLaje && Db.tipoLaje.id) || "auto", rotulo: (Db.tipoLaje && Db.tipoLaje.rotulo) || "", espessura: Db.altura };
else if (Db.tipo === "pilar" || Db.tipo === "viga") { if (!Db.perfil) return { erro: "A peça de origem não tem perfil (seção) para copiar." }; Gb.perfil = g(Db.perfil); if (Db.material) Gb.material = Db.material; }
else return { erro: "Esta categoria não tem tipo para corresponder." };
Fb.push({ op: "ajustar", id: Eb.id, campos: Gb });
if (Db.tipoNomeado != null) Fb.push({ op: "ajustarTipo", categoria: Db.tipo, tipoId: String(Db.tipoNomeado), ids: [String(Eb.id)] });
}
if (Fb.length === 1) return { op: Fb[0] };
return { op: { op: "lote", id: typeof Cb === "function" ? Cb("l") : "l" + Date.now().toString(36), origem: "modificar", pedido: "Corresponder propriedades de tipo", ops: Fb } };
}
function gb(zb, Ab, Bb, Cb) {
var Db = (Ab || []).filter(function (Eb) { return Na(sa(zb, Eb)); });
if (!Db.length) return { erro: "Escala: selecione parede ou viga (a escala vale para paredes e linhas)." };
if (Db.some(function (Eb) { return Ta(zb, Eb); })) return { erro: Ua };
if (!c(Cb) || Cb < 0.01 || Cb > 100 || Math.abs(Cb - 1) < 1e-9) return { erro: "Fator de escala entre 0,01 e 100 (e diferente de 1)." };
if (!Bb || !c(Bb.x) || !c(Bb.z)) return { erro: "Clique o ponto base da escala." };
return { op: { op: "escala", ids: Db, cx: d(Bb.x), cz: d(Bb.z), fator: Cb } };
}
function hb(zb, Ab, Bb) {
var Cb = (zb && zb.caixas) || [], Db = {}, Eb = null, Fb = b(Bb, 1);
Cb.forEach(function (Gb) { if (Gb && Gb.id != null) Db[Gb.id] = Gb; });
Cb.forEach(function (Gb) {
if (!Gb || Gb.tipo !== "parede") return;
(Gb.juntas || []).forEach(function (Hb) {
var Ib = Db[Hb.com]; if (!Ib || Hb.tipo === "I") return;
var Jb = p(e(Gb.cx, Gb.cz), i(b(Gb.rotY, 0)), e(Ib.cx, Ib.cz), i(b(Ib.rotY, 0))); if (!Jb) return;
var Kb = f(Jb, Ab); if (Kb < Fb) { Fb = Kb; Eb = { a: Gb.id, b: Ib.id, tipo: Hb.tipo, ponto: e(d(Jb.x), d(Jb.z)), modo: Hb.modo || null, alternada: !!Hb.alternada, passa: Hb.passa != null ? (Hb.passa ? Gb.id : Ib.id) : null }; }
});
});
return Eb;
}
var ib = null;
function jb(zb, Ab) {
if (zb.caixas[Ab]) return { k: "caixa", el: zb.caixas[Ab] };
if (zb.cobs[Ab]) return { k: "cobertura", el: zb.cobs[Ab] };
if (zb.fams[Ab]) return { k: "familia", el: zb.fams[Ab] };
if (zb.ext.cotas && zb.ext.cotas[Ab]) return { k: "cota", el: zb.ext.cotas[Ab] };
if (zb.anot[Ab]) return { k: "anotacao", el: zb.anot[Ab] };
return null;
}
function kb(zb) { if (!zb.ext.cotas) { zb.ext.cotas = {}; zb.ext.ordemCotas = []; } return zb.ext.cotas; }
function lb(zb, Ab, Bb, Cb) {
Cb.id = Bb;
var Db = { caixa: [zb.caixas, zb.ordem], cobertura: [zb.cobs, zb.ordemC], familia: [zb.fams, zb.ordemF], anotacao: [zb.anot, zb.ordemA] }[Ab];
if (Ab === "cota") { kb(zb); Db = [zb.ext.cotas, zb.ext.ordemCotas]; }
if (!Db) return false;
Db[0][Bb] = Cb; if (Db[1].indexOf(Bb) < 0) Db[1].push(Bb);
return true;
}
function mb(zb, Ab, Bb, Cb, Db) {
var Eb = 0, Fb = {};
Ab.forEach(function (Ib) { Fb[Ib] = 1; });
var Gb = null;
if (Cb && Db) Ab.forEach(function (Ib) { var Jb = zb.caixas[Ib]; if (Jb && Jb.pronta && Jb.prontaInfo && Db[Ib] != null) { Gb = Gb || {}; Gb[String(Jb.pronta)] = String(Jb.pronta) + "~" + String(Db[Ib]); } });
function Hb(Ib, Jb) {
if (!Gb) return;
if (Ib === "caixa" && Jb.pronta != null && Gb[String(Jb.pronta)]) { var Kb = Gb[String(Jb.pronta)]; Jb.pronta = Kb; if (Jb.prontaInfo) { Jb.prontaInfo = JSON.parse(JSON.stringify(Jb.prontaInfo)); Jb.prontaInfo.id = Kb; } }
else if (Ib === "familia" && Jb.inst && Jb.inst.pronta != null && Gb[String(Jb.inst.pronta)]) { Jb.inst = JSON.parse(JSON.stringify(Jb.inst)); Jb.inst.pronta = Gb[String(Jb.inst.pronta)]; }
}
[false, true].forEach(function (Ib) {
Ab.forEach(function (Jb) {
var Kb = jb(zb, Jb); if (!Kb) return;
var Lb = Kb.k === "familia" && !!Kb.el.host;
if (Lb !== Ib) return;
if (!Lb) {
if (!Cb && Kb.el.fixo) return;
var Mb = ma(Kb.k, Kb.el, Bb);
if (Cb) { delete Mb.fixo; delete Mb.geoUnioes; delete Mb.unioes; }
if (Cb) { if (Db && Db[Jb] != null && !jb(zb, Db[Jb])) { Hb(Kb.k, Mb); lb(zb, Kb.k, Db[Jb], Mb); Eb++; } }
else { Mb.id = Jb; ({ caixa: zb.caixas, cobertura: zb.cobs, familia: zb.fams, cota: kb(zb), anotacao: zb.anot })[Kb.k][Jb] = Mb; Eb++; }
return;
}
var Nb = zb.caixas[Kb.el.host.id];
if (Cb) {
if (!Db || Db[Jb] == null || jb(zb, Db[Jb])) return;
var Ob = g(Kb.el), Pb = Db[Kb.el.host.id];
if (Pb != null && zb.caixas[Pb]) Ob.host = { id: Pb, t: Kb.el.host.t };
else if (Bb.tipo === "mover" && Nb && ib) Ob.host = { id: Nb.id, t: ib.tNaParede(Nb, ia(ib.posicaoHospedada(Nb, Kb.el.host.t), Bb)) };
else return;
lb(zb, "familia", Db[Jb], Ob); Eb++;
} else {
if (Fb[Kb.el.host.id]) { Eb++; return; }
if (Kb.el.fixo) return;
if (Bb.tipo === "mover" && Nb && ib) { Kb.el.host.t = ib.tNaParede(Nb, ia(ib.posicaoHospedada(Nb, Kb.el.host.t), Bb)); Eb++; }
}
});
});
return Eb;
}
function nb(zb, Ab) {
if (zb.op === "transformar") { if (!ga(zb.T) || !Array.isArray(zb.ids)) return false; return mb(Ab, zb.ids, zb.T, !!zb.copia, zb.novos) > 0; }
if (zb.op === "matriz") {
if (!Ca(zb) || !Array.isArray(zb.ids) || !Array.isArray(zb.novos)) return false;
var Bb = Ba(zb), Cb = 0;
Bb.forEach(function (Pb, Qb) { Cb += mb(Ab, zb.ids, Pb, true, zb.novos[Qb]); });
return Cb > 0;
}
if (zb.op === "esticar") {
var Db = Ab.caixas[zb.id]; if (!Db || !ib || Db.fixo) return false;
var Eb = oa(Db, zb.ponta, e(zb.x, zb.z), ib); if (!Eb) return false;
if (Db.tipo === "parede") Ab.ordemF.forEach(function (Pb) {
var Qb = Ab.fams[Pb]; if (!Qb || !Qb.host || Qb.host.id !== zb.id) return;
Qb.host.t = ib.tNaParede(Eb, ib.posicaoHospedada(Db, Qb.host.t));
});
Eb.id = zb.id; Ab.caixas[zb.id] = Eb;
return true;
}
if (zb.op === "fixar") {
var Fb = 0;
(zb.ids || []).forEach(function (Pb) {
var Qb = Ab.caixas[Pb] || Ab.fams[Pb] || Ab.cobs[Pb] || (Ab.eixos && Ab.eixos[Pb]); if (!Qb) return;
if (zb.fixo) Qb.fixo = true; else delete Qb.fixo; Fb++;
});
return Fb > 0;
}
if (zb.op === "dividir") {
var Gb = Ab.caixas[zb.id]; if (!Gb || !ib || Gb.fixo || !Na(Gb) || Ab.caixas[zb.novo]) return false;
var Hb = i(b(Gb.rotY, 0)), Ib = l(e(zb.x - Gb.cx, zb.z - Gb.cz), Hb);
if (!(Math.abs(Ib) < Gb.comprimento / 2 - 0.009)) return false;
var Jb = k(e(Gb.cx, Gb.cz), Hb, Ib), Kb = oa(Gb, "b", Jb, ib), Lb = oa(Gb, "a", Jb, ib);
if (!Kb || !Lb) return false;
if (Gb.tipo === "parede") Ab.ordemF.forEach(function (Pb) {
var Qb = Ab.fams[Pb]; if (!Qb || !Qb.host || Qb.host.id !== zb.id) return;
var Rb = ib.posicaoHospedada(Gb, Qb.host.t);
if (Qb.host.t > Ib) Qb.host = { id: zb.novo, t: ib.tNaParede(Lb, Rb) }; else Qb.host.t = ib.tNaParede(Kb, Rb);
});
["marca", "fixo", "geoUnioes", "unioes", "pinturas", "divFaces"].forEach(function (Pb) { delete Lb[Pb]; });
if (Lb.revests) { var Mb = a.BimDelimita || (typeof require === "function" ? (function () { try { return require("./bimdelimita.js"); } catch (Pb) { return null; } })() : null), Nb = Ib + Gb.comprimento / 2;
Object.keys(Lb.revests).forEach(function (Pb) { var Qb = Lb.revests[Pb], Rb = Qb.forma && Mb ? Mb.ler(Qb.forma) : null; if (Rb) Qb.forma = Mb.escrever(Rb.map(function (Sb) { return Mb.deslocar(Sb, -Nb, 0); })); }); }
if (Kb.vinculoSolto) { delete Kb.vinculoSolto.b; if (!Object.keys(Kb.vinculoSolto).length) delete Kb.vinculoSolto; }
if (Lb.vinculoSolto) { delete Lb.vinculoSolto.a; if (!Object.keys(Lb.vinculoSolto).length) delete Lb.vinculoSolto; }
Kb.id = zb.id; Ab.caixas[zb.id] = Kb;
lb(Ab, "caixa", zb.novo, Lb);
return true;
}
if (zb.op === "escala") {
var Ob = 0;
(zb.ids || []).forEach(function (Pb) {
var Qb = Ab.caixas[Pb]; if (!Qb || Qb.fixo || !Na(Qb) || !ib) return;
var Rb = na(Qb), Sb = e(zb.cx, zb.cz);
function Tb(Wb) { return e(Sb.x + (Wb.x - Sb.x) * zb.fator, Sb.z + (Wb.z - Sb.z) * zb.fator); }
var Ub = oa(Qb, "a", Tb(Rb[0].p), ib), Vb = Ub && oa(Ub, "b", Tb(Rb[1].p), ib);
if (!Vb) return;
if (Qb.tipo === "parede") Ab.ordemF.forEach(function (Wb) {
var Xb = Ab.fams[Wb]; if (!Xb || !Xb.host || Xb.host.id !== Pb) return;
Xb.host.t = ib.tNaParede(Vb, Tb(ib.posicaoHospedada(Qb, Xb.host.t)));
});
Vb.id = Pb; Ab.caixas[Pb] = Vb; Ob++;
});
return Ob > 0;
}
if (zb.op === "cota") {
if (zb.id == null || !zb.a || !zb.b) return false;
lb(Ab, "cota", zb.id, { a: g(zb.a), b: g(zb.b), off: b(zb.off, 0.5), valor: d(f(zb.a, zb.b)) });
return true;
}
if (zb.op === "apagar" && Ab.ext.cotas && Ab.ext.cotas[zb.id]) {
delete Ab.ext.cotas[zb.id]; Ab.ext.ordemCotas.splice(Ab.ext.ordemCotas.indexOf(zb.id), 1);
return true;
}
return false;
}
function ob(zb, Ab) {
var Bb = zb.ext.cotas || {};
Ab.cotas = (zb.ext.ordemCotas || []).map(function (Cb) { var Db = Bb[Cb]; Db.valor = d(f(Db.a, Db.b)); return Db; });
}
function pb(zb) { return !!zb && c(zb.x) && c(zb.z) && (zb.y == null || c(zb.y)); }
function qb(zb) {
if (zb.op === "transformar") return Array.isArray(zb.ids) && zb.ids.length > 0 && ga(zb.T) && (!zb.copia || (!!zb.novos && typeof zb.novos === "object"));
if (zb.op === "matriz") return Array.isArray(zb.ids) && zb.ids.length > 0 && Ca(zb) && Array.isArray(zb.novos) && zb.novos.length === zb.n - 1 && zb.novos.every(function (Ab) { return Ab && typeof Ab === "object"; });
if (zb.op === "esticar") return zb.id != null && c(zb.x) && c(zb.z) && (zb.ponta === "a" || zb.ponta === "b" || (typeof zb.ponta === "number" && zb.ponta >= 0 && zb.ponta <= 3));
if (zb.op === "cota") return zb.id != null && pb(zb.a) && pb(zb.b) && f(zb.a, zb.b) >= 0.001 && (zb.off == null || c(zb.off));
if (zb.op === "fixar") return Array.isArray(zb.ids) && zb.ids.length > 0 && zb.ids.every(function (Ab) { return Ab != null && typeof Ab !== "object"; }) && typeof zb.fixo === "boolean";
if (zb.op === "dividir") return zb.id != null && zb.novo != null && String(zb.id) !== String(zb.novo) && c(zb.x) && c(zb.z);
if (zb.op === "escala") return Array.isArray(zb.ids) && zb.ids.length > 0 && zb.ids.every(function (Ab) { return Ab != null && typeof Ab !== "object"; }) && c(zb.cx) && c(zb.cz) && c(zb.fator) && zb.fator >= 0.01 && zb.fator <= 100 && Math.abs(zb.fator - 1) > 1e-9;
return undefined;
}
function rb(zb) {
if (!zb || typeof zb.estender !== "function") return false;
ib = zb;
zb.estender({ nome: "precisao", aplicar: nb, fim: ob, valida: qb });
return true;
}
var sb = {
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
var tb = { fim: "ponto final", intersecao: "interseção", meio: "ponto médio", centro: "centro", perpendicular: "perpendicular", extensao: "extensão", proximo: "próximo", grade: "grade",
centroide: "centro geométrico", quadrante: "quadrante", insercao: "inserção", no: "nó", aparente: "interseção aparente", paralelo: "paralelo",
tangente: "tangente", rastreamento: "rastreamento", eixo: "eixo da peça", eixos: "eixos da grade", vertice: "vértice", aresta: "aresta", face: "face" };
function ub(zb) {
var Ab = sb[zb]; if (!Ab) return "";
return '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">' + Ab + "</svg>";
}
var vb = {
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
var wb = { MV: "mover", CO: "copiar", MM: "espelhar", RO: "girar", AR: "matriz", DI: "cota", WA: "parede",
AL: "alinhar", OF: "deslocar", TR: "aparar", SL: "dividir", PN: "fixar", UP: "desafixar", CS: "similar", MA: "corresp-tipo", RE: "escala", PT: "pintar" };
var xb = { EL: "elevar" };
var yb = {
TIPOS: L, CLASSE: O, forteParaTrava: G, ORDEM: P, EMPATE: Q, ROTULO: tb, GLIFO: sb, FITA: vb, ATALHOS: wb, ATALHOS_CMD: xb,
GRUPOS: M, PADRAO_TIPOS: N, tangentes: u, quadrantes: v, centroide: w, circ3: x, meio2p: y,
naArco: s, direcoesPolares: z, geoDeLinhas: A, dentroPoli: S, CENTRO_SUB: { fundacao: 1, pilar: 1, "met-pilar": 1 },
projReta: m, distPontoSeg: n, intersecaoSegs: o, intersecaoRetas: p, raioSeg: q,
pegada: F, geometria: K, escolher: T, snap: Y, snapTodos: W, proximoDaLista: Z, escolherCiclo: _,
lerNumero: $, lerAngulo: aa, lerRetangulo: ba, distAng: ca, pontoPor: da, orto: ea, fmtM: fa,
validaT: ga, ponto: ia, angulo: ja, transformarEl: ma,
alcas: na, esticarCaixa: function (zb, Ab, Bb) { return oa(zb, Ab, Bb, ib); },
centroDe: pa, cotasTemporarias: ta, opDaCota: va,
opTransformar: Aa, opMatriz: Da, passosMatriz: Ba, opTransformarInst: Ha, opMatrizInst: Ia, juntarOps: Ga, segmentosInst: Ja, opCota: Ka, offsetCota: La, desenhoCota: Ma,
tipoNoEstado: wa, aplicarOp: nb, validaOp: qb, registrar: rb, glifoSvg: ub,
segmentoPerto: Wa, cantoPerto: hb, linhaDe: Qa, fixado: Ta, pontosSimilar: db, MSG_FIXO: Ua,
opAlinhar: Xa, opDeslocamento: Ya, opAparoCanto: Za, opAparoAte: _a, opAparoVarios: $a,
opDividir: ab, opFixar: bb, opSimilar: eb, opCorresponderTipo: fb, opEscala: gb
};
if (a.BimEdit) rb(a.BimEdit);
a.BimPrecisao = yb;
if (typeof module !== "undefined" && module.exports) module.exports = yb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
