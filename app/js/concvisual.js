/*RA:745bb4694c64d87781fee304f29c0714:17fa5db8e043e2e8292bc91f60d9a7eb*/
(function (a) {
"use strict";
function b(Sa, Ta) { if (a[Sa]) return a[Sa]; if (typeof require === "function") { try { return require(Ta); } catch (Ua) { } } return null; }
function c(Sa) { return Array.isArray(Sa) ? Sa : []; }
function d(Sa, Ta) { var Ua = Number(Sa); return Sa != null && Sa !== "" && isFinite(Ua) ? Ua : Ta; }
function e(Sa, Ta) { if (Sa == null || !isFinite(Sa)) return "-"; return (Math.round(Sa * Math.pow(10, Ta)) / Math.pow(10, Ta)).toFixed(Ta).replace(".", ","); }
function f(Sa) { return String(Sa == null ? "" : Sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = { verde: "#2e9e4f", amarelo: "#e6b800", vermelho: "#d23c3c", cinza: "#8a8f98", pos: "#1f5fa8", neg: "#d23c3c", fantasma: "#9aa3ad" };
var h = { verde: 0.7, amarelo: 1 };
var i = 0.05;
var j = 0.12;
var k = 0.3;
var l = { N: "Esforço normal N", V: "Cortante V", M: "Momento fletor M" };
var m = { N: "kN", V: "kN", M: "kN·m" };
function n(Sa, Ta) { return Sa[0] * Ta[0] + Sa[1] * Ta[1] + Sa[2] * Ta[2]; }
function o(Sa, Ta) { return [Sa[0] - Ta[0], Sa[1] - Ta[1], Sa[2] - Ta[2]]; }
function p(Sa, Ta) { return [Sa[0] + Ta[0], Sa[1] + Ta[1], Sa[2] + Ta[2]]; }
function q(Sa, Ta) { return [Sa[0] * Ta, Sa[1] * Ta, Sa[2] * Ta]; }
function r(Sa) { return Math.sqrt(n(Sa, Sa)); }
function s(Sa, Ta) { return [Sa[1] * Ta[2] - Sa[2] * Ta[1], Sa[2] * Ta[0] - Sa[0] * Ta[2], Sa[0] * Ta[1] - Sa[1] * Ta[0]]; }
function t(Sa) { var Ta = r(Sa); return Ta > 0 ? q(Sa, 1 / Ta) : Sa; }
function u(Sa, Ta) { return [n(Sa[0], Ta), n(Sa[1], Ta), n(Sa[2], Ta)]; }
function v(Sa, Ta) { return [Sa[0][0] * Ta[0] + Sa[1][0] * Ta[1] + Sa[2][0] * Ta[2], Sa[0][1] * Ta[0] + Sa[1][1] * Ta[1] + Sa[2][1] * Ta[2], Sa[0][2] * Ta[0] + Sa[1][2] * Ta[1] + Sa[2][2] * Ta[2]]; }
function w(Sa) {
var Ta = Sa && Sa.motor && Sa.motor.an;
if (!Ta || Ta.ok === false || !Ta.modelo || !Ta.resultados) return null;
var Ua = Ta.modelo, Va = {}, Wa = [], Xa = 0;
c(Ua.nos).forEach(function (Za) { Va[Za.id] = [Za.x, Za.y, Za.z]; });
c(Ua.barras).forEach(function (Za) {
var _a = Va[Za.ni], $a = Va[Za.nj]; if (!_a || !$a) return;
var ab = o($a, _a), bb = r(ab); if (!(bb > 1e-9)) return;
var cb = q(ab, 1 / bb), db = Za.vy ? Za.vy.slice() : null;
if (!db || r(s(cb, t(db))) < 1e-3) db = Math.abs(cb[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
var eb = t(o(db, q(cb, n(db, cb)))), fb = s(cb, eb), gb = Za.pecaDim || {}, hb = String(Za.peca || Za.id);
var ib = (Ua.pecas && Ua.pecas.vigas && Ua.pecas.vigas[hb]) || (Ua.pecas && Ua.pecas.pilares && Ua.pecas.pilares[hb]) || {};
Wa.push({ id: String(Za.id), peca: hb, tipo: Za.tipo, marca: gb.marca || ib.marca || "", ni: Za.ni, nj: Za.nj, P: _a, Q: $a, L: bb, lam: [cb, eb, fb], b: d(gb.b, 0.15), h: d(gb.h, 0.3), bar: Za });
});
var Ya = Ua.pecas && Ua.pecas.vigas ? Ua.pecas.vigas : {};
Object.keys(Ya).forEach(function (Za) { Xa = Math.max(Xa, d(Ya[Za].L, 0)); });
if (!(Xa > 0)) Wa.forEach(function (Za) { Xa = Math.max(Xa, Za.L); });
return { an: Ta, m: Ua, nos: Va, barras: Wa, maiorVao: Xa };
}
var x = { "ELU": "ELU", "ELS-QP": "ELS quase permanente", "ELS-F": "ELS frequente" };
function y(Sa) {
var Ta = w(Sa); if (!Ta) return [];
return c(Ta.an.combinacoes).filter(function (Ua) { return Ta.an.resultados[Ua.id]; }).map(function (Ua) {
return { id: Ua.id, tipo: Ua.tipo, nome: Ua.nome, rotulo: (x[Ua.tipo] || Ua.tipo) + " — " + Ua.id + (Ua.nome ? " (" + Ua.nome + ")" : "") };
});
}
function z(Sa) {
var Ta = y(Sa), Ua = Ta.filter(function (Wa) { return Wa.tipo === "ELS-F"; })[0], Va = Ta.filter(function (Wa) { return Wa.tipo === "ELS-QP"; })[0];
return (Va || Ua || Ta[0] || {}).id || null;
}
function A(Sa, Ta) {
var Ua = y(Sa).filter(function (Xa) { return Xa.tipo === "ELU"; }), Va = null, Wa = -1;
Ua.forEach(function (Xa) { var Ya = R(Sa, Xa.id, Ta || "M", { semRotulos: true }); if (Ya.ok && Ya.maxAbs > Wa + 1e-12) { Wa = Ya.maxAbs; Va = Xa.id; } });
return Va || (Ua[0] && Ua[0].id) || (y(Sa)[0] || {}).id || null;
}
function B(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Xa / Sa, Za = Ya * Ya, _a = Za * Ya;
var $a = 1 - 3 * Za + 2 * _a, ab = Sa * (Ya - 2 * Za + _a), bb = 3 * Za - 2 * _a, cb = Sa * (-Za + _a);
return [Ta[0] * (1 - Ya) + Va[0] * Ya, $a * Ta[1] + ab * Ua[2] + bb * Va[1] + cb * Wa[2], $a * Ta[2] - ab * Ua[1] + bb * Va[2] - cb * Wa[1]];
}
function C(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Xa * Xa * (Sa - Xa) * (Sa - Xa) / 24;
return [0, Ua > 0 ? Va * Ya / Ua : 0, Ta > 0 ? Wa * Ya / Ta : 0];
}
function D(Sa, Ta, Ua, Va, Wa) {
var Xa = Ta && Ta[Sa.ni], Ya = Ta && Ta[Sa.nj]; if (!Xa || !Ya) return null;
var Za = Sa.lam, _a = Sa.L, $a = u(Za, Xa.slice(0, 3)), ab = u(Za, Ya.slice(0, 3)), bb = u(Za, Xa.slice(3, 6)), cb = u(Za, Ya.slice(3, 6));
Ua = c(Ua).slice().sort(function (rb, sb) { return rb.x - sb.x; });
if (Sa.bar && Sa.bar.libera && Ua.length >= 3) return Ua.map(function (rb) { return { x: rb.x, ul: rb.ul.slice() }; });
var db = [], eb = [];
if (Ua.length >= 3) Ua.forEach(function (rb) {
if (db.length && rb.x - db[db.length - 1] < 1e-9) return;
var sb = B(_a, $a, bb, ab, cb, rb.x); db.push(rb.x); eb.push([rb.ul[0] - sb[0], rb.ul[1] - sb[1], rb.ul[2] - sb[2]]);
});
var fb = db.map(function (rb, sb) {
if (sb === 0 || sb === db.length - 1) return [0, 0, 0];
var tb = db[sb + 1] - db[sb - 1]; return [0, 1, 2].map(function (ub) { return (eb[sb + 1][ub] - eb[sb - 1][ub]) / tb; });
});
function gb(rb) {
if (!db.length) return [0, 0, 0];
var sb = 0; while (sb < db.length - 2 && rb > db[sb + 1]) sb++;
var tb = db[sb + 1] - db[sb], ub = tb > 0 ? (rb - db[sb]) / tb : 0, vb = ub * ub, wb = vb * ub, xb = [0, 0, 0];
for (var yb = 0; yb < 3; yb++) xb[yb] = (2 * wb - 3 * vb + 1) * eb[sb][yb] + (wb - 2 * vb + ub) * tb * fb[sb][yb] + (-2 * wb + 3 * vb) * eb[sb + 1][yb] + (wb - vb) * tb * fb[sb + 1][yb];
return xb;
}
var hb = Wa && Wa.q ? Wa.q : null, ib = Sa.bar && Sa.bar.sec ? Sa.bar.sec : {}, jb = Sa.bar && Sa.bar.E ? Sa.bar.E : null, kb = [];
for (var lb = 0; lb < Va; lb++) {
var mb = _a * lb / (Va - 1), nb = B(_a, $a, bb, ab, cb, mb), ob = gb(mb), pb = [nb[0] + ob[0], nb[1] + ob[1], nb[2] + ob[2]];
if (!db.length && hb && jb) { var qb = C(_a, jb * d(ib.Iy, 0), jb * d(ib.Iz, 0), hb[0], hb[1], mb); pb = [pb[0] + qb[0], pb[1] + qb[1], pb[2] + qb[2]]; }
kb.push({ x: mb, ul: pb });
}
return kb;
}
function E(Sa, Ta, Ua, Va) {
var Wa = D(Sa, Ta, Ua, Va); if (!Wa) return null;
return Wa.map(function (Xa) { return { x: Xa.x, p0: p(Sa.P, q(Sa.lam[0], Xa.x)), u: v(Sa.lam, Xa.ul) }; });
}
function F(Sa) {
if (!(Sa > 0) || !isFinite(Sa)) return 1;
var Ta = Math.pow(10, Math.floor(Math.log(Sa) / Math.LN10)), Ua = Sa / Ta, Va = Ua < 2 ? Math.round(Ua * 5) / 5 : Math.round(Ua);
return Va * Ta;
}
function G(Sa, Ta) { var Ua = Ta && Ta.estacoes ? Ta.estacoes.length : 0; return Ua >= 3 ? Math.max(9, Math.min(41, 2 * Ua - 1)) : 17; }
function H(Sa) {
if (Sa.length === 1) return [{ B: Sa[0], rev: false }];
var Ta = {}, Ua = {}, Va = [], Wa = [], Xa = false;
Sa.forEach(function (ab) { Ta[ab.ni] = (Ta[ab.ni] || 0) + 1; Ta[ab.nj] = (Ta[ab.nj] || 0) + 1; });
Object.keys(Ta).forEach(function (ab) { if (Ta[ab] === 1) Va.push(ab); else if (Ta[ab] > 2) Xa = true; });
if (Xa || Va.length !== 2) return null;
Va.sort(); var Ya = Va[0];
for (var Za = 0; Za < Sa.length; Za++) {
var _a = Sa.filter(function (ab) { return !Ua[ab.id] && (String(ab.ni) === String(Ya) || String(ab.nj) === String(Ya)); })[0]; if (!_a) return null;
Ua[_a.id] = 1; var $a = String(_a.nj) === String(Ya); Wa.push({ B: _a, rev: $a }); Ya = $a ? _a.ni : _a.nj;
}
return Wa;
}
function I(Sa, Ta) {
var Ua = Sa && Sa.motor && Sa.motor.dv, Va = null;
c(Ua && Ua.vigas).forEach(function (Za) { if (String(Za.id) === String(Ta) || c(Za.tramos).some(function (_a) { return String(_a.id) === String(Ta); })) Va = Za; });
if (!Va) return null;
var Wa = null;
c(Va.tramos).forEach(function (Za) { var _a = Za.els && Za.els.flecha; if (_a && _a.ok !== false && _a.at > 0 && (!Wa || _a.at > Wa.f.at)) Wa = { t: Za, f: _a }; });
if (!Wa) return null;
var Xa = d(Wa.t.entrada && Wa.t.entrada.L, 0), Ya = Wa.f;
return { totalMm: Ya.at * 10, limiteMm: Ya.limite * 10, tipoLimite: Ya.tipoLimite || "", vaoCm: Xa, ellSobreFlecha: Xa > 0 ? Xa / Ya.at : null, ellSobreLimite: Xa > 0 ? Xa / Ya.limite : null, razao: Ya.razao };
}
function J(Sa, Ta, Ua) {
var Va = {}, Wa = [], Xa = [];
Sa.barras.forEach(function (Ya) { if ((Ya.tipo === "viga" || Ya.tipo === "rigido") && Ta[Ya.id]) { if (!Va[Ya.peca]) { Va[Ya.peca] = []; Wa.push(Ya.peca); } Va[Ya.peca].push(Ya); } });
Wa.forEach(function (Ya) {
var Za = Va[Ya]; if (!Za.some(function (ab) { return ab.tipo === "viga"; })) return;
var _a = H(Za), $a;
if (_a) $a = [_a]; else $a = Za.filter(function (ab) { return ab.tipo === "viga"; }).map(function (ab) { return [{ B: ab, rev: false }]; });
$a.forEach(function (ab) {
var bb = [];
ab.forEach(function (kb) { var lb = Ta[kb.B.id].slice(); if (kb.rev) lb.reverse(); lb.forEach(function (mb, nb) { if (bb.length && nb === 0) return; bb.push(mb); }); });
if (bb.length < 2) return;
var cb = [0]; for (var db = 1; db < bb.length; db++) cb.push(cb[db - 1] + r(o(bb[db].p0, bb[db - 1].p0)));
var eb = r(o(bb[bb.length - 1].p0, bb[0].p0)), fb = bb[0].u[1], gb = bb[bb.length - 1].u[1], hb = 0, ib = 0;
bb.forEach(function (kb, lb) { var mb = cb[cb.length - 1] > 0 ? cb[lb] / cb[cb.length - 1] : 0, nb = kb.u[1] - (fb + (gb - fb) * mb); if (Math.abs(nb) > Math.abs(hb)) { hb = nb; ib = lb; } });
var jb = ab.filter(function (kb) { return kb.B.tipo === "viga"; })[0].B;
Xa.push({ peca: Ya, barra: jb.id, marca: jb.marca, flecha: hb, razao: Math.abs(hb) > 1e-12 ? eb / Math.abs(hb) : Infinity, L: eb, p0: bb[ib].p0, nBarras: ab.length, verif: I(Ua, Ya) });
});
});
Xa.sort(function (Ya, Za) { return Math.abs(Za.flecha) - Math.abs(Ya.flecha); });
return Xa;
}
function K(Sa) {
var Ta = (Sa.marca || "viga") + " · flecha elástica imediata, seção bruta, 1ª ordem: " + e(Math.abs(Sa.flecha) * 1000, 2) + " mm" + (isFinite(Sa.razao) ? " = ℓ/" + Math.round(Sa.razao) : ""),
Ua = Sa.verif, Va = Ua ? "verificação (memorial): " + e(Ua.totalMm, 2) + " mm" + (Ua.ellSobreFlecha ? " = ℓ/" + Math.round(Ua.ellSobreFlecha) : "") + " · limite " + (Ua.ellSobreLimite ? "ℓ/" + Math.round(Ua.ellSobreLimite) + " " : "") + "(" + e(Ua.limiteMm, 1) + " mm)" : "verificação (memorial): sem o valor desta viga",
Wa = "não é a flecha de verificação — ver memorial";
return { linha1: Ta, linha2: Va, linha3: Wa, texto: Ta + "\n" + Va + "\n" + Wa };
}
function L(Sa) {
var Ta = 0; c(Sa && Sa.gammaZ).concat(c(Sa && Sa.motor && Sa.motor.an && Sa.motor.an.gammaZ)).forEach(function (Ua) { if (Ua && isFinite(Ua.gammaZ) && Ua.gammaZ > Ta) Ta = Ua.gammaZ; });
return Ta || null;
}
var M = "Esforços de 1ª ordem, rigidez bruta; pilares dimensionados com γz e 2ª ordem local (ver memorial)";
function N(Sa) {
var Ta = L(Sa);
return M + (Ta && Ta > 1.1 ? ". γz = " + e(Ta, 3) + " (> 1,1: estrutura de nós móveis; os esforços do desenho NÃO levam o 0,95·γz)" : "") + ".";
}
function O(Sa, Ta, Ua) {
Ua = Ua || {};
var Va = w(Sa); if (!Va) return { ok: false, motivo: "Sem o resultado da análise (rode o Calcular estrutura)." };
var Wa = Va.an.resultados[Ta]; if (!Wa) return { ok: false, motivo: "Combinação " + Ta + " sem resultado." };
var Xa = [], Ya = 0, Za = null, _a = {};
Va.barras.forEach(function (cb) {
var db = Wa.esforcos && Wa.esforcos[cb.id], eb = E(cb, Wa.deslocamentos, db && db.estacoes, G(cb, db));
if (!eb) return;
var fb = eb.map(function (gb) { return r(gb.u); });
fb.forEach(function (gb, hb) { if (gb > Ya) { Ya = gb; Za = { barra: cb.id, tipo: cb.tipo, marca: cb.marca, p0: eb[hb].p0, u: eb[hb].u }; } });
_a[cb.id] = eb;
Xa.push({ id: cb.id, tipo: cb.tipo, marca: cb.marca, pontos: eb, mod: fb });
});
var $a = Ya > 0 ? F(i * Va.maiorVao / Ya) : 1, ab = d(Ua.fator, 0) > 0 ? +Ua.fator : $a;
Xa.forEach(function (cb) {
cb.orig = cb.pontos.map(function (db) { return db.p0; });
cb.def = cb.pontos.map(function (db) { return p(db.p0, q(db.u, ab)); });
});
var bb = J(Va, _a, Sa);
return { ok: true, comb: Ta, nomeComb: (c(Va.an.combinacoes).filter(function (cb) { return cb.id === Ta; })[0] || {}).nome || "", fator: ab, fatorAuto: $a, umax: Ya, onde: Za, maiorVao: Va.maiorVao, barras: Xa,
flechas: bb, razaoAlvo: Ya > 0 ? Ya * ab / Va.maiorVao : 0 };
}
function P(Sa) {
var Ta = 0, Ua = 0; c(Sa).forEach(function (Va) { Ta = Math.max(Ta, Math.abs(Va.Mz)); Ua = Math.max(Ua, Math.abs(Va.My)); });
return Ua > Ta * (1 + 1e-9) ? "z" : "y";
}
function Q(Sa, Ta, Ua) {
if (Ta === "N") return Sa.N;
if (Ta === "V") return Ua === "z" ? Sa.Vz : Sa.Vy;
return Ua === "z" ? Sa.My : Sa.Mz;
}
function R(Sa, Ta, Ua, Va) {
Va = Va || {}; Ua = Ua === "N" || Ua === "V" ? Ua : "M";
var Wa = w(Sa); if (!Wa) return { ok: false, motivo: "Sem o resultado da análise (rode o Calcular estrutura)." };
var Xa = Wa.an.resultados[Ta]; if (!Xa) return { ok: false, motivo: "Combinação " + Ta + " sem resultado." };
var Ya = [], Za = 0, _a = null;
Wa.barras.forEach(function (eb) {
var fb = Xa.esforcos && Xa.esforcos[eb.id], gb = fb ? c(fb.estacoes) : []; if (gb.length < 2) return;
var hb = Ua === "N" ? "y" : P(gb), ib = hb === "z" ? eb.lam[2] : eb.lam[1];
var jb = 0, kb = 0; gb.forEach(function (vb) { jb = Math.max(jb, Math.abs(vb.Mz)); kb = Math.max(kb, Math.abs(vb.My)); });
var lb = hb === "z" ? kb : jb, mb = hb === "z" ? jb : kb, nb = Ua !== "N" && lb > 1e-9 && mb > k * lb ? { ratio: mb / lb, valorSec: mb, planoSec: hb === "z" ? "y" : "z" } : null;
var ob = Ua === "M" ? (hb === "z" ? 1 : -1) : 1, pb = gb.map(function (vb) { return Q(vb, Ua, hb); });
var qb = -Infinity, rb = Infinity, sb = 0, tb = 0;
pb.forEach(function (vb, wb) { if (vb > qb) { qb = vb; sb = wb; } if (vb < rb) { rb = vb; tb = wb; } });
var ub = Math.max(Math.abs(qb), Math.abs(rb)); if (ub > Za) { Za = ub; _a = { barra: eb.id, marca: eb.marca, v: Math.abs(qb) >= Math.abs(rb) ? qb : rb }; }
Ya.push({ id: eb.id, tipo: eb.tipo, marca: eb.marca, plano: hb, eixo: ib, sinal: ob, est: gb, val: pb, max: qb, min: rb, kmax: sb, kmin: tb, biaxial: nb, B: eb });
});
if (!Ya.length) return { ok: false, motivo: "Nenhuma barra com esforços nesta combinação." };
var $a = Za > 0 ? j * Wa.maiorVao / Za : 1, ab = d(Va.escala, 0) > 0 ? +Va.escala : 1, bb = $a * ab;
Ya.forEach(function (eb) {
eb.pts0 = eb.est.map(function (fb) { return p(eb.B.P, q(eb.B.lam[0], fb.x)); });
eb.pts = eb.est.map(function (fb, gb) { return p(eb.pts0[gb], q(eb.eixo, eb.sinal * eb.val[gb] * bb)); });
delete eb.B;
});
var cb = [];
if (!Va.semRotulos) {
var db = [];
Ya.forEach(function (eb) {
var fb = eb.biaxial ? (Math.abs(eb.max) >= Math.abs(eb.min) ? 0 : 1) : -1;
[[eb.max, eb.kmax], [eb.min, eb.kmin]].forEach(function (gb, hb) {
if (hb === 1 && Math.abs(gb[0] - eb.max) < 1e-12) return;
var ib = _a && eb.id === _a.barra && Math.abs(Math.abs(gb[0]) - Za) < 1e-12;
if ((Math.abs(gb[0]) >= 0.35 * Za || fb === hb) && Math.abs(gb[0]) > 1e-9) db.push({ v: gb[0], pos: eb.pts[gb[1]], barra: eb.id, marca: eb.marca, biax: fb === hb ? eb.biaxial : null, chave: Math.abs(gb[0]) + (ib ? 1e12 : 0) + (fb === hb ? 1e6 : 0) });
});
});
db.sort(function (eb, fb) { return fb.chave - eb.chave; });
db.slice(0, 14).forEach(function (eb) {
var fb = eb.biax ? " · flexão nos 2 planos (plano " + eb.biax.planoSec + ": " + e(eb.biax.valorSec, 1) + " kN·m = " + Math.round(eb.biax.ratio * 100) + " % do principal, não desenhado)" : "";
cb.push({ pos: eb.pos, valor: eb.v, texto: e(eb.v, Math.abs(eb.v) < 10 ? 2 : 1) + " " + m[Ua] + fb, cor: eb.v >= 0 ? g.pos : g.neg, barra: eb.barra, marca: eb.marca, biaxial: !!eb.biax });
});
}
return { ok: true, comb: Ta, esforco: Ua, nome: l[Ua], unidade: m[Ua], escala: bb, escalaAuto: $a, mult: ab, maxAbs: Za, maxGlobal: _a, maiorVao: Wa.maiorVao, barras: Ya, rotulos: cb,
biaxiais: Ya.filter(function (eb) { return eb.biaxial; }).map(function (eb) { return { id: eb.id, marca: eb.marca, plano: eb.plano, ratio: eb.biaxial.ratio, valorSec: eb.biaxial.valorSec }; }) };
}
function S(Sa, Ta) {
if (Ta) return "vermelho";
if (Sa == null || !isFinite(Sa)) return "cinza";
if (Sa < h.verde) return "verde";
if (Sa <= h.amarelo) return "amarelo";
return "vermelho";
}
function T() { var Sa = b("ConcMemorial", "./concmemorial.js"); return Sa && Sa.reprovada ? Sa.reprovada : null; }
function U(Sa) {
var Ta = w(Sa); if (!Ta) return { ok: false, motivo: "Sem o resultado da análise (rode o Calcular estrutura)." };
var Ua = T(); if (!Ua) return { ok: false, motivo: "O predicado de reprovação do memorial (ConcMemorial) não carregou." };
var Va = Sa.motor, Wa = {}, Xa = {}, Ya = {}, Za = [], _a = {}, $a = {};
c(Sa.pecas).forEach(function (bb) { $a[bb.tipo + "|" + bb.id] = bb.estado; });
c(Va.dv && Va.dv.vigas).forEach(function (bb) { Wa[String(bb.id)] = bb; c(bb.tramos).forEach(function (cb) { Wa[String(cb.id)] = bb; }); });
c(Va.dp && Va.dp.pilares).forEach(function (bb) { Xa[String(bb.id)] = bb; });
c(Va.lajes).forEach(function (bb) { if (bb && bb.res) Ya[String(bb.res.id)] = bb; });
Ta.barras.forEach(function (bb) {
var cb = bb.tipo === "viga" ? Wa[bb.peca] || Wa[bb.id] : (bb.tipo === "pilar" ? Xa[bb.peca] || Xa[bb.id] : null);
var db = bb.tipo + "|" + bb.peca, eb = _a[db];
if (!eb) {
var fb = cb && cb.aproveitamento != null ? cb.aproveitamento : null, gb = cb ? Ua(cb, bb.tipo) : true;
eb = { id: bb.peca, tipo: bb.tipo, marca: (cb && cb.marca) || bb.marca, aproveitamento: fb, reprovada: gb, semCalculo: !cb, estadoCalculo: $a[bb.tipo + "|" + bb.peca] || null, barras: [], secao: Math.round(bb.b * 100) + "×" + Math.round(bb.h * 100) + " cm" };
eb.classe = cb ? S(fb, gb) : "cinza"; eb.cor = g[eb.classe];
_a[db] = eb; Za.push(eb);
}
eb.barras.push({ id: bb.id, P: bb.P, Q: bb.Q, L: bb.L, lam: bb.lam, b: bb.b, h: bb.h });
});
c(Ta.m.lajes).forEach(function (bb) {
var cb = Ya[String(bb.id)], db = cb && cb.res, eb = !db;
var fb = eb ? Ua(null, "laje-sem-calculo") : Ua(db, "laje"), gb = db && db.aproveitamento != null ? db.aproveitamento : null;
var hb = { id: String(bb.id), tipo: "laje", marca: bb.marca || (db && db.marca) || "", aproveitamento: gb, reprovada: fb, semCalculo: eb, estadoCalculo: $a["laje|" + bb.id] || null, poli: c(bb.poli), topo: d(bb.topo, 0), h: d(bb.h, 0.1) };
hb.classe = eb ? "cinza" : S(gb, fb); hb.cor = g[hb.classe]; Za.push(hb);
});
var ab = { verde: 0, amarelo: 0, vermelho: 0, cinza: 0 };
Za.forEach(function (bb) { ab[bb.classe]++; });
return { ok: true, itens: Za, contagem: ab };
}
function V(Sa) { var Ta = 0, Ua = 0; Sa.forEach(function (Va) { Ta += Va.x; Ua += Va.z; }); return { x: Ta / Math.max(1, Sa.length), z: Ua / Math.max(1, Sa.length) }; }
var W = 20;
function X(Sa) {
var Ta = w(Sa); if (!Ta) return { ok: false, motivo: "Sem o resultado da análise (rode o Calcular estrutura)." };
var Ua = {}, Va = [];
c(Sa.motor.lajes).forEach(function (Ya) { if (Ya && Ya.res) Ua[String(Ya.res.id)] = Ya.res; });
c(Ta.m.lajes).forEach(function (Ya) {
var Za = Ua[String(Ya.id)], _a = Za && Za.flecha, $a = V(c(Ya.poli)), ab = { id: String(Ya.id), marca: Ya.marca || "", poli: c(Ya.poli), topo: d(Ya.topo, 0), centro: { x: $a.x, y: d(Ya.topo, 0), z: $a.z } };
if (!_a || _a.ok === false || !(_a.at > 0)) { ab.semCalculo = true; ab.classe = "cinza"; ab.cor = g.cinza; ab.motivo = Za ? "o conclaje não fechou a flecha desta laje" : "laje sem cálculo no motor (treliçada, não retangular…)"; Va.push(ab); return; }
var bb = d(Za.entrada && Za.entrada.lx, 0), cb = !!(Za.entrada && Za.entrada.balanco);
ab.flechaTotalMm = _a.at * 10; ab.flechaImediataMm = d(_a.ai, 0) * 10; ab.limiteMm = _a.limite * 10; ab.razao = _a.razao; ab.tipoLimite = _a.tipoLimite || ""; ab.balanco = cb;
ab.vao = bb; ab.ellSobreFlecha = !cb && bb > 0 ? bb * 100 / _a.at : null; ab.ellSobreLimite = !cb && bb > 0 ? bb * 100 / _a.limite : null;
ab.classe = S(_a.razao, false); ab.cor = g[ab.classe];
ab.texto = e(ab.flechaTotalMm, 1) + " mm" + (cb ? " · limite " + e(ab.limiteMm, 1) + " mm (balanço)" : (ab.ellSobreFlecha ? " · ℓ/" + Math.round(ab.ellSobreFlecha) : ""));
Va.push(ab);
});
var Wa = Va.filter(function (Ya) { return !Ya.semCalculo; }).sort(function (Ya, Za) { return Za.razao - Ya.razao; }).slice(0, W);
Va.forEach(function (Ya) { Ya.rotular = Wa.indexOf(Ya) >= 0 || Ya.semCalculo === true && Va.length <= W; });
var Xa = { verde: 0, amarelo: 0, vermelho: 0, cinza: 0 };
Va.forEach(function (Ya) { Xa[Ya.classe]++; });
return { ok: true, itens: Va, contagem: Xa, rotulados: Va.filter(function (Ya) { return Ya.rotular; }).length };
}
function Y(Sa, Ta) {
if (!Sa || !Sa.assinaturaModelo) return { ok: false, motivo: "O cálculo não traz a assinatura do modelo: rode o Calcular estrutura de novo antes de simular.", precisaCalcular: true };
if (!Ta) return { ok: false, motivo: "Não consegui conferir se o modelo mudou depois do Calcular: rode o Calcular estrutura de novo.", precisaCalcular: true };
if (Ta !== Sa.assinaturaModelo) return { ok: false, motivo: "O modelo mudou depois do último Calcular: recalcule antes de simular (a simulação seria de um cálculo antigo).", precisaCalcular: true, mudou: true };
return { ok: true };
}
var Z = { modo: null, comb: { def: null, diag: null }, esf: "M", escala: { def: null, diag: 1 }, grupo: null, cena: null, painel: null, vigia: null, res: null, ultimo: null, opsSig: null };
function _(Sa) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(Sa); } catch (Ta) { } }
function $() { try { return a.BIM && a.BIM.cenaApresentacao ? a.BIM.cenaApresentacao() : null; } catch (Sa) { return null; } }
function aa() { try { return a.ConcUI && a.ConcUI.ultimoCalculo ? a.ConcUI.ultimoCalculo() : null; } catch (Sa) { return null; } }
function ba() { var Sa = a.BimEdit, Ta = a.BIM; if (!Ta || !Ta.editarOps || !Sa) return null; try { return Sa.aplicar(Ta.editarOps()); } catch (Ua) { return null; } }
function ca() { var Sa = a.ConcCalcular, Ta = ba(); try { return Sa && Sa.assinaturaDe && Ta ? Sa.assinaturaDe(Ta) : null; } catch (Ua) { return null; } }
function da() {
var Sa = a.BIM; if (!Sa || !Sa.editarOps) return "-";
try { var Ta = Sa.editarOps(), Ua = JSON.stringify(Ta), Va = 5381; for (var Wa = 0; Wa < Ua.length; Wa++) Va = ((Va << 5) + Va + Ua.charCodeAt(Wa)) | 0; return Ta.length + ":" + Ua.length + ":" + (Va >>> 0).toString(36); } catch (Xa) { return "?"; }
}
function ea(Sa) { return parseInt(String(Sa).replace("#", ""), 16); }
function fa(Sa) { var Ta = ea(Sa); return [((Ta >> 16) & 255) / 255, ((Ta >> 8) & 255) / 255, (Ta & 255) / 255]; }
function ga() { return { pos: [], col: [], idx: [] }; }
function ha(Sa, Ta) { Sa.renderOrder = Ta || 990; Sa.material.depthTest = false; Sa.material.depthWrite = false; return Sa; }
function ia(Sa, Ta) {
var Ua = new Sa.BufferGeometry();
Ua.setAttribute("position", new Sa.Float32BufferAttribute(Ta.pos, 3)); Ua.setAttribute("color", new Sa.Float32BufferAttribute(Ta.col, 3)); Ua.setIndex(Ta.idx);
return Ua;
}
function ja(Sa, Ta, Ua, Va) {
var Wa = 6, Xa = Ta.length; if (Xa < 2) return;
var Ya = Sa.pos.length / 3;
for (var Za = 0; Za < Xa; Za++) {
var _a = t(o(Ta[Math.min(Xa - 1, Za + 1)], Ta[Math.max(0, Za - 1)])), $a = Math.abs(_a[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0], ab = t(s(_a, $a)), bb = s(_a, ab);
for (var cb = 0; cb < Wa; cb++) {
var db = 2 * Math.PI * cb / Wa, eb = p(q(ab, Math.cos(db) * Ua), q(bb, Math.sin(db) * Ua)), fb = p(Ta[Za], eb), gb = Va[Za];
Sa.pos.push(fb[0], fb[1], fb[2]); Sa.col.push(gb[0], gb[1], gb[2]);
}
}
for (var hb = 0; hb < Xa - 1; hb++) for (var ib = 0; ib < Wa; ib++) {
var jb = Ya + hb * Wa + ib, kb = Ya + hb * Wa + (ib + 1) % Wa, lb = Ya + (hb + 1) * Wa + ib, mb = Ya + (hb + 1) * Wa + (ib + 1) % Wa;
Sa.idx.push(jb, lb, kb, kb, lb, mb);
}
}
function ka(Sa, Ta, Ua, Va) {
for (var Wa = 0; Wa < Ta.length - 1; Wa++) {
var Xa = Sa.pos.length / 3, Ya = Va[Wa];
[Ta[Wa], Ta[Wa + 1], Ua[Wa], Ua[Wa + 1]].forEach(function (Za) { Sa.pos.push(Za[0], Za[1], Za[2]); Sa.col.push(Ya[0], Ya[1], Ya[2]); });
Sa.idx.push(Xa, Xa + 1, Xa + 2, Xa + 2, Xa + 1, Xa + 3);
}
}
var la = [[[1, 0, 0], 0.92], [[-1, 0, 0], 0.92], [[0, 1, 0], 1.0], [[0, -1, 0], 0.78], [[0, 0, 1], 0.86], [[0, 0, -1], 0.86]];
function ma(Sa, Ta, Ua, Va) {
var Wa = Ta.lam[0], Xa = Ta.lam[1], Ya = Ta.lam[2], Za = q(p(Ta.P, Ta.Q), 0.5), _a = [Ta.L / 2, Ta.h / 2 + Va, Ta.b / 2 + Va], $a = [Wa, Xa, Ya], ab = fa(Ua);
la.forEach(function (bb) {
var cb = bb[0][0] ? 0 : (bb[0][1] ? 1 : 2), db = bb[0][cb] || 0, eb = (cb + 1) % 3, fb = (cb + 2) % 3, gb = Sa.pos.length / 3, hb = p(Za, q($a[cb], db * _a[cb]));
[[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(function (ib) {
var jb = p(p(hb, q($a[eb], ib[0] * _a[eb])), q($a[fb], ib[1] * _a[fb]));
Sa.pos.push(jb[0], jb[1], jb[2]); Sa.col.push(ab[0] * bb[1], ab[1] * bb[1], ab[2] * bb[1]);
});
Sa.idx.push(gb, gb + 1, gb + 2, gb, gb + 2, gb + 3);
});
}
function na(Sa, Ta, Ua, Va, Wa) {
var Xa = c(Ua.poli).map(function ($a) { return new Sa.Vector2($a.x, $a.z); }); if (Xa.length < 3) return;
var Ya = Sa.ShapeUtils.triangulateShape(Xa, []), Za = Ta.pos.length / 3, _a = fa(Va);
Xa.forEach(function ($a) { Ta.pos.push($a.x, Ua.topo + Wa, $a.y); Ta.col.push(_a[0], _a[1], _a[2]); });
Ya.forEach(function ($a) { Ta.idx.push(Za + $a[0], Za + $a[1], Za + $a[2]); });
}
function oa(Sa) {
Sa = Math.max(0, Math.min(1, Sa));
var Ta = Sa < 0.5 ? [0.12, 0.37, 0.66] : [0.9, 0.72, 0.0], Ua = Sa < 0.5 ? [0.9, 0.72, 0.0] : [0.82, 0.24, 0.24], Va = Sa < 0.5 ? Sa * 2 : (Sa - 0.5) * 2;
return [Ta[0] + (Ua[0] - Ta[0]) * Va, Ta[1] + (Ua[1] - Ta[1]) * Va, Ta[2] + (Ua[2] - Ta[2]) * Va];
}
function pa(Sa, Ta, Ua) {
if (typeof document === "undefined") return null;
var Va = String(Ta).split("\n"), Wa = Va.length > 1 ? 30 : 38, Xa = Math.round(Wa * 1.3), Ya = document.createElement("canvas"), Za = Ya.getContext("2d");
Za.font = "bold " + Wa + "px system-ui,sans-serif";
var _a = Math.min(1500, Math.max.apply(null, Va.map(function (db) { return Za.measureText(db).width; })) + 40), $a = Xa * Va.length + 26;
Ya.width = _a; Ya.height = $a; Za = Ya.getContext("2d"); Za.font = "bold " + Wa + "px system-ui,sans-serif";
Za.fillStyle = "rgba(255,255,255,.94)"; Za.strokeStyle = Ua || "#16202a"; Za.lineWidth = 3; Za.beginPath(); Za.rect(3, 3, _a - 6, $a - 6); Za.fill(); Za.stroke();
Za.fillStyle = "#16202a"; Za.textAlign = "center"; Za.textBaseline = "middle";
Va.forEach(function (db, eb) { Za.fillText(db, _a / 2, 13 + Xa * (eb + 0.5) + 1); });
var ab = new Sa.CanvasTexture(Ya), bb = new Sa.SpriteMaterial({ map: ab, depthTest: false, transparent: true }), cb = new Sa.Sprite(bb);
cb.scale.set(_a / 155, $a / 155, 1); cb.renderOrder = 999; cb.userData.rotuloConc = true;
return cb;
}
function qa(Sa, Ta, Ua, Va, Wa) { var Xa = pa(Sa, Va, Wa); if (!Xa) return; Xa.position.set(Ua[0], Ua[1] + 0.25, Ua[2]); Ta.add(Xa); }
function ra(Sa) {
Sa.traverse(function (Ta) {
if (Ta.geometry && Ta.geometry.dispose) Ta.geometry.dispose();
var Ua = Ta.material; if (Ua) { (Array.isArray(Ua) ? Ua : [Ua]).forEach(function (Va) { if (Va.map && Va.map.dispose) Va.map.dispose(); if (Va.dispose) Va.dispose(); }); }
});
}
function sa(Sa, Ta) {
var Ua = new Sa.Group(); Ua.name = "concvisual-deformada";
var Va = ga(), Wa = [];
Ta.barras.forEach(function (Ya) {
var Za = Ta.umax > 0 ? Ta.umax : 1;
ja(Va, Ya.def, 0.045, Ya.mod.map(function ($a) { return oa($a / Za); }));
for (var _a = 0; _a < Ya.orig.length - 1; _a++) Wa.push(Ya.orig[_a][0], Ya.orig[_a][1], Ya.orig[_a][2], Ya.orig[_a + 1][0], Ya.orig[_a + 1][1], Ya.orig[_a + 1][2]);
});
Ua.add(ha(new Sa.Mesh(ia(Sa, Va), new Sa.MeshBasicMaterial({ vertexColors: true, side: Sa.DoubleSide })), 991));
var Xa = new Sa.BufferGeometry(); Xa.setAttribute("position", new Sa.Float32BufferAttribute(Wa, 3));
Ua.add(ha(new Sa.LineSegments(Xa, new Sa.LineBasicMaterial({ color: ea(g.fantasma), transparent: true, opacity: 0.8 })), 990));
if (Ta.onde) qa(Sa, Ua, p(Ta.onde.p0, q(Ta.onde.u, Ta.fator)), "máx. " + e(Ta.umax * 1000, 2) + " mm (real)", g.vermelho);
if (Ta.flechas[0] && Math.abs(Ta.flechas[0].flecha) > 1e-9) qa(Sa, Ua, p(Ta.flechas[0].p0, [0, -0.5, 0]), K(Ta.flechas[0]).texto, g.pos);
return Ua;
}
function ta(Sa, Ta) {
var Ua = new Sa.Group(); Ua.name = "concvisual-diagramas";
var Va = ga(), Wa = ga(), Xa = [];
Ta.barras.forEach(function (Za) {
var _a = fa(g.pos), $a = fa(g.neg), ab = Za.val.map(function (eb) { return eb >= 0 ? _a : $a; });
var bb = []; for (var cb = 0; cb < Za.val.length - 1; cb++) bb.push((Za.val[cb] + Za.val[cb + 1]) >= 0 ? _a : $a);
ka(Va, Za.pts0, Za.pts, bb); ja(Wa, Za.pts, 0.02, ab);
for (var db = 0; db < Za.pts0.length - 1; db++) Xa.push(Za.pts0[db][0], Za.pts0[db][1], Za.pts0[db][2], Za.pts0[db + 1][0], Za.pts0[db + 1][1], Za.pts0[db + 1][2]);
});
Ua.add(ha(new Sa.Mesh(ia(Sa, Va), new Sa.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, side: Sa.DoubleSide })), 990));
Ua.add(ha(new Sa.Mesh(ia(Sa, Wa), new Sa.MeshBasicMaterial({ vertexColors: true, side: Sa.DoubleSide })), 991));
var Ya = new Sa.BufferGeometry(); Ya.setAttribute("position", new Sa.Float32BufferAttribute(Xa, 3));
Ua.add(ha(new Sa.LineSegments(Ya, new Sa.LineBasicMaterial({ color: ea(g.fantasma) })), 990));
Ta.rotulos.forEach(function (Za) { qa(Sa, Ua, Za.pos, Za.texto, Za.cor); });
return Ua;
}
function ua(Sa, Ta) {
var Ua = new Sa.Group(), Va = ga(); Ua.name = "concvisual-utilizacao";
Ta.itens.forEach(function (Wa) {
if (Wa.tipo === "laje") { na(Sa, Va, Wa, Wa.cor, 0.01); return; }
Wa.barras.forEach(function (Xa) { ma(Va, Xa, Wa.cor, 0.012); });
});
Ua.add(new Sa.Mesh(ia(Sa, Va), new Sa.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, side: Sa.DoubleSide })));
return Ua;
}
function va(Sa, Ta) {
var Ua = new Sa.Group(), Va = ga(); Ua.name = "concvisual-flecha";
Ta.itens.forEach(function (Wa) { na(Sa, Va, Wa, Wa.cor, 0.01); });
Ua.add(new Sa.Mesh(ia(Sa, Va), new Sa.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.8, side: Sa.DoubleSide })));
Ta.itens.forEach(function (Wa) { if (Wa.rotular) qa(Sa, Ua, [Wa.centro.x, Wa.centro.y + 0.05, Wa.centro.z], (Wa.marca ? Wa.marca + " · " : "") + (Wa.semCalculo ? "sem cálculo" : Wa.texto), Wa.cor); });
return Ua;
}
function wa(Sa, Ta, Ua) { return Ta === "deformada" ? sa(Sa, Ua) : (Ta === "diagramas" ? ta(Sa, Ua) : (Ta === "utilizacao" ? ua(Sa, Ua) : va(Sa, Ua))); }
var xa = "position:fixed;left:12px;bottom:12px;z-index:9000;width:318px;max-height:70vh;overflow:auto;background:var(--surface,#fff);color:var(--text,#16202a);border:1px solid rgba(0,0,0,.25);border-radius:10px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.28);font:12.5px/1.4 system-ui,sans-serif";
function ya(Sa, Ta) { return '<div><span style="display:inline-block;width:12px;height:12px;border-radius:3px;background:' + Sa + ';margin-right:6px;vertical-align:-2px"></span>' + Ta + "</div>"; }
function za() { var Sa = Z.painel; if (Sa && Sa.parentNode) Sa.parentNode.removeChild(Sa); Z.painel = null; }
function Aa() {
if (typeof document === "undefined") return null;
if (Z.painel && Z.painel.parentNode) return Z.painel;
var Sa = document.createElement("div"); Sa.setAttribute("data-conc-visual", ""); Sa.setAttribute("style", xa);
Sa.addEventListener("change", function (Ta) { var Ua = Ta.target; if (!Ua || !Ua.getAttribute) return; if (Ua.hasAttribute("data-cv-comb")) { Z.comb[Z.modo === "deformada" ? "def" : "diag"] = Ua.value; La(); } else if (Ua.hasAttribute("data-cv-esf")) { Z.esf = Ua.value; Z.comb.diag = null; La(); } else if (Ua.hasAttribute("data-cv-escala")) { var Va = parseFloat(String(Ua.value).replace(",", ".")); Z.escala[Z.modo === "deformada" ? "def" : "diag"] = Va > 0 ? Va : (Z.modo === "deformada" ? null : 1); La(); } });
Sa.addEventListener("click", function (Ta) { var Ua = Ta.target; if (!Ua || !Ua.hasAttribute) return; if (Ua.hasAttribute("data-cv-limpar")) Na(); else if (Ua.hasAttribute("data-cv-auto")) { Z.escala[Z.modo === "deformada" ? "def" : "diag"] = Z.modo === "deformada" ? null : 1; La(); } else if (Ua.hasAttribute("data-cv-calcular")) { if (a.ConcUI && a.ConcUI.calcular) a.ConcUI.calcular(); } });
document.body.appendChild(Sa); Z.painel = Sa; return Sa;
}
function Ba(Sa, Ta, Ua) {
var Va = Aa(); if (!Va) return;
Va.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px"><b>' + f(Sa) + '</b><button type="button" class="btn sm" data-cv-limpar>Limpar</button></div>' +
(Ua ? '<p style="margin:0 0 6px">' + Ua + "</p>" : "") + (Ta || "") +
'<p style="margin:6px 0 0;font-size:11px;opacity:.8">Cálculo de apoio — o engenheiro responsável confere e assina (ART). Simulação visual do C1–C4; não substitui o memorial.</p>';
}
function Ca(Sa, Ta, Ua) {
var Va = y(Sa).filter(Ua || function () { return true; });
return '<label style="display:block;margin:4px 0">Combinação <select data-cv-comb style="width:100%">' + Va.map(function (Wa) { return '<option value="' + f(Wa.id) + '"' + (Wa.id === Ta ? " selected" : "") + ">" + f(Wa.rotulo) + "</option>"; }).join("") + "</select></label>";
}
function Da(Sa, Ta) {
return '<label style="display:block;margin:4px 0">' + Ta + ' <input type="number" step="any" min="0" data-cv-escala value="' + f(Sa) + '" style="width:90px"> <button type="button" class="btn ghost sm" data-cv-auto>Automático</button></label>';
}
function Ea(Sa, Ta) { var Ua = y(Sa).filter(function (Va) { return Va.id === Ta; })[0]; return Ua ? Ua.rotulo : String(Ta); }
function Fa(Sa) { return '<p style="margin:6px 0;padding:5px 7px;border-left:3px solid #a35a00;background:rgba(163,90,0,.1);font-size:11.5px" data-cv-aviso-ordem>' + f(N(Sa)) + "</p>"; }
function Ga() {
var Sa = aa();
if (!Sa || !Sa.motor || !Sa.motor.an) return { ok: false, motivo: "Rode o Calcular estrutura antes: a simulação usa o último cálculo (pórtico, vigas, lajes e pilares).", precisaCalcular: true };
var Ta = Y(Sa, ca());
return Ta.ok ? { ok: true, res: Sa } : Ta;
}
function Ha() {
if (Z.grupo) { try { if (Z.grupo.parent) Z.grupo.parent.remove(Z.grupo); ra(Z.grupo); } catch (Sa) { } Z.grupo = null; }
}
function Ia() { if (Z.vigia) { clearInterval(Z.vigia); Z.vigia = null; } }
function Ja(Sa) {
var Ta = Sa || "O modelo mudou depois do último Calcular: a simulação foi retirada da cena (seria de um cálculo antigo). Rode o Calcular estrutura e simule de novo.";
Ba("Simulação retirada", '<p style="margin:6px 0"><button type="button" class="btn primary sm" data-cv-calcular>Calcular estrutura agora</button></p>', f(Ta));
_("Simulação: " + Ta);
}
function Ka() {
if (Z.vigia || typeof setInterval !== "function") return;
Z.opsSig = da();
Z.vigia = setInterval(function () {
var Sa = $(), Ta = Sa && Sa.host, Ua = false;
try { Ua = !!Ta && (!Ta.isConnected || !(Ta.offsetWidth || Ta.offsetHeight || (Ta.getClientRects && Ta.getClientRects().length))); } catch (Xa) { Ua = false; }
if (!Z.grupo || !Sa || Sa.scene !== Z.cena || Ua) { Na(true); return; }
var Va = da();
if (Va !== Z.opsSig) {
Z.opsSig = Va;
var Wa = Y(Z.res, ca());
if (!Wa.ok) { Na(true); Ja(Wa.mudou ? null : Wa.motivo); }
}
}, 800);
}
function La() { return Z.modo ? Ma(Z.modo, { manter: true }) : null; }
function Ma(Sa, Ta) {
var Ua = Ga();
if (!Ua.ok) {
Ha(); Ia(); Z.modo = Sa;
Ba("Simulação do cálculo", '<p style="margin:6px 0"><button type="button" class="btn primary sm" data-cv-calcular>Calcular estrutura agora</button></p>', f(Ua.motivo));
_("Simulação: " + Ua.motivo);
return { ok: false, motivo: Ua.motivo };
}
var Va = $(); if (!Va || !Va.THREE || !Va.scene) { _("O editor 3D não está aberto."); return { ok: false, motivo: "O editor 3D não está aberto." }; }
var Wa = Ua.res, Xa = Va.THREE, Ya = null, Za = null, _a = "", $a = "", ab = "";
Z.res = Wa; Z.modo = Sa;
if (Sa === "deformada") {
var bb = Z.comb.def || z(Wa), cb = O(Wa, bb, { fator: Z.escala.def });
if (!cb.ok) { Ba("Deformada", "", f(cb.motivo)); return cb; }
Z.comb.def = bb; Za = sa(Xa, cb); Ya = cb; _a = "Deformada";
$a = Ca(Wa, bb) + Da(+cb.fator.toPrecision(4), "Escala ×") +
'<div style="margin-top:4px">' + ya(g.pos, "azul = pouco deslocamento") + ya("#e6b800", "amarelo = médio") + ya(g.vermelho, "vermelho = o máximo") + ya(g.fantasma, "cinza = posição original") + "</div>" + Fa(Wa);
var db = cb.flechas[0], eb = db && Math.abs(db.flecha) > 1e-9 ? K(db) : null;
ab = "Combinação: <b>" + f(Ea(Wa, bb)) + "</b>. Deslocamentos ampliados <b>" + e(cb.fator, cb.fator < 10 ? 1 : 0) + " vezes</b> (automático: " + e(cb.fatorAuto, cb.fatorAuto < 10 ? 1 : 0) + "×; o maior deslocamento aparece com ~5 % do maior vão). Máximo real: <b>" + e(cb.umax * 1000, 2) + " mm</b>." +
(eb ? "<br>" + f(eb.linha1) + ".<br><b>" + f(eb.linha2) + "</b><br><i>" + f(eb.linha3) + "</i>" : "");
} else if (Sa === "diagramas") {
var fb = Z.comb.diag || A(Wa, Z.esf), gb = R(Wa, fb, Z.esf, { escala: Z.escala.diag });
if (!gb.ok) { Ba("Diagramas", "", f(gb.motivo)); return gb; }
Z.comb.diag = fb; Za = ta(Xa, gb); Ya = gb; _a = "Diagramas — " + gb.nome;
$a = Ca(Wa, fb) + '<label style="display:block;margin:4px 0">Esforço <select data-cv-esf style="width:100%">' + ["N", "V", "M"].map(function (jb) { return '<option value="' + jb + '"' + (jb === Z.esf ? " selected" : "") + ">" + f(l[jb]) + "</option>"; }).join("") + "</select></label>" +
Da(+gb.mult.toPrecision(3), "Escala (× o automático)") + '<div style="margin-top:4px">' + ya(g.pos, "positivo") + ya(g.neg, "negativo") + "</div>" + Fa(Wa);
ab = "Combinação: <b>" + f(Ea(Wa, fb)) + "</b>. Máximo: <b>" + e(gb.maxAbs, 2) + " " + gb.unidade + "</b> (" + f((gb.maxGlobal && gb.maxGlobal.marca) || "") + "). " + (Z.esf === "M" ? "O momento é desenhado do lado tracionado. " : "") + "Plano principal de cada barra." +
(gb.biaxiais.length ? " <b>" + gb.biaxiais.length + " barra(s) com flexão nos dois planos</b> (o outro plano passa de 30 % do principal e NÃO está desenhado): " + f(gb.biaxiais.slice(0, 6).map(function (jb) { return (jb.marca || jb.id) + " " + Math.round(jb.ratio * 100) + " %"; }).join(", ")) + (gb.biaxiais.length > 6 ? "…" : "") + "." : "");
} else if (Sa === "utilizacao") {
var hb = U(Wa);
if (!hb.ok) { Ba("Utilização", "", f(hb.motivo)); return hb; }
Za = ua(Xa, hb); Ya = hb; _a = "Utilização das peças";
$a = '<div style="margin-top:4px">' + ya(g.verde, "verde: menos de 0,7 (" + hb.contagem.verde + ")") + ya(g.amarelo, "amarelo: de 0,7 a 1 (" + hb.contagem.amarelo + ")") + ya(g.vermelho, "vermelho: acima de 1 ou reprovada/incompleta (" + hb.contagem.vermelho + ")") +
ya(g.cinza, "cinza: sem cálculo no motor (" + hb.contagem.cinza + ")") + "</div>";
ab = "Aproveitamento = o do motor de cada peça (o maior dos estados-limite verificados). A reprovação usa o mesmo critério do memorial: viga com a ancoragem não conferida (incompleta) fica vermelha.";
} else if (Sa === "flecha") {
var ib = X(Wa);
if (!ib.ok) { Ba("Flecha das lajes", "", f(ib.motivo)); return ib; }
Za = va(Xa, ib); Ya = ib; _a = "Flecha das lajes";
$a = '<div style="margin-top:4px">' + ya(g.verde, "verde: flecha < 0,7 do limite (" + ib.contagem.verde + ")") + ya(g.amarelo, "amarelo: 0,7 a 1 do limite (" + ib.contagem.amarelo + ")") + ya(g.vermelho, "vermelho: acima do limite (" + ib.contagem.vermelho + ")") + ya(g.cinza, "cinza: sem cálculo (" + ib.contagem.cinza + ")") + "</div>" +
'<table style="width:100%;border-collapse:collapse;margin-top:6px;font-size:11.5px"><tr><th align="left">Laje</th><th align="right">Total</th><th align="right">ℓ/flecha</th><th align="right">Limite</th></tr>' +
ib.itens.map(function (jb) { return "<tr><td>" + f(jb.marca) + "</td>" + (jb.semCalculo ? '<td colspan="3">sem cálculo</td>' : '<td align="right">' + e(jb.flechaTotalMm, 1) + " mm</td>" + (jb.balanco ? '<td align="right">—</td><td align="right">' + e(jb.limiteMm, 1) + " mm</td>" : '<td align="right">ℓ/' + Math.round(jb.ellSobreFlecha) + '</td><td align="right">ℓ/' + Math.round(jb.ellSobreLimite) + "</td>")) + "</tr>"; }).join("") + "</table>";
ab = "Flecha total (imediata + diferida, NBR 6118 17.3.2) do conclaje; o motor não tem modelo de placa, então a laje inteira leva a cor pela razão flecha ÷ limite, com o valor rotulado (as " + W + " piores, se houver mais)." + (ib.itens.some(function (jb) { return jb.balanco; }) ? " Laje em balanço: só flecha × limite em mm (o limite vale para 2·Lc)." : "");
} else return { ok: false, motivo: "Modo desconhecido: " + Sa };
Ha();
Za.userData.concVisual = true; Va.scene.add(Za); Z.grupo = Za; Z.cena = Va.scene; Z.ultimo = Ya;
Ba(_a, $a, ab); Ka();
_("Simulação: " + _a + " no 3D (Limpar volta à cena normal).");
return { ok: true, modo: Sa, dados: Ya };
}
function Na(Sa) {
Ia(); Ha(); za(); Z.modo = null; Z.ultimo = null; Z.cena = null;
if (!Sa) _("Simulação limpa: a cena voltou ao normal.");
return true;
}
function Oa() { return { modo: Z.modo, ativo: !!Z.grupo, filhos: Z.grupo ? Z.grupo.children.length : 0, comb: Z.comb, esf: Z.esf, escala: Z.escala }; }
function Pa(Sa) {
Sa = Sa || {};
if (Sa.comb != null) Z.comb[Z.modo === "deformada" ? "def" : "diag"] = Sa.comb;
if (Sa.esforco) { Z.esf = Sa.esforco; Z.comb.diag = Sa.comb || null; }
if (Sa.escala !== undefined) Z.escala[Z.modo === "deformada" ? "def" : "diag"] = Sa.escala;
return Z.modo ? La() : null;
}
function Qa(Sa) {
var Ta = a.BimRibbon; if (!Ta || !Sa) return false;
Ta.acrescentar("estrutura", "Estrutura", "Simulação do cálculo", [
{ id: "conc-sim-def", rotulo: "Deformada", icone: "ciclo", grande: true, dica: "Mostra no 3D a estrutura deformada (vigas e pilares), ampliada por um fator que você ajusta (automático: o maior deslocamento aparece com ~5 % do maior vão), na combinação que escolher (parte da ELS quase permanente; também ELS frequente e cada ELU). A posição original fica em cinza. A flecha rotulada é a elástica imediata, seção bruta, 1ª ordem — NÃO é a de verificação; ao lado vai a do memorial. " + M + ". Precisa do Calcular." },
{ id: "conc-sim-diag", rotulo: "Diagramas", icone: "regua", grande: true, dica: "Diagramas de esforço normal, cortante e momento fletor sobre cada barra no 3D, com a cor pelo sinal e os valores máximos rotulados; você escolhe o esforço e a combinação. O momento é desenhado do lado tracionado; o pilar com flexão nos dois planos é avisado. " + M + ". Precisa do Calcular." },
{ id: "conc-sim-util", rotulo: "Utilização", icone: "camadas", grande: true, dica: "Mapa de cores do aproveitamento de cada peça: verde abaixo de 0,7, amarelo de 0,7 a 1, vermelho acima de 1 ou reprovada/incompleta (o mesmo critério do memorial), com legenda. Precisa do Calcular." },
{ id: "conc-sim-laje", rotulo: "Flecha das\nlajes", icone: "grade", grande: true, dica: "Cada laje na cor da razão flecha ÷ limite (flecha total, imediata + diferida, calculada no conclaje), com o valor e a razão ℓ/flecha rotulados (laje em balanço: flecha × limite em mm). O motor não tem modelo de placa: não há campo de deslocamento, só a flecha máxima por laje. Precisa do Calcular." },
{ id: "conc-sim-limpar", rotulo: "Limpar\nsimulação", icone: "lixeira", grande: true, dica: "Tira da cena tudo o que a simulação desenhou e volta à vista normal." }
]);
Sa["conc-sim-def"] = function () { Ma("deformada"); return true; };
Sa["conc-sim-diag"] = function () { Ma("diagramas"); return true; };
Sa["conc-sim-util"] = function () { Ma("utilizacao"); return true; };
Sa["conc-sim-laje"] = function () { Ma("flecha"); return true; };
Sa["conc-sim-limpar"] = function () { Na(); return true; };
return true;
}
var Ra = {
COR: g, LIM: h, NOME_ESF: l, UNID_ESF: m,
preparar: w, combinacoes: y, combPadraoDeformada: z, combPadraoDiagrama: A,
hermite: B, particularUniforme: C, curvaLocal: D, curvaBarra: E, arredondar125: F,
deformada: O, diagramas: R, utilizacao: U, flecha: X, classeDe: S, rotuloFlecha: K, avisoOrdem: N, gammaZMax: L, AVISO_ORDEM: M,
conferirAssinatura: Y, construir: wa, cadeiaDe: H, LIM_BIAXIAL: k,
ativar: Ma, limpar: Na, estado: Oa, definir: Pa, registrar: Qa
};
a.ConcVisual = Ra;
if (typeof module !== "undefined" && module.exports) module.exports = Ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
