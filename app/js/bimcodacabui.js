/*RA:ab13abc7eab20419a0eff2b2bd99f220:09ee949c6ba2d4ab4c7632141da8304c*/
(function (a) {
"use strict";
function b(e) { return Array.isArray(e) ? e : []; }
function c() { return a.BIM || null; }
var d = {
entrada: function (e, f, g) {
var h = a.BimAcabamento, i = a.BimPintar, j = c(); if (!h || !e) return [];
var k = a.BimEdit, l = j && j.familiaAvaliar ? function (q, r, s) { return j.familiaAvaliar(q, r, s); } : null, m = {};
try { m = k && k.vaosDasParedes && l ? k.vaosDasParedes(e, l) : {}; } catch (q) { m = {}; }
var n = h.quantidades(e, { avaliarFam: l, vaos: m, niveis: f }), o = {};
b(e.caixas).forEach(function (q) { if (q && q.id != null) o[String(q.id)] = q; });
var p = [];
b(e.ambientes).forEach(function (q) {
var r = q && n.porId ? n.porId[String(q.id)] : null; if (!r || r.estado !== "delimitado") return;
var s = b(q.calc && q.calc.contorno).map(function (t) { return [t.x, t.z]; });
p.push({ id: String(q.id), nome: r.nome, contorno: s, acabPiso: q.acabPiso, acabForro: q.acabForro, acabBase: q.acabBase, acabParede: q.acabParede,
altura: r.altura, areaPiso: r.areaPiso, areaPisoBase: r.areaPisoBase, partesPiso: r.partesPiso, areaTeto: r.areaTeto, rodape: r.rodape, deslocBase: q.deslocBase, nivel: q.calc && q.calc.base,
portas: g ? b(r.lados).reduce(function (t, u) { b(u.vaos).forEach(function (v) { if (v.piso && v.p0 && v.p1) t.push([v.p0[0], v.p0[1], v.p1[0], v.p1[1]]); }); return t; }, []) : [],
lados: b(r.lados).map(function (t) {
var u = [];
if (i && i.regioes && t.tipo === "parede" && o[t.id] && (o[t.id].pinturas || o[t.id].revests)) {
try { u = i.regioes(o[t.id], m[t.id] ? m[t.id].aceitos : null, e).filter(function (v) { return v.face === t.face; }).map(function (v) { return { material: v.material, area: v.area }; }); } catch (v) { u = []; }
}
return { tipo: t.tipo, id: t.id, face: t.face, x0: t.x0, z0: t.z0, x1: t.x1, z1: t.z1, comprimento: t.comprimento, area: t.area, pintura: u };
}) });
});
return p;
},
portasDosAmbientes: function (e, f) {
var g = {}; this.entrada(e, f, true).forEach(function (h) { g[h.id] = h.portas; }); return g;
},
anotarPlanta: function (e, f, g, h, i) {
var j = a.Desenho2D, k = a.BimCodAcab, l = h && j && j.ESTILOS_VISTA ? j.ESTILOS_VISTA[h.estiloVista] : null;
if (!e || !k || !l || !l.etq) return;
var m = k.montar(this.entrada(f, i)), n = [];
b(e.itens).forEach(function (o) {
var p = m.porAmb[String(o.id)]; if (!p) return;
o.cod = { piso: p.piso, teto: p.teto, h: p.h, a: p.a, nivel: p.nivel };
p.triangulos.forEach(function (q) { n.push(q); });
});
if (n.length) e.acab = n;
},
registrar: function () { var e = a.BimAmbienteUI; if (e && e.registrarExtra) e.registrarExtra(this); return true; }
};
a.BimCodAcabUI = d;
try { d.registrar(); } catch (e) {}
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
