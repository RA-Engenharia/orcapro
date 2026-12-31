/*RA:3ee37d67331515dc67dcfae579ed7a61:e9156629c2cf2881a87386b76c2b749f*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) {} } return null; }
function c() { return b("HidGeo", "./biminstgeo.js"); }
function d(l, m) { var n = Number(l); return isFinite(n) ? n : m; }
var e = 0.001;
var f = {
chapeu: 6,
passoAleta: 8,
fracAleta: 0.92,
fracCorpo: 0.72,
lados: 24,
ladosLonge: 10
};
function g(l) { return l.map(function (m) { return [m[0] * e, m[1] * e]; }); }
function h() { var l = b("HidGeoDados", "./biminstgeodados.js"); return l && l.pecas ? l.pecas.terminal_ventilacao || null : null; }
function i(l) { var m = h(); return m ? (m[String(l)] || null) : null; }
function j(l, m) {
m = m || {};
var n = c(), o = l ? i(l.dn) : null; if (!n || !o) return null;
var p = m.lod === "longe" ? f.ladosLonge : f.lados, q = [0, 1, 0];
var r = [d(l.x, 0), d(l.y, 0) - o.altBolsa * e, d(l.z, 0)], s = new n.Malha(), t = new n.Malha();
var u = o.diamBolsa / 2, v = o.diamChapeu / 2, w = o.alt - f.chapeu, x = [[0, 0], [0, u], [o.altBolsa, u]];
for (var y = o.altBolsa; y + f.passoAleta <= w; y += f.passoAleta) {
x.push([y, v * f.fracAleta], [y + f.passoAleta / 2, v * f.fracAleta], [y + f.passoAleta / 2, u * f.fracCorpo], [y + f.passoAleta, u * f.fracCorpo]);
}
x.push([w, u * f.fracCorpo], [w, 0]);
n.varrer(s, n.reta(r, q), g(x), p, false);
n.varrer(t, n.reta([r[0], r[1] + w * e, r[2]], q), g([[0, 0], [0, v], [f.chapeu, v * f.fracAleta], [f.chapeu, 0]]), p, false);
var z = (h().tigre || {})[String(l.dn)] || null;
return { partes: [{ papel: "corpo", malha: s }, { papel: "corpo", malha: t }], portas: [], avisos: [], aConferir: true,
compra: [{ codigo: o.codigo, descricao: o.descricao, qtd: 1, obs: z ? "Tigre equivalente " + z + " (sem cotas no acervo)" : null }],
cotas: { alt: o.alt, diamChapeu: o.diamChapeu, altBolsa: o.altBolsa, diamBolsa: o.diamBolsa },
fontes: ["ficha de esgoto série normal (Amanco Wavin) p." + o.pag] };
}
var k = { VERSAO: 1, FORMA: f, terminal: j, dados: i };
a.HidVentGeo = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
