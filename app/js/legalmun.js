/*RA:a77a22fb57bd6da7363515c24843c51b:7585a14722938fe9807b90d1a6806a11*/
(function (a) {
"use strict";
function b(Sa, Ta) {
if (a[Sa]) return a[Sa];
if (typeof require === "function") { try { return require(Ta); } catch (Ua) { } }
return null;
}
function c() { return b("LegalMunDados", "./legalmundados.js"); }
function d() { return b("ArqPranchas", "./arqpranchas.js"); }
function e() { return b("ArqDesenho", "./arqdesenho.js"); }
function f() { return b("ArqPlantas", "./arqplantas.js"); }
function g() { return b("ArqCortes", "./arqcortes.js"); }
function h() { return b("ArqGeo", "./arqgeo.js"); }
function i() { return b("ArqDiagrama", "./arqdiagrama.js"); }
function j() { return b("ArqQuadros", "./arqquadros.js"); }
function k() { return b("AcoPranchas", "./acopranchas.js"); }
function l() { return b("ArqIndices", "./arqindices.js"); }
function m(Sa) { return Array.isArray(Sa) ? Sa : []; }
function n(Sa) { return Sa == null ? "" : String(Sa); }
function o(Sa, Ta) { var Ua = Number(Sa); return Sa != null && Sa !== "" && isFinite(Ua) ? Ua : Ta; }
function p(Sa) { return (typeof Sa === "number" && isFinite(Sa)) ? String(Math.round(Sa * 1000) / 1000) : "NaN"; }
function q(Sa) { return Math.round(Sa * 100) / 100; }
function r(Sa) { return ("0" + Sa).slice(-2); }
function s(Sa) { return n(Sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function t(Sa, Ta) { return Sa == null || !isFinite(Sa) ? "-" : (Math.round(Sa * Math.pow(10, Ta)) / Math.pow(10, Ta)).toFixed(Ta).replace(".", ","); }
function u(Sa) { return t(Sa, 2).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " m²"; }
function v(Sa, Ta) { return Math.sqrt(Sa * Sa + Ta * Ta); }
function w(Sa) { return Sa && Sa.status !== "demolido"; }
function x(Sa) { var Ta = c(); return Ta && Object.prototype.hasOwnProperty.call(Ta.PERFIS, n(Sa)) ? Ta.PERFIS[n(Sa)] : null; }
function y(Sa, Ta) { var Ua = Sa ? Sa.modalidades : []; for (var Va = 0; Va < Ua.length; Va++) if (Ua[Va].id === Ta) return Ua[Va]; return Ua[0] || null; }
var z = ["titulo", "local", "lote", "quadra", "bairro", "proprietario", "projeto", "rt", "desenho", "data", "nota"];
function A(Sa) {
Sa = Sa && typeof Sa === "object" ? Sa : {};
var Ta = x(Sa.prefeitura), Ua = { prefeitura: Ta ? Ta.id : "", modalidade: Ta ? y(Ta, n(Sa.modalidade)).id : "" };
z.forEach(function (Va) { Ua[Va] = n(Sa[Va]).trim().slice(0, 300); });
Ua.rua = n(Sa.rua).trim(); Ua.ruaLateral = n(Sa.ruaLateral).trim();
["distanciaEsquina", "calcada", "faixaServico", "lixeira", "rebaixoDe", "rebaixoAte"].forEach(function (Va) { var Wa = o(typeof Sa[Va] === "string" ? Sa[Va].replace(",", ".") : Sa[Va], null); Ua[Va] = Wa != null && Wa >= 0 ? Wa : null; });
Ua.arvores = (Array.isArray(Sa.arvores) ? Sa.arvores : n(Sa.arvores).split(/[;\s]+/)).map(function (Va) { return o(n(Va).replace(",", "."), null); }).filter(function (Va) { return Va != null && Va >= 0; });
Ua.assinaturaNativ = Sa.assinaturaNativ === true; if (Sa.hachuraAberta === true) Ua.hachuraAberta = true;
Ua.documento = n(Sa.documento); Ua.entregues = {}; Object.keys(Sa.entregues && typeof Sa.entregues === "object" ? Sa.entregues : {}).forEach(function (Va) { if (Sa.entregues[Va]) Ua.entregues[Va] = true; });
return Ua;
}
var B = 0.012;
function C(Sa, Ta) { var Ua = h(); for (var Va = 0; Va < Sa.length; Va++) if (Ua.pontoEmPol(Ta, Sa[Va])) return true; return false; }
function D(Sa) { return h().bbox(Sa); }
function E(Sa) {
var Ta = m(Sa).filter(function (Ya) { return Ya && Ya.length >= 3; }), Ua = Ta.map(D), Va = [], Wa = {};
Ta.forEach(function (Ya, Za) {
var _a = []; Ta.forEach(function (qb, rb) { var sb = Ua[Za], tb = Ua[rb]; if (sb[0] - 0.05 <= tb[2] && sb[2] + 0.05 >= tb[0] && sb[1] - 0.05 <= tb[3] && sb[3] + 0.05 >= tb[1]) _a.push(qb); });
for (var $a = 0; $a < Ya.length; $a++) {
var ab = Ya[$a], bb = Ya[($a + 1) % Ya.length], cb = bb[0] - ab[0], db = bb[1] - ab[1], eb = v(cb, db); if (eb < 1e-6) continue;
var fb = cb / eb, gb = db / eb, hb = [0, eb];
_a.forEach(function (qb) {
if (qb === Ya) return;
for (var rb = 0; rb < qb.length; rb++) {
var sb = qb[rb], tb = qb[(rb + 1) % qb.length], ub = (sb[0] - ab[0]) * -gb + (sb[1] - ab[1]) * fb, vb = (tb[0] - ab[0]) * -gb + (tb[1] - ab[1]) * fb, wb = (sb[0] - ab[0]) * fb + (sb[1] - ab[1]) * gb, xb = (tb[0] - ab[0]) * fb + (tb[1] - ab[1]) * gb;
if (Math.abs(ub) < B * 1.5) hb.push(wb);
if (Math.abs(vb) < B * 1.5) hb.push(xb);
if (ub * vb < 0) hb.push(wb + (xb - wb) * ub / (ub - vb));
}
});
hb = hb.filter(function (qb) { return qb >= -1e-9 && qb <= eb + 1e-9; }).sort(function (qb, rb) { return qb - rb; });
var ib = null, jb = null;
for (var kb = 0; kb + 1 < hb.length; kb++) {
if (hb[kb + 1] - hb[kb] < 1e-4) continue;
var lb = (hb[kb] + hb[kb + 1]) / 2, mb = ab[0] + fb * lb, nb = ab[1] + gb * lb;
var ob = C(_a, [mb - gb * B, nb + fb * B]), pb = C(_a, [mb + gb * B, nb - fb * B]);
if (ob !== pb) { if (ib == null) ib = hb[kb]; jb = hb[kb + 1]; }
else if (ib != null) { Xa(ab, fb, gb, ib, jb); ib = null; }
}
if (ib != null) Xa(ab, fb, gb, ib, jb);
}
});
function Xa(Ya, Za, _a, $a, ab) {
if (ab - $a < 0.02) return;
var bb = [Ya[0] + Za * $a, Ya[1] + _a * $a], cb = [Ya[0] + Za * ab, Ya[1] + _a * ab], db = [bb, cb].map(function (eb) { return Math.round(eb[0] * 50) + "," + Math.round(eb[1] * 50); }).sort().join("|");
if (Wa[db]) return; Wa[db] = 1; Va.push([bb, cb]);
}
return F(Va);
}
function F(Sa) {
var Ta = Sa.map(function (Va) { var Wa = Va[1][0] - Va[0][0], Xa = Va[1][1] - Va[0][1], Ya = v(Wa, Xa), Za = Wa / Ya, _a = Xa / Ya; if (Za < -1e-3 || (Math.abs(Za) <= 1e-3 && _a < 0)) { Za = -Za; _a = -_a; }
var $a = Va[0][0] * Za + Va[0][1] * _a, ab = Va[1][0] * Za + Va[1][1] * _a; return { ux: Za, uz: _a, h: -Va[0][0] * _a + Va[0][1] * Za, a: Math.min($a, ab), b: Math.max($a, ab) }; }), Ua = [];
Ta.sort(function (Va, Wa) { return Va.a - Wa.a; });
Ta.forEach(function (Va) {
for (var Wa = 0; Wa < Ua.length; Wa++) { var Xa = Ua[Wa]; if (Math.abs(Xa.ux * Va.uz - Xa.uz * Va.ux) < 1e-3 && Math.abs(Xa.h - Va.h) < B && Va.a <= Xa.b + B * 2) { Xa.b = Math.max(Xa.b, Va.b); return; } }
Ua.push(Va);
});
return Ua.map(function (Va) { function Wa(Xa) { return [Va.ux * Xa - Va.uz * Va.h, Va.uz * Xa + Va.ux * Va.h]; } return [Wa(Va.a), Wa(Va.b)]; });
}
function G(Sa) {
var Ta = Sa.map(function (bb) { return [bb[0], bb[1]]; }), Ua = [];
while (Ta.length) {
var Va = Ta.shift(), Wa = [Va[0], Va[1]], Xa = true;
while (Xa && v(Wa[0][0] - Wa[Wa.length - 1][0], Wa[0][1] - Wa[Wa.length - 1][1]) > 0.05) {
var Ya = Wa[Wa.length - 1], Za = null, _a; Xa = false;
for (_a = 0; _a < Ta.length; _a++) for (var $a = 0; $a < 2; $a++) { var ab = v(Ta[_a][$a][0] - Ya[0], Ta[_a][$a][1] - Ya[1]); if (ab < 0.05 && (!Za || ab < Za.e)) Za = { i: _a, j: $a, e: ab }; }
if (Za) { Wa.push(Ta[Za.i][1 - Za.j]); Ta.splice(Za.i, 1); Xa = true; }
}
if (Wa.length > 3 && v(Wa[0][0] - Wa[Wa.length - 1][0], Wa[0][1] - Wa[Wa.length - 1][1]) <= 0.05) { Wa.pop(); Ua.push(Wa); }
}
return Ua;
}
function H(Sa) {
var Ta = G(E(Sa)), Ua = m(Sa);
return Ta.filter(function (Va) {
for (var Wa = 0; Wa < Va.length; Wa++) { var Xa = Va[Wa], Ya = Va[(Wa + 1) % Va.length], Za = v(Ya[0] - Xa[0], Ya[1] - Xa[1]); if (Za < 0.03) continue; var _a = [(Xa[0] + Ya[0]) / 2, (Xa[1] + Ya[1]) / 2], $a = (Ya[1] - Xa[1]) / Za * B * 1.5, ab = -(Ya[0] - Xa[0]) / Za * B * 1.5, bb = [_a[0] + $a, _a[1] + ab]; if (!h().pontoEmPol(bb, Va)) bb = [_a[0] - $a, _a[1] - ab]; return !C(Ua, bb); }
return false;
});
}
function I(Sa) {
var Ta = [];
G(E(Sa)).forEach(function (Ua) {
var Va = Ua.length, Wa = h(); if (Va < 6) return;
for (var Xa = 0; Xa < Va; Xa++) {
var Ya = Ua[Xa], Za = Ua[(Xa + 1) % Va], _a = Ua[(Xa + 2) % Va], $a = Ua[(Xa + 3) % Va], ab = Ua[(Xa + 4) % Va], bb = v(_a[0] - Za[0], _a[1] - Za[1]), cb = v($a[0] - _a[0], $a[1] - _a[1]);
if (bb > 0.3 || cb > 0.3 || bb < 0.02 || cb < 0.02 || v(Za[0] - Ya[0], Za[1] - Ya[1]) < 0.6 || v(ab[0] - $a[0], ab[1] - $a[1]) < 0.6) continue;
if (Math.abs((_a[0] - Za[0]) * ($a[0] - _a[0]) + (_a[1] - Za[1]) * ($a[1] - _a[1])) > 0.05 * bb * cb) continue;
var db = [Za[0] + $a[0] - _a[0], Za[1] + $a[1] - _a[1]], eb = [(Za[0] + $a[0]) / 2 * 0.5 + db[0] * 0.5, (Za[1] + $a[1]) / 2 * 0.5 + db[1] * 0.5]; if (!Wa.pontoEmPol(eb, Ua)) Ta.push([Za, _a, $a, db]);
}
});
return Ta;
}
function J(Sa) {
var Ta = Sa.map(function (Za, _a) { return { s: Za, g: _a }; }), Ua, Va; function Wa(Za) { while (Ta[Za].g !== Za) Za = Ta[Za].g; return Za; }
function Xa(Za, _a) { return Za.some(function ($a) { return _a.some(function (ab) { return v($a[0] - ab[0], $a[1] - ab[1]) < 0.05; }); }); }
for (Ua = 0; Ua < Ta.length; Ua++) for (Va = Ua + 1; Va < Ta.length; Va++) if (Wa(Ua) !== Wa(Va) && Xa(Ta[Ua].s, Ta[Va].s)) Ta[Wa(Va)].g = Wa(Ua);
var Ya = {}; Ta.forEach(function (Za, _a) { var $a = Wa(_a); (Ya[$a] = Ya[$a] || []).push(Za.s); });
return Object.keys(Ya).reduce(function (Za, _a) { var $a = D([].concat.apply([], Ya[_a])); return Math.max($a[2] - $a[0], $a[3] - $a[1]) < 0.35 ? Za : Za.concat(Ya[_a]); }, []);
}
function K(Sa, Ta, Ua, Va) {
var Wa = m(Sa).filter(function (mb) { return mb && mb.length >= 3; }), Xa = m(Ta), Ya = Va * Math.PI / 180, Za = Math.cos(Ya), _a = Math.sin(Ya), $a = [], ab = Infinity, bb = -Infinity;
function cb(mb) { return mb.map(function (nb) { return [nb[0] * Za + nb[1] * _a, -nb[0] * _a + nb[1] * Za]; }); }
var db = Wa.map(cb), eb = Xa.map(cb);
db.forEach(function (mb) { mb.forEach(function (nb) { ab = Math.min(ab, nb[1]); bb = Math.max(bb, nb[1]); }); });
function fb(mb, nb) { var ob = []; for (var pb = 0; pb < mb.length; pb++) { var qb = mb[pb], rb = mb[(pb + 1) % mb.length]; if ((qb[1] > nb) !== (rb[1] > nb)) ob.push(qb[0] + (nb - qb[1]) / (rb[1] - qb[1]) * (rb[0] - qb[0])); } ob.sort(function (ub, vb) { return ub - vb; }); var sb = []; for (var tb = 0; tb + 1 < ob.length; tb += 2) sb.push([ob[tb], ob[tb + 1]]); return sb; }
function gb(mb, nb) { mb.sort(function (pb, qb) { return pb[0] - qb[0]; }); var ob = []; mb.forEach(function (pb) { var qb = ob[ob.length - 1]; if (qb && pb[0] <= qb[1] + nb) qb[1] = Math.max(qb[1], pb[1]); else ob.push(pb.slice()); }); return ob; }
for (var hb = Math.ceil(ab / Ua); hb * Ua < bb; hb++) {
var ib = hb * Ua + 1e-7, jb = [], kb = [];
db.forEach(function (mb) { jb = jb.concat(fb(mb, ib)); }); eb.forEach(function (mb) { kb = kb.concat(fb(mb, ib)); });
jb = gb(jb, 0.03); kb = gb(kb, 0.03);
jb.forEach(function (mb) {
var nb = mb[0];
kb.forEach(function (ob) { if (ob[1] <= nb || ob[0] >= mb[1]) return; if (ob[0] - nb > 0.01) lb(nb, ob[0], ib); nb = Math.max(nb, ob[1]); });
if (mb[1] - nb > 0.01) lb(nb, mb[1], ib);
});
}
function lb(mb, nb, ob) { $a.push([mb * Za - ob * _a, mb * _a + ob * Za, nb * Za - ob * _a, nb * _a + ob * Za]); }
return $a;
}
function L(Sa) {
var Ta = h(), Ua = m(Sa), Va = Ua.map(function (cb, db) { return db; }), Wa = Ua.map(D);
function Xa(cb) { while (Va[cb] !== cb) cb = Va[cb]; return cb; }
function Ya(cb, db) {
var eb, fb; for (eb = 0; eb < cb.length; eb++) if (Ta.distPolSeg(db, cb[eb], cb[(eb + 1) % cb.length]) < B * 2) return true;
for (fb = 0; fb < db.length; fb++) if (Ta.pontoEmPol(db[fb], cb)) return true;
return Ta.pontoEmPol(cb[0], db);
}
for (var Za = 0; Za < Ua.length; Za++) for (var _a = Za + 1; _a < Ua.length; _a++) {
if (Xa(Za) === Xa(_a)) continue;
var $a = Wa[Za], ab = Wa[_a]; if ($a[0] - 0.05 > ab[2] || $a[2] + 0.05 < ab[0] || $a[1] - 0.05 > ab[3] || $a[3] + 0.05 < ab[1]) continue;
if (Ya(Ua[Za], Ua[_a])) Va[Xa(_a)] = Xa(Za);
}
var bb = {}; Ua.forEach(function (cb, db) { var eb = Xa(db); (bb[eb] = bb[eb] || []).push(cb); });
return Object.keys(bb).map(function (cb) { return bb[cb]; });
}
function M(Sa, Ta) {
var Ua = h(), Va = 0, Wa = 0;
for (var Xa = 0; Xa < Sa.length; Xa++) {
var Ya = Sa[Xa], Za = Sa[(Xa + 1) % Sa.length], _a = v(Za[0] - Ya[0], Za[1] - Ya[1]), $a = Math.max(1, Math.round(_a / 0.1)); Va += _a;
for (var ab = 0; ab < $a; ab++) {
var bb = (ab + 0.5) / $a, cb = [Ya[0] + (Za[0] - Ya[0]) * bb, Ya[1] + (Za[1] - Ya[1]) * bb];
if (Ta.some(function (db) { return Ua.pontoEmPol(cb, db.pts) || db.pts.some(function (eb, fb) { return Ua.distPontoSeg(cb, eb, db.pts[(fb + 1) % db.pts.length]) < 0.06; }); })) Wa += _a / $a;
}
}
return Va > 0 ? Wa / Va : 0;
}
var N = /(varanda|garagem|sacada|alpendre|abrigo|terra[cç]o|pergolad|area aberta|área aberta|p[oó]rtico|marquise|deck)/i;
function O(Sa, Ta, Ua) {
if (M(Sa.pts, Ta) >= 0.85) return false;
if (N.test(n(Sa.nome))) return true;
return M(Sa.pts, Ta.concat(Ua.filter(function (Va) { return Va !== Sa; }))) < 0.85;
}
function P(Sa, Ta) { var Ua = h(); return Ta.length ? Math.max(0, Ua.uniaoArea(Sa) + Ua.uniaoArea(Ta) - Ua.uniaoArea(Sa.concat(Ta))) : 0; }
function Q(Sa) { var Ta = l().PERMEAVEL_RE, Ua = Sa.params || {}; return Ua.permeavel === true || Ua.permeavel === "true" || Ua.permeavel === 1 || Ua.permeavel === "1" || Ta.test(n(Sa.piso)) || Ta.test(n(Sa.nome)); }
function R(Sa) {
var Ta = h(), Ua = Sa.dados, Va = Sa.depois || Ua, Wa = Math.max(1, m(Ua.pavimentos).length), Xa = [], Ya = [], Za = Sa.legal || {};
var _a = m(Ua.telhados).filter(w).map(function (Fb) { return Fb.pts; }).filter(function (Fb) { return m(Fb).length >= 3; });
var $a = m(Va.ambientes).filter(w).filter(function (Fb) { return !Q(Fb); });
for (var ab = 0; ab < Wa; ab++) {
var bb = m(Ua.paredes).filter(function (Fb) { return w(Fb) && !Fb.muro && (Fb.pav || 0) === ab; }), cb = $a.filter(function (Fb) { return (Fb.pav || 0) === ab; });
var db = _a.concat(m(Ua.lajes).filter(function (Fb) { return w(Fb) && (!Fb.piso || (Fb.pav || 0) > ab); }).map(function (Fb) { return Fb.pts; }), $a.filter(function (Fb) { return (Fb.pav || 0) > ab; }).map(function (Fb) { return Fb.pts; }));
var eb = [], fb = [], gb = [], hb = {};
cb.forEach(function (Fb) {
var Gb = Za.abertos && Za.abertos[Fb.id] != null ? !!Za.abertos[Fb.id] : O(Fb, bb, cb);
if (!Gb) { eb.push(Fb); return; }
if (db.length && P([Fb.pts], db) < 0.5 * Ta.areaPol(Fb.pts)) gb.push(Fb); else fb.push(Fb);
});
var ib = eb.map(function (Fb) { return Fb.pts; }), jb = [];
bb.forEach(function (Fb) { if (ib.length ? eb.some(function (Gb) { return T(Fb.pts, Gb.pts); }) : true) { hb[Fb.id] = 1; } });
var kb = bb.filter(function (Fb) { return hb[Fb.id]; }).map(function (Fb) { return Fb.pts; });
if (ib.length) ib = ib.concat(kb);
var lb = fb.map(function (Fb) { return Fb.pts; });
bb.forEach(function (Fb) { if (hb[Fb.id] || !ib.length) return; if (fb.some(function (Gb) { return T(Fb.pts, Gb.pts); })) lb.push(Fb.pts); else jb.push(Fb); });
if (fb.length) m(Ua.pilares).forEach(function (Fb) { if (w(Fb) && (Fb.pav || 0) === ab && fb.some(function (Gb) { return T(Fb.pts, Gb.pts); })) lb.push(Fb.pts); });
var mb = 0, nb = 0, ob = [];
if (ib.length) H(ib.concat(jb.map(function (Fb) { return Fb.pts; }), lb)).forEach(function (Fb) {
var Gb = Ta.areaPol(Fb); if (Gb < 0.3) { ib.push(Fb); return; }
var Hb = ab === 0 ? [Fb] : m(Ua.lajes).filter(function (Ib) { return w(Ib) && Ib.piso && (Ib.pav || 0) === ab; }).map(function (Ib) { return Ib.pts; });
if (P([Fb], Hb) >= 0.5 * Gb && (!db.length || P([Fb], db) >= 0.5 * Gb)) { ib.push(Fb); mb += Gb; } else { nb += Gb; ob.push(Fb); }
});
if (mb > 0) { jb = jb.filter(function (Fb) { if (!S(Fb.pts, ib.slice(eb.length + kb.length))) return true; ib.push(Fb.pts); return false; }); Ya.push((n((m(Ua.pavimentos)[ab] || {}).nome) || "Térreo") + ": contei como área fechada " + u(q(mb)) + " cercados por parede e sem ambiente criado. Crie os ambientes para conferir."); }
var pb = ob.length ? jb.filter(function (Fb) { return S(Fb.pts, ob); }).map(function (Fb) { return Fb.pts; }) : []; if (pb.length) jb = jb.filter(function (Fb) { return pb.indexOf(Fb.pts) < 0; });
if (nb > 0) Ya.push((n((m(Ua.pavimentos)[ab] || {}).nome) || "Térreo") + ": " + u(q(nb)) + " cercados por parede, sem piso ou sem cobertura no modelo, ficaram fora da área construída.");
ib = ib.concat(ib.length ? I(ib) : []);
if (ab === 0 && _a.length) {
var qb = ib.concat(lb, gb.map(function (Fb) { return Fb.pts; }), $a.filter(function (Fb) { return (Fb.pav || 0) > 0; }).map(function (Fb) { return Fb.pts; }), m(Ua.paredes).filter(function (Fb) { return w(Fb) && !Fb.muro && (Fb.pav || 0) > 0; }).map(function (Fb) { return Fb.pts; }));
var rb = Ta.uniaoArea(_a.concat(qb)) - Ta.uniaoArea(qb);
if (ib.length && rb > 1) { lb = lb.concat(_a); Ya.push("O telhado cobre " + u(q(rb)) + " sem ambiente desenhado embaixo: contei como área coberta aberta. Desenhe o ambiente (varanda, garagem) para a área sair pelo contorno certo."); }
}
var sb = Ta.uniaoArea(ib), tb = Ta.uniaoArea(ib.concat(lb));
if (gb.length) Ya.push("Sem cobertura no modelo, não contei como área construída: " + gb.map(function (Fb) { return Fb.nome + " (" + u(q(Ta.areaPol(Fb.pts))) + ")"; }).join(", ") + ".");
Xa.push({ pav: ab, nome: n((m(Ua.pavimentos)[ab] || {}).nome) || (ab ? "Pavimento " + (ab + 1) : "Térreo"), fechada: q(sb), aberta: q(Math.max(0, tb - sb)), total: q(sb) + q(Math.max(0, tb - sb)), polF: ib, polA: lb, soltas: jb, vazios: ob, cerca: pb, ambF: eb, ambA: fb });
}
var ub = { fechada: 0, aberta: 0 }; Xa.forEach(function (Fb) { ub.fechada += Fb.fechada; ub.aberta += Fb.aberta; });
var vb = Sa.idx || {}, wb = q(ub.fechada + ub.aberta), xb = vb.areas ? vb.areas.total : null;
if (!Xa.some(function (Fb) { return Fb.polF.length; })) Ya.push("O modelo não tem ambiente fechado delimitado: sem ele não dá para medir a área coberta. Crie os ambientes (sala, quarto...).");
if (xb != null && wb && Math.abs(xb - wb) > 0.05 * Math.max(1, wb) * 0.2) Ya.push("Área construída do quadro: " + u(wb) + "; pela conta geral do modelo (com piso descoberto e sem telhado solto): " + u(xb) + ". A diferença vem de piso sem cobertura ou de telhado sem ambiente.");
var yb = [], zb = []; Xa.forEach(function (Fb) { yb = yb.concat(Fb.polF, Fb.polA); zb = zb.concat(Fb.soltas.map(function (Gb) { return Gb.pts; })); });
var Ab = zb.length && yb.length ? Ta.uniaoArea(yb.concat(zb)) - Ta.uniaoArea(yb) : 0;
var Bb = {}; m(vb.murosDivisa).forEach(function (Fb) { Bb[Fb] = 1; });
var Cb = []; Xa.forEach(function (Fb) { Fb.soltas.forEach(function (Gb) { if (!Bb[Gb.id]) Cb.push(Gb.pts); }); });
var Db = Cb.length && yb.length ? Ta.uniaoArea(yb.concat(Cb)) - Ta.uniaoArea(yb) : 0, Eb = vb.projecao ? q(vb.projecao.depois - Db) : null;
if (Ab > 0.5 && Eb != null) Ya.push("Paredes que não encostam em cômodo nenhum (muro da divisa ou revestimento por fora), " + u(q(Ab)) + ", não entraram na área construída nem na taxa de ocupação.");
return { pavimentos: Xa, fechada: q(ub.fechada), aberta: q(ub.aberta), total: wb, terreno: vb.terreno ? vb.terreno.area : null, ocupacao: Eb, ocupacaoPct: Eb != null && vb.terreno && vb.terreno.area ? q(Eb / vb.terreno.area * 100) : vb.ocupacaoPct,
permeavel: vb.permeavel ? vb.permeavel.area : null, permeavelPct: vb.permeavelPct, aproveitamento: vb.terreno && vb.terreno.area ? q(wb / vb.terreno.area) : null, avisos: Ya };
}
function S(Sa, Ta) { return Ta.some(function (Ua) { return T(Sa, Ua); }); }
function T(Sa, Ta) { var Ua = h(), Va; for (Va = 0; Va < Sa.length; Va++) if (Ua.distPolSeg(Ta, Sa[Va], Sa[(Va + 1) % Sa.length]) < 0.06) return true; return Sa.some(function (Wa) { return Ua.pontoEmPol(Wa, Ta); }); }
function U(Sa) {
var Ta = [], Ua = /(grama|gramado|jardim|canteiro|terra|solo|vegeta|seixo|brita drenante)/i;
m(Sa.dados.terreno.subregioes).forEach(function (Va) { if (Ua.test(n(Va.material)) || l().PERMEAVEL_RE.test(n(Va.nome))) Ta.push({ nome: n(Va.nome) || n(Va.material), material: n(Va.material), pts: Va.pts }); });
m((Sa.depois || Sa.dados).ambientes).filter(w).forEach(function (Va) { if (Q(Va)) Ta.push({ nome: Va.nome, material: n(Va.piso), pts: Va.pts }); });
return Ta.filter(function (Va) { return m(Va.pts).length >= 3; });
}
function V(Sa) {
var Ta = e().estilo(Sa);
Ta.camadas["LEG-PERIMETRO"] = { mm: 0.5, dash: null, cor: "#000" }; Ta.camadas["LEG-FIO"] = { mm: 0.18, dash: null, cor: "#000" }; Ta.camadas["LEG-DIVISA"] = { mm: 0.35, dash: null, cor: "#000" }; Ta.camadas["LEG-SUAVE"] = { mm: 0.18, dash: null, cor: "#000" };
Ta.camadas["LEG-FAIXA"] = { mm: 0.18, dash: "3 1", cor: "#000" }; Ta.camadas["LEG-PROJECAO"] = { mm: 0.25, dash: "1.6 1", cor: "#000" }; Ta.camadas["ARQ-HACHURA-LEG"] = { mm: 0.13, dash: null, cor: "#7d7d7d" }; Ta.camadas["ARQ-HACHURA-GRAMA"] = { mm: 0.18, dash: null, cor: "#5b7a4c" }; Ta.camadas["LEG-VERDE"] = { mm: 0.18, dash: null, cor: "#3c7a2a" };
return Ta;
}
function W(Sa, Ta, Ua, Va, Wa) {
Sa.texto(Ta, Ua + 4, Va, 4, { peso: 0.12 });
if (Wa) Sa.texto(Ta, Ua + 8.2, "ESCALA: 1/" + Wa, 2.5);
}
function X(Sa, Ta, Ua, Va) {
var Wa = i(), Xa = Wa.marca(Sa), Ya = Va(), Za = Wa.recorte(Sa, Xa, Wa.marca(Sa));
if (Za.box) W(Sa, Za.box[0], Za.box[3] + 5, Ta, Ua);
return Ya;
}
function Y(Sa, Ta, Ua, Va, Wa) { var Xa = Ta.Pp(Ua), Ya = Ta.Pp(Va); Sa.linha(Xa[0], Xa[1], Ya[0], Ya[1], Wa); }
function Z(Sa, Ta) {
var Ua = h(), Va = Ua.bbox(Sa), Wa = null, Xa = Math.max((Va[2] - Va[0]) / 40, (Va[3] - Va[1]) / 40, 0.05);
for (var Ya = Va[0] + Xa / 2; Ya < Va[2]; Ya += Xa) for (var Za = Va[1] + Xa / 2; Za < Va[3]; Za += Xa) {
var _a = [Ya, Za]; if (!Ua.pontoEmPol(_a, Sa) || C(Ta, _a)) continue; var $a = Infinity;
[Sa].concat(Ta).forEach(function (ab) { for (var bb = 0; bb < ab.length; bb++) $a = Math.min($a, Ua.distPontoSeg(_a, ab[bb], ab[(bb + 1) % ab.length])); });
if (!Wa || $a > Wa.e) Wa = { p: _a, e: $a };
}
return Wa && Wa.p;
}
function _(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = e(), Za = h(), _a = Za.bbox(Ua.map(function (jb) { return Ta.Pp(jb); })), $a = 0, ab = Ta.Pp(Za.centroide(Ua));
if (Xa) ab = Ta.Pp(Xa);
else if (!Za.pontoEmPol(Za.centroide(Ua), Ua)) ab = [(_a[0] + _a[2]) / 2, (_a[1] + _a[3]) / 2];
Va.forEach(function (jb) { $a = Math.max($a, Ya.largTexto(jb, Wa)); });
var bb = Va.length * Wa * 1.35, cb = $a + 2 > _a[2] - _a[0] && _a[3] - _a[1] > _a[2] - _a[0], db = cb ? bb : $a, eb = cb ? $a : bb;
var fb = [[0, 0]], gb; for (gb = 1; gb <= 8; gb++) fb.push([0, gb * 2.5], [0, -gb * 2.5], [gb * 2.5, 0], [-gb * 2.5, 0], [gb * 2.5, gb * 2.5], [-gb * 2.5, -gb * 2.5]);
var hb = null; fb.some(function (jb) {
var kb = ab[0] + jb[0], lb = ab[1] + jb[1], mb = [kb - db / 2 - 0.8, lb - eb / 2 - 0.6, kb + db / 2 + 0.8, lb + eb / 2 + 0.6];
if (mb[0] < _a[0] || mb[2] > _a[2] || mb[1] < _a[1] || mb[3] > _a[3] || !Sa.livre(mb, 0.2)) return false; hb = [kb, lb]; return true;
});
var ib = !hb; if (!hb) hb = ab;
Ya.mascara(Sa, [hb[0] - db / 2 - 0.8, hb[1] - eb / 2 - 0.5, hb[0] + db / 2 + 0.8, hb[1] + eb / 2 + 0.5]);
Va.forEach(function (jb, kb) {
var lb = -bb / 2 + Wa * 1.35 * (kb + 0.5);
if (cb) Sa.texto(hb[0] + lb + Wa * 0.36, hb[1], jb, Wa, { al: "C", rot: -90 }); else Sa.texto(hb[0], hb[1] + lb + Wa * 0.36, jb, Wa, { al: "C" });
});
return !ib;
}
function $(Sa, Ta, Ua, Va, Wa) {
var Xa = h(), Ya = Ua.map(function (lb) { return Ta.Pp(lb); }), Za = Xa.bbox(Ya), _a = Xa.areaPol(Ya), $a = Math.max(1.7, Math.sqrt(_a / 5000)) * (Wa || 1), ab = 0, bb = 0, cb = Va.map(function (lb) { return lb.map(function (mb) { return Ta.Pp(mb); }); });
for (var db = Za[1] + $a / 2; db < Za[3]; db += $a, bb++) for (var eb = Za[0] + (bb % 2 ? $a : $a / 2), fb = 0; eb < Za[2]; eb += $a, fb++) {
ab = (fb * 7 + bb * 13) % 8; var gb = ab * Math.PI / 8 + 0.3, hb = eb + ((fb * 5 + bb * 3) % 7 - 3) * $a * 0.08, ib = db + ((fb * 3 + bb * 5) % 7 - 3) * $a * 0.08, jb = Math.cos(gb) * 0.35, kb = Math.sin(gb) * 0.35;
if (!Xa.pontoEmPol([hb, ib], Ya) || C(cb, [hb, ib])) continue;
Sa.linha(hb - jb, ib - kb, hb + jb, ib + kb, "ARQ-HACHURA-GRAMA");
}
}
function aa(Sa) {
var Ta = Sa.idx, Ua = Ta.terreno && Ta.terreno.contorno, Va = Ta.ladoFrente; if (!Ua || Va == null || Va < 0) return null;
var Wa = Ua[Va], Xa = Ua[(Va + 1) % Ua.length], Ya = v(Xa[0] - Wa[0], Xa[1] - Wa[1]) || 1, Za = [(Xa[0] - Wa[0]) / Ya, (Xa[1] - Wa[1]) / Ya], _a = [Za[1], -Za[0]], $a = [(Wa[0] + Xa[0]) / 2 + _a[0] * 0.05, (Wa[1] + Xa[1]) / 2 + _a[1] * 0.05];
if (h().pontoEmPol($a, Ua)) _a = [-_a[0], -_a[1]];
var ab = [_a[1], -_a[0]]; if (ab[0] * Za[0] + ab[1] * Za[1] < 0) { var bb = Wa; Wa = Xa; Xa = bb; Za = [-Za[0], -Za[1]]; }
return { a: Wa, b: Xa, u: Za, v: _a, L: Ya, P: function (cb, db) { return [Wa[0] + Za[0] * cb + _a[0] * db, Wa[1] + Za[1] * cb + _a[1] * db]; } };
}
function ba(Sa, Ta) {
var Ua = null, Va = {}; m(Sa.dados.paredes).forEach(function (Wa) { Va[Wa.id] = Wa; });
m(Sa.dados.vaos).forEach(function (Wa) {
if (!w(Wa) || !(Wa.largura >= 2.2)) return; var Xa = Va[Wa.parede]; if (!Xa) return;
var Ya = Math.cos(o(Xa.rotY, 0)), Za = -Math.sin(o(Xa.rotY, 0)); if (Math.abs(Ya * Ta.u[0] + Za * Ta.u[1]) < 0.95) return;
var _a = (Wa.x - Ta.a[0]) * Ta.u[0] + (Wa.z - Ta.a[1]) * Ta.u[1], $a = -((Wa.x - Ta.a[0]) * Ta.v[0] + (Wa.z - Ta.a[1]) * Ta.v[1]);
if ($a < -0.5 || $a > 12) return; if (!Ua || $a < Ua.o) Ua = { o: $a, de: _a - Wa.largura / 2, ate: _a + Wa.largura / 2 };
});
return Ua;
}
function ca(Sa) { var Ta = Sa.legal, Ua = o(Ta.calcada, o(Sa.op.passeio, null)); return Ua != null && Ua > 0 ? Ua : 2; }
function da(Sa, Ta, Ua, Va, Wa) {
var Xa = e(), Ya = h(), Za = Ya.bbox(Ua), _a = Xa.S.afastamento1(), $a = Xa.S.entreCadeias(Ta.den); Xa.escalaCota(Sa, Ta.den);
var ab = [Za[0], Za[2]], bb = [Za[1], Za[3]]; Va.forEach(function (ib) { var jb = Ya.bbox([].concat.apply([], ib)); ab.push(jb[0], jb[2]); bb.push(jb[1], jb[3]); });
function cb(ib, jb, kb) { ib = ib.filter(function (mb) { return mb >= jb - 1e-6 && mb <= kb + 1e-6; }).sort(function (mb, nb) { return mb - nb; }); var lb = []; ib.forEach(function (mb) { if (!lb.length || mb - lb[lb.length - 1] > 0.06) lb.push(mb); }); if (kb - lb[lb.length - 1] > 1e-6 && lb.length > 1) lb[lb.length - 1] = kb; return lb; }
ab = cb(ab, Za[0], Za[2]); bb = cb(bb, Za[1], Za[3]);
function db(ib, jb, kb) { return Sa.cadeia(ib, jb, kb, { offs: [jb + (jb > 0 ? 1 : -1) * 4.5, jb + (jb > 0 ? 1 : -1) * 7], desde: ib.map(function () { return Xa.S.COTA.linha_de_chamada.do_objeto_mm; }) }); }
function eb(ib, jb, kb, lb) { var mb = ib.map(function (qb) { return Ta.P(qb, jb); }), nb = []; for (var ob = 0; ob + 1 < ib.length; ob++) nb.push(Xa.cotaTxt(ib[ob + 1] - ib[ob])); var pb = db(mb, kb * lb, nb); return typeof pb === "number" ? Math.abs(pb) : lb; }
function fb(ib, jb, kb, lb) { var mb = ib.slice().reverse(), nb = mb.map(function (rb) { return Ta.P(jb, rb); }), ob = []; for (var pb = 0; pb + 1 < mb.length; pb++) ob.push(Xa.cotaTxt(mb[pb] - mb[pb + 1])); var qb = db(nb, kb * lb, ob); return typeof qb === "number" ? Math.abs(qb) : lb; }
var gb = Wa.topo !== false, hb;
if (gb) { hb = ab.length > 2 ? eb(ab, Za[1], 1, _a) + $a : _a; eb([Za[0], Za[2]], Za[1], 1, hb); }
else { hb = ab.length > 2 ? eb(ab, Za[3], -1, _a) + $a : _a; eb([Za[0], Za[2]], Za[3], -1, hb); }
if (Wa.esq !== false) { hb = bb.length > 2 ? fb(bb, Za[0], 1, _a) + $a : _a; fb([Za[1], Za[3]], Za[0], 1, hb); }
else { hb = bb.length > 2 ? fb(bb, Za[2], -1, _a) + $a : _a; fb([Za[1], Za[3]], Za[2], -1, hb); }
}
function ea(Sa, Ta) { var Ua = Sa.idx.terreno.contorno, Va = h().bbox(Ua), Wa = e().mapa(Va, 60, 60, 1000 / Ta); Wa.den = Ta; return Wa; }
function fa(Sa) { if (!Sa) return {}; return Math.abs(Sa.v[1]) >= Math.abs(Sa.v[0]) ? { topo: Sa.v[1] > 0 } : { esq: Sa.v[0] > 0 }; }
function ga(Sa, Ta, Ua, Va, Wa) {
if (!Va) return; var Xa = e(), Ya = Ua.legal, Za = ca(Ua), _a = Ta.k, $a = 1.0;
function ab(xb, yb, zb, Ab) { var Bb = Ta.Pp(Va.P(xb, yb)), Cb = Ta.Pp(Va.a), Db = Ta.Pp(Va.b), Eb = Math.atan2(Db[1] - Cb[1], Db[0] - Cb[0]) * 180 / Math.PI; if (Eb > 90.5) Eb -= 180; if (Eb <= -90) Eb += 180; if (Math.abs(Math.abs(Eb) - 90) < 1) Eb = -90; Sa.texto(Bb[0], Bb[1], zb, Ab, { al: "C", rot: Eb, meio: true }); }
Y(Sa, Ta, Va.P(-$a, Za), Va.P(Va.L + $a, Za), "LEG-DIVISA");
if (!Wa) { ab(Va.L * 0.5, Za / 2, "Calçada", 2.5); ab(Va.L * 0.5, Za + 4.5 / _a, Ya.rua || "Rua", 3); return; }
var bb = Ya.faixaServico, cb = Ya.rebaixoDe != null && Ya.rebaixoAte > Ya.rebaixoDe ? { de: Ya.rebaixoDe, ate: Ya.rebaixoAte } : ba(Ua, Va), db = [];
if (Ua.corteAA) { var eb = Ua.corteAA.eixo === "x" ? [Va.a[0], Ua.corteAA.coord] : [Ua.corteAA.coord, Va.a[1]], fb = (eb[0] - Va.a[0]) * Va.u[0] + (eb[1] - Va.a[1]) * Va.u[1]; db.push([fb - 0.3, fb + 0.3]); }
if (bb > 0 && bb < Za) Y(Sa, Ta, Va.P(-$a, Za - bb), Va.P(Va.L + $a, Za - bb), "LEG-FAIXA");
var gb = bb > 0 && bb < Za ? bb : Math.min(0.7, Za / 2);
if (cb) {
var hb = 0.5; Y(Sa, Ta, Va.P(cb.de, Za - gb), Va.P(cb.de, Za), "LEG-SUAVE"); Y(Sa, Ta, Va.P(cb.ate, Za - gb), Va.P(cb.ate, Za), "LEG-SUAVE"); Y(Sa, Ta, Va.P(cb.de, Za - gb), Va.P(cb.ate, Za - gb), "LEG-SUAVE");
Y(Sa, Ta, Va.P(cb.de, Za - gb), Va.P(cb.de - hb, Za), "LEG-SUAVE"); Y(Sa, Ta, Va.P(cb.ate, Za - gb), Va.P(cb.ate + hb, Za), "LEG-SUAVE");
db.push([cb.de - hb, cb.ate + hb]);
var ib = Ta.Pp(Va.P(cb.de, Za)), jb = Ta.Pp(Va.P(cb.ate, Za)), kb = ha(Sa, Ta, Va, Za, cb.de, cb.ate); void ib; void jb; void kb;
ab((cb.de + cb.ate) / 2, Za - gb / 2, "Rebaixo", Math.min(2.5, gb * _a * 0.5));
Ua.legalFeito.rebaixo = true;
}
if (Ya.lixeira != null && Ya.lixeira <= Va.L) {
var lb = [Va.P(Ya.lixeira - 0.4, Za - 0.5), Va.P(Ya.lixeira + 0.4, Za - 0.5), Va.P(Ya.lixeira + 0.4, Za - 0.05), Va.P(Ya.lixeira - 0.4, Za - 0.05)].map(Ta.Pp); Sa.poli(lb, "LEG-SUAVE", true);
ab(Ya.lixeira, bb > 0.55 ? Za - bb - 1.9 / _a : Za - 0.5 - 1.9 / _a, "Lixeira", 2.5); if (cb && Ya.lixeira + 0.4 > cb.de - 0.5 && Ya.lixeira - 0.4 < cb.ate + 0.5) Ua.legalFeito.lixeiraNoRebaixo = true; db.push([Ya.lixeira - 0.5, Ya.lixeira + 0.5]); Ua.legalFeito.lixeira = true;
}
var mb = Ya.arvores.slice(); m(Ua.dados.terreno.componentes).forEach(function (xb) { var yb = (xb.x - Va.a[0]) * Va.u[0] + (xb.z - Va.a[1]) * Va.u[1], zb = (xb.x - Va.a[0]) * Va.v[0] + (xb.z - Va.a[1]) * Va.v[1]; if (zb > 0 && zb <= Za && yb >= 0 && yb <= Va.L && !/arbusto/i.test(n(xb.tipo || xb.tipoComp))) mb.push(yb); });
mb.forEach(function (xb) {
var yb = Ta.Pp(Va.P(xb, Za - gb / 2)), zb = 0.75 * _a, Ab; Sa.circ(yb[0], yb[1], zb, "LEG-VERDE"); for (Ab = 0; Ab < 12; Ab++) { var Bb = Ab * Math.PI / 6, Cb = Ab % 2 ? 0.45 : 0.62; Sa.linha(yb[0] + Math.cos(Bb) * zb * Cb, yb[1] + Math.sin(Bb) * zb * Cb, yb[0] + Math.cos(Bb) * zb, yb[1] + Math.sin(Bb) * zb, "LEG-VERDE"); }
var Db = 0.25 * _a; Sa.poli([[yb[0] - Db, yb[1] - Db], [yb[0] + Db, yb[1] - Db], [yb[0] + Db, yb[1] + Db], [yb[0] - Db, yb[1] + Db]], "LEG-SUAVE", true); db.push([xb - 0.8, xb + 0.8]);
});
Ua.legalFeito.arvores = mb.length;
function nb(xb) { var yb = null, zb; for (zb = xb / 2 + 0.1; zb <= Va.L - xb / 2 - 0.1; zb += 0.25) { var Ab = zb - xb / 2, Bb = zb + xb / 2; if (!db.some(function (Db) { return Db[0] < Bb && Db[1] > Ab; })) { var Cb = Math.abs(zb - Va.L / 2); if (!yb || Cb < yb.e) yb = { x: zb, e: Cb }; } } return yb ? yb.x : null; }
var ob = (Za - (bb > 0 && bb < Za ? bb : 0)) / 2, pb = "Calçada " + t(Za, 2) + " m", qb = Xa.largTexto(pb, 2.5) / _a; ab(nb(qb) != null ? nb(qb) : Va.L / 2, bb > 0 && bb < Za ? ob : Za * 0.3, pb, 2.5);
if (bb > 0 && bb < Za) { var rb = "Faixa de serviço", sb = Math.min(2.5, bb * _a * 0.55), tb = nb(Xa.largTexto(rb, sb) / _a); if (tb != null) ab(tb, Za - bb / 2, rb, sb); }
var ub = db; db = db.slice(0, Ua.corteAA ? 1 : 0); var vb = Xa.largTexto(Ya.rua || "Rua", 3.5) / _a, wb = nb(vb); db = ub;
ab(wb != null ? wb : Va.L / 2, Za + (cb ? 17 : 8) / _a, Ya.rua || "Rua", 3.5);
}
function ha(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = e(), Za = [0, Wa, Xa, Ua.L].filter(function (fb, gb, hb) { return fb >= -1e-6 && fb <= Ua.L + 1e-6 && (gb === 0 || fb - hb[gb - 1] > 0.06); }), _a = Za.map(function (fb) { return Ta.Pp(Ua.P(fb, Va)); }), $a = [], ab = Math.abs(_a[1][0] - _a[0][0]) > Math.abs(_a[1][1] - _a[0][1]);
var bb = Ta.Pp(Ua.P(0, Va + 1)), cb = Ta.Pp(Ua.P(0, Va)), db;
if (ab ? _a[0][0] > _a[_a.length - 1][0] : _a[0][1] < _a[_a.length - 1][1]) { _a.reverse(); Za.reverse(); }
db = ab ? (bb[1] < cb[1] ? 1 : -1) : (bb[0] < cb[0] ? 1 : -1);
for (var eb = 0; eb + 1 < Za.length; eb++) $a.push(Ya.cotaTxt(Math.abs(Za[eb + 1] - Za[eb])));
Sa.cadeia(_a, db * 6, $a, { offs: [db * 10, db * 13], desde: _a.map(function () { return 1; }) });
}
function ia(Sa, Ta, Ua, Va, Wa) {
var Xa = L(Va.polF), Ya = [], Za = Ua.legal.hachuraAberta ? 2 : 1;
K(Va.polA, Va.polF, 2.6 * Za / Ta.k, -45).forEach(function (bb) { Y(Sa, Ta, [bb[0], bb[1]], [bb[2], bb[3]], "ARQ-HACHURA-LEG"); });
K(Va.polF, [], 1.7 * Za / Ta.k, 45).forEach(function (bb) { Y(Sa, Ta, [bb[0], bb[1]], [bb[2], bb[3]], "ARQ-HACHURA-LEG"); });
var _a = Va.polA.concat(Va.vazios, Va.cerca); J(F(E(Va.polF).concat(_a.length ? E(Va.polF.concat(_a)) : []))).forEach(function (bb) { Y(Sa, Ta, bb[0], bb[1], "LEG-PERIMETRO"); });
var $a = h();
function ab(bb) { var cb = null; bb.forEach(function (db) { var eb = $a.areaPol(db); if (!cb || eb > cb.a) cb = { a: eb, P: db }; }); return cb && cb.P; }
Wa.depois = function () {
Xa.forEach(function (bb) { var cb = $a.bbox([].concat.apply([], bb)), db = [(cb[0] + cb[2]) / 2, (cb[1] + cb[3]) / 2], eb = C(bb, db) ? [[cb[0], cb[1]], [cb[2], cb[1]], [cb[2], cb[3]], [cb[0], cb[3]]] : ab(bb); if (eb.length !== 4 || !C(bb, db)) db = null; if (eb && !_(Sa, Ta, eb, ["Área coberta fechada", u(q($a.uniaoArea(bb)))], 2.5, db)) Ya.push("área fechada"); });
L(Va.polA).forEach(function (bb) {
var cb = q($a.uniaoArea(bb.concat(Va.polF)) - Va.fechada); if (cb < 0.5) return;
var db = [], eb = ab(bb); Va.ambA.forEach(function (fb) { var gb = n(fb.nome).toLowerCase(); if (bb.indexOf(fb.pts) >= 0 && gb && db.indexOf(gb) < 0) db.push(gb); });
Va.ambA.forEach(function (fb) { if (bb.indexOf(fb.pts) >= 0 && (eb == null || bb.indexOf(eb) < 0 || !Va.ambA.some(function (gb) { return gb.pts === eb; }))) eb = fb.pts; });
if (eb && !_(Sa, Ta, eb, ["Área coberta aberta", db.length && db.length < 3 ? "(" + db.join(" e ") + ")" : "", u(cb)].filter(Boolean), 2.5)) Ya.push("área aberta");
});
Va.vazios.forEach(function (bb) { if ($a.areaPol(bb) * Ta.k * Ta.k > 60) _(Sa, Ta, bb, ["Vazio"], 2.5); });
if (Ya.length) Ua.avisos.push("Rótulo sem lugar livre na planta: " + Ya.join(", ") + ".");
};
return L(Va.polF.concat(_a));
}
function ja(Sa, Ta) {
var Ua = Sa.D, Va = Sa.pf.escalas.implantacao, Wa = Sa.idx.terreno.contorno, Xa = ea(Sa, Va), Ya = aa(Sa), Za = Ta.pavimentos[0], _a = {}, $a = h();
X(Ua, "Implantação", Va, function () {
var ab = U(Sa), bb = Za.polF.concat(Za.polA);
ab.forEach(function (db) { $(Ua, Xa, db.pts, bb, Sa.legal.hachuraAberta ? 2 : 1); });
E(ab.map(function (db) { return db.pts; })).forEach(function (db) { Y(Ua, Xa, db[0], db[1], "LEG-SUAVE"); });
var cb = ia(Ua, Xa, Sa, Za, _a);
E(Za.soltas.map(function (db) { return db.pts; })).forEach(function (db) { Y(Ua, Xa, db[0], db[1], "LEG-SUAVE"); });
Ua.poli(Wa.map(Xa.Pp), "LEG-DIVISA", true);
da(Ua, Xa, Wa, cb, fa(Ya));
ga(Ua, Xa, Sa, Ya, true);
if (Sa.corteAA) ma(Ua, Xa, Sa, Ya);
_a.depois();
ab.forEach(function (db) { var eb = ab.length === 1 && Ta.permeavel != null ? Ta.permeavel : P([db.pts], [Wa]) - P([db.pts], bb); if (eb > 0.5) _(Ua, Xa, db.pts, ["Área 100% permeável", (/grama/i.test(db.nome + db.material) ? "Gramado " : "") + u(q(eb))], $a.areaPol(db.pts) * Xa.k * Xa.k < 260 ? 2 : 2.5, Z(db.pts, bb)); });
ka(Ua, Xa, Sa, Za, Ya);
});
e().norte(Ua, Xa.ox + Xa.larg + 26, Xa.oy - 18, Sa.dados.terreno.norte, 7);
}
function ka(Sa, Ta, Ua, Va, Wa) {
var Xa = e(), Ya = Va.ambF[0] || Va.ambA[0]; if (!Ya) return;
var Za = o(Ya.base, o(Ya.nivel, 0)), _a = h().bbox(Ya.pts.map(Ta.Pp)), $a = null;
for (var ab = _a[0] + 8; ab < _a[2] - 8 && !$a; ab += 3) for (var bb = _a[3] - 6; bb > _a[1] + 6 && !$a; bb -= 3) if (Sa.livre([ab - 6, bb - 4, ab + 9, bb + 2], 0.3)) $a = [ab, bb];
if (!$a) return;
la(Sa, $a[0], $a[1], Xa.nivelTxt(Za));
var cb = b("BimTerreno", "./bimterreno.js"), db = m(Ua.dados.terreno.topos)[0];
if (Wa && db && cb && cb.superficie) { var eb = cb.superficie(db.pontos), fb = Wa.P(Wa.L * 0.08, -0.4), gb = eb && eb.ok ? cb.cota(eb, fb[0], fb[1]) : null; if (gb != null) { var hb = Ta.Pp(fb); if (Sa.livre([hb[0] - 4, hb[1] - 5, hb[0] + 12, hb[1] + 1], 0.2)) la(Sa, hb[0], hb[1], Xa.nivelTxt(gb)); } }
}
function la(Sa, Ta, Ua, Va) {
var Wa = e().largTexto(Va, 2.5); e().mascara(Sa, [Ta - 2, Ua - 2.2, Ta + Wa + 3.6, Ua + 2]);
Sa.circ(Ta, Ua, 1.5, "LEG-SUAVE"); Sa.cheio([[Ta, Ua], [Ta + 1.5, Ua], [Ta, Ua - 1.5]], "#000"); Sa.cheio([[Ta, Ua], [Ta - 1.5, Ua], [Ta, Ua + 1.5]], "#000"); Sa.texto(Ta + 2.6, Ua + 0.9, Va, 2.5);
}
function ma(Sa, Ta, Ua, Va) {
var Wa = Ua.corteAA, Xa = h().bbox(Ua.idx.terreno.contorno), Ya = Va ? ca(Ua) : 0, Za = 10 / Ta.k, _a, $a;
if (Wa.eixo === "x") { _a = Ta.P(Xa[0], Wa.coord); $a = Ta.P(Xa[2], Wa.coord); } else { _a = Ta.P(Wa.coord, Xa[1]); $a = Ta.P(Wa.coord, Xa[3]); }
var ab = v($a[0] - _a[0], $a[1] - _a[1]), bb = ($a[0] - _a[0]) / ab, cb = ($a[1] - _a[1]) / ab, db = [Ua.saiuCorte && Ua.saiuCorte[0] || 30, 30];
void Za;
if (Va) { var eb = [Va.v[0], Va.v[1]], fb = eb[0] * bb + eb[1] * cb; if (fb > 0.5) db[1] = Ya * Ta.k + 26; else if (fb < -0.5) db[0] = Ya * Ta.k + 26; }
[[_a, -1, db[0]], [$a, 1, db[1]]].forEach(function (gb) {
var hb = gb[0], ib = gb[1], jb = hb[0] - ib * bb * 6, kb = hb[1] - ib * cb * 6, lb = hb[0] + ib * bb * gb[2], mb = hb[1] + ib * cb * gb[2], nb = 3.4, ob = -cb, pb = bb, qb = -Wa.olhar * ob, rb = -Wa.olhar * pb;
Sa.linha(jb, kb, hb[0] + ib * bb * 2, hb[1] + ib * cb * 2, "ARQ-CORTE"); Sa.linha(lb - ib * bb * (nb + 7), mb - ib * cb * (nb + 7), lb - ib * bb * nb, mb - ib * cb * nb, "ARQ-CORTE");
Sa.cheio([[lb - bb * nb * 1.45, mb - cb * nb * 1.45], [lb + bb * nb * 1.45, mb + cb * nb * 1.45], [lb + qb * nb * 1.45, mb + rb * nb * 1.45]], "#000");
Sa.add('<circle cx="' + p(lb) + '" cy="' + p(mb) + '" r="' + p(nb * 0.86) + '" fill="#fff" stroke="none"/>'); Sa.circ(lb, mb, nb * 0.86, "LEG-SUAVE");
e().mascara(Sa, [lb - 1.6, mb - 1.8, lb + 1.6, mb + 1.8]); Sa.texto(lb, mb + 1.2, "A", 3.2, { al: "C" });
});
}
function na(Sa, Ta, Ua) {
var Va = Sa.D, Wa = Sa.pf.escalas.locacao, Xa = Sa.idx.terreno.contorno, Ya = ea(Sa, Wa), Za = aa(Sa), _a = Ta.pavimentos[Ua], $a = {}, ab = Ta.pavimentos.length === 2 ? "Locação piso superior" : "Locação " + _a.nome;
X(Va, ab, Wa, function () { var bb = ia(Va, Ya, Sa, _a, $a); Va.poli(Xa.map(Ya.Pp), "LEG-DIVISA", true); da(Va, Ya, Xa, bb, fa(Za)); ga(Va, Ya, Sa, Za, false); $a.depois(); });
}
function oa(Sa, Ta) {
var Ua = Sa.D, Va = Sa.pf.escalas.cobertura, Wa = Sa.idx.terreno.contorno, Xa = ea(Sa, Va), Ya = aa(Sa), Za = h(), _a = f(), $a = e();
X(Ua, "Planta de Cobertura", Va, function () {
var ab = m(Sa.dados.telhados).filter(w), bb = [], cb = [];
Ta.pavimentos.forEach(function (eb) { cb = cb.concat(eb.polF, eb.vazios, eb.cerca, eb.polA.filter(function (fb) { return ab.every(function (gb) { return gb.pts !== fb; }); })); });
var db = ab.map(function (eb) { return { t: eb, r: _a.desenharTelhado(Ua, Xa, eb, {}) }; });
db.forEach(function (eb) {
eb.r.aguas.forEach(function (fb) {
var gb = fb.pts.map(Xa.Pp); if (Za.areaPol(gb) < 12) return;
var hb = fb.seta && fb.seta.dir ? fb.seta.dir[0] : (fb.seta && fb.seta.para ? fb.seta.para[0] - fb.seta.de[0] : 1), ib = fb.seta && fb.seta.dir ? fb.seta.dir[1] : (fb.seta && fb.seta.para ? fb.seta.para[1] - fb.seta.de[1] : 0);
Za.hachuraLinhas(gb, Sa.legal.hachuraAberta ? 4.4 : 2.2, Math.atan2(ib, hb) * 180 / Math.PI).forEach(function (jb) { Ua.linha(jb[0], jb[1], jb[2], jb[3], "ARQ-HACHURA-LEG"); });
});
bb.push([eb.t.pBeiral || eb.t.pts]);
});
if (!ab.length) { Ta.pavimentos.forEach(function (eb) { bb = bb.concat(L(eb.polF.concat(eb.vazios, eb.cerca))); }); J(E(cb)).forEach(function (eb) { Y(Ua, Xa, eb[0], eb[1], "LEG-PERIMETRO"); }); Sa.avisos.push("O modelo não tem telhado: a planta de cobertura saiu só com o contorno da casa. Se a cobertura não for laje, modele o telhado."); }
else J(E(cb)).forEach(function (eb) { Y(Ua, Xa, eb[0], eb[1], "LEG-PROJECAO"); });
Ua.poli(Wa.map(Xa.Pp), "LEG-DIVISA", true);
da(Ua, Xa, Wa, bb, fa(Ya)); ga(Ua, Xa, Sa, Ya, false);
db.forEach(function (eb) { _a.setasCaimento(Ua, Xa, eb.r.aguas); });
db.forEach(function (eb) {
var fb = null; eb.r.aguas.forEach(function (jb) { var kb = Za.areaPol(jb.pts); if (!fb || kb > fb.a) fb = { a: kb, P: jb.pts }; });
if (!fb) return; var gb = n(eb.t.material || eb.t.tipo).trim(), hb = "Projeção da alvenaria", ib = $a.largTexto(hb, 2.5);
if (fb.a * Xa.k * Xa.k > 400) _(Ua, Xa, fb.P, [/telha/i.test(gb) ? gb : ("Telha" + (gb ? " " + gb : ""))], 2.5);
void hb; void ib;
});
if (!ab.length && m(Sa.dados.lajes).some(function (eb) { return w(eb) && !eb.piso; })) _(Ua, Xa, pa(cb), ["Cobertura em laje"], 2.5, Z(pa(cb), []));
qa(Ua, Xa, cb);
});
}
function pa(Sa) { var Ta = D([].concat.apply([], Sa)); return [[Ta[0], Ta[1]], [Ta[2], Ta[1]], [Ta[2], Ta[3]], [Ta[0], Ta[3]]]; }
function qa(Sa, Ta, Ua) {
var Va = "Projeção da alvenaria", Wa = e(), Xa = E(Ua).map(function (kb) { return [Ta.Pp(kb[0]), Ta.Pp(kb[1])]; }).sort(function (kb, lb) { return v(lb[1][0] - lb[0][0], lb[1][1] - lb[0][1]) - v(kb[1][0] - kb[0][0], kb[1][1] - kb[0][1]); }), Ya = Wa.largTexto(Va, 2.5);
for (var Za = 0; Za < Xa.length; Za++) {
var _a = Xa[Za][0], $a = Xa[Za][1], ab = v($a[0] - _a[0], $a[1] - _a[1]); if (ab < Ya + 4) return false; var bb = Math.abs($a[1] - _a[1]) < 0.5, cb = Math.abs($a[0] - _a[0]) < 0.5; if (!bb && !cb) continue;
for (var db = 0.5, eb = 0; eb < 7; eb++, db = 0.5 + (eb % 2 ? -1 : 1) * Math.ceil(eb / 2) * 0.12) for (var fb = -1; fb <= 1; fb += 2) {
var gb = _a[0] + ($a[0] - _a[0]) * db, hb = _a[1] + ($a[1] - _a[1]) * db, ib = 2.2 * fb, jb = bb ? [gb - Ya / 2, hb + ib - 1.4, gb + Ya / 2, hb + ib + 1.4] : [gb + ib - 1.4, hb - Ya / 2, gb + ib + 1.4, hb + Ya / 2];
if (!Sa.livre(jb, 0.1)) continue;
Wa.mascara(Sa, [jb[0] - 0.4, jb[1], jb[2] + 0.4, jb[3]]);
if (bb) Sa.texto(gb, hb + ib + 0.9, Va, 2.5, { al: "C" }); else Sa.texto(gb + ib + 0.9, hb, Va, 2.5, { al: "C", rot: -90 });
return true;
}
}
return false;
}
function ra(Sa) {
var Ta = Sa.D, Ua = e(), Va = h(), Wa = Sa.pf.escalas.situacao, Xa = Sa.idx.terreno.contorno, Ya = ea(Sa, Wa), Za = aa(Sa), _a = Sa.legal, $a = Ya.k;
X(Ta, "Planta de Situação", Wa, function () {
var ab = Xa.map(Ya.Pp), bb = Va.bbox(ab), cb = Xa.length, db = Sa.idx.ladoFrente, eb;
Va.hachuraLinhas(ab, 1.6, 45).forEach(function (Mb) { Ta.linha(Mb[0], Mb[1], Mb[2], Mb[3], "ARQ-HACHURA-LEG"); });
Ta.poli(ab, "LEG-PERIMETRO", true);
for (eb = 0; eb < cb; eb++) {
var fb = ab[eb], gb = ab[(eb + 1) % cb], hb = v(gb[0] - fb[0], gb[1] - fb[1]), ib = (gb[1] - fb[1]) / hb, jb = -(gb[0] - fb[0]) / hb, kb = (fb[0] + gb[0]) / 2, lb = (fb[1] + gb[1]) / 2; if (Va.pontoEmPol([kb + ib * 0.3, lb + jb * 0.3], ab)) { ib = -ib; jb = -jb; }
var mb = Math.atan2(gb[1] - fb[1], gb[0] - fb[0]) * 180 / Math.PI; if (mb > 90.5) mb -= 180; if (mb <= -90) mb += 180; if (Math.abs(Math.abs(mb) - 90) < 1) mb = -90;
var nb = Za && eb === db ? -2.4 : 2.6, ob = Ua.cotaTxt(v(Xa[(eb + 1) % cb][0] - Xa[eb][0], Xa[(eb + 1) % cb][1] - Xa[eb][1])), pb = Ua.largTexto(ob, 2.5) / 2, qb = kb + ib * nb, rb = lb + jb * nb, sb = Math.abs(mb) > 45;
if (nb < 0) Ua.mascara(Ta, sb ? [qb - 1.5, rb - pb - 0.4, qb + 1.5, rb + pb + 0.4] : [qb - pb - 0.4, rb - 1.5, qb + pb + 0.4, rb + 1.5]);
Ta.texto(qb, rb, ob, 2.5, { al: "C", rot: mb, meio: true });
}
var tb = [(_a.lote ? "Lote " + _a.lote : "Lote"), u(Sa.idx.terreno.area)], ub = (bb[1] + bb[3]) / 2 - 2; tb.forEach(function (Mb, Nb) { Ta.texto(bb[2] + 8, ub + Nb * 4, Mb, 2.5); });
if (!Za) return;
var vb = ca(Sa), wb = Math.max(20 / $a, Za.L * 1.2), xb = Za.P(-wb, vb), yb = Za.P(Za.L + wb, vb), zb = Za.P(-wb, vb + 9), Ab = Za.P(Za.L + wb, vb + 9);
Y(Ta, Ya, xb, yb, "LEG-SUAVE"); Y(Ta, Ya, zb, Ab, "LEG-SUAVE");
var Bb = Ya.Pp(Za.P(Za.L / 2, vb + 4.5)), Cb = Math.abs(Za.u[1]) < Math.abs(Za.u[0]); Ta.texto(Bb[0], Bb[1], _a.rua || "Rua", 3, { al: "C", rot: Cb ? 0 : -90, meio: true });
if (_a.ruaLateral || _a.distanciaEsquina != null) {
var Db = o(_a.distanciaEsquina, 0), Eb = -Db - vb, Fb = Ya.Pp(Za.P(Eb, vb)), Gb = Ya.Pp(Za.P(Eb, -Math.max(30, 14 / $a))), Hb = Ya.Pp(Za.P(Eb - 9, vb)), Ib = Ya.Pp(Za.P(Eb - 9, -Math.max(30, 14 / $a)));
Ta.linha(Fb[0], Fb[1], Gb[0], Gb[1], "LEG-SUAVE"); Ta.linha(Hb[0], Hb[1], Ib[0], Ib[1], "LEG-SUAVE");
if (_a.ruaLateral) { var Jb = [(Fb[0] + Ib[0]) / 2, (Fb[1] + Ib[1]) / 2]; Ta.texto(Jb[0], Jb[1], _a.ruaLateral, 3, { al: "C", rot: Cb ? -90 : 0, meio: true }); }
if (Db > 0) { var Kb = Ya.Pp(Za.P(-Db, 0)), Lb = Ya.Pp(Za.P(0, 0)); Ta.linha(Kb[0], Kb[1], Lb[0], Lb[1], "LEG-SUAVE"); Ta.texto((Kb[0] + Lb[0]) / 2, (Kb[1] + Lb[1]) / 2 - (Cb ? 1 : 0), Ua.cotaTxt(Db), 2.5, { al: "C", rot: Cb ? 0 : -90 }); }
}
Ua.norte(Ta, bb[2] + 16, bb[1] - 8, Sa.dados.terreno.norte, 7);
});
}
function sa(Sa, Ta, Ua) {
var Va = Sa.D, Wa = i(), Xa = {}; Object.keys(Sa).forEach(function (Ya) { Xa[Ya] = Sa[Ya]; }); Object.keys(Ta).forEach(function (Ya) { Xa[Ya] = Ta[Ya]; });
Xa.tituloAbaixo = function () { }; Xa.tituloEmbaixo = true; Xa.semNotas = true; Xa.vaosNoMuro = true; Xa.semNomes = Sa.simples; Xa.D = Va; Xa.avisos = Sa.avisos; Xa.A = { x: 0, y: 0, w: 4000, h: 4000 };
Xa.bloco = function (Ya, Za, _a) { var $a = Wa.marca(Va), ab = Za(), bb = Wa.recorte(Va, $a, Wa.marca(Va)); if (bb.box) Ta.titulo(Ya, _a, bb.box); return ab; };
return Ua(Xa);
}
function ta(Sa, Ta, Ua) {
var Va = Sa.pf.escalas.corte;
sa(Sa, { cortes: [Ta], escCorte: Va, titulo: function (Wa, Xa, Ya) { W(Sa.D, Ya[0], Ya[3] + 5, Ua, Va); } }, function (Wa) { return g().cortes(Wa); });
}
function ua(Sa, Ta, Ua) {
var Va = Sa.pf.escalas.fachada;
sa(Sa, { soFachadas: [Ta], escFachada: Va, titulo: function (Wa, Xa, Ya) { W(Sa.D, Ya[0], Ya[3] + 5, Ua, Va); } }, function (Wa) { return g().fachadas(Wa); });
}
function va(Sa, Ta, Ua) {
var Va = Sa.pf.escalas.planta, Wa = Ta.pavimentos[Ua], Xa = Sa.D, Ya = {}, Za = d()._int.caixaPlano(Sa.dados, true); Object.keys(Sa).forEach(function (bb) { Ya[bb] = Sa[bb]; });
Ya.A = { x: 0, y: 0, w: 4000, h: 4000 }; Ya.tituloAbaixo = function () { }; Ya.D = Xa;
var _a = Sa.idx.terreno.contorno, $a = h(), ab = Ha(Sa.dados); ab.paredes = Sa.dados.paredes.map(function (bb) { if (bb.muro || !Ta.pavimentos.some(function (db) { return m(db.soltas).indexOf(bb) >= 0; })) return bb; if (!bb.pts.every(function (db) { return _a.some(function (eb, fb) { return $a.distPontoSeg(db, eb, _a[(fb + 1) % _a.length]) < 0.35; }); })) return bb; var cb = Ha(bb); cb.muro = true; return cb; }); Ya.dados = ab; Za = d()._int.caixaPlano(ab, true);
m(Sa.cortes).forEach(function (bb) { var cb = bb.eixo === "x" ? 0 : 1; bb.pu0 = Za[cb]; bb.pu1 = Za[cb + 2]; }); Ya.def = { pav: Ua }; Ya.plano = { k: 1000 / Va, escala: Va, caixa: Za, semMuros: true };
X(Xa, "Planta " + (/pav|t[ée]rreo|superior/i.test(Wa.nome) ? Wa.nome : "- " + Wa.nome), Va, function () { return f().planta(Ya, { modo: "layout", pav: Ua, titulo: Wa.nome, cotas: true, cotasInt: true, completo: true, cortes: true, semMuros: true }); });
}
function wa(Sa, Ta, Ua, Va, Wa, Xa, Ya) { var Za = e(), _a = Wa; Va = n(Va); while (_a > (Ya || 2) && Za.largTexto(Va, _a) > Xa) _a -= 0.1; if (Za.largTexto(Va, _a) > Xa) { while (Va.length > 1 && Za.largTexto(Va + "…", _a) > Xa) Va = Va.slice(0, -1); Va += "…"; } Sa.texto(Ta, Ua, Va, _a); return _a; }
function xa(Sa, Ta, Ua, Va, Wa) {
var Xa = Va.selo, Ya = Xa.rotulos, Za = e(), _a = k(), $a = 2.5, ab = "LEG-MOLDURA", bb = "LEG-SELO"; Wa = Wa || {};
function cb(rb, sb, tb, ub) { Sa.linha(Ta + rb, Ua + sb, Ta + tb, Ua + ub, bb); }
function db(rb, sb, tb, ub, vb) { Sa.texto(Ta + rb, Ua + sb, tb, ub || $a, vb); }
function eb(rb, sb, tb, ub, vb, wb) { db(rb, sb, tb); var xb = Za.largTexto(tb, $a) + 1.5; if (n(ub)) wa(Sa, Ta + rb + xb, Ua + sb, ub, wb || 2.8, vb - rb - xb - 1); }
if (Xa.contorno) { Sa.fundo(Ta - Xa.contorno, Ua - Xa.contorno, Xa.w + 2 * Xa.contorno, Xa.h + 2 * Xa.contorno, "#fff"); Sa.ret(Ta - Xa.contorno, Ua - Xa.contorno, Xa.w + 2 * Xa.contorno, Xa.h + 2 * Xa.contorno, "LEG-FIO"); }
Sa.ret(Ta, Ua, Xa.w, Xa.h, ab);
[Xa.yPrefeitura, Xa.yDeclaracao, Xa.yLogo, Xa.yAssinaturas].forEach(function (rb) { cb(0, rb, Xa.w, rb); });
cb(0, Xa.yTitulo, Xa.xAreas, Xa.yTitulo); cb(Xa.xDeclaracao, Xa.yPrefeitura, Xa.xDeclaracao, Xa.yDeclaracao); cb(Xa.xAreas, Xa.yLogo, Xa.xAreas, Xa.yAssinaturas);
cb(Xa.xData, Xa.yAssinaturas, Xa.xData, Xa.h); cb(Xa.xEscala, Xa.yAssinaturas, Xa.xEscala, Xa.h); cb(Xa.xData, Xa.yData, Xa.w, Xa.yData);
db(2, 4.6, Ya.prefeitura);
var fb = Xa.w - Xa.xDeclaracao - 4, gb = Xa.yDeclaracao - Xa.yPrefeitura - 3, hb = 2.5, ib;
do { ib = []; Xa.declaracao.forEach(function (rb) { _a.quebrar(rb, hb * 1.06, fb).forEach(function (sb) { ib.push(sb); }); }); if (ib.length * hb * 1.3 <= gb) break; hb -= 0.05; } while (hb > 1.2);
ib.forEach(function (rb, sb) { db(Xa.xDeclaracao + 2, Xa.yPrefeitura + 1.5 + hb * 1.3 * (sb + 0.85), rb, hb); });
if (Wa.logo) Sa.add('<image href="' + s(Wa.logo) + '" x="' + p(Ta + 20) + '" y="' + p(Ua + Xa.yDeclaracao + 3) + '" width="' + p(Xa.w - 40) + '" height="' + p(Xa.yLogo - Xa.yDeclaracao - 6) + '" preserveAspectRatio="xMidYMid meet"/>');
else if (Wa.empresa) { var jb = 6; while (jb > 2.5 && Za.largTexto(Wa.empresa, jb) > Xa.w - 20) jb -= 0.2; db(Xa.w / 2, (Xa.yDeclaracao + Xa.yLogo) / 2 + jb * 0.36, Wa.empresa, jb, { al: "C" }); }
var kb = Xa.yLogo;
eb(2, kb + 4.8, Ya.titulo, Wa.titulo, Xa.xAreas, 3.2); eb(2, kb + 9.6, Ya.modalidade, Wa.modalidade, Xa.xAreas); eb(2, kb + 14.2, Ya.local, Wa.local, Xa.xAreas);
eb(2, kb + 19.2, Ya.lote, Wa.lote, 38); eb(38, kb + 19.2, Ya.quadra, Wa.quadra, Xa.xAreas); eb(2, kb + 24.4, Ya.bairro, Wa.bairro, 68); eb(68, kb + 24.4, Ya.cidade, Wa.cidade || Va.cidadeSelo, Xa.xAreas);
db(1.5, Xa.yTitulo + 4, Ya.assinaturas);
[[Ya.proprietario, Wa.proprietario], [Ya.projeto, Wa.projeto], [Ya.rt, Wa.rt]].forEach(function (rb, sb) { var tb = Xa.linhasAssinatura[sb]; cb(2, tb, Xa.xLinhaAssinatura, tb); eb(2, tb + 4, rb[0], n(rb[1]).split("\n")[0], Xa.xAreas - 1); if (n(rb[1]).split("\n")[1]) wa(Sa, Ta + 2, Ua + tb + 8, n(rb[1]).split("\n")[1], 2.5, Xa.xAreas - 6); });
db(Xa.xAreas + 2, kb + 6, Ya.areas);
var lb = kb + 14, mb = Math.min(6, (Xa.yAssinaturas - lb - 2) / Math.max(1, m(Wa.areas).length));
m(Wa.areas).forEach(function (rb) { if (!rb) { lb += mb * 0.6; return; } var sb = Xa.xAreas + 2 + o(rb.rec, 0), tb = Xa.w - sb - 1.5; if (!rb.v) { wa(Sa, Ta + sb, Ua + lb, rb.r, 2.5, tb); lb += mb; return; }
if (Za.largTexto(rb.r + " = " + rb.v, 2.5) <= tb) db(sb, lb, rb.r + " = " + rb.v, 2.5); else { wa(Sa, Ta + sb, Ua + lb, rb.r, 2.5, tb); lb += Math.min(3.8, mb); db(sb + 2, lb, "= " + rb.v, 2.5); } lb += mb; });
db(1.5, Xa.yAssinaturas + 4, Ya.conteudo);
var nb = m(Wa.conteudo), ob = (Xa.xData - 4) / 2, pb = Math.max(3, Math.ceil(nb.length / 2)), qb = Math.min(8, (Xa.h - Xa.yAssinaturas - 9) / pb); if (nb.length > 0 && nb.length <= 3) ob = Xa.xData - 4;
nb.forEach(function (rb, sb) { wa(Sa, Ta + 3 + Math.floor(sb / pb) * ob, Ua + Xa.yAssinaturas + 11 + (sb % pb) * qb, "- " + rb + ";", 2.5, ob - 2); });
[[Xa.xData, Xa.yAssinaturas, Ya.data, Wa.data, Xa.xEscala], [Xa.xEscala, Xa.yAssinaturas, Ya.escala, Wa.escala, Xa.w], [Xa.xData, Xa.yData, Ya.desenho, Wa.desenho, Xa.xEscala], [Xa.xEscala, Xa.yData, Ya.folha, Wa.folha, Xa.w]].forEach(function (rb) {
db(rb[0] + 1.8, rb[1] + 4, rb[2]); if (n(rb[3])) { var sb = 3.4, tb = rb[4] - rb[0] - 4; while (sb > 2 && Za.largTexto(n(rb[3]), sb) > tb) sb -= 0.1; db((rb[0] + rb[4]) / 2, rb[1] + 11.5, n(rb[3]), sb, { al: "C" }); }
});
}
function ya(Sa) {
var Ta = [{ r: "TERRENO", v: Sa.terreno != null ? u(Sa.terreno) : "" }, null, { r: "CONSTRUÇÃO:" }], Ua = Sa.pavimentos.filter(function (Va) { return Va.total > 0; });
if (Ua.length > 1) Ua.forEach(function (Va) { Ta.push({ r: Va.nome.toUpperCase(), v: u(Va.total), rec: 3 }); });
Ta.push({ r: "COBERTA ABERTA", v: u(Sa.aberta), rec: 3 }, { r: "COBERTA FECHADA", v: u(Sa.fechada), rec: 3 }, { r: "TOTAL", v: u(Sa.total), rec: 3 }, null);
Ta.push({ r: "TAXA DE OCUPAÇÃO", v: Sa.ocupacaoPct != null ? u(Sa.ocupacao) + " = " + t(Sa.ocupacaoPct, 2) + "%" : "" }, { r: "ÁREA PERMEÁVEL", v: Sa.permeavelPct != null ? u(Sa.permeavel) + " = " + t(Sa.permeavelPct, 2) + "%" : "" });
if (Sa.aproveitamento != null) Ta.push({ r: "COEF. APROVEITAMENTO", v: t(Sa.aproveitamento, 2) });
return Ta.filter(function (Va, Wa) { return !Va || Va.v || /:$/.test(Va.r); });
}
var za = 12;
function Aa(Sa, Ta, Ua, Va, Wa) {
var Xa = Sa.filter(function (vb) { return vb.g === "lote"; }), Ya = Sa.filter(function (vb) { return vb.g !== "lote"; }), Za = Xa.length && Xa[0].w > Xa[0].h * 1.15, _a = [];
function $a(vb, wb) { return vb.reduce(function (xb, yb) { return xb + yb[wb]; }, 0) + za * Math.max(0, vb.length - 1); }
function ab(vb, wb) { return vb.reduce(function (xb, yb) { return Math.max(xb, yb[wb]); }, 0); }
if (Za) {
var bb = $a(Xa, "h"), cb = ab(Xa, "w"), db = cb + za * 1.6, eb = Ta - db; if (bb > Ua) return null;
var fb = 0, gb = Math.min(22, (Ua - bb) / Math.max(1, Xa.length)); Xa.forEach(function (vb) { _a.push({ b: vb, x: 4, y: fb + gb / 2 }); fb += vb.h + za + gb; });
var hb = 0, ib = true; Ya.forEach(function (vb) { var wb = hb + vb.h > Ua - Wa - za ? eb - Va - za : eb; if (vb.w > wb || hb + vb.h > Ua) ib = false; _a.push({ b: vb, x: db, y: hb + gb / 2 }); hb += vb.h + za + 4; });
return ib && !Ba(_a, Ta, Ua, Va, Wa).length ? _a : null;
}
var jb = ab(Xa, "h"), kb = $a(Xa, "w"), lb = Ta - Va - za, mb = Ua - Wa - za, nb = null;
if (kb > Ta || (kb > lb && jb > mb)) return null;
var ob = Math.max(0, (kb <= lb ? lb : Ta) - kb) / (Xa.length + 1), pb = jb + za, qb, rb = Ya.length, sb = [];
for (qb = 0; qb < 1 << rb; qb++) sb.push(qb);
function tb(vb) { var wb = 0; Ya.forEach(function (xb, yb) { var zb = !!(vb & (1 << yb)); if (xb.id === "situacao") wb += zb ? 0 : 3; else wb += zb ? (xb.id === "fachada" ? 2 : 4) : 0; }); return wb; }
sb.sort(function (vb, wb) { return tb(vb) - tb(wb); });
sb.some(function (vb) {
var wb = Ya.filter(function (Jb, Kb) { return vb & (1 << Kb); }), xb = Ya.filter(function (Jb, Kb) { return !(vb & (1 << Kb)); }), yb = [];
if (wb.length) { if (kb > lb || ab(wb, "w") > Va || $a(wb, "h") > mb) return false; var zb = (mb - $a(wb, "h")) / (wb.length + 1), Ab = 0; wb.forEach(function (Jb) { Ab += zb; yb.push({ b: Jb, x: lb + za + (Va - Jb.w) / 2, y: Ab }); Ab += Jb.h + za; }); }
if (xb.length) {
var Bb = ab(xb, "h"), Cb = $a(xb, "w"), Db = $a(xb, "h");
if (pb + Bb <= Ua && Cb <= lb) { var Eb = (lb - Cb) / (xb.length + 1), Fb = (Ua - pb - Bb) / 2, Gb = 0; xb.forEach(function (Jb) { Gb += Eb; yb.push({ b: Jb, x: Gb, y: pb + Fb + Bb - Jb.h }); Gb += Jb.w + za; }); }
else if (pb + Db <= Ua && ab(xb, "w") <= lb) { var Hb = pb, Ib = (Ua - pb - Db) / (xb.length + 1); xb.forEach(function (Jb) { Hb += Ib; yb.push({ b: Jb, x: (lb - Jb.w) / 2, y: Hb }); Hb += Jb.h + za; }); }
else return false;
}
nb = yb; return true;
});
if (!nb) return null;
var ub = 0; Xa.forEach(function (vb) { ub += ob; _a.push({ b: vb, x: ub, y: jb - vb.h }); ub += vb.w + za; });
return _a.concat(nb);
}
function Ba(Sa, Ta, Ua, Va, Wa) {
var Xa = Sa.map(function (Za) { return { id: Za.b.id, x: Za.x, y: Za.y, w: Za.b.w, h: Za.b.h }; }).concat([{ id: "selo", x: Ta - Va, y: Ua - Wa, w: Va, h: Wa }]), Ya = [];
Xa.forEach(function (Za, _a) { Xa.slice(_a + 1).forEach(function ($a) { if (Za.x + Za.w > $a.x + 0.5 && $a.x + $a.w > Za.x + 0.5 && Za.y + Za.h > $a.y + 0.5 && $a.y + $a.h > Za.y + 0.5) Ya.push(Za.id + " x " + $a.id); }); if (_a < Sa.length && (Za.x < -0.5 || Za.y < -0.5 || Za.x + Za.w > Ta + 0.5 || Za.y + Za.h > Ua + 0.5)) Ya.push(Za.id + " x borda"); });
return Ya;
}
function Ca(Sa, Ta, Ua, Va, Wa) {
var Xa = Sa.map(function (ab, bb) { return bb; }), Ya = null, Za = { planta: 0, lote: 1, vista: 2, quadro: 3 };
function _a(ab) { var bb = Za[Sa[ab].g]; return bb == null ? 2 : bb; }
[function (ab, bb) { return _a(ab) - _a(bb) || ab - bb; }, function (ab, bb) { return _a(ab) - _a(bb) || Sa[bb].h - Sa[ab].h || ab - bb; }, function (ab, bb) { return Sa[bb].w * Sa[bb].h - Sa[ab].w * Sa[ab].h || ab - bb; }].forEach(function (ab) {
var bb = []; Xa.slice().sort(ab).forEach(function (cb) {
var db = Sa[cb], eb = 0, fb = null;
for (; !fb; eb++) { if (!bb[eb]) { bb[eb] = []; fb = $a(bb[eb], db) || { x: 0, y: 0 }; } else fb = $a(bb[eb], db); if (fb) bb[eb].push({ b: db, x: fb.x, y: fb.y, i: cb }); }
});
if (!Ya || bb.length < Ya.length) Ya = bb;
});
function $a(ab, bb) {
var cb = ab.map(function (gb) { return [gb.x, gb.y, gb.x + gb.b.w + za, gb.y + gb.b.h + za]; }).concat([[Ta - Va - za, Ua - Wa - za, Ta + za, Ua + za]]), db = [0], eb = [0], fb = null;
ab.forEach(function (gb) { db.push(gb.x + gb.b.w + za); eb.push(gb.y + gb.b.h + za); });
eb.forEach(function (gb) { db.forEach(function (hb) { if (hb + bb.w > Ta + 0.01 || gb + bb.h > Ua + 0.01) return; if (cb.some(function (ib) { return hb < ib[2] - 0.01 && hb + bb.w > ib[0] - (ib[2] > Ta ? 0 : za) + 0.01 && gb < ib[3] - 0.01 && gb + bb.h > ib[1] - (ib[3] > Ua ? 0 : za) + 0.01; })) return; if (!fb || gb < fb.y - 0.01 || (Math.abs(gb - fb.y) < 0.02 && hb < fb.x)) fb = { x: hb, y: gb }; }); });
return fb;
}
Ya.forEach(function (ab) { ab.min = Math.min.apply(null, ab.map(function (bb) { return _a(bb.i) * 100 + bb.i; })); });
return Ya.sort(function (ab, bb) { return ab.min - bb.min; }).map(function (ab) { return ab.map(function (bb) { return { b: bb.b, x: bb.x, y: bb.y }; }); });
}
var Da = { w: 841, h: 594 }, Ea = { w: 1189, h: 841 };
function Fa(Sa, Ta) {
var Ua = Ta || {}, Va = A(Ua.legal), Wa = x(Va.prefeitura), Xa = d();
if (!Wa) return { ok: false, folhas: [], avisos: ["Escolha a prefeitura: sem o perfil do município não há selo."] };
if (!Xa || !Xa._cad || !e() || !i() || !g() || !f()) return { ok: false, folhas: [], avisos: ["Os motores das pranchas de arquitetura não carregaram (js/arq*.js)."] };
var Ya = y(Wa, Va.modalidade), Za = Wa.folha.margens, _a = Wa.folha.formato, $a = null;
if (!Va.rua && Ua.rua) Va.rua = n(Ua.rua).trim();
var ab = Xa._cad(Sa, Ua, { area: { x: 0, y: 0, w: Da.w - Za.esquerda - Za.direita, h: Da.h - Za.topo - Za.base } }, function (bb) { $a = Ga(bb, Ua, Va, Wa, Ya, Za, _a); return $a; });
if (!$a) return { ok: false, folhas: [], avisos: m(ab && ab.avisos) };
$a.avisos = m(ab.avisos).filter(function (bb) { return !/^Limites (do município|de EXEMPLO)|não tem fases|beiralNaProjecao/.test(bb); })
.map(function (bb) { bb = bb.replace(/^ARQ-\d+: /, "").replace(/\(id [^,)]+(?:, )?/, "(").replace(/ \(\)/, ""); return bb.charAt(0).toUpperCase() + bb.slice(1); }).filter(function (bb, cb, db) { return db.indexOf(bb) === cb; }); $a.imagensPorChave = ab.imagensPorChave || {}; $a.jogo = "legal"; $a.cliente = n(Ua.proprietario || Ua.contratante);
return $a;
}
function Ga(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Sa.idx, _a = i(), $a = V(Ta.padrao), ab = [], bb = [], cb = Wa.prancha === "simplificado";
if (!Za.terreno || !Za.terreno.contorno) return { ok: false, folhas: [], conferencia: [] , _: Sa.avisos.push("Sem a divisa do lote no modelo não há implantação nem taxa de ocupação: desenhe a divisa do terreno e gere de novo.") };
Sa.E = $a; Sa.legal = Ua; Sa.pf = Va; Sa.legalFeito = {}; Sa.simples = cb; Sa.op.passeio = ca(Sa); Sa.numeroDe = function () { return "(não gerada)"; };
var db = R(Sa), eb = aa(Sa); db.avisos.forEach(function (Ib) { Sa.avisos.push(Ib); });
var fb = eb ? Math.abs(eb.u[0]) >= Math.abs(eb.u[1]) : true, gb = fb ? "z" : "x", hb = null, ib = null; m(Sa.cortes).forEach(function (Ib) { if (Ib.eixo === gb) hb = Ib; else ib = Ib; });
var jb = hb.letra; hb = Ha(hb); hb.letra = "A"; hb.olhar = 1; if (ib) { ib = Ha(ib); ib.letra = "B"; } void jb; Sa.corteAA = hb; if (!cb) Sa.cortes = [hb, ib].filter(Boolean);
function kb(Ib, Jb, Kb, Lb) {
var Mb = e().novo($a, true), Nb; Sa.D = Mb; Sa.def = { id: Ib, pav: 0, numero: "" };
try { Nb = _a.capturar(Mb, Lb); } catch (Ob) { Sa.avisos.push(Kb + ": " + (Ob && Ob.message ? Ob.message : String(Ob))); return; }
if (Nb.box) bb.push({ id: Ib, g: Jb, titulo: Kb, w: Nb.box[2] - Nb.box[0], h: Nb.box[3] - Nb.box[1], bloco: Nb });
}
var lb, mb = db.pavimentos.length;
if (!cb) for (lb = 0; lb < mb; lb++) (function (Ib) { kb("planta-" + (Ib + 1), "planta", "PLANTA " + db.pavimentos[Ib].nome.toUpperCase(), function () { va(Sa, db, Ib); }); })(lb);
kb("implantacao", "lote", "IMPLANTAÇÃO", function () { ja(Sa, db); });
for (lb = 1; lb < mb; lb++) (function (Ib) { if (db.pavimentos[Ib].total > 0) kb("locacao-" + Ib, "lote", mb === 2 ? "LOCAÇÃO PISO SUPERIOR" : "LOCAÇÃO " + db.pavimentos[Ib].nome.toUpperCase(), function () { na(Sa, db, Ib); }); })(lb);
kb("cobertura", "lote", "PLANTA DE COBERTURA", function () { oa(Sa, db); });
kb("corte-a", "vista", "CORTE TRANSVERSAL A-A", function () { ta(Sa, hb, "Corte Transversal A - A"); });
if (!cb && ib) kb("corte-b", "vista", "CORTE LONGITUDINAL B-B", function () { ta(Sa, ib, "Corte Longitudinal B - B"); });
kb("fachada", "vista", cb ? "FACHADA" : "FACHADA FRONTAL", function () { ua(Sa, 0, cb ? "Fachada" : "Fachada Frontal"); });
if (!cb) ["Fachada Lateral Direita", "Fachada Posterior", "Fachada Lateral Esquerda"].forEach(function (Ib, Jb) { kb("fachada-" + (Jb + 2), "vista", Ib.toUpperCase(), function () { ua(Sa, Jb + 1, Ib); }); });
kb("situacao", "vista", "PLANTA DE SITUAÇÃO", function () { ra(Sa); });
if (!cb) db.pavimentos.forEach(function (Ib, Jb) { var Kb = m((Sa.depois || Sa.dados).ambientes).filter(function (Lb) { return w(Lb) && (Lb.pav || 0) === Jb; }); if (Kb.length && j().quadroAreasAmbientes) kb("quadro-" + (Jb + 1), "quadro", "QUADRO DE ÁREAS", function () { j().quadroAreasAmbientes(Sa.D, 0, 0, 128, Kb, "QUADRO DE ÁREAS" + (mb > 1 ? " - " + Ib.nome.toUpperCase() : "")); }); });
var nb = Ya === "A0" ? Ea : Da, ob = nb.w - Xa.esquerda - Xa.direita - 8, pb = nb.h - Xa.topo - Xa.base - 8, qb = o(Va.selo.contorno, 0), rb = Va.selo.w, sb = Va.selo.h, tb = null;
if (cb) { var ub = Aa(bb, ob, pb, rb + qb + 4, sb + qb + 4); if (ub) tb = [ub]; }
if (!tb) tb = Ca(bb, ob, pb, rb + qb + 4, sb + qb + 4);
var vb = []; tb.forEach(function (Ib) { vb = vb.concat(Ba(Ib, ob, pb, rb + qb + 4, sb + qb + 4)); });
var wb = bb.filter(function (Ib) { return !tb.some(function (Jb) { return Jb.some(function (Kb) { return Kb.b === Ib; }); }); });
wb.forEach(function (Ib) { ab.push({ nivel: "erro", texto: Ib.titulo + " não cabe na folha " + Ya + " na escala pedida pela prefeitura." }); });
if (vb.length) ab.push({ nivel: "erro", texto: "Desenho encoberto na folha (" + vb.join(", ") + "): a escala pedida não deixa lugar. Use a modalidade completa." });
if (cb && tb.length > 1) ab.push({ nivel: "aviso", texto: "O lote não coube numa folha só: o simplificado saiu em " + tb.length + " folhas A1." });
var xb = new Date(), yb = Ua.data || n(Ta.data).trim() || r(xb.getMonth() + 1) + "/" + xb.getFullYear(), zb = Ta.empresa, Ab = zb && typeof zb === "object" ? n(zb.nome) : n(zb), Bb = Ua.rt || [n(Ta.responsavel), n(Ta.registro)].filter(Boolean).join("\n");
var Cb = { titulo: Ua.titulo, modalidade: Wa.nome, local: Ua.local || n(Ta.local), lote: Ua.lote, quadra: Ua.quadra, bairro: Ua.bairro, cidade: Va.cidadeSelo, proprietario: Ua.proprietario || n(Ta.proprietario), projeto: Ua.projeto || Bb, rt: Bb, desenho: Ua.desenho, data: yb, logo: Ta.logo || null, empresa: Ab, areas: ya(db) };
var Db = { total: 0, textoTexto: 0, textoLinha: 0, foraJanela: 0, blocosSobrepostos: vb.length, blocosCortados: 0, blocosPerto: 0, porFolha: [] };
var Eb = Xa.esquerda + 4, Fb = Xa.topo + 4, Gb = "LEG", Hb = tb.map(function (Ib, Jb) {
var Kb = e().novo($a, true), Lb = r(Jb + 1), Mb = Gb + "-" + Lb, Nb = {}, Ob = {}; Ib.forEach(function (Vb) { Nb[Vb.b.id] = Vb.b.bloco; var Wb = Vb.b.id; Ob[Wb] = "1:" + (/^planta/.test(Wb) ? Va.escalas.planta : Wb === "situacao" ? Va.escalas.situacao : 100); });
_a.compor(Kb, { itens: Ib.map(function (Vb) { return { id: Vb.b.id, x: Vb.x, y: Vb.y, w: Vb.b.w, h: Vb.b.h }; }) }, Nb, { x: Eb, y: Fb }, { escalas: Ob, numerar: false });
var Pb = e().conferir(Kb, [Xa.esquerda, Xa.topo, nb.w - Xa.direita, nb.h - Xa.base]);
Db.textoTexto += Pb.textoTexto.length; Db.textoLinha += Pb.textoLinha.length; Db.foraJanela += Pb.foraJanela.length; Db.total += Pb.total; Db.porFolha.push({ numero: Mb, textoTexto: Pb.textoTexto, textoLinha: Pb.textoLinha, foraJanela: Pb.foraJanela });
var Qb = e().novo($a, false), Rb = {}; Object.keys(Cb).forEach(function (Vb) { Rb[Vb] = Cb[Vb]; });
$a.camadas["LEG-MOLDURA"] = { mm: Va.selo.penaQuadro, dash: null, cor: "#000" }; $a.camadas["LEG-SELO"] = { mm: Va.selo.penaLinha, dash: null, cor: "#000" };
Qb.ret(Xa.esquerda, Xa.topo, nb.w - Xa.esquerda - Xa.direita, nb.h - Xa.topo - Xa.base, "LEG-MOLDURA");
var Sb = bb.filter(function (Vb) { return Ib.some(function (Wb) { return Wb.b === Vb; }); }).map(function (Vb) { return Vb.titulo; }).filter(function (Vb, Wb, Xb) { return Xb.indexOf(Vb) === Wb; });
Rb.conteudo = cb || Sb.length <= 8 ? Sb : Ia(Sb); Rb.escala = "INDICADA"; Rb.folha = tb.length === 1 ? "ÚNICA" : Lb + "/" + r(tb.length);
xa(Qb, nb.w - Xa.direita - rb, nb.h - Xa.base - sb, Va, Rb);
if (Ua.nota) Qb.texto(Xa.esquerda + 6, nb.h - Xa.base - 4, Ua.nota, 2.5);
if (Ua.assinaturaNativ) Qb.texto(Xa.esquerda, nb.h - Xa.base + 4.5, "Gerado com NativBIM", 2);
var Tb = cb ? "PROJETO " + Wa.nome : Sb.slice(0, 3).join(", "), Ub = '<svg xmlns="http://www.w3.org/2000/svg" width="' + p(nb.w) + 'mm" height="' + p(nb.h) + 'mm" viewBox="0 0 ' + p(nb.w) + " " + p(nb.h) + '" font-family="' + s(b("ArqEstilo", "./arqestilo.js").FONTE.css) + '" data-folha="legal-' + Lb + '" data-numero="' + Mb + '"><title>' + s(Mb + " - " + Tb) + '</title><rect x="0" y="0" width="' + p(nb.w) + '" height="' + p(nb.h) + '" fill="#fff"/><g data-corpo="1">' + Kb.svg() + '</g><g data-folha-moldura="1">' + Qb.svg() + "</g></svg>";
if (/NaN|undefined/.test(Ub)) Sa.avisos.push("Folha " + Mb + ": há valor inválido (NaN/undefined) no desenho.");
return { id: "legal-" + Lb, tipo: "legal", tipos: ["legal"], rotulo: Lb, numero: Mb, titulo: Tb, formato: Ya, escala: "INDICADA", svg: Ub, blocos: Ib.map(function (Vb) { return Vb.b.id; }) };
});
Ja(Sa, db, Ua, Va, Wa, Cb, eb, ab);
return { ok: Hb.length > 0, folhas: Hb, formato: Ya, escalaPlanta: cb ? Va.escalas.implantacao : Va.escalas.planta, indices: Za, lista: Hb.map(function (Ib) { return { numero: Ib.numero, titulo: Ib.titulo, formato: Ib.formato, escala: Ib.escala }; }), verificacao: Db, prefixo: Gb, revisao: n(Ta.revisao) || "R00",
legal: { perfil: Va.id, modalidade: Wa.id, areas: db, campos: Cb, conferencia: ab } };
}
function Ha(Sa) { var Ta = {}; Object.keys(Sa).forEach(function (Ua) { Ta[Ua] = Sa[Ua]; }); return Ta; }
function Ia(Sa) { var Ta = Sa.filter(function (Va) { return /^FACHADA/.test(Va); }), Ua = Sa.filter(function (Va) { return !/^FACHADA/.test(Va); }); if (Ta.length > 1) Ua.push("FACHADAS"); else Ua = Ua.concat(Ta); return Ua; }
function Ja(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
function _a(bb) { Za.push({ nivel: "falta", texto: bb }); }
[["titulo", "o título do projeto (ex.: Projeto arquitetônico residencial unifamiliar)"], ["local", "o local da obra"], ["lote", "o lote"], ["quadra", "a quadra"], ["bairro", "o bairro"], ["proprietario", "o proprietário"], ["rt", "o responsável técnico"]].forEach(function (bb) { if (!n(Xa[bb[0]]).trim()) _a("Preencha " + bb[1] + ": o campo do selo saiu em branco."); });
if (!Ua.rua) _a("Informe o nome da rua: saiu só \"Rua\" na implantação e na situação.");
if (Ua.calcada == null && !(Sa.op && Sa.op._passeioInformado)) _a("Informe a largura da calçada: usei 2,00 m.");
if (!Sa.legalFeito.rebaixo) _a("Rebaixo de veículos: não achei portão no modelo e a medida não foi informada, então ele não saiu na implantação.");
if (!Sa.legalFeito.lixeira) _a("Lixeira: informe a posição na calçada para ela sair na implantação.");
if (Sa.legalFeito.lixeiraNoRebaixo) Za.push({ nivel: "erro", texto: "A lixeira está em cima do rebaixo de veículos: mude a posição dela na calçada." });
if (Ya) { var $a = Math.max(1, Math.floor(Ya.L / Va.calcada.metrosPorArvore)), ab = Sa.legalFeito.arvores || 0; if (ab < $a) _a("Árvores na calçada: a declaração do selo pede 1 a cada 10 m de passeio. A frente tem " + t(Ya.L, 2) + " m (" + $a + " no mínimo) e o projeto mostra " + ab + "."); }
if (!U(Sa).length) _a("Área permeável: o modelo não tem gramado nem jardim. Desenhe a região no terreno para a taxa sair.");
if (Ta.ocupacaoPct == null) _a("Sem a área do terreno, as taxas não saem.");
if (Wa.conferir) Za.push({ nivel: "conferir", texto: Wa.conferir });
Va.conferir.forEach(function (bb) { Za.push({ nivel: "conferir", texto: bb }); });
}
function Ka(Sa) { return Sa == null ? 0 : Sa.byteLength != null ? Sa.byteLength : Sa.length; }
function La(Sa, Ta, Ua) {
var Va = typeof Ta === "string" ? x(Ta) : Ta, Wa = typeof Sa === "number" ? Sa : Ka(Sa), Xa = Va.arquivos.bytes, Ya = Wa > 0 && Wa <= Xa;
return { ok: Ya, bytes: Wa, mb: Wa / 1048576, limiteMB: Va.arquivos.limiteMB, texto: (Ua ? Ua + ": " : "") + t(Wa / 1048576, 2) + " MB" + (Ya ? " (o limite da prefeitura é " + Va.arquivos.limiteMB + " MB)" : ". Passa do limite de " + Va.arquivos.limiteMB + " MB da prefeitura: use o botão Reduzir.") };
}
function Ma(Sa) { if (typeof Sa === "string") return Sa; var Ta = Sa instanceof Uint8Array ? Sa : new Uint8Array(Sa), Ua = [], Va; for (Va = 0; Va < Ta.length; Va += 8192) Ua.push(String.fromCharCode.apply(null, Ta.subarray(Va, Va + 8192))); return Ua.join(""); }
function Na(Sa) { var Ta = new Uint8Array(Sa.length); for (var Ua = 0; Ua < Sa.length; Ua++) Ta[Ua] = Sa.charCodeAt(Ua) & 255; return Ta; }
function Oa(Sa, Ta) {
var Ua = Ma(Sa), Va = /(\d+) 0 obj\s/g, Wa = [], Xa, Ya = 0, Za = /trailer\s*(<<[\s\S]*?>>)\s*startxref/.exec(Ua.slice(Ua.lastIndexOf("trailer")));
if (!Za || Ua.slice(0, 5) !== "%PDF-") return Promise.resolve(null);
var _a = null;
for (;;) {
Va.lastIndex = Ya; Xa = Va.exec(Ua); if (!Xa) break;
if (_a == null) _a = Ua.slice(0, Xa.index);
var $a = Xa.index + Xa[0].length, ab = Ua.indexOf("stream", $a), bb = Ua.indexOf("endobj", $a);
if (bb < 0) break;
if (ab >= 0 && ab < bb && Ua.slice(ab - 3, ab).indexOf(">>") >= 0) {
var cb = Ua.slice($a, ab), db = /\/Length (\d+)(?!\s+\d+\s+R)/.exec(cb); if (!db) return Promise.resolve(null);
var eb = ab + 6; if (Ua.charCodeAt(eb) === 13) eb++; if (Ua.charCodeAt(eb) === 10) eb++;
var fb = Ua.substr(eb, +db[1]); bb = Ua.indexOf("endobj", eb + fb.length); Wa.push({ n: +Xa[1], dic: cb, corpo: fb });
} else Wa.push({ n: +Xa[1], txt: Ua.slice($a, bb) });
Ya = bb + 6;
}
if (!Wa.length) return Promise.resolve(null);
var gb = Promise.resolve();
Wa.forEach(function (hb) { if (hb.corpo == null || /\/Filter/.test(hb.dic) || hb.corpo.length < 200) return; gb = gb.then(function () { return Ta(hb.corpo); }).then(function (ib) { if (ib == null) return; var jb = Ma(ib); if (jb.length < hb.corpo.length) { hb.corpo = jb; hb.dic = hb.dic.replace(/\/Length \d+/, "/Length " + jb.length + " /Filter /FlateDecode"); } }); });
return gb.then(function () {
var hb = [_a], ib = _a.length, jb = {}, kb = 0; Wa.forEach(function (nb) { jb[nb.n] = ib; kb = Math.max(kb, nb.n); var ob = nb.n + " 0 obj\n" + (nb.txt != null ? nb.txt : nb.dic + "stream\n" + nb.corpo + "\nendstream\n") + "endobj\n"; hb.push(ob); ib += ob.length; });
var lb = ["xref\n0 " + (kb + 1) + "\n0000000000 65535 f \n"]; for (var mb = 1; mb <= kb; mb++) lb.push(jb[mb] == null ? "0000000000 65535 f \n" : ("000000000" + jb[mb]).slice(-10) + " 00000 n \n");
return Na(hb.join("") + lb.join("") + "trailer\n" + Za[1] + "\nstartxref\n" + ib + "\n%%EOF\n");
});
}
function Pa() {
if (typeof a.CompressionStream !== "function" || !a.Response || !a.Blob) return null;
return function (Sa) { return new a.Response(new a.Blob([Na(Sa)]).stream().pipeThrough(new a.CompressionStream("deflate"))).arrayBuffer(); };
}
function Qa(Sa, Ta) {
var Ua = x(Sa), Va = c().TEXTOS; if (!Ua || !Ua.documentos) return null;
var Wa = Ua.documentos.tipos.map(function (Ya) { return { numero: Ya[0], nome: Ya[1], itens: Ya[2].map(function (Za, _a) { return { id: Ya[0] + "-" + _a, letra: Za[0], texto: Va[Za[1]] }; }) }; });
if (Ta == null) return Wa; for (var Xa = 0; Xa < Wa.length; Xa++) if (Wa[Xa].numero === Ta) return Wa[Xa]; return null;
}
var Ra = { VERSAO: 1, gerar: Fa, normalizar: A, perfil: x, modalidade: y, areas: R, selo: xa, estilo: V, linhasDeArea: ya, documentos: Qa, conferirArquivo: La, reduzirPdf: Oa, compressorDoNavegador: Pa,
_int: { contornoUniao: E, hachuraUniao: K, partes: L, fracaoComParede: M, arrumarUma: Aa, cobertos: Ba, buracos: H, arrumarVarias: Ca, frente: aa,
mapa: ea, implantacao: ja, situacao: ra, corte: ta, fachada: ua, larguraCalcada: ca } };
a.LegalMun = Ra;
if (typeof module !== "undefined" && module.exports) module.exports = Ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
