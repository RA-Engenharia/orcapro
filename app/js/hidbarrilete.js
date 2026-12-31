/*RA:8f610f05c6ba12e514628d25c5507f16:1c457b70442eb5028ac9fb3a6f622b05*/
(function (a) {
"use strict";
function b(_a, $a) { if (a[_a]) return a[_a]; if (typeof require === "function") { try { return require($a); } catch (ab) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidKit", "./hidkit.js"); }
function e() { return b("HidRota", "./hidrota.js"); }
function f() { return b("HidGeo", "./biminstgeo.js"); }
var g = {};
function h(_a) {
if (Object.prototype.hasOwnProperty.call(g, _a)) return g[_a];
var $a = f(), ab = null;
try { var bb = $a && $a.facesNo ? $a.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: _a, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: _a }, { d: [0, -1, 0], chega: false, dn: _a }]) : null; if (bb && typeof bb[0] === "number" && typeof bb[1] === "number" && isFinite(bb[0]) && isFinite(bb[1]) && bb[0] > 0 && bb[1] > 0) ab = Math.max(bb[0], bb[1]); } catch (cb) { ab = null; }
g[_a] = ab; return ab;
}
function i() { return b("HidNormas", "./hidnormas.js"); }
function j() { return b("HidAF", "./hidaf.js"); }
function k() { return b("HidPrograma", "./hidprograma.js"); }
function l() { return b("HidPecas", "./hidpecas.js"); }
function m() { return b("HidHidraulica", "./hidhidraulica.js"); }
function n() { return b("HidFamilias", "./hidfamilias.js"); }
function o() { return b("HidCatalogo", "./hidcatalogo.js"); }
function p() { return b("BimInstColocar", "./biminstcolocar.js"); }
function q(_a) { var $a = b("HidLouca", "./hidlouca.js"); return $a && $a.cotaFuro ? $a.cotaFuro(_a) : 0.03; }
function r() { return b("BimEdit", "./bimedit.js"); }
function s() { return b("HidBaseApoio", "./hidbaseapoio.js"); }
function t() { return b("HidPressaoCores", "./hidpressaocores.js"); }
var u = "Cota_max_fundo";
function v(_a) { return Array.isArray(_a) ? _a : []; }
function w(_a, $a) { if (_a === null || _a === undefined || _a === "") return $a; var ab = Number(_a); return isFinite(ab) ? ab : $a; }
function x(_a) { return _a == null ? "" : String(_a); }
var y = 10000;
function z(_a) { return Math.round(_a * y) / y; }
function A(_a) { return (Math.round(w(_a, 0) * 100) / 100).toFixed(2).replace(".", ","); }
var B = 1e-6;
var C = 0.001;
var D = 0.01, E = 0.03;
var F = 0.05;
var G = 0.25;
var H = 0.001;
function I(_a) { return w(_a, 0) / 1000 / 2; }
function J(_a, $a) { var ab = _a.x - $a.x, bb = _a.z - $a.z; return Math.sqrt(ab * ab + bb * bb); }
function K(_a, $a) { var ab = _a.x - $a.x, bb = _a.y - $a.y, cb = _a.z - $a.z; return Math.sqrt(ab * ab + bb * bb + cb * cb); }
function L(_a, $a, ab) { return { x: z(_a), y: z($a), z: z(ab) }; }
function M(_a, $a, ab, bb) {
var cb = $a.x - _a.x, db = $a.y - _a.y, eb = $a.z - _a.z, fb = bb.x - ab.x, gb = bb.y - ab.y, hb = bb.z - ab.z, ib = Math.sqrt((cb * cb + db * db + eb * eb) * (fb * fb + gb * gb + hb * hb));
return ib > B && Math.abs(cb * fb + db * gb + eb * hb) / ib > 0.99;
}
function N(_a, $a, ab, bb) { var cb = e(); return cb && cb._int && cb._int.segSeg3 ? cb._int.segSeg3(_a, $a, ab, bb) : Infinity; }
var O = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };
var P = {
declividade: 0.005,
faixaCruzamento: 0.60,
tocoMin: 0.30,
voltasCota: 5,
passoPasse: 0.10,
passeMin: 0.05,
deslocaMax: 2.00,
passeLivre: 0.05,
passeMax: 4,
passeEnchimento: false,
tocoSaida: 0.30,
ventAcima: 0.15,
saidaLivre: 0.30,
quedaLivre: 0.15,
tocoEntradaObliquo: 0.30,
tocoEntrada: 0.20,
descidaEntrada: 0.40,
folgaCorpo: 0.15,
dnMinExtravasor: 50,
folgaTelhado: 0.05,
margemPouso: 0.30,
afastaL: 0.7,
alcanceDescarga: 8,
passoDescarga: 0.1,
dnMinBarrilete: 50,
dnMinColuna: 50,
nivelGrupo: 0.30,
raioGrupo: 6,
passoSubir: 0.05,
margemSubir: 0.05,
iteracoesOferta: 3,
entreforroSobe: [0.15, 0.10, 0.05, 0],
descidaMin: 0.05,
zDesvios: [2, 4, 6, 8]
};
var Q = [-Math.PI / 2, Math.PI / 2, -Math.PI / 3, Math.PI / 3, -2 * Math.PI / 3, 2 * Math.PI / 3];
function R(_a, $a) {
return _a.map(function (ab) { return { a: L(ab.x, ab.y, ab.z), b: L(ab.x, Math.max(ab.y, Math.min($a.S.y - 0.10, ab.y + 0.60)), ab.z), r: I(ab.dnCol || ab.dn), sistema: "agua_fria", id: "coluna · " + ab.trecho, alheio: true }; });
}
var S = 0.03;
var T = 0.005;
var U = 5;
var V = 0.25, W = 1;
function X(_a, $a) {
var ab = {}; Object.keys(_a).forEach(function (gb) { ab[gb] = _a[gb]; });
var bb = _a.S.x - _a.c.x, cb = _a.S.z - _a.c.z, db = Math.cos($a), eb = Math.sin($a), fb = {};
Object.keys(_a.S).forEach(function (gb) { fb[gb] = _a.S[gb]; });
fb.x = z(_a.c.x + bb * db + cb * eb); fb.z = z(_a.c.z - bb * eb + cb * db); fb.cid = "saida2";
ab.S = fb;
return ab;
}
var Y = {};
function Z(_a) {
var $a = String(_a); if (Y[$a] !== undefined) return Y[$a];
var ab = P.descidaMin, bb = null;
try {
bb = a.HidGeo || (typeof require === "function" ? require("./biminstgeo.js") : null);
var cb = w(bb.cotasConexao("pvc_soldavel", "te", _a).zr, 0) / 1000;
if (cb > 0) ab = Math.max(ab, z(2 * cb + 0.002));
} catch (db) { ab = P.descidaMin; }
return (Y[$a] = ab);
}
function _() { var _a = e(); return P.tocoMin + w(_a && _a.GEO && _a.GEO.passo, 0); }
function $(_a) { _a = Math.abs(_a); return _a > 0.002 && _a < _() - B ? 1 : 0; }
var aa = {
boia: { re: "^TORNEIRA DE BOIA PARA CAIXA D'ÁGUA, ROSCÁVEL", cod: { "1/2": "94795", "3/4": "94796", "1": "94797", "1 1/4": "94798", "1 1/2": "94799", "2": "94800" } },
adaptador: { re: "^ADAPTADOR COM FLANGE", cod: { "20": "94783", "25": "94703", "32": "94704", "40": "94705", "50": "94706", "60": "94707", "75": "94713", "85": "94714", "110": "94715" } },
furo: { re: "^FURO EM CAIXA D'ÁGUA COM ESPESSURA DE 6 ATÉ 8 MM", cod: { "15": "102588", "20": "102590", "25": "102592", "32": "102594", "40": "102596", "50": "102598", "60": "102600", "75": "102602", "100": "102604" } }
};
var ba = "Barrilete · ";
var ca = 3, da = 4;
function ea(_a, $a) { try { return typeof _a === "function" ? _a($a.famId, $a.tipoId, $a.inst || {}) : null; } catch (ab) { return null; } }
function fa(_a) { var $a = []; (function ab(bb) { v(bb).forEach(function (cb) { if (!cb) return; if (cb.op === "lote") ab(cb.ops); else $a.push(cb); }); })(_a); return $a; }
function ga(_a, $a) { var ab = Math.sqrt(_a * _a + $a * $a); return ab > B ? { x: _a / ab, z: $a / ab } : null; }
function ha(_a, $a) {
var ab = d(), bb = [];
v(_a && _a.familias).forEach(function (cb) {
if (!cb || !O[cb.famId]) return;
var db = ea($a, cb), eb = (db && db.valores) || {};
var fb = w(eb.Diametro_corpo, 0) > 0 ? w(eb.Diametro_corpo, 0) : w(eb.Diametro, 0), gb = w(eb.Altura, 0);
var hb = ab && ab._int ? ab._int.conectores($a, cb) : [];
var ib = hb.filter(function (lb) { return lb.cid === "saida"; })[0] || null, jb = hb.filter(function (lb) { return lb.cid === "entrada"; })[0] || null;
var kb = w(cb.inst && cb.inst.y != null ? cb.inst.y : cb.y, 0);
bb.push({ f: cb, id: String(cb.id), famId: cb.famId, tipoId: cb.tipoId, av: db, R: fb / 2, D: fb, H: gb, yb: kb, yt: z(kb + gb), c: { x: w(cb.x, 0), z: w(cb.z, 0) }, rot: w(cb.rotY, 0),
S: ib, E: jb, volume: w(eb.Volume_L, w(eb.Capacidade_L, null)) });
});
return bb;
}
function ia(_a, $a) {
return ha(_a, $a).filter(function (ab) { return ab.S; }).map(function (ab) { return { id: ab.id, x: z(ab.S.x + Math.cos(ab.rot) * P.tocoSaida), z: z(ab.S.z - Math.sin(ab.rot) * P.tocoSaida) }; });
}
function ja(_a) {
var $a = [], ab = {};
_a.slice().sort(function (bb, cb) { return bb.id < cb.id ? -1 : (bb.id > cb.id ? 1 : 0); }).forEach(function (bb) {
if (ab[bb.id]) return;
var cb = [bb], db = [bb]; ab[bb.id] = 1;
while (db.length) {
var eb = db.shift();
_a.forEach(function (fb) {
if (ab[fb.id]) return;
if (Math.abs(fb.yb - eb.yb) <= P.nivelGrupo + B && J(fb.c, eb.c) <= P.raioGrupo + B) { ab[fb.id] = 1; cb.push(fb); db.push(fb); }
});
}
cb.sort(function (fb, gb) { return fb.id < gb.id ? -1 : (fb.id > gb.id ? 1 : 0); });
$a.push(cb);
});
return $a;
}
function ka(_a, $a, ab) {
var bb = c(); if (!bb || !bb.conectividade) return [];
var cb = {}; fa(ab).forEach(function (gb) { if (gb && gb.op === "trecho" && gb.id != null) cb[String(gb.id)] = gb; });
var db = {}; v(_a && _a.instalacoes && _a.instalacoes.trechos).forEach(function (gb) { db[String(gb.id)] = gb; });
var eb = bb.conectividade(_a, $a), fb = [];
v(eb.esperas).concat(v(eb.colunasSoltas)).forEach(function (gb) {
if (gb.sistema !== "agua_fria") return;
var hb = cb[String(gb.trecho)] || {}, ib = db[String(gb.trecho)];
if (!ib || hb.bar != null || hb.saidaLivre) return;
var jb = /prédio/.test(String(gb.motivo)) && hb.predioParte === "af_barrilete", kb = /^coluna de água fria solta/.test(String(gb.motivo));
if (!jb && !kb && !/^espera de alimentação \(barrilete\/coluna\)/.test(String(gb.motivo))) return;
fb.push({ opOrig: hb && hb.op === "trecho" ? hb : null, trecho: String(gb.trecho), ponta: gb.ponta, x: w(gb.x, 0), y: w(gb.y, 0), z: w(gb.z, 0), dn: w(ib.dn, 0), material: ib.material, predio: jb ? String(hb.predio || "") : null,
aq: hb.aq != null ? String(hb.aq) : null, kit: hb.kit != null ? String(hb.kit) : null, amb: hb.amb != null ? String(hb.amb) : null,
valvula: hb.valvula === true || (/-afb$/.test(String(gb.trecho)) && db[String(hb.amb) + "-afc"] != null) || (hb.kitParte === "valvula" && !jb),
antiga: /-afb$/.test(String(gb.trecho)) && hb.valvula !== true && db[String(hb.amb) + "-afc"] == null, solta: kb });
});
return fb;
}
function la(_a, $a) {
var ab = {}, bb = [];
v(_a).forEach(function (db) {
if (!db || db.id == null) return;
if (db.op === "apagar") { delete ab[String(db.id)]; return; }
if (db.bar != null && /^bar-/.test(String(db.id)) && ($a == null || String(db.bar) === String($a))) { if (!ab[String(db.id)]) bb.push(String(db.id)); ab[String(db.id)] = db; }
});
var cb = [];
bb.forEach(function (db) { var eb = ab[db]; if (!eb) return; cb.push(db); if (eb.op === "acessorio" && eb.novoId) cb.push(String(eb.novoId)); });
return cb;
}
function ma(_a) {
var $a = e(), ab = $a && $a.obstaculosDoBim ? $a.obstaculosDoBim(_a, null) : { lajes: [], paredes: [], vigas: [] };
return { lajes: v(ab.lajes), paredes: v(ab.paredes).map(function (bb) { return { id: bb.id, p1: bb.p1, p2: bb.p2, esp: w(bb.espessura, 0), base: w(bb.base, 0), topo: w(bb.base, 0) + w(bb.altura, 0) }; }), vigas: v(ab.vigas) };
}
var na = [];
function oa(_a, $a, ab, bb, cb, db) {
var eb = -Infinity, fb = Math.min($a.x, ab.x) - bb, gb = Math.max($a.x, ab.x) + bb, hb = Math.min($a.z, ab.z) - bb, ib = Math.max($a.z, ab.z) + bb;
var jb = 0;
_a.lajes.forEach(function (nb) { if (nb.topo <= cb + B && gb >= nb.x0 && fb <= nb.x1 && ib >= nb.z0 && hb <= nb.z1) { if (nb.topo > eb) jb = w(nb.espessura, 0); eb = Math.max(eb, nb.topo); } });
var kb = eb;
var lb = 0.05;
var mb = na.length && e().telhadoAbaixoDe ? e().telhadoAbaixoDe(na, ($a.x + ab.x) / 2, ($a.z + ab.z) / 2) : null;
_a.paredes.forEach(function (nb) { if (nb.topo > cb + B) return; if (mb && nb.topo > mb.y - P.folgaTelhado) return; if (!db && kb > -Infinity && nb.base >= kb - jb - lb && nb.topo > kb + lb) return;
if (N({ x: $a.x, y: 0, z: $a.z }, { x: ab.x, y: 0, z: ab.z }, { x: nb.p1.x, y: 0, z: nb.p1.z }, { x: nb.p2.x, y: 0, z: nb.p2.z }) <= nb.esp / 2 + bb) eb = Math.max(eb, nb.topo); });
_a.vigas.forEach(function (nb) { if (nb.topo > cb + B) return; if (mb && nb.topo > mb.y - P.folgaTelhado) return; if (!db && kb > -Infinity && w(nb.altura, null) != null && nb.topo - w(nb.altura, 0) > kb + lb) return; if (N({ x: $a.x, y: 0, z: $a.z }, { x: ab.x, y: 0, z: ab.z }, { x: nb.p1.x, y: 0, z: nb.p1.z }, { x: nb.p2.x, y: 0, z: nb.p2.z }) <= w(nb.largura, 0) / 2 + bb) eb = Math.max(eb, nb.topo); });
return eb;
}
function pa(_a, $a, ab, bb, cb) {
var db = 0.02, eb = cb == null ? db : cb;
return _a.paredes.some(function (fb) {
if (bb < fb.base - db || bb > fb.topo + db) return false;
var gb = fb.p2.x - fb.p1.x, hb = fb.p2.z - fb.p1.z, ib = gb * gb + hb * hb, jb = ib > 0 ? (($a - fb.p1.x) * gb + (ab - fb.p1.z) * hb) / ib : 0; jb = Math.max(0, Math.min(1, jb));
return Math.sqrt(Math.pow($a - (fb.p1.x + gb * jb), 2) + Math.pow(ab - (fb.p1.z + hb * jb), 2)) <= fb.esp / 2 + eb + B;
});
}
var qa = 0.40;
function ra(_a, $a) {
var ab = 0.02, bb = 0.10, cb = null;
_a.lajes.forEach(function (db) {
if (db === $a || db.x0 > $a.x1 + ab || db.x1 < $a.x0 - ab || db.z0 > $a.z1 + ab || db.z1 < $a.z0 - ab) return;
if (Math.min(db.x1, $a.x1) - Math.max(db.x0, $a.x0) < bb && Math.min(db.z1, $a.z1) - Math.max(db.z0, $a.z0) < bb) return;
if (Math.min(db.x1, $a.x1) - Math.max(db.x0, $a.x0) > 2 * ab && Math.min(db.z1, $a.z1) - Math.max(db.z0, $a.z0) > 2 * ab) return;
var eb = db.topo - $a.topo;
if (eb > B && eb <= qa + B) cb = cb == null ? db.topo : Math.max(cb, db.topo);
});
return cb;
}
function sa(_a, $a, ab, bb) {
var cb = 0.02;
return _a.lajes.some(function (db) {
if (!($a >= db.x0 - cb - B && $a <= db.x1 + cb + B && ab >= db.z0 - cb - B && ab <= db.z1 + cb + B) || bb < db.topo - B) return false;
var eb = ra(_a, db);
return eb != null && bb <= eb + B;
});
}
function ta(_a, $a, ab, bb) {
var cb = 0.02;
return _a.lajes.some(function (db) { return $a >= db.x0 - cb - B && $a <= db.x1 + cb + B && ab >= db.z0 - cb - B && ab <= db.z1 + cb + B && bb <= db.topo + B && bb >= db.topo - w(db.espessura, 0) - B; });
}
function ua(_a) {
var $a = null;
function ab(bb, cb) { if (!$a) $a = { x0: bb, x1: bb, z0: cb, z1: cb }; $a.x0 = Math.min($a.x0, bb); $a.x1 = Math.max($a.x1, bb); $a.z0 = Math.min($a.z0, cb); $a.z1 = Math.max($a.z1, cb); }
_a.paredes.forEach(function (bb) { var cb = bb.esp / 2; ab(bb.p1.x - cb, bb.p1.z - cb); ab(bb.p1.x + cb, bb.p1.z + cb); ab(bb.p2.x - cb, bb.p2.z - cb); ab(bb.p2.x + cb, bb.p2.z + cb); });
_a.lajes.forEach(function (bb) { ab(bb.x0, bb.z0); ab(bb.x1, bb.z1); });
return $a;
}
function va(_a) {
var $a = (_a && _a.valores) || {}, ab = o(), bb = null;
try { if (ab && ab.porCodigo && $a.Codigo) bb = ab.porCodigo($a.Fabricante, $a.Codigo) || null; } catch (eb) { bb = null; }
var cb = x(bb && bb.dados && bb.dados.respiro), db = /(\d+(?:[.,]\d+)?)\s*m\s+acima do n[ií]vel m[aá]ximo/i.exec(cb);
return db ? { valor: Number(db[1].replace(",", ".")), texto: cb, fabricante: x($a.Fabricante) } : { valor: null, texto: cb, fabricante: x($a.Fabricante) };
}
function wa() {
var _a = o(), $a = null;
try {
["aquecedor_eletrico_acumulacao", "aquecedor_gas_acumulacao"].forEach(function (ab) {
v(_a && _a.porTipo ? _a.porTipo(ab) : []).forEach(function (bb) {
var cb = /(\d+(?:[.,]\d+)?)\s*m\s+acima do n[ií]vel m[aá]ximo/i.exec(x(bb && bb.dados && bb.dados.respiro));
if (cb) { var db = Number(cb[1].replace(",", ".")); if (!$a || db > $a.valor) $a = { valor: db, fabricante: x(bb.fabricante), texto: x(bb.dados.respiro) }; }
});
});
} catch (ab) { $a = null; }
return $a;
}
function xa(_a) {
var $a = _a.estado || {}, ab = $a.instalacoes || {}, bb = c() ? c().TOL : 0.02, cb = fa(_a.ops), db = {}, eb = {}, fb = [];
cb.forEach(function (ib) {
if (!ib) return;
if (ib.op === "trecho" && ib.id != null) { db[String(ib.id)] = ib; delete eb[String(ib.id)]; }
else if ((ib.op === "instAlterar" || ib.op === "mover") && ib.id != null) eb[String(ib.id)] = 1;
else if (ib.op === "acessorio" && ib.trecho != null) eb[String(ib.trecho)] = 1;
});
var gb = v(ab.trechos).filter(function (ib) { return ib.sistema === "agua_fria" && ib.p1 && ib.p2; }), hb = null;
gb.forEach(function (ib) {
var jb = String(ib.id), kb = db[jb]; if (!kb || kb.ambParte !== "espera_agua" || eb[jb] || !(ib.continua === "p1" || ib.continua === "p2")) return;
var lb = ib[ib.continua], mb = ib[ib.continua === "p1" ? "p2" : "p1"], nb = J(lb, mb); if (Math.abs(lb.y - mb.y) > bb || !(nb > B) || nb >= P.tocoMin - B) return;
var ob = gb.filter(function (sb) { return sb !== ib && N(mb, mb, sb.p1, sb.p2) <= bb; }); if (ob.length !== 1) return;
var pb = ob[0], qb = K(pb.p1, mb) <= bb ? "p1" : (K(pb.p2, mb) <= bb ? "p2" : null), rb = qb ? pb[qb === "p1" ? "p2" : "p1"] : null;
if (!rb || J(pb[qb], rb) > B || !(pb[qb].y - rb.y > bb)) return;
if (v(ab.pecas).some(function (sb) { return K({ x: w(sb.x, 0), y: w(sb.y, 0), z: w(sb.z, 0) }, mb) <= bb; })) return;
if (!hb) { hb = {}; ka($a, _a.avaliarFam, _a.ops).forEach(function (sb) { hb[sb.trecho + "|" + sb.ponta] = sb; }); }
if (!hb[jb + "|" + ib.continua]) return;
fb.push({ toco: jb, dn: w(ib.dn, 0), tronco: String(pb.id), ponta: qb, continua: pb.continua === qb || pb.continua === "ambos" ? null : (pb.continua ? "ambos" : qb), x: mb.x, y: mb.y, z: mb.z });
});
return fb;
}
function ya(_a) {
var $a = []; _a.forEach(function (ab) {
var bb = { op: "instAlterar", id: ab.tronco, barToco: true }; if (ab.continua) bb.continua = ab.continua;
bb[ab.ponta === "p1" ? "partidoIni" : "partidoFim"] = true;
$a.push({ op: "apagar", id: ab.toco, barToco: true }, bb);
});
return $a;
}
function za(_a, $a) {
var ab = {}, bb = {}, cb = {}, db = {}, eb = {}, fb = {}; Object.keys(_a).forEach(function (gb) { ab[gb] = _a[gb]; });
$a.forEach(function (gb) { bb[gb.toco] = 1; fb[gb.tronco] = gb.dn; if (gb.continua) cb[gb.tronco] = gb.continua; });
Object.keys(_a.estado).forEach(function (gb) { db[gb] = _a.estado[gb]; }); Object.keys(_a.estado.instalacoes).forEach(function (gb) { eb[gb] = _a.estado.instalacoes[gb]; });
eb.trechos = v(eb.trechos).filter(function (gb) { return !bb[String(gb.id)]; }).map(function (gb) { var hb = cb[String(gb.id)]; if (!hb) return gb; var ib = {}; Object.keys(gb).forEach(function (jb) { ib[jb] = gb[jb]; }); ib.continua = hb; return ib; });
db.instalacoes = eb; ab.estado = db; ab.dnDaEspera = fb; ab.ops = v(_a.ops).concat([{ op: "lote", id: "bar-tocos", origem: "hidkit", ops: ya($a) }]);
return ab;
}
function Aa(_a) {
var $a = Ca(_a), ab = Ba($a); if (!ab || !_a || _a.caixote || _a.pressao === false) return $a;
if (!v(_a.estado && _a.estado.familias).some(function (db) { return /caixa-dagua|reservatorio/.test(x(db && db.famId)); })) return $a;
var bb = {}; Object.keys(_a).forEach(function (db) { bb[db] = _a[db]; }); bb.caixote = true;
var cb = Ca(bb); return cb && w(cb.ligadas, 0) >= w($a.ligadas, 0) && Ba(cb) < ab ? cb : $a;
}
function Ba(_a) {
var $a = v(_a && _a.ops).filter(function (bb) { return bb && bb.op === "trecho" && /-(barrilete|tomada|coluna)-\d+b?$/.test(x(bb.id)); }), ab = {}; $a.forEach(function (bb) { ab[bb.id] = 1; });
return $a.filter(function (bb) { return !/b$/.test(bb.id) && !ab[bb.id + "b"] && K(bb.p1, bb.p2) < P.tocoMin - 0.005; }).length;
}
function Ca(_a) {
_a = _a || {};
var $a = _a.recolherTocos === false || !c() || !ha(_a.estado || {}, _a.avaliarFam).length ? [] : xa(_a), ab = null;
while ($a.length) {
ab = Ea(za(_a, $a));
var bb = {}, cb = {}, db = {};
ab.ops.forEach(function (fb) { if (fb.barEspera == null) return; var gb = String(fb.barEspera); if (fb.barDesvio || fb.barPasse || fb.barTe) cb[gb] = 1; else if (fb.op === "trecho") bb[gb] = 1; });
var eb = $a.filter(function (fb) { return bb[fb.tronco] && !cb[fb.tronco]; });
if (eb.length === $a.length) {
$a.forEach(function (fb) { db[fb.tronco] = fb.toco; });
ab.esperasLigadas = ab.esperasLigadas.map(function (fb) { return db[fb] || fb; }); ab.tocos = $a;
ab.ops.forEach(function (fb) { if (fb.op === "trecho" && fb.barEspera != null && db[String(fb.barEspera)]) fb.partidoFim = true; });
ab.ops = ya($a).concat(ab.ops);
return Da(_a, ab);
}
$a = eb;
}
return Da(_a, Ea(_a));
}
function Da(_a, $a) {
var ab = {}, bb = {};
v(_a.estado && _a.estado.instalacoes && _a.estado.instalacoes.trechos).forEach(function (cb) { ab[String(cb.id)] = cb; });
$a.ops.forEach(function (cb) { if (cb.op === "trecho" && cb.barEspera != null && cb.sistema === "agua_fria") (bb[String(cb.barEspera)] = bb[String(cb.barEspera)] || []).push(cb); });
Object.keys(bb).forEach(function (cb) {
var db = ab[cb]; if (!db || !db.p1 || !db.p2 || bb[cb].length !== 1) return;
var eb = bb[cb][0], fb = db.p1.y > db.p2.y ? "p1" : "p2", gb = fb === "p1" ? db.p2 : db.p1;
if (eb.barDesvio || eb.barPasse || eb.barTe || eb.partidoFim || db[fb === "p1" ? "partidoIni" : "partidoFim"]) return;
if (eb.dn !== db.dn || eb.material !== db.material || K(eb.p2, db[fb]) > B || J(eb.p1, eb.p2) > B || J(db[fb], gb) > B || !(eb.p1.y > eb.p2.y)) return;
eb.partidoFim = true;
var hb = { op: "instAlterar", id: cb, barToco: true }; hb[fb === "p1" ? "partidoIni" : "partidoFim"] = true; $a.ops.push(hb);
});
return $a;
}
function Ea(_a) {
var $a = _a.estado || {}, ab = _a.avaliarFam, bb = _a.parametros || {}, cb = c(), db = d(), eb = e();
var fb = { ops: [], avisos: [], pendencias: [], decisoes: [], ligadas: 0, caixas: [], esperasLigadas: [], respiros: [], oferta: null, pressao: [], barInfo: [], reservas: [] };
function gb(sb, tb, ub, vb) { fb.pendencias.push({ chave: sb, texto: tb, motivo: tb, elementos: v(ub).map(String), acao: vb || null }); }
function hb(sb, tb, ub) { fb.avisos.push({ texto: sb, elementos: v(tb).map(String), acao: ub || null }); }
if (!cb || !db || !eb) { gb("bar.motores", "Barrilete: motores não carregados (BimInst, HidKit, HidRota)", []); return fb; }
var ib = fa(_a.ops);
var jb = ha($a, ab).filter(function (sb) { return _a.caixa == null || sb.id === String(_a.caixa); });
var kb = ka($a, ab, _a.ops);
if (_a.dnDaEspera) kb.forEach(function (sb) { sb.dn = Math.max(sb.dn, w(_a.dnDaEspera[sb.trecho], 0)); });
if (!kb.length) {
if (jb.length && _a.caixa != null) hb("Barrilete da caixa " + jb[0].id + ": nenhuma espera de água fria no modelo para ligar — trace os ambientes antes (Traçar automaticamente) e monte de novo.", [jb[0].id]);
return fb;
}
if (!ha($a, ab).length) {
if (_a.oferta) { var lb = Xa(_a, kb); fb.oferta = lb; if (lb && lb.acao) fb.avisos.push(lb.aviso); else if (lb && lb.pendencia) fb.pendencias.push(lb.pendencia); }
return fb;
}
if (!jb.length) return fb;
var mb = ha($a, ab), nb = {}, ob = {};
mb.forEach(function (sb) { ob[sb.id] = sb; });
kb.forEach(function (sb) { var tb = null; mb.forEach(function (ub) { if (!tb || J(sb, ub.c) < J(sb, tb.c) - B) tb = ub; }); if (tb) (nb[tb.id] = nb[tb.id] || []).push(sb); });
var pb = {}, qb = {}, rb = {};
ja(mb).forEach(function (sb) {
if (sb.length < 2) return;
var tb = []; sb.forEach(function (vb) { v(nb[vb.id]).forEach(function (wb) { tb.push(wb); }); });
var ub = sb.slice().sort(function (vb, wb) {
var xb = tb.reduce(function (zb, Ab) { return zb + J(Ab, vb.c); }, 0), yb = tb.reduce(function (zb, Ab) { return zb + J(Ab, wb.c); }, 0);
return Math.abs(xb - yb) > B ? xb - yb : (vb.id < wb.id ? -1 : 1);
})[0];
nb[ub.id] = tb; qb[ub.id] = sb.filter(function (vb) { return vb !== ub; });
sb.forEach(function (vb) { rb[vb.id] = sb; if (vb !== ub) { pb[vb.id] = ub.id; nb[vb.id] = []; } });
});
if (_a.caixa != null && jb.length === 1 && rb[jb[0].id]) jb = rb[jb[0].id].slice();
jb.forEach(function (sb) {
if (pb[sb.id]) return;
var tb = nb[sb.id] || []; if (!tb.length) return;
var ub = v(qb[sb.id]);
if (!ub.length) { var vb = Oa(_a, sb); if (vb) fb.avisos.push({ texto: vb.texto, elementos: [sb.id], acao: vb.acao, volume: vb }); }
function wb(Tb, Ub, Vb, Wb, Xb) { Xb = Xb || {}; if (!Xb.secundaria && ub.length) Xb.satelites = ub; return Ga(Tb, Ub, Vb, Wb, Xb); }
var xb = tb.filter(function (Tb) { return Tb.valvula && Tb.predio == null && !Tb.aq; }), yb = tb.filter(function (Tb) { return xb.indexOf(Tb) < 0; });
var zb = null, Ab = null, Bb = null, Cb = null;
tb.forEach(function (Tb) { if (Tb.antiga) fb.avisos.push({ texto: "Este banheiro foi traçado numa versão anterior: use Traçar automaticamente de novo para a válvula ter coluna exclusiva (a espera " + Tb.trecho + " é do banheiro inteiro e foi ligada como consumo).", elementos: [Tb.trecho], acao: null }); });
function Db(Tb) { return Tb.pendencias.some(function (Ub) { return /^bar\.(respiro|coluna|caminho)$/.test(Ub.chave); }) || v(Tb.decisoes).some(function (Ub) { return /^bar\.desvio_coluna_/.test(String(Ub.id)); }); }
var Eb = function (Tb) { return !!Tb && v(Tb.ops).some(function (Ub) { return /-barrilete-/.test(String(Ub.id)); }) && !v(Tb.ops).some(function (Ub) { return /-tomada-/.test(String(Ub.id)); }); };
if (xb.length && yb.length && sb.S && !ub.length && !_a.umaSaida) {
var Fb = 0, Gb = null;
for (var Hb = 0; Hb < Q.length && !(Gb && (Gb.nota < B || Hb > 1)); Hb++) {
var Ib = Ga(_a, X(sb, Q[Hb]), xb, ib, { secundaria: true, nOp0: 500, furoMin: Fb, obst: R(yb, sb) });
if (!(Ib.ok && Ib.ligadas === xb.length)) Ib = Ga(_a, X(sb, Q[Hb]), xb, ib, { secundaria: true, nOp0: 500, furoMin: Fb });
if (!(Ib.ok && Ib.ligadas === xb.length)) continue;
if (Eb(Ib)) continue;
var Jb = wb(_a, sb, yb, ib, { obst: Ib.novos.map(function (Tb) { return { a: Tb.a, b: Tb.b, r: Tb.r, sistema: Tb.sistema, id: "2ª saída · " + Tb.id, alheio: true }; }), saida2: { dn: Ib.dnSaida, ang: Q[Hb] }, furoMin: Fb });
if (!Fb && Jb.dnSaida && Math.abs(q(Ib.dnSaida) - q(Jb.dnSaida)) > B) { Fb = Math.max(q(Ib.dnSaida), q(Jb.dnSaida)); Hb--; continue; }
if (!Jb.ok || Jb.semTomada) continue;
var Kb = w(Jb.notaPlano, 0) + w(Ib.notaPlano, 0);
if (!Db(Jb) && !Db(Ib)) { if (!Gb || Kb < Gb.nota - B) Gb = { sec: Ib, ang: Q[Hb], R: Jb, nota: Kb }; }
else if (!Cb) Cb = { sec: Ib, ang: Q[Hb], R: Jb };
}
Gb = Gb || Cb; if (Gb) { zb = Gb.sec; Ab = Gb.ang; Bb = Gb.R; }
}
var Lb = null;
if (_a.umaSaida && xb.length && yb.length) Lb = "a casa tem pressurizador, e toda a água precisa passar por ele";
else if (ub.length && xb.length && yb.length) Lb = "caixas interligadas: todas as colunas (as da válvula de descarga também) saem pelo coletor comum, para que uma caixa fechada para manutenção não corte nenhuma coluna";
else if (!zb && xb.length && yb.length && sb.S) Lb = "nenhum lado deixa a saída principal descer até a laje com a 2ª saída";
if (zb) {
var Mb = wb(_a, sb, tb, ib);
var Nb = function (Tb) { return !!Tb && !v(Tb.ops).some(function (Ub) { return /-tomada-/.test(String(Ub.id)); }); };
if (Mb.ok && Nb(zb) && !Nb(Mb)) Lb = "a 2ª saída ficaria colada no fundo da caixa (sem descer até a laje: sem os 5 kPa da NBR 5626:2020 6.9.3) e a de uma saída desce";
if (Lb) { }
else if (!Mb.semTomada && !Db(Mb) && (Db(Bb) || Db(zb))) Lb = "a 2ª saída só fechava com interferência a lançar à mão, e a de uma saída não";
else if (_a.pressao !== false && Mb.ok) {
var Ob = Fa(_a, fb.ops.concat(zb.ops, Bb.ops), sb), Pb = Fa(_a, fb.ops.concat(Mb.ops), sb);
if (Ob.baixa && (!Pb.baixa || Ob.subir > Pb.subir + B)) Lb = "com a 2ª saída a pressão " + (Pb.baixa ? "faltaria mais" : "faltaria") + " no ponto mais desfavorável (subir " + A(Ob.subir) + " m contra " + (Pb.baixa ? A(Pb.subir) + " m" : "nada") + " com uma saída só)";
}
if (Lb) { zb = null; Ab = null; Bb = Mb; }
}
if (!Bb) Bb = wb(_a, sb, tb, ib);
if (!zb && xb.length && yb.length) fb.avisos.push({ texto: "Caixa d'água " + sb.id + ": " + (Lb || "não houve lugar para a 2ª saída da caixa") + "; ficou UMA saída com a coluna exclusiva da válvula de descarga (a regra de projeto é a coluna exclusiva, que se mantém desde o barrilete). O barrilete ficou com o DN dela (" + xb.map(function (Tb) { return Tb.dn; }).join(", ") + "). Para a 2ª saída, gire a caixa ou libere o lado dela e trace de novo.", elementos: [sb.id], acao: null });
if (zb) {
zb.ops.forEach(function (Tb) { fb.ops.push(Tb); });
zb.avisos.forEach(function (Tb) { fb.avisos.push(Tb); });
zb.pendencias.forEach(function (Tb) { fb.pendencias.push(Tb); });
zb.decisoes.forEach(function (Tb) { fb.decisoes.push(Tb); });
fb.ligadas += zb.ligadas; fb.esperasLigadas = fb.esperasLigadas.concat(zb.esperasLigadas);
v(zb.reservas).forEach(function (Tb) { fb.reservas.push(Tb); });
}
Bb.ops.forEach(function (Tb) { fb.ops.push(Tb); });
Bb.avisos.forEach(function (Tb) { fb.avisos.push(Tb); });
Bb.pendencias.forEach(function (Tb) { fb.pendencias.push(Tb); });
Bb.decisoes.forEach(function (Tb) { fb.decisoes.push(Tb); });
Bb.respiros.forEach(function (Tb) { fb.respiros.push(Tb); });
fb.ligadas += Bb.ligadas; fb.esperasLigadas = fb.esperasLigadas.concat(Bb.esperasLigadas);
v(Bb.reservas).forEach(function (Tb) { fb.reservas.push(Tb); });
fb.caixas.push({ id: sb.id, ok: Bb.ok, ligadas: Bb.ligadas, subir: Bb.subir || null });
if (Bb.barInfo) fb.barInfo.push(Bb.barInfo);
var Qb = [];
ub.forEach(function (Tb, Ub) {
if (!Bb.ok || v(Bb.satLigadas).indexOf(Tb.id) < 0) {
gb("bar.interligacao", "Caixa d'água " + Tb.id + ": não consegui ligar a saída dela ao coletor da caixa " + sb.id + " (sem caminho livre ou sem altura) — ligue à mão com registro de gaveta, ou separe as caixas (cada uma com seu barrilete)", [Tb.id, sb.id]);
fb.caixas.push({ id: Tb.id, ok: false, ligadas: 0, subir: null });
return;
}
var Vb = Ga(_a, Tb, [], ib, { satelite: { primaria: sb, decl: Bb.decl, dn: Bb.dnSaida, alim: Bb.alimE2 || null }, nOp0: 100 * (Ub + 1), obst: v(Bb.novos).filter(function (Wb) { return Wb.satDe !== Tb.id; }) });
Vb.ops.forEach(function (Wb) { fb.ops.push(Wb); });
if (Vb.alimUnida) fb.ops.forEach(function (Wb) { if (Wb.op !== "trecho" || Wb.bar !== sb.id || Wb.barParte !== "alimentacao" || !Wb.continua) return; var Xb = Wb[Wb.continua]; if (Xb && K(Xb, Vb.alimUnida) <= c().TOL) { delete Wb.continua; delete Wb.saidaLivre; } });
Vb.avisos.forEach(function (Wb) { fb.avisos.push(Wb); });
Vb.pendencias.forEach(function (Wb) { fb.pendencias.push(Wb); });
Vb.decisoes.forEach(function (Wb) { fb.decisoes.push(Wb); });
fb.caixas.push({ id: Tb.id, ok: Vb.ok, ligadas: 0, subir: null });
if (Vb.barInfo) fb.barInfo.push(Vb.barInfo);
if (Vb.ok) Qb.push(Tb);
});
if (Qb.length) {
var Rb = [sb].concat(Qb), Sb = Rb.reduce(function (Tb, Ub) { return Tb + w(Ub.volume, 0); }, 0);
fb.decisoes.unshift({ id: "bar.interligadas", texto: "Caixas " + Rb.map(function (Tb) { return Tb.id; }).join(" e ") + " interligadas: barrilete comum" + (Bb.coletorM ? " (coletor de " + A(Bb.coletorM) + " m)" : "") + "; fechando o registro de uma, a outra abastece tudo. Cada caixa tem a sua saída com registro de gaveta, ventilação, extravasor, limpeza com registro e entrada de boia com registro; o alimentador predial chega numa espera única e se divide para as boias (registro em cada uma). Mesma base (a até " + A(P.nivelGrupo) + " m) e até " + A(P.raioGrupo) + " m em planta (critério RA). Volume útil = soma" + (Sb > 0 ? " (" + A(Sb).replace(",00", "") + " L)" : "") + "; o nível d'água é o mesmo nas duas." });
}
});
if (_a.pressao !== false && fb.ligadas) {
fb.caixas.forEach(function (sb) {
if (!sb.ok) return;
var tb = Ja(_a, fb.ops, mb.filter(function (ub) { return ub.id === sb.id; })[0]);
if (!tb) return;
fb.pressao.push(tb);
v(tb.achados).forEach(function (ub) { fb.pendencias.push(ub); });
});
}
return fb;
}
function Fa(_a, $a, ab) {
var bb = {}; Object.keys(_a).forEach(function (eb) { bb[eb] = _a[eb]; }); bb._semBase = true;
var cb = null; try { cb = Ja(bb, $a, ab); } catch (eb) { cb = null; }
var db = !!cb && v(cb.achados).some(function (eb) { return eb.chave === "bar.pressao_baixa"; });
return { baixa: db, subir: db ? w(cb.subir, 0) : 0 };
}
function Ga(_a, $a, ab, bb, cb) {
var db = e();
try { na = db && db.obstaculosDoBim ? v(db.obstaculosDoBim(_a.estado || {}, _a.avaliarFam).telhados) : []; } catch (eb) { na = []; }
try { return Ha(_a, $a, ab, bb, cb); } finally { na = []; }
}
function Ha(_a, $a, ab, bb, cb) {
cb = cb || {};
var db = _a.estado || {}, eb = _a.avaliarFam, fb = _a.parametros || {}, gb = c(), hb = d(), ib = e(), jb = ib.GEO;
var kb = { ok: false, ops: [], avisos: [], pendencias: [], decisoes: [], ligadas: 0, esperasLigadas: [], respiros: [], subir: null, barInfo: null, satLigadas: [], reservas: [] };
function lb(If, Jf, Kf, Lf) { kb.pendencias.push({ chave: If, texto: Jf, motivo: Jf, elementos: v(Kf).map(String), acao: Lf || null }); }
function mb(If, Jf, Kf) { kb.avisos.push({ texto: If, elementos: v(Jf).map(String), acao: Kf || null }); }
var nb = "Caixa d'água " + $a.id + (cb.secundaria ? " (2ª saída: coluna exclusiva da válvula de descarga)" : "");
var ob = v(cb.satelites);
if (!$a.S) { lb("bar.saida", nb + ": a família não tem o ponto de saída (consumo) — use a família hid-caixa-dagua do catálogo", [$a.id]); return kb; }
var pb = w(fb.folga, jb.folga), qb = w(fb.margemNo, jb.margemNo), rb = jb.passo, sb = gb.ACESSORIO_PADRAO, tb = gb.TOL;
var ub = w(fb.declividadeBarrilete, P.declividade);
var vb = (function () { var If = i(), Jf = m(); try { var Kf = If ? If.consulta("af.pressao.dinamica_minima_rede", null, "valor") : null; return Kf && Kf.ok && Jf ? Jf.kpaParaM(w(Kf.valor, 0)) : 0; } catch (Lf) { return 0; } })();
var wb = gb.SISTEMAS.agua_fria.material, xb = v((gb.MATERIAIS[wb] || {}).dns), yb = (gb.MATERIAIS[wb] || {}).dn;
function zb(If) { var Jf = xb.filter(function (Kf) { return Kf >= If - B; }); return Jf.length ? Jf[0] : (xb.length ? xb[xb.length - 1] : If); }
var Ab = "ra-registro-esfera", Bb = gb.varianteAuto ? gb.varianteAuto("registro_esfera", { sistema: "agua_fria", material: wb, aplicacao: "reservacao" }) : "soldavel";
var Cb = ma(db), Db = $a.S.y;
var Eb = ib.obstaculosDoBim(db, eb), Fb = v(Eb.familias).map(function (If) { if (!_a.caixote || !(If.raio > 0)) return If; var Jf = {}; Object.keys(If).forEach(function (Kf) { Jf[Kf] = If[Kf]; }); Jf.raio = 0; return Jf; }), Gb = v(Eb.telhados);
var Hb = b("HidCriterios", "./hidcriterios.js"), Ib = Hb && Hb._int && Hb._int.recorte && Hb._int.caixaCentro ? Hb._int : null;
var Jb = v(Eb.vigas).map(function (If) {
var Jf = w(If.altura, 0), Kf = w(If.topo, 0), Lf = Kf - Jf / 2, Mf = w(If.largura, 0), Nf = Ib && Jf > 0 && Mf > 0 ? Ib.caixaSeg(If.p1, If.p2, Mf, Kf - Jf, Kf) : null;
return { id: If.id, a: L(If.p1.x, Lf, If.p1.z), b: L(If.p2.x, Lf, If.p2.z), r: Nf ? Math.sqrt(Mf * Mf + Jf * Jf) / 2 + D : Math.max(Mf, Jf) / 2, cx: Nf, lado: D };
}).concat(v(Eb.pilares).map(function (If) {
var Jf = w(If.base, 0), Kf = w(If.altura, 0), Lf = w(If.largura, 0), Mf = w(If.profundidade, 0) || Lf, Nf = Ib && Lf > 0 && Kf > 0 ? Ib.caixaCentro(If.x, If.z, Lf, Mf, If.rotY, Jf, Jf + Kf) : null;
return { id: If.id, pilar: true, a: L(If.x, Jf, If.z), b: L(If.x, Jf + Kf, If.z), r: Nf ? Math.sqrt(Lf * Lf + Mf * Mf) / 2 + E : Math.max(Lf, w(If.profundidade, 0)) / 2, cx: Nf, lado: E };
}));
if (Gb.length && ib.telhadoAbaixoDe && !cb.secundaria) {
var Kb = ib.telhadoAbaixoDe(Gb, $a.c.x, $a.c.z);
if (Kb && $a.yt > Kb.y - B) mb(nb + ": o topo da caixa (" + A($a.yt) + " m) passa da face de baixo do telhado " + Kb.id + " (" + A(Kb.y) + " m) — a caixa atravessa a cobertura: suba o telhado nesse trecho ou baixe a caixa (os tubos horizontais dela correm abaixo do telhado)", [$a.id, Kb.id]);
}
var Lb = v(db.instalacoes && db.instalacoes.trechos).map(function (If) { return { a: If.p1, b: If.p2, r: I(If.dn), sistema: If.sistema, id: String(If.id) }; }).concat(v(cb.obst));
var Mb = [], Nb = null;
var Ob = w(cb.nOp0, 0);
function Pb(If) { Ob++; return "bar-" + $a.id + "-" + If + "-" + Ob; }
var Qb = { bar: $a.id };
function Rb(If, Jf, Kf, Lf, Mf, Nf) {
var Of = { op: "trecho", id: Pb(If), sistema: Jf || "agua_fria", material: wb, dn: Kf, p1: Lf, p2: Mf, bar: $a.id, barParte: If };
Object.keys(Nf || {}).forEach(function (Pf) { Of[Pf] = Nf[Pf]; });
return Of;
}
function Sb(If, Jf, Kf, Lf, Mf) {
if (!Mf && Gb.length) { var Nf = ib.tuboSobreTelhado ? ib.tuboSobreTelhado(Gb, If, Jf, Kf, P.folgaTelhado) : null; if (Nf) return { com: "o telhado " + Nf.id + " (a face de baixo a " + A(Nf.y) + " m, o tubo a " + A(Nf.onde.y) + " m)", telhado: Nf.id }; }
var Of = Nb || Lb.concat(Mb);
var Pf = Math.min(If.x, Jf.x), Qf = Math.max(If.x, Jf.x), Rf = Math.min(If.y, Jf.y), Sf = Math.max(If.y, Jf.y), Tf = Math.min(If.z, Jf.z), Uf = Math.max(If.z, Jf.z), Vf = Math.max(pb, w(jb.afastamento, 0.10)) + tb * 2;
function Wf(ig, jg, kg) { return Pf - Math.max(ig.x, jg.x) > kg || Math.min(ig.x, jg.x) - Qf > kg || Tf - Math.max(ig.z, jg.z) > kg || Math.min(ig.z, jg.z) - Uf > kg || Rf - Math.max(ig.y, jg.y) > kg || Math.min(ig.y, jg.y) - Sf > kg; }
for (var Xf = 0; Xf < Of.length; Xf++) {
var Yf = Of[Xf]; if (Lf && Lf(Yf)) continue;
if (Wf(Yf.a, Yf.b, Kf + Yf.r + Vf)) continue;
var Zf = K(If, Yf.a) <= tb ? [If, Jf, Yf.b] : K(If, Yf.b) <= tb ? [If, Jf, Yf.a] : K(Jf, Yf.a) <= tb ? [Jf, If, Yf.b] : K(Jf, Yf.b) <= tb ? [Jf, If, Yf.a] : null;
if (Zf && !Yf.alheio) {
var _f = { x: Zf[1].x - Zf[0].x, y: Zf[1].y - Zf[0].y, z: Zf[1].z - Zf[0].z }, $f = { x: Zf[2].x - Zf[0].x, y: Zf[2].y - Zf[0].y, z: Zf[2].z - Zf[0].z };
var ag = Math.sqrt(_f.x * _f.x + _f.y * _f.y + _f.z * _f.z), bg = Math.sqrt($f.x * $f.x + $f.y * $f.y + $f.z * $f.z);
if (ag > B && bg > B && (_f.x * $f.x + _f.y * $f.y + _f.z * $f.z) / (ag * bg) > Math.SQRT1_2) return { com: Yf.id, sistema: Yf.sistema };
continue;
}
if (!Yf.volume && $a.S && N($a.S, $a.S, If, Jf) < Kf + Yf.r && Math.min(K($a.S, Yf.a), K($a.S, Yf.b)) <= tb) return { com: Yf.id, sistema: Yf.sistema };
if (!Yf.alheio && (N(If, If, Yf.a, Yf.b) <= tb || N(Jf, Jf, Yf.a, Yf.b) <= tb || N(Yf.a, Yf.a, If, Jf) <= tb || N(Yf.b, Yf.b, If, Jf) <= tb)) {
if (M(If, Jf, Yf.a, Yf.b)) return { com: Yf.id, sistema: Yf.sistema };
continue;
}
var cg = (yc && (Yf.sistema === "esgoto" || Yf.sistema === "ventilacao")) ? Math.max(pb, w(jb.afastamento, 0.10)) : pb;
var dg = Kf + Yf.r + cg;
if (Math.min(If.x, Jf.x) - dg > Math.max(Yf.a.x, Yf.b.x) || Math.max(If.x, Jf.x) + dg < Math.min(Yf.a.x, Yf.b.x) || Math.min(If.z, Jf.z) - dg > Math.max(Yf.a.z, Yf.b.z) || Math.max(If.z, Jf.z) + dg < Math.min(Yf.a.z, Yf.b.z) || Math.min(If.y, Jf.y) - dg > Math.max(Yf.a.y, Yf.b.y) || Math.max(If.y, Jf.y) + dg < Math.min(Yf.a.y, Yf.b.y)) continue;
if (N(If, Jf, Yf.a, Yf.b) - Kf - Yf.r < cg - C) return { com: Yf.id, sistema: Yf.sistema };
}
for (var eg = 0; eg < Fb.length; eg++) {
var fg = Fb[eg]; if (Lf && Lf({ id: String(fg.id), volume: true })) continue;
if (Math.max(If.y, Jf.y) + Kf < fg.y0 || Math.min(If.y, Jf.y) - Kf > fg.y1) continue;
if (gb.tuboEmVolume(fg, If, Jf, Kf, [], C * 2)) return { com: String(fg.id), familia: true };
}
if (!fb.atravessarViga) {
for (var gg = 0; gg < Jb.length; gg++) {
var hg = Jb[gg]; if (Wf(hg.a, hg.b, Kf + hg.r)) continue;
if (N(If, Jf, hg.a, hg.b) - Kf - hg.r >= -C) continue;
if (hg.cx && !Ib.recorte(hg.cx, If, Jf, Kf + hg.lado - C, Math.max(0, Kf - C))) continue;
return { com: (hg.pilar ? "o pilar " : "a viga ") + hg.id, estrutura: true };
}
}
return null;
}
function Tb(If) { return If.volume && (If.id === $a.id || Ka(If.id, $a.id)); }
ab.forEach(function (If) { If.dnCol = zb(Math.max(w(If.dn, 0), yb, P.dnMinColuna)); });
var Ub = zb(Math.max.apply(null, ab.map(function (If) { return If.dnCol; }).concat([yb, P.dnMinBarrilete])));
var Vb = I(Ub);
if (cb.satelite) { Ub = zb(Math.max(w(cb.satelite.dn, 0), P.dnMinBarrilete)); Vb = I(Ub); }
[$a].concat(ob).forEach(function (If) {
if (!If.S || !If.av || !If.av.valores || If.av.valores.Y_saida === undefined) return;
var Jf = {}, Kf; for (Kf in If.S) Jf[Kf] = If.S[Kf];
Jf.y = z(If.yb + Math.max(q(Ub), w(cb.furoMin, 0))); If.S = Jf;
});
[$a].forEach(function (If) {
var Jf = If.E && If.av && If.av.valores, Kf = b("HidLouca", "./hidlouca.js"); if (!Jf || Jf.Y_entrada === undefined || !Kf || !Kf.cotaEntrada) return;
var Lf = If.famId === "hid-reservatorio-tanque", Mf = w(Lf ? Jf.Altura : Jf.Altura_corpo, 0), Nf = zb(w(If.E.dn, 0) > 0 ? w(If.E.dn, 0) : yb); if (!(Mf > 0)) return;
if (Lb.some(function (Qf) { return !/^bar-/.test(x(Qf.id)) && [Qf.a, Qf.b].some(function (Rf) { return Rf && K(Rf, If.E) < 0.03; }); })) return;
var Of = {}, Pf; for (Pf in If.E) Of[Pf] = If.E[Pf]; Of.y = z(If.yb + (Lf ? Kf.cotaEntradaTanque : Kf.cotaEntrada)(Mf, Nf)); If.E = Of;
});
Db = $a.S.y;
var Wb = ga($a.S.x - $a.c.x, $a.S.z - $a.c.z) || { x: Math.cos($a.rot), z: -Math.sin($a.rot) };
var Xb = L($a.S.x, $a.S.y, $a.S.z), Yb = P.tocoSaida;
(function () {
var If = null;
if (!cb.satelite) ab.forEach(function (Jf) {
if (Jf.fonte) return; var Kf = (Jf.x - Xb.x) * Wb.x + (Jf.z - Xb.z) * Wb.z, Lf = z(Kf - P.tocoSaida); if (!(Lf > 0) || !(Lf < _() - B)) return;
if (Sb(Xb, L(Xb.x + Wb.x * Kf, Xb.y, Xb.z + Wb.z * Kf), Vb, Tb)) return;
var Mf = ab.filter(function (Nf) { return !Nf.fonte && Math.abs((Nf.x - Xb.x) * Wb.x + (Nf.z - Xb.z) * Wb.z - Kf) < tb / 10; }).length;
if (!If || Mf > If.n || (Mf === If.n && Lf < If.ex)) If = { n: Mf, ex: Lf, s: Kf };
});
if (If) Yb = If.s;
})();
var Zb = L(Xb.x + Wb.x * Yb, Xb.y, Xb.z + Wb.z * Yb);
var _b = Sb(Xb, Zb, Vb, Tb);
if (_b) { lb("bar.saida", nb + ": a saída da caixa esbarra em " + _b.com + " logo ao sair (toco de " + A(P.tocoSaida) + " m) — gire a caixa (a saída para o lado livre) e monte de novo", [$a.id, _b.com]); return kb; }
var $b = z($a.yt + P.ventAcima), ac = L(Zb.x, $b, Zb.z);
var bc = Sb(Zb, ac, Vb, Tb), cc = !bc;
var dc = [{ a: Xb, b: Zb, r: Vb, sistema: "agua_fria", id: "toco" }].concat(cc ? [{ a: Zb, b: ac, r: Vb, sistema: "agua_fria", id: "vent" }] : []);
var ec = [];
ob.forEach(function (If) {
if (!If.S) return;
var Jf = ga(If.S.x - If.c.x, If.S.z - If.c.z) || { x: Math.cos(If.rot), z: -Math.sin(If.rot) };
var Kf = L(If.S.x, If.S.y, If.S.z), Lf = L(Kf.x + Jf.x * P.tocoSaida, Kf.y, Kf.z + Jf.z * P.tocoSaida);
dc.push({ a: Kf, b: Lf, r: Vb, sistema: "agua_fria", id: "toco " + If.id, satDe: If.id });
dc.push({ a: Lf, b: L(Lf.x, z(If.yt + P.ventAcima), Lf.z), r: Vb, sistema: "agua_fria", id: "vent " + If.id, satDe: If.id });
ec.push({ fonte: true, sat: If, trecho: "sat-" + If.id, x: Lf.x, y: If.S.y, z: Lf.z, dn: Ub, dnCol: Ub, predio: null, aq: null });
});
ab = ab.concat(ec);
Mb = dc.slice();
var fc = ib.PESOS || {}, gc = w(fc.conexao, 0);
var hc = 0, ic = 20;
var jc = 20;
var kc = gc * 1.5;
var lc = Math.ceil((Math.max($a.R, w($a.av && $a.av.valores && $a.av.valores.Diametro, 0) / 2) + Vb + pb) / rb + 1) * rb;
ab.forEach(function (If) { If.L = { x: If.x, z: If.z }; If.passe = null; If.passeAf = []; If.reserva = null; });
function mc(If, Jf, Kf) { return ta(Cb, If, Jf, Kf) || (P.passeEnchimento && sa(Cb, If, Jf, Kf)) || !!hb._int.paredeDe(db, { x: If, z: Jf }, Kf) || pa(Cb, If, Jf, Kf); }
function nc(If, Jf, Kf, Lf) {
for (var Mf = Kf + G / 2; Mf < Lf - B; Mf += G) if (!mc(If, Jf, Mf)) return Mf;
var Nf = Kf + 0.01, Of = Lf - 0.01;
if (Of > Nf && !mc(If, Jf, Nf)) return Nf;
if (Of > Nf && !mc(If, Jf, Of)) return Of;
return null;
}
function oc(If, Jf) {
var Kf = { x: If.x, z: If.z }, Lf = [], Mf = [], Nf = If.passeAf = [];
var Of = I(If.dnCol), Pf = f(), Qf = null;
try { var Rf = Pf && Pf.facesNo ? Pf.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: If.dnCol, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: If.dnCol }, { d: [0, -1, 0], chega: false, dn: If.dnCol }]) : null; if (Rf && typeof Rf[0] === "number" && typeof Rf[1] === "number" && isFinite(Rf[0]) && isFinite(Rf[1]) && Rf[0] > 0 && Rf[1] > 0) Qf = Math.max(Rf[0], Rf[1]); } catch (ig) {}
if (Qf == null) return null;
var Sf = 2 * Qf, Tf = 0.02;
function Uf(ig, jg) { jg = z(jg); if (jg - If.y >= Sf - B && jg < Jf && ig.indexOf(jg) < 0) ig.push(jg); }
var Vf = [];
Cb.lajes.forEach(function (ig) { var jg = ra(Cb, ig); if (jg == null) return; Uf(Vf, jg - Of - Tf); Uf(Vf, (ig.topo + jg) / 2); });
Cb.paredes.forEach(function (ig) {
var jg = ig.p2.x - ig.p1.x, kg = ig.p2.z - ig.p1.z;
[{ k: "x", v: Kf.x }, { k: "z", v: Kf.z }].forEach(function (lg) {
var mg = lg.k === "x" ? jg : kg, ng = Math.abs(mg) > B ? (lg.v - (lg.k === "x" ? ig.p1.x : ig.p1.z)) / mg : null;
if (ng == null || ng < -B || ng > 1 + B) return;
var og = { x: z(ig.p1.x + jg * ng), z: z(ig.p1.z + kg * ng) }, pg = J(og, Kf);
if (pg > Math.max(P.passeMin, Sf - B) && pg <= P.passeMax) Lf.push({ x: og.x, z: og.z, D: pg });
});
});
Lf.sort(function (ig, jg) { return ig.D - jg.D; });
Mf.sort(function (ig, jg) { return ig - jg; });
Vf.sort(function (ig, jg) { return jg - ig; });
Mf = Vf;
for (var Wf = 0; Wf < Lf.length; Wf++) {
var Xf = Lf[Wf];
for (var Yf = 0; Yf < Mf.length; Yf++) {
var Zf = Mf[Yf];
if (nc(Xf.x, Xf.z, Zf, Jf) != null) continue;
if (nc(Kf.x, Kf.z, If.y, Zf) != null) continue;
var _f = Math.max(1, Math.ceil(Xf.D / 0.05)), $f = false;
for (var ag = 0; ag <= _f && !$f; ag++) {
var bg = Xf.x + (Kf.x - Xf.x) * ag / _f, cg = Xf.z + (Kf.z - Xf.z) * ag / _f;
[Zf - Of, Zf, Zf + Of].forEach(function (ig) { if (!$f && (ta(Cb, bg, cg, ig) || !sa(Cb, bg, cg, ig))) $f = true; });
}
var dg = I(If.dnCol), eg = function (ig) { return ig.id === If.trecho; }, fg = L(Xf.x, Zf, Xf.z), gg = L(Kf.x, Zf, Kf.z);
if (!$f) { var hg = [[L(Xf.x, Jf, Xf.z), fg], [fg, gg], [gg, L(Kf.x, If.y, Kf.z)]]; Lb.forEach(function (ig) { if ($f || ig.sistema !== "agua_fria" || eg(ig)) return; hg.forEach(function (jg) { if (!$f && N(jg[0], jg[1], ig.a, ig.b) < dg + ig.r + P.passeLivre) { $f = true; if (Nf.indexOf(ig.id) < 0) Nf.push(ig.id); } }); }); }
if (!$f && (Sb(fg, gg, dg, eg) || Sb(gg, L(Kf.x, If.y, Kf.z), dg, eg) || Sb(L(Xf.x, Jf, Xf.z), fg, dg, eg))) $f = true;
if (!$f) {
return { Q: { x: Xf.x, z: Xf.z }, yH: Zf, D: Xf.D, rebaixo: true };
}
}
}
return null;
}
function pc(If) {
var Jf = f();
try { var Kf = Jf && Jf.facesNo ? Jf.facesNo({ tipo: "joelho90", material: "pvc_soldavel", dn: If, sistema: "agua_fria" }, [{ d: [1, 0, 0], chega: true, dn: If }, { d: [0, -1, 0], chega: false, dn: If }]) : null; if (Kf && typeof Kf[0] === "number" && typeof Kf[1] === "number" && isFinite(Kf[0]) && isFinite(Kf[1]) && Kf[0] > 0 && Kf[1] > 0) return Math.max(Kf[0], Kf[1]); } catch (Lf) {}
return null;
}
function qc(If, Jf, Kf, Lf, Mf) {
var Nf = [[0, 0], [Mf, 0], [-Mf, 0], [0, Mf], [0, -Mf]];
function Of(Sf) { return Nf.every(function (Tf) { var Uf = If + Tf[0], Vf = Jf + Tf[1]; return ta(Cb, Uf, Vf, Sf) || pa(Cb, Uf, Vf, Sf, 0) || sa(Cb, Uf, Vf, Sf); }); }
for (var Pf = Kf + F / 2; Pf < Lf - B; Pf += F) if (!Of(Pf)) return Pf;
var Qf = Kf + 0.01, Rf = Lf - 0.01;
if (Rf > Qf && !Of(Qf)) return Qf;
if (Rf > Qf && !Of(Rf)) return Rf;
return null;
}
var rc = [];
function sc(If) {
var Jf = { x: If.x, z: If.z }, Kf = I(If.dnCol), Lf = pc(If.dnCol), Mf = If.y, Nf = If.passeAf = If.passeAf || [];
if (Lf == null) return null;
var Of = hb._int.paredeDe(db, Jf, Mf - 0.05);
if (!Of) return null;
var Pf = Of.p2.x - Of.p1.x, Qf = Of.p2.z - Of.p1.z, Rf = Math.sqrt(Pf * Pf + Qf * Qf); if (Rf < B) return null;
var Sf = { x: Pf / Rf, z: Qf / Rf }, Tf = (Jf.x - Of.p1.x) * Sf.x + (Jf.z - Of.p1.z) * Sf.z, Uf = 0, Vf = [];
for (var Wf = Math.ceil((2 * Lf) / 0.05 - B) * 0.05; Wf <= P.deslocaMax + B; Wf = z(Wf + 0.05)) [1, -1].forEach(function (kg) {
var lg = Tf + kg * Wf; if (lg < Uf || lg > Rf - Uf) return;
Vf.push({ x: z(Jf.x + kg * Wf * Sf.x), z: z(Jf.z + kg * Wf * Sf.z), D: Wf });
});
var Xf = function (kg) { return kg.id === If.trecho; };
for (var Yf = 0; Yf < Vf.length; Yf++) {
var Zf = Vf[Yf], _f = oa(Cb, Zf, Zf, Kf, Db);
if (!(_f > -Infinity) || _f <= Mf + 2 * Lf) continue;
if (qc(Zf.x, Zf.z, Mf, _f, Kf) != null) continue;
var $f = Math.max(1, Math.ceil(Zf.D / 0.05)), ag = false;
for (var bg = 0; bg <= $f && !ag; bg++) {
var cg = Zf.x + (Jf.x - Zf.x) * bg / $f, dg = Zf.z + (Jf.z - Zf.z) * bg / $f;
[[0, Mf - Kf], [0, Mf], [0, Mf + Kf], [Kf, Mf], [-Kf, Mf]].forEach(function (kg) {
var lg = cg - Sf.z * kg[0], mg = dg + Sf.x * kg[0], ng = kg[1];
if (!ag && (ta(Cb, lg, mg, ng) || !pa(Cb, lg, mg, ng, 0))) ag = true;
});
}
if (ag) continue;
var eg = L(Zf.x, _f, Zf.z), fg = L(Zf.x, Mf, Zf.z), gg = L(Jf.x, Mf, Jf.z), hg = [[eg, fg], [fg, gg]], ig = [];
Lb.forEach(function (kg) { if (kg.sistema !== "agua_fria" || Xf(kg)) return; hg.forEach(function (lg) { if (ig.indexOf(kg.id) < 0 && N(lg[0], lg[1], kg.a, kg.b) < Kf + kg.r + P.passeLivre) { ig.push(kg.id); if (Nf.indexOf(kg.id) < 0) Nf.push(kg.id); } }); });
rc.forEach(function (kg) { hg.forEach(function (lg) { if (!ag && N(lg[0], lg[1], kg.a, kg.b) < Kf + kg.r + P.passeLivre) ag = true; }); });
Lb.forEach(function (kg) {
if (ag || !kg.a || !kg.b || kg.volume || kg.sistema === "agua_fria" || Xf(kg)) return;
var lg = (kg.sistema === "esgoto" || kg.sistema === "ventilacao") ? Math.max(pb, w(jb.afastamento, 0.10)) : pb;
hg.forEach(function (mg) { if (!ag && N(mg[0], mg[1], kg.a, kg.b) - Kf - w(kg.r, 0) < lg - C) ag = true; });
});
if (ag) continue;
if (ig.length) {
var jg = function (kg) { return Xf(kg) || ig.indexOf(kg.id) >= 0; };
if (!If.reserva && !Sb(eg, fg, Kf, jg) && !Sb(fg, gg, Kf, jg)) If.reserva = { espera: If.trecho, Q: { x: Zf.x, z: Zf.z }, E: { x: Jf.x, z: Jf.z }, y0: Mf, y1: _f, r: Kf, folga: P.passeLivre, D: Zf.D, ramais: ig.slice() };
continue;
}
if (Sb(eg, fg, Kf, Xf) || Sb(fg, gg, Kf, Xf)) continue;
hg.forEach(function (kg) { rc.push({ a: kg[0], b: kg[1], r: Kf }); });
return { Q: { x: Zf.x, z: Zf.z }, yH: Mf, D: Zf.D, desloc: true };
}
return null;
}
function tc(If) {
var Jf = I(If.dnCol), Kf = L(If.x, If.y, If.z), Lf = null;
ab.forEach(function (Mf) {
if (Mf === If || !Mf.passe || !Mf.passe.desloc || Math.abs(Mf.y - If.y) > tb) return;
var Nf = [L(Mf.x, Mf.y, Mf.z)];
if (Mf.opOrig && Mf.opOrig.p1 && Mf.opOrig.p2) { var Of = Mf.ponta === "p2" ? Mf.opOrig.p1 : Mf.opOrig.p2; if (Math.abs(Of.y - If.y) <= tb) Nf.push(L(Of.x, Of.y, Of.z)); }
Nf.forEach(function (Pf) {
var Qf = Pf.x - Kf.x, Rf = Pf.z - Kf.z, Sf = Math.sqrt(Qf * Qf + Rf * Rf);
if (!(Sf > 2 * tb) || Sf > P.deslocaMax + B || (Math.abs(Qf) > tb && Math.abs(Rf) > tb)) return;
var Tf = Math.max(1, Math.ceil(Sf / 0.05)), Uf = false;
for (var Vf = 0; Vf <= Tf && !Uf; Vf++) {
var Wf = Kf.x + Qf * Vf / Tf, Xf = Kf.z + Rf * Vf / Tf, Yf = Qf / Sf, Zf = Rf / Sf;
[[0, -Jf], [0, 0], [0, Jf], [Jf, 0], [-Jf, 0]].forEach(function ($f) { var ag = Wf - Zf * $f[0], bg = Xf + Yf * $f[0], cg = If.y + $f[1]; if (!Uf && (ta(Cb, ag, bg, cg) || !pa(Cb, ag, bg, cg, 0))) Uf = true; });
}
if (Uf) return;
var _f = function ($f) { return $f.id === If.trecho || $f.id === Mf.trecho; };
if (Sb(Kf, Pf, Jf, _f)) return;
if (!Lf || Sf < Lf.L) Lf = { T: Pf, L: Sf, mae: Mf.trecho, dn: Mf.dnCol };
});
});
return Lf;
}
ab.forEach(function (If) {
if (If.fonte || If.predio) return;
var Jf = I(If.dnCol), Kf = oa(Cb, If.L, If.L, Jf, Db);
if (!(Kf > -Infinity) || If.y > Db - qb - tb) return;
if (nc(If.x, If.z, If.y, Kf) == null) return;
var Lf = (P.passeEnchimento ? oc(If, Kf) : null) || sc(If);
if (Lf) { If.passe = Lf; If.L = { x: Lf.Q.x, z: Lf.Q.z }; }
else If._semQ = true;
});
ab.forEach(function (If) { if (If._semQ) { var Jf = tc(If); if (Jf) If.teDesloc = Jf; } });
var uc = ab.filter(function (If) { return If.teDesloc; });
ab = ab.filter(function (If) { return !If.teDesloc; });
ab.sort(function (If, Jf) { return J(If.L, Zb) - J(Jf.L, Zb); });
function vc(If, Jf, Kf, Lf) {
var Mf = If.y + 2 * qb + tb, Nf = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }], Of = [0.15, 0.25, 0.35, 0.5];
for (var Pf = 0; Pf < Of.length; Pf++) for (var Qf = 0; Qf < Nf.length; Qf++) {
var Rf = { x: z(If.x + Nf[Qf].x * Of[Pf]), z: z(If.z + Nf[Qf].z * Of[Pf]) };
for (var Sf = z(Jf - 0.10); Sf >= Mf - B; Sf = z(Sf - 0.05)) {
var Tf = L(If.x, Jf, If.z), Uf = L(Rf.x, Jf, Rf.z), Vf = L(Rf.x, Sf, Rf.z), Wf = L(If.x, Sf, If.z), Xf = L(If.x, If.y, If.z);
if (Sb(Tf, Uf, Kf, Lf) || Sb(Uf, Vf, Kf, Lf) || Sb(Vf, Wf, Kf, Lf) || Sb(Wf, Xf, Kf, Lf)) continue;
var Yf = false;
[[Uf, Vf], [Vf, Wf], [Wf, Xf]].forEach(function (Zf) { Lb.forEach(function (_f) { if (!Yf && !Lf(_f) && N(Zf[0], Zf[1], _f.a, _f.b) - Kf - _f.r < ((_f.sistema === "esgoto" || _f.sistema === "ventilacao") ? Math.max(pb, w(jb.afastamento, 0.10)) : pb) - C) Yf = true; }); });
if (Yf) continue;
return { a1: Tf, a2: Uf, a3: Vf, a4: Wf, yJ: Sf, Q: Rf };
}
}
return null;
}
function wc(If) {
Mb = dc.slice();
var Jf = [{ a: { x: Zb.x, z: Zb.z }, b: { x: Zb.x, z: Zb.z } }], Kf = [], Lf = [];
function Mf(Cg) {
var Dg = J(Cg, Zb) <= B * 10 ? (Cc ? 1 : (cc ? 2 : 1)) : 0;
Jf.forEach(function (Eg) { if (J(Eg.a, Eg.b) < B) return; if (J(Eg.a, Cg) <= B * 10 || J(Eg.b, Cg) <= B * 10) Dg++; });
Kf.forEach(function (Eg) { if (J(Eg.L, Cg) <= B * 10) Dg++; });
return Dg;
}
function Nf(Cg, Dg, Eg, Fg) {
var Gg = Eg.x - Dg.x, Hg = Eg.z - Dg.z, Ig = Math.sqrt(Gg * Gg + Hg * Hg), Jg = 0; if (Ig < B) return 0;
If.forEach(function (Kg) {
if (Kg === Cg) return; var Lg = (Kg.passe && Kg.passe.Q) || Kg.L, Mg = Math.max(0, Math.min(1, ((Lg.x - Dg.x) * Gg + (Lg.z - Dg.z) * Hg) / (Ig * Ig))), Ng = J(Lg, { x: Dg.x + Gg * Mg, z: Dg.z + Hg * Mg });
if (Ng <= B * 10) { var Og = Mg * Ig, Pg = Ig - Og; if ((Og > B * 10 && Og < qb - B) || (Pg > B * 10 && Pg < qb - B)) Jg++; }
else if (Ng < Fg + I(Kg.dnCol) + pb - C) Jg++;
});
return Jg;
}
var Of = P.tocoMin + rb;
If.forEach(function (Cg) {
var Dg = I(Cg.dnCol), Eg = null;
Jf.forEach(function (Kg, Lg) {
var Mg = [Kg.a, Kg.b], Ng = Kg.b.x - Kg.a.x, Og = Kg.b.z - Kg.a.z, Pg = Ng * Ng + Og * Og;
if (Pg > B) { var Qg = ((Cg.L.x - Kg.a.x) * Ng + (Cg.L.z - Kg.a.z) * Og) / Pg, Rg = Math.sqrt(Pg);
[0, 1, -1, 2, -2, 3, -3].forEach(function (Sg) { var Tg = Qg + Sg * rb / Rg; if (Tg > B && Tg < 1 - B) Mg.push({ x: z(Kg.a.x + Ng * Tg), z: z(Kg.a.z + Og * Tg) }); });
[Of, Of + 2 * rb].forEach(function (Sg) { if (Rg >= 2 * Sg - B) [Sg / Rg, 1 - Sg / Rg].forEach(function (Tg) { Mg.push({ x: z(Kg.a.x + Ng * Tg), z: z(Kg.a.z + Og * Tg) }); }); });
}
Mg.forEach(function (Sg) {
if (Mf(Sg) >= 3) return;
var Tg = 0; [Kg.a, Kg.b].forEach(function (Vg) { var Wg = J(Sg, Vg); if (Wg <= B * 10 || Pg <= B) return; Tg += Wg < qb - B ? jc : (Wg < P.tocoMin - B ? kc : 0); });
var Ug = Math.abs(Sg.x - Cg.L.x) < B || Math.abs(Sg.z - Cg.L.z) < B ? [[Sg, Cg.L]] : [[Sg, { x: Cg.L.x, z: Sg.z }, Cg.L], [Sg, { x: Sg.x, z: Cg.L.z }, Cg.L]];
if (zc && Ug.length === 2 && Math.abs(Sg.z - Cg.L.z) < Math.abs(Sg.x - Cg.L.x)) Ug.reverse();
P.zDesvios.forEach(function (Vg) { [1, -1].forEach(function (Wg) { var Xg = Wg * Vg * rb;
Ug.push([Sg, { x: Sg.x + Xg, z: Sg.z }, { x: Sg.x + Xg, z: Cg.L.z }, Cg.L]); Ug.push([Sg, { x: Sg.x, z: Sg.z + Xg }, { x: Cg.L.x, z: Sg.z + Xg }, Cg.L]); }); });
[1, -1].forEach(function (Vg) { var Wg = z($a.c.z + Vg * lc), Xg = z($a.c.x + Vg * lc);
Ug.push([Sg, { x: Sg.x, z: Wg }, { x: Cg.L.x, z: Wg }, Cg.L]); Ug.push([Sg, { x: Xg, z: Sg.z }, { x: Xg, z: Cg.L.z }, Cg.L]); });
Ug.forEach(function (Vg) {
var Wg = Tg, Xg = true;
for (var Yg = 1; Yg < Vg.length && Xg; Yg++) {
var Zg = L(Vg[Yg - 1].x, Db, Vg[Yg - 1].z), _g = L(Vg[Yg].x, Db, Vg[Yg].z), $g = J(Zg, _g); if ($g < B) continue;
if ($g < qb - B) { Xg = false; break; }
if (Sb(Zg, _g, Math.max(Dg, Vb), null)) { Xg = false; break; }
yc = true; var ah = Sb(Zg, _g, Math.max(Dg, Vb), null); yc = false;
if (ah) Wg += hc;
Wg += $g + jc * Nf(Cg, Zg, _g, Dg);
if ($g < P.tocoMin - B) Wg += kc;
}
Wg += (Vg.length - 2) * gc;
if (Xg && (!Eg || Wg < Eg.custo - B)) Eg = { custo: Wg, cam: Vg, seg: Lg, q: Sg };
});
});
});
if (!Eg) { Lf.push(Cg); return; }
var Fg = Jf[Eg.seg], Gg = Eg.q;
if (J(Gg, Fg.a) > B && J(Gg, Fg.b) > B) Jf.splice(Eg.seg, 1, { a: Fg.a, b: { x: Gg.x, z: Gg.z } }, { a: { x: Gg.x, z: Gg.z }, b: Fg.b });
for (var Hg = 1; Hg < Eg.cam.length; Hg++) {
var Ig = Eg.cam[Hg - 1], Jg = Eg.cam[Hg]; if (J(Ig, Jg) < B) continue;
Jf.push({ a: { x: Ig.x, z: Ig.z }, b: { x: Jg.x, z: Jg.z } });
Mb.push({ a: L(Ig.x, Db, Ig.z), b: L(Jg.x, Db, Jg.z), r: Math.max(Dg, Vb), sistema: "agua_fria", id: "barrilete" });
}
Kf.push(Cg);
});
var Pf = { semCaminho: Lf, folhas: Kf };
if (!Kf.length) return Pf;
Kf.forEach(function (Cg) {
for (var Dg = 0; Dg < Jf.length; Dg++) {
var Eg = Jf[Dg], Fg = Eg.b.x - Eg.a.x, Gg = Eg.b.z - Eg.a.z, Hg = Fg * Fg + Gg * Gg; if (!(Hg > B)) continue;
var Ig = ((Cg.L.x - Eg.a.x) * Fg + (Cg.L.z - Eg.a.z) * Gg) / Hg, Jg = { x: Eg.a.x + Fg * Ig, z: Eg.a.z + Gg * Ig };
if (Ig > B && Ig < 1 - B && J(Jg, Cg.L) <= B * 10) { Jf.splice(Dg, 1, { a: Eg.a, b: { x: Cg.L.x, z: Cg.L.z } }, { a: { x: Cg.L.x, z: Cg.L.z }, b: Eg.b }); break; }
}
});
var Qf = [], Rf = [];
function Sf(Cg) { for (var Dg = 0; Dg < Qf.length; Dg++) if (J(Qf[Dg], Cg) <= B * 10) return Dg; Qf.push({ x: Cg.x, z: Cg.z, e: [] }); return Qf.length - 1; }
Jf.forEach(function (Cg) { if (J(Cg.a, Cg.b) < B) { Sf(Cg.a); return; } var Dg = Sf(Cg.a), Eg = Sf(Cg.b); Rf.push({ a: Dg, b: Eg, L: J(Cg.a, Cg.b) }); Qf[Dg].e.push(Rf.length - 1); Qf[Eg].e.push(Rf.length - 1); });
var Tf = Sf(Zb), Uf = {};
Kf.forEach(function (Cg) { Cg.n = Sf(Cg.L); Uf[Cg.n] = Cg; });
var Vf = {}, Wf = [Tf], Xf = {}, Yf = {}; Xf[Tf] = 1; Yf[Tf] = 0;
for (var Zf = 0; Zf < Wf.length; Zf++) Qf[Wf[Zf]].e.forEach(function (Cg) { var Dg = Rf[Cg], Eg = Dg.a === Wf[Zf] ? Dg.b : Dg.a; if (Xf[Eg]) return; Xf[Eg] = 1; Vf[Eg] = { de: Wf[Zf], e: Cg }; Yf[Eg] = Yf[Wf[Zf]] + Dg.L; Wf.push(Eg); });
function _f(Cg) { return Qf[Cg].e.map(function (Dg) { var Eg = Rf[Dg]; return Eg.a === Cg ? Eg.b : Eg.a; }).filter(function (Dg) { return Vf[Dg] && Vf[Dg].de === Cg; }); }
var $f = {};
for (var ag = Wf.length - 1; ag >= 0; ag--) { var bg = Wf[ag], cg = Uf[bg] ? Uf[bg].dnCol : 0; _f(bg).forEach(function (Cg) { cg = Math.max(cg, $f[Cg] || 0); }); $f[bg] = cg; }
var dg = {};
Wf.forEach(function (Cg) { dg[Cg] = -Infinity; });
function eg(Cg, Dg) { var Eg = Cg + Dg; return Db >= Eg - B && Db < Eg + H ? Db : Eg + H; }
Rf.forEach(function (Cg) { var Dg = Qf[Cg.a], Eg = Qf[Cg.b], Fg = I(Math.max($f[Cg.a] || 0, $f[Cg.b] || 0) || Ub), Gg = oa(Cb, Dg, Eg, Fg, Db); if (Gg > -Infinity) { var Hg = eg(Gg, Fg); dg[Cg.a] = Math.max(dg[Cg.a], Hg); dg[Cg.b] = Math.max(dg[Cg.b], Hg); } });
var fg = oa(Cb, { x: Xb.x, z: Xb.z }, { x: Zb.x, z: Zb.z }, Vb, Db); if (fg > -Infinity) dg[Tf] = Math.max(dg[Tf], eg(fg, Vb));
Kf.forEach(function (Cg) {
Cg.sobe = !!(Bc && !Cg.fonte && Cg.y > Db - qb - tb);
if (Cg.fonte || Cg.sobe) return;
var Dg = Cg.dnCol ? pc(Cg.dnCol) : null;
dg[Cg.n] = Math.max(dg[Cg.n], Cg.y + Math.max(qb, Dg != null ? 2 * Dg : 0));
});
if (Ac) Kf.forEach(function (Cg) {
if (Cg.predio || Cg.fonte || Cg.sobe) return;
var Dg = I(Cg.dnCol), Eg = oa(Cb, Cg.L, Cg.L, Dg, Db), Fg = Eg > -Infinity ? Eg + Dg : Cg.y;
dg[Cg.n] = Math.max(dg[Cg.n], Math.max(Fg + pb, Cg.y + tb) + sb + qb + tb + H);
});
var gg = Db, hg = -Infinity, ig = Infinity;
Wf.forEach(function (Cg) {
if (!(dg[Cg] > -Infinity)) return;
hg = Math.max(hg, dg[Cg] + ub * Yf[Cg] - gg);
if (Yf[Cg] > B) ig = Math.min(ig, (gg - dg[Cg]) / Yf[Cg]); else if (dg[Cg] > gg + B) ig = -Infinity;
});
Pf.nos = Qf; Pf.arestas = Rf; Pf.iR = Tf; Pf.folhaDe = Uf; Pf.pai = Vf; Pf.ordem = Wf; Pf.dist = Yf; Pf.filhos = _f; Pf.dnNo = $f;
Pf.y0 = gg; Pf.faltaMax = hg; Pf.declMax = ig;
if (ig < 0) { Pf.baixa = true; return Pf; }
var jg = Math.min(ub, ig); Pf.decl = jg;
Pf.yDe = function (Cg) { return z(gg - jg * Yf[Cg]); };
var kg = [], lg = [Tf];
function mg(Cg, Dg, Eg) { var Fg = Dg.x - Cg.x, Gg = Dg.z - Cg.z, Hg = Eg.x - Dg.x, Ig = Eg.z - Dg.z; return Math.abs(Fg * Ig - Gg * Hg) < B * 10 && Fg * Hg + Gg * Ig > 0; }
while (lg.length) {
var ng = lg.pop();
_f(ng).forEach(function (Cg) {
var Dg = Cg, Eg = ng;
while (!Uf[Dg] && _f(Dg).length === 1 && mg(Qf[Eg], Qf[Dg], Qf[_f(Dg)[0]])) { Eg = Dg; Dg = _f(Dg)[0]; }
kg.push({ ini: ng, fim: Dg, prim: Cg, p1: L(Qf[ng].x, Pf.yDe(ng), Qf[ng].z), p2: L(Qf[Dg].x, Pf.yDe(Dg), Qf[Dg].z), dn: zb(Math.max($f[Cg] || Ub, yb, P.dnMinBarrilete)) });
lg.push(Dg);
});
}
Pf.cadeias = kg;
Mb = dc.slice().concat(kg.map(function (Cg) { return { a: Cg.p1, b: Cg.p2, r: I(Cg.dn), sistema: "agua_fria", id: "barrilete" }; }));
for (var og = 0; og < Kf.length; og++) {
var pg = Kf[og], qg = Pf.yDe(pg.n), rg = pg.passe ? pg.passe.Q : { x: pg.x, z: pg.z }, sg = L(rg.x, qg, rg.z), tg = pg.passe ? L(rg.x, pg.passe.yH, rg.z) : L(pg.x, pg.y, pg.z), ug = I(pg.dnCol);
pg.desvio = null;
var vg = function (Cg) { return Cg.id === pg.trecho; }, wg = Sb(sg, tg, ug, vg);
if (!wg && pg.passe) wg = Sb(tg, L(pg.x, pg.passe.yH, pg.z), ug, vg) || Sb(L(pg.x, pg.passe.yH, pg.z), L(pg.x, pg.y, pg.z), ug, vg);
if (wg && !pg.fonte && xc && !pg.passe) {
var xg = vc(pg, qg, ug, vg);
if (xg) {
pg.desvio = xg; pg.p1 = L(pg.x, xg.yJ, pg.z); pg.p2 = tg;
Mb.push({ a: xg.a1, b: xg.a2, r: ug, sistema: "agua_fria", id: "desvio-" + pg.trecho + "-1" }, { a: xg.a2, b: xg.a3, r: ug, sistema: "agua_fria", id: "desvio-" + pg.trecho + "-2" }, { a: xg.a3, b: xg.a4, r: ug, sistema: "agua_fria", id: "desvio-" + pg.trecho + "-3" }, { a: pg.p1, b: tg, r: ug, sistema: "agua_fria", id: "coluna-" + pg.trecho });
continue;
}
}
if (wg) { Pf.colunaFalha = { l: pg, com: wg.com }; return Pf; }
if (pg.fonte) {
if (qg > pg.y - tb) { Pf.colunaFalha = { l: pg, com: "a saída da caixa " + pg.sat.id + " (" + A(pg.y) + " m) está abaixo do coletor (" + A(qg) + " m): as caixas não estão no mesmo nível" }; return Pf; }
pg.p1 = L(pg.x, pg.y, pg.z); pg.p2 = sg;
Mb.push({ a: sg, b: tg, r: ug, sistema: "agua_fria", id: "coletor-" + pg.sat.id });
continue;
}
var yg = oa(Cb, pg.L, pg.L, ug, qg), zg = null;
if (pg.sobe || pg.passe) { }
else if (yg > -Infinity) for (var Ag = pg.y + G / 2; Ag < yg - B && !zg; Ag += G) {
var Bg = ta(Cb, pg.x, pg.z, Ag) || (P.passeEnchimento && sa(Cb, pg.x, pg.z, Ag));
if (!Bg && !hb._int.paredeDe(db, { x: pg.x, z: pg.z }, Ag) && !pa(Cb, pg.x, pg.z, Ag)) zg = Ag;
}
if (zg != null) { Pf.colunaFalha = { l: pg, com: "um cômodo (a " + A(zg) + " m a coluna sai da parede: o pavimento de cima não tem parede sobre a espera" + (v(pg.passeAf).length ? "; as paredes de cima perto dela já levam o ramal de água fria " + v(pg.passeAf).slice(0, 3).join(", ") + " a menos de " + A(P.passeLivre * 100).replace(",00", "") + " cm de folga da coluna (encostar nele ligaria as duas redes e fecharia um anel)" : "") + " — abra um shaft, desloque a espera para baixo de uma parede livre ou desvie o ramal de cima)" }; return Pf; }
pg.p1 = sg; pg.p2 = tg;
Mb.push({ a: sg, b: tg, r: ug, sistema: "agua_fria", id: "coluna-" + pg.trecho });
if (pg.passe) Mb.push({ a: tg, b: L(pg.x, pg.passe.yH, pg.z), r: ug, sistema: "agua_fria", id: "passe-" + pg.trecho }, { a: L(pg.x, pg.passe.yH, pg.z), b: L(pg.x, pg.y, pg.z), r: ug, sistema: "agua_fria", id: "passe-" + pg.trecho + "-d" });
}
return Pf;
}
var xc = false;
var yc = false;
var zc = false;
var Ac = false, Bc = false, Cc = false;
function Dc(If, Jf, Kf, Lf) {
Db = If; dc = Jf; Ac = !!Kf; Bc = !!Lf;
var Mf = Jf.some(function (Vf) { return Vf.id === "tomada"; }), Nf = null;
var Of = Mf ? [{ raiz: false, af: true }, { raiz: true, af: true }, { raiz: true, af: true, curta: true }, { raiz: false, af: false }] : [{ raiz: false, af: false }], Pf = null;
function Qf(Vf) {
Cc = Vf.raiz; zc = !!Vf.curta; hc = Vf.af ? ic : 0;
var Wf = ab.slice(), Xf = [], Yf = null;
for (var Zf = 0; Zf <= ab.length; Zf++) {
Yf = wc(Wf);
if (!Yf.colunaFalha) break;
Xf.push({ l: Yf.colunaFalha.l, com: Yf.colunaFalha.com });
Wf = Wf.filter(function (eg) { return eg !== Yf.colunaFalha.l; });
}
Yf.colunasFora = Xf;
var _f = 0, $f = 0; yc = true;
v(Yf.cadeias).forEach(function (eg) { if (K(eg.p1, eg.p2) < P.tocoMin - B) _f++; var fg = Sb(eg.p1, eg.p2, Vb, null); if (fg && (fg.sistema === "esgoto" || fg.sistema === "ventilacao")) $f++; });
yc = false;
var ag = 0, bg = v(Yf.cadeias), cg = Mf ? Jf.filter(function (eg) { return eg.id === "tomada"; })[0].b : null;
function dg(eg, fg, gg) { return J(eg, fg) > tb && J(eg, gg) > tb && N(L(eg.x, 0, eg.z), L(eg.x, 0, eg.z), L(fg.x, 0, fg.z), L(gg.x, 0, gg.z)) < 2 * Vb; }
bg.forEach(function (eg, fg) {
if (J(eg.p1, eg.p2) <= tb) return;
if (cg && dg(cg, eg.p1, eg.p2) && !(N(L(cg.x, 0, cg.z), L(cg.x, 0, cg.z), L(eg.p1.x, 0, eg.p1.z), L(eg.p2.x, 0, eg.p2.z)) < B)) ag++;
bg.forEach(function (gg, hg) {
if (hg <= fg || J(gg.p1, gg.p2) <= tb || [eg.p1, eg.p2].some(function (ig) { return J(ig, gg.p1) <= tb || J(ig, gg.p2) <= tb; })) return;
if (N(L(eg.p1.x, 0, eg.p1.z), L(eg.p2.x, 0, eg.p2.z), L(gg.p1.x, 0, gg.p1.z), L(gg.p2.x, 0, gg.p2.z)) < 2 * Vb) ag++;
});
});
return { P: Yf, nota: Xf.length * 1000 + v(Yf.semCaminho).length * 1000 + (Yf.baixa ? 1e6 : 0) + (Yf.faltaMax > 1 / y ? 1e5 : 0) + ag * 50 + _f + Math.min($f, 99) / 1000 };
}
var Rf = null, Sf = [];
for (var Tf = 0; Tf < Of.length; Tf++) {
if (Of[Tf].raiz && Pf.nota < B) { Sf.push(Pf.nota); continue; }
var Uf = Qf(Of[Tf]); Rf = Tf; Sf.push(Uf.nota);
if (!Pf || Uf.nota < Pf.nota - B) Pf = { nota: Uf.nota, P: Uf.P, tv: Tf };
}
if (Of.length > 1 && Sf[Sf.length - 1] >= 1000) Pf = { tv: Of.length - 1 };
Nf = Pf.tv === Rf ? (Pf.P || Qf(Of[Pf.tv]).P) : Qf(Of[Pf.tv]).P;
Nf._args = [If, Jf, Kf, Lf]; Nf.nota = Pf.nota != null ? Pf.nota : Sf[Sf.length - 1];
return Nf;
}
var Ec = dc.slice(), Fc, Gc = null;
if (cb.satelite) Fc = { baixa: false, folhas: [], colunasFora: [], semCaminho: [], cadeias: [], decl: w(cb.satelite.decl, ub), y0: $a.S.y, faltaMax: -1, iR: 0, yDe: function () { return $a.S.y; }, filhos: function () { return []; } };
else Fc = Dc($a.S.y, Ec);
function Hc(If) { return If.filter(function (Jf) { return !Jf.fonte; }).length; }
var Ic = !Fc.baixa && !Fc.colunaFalha && Hc(Fc.folhas) ? Dc($a.S.y, Ec, true) : null;
var Jc = null;
if (!cb.satelite && !Fc.baixa && !Hc(Fc.folhas) && ab.some(function (If) { return !If.fonte; })) {
ab.filter(function (If) { return !If.fonte; }).forEach(function (If) {
var Jf = I(If.dnCol), Kf = oa(Cb, If.L, If.L, Jf, $a.S.y), Lf = Kf > -Infinity ? Kf + Jf : If.y, Mf = Math.max(If.y + qb, Math.max(Lf + pb, If.y + tb) + sb + qb + tb + H);
Jc = Jc == null ? Mf : Math.max(Jc, Mf);
});
if (Jc != null) Jc = z(Math.ceil(Jc / P.passoSubir - B) * P.passoSubir);
}
var Kc = Ic && !Ic.baixa && !Ic.colunaFalha && Hc(Ic.folhas) === Hc(Fc.folhas) && Ic.faltaMax < -Z(Ub);
if (Kc || (Jc != null && Jc < $a.S.y - Z(Ub))) {
var Lc = Kc ? z(Ic.y0 + Ic.faltaMax) : Jc, Mc = L(Zb.x, $a.S.y, Zb.z), Nc = L(Zb.x, Lc, Zb.z);
var Oc = Sb(Mc, Nc, Vb, function (If) { return If.volume && If.id === $a.id; });
if (!Oc) {
var Pc = Hc(Fc.folhas), Qc = Fc.semCaminho.length, Rc = Fc.colunasFora.length;
var Sc = true, Tc = false;
function sobEsgoto(If) {
return Lb.filter(function (Jf) {
if (Jf.sistema !== "esgoto" && Jf.sistema !== "pluvial" || J(Jf.a, Jf.b) <= tb || Math.abs(Jf.a.y - Jf.b.y) > J(Jf.a, Jf.b)) return false;
var Kf = Math.min(Jf.a.y, Jf.b.y), Lf = (Jf.a.x + Jf.b.x) / 2, Mf = (Jf.a.z + Jf.b.z) / 2; if (Kf <= If + B || Kf - Jf.r - (If + Vb) > P.faixaCruzamento) return false;
return !Cb.lajes.some(function (Nf) { return Nf.topo > If + B && Nf.topo < Kf && Lf >= Nf.x0 - B && Lf <= Nf.x1 + B && Mf >= Nf.z0 - B && Mf <= Nf.z1 + B; });
}).map(function (Jf) { return { a: L(Jf.a.x, If, Jf.a.z), b: L(Jf.b.x, If, Jf.b.z), r: Jf.r, sistema: Jf.sistema, id: Jf.id, sob: true }; });
}
function baseEm(If) { var Jf = Sc ? sobEsgoto(If.y) : []; if (Jf.length) Tc = true; return Ec.concat([{ a: Mc, b: If, r: Vb, sistema: "agua_fria", id: "tomada" }]).concat(Jf); }
var Uc = Lc, Vc = null, Wc = Nc;
var Xc = 10, Yc = null, Zc = null;
function serve(If) { return If && !If.baixa && !If.colunaFalha && Hc(If.folhas) >= Math.max(Pc, Kc ? 0 : 1) && If.semCaminho.length <= Qc && If.colunasFora.length <= Rc && !(If.faltaMax > 1 / y); }
for (var _c = 0; _c < 2 && !Yc; _c++) {
if (_c) { if (!Tc) break; Sc = false; Uc = Lc; Mb = Ec.slice(); }
for (var $c = 0; $c < Xc && Uc < $a.S.y - Z(Ub) + B; $c++) {
Wc = L(Zb.x, Uc, Zb.z);
if ($c > 0) Mb = Ec.slice();
if ($c > 0 && Sb(Mc, Wc, Vb, function (If) { return If.volume && If.id === $a.id; })) break;
Vc = Dc(Uc, baseEm(Wc), true);
if (Vc.baixa || Vc.colunaFalha) break;
if (Vc.faltaMax > 1 / y) { Uc = z(Math.ceil((Uc + Vc.faltaMax) * 100 - B) / 100); continue; }
if (!serve(Vc)) break;
Yc = Vc; Zc = Wc;
if (!(Vc.decl < ub - B)) break;
Uc = z(Uc + 0.02);
}
}
if (Yc && Vc !== Yc) { Mb = Ec.slice(); Wc = Zc; Vc = Dc(Zc.y, baseEm(Wc), true); }
if (Yc && serve(Vc)) { Fc = Vc; Gc = { a: Mc, b: Wc }; Mb = Mb.filter(function (If) { return !If.sob; }); }
} else mb(nb + ": a descida do barrilete até a laje (tomada vertical na saída) esbarra em " + Oc.com + " — o barrilete ficou na cota da saída (sem os 5 kPa da NBR 5626:2020 6.9.3); gire a caixa (a saída para o lado livre) e trace de novo", [$a.id, Oc.com],
{ tipo: "ops", ops: [{ op: "instancia", id: $a.id, rotY: z($a.rot + Math.PI / 2) }], texto: "girar a caixa 90° (a saída para outro lado)" });
}
if (!Gc && !cb.satelite && Gb.length && ab.some(function (If) { return !If.fonte; })) {
var ad = Hc(Fc.folhas), bd = Fc.semCaminho.length, cd = ab.filter(function (If) { return !If.fonte; }).length;
if (ad < cd) {
var dd = Zb.x, ed = Zb.x, fd = Zb.z, gd = Zb.z;
ab.forEach(function (If) { dd = Math.min(dd, If.x); ed = Math.max(ed, If.x); fd = Math.min(fd, If.z); gd = Math.max(gd, If.z); });
var hd = -Infinity;
Cb.lajes.forEach(function (If) { if (If.topo < $a.S.y - Z(Ub) && If.x1 >= dd && If.x0 <= ed && If.z1 >= fd && If.z0 <= gd) hd = Math.max(hd, If.topo); });
if (hd > -Infinity) {
var id = null, jd = L(Zb.x, $a.S.y, Zb.z);
var kd = P.entreforroSobe.map(function (If) { return { y: z(hd + Vb + H + If), fa: If }; });
v(Eb.vigas).forEach(function (If) { var Jf = w(If.topo, 0), Kf = z(Jf + Vb + H + C * 2); if (Jf > hd + B && Kf < $a.S.y - Z(Ub) && Math.max(If.p1.x, If.p2.x) >= dd - 1 && Math.min(If.p1.x, If.p2.x) <= ed + 1 && Math.max(If.p1.z, If.p2.z) >= fd - 1 && Math.min(If.p1.z, If.p2.z) <= gd + 1 && !kd.some(function (Lf) { return Math.abs(Lf.y - Kf) < 0.01; })) kd.push({ y: Kf, fa: z(Kf - hd - Vb - H), sobreViga: If.id }); });
kd.sort(function (If, Jf) { return (If.sobreViga ? 1 : 0) - (Jf.sobreViga ? 1 : 0) || (If.sobreViga ? If.y - Jf.y : 0); });
kd.forEach(function (If) {
if (id && id.todas) return;
var Jf = If.fa, Kf = If.y, Lf = L(Zb.x, Kf, Zb.z);
Mb = Ec.slice();
if (Sb(jd, Lf, Vb, function (Of) { return Of.volume && Of.id === $a.id; })) return;
var Mf = Dc(Kf, Ec.concat([{ a: jd, b: Lf, r: Vb, sistema: "agua_fria", id: "tomada" }]), false, true);
var Nf = Hc(Mf.folhas);
if (Mf.baixa || Mf.colunaFalha) return;
if (Nf > ad && (!id || Nf > id.nf)) id = { P: Mf, yPl: Kf, At: jd, Ab: Lf, nf: Nf, fa: Jf, todas: Nf >= cd };
});
if (id) {
Fc = Dc(id.yPl, Ec.concat([{ a: id.At, b: id.Ab, r: Vb, sistema: "agua_fria", id: "tomada" }]), false, true);
Gc = { a: id.At, b: id.Ab };
kb.planoLaje = { y: id.yPl, lajeTopo: hd, ligadas: id.nf, de: cd };
kb.decisoes.push({ id: "bar.plano_laje", texto: nb + ": a cobertura impede o barrilete horizontal no nível da caixa — a saída DESCE pela coluna de distribuição (DN " + Ub + ", com o registro geral logo na saída) até o plano sobre a laje (topo da laje " + A(hd) + " m; tubo a " + A(id.yPl) + " m, abaixo do telhado) e distribui ali; cada coluna desce embutida até a espera" + (Fc.folhas.some(function (If) { return If.sobe; }) ? " (onde a espera fica acima do plano a coluna sobe embutida na parede)" : "") + ". Ligadas " + id.nf + " de " + cd + " esperas." });
} else { ab.forEach(function (If) { If.sobe = false; }); }
}
}
}
if ((!Gc || (Fc.semCaminho.length || Fc.colunasFora.length)) && !cb.satelite) {
var ld = ab.filter(function (If) { return !If.fonte; }).length, md = Hc(Fc.folhas);
if (ld && md < ld) {
var nd = Math.max.apply(null, ab.filter(function (If) { return !If.fonte; }).map(function (If) { return If.y; })) + qb + pb;
var od = null, pd = L(Zb.x, $a.S.y, Zb.z);
for (var qd = z($a.S.y - Math.max(0.1, Z(Ub))); qd >= nd - B && (!od || od.n < ld); qd = z(qd - 0.1)) {
var rd = L(Zb.x, qd, Zb.z);
if (Sb(pd, rd, Vb, function (If) { return If.volume && If.id === $a.id; })) break;
var sd = Dc(qd, Ec.concat([{ a: pd, b: rd, r: Vb, sistema: "agua_fria", id: "tomada" }]), true);
if (sd.baixa || sd.colunaFalha) continue;
var td = Hc(sd.folhas);
if (td > md && (!od || td > od.n)) od = { y: qd, n: td, Ab: rd };
}
if (od) {
Fc = Dc(od.y, Ec.concat([{ a: pd, b: od.Ab, r: Vb, sistema: "agua_fria", id: "tomada" }]), true);
Gc = { a: pd, b: od.Ab };
kb.decisoes.push({ id: "bar.desvio_plano", texto: nb + ": o plano da saída (" + A($a.S.y) + " m) tinha tubo, equipamento ou viga no caminho de " + (ld - md) + " espera(s) — a saída DESCE pela coluna de distribuição (DN " + Ub + ", com o registro geral logo na saída) até " + A(od.y) + " m e o barrilete corre ali, abaixo do obstáculo; ligadas " + od.n + " de " + ld + " esperas" });
}
}
}
kb.semTomada = !!(Ic && !Gc); kb.notaPlano = w(Fc.nota, 0);
if (Ic && !Gc) Fc = Dc($a.S.y, Ec);
if (!cb.satelite && Fc._args && v(Fc.colunasFora).some(function (If) { return !If.l.fonte; })) {
xc = true;
var ud = Dc(Fc._args[0], Fc._args[1], Fc._args[2], Fc._args[3]);
xc = false;
if (!ud.baixa && !ud.colunaFalha && Hc(ud.folhas) > Hc(Fc.folhas)) Fc = ud; else Fc = Dc(Fc._args[0], Fc._args[1], Fc._args[2], Fc._args[3]);
}
var vd = 2, wd = 2;
var xd = 5000, yd = 5000;
function zd(If, Jf) {
if (If.passe) return null;
var Kf = I(If.dnCol), Lf = Date.now(), Mf = L(If.x, If.y, If.z), Nf = z(If.y + qb + sb + 3 * tb);
var Of = function (zg) { return zg.id === If.trecho; };
var Pf = [], Qf = rb * wd;
function Rf(zg) {
Jf.forEach(function (Ag) {
var Bg = K(Ag.p1, Ag.p2); if (Bg < 2 * zg - B) return;
var Cg = (Ag.p2.x - Ag.p1.x) / Bg, Dg = (Ag.p2.y - Ag.p1.y) / Bg, Eg = (Ag.p2.z - Ag.p1.z) / Bg;
for (var Fg = zg; Fg <= Bg - zg + B; Fg += Qf) {
var Gg = L(Ag.p1.x + Cg * Fg, Ag.p1.y + Dg * Fg, Ag.p1.z + Eg * Fg);
if (Math.abs(Cg) > 0.99) Gg.x = z(Mf.x + Math.round((Gg.x - Mf.x) / Qf) * Qf); else if (Math.abs(Eg) > 0.99) Gg.z = z(Mf.z + Math.round((Gg.z - Mf.z) / Qf) * Qf);
if (Gg.y >= Nf - B) Pf.push({ p: Gg, u: { x: Cg, y: Dg, z: Eg }, dmin: Math.ceil((Kf + I(Ag.dn) + pb + 2 * C) / rb - B) * rb });
}
});
}
Rf(P.tocoMin); if (!Pf.length) Rf(qb);
if (!Pf.length) return null;
var Sf = Mf.x, Tf = Mf.x, Uf = Mf.z, Vf = Mf.z, Wf = 1.5;
Pf.forEach(function (zg) { Sf = Math.min(Sf, zg.p.x); Tf = Math.max(Tf, zg.p.x); Uf = Math.min(Uf, zg.p.z); Vf = Math.max(Vf, zg.p.z); });
Sf -= Wf; Tf += Wf; Uf -= Wf; Vf += Wf;
var Xf = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }], Yf = 4, Zf = 5;
var _f = [], $f = {}, ag = {}, bg = 0, cg = null, dg = 0.5;
Nb = Lb.concat(Mb).filter(function (zg) { return !(Math.max(zg.a.x, zg.b.x) + zg.r + dg < Sf || Math.min(zg.a.x, zg.b.x) - zg.r - dg > Tf || Math.max(zg.a.z, zg.b.z) + zg.r + dg < Uf || Math.min(zg.a.z, zg.b.z) - zg.r - dg > Vf); });
function eg(zg) { return Math.abs(zg.x - Mf.x) + Math.abs(zg.z - Mf.z) + Math.max(0, zg.y - Mf.y); }
function fg(zg, Ag) { return zg.f < Ag.f - B || (Math.abs(zg.f - Ag.f) <= B && zg.h < Ag.h); }
function gg(zg) { _f.push(zg); var Ag = _f.length - 1; while (Ag > 0) { var Bg = (Ag - 1) >> 1; if (fg(_f[Bg], _f[Ag])) break; var Cg = _f[Bg]; _f[Bg] = _f[Ag]; _f[Ag] = Cg; Ag = Bg; } }
function hg() { var zg = _f[0], Ag = _f.pop(); if (_f.length) { _f[0] = Ag; var Bg = 0; for (;;) { var Cg = 2 * Bg + 1, Dg = Cg + 1, Eg = Bg; if (Cg < _f.length && fg(_f[Cg], _f[Eg])) Eg = Cg; if (Dg < _f.length && fg(_f[Dg], _f[Eg])) Eg = Dg; if (Eg === Bg) break; var Fg = _f[Eg]; _f[Eg] = _f[Bg]; _f[Bg] = Fg; Bg = Eg; } } return zg; }
function ig(zg, Ag, Bg) {
var Cg = zg.x + "," + zg.y + "," + zg.z + ">" + Ag.x + "," + Ag.y + "," + Ag.z + (Bg ? "f" : "");
if (ag[Cg] === undefined) { yc = true; ag[Cg] = !Sb(zg, Ag, Kf, Bg ? Of : null); yc = false; }
return ag[Cg];
}
function jg(zg) { return zg.x + "," + Math.round(zg.y / 0.02) + "," + zg.z + "," + zg.d; }
function kg(zg) { var Ag = zg.fim ? "FIM" : jg(zg); if ($f[Ag] !== undefined && $f[Ag] <= zg.g + B) return; $f[Ag] = zg.g; zg.h = zg.fim ? 0 : eg(zg); zg.f = zg.g + vd * zg.h; gg(zg); }
Pf.forEach(function (zg) { kg({ x: zg.p.x, y: zg.p.y, z: zg.p.z, d: Zf, len: 0, g: 0, par: null, u: zg.u, dmin: zg.dmin }); });
while (_f.length && !cg) {
if (bg >= xd || (bg % 64 === 0 && Date.now() - Lf > yd)) break;
var lg = hg(), mg = lg.fim ? "FIM" : jg(lg);
if ($f[mg] !== undefined && $f[mg] < lg.g - B) continue;
if (lg.fim) { cg = lg; break; }
bg++;
if (Math.abs(lg.x - Mf.x) <= B * 10 && Math.abs(lg.z - Mf.z) <= B * 10 && lg.y >= Nf - B && (lg.d === Yf || lg.d === Zf || lg.len >= qb - B) && ig(lg, Mf, true))
kg({ fim: true, x: Mf.x, y: Mf.y, z: Mf.z, d: Yf, len: 0, g: lg.g + (lg.y - Mf.y) + (lg.d === Yf || lg.d === Zf ? 0 : gc + (lg.len < P.tocoMin - B ? kc : 0)), par: lg });
var ng = [];
for (var og = 0; og < 4; og++) {
var pg = Xf[og], qg = [Qf], rg = pg.x ? (Mf.x - lg.x) * pg.x : (Mf.z - lg.z) * pg.z;
if (rg > B && Math.abs(rg - Qf) > B) qg.push(z(rg));
if (lg.d === Zf) qg = [lg.dmin];
qg.forEach(function (zg) { ng.push({ d: og, x: z(lg.x + pg.x * zg), y: lg.y, z: z(lg.z + pg.z * zg), L: zg }); });
}
if (lg.y - Nf > B) {
var sg = lg.d === Zf ? lg.y - lg.dmin : lg.y - B * 10, tg = Math.floor((sg - Nf) / Qf + B * 10), ug = z(Nf + Math.max(0, tg) * Qf);
if (ug < lg.y - B) ng.push({ d: Yf, x: lg.x, y: ug, z: lg.z, L: lg.y - ug });
}
ng.forEach(function (zg) {
if (zg.x < Sf || zg.x > Tf || zg.z < Uf || zg.z > Vf) return;
if (lg.d === Zf && lg.u && zg.d !== Yf) { var Ag = Xf[zg.d]; if (Math.abs(lg.u.x * Ag.x + lg.u.z * Ag.z) > 0.99) return; }
var Bg = lg.d !== Zf && lg.d !== zg.d;
if (Bg && lg.len < qb - B) return;
if (!ig(L(lg.x, lg.y, lg.z), L(zg.x, zg.y, zg.z), false)) return;
var Cg = lg.g + zg.L + (Bg ? gc + (lg.len < P.tocoMin - B ? kc : 0) : 0);
kg({ x: zg.x, y: zg.y, z: zg.z, d: zg.d, len: Bg || lg.d === Zf ? zg.L : lg.len + zg.L, g: Cg, par: lg, u: null, dmin: lg.dmin });
});
}
Nb = null;
if (!cg) return null;
var vg = [], wg = cg;
while (wg) { vg.push({ x: wg.x, y: wg.y, z: wg.z, d: wg.d }); wg = wg.par; }
vg.reverse();
var xg = [vg[0]];
for (var yg = 1; yg < vg.length; yg++) {
if (yg === vg.length - 1 || vg[yg + 1].d !== vg[yg].d) xg.push(vg[yg]);
}
return { pts: xg.map(function (zg) { return L(zg.x, zg.y, zg.z); }), nos: bg };
}
if (!cb.satelite && !Fc.baixa && !Fc.colunaFalha && v(Fc.cadeias).length && v(Fc.folhas).length && v(Fc.semCaminho).some(function (If) { return !If.fonte; })) {
var Ad = []; Fc.astar = [];
Fc.semCaminho.forEach(function (If) {
var Jf = If.fonte ? null : zd(If, Fc.cadeias);
if (!Jf) { Ad.push(If); return; }
var Kf = Jf.pts[0], Lf = -1;
Fc.cadeias.forEach(function (Pf, Qf) { if (Lf < 0 && K(Pf.p1, Kf) > tb && K(Pf.p2, Kf) > tb && N(Kf, Kf, Pf.p1, Pf.p2) <= tb) Lf = Qf; });
if (Lf >= 0) {
var Mf = Fc.cadeias[Lf];
Fc.cadeias.splice(Lf, 1, { ini: Mf.ini, fim: -(Fc.astar.length + 1), prim: Mf.prim, p1: Mf.p1, p2: Kf, dn: Mf.dn }, { ini: Mf.ini, fim: Mf.fim, prim: Mf.prim, p1: Kf, p2: Mf.p2, dn: Mf.dn });
}
var Nf = I(If.dnCol);
for (var Of = 1; Of < Jf.pts.length; Of++) Mb.push({ a: Jf.pts[Of - 1], b: Jf.pts[Of], r: Nf, sistema: "agua_fria", id: "astar-" + If.trecho + "-" + Of });
Fc.astar.push({ l: If, pts: Jf.pts, nos: Jf.nos });
});
Fc.semCaminho = Ad;
}
Fc.colunasFora.forEach(function (If) {
if (If.l.fonte) { lb("bar.interligacao", nb + ": o coletor até a saída da caixa " + If.l.sat.id + " não fecha — " + If.com + "; essa caixa ficou fora do barrilete comum", [If.l.sat.id, $a.id]); return; }
lb("bar.coluna", nb + ": a coluna até a espera " + If.l.trecho + " esbarra em " + If.com + " — essa espera ficou fora do barrilete; desça à mão", [If.l.trecho, If.com]);
});
Fc.semCaminho.forEach(function (If) { if (If.fonte) { lb("bar.interligacao", nb + ": o coletor não acha caminho livre até a saída da caixa " + If.sat.id + " — tubo, caixa ou equipamento no caminho; essa caixa ficou fora do barrilete comum", [If.sat.id, $a.id]); return; } lb("bar.caminho", nb + ": o barrilete não acha caminho livre até a espera " + If.trecho + " (" + A(If.x) + "; " + A(If.y) + "; " + A(If.z) + ") — tubo, caixa ou equipamento no caminho no ático" + (Gb.length ? " (com telhado no modelo a horizontal tem de correr ABAIXO da cobertura, sobre a laje ou no entreforro: confira a altura da espera, do forro e da laje sob o telhado)" : "") + "; ligue à mão", [If.trecho, $a.id]); });
var Bd = false;
function Cd() { return { baixa: false, folhas: [], colunasFora: [], semCaminho: [], cadeias: [], decl: ub, y0: $a.S.y, faltaMax: -1, iR: 0, yDe: function () { return $a.S.y; }, filhos: function () { return []; } }; }
if (!cb.satelite && (!Fc.folhas.length || Fc.colunaFalha)) {
if (cb.secundaria) return kb;
Bd = true; Fc = Cd(); Gc = null; Mb = Ec.slice();
if (!kb.pendencias.length) lb("bar.sem_coluna", nb + ": nenhuma coluna de água fria ficou ligada ao barrilete — saída, extravasor, limpeza e boia foram ligados à caixa; ligue as esperas à mão (ou corrija o que impede) e monte de novo", [$a.id]);
}
var Dd = Fc.y0, Ed = Fc.faltaMax;
if (Fc.baixa) {
var Fd = Math.ceil((Ed + vb + P.margemSubir) / P.passoSubir - B) * P.passoSubir;
kb.subir = z(Fd);
lb("bar.caixa_baixa", nb + ": a saída (" + A(Dd) + " m) está abaixo do que o barrilete precisa para descer até as esperas sem subir no caminho (falta " + A(Ed) + " m, com a declividade de " + A(ub * 100) + " %; R-C10 — sem inflexão). Suba a caixa " + A(Fd) + " m (base a " + A($a.yb + Fd) + " m) e trace de novo",
[$a.id], { tipo: "ops", ops: [{ op: "instancia", id: $a.id, y: z($a.yb + Fd) }], texto: "subir a caixa " + A(Fd) + " m (base a " + A($a.yb + Fd) + " m)" });
var Gd = Ma(_a, $a, Fd, "A caixa está baixa para o barrilete descer até as esperas.", "");
var Hd = Gd.filter(function (If) { return If.acao; });
if (Hd.length) { var Id = kb.pendencias[kb.pendencias.length - 1]; Id.acao = Hd[0].acao; }
Gd.forEach(function (If) { kb.pendencias.push(If); });
if (cb.secundaria) return kb;
Bd = true; Fc = Cd(); Gc = null; Mb = Ec.slice();
}
var Jd = Fc.decl, Kd = Fc.folhas, Ld = Fc.iR, Md = Fc.yDe, Nd = Fc.filhos;
if (!cb.satelite && Jd < ub - B) { var Od = Math.ceil((Ed + P.margemSubir) / P.passoSubir - B) * P.passoSubir;
mb(nb + ": sem altura para a declividade de " + A(ub * 100) + " % do barrilete (prática de memorial, R-C10): saiu com " + A(Jd * 100) + " % — a NBR 5626:2020 só pede evitar bolsa de ar (6.6.2): sem inflexão, o ar sai pela ventilação. Para os " + A(ub * 100) + " %, suba a caixa " + A(Od) + " m.",
[$a.id], { tipo: "ops", ops: [{ op: "instancia", id: $a.id, y: z($a.yb + Od) }], texto: "subir a caixa " + A(Od) + " m (declividade de " + A(ub * 100) + " %)" }); }
var Pd = kb.ops;
var Qd = Gc ? $a.S.y : Md(Ld);
var Rd = Rb("saida", "agua_fria", Ub, Xb, L(Zb.x, Qd, Zb.z), Bd ? { aplicacao: "reservacao", continua: "p2" } : { aplicacao: "reservacao" });
Pd.push(Rd);
var Sd = p() && p().giroPara ? p().giroPara({ x: Wb.x, y: 0, z: Wb.z }, { x: 0, y: 1, z: 0 }) : 0;
var Td = { op: "acessorio", id: Pb("rg-saida"), famId: Ab, tipoId: Bb, trecho: Rd.id, novoId: Rd.id + "b", x: z(Xb.x + Wb.x * P.tocoSaida / 2), y: z((Xb.y + Qd) / 2), z: z(Xb.z + Wb.z * P.tocoSaida / 2), comprimento: sb, bar: $a.id, barParte: "registro_saida" };
if (Sd) Td.giro = Sd;
Pd.push(Td);
if (Gc) Pd.push(Rb("tomada", "agua_fria", Ub, L(Zb.x, Qd, Zb.z), L(Zb.x, Md(Ld), Zb.z), { aplicacao: "reservacao" }));
if (cc) Pd.push(Rb("ventilacao", "agua_fria", Ub, L(Zb.x, Qd, Zb.z), ac, { aplicacao: "reservacao", continua: "p2", saidaLivre: "ventilação do barrilete da caixa " + $a.id }));
else mb(nb + ": a ventilação do barrilete (Tigre p.72-73) esbarra em " + bc.com + " — lance à mão logo depois do registro de saída, subindo acima do nível máximo da caixa", [$a.id, bc.com]);
var Ud = {};
Fc.cadeias.forEach(function (If) { var Jf = Rb("barrilete", "agua_fria", If.dn, If.p1, If.p2, { aplicacao: "reservacao" }); Pd.push(Jf); Ud[If.fim] = Jf; });
Kd.forEach(function (If) {
var Jf = If.n, Kf = Md(Jf), Lf = If.p1, Mf = If.p2, Nf = I(If.dnCol);
if (If.fonte) {
var Of = Rb("coletor", "agua_fria", If.dnCol, Lf, Mf, { aplicacao: "reservacao", barSat: If.sat.id });
Pd.push(Of); kb.satLigadas.push(If.sat.id); kb.coletorM = z((kb.coletorM || 0) + K(Lf, Mf));
return;
}
var Pf;
if (If.desvio) {
var Qf = If.desvio;
Pd.push(Rb("barrilete", "agua_fria", If.dnCol, Qf.a1, Qf.a2, { aplicacao: "reservacao" }), Rb("coluna", "agua_fria", If.dnCol, Qf.a2, Qf.a3, { aplicacao: "prumada", barEspera: If.trecho, barDesvio: true }), Rb("barrilete", "agua_fria", If.dnCol, Qf.a3, Qf.a4, { aplicacao: "reservacao" }));
Kf = Qf.yJ;
kb.decisoes.push({ id: "bar.desvio_coluna_" + If.trecho, texto: nb + ": a coluna reta até a espera " + If.trecho + " esbarrava num obstáculo — o barrilete segue " + A(J(Qf.a1, Qf.a2)) + " m ao lado, DESCE até " + A(Qf.yJ) + " m (abaixo do obstáculo), volta na horizontal ao prumo da espera e desce a coluna até ela (só descendo, sem bolsa de ar)" });
}
if (If.sobe) {
var Rf = If.opOrig ? JSON.parse(JSON.stringify(If.opOrig)) : null, Sf = If.ponta === "p2" ? "p2" : "p1";
if (Rf) {
Rf[Sf] = L(If.x, Kf, If.z); Rf.barApara = $a.id;
Pd.push(Rf);
Pf = { id: If.trecho, p1: Lf, p2: L(If.x, Kf, If.z) };
} else { lb("bar.coluna", nb + ": a espera " + If.trecho + " fica acima do plano de distribuição e o trecho dela não está nas operações do modelo para aparar — apare a prumada à mão na cota " + A(Kf) + " m", [If.trecho]); return; }
kb.decisoes.push({ id: "bar.apara_" + If.trecho, texto: nb + ": a espera " + If.trecho + " (topo a " + A(If.y) + " m) fica acima do plano de distribuição (" + A(Kf) + " m): a prumada do ambiente foi APARADA nessa cota e o barrilete liga nela com tê (não há coluna ascendente por fora). A derivação (a redução do DN do barrilete para o da prumada) fica nesse ponto." });
kb.ligadas++; kb.esperasLigadas.push(If.trecho);
if (If.predio) return;
var Tf = Nd(Jf).length ? null : Ud[Jf];
if (Tf && K(Tf.p1, Tf.p2) >= sb + 2 * tb + qb) {
var Uf = { x: (Tf.p1.x - Tf.p2.x) / K(Tf.p1, Tf.p2), y: (Tf.p1.y - Tf.p2.y) / K(Tf.p1, Tf.p2), z: (Tf.p1.z - Tf.p2.z) / K(Tf.p1, Tf.p2) }, Vf = qb + sb / 2;
var Wf = { op: "acessorio", id: Pb("rg-coluna"), famId: Ab, tipoId: Bb, trecho: Tf.id, novoId: Tf.id + "b", x: z(Tf.p2.x + Uf.x * Vf), y: z(Tf.p2.y + Uf.y * Vf), z: z(Tf.p2.z + Uf.z * Vf), comprimento: sb, bar: $a.id, barParte: "registro_coluna" };
var Xf = p() && p().giroPara ? p().giroPara({ x: -Uf.x, y: 0, z: -Uf.z }, { x: 0, y: 1, z: 0 }) : 0; if (Xf) Wf.giro = Xf;
Ud[Jf] = null; Pd.push(Wf);
} else lb("bar.registro_coluna", nb + ": sem espaço para o registro da derivação da espera " + If.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [If.trecho]);
return;
}
Pf = Rb("coluna", "agua_fria", If.dnCol, Lf, Mf, { aplicacao: "prumada", barEspera: If.trecho });
Pd.push(Pf);
if (If.passe) {
var Yf = L(If.x, If.passe.yH, If.z);
Pd.push(Rb("coluna", "agua_fria", If.dnCol, Mf, Yf, { aplicacao: "prumada", barEspera: If.trecho, barPasse: true }));
if (Math.abs(If.passe.yH - If.y) > B) Pd.push(Rb("coluna", "agua_fria", If.dnCol, Yf, L(If.x, If.y, If.z), { aplicacao: "prumada", barEspera: If.trecho, barPasse: true }));
if (If.passe.desloc) {
kb.decisoes.push({ id: "bar.desloc_" + If.trecho, texto: nb + ": o pavimento de cima não tem parede sobre a espera " + If.trecho + " — a espera foi levada " + A(If.passe.D) + " m pela parede do térreo, na cota dela (" + A(If.passe.yH) + " m, embutida, fora do concreto da laje), até baixo de uma parede livre do pavimento de cima; a coluna sobe embutida dali (a " + A(P.passeLivre * 100).replace(",00", "") + " cm ou mais de qualquer outro tubo de água fria)" });
mb(nb + ": a espera " + If.trecho + " andou " + A(If.passe.D) + " m pela parede do térreo até (" + A(If.passe.Q.x) + "; " + A(If.passe.Q.z) + ") — confira o rasgo da parede e o furo vertical da laje nesse ponto", [If.trecho]);
} else kb.decisoes.push({ id: "bar.passe_" + If.trecho, texto: nb + ": o pavimento de cima não tem parede sobre a espera " + If.trecho + " — a coluna desce embutida na parede do pavimento de cima (a " + A(If.passe.D) + " m da espera), corre " + A(If.passe.D) + " m na horizontal " + (If.passe.rebaixo ? "no ENCHIMENTO do rebaixo da laje (cota " + A(If.passe.yH) + " m, sem furo horizontal no concreto)" : "DENTRO da laje (cota " + A(If.passe.yH) + " m, meio da laje)") + " e desce até a ponta da espera (só descendo, sem bolsa de ar)" });
if (If.passe.desloc) { }
else if (If.passe.rebaixo) mb(nb + ": a coluna da espera " + If.trecho + " corre " + A(If.passe.D) + " m no enchimento do rebaixo (cota " + A(If.passe.yH) + " m) e desce pela laje rebaixada — confirme o furo vertical da laje com o projeto estrutural", [If.trecho]);
else mb(nb + ": a coluna da espera " + If.trecho + " tem " + A(If.passe.D) + " m embutidos na laje (cota " + A(If.passe.yH) + " m) — confirme o passante com o projeto estrutural (ou leve a espera para baixo de uma parede do pavimento de cima)", [If.trecho]);
}
kb.ligadas++; kb.esperasLigadas.push(If.trecho);
v(Eb.vigas).forEach(function (ig) {
if (ig.topo < If.y || ig.topo - ig.altura > Kf) return;
var jg = If.passe ? If.passe.Q : { x: If.x, z: If.z };
if (N({ x: jg.x, y: 0, z: jg.z }, { x: jg.x, y: 0, z: jg.z }, { x: ig.p1.x, y: 0, z: ig.p1.z }, { x: ig.p2.x, y: 0, z: ig.p2.z }) <= w(ig.largura, 0) / 2 + Nf) mb(nb + ": a coluna " + Pf.id + " atravessa a viga " + ig.id + " — preveja o passante com o projeto estrutural (ou desloque a espera)", [Pf.id, ig.id]);
});
if (If.predio) return;
var Zf = oa(Cb, If.L, If.L, Nf, Kf), _f = Zf > -Infinity ? Zf + Nf : If.y, $f = ga(Zb.x - If.x, Zb.z - If.z) || { x: 1, z: 0 };
var ag = p() && p().giroPara ? p().giroPara({ x: 0, y: -1, z: 0 }, { x: $f.x, y: 0, z: $f.z }) : 0;
var bg = If.sobe ? z(Kf + qb + sb / 2) : z(Kf - qb - sb / 2);
if (If.sobe ? (bg + sb / 2 + tb <= If.y - tb) : (bg - sb / 2 - tb >= Math.max(_f + pb, If.y + tb))) {
var cg = { op: "acessorio", id: Pb("rg-coluna"), famId: Ab, tipoId: Bb, trecho: Pf.id, novoId: Pf.id + "b", x: If.passe ? If.passe.Q.x : If.x, y: bg, z: If.passe ? If.passe.Q.z : If.z, comprimento: sb, bar: $a.id, barParte: "registro_coluna" };
if (ag) cg.giro = ag;
Pd.push(cg); return;
}
var dg = Nd(Jf).length ? null : Ud[Jf];
if (dg && K(dg.p1, dg.p2) >= sb + 2 * tb + qb) {
var eg = { x: (dg.p1.x - dg.p2.x) / K(dg.p1, dg.p2), y: (dg.p1.y - dg.p2.y) / K(dg.p1, dg.p2), z: (dg.p1.z - dg.p2.z) / K(dg.p1, dg.p2) }, fg = qb + sb / 2;
var gg = { op: "acessorio", id: Pb("rg-coluna"), famId: Ab, tipoId: Bb, trecho: dg.id, novoId: dg.id + "b", x: z(dg.p2.x + eg.x * fg), y: z(dg.p2.y + eg.y * fg), z: z(dg.p2.z + eg.z * fg), comprimento: sb, bar: $a.id, barParte: "registro_coluna" };
var hg = p() && p().giroPara ? p().giroPara({ x: -eg.x, y: 0, z: -eg.z }, { x: 0, y: 1, z: 0 }) : 0; if (hg) gg.giro = hg;
Ud[Jf] = null;
Pd.push(gg); return;
}
lb("bar.registro_coluna", nb + ": sem espaço para o registro no início da coluna da espera " + If.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [Pf.id]);
});
v(Fc.astar).forEach(function (If) {
var Jf = If.l, Kf = I(Jf.dnCol), Lf = null, Mf = If.pts.length - 1;
for (var Nf = 1; Nf <= Mf; Nf++) {
var Of = If.pts[Nf - 1], Pf = If.pts[Nf], Qf = Math.abs(Pf.y - Of.y) > B;
if (!Qf) { Pd.push(Rb("barrilete", "agua_fria", Jf.dnCol, Of, Pf, { aplicacao: "reservacao" })); continue; }
var Rf = Nf === Mf ? { aplicacao: "prumada", barEspera: Jf.trecho } : { aplicacao: "prumada", barEspera: Jf.trecho, barDesvio: true };
var Sf = Rb("coluna", "agua_fria", Jf.dnCol, Of, Pf, Rf); Pd.push(Sf); if (Nf === Mf) Lf = Sf;
}
kb.ligadas++; kb.esperasLigadas.push(Jf.trecho);
kb.decisoes.push({ id: "bar.astar_" + Jf.trecho, texto: nb + ": a espera " + Jf.trecho + " não tinha caminho reto nem desvio simples — o barrilete achou um caminho em 3D (" + (If.pts.length - 1) + " trechos, " + If.nos + " nós testados): sai de um tê da linha, corre na horizontal, DESCE onde precisa e chega ao prumo da espera, sempre sem subir (sem bolsa de ar, NBR 5626:2020 6.6.2), com 10 cm de esgoto/ventilação e abaixo da cobertura" });
if (Jf.predio || !Lf) return;
var Tf = Lf.p1.y, Uf = z(Tf - qb - sb / 2), Vf = ga(Zb.x - Jf.x, Zb.z - Jf.z) || { x: 1, z: 0 }, Wf = p() && p().giroPara ? p().giroPara({ x: 0, y: -1, z: 0 }, { x: Vf.x, y: 0, z: Vf.z }) : 0;
if (Uf - sb / 2 - tb >= Jf.y + tb) {
var Xf = { op: "acessorio", id: Pb("rg-coluna"), famId: Ab, tipoId: Bb, trecho: Lf.id, novoId: Lf.id + "b", x: Jf.x, y: Uf, z: Jf.z, comprimento: sb, bar: $a.id, barParte: "registro_coluna" };
if (Wf) Xf.giro = Wf;
Pd.push(Xf);
} else lb("bar.registro_coluna", nb + ": sem espaço para o registro no início da coluna da espera " + Jf.trecho + " (NBR 5626:2020 6.5.12.4 b) — ponha o registro à mão", [Lf.id]);
});
if (!Bd) uc.forEach(function (If) {
var Jf = If.teDesloc; if (kb.esperasLigadas.indexOf(Jf.mae) < 0) { lb("bar.coluna", nb + ": a espera " + If.trecho + " ligaria por tê na espera " + Jf.mae + ", que ficou fora do barrilete — desça à mão", [If.trecho]); return; }
Pd.push(Rb("coluna", "agua_fria", Math.max(If.dnCol, Jf.dn || 0), L(If.x, If.y, If.z), Jf.T, { aplicacao: "prumada", barEspera: If.trecho, barTe: Jf.mae }));
kb.ligadas++; kb.esperasLigadas.push(If.trecho);
kb.decisoes.push({ id: "bar.te_desloc_" + If.trecho, texto: nb + ": a espera " + If.trecho + " liga por tê na espera vizinha " + Jf.mae + " (já levada pela parede do térreo), " + A(Jf.L) + " m na horizontal, embutida na mesma parede e na mesma cota — um ramo, sem anel" });
});
if (!kb.ligadas && !cb.satelite && !Bd) return kb;
kb.ok = !Bd; kb.minima = Bd;
kb.decl = Jd; kb.dnSaida = Ub;
if (cb.secundaria) {
kb.dnSaida = Ub; kb.novos = Mb;
kb.decisoes.unshift({ id: "bar.saida2", texto: nb + ": saída DN " + Ub + " só para a(s) válvula(s) de descarga (" + kb.ligadas + " coluna(s)), com registro de esfera e ventilação logo depois dele — a válvula pede DN grande e vazão alta de uma vez; na mesma saída do consumo ela engordava o barrilete inteiro (prática Tigre/Deca: coluna exclusiva da válvula). O consumo dos outros aparelhos sai pela saída principal." });
return kb;
}
var Vd = $a.E && w($a.E.dn, 0) > 0 ? zb(w($a.E.dn, 0)) : yb;
var Wd = Math.max(P.dnMinExtravasor, Vd), Xd = Wd;
var Yd = I(Vd), Zd = I(Wd), _d = I(Xd);
var $d = null, ae = i();
if (ae) { try { var be = (ae.linhas("af2020.separacao_atmosferica") || []).filter(function (If) { return If.d_max_mm === "*" || w(If.d_max_mm, -1) >= Vd; }).sort(function (If, Jf) { return (If.d_max_mm === "*" ? Infinity : If.d_max_mm) - (Jf.d_max_mm === "*" ? Infinity : Jf.d_max_mm); })[0];
if (be) $d = be.s_min_mm != null ? w(be.s_min_mm, 0) / 1000 : w(be.s_fator_d, 0) * Vd / 1000; } catch (If) { $d = null; } }
var ce = $a.E ? ga($a.E.x - $a.c.x, $a.E.z - $a.c.z) : null;
var de = ua(Cb), ee = [{ x: 1, z: 0 }, { x: -1, z: 0 }, { x: 0, z: 1 }, { x: 0, z: -1 }];
function fe(If, Jf) { return !Jf || If.x * Jf.x + If.z * Jf.z < Math.SQRT1_2; }
function ge(If) { if (!de) return 0; return If.x > 0 ? de.x1 - $a.c.x : (If.x < 0 ? $a.c.x - de.x0 : (If.z > 0 ? de.z1 - $a.c.z : $a.c.z - de.z0)); }
var he = cb.saida2 ? { x: Wb.x * Math.cos(cb.saida2.ang) + Wb.z * Math.sin(cb.saida2.ang), z: -Wb.x * Math.sin(cb.saida2.ang) + Wb.z * Math.cos(cb.saida2.ang) } : null;
var ie = ee.filter(function (If) { return fe(If, Wb) && fe(If, ce) && fe(If, he); }).sort(function (If, Jf) { return ge(If) - ge(Jf); });
if (!ie.length) ie = ee.filter(function (If) { return fe(If, Wb); });
var je = Math.max($a.R, w($a.av && $a.av.valores && $a.av.valores.Diametro, 0) / 2) + C * 3;
var ke = { x1: { x: 1, z: 0 }, x0: { x: -1, z: 0 }, z1: { x: 0, z: 1 }, z0: { x: 0, z: -1 } }[fb.ladoSaida] || { x: 0, z: 1 };
function le(If) { return If.x * ke.x + If.z * ke.z > Math.SQRT1_2; }
function me(If) {
var Jf = P.margemPouso, Kf = [[0, 0], [Jf, 0], [-Jf, 0], [0, Jf], [0, -Jf]], Lf = -Infinity, Mf = null, Nf;
for (Nf = 0; Nf < Kf.length; Nf++) {
var Of = ib.telhadoAbaixoDe ? ib.telhadoAbaixoDe(Gb, If.x + Kf[Nf][0], If.z + Kf[Nf][1]) : null;
if (!Of) return null;
if (Of.topo > Lf) Lf = Of.topo;
if (Nf === 0) Mf = Of.id;
}
return Lf < If.y - C ? { id: Mf, topo: Lf } : null;
}
function ne(If, Jf, Kf, Lf) {
var Mf = Lb.concat(Mb);
for (var Nf = 0; Nf < Mf.length; Nf++) {
var Of = Mf[Nf]; if (Of.volume || (Lf && Lf(Of))) continue;
for (var Pf = 0; Pf < 2; Pf++) { var Qf = Pf ? Of.b : Of.a; if (K(Qf, If) > tb && K(Qf, Jf) > tb && N(Qf, Qf, If, Jf) < Kf + w(Of.r, 0)) return true; }
}
return false;
}
function oe(If, Jf, Kf) {
return Lb.concat(Mb).some(function (Lf) { return !Lf.volume && !(Kf && Kf(Lf)) && N(If, If, Lf.a, Lf.b) < Jf + w(Lf.r, 0); });
}
function pe(If, Jf, Kf, Lf) { return Sb(If, Jf, Kf, Lf, true) || ne(If, Jf, Kf, Lf) || oe(Jf, Kf, Lf); }
function qe(If, Jf, Kf, Lf, Mf, Nf, Of) {
var Pf = null;
var Qf = Gb.length ? re() : ie;
var Rf = Gb.length ? ee.filter(function (ig) { return Qf.indexOf(ig) < 0 && fe(ig, Wb); }) : [];
for (var Sf = 0; Sf < 2; Sf++) {
if (Sf === 1) { if (Pf || !Rf.length) break; Qf = Rf; }
for (var Tf = 0; Tf < Qf.length; Tf++) {
var Uf = Qf[Tf], Vf = je + Kf, Wf = L($a.c.x + Uf.x * Vf, Jf, $a.c.z + Uf.z * Vf), Xf = Math.max(P.saidaLivre, ge(Uf) - Vf + P.saidaLivre);
if (!Gb.length) {
[Math.max(Xf, w(Of, 0)), Xf].forEach(function (ig) {
if (Pf) return;
var jg = L(Wf.x + Uf.x * ig, Jf - Nf * ig, Wf.z + Uf.z * ig), kg = L(jg.x, jg.y - P.quedaLivre, jg.z);
if (pe(Wf, jg, Kf, Tb) || Sb(jg, kg, Kf, null, true)) return;
Pf = { d: Uf, Pc: Wf, P1: jg, P2: kg, tel: null };
});
if (Pf) break;
continue;
}
var Yf = [{ M: null, dF: Uf }];
[{ x: -Uf.z, z: Uf.x }, { x: Uf.z, z: -Uf.x }].forEach(function (ig) { Yf.push({ M: L(Wf.x + Uf.x * P.afastaL, Jf - Nf * P.afastaL, Wf.z + Uf.z * P.afastaL), dF: ig }); });
Yf.forEach(function (ig) {
var jg = ig.M || Wf, kg = ig.dF, lg = ig.M ? Nf * P.afastaL : 0;
for (var mg = ig.M ? P.saidaLivre : Math.max(P.saidaLivre, Of || 0); mg <= P.alcanceDescarga + B; mg += P.passoDescarga) {
var ng = L(jg.x + kg.x * mg, Jf - lg - Nf * mg, jg.z + kg.z * mg), og = L(ng.x, ng.y - P.quedaLivre, ng.z), pg = me(og);
if (!pg) continue;
var qg = (ig.M ? pe(Wf, ig.M, Kf, Tb) : false) || pe(ig.M || Wf, ng, Kf, ig.M ? null : Tb) || Sb(ng, og, Kf, null, true);
if (qg) break;
var rg = { d: Uf, dF: kg, Pc: Wf, M: ig.M, P1: ng, P2: og, tel: pg, rua: le(kg), L: mg + (ig.M ? P.afastaL : 0) };
if (!Pf || (Pf.rua && !rg.rua) || (Pf.rua === rg.rua && rg.L < Pf.L - B)) Pf = rg;
break;
}
});
}
}
if (!Gb.length && !Pf) {
Qf.forEach(function (ig) {
var jg = je + Kf, kg = L($a.c.x + ig.x * jg, Jf, $a.c.z + ig.z * jg);
[0.35, P.afastaL, 1.2].forEach(function (lg) {
var mg = L(kg.x + ig.x * lg, Jf - Nf * lg, kg.z + ig.z * lg);
[{ x: -ig.z, z: ig.x }, { x: ig.z, z: -ig.x }].forEach(function (ng) {
var og = Math.max(P.saidaLivre, ge(ng) + P.saidaLivre), pg = L(mg.x + ng.x * og, mg.y - Nf * og, mg.z + ng.z * og), qg = L(pg.x, pg.y - P.quedaLivre, pg.z);
if ((Pf && lg + og >= Pf.L - B) || pe(kg, mg, Kf, Tb) || pe(mg, pg, Kf, null) || Sb(pg, qg, Kf, null, true)) return;
Pf = { d: ig, dF: ng, Pc: kg, M: mg, P1: pg, P2: qg, tel: null, L: lg + og };
});
});
});
}
if (Gb.length && !Pf) {
for (var Zf = 0; Zf < ie.length && !Pf; Zf++) {
var _f = ie[Zf], $f = je + Kf, ag = L($a.c.x + _f.x * $f, Jf, $a.c.z + _f.z * $f), bg = Math.max(P.saidaLivre, ge(_f) - $f + P.saidaLivre);
var cg = L(ag.x + _f.x * bg, Jf - Nf * bg, ag.z + _f.z * bg), dg = L(cg.x, cg.y - P.quedaLivre, cg.z);
if (!(pe(ag, cg, Kf, Tb) || Sb(cg, dg, Kf, null, true))) Pf = { d: _f, dF: _f, Pc: ag, M: null, P1: cg, P2: dg, tel: null, semTelhado: true };
}
}
if (!Pf) return null;
var eg = Pf.M || Pf.P1;
var fg = Rb(If, "agua_fria", Lf, Pf.Pc, eg, { aplicacao: "reservacao", continua: "p1", saidaLivre: Mf }), gg = Rb(If, "agua_fria", Lf, Pf.P1, Pf.P2, { aplicacao: "reservacao", continua: "p2", saidaLivre: Mf });
var hg = Pf.M ? Rb(If, "agua_fria", Lf, Pf.M, Pf.P1, { aplicacao: "reservacao" }) : null;
Mb.push({ a: Pf.Pc, b: eg, r: Kf, sistema: "agua_fria", id: fg.id }); Mb.push({ a: Pf.P1, b: Pf.P2, r: Kf, sistema: "agua_fria", id: gg.id });
if (hg) Mb.push({ a: Pf.M, b: Pf.P1, r: Kf, sistema: "agua_fria", id: hg.id });
return { t1: fg, tm: hg, t2: gg, d: Pf.d, fim: Pf.P2, telhado: Pf.tel, daRua: !!Pf.rua, semTelhado: !!Pf.semTelhado };
}
function re() { return ee.filter(function (If) { return fe(If, Wb) && fe(If, ce) && fe(If, he); }); }
var se = $a.E && $d != null ? z($a.E.y - $d - Yd - Zd) : z($a.yb + $a.H * 0.8);
if (!$a.E || $d == null) lb("bar.extravasor_cota", nb + ": a cota do extravasor saiu de 80 % da altura (sem o ponto de entrada da família ou sem a Tabela 1 da separação atmosférica, NBR 5626:2020 6.15) — confira com o fabricante", [$a.id]);
var te = (P.folgaCorpo + sb / 2) + sb / 2 + qb + Zd + P.folgaCorpo + P.tocoMin;
var ue = z($a.yb + Math.max(_d + H, q(Xd))), ve = qe("limpeza", ue, _d, Xd, "limpeza da caixa " + $a.id, 0, te);
var we = ve ? Math.min(P.folgaCorpo + sb / 2, K(ve.t1.p1, ve.t1.p2) / 2) : 0;
function xe() {
if (!ve || ve.d == null) return null;
var If = ve.d, Jf = we + sb / 2 + qb + Zd + P.folgaCorpo, Kf = K(ve.t1.p1, ve.t1.p2);
if (Jf > Kf - qb - _d || Kf - Jf < P.tocoMin - B) return null;
var Lf = L(ve.t1.p1.x + If.x * Jf, ve.t1.p1.y, ve.t1.p1.z + If.z * Jf), Mf = je + Zd;
var Nf = L($a.c.x + If.x * Mf, se, $a.c.z + If.z * Mf), Of = J(Nf, Lf), Pf = L(Lf.x, z(se - Jd * Of), Lf.z);
if (Pf.y - Lf.y < qb + Zd + _d || Of < qb) return null;
if (Sb(Nf, Pf, Zd, Tb, true) || Sb(Pf, Lf, Zd, function (Uf) { return Uf.id === ve.t1.id; }, true)) return null;
var Qf = ve.t1.p2, Rf = Rb("limpeza", "agua_fria", Xd, Lf, Qf, { aplicacao: "reservacao" });
ve.t1.p2 = Lf; ve.t1b = Rf;
Mb.forEach(function (Uf) { if (Uf.id === ve.t1.id) Uf.b = Lf; });
Mb.push({ a: Lf, b: Qf, r: _d, sistema: "agua_fria", id: Rf.id });
var Sf = Rb("extravasor", "agua_fria", Wd, Nf, Pf, { aplicacao: "reservacao", continua: "p1", saidaLivre: "extravasor da caixa " + $a.id + " (entra na limpeza)" }), Tf = Rb("extravasor", "agua_fria", Wd, Pf, Lf, { aplicacao: "reservacao" });
Mb.push({ a: Nf, b: Pf, r: Zd, sistema: "agua_fria", id: Sf.id }); Mb.push({ a: Pf, b: Lf, r: Zd, sistema: "agua_fria", id: Tf.id });
ve.t2.saidaLivre = "limpeza e extravasor da caixa " + $a.id;
return { t1: Sf, t2: Tf, d: If, fim: ve.fim, junto: true };
}
var ye = xe() || qe("extravasor", se, Zd, Wd, "extravasor da caixa " + $a.id, Jd);
if (ye) { Pd.push(ye.t1); if (ye.tm) Pd.push(ye.tm); Pd.push(ye.t2); }
else lb("bar.extravasor", nb + ": o extravasor não acha saída livre para fora da edificação (tubo ou equipamento no caminho) — lance à mão (DN ≥ " + Wd + ", saída visível; Tigre p.74/79)", [$a.id]);
if (ve) {
Pd.push(ve.t1); if (ve.t1b) Pd.push(ve.t1b); if (ve.tm) Pd.push(ve.tm); Pd.push(ve.t2);
var ze = we, Ae = ve.d;
var Be = { op: "acessorio", id: Pb("rg-limpeza"), famId: Ab, tipoId: Bb, trecho: ve.t1.id, novoId: ve.t1.id + "b", x: z(ve.t1.p1.x + Ae.x * ze), y: ve.t1.p1.y, z: z(ve.t1.p1.z + Ae.z * ze), comprimento: sb, bar: $a.id, barParte: "registro_limpeza" };
var Ce = p() && p().giroPara ? p().giroPara({ x: Ae.x, y: 0, z: Ae.z }, { x: 0, y: 1, z: 0 }) : 0; if (Ce) Be.giro = Ce;
Pd.push(Be);
} else lb("bar.limpeza", nb + ": a limpeza não acha saída livre (tubo ou equipamento no caminho junto da base) — lance à mão com registro perto da saída (NBR 5626:2020 6.5.9.1)", [$a.id]);
if (ye || ve) {
if (Wd > Vd) kb.decisoes.push({ id: "bar.extravasor_dn", texto: nb + ": extravasor" + (ve ? " e limpeza" : "") + " DN " + Wd + " (mínimo RA; maior que a entrada DN " + Vd + ": o ladrão escoa mais do que a boia deixa entrar)" });
else lb("bar.extravasor_dn", nb + ": extravasor" + (ve ? " e limpeza" : "") + " DN " + Wd + " = DN da entrada — confira que o extravasor escoa a vazão da boia (prática Tigre p.74: extravasor ≥ entrada)", [$a.id]);
}
var me = ye && ye.telhado ? ye : (ve && ve.telhado ? ve : null), De = Gb.length && ((ye && ye.semTelhado) || (ve && ve.semTelhado));
if (me && !De) kb.decisoes.push({ id: "bar.descarga_telhado", texto: nb + ": extravasor e limpeza (os ÚNICOS tubos aparentes) saem pelo lado " + (me.daRua ? "da rua (nenhuma outra face tem telhado abaixo)" : "que não é a fachada da rua") + " e a ponta cai SOBRE a cobertura " + me.telhado.id + " (topo a " + A(me.telhado.topo) + " m, a ponta a " + A(me.fim.y) + " m) — nunca em queda livre no chão nem escorrendo em parede. Fachada da rua: " + (fb.ladoSaida ? "lado " + fb.ladoSaida + " (parâmetro)" : "o lado de y menor do projeto (premissa: informe o lado da rua nos parâmetros)") + "." });
if (De) lb("bar.descarga_sem_telhado", nb + ": extravasor sem telhado abaixo — conferir. Nenhuma face tem cobertura ou laje abaixo da ponta para receber a água: ela cairia no chão ou escorreria na parede. Ponha a descarga sobre um telhado (ou acrescente a calha/laje) — a ponta saiu em " + A((ye || ve).fim.x) + "; " + A((ye || ve).fim.y) + "; " + A((ye || ve).fim.z), [$a.id]);
if ((ye || ve) && !(me && !De) && Cb.paredes.length) kb.decisoes.push({ id: "bar.descarga_parede", texto: nb + ": extravasor e limpeza saem pela parede externa mais próxima e terminam em ponta LIVRE e VISÍVEL " + A(P.saidaLivre) + " m fora da face" + (ye && ye.junto ? " (o extravasor entra na linha da limpeza depois do registro dela)" : "") + (ye && !ye.junto ? " (extravasor em " + A(ye.fim.x) + "; " + A(ye.fim.y) + "; " + A(ye.fim.z) + ")" : "") + (ve ? " (limpeza em " + A(ve.fim.x) + "; " + A(ve.fim.y) + "; " + A(ve.fim.z) + ")" : "") + " — a água cai à vista, nunca em calha, ralo, caixa de areia, condutor pluvial ou rede de esgoto (Tigre, Manual Técnico 2025, p.74 e p.79)" });
else if ((ye || ve) && !(me && !De)) lb("bar.descarga", nb + ": descarga em local visível — destino a definir. Extravasor e limpeza terminam em saída LIVRE e VISÍVEL fora da edificação" + (ye && ye.junto ? " (o extravasor entra na linha da limpeza depois do registro dela)" : "") + (ye && !ye.junto ? " (extravasor em " + A(ye.fim.x) + "; " + A(ye.fim.y) + "; " + A(ye.fim.z) + ")" : "") + (ve ? " (limpeza em " + A(ve.fim.x) + "; " + A(ve.fim.y) + "; " + A(ve.fim.z) + ")" : "") + " — o destino não está no modelo: confira a passagem pelo telhado/oitão e que a água caia à vista, nunca em calha, ralo, caixa de areia, condutor pluvial ou rede de esgoto (Tigre, Manual Técnico 2025, p.74 e p.79)",
[ye && !ye.junto ? ye.t2.id : null, ve ? ve.t2.id : null].filter(Boolean));
var Ee = [];
if ($a.E) {
var Fe = L($a.E.x, $a.E.y, $a.E.z), Ge = ce || { x: -Wb.x, z: -Wb.z }, He, Ie, Je, Ke, Le = false, Me = null, Ne = null, Oe = 0;
var Pe = [[0, false], [Math.PI / 4, false], [-Math.PI / 4, false], [0, true], [Math.PI / 4, true], [-Math.PI / 4, true]], Qe = null;
for (var Re = 0; Re < Pe.length; Re++) {
var Se = Pe[Re][0], Te = Pe[Re][1], Ue = Se === 0 ? Ge : { x: Ge.x * Math.cos(Se) - Ge.z * Math.sin(Se), z: Ge.x * Math.sin(Se) + Ge.z * Math.cos(Se) }, Ve = Se === 0 ? P.tocoEntrada : P.tocoEntradaObliquo;
var We = L(Fe.x + Ue.x * Ve, Fe.y, Fe.z + Ue.z * Ve);
if (Se !== 0) {
var Xe = false; for (var Ye = 0.05; Ye <= Ve + 1e-9; Ye += 0.05) { var Ze = Fe.x + Ue.x * Ye - $a.c.x, _e = Fe.z + Ue.z * Ye - $a.c.z; if (Math.sqrt(Ze * Ze + _e * _e) - je - Yd < C * 3) Xe = true; }
if (Xe) continue;
}
var $e = Sb(We, Fe, Yd, Tb, Se === 0 && !Te), af, bf = null;
if (!Te) {
var cf = oa(Cb, We, We, Yd, Fe.y), df = z(Math.max(Fe.y - P.descidaEntrada, cf > -Infinity ? cf + Yd + H : -Infinity));
af = L(We.x, df, We.z); if (!$e && We.y - af.y >= tb) bf = Sb(af, We, Yd, null, Se === 0);
} else {
af = L(We.x, z(Fe.y + P.descidaEntrada), We.z); if (!$e) bf = Sb(af, We, Yd, null, false);
}
if (!Qe) Qe = { c1: $e, c2: bf };
if (!$e && !bf) { He = We; Ie = cf; Je = af.y; Ke = af; Le = Te; Ge = Ue; Oe = Se; Me = null; Ne = null; break; }
}
if (!He) { Me = Qe && Qe.c1; Ne = Qe && Qe.c2; }
if (!Me && !Ne) {
var ef = null, ff = cb.satelite && cb.satelite.alim ? cb.satelite.alim : null;
if (ff && ff.y <= Ke.y + tb) {
var gf = [Ke];
[L(Ke.x, ff.y, Ke.z), L(ff.x, ff.y, Ke.z), L(ff.x, ff.y, ff.z)].forEach(function (If) { if (K(gf[gf.length - 1], If) > tb) gf.push(If); });
var hf = [], jf = gf.length > 1;
for (var kf = 1; kf < gf.length && jf; kf++) { if (Sb(gf[kf - 1], gf[kf], Yd, null, true)) jf = false; else hf.push([gf[kf - 1], gf[kf]]); }
if (jf && hf.length) ef = hf;
}
if (Math.abs(He.y - Ke.y) >= tb) { Ee.push(Rb("alimentacao", "agua_fria", Vd, Ke, He, ef ? { aplicacao: "reservacao" } : { aplicacao: "reservacao", continua: "p1", saidaLivre: "alimentação da caixa " + $a.id + " (o alimentador predial chega aqui)" })); }
var lf = Rb("alimentacao", "agua_fria", Vd, He, Fe, { aplicacao: "reservacao" });
if (Math.abs(He.y - Ke.y) < tb && !ef) { lf.continua = "p1"; lf.saidaLivre = "alimentação da caixa " + $a.id + " (o alimentador predial chega aqui)"; }
if (ef) {
for (var mf = ef.length - 1; mf >= 0; mf--) { var nf = ef[mf], pf = Rb("alimentacao", "agua_fria", Vd, nf[1], nf[0], { aplicacao: "reservacao" }); Ee.push(pf); Mb.push({ a: nf[1], b: nf[0], r: Yd, sistema: "agua_fria", id: pf.id }); }
var qf = ef[ef.length - 1], rf = { x: qf[1].x - qf[0].x, y: qf[1].y - qf[0].y, z: qf[1].z - qf[0].z }, sf = Math.sqrt(rf.x * rf.x + rf.y * rf.y + rf.z * rf.z) || 1, tf = P.tocoEntrada;
var uf = [L(ff.x + rf.x / sf * tf, ff.y + rf.y / sf * tf, ff.z + rf.z / sf * tf), L(ff.x, ff.y - tf, ff.z)].filter(function (If) { return !Sb(If, ff, Yd, null, true); })[0];
if (uf) { var vf = Rb("alimentacao", "agua_fria", Vd, uf, L(ff.x, ff.y, ff.z), { aplicacao: "reservacao", continua: "p1", saidaLivre: "alimentação das caixas interligadas (o alimentador predial chega aqui)" }); Ee.push(vf); Mb.push({ a: uf, b: ff, r: Yd, sistema: "agua_fria", id: vf.id }); kb.alimUnida = L(ff.x, ff.y, ff.z); }
else mb(nb + ": sem lugar para o toco do alimentador predial na espera única (" + A(ff.x) + "; " + A(ff.y) + "; " + A(ff.z) + ") — ligue o alimentador à mão no tê", [$a.id]);
kb.decisoes.push({ id: "bar.alimentacao_unica", texto: nb + ": a entrada da boia (com o registro dela) vai até a espera única do alimentador predial da caixa " + cb.satelite.primaria.id + " (" + A(ff.x) + "; " + A(ff.y) + "; " + A(ff.z) + "): o alimentador chega num ponto só e se divide para as boias." });
} else if (ff) mb(nb + ": a entrada da boia não achou caminho até a espera única do alimentador (caixa " + cb.satelite.primaria.id + ") — a espera dela ficou livre: ligue o alimentador à mão a um tê com a espera da outra caixa", [$a.id]);
if (!cb.satelite) kb.alimE2 = Math.abs(He.y - Ke.y) >= tb ? Ke : He;
if (Oe) kb.decisoes.push({ id: "bar.alimentacao_obliqua", texto: nb + ": o toco radial da entrada (boia) esbarrava num tubo ao lado — o toco sai a 45° para o lado livre (" + A(P.tocoEntradaObliquo) + " m) e segue para o alimentador." });
if (Le) kb.decisoes.push({ id: "bar.alimentacao_por_cima", texto: nb + ": a descida do alimentador esbarrava num tubo ao lado — a alimentação chega à torneira de boia POR CIMA (sobe " + A(P.descidaEntrada) + " m do toco da entrada, a " + A(Ke.y) + " m); ligue o alimentador predial à espera. PONTO ALTO: ventosa (ou alimentador vindo por cima) — a subida deixa ar preso no trecho." });
Ee.push(lf);
var wf = p() && p().giroPara ? p().giroPara({ x: -Ge.x, y: 0, z: -Ge.z }, { x: 0, y: 1, z: 0 }) : 0;
var xf = { op: "acessorio", id: Pb("rg-alimentacao"), famId: Ab, tipoId: Bb, trecho: lf.id, novoId: lf.id + "b", x: z((Fe.x + He.x) / 2), y: Fe.y, z: z((Fe.z + He.z) / 2), comprimento: sb, bar: $a.id, barParte: "registro_alimentacao" };
if (wf) xf.giro = wf;
Ee.push(xf);
Ee.forEach(function (If) { Pd.push(If); });
var yf = v(db.familias).filter(function (If) { return /hidrometro|cavalete/i.test(String(If.famId)); });
if (!ef) lb("bar.alimentacao", nb + ": o alimentador predial " + (yf.length ? "do " + yf.map(function (If) { return If.id; }).join(", ") + " " : "") + "até a espera da boia (" + A(Ke.x) + "; " + A(Ke.y) + "; " + A(Ke.z) + ") não é traçado sozinho nesta versão — ligue o ramal predial/hidrômetro à espera; DN " + Vd + " a conferir pela reposição do consumo diário (NBR 5626:2020 6.7.2)", [Ee[0].id, $a.id].concat(yf.map(function (If) { return If.id; })));
} else lb("bar.alimentacao", nb + ": a entrada (boia) esbarra em " + (Me || Ne).com + " ao sair — ligue o alimentador à mão", [$a.id, (Me || Ne).com]);
} else lb("bar.alimentacao", nb + ": a família não tem o ponto de entrada (boia) — use a família hid-caixa-dagua do catálogo", [$a.id]);
var zf = b("HidAQTraco", "./hidaqtraco.js"), Af = [];
try { Af = zf && zf.aquecedores ? zf.aquecedores(db, eb) : []; } catch (If) { Af = []; }
var Bf = ye ? ye.t1.p1.y + Zd : $a.yt;
Af.forEach(function (If) {
var Jf = String(If.f.id); if (!(If.acumulacao || /boiler|acumula/.test(String(If.f.famId)))) return;
if (!Kd.some(function (Vf) { return Vf.aq === Jf; })) return;
var Kf = bb.filter(function (Vf) { return Vf && Vf.op === "trecho" && String(Vf.aq) === Jf && Vf.sistema === "agua_quente" && (Vf.aqParte === "saida" || Vf.aqParte === "distribuicao"); });
if (!Kf.length) { lb("bar.respiro", "Respiro do " + If.nome + " " + Jf + ": a água quente dele não está traçada — trace (Traçar automaticamente) e monte de novo", [Jf]); return; }
var Lf = null; Kf.forEach(function (Vf) { [Vf.p1, Vf.p2].forEach(function (Wf) { if (!Lf || Wf.y > Lf.p.y + B) Lf = { p: Wf, o: Vf }; }); });
var Mf = va(If.valores ? { valores: If.valores } : ea(eb, If.f)), Nf = Mf.valor, Of = Mf.valor != null ? "manual do " + (Mf.fabricante || "fabricante") + " (catálogo): " + Mf.texto : null;
if (Nf == null) { var Pf = wa(); if (Pf) { Nf = Pf.valor; Of = "o manual do modelo não dá a altura: usada a do " + Pf.fabricante + " (" + Pf.texto + ") — conferir"; lb("bar.respiro_fonte", "Respiro do " + If.nome + " " + Jf + ": a altura acima do nível máximo da caixa não está no manual do modelo — usada a de outro fabricante (" + Pf.fabricante + ", " + A(Pf.valor) + " m): confira", [Jf]); } }
if (Nf == null) { lb("bar.respiro", "Respiro do " + If.nome + " " + Jf + ": sem a altura do manual do fabricante (nenhum catálogo traz) — lance à mão acima do nível máximo da caixa", [Jf]); return; }
var Qf = L(Lf.p.x, Lf.p.y, Lf.p.z), Rf = L(Lf.p.x, Bf + Nf, Lf.p.z), Sf = I(Lf.o.dn);
if (Rf.y <= Qf.y + qb) { mb("Respiro do " + If.nome + " " + Jf + ": o ponto mais alto da água quente já está acima do nível máximo da caixa + " + A(Nf) + " m — o respiro não é necessário pela regra do manual", [Jf]); return; }
var Tf = Sb(Qf, Rf, Sf, function (Vf) { return Vf.id === String(Lf.o.id); });
if (Tf) Kf.forEach(function (Vf) { [Vf.p1, Vf.p2].forEach(function (Wf) { if (!Tf || Math.abs(Wf.y - Lf.p.y) > B || (Math.abs(Wf.x - Qf.x) < B && Math.abs(Wf.z - Qf.z) < B)) return;
var Xf = L(Wf.x, Wf.y, Wf.z), Yf = L(Wf.x, Rf.y, Wf.z), Zf = Sb(Xf, Yf, I(Vf.dn), function (_f) { return _f.id === String(Vf.id); });
if (!Zf) { Tf = null; Qf = Xf; Rf = Yf; Sf = I(Vf.dn); Lf = { p: Wf, o: Vf }; } }); });
if (Tf) { lb("bar.respiro", "Respiro do " + If.nome + " " + Jf + ": a subida esbarra em " + Tf.com + " — lance à mão do ponto mais alto da água quente até " + A(Rf.y) + " m", [Jf, Tf.com]); return; }
var Uf = Rb("respiro", "agua_quente", Lf.o.dn, Qf, Rf, { material: Lf.o.material, aplicacao: "reservacao", continua: "p2", isolamento: true, saidaLivre: "respiro do " + If.nome + " " + Jf });
Pd.push(Uf); Mb.push({ a: Qf, b: Rf, r: Sf, sistema: "agua_quente", id: Uf.id });
kb.respiros.push(Jf);
kb.decisoes.push({ id: "bar.respiro", texto: "Respiro do " + If.nome + " " + Jf + " (instalação de baixa pressão, alimentada pela caixa " + $a.id + "): do ponto mais alto da água quente (" + A(Qf.y) + " m) subindo até " + A(Rf.y) + " m = nível máximo da caixa (" + A(Bf) + " m, o extravasor) + " + A(Nf) + " m — " + Of + ". A válvula de segurança na entrada de água fria é da família do aquecedor." });
});
var Cf = Ia($a, { dnSaida: Ub, dnX: ye ? Wd : null, dnL: ve ? Xd : null, dnE: $a.E ? Vd : null, dnSaida2: cb.saida2 ? cb.saida2.dn : null });
if (Cf.op) Pd.push(Cf.op);
function Df(If) { if (!If) return 0; var Jf = Math.atan2(-If.z, If.x) - $a.rot; while (Jf > Math.PI) Jf -= 2 * Math.PI; while (Jf <= -Math.PI) Jf += 2 * Math.PI; return z(Jf); }
Pd.push({ op: "instancia", id: $a.id, inst: { Ad_entrada: $a.E ? Vd : 0, Y_entrada: $a.E ? z($a.E.y - $a.yb) : 0, Ad_saida: Ub, Y_saida: z($a.S.y - $a.yb), Ad_saida2: cb.saida2 ? cb.saida2.dn : 0, Ang_saida2: cb.saida2 ? z(cb.saida2.ang) : 0,
Ad_extravasor: ye ? Wd : 0, Ang_extravasor: ye ? Df(ye.d) : 0, Y_extravasor: ye ? z(ye.t1.p1.y - $a.yb) : 0,
Ad_limpeza: ve ? Xd : 0, Ang_limpeza: ve ? Df(ve.d) : 0, Y_limpeza: ve ? z(ve.t1.p1.y - $a.yb) : 0 }, bar: $a.id, barParte: "adaptadores" });
Cf.pendencias.forEach(function (If) { lb(If.chave, If.texto, [$a.id]); });
if (Qa.test($a.id)) {
var Ef = oa(Cb, { x: $a.c.x - $a.R, z: $a.c.z }, { x: $a.c.x + $a.R, z: $a.c.z }, $a.R, $a.yb, true), Ff = z($a.yb - Ef);
if (Ef > -Infinity && Ff > Ta + B) lb("bar.base_caixa", nb + ": fica " + A(Ff) + " m acima do apoio (base a " + A($a.yb) + " m) e precisa de base ou estrutura de " + A(Ff) + " m, a confirmar com o projeto estrutural", [$a.id]);
}
var Gf = Kd.filter(function (If) { return kb.esperasLigadas.indexOf(If.trecho) >= 0; }).length;
if (cb.satelite) kb.decisoes.unshift({ id: "bar.satelite", texto: nb + " (" + ($a.volume ? A($a.volume).replace(",00", "") + " L, " : "") + "base a " + A($a.yb) + " m), interligada à caixa " + cb.satelite.primaria.id + ": saída DN " + Ub + " com registro de gaveta (isola esta caixa para manutenção) e ventilação logo depois dele, ligada ao coletor comum; extravasor DN " + Wd + " e limpeza com registro e saída livre; entrada de boia com registro. O barrilete e as colunas são os da caixa " + cb.satelite.primaria.id + "." });
else kb.decisoes.unshift({ id: "bar.barrilete", texto: nb + " (" + ($a.volume ? A($a.volume).replace(",00", "") + " L, " : "") + "base a " + A($a.yb) + " m): saída DN " + Ub + " com registro de gaveta (NBR 5626:2020 6.5.12.4 a) e ventilação do barrilete logo depois dele, subindo a " + A($b) + " m (Tigre p.72-73); barrilete " + (gb.MATERIAIS[wb] || {}).nome + " no ático/sobre a laje, " + (Gc ? "descendo da saída (" + A($a.S.y) + " m) pela tomada vertical até " + A(Dd) + " m, apoiado (NBR 5626:2020 6.9.3: os 5 kPa valem em todo ponto da rede, fora a tomada vertical — " + A($a.S.y - Dd) + " m de carga estática a mais no barrilete)," : "saindo a " + A(Dd) + " m") + " e descendo " + A(Jd * 100) + " % (R-C10, sem inflexão), em árvore (tê, nunca cruzeta); " + Gf + " coluna(s) descendo até as esperas, com registro no início de cada uma (6.5.12.4 b; Tigre p.71)" + (ab.some(function (If) { return If.predio; }) ? " — as colunas do prédio já têm o registro delas" : "") + ". Extravasor e limpeza DN " + Vd + " (≥ a entrada, Tigre p.74) com saída livre e visível; limpeza com registro junto da caixa (6.5.9.1); o extravasor a " + A(se) + " m, abaixo da entrada com a separação atmosférica" + ($d != null ? " de " + A($d * 1000).replace(",00", "") + " mm (Tabela 1, 6.15)" : "") + ". Alimentação pela boia com registro (6.5.8.2)." });
kb.barInfo = { id: $a.id, caixa: $a.id, colunas: Gf, esperas: kb.esperasLigadas.slice(), predios: ab.filter(function (If) { return If.predio && kb.esperasLigadas.indexOf(If.trecho) >= 0; }).map(function (If) { return If.predio; }), decisoes: kb.decisoes.slice(), pendencias: kb.pendencias.map(function (If) { return { chave: If.chave, motivo: If.texto }; }) };
var Hf = Pd.filter(function (If) { return If.op === "trecho"; })[0]; if (Hf) Hf.barInfo = kb.barInfo;
kb.novos = Mb;
kb.reservas = ab.filter(function (If) { return If.reserva && !If.passe && kb.esperasLigadas.indexOf(If.trecho) < 0; }).map(function (If) { return If.reserva; });
return kb;
}
function Ia(_a, $a) {
var ab = { op: null, pendencias: [], itens: [] }, bb = c(), cb = ((bb && bb.BITOLA_REF) || {}).pvc_soldavel || {};
var db = [];
function eb(nb, ob, pb) { var qb = db.filter(function (rb) { return rb.codigo === nb; })[0]; if (qb) { qb.fator += pb; return; } db.push({ codigo: nb, medida: "quantidade", fator: pb, rotulo: ba + ob }); }
var fb = l(), gb = fb && fb.familia ? fb.familia(_a.famId) : null, hb = gb ? v((gb.comercial || {}).produtos).filter(function (nb) { return nb[0] === _a.tipoId; })[0] : null;
if (hb && hb[da]) eb(String(hb[da]), x(hb[ca]) || "caixa d'água", 1);
else ab.pendencias.push({ chave: "bar.orc_caixa", texto: "Caixa d'água " + _a.id + ": sem a composição SINAPI do tipo (família sem ficha do fabricante) — use a hid-caixa-dagua do catálogo ou escolha a composição em Propriedades › Orçamento" });
function ib(nb, ob) { if (nb == null) return; var pb = aa.adaptador.cod[String(nb)]; if (pb) eb(pb, "adaptador com flange DN " + nb + " (" + ob + ")", 1); else ab.pendencias.push({ chave: "bar.orc_adaptador", texto: "Caixa d'água " + _a.id + ": adaptador com flange DN " + nb + " (" + ob + ") sem composição SINAPI conferida" }); }
function jb(nb, ob) { if (nb == null) return; var pb = Object.keys(aa.furo.cod).map(Number).sort(function (qb, rb) { return qb - rb; }).filter(function (qb) { return qb >= nb; }); if (pb.length) eb(aa.furo.cod[String(pb[0])], "furo Ø " + pb[0] + " mm na caixa (" + ob + ")", 1); else ab.pendencias.push({ chave: "bar.orc_furo", texto: "Caixa d'água " + _a.id + ": furo para DN " + nb + " (" + ob + ") sem composição SINAPI" }); }
ib($a.dnSaida, "saída"); ib($a.dnSaida2, "2ª saída, válvula de descarga"); ib($a.dnX, "extravasor"); ib($a.dnL, "limpeza");
jb($a.dnSaida, "saída"); jb($a.dnSaida2, "2ª saída, válvula de descarga"); jb($a.dnX, "extravasor"); jb($a.dnL, "limpeza"); jb($a.dnE, "entrada da boia");
if ($a.dnE != null) { var kb = cb[String($a.dnE)], lb = kb ? aa.boia.cod[kb] : null; if (lb) eb(lb, "torneira de boia " + kb + "\"", 1); else ab.pendencias.push({ chave: "bar.orc_boia", texto: "Caixa d'água " + _a.id + ": torneira de boia para DN " + $a.dnE + " sem composição SINAPI conferida" }); }
var mb = v(_a.f && _a.f.servicos).filter(function (nb) { return x(nb.rotulo).indexOf(ba) !== 0; });
ab.itens = db;
if (db.length) ab.op = { op: "orcar", id: _a.id, servicos: mb.map(function (nb) { var ob = { codigo: nb.codigo, medida: nb.medida, fator: nb.fator }; if (nb.rotulo) ob.rotulo = nb.rotulo; return ob; }).concat(db), bar: _a.id, barParte: "orcamento" };
return ab;
}
function Ja(_a, $a, ab) {
var bb = j(), cb = d(), db = r(), eb = c(), fb = m(), gb = i(); if (!bb || !cb || !db || !eb || !ab || !gb) return null;
var hb = v(_a.ops).concat([{ op: "lote", id: "previa-barrilete", ops: $a }]), ib = db.aplicar(hb), jb = cb.paraCalculo ? cb.paraCalculo(ib, hb) : ib;
var kb = null;
var lb = { modelo: { estado: jb, avaliarFam: _a.avaliarFam }, alimentacao: { tipo: "reservatorio", conector: ab.id + ":saida" }, opcoes: {} };
try { var mb = cb.aparelhosForcados ? cb.aparelhosForcados(hb) : {}; if (Object.keys(mb).length) lb.aparelhos = mb; var nb = cb.travados ? cb.travados(hb) : []; if (nb.length) lb.opcoes.travados = nb; } catch (Zb) {}
try { kb = bb.calcular(lb, gb.contexto(), null); } catch (Zb) { return { caixa: ab.id, erro: String(Zb && Zb.message || Zb), achados: [{ chave: "bar.pressao", texto: "Caixa d'água " + ab.id + ": a conferência de pressão falhou (" + (Zb && Zb.message ? Zb.message : Zb) + ") — rode o dimensionamento", elementos: [ab.id] }] }; }
var ob = { caixa: ab.id, status: kb.status, pontos: v(kb.pontos).map(function (Zb) { return { famInst: Zb.famInst, aparelho: Zb.aparelho, pdin: Zb.pressaoDinamica_kpa, pest: Zb.pressaoEstatica_kpa, pmin: Zb.pressaoMinima_kpa, ok: Zb.ok, status: Zb.status }; }), critico: kb.pontoCritico, achados: [] };
var pb = kb.fluido && kb.fluido.rho, qb = function (Zb) { return fb && fb.kpaParaM ? fb.kpaParaM(Zb, pb) : Zb / 9.80665; };
var rb = v(kb.pontos).filter(function (Zb) { return Zb.status === "reprovado" && w(Zb.pressaoDinamica_kpa, null) != null && w(Zb.pressaoMinima_kpa, null) != null && Zb.pressaoDinamica_kpa < Zb.pressaoMinima_kpa; }).map(function (Zb) { return { famInst: Zb.famInst, aparelho: Zb.aparelho, pressaoDinamica_kpa: Zb.pressaoDinamica_kpa, pressaoMinima_kpa: Zb.pressaoMinima_kpa }; });
function sb(Zb) { return v(kb.verificacoes).filter(function (_b) { return Zb.test(String(_b.nome)) && _b.ok === false && w(_b.valor, null) != null && w(_b.limite, null) != null; })[0]; }
var tb = sb(/pressão dinâmica mínima na rede/), ub = sb(/pressão na tomada vertical/);
ob.rede = tb ? { alvo: String(tb.alvo), pdin: w(tb.valor, 0), pmin: w(tb.limite, 0) } : null;
ob.tomada = ub ? { alvo: String(ub.alvo), pdin: w(ub.valor, 0), pmin: w(ub.limite, 0) } : null;
[[tb, "rede", "rede de distribuição, NBR 5626:2020 6.9.3"], [ub, "tomada", "tomada vertical, não pode ser negativa"]].forEach(function (Zb) { if (Zb[0]) rb.push({ famInst: String(Zb[0].alvo), aparelho: Zb[2], pressaoDinamica_kpa: w(Zb[0].valor, 0), pressaoMinima_kpa: w(Zb[0].limite, 0), rede: Zb[1] }); });
var vb = new RegExp("^bar-" + String(ab.id).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "-(saida|tomada|barrilete|coletor)-"), wb = [];
rb = rb.filter(function (Zb) { if (Zb.rede && vb.test(String(Zb.famInst))) { wb.push(Zb); return false; } return true; });
ob.barrileteColado = wb.length ? wb[0] : null;
var xb = "bar-" + ab.id + "-", yb = v($a).some(function (Zb) { return String(Zb.id).indexOf(xb + "barrilete-") === 0; }) && !v($a).some(function (Zb) { return String(Zb.id).indexOf(xb + "tomada-") === 0; });
var zb = wb.length ? wb[0].pressaoMinima_kpa : (function () { try { var Zb = gb.consulta("af.pressao.dinamica_minima_rede", null, "valor"); return Zb && Zb.ok ? w(Zb.valor, 0) : 0; } catch (_b) { return 0; } })();
var Ab = null;
if ((wb.length || yb) && ab.S && zb > 0) {
var Bb = -Infinity; v(ma(ib).lajes).forEach(function (Zb) { if (Zb.topo <= ab.S.y + B && ab.S.x >= Zb.x0 - B && ab.S.x <= Zb.x1 + B && ab.S.z >= Zb.z0 - B && ab.S.z <= Zb.z1 + B) Bb = Math.max(Bb, Zb.topo); });
if (Bb > -Infinity) { var Cb = Math.ceil((Bb + I(P.dnMinBarrilete) + H + qb(zb) + P.margemSubir - ab.S.y) / P.passoSubir - B) * P.passoSubir; if (Cb > B) Ab = z(Cb); }
}
if (Ab) ob.achados.push({ chave: "bar.barrilete_colado", texto: "Pressão: o barrilete da caixa " + ab.id + " corre colado no fundo dela (" + (wb.length ? wb.map(function (Zb) { return Zb.famInst + ": " + A(Zb.pressaoDinamica_kpa) + " kPa < " + A(Zb.pressaoMinima_kpa) + " kPa"; }).join(", ") : "na cota da saída, sem a carga mínima de " + A(zb) + " kPa") +
", NBR 5626:2020 6.9.3): a caixa está apoiada na laje e a saída não tem altura para descer. Suba a caixa " + A(Ab) + " m (fundo a " + A(ab.yb + Ab) + " m): a saída desce pela tomada até a laje e o barrilete corre apoiado nela, " + A(qb(zb)) + " m abaixo do nível d'água; apoio da caixa a confirmar com o estrutural.",
elementos: [ab.id].concat(wb.map(function (Zb) { return Zb.famInst; })), acao: { tipo: "ops", ops: [{ op: "instancia", id: ab.id, y: z(ab.yb + Ab) }], texto: "subir a caixa " + A(Ab) + " m" } });
else if (wb.length) ob.achados.push({ chave: "bar.barrilete_colado", texto: "Pressão: o barrilete da caixa " + ab.id + " corre colado no fundo dela (" + wb.map(function (Zb) { return Zb.famInst + ": " + A(Zb.pressaoDinamica_kpa) + " kPa < " + A(Zb.pressaoMinima_kpa) + " kPa"; }).join(", ") +
", NBR 5626:2020 6.9.3). Subir a caixa NÃO resolve: o barrilete sobe junto. O barrilete precisa correr pelo menos " + A(qb(wb[0].pressaoMinima_kpa) + P.margemSubir) + " m abaixo da saída — modele a laje/forro sob a caixa (o barrilete desce pela tomada e corre apoiado nela) ou eleve a caixa sobre uma base (o barrilete fica embaixo da base) e trace de novo.",
elementos: [ab.id].concat(wb.map(function (Zb) { return Zb.famInst; })), acao: null });
var Db = t(), Eb = null;
if (Db) { try { Eb = Db.mapa(kb, jb, _a.avaliarFam); } catch (Zb) { Eb = null; } }
if (Eb) Eb.pontos.forEach(function (Zb) {
if (Zb.faixa !== "baixa" || Zb.pmin == null || Zb.pdin == null) return;
var _b = rb.filter(function ($b) { return String($b.famInst) === Zb.famInst && !$b.rede; })[0];
if (_b) { if (Zb.pmin > _b.pressaoMinima_kpa) _b.pressaoMinima_kpa = Zb.pmin; }
else rb.push({ famInst: Zb.famInst, aparelho: Zb.aparelho, pressaoDinamica_kpa: Zb.pdin, pressaoMinima_kpa: Zb.pmin, daFamilia: true });
});
function Fb(Zb, _b) { var $b = Zb && Zb.cores ? v(Zb.cores.pontos).filter(function (ac) { return ac.famInst === _b; })[0] : null; return $b && $b.pdin != null && $b.pmin != null ? { pdin: $b.pdin, pmin: $b.pmin } : null; }
if (rb.length) {
var Gb = Math.max.apply(null, rb.map(function (Zb) { return Zb.pressaoMinima_kpa - Zb.pressaoDinamica_kpa; })), Hb = rb.filter(function (Zb) { return Zb.pressaoMinima_kpa - Zb.pressaoDinamica_kpa === Gb; })[0];
var Ib = Math.ceil((qb(Gb) + P.margemSubir) / P.passoSubir - B) * P.passoSubir;
var Jb = "";
if (!_a._semBase) {
try {
var Kb = null, Lb = null;
for (var Mb = 0; Mb < P.voltasCota; Mb++) {
var Nb = v(_a.ops).concat([{ op: "lote", id: "previa-elevar", ops: [{ op: "instancia", id: ab.id, y: z(ab.yb + Ib) }] }]);
var Ob = Aa({ estado: db.aplicar(Nb), avaliarFam: _a.avaliarFam, ops: Nb, parametros: _a.parametros, caixa: ab.id, pressao: true, oferta: false, _semBase: true });
Kb = v(Ob.pressao)[0];
Lb = Kb ? (Hb.rede ? (Kb[Hb.rede] || { pdin: Hb.pressaoMinima_kpa, pmin: Hb.pressaoMinima_kpa, semReprovacao: true }) : (Fb(Kb, Hb.famInst) || v(Kb.pontos).filter(function (Zb) { return Zb.famInst === Hb.famInst; })[0])) : null;
var Pb = Lb && !Lb.semReprovacao && Lb.pdin < Lb.pmin - B ? Lb.pmin - Lb.pdin : 0;
if (Kb && Kb.cores) v(Kb.cores.pontos).forEach(function (Zb) { if (Zb.faixa === "baixa" && Zb.pmin != null && Zb.pdin != null) Pb = Math.max(Pb, Zb.pmin - Zb.pdin); });
if (Kb && Kb.rede && !vb.test(String(Kb.rede.alvo)) && Kb.rede.pdin < Kb.rede.pmin - B) Pb = Math.max(Pb, Kb.rede.pmin - Kb.rede.pdin);
if (!(Pb > B)) break;
Ib += Math.ceil((qb(Pb) + P.margemSubir) / P.passoSubir - B) * P.passoSubir;
}
ob.depois = Lb ? { famInst: Hb.famInst, pdin: Lb.pdin, pmin: Lb.pmin, ok: Lb.pdin >= Lb.pmin - B } : null;
if (Lb && Lb.semReprovacao) Jb = "na " + (Hb.rede === "rede" ? "rede" : "tomada") + " (" + Hb.famInst + ") nenhum nó fica abaixo do mínimo (ATENDE)";
else if (Lb) Jb = "no " + Hb.famInst + " a pressão dinâmica passa de " + A(Hb.pressaoDinamica_kpa) + " para " + A(Lb.pdin) + " kPa (mínimo " + A(Lb.pmin) + " kPa" + (Lb.pdin >= Lb.pmin - B ? ", ATENDE" : ", ainda não atende") + ")";
} catch (Zb) { Jb = ""; }
}
ob.subir = z(Ib);
ob.achados.push({ chave: "bar.pressao_baixa", texto: "Pressão: a caixa " + ab.id + " está BAIXA para " + rb.map(function (Zb) { return Zb.famInst + " (" + (Zb.aparelho || "ponto") + ": " + A(Zb.pressaoDinamica_kpa) + " kPa < " + A(Zb.pressaoMinima_kpa) + " kPa)"; }).slice(0, 4).join(", ") + " — NBR 5626:2020 6.9.2 / pressão do fabricante, com os DN do dimensionamento e o nível d'água na saída (o mais desfavorável). Cota MÍNIMA do fundo da caixa: " + A(ab.yb + Ib) + " m (subir " + A(Ib) + " m); se não puder subir, pressurizador na saída (sugestão com o modelo abaixo).",
elementos: [ab.id, Hb.famInst], acao: { tipo: "ops", ops: [{ op: "instancia", id: ab.id, y: z(ab.yb + Ib) }], texto: "subir a caixa " + A(Ib) + " m" } });
var Qb = Ma(_a, ab, Ib, "Pressão baixa no ponto mais desfavorável (" + Hb.famInst + "):", Jb);
var Rb = Qb.filter(function (Zb) { return Zb.acao; });
if (Rb.length) { var Sb = ob.achados[ob.achados.length - 1]; Sb.acao = Rb[0].acao; Sb.texto = Sb.motivo = Sb.texto + " Opções: elevar " + A(Ib) + " m sobre base de madeira ou metálica (abaixo)."; }
Qb.forEach(function (Zb) { ob.achados.push(Zb); });
}
if (Db && Eb) {
try {
ob.cores = Eb;
var Tb = v(kb.trechos).reduce(function (Zb, _b) { return Math.max(Zb, w(_b.vazao_ls, 0)); }, 0);
ob.sugestoes = Db.sugestoes(ob.cores, { caixa: { id: ab.id, yb: ab.yb, H: ab.H, cotaMax: w(ab.f && ab.f.inst && ab.f.inst[u], 0) }, subir: ob.subir != null ? ob.subir : null, vazao_ls: Tb > 0 ? Tb : null });
} catch (Zb) { ob.cores = null; ob.sugestoes = []; }
}
var Ub = v(kb.verificacoes).filter(function (Zb) { return /pressão estática máxima/.test(String(Zb.nome)) && Zb.ok === false; })[0];
if (Ub) {
var Vb = w(Ub.valor, 0) - w(Ub.limite, 0), Wb = Math.ceil((qb(Vb) + P.margemSubir) / P.passoSubir - B) * P.passoSubir;
var Xb = v(kb.pontos).filter(function (Zb) { return w(Zb.pressaoDinamica_kpa, null) != null && w(Zb.pressaoMinima_kpa, null) != null; }).reduce(function (Zb, _b) { return Math.min(Zb, _b.pressaoDinamica_kpa - _b.pressaoMinima_kpa); }, Infinity);
var Yb = Xb < Infinity && qb(Xb) >= Wb;
ob.achados.push({ chave: "bar.pressao_alta", texto: "Pressão: a estática passa do limite (" + A(Ub.valor) + " kPa > " + A(Ub.limite) + " kPa, NBR 5626:2020 6.9.4) — " + (Yb ? "baixe a caixa " + A(Wb) + " m (a mínima ainda atende)" : "a caixa não pode baixar sem faltar pressão em cima: válvula redutora de pressão (VRP) no ramal dos pavimentos de baixo (o catálogo de acessórios ainda não tem a VRP: lance à mão)"),
elementos: [ab.id].concat(v(Ub.alvo ? [Ub.alvo] : [])), acao: Yb ? { tipo: "ops", ops: [{ op: "instancia", id: ab.id, y: z(ab.yb - Wb) }], texto: "baixar a caixa " + A(Wb) + " m" } : null });
}
if (Ab) ob.subir = z(Math.max(w(ob.subir, 0), Ab));
return ob;
}
function Ka(_a, $a) { var ab = "base-" + $a; return String(_a) === ab || String(_a).indexOf(ab + "-") === 0; }
function La(_a, $a) { var ab = s(); return v(_a && _a.familias).filter(function (bb) { return ab && bb.famId === ab.FAM && Ka(bb.id, $a.id); })[0] || null; }
function Ma(_a, $a, ab, bb, cb) {
var db = s(); if (!db || !(_a.comBase || Za.comBase === true) || _a._semBase || !(ab > 0)) return [];
var eb = La(_a.estado, $a), fb = eb ? w(eb.y, $a.yb) : $a.yb, gb = z((eb ? Math.max(0, $a.yb - fb) : 0) + ab), hb = "base-" + $a.id + (eb ? "-" + (Number(String(eb.id).split("-").pop()) + 1 || 2) : "");
var ib = [];
db.opcoes({ caixa: $a, elevar: gb, apoio: fb, id: hb }).forEach(function (jb) {
if (!jb || !jb.ok) return;
var kb = jb.material === "metalica" ? "METÁLICA" : "DE MADEIRA";
if (!jb.fecha) { ib.push({ chave: "bar.base_" + jb.material + "_nao_fecha", texto: bb + " Base " + kb + " sob a caixa " + $a.id + ": " + jb.status + " (" + jb.verificacoes.filter(function (pb) { return !pb.ok; }).map(function (pb) { return pb.nome + " η = " + A(pb.eta); }).join("; ") + ") — a base é estrutura de projeto: o RT dimensiona.", elementos: [$a.id], base: jb, acao: null }); return; }
var lb = (eb ? [{ op: "apagar", id: String(eb.id) }] : []).concat(jb.ops), mb = z(w(jb.elevar, gb) - (gb - ab));
var nb = jb.precoRef ? " — R$ " + A(jb.precoRef.valor) + " (" + (jb.precoRef.provisorio ? "PROVISÓRIO: " : "") + "SETOP-MG/kg)" : " — orçada pelas composições SINAPI " + jb.servicos.map(function (pb) { return pb.codigo; }).filter(function (pb, qb, rb) { return rb.indexOf(pb) === qb; }).join(", ");
var ob = " Ganho: +" + A(db._int.ganhoKpa(mb)) + " kPa (" + A(mb) + " mca" + (mb > ab + B ? ": a base pede subir " + A(mb) + " m, mais que os " + A(ab) + " m da pressão" : "") + ")" + (cb ? " — " + cb : "") + ".";
ib.push({ chave: "bar.base_" + jb.material, texto: bb + " Base " + kb + " sob a caixa " + $a.id + ": " + A(jb.L) + " × " + A(jb.L) + " m, " + A(gb) + " m de altura (" + jb.status + "); caixa cheia " + A(jb.cargas.caixa_kN) + " kN + estrutura " + A(jb.cargas.estrutura_kN) + " kN = " + A(jb.cargas.porPilar_kN) + " kN por pilar" + nb + "." + ob,
motivo: "", elementos: [$a.id], base: jb, acao: { tipo: "ops", ops: lb, texto: "elevar a caixa " + A(mb) + " m sobre base " + (jb.material === "metalica" ? "metálica" : "de madeira") } });
});
ib.forEach(function (jb) { jb.motivo = jb.texto; });
return ib;
}
function Na(_a) {
var $a = _a.estado || {}, ab = d(), bb = k(), cb = i();
var db = _a.programa && _a.programa.uso ? JSON.parse(JSON.stringify(_a.programa)) : null, eb = [];
if (db) eb.push("pelo programa de necessidades (Instalações › cálculo: uso " + String(db.uso).replace(/_/g, " ") + (db.populacao != null ? ", " + db.populacao + " pessoa(s)" : (db.dormitorios != null ? ", " + db.dormitorios + " dormitório(s)" : "")) + " — confira o porte)");
if (!db) {
var fb = v($a.ambientes).filter(function (kb) { return /dormit|quarto|su[ií]te/i.test(x(kb && kb.nome)); }).length;
var gb = v($a.familias).filter(function (kb) { return ab.tipoDaFamilia && /^chuveiro/.test(String(ab.tipoDaFamilia(kb.famId, kb.tipoId) || "")); }).length;
if (!fb) { fb = 2 * Math.max(1, gb); eb.push("sem o programa e sem dormitório no modelo: " + fb + " dormitório(s) = 2 por banheiro (" + Math.max(1, gb) + " chuveiro(s)) — premissa CONSERVADORA do motor, sem fonte: informe o programa de necessidades (uso e dormitórios) para o volume certo"); }
else eb.push("dormitórios contados pelos ambientes do modelo: " + fb);
db = { uso: "residencial_unifamiliar", dormitorios: fb };
eb.push("uso residencial unifamiliar (premissa: informe o uso no programa)");
}
var hb = cb.contexto(), ib = bb.calcular(db, hb), jb = ib && ib.reservacao ? ib.reservacao.total_min_L : null;
return { V: jb, Pr: ib, prog: db, premissas: eb };
}
function Oa(_a, $a) {
var ab = n(), bb = ab && ab.porId ? ab.porId("hid-caixa-dagua") : null, cb = k(), db = i();
if (!bb || !cb || !db || $a.famId !== "hid-caixa-dagua" || !(w($a.volume, 0) > 0)) return null;
var eb = Na(_a), fb = eb.V; if (fb == null || !(fb > 0)) return null;
var gb = v(bb.tipos).filter(function (lb) { return !lb.legado; }).map(function (lb) { var mb = typeof _a.avaliarFam === "function" ? _a.avaliarFam("hid-caixa-dagua", lb.id, {}) : null; return { t: lb, v: mb && mb.valores ? w(mb.valores.Volume_L, null) : null }; }).filter(function (lb) { return lb.v != null; }).sort(function (lb, mb) { return lb.v - mb.v; });
var hb = -1; gb.forEach(function (lb, mb) { if (hb < 0 && lb.v >= fb - B) hb = mb; });
if (hb < 0) return null;
var ib = gb[hb], jb = gb[hb + 1] || null;
if (!($a.volume > ib.v + B && ($a.volume > 1.5 * fb + B || (jb && $a.volume > jb.v + B)))) return null;
var kb = function (lb) { return A(lb).replace(",00", ""); };
return { texto: "Caixa d'água " + $a.id + ": a de " + kb($a.volume) + " L é maior que o necessário — a reservação calculada é de " + kb(fb) + " L (" + v(eb.Pr && eb.Pr.consumoDiario && eb.Pr.consumoDiario.passos).join("; ") + " × 1 dia, NBR 5626:2020 6.5.6.2" + (eb.premissas.length ? "; " + eb.premissas.join("; ") : "") + ") e o menor tamanho comercial que atende no catálogo é o de " + kb(ib.v) + " L. Caixa grande demais pesa na laje e deixa a água parada (cloro some, risco sanitário).",
acao: { tipo: "ops", ops: [{ op: "instancia", id: $a.id, tipoId: ib.t.id }], texto: "trocar pela de " + kb(ib.v) + " L" }, volumeNecessario: fb, volumeSugerido: ib.v, tipoId: ib.t.id };
}
var Pa = /reservat[oó]rio|cisterna|caixa[ _-]*(d['’]?|de)?[ _-]*[aá]gua/i, Qa = /^caixa\d+$/;
function Ra(_a) {
var $a = n(), ab = v((_a.estado || {}).familias).filter(function (db) {
if (!db || O[db.famId]) return false; var eb = a.HidBiblioteca, fb = ($a && $a.porId && $a.porId(db.famId)) || (eb && eb.familia && eb.familia(db.famId)) || {};
return Pa.test(String(db.famId)) || Pa.test(String(fb.nome || ""));
})[0];
if (ab) return "o projeto já tem um reservatório (" + ab.id + ") que o barrilete automático não liga, e outra caixa seria a segunda";
var bb = {}, cb = false;
fa(_a.ops).forEach(function (db) { var eb = String(db.id); if (db.op === "familia" && db.famId === "hid-caixa-dagua" && Qa.test(eb)) bb[eb] = 1; else if (db.op === "apagar" && bb[eb]) cb = true; });
if (cb) return "você apagou a que o Traçar tinha posto";
return typeof _a.umAmbiente === "function" && _a.umAmbiente() ? "aqui só um ambiente está sendo refeito, e a caixa é do projeto inteiro" : null;
}
var Sa = 0.05;
var Ta = 0.05;
function Ua(_a, $a) { var ab = false; for (var bb = 0, cb = $a.length - 1; bb < $a.length; cb = bb++) { var db = $a[bb], eb = $a[cb]; if (((db.z > _a.z) !== (eb.z > _a.z)) && (_a.x < (eb.x - db.x) * (_a.z - db.z) / (eb.z - db.z) + db.x)) ab = !ab; } return ab; }
function Va(_a, $a, ab) {
if (!_a) return ab.x >= $a.x0 - B && ab.x <= $a.x1 + B && ab.z >= $a.z0 - B && ab.z <= $a.z1 + B;
if (v(_a.contorno).length >= 3) return Ua(ab, _a.contorno) && !v(_a.furos).some(function (fb) { return fb && v(fb.pts).length >= 3 && Ua(ab, fb.pts); });
var bb = Math.cos(w(_a.rotY, 0)), cb = Math.sin(w(_a.rotY, 0)), db = ab.x - w(_a.cx, 0), eb = ab.z - w(_a.cz, 0);
return Math.abs(db * bb - eb * cb) <= w(_a.comprimento, 0) / 2 + B && Math.abs(db * cb + eb * bb) <= w(_a.espessura, 0) / 2 + B;
}
function Wa(_a) {
var $a = c(), ab = e(), bb = ma(_a.estado), cb = $a && $a.volumesFamilias ? v($a.volumesFamilias(_a.estado, _a.avaliarFam)) : [], db = 0.01, eb = 16, fb = {};
v(_a.estado && _a.estado.caixas).forEach(function (mb) { if (mb && mb.tipo === "laje") fb[String(mb.id)] = mb; });
function gb(mb, nb) { var ob = [mb]; [_a.R, _a.R / 2].forEach(function (pb) { for (var qb = 0; qb < eb; qb++) ob.push({ x: mb.x + pb * nb * Math.cos(2 * Math.PI * qb / eb), z: mb.z + pb * nb * Math.sin(2 * Math.PI * qb / eb) }); }); return ob; }
function hb(mb, nb, ob) { return N({ x: mb.x, y: 0, z: mb.z }, { x: mb.x, y: 0, z: mb.z }, { x: nb.x, y: 0, z: nb.z }, { x: ob.x, y: 0, z: ob.z }); }
function ib(mb, nb, ob, pb, qb, rb) { var sb = mb.x - nb.x, tb = mb.z - nb.z, ub = Math.max(0, Math.abs(sb * ob + tb * pb) - qb), vb = Math.max(0, Math.abs(-sb * pb + tb * ob) - rb); return Math.sqrt(ub * ub + vb * vb); }
function jb(mb) {
var nb = oa(bb, { x: mb.x - _a.R, z: mb.z }, { x: mb.x + _a.R, z: mb.z }, _a.R, Infinity, true), ob = {}, pb = 0;
if (!(nb > -Infinity)) return { y: null, ids: ob, noAr: 0 };
var qb = bb.lajes.filter(function (sb) { return Math.abs(sb.topo - nb) <= db; }), rb = gb(mb, 1);
rb.forEach(function (sb) { var tb = qb.filter(function (ub) { return Va(fb[String(ub.id)], ub, sb); })[0]; if (tb) ob["laje"] = 1; else pb++; });
bb.paredes.forEach(function (sb) { if (Math.abs(sb.topo - nb) <= db && hb(mb, sb.p1, sb.p2) <= sb.esp / 2 + _a.R) ob[sb.id] = 1; });
bb.vigas.forEach(function (sb) { if (Math.abs(sb.topo - nb) <= db && hb(mb, sb.p1, sb.p2) <= w(sb.largura, 0) / 2 + _a.R) ob[sb.id] = 1; });
return { y: nb, ids: ob, noAr: pb };
}
function kb(mb, nb) {
var ob = nb + _a.H, pb = _a.R + Sa - B;
function qb(rb, sb) { return sb > nb + db && rb < ob + Sa - B; }
if (bb.paredes.some(function (rb) { return qb(rb.base, rb.topo) && hb(mb, rb.p1, rb.p2) - rb.esp / 2 < pb; })) return "parede";
if (bb.vigas.some(function (rb) { return qb(rb.topo - w(rb.altura, 0), rb.topo) && hb(mb, rb.p1, rb.p2) - w(rb.largura, 0) / 2 < pb; })) return "viga";
if (v(_a.obst.pilares).some(function (rb) { var sb = Math.cos(w(rb.rotY, 0)), tb = Math.sin(w(rb.rotY, 0)); return qb(w(rb.base, 0), w(rb.base, 0) + w(rb.altura, 0)) && ib(mb, rb, sb, -tb, w(rb.largura, 0) / 2, w(rb.profundidade, 0) / 2) < pb; })) return "pilar";
if (cb.some(function (rb) { return qb(rb.y0, rb.y1) && ib(mb, { x: rb.cx, z: rb.cz }, rb.ux, rb.uz, rb.hl, rb.hw) < pb; })) return "familia";
if (ab.telhadoAbaixoDe && gb(mb, 1 + Sa / _a.R).some(function (rb) { var sb = ab.telhadoAbaixoDe(_a.obst.telhados, rb.x, rb.z); return !!sb && qb(sb.y, sb.topo); })) return "telhado";
return null;
}
var lb = jb(_a.de);
return function (mb, nb) {
var ob = jb(mb); if (ob.y !== lb.y || ob.noAr > lb.noAr || Object.keys(lb.ids).some(function (pb) { return !ob.ids[pb]; })) return false;
return nb == null && lb.y == null ? true : !kb(mb, nb == null ? lb.y : nb);
};
}
function Xa(_a, $a) {
var ab = _a.estado || {}, bb = _a.avaliarFam, cb = d(), db = n(), eb = k(), fb = i(), gb = l(), hb = r();
var ib = db && db.porId ? db.porId("hid-caixa-dagua") : null;
if (!ib || !eb || !fb || !hb) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo: as " + $a.length + " espera(s) de água fria ficam abertas — ponha a caixa (biblioteca hid-caixa-dagua) e trace de novo", elementos: $a.map(function (hc) { return hc.trecho; }), acao: null } };
var jb = Na(_a), kb = jb.prog, lb = jb.premissas, mb = jb.Pr, nb = jb.V;
if (nb == null) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo e sem a reservação do programa (" + v(mb && mb.reservacao && mb.reservacao.passos).join("; ") + ") — ponha a caixa e trace de novo", elementos: $a.map(function (hc) { return hc.trecho; }), acao: null } };
var ob = v(ib.tipos).map(function (hc) { var ic = bb ? bb("hid-caixa-dagua", hc.id, {}) : null; return { t: hc, v: ic && ic.valores ? w(ic.valores.Volume_L, null) : null, av: ic }; }).filter(function (hc) { return hc.v != null; }).sort(function (hc, ic) { return hc.v - ic.v; });
var pb = ob.filter(function (hc) { return hc.v >= nb - B; })[0];
if (!pb) return { pendencia: { chave: "bar.sem_caixa", texto: "Sem caixa d'água no modelo: a reservação de " + A(nb) + " L passa da maior caixa do catálogo — use mais de uma caixa ou reservatório (tanque)", elementos: $a.map(function (hc) { return hc.trecho; }), acao: null } };
var qb = gb && gb.familia ? gb.familia("hid-caixa-dagua") : null, rb = qb ? v((qb.comercial || {}).produtos).filter(function (hc) { return hc[0] === pb.t.id; })[0] : null;
var sb = rb && rb[da] && gb.sinapi ? gb.sinapi(rb[da]) : null;
var tb = { x: 0, z: 0 }; $a.forEach(function (hc) { tb.x += hc.x / $a.length; tb.z += hc.z / $a.length; });
var ub = e(), vb = ub.obstaculosDoBim(ab, null), wb = v(vb.ambientes);
function xb(hc) { var ic = { x: 0, z: 0 }; hc.contorno.forEach(function (jc) { ic.x += jc.x / hc.contorno.length; ic.z += jc.z / hc.contorno.length; }); return ic; }
function yb(hc, ic) { var jc = false; for (var kc = 0, lc = ic.length - 1; kc < ic.length; lc = kc++) { var mc = ic[kc], nc = ic[lc]; if (((mc.z > hc.z) !== (nc.z > hc.z)) && (hc.x < (nc.x - mc.x) * (hc.z - mc.z) / (nc.z - mc.z) + mc.x)) jc = !jc; } return jc; }
var zb = wb.filter(function (hc) { return v(ab.familias).some(function (ic) { return cb.tipoDaFamilia && cb.tipoDaFamilia(ic.famId, ic.tipoId) && yb({ x: w(ic.x, 0), z: w(ic.z, 0) }, hc.contorno); }); });
var Ab = wb.filter(function (hc) { return /t[eé]cnic|reservat|caixa d/i.test(x(hc.nome)); });
var Bb = null, Cb;
if (Ab.length) { Bb = Ab.sort(function (hc, ic) { return J(xb(hc), tb) - J(xb(ic), tb); })[0]; Cb = "sobre a área técnica " + Bb.nome; }
else if (zb.length) { Bb = zb.sort(function (hc, ic) { return J(xb(hc), tb) - J(xb(ic), tb); })[0]; Cb = "sobre o ambiente molhado " + Bb.nome + " — o mais perto do centro das esperas de água fria (o barrilete mais curto)"; }
else Cb = "sobre o centro das esperas de água fria (o barrilete mais curto; sem ambiente delimitado no modelo)";
var Db = Bb ? xb(Bb) : tb;
var Eb = "", Fb = null, Gb = null, Hb = [], Ib = null, Jb = "com a saída virada para as esperas";
(function () {
var hc = w(pb.av.valores.Diametro, 0) / 2, ic = oa(ma(ab), { x: Db.x - hc, z: Db.z }, { x: Db.x + hc, z: Db.z }, hc, Infinity, true);
var jc = ic > -Infinity ? ic : Math.max.apply(null, $a.map(function (uc) { return uc.y; }));
var kc = v(ab.instalacoes && ab.instalacoes.trechos).filter(function (uc) { return uc.sistema !== "agua_fria" && Math.max(uc.p1.y, uc.p2.y) > jc + 0.05; });
var lc = pb.av.caixaObstaculo || pb.av.caixa, mc = hc; if (lc) [[lc.x0, lc.z0], [lc.x0, lc.z1], [lc.x1, lc.z0], [lc.x1, lc.z1]].forEach(function (uc) { if (isFinite(uc[0]) && isFinite(uc[1])) mc = Math.max(mc, Math.hypot(uc[0], uc[1])); });
function nc(uc, vc) {
return kc.filter(function (wc) {
var xc = wc.p2.x - wc.p1.x, yc = wc.p2.z - wc.p1.z, zc = xc * xc + yc * yc, Ac = zc > B ? Math.max(0, Math.min(1, ((uc.x - wc.p1.x) * xc + (uc.z - wc.p1.z) * yc) / zc)) : 0;
return Math.hypot(uc.x - wc.p1.x - xc * Ac, uc.z - wc.p1.z - yc * Ac) < vc + w(wc.dn, 0) / 2000 + w(P.afastamento, 0.10);
});
}
Fb = function (uc, vc) { return (!Bb || yb(uc, Bb.contorno)) && nc(uc, mc).length <= nc(vc, mc).length; };
var oc = nc(Db, mc), pc = [mc, hc]; if (!oc.length) return;
for (var qc = 0; qc < pc.length; qc++) for (var rc = 1; rc <= 20; rc++) for (var sc = 0; sc < 16; sc++) {
var tc = { x: z(Db.x + rc * 0.1 * Math.cos(sc * Math.PI / 8)), z: z(Db.z + rc * 0.1 * Math.sin(sc * Math.PI / 8)) };
if ((!Bb || yb(tc, Bb.contorno)) && !nc(tc, pc[qc]).length) { Eb = "; andou " + A(rc * 0.1) + " m do centro para livrar " + oc.map(function (uc) { return uc.id; }).join(", "); Db = tc; return; }
}
})();
var Kb = tb.x - Db.x, Lb = tb.z - Db.z, Mb = Math.abs(Kb) + Math.abs(Lb) > B ? Math.atan2(-Lb, Kb) : 0;
var Nb = 0, Ob = 0; if (Bb) Bb.contorno.forEach(function (hc, ic) { var jc = Bb.contorno[(ic + 1) % Bb.contorno.length], kc = Math.hypot(jc.x - hc.x, jc.z - hc.z); if (kc > Ob + B) { Ob = kc; Nb = Math.atan2(-(jc.z - hc.z), jc.x - hc.x); } });
Mb = Nb + Math.round((Mb - Nb) / (Math.PI / 2)) * (Math.PI / 2);
var Pb = Db, Qb = Mb, Rb = Eb, Sb = Jb, Tb = null;
(function () {
var hc = { op: "familia", id: "caixa-prova", famId: "hid-caixa-dagua", tipoId: pb.t.id, x: z(Db.x), y: 0, z: z(Db.z), rotY: z(Mb), inst: {} }, ic = null;
try { ic = ha(hb.aplicar([hc]), bb)[0]; } catch (Cc) { ic = null; } if (!ic || !ic.S) return;
var jc = { x: ic.S.x + Math.cos(Mb) * P.tocoSaida - Db.x, z: ic.S.z - Math.sin(Mb) * P.tocoSaida - Db.z }, kc = {}, lc = _(), mc = 0.6;
xa(_a).forEach(function (Cc) { kc[Cc.toco] = Cc; });
function nc(Cc) { return kc[Cc.trecho] || Cc; }
var oc = $a.filter(function (Cc) { return Cc.valvula && Cc.predio == null && !Cc.aq; }), pc = $a.filter(function (Cc) { return oc.indexOf(Cc) < 0; });
var qc = oc.length > 0 && pc.length > 0, rc = (qc ? pc : $a).map(nc), sc = qc ? oc.map(nc) : [];
function tc(Cc, Dc) { var Ec = Math.cos(Dc), Fc = Math.sin(Dc); return { x: Cc.x * Ec + Cc.z * Fc, z: Cc.z * Ec - Cc.x * Fc }; }
var uc = Wa({ estado: ab, avaliarFam: bb, obst: vb, de: Db, R: w(pb.av.valores.Diametro, 0) / 2, H: w(pb.av.valores.Altura, 0) });
function vc(Cc, Dc) { var Ec = 0; Cc.forEach(function (Fc) { var Gc = Dc.x - Fc.x, Hc = Dc.z - Fc.z; Ec += $(Gc) + $(Hc); if (Math.sqrt(Gc * Gc + Hc * Hc) < lc - B) Ec += $a.length * 2; }); return Ec; }
var wc = null;
function xc(Cc) {
var Dc = tc(jc, Cc * Math.PI / 2), Ec = sc.length ? [tc(Dc, Q[0]), tc(Dc, Q[1])] : [];
[Dc].concat(Ec).forEach(function (Hc) { Hc.x += Db.x; Hc.z += Db.z; });
function Fc(Hc) {
var Ic = [0]; function Jc(Kc, Lc) { Kc.forEach(function (Mc) { [0, lc, -lc].forEach(function (Nc) { var Oc = Mc[Hc] + Nc - Lc[Hc]; if (Math.abs(Oc) <= mc) Ic.push(Oc); }); }); }
Jc(rc, Dc); Ec.forEach(function (Kc) { Jc(sc, Kc); });
return Ic;
}
function Gc(Hc, Ic) { function Jc(Kc) { return { x: Kc.x + Hc, z: Kc.z + Ic }; } return vc(rc, Jc(Dc)) + (Ec.length ? Math.min(vc(sc, Jc(Ec[0])), vc(sc, Jc(Ec[1]))) : 0); }
Fc("x").forEach(function (Hc) { Fc("z").forEach(function (Ic) {
var Jc = { x: z(Db.x + Hc), z: z(Db.z + Ic) }, Kc = Math.sqrt(Hc * Hc + Ic * Ic); if (Kc > mc + B) return;
var Lc = Gc(Hc, Ic); Hb.push({ n: Lc, L: Kc, q: Jc, volta: Cc }); if (wc && !(Lc < wc.n || (Lc === wc.n && Kc < wc.L - B))) return;
if (Kc > B && ((Fb && !Fb(Jc, Db)) || !uc(Jc, null))) return;
wc = { n: Lc, L: Kc, q: Jc, volta: Cc };
}); });
}
var yc = tc(jc, Math.PI / 2), zc = yc.x * Kb + yc.z * Lb >= 0 ? 1 : 3;
[0, zc, 4 - zc, 2].forEach(function (Cc) { if (!wc || wc.n) xc(Cc); });
var Ac = { de: Db, texto: Eb, cabe: uc, rot: Mb, virada: Jb }; Tb = uc;
var Bc = wc; wc = { n: -1, L: 0 }; [0, 1, 2, 3].forEach(function (Cc) { if (!Hb.some(function (Dc) { return Dc.volta === Cc; })) xc(Cc); }); wc = Bc;
if (wc && wc.volta) { Mb += wc.volta * Math.PI / 2; if (Mb > Math.PI + B) Mb -= 2 * Math.PI; Jb = "com a saída num quarto de volta em que a descida fica no prumo ou afastada das colunas"; }
if (wc && wc.L > B) { Gb = Ac; Db = wc.q; Eb += (Eb ? " e mais " : "; andou ") + A(wc.L) + " m para a descida ficar no prumo ou afastada das colunas"; }
})();
var Ub = ma(ab), Vb = w(pb.av.valores.Diametro, 0) / 2, Wb, Xb, Yb, Zb, _b, $b; bc();
if (Gb && !Gb.cabe(Db, Zb.y)) { Db = Gb.de; Eb = Gb.texto; Mb = Gb.rot; Jb = Gb.virada; bc(); }
(function () {
var hc = ac(Ib); if (!hc) return;
var ic = { nota: hc, pos: Db, rot: Mb, texto: Eb, virada: Jb }, jc = { de: Pb, rot: Qb, texto: Rb }, kc = [ic];
var lc = Hb.sort(function (sc, tc) { return sc.n - tc.n || sc.L - tc.L; });
for (var mc = 0, nc = 0; mc < lc.length && nc < U && ic.nota; mc++) {
var oc = lc[mc], pc = Qb + oc.volta * Math.PI / 2; if (pc > Math.PI + B) pc -= 2 * Math.PI;
if (kc.some(function (sc) { return Math.hypot(sc.pos.x - oc.q.x, sc.pos.z - oc.q.z) < 0.05 && Math.abs(sc.rot - pc) < B; })) continue;
if (oc.L > B && ((Fb && !Fb(oc.q, Pb)) || !Tb(oc.q, null))) continue;
nc++; Db = oc.q; Mb = pc; bc(); if (oc.L > B && !Tb(Db, Zb.y)) continue;
var qc = ac(Ib), rc = { nota: qc, pos: Db, rot: Mb, texto: jc.texto + (oc.L > B ? (jc.texto ? " e mais " : "; andou ") + A(oc.L) + " m para o barrilete montar sem peça curta e longe do esgoto" : ""), virada: oc.volta ? "com a saída num quarto de volta em que a descida fica no prumo ou afastada das colunas" : Sb };
kc.push(rc); if (qc < ic.nota) ic = rc;
}
Db = ic.pos; Mb = ic.rot; Eb = ic.texto; Jb = ic.virada; if (!Zb || Zb.x !== z(Db.x) || Zb.z !== z(Db.z) || Zb.rotY !== z(Mb)) bc();
})();
function ac(hc) {
if (!hc || !hc.R || !hc.R.ligadas) return Infinity;
var ic = "bar-" + Yb + "-", jc = 0, kc = hb.aplicar(hc.todos.concat([{ op: "lote", id: "previa-nota", ops: hc.R.ops }])), lc = v(kc.instalacoes && kc.instalacoes.trechos);
var mc = lc.filter(function (qc) { return qc.sistema === "esgoto" || qc.sistema === "ventilacao"; });
function nc(qc, rc) {
var sc = K(qc.p1, qc.p2) * K(rc.p1, rc.p2), tc = sc > B ? Math.abs((qc.p2.x - qc.p1.x) * (rc.p2.x - rc.p1.x) + (qc.p2.y - qc.p1.y) * (rc.p2.y - rc.p1.y) + (qc.p2.z - qc.p1.z) * (rc.p2.z - rc.p1.z)) / sc : 1;
return rc.sistema === "ventilacao" && tc < Math.SQRT1_2 ? S : w(P.afastamento, 0.10);
}
lc.forEach(function (qc) {
var rc = String(qc.id); if (rc.indexOf(ic) || !/^(barrilete|tomada|coluna)-/.test(rc.slice(ic.length))) return;
if (!/^coluna/.test(rc.slice(ic.length)) && K(qc.p1, qc.p2) < P.tocoMin - 0.005) jc++;
if (mc.some(function (sc) { return N(qc.p1, qc.p2, sc.p1, sc.p2) - w(qc.dn, 0) / 2000 - w(sc.dn, 0) / 2000 < nc(qc, sc) - 0.002; })) jc++;
});
var oc = lc.filter(function (qc) { return String(qc.id).indexOf(ic + "barrilete-") === 0 && Math.hypot(qc.p2.x - qc.p1.x, qc.p2.z - qc.p1.z) > 0.05; });
function pc(qc, rc) { var sc = K(qc.p1, rc) <= T ? qc.p2 : (K(qc.p2, rc) <= T ? qc.p1 : null); if (!sc) return null; var tc = Math.hypot(sc.x - rc.x, sc.z - rc.z); return { x: (sc.x - rc.x) / tc, z: (sc.z - rc.z) / tc, L: tc, p: sc }; }
oc.forEach(function (qc) {
oc.forEach(function (rc) { if (rc === qc) return; var sc = pc(rc, qc.p1); if (!sc || sc.L > 0.6) return;
oc.forEach(function (tc) { if (tc === qc || tc === rc) return; var uc = pc(tc, qc.p2); if (!uc || Math.abs(uc.L - sc.L) > 0.05 || sc.x * uc.x + sc.z * uc.z < 0.99) return;
if (oc.some(function (vc) { return vc !== rc && vc !== qc && pc(vc, sc.p); }) || oc.some(function (vc) { return vc !== tc && vc !== qc && pc(vc, uc.p); })) jc += 0.5; }); });
});
return jc + Math.max(0, $a.length - hc.R.ligadas) * 100;
}
function bc() {
Wb = oa(Ub, { x: Db.x - Vb, z: Db.z }, { x: Db.x + Vb, z: Db.z }, Vb, Infinity, true);
var hc = Math.max.apply(null, $a.map(function (sc) { return sc.y; }));
$b = null;
if (!(Wb > -Infinity)) {
var ic = v(_a.niveis); if (!ic.length) { try { ic = a.Bim2D && a.Bim2D.niveis ? v(a.Bim2D.niveis()) : []; } catch (sc) { ic = []; } }
var jc = hc; v(ab.familias).forEach(function (sc) { if (cb && cb.tipoDaFamilia && cb.tipoDaFamilia(sc.famId, sc.tipoId) && w(sc.y, null) != null) jc = Math.max(jc, w(sc.y, 0)); });
ic.forEach(function (sc) { var tc = w(sc.y != null ? sc.y : sc.elevacao, null); if (tc != null && tc >= jc - B && ($b == null || tc < $b)) $b = tc; });
}
Xb = z(Wb > -Infinity ? Wb : ($b != null ? $b : hc)); Yb = "caixa1"; var kc = 1;
while (v(ab.familias).some(function (sc) { return String(sc.id) === Yb; })) { kc++; Yb = "caixa" + kc; }
Zb = { op: "familia", id: Yb, famId: "hid-caixa-dagua", tipoId: pb.t.id, x: z(Db.x), y: Xb, z: z(Db.z), rotY: z(Mb), inst: {} };
_b = 0;
function lc() {
var sc = Zb.y;
for (var tc = V; tc <= W + B; tc += V) {
Zb.y = z(sc + tc);
var uc = v(_a.ops).concat([{ op: "lote", id: "previa-oferta", ops: [Zb] }]);
if (Aa({ estado: hb.aplicar(uc), avaliarFam: bb, ops: uc, parametros: _a.parametros, caixa: Yb, pressao: false, oferta: false }).ligadas) { _b = z(tc); return true; }
}
Zb.y = sc; return false;
}
for (var mc = 0; mc < P.iteracoesOferta; mc++) {
var nc = v(_a.ops).concat([{ op: "lote", id: "previa-oferta", ops: [Zb] }]), oc = hb.aplicar(nc);
var pc = Aa({ estado: oc, avaliarFam: bb, ops: nc, parametros: _a.parametros, caixa: Yb, pressao: true, oferta: false });
Ib = { R: pc, todos: nc };
if (!mc && !pc.ligadas && lc()) continue;
var qc = pc.caixas.filter(function (sc) { return sc.id === Yb; })[0], rc = 0;
if (qc && qc.subir) rc = qc.subir;
else if (pc.pressao.length && pc.pressao[0].subir) rc = pc.pressao[0].subir;
if (!rc) break;
Zb.y = z(Zb.y + rc); _b = z(_b + rc);
}
}
var cc = rb ? x(rb[ca]) : pb.t.nome, dc = Ra(_a);
var ec = sb ? " — SINAPI " + rb[da] + ": R$ " + A(sb.preco) + " (" + x(sb.data) + ", fornecimento e instalação)" : " — sem preço SINAPI na ficha (pendência)";
var fc = "Sem caixa d'água no modelo: proponho a " + cc + ec + ", " + Cb + Eb + ", " + Jb + "; base a " + A(Zb.y) + " m" + (_b ? " (" + A(_b) + " m acima do apoio: a altura para o barrilete descer até as esperas e a pressão mínima no ponto mais desfavorável — apoio/estrado a confirmar com o estrutural)" : ($b != null && !(Wb > -Infinity) ? " (no primeiro nível acima das esperas, " + A($b) + " m: a laje de apoio ainda não está no modelo — confirmar com o estrutural)" : " (apoiada na laje/forro)")) +
". Volume: reservação mínima de " + A(nb) + " L = " + v(mb.consumoDiario && mb.consumoDiario.passos).join("; ") + " × 1 dia (NBR 5626:2020 6.5.6.2)" + (lb.length ? "; " + lb.join("; ") : "") + "." + (dc ? " Não pus sozinho: " + dc + "." : "") + " O Corrigir põe a caixa; o Traçar monta o barrilete.";
var gc = "Caixa d'água posta: " + A(pb.v).replace(",00", "") + " L, " + Cb.split(/ — | \(/)[0] + ", com a base a " + A(Zb.y) + " m" + (Wb > -Infinity ? (_b ? " (" + A(_b) + " m acima do apoio)" : "") : " (sem laje de apoio no modelo)") + (Wb > -Infinity && _b > Ta + B ? ": precisa de base ou estrutura de " + A(_b) + " m" : "") + ".";
return { soPropor: dc, curto: gc, aviso: { texto: fc, elementos: $a.map(function (hc) { return hc.trecho; }).concat(Bb ? [String(Bb.id)] : []), acao: { tipo: "ops", ops: [Zb], texto: "pôr a caixa d'água de " + A(pb.v).replace(",00", "") + " L" } },
acao: true, op: Zb, volume: nb, tipo: pb.t.id, nomeTipo: cc, capacidade: pb.v, raio: w(pb.av.valores.Diametro, 0) / 2, sinapi: sb ? { codigo: rb[da], preco: sb.preco, data: sb.data } : null, regra: Cb, premissas: lb, subiu: _b, ambiente: Bb ? String(Bb.id) : null };
}
function Ya(_a) {
if (/^predio\d+-[a-z]+-af(-bar)?$/.test(String(_a))) return P.dnMinColuna;
var $a = /^bar-.+-(saida|tomada|barrilete|coletor|coluna)-\d+b?$/.exec(String(_a));
if (!$a) return null;
return $a[1] === "coluna" ? P.dnMinColuna : P.dnMinBarrilete;
}
var Za = { VERSAO: 1, comBase: false, dnMinimoDe: Ya, GEO_BAR: P, tomadas: ia, tocoCurto: _, SINAPI_CAIXA: aa, RESERVATORIOS: O, PREFIXO_ORC: ba,
montar: Aa, volumeExagerado: Oa, reservacaoDe: Na, caixas: ha, esperas: ka, anteriores: la, ofertar: Xa, conferirPressao: Ja, orcamentoCaixa: Ia,
_int: { esperas: ka, tocosDeEspera: xa, lugarDaCaixa: Wa, CHAVE_COTA_MAX: u, suporte: oa, apoios: ma, respiroDoCatalogo: va, respiroReserva: wa, naRebaixo: sa, pisoDoRebaixo: ra } };
a.HidBarrilete = Za;
if (typeof module !== "undefined" && module.exports) module.exports = Za;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
