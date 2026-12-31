/*RA:778b21e75c860d4add6c63d0f879c7d8:20cb851a43b6a9889357ff3330c03bcf*/
(function (a) {
"use strict";
var b = {};
var c = [
"qtdPrevista", "qtdExecutada", "qtdAnterior", "qtdAcumulada", "qtdSaldo"
];
var d = ["responsavel", "autor", "aprovadoPor"];
b.CAMPOS_QTD = c;
b.CAMPOS_NOME = d;
b.OPCOES = [
{ id: "semMetragem", campo: "portalSemMetragem",
nome: "Esconder a metragem produzida",
desc: "O cliente continua vendo o andamento em percentual, as fotos e o texto do diário — mas não os m² executados, o acumulado nem o saldo. Use quando a metragem revela a produtividade da equipe." },
{ id: "semNomes", campo: "portalSemNomes",
nome: "Esconder nomes de pessoas",
desc: "Tira do diário publicado o responsável e quem registrou. O nome de quem recebe por produção já nunca vai ao Portal." }
];
function e(h) { return h == null ? h : JSON.parse(JSON.stringify(h)); }
function f(h) { return Array.isArray(h) ? h : []; }
function g(h, i, j) {
if (h == null || typeof h !== "object") return h;
if (Array.isArray(h)) { h.forEach(function (k) { g(k, i, j); }); return h; }
Object.keys(h).forEach(function (k) {
if (i.indexOf(k) > -1) { h[k] = j; return; }
g(h[k], i, j);
});
return h;
}
b.aplicar = function (h, i) {
var j = i || {};
if (!h || (!j.semMetragem && !j.semNomes)) return h;
var k = e(h);
if (j.semMetragem) {
g(k.rdos, c, null);
g(k.fisico, c, null);
g(k.atividadesPlano, c, null);
if (k.fisico) {
f(k.fisico.etapas).forEach(function (l) { if (l) l.unidades = []; });
["serieDia", "serieSemana", "serieMes"].forEach(function (l) {
var m = k.fisico[l];
if (!m) return;
f(m.periodos).forEach(function (n) { if (n) { n.unidades = []; n.etapas = []; } });
});
}
k.metragemOculta = true;
}
if (j.semNomes) {
g(k.rdos, d, "");
g(k.tours, d, "");
k.nomesOcultos = true;
}
return k;
};
b.daObra = function (h, i) {
var j = h || {}, k = i || {};
function l(m, n) { return m === undefined ? n === true : m === true; }
return {
semMetragem: l(j.portalSemMetragem, k.portalSemMetragem),
semNomes: l(j.portalSemNomes, k.portalSemNomes)
};
};
b.auditar = function (h, i) {
var j = i || {};
var k = [];
if (j.semMetragem !== false) k = k.concat(c);
if (j.semNomes !== false) k = k.concat(d);
var l = [];
if (j.semMetragem !== false && h && h.fisico) {
var m = h.fisico;
f(m.etapas).forEach(function (n, o) {
if (n && f(n.unidades).length) l.push({ caminho: "snapshot.fisico.etapas[" + o + "].unidades", valor: n.unidades });
});
["serieDia", "serieSemana", "serieMes"].forEach(function (n) {
if (!m[n]) return;
f(m[n].periodos).forEach(function (o, p) {
if (o && f(o.unidades).length) l.push({ caminho: "snapshot.fisico." + n + ".periodos[" + p + "].unidades", valor: o.unidades });
if (o && f(o.etapas).length) l.push({ caminho: "snapshot.fisico." + n + ".periodos[" + p + "].etapas", valor: o.etapas });
});
});
}
(function n(o, p) {
if (o == null || typeof o !== "object") return;
if (Array.isArray(o)) { o.forEach(function (q, r) { n(q, p + "[" + r + "]"); }); return; }
Object.keys(o).forEach(function (q) {
var r = o[q];
if (k.indexOf(q) > -1) {
if (r !== null && r !== "" && r !== undefined) l.push({ caminho: p + "." + q, valor: r });
return;
}
n(r, p + "." + q);
});
})(h, "snapshot");
return l;
};
a.PortalPriv = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
