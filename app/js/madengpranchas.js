/*RA:0b528b1d2a20e5cf71dda7f36ef38271:4b885756431497ce0a576100ebfda6f9*/
(function (a) {
"use strict";
function b(Xa, Ya) { if (a[Xa]) return a[Xa]; if (typeof require === "function") { try { return require(Ya); } catch (Za) { } } return null; }
var c = b("MadPranchas", "./madpranchas.js"), d = c && c._i;
function e() { return b("Prancha", "./prancha.js"); }
var f = {
versao: "2.11", data: "24/10/2026",
layers: { "MAD-ACO": "EST-MAD-ACO", "MAD-LIG": "EST-MAD-LIG", "MAD-LAM": "EST-MAD-LAM" },
base: { "MAD-ACO": "MAD-CORTE", "MAD-LIG": "MAD-FERRAGEM", "MAD-LAM": "MAD-HACHURA" },
folhas: {
E01: "LOCAÇÃO, BASES E REAÇÕES NA FUNDAÇÃO", E02: "PLANTA ESTRUTURAL DOS DECKS (PISO)", E03: "PLANTA DE COBERTURA", E04: "PÓRTICOS - ELEVAÇÕES E CORTES",
E05: "CORTES E ELEVAÇÕES GERAIS", E06: "DETALHES TÍPICOS DAS LIGAÇÕES", E07: "CONTRAVENTAMENTO", E08: "DESENHOS DE OFICINA POR PEÇA", E09: "PAINÉIS CLT - PAGINAÇÃO E USINAGEM",
E10: "TABELA DE PEÇAS POR POSIÇÃO", E11: "TABELA DE FERRAGENS E CONECTORES", E12: "MANUAL DE MONTAGEM"
},
marcas: { PL: "pilar de MLC", VL: "viga de MLC (altura variável)", TL: "terça de MLC", BQ: "bloqueador", ES: "escora", VG: "verga", TR: "travessa", PD: "pendural", TI: "fita de contraventamento", DB: "barrote do deck superior", DV: "viga do deck superior", DP: "pilarete do deck superior", DW: "viga do deck inferior", DC: "barrote do deck inferior", DQ: "pilar do deck inferior", DY: "diagonal do contraventamento do deck", EL: "longarina da escada", ED: "degrau da escada" },
escalas: { planta: [50, 100], porticos: [25, 50], ligacao: [2, 5, 10] }
};
var g = "Documento gerado pelo sistema — emissão somente após conferência e ART do responsável técnico";
function h(Xa) { return Xa.forma === "quadrado" ? Xa.b : (Xa.forma === "duplo" ? Xa.h : Xa.d); }
function i(Xa, Ya) { var Za = Xa.base && Xa.base.cruz && Xa.base.cruz.a; if (Za != null) return Za; return Ya && Ya.forma === "duplo" && Xa.base ? Ya.h / 2 - 4 * (Xa.base.d || 0.016) : 0.076; }
function j(Xa, Ya) { return Ya && Ya.forma === "duplo" ? Math.round((Ya.h - 0.02) * 1000) : (Xa.chapa ? Xa.chapa.largura_mm : 193); }
function k(Xa, Ya) { if (Xa == null || Xa === "") return Ya; var Za = Number(Xa); return isFinite(Za) ? Za : Ya; }
function l(Xa) { return Array.isArray(Xa) ? Xa : []; }
function m(Xa) { return Xa == null ? "" : String(Xa); }
function n(Xa, Ya) { return [Xa[0] - Ya[0], Xa[1] - Ya[1], Xa[2] - Ya[2]]; }
function o(Xa, Ya) { return Xa[0] * Ya[0] + Xa[1] * Ya[1] + Xa[2] * Ya[2]; }
function p(Xa, Ya) { return [Xa[0] * Ya, Xa[1] * Ya, Xa[2] * Ya]; }
function q(Xa, Ya) { return [Xa[1] * Ya[2] - Xa[2] * Ya[1], Xa[2] * Ya[0] - Xa[0] * Ya[2], Xa[0] * Ya[1] - Xa[1] * Ya[0]]; }
function r(Xa) { var Ya = Math.sqrt(o(Xa, Xa)); return Ya > 1e-12 ? p(Xa, 1 / Ya) : [0, 0, 0]; }
function s(Xa) { return String(Math.round(Xa * 1000)); }
function t(Xa) { return Math.round(Xa * 10) / 10; }
function u(Xa) { return Math.round(Xa * 100) / 100; }
function v(Xa) { return ("0" + Xa).slice(-2); }
function w() { var Xa = new Date(); return v(Xa.getDate()) + "/" + v(Xa.getMonth() + 1) + "/" + Xa.getFullYear(); }
function x(Xa) { return d.br(Xa * 100, 1) + " % (" + d.br(Math.atan(Xa) * 180 / Math.PI, 1) + " gr)"; }
function y(Xa, Ya) {
var Za = b("MadLig", "./madligacoes.js");
if (Za && Za.bordas) return Za.bordas(Xa, Ya);
var _a = Math.abs(Math.sin(Ya)), $a = Math.abs(Math.cos(Ya));
return { a1: (4 + 3 * $a) * Xa, a2: 4 * Xa, a3t: Math.max(7 * Xa, 0.08), a3c: 4 * Xa, a4t: Math.max((2 + 2 * _a) * Xa, 3 * Xa), a4c: 3 * Xa };
}
var z = "NBR 7190-1:2022, 7.1.10, Tab. 14, p. 53 (cópia de consulta; via motor de ligações)";
function A(Xa, Ya, Za) {
var _a = Ya - Xa[0], $a = Za - Xa[1], ab = Math.sqrt(_a * _a + $a * $a) || 1, bb = _a / ab, cb = $a / ab, db = Math.min(Math.abs(bb) > 1e-9 ? 7 / Math.abs(bb) : 1e9, Math.abs(cb) > 1e-9 ? 2.2 / Math.abs(cb) : 1e9);
return [Xa[0] + bb * db, Xa[1] + cb * db];
}
var B = [[/^T\d/, "TL"], [/^V\d/, "VL"], [/^P\d/, "PL"], [/^BL/, "BQ"], [/^ES\d/, "ES"], [/^VG/, "VG"], [/^TR/, "TR"], [/^PD/, "PD"], [/^FX\d/, "TI"],
[/^DS-B/, "DB"], [/^DS-V/, "DV"], [/^DS-P/, "DP"], [/^DI-V/, "DW"], [/^DI-B/, "DC"], [/^DI-P/, "DQ"], [/^D[SI]-CV\d/, "DY"], [/^ESC-L/, "EL"], [/^ESC-D/, "ED"]];
var C = { TL: "terça", VL: "viga V", PL: "pilar", BQ: "bloqueador", ES: "escora", VG: "verga", TR: "travessa", PD: "pendural", TI: "fita de contraventamento",
DB: "barrote do deck superior", DV: "viga do deck superior", DP: "pilarete do deck superior", DW: "viga do deck inferior", DC: "barrote do deck inferior", DQ: "pilar do deck inferior", DY: "diagonal do contraventamento do deck", EL: "longarina da escada", ED: "degrau da escada" };
function D(Xa) { for (var Ya = 0; Ya < B.length; Ya++) if (B[Ya][0].test(Xa)) return B[Ya][1]; return null; }
function E(Xa) { var Ya = m(Xa), Za = /GL\s?(\d+[hc])/i.exec(Ya); if (Za) return "GL" + Za[1]; if (/eucalipto/i.test(Ya)) return "Eucalipto roliço"; return Ya.split(" — ")[0].slice(0, 22); }
function F(Xa) { var Ya = m(Xa); if (/autoclav|CCA|CCB/i.test(Ya)) return /categoria de uso 5/i.test(Ya) ? "CCA cat. 5" : "CCA/CCB cat. 4"; return null; }
function G(Xa) {
var Ya = [];
l(Xa).forEach(function (Za) {
var _a = Za.secao; if (!_a || !Za.p0 || !Za.p1) return;
var $a = n(Za.p1, Za.p0), ab = Math.sqrt(o($a, $a)); if (ab < 1e-6) return;
var bb = p($a, 1 / ab), cb = Za.up || [0, 0, 1], db = r(n(cb, p(bb, o(cb, bb))));
if (o(db, db) < 0.5) { var eb = Math.abs(bb[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]; db = r(n(eb, p(bb, o(eb, bb)))); }
var fb = r(q(db, bb)), gb, hb, ib = null;
if (_a.tipo === "circ") { gb = _a.d; hb = _a.d; } else if (_a.tipo === "perfil") { gb = _a.b; ib = _a.perfil; var jb = ib.map(function (kb) { return kb[1]; }); hb = Math.max.apply(null, jb) - Math.min.apply(null, jb); } else { gb = _a.b; hb = _a.h; }
Ya.push({ id: Za.id, grupo: Za.grupo, desc: m(Za.descricao), esp: m(Za.especificacao), material: m(Za.material), secao: _a, p0: Za.p0, p1: Za.p1, dl: fb, ext: [ab, gb, hb], u: bb, v: db, w: fb, b: gb, h: hb, perfil: ib,
comp: k(Za.comprimento_m, ab), vol: k(Za.volume_m3, 0), qtd: Za.qtd == null ? 1 : Za.qtd, prefixo: D(Za.id) });
});
return Ya;
}
function H(Xa) {
var Ya = Xa.secao;
if (Ya.tipo === "circ") return "Ø" + d.cm(Ya.d);
if (Ya.tipo === "perfil") return d.cm(Ya.b) + " x var.";
return d.cm(Ya.b) + "x" + d.cm(Ya.h);
}
function I(Xa) {
var Ya = {}, Za = [];
Xa.forEach(function (bb) {
if (!bb.prefixo || bb.prefixo === "TI") return;
var cb = bb.prefixo === "DP" ? Math.ceil(bb.comp * 10 - 1e-9) * 10 : Math.round(bb.comp * 100);
var db = bb.perfil ? "|" + Math.round(bb.perfil[0][1] * 1000) : "";
var eb = bb.prefixo + "|" + H(bb) + "|" + cb + db + "|" + bb.material.slice(0, 12);
if (!Ya[eb]) { Ya[eb] = { prefixo: bb.prefixo, chave: eb, sec: H(bb), Lcm: cb, itens: [] }; Za.push(eb); }
Ya[eb].itens.push(bb);
});
var _a = {}; Za.forEach(function (bb) { (_a[Ya[bb].prefixo] = _a[Ya[bb].prefixo] || []).push(Ya[bb]); });
var $a = {}, ab = [];
Object.keys(_a).sort().forEach(function (bb) {
_a[bb].sort(function (cb, db) { return (db.itens[0].b * db.itens[0].h - cb.itens[0].b * cb.itens[0].h) || (db.Lcm - cb.Lcm); }).forEach(function (cb, db) {
var eb = bb + "-" + v(db + 1), fb = 0, gb = 0, hb = 0;
cb.itens.forEach(function (kb) { $a[kb.id] = eb; fb += kb.vol; gb += kb.qtd; hb = Math.max(hb, kb.comp); kb.marca = eb; });
var ib = cb.itens[0], jb = F(ib.material);
ab.push({ marca: eb, prefixo: bb, qtd: gb, classe: E(ib.material), sec: cb.sec, h1h2: ib.perfil ? J(ib.perfil) : null, Lcm: Math.round(hb * 100), volUnit: fb / gb, volTot: fb, material: ib.material, trat: jb, perfil: !!ib.perfil, ids: cb.itens.map(function (kb) { return kb.id; }), desc: ib.desc });
});
});
return { porId: $a, tab: ab };
}
function J(Xa) {
var Ya = Xa.map(function (ab) { return ab[0]; }), Za = Math.min.apply(null, Ya), _a = Math.max.apply(null, Ya);
function $a(ab) { var bb = Xa.filter(function (cb) { return Math.abs(cb[0] - ab) < 1e-6; }).map(function (cb) { return cb[1]; }); return Math.max.apply(null, bb) - Math.min.apply(null, bb); }
return [$a(_a), $a(Za)];
}
function K(Xa, Ya) {
var Za = [], _a = [];
Ya.forEach(function (cb) { if (Za.indexOf(cb.p0[0]) < 0) Za.push(cb.p0[0]); if (_a.indexOf(cb.p0[1]) < 0) _a.push(cb.p0[1]); });
Za.sort(function (cb, db) { return cb - db; }); _a.sort(function (cb, db) { return cb - db; });
var $a = [], ab = Za.map(function (cb, db) { return { v: cb, nome: String(db + 1) }; }), bb = _a.map(function (cb, db) { return { v: cb, nome: String.fromCharCode(65 + db) }; });
Object.keys(Xa.reacoes || {}).sort().forEach(function (cb) {
var db = +cb.charAt(1), eb = +cb.charAt(2), fb = Xa.reacoes[cb];
if (!ab[db] || !bb[eb]) return;
$a.push({ no: cb, ix: db, iy: eb, x: ab[db].v, y: bb[eb].v, eixo: ab[db].nome + "-" + bb[eb].nome, Nmax: fb.Nmax, Nmin: fb.Nmin, Hmax: fb.Hmax, Mmax: fb.Mmax });
});
return { linhas: $a, eixosX: ab, eixosY: bb };
}
var L = "#000", M = "#c00000";
function N(Xa, Ya, Za, _a, $a) { return function (ab) { return [Ya + (ab[0] - _a) * Xa, Za + ($a - ab[1]) * Xa]; }; }
function O(Xa, Ya, Za, _a, $a) { return function (ab) { return [Ya + (ab[1] - _a) * Xa, Za + ($a - ab[2]) * Xa]; }; }
function P(Xa, Ya, Za, _a, $a) { return function (ab) { return [Ya + (ab[0] - _a) * Xa, Za + ($a - ab[2]) * Xa]; }; }
function Q(Xa, Ya) { return d.casco(d.caixaPeca(Xa).cantos.map(Ya)); }
function R(Xa, Ya, Za, _a, $a, ab) {
ab = ab || {};
return Za.map(function (bb) {
var cb = Q(bb, _a), db = Ya.pend[bb.id], eb = db ? "MAD-PEND" : ($a ? $a(bb) : "MAD-PECA");
Xa.poli(cb, eb, true, ' data-peca="' + d.esc(bb.id) + '"' + (bb.marca ? ' data-marca="' + d.esc(bb.marca) + '"' : "") + (db ? ' data-pend="1"' : ""));
return { pc: bb, poly: cb, a: _a(bb.p0), b: _a(bb.p1), red: !!db };
});
}
function S(Xa, Ya, Za, _a) {
_a = _a || {};
var $a = Xa.D, ab = {};
Ya.sort(function (bb, cb) { return (cb.red - bb.red) || (d.hip(cb.b[0] - cb.a[0], cb.b[1] - cb.a[1]) - d.hip(bb.b[0] - bb.a[0], bb.b[1] - bb.a[1])); });
Ya.forEach(function (bb) {
var cb = bb.pc.marca; if (!cb) return;
if (_a.umaPorMarca && ab[cb]) return;
var db = bb.red ? M : null, eb = ' data-rotulo="' + d.esc(cb) + '"';
var fb = d.rotuloPeca($a, bb.poly, bb.a, bb.b, cb, Za, { cor: db, attr: eb, raio: _a.raio || 24, dentro: _a.dentro });
if (!fb) fb = d.rotuloPeca($a, bb.poly, bb.a, bb.b, cb, Za, { cor: db, attr: eb, raio: _a.raio2 || 46 });
if (fb) ab[cb] = 1; else if (!_a.umaPorMarca) Xa.avisos.push("Folha " + Xa.rotulo + ": a marca " + cb + " (" + bb.pc.id + ") não achou lugar livre.");
});
return ab;
}
function T(Xa) {
var Ya = 1e9, Za = 1e9, _a = -1e9, $a = -1e9;
Xa.forEach(function (ab) { ab.poly.forEach(function (bb) { Ya = Math.min(Ya, bb[0]); Za = Math.min(Za, bb[1]); _a = Math.max(_a, bb[0]); $a = Math.max($a, bb[1]); }); });
return [Ya, Za, _a, $a];
}
function U(Xa) {
var Ya = [], Za = [], _a = [];
Xa.forEach(function ($a) { d.caixaPeca($a).cantos.forEach(function (ab) { Ya.push(ab[0]); Za.push(ab[1]); _a.push(ab[2]); }); });
return { x0: Math.min.apply(null, Ya), x1: Math.max.apply(null, Ya), y0: Math.min.apply(null, Za), y1: Math.max.apply(null, Za), z0: Math.min.apply(null, _a), z1: Math.max.apply(null, _a) };
}
function V(Xa, Ya, Za, _a, $a) { Xa.seta(Ya, Za, _a, $a, 2.4); }
function W(Xa, Ya, Za, _a, $a, ab) {
var bb = Xa.D, cb = ab || 12;
Za.forEach(function (lb) {
var mb = Ya([lb.v, 0, 0]), nb = bb.raioBalao(lb.nome);
bb.linha(mb[0], $a[1] - cb, mb[0], $a[3] + cb, "MAD-EIXO");
bb.balao(mb[0], $a[1] - cb - nb, lb.nome, ' data-eixo="' + lb.nome + '"'); bb.balao(mb[0], $a[3] + cb + nb, lb.nome);
});
_a.forEach(function (lb) {
var mb = Ya([0, lb.v, 0]), nb = bb.raioBalao(lb.nome);
bb.linha($a[0] - cb, mb[1], $a[2] + cb, mb[1], "MAD-EIXO");
bb.balao($a[0] - cb - nb, mb[1], lb.nome, ' data-eixo="' + lb.nome + '"'); bb.balao($a[2] + cb + nb, mb[1], lb.nome);
});
var db = $a[1] - cb - 2 * bb.raioBalao("1") - 3, eb = $a[0] - cb - 2 * bb.raioBalao("A") - 3;
if (Za.length > 1) {
var fb = Za.map(function (lb) { return [Ya([lb.v, 0, 0])[0], db]; }), gb = [];
for (var hb = 0; hb + 1 < Za.length; hb++) gb.push(d.cm(Za[hb + 1].v - Za[hb].v));
bb.cadeia(fb, 7, gb, { semExt: true, attrs: gb.map(function () { return ' data-cota="eixos-x"'; }) });
}
if (_a.length > 1) {
var ib = _a.map(function (lb) { return [eb, Ya([0, lb.v, 0])[1]]; }), jb = [];
for (var kb = 0; kb + 1 < _a.length; kb++) jb.push(d.cm(_a[kb + 1].v - _a[kb].v));
bb.cadeia(ib, 7, jb, { semExt: true, attrs: jb.map(function () { return ' data-cota="eixos-y"'; }) });
}
}
function X(Xa, Ya, Za, _a, $a, ab) {
ab = ab || {};
Xa.ret(Ya, Za, _a, $a, ab.cam || "MAD-CORTE", ab.attr);
var bb = Math.max(1.3, (ab.lam || 0.04) * (ab.s || 100)), cb = ab.horiz !== false;
if (cb) { for (var db = Za + bb; db < Za + $a - 0.3; db += bb) Xa.linha(Ya + 0.2, db, Ya + _a - 0.2, db, "MAD-LAM"); }
else { for (var eb = Ya + bb; eb < Ya + _a - 0.3; eb += bb) Xa.linha(eb, Za + 0.2, eb, Za + $a - 0.2, "MAD-LAM"); }
}
function Y(Xa, Ya, Za, _a, $a) { if (Math.min(_a, $a) < 0.9) Xa.cheio([[Ya, Za], [Ya + Math.max(_a, 0.5), Za], [Ya + Math.max(_a, 0.5), Za + Math.max($a, 0.5)], [Ya, Za + Math.max($a, 0.5)]], L); else { Xa.ret(Ya, Za, _a, $a, "MAD-ACO"); Xa.hachura(Ya, Za, _a, $a, 1.2, "MAD-HACHURA"); } }
function Z(Xa, Ya, Za, _a, $a) { Xa.circ(Ya, Za, Math.max(_a, 0.5), "MAD-LIG"); if ($a) { Xa.linha(Ya - _a * 1.7, Za, Ya + _a * 1.7, Za, "MAD-EIXO"); Xa.linha(Ya, Za - _a * 1.7, Ya, Za + _a * 1.7, "MAD-EIXO"); } }
function _(Xa, Ya) {
var Za = G(Xa.fonte && Xa.fonte.pecas), _a = I(Za), $a = { res: Xa, pcs: Za, marcas: _a };
$a.por = function (ab) { return Za.filter(function (bb) { return ab.test(bb.id); }); };
$a.cobertura = Za.filter(function (ab) { return /^(T\d|V\d|BL|ES\d|TR|PD|FX\d)/.test(ab.id); });
$a.pilares = Za.filter(function (ab) { return /^P\d/.test(ab.id); });
$a.vergas = Za.filter(function (ab) { return /^VG/.test(ab.id); });
$a.decks = Za.filter(function (ab) { return /^(DS-|DI-|ESC-)/.test(ab.id); });
$a.reac = K(Xa, $a.pilares);
$a.pend = {};
l(Xa.auditoria && Xa.auditoria.achados).forEach(function (ab) { if (ab.peca) $a.pend[ab.peca] = ab.mensagem; });
$a.fonteTodos = l(Xa.fonte && Xa.fonte.pecas);
return $a;
}
function $(Xa, Ya, Za, _a, $a, ab) {
var bb = Xa.res.ligacoes, cb = Ya.E.T, db = 1000 / $a / 1000 * 1000 / 1000;
var eb = 1 / $a, fb = bb.base, gb = bb.placaBase, hb = Xa.res.secoes.P, ib = h(hb), jb = i(bb, hb) * 1000;
var kb = gb.dimensoes_mm[0], lb = gb.espessura_mm, mb = fb.comprimento * 1000, nb = j(fb, hb), ob = fb.d * 1000, pb = fb.a1 * 1000, qb = fb.a3 * 1000;
var rb = Math.max(kb + 200, 600) * eb, sb = 170 * eb, tb = Za + 14, ub = _a + 12 + (mb + 60) * eb + sb * 0;
var vb = _a + 14, wb = vb + (mb + 120) * eb;
var xb = tb + rb / 2;
Ya.ret(tb, wb + lb * eb, rb, sb, "MAD-CONTEXTO"); Ya.hachura(tb, wb + lb * eb, rb, sb, 2.2, "MAD-CONTEXTO");
Y(Ya, xb - kb * eb / 2, wb, kb * eb, lb * eb);
var yb = za;
var zb = wb - yb * eb, Ab = mb * eb + 40 * eb;
X(Ya, xb - ib * 1000 * eb / 2, zb - Ab, ib * 1000 * eb, Ab, { horiz: false, s: 1000 * eb * 1.0, lam: 0.04 });
Y(Ya, xb - nb * eb / 2, wb - (mb + yb) * eb, nb * eb, (mb + yb) * eb, true);
Ya.ret(xb - nb * eb / 2, wb - (mb + yb) * eb, nb * eb, (mb + yb) * eb, "MAD-ACO");
var Bb = fb.nr;
for (var Cb = 0; Cb < Bb; Cb++) [-1, 1].forEach(function (Mb) { Z(Ya, xb + Mb * jb * eb, wb - (yb + qb + Cb * pb) * eb, ob * eb / 2, Cb === 0 || Cb === Bb - 1); });
Ya.linha(xb - nb * eb / 2, wb, xb - ib * 1000 * eb / 2 - 2, wb, "MAD-ACO");
var Db = xb + nb * eb / 2 + 8, Eb = [];
Eb.push([Db, wb - yb * eb]); for (var Fb = 0; Fb < Bb; Fb++) Eb.push([Db, wb - (yb + qb + Fb * pb) * eb]); Eb.push([Db, wb - (mb + yb) * eb]);
var Gb = [s(qb / 1000)]; for (var Hb = 1; Hb < Bb; Hb++) Gb.push(s(pb / 1000)); Gb.push(s(qb / 1000));
Ya.cadeia(Eb, 7, Gb, { semExt: true, offs: [7, 12, -12, 16], attrs: Gb.map(function () { return ' data-cota="base-a1a3"'; }) });
Ya.cota(xb - kb * eb / 2, wb + lb * eb + sb + 6, xb + kb * eb / 2, wb + lb * eb + sb + 6, -4, String(kb), { semExt: true, offs: [-8, -12] });
Ya.cota(xb - jb * eb, wb - (mb + yb) * eb - 6, xb + jb * eb, wb - (mb + yb) * eb - 6, 4, s(2 * jb / 1000), { semExt: true, offs: [8, 12] });
if ($a <= 5) Ya.cota(tb - 3, wb, tb - 3, wb + lb * eb, -6, String(lb), { semExt: true });
var Ib = tb + rb + 10, Jb = vb + 2, Kb = cb.nota * 0.9;
var Lb = Ya.textos(Ib, Jb, [
(hb.forma === "duplo" ? "BA-01 - base em garfo (LG01)" : "BA-01 - base em cruz (LG01)"),
"placa " + kb + "x" + kb + "x" + lb + " mm (" + (Xa.res.secoes.P.forma === "duplo" ? "pilar duplo, 2 peças de " + d.cm(hb.b) + "x" + d.cm(hb.h) + " cm" : Xa.res.secoes.P.forma === "quadrado" ? "pilar " + d.cm(ib) + "x" + d.cm(ib) + " cm" : "pilar Ø" + d.cm(ib) + " cm") + ")",
(hb.forma === "duplo" ? "4 chapas externas do garfo (2 por peça) t = 12 mm x " : "2 chapas em cruz t = " + (fb.chapa ? fb.chapa.t_mm : 16) + " mm x ") + nb + " x " + Math.round(mb + yb) + " mm (" + Math.round(mb) + " embutidos + " + yb + " de folga)" + (hb.forma === "duplo" ? "" : ", fendas de 18 mm"),
fb.n + (hb.forma === "duplo" ? " parafusos passantes inox Ø" : " pinos inox Ø") + ob + (hb.forma === "duplo" ? " por peça (" : " por chapa (") + fb.nc + " colunas x " + Bb + " linhas), " + (hb.forma === "duplo" ? "aparentes, ajustados" : "ocultos, tampão de madeira"),
gb.chumbadores.total + " chumbadores M20 inox A4-70 (" + gb.chumbadores.porLado + " por lado), ancoragem química",
"embutimento do chumbador e sistema químico: pela fundação, outra empresa (" + ma(Xa, "embutimento", "LG01, E01", "Embutimento e sistema químico do chumbador M20, argamassa de nivelamento sob a placa e tolerância de locação dos chumbadores: pela fundação (outra empresa)", "", "fundação") + ")",
"folga entre o pé do pilar e a placa (pé elevado e drenado): " + yb + " mm, adotado (" + ma(Xa, "folga-pe", "LG01, E01", "Folga entre o pé do pilar e a placa de base (pé elevado e drenado): o cálculo não fixa", yb + " mm; a chapa em cruz sobe " + Math.round(mb + yb) + " mm = " + Math.round(mb) + " embutidos + " + yb + " de folga") + ")",
"chumbadores a +/- " + (gb.dimensoes_mm[0] - 100) / 2 + " mm do eixo, nos cantos (braço z = placa - 100 mm do cálculo; afastamento lateral = premissa RA)",
(gb.solda ? "solda chapa-placa: " + (gb.solda.tipo === "penetracao-total" ? "PENETRAÇÃO TOTAL com controle (filete reprovou)" : "filete") + ", eta " + d.br(gb.solda.eta, 2) + (gb.solda.ok === false ? " - NÃO ATENDE" : "") : ""),
(gb.flexao ? "placa t = " + lb + " mm: flexão eta " + d.br(gb.flexao.eta, 2) + "; chumbadores (tração + cortante) eta " + d.br(gb.chumbadores.verificacao ? gb.chumbadores.verificacao.eta : 0, 2) : ""),
"madeira nunca em contato com o concreto; topo e pé protegidos (PT)"
].filter(Boolean), Kb, { wmax: Math.max(60, (Xa.geo.area.x + Xa.geo.area.w) - Ib - 4) });
return { x1: Ib + 60, y1: Math.max(wb + lb * eb + sb + 14, Jb + Lb) };
}
function aa(Xa, Ya, Za, _a, $a) {
var ab = Xa.res.ligacoes, bb = 1 / $a, cb = Xa.res.secoes.P, db = h(cb), eb = ab.placaBase, fb = eb.dimensoes_mm[0], gb = ab.base;
var hb = j(gb, cb), ib = i(ab, cb) * 1000, jb = fb - 100;
var kb = Za + fb * bb / 2 + 14, lb = _a + fb * bb / 2 + 8;
Y(Ya, kb - fb * bb / 2, lb - fb * bb / 2, fb * bb, fb * bb, true); Ya.ret(kb - fb * bb / 2, lb - fb * bb / 2, fb * bb, fb * bb, "MAD-ACO");
if (cb.forma === "duplo") {
var mb = Xa.res.secoes.V.b * 1000, nb = cb.b * 1000, ob = cb.h * 1000, pb = 12, qb = fb - 100;
[-1, 1].forEach(function (vb) {
var wb = vb < 0 ? -(mb / 2 + nb) : mb / 2;
Ya.ret(kb + wb * bb, lb - ob / 2 * bb, nb * bb, ob * bb, "MAD-OCULTA");
Ya.ret(kb + (wb - pb) * bb, lb - hb / 2 * bb, pb * bb, hb * bb, "MAD-ACO"); Ya.ret(kb + (wb + nb) * bb, lb - hb / 2 * bb, pb * bb, hb * bb, "MAD-ACO");
});
var rb = 10 * bb, sb = qb / 2 * bb;
[-1, 1].forEach(function (vb) { [-1, 1].forEach(function (wb) { Z(Ya, kb + vb * sb, lb + wb * sb, Math.max(rb, 0.9), true); }); });
Ya.cota(kb - sb, lb + fb * bb / 2 + 2, kb + sb, lb + fb * bb / 2 + 2, -6, String(qb), { semExt: false, offs: [-12, -18] });
Ya.cota(kb - fb * bb / 2, lb - fb * bb / 2 - 2, kb + fb * bb / 2, lb - fb * bb / 2 - 2, 6, String(fb), { semExt: false, offs: [10, 14] });
return { w: fb * bb + 28, h: fb * bb + 30 };
}
Ya.ret(kb - db * 1000 * bb / 2, lb - db * 1000 * bb / 2, db * 1000 * bb, db * 1000 * bb, "MAD-OCULTA");
Ya.ret(kb - hb * bb / 2, lb - 8 * bb, hb * bb, 16 * bb, "MAD-ACO"); Ya.ret(kb - 8 * bb, lb - hb * bb / 2, 16 * bb, hb * bb, "MAD-ACO");
var tb = 10 * bb, ub = jb / 2 * bb;
[-1, 1].forEach(function (vb) { [-1, 1].forEach(function (wb) { Z(Ya, kb + vb * ub, lb + wb * ub, Math.max(tb, 0.9), true); }); });
Ya.cota(kb - ub, lb + fb * bb / 2 + 2, kb + ub, lb + fb * bb / 2 + 2, -6, String(jb / 2 * 2 / 1000 * 1000 | 0), { semExt: false, offs: [-12, -18] });
Ya.cota(kb - fb * bb / 2, lb - fb * bb / 2 - 2, kb + fb * bb / 2, lb - fb * bb / 2 - 2, 6, String(fb), { semExt: false, offs: [10, 14] });
return { w: fb * bb + 28, h: fb * bb + 30 };
}
function ba(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Xa.geo.area, $a = Ya.E.T, ab = Za.pilares, bb = Za.reac.eixosX, cb = Za.reac.eixosY, db = 16;
if (!ab.length || !bb.length) { Ya.texto(_a.x + 10, _a.y + 20, "Fonte sem pilares: sem locação, não emitir.", $a.titulo, { cor: M }); return { escala: "INDICADA" }; }
var eb = d.escolher(f.escalas.planta, function (Cb) { var Db = 1000 / Cb; return (bb[bb.length - 1].v - bb[0].v) * Db + 90 <= _a.w * 0.5 && (cb[cb.length - 1].v - cb[0].v) * Db + 90 <= _a.h * 0.6; }), fb = 1000 / eb;
var gb = _a.x + 40, hb = _a.y + db + 38, ib = cb[cb.length - 1].v, jb = N(fb, gb, hb, bb[0].v, ib);
d.tituloVista(Ya, _a.x + 4, _a.y + 2, "PLANTA DE LOCAÇÃO DAS BASES", "ESC 1:" + eb);
var kb = [jb([bb[0].v, ib])[0], jb([bb[0].v, ib])[1], jb([bb[bb.length - 1].v, cb[0].v])[0], jb([bb[0].v, cb[0].v])[1]];
W(Xa, jb, bb, cb, kb, 14);
var lb = Xa.res.ligacoes, mb = lb.placaBase.dimensoes_mm[0] / 1000, nb = Xa.res.secoes.P, ob = h(nb);
Za.reac.linhas.forEach(function (Cb) {
var Db = jb([Cb.x, Cb.y]), Eb = mb * fb, Fb = ob * fb;
Ya.ret(Db[0] - Eb / 2, Db[1] - Eb / 2, Eb, Eb, "MAD-ACO", ' data-base="' + Cb.no + '"');
Ya.ret(Db[0] - Fb / 2, Db[1] - Fb / 2, Fb, Fb, "MAD-OCULTA");
Ya.linha(Db[0] - Fb * 0.35, Db[1], Db[0] + Fb * 0.35, Db[1], "MAD-ACO"); Ya.linha(Db[0], Db[1] - Fb * 0.35, Db[0], Db[1] + Fb * 0.35, "MAD-ACO");
[-1, 1].forEach(function (Gb) { [-1, 1].forEach(function (Hb) { Ya.circ(Db[0] + Gb * (mb - 0.1) / 2 * fb, Db[1] + Hb * (mb - 0.1) / 2 * fb, 0.8, "MAD-LIG"); }); });
Ya.texto(Db[0] + 1.5, Db[1] - Eb / 2 - 1.3, "BA-01", $a.marca, { attr: ' data-rotulo="BA-01"' });
Ya.texto(Db[0] + 1.5, Db[1] + Eb / 2 + $a.marcaDensa * 0.76 + 1.0, Cb.eixo, $a.marcaDensa);
});
var pb = Math.max(kb[2] + 70, _a.x + 270);
var qb = _a.x + _a.w - pb - 2;
var rb = 5, sb = _a.y + 2;
d.tituloVista(Ya, pb, sb, "BASE BA-01 (LG01) - PLANTA E ELEVAÇÃO", "ESC 1:" + rb);
var tb = aa(Xa, Ya, pb, sb + 22, rb);
var ub = $(Xa, Ya, pb + tb.w + 4, sb + 22, rb);
Xa.baseExtent = { y1: Math.max(sb + 22 + tb.h, ub.y1) };
var vb = Math.max(kb[3] + 40, Xa.baseExtent.y1 + 30), wb = _a.x + 4;
var xb = d.tituloVista(Ya, wb, vb, "QUADRO DE REAÇÕES NA FUNDAÇÃO (kN, kN.m) - VALORES DE CÁLCULO", null) + 1;
var yb = [{ t: "BASE" }, { t: "EIXO" }, { t: ["x", "(cm)"] }, { t: ["y", "(cm)"] }, { t: ["N compressão", "máx (kN)"] }, { t: ["N tração", "mín (kN)"] }, { t: ["H", "máx (kN)"] }, { t: ["M", "máx (kN.m)"] }, { t: "OBS.", al: "E" }];
var zb = Za.reac.linhas.map(function (Cb) {
var Db = Cb.Nmin < 0;
return [{ t: "BA-01 (" + Cb.no + ")", attr: ' data-reacao="' + Cb.no + '"' }, Cb.eixo, d.cm(Cb.x - Za.reac.eixosX[0].v), d.cm(Cb.y - Za.reac.eixosY[0].v),
{ t: d.br(Cb.Nmax, 2), attr: ' data-rN="' + Cb.no + '|Nmax|' + u(Cb.Nmax) + '"' }, { t: d.br(Cb.Nmin, 2), attr: ' data-rN="' + Cb.no + '|Nmin|' + u(Cb.Nmin) + '"' },
{ t: d.br(Cb.Hmax, 2), attr: ' data-rN="' + Cb.no + '|Hmax|' + u(Cb.Hmax) + '"' }, { t: d.br(Cb.Mmax, 2), attr: ' data-rN="' + Cb.no + '|Mmax|' + u(Cb.Mmax) + '"' },
{ t: Db ? "ARRANCAMENTO: a fundação resiste à tração (" + ma(Xa, "arrancamento", "E01", "Reação de arrancamento (N < 0) em bases do quadro: a fundação (outra empresa) precisa resistir à tração e ancorar os chumbadores", "", "fundação") + ")" : "" }];
});
var Ab = Ya.tabela(wb, vb + xb, yb, zb, { fs: $a.tabela, hl: 5.2 });
var Bb = vb + xb + Ab.h + 3;
Bb += Ya.textos(wb, Bb, [
"Valores de CÁLCULO (combinações últimas, NBR 8681), na base de cada pilar; N > 0 compressão, N < 0 arrancamento. Base engastada: o momento M entra no bloco/sapata. Pilaretes baixos dos decks fora desta tabela (cargas leves: conferir com o projetista da fundação); os pilares ALTOS do deck inferior (DQ, contraventados em X) têm N, H e M na folha D06 do caderno do deck.",
{ t: "Decomposição característica G / Q / vento (a ser pedida pela fundação): o motor devolve só a envoltória de cálculo (" + ma(Xa, "reacoes-carac", "E01", "Decomposição característica das reações em G / Q / vento: o motor devolve só a envoltória de cálculo", "reações de cálculo da tabela; a fundação pede a decomposição ao calculista", "RT") + ").", attr: ' data-pend="reacoes-caracteristicas"' },
"Tolerância de locação dos chumbadores e de nível da placa: definir com a fundação (" + ma(Xa, "embutimento", "LG01, E01", "", "") + ")."
], $a.nota * 0.9, { wmax: 560 });
return { escala: "1:" + eb };
}
function ca(Xa, Ya, Za) {
var _a = Xa.D, $a = Xa.geo.area, ab = _a.E.T;
var bb = U(Ya), cb = bb.x1 - bb.x0, db = bb.y1 - bb.y0, eb = Za.tit;
var fb = Za.area || [$a.x + 4, $a.y + 18, $a.x + $a.w * (Za.fw || 0.62), $a.y + $a.h - 2];
var gb = d.escolher(f.escalas.planta, function (lb) { var mb = 1000 / lb; return cb * mb + 2 * (Za.mx || 34) <= fb[2] - fb[0] && db * mb + 2 * (Za.my || 30) <= fb[3] - fb[1]; }), hb = 1000 / gb;
var ib = fb[0] + (Za.mx || 34), jb = fb[1] + (Za.my || 30), kb = N(hb, ib, jb, bb.x0, bb.y1);
d.tituloVista(_a, $a.x + 4, $a.y + 2, eb, "ESC 1:" + gb + (Za.sub ? " - " + Za.sub : ""));
return { f3: kb, s: hb, esc0: gb, cx: bb, caixa: [ib, jb, ib + cb * hb, jb + db * hb], disp: fb };
}
function da(Xa, Ya, Za, _a, $a) {
var ab = Za;
_a.forEach(function (bb) {
if (bb.tipo === "linha") Xa.linha(Ya, ab + 2, Ya + 12, ab + 2, bb.cam);
else if (bb.tipo === "ret") Xa.ret(Ya, ab - 0.5, 12, 5, bb.cam);
Xa.texto(Ya + 15, ab + 3.2, bb.t, $a, { cor: bb.cor });
ab += 7;
});
return ab - Za;
}
function ea(Xa, Ya, Za, _a, $a, ab) {
var bb = Xa.D, cb = bb.E.T, db = Xa.d.marcas.tab.filter(function (kb) { return _a.indexOf(kb.prefixo) >= 0; });
var eb = d.tituloVista(bb, Ya, Za, $a, null) + 1, fb = 0, gb = 0;
var hb = [{ t: "MARCA" }, { t: "QTD" }, { t: "CLASSE" }, { t: ["b x h", "(cm)"] }, { t: ["L", "(cm)"] }, { t: ["VOL.", "(m3)"] }];
var ib = db.map(function (kb) { fb += kb.qtd; gb += kb.volTot; return [{ t: kb.marca, attr: ' data-tab-marca="' + kb.marca + '"' }, String(kb.qtd), kb.classe, kb.h1h2 ? kb.sec.replace(" x var.", "") + " x " + d.br(kb.h1h2[0] * 100, 1) + ">" + d.br(kb.h1h2[1] * 100, 1) : kb.sec, String(kb.Lcm), d.br(kb.volTot, 3)]; });
ib.push({ total: [{ t: "TOTAL" }, String(fb), "", "", "", d.br(gb, 3)] });
var jb = bb.tabela(Ya, Za + eb, hb, ib, { fs: cb.tabela * 0.92, hl: 4.6 });
return eb + jb.h + 3;
}
function fa(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Ya.E.T, $a = Xa.geo.area;
var ab = Za.cobertura.concat(Za.pilares), bb = ca(Xa, ab, { tit: "PLANTA DE COBERTURA - TERÇAS, VIGAS V, TRAVAMENTOS E FITA", fw: 0.64 }), cb = bb.f3;
var db = [], eb = [];
R(Ya, Xa, Za.vergas, cb, function () { return "MAD-OCULTA"; });
var fb = Za.cobertura.filter(function (yb) { return yb.prefixo !== "TI"; });
eb = R(Ya, Xa, fb.concat(Za.pilares), cb, function (yb) { return /^(T\d|V\d)/.test(yb.id) ? "MAD-PRINCIPAL" : "MAD-PECA"; });
db = Za.cobertura.filter(function (yb) { return yb.prefixo === "TI"; }).map(function (yb) { var zb = cb(yb.p0), Ab = cb(yb.p1); Ya.linha(zb[0], zb[1], Ab[0], Ab[1], "MAD-PECA", ' data-peca="' + d.esc(yb.id) + '" data-marca="TI-01"'); return null; });
Za.cobertura.filter(function (yb) { return yb.prefixo === "TI"; }).forEach(function (yb) { yb.marca = "TI-01"; });
W(Xa, cb, Za.reac.eixosX, Za.reac.eixosY, bb.caixa, 12);
var gb = S(Xa, eb.filter(function (yb) { return !/^(BL|ES|TR|PD|P)/.test(yb.pc.id); }), _a.marca, { raio: 26 });
S(Xa, eb.filter(function (yb) { return /^(BL|ES)/.test(yb.pc.id); }), _a.marcaDensa, { umaPorMarca: true, raio: 30 });
S(Xa, eb.filter(function (yb) { return /^(TR|PD|P\d)/.test(yb.pc.id); }), _a.marca, { raio: 26 });
var hb = Za.cobertura.filter(function (yb) { return yb.prefixo === "TI"; })[0];
if (hb) { var ib = cb(hb.p0), jb = cb(hb.p1), kb = (ib[0] + jb[0]) / 2, lb = (ib[1] + jb[1]) / 2, mb = Ya.procura([kb, lb - 10], d.n && 14, 4, [bb.caixa[0] - 2, bb.caixa[1] - 2, bb.caixa[2] + 2, bb.caixa[3] + 2], { raio: 40 }); if (mb) { Ya.texto(mb[0], mb[1], "TI-01", _a.marcaDensa, { al: "C", meio: true }); Ya.linha(kb, lb, A(mb, kb, lb)[0], A(mb, kb, lb)[1], "MAD-FINA"); Ya.ponto(kb, lb, 0.4); } }
var nb = Za.por(/^T\d/)[0], ob = nb ? null : null;
var pb = Za.por(/^V\d/)[0], qb = pb && pb.perfil ? Math.abs((pb.perfil[1][1] - pb.perfil[0][1]) / (pb.perfil[1][0] - pb.perfil[0][0])) : null;
var rb = $a.x + $a.w * 0.66, sb = $a.y + 18;
var tb = da(Ya, rb, sb, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "terça TL e viga V VL (principais)" }, { tipo: "ret", cam: "MAD-PECA", t: "bloqueador BQ, escora ES, travessa TR, pendural PD, pilar PL" },
{ tipo: "linha", cam: "MAD-PECA", t: "fita metálica em X TI-01 (contraventamento, ver E07)" }, { tipo: "linha", cam: "MAD-OCULTA", t: "verga VG (abaixo da V, em linha tracejada)" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria (vermelho)" }], _a.nota * 0.9);
if (qb != null) {
var ub = sb + tb + 6; Ya.texto(rb, ub + 3, "Inclinação da água: i = " + x(qb) + ", caindo para o beiral (+y).", _a.nota * 0.95);
Ya.seta(rb + 90, ub + 8, 0, 1, 3);
var vb = ub + 14;
Ya.texto(rb, vb + 2, "Balão B-B: elevação da viga V na folha E04.", _a.nota * 0.9);
var wb = Ya.balao(rb + 100, vb + 12, "B", ' data-corte="B"');
}
var xb = sb + tb + 40;
ea(Xa, rb, xb, ["TL", "VL", "PL", "BQ", "ES", "TR", "PD", "VG"], "QUADRO DE MARCAS DA COBERTURA E DA CASA", 150);
return { escala: "1:" + bb.esc0 };
}
function ga(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Ya.E.T, $a = Xa.geo.area, ab = Xa.res.ligacoes;
var bb = Za.cobertura.filter(function (rb) { return /^(T\d|V\d|ES\d|FX\d)/.test(rb.id); });
var cb = ca(Xa, bb.concat(Za.pilares), { tit: "CONTRAVENTAMENTO DA COBERTURA - PLANTA", fw: 0.64 }), db = cb.f3;
R(Ya, Xa, bb.filter(function (rb) { return /^(T\d|V\d)/.test(rb.id); }), db, function () { return "MAD-CONTEXTO"; });
var eb = R(Ya, Xa, Za.pilares, db, function () { return "MAD-CONTEXTO"; });
var fb = R(Ya, Xa, bb.filter(function (rb) { return /^ES\d/.test(rb.id); }), db, function () { return "MAD-PECA"; });
Za.cobertura.filter(function (rb) { return rb.prefixo === "TI"; }).forEach(function (rb) { var sb = db(rb.p0), tb = db(rb.p1); Ya.linha(sb[0], sb[1], tb[0], tb[1], "MAD-PRINCIPAL", ' data-peca="' + d.esc(rb.id) + '" data-marca="TI-01"'); });
W(Xa, db, Za.reac.eixosX, Za.reac.eixosY, cb.caixa, 12);
S(Xa, fb, _a.marcaDensa, { umaPorMarca: true, raio: 30 });
var gb = Za.cobertura.filter(function (rb) { return rb.prefixo === "TI"; })[0];
if (gb) { var hb = db(gb.p0), ib = db(gb.p1), jb = (hb[0] + ib[0]) / 2, kb = (hb[1] + ib[1]) / 2, lb = Ya.procura([jb, kb - 10], 14, 4, [cb.caixa[0] - 2, cb.caixa[1] - 2, cb.caixa[2] + 2, cb.caixa[3] + 2], { raio: 40 }); if (lb) { Ya.texto(lb[0], lb[1], "TI-01", _a.marca, { al: "C", meio: true }); Ya.linha(jb, kb, A(lb, jb, kb)[0], A(lb, jb, kb)[1], "MAD-FINA"); Ya.ponto(jb, kb, 0.4); } }
var mb = Za.cobertura.filter(function (rb) { return rb.prefixo === "TI"; });
var nb = $a.x + $a.w * 0.66, ob = $a.y + 18;
ob += d.tituloVista(Ya, nb, ob, "LG10 - FITA E ESCORAS", "ver detalhes na folha E06B (LG10)") + 2;
var pb = ab.fita, qb = ab.escora;
ob += Ya.textos(nb, ob, [
"TI-01 - " + mb.length + " trechos de fita metálica perfurada em X (60 x 2,0 mm, galvanizada a fogo ou inox) sobre as terças, sob o lambri, com tensor.",
"N de cálculo na fita = " + d.br(pb.N_d, 2) + " kN; η = " + d.br(pb.eta, 3) + (pb.ok ? " (VERIFICADA)" : " (NÃO ATENDE)") + ". " + pb.parafusosPorPonta + " parafusos 5x50 por ponta.",
{ t: "Rk do parafuso 5x50 = " + d.br(pb.Rk_parafuso, 2) + " kN: " + (pb.fonteRk || "adotado pelo RT (24/10/2026)") + ".", attr: ' data-fonte="fita-rk"' },
"ES - " + Za.por(/^ES\d/).length + " escoras (mão-francesa) de MLC da terça à borda de baixo da V: " + qb.especificacao + ".",
"N de cálculo na escora = " + d.br(qb.N_d, 2) + " kN; η = " + d.br(qb.eta, 3) + (qb.ok ? " (VERIFICADA)" : " (NÃO ATENDE)") + ".",
"Bloqueadores BQ (travam a borda de baixo da terça na sucção do vento): " + ab.bloqueador.especificacao + "; η = " + d.br(ab.bloqueador.eta, 3) + "."
], _a.nota * 0.95, { wmax: $a.x + $a.w - nb - 3 });
da(Ya, nb, ob + 4, [{ tipo: "linha", cam: "MAD-PRINCIPAL", t: "fita em X (TI-01)" }, { tipo: "ret", cam: "MAD-PECA", t: "escora ES" }, { tipo: "ret", cam: "MAD-CONTEXTO", t: "terças, vigas V e pilares (contexto)" }], _a.nota * 0.9);
return { escala: "1:" + cb.esc0 };
}
function ha(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Ya.E.T, $a = Xa.geo.area;
var ab = Za.decks;
if (!ab.length) { Ya.texto($a.x + 10, $a.y + 20, "O projeto não tem decks.", _a.titulo); return { escala: "INDICADA" }; }
var bb = ca(Xa, ab, { tit: "PLANTA ESTRUTURAL DOS DECKS - VIGAS, BARROTES, PILARETES E ESCADA", fw: 0.73, mx: 30, my: 26 }), cb = bb.f3;
var db = ab.filter(function (ob) { return /^(DS-V|DI-V|ESC-L)/.test(ob.id); }), eb = ab.filter(function (ob) { return /^(DS-B|DI-B|ESC-D)/.test(ob.id); }), fb = ab.filter(function (ob) { return /^(DS-P|DI-P)/.test(ob.id); });
var gb = R(Ya, Xa, eb, cb, function () { return "MAD-FINA"; }), hb = R(Ya, Xa, db, cb, function () { return "MAD-PRINCIPAL"; }), ib = R(Ya, Xa, fb, cb, function () { return "MAD-CORTE"; });
ib.forEach(function (ob) { Ya.cheio(ob.poly, L); });
var jb = R(Ya, Xa, ab.filter(function (ob) { return /^D[SI]-MU\d/.test(ob.id); }), cb, function () { return "MAD-CONTEXTO"; }), kb = R(Ya, Xa, ab.filter(function (ob) { return /^D[SI]-CV\d/.test(ob.id); }), cb, function () { return "MAD-LIG"; });
S(Xa, kb, _a.marcaDensa, { umaPorMarca: true, raio: 34 });
S(Xa, hb, _a.marca, { raio: 22 });
S(Xa, gb, _a.marcaDensa, { umaPorMarca: true, raio: 26 });
S(Xa, ib, _a.marcaDensa, { umaPorMarca: true, raio: 30 });
var lb = $a.x + $a.w - 158, mb = $a.y + 18;
mb += da(Ya, lb, mb, [{ tipo: "ret", cam: "MAD-PRINCIPAL", t: "vigas DV, DW e longarinas EL" }, { tipo: "ret", cam: "MAD-FINA", t: "barrotes DB, DC e degraus ED" }, { tipo: "ret", cam: "MAD-CORTE", t: "pilaretes DP e pilares DQ (cortados, preenchidos)" }, { tipo: "ret", cam: "MAD-LIG", t: "diagonais do contraventamento em X DY (pilares altos)" }, { tipo: "ret", cam: "MAD-CONTEXTO", t: "muretas da fundação (outra empresa)" }, { tipo: "ret", cam: "MAD-PEND", t: "peça com pendência da auditoria" }], _a.nota * 0.9) + 5;
var nb = ["Deck superior: " + d.br((Xa.res.t7 && Xa.res.t7.areas && Xa.res.t7.areas.DS) || 0, 1) + " m2; deck inferior: " + d.br((Xa.res.t7 && Xa.res.t7.areas && Xa.res.t7.areas.DI) || 0, 1) + " m2.",
"Pilaretes do deck superior agrupados em faixas de 10 cm de comprimento (corte pelo terreno); a tabela E10 traz o volume exato da fonte.",
"Mãos-francesas (DS-MF), tábuas, apoios em bloco e guarda-corpo: quantidades na folha E10/E11; detalhe de apoio e de guarda-corpo na folha E06C.",
Xa.res.deck ? { t: "Deck, escada e guarda-corpo verificados pelo cálculo (T7, NBR 7190-1:2022, classe de umidade " + Xa.res.deck.umidade + "): η máximo " + d.br(Xa.res.deck.etaMax, 2) + " entre tábuas, barrotes, vigas, pilaretes, mãos-francesas e guarda-corpo; memorial T7 no pacote." }
: { t: "Deck e guarda-corpo sem verificação estrutural neste cálculo (rode o T7): verificar vigas, barrotes, pilaretes e a fixação do guarda-corpo antes de executar (" + ma(Xa, "lig-sem-verif", "LG03c, LG12, LG13, E02", "Ligações do deck e do guarda-corpo sem verificação de resistência neste cálculo", "desenhadas com o que o orçamento traz; verificar antes de executar", "RT") + ").", attr: ' data-pend="deck-sem-verificacao"' }];
Object.keys(Xa.pend).forEach(function (ob) { if (ab.some(function (pb) { return pb.id === ob; })) nb.push({ t: "Auditoria: " + Xa.pend[ob], cor: M, attr: ' data-pend="auditoria-' + ob + '"' }); });
mb += Ya.textos(lb, mb, nb, _a.nota * 0.9, { wmax: 155 }) + 3;
ea(Xa, lb, mb, ["DV", "DB", "DP", "DW", "DC", "DQ", "DY", "EL", "ED"], "QUADRO DE MARCAS DOS DECKS", 150);
return { escala: "1:" + bb.esc0 };
}
function ia(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Ya.E.T, $a = Xa.geo.area, ab = Xa.res.ligacoes;
var bb = Za.por(/^V\d/)[0];
if (!bb || !bb.perfil) { Ya.texto($a.x + 10, $a.y + 20, "Sem viga de altura variável na fonte.", _a.titulo); return { escala: "INDICADA" }; }
var cb = bb.perfil, db = cb.map(function (mc) { return mc[0]; }), eb = cb.map(function (mc) { return mc[1]; });
var fb = Math.min.apply(null, db), gb = Math.max.apply(null, db), hb = 8.7, ib = Math.max.apply(null, eb) + 0.55;
var jb = Xa.res.secoes.P, kb = jb.forma === "duplo" ? Xa.res.secoes.V.b / 2 + jb.b / 2 + 0.05 : 0.05;
var lb = Za.pilares.filter(function (mc) { return Math.abs(mc.p0[0] - bb.p0[0]) < kb; });
var mb = d.escolher(f.escalas.porticos, function (mc) { return (gb - fb) * 1000 / mc + 70 <= $a.w; }), nb = 1000 / mb;
var ob = $a.x + 38, pb = $a.y + 40, qb = O(nb, ob, pb, fb, ib);
d.tituloVista(Ya, $a.x + 4, $a.y + 2, "ELEVAÇÃO DA VIGA V (VL-01) - PÓRTICO LATERAL", "ESC 1:" + mb);
function rb(mc, nc) { return qb([0, mc, nc]); }
var sb = rb(fb, hb)[1];
Ya.linha(ob - 8, sb, ob + (gb - fb) * nb + 8, sb, "MAD-CONTEXTO");
var tb = Za.por(/^T\d/);
lb.forEach(function (mc) {
var nc = Q(mc, qb); Ya.poli(nc, "MAD-PECA", true, ' data-peca="' + mc.id + '" data-marca="' + mc.marca + '"');
var oc = nc.map(function (qc) { return qc[0]; }), pc = (Math.min.apply(null, oc) + Math.max.apply(null, oc)) / 2;
Ya.texto(pc, rb(0, hb + 1.0)[1], mc.marca, _a.marca, { al: "C", attr: ' data-rotulo="' + mc.marca + '"' });
});
var ub = cb.map(function (mc) { return rb(mc[0], mc[1]); });
Ya.poli(ub, "MAD-PRINCIPAL", true, ' data-peca="' + bb.id + '" data-marca="' + bb.marca + '"');
for (var vb = 1; vb <= 9; vb++) {
var wb = [], xb = fb, yb = gb, zb = [];
var Ab = function (mc) { var nc = cb; return null; };
}
Za.por(/^ES\d/).filter(function (mc) { return Math.abs(mc.p0[0] - bb.p0[0]) < 1.2; }).forEach(function (mc) { var nc = qb(mc.p0), oc = qb(mc.p1); Ya.linha(nc[0], nc[1], oc[0], oc[1], "MAD-OCULTA"); });
var Bb = tb.map(function (mc) { var nc = Q(mc, qb); Ya.poli(nc, "MAD-PECA", true, ' data-peca="' + mc.id + '" data-marca="' + mc.marca + '"'); return { g: nc, p: mc }; });
function Cb(mc) { var nc = null; for (var oc = 0; oc < cb.length; oc++) { var pc = cb[oc], qc = cb[(oc + 1) % cb.length]; if (Math.abs(pc[0] - qc[0]) < 1e-9) continue; var rc = Math.min(pc[0], qc[0]), sc = Math.max(pc[0], qc[0]); if (mc < rc - 1e-9 || mc > sc + 1e-9) continue; var tc = pc[1] + (qc[1] - pc[1]) * (mc - pc[0]) / (qc[0] - pc[0]); if (nc === null) nc = [tc, tc]; nc[0] = Math.max(nc[0], tc); nc[1] = Math.min(nc[1], tc); } return nc; }
var Db = lb.map(function (mc) { return mc.p0[1]; }).sort(function (mc, nc) { return mc - nc; }).filter(function (mc, nc, oc) { return nc === 0 || Math.abs(mc - oc[nc - 1]) > 1e-6; });
var Eb = [{ y: gb, nome: "A" }, { y: fb, nome: "B" }];
function Fb(mc, nc) { var oc = Cb(mc); return oc ? oc : [0, 0]; }
var Gb = Math.min.apply(null, Bb.map(function (mc) { return Math.min.apply(null, mc.g.map(function (nc) { return nc[1]; })); }));
[fb, gb].concat(Db).forEach(function (mc) {
var nc = Cb(mc); if (!nc) return;
var oc = rb(mc, nc[0]), pc = rb(mc, nc[1]), qc = mc !== fb && mc !== gb;
Ya.linha(oc[0], oc[1], oc[0], Gb - 9, "MAD-COTA"); Ya.texto(oc[0], Gb - 10.5, "+" + d.br(nc[0] - 8.7, 2) + "m", _a.cota, { al: "C", attr: ' data-nivel="topo"' });
Ya.ponto(pc[0], pc[1], 0.5);
Ya.texto(pc[0] + (qc ? (mc === Db[0] ? 18 : -18) : (mc === fb ? -12 : 12)), pc[1] + 5.5, "+" + d.br(nc[1] - 8.7, 2) + "m", _a.cota, { al: "C", attr: ' data-nivel="fundo"' });
});
Ya.balao(rb(gb, ib)[0] + 6, rb(gb, ib)[1] - 18, "A"); Ya.balao(rb(fb, ib)[0] - 6, rb(fb, ib)[1] - 18, "B");
var Hb = sb + 18, Ib = [[rb(fb, 0)[0], Hb]]; Db.forEach(function (mc) { Ib.push([rb(mc, 0)[0], Hb]); }); Ib.push([rb(gb, 0)[0], Hb]);
var Jb = []; for (var Kb = 0; Kb + 1 < Ib.length; Kb++) Jb.push(d.cm((Kb === 0 ? Db[0] - fb : (Kb === Ib.length - 2 ? gb - Db[Db.length - 1] : Db[Kb] - Db[Kb - 1]))));
Ya.cadeia(Ib, -7, Jb, { semExt: false, attrs: Jb.map(function () { return ' data-cota="v-vao"'; }) });
Ya.cota(Ib[0][0], Hb, Ib[Ib.length - 1][0], Hb, -16, d.cm(gb - fb), { semExt: true, attrs: [' data-cota="v-L"'] });
function Lb(mc, nc) { var oc = Cb(mc), pc = rb(mc, oc[0]), qc = rb(mc, oc[1]); Ya.cota(pc[0], pc[1], qc[0], qc[1], nc, d.cm(oc[0] - oc[1]), { semExt: false, attrs: [' data-cota="v-h"'] }); return oc[0] - oc[1]; }
var Mb = Lb(gb, 9), Nb = Lb(fb, -9);
var Ob = Xa.res.contraflechaV, Pb = Ob && Ob.aplicada && Ob.pontas[1] ? Ob.pontas[1].contraflecha_mm : 0, Qb = Ob && Ob.aplicada && Ob.pontas[0] ? Ob.pontas[0].contraflecha_mm : 0, Rb = Ob && Ob.aplicada && Ob.vao ? Ob.vao.contraflecha_mm : 0;
if (Ob && Ob.aplicada) [[gb, Pb, 1], [fb, Qb, -1]].forEach(function (mc) { var nc = Cb(mc[0]), oc = nc && rb(mc[0], nc[1]); if (!oc || !mc[1]) return; Ya.linha(oc[0], oc[1] + 1, oc[0] + mc[2] * 0.01, oc[1] + 10, "MAD-COTA"); Ya.texto(oc[0] + mc[2] * 0.5, oc[1] + 13.5, "CF = " + mc[1] + " mm", _a.cota, { al: mc[2] > 0 ? "L" : "R", attr: ' data-cota="v-cf"' }); });
if (Rb > 0 && Db.length > 1) { var Sb = (Db[0] + Db[Db.length - 1]) / 2, Tb = Cb(Sb), Ub = Tb && rb(Sb, Tb[1]); if (Ub) { Ya.linha(Ub[0], Ub[1] + 1, Ub[0] + 0.01, Ub[1] + 10, "MAD-COTA"); Ya.texto(Ub[0] + 0.5, Ub[1] + 13.5, "CF vão = " + Rb + " mm", _a.cota, { al: "L", attr: ' data-cota="v-cf-vao"' }); } }
Db.forEach(function (mc, nc) { Lb(mc, nc === 0 ? -9 : 9); });
var Vb = Math.abs((cb[1][1] - cb[0][1]) / (cb[1][0] - cb[0][0])), Wb = Math.abs((cb[cb.length - 1][1] - cb[cb.length - 2][1]) / (cb[cb.length - 1][0] - cb[cb.length - 2][0]));
var Xb = (Db[0] + gb) / 2, Yb = Cb(Xb), Zb = Yb && rb(Xb, Yb[1]);
if (Zb) {
Ya.texto(Zb[0], Zb[1] + 9, "FACE SUPERIOR i = " + x(Vb) + " (cai para a ponta A)  -  FACE INFERIOR DO BALANÇO B i = " + x(Wb), _a.nota, { al: "C", attr: ' data-anot="v-angulo"' });
Ya.texto(Zb[0], Zb[1] + 13.5, "FC VERTICAL 90 gr NAS PONTAS A E B  -  h1 = " + d.br(Mb * 100, 1) + " cm (A)  h2 = " + d.br(Nb * 100, 1) + " cm (B)" + (Ob && Ob.aplicada ? "" : "  -  CONTRAFLECHA 0 mm (" + ma(Xa, "contraflecha", "E04", "Contraflecha da V: o cálculo não especifica", "sem contraflecha (empenamento máximo 4 mm em 2 m, EN 14080)", "RT") + ")"), _a.nota, { al: "C", attr: ' data-anot="v-fc"' });
if (Ob && Ob.aplicada) Ya.texto(Zb[0], Zb[1] + 18, "CONTRAFLECHA DE FABRICA: " + (Rb ? "NO VAO = " + Rb + " mm" : "") + (Pb || Qb ? (Rb ? "; " : "") + "NA PONTA QUE DESCE A = " + Pb + " mm, B = " + Qb + " mm" : "") + " (" + ma(Xa, "contraflecha", "E04", "Contraflecha de fábrica da V (R21): decisão do coordenador, a validar pelo RT", "contraflecha de fábrica " + Ob.max_mm + " mm (" + (Rb ? "no vão " + Rb + " mm" : "") + (Pb || Qb ? (Rb ? "; " : "") + "na ponta que desce A " + Pb + " / B " + Qb + " mm" : "") + "; ≤ 2/3 de wG,inst = " + d.br(Ob.limiteNorma_mm, 1) + " mm, NBR 7190-1:2022 item 8.2; só compensa descida)" + (Ob.excedeNorma ? "; ACIMA DO LIMITE DA NORMA (escolha explícita)" : ""), "RT") + ")", _a.nota, { al: "C", attr: ' data-anot="v-cf"' });
}
[[gb, 1], [fb, -1]].forEach(function (mc) { var nc = Cb(mc[0]), oc = rb(mc[0], (nc[0] + nc[1]) / 2); for (var pc = -1; pc <= 1; pc++) Ya.linha(oc[0] + mc[1] * 0.4, oc[1] + pc * 3 + 1.2, oc[0] + mc[1] * 3.6, oc[1] + pc * 3 - 1.8, "MAD-HACHURA"); });
var _b = ob, $b = Hb + 40;
var ac = Za.marcas.tab.filter(function (mc) { return mc.marca === bb.marca; })[0];
var bc = [
bb.marca + " - " + ac.classe + " - " + d.cm(bb.b) + "x" + d.br(Mb * 100, 1) + ">" + d.br(Nb * 100, 1) + " x " + ac.Lcm + "  (b x h1>h2 x L, cm; A = ponta de topo mais baixo, o beiral)",
"h1 (ponta A) = " + d.br(Mb * 100, 1) + " cm; h2 (ponta B) = " + d.br(Nb * 100, 1) + " cm; sobre os apoios: " + Db.map(function (mc) { var nc = Cb(mc); return d.br((nc[0] - nc[1]) * 100, 1) + " cm"; }).join(" e ") + " (altura residual no apoio = a que governa o cisalhamento)." + (Ob && Ob.altura ? " Altura na ponta do balanço adotada pelo cálculo: " + d.br(Ob.altura.atual_m * 100, 0) + " cm (máximo atrás da testeira: " + d.br(Ob.altura.max_m * 100, 0) + " cm" + (Ob.altura.cresceu ? "; subiu de " + d.br(Ob.altura.inicial_m * 100, 0) + " cm para fechar a flecha do balanço" : "") + ")." : ""),
"Perfil poligonal: volume pela área do perfil (" + d.br(bb.vol, 3) + " m3 por viga), não pela média das pontas. Cisalhamento da seção variável com o fator do EN 14080 (memorial).",
"FC (face de corte): vertical, 90 gr, nas duas pontas. Posição do eixo de cada apoio medida da ponta B e comprimento de apoio = lado do pilar (" + d.cm(Xa.res.secoes.P.b || Xa.res.secoes.P.d) + " cm).",
(Ob && Ob.aplicada ? { t: "Contraflecha de fábrica da V (R21, a validar pelo RT; só compensa DESCIDA): " + (Rb ? "no meio do vão = " + Rb + " mm" : "") + (Pb || Qb ? (Rb ? "; " : "") + "na ponta que desce A = " + Pb + " mm e B = " + Qb + " mm" : "") + ", " + (Ob.excedeNorma ? "ACIMA DO LIMITE" : "dentro do limite") + " da NBR 7190-1:2022 (item 8.2: contraflecha ≤ 2/3 do deslocamento instantâneo das cargas permanentes, wG,inst = " + d.br(Ob.gInst_mm, 1) + " mm; limite " + d.br(Ob.limiteNorma_mm, 1) + " mm), arredondada para baixo ao mm (" + ma(Xa, "contraflecha") + "). " + (Ob.altura ? "Com a V de " + d.br(Ob.altura.atual_m * 100, 0) + " cm na ponta, a" : "A") + " flecha líquida do balanço é η " + d.br(Ob.etaLiquida, 2) + " (sem contraflecha " + d.br(Ob.etaSemContraflecha, 2) + "; limite " + (Ob.limiteFlecha || "L/150") + ", Tab. 21, p. 67 impr./PDF 79). Linha de contraflecha da V pela forma (invertida) da deformada instantânea de G; o fabricante marca e confere na mesa de colagem.", attr: ' data-pend="contraflecha"' } : { t: "Contraflecha: 0 mm no meio do vão, adotado (" + ma(Xa, "contraflecha", "E04", "Contraflecha da V: o cálculo não especifica", "sem contraflecha (empenamento máximo 4 mm em 2 m, EN 14080)", "RT") + "). Sem contraflecha o empenamento máximo é 4 mm em 2 m (EN 14080).", attr: ' data-pend="contraflecha"' }),
{ t: "Reforço transversal Ft,90 sobre o pilar: " + ab.reforcoV.parafusos + " parafusos SFS WT-T 8,2 x 300 (LG11, folha E06C).", attr: ' data-lg="LG11"' },
"Inclinação da face superior i = " + x(Vb) + " (caindo para a ponta A); face inferior no balanço B i = " + x(Wb) + ". As 12 terças TL-01 aparecem em seção sobre a V.",
"Níveis em metros relativos ao topo da placa de base (z = 0,00 = cota 8,70 do modelo da fonte); conferir com o nível do piso da arquitetura.",
"Reações no pé do pilar = quadro da folha E01 (valores de cálculo)."
];
Ya.textos(_b, $b, bc, _a.nota * 0.95, { wmax: (gb - fb) * nb + 20 });
var cc = Za.pilares.concat(Za.vergas).concat(Za.por(/^V\d/)).concat(Za.por(/^T\d/));
var dc = U(cc), ec = 50, fc = 1000 / ec, gc = $a.x + $a.w - (dc.x1 - dc.x0) * fc - 24, hc = $a.y + $a.h - 6 - (dc.z1 - 8.7) * fc - 20;
var ic = P(fc, gc, hc + 0, dc.x0, dc.z1);
d.tituloVista(Ya, gc - 10, hc - 22, "ELEVAÇÃO FRONTAL", "ESC 1:" + ec);
Ya.linha(gc - 6, ic([0, 0, 8.7])[1], gc + (dc.x1 - dc.x0) * fc + 6, ic([0, 0, 8.7])[1], "MAD-CONTEXTO");
var jc = [];
Za.pilares.forEach(function (mc) { Ya.poli(Q(mc, ic), "MAD-PECA", true); });
Za.vergas.forEach(function (mc) { Ya.poli(Q(mc, ic), "MAD-OCULTA", true); });
Za.por(/^V\d/).forEach(function (mc) { var nc = Q(mc, ic); Ya.poli(nc, "MAD-PRINCIPAL", true); });
Za.por(/^T\d/).forEach(function (mc) { Ya.poli(Q(mc, ic), "MAD-PECA", true); });
var kc = ic([0, 0, 11.05]), lc = ic([dc.x1, 0, 11.05]);
Ya.cota(ic([Za.reac.eixosX[0].v, 0, 8.7])[0], ic([0, 0, 8.7])[1] + 4, ic([Za.reac.eixosX[1].v, 0, 8.7])[0], ic([0, 0, 8.7])[1] + 4, -7, d.cm(Za.reac.eixosX[1].v - Za.reac.eixosX[0].v), { semExt: true });
Ya.texto(gc + 2, ic([0, 0, dc.z1])[1] - 4, "PL, VL e TL em elevação; vergas VG tracejadas (atrás)", _a.marcaDensa);
return { escala: "1:" + mb };
}
function ja(Xa) {
var Ya = y(Xa.d / 1000, Xa.alfa == null ? Math.PI / 2 : Xa.alfa), Za = [];
function _a($a, ab, bb) { if (ab == null) return; Za.push({ nome: $a, real: ab, min: Math.round(bb * 1000 * 10) / 10, ok: ab + 1e-6 >= bb * 1000 - 1e-6 }); }
_a("a1", Xa.a1, Ya.a1); _a("a2", Xa.a2, Ya.a2); _a("a3,t", Xa.a3, Ya.a3t); _a("a3,c", Xa.a3c, Ya.a3c); _a("a4,t", Xa.a4t, Ya.a4t); _a("a4,c", Xa.a4c, Ya.a4c);
return Za;
}
function ka(Xa) { return Xa.map(function (Ya) { return Ya.nome + " = " + Math.round(Ya.real) + " | " + d.br(Ya.min, 0) + (Ya.ok ? "" : " NÃO ATENDE"); }).join("; "); }
function la(Xa) {
var Ya = Xa.res.ligacoes, Za = Xa.res.secoes.P, _a = i(Ya, Za) * 1000, $a = Xa.res.secoes.VG, ab = [];
function bb(eb, fb, gb) { var hb = { nome: eb, d: fb.d * 1000, a1: fb.a1 * 1000, a3: fb.a3 * 1000, alfa: fb.alfa, n: fb.n, nc: fb.nc, nr: fb.nr, eta: fb.eta, ok: fb.ok !== false }; for (var ib in gb) hb[ib] = gb[ib]; return hb; }
var cb = Za.forma === "quadrado" ? Za.b : (Za.forma === "duplo" ? Za.h : Za.d * 0.85);
ab.push(bb("LG01 base (por chapa)", Ya.base, { a2: 2 * _a, a4t: cb * 500 - _a, a4c: cb * 500 - _a, a3c: Ya.base.a3 * 1000 }));
ab.push(bb("LG02 topo, no pilar", Ya.topo, { a2: 2 * _a, a4t: cb * 500 - _a, a4c: cb * 500 - _a, a3c: Ya.topo.a3 * 1000 }));
if (Ya.topoV) ab.push(bb("LG02 topo, na V", Ya.topoV, { a2: 100 }));
if ($a && Ya.verga) ab.push(bb("LG03 verga, pinos na fenda", Ya.verga.pinos, { a2: 2 * ($a.h / 2 - 4 * 0.012) * 1000, a4t: 4 * 12, a4c: 4 * 12 }));
if ($a && Ya.verga && Ya.verga.naV) { var db = xa(Xa); ab.push({ nome: "LG03 verga, parafusos Ø16 na V", d: db.d, a1: db.a1, a2: db.a2, a4t: db.he, alfa: db.alfa, n: db.n, nc: 2, nr: db.nCol, eta: db.eta, ok: db.ok }); }
return ab;
}
function ma(Xa, Ya, Za, _a, $a, ab) {
var bb = Xa.pc, cb = null, db;
for (db = 0; db < bb.length; db++) if (bb[db].chave === Ya) { cb = bb[db]; break; }
if (!cb) { cb = { n: bb.length + 1, chave: Ya, onde: Za || "", texto: _a || "", adotado: $a || "", quem: ab || "RT" }; bb.push(cb); }
else {
if (Za) Za.split(", ").forEach(function (eb) { if (eb && cb.onde.split(", ").indexOf(eb) < 0) cb.onde += (cb.onde ? ", " : "") + eb; });
if (_a && !cb.texto) { cb.texto = _a; cb.adotado = $a || cb.adotado; cb.quem = ab || cb.quem; }
}
return "PC-" + cb.n;
}
function na(Xa, Ya, Za, _a, $a) {
var ab = Xa.D, bb = Za.x1 - Za.x0, cb = Za.z1 - Za.z0;
var db = d.escolher($a || [5, 10, 20], function (kb) { return bb / kb + _a[0] + _a[1] <= Ya.w && cb / kb + _a[2] + _a[3] <= Ya.h; });
var eb = 1 / db, fb = Ya.x + _a[0] + (Ya.w - _a[0] - _a[1] - bb * eb) / 2, gb = Ya.y + _a[2] + (Ya.h - _a[2] - _a[3] - cb * eb) / 2;
var hb = { D: ab, k: eb, esc: db, n0: ab.sg.length, r: Ya };
function ib(kb) { return fb + (kb - Za.x0) * eb; }
function jb(kb) { return gb + (Za.z1 - kb) * eb; }
hb.X = ib; hb.Y = jb;
hb.ret = function (kb, lb, mb, nb, ob, pb) { ab.ret(ib(kb), jb(lb + nb), mb * eb, nb * eb, ob, pb); };
hb.fundo = function (kb, lb, mb, nb) { ab.fundo([[ib(kb), jb(lb + nb)], [ib(kb + mb), jb(lb + nb)], [ib(kb + mb), jb(lb)], [ib(kb), jb(lb)]], "#fff"); };
hb.mad = function (kb, lb, mb, nb, ob) { ob = ob || {}; X(ab, ib(kb), jb(lb + nb), mb * eb, nb * eb, { horiz: ob.horiz !== false, s: eb * 1000, lam: oa / 1000 }); };
hb.vis = function (kb, lb, mb, nb, ob) { ab.ret(ib(kb), jb(lb + nb), mb * eb, nb * eb, ob || "MAD-PECA"); };
hb.oc = function (kb, lb, mb, nb) { ab.ret(ib(kb), jb(lb + nb), mb * eb, nb * eb, "MAD-OCULTA"); };
hb.aco = function (kb, lb, mb, nb) { hb.fundo(kb, lb, mb, nb); Y(ab, ib(kb), jb(lb + nb), mb * eb, nb * eb); };
hb.acoV = function (kb, lb, mb, nb) { hb.fundo(kb, lb, mb, nb); ab.ret(ib(kb), jb(lb + nb), mb * eb, nb * eb, "MAD-ACO"); };
hb.conc = function (kb, lb, mb, nb) { ab.ret(ib(kb), jb(lb + nb), mb * eb, nb * eb, "MAD-CONTEXTO"); ab.hachura(ib(kb), jb(lb + nb), mb * eb, nb * eb, 2.4, "MAD-CONTEXTO"); };
hb.lin = function (kb, lb, mb, nb, ob) { ab.linha(ib(kb), jb(lb), ib(mb), jb(nb), ob || "MAD-LIG"); };
hb.eixoV = function (kb, lb, mb) { ab.linha(ib(kb), jb(lb), ib(kb), jb(mb), "MAD-EIXO"); };
hb.eixoH = function (kb, lb, mb) { ab.linha(ib(kb), jb(mb), ib(lb), jb(mb), "MAD-EIXO"); };
hb.furo = function (kb, lb, mb, nb) { var ob = Math.max(mb * eb / 2, 0.5); ab.circ(ib(kb), jb(lb), ob, "MAD-LIG"); if (nb) { ab.linha(ib(kb) - ob * 1.7, jb(lb), ib(kb) + ob * 1.7, jb(lb), "MAD-EIXO"); ab.linha(ib(kb), jb(lb) - ob * 1.7, ib(kb), jb(lb) + ob * 1.7, "MAD-EIXO"); } };
hb.pino = function (kb, lb, mb, nb) { var ob = Math.max(mb * eb / 2, 0.5), pb = []; for (var qb = 0; qb < 16; qb++) pb.push([ib(kb) + ob * Math.cos(qb * Math.PI / 8), jb(lb) + ob * Math.sin(qb * Math.PI / 8)]); ab.fundo(pb, "#fff"); hb.furo(kb, lb, mb, nb); };
hb.hex = function (kb, lb, mb) { var nb = mb / Math.sqrt(3) * eb, ob = []; for (var pb = 0; pb < 6; pb++) ob.push([ib(kb) + nb * Math.cos(pb * Math.PI / 3), jb(lb) + nb * Math.sin(pb * Math.PI / 3)]); ab.poli(ob, "MAD-LIG", true); };
hb.ch = function (kb, lb, mb, nb, ob, pb) { ab.cota(ib(kb), jb(mb), ib(lb), jb(mb), nb, ob, pb || {}); };
hb.cv = function (kb, lb, mb, nb, ob, pb) { if (nb < 0) ab.cota(ib(mb), jb(lb), ib(mb), jb(kb), -nb, ob, pb || {}); else ab.cota(ib(mb), jb(kb), ib(mb), jb(lb), nb, ob, pb || {}); };
hb.cadH = function (kb, lb, mb, nb, ob) { ab.cadeia(kb.map(function (pb) { return [ib(pb), jb(lb)]; }), mb, nb, ob || {}); };
hb.cadV = function (kb, lb, mb, nb, ob) { var pb = kb.map(function (qb) { return [ib(lb), jb(qb)]; }); if (mb < 0) ab.cadeia(pb.slice().reverse(), -mb, nb.slice().reverse(), ob || {}); else ab.cadeia(pb, mb, nb, ob || {}); };
hb.niv = function (kb, lb, mb, nb) { ab.nivel(ib(kb), jb(lb), mb, nb || 1, ' data-nivel="1"'); };
hb.bal = function (kb, lb, mb, nb, ob) {
var pb = ib(kb), qb = jb(lb), rb = ab.raioBalao(String(ob)), sb = Math.sqrt(mb * mb + nb * nb) || 10, tb = Math.atan2(nb, mb), ub = [[mb, nb]], vb = Xa.geo && Xa.geo.area, wb, xb, yb, zb = false;
for (wb = 0; wb < 5; wb++) for (xb = 0; xb < 12; xb++) { yb = tb + (xb % 2 ? 1 : -1) * Math.ceil(xb / 2) * Math.PI / 6; ub.push([Math.cos(yb) * sb * (1 + 0.6 * wb), Math.sin(yb) * sb * (1 + 0.6 * wb)]); }
for (xb = 0; xb < ub.length && !zb; xb++) {
var Ab = pb + ub[xb][0], Bb = qb + ub[xb][1], Cb = Math.sqrt(ub[xb][0] * ub[xb][0] + ub[xb][1] * ub[xb][1]) || 1;
if (vb && (Ab - rb < vb.x + 0.5 || Ab + rb > vb.x + vb.w - 0.5 || Bb - rb < vb.y + 0.5 || Bb + rb > vb.y + vb.h - 0.5)) continue;
if (!ab.livre([Ab - rb, Bb - rb, Ab + rb, Bb + rb], 0.5) || ab.cortaTexto(pb, qb, Ab - ub[xb][0] / Cb * rb, Bb - ub[xb][1] / Cb * rb)) continue;
mb = ub[xb][0]; nb = ub[xb][1]; zb = true;
}
var Db = Math.sqrt(mb * mb + nb * nb) || 1;
ab.linha(pb, qb, pb + mb - mb / Db * rb, qb + nb - nb / Db * rb, "MAD-FINA"); ab.ponto(pb, qb, 0.45); ab.balao(pb + mb, qb + nb, String(ob), ' data-bal="' + ob + '"');
};
hb.tx = function (kb, lb, mb, nb, ob) { ab.texto(ib(kb), jb(lb), mb, nb || ab.E.T.nota, ob || {}); };
hb.quebra = function (kb, lb, mb) {
var nb = 6, ob = []; for (var pb = 0; pb <= nb; pb++) ob.push([ib(kb) + mb * eb * pb / nb, jb(lb) + (pb % 2 ? -1.1 : 1.1) * (pb === 0 || pb === nb ? 0 : 1)]);
ab.fundo([[ib(kb), jb(lb) - 1.4], [ib(kb + mb), jb(lb) - 1.4], [ib(kb + mb), jb(lb) + 1.4], [ib(kb), jb(lb) + 1.4]], "#fff"); ab.poli(ob, "MAD-FINA", false);
};
hb.bbox = function () {
var kb = ab.sg.slice(hb.n0), lb = 1e9, mb = 1e9, nb = -1e9, ob = -1e9;
kb.forEach(function (pb) { lb = Math.min(lb, pb[0], pb[2]); nb = Math.max(nb, pb[0], pb[2]); mb = Math.min(mb, pb[1], pb[3]); ob = Math.max(ob, pb[1], pb[3]); });
return kb.length ? [lb, mb, nb, ob] : [0, 0, 0, 0];
};
return hb;
}
var oa = 40;
function pa(Xa) { return (Xa < 0 ? "-" : "+") + d.br(Math.abs(Xa) / 1000, 3) + "m"; }
function qa(Xa) { return Math.abs(Xa - Math.round(Xa)) < 0.05 ? String(Math.round(Xa)) : d.br(Xa, 1); }
function ra(Xa) { return ka(ja(Xa)); }
function sa(Xa, Ya, Za, _a, $a, ab) {
var bb = Xa.D, cb = bb.E.T, db = d.tituloVista(bb, Ya + 1, Za + 1, ab.cod + " - " + ab.titulo, null), eb = Za + db, fb = $a - db - 2, gb = 2, hb, ib, jb;
if (ab.layout === "T") {
ib = Math.round(_a * (ab.fracW || 0.43)); jb = _a - ib;
var kb = ab.frac || [0.43, 0.22], lb = Math.round(fb * kb[0]), mb = Math.round(fb * kb[1]);
hb = [{ x: Ya + 1, y: eb, w: ib - 2, h: fb }, { x: Ya + ib + 1, y: eb, w: jb - 2, h: lb }, { x: Ya + ib + 1, y: eb + lb + gb, w: jb - 2, h: mb }, { x: Ya + ib + 1, y: eb + lb + mb + 2 * gb, w: jb - 2, h: fb - lb - mb - 2 * gb }];
} else {
ib = Math.round(_a * (ab.fracW || 0.5)); jb = _a - ib;
var nb = Math.round(fb * (ab.fracA || (ab.vistas.length < 3 ? 0.72 : 0.66)));
var ob = nb;
hb = [{ x: Ya + 1, y: eb, w: ib - 2, h: nb }, { x: Ya + ib + 1, y: eb, w: jb - 2, h: nb }, { x: Ya + 1, y: eb + nb + gb, w: ib - 2, h: fb - nb - gb }, { x: Ya + ib + 1, y: eb + nb + gb, w: jb - 2, h: fb - nb - gb }];
}
if (ab.vistas.length < 3 && ab.layout !== "T") hb[3] = { x: Ya + 1, y: eb + nb + gb, w: _a - 2, h: fb - nb - gb };
var pb = { cod: ab.cod, titulo: ab.titulo, cel: { x: Ya, y: Za, w: _a, h: $a }, vistas: [], notas: hb[3] }, qb = [];
ab.vistas.forEach(function (vb, wb) {
var xb = ab.tit42 ? 12 : 6, yb = hb[wb], zb = { x: yb.x, y: yb.y + xb, w: yb.w, h: yb.h - xb }, Ab = vb.fn(Xa, zb);
if (ab.tit42) { bb.texto(yb.x + 0.5, yb.y + 4.8, vb.t, 4.2, { peso: 0.12, attr: ' data-vista="1"' }); bb.texto(yb.x + 0.5, yb.y + 9, "ESC 1:" + String(Ab.esc).replace(".", ","), 3, { attr: ' data-vista="1"' }); }
else bb.texto(yb.x + 0.5, yb.y + 3.4, vb.t + " - ESC 1:" + Ab.esc, cb.nota, { peso: 0.12, attr: ' data-vista="1"' });
pb.vistas.push({ t: vb.t, esc: Ab.esc, bbox: Ab.bbox(), pane: yb }); if (qb.indexOf(Ab.esc) < 0) qb.push(Ab.esc);
});
var rb = hb[3], sb = cb.nota, tb = Math.min(rb.w - 1, ab.vistas.length < 3 && ab.layout !== "T" ? 190 : 1e9);
if (bb.alturaTextos(ab.notas, sb, tb) > rb.h) sb = cb.minimo;
var ub = bb.textos(rb.x + 0.5, rb.y, ab.notas, sb, { wmax: tb });
if (ub > rb.h + 0.5) Xa.avisos.push("Folha " + Xa.rotulo + ": a nota de " + ab.cod + " passa do painel (" + Math.round(ub) + " > " + Math.round(rb.h) + " mm).");
pb.notaH = ub; Xa.cels.push(pb);
return qb;
}
function ta(Xa, Ya, Za, _a) {
if (Xa == null || Xa.eta == null) return { t: "Sem verificação de resistência no cálculo: ver o quadro 'Pontos a confirmar' (folha E11).", attr: ' data-pend="lig-' + Ya + '"' };
var $a = Xa.eta <= 1 + 1e-9 && Xa.ok !== false;
return { t: ($a ? "VERIFICADA: eta = " : "NÃO ATENDE: eta = ") + d.br(Xa.eta, 3) + ". " + (Za || "NBR 7190-1:2022 / EN 1995-1-1") + (_a ? " " + _a : ""), cor: $a ? null : M, attr: $a ? ' data-lig-ok="' + Ya + '"' : ' data-pend="lig-' + Ya + '"' };
}
function ua(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.base, _a = Ya.placaBase, $a = h(Xa.res.secoes.P) * 1000, ab = _a.dimensoes_mm[0], bb = _a.espessura_mm,
cb = j(Za, Xa.res.secoes.P), db = Za.chapa ? Za.chapa.t_mm : 16, eb = Math.round(Za.comprimento * 1000), fb = Math.round(i(Ya, Xa.res.secoes.P) * 1000),
gb = Math.round(Za.d * 1000), hb = Math.round(Za.a1 * 1000), ib = Math.round(Za.a3 * 1000), jb = Za.nr, kb = ab - 100, lb = za, mb = 18, nb = eb + lb, ob = bb + lb, pb = bb + nb;
var qb = ma(Xa, "folga-pe", "LG01, E01", "Folga entre o pé do pilar e a placa de base (pé elevado e drenado): o cálculo não fixa", lb + " mm; a chapa em cruz sobe " + nb + " mm = " + eb + " embutidos + " + lb + " de folga");
var rb = ma(Xa, "embutimento", "LG01, E01", "Embutimento e sistema químico do chumbador M20, argamassa de nivelamento sob a placa e tolerância de locação dos chumbadores: pela fundação (outra empresa)", "", "fundação");
var sb = ma(Xa, "furos-aco", "LG01, LG02, LG03, LG10", "Folga dos furos nas chapas (Ø do furo = d + folga do fabricante)", "d + 1 mm nos furos dos pinos (Ø17 para Ø16, Ø13 para Ø12); Ø22 para M20 na placa", "fabricante");
var tb = _a.solda || {}, ub = tb.tipo === "penetracao-total";
var vb = ma(Xa, "solda", "LG01, LG02, LG03", ub ? "Solda chapa-placa da base: o cálculo (NBR 8800 6.2.5) exige PENETRAÇÃO TOTAL (o filete de 12 mm reprovou); WPS, soldador qualificado e ensaio não vêm do cálculo. Garganta dos filetes das demais chapas (AWS A2.4): também não vem do cálculo" : "Garganta da solda de filete (AWS A2.4): não vem do cálculo",
ub ? "chapa-placa da base em penetração total (eta = " + d.br(tb.eta, 3) + "); filete a = 6 mm contínuo nas demais chapas (mínimo AWS D1.1 para chapa de 12 a 19 mm; verificar)" : "a = 6 mm contínuo (mínimo AWS D1.1 para chapa de 12 a 19 mm; verificar)");
var wb = ma(Xa, "lamela", "E06", "Espessura de lamela da ficha do fabricante (lamela desenhada com " + oa + " mm)", oa + " mm ilustrativa", "fabricante");
var xb = ma(Xa, "epdm", "LG01, LG02", "Espessura do separador EPDM aço-madeira nas fendas e acabamento do tampão", "", "RT/fabricante");
var yb = []; for (var zb = 0; zb < jb; zb++) yb.push(ob + ib + zb * hb);
var Ab = la(Xa)[0];
function Bb(Mb, Nb) {
var Ob = Math.max(215, ab / 2 + 20);
var Pb = na(Mb, Nb, { x0: -Ob, x1: Ob, z0: -100, z1: pb + 60 }, [13, 22, 3, 14], [5, 10]), Qb = pb + 40;
Pb.conc(-Ob, -100, 2 * Ob, 100);
Pb.fundo(-$a / 2, ob, $a, Qb - ob); Pb.mad(-$a / 2, ob, $a, Qb - ob, { horiz: false }); Pb.quebra(-$a / 2 - 3, Qb, $a + 6);
Pb.aco(-cb / 2, bb, cb, nb);
yb.forEach(function (Rb) { [-1, 1].forEach(function (Sb) { Pb.pino(Sb * fb, Rb, gb, true); }); });
Pb.aco(-ab / 2, 0, ab, bb);
[-1, 1].forEach(function (Rb) {
var Sb = Rb * kb / 2;
Pb.oc(Sb - 10, -92, 20, 92);
Pb.vis(Sb - 18.5, bb, 37, 3, "MAD-LIG"); Pb.vis(Sb - 15, bb + 3, 30, 16, "MAD-LIG");
Pb.lin(Sb - 10, bb + 19, Sb - 10, bb + 27); Pb.lin(Sb + 10, bb + 19, Sb + 10, bb + 27); Pb.lin(Sb - 10, bb + 27, Sb + 10, bb + 27);
});
Pb.niv(Ob - 19, bb, "+0,000m", 1); Pb.niv(Ob - 19, pb, pa(pb - bb), 1);
Pb.cv(pb, ob, -Ob, -6, String(eb), { semExt: true });
Pb.ch(-ab / 2, ab / 2, -100, -6, String(ab), { semExt: true }); Pb.ch(-kb / 2, kb / 2, -100, -12, String(kb), { semExt: true });
Pb.bal(-ab / 2 + 4, bb / 2, -15, -6, 1); Pb.bal(-cb / 2, yb[Math.min(5, jb - 1)], -24, 0, 2); Pb.bal(-fb, yb[Math.abs(2 - (jb - 1) / 2) < 0.1 ? jb - 2 : Math.min(2, jb - 1)], -32, 0, 3); Pb.bal(-kb / 2 - 14, bb + 9, -18, -42, 4);
return Pb;
}
function Cb(Mb, Nb) {
var Ob = na(Mb, Nb, { x0: -205, x1: 205, z0: -205, z1: 205 }, [16, 16, 12, 12], [5, 10]), Pb = $a / 2, Qb = cb / 2 + 1;
Ob.fundo(-ab / 2, -ab / 2, ab, ab); Ob.acoV(-ab / 2, -ab / 2, ab, ab);
[-1, 1].forEach(function (Rb) { [-1, 1].forEach(function (Sb) {
var Tb = Rb * kb / 2, Ub = Sb * kb / 2;
Ob.furo(Tb, Ub, 22, false); Db(Ob, Tb, Ub, 37); Ob.hex(Tb, Ub, 30); Ob.furo(Tb, Ub, 20, true);
}); });
Ob.fundo(-Pb, -Pb, $a, $a); Ob.mad(-Pb, -Pb, $a, $a, { horiz: false });
Ob.fundo(-Qb, -mb / 2, 2 * Qb, mb); Ob.fundo(-mb / 2, -Qb, mb, 2 * Qb); Ob.vis(-Qb, -mb / 2, 2 * Qb, mb, "MAD-FINA"); Ob.vis(-mb / 2, -Qb, mb, 2 * Qb, "MAD-FINA");
Ob.aco(-cb / 2, -db / 2, cb, db); Ob.aco(-db / 2, -cb / 2, db, cb);
[-1, 1].forEach(function (Rb) {
Ob.oc(-Pb, Rb * fb - gb / 2, $a, gb);
Ob.fundo(Rb * fb - gb / 2, -Pb, gb, $a); Ob.vis(Rb * fb - gb / 2, -Pb, gb, $a, "MAD-LIG"); Ob.eixoV(Rb * fb, -Pb - 6, Pb + 6);
Ob.lin(Rb * fb - gb / 2, Pb - 30, Rb * fb + gb / 2, Pb - 30, "MAD-FINA"); Ob.lin(Rb * fb - gb / 2, -Pb + 30, Rb * fb + gb / 2, -Pb + 30, "MAD-FINA");
});
Ob.ch(-kb / 2, kb / 2, ab / 2, 5, String(kb), { semExt: true }); Ob.ch(-ab / 2, ab / 2, ab / 2, 11, String(ab), { semExt: true });
Ob.cadV([ab / 2, kb / 2, -kb / 2, -ab / 2], ab / 2, 6, ["50", String(kb), "50"], { semExt: true });
Ob.ch(-Pb, Pb, -ab / 2, -5, String($a), { semExt: true }); Ob.ch(-fb, fb, -ab / 2, -11, String(2 * fb), { semExt: true });
Ob.bal(-ab / 2, -ab / 2 + 12, -9, 8, 1); Ob.bal(-cb / 2, 0, -30, 0, 2); Ob.bal(-fb, Pb - 15, 0, -9, 6);
Ob.bal(kb / 2, kb / 2, 12, -16, 4);
return Ob;
}
function Db(Mb, Nb, Ob, Pb) { Mb.D.circ(Mb.X(Nb), Mb.Y(Ob), Pb * Mb.k / 2, "MAD-FINA"); }
var Eb = Xa.res.secoes.P, Fb = Eb.forma === "duplo", Gb = Xa.res.secoes.V ? Xa.res.secoes.V.b * 1000 : 0, Hb = Eb.b * 1000, Ib = Eb.h * 1000;
function Jb(Mb, Nb) {
var Ob = na(Mb, Nb, { x0: -ab / 2 - 6, x1: ab / 2 + 6, z0: -ab / 2 - 6, z1: ab / 2 + 6 }, [16, 16, 12, 12], [5, 10]);
Ob.fundo(-ab / 2, -ab / 2, ab, ab); Ob.acoV(-ab / 2, -ab / 2, ab, ab);
[-1, 1].forEach(function (Pb) { [-1, 1].forEach(function (Qb) { var Rb = Pb * kb / 2, Sb = Qb * kb / 2; Ob.furo(Rb, Sb, 22, false); Db(Ob, Rb, Sb, 37); Ob.hex(Rb, Sb, 30); Ob.furo(Rb, Sb, 20, true); }); });
[-1, 1].forEach(function (Pb) {
var Qb = Pb < 0 ? -(Gb / 2 + Hb) : Gb / 2;
Ob.fundo(Qb, -Ib / 2, Hb, Ib); Ob.mad(Qb, -Ib / 2, Hb, Ib, { horiz: false });
Ob.aco(Qb - db, -cb / 2, db, cb); Ob.aco(Qb + Hb, -cb / 2, db, cb);
[-1, 1].forEach(function (Rb) { Ob.vis(Qb - db, Rb * fb - gb / 2, Hb + 2 * db, gb, "MAD-LIG"); });
});
Ob.ch(-Gb / 2, Gb / 2, Ib / 2, 5, String(Math.round(Gb)), { semExt: true }); Ob.ch(Gb / 2, Gb / 2 + Hb, Ib / 2, 11, String(Math.round(Hb)), { semExt: true });
Ob.ch(-ab / 2, ab / 2, ab / 2, 17, String(ab), { semExt: true }); Ob.ch(-kb / 2, kb / 2, -ab / 2, -6, String(kb), { semExt: true });
Ob.bal(-ab / 2, -ab / 2 + 12, -9, 8, 1); Ob.bal(Gb / 2 + Hb + db / 2, cb / 2, 6, -9, 2); Ob.bal(Gb / 2 + Hb / 2, fb, 0, -9, 3); Ob.bal(kb / 2, kb / 2, 12, -16, 4);
return Ob;
}
function Kb(Mb, Nb) {
var Ob = na(Mb, Nb, { x0: -8, x1: nb + 8, z0: -cb / 2, z1: cb / 2 }, [14, 16, 19, 18], [5, 10]), Pb = [lb];
Ob.acoV(0, -cb / 2, nb, cb);
yb.forEach(function (Sb, Tb) { var Ub = Sb - bb; Pb.push(Ub); [-1, 1].forEach(function (Vb) { Ob.furo(Ub, Vb * fb, gb + 1, true); }); });
Ob.lin(lb, -cb / 2 - 3, lb, cb / 2 + 3, "MAD-OCULTA"); Pb.push(nb);
var Qb = []; for (var Rb = 0; Rb + 1 < Pb.length; Rb++) Qb.push(qa(Pb[Rb + 1] - Pb[Rb]));
Ob.cadH(Pb, -cb / 2, -6, Qb, { semExt: true });
Ob.ch(0, nb, cb / 2, 5, String(nb), { semExt: true }); Ob.cv(cb / 2, -cb / 2, 0, -6, String(cb), { semExt: true });
Ob.cadV([cb / 2, fb, -fb, -cb / 2], nb, 6, [qa(cb / 2 - fb), String(2 * fb), qa(cb / 2 - fb)], { semExt: true });
Ob.bal(nb - 40, cb / 2, 8, -12, 2); Ob.bal(yb[2] - bb, fb, 0, 7.6, 3); Ob.bal(nb * 0.12, cb / 2, 7, -9, 7);
return Ob;
}
var Lb = [
{ t: "BA-01 (LG01): base em cruz do pilar PL-01 (" + (Xa.res.secoes.P.forma === "circular" ? "Ø" + d.cm($a / 1000) : d.cm($a / 1000) + "x" + d.cm($a / 1000)) + " cm, " + Xa.classe + "), pé elevado e drenado. A madeira não toca o concreto; os níveis são relativos (+0,000 = topo da placa de base, a mesma referência da folha E04: cota 8,70 do modelo; o nível absoluto do concreto vem da fundação)." },
"1 - CM-01 placa de base " + ab + "x" + ab + "x" + bb + " mm, A36 galv. a fogo, furos Ø22 (" + sb + ").",
"2 - CM-02 chapas em cruz, 2 x t " + db + " x " + cb + " x " + nb + " mm (" + eb + " embutidos + " + lb + " de folga, " + qb + "), em fendas de " + mb + " mm; " + (ub ? "solda de PENETRAÇÃO TOTAL na placa, com controle (" : "solda de filete contínua na placa (") + vb + ").",
"3 - " + (2 * Za.n) + " pinos inox A4-70 Ø" + gb + " x " + Math.round($a) + " (" + Za.n + " por chapa: " + Za.nc + " colunas x " + jb + " linhas, linhas das duas chapas alternadas meio passo), furo da chapa Ø" + (gb + 1) + ", cabeça embutida 30 mm e tampão de madeira.",
"4 - " + _a.chumbadores.total + " chumbadores M20 A4-70, ancoragem química, braço z = " + kb + " mm, com arruela 37x3 e porca; embutimento e sistema químico pela fundação (" + rb + ").",
"5 - separador EPDM aço-madeira nas fendas (" + xb + "); topo e pé do pilar protegidos (PT); drenagem pelo pé elevado de " + lb + " mm.",
"6 - tampão de madeira da cabeça do pino; fibra do tampão na direção da fibra do pilar.",
"7 - " + (ub ? "solda de PENETRAÇÃO TOTAL chapa-placa em todo o contorno de encontro (NBR 8800 6.2.5), procedimento e soldador qualificados" : "solda de filete a = " + (6) + " mm em todo o contorno de encontro (AWS A2.4)") + ", galvanização a fogo depois da solda (NBR 6323)." + (_a.notaAcoZ ? " NOTA: " + _a.notaAcoZ : ""),
"Espaçamentos real | mínimo (mm), pinos por chapa: " + ra(Ab) + ". Mínimo: " + z + "; conferir o ETA do fabricante.",
ta(Za, "LG01", "Pinos (Johansen):"), ta(Za.cruz, "LG01-cruz", "Distância à fenda da outra chapa:"), ta(Za.chapa, "LG01-chapa", "Chapa fletida (NBR 8800):"),
"Chumbadores: tração por lado = " + d.br(_a.chumbadores.Tlado_d, 1) + " kN com 2 chumbadores por lado; Ft,Rd = " + d.br(_a.chumbadores.Ft_Rd, 1) + " kN" + (_a.chumbadores.Fv_Rd ? " e Fv,Rd = " + d.br(_a.chumbadores.Fv_Rd, 1) + " kN" : "") + " cada.",
ta(_a.chumbadores.verificacao, "LG01-chumbadores", "Chumbadores, tração + cortante (NBR 8800 6.3.3, interação linear):"),
ta(_a.flexao, "LG01-placa", "Placa fletida pela tração dos chumbadores (t = " + bb + " mm):"),
ta(tb.eta != null ? tb : null, "LG01-solda", "Solda chapa-placa (" + (ub ? "penetração total" : "filete") + ", NBR 8800 6.2.5):"),
"Lamela ilustrativa de " + oa + " mm (" + wb + ")."
];
if (Fb) {
Lb[0] = "BA-01 (LG01): base em GARFO do pilar duplo PL-01 (2 peças de " + d.cm(Hb / 1000) + "x" + d.cm(Ib / 1000) + " cm com a V entre elas, " + Xa.classe + "), pé elevado e drenado. A madeira não toca o concreto.";
Lb[2] = "2 - CM-02 chapas externas do garfo, 4 x t " + db + " x " + cb + " x " + nb + " mm (" + eb + " embutidos + " + lb + " de folga), 2 por peça (uma de cada lado de cada peça de " + Math.round(Hb) + " mm); solda na placa conforme o item 7.";
Lb[3] = "3 - " + (2 * Za.n) + " parafusos passantes inox A4 Ø" + gb + " AJUSTADOS (furo = Ø" + gb + ", sem folga) x " + Math.round(Hb + 2 * db) + " mm (" + Za.n + " por peça: " + Za.nc + " colunas x " + jb + " linhas), aparentes, com arruela e porca.";
}
return { cod: "LG01", titulo: Fb ? "BASE DE PILAR (GARFO)" : "BASE DE PILAR (CRUZ)", layout: "T", fracW: 0.40, frac: [0.43, 0.22], vistas: [{ t: Fb ? "ELEVAÇÃO (VISTA DA FACE DA CHAPA)" : "CORTE VERTICAL", fn: Bb }, { t: Fb ? "PLANTA (corte na fileira de parafusos)" : "PLANTA (corte na fileira de pinos)", fn: Fb ? Jb : Cb }, { t: "CHAPA CM-02 (peça isolada)", fn: Kb }], notas: Lb };
}
function va(Xa, Ya, Za) { var _a = Ya.exec(m(Xa)); return _a ? Number(_a[1]) : Za; }
function wa(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.topo, _a = Ya.topoV, $a = Xa.res.secoes.P, ab = Xa.res.secoes.V, bb = ($a.b || $a.d) * 1000, cb = ab.b * 1000, db = va(Ya.reforcoV.especificacao, /h = (\d+) mm/, 689),
eb = va(Ya.reforcoV.especificacao, /he = (\d+) mm/, 395), fb = Math.round(k(Ya.base.cruz && Ya.base.cruz.a, 0.076) * 1000), gb = Math.round(Za.d * 1000), hb = Math.round(Za.a1 * 1000), ib = Math.round(Za.a3 * 1000),
jb = Math.round(Za.comprimento * 1000), kb = 16, lb = 193, mb = 18, nb = 16, ob = 100, pb = cb + 2 * kb, qb = Math.round(eb + 20.5), rb = 100, sb = nb,
tb = Xa.d.pilares[0], ub = tb ? Math.max(tb.p0[2], tb.p1[2]) : 0, vb = la(Xa)[1], wb = la(Xa)[2];
var xb = ma(Xa, "forquilha", "LG02", "Geometria da chapa em T com forquilha: o cálculo só traz as fileiras de pinos (n, Ø, a1, a3)", "mesa " + pb + "x" + bb + "x" + nb + "; abas 2 x " + bb + "x" + ob + "x" + kb + "; alma no pilar " + lb + "x" + jb + "; alma na V " + jb + "x" + qb + " (até 20,5 mm acima do pino mais alto)", "oficina/RT");
var yb = ma(Xa, "furos-aco", "LG01, LG02, LG03, LG10", "", ""), zb = ma(Xa, "solda", "LG01, LG02, LG03", "", ""), Ab = ma(Xa, "epdm", "LG01, LG02", "", ""), Bb = ma(Xa, "lamela", "E06", "", "");
var Cb = []; for (var Db = 0; Db < Za.nr; Db++) Cb.push(-(ib + Db * hb));
var Eb = Math.round(_a.a1 * 1000), Fb = [sb + eb - rb + 0, sb + eb]; var Gb = []; for (var Hb = 0; Hb < _a.nr; Hb++) Gb.push((Hb - (_a.nr - 1) / 2) * Eb);
function Ib(Nb) { return "+" + d.br(ub - 8.7 + Nb / 1000, 3) + "m"; }
function Jb(Nb, Ob) {
var Pb = na(Nb, Ob, { x0: -170, x1: 170, z0: -405, z1: sb + qb + 60 }, [12, 20, 3, 6], [5, 10]), Qb = sb + qb + 40;
Pb.vis(-bb / 2, -400, bb, 400, "MAD-PECA"); Pb.quebra(-bb / 2 - 3, -400, bb + 6);
Pb.oc(-kb / 2, -jb, kb, jb);
Cb.forEach(function (Rb) { Pb.oc(-bb / 2, Rb - gb / 2, bb, gb); });
Pb.fundo(-cb / 2, sb, cb, Qb - sb); Pb.mad(-cb / 2, sb, cb, Qb - sb, { horiz: true }); Pb.quebra(-cb / 2 - 3, Qb, cb + 6);
Pb.fundo(-mb / 2, sb, mb, qb); Pb.vis(-mb / 2, sb, mb, qb, "MAD-FINA"); Pb.aco(-kb / 2, sb, kb, qb);
Fb.forEach(function (Rb) { Pb.fundo(-cb / 2, Rb - gb / 2, cb, gb); Pb.vis(-cb / 2, Rb - gb / 2, cb, gb, "MAD-LIG"); Pb.eixoH(-cb / 2 - 5, cb / 2 + 5, Rb); });
Pb.aco(-pb / 2, 0, pb, nb);
[-1, 1].forEach(function (Rb) { Pb.aco(Rb * (cb / 2 + kb / 2) - kb / 2, nb, kb, ob); });
Pb.cadV([sb + qb, sb + eb, sb + eb - rb, sb], -170, -6, [qa(qb - eb), String(rb), qa(eb - rb)], { semExt: true });
Pb.cadV([0, Cb[0], Cb[1], Cb[2], -jb], -170, -6, [String(ib), String(hb), String(hb), String(ib)], { semExt: true });
Pb.niv(150, 0, Ib(0), 1); Pb.niv(150, sb + eb, Ib(sb + eb), 1);
Pb.bal(pb / 2, nb / 2, 16, 14, 1); Pb.bal(cb / 2 + kb, nb + ob / 2, 20, 0, 2); Pb.bal(cb / 2, sb + qb - 40, 30, 0, 3); Pb.bal(-bb / 2, Cb[1], -14, 0, 4);
return Pb;
}
function Kb(Nb, Ob) {
var Pb = na(Nb, Ob, { x0: -490, x1: 490, z0: -392, z1: sb + qb + 22 }, [8, 12, 4, 10], [10, 20]), Qb = sb + qb + 12;
Pb.vis(-bb / 2, -380, bb, 380, "MAD-PECA"); Pb.quebra(-bb / 2 - 3, -380, bb + 6);
Pb.vis(-485, sb, 970, Qb - sb, "MAD-PECA"); Pb.quebra(-488, Qb, 976);
Pb.oc(-lb / 2, -jb, lb, jb); Pb.oc(-jb / 2, sb, jb, qb);
Cb.forEach(function (Rb) { [-1, 1].forEach(function (Sb) { Pb.furo(Sb * fb, Rb, gb, true); }); });
Fb.forEach(function (Rb) { Gb.forEach(function (Sb) { Pb.furo(Sb, Rb, gb, true); }); });
Pb.fundo(-bb / 2, nb, bb, ob); Pb.acoV(-bb / 2, nb, bb, ob); Pb.acoV(-bb / 2, 0, bb, nb);
(function () { var Rb = [-jb / 2].concat(Gb, [jb / 2]), Sb = []; for (var Tb = 1; Tb < Rb.length; Tb++) Sb.push(qa(Rb[Tb] - Rb[Tb - 1])); Pb.cadH(Rb, sb + qb, 5, Sb, { semExt: true }); })();
Pb.cadH([-lb / 2, -fb, fb, lb / 2], -jb, -5, [qa(lb / 2 - fb), String(2 * fb), qa(lb / 2 - fb)], { semExt: true });
Pb.bal(bb / 2, nb + ob / 2, 22, 6, 2); Pb.bal(-bb / 2, -150, -14, 0, 4);
return Pb;
}
function Lb(Nb, Ob) {
var Pb = na(Nb, Ob, { x0: -jb - 8, x1: sb + qb + 8, z0: -jb / 2 - 6, z1: jb / 2 + 6 }, [6, 14, 4, 12], [10, 20]);
Pb.acoV(-jb, -lb / 2, jb, lb); Pb.acoV(sb, -jb / 2, qb, jb); Pb.acoV(0, -pb / 2, nb, pb);
Cb.forEach(function (Qb) { [-1, 1].forEach(function (Rb) { Pb.furo(Qb, Rb * fb, gb + 1, true); }); });
Fb.forEach(function (Qb) { Gb.forEach(function (Rb) { Pb.furo(Qb, Rb, gb + 1, true); }); });
Pb.cadH([-jb, Cb[2], Cb[1], Cb[0], 0], -jb / 2, -5, [String(ib), String(hb), String(hb), String(ib)], { semExt: true }); Pb.cadH([0, Fb[0], Fb[1], sb + qb], -jb / 2, -11, [qa(Fb[0]), String(rb), qa(qb - eb)], { semExt: true });
Pb.cv(jb / 2, -jb / 2, sb + qb, 5, String(jb), { semExt: true }); if (Gb.length > 1) Pb.cadV(Gb.slice().sort(function (Qb, Rb) { return Qb - Rb; }), sb + qb, -11, Gb.slice(1).map(function () { return String(Eb); }), { semExt: true }); Pb.cv(lb / 2, -lb / 2, -jb, -5, String(lb), { semExt: true });
Pb.bal(-jb / 2, lb / 2, 0, -8, 2);
return Pb;
}
var Mb = [
{ t: "PL-01 x VL-01 no apoio (LG02): a V (" + d.cm(cb / 1000) + " cm) apoia na mesa da chapa em T que cobre o topo do pilar (" + (Xa.res.secoes.P.forma === "circular" ? "Ø" + d.cm(bb / 1000) : d.cm(bb / 1000) + "x" + d.cm(bb / 1000)) + " cm); a forquilha abraça a V e trava a torção. Níveis: topo do pilar " + Ib(0) + ", fundo da V " + Ib(sb) + "." },
"1 - CM-03 mesa " + pb + "x" + bb + "x" + nb + " mm; 2 - abas da forquilha 2 x " + bb + "x" + ob + "x" + kb + " (" + xb + ").",
"3 - alma na V " + jb + "x" + qb + "x" + kb + ", em fenda de " + mb + " mm; 4 - alma no pilar " + lb + "x" + jb + "x" + kb + ", em fenda de " + mb + " mm. Aço A36 galv. a fogo, solda de filete a = 6 mm (" + zb + ").",
"Pinos inox A4-70 Ø" + gb + ": " + Za.n + " no pilar (x " + Math.round(bb) + ") e " + _a.n + " na V (x " + Math.round(cb) + "), furo da chapa Ø" + (gb + 1) + " (" + yb + "), cabeça embutida e tampão de madeira; separador EPDM (" + Ab + ").",
"Reforço da tração normal à fibra: 6 SFS WT-T 8,2 x 300 verticais (LG11, folha E06C). Apoio da V: 26 x 28 cm, compressão perpendicular verificada.",
"Espaçamentos real | mínimo (mm), pino no pilar: " + ra(vb) + ". Na V: " + ra(wb) + ". Mínimo: " + z + ".",
ta(Za, "LG02-pilar", "Pinos no pilar:"), ta(_a, "LG02-V", "Pinos na V:"), ta(Ya.apoioV, "LG02-apoio", "Apoio da V (compressão perpendicular):"),
"Lamela ilustrativa de " + oa + " mm (" + Bb + ")."
];
return { cod: "LG02", titulo: "TOPO: CHAPA EM T COM FORQUILHA", layout: "T", fracW: 0.40, frac: [0.43, 0.24], vistas: [{ t: "CORTE PERPENDICULAR À V", fn: Jb }, { t: "ELEVAÇÃO LATERAL", fn: Kb }, { t: "CHAPA CM-03 (deitada)", fn: Lb }], notas: Mb };
}
function xa(Xa) {
var Ya = Xa.res.ligacoes.verga, Za = Ya.naV || {}, _a = 16, $a = Za.alfa != null ? Za.alfa : 0, ab = y(_a / 1000, $a), bb = Ya.parafusosNaV != null ? Ya.parafusosNaV : (Za.n || 0), cb = 80, db;
var eb = Math.ceil((Za.a1 != null ? Za.a1 : ab.a1) * 1000 - 1e-6), fb = Math.ceil((Za.a2 != null ? Za.a2 : ab.a2) * 1000 - 1e-6), gb = Math.max(1, Math.ceil(bb / 2)), hb = [];
for (db = 0; db < gb; db++) hb.push((db - (gb - 1) / 2) * eb);
return { d: _a, n: bb, alfa: $a, a1: eb, a2: fb, nCol: gb, colsB: hb, wAba: Math.max(240, (gb - 1) * eb + 2 * 40), he: cb, eta: Za.eta, ok: Za.ok !== false };
}
function ya(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.verga, _a = Za.pinos, $a = Xa.res.secoes.VG, ab = Xa.res.secoes.V.b * 1000, bb = $a.b * 1000, cb = $a.h * 1000, db = Math.round(_a.d * 1000), eb = Math.round(_a.a1 * 1000), fb = Math.round(_a.a3 * 1000),
gb = Math.round(2 * ($a.h / 2 - 4 * _a.d) * 1000), hb = Math.round(_a.comprimento * 1000), ib = 8, jb = 18, kb = gb + 2 * 24, lb = Za.naV || {}, mb = 10, nb = 20, ob = xa(Xa), pb = ob.d, qb = ob.n, rb = ob.he, sb = ob.a1, tb = ob.a2, ub = ob.nCol, vb = ob.colsB, wb = ob.wAba, xb = rb + tb / 2,
yb = la(Xa)[3];
var zb = ma(Xa, "verga-geom", "LG03", "Geometria da chapa em T da verga e posição dos " + qb + " parafusos Ø16 na V: o cálculo traz a quantidade (" + qb + "), o passo a1/a2 (Tab. 14 pelo ângulo da força) e he = 80 mm", "web " + hb + "x" + kb + "x" + ib + "; aba " + wb + "x" + kb + "x" + ib + "; " + ub + " x 2 parafusos, a1 = " + sb + " (do cálculo: " + d.br((lb.a1 || 0) * 1000, 1) + " mm, 7d com a força a " + d.br((lb.alfa || 0) * 180 / Math.PI, 1) + "° da fibra), a2 = " + tb + " (primeira fileira a he = " + rb + " do fundo da V); folga de " + (nb - ib) + " mm entre aba e topo da verga para a cabeça do parafuso", "oficina/RT");
var Ab = ma(Xa, "furos-aco", "LG01, LG02, LG03, LG10", "", ""), Bb = ma(Xa, "solda", "LG01, LG02, LG03", "", ""), Cb = ma(Xa, "wtt-eta", "LG03, LG06, LG11", "", "");
var Db = [xb - gb / 2, xb + gb / 2];
var Eb = [nb + fb + (ib - ib), 0]; Eb = [ib + fb, ib + fb + eb];
var Fb = ib + 330;
function Gb(Lb, Mb) {
var Nb = na(Lb, Mb, { x0: -290, x1: 290, z0: -ab, z1: Fb + 4 }, [14, 14, 3, 8], [5, 10]);
Nb.fundo(-290, -ab, 580, ab); Nb.mad(-290, -ab, 580, ab, { horiz: true });
Nb.fundo(-bb / 2, nb, bb, Fb - nb); Nb.mad(-bb / 2, nb, bb, Fb - nb, { horiz: false }); Nb.quebra(-bb / 2 - 3, Fb, bb + 6);
Nb.fundo(-jb / 2, nb, jb, ib + hb + 8 - nb + ib); Nb.vis(-jb / 2, nb, jb, ib + hb + 8 - nb + ib, "MAD-FINA");
Nb.aco(-wb / 2, 0, wb, ib); Nb.aco(-ib / 2, ib, ib, hb);
Eb.forEach(function (Ob) { Nb.fundo(-bb / 2, Ob - db / 2, bb, db); Nb.vis(-bb / 2, Ob - db / 2, bb, db, "MAD-LIG"); Nb.eixoH(-bb / 2 - 5, bb / 2 + 5, Ob); Nb.lin(-bb / 2 + 20, Ob - db / 2, -bb / 2 + 20, Ob + db / 2, "MAD-FINA"); Nb.lin(bb / 2 - 20, Ob - db / 2, bb / 2 - 20, Ob + db / 2, "MAD-FINA"); });
vb.forEach(function (Ob) {
Nb.fundo(Ob - pb / 2, -ab - 3, pb, ab + 3 + ib); Nb.vis(Ob - pb / 2, -ab - 3, pb, ab + 3 + ib, "MAD-LIG"); Nb.eixoV(Ob, -ab - 14, ib + mb + 6);
Nb.vis(Ob - 24, -ab - 3, 48, 3, "MAD-LIG"); Nb.vis(Ob - 12, ib, 24, mb, "MAD-LIG");
});
if (vb.length > 1) Nb.cadH(vb, -ab, -5, vb.slice(1).map(function () { return String(sb); }), { semExt: true }); Nb.ch(-wb / 2, wb / 2, -ab, -11, String(wb), { semExt: true });
Nb.cadV([ib + hb, Eb[1], Eb[0], ib], 170, 6, [String(fb), String(eb), String(fb)], { semExt: true });
Nb.ch(-bb / 2, bb / 2, Fb - 20, 5, String(bb), { semExt: true });
Nb.bal(wb / 2, ib / 2, 14, 12, 1); Nb.bal(ib / 2, ib + 60, 24, 0, 2); Nb.bal(bb / 2, Eb[1], 10, 6, 3); Nb.bal(vb[vb.length - 1], -ab / 2, 10, 0, 4);
return Nb;
}
function Hb(Lb, Mb) {
var Nb = xb + cb / 2 + 12, Ob = xb - cb / 2 - 12, Pb = na(Lb, Mb, { x0: -190, x1: 190, z0: Ob, z1: Nb }, [14, 18, 3, 6], [5, 10]);
Pb.vis(-185, 0, 370, Nb - 2, "MAD-PECA"); Pb.quebra(-188, Nb - 2, 376);
Pb.oc(-wb / 2, xb - kb / 2, wb, kb);
Pb.fundo(-bb / 2, xb - cb / 2, bb, cb); Pb.mad(-bb / 2, xb - cb / 2, bb, cb, { horiz: true });
Pb.fundo(-jb / 2, xb - kb / 2, jb, kb); Pb.vis(-jb / 2, xb - kb / 2, jb, kb, "MAD-FINA"); Pb.aco(-ib / 2, xb - kb / 2, ib, kb);
Db.forEach(function (Qb) { Pb.fundo(-bb / 2, Qb - db / 2, bb, db); Pb.vis(-bb / 2, Qb - db / 2, bb, db, "MAD-LIG"); Pb.eixoH(-bb / 2 - 5, bb / 2 + 5, Qb); Pb.lin(-bb / 2 + 20, Qb - db / 2, -bb / 2 + 20, Qb + db / 2, "MAD-FINA"); Pb.lin(bb / 2 - 20, Qb - db / 2, bb / 2 - 20, Qb + db / 2, "MAD-FINA"); });
Pb.cadV([xb + cb / 2, Db[1], Db[0], xb - cb / 2], -190, -6, [qa(cb / 2 - gb / 2), String(gb), qa(cb / 2 - gb / 2)], { semExt: true });
Pb.ch(-bb / 2, bb / 2, xb + cb / 2, 5, String(bb), { semExt: true });
Pb.cv(xb + cb / 2, xb - cb / 2, bb / 2, Math.max(13, (wb / 2 + 12 - bb / 2) / Pb.esc), String(cb), { semExt: true });
Pb.bal(-ib / 2, xb + kb / 2 - 8, -26, -4, 2); Pb.bal(bb / 2, Db[1], Math.max(22, (wb / 2 + 12 - bb / 2) / Pb.esc + 8), -6, 3); Pb.bal(wb / 2, xb - kb / 2 + 20, 20, 6, 1);
return Pb;
}
function Ib(Lb, Mb) {
var Nb = hb + 40, Ob = na(Lb, Mb, { x0: -8, x1: Nb + wb + 8, z0: -kb / 2, z1: kb / 2 }, [12, 14, 6, 12], [5, 10]);
Ob.acoV(0, -kb / 2, hb, kb); Eb.forEach(function (Pb) { [-1, 1].forEach(function (Qb) { Ob.furo(Pb - ib, Qb * gb / 2, db + 1, true); }); });
Ob.acoV(Nb, -kb / 2, wb, kb); vb.forEach(function (Pb, Qb) { [-1, 1].forEach(function (Rb, Sb) { if (2 * Qb + Sb < qb) Ob.furo(Nb + wb / 2 + Pb, Rb * tb / 2, pb + 1, true); }); });
Ob.cadH([0, fb, fb + eb, hb], -kb / 2, -5, [String(fb), String(eb), String(fb)], { semExt: true });
Ob.cadV([kb / 2, gb / 2, -gb / 2, -kb / 2], 0, -6, [qa((kb - gb) / 2), String(gb), qa((kb - gb) / 2)], { semExt: true });
Ob.cadH([Nb].concat(vb.map(function (Pb) { return Nb + wb / 2 + Pb; })).concat([Nb + wb]), -kb / 2, -5, [qa(wb / 2 + vb[0])].concat(vb.slice(1).map(function () { return String(sb); })).concat([qa(wb / 2 - vb[vb.length - 1])]), { semExt: true });
Ob.cadV([tb / 2 + 0, 0], Nb + wb, 6, [qa(tb / 2)], { semExt: true }); Ob.cv(kb / 2, -kb / 2, Nb + wb, 12, String(kb), { semExt: true });
Ob.tx(0, kb / 2 + 5, "ALMA (na fenda da verga)", Jb().T.nota * 0.84); Ob.tx(Nb, kb / 2 + 5, "ABA (na face da V)", Jb().T.nota * 0.84);
return Ob;
}
function Jb() { return Xa.D.E; }
var Kb = [
{ t: "VG-01 sobre a VL-01 (LG03): verga " + d.cm(bb / 1000) + "x" + d.cm(cb / 1000) + " cm ligada à face lateral da V por chapa em T inox de " + ib + " mm; o fundo da V é a referência (z = 0)." },
"1 - CM-04 aba " + wb + "x" + kb + "x" + ib + " mm contra a face da V; 2 - alma " + hb + "x" + kb + "x" + ib + " na fenda de " + jb + " mm da verga; aço inox AISI 316 (A4), solda de filete a = 6 mm (" + Bb + ").",
"3 - " + _a.n + " pinos inox Ø" + db + " x " + Math.round(bb) + " na fenda, furo Ø" + (db + 1) + " (" + Ab + "), cabeça embutida e tampão.",
"4 - " + qb + " parafusos passantes Ø" + pb + " (" + ub + " x 2) em corte simples, arruela 48x3 (3d) na face de trás e porca; posição: " + zb + ".",
"Espaçamentos real | mínimo (mm), pinos da fenda: " + ra(yb) + ". Parafusos Ø16 na V (passos do cálculo, força a " + d.br((lb.alfa || 0) * 180 / Math.PI, 1) + "° da fibra da V; mínimos da Tab. 14 pelo motor de ligações, no ângulo real): " + ra({ d: pb, alfa: lb.alfa != null ? lb.alfa : 0, a1: sb, a2: tb }) + ".",
"Parafusos Ø16: mínimos a1-a4 completos pelo furo da chapa (" + Cb + ").",
ta(_a, "LG03-pinos", "Pinos na fenda:"), ta(Za.naV, "LG03-V", "Parafusos na V, corte simples:"),
"Esforço da ligação F = " + d.br(Za.F_d, 1) + " kN (cálculo)." + (Za.excentricidade ? " Excentricidade da chapa em T: e = " + d.br(Za.excentricidade.e_m * 100, 1) + " cm, M = " + d.br(Za.excentricidade.M_kNm, 2) + " kN.m, somado ao grupo de pinos Ø" + db + " (A8)." : ""),
Za.naV && Za.naV.modoF90 ? "Fendilhamento da V (F90 = " + d.br(Za.naV.F90d, 1) + " kN): modo " + Za.naV.modoF90 + (Za.naV.reforcoF90 ? "; reforço de rosca total na V exigido" : "; não governa") + (Za.parafusosReforcoVerga ? "; " + Za.parafusosReforcoVerga + " parafuso(s) de reforço na verga" : "") + " (N2)." : ""
].filter(Boolean);
return { cod: "LG03", titulo: "VERGA SOBRE A V (CHAPA EM T)", layout: "G", fracA: 0.58, vistas: [{ t: "PLANTA (corte na fileira inferior de parafusos)", fn: Gb }, { t: "CORTE C-C (verga na fileira de pinos)", fn: Hb }, { t: "CHAPA CM-04 (peça isolada)", fn: Ib }], notas: Kb };
}
var za = 20;
function Aa(Xa, Ya) { return Xa.d.por(Ya)[0] || null; }
function Ba(Xa) {
var Ya = Xa.res.ligacoes.bloqueador, Za = Xa.res.secoes.T, _a = Za.b * 1000, $a = Za.h * 1000, ab = Aa(Xa, /^BL/), bb = ab ? Math.round(ab.b * 1000) : 60, cb = ab ? Math.round(ab.h * 1000) : 280,
db = ab ? Math.round(ab.comp * 1000) : 804, eb = Ya.parafusosPorPonta, fb = ($a - cb) / 2, gb = 190, hb = 8.2, ib = cb / eb, jb = [], kb;
for (kb = 0; kb < eb; kb++) jb.push(fb + (kb + 0.5) * ib);
var lb = ma(Xa, "bloq-pos", "LG03", "Posição dos parafusos no bloqueador (a1, a3) e posição do bloqueador na altura da terça: o cálculo traz só o número (3 por ponta)", "bloqueador centrado na altura da terça; parafusos em partes iguais (a1 = " + qa(ib) + "; a3 = " + qa(ib / 2) + ")", "RT");
var mb = ma(Xa, "wtt-eta", "LG03, LG06, LG11", "", "");
var nb = 130, ob = _a, pb = _a + 2 * nb + 40, qb = pb;
function rb(vb, wb) {
var xb = na(vb, wb, { x0: -8, x1: pb + _a + 8, z0: -2, z1: $a + 2 }, [14, 14, 10, 8], [5, 10, 20]);
var yb = _a + nb, zb = pb - nb;
xb.fundo(0, 0, _a, $a); xb.mad(0, 0, _a, $a, { horiz: true }); xb.fundo(pb, 0, _a, $a); xb.mad(pb, 0, _a, $a, { horiz: true });
xb.fundo(ob, fb, nb, cb); xb.mad(ob, fb, nb, cb, { horiz: true }); xb.fundo(zb, fb, nb, cb); xb.mad(zb, fb, nb, cb, { horiz: true });
xb.lin(yb, fb, yb, fb + cb, "MAD-FINA"); xb.lin(zb, fb, zb, fb + cb, "MAD-FINA"); xb.lin(yb + 6, fb - 6, yb + 6, fb + cb + 6, "MAD-FINA"); xb.lin(zb - 6, fb - 6, zb - 6, fb + cb + 6, "MAD-FINA");
jb.forEach(function (Ab) {
xb.fundo(0, Ab - hb / 2, gb, hb); xb.vis(0, Ab - hb / 2, gb, hb, "MAD-LIG"); xb.eixoH(-4, gb + 4, Ab);
xb.fundo(pb + _a - gb, Ab - hb / 2, gb, hb); xb.vis(pb + _a - gb, Ab - hb / 2, gb, hb, "MAD-LIG"); xb.eixoH(pb + _a - gb - 4, pb + _a + 4, Ab);
});
xb.cv($a, 0, 0, -5, String($a), { semExt: true });
xb.cadV([fb + cb, jb[2] || jb[jb.length - 1], jb[1], jb[0], fb], pb + _a, 6, [qa(ib / 2), qa(ib), qa(ib), qa(ib / 2)], { semExt: true });
xb.ch(ob, qb, $a, 5, String(db), { semExt: true }); xb.ch(0, _a, $a, 5, String(_a), { semExt: true });
xb.bal(_a / 2, 0, 0, 14, 1); xb.bal(yb - 40, fb, -4, 36, 2);
return xb;
}
function sb(vb, wb) {
var xb = na(vb, wb, { x0: -260, x1: 260, z0: -2, z1: $a + 2 }, [14, 14, 4, 8], [5, 10]);
xb.vis(-250, 0, 500, $a, "MAD-PECA"); xb.oc(-bb / 2, fb, bb, cb);
jb.forEach(function (yb) { xb.furo(0, yb, hb, true); });
xb.cv($a, 0, -250, -5, String($a), { semExt: true }); xb.cadV([fb + cb, jb[2] || jb[jb.length - 1], jb[1], jb[0], fb], 250, 6, [qa(ib / 2), qa(ib), qa(ib), qa(ib / 2)], { semExt: true });
xb.ch(-bb / 2, bb / 2, 0, -5, String(bb), { semExt: true });
xb.bal(bb / 2, fb + cb, 50, -8, 2); xb.bal(0, jb[2] || jb[jb.length - 1], 70, -14, 3);
return xb;
}
function tb(vb, wb) {
var xb = na(vb, wb, { x0: -bb / 2 - 4, x1: bb / 2 + 4, z0: fb - 4, z1: fb + cb + 4 }, [8, 22, 4, 4], [2, 5, 10]);
xb.fundo(-bb / 2, fb, bb, cb); xb.mad(-bb / 2, fb, bb, cb, { horiz: true });
jb.forEach(function (yb) { xb.pino(0, yb, hb, true); });
xb.cadH([-bb / 2, 0, bb / 2], fb, -4, [qa(bb / 2), qa(bb / 2)], { semExt: true });
return xb;
}
var ub = [
{ t: "BQ-01 entre duas terças TL-01 (" + d.cm(_a / 1000) + "x" + d.cm($a / 1000) + " cm): bloqueador MLC " + d.cm(bb / 1000) + "x" + d.cm(cb / 1000) + " cm (" + Xa.classe + "), livre de " + db + " mm entre as terças; trava a borda inferior da terça na sucção do vento." },
"1 - terça TL-01 em corte; 2 - bloqueador BQ-01; 3 - parafuso de rosca total SFS WT-T 8,2 x " + gb + " (ETA-12/0063), " + eb + " por ponta, atravessando a terça (" + _a + " mm) e entrando " + (gb - _a) + " mm no topo (fibra de topo) do bloqueador.",
"Posição dos parafusos e do bloqueador: " + lb + ". Mínimos a1-a4 do parafuso de rosca total pelo ETA: " + mb + ".",
ta(Ya, "LG03-bloq", "Rosca total, arrancamento:"),
"Bloqueador N = " + d.br(Ya.N_d, 2) + " kN; Rax,d (WT-T 8,2 x 190) = " + d.br(Ya.Rax_d, 2) + " kN por parafuso. Total na obra: 132 parafusos (22 bloqueadores x 2 pontas x 3).",
"A distância do parafuso à lateral do bloqueador é de " + qa(bb / 2) + " mm (3,7 d); ao topo e à base, " + qa(ib / 2) + " mm."
];
return { cod: "LG03", titulo: "BLOQUEADOR ENTRE TERÇAS", layout: "G", fracA: 0.56, vistas: [{ t: "CORTE (perpendicular às terças)", fn: rb }, { t: "ELEVAÇÃO (face externa da terça)", fn: sb }, { t: "SEÇÃO DO BLOQUEADOR", fn: tb }], notas: ub };
}
function Ca(Xa) {
var Ya = Xa.res.secoes.T, Za = Ya.b * 1000, _a = Ya.h * 1000, $a = Xa.res.secoes.VG, ab = Aa(Xa, /^TR/), bb = Aa(Xa, /^PD/), cb = ab ? Math.round(ab.comp * 1000) : 804, db = ab ? Math.round(ab.b * 1000) : 80, eb = ab ? Math.round(ab.h * 1000) : 200,
fb = bb ? Math.round(bb.comp * 1000) : 527, gb = bb ? Math.round(bb.b * 1000) : 60, hb = bb ? Math.round(bb.h * 1000) : 120, ib = $a.b * 1000, jb = $a.h * 1000, kb = 12, lb = y(kb / 1000, 0), mb = Math.ceil(lb.a1 * 1000 - 1e-6), nb = Math.ceil(lb.a3t * 1000 - 1e-6), ob = Za + cb / 2;
var pb = ma(Xa, "lig-sem-verif", "LG03c, LG12, LG13, E02", Xa.res.deck ? "Travessa e pendural verificados desde a R02; deck, apoio do deck e guarda-corpo verificados no T7: ligações conferidas no cálculo" : "Ligações do deck, do apoio do deck e do guarda-corpo sem verificação de resistência neste cálculo (travessa e pendural são verificados desde a R02)", Xa.res.deck ? "verificadas" : "desenhadas com o que o orçamento traz; verificar antes de executar", "RT");
var qb = ma(Xa, "pend-pos", "LG03c", "Estribo inox da travessa e posição dos 2 parafusos Ø12 por ponta do pendural (o cálculo traz só o número)", "travessa com a face inferior alinhada à da terça; parafusos a1 = " + mb + ", a3 = " + nb + " (mínimos de Ø12 pelo motor de ligações, Tab. 14: a1 = " + d.br(lb.a1 * 1000, 0) + " e a3,t = " + d.br(lb.a3t * 1000, 0) + ")", "RT");
function rb(ub, vb) {
var wb = na(ub, vb, { x0: -8, x1: Za * 2 + cb + 8, z0: -fb - ib - 4, z1: _a + 6 }, [14, 14, 6, 8], [10, 20]);
wb.fundo(0, 0, Za, _a); wb.mad(0, 0, Za, _a, { horiz: true }); wb.fundo(Za + cb, 0, Za, _a); wb.mad(Za + cb, 0, Za, _a, { horiz: true });
wb.vis(Za, 0, cb, eb, "MAD-PECA"); wb.vis(ob - gb / 2, -fb, gb, fb, "MAD-PECA");
wb.fundo(ob - jb / 2, -fb - ib, jb, ib); wb.mad(ob - jb / 2, -fb - ib, jb, ib, { horiz: true });
wb.furo(ob, -nb, kb, true); wb.furo(ob, -nb - mb, kb, true); wb.furo(ob, -fb + nb, kb, true); wb.furo(ob, -fb + nb + mb, kb, true);
wb.ch(Za, Za + cb, eb, 5, String(cb), { semExt: true });
wb.cadV([0, -nb, -nb - mb], ob - gb / 2, -8, [String(nb), String(mb)], { semExt: true });
wb.ch(ob - jb / 2, ob + jb / 2, -fb - ib, -5, String(jb), { semExt: true });
wb.bal(Za + 150, eb, 0, -12, 1); wb.bal(ob + gb / 2, -fb / 2, 40, 0, 2); wb.bal(ob - jb / 2, -fb - ib / 2, -20, 0, 3);
return wb;
}
function sb(ub, vb) {
var wb = na(ub, vb, { x0: -300, x1: 300, z0: -fb - ib - 4, z1: eb + 6 }, [14, 14, 6, 8], [10, 20]);
wb.fundo(-db / 2, 0, db, eb); wb.mad(-db / 2, 0, db, eb, { horiz: true });
wb.fundo(-hb / 2, -fb, hb, fb); wb.mad(-hb / 2, -fb, hb, fb, { horiz: false });
wb.vis(-290, -fb - ib, 580, ib, "MAD-PECA"); wb.lin(-290, -fb - ib / 2, 290, -fb - ib / 2, "MAD-FINA");
[-nb, -nb - mb, -fb + nb, -fb + nb + mb].forEach(function (xb) { wb.fundo(-hb / 2, xb - kb / 2, hb, kb); wb.vis(-hb / 2, xb - kb / 2, hb, kb, "MAD-LIG"); wb.eixoH(-hb / 2 - 5, hb / 2 + 5, xb); });
wb.ch(-db / 2, db / 2, eb, 5, String(db), { semExt: true }); wb.ch(-hb / 2, hb / 2, -fb - ib, -5, String(hb), { semExt: true });
wb.bal(db / 2, eb / 2, 40, 0, 1); wb.bal(hb / 2, -fb / 2, 40, 0, 2);
return wb;
}
var tb = [
{ t: "TR-01 e PD-01 (LG03): travessa entre duas terças e pendural ao meio da verga VG-01 (N = " + d.br(Xa.res.ligacoes.verga.pendural_N_d, 2) + " kN) reduzem o vão da verga." },
"1 - travessa TR-01 MLC " + d.cm(db / 1000) + "x" + d.cm(eb / 1000) + " cm, " + cb + " mm livre entre terças, estribo inox em cada terça; 2 - pendural PD-01 MLC " + d.cm(gb / 1000) + "x" + d.cm(hb / 1000) + " cm, " + fb + " mm, com 2 parafusos Ø12 inox por ponta; 3 - verga VG-01 " + d.cm(ib / 1000) + "x" + d.cm(jb / 1000) + " cm deitada.",
"Posição do estribo e dos parafusos: " + qb + ". Sem verificação de resistência própria no cálculo: " + pb + ".",
"Parafusos Ø12 inox A4, aço-madeira ou madeira-madeira conforme a ficha do estribo; cabeça embutida e tampão."
];
return { cod: "LG03", titulo: "TRAVESSA E PENDURAL", layout: "G", vistas: [{ t: "ELEVAÇÃO (plano da travessa)", fn: rb }, { t: "CORTE (perpendicular à travessa)", fn: sb }], notas: tb };
}
function Da(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.tercaV, _a = Xa.res.secoes.T, $a = _a.b * 1000, ab = _a.h * 1000, bb = Xa.res.secoes.V.b * 1000, cb = 8.2, db = 300, eb = Math.PI / 4, fb = 100, gb = Math.max(80, Math.ceil(y(8.2 / 1000, 0).a1 * 1000 - 1e-6)), hb = Math.round(Za.porApoio / 2);
var ib = ma(Xa, "wtt-eta", "LG03, LG06, LG11", "", ""), jb = ma(Xa, "tercav-pos", "LG06", "Posição dos 6 parafusos cruzados por apoio e altura do furo de entrada: o cálculo traz o número, o ângulo (45 gr) e lef = " + Za.lef_mm + " mm", "3 pares ao longo da terça (a1 = " + gb + "), entrada a " + fb + " mm do fundo da terça", "RT");
var kb = []; for (var lb = 0; lb < hb; lb++) kb.push((lb - (hb - 1) / 2) * gb);
function mb(pb, qb) {
var rb = na(pb, qb, { x0: -280, x1: 280, z0: -240, z1: ab + 6 }, [12, 14, 4, 8], [5, 10]), sb = -$a / 2, tb = db * Math.cos(eb);
rb.fundo(-275, -235, 550, 235); rb.mad(-275, -235, 550, 235, { horiz: true });
rb.fundo(sb, 0, $a, ab); rb.mad(sb, 0, $a, ab, { horiz: true });
[-1, 1].forEach(function (ub) {
var vb = ub * $a / 2, wb = fb, xb = vb - ub * tb, yb = wb - tb;
rb.lin(vb, wb, xb, yb, "MAD-LIG"); rb.lin(vb + ub * 0, wb + cb / 2 * 1.4, vb - ub * 0, wb - cb / 2 * 1.4, "MAD-LIG");
rb.lin(vb - ub * 5, wb + 10, vb + ub * 8, wb - 3, "MAD-FINA");
});
rb.ch(-$a / 2, $a / 2, ab, 5, String($a), { semExt: true }); rb.cv(ab, 0, $a / 2 + 30, 6, String(ab), { semExt: true });
rb.cv(fb, 0, -$a / 2 - 10, -6, String(fb), { semExt: true });
rb.bal($a / 2, fb, 34, -14, 1); rb.bal(-$a / 2, fb, -34, -14, 2); rb.bal(275, -120, 24, 0, 3);
return rb;
}
function nb(pb, qb) {
var rb = na(pb, qb, { x0: -300, x1: 300, z0: -240, z1: ab + 6 }, [14, 14, 4, 8], [5, 10]);
rb.fundo(-bb / 2, -235, bb, 235); rb.mad(-bb / 2, -235, bb, 235, { horiz: true });
rb.vis(-295, 0, 590, ab, "MAD-PECA");
kb.forEach(function (sb) { rb.lin(sb, fb, sb, fb - db * Math.sin(eb), "MAD-OCULTA"); rb.furo(sb, fb, cb, true); });
rb.ch(-bb / 2, bb / 2, -235, -6, String(bb), { semExt: true }); rb.cadH([kb[0]].concat(kb.slice(1)), fb + 30, 5, kb.slice(1).map(function () { return String(gb); }), { semExt: true });
rb.bal(kb[kb.length - 1], fb - 120, 34, 4, 1); rb.bal(bb / 2, -150, 34, 0, 3);
return rb;
}
var ob = [
{ t: "TL-01 sobre a VL-01 (LG06): terça " + d.cm($a / 1000) + "x" + d.cm(ab / 1000) + " cm apoiada na V (" + d.cm(bb / 1000) + " cm) e presa por " + Za.porApoio + " parafusos de rosca total em pares cruzados a 45 gr." },
"1 - " + Za.parafuso + ", " + Za.porApoio + " por apoio (" + hb + " pares, um de cada lado da terça), lef = " + Za.lef_mm + " mm de cada lado da interface; 2 - parafuso inclinado a 45 gr que entra pela face lateral da terça e cruza a interface; 3 - viga V.",
"Posição: " + jb + ". Mínimos a1-a4 do WT-T 8,2 pelo ETA: " + ib + ".",
ta(Za, "LG06", "Arrancamento + corte lateral combinados:"),
"Esforços por apoio: tração T = " + d.br(Xa.res.ligacoes.esforcos.tercaV.Tmax, 2) + " kN, compressão = " + d.br(Xa.res.ligacoes.esforcos.tercaV.Cmax, 2) + " kN, horizontal H = " + d.br(Xa.res.ligacoes.esforcos.tercaV.Hmax, 2) + " kN; Rax,d = " + d.br(Za.Rax_d, 2) + " kN por parafuso. Total na obra: 144 parafusos."
];
return { cod: "LG06", titulo: "TERÇA SOBRE A V (WT-T CRUZADOS)", layout: "G", vistas: [{ t: "CORTE (perpendicular à terça)", fn: mb }, { t: "ELEVAÇÃO (ao longo da terça)", fn: nb }], notas: ob };
}
function Ea(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.escora, _a = Aa(Xa, /^ES\d/), $a = _a ? Math.round(_a.b * 1000) : 80, ab = _a ? Math.round(_a.h * 1000) : 140, bb = _a ? Math.round(_a.comp * 1000) : 744, cb = 4, db = 16, eb = y(db / 1000, 0), fb = Math.ceil(eb.a3t * 1000 - 1e-6), gb = Math.ceil(eb.a1 * 1000 - 1e-6), hb = 100, ib = 136, jb = ib + fb + gb + 32,
kb = Za.parafusosPorPonta, lb = 120;
var mb = ma(Xa, "furos-aco", "LG01, LG02, LG03, LG10", "", ""), nb = ma(Xa, "escora-chapa", "LG10", "Chapa de ligação da escora: altura, trecho livre para fixar no pilar/V e comprimento do parafuso Ø16 (o cálculo traz 2 chapas de 4 mm e 2 parafusos Ø16 por ponta)", "chapa " + jb + "x" + hb + "x" + cb + " (trecho livre de " + ib + " mm); parafuso M16 x " + lb, "RT");
var ob = ma(Xa, "lig-sem-verif", "", "", "");
function pb(tb, ub) {
var vb = na(tb, ub, { x0: -ib - 20, x1: 420, z0: -ab / 2 - 4, z1: ab / 2 + 4 }, [12, 14, 8, 14], [5, 10]);
vb.vis(0, -ab / 2, 400, ab, "MAD-PECA"); vb.lin(404, -ab / 2 - 6, 392, ab / 2 + 6, "MAD-FINA"); vb.lin(412, -ab / 2 - 6, 400, ab / 2 + 6, "MAD-FINA");
vb.fundo(-ib, -hb / 2, jb, hb); vb.acoV(-ib, -hb / 2, jb, hb);
for (var wb = 0; wb < kb; wb++) vb.furo(fb + wb * gb, 0, db, true);
vb.cadH([-ib, 0, fb, fb + gb, fb + gb + 32], ab / 2, 5, [String(ib), String(fb), String(gb), "32"], { semExt: true });
vb.cv(ab / 2, -ab / 2, 416, 6, String(ab), { semExt: true }); vb.cv(hb / 2, -hb / 2, -ib, -6, String(hb), { semExt: true });
vb.cadV([ab / 2, 0, -ab / 2], fb + gb, -10, [qa(ab / 2), qa(ab / 2)], { semExt: true });
vb.bal(-ib / 2, -hb / 2, 0, 18, 1); vb.bal(300, ab / 2, 0, -14, 2); vb.bal(fb + gb / 2, -ab / 2, 0, 18, 3);
return vb;
}
function qb(tb, ub) {
var vb = na(tb, ub, { x0: -60, x1: 60, z0: -ab / 2 - 6, z1: ab / 2 + 6 }, [14, 14, 6, 12], [2, 5]);
vb.fundo(-$a / 2, -ab / 2, $a, ab); vb.mad(-$a / 2, -ab / 2, $a, ab, { horiz: true });
[-1, 1].forEach(function (wb) { vb.aco(wb * ($a / 2 + cb / 2) - cb / 2, -hb / 2, cb, hb); });
vb.fundo(-$a / 2 - cb - 15, -db / 2, $a + 2 * cb + 28, db); vb.vis(-$a / 2 - cb - 3, -db / 2, $a + 2 * cb + 6, db, "MAD-LIG");
vb.vis(-$a / 2 - cb - 13, -db / 2 - 4, 10, db + 8, "MAD-LIG"); vb.vis($a / 2 + cb + 3, -db / 2 - 4, 14, db + 8, "MAD-LIG"); vb.eixoH(-$a / 2 - cb - 20, $a / 2 + cb + 20, 0);
vb.ch(-$a / 2, $a / 2, ab / 2, 5, String($a), { semExt: true }); vb.cv(ab / 2, -ab / 2, $a / 2 + cb + 18, 6, String(ab), { semExt: true });
vb.bal($a / 2 + cb, hb / 2, 30, -10, 1); vb.bal(-$a / 2, -ab / 2 + 20, -30, 8, 2);
return vb;
}
function rb(tb, ub) {
var vb = na(tb, ub, { x0: -8, x1: jb + 8, z0: -hb / 2, z1: hb / 2 }, [8, 14, 6, 12], [2, 5]);
vb.acoV(0, -hb / 2, jb, hb); vb.lin(ib, -hb / 2 - 3, ib, hb / 2 + 3, "MAD-OCULTA");
for (var wb = 0; wb < kb; wb++) vb.furo(ib + fb + wb * gb, 0, db + 1, true);
vb.cadH([0, ib, ib + fb, ib + fb + gb, jb], -hb / 2, -5, [String(ib), String(fb), String(gb), "32"], { semExt: true });
vb.cv(hb / 2, -hb / 2, jb, 6, String(hb), { semExt: true });
return vb;
}
var sb = [
{ t: "ES-01 (LG10): escora MLC " + d.cm($a / 1000) + "x" + d.cm(ab / 1000) + " cm, " + bb + " mm, com ligação aço-madeira-aço nas duas pontas (16 escoras, 32 ligações)." },
"1 - CM-05 chapas laterais inox AISI 316 de " + cb + " mm, uma de cada lado (" + jb + "x" + hb + "x" + cb + "); 2 - escora ES-01; 3 - " + kb + " parafusos passantes Ø" + db + " inox A4-70 por ponta, furo da chapa Ø" + (db + 1) + " (" + mb + "), arruela e porca.",
"Chapa, trecho livre e comprimento do parafuso: " + nb + ".",
"Espaçamentos real | mínimo (mm): a1 = " + gb + " | " + d.br(eb.a1 * 1000, 0) + " (Tab. 14, motor de ligações: força ∥ à fibra), a3 = " + fb + " | " + d.br(eb.a3t * 1000, 0) + ", a4 = " + (ab / 2) + " | " + d.br(eb.a4c * 1000, 0) + " (3d). Mínimo: " + z + ".",
ta(Za, "LG10-escora", "Aço-madeira-aço, Ø16:"),
"Escora N = " + d.br(Za.N_d, 2) + " kN; Rd por parafuso = " + d.br(Za.Rd_parafuso, 2) + " kN."
];
return { cod: "LG10", titulo: "ESCORA (MÃO-FRANCESA)", layout: "G", vistas: [{ t: "ELEVAÇÃO (face da chapa)", fn: pb }, { t: "CORTE NO PARAFUSO", fn: qb }, { t: "CHAPA CM-05 (peça isolada)", fn: rb }], notas: sb };
}
function Fa(Xa) {
var Ya = Xa.res.ligacoes.fita, Za = Xa.res.secoes.T, _a = Za.b * 1000, $a = Za.h * 1000, ab = Aa(Xa, /^FX\d/), bb = ab ? Math.round(ab.comp * 1000) : 2775, cb = 60, db = 2, eb = Ya.parafusosPorPonta, fb = 5, gb = 50, hb = 25, ib = 12.5, jb = 0;
var kb = ab ? Math.atan2(Math.abs(ab.p1[0] - ab.p0[0]), Math.abs(ab.p1[1] - ab.p0[1])) : Math.PI / 4;
var lb = ma(Xa, "fita-pos", "LG10", "Furação da fita (posição e Ø dos " + eb + " furos por ponta), cabeça do parafuso 5x50 e tensor", "furos Ø5,5 em 2 colunas alternadas (a2 = " + (2 * ib) + " mm, passo de " + hb + " mm por coluna alternada = a1 de " + (2 * hb) + " mm); tensor a definir", "fabricante/RT"), mb = "Rk = " + d.br(Ya.Rk_parafuso, 2) + " kN, " + (Ya.fonteRk || "adotado pelo RT (24/10/2026)");
function nb(sb) { return { u: 20 + sb * hb, v: (sb % 2 ? 1 : -1) * ib }; }
function ob(sb, tb) {
var ub = na(sb, tb, { x0: -170, x1: 170, z0: -250, z1: 250 }, [14, 22, 8, 8], [5, 10]), vb = Math.cos(kb), wb = Math.sin(kb);
function xb(Gb, Hb) { return [Gb * wb - Hb * vb, Gb * vb + Hb * wb]; }
ub.fundo(-_a / 2, -250, _a, 500); ub.vis(-_a / 2, -250, _a, 500, "MAD-PECA");
var yb = xb(-60, -cb / 2), zb = xb(300, -cb / 2), Ab = xb(300, cb / 2), Bb = xb(-60, cb / 2);
var Cb = [yb, zb, Ab, Bb].map(function (Gb) { return [ub.X(Gb[0] - 60 * wb), ub.Y(Gb[1] - 60 * vb)]; });
Xa.D.fundo(Cb, "#fff"); Xa.D.poli(Cb, "MAD-ACO", true);
for (var Db = 0; Db < eb; Db++) { var Eb = nb(Db), Fb = xb(Eb.u, Eb.v); ub.furo(Fb[0] - 60 * wb, Fb[1] - 60 * vb, fb + 0.5, false); }
ub.ch(-_a / 2, _a / 2, 250, 5, String(_a), { semExt: true });
ub.bal(-_a / 2, 150, -14, 0, 1);
return ub;
}
function pb(sb, tb) {
var ub = na(sb, tb, { x0: -20, x1: 300, z0: $a / 2 - 150, z1: $a / 2 + 12 }, [12, 12, 8, 8], [2, 5, 10]);
ub.fundo(0, $a / 2 - 140, 300, 140); ub.vis(0, $a / 2 - 140, 300, 140, "MAD-PECA"); ub.quebra(0, $a / 2 - 140, 300);
ub.fundo(0, $a / 2, 300, db * 3); ub.acoV(0, $a / 2, 300, db * 3);
for (var vb = 0; vb < eb; vb++) { var wb = nb(vb); ub.lin(wb.u, $a / 2 + db * 3, wb.u, $a / 2 - gb + db * 3, "MAD-OCULTA"); }
ub.cadH([20, 20 + hb, 20 + 2 * hb], $a / 2 - 140, -8, [String(hb), String(hb)], { semExt: true });
ub.bal(150, $a / 2 + 4, 0, -12, 1);
return ub;
}
function qb(sb, tb) {
var ub = na(sb, tb, { x0: -8, x1: 300, z0: -cb / 2, z1: cb / 2 }, [8, 16, 8, 12], [2, 5]);
ub.acoV(0, -cb / 2, 300, cb); ub.quebra(296, 0, 4);
for (var vb = 0; vb < eb; vb++) { var wb = nb(vb); ub.furo(wb.u, wb.v, fb + 0.5, true); }
ub.cadH([0, 20, 20 + 2 * hb, 20 + 4 * hb], -cb / 2, -5, ["20", String(2 * hb), String(2 * hb)], { semExt: true });
ub.cadV([cb / 2, ib, -ib, -cb / 2], 300, 6, [qa(cb / 2 - ib), String(2 * ib), qa(cb / 2 - ib)], { semExt: true });
return ub;
}
var rb = [
{ t: "TI-01 (LG10): fita metálica perfurada " + cb + " x " + db + " mm em X sobre as terças (sob o lambri), comprimento do trecho " + bb + " mm (folha E07), tensor em uma das pontas." },
"1 - fita galvanizada a fogo (NBR 6323) ou inox; 2 - terça TL-01; " + eb + " parafusos 5 x 50 por ponta, em duas colunas alternadas, cabeça sem saliência sobre a fita.",
"Furação, cabeça do parafuso e tensor: " + lb + ". Rk do parafuso: " + mb + ".",
ta(Ya, "LG10-fita", "Fita 60x2,0 (área líquida 75 %):"),
"Esforço da fita N = " + d.br(Ya.N_d, 2) + " kN."
];
return { cod: "LG10", titulo: "FITA METÁLICA EM X", layout: "G", vistas: [{ t: "PLANTA (ponta da fita sobre a terça)", fn: ob }, { t: "CORTE LONGITUDINAL NA TERÇA", fn: pb }, { t: "FITA (peça isolada)", fn: qb }], notas: rb };
}
function Ga(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.reforcoV, _a = Xa.res.secoes.V.b * 1000, $a = va(Za.especificacao, /h = (\d+) mm/, 689), ab = va(Za.especificacao, /he = (\d+) mm/, 395), bb = 300, cb = 8.2, db = Math.max(70, Math.ceil(y(8.2 / 1000, 0).a1 * 1000 - 1e-6)), eb = 60, fb = Math.ceil(Za.parafusos / 2), gb = 16, hb = 18, ib = Math.round(ab + 20.5), jb = 100, kb = (Xa.res.secoes.P.b || Xa.res.secoes.P.d) * 1000, lb = 16;
var mb = ma(Xa, "reforco-pos", "LG11", "Posição em planta dos 6 parafusos verticais (afastamento do plano da chapa e passo): o cálculo traz o número e he/h", "3 de cada lado do eixo do pilar, passo a1 = " + db + " mm, a " + eb + " mm do plano da chapa (alternando os lados); lef = " + bb + " mm a partir da face superior", "RT");
var nb = ma(Xa, "wtt-eta", "LG03, LG06, LG11", "", "");
var ob = []; for (var pb = 0; pb < 2; pb++) for (var qb = 0; qb < fb; qb++) ob.push((pb ? 1 : -1) * (eb + qb * db));
function rb(ub, vb) {
var wb = na(ub, vb, { x0: -300, x1: 300, z0: -140, z1: $a + 8 }, [16, 18, 6, 8], [5, 10, 20]);
wb.vis(-kb / 2, -130, kb, 130, "MAD-PECA"); wb.quebra(-kb / 2 - 3, -130, kb + 6); wb.acoV(-kb / 2 - 6, -lb, kb + 12, lb);
wb.fundo(-298, 0, 596, $a); wb.mad(-298, 0, 596, $a, { horiz: true });
wb.fundo(-192, 0, 384, ib); wb.aco(-192, 0, 384, ib);
[0, 1].forEach(function (xb) { [-80, 0, 80].forEach(function (yb) { wb.pino(yb, ab - xb * jb, 16, true); }); });
ob.forEach(function (xb) { wb.oc(xb - cb / 2, $a - bb, cb, bb); });
wb.cadV([$a, ab, 0], 298, 10, [String($a - ab), String(ab)], { semExt: true }); wb.cv($a, $a - bb, -298, -6, String(bb), { semExt: true });
wb.cadH([-eb - 2 * db, -eb - db, -eb, eb, eb + db, eb + 2 * db], $a, 5, [String(db), String(db), String(2 * eb), String(db), String(db)], { semExt: true });
wb.bal(-250, $a, 0, -12, 1); wb.bal(192, ab, 34, 0, 2);
return wb;
}
function sb(ub, vb) {
var wb = na(ub, vb, { x0: -150, x1: 150, z0: -lb - 4, z1: $a + 8 }, [14, 16, 6, 8], [5, 10, 20]);
wb.fundo(-_a / 2, 0, _a, $a); wb.mad(-_a / 2, 0, _a, $a, { horiz: true }); wb.acoV(-_a / 2 - 6, -lb, _a + 12, lb);
wb.fundo(-hb / 2, 0, hb, ib); wb.vis(-hb / 2, 0, hb, ib, "MAD-FINA"); wb.aco(-gb / 2, 0, gb, ib);
[0, 1].forEach(function (xb) { var yb = ab - xb * jb; wb.fundo(-_a / 2, yb - 8, _a, 16); wb.vis(-_a / 2, yb - 8, _a, 16, "MAD-LIG"); wb.eixoH(-_a / 2 - 5, _a / 2 + 5, yb); });
[-1, 1].forEach(function (xb) { var yb = xb * eb; wb.fundo(yb - cb / 2, $a - bb, cb, bb); wb.vis(yb - cb / 2, $a - bb, cb, bb, "MAD-LIG"); wb.eixoV(yb, $a + 4, $a - bb - 4); });
wb.cadH([-_a / 2, -eb, -hb / 2, hb / 2, eb, _a / 2], $a, 5, [String(_a / 2 - eb), String(eb - hb / 2), qa(hb), String(eb - hb / 2), String(_a / 2 - eb)], { semExt: true });
wb.cv($a, 0, _a / 2, 8, String($a), { semExt: true }); wb.bal(-eb, $a - 220, -24, 0, 1);
return wb;
}
var tb = [
{ t: "VL-01 sobre PL-01 (LG11): reforço de rosca total contra a tração perpendicular às fibras da V (h = " + $a + " mm; pino mais alto a he = " + ab + " mm do fundo, he/h = " + d.br(Za.he_h, 3) + "); a tração perpendicular vem do momento da ligação do topo (LG02)." },
"1 - " + Za.parafusos + " parafusos SFS WT-T 8,2 x " + bb + " (ETA-12/0063) verticais, a partir da face superior da V, " + fb + " de cada lado do eixo do pilar, cruzando a linha dos pinos; 2 - chapa em T da ligação (CM-03).",
"Posição: " + mb + ". Mínimos a1-a4 pelo ETA: " + nb + ".",
ta(Za, "LG11", "Tração perpendicular às fibras (EN 1995-1-1):"),
"Ft,90 = " + d.br(Za.Ft90_d, 1) + " kN; Rax,d = " + d.br(Za.Rax_d, 2) + " kN por parafuso; mínimo adotado de " + Za.parafusos + " parafusos. Total na obra: 24 parafusos."
];
return { cod: "LG11", titulo: "REFORÇO TRANSVERSAL NA V", layout: "G", vistas: [{ t: "CORTE LONGITUDINAL NA V", fn: rb }, { t: "CORTE TRANSVERSAL NO PARAFUSO", fn: sb }], notas: tb };
}
function Ha(Xa) {
var Ya = Aa(Xa, /^DS-V/), Za = Ya ? Math.round(Ya.b * 1000) : 120, _a = Ya ? Math.round(Ya.h * 1000) : 240, $a = (function () { var tb = null, ub = Xa.res && Xa.res.deck && Xa.res.deck.decks; if (ub) Object.keys(ub).forEach(function (vb) { if (ub[vb].pedestalU && (!tb || ub[vb].pedestalU.t > tb.t)) tb = ub[vb].pedestalU; }); return tb; })(), ab = $a ? Math.round($a.t * 1000) : 6, bb = 6, cb = 120, db = 5, eb = $a ? Math.round($a.L * 1000) : 160, fb = 12, gb = Za / 2 + bb + ab + 33, hb = 2 * gb + 2 * 33, ib = ab + db, jb = 110;
if ($a) { hb = Math.round($a.bAcross_m * 1000); gb = (hb - 2 * 33) / 2; }
var kb = 0; ((Xa.d && Xa.d.fonteTodos) || []).forEach(function (tb) { if (/^D[SI]-APOIO$/.test(tb.id)) kb += tb.qtd == null ? 1 : tb.qtd; });
var lb = kb > 0 ? kb + (kb === 1 ? " apoio" : " apoios") : "quantidade na tabela de ferragens (E11)";
var mb = $a ? "" : ma(Xa, "lig-sem-verif", "", "", ""), nb = ma(Xa, "apoio-deck", "LG12", "Geometria do apoio do deck: " + ($a ? "U de inox 316 t = " + ab + " mm do cálculo R60" : "o orçamento traz só 'chapa inox em U 6 mm + 2 chumbadores M12 + calço de neoprene'") + " (" + lb + ")", "folga de " + bb + " mm por lado, abas de " + cb + " mm, base " + hb + "x" + eb + "x" + ab + ", calço de neoprene de " + db + " mm, furos Ø14", "RT");
var ob = ma(Xa, "embutimento", "", "", "");
function pb(tb, ub) {
var vb = na(tb, ub, { x0: -hb / 2 - 30, x1: hb / 2 + 30, z0: -jb, z1: ib + _a + 6 }, [14, 18, 8, 8], [5, 10]);
vb.conc(-hb / 2 - 30, -jb, hb + 60, jb);
vb.fundo(-Za / 2, ib, Za, _a); vb.mad(-Za / 2, ib, Za, _a, { horiz: true });
vb.aco(-hb / 2, 0, hb, ab); vb.fundo(-Za / 2, ab, Za, db); vb.aco(-Za / 2, ab, Za, db);
[-1, 1].forEach(function (xb) { vb.aco(xb * (Za / 2 + bb + ab / 2) - ab / 2, ab, ab, cb); vb.oc(xb * gb - fb / 2, -jb + 8, fb, jb - 8); vb.lin(xb * gb - fb / 2, ab, xb * gb - fb / 2, ab + 16, "MAD-LIG"); vb.lin(xb * gb + fb / 2, ab, xb * gb + fb / 2, ab + 16, "MAD-LIG"); vb.lin(xb * gb - fb / 2, ab + 16, xb * gb + fb / 2, ab + 16, "MAD-LIG"); });
if ($a) { var wb = ib + _a / 2; vb.lin(-(Za / 2 + bb + ab), wb, Za / 2 + bb + ab, wb, "MAD-LIG"); vb.lin(-(Za / 2 + bb + ab), wb + 6, Za / 2 + bb + ab, wb + 6, "MAD-LIG"); vb.lin(-(Za / 2 + bb + ab), wb - 6, Za / 2 + bb + ab, wb - 6, "MAD-LIG"); vb.bal(0, wb, 20, 14, 5); }
vb.ch(-hb / 2, hb / 2, -jb, -6, String(hb), { semExt: true }); vb.ch(-gb, gb, -jb, -12, String(2 * gb), { semExt: true });
vb.cadV([ib + _a, ib, ab, 0], hb / 2 + 30, 6, [String(_a), String(db), String(ab)], { semExt: true });
vb.bal(-hb / 2, ab / 2, -16, 8, 1); vb.bal(-Za / 2 - bb - ab, ab + cb / 2, -20, -6, 2); vb.bal(Za / 2 + db, ab + db / 2, 28, 14, 3); vb.bal(gb, ab + 12, 14, -26, 4);
return vb;
}
function qb(tb, ub) {
var vb = na(tb, ub, { x0: -300, x1: 300, z0: -jb, z1: ib + _a + 6 }, [8, 14, 8, 8], [5, 10]);
vb.conc(-300, -jb, 600, jb);
vb.fundo(-220, ib, 440, _a); vb.mad(-220, ib, 440, _a, { horiz: true });
vb.aco(-eb / 2, 0, eb, ab); vb.fundo(-eb / 2, ab, eb, db); vb.aco(-eb / 2, ab, eb, db); vb.oc(-eb / 2, ab + 0, eb, cb);
if ($a) { [-1, 1].forEach(function (wb) { vb.pino(wb * 42, ib + _a / 2, 12, true); }); vb.bal(42, ib + _a / 2, 30, 22, 5); }
vb.ch(-eb / 2, eb / 2, -jb, -6, String(eb), { semExt: true }); vb.cv(ib + _a, ib, -290, -6, String(_a), { semExt: true });
vb.bal(eb / 2, ab / 2, 40, -9, 1); vb.bal(eb / 2, ab + db / 2, 40, -24, 3);
return vb;
}
function rb(tb, ub) {
var vb = na(tb, ub, { x0: -hb / 2 - 6, x1: hb / 2 + 6, z0: -eb / 2 - 6, z1: eb / 2 + 6 }, [14, 14, 8, 12], [2, 5]);
vb.acoV(-hb / 2, -eb / 2, hb, eb); [-1, 1].forEach(function (wb) { vb.lin(wb * (Za / 2 + bb), -eb / 2, wb * (Za / 2 + bb), eb / 2, "MAD-OCULTA"); vb.lin(wb * (Za / 2 + bb + ab), -eb / 2, wb * (Za / 2 + bb + ab), eb / 2, "MAD-OCULTA"); vb.furo(wb * gb, 0, fb + 2, true); });
vb.cadH([-hb / 2, -gb, -Za / 2 - bb, Za / 2 + bb, gb, hb / 2], -eb / 2, -5, [qa(hb / 2 - gb), qa(gb - Za / 2 - bb), String(Za + 2 * bb), qa(gb - Za / 2 - bb), qa(hb / 2 - gb)], { semExt: true });
vb.cv(eb / 2, -eb / 2, hb / 2, 6, String(eb), { semExt: true });
return vb;
}
var sb = [
{ t: "LG12 (Padrão v2.11): apoio direto da viga do deck DV-01 (" + d.cm(Za / 1000) + "x" + d.cm(_a / 1000) + " cm, tratada em autoclave) no bloco/mureta da fundação (outra empresa); " + lb + "." },
"1 - CM-06 chapa inox AISI 316 em U de " + ab + " mm (base " + hb + "x" + eb + ", duas abas de " + cb + " mm), folga de " + bb + " mm por lado; 2 - abas do U; 3 - calço de neoprene de " + db + " mm entre a viga e a chapa; 4 - 2 chumbadores M12 A4-70 com arruela e porca, furo Ø14, FORA das abas" + ($a ? "; 5 - 2 parafusos passantes inox Ø12 (~320 mm, a1 = 84 mm) que atravessam a viga e as duas abas e levam a horizontal ao longo da viga" : "") + ".",
"Geometria adotada: " + nb + ". Embutimento e sistema do chumbador, e o nível da mureta: pela fundação (" + ob + ").",
"A madeira não toca a chapa nem o concreto (calço de neoprene); topo da viga protegido; água escoa pela folga das abas.",
$a ? "Verificação (R60): aba do U à flexão Msd " + (Math.round($a.Msd * 1000) / 1000).toString().replace(".", ",") + " ≤ Mpl,Rd " + (Math.round($a.Mrd * 1000) / 1000).toString().replace(".", ",") + " kN·m (t = " + ab + " mm, fy " + $a.fyInox_MPa + " MPa do inox 316 — conferir com o fornecedor/certificado); 2 parafusos Ø12 Rd " + (Math.round($a.RdParafuso * 100) / 100).toString().replace(".", ",") + " kN cada; chumbadores M12 ao cisalhamento e à tração do aço. Concreto, borda e arrancamento: FUNDAÇÃO (dimensão mínima do pedestal " + Math.round($a.dimMin_m * 1000) + " mm)." : "Sem verificação de resistência no cálculo: " + mb + "."
];
return { cod: "LG12", titulo: "APOIO DA VIGA DO DECK", layout: "G", vistas: [{ t: "CORTE (perpendicular à viga)", fn: pb }, { t: "ELEVAÇÃO (ao longo da viga)", fn: qb }, { t: "CHAPA CM-06 (planta, peça isolada)", fn: rb }], notas: sb };
}
function Ia(Xa) {
var Ya = Aa(Xa, /^DS-V/), Za = Ya ? Math.round(Ya.b * 1000) : 120, _a = Ya ? Math.round(Ya.h * 1000) : 240, $a = 90, ab = 1100, bb = 6, cb = 3, db = 100, eb = 220, fb = $a + 2 * cb + 2 * bb, gb = 120, hb = 80, ib = 40, jb = 140, kb = ab - ib;
var lb = ma(Xa, "lig-sem-verif", "", "", ""), mb = ma(Xa, "guarda-geom", "LG13", "Geometria do suporte do montante e fixação do corrimão: o orçamento traz só 'montante 9x9 a cada 1,20 m em suporte inox em U (2 Ø12 passantes); corrimão 4x14'", "base " + eb + "x" + fb + "x" + bb + "; abas " + gb + "x" + db + "x" + bb + "; passantes M12 a " + hb + " mm do eixo do montante; altura de " + ab + " mm medida do topo da viga DV (o nível do piso do deck não vem do cálculo); fixação do corrimão por parafuso inox a definir", "RT");
var nb = ma(Xa, "guarda-carga", "LG13", Xa.res.deck ? "Carga horizontal do corrimão e flexão do montante na base verificadas no T7 (NBR 14718, Tab. 1, p. 6; NBR 6120, Tab. 12)" : "Carga horizontal de 1,0 kN/m no corrimão e a flexão do montante na base (NBR 14718): sem verificação neste cálculo", Xa.res.deck ? "verificadas" : "", "RT");
function ob(sb, tb) {
var ub = na(sb, tb, { x0: -150, x1: 150, z0: -_a - 6, z1: ab + 8 }, [10, 16, 6, 6], [10, 20]);
ub.fundo(-Za / 2, -_a, Za, _a); ub.mad(-Za / 2, -_a, Za, _a, { horiz: true });
ub.aco(-fb / 2, 0, fb, bb); [-1, 1].forEach(function (vb) { ub.aco(vb * ($a / 2 + cb + bb / 2) - bb / 2, bb, bb, db); });
ub.fundo(-$a / 2, bb, $a, 360); ub.mad(-$a / 2, bb, $a, 360, { horiz: false }); ub.quebra(-$a / 2 - 3, bb + 360, $a + 6);
ub.fundo(-$a / 2, kb - 300, $a, 300); ub.mad(-$a / 2, kb - 300, $a, 300, { horiz: false }); ub.quebra(-$a / 2 - 3, kb - 300, $a + 6);
ub.fundo(-jb / 2, kb, jb, ib); ub.mad(-jb / 2, kb, jb, ib, { horiz: true });
ub.cv(ab, 0, fb / 2 + 30, 8, String(ab), { semExt: true }); ub.ch(-jb / 2, jb / 2, ab, 5, String(jb), { semExt: true });
ub.bal(jb / 2, kb + ib / 2, 20, 14, 1); ub.bal($a / 2, kb - 100, 30, 0, 2); ub.bal(fb / 2, db / 2, 24, -12, 3);
return ub;
}
function pb(sb, tb) {
var ub = na(sb, tb, { x0: -300, x1: 300, z0: -_a - 24, z1: ab + 8 }, [10, 14, 6, 6], [10, 20]);
ub.fundo(-290, -_a, 580, _a); ub.mad(-290, -_a, 580, _a, { horiz: true });
ub.aco(-eb / 2, 0, eb, bb);
[-1, 1].forEach(function (vb) { var wb = vb * 80; ub.oc(wb - 6, -_a - 14, 12, _a + 14 + bb + 16); ub.vis(wb - 12, bb, 24, 3, "MAD-LIG"); ub.vis(wb - 10, -_a - 12, 20, 12, "MAD-LIG"); });
ub.fundo(-$a / 2, bb, $a, 360); ub.mad(-$a / 2, bb, $a, 360, { horiz: false }); ub.quebra(-$a / 2 - 3, bb + 360, $a + 6);
ub.fundo(-$a / 2, kb - 300, $a, 300); ub.mad(-$a / 2, kb - 300, $a, 300, { horiz: false }); ub.quebra(-$a / 2 - 3, kb - 300, $a + 6);
ub.fundo(-290, kb, 580, ib); ub.mad(-290, kb, 580, ib, { horiz: true });
ub.ch(-80, 80, -_a - 14, -6, String(160), { semExt: true }); ub.cv(0, -_a, -290, -6, String(_a), { semExt: true });
ub.tx(60, kb - 340, "montantes a cada 1200 mm", Xa.D.E.T.nota * 0.84);
ub.bal(-eb / 2, bb, -16, -20, 3); ub.bal(80, -_a / 2, 40, 0, 4);
return ub;
}
function qb(sb, tb) {
var ub = na(sb, tb, { x0: -eb / 2 - 6, x1: eb / 2 + 6, z0: -fb / 2 - 6, z1: fb / 2 + 6 }, [14, 14, 8, 12], [2, 5]);
ub.acoV(-eb / 2, -fb / 2, eb, fb); [-1, 1].forEach(function (vb) { ub.furo(vb * 80, 0, 14, true); ub.lin(-gb / 2, vb * ($a / 2 + cb), gb / 2, vb * ($a / 2 + cb), "MAD-OCULTA"); ub.lin(-gb / 2, vb * ($a / 2 + cb + bb), gb / 2, vb * ($a / 2 + cb + bb), "MAD-OCULTA"); });
ub.cadH([-eb / 2, -80, -gb / 2, gb / 2, 80, eb / 2], -fb / 2, -5, [qa(eb / 2 - 80), qa(80 - gb / 2), String(gb), qa(80 - gb / 2), qa(eb / 2 - 80)], { semExt: true });
ub.cv(fb / 2, -fb / 2, eb / 2, 6, String(fb), { semExt: true });
return ub;
}
var rb = [
{ t: "LG13 (Padrão v2.11): guarda-corpo de madeira, h = " + ab + " mm, montantes " + d.cm($a / 1000) + "x" + d.cm($a / 1000) + " cm a cada 1200 mm presos à viga do deck DV-01 por suporte inox em U; corrimão " + d.cm(ib / 1000) + "x" + d.cm(jb / 1000) + " cm." },
"1 - corrimão (4 x 14 cm); 2 - montante (9 x 9 cm); 3 - CM-07 suporte inox AISI 316 em U de " + bb + " mm (base " + eb + "x" + fb + ", abas de " + db + " mm); 4 - 2 parafusos passantes M12 A4-70 com arruela e porca, atravessando a base e a viga.",
"Geometria adotada: " + mb + ".",
"Carga horizontal e flexão do montante: " + nb + ". " + (Xa.res.deck && Xa.res.deck.guardaCorpo ? "" : "Sem verificação de resistência neste cálculo: " + lb + "."),
Xa.res.deck && Xa.res.deck.guardaCorpo ? "VERIFICADO (T7): " + Xa.res.deck.guardaCorpo.dados.c.linha + "; montante η = " + d.br(Xa.res.deck.guardaCorpo.montante.eta, 2) + ", deslocamento do topo " + d.br(Xa.res.deck.guardaCorpo.deslocamento.mm, 1) + " mm (limite 25 mm, 5.1.1); fixação: tração de " + d.br(Xa.res.deck.guardaCorpo.fixacao.T, 1) + " kN no parafuso de cima, " + (Xa.res.deck.guardaCorpo.fixacao.lado === "3d" ? "arruela 3d" : "chapa de apoio " + Math.round(Xa.res.deck.guardaCorpo.fixacao.lado * 1000) + "x" + Math.round(Xa.res.deck.guardaCorpo.fixacao.lado * 1000) + "x8 mm do lado oposto da viga") + ", bloqueio entre barrotes com " + Xa.res.deck.guardaCorpo.fixacao.bloqueio.n + " parafusos de rosca total, η da fixação " + d.br(Xa.res.deck.guardaCorpo.fixacao.eta, 2) + "." : "",
"Montante e corrimão com tratamento em autoclave quando de madeira serrada; topo protegido; corrimão sem aresta viva."
].filter(Boolean);
return { cod: "LG13", titulo: "GUARDA-CORPO", layout: "G", vistas: [{ t: "CORTE (perpendicular à viga)", fn: ob }, { t: "ELEVAÇÃO (ao longo da viga)", fn: pb }, { t: "SUPORTE CM-07 (planta, peça isolada)", fn: qb }], notas: rb };
}
function Ja(Xa) {
var Ya = Xa.res.ligacoes, Za = Ya.topo, _a = Xa.res.secoes.P, $a = Xa.res.secoes.V, ab = $a.b * 1000, bb = _a.b * 1000, cb = _a.h * 1000, db = Math.round(Za.d * 1000), eb = Math.round(Za.a1 * 1000), fb = Math.round(Za.a3 * 1000), gb = Za.nr, hb = Za.nc || 2,
ib = Math.round((_a.h / 2 - 4 * Za.d) * 1000), jb = va(Ya.reforcoV && Ya.reforcoV.especificacao, /h = (\d+) mm/, 600), kb = (Ya.reforcoV && Ya.reforcoV.parafusos) || 0, lb = Math.round((gb - 1) * eb + 2 * fb);
var mb = la(Xa)[1];
var nb = ma(Xa, "furos-aco", "LG01, LG02, LG03, LG10", "Folga dos furos nas chapas (Ø do furo = d + folga do fabricante)", "d + 1 mm nos furos dos pinos (Ø17 para Ø16, Ø13 para Ø12); Ø22 para M20 na placa", "fabricante");
function ob(rb, sb) {
var tb = na(rb, sb, { x0: -(ab / 2 + bb + 30), x1: ab / 2 + bb + 30, z0: -cb / 2 - 30, z1: cb / 2 + 30 }, [16, 16, 12, 12], [5, 10]);
tb.fundo(-ab / 2, -cb / 2, ab, cb); tb.mad(-ab / 2, -cb / 2, ab, cb, { horiz: true });
[-1, 1].forEach(function (ub) { var vb = ub < 0 ? -(ab / 2 + bb) : ab / 2; tb.fundo(vb, -cb / 2, bb, cb); tb.mad(vb, -cb / 2, bb, cb, { horiz: false }); });
[-1, 1].forEach(function (ub) { tb.vis(-(ab / 2 + bb) - 4, ub * ib - db / 2, ab + 2 * bb + 8, db, "MAD-LIG"); tb.vis(-(ab / 2 + bb) - 5, ub * ib - 18, 5, 36, "MAD-LIG"); tb.vis(ab / 2 + bb, ub * ib - 18, 5, 36, "MAD-LIG"); tb.eixoV(0, -cb / 2 - 6, cb / 2 + 6); });
tb.ch(-(ab / 2 + bb), -ab / 2, cb / 2, 5, String(Math.round(bb)), { semExt: true }); tb.ch(-ab / 2, ab / 2, cb / 2, 11, String(Math.round(ab)), { semExt: true }); tb.ch(ab / 2, ab / 2 + bb, cb / 2, 5, String(Math.round(bb)), { semExt: true });
tb.bal(-(ab / 2 + bb / 2), cb / 2 - 12, -9, 8, 1); tb.bal(0, ib, 0, -9, 2); tb.bal(ab / 2 + bb / 2, -ib, 9, 0, 3);
return tb;
}
function pb(rb, sb) {
var tb = -(lb + 40), ub = na(rb, sb, { x0: -cb / 2 - 40, x1: cb / 2 + 40, z0: tb, z1: 90 }, [16, 18, 12, 14], [5, 10]);
ub.fundo(-cb / 2, tb + 40, cb, lb); ub.mad(-cb / 2, tb + 40, cb, lb, { horiz: false });
var vb = []; for (var wb = 0; wb < gb; wb++) vb.push(-(fb + wb * eb));
ub.fundo(-cb / 2, 0, cb, 80); ub.mad(-cb / 2, 0, cb, 80, { horiz: true }); ub.quebra(-cb / 2 - 3, 80, cb + 6);
vb.forEach(function (xb) { [-1, 1].forEach(function (yb) { ub.pino(yb * ib, xb, db, true); }); });
ub.cv(0, -fb, -cb / 2, -6, String(fb), { semExt: true });
ub.ch(-ib, ib, 80, 6, String(2 * ib), { semExt: true });
ub.bal(-ib, vb[Math.min(2, gb - 1)], -14, 0, 3); ub.bal(0, 40, 0, 8, 2);
return ub;
}
var qb = [
"BA-01/TOPO (LG02): topo do pilar duplo em GARFO — a viga V (" + d.cm(ab / 1000) + " cm) passa ENTRE as duas peças do pilar (" + d.cm(bb / 1000) + "x" + d.cm(cb / 1000) + " cm, " + Xa.classe + "): o garfo natural trava a torção da V. Ligação madeira-madeira.",
"1 - " + Za.n + " parafusos passantes inox A4 Ø" + db + " AJUSTADOS (furo = Ø" + db + ", sem folga) atravessando peça-V-peça (" + hb + " colunas x " + gb + " linhas), com arruela 3d e porca (" + nb + ").",
"2 - parafusos de rosca total SFS WT-T 8,2 x 300 de reforço à tração normal na V: " + kb + " no total, metade de cada lado (Ft,90 da NBR 7190-1:2022, 7.1.1).",
"3 - V com h = " + jb + " mm sobre o pilar; a V apoia por contato no topo da face de fixação das peças; separador de EPDM entre madeira e aço.",
"Espaçamentos real | mínimo (mm): " + ra(mb) + ". Mínimo: " + z + ".",
ta(Za, "LG02", "Parafusos Ø" + db + " peça-V-peça (modo h: embutimento da V, NBR 7190-1:2022, 7.2, Tab. 19):"),
ta(Ya.reforcoV, "LG02-reforco", "Reforço à tração normal (F90):")
];
return { cod: "LG02", titulo: "TOPO: V ENTRE AS PEÇAS DO GARFO", layout: "T", fracW: 0.40, frac: [0.45, 0.22], vistas: [{ t: "PLANTA (corte na fileira de parafusos)", fn: ob }, { t: "ELEVAÇÃO DA PEÇA (VISTA DA FACE)", fn: pb }], notas: qb };
}
function Ka(Xa) { return Xa.res.secoes.P.forma === "duplo" ? Ja(Xa) : wa(Xa); }
var La = { LG01: ua, LG02: Ka, LG03: ya, LG03b: Ba, LG03c: Ca, LG06: Da, LG10a: Ea, LG10b: Fa, LG11: Ga, LG12: Ha, LG13: Ia };
function Ma(Xa, Ya, Za, _a) {
var $a = Xa.D, ab = $a.E.T, bb = la(Xa), cb = d.tituloVista($a, Ya, Za, "ESPAÇAMENTOS A1-A4 DOS PINOS (mm): REAL | MÍNIMO", null) + 1;
var db = [{ t: ["FIXADOR", "(Ø mm)"], al: "E" }, { t: "a1" }, { t: "a2" }, { t: "a3,t" }, { t: "a3,c" }, { t: "a4,t" }, { t: "a4,c" }, { t: "OK?" }];
var eb = bb.map(function (gb) {
var hb = ja(gb), ib = {}; hb.forEach(function (lb) { ib[lb.nome] = lb; });
function jb(lb) { var mb = ib[lb]; return mb ? { t: Math.round(mb.real) + " | " + d.br(mb.min, 0), cor: mb.ok ? null : M } : "-"; }
var kb = hb.every(function (lb) { return lb.ok; });
return [{ t: gb.nome + " (Ø" + gb.d + ")", al: "E" }, jb("a1"), jb("a2"), jb("a3,t"), jb("a3,c"), jb("a4,t"), jb("a4,c"), { t: kb ? "OK" : "NÃO ATENDE", cor: kb ? null : M, attr: ' data-espacos-ok="' + (kb ? 1 : 0) + '"' }];
});
var fb = $a.tabela(Ya, Za + cb, db, eb, { fs: ab.tabela * 0.9, hl: 5.2 });
return cb + fb.h;
}
var Na = { "06A": ["LG01", "LG02", "LG03", "LG03b"], "06B": ["LG03c", "LG06", "LG10a", "LG10b"], "06C": ["LG11", "LG12", "LG13", "QUADRO"] };
function Oa(Xa, Ya) {
var Za = Xa.D, _a = Xa.geo.area, $a = Za.E.T, ab = 6, bb = Na[Ya], cb = (_a.w - 4 - ab) / 2, db = (_a.h - 4 - ab) / 2, eb = [];
bb.forEach(function (ib, jb) {
var kb = _a.x + 2 + (jb % 2) * (cb + ab), lb = _a.y + 2 + Math.floor(jb / 2) * (db + ab);
if (ib === "QUADRO") {
var mb = Ma(Xa, kb + 2, lb + 1, cb - 4), nb = ma(Xa, "lamela", "E06", "", "");
var ob = ma(Xa, "wtt-eta", "LG03, LG06, LG11", "Mínimos a1–a4 dos parafusos de rosca total SFS WT-T 8,2 pelo ETA-12/0063 (texto não lido) e dos parafusos 5x50 da fita", "espaçamentos desenhados conferidos só pelo critério da EN 1995-1-1 para parafusos autoperfurantes (a1 >= 7d, a2 >= 5d); sem redução", "RT (ler o ETA)");
var pb = Za.textos(kb + 2, lb + mb + 4, [
"Real = o desenhado nas vistas desta folha (o do cálculo); mínimo = " + z + ". Nenhum espaçamento é reduzido em obra.",
"Parafusos de rosca total (WT-T 8,2) e parafusos 5x50 da fita: mínimos pelo ETA do fabricante (" + ob + ").",
"Lamelas desenhadas por linhas (padrão engenharada: sem anel de crescimento); lamela de " + oa + " mm é ilustrativa (" + nb + ").",
"Chapas de aço em corte: contorno 0,50 e hachura a 45 gr; pinos e parafusos 0,35 com eixo em traço-ponto; aço visto (sem corte) só em contorno.",
"Furos e soldas das chapas: Ø do furo = d + 1 mm e filete a = 6 mm adotados; a solda chapa-placa da base é a do cálculo (ver o quadro de pontos a confirmar, ao lado).",
"As folhas E06A, E06B e E06C trazem cada ligação com no mínimo duas vistas, a peça de aço isolada e cotada e a nota técnica ao lado."
], $a.nota, { wmax: cb - 6 });
Xa.pc.pos = { x: kb + 2, y: lb + mb + 4 + pb + 4, w: cb - 4, yb: lb + db - 2, rotulo: Xa.rotulo };
return;
}
if (!La[ib]) return;
eb = eb.concat(sa(Xa, kb, lb, cb, db, La[ib](Xa)));
});
var fb = _a.y + 2 + db + ab / 2; Za.linha(_a.x + 2, fb, _a.x + _a.w - 2, fb, "MAD-COTA");
var gb = _a.x + 2 + cb + ab / 2; Za.linha(gb, _a.y + 2, gb, _a.y + _a.h - 2, "MAD-COTA");
var hb = []; eb.sort(function (ib, jb) { return ib - jb; }).forEach(function (ib) { if (hb.indexOf(ib) < 0) hb.push(ib); });
return { escala: hb.length ? hb.map(function (ib) { return "1:" + ib; }).join(" e ") : "1:5 e 1:10" };
}
function Pa(Xa) {
var Ya = Xa.pc.pos; if (!Ya || !Xa.pc.length) return;
var Za = Xa.D, _a = Za.E.T, $a = d.tituloVista(Za, Ya.x, Ya.y, "PONTOS A CONFIRMAR (RT): valor adotado no desenho e quem decide", null) + 1, ab = Ya.y + $a, bb = Ya.yb - ab, cb = Ya.w, db = 9;
var eb = Xa.pc.map(function (gb) {
return { t: "PC-" + gb.n + "  (" + (gb.onde || "-") + ")  " + gb.texto + ". " + (gb.adotado ? "Adotado: " + gb.adotado + "." : "Sem valor adotado: decisão da RT/fornecedor.") + " Confirma: " + gb.quem + ".", attr: ' data-pc="' + gb.n + '"' };
});
var fb = false;
[_a.nota, _a.minimo].forEach(function (gb) {
if (fb) return;
[1, 2].forEach(function (hb) {
if (fb) return;
var ib = (cb - (hb - 1) * 5) / hb, jb = [[]], kb = 0, lb = true;
eb.forEach(function (mb) {
var nb = Za.alturaTextos([mb], gb, ib, db);
if (kb + nb > bb) { if (jb.length >= hb) { lb = false; return; } jb.push([]); kb = 0; }
jb[jb.length - 1].push(mb); kb += nb;
});
if (!lb) return;
jb.forEach(function (mb, nb) { Za.textos(Ya.x + nb * (ib + 5), ab, mb, gb, { wmax: ib, recuo: db }); });
fb = true;
});
});
if (!fb) Xa.avisos.push("Folha " + Ya.rotulo + ": o quadro de pontos a confirmar não cabe na célula (" + Xa.pc.length + " pontos).");
}
function Qa(Xa) {
var Ya = Xa.res.ligacoes, Za = [], _a = Xa.d.fonteTodos;
function $a(nb) { var ob = _a.filter(function (pb) { return pb.id === nb; })[0]; return ob ? ob.qtd : null; }
var ab = {}; Xa.d.pilares.forEach(function (nb) { var ob = /^P([0-9]+)/.exec(nb.id); if (ob) ab[ob[1]] = 1; });
var bb = Object.keys(ab).length || Xa.d.pilares.length, cb = Xa.res.secoes.P;
var db = Ya.placaBase.dimensoes_mm, eb = Ya.placaBase.espessura_mm, fb = Ya.placaBase.solda || {};
Za.push({ ferr: "Placa de base " + db[0] + "x" + db[1] + "x" + eb + " mm, aço A36 galv. a fogo" + (fb.tipo === "penetracao-total" ? " (solda chapa-placa de penetração total)" : ""), cod: "-", fab: "-", eta: "-", mat: "ASTM A36 galv. fogo (NBR 6323)", qtd: bb, kg: bb * db[0] / 1000 * db[1] / 1000 * eb / 1000 * 7850, est: true, lig: "LG01", pend: true });
var gb = Math.round(((Ya.base && Ya.base.d) || 0.016) * 1000), hb = cb && cb.forma === "duplo", ib = (Ya.base && Ya.base.n) || 0, jb = (Ya.topo && Ya.topo.n) || 0, kb = (Ya.topoV && Ya.topoV.n) || 0;
if (!hb) {
Za.push({ ferr: "Chapa em cruz t = 16 mm (" + (Ya.base.chapa ? Ya.base.chapa.largura_mm : 193) + " x " + Math.round(Ya.base.comprimento * 1000 + za) + " mm: " + Math.round(Ya.base.comprimento * 1000) + " embutidos + " + za + " de folga)", cod: "-", fab: "-", eta: "-", mat: "ASTM A36 galv. fogo", qtd: 2 * bb, kg: 2 * bb * 0.016 * (Ya.base.chapa ? Ya.base.chapa.largura_mm : 193) / 1000 * (Ya.base.comprimento + za / 1000) * 7850, est: true, lig: "LG01", pend: true });
Za.push({ ferr: "Pino liso inox Ø" + gb + " (base)", cod: "-", fab: "-", eta: "-", mat: "inox A4-70", qtd: 2 * ib * bb, kg: 2 * ib * bb * Math.PI * gb * gb / 4 * 280 * 7.9e-6 / 1, est: true, lig: "LG01", pend: true });
} else {
Za.push({ ferr: "Chapas externas t = 12 mm do garfo (4 por pilar, " + Math.round((Ya.base.comprimento + 0.10) * 1000) + " mm de comprimento)", cod: "-", fab: "-", eta: "-", mat: "ASTM A36 galv. fogo", qtd: 4 * bb, kg: 4 * bb * (cb.h || 0) * (Ya.base.comprimento + 0.10) * 0.012 * 7850, est: true, lig: "LG01", pend: true });
Za.push({ ferr: "Parafuso passante inox ajustado Ø" + gb + " (base do garfo)", cod: "-", fab: "-", eta: "-", mat: "inox A4-70", qtd: 2 * ib * bb, kg: null, est: false, lig: "LG01", pend: true });
}
Za.push({ ferr: "Chumbador químico M20 A4-70", cod: "-", fab: "-", eta: "pela fundação", mat: "inox A4-70", qtd: Ya.placaBase.chumbadores.total * bb, kg: null, est: false, lig: "LG01", pend: true });
if (!hb) Za.push({ ferr: "Chapa em T 16 mm com forquilha", cod: "-", fab: "-", eta: "-", mat: "ASTM A36 galv. fogo", qtd: bb, kg: null, est: false, lig: "LG02", pend: true });
Za.push({ ferr: (hb ? "Parafuso passante inox Ø16 (topo: " + jb + " na ligação da V)" : "Pino inox Ø16 (topo: " + jb + " no pilar + " + kb + " na V)"), cod: "-", fab: "-", eta: "-", mat: "inox A4-70", qtd: (jb + kb) * bb, kg: null, est: false, lig: "LG02", pend: true });
Za.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 300 (terça-V)", cod: "WT-T-8,2x300", fab: "SFS", eta: "ETA-12/0063", mat: "aço c/ revestimento p/ classe de serviço", qtd: $a("WT-TV"), kg: null, est: false, lig: "LG06", pend: false });
Za.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 300 (reforço Ft,90)", cod: "WT-T-8,2x300", fab: "SFS", eta: "ETA-12/0063", mat: "idem", qtd: $a("WT-RV"), kg: null, est: false, lig: "LG11", pend: false });
Za.push({ ferr: "Parafuso rosca total SFS WT-T 8,2 x 190 (bloqueador, escora, pendural)", cod: "WT-T-8,2x190", fab: "SFS", eta: "ETA-12/0063", mat: "idem", qtd: $a("WT-190"), kg: null, est: false, lig: "LG03", pend: false });
Za.push({ ferr: "Ligação de escora: 2 chapas inox 4 mm + " + Ya.escora.parafusosPorPonta + " parafusos Ø16 por ponta", cod: "-", fab: "-", eta: "-", mat: "inox AISI 316 (A4)", qtd: $a("ESC-LIG"), kg: null, est: false, lig: "LG10", pend: true, un: "cj" });
Za.push({ ferr: "Ligação da verga: chapa em T inox 8 mm, " + Ya.verga.pinos.n + " pinos Ø12 + " + Ya.verga.parafusosNaV + " parafusos Ø16", cod: "-", fab: "-", eta: "-", mat: "inox AISI 316 (A4)", qtd: $a("LIG-VG"), kg: null, est: false, lig: "LG03", pend: true, un: "cj" });
var lb = _a.filter(function (nb) { return /^FX\d/.test(nb.id); }), mb = 0; lb.forEach(function (nb) { mb += (nb.comprimento_m || 0) * (nb.qtd || 1); });
Za.push({ ferr: "Fita metálica perfurada 60 x 2,0 mm em X (" + lb.length + " trechos) + " + Ya.fita.parafusosPorPonta + " parafusos 5x50/ponta + tensor", cod: "-", fab: "-", eta: "-", mat: "ASTM A36 galv. fogo (ou inox)", qtd: t(mb * 100) / 100, kg: mb * 0.06 * 0.002 * 7850, est: true, lig: "LG10", pend: true, un: "m" });
Za.push({ ferr: "Apoio do deck: chapa inox 316 em U (espessura e comprimento do cálculo R60) + 2 parafusos passantes Ø12 + 2 chumbadores M12 + calço de neoprene", cod: "-", fab: "-", eta: "-", mat: "inox AISI 316 (A4)", qtd: $a("DS-APOIO") + $a("DI-APOIO"), kg: null, est: false, lig: "LG12", pend: true, un: "un" });
return Za;
}
function Ra(Xa) {
var Ya = Xa.D, Za = Xa.d, _a = Xa.geo.area, $a = Ya.E.T, ab = Za.marcas.tab;
var bb = d.tituloVista(Ya, _a.x + 4, _a.y + 2, "TABELA DE PEÇAS POR POSIÇÃO", "SEM ESCALA - uma linha por marca; volumes da fonte, sem perdas") + 2;
var cb = [{ t: "MARCA" }, { t: "QTD" }, { t: ["CLASSE", "(GL/LVL)"] }, { t: ["b x h", "(cm)  |  h1>h2"] }, { t: ["L", "(cm)"] }, { t: ["VOLUME", "UNIT. (m3)"] }, { t: ["VOLUME", "TOTAL (m3)"] }, { t: ["TRATAMENTO", "(NBR 16143)"] }, { t: "ACABAMENTO" }, { t: "OBS.", al: "E" }];
var db = 0, eb = 0, fb = ab.map(function (xb) {
db += xb.volTot; eb += xb.qtd;
var yb = xb.trat ? xb.trat : { t: "a definir (" + ma(Xa, "tratamento", "E10", "Tratamento (NBR 16143) e acabamento de cada marca: a ficha das peças não os define", "", "RT") + ")", attr: ' data-pend="tratamento-' + xb.marca + '"' };
var zb = xb.perfil ? (Xa.res.contraflechaV && Xa.res.contraflechaV.aplicada ? "perfil poligonal (E04); CF " + Xa.res.contraflechaV.max_mm + " mm na ponta" : "perfil poligonal (E04); volume pela área") : (xb.prefixo === "DP" ? "faixa de 10 cm (corte pelo terreno)" : "");
return [{ t: xb.marca, attr: ' data-tab-marca="' + xb.marca + '"' }, { t: String(xb.qtd), attr: ' data-tab-qtd="' + xb.marca + '|' + xb.qtd + '"' }, xb.classe, xb.h1h2 ? xb.sec.replace(" x var.", "") + " | " + d.br(xb.h1h2[0] * 100, 1) + ">" + d.br(xb.h1h2[1] * 100, 1) : xb.sec, String(xb.Lcm),
d.br(xb.volUnit, 4), { t: d.br(xb.volTot, 3), attr: ' data-tab-vol="' + xb.marca + '|' + Math.round(xb.volTot * 1e6) / 1e6 + '"' }, yb, { t: "a definir (" + ma(Xa, "tratamento", "E10", "", "") + ")" }, zb];
});
var gb = {}; ab.forEach(function (xb) { var yb = xb.classe; (gb[yb] = gb[yb] || { q: 0, v: 0 }); gb[yb].q += xb.qtd; gb[yb].v += xb.volTot; });
var hb = fb.slice(); Object.keys(gb).sort().forEach(function (xb) { hb.push({ total: [{ t: "TOTAL " + xb }, String(gb[xb].q), "", "", "", "", { t: d.br(gb[xb].v, 3), attr: ' data-tab-classe="' + xb + '|' + Math.round(gb[xb].v * 1e6) / 1e6 + '"' }, "", "", ""] }); });
hb.push({ total: [{ t: "TOTAL GERAL (MLC)" }, { t: String(eb), attr: ' data-tab-total-qtd="' + eb + '"' }, "", "", "", "", { t: d.br(db, 3), attr: ' data-tab-total-vol="' + Math.round(db * 1e6) / 1e6 + '"' }, "", "", ""] });
var ib = 2, jb = 8, kb = Math.ceil(hb.length / ib), lb = _a.y + _a.h - 4 - (_a.y + 2 + bb) - 40;
var mb = Math.max(4.0, Math.min(5.0, lb / (kb + 2))), nb = _a.x + 4, ob = _a.y + 2 + bb, pb = Ya.larguras(cb, hb, { fs: $a.tabela * 0.92 }), qb = pb.reduce(function (xb, yb) { return xb + yb; }, 0);
if (qb * ib + jb > _a.w - 4) { ib = 1; kb = hb.length; mb = Math.max(3.6, Math.min(5.0, lb / (kb + 2))); }
var rb = 0;
for (var sb = 0; sb < hb.length; sb += kb) {
var tb = Ya.tabela(nb, ob, cb.map(function (xb, yb) { return { t: xb.t, w: pb[yb], al: xb.al }; }), hb.slice(sb, sb + kb), { fs: $a.tabela * 0.92, hl: mb });
rb = Math.max(rb, tb.h); nb += qb + jb;
}
if (ob + rb > _a.y + _a.h) Xa.avisos.push("Folha E10: a tabela passa do pé da folha.");
var ub = Za.fonteTodos.filter(function (xb) { return !xb.secao && !/^(WT-|ESC-LIG|LIG-|DS-APOIO|FX)/.test(xb.id) && !/^Ligações/.test(xb.grupo); });
var vb = ob + rb + 6;
var wb = ub.map(function (xb) { return [xb.id, xb.descricao.slice(0, 70), { t: d.br(xb.qtd, 2), attr: ' data-sem-geo="' + xb.id + '"' }, xb.unidade]; });
d.tituloVista(Ya, _a.x + 4, vb, "ITENS SEM GEOMETRIA (ÁREA/METRAGEM) - ver orçamento", null);
Ya.tabela(_a.x + 4, vb + 9, [{ t: "ID" }, { t: "DESCRIÇÃO", al: "E" }, { t: "QTD" }, { t: "UN." }], wb, { fs: $a.tabela * 0.86, hl: 3.9 });
return { escala: "SEM ESCALA" };
}
function Sa(Xa) {
var Ya = Xa.D, Za = Xa.geo.area, _a = Ya.E.T, $a = Qa(Xa);
var ab = d.tituloVista(Ya, Za.x + 4, Za.y + 2, "TABELA DE FERRAGENS E CONECTORES", "SEM ESCALA - * kg estimado (Ø x L x 7.850 kg/m3 ou volume da chapa); a definir = sem código do fabricante/ETA (quadro de pontos a confirmar, E06C)") + 2;
var bb = [{ t: "ITEM" }, { t: "FERRAGEM", al: "E" }, { t: ["CÓDIGO DO", "FABRICANTE"] }, { t: "FABRICANTE" }, { t: "ETA / FICHA" }, { t: ["MATERIAL /", "ACABAMENTO"], al: "E" }, { t: "QTD" }, { t: "UN." }, { t: "kg" }, { t: "LIGAÇÃO" }];
var cb = 0, db = $a.map(function (fb, gb) {
cb += fb.kg || 0;
var hb = fb.cod === "-";
return [String(gb + 1), { t: fb.ferr, al: "E" }, hb ? { t: "a definir (" + ma(Xa, "ferragem-codigo", "E11", "Código do fabricante e ETA dos pinos, chapas, placa de base e chumbadores: vêm do dimensionamento (ligações), não de catálogo", "", "RT/fabricante") + ")", attr: ' data-pend="ferragem-' + (gb + 1) + '"' } : fb.cod, hb ? { t: "-" } : fb.fab, hb ? { t: "a definir" } : fb.eta,
{ t: fb.mat, al: "E" }, { t: fb.qtd == null ? "-" : d.br(fb.qtd, fb.un === "m" ? 2 : 0), attr: ' data-ferr-qtd="' + (gb + 1) + '|' + fb.qtd + '"' }, fb.un || "un", fb.kg ? d.br(fb.kg, 1) + (fb.est ? " *" : "") : "-", fb.lig];
});
db.push({ total: ["", { t: "TOTAL kg (itens com massa)" }, "", "", "", "", "", "", { t: d.br(cb, 1) }, ""] });
var eb = Ya.tabela(Za.x + 4, Za.y + 2 + ab, bb, db, { fs: _a.tabela, hl: 5.6 });
Ya.textos(Za.x + 4, Za.y + 2 + ab + eb.h + 6, [
"Quantidade escrita uma vez por ligação e totalizada aqui. Conector de catálogo (SFS WT-T): conferir o relatório de avaliação ETA-12/0063, não a folha de venda.",
"Alumínio nunca em contato com aço (galvânica); eletrolítico NÃO em área externa.",
"Itens 'a definir': pinos, chapas, placa e chumbadores vêm do dimensionamento (ligações), não de catálogo; o código do fabricante e a ETA entram no quadro 'Pontos a confirmar' (folha E06C)."
], _a.nota * 0.95, { wmax: Za.w - 10 });
return { escala: "SEM ESCALA" };
}
function Ta(Xa) {
var Ya = Xa.res, Za = Xa.rev, _a = Xa.classe;
var $a = ["E01 - Locação, bases e reações", "E02 - Decks (piso)", "E03 - Planta de cobertura", "E04 - Pórticos: elevações e cortes", "E05 - Cortes gerais: NÃO SE APLICA (cobertos em E03/E04)", "E06A/B/C - Detalhes das ligações; pontos a confirmar (E06C)",
"E07 - Contraventamento", "E08 - Oficina: por conta do fabricante a partir do IFC (nota)", "E09 - Painéis CLT: NÃO SE APLICA", "E10 - Tabela de peças", "E11 - Tabela de ferragens", "E12 - Manual de montagem: caderno A3 separado"];
var ab = [
"Cotas e seções de madeira em centímetros; ferragem e chapa em milímetros; níveis em metros. Não medir no desenho.",
"Marca da peça: {marca} - {classe} - {b}x{h} x {L} (cm), igual em todas as folhas, na tabela e no IFC.",
"MLC: classe " + _a + " (EN 14080), nunca inferior à do memorial; certificado do lote na entrega. Lamela máx. 45 mm (ficha); umidade de entrega 12 % +/- 2 %.",
"Tratamento NBR 16143 e acabamento: conforme tabela E10; peça sem definição fica 'a definir' no quadro de pontos a confirmar. Proteção de topo em toda peça exposta.",
"Ferragem inox A4 ou galvanizada a fogo em área externa/litorânea; alumínio não toca o aço. Mínimo de 2 fixadores onde o fixador é o caminho principal da carga.",
"Espaçamentos a1-a4 cotados são os do cálculo (mínimo EN 1995-1-1 ao lado); não reduzir em obra. Madeira nunca em contato com o concreto.",
"Tolerâncias EN 14080: largura +/- 2 mm; h <= 400 mm: +4/-2 mm; h > 400 mm: +1 %/-0,5 %; empenamento 4 mm em 2 m.",
"Desenho de oficina por conta do fabricante a partir do IFC/BTLx, com aprovação da RT antes da fabricação (TFEC 061719).",
"VERMELHO = o que impede emitir (ligação que não atende, achado aberto da auditoria): não fabricar nem comprar o item antes de resolver. Os pontos a confirmar e os valores adotados ficam em preto, no quadro da folha E06C.",
"Projeto executivo - revisão " + Za + "."
];
var bb = [];
if (Ya.semSolucao) bb.push({ t: "O dimensionamento não encontrou solução: projeto NÃO EMITIDO para execução.", cor: M });
if (Ya.ligacoes && Ya.ligacoes.ok === false) bb.push({ t: "Há ligação que NÃO ATENDE: ver folha E06.", cor: M });
if (!Ya.deck && l(Ya.fonte && Ya.fonte.pecas).some(function (db) { return /^D[SI]-/.test(db.id); })) bb.push({ t: "Deck e guarda-corpo sem verificação de resistência neste cálculo: ver o quadro 'Pontos a confirmar' (folha E06C).", cor: M });
l(Ya.auditoria && Ya.auditoria.achados).slice(0, 3).forEach(function (db) { bb.push({ t: "Auditoria: " + db.mensagem.slice(0, 110), cor: M }); });
var cb = [];
if (Xa.op && Xa.op.preliminar) cb.push({ titulo: "PRELIMINAR — NÃO ATENDE", cor: M, itens: [{ t: "Estrutura que NÃO atende: documento PRELIMINAR, não serve para compra, fabricação nem execução.", cor: M }] });
if (bb.length) cb.push({ titulo: "NÃO EMITIR PARA EXECUÇÃO", cor: M, itens: bb });
cb.push({ titulo: "LISTA DE DESENHOS", itens: $a }, { titulo: "NOTAS GERAIS", numerar: true, itens: ab },
{ titulo: "NORMAS", itens: ["NBR 7190-1:2022; NBR 7190:1997 Anexo A (desenho)", "EN 14080; EN 1995-1-1", "NBR 6123:2023/1988, 6120:2019, 8681:2003", "NBR 16143 (preservação)"] });
return cb;
}
var Ua = [["E01", "locacao", ba], ["E02", "decks", ha], ["E03", "cobertura", fa], ["E04", "porticos", ia], ["E06", "ligacoes-a", function (Xa) { return Oa(Xa, "06A"); }, "06A"],
["E06", "ligacoes-b", function (Xa) { return Oa(Xa, "06B"); }, "06B"], ["E06", "ligacoes-c", function (Xa) { return Oa(Xa, "06C"); }, "06C"], ["E07", "contraventamento", ga], ["E10", "pecas", Ra], ["E11", "ferragens", Sa]];
function Va(Xa, Ya) {
Ya = Ya || {};
var Za = [];
if (!c || !d) return { ok: false, folhas: [], avisos: ["js/madpranchas.js não carregou."] };
var _a = e();
if (!_a || !_a.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
if (!Xa || !Xa.fonte || !l(Xa.fonte.pecas).length || !Xa.ligacoes || !Xa.secoes) return { ok: false, folhas: [], avisos: ["Resultado do cálculo sem fonte de peças/ligações: não há pranchas."] };
var $a = d.estilo(Ya.padrao);
Object.keys(f.base).forEach(function (rb) { var sb = $a.camadas[f.base[rb]]; $a.camadas[rb] = { mm: sb.mm, dash: sb.dash, cor: sb.cor }; });
var ab = _a.FORMATOS[Ya.formato] ? Ya.formato : "A1", bb = _a.geometria(ab, "paisagem", "RA");
var cb = m(Ya.codigo).trim() || "EST-MAD-ENG", db = (m(Ya.revisao).trim() || "R00").toUpperCase(), eb = m(Ya.data).trim() || w();
var fb = m(Ya.classe) || (function () { var rb = l(Xa.fonte.pecas).filter(function (sb) { return /GL\d/.test(sb.material || ""); })[0]; return rb ? E(rb.material) : "GL24h"; })();
var gb = { res: Xa, E: $a, geo: bb, op: Ya, rev: db, avisos: Za, classe: fb, pc: [], cels: [] };
gb.d = _(Xa, Ya); gb.pend = gb.d.pend;
var hb = [];
Ua.forEach(function (rb, sb) {
var tb = new d.Desenho($a, Ya.depurar ? [] : null), ub = {}, vb = {};
Object.keys(gb).forEach(function (xb) { ub[xb] = gb[xb]; }); ub.D = tb; ub.rotulo = rb[3] || rb[0].slice(1);
var wb = f.folhas[rb[0]] + (rb[3] ? " (" + (rb[3] === "06A" ? 1 : rb[3] === "06B" ? 2 : 3) + "/3)" : "");
try { vb = rb[2](ub) || {}; } catch (xb) { Za.push("Folha " + rb[0] + ": " + (xb && xb.message ? xb.message : String(xb)) + (xb && xb.stack ? " @ " + String(xb.stack).split("\n")[1] : "")); tb.texto(bb.area.x + 10, bb.area.y + 20, "ERRO AO DESENHAR ESTA FOLHA - ver avisos", $a.T.titulo, { cor: M }); }
hb.push({ def: rb, D: tb, escala: vb.escala || "INDICADA", rotulo: ub.rotulo, titulo: wb });
});
var ib = hb.filter(function (rb) { return rb.def[3] === "06C"; })[0];
if (ib) { var jb = {}; Object.keys(gb).forEach(function (rb) { jb[rb] = gb[rb]; }); jb.D = ib.D; jb.rotulo = "06C"; try { Pa(jb); } catch (rb) { Za.push("Quadro de pontos a confirmar: " + (rb && rb.message ? rb.message : String(rb))); } }
var kb = Ya.empresa, lb = kb && typeof kb === "object" ? kb : null, mb = db.replace(/^R/i, "") || "00";
var nb = _a.normalizar({ id: "madengpranchas", nome: "Estrutura de madeira engenharada - projeto executivo", formato: ab, orientacao: "paisagem", origem: "madeira",
carimbo: { modelo: "RA", empresa: lb ? "" : m(kb), responsavel: m(Ya.responsavel), registro: m(Ya.registro), titulo: m(Ya.tituloProfissional), obra: m((Ya.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + (Ya.obra || "")), proprietario: m(Ya.proprietario),
contratante: m(Ya.contratante), local: m(Ya.local), codigo: cb, data: eb, revisoes: [[mb, m(Ya.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO EXECUTIVO", eb]] },
folhas: hb.map(function (rb, sb) { return { id: rb.def[1], n: sb + 1, conteudo: rb.titulo, escala: rb.escala, numero: cb + " " + db }; }) });
var ob = Ta(gb);
var pb = {}; Object.keys(c.PADRAO_MAD.camadas).forEach(function (rb) { pb[rb] = c.PADRAO_MAD.camadas[rb]; }); Object.keys(f.layers).forEach(function (rb) { pb[rb] = f.layers[rb]; });
var qb = hb.map(function (rb, sb) {
var tb = rb.D, ub = nb.folhas[sb], vb = bb.papel.w, wb = bb.papel.h, xb = bb.moldura, yb = new d.Desenho($a, null);
yb.ret(xb.x, xb.y, xb.w, xb.h, "MAD-MOLDURA");
if (!d.colunaNotas(yb, bb, ob) && sb === 0) Za.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
var zb = rb.rotulo + "/12";
d.carimbo(yb, nb, ub, bb, lb, Ya.logo || null, zb);
var Ab = cb + "-E" + rb.rotulo;
var Bb = '<svg xmlns="http://www.w3.org/2000/svg" width="' + d.n(vb) + 'mm" height="' + d.n(wb) + 'mm" viewBox="0 0 ' + d.n(vb) + " " + d.n(wb) + '" font-family="' + d.FONTE + '" data-folha="' + rb.def[1] + '" data-numero="' + d.esc(Ab) + '">' +
"<title>" + d.esc(Ab + " - " + rb.titulo + " - " + db) + "</title>" + '<rect x="0" y="0" width="' + d.n(vb) + '" height="' + d.n(wb) + '" fill="#fff"/>' + '<g data-corpo="1">' + tb.svg() + "</g>" + yb.svg() + '<text x="' + d.n(vb / 2) + '" y="7" font-size="3" text-anchor="middle" fill="#c00000" data-faixa="1">' + d.esc((Ya.preliminar ? "PRELIMINAR — NÃO ATENDE — " : "") + g) + "</text></svg>";
var Cb = { id: rb.def[1], rotulo: rb.rotulo, numero: Ab, titulo: rb.titulo, formato: ab, escala: rb.escala, svg: Bb, rotuloCarimbo: zb };
Cb.dxf = { familia: "madeira", pr: nb, folha: ub, geo: bb, empresa: lb, rotulo: zb, logo: !!Ya.logo, padrao: Ya.padrao || null, camadas: pb, tituloH: $a.T.titulo, codigo: cb };
if (Ya.depurar) Cb.caixasTexto = tb.caixas;
return Cb;
});
qb.forEach(function (rb) { if (/NaN|undefined/.test(rb.svg)) Za.push("Folha " + rb.numero + ": há valor inválido (NaN/undefined) no desenho."); });
return { ok: true, folhas: qb, avisos: Za, tabela: gb.d.marcas.tab, ferragens: Qa(gb), reacoes: gb.d.reac.linhas, marcas: gb.d.marcas.porId, desenhaveis: gb.d.pcs, celulas: gb.cels, pontos: gb.pc };
}
var Wa = { FAIXA: g, PADRAO_ENG: f, gerar: Va, desenhaveis: G, marcar: I, ferragens: function (Xa) { return Qa({ res: Xa, d: _(Xa, {}) }); }, espacos: ja, gruposPinos: function (Xa) { return la({ res: Xa, d: _(Xa, {}) }); }, bordas: y, prefixoDe: D,
_p: { I: d, PR: e, PADRAO_ENG: f, FAIXA: g, VERMELHO: M, PRETO: L, LAM: oa, FOLGA_PE: za, FONTE_MIN: z, MP: c, num: k, arr: l, txt: m, mm: s, mmt: qa, r1: t, r2: u, dois: v, hoje: w, pct: x, sub: n, dot: o, mult: p, unit: r,
desenhaveis: G, marcar: I, classeDe: E, tratDe: F, secTxt: H, planoXY: N, planoXZ: P, planoYZ: O, desenharLista: R, rotular: S, limites: T, caixaPontos: U,
eixosEmPlanta: W, lamelas: X, chapa: Y, pinoVista: Z, legenda: da, tabMarcas: ea, plantaPecas: ca, tipoChamada: A, baseElevacao: $, basePlanta: aa,
vista: na, celulaDet: sa, ponto: ma, etaLinha: ta, espacos: ja, linhaEspacos: ka, esp2: ra, quadroPontos: Pa, nv: pa, lg01: ua, ladoPilar: h, aBase: i, chapaLarg: j, ferragensT1: Qa, folhaE10: Ra, hh: J } };
a.MadEngPranchas = Wa;
if (typeof module !== "undefined" && module.exports) module.exports = Wa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
