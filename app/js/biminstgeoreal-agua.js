/*RA:ebebb4cebe4c4570ee7d6f6e0426ee2c:e3d46f521942eb6dd7c4701deaf40dbe*/
(function (a) {
"use strict";
var b = 0.001;
var c = {
joelho_rosca: { pag: 20, leitura: "A vértice→face soldável; B Ø externo; C vértice→face da rosca", dns: { "20x1/2": { A: 27.5, B: 28, C: 26 }, "25x1/2": { A: 29, B: 34, C: 27.7 }, "25x3/4": { A: 36.5, B: 34, C: 34.3 }, "32x3/4": { A: 36.5, B: 43, C: 33.6 } } },
luva_rosca: { pag: 24, leitura: "A comprimento total; B Ø externo", dns: { "20x1/2": { A: 35, B: 30 }, "25x1/2": { A: 37.5, B: 36.5 }, "25x3/4": { A: 35, B: 32 }, "32x1": { A: 43, B: 40.5 }, "40x1 1/4": { A: 49, B: 54 }, "50x1 1/2": { A: 65, B: 60.5 } } },
luva_bucha: { pag: 24, leitura: "A comprimento total; B Ø externo", dns: { "20x1/2": { A: 32.5, B: 30 }, "25x1/2": { A: 35, B: 38 }, "25x3/4": { A: 35, B: 32.2 }, "32x1": { A: 43, B: 44 } } },
te_rosca: { pag: 27, leitura: "A linha face a face; B Ø externo da linha; C base da linha→face do ramal", dns: { "20x1/2": { A: 55, B: 26, C: 40 }, "25x1/2": { A: 60, B: 34, C: 45.3 }, "25x3/4": { A: 66, B: 34, C: 45.8 }, "32x3/4": { A: 73, B: 43, C: 55.8 } } },
te_bucha: { pag: 28, leitura: "A linha face a face; B Ø externo da linha; C base da linha→face do ramal", dns: { "20x1/2": { A: 55, B: 26, C: 40 }, "25x1/2": { A: 60, B: 34, C: 45.3 }, "25x3/4": { A: 66, B: 34, C: 45.8 } } },
joelho90_reducao: { pag: 19, leitura: "A vértice→face menor; C vértice→face maior; B Ø externo maior", dns: { "25x20": { A: 30, B: 34, C: 30 }, "32x25": { A: 36, B: 43, C: 36 } } },
bucha_longa: { pag: 12, leitura: "A comprimento total; B Ø externo da bolsa menor; P Ø da ponta", dns: { "32x20": { A: 41, B: 28 }, "40x20": { A: 48.7, B: 28 }, "40x25": { A: 49.6, B: 28 }, "50x20": { A: 58, B: 28 }, "50x25": { A: 58.7, B: 34 }, "50x32": { A: 59.5, B: 43 }, "60x25": { A: 67.3, B: 34 }, "60x32": { A: 68.2, B: 43 } } },
adaptador_caixa: { pag: 9, leitura: "A comprimento total; B Ø da flange; D DN; R rosca", dns: { "20x1/2": { A: 61, B: 64.6 }, "25x3/4": { A: 62, B: 70.7 }, "32x1": { A: 64, B: 79.7 }, "40x1 1/4": { A: 64, B: 100 }, "50x1 1/2": { A: 67, B: 96.7 }, "60x2": { A: 79.8, B: 110.7 }, "75x2 1/2": { A: 94, B: 170 }, "85x3": { A: 100, B: 190 }, "110x4": { A: 120, B: 215 } } }
};
var d = "Amanco Wavin — FT Água Fria Soldável (FTC000001, rev. Out/2025)";
var e = {"joelho":{"20":{"rA":14.3,"rB":12.4,"rC":11.55,"wA":3.5,"ch1":1.8,"ch2":0.9,"rc":11.8,"furo":8.5},"25":{"rA":16.5,"rB":15.1,"rC":14.04,"wA":4,"ch1":1.4,"ch2":1.1,"rc":14.3,"furo":10.8},"32":{"rA":21.5,"rB":19,"rC":18,"wA":6,"ch1":2.5,"ch2":1.3,"rc":18.2,"furo":13.9},"40":{"rA":26,"rB":23.2,"rC":21.65,"wA":7,"ch1":2.8,"ch2":1.6,"rc":21.9,"furo":17.6},"50":{"rA":30.75,"rB":28.65,"rC":27.15,"wA":7.5,"ch1":3,"ch2":1.7,"rc":27.4,"furo":22},"60":{"rA":38,"rB":34.3,"rC":32.15,"wA":8,"ch1":3.7,"ch2":2.2,"rc":32.4,"furo":26.7},"75":{"rA":43,"rB":40,"rC":35,"wA":8.3,"ch1":4,"ch2":2.5,"rc":35.2,"furo":33.3},"85":{"rA":48,"rB":45,"rC":41,"wA":8.7,"ch1":4.45,"ch2":2.6,"rc":41.3,"furo":37.8},"110":{"rA":61.1,"rB":58,"rC":55,"wA":9,"ch1":6.1,"ch2":2.7,"rc":55.5,"furo":48.9}},
"uniao":{"20":{"L":46,"porcaL":18.5,"ch":3.25,"rC":13.1,"rPorca":20.3},"25":{"L":51,"porcaL":20.5,"ch":3.6,"rC":17.5,"rPorca":25.2},"32":{"L":55,"porcaL":23.5,"ch":4,"rC":20.2,"rPorca":29.3},"40":{"L":58,"porcaL":28,"ch":6,"rC":24.5,"rPorca":34.9},"50":{"L":68,"porcaL":30,"ch":7,"rC":30.7,"rPorca":44.2},"60":{"L":78,"porcaL":32.5,"ch":7.5,"rC":36.5,"rPorca":51.5},"75":{"L":94,"porcaL":43.5,"ch":9,"rC":46.4,"rPorca":67.9},"85":{"L":109,"porcaL":45,"ch":10.4,"rC":53.7,"rPorca":77.6},"110":{"L":150,"porcaL":48,"ch":12,"rC":69.6,"rPorca":92.1}},
"correr":{"20":{"anel":10.7},"25":{"anel":12.5},"32":{"anel":13.1},"40":{"anel":18.05},"50":{"anel":19},"60":{"anel":20}}};
var f = "parâmetros da família do fabricante (Biblioteca do escritório; proporção de detalhe, não malha)";
var g = { "1/2": [20.955, 1.814], "3/4": [26.441, 1.814], "1": [33.249, 2.309], "1 1/4": [41.910, 2.309], "1 1/2": [47.803, 2.309], "2": [59.614, 2.309], "2 1/2": [75.184, 2.309], "3": [87.884, 2.309], "4": [113.030, 2.309] };
function h(Sa) { return String(Sa || "").replace(/[”"″]/g, "").replace(/\./g, " ").replace(/\s+/g, " ").trim(); }
function i(Sa) { var Ta = g[h(Sa)]; return Ta ? { D: Ta[0], p: Ta[1], h: 0.640327 * Ta[1], nome: h(Sa) } : null; }
var j = { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2", 75: "2 1/2", 85: "3", 110: "4" };
function k(Sa) { var Ta = e.joelho, Ua = String(Sa); if (Ta[Ua]) return Ta[Ua]; var Va = Object.keys(Ta).map(Number).sort(function (Wa, Xa) { return Math.abs(Wa - Sa) - Math.abs(Xa - Sa); }); return Ta[String(Va[0])]; }
function l(Sa, Ta, Ua) {
var Va = k(Ta), Wa = Sa.cotasTubo("pvc_soldavel", Ta).de, Xa = Ua / 2, Ya = Xa / Va.rA;
var Za = Wa / 2 * Sa.FOLGA;
var _a = Math.max(Za + 0.9, Math.min(Xa - 0.25, Va.rB * Ya)), $a = Math.max(Za + 0.6, Math.min(_a, Va.rC * Ya));
return { dn: Ta, de: Wa, rA: Xa, rB: _a, rC: $a, wA: Va.wA, ch1: Math.max(0.6, Math.min(Va.ch1, (Xa - _a) * 2.2)), ch2: Math.min(0.6, Va.ch2 * 0.5), rIn: Za, furo: Math.min(Va.furo, Za - 0.8), rc: Va.rc * Ya };
}
function m(Sa, Ta, Ua, Va, Wa) {
var Xa = [], Ya = Math.max(1, Math.floor((Ta - Sa) / Wa));
for (var Za = 0; Za <= 2 * Ya; Za++) Xa.push([Sa + Za * Wa / 2, Za % 2 ? Va : Ua]);
return Xa;
}
function n(Sa, Ta) {
var Ua = Sa.b, Va = [];
if (Sa.tipo === "roscaM") {
var Wa = Sa.rosca, Xa = Wa.D / 2, Ya = Xa - Wa.h;
Va.push([0, Ya]);
if (Ta === "longe") Va.push([Sa.Lr, Xa - Wa.h * 0.4]); else Va = Va.concat(m(0.6, Sa.Lr - 0.3, Ya + Wa.h * 0.15, Xa, Wa.p));
Va.push([Sa.Lr, Xa - Wa.h * 0.5]);
return Va;
}
if (Sa.tipo === "ponta") { var Za = Sa.de / 2, _a = Math.min(1.2, Sa.e * 0.6); return [[0, Za - _a], [_a * 2.5, Za], [Sa.Lp, Za]]; }
if (Sa.extP) return Sa.extP;
Va.push([0, Ua.rA - Ua.ch2], [Ua.ch2, Ua.rA], [Ua.wA, Ua.rA], [Ua.wA + Ua.ch1, Ua.rB]);
var $a = Math.max(Ua.wA + Ua.ch1 + 0.5, Sa.pb - 0.2);
Va.push([$a, Ua.rB]);
if (Ua.rB - Ua.rC > 0.05) Va.push([$a + Math.max(0.8, 1.2 * (Ua.rB - Ua.rC)), Ua.rC]);
return Va;
}
function o(Sa, Ta) {
var Ua = Sa.b, Va = Math.min(0.6, Ua.rIn * 0.04);
if (Sa.tipo === "roscaM") return [[0, Sa.furo], [Sa.Lr, Sa.furo]];
if (Sa.tipo === "ponta") return [[0, Sa.de / 2 - Sa.e], [Sa.Lp, Sa.de / 2 - Sa.e]];
if (Sa.tipo === "roscaF") {
var Wa = Sa.rosca, Xa = Wa.D / 2, Ya = Xa - Wa.h, Za = Math.min(Sa.pb, Sa.Lr || Sa.pb);
var _a = [[0, Xa + 0.3]];
if (Ta === "longe") _a.push([Za, Ya + Wa.h * 0.3]); else _a = _a.concat(m(0.5, Za - 0.2, Ya, Xa, Wa.p));
_a.push([Za, Ya], [Za, Ua.furo]);
return _a;
}
if (Sa.tipo === "latao") return [[0, Sa.rL], [Sa.Lr, Sa.rL], [Sa.Lr, Ua.furo]];
var $a = [[0, Ua.rIn + Va], [Va, Ua.rIn], [Sa.pb, Ua.rIn], [Sa.pb, Ua.furo]];
if (Sa.anelBorracha) $a.splice(2, 0, [Sa.anelBorracha[0], Ua.rIn], [Sa.anelBorracha[0], Ua.rIn + Sa.anelBorracha[2]], [Sa.anelBorracha[1], Ua.rIn + Sa.anelBorracha[2]], [Sa.anelBorracha[1], Ua.rIn]);
return $a;
}
function p(Sa, Ta) {
if (Ta <= Sa[0][0]) return Sa[0][1];
for (var Ua = 1; Ua < Sa.length; Ua++) if (Ta <= Sa[Ua][0]) { var Va = Sa[Ua - 1], Wa = Sa[Ua], Xa = Wa[0] - Va[0] < 1e-9 ? 1 : (Ta - Va[0]) / (Wa[0] - Va[0]); return Va[1] + (Wa[1] - Va[1]) * Xa; }
return Sa[Sa.length - 1][1];
}
function q(Sa, Ta) { var Ua = Sa.filter(function (Va) { return Va[0] < Ta - 1e-6; }); Ua.push([Ta, p(Sa, Ta)]); return Ua; }
function r(Sa, Ta, Ua) {
var Va = n(Sa, Ta).map(function (_a) { return _a.slice(); }), Wa = Sa.b.rC, Xa = -1, Ya; for (Ya = 0; Ya + 1 < Va.length; Ya++) if (Va[Ya][1] > Wa + 0.3 && Va[Ya + 1][1] <= Wa + 0.3) Xa = Ya;
if (Ta !== "longe" && Math.abs(Wa - Ua) < 0.3) Va.forEach(function (_a) { if (Math.abs(_a[1] - Wa) < 0.3) _a[1] = Ua - 0.1; });
var Za = Sa.face - Sa.b.rB - 0.2 * Sa.b.rC; if (Ta === "icone" && Xa > 0 && Za > Va[Xa - 1][0] + 1 && Za < Va[Xa][0] - 1) Va.splice(Xa, 0, [Za, Va[Xa][1], 0, 1]);
return { ext: Va, ate: Xa < 0 ? Sa.face : Sa.face - Va[Va.length > Xa + 2 && Va[Xa].length > 2 ? Xa + 2 : Xa + 1][0] };
}
function s(Sa, Ta) { var Ua, Va = 0, Wa = 0; for (Ua = 0; Ua + 1 < Sa.length; Ua++) if (Math.abs(Sa[Ua][1] - Sa[Ua + 1][1]) < 0.3 && Sa[Ua + 1][0] - Sa[Ua][0] > 6) { Va = Sa[Ua][0]; Wa = Sa[Ua][1]; } return { ate: Ta - Va, r: Wa }; }
function t(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za, _a, $a) {
if (!Sa.filete || _a === "longe") return; var ab = v(Ya, _a), bb = v(Za, _a), cb = n(Ya, _a).filter(function (kb) { return kb[0] < Ya.face - ab - 0.01; }), db = n(Za, _a).filter(function (kb) { return kb[0] < Za.face - bb - 0.01; }), eb = Wa.ext.filter(function (kb) { return kb[1] > Xa.b.rC + 0.3; });
var fb = s(cb, Ya.face), gb = s(db, Za.face), hb = s(eb, Xa.face), ib = Math.max(ab, bb) + 1.2, jb = fb.r > Ya.b.rC + 0.3 && Math.abs(fb.r - gb.r) < 0.3 && hb.r > Xa.b.rC + 0.3 && hb.r <= fb.r * 1.02;
Sa.filete(Ta, Ua, Va.dir, Wa.e.dir, Ya.b.rC, Math.min(Xa.b.rC, Ya.b.rC - 0.1), Wa.ate, ab, bb, $a, 0.1, jb ? { rL: fb.r, rR: hb.r, de: ib, atRamal: hb.ate, atA: fb.ate, atB: gb.ate } : null, Xa.b.rC > 0.98 * Ya.b.rC ? Wa.nasce : 0);
}
function u(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za, _a) {
if (!Sa.filete || Za === "longe") return; var $a = function (lb) { var mb = n(lb, Za), nb = mb.reduce(function (ob, pb) { return Math.min(ob, pb[1]); }, 1e9); return mb.filter(function (ob) { return ob[1] > nb + 0.3; }); }, ab = $a(Xa), bb = $a(Ya), cb = s(ab, Xa.face), db = s(bb, Ya.face), eb, fb = 0, gb = 0; if (!(cb.r > 0) || Math.abs(cb.r - db.r) > 0.3) return;
for (eb = 0; eb < ab.length; eb++) if (Math.abs(ab[eb][1] - cb.r) < 0.3) fb = Xa.face - ab[eb][0]; for (eb = 0; eb < bb.length; eb++) if (Math.abs(bb[eb][1] - db.r) < 0.3) gb = Ya.face - bb[eb][0];
var hb = Math.acos(Math.max(-1, Math.min(1, D(Va.dir, Wa.dir)))), ib = Math.max(fb, gb) + 0.3, jb = 0.07, kb = (ib - 1.5 * jb * 2 * cb.r) * Math.tan(hb / 2) / cb.r; if (!(kb < 0.93)) return;
Sa.filete(Ta, Ua, Va.dir, Wa.dir, cb.r, db.r, db.ate, cb.ate, 1e3, _a, jb, null, 0, { ang: Math.min(0.9, Math.acos(Math.max(-1, kb))), desde: ib, rFim: Math.min(Xa.b.rC, Ya.b.rC) - 0.5 });
}
function v(Sa, Ta) { var Ua = n(Sa, Ta), Va, Wa = Sa.face; for (Va = Ua.length - 1; Va >= 0 && Math.abs(Ua[Va][1] - Sa.b.rC) < 0.3; Va--) Wa = Ua[Va][0]; return Math.max(1, Sa.face - Wa); }
function w(Sa, Ta, Ua, Va) {
var Wa = q(Sa, Va), Xa = q(Ta, Ua - Va).map(function (Ya) { return [Ua - Ya[0], Ya[1]]; }).reverse();
if (Math.abs(Wa[Wa.length - 1][1] - Xa[0][1]) < 1e-6) Xa.shift();
return Wa.concat(Xa);
}
function x(Sa, Ta) { return Sa.concat(Ta.slice().reverse()); }
function y(Sa) { return Sa.map(function (Ta) { return Ta.length > 2 ? [Ta[0] * b, Ta[1] * b, Ta[2], Ta[3]] : [Ta[0] * b, Ta[1] * b]; }); }
function z(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za, _a) {
var $a = G(Va), ab = E(Va, $a), bb = [[0, Xa - Za], [Za, Xa], [Wa - Za, Xa], [Wa, Xa - Za]], cb = _a || 0;
function db(pb, qb, rb) { var sb = cb + 2 * Math.PI * rb / Ya, tb = qb / Math.cos(Math.PI / Ya); return A(A(Ua, C(Va, pb * b)), A(C($a, Math.cos(sb) * tb * b), C(ab, Math.sin(sb) * tb * b))); }
Ta.abrir();
for (var eb = 0; eb < bb.length - 1; eb++) for (var fb = 0; fb < Ya; fb++) {
var gb = db(bb[eb][0], bb[eb][1], fb), hb = db(bb[eb][0], bb[eb][1], fb + 1), ib = db(bb[eb + 1][0], bb[eb + 1][1], fb + 1), jb = db(bb[eb + 1][0], bb[eb + 1][1], fb);
var kb = F(E(B(hb, gb), B(jb, gb))); if (D(kb, B(gb, A(Ua, C(Va, D(B(gb, Ua), Va))))) < 0) kb = C(kb, -1);
var lb = Ta.v(gb, kb), mb = Ta.v(hb, kb), nb = Ta.v(ib, kb), ob = Ta.v(jb, kb);
if (D(E(B(hb, gb), B(jb, gb)), kb) > 0) { Ta.t(lb, mb, nb); Ta.t(lb, nb, ob); } else { Ta.t(lb, nb, mb); Ta.t(lb, ob, nb); }
}
[[0, C(Va, -1)], [Wa, Va]].forEach(function (pb) {
var qb = Ta.v(A(Ua, C(Va, pb[0] * b)), pb[1]), rb = [];
for (var sb = 0; sb < Ya; sb++) rb.push(Ta.v(db(pb[0], Xa - Za, sb), pb[1]));
for (var tb = 0; tb < Ya; tb++) { var ub = rb[tb], vb = rb[(tb + 1) % Ya], wb = Ta.pos.slice(ub * 3, ub * 3 + 3), xb = Ta.pos.slice(vb * 3, vb * 3 + 3), yb = Ta.pos.slice(qb * 3, qb * 3 + 3);
if (D(E(B(wb, yb), B(xb, yb)), pb[1]) > 0) Ta.t(qb, ub, vb); else Ta.t(qb, vb, ub); }
});
Ta.fechar();
}
function A(Sa, Ta) { return [Sa[0] + Ta[0], Sa[1] + Ta[1], Sa[2] + Ta[2]]; }
function B(Sa, Ta) { return [Sa[0] - Ta[0], Sa[1] - Ta[1], Sa[2] - Ta[2]]; }
function C(Sa, Ta) { return [Sa[0] * Ta, Sa[1] * Ta, Sa[2] * Ta]; }
function D(Sa, Ta) { return Sa[0] * Ta[0] + Sa[1] * Ta[1] + Sa[2] * Ta[2]; }
function E(Sa, Ta) { return [Sa[1] * Ta[2] - Sa[2] * Ta[1], Sa[2] * Ta[0] - Sa[0] * Ta[2], Sa[0] * Ta[1] - Sa[1] * Ta[0]]; }
function F(Sa) { var Ta = Math.sqrt(D(Sa, Sa)); return Ta > 1e-12 ? C(Sa, 1 / Ta) : [0, 0, 0]; }
function G(Sa) { var Ta = Math.abs(Sa[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]; return F(E(Ta, Sa)); }
function H(Sa) { return Array.isArray(Sa) ? Sa : [Number(Sa.x) || 0, Number(Sa.y) || 0, Number(Sa.z) || 0]; }
function I(Sa, Ta) { return Math.acos(Math.max(-1, Math.min(1, -D(Sa, Ta)))); }
function J(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = (Va + Wa) / 2, $a = (Wa - Va) / 2 * 0.35; Va = _a - $a; Wa = _a + $a;
Ya = Math.min(2.6, 7.5 * (Wa - Va) / Math.max(1, Xa));
var ab = new Sa.Malha(), bb = G(Ua), cb = E(Ua, bb), db = 10, eb = [], fb = [];
ab.abrir();
for (var gb = 0; gb <= db; gb++) for (var hb = 0; hb <= 1; hb++) {
var ib = -Ya / 2 + Ya * gb / db, jb = A(C(bb, Math.cos(ib)), C(cb, Math.sin(ib))), kb = hb ? Wa : Va;
ab.v(A(A(Ta, C(Ua, kb * b)), C(jb, (Xa + 0.06) * b)), jb); fb.push(gb / db, hb);
}
for (var lb = 0; lb < db; lb++) { var mb = lb * 2, nb = (lb + 1) * 2; ab.t(mb, nb, mb + 1); ab.t(nb, nb + 1, mb + 1); }
ab.fechar(); ab.uv = fb;
return { papel: "marcacao", malha: ab, decal: { texto: Za, relevo: true } };
}
function K(Sa, Ta, Ua) { return (Sa === "fabricante" ? "TIGRE" : "AMANCO") + "  " + Ta + " mm" + (Ua ? " x " + Ua + "\"" : "") + "  NBR 5648"; }
function L(Sa, Ta, Ua) { if (Sa === "longe") return 10; if (Sa === "icone") return 64; var Va = Ta >= 75 ? 40 : (Ta >= 40 ? 32 : 28); return Ua >= 3 ? Va - 4 : Va; }
function M(Sa) { return Sa.reduce(function (Ta, Ua) { return Ta + (Ua.decal ? 0 : Ua.malha.idx.length / 3); }, 0); }
function N(Sa, Ta) { return Sa.tetoConexao ? Sa.tetoConexao(Ta, true) : (Ta >= 70 ? 4800 : 3200); }
var O = { joelho90: 1, joelho45: 1, curva90: 1, curva45: 1, joelho90_reducao: 1, joelho_rosca: 1 };
var P = { te: 1, te_reducao: 1, te_bucha: 1, te_rosca: 1, cruzeta: 1 };
function Q(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za, _a) {
var $a = [[Xa, 0], [Ya, 0], [Xa, -Za]];
function ab(eb, fb) { return A(A(A(Ta, C(Va, eb[0] * b)), C(Ua, eb[1] * b)), C(Wa, fb * _a * b)); }
function bb(eb, fb) {
if (D(E(B(eb[1], eb[0]), B(eb[2], eb[0])), fb) < 0) eb = eb.slice().reverse();
var gb = eb.map(function (ib) { return Sa.v(ib, fb); }); for (var hb = 1; hb + 1 < gb.length; hb++) Sa.t(gb[0], gb[hb], gb[hb + 1]);
}
var cb = Math.hypot(Za, Ya - Xa), db = A(C(Va, Za / cb), C(Ua, -(Ya - Xa) / cb));
Sa.abrir();
bb([ab($a[0], 1), ab($a[1], 1), ab($a[2], 1)], Wa);
bb([ab($a[2], -1), ab($a[1], -1), ab($a[0], -1)], C(Wa, -1));
bb([ab($a[1], -1), ab($a[2], -1), ab($a[2], 1), ab($a[1], 1)], db);
bb([ab($a[0], -1), ab($a[1], -1), ab($a[1], 1), ab($a[0], 1)], Ua);
bb([ab($a[0], -1), ab($a[2], -1), ab($a[2], 1), ab($a[0], 1)], C(Va, -1));
Sa.fechar();
}
var R = { luva: 1, luva_correr: 1, luva_rosca: 1, luva_bucha: 1, uniao: 1, luva_reducao: 1, reducao: 1, bucha: 1, bucha_longa: 1, curva_transposicao: 1 };
function S(Sa) { var Ta = Sa.dn2; if (typeof Ta === "string" && /\//.test(Ta)) return h(Ta); if (Sa.rosca) return h(Sa.rosca); return j[Sa.dn] || "1/2"; }
function T(Sa, Ta, Ua) {
var Va = c[Sa]; if (!Va) return null;
var Wa = Ta + "x" + Ua; if (Va.dns[Wa]) return { v: Va.dns[Wa], k: Wa, pag: Va.pag, leitura: Va.leitura };
var Xa = Object.keys(Va.dns).filter(function (Ya) { return Ya.split("x")[0] === String(Ta); });
return Xa.length ? { v: Va.dns[Xa[0]], k: Xa[0], pag: Va.pag, leitura: Va.leitura } : null;
}
function U() { return typeof process !== "undefined" && process.env && process.env.HID_REAL_AGUA === "0"; }
function V(Sa, Ta, Ua, Va) {
Va = Va || {};
if (U() || !Ta || Ta.material !== "pvc_soldavel" || !Ua || !Ua.length) return null;
var Wa = Ta.tipo;
if (!O[Wa] && !P[Wa] && !R[Wa]) return null;
var Xa = {}; Object.keys(Va).forEach(function (kb) { Xa[kb] = Va[kb]; }); Xa.semReal = true;
var Ya = {}; Object.keys(Xa).forEach(function (kb) { Ya[kb] = Xa[kb]; }); Ya.lod = "longe"; Ya.marcacao = false;
var Za = null, _a = Va.lod === "longe" && !Va.marcacao;
try { Za = Sa.conexaoBruta(Ta, Ua, _a ? Xa : Ya); } catch (kb) { Za = null; }
var $a = Va.lod, ab = H(Ta), bb = { fontes: [], pendente: [] }, cb = null;
var db = Za && Za.cotas ? Za.cotas : Sa.cotasConexao("pvc_soldavel", Sa.tipoBaseGeo ? Sa.tipoBaseGeo(Wa) : Wa, Ta.dn, typeof Ta.dn2 === "number" ? Ta.dn2 : 0);
var eb = Za ? Za.portas : [];
function fb(kb) { return eb.filter(function (lb) { return lb.trecho === kb.trecho && lb.lado === kb.lado; })[0] || null; }
var gb = db.perfilMedido ? "fabricante" : "ficha";
var hb = null; try { hb = ba(Sa, Ta, Ua, Va, Za); } catch (kb) { hb = null; bb.erroTigre = String(kb && kb.stack || kb); }
if (hb) {
var ib = {}; Object.keys(db || {}).forEach(function (kb) { ib[kb] = db[kb]; }); Object.keys(hb.cotas).forEach(function (kb) { ib[kb] = hb.cotas[kb]; });
ib.produto = true; if (!ib.perfilMedido) ib.perfilMedido = "tigre:" + hb.cotas.chaveTigre; ib.aConferir = false;
if (Va.marcacao && hb.marca) { hb.marca.decal.papel = (Wa === "joelho_bucha" || Wa === "te_bucha" || Wa === "luva_bucha") ? "azul" : "corpo"; hb.partes.push(hb.marca); }
return { partes: hb.partes, portas: hb.portas, cotas: ib, aConferir: false, real: true, fonte: "Tigre" };
}
if (!_a) { Za = null; try { Za = Sa.conexaoBruta(Ta, Ua, Xa); } catch (kb) { Za = null; } db = Za && Za.cotas ? Za.cotas : db; eb = Za ? Za.portas : []; gb = db.perfilMedido ? "fabricante" : "ficha"; }
bb.fonte = "Amanco";
try {
if (O[Wa]) cb = za(Sa, Ta, Ua, Va, db, fb, bb);
else if (P[Wa]) cb = Aa(Sa, Ta, Ua, Va, db, fb, bb);
else cb = Ca(Sa, Ta, Ua, Va, db, fb, bb);
} catch (kb) { cb = null; bb.erro = String(kb && kb.message || kb); }
if (!cb) return Za;
var jb = {}; Object.keys(db || {}).forEach(function (kb) { jb[kb] = db[kb]; });
jb.real = bb; jb.produto = true; if (!jb.perfilMedido) jb.perfilMedido = "real-agua";
if (Va.marcacao && bb.marca) { bb.marca.decal.papel = (Wa === "joelho_bucha" || Wa === "te_bucha" || Wa === "luva_bucha") ? "azul" : "corpo"; cb.push(bb.marca); }
return { partes: cb, portas: eb, cotas: jb, aConferir: !!(Za && Za.aConferir) || bb.pendente.length > 0, real: true, fonteFace: gb };
}
function W(Sa, Ta, Ua) { return Sa + "-" + Ta + (Ua ? "x" + Ua : ""); }
function X(Sa, Ta, Ua) { var Va = Ja[W(Sa, Ta, Ua)] || null; return Va && Sa === "adaptador" && Va.descricao === "Produto Inexistente" ? null : Va; }
function Y(Sa, Ta) {
var Ua = /x\s*([\d\s\/]+?)\s*(''|"|”|pol)/i.exec((Sa && Sa.descricao) || ""); if (Ua && i(Ua[1])) return i(Ua[1]);
var Va = Sa && Sa.fam || "", Wa = /Joelho|Te /.test(Va) && Ta === 32 ? "3/4" : (j[Ta] || "1/2");
return i(Wa);
}
function Z(Sa, Ta) { return "TIGRE  " + Ta + " mm  NBR 5648" + (Sa && Sa.codigo ? "  " + Sa.codigo : ""); }
function _(Sa, Ta, Ua) { var Va = 0; Sa.forEach(function (Wa) { if (Wa[0] >= Ta - (Ua || 3)) Va = Math.max(Va, Wa[1]); }); return Va || Sa[Sa.length - 1][1]; }
function $(Sa, Ta, Ua, Va, Wa) {
var Xa = _(Ta.ext, Ta.face), Ya = l(Sa, Ta.dn, 2 * Xa), Za = { tipo: Ua || "sold", face: Ta.face, pb: Math.max(1, Ta.face - Ta.conector), b: Ya, dn: Ta.dn, rBoca: Xa };
if (Wa) Ya.furo = Math.min(Wa, Ya.rIn - 0.8);
ta(Za, Ta);
if (Ua === "roscaF" && Va) { Za.rosca = Va; Za.Lr = Za.pb; if (Va.D / 2 + 0.3 > Xa - 1.2) { Za.tipo = "sold"; } }
if (Ua === "latao" && Va) { Za.rosca = Va; Za.Lr = Za.pb; Za.rL = Math.min(Xa - 1.4, Va.D / 2 + 1.1); if (Za.rL < Va.D / 2 + 0.3) Za.tipo = "sold"; }
return Za;
}
function aa(Sa, Ta, Ua, Va, Wa) {
if (Ta.passante) return null;
var Xa = Sa && Sa.portas ? Sa.portas.filter(function (Za) { return Za.trecho === Ta.trecho && Za.lado === Ta.lado; })[0] : null, Ya = {};
if (Xa) Object.keys(Xa).forEach(function (Za) { Ya[Za] = Xa[Za]; }); else { Ya.trecho = Ta.trecho; Ya.lado = Ta.lado; Ya.dir = Ta.dir; Ya.dn = Ta.dn; }
["ponta", "bolsaAtras", "faceProduto", "produto"].forEach(function (Za) { delete Ya[Za]; });
Ya.z = Ua * b; Ya.recuo = Math.max(0, Va) * b; Ya.pb = Math.max(0, Ua - Math.max(0, Va)) * b; Ya.rBoca = Wa; Ya.tigre = true;
return Ya;
}
function ba(Sa, Ta, Ua, Va, Wa) {
var Xa = Ta.tipo, Ya = Ta.dn;
if (O[Xa] && !/45$/.test(Xa)) {
if (Ua.length < 2) return null;
var Za = [Ua[0].dn || Ya, Ua[1].dn || Ya], _a = Xa === "joelho90_reducao" ? X(Xa, Math.max(Za[0], Za[1]), Math.min(Za[0], Za[1])) : X(Xa, Ya);
return _a ? ga(Sa, Ta, Ua, Va, Wa, _a) : null;
}
if (P[Xa]) {
if (Ua.length < 3) return null;
var $a = ca(Ua), ab = Ua.filter(function (ib, jb) { return jb !== $a[0] && jb !== $a[1]; }), bb = Math.min.apply(null, ab.map(function (ib) { return ib.dn || Ya; }));
var cb = (Xa === "te" || Xa === "te_reducao") ? (bb < Ya - 0.5 ? X("te_reducao", Ya, bb) : X("te", Ya)) : X(Xa, Ya);
return cb ? ja(Sa, Ta, Ua, Va, Wa, cb, $a, ab) : null;
}
if (R[Xa] && Xa !== "curva_transposicao") {
if (Ua.length < 2 || Math.abs(D(Ua[0].dir, Ua[1].dir) + 1) > 0.02) return null;
var db = /^(bucha|bucha_longa|luva_reducao|reducao)$/.test(Xa), eb = Ua[0].dn || Ya, fb = Ua[1].dn || Ya;
var gb = db ? X(Xa === "reducao" ? "luva_reducao" : Xa, Math.max(eb, fb), Math.min(eb, fb)) : X(Xa, Ya);
return gb ? oa(Sa, Ta, Ua, Va, Wa, gb) : null;
}
if (Xa === "curva_transposicao") { var hb = X(Xa, Ya); return hb ? qa(Sa, Ta, Ua, Va, Wa, hb) : null; }
return null;
}
function ca(Sa) { var Ta = null, Ua = 1e9; for (var Va = 0; Va < Sa.length; Va++) for (var Wa = Va + 1; Wa < Sa.length; Wa++) { var Xa = I(Sa[Va].dir, Sa[Wa].dir); if (Xa < Ua) { Ua = Xa; Ta = [Va, Wa]; } } return Ta; }
function da(Sa, Ta, Ua, Va, Wa) { var Xa; do { Xa = Wa(Ua); Ua -= 4; } while (M(Xa) > Ta && Ua >= 12 && Va !== "icone"); return { partes: Xa, segs: Ua + 4 }; }
function ea(Sa) { var Ta = Sa.ext, Ua = Ta.length, Va = Ta[Ua - 1][1]; return Ta.some(function (Wa, Xa) { return Xa > 0 && Wa[0] > Sa.conector + 1 && Va - Wa[1] > 0.6; }); }
function fa(Sa, Ta) { var Ua = {}, Va = Sa.face - Ta.face; Object.keys(Sa).forEach(function (Wa) { Ua[Wa] = Sa[Wa]; }); Ua.ext = Ta.ext.map(function (Wa) { return [Wa[0] + Va, Wa[1]]; }); return Ua; }
function ga(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Ua[0], _a = Ua[1], $a = I(Za.dir, _a.dir), ab = Va.lod, bb = H(Ta), cb = Ta.tipo;
if (Math.abs($a - Math.PI / 2) > 0.03) return null;
if (Va.pernaRosca === 0 && (cb === "joelho_rosca" || cb === "joelho_bucha")) { var db = Za; Za = _a; _a = db; }
var eb = Xa.pernas.slice(), fb, gb, hb = null, ib = "sold";
if (cb === "joelho_rosca" || cb === "joelho_bucha") { gb = eb.filter(function (Bb) { return Bb.id === 2; })[0]; fb = eb.filter(function (Bb) { return Bb !== gb; })[0]; hb = Y(Xa, Ta.dn); ib = cb === "joelho_rosca" ? "roscaF" : "latao";
if (ea(gb) && !ea(fb)) { var jb = fb, kb = gb; fb = fa(jb, kb); gb = fa(kb, jb); }
}
else if (Xa.dn2) { fb = eb.filter(function (Bb) { return Bb.dn === (Za.dn || Ta.dn); })[0]; gb = eb.filter(function (Bb) { return Bb !== fb; })[0]; }
else { fb = eb[0]; gb = eb[1]; }
if (!fb || !gb) return null;
var lb = $(Sa, fb, "sold", null, Xa.furo), mb = $(Sa, gb, ib, hb, Xa.furo);
var nb = /^(joelho90|curva90)$/.test(cb) && Xa.rArcoMed && Xa.rArcoMed <= Xa.rC * 1.03, ob = nb ? Xa.rArcoMed : Xa.rC;
ta(lb, fb, ob); ta(mb, gb, ob);
var pb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de, qb = (nb ? Xa.rcMed : (Xa.rcMedC || Xa.rcMed)) || Xa.rc || Math.max(lb.b.rC, mb.b.rC), rb = /^curva/.test(cb);
var sb = Sa.cotovelo(bb, Za.dir, _a.dir, lb.face * b, mb.face * b, qb * b, ab === "longe" ? Math.PI / 4 : $a / (rb || ab === "icone" ? 24 : 10) * 1.0001);
var tb = sb.L / b, ub = sb.Rb / b, vb = ub * Math.tan($a / 2), wb = lb.face - vb + ub * $a / 2;
var xb = y(x(w(n(lb, ab), n(mb, ab), tb, wb), w(o(lb, ab), o(mb, ab), tb, wb)));
var yb = cb === "joelho_bucha" ? "azul" : "corpo";
var zb = da(Sa, N(Sa, pb), L(ab, pb, 2), ab, function (Bb) { var Cb = new Sa.Malha(); Sa.varrer(Cb, sb, xb, Bb, true); u(Sa, Cb, bb, Za, _a, lb, mb, ab, Bb); return [{ papel: yb, malha: Cb }]; });
if (mb.tipo === "latao") zb.partes.push(Ba(Sa, A(bb, C(_a.dir, mb.face * b)), C(_a.dir, -1), mb, ab, zb.segs));
var Ab = Ya ? [] : [aa(Wa, Za, fb.face, fb.conector, lb.rBoca), aa(Wa, _a, gb.face, gb.conector, mb.rBoca)].filter(Boolean);
return { partes: zb.partes, portas: Ab, marca: J(Sa, A(bb, C(Za.dir, lb.face * b)), C(Za.dir, -1), Math.min(4, lb.pb * 0.2), Math.max(6, Math.min(lb.pb - 1, lb.face - vb - 1)), lb.b.rB, 1.6, Z(Xa, Ta.dn)),
cotas: { rosca: hb ? hb.nome : undefined, z: fb.face, zp: fb.face, pb: fb.face - fb.conector, od: 2 * lb.rBoca, R: rb ? qb : undefined, rCentral: qb, chaveTigre: W(cb, Xa.dn, Xa.dn2), codigoTigre: Xa.codigo, fonteReal: "Tigre — " + (Xa.descricao || Xa.fam) + " (medidas da família da Biblioteca do escritório)", origemFace: "produto Tigre" } };
}
function ha(Sa, Ta) {
var Ua = {}, Va = Sa.extP, Wa = Va && Va[Va.length - 1], Xa = Ta.b.rC, Ya = Math.min(Ta.b.furo, Xa) * 0.9, Za; if (Sa.tipo === "sold" || !Wa || Wa[1] < Xa - 0.3) return Sa;
Object.keys(Sa.b).forEach(function (_a) { Ua[_a] = Sa.b[_a]; }); Ua.rC = Math.min(Xa, Wa[1]); Sa.b = Ua; Za = Sa.face - Wa[0] - Ya - 0.5;
if (Wa[1] > Ua.rC + 0.3 && Za > 0.8) Sa.extP = Va.concat([[Wa[0] + Math.min(Za, 1.2 * (Wa[1] - Ua.rC)), Ua.rC]]); return Sa;
}
function ia(Sa) {
var Ta = Sa.extP, Ua, Va = -1, Wa = -1; if (!Ta || Ta.length < 4) return Sa;
for (Ua = 0; Ua + 1 < Ta.length; Ua++) if (Math.abs(Ta[Ua][1] - Ta[Ua + 1][1]) < 0.15 && Ta[Ua + 1][0] - Ta[Ua][0] > 6) Va = Ua + 1;
if (Va < 0 || Va > Ta.length - 3) return Sa;
for (Ua = Va + 1; Ua + 1 < Ta.length && Wa < 0; Ua++) if (Math.abs(Ta[Ua][1] - Ta[Ua + 1][1]) < 0.1 && Ta[Ua + 1][0] - Ta[Ua][0] >= 3) Wa = Ua;
if (Wa > 0 && Ta[Wa][1] < Ta[Va][1]) Sa.extP = Ta.slice(0, Va + 1).concat([Ta[Wa], [Ta[Ta.length - 1][0], Ta[Wa][1]]]); return Sa;
}
function ja(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = Ta.tipo, $a = Va.lod, ab = H(Ta), bb = Ua[Ya[0]], cb = Ua[Ya[1]];
var db = Xa.pernas.filter(function (rb) { return rb.linha; }), eb = Xa.pernas.filter(function (rb) { return !rb.linha; });
if (db.length < 2 || eb.length < Za.length) return null;
var fb = (_a === "te_rosca" || _a === "te_bucha") ? Y(Xa, Ta.dn) : null, gb = _a === "te_rosca" ? "roscaF" : (_a === "te_bucha" ? "latao" : "sold");
var hb = ia($(Sa, db[0], "sold", null, Xa.furo)), ib = ia($(Sa, db[1], "sold", null, Xa.furo)), jb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de;
var kb = hb.face + ib.face, lb = Sa.reta(A(ab, C(bb.dir, hb.face * b)), C(bb.dir, -1));
var mb = y(x(w(n(hb, $a), n(ib, $a), kb, hb.face), w(o(hb, $a), o(ib, $a), kb, hb.face)));
var nb = Za.map(function (rb, sb) {
var tb = eb[sb], ub = ha($(Sa, tb, gb, fb, Xa.furo), hb), vb = Math.max(0.5, Math.min(hb.b.furo, ub.b.rC) * 0.9), wb = ub.face - vb;
var xb = r(ub, $a, hb.b.rC), yb = q(xb.ext, wb).map(function (Ab) { return [ub.face - Ab[0], Ab[1]].concat(Ab.slice(2)); }).reverse(); yb[0] = [yb[0][0], yb[0][1], 0, 1]; if ($a === "icone") yb.splice(1, 0, [yb[0][0] + 0.6, yb[0][1], 0, 1]);
var zb = q(o(ub, $a), wb).map(function (Ab) { return [ub.face - Ab[0], Math.min(Ab[1], ub.b.rC - 0.4)]; }).reverse();
return { e: rb, pt: tb, pe: ub, cam: Sa.reta(ab, rb.dir), lp: y(x(yb, zb)), ate: xb.ate, ext: xb.ext, nasce: vb };
});
var ob = _a === "te_bucha" ? "azul" : "corpo";
var pb = da(Sa, N(Sa, jb), L($a, jb, Ua.length), $a, function (rb) { var sb = new Sa.Malha(); Sa.varrer(sb, lb, mb, rb, true); nb.forEach(function (tb) { Sa.varrer(sb, tb.cam, tb.lp, rb, true); t(Sa, sb, ab, bb, tb, tb.pe, hb, ib, $a, rb); }); return [{ papel: ob, malha: sb }]; });
nb.forEach(function (rb) { if (rb.pe.tipo === "latao") pb.partes.push(Ba(Sa, A(ab, C(rb.e.dir, rb.pe.face * b)), C(rb.e.dir, -1), rb.pe, $a, pb.segs)); });
var qb = [aa(Wa, bb, db[0].face, db[0].conector, hb.rBoca), aa(Wa, cb, db[1].face, db[1].conector, ib.rBoca)]
.concat(nb.map(function (rb) { var sb = aa(Wa, rb.e, rb.pt.face, rb.pt.conector, rb.pe.rBoca); if (sb) sb.ramal = true; return sb; })).filter(Boolean);
return { partes: pb.partes, portas: qb, marca: J(Sa, A(ab, C(bb.dir, hb.face * b)), C(bb.dir, -1), Math.min(4, hb.pb * 0.2), Math.max(6, hb.pb - 1), hb.b.rB, 1.5, Z(Xa, Ta.dn)),
cotas: { rosca: fb ? fb.nome : undefined, zr: db[0].face, zp: db[0].face, zb: eb[0].face, pb: db[0].face - db[0].conector, od: 2 * hb.rBoca, odb: 2 * nb[0].pe.rBoca, chaveTigre: W(Xa.dn2 ? "te_reducao" : _a, Xa.dn, Xa.dn2), codigoTigre: Xa.codigo, fonteReal: "Tigre — " + (Xa.descricao || Xa.fam), origemFace: "produto Tigre" } };
}
function ka(Sa) {
var Ta = Sa.ext[0][1], Ua = Sa.ext[Sa.ext.length - 1][1];
if (Math.abs(Ta - Ua) < 0.3) return Sa.bocas.filter(function (Wa) { return Wa.id === 2; })[0] || Sa.bocas[Sa.bocas.length - 1];
var Va = Ta > Ua ? -1 : 1; return Sa.bocas.filter(function (Wa) { return Wa.sinal === Va; })[0];
}
function la(Sa, Ta, Ua) {
if (Sa === "luva_rosca" && Ta === ka(Ua)) return "roscaF";
if (Sa === "luva_bucha" && Ta === ka(Ua)) return "latao";
if (Sa === "adaptador" && Ta.id === 2) return "roscaM";
return "sold";
}
function ma(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.L, Za = Ta.bocas.map(function (gb) { var hb = Xa ? Ta.max - gb.conector : gb.conector - Ta.min, ib = Xa ? gb.sinal > 0 : gb.sinal < 0, jb = ib ? hb : Ya - hb; var kb = la(Ua, gb, Ta); return { b: gb, inicio: ib, prof: jb, tipo: kb, dn: /^luva_(rosca|bucha)$/.test(Ua) && kb === "sold" ? Ta.dn : gb.dn }; });
var _a = Ta.furo || 1e9, $a = Za.filter(function (gb) { return gb.inicio; })[0], ab = Za.filter(function (gb) { return !gb.inicio; })[0];
function bb(gb) {
if (!gb || gb.prof < 1) return null;
var hb = Sa.cotasTubo("pvc_soldavel", gb.dn).de / 2 * Sa.FOLGA, ib = Math.min(0.6, hb * 0.04);
_a = Math.min(_a, hb - 0.8);
if (gb.tipo === "roscaF" && Wa) { var jb = Wa.D / 2, kb = jb - Wa.h; _a = Math.min(_a, kb - 0.6); var lb = [[0, jb + 0.3]]; lb = Va === "longe" ? lb.concat([[gb.prof, kb + Wa.h * 0.3]]) : lb.concat(m(0.5, gb.prof - 0.2, kb, jb, Wa.p)); lb.push([gb.prof, kb]); return lb; }
if (gb.tipo === "latao" && Wa) { var mb = Wa.D / 2 + 1.1; gb.rL = mb; _a = Math.min(_a, Wa.D / 2 - Wa.h - 0.8); return [[0, mb], [gb.prof, mb]]; }
if (gb.tipo === "roscaM") return null;
return [[0, hb + ib], [ib, hb], [gb.prof, hb]];
}
var cb = bb($a), db = bb(ab), eb = [];
if (_a > 1e8) _a = (Ta.ext[0][1]) * 0.6;
if (cb) eb = eb.concat(cb).concat([[cb[cb.length - 1][0], _a]]); else eb.push([0, _a]);
if (db) { var fb = db.map(function (gb) { return [Ya - gb[0], gb[1]]; }).reverse(); eb.push([fb[0][0], _a]); eb = eb.concat(fb); } else eb.push([Ya, _a]);
return { int: eb, bocas: Za };
}
function na(Sa, Ta, Ua, Va) {
var Wa = Ua - Ta, Xa = 0.2 * Wa, Ya = p(Sa, Ua + 0.6), Za = 0.13 * Wa, _a = Ya + 0.3 * (Va - Ya), $a = Sa.filter(function (bb) { return bb[0] < Ta - 0.01 && bb[1] < Va - 0.3; }), ab = Sa.filter(function (bb) { return bb[0] > Ua + 0.01 && bb[1] < Va - 0.3; });
return $a.concat([[Ta, Va - 2.2], [Ta + 1.4, Va - 0.8], [Ua - Xa, Va - 0.8], [Ua - Xa + 0.7, Va], [Ua, Va], [Ua, Va - 0.42 * (Va - _a)], [Ua - Za, Va - 0.46 * (Va - _a)], [Ua - Za, _a], [Ua - 0.4, _a]], ab);
}
function oa(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Ta.tipo, Za = Va.lod, _a = H(Ta), $a = Ua[0], ab = Ua[1], bb = (Ya === "luva_rosca" || Ya === "luva_bucha") ? Y(Xa, Ta.dn) : null;
var cb = Xa.bocas.filter(function (Jb) { return Jb.sinal > 0; })[0], db = ab;
if (/bucha|reducao/.test(Ya)) db = ($a.dn || Ta.dn) === cb.dn ? $a : ab;
else if (bb) db = ka(Xa).sinal > 0 ? ab : $a;
else if (Ya === "adaptador") db = cb.id === 2 ? ab : $a;
var eb = db === $a ? ab : $a, fb = db.dir, gb = Xa.L;
var hb = Xa.ext.map(function (Jb) { return [Jb[0] - Xa.min, Jb[1]]; });
if (hb[0][0] > 1e-6) hb.unshift([0, hb[0][1] * 0.97]); else hb[0] = [0, hb[0][1] * 0.97];
if (hb[hb.length - 1][0] < gb - 1e-6) hb.push([gb, hb[hb.length - 1][1] * 0.97]);
var ib = ma(Sa, Xa, Ya, Za, bb, false), jb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de, kb = Sa.reta(A(_a, C(fb, Xa.min * b)), fb);
var lb = null;
if (Ya === "uniao" && Za !== "longe") {
var mb = Math.max.apply(null, hb.map(function (Jb) { return Jb[1]; })), nb = hb.filter(function (Jb) { return Jb[1] >= mb - 0.3; });
if (nb.length >= 2) { var ob = nb[0][0], pb = nb[nb.length - 1][0]; hb = na(hb, ob, pb, mb); lb = { uA: ob + 0.03 * gb, uB: pb - 0.085 * gb, r: mb }; }
}
var qb = ib.bocas.filter(function (Jb) { return Jb.tipo === "roscaF" || Jb.tipo === "latao"; })[0];
if ((Ya === "luva_rosca" || Ya === "luva_bucha") && qb && Za !== "longe") {
var rb = Math.min(qb.prof * 0.9, gb * 0.45), sb = qb.inicio ? 0 : gb - rb, tb = qb.inicio ? rb : gb, ub = 0;
hb.forEach(function (Jb) { if (Jb[0] >= sb - 0.01 && Jb[0] <= tb + 0.01) ub = Math.max(ub, Jb[1]); });
if (ub > 0) { hb = hb.map(function (Jb) { return Jb[0] >= sb && Jb[0] <= tb && Jb[1] >= ub - 0.3 ? [Jb[0], Jb[1] - 0.8] : Jb; }); lb = { uA: sb + (qb.inicio ? 0.09 * gb : 0.4), uB: tb - (qb.inicio ? 0.4 : 0.09 * gb), r: ub }; }
}
var vb = y(x(hb, ib.int)), wb = Ya === "luva_bucha" ? "azul" : "corpo";
var xb = da(Sa, N(Sa, jb), L(Za, jb, 2), Za, function (Jb) { var Kb = new Sa.Malha(); Sa.varrer(Kb, kb, vb, Jb, true); return [{ papel: wb, malha: Kb }]; });
if (lb && lb.uB - lb.uA > 3) {
var yb = xb.partes[0].malha, zb = G(fb), Ab = E(fb, zb), Bb = kb.em((lb.uA + lb.uB) / 2 * b).p, Cb = lb.n || 8;
for (var Db = 0; Db < Cb; Db++) {
var Eb = 2 * Math.PI * (Db + 0.5) / Cb, Fb = A(C(zb, Math.cos(Eb)), C(Ab, Math.sin(Eb))), Gb = E(Fb, fb);
if (Sa.nervura && Sa.nervura(yb, kb.em(0).p, fb, Fb, E(fb, Fb), { u0: lb.uA, u1: lb.uB, r: lb.r - 0.8, alt: 0.8, larg: Math.max(1.2, 0.075 * lb.r), redondo0: true, redondo1: true, fino: Za === "icone" })) continue;
Sa.caixaM(yb, A(Bb, C(Fb, (lb.r - 0.75) * b)), [Fb, fb, Gb], [0.75 * b, ((lb.uB - lb.uA) / 2 - 0.6) * b, Math.max(1, 0.09 * lb.r) * b]);
}
}
ib.bocas.forEach(function (Jb) {
if (Jb.tipo === "latao" && bb) { var Kb = Jb.inicio ? A(_a, C(fb, Xa.min * b)) : A(_a, C(fb, Xa.max * b)); xb.partes.push(Ba(Sa, Kb, Jb.inicio ? fb : C(fb, -1), { rosca: bb, Lr: Jb.prof, rL: Jb.rL }, Za, xb.segs)); }
});
if (Ya === "luva_correr" && Za !== "longe") ib.bocas.forEach(function (Jb) { if (Jb.prof < 1) return; var Kb = Jb.inicio ? A(_a, C(fb, Xa.min * b)) : A(_a, C(fb, Xa.max * b)); xb.partes.push(pa(Sa, Kb, Jb.inicio ? fb : C(fb, -1), Jb.dn, xb.segs)); });
var Hb = [];
ib.bocas.forEach(function (Jb) {
var Kb = Jb.b.sinal > 0 ? db : eb, Lb = Jb.b.sinal > 0 ? Xa.max : -Xa.min, Mb = Jb.b.sinal > 0 ? Jb.b.conector : -Jb.b.conector;
var Nb = aa(Wa, Kb, Lb, Mb, _(Xa.ext.map(function (Ob) { return [Jb.b.sinal > 0 ? Ob[0] : -Ob[0], Ob[1]]; }), Lb)); if (Nb) Hb.push(Nb);
});
var Ib = p(hb, gb / 2);
return { partes: xb.partes, portas: Hb, marca: J(Sa, kb.em(0).p, fb, gb * 0.3, gb * 0.7, Ib, 1.4, Z(Xa, Ta.dn)),
cotas: { rosca: bb ? bb.nome : undefined, L: gb, pb: Xa.bocas[0] ? Math.abs((Xa.bocas[0].sinal > 0 ? Xa.max : Xa.min) - Xa.bocas[0].conector) : undefined, od: 2 * p(hb, 0.5), chaveTigre: W(Ya, Xa.dn, Xa.dn2), codigoTigre: Xa.codigo, fonteReal: "Tigre — " + (Xa.descricao || Xa.fam), origemFace: "produto Tigre" } };
}
function pa(Sa, Ta, Ua, Va, Wa) {
var Xa = Sa.cotasTubo("pvc_soldavel", Va).de / 2 * Sa.FOLGA, Ya = 2 * Xa, Za = 2.5, _a = Za + Math.max(2.2, 0.08 * Ya), $a = Math.max(1, 0.05 * Ya), ab = new Sa.Malha();
Sa.varrer(ab, Sa.reta(Ta, Ua), y([[Za, Xa - 0.35], [Za, Xa + $a * 0.4], [_a, Xa + $a * 0.4], [_a, Xa - 0.35]]), Wa, true);
return { papel: "anel", malha: ab };
}
function qa(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Va.lod, Za = Ua[0], _a = Ua[1], $a = Sa.cotasTubo("pvc_soldavel", Ta.dn).de, ab = Xa.L, bb = ab / 2 - Xa.conector;
if (Math.abs(D(Za.dir, _a.dir) + 1) > 0.02) return null;
var cb = F(B(_a.dir, Za.dir)), db = Math.abs(cb[1]) < 0.9 ? [0, 1, 0] : G(cb);
if (Va.cima || Ta.cima) { var eb = H(Va.cima || Ta.cima), fb = B(eb, C(cb, D(eb, cb))); if (Math.sqrt(D(fb, fb)) > 0.5) db = F(fb); }
var gb = F(E(cb, db)), hb = (((Sa.dados ? Sa.dados() : {}).conexoes || {}).pvc_soldavel || {}).curva_transposicao, ib = hb && hb[String(Ta.dn)] ? hb[String(Ta.dn)].R : 0,
jb = Math.max(Xa.crista, ib + $a / 2), kb = Xa.B > jb ? 2 * Xa.B : 0, lb = kb ? kb / 4 : 0, mb = kb ? (lb * lb + jb * jb / 4) / jb : Math.max(Xa.raio || jb, jb / 2 + 0.5);
if (!kb) { var nb = 1 - jb / (2 * mb); lb = mb * Math.sqrt(Math.max(0, 1 - nb * nb)); }
var ob = 4 * lb;
var pb = A(H(Ta), C(Za.dir, (ab / 2) * b)), qb = (ab - ob) / 2, rb = [], sb = Ya === "longe" ? 8 : 32;
function tb(Fb) { var Gb = Fb - qb, Hb = Math.min(Gb, ob - Gb); if (Gb <= 0 || Gb >= ob) return 0; return Hb <= lb ? mb - Math.sqrt(Math.max(0, mb * mb - Hb * Hb)) : jb - (mb - Math.sqrt(Math.max(0, mb * mb - (2 * lb - Hb) * (2 * lb - Hb)))); }
for (var ub = 0; ub <= sb; ub++) rb.push((qb + ob * ub / sb) * b);
var vb = { estacoes: rb, em: function (Fb) {
var Gb = Fb / b, Hb = tb(Gb) * b, Ib = (tb(Gb + 0.05) - tb(Gb - 0.05)) / 0.1;
var Jb = F(A(cb, C(db, Ib))); return { p: A(A(pb, C(cb, Fb)), C(db, Hb)), t: Jb, u: gb, v: E(Jb, gb) }; } };
var wb = Math.max(Xa.rBolsa, $a / 2 * Sa.FOLGA + 0.8), xb = Math.max(Xa.rTubo, $a / 2 - 0.2), yb = $a / 2 * Sa.FOLGA, zb = Math.min(yb - 0.8, xb - 1.3);
var Ab = [[0, wb - 0.3], [0.4, wb], [bb + 0.5, wb], [bb + 1.5, xb], [ab - bb - 1.5, xb], [ab - bb - 0.5, wb], [ab - 0.4, wb], [ab, wb - 0.3]];
var Bb = [[0, yb + 0.4], [0.5, yb], [bb, yb], [bb, zb], [ab - bb, zb], [ab - bb, yb], [ab - 0.5, yb], [ab, yb + 0.4]];
var Cb = y(x(Ab, Bb));
var Db = da(Sa, N(Sa, $a), L(Ya, $a, 2), Ya, function (Fb) { var Gb = new Sa.Malha(); Sa.varrer(Gb, vb, Cb, Fb, true); return [{ papel: "corpo", malha: Gb }]; });
var Eb = [aa(Wa, Za, ab / 2, Xa.conector, wb), aa(Wa, _a, ab / 2, Xa.conector, wb)].filter(Boolean);
return { partes: Db.partes, portas: Eb, marca: J(Sa, pb, cb, bb * 0.2, bb * 0.9, wb, 1.6, Z(Xa, Ta.dn)), cotas: { L: ab, A: ab / 2, pb: bb, od: 2 * wb, chaveTigre: W("curva_transposicao", Xa.dn), codigoTigre: Xa.codigo, fonteReal: "Tigre — " + (Xa.descricao || Xa.fam), origemFace: "produto Tigre" } };
}
function ra(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = X(Ta, Ua); if (!Ya) return null;
if (Ta === "adaptador" && Ua > 32) return null;
var Za = Xa.lod, _a = Sa.cotasTubo("pvc_soldavel", Ua).de;
if (Ta === "joelho_bucha") {
var $a = Ya.pernas, ab = $a.filter(function (wb) { return wb.id !== 2; })[0], bb = Xa.saida ? F(H(Xa.saida)) : G(Wa), cb = A(Va, C(Wa, ab.face * b));
var db = ga(Sa, { tipo: "joelho_bucha", material: "pvc_soldavel", dn: Ua, x: cb[0], y: cb[1], z: cb[2] }, [{ trecho: "s", lado: 1, dir: C(Wa, -1), dn: Ua }, { trecho: "r", lado: 0, dir: bb, dn: Ua }], Xa, null, Ya, true);
if (!db) return null;
db.cotas.L = null; db.cotas.zr = ($a.filter(function (wb) { return wb.id === 2; })[0] || {}).face;
return db;
}
var eb = Ta === "luva_bucha" ? Ya.bocas.filter(function (wb) { return wb !== ka(Ya); })[0] : (Ya.bocas.filter(function (wb) { return wb.id === 1; })[0] || Ya.bocas[0]), fb = eb.sinal > 0;
var gb = Ya.L, hb = Ya.ext.map(function (wb) { return [fb ? Ya.max - wb[0] : wb[0] - Ya.min, wb[1]]; }).sort(function (wb, xb) { return wb[0] - xb[0]; });
if (hb[0][0] > 1e-6) hb.unshift([0, hb[0][1] * 0.97]); else hb[0] = [0, hb[0][1] * 0.97];
if (hb[hb.length - 1][0] < gb - 1e-6) hb.push([gb, hb[hb.length - 1][1]]);
var ib = Ta === "luva_bucha" ? Y(Ya, Ua) : (Ta === "adaptador" ? (i((Xa.rosca) || j[Ua]) || i("1/2")) : null);
var jb = ma(Sa, Ya, Ta, Za, ib, fb), kb = jb.int;
if (Ta === "cap") { var lb = jb.bocas[0].prof; kb = kb.filter(function (wb) { return wb[0] <= lb + 1e-6; }); kb.push([lb + 0.0001, 0]);
if (Za !== "longe" && !Xa.semPele) { var mb = 0.16 * p(hb, gb * 0.7), nb = Math.min(0.6, 0.02 * gb + 0.1); hb = hb.filter(function (wb) { return wb[0] < gb - nb - 0.05 && wb[1] > mb * 1.4; }).concat([[gb - nb, mb * 1.15], [gb - 0.12, mb], [gb, mb * 0.85]]); }
hb.push([gb, 0]); }
if (Ta === "adaptador" && ib && Za !== "longe") {
var ob = hb[hb.length - 2] ? hb[hb.length - 2][1] : p(hb, gb - 1), pb = gb - 1;
for (var qb = hb.length - 1; qb >= 0 && Math.abs(hb[qb][1] - ob) < 0.25; qb--) pb = hb[qb][0];
pb = Math.max(pb + 0.3, jb.bocas[0].prof + 1);
hb = hb.filter(function (wb) { return wb[0] < pb; }).concat([[pb, ob]]).concat(m(pb + 0.6, gb - 0.4, ob - ib.h * 0.85, ob, ib.p)).concat([[gb, ob - ib.h]]);
var rb = Ga(gb, 2 * p(hb, 1), _a, ib, Za); hb = rb.ext;
}
var sb = Sa.reta(Va, Wa), tb = y(x(hb, kb)), ub = Ta === "luva_bucha" ? "azul" : "corpo";
var vb = da(Sa, N(Sa, _a), L(Za, _a, 2), Za, function (wb) { var xb = new Sa.Malha(); Sa.varrer(xb, sb, tb, wb, true); if (rb) Ha(Sa, xb, Va, Wa, rb, 2 * p(hb, 1), Za); return [{ papel: ub, malha: xb }]; });
jb.bocas.forEach(function (wb) {
var xb = wb.inicio ? Va : A(Va, C(Wa, gb * b)), yb = wb.inicio ? Wa : C(Wa, -1);
if (wb.tipo === "latao" && ib) vb.partes.push(Ba(Sa, xb, yb, { rosca: ib, Lr: wb.prof, rL: wb.rL }, Za, vb.segs));
if (Ta === "luva_correr" && Za !== "longe" && wb.prof > 1) vb.partes.push(pa(Sa, xb, yb, wb.dn, vb.segs));
});
return { partes: vb.partes, portas: [], marca: J(Sa, Va, Wa, Math.min(3, gb * 0.1), Math.max(5, Math.min(gb * 0.5, jb.bocas[0].prof - 1)), p(hb, gb * 0.3), 1.4, Z(Ya, Ua)),
cotas: { L: gb, pb: jb.bocas[0].prof, od: 2 * hb[1][1], chaveTigre: W(Ta, Ua), codigoTigre: Ya.codigo, fonteReal: "Tigre — " + (Ya.descricao || Ya.fam), origemFace: "produto Tigre" } };
}
function sa(Sa, Ta) {
var Ua = X(Sa, Ta); if (!Ua || U() || (Sa === "adaptador" && Ta > 32)) return null;
if (Sa === "joelho_bucha") { var Va = Ua.pernas.filter(function (Xa) { return Xa.id !== 2; })[0]; return { z: Va.face, pb: Va.face - Va.conector }; }
var Wa = Sa === "luva_bucha" ? Ua.bocas.filter(function (Xa) { return Xa !== ka(Ua); })[0] : (Ua.bocas.filter(function (Xa) { return Xa.id === 1; })[0] || Ua.bocas[0]);
return { L: Ua.L, pb: Math.abs((Wa.sinal > 0 ? Ua.max : Ua.min) - Wa.conector) };
}
function ta(Sa, Ta, Ua) {
if (!Sa || !Ta || !(Ta.ext || []).length) return Sa;
var Va = Ta.face, Wa = Ta.ext.map(function (Ya) { return [Math.max(0, Va - Ya[0]), Ya[1]]; }).sort(function (Ya, Za) { return Ya[0] - Za[0]; });
if (Ua > 0 && Wa.length > 2 && Math.abs(Wa[Wa.length - 1][1] - Ua) < Math.max(0.45, 0.025 * Ua)) Wa[Wa.length - 1][1] = Ua;
if (Ua > 0) Wa.push([Wa[Wa.length - 1][0] + 0.4, Ua]);
if (Wa[0][0] > 1e-6) Wa.unshift([0, Wa[0][1]]);
var Xa = Math.min(0.5, Wa[0][1] * 0.03); Wa[0] = [0, Wa[0][1] - Xa]; Wa.splice(1, 0, [Xa, Wa[0][1] + Xa]); while (Wa.length > 3 && Wa[2][0] < Xa + 0.05) Wa.splice(2, 1);
Sa.extP = Wa; return Sa;
}
function ua(Sa) { var Ta = n(Sa, "icone"), Ua = s(Ta, Sa.face).r; if (!(Ua > 0)) return; Sa.extP = Ta.map(function (Va) { return Va[1] > Ua ? [Va[0], Ua] : Va; }).filter(function (Va, Wa, Xa) { return Wa === 0 || Wa === Xa.length - 1 || Math.abs(Va[1] - Xa[Wa - 1][1]) > 1e-6 || Math.abs(Va[1] - Xa[Wa + 1][1]) > 1e-6; }); Sa.extP[0] = [0, Ua - 0.35]; if (Sa.extP[1][0] > 0.4) Sa.extP.splice(1, 0, [0.35, Ua]); }
function va(Sa) {
var Ta = (Sa && Sa.pernas) || [], Ua = Ta.filter(function (Va) { return Ta.some(function (Wa) { return Wa !== Va && D(Va.d, Wa.d) < -0.99; }); });
return { linha: Ua, ramal: Ta.filter(function (Va) { return Ua.indexOf(Va) < 0; }) };
}
function wa(Sa, Ta, Ua, Va, Wa) { return { tipo: "sold", face: Ua, pb: Va, b: l(Sa, Ta, Wa), dn: Ta }; }
function xa(Sa, Ta) { return Sa.cotasConexao("pvc_soldavel", "luva", Ta).od; }
function ya(Sa, Ta) { return Sa.cotasTubo("pvc_soldavel", Ta).pb; }
function za(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
if (Ua.length < 2) return null;
var Za = Ua[0], _a = Ua[1], $a = Ta.tipo, ab = Va.lod, bb = I(Za.dir, _a.dir), cb = H(Ta);
if (bb > Math.PI * 0.995) return null;
var db = Xa(Za), eb = Xa(_a), fb = Za.dn || Ta.dn, gb = _a.dn || Ta.dn;
var hb = [], ib = null, jb = null;
if ($a === "joelho_rosca") {
ib = i(S(Ta)); jb = T("joelho_rosca", Ta.dn, ib ? ib.nome : "");
if (!jb || !ib) return null;
Ya.fontes.push(d + ", pág. " + jb.pag + " (" + jb.k + "): " + jb.leitura);
var kb = Va.pernaRosca != null ? Va.pernaRosca : 1;
var lb = wa(Sa, Ta.dn, jb.v.A, ya(Sa, Ta.dn), jb.v.B);
var mb = { tipo: "roscaF", face: jb.v.C, pb: Math.max(8, jb.v.C - k(Ta.dn).rc * 0.9), Lr: Math.max(8, jb.v.C - k(Ta.dn).rc * 0.9), rosca: ib, b: l(Sa, Ta.dn, jb.v.B) };
hb = kb ? [lb, mb] : [mb, lb];
Ya.fontes.push("rosca " + ib.nome + "\" BSP (NBR 8133): Ø " + ib.D + " mm, passo " + ib.p + " mm");
} else {
var nb = db && db.rBoca ? 2 * db.rBoca : (fb !== Ta.dn ? xa(Sa, fb) : Wa.od), ob = eb && eb.rBoca ? 2 * eb.rBoca : (gb !== Ta.dn ? xa(Sa, gb) : Wa.od);
var pb = db ? db.z / b : Wa.z, qb = eb ? eb.z / b : (Wa.zp || Wa.z), rb = db ? db.pb / b : Wa.pb, sb = eb ? eb.pb / b : Wa.pb;
if ($a === "joelho90_reducao") {
var tb = Math.max(fb, gb), ub = Math.min(fb, gb), vb = T("joelho90_reducao", tb, String(ub)); vb = vb && vb.k === tb + "x" + ub ? vb : null;
if (vb) { Ya.fontes.push(d + ", pág. " + vb.pag + " (" + vb.k + "): " + vb.leitura); if (!db) { pb = fb === tb ? vb.v.C : vb.v.A; } if (!eb) { qb = gb === tb ? vb.v.C : vb.v.A; } if (fb === tb && !(db && db.rBoca)) nb = vb.v.B; if (gb === tb && !(eb && eb.rBoca)) ob = vb.v.B; }
else Ya.pendente.push("joelho 90 de redução " + tb + "×" + ub + ": a ficha não traz; peça pelas faces da construção");
rb = fb === Ta.dn ? rb : ya(Sa, fb); sb = gb === Ta.dn ? sb : ya(Sa, gb);
}
if (!db && !eb && !pb) return null;
hb = [wa(Sa, fb, pb, rb, nb), wa(Sa, gb, qb, sb, ob)];
var wb = Wa.perfilMedido && Sa.perfilProduto ? Sa.perfilProduto("pvc_soldavel", $a, Ta.dn) : null;
if (wb && wb.tipo === "cotovelo" && fb === gb) { ta(hb[0], wb.pernas[0], wb.rArco); ta(hb[1], wb.pernas[1] || wb.pernas[0], wb.rArco); Ya.rcPerfil = wb.rcArco || wb.rCentral; }
Ya.fontes.push(Wa.perfilMedido ? "face, bolsa e Ø da boca: perfil medido do produto (" + Wa.perfilMedido + ")" : "face, bolsa e Ø da boca: " + (Wa.fontes || []).join("; "));
}
if ($a === "curva45") hb.forEach(ua);
Ya.fontes.push(f + ": anel, corpo, chanfros, raio central, furo");
var xb = /^curva/.test($a), yb = xb ? (Wa.R || Wa.rCentral || k(Ta.dn).rc * 3) : (Ya.rcPerfil || Math.max(hb[0].b.rC, hb[1].b.rC) * (k(Ta.dn).rc / k(Ta.dn).rC));
var zb = hb[0].face, Ab = hb[1].face, Bb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de;
var Cb = xb || ab === "icone" ? 24 : 10, Db = Sa.cotovelo(cb, Za.dir, _a.dir, zb * b, Ab * b, yb * b, ab === "longe" ? Math.PI / 4 : bb / Cb * 1.0001);
var Eb = Db.L / b, Fb = Db.Rb / b, Gb = Fb * Math.tan(bb / 2), Hb = zb - Gb, Ib = Fb * bb, Jb = Hb + Ib / 2;
var Kb = w(n(hb[0], ab), n(hb[1], ab), Eb, Jb), Lb = w(o(hb[0], ab), o(hb[1], ab), Eb, Jb);
var Mb = y(x(Kb, Lb));
var Nb = L(ab, Bb, 2), Ob, Pb = N(Sa, Bb);
do { var Qb = new Sa.Malha(); Sa.varrer(Qb, Db, Mb, Nb, true); if (hb[0].tipo === "sold" && hb[1].tipo === "sold") u(Sa, Qb, cb, Za, _a, hb[0], hb[1], ab, Nb); Ob = [{ papel: "corpo", malha: Qb }]; Nb -= 4; } while (M(Ob) > Pb && Nb >= 12 && ab !== "icone");
Ya.marca = J(Sa, A(cb, C(Za.dir, zb * b)), C(Za.dir, -1), hb[0].b.wA + 2, Math.max(hb[0].b.wA + 6, Math.min(hb[0].pb - 1, Hb)), hb[0].b.rB, 1.6, K(Wa.perfilMedido ? "fabricante" : "ficha", Ta.dn, ib ? ib.nome : null));
return Ob;
}
function Aa(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
if (Ua.length < 3) return null;
var Za = null, _a = 1e9;
for (var $a = 0; $a < Ua.length; $a++) for (var ab = $a + 1; ab < Ua.length; ab++) { var bb = I(Ua[$a].dir, Ua[ab].dir); if (bb < _a) { _a = bb; Za = [$a, ab]; } }
var cb = Ua[Za[0]], db = Ua[Za[1]], eb = Ua.filter(function (Db, Eb) { return Eb !== Za[0] && Eb !== Za[1]; });
var fb = Ta.tipo, gb = Va.lod, hb = Xa(cb), ib = Xa(db), jb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de, kb = H(Ta);
var lb = null, mb = null;
if (fb === "te_rosca" || fb === "te_bucha") {
lb = i(S(Ta)); mb = T(fb, Ta.dn, lb ? lb.nome : "");
if (mb) Ya.fontes.push(d + ", pág. " + mb.pag + " (" + mb.k + "): " + mb.leitura); else Ya.pendente.push(fb + " DN " + Ta.dn + ": a ficha não traz; faces da construção");
if (lb) Ya.fontes.push("rosca " + lb.nome + "\" BSP (NBR 8133)");
}
var nb = hb && hb.rBoca ? 2 * hb.rBoca : Wa.od;
if (mb && !(hb && hb.rBoca)) nb = mb.v.B;
var ob = hb ? hb.z / b : (mb ? mb.v.A / 2 : (Wa.zp || Wa.zr)), pb = ib ? ib.z / b : (mb ? mb.v.A / 2 : Wa.zr);
var qb = wa(Sa, Ta.dn, ob, hb ? hb.pb / b : Wa.pb, nb), rb = wa(Sa, Ta.dn, pb, ib ? ib.pb / b : Wa.pb, ib && ib.rBoca ? 2 * ib.rBoca : nb);
Ya.fontes.push(Wa.perfilMedido ? "faces e bolsas: perfil medido do produto (" + Wa.perfilMedido + ")" : "faces e bolsas: " + (Wa.fontes || []).join("; "));
Ya.fontes.push(f + ": anel, corpo, chanfros, furo");
var sb = Wa.perfilMedido && hb && hb.rBoca && Sa.perfilProduto ? Sa.perfilProduto("pvc_soldavel", fb, Ta.dn) : null, tb = sb && sb.tipo === "derivacao" ? va(sb) : null;
if (tb && tb.linha.length === 2) { ta(qb, tb.linha[0]); ta(rb, tb.linha[1]); }
var ub = ob + pb, vb = [], wb = L(gb, jb, Ua.length), xb = N(Sa, jb);
var yb = Sa.reta(A(kb, C(cb.dir, ob * b)), C(cb.dir, -1));
var zb = y(x(w(n(qb, gb), n(rb, gb), ub, ob), w(o(qb, gb), o(rb, gb), ub, ob)));
var Ab = eb.map(function (Db) {
var Eb = Xa(Db), Fb = Db.dn || Ta.dn, Gb, Hb, Ib;
if (fb === "te_reducao" && Fb < Ta.dn - 0.5) Gb = Wa.odb || xa(Sa, Fb); else Gb = Eb && Eb.rBoca ? 2 * Eb.rBoca : (Fb !== Ta.dn ? xa(Sa, Fb) : Wa.od);
Hb = Eb ? Eb.z / b : (Wa.zb || Wa.zr); Ib = Eb ? Eb.pb / b : ya(Sa, Fb);
if (mb && !Eb) Hb = mb.v.C - mb.v.B / 2;
if (mb && !(Eb && Eb.rBoca)) Gb = mb.v.B;
var Jb = wa(Sa, Fb, Hb, Ib, Gb);
if (tb && Eb && Eb.rBoca && tb.ramal[0] && Math.abs(tb.ramal[0].dn - Fb) < 0.5) ta(Jb, tb.ramal[0]);
if (fb === "te_rosca" && lb) { Jb.tipo = "roscaF"; Jb.rosca = lb; Jb.Lr = Math.min(Ib, Hb - qb.b.rC - 1); Jb.pb = Jb.Lr; }
if (fb === "te_bucha" && lb) { Jb.tipo = "latao"; Jb.rosca = lb; Jb.Lr = Math.min(Ib, Hb - qb.b.rC - 1); Jb.rL = Math.min(Jb.b.rA - 1.6, lb.D / 2 + 1.1); }
return { e: Db, pe: Jb };
});
var Bb = Ab.map(function (Db) {
var Eb = Math.max(0.5, Math.min(qb.b.furo, Db.pe.b.rC) * 0.9), Fb = Db.pe.face - Eb;
var Gb = r(Db.pe, gb, qb.b.rC), Hb = q(Gb.ext, Fb).map(function (Jb) { return [Db.pe.face - Jb[0], Jb[1]].concat(Jb.slice(2)); }).reverse(); Hb[0] = [Hb[0][0], Hb[0][1], 0, 1]; if (gb === "icone") Hb.splice(1, 0, [Hb[0][0] + 0.6, Hb[0][1], 0, 1]);
var Ib = q(o(Db.pe, gb), Fb).map(function (Jb) { return [Db.pe.face - Jb[0], Math.min(Jb[1], Db.pe.b.rC - 0.4)]; }).reverse();
return { cam: Sa.reta(kb, Db.e.dir), lp: y(x(Hb, Ib)), q: Db, ate: Gb.ate, ext: Gb.ext, nasce: Eb };
});
do {
vb = []; var Cb = new Sa.Malha(); Sa.varrer(Cb, yb, zb, wb, true);
Bb.forEach(function (Db) { Sa.varrer(Cb, Db.cam, Db.lp, wb, true); t(Sa, Cb, kb, cb, { e: Db.q.e, ate: Db.ate, ext: Db.ext, nasce: Db.nasce }, Db.q.pe, qb, rb, gb, wb); });
vb.push({ papel: fb === "te_bucha" ? "azul" : "corpo", malha: Cb });
wb -= 4;
} while (M(vb) > xb && wb >= 12 && gb !== "icone");
wb += 4;
Bb.forEach(function (Db) { if (Db.q.pe.tipo === "latao") vb.push(Ba(Sa, A(kb, C(Db.q.e.dir, Db.q.pe.face * b)), C(Db.q.e.dir, -1), Db.q.pe, gb, wb)); });
Ya.marca = J(Sa, A(kb, C(cb.dir, ob * b)), C(cb.dir, -1), qb.b.wA + 2, Math.max(qb.b.wA + 6, qb.pb - 1), qb.b.rB, 1.5, K(Wa.perfilMedido ? "fabricante" : "ficha", Ta.dn, lb ? lb.nome : null));
return vb;
}
function Ba(Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = Va.rosca, Za = Ya.D / 2, _a = Za - Ya.h, $a = 0.6, ab = Va.Lr, bb = Va.rL - 0.05;
var cb = [[$a + 0.3, bb - 0.3], [$a + 0.6, bb], [ab, bb]];
var db = Wa === "longe" ? [[$a, _a + 0.4], [ab, _a + 0.4]] : [[$a, Za]].concat(m($a + 0.6, ab - 0.2, _a, Za, Ya.p)).concat([[ab, _a]]);
var eb = y([[$a, Math.max(_a, bb - 0.6)]].concat(cb).concat([[ab, db[db.length - 1][1]]]).concat(db.slice().reverse()));
var fb = new Sa.Malha(); Sa.varrer(fb, Sa.reta(Ta, Ua), eb, Xa, true);
return { papel: "latao", malha: fb };
}
function Ca(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Ta.tipo, _a = Va.lod, $a = Sa.cotasTubo("pvc_soldavel", Ta.dn).de;
if (Ua.length < 2) return null;
var ab = Ua[0], bb = Ua[1], cb = Xa(ab), db = Xa(bb), eb = L(_a, $a, 2), fb = N(Sa, $a), gb;
if (Math.abs(D(ab.dir, bb.dir) + 1) > 0.02 && Za !== "curva_transposicao") return null;
var hb, ib, jb, kb = [], lb = null;
if (Za === "curva_transposicao") return Ea(Sa, Ta, Ua, Va, Wa, Xa, Ya);
if (Za === "luva_rosca" || Za === "luva_bucha") {
lb = i(S(Ta)); var mb = T(Za, Ta.dn, lb ? lb.nome : ""); if (!mb || !lb) return null;
Ya.fontes.push(d + ", pág. " + mb.pag + " (" + mb.k + "): " + mb.leitura, "rosca " + lb.nome + "\" BSP (NBR 8133)");
var nb = ab.lado === 0 ? 0 : 1, ob = ya(Sa, Ta.dn), pb = Math.max(8, mb.v.A - ob - 3);
var qb = wa(Sa, Ta.dn, 0, ob, mb.v.B), rb = { tipo: Za === "luva_rosca" ? "roscaF" : "latao", face: 0, pb: pb, Lr: pb, rosca: lb, b: l(Sa, Ta.dn, mb.v.B) };
if (Za === "luva_bucha") rb.rL = Math.min(rb.b.rA - 1.6, lb.D / 2 + 1.1);
jb = mb.v.A; qb.face = rb.face = jb / 2; hb = nb ? qb : rb; ib = nb ? rb : qb;
} else if (Za === "uniao") {
var sb = cb ? cb.z / b : Wa.L / 2, tb = db ? db.z / b : Wa.L / 2;
hb = wa(Sa, Ta.dn, sb, cb ? cb.pb / b : Wa.pb, Wa.od); ib = wa(Sa, Ta.dn, tb, db ? db.pb / b : Wa.pb, Wa.od); jb = sb + tb;
var ub = e.uniao[String(Ta.dn)] || e.uniao["25"], vb = (Wa.odPorca || 2 * ub.rPorca) / 2, wb = vb / ub.rPorca, xb = ub.porcaL * wb;
Ya.fontes.push("porca: Ø da ficha (B) e comprimento pela proporção do fabricante");
kb.push(function (Gb, Hb) { var Ib = A(A(H(Ta), C(ab.dir, (sb - jb / 2) * b)), C(ab.dir, xb * 0.5 * b));
z(Sa, Gb, Ib, bb.dir, xb, vb, _a === "longe" ? 8 : 12, Math.min(2.5, ub.ch * wb * 0.6), Math.PI / 12);
Sa.varrer(Gb, Sa.reta(A(Ib, C(bb.dir, xb * b)), bb.dir), y([[0, hb.b.rC], [0, vb * 0.86], [xb * 0.3 + 0.2, vb * 0.86], [xb * 0.3 + 0.2, hb.b.rC]]), Hb, true); });
} else if (Za === "luva_reducao" || Za === "reducao" || Za === "bucha" || Za === "bucha_longa") {
return Da(Sa, Ta, Ua, Va, Wa, Xa, Ya);
} else {
var yb = cb ? cb.z / b : Wa.L / 2, zb = db ? db.z / b : Wa.L / 2;
hb = wa(Sa, Ta.dn, yb, cb ? cb.pb / b : Wa.pb, Wa.od); ib = wa(Sa, Ta.dn, zb, db ? db.pb / b : Wa.pb, Wa.od); jb = yb + zb;
var Ab = Za === "luva" && Wa.perfilMedido && Sa.perfilProduto ? Sa.perfilProduto("pvc_soldavel", "luva", Ta.dn) : null;
if (Ab && Ab.pernas && Ab.pernas.length) { ta(hb, Ab.pernas[0]); ta(ib, Ab.pernas[1] || Ab.pernas[0]); }
if (Za === "luva_correr") {
var Bb = [Math.max(hb.b.wA * 0.4, 2.5), Math.max(hb.b.wA * 0.4, 2.5) + Math.max(2.2, 0.08 * $a), Math.max(1, 0.05 * $a)];
hb.anelBorracha = Bb; ib.anelBorracha = Bb;
Ya.fontes.push("anéis de vedação: forma de desenho (a ficha mostra os anéis; sem cota)");
}
Ya.fontes.push(Wa.perfilMedido ? "faces: perfil medido (" + Wa.perfilMedido + ")" : "faces: " + (Wa.fontes || []).join("; "));
}
Ya.fontes.push(f);
var Cb = A(H(Ta), C(ab.dir, hb.face * b)), Db = Sa.reta(Cb, C(ab.dir, -1));
var Eb = y(x(w(n(hb, _a), n(ib, _a), jb, hb.face), w(o(hb, _a), o(ib, _a), jb, hb.face)));
do {
var Fb = new Sa.Malha(); Sa.varrer(Fb, Db, Eb, eb, true); kb.forEach(function (Gb) { Gb(Fb, eb); });
gb = [{ papel: Za === "luva_bucha" ? "azul" : "corpo", malha: Fb }]; eb -= 4;
} while (M(gb) > fb && eb >= 12 && _a !== "icone");
eb += 4;
[[hb, ab, C(ab.dir, -1), hb.face], [ib, bb, C(bb.dir, -1), ib.face]].forEach(function (Gb) {
if (Gb[0].tipo === "latao") gb.push(Ba(Sa, A(H(Ta), C(Gb[1].dir, Gb[3] * b)), Gb[2], Gb[0], _a, eb));
if (Gb[0].anelBorracha && _a !== "longe") { var Hb = Gb[0].anelBorracha, Ib = new Sa.Malha(), Jb = Gb[0].b.rIn;
Sa.varrer(Ib, Sa.reta(A(H(Ta), C(Gb[1].dir, Gb[3] * b)), Gb[2]), y([[Hb[0] + 0.15, Jb - 0.35], [Hb[0] + 0.15, Jb + Hb[2] - 0.1], [Hb[1] - 0.15, Jb + Hb[2] - 0.1], [Hb[1] - 0.15, Jb - 0.35]]), eb, true);
gb.push({ papel: "anel", malha: Ib }); }
});
Ya.marca = J(Sa, Cb, C(ab.dir, -1), jb * 0.32, jb * 0.68, Math.min(hb.b.rC, ib.b.rC), 1.4, K(Wa.perfilMedido ? "fabricante" : "ficha", Ta.dn, lb ? lb.nome : null));
return gb;
}
function Da(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Ta.tipo, _a = Va.lod, $a = Ua[0], ab = Ua[1], bb = ($a.dn || 0) >= (ab.dn || 0) ? $a : ab, cb = bb === $a ? ab : $a;
var db = bb.dn || Ta.dn, eb = cb.dn || Ta.dn2; if (!(db > eb)) return null;
var fb = Xa(bb), gb = Xa(cb), hb = Sa.cotasTubo("pvc_soldavel", db).de, ib, jb = L(_a, hb, 2), kb = N(Sa, hb);
var lb, mb, nb, ob;
if (Za === "luva_reducao" || Za === "reducao") {
var pb = fb ? fb.z / b : Wa.L / 2, qb = gb ? gb.z / b : Wa.L / 2;
lb = wa(Sa, db, pb, fb ? fb.pb / b : ya(Sa, db), Wa.od); mb = wa(Sa, eb, qb, gb ? gb.pb / b : ya(Sa, eb), Wa.od2 || xa(Sa, eb));
nb = pb + qb; ob = pb + (lb.pb - pb + (nb - mb.pb - pb)) / 2; ob = Math.max(lb.pb + 1, Math.min(nb - mb.pb - 1, (lb.pb + nb - mb.pb) / 2));
Ya.fontes.push("faces e bolsas: " + (Wa.fontes || []).join("; ") || "construção");
} else {
var rb = Za === "bucha_longa" ? T("bucha_longa", db, String(eb)) : null; rb = rb && rb.k === db + "x" + eb ? rb : null;
var sb = Za === "bucha" ? (Wa.L || ya(Sa, eb) + 2.5) : (rb ? rb.v.A : ya(Sa, eb) + ya(Sa, db) + 6);
if (Za === "bucha_longa" && !rb) Ya.pendente.push("bucha longa " + db + "×" + eb + ": a ficha não traz; comprimento pelas bolsas (desenho)");
if (rb) Ya.fontes.push(d + ", pág. " + rb.pag + " (" + rb.k + "): " + rb.leitura);
var tb = Sa.cotasTubo("pvc_soldavel", db);
if (Za === "bucha") {
var ub = l(Sa, eb, xa(Sa, eb)), vb = hb / 2, wb = Math.min(ya(Sa, eb), sb - 1.5);
var xb = [[0, vb + 0.6], [1.2, vb + 0.6], [1.4, vb], [sb - 0.8, vb], [sb, vb - 0.8]], yb = [[0, ub.rIn + 0.4], [0.5, ub.rIn], [wb, ub.rIn], [wb, ub.furo], [sb, ub.furo]];
var zb = A(H(Ta), C(cb.dir, (gb ? gb.z / b : sb) * b));
var Ab = new Sa.Malha(); Sa.varrer(Ab, Sa.reta(zb, C(cb.dir, -1)), y(x(xb, yb)), jb, true);
Ya.fontes.push("bucha curta: comprimento da ficha (L), externo = DE " + db + " (entra na bolsa), bolsa " + eb + " da norma");
return [{ papel: "corpo", malha: Ab }];
}
var Bb = l(Sa, eb, rb ? rb.v.B : xa(Sa, eb)), Cb = Math.min(ya(Sa, db), sb * 0.5);
mb = { tipo: "sold", face: 0, pb: ya(Sa, eb), b: Bb }; lb = { tipo: "ponta", face: 0, Lp: Cb, de: hb, e: tb.e, b: Bb };
nb = sb; ob = nb - Cb - 0.01;
var Db = A(H(Ta), C(cb.dir, (gb ? gb.z / b : nb) * b));
var Eb = w(n(mb, _a), n(lb, _a), nb, nb - Cb), Fb = w(o(mb, _a), o(lb, _a), nb, nb - Cb);
var Gb = new Sa.Malha(); Sa.varrer(Gb, Sa.reta(Db, C(cb.dir, -1)), y(x(Eb, Fb)), jb, true);
return [{ papel: "corpo", malha: Gb }];
}
var Hb = A(H(Ta), C(bb.dir, lb.face * b)), Ib = Sa.reta(Hb, C(bb.dir, -1));
var Jb = y(x(w(n(lb, _a), n(mb, _a), nb, ob), w(o(lb, _a), o(mb, _a), nb, ob)));
do { var Kb = new Sa.Malha(); Sa.varrer(Kb, Ib, Jb, jb, true); ib = [{ papel: "corpo", malha: Kb }]; jb -= 4; } while (M(ib) > kb && jb >= 12 && _a !== "icone");
Ya.marca = J(Sa, Hb, C(bb.dir, -1), lb.b.wA + 2, Math.max(lb.b.wA + 5, lb.pb - 1), lb.b.rB, 1.4, K("ficha", db + "x" + eb, null));
return ib;
}
function Ea(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
var Za = Va.lod, _a = Ua[0], $a = Ua[1], ab = Xa(_a), bb = Xa($a), cb = Sa.cotasTubo("pvc_soldavel", Ta.dn).de;
var db = (ab ? ab.z / b : Wa.L / 2) + (bb ? bb.z / b : Wa.L / 2), eb = ab ? ab.pb / b : Wa.pb;
var fb = F(B($a.dir, _a.dir)), gb = Math.abs(fb[1]) < 0.9 ? [0, 1, 0] : G(fb);
if (Va.cima || Ta.cima) { var hb = H(Va.cima || Ta.cima), ib = B(hb, C(fb, D(hb, fb))); if (Math.sqrt(D(ib, ib)) > 0.5) gb = F(ib); }
var jb = F(E(fb, gb));
var kb = (Wa.od != null ? Math.min(Wa.od / 2 - 1.2, cb / 2 + 1.6) : cb / 2 + 1.6), lb = (Wa.R != null ? Wa.R : cb) + cb / 2;
var mb = A(H(Ta), C(_a.dir, (db / 2) * b)), nb = (eb + 4) * b, ob = (db - eb - 4) * b, pb = [], qb = Za === "longe" ? 6 : 24;
for (var rb = 0; rb <= qb; rb++) pb.push(nb + (ob - nb) * rb / qb);
var sb = { estacoes: pb, em: function (Bb) {
var Cb = Bb <= nb ? 0 : (Bb >= ob ? 1 : (Bb - nb) / (ob - nb)), Db = lb * b * (1 - Math.cos(2 * Math.PI * Cb)) / 2, Eb = Cb <= 0 || Cb >= 1 ? 0 : lb * b * Math.PI * Math.sin(2 * Math.PI * Cb) / (ob - nb);
var Fb = F(A(fb, C(gb, Eb))); return { p: A(A(mb, C(fb, Bb)), C(gb, Db)), t: Fb, u: jb, v: E(Fb, jb) }; } };
var tb = l(Sa, Ta.dn, Wa.od || xa(Sa, Ta.dn)), ub = { tipo: "sold", face: 0, pb: eb, b: tb };
tb.rC = Math.min(tb.rC, kb); var vb = w(n(ub, Za), n(ub, Za), db, db / 2), wb = w(o(ub, Za), o(ub, Za), db, db / 2);
wb = wb.map(function (Bb) { return [Bb[0], Math.min(Bb[1], kb - 1.2)]; });
var xb = L(Za, cb, 2), yb = N(Sa, cb), zb = y(x(vb, wb)), Ab;
do { Ab = new Sa.Malha(); Sa.varrer(Ab, sb, zb, xb, true); xb -= 4; } while (Ab.idx.length / 3 > yb && xb >= 12 && Za !== "icone");
Ya.fontes.push(d + ", pág. 17: A meio comprimento, B Ø da bolsa, R raio do arco; C (altura do arco) pendente na tabela");
Ya.pendente.push("curva de transposição: altura C do arco não está na tabela da ficha (crista a R + D/2)");
return [{ papel: "corpo", malha: Ab }];
}
function Fa(Sa, Ta, Ua, Va, Wa, Xa) {
if (Xa === "longe" || Ta - Sa < Wa) return [[Sa, Ua - Va * 0.4], [Ta, Ua - Va * 0.4]];
var Ya = Math.max(1, Math.round((Ta - Sa) / Wa)), Za = (Ta - Sa) / Ya, _a = [], $a; for ($a = 0; $a < Ya; $a++) { var ab = Sa + $a * Za; _a.push([ab + 0.1 * Za, Ua - Va, -0.85, 0.53], [ab + 0.3 * Za, Ua - 0.22 * Va, -0.7, 0.71], [ab + 0.44 * Za, Ua, 0, 1], [ab + 0.56 * Za, Ua, 0, 1], [ab + 0.7 * Za, Ua - 0.22 * Va, 0.7, 0.71], [ab + 0.9 * Za, Ua - Va, 0.85, 0.53]); }
return _a;
}
function Ga(Sa, Ta, Ua, Va, Wa) {
var Xa = Ta / 2, Ya = Math.max(Ua / 2 + 1.2, 0.885 * Xa), Za = Math.min(Va.D / 2, Ya - 0.6), _a = 0.093 * Sa, $a = Va.h, ab = 0.6 * Sa;
return { rC: Ya, anel: _a, ate: 0.49 * Sa, ext: [[0, Xa - 0.4], [0.4, Xa], [_a - 0.6, Xa], [_a, Xa - 0.6], [_a + 0.4, Ya], [0.535 * Sa, Ya], [0.55 * Sa, Ya - 0.12 * (Ya - Za)], [ab, Za - 0.25 * $a]].concat(Fa(ab + 0.4, 0.965 * Sa, Za, $a, Va.p, Wa)).concat([[0.97 * Sa, Za - $a], [Sa - 0.5, Za - $a], [Sa, Za - $a - 0.5]]) };
}
function Ha(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
if (!Sa.nervura || Ya === "longe") return; var Za = G(Va), _a = E(Va, Za), $a;
for ($a = 0; $a < 6; $a++) { var ab = Math.PI / 3 * $a, bb = A(C(Za, Math.cos(ab)), C(_a, Math.sin(ab))); Sa.nervura(Ta, Ua, Va, bb, E(Va, bb), { u0: Wa.anel - 0.3, u1: Wa.ate, r: Wa.rC, alt: 0.03 * Xa, larg: 0.095 * Xa, redondo1: true, fino: Ya === "icone" }); }
}
function Ia(Sa, Ta, Ua, Va, Wa, Xa, Ya) {
Ya = Ya || {};
if (U() || Ua !== "pvc_soldavel" || !/^(cap|adaptador|luva_correr|joelho_bucha|luva_bucha|adaptador_caixa)$/.test(Ta)) return null;
var Za = null; try { Za = ra(Sa, Ta, Va, H(Wa), F(H(Xa)), Ya); } catch (Nc) { Za = null; }
if (Za) { if (Ya.marcacao && Za.marca) Za.partes.push(Za.marca); var _a = Za.cotas; _a.tipo = Ta; _a.dn = Va; _a.real = { fonte: "Tigre", fontes: [_a.fonteReal], pendente: [] }; return { partes: Za.partes, cotas: _a, aConferir: false, real: true, fonte: "Tigre" }; }
var $a = {}; Object.keys(Ya).forEach(function (Nc) { $a[Nc] = Ya[Nc]; }); $a.semReal = true; $a.semPele = true;
var ab = null; if (Ta !== "adaptador_caixa") { try { ab = Sa.pecaSimples(Ta, Ua, Va, Wa, Xa, $a); } catch (Nc) { ab = null; } if (!ab) return null; }
var bb = F(H(Xa)), cb = H(Wa), db = Ya.lod, eb = Sa.cotasTubo("pvc_soldavel", Va).de, fb = L(db, eb, 2), gb = { fontes: [], pendente: [] }, hb = [];
var ib = ab ? ab.cotas : { de: eb, pb: ya(Sa, Va), origem: {}, fontes: [] }, jb = ya(Sa, Va);
var kb = (Sa.dados ? Sa.dados() : {}).conexoes || {}, lb = (kb.pvc_soldavel || {})[Ta] || {};
var mb = Object.keys(lb).filter(function (Nc) { return Nc.split("x")[0] === String(Va); })[0], nb = mb ? lb[mb] : null;
if (Ta === "cap") {
var ob = l(Sa, Va, ib.od), pb = ib.L, qb = Math.min(pb - jb - 0.5, Math.max(1.5, (pb - jb) * 0.7)), rb = Math.min(ob.rC * 0.35, (pb - jb) * 0.9);
var sb = n({ tipo: "sold", pb: jb, b: ob }, db).filter(function (Nc) { return Nc[0] < pb - rb - 0.2; });
sb.push([pb - rb, ob.rC]); for (var tb = 1; tb <= 5; tb++) { var ub = Math.PI / 2 * tb / 5; sb.push([pb - rb + rb * Math.sin(ub), ob.rC - rb + rb * Math.cos(ub)]); }
sb.push([pb, 0]);
var vb = [[0, ob.rIn + 0.5], [0.5, ob.rIn], [jb, ob.rIn], [jb + 0.0001, 0]];
void qb;
var wb = new Sa.Malha(); Sa.varrer(wb, Sa.reta(cb, bb), y(sb.concat(vb.slice().reverse())), fb, true); hb.push({ papel: "corpo", malha: wb });
gb.fontes.push("comprimento e Ø: " + ((ib.fontes || []).join("; ") || "construção"), f);
gb.marca = J(Sa, cb, bb, ob.wA + 2, Math.max(ob.wA + 5, jb - 1), ob.rB, 1.4, K("ficha", Va, null));
} else if (Ta === "luva_correr") {
var xb = l(Sa, Va, ib.od), yb = ib.L, zb = { tipo: "sold", pb: jb, b: xb, anelBorracha: [Math.max(xb.wA * 0.4, 2.5), Math.max(xb.wA * 0.4, 2.5) + Math.max(2.2, 0.08 * eb), Math.max(1, 0.05 * eb)] };
var Ab = new Sa.Malha(), Bb = Sa.reta(cb, bb);
Sa.varrer(Ab, Bb, y(x(w(n(zb, db), n(zb, db), yb, yb / 2), w(o(zb, db), o(zb, db), yb, yb / 2))), fb, true);
hb.push({ papel: "corpo", malha: Ab });
if (db !== "longe") [[cb, bb], [A(cb, C(bb, yb * b)), C(bb, -1)]].forEach(function (Nc) { var Oc = zb.anelBorracha, Pc = new Sa.Malha(), Qc = xb.rIn;
Sa.varrer(Pc, Sa.reta(Nc[0], Nc[1]), y([[Oc[0] + 0.15, Qc - 0.35], [Oc[0] + 0.15, Qc + Oc[2] - 0.1], [Oc[1] - 0.15, Qc + Oc[2] - 0.1], [Oc[1] - 0.15, Qc - 0.35]]), fb, true); hb.push({ papel: "anel", malha: Pc }); });
gb.fontes.push("comprimento e Ø: " + ((ib.fontes || []).join("; ") || "construção"), f, "anéis de vedação: forma de desenho");
gb.marca = J(Sa, cb, bb, yb * 0.34, yb * 0.66, xb.rC, 1.4, K("ficha", Va, null));
} else if (Ta === "adaptador") {
var Cb = i(nb ? nb.rosca : j[Va]), Db = nb ? nb.L : (ab.cotas.L || 2 * jb), Eb = l(Sa, Va, ib.od);
if (!Cb) return null;
if (nb) { var Fb = {}; Object.keys(ib.origem || {}).forEach(function (Nc) { Fb[Nc] = ib.origem[Nc]; }); Fb.L = "catalogo"; ib.origem = Fb; ib.L = nb.L; }
var Gb = { furo: Math.min(Eb.furo, Cb.D / 2 - Cb.h - 1.6) };
var Hb = Ga(Db, 2 * Eb.rA, eb, Cb, db), Ib = Hb.ext;
var Jb = [[0, Eb.rIn + 0.5], [0.5, Eb.rIn], [jb, Eb.rIn], [jb, Gb.furo], [Db, Gb.furo]];
var Kb = new Sa.Malha(); Sa.varrer(Kb, Sa.reta(cb, bb), y(x(Ib, Jb)), fb, true); Ha(Sa, Kb, cb, bb, Hb, 2 * Eb.rA, db); hb.push({ papel: "corpo", malha: Kb });
gb.fontes.push(d + ", pág. 10: L e Ø da bolsa", "rosca macho " + Cb.nome + "\" BSP (NBR 8133)", f, "anel, nervuras e ombro: proporções da foto da ficha");
gb.marca = J(Sa, cb, bb, Eb.wA + 1.5, Math.max(Eb.wA + 4, jb - 1), Eb.rB, 1.4, K("ficha", Va, Cb.nome));
} else if (Ta === "luva_bucha") {
var Lb = i(S({ dn: Va, rosca: Ya.rosca || (Va === 32 ? "1" : "1/2") })), Mb = T("luva_bucha", Va, Lb ? Lb.nome : "");
if (!Lb || !Mb) return null;
var Nb = ab.cotas.L || Mb.v.A;
if (Math.abs(Nb - Mb.v.A) > 0.5) gb.pendente.push("comprimento " + Nb + " mm (posição do ponto de água) × A = " + Mb.v.A + " mm da ficha — corrigir junto com a porta");
var Ob = l(Sa, Va, Mb.v.B), Pb = { tipo: "sold", pb: jb, b: Ob }, Qb = { tipo: "latao", pb: 0, Lr: Math.max(8, Math.min(Nb - jb - 3, Mb.v.A - jb - 3)), rosca: Lb, b: Ob };
Qb.pb = Qb.Lr; Qb.rL = Math.min(Ob.rA - 1.6, Lb.D / 2 + 1.1);
var Rb = new Sa.Malha(); Sa.varrer(Rb, Sa.reta(cb, bb), y(x(w(n(Pb, db), n(Qb, db), Nb, jb + 1), w(o(Pb, db), o(Qb, db), Nb, jb + 1))), fb, true);
hb.push({ papel: "azul", malha: Rb }); hb.push(Ba(Sa, A(cb, C(bb, Nb * b)), C(bb, -1), Qb, db, fb));
gb.fontes.push(d + ", pág. " + Mb.pag + " (" + Mb.k + "): " + Mb.leitura, "rosca " + Lb.nome + "\" BSP (NBR 8133)", f);
gb.marca = J(Sa, cb, bb, Ob.wA + 1.5, Math.max(Ob.wA + 4, jb - 1), Ob.rB, 1.4, K("ficha", Va, Lb.nome));
} else if (Ta === "joelho_bucha") {
var Sb = Ya.saida ? F(H(Ya.saida)) : G(bb), Tb = Sa.perfilProduto(Ua, "joelho_bucha", Va), Ub = i((nb && nb.rosca) || "1/2");
var Vb = Tb ? (Tb.pernas.filter(function (Nc) { return String(Nc.id) !== "2"; })[0] || Tb.pernas[0]).face : (nb ? nb.z : null);
var Wb = Tb ? (Tb.pernas.filter(function (Nc) { return String(Nc.id) === "2"; })[0] || Tb.pernas[1]) : null, Xb = Wb ? Wb.face : (nb ? Math.max(nb.zr, nb.z) : null);
if (Vb == null || Xb == null || !Ub) return null;
var Yb = Tb ? 2 * (Wb.ext[Wb.ext.length - 1][1]) : (nb ? nb.od : ib.od), Zb = A(cb, C(bb, Vb * b));
var _b = wa(Sa, Va, Vb, jb, Tb ? 2 * (Tb.pernas.filter(function (Nc) { return String(Nc.id) !== "2"; })[0] || Tb.pernas[0]).ext.slice(-1)[0][1] : Yb);
var $b = { tipo: "latao", face: Xb, pb: 0, Lr: Math.max(7, Math.min(Xb - k(Va).rc * 0.9, jb)), rosca: Ub, b: l(Sa, Va, Yb) };
$b.pb = $b.Lr; $b.rL = Math.min($b.b.rA - 1.6, Ub.D / 2 + 1.1);
if (Tb) { ta(_b, Tb.pernas.filter(function (Nc) { return String(Nc.id) !== "2"; })[0] || Tb.pernas[0], Tb.rArco); ta($b, Wb, Tb.rArco); }
var ac = Math.PI / 2, bc = Tb ? (Tb.rcArco || Tb.rCentral) : Math.max(_b.b.rC, $b.b.rC) * (k(Va).rc / k(Va).rC);
var cc = Sa.cotovelo(Zb, C(bb, -1), Sb, Vb * b, Xb * b, bc * b, db === "longe" ? Math.PI / 4 : ac / 10 * 1.0001);
var dc = cc.L / b, ec = cc.Rb / b, fc = Vb - ec + ec * ac / 2;
var gc = new Sa.Malha(); Sa.varrer(gc, cc, y(x(w(n(_b, db), n($b, db), dc, fc), w(o(_b, db), o($b, db), dc, fc))), fb, true);
hb.push({ papel: "azul", malha: gc }); hb.push(Ba(Sa, A(Zb, C(Sb, Xb * b)), C(Sb, -1), $b, db, fb));
gb.fontes.push(Tb ? "faces: perfil medido do produto (" + Tb.familia + ")" : d + ", pág. 21", "rosca " + Ub.nome + "\" BSP (NBR 8133)", f);
gb.marca = J(Sa, cb, bb, _b.b.wA + 1.5, Math.max(_b.b.wA + 4, jb - 1), _b.b.rB, 1.4, K(Tb ? "fabricante" : "ficha", Va, Ub.nome));
} else if (Ta === "adaptador_caixa") {
var hc = i(Ya.rosca || j[Va]), ic = T("adaptador_caixa", Va, hc ? hc.nome : "");
if (!hc || !ic) return null;
var jc = ic.v.A, kc = ic.v.B, lc = l(Sa, Va, xa(Sa, Va)), mc = hc.D / 2, nc = Math.max(lc.rA, mc + 1);
var oc = Math.max(3, 0.05 * kc), pc = jc * 0.36, qc = kc / 2;
var rc = Math.max(nc + 1.5, eb / 2 + 4), sc = i(j[Va]) || hc;
var tc = [[0, lc.rA - 0.5], [0.5, lc.rA], [pc - 1.2, lc.rA], [pc - 0.6, qc - 1], [pc, qc], [pc + oc - 0.5, qc], [pc + oc, qc - 1.5], [pc + oc + 0.6, rc]];
var uc = pc + oc + 3, vc = Math.max(8, jc * 0.18);
if (db !== "longe") tc = tc.concat(m(uc + vc + 0.5, jc - 2, rc - 0.9, rc, sc.p));
tc.push([jc - 1, rc - 0.4], [jc, rc - 1.2]);
var wc = hc.D / 2, xc = wc - hc.h, yc = [[0, lc.rIn + 0.5], [0.5, lc.rIn], [jb, lc.rIn], [jb, Math.min(lc.furo, xc - 0.8)], [jc - Math.min(jc * 0.3, 18), Math.min(lc.furo, xc - 0.8)], [jc - Math.min(jc * 0.3, 18), xc]];
if (db !== "longe") yc = yc.concat(m(jc - Math.min(jc * 0.3, 18) + 0.5, jc - 0.6, xc, wc, hc.p).reverse().reverse());
yc.push([jc, wc + 0.3]);
var zc = new Sa.Malha(); Sa.varrer(zc, Sa.reta(cb, bb), y(x(tc, yc)), fb, true); hb.push({ papel: "corpo", malha: zc });
if (db !== "longe") {
var Ac = new Sa.Malha(), Bc = G(bb), Cc = E(bb, Bc), Dc = Math.min(pc * 0.75, 14), Ec = lc.rA + (qc - lc.rA) * 0.75, Fc = 1.1;
for (var Gc = 0; Gc < 4; Gc++) {
var Hc = Math.PI / 2 * Gc + Math.PI / 4, Ic = A(C(Bc, Math.cos(Hc)), C(Cc, Math.sin(Hc))), Jc = E(bb, Ic);
Q(Ac, A(cb, C(bb, (pc - 0.6) * b)), bb, Ic, Jc, lc.rA - 0.3, Ec, Dc, Fc);
}
hb.push({ papel: "corpo", malha: Ac });
}
var Kc = new Sa.Malha(); Sa.varrer(Kc, Sa.reta(A(cb, C(bb, (pc + oc) * b)), bb), y([[0, rc + 0.3], [0, qc * 0.97], [2.6, qc * 0.97], [2.6, rc + 0.3]]), fb, true); hb.push({ papel: "anel", malha: Kc });
var Lc = new Sa.Malha(); z(Sa, Lc, A(cb, C(bb, (uc + 2.4) * b)), bb, vc, Math.max(rc + 4, qc * 0.82), db === "longe" ? 8 : 16, 1.2, 0);
hb.push({ papel: "corpo", malha: Lc });
gb.fontes.push(d + ", pág. " + ic.pag + " (" + ic.k + "): " + ic.leitura, "rosca " + hc.nome + "\" BSP (NBR 8133)");
gb.pendente.push("adaptador de caixa d'água: posição da flange, Ø e largura da porca e anel de vedação sem cota na ficha (forma de desenho)");
ib = { tipo: "adaptador_caixa", dn: Va, de: eb, pb: jb, L: jc, od: xa(Sa, Va), odFlange: kc, rosca: hc.nome, origem: { L: "catalogo", odFlange: "catalogo" }, fontes: [d + ", pág. 9"], aConferir: true };
gb.marca = J(Sa, cb, bb, 1, Math.max(4, pc - 2), lc.rA, 1.2, K("ficha", Va, hc.nome));
}
if (!hb.length) return null;
if (Ya.marcacao && gb.marca) hb.push(gb.marca);
var Mc = {}; Object.keys(ib || {}).forEach(function (Nc) { Mc[Nc] = ib[Nc]; }); Mc.real = gb;
return { partes: hb, cotas: Mc, aConferir: !!(ab && ab.aConferir) || gb.pendente.length > 0, real: true };
}
var Ja = {"joelho90-20":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":20,"codigo":"22150200","descricao":"Joelho 90º Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"rc":11.8,"rC":11.55,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":12.7,"face":29.1,"ext":[[10.62,11.48],[11.87,11.61],[12.62,12.33],[12.87,12.4],[23.62,12.4],[23.87,12.47],[25.62,14.3],[28.87,14.29],[29.1,14.29]]},{"id":1,"d":[-1,0,0],"dn":20,"conector":12.7,"face":29.1,"ext":[[10.62,11.48],[11.87,11.61],[12.62,12.33],[12.87,12.4],[23.62,12.4],[23.87,12.47],[25.62,14.3],[28.87,14.29],[29.1,14.29]]}],"eOut":5.86,"rcMed":15.59,"rArcoMed":12.32,"rcMedC":13.73,"dn2":0},"joelho90-25":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":25,"codigo":"22150251","descricao":"Joelho 90º Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"rc":14.3,"rC":14.04,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":25,"conector":15.4,"face":33.5,"ext":[[12.87,14],[14.37,14.11],[15.37,15.08],[27.87,15.1],[28.12,15.12],[29.62,16.49],[33.37,16.5],[33.5,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"conector":15.4,"face":33.5,"ext":[[12.87,13.99],[14.37,14.11],[15.37,15.08],[27.87,15.1],[28.12,15.12],[29.62,16.49],[33.37,16.5],[33.5,16.5]]}],"eOut":7.67,"rcMed":17.85,"rArcoMed":15.06,"rcMedC":15.37,"dn2":0},"joelho90-32":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":32,"codigo":"22150324","descricao":"Joelho 90º Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"rc":18.2,"rC":18,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":32,"conector":19.5,"face":40.3,"ext":[[16.38,17.94],[18.13,18],[19.63,19],[31.63,19],[31.88,19.08],[34.38,21.49],[40.13,21.5],[40.3,21.5]]},{"id":2,"d":[0,0,-1],"dn":32,"conector":19.5,"face":40.3,"ext":[[16.38,17.95],[18.13,18],[19.63,19],[31.63,19],[31.88,19.08],[34.38,21.49],[40.13,21.49],[40.3,21.49]]}],"eOut":9.88,"rcMed":21.95,"rArcoMed":18.97,"rcMedC":19.61,"dn2":0},"joelho90-40":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":40,"codigo":"22150405","descricao":"Joelho 90º Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"rc":21.9,"rC":21.65,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":40,"conector":23.5,"face":48,"ext":[[19.71,21.58],[21.96,21.71],[23.46,23.16],[23.71,23.2],[38.21,23.21],[40.96,25.96],[47.96,26],[48,26]]},{"id":2,"d":[0,0,-1],"dn":40,"conector":23.5,"face":48,"ext":[[19.71,21.59],[21.96,21.71],[23.46,23.16],[23.71,23.19],[38.21,23.21],[40.96,25.96],[47.96,25.99],[48,25.99]]}],"eOut":11.88,"rcMed":27.1,"rArcoMed":23.1,"rcMedC":23.59,"dn2":0},"joelho90-50":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":50,"codigo":"22150502","descricao":"Joelho 90º Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"rc":27.4,"rC":27.15,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":50,"conector":29.1,"face":59.6,"ext":[[24.66,27.06],[27.41,27.15],[29.16,28.65],[48.91,28.64],[52.16,30.75],[59.41,30.74],[59.6,30.74]]},{"id":1,"d":[-1,0,0],"dn":50,"conector":29.1,"face":59.6,"ext":[[24.66,27.07],[27.41,27.16],[29.16,28.65],[48.91,28.64],[52.16,30.75],[59.41,30.75],[59.6,30.75]]}],"eOut":15.8,"rcMed":27.43,"rArcoMed":27.16,"rcMedC":27.41,"dn2":0},"joelho90-60":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":60,"codigo":"22150600","descricao":"Joelho 90º Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"rc":32.4,"rC":32.15,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":60,"conector":34.6,"face":67.3,"ext":[[29.16,32.05],[32.41,32.16],[34.66,34.29],[55.41,34.29],[55.66,34.36],[59.41,37.99],[67.16,38],[67.3,38]]},{"id":1,"d":[-1,0,0],"dn":60,"conector":34.6,"face":67.3,"ext":[[29.16,32.05],[32.41,32.16],[34.66,34.3],[55.41,34.29],[55.66,34.36],[59.41,38],[67.16,38],[67.3,38]]}],"eOut":18.72,"rcMed":32.45,"rArcoMed":32.16,"rcMedC":32.41,"dn2":0},"joelho90-75":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":75,"codigo":"22150758","descricao":"Joelho 90º Soldável 75mm, PVC Marrom, Água Fria - TIGRE","furo":33.3,"rc":35.2,"rC":35,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":75,"conector":37.7,"face":81,"ext":[[31.68,34.89],[35.18,35],[37.68,39.96],[68.68,40],[72.68,42.99],[80.93,42.99],[81,42.99]]},{"id":2,"d":[0,0,-1],"dn":75,"conector":37.7,"face":81,"ext":[[31.68,34.89],[35.18,35],[37.68,39.96],[68.68,40],[72.68,42.99],[80.93,42.99],[81,42.99]]}],"eOut":20.42,"rcMed":35.21,"rArcoMed":35,"rcMedC":35.2,"dn2":0},"joelho90-85":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":85,"codigo":"22150855","descricao":"Joelho 90º Soldável 85mm, PVC Marrom, Água Fria - TIGRE","furo":37.8,"rc":41.3,"rC":41,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":85,"conector":43.9,"face":91.05,"ext":[[37.17,40.88],[41.17,40.99],[41.42,41.18],[43.92,45],[77.92,45.01],[82.42,48],[90.92,47.99],[91.05,47.99]]},{"id":2,"d":[0,0,-1],"dn":85,"conector":43.9,"face":91.05,"ext":[[37.17,40.87],[41.17,40.99],[41.42,41.18],[43.92,45],[77.92,45.01],[82.42,48],[90.92,47.99],[91.05,47.99]]}],"eOut":23.89,"rcMed":41.36,"rArcoMed":41.02,"rcMedC":41.32,"dn2":0},"joelho90-110":{"fam":"AF_Soldavel_Joelho 45_90","forma":"cotovelo","dn":110,"codigo":"22151037","descricao":"Joelho 90º Soldável 110mm, PVC Marrom, Água Fria - TIGRE","furo":48.9,"rc":55.5,"rC":55,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":110,"conector":58.2,"face":117.7,"ext":[[49.95,54.87],[55.45,55],[58.2,58],[76.2,57.82],[102.45,57.99],[108.7,61.1],[117.7,61.1]]},{"id":2,"d":[0,0,-1],"dn":110,"conector":58.2,"face":117.7,"ext":[[49.95,54.86],[55.45,55],[58.2,58],[76.2,57.82],[102.45,57.99],[107.45,60.31],[108.7,61.1],[112.45,60.89],[117.7,61.1]]}],"eOut":30.99,"rcMed":64.13,"rArcoMed":57.55,"rcMedC":57.98,"dn2":0},"curva90-20":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":20,"codigo":"22120204","descricao":"Curva 90º Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"rc":36.1,"rC":11.55,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":37,"face":56,"ext":[[32.49,11.34],[35.99,11.54],[36.99,12.39],[50.49,12.4],[50.74,12.44],[52.49,14.29],[55.99,14.3]]},{"id":1,"d":[-1,0,0],"dn":20,"conector":37,"face":56,"ext":[[32.49,11.25],[35.99,11.54],[36.99,12.39],[50.49,12.4],[50.74,12.44],[52.49,14.29],[55.99,14.3]]}],"eOut":-3.41,"rcMed":38.09,"rArcoMed":12.37,"rcMedC":36.11,"dn2":0},"curva90-25":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":25,"codigo":"22120255","descricao":"Curva 90º Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"rc":45.89,"rC":14.04,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":25,"conector":46.99,"face":67.39,"ext":[[41.3,13.83],[45.8,14.03],[47.05,15.1],[61.8,15.1],[62.05,15.16],[63.3,16.41],[63.55,16.49],[67.3,16.5],[67.39,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"conector":46.99,"face":67.39,"ext":[[41.3,13.73],[45.8,14.03],[47.05,15.1],[61.8,15.1],[62.05,15.16],[63.3,16.41],[63.55,16.49],[67.3,16.5],[67.39,16.5]]}],"eOut":-4.96,"rcMed":45.89,"rArcoMed":14.04,"rcMedC":45.88,"dn2":0},"curva90-32":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":32,"codigo":"22120328","descricao":"Curva 90º Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"rc":61,"rC":18,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":32,"conector":62.3,"face":86.9,"ext":[[54.9,17.72],[60.9,17.99],[62.4,19],[78.4,19],[80.9,21.5],[86.9,21.5]]},{"id":1,"d":[-1,0,0],"dn":32,"conector":62.3,"face":86.9,"ext":[[54.9,17.61],[60.9,17.99],[62.4,19],[78.4,19],[80.9,21.5],[86.9,21.5]]}],"eOut":-7.27,"rcMed":61.02,"rArcoMed":18.01,"rcMedC":61,"dn2":0},"curva90-40":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":40,"codigo":"22120409","descricao":"Curva 90º Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"rc":74.4,"rC":21.65,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":40,"conector":76,"face":107,"ext":[[66.96,21.19],[74.21,21.64],[74.46,21.7],[75.96,23.16],[76.21,23.2],[97.21,23.21],[99.96,25.96],[106.96,25.99],[107,25.99]]},{"id":1,"d":[-1,0,0],"dn":40,"conector":76,"face":107,"ext":[[66.96,21.35],[74.21,21.64],[74.46,21.7],[75.96,23.16],[76.21,23.2],[97.21,23.21],[99.96,25.96],[106.96,26],[107,26]]}],"eOut":-9.81,"rcMed":79.31,"rArcoMed":23.04,"rcMedC":75.95,"dn2":0},"curva90-50":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":50,"codigo":"22120506","descricao":"Curva 90º Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"rc":94.74,"rC":27.15,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":50,"conector":96.44,"face":132.84,"ext":[[85.27,26.57],[94.77,27.17],[96.52,28.65],[122.27,28.65],[125.27,30.7],[132.77,30.74],[132.84,30.74]]},{"id":1,"d":[-1,0,0],"dn":50,"conector":96.44,"face":132.84,"ext":[[85.27,26.77],[94.77,27.17],[96.52,28.65],[122.27,28.65],[125.27,30.7],[132.77,30.75],[132.84,30.75]]}],"eOut":-12.77,"rcMed":99.96,"rArcoMed":28.64,"rcMedC":96.38,"dn2":0},"curva90-60":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":60,"codigo":"22120603","descricao":"Curva 90º Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"rc":112.8,"rC":32.15,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":60,"conector":115,"face":156,"ext":[[101.52,31.5],[112.77,32.15],[115.02,34.3],[144.27,34.3],[148.02,38],[155.77,38],[156,38]]},{"id":2,"d":[0,0,-1],"dn":60,"conector":115,"face":156,"ext":[[101.52,31.47],[112.77,32.15],[115.02,34.3],[144.27,34.3],[148.02,38],[155.77,38],[156,38]]}],"eOut":-14.57,"rcMed":112.79,"rArcoMed":32.15,"rcMedC":112.78,"dn2":0},"curva90-75":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":75,"codigo":"22120751","descricao":"Curva 90º Soldável 75mm, PVC Marrom, Água Fria - TIGRE","furo":33.3,"rc":112.76,"rC":35,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":75,"conector":115.26,"face":159.56,"ext":[[101.48,34.51],[112.73,35],[115.23,39.95],[115.48,40],[147.23,40],[151.23,42.98],[159.48,42.99],[159.56,42.99]]},{"id":1,"d":[-1,0,0],"dn":75,"conector":115.26,"face":159.56,"ext":[[101.48,34.35],[112.73,35],[115.23,39.95],[115.48,40],[147.23,40],[151.23,42.98],[159.48,42.99],[159.56,42.99]]}],"eOut":-11.71,"rcMed":112.79,"rArcoMed":35.01,"rcMedC":112.77,"dn2":0},"curva90-85":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":85,"codigo":"22120859","descricao":"Curva 90º Soldável 85mm, PVC Marrom, Água Fria - TIGRE","furo":37.8,"rc":123.55,"rC":41,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":85,"conector":126.15,"face":175.2,"ext":[[111.2,40.34],[123.45,41],[123.7,41.22],[126.2,45],[161.95,45],[166.45,47.96],[175.2,48]]},{"id":1,"d":[-1,0,0],"dn":85,"conector":126.15,"face":175.2,"ext":[[111.2,40.5],[123.45,41],[123.7,41.22],[126.2,45],[161.95,45],[166.45,47.96],[175.2,48]]}],"eOut":-10.18,"rcMed":123.6,"rArcoMed":41.02,"rcMedC":123.57,"dn2":0},"curva90-110":{"fam":"AF_Soldavel_Curva 45_90","forma":"cotovelo","dn":110,"codigo":"22121030","descricao":"Curva 90º Soldável 110mm, PVC Marrom, Água Fria - TIGRE","furo":48.9,"rc":230.24,"rC":55,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":110,"conector":232.94,"face":295.24,"ext":[[207.22,53.84],[230.22,55],[232.97,58],[253.22,57.78],[279.97,58],[284.72,60.17],[286.22,61.08],[291.47,60.89],[295.22,61.1],[295.24,61.1]]},{"id":1,"d":[-1,0,0],"dn":110,"conector":232.94,"face":295.24,"ext":[[207.22,54.19],[230.22,55],[232.97,58],[279.97,58],[286.22,61.08],[295.22,61.1],[295.24,61.1]]}],"eOut":-41.82,"rcMed":240.35,"rArcoMed":57.74,"rcMedC":233.74,"dn2":0},"joelho90_reducao-25x20":{"fam":"AF_Soldavel_Joelho de Reducao 90","forma":"cotovelo","dn":25,"codigo":"22166662","descricao":"Joelho de Redução 90º Soldável 25x20mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"rc":14.3,"rC":14.04,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":25,"conector":15.3,"face":29.4,"ext":[[12.87,13.71],[14.37,14.11],[15.37,15.1],[24.37,15.1],[25.37,16.94],[29.37,17],[29.4,17]]},{"id":2,"d":[0,0,-1],"dn":20,"conector":15.3,"face":29.5,"ext":[[12.87,11.58],[14.37,11.59],[15.37,12.4],[24.87,12.4],[25.37,12.62],[25.87,13.86],[26.12,14.24],[29.37,14.24],[29.5,14.24]]}],"eOut":6.34,"rcMed":19.54,"rArcoMed":14.44,"rcMedC":18.58,"dn2":20},"joelho90_reducao-32x20":{"fam":"AF_Soldavel_Joelho de Reducao 90","forma":"cotovelo","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"rc":18.2,"rC":17.6,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":32,"conector":20.2,"face":35.8,"ext":[[16.38,17.55],[35.63,17.6],[35.8,17.6]]},{"id":2,"d":[0,0,-1],"dn":20,"conector":20.2,"face":36,"ext":[[16.38,17.54],[35.88,17.6],[36,17.6]]}],"eOut":9.5,"rcMed":21.89,"rArcoMed":18.57,"rcMedC":19.55,"dn2":20},"joelho_rosca-20":{"fam":"AF_Soldavel_Joelho 90 com Rosca","forma":"cotovelo","dn":20,"codigo":"35407782","descricao":"Joelho 90º Soldável com Rosca 20 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":8.5,"rc":13.5,"rC":11.55,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":20,"conector":14.4,"face":28.8,"ext":[[12.15,11.41],[13.4,11.53],[13.65,12.11],[14.4,15],[28.65,15],[28.8,15]]},{"id":2,"d":[0,0,-1],"dn":20,"conector":14.4,"face":26.8,"ext":[[12.15,11.41],[13.4,11.53],[13.65,11.94],[14.4,14],[22.4,14],[23.4,15],[26.65,15],[26.8,15]]}],"eOut":5.1,"rcMed":23.42,"rArcoMed":14.8,"rcMedC":15.58,"dn2":0},"joelho_rosca-25":{"fam":"AF_Soldavel_Joelho 90 com Rosca","forma":"cotovelo","dn":25,"codigo":"35427821","descricao":"Joelho 90º Soldável com Rosca 25 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"rc":14.3,"rC":11.55,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":16.3,"face":29.8,"ext":[[12.87,13.76],[16.37,14.5],[29.62,14.5],[29.8,14.5]]},{"id":1,"d":[-1,0,0],"dn":25,"conector":16.3,"face":31.3,"ext":[[12.87,11.58],[14.37,11.66],[16.37,15],[23.62,15],[25.87,16.49],[31.12,16.5],[31.3,16.5]]}],"eOut":5.54,"rcMed":22.33,"rArcoMed":14.79,"rcMedC":14.5,"dn2":0},"joelho_rosca-32":{"fam":"AF_Soldavel_Joelho 90 com Rosca","forma":"cotovelo","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"rc":18.2,"rC":14.4,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":20.7,"face":38.7,"ext":[[16.38,14.36],[18.13,14.4],[20.63,17.51],[20.88,17.6],[38.63,17.6],[38.7,17.6]]},{"id":1,"d":[-1,0,0],"dn":32,"conector":20.7,"face":38.2,"ext":[[16.38,14.35],[18.13,14.4],[20.63,17.51],[20.88,17.59],[38.13,17.6],[38.2,17.6]]}],"eOut":6.35,"rcMed":21.55,"rArcoMed":15.28,"rcMedC":19.43,"dn2":0},"joelho_bucha-20":{"fam":"AF_Soldavel_Joelho 90 com Bucha de Latao","forma":"cotovelo","dn":20,"codigo":"35217789","descricao":"Joelho 90º Soldável com Bucha de Latão 20 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":8.5,"rc":13.5,"rC":11.55,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":14.4,"face":26.8,"ext":[[12.15,11.41],[13.4,11.53],[13.65,11.94],[14.4,14],[22.4,14],[23.4,15],[26.65,15],[26.8,15]]},{"id":1,"d":[-1,0,0],"dn":20,"conector":14.4,"face":26.8,"ext":[[12.15,11.41],[13.4,11.53],[13.65,12.12],[14.4,15],[26.65,15],[26.8,15]]}],"eOut":5.1,"rcMed":24.12,"rArcoMed":15.09,"rcMedC":15.58,"dn2":0},"joelho_bucha-25":{"fam":"AF_Soldavel_Joelho 90 com Bucha de Latao","forma":"cotovelo","dn":25,"codigo":"35227822","descricao":"Joelho 90º Soldável com Bucha de Latão 25 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"rc":14.3,"rC":12,"angulo":90,"pernas":[{"id":1,"d":[-1,0,0],"dn":25,"conector":16.3,"face":29.8,"ext":[[12.87,12.05],[14.37,12.09],[16.37,14.5],[29.62,14.5],[29.8,14.5]]},{"id":2,"d":[0,0,-1],"dn":20,"conector":16.3,"face":29.3,"ext":[[12.87,13.82],[14.37,14.07],[16.37,15],[23.62,15],[25.87,16.49],[29.12,16.5],[29.3,16.5]]}],"eOut":6.57,"rcMed":18.74,"rArcoMed":14.33,"rcMedC":13.11,"dn2":0},"joelho_bucha-32":{"fam":"AF_Soldavel_Joelho 90 com Bucha de Latao","forma":"cotovelo","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"rc":18.2,"rC":14.4,"angulo":90,"pernas":[{"id":2,"d":[0,0,-1],"dn":20,"conector":20.7,"face":38.7,"ext":[[16.38,14.36],[18.13,14.4],[20.63,17.51],[20.88,17.6],[38.63,17.6],[38.7,17.6]]},{"id":1,"d":[-1,0,0],"dn":32,"conector":20.7,"face":36.2,"ext":[[16.38,14.35],[18.13,14.4],[20.63,17.51],[20.88,17.6],[36.13,17.6],[36.2,17.6]]}],"eOut":6.35,"rcMed":21.55,"rArcoMed":15.28,"rcMedC":19.43,"dn2":0},"te-25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":25,"codigo":"22200259","descricao":"Tê Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":14.5,"face":32,"ext":[[10.75,15.02],[12.25,14.84],[13.75,15.1],[26.5,15.1],[28,16.5],[32,16.5]]},{"id":2,"d":[1,0,0],"dn":25,"linha":true,"conector":15.9,"face":32,"ext":[[2.25,14.01],[9.25,14.04],[10.5,15.1],[26.5,15.1],[28,16.5],[32,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"linha":true,"conector":15.9,"face":32,"ext":[[2.25,14.01],[9.25,14.04],[10.5,15.1],[26.5,15.1],[28,16.5],[32,16.5]]}],"dn2":0},"te_reducao-32x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":32,"codigo":"22216767","descricao":"Tê de Redução Soldável 32x25mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"pernas":[{"id":2,"d":[1,0,0],"dn":32,"linha":true,"conector":22.7,"face":38.8,"ext":[[1.5,17.92],[6.5,17.69],[9.25,17.77],[9.5,17.96],[17,18],[18.25,19],[30.25,19],[32.75,21.45],[38.75,21.5],[38.8,21.5]]},{"id":1,"d":[-1,0,0],"dn":32,"linha":true,"conector":22.7,"face":38.8,"ext":[[1.5,17.92],[6.5,17.69],[9.25,17.77],[9.5,17.96],[17,18],[18.25,19],[30.25,19],[32.75,21.45],[38.75,21.5],[38.8,21.5]]},{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":22.3,"face":39.8,"ext":[[14.25,12.84],[14.5,13.11],[17.5,14.16],[18.25,15.03],[18.5,15.1],[34.25,15.1],[34.5,15.2],[35.75,16.45],[39.75,16.5],[39.8,16.5]]}],"dn2":25},"te_reducao-40x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":40,"codigo":"22216821","descricao":"Tê de Redução Soldável 40x25mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":25.1,"face":42,"ext":[[16.25,16.96],[17,15.24],[18.25,13.77],[19.5,14.04],[21.25,15.09],[36.5,15.1],[38,16.5],[42,16.5]]},{"id":1,"d":[-1,0,0],"dn":40,"linha":true,"conector":21.9,"face":43.1,"ext":[[3,21.46],[3.5,21.59],[19.5,21.64],[20.5,23.06],[20.75,23.2],[33.25,23.2],[36,25.9],[36.25,25.99],[43,25.99],[43.1,25.99]]},{"id":2,"d":[1,0,0],"dn":40,"linha":true,"conector":21.9,"face":43.1,"ext":[[3,21.46],[3.5,21.59],[19.5,21.64],[20.5,23.06],[20.75,23.2],[33.25,23.2],[36,25.9],[36.25,25.99],[43,25.99],[43.1,25.99]]}],"dn2":25},"te_reducao-50x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":50,"codigo":"22216902","descricao":"Tê de Redução Soldável 50x25mm, PVC Marrom, Água Fria - TIGRE","furo":22,"pernas":[{"id":1,"d":[-1,0,0],"dn":50,"linha":true,"conector":32.6,"face":58.5,"ext":[[1,26.25],[6.25,26.36],[6.5,26.85],[11.75,26.62],[28,27.15],[29,28.51],[29.25,28.65],[48,28.65],[51,30.75],[58.5,30.75]]},{"id":2,"d":[1,0,0],"dn":50,"linha":true,"conector":32.6,"face":58.5,"ext":[[1,26.25],[6.25,26.36],[6.5,26.85],[12,26.62],[28,27.15],[29,28.51],[29.25,28.65],[48,28.65],[51,30.75],[58.5,30.75]]},{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":33.7,"face":51.2,"ext":[[20.25,17.8],[21.5,16.24],[21.75,19.09],[22.25,16.77],[22.5,15.79],[22.75,18.09],[23,17.67],[23.5,15.86],[23.75,16.93],[24,14.8],[24.25,13.84],[24.5,13.85],[24.75,14.55],[25,13.87],[28,14.04],[29.75,15.2],[45.75,15.2],[47.25,16.19],[51,16.2],[51.2,16.2]]}],"dn2":25},"te_reducao-60x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":60,"codigo":"22217011","descricao":"Tê de Redução Soldável 60x25mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"pernas":[{"id":1,"d":[-1,0,0],"dn":60,"linha":true,"conector":40.3,"face":69.6,"ext":[[4,31.96],[10,31.68],[10.25,32.01],[35,32.15],[36,34.1],[36.25,34.3],[57.75,34.3],[58,34.4],[61.5,37.9],[61.75,37.99],[69.5,38],[69.6,38]]},{"id":2,"d":[1,0,0],"dn":60,"linha":true,"conector":40.3,"face":69.6,"ext":[[4,31.96],[13.5,31.59],[13.75,32.03],[23.5,32.04],[23.75,31.84],[35,32.15],[36,34.1],[36.25,34.3],[57.75,34.3],[58,34.4],[61.5,37.9],[61.75,37.99],[69.5,38],[69.6,38]]},{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":41.2,"face":54.2,"ext":[[25.75,17.87],[27.5,16.33],[28,15.61],[28.75,15.16],[29,14.36],[29.25,14.2],[35,14.04],[37.25,15.6],[48.75,15.6],[50.25,16.6],[54,16.59],[54.2,16.59]]}],"dn2":25},"te_reducao-75x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":75,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":42.75,"face":86.1,"ext":[[29,40.77],[31.5,43.05],[70.25,43.05],[75,46.2],[86,46.2],[86.1,46.2]]},{"id":1,"d":[-1,0,0],"dn":75,"linha":true,"conector":45.3,"face":84.15,"ext":[[3,40.66],[28.75,40.72],[29,40.77],[31.5,43.05],[35.75,42.81],[36,42.96],[68.25,43.05],[73,46.19],[84,46.2],[84.15,46.2]]},{"id":2,"d":[1,0,0],"dn":75,"linha":true,"conector":45.3,"face":84.15,"ext":[[3,40.57],[28.75,40.72],[29,40.77],[31.5,43.05],[35.75,42.81],[36,42.96],[68.25,43.05],[73,46.19],[84,46.2],[84.15,46.2]]}],"dn2":25},"te_reducao-85x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":85,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":48.45,"face":97.58,"ext":[[32.75,46.09],[35.75,48.79],[79.75,48.8],[84.75,52.3],[97.5,52.35],[97.58,52.35]]},{"id":2,"d":[1,0,0],"dn":85,"linha":true,"conector":51.34,"face":95.37,"ext":[[3.25,45.98],[20.25,45.95],[32.75,46.15],[35.75,48.79],[40.5,48.52],[40.75,48.69],[59.75,48.62],[77.5,48.79],[82.75,52.35],[95.25,52.35],[95.37,52.35]]},{"id":1,"d":[-1,0,0],"dn":85,"linha":true,"conector":51.34,"face":95.37,"ext":[[3.25,46.09],[13.25,45.97],[32.75,46.15],[35.75,48.79],[40.5,48.52],[40.75,48.69],[61.25,48.62],[77.5,48.79],[82.75,52.35],[95.25,52.35],[95.37,52.35]]}],"dn2":25},"te_reducao-110x25":{"fam":"AF_Soldavel_Te_Reducao","forma":"derivacao","dn":110,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":2,"d":[1,0,0],"dn":110,"linha":true,"conector":66.44,"face":123.42,"ext":[[4.25,59.51],[26,59.47],[42.25,59.72],[42.5,59.77],[46.25,63.14],[57,62.9],[58,63.03],[100.25,63.14],[107,67.76],[114,67.55],[123.25,67.75],[123.42,67.75]]},{"id":1,"d":[-1,0,0],"dn":110,"linha":true,"conector":66.44,"face":123.42,"ext":[[4.25,59.64],[17,59.49],[17.25,59.62],[42.25,59.73],[42.5,59.77],[46.25,63.14],[57,62.9],[58,63.03],[100.25,63.14],[107,67.76],[114,67.55],[123.25,67.75],[123.42,67.75]]},{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":62.7,"face":126.28,"ext":[[42.5,59.76],[46.25,63.14],[56.5,62.97],[56.75,62.7],[58.5,63.14],[103,63.14],[103.5,63.36],[109.75,67.74],[119.25,67.55],[126.25,67.76],[126.28,67.76]]}],"dn2":25},"te_bucha-20":{"fam":"AF_Soldavel_Te com Bucha de Latao","forma":"derivacao","dn":20,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":13.27,"face":26.92,"ext":[[12.75,15.38],[26.75,15.43],[26.92,15.43]]},{"id":2,"d":[1,0,0],"dn":20,"linha":true,"conector":13.49,"face":27.15,"ext":[[1,11.5],[3.5,12.4],[4.75,12.26],[5,12.39],[8.5,12.4],[9.5,13.11],[23,13.1],[24.25,13.84],[27,13.84],[27.15,13.84]]},{"id":1,"d":[-1,0,0],"dn":20,"linha":true,"conector":13.49,"face":27.15,"ext":[[1,12.4],[8.5,12.4],[9.5,13.11],[23,13.11],[24.25,13.84],[27,13.84],[27.15,13.84]]}],"dn2":0},"te_bucha-25":{"fam":"AF_Soldavel_Te com Bucha de Latao","forma":"derivacao","dn":25,"codigo":"35288376","descricao":"Tê Soldável com Bucha de Latão na Bolsa Central 25 x 3/4'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":15.9,"face":32,"ext":[[15.5,18.93],[32,19]]},{"id":2,"d":[1,0,0],"dn":25,"linha":true,"conector":16.4,"face":32.5,"ext":[[1,14],[9.5,14.04],[9.75,14.09],[10.75,15.05],[11,15.1],[26.75,15.1],[28.5,16.5],[32.5,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"linha":true,"conector":16.4,"face":32.5,"ext":[[1,14],[9.5,14.04],[9.75,14.09],[10.75,15.05],[11,15.1],[26.75,15.1],[28.5,16.5],[32.5,16.5]]}],"dn2":0},"te_bucha-32":{"fam":"AF_Soldavel_Te com Bucha de Latao","forma":"derivacao","dn":32,"codigo":"35308385","descricao":"Tê Soldável com Bucha de Latão na Bolsa Central 32 x 3/4'', PVC Marrom, Água Fria - TIGRE","furo":13.9,"pernas":[{"id":1,"d":[-1,0,0],"dn":32,"linha":true,"conector":18,"face":36,"ext":[[1.75,17.31],[5.75,17.32],[6,18],[7.25,18.03],[8.5,19],[26.5,19],[29,21.5],[36,21.5]]},{"id":2,"d":[1,0,0],"dn":32,"linha":true,"conector":18,"face":36,"ext":[[1.75,17.31],[5,17.33],[5.25,17.77],[6,18],[7.25,18.03],[8.5,19],[26.5,19],[29,21.5],[36,21.5]]},{"id":3,"d":[0,0,1],"dn":25,"linha":false,"conector":19.5,"face":37.5,"ext":[[14.5,17.93],[15.5,19],[37.5,19]]}],"dn2":0},"te_rosca-20":{"fam":"AF_Soldavel_Te Rosca na Bolsa Central","forma":"derivacao","dn":20,"codigo":"35488359","descricao":"Tê Soldável com Rosca na Bolsa Central 20 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":8.5,"pernas":[{"id":1,"d":[-1,0,0],"dn":20,"linha":true,"conector":13.4,"face":26.5,"ext":[[1,13],[7.5,13],[8.75,13.5],[21.5,13.5],[23,14.3],[26.5,14.3]]},{"id":2,"d":[1,0,0],"dn":20,"linha":true,"conector":13.4,"face":26.5,"ext":[[1,13],[7.5,13],[8.75,13.5],[21.5,13.5],[23,14.3],[26.5,14.3]]},{"id":3,"d":[0,0,1],"dn":20,"linha":false,"conector":16.4,"face":29.5,"ext":[[10.5,14.39],[11.5,15],[29.5,15]]}],"dn2":0},"te_rosca-25":{"fam":"AF_Soldavel_Te Rosca na Bolsa Central","forma":"derivacao","dn":25,"codigo":"35508368","descricao":"Tê Soldável com Rosca na Bolsa Central 25 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"pernas":[{"id":3,"d":[0,0,1],"dn":20,"linha":false,"conector":18,"face":34,"ext":[[11.5,14.28],[13.75,15.8],[34,15.8]]},{"id":2,"d":[1,0,0],"dn":25,"linha":true,"conector":14.5,"face":30.5,"ext":[[1,13.98],[8,14.04],[9.25,15.1],[25,15.1],[26.5,16.5],[30.5,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"linha":true,"conector":14.5,"face":30.5,"ext":[[1,13.97],[8,14.04],[9.25,15.1],[25,15.1],[26.5,16.5],[30.5,16.5]]}],"dn2":0},"te_rosca-32":{"fam":"AF_Soldavel_Te Rosca na Bolsa Central","forma":"derivacao","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":2,"d":[1,0,0],"dn":32,"linha":true,"conector":18.04,"face":36.41,"ext":[[1,17.57],[7.75,17.57],[9.25,18.72],[13.5,18.58],[27.25,18.72],[27.5,18.79],[29.75,21.11],[36.25,21.17],[36.41,21.17]]},{"id":1,"d":[-1,0,0],"dn":32,"linha":true,"conector":18.04,"face":36.41,"ext":[[1,17.57],[7.75,17.57],[9,18.66],[9.25,18.72],[27.25,18.72],[27.5,18.79],[29.75,21.11],[36.25,21.17],[36.41,21.17]]},{"id":3,"d":[0,0,1],"dn":20,"linha":false,"conector":19.2,"face":37.57,"ext":[[13.75,17.77],[14.5,18.51],[16,19.29],[37.5,19.31],[37.57,19.31]]}],"dn2":0},"cruzeta-25":{"fam":"AF_Soldavel_Cruzeta","forma":"derivacao","dn":25,"codigo":"22090259","descricao":"Cruzeta Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"pernas":[{"id":2,"d":[1,0,0],"dn":25,"linha":true,"conector":16.1,"face":32,"ext":[[10.75,15.02],[12.25,14.84],[13.75,15.1],[26.5,15.1],[28,16.5],[32,16.5]]},{"id":3,"d":[0,0,1],"dn":25,"linha":true,"conector":16.1,"face":32,"ext":[[10.75,15.02],[12.25,14.83],[13.75,15.1],[26.5,15.1],[28,16.5],[32,16.5]]},{"id":1,"d":[-1,0,0],"dn":25,"linha":true,"conector":16.1,"face":32,"ext":[[10.75,15.02],[12.25,14.83],[13.75,15.1],[26.5,15.1],[28,16.5],[32,16.5]]},{"id":4,"d":[0,0,-1],"dn":25,"linha":true,"conector":16.1,"face":32,"ext":[[10.75,15.02],[12.25,14.84],[13.75,15.1],[26.5,15.1],[28,16.5],[32,16.5]]}],"dn2":0},"cruzeta-50":{"fam":"AF_Soldavel_Cruzeta","forma":"derivacao","dn":50,"codigo":null,"descricao":"Produto Inexistente","furo":null,"pernas":[{"id":3,"d":[0,0,1],"dn":25,"linha":true,"conector":32.2,"face":64,"ext":[[21.5,30.05],[24.25,29.66],[26,29.82],[26.25,30.15],[27.5,30.19],[53,30.2],[53.25,30.25],[56,33],[64,33]]},{"id":4,"d":[0,0,-1],"dn":25,"linha":true,"conector":32.2,"face":64,"ext":[[21.5,30.05],[24.25,29.66],[26,29.82],[26.25,30.18],[53,30.2],[53.25,30.25],[56,33],[64,33]]},{"id":2,"d":[1,0,0],"dn":50,"linha":true,"conector":32.2,"face":64,"ext":[[21.5,30.05],[24.25,29.66],[26,29.82],[26.25,30.15],[27.5,30.19],[53,30.2],[53.25,30.25],[56,33],[64,33]]},{"id":1,"d":[-1,0,0],"dn":50,"linha":true,"conector":32.2,"face":64,"ext":[[21.5,30.05],[24.25,29.66],[26,29.82],[26.25,30.15],[27.5,30.19],[53,30.2],[53.25,30.25],[56,33],[64,33]]}],"dn2":0},"luva-20":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":20,"codigo":"22170201","descricao":"Luva Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":35,"ext":[[-17.45,14.25],[-13.95,14.2],[-12.2,12.49],[-11.95,12.4],[-4.45,12.37],[12.05,12.4],[14.05,14.24],[17.3,14.24]],"bocas":[{"id":2,"sinal":1,"dn":20,"conector":5.4},{"id":1,"sinal":-1,"dn":20,"conector":-5.4}],"min":-17.5,"max":17.5,"dn2":0},"luva-25":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":25,"codigo":"22170252","descricao":"Luva Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":40,"ext":[[-19.95,17],[-15.95,16.95],[-14.2,15.2],[-13.95,15.1],[14.05,15.1],[16.05,16.99],[19.8,17]],"bocas":[{"id":2,"sinal":1,"dn":25,"conector":5.9},{"id":1,"sinal":-1,"dn":25,"conector":-5.9}],"min":-20,"max":20,"dn2":0},"luva-32":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":32,"codigo":"22170325","descricao":"Luva Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":48,"ext":[[-23.95,21.5],[-18.95,21.45],[-16.45,18.95],[-16.2,18.9],[16.3,18.9],[19.05,21.5],[23.8,21.49]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":7.6},{"id":1,"sinal":-1,"dn":32,"conector":-7.6}],"min":-24,"max":24,"dn2":0},"luva-40":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":40,"codigo":"22170406","descricao":"Luva Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"L":55,"ext":[[-27.45,25.99],[-21.45,25.95],[-18.7,23.25],[18.55,23.25],[18.8,23.35],[21.55,26],[27.3,25.99]],"bocas":[{"id":1,"sinal":-1,"dn":40,"conector":-8.8},{"id":2,"sinal":1,"dn":40,"conector":8.8}],"min":-27.5,"max":27.5,"dn2":0},"luva-50":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":50,"codigo":"22170511","descricao":"Luva Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"L":65,"ext":[[-32.45,31.49],[-25.45,31.45],[-22.7,28.7],[-22.45,28.6],[22.55,28.6],[25.55,31.49],[32.3,31.49]],"bocas":[{"id":1,"sinal":-1,"dn":50,"conector":-9.9},{"id":2,"sinal":1,"dn":50,"conector":9.9}],"min":-32.5,"max":32.5,"dn2":0},"luva-60":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":60,"codigo":"22170600","descricao":"Luva Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"L":80,"ext":[[-39.95,38],[-31.95,37.95],[-28.2,34.3],[28.3,34.3],[32.05,38],[39.8,38]],"bocas":[{"id":1,"sinal":-1,"dn":60,"conector":-11.7},{"id":2,"sinal":1,"dn":60,"conector":11.7}],"min":-40,"max":40,"dn2":0},"luva-75":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":75,"codigo":"22170759","descricao":"Luva Soldável 75mm, PVC Marrom, Água Fria - TIGRE","furo":33.3,"L":91,"ext":[[-45.45,47.5],[-35.95,47.45],[-31.2,42.8],[31.3,42.8],[36.05,47.5],[45.3,47.49]],"bocas":[{"id":2,"sinal":1,"dn":75,"conector":14.2},{"id":1,"sinal":-1,"dn":75,"conector":-14.2}],"min":-45.5,"max":45.5,"dn2":0},"luva-85":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":85,"codigo":"22170856","descricao":"Luva Soldável 85mm, PVC Marrom, Água Fria - TIGRE","furo":37.8,"L":102,"ext":[[-50.95,52.2],[-39.95,52.18],[-34.95,50.1],[35.05,50.1],[40.05,52.2],[50.8,52.2]],"bocas":[{"id":2,"sinal":1,"dn":85,"conector":15.9},{"id":1,"sinal":-1,"dn":85,"conector":-15.9}],"min":-51,"max":51,"dn2":0},"luva-110":{"fam":"AF_Soldavel_Luva","forma":"reta","dn":110,"codigo":"22171038","descricao":"Luva Soldável 110mm, PVC Marrom, Água Fria - TIGRE","furo":48.9,"L":130,"ext":[[-64.95,67.44],[-51.45,67.43],[-45.45,64.65],[45.55,64.65],[51.55,67.45],[64.8,67.44]],"bocas":[{"id":2,"sinal":1,"dn":110,"conector":19.45},{"id":1,"sinal":-1,"dn":110,"conector":-19.45}],"min":-65,"max":65,"dn2":0},"uniao-20":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":20,"codigo":"22220209","descricao":"União Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":46,"ext":[[-22.95,13.1],[-9.45,13.1],[-9.2,20.3],[9.05,20.3],[9.3,13.1],[22.8,13.1]],"bocas":[{"id":1,"sinal":-1,"dn":20,"conector":-6},{"id":2,"sinal":1,"dn":20,"conector":6}],"min":-23,"max":23,"dn2":0},"uniao-25":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":25,"codigo":"22220250","descricao":"União Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":51,"ext":[[-25.45,17.5],[-10.45,17.5],[-10.2,25.2],[10.05,25.2],[10.3,17.5],[25.3,17.5]],"bocas":[{"id":2,"sinal":1,"dn":25,"conector":6.65},{"id":1,"sinal":-1,"dn":25,"conector":-6.65}],"min":-25.5,"max":25.5,"dn2":0},"uniao-32":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":32,"codigo":"22220322","descricao":"União Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":55,"ext":[[-27.45,20.2],[-11.95,20.2],[-11.7,29.3],[11.55,29.3],[11.8,20.2],[27.3,20.2]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":7.75},{"id":1,"sinal":-1,"dn":32,"conector":-7.75}],"min":-27.5,"max":27.5,"dn2":0},"uniao-40":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":40,"codigo":"22220403","descricao":"União Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"L":58,"ext":[[-28.95,24.5],[-14.2,24.5],[-13.95,34.9],[13.8,34.9],[14.05,24.5],[28.8,24.5]],"bocas":[{"id":2,"sinal":1,"dn":40,"conector":8},{"id":1,"sinal":-1,"dn":40,"conector":-8}],"min":-29,"max":29,"dn2":0},"uniao-50":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":50,"codigo":"22220500","descricao":"União Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"L":68,"ext":[[-33.95,30.7],[-15.2,30.7],[-14.95,44.2],[14.8,44.2],[15.05,30.7],[33.8,30.7]],"bocas":[{"id":2,"sinal":1,"dn":50,"conector":8},{"id":1,"sinal":-1,"dn":50,"conector":-8}],"min":-34,"max":34,"dn2":0},"uniao-60":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":60,"codigo":"22220608","descricao":"União Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"L":78,"ext":[[-38.95,36.5],[-16.45,36.5],[-16.2,51.5],[16.05,51.5],[16.3,36.5],[38.8,36.5]],"bocas":[{"id":2,"sinal":1,"dn":60,"conector":8.75},{"id":1,"sinal":-1,"dn":60,"conector":-8.75}],"min":-39,"max":39,"dn2":0},"uniao-75":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":75,"codigo":"22220756","descricao":"União Soldável 75mm, PVC Marrom, Água Fria - TIGRE","furo":33.3,"L":94,"ext":[[-46.95,46.4],[-21.95,46.4],[-21.7,67.9],[21.55,67.9],[21.8,46.4],[46.8,46.4]],"bocas":[{"id":1,"sinal":-1,"dn":75,"conector":-12.75},{"id":2,"sinal":1,"dn":75,"conector":12.75}],"min":-47,"max":47,"dn2":0},"uniao-85":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":85,"codigo":"22220853","descricao":"União Soldável 85mm, PVC Marrom, Água Fria - TIGRE","furo":37.8,"L":109,"ext":[[-54.45,53.7],[-22.7,53.7],[-22.45,77.6],[22.3,77.6],[22.55,53.7],[54.3,53.7]],"bocas":[{"id":2,"sinal":1,"dn":85,"conector":12.1},{"id":1,"sinal":-1,"dn":85,"conector":-12.1}],"min":-54.5,"max":54.5,"dn2":0},"uniao-110":{"fam":"AF_Soldavel_Uniao","forma":"reta","dn":110,"codigo":"22221035","descricao":"União Soldável 110mm, PVC Marrom, Água Fria - TIGRE","furo":48.9,"L":150,"ext":[[-74.95,69.6],[-24.2,69.6],[-23.95,92.1],[23.8,92.1],[24.05,69.6],[74.8,69.6]],"bocas":[{"id":1,"sinal":-1,"dn":110,"conector":-12},{"id":2,"sinal":1,"dn":110,"conector":12}],"min":-75,"max":75,"dn2":0},"luva_rosca-20":{"fam":"AF_Soldavel_Luva com Rosca","forma":"reta","dn":20,"codigo":"35447784","descricao":"Luva Soldável e com Rosca 20 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":33,"ext":[[-16.45,15],[1.8,15],[2.05,14.95],[4.55,12.45],[4.8,12.4],[11.05,12.4],[13.05,14.29],[16.3,14.29]],"bocas":[{"id":1,"sinal":-1,"dn":20,"conector":-5.5},{"id":2,"sinal":1,"dn":20,"conector":5.5}],"min":-16.5,"max":16.5,"dn2":0},"luva_rosca-25":{"fam":"AF_Soldavel_Luva com Rosca","forma":"reta","dn":25,"codigo":"35467823","descricao":"Luva Soldável e com Rosca 25 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":36,"ext":[[-17.95,18.1],[0.8,18.1],[3.8,15.2],[4.05,15.1],[12.05,15.1],[12.3,15.2],[14.05,16.95],[17.8,17]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":0.9},{"id":2,"sinal":1,"dn":20,"conector":4.8}],"min":-18,"max":18,"dn2":0},"luva_rosca-32":{"fam":"AF_Soldavel_Luva com Rosca","forma":"reta","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":49,"ext":[[-24.45,19.26],[24.3,19.26]],"bocas":[{"id":1,"sinal":-1,"dn":32,"conector":-1.44},{"id":2,"sinal":1,"dn":20,"conector":3.46}],"min":-24.5,"max":24.5,"dn2":0},"luva_rosca-40":{"fam":"AF_Soldavel_Luva com Rosca","forma":"reta","dn":40,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":54.4,"ext":[[-27.15,24.07],[27.1,24.07]],"bocas":[{"id":1,"sinal":-1,"dn":40,"conector":-0.64},{"id":2,"sinal":1,"dn":20,"conector":5.23}],"min":-27.2,"max":27.2,"dn2":0},"luva_rosca-50":{"fam":"AF_Soldavel_Luva com Rosca","forma":"reta","dn":50,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":60,"ext":[[-29.95,30.11],[29.8,30.11]],"bocas":[{"id":2,"sinal":1,"dn":20,"conector":8.03},{"id":1,"sinal":-1,"dn":50,"conector":0.94}],"min":-30,"max":30,"dn2":0},"luva_correr-20":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":20,"codigo":"22172107","descricao":"Luva de Correr Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":46,"ext":[[-22.95,15.3],[-14.45,15.3],[-12.2,13.2],[-4.7,13.17],[12.3,13.2],[13.3,13.83],[14.3,15.16],[14.55,15.3],[22.8,15.3]],"bocas":[{"id":1,"sinal":-1,"dn":20,"conector":-8},{"id":2,"sinal":1,"dn":20,"conector":8}],"min":-23,"max":23,"dn2":0},"luva_correr-25":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":25,"codigo":"22172204","descricao":"Luva de Correr Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":51.5,"ext":[[-25.7,18],[-15.95,18],[-13.2,15.4],[13.05,15.4],[14.3,16.06],[15.8,17.93],[16.05,18],[25.55,18]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":-10},{"id":2,"sinal":1,"dn":25,"conector":10}],"min":-25.75,"max":25.75,"dn2":0},"luva_correr-32":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":32,"codigo":"22172239","descricao":"Luva de Correr Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":59,"ext":[[-29.45,23.09],[-19.2,23.1],[-18.95,23.05],[-16.45,20.55],[-16.2,20.5],[16.3,20.5],[17.55,21.11],[19.05,23.1],[29.3,23.1]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":12.8},{"id":1,"sinal":-1,"dn":32,"conector":-12.8}],"min":-29.5,"max":29.5,"dn2":0},"luva_correr-40":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":40,"codigo":"22172263","descricao":"Luva de Correr Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"L":75,"ext":[[-37.45,29.65],[-23.2,29.65],[-19.45,26],[19.3,26],[21.05,26.91],[23.05,29.58],[23.3,29.64],[37.3,29.65]],"bocas":[{"id":1,"sinal":-1,"dn":40,"conector":-16},{"id":2,"sinal":1,"dn":40,"conector":16}],"min":-37.5,"max":37.5,"dn2":0},"luva_correr-50":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":50,"codigo":"22172301","descricao":"Luva de Correr Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"L":83,"ext":[[-41.45,33.25],[-26.45,33.2],[-22.45,29.25],[22.3,29.25],[24.3,30.26],[26.55,33.25],[41.3,33.25]],"bocas":[{"id":2,"sinal":1,"dn":50,"conector":20},{"id":1,"sinal":-1,"dn":50,"conector":-20}],"min":-41.5,"max":41.5,"dn2":0},"luva_correr-60":{"fam":"AF_Soldavel_Luva de Correr","forma":"reta","dn":60,"codigo":"22172352","descricao":"Luva de Correr Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"L":94.5,"ext":[[-47.2,40.05],[-31.7,40.05],[-27.2,35.65],[27.05,35.65],[29.3,36.71],[31.55,39.9],[31.8,40.04],[47.05,40.05]],"bocas":[{"id":2,"sinal":1,"dn":60,"conector":24},{"id":1,"sinal":-1,"dn":60,"conector":-24}],"min":-47.25,"max":47.25,"dn2":0},"luva_bucha-20":{"fam":"AF_Soldavel_Luva com Bucha de Latao","forma":"reta","dn":20,"codigo":"35247785","descricao":"Luva Soldável e com Bucha de Latão 20 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":36,"ext":[[-17.95,15.6],[0.3,15.6],[0.55,15.55],[3.8,12.4],[12.55,12.4],[14.55,14.24],[17.8,14.24]],"bocas":[{"id":1,"sinal":-1,"dn":20,"conector":-4},{"id":2,"sinal":1,"dn":20,"conector":4}],"min":-18,"max":18,"dn2":0},"luva_bucha-25":{"fam":"AF_Soldavel_Luva com Bucha de Latao","forma":"reta","dn":25,"codigo":"35267824","descricao":"Luva Soldável e com Bucha de Latão 25 x 1/2'', PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":40.2,"ext":[[-20.05,18.5],[-1.3,18.5],[2.2,15.1],[14.2,15.1],[14.45,15.2],[16.2,16.95],[19.95,16.95]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":-1.2},{"id":2,"sinal":1,"dn":20,"conector":2.7}],"min":-20.1,"max":20.1,"dn2":0},"luva_bucha-32":{"fam":"AF_Soldavel_Luva com Bucha de Latao","forma":"reta","dn":32,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":47.6,"ext":[[-23.75,18.89],[23.75,18.89]],"bocas":[{"id":1,"sinal":-1,"dn":32,"conector":-0.77},{"id":2,"sinal":1,"dn":20,"conector":4.16}],"min":-23.8,"max":23.8,"dn2":0},"cap-20":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":20,"codigo":"22080202","descricao":"Cap Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":16,"ext":[[-7.95,14.25],[-4.45,14.2],[-2.7,12.5],[-2.45,12.4],[5.3,12.4],[5.55,12.24],[7.05,7.42],[7.3,6.44],[7.55,4.55]],"bocas":[{"id":1,"sinal":-1,"dn":20,"conector":5.5}],"min":-8,"max":8,"dn2":0},"cap-25":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":25,"codigo":"22080253","descricao":"Cap Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":18.5,"ext":[[-9.2,17],[-5.2,16.95],[-3.45,15.2],[-3.2,15.1],[6.3,15.1],[6.55,14.82],[8.3,8.61],[8.55,7.35],[8.8,4.95]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":6.47}],"min":-9.25,"max":9.25,"dn2":0},"cap-32":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":32,"codigo":"22080326","descricao":"Cap Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":22,"ext":[[-10.95,21.5],[-5.45,21.5],[-5.2,21.36],[-3.45,18.97],[-3.2,18.9],[7.8,18.9],[9.55,12.2],[10.05,10.02],[10.3,8.27],[10.55,5.46]],"bocas":[{"id":1,"sinal":-1,"dn":32,"conector":7.8}],"min":-11,"max":11,"dn2":0},"cap-40":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":40,"codigo":"22080407","descricao":"Cap Soldável 40mm, PVC Marrom, Água Fria - TIGRE","furo":17.6,"L":26,"ext":[[-12.95,26],[-6.2,26],[-5.95,25.78],[-4.2,23.25],[10.05,23.25],[10.3,22.3],[12.05,13.04],[12.3,11],[12.55,8.53],[12.8,3.35]],"bocas":[{"id":1,"sinal":-1,"dn":40,"conector":10.12}],"min":-13,"max":13,"dn2":0},"cap-50":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":50,"codigo":"22080504","descricao":"Cap Soldável 50mm, PVC Marrom, Água Fria - TIGRE","furo":22,"L":31,"ext":[[-15.45,31.5],[-7.45,31.43],[-5.7,28.76],[-5.45,28.6],[10.05,28.6],[10.3,28.12],[12.8,20.5],[14.05,15.09],[14.3,13.82],[14.55,12.31],[14.8,10.14],[15.3,2.9]],"bocas":[{"id":1,"sinal":-1,"dn":50,"conector":10.14}],"min":-15.5,"max":15.5,"dn2":0},"cap-60":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":60,"codigo":"22080601","descricao":"Cap Soldável 60mm, PVC Marrom, Água Fria - TIGRE","furo":26.7,"L":36,"ext":[[-17.95,38.01],[-8.2,38.01],[-6.45,34.59],[-6.2,34.3],[12.8,34.22],[15.05,25.94],[15.55,23.65],[16.55,18.23],[17.05,14.89],[17.3,11.7],[17.8,3.34]],"bocas":[{"id":1,"sinal":-1,"dn":60,"conector":12.78}],"min":-18,"max":18,"dn2":0},"cap-75":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":75,"codigo":"22080750","descricao":"Cap Soldável 75mm, PVC Marrom, Água Fria - TIGRE","furo":33.3,"L":43.5,"ext":[[-21.7,47.5],[-9.7,47.5],[-7.7,42.8],[15.8,42.75],[18.55,31.46],[18.8,30.29],[19.3,27.28],[19.8,24.56],[20.3,21.41],[20.55,19.45],[20.8,16.85],[21.3,12.03],[21.55,5.01]],"bocas":[{"id":1,"sinal":-1,"dn":75,"conector":15.79}],"min":-21.75,"max":21.75,"dn2":0},"cap-85":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":85,"codigo":"22080857","descricao":"Cap Soldável 85mm, PVC Marrom, Água Fria - TIGRE","furo":37.8,"L":48.5,"ext":[[-24.2,52.2],[-11.95,52.2],[-9.95,50.1],[14.3,50.01],[19.05,36.48],[19.55,34.77],[20.3,31.44],[21.8,25.36],[22.55,21.01],[22.8,19.29],[23.05,16.56],[24.05,2.76]],"bocas":[{"id":1,"sinal":-1,"dn":85,"conector":14.27}],"min":-24.25,"max":24.25,"dn2":0},"cap-110":{"fam":"AF_Soldavel_Cap","forma":"reta","dn":110,"codigo":"22081039","descricao":"Cap Soldável 110mm, PVC Marrom, Água Fria - TIGRE","furo":48.9,"L":58.8,"ext":[[-29.35,67.45],[-15.85,67.45],[-15.6,67.23],[-13.85,64.65],[15.9,64.62],[22.15,47.71],[23.15,44.42],[24.4,39.22],[25.9,33.47],[26.4,30.98],[26.65,29.41],[27.4,25.48],[27.65,23.12],[27.9,20.17],[29.15,3.36]],"bocas":[{"id":1,"sinal":-1,"dn":110,"conector":15.89}],"min":-29.4,"max":29.4,"dn2":0},"adaptador-20":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":20,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":49.66,"ext":[[-24.78,20.59],[-0.03,20.59],[0.22,16],[24.72,16]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":24.83},{"id":1,"sinal":-1,"dn":20,"conector":0.19}],"min":-24.83,"max":24.83,"dn2":0},"adaptador-25":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":25,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":49.66,"ext":[[-24.78,20.59],[-0.03,20.59],[0.22,16],[24.72,16]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":0.19},{"id":2,"sinal":1,"dn":32,"conector":24.83}],"min":-24.83,"max":24.83,"dn2":0},"adaptador-32":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":32,"codigo":"22000322","descricao":"Adaptador Soldável Curto com Bolsa e Rosca para Registro 32 x 1'', PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":50.7,"ext":[[-25.3,21],[-20.3,20.93],[-18.8,19.17],[-18.05,18.89],[-8.8,18.61],[-0.8,18.9],[1.45,16.88],[2.95,16],[25.2,15.99]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":25.35},{"id":1,"sinal":-1,"dn":32,"conector":-0.73}],"min":-25.35,"max":25.35,"dn2":0},"adaptador-40":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":40,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":56.54,"ext":[[-28.22,25.16],[-0.72,25.16],[-0.47,16],[28.03,16]],"bocas":[{"id":1,"sinal":-1,"dn":40,"conector":-0.59},{"id":2,"sinal":1,"dn":32,"conector":28.27}],"min":-28.27,"max":28.27,"dn2":0},"adaptador-50":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":50,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":65.15,"ext":[[-32.53,30.86],[-1.78,30.86],[-1.53,16],[32.47,16]],"bocas":[{"id":1,"sinal":-1,"dn":50,"conector":-1.58},{"id":2,"sinal":1,"dn":32,"conector":32.57}],"min":-32.58,"max":32.58,"dn2":0},"adaptador-60":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":60,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":73.75,"ext":[[-36.83,36.56],[-2.58,36.56],[-2.33,16],[36.67,16]],"bocas":[{"id":1,"sinal":-1,"dn":60,"conector":-2.55},{"id":2,"sinal":1,"dn":32,"conector":36.88}],"min":-36.87,"max":36.88,"dn2":0},"adaptador-75":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":75,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":86.65,"ext":[[-43.28,45.12],[-4.03,45.12],[-3.78,16],[43.22,16]],"bocas":[{"id":1,"sinal":-1,"dn":75,"conector":-4.02},{"id":2,"sinal":1,"dn":32,"conector":43.33}],"min":-43.32,"max":43.33,"dn2":0},"adaptador-85":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":85,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":95.25,"ext":[[-47.57,50.82],[-5.08,50.82],[-4.83,16],[47.43,16]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":47.63},{"id":1,"sinal":-1,"dn":85,"conector":-5.01}],"min":-47.62,"max":47.63,"dn2":0},"adaptador-110":{"fam":"AF_Soldavel_Adaptador Curto com Bolsa e Rosca","forma":"reta","dn":110,"codigo":null,"descricao":"Produto Inexistente","furo":null,"L":116.75,"ext":[[-58.32,65.08],[-7.58,65.09],[-7.33,16],[58.18,16]],"bocas":[{"id":2,"sinal":1,"dn":32,"conector":58.38},{"id":1,"sinal":-1,"dn":110,"conector":-7.45}],"min":-58.37,"max":58.38,"dn2":0},"bucha-32x25":{"fam":"AF_Soldavel_Bucha de Reducao Curta","forma":"reta","dn":32,"codigo":null,"descricao":null,"furo":13.9,"L":22,"ext":[[-10.95,16],[10.8,16]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":9.5},{"id":2,"sinal":1,"dn":32,"conector":11}],"min":-11,"max":11,"dn2":25},"bucha_longa-32x20":{"fam":"AF_Soldavel_Bucha de Reducao Longa","forma":"reta","dn":32,"codigo":null,"descricao":null,"furo":13.9,"L":44,"ext":[[-21.95,16.2],[0.05,16.18],[6.05,12.43],[6.3,12.4],[16.55,12.4],[18.55,14.3],[21.8,14.3]],"bocas":[{"id":2,"sinal":1,"dn":20,"conector":6.1},{"id":1,"sinal":-1,"dn":32,"conector":-22}],"min":-22,"max":22,"dn2":20},"luva_reducao-25x20":{"fam":"AF_Soldavel_Luva de Reducao","forma":"reta","dn":25,"codigo":null,"descricao":null,"furo":10.8,"L":40,"ext":[[-19.95,17],[-15.95,16.95],[-14.2,15.2],[-13.95,15.1],[-1.2,15.1],[1.55,12.4],[14.55,12.4],[16.55,14.25],[19.8,14.25]],"bocas":[{"id":1,"sinal":-1,"dn":25,"conector":-4.9},{"id":2,"sinal":1,"dn":20,"conector":7.6}],"min":-20,"max":20,"dn2":20},"curva_transposicao-20":{"fam":"AF_Soldavel_Curva de Transposicao","forma":"transposicao","dn":20,"codigo":"22123017","descricao":"Curva de Transposição Soldável 20mm, PVC Marrom, Água Fria - TIGRE","furo":8.5,"L":136.2,"conector":51.7,"rBolsa":11,"rTubo":10,"crista":18.13,"lado":[0,0,-1],"raio":25,"B":40.7,"dn2":0},"curva_transposicao-25":{"fam":"AF_Soldavel_Curva de Transposicao","forma":"transposicao","dn":25,"codigo":"22123050","descricao":"Curva de Transposição Soldável 25mm, PVC Marrom, Água Fria - TIGRE","furo":10.8,"L":168,"conector":65.1,"rBolsa":13.5,"rTubo":12.5,"crista":24.84,"lado":[0,0,-1],"raio":25,"B":51.6,"dn2":0},"curva_transposicao-32":{"fam":"AF_Soldavel_Curva de Transposicao","forma":"transposicao","dn":32,"codigo":"22123106","descricao":"Curva de Transposição Soldável 32mm, PVC Marrom, Água Fria - TIGRE","furo":13.9,"L":210.9,"conector":82.85,"rBolsa":17,"rTubo":16,"crista":27.6,"lado":[0,0.05,-1],"raio":25,"B":65.45,"dn2":0}};
var Ka = {"joelho90":{"realismo":"ok","dns":{"20":[0.976,0.991,0.994],"25":[0.999,0.993,0.996],"32":[0.998,0.987,0.99],"40":[0.999,0.991,0.993],"50":[0.998,0.993,0.995],"60":[0.998,0.99,0.993],"75":[0.998,0.992,0.994],"85":[0.998,0.993,0.995],"110":[0.997,0.988,0.993]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.929,"amanco":0.945,"dn":"25"}},"joelho45":{"realismo":"foto","dns":{},"icone":"foto","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/joelho45.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 18","motivo":"sem gabarito do fabricante para medir (a família só existe a 90° ou em outro DN)","iouFoto":{"tigre":0.941,"amanco":0.941,"dn":"25"}},"curva90":{"realismo":"foto","dns":{"20":[0.927,0.998,0.998],"25":[0.972,1,0.999],"32":[0.97,0.999,0.999],"40":[0.983,0.999,0.999],"50":[0.993,0.985,0.988],"60":[0.976,0.999,0.999],"75":[0.979,0.999,0.997],"85":[0.981,0.999,0.998],"110":[0.994,0.988,0.988]},"icone":"render","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/curva90.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 16","motivo":"silhueta abaixo de 0,97 — pior: DN 20 (topo 0.927, frente 0.998, iso 0.998)","iouFoto":{"tigre":0.905,"amanco":0.871,"dn":"25"}},"curva45":{"realismo":"foto","dns":{},"icone":"foto","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/curva45.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 15","motivo":"sem gabarito do fabricante para medir (a família só existe a 90° ou em outro DN)","iouFoto":{"tigre":0.824,"amanco":0.547,"dn":"25"}},"joelho90_reducao":{"realismo":"ok","dns":{"25x20":[0.972,0.984,0.975],"32x20":[0.999,0.99,0.999]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.914,"amanco":0.947,"dn":"25x20"}},"joelho_rosca":{"realismo":"foto","dns":{"20":[0.967,0.99,0.993],"25":[0.99,0.994,0.982],"32":[0.998,0.99,0.995]},"icone":"render","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/joelho_rosca.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 20","motivo":"silhueta abaixo de 0,97 — pior: DN 20 (topo 0.967, frente 0.99, iso 0.993)","iouFoto":{"tigre":0.905,"amanco":0.902,"dn":"25"}},"curva_transposicao":{"realismo":"foto","dns":{"20":[0.94,0.998,0.989],"25":[0.892,0.997,0.973],"32":[0.957,0.985,0.977]},"icone":"foto","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/curva_transposicao.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 17","motivo":"silhueta abaixo de 0,97 — pior: DN 25 (topo 0.892, frente 0.997, iso 0.973)","iouFoto":{"tigre":0.897,"amanco":0.915,"dn":"25"}},"luva":{"realismo":"ok","dns":{"20":[1,0.986,0.993],"25":[1,0.998,0.994],"32":[1,0.997,0.993],"40":[1,0.99,0.992],"50":[1,0.996,0.992],"60":[1,0.994,0.992],"75":[1,0.993,0.991],"85":[1,0.996,0.994],"110":[1,0.991,0.994]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.939,"amanco":0.95,"dn":"25"}},"luva_correr":{"realismo":"ok","dns":{"20":[1,0.986,0.993],"25":[1,0.989,0.993],"32":[1,0.987,0.992],"40":[1,0.994,0.991],"50":[1,0.988,0.991],"60":[1,0.995,0.991]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":null,"amanco":0.923,"dn":"25"}},"luva_reducao":{"realismo":"ok","dns":{"25x20":[1,1,1]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.933,"amanco":0.915,"dn":"25x20"}},"luva_rosca":{"realismo":"ok","dns":{"20":[1,0.99,0.991],"25":[1,0.991,0.991],"32":[1,0.971,0.997],"40":[1,0.973,0.995],"50":[1,0.974,0.994]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.909,"amanco":0.957,"dn":"25"}},"uniao":{"realismo":"ok","dns":{"20":[0.993,0.97,0.991],"25":[0.995,0.978,0.993],"32":[0.998,0.976,0.994],"40":[0.997,0.981,0.994],"50":[0.998,0.983,0.994],"60":[0.999,0.986,0.994],"75":[0.996,0.991,0.994],"85":[0.997,0.989,0.994],"110":[0.998,0.987,0.994]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.957,"amanco":0.947,"dn":"25"}},"cruzeta":{"realismo":"foto","dns":{"25":[0.999,0.992,0.996]},"icone":"foto","dnIcone":25,"iouFoto":{"tigre":0.937,"amanco":null,"dn":"25"},"motivo":"visivelmente diferente da FOTO do catálogo nos prints lado a lado (a família do escritório é mais simples que o produto)","foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/cruzeta__tigre.png","origemFoto":"Tigre — Catalogo Geral Predial 2025, pág. 7"},"te":{"realismo":"ok","dns":{"25":[1,0.997,0.997]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.938,"amanco":0.97,"dn":"25"}},"te_reducao":{"realismo":"ok","dns":{"32x25":[1,0.999,0.996],"40x25":[1,0.997,0.995],"50x25":[0.999,0.998,0.996],"60x25":[1,0.998,0.994],"75x25":[1,0.995,0.996],"85x25":[1,0.995,0.996],"110x25":[1,0.998,0.997]},"icone":"render","dnIcone":32,"iouFoto":{"tigre":null,"amanco":0.932,"dn":"32x25"}},"te_rosca":{"realismo":"ok","dns":{"20":[1,0.995,0.998],"25":[1,0.996,0.998],"32":[1,0.996,0.997]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.911,"amanco":0.933,"dn":"25"}},"cap":{"realismo":"ok","dns":{"20":[0.998,0.978,0.994],"25":[0.999,0.978,0.994],"32":[0.999,0.978,0.992],"40":[1,0.976,0.991],"50":[1,0.979,0.991],"60":[1,0.977,0.99],"75":[1,0.979,0.989],"85":[1,0.977,0.989],"110":[1,0.979,0.989]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.956,"amanco":0.941,"dn":"25"}},"adaptador":{"realismo":"foto","dns":{"20":[0.951,0.944,0.991],"25":[0.951,0.944,0.991],"32":[0.99,0.994,0.985]},"icone":"foto","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/adaptador.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 10","motivo":"silhueta abaixo de 0,97 — pior: DN 20 (topo 0.951, frente 0.944, iso 0.991)","iouFoto":{"tigre":null,"amanco":0.931,"dn":"25"}},"adaptador_caixa":{"realismo":"foto","dns":{},"icone":"foto","dnIcone":20,"foto":"RA-Build/hidro-familias-real/fotos/af_soldavel_marrom/adaptador_caixa.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 9","motivo":"sem gabarito do fabricante para medir (a família só existe a 90° ou em outro DN)","iouFoto":{"tigre":null,"amanco":0.923,"dn":"20"}},"bucha":{"realismo":"ok","dns":{"32x25":[1,1,0.999]},"icone":"render","dnIcone":32,"iouFoto":{"tigre":0.961,"amanco":0.98,"dn":"32x25"}},"bucha_longa":{"realismo":"ok","dns":{"32x20":[1,1,1]},"icone":"render","dnIcone":32,"iouFoto":{"tigre":0.877,"amanco":0.951,"dn":"32x20"}},"joelho_bucha":{"realismo":"foto","dns":{"20":[0.965,0.986,0.993],"25":[0.993,0.991,0.987],"32":[0.998,0.988,0.996]},"icone":"render","dnIcone":25,"foto":"RA-Build/hidro-familias-real/fotos/af_azul_bucha_latao/joelho_bucha.png","origemFoto":"Amanco Wavin — FT Agua Fria Soldavel (FTC000001, rev. Out/2025), pág. 20","motivo":"silhueta abaixo de 0,97 — pior: DN 20 (topo 0.965, frente 0.986, iso 0.993)","iouFoto":{"tigre":0.922,"amanco":0.892,"dn":"25"}},"luva_bucha":{"realismo":"ok","dns":{"20":[1,0.988,0.991],"25":[1,0.99,0.991],"32":[1,0.981,0.997]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.926,"amanco":0.942,"dn":"25"}},"te_bucha":{"realismo":"ok","dns":{"20":[0.999,0.993,0.991],"25":[1,0.994,0.998],"32":[0.998,0.997,0.997]},"icone":"render","dnIcone":25,"iouFoto":{"tigre":0.931,"amanco":0.95,"dn":"25"}}};
function La(Sa) { return Ka[Sa] || { realismo: "foto", motivo: "sem medida na bancada" }; }
var Ma = { mat: {} };
function Na(Sa, Ta) {
var Ua = Ta.texto, Va = !!Ta.relevo, Wa = Ta.papel === "azul" ? "azul" : "corpo", Xa = Ua + "|" + (Va ? "r" + Wa : "t"), Ya = Ma.mat[Xa];
if (Ya) return Ya;
var Za = document.createElement("canvas"); Za.width = 1024; Za.height = 128; var _a = Za.getContext("2d");
_a.clearRect(0, 0, 1024, 128); _a.fillStyle = Va ? "rgb(184,184,184)" : "rgba(38,22,10,0.6)"; _a.font = "bold 84px Arial, Helvetica, sans-serif"; var $a = Math.min(84, Math.floor(84 * 990 / Math.max(1, _a.measureText(Ua).width))); _a.font = "bold " + $a + "px Arial, Helvetica, sans-serif"; _a.textAlign = "center"; _a.textBaseline = "middle"; _a.fillText(Ua, 512, 68);
var ab = new Sa.CanvasTexture(Za); if (Sa.sRGBEncoding) ab.encoding = Sa.sRGBEncoding; ab.anisotropy = 4;
var bb = (a.HidGeo && a.HidGeo.aparencia ? a.HidGeo.aparencia("pvc_soldavel", "agua_fria", Va ? Wa : undefined).cor : "#6A5442");
Ya = Ma.mat[Xa] = new Sa.MeshStandardMaterial({ map: ab, color: new Sa.Color(bb), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, roughness: 0.6, metalness: 0 });
Ya.userData = Ya.userData || {}; Ya.userData.corBase = bb;
Ya.name = "inst:marcacao";
return Ya;
}
function Oa(Sa, Ta) {
if (!Sa || !Ta || !Ta.decal || typeof document === "undefined") return null;
var Ua = Na(Sa, Ta.decal);
var Va = new Sa.BufferGeometry(), Wa = Ta.malha;
Va.setAttribute("position", new Sa.Float32BufferAttribute(Wa.pos, 3)); Va.setAttribute("normal", new Sa.Float32BufferAttribute(Wa.nrm, 3));
Va.setAttribute("uv", new Sa.Float32BufferAttribute(Wa.uv, 2)); Va.setIndex(Wa.idx);
var Xa = new Sa.Mesh(Va, Ua); Xa.userData.decal = true; Xa.userData.semIfc = true; Xa.renderOrder = 2; Xa.raycast = function () {};
return Xa;
}
function Pa(Sa, Ta, Ua, Va, Wa) {
var Xa = B(Va, Ua), Ya = Math.sqrt(D(Xa, Xa)) / b; if (Ya < 60) return null;
var Za = F(Xa), _a = Math.min(7, Wa * 0.28), $a = Math.max(10, Ya * 0.5 - 4.5 * _a), ab = $a + 9 * _a;
if (ab > Ya - 5) return null;
var bb = Qa(Sa, Ua, Za, $a, ab, Wa / 2, _a, "TIGRE  " + Ta.dn + " mm  NBR 5648  ÁGUA FRIA");
return bb;
}
function Qa(Sa, Ta, Ua, Va, Wa, Xa, Ya, Za) {
var _a = new Sa.Malha(), $a = G(Ua), ab = E(Ua, $a), bb = 4, cb = Ya / Math.max(1, Xa), db = [];
_a.abrir();
for (var eb = 0; eb <= bb; eb++) for (var fb = 0; fb <= 1; fb++) {
var gb = Math.PI / 2 - cb / 2 + cb * eb / bb, hb = A(C($a, Math.cos(gb)), C(ab, Math.sin(gb))), ib = fb ? Wa : Va;
_a.v(A(A(Ta, C(Ua, ib * b)), C(hb, (Xa + 0.05) * b)), hb); db.push(fb, 1 - eb / bb);
}
for (var jb = 0; jb < bb; jb++) { var kb = jb * 2, lb = (jb + 1) * 2; _a.t(kb, lb, kb + 1); _a.t(lb, lb + 1, kb + 1); }
_a.fechar(); _a.uv = db;
return { papel: "marcacao", malha: _a, decal: { texto: Za } };
}
var Ra = { VERSAO: 2, _comPerfil: ta, malhaDecal: Oa, materialDecal: Na, marcaTubo: Pa, COTAS: c, REALISMO: Ka, realismo: La, TIGRE: Ja, medidaTigre: X, pontoAgua: sa, FAB: e, BSP: g, rosca: i, bocaDe: l, conexao: V, simples: Ia, FONTE_FICHA: d, FONTE_FAB: f };
a.HidGeoRealAgua = Ra;
if (typeof module !== "undefined" && module.exports) module.exports = Ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
