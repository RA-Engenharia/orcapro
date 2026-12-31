/*RA:4bc5b01aa4cfdaca29fc502a61d4d41e:8d328847763ae341639922e0e6b189b1*/
(function (a) {
"use strict";
function b(Va, Wa) {
if (a[Va]) return a[Va];
if (typeof require === "function") { try { return require("./" + Wa); } catch (Xa) { return null; } }
return null;
}
var c = b("Mob", "mobgeo.js");
var d = b("FamiliasAndaimeMDados", "familiasandaimemdados.js");
var e = b("FamiliasAndaime", "familiasandaime.js");
var f = e && e._prim ? e._prim : {};
var g = f.Kit, h = f.caixa, i = f.cilindro, j = f.tuboOco, k = f.setor, l = f.prismaConvexo, m = f.porca, n = f.varrer,
o = f.densificar, p = f.torno, q = f.linhaFina, r = f.octaedro, s = f.nivelDe, t = f.segs, u = f.circ, v = f.ret, w = f.tri;
var x = Math.PI / 180, y = Math.PI * 2, z = 0.001, A = f.LIN_R || 0.0025;
function B(Va, Wa) { return typeof Va === "number" && isFinite(Va) ? Va : Wa; }
function C(Va, Wa, Xa) { return Va < Wa ? Wa : (Va > Xa ? Xa : Va); }
var D = {
"aço galvanizado": { cor: 0xaab0b4, rug: 0.45, met: 0.85 },
"aço galvanizado perfurado": { cor: 0xaab0b4, rug: 0.45, met: 0.85 },
"aço zincado bicromatizado": { cor: 0xc9a227, rug: 0.38, met: 0.85, cc: 0.3, ccr: 0.2 },
"equipamento vermelho": { cor: 0xc0393b, rug: 0.4, met: 0 },
"alumínio do alçapão": { cor: 0xaeaeae, rug: 0.4, met: 0.85 },
"borracha": { cor: 0x1a1a1a, rug: 0.9, met: 0 }
};
var E = { GALV: "aço galvanizado", PERF: "aço galvanizado perfurado", BICROM: "aço zincado bicromatizado", VERM: "equipamento vermelho", ALU: "alumínio do alçapão", BORRACHA: "borracha" };
var F = "ra-andaime-m-";
var G = F + "poste", H = F + "travessa", I = F + "travessa-u", J = F + "diagonal", K = F + "piso", L = F + "alcapao", M = F + "rodape", N = F + "peca-base",
O = F + "base-regulavel", P = F + "gancho-ancoragem", Q = F + "pino-trava", R = F + "estribo-no", S = F + "pinca-chaveta";
function T(Va, Wa) {
var Xa = d && d.pecas && d.pecas[Va], Ya = Xa && Xa.cotas && Xa.cotas[Wa];
if (!Ya) throw new Error("a cota \"" + Wa + "\" de " + Va + " não existe em js/familiasandaimemdados.js — rode node tools/gerar-familiasandaimem-dados.js");
return Ya.v;
}
function U(Va, Wa) { return T(Va, Wa) * z; }
function V(Va, Wa) {
return String(T(Va, Wa)).split(";").map(function (Xa) { return parseFloat(String(Xa).replace(",", ".")); }).filter(function (Xa) { return isFinite(Xa); });
}
function W() { return U(G, "diametroExterno") / 2; }
function X() { return -(W() + U(K, "espessuraDaChapa")); }
function Y() { return (U(G, "roseta_furoGrandeRaioInterno") + U(G, "roseta_furoGrandeRaioExterno")) / 2; }
function Z(Va, Wa, Xa, Ya, Za) {
return [[Va + Za, Xa], [Wa - Za, Xa], [Wa, Xa + Za], [Wa, Ya - Za], [Wa - Za, Ya], [Va + Za, Ya], [Va, Ya - Za], [Va, Xa + Za]];
}
function _(Va, Wa, Xa) {
var Ya = [], Za = Va.length, _a;
for (_a = 0; _a < Za; _a++) {
var $a = Va[_a], ab = Va[(_a + 1) % Za], bb = Xa ? Wa - $a[0] : $a[0] - Wa, cb = Xa ? Wa - ab[0] : ab[0] - Wa;
if (bb >= 0) Ya.push($a);
if ((bb > 0 && cb < 0) || (bb < 0 && cb > 0)) { var db = bb / (bb - cb); Ya.push([$a[0] + (ab[0] - $a[0]) * db, $a[1] + (ab[1] - $a[1]) * db]); }
}
return Ya;
}
function $(Va, Wa, Xa, Ya, Za, _a, $a, ab) {
if (_a - Za <= 1e-6) return;
Va.com([Za, $a, 0], [["z", -90]], function () { Va.add(Wa, j(Xa, Ya, _a - Za, ab, 0)); });
}
function aa(Va, Wa, Xa, Ya, Za, _a) {
var $a;
for ($a = 0; $a + 1 < Xa.length; $a++) {
var ab = Xa[$a], bb = Xa[$a + 1], cb = bb[0] - ab[0], db = bb[1] - ab[1], eb = Math.sqrt(cb * cb + db * db);
if (eb < 1e-7) continue;
var fb = Math.atan2(-db, cb) / x;
Va.com([0, ab[1], ab[0]], [["x", fb]], function () { Va.add(Wa, h(Za, -Ya / 2, -Ya / 2, _a - Za, Ya, eb + Ya)); });
}
}
function ba(Va, Wa, Xa, Ya, Za, _a, $a) {
var ab = [], bb = [], cb = $a / 1.2, db = Math.max(Xa, _a - $a - cb), eb = Math.min(Xa + Ya, _a + $a + cb), fb = [Xa], gb, hb, ib;
for (gb = db; gb < eb - 1e-9; gb += cb) if (gb > Xa + 1e-9) fb.push(gb);
if (eb < Xa + Ya - 1e-9) fb.push(eb);
fb.push(Xa + Ya);
fb = fb.filter(function (jb, kb) { return kb === 0 || jb > fb[kb - 1] + 1e-9; });
[[Va, 1], [Wa, -1]].forEach(function (jb) {
var kb = jb[0], lb = jb[1], mb = {};
function nb(Ab, Bb) {
var Cb = Ab * Za + (Bb % Za);
if (mb[Cb] == null) { mb[Cb] = ab.length / 3; var Db = y * (Bb % Za) / Za; ab.push(Math.cos(Db) * kb, fb[Ab], Math.sin(Db) * kb); }
return mb[Cb];
}
for (hb = 0; hb + 1 < fb.length; hb++) {
var ob = fb[hb], pb = fb[hb + 1], qb = (ob + pb) / 2;
for (ib = 0; ib < Za; ib++) {
var rb = y * ib / Za, sb = y * (ib + 1) / Za, tb = (rb + sb) / 2, ub = Math.min(Math.abs(tb), Math.abs(tb - Math.PI), Math.abs(tb - y));
if (Math.sqrt(kb * ub * kb * ub + (qb - _a) * (qb - _a)) < $a) continue;
var vb = [Math.cos(tb) * lb, 0, Math.sin(tb) * lb], wb = nb(hb, ib), xb = nb(hb, ib + 1), yb = nb(hb + 1, ib + 1), zb = nb(hb + 1, ib);
w(ab, bb, wb, xb, yb, vb); w(ab, bb, wb, yb, zb, vb);
}
}
});
[[Xa, -1], [Xa + Ya, 1]].forEach(function (jb) {
for (ib = 0; ib < Za; ib++) {
var kb = y * ib / Za, lb = y * (ib + 1) / Za, mb = ab.length / 3;
ab.push(Math.cos(kb) * Va, jb[0], Math.sin(kb) * Va, Math.cos(lb) * Va, jb[0], Math.sin(lb) * Va, Math.cos(lb) * Wa, jb[0], Math.sin(lb) * Wa, Math.cos(kb) * Wa, jb[0], Math.sin(kb) * Wa);
w(ab, bb, mb, mb + 1, mb + 2, [0, jb[1], 0]); w(ab, bb, mb, mb + 2, mb + 3, [0, jb[1], 0]);
}
});
return { v: ab, f: bb };
}
var ca = null;
function da() {
if (ca) return ca;
var Va = U(G, "roseta_furoCentral") / 2, Wa = U(G, "roseta_diametroExterno") / 2, Xa = U(G, "roseta_espessura"), Ya = Xa / 2;
var Za = U(G, "roseta_furoGrandeRaioInterno"), _a = U(G, "roseta_furoGrandeRaioExterno"), $a = Y();
var ab = Math.asin(U(G, "roseta_furoPequenoLarguraTangencial") / 2 / $a) / x, bb = Math.asin(U(G, "roseta_furoGrandeCorda") / 2 / $a) / x, cb = 15;
var db = [ab], eb = [], fb;
function gb(xb, yb, zb) { var Ab = Math.max(1, Math.ceil((yb - xb) / cb - 1e-9)), Bb; for (Bb = 0; Bb < Ab; Bb++) { eb.push(zb); db.push(xb + (yb - xb) * (Bb + 1) / Ab); } }
for (fb = 0; fb < 8; fb++) {
var hb = fb % 2 === 0 ? ab : bb, ib = 45 * fb, jb = (fb + 1) % 8, kb = jb % 2 === 0 ? ab : bb, lb = fb === 7 ? 360 : 45 * jb;
gb(ib + hb, lb - kb, "s"); gb(lb - kb, lb + kb, "h");
}
var mb = [], nb = [], ob = eb.length;
function pb(xb, yb, zb) { return [Math.cos(yb * x) * xb, zb, Math.sin(yb * x) * xb]; }
function qb(xb, yb) { var zb = mb.length / 3; xb.forEach(function (Ab) { mb.push(Ab[0], Ab[1], Ab[2]); }); w(mb, nb, zb, zb + 1, zb + 2, yb); w(mb, nb, zb, zb + 2, zb + 3, yb); }
for (fb = 0; fb < ob; fb++) {
var rb = db[fb], sb = db[fb + 1], tb = (rb + sb) / 2 * x, ub = eb[fb] === "s", vb = [Math.cos(tb), 0, Math.sin(tb)], wb = [-vb[0], 0, -vb[2]];
[[Ya, 1], [-Ya, -1]].forEach(function (xb) {
var yb = [0, xb[1], 0];
qb([pb(Va, rb, xb[0]), pb(Za, rb, xb[0]), pb(Za, sb, xb[0]), pb(Va, sb, xb[0])], yb);
qb([pb(_a, rb, xb[0]), pb(Wa, rb, xb[0]), pb(Wa, sb, xb[0]), pb(_a, sb, xb[0])], yb);
if (ub) qb([pb(Za, rb, xb[0]), pb(_a, rb, xb[0]), pb(_a, sb, xb[0]), pb(Za, sb, xb[0])], yb);
});
qb([pb(Wa, rb, -Ya), pb(Wa, sb, -Ya), pb(Wa, sb, Ya), pb(Wa, rb, Ya)], vb);
qb([pb(Va, rb, -Ya), pb(Va, sb, -Ya), pb(Va, sb, Ya), pb(Va, rb, Ya)], wb);
if (!ub) {
qb([pb(Za, rb, -Ya), pb(Za, sb, -Ya), pb(Za, sb, Ya), pb(Za, rb, Ya)], vb);
qb([pb(_a, rb, -Ya), pb(_a, sb, -Ya), pb(_a, sb, Ya), pb(_a, rb, Ya)], wb);
if (fb === 0 || eb[fb - 1] !== "h") qb([pb(Za, rb, -Ya), pb(_a, rb, -Ya), pb(_a, rb, Ya), pb(Za, rb, Ya)], [-Math.sin(rb * x), 0, Math.cos(rb * x)]);
if (fb === ob - 1 || eb[fb + 1] !== "h") qb([pb(Za, sb, -Ya), pb(_a, sb, -Ya), pb(_a, sb, Ya), pb(Za, sb, Ya)], [Math.sin(sb * x), 0, -Math.cos(sb * x)]);
}
}
ca = { v: mb, f: nb };
return ca;
}
function ea(Va, Wa, Xa) {
var Ya = U(G, "roseta_diametroExterno") / 2, Za = U(G, "roseta_espessura"), _a = W(), $a = U(G, "roseta_filete");
if (Wa === "alto") {
Va.add(Xa, da());
Va.add(Xa, i(_a, $a, 8, _a + $a, -Za / 2 - $a));
Va.add(Xa, i(_a + $a, $a, 8, _a, Za / 2));
} else Va.add(Xa, i(Ya, Za, 14, Ya, -Za / 2));
}
function fa(Va, Wa, Xa, Ya) {
var Za = R, _a = U(Za, "posteDiametro") / 2, $a = U(Za, "lacoProjecaoAlemDoTubo"), ab = U(Za, "lacoLargura"), bb = U(Za, "lacoAlturaAoLongoDoPoste"), cb = U(Za, "lacoEspessuraDaFaixa");
var db = U(Za, "lacoRasgoLargura"), eb = U(Za, "lacoRasgoAltura"), fb = _a + $a - db * 1.5;
Va.add(Wa, h(_a - 0.001, Xa - bb / 2, -ab / 2, $a + 0.001, cb, ab));
Va.add(Wa, h(_a - 0.001, Xa - bb / 2 + cb, -ab / 2, $a + 0.001, bb - 2 * cb, cb));
Va.add(Wa, h(_a - 0.001, Xa - bb / 2 + cb, ab / 2 - cb, $a + 0.001, bb - 2 * cb, cb));
var gb = Xa + bb / 2 - cb;
if (Ya === "alto") {
Va.add(Wa, h(_a - 0.001, gb, -ab / 2, fb - (_a - 0.001), cb, ab));
Va.add(Wa, h(fb + eb, gb, -ab / 2, _a + $a - fb - eb, cb, ab));
Va.add(Wa, h(fb, gb, -ab / 2, eb, cb, (ab - db) / 2));
Va.add(Wa, h(fb, gb, db / 2, eb, cb, (ab - db) / 2));
} else Va.add(Wa, h(_a - 0.001, gb, -ab / 2, $a + 0.001, cb, ab));
}
function ga(Va, Wa, Xa, Ya) {
[0, 90, 180, 270].forEach(function (Za) { Va.com([0, 0, 0], [["y", Za]], function () { fa(Va, Wa, Xa, Ya); }); });
}
function ha(Va, Wa, Xa, Ya, Za) {
var _a = H, $a = U(_a, "cabecaComprimento"), ab = U(_a, "cabecaLargura"), bb = U(_a, "cabecaAltura"), cb = U(_a, "cabecaFendaParaRosetaAltura"), db = U(_a, "cabecaFendaProfundidade");
var eb = X(), fb = eb - bb / 2, gb = eb + bb / 2, hb = Z(Ya, Ya + $a, Za - ab / 2, Za + ab / 2, ab / 6);
if (Wa === "alto") {
var ib = Ya + db, jb = _(hb, ib, true);
Va.add(Xa, l(jb, -cb / 2 - fb, fb));
Va.add(Xa, l(jb, gb - cb / 2, cb / 2));
Va.add(Xa, l(_(hb, ib, false), bb, fb));
} else Va.add(Xa, l(hb, bb, fb));
return { yt: gb, yb: fb };
}
function ia(Va, Wa, Xa, Ya, Za) {
var _a = H, $a = U(_a, "cunhaComprimento"), ab = U(_a, "cunhaLarguraNoTopo"), bb = U(_a, "cunhaLarguraNaPonta"), cb = U(_a, "cunhaEspessura"), db = ab / 9;
var eb = Za.yt + 0.2 * ($a - (Za.yt - Za.yb)), fb = -eb, gb = $a - eb;
var hb = [[fb, -(ab / 2 - db)], [fb, ab / 2 - db], [fb + db, ab / 2], [gb, bb / 2], [gb, -bb / 2], [fb + db, -ab / 2]];
Va.com([Xa - cb / 2, 0, Ya], [["z", -90]], function () { Va.add(Wa, l(hb, cb, 0)); });
}
function ja(Va, Wa, Xa, Ya, Za, _a, $a, ab, bb, cb) {
Va.com([Xa, Ya, ab], [["x", 90]], function () { Va.add(Wa, k(Za + 0.0003, Za + 0.0003 + _a, bb, cb, $a, Math.max(6, Math.ceil((cb - bb) / 12)), true)); });
}
var ka = {}, la = {}, ma = {};
function na(Va, Wa, Xa, Ya) {
var Za = V(Va, Wa), _a = V(Va, Xa), $a, ab = 0;
for ($a = 0; $a < Za.length; $a++) if (Math.abs(Za[$a] - Ya) < 1) return _a[$a];
for ($a = 1; $a < Za.length; $a++) if (Math.abs(Za[$a] - Ya) < Math.abs(Za[ab] - Ya)) ab = $a;
return _a[ab] * Ya / Za[ab];
}
function oa(Va) { return Va.Linha === "estribo"; }
function pa(Va, Wa) {
var Xa = U(G, "passoRosetas"), Ya = Wa ? U(R, "espacamentoVerticalDosNos") : U(G, "distanciaPrimeiraRosetaAtePontaInferior");
var Za = Wa ? 0 : U(G, "distanciaUltimaRosetaAteOmbroDoEspigao"), _a = [], $a;
for ($a = Ya; $a <= Va - Za + 1e-6; $a += Xa) _a.push($a);
return _a;
}
ka[G] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.5, Wa.Comprimento), Za = Wa.Linha === "estribo", _a = G, $a = Za ? U(R, "posteDiametro") / 2 : W(), ab = $a - U(_a, "parede");
var bb = U(_a, "espigaoDiametroExterno") / 2, cb = U(_a, "espigaoParede"), db = U(_a, "espigaoComprimentoLivre"), eb = U(_a, "soqueteInferiorComprimento"), fb = U(_a, "soqueteInternoDiametro") / 2;
var gb = U(_a, "espigaoFuroPosicao"), hb = U(_a, "espigaoFuroPinoDiametro") / 2, ib = pa(Ya, Za), jb = X(), kb = t(Xa, 24, 12);
if (Xa === "baixo") {
Va.add(E.GALV, q([0, 0, 0], [0, Ya + db, 0], A));
ib.forEach(function (lb) { Va.com([0, lb, 0], [], function () { Va.add(E.GALV, r(0.012)); }); });
return;
}
if (Xa === "alto") {
Va.add(E.GALV, j($a, ab, Ya - eb, kb, eb));
if (Za) { Va.add(E.GALV, j($a, fb, eb, kb, 0)); Va.add(E.GALV, j(bb, bb - cb, db, kb, Ya)); }
else { Va.add(E.GALV, ba($a, fb, 0, eb, 24, gb, hb)); Va.add(E.GALV, ba(bb, bb - cb, Ya, db, 24, Ya + gb, hb)); }
} else { Va.add(E.GALV, i($a, Ya, kb, $a, 0)); Va.add(E.GALV, i(bb, db, kb, bb, Ya)); }
ib.forEach(function (lb) {
if (Za) Va.com([0, lb + jb, 0], [], function () { ga(Va, E.GALV, 0, Xa); });
else Va.com([0, lb, 0], [], function () { ea(Va, Xa, E.GALV); });
});
};
la[G] = function (Va) { var Wa = []; u(Wa, 0, 0, W(), 24); u(Wa, 0, 0, U(G, "roseta_diametroExterno") / 2, 32); return { linhas: Wa }; };
ma[G] = function (Va) { return oa(Va) ? 0 : na(G, "comprimentosCatalogoPEMAX", "pesosCatalogoPEMAX", Va.Comprimento * 1000); };
function qa(Va, Wa, Xa) {
var Ya = R, Za = S, _a = U(Ya, "posteDiametro") / 2, $a = U(Ya, "lacoProjecaoAlemDoTubo"), ab = U(Ya, "lacoAlturaAoLongoDoPoste"), bb = U(Ya, "lacoEspessuraDaFaixa"), cb = U(Ya, "lacoLargura");
var db = Math.min(U(Za, "pincaLargura"), cb - 2 * bb - 0.001), eb = U(Za, "pincaProfundidade"), fb = _a + $a, gb = X(), hb = ab - 2 * bb;
Va.add(Xa, h(fb - eb, gb - hb / 2, -db / 2, eb, hb, db));
Va.add(Xa, h(fb, gb - ab / 2, -(db / 2 + bb), eb, ab, db + 2 * bb));
if (Wa === "alto") {
var ib = U(Za, "chavetaComprimento"), jb = U(Za, "chavetaLargura"), kb = U(Za, "chavetaEspessura"), lb = U(Ya, "lacoRasgoLargura"), mb = U(Ya, "lacoRasgoAltura");
var nb = _a + $a - lb * 1.5 + mb / 2, ob = gb + ab / 2 + 0.2 * ib, pb = ob - ib;
Va.add(Xa, h(nb - kb / 2, pb, -jb / 2, kb, ib, jb));
Va.add(Xa, h(nb - kb * 1.25, pb, -jb * 0.75, kb * 2.5, jb * 1.2, jb * 1.5));
Va.com([fb + eb / 2, gb + ab / 2 - 2 * bb, -(db / 2 + bb) - 0.001], [["x", 90]], function () { Va.add(Xa, i(kb, db + 2 * bb + 0.002, 12, kb, 0)); });
}
return fb + eb;
}
ka[H] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.2, Wa.Comprimento), Za = Wa.Linha === "estribo", _a = H, $a = U(_a, "tuboDiametroExterno") / 2, ab = $a - U(_a, "tuboParede"), bb = X(), cb = W();
if (Xa === "baixo") {
Va.add(E.GALV, q([0, bb, 0], [Ya, bb, 0], A));
[0, Ya].forEach(function (hb) { Va.com([hb, 0, 0], [], function () { Va.add(E.GALV, r(0.012)); }); });
return;
}
var db = t(Xa, 20, 12), eb;
if (Za) {
eb = qa(Va, Xa, E.GALV);
Va.com([Ya, 0, 0], [["y", 180]], function () { qa(Va, Xa, E.GALV); });
} else {
var fb = U(_a, "cabecaComprimento");
eb = cb + fb;
var gb = ha(Va, Xa, E.GALV, cb, 0); ia(Va, E.GALV, Y(), 0, gb);
Va.com([Ya, 0, 0], [["y", 180]], function () { var hb = ha(Va, Xa, E.GALV, cb, 0); ia(Va, E.GALV, Y(), 0, hb); });
}
if (Xa === "alto") $(Va, E.GALV, $a, ab, eb, Ya - eb, bb, db); else Va.com([eb, bb, 0], [["z", -90]], function () { Va.add(E.GALV, i($a, Math.max(0.01, Ya - 2 * eb), db, $a, 0)); });
};
la[H] = function (Va) { var Wa = [], Xa = U(H, "tuboDiametroExterno") / 2; v(Wa, 0, -Xa, Va.Comprimento, Xa); return { linhas: Wa }; };
ma[H] = function (Va) { return oa(Va) ? 0 : na(H, "comprimentosNominaisPEMAX", "pesosCatalogoPEMAX", Va.Comprimento * 1000); };
ka[I] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.3, Wa.Comprimento), Za = I, _a = U(Za, "perfilLargura"), $a = U(Za, "perfilAltura"), ab = U(Za, "perfilParede"), bb = W(), cb = U(H, "cabecaComprimento"), db = X();
if (Xa === "baixo") { Va.add(E.GALV, q([0, db, 0], [Ya, db, 0], A)); return; }
var eb = ab * 3, fb = db - $a / 2, gb = bb + cb;
var hb = [[-_a / 2 + eb, fb + $a - ab / 2], [-_a / 2 + ab / 2, fb + $a - ab / 2], [-_a / 2 + ab / 2, fb + ab / 2], [_a / 2 - ab / 2, fb + ab / 2], [_a / 2 - ab / 2, fb + $a - ab / 2], [_a / 2 - eb, fb + $a - ab / 2]];
aa(Va, E.GALV, hb, ab, gb, Ya - gb);
var ib = ha(Va, Xa, E.GALV, bb, 0); ia(Va, E.GALV, Y(), 0, ib);
Va.com([Ya, 0, 0], [["y", 180]], function () { var jb = ha(Va, Xa, E.GALV, bb, 0); ia(Va, E.GALV, Y(), 0, jb); });
};
la[I] = function (Va) { var Wa = [], Xa = U(I, "perfilLargura") / 2; v(Wa, 0, -Xa, Va.Comprimento, Xa); return { linhas: Wa }; };
ma[I] = function () { return 0; };
function ra(Va, Wa) {
var Xa = U(J, "articulacaoPonto_ex"), Ya = X(), Za = Xa, _a = Ya, $a = Va - Xa, ab = Wa + Ya, bb = $a - Za, cb = ab - _a;
return { ax: Za, ay: _a, bx: $a, by: ab, Ld: Math.sqrt(bb * bb + cb * cb), phi: Math.atan2(cb, bb) / x };
}
ka[J] = function (Va, Wa) {
var Xa = s(Wa), Ya = J, Za = Math.max(0.3, Wa.Vao), _a = Math.max(0.3, Wa.Altura), $a = Wa.Lado < 0 ? -1 : 1, ab = U(Ya, "articulacaoPonto_ex"), bb = U(Ya, "tuboDiametroExterno") / 2, cb = bb - U(Ya, "tuboParede");
var db = U(Ya, "pinoArticulacaoDiametro") / 2, eb = U(Ya, "extremidadeAchatadaComprimento"), fb = U(H, "cabecaLargura"), gb = $a * (W() + fb / 2), hb = X();
var ib = ra(Za, _a), jb = ib.ax, kb = ib.ay, lb = ib.bx, mb = ib.by, nb = ib.Ld, ob = ib.phi;
if (Xa === "baixo") {
Va.add(E.GALV, q([jb, kb, gb], [lb, mb, gb], A));
[[0, 0], [Za, _a]].forEach(function (qb) { Va.com([qb[0], qb[1], 0], [], function () { Va.add(E.GALV, r(0.012)); }); });
return;
}
var pb = null;
pb = ha(Va, Xa, E.GALV, ab - U(H, "cabecaComprimento"), gb); ia(Va, E.GALV, Y(), gb, pb);
Va.com([Za, _a, 0], [["y", 180]], function () { var qb = ha(Va, Xa, E.GALV, ab - U(H, "cabecaComprimento"), -gb); ia(Va, E.GALV, Y(), -gb, qb); });
if (Xa === "alto") [[jb, kb], [lb, mb]].forEach(function (qb) { Va.com([qb[0], qb[1], gb - (fb / 2 + 0.002)], [["x", 90]], function () { Va.add(E.GALV, i(db, fb + 0.004, 14, db, 0)); }); });
Va.com([jb, kb, gb], [["z", ob]], function () {
var qb = eb - 2 * db, rb = 2 * U(Ya, "tuboParede");
if (Xa === "alto") {
$(Va, E.GALV, bb, cb, qb, nb - qb, 0, 20);
Va.add(E.GALV, h(-2 * db, -rb / 2, -bb, eb, rb, 2 * bb));
Va.add(E.GALV, h(nb - qb, -rb / 2, -bb, eb, rb, 2 * bb));
} else Va.com([-2 * db, 0, 0], [["z", -90]], function () { Va.add(E.GALV, i(bb, nb + 4 * db, 12, bb, 0)); });
});
};
la[J] = function (Va) { var Wa = Va.Lado < 0 ? -1 : 1, Xa = Wa * (W() + U(H, "cabecaLargura") / 2); return { linhas: [0, Xa, Va.Vao, Xa] }; };
ma[J] = function (Va) { return oa(Va) ? 0 : na(J, "comprimentosCatalogoPEMAX", "pesosCatalogoPEMAX", Va.Comprimento * 1000); };
function sa(Va, Wa, Xa, Ya, Za) {
var _a = K, $a = U(_a, "espessuraDaChapa"), ab = U(_a, "alturaDoPerfil"), bb = U(_a, "comprimentoDoPisoMenosNominal") / 2, cb = Xa - bb, db = W(), eb = X();
var fb = U(_a, "garraLarguraNaPlanta"), gb = U(_a, "travaComprimento"), hb = U(_a, "travaLargura");
if (Wa === "baixo") { Va.add(E.GALV, h(bb, -2 * $a, -Ya / 2, cb - bb, 2 * $a, Ya)); return; }
var ib = Wa === "alto" ? E.PERF : E.GALV, jb = 4 * $a, kb = ab / 5;
if (!Za) Va.add(ib, h(bb, -$a, -Ya / 2, cb - bb, $a, Ya));
else {
var lb = Za.m, mb = -Ya / 2 + lb, nb = Ya / 2 - lb;
Va.add(ib, h(bb, -$a, -Ya / 2, cb - bb, $a, lb)); Va.add(ib, h(bb, -$a, nb, cb - bb, $a, lb));
Va.add(ib, h(bb, -$a, mb, Za.x0 - bb, $a, nb - mb)); Va.add(ib, h(Za.x1, -$a, mb, cb - Za.x1, $a, nb - mb));
}
[-1, 1].forEach(function (tb) {
var ub = tb * (Ya / 2 - $a / 2), vb = tb * (Ya / 2 - $a / 2 - jb), wb = -$a - jb, xb = [[ub - tb * kb, -ab + $a / 2], [ub, -ab + $a / 2], [ub, wb]], yb;
for (yb = 1; yb <= 2; yb++) { var zb = (yb / 2) * 90 * x; xb.push([vb + tb * jb * Math.cos(zb), wb + jb * Math.sin(zb)]); }
xb.push([vb - tb * 2 * $a, -$a]);
aa(Va, E.GALV, xb, $a, bb, cb);
});
if (Wa !== "alto") return;
var ob = $a, pb = db + 0.0003 + ob / 2, qb = 180 - Math.asin(Math.min(0.99, bb / pb)) / x, rb = 345;
var sb = eb - Math.cos(qb * x) * pb;
[-1, 1].forEach(function (tb) {
var ub = tb * (Ya / 2 - fb / 2);
[0, 1].forEach(function (vb) {
Va.com([vb ? Xa : 0, 0, 0], vb ? [["y", 180]] : [], function () {
ja(Va, E.GALV, 0, eb, db, ob, fb, tb * (vb ? -1 : 1) * (Ya / 2 - fb / 2), qb, rb);
Va.add(E.GALV, h(bb - ob, sb, tb * (vb ? -1 : 1) * (Ya / 2 - fb / 2) - fb / 2, ob, -$a - sb, fb));
Va.add(E.VERM, h(-gb / 2, eb - db - ob - 0.0035, tb * (vb ? -1 : 1) * (Ya / 2 - fb / 2) - hb / 2, gb, 0.003, hb));
});
});
});
}
ka[K] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.3, Wa.Comprimento), Za = C(Wa.Largura, 0.1, 0.8);
sa(Va, Xa, Ya, Za, null);
};
function ta(Va, Wa, Xa) {
var Ya = [], Za = U(K, "comprimentoDoPisoMenosNominal") / 2, _a = Va - Za; v(Ya, Za, -Wa / 2, _a, Wa / 2);
if (Xa) v(Ya, Xa.x0, -Wa / 2 + Xa.m, Xa.x1, Wa / 2 - Xa.m); else Ya.push(Za, -Wa / 2, _a, Wa / 2, Za, Wa / 2, _a, -Wa / 2);
return { linhas: Ya };
}
la[K] = function (Va) { return ta(Va.Comprimento, C(Va.Largura, 0.1, 0.8), null); };
ma[K] = function (Va) { return oa(Va) ? 0 : na(K, "comprimentosCatalogoPEMAX", "pesosCatalogoPEMAX", Va.Comprimento * 1000); };
function ua(Va, Wa) {
var Xa = L, Ya = U(Xa, "margemLateral"), Za = U(K, "comprimentoDoPisoMenosNominal") / 2 + Ya, _a = Za, $a = _a + U(Xa, "aberturaDaTampaComprimento");
return { x0: _a, x1: Math.min($a, Va - Za - Ya), m: Ya };
}
ka[L] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(1.2, Wa.Comprimento), Za = C(Wa.Largura, 0.3, 1.0), _a = L, $a = U(K, "espessuraDaChapa"), ab = ua(Ya, Za), bb = Wa.Escotilha === "fim";
Va.com([bb ? Ya : 0, 0, 0], bb ? [["y", 180]] : [], function () {
sa(Va, Xa, Ya, Za, ab);
if (Xa === "baixo") return;
var cb = -Za / 2 + ab.m, db = Za / 2 - ab.m, eb = 1.5 * $a;
Va.add(E.ALU, h(ab.x0, -eb - 0.0005, cb, ab.x1 - ab.x0, eb, db - cb));
if (Xa === "alto") Va.com([ab.x0, -eb / 2 - 0.0005, cb], [["x", 90]], function () { Va.add(E.ALU, i(eb, db - cb, 12, eb, 0)); });
var fb = U(_a, "escada_comprimento"), gb = C(Wa.Desnivel, 0.5, fb - 0.05), hb = Math.sqrt(fb * fb - gb * gb), ib = Math.atan2(gb, hb) / x;
var jb = U(_a, "escada_largura"), kb = U(_a, "escada_longarinaEspessura"), lb = U(_a, "escada_longarinaLargura"), mb = U(_a, "escada_degrauLado"), nb = U(_a, "escada_passoDosDegraus"), ob = T(_a, "escada_numeroDeDegraus");
var pb = (fb - (ob - 1) * nb) / 2, qb;
Va.com([ab.x0, -$a, 0], [["z", -ib]], function () {
[-1, 1].forEach(function (rb) { Va.add(E.ALU, h(0, -lb, rb > 0 ? jb / 2 - kb : -jb / 2, fb, lb, kb)); });
for (qb = 0; qb < ob; qb++) Va.add(E.ALU, h(pb + qb * nb - mb / 2, -lb / 2 - mb / 2, -jb / 2 + kb, mb, mb, jb - 2 * kb));
});
if (Xa === "alto") [-1, 1].forEach(function (rb) {
var sb = rb * (jb / 2 - kb / 2);
Va.add(E.ALU, h(ab.x0, -$a - 0.045, sb - kb / 2, 0.006, 0.045 + $a + 0.004, kb));
Va.add(E.ALU, h(ab.x0 - 0.030, 0, sb - kb / 2, 0.036, 0.004, kb));
});
});
};
la[L] = function (Va) { var Wa = Va.Comprimento, Xa = ua(Wa, Va.Largura), Ya = Va.Escotilha === "fim", Za = ta(Wa, Va.Largura, Ya ? { x0: Wa - Xa.x1, x1: Wa - Xa.x0, m: Xa.m } : Xa); return Za; };
ma[L] = function (Va) { return oa(Va) ? 0 : T(L, "PEMAX_peso"); };
ka[M] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.3, Wa.Comprimento), Za = C(Wa.Altura, 0.1, 0.4), _a = M, $a = U(_a, "espessuraDaChapa"), ab = U(_a, "perfilProfundidade"), bb = W(), cb = bb, db = Ya - bb, eb = X();
if (Xa === "baixo") { Va.add(E.GALV, q([cb, Za, 0], [db, Za, 0], A)); return; }
var fb = -ab / 2, gb = ab / 2, hb = Za / 6, ib = hb / 2, jb = Za / 4, kb = 3 * Za / 4, lb = ab / 4;
var mb = [[fb + lb, $a / 2], [fb, $a / 2], [fb, jb - hb / 2], [gb, jb - ib / 2], [gb, jb + ib / 2], [fb, jb + hb / 2], [fb, kb - hb / 2], [gb, kb - ib / 2], [gb, kb + ib / 2], [fb, kb + hb / 2], [fb, Za - $a / 2], [fb + lb, Za - $a / 2]];
if (Xa === "medio") mb = [[fb, $a / 2], [fb, Za - $a / 2]];
aa(Va, E.GALV, mb, $a, cb, db);
if (Xa !== "alto") return;
var nb = U(_a, "encaixeGarraLargura"), ob = U(_a, "encaixeGarraAltura"), pb = 4 * $a;
Va.add(E.BORRACHA, h(cb, 0, fb, pb, ob, ab)); Va.add(E.BORRACHA, h(db - pb, 0, fb, pb, ob, ab));
var qb = 2 * $a, rb = bb + 0.0003 + qb / 2, sb = 270 + ob / rb / x;
[0, 1].forEach(function (tb) {
Va.com([tb ? db - nb / 2 : cb + nb / 2, eb, 0], [["z", -90]], function () { Va.add(E.GALV, k(bb + 0.0003, bb + 0.0003 + qb, 270, sb, nb, 10, true)); });
});
};
la[M] = function (Va) { var Wa = [], Xa = W(), Ya = U(M, "perfilProfundidade") / 2; v(Wa, Xa, -Ya, Va.Comprimento - Xa, Ya); return { linhas: Wa }; };
ma[M] = function (Va) { return oa(Va) ? 0 : na(M, "comprimentosCatalogoPEMAX", "pesosCatalogoPEMAX", Va.Comprimento * 1000); };
ka[N] = function (Va, Wa) {
var Xa = s(Wa), Ya = N, Za = Wa.Linha === "estribo", _a = U(Ya, "alturaTotal"), $a = U(Ya, "posicaoDaRosetaAPartirDaBase"), ab = W(), bb = ab - U(G, "parede");
var cb = U(Ya, "luvaDiametro") / 2, db = U(Ya, "luvaParede"), eb = U(Ya, "luvaComprimento"), fb = U(Ya, "tuboAteOTopoDoTuboInterno"), gb = X(), hb = t(Xa, 24, 12);
if (Xa === "baixo") { Va.add(E.GALV, q([0, 0, 0], [0, _a, 0], A)); Va.com([0, $a, 0], [], function () { Va.add(E.GALV, r(0.012)); }); return; }
if (Xa === "alto") {
Va.add(E.GALV, j(ab, bb, fb, hb, 0));
Va.add(E.GALV, j(cb, cb - db, eb, hb, _a - eb));
Va.add(E.GALV, j(cb, ab - 0.0003, 0.003, hb, _a - eb));
} else { Va.add(E.GALV, i(ab, fb, hb, ab, 0)); Va.add(E.GALV, i(cb, eb, hb, cb, _a - eb)); }
if (Za) Va.com([0, $a + gb, 0], [], function () { ga(Va, E.GALV, 0, Xa); });
else Va.com([0, $a, 0], [], function () { ea(Va, Xa, E.GALV); });
};
la[N] = function (Va) { var Wa = []; u(Wa, 0, 0, W(), 24); u(Wa, 0, 0, U(N, "roseta_diametro") / 2, 32); return { linhas: Wa }; };
ma[N] = function (Va) { return oa(Va) ? 0 : T(N, "pesoPEMAX"); };
function va(Va, Wa, Xa, Ya) {
var Za = [], _a = Va.length, $a;
for ($a = 0; $a < _a; $a++) {
var ab = Va[$a], bb = Va[($a + 1) % _a], cb = Ya - (Wa * ab[0] + Xa * ab[1]), db = Ya - (Wa * bb[0] + Xa * bb[1]);
if (cb >= 0) Za.push(ab);
if ((cb > 0 && db < 0) || (cb < 0 && db > 0)) { var eb = cb / (cb - db); Za.push([ab[0] + (bb[0] - ab[0]) * eb, ab[1] + (bb[1] - ab[1]) * eb]); }
}
return Za;
}
function wa(Va, Wa, Xa, Ya) {
var Za = U(Ya, "placaLado"), _a = U(Ya, "placaEspessura"), $a = U(Ya, "placaFuroLargura"), ab = U(Ya, "placaFuroEntreCentros") / 2, bb = 2 * $a, cb = Za / 2, db = Za / 6, eb, fb;
if (Xa !== "alto") { Va.add(Wa, l(Z(-cb, cb, -cb, cb, db), _a, 0)); return; }
var gb = [-cb, -ab - $a / 2, -ab + $a / 2, -bb / 2, bb / 2, ab - $a / 2, ab + $a / 2, cb];
var hb = [[-ab, 0, $a, bb], [ab, 0, $a, bb], [0, -ab, bb, $a], [0, ab, bb, $a]];
function ib(kb, lb) { return hb.some(function (mb) { return Math.abs(kb - mb[0]) < mb[2] / 2 && Math.abs(lb - mb[1]) < mb[3] / 2; }); }
for (eb = 0; eb + 1 < gb.length; eb++) for (fb = 0; fb + 1 < gb.length; fb++) {
if (ib((gb[eb] + gb[eb + 1]) / 2, (gb[fb] + gb[fb + 1]) / 2)) continue;
var jb = [[gb[eb], gb[fb]], [gb[eb + 1], gb[fb]], [gb[eb + 1], gb[fb + 1]], [gb[eb], gb[fb + 1]]];
[[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (kb) { jb = va(jb, kb[0], kb[1], Za - db); });
if (jb.length >= 3) Va.add(Wa, l(jb, _a, 0));
}
}
ka[O] = function (Va, Wa) {
var Xa = s(Wa), Ya = O, Za = U(Ya, "placaEspessura"), _a = U(Ya, "hasteDiametroDaRosca") / 2, $a = U(Ya, "hasteParede"), ab = U(Ya, "roscaPasso"), bb = U(Ya, "hasteTrechoLisoDeCima"), cb = U(Ya, "porcaBorboletaAltura"), db = U(Ya, "porcaBorboletaDiametro") / 2;
var eb = C(Wa.Altura_total, Za + 0.1, U(Ya, "PEMAX_comprimento")), fb = C(Wa.Altura_rosca, Za, eb - cb), gb = E.BICROM, hb = !!Wa.Articulada;
if (Xa === "baixo") { Va.add(gb, q([0, 0, 0], [0, eb, 0], A)); Va.add(gb, r(0.012)); return; }
wa(Va, gb, Xa, Ya);
var ib = Za;
if (hb) {
var jb = _a * 1.25, kb = [], lb;
for (lb = 0; lb <= 10; lb++) { var mb = Math.PI * lb / 10; kb.push([Math.sin(mb) * jb, Za + jb * 0.8 - Math.cos(mb) * jb]); }
Va.add(gb, p(kb, t(Xa, 20, 10))); ib = Za + jb * 0.8 + jb;
} else Va.add(gb, i(_a + 0.004, 0.006, 16, _a, Za));
var nb = eb - bb;
if (Xa === "alto") {
var ob = _a - 0.0015, pb = [[ob, ib]], qb = ib, rb = Math.max(1, Math.floor((nb - ib) / ab));
for (lb = 0; lb < rb; lb++) { pb.push([_a, qb + ab * 0.5], [ob, qb + ab]); qb += ab; }
Va.add(gb, p(pb, 16));
Va.add(gb, j(_a, _a - $a, eb - qb, 20, qb));
} else Va.add(gb, i(_a, eb - ib, 14, _a, ib));
var sb = _a * 1.9, tb = cb / 3;
Va.add(gb, i(sb, cb, t(Xa, 24, 12), sb, fb));
[0, 180].forEach(function (ub) {
var vb = [[sb * 0.8, 0], [db, cb * 0.15], [db, cb * 0.65], [sb * 0.8, cb]];
Va.com([0, fb, 0], [["x", -90], ["y", ub]], function () { Va.add(gb, l(vb, tb, -tb / 2)); });
});
};
la[O] = function (Va) { var Wa = U(O, "placaLado") / 2, Xa = []; v(Xa, -Wa, -Wa, Wa, Wa); u(Xa, 0, 0, U(O, "hasteDiametroDaRosca") / 2, 16); return { linhas: Xa }; };
ma[O] = function (Va) { var Wa = V(O, "PEMAX_pesos"); return oa(Va) ? 0 : (Va.Articulada ? Wa[1] : Wa[0]); };
ka[P] = function (Va, Wa) {
var Xa = s(Wa), Ya = P, Za = Math.max(0.06, Wa.Afastamento), _a = U(Ya, "tuboDiametro") / 2, $a = U(Ya, "ganchoBarraDiametro") / 2, ab = U(Ya, "ganchoBracoDeEnlace"), bb = E.GALV;
var cb = U(Ya, "olhalAbertura") / 2, db = U(Ya, "olhalBarraDiametro") / 2, eb = cb + db, fb = U(Ya, "olhalRoscaDiametro") / 2, gb = U(Ya, "chumbadorDiametroNominal") / 2, hb = U(Ya, "chumbadorComprimento");
var ib = e.cota("ra-andaime-abracadeira-fixa", "distanciaEixosTubos") * z, jb = Za - 0.025 - 2 * eb, kb = ib + ab / 2, lb = 3 * $a, mb = jb - lb - Math.max(0.15, Wa.Comprimento);
if (Xa === "baixo") { Va.add(bb, q([mb, 0, ib], [jb, 0, ib], A)); Va.add(bb, q([jb, 0, ib], [jb, 0, ib + ab], A)); Va.add(bb, q([jb, 0, kb], [Za + hb, 0, kb], A)); return; }
var nb = jb - lb;
Va.com([0, 0, ib], [], function () { $(Va, bb, _a, _a - U(G, "parede"), nb - Math.max(0.15, Wa.Comprimento), nb, 0, t(Xa, 24, 12)); });
var ob = [[nb, 0, ib], [jb - lb, 0, ib]], pb;
for (pb = 1; pb <= 8; pb++) { var qb = Math.PI / 2 * pb / 8; ob.push([jb - lb + Math.sin(qb) * lb, 0, ib + lb - Math.cos(qb) * lb]); }
ob.push([jb, 0, ib + ab]);
Va.add(bb, n(o(ob, 0.004), $a, t(Xa, 16, 8), true));
Va.com([jb, 0, kb], [["x", 90]], function () { Va.add(bb, f.toroY(eb, db, t(Xa, 28, 14), t(Xa, 10, 6))); });
Va.com([jb + eb, 0, kb], [["z", -90]], function () { Va.add(bb, i(fb, Za - (jb + eb), 12, fb, 0)); });
Va.com([Za, 0, kb], [["z", -90]], function () { Va.add(bb, i(gb, hb, 14, gb, 0)); });
};
la[P] = function (Va) { var Wa = [], Xa = Math.max(0.06, Va.Afastamento), Ya = e.cota("ra-andaime-abracadeira-fixa", "distanciaEixosTubos") * z, Za = U(P, "tuboDiametro") / 2; v(Wa, 0, Ya - Za, Xa, Ya + Za); u(Wa, Xa, Ya, 0.012, 12); return { linhas: Wa }; };
ma[P] = function (Va) { return oa(Va) ? 0 : T(P, "pesoDoGancho"); };
ka[Q] = function (Va, Wa) {
var Xa = s(Wa), Ya = Q, Za = U(Ya, "arameDiametro"), _a = U(Ya, "layherComprimento"), $a = U(Ya, "layherAltura"), ab = U(Ya, "PEMAX_comprimentoDesenvolvido"), bb = ($a - Za) / 2, cb = ab - _a - Math.PI * bb;
if (Xa === "baixo") { Va.add(E.BICROM, q([_a / 2, 0, 0], [-_a / 2, 0, 0], A)); return; }
var db = [[_a / 2, 0, 0], [-_a / 2, 0, 0]], eb;
for (eb = 1; eb <= 8; eb++) { var fb = Math.PI * eb / 8; db.push([-_a / 2 - Math.sin(fb) * bb, bb - Math.cos(fb) * bb, 0]); }
db.push([-_a / 2 + cb, 2 * bb, 0]);
Va.add(E.BICROM, n(o(db, 0.01), Za / 2, t(Xa, 6, 6), true));
};
la[Q] = function (Va) { var Wa = U(Q, "layherComprimento"); return { linhas: [-Wa / 2, 0, Wa / 2, 0] }; };
ma[Q] = function (Va) { return oa(Va) ? 0 : T(Q, "PEMAX_peso"); };
ka[R] = function (Va, Wa) {
var Xa = s(Wa), Ya = Math.max(0.2, Wa.Comprimento), Za = U(R, "posteDiametro") / 2, _a = Za - U(R, "posteParede"), $a = X();
if (Xa === "baixo") { Va.add(E.GALV, q([0, 0, 0], [0, Ya, 0], A)); Va.com([0, Ya / 2, 0], [], function () { Va.add(E.GALV, r(0.012)); }); return; }
if (Xa === "alto") Va.add(E.GALV, j(Za, _a, Ya, t(Xa, 24, 12), 0)); else Va.add(E.GALV, i(Za, Ya, 12, Za, 0));
Va.com([0, Ya / 2 + $a, 0], [], function () { ga(Va, E.GALV, 0, Xa); });
};
la[R] = function (Va) { var Wa = [], Xa = U(R, "posteDiametro") / 2, Ya = U(R, "lacoProjecaoAlemDoTubo"), Za = U(R, "lacoLargura") / 2; u(Wa, 0, 0, Xa, 20); v(Wa, Xa, -Za, Xa + Ya, Za); v(Wa, -Xa - Ya, -Za, -Xa, Za); v(Wa, -Za, Xa, Za, Xa + Ya); v(Wa, -Za, -Xa - Ya, Za, -Xa); return { linhas: Wa }; };
ma[R] = function () { return 0; };
ka[S] = function (Va, Wa) {
var Xa = s(Wa), Ya = X(), Za = U(S, "travessaTubo") / 2, _a = Za - U(H, "tuboParede");
if (Xa === "baixo") { Va.add(E.GALV, q([0, Ya, 0], [0.3, Ya, 0], A)); return; }
var $a = qa(Va, Xa, E.GALV), ab = $a + 0.15;
if (Xa === "alto") $(Va, E.GALV, Za, _a, $a, ab, Ya, 20); else Va.com([$a, Ya, 0], [["z", -90]], function () { Va.add(E.GALV, i(Za, ab - $a, 12, Za, 0)); });
};
la[S] = function (Va) { var Wa = []; v(Wa, 0, -0.015, 0.2, 0.015); return { linhas: Wa }; };
ma[S] = function () { return 0; };
var xa = [];
function ya(Va, Wa, Xa, Ya, Za, _a) {
var $a = { nome: Va, tipoDado: Wa, escopo: _a || "tipo", valor: Xa, grupo: Ya || "Dimensões" };
if (Za) $a.descricao = Za;
return $a;
}
function za(Va, Wa, Xa, Ya) { var Za = { id: Va, nome: Wa, valores: Xa || {} }; if (Ya) Za.fonte = Ya; return Za; }
var Aa = ya("Nivel_detalhe", "texto", "alto", "Construção", "alto | medio | baixo — o nível de detalhe da vista (Baixo = eixo e ponto no nó; Médio = formas simples; Alto = a forma inteira). A peça é a mesma nos três.", "instancia");
var Ba = ya("Massa_kg", "numero", 0, "Identidade", "Massa da peça em kg para o peso do modelo; 0 = a do catálogo do locador (M02) (a locação do andaime usa a do catálogo do js/andaimemulti.js)", "instancia");
var Ca = ya("Linha", "texto", "roseta", "Construção", "roseta | estribo: a linha do sistema. No estribo o catálogo não tem peso (massa 0 = sem peso de fonte).", "instancia");
var Da = " Peça de locação do andaime: fora do orçamento do aço (código de orçamento em branco; a lista de locação é a do js/andaimemulti.js).";
var Ea = " Cotas estimadas ficam marcadas em docs/andaime-multi/FAMILIAS-M-COTAS.md (\"conferir com a peça real\").";
function Fa(Va) {
var Wa = {
id: Va.id, previa: "modelador", nome: Va.nome, categoria: "andaime", hospedagem: "livre", geometria: "andaime", andaime: Va.id, disciplina: "andaime",
descricao: Va.descricao + (Va.origem ? " Origem: " + Va.origem : "") + Da + Ea,
parametros: Va.parametros.concat([Ca, Aa, Ba]), tipos: Va.tipos,
quantitativo: { unidade: Va.unidade || "un", quantidade: Va.quantidade || "1", codigo: "", fonte: "", descricao: (Va.quantDesc || Va.nome) + " (locação do andaime multidirecional)" }
};
xa.push(Wa); if (Va.massa) ma[Va.id] = Va.massa;
return Wa;
}
function Ga(Va, Wa, Xa, Ya, Za, _a) {
return V(Va, Wa).map(function ($a) {
var ab = Math.round($a) / 1000, bb = {}; bb[Za] = ab; if (_a) Object.keys(_a).forEach(function (cb) { bb[cb] = _a[cb]; });
return za(Ya + String(ab).replace(".", "_"), Xa + " " + String(ab).replace(".", ",") + " m", bb, "docs/andaime-multi/familias-m-cotas.json");
});
}
var Ha = "docs/andaime-multi/familias-m-cotas.json";
try {
Fa({ id: G, nome: "Poste do multidirecional (roseta)", descricao: "Tubo Ø48,3 × 3,0 com rosetas Ø124 × 9 a cada 500 mm (4 furos pequenos a 0/90/180/270° e 4 grandes a 45°), espigão Ø38 com furo do pino em cima e soquete embaixo. Linha estribo: 4 laços a 90° no lugar da roseta.",
origem: "na ponta de baixo, no eixo; a 1ª roseta a 400 mm.", parametros: [ya("Comprimento", "comprimento", 2.0, "Dimensões", "0,5 a 3,0 m (catálogo)", "instancia")],
tipos: Ga(G, "comprimentosCatalogoPEMAX", "Poste", "c", "Comprimento"), massa: ma[G], quantDesc: "Poste do multidirecional" });
Fa({ id: H, nome: "Travessa do multidirecional (cabeça e cunha)", descricao: "Tubo Ø48,3 com uma cabeça de encaixe (48 × 72 × 50, fenda de 9,3 que abraça o disco) e uma cunha de 140 mm em cada ponta; comprimento nominal = eixo a eixo dos postes. Linha estribo: pinça + chaveta.",
origem: "no eixo do poste A, no plano da roseta; +X até o poste B.", parametros: [ya("Comprimento", "comprimento", 2.14, "Dimensões", "Nominal = distância entre eixos dos postes", "instancia")],
tipos: Ga(H, "comprimentosNominaisPEMAX", "Travessa", "n", "Comprimento"), massa: ma[H], quantDesc: "Travessa do multidirecional" });
Fa({ id: I, nome: "Travessa em U (referência)", descricao: "Perfil em U 49 × 53 × 2,5 com abas retornadas e as mesmas cabeças da travessa tubular. Só existe na linha de referência (fonte S01): a do locador (M02) não tem — fica como referência, não é usada pelo gerador.",
origem: "como a travessa.", parametros: [ya("Comprimento", "comprimento", 2.14, "Dimensões", "Nominal = distância entre eixos dos postes", "instancia")],
tipos: [za("padrao", "Travessa em U 2,14 m", {}, Ha)], massa: ma[I], quantDesc: "Travessa em U" });
var Ia = V(H, "comprimentosNominaisPEMAX"), Ja = V(J, "comprimentosCatalogoPEMAX");
Fa({ id: J, nome: "Diagonal do multidirecional (cabeças articuladas)", descricao: "Tubo Ø48,3 achatado nas pontas, cabeça articulada por pino a 77,5 mm do eixo do poste e cunha de 140 mm; corre num plano afastado do eixo dos postes (Lado ±1). Comprimento geométrico = raiz((vão − 155)² + altura²).",
origem: "no eixo do poste de baixo, no plano da roseta; +X até o poste de cima.", parametros: [ya("Comprimento", "comprimento", 2.14, "Dimensões", "A peça do catálogo (só massa)", "instancia"), ya("Vao", "comprimento", 0.8, "Dimensões", "Distância entre os eixos dos postes", "instancia"), ya("Altura", "comprimento", 2.0, "Dimensões", "Diferença de nível entre as rosetas (levante)", "instancia"), ya("Lado", "numero", 1, "Construção", "+1 ou −1: para que lado de Z a diagonal corre", "instancia")],
tipos: Ia.map(function (Va, Wa) { var Xa = Math.round(Ja[Wa]) / 1000, Ya = Math.round(Va) / 1000; return za("d" + String(Xa).replace(".", "_"), "Diagonal " + String(Xa).replace(".", ",") + " m (vão " + String(Ya).replace(".", ",") + " × 2,00)", { Comprimento: Xa, Vao: Ya, Altura: 2.0 }, Ha); }),
massa: ma[J], quantDesc: "Diagonal do multidirecional" });
Fa({ id: K, nome: "Piso metálico perfurado do multidirecional", descricao: "Chapa de aço dobrada em caixa (tampo de 0,32 perfurado antiderrapante, paredes de 76, aba retornada), garras de 35 mm nas pontas e trinco vermelho. A furação é textura, não geometria.",
origem: "no eixo do poste A, no meio da largura; o topo do tampo em Y = 0.", parametros: [ya("Comprimento", "comprimento", 2.14, "Dimensões", "Nominal = distância entre eixos dos postes", "instancia"), ya("Largura", "comprimento", 0.32, "Dimensões", "0,32 (padrão) / 0,30 / 0,20", "instancia")],
tipos: Ga(K, "comprimentosCatalogoPEMAX", "Piso", "p", "Comprimento", { Largura: U(K, "largura") }), massa: ma[K], quantDesc: "Piso metálico" });
Fa({ id: L, nome: "Piso com alçapão e escada", descricao: "Piso de aço com abertura de 710 mm coberta por tampa articulada de alumínio e escada inclinada incorporada (7 degraus de 20 × 20 a cada 280, largura 300). `Escotilha` inicio/fim alterna o lado por nível.",
origem: "como o piso.", parametros: [ya("Comprimento", "comprimento", 2.48, "Dimensões", "Nominal = distância entre eixos dos postes", "instancia"), ya("Largura", "comprimento", U(L, "larguraTotalLayher"), "Dimensões", "A largura útil do módulo", "instancia"), ya("Escotilha", "texto", "inicio", "Construção", "inicio | fim: em que ponta fica a abertura", "instancia"), ya("Desnivel", "comprimento", 2.0, "Dimensões", "Altura até o piso de baixo (inclinação da escada)", "instancia")],
tipos: [za("padrao", "Alçapão 2,48 m", {}, Ha)], massa: ma[L], quantDesc: "Piso com alçapão e escada" });
Fa({ id: M, nome: "Rodapé metálico de encaixe", descricao: "Chapa perfilada de 0,8 mm com duas reentrâncias trapezoidais, capas pretas nas pontas e garra de 35 × 60 que abraça o tubo (sem abraçadeira).",
origem: "no eixo do poste A, no pé da chapa (Y = 0); o perfil sai para +Z.", parametros: [ya("Comprimento", "comprimento", 2.14, "Dimensões", "Nominal = distância entre eixos dos postes", "instancia"), ya("Altura", "comprimento", U(M, "alturaPEMAX"), "Dimensões", "0,20 (catálogo do locador) ou 0,15 (mínimo da NR-18)", "instancia")],
tipos: Ga(M, "comprimentosCatalogoPEMAX", "Rodapé", "r", "Comprimento"), massa: ma[M], quantDesc: "Rodapé metálico" });
Fa({ id: N, nome: "Peça base (tubo de início)", descricao: "Tubo curto de 235 mm com a 1ª roseta a 65 mm da base e luva Ø57 de 80 mm em cima que recebe o poste. Linha estribo: laços no lugar da roseta.",
origem: "na face de baixo, no eixo.", parametros: [], tipos: [za("padrao", "Peça base 0,235 m", {}, Ha)], massa: ma[N], quantDesc: "Peça base" });
Fa({ id: O, nome: "Base regulável do multidirecional", descricao: "Placa 150 × 150 × 8 de cantos chanfrados e 4 furos oblongos, haste tubular Ø38 de rosca 8,1 (150 mm lisos em cima) e porca borboleta de duas asas; versão articulada com rótula.",
origem: "no centro da face de baixo da placa.", parametros: [ya("Altura_rosca", "comprimento", 0.10, "Dimensões", "Altura da face de baixo da porca borboleta acima da placa", "instancia"), ya("Altura_total", "comprimento", U(O, "PEMAX_comprimento"), "Dimensões", "Altura da haste (catálogo: 0,50 m)", "instancia"), ya("Articulada", "simnao", false, "Construção", "Base articulada (piso inclinado): rótula sob a haste", "instancia")],
tipos: [za("padrao", "Regulável 0,50 m", {}, Ha)], massa: ma[O], quantDesc: "Base regulável" });
Fa({ id: P, nome: "Gancho de ancoragem com olhal e chumbador", descricao: "Tubo Ø48,3 de 0,25 ou 0,50 m preso ao poste, com braço de barra Ø18 dobrado a 90° que atravessa o parafuso olhal; chumbador mecânico Ø15,9 × 70 na parede (a abraçadeira fixa é outra peça).",
origem: "no eixo do poste, no plano da roseta; o tubo sai para +X, ao lado do poste; a parede está em x = Afastamento.", parametros: [ya("Comprimento", "comprimento", 0.25, "Dimensões", "0,25 ou 0,50 m (catálogo)", "instancia"), ya("Afastamento", "comprimento", 0.15, "Dimensões", "Distância do eixo do poste à parede", "instancia")],
tipos: [za("c025", "Gancho 0,25 m", { Comprimento: 0.25 }, Ha), za("c050", "Gancho 0,50 m", { Comprimento: 0.5, Afastamento: 0.4 }, Ha)], massa: ma[P], quantDesc: "Gancho de ancoragem" });
Fa({ id: Q, nome: "Pino trava do espigão", descricao: "Grampo de arame Ø9 dobrado em J (60 × 94 mm montado, ~250 mm desenvolvidos) que atravessa os furos Ø13 do espigão e do soquete; um em toda união de postes.",
origem: "no furo do espigão; a perna reta atravessa em X.", parametros: [], tipos: [za("padrao", "Pino trava", {}, Ha)], massa: ma[Q], quantDesc: "Pino trava" });
Fa({ id: R, nome: "Nó do estribo (4 laços)", descricao: "Trecho de poste Ø48,2 com 4 laços retangulares de faixa de aço de 2,5 mm (32 × 41, saindo 38 do tubo) a 90°, cada um com o rasgo da chaveta.",
origem: "na ponta de baixo do trecho, no eixo; o nó no meio.", parametros: [ya("Comprimento", "comprimento", 0.3, "Dimensões", "Comprimento do trecho de poste mostrado", "instancia")],
tipos: [za("padrao", "Nó do estribo", {}, Ha)], massa: ma[R], quantDesc: "Nó do estribo" });
Fa({ id: S, nome: "Pinça e chaveta do estribo", descricao: "Ponta da travessa do estribo: caixa em U com pinça de 30 que entra no laço e chaveta cônica (120 × 11 × 4) com contrapeso na base.",
origem: "no eixo do poste; a pinça entra no laço em +X.", parametros: [], tipos: [za("padrao", "Pinça e chaveta", {}, Ha)], massa: ma[S], quantDesc: "Pinça e chaveta" });
} catch (Va) { xa.length = 0; }
function Ka(Va, Wa, Xa, Ya) {
var Za = Va.andaime || Va.id, _a = ka[Za];
if (!_a || !c || !g || !d) { Ya.ok = false; Ya.erros = (Ya.erros || []).concat(["o gerador de andaime \"" + Za + "\" não carregou"]); return Ya; }
var $a = {}, ab = Ya.valores || {};
Object.keys(ab).forEach(function (eb) { $a[eb] = ab[eb]; });
$a.Linha = $a.Linha === "estribo" ? "estribo" : "roseta";
$a.Escotilha = $a.Escotilha === "fim" ? "fim" : "inicio";
var bb = c.cena(), cb = new g(bb);
try { _a(cb, $a); } catch (eb) { Ya.ok = false; Ya.erros = (Ya.erros || []).concat(["andaime \"" + Va.nome + "\": " + eb.message]); return Ya; }
Ya.solidos = bb.solidos(Za.replace(/^ra-/, "") + ":");
Ya.caixa = bb.env ? { x0: bb.env.x0, y0: bb.env.y0, z0: bb.env.z0, x1: bb.env.x1, y1: bb.env.y1, z1: bb.env.z1 } : null;
Ya.mob = { triangulos: bb.triangulos(), pecas: Ya.solidos.length };
Ya.nivelDetalhe = s($a);
Ya.partesMoveis = []; Ya.errosPartes = [];
var db = ma[Za];
Ya.massa = B($a.Massa_kg, 0) > 0 ? $a.Massa_kg : (db ? Math.round(db($a) * 1000) / 1000 : 0);
if (la[Za]) { try { Ya.simboloPlanta = la[Za]($a); } catch (eb) { } }
return Ya;
}
function La(Va) { return JSON.parse(JSON.stringify(Va)); }
function Ma() {
var Va = a.FamiliasRA || b("FamiliasRA", "familiasra.js");
if (Va && Va.registrar && xa.length) Va.registrar(La(xa));
}
function Na() { return { passoX: U(K, "perfuracaoPassoNoComprimento"), passoZ: U(K, "perfuracaoPassoNaLargura"), diametro: U(K, "perfuracaoDiametroDoFuro") }; }
function Oa(Va) {
var Wa = Na(), Xa = [], Ya;
for (Ya = 0; Ya + 2 < Va.length; Ya += 3) Xa.push(Va[Ya + 2] / Wa.passoZ, Va[Ya] / (2 * Wa.passoX));
return Xa;
}
function Pa(Va) {
var Wa = a.document; if (!Wa || !Va) return null;
var Xa = Na(), Ya = 10, Za = Math.round(Xa.passoZ * 1000 * Ya), _a = Math.round(2 * Xa.passoX * 1000 * Ya), $a = Wa.createElement("canvas"), ab;
$a.width = Za; $a.height = _a; ab = $a.getContext("2d"); if (!ab) return null;
ab.fillStyle = "#fff"; ab.fillRect(0, 0, Za, _a); ab.fillStyle = "#000";
var bb = Xa.diametro / 2 * 1000 * Ya;
[[Za / 2, _a / 4], [0, 3 * _a / 4], [Za, 3 * _a / 4]].forEach(function (db) { ab.beginPath(); ab.arc(db[0], db[1], bb, 0, y); ab.fill(); });
var cb = new Va.CanvasTexture($a); cb.wrapS = Va.RepeatWrapping; cb.wrapT = Va.RepeatWrapping; cb.anisotropy = 4;
return cb;
}
function Qa(Va, Wa) { var Xa = Pa(Va); if (Xa && Wa) { Wa.alphaMap = Xa; Wa.alphaTest = 0.5; Wa.side = Va.DoubleSide; Wa.needsUpdate = true; } return Wa; }
var Ra = {};
function Sa(Va) { var Wa = D[String(Va).toLowerCase()]; if (!Wa) return "#9a9a9a"; return "#" + ("000000" + Wa.cor.toString(16)).slice(-6); }
function Ta(Va, Wa, Xa) {
var Ya = a.Familia, Za = null, _a;
for (_a = 0; _a < xa.length; _a++) if (xa[_a].id === Va) Za = xa[_a];
if (!Za || !Ya || !c || !a.document) return "";
var $a = Wa || (Za.tipos[0] || {}).id, ab = Va + "|" + $a + "|" + (Xa || 96);
if (Ra[ab] != null) return Ra[ab];
var bb = Ya.avaliar(Za, $a, {});
Ra[ab] = bb && bb.ok ? c.miniatura(bb.solidos, Xa || 96, Sa) : "";
return Ra[ab];
}
Ma();
var Ua = {
IDS: xa.map(function (Va) { return Va.id; }), PBR: D, MAT: E, lista: function () { return La(xa); },
completar: Ka, miniatura: Ta, cota: T, _dados: function () { return d; },
r0: function (Va) { return Va === "estribo" ? U(R, "espacamentoVerticalDosNos") : U(G, "distanciaPrimeiraRosetaAtePontaInferior"); },
yEixo: X, nosPoste: pa, geomDiag: ra, perfuracao: Na, uvPerfurado: Oa, texturaPerfurada: Pa, materialPerfurado: Qa, MATERIAL_PERFURADO: E.PERF,
avaliar: function (Va, Wa, Xa) {
var Ya = a.Familia || b("Familia", "familia.js"), Za = null, _a;
for (_a = 0; _a < xa.length; _a++) if (xa[_a].id === Va) Za = xa[_a];
if (!Za || !Ya) return null;
return Ya.avaliar(Za, Xa || (Za.tipos[0] || {}).id, Wa || {});
}
};
a.FamiliasAndaimeM = Ua;
if (typeof module !== "undefined" && module.exports) module.exports = Ua;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
