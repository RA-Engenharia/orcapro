/*RA:57cec849302ef33201c09875df45f453:dbf5003fa9d6c9a242345022de8d4f20*/
(function (a) {
"use strict";
function b(l, m) { if (a[l]) return a[l]; if (typeof require === "function") { try { return require(m); } catch (n) {} } return null; }
var c = b("AlvUnidades", "./alvunidades.js"), d = b("AlvAssentamento", "./alvassentamento.js"), e = b("FamiliasRA", "./familiasra.js");
if (!c || !e || !e.registrar) return;
function f(l) { return Math.round(l * 10000) / 10000; }
function g(l) { return String(f(l)); }
function h(l) {
var m = [], n = {};
function o(q) { if (q && !n[q] && c.unidade(q)) { n[q] = 1; m.push(q); } }
Object.keys(l.pecas).forEach(function (q) { o(l.pecas[q]); });
var p = c.unidade(l.pecas.inteiro);
if (d && d.canaletasJ && p) d.canaletasJ(c, l, p.l).forEach(function (q) { o(q.id); });
return m.map(function (q) { return c.unidade(q); });
}
function i(l) {
var m = h(l), n = [], o = [], p = [];
m.forEach(function (t, u) {
var v = c.geometria(t);
(t.fontes || []).forEach(function (w) { if (w.doc && p.indexOf(w.doc) < 0) p.push(w.doc); });
((v && v.caixas) || []).forEach(function (w, x) {
n.push({ id: "p" + u + "_" + x, nome: t.nome, forma: "caixa", x: g(w.x + w.w / 2 - t.c / 2), y: g(w.y), z: g(w.z + w.d / 2),
dx: g(w.w), dy: g(w.h), dz: g(w.d), material: "Material", visivel: "Peca = " + (u + 1) });
});
o.push({ id: t.id, nome: t.nome, valores: { Peca: u + 1, Comprimento: t.c, Profundidade: t.l, Altura: t.a, Massa: t.massa ? t.massa.kg : 0 } });
});
var q = m[0], r = q && q.grupo === "ceramico_estrutural";
function s(t, u, v, w, x) { return { nome: t, tipoDado: u, escopo: "tipo", valor: v, grupo: w, descricao: x || "" }; }
return {
id: "ra-alv-" + l.id.toLowerCase().replace(/[^a-z0-9]+/g, "-"), nome: "Peças soltas · " + l.rotulo, categoria: "alvenaria", hospedagem: "livre",
descricao: "Peças de alvenaria estrutural para colocar à mão (detalhe, amostra, arremate): inteiro, meio, amarração, canaletas e compensadoras. A parede paramétrica já assenta e conta as peças sozinha; estas não têm composição para não cobrar duas vezes. Medidas: " + (p.join("; ") || "catálogo de unidades do sistema") + ".",
justificativaForma: "Cada peça é a casca, os septos e o fundo do catálogo de unidades: prismas retos, como no bloco real.",
parametros: [
s("Peca", "inteiro", 1, "Peça", "Qual peça do catálogo"),
s("Comprimento", "comprimento", q.c, "Dimensões"), s("Profundidade", "comprimento", q.l, "Dimensões", "Largura do bloco (espessura da parede)"),
s("Altura", "comprimento", q.a, "Dimensões"), s("Massa", "numero", q.massa ? q.massa.kg : 0, "Dimensões", "kg por peça, quando o fabricante publica (0 = não publicada)"),
s("Material", "material", r ? "Cerâmica" : "Concreto", "Materiais")
],
tipos: o, solidos: n,
quantitativo: { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: l.rotulo + " (peça solta)" }
};
}
var j = Object.keys(c.FAMILIAS).filter(function (l) { return c.FAMILIAS[l].funcao === "estrutural"; }).map(function (l) { return i(c.familia(l)); });
e.registrar(j);
var k = { lista: function () { return JSON.parse(JSON.stringify(j)); }, familiaDe: i, pecasDe: h };
a.FamiliasAlv = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
