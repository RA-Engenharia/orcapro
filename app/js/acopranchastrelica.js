/*RA:21189aa94bb6f8b71502a34a214fd939:30856eef4c0b312a13b005a80fd36c4c*/
(function (a) {
"use strict";
var b = "#c00000";
function c(La) { return Array.isArray(La) ? La : []; }
function d(La) { return La == null ? "" : String(La); }
function e(La, Ma) { if (La == null || La === "") return Ma; var Na = Number(La); return isFinite(Na) ? Na : Ma; }
function f(La, Ma) { return Math.sqrt(La * La + Ma * Ma); }
function g(La) { return Math.round(La * 1000); }
function h() { return a.AcoPranchas || (typeof require === "function" ? require("./acopranchas.js") : null); }
function i(La) { return d(La).replace(/^ASTM\s*/, "").replace(/\s*\([^)]*\)\s*$/, ""); }
function j(La, Ma) { return h().largTexto(La, Ma); }
var k = [
[/^Coluna treli[çc]ada.*banzo de fora/i, "COL", "BF", "BANZO EXTERNO DA COLUNA"],
[/^Coluna treli[çc]ada.*banzo de dentro/i, "COL", "BN", "BANZO INTERNO DA COLUNA"],
[/^Travejamento/i, "COL", "TV", "TRAVEJAMENTO DA COLUNA"],
[/^Diagonal da coluna/i, "COL", "DC", "DIAGONAL DA COLUNA"],
[/^Banzo superior/i, "TES", "BS", "BANZO SUPERIOR"],
[/^Banzo inferior/i, "TES", "BI", "BANZO INFERIOR"],
[/^Montante/i, "TES", "M", "MONTANTE"],
[/^Diagonal\s*[—-]/i, "TES", "D", "DIAGONAL"],
[/^M[ãa]o-francesa/i, "MF", "MF", "MÃO-FRANCESA"],
[/^Ter[çc]a de borda/i, "TER", "TB", "TERÇA DE BORDA"],
[/^Ter[çc]a/i, "TER", "TC", "TERÇA"],
[/^Escora/i, "ESC", "E", "ESCORA"],
[/^Corrente diagonal/i, "COR", "CA", "CORRENTE DIAGONAL (ANCORAGEM)"],
[/^Corrente/i, "COR", "CR", "CORRENTE DE TERÇA"],
[/^Contravento da coluna/i, "CTV", "CV", "CONTRAVENTO DA COLUNA"],
[/^Contravento da cobertura/i, "CTV", "CH", "CONTRAVENTO DA COBERTURA"],
[/^Contravento vertical/i, "CTV", "CVT", "CONTRAVENTO VERTICAL ENTRE TESOURAS"],
[/^Coluna de tapamento/i, "TAP", "CT", "COLUNA DE TAPAMENTO"]
];
var l = { COL: "COLUNAS TRELIÇADAS", TES: "TESOURAS", TER: "TERÇAS", ESC: "ESCORAS", CTV: "CONTRAVENTAMENTO", COR: "CORRENTES DE TERÇA", MF: "MÃOS-FRANCESAS", TAP: "COLUNAS DE TAPAMENTO", OUT: "OUTRAS PEÇAS" };
var m = ["COL", "TES", "TER", "ESC", "CTV", "COR", "MF", "TAP", "OUT"];
function n(La) {
var Ma = d(La.nome);
for (var Na = 0; Na < k.length; Na++) if (k[Na][0].test(Ma)) return { conj: k[Na][1], pre: k[Na][2], desc: k[Na][3] };
return { conj: "OUT", pre: ({ pilar: "P", viga: "V", terca: "TC", diagonal: "CV" })[La.papel] || "X", desc: d(La.papel).toUpperCase() || "PEÇA" };
}
function o(La) { var Ma = /p[óo]rtico\s+(\d+)\s*$/i.exec(d(La.nome)); return Ma ? +Ma[1] : 0; }
function p(La) {
var Ma = { COL: 0, TES: 0 };
c(La && La.membros).forEach(function (Na) { var Oa = n(Na).conj; if (Ma[Oa] != null && o(Na)) Ma[Oa]++; });
return Ma.COL > 0 && Ma.TES > 0;
}
function q(La) {
var Ma = La.sec || {}, Na = d(Ma.forma);
if (Na === "circ") return { hy: e(Ma.d, 12), bz: e(Ma.d, 12), forma: "circ", s: Ma };
if (Na === "tubo-ret") return { hy: e(Ma.h, 50), bz: e(Ma.b, 50), forma: "tubo", s: Ma };
if (Na === "2L") return { hy: e(Ma.b, 50), bz: 2 * e(Ma.a, 50) + e(Ma.e, 8), forma: "2L", s: Ma };
if (Na === "L") return { hy: e(Ma.b, 50), bz: e(Ma.a, 50), forma: "L", s: Ma };
if (Ma.tipo === "U" || Ma.tipo === "Ue") return { hy: e(Ma.bw, 100), bz: e(Ma.bf, 40), forma: Ma.tipo, s: Ma };
return { hy: e(Ma.d, e(La.d * 1000, 100)), bz: e(Ma.bf, e(La.bf * 1000, 50)), forma: "I", s: Ma };
}
function r(La, Ma) { return [La[1] * Ma[2] - La[2] * Ma[1], La[2] * Ma[0] - La[0] * Ma[2], La[0] * Ma[1] - La[1] * Ma[0]]; }
function s(La) { var Ma = Math.sqrt(La[0] * La[0] + La[1] * La[1] + La[2] * La[2]) || 1; return [La[0] / Ma, La[1] / Ma, La[2] / Ma]; }
function t(La, Ma) { return La[0] * Ma[0] + La[1] * Ma[1] + La[2] * Ma[2]; }
function u(La, Ma) {
var Na = q(La), Oa = s([La.b[0] - La.a[0], La.b[1] - La.a[1], La.b[2] - La.a[2]]), Pa = s(La.ey || [0, 1, 0]), Qa = s(r(Oa, Pa));
var Ra = s(r(Ma, Oa));
return Math.abs(t(Ra, Pa)) * Na.hy + Math.abs(t(Ra, Qa)) * Na.bz;
}
function v(La, Ma) {
var Na = La.membros, Oa = { pecas: {}, marcas: [], conj: {}, porticos: [] };
Na.forEach(function (Za) { var _a = n(Za); Za.cls = _a; Za.portico = o(Za); Za.Lmm = g(Za.L); });
var Pa = [], Qa = [];
Na.forEach(function (Za) { if (Za.cls.pre === "BF" && Pa.every(function (_a) { return Math.abs(_a - Za.a[0]) > 0.05; })) Pa.push(Za.a[0]); if (Za.cls.pre === "BN" && Qa.every(function (_a) { return Math.abs(_a - Za.a[0]) > 0.05; })) Qa.push(Za.a[0]); });
Pa.sort(function (Za, _a) { return Za - _a; }); Qa.sort(function (Za, _a) { return Za - _a; });
Oa.xsFora = Pa; Oa.xsDentro = Qa;
var Ra = Pa.concat(Qa);
Na.forEach(function (Za) {
if (Za.cls.conj !== "ESC") return;
var _a = Ra.some(function ($a) { return Math.abs(Za.a[0] - $a) < 0.05 && Math.abs(Za.b[0] - $a) < 0.05; });
Za.cls = _a ? { conj: "ESC", pre: "EC", desc: "ESCORA DA COLUNA" } : { conj: "ESC", pre: "EB", desc: "ESCORA DO BANZO INFERIOR" };
});
var Sa = {}; Na.forEach(function (Za) { if (Za.portico) Sa[Za.portico] = 1; });
Oa.porticos = Object.keys(Sa).map(Number).sort(function (Za, _a) { return Za - _a; });
Oa.tipico = Oa.porticos.length > 2 ? Oa.porticos[1] : Oa.porticos[0];
var Ta = {}; Na.forEach(function (Za) { if (Za.portico && Ta[Za.portico] == null && Za.cls.conj === "TES") Ta[Za.portico] = Za.a[2]; });
Oa.zPor = Ta;
var Ua = {};
Na.forEach(function (Za) {
var _a = Za.cls.pre + "|" + Za.perfil + "|" + Za.Lmm, $a = Ua[_a];
if (!$a) $a = Ua[_a] = { chave: _a, pre: Za.cls.pre, desc: Za.cls.desc, conj: Za.cls.conj, perfil: Za.perfil, aco: Za.aco, Lmm: Za.Lmm, L: Za.L, massa: Za.massa, membros: [], pos: 1e9 };
$a.membros.push(Za);
if ((Za.cls.conj === "TES" || Za.cls.conj === "COL") && Za.portico === Oa.tipico) { var ab = Math.min(Za.a[0], Za.b[0]) * 1000 + Math.min(Za.a[1], Za.b[1]); if (ab < $a.pos) $a.pos = ab; }
});
var Va = {};
Object.keys(Ua).forEach(function (Za) { var _a = Ua[Za]; (Va[_a.pre] = Va[_a.pre] || []).push(_a); });
Object.keys(Va).forEach(function (Za) {
Va[Za].sort(function (_a, $a) { return (_a.pos - $a.pos) || ($a.Lmm - _a.Lmm) || (_a.perfil < $a.perfil ? -1 : 1); });
Va[Za].forEach(function (_a, $a) { _a.marca = Za + ($a + 1); _a.membros.forEach(function (ab) { ab.marca = _a.marca; }); Oa.marcas.push(_a); });
});
var Wa = {};
Na.forEach(function (Za) {
if (!Za.portico || (Za.cls.conj !== "COL" && Za.cls.conj !== "TES")) return;
var _a = Za.cls.conj === "COL" ? (Math.min(Za.a[0], Za.b[0]) < (La.caixa.x0 + La.caixa.x1) / 2 ? "E" : "D") : "";
var $a = Za.cls.conj + "|" + Za.portico + "|" + _a; (Wa[$a] = Wa[$a] || { tipo: Za.cls.conj, portico: Za.portico, lado: _a, membros: [] }).membros.push(Za);
});
var Xa = {}, Ya = { COL: 0, TES: 0 };
Object.keys(Wa).sort().forEach(function (Za) {
var _a = Wa[Za], $a = _a.tipo + "|" + _a.membros.map(function (bb) { return bb.marca; }).sort().join(",");
var ab = Xa[$a]; if (!ab) { ab = Xa[$a] = { tipo: _a.tipo, marca: (_a.tipo === "COL" ? "CL" : "TS") + (++Ya[_a.tipo]), conjuntos: [], comp: {} }; _a.membros.forEach(function (bb) { ab.comp[bb.marca] = (ab.comp[bb.marca] || 0) + 1; }); }
ab.conjuntos.push(_a); _a.marca = ab.marca; _a.membros.forEach(function (bb) { bb.conjunto = ab.marca; });
});
Oa.conjTipos = Object.keys(Xa).map(function (Za) { return Xa[Za]; }).sort(function (Za, _a) { return Za.marca < _a.marca ? -1 : 1; });
Oa.conjuntos = Object.keys(Wa).map(function (Za) { return Wa[Za]; });
Oa.grupos = Ua;
La.tr = Oa;
return Oa;
}
function w(La) { var Ma = h(), Na = Ma && Ma.PADRAO_ACO && Ma.PADRAO_ACO.escalas && Ma.PADRAO_ACO.escalas[La]; if (!Na || !Na.length) throw new Error("PADRAO_ACO.escalas." + La + " ausente"); return Na; }
function x(La, Ma, Na, Oa, Pa) { for (var Qa = 0; Qa < La.length; Qa++) { var Ra = 1000 / La[Qa]; if (Ma * Ra <= Oa && Na * Ra <= Pa) return La[Qa]; } return La[La.length - 1]; }
function y(La, Ma, Na) {
var Oa = 0, Pa = 1, Qa = Ma[0] - La[0], Ra = Ma[1] - La[1], Sa = [-Qa, Qa, -Ra, Ra], Ta = [La[0] - Na[0], Na[2] - La[0], La[1] - Na[1], Na[3] - La[1]];
for (var Ua = 0; Ua < 4; Ua++) { if (Math.abs(Sa[Ua]) < 1e-12) { if (Ta[Ua] < 0) return null; continue; } var Va = Ta[Ua] / Sa[Ua]; if (Sa[Ua] < 0) { if (Va > Pa) return null; if (Va > Oa) Oa = Va; } else { if (Va < Oa) return null; if (Va < Pa) Pa = Va; } }
return [[La[0] + Oa * Qa, La[1] + Oa * Ra], [La[0] + Pa * Qa, La[1] + Pa * Ra]];
}
function z(La, Ma, Na, Oa, Pa, Qa) {
var Ra = f(Na[0] - Ma[0], Na[1] - Ma[1]); if (Ra < 0.05) return;
if (Oa < 0.7) { var Sa = Qa ? y(Ma, Na, Qa) : [Ma, Na]; if (Sa) La.linha(Sa[0][0], Sa[0][1], Sa[1][0], Sa[1][1], Pa); return; }
var Ta = (Na[0] - Ma[0]) / Ra, Ua = (Na[1] - Ma[1]) / Ra, Va = -Ua * Oa / 2, Wa = Ta * Oa / 2;
[[Va, Wa], [-Va, -Wa]].forEach(function (Xa) { var Ya = Qa ? y([Ma[0] + Xa[0], Ma[1] + Xa[1]], [Na[0] + Xa[0], Na[1] + Xa[1]], Qa) : [[Ma[0] + Xa[0], Ma[1] + Xa[1]], [Na[0] + Xa[0], Na[1] + Xa[1]]]; if (Ya) La.linha(Ya[0][0], Ya[0][1], Ya[1][0], Ya[1][1], Pa); });
}
function A(La, Ma, Na, Oa, Pa, Qa) {
Qa = Qa || {};
var Ra = (Ma[0] + Na[0]) / 2, Sa = (Ma[1] + Na[1]) / 2, Ta = j(Oa, Pa) + 1.2, Ua = Qa.raio || 9;
var Va = [Ra - Ua - Ta / 2, Sa - Ua, Ra + Ua + Ta / 2, Sa + Ua];
if (Qa.J) Va = [Math.max(Va[0], Qa.J[0]), Math.max(Va[1], Qa.J[1]), Math.min(Va[2], Qa.J[2]), Math.min(Va[3], Qa.J[3])];
if (Va[2] - Va[0] < Ta || Va[3] - Va[1] < Pa) return false;
var Wa = La.procura([Ra, Sa], Ta, Pa * 1.05, Va, { passo: 0.5, folga: 0.35 });
if (!Wa) return false;
La.texto(Wa[0], Wa[1] + 0.37 * Pa - 0.08 * Pa, Oa, Pa, { al: "C", cor: Qa.cor });
return true;
}
function B(La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = f(Na[0] - Ma[0], Na[1] - Ma[1]), Ta = j(Oa, Pa); if (Sa < Ta + 2) return false;
var Ua = Math.atan2(Na[1] - Ma[1], Na[0] - Ma[0]) * 180 / Math.PI; if (Ua > 90.01) Ua -= 180; if (Ua < -90.01) Ua += 180;
var Va = Ua * Math.PI / 180, Wa = Math.cos(Va), Xa = Math.sin(Va), Ya = -Xa, Za = Wa, _a = (Qa || 0) / 2 + 0.7 + 0.47 * Pa;
var $a = [0.5, 0.42, 0.58, 0.34, 0.66, 0.26, 0.74];
for (var ab = 0; ab < $a.length; ab++) for (var bb = -1; bb <= 1; bb += 2) {
var cb = Ma[0] + (Na[0] - Ma[0]) * $a[ab] + Ya * _a * bb, db = Ma[1] + (Na[1] - Ma[1]) * $a[ab] + Za * _a * bb, eb = db + 0.37 * Pa;
var fb = [[-Ta / 2, -0.76 * Pa], [Ta / 2, -0.76 * Pa], [Ta / 2, 0.18 * Pa], [-Ta / 2, 0.18 * Pa]].map(function (gb) { return [cb + gb[0] * Wa - gb[1] * Xa, eb + gb[0] * Xa + gb[1] * Wa]; });
if (Ra && !fb.every(function (gb) { return gb[0] >= Ra[0] && gb[0] <= Ra[2] && gb[1] >= Ra[1] && gb[1] <= Ra[3]; })) continue;
if (!La.livreQ(fb, 0.3)) continue;
La.texto(cb, db, Oa, Pa, { al: "C", meio: true, rot: Ua });
return true;
}
return false;
}
function C(La, Ma, Na) {
var Oa = Ma && Ma.chapa && Ma.chapa.tg ? Ma.chapa : null; if (!Oa) return null;
var Pa = {}; La.forEach(function ($a) { Pa[$a.id] = $a; });
var Qa = ma(La, Na), Ra = Pa[Ma.principal]; if (!Ra || !Qa.some(function ($a) { return $a.m === Ra; })) return null;
var Sa = Qa.filter(function ($a) { return $a.m === Ra; })[0], Ta = Sa.u, Ua = [-Ta[1], Ta[0]], Va = u(Ra, [0, 0, 1]);
var Wa = Qa.filter(function ($a) { return !($a.m.cls.pre === Ra.cls.pre && Math.abs($a.u[0] * Sa.u[1] - $a.u[1] * Sa.u[0]) < 0.03); });
var Xa = 0; Wa.forEach(function ($a) { Xa += $a.u[0] * Ua[0] + $a.u[1] * Ua[1]; }); Xa = Xa >= 0 ? 1 : -1;
var Ya = q(Ra).hy, Za = -Va / 2, _a = Oa.hg - Va / 2;
if (Ya <= Va) { _a = Va / 2 + Math.max(0, Oa.hg - Ya); Za = _a - Oa.hg; }
return { ch: Oa, prin: Ra, poli: [[-1, Xa * Za], [1, Xa * Za], [1, Xa * _a], [-1, Xa * _a]].map(function ($a) { var ab = $a[0] * Oa.Lg / 2, bb = $a[1]; return [Ta[0] * ab + Ua[0] * bb, Ta[1] * ab + Ua[1] * bb]; }) };
}
function D(La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa, Xa) {
var Ya = h(), Za = La.E.T, _a = Za.nota * 0.85, $a = (Ma.r && Ma.r.modelo && Ma.r.modelo.noInfo) || {};
var ab = (Va[2] - Va[0]) * 1000, bb = (Va[3] - Va[1]) * 1000, cb = [0, 0, ab, bb], db = { x: Pa, y: Qa };
function eb(vb) { return [(vb[0] - Va[0]) * 1000, (vb[1] - Va[1]) * 1000]; }
var fb = [], gb = {}, hb = 0;
Oa.forEach(function (vb) {
var wb = eb(vb.a), xb = eb(vb.b), yb = y(wb, xb, cb); if (!yb || f(yb[1][0] - yb[0][0], yb[1][1] - yb[0][1]) < 25) return;
fb.push({ m: vb, A: yb[0], B: yb[1], cA: f(yb[0][0] - wb[0], yb[0][1] - wb[1]) > 1, cB: f(yb[1][0] - xb[0], yb[1][1] - xb[1]) > 1 });
if (!gb[vb.marca]) { gb[vb.marca] = vb.marca + " - " + Na.perfil(vb.perfil); hb = Math.max(hb, j(gb[vb.marca], _a) + 6); }
});
if (!fb.length) return null;
var ib = [];
c(Ma.r && Ma.r.nosChapa && Ma.r.nosChapa.nos).forEach(function (vb) {
var wb = $a[vb.no], xb = wb && wb.P; if (!xb || !Oa.length || Math.abs(xb[2] - Oa[0].a[2]) > 0.05) return;
var yb = eb(xb); if (yb[0] < -1 || yb[0] > ab + 1 || yb[1] < -1 || yb[1] > bb + 1) return;
var zb = C(Oa, vb, xb); if (zb) ib.push({ o: vb, P: xb, lp: yb, cp: zb });
});
ib.forEach(function (vb) { vb.rot = "CHAPA # " + Y(vb.cp.ch.tg, 1) + " x " + vb.cp.ch.Lg + " x " + vb.cp.ch.hg; hb = Math.max(hb, j(vb.rot, _a) + 6, j("ASTM A36", _a) + 6); });
var jb = [-40, -70, ab + 40, bb + 40], kb = Wa ? 12 : 0, lb = ia(db, Ra, Sa, jb, hb, kb);
Sa = Math.min(Sa, (jb[3] - jb[1]) * lb.k + 18 + kb + 6);
lb = ia(db, Ra, Sa, jb, hb, kb); var mb = lb.F, nb = La.s.length;
Ya.tituloVista(La, Pa, Qa, Ua, "ESC 1:" + lb.esc, Ta);
function ob(vb) { return mb(vb[0], vb[1]); }
ib.forEach(function (vb) { La.poli(vb.cp.poli.map(function (wb) { return mb(vb.lp[0] + wb[0], vb.lp[1] + wb[1]); }), "MET-PERFIL-CORTE", true); });
function pb(vb) { return /^(BS|BI|BF|BN)$/.test(vb.cls.pre); }
function qb(vb, wb) {
var xb = vb.m, yb = wb ? xb.b : xb.a, zb = u(xb, [0, 0, 1]), Ab = ma(Oa, yb), Bb = null, Cb = [0, 0];
if (!pb(xb)) Ab.forEach(function (Wb) { if (Wb.m !== xb && pb(Wb.m) && (!Bb || u(Wb.m, [0, 0, 1]) > u(Bb.m, [0, 0, 1]))) Bb = Wb; });
else {
var Db = (wb ? -1 : 1) * (xb.b[0] - xb.a[0]), Eb = (wb ? -1 : 1) * (xb.b[1] - xb.a[1]), Fb = f(Db, Eb) || 1, Gb = [Db / Fb, Eb / Fb], Hb = [-Gb[1], Gb[0]];
var Ib = null; Ab.forEach(function (Wb) { if (Wb.m !== xb && Wb.m.cls.pre === xb.cls.pre && Math.abs(Wb.u[0] * Gb[1] - Wb.u[1] * Gb[0]) > 0.02 && (Wb.u[0] * Gb[0] + Wb.u[1] * Gb[1]) < 0.999) Ib = Wb.u; });
if (Ib) {
var Jb = Gb[0] + Ib[0], Kb = Gb[1] + Ib[1], Lb = f(Jb, Kb); if (Lb < 1e-6) return Cb; Jb /= Lb; Kb /= Lb;
var Mb = Gb[0] * Kb - Gb[1] * Jb, Nb = Hb[0] * Kb - Hb[1] * Jb;
if (Math.abs(Mb) > 1e-3) [1, -1].forEach(function (Wb, Xb) { Cb[Xb] = -zb / 2 * Wb * Nb / Mb; });
return Cb;
}
}
if (!Bb) return Cb;
var Ob = u(Bb.m, [0, 0, 1]), Pb = [-Bb.u[1], Bb.u[0]], Qb = (wb ? -1 : 1) * (xb.b[0] - xb.a[0]), Rb = (wb ? -1 : 1) * (xb.b[1] - xb.a[1]), Sb = f(Qb, Rb) || 1, Tb = [Qb / Sb, Rb / Sb], Ub = [-Tb[1], Tb[0]], Vb = Tb[0] * Pb[0] + Tb[1] * Pb[1];
if (Math.abs(Math.abs(Tb[0] * Bb.u[0] + Tb[1] * Bb.u[1]) - 1) < 0.03) return Cb;
if (Math.abs(Vb) > 0.12) [1, -1].forEach(function (Wb, Xb) { var Yb = (Ub[0] * Pb[0] + Ub[1] * Pb[1]) * zb / 2 * Wb; Cb[Xb] = Math.max(0, ((Vb > 0 ? 1 : -1) * Ob / 2 - Yb) / Vb); });
else Cb = [Ob / 2, Ob / 2];
return Cb;
}
fb.forEach(function (vb) {
var wb = u(vb.m, [0, 0, 1]), xb = [(vb.A[0] + vb.B[0]) / 2, (vb.A[1] + vb.B[1]) / 2];
if (vb.cA) ja(La, mb, xb, vb.A, wb, { quebra: true, eixo: false }); else ja(La, mb, vb.A, xb, wb, { t0: qb(vb, false), eixo: false });
if (vb.cB) ja(La, mb, xb, vb.B, wb, { quebra: true, eixo: false }); else ja(La, mb, vb.B, xb, wb, { t0: qb(vb, true), eixo: false });
(La._eixosDet = La._eixosDet || []).push([ob(vb.A), ob(vb.B)]);
});
var rb = [], sb = [];
Oa.forEach(function (vb) {
[vb.a, vb.b].forEach(function (wb) {
var xb = eb(wb); if (xb[0] < -1 || xb[0] > ab + 1 || xb[1] < -1 || xb[1] > bb + 1) return;
var yb = ob(xb); La.ponto(yb[0], yb[1], 0.55);
if (rb.every(function (zb) { return Math.abs(zb - xb[0]) > 3; })) rb.push(xb[0]);
if (sb.every(function (zb) { return Math.abs(zb - xb[1]) > 3; })) sb.push(xb[1]);
});
});
rb.sort(function (vb, wb) { return vb - wb; }); sb.sort(function (vb, wb) { return vb - wb; });
if (rb.length > 1 && rb.length < 8) La.cadeia(rb.map(function (vb) { return mb(vb, -28); }), 0, rb.slice(1).map(function (vb, wb) { return String(Math.round(vb - rb[wb])); }), {});
if (sb.length > 1 && sb.length < 8) La.cadeia(sb.map(function (vb) { return mb(-20, vb); }), 0, sb.slice(1).map(function (vb, wb) { return String(Math.round(vb - sb[wb])); }), {});
var tb = [], ub = {};
fb.forEach(function (vb) { if (ub[vb.m.marca]) return; ub[vb.m.marca] = 1; tb.push({ p: mb((vb.A[0] + vb.B[0]) / 2, (vb.A[1] + vb.B[1]) / 2), l: [gb[vb.m.marca]] }); });
ib.forEach(function (vb) { tb.push({ p: ob(vb.lp), l: [vb.rot, "ASTM A36"] }); });
la(La, lb.xCol, tb, _a, lb.yIni); ka(La);
if (Wa) La.textos(Pa, lb.yFim + 4, [{ t: "A DIMENSIONAR: " + Wa, cor: b }], Za.nota * 0.9, { wmax: Ra - 4 });
ea(La, nb, "DET-" + Ta, lb.esc, Pa, Qa, Ra, Sa);
return { esc: lb.esc };
}
function E(La, Ma, Na, Oa, Pa) {
var Qa = Oa, Ra;
for (Ra = 0; Ra < 5; Ra++) { if (Ra % 2 === 0) La.cheio([[Ma + Ra * Qa, Na], [Ma + (Ra + 1) * Qa, Na], [Ma + (Ra + 1) * Qa, Na + 1.2], [Ma + Ra * Qa, Na + 1.2]]); }
La.ret(Ma, Na, 5 * Qa, 1.2, "MET-FINA");
La.texto(Ma, Na + 1.2 + Pa + 0.8, "0", Pa, { al: "C" }); La.texto(Ma + 5 * Qa, Na + 1.2 + Pa + 0.8, "5 m", Pa, { al: "C" });
La.texto(Ma + 2.5 * Qa, Na - 1.2, "ESCALA GRÁFICA", Pa, { al: "C" });
}
function F(La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = 9, Ta = 6;
La.circ(Ma, Na, Ta, "MET-FINA");
La.cheio([[Ma + Oa * Sa, Na + Pa * Sa], [Ma - Pa * 2.2, Na + Oa * 2.2], [Ma, Na]]);
La.poli([[Ma + Oa * Sa, Na + Pa * Sa], [Ma + Pa * 2.2, Na - Oa * 2.2], [Ma, Na]], "MET-FINA", true);
La.texto(Ma + Oa * (Sa + 3.2), Na + Pa * (Sa + 3.2), "N", Qa * 1.2, { al: "C", meio: true });
if (!Ra) La.texto(Ma, Na + Ta + Qa + 4, "NORTE [a preencher]", Qa * 0.9, { al: "C", cor: b });
}
function G(La, Ma, Na, Oa) { return La.textos(Ma, Na, [{ t: "A DIMENSIONAR", cor: b }], Oa, {}); }
function H(La) {
var Ma = La.tr, Na = Ma.xsFora.slice(), Oa = [], Pa = [];
Na.forEach(function (Qa, Ra) { Oa.push({ nome: String.fromCharCode(65 + Ra), c: Qa }); });
Ma.porticos.forEach(function (Qa, Ra) { Pa.push({ nome: String(Ra + 1), c: Ma.zPor[Qa], portico: Qa }); });
return { x: Oa, z: Pa };
}
function I(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = H(Na), Ra = Na.tr;
var Sa = Na.caixa.z1 - Na.caixa.z0, Ta = Na.caixa.x1 - Na.caixa.x0;
var Ua = 14, Va = 46, Wa = 40, Xa = Object.keys(La.r.reacoes || {}).length, Ya = Math.ceil(Xa / 2) * 4.6 + 34;
var Za = x(w("locacao"), Sa, Ta, Oa.w - 2 * Va - 10, Oa.h - Ya - Ua - 2 * Wa - 8);
var _a = 1000 / Za, $a = Oa.x + Va + 8, ab = Oa.y + Ua + Wa;
function bb(Qb) { return $a + (Qb - Na.caixa.z0) * _a; } function cb(Qb) { return ab + (Qb - Na.caixa.x0) * _a; }
h().tituloVista(Ma, Oa.x + 4, Oa.y + 2, "PLANTA DE LOCAÇÃO DAS COLUNAS E DAS BASES", "ESC 1:" + Za);
var db = Ma.s.length;
var eb = cb(Na.caixa.x0), fb = cb(Na.caixa.x1), gb = bb(Na.caixa.z0), hb = bb(Na.caixa.z1);
Qa.z.forEach(function (Qb) { var Rb = bb(Qb.c), Sb = Ma.raioBalao(Qb.nome); Ma.linha(Rb, eb - 26 + Sb, Rb, fb + 26 - Sb, "MET-EIXO"); Ma.balao(Rb, eb - 26, Qb.nome); Ma.balao(Rb, fb + 26, Qb.nome); });
Qa.x.forEach(function (Qb) { var Rb = cb(Qb.c), Sb = Ma.raioBalao(Qb.nome); Ma.linha(gb - 30 + Sb, Rb, hb + 22 - Sb, Rb, "MET-EIXO"); Ma.balao(gb - 30, Rb, Qb.nome); Ma.balao(hb + 22, Rb, Qb.nome); });
Na.pil.forEach(function (Qb) {
var Rb = Qb.m, Sb = q(Rb), Tb = bb(Qb.z), Ub = cb(Qb.x), Vb = Math.max(0.9, Sb.hy / 1000 * _a), Wb = Math.max(0.9, Sb.bz / 1000 * _a);
var Xb = Math.abs(Rb.ey[2]) > Math.abs(Rb.ey[0]);
var Yb = Xb ? Vb : Wb, Zb = Xb ? Wb : Vb;
Ma.cheio([[Tb - Yb / 2, Ub - Zb / 2], [Tb + Yb / 2, Ub - Zb / 2], [Tb + Yb / 2, Ub + Zb / 2], [Tb - Yb / 2, Ub + Zb / 2]]);
});
var ib = Qa.z.map(function (Qb) { return Qb.c; });
if (ib.length > 1) { var jb = ib.map(function (Qb) { return [bb(Qb), eb - 8]; }), kb = []; for (var lb = 0; lb + 1 < ib.length; lb++) kb.push(String(g(ib[lb + 1] - ib[lb]))); Ma.cadeia(jb, 0, kb, { attrs: kb.map(function () { return ' data-cota="parcial-z"'; }) }); Ma.cadeia([jb[0], jb[jb.length - 1]], 8, [String(g(ib[ib.length - 1] - ib[0]))], { attrs: [' data-cota="comprimento"'] });
var mb = ib.map(function (Qb) { return String(g(Qb - ib[0])); }); Ma.acumulada(ib.map(function (Qb) { return [bb(Qb), fb]; }), -10, mb, { semExt: true, attrs: mb.map(function () { return ' data-cota="acumulada-z"'; }) }); }
var nb = Qa.x.map(function (Qb) { return Qb.c; });
if (nb.length > 1) { var ob = nb.slice().reverse().map(function (Qb) { return [gb - 10, cb(Qb)]; }); Ma.cadeia(ob, 0, [String(g(nb[nb.length - 1] - nb[0]))], {}); }
if (Ra.xsDentro.length) {
var pb = Ra.xsFora[0], qb = Ra.xsDentro[0], rb = ib[ib.length - 1];
Ma.cota(bb(rb) + 12, cb(pb), bb(rb) + 12, cb(qb), 0, String(g(qb - pb)), { foraSeUnico: true });
Ma.chamada(bb(rb), cb(qb), bb(rb) + 18, cb(qb) + 9, ["LARGURA DA COLUNA (EIXO A EIXO DOS BANZOS)"], { alternativas: [[bb(rb) + 18, cb(qb) + 15]] });
}
var sb = Na.pil.filter(function (Qb) { return Qb.m.cls.conj === "TAP" && Math.abs(Qb.z - ib[0]) < 0.3; }).map(function (Qb) { return Qb.x; }).sort(function (Qb, Rb) { return Qb - Rb; });
if (sb.length) { var tb = [nb[0]].concat(sb).concat([nb[nb.length - 1]]), ub = tb.map(function (Qb) { return [gb - 22, cb(Qb)]; }), vb = []; for (var wb = 0; wb + 1 < tb.length; wb++) vb.push(String(g(tb[wb + 1] - tb[wb]))); Ma.cadeia(ub.slice().reverse(), 0, vb.slice().reverse(), {}); }
var xb = {};
Ra.conjuntos.filter(function (Qb) { return Qb.tipo === "COL"; }).forEach(function (Qb) {
var Rb = Qb.membros.filter(function (Vb) { return Vb.cls.pre === "BF"; })[0]; if (!Rb) return;
var Sb = Qb.portico + Qb.lado; if (xb[Sb]) return; xb[Sb] = 1;
var Tb = bb(Rb.a[2]), Ub = cb(Rb.a[0]) + (Qb.lado === "E" ? 7 : -5);
Ma.textoLivre([Tb + 6, Ub], Qb.marca, Pa.marca, [Tb - 12, Ub - 9, Tb + 14, Ub + 9]);
});
Na.pil.filter(function (Qb) { return Qb.m.cls.conj === "TAP"; }).forEach(function (Qb) { var Rb = bb(Qb.z), Sb = cb(Qb.x); Ma.textoLivre([Rb + 6, Sb - 4], Qb.m.marca, Pa.marca * 0.85, [Rb - 14, Sb - 10, Rb + 14, Sb + 10]); });
var yb = fb + 34;
fa(Ma, db, "LOCACAO", Za, gb - 36, eb - 30, hb - gb + 64, yb - eb + 30);
var zb = c(Na.env && Na.env.faces).filter(function (Qb) { return Qb.orientacao === "norte"; })[0], Ab = zb ? [zb.normal[1], zb.normal[0]] : [0, -1];
F(Ma, Oa.x + Oa.w - 16, Oa.y + 20, Ab[0], Ab[1], Pa.nota, !!zb);
E(Ma, Oa.x + Oa.w - 40 - 5 * _a, Oa.y + 12, _a, Pa.nota * 0.9);
var Bb = La.r.reacoes || {}, Cb = [];
var Db = {}; Na.pil.forEach(function (Qb) { Db[String(Qb.m.peca)] = Qb; });
function Eb(Qb) { var Rb = Qa.x.filter(function (Tb) { return Math.abs(Tb.c - Qb.x) < 0.05; })[0], Sb = Qa.z.filter(function (Tb) { return Math.abs(Tb.c - Qb.z) < 0.3; })[0]; return (Rb ? Rb.nome : (Qa.x[0].nome + "+" + g(Qb.x - Qa.x[0].c))) + "-" + (Sb ? Sb.nome : "?"); }
var Fb = Object.keys(Bb).map(function (Qb) {
var Rb = Bb[Qb], Sb = Db[String(Rb.peca)], Tb = Rb.envELU || {};
function Ub(Vb) { var Wb = c(Tb[Vb]); return Wb.length ? Math.max(Math.abs(Wb[0]), Math.abs(Wb[1])) : 0; }
return { p: Sb, ordem: Sb ? Sb.z * 1000 + Sb.x : 1e9, l: [Sb ? Sb.m.conjunto || Sb.m.marca : "", Sb ? Sb.m.marca : "", Sb ? Eb(Sb) : "", La.br(c(Tb.Fy)[1], 1), La.br(c(Tb.Fy)[0], 1), La.br(Ub("Fx"), 1), La.br(Ub("Fz"), 1)] };
}).sort(function (Qb, Rb) { return Qb.ordem - Rb.ordem; });
Fb.forEach(function (Qb, Rb) { Cb.push(["B" + (Rb + 1)].concat(Qb.l)); });
var Gb = Math.max(yb, Oa.y + Oa.h - Ya) + 2, Hb = [{ t: "BASE", w: 14 }, { t: "CONJ.", w: 15 }, { t: "PEÇA", w: 14 }, { t: "EIXO", w: 20 }, { t: ["Vd MÁX.", "(kN)"], w: 18 }, { t: ["Vd MÍN.", "(kN)"], w: 18 }, { t: ["|Hx,d|", "(kN)"], w: 16 }, { t: ["|Hz,d|", "(kN)"], w: 16 }];
var Ib = Math.ceil(Cb.length / 2);
if (Cb.length) {
var Jb = h().tituloVista(Ma, Oa.x + 4, Gb, "QUADRO DE CARGAS NA FUNDAÇÃO - ENVOLTÓRIA ELU (kN)", "VALORES DE CÁLCULO") + 1;
var Kb = Oa.x + 4, Lb = 0, Mb = 0; Hb.forEach(function (Qb) { Lb += Qb.w; });
for (var Nb = 0; Nb < Cb.length; Nb += Ib) { Mb = Math.max(Mb, Ma.tabela(Kb, Gb + Jb, Hb, Cb.slice(Nb, Nb + Ib), {}).h); Kb += Lb + 6; }
Ma.textos(Oa.x + 4, Gb + Jb + Mb + 2, ["Vd > 0 = COMPRESSÃO NA FUNDAÇÃO; Vd < 0 = ARRANCAMENTO. EIXO 'A-1' = LINHA A x PÓRTICO 1; 'A+833-1' = A 833 mm DO EIXO A, NO PÓRTICO 1. CARGAS POR CASO: MEMORIAL DE CÁLCULO."], Pa.nota * 0.9, { wmax: 2 * Lb });
var Ob = Math.max(Kb + 4, Oa.x + 4 + j("QUADRO DE CARGAS NA FUNDAÇÃO - ENVOLTÓRIA ELU (kN)", Pa.titulo) + 8);
if (Ob + 120 <= Oa.x + Oa.w) {
h().tituloVista(Ma, Ob, Gb, "QUADRO DE BASES", null);
var Pb = Na.bases.length ? (Na.bases[0].b.tipo === "rotulada" ? "ROTULADA" : "ENGASTADA") : "-";
Ma.tabela(Ob, Gb + 8, [{ t: "PEÇA", w: 16 }, { t: "PERFIL", w: 38, al: "E" }, { t: "VINCULAÇÃO", w: 24 }, { t: "PLACA / CHUMBADORES", w: 42 }],
J(Fb).map(function (Qb) { var Rb = Z(Na, Qb.p.m.id); return [Qb.p.m.marca, La.perfil(Qb.p.m.perfil), Pb, Rb ? { t: Rb, attr: ' data-dimensionada="placa"' } : { t: Na.bases.some(function (Sb) { return Sb.dim; }) ? "VER DETALHE 1" : "A DIMENSIONAR", cor: Na.bases.some(function (Sb) { return Sb.dim; }) ? null : b }]; }), {});
}
}
return { escala: "1:" + Za };
}
function J(La) { var Ma = {}, Na = []; La.forEach(function (Oa) { if (Oa.p && !Ma[Oa.p.m.marca]) { Ma[Oa.p.m.marca] = 1; Na.push(Oa); } }); return Na; }
function K(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = H(Na), Ra = Na.tr;
var Sa = Na.caixa.z1 - Na.caixa.z0, Ta = Na.caixa.x1 - Na.caixa.x0, Ua = 14;
var Va = x(w("locacao"), Sa, Ta, Oa.w - 120, Oa.h - La.reservaBaixo - Ua - 90);
var Wa = 1000 / Va, Xa = Oa.x + 58, Ya = Oa.y + Ua + 44;
function Za(Ab) { return Xa + (Ab - Na.caixa.z0) * Wa; } function _a(Ab) { return Ya + (Ab - Na.caixa.x0) * Wa; }
h().tituloVista(Ma, Oa.x + 4, Oa.y + 2, "PLANTA DE COBERTURA - TERÇAS, CORRENTES E CONTRAVENTAMENTO", "ESC 1:" + Va);
var $a = Ma.s.length;
var ab = _a(Na.caixa.x0), bb = _a(Na.caixa.x1), cb = Za(Na.caixa.z0), db = Za(Na.caixa.z1);
Qa.z.forEach(function (Ab) { var Bb = Za(Ab.c), Cb = Ma.raioBalao(Ab.nome); Ma.linha(Bb, ab - 24 + Cb, Bb, bb + 18 - Cb, "MET-EIXO"); Ma.balao(Bb, ab - 24, Ab.nome); Ma.balao(Bb, bb + 18, Ab.nome); });
Qa.x.forEach(function (Ab) { var Bb = _a(Ab.c), Cb = Ma.raioBalao(Ab.nome); Ma.linha(cb - 40 + Cb, Bb, db + 16 - Cb, Bb, "MET-EIXO"); Ma.balao(cb - 40, Bb, Ab.nome); Ma.balao(db + 16, Bb, Ab.nome); });
var eb = Na.membros, fb = {};
eb.forEach(function (Ab) {
var Bb = Ab.cls.conj, Cb = [Za(Ab.a[2]), _a(Ab.a[0])], Db = [Za(Ab.b[2]), _a(Ab.b[0])];
if (Ab.cls.pre === "BS") Ma.linha(Cb[0], Cb[1], Db[0], Db[1], "MET-PRINCIPAL");
else if (Bb === "TER") { Ma.linha(Cb[0], Cb[1], Db[0], Db[1], "MET-SECUNDARIO"); var Eb = Math.round(Ab.a[0] * 100); (fb[Eb] = fb[Eb] || []).push(Ab); }
else if (Ab.cls.pre === "CH") Ma.linha(Cb[0], Cb[1], Db[0], Db[1], "MET-CONTRAVENTO");
else if (Bb === "COR") Ma.linha(Cb[0], Cb[1], Db[0], Db[1], "MET-OCULTA");
});
var gb = []; for (var hb = 0; hb + 1 < Qa.z.length; hb++) gb.push([Qa.z[hb].c, Qa.z[hb + 1].c]);
var ib = gb[Math.floor(gb.length / 2)] || [Na.caixa.z0, Na.caixa.z1];
var jb = Object.keys(fb).map(Number).sort(function (Ab, Bb) { return Ab - Bb; });
jb.forEach(function (Ab) {
var Bb = fb[Ab], Cb = Bb.filter(function (Fb) { var Gb = (Fb.a[2] + Fb.b[2]) / 2; return Gb > ib[0] && Gb < ib[1]; })[0] || Bb[0];
var Db = {}; Bb.forEach(function (Fb) { Db[Fb.marca] = 1; });
var Eb = Object.keys(Db).sort(L).join("/");
A(Ma, [Za(Cb.a[2]), _a(Cb.a[0])], [Za(Cb.b[2]), _a(Cb.b[0])], Eb, Pa.perfil, { raio: 3 });
});
var kb = eb.filter(function (Ab) { return Ab.cls.pre === "CH"; });
var lb = {};
kb.forEach(function (Ab) { var Bb = Math.round((Ab.a[2] + Ab.b[2]) * 5) + "|" + Math.round((Ab.a[0] + Ab.b[0]) * 5); if (lb[Bb]) return; lb[Bb] = 1; });
var mb = {};
kb.forEach(function (Ab) {
var Bb = Math.round(Math.min(Ab.a[2], Ab.b[2]) * 10); if (mb[Bb + Ab.marca]) return; mb[Bb + Ab.marca] = 1;
A(Ma, [Za(Ab.a[2]), _a(Ab.a[0])], [Za(Ab.b[2]), _a(Ab.b[0])], Ab.marca, Pa.perfil, { raio: 6 });
});
var nb = jb.map(function (Ab) { return Ab / 100; });
if (nb.length > 1) { var ob = nb.slice().reverse().map(function (Ab) { return [cb - 12, _a(Ab)]; }), pb = []; for (var qb = 0; qb + 1 < ob.length; qb++) pb.push(String(Math.round((ob[qb][1] - ob[qb + 1][1]) / Wa * 1000))); Ma.cadeia(ob, 0, pb, {}); }
var rb = Qa.z.map(function (Ab) { return Ab.c; });
if (rb.length > 1) { var sb = rb.map(function (Ab) { return [Za(Ab), ab - 10]; }), tb = []; for (var ub = 0; ub + 1 < rb.length; ub++) tb.push(String(g(rb[ub + 1] - rb[ub]))); Ma.cadeia(sb, 0, tb, {}); }
var vb = bb + 30, wb = Oa.x + 4;
fa(Ma, $a, "COBERTURA", Va, cb - 46, ab - 28, db - cb + 46 + 30, bb - ab + 28 + 30);
h().tituloVista(Ma, wb, vb, "LEGENDA", null);
var xb = [["MET-PRINCIPAL", "BANZO SUPERIOR DA TESOURA (TS)"], ["MET-SECUNDARIO", "TERÇA (TC / TB) - MARCA SOBRE A LINHA"], ["MET-CONTRAVENTO", "CONTRAVENTO DA COBERTURA (CH) EM X"], ["MET-OCULTA", "CORRENTE DE TERÇA (CR / CA)"], ["MET-EIXO", "EIXO"]];
xb.forEach(function (Ab, Bb) { var Cb = vb + 10 + Bb * 5.2, Db = wb + (Bb >= 3 ? 110 : 0), Eb = Bb >= 3 ? vb + 10 + (Bb - 3) * 5.2 : Cb; Ma.linha(Db, Eb - 0.9, Db + 14, Eb - 0.9, Ab[0]); Ma.texto(Db + 17, Eb, Ab[1], Pa.nota, {}); });
var yb = c(Na.env && Na.env.faces).filter(function (Ab) { return Ab.orientacao === "norte"; })[0], zb = yb ? [yb.normal[1], yb.normal[0]] : [0, -1];
F(Ma, Oa.x + Oa.w - 16, Oa.y + 20, zb[0], zb[1], Pa.nota, !!yb);
E(Ma, Oa.x + Oa.w - 40 - 5 * Wa, Oa.y + 12, Wa, Pa.nota * 0.9);
return { escala: "1:" + Va };
}
function L(La, Ma) { var Na = /^([A-Z]+)(\d+)$/.exec(La), Oa = /^([A-Z]+)(\d+)$/.exec(Ma); if (Na && Oa && Na[1] === Oa[1]) return +Na[2] - +Oa[2]; return La < Ma ? -1 : (La > Ma ? 1 : 0); }
function M(La, Ma, Na) { return La.membros.filter(function (Oa) { return Oa.portico === Ma && Na.indexOf(Oa.cls.conj) >= 0; }); }
function N(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
Sa = Sa || {};
var Ta = [0, 0, 1];
Na.forEach(function (Ua) {
var Va = u(Ua, Ta) / 1000 * Qa, Wa = (Ua.cls.pre === "BS" || Ua.cls.pre === "BI" || Ua.cls.pre === "BF" || Ua.cls.pre === "BN") ? "MET-PRINCIPAL" : (Ua.cls.conj === "MF" ? "MET-OCULTA" : "MET-PERFIL");
z(La, [Oa(Ua.a[0]), Pa(Ua.a[1])], [Oa(Ua.b[0]), Pa(Ua.b[1])], Sa.unifilar ? 0 : Va, Wa, Ra);
});
}
function O(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = Na.tr, Ra = Qa.tipico, Sa = h();
var Ta = M(Na, Ra, ["COL", "TES"]), Ua = [], Va = [];
Ta.forEach(function (Zb) { Ua.push(Zb.a[0], Zb.b[0]); Va.push(Zb.a[1], Zb.b[1]); });
var Wa = Math.min.apply(null, Ua), Xa = Math.max.apply(null, Ua), Ya = Math.min.apply(null, Va), Za = Math.max.apply(null, Va);
var _a = Ta.filter(function (Zb) { return Zb.cls.conj === "COL" && Math.min(Zb.a[0], Zb.b[0]) < (Wa + Xa) / 2; });
var $a = Math.min.apply(null, _a.map(function (Zb) { return Math.min(Zb.a[0], Zb.b[0]); })), ab = Math.max.apply(null, _a.map(function (Zb) { return Math.max(Zb.a[0], Zb.b[0]); }));
var bb = Math.max.apply(null, _a.map(function (Zb) { return Math.max(Zb.a[1], Zb.b[1]); }));
var cb = x(w("portico"), Xa - Wa, Za - Ya, Oa.w - 70, Oa.h * 0.38), db = 1000 / cb;
var eb = Oa.y + 30 + (Za - Ya) * db + 40;
var fb = x(w("corteColuna"), ab - $a + 0.3, bb - Ya, 120, Oa.y + Oa.h - 26 - eb - 30), gb = 1000 / fb;
var hb = (ab - $a) * gb + 150;
var ib = Oa.x + 36, jb = Oa.y + 30 + (Za - Ya) * db;
function kb(Zb) { return ib + (Zb - Wa) * db; } function lb(Zb) { return jb - (Zb - Ya) * db; }
Sa.tituloVista(Ma, Oa.x + 4, Oa.y + 2, "PÓRTICO TÍPICO - EIXO " + (Qa.porticos.indexOf(Ra) + 1) + " (VISTA)", "ESC 1:" + cb);
var mb = Ma.s.length;
N(Ma, Na, Ta, kb, lb, db, null, {});
M(Na, Ra, ["MF"]).forEach(function (Zb) { Ma.linha(kb(Zb.a[0]), lb(Zb.a[1]), kb(Zb.b[0]), lb(Zb.b[1]), "MET-OCULTA"); });
var nb = H(Na).x;
nb.forEach(function (Zb) { var _b = kb(Zb.c), $b = Ma.raioBalao(Zb.nome); Ma.linha(_b, lb(Ya) + 4, _b, lb(Ya) + 22 - $b, "MET-EIXO"); Ma.balao(_b, lb(Ya) + 22, Zb.nome); });
Ma.cota(kb(nb[0].c), lb(Ya) + 12, kb(nb[nb.length - 1].c), lb(Ya) + 12, 0, String(g(nb[nb.length - 1].c - nb[0].c)), {});
var ob = [Ya]; Ta.forEach(function (Zb) { if (Zb.cls.pre === "BF") ob.push(Math.max(Zb.a[1], Zb.b[1])); if (Zb.cls.pre === "BI") ob.push(Math.max(Zb.a[1], Zb.b[1])); }); ob.push(Za);
var pb = []; ob.sort(function (Zb, _b) { return Zb - _b; }).forEach(function (Zb) { if (pb.every(function (_b) { return Math.abs(_b - Zb) > 0.05; })) pb.push(Zb); });
pb.forEach(function (Zb) { Ma.nivel(kb(Wa) - 16, lb(Zb), La.nivel(Zb), -1); });
Ma.cadeia(pb.map(function (Zb) { return [kb(Xa) + 14, lb(Zb)]; }), 0, pb.slice(1).map(function (Zb, _b) { return String(g(Zb - pb[_b])); }), {});
var qb = Ta.filter(function (Zb) { return Zb.cls.conj === "TES"; })[0], rb = _a[0], sb = Ta.filter(function (Zb) { return Zb.cls.conj === "COL" && Zb.portico === Ra && Zb.conjunto && Math.min(Zb.a[0], Zb.b[0]) > (Wa + Xa) / 2; })[0];
var tb = kb((Wa + Xa) / 2), ub = lb(Za);
if (qb) Ma.textoLivre([tb, ub - 9], "TESOURA " + qb.conjunto + " (VER FOLHA DO DETALHE DA TESOURA)", Pa.marca, [tb - 120, ub - 22, tb + 120, ub - 4]);
if (rb) { var vb = lb((Ya + bb) / 2); Ma.textoLivre([kb(Wa) - 24, vb - 14], rb.conjunto, Pa.marca, [kb(Wa) - 36, vb - 30, kb(Wa) - 4, vb]); }
if (sb) { var wb = lb((Ya + bb) / 2); Ma.textoLivre([kb(Xa) + 26, wb - 14], sb.conjunto, Pa.marca, [kb(Xa) + 4, wb - 30, kb(Xa) + 40, wb]); }
var xb = La.numFolha("detalhes");
var yb = Ta.filter(function (Zb) { return Zb.cls.pre === "BF"; }).sort(function (Zb, _b) { return Zb.a[0] - _b.a[0]; })[0];
if (yb) {
var zb = kb(yb.a[0]), Ab = Math.max(yb.a[1], yb.b[1]);
Ma.marcaLig(zb - 14, lb(Ya) - 26, "1", xb, zb, lb(Ya), [[zb - 14, lb(Ya) - 36], [zb - 22, lb(Ya) - 46], [zb + 40, lb(Ya) - 20]]);
Ma.marcaLig(zb - 14, lb(Ab) + 22, "3", xb, zb, lb(Ab), [[zb - 14, lb(Ab) + 32], [zb - 20, lb(Ab) + 42]]);
}
var Bb = Ta.filter(function (Zb) { return Zb.cls.pre === "BI"; })[0];
if (Bb) { var Cb = (Bb.a[0] + Bb.b[0]) / 2, Db = (Bb.a[1] + Bb.b[1]) / 2; Ma.marcaLig(kb(Cb) + 4, lb(Db) + 14, "2", xb, kb(Cb), lb(Db), [[kb(Cb) - 10, lb(Db) + 14]]); }
fa(Ma, mb, "PORTICO-TIPICO", cb, Oa.x, Oa.y + 8, Oa.w, eb - Oa.y - 8);
var Eb = Oa.x + 4, Fb = Oa.y + Oa.h - 26;
function Gb(Zb) { return Eb + 44 + (Zb - $a) * gb; } function Hb(Zb) { return Fb - (Zb - Ya) * gb; }
var Ib = Hb(bb) - 24;
Sa.tituloVista(Ma, Eb, Ib, "DETALHE DA COLUNA TRELIÇADA " + (rb ? rb.conjunto : ""), "ESC 1:" + fb + " (" + (_a.length ? Qa.conjTipos.filter(function (Zb) { return Zb.marca === rb.conjunto; })[0].conjuntos.length : 0) + " PEÇAS)");
var Jb = Ma.s.length;
N(Ma, Na, _a, Gb, Hb, gb, null, {});
_a.forEach(function (Zb) {
var _b = [Gb(Zb.a[0]), Hb(Zb.a[1])], $b = [Gb(Zb.b[0]), Hb(Zb.b[1])];
if (Zb.cls.pre === "TV" || Zb.cls.pre === "DC") A(Ma, _b, $b, Zb.marca, Pa.perfil * 0.9, { raio: 9 });
});
_a.filter(function (Zb) { return Zb.cls.pre === "BF" || Zb.cls.pre === "BN"; }).forEach(function (Zb) {
var _b = Gb(Zb.a[0]), $b = Hb(Math.min(Zb.a[1], Zb.b[1])), ac = Hb(Math.max(Zb.a[1], Zb.b[1]));
Ma.rotuloLinha([[Zb.cls.pre === "BF" ? _b - 12 : _b + 2, $b - 20, ac + 20]], [Zb.marca + " " + La.perfil(Zb.perfil), Zb.marca], Pa.perfil * 0.9);
});
var Kb = _a.filter(function (Zb) { return Zb.cls.pre === "BN"; }).map(function (Zb) { return Math.max(Zb.a[1], Zb.b[1]); })[0];
if (Kb != null && Kb < bb - 0.2) Ma.chamada(Gb(ab), Hb((Kb + bb) / 2), Gb(ab) + 14, Hb((Kb + bb) / 2) - 6, ["TRECHO SUPERIOR: ENCONTRO", "COM A TESOURA - DETALHE 3", "(FOLHA " + La.numFolha("detalhes") + ")"], { dir: 1 });
Ma.cota(Gb($a), Hb(Ya) + 8, Gb(ab), Hb(Ya) + 8, 0, String(g(ab - $a)), { foraSeUnico: true });
var Lb = [Ya]; _a.forEach(function (Zb) { if (Zb.cls.pre === "TV") Lb.push((Zb.a[1] + Zb.b[1]) / 2); }); Lb.push(bb);
var Mb = []; Lb.sort(function (Zb, _b) { return Zb - _b; }).forEach(function (Zb) { if (Mb.every(function (_b) { return Math.abs(_b - Zb) > 0.01; })) Mb.push(Zb); });
Ma.cadeia(Mb.map(function (Zb) { return [Gb($a) - 20, Hb(Zb)]; }), 0, Mb.slice(1).map(function (Zb, _b) { return String(g(Zb - Mb[_b])); }), {});
fa(Ma, Jb, "COLUNA-TRELICADA", fb, Eb, Ib, hb, Fb + 26 - Ib);
var Nb = Qa.porticos[0], Ob = Qa.zPor[Nb], Pb = M(Na, Nb, ["COL", "TES"]).concat(Na.membros.filter(function (Zb) { return Zb.cls.conj === "TAP" && Math.abs(Zb.a[2] - Ob) < 0.3 && Math.abs(Zb.b[2] - Ob) < 0.3; }));
var Qb = Oa.x + 4 + hb + 10, Rb = Oa.x + Oa.w - Qb - 30;
if (Pb.some(function (Zb) { return Zb.cls.conj === "TAP"; }) && Rb > 150) {
var Sb = x(w("oitao"), Xa - Wa, Za - Ya, Rb - 30, Oa.y + Oa.h - eb - 70), Tb = 1000 / Sb;
var Ub = Qb + 20, Vb = eb + 26 + (Za - Ya) * Tb;
function XO(Zb) { return Ub + (Zb - Wa) * Tb; } function YO(Zb) { return Vb - (Zb - Ya) * Tb; }
Sa.tituloVista(Ma, Qb, eb, "PÓRTICO DE EXTREMIDADE (OITÃO) - EIXO 1 (VISTA)", "ESC 1:" + Sb);
var Wb = Ma.s.length;
N(Ma, Na, Pb, XO, YO, Tb, null, {});
var Xb = Pb.filter(function (Zb) { return Zb.cls.conj === "TAP"; }).sort(function (Zb, _b) { return Zb.a[0] - _b.a[0]; });
Xb.forEach(function (Zb) { var _b = XO(Zb.a[0]), $b = YO(Math.min(Zb.a[1], Zb.b[1])), ac = YO(Math.max(Zb.a[1], Zb.b[1])); Ma.rotuloLinha([[_b + 1, $b - 8, ac + 8]], [Zb.marca + " " + La.perfil(Zb.perfil), Zb.marca], Pa.perfil * 0.9); });
var Yb = [nb[0].c].concat(Xb.map(function (Zb) { return Zb.a[0]; })).concat([nb[nb.length - 1].c]);
Ma.cadeia(Yb.map(function (Zb) { return [XO(Zb), YO(Ya) + 10]; }), 0, Yb.slice(1).map(function (Zb, _b) { return String(g(Zb - Yb[_b])); }), {});
nb.forEach(function (Zb) { var _b = XO(Zb.c), $b = Ma.raioBalao(Zb.nome); Ma.linha(_b, YO(Ya) + 3, _b, YO(Ya) + 20 - $b, "MET-EIXO"); Ma.balao(_b, YO(Ya) + 20, Zb.nome); });
fa(Ma, Wb, "OITAO", Sb, Qb, eb, Rb + 30, YO(Ya) + 30 - eb);
Ma.textos(Qb, YO(Ya) + 30, [W(Na, "tapamento").length ? { t: "COLUNAS DE TAPAMENTO (CT) ENTRE A BASE E O BANZO INFERIOR DA TESOURA; LIGAÇÃO NO TOPO E BASE: DIMENSIONADAS (DETALHE 10, FOLHA " + La.numFolha("ligacoes") + ").", attr: ' data-dimensionada="tapamento"' }
: "COLUNAS DE TAPAMENTO (CT) ENTRE A BASE E O BANZO INFERIOR DA TESOURA; LIGAÇÃO NO TOPO: A DIMENSIONAR."], Pa.nota, { wmax: Rb });
return { escala: "1:" + cb + " / 1:" + fb + " / 1:" + Sb };
}
return { escala: "1:" + cb + " / 1:" + fb };
}
function P(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = Na.tr, Ra = Qa.tipico, Sa = h();
var Ta = M(Na, Ra, ["TES"]), Ua = [], Va = [];
Ta.forEach(function (Rb) { Ua.push(Rb.a[0], Rb.b[0]); Va.push(Rb.a[1], Rb.b[1]); });
var Wa = Math.min.apply(null, Ua), Xa = Math.max.apply(null, Ua), Ya = Math.min.apply(null, Va), Za = Math.max.apply(null, Va), _a = (Wa + Xa) / 2;
function $a(Rb, Sb) { return Math.abs(2 * _a - Rb[0] - Sb[0]) < 0.02 && Math.abs(Rb[1] - Sb[1]) < 0.02; }
var ab = Ta.every(function (Rb) { return Ta.some(function (Sb) { return Sb.marca === Rb.marca && (($a(Rb.a, Sb.a) && $a(Rb.b, Sb.b)) || ($a(Rb.a, Sb.b) && $a(Rb.b, Sb.a))); }); });
var bb = ab ? _a + 0.25 : Xa, cb = Ta.filter(function (Rb) { return Math.min(Rb.a[0], Rb.b[0]) <= bb - 0.24; });
var db = 74, eb = x(w("conjunto"), bb - Wa + 0.4, Za - Ya, Oa.w - 60, Oa.h - La.reservaBaixo - db - 80), fb = 1000 / eb;
var gb = Oa.x + 40, hb = Oa.y + 40 + (Za - Ya) * fb;
function ib(Rb) { return gb + (Rb - Wa) * fb; } function jb(Rb) { return hb - (Rb - Ya) * fb; }
var kb = [ib(Wa) - 30, jb(Za) - 30, ib(bb), jb(Ya) + 30];
Sa.tituloVista(Ma, Oa.x + 4, Oa.y + 2, "DETALHE DA TESOURA " + (Ta[0] ? Ta[0].conjunto : "") + (ab ? " - MEIA TESOURA (SIMÉTRICA EM RELAÇÃO À CUMEEIRA)" : ""), "ESC 1:" + eb + " - COTAS EM mm A PARTIR DO NÓ 0 (APOIO, EIXO DO BANZO INFERIOR)");
var lb = Ma.s.length;
N(Ma, Na, cb, ib, jb, fb, kb, {});
if (ab) { Ma.linha(ib(_a), jb(Za) - 14, ib(_a), jb(Ya) + 14, "MET-EIXO"); Ma.texto(ib(_a) + 1.5, jb(Za) - 10, "EIXO DE SIMETRIA (CUMEEIRA)", Pa.nota, {}); }
var mb = []; function nb(Rb) { for (var Sb = 0; Sb < mb.length; Sb++) if (Math.abs(mb[Sb][0] - Rb[0]) < 0.003 && Math.abs(mb[Sb][1] - Rb[1]) < 0.003) return Sb; mb.push([Rb[0], Rb[1]]); return mb.length - 1; }
cb.forEach(function (Rb) { [Rb.a, Rb.b].forEach(function (Sb) { if (Sb[0] <= bb - 0.24 || (ab && Math.abs(Sb[0] - _a) < 0.01)) nb(Sb); }); });
var ob = mb.slice().sort(function (Rb, Sb) { return (Rb[0] - Sb[0]) || (Rb[1] - Sb[1]); })[0];
mb.sort(function (Rb, Sb) { return (Rb[0] - Sb[0]) || (Rb[1] - Sb[1]); });
mb.forEach(function (Rb, Sb) { var Tb = ib(Rb[0]), Ub = jb(Rb[1]); Ma.ponto(Tb, Ub, 0.55); Ma.textoLivre([Tb + 3, Ub + 4.5], String(Sb), Pa.nota * 0.85, [Tb - 7, Ub - 8, Tb + 7, Ub + 8]); });
cb.forEach(function (Rb) { var Sb = y([ib(Rb.a[0]), jb(Rb.a[1])], [ib(Rb.b[0]), jb(Rb.b[1])], kb); if (!Sb) return; var Tb = u(Rb, [0, 0, 1]) / 1000 * fb; if (!B(Ma, Sb[0], Sb[1], Rb.marca, Pa.perfil, Tb, kb)) A(Ma, Sb[0], Sb[1], Rb.marca, Pa.perfil * 0.9, { raio: 5, J: kb }); });
var pb = cb.filter(function (Rb) { return Rb.cls.pre === "BI"; })[0];
function qb(Rb) { if (!pb) return Math.abs(Rb[1] - ob[1]) < 0.003; var Sb = pb.b[0] - pb.a[0], Tb = pb.b[1] - pb.a[1], Ub = f(Sb, Tb); return Math.abs((Rb[0] - pb.a[0]) * Tb - (Rb[1] - pb.a[1]) * Sb) / Ub < 0.005; }
var rb = jb(Ya) + 12;
var sb = mb.filter(qb).map(function (Rb) { return Rb[0]; });
if (sb.length > 1) Ma.cadeia(sb.map(function (Rb) { return [ib(Rb), rb]; }), 0, sb.slice(1).map(function (Rb, Sb) { return String(g(Rb - sb[Sb])); }), {});
var tb = mb.filter(function (Rb) { return Math.abs(Rb[0] - ob[0]) < 0.003; }).map(function (Rb) { return Rb[1]; }).sort(function (Rb, Sb) { return Rb - Sb; });
if (tb.length > 1) Ma.cota(ib(ob[0]) - 14, jb(tb[0]), ib(ob[0]) - 14, jb(tb[tb.length - 1]), 0, String(g(tb[tb.length - 1] - tb[0])), { foraSeUnico: true });
if (ab) { var ub = mb.filter(function (Rb) { return Math.abs(Rb[0] - _a) < 0.01; }).map(function (Rb) { return Rb[1]; }).sort(function (Rb, Sb) { return Rb - Sb; }); if (ub.length > 1) Ma.cota(ib(_a) + 12, jb(ub[0]), ib(_a) + 12, jb(ub[ub.length - 1]), 0, String(g(ub[ub.length - 1] - ub[0])), { foraSeUnico: true }); }
var vb = cb.filter(function (Rb) { return Rb.cls.pre === "BS"; })[0];
if (vb) { var wb = Math.abs((vb.b[1] - vb.a[1]) / (vb.b[0] - vb.a[0] || 1)) * 100; Ma.textoLivre([ib(Wa) + 60, jb(Za) - 12], "INCLINAÇÃO " + La.br(wb, 1) + " %", Pa.nota, [ib(Wa) + 10, jb(Za) - 26, ib(Wa) + 160, jb(Za) - 4]); }
fa(Ma, lb, "TESOURA", eb, Oa.x, Oa.y + 10, Oa.w, jb(Ya) + 30 - Oa.y - 10);
var xb = jb(Ya) + 32, yb = Oa.x + 4, zb = { fs: 3.0, fsc: 3.2, hl: 6.0 };
var Ab = mb.map(function (Rb, Sb) { return [String(Sb), String(g(Rb[0] - ob[0])), String(g(Rb[1] - ob[1]))]; });
var Bb = Math.max(5, Math.floor((Oa.y + Oa.h - xb - 22) / 6.0)), Cb = [{ t: "NÓ", w: 14 }, { t: "X (mm)", w: 24 }, { t: "Y (mm)", w: 24 }];
Sa.tituloVista(Ma, yb, xb - 2, "COORDENADAS DOS NÓS", null);
var Db = yb;
var Eb = xb;
for (var Fb = 0; Fb < Ab.length; Fb += Bb) { var Gb = Ma.tabela(yb, xb + 7, Cb, Ab.slice(Fb, Fb + Bb), zb); Eb = Math.max(Eb, xb + 7 + e(Gb && Gb.h, (Math.min(Bb, Ab.length - Fb) + 1) * 6)); yb += 62 + 4; }
yb = Math.max(yb, Db + j("COORDENADAS DOS NÓS", Pa.titulo) + 6) + 6;
var Hb = Qa.conjTipos.filter(function (Rb) { return Ta[0] && Rb.marca === Ta[0].conjunto; })[0];
if (Hb) {
var Ib = Object.keys(Hb.comp).sort(L).map(function (Rb) { var Sb = Q(Qa, Rb); return [Rb, Sb.desc, La.perfil(Sb.perfil), String(Sb.Lmm), String(Hb.comp[Rb])]; });
Sa.tituloVista(Ma, yb, xb - 2, "BARRAS DA TESOURA " + Hb.marca + " (QUANTIDADE POR TESOURA)", null);
var Jb = [{ t: "MARCA", w: 18 }, { t: "DESCRIÇÃO", w: 44, al: "E" }, { t: "PERFIL", w: 54, al: "E" }, { t: ["COMPR.", "(mm)"], w: 20 }, { t: "QUANT.", w: 18 }];
var Kb = Ma.tabela(yb, xb + 7, Jb, Ib, zb);
Eb = Math.max(Eb, xb + 7 + Kb.h + 5 + Ma.textos(yb, xb + 7 + Kb.h + 5, ["COMPRIMENTO PELO EIXO (NÓ A NÓ). PONTAS DAS BARRAS DA ALMA RECORTADAS NO ENCONTRO COM O BANZO (BOCA DE LOBO).", (Na.r && Na.r.nosChapa && c(Na.r.nosChapa.nos).length ? { t: "SOLDA DOS NÓS: DIMENSIONADA NÓ A NÓ (" + Na.r.nosChapa.n + " NÓS, " + Na.r.nosChapa.reprovados + " REPROVADO(S)) - O QUE GOVERNA NO DETALHE 2 (FOLHA " + La.numFolha("detalhes") + "); TODOS NO MEMORIAL.", attr: ' data-dimensionada="noChapa"' } : { t: "SOLDA DOS NÓS: A DIMENSIONAR (VER NOTA 4).", cor: b })], Pa.nota, { wmax: 154 }));
yb += Math.max(154, j("BARRAS DA TESOURA " + Hb.marca + " (QUANTIDADE POR TESOURA)", Pa.titulo)) + 10;
}
var Lb = M(Na, Ra, ["COL", "TES"]), Mb = (Oa.x + Oa.w - yb - 6) / 2, Nb = Oa.y + Oa.h - xb + 2;
var Ob = yb - (Oa.x + 4) - 8, Pb = Eb + 10, Qb = Oa.y + Oa.h - Pb;
if (ab && Ob > 120 && Qb > 110 && Oa.x + Oa.w - yb - 6 > 150) {
D(Ma, Na, La, Lb, yb, xb - 2, Oa.x + Oa.w - yb - 6, Nb, "A", "AMPLIAÇÃO DO APOIO (NÓS 0 A 3)", [Wa - 0.25, Ya - 0.1, Wa + 0.95, (tb.length > 1 ? tb[tb.length - 1] : Ya + 1.35) + 0.15], null, [5, 10, 15, 20]);
D(Ma, Na, La, Lb, Oa.x + 4, Pb, Ob, Qb, "B", "AMPLIAÇÃO DA CUMEEIRA", [_a - 0.75, Za - 1.65, _a + 0.75, Za + 0.15], null, [5, 10, 15, 20]);
} else if (Mb > 90) {
D(Ma, Na, La, Lb, yb, xb - 2, Mb, Nb, "A", "AMPLIAÇÃO DO APOIO (NÓS 0 A 3)", [Wa - 0.25, Ya - 0.15, Wa + 0.95, Ya + 1.6], null, [10, 15, 20]);
if (ab) D(Ma, Na, La, Lb, yb + Mb + 6, xb - 2, Mb, Nb, "B", "AMPLIAÇÃO DA CUMEEIRA", [_a - 0.75, Za - 1.65, _a + 0.75, Za + 0.15], null, [10, 15, 20]);
}
return { escala: "1:" + eb };
}
function Q(La, Ma) { for (var Na = 0; Na < La.marcas.length; Na++) if (La.marcas[Na].marca === Ma) return La.marcas[Na]; return {}; }
function R(La) {
var Ma = La.membros.filter(function (Pa) { return Pa.cls.pre === "CV" || Pa.cls.pre === "CVT"; }), Na = [];
Ma.forEach(function (Pa) {
if (Math.abs(Pa.a[0] - Pa.b[0]) > 0.05) return;
var Qa = Pa.a[0], Ra = Na.filter(function (Sa) { return Math.abs(Sa.x - Qa) < 0.05; })[0];
if (!Ra) Na.push(Ra = { x: Qa, n: 0 }); Ra.n++;
});
Na.sort(function (Pa, Qa) { return Pa.x - Qa.x; });
var Oa = [];
Na.forEach(function (Pa) {
var Qa = La.membros.filter(function (Ta) { return Math.abs(Ta.a[0] - Pa.x) < 0.05 && Math.abs(Ta.b[0] - Pa.x) < 0.05; });
var Ra = Qa.map(function (Ta) { return Ta.marca + "@" + Math.round(Math.min(Ta.a[2], Ta.b[2]) * 10) + "/" + Math.round(Math.min(Ta.a[1], Ta.b[1]) * 10); }).sort().join(",");
var Sa = Oa.filter(function (Ta) { return Ta.ass === Ra; })[0];
if (Sa) Sa.iguais.push(Pa.x); else Oa.push({ x: Pa.x, ass: Ra, iguais: [Pa.x], n: Pa.n });
});
return Oa;
}
function S(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = R(Na), Sa = H(Na);
var Ta = Na.caixa.z1 - Na.caixa.z0, Ua = Math.max(1, Ra.length);
var Va = Ra.map(function (ab) { var bb = []; Na.membros.forEach(function (cb) { if (Math.abs(cb.a[0] - ab.x) < 0.05 && Math.abs(cb.b[0] - ab.x) < 0.05) bb.push(cb.a[1], cb.b[1]); }); return { y0: Math.min.apply(null, bb), y1: Math.max.apply(null, bb) }; });
var Wa = 1, Xa = 200;
w("elevacaoLong").some(function (ab) {
var bb = 1000 / ab[1], cb = Math.ceil(Ua / ab[0]), db = 0;
for (var eb = 0; eb < cb; eb++) { var fb = 0; for (var gb = 0; gb < ab[0]; gb++) { var hb = Va[eb * ab[0] + gb]; if (hb) fb = Math.max(fb, (hb.y1 - hb.y0) * bb); } db += fb + 56; }
if (Ta * bb + 60 <= (Oa.w - 8) / ab[0] && db <= Oa.h - 4) { Wa = ab[0]; Xa = ab[1]; return true; } return false;
});
var Ya = 1000 / Xa, Za = (Oa.w - 8) / Wa, _a = Oa.y + 2, $a = 0;
Ra.forEach(function (ab, bb) {
var cb = bb % Wa; if (cb === 0 && bb) { _a += $a; $a = 0; }
var db = Va[bb].y1 - Va[bb].y0; $a = Math.max($a, db * Ya + 56);
var eb = _a, fb = eb + 24 + db * Ya, gb = Oa.x + 40 + cb * Za;
function hb(sb) { return gb + (sb - Na.caixa.z0) * Ya; }
function ib(sb) { var tb = Sa.x.filter(function (ub) { return Math.abs(ub.c - sb) < 0.05; })[0]; return tb ? "LINHA " + tb.nome : (sb - Sa.x[0].c <= (Sa.x[Sa.x.length - 1].c - Sa.x[0].c) / 2 + 0.01 ? Sa.x[0].nome + "+" + g(sb - Sa.x[0].c) : Sa.x[Sa.x.length - 1].nome + "-" + g(Sa.x[Sa.x.length - 1].c - sb)); }
var jb = ab.iguais.map(ib).join(", "), kb = Va[bb].y0;
function lb(sb) { return fb - (sb - kb) * Ya; }
Qa.tituloVista(Ma, gb - 36, eb, "ELEVAÇÃO LONGITUDINAL - " + (ab.iguais.length > 1 ? "PLANOS " : "PLANO ") + jb, "ESC 1:" + Xa + (ab.iguais.length > 1 ? " - " + ab.iguais.length + " PLANOS IGUAIS (POSIÇÃO EM mm A PARTIR DO EIXO)" : ""));
var mb = Ma.s.length;
var nb = Na.membros.filter(function (sb) { return Math.abs(sb.a[0] - ab.x) < 0.05 && Math.abs(sb.b[0] - ab.x) < 0.05; });
nb.forEach(function (sb) {
var tb = (sb.cls.conj === "CTV") ? "MET-CONTRAVENTO" : (sb.cls.conj === "ESC" || sb.cls.conj === "TER" ? "MET-SECUNDARIO" : (sb.cls.conj === "COR" ? "MET-OCULTA" : "MET-PRINCIPAL"));
Ma.linha(hb(sb.a[2]), lb(sb.a[1]), hb(sb.b[2]), lb(sb.b[1]), tb);
});
Sa.z.forEach(function (sb) { var tb = hb(sb.c), ub = Ma.raioBalao(sb.nome); Ma.linha(tb, fb + 3, tb, fb + 20 - ub, "MET-EIXO"); Ma.balao(tb, fb + 20, sb.nome); });
var ob = {};
nb.filter(function (sb) { return sb.cls.conj === "CTV" || sb.cls.conj === "ESC"; }).forEach(function (sb) {
var tb = sb.marca + "|" + Math.round(Math.min(sb.a[2], sb.b[2])); if (ob[tb]) return; ob[tb] = 1;
var ub = [hb(sb.a[2]), lb(sb.a[1])], vb = [hb(sb.b[2]), lb(sb.b[1])];
if (!A(Ma, ub, vb, sb.marca, Pa.perfil * 0.9, { raio: 4 }) && sb.cls.conj === "CTV") A(Ma, [ub[0] + (vb[0] - ub[0]) * 0.2, ub[1] + (vb[1] - ub[1]) * 0.2], [ub[0] + (vb[0] - ub[0]) * 0.3, ub[1] + (vb[1] - ub[1]) * 0.3], sb.marca, Pa.perfil * 0.9, { raio: 8 });
});
var pb = Sa.z.map(function (sb) { return sb.c; });
if (pb.length > 1) Ma.cadeia(pb.map(function (sb) { return [hb(sb), fb + 7]; }), 0, pb.slice(1).map(function (sb, tb) { return String(g(sb - pb[tb])); }), {});
var qb = []; nb.forEach(function (sb) { [sb.a[1], sb.b[1]].forEach(function (tb) { if (qb.every(function (ub) { return Math.abs(ub - tb) > 0.05; })) qb.push(tb); }); });
qb.sort(function (sb, tb) { return sb - tb; });
var rb = [qb[0], qb[qb.length - 1]];
rb.forEach(function (sb) { Ma.nivel(gb - 14, lb(sb), La.nivel(sb), -1); });
fa(Ma, mb, "ELEV-LONG-" + (bb + 1), Xa, gb - 36, eb + 8, Ta * Ya + 60, db * Ya + 48);
});
if (!Ra.length) Ma.textos(Oa.x + 4, Oa.y + 20, ["NENHUM PLANO VERTICAL COM CONTRAVENTAMENTO NO MODELO"], Pa.nota, {});
return { escala: "1:" + Xa };
}
function T(La) {
if (La._ligDim !== undefined) return La._ligDim;
var Ma = La.r && La.r.ligDim, Na = null;
if (Ma && c(Ma.ligacoes).length) {
var Oa = {}; c(La.r.modelo && La.r.modelo.membros).forEach(function (Qa) { Oa[Qa.id] = Qa; });
var Pa = {}; La.membros.forEach(function (Qa) { Pa[Qa.id] = Qa; });
Na = { LD: Ma, porTipo: {}, modelo: Oa, desenho: Pa };
c(Ma.ligacoes).forEach(function (Qa) {
var Ra = Oa[Qa.membro] || {}, Sa = (Ra.calc && Ra.calc.grupoTip) || "", Ta = Pa[Qa.membro];
var Ua = Qa.tipo === "placaColuna" ? "placaColuna" : Qa.tipo === "placaBase" ? "placaBase" : Qa.tipo === "clip" ? "clip" : Qa.tipo === "almaU" ? "almaU"
: Qa.tipo === "barra" ? (Sa === "corrente" ? "corrente" : "contravento") : Sa === "maoFrancesa" ? "maoFrancesa" : (Sa === "escora" || Sa === "escoraColuna") ? (Qa.passante ? "escoraPassante" : "escoraChapa")
: Sa === "tapamento" ? "tapamento" : Qa.tipo === "soldaMF" ? "maoFrancesa" : "outra";
var Va = Na.porTipo[Ua] = Na.porTipo[Ua] || [], Wa = va(Ua, Qa);
var Xa = Va.filter(function (Za) { return Za.chave === Wa; })[0];
if (!Xa) Va.push(Xa = { chave: Wa, l: Qa, n: 0, marcas: [], ok: true, razao: 0 });
Xa.n++; if (!Qa.ok) Xa.ok = false;
if (Qa.razao > Xa.razao) { Xa.razao = Qa.razao; Xa.l = Qa; }
var Ya = Ta && Ta.marca; if (Ya && Xa.marcas.indexOf(Ya) < 0) Xa.marcas.push(Ya);
});
Object.keys(Na.porTipo).forEach(function (Qa) { Na.porTipo[Qa].sort(function (Ra, Sa) { return Sa.razao - Ra.razao; }); });
}
La._ligDim = Na;
return Na;
}
function U(La) { return String(La || "").replace(/X/g, " x ").replace(/^L(\d)/, "L $1").replace(/(\d)\.(\d)/g, "$1,$2"); }
function V(La, Ma) {
if (La.length < 2) return "";
return "VARIANTES DO CÁLCULO: " + La.slice(0, 3).map(function (Na) { return Ma(Na) + " (" + Na.n + ")"; }).join("; ") + (La.length > 3 ? "; E MAIS " + (La.length - 3) + " NO QUADRO DAS LIGAÇÕES" : "") + ".";
}
function W(La, Ma) { var Na = T(La); return Na && Na.porTipo[Ma] ? Na.porTipo[Ma] : []; }
function X(La, Ma, Na, Oa) {
var Pa = Oa.map(function (Qa) { return Qa.l.nome; }).slice(0, 6).join(" | ").replace(/[&<>"]/g, function (Qa) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[Qa]; });
La.s.splice(Ma, 0, '<g data-dimensionada="' + Na + '" data-lig="' + Pa + '" data-razao="' + (Oa.length ? Math.round(Oa[0].razao * 1000) / 1000 : "") + '">');
La.s.push("</g>");
}
function Y(La, Ma) { var Na = Math.round(e(La, 0) * Math.pow(10, Ma || 0)) / Math.pow(10, Ma || 0); return String(Na).replace(".", ","); }
function Z(La, Ma) {
var Na = T(La); if (!Na) return null;
var Oa = Na.modelo[Ma]; if (!Oa || !Oa.calc) return null;
var Pa = Oa.calc.coluna || ("b:" + (Oa.calc.barraId || Oa.id)), Qa = Na.LD.modelo && Na.LD.modelo.placas ? Na.LD.modelo.placas[Pa] : null;
if (!Qa) return null;
return "t " + Y(Qa.t * 1000, 1) + " + " + Qa.nChumb + " Ø " + Qa.parafuso;
}
function _(La, Ma, Na) {
var Oa = La.r && La.r.nosChapa, Pa = {}, Qa = null, Ra = (La.r && La.r.modelo && La.r.modelo.noInfo) || {}; if (!Oa) return null;
La.membros.forEach(function (Sa) { Pa[Sa.id] = Sa; });
c(Oa.nos).forEach(function (Sa) {
var Ta = Pa[Sa.principal]; if (!Ta || Ma.indexOf(Ta.cls.pre) < 0 || !c(Sa.barras).length) return;
if (Na && !(Ra[Sa.no] && Na(Ra[Sa.no].P))) return;
var Ua = 0; c(Sa.barras).forEach(function (Va) { if (Va.razao > Ua) Ua = Va.razao; });
if (Sa.chapa && Sa.chapa.razao > Ua) Ua = Sa.chapa.razao;
if (!Qa || Ua > Qa.rz) Qa = { o: Sa, rz: Ua, p: Ta };
});
return Qa;
}
function $(La, Ma) {
var Na = {}; La.membros.forEach(function (Sa) { Na[Sa.id] = Sa; });
var Oa = Ma.o, Pa = [Oa.chapa && Oa.chapa.tg ? "CHAPA DE NÓ " + Y(Oa.chapa.tg, 1) + " x " + Oa.chapa.Lg + " mm (ASTM A36) - O NÓ QUE GOVERNA (" + Oa.no + ")" : "BARRAS SOLDADAS DIRETO NA PEÇA PRINCIPAL (SEM CHAPA DE NÓ) - O NÓ QUE GOVERNA (" + Oa.no + ")"];
var Qa = {}, Ra = [];
c(Oa.barras).forEach(function (Sa) { var Ta = (Na[Sa.id] && Na[Sa.id].marca) || Sa.id, Ua = Ta + ": " + Sa.dw + " mm x " + Sa.Lw + " mm"; if (!Qa[Ua] && Sa.dw) { Qa[Ua] = 1; Ra.push(Ua); } });
if (Ra.length) Pa.push("SOLDA DE FILETE (PERNA x COMPRIMENTO DE CADA FILETE) - " + Ra.join("; ") + ".");
Pa.push("RAZÃO MÁXIMA " + Y(Ma.rz, 2) + " - DIMENSIONADO PELA NBR 8800:2008 (VER O MEMORIAL).");
return Pa;
}
function aa(La, Ma, Na) {
var Oa = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (fb) { return null; } })() : null);
var Pa = Oa && Oa.parafuso ? Oa.parafuso(Na.chumbador) : null, Qa = e(Na.d, Pa ? Pa.d : 19.05);
var Ra = (Pa ? Pa.arr.d2 / 2 : 1.2 * Qa) + 5, Sa = Oa && Oa.bordaMin ? Math.ceil(Oa.bordaMin(Qa, "laminada").e / 5 - 1e-9) * 5 : 2 * Qa, Ta = 75;
var Ua = u(La, [0, 0, 1]) / 2, Va = u(Ma, [0, 0, 1]) / 2, Wa = Math.max(u(La, [1, 0, 0]), u(Ma, [1, 0, 0])) / 2;
var Xa = La.a[0] * 1000, Ya = Ma.a[0] * 1000, Za = Ya >= Xa ? 1 : -1;
var _a = Xa - Za * (Ua + Ra), $a = Ya + Za * (Va + Ra);
var ab = [Xa - Ua - Ta, Xa + Ua + Ta, Ya - Va - Ta, Ya + Va + Ta, _a - Sa, _a + Sa, $a - Sa, $a + Sa];
var bb = Math.min.apply(null, ab), cb = Math.max.apply(null, ab), db = Math.ceil((cb - bb) / 10 - 1e-9) * 10, eb = Math.ceil(2 * Math.max(Wa + Ta, Sa) / 10 - 1e-9) * 10;
bb = (bb + cb) / 2 - db / 2;
return { x0: bb, B: db, L: eb, xF: Xa, xN: Ya, hxF: Ua, hxN: Va, hz: Wa, ch: [_a, $a], d: Qa, e: Sa };
}
var ba = "COLUNA EM 2 U: ALMA (DORSO) DOS DOIS U VOLTADA PARA FORA DA COLUNA E ABAS PARA DENTRO, UMA DE FRENTE PARA A OUTRA; TRAVEJAMENTO, DIAGONAIS E CHAPAS DE NÓ ENTRAM ENTRE AS ABAS E SÃO SOLDADOS POR DENTRO (FACE EXTERNA LIMPA).";
function ca(La) {
var Ma = q(La).s || {}, Na = e(Ma.bw, 0), Oa = e(Ma.bf, 0), Pa = e(Ma.t, 0); if (!(Na > 0 && Oa > 0 && Pa > 0)) return ba;
var Qa = Na * Pa, Ra = 2 * (Oa - Pa) * Pa, Sa = (Qa * Pa / 2 + Ra * (Pa + (Oa - Pa) / 2)) / (Qa + Ra);
return ba + " LINHAS DE TRABALHO DO TRAVEJAMENTO NO CG DE CADA U: " + Math.round(Sa) + " mm DA FACE EXTERNA DA ALMA (A LARGURA DA COLUNA NAS COTAS É ENTRE OS CG).";
}
function da(La, Ma, Na, Oa, Pa, Qa) {
Qa = Qa || {};
var Ra = q(Ma), Sa = Ra.s, Ta = e(Sa.t, 2) * Pa, Ua = Ra.hy * Pa, Va = Ra.bz * Pa;
if (Ra.forma === "circ") { La.circ(Na, Oa, Math.max(0.5, Ra.hy / 2 * Pa), "MET-PERFIL-CORTE"); return [Ra.hy * Pa, Ra.hy * Pa]; }
if (Ra.forma === "tubo") { La.ret(Na - Va / 2, Oa - Ua / 2, Va, Ua, "MET-PERFIL-CORTE"); La.ret(Na - Va / 2 + Ta, Oa - Ua / 2 + Ta, Va - 2 * Ta, Ua - 2 * Ta, "MET-PERFIL-CORTE"); return [Va, Ua]; }
if (Ra.forma === "L" || Ra.forma === "2L") {
var Wa = e(Sa.a, 50) * Pa, Xa = e(Sa.b, 50) * Pa, Ya = (Ra.forma === "2L" ? e(Sa.e, 8) : 0) * Pa, Za = Math.max(e(Sa.t, 4) * Pa, 0.15), _a = Ra.forma === "2L" ? 2 * Wa + Ya : Wa;
var $a = [[0, 0], [Wa, 0], [Wa, Za], [Za, Za], [Za, Xa], [0, Xa]];
function polL(cb, db) { La.poli($a.map(function (eb) { return [Na - _a / 2 + cb + (db ? Wa - eb[0] : eb[0]), Oa - Xa / 2 + eb[1]]; }), "MET-PERFIL-CORTE", true); }
if (Ra.forma === "2L") { polL(0, true); polL(Wa + Ya, false); } else polL(0, false);
return [_a, Xa];
}
var ab = [[0, 0], [Va, 0], [Va, Ta], [Ta, Ta], [Ta, Ua - Ta], [Va, Ua - Ta], [Va, Ua], [0, Ua]];
if (Ra.forma === "Ue") { var bb = e(Sa.D, 0) * Pa; ab = [[0, 0], [Va, 0], [Va, bb], [Va - Ta, bb], [Va - Ta, Ta], [Ta, Ta], [Ta, Ua - Ta], [Va - Ta, Ua - Ta], [Va - Ta, Ua - bb], [Va, Ua - bb], [Va, Ua], [0, Ua]]; }
La.poli(ab.map(function (cb) { return [Na - Va / 2 + cb[0], Oa - Ua / 2 + cb[1]]; }), "MET-PERFIL-CORTE", true);
return [Va, Ua];
}
function ea(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) { function Ta(Ua) { return String(Math.round(Ua * 100) / 100); } La.s.splice(Ma, 0, '<g data-detalhe="' + Na + '" data-escala="1:' + Oa + '" data-x="' + Ta(Pa) + '" data-y="' + Ta(Qa) + '" data-w="' + Ta(Ra) + '" data-h="' + Ta(Sa) + '">'); La.s.push("</g>"); }
function fa(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) { function Ta(Ua) { return String(Math.round(Ua * 100) / 100); } La.s.splice(Ma, 0, '<g data-bloco="' + Na + '" data-escala="1:' + Oa + '" data-x="' + Ta(Pa) + '" data-y="' + Ta(Qa) + '" data-w="' + Ta(Ra) + '" data-h="' + Ta(Math.max(1, Sa)) + '">'); La.s.push("</g>"); }
function ga(La, Ma, Na, Oa) {
var Pa = [5, 10].concat(w("detalhe").filter(function (Ra) { return Ra > 10; }));
for (var Qa = 0; Qa < Pa.length; Qa++) if (La / Pa[Qa] <= Na && Ma / Pa[Qa] <= Oa) return Pa[Qa];
return Pa[Pa.length - 1];
}
function ha(La) { var Ma = a.BimMetalNorma || (typeof require === "function" ? (function () { try { return require("./metalnorma.js"); } catch (Na) { return null; } })() : null); return Ma && Ma.parafuso ? Ma.parafuso(La) : null; }
function ia(La, Ma, Na, Oa, Pa, Qa) {
var Ra = Ma - Pa - 12, Sa = Na - 18 - Qa, Ta = ga(Oa[2] - Oa[0], Oa[3] - Oa[1], Ra, Sa), Ua = 1 / Ta;
var Va = La.x + 6 + (Ra - (Oa[2] - Oa[0]) * Ua) / 2 - Oa[0] * Ua, Wa = La.y + 16 + (Sa - (Oa[3] - Oa[1]) * Ua) / 2 + Oa[3] * Ua;
return { esc: Ta, k: Ua, F: function (Xa, Ya) { return [Va + Xa * Ua, Wa - Ya * Ua]; }, xCol: La.x + 6 + Ra + 6, yFim: Wa - Oa[1] * Ua, yIni: Wa - Oa[3] * Ua, x1: Va + Oa[2] * Ua };
}
function ja(La, Ma, Na, Oa, Pa, Qa) {
Qa = Qa || {};
var Ra = f(Oa[0] - Na[0], Oa[1] - Na[1]); if (Ra < 1) return;
var Sa = [(Oa[0] - Na[0]) / Ra, (Oa[1] - Na[1]) / Ra], Ta = [-Sa[1], Sa[0]], Ua = Pa / 2, Va = Qa.t0 || [0, 0], Wa = [];
[1, -1].forEach(function ($a, ab) {
var bb = Ma(Na[0] + Ta[0] * Ua * $a + Sa[0] * Va[ab], Na[1] + Ta[1] * Ua * $a + Sa[1] * Va[ab]), cb = Ma(Oa[0] + Ta[0] * Ua * $a, Oa[1] + Ta[1] * Ua * $a);
La.linha(bb[0], bb[1], cb[0], cb[1], Qa.cam || "MET-PERFIL"); Wa.push(cb);
});
if (Qa.fecha) { var Xa = Ma(Na[0] + Ta[0] * Ua, Na[1] + Ta[1] * Ua), Ya = Ma(Na[0] - Ta[0] * Ua, Na[1] - Ta[1] * Ua); La.linha(Xa[0], Xa[1], Ya[0], Ya[1], Qa.cam || "MET-PERFIL"); }
if (Qa.quebra) La.quebra(Wa[0][0], Wa[0][1], Wa[1][0], Wa[1][1]);
if (Qa.eixo !== false) { var Za = Ma(Na[0], Na[1]), _a = Ma(Oa[0] + Sa[0] * 20, Oa[1] + Sa[1] * 20); (La._eixosDet = La._eixosDet || []).push([Za, _a]); }
}
function ka(La) {
c(La._eixosDet).forEach(function (Ma) {
var Na = Ma[0], Oa = Ma[1], Pa = f(Oa[0] - Na[0], Oa[1] - Na[1]); if (Pa < 0.1) return; var Qa = [];
La.tb.forEach(function (Sa) { var Ta = y(Na, Oa, [Sa[0] - 0.5, Sa[1] - 0.5, Sa[2] + 0.5, Sa[3] + 0.5]); if (Ta) Qa.push([f(Ta[0][0] - Na[0], Ta[0][1] - Na[1]) / Pa, f(Ta[1][0] - Na[0], Ta[1][1] - Na[1]) / Pa]); });
Qa.sort(function (Sa, Ta) { return Sa[0] - Ta[0]; }); var Ra = 0;
Qa.concat([[1, 1]]).forEach(function (Sa) { if (Sa[0] > Ra + 1e-3) La.linha(Na[0] + (Oa[0] - Na[0]) * Ra, Na[1] + (Oa[1] - Na[1]) * Ra, Na[0] + (Oa[0] - Na[0]) * Sa[0], Na[1] + (Oa[1] - Na[1]) * Sa[0], "MET-EIXO"); Ra = Math.max(Ra, Sa[1]); });
});
La._eixosDet = [];
}
function la(La, Ma, Na, Oa, Pa) {
var Qa = Oa * 1.45, Ra = Pa == null ? -1e9 : Pa;
function Sa(db) {
var eb = Ra;
return db.map(function (fb) { var gb = c(fb.l).filter(function (jb) { return jb && (typeof jb === "object" ? jb.t : jb); }).length, hb = Math.max(fb.p[1], eb + gb * Qa + 0.9);
for (var ib = 0; ib < 48 && La.cortaTexto(fb.p[0], fb.p[1], Ma, hb); ib++) hb += 0.5;
eb = hb + 1.2; return { it: fb, ty: hb }; });
}
function Ta(db, eb) {
var fb = db.it.p, gb = [Ma, db.ty], hb = eb.it.p, ib = [Ma, eb.ty];
function jb(kb, lb, mb) { return (lb[0] - kb[0]) * (mb[1] - kb[1]) - (lb[1] - kb[1]) * (mb[0] - kb[0]); }
return jb(fb, gb, hb) * jb(fb, gb, ib) < 0 && jb(hb, ib, fb) * jb(hb, ib, gb) < 0;
}
var Ua = Na.slice().sort(function (db, eb) { return db.p[1] - eb.p[1]; }), Va = Sa(Ua), Wa = Ua.length;
for (var Xa = 0; Xa < Wa * Wa; Xa++) {
var Ya = null;
for (var Za = 0; Za < Wa && !Ya; Za++) for (var _a = Za + 1; _a < Wa && !Ya; _a++) if (Ta(Va[Za], Va[_a])) Ya = [Za, _a];
if (!Ya) break;
var $a = Ua.slice(); $a[Ya[0]] = Ua[Ya[1]]; $a[Ya[1]] = Ua[Ya[0]];
var ab = Sa($a), bb = function (db) { var eb = 0; for (var fb = 0; fb < Wa; fb++) for (var gb = fb + 1; gb < Wa; gb++) if (Ta(db[fb], db[gb])) eb++; return eb; };
if (bb(ab) >= bb(Va)) break;
Ua = $a; Va = ab;
}
var cb = Ra;
Va.forEach(function (db) { La.chamada(db.it.p[0], db.it.p[1], Ma, db.ty, db.it.l, { h: Oa, dir: 1 }); cb = db.ty + 1.2; });
return cb;
}
function ma(La, Ma) {
var Na = [];
La.forEach(function (Oa) {
var Pa = Oa.a[0], Qa = Oa.a[1], Ra = Oa.b[0], Sa = Oa.b[1], Ta = f(Ra - Pa, Sa - Qa); if (Ta < 0.01) return;
var Ua = (Ra - Pa) / Ta, Va = (Sa - Qa) / Ta, Wa = (Ma[0] - Pa) * Ua + (Ma[1] - Qa) * Va, Xa = Math.abs((Ma[0] - Pa) * Va - (Ma[1] - Qa) * Ua);
if (Xa > 0.006 || Wa < -0.006 || Wa > Ta + 0.006) return;
if (Wa > 0.006) Na.push({ m: Oa, u: [-Ua, -Va], L: Wa * 1000 });
if (Wa < Ta - 0.006) Na.push({ m: Oa, u: [Ua, Va], L: (Ta - Wa) * 1000 });
});
return Na;
}
function na(La, Ma, Na, Oa, Pa, Qa) {
Qa = Qa || {};
function Ra(Va) { return { ang: Va, ls: Qa.ls || 8, lr: 13, esquerda: Math.cos(Va * Math.PI / 180) < -0.01 }; }
var Sa = [Na, Na + 180, -45, -135, 45, 135, -70, -110], Ta = Sa.map(Ra).concat(Sa.map(function (Va) { var Wa = Ra(Va); Wa.ls = 15; return Wa; })).concat(Sa.map(function (Va) { var Wa = Ra(Va); Wa.ls = 22; return Wa; })), Ua = Ta[0];
La.solda(Ma[0], Ma[1], Ua.ang, { perna: String(Oa), lados: Qa.lados || "ambos", comp: Pa ? String(Pa) : undefined, contorno: Qa.contorno, ls: Ua.ls, lr: Ua.lr, esquerda: Ua.esquerda, alternativas: Ta.slice(1) });
}
function oa(La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = La.E.T, Xa = h(), Ya = Wa.nota * 0.85, Za = Ua ? Ua.o : null, _a = {}, $a = {}, ab = 420;
Ma.d.membros.forEach(function (Zb) { $a[Zb.id] = Zb; });
Ta.forEach(function (Zb) { _a[Zb.id] = Zb; });
var bb = ma(Ta, Sa); if (!bb.length) return null;
var cb = Za && _a[Za.principal] && bb.some(function (Zb) { return Zb.m === _a[Za.principal]; }) ? _a[Za.principal] : bb.slice().sort(function (Zb, _b) { return u(_b.m, [0, 0, 1]) - u(Zb.m, [0, 0, 1]); })[0].m;
var db = bb.filter(function (Zb) { return Zb.m === cb; })[0];
var eb = bb.filter(function (Zb) { return Zb.m.cls.pre === cb.cls.pre && Math.abs(Zb.u[0] * db.u[1] - Zb.u[1] * db.u[0]) < 0.03; });
var fb = db.u, gb = [-fb[1], fb[0]], hb = u(cb, [0, 0, 1]);
var ib = bb.filter(function (Zb) { return eb.indexOf(Zb) < 0; });
var jb = 0; ib.forEach(function (Zb) { jb += Zb.u[0] * gb[0] + Zb.u[1] * gb[1]; }); jb = jb >= 0 ? 1 : -1;
var kb = Za && Za.chapa && Za.chapa.tg ? Za.chapa : null;
var lb = q(cb).hy, mb = -hb / 2, nb = kb ? kb.hg - hb / 2 : 0;
if (kb && lb <= hb) { nb = hb / 2 + Math.max(0, kb.hg - lb); mb = nb - kb.hg; }
var ob = q(cb), pb = kb && (ob.forma === "U" || ob.forma === "Ue");
if (pb) { mb = -hb / 2 + e(ob.s.t, 2.65); nb = mb + kb.hg; }
function qb(Zb, _b) { return [fb[0] * Zb + gb[0] * _b, fb[1] * Zb + gb[1] * _b]; }
var rb = [];
bb.forEach(function (Zb) { var _b = Math.min(Zb.L, eb.indexOf(Zb) >= 0 ? ab : Math.max(ab * 0.85, kb ? f(kb.Lg / 2, kb.hg) + 90 : 0)), $b = u(Zb.m, [0, 0, 1]) / 2; [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(function (ac) { rb.push([Zb.u[0] * _b * (ac[0] > 0 ? 1 : 0) + ac[1] * $b, Zb.u[1] * _b * (ac[0] > 0 ? 1 : 0) + ac[1] * $b]); }); });
if (kb) [[-1, jb * mb], [1, jb * mb], [1, jb * nb], [-1, jb * nb]].forEach(function (Zb) { rb.push(qb(Zb[0] * kb.Lg / 2, Zb[1])); });
var sb = [Math.min.apply(null, rb.map(function (Zb) { return Zb[0]; })) - 45, Math.min.apply(null, rb.map(function (Zb) { return Zb[1]; })) - 45, Math.max.apply(null, rb.map(function (Zb) { return Zb[0]; })) + 45, Math.max.apply(null, rb.map(function (Zb) { return Zb[1]; })) + 45];
sb[1] -= 90; sb[0] -= 60;
var tb = cb.marca + " - " + Ma.perfil(cb.perfil), ub = {}, vb = kb ? "CHAPA # " + Y(kb.tg, 1) + " x " + kb.Lg + " x " + kb.hg : "";
ib.forEach(function (Zb) { ub[Zb.m.marca] = Zb.m.marca + " - " + Ma.perfil(Zb.m.perfil); });
var wb = 0; [tb, vb].concat(Object.keys(ub).map(function (Zb) { return ub[Zb]; })).forEach(function (Zb) { wb = Math.max(wb, j(Zb, Ya) + 6); });
var xb = Va && Va.dim ? Va.dim.reduce(function (Zb, _b) { return Zb + Xa.quebrar(typeof _b === "object" ? _b.t : _b, Wa.nota * 0.9, Oa - 4).length; }, 0) : 0;
var yb = ia(Na, Oa, Pa, sb, wb, xb * Wa.nota * 0.9 * 1.45 + 4), zb = yb.F, Ab = La.s.length;
Xa.tituloVista(La, Na.x, Na.y, Ra, "ESC 1:" + yb.esc, Qa);
if (kb) La.poli([[-1, jb * mb], [1, jb * mb], [1, jb * nb], [-1, jb * nb]].map(function (Zb) { var _b = qb(Zb[0] * kb.Lg / 2, Zb[1]); return zb(_b[0], _b[1]); }), "MET-PERFIL-CORTE", true);
eb.forEach(function (Zb) { var _b = Math.min(Zb.L, ab); ja(La, zb, [0, 0], [Zb.u[0] * _b, Zb.u[1] * _b], hb, { quebra: _b < Zb.L - 1, fecha: eb.length === 1 }); });
var Bb = [];
var Cb = [], Db = {}, Eb = kb ? f(kb.Lg / 2, kb.hg) + 90 : 0;
ib.forEach(function (Zb) {
var _b = u(Zb.m, [0, 0, 1]), $b = Math.min(Zb.L, Math.max(ab * 0.85, Eb)), ac = Zb.u[0] * gb[0] + Zb.u[1] * gb[1], bc = [-Zb.u[1], Zb.u[0]], cc = [0, 0];
if (Math.abs(ac) > 0.12) [1, -1].forEach(function (hc, ic) { var jc = (bc[0] * gb[0] + bc[1] * gb[1]) * _b / 2 * hc; cc[ic] = Math.max(0, ((ac > 0 ? 1 : -1) * hb / 2 - jc) / ac); });
else cc = [hb / 2, hb / 2];
ja(La, zb, [0, 0], [Zb.u[0] * $b, Zb.u[1] * $b], _b, { t0: cc, quebra: $b < Zb.L - 1 });
var dc = Za ? c(Za.barras).filter(function (hc) { return hc.id === Zb.m.id || ($a[hc.id] && $a[hc.id].marca === Zb.m.marca); })[0] : null, ec = Math.min($b * 0.55, Math.max(cc[0], cc[1]) + e(dc && dc.Lw, 40) / 2);
if (dc && dc.dw) { var fc = Math.atan2(-Zb.u[1], Zb.u[0]) * 180 / Math.PI, gc = zb(Zb.u[0] * ec + bc[0] * _b / 2, Zb.u[1] * ec + bc[1] * _b / 2); Bb.push(function () { na(La, gc, fc - 90, dc.dw, dc.Lw); }); }
if (!Db[Zb.m.marca]) { Db[Zb.m.marca] = 1; Cb.push({ p: zb(Zb.u[0] * $b * 0.8, Zb.u[1] * $b * 0.8), l: [ub[Zb.m.marca]] }); }
});
if (kb) {
function foraOffs(Zb, _b) { var $b = Zb >= 0 ? 1 : -1, ac = []; [10, 14, 19, 25, 32, 40].forEach(function (bc) { if (bc > Math.abs(Zb) && bc >= (_b || 0)) ac.push($b * bc); }); [6, 10, 14, 19, 25, 32].forEach(function (bc) { if (bc >= (_b || 0)) ac.push(-$b * bc); }); return ac; }
var Fb = 0;
var Gb = La.E.T.cota, Hb = [];
[-jb, jb].forEach(function (Zb) { [6, 12, 18, 24].forEach(function (_b) { Hb.push({ lado: Zb, off: _b }); }); });
function livreCota(Zb, _b, $b, ac) { var bc = Zb === -jb ? jb * mb : jb * nb, cc = bc + Zb * (_b + Gb) / yb.k; return bb.every(function (dc) { if (eb.indexOf(dc) >= 0) return true; var ec = dc.u[0] * gb[0] + dc.u[1] * gb[1]; if (ec * cc <= 0 || Math.abs(ec) < 0.05) return true; var fc = cc / ec; if (fc > Math.min(dc.L, ab)) return true; var gc = fc * (dc.u[0] * fb[0] + dc.u[1] * fb[1]), hc = u(dc.m, [0, 0, 1]) / 2 / Math.abs(ec) + 15; return $b.every(function (ic) { return Math.abs(gc - ic) > hc + ac / 2 / yb.k; }); }); }
var Ib = j("000", Gb) + 1, Jb = Hb.filter(function (Zb) { return livreCota(Zb.lado, Zb.off, [-kb.Lg / 4, kb.Lg / 4], Ib); })[0], Kb = Hb.filter(function (Zb) { return livreCota(Zb.lado, Zb.off + (Jb && Zb.lado === Jb.lado ? 6 : 0), [0], Ib); })[0] || Hb[1];
function baseDe(Zb) { var _b = Zb === -jb ? jb * mb : jb * nb; return [qb(-kb.Lg / 2, _b), qb(0, _b), qb(kb.Lg / 2, _b)]; }
function offPapel(Zb, _b, $b, ac) { var bc = ac[0] - $b[0], cc = ac[1] - $b[1], dc = f(bc, cc) || 1, ec = cc / dc, fc = -bc / dc, gc = gb[0] * Zb, hc = -gb[1] * Zb; return (ec * gc + fc * hc) >= 0 ? _b : -_b; }
if (Jb) { var Lb = baseDe(Jb.lado).map(function (Zb) { return zb(Zb[0], Zb[1]); }); var Mb = offPapel(Jb.lado, Jb.off, Lb[0], Lb[2]); Fb = Math.abs(La.cadeia(Lb, Mb, [String(Math.round(kb.Lg / 2)), String(kb.Lg - Math.round(kb.Lg / 2))], { offs: foraOffs(Mb) })); }
var Nb = Kb.lado === (Jb || {}).lado ? Math.max(Kb.off, Fb + 6) : Kb.off, Ob = baseDe(Kb.lado).map(function (Zb) { return zb(Zb[0], Zb[1]); });
var Pb = offPapel(Kb.lado, Nb, Ob[0], Ob[2]); La.cadeia([Ob[0], Ob[2]], Pb, [String(kb.Lg)], { offs: foraOffs(Pb, Kb.lado === (Jb || {}).lado ? Fb + 6 : 0) });
var Qb = jb * mb, Rb = qb(kb.Lg / 2, Qb), Sb = qb(kb.Lg / 2, jb * nb);
La.cadeia([zb(Rb[0], Rb[1]), zb(Sb[0], Sb[1])], -jb * 6, [String(kb.hg)], { offs: foraOffs(-jb * 6) });
}
var Tb = Math.min(db.L, ab) * 0.85, Ub = [db.u[0] * Tb + gb[0] * hb / 2 * -jb * 0.5, db.u[1] * Tb + gb[1] * hb / 2 * -jb * 0.5];
Cb.push({ p: zb(Ub[0], Ub[1]), l: [tb] });
if (kb) {
var Vb = qb(kb.Lg * 0.32, jb * (nb - 8));
Cb.push({ p: zb(Vb[0], Vb[1]), l: [vb, "ASTM A36"] });
if (kb.dwPrincipal) { var Wb = qb(-kb.Lg / 2, jb * hb / 2 + jb * 2), Xb = zb(Wb[0], Wb[1]); Bb.push(function () { na(La, Xb, 180, kb.dwPrincipal, kb.Lg); }); }
}
var Yb = zb(0, 0); La.ponto(Yb[0], Yb[1], 0.55);
la(La, yb.xCol, Cb, Ya, yb.yIni);
Bb.forEach(function (Zb) { Zb(); });
ka(La);
if (Va && Va.dim) La.textos(Na.x, yb.yFim + 2, Va.dim, Wa.nota * 0.9, { wmax: Oa - 4 });
if (Va && Va.tipo) X(La, Ab, Va.tipo, Va.vs || []);
ea(La, Ab, "DET-" + Qa, yb.esc, Na.x, Na.y, Oa, Pa);
return yb;
}
function pa(La, Ma, Na, Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va, Wa) {
var Xa = La.E.T, Ya = h(), Za = Xa.nota * 0.85, _a = e(Ua.t, 25), $a = 25, ab = e(Ua.ancoragem, 300), bb = Math.min(ab, 160), cb = 480, db = ha(Ua.chumbador);
var eb = Ta.x0, fb = Ta.x0 + Ta.B, gb = -(_a + $a + bb + 30);
var hb = [eb - 90, gb - 150, fb + 60, cb + 20];
var ib = [Ra.marca + " - " + Ma.perfil(Ra.perfil), Sa.marca + " - " + Ma.perfil(Sa.perfil), "PLACA # " + Y(_a, 1) + " x " + Ta.B + " x " + Ta.L, Ua.nChumb + " CHUMB. Ø " + Ua.chumbador + " F1554 Gr.36", "COM GANCHO, ANCORAGEM " + ab, "GRAUTE NÃO RETRÁTIL e = " + $a];
var jb = 0; ib.forEach(function (zb) { jb = Math.max(jb, j(zb, Za) + 6); });
var kb = Va.reduce(function (zb, Ab) { return zb + Ya.quebrar(typeof Ab === "object" ? Ab.t : Ab, Xa.nota * 0.9, Oa - 4).length; }, 0);
var lb = ia(Na, Oa, Pa, hb, jb, kb * Xa.nota * 0.9 * 1.45 + 4), mb = lb.F, nb = lb.k, ob = La.s.length, pb = [];
Ya.tituloVista(La, Na.x, Na.y, "BASE DA COLUNA TRELIÇADA - ELEVAÇÃO", "ESC 1:" + lb.esc, 1);
var qb = mb(eb - 60, -_a - $a), rb = mb(fb + 40, -_a - $a);
La.linha(qb[0], qb[1], rb[0], rb[1], "MET-CONTEXTO");
La.quebra(mb(eb - 60, gb)[0], mb(eb - 60, gb)[1], mb(fb + 40, gb)[0], mb(fb + 40, gb)[1]);
var sb = mb(eb, -_a); La.hachura(sb[0], sb[1], Ta.B * nb, $a * nb, 0.9, "MET-HACHURA");
var tb = mb(eb, 0); La.ret(tb[0], tb[1], Ta.B * nb, _a * nb, "MET-PERFIL-CORTE");
[[Ra, Ta.xF, Ta.hxF], [Sa, Ta.xN, Ta.hxN]].forEach(function (zb, Ab) {
ja(La, mb, [zb[1], 0], [zb[1], cb], 2 * zb[2], { quebra: true });
pb.push({ p: mb(zb[1] + (Ab ? zb[2] * 0.5 : -zb[2] * 0.5), cb * 0.82), l: [ib[Ab]] });
var Bb = q(zb[0]); if (Bb.forma === "U" || Bb.forma === "Ue") { var Cb = (zb[1] === Ta.xF ? 1 : -1) * (Ta.xF <= Ta.xN ? -1 : 1), Db = zb[1] + Cb * (zb[2] - e(Bb.s.t, 2.65)), Eb = mb(Db, 0), Fb = mb(Db, cb * 0.97); La.linha(Eb[0], Eb[1], Fb[0], Fb[1], "MET-PERFIL"); }
});
var ub = {};
Qa.forEach(function (zb) {
if (zb === Ra || zb === Sa || zb.cls.pre === "BF" || zb.cls.pre === "BN") return;
var Ab = [zb.a[0] * 1000, zb.a[1] * 1000], Bb = [zb.b[0] * 1000, zb.b[1] * 1000]; if (Bb[1] < Ab[1]) { var Cb = Ab; Ab = Bb; Bb = Cb; }
if (Ab[1] > cb * 0.8 || Ab[0] < eb - 50 || Ab[0] > fb + 50) return;
var Db = f(Bb[0] - Ab[0], Bb[1] - Ab[1]), Eb = [(Bb[0] - Ab[0]) / Db, (Bb[1] - Ab[1]) / Db], Fb = Math.min(Db, (cb - Ab[1]) / Math.max(0.2, Eb[1]), 360), Gb = u(zb, [0, 0, 1]);
var Hb = Math.abs(Ab[0] - Ta.xF) < Math.abs(Ab[0] - Ta.xN) ? Ta.hxF : Ta.hxN, Ib = Math.abs(Eb[0]) > 0.1 ? Math.min(Fb * 0.5, Hb / Math.abs(Eb[0])) : 0;
ja(La, mb, [Ab[0] + Eb[0] * Ib, Ab[1] + Eb[1] * Ib], [Ab[0] + Eb[0] * Fb, Ab[1] + Eb[1] * Fb], Gb, { quebra: Fb < Db - 1 });
if (!ub[zb.marca]) { ub[zb.marca] = 1; pb.push({ p: mb(Ab[0] + Eb[0] * Fb * 0.75, Ab[1] + Eb[1] * Fb * 0.75), l: [zb.marca + " - " + Ma.perfil(zb.perfil)] }); ib.push(zb.marca); }
});
var vb = Ta.ch.slice().sort(function (zb, Ab) { return zb - Ab; }), wb = Ta.d / 2;
vb.forEach(function (zb) {
var Ab = mb(zb, 90), Bb = mb(zb, gb + 6); (La._eixosDet = La._eixosDet || []).push([Ab, Bb]);
var Cb = db ? db.arr.h : 3, Db = db ? db.arr.d2 / 2 : wb * 2, Eb = db ? db.m : Ta.d, Fb = db ? db.s / 2 : wb * 1.5, Gb = Cb + Eb + 3 * (db ? db.passo : 2.5);
var Hb = mb(zb, 0); La.retRot(Hb[0], Hb[1], 0, -1, Cb * nb, Db * nb, "MET-SECUNDARIO");
var Ib = mb(zb, Cb); La.retRot(Ib[0], Ib[1], 0, -1, Eb * nb, Fb * nb, "MET-SECUNDARIO");
[-1, 1].forEach(function (Lb) { var Mb = mb(zb + Lb * wb, Gb), Nb = mb(zb + Lb * wb, 0), Ob = mb(zb + Lb * wb, gb + 30); La.linha(Mb[0], Mb[1], Nb[0], Nb[1], "MET-SECUNDARIO"); La.linha(Nb[0], Nb[1], Ob[0], Ob[1], "MET-OCULTA"); });
var Jb = mb(zb - wb, Gb), Kb = mb(zb + wb, Gb); La.linha(Jb[0], Jb[1], Kb[0], Kb[1], "MET-SECUNDARIO");
});
pb.push({ p: mb(vb[1] + qa(db, wb), (db ? db.arr.h + db.m / 2 : 10)), l: ["ARRUELA E PORCA"] });
pb.push({ p: mb(vb[1] + wb, -_a - $a - bb * 0.6), l: [ib[3], ib[4]] });
pb.push({ p: mb(fb - 8, -_a / 2), l: [ib[2], "ASTM A36"] });
pb.push({ p: mb(fb - 20, -_a - $a / 2), l: [ib[5]] });
var xb = mb(0, gb)[1];
La.cadeia([[mb(eb, 0)[0], xb], [mb(vb[0], 0)[0], xb], [mb(vb[1], 0)[0], xb], [mb(fb, 0)[0], xb]], -6, [String(Math.round(vb[0] - eb)), String(Math.round(vb[1] - vb[0])), String(Math.round(fb - vb[1]))], {});
La.cadeia([[mb(eb, 0)[0], xb], [mb(fb, 0)[0], xb]], -12, [String(Ta.B)], {});
var yb = mb(eb - 60, 0)[0];
La.cadeia([[yb, mb(0, -_a - $a)[1]], [yb, mb(0, -_a)[1]], [yb, mb(0, 0)[1]]], -5, [String($a), Y(_a, 1)], {});
na(La, mb(Ta.xF - Ta.hxF, 0), -135, e(Ua.soldaDw, 3), null, { contorno: true, ls: 10 });
la(La, lb.xCol, pb, Za, lb.yIni); ka(La);
La.textos(Na.x, lb.yFim + 2, Va, Xa.nota * 0.9, { wmax: Oa - 4 });
X(La, ob, "placaColuna", Wa);
ea(La, ob, "DET-1", lb.esc, Na.x, Na.y, Oa, Pa);
return lb;
}
function qa(La, Ma) { return La ? La.s / 2 : Ma * 1.5; }
function ra(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = La.E.T, Ua = h(), Va = Ta.nota * 0.85, Wa = Ra.chapa, Xa = e(Ra.alfa, 45) * Math.PI / 180, Ya = e(Wa.b, 140), Za = e(Wa.t, 6.3), _a = e(Wa.e, Ya / 2), $a = e(Ra.d, 12.7);
var ab = [Math.cos(Xa), -Math.sin(Xa)], bb = [Math.sin(Xa), Math.cos(Xa)], cb = [bb[0] * _a, bb[1] * _a], db = 260;
var eb = ha($a >= 15 ? "M16" : "M12"), fb = eb ? eb.arr.h : 3, gb = eb ? eb.m : $a, hb = eb ? eb.s / 2 : $a;
function ib(Kb, Lb, Mb) { return [Kb[0] + ab[0] * Lb + bb[0] * Mb, Kb[1] + ab[1] * Lb + bb[1] * Mb]; }
var jb = [[0, -60], [0, 60], ib([0, 0], Za, Ya), ib(cb, db, 0), ib(cb, -(fb + 2 * gb + 20), 0), ib([0, 0], 0, Ya)];
var kb = [Math.min.apply(null, jb.map(function (Kb) { return Kb[0]; })) - 60, Math.min.apply(null, jb.map(function (Kb) { return Kb[1]; })) - 50, Math.max.apply(null, jb.map(function (Kb) { return Kb[0]; })) + 30, Math.max.apply(null, jb.map(function (Kb) { return Kb[1]; })) + 50];
var lb = [Qa.marca + " - " + Ma.perfil(Qa.perfil) + " ROSCADA", "CHAPA # " + Y(Za, 1) + " x " + Y(Ya, 0) + " (A36)", "ARRUELA, PORCA E CONTRAPORCA"];
var mb = 0; lb.forEach(function (Kb) { mb = Math.max(mb, j(Kb, Va) + 6); });
var nb = Sa.reduce(function (Kb, Lb) { return Kb + Ua.quebrar(typeof Lb === "object" ? Lb.t : Lb, Ta.nota * 0.9, Oa - 4).length; }, 0);
var ob = ia(Na, Oa, Pa, kb, mb, nb * Ta.nota * 0.9 * 1.45 + 4), pb = ob.F, qb = ob.k, rb = La.s.length;
Ua.tituloVista(La, Na.x, Na.y, "FIXAÇÃO TÍPICA DO CONTRAVENTO EM BARRA REDONDA", "ESC 1:" + ob.esc, 5);
var sb = Math.max(Math.abs(kb[1]), Math.abs(kb[3])) - 20, tb = pb(0, kb[3] - 20), ub = pb(0, kb[1] + 20), vb = pb(-30, kb[3] - 20), wb = pb(-30, kb[1] + 20); void sb;
La.linha(tb[0], tb[1], ub[0], ub[1], "MET-PERFIL"); La.linha(vb[0], vb[1], wb[0], wb[1], "MET-CONTEXTO");
La.quebra(vb[0], vb[1], tb[0], tb[1]); La.quebra(wb[0], wb[1], ub[0], ub[1]);
La.poli([[0, 0], ib([0, 0], 0, Ya), ib([0, 0], Za, Ya), ib([0, 0], Za, 0)].map(function (Kb) { return pb(Kb[0], Kb[1]); }), "MET-PERFIL-CORTE", true);
var xb = -(fb + 2 * gb + 3 * (eb ? eb.passo : 2)), yb = ib(cb, xb, 0), zb = ib(cb, db, 0);
ja(La, pb, yb, zb, $a, { quebra: true, fecha: true, cam: "MET-SECUNDARIO" });
var Ab = pb(cb[0], cb[1]);
La.retRot(Ab[0], Ab[1], -ab[0], ab[1], fb * qb, (eb ? eb.arr.d2 / 2 : $a) * qb, "MET-SECUNDARIO");
var Bb = pb(cb[0] - ab[0] * fb, cb[1] - ab[1] * fb); La.retRot(Bb[0], Bb[1], -ab[0], ab[1], gb * qb, hb * qb, "MET-SECUNDARIO");
var Cb = pb(cb[0] - ab[0] * (fb + gb), cb[1] - ab[1] * (fb + gb)); La.retRot(Cb[0], Cb[1], -ab[0], ab[1], gb * qb, hb * qb, "MET-SECUNDARIO");
var Db = pb(0, 0), Eb = pb(cb[0], cb[1]), Fb = pb(bb[0] * Ya, bb[1] * Ya);
var Gb = ib([0, 0], 0, 0), Hb = ib(cb, 0, 0), Ib = ib([0, 0], 0, Ya);
La.cadeia([pb(Gb[0], Gb[1]), pb(Hb[0], Hb[1]), pb(Ib[0], Ib[1])], 9, [String(Math.round(_a)), String(Math.round(Ya - _a))], {});
void Db; void Eb; void Fb;
na(La, pb(0, bb[1] * Ya * 0.5 > 0 ? 10 : -10), 180, e(Ra.solda, 5), null, { ls: 10 });
var Jb = [{ p: pb(ib(cb, db * 0.7, 0)[0], ib(cb, db * 0.7, 0)[1]), l: [lb[0]] }, { p: pb(ib([0, 0], Za / 2, Ya * 0.85)[0], ib([0, 0], Za / 2, Ya * 0.85)[1]), l: [lb[1]] }, { p: pb(ib(cb, -(fb + gb), 0)[0], ib(cb, -(fb + gb), 0)[1]), l: [lb[2]] }];
la(La, ob.xCol, Jb, Va, ob.yIni); ka(La);
La.textos(Na.x, ob.yFim + 2, Sa, Ta.nota * 0.9, { wmax: Oa - 4 });
ea(La, rb, "DET-5", ob.esc, Na.x, Na.y, Oa, Pa);
}
function sa(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = Na.tr, Sa = Ra.tipico;
var Ta = (Oa.w - 12) / 3, Ua = (Oa.h - La.reservaBaixo - 8) * 0.62 / 2, Va = Pa.nota;
function Wa(Xc) { return { x: Oa.x + 4 + (Xc % 3) * (Ta + 2), y: Oa.y + 2 + Math.floor(Xc / 3) * (Ua + 4) }; }
var Xa = M(Na, Sa, ["COL", "TES"]);
function Ya(Xc, Yc, Zc, _c, $c) {
var ad = Wa(Xc), bd = _c[2] - _c[0], cd = _c[3] - _c[1], dd = x(w("detalhe"), bd, cd, Ta - 30, Ua - 40), ed = 1000 / dd;
Qa.tituloVista(Ma, ad.x, ad.y, Zc, "ESC 1:" + dd, Yc);
var fd = ad.x + 14, gd = ad.y + 18 + cd * ed;
function hd(md) { return fd + (md - _c[0]) * ed; } function id(md) { return gd - (md - _c[1]) * ed; }
var jd = [hd(_c[0]), id(_c[3]), hd(_c[2]), id(_c[1])];
N(Ma, Na, Xa, hd, id, ed, jd, {});
Ma.ret(jd[0], jd[1], jd[2] - jd[0], jd[3] - jd[1], "MET-FINA", ' stroke-dasharray="1.5 1"');
var kd = {};
Xa.forEach(function (md) {
var nd = y([hd(md.a[0]), id(md.a[1])], [hd(md.b[0]), id(md.b[1])], [jd[0] + 3, jd[1] + 3, jd[2] - 3, jd[3] - 3]); if (!nd || kd[md.marca]) return;
if (f(nd[1][0] - nd[0][0], nd[1][1] - nd[0][1]) < 6) return;
if (A(Ma, nd[0], nd[1], md.marca + " " + La.perfil(md.perfil), Va * 0.85, { raio: 14, J: [jd[0] + 1, jd[1] + 1, jd[2] - 1, jd[3] - 1] }) || A(Ma, nd[0], nd[1], md.marca, Va * 0.85, { raio: 10, J: [jd[0] + 1, jd[1] + 1, jd[2] - 1, jd[3] - 1] })) kd[md.marca] = 1;
});
if ($c && $c.dim) { var ld = Ma.s.length; Ma.textos(ad.x, jd[3] + 4, $c.dim.concat($c.pend ? [{ t: "A DIMENSIONAR: " + $c.pend, cor: b }] : []), Va * 0.9, { wmax: Ta - 4 }); X(Ma, ld, $c.tipo, $c.vs || []); }
else if ($c) Ma.textos(ad.x, jd[3] + 4, [{ t: "A DIMENSIONAR: " + $c, cor: b }], Va * 0.9, { wmax: Ta - 4 });
return { X: hd, Y: id, J: jd, s: ed, cl: ad };
}
var Za = Xa.filter(function (Xc) { return Xc.cls.pre === "BF"; }).sort(function (Xc, Yc) { return Xc.a[0] - Yc.a[0]; })[0];
var _a = Xa.filter(function (Xc) { return Xc.cls.pre === "BN"; }).sort(function (Xc, Yc) { return Xc.a[0] - Yc.a[0]; })[0];
var $a = Xa.filter(function (Xc) { return Xc.cls.pre === "BI"; })[0], ab = Xa.filter(function (Xc) { return Xc.cls.pre === "BS"; })[0];
var bb = Za ? Za.a[0] : 0, cb = _a ? _a.a[0] - bb : 0.6, db = Za ? Math.max(Za.a[1], Za.b[1]) : 6;
var eb = W(Na, "placaColuna"), fb = eb[0] && Za && _a ? aa(Za, _a, eb[0].l) : null;
var gb = Za && (q(Za).forma === "U" || q(Za).forma === "Ue");
if (fb) pa(Ma, La, Wa(0), Ta, Ua, Xa, Za, _a, fb, eb[0].l, ["PLACA ÚNICA SOB OS BANZOS, 1 CHUMBADOR POR BANZO E SOLDA DO BANZO NA PLACA: DIMENSIONADOS (PLANTA NO DETALHE 1A).", "GRAUTE NÃO RETRÁTIL 25 mm (20 A 50 mm) SOB A PLACA, DEPOIS DO NIVELAMENTO."].concat(gb ? [ca(Za)] : []), eb);
else {
var hb = Ya(0, 1, "BASE DA COLUNA TRELIÇADA",[bb - 0.25, -0.12, bb + cb + 0.25, 0.7], fb
? { dim: ["PLACA ÚNICA SOB OS BANZOS, 1 CHUMBADOR POR BANZO E SOLDA DO BANZO NA PLACA: DIMENSIONADOS (VER O DETALHE 1A).", "GRAUTE NÃO RETRÁTIL 25 mm (20 A 50 mm) SOB A PLACA."], tipo: "placaColuna", vs: eb }
: "PLACA DE BASE, CHUMBADORES (QUANT., Ø, ANCORAGEM), SOLDA DO BANZO NA PLACA. GRAUTE NÃO RETRÁTIL 25 mm (20 A 50 mm) SOB A PLACA.");
var ib = fb ? e(eb[0].l.t, 25) / 1000 : 0, jb = hb.Y(-(ib + 0.025));
Ma.linha(hb.J[0] + 1, jb, hb.J[2] - 1, jb, "MET-CONTEXTO");
var kb = "TOPO DA FUNDAÇÃO / GRAUTE", lb = j(kb, Va * 0.8), mb = jb + Math.max(Va, (hb.J[3] - jb) / 2 + Va * 0.3), nb = Math.max(hb.J[0] + 3, (hb.J[0] + hb.J[2]) / 2 - lb / 2);
Ma.hachura(hb.J[0] + 1, jb, hb.J[2] - hb.J[0] - 2, hb.J[3] - jb - 1, 1.6, "MET-HACHURA", [[nb - 1, mb - Va * 0.8, nb + 1 + lb, mb + 0.8]]);
if (fb) {
var ob = Ma.s.length, pb = Math.max(hb.J[0] + 1, hb.X(fb.x0 / 1000)), qb = Math.min(hb.J[2] - 1, hb.X((fb.x0 + fb.B) / 1000));
Ma.ret(pb, hb.Y(0), qb - pb, hb.Y(-ib) - hb.Y(0), "MET-PERFIL-CORTE");
fb.ch.forEach(function (Xc) { var Yc = hb.X(Xc / 1000); if (Yc > hb.J[0] + 1 && Yc < hb.J[2] - 1) Ma.linha(Yc, hb.Y(0.03), Yc, hb.J[3] - 1, "MET-SECUNDARIO"); });
X(Ma, ob, "placaColuna", eb);
} else [Za, _a].forEach(function (Xc) { if (!Xc) return; var Yc = u(Xc, [0, 0, 1]) / 1000 * hb.s, Zc = hb.X(Xc.a[0]); Ma.poli([[Zc - Yc / 2 - 4, hb.Y(0)], [Zc + Yc / 2 + 4, hb.Y(0)], [Zc + Yc / 2 + 4, jb], [Zc - Yc / 2 - 4, jb]], "MET-PEND", true); });
Ma.texto(nb, mb, kb, Va * 0.8, {});
}
var rb = (Na.r && Na.r.modelo && Na.r.modelo.noInfo) || {};
function sb(Xc) { var Yc = Xc && rb[Xc.o.no]; return Yc && Yc.P ? [Yc.P[0], Yc.P[1], Yc.P[2]] : null; }
function tb(Xc) { var Yc = Na.membros.filter(function (Zc) { return Math.abs(Zc.a[2] - Xc[2]) < 0.05 && Math.abs(Zc.b[2] - Xc[2]) < 0.05; }); return Yc.length ? Yc : Xa; }
var ub = null;
if ($a) {
var vb = $a.a[0] + ($a.b[0] - $a.a[0]) * 0.4, wb = $a.b[0] - $a.a[0], xb = $a.b[1] - $a.a[1], yb = f(wb, xb), zb = [];
Xa.forEach(function (Xc) { if (Xc.cls.pre === "M") [Xc.a, Xc.b].forEach(function (Yc) { if (Math.abs((Yc[0] - $a.a[0]) * xb - (Yc[1] - $a.a[1]) * wb) / yb < 0.01) zb.push(Yc); }); });
zb.sort(function (Xc, Yc) { return Math.abs(Xc[0] - vb) - Math.abs(Yc[0] - vb); }); ub = zb[0];
}
var Ab = _(Na, ["BI"]);
var Bb = Ab && sb(Ab) ? { dim: $(Na, Ab).concat(["ELETRODO E70XX; RECORTE DAS PONTAS (BOCA DE LOBO) - NBR 16239."]), tipo: "noChapa", vs: [{ l: { nome: "Nó " + Ab.o.no }, razao: Ab.rz }] } : null;
if (Bb && oa(Ma, La, Wa(1), Ta, Ua, 2, "NÓ TÍPICO DA TESOURA (BANZO INFERIOR)", sb(Ab), tb(sb(Ab)), Ab, Bb)) { }
else if (ub) Ya(1, 2, "NÓ TÍPICO DA TESOURA (BANZO INFERIOR)", [ub[0] - 0.42, ub[1] - 0.18, ub[0] + 0.42, ub[1] + 0.5], Ab
? { dim: $(Na, Ab).concat(["ELETRODO E70XX; RECORTE DAS PONTAS (BOCA DE LOBO) - NBR 16239."]), tipo: "noChapa", vs: [{ l: { nome: "Nó " + Ab.o.no }, razao: Ab.rz }] }
: "SOLDA DE FILETE EM TODO O CONTORNO DAS BARRAS (PERNA E ELETRODO), RECORTE DAS PONTAS (BOCA DE LOBO) - NBR 16239.");
var Cb = _(Na, ["BF", "BN"], function (Xc) { return Xc[1] >= db - 1.6; }), Db = null;
if (Cb) c(Na.r.ligDim && Na.r.ligDim.modelo && Na.r.ligDim.modelo.enrijecedores).forEach(function (Xc) { if (Xc.no === Cb.o.no) Db = Xc; });
var Eb = Cb && sb(Cb) ? { dim: $(Na, Cb).concat([Db ? "2 ENRIJECEDORES " + Y(Db.t * 1000, 1) + " x " + Y(Db.h * 1000, 0) + " x " + Y(Db.comprimento * 1000, 0) + " mm (ASTM A36) DENTRO DO " + Db.U + ", NAS BORDAS DA CHAPA; SOLDA " + Db.soldaAlma.dw + " mm NA ALMA E " + Db.soldaAbas.dw + " mm NAS ABAS (DETALHE 11)." : "ALMA DO U SEM ENRIJECEDOR NESTE NÓ (A ALMA RESISTE SOZINHA)."]).concat(gb ? [ca(Za)] : []), tipo: "noChapa", vs: [{ l: { nome: "Nó " + Cb.o.no }, razao: Cb.rz }] } : null;
if (Eb && oa(Ma, La, Wa(2), Ta, Ua, 3, "NÓ COLUNA - TESOURA (JOELHO)", sb(Cb), tb(sb(Cb)), Cb, Eb)) { }
else Ya(2, 3, "NÓ COLUNA - TESOURA (JOELHO)", [bb - 0.25, db - 1.55, bb + cb + 0.55, db + 0.3], Cb
? { dim: $(Na, Cb).concat([Db ? "2 ENRIJECEDORES " + Y(Db.t * 1000, 1) + " x " + Y(Db.h * 1000, 0) + " x " + Y(Db.comprimento * 1000, 0) + " mm (ASTM A36) DENTRO DO " + Db.U + ", NAS BORDAS DA CHAPA; SOLDA " + Db.soldaAlma.dw + " mm NA ALMA E " + Db.soldaAbas.dw + " mm NAS ABAS (DETALHE 11)." : "ALMA DO U SEM ENRIJECEDOR NESTE NÓ (A ALMA RESISTE SOZINHA)."]), tipo: "noChapa", vs: [{ l: { nome: "Nó " + Cb.o.no }, razao: Cb.rz }] }
: "LIGAÇÃO DO BANZO SUPERIOR E DO BANZO INFERIOR NA COLUNA (CHAPA, SOLDA OU PARAFUSOS) - ESFORÇOS NO MEMORIAL.");
var Fb = Wa(3), Gb = Na.membros.filter(function (Xc) { return Xc.cls.conj === "TER"; }).sort(function (Xc, Yc) { return Yc.massa - Xc.massa; })[0];
Qa.tituloVista(Ma, Fb.x, Fb.y, "FIXAÇÃO DA TERÇA NO BANZO SUPERIOR (CLIP)", "ESC 1:" + w("clip")[0], 4);
if (Gb && ab) {
var Hb = 1 / w("clip")[0], Ib = q(Gb), Jb = u(ab, [0, 0, 1]) * Hb, Kb = Ib.hy * Hb, Lb = Ib.bz * Hb;
var Mb = Fb.x + 30, Nb = Fb.y + 22 + Kb;
Ma.linha(Fb.x + 6, Nb, Fb.x + 6 + 80, Nb, "MET-PRINCIPAL"); Ma.linha(Fb.x + 6, Nb + Jb, Fb.x + 6 + 80, Nb + Jb, "MET-PRINCIPAL");
Ma.quebra(Fb.x + 6, Nb - 1.5, Fb.x + 6, Nb + Jb + 1.5); Ma.quebra(Fb.x + 86, Nb - 1.5, Fb.x + 86, Nb + Jb + 1.5);
da(Ma, Gb, Mb + Lb / 2, Nb - Kb / 2, Hb);
var Ob = W(Na, "clip"), Pb = Ob[0] && Ob[0].l.dimensoes, Qb = Pb ? /L\s*([\d.,]+)\s*X\s*([\d.,]+)\s*X\s*([\d.,]+)/i.exec(String(Pb.cat)) : null;
var Rb = Qb ? +Qb[1].replace(",", ".") : 0, Sb = Qb ? +Qb[2].replace(",", ".") : 0, Tb = Qb ? +Qb[3].replace(",", ".") : 0, Ub = Ma.s.length;
var Vb = Mb - 0.6, Wb = Qb ? Math.min(Rb * Hb, Kb) : Math.min(Kb * 0.6, 22), Xb = Qb ? Math.max(0.6, Tb * Hb) : 0.6, Yb = Qb ? Sb * Hb : 14;
Ma.poli([[Vb, Nb - Wb], [Vb - Xb, Nb - Wb], [Vb - Xb, Nb - Xb], [Vb - Yb, Nb - Xb], [Vb - Yb, Nb], [Vb, Nb]], "MET-PERFIL", true);
if (Qb) { var Zb = Nb - Math.min(e(Pb.h, Rb / 2), Rb - 10) * Hb; Ma.linha(Vb - Xb - 3, Zb, Mb + 3, Zb, "MET-SECUNDARIO"); }
Ma.cota(Mb, Nb - Kb - 4, Mb + Lb, Nb - Kb - 4, 0, String(Math.round(Ib.bz)), { foraSeUnico: true });
Ma.cota(Mb + Lb + 5, Nb, Mb + Lb + 5, Nb - Kb, 0, String(Math.round(Ib.hy)), { foraSeUnico: true });
Ma.chamada(Vb - 7, Nb - Xb, Mb + Lb + 20, Nb - Kb * 0.55, Qb ? ["CLIP " + U(Pb.cat) + " x " + Pb.comprimento + " mm"] : ["CLIP (CANTONEIRA OU CHAPA DOBRADA)", { t: "A DIMENSIONAR", cor: b }], { dir: 1 });
Ma.chamada(Mb + Lb * 0.6, Nb - Kb + 0.3, Mb + Lb + 20, Nb - Kb - 6, [Gb.marca + " - " + La.perfil(Gb.perfil)], { dir: 1 });
Ma.chamada(Fb.x + 70, Nb + Jb, Fb.x + 92, Nb + Jb + 9, [ab.marca + " - " + La.perfil(ab.perfil) + " (BANZO SUPERIOR)"], { dir: 1 });
if (Qb) {
Ma.textos(Fb.x, Fb.y + Ua - 20, ["CLIP " + U(Pb.cat) + " x " + Pb.comprimento + " mm SOLDADO NO BANZO (FILETE " + Pb.solda + " mm); " + Pb.n + " PARAFUSOS " + Pb.parafuso + " " + Pb.classe + " NA ALMA DA TERÇA - DIMENSIONADO.",
V(Ob, function (Xc) { var Yc = Xc.l.dimensoes || {}; return U(Yc.cat) + " x " + Yc.comprimento + " / " + Yc.n + " " + Yc.parafuso; })], Va * 0.9, { wmax: Ta - 4 });
X(Ma, Ub, "clip", Ob);
} else Ma.textos(Fb.x, Fb.y + Ua - 14, [{ t: "A DIMENSIONAR: CLIP, PARAFUSOS (QUANT., Ø, CLASSE) E A SOLDA DO CLIP NO BANZO.", cor: b }], Va * 0.9, { wmax: Ta - 4 });
}
var _b = Wa(4), $b = Na.membros.filter(function (Xc) { return Xc.cls.conj === "CTV"; })[0], ac = W(Na, "contravento"), bc = ac[0] && ac[0].l.dimensoes;
if ($b && bc && bc.chapa) { var cc = ac, dc = bc, ec = Ma.s.length; ra(Ma, La, _b, Ta, Ua, $b, dc, ["BARRA Ø " + Y(dc.d, 1) + " mm ROSCADA; CHAPA DE APOIO DA PORCA " + Y(dc.chapa.b, 0) + " x " + Y(dc.chapa.t, 1) + " mm (ASTM A36) SOLDADA (FILETE " + dc.solda + " mm) - DIMENSIONADO. TENSIONAR NA MONTAGEM APÓS O PRUMO.",
V(cc, function (Xc) { var Yc = Xc.l.dimensoes || {}; return "Ø " + Y(Yc.d, 1) + " / " + Y((Yc.chapa || {}).b, 0) + " x " + Y((Yc.chapa || {}).t, 1); })]); X(Ma, ec, "contravento", cc); }
else {
Qa.tituloVista(Ma, _b.x, _b.y, "FIXAÇÃO TÍPICA DO CONTRAVENTO EM BARRA REDONDA", "SEM ESCALA", 5);
if ($b) {
var cc = W(Na, "contravento"), dc = cc[0] && cc[0].l.dimensoes, ec = Ma.s.length;
var fc = _b.x + 20, gc = _b.y + 30;
Ma.ret(fc, gc, 8, 44, "MET-PRINCIPAL"); Ma.poli([[fc + 8, gc + 10], [fc + 30, gc + 10], [fc + 30, gc + 28], [fc + 8, gc + 28]], "MET-PERFIL", false);
var hc = 38 * Math.PI / 180, ic = fc + 22, jc = gc + 19, kc = 70;
Ma.linha(ic, jc, ic + Math.cos(hc) * kc, jc + Math.sin(hc) * kc, "MET-CONTRAVENTO");
Ma.ret(ic + Math.cos(hc) * 3 - 1.5, jc + Math.sin(hc) * 3 - 1.5, 3, 3, "MET-FINA");
Ma.chamada(fc + 28, gc + 12, fc + 52, gc + 2, dc && dc.chapa ? ["CHAPA DE APOIO " + Y(dc.chapa.b, 0) + " x " + Y(dc.chapa.t, 1) + " mm"] : ["CHAPA DE LIGAÇÃO (GUSSET)", { t: "A DIMENSIONAR", cor: b }], {});
Ma.chamada(ic + Math.cos(hc) * 40, jc + Math.sin(hc) * 40, ic + 64, jc + 48, [$b.marca + " - " + La.perfil($b.perfil) + " ROSCADA", "PORCA + CONTRAPORCA + ARRUELA"], {});
if (dc && dc.chapa) {
Ma.textos(_b.x, _b.y + Ua - 20, ["BARRA Ø " + Y(dc.d, 1) + " mm ROSCADA; CHAPA DE APOIO DA PORCA " + Y(dc.chapa.b, 0) + " x " + Y(dc.chapa.t, 1) + " mm (ASTM A36) SOLDADA (FILETE " + dc.solda + " mm) - DIMENSIONADO. TENSIONAR NA MONTAGEM APÓS O PRUMO.",
V(cc, function (Xc) { var Yc = Xc.l.dimensoes || {}; return "Ø " + Y(Yc.d, 1) + " / " + Y((Yc.chapa || {}).b, 0) + " x " + Y((Yc.chapa || {}).t, 1); })], Va * 0.9, { wmax: Ta - 4 });
X(Ma, ec, "contravento", cc);
} else Ma.textos(_b.x, _b.y + Ua - 14, [{ t: "A DIMENSIONAR: CHAPA, ROSCA E SOLDA. TENSIONAR NA MONTAGEM (PORCA E CONTRAPORCA) APÓS O PRUMO.", cor: b }], Va * 0.9, { wmax: Ta - 4 });
}
}
var lc = Wa(5), mc = Za || _a;
if (mc && fb) {
var nc = eb[0].l, oc = fb, pc = e(nc.t, 25), qc = e(nc.ancoragem, 300);
var rc = x(w("detalhe"), (2 * oc.B + 300) / 1000, Math.max(oc.L + 40, pc + 25 + qc + 60) / 1000, Ta - 40, Ua - 50), sc = 1 / rc;
Qa.tituloVista(Ma, lc.x, lc.y, "1A  PLACA DE BASE DA COLUNA TRELIÇADA - PLANTA E CORTE", "ESC 1:" + rc);
var tc = Ma.s.length, uc = oc.B * sc, vc = oc.L * sc, wc = lc.x + 16, xc = lc.y + 24;
var yc = function (Xc) { return wc + (Xc - oc.x0) * sc; }, zc = oc.ch.slice().sort(function (Xc, Yc) { return Xc - Yc; });
Ma.ret(wc, xc, uc, vc, "MET-PERFIL");
[[oc.xF, oc.hxF], [oc.xN, oc.hxN]].forEach(function (Xc) { Ma.ret(yc(Xc[0] - Xc[1]), xc + vc / 2 - oc.hz * sc, 2 * Xc[1] * sc, 2 * oc.hz * sc, "MET-PRINCIPAL"); });
zc.forEach(function (Xc) { Ma.furo(yc(Xc), xc + vc / 2, (oc.d + 6) / 2 * sc); });
Ma.cota(wc, xc + vc + 6, wc + uc, xc + vc + 6, 0, String(oc.B), { foraSeUnico: true });
Ma.cota(wc - 6, xc + vc, wc - 6, xc, 0, String(oc.L), { foraSeUnico: true });
Ma.cota(yc(zc[0]), xc + vc + 12, yc(zc[1]), xc + vc + 12, 0, String(Math.round(zc[1] - zc[0])), { foraSeUnico: true });
var Ac = wc + uc + 30, Bc = xc + 10, Cc = Math.max(0.8, pc * sc), Dc = 25 * sc, Ec = Math.min(qc * sc, Ua - 60), Fc = Ac + uc / 2;
var Gc = function (Xc) { return Ac + (Xc - oc.x0) * sc; };
Ma.ret(Ac, Bc, uc, Cc, "MET-PERFIL-CORTE");
[[oc.xF, oc.hxF], [oc.xN, oc.hxN]].forEach(function (Xc) { Ma.ret(Gc(Xc[0] - Xc[1]), Bc - 12, 2 * Xc[1] * sc, 12, "MET-PRINCIPAL"); });
Ma.hachura(Ac, Bc + Cc, uc, Dc, 1.0, "MET-HACHURA");
Ma.linha(Ac - 8, Bc + Cc + Dc, Ac + uc + 8, Bc + Cc + Dc, "MET-CONTEXTO");
zc.forEach(function (Xc) { var Yc = Gc(Xc), Zc = Yc < Fc ? 1 : -1; Ma.linha(Yc, Bc - 3, Yc, Bc + Cc + Dc + Ec, "MET-SECUNDARIO"); Ma.linha(Yc, Bc + Cc + Dc + Ec, Yc + Zc * 5, Bc + Cc + Dc + Ec, "MET-SECUNDARIO"); });
Ma.cota(Ac + uc + 6, Bc + Cc + Dc, Ac + uc + 6, Bc + Cc + Dc + Ec, 0, String(qc), { foraSeUnico: true });
Ma.textos(lc.x, Math.max(xc + vc + 20, Bc + Cc + Dc + Ec + 6), [
"PLACA " + oc.B + " x " + oc.L + " x " + Y(pc, 1) + " mm - ASTM A36 (ESPESSURA DIMENSIONADA; FORMA: BALANÇO 75 mm E BORDA DO CHUMBADOR)",
nc.nChumb + " CHUMBADORES Ø " + nc.chumbador + " ASTM F1554 Gr.36 COM GANCHO (1 POR BANZO), ANCORAGEM " + qc + " mm; FUROS Ø " + Math.round(oc.d + 6) + " mm + ARRUELA DE CHAPA",
"SOLDA DO BANZO NA PLACA: FILETE " + e(nc.soldaDw, 3) + " mm NO CONTORNO; GRAUTE NÃO RETRÁTIL 25 mm (20 A 50 mm), DEPOIS DO NIVELAMENTO",
eb.length > 1 ? "PLACAS DO CÁLCULO (t / CHUMBADOR / ANCORAGEM - QUANT.): " + eb.map(function (Xc) { return Y(Xc.l.t, 1) + " / " + Xc.l.chumbador + " / " + Xc.l.ancoragem + " - " + Xc.n; }).join("; ") + ". DESENHADA: A MAIS SOLICITADA; A FORMA DAS OUTRAS PELA MESMA REGRA." : ""], Va * 0.9, { wmax: Ta - 4 });
X(Ma, tc, "placaColuna", eb);
} else if (mc) {
var Hc = q(mc), Ic = (Na.bases.filter(function (Xc) { return Xc.dim; })[0] || {}).dim, Jc = !Ic;
var Kc = Jc ? { B: Math.round(Hc.bz + 2 * 60), L: Math.round(Hc.hy + 2 * 60), t: 16, d: 19.05, id: "3/4\"", borda: 40, anc: 300 } : { B: e(Ic.B, 0), L: e(Ic.L, 0), t: e(Ic.t, 0), d: e((Ic.chumbadores || {}).d, 19.05), id: d((Ic.chumbadores || {}).id), borda: e((Ic.chumbadores || {}).borda, 40), anc: e((Ic.chumbadores || {}).ancoragem, 300) };
var rc = x(w("placa"), Kc.B * 2 / 1000 + 0.25, (Kc.L + 60) / 1000, Ta - 40, Ua - 50), sc = 1 / rc, Lc = Jc ? b : null, Mc = Jc ? " (PARTIDA)" : "";
Qa.tituloVista(Ma, lc.x, lc.y, "1A  PLACA DE BASE DO BANZO - PLANTA E CORTE", "ESC 1:" + rc + (Jc ? " - DIMENSÕES DE PARTIDA" : ""));
var uc = Kc.B * sc, vc = Kc.L * sc, wc = lc.x + 16, xc = lc.y + 22;
Ma.ret(wc, xc, uc, vc, "MET-PERFIL");
da(Ma, mc, wc + uc / 2, xc + vc / 2, sc);
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (Xc) { Ma.furo(wc + uc / 2 + Xc[0] * (Kc.B / 2 - Kc.borda) * sc, xc + vc / 2 + Xc[1] * (Kc.L / 2 - Kc.borda) * sc, (Kc.d + 6) / 2 * sc); });
Ma.cota(wc, xc + vc + 6, wc + uc, xc + vc + 6, 0, String(Kc.B) + Mc, { foraSeUnico: true });
Ma.cota(wc - 6, xc + vc, wc - 6, xc, 0, String(Kc.L) + Mc, { foraSeUnico: true });
var Ac = wc + uc + 34, Bc = xc + 8, Nc = Math.max(0.8, Kc.t * sc), Dc = 25 * sc, Ec = Math.min(Kc.anc * sc, Ua - 60);
Ma.ret(Ac, Bc, uc, Nc, "MET-PERFIL-CORTE");
Ma.ret(Ac + uc / 2 - Hc.bz * sc / 2, Bc - 14, Hc.bz * sc, 14, "MET-PRINCIPAL");
Ma.hachura(Ac, Bc + Nc, uc, Dc, 1.0, "MET-HACHURA");
Ma.linha(Ac - 8, Bc + Nc + Dc, Ac + uc + 8, Bc + Nc + Dc, "MET-CONTEXTO");
[-1, 1].forEach(function (Xc) { var Yc = Ac + uc / 2 + Xc * (Kc.B / 2 - Kc.borda) * sc; Ma.linha(Yc, Bc - 3, Yc, Bc + Nc + Dc + Ec, "MET-SECUNDARIO"); Ma.linha(Yc, Bc + Nc + Dc + Ec, Yc - Xc * 5, Bc + Nc + Dc + Ec, "MET-SECUNDARIO"); });
Ma.cota(Ac + uc + 6, Bc + Nc + Dc, Ac + uc + 6, Bc + Nc + Dc + Ec, 0, String(Kc.anc) + Mc, { foraSeUnico: true });
Ma.textos(lc.x, Math.max(xc + vc + 16, Bc + Nc + Dc + Ec + 6), [
{ t: "PLACA " + Kc.B + " x " + Kc.L + " x " + Kc.t + " mm" + Mc + " - ASTM A36", cor: Lc },
{ t: "4 CHUMBADORES Ø " + Kc.id + " COM GANCHO, ANCORAGEM " + Kc.anc + " mm" + Mc + "; FUROS Ø " + Math.round(Kc.d + 6) + " mm + ARRUELA DE CHAPA", cor: Lc },
"GRAUTE NÃO RETRÁTIL 25 mm (20 A 50 mm), DEPOIS DO NIVELAMENTO",
{ t: Jc ? "DIMENSÕES DE PARTIDA - A DIMENSIONAR COM AS REAÇÕES DO QUADRO DE CARGAS (FOLHA 01) ANTES DE FABRICAR" : "DIMENSIONADA PELO CÁLCULO (VER O MEMORIAL)", cor: Lc }], Va * 0.9, { wmax: Ta - 4 });
}
var Oc = Oa.y + 2 + 2 * (Ua + 4) + 6, Pc = {}, Qc = [];
Na.membros.forEach(function (Xc) { if (!Pc[Xc.perfil]) { Pc[Xc.perfil] = 1; Qc.push(Xc); } });
Qc.sort(function (Xc, Yc) { return q(Yc).hy - q(Xc).hy; });
var Rc = w("secoes")[0], Sc = 1 / Rc;
var Tc = Math.max.apply(null, Qc.map(function (Xc) { return q(Xc).hy; })) * Sc;
if (Tc > Oa.y + Oa.h - La.reservaBaixo - Oc - 30) { var Uc = w("secoes")[1]; Tc *= Rc / Uc; Rc = Uc; Sc = 1 / Uc; }
Qa.tituloVista(Ma, Oa.x + 4, Oc, "SEÇÕES DOS PERFIS USADOS", "ESC 1:" + Rc, 6);
var Vc = Oa.x + 10, Wc = Oc + 16 + Tc / 2;
Qc.forEach(function (Xc) {
var Yc = q(Xc), Zc = Math.max(Yc.bz * Sc, j(La.perfil(Xc.perfil), Va * 0.85) * 0.5);
var _c = Math.max(Yc.bz * Sc + 8, j(La.perfil(Xc.perfil), Va * 0.85) + 4, j(String(Math.round(Yc.hy)), Va) + Yc.bz * Sc + 12);
if (Vc + _c > Oa.x + Oa.w - 4) return;
da(Ma, Xc, Vc + _c / 2, Wc, Sc);
if (Yc.forma !== "circ") Ma.cota(Vc + _c / 2 - Yc.bz * Sc / 2 - 3, Wc + Yc.hy * Sc / 2, Vc + _c / 2 - Yc.bz * Sc / 2 - 3, Wc - Yc.hy * Sc / 2, 0, String(Math.round(Yc.hy)), { foraSeUnico: true });
Ma.texto(Vc + _c / 2, Wc + Tc / 2 + 7, La.perfil(Xc.perfil), Va * 0.85, { al: "C" });
Ma.texto(Vc + _c / 2, Wc + Tc / 2 + 11, i(Xc.aco), Va * 0.75, { al: "C" });
Vc += _c + 4; void Zc;
});
return { escala: "INDICADA" };
}
var ta = { placaColuna: "PLACA DA COLUNA TRELIÇADA", placaBase: "PLACA DO PILAR", clip: "CLIP DE TERÇA", contravento: "CONTRAVENTO (BARRA REDONDA)", corrente: "CORRENTE (BARRA REDONDA)",
escoraChapa: "ESCORA - PONTA POR CHAPA", escoraPassante: "ESCORA - PONTA PASSANTE", maoFrancesa: "MÃO-FRANCESA", tapamento: "PILAR DE TAPAMENTO - TOPO", almaU: "ALMA DO U SOB CHAPA DE NÓ", outra: "OUTRAS" };
var ua = { placaColuna: "1A", clip: "4", contravento: "5", escoraChapa: "7", escoraPassante: "8", maoFrancesa: "9", placaBase: "10", tapamento: "10", almaU: "11" };
function va(La, Ma) {
var Na = Ma.dimensoes || {};
if (La === "placaColuna") return "PLACA t " + Y(Ma.t, 1) + " mm; " + Ma.nChumb + " CHUMB. Ø " + Ma.chumbador + " ANC. " + Ma.ancoragem + " mm; FILETE " + e(Ma.soldaDw, 3) + " mm";
if (La === "placaBase") return "PLACA " + Na.B + " x " + Na.L + " x " + Y(Na.t, 1) + " mm; " + (Na.chumbadores || {}).n + " CHUMB. Ø " + (Na.chumbadores || {}).id + " ANC. " + (Na.chumbadores || {}).ancoragem + " mm";
if (La === "clip") return "CLIP " + U(Na.cat) + " x " + Na.comprimento + " mm; " + Na.n + " x " + Na.parafuso + " " + Na.classe + "; FILETE " + Na.solda + " mm";
if (La === "contravento" || La === "corrente") return "Ø " + Y(Na.d, 1) + " mm; CHAPA " + Y((Na.chapa || {}).b, 0) + " x " + Y((Na.chapa || {}).t, 1) + " mm; FILETE " + Na.solda + " mm";
if (La === "escoraPassante") return Ma.n + " x " + Ma.id + " " + Ma.classe + " PASSANTES (2 PLANOS); CHAPA 8 mm NO RASGO";
if (La === "almaU") return Ma.enrijecedores ? "2 ENRIJ. " + Y(Ma.enrijecedores.t, 1) + " x " + Y(Ma.enrijecedores.h, 0) + " x " + Y(Ma.enrijecedores.comprimento, 0) + " mm" : "SEM ENRIJECEDOR (A ALMA RESISTE)";
if (Ma.terca) return Ma.n + " x " + Ma.id + " " + Ma.classe + " NA CANTONEIRA; CHAPA 6,35 -> TERÇA " + Ma.terca.n + " x " + Ma.terca.id + " " + Ma.terca.classe;
if (Ma.n) return Ma.n + " x " + Ma.id + " " + Ma.classe + (Ma.soldaPeca ? "; CHAPA 8 mm, " + Ma.soldaPeca.filetes + " FILETES " + Ma.soldaPeca.dw + " x " + Ma.soldaPeca.Lw + " mm" : "");
if (Ma.dw) return "FILETE " + Ma.dw + " x " + Ma.Lw + " mm";
return String(Ma.resumo || "").toUpperCase();
}
function wa(La, Ma, Na, Oa, Pa, Qa) { for (var Ra = 0; Ra < Oa; Ra++) La.furo(Ma + Ra * Pa, Na, Qa); }
function xa(La, Ma, Na, Oa, Pa, Qa, Ra, Sa) {
var Ta = La.E.T, Ua = h(), Va = Ta.nota * 0.85, Wa = Math.max(1, e(Sa.n, 2)), Xa = e(Sa.passo, 40), Ya = e(Sa.borda, 25), Za = e(Sa.d, 12), _a = 15;
var $a = Math.max(Sa.H, 2 * Ya), ab = []; for (var bb = 0; bb < Wa; bb++) ab.push(_a + Ya + bb * Xa);
var cb = ab[Wa - 1] + Ya, db = Sa.passante ? _a : cb + 10, eb = 300, fb = Sa.wPeca;
var gb = [-70, -Math.max($a, fb) / 2 - 100, db + eb + 30, Math.max($a, fb) / 2 + 100];
var hb = 0; Sa.cham.forEach(function (Jb) { Jb.l.forEach(function (Kb) { hb = Math.max(hb, j(typeof Kb === "object" ? Kb.t : Kb, Va) + 6); }); });
var ib = Sa.notas.reduce(function (Jb, Kb) { return Jb + Ua.quebrar(typeof Kb === "object" ? Kb.t : Kb, Ta.nota * 0.9, Oa - 4).length; }, 0);
var jb = ia(Na, Oa, Pa, gb, hb, ib * Ta.nota * 0.9 * 1.45 + 4), kb = jb.F, lb = jb.k, mb = La.s.length;
Ua.tituloVista(La, Na.x, Na.y, Ra, "ESC 1:" + jb.esc, Qa);
var nb = Math.max($a, fb) / 2 + 20, ob = kb(0, nb), pb = kb(0, -nb), qb = kb(-30, nb), rb = kb(-30, -nb);
La.linha(ob[0], ob[1], pb[0], pb[1], "MET-PERFIL"); La.linha(qb[0], qb[1], rb[0], rb[1], "MET-CONTEXTO");
La.quebra(qb[0], qb[1], ob[0], ob[1]); La.quebra(rb[0], rb[1], pb[0], pb[1]);
var sb = kb(0, $a / 2); La.ret(sb[0], sb[1], cb * lb, $a * lb, "MET-PERFIL-CORTE");
if (Sa.chapaPeca) { var tb = kb(_a, $a / 2 + 0.01); La.ret(tb[0], tb[1] - 0.6, (db - _a + Sa.chapaPeca.Lw) * lb, $a * lb + 1.2, "MET-PERFIL-CORTE"); }
if (Sa.cantoneira) ja(La, kb, [db, -fb / 2 + Sa.g], [db + eb, -fb / 2 + Sa.g], fb, { quebra: true, fecha: true, eixo: false });
else ja(La, kb, [db, 0], [db + eb, 0], fb, { quebra: true, fecha: true });
if (Sa.passante || Sa.chapaPeca) { var ub = kb(db, $a / 2 - 1), vb = kb(Sa.passante ? cb : db + Sa.chapaPeca.Lw, $a / 2 - 1); if (vb[0] > ub[0]) La.ret(ub[0], ub[1], vb[0] - ub[0], ($a - 2) * lb, "MET-OCULTA"); }
var wb = Sa.cantoneira ? -fb / 2 + Sa.g : 0, xb = kb(-10, wb), yb = kb(db + eb + 20, wb); La.linha(xb[0], xb[1], yb[0], yb[1], "MET-EIXO");
ab.forEach(function (Jb) { var Kb = kb(Jb, wb); La.furo(Kb[0], Kb[1], (Za + 1.5) / 2 * lb); });
if (Sa.terca) { var zb = Math.max(1, e(Sa.terca.n, 2)); for (var Ab = 0; Ab < zb; Ab++) { var Bb = (Ab - (zb - 1) / 2) * Xa, Cb = kb(-Ya - 30 + 30, Bb); void Cb; } }
var Db = kb(0, $a / 2)[1], Eb = [kb(_a, 0)[0]].concat(ab.map(function (Jb) { return kb(Jb, 0)[0]; })).concat([kb(cb, 0)[0]]), Fb = [String(Ya)];
for (var Gb = 1; Gb < Wa; Gb++) Fb.push(String(Xa)); Fb.push(String(Ya));
La.cadeia(Eb.map(function (Jb) { return [Jb, Db]; }), 6, Fb, {});
var Hb = kb(0, 0)[0];
if (Sa.cantoneira) La.cadeia([[Hb, kb(0, -$a / 2)[1]], [Hb, kb(0, wb)[1]], [Hb, kb(0, $a / 2)[1]]], 6, [String(Math.round($a / 2 + wb)), String(Math.round($a / 2 - wb))], {});
else La.cadeia([[Hb, kb(0, -$a / 2)[1]], [Hb, kb(0, $a / 2)[1]]], 6, [String(Math.round($a))], {});
if (Sa.chapaPeca) na(La, kb(db + Sa.chapaPeca.Lw / 2, fb / 2), -60, Sa.chapaPeca.dw, Sa.chapaPeca.filetes + " x " + Sa.chapaPeca.Lw);
var Ib = Sa.cham.map(function (Jb) { var Kb = kb(Jb.p[0] === "t" ? db + eb * 0.6 : Jb.p[0], Jb.p[1] === "t" ? fb / 2 : Jb.p[1]); return { p: Kb, l: Jb.l }; });
la(La, jb.xCol, Ib, Va, jb.yIni); ka(La);
La.textos(Na.x, jb.yFim + 2, Sa.notas, Ta.nota * 0.9, { wmax: Oa - 4 });
ea(La, mb, "DET-" + Qa, jb.esc, Na.x, Na.y, Oa, Pa);
return mb;
}
function ya(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = Pa.nota, Sa = T(Na);
var Ta = (Oa.w - 12) / 3, Ua = (Oa.h - La.reservaBaixo - 8) * 0.5 / 2;
function Va(Gc) { return { x: Oa.x + 4 + (Gc % 3) * (Ta + 2), y: Oa.y + 2 + Math.floor(Gc / 3) * (Ua + 4) }; }
function Wa(Gc) { var Hc = Sa.desenho[Gc.membro]; return Hc ? Hc.marca : (Gc.peca || ""); }
function Xa(Gc) { var Hc = Sa.desenho[Gc.membro]; return Hc ? La.perfil(Hc.perfil) : ""; }
var Ya = 0;
function Za(Gc, Hc, Ic, Jc) { Ma.textos(Gc.x, Gc.y + Ua - 24, Hc.concat([V(Ic, function (Kc) { return va(Jc, Kc.l); })]), Ra * 0.9, { wmax: Ta - 4 }); }
function _a(Gc, Hc) { var Ic = Sa.desenho[Gc.membro]; if (!Ic) return Hc; var Jc = q(Ic); return Jc.forma === "I" ? Math.max(e(Jc.s.b, 0), e(Jc.s.a, 0), Math.min(Jc.hy, Jc.bz)) || Hc : Jc.hy; }
var $a = W(Na, "escoraChapa");
if ($a.length) {
var ab = $a[0].l, bb = Va(Ya++), cb = Ma.s.length, db = _a(ab, 100), eb = Math.max(1, e(ab.n, 2));
xa(Ma, La, bb, Ta, Ua, 7, "ESCORA - PONTA ROTULADA POR CHAPA", { n: eb, passo: ab.passo, borda: ab.borda, d: ab.d, H: db, wPeca: db, chapaPeca: ab.soldaPeca ? { dw: ab.soldaPeca.dw, Lw: ab.soldaPeca.Lw, filetes: ab.soldaPeca.filetes } : null,
cham: [{ p: [6, -db / 2 + 4], l: ["CHAPA DO APOIO # 8 (A36)"] }, { p: [30, db / 2 - 4], l: ["CHAPA DA PEÇA # 8 (A36)"] }, { p: [15 + e(ab.borda, 25), 0], l: [eb + " PARAF. " + ab.id + " " + ab.classe, "FURO Ø " + Y(e(ab.d, 12) + 1.5, 1)] }, { p: ["t", "t"], l: [Wa(ab) + " - " + Xa(ab)] }],
notas: [eb + " PARAFUSOS " + ab.id + " " + ab.classe + " (1 PLANO DE CORTE), PASSO " + e(ab.passo, 40) + " mm, BORDA " + e(ab.borda, 25) + " mm; FOLGA 15 mm ATÉ O APOIO. LARGURA DAS CHAPAS = LADO DA PEÇA.",
ab.soldaPeca ? "CHAPA 8 mm (ASTM A36) NO RASGO DA PEÇA: " + ab.soldaPeca.filetes + " FILETES DE " + ab.soldaPeca.dw + " mm x " + ab.soldaPeca.Lw + " mm - DIMENSIONADO." : "DIMENSIONADO.",
V($a, function (Gc) { return va("escoraChapa", Gc.l); })] });
X(Ma, cb, "escoraChapa", $a);
}
var fb = W(Na, "escoraPassante");
if (fb.length) {
var gb = fb[0].l, hb = Va(Ya++), ib = Ma.s.length, jb = _a(gb, 100), kb = Math.max(1, e(gb.n, 2));
xa(Ma, La, hb, Ta, Ua, 8, "ESCORA - PONTA PASSANTE (PAREDE FINA)", { n: kb, passo: gb.passo, borda: gb.borda, d: gb.d, H: jb - 10, wPeca: jb, passante: true,
cham: [{ p: [6, -(jb - 10) / 2 + 4], l: ["CHAPA DO APOIO # 8 (A36)", "NO RASGO DO TUBO"] }, { p: [15 + e(gb.borda, 25), 0], l: [kb + " PARAF. PASSANTES " + gb.id + " " + gb.classe, "FURO Ø " + Y(e(gb.d, 12) + 1.5, 1)] }, { p: ["t", "t"], l: [Wa(gb) + " - " + Xa(gb)] }],
notas: [kb + " PARAFUSOS PASSANTES " + gb.id + " " + gb.classe + " (2 PLANOS DE CORTE) PELAS DUAS PAREDES DO TUBO E PELA CHAPA, PASSO " + e(gb.passo, 40) + " mm, BORDA " + e(gb.borda, 25) + " mm. CHAPA = LADO INTERNO DO TUBO MENOS A FOLGA.",
"SEM SOLDA NA PAREDE FINA DO TUBO (MENOR QUE O FILETE MÍNIMO DE 3 mm) - DIMENSIONADO (NBR 8800 + NBR 14762).", V(fb, function (Gc) { return va("escoraPassante", Gc.l); })] });
X(Ma, ib, "escoraPassante", fb);
}
var lb = W(Na, "maoFrancesa");
if (lb.length) {
var mb = lb.filter(function (Gc) { return Gc.l.terca; })[0] || lb[0], nb = mb.l, ob = Va(Ya++), pb = Ma.s.length, qb = _a(nb, 50), rb = Math.max(1, e(nb.n, 2)), sb = e(nb.gage, qb / 2);
xa(Ma, La, ob, Ta, Ua, 9, "MÃO-FRANCESA - PONTA PARAFUSADA", { n: rb, passo: nb.passo, borda: nb.borda, d: nb.d, H: Math.max(qb, 2 * e(nb.borda, 25)), wPeca: qb, cantoneira: true, g: qb - sb,
cham: [{ p: [6, -qb / 2 + 3], l: ["CHAPA # 6,35 (A36)", nb.terca ? "PARAFUSADA NA TERÇA" : "SOLDADA NO APOIO"] }, { p: [15 + e(nb.borda, 25), -qb / 2 + (qb - sb)], l: [rb + " PARAF. " + nb.id + " " + nb.classe, "GABARITO " + Y(sb, 0)] }, { p: ["t", qb / 2], l: [Wa(nb) + " - " + Xa(nb)] }],
notas: [rb + " PARAFUSOS " + nb.id + " " + nb.classe + " DA CANTONEIRA NA CHAPA 6,35 mm, NA LINHA DE GABARITO (" + Y(sb, 0) + " mm DA QUINA).",
nb.terca ? "CHAPA PARAFUSADA NA ALMA DA TERÇA: " + nb.terca.n + " PARAFUSOS " + nb.terca.id + " " + nb.terca.classe + " (PAREDE " + Y(nb.terca.t, 2) + " mm MENOR QUE O FILETE MÍNIMO - SEM SOLDA NA TERÇA) - DIMENSIONADO." : "CHAPA SOLDADA NO APOIO (2 FILETES) - DIMENSIONADO.",
V(lb, function (Gc) { return va("maoFrancesa", Gc.l); })] });
X(Ma, pb, "maoFrancesa", lb);
}
var tb = W(Na, "placaBase"), ub = W(Na, "tapamento");
if (tb.length) {
var vb = null, wb = tb[0].l, xb = wb.dimensoes || {}, yb = xb.chumbadores || {}, zb = Va(Ya++), Ab = Ma.s.length, Bb = Sa.desenho[wb.membro];
var Cb = x(w("detalhe"), e(xb.B, 300) / 1000 + 0.06, e(xb.L, 300) / 1000 + 0.06, Ta - 50, Ua - 60), Db = 1 / Cb;
Qa.tituloVista(Ma, zb.x, zb.y, "BASE DO PILAR DE TAPAMENTO - PLANTA", "ESC 1:" + Cb, 10);
var Eb = e(xb.B, 300) * Db, Fb = e(xb.L, 300) * Db, Gb = zb.x + 20, Hb = zb.y + 24, Ib = e(yb.borda, 40) * Db, Jb = Math.max(2, e(yb.porLado, 2));
Ma.ret(Gb, Hb, Eb, Fb, "MET-PERFIL");
if (Bb) { vb = q(Bb); Ma.ret(Gb + Eb / 2 - vb.bz * Db / 2, Hb + Fb / 2 - vb.hy * Db / 2, vb.bz * Db, vb.hy * Db, "MET-PRINCIPAL"); }
for (var Kb = 0; Kb < Jb; Kb++) [0, 1].forEach(function (Gc) { Ma.furo(Gb + Ib + Kb * (Eb - 2 * Ib) / Math.max(1, Jb - 1), Hb + Ib + Gc * (Fb - 2 * Ib), (e(yb.d, 19.05) + 6) / 2 * Db); });
var Lb = e(yb.borda, 40), Mb = [Gb, Gb + Ib, Gb + Eb - Ib, Gb + Eb], Nb = [Hb + Fb, Hb + Fb - Ib, Hb + Ib, Hb];
Ma.linha(Gb + Eb / 2, Hb - 4, Gb + Eb / 2, Hb + Fb + 4, "MET-EIXO"); Ma.linha(Gb - 4, Hb + Fb / 2, Gb + Eb + 4, Hb + Fb / 2, "MET-EIXO");
Ma.cadeia(Mb.map(function (Gc) { return [Gc, Hb]; }), 6, [String(Lb), String(e(xb.B, 300) - 2 * Lb), String(Lb)], {});
Ma.cota(Gb, Hb, Gb + Eb, Hb, 12, String(xb.B));
Ma.cadeia(Nb.map(function (Gc) { return [Gb, Gc]; }), 6, [String(Lb), String(e(xb.L, 300) - 2 * Lb), String(Lb)], {});
Ma.cota(Gb, Hb + Fb, Gb, Hb, 12, String(xb.L));
if (Bb) na(Ma, [Gb + Eb / 2 + vb.bz * Db / 2, Hb + Fb / 2 - vb.hy * Db / 4], -30, e(xb.solda, 5), null, { contorno: true, ls: 10 });
la(Ma, Gb + Eb + 30, [{ p: [Gb + Eb - 1, Hb + Fb - 3], l: ["PLACA # " + Y(xb.t, 1) + " x " + xb.B + " x " + xb.L, "ASTM A36"] }, { p: [Gb + Ib + (e(yb.d, 19.05) + 6) / 2 * Db * 0.7, Hb + Ib - (e(yb.d, 19.05) + 6) / 2 * Db * 0.7], l: [yb.n + " CHUMB. Ø " + yb.id + " C/ GANCHO", "FURO Ø " + Math.round(e(yb.d, 19.05) + 6)] }].concat(Bb ? [{ p: [Gb + Eb / 2, Hb + Fb / 2], l: [Bb.marca + " - " + La.perfil(Bb.perfil)] }] : []), Pa.nota * 0.85, Hb);
Za(zb, ["PLACA " + xb.B + " x " + xb.L + " x " + Y(xb.t, 1) + " mm - ASTM A36 (ROTULADA); " + yb.n + " CHUMBADORES Ø " + yb.id + " " + (yb.material || "") + " COM GANCHO, ANCORAGEM " + yb.ancoragem + " mm; SOLDA " + (xb.soldaMesas || ("FILETE " + xb.solda + " mm")) + " EM VOLTA DO PILAR.",
ub.length ? "TOPO: " + va("tapamento", ub[0].l) + " - DIMENSIONADO." : ""], tb, "placaBase");
X(Ma, Ab, "placaBase", tb.concat(ub));
}
var Ob = W(Na, "almaU").filter(function (Gc) { return Gc.l.enrijecedores; });
if (Ob.length) {
var Pb = Ob[0].l, Qb = Pb.enrijecedores, Rb = Sa.desenho[Pb.membro], Sb = Va(Ya++), Tb = Ma.s.length;
if (Rb) {
var Ub = q(Rb), Vb = x(w("detalhe"), Ub.bz / 1000 + 0.08, Ub.hy / 1000 + 0.04, Ta - 60, Ua - 60), Wb = 1 / Vb, Xb = e(Ub.s.t, 3) * Wb;
Qa.tituloVista(Ma, Sb.x, Sb.y, "ENRIJECEDORES DA ALMA DO U NO NÓ", "ESC 1:" + Vb, 11);
var Yb = Sb.x + 30, Zb = Sb.y + 22 + Ub.hy * Wb / 2;
da(Ma, Rb, Yb, Zb, Wb);
var _b = Yb - Ub.bz * Wb / 2 + Xb, $b = Zb - Ub.hy * Wb / 2 + Xb;
Ma.ret(_b, $b, e(Qb.h, 90) * Wb, Ub.hy * Wb - 2 * Xb, "MET-PERFIL");
Ma.cota(Yb + Ub.bz * Wb / 2 + 6, Zb + Ub.hy * Wb / 2, Yb + Ub.bz * Wb / 2 + 6, Zb - Ub.hy * Wb / 2, 0, String(Math.round(Ub.hy)), { foraSeUnico: true });
var ac = c(Sa.LD.modelo && Sa.LD.modelo.enrijecedores).filter(function (Gc) { return Gc.membro === Pb.membro; })[0] || {}, bc = ((Qb.soldaAlma || ac.soldaAlma) || {}).dw || null, cc = ((Qb.soldaAbas || ac.soldaAbas) || {}).dw || null;
if (bc) na(Ma, [_b, Zb + Ub.hy * Wb / 4], 150, bc, null, { ls: 9 });
if (cc) na(Ma, [_b + e(Qb.h, 90) * Wb * 0.6, $b], -60, cc, null, { ls: 9 });
var dc = /chapa [\d,.]+ × (\d+) mm/.exec(String(Pb.resumo || "")), ec = e(ac.Lg, 0) > 0 ? e(ac.Lg, 0) * 1000 : (dc ? +dc[1] : 0), fc = "ENRIJECEDOR " + Y(Qb.t, 1) + " x " + Y(Qb.h, 0) + " x " + Y(Qb.comprimento, 0) + " mm";
var gc = Yb + Ub.bz * Wb / 2 + 18, hc = (ec + 240) * Wb, ic = Ub.hy * Wb, jc = gc + hc + 20;
if (ec > 0 && jc + j(fc, Pa.nota) + 4 <= Sb.x + Ta) {
var kc = Zb - ic / 2, lc = Zb + ic / 2, mc = gc + hc / 2, nc = e(Qb.comprimento, Ub.hy) * Wb, oc = Math.max(0.35, e(Qb.t, 8) * Wb);
Ma.texto(mc, kc - 4, "VISTA LATERAL", Pa.nota * 0.85, { al: "C" });
[kc, lc, kc + Xb, lc - Xb].forEach(function (Gc) { Ma.linha(gc, Gc, gc + hc, Gc, "MET-PERFIL"); });
Ma.quebra(gc, kc, gc, lc); Ma.quebra(gc + hc, kc, gc + hc, lc);
[-1, 1].forEach(function (Gc) { var Hc = mc + Gc * ec / 2 * Wb - (Gc > 0 ? oc : 0); Ma.ret(Hc, Zb - nc / 2, oc, nc, "MET-PERFIL-CORTE"); });
Ma.cota(mc - ec / 2 * Wb, lc, mc + ec / 2 * Wb, lc, -7, String(Math.round(ec)), { foraSeUnico: true });
Ma.cota(gc + hc + 6, Zb + nc / 2, gc + hc + 6, Zb - nc / 2, 0, String(Math.round(e(Qb.comprimento, 0))), { foraSeUnico: true });
Ma.chamada(mc + ec / 2 * Wb - oc / 2, Zb - nc / 4, jc, Zb - nc / 2 - 4, [fc, "(PAR - BORDAS DA CHAPA)"], {});
} else Ma.chamada(_b + e(Qb.h, 90) * Wb / 2, Zb, Yb + Ub.bz * Wb / 2 + 24, Zb - 10, [fc], {});
Za(Sb, ["PAR DE ENRIJECEDORES (ASTM A36) DENTRO DO " + La.perfil(Rb.perfil) + ", NAS BORDAS DA CHAPA DE NÓ; SOLDADOS NA ALMA E NAS ABAS - DIMENSIONADO (" + Pb.resumo + ")."], Ob, "almaU");
X(Ma, Tb, "almaU", Ob);
}
}
var pc = Oa.y + 2 + 2 * (Ua + 4) + 4, qc = Ma.s.length, rc = [], sc = [];
Object.keys(ta).forEach(function (Gc) {
(Sa.porTipo[Gc] || []).forEach(function (Hc) {
sc.push(Hc);
var Ic = Hc.marcas.slice(0, 4).join(", ") + (Hc.marcas.length > 4 ? " +" + (Hc.marcas.length - 4) : "");
rc.push([ua[Gc] || "-", ta[Gc], Ic || "-", va(Gc, Hc.l), String(Hc.n), { t: Y(Hc.razao, 2), cor: Hc.ok ? null : b }]);
});
});
var tc = Qa.tituloVista(Ma, Oa.x + 4, pc, "QUADRO DAS LIGAÇÕES DIMENSIONADAS (NBR 8800:2008)", String(Sa.LD.n) + " LIGAÇÕES, " + Sa.LD.reprovados + " REPROVADA(S) - VARIANTES DO CÁLCULO") + 1;
var uc = Math.max(4.4, Pa.tabela * 1.85), vc = 2 * uc + 2, wc = Oa.y + Oa.h - La.reservaBaixo - (pc + tc) - vc - 10, xc = Math.max(4, Math.floor(wc / uc));
var yc = [10, 0, 0, 0, 12, 14], zc = ["DET.", "LIGAÇÃO", "PEÇAS", "DIMENSIONADO", "QTD.", "RAZÃO"];
rc.forEach(function (Gc) { [1, 2, 3].forEach(function (Hc) { yc[Hc] = Math.max(yc[Hc], j(Gc[Hc], Pa.tabela) + 3, j(zc[Hc], Pa.tabelaCab) + 3); }); });
var Ac = yc.reduce(function (Gc, Hc) { return Gc + Hc; }, 0), Bc = zc.map(function (Gc, Hc) { return { t: Gc, w: yc[Hc], al: Hc >= 1 && Hc <= 3 ? "E" : undefined }; });
var Cc = Math.max(1, Math.floor((Oa.w - 8 + 6) / (Ac + 6))), Dc = rc.slice(0, Cc * xc), Ec = Oa.x + 4;
for (var Fc = 0; Fc < Dc.length; Fc += xc) { Ma.tabela(Ec, pc + tc, Bc, Dc.slice(Fc, Fc + xc), {}); Ec += Ac + 6; }
if (rc.length > Dc.length) Ma.textos(Oa.x + 4, Oa.y + Oa.h - La.reservaBaixo - 8, [{ t: "E MAIS " + (rc.length - Dc.length) + " VARIANTE(S): NO MEMORIAL DE CÁLCULO (LIGAÇÕES DIMENSIONADAS).", cor: b }], Ra * 0.9, {});
X(Ma, qc, "quadro", sc);
return { escala: "INDICADA" };
}
function za(La, Ma) {
var Na = La.tr, Oa = [], Pa = 0;
m.forEach(function (Qa) {
var Ra = Na.marcas.filter(function (Ua) { return Ua.conj === Qa; }); if (!Ra.length) return;
var Sa = Na.conjTipos.filter(function (Ua) { return Ua.tipo === Qa; });
var Ta = 0;
if (Sa.length) {
Sa.forEach(function (Ua) {
var Va = Ua.conjuntos.length;
Oa.push({ titulo: l[Qa] + " - " + Ua.marca + " (" + Va + " CONJUNTO" + (Va > 1 ? "S" : "") + ")" });
Object.keys(Ua.comp).sort(L).forEach(function (Wa) {
var Xa = Q(Na, Wa), Ya = Ua.comp[Wa] * Va, Za = Xa.L * Xa.massa;
Ta += Ya * Za;
Oa.push([i(Xa.aco), Wa, Xa.desc, Ma.perfil(Xa.perfil), String(Ya), String(Xa.Lmm), Ma.br(Ya * Xa.L, 2), Ma.br(Ya * Za, 1)]);
});
});
} else {
Oa.push({ titulo: l[Qa] });
Ra.sort(function (Ua, Va) { return L(Ua.marca, Va.marca); }).forEach(function (Ua) { var Va = Ua.membros.length, Wa = Ua.L * Ua.massa; Ta += Va * Wa; Oa.push([i(Ua.aco), Ua.marca, Ua.desc, Ma.perfil(Ua.perfil), String(Va), String(Ua.Lmm), Ma.br(Va * Ua.L, 2), Ma.br(Va * Wa, 1)]); });
}
Oa.push({ total: ["", "", "SUBTOTAL " + l[Qa], "", "", "", "", Ma.br(Ta, 1)] });
Pa += Ta;
});
return { linhas: Oa, total: Pa };
}
function Aa(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = za(Na, La);
var Sa = [{ t: "AÇO", w: 30 }, { t: "MARCA", w: 14 }, { t: "DESCRIÇÃO", w: 54, al: "E" }, { t: "PERFIL", w: 50, al: "E" }, { t: "QUANT", w: 13 }, { t: ["COMPRIMENTO", "UNIT (mm)"], w: 22 }, { t: ["COMPRIMENTO", "TOTAL (m)"], w: 22 }, { t: ["PESO", "(kg)"], w: 18 }];
var Ta = 0; Sa.forEach(function (gb) { Ta += gb.w; });
var Ua = Oa.y + 14, Va = Math.max(8, Math.floor((Oa.y + Oa.h - La.reservaBaixo - Ua - 12) / 4.6));
Qa.tituloVista(Ma, Oa.x + 4, Oa.y + 2, "TABELA DE AÇO - PEÇAS POR CONJUNTO E MARCA", "COMPRIMENTO PELO EIXO (NÓ A NÓ); O DE CORTE SAI DO DESENHO DE FABRICAÇÃO");
var Wa = Oa.x + 4, Xa = 0;
for (var Ya = 0; Ya < Ra.linhas.length; Ya += Va) {
if (Wa + Ta > Oa.x + Oa.w) { La.avisos.push("Lista de materiais: não coube na folha (" + (Ra.linhas.length - Ya) + " linhas)."); break; }
Ma.tabela(Wa, Ua, Sa, Ra.linhas.slice(Ya, Ya + Va), {}); Wa += Ta + 6; Xa++;
}
var Za = {}, _a = 0;
Na.membros.forEach(function (gb) { var hb = La.perfil(gb.perfil); (Za[hb] = Za[hb] || { n: 0, L: 0, kg: 0, massa: gb.massa, aco: gb.aco }); Za[hb].n++; Za[hb].L += gb.L; Za[hb].kg += gb.L * gb.massa; });
var $a = Object.keys(Za).sort(function (gb, hb) { var ib = i(Za[gb].aco), jb = i(Za[hb].aco); return ib < jb ? -1 : ib > jb ? 1 : (gb < hb ? -1 : 1); }).map(function (gb) { _a += Za[gb].kg; return [i(Za[gb].aco), gb, La.br(Za[gb].L, 1), La.br(Za[gb].massa, 2), La.br(Za[gb].kg, 1)]; });
$a.push({ total: ["", "TOTAL DOS PERFIS", "", "", La.br(e(La.r.peso, _a), 1)] });
var ab = [{ t: "AÇO", w: 30 }, { t: "PERFIL", w: 50, al: "E" }, { t: ["COMPR", "(m)"], w: 18 }, { t: ["MASSA", "(kg/m)"], w: 15 }, { t: ["PESO", "(kg)"], w: 20 }], bb = 133;
var cb = Wa + bb <= Oa.x + Oa.w ? Wa : Oa.x + 4, db = Wa + bb <= Oa.x + Oa.w ? Ua - 12 : Ua + Math.min(Ra.linhas.length, Va) * 4.6 + 20;
Qa.tituloVista(Ma, cb, db, "RESUMO DO AÇO POR PERFIL", null);
var eb = Ma.tabela(cb, db + 8, ab, $a, {});
var fb = Math.abs(_a - e(La.r.peso, _a));
Ma.textos(cb, db + 8 + eb.h + 5, ["Peso dos perfis = " + La.br(_a, 1) + " kg (o do cálculo: " + La.br(La.r.peso, 1) + " kg).", T(Na) ? "Chapas, parafusos, chumbadores e soldas: dimensionados (quadro das ligações, folha " + La.numFolha("ligacoes") + "); fora do total." : "Chapas, parafusos, chumbadores e soldas: A DIMENSIONAR (fora do total).", "Sem acréscimo de perda: a perda é do orçamento, não do desenho."].concat(fb > 1 ? [{ t: "DIFERENÇA ENTRE A LISTA E O CÁLCULO: " + La.br(fb, 1) + " kg - CONFERIR", cor: b }] : []), Pa.nota * 0.9, { wmax: bb });
return { escala: "SEM ESCALA", total: _a };
}
function Ba(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = Na.tr, Sa = H(Na);
var Ta = Math.cos(Math.PI / 6), Ua = Math.sin(Math.PI / 6);
function Va(jb) { return [(jb[2] - jb[0]) * Ta, -(jb[1]) - (jb[2] + jb[0]) * Ua]; }
var Wa = [], Xa = []; Na.membros.forEach(function (jb) { [jb.a, jb.b].forEach(function (kb) { var lb = Va(kb); Wa.push(lb[0]); Xa.push(lb[1]); }); });
var Ya = Math.min.apply(null, Wa), Za = Math.max.apply(null, Wa), _a = Math.min.apply(null, Xa), $a = Math.max.apply(null, Xa);
var ab = 64, bb = Math.min((Oa.w - 40) / (Za - Ya), (Oa.h - La.reservaBaixo - ab - 30) / ($a - _a));
function cb(jb) { return Oa.x + 20 + (Va(jb)[0] - Ya) * bb; } function db(jb) { return Oa.y + 18 + (Va(jb)[1] - _a) * bb; }
Qa.tituloVista(Ma, Oa.x + 4, Oa.y + 2, "PERSPECTIVA ISOMÉTRICA DE MONTAGEM", "SEM ESCALA");
Na.membros.forEach(function (jb) {
var kb = jb.cls.conj === "COL" || jb.cls.conj === "TES" ? "MET-PERFIL" : (jb.cls.conj === "COR" || jb.cls.conj === "MF" ? "MET-OCULTA" : (jb.cls.conj === "CTV" ? "MET-CONTRAVENTO" : "MET-FINA"));
if (jb.cls.pre === "BF" || jb.cls.pre === "BN" || jb.cls.pre === "BS" || jb.cls.pre === "BI") kb = "MET-PRINCIPAL";
Ma.linha(cb(jb.a), db(jb.a), cb(jb.b), db(jb.b), kb);
});
function eb(jb, kb, lb) {
var mb = Ma.raioBalao(jb) + 0.6, nb = [Oa.x + mb + 1, Oa.y + mb + 1, Oa.x + Oa.w - mb - 1, Oa.y + Oa.h - mb - 1];
for (var ob = 2.5; ob <= 9; ob += 1.5) for (var pb = 0; pb < 2; pb++) {
var qb = pb ? lb : kb, rb = pb ? kb : lb, sb = [qb[0] - rb[0], 0, qb[2] - rb[2]], tb = f(sb[0], sb[2]) || 1, ub = [qb[0] + sb[0] / tb * ob, 0, qb[2] + sb[2] / tb * ob];
var vb = cb(ub), wb = db(ub);
if (vb < nb[0] || vb > nb[2] || wb < nb[1] || wb > nb[3] || !Ma.livre([vb - mb, wb - mb, vb + mb, wb + mb], 0.3)) continue;
var xb = [qb[0] + sb[0] / tb * 0.8, 0, qb[2] + sb[2] / tb * 0.8], yb = vb - cb(xb), zb = wb - db(xb), Ab = f(yb, zb) || 1;
Ma.linha(cb(xb), db(xb), vb - yb / Ab * mb, wb - zb / Ab * mb, "MET-EIXO"); Ma.balao(vb, wb, jb); return;
}
}
Sa.z.forEach(function (jb) { eb(jb.nome, [Na.caixa.x0, 0, jb.c], [Na.caixa.x1, 0, jb.c]); });
Sa.x.forEach(function (jb) { eb(jb.nome, [jb.c, 0, Na.caixa.z0], [jb.c, 0, Na.caixa.z1]); });
var fb = Na.membros.filter(function (jb) { return jb.cls.pre === "CH"; }), gb = {};
fb.forEach(function (jb) { var kb = (jb.a[2] + jb.b[2]) / 2; for (var lb = 0; lb + 1 < Sa.z.length; lb++) if (kb > Sa.z[lb].c && kb < Sa.z[lb + 1].c) gb[Sa.z[lb].nome + "-" + Sa.z[lb + 1].nome] = 1; });
var hb = Object.keys(gb), ib = Oa.y + Oa.h - La.reservaBaixo - ab;
Qa.tituloVista(Ma, Oa.x + 4, ib, "SEQUÊNCIA DE MONTAGEM", null);
Ma.textos(Oa.x + 4, ib + 9, [
"1. CONFERIR A LOCAÇÃO E O NÍVEL DOS CHUMBADORES (FOLHA 01) ANTES DE TRAZER A ESTRUTURA.",
"2. MONTAR AS COLUNAS E AS TESOURAS DO VÃO CONTRAVENTADO" + (hb.length ? " (EIXOS " + hb.join(", ") + ")" : "") + ", COM AS ESCORAS, OS CONTRAVENTOS E AS TERÇAS DESSE VÃO: É O VÃO QUE TRAVA OS OUTROS.",
"3. MONTAR OS PÓRTICOS SEGUINTES LIGANDO-OS PELAS TERÇAS E ESCORAS; ESCORAR PROVISORIAMENTE ATÉ FECHAR O VÃO.",
"4. CONFERIR PRUMO, NÍVEL E ALINHAMENTO; TENSIONAR OS CONTRAVENTOS (PORCA E CONTRAPORCA); SÓ ENTÃO O APERTO FINAL.",
"5. GRAUTEAR AS BASES (25 mm, NÃO RETRÁTIL); INSTALAR CORRENTES E MÃOS-FRANCESAS; POR ÚLTIMO, AS TELHAS."
], Pa.nota, { wmax: Oa.w - 8 });
return { escala: "SEM ESCALA" };
}
var Ca = 200, Da = Math.atan(1 / Math.sqrt(2)), Ea = 4096;
function Fa(La, Ma, Na) {
var Oa = Ma * Math.PI / 180, Pa = Math.cos(Da), Qa = Math.sin(Da), Ra = Math.sin(Oa), Sa = Math.cos(Oa);
var Ta = [Pa * Ra, Qa, Pa * Sa], Ua = [Sa, 0, -Ra], Va = [-Qa * Ra, Pa, -Qa * Sa], Wa = [], Xa = [];
[La.x0, La.x1].forEach(function (cb) { [La.y0, La.y1].forEach(function (db) { [La.z0, La.z1].forEach(function (eb) { Wa.push(Ua[0] * cb + Ua[1] * db + Ua[2] * eb); Xa.push(-(Va[0] * cb + Va[1] * db + Va[2] * eb)); }); }); });
var Ya = Math.min.apply(null, Wa), Za = Math.max.apply(null, Wa), _a = Math.min.apply(null, Xa), $a = Math.max.apply(null, Xa), ab = Math.max(Za - Ya, $a - _a) * 0.03;
Ya -= ab; Za += ab; _a -= ab; $a += ab;
var bb = [(La.x0 + La.x1) / 2, (La.y0 + La.y1) / 2, (La.z0 + La.z1) / 2];
return { R: Ua, U: Va, V: Ta, T: bb, uT: Ua[0] * bb[0] + Ua[1] * bb[1] + Ua[2] * bb[2], vT: -(Va[0] * bb[0] + Va[1] * bb[1] + Va[2] * bb[2]), u0: Ya, u1: Za, v0: _a, v1: $a, largura: Na,
min: [La.x0, La.y0, La.z0], max: [La.x1, La.y1, La.z1], instalacoes: false, razao: (Za - Ya) / ($a - _a),
ocultar: { cats: ["coberturas", "paredes", "forros"] } };
}
function Ga(La, Ma, Na, Oa, Pa, Qa, Ra) {
var Sa = La.D, Ta = h(), Ua = Sa.E.T, Va = Fa(Na, Oa, 1000), Wa = Va.razao, Xa = Ma.w, Ya = Ma.h - 14;
var Za = Math.min(Xa, Ya * Wa), _a = Za / Wa, $a = Math.ceil(Za / 25.4 * Ca);
if ($a > Ea) { $a = Ea; Za = Math.min(Za, Ea / Ca * 25.4); _a = Za / Wa; }
var ab = null; try { ab = La.op.foto3d(Fa(Na, Oa, $a)); } catch (db) { ab = { ok: false, erro: db && db.message }; }
if (!ab || !ab.ok || !ab.url) { Ra.push("Perspectiva 3D (" + Pa + "): a foto do BIM falhou (" + ((ab && ab.erro) || "sem imagem") + ")."); return null; }
Ta.tituloVista(Sa, Ma.x, Ma.y, Pa, "SEM ESCALA", Qa);
var bb = Ma.x + (Ma.w - Za) / 2, cb = Ma.y + 12;
Sa.add('<image href="' + ab.url + '" x="' + Ha(bb) + '" y="' + Ha(cb) + '" width="' + Ha(Za) + '" height="' + Ha(_a) + '" preserveAspectRatio="xMidYMid meet" data-foto3d="' + Qa + '" data-px="' + $a + '" data-dpi="' + Math.round($a / (Za / 25.4)) + '"/>');
Sa.ret(bb, cb, Za, _a, "MET-FINA");
return { w: Za, h: _a, px: $a, dpi: Math.round($a / (Za / 25.4)) };
}
function Ha(La) { return String(Math.round(La * 1000) / 1000); }
function Ia(La) {
var Ma = La.D, Na = La.d, Oa = La.area, Pa = Ma.E.T, Qa = h(), Ra = Na.caixa || {}, Sa = La.avisos;
var Ta = []; Na.membros.forEach(function (rb) { Ta.push(rb.a[1], rb.b[1]); });
var Ua = Math.max.apply(null, Ta), Va = Math.min(0, Math.min.apply(null, Ta));
var Wa = { x0: Ra.x0 - 0.3, x1: Ra.x1 + 0.3, y0: Va - 0.1, y1: Ua + 0.5, z0: Ra.z0 - 0.3, z1: Ra.z1 + 0.3 };
var Xa = Na.membros.filter(function (rb) { return rb.cls.pre === "BF" || rb.cls.pre === "BN"; });
var Ya = Xa.length ? Math.min.apply(null, Xa.map(function (rb) { return rb.a[2]; })) : Ra.z0, Za = Xa.filter(function (rb) { return Math.abs(rb.a[2] - Ya) < 0.05; });
var _a = Za.map(function (rb) { return rb.a[0]; }), $a = _a.length ? Math.min.apply(null, _a) : Ra.x0, ab = _a.length ? Math.max.apply(null, _a) : Ra.x0 + 0.6;
if (ab - $a > 3) ab = $a + 0.8;
var bb = Za.length ? Math.max.apply(null, Za.map(function (rb) { return Math.max(rb.a[1], rb.b[1]); })) : Ua;
var cb = Na.membros.filter(function (rb) { return Math.abs(rb.a[1] - rb.b[1]) < 0.01 && Math.abs(rb.a[2] - Ya) < 0.05 && Math.min(rb.a[0], rb.b[0]) >= $a - 0.01 && Math.max(rb.a[0], rb.b[0]) <= ab + 0.01 && rb.a[1] > 1 && rb.a[1] < 2.6; }).map(function (rb) { return rb.a[1]; });
var db = cb.length ? Math.max.apply(null, cb.filter(function (rb) { return rb <= 2.0; }).concat([Math.min.apply(null, cb)])) + 0.06 : 1.9;
var eb = { x0: $a - 0.45, x1: ab + 0.45, y0: -0.15, y1: db, z0: Ya - 0.5, z1: Ya + 0.5 };
var fb = { x0: $a - 0.45, x1: ab + 1.4, y0: bb - 1.6, y1: bb + 0.9, z0: Ya - 0.5, z1: Ya + 0.5 };
var gb = 16, hb = 8, ib = Oa.w * 0.62, jb = Oa.h - La.reservaBaixo - gb - 6;
var kb = Ga(La, { x: Oa.x + 4, y: Oa.y + 2, w: ib - 8, h: jb }, Wa, 225, "PERSPECTIVA 3D - VOLUMETRIA DO MODELO", 1, Sa);
var lb = Oa.x + ib + hb, mb = Oa.w - ib - hb - 4, nb = (jb - hb) / 2;
var ob = Ga(La, { x: lb, y: Oa.y + 2, w: mb, h: nb }, eb, 225, "AMPLIADA - PILAR E PLACA DE BASE", 2, Sa);
var pb = Ga(La, { x: lb, y: Oa.y + 2 + nb + hb, w: mb, h: nb }, fb, 225, "AMPLIADA - JOELHO (COLUNA x TESOURA)", 3, Sa);
var qb = [kb, ob, pb].filter(Boolean).map(function (rb) { return rb.dpi; });
Ma.textos(Oa.x + 4, Oa.y + Oa.h - La.reservaBaixo - gb + 2, [
"IMAGENS DO MODELO 3D (BIM): PERFIS EM VOLUME COM A COR DO ACABAMENTO; SEM ESCALA, ILUSTRATIVAS - AS MEDIDAS VALEM NAS DEMAIS FOLHAS." + (qb.length ? " RESOLUÇÃO NA FOLHA: " + Math.min.apply(null, qb) + " dpi OU MAIS." : ""),
"NO DXF/DWG ESTA FOLHA SAI SEM AS IMAGENS (SÓ MOLDURA, TÍTULOS E CARIMBO): AS IMAGENS FICAM NO PDF/SVG."], Pa.nota, { wmax: Oa.w - 8 });
return { escala: "SEM ESCALA", fotos: qb.length };
}
function Ja(La) {
var Ma = (h() && h().PADRAO_ACO && h().PADRAO_ACO.folhas) || [];
function Na(Qa, Ra) { return Ma[Qa] || Ra; }
var Oa = function (Qa) { return La.membros.some(Qa); };
var Pa = [
{ id: "locacao", titulo: Na(0, "LOCAÇÃO DAS COLUNAS E DAS BASES"), formato: "A1", fn: I },
{ id: "cobertura", titulo: Na(1, "PLANTA DE COBERTURA"), formato: "A1", fn: K },
{ id: "portico", titulo: "PÓRTICOS (TÍPICO E OITÃO) E COLUNA TRELIÇADA", formato: "A1", fn: O },
{ id: "tesoura", titulo: "DETALHE DA TESOURA", formato: "A1", fn: P }
];
if (R(La).length) Pa.push({ id: "elevacoes", titulo: "ELEVAÇÕES LONGITUDINAIS (CONTRAVENTAMENTO)", formato: "A1", fn: S });
Pa.push({ id: "detalhes", titulo: Na(4, "DETALHES TÍPICOS DE LIGAÇÃO") + " E SEÇÕES DOS PERFIS", formato: "A1", fn: sa });
if (T(La)) Pa.push({ id: "ligacoes", titulo: "LIGAÇÕES DIMENSIONADAS - DETALHES E QUADRO", formato: "A1", fn: ya });
Pa.push({ id: "materiais", titulo: Na(5, "LISTA DE MATERIAIS"), formato: "A1", fn: Aa });
Pa.push({ id: "isometrica", titulo: "PERSPECTIVA ISOMÉTRICA E SEQUÊNCIA DE MONTAGEM", formato: "A2", fn: Ba });
if (La.foto3d) Pa.push({ id: "perspectiva3d", titulo: "PERSPECTIVA 3D - VOLUMETRIA E AMPLIADAS", formato: "A1", fn: Ia });
void Oa;
return Pa;
}
var Ka = { detectar: p, preparar: v, defs: Ja, classe: n, _int: { linhasLista: za, larguraVista: u, natural: L, planosContravento: R } };
a.AcoPranchasTrelica = Ka;
if (typeof module !== "undefined" && module.exports) module.exports = Ka;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
