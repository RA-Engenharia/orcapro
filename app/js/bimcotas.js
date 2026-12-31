/*RA:abaa56eb16fdcd9c4be2ea781634dcc9:660b8c6fde92d6d2042c73589ec211cd*/
(function (a) {
"use strict";
function b(Ab, Bb) {
if (a[Ab]) return a[Ab];
if (typeof require === "function") { try { return require(Bb); } catch (Cb) {} }
return null;
}
function c() { return b("BimMetal", "./metalpeca.js"); }
function d() { return b("BimEdit", "./bimedit.js"); }
function e() { var Ab = b("BimAnotP7", "./bimanot.js"); return Ab && Ab.opCota ? Ab : (Ab && Ab.P7 ? Ab.P7 : null); }
function f(Ab, Bb) { if (Ab == null || Ab === "") return Bb; var Cb = Number(String(Ab).replace(",", ".")); return isFinite(Cb) ? Cb : Bb; }
function g(Ab) { return typeof Ab === "number" && isFinite(Ab); }
function h(Ab) { return Array.isArray(Ab) ? Ab : []; }
function i(Ab) { return Math.round(Ab * 1e4) / 1e4; }
function j(Ab) { return Math.round(Ab * 1e6) / 1e6; }
function k(Ab) { return Ab == null ? Ab : JSON.parse(JSON.stringify(Ab)); }
function l(Ab) { return Ab == null ? "" : String(Ab); }
function m(Ab, Bb) { return [Ab[0] + Bb[0], Ab[1] + Bb[1], Ab[2] + Bb[2]]; }
function n(Ab, Bb) { return [Ab[0] - Bb[0], Ab[1] - Bb[1], Ab[2] - Bb[2]]; }
function o(Ab, Bb) { return [Ab[0] * Bb, Ab[1] * Bb, Ab[2] * Bb]; }
function p(Ab, Bb) { return Ab[0] * Bb[0] + Ab[1] * Bb[1] + Ab[2] * Bb[2]; }
function q(Ab, Bb) { return [Ab[1] * Bb[2] - Ab[2] * Bb[1], Ab[2] * Bb[0] - Ab[0] * Bb[2], Ab[0] * Bb[1] - Ab[1] * Bb[0]]; }
function r(Ab) { return Math.sqrt(p(Ab, Ab)); }
function s(Ab) { var Bb = r(Ab); return Bb > 1e-12 ? o(Ab, 1 / Bb) : null; }
function t(Ab) {
if (Array.isArray(Ab)) return Ab.length >= 3 && g(+Ab[0]) && g(+Ab[1]) && g(+Ab[2]) ? [+Ab[0], +Ab[1], +Ab[2]] : null;
return Ab && g(+Ab.x) && g(+Ab.y) && g(+Ab.z) ? [+Ab.x, +Ab.y, +Ab.z] : null;
}
function u(Ab) { return { x: j(Ab[0]), y: j(Ab[1]), z: j(Ab[2]) }; }
function v(Ab, Bb) { var Cb = Math.cos(Bb), Db = Math.sin(Bb); return [Ab[0] * Cb + Ab[2] * Db, Ab[1], -Ab[0] * Db + Ab[2] * Cb]; }
var w = [0, 1, 0];
function x(Ab) {
if (!Ab || typeof Ab !== "object") return { caixa: {}, familia: {}, eixo: {}, trecho: {}, peca: {}, cobertura: {} };
var Bb = Ab.instalacoes || {}, Cb = [h(Ab.caixas).length, h(Ab.familias).length, h(Ab.eixos).length, h(Ab.coberturas).length, h(Bb.trechos).length, h(Bb.pecas).length].join(",");
if (Ab.__cotIdx && Ab.__cotIdx.assin === Cb) return Ab.__cotIdx;
var Db = { caixa: {}, familia: {}, eixo: {}, trecho: {}, peca: {}, cobertura: {}, assin: Cb };
h(Ab.caixas).forEach(function (Fb) { if (Fb && Fb.id != null) Db.caixa[String(Fb.id)] = Fb; });
h(Ab.familias).forEach(function (Fb) { if (Fb && Fb.id != null) Db.familia[String(Fb.id)] = Fb; });
h(Ab.eixos).forEach(function (Fb) { if (Fb && Fb.id != null) Db.eixo[String(Fb.id)] = Fb; });
h(Ab.coberturas).forEach(function (Fb) { if (Fb && Fb.id != null) Db.cobertura[String(Fb.id)] = Fb; });
var Eb = Ab.instalacoes || {};
h(Eb.trechos).forEach(function (Fb) { if (Fb && Fb.id != null) Db.trecho[String(Fb.id)] = Fb; });
h(Eb.pecas).forEach(function (Fb) { if (Fb && Fb.id != null) Db.peca[String(Fb.id)] = Fb; });
try { Object.defineProperty(Ab, "__cotIdx", { value: Db, enumerable: false, configurable: true, writable: true }); } catch (Fb) {}
return Db;
}
function y(Ab, Bb) {
if (Bb == null || Bb === "") return null;
var Cb = x(Ab), Db = String(Bb);
if (Cb.caixa[Db]) return { k: "caixa", o: Cb.caixa[Db] };
if (Cb.familia[Db]) return { k: "familia", o: Cb.familia[Db] };
if (Cb.eixo[Db]) return { k: "eixo", o: Cb.eixo[Db] };
if (Cb.trecho[Db]) return { k: "trecho", o: Cb.trecho[Db] };
if (Cb.peca[Db]) return { k: "peca", o: Cb.peca[Db] };
if (Cb.cobertura[Db]) return { k: "cobertura", o: Cb.cobertura[Db] };
return null;
}
function z(Ab) { return !!(Ab && Ab.k === "caixa" && Ab.o && Ab.o.tipo === "metal" && Ab.o.metal); }
function A(Ab) {
if (!Ab || !Ab.o) return null;
var Bb = Ab.o, Cb = c(), Db;
if (Ab.k === "caixa") {
if (Bb.tipo === "metal" && Bb.metal && Cb) {
var Eb = Bb.metal;
if (Eb.kind === "perfil") { Db = B(Cb.membro(Bb), true); if (Db) { Db.tipo = "metal"; return Db; } }
if (Eb.kind === "chapa") return C(Bb, Cb);
var Fb = Cb.quadro(Bb); return { c: Fb.O, m: Fb.O, a: Fb.O, b: Fb.O, topo: Fb.O, base: Fb.O, metal: true, tipo: "metal", cantos: [], furos: [] };
}
if (Bb.perfil && Cb && (Bb.tipo === "pilar" || Bb.tipo === "viga")) {
Db = B(Cb.membro(Bb), false); if (Db) { Db.tipo = Bb.tipo; Db.caixa = Bb; return Db; }
}
return I(Bb);
}
if (Ab.k === "familia") {
var Gb = Bb.host ? F(Bb) : null; if (Gb) return Gb;
var Hb = [f(Bb.x, 0), f(Bb.y, 0), f(Bb.z, 0)]; return { c: Hb, m: Hb, a: Hb, b: Hb, topo: Hb, base: Hb, tipo: "familia", cantos: [], furos: [] };
}
if (Ab.k === "peca") { var Ib = [f(Bb.x, 0), f(Bb.y, 0), f(Bb.z, 0)]; return { c: Ib, m: Ib, a: Ib, b: Ib, topo: Ib, base: Ib, tipo: "peca", cantos: [], furos: [] }; }
if (Ab.k === "trecho") {
var Jb = t(Bb.p1), Kb = t(Bb.p2); if (!Jb || !Kb) return null;
var Lb = o(m(Jb, Kb), 0.5), Mb = f(Bb.diametro, 0) / 2 || f(Bb.alt, 0) / 2 || 0;
return { a: Jb, b: Kb, m: Lb, c: Lb, topo: m(Lb, [0, Mb, 0]), base: m(Lb, [0, -Mb, 0]), linha: true, vert: Math.abs(Kb[1] - Jb[1]) > 0.999 * r(n(Kb, Jb)), tipo: "tubo", cantos: [], furos: [] };
}
if (Ab.k === "eixo") {
var Nb = [f(Bb.x0, 0), 0, f(Bb.z0, 0)], Ob = [f(Bb.x1, 0), 0, f(Bb.z1, 0)], Pb = o(m(Nb, Ob), 0.5);
return { a: Nb, b: Ob, m: Pb, c: Pb, topo: Pb, base: Pb, linha: true, eixo: true, tipo: "eixo", nome: Bb.nome, cantos: [], furos: [] };
}
if (Ab.k === "cobertura") {
var Qb = h(Bb.planos)[0] || {}, Rb = [f(Qb.cx, 0), f(Qb.cy, 0), f(Qb.cz, 0)];
return { c: Rb, m: Rb, a: Rb, b: Rb, topo: Rb, base: Rb, tipo: "cobertura", cantos: [], furos: [] };
}
return null;
}
function B(Ab, Bb) {
if (!Ab || !(Ab.L > 0)) return null;
var Cb = Ab.P0, Db = m(Ab.P0, o(Ab.X, Ab.L)), Eb = o(m(Cb, Db), 0.5);
var Fb = Ab.s && g(Ab.s.alt) ? Ab.s.alt : 0, Gb = Ab.s && g(Ab.s.larg) ? Ab.s.larg : 0;
var Hb = Math.abs(Ab.X[1]) > 0.999;
var Ib = Ab.B[1] >= 0 ? Ab.B : o(Ab.B, -1);
var Jb = Cb[1] >= Db[1] ? Cb : Db, Kb = Cb[1] >= Db[1] ? Db : Cb;
var Lb = Hb ? Jb : m(Eb, o(Ib, Fb / 2)), Mb = Hb ? Kb : m(Eb, o(Ib, -Fb / 2));
return { a: Cb, b: Db, m: Eb, c: Eb, topo: Lb, base: Mb, vert: Hb, linha: true, metal: !!Bb, cantos: [], furos: [],
quadro: { O: Eb, X: Ab.X, Y: Ab.B, Z: Ab.A, hx: Ab.L / 2, hy: Fb / 2 || 0.05, hz: Gb / 2 || 0.05 } };
}
function C(Ab, Bb) {
var Cb = Bb.quadro(Ab), Db = Ab.metal, Eb = f(Db.t, 0);
var Fb = h(Db.contorno).map(function (Mb) { return m(m(m(Cb.O, o(Cb.X, f(Mb.u, 0))), o(Cb.Y, f(Mb.v, 0))), o(Cb.Z, Eb / 2)); });
var Gb = Fb.length ? o(Fb.reduce(function (Mb, Nb) { return m(Mb, Nb); }, [0, 0, 0]), 1 / Fb.length) : Cb.O;
var Hb = h(Db.furos).map(function (Mb) { return m(m(m(Cb.O, o(Cb.X, f(Mb.u, 0))), o(Cb.Y, f(Mb.v, 0))), o(Cb.Z, Eb / 2)); });
var Ib = Fb.reduce(function (Mb, Nb) { return !Mb || Nb[1] > Mb[1] ? Nb : Mb; }, null) || Gb, Jb = Fb.reduce(function (Mb, Nb) { return !Mb || Nb[1] < Mb[1] ? Nb : Mb; }, null) || Gb;
var Kb = h(Db.contorno).map(function (Mb) { return f(Mb.u, 0); }), Lb = h(Db.contorno).map(function (Mb) { return f(Mb.v, 0); });
return { c: Gb, m: Gb, a: Fb[0] || Gb, b: Fb[1] || Gb, topo: Ib, base: Jb, metal: true, tipo: "chapa", chapa: true, cantos: Fb, furos: Hb,
quadro: { O: Cb.O, X: Cb.X, Y: Cb.Y, Z: Cb.Z, t: Eb, u0: Math.min.apply(null, Kb.length ? Kb : [0]), u1: Math.max.apply(null, Kb.length ? Kb : [0]), v0: Math.min.apply(null, Lb.length ? Lb : [0]), v1: Math.max.apply(null, Lb.length ? Lb : [0]) },
furosUV: h(Db.furos).map(function (Mb) { return { u: f(Mb.u, 0), v: f(Mb.v, 0), d: f(Mb.d, 0) }; }) };
}
var D = null;
function E(Ab) {
var Bb = null;
try { Bb = D ? D(Ab) : null; } catch (Db) { Bb = null; }
var Cb = Bb && Bb.abertura;
if (!Cb || !(f(Cb.largura, 0) > 0) || !(f(Cb.altura, 0) > 0)) return null;
return { largura: f(Cb.largura, 0), altura: f(Cb.altura, 0), peitoril: f(Cb.peitoril, 0), desloc: f(Cb.deslocX, 0) };
}
function F(Ab) {
var Bb = E(Ab); if (!Bb) return null;
var Cb = f(Ab.rotY, 0), Db = v([1, 0, 0], Cb), Eb = v([0, 0, 1], Cb), Fb = f(Ab.inst && Ab.inst.Espessura_parede, 0.15);
var Gb = m([f(Ab.x, 0), f(Ab.y, 0), f(Ab.z, 0)], o(Db, Bb.desloc));
var Hb = Gb[1] + Bb.peitoril, Ib = Hb + Bb.altura, Jb = (Hb + Ib) / 2;
function Kb(Nb, Ob) { return [Nb[0], Ob, Nb[2]]; }
var Lb = m(Gb, o(Db, -Bb.largura / 2)), Mb = m(Gb, o(Db, Bb.largura / 2));
return { c: Kb(Gb, Jb), m: Kb(Gb, Jb), a: Kb(Lb, Jb), b: Kb(Mb, Jb), topo: Kb(Gb, Ib), base: Kb(Gb, Hb), tipo: "abertura", cantos: [], furos: [],
vao: { a0: Kb(Lb, Jb), a1: Kb(Mb, Jb), pe: Kb(Gb, Hb), ve: Kb(Gb, Ib), c0: Lb, c1: Mb, C: Gb, u: Db, n: Eb, E: Fb, y0: Hb, y1: Ib, ym: Jb, largura: Bb.largura, altura: Bb.altura, peitoril: Bb.peitoril } };
}
function G(Ab, Bb) {
var Cb = Ab && Ab.vao; if (!Cb) return [];
var Db = o(Cb.n, Cb.E / 2);
function Eb(Hb, Ib) { return [Hb[0], Ib, Hb[2]]; }
if (Bb === "vao0" || Bb === "vao1") { var Fb = Bb === "vao0" ? Cb.c0 : Cb.c1; return [[n(Eb(Fb, Cb.ym), Db), m(Eb(Fb, Cb.ym), Db)], [Eb(Fb, Cb.y0), Eb(Fb, Cb.y1)]]; }
if (Bb === "peitoril" || Bb === "verga") { var Gb = Bb === "peitoril" ? Cb.y0 : Cb.y1; return [[n(Eb(Cb.C, Gb), Db), m(Eb(Cb.C, Gb), Db)], [Eb(Cb.c0, Gb), Eb(Cb.c1, Gb)]]; }
return [];
}
var H = { vao0: 1, vao1: 1, peitoril: 1, verga: 1 };
function I(Ab) {
var Bb = [f(Ab.cx, 0), f(Ab.cy, 0), f(Ab.cz, 0)], Cb = f(Ab.rotY, 0), Db = v([1, 0, 0], Cb), Eb = v([0, 0, 1], Cb);
var Fb = f(Ab.comprimento, 0), Gb = f(Ab.altura, 0), Hb = f(Ab.espessura, 0), Ib = Ab.tipo || "peca";
var Jb = { O: Bb, X: Db, Y: w, Z: Eb, hx: Fb / 2, hy: Gb / 2, hz: Hb / 2 };
var Kb = Ib === "viga" && Ab.topoViga != null ? f(Ab.topoViga, Bb[1] + Gb / 2) : Bb[1] + Gb / 2;
if (Ib === "pilar") {
var Lb = [Bb[0], Bb[1] - Gb / 2, Bb[2]], Mb = [Bb[0], Bb[1] + Gb / 2, Bb[2]];
return { a: Lb, b: Mb, m: Bb, c: Bb, topo: Mb, base: Lb, vert: true, linha: true, tipo: Ib, cantos: [], furos: [], quadro: Jb };
}
var Nb = [];
if (Array.isArray(Ab.contorno) && Ab.contorno.length >= 3) Nb = Ab.contorno.map(function (Tb) { return [f(Tb.x, 0), Kb, f(Tb.z, 0)]; });
var Ob = Ib === "parede" ? Bb[1] - Gb / 2 : Bb[1];
var Pb = [Bb[0], Ob, Bb[2]], Qb = m(Pb, o(Db, -Fb / 2)), Rb = m(Pb, o(Db, Fb / 2));
var Sb = Ib === "parede" || Ib === "viga" || (Ib !== "laje" && Fb > 3 * Math.max(Hb, Gb));
return { a: Qb, b: Rb, m: Pb, c: Bb, topo: [Bb[0], Kb, Bb[2]], base: [Bb[0], Bb[1] - Gb / 2, Bb[2]], vert: false, linha: Sb, tipo: Ib, cantos: Nb, furos: [], quadro: Jb };
}
function J(Ab) {
var Bb = Ab && Array.isArray(Ab.niveis) ? Ab.niveis : null;
if (!Bb) { var Cb = d(); try { Bb = Cb && Cb.niveisAtuais ? Cb.niveisAtuais() : null; } catch (Db) { Bb = null; } }
return h(Bb).map(function (Db) { return { id: String(Db.id), nome: l(Db.nome), y: g(+Db.elevacao) ? +Db.elevacao : f(Db.y, 0) }; })
.sort(function (Db, Eb) { return Db.y - Eb.y; });
}
function K(Ab, Bb) {
var Cb = String(Ab);
function Db(Gb) { return h(Gb).filter(function (Hb) { return Hb && String(Hb.id) === Cb; })[0] || null; }
var Eb = Db(J(Bb)); if (Eb) return Eb;
var Fb = a.Bim2D; if (!Fb) return null;
try { Eb = Fb.niveis ? Db(Fb.niveis()) : null; if (!Eb && Fb.niveisDoModelo) Eb = Db(Fb.niveisDoModelo()); } catch (Gb) { Eb = null; }
return Eb && g(+Eb.y) ? { id: String(Eb.id), nome: l(Eb.nome), y: +Eb.y } : null;
}
var L = { fim0: 1, fim1: 1, meio: 1, centro: 1, topo: 1, base: 1, canto: 1, furo: 1, loc: 1, eixo: 1, cruz: 1, nivel: 1, p: 1, vao0: 1, vao1: 1, peitoril: 1, verga: 1 };
var M = { fim0: "ponta", fim1: "ponta", meio: "meio", centro: "centro", topo: "topo", base: "base", canto: "canto", furo: "centro do furo", loc: "face", eixo: "eixo", cruz: "cruzamento de eixos", nivel: "nível", p: "ponto",
vao0: "ombreira do vão", vao1: "ombreira do vão", peitoril: "peitoril", verga: "verga" };
function N(Ab) { return t(Ab); }
function O(Ab, Bb, Cb) {
if (!Bb || typeof Bb !== "object") return { ok: false };
var Db = N(Bb), Eb = Bb.r || (Bb.el != null ? "centro" : "p");
if (Eb === "p" || Bb.el == null || Bb.el === "") {
if (Eb === "nivel") {
var Fb = K(Bb.nivel, Cb);
if (!Fb) return Db ? { ok: false, orfa: true, p: Db } : { ok: false };
return { ok: true, p: [f(Bb.x, 0), Fb.y, f(Bb.z, 0)], nivel: Fb };
}
return Db ? { ok: true, p: Db, solto: true } : { ok: false };
}
var Gb = y(Ab, Bb.el);
if (!Gb) return { ok: false, orfa: true, p: Db };
var Hb = A(Gb); if (!Hb) return { ok: false, orfa: true, p: Db };
var Ib = null, Jb = null;
if (Eb === "cruz") {
var Kb = y(Ab, Bb.el2), Lb = Gb.k === "eixo" && Kb && Kb.k === "eixo" ? T(Gb.o, Kb.o) : null;
if (!Lb) return { ok: false, orfa: true, p: Db };
return { ok: true, p: [Lb[0], Db ? Db[1] : 0, Lb[1]] };
}
if (Eb === "loc" && Bb.hx1) {
var Mb = Hb.quadro; if (!Mb || !Hb.chapa) return { ok: false, orfa: true, p: Db };
return { ok: true, p: m(m(m(Mb.O, o(Mb.X, f(Bb.u, 0))), o(Mb.Y, f(Bb.v, 0))), o(Mb.Z, Mb.t / 2 + f(Bb.w, 0) * Mb.t / 2)), metal: true, tipo: "chapa" };
}
if (Gb.k === "eixo") {
var Nb = s(n(Hb.b, Hb.a)); if (!Nb) return { ok: false, orfa: true, p: Db };
var Ob = Db ? Db[1] : 0, Pb = g(+Bb.s) ? +Bb.s : (Db ? p(n([Db[0], 0, Db[2]], Hb.a), Nb) : 0);
Ib = m(m(Hb.a, o(Nb, Pb)), [0, Ob, 0]); Jb = Nb;
return { ok: true, p: Ib, d: Jb, eixo: true, nome: Hb.nome };
}
switch (Eb) {
case "fim0": Ib = Hb.a; break;
case "fim1": Ib = Hb.b; break;
case "meio": Ib = Hb.m; break;
case "centro": Ib = Hb.c; break;
case "topo": Ib = Hb.topo; break;
case "base": Ib = Hb.base; break;
case "canto": Ib = Hb.cantos[Math.round(f(Bb.i, 0))] || null; break;
case "furo": Ib = Hb.furos[Math.round(f(Bb.i, 0))] || null; break;
case "vao0": Ib = Hb.vao ? Hb.vao.a0 : null; break;
case "vao1": Ib = Hb.vao ? Hb.vao.a1 : null; break;
case "peitoril": Ib = Hb.vao ? Hb.vao.pe : null; break;
case "verga": Ib = Hb.vao ? Hb.vao.ve : null; break;
case "loc":
var Qb = Hb.quadro; if (!Qb) { Ib = Hb.c; break; }
Ib = m(m(m(Qb.O, o(Qb.X, f(Bb.u, 0) * (Qb.hx != null ? Qb.hx : 1))), o(Qb.Y, f(Bb.v, 0) * (Qb.hy != null ? Qb.hy : 1))), o(Qb.Z, f(Bb.w, 0) * (Qb.hz != null ? Qb.hz : 1)));
break;
default: Ib = Hb.c;
}
if (!Ib) return { ok: false, orfa: true, p: Db };
if (Hb.linha && (Eb === "fim0" || Eb === "fim1" || Eb === "meio")) Jb = s(n(Hb.b, Hb.a));
if (Hb.vao && H[Eb]) Jb = Hb.vao.n.slice();
return { ok: true, p: Ib.slice(), d: Jb, metal: !!Hb.metal, tipo: Hb.tipo };
}
function P(Ab, Bb, Cb) {
var Db = y(Ab, Bb), Eb = Db ? A(Db) : null, Fb = Eb && Eb.quadro; Cb = t(Cb);
if (!Fb || !Cb) return Cb ? { r: "p", x: j(Cb[0]), y: j(Cb[1]), z: j(Cb[2]) } : null;
var Gb = n(Cb, Fb.O);
if (Eb.chapa) {
return { el: Bb, r: "loc", u: j(p(Gb, Fb.X)), v: j(p(Gb, Fb.Y)), w: j(Fb.t > 0 ? (p(Gb, Fb.Z) - Fb.t / 2) / (Fb.t / 2) : 0), x: j(Cb[0]), y: j(Cb[1]), z: j(Cb[2]), hx1: 1 };
}
return { el: Bb, r: "loc", u: j(Fb.hx > 1e-9 ? p(Gb, Fb.X) / Fb.hx : 0), v: j(Fb.hy > 1e-9 ? p(Gb, Fb.Y) / Fb.hy : 0), w: j(Fb.hz > 1e-9 ? p(Gb, Fb.Z) / Fb.hz : 0), x: j(Cb[0]), y: j(Cb[1]), z: j(Cb[2]) };
}
function Q(Ab, Bb, Cb, Db) {
var Eb = y(Ab, Bb); if (!Eb) return null;
var Fb = { el: Bb, r: Cb }; if (Db != null) Fb.i = Db;
var Gb = O(Ab, Fb); if (!Gb.ok) return null;
Fb.x = j(Gb.p[0]); Fb.y = j(Gb.p[1]); Fb.z = j(Gb.p[2]);
return Fb;
}
function R(Ab, Bb) {
Bb = Bb || {};
var Cb = [], Db = [], Eb = f(Bb.y, 0), Fb = x(Ab), Gb = Bb.modo || "auto";
function Hb(Nb, Ob, Pb, Qb) { Cb.push({ p: Nb, tipo: Ob, id: Pb.el, ref: Pb, rotulo: Qb }); }
function Ib(Nb, Ob, Pb) { var Qb = { el: Nb, r: Ob }; if (Pb != null) Qb.i = Pb; return Qb; }
Object.keys(Fb.caixa).concat(Object.keys(Fb.trecho), Object.keys(Fb.familia), Object.keys(Fb.peca)).forEach(function (Nb) {
var Ob = y(Ab, Nb), Pb = A(Ob); if (!Pb) return;
var Qb = Pb.tipo || "peça";
if (Pb.vao) {
Hb(Pb.vao.a0, "fim", Ib(Nb, "vao0"), "ombreira do vão"); Hb(Pb.vao.a1, "fim", Ib(Nb, "vao1"), "ombreira do vão");
Hb(Pb.vao.pe, "fim", Ib(Nb, "peitoril"), Pb.vao.peitoril > 0.005 ? "peitoril" : "soleira"); Hb(Pb.vao.ve, "fim", Ib(Nb, "verga"), "verga (topo do vão)");
return;
}
if (Pb.chapa) {
if (Gb !== "face") {
Pb.furos.forEach(function (Rb, Sb) { Hb(Rb, "centro", Ib(Nb, "furo", Sb), "centro do furo " + (Sb + 1)); });
Hb(Pb.c, "centro", Ib(Nb, "centro"), "centro da chapa");
}
Pb.cantos.forEach(function (Rb, Sb) { Hb(Rb, "fim", Ib(Nb, "canto", Sb), "canto da chapa"); });
return;
}
if (Pb.linha) {
if (Pb.vert) { Hb(Pb.base, "fim", Ib(Nb, "base"), "base do " + Qb); Hb(Pb.topo, "fim", Ib(Nb, "topo"), "topo do " + Qb); }
else { Hb(Pb.a, "fim", Ib(Nb, "fim0"), "ponta do " + Qb); Hb(Pb.b, "fim", Ib(Nb, "fim1"), "ponta do " + Qb); }
if (Gb !== "face") Hb(Pb.m, "meio", Ib(Nb, "meio"), "meio do " + Qb);
Db.push({ a: Pb.a, b: Pb.b, id: Nb, k: "barra" });
if (!Pb.vert && (Pb.metal || Ob.o.tipo === "viga" || Pb.tipo === "tubo")) { if (Gb !== "face") Hb(Pb.topo, "fim", Ib(Nb, "topo"), "topo do " + Qb); }
} else {
if (Gb !== "face") Hb(Pb.c, "centro", Ib(Nb, "centro"), "centro do " + Qb);
Hb(Pb.topo, "fim", Ib(Nb, "topo"), "topo do " + Qb);
}
Pb.cantos.forEach(function (Rb, Sb) { Hb(Rb, "fim", Ib(Nb, "canto", Sb), "canto"); });
});
var Jb = h(Ab && Ab.eixos);
if (Gb !== "face") Jb.forEach(function (Nb) {
var Ob = [f(Nb.x0, 0), Eb, f(Nb.z0, 0)], Pb = [f(Nb.x1, 0), Eb, f(Nb.z1, 0)];
Db.push({ a: Ob, b: Pb, id: Nb.id, k: "eixo", nome: Nb.nome });
});
for (var Kb = 0; Kb < Jb.length; Kb++) for (var Lb = Kb + 1; Lb < Jb.length; Lb++) {
var Mb = S(Jb[Kb], Jb[Lb]); if (!Mb || Gb === "face") continue;
Cb.push({ p: [Mb[0], Eb, Mb[1]], tipo: "intersecao", id: Jb[Kb].id, ref: { el: Jb[Kb].id, r: "cruz", el2: Jb[Lb].id, x: Mb[0], y: Eb, z: Mb[1] }, rotulo: "eixos " + l(Jb[Kb].nome) + "×" + l(Jb[Lb].nome) });
}
return { pontos: Cb, linhas: Db };
}
function S(Ab, Bb) {
var Cb = f(Ab.x0, 0), Db = f(Ab.z0, 0), Eb = f(Ab.x1, 0), Fb = f(Ab.z1, 0), Gb = f(Bb.x0, 0), Hb = f(Bb.z0, 0), Ib = f(Bb.x1, 0), Jb = f(Bb.z1, 0);
var Kb = Eb - Cb, Lb = Fb - Db, Mb = Ib - Gb, Nb = Jb - Hb, Ob = Kb * Nb - Lb * Mb;
if (Math.abs(Ob) < 1e-10) return null;
var Pb = Gb - Cb, Qb = Hb - Db, Rb = (Pb * Nb - Qb * Mb) / Ob, Sb = (Pb * Lb - Qb * Kb) / Ob, Tb = 1e-9;
if (Rb < -Tb || Rb > 1 + Tb || Sb < -Tb || Sb > 1 + Tb) return null;
return [j(Cb + Kb * Rb), j(Db + Lb * Rb)];
}
function T(Ab, Bb) {
var Cb = f(Ab.x0, 0), Db = f(Ab.z0, 0), Eb = f(Ab.x1, 0) - Cb, Fb = f(Ab.z1, 0) - Db, Gb = f(Bb.x0, 0), Hb = f(Bb.z0, 0), Ib = f(Bb.x1, 0) - Gb, Jb = f(Bb.z1, 0) - Hb;
var Kb = Eb * Jb - Fb * Ib; if (Math.abs(Kb) < 1e-10) return null;
var Lb = ((Gb - Cb) * Jb - (Hb - Db) * Ib) / Kb; return [j(Cb + Eb * Lb), j(Db + Fb * Lb)];
}
var U = { fim: 0, intersecao: 0, meio: 0, centro: 0, proximo: 3 };
var V = { fim: 0, intersecao: 1, centro: 2, meio: 3, proximo: 7 };
function W(Ab, Bb, Cb, Db) {
Db = Db || {};
if (!Ab || !Bb || typeof Cb !== "function") return null;
var Eb = f(Db.tol, 14), Fb = [];
function Gb(Lb, Mb, Nb, Ob) {
var Pb = Cb(Lb); if (!Pb || Pb.atras || !g(Pb.x) || !g(Pb.y)) return;
var Qb = Math.sqrt((Pb.x - Ab.x) * (Pb.x - Ab.x) + (Pb.y - Ab.y) * (Pb.y - Ab.y)); if (Qb > Eb) return;
Fb.push({ p: [j(Lb[0]), j(Lb[1]), j(Lb[2])], tipo: Mb, d: Qb, ref: Nb, rotulo: Ob });
}
h(Bb.pontos).forEach(function (Lb) { Gb(Lb.p, Lb.tipo, Lb.ref, Lb.rotulo); });
h(Bb.linhas).forEach(function (Lb) {
var Mb = Cb(Lb.a), Nb = Cb(Lb.b); if (!Mb || !Nb || Mb.atras || Nb.atras) return;
var Ob = Nb.x - Mb.x, Pb = Nb.y - Mb.y, Qb = Ob * Ob + Pb * Pb; if (Qb < 1e-9) return;
var Rb = Math.max(0, Math.min(1, ((Ab.x - Mb.x) * Ob + (Ab.y - Mb.y) * Pb) / Qb)), Sb = m(Lb.a, o(n(Lb.b, Lb.a), Rb));
var Tb = Lb.k === "eixo" ? { el: Lb.id, r: "eixo", s: j(Rb * r(n(Lb.b, Lb.a))), y: j(Sb[1]) } : { el: Lb.id, r: "loc", face: true };
Gb(Sb, "proximo", Tb, Lb.k === "eixo" ? "eixo " + l(Lb.nome) : "na barra");
});
if (!Fb.length) return null;
var Hb = Infinity; Fb.forEach(function (Lb) { if (U[Lb.tipo] < Hb) Hb = U[Lb.tipo]; });
var Ib = Fb.filter(function (Lb) { return U[Lb.tipo] === Hb; }), Jb = Infinity;
Ib.forEach(function (Lb) { if (Lb.d < Jb) Jb = Lb.d; });
var Kb = Ib.filter(function (Lb) { return Lb.d <= Jb + 0.3 * Eb + 1e-9; });
Kb.sort(function (Lb, Mb) { return (V[Lb.tipo] - V[Mb.tipo]) || (Lb.d - Mb.d); });
return Kb[0];
}
var X = {
mm: { id: "mm", unidade: "mm", casas: 0, rotulo: "Milímetro (metálica)", nivelCasas: 3 },
cm: { id: "cm", unidade: "m", casas: 2, rotulo: "Centímetro (arquitetura: metros com 2 casas)", nivelCasas: 2 }
};
function Y(Ab, Bb, Cb) {
var Db = Cb && Cb.padrao; if (Db === "mm" || Db === "cm") return Db;
var Eb = h(Bb).some(function (Fb) { var Gb = Fb && Fb.el != null ? y(Ab, Fb.el) : null; return z(Gb) || !!(Gb && Gb.k === "caixa" && Gb.o.perfil && Gb.o.perfil.forma && /^(I|U|L|T|tubo|frio|C)/.test(Gb.o.perfil.forma) && Gb.o.material === "aco"); });
return Eb ? "mm" : "cm";
}
function Z(Ab, Bb) {
var Cb = Math.max(0, Math.min(4, Math.round(f(Bb, 2))));
var Db = (Math.round(Math.abs(Ab) * Math.pow(10, Cb)) / Math.pow(10, Cb)).toFixed(Cb), Eb = Db.split(".");
return (Ab < 0 && Math.abs(Ab) >= 0.5 * Math.pow(10, -Cb) ? "−" : "") + Eb[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (Eb[1] ? "," + Eb[1] : "");
}
function _(Ab, Bb) {
Bb = Bb || X.cm;
if (Bb.unidade === "mm") { var Cb = Math.max(0, Math.min(2, Math.round(f(Bb.casas, 0)))), Db = Ab * 1000; return (Math.round(Db * Math.pow(10, Cb)) / Math.pow(10, Cb)).toFixed(Cb).replace(".", ","); }
if (Bb.unidade === "cm") return Z(Ab * 100, f(Bb.casas, 0));
return Z(Ab, f(Bb.casas, 2));
}
function $(Ab, Bb) { var Cb = Math.max(0, Math.min(3, Math.round(f(Bb, 2)))), Db = Math.abs(Ab) < 0.5 * Math.pow(10, -Cb) ? 0 : Ab; return (Db > 0 ? "+" : Db < 0 ? "−" : "±") + Z(Math.abs(Db), Cb); }
function aa(Ab, Bb, Cb) {
var Db = X[Bb.padrao] || X[Y(Ab, Bb.refs, Cb)] || X.cm;
return { unidade: Bb.unidade || Db.unidade, casas: Bb.casas != null && g(+Bb.casas) ? +Bb.casas : (Bb.unidade && Bb.unidade !== Db.unidade ? (Bb.unidade === "mm" ? 0 : Bb.unidade === "cm" ? 0 : 2) : Db.casas), nivelCasas: Bb.casas != null && g(+Bb.casas) ? +Bb.casas : Db.nivelCasas, padrao: Db.id };
}
function ba(Ab, Bb) {
var Cb = Ab.txt != null && String(Ab.txt) !== "" ? String(Ab.txt).replace(/<>/g, Bb) : Bb;
return l(Ab.pre) + Cb + l(Ab.suf);
}
function ca(Ab, Bb) {
var Cb = Bb && Bb.el != null ? y(Ab, Bb.el) : null; if (!Cb) return "";
if (z(Cb)) return "TOS";
if (Cb.k === "caixa" && Cb.o.tipo === "laje") return "TOL";
if (Cb.k === "caixa" && Cb.o.perfil && Cb.o.material === "aco") return "TOS";
return "";
}
var da = { linear: 1, alinhada: 1, coordenada: 1, nivel: 1, inclinacao: 1 };
function ea(Ab) { var Bb = s(q(Ab, w)); return Bb || [1, 0, 0]; }
function fa(Ab, Bb, Cb) {
Cb = Cb || {};
if (!Bb || !da[Bb.k]) return { ok: false };
var Db = h(Bb.refs).map(function (lc) { return O(Ab, lc, Cb); });
var Eb = Db.some(function (lc) { return !lc.ok && lc.orfa; });
var Fb = Db.map(function (lc, mc) { return lc.p || N(Bb.refs[mc]); });
if (!Fb.length || Fb.some(function (lc) { return !lc; })) return { ok: false, orfa: Eb };
var Gb = aa(Ab, Bb, Cb.cfg), Hb = { ok: true, orfa: Eb, segs: [], linhas: [], marcas: [], rotulos: [], fmt: Gb, pts: Fb };
function Ib(lc) { return Math.max(0.01, Math.min(0.25, lc * 0.025)); }
function Jb(lc) { var mc = Bb.tmov && Bb.tmov[String(lc)]; return mc && g(+mc.x) && g(+mc.y) && g(+mc.z) ? [+mc.x, +mc.y, +mc.z] : [0, 0, 0]; }
var Kb = Bb.k;
if (Kb === "linear" || Kb === "alinhada" || Kb === "coordenada") {
if (Fb.length < 2) return { ok: false, orfa: Eb };
var Lb = Bb.dir ? s(t(Bb.dir) || [1, 0, 0]) : null;
if (!Lb || Kb === "alinhada") Lb = s(n(Fb[Fb.length - 1], Fb[0])) || [1, 0, 0];
if (p(n(Fb[Fb.length - 1], Fb[0]), Lb) < 0 && Kb !== "coordenada") Lb = o(Lb, -1);
var Mb = Bb.lado ? s(t(Bb.lado) || ea(Lb)) : ea(Lb);
Mb = s(n(Mb, o(Lb, p(Mb, Lb)))) || ea(Lb);
var Nb = s(q(Lb, Mb)) || w, Ob = f(Bb.off, 0.6);
var Pb = Fb[0], Qb = p(Pb, Nb), Rb = p(Pb, Mb);
if (g(+Bb.y) && Math.abs(Nb[1]) > 0.9) Qb = +Bb.y * (Nb[1] > 0 ? 1 : -1);
var Sb = Fb.map(function (lc) { return p(lc, Lb); });
function noPlano(lc) { return m(m(o(Lb, p(lc, Lb)), o(Mb, p(lc, Mb))), o(Nb, Qb)); }
var Tb = Sb.map(function (lc) { return m(m(o(Lb, lc), o(Mb, Rb + Ob)), o(Nb, Qb)); });
var Ub = Math.abs(Sb[Sb.length - 1] - Sb[0]), Vb = Ib(Math.max(Ub, 0.2));
Fb.forEach(function (lc, mc) { var nc = noPlano(lc), oc = s(n(Tb[mc], nc)) || Mb; Hb.linhas.push([m(nc, o(oc, Math.min(0.05, r(n(Tb[mc], nc)) * 0.3))), m(Tb[mc], o(oc, Vb * 0.8))]); });
if (Kb === "coordenada") {
Hb.valor = 0;
Tb.forEach(function (lc, mc) {
var nc = Math.abs(Sb[mc] - Sb[0]); Hb.segs.push({ valor: j(nc) });
var oc = ba(Bb, _(nc, Gb)), pc = m(m(lc, o(Mb, Vb * 2.2)), Jb(mc));
Hb.rotulos.push({ p: pc, texto: oc, i: mc });
Hb.marcas.push([n(lc, o(Lb, Vb)), m(lc, o(Lb, Vb))]);
if (nc > Hb.valor) Hb.valor = j(nc);
});
Hb.total = Hb.valor;
return Hb;
}
Hb.linhas.push([n(Tb[0], o(Lb, Vb * 0.8)), m(Tb[Tb.length - 1], o(Lb, Vb * 0.8))]);
var Wb = s(m(Lb, Mb)) || Lb;
Tb.forEach(function (lc) { Hb.marcas.push([n(lc, o(Wb, Vb * 0.7)), m(lc, o(Wb, Vb * 0.7))]); });
for (var Xb = 0; Xb + 1 < Tb.length; Xb++) {
var Yb = Math.abs(Sb[Xb + 1] - Sb[Xb]), Zb = o(m(Tb[Xb], Tb[Xb + 1]), 0.5);
Hb.segs.push({ valor: j(Yb), meio: Zb });
Hb.rotulos.push({ p: m(m(Zb, o(Mb, Vb * 1.6)), Jb(Xb)), texto: ba(Bb, _(Yb, Gb)), i: Xb });
}
Hb.total = j(Ub); Hb.valor = Hb.segs.length === 1 ? Hb.segs[0].valor : Hb.total;
Hb.geo = { d: Lb, L: Mb, W: Nb, Q: Tb, w0: Qb };
return Hb;
}
if (Kb === "nivel") {
var _b = Fb[0], $b = Bb.pre != null ? l(Bb.pre) : ca(Ab, Bb.refs[0]);
var ac = ($b ? $b + " " : "") + (Bb.txt != null && String(Bb.txt) !== "" ? String(Bb.txt).replace(/<>/g, $(_b[1], Gb.nivelCasas)) : $(_b[1], Gb.nivelCasas)) + l(Bb.suf);
var bc = m(m(_b, [f(Bb.off, 0.6) * 0.5, f(Bb.off, 0.6), 0]), Jb(0));
Hb.linhas.push([_b, bc]);
var cc = 0.08; Hb.marcas.push([_b, m(_b, [-cc, cc * 1.5, 0])], [_b, m(_b, [cc, cc * 1.5, 0])], [m(_b, [-cc, cc * 1.5, 0]), m(_b, [cc, cc * 1.5, 0])]);
Hb.rotulos.push({ p: bc, texto: ac, i: 0 });
Hb.valor = j(_b[1]); Hb.total = Hb.valor; Hb.segs.push({ valor: Hb.valor }); Hb.prefixo = $b;
return Hb;
}
if (Kb === "inclinacao") {
if (Fb.length < 2) return { ok: false, orfa: Eb };
var dc = Fb[0], ec = Fb[1], fc = n(ec, dc), gc = Math.sqrt(fc[0] * fc[0] + fc[2] * fc[2]);
if (!(gc > 1e-6)) { Hb.valor = Infinity; Hb.pct = null; Hb.graus = 90; }
else { Hb.pct = j(Math.abs(fc[1]) / gc * 100); Hb.graus = j(Math.atan2(Math.abs(fc[1]), gc) * 180 / Math.PI); Hb.valor = Hb.pct; }
Hb.total = Hb.valor; Hb.segs.push({ valor: Hb.valor });
var hc = o(m(dc, ec), 0.5);
Hb.linhas.push([dc, ec]);
var ic = fc[1] <= 0 ? s(fc) || [1, 0, 0] : s(o(fc, -1)) || [1, 0, 0], jc = fc[1] <= 0 ? ec : dc;
Hb.marcas.push([jc, n(jc, o(ic, 0.15))]);
var kc = Hb.pct == null ? "vertical" : Z(Hb.pct, 1) + "%" + (Bb.graus === false ? "" : " (" + Z(Hb.graus, 1) + "°)");
Hb.rotulos.push({ p: m(m(hc, [0, 0.18, 0]), Jb(0)), texto: ba(Bb, kc), i: 0 });
return Hb;
}
return { ok: false };
}
var ga = { cota3d: 1, cota3dAjustar: 1, cotasRegras: 1 };
var ha = { off: 1, unidade: 1, casas: 1, txt: 1, pre: 1, suf: 1, tmov: 1, dir: 1, lado: 1, refs: 1, padrao: 1, graus: 1, tam: 1, y: 1 };
function ia(Ab) { return !!Ab && typeof Ab === "object" && !Array.isArray(Ab) && (Ab.el != null || Ab.r === "nivel" || !!t(Ab)) && (Ab.r == null || !!L[Ab.r]); }
function ja(Ab) { return Ab == null || (!!Ab && typeof Ab === "object" && !Array.isArray(Ab) && g(+Ab.x) && g(+Ab.y) && g(+Ab.z)); }
function ka(Ab) {
if (!Ab || Ab.id == null || !da[Ab.k] || !Array.isArray(Ab.refs) || Ab.refs.length > 200 || !Ab.refs.every(ia)) return false;
var Bb = Ab.k === "nivel" ? 1 : 2; if (Ab.refs.length < Bb) return false;
if (Ab.off != null && !g(+Ab.off)) return false;
if (!ja(Ab.dir) || !ja(Ab.lado)) return false;
if (Ab.unidade != null && ["m", "cm", "mm"].indexOf(Ab.unidade) < 0) return false;
if (Ab.casas != null && !(g(+Ab.casas) && +Ab.casas >= 0 && +Ab.casas <= 4)) return false;
if (Ab.tmov != null && (typeof Ab.tmov !== "object" || Array.isArray(Ab.tmov))) return false;
return true;
}
function la(Ab) {
var Bb = k(Ab); delete Bb.op;
if (Bb.txt != null) Bb.txt = String(Bb.txt).slice(0, 120);
if (Bb.pre != null) Bb.pre = String(Bb.pre).slice(0, 20);
if (Bb.suf != null) Bb.suf = String(Bb.suf).slice(0, 20);
return Bb;
}
function ma(Ab) {
if (!Ab || !ga[Ab.op]) return undefined;
if (Ab.op === "cota3d") return ka(Ab);
if (Ab.op === "cotasRegras") return !!Ab.regras && typeof Ab.regras === "object" && !Array.isArray(Ab.regras);
return Ab.id != null && !!Ab.campos && typeof Ab.campos === "object" && !Array.isArray(Ab.campos) && Object.keys(Ab.campos).length > 0 &&
Object.keys(Ab.campos).every(function (Bb) { return ha[Bb]; });
}
function na(Ab) { if (!Ab.ext.cot3) Ab.ext.cot3 = { itens: {}, ordem: [] }; return Ab.ext.cot3; }
function oa(Ab, Bb) {
if (!Ab || !Ab.op) return false;
var Cb = Bb.ext.cot3;
if (Ab.op === "cotasRegras") {
if (ma(Ab) !== true) return false;
Bb.ext.cotRegras = Wa(Ab.regras); return true;
}
if (Ab.op === "cota3d") {
if (!ka(Ab)) return false;
Cb = na(Bb); Cb.itens[Ab.id] = la(Ab); if (Cb.ordem.indexOf(Ab.id) < 0) Cb.ordem.push(Ab.id);
return true;
}
if (Ab.op === "cota3dAjustar") {
if (!Cb || !Cb.itens[Ab.id] || ma(Ab) !== true) return false;
var Db = k(Cb.itens[Ab.id]);
Object.keys(Ab.campos).forEach(function (Eb) { if (Ab.campos[Eb] === null) delete Db[Eb]; else Db[Eb] = k(Ab.campos[Eb]); });
Db.id = Ab.id; if (!ka(Db)) return false;
Cb.itens[Ab.id] = la(Db); return true;
}
if (Ab.op === "apagar" && Cb && Cb.itens[Ab.id]) { delete Cb.itens[Ab.id]; Cb.ordem.splice(Cb.ordem.indexOf(Ab.id), 1); return true; }
return false;
}
function pa(Ab, Bb) {
if (Ab.ext.cotRegras) Bb.cotasRegras = Ab.ext.cotRegras;
var Cb = Ab.ext.cot3; if (!Cb) return;
var Db = Cb.ordem.map(function (Fb) { return Cb.itens[Fb]; }), Eb = [];
Db.forEach(function (Fb) {
var Gb = fa(Bb, Fb, {});
Fb.calc = Gb.ok ? { valor: Gb.valor, total: Gb.total, segs: Gb.segs.map(function (Hb) { return Hb.valor; }), orfa: !!Gb.orfa } : { erro: true, orfa: !!Gb.orfa };
if (Fb.calc.orfa) Eb.push(Fb.id);
});
Bb.cotas3d = Db; Bb.cotas3dOrfas = Eb;
}
var qa = { nome: "cotas3d", aplicar: oa, fim: pa, valida: ma };
function ra(Ab) { if (!Ab || typeof Ab.estender !== "function") return false; Ab.estender(qa); return true; }
function sa(Ab) {
var Bb = { op: "cota3d", id: Ab.id, k: Ab.k || "linear", refs: k(h(Ab.refs)), off: i(f(Ab.off, 0.6)) };
["dir", "lado"].forEach(function (Cb) { var Db = t(Ab[Cb]); if (Db) Bb[Cb] = u(s(Db) || Db); });
["unidade", "txt", "pre", "suf", "padrao", "auto"].forEach(function (Cb) { if (Ab[Cb] != null && Ab[Cb] !== "") Bb[Cb] = Ab[Cb]; });
if (g(+Ab.casas)) Bb.casas = +Ab.casas;
if (g(+Ab.y)) Bb.y = j(+Ab.y);
if (Ab.graus != null) Bb.graus = !!Ab.graus;
return ka(Bb) ? { ok: true, op: Bb } : { ok: false, motivo: "Cota incompleta: faltam referências." };
}
function ta(Ab, Bb, Cb) {
var Db = y(Ab, Bb), Eb = Db ? A(Db) : null; if (!Eb) return null;
Cb = Cb || function (Qb) { return [Qb[0], Qb[2]]; };
var Fb, Gb = null;
if (Db.k === "eixo") {
var Hb = s(n(Eb.b, Eb.a)) || [1, 0, 0];
Fb = { el: Bb, r: "eixo", s: 0, x: j(Eb.a[0]), y: 0, z: j(Eb.a[2]) };
Gb = [Eb.a, Eb.b];
} else if (Eb.chapa || !Eb.linha || Eb.vert) {
Fb = { el: Bb, r: Eb.chapa || !Eb.linha ? "centro" : "meio" };
} else {
Fb = { el: Bb, r: "meio" }; Gb = [Eb.a, Eb.b];
}
var Ib = O(Ab, Fb); if (!Ib.ok) return null;
if (Fb.x == null) { Fb.x = j(Ib.p[0]); Fb.y = j(Ib.p[1]); Fb.z = j(Ib.p[2]); }
var Jb = Cb(Ib.p), Kb = null, Lb = [Jb, Jb];
if (Gb) { var Mb = Cb(Gb[0]), Nb = Cb(Gb[1]), Ob = [Nb[0] - Mb[0], Nb[1] - Mb[1]], Pb = Math.sqrt(Ob[0] * Ob[0] + Ob[1] * Ob[1]); if (Pb > 1e-3) { Kb = [Ob[0] / Pb, Ob[1] / Pb]; Lb = [Mb, Nb]; } }
return { id: Bb, ref: Fb, q: Jb, d: Kb, ext: Lb, p3: Ib.p, g: Eb, metal: !!Eb.metal, eixo: Db.k === "eixo" };
}
function ua(Ab, Bb) { return Ab[0] * Bb[0] + Ab[1] * Bb[1]; }
function va(Ab) { return [-Ab[1], Ab[0]]; }
function wa(Ab, Bb) {
Bb = Bb || {};
var Cb = f(Bb.afast, 1.0), Db = 0.0005, Eb = [];
Ab = h(Ab).filter(Boolean);
if (Ab.length < 2) return Eb;
var Fb = [];
Ab.forEach(function (Mb) {
if (!Mb.d) return;
var Nb = Mb.d[0] < -1e-9 || (Math.abs(Mb.d[0]) < 1e-9 && Mb.d[1] < 0) ? [-Mb.d[0], -Mb.d[1]] : Mb.d;
var Ob = Fb.filter(function (Pb) { return Math.abs(Pb.u[0] * Nb[1] - Pb.u[1] * Nb[0]) < 0.02; })[0];
if (!Ob) { Ob = { u: Nb, n: 0 }; Fb.push(Ob); } Ob.n++;
});
Fb.sort(function (Mb, Nb) { return Nb.n - Mb.n; });
var Gb = [];
function Hb(Mb) { return Mb[0] < -1e-9 || (Math.abs(Mb[0]) < 1e-9 && Mb[1] < 0) ? [-Mb[0], -Mb[1]] : Mb; }
if (Fb.length && Fb[0].n >= 2) {
Gb.push(va(Fb[0].u));
if (Fb[1] && Fb[1].n >= 2) Gb.push(va(Fb[1].u));
else Gb.push(Fb[0].u);
} else {
var Ib = Ab.map(function (Mb) { return Mb.q[0]; }), Jb = Ab.map(function (Mb) { return Mb.q[1]; });
var Kb = Math.max.apply(null, Ib) - Math.min.apply(null, Ib), Lb = Math.max.apply(null, Jb) - Math.min.apply(null, Jb);
Gb = Kb >= Lb ? [[1, 0], [0, 1]] : [[0, 1], [1, 0]];
}
Gb.map(Hb).forEach(function (Mb, Nb) {
var Ob = va(Mb);
var Pb = Ab.filter(function (Ub) { return !Ub.d || Math.abs(ua(Ub.d, Mb)) < 0.02; });
var Qb = Pb.map(function (Ub) { return { e: Ub, t: ua(Ub.q, Mb) }; }).sort(function (Ub, Vb) { return Ub.t - Vb.t; });
var Rb = [];
Qb.forEach(function (Ub) { if (!Rb.length || Math.abs(Ub.t - Rb[Rb.length - 1].t) > Db) Rb.push(Ub); });
if (Rb.length < 2) return;
if (Nb > 0 && Rb[Rb.length - 1].t - Rb[0].t < f(Bb.minPerp, 0.05)) return;
var Sb = []; Pb.forEach(function (Ub) { Ub.ext.forEach(function (Vb) { Sb.push(ua(Vb, Ob)); }); });
var Tb = Math.min.apply(null, Sb);
Eb.push({ m: Mb, t2: Ob, est: Rb.map(function (Ub) { return Ub.e; }), ts: Rb.map(function (Ub) { return Ub.t; }),
valores: Rb.slice(1).map(function (Ub, Vb) { return j(Ub.t - Rb[Vb].t); }), total: j(Rb[Rb.length - 1].t - Rb[0].t), vLinha: Tb - Cb * (Nb === 0 ? 1 : 1) });
});
return Eb;
}
function xa(Ab, Bb, Cb) {
var Db = k(Bb.ref); if (!Bb.eixo || !Cb) return Db;
var Eb = y(Ab, Bb.id), Fb = Eb ? A(Eb) : null; if (!Fb) return Db;
var Gb = ua(Bb.ext[0], Cb.t2), Hb = ua(Bb.ext[1], Cb.t2), Ib = r(n(Fb.b, Fb.a));
Db.s = j(Gb <= Hb ? 0 : Ib); var Jb = Gb <= Hb ? Fb.a : Fb.b; Db.x = j(Jb[0]); Db.z = j(Jb[2]);
return Db;
}
function ya(Ab) { var Bb = 0; return function () { Bb++; return (Ab || "ct") + Date.now().toString(36) + Bb + Math.floor(Math.random() * 1e4).toString(36); }; }
function za(Ab, Bb, Cb) {
Cb = Cb || {};
var Db = Cb.novoId || ya("c3");
var Eb = h(Bb).map(function (Jb) { return ta(Ab, Jb); }).filter(Boolean);
if (Eb.length < 2) return { ok: false, motivo: Eb.length ? "Selecione pelo menos duas peças (Ctrl + clique soma)." : "Selecione as peças a cotar (pilares, eixos, paredes, perfis, vigas, tubos)." };
var Fb = wa(Eb, { afast: f(Cb.afast, 1.0) });
if (!Fb.length) return { ok: false, motivo: "As peças estão no mesmo lugar em planta, ou alinhadas na direção de medida (barra deitada ao longo dela): nada a cotar." };
var Gb = g(+Cb.y) ? +Cb.y : Math.min.apply(null, Eb.map(function (Jb) { return Jb.g.base ? Jb.g.base[1] : Jb.p3[1]; }));
var Hb = [], Ib = Cb.padrao;
Fb.forEach(function (Jb) {
var Kb = [Jb.m[0], 0, Jb.m[1]], Lb = [-Jb.t2[0], 0, -Jb.t2[1]];
var Mb = Jb.est.map(function (Ub) { var Vb = xa(Ab, Ub, Jb); if (Ub.eixo) Vb.y = j(Gb); return Vb; });
var Nb = ua(Jb.est[0].q, Jb.t2), Ob = Nb - Jb.vLinha;
var Pb = { k: "linear", refs: Mb, dir: { x: Kb[0], y: 0, z: Kb[2] }, lado: { x: Lb[0], y: 0, z: Lb[2] }, off: Ob, y: Gb, auto: "selecao" };
if (Ib) Pb.padrao = Ib;
var Qb = k(Pb); Qb.id = Db();
var Rb = sa(Qb);
if (Rb.ok) Hb.push(Rb.op);
if (Mb.length > 2) {
var Sb = k(Pb); Sb.id = Db(); Sb.refs = [Mb[0], Mb[Mb.length - 1]]; Sb.off = Ob + f(Cb.afastTotal, 0.6); Sb.auto = "selecao-total";
var Tb = sa(Sb); if (Tb.ok) Hb.push(Tb.op);
}
});
return { ok: !!Hb.length, ops: Hb, cadeias: Fb.map(function (Jb) { return { m: Jb.m, valores: Jb.valores, total: Jb.total, n: Jb.est.length }; }) };
}
function Aa(Ab) {
if (!Ab || Ab.tipo !== "corte") return { tipo: "planta", p: function (Jb) { return [Jb[0], Jb[2]]; }, d: function (Jb) { var Kb = [Jb[0], Jb[2]], Lb = Math.sqrt(Kb[0] * Kb[0] + Kb[1] * Kb[1]); return Lb > 1e-6 ? [Kb[0] / Lb, Kb[1] / Lb] : null; } };
var Bb = f(Ab.ax, 0), Cb = f(Ab.az, 0), Db = f(Ab.bx, 0) - Bb, Eb = f(Ab.bz, 0) - Cb, Fb = Math.sqrt(Db * Db + Eb * Eb) || 1, Gb = Eb / Fb, Hb = -Db / Fb;
if (Ab.inv) { Gb = -Gb; Hb = -Hb; }
var Ib = f(Ab.prof, 0);
return {
tipo: "corte", nx: Gb, nz: Hb, ax: Bb, az: Cb, prof: Ib,
visivel: function (Jb) { var Kb = (Jb[0] - Bb) * Gb + (Jb[2] - Cb) * Hb; return Kb >= -0.01 && (!(Ib > 0) || Kb <= Ib + 0.01); },
p: function (Jb) { return [(Jb[0] - Bb) * (-Hb) + (Jb[2] - Cb) * Gb, -Jb[1]]; },
d: function (Jb) { var Kb = [Jb[0] * (-Hb) + Jb[2] * Gb, -Jb[1]], Lb = Math.sqrt(Kb[0] * Kb[0] + Kb[1] * Kb[1]); return Lb > 1e-6 ? [Kb[0] / Lb, Kb[1] / Lb] : null; },
eixo: function (Jb) {
var Kb = f(Jb.x1, 0) - f(Jb.x0, 0), Lb = f(Jb.z1, 0) - f(Jb.z0, 0), Mb = Db * Lb - Eb * Kb; if (Math.abs(Mb) < 1e-9) return null;
var Nb = ((f(Jb.x0, 0) - Bb) * Eb - (f(Jb.z0, 0) - Cb) * Db) / Mb; if (Nb < -1e-6 || Nb > 1 + 1e-6) return null;
var Ob = f(Jb.x0, 0) + Nb * Kb, Pb = f(Jb.z0, 0) + Nb * Lb; return (Ob - Bb) * (-Hb) + (Pb - Cb) * Gb;
}
};
}
function Ba(Ab, Bb, Cb) {
Cb = Cb || {};
var Db = Aa(Cb.proj), Eb = g(+Bb.x) && g(+Bb.y) ? [+Bb.x, +Bb.y] : null;
if (Bb.r === "nivelc") {
var Fb = K(Bb.nivel, Cb);
if (!Fb) return { ok: false, orfa: true };
return { ok: true, p: [Eb ? Eb[0] : 0, Db.tipo === "corte" ? -Fb.y : (Eb ? Eb[1] : 0)], d: null, y: Fb.y };
}
var Gb = y(Ab, Bb.el);
if (!Gb) return { ok: false, orfa: true };
if (Bb.k === "aresta") {
var Hb = Bb.a || {}, Ib = Bb.b || {}, Jb = O(Ab, { el: Bb.el, r: "loc", u: Hb.u, v: Hb.v, w: Hb.w, hx1: Bb.hx1 }, Cb), Kb = O(Ab, { el: Bb.el, r: "loc", u: Ib.u, v: Ib.v, w: Ib.w, hx1: Bb.hx1 }, Cb);
if (!Jb.ok || !Kb.ok) return { ok: false, orfa: true };
var Lb = Db.p(Jb.p), Mb = Db.p(Kb.p), Nb = [Mb[0] - Lb[0], Mb[1] - Lb[1]], Ob = Math.sqrt(Nb[0] * Nb[0] + Nb[1] * Nb[1]);
if (!(Ob > 1e-9)) return { ok: false };
var Pb = g(+Bb.s) ? +Bb.s : 0.5;
return { ok: true, p: [Lb[0] + Nb[0] * Pb, Lb[1] + Nb[1] * Pb], d: [Nb[0] / Ob, Nb[1] / Ob], aresta: [Lb, Mb] };
}
if (Gb.k === "eixo" && Bb.k !== "cruz") {
if (Db.tipo === "corte") { var Qb = Db.eixo(Gb.o); if (Qb == null) return { ok: false, orfa: true }; return { ok: true, p: [Qb, Eb ? Eb[1] : 0], d: [0, 1] }; }
var Rb = A(Gb), Sb = s(n(Rb.b, Rb.a)); if (!Sb) return { ok: false };
var Tb = g(+Bb.s) ? +Bb.s : 0; var Ub = m(Rb.a, o(Sb, Tb));
return { ok: true, p: [Ub[0], Ub[2]], d: [Sb[0], Sb[2]], base: [Rb.a[0], Rb.a[2]] };
}
var Vb = { el: Bb.el, r: Bb.k || "centro" };
["i", "u", "v", "w", "s", "hx1", "el2"].forEach(function (Zb) { if (Bb[Zb] != null) Vb[Zb] = Bb[Zb]; });
var Wb = O(Ab, Vb, Cb); if (!Wb.ok) return { ok: false, orfa: !!Wb.orfa };
var Xb = Db.p(Wb.p), Yb = Wb.d ? Db.d(Wb.d) : null;
return { ok: true, p: Xb, d: Yb, y: Wb.p[1] };
}
function Ca(Ab, Bb, Cb) {
if (!Bb) return null;
var Db = Aa(Cb), Eb = O(Ab, Bb);
var Fb = Eb.ok ? Db.p(Eb.p) : (N(Bb) ? Db.p(N(Bb)) : [0, 0]);
if (Bb.r === "nivel" && Bb.nivel != null && Db.tipo === "corte") return { r: "nivelc", nivel: String(Bb.nivel), x: j(Fb[0]), y: j(Fb[1]) };
if (Bb.el == null || Bb.r === "p") return { x: j(Fb[0]), y: j(Fb[1]) };
var Gb = y(Ab, Bb.el);
if (Gb && Gb.k === "eixo" && Bb.r !== "cruz" && Db.tipo === "planta") {
var Hb = A(Gb), Ib = s(n(Hb.b, Hb.a)) || [1, 0, 0], Jb = g(+Bb.s) ? +Bb.s : p(n(Eb.p, Hb.a), Ib);
return { el: Bb.el, r: "eixo", s: j(Jb), x: j(Fb[0]), y: j(Fb[1]) };
}
var Kb = { el: Bb.el, r: "p3", k: Bb.r || "centro", x: j(Fb[0]), y: j(Fb[1]) };
["i", "u", "v", "w", "s", "hx1", "el2"].forEach(function (Lb) { if (Bb[Lb] != null) Kb[Lb] = Bb[Lb]; });
return Kb;
}
function Da(Ab, Bb, Cb) {
var Db = Aa(Bb), Eb = R(Ab, { y: f(Cb && Cb.y, 0), modo: Cb && Cb.modo });
var Fb = Cb && g(+Cb.yCorte) ? +Cb.yCorte : null, Gb = {};
var Hb = Eb.pontos.filter(function (Ib) {
if (Db.tipo === "planta" && Ib.ref && (Ib.ref.r === "peitoril" || Ib.ref.r === "verga")) return false;
if (Db.tipo === "corte") return Db.visivel(Ib.p);
if (Fb != null && Ib.id != null) {
var Jb = String(Ib.id); if (Gb[Jb] == null) { var Kb = A(y(Ab, Ib.id)); Gb[Jb] = !Kb || !Kb.base || Kb.base[1] <= Fb + 0.01; }
return Gb[Jb];
}
return true;
}).map(function (Ib) {
var Jb = Db.p(Ib.p), Kb = { p: Jb, tipo: Ib.tipo, id: Ib.id, rotulo: Ib.rotulo, ref: Ca(Ab, Ib.ref, Bb) };
if (Ib.ref && H[Ib.ref.r]) {
var Lb = G(A(y(Ab, Ib.ref.el)), Ib.ref.r).map(function (Mb) { return [Db.p(Mb[0]), Db.p(Mb[1])]; })
.filter(function (Mb) { return Math.abs(Mb[1][0] - Mb[0][0]) + Math.abs(Mb[1][1] - Mb[0][1]) > 1e-6; });
if (Lb.length) Kb.segs = Lb;
}
return Kb;
});
if (Db.tipo === "corte") {
h(Ab && Ab.eixos).forEach(function (Ib) { var Jb = Db.eixo(Ib); if (Jb != null) Hb.push({ p: [Jb, f(Cb && Cb.yEixo, 0)], tipo: "intersecao", id: Ib.id, rotulo: "eixo " + l(Ib.nome), ref: { el: Ib.id, r: "p3", k: "eixo", x: j(Jb), y: j(f(Cb && Cb.yEixo, 0)) }, linhaV: true }); });
}
return Hb;
}
function Ea(Ab, Bb, Cb) {
var Db = Cb[0] - Bb[0], Eb = Cb[1] - Bb[1], Fb = Db * Db + Eb * Eb, Gb = Fb > 1e-18 ? Math.max(0, Math.min(1, ((Ab[0] - Bb[0]) * Db + (Ab[1] - Bb[1]) * Eb) / Fb)) : 0;
var Hb = [Bb[0] + Db * Gb, Bb[1] + Eb * Gb]; return { q: Hb, t: Gb, d: Math.sqrt(Math.pow(Hb[0] - Ab[0], 2) + Math.pow(Hb[1] - Ab[1], 2)) };
}
function Fa(Ab, Bb, Cb) {
var Db = null;
h(Ab).forEach(function (Fb) {
var Gb = Fb.linhaV ? Math.abs(Fb.p[0] - Bb[0]) : Math.sqrt(Math.pow(Fb.p[0] - Bb[0], 2) + Math.pow(Fb.p[1] - Bb[1], 2)), Hb = null;
h(Fb.segs).forEach(function (Kb) { var Lb = Ea(Bb, Kb[0], Kb[1]); if (Lb.d < Gb) { Gb = Lb.d; Hb = Lb.q; } });
if (Gb > Cb) return;
var Ib = Fb.linhaV ? U.proximo : (U[Fb.tipo] != null ? U[Fb.tipo] : 5);
var Jb = Fb.linhaV ? Gb : Math.sqrt(Math.pow(Fb.p[0] - Bb[0], 2) + Math.pow(Fb.p[1] - Bb[1], 2));
if (!Db || Ib < Db.cl || (Ib === Db.cl && (Gb < Db.d - 0.002 || (Gb <= Db.d + 0.002 && Jb < Db.da - 1e-9 && !Fb.linhaV && !Db.q.linhaV)))) Db = { q: Fb, d: Gb, cl: Ib, pp: Hb, da: Jb };
});
if (!Db) return null;
var Eb = k(Db.q.ref); if (Db.q.linhaV) Eb.y = j(Bb[1]);
return { ref: Eb, dist: Db.d, rotulo: Db.q.rotulo, tipo: Db.q.tipo, p: Db.q.linhaV ? [Db.q.p[0], Bb[1]] : (Db.pp || Db.q.p), cl: Db.cl, linhaV: !!Db.q.linhaV };
}
function Ga(Ab, Bb) {
Bb = Bb || {};
var Cb = [], Db = [], Eb = {};
function Fb(Ob, Pb) { return Math.round(Ob[0] * 1e4) + "," + Math.round(Ob[1] * 1e4) + "," + Pb; }
function Gb(Ob, Pb, Qb) { if (!Ob || !g(+Ob[0]) || !g(+Ob[1])) return; var Rb = Fb(Ob, Pb); if (Eb[Rb]) return; Eb[Rb] = 1; Cb.push({ p: [+Ob[0], +Ob[1]], u: Pb, fonte: Qb }); }
h(Ab && Ab.cortes).forEach(function (Ob) {
var Pb = h(Ob && Ob.pts), Qb = (Ob && Ob.u) || "", Rb = Pb.length; if (Rb < 2) return;
var Sb = Ob.fechado !== false && Rb > 2;
Pb.forEach(function (Wb) { Gb(Wb, Qb, "corte"); });
for (var Tb = 0; Tb + 1 < Rb + (Sb ? 1 : 0); Tb++) { var Ub = Pb[Tb], Vb = Pb[(Tb + 1) % Rb]; if (Math.abs(Vb[0] - Ub[0]) + Math.abs(Vb[1] - Ub[1]) > 1e-6) Db.push({ a: [+Ub[0], +Ub[1]], b: [+Vb[0], +Vb[1]], u: Qb, fonte: "corte" }); }
});
var Hb = h(Ab && Ab.linhas), Ib = h(Ab && Ab.linhasUd);
for (var Jb = 0; Jb < Hb.length; Jb++) {
var Kb = Hb[Jb], Lb = (Ib[Jb] && Ib[Jb].u) || ""; if (!Kb || Kb.length < 4) continue;
var Mb = [+Kb[0], +Kb[1]], Nb = [+Kb[2], +Kb[3]];
if (Math.abs(Nb[0] - Mb[0]) + Math.abs(Nb[1] - Mb[1]) < 1e-6) continue;
Gb(Mb, Lb, "linha"); Gb(Nb, Lb, "linha"); Db.push({ a: Mb, b: Nb, u: Lb, fonte: "linha" });
}
return { pts: Cb, segs: Db };
}
function Ha(Ab, Bb, Cb, Db) {
if (Ab.tipo !== "corte") return [Bb[0], Db ? Db[1] : f(Cb && Cb.yCorte, 0), Bb[1]];
var Eb = [Ab.ax + Bb[0] * (-Ab.nz), -Bb[1], Ab.az + Bb[0] * Ab.nx];
if (Db) { var Fb = (Db[0] - Eb[0]) * Ab.nx + (Db[2] - Eb[2]) * Ab.nz; Eb = [Eb[0] + Ab.nx * Fb, Eb[1], Eb[2] + Ab.nz * Fb]; }
return Eb;
}
function Ia(Ab, Bb) {
var Cb = /^edit:(.+)$/.exec(String(Bb || "")); if (!Cb) return null;
var Db = y(Ab, Cb[1]), Eb = Db ? A(Db) : null;
return Eb && Eb.quadro ? { id: Cb[1], g: Eb } : null;
}
function Ja(Ab, Bb, Cb, Db, Eb, Fb) {
var Gb = { x: j(Cb[0]), y: j(Cb[1]) }, Hb = Ia(Ab, Bb); if (!Hb) return Gb;
var Ib = Aa(Db), Jb = Ha(Ib, Cb, Eb, Fb === "corte" ? null : Hb.g.quadro.O);
var Kb = P(Ab, Hb.id, Jb); if (!Kb || Kb.r !== "loc") return Gb;
var Lb = Ca(Ab, Kb, Db); if (!Lb || Lb.r !== "p3") return Gb;
Lb.x = Gb.x; Lb.y = Gb.y; Lb.des = 1;
return Lb;
}
function Ka(Ab, Bb, Cb, Db, Eb) {
var Fb = Bb.b[0] - Bb.a[0], Gb = Bb.b[1] - Bb.a[1], Hb = Math.sqrt(Fb * Fb + Gb * Gb); if (!(Hb > 1e-9)) return null;
var Ib = Math.max(0, Math.min(1, ((Cb[0] - Bb.a[0]) * Fb + (Cb[1] - Bb.a[1]) * Gb) / (Hb * Hb)));
var Jb = Ja(Ab, Bb.u, Bb.a, Db, Eb, Bb.fonte), Kb = Ja(Ab, Bb.u, Bb.b, Db, Eb, Bb.fonte);
if (Jb.r === "p3" && Kb.r === "p3" && Jb.k === "loc" && Kb.k === "loc" && String(Jb.el) === String(Kb.el)) {
var Lb = { el: Jb.el, r: "p3", k: "aresta", a: { u: Jb.u, v: Jb.v, w: Jb.w }, b: { u: Kb.u, v: Kb.v, w: Kb.w }, s: j(Ib), x: j(Cb[0]), y: j(Cb[1]), des: 1 };
if (Jb.hx1) Lb.hx1 = 1;
return Lb;
}
return { r: "lin", x: j(Bb.a[0] + Fb * Ib), y: j(Bb.a[1] + Gb * Ib), dx: j(Fb / Hb), dy: j(Gb / Hb) };
}
function La(Ab, Bb) {
var Cb = /^edit:(.+)$/.exec(String(Bb || "")), Db = Cb ? y(Ab, Cb[1]) : null;
if (Db && Db.k === "caixa") return Db.o.tipo === "metal" ? "perfil" : (Db.o.tipo || "peça");
if (Db && Db.k === "familia") return "esquadria";
return "peça";
}
function Ma(Ab, Bb, Cb, Db, Eb, Fb) {
Fb = Fb || {};
if (!Bb || !Cb) return null;
var Gb = null, Hb = null;
h(Bb.pts).forEach(function (Ib) { var Jb = Math.sqrt(Math.pow(Ib.p[0] - Cb[0], 2) + Math.pow(Ib.p[1] - Cb[1], 2)); if (Jb <= Db && (!Gb || Jb < Gb.d - 1e-12)) Gb = { q: Ib, d: Jb }; });
if (Gb) return { ref: Ja(Ab, Gb.q.u, Gb.q.p, Eb, Fb, Gb.q.fonte), dist: Gb.d, rotulo: "canto da " + La(Ab, Gb.q.u), tipo: "fim", p: Gb.q.p.slice() };
if (Fb.soCantos) return null;
h(Bb.segs).forEach(function (Ib) { var Jb = Ea(Cb, Ib.a, Ib.b); if (Jb.d <= Db && (!Hb || Jb.d < Hb.d - 1e-12)) Hb = { s: Ib, d: Jb.d, q: Jb.q }; });
if (!Hb) return null;
return { ref: Ja(Ab, Hb.s.u, Hb.q, Eb, Fb, Hb.s.fonte), dist: Hb.d, rotulo: "aresta da " + La(Ab, Hb.s.u), tipo: "proximo", p: Hb.q, seg: Hb.s };
}
function Na(Ab, Bb, Cb, Db, Eb, Fb) {
var Gb = null;
h(Bb && Bb.segs).forEach(function (Ib) { var Jb = Ea(Cb, Ib.a, Ib.b); if (Jb.d <= Db && (!Gb || Jb.d < Gb.d - 1e-12)) Gb = { s: Ib, d: Jb.d, q: Jb.q }; });
if (!Gb) return null;
var Hb = Ka(Ab, Gb.s, Gb.q, Eb, Fb); if (!Hb) return null;
return { ref: Hb, dist: Gb.d, rotulo: "aresta da " + La(Ab, Gb.s.u), p: Gb.q };
}
function Oa(Ab, Bb, Cb, Db, Eb) {
Eb = Eb || {};
var Fb = e(); if (!Fb) return { ok: false, motivo: "A anotação 2D (js/bimanot.js) não carregou." };
var Gb = Aa(Db), Hb = Eb.novoId || ya("n7c");
var Ib = h(Bb).map(function (Lb) { return ta(Ab, Lb, Gb.p); }).filter(Boolean);
if (Gb.tipo === "corte") Ib = Ib.filter(function (Lb) {
if (!Lb.eixo) return true;
var Mb = Gb.eixo(y(Ab, Lb.id).o); if (Mb == null) return false;
Lb.q = [Mb, Lb.q[1]]; Lb.d = [0, 1]; Lb.ext = [Lb.q, Lb.q]; return true;
});
if (Ib.length < 2) return { ok: false, motivo: "Selecione pelo menos duas peças (Ctrl + clique soma)." };
var Jb = wa(Ib, { afast: f(Eb.afast, 0.8) });
if (!Jb.length) return { ok: false, motivo: "As peças estão no mesmo lugar nesta vista: nada a cotar." };
var Kb = [];
Jb.forEach(function (Lb) {
var Mb = Lb.est.map(function (Vb) { return Ca(Ab, xa(Ab, Vb, Gb.tipo === "planta" ? Lb : null), Db); });
var Nb = Math.abs(Lb.m[1]) < 1e-6, Ob = Math.abs(Lb.m[0]) < 1e-6;
var Pb = { vista: Cb, cota: Nb || Ob ? "linear" : "alinhada", refs: Mb, auto: Eb.auto || "selecao" };
if (Nb) Pb.orient = "h"; else if (Ob) Pb.orient = "v"; else Pb.dirMed = { x: j(Lb.m[0]), y: j(Lb.m[1]) };
if (Eb.tipoCota) Pb.tipoCota = Eb.tipoCota;
else if ((Eb.padrao || Y(Ab, Lb.est.map(function (Vb) { return Vb.ref; }), Eb.cfg)) === "mm") Pb.tipoCota = "linear-mm";
var Qb = [Lb.m[0] * Lb.ts[0] + Lb.t2[0] * Lb.vLinha, Lb.m[1] * Lb.ts[0] + Lb.t2[1] * Lb.vLinha];
function Rb(Vb, Wb) {
var Xb = k(Pb); Xb.id = Hb(); Xb.refs = Vb; Xb.off = 0.6;
var Yb = Fb.opCota(Xb); if (!Yb.ok) return null;
Yb.op.off = Fb.offsetPara(Ab, Yb.op, Wb, { corte: Gb.tipo === "corte", proj: Db });
return Yb.op;
}
var Sb = Rb(Mb, Qb); if (Sb) Kb.push(Sb);
if (Mb.length > 2) {
var Tb = [Qb[0] - Lb.t2[0] * f(Eb.afastTotal, 0.6), Qb[1] - Lb.t2[1] * f(Eb.afastTotal, 0.6)];
var Ub = Rb([Mb[0], Mb[Mb.length - 1]], Tb); if (Ub) { Ub.auto = (Eb.auto || "selecao") + "-total"; Kb.push(Ub); }
}
});
return { ok: !!Kb.length, ops: Kb, cadeias: Jb.map(function (Lb) { return { m: Lb.m, valores: Lb.valores, total: Lb.total, n: Lb.est.length }; }) };
}
function Pa(Ab, Bb, Cb) {
Cb = Cb || {};
var Db = y(Ab, Bb), Eb = Db ? A(Db) : null;
if (!Eb || !Eb.chapa) return { ok: false, motivo: "Selecione uma CHAPA (a furação é cotada a partir da borda)." };
if (!Eb.furosUV.length) return { ok: false, motivo: "Esta chapa não tem furos." };
var Fb = Eb.quadro, Gb = Cb.novoId || ya("cf"), Hb = [], Ib = 0.0005;
function Jb(Kb) {
var Lb = Kb === "u", Mb = Eb.furosUV.map(function (Vb, Wb) { return { t: Lb ? Vb.u : Vb.v, i: Wb, o: Lb ? Vb.v : Vb.u }; }).sort(function (Vb, Wb) { return Vb.t - Wb.t; });
var Nb = []; Mb.forEach(function (Vb) { if (!Nb.length || Math.abs(Vb.t - Nb[Nb.length - 1].t) > Ib) Nb.push(Vb); });
var Ob = Lb ? Fb.u0 : Fb.v0, Pb = Lb ? Fb.u1 : Fb.v1, Qb = Lb ? Fb.v0 : Fb.u0;
function Rb(Vb) { var Wb = Lb ? Vb : Qb, Xb = Lb ? Qb : Vb; return { el: Bb, r: "loc", hx1: 1, u: j(Wb), v: j(Xb), w: 0 }; }
var Sb = [Rb(Ob)].concat(Nb.map(function (Vb) { return { el: Bb, r: "furo", i: Vb.i }; })).concat([Rb(Pb)]);
Sb.forEach(function (Vb) { var Wb = O(Ab, Vb); if (Wb.ok) { Vb.x = j(Wb.p[0]); Vb.y = j(Wb.p[1]); Vb.z = j(Wb.p[2]); } });
var Tb = Lb ? Fb.X : Fb.Y, Ub = o(Lb ? Fb.Y : Fb.X, -1);
return { refs: Sb, d: Tb, lado: Ub, n: Nb.length };
}
["u", "v"].forEach(function (Kb) {
var Lb = Jb(Kb);
var Mb = { id: Gb(), k: "linear", refs: Lb.refs, dir: u(Lb.d), lado: u(Lb.lado), off: f(Cb.afast, 0.06), padrao: "mm", auto: "furacao" };
var Nb = sa(Mb); if (Nb.ok) Hb.push(Nb.op);
});
return { ok: !!Hb.length, ops: Hb };
}
function Qa(Ab, Bb, Cb, Db, Eb) {
Eb = Eb || {};
var Fb = e(); if (!Fb) return { ok: false, motivo: "A anotação 2D não carregou." };
var Gb = Pa(Ab, Bb, Eb); if (!Gb.ok) return Gb;
var Hb = Eb.novoId || ya("n7f"), Ib = Aa(Db), Jb = [];
Gb.ops.forEach(function (Kb) {
var Lb = Kb.refs.map(function (Tb) { return Ca(Ab, Tb, Db); });
var Mb = Ib.d(t(Kb.dir)), Nb = Ib.d(t(Kb.lado)); if (!Mb) return;
var Ob = { id: Hb(), vista: Cb, cota: "alinhada", refs: Lb, dirMed: { x: j(Mb[0]), y: j(Mb[1]) }, tipoCota: "linear-mm", auto: "furacao" };
var Pb = Fb.opCota(Ob); if (!Pb.ok) return;
var Qb = O(Ab, Kb.refs[0]), Rb = Qb.ok ? Ib.p(Qb.p) : [Lb[0].x, Lb[0].y];
var Sb = Nb ? [Rb[0] + Nb[0] * f(Eb.afast, 0.08), Rb[1] + Nb[1] * f(Eb.afast, 0.08)] : Rb;
Pb.op.off = Fb.offsetPara(Ab, Pb.op, Sb, { corte: Ib.tipo === "corte", proj: Db });
Jb.push(Pb.op);
});
return { ok: !!Jb.length, ops: Jb };
}
function Ra(Ab, Bb, Cb, Db) {
Db = Db || {};
var Eb = e(); if (!Eb) return { ok: false, motivo: "A anotação 2D não carregou." };
var Fb = Aa(Cb), Gb = Db.novoId || ya("n7v"), Hb = [], Ib = [];
h(Eb.itensDaVista ? Eb.itensDaVista(Ab, Bb) : []).forEach(function (ac) { if (ac.tipo === "cota" && /^vista/.test(l(ac.auto))) Hb.push({ op: "apagar", id: ac.id }); });
var Jb = Hb.length;
if (Fb.tipo === "planta") {
var Kb = h(Ab && Ab.eixos);
if (Kb.length >= 2) {
var Lb = Oa(Ab, Kb.map(function (ac) { return ac.id; }), Bb, Cb, { auto: "vista", afast: f(Db.afast, 1.2), novoId: Gb });
if (Lb.ok) { Hb = Hb.concat(Lb.ops); Lb.cadeias.forEach(function (ac) { Ib.push("eixos: " + ac.valores.map(function (bc) { return Z(bc, 2); }).join(" + ") + " = " + Z(ac.total, 2)); }); }
}
if (Hb.length === Jb) {
var Mb = f(Db.nivelY, -Infinity), Nb = g(+Db.nivelY) ? +Db.nivelY + 3.5 : Infinity;
var Ob = h(Ab && Ab.caixas).filter(function (ac) {
var bc = A({ k: "caixa", o: ac }); if (!bc || !(bc.vert || ac.tipo === "pilar")) return false;
return bc.base[1] <= Nb && bc.topo[1] >= Mb - 0.01;
}).map(function (ac) { return ac.id; });
if (Ob.length >= 2) {
var Pb = Oa(Ab, Ob, Bb, Cb, { auto: "vista", afast: f(Db.afast, 1.2), novoId: Gb });
if (Pb.ok) { Hb = Hb.concat(Pb.ops); Pb.cadeias.forEach(function (ac) { Ib.push("pilares: " + ac.valores.map(function (bc) { return Z(bc, 2); }).join(" + ")); }); }
}
}
if (Hb.length === Jb) return { ok: false, motivo: "A planta não tem eixos nem pilares para cotar.", ops: [] };
return { ok: true, ops: Hb, resumo: Ib };
}
var Qb = J(Db); if (!Qb.length && !h(Ab && Ab.eixos).length) return { ok: false, motivo: "O corte não tem níveis nem eixos para cotar.", ops: [] };
var Rb = Db.caixa || null, Sb = Rb && g(+Rb.x0) ? +Rb.x0 : 0;
var Tb = Sb - f(Db.afast, 3.6), Ub = Sb - 0.3;
Qb.forEach(function (ac) {
var bc = Eb.opCota({ id: Gb(), vista: Bb, cota: "elevacao", refs: [{ r: "nivelc", nivel: ac.id, x: j(Tb), y: j(-ac.y) }], lx: j(Tb + 0.25), ly: j(-ac.y - 0.45), prefixo: ac.nome + " ", tipoCota: "elevacao" });
if (bc.ok) { bc.op.auto = "vista-nivel"; Hb.push(bc.op); }
});
if (Qb.length >= 2) {
var Vb = Qb.map(function (ac) { return { r: "nivelc", nivel: ac.id, x: j(Ub), y: j(-ac.y) }; });
var Wb = Eb.opCota({ id: Gb(), vista: Bb, cota: "linear", orient: "v", refs: Vb, off: 0.6 });
if (Wb.ok) { Wb.op.off = Eb.offsetPara(Ab, Wb.op, [Sb - 1.0, -Qb[0].y], { corte: true, proj: Cb, niveis: Db.niveis }); Wb.op.auto = "vista-alturas"; Hb.push(Wb.op); }
if (Qb.length > 2) {
var Xb = Eb.opCota({ id: Gb(), vista: Bb, cota: "linear", orient: "v", refs: [Vb[0], Vb[Vb.length - 1]], off: 0.6 });
if (Xb.ok) { Xb.op.off = Eb.offsetPara(Ab, Xb.op, [Sb - 1.6, -Qb[0].y], { corte: true, proj: Cb, niveis: Db.niveis }); Xb.op.auto = "vista-alturas-total"; Hb.push(Xb.op); }
}
Ib.push("alturas: " + Qb.slice(1).map(function (ac, bc) { return Z(ac.y - Qb[bc].y, 2); }).join(" + "));
}
var Yb = Qb.length ? -Qb[Qb.length - 1].y - 1.2 : (Rb && g(+Rb.y0) ? +Rb.y0 - 1 : -4);
var Zb = h(Ab && Ab.eixos).map(function (ac) { var bc = Fb.eixo(ac); return bc == null ? null : { e: ac, x: bc }; }).filter(Boolean).sort(function (ac, bc) { return ac.x - bc.x; });
if (Zb.length >= 2) {
var _b = Zb.map(function (ac) { return { el: ac.e.id, r: "p3", k: "eixo", x: j(ac.x), y: j(Yb + 0.4) }; });
var $b = Eb.opCota({ id: Gb(), vista: Bb, cota: "linear", orient: "h", refs: _b, off: 0.6 });
if ($b.ok) { $b.op.off = Eb.offsetPara(Ab, $b.op, [Zb[0].x, Yb], { corte: true, proj: Cb }); $b.op.auto = "vista-eixos"; Hb.push($b.op); Ib.push("eixos: " + Zb.slice(1).map(function (ac, bc) { return Z(ac.x - Zb[bc].x, 2); }).join(" + ")); }
}
if (Hb.length === Jb) return { ok: false, motivo: "Nada a cotar neste corte.", ops: [] };
return { ok: true, ops: Hb, resumo: Ib };
}
function Sa(Ab, Bb) {
Bb = Bb || {};
var Cb = Bb.novoId || ya("c3v"), Db = [], Eb = h(Ab && Ab.eixos), Fb = f(Bb.y, 0);
h(Ab && Ab.cotas3d).forEach(function (Pb) { if (/^vista/.test(l(Pb.auto))) Db.push({ op: "apagar", id: Pb.id }); });
var Gb = Db.length;
if (Eb.length >= 2) {
var Hb = za(Ab, Eb.map(function (Pb) { return Pb.id; }), { y: Fb, afast: 1.2, novoId: Cb });
if (Hb.ok) Hb.ops.forEach(function (Pb) { Pb.auto = "vista" + (/total/.test(Pb.auto) ? "-total" : ""); Db.push(Pb); });
}
var Ib = J(Bb);
if (Ib.length >= 2) {
var Jb = [], Kb = [];
Eb.forEach(function (Pb) { Jb.push(f(Pb.x0, 0), f(Pb.x1, 0)); Kb.push(f(Pb.z0, 0), f(Pb.z1, 0)); });
h(Ab && Ab.caixas).forEach(function (Pb) { Jb.push(f(Pb.cx, 0)); Kb.push(f(Pb.cz, 0)); });
var Lb = Jb.length ? Math.min.apply(null, Jb) - 1.5 : 0, Mb = Kb.length ? Math.min.apply(null, Kb) - 1.5 : 0;
var Nb = Ib.map(function (Pb) { return { r: "nivel", nivel: Pb.id, x: j(Lb), y: j(Pb.y), z: j(Mb) }; });
var Ob = sa({ id: Cb(), k: "linear", refs: Nb, dir: { x: 0, y: 1, z: 0 }, lado: { x: -1, y: 0, z: 0 }, off: 0.6, auto: "vista-niveis", padrao: Bb.padrao });
if (Ob.ok) Db.push(Ob.op);
}
if (Db.length === Gb) return { ok: false, motivo: "Não há eixos nem níveis para cotar no 3D.", ops: [] };
return { ok: true, ops: Db };
}
var Ta = {
marca: "linear-ponto",
unidade: "m", casas: 2,
cadeia: { parciais: true, totais: true },
nasceCotado: true,
livre: { ligado: true },
planta: { ligado: true, alturaCorte: 1.2, distEdificacao: 0.3,
externas: { ligado: true, afast: 0.8, afastTotal: 1.4 },
internas: { ligado: true, larg: true, prof: true, areasExternas: true, minVao: 0.6, margem: 0.25 } },
corte: { ligado: true,
niveis: { ligado: false, afast: 2.6 },
cadeiaVertical: { ligado: true, afast: 1.0, afastTotal: 1.7 },
esquadrias: { ligado: true, afast: 0.45 },
cadeiaHorizontal: { ligado: true, afastMm: 12, afastTotalMm: 24, eixos: true },
peDireito: { ligado: true, minAltura: 1.5, folga: 0.35 } },
fachada: { ligado: true, faixaFrente: 0.6, vaosPrincipais: 2, vaos: true,
niveis: { ligado: false, afast: 2.6 },
cadeiaVertical: { ligado: true, afast: 1.0, afastTotal: 1.7 },
largura: { ligado: true, afastMm: 12, afastTotalMm: 24 } }
};
function Ua(Ab, Bb) {
var Cb = k(Ab);
(function Db(Eb, Fb) {
Object.keys(Fb || {}).forEach(function (Gb) {
if (Fb[Gb] && typeof Fb[Gb] === "object" && !Array.isArray(Fb[Gb]) && Eb[Gb] && typeof Eb[Gb] === "object") Db(Eb[Gb], Fb[Gb]); else Eb[Gb] = Fb[Gb];
});
})(Cb, Bb);
return Cb;
}
function Va(Ab) { return Ua(Ta, Ab && Ab.regras); }
function Wa(Ab, Bb, Cb) {
var Db = {}; Bb = Bb || Ta; Cb = Cb || 0;
if (!Ab || typeof Ab !== "object" || Array.isArray(Ab) || Cb > 4) return Db;
Object.keys(Bb).forEach(function (Eb) {
if (!Object.prototype.hasOwnProperty.call(Ab, Eb) || Eb === "marca") return;
var Fb = Bb[Eb], Gb = Ab[Eb];
if (Fb && typeof Fb === "object") { var Hb = Wa(Gb, Fb, Cb + 1); if (Object.keys(Hb).length) Db[Eb] = Hb; }
else if (typeof Fb === "boolean") { if (typeof Gb === "boolean") Db[Eb] = Gb; }
else if (Eb === "unidade") { if (Gb === "m" || Gb === "cm" || Gb === "mm") Db[Eb] = Gb; }
else if (Eb === "casas") { if (g(+Gb) && +Gb >= 0 && +Gb <= 4) Db[Eb] = Math.round(+Gb); }
else if (typeof Fb === "number") { if (Gb !== "" && Gb != null && g(+Gb) && +Gb >= 0 && +Gb <= 100) Db[Eb] = i(+Gb); }
});
return Db;
}
var Xa = { linear: 1, alinhada: 1, coordenada: 1 };
function Ya(Ab) { return Ab.cadeia.totais !== false ? "arq-ext-total" : "arq-ext"; }
function Za(Ab, Bb) {
var Cb = e(), Db = [], Eb = 0, Fb = 0;
h(Cb && Cb.itensDaVista ? Cb.itensDaVista(Ab, Bb) : []).forEach(function (Gb) {
if (!Gb || Gb.tipo !== "cota") return;
var Hb = l(Gb.auto);
if (/^vista|^arq/.test(Hb)) { Db.push({ op: "apagar", id: Gb.id }); Eb++; return; }
if ((Hb === "" || Hb === "selecao") && Xa[Gb.cota || "linear"]) { Db.push({ op: "apagar", id: Gb.id }); Fb++; }
});
return { ops: Db, auto: Eb, manuais: Fb };
}
function _a(Ab) {
var Bb = f(Ab.rotY, 0), Cb = f(Ab.comprimento, 0) / 2, Db = f(Ab.espessura, 0) / 2, Eb = f(Ab.cx, 0), Fb = f(Ab.cz, 0);
var Gb = [Math.cos(Bb), -Math.sin(Bb)], Hb = [Math.sin(Bb), Math.cos(Bb)];
return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (Ib) { return { x: Eb + Gb[0] * Cb * Ib[0] + Hb[0] * Db * Ib[1], z: Fb + Gb[1] * Cb * Ib[0] + Hb[1] * Db * Ib[1] }; });
}
function $a(Ab) {
var Bb = [], Cb = 0;
h(Ab && Ab.caixas).forEach(function (Db) {
if (!Db || Db.tipo !== "parede" || Db.id == null) return;
var Eb = f(Db.altura, 0), Fb = f(Db.comprimento, 0), Gb = f(Db.espessura, 0); if (!(Eb > 0 && Fb > 0 && Gb > 0)) return;
var Hb = f(Db.rotY, 0) / (Math.PI / 2), Ib = Math.abs(Hb - Math.round(Hb)) < 0.002;
var Jb = _a(Db), Kb = Jb.map(function (Nb) { return Nb.x; }), Lb = Jb.map(function (Nb) { return Nb.z; });
var Mb = { id: String(Db.id), pts: Jb, orto: Ib, base: f(Db.cy, 0) - Eb / 2, topo: f(Db.cy, 0) + Eb / 2,
minx: Math.min.apply(null, Kb), maxx: Math.max.apply(null, Kb), minz: Math.min.apply(null, Lb), maxz: Math.max.apply(null, Lb) };
if (!Ib) Cb++;
Bb.push(Mb);
});
return { lista: Bb, diag: Cb };
}
function ab(Ab, Bb) {
if (Array.isArray(Bb && Bb.ambientes)) return Bb.ambientes;
var Cb = b("BimAmbiente", "./bimambiente.js");
if (!Cb || !Cb.calcular || !h(Ab && Ab.ambientes).length) return [];
var Db = [];
try {
var Eb = (Bb && Bb.niveisObra) || J(Bb).map(function (Gb) { return { id: Gb.id, nome: Gb.nome, elevacao: Gb.y }; });
var Fb = Cb.calcular(Ab, { regra: "face", niveis: Eb });
h(Ab.ambientes).forEach(function (Gb) {
var Hb = Fb && Fb.porId ? Fb.porId[Gb.id] : null;
if (!Hb || Hb.estado !== "delimitado" || !Hb.contorno || Hb.contorno.length < 3) return;
Db.push({ nome: Gb.nome || ("Ambiente " + (Db.length + 1)), pts: Hb.contorno, base: Hb.base, topo: Hb.topo, externo: Gb.departamento === "Áreas externas", ponto: Gb.ponto || null });
});
} catch (Gb) { return []; }
return Db;
}
function bb(Ab, Bb, Cb, Db, Eb, Fb, Gb, Hb, Ib, Jb) {
var Kb = e(), Lb = Kb.opCota({ id: Db(), vista: Cb, cota: "linear", orient: Fb, refs: Eb, off: 0.6, tipoCota: Ib.marca, auto: Hb });
if (!Lb.ok) return null;
if (Ib.unidade === "cm" || Ib.unidade === "mm") { Lb.op.unidade = Ib.unidade; Lb.op.casas = 0; }
else if (Ib.unidade === "m" && g(+Ib.casas) && +Ib.casas !== 2) Lb.op.casas = Math.max(0, Math.min(4, Math.round(+Ib.casas)));
Lb.op.off = Kb.offsetPara(Ab, Lb.op, Gb, { corte: Bb && Bb.tipo === "corte", proj: Bb, niveis: Jb && Jb.niveis });
return Lb.op;
}
function cb(Ab, Bb, Cb, Db) {
var Eb = P(Ab, Cb, Db);
return Eb ? Ca(Ab, Eb, Bb) : null;
}
function db(Ab, Bb) { var Cb = Aa(Ab), Db = Cb.p(Bb); return { x: j(Db[0]), y: j(Db[1]) }; }
function eb(Ab, Bb, Cb, Db, Eb, Fb) {
var Gb = null;
Ab.forEach(function (Hb) {
if (!Hb.orto) return;
var Ib = Bb === "x" ? Hb.minx : Hb.minz, Jb = Bb === "x" ? Hb.maxx : Hb.maxz, Kb = Bb === "x" ? Hb.minz : Hb.minx, Lb = Bb === "x" ? Hb.maxz : Hb.maxx;
var Mb = Math.min(Math.abs(Ib - Cb), Math.abs(Jb - Cb)); if (Mb > Fb) return;
var Nb = Db >= Kb - 0.05 && Db <= Lb + 0.05; if (Eb && !Nb) return;
var Ob = Math.max(Kb, Math.min(Lb, Db)), Pb = Math.abs(Ob - Db);
if (!Gb || Mb < Gb.d - 1e-6 || (Math.abs(Mb - Gb.d) <= 1e-6 && Pb < Gb.dd)) {
var Qb = Math.abs(Ib - Cb) <= Math.abs(Jb - Cb) ? Ib : Jb;
Gb = { p: Hb, d: Mb, dd: Pb, P: Bb === "x" ? [Qb, Ob] : [Ob, Qb] };
}
});
return Gb;
}
function fb(Ab, Bb, Cb, Db) {
Db = Db || {};
var Eb = e(), Fb = b("BimPlanta", "./bimplanta.js");
if (!Eb) return { ok: false, motivo: "A anotação 2D não carregou." };
if (!Fb) return { ok: false, motivo: "O motor da planta (js/bimplanta.js) não carregou." };
if (!Cb || Cb.tipo !== "planta") return { ok: false, motivo: "Esta vista não é uma planta." };
var Gb = Va(Db), Hb = Gb.planta;
if (!Hb.ligado) return { ok: false, motivo: "As cotas automáticas de planta estão desligadas nas regras." };
var Ib = g(+Db.yCorte) ? +Db.yCorte : f(Db.nivelY, 0) + Hb.alturaCorte;
var Jb = $a(Ab), Kb = Jb.lista.filter(function (ac) { return ac.orto && ac.base < Ib && ac.topo > Ib; });
var Lb = ab(Ab, Db).filter(function (ac) { return !(g(ac.base) && g(ac.topo)) || (ac.base - 0.01 <= Ib && Ib <= ac.topo + 0.01); });
var Mb = Lb.filter(function (ac) { return !ac.externo; });
var Nb = 0, Ob = Kb;
if (Mb.length) { var Pb = Fb.paredesDaEdificacao(Kb, Mb, Hb.distEdificacao); Ob = Pb.paredes; Nb = Pb.fora; }
var Qb = Za(Ab, Bb), Rb = Qb.ops.slice(), Sb = Db.novoId || ya("n7a"), Tb = Aa(Cb);
var Ub = { ext: 0, int: 0 }, Vb = 0, Wb = [];
if (!Ob.length) Wb.push("sem parede cortada a " + Z(Ib, 2) + " m");
var Xb = Fb.ladosPlanta(Ob);
function Yb(ac, bc, cc, dc) {
var ec = eb(Ob, ac, bc, cc, dc, 0.03);
if (ec) { var fc = ac === "x" ? [ec.P[0], Ib, ec.P[1]] : [ec.P[0], Ib, ec.P[1]]; var gc = cb(Ab, Cb, ec.p.id, fc); if (gc) return gc; }
Vb++;
return db(Cb, ac === "x" ? [bc, Ib, cc] : [cc, Ib, bc]);
}
if (Hb.externas.ligado && Ob.length) {
["topo", "base", "esq", "dir"].forEach(function (ac) {
var bc = Xb[ac]; if (!bc) return;
var cc = ac === "topo" || ac === "base", dc = Xb.faces[ac], ec = (ac === "topo" || ac === "esq") ? -1 : 1;
var fc = sb(bc.ticks, Db), gc = (fc[0] + fc[fc.length - 1]) / 2;
var hc = fc.map(function (jc) { return cc ? Yb("x", jc, dc, false) : Yb("z", jc, dc, false); });
function ic(jc, kc, lc) {
var mc = cc ? [gc, dc + ec * kc] : [dc + ec * kc, gc];
var nc = bb(Ab, Cb, Bb, Sb, jc, cc ? "h" : "v", mc, lc, Gb, Db); if (nc) { Rb.push(nc); Ub.ext++; }
}
if (hc.length >= 3) { if (Gb.cadeia.parciais !== false) ic(hc, Hb.externas.afast, "arq-ext"); if (Gb.cadeia.totais !== false) ic([hc[0], hc[hc.length - 1]], Hb.externas.afastTotal, "arq-ext-total"); }
else if (Gb.cadeia.parciais !== false || Gb.cadeia.totais !== false) ic(hc, Hb.externas.afast, Ya(Gb));
});
}
var Zb = { pulados: 0, semLugar: 0 };
var _b = Hb.internas.areasExternas === false ? Mb : Lb;
if (Hb.internas.ligado && _b.length) {
var $b = Fb.cotasInternas(_b, { obstaculos: h(Db.obstaculos).concat(h(Db.geometria)), margem: Hb.internas.margem, minVao: Hb.internas.minVao });
Zb.pulados = $b.pulados; Zb.semLugar = $b.semLugar;
$b.cotas.forEach(function (ac) {
if ((ac.tipo === "larg" && Hb.internas.larg === false) || (ac.tipo === "prof" && Hb.internas.prof === false)) return;
var bc = ac.tipo === "larg", cc = bc ? "x" : "z";
var dc = [Yb(cc, ac.a, ac.fixo, true), Yb(cc, ac.b, ac.fixo, true)];
var ec = bc ? [(ac.a + ac.b) / 2, ac.fixo] : [ac.fixo, (ac.a + ac.b) / 2];
var fc = bb(Ab, Cb, Bb, Sb, dc, bc ? "h" : "v", ec, "arq-int", Gb, Db); if (fc) { Rb.push(fc); Ub.int++; }
});
} else if (Hb.internas.ligado) Wb.push("sem ambientes delimitados: sem cota interna");
if (!Rb.length) return { ok: false, motivo: "Nada a cotar nesta planta.", ops: [] };
return { ok: true, ops: Rb, resumo: { tipo: "planta", apagadas: { auto: Qb.auto, manuais: Qb.manuais }, criadas: { ext: Ub.ext, int: Ub.int, niv: 0 },
pulados: Zb.pulados + Zb.semLugar, soltas: Vb, foraEdificacao: Nb, diagonais: Jb.diag, declarado: Wb } };
}
function gb(Ab, Bb, Cb) {
var Db = Cb[0] - Bb[0], Eb = Cb[1] - Bb[1], Fb = Math.sqrt(Db * Db + Eb * Eb); if (!(Fb > 1e-9)) return [];
var Gb = [Db / Fb, Eb / Fb], Hb = [Gb[1], -Gb[0]], Ib = [], Jb, Kb = Ab.length;
function Lb(Ub) { return (Ub.x - Bb[0]) * Hb[0] + (Ub.z - Bb[1]) * Hb[1] - 1e-7; }
for (Jb = 0; Jb < Kb; Jb++) {
var Mb = Ab[Jb], Nb = Ab[(Jb + 1) % Kb], Ob = Lb(Mb), Pb = Lb(Nb);
if ((Ob > 0) !== (Pb > 0)) { var Qb = Ob / (Ob - Pb); Ib.push(((Mb.x + (Nb.x - Mb.x) * Qb) - Bb[0]) * Gb[0] + ((Mb.z + (Nb.z - Mb.z) * Qb) - Bb[1]) * Gb[1]); }
}
Ib.sort(function (Ub, Vb) { return Ub - Vb; });
var Rb = [];
for (Jb = 0; Jb + 1 < Ib.length; Jb += 2) { var Sb = Math.max(0, Ib[Jb]), Tb = Math.min(Fb, Ib[Jb + 1]); if (Tb - Sb > 1e-3) Rb.push([Sb, Tb]); }
return Rb;
}
function hb(Ab, Bb) {
var Cb = Ab.slice().sort(function (Eb, Fb) { return Eb - Fb; }), Db = [];
Cb.forEach(function (Eb) { if (!Db.length || Eb - Db[Db.length - 1] > Bb) Db.push(Eb); });
return Db;
}
function ib(Ab, Bb) { for (var Cb = 0; Cb < Ab.length; Cb++) if (Math.abs(Ab[Cb].y - Bb) < 0.015) return Ab[Cb]; return null; }
function jb(Ab, Bb, Cb) { var Db = ib(Ab, Cb); return Db ? { r: "nivelc", nivel: Db.id, x: j(Bb), y: j(-Db.y) } : { x: j(Bb), y: j(-Cb) }; }
function kb(Ab, Bb) { if (Ab.length !== Bb.length) return false; for (var Cb = 0; Cb < Ab.length; Cb++) if (Math.abs(Ab[Cb] - Bb[Cb]) > 0.02) return false; return true; }
function lb(Ab, Bb, Cb, Db, Eb, Fb) {
var Gb = Aa(Bb), Hb = [Gb.ax, Gb.az], Ib = [Bb.bx, Bb.bz], Jb = Math.sqrt(Math.pow(Ib[0] - Hb[0], 2) + Math.pow(Ib[1] - Hb[1], 2)) || 1;
var Kb = [(Ib[0] - Hb[0]) / Jb, (Ib[1] - Hb[1]) / Jb];
var Lb = [-Gb.nz, Gb.nx], Mb = (Lb[0] * Kb[0] + Lb[1] * Kb[1]) >= 0 ? 1 : -1, Nb = Mb > 0 ? 0 : -Jb, Ob = Mb > 0 ? Jb : 0;
function Pb(Zb) { return Mb > 0 ? Zb : [-Zb[1], -Zb[0]]; }
var Qb = { paredes: [], lajes: [], cobs: [], vaos: [], diag: 0, A: Hb, d: Lb, n: [Gb.nx, Gb.nz], L: Jb, sg: Mb, lo: Nb, hi: Ob };
function Rb(Zb) { return (Zb.x - Hb[0]) * Gb.nx + (Zb.z - Hb[1]) * Gb.nz; }
function Sb(Zb) { return (Zb.x - Hb[0]) * Lb[0] + (Zb.z - Hb[1]) * Lb[1]; }
var Tb = $a(Ab); Qb.diag = Tb.diag;
var Ub = b("BimPlanta", "./bimplanta.js"), Vb = Tb.lista.filter(function (Zb) { return Zb.orto; });
Qb.foraEdificacao = 0;
if (Ub && h(Fb).length) { var Wb = Ub.paredesDaEdificacao(Vb, Fb, Db.planta.distEdificacao); Vb = Wb.paredes; Qb.foraEdificacao = Wb.fora; }
Vb.forEach(function (Zb) {
if (!Zb.orto) return;
if (!Cb) {
gb(Zb.pts, Hb, Ib).map(Pb).forEach(function (bc) { Qb.paredes.push({ id: Zb.id, s0: bc[0], s1: bc[1], base: Zb.base, topo: Zb.topo, p: Zb }); });
} else {
var _b = Zb.pts.map(Sb), $b = Zb.pts.map(Rb), ac = { x: (Zb.minx + Zb.maxx) / 2, z: (Zb.minz + Zb.maxz) / 2 };
if (!Gb.visivel([ac.x, 0, ac.z])) return;
Qb.paredes.push({ id: Zb.id, s0: Math.max(Nb, Math.min.apply(null, _b)), s1: Math.min(Ob, Math.max.apply(null, _b)), base: Zb.base, topo: Zb.topo, prof: Math.min.apply(null, $b), p: Zb });
}
});
if (Cb && Qb.paredes.length) {
var Xb = Math.min.apply(null, Qb.paredes.map(function (Zb) { return Zb.prof; }));
Qb.paredes = Qb.paredes.filter(function (Zb) { return Zb.prof <= Xb + Db.fachada.faixaFrente && Zb.s1 - Zb.s0 > 1e-3; });
}
var Yb = null;
h(Eb).forEach(function (Zb) { if (Yb == null && Qb.paredes.some(function (_b) { return _b.base <= Zb.y + 0.05 && _b.topo > Zb.y + 0.2; })) Yb = Zb.y; });
if (Yb == null && Qb.paredes.length) Yb = Math.min.apply(null, Qb.paredes.map(function (Zb) { return Zb.base; }));
Qb.pisoMin = Yb;
if (Yb != null) {
Qb.paredes = Qb.paredes.filter(function (Zb) { return Zb.topo > Yb + 0.05; }).map(function (Zb) { var _b = {}; Object.keys(Zb).forEach(function ($b) { _b[$b] = Zb[$b]; }); if (_b.base < Yb) _b.base = Yb; return _b; });
}
h(Ab && Ab.caixas).forEach(function (Zb) {
if (!Zb || Zb.tipo !== "laje") return;
var _b = f(Zb.altura, 0); if (!(_b > 0)) return;
var $b = Array.isArray(Zb.contorno) && Zb.contorno.length >= 3 ? Zb.contorno.map(function (dc) { return { x: f(dc.x, 0), z: f(dc.z, 0) }; }) : (f(Zb.comprimento, 0) > 0 && f(Zb.espessura, 0) > 0 ? _a(Zb) : null);
if (!$b) return;
var ac = Cb ? ($b.some(function (dc) { return Gb.visivel([dc.x, 0, dc.z]); }) ? [[Math.max(Nb, Math.min.apply(null, $b.map(Sb))), Math.min(Ob, Math.max.apply(null, $b.map(Sb)))]] : []) : gb($b, Hb, Ib).map(Pb);
var bc = f(Zb.cy, 0) - _b / 2, cc = f(Zb.cy, 0) + _b / 2;
if (Yb != null && cc <= Yb + 0.02) return;
ac.forEach(function (dc) { Qb.lajes.push({ id: String(Zb.id), s0: dc[0], s1: dc[1], yb: Yb != null ? Math.max(bc, Yb) : bc, yt: cc }); });
});
h(Ab && Ab.coberturas).forEach(function (Zb) {
if (!Zb || Zb.id == null || !g(+Zb.x0) || !g(+Zb.z0) || !g(+Zb.x1) || !g(+Zb.z1)) return;
var _b = g(+Zb.cumeeira) ? +Zb.cumeeira : (g(+Zb.base) ? +Zb.base : null); if (_b == null) return;
var $b = [{ x: +Zb.x0, z: +Zb.z0 }, { x: +Zb.x1, z: +Zb.z0 }, { x: +Zb.x1, z: +Zb.z1 }, { x: +Zb.x0, z: +Zb.z1 }];
var ac = Cb ? ($b.some(function (bc) { return Gb.visivel([bc.x, 0, bc.z]); }) ? [[Math.max(Nb, Math.min.apply(null, $b.map(Sb))), Math.min(Ob, Math.max.apply(null, $b.map(Sb)))]] : []) : gb($b, Hb, Ib).map(Pb);
ac.forEach(function (bc) { Qb.cobs.push({ id: String(Zb.id), s0: bc[0], s1: bc[1], base: g(+Zb.base) ? +Zb.base : _b, topo: _b }); });
});
h(Ab && Ab.familias).forEach(function (Zb) {
if (!Zb || !Zb.host) return;
var _b = A({ k: "familia", o: Zb }); if (!_b || !_b.vao) return;
var $b = Qb.paredes.filter(function (jc) { return jc.id === String(Zb.host.id); }); if (!$b.length) return;
var ac = { x: _b.vao.c0[0], z: _b.vao.c0[2] }, bc = { x: _b.vao.c1[0], z: _b.vao.c1[2] };
if (Cb) {
var cc = Sb(ac), dc = Sb(bc);
Qb.vaos.push({ id: String(Zb.id), s0: Math.min(cc, dc), s1: Math.max(cc, dc), y0: _b.vao.y0, y1: _b.vao.y1, host: $b[0] });
} else {
var ec = (Ib[0] - Hb[0]) * (bc.z - ac.z) - (Ib[1] - Hb[1]) * (bc.x - ac.x); if (Math.abs(ec) < 1e-9) return;
var fc = ((ac.x - Hb[0]) * (bc.z - ac.z) - (ac.z - Hb[1]) * (bc.x - ac.x)) / ec, gc = ((ac.x - Hb[0]) * (Ib[1] - Hb[1]) - (ac.z - Hb[1]) * (Ib[0] - Hb[0])) / ec;
if (gc < 0 || gc > 1 || fc < 0 || fc > 1) return;
var hc = Mb * fc * Jb, ic = $b.filter(function (jc) { return hc >= jc.s0 - 0.02 && hc <= jc.s1 + 0.02; })[0]; if (!ic) return;
Qb.vaos.push({ id: String(Zb.id), s0: ic.s0, s1: ic.s1, y0: _b.vao.y0, y1: _b.vao.y1, host: ic });
}
});
return Qb;
}
function mb(Ab, Bb, Cb, Db, Eb, Fb) {
if (!Fb) return Bb[0];
var Gb = null;
Bb.forEach(function (Hb) {
var Ib = Ab.sobreposicao(-Db, -Cb, "x", Hb, Eb);
if (!Gb || Ib < Gb.so - 1e-6) Gb = { c: Hb, so: Ib };
});
return Gb ? Gb.c : Bb[0];
}
function nb(Ab, Bb, Cb) {
var Db = e(), Eb = h(Cb && Cb.obstaculos).slice();
h(Db && Db.itensDaVista ? Db.itensDaVista(Ab, Bb) : []).forEach(function (Fb) {
if (!Fb || (Fb.tipo !== "texto" && Fb.tipo !== "notaChave") || !g(+Fb.x) || !g(+Fb.y)) return;
var Gb = Math.max(0.6, 0.11 * l(Fb.texto).length);
Eb.push({ minx: +Fb.x - Gb / 2, maxx: +Fb.x + Gb / 2, minz: +Fb.y - 0.3, maxz: +Fb.y + 0.05 });
});
return Eb;
}
function ob(Ab, Bb, Cb, Db, Eb, Fb, Gb) {
if (!Fb || !h(Eb).length) return Bb;
var Hb = { y: Bb, so: Infinity }, Ib = Math.max(0.03, qb(1.5, Gb));
for (var Jb = 0; Jb <= 30; Jb++) {
var Kb = Bb + Jb * Ib, Lb = Ab.sobreposicao(Cb, Db, "z", Kb, Eb);
if (Lb < Hb.so - 1e-6) Hb = { y: Kb, so: Lb };
if (Lb <= 0.02) break;
}
return Hb.y;
}
function pb(Ab, Bb, Cb, Db, Eb, Fb, Gb, Hb) {
if (!Hb || !h(Gb).length) return Bb + Cb * Db;
var Ib = []; for (var Jb = 0; Jb <= 14; Jb++) Ib.push(Bb + Cb * (Db + Jb * 0.12));
return mb(Ab, Ib, Eb, Fb, Gb, true);
}
function qb(Ab, Bb) { return f(Ab, 0) * f(Bb && Bb.escala, 50) / 1000; }
function rb(Ab, Bb) {
var Cb = Math.max(0.01, qb(2.6, Bb)), Db = Ab.length, Eb = Db ? [0] : [];
for (var Fb = 1; Fb < Db; Fb++) {
var Gb = Ab[Fb] - Ab[Eb[Eb.length - 1]];
if (Gb >= Cb || Fb === Db - 1) { if (Gb < Cb && Eb.length > 1) Eb.pop(); Eb.push(Fb); }
}
return Eb;
}
function sb(Ab, Bb) { return rb(Ab, Bb).map(function (Cb) { return Ab[Cb]; }); }
function tb(Ab, Bb, Cb) { var Db = rb(Ab, Cb); return { vals: Db.map(function (Eb) { return Ab[Eb]; }), refs: Db.map(function (Eb) { return Bb[Eb]; }) }; }
function ub(Ab, Bb) { return { tipo: Ab, apagadas: { auto: Bb.auto, manuais: Bb.manuais }, criadas: { ext: 0, int: 0, niv: 0 }, pulados: 0, declarado: [] }; }
function vb(Ab, Bb, Cb, Db) {
Db = Db || {};
var Eb = e(), Fb = b("BimPlanta", "./bimplanta.js");
if (!Eb || !Fb) return { ok: false, motivo: "O motor de cotas não carregou." };
if (!Cb || Cb.tipo !== "corte") return { ok: false, motivo: "Esta vista não é um corte." };
var Gb = Va(Db), Hb = Gb.corte, Ib = Gb.livre.ligado !== false;
if (!Hb.ligado) return { ok: false, motivo: "As cotas automáticas de corte estão desligadas nas regras." };
var Jb = Za(Ab, Bb), Kb = Jb.ops.slice(), Lb = Db.novoId || ya("n7k"), Mb = ub("corte", Jb), Nb = Mb.declarado;
var Ob = J(Db), Pb = ab(Ab, Db).filter(function (pc) { return !pc.externo; }), Qb = lb(Ab, Cb, false, Gb, Ob, Pb), Rb = Aa(Cb);
if (!Qb.paredes.length) {
if (!Kb.length) return { ok: false, motivo: "O corte não atravessa parede.", ops: [] };
Nb.push("o corte não atravessa parede: só as cotas antigas saíram"); return { ok: true, ops: Kb, resumo: Mb };
}
var Sb = Math.min.apply(null, Qb.paredes.map(function (pc) { return pc.s0; })), Tb = Math.max.apply(null, Qb.paredes.map(function (pc) { return pc.s1; }));
var Ub = Math.max.apply(null, Qb.paredes.map(function (pc) { return pc.topo; }));
Qb.lajes.forEach(function (pc) { if (pc.yt > Ub) Ub = pc.yt; }); Qb.cobs.forEach(function (pc) { if (pc.topo > Ub) Ub = pc.topo; });
var Vb = [];
function Wb(pc, qc, rc, sc) { Vb.push({ minx: pc, maxx: qc, minz: -sc, maxz: -rc }); }
Qb.vaos.forEach(function (pc) { Wb(pc.s0, pc.s1, pc.y0, pc.y1); });
nb(Ab, Bb, Db).forEach(function (pc) { Vb.push(pc); });
h(Db.geometria).forEach(function (pc) { Vb.push(pc); });
var Xb = Ob.filter(function (pc) { return Qb.paredes.some(function (qc) { return qc.base <= pc.y + 0.05 && qc.topo > pc.y + 0.2; }); });
function Yb(pc, qc, rc) { return rc === "esq" ? pc <= Sb + 0.6 : qc >= Tb - 0.6; }
if (Hb.niveis.ligado) {
if (!Ob.length) Nb.push("sem níveis no projeto: sem símbolo de nível");
var Zb = Sb - Hb.niveis.afast;
Xb.forEach(function (pc) {
var qc = Eb.opCota({ id: Lb(), vista: Bb, cota: "elevacao", refs: [{ r: "nivelc", nivel: pc.id, x: j(Zb), y: j(-pc.y) }], lx: j(Zb + 0.25), ly: j(-pc.y - 0.45), prefixo: pc.nome + " ", tipoCota: "elevacao", auto: "arq-niv" });
if (qc.ok) { Kb.push(qc.op); Mb.criadas.niv++; }
});
}
if (Hb.cadeiaVertical.ligado) {
var _b = function (pc) {
var qc = Qb.paredes.filter(function (sc) { return pc === "esq" ? sc.s0 <= Sb + 0.05 : sc.s1 >= Tb - 0.05; });
var rc = [];
Xb.forEach(function (sc) { if (qc.some(function (tc) { return tc.base <= sc.y + 0.05 && tc.topo > sc.y + 0.2; })) rc.push(sc.y); });
Qb.lajes.forEach(function (sc) { if (Yb(sc.s0, sc.s1, pc)) { rc.push(sc.yb, sc.yt); } });
rc.push(Math.max.apply(null, qc.map(function (sc) { return sc.topo; })));
Qb.cobs.forEach(function (sc) { if (Yb(sc.s0, sc.s1, pc)) rc.push(sc.base, sc.topo); });
return hb(rc, 0.02);
};
var $b = { esq: _b("esq"), dir: _b("dir") }, ac = kb($b.esq, $b.dir) ? ["esq"] : ["esq", "dir"];
ac.forEach(function (pc) {
var qc = sb($b[pc], Db), rc = pc === "esq" ? -1 : 1, sc = pc === "esq" ? Sb : Tb;
if (qc.length < 2) { Nb.push("lado " + (pc === "esq" ? "esquerdo" : "direito") + ": sem altura suficiente para a cadeia vertical"); return; }
var tc = qc.map(function (Ac) { return jb(Ob, sc, Ac); }), uc = (qc[0] + qc[qc.length - 1]) / 2;
var vc = pb(Fb, sc, rc, Hb.cadeiaVertical.afast, qc[0], qc[qc.length - 1], Vb, Ib), wc = Hb.cadeiaVertical.afastTotal - Hb.cadeiaVertical.afast;
if (qc.length >= 3) {
if (Gb.cadeia.parciais !== false) { var xc = bb(Ab, Cb, Bb, Lb, tc, "v", [vc, -uc], "arq-ext", Gb, Db); if (xc) { Kb.push(xc); Mb.criadas.ext++; } }
if (Gb.cadeia.totais !== false) { var yc = bb(Ab, Cb, Bb, Lb, [tc[0], tc[tc.length - 1]], "v", [vc + rc * wc, -uc], "arq-ext-total", Gb, Db); if (yc) { Kb.push(yc); Mb.criadas.ext++; } }
} else if (Gb.cadeia.parciais !== false || Gb.cadeia.totais !== false) { var zc = bb(Ab, Cb, Bb, Lb, tc, "v", [vc, -uc], Ya(Gb), Gb, Db); if (zc) { Kb.push(zc); Mb.criadas.ext++; } }
});
if (!Qb.lajes.length && !Qb.cobs.length) Nb.push("o corte não corta laje nem cobertura: a cadeia vertical tem só piso e topo de parede");
}
if (Hb.cadeiaHorizontal.ligado) {
var bc = -Qb.pisoMin + qb(Hb.cadeiaHorizontal.afastMm, Db), cc = -Qb.pisoMin + qb(Hb.cadeiaHorizontal.afastTotalMm, Db), dc = null, ec = null;
var fc = h(Ab && Ab.eixos).map(function (pc) { var qc = Rb.eixo(pc); return qc == null ? null : { e: pc, x: qc }; }).filter(Boolean).sort(function (pc, qc) { return pc.x - qc.x; });
if (fc.length >= 2 && Hb.cadeiaHorizontal.eixos !== false) { ec = fc.map(function (pc) { return pc.x; }); dc = fc.map(function (pc) { return { el: pc.e.id, r: "p3", k: "eixo", x: j(pc.x), y: j(-Qb.pisoMin) }; }); }
else {
ec = Fb._weld(Qb.paredes.reduce(function (pc, qc) { pc.push(qc.s0, qc.s1); return pc; }, []), 0.012);
dc = ec.map(function (pc) {
var qc = Qb.paredes.filter(function (uc) { return Math.abs(uc.s0 - pc) < 0.03 || Math.abs(uc.s1 - pc) < 0.03; })[0], rc = qc ? (qc.base + qc.topo) / 2 : 0;
var sc = [Qb.A[0] + Qb.d[0] * pc, rc, Qb.A[1] + Qb.d[1] * pc], tc = qc ? cb(Ab, Cb, qc.id, sc) : null;
return tc || { x: j(pc), y: j(-rc) };
});
}
var gc = tb(ec, dc, Db); ec = gc.vals; dc = gc.refs;
if (ec.length >= 2) {
var hc = (ec[0] + ec[ec.length - 1]) / 2, ic = cc - bc;
bc = ob(Fb, bc, ec[0], ec[ec.length - 1], Vb, Ib, Db); cc = bc + ic;
if (ec.length >= 3) {
if (Gb.cadeia.parciais !== false) { var jc = bb(Ab, Cb, Bb, Lb, dc, "h", [hc, bc], "arq-ext", Gb, Db); if (jc) { Kb.push(jc); Mb.criadas.ext++; } }
if (Gb.cadeia.totais !== false) { var kc = bb(Ab, Cb, Bb, Lb, [dc[0], dc[dc.length - 1]], "h", [hc, cc], "arq-ext-total", Gb, Db); if (kc) { Kb.push(kc); Mb.criadas.ext++; } }
} else if (Gb.cadeia.parciais !== false || Gb.cadeia.totais !== false) { var lc = bb(Ab, Cb, Bb, Lb, dc, "h", [hc, bc], Ya(Gb), Gb, Db); if (lc) { Kb.push(lc); Mb.criadas.ext++; } }
}
}
var mc = [];
Pb.forEach(function (pc) {
if (!pc || !pc.pts || pc.pts.length < 3) return;
gb(pc.pts.map(function (qc) { return { x: qc.x, z: qc.z }; }), Qb.A, [Cb.bx, Cb.bz]).map(function (qc) { return Qb.sg > 0 ? qc : [-qc[1], -qc[0]]; }).forEach(function (qc) { mc.push({ a: pc, s0: qc[0], s1: qc[1] }); });
});
function nc(pc, qc) {
var rc = null;
Qb.lajes.forEach(function (sc) { if (pc >= sc.s0 - 0.02 && pc <= sc.s1 + 0.02 && sc.yb >= qc - 0.01 && (!rc || sc.yb < rc.yb)) rc = sc; });
return rc;
}
if (Hb.esquadrias.ligado) {
var oc = {};
Qb.vaos.forEach(function (pc) {
var qc = pc.host, rc = qc.id + ":" + Math.round(qc.s0 * 100); if (oc[rc]) return; oc[rc] = 1;
var sc = nc((qc.s0 + qc.s1) / 2, pc.y1), tc = sc ? sc.yb : qc.topo;
var uc = sb(hb([qc.base, pc.y0, pc.y1, tc], 0.02), Db); if (uc.length < 3) { Nb.push("vão " + pc.id + ": sem altura para peitoril, vão e verga"); return; }
var vc = mc.filter(function (Dc) { return Math.abs(Dc.s1 - qc.s0) < 0.05 || Math.abs(Dc.s0 - qc.s1) < 0.05; })[0];
var wc = vc ? Math.abs(vc.s1 - qc.s0) < 0.05 : ((qc.s0 + qc.s1) / 2) > (Sb + Tb) / 2;
var xc = wc ? -1 : 1, yc = wc ? qc.s0 : qc.s1, zc = [];
for (var Ac = 0; Ac < 8; Ac++) zc.push(yc + xc * (Hb.esquadrias.afast + Ac * 0.1));
var Bc = mb(Fb, zc, uc[0], uc[uc.length - 1], Vb, Ib);
var Cc = bb(Ab, Cb, Bb, Lb, uc.map(function (Dc) { return jb(Ob, yc, Dc); }), "v", [Bc, -(uc[0] + uc[uc.length - 1]) / 2], "arq-int", Gb, Db);
if (Cc) { Kb.push(Cc); Mb.criadas.int++; Wb(Bc - 0.3, Bc + 0.1, uc[0], uc[uc.length - 1]); }
});
}
if (Hb.peDireito.ligado) {
if (!mc.length) Nb.push("sem ambientes no corte: sem pé-direito");
mc.forEach(function (pc) {
var qc = pc.a.nome || "ambiente", rc = (pc.s0 + pc.s1) / 2, sc = g(+pc.a.base) ? +pc.a.base : null;
if (sc == null) { var tc = Xb.filter(function (Ec) { return Ec.y <= (g(+pc.a.topo) ? +pc.a.topo : 1e9); }).pop(); sc = tc ? tc.y : null; }
if (sc == null) { Nb.push(qc + ": sem piso conhecido para o pé-direito"); return; }
var uc = null;
Qb.lajes.forEach(function (Ec) { if (rc >= Ec.s0 - 0.02 && rc <= Ec.s1 + 0.02 && Ec.yb >= sc + Hb.peDireito.minAltura && (!uc || Ec.yb < uc.yb)) uc = Ec; });
if (!uc) { Nb.push(qc + ": sem laje nem forro acima no corte, pé-direito não cotado"); return; }
var vc = pc.s0 + Hb.peDireito.folga, wc = pc.s1 - Hb.peDireito.folga;
if (wc < vc) { Nb.push(qc + ": ambiente estreito demais para a cota de pé-direito"); return; }
var xc = [], yc = (vc + wc) / 2;
for (var zc = 0; zc <= Math.ceil((wc - vc) / 0.1); zc++) { var Ac = yc + zc * 0.1, Bc = yc - zc * 0.1; if (Ac <= wc + 1e-9) xc.push(Ac); if (zc && Bc >= vc - 1e-9) xc.push(Bc); }
var Cc = mb(Fb, xc, sc, uc.yb, Vb, Ib);
var Dc = bb(Ab, Cb, Bb, Lb, [jb(Ob, Cc, sc), jb(Ob, Cc, uc.yb)], "v", [Cc, -(sc + uc.yb) / 2], "arq-int", Gb, Db);
if (Dc) { Kb.push(Dc); Mb.criadas.int++; Wb(Cc - 0.3, Cc + 0.1, sc, uc.yb); }
});
}
Mb.diagonais = Qb.diag; Mb.foraEdificacao = Qb.foraEdificacao;
return { ok: true, ops: Kb, resumo: Mb };
}
function wb(Ab, Bb, Cb, Db) {
Db = Db || {};
var Eb = e(), Fb = b("BimPlanta", "./bimplanta.js");
if (!Eb || !Fb) return { ok: false, motivo: "O motor de cotas não carregou." };
if (!Cb || Cb.tipo !== "corte") return { ok: false, motivo: "Esta vista não é uma fachada." };
var Gb = Va(Db), Hb = Gb.fachada;
if (!Hb.ligado) return { ok: false, motivo: "As cotas automáticas de fachada estão desligadas nas regras." };
var Ib = Za(Ab, Bb), Jb = Ib.ops.slice(), Kb = Db.novoId || ya("n7f"), Lb = ub("fachada", Ib), Mb = Lb.declarado;
var Nb = J(Db), Ob = ab(Ab, Db).filter(function (xc) { return !xc.externo; }), Pb = lb(Ab, Cb, true, Gb, Nb, Ob);
if (!Pb.paredes.length) {
if (!Jb.length) return { ok: false, motivo: "Não há parede à frente desta fachada.", ops: [] };
Mb.push("sem parede à frente da fachada: só as cotas antigas saíram"); return { ok: true, ops: Jb, resumo: Lb };
}
var Qb = Math.min.apply(null, Pb.paredes.map(function (xc) { return xc.s0; })), Rb = Math.max.apply(null, Pb.paredes.map(function (xc) { return xc.s1; }));
var Sb = nb(Ab, Bb, Db).concat(h(Db.geometria)), Tb = Gb.livre.ligado !== false;
var Ub = Pb.pisoMin, Vb = Math.max.apply(null, Pb.paredes.map(function (xc) { return xc.topo; }));
var Wb = null; Pb.cobs.forEach(function (xc) { if (xc.topo > Vb + 0.05 && (Wb == null || xc.topo > Wb)) Wb = xc.topo; });
var Xb = Pb.vaos;
var Yb = Nb.filter(function (xc) { return xc.y >= Ub - 0.01 && xc.y < Vb - 0.2; });
if (Hb.niveis.ligado) {
if (!Nb.length) Mb.push("sem níveis no projeto: sem símbolo de nível");
var Zb = Qb - Hb.niveis.afast;
Yb.forEach(function (xc) {
var yc = Eb.opCota({ id: Kb(), vista: Bb, cota: "elevacao", refs: [{ r: "nivelc", nivel: xc.id, x: j(Zb), y: j(-xc.y) }], lx: j(Zb + 0.25), ly: j(-xc.y - 0.45), prefixo: xc.nome + " ", tipoCota: "elevacao", auto: "arq-niv" });
if (yc.ok) { Jb.push(yc.op); Lb.criadas.niv++; }
});
}
if (Hb.cadeiaVertical.ligado) {
var _b = [Yb.length ? Yb[0].y : Ub, Vb];
if (Wb != null) _b.push(Wb); else if (!Pb.cobs.length) Mb.push("a fachada não tem cobertura no modelo: sem cota de cumeeira");
var $b = {};
Xb.forEach(function (xc) { var yc = Math.round(xc.y0 * 100) + ":" + Math.round(xc.y1 * 100); if (!$b[yc]) $b[yc] = { y0: xc.y0, y1: xc.y1, larg: 0 }; $b[yc].larg += xc.s1 - xc.s0; });
Object.keys($b).map(function (xc) { return $b[xc]; }).sort(function (xc, yc) { return yc.larg - xc.larg; }).slice(0, Hb.vaosPrincipais).forEach(function (xc) { _b.push(xc.y0, xc.y1); });
var ac = sb(hb(_b, 0.02), Db);
if (ac.length < 2) Mb.push("fachada sem altura para a cadeia vertical");
else {
var bc = ac.map(function (xc) { return jb(Nb, Qb, xc); }), cc = (ac[0] + ac[ac.length - 1]) / 2;
var dc = pb(Fb, Qb, -1, Hb.cadeiaVertical.afast, ac[0], ac[ac.length - 1], Sb, Tb), ec = Hb.cadeiaVertical.afastTotal - Hb.cadeiaVertical.afast;
if (ac.length >= 3) {
if (Gb.cadeia.parciais !== false) { var fc = bb(Ab, Cb, Bb, Kb, bc, "v", [dc, -cc], "arq-ext", Gb, Db); if (fc) { Jb.push(fc); Lb.criadas.ext++; } }
if (Gb.cadeia.totais !== false) { var gc = bb(Ab, Cb, Bb, Kb, [bc[0], bc[bc.length - 1]], "v", [dc - ec, -cc], "arq-ext-total", Gb, Db); if (gc) { Jb.push(gc); Lb.criadas.ext++; } }
} else if (Gb.cadeia.parciais !== false || Gb.cadeia.totais !== false) { var hc = bb(Ab, Cb, Bb, Kb, bc, "v", [dc, -cc], Ya(Gb), Gb, Db); if (hc) { Jb.push(hc); Lb.criadas.ext++; } }
}
}
if (Hb.largura.ligado) {
var ic = -Pb.pisoMin;
function refParede(xc) {
var yc = Pb.paredes.filter(function (Cc) { return Math.abs(Cc.s0 - xc) < 0.03 || Math.abs(Cc.s1 - xc) < 0.03; })[0], zc = yc ? (yc.base + yc.topo) / 2 : 0;
var Ac = [Pb.A[0] + Pb.d[0] * xc + Pb.n[0] * (yc ? yc.prof : 0), zc, Pb.A[1] + Pb.d[1] * xc + Pb.n[1] * (yc ? yc.prof : 0)], Bc = yc ? cb(Ab, Cb, yc.id, Ac) : null;
return Bc || { x: j(xc), y: j(-zc) };
}
var jc = refParede(Qb), kc = refParede(Rb), lc = (Qb + Rb) / 2, mc = false;
var nc = ob(Fb, ic + qb(Hb.largura.afastMm, Db), Qb, Rb, Sb, Tb, Db), oc = nc + qb(Hb.largura.afastTotalMm - Hb.largura.afastMm, Db);
if (Hb.vaos && Xb.length) {
var pc = Xb.slice().sort(function (xc, yc) { return xc.s0 - yc.s0; }), qc = Qb, rc = [jc], sc = 0;
pc.forEach(function (xc) {
if (xc.s0 < qc + 0.02) return;
var yc = Q(Ab, xc.id, "vao0"), zc = Q(Ab, xc.id, "vao1"); if (!yc || !zc) return;
rc.push(Ca(Ab, yc, Cb), Ca(Ab, zc, Cb)); qc = xc.s1; sc++;
});
if (sc) {
rc.push(kc);
rc = rc.filter(function (xc) { return xc && g(+xc.x); }).sort(function (xc, yc) { return xc.x - yc.x; });
var tc = tb(rc.map(function (xc) { return +xc.x; }), rc, Db); rc = tc.refs;
if (Gb.cadeia.parciais !== false) { var uc = bb(Ab, Cb, Bb, Kb, rc, "h", [lc, nc], "arq-ext", Gb, Db); if (uc) { Jb.push(uc); Lb.criadas.ext++; } }
if (Gb.cadeia.totais !== false) { var vc = bb(Ab, Cb, Bb, Kb, [jc, kc], "h", [lc, oc], "arq-ext-total", Gb, Db); if (vc) { Jb.push(vc); Lb.criadas.ext++; mc = true; } }
else mc = true;
} else Mb.push("fachada: vãos sem abertura no modelo, só a largura total");
}
if (!mc && (Gb.cadeia.parciais !== false || Gb.cadeia.totais !== false)) { var wc = bb(Ab, Cb, Bb, Kb, [jc, kc], "h", [lc, nc], Ya(Gb), Gb, Db); if (wc) { Jb.push(wc); Lb.criadas.ext++; } }
}
Lb.diagonais = Pb.diag;
return { ok: true, ops: Jb, resumo: Lb };
}
function xb(Ab, Bb) {
var Cb = e();
return h(Cb && Cb.itensDaVista ? Cb.itensDaVista(Ab, Bb) : []).some(function (Db) { return Db && Db.tipo === "cota" && /^arq/.test(l(Db.auto)); });
}
function yb(Ab, Bb, Cb, Db) {
var Eb = (Db && Db.tipoVista) || (Cb && Cb.tipo === "planta" ? "planta" : "corte");
if (Eb === "planta") return fb(Ab, Bb, Cb, Db);
if (Eb === "fachada") return wb(Ab, Bb, Cb, Db);
return vb(Ab, Bb, Cb, Db);
}
var zb = {
REFS: L, ROT_REF: M, PADROES: X, TIPOS3: da, CLASSE: U,
ehOp: function (Ab) { return !!ga[Ab]; },
indice: x, acharPeca: y, geom: A, ehMetal: z,
resolver: function (Ab, Bb, Cb) { return O(Ab, Bb, Cb); }, refDaFace: P, refPeca: Q,
candidatos: R, snap: W, niveis: J,
padraoDe: Y, formatoDe: aa, fmtComp: _, fmtNum: Z, fmtNivel: $, prefixoNivel: ca, textoValor: ba,
medir: fa, opCota3d: sa, valida: ma, aplicarOp: oa, fim: pa, registrar: ra,
estacao: ta, cadeias: wa, cotarSelecao: za, cotarSelecaoVista: Oa,
projetor: Aa, resolverP7: Ba, refParaP7: Ca, candidatosVista: Da, maisPerto: Fa,
fonteFamilias: function (Ab) { D = typeof Ab === "function" ? Ab : null; return true; }, aberturaDe: E, tracosVao: G,
candidatosDesenho: Ga, encaixeDesenho: Ma, linhaDesenho: Na, refDoDesenho: Ja, refLinhaDesenho: Ka, desprojetar: Ha, noSeg: Ea,
furacao: Pa, furacaoVista: Qa, cotarVista: Ra, cotarVista3d: Sa,
REGRAS_COTA_ARQ: Ta, regrasArq: Va, limparRegras: function (Ab) { return Wa(Ab); }, cotarPlantaArq: fb, cotarCorteArq: vb, cotarFachadaArq: wb, cotarVistaArq: yb, vistaTemCotasArq: xb, podarCadeia: rb,
itens: function (Ab) { return h(Ab && Ab.cotas3d); },
item: function (Ab, Bb) { return h(Ab && Ab.cotas3d).filter(function (Cb) { return String(Cb.id) === String(Bb); })[0] || null; }
};
ra(d());
a.BimCotas = zb;
if (typeof module !== "undefined" && module.exports) module.exports = zb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
