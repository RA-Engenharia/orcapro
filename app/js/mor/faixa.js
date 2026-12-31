/*RA:b0db29b41527a10ec7a8f3a96ef6aa93:56edd1fb98d99d8705e02db938a6349f*/
(function (a) {
"use strict";
function b(m) { return Object.prototype.toString.call(m) === "[object Array]" ? m : []; }
function c(m) { m = Number(m); return isFinite(m) ? m : 0; }
function d(m) { return Math.round(c(m) * 100) / 100; }
function e(m) { return String(Math.round(c(m))).replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
function f(m) {
var n = String(m == null ? "" : m);
try { n = n.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (o) { }
return n.replace(/\s+/g, " ").replace(/^\s+|\s+$/g, "").toUpperCase();
}
var g = 3;
function h(m, n) {
var o = 0, p = {}, q = {};
b(m && m.etapas).forEach(function (s) {
var t = 0;
b(s && s.itens).forEach(function (v) { if (v) t += c(v.quantidade) * c(v.custoUnitario); });
if (t > 0) { var u = f(s.nome); p[u] = (p[u] || 0) + t; q[u] = q[u] || s.nome; o += t; }
});
var r = { total: o, etapas: {}, rotulos: q };
if (n > 0) { r.totalM2 = o / n; Object.keys(p).forEach(function (s) { r.etapas[s] = p[s] / n; }); }
return r;
}
function i(m) { return c(m && m.mor && m.mor.params && m.mor.params.area); }
function j(m, n) {
var o = m.length;
if (o < g) return { estado: "sem-referencia", n: o, alerta: false, texto: o ? "histórico curto (" + o + " obra(s) anterior(es); preciso de " + g + ")" : "sem referência (nenhuma obra anterior comparável)" };
var p = m.slice().sort(function (u, v) { return u - v; }), q = p[0], r = p[o - 1], s = o % 2 ? p[(o - 1) / 2] : (p[o / 2 - 1] + p[o / 2]) / 2;
var t = n < q || n > r;
return { estado: t ? "fora" : "ok", n: o, min: d(q), max: d(r), mediana: d(s), atual: d(n), alerta: t, direcao: n > r ? "acima" : (n < q ? "abaixo" : ""),
texto: (t ? "R$ " + e(n) + "/m² está " + (n > r ? "ACIMA" : "ABAIXO") + " das suas " + o + " obras anteriores (" : "R$ " + e(n) + "/m² está dentro das suas " + o + " obras anteriores (") + "R$ " + e(q) + " a " + e(r) + "/m², mediana " + e(s) + ")" };
}
function k(m, n, o) {
o = o || {};
var p = o.area !== undefined ? c(o.area) : i(m), q = m && m.mor && m.mor.tipologia ? String(m.mor.tipologia) : "";
var r = { area: p, atual: null, total: null, etapas: [], cub: null, textos: [], nUsadas: 0 };
if (!(p > 0)) {
r.total = { estado: "sem-area", alerta: false, texto: "sem área da obra: informe a área para calcular o custo por m²" };
r.cub = { estado: "sem-area", texto: r.total.texto }; r.textos.push(r.total.texto);
return r;
}
var s = h(m, p); r.atual = { total: d(s.total), totalM2: d(s.totalM2 || 0), etapas: {} };
Object.keys(s.etapas).forEach(function (w) { r.atual.etapas[w] = d(s.etapas[w]); });
if (!(s.total > 0)) { r.total = { estado: "sem-valor", alerta: false, texto: "o orçamento ainda não tem valor: nada a comparar" }; r.textos.push(r.total.texto); r.cub = { estado: "sem-valor", texto: r.total.texto }; return r; }
var t = [];
b(n).forEach(function (w) {
if (!w || (m && w.id && w.id === m.id)) return;
var x = i(w); if (!(x > 0)) return;
if (q && String((w.mor && w.mor.tipologia) || "") !== q) return;
var y = h(w, x); if (!(y.total > 0)) return;
t.push(y);
});
r.nUsadas = t.length;
r.total = j(t.map(function (w) { return w.totalM2; }), s.totalM2);
r.textos.push("Total: " + r.total.texto + ".");
Object.keys(s.etapas).forEach(function (w) {
var x = []; t.forEach(function (z) { if (z.etapas[w] > 0) x.push(z.etapas[w]); });
var y = j(x, s.etapas[w]); y.etapa = s.rotulos[w] || w; y.atualM2 = d(s.etapas[w]);
r.etapas.push(y);
if (y.alerta) r.textos.push(y.etapa + ": " + y.texto + ".");
});
var u = o.cub;
if (u && c(u.valorM2) > 0) {
var v = s.totalM2 / c(u.valorM2);
r.cub = { estado: "informativo", valorM2: d(u.valorM2), uf: u.uf || "", competencia: u.competencia || "", razao: d(v), alerta: false,
texto: "Custo direto por m² = " + String(d(v * 100)).replace(".", ",") + "% do CUB" + (u.uf ? " " + u.uf : "") + (u.competencia ? " " + u.competencia : "") + " (R$ " + e(u.valorM2) + "/m²). Só informativo." };
if (u.uf && m && m.uf && String(u.uf).toUpperCase() !== String(m.uf).toUpperCase()) r.cub.texto += " Atenção: o CUB é de " + u.uf + " e o orçamento é de " + m.uf + ".";
} else r.cub = { estado: "sem-referencia", texto: "CUB: sem referência (não há CUB importado)" };
r.textos.push(r.cub.texto + ".");
return r;
}
var l = { MIN_OBRAS: g, analisar: k };
if (typeof module !== "undefined" && module.exports) module.exports = l;
a.MorFaixa = l;
})(typeof window !== "undefined" ? window : globalThis);
