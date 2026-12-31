/*RA:04433ce8eb0013d87c15b2275bfe2882:9da0e8aa800de2979880dc01c8edbf63*/
(function (a) {
"use strict";
function b(f) { return (f < 10 ? "0" : "") + f; }
function c(f) { return f.getFullYear() + "-" + b(f.getMonth() + 1) + "-" + b(f.getDate()); }
function d(f, g) { var h = new Date(f.getTime()); h.setDate(h.getDate() + g); return h; }
var e = {
chave: c,
pascoa: function (f) {
var g = f % 19, h = Math.floor(f / 100), i = f % 100;
var j = Math.floor(h / 4), k = h % 4, l = Math.floor((h + 8) / 25);
var m = Math.floor((h - l + 1) / 3), n = (19 * g + h - j - m + 15) % 30;
var o = Math.floor(i / 4), p = i % 4;
var q = (32 + 2 * k + 2 * o - n - p) % 7;
var r = Math.floor((g + 11 * n + 22 * q) / 451);
var s = Math.floor((n + q - 7 * r + 114) / 31);
var t = ((n + q - 7 * r + 114) % 31) + 1;
return new Date(f, s - 1, t);
},
doAno: function (f) {
var g = this.pascoa(f), h = [];
function i(k, l, m, n) { h.push({ data: f + "-" + b(k) + "-" + b(l), nome: m, tipo: n || "nacional" }); }
function j(k, l, m) { h.push({ data: c(d(g, k)), nome: l, tipo: m || "nacional" }); }
i(1, 1, "Confraternização Universal");
j(-48, "Carnaval (segunda)", "facultativo");
j(-47, "Carnaval (terça)", "facultativo");
j(-2, "Sexta-feira Santa");
i(4, 21, "Tiradentes");
i(5, 1, "Dia do Trabalho");
j(60, "Corpus Christi", "facultativo");
i(9, 7, "Independência do Brasil");
i(10, 12, "Nossa Senhora Aparecida");
i(11, 2, "Finados");
i(11, 15, "Proclamação da República");
i(11, 20, "Consciência Negra", f >= 2024 ? "nacional" : "facultativo");
i(12, 25, "Natal");
h.sort(function (k, l) { return k.data < l.data ? -1 : (k.data > l.data ? 1 : 0); });
return h;
},
entre: function (f, g, h, i) {
var j = [], k = {}, l = [];
var m = parseInt(f, 10), n = parseInt(g, 10);
if (!isFinite(m)) return { lista: [], invalidos: [] };
if (!isFinite(n) || n < m) n = m;
if (n - m > 30) n = m + 30;
for (var o = m; o <= n; o++) {
this.doAno(o).forEach(function (p) {
if (p.tipo === "facultativo" && i === false) return;
if (k[p.data]) return; k[p.data] = 1; j.push(p);
});
}
(h || []).forEach(function (p) {
var q = (p && p.data != null) ? String(p.data).trim() : String(p == null ? "" : p).trim();
if (!/^\d{4}-\d{2}-\d{2}$/.test(q)) { if (q) l.push(q); return; }
var r = new Date(q + "T12:00:00");
if (isNaN(r.getTime()) || c(r) !== q) { l.push(q); return; }
if (k[q]) return; k[q] = 1;
j.push({ data: q, nome: (p && p.nome) ? String(p.nome) : "Feriado local", tipo: "local" });
});
j.sort(function (p, q) { return p.data < q.data ? -1 : (p.data > q.data ? 1 : 0); });
return { lista: j, invalidos: l };
},
mapa: function (f) {
var g = {};
(f || []).forEach(function (h) { g[h.data] = h.nome; });
return g;
}
};
a.Feriados = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : this);
