/*RA:eed393143557870c4351f34288ef1a08:5bfbb868ca95ce290898a2f934dd03c1*/
(function (a) {
"use strict";
function b(e) { return String(e || "").toUpperCase(); }
var c = { SINAPI: 1, SINAPI_DES: 1, PROPRIA: 1 };
var d = {
FORA: c,
plano: function (e, f) {
f = f || {};
var g = {}, h = {}, i = b(f.uf), j = [];
(f.instaladas || []).forEach(function (l) { if (l) { g[b(l.catId || l.fonte)] = 1; g[b(l.fonte)] = 1; } });
for (var k in (f.recusadas || {})) if (f.recusadas[k]) h[b(k)] = 1;
(e || []).forEach(function (l) {
var m = b(l && l.id);
if (!m || c[m] || l.principal || !l.entrega || l.entrega.autoral) return;
if (g[m] || h[m]) return;
if (f.avaliar && !(f.avaliar(l) || {}).podeUsar) return;
var n = (f.selPadrao && f.selPadrao(l.id)) || {};
var o = (l.eixos || []).some(function (q) { return q.id === "uf"; });
if (o) {
if (!i) return;
var p = (f.opcoesUf && f.opcoesUf(l)) || [];
if (p.length && p.map(b).indexOf(i) < 0) return;
n.uf = i;
}
if (Object.prototype.hasOwnProperty.call(n, "competencia")) n.competencia = "";
j.push({ catId: l.id, nome: String(l.nome || l.id), sel: n, pesoMb: l.pesoMb || 0 });
});
return j;
},
recado: function (e, f) {
e = e || []; f = f || [];
if (!e.length) return "";
return "Bancos de composições instalados automaticamente: " + e.join(", ") + ". " +
"Ficam em Tabelas; os de outro estado entram quando o orçamento for daquele estado." +
(f.length ? " Ainda faltam " + f.join(", ") + " — o app tenta de novo na próxima vez que abrir." : "");
}
};
a.BasesAuto = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : this);
