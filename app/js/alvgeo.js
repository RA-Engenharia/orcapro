/*RA:2e8859ee15ff1db6a16843ccdbc12f7f:022c7850778077fa9ae7766c1341bb22*/
(function (a) {
"use strict";
function b(g) {
if (g == null) return 0;
if (typeof g === "number") return isFinite(g) ? g : 0;
var h = String(g).trim();
if (h.indexOf(",") >= 0) h = h.replace(/\./g, "").replace(",", ".");
return parseFloat(h) || 0;
}
function c(g) { return Math.round(b(g) * 1000) / 1000; }
function d(g) { return Math.round(b(g) * 10000) / 10000; }
function e(g, h) { var i = h.x - g.x, j = h.y - g.y; return Math.sqrt(i * i + j * j); }
var f = {
TOL: 0.02,
comprimentoEixo: function (g) {
if (!g || !g.p1 || !g.p2) return 0;
return d(e(g.p1, g.p2));
},
encontros: function (g, h) {
h = h || {};
var i = h.tolerancia != null ? b(h.tolerancia) : this.TOL;
var j = (g || []).filter(function (z) { return z && z.p1 && z.p2; });
var k = [];
var l = this;
for (var m = 0; m < j.length; m++) {
for (var n = m + 1; n < j.length; n++) {
var o = j[m], p = j[n];
var q = null, r = null, s = null, t = null;
var u = [["p1", "p1"], ["p1", "p2"], ["p2", "p1"], ["p2", "p2"]];
for (var v = 0; v < u.length; v++) {
var w = o[u[v][0]], x = p[u[v][1]];
if (e(w, x) <= i) { q = "L"; r = w; s = u[v][0]; t = u[v][1]; break; }
}
if (!q) {
["p1", "p2"].forEach(function (z) {
if (q) return;
var A = l._distPonto(o[z], p.p1, p.p2);
if (A.dist <= i && A.t > 0.01 && A.t < 0.99) { q = "T"; r = o[z]; s = z; t = null; }
});
}
if (!q) {
["p1", "p2"].forEach(function (z) {
if (q) return;
var A = l._distPonto(p[z], o.p1, o.p2);
if (A.dist <= i && A.t > 0.01 && A.t < 0.99) { q = "T"; r = p[z]; s = null; t = z; }
});
}
if (!q) {
var y = this._interseccao(o, p);
if (y && y.tA > 0.01 && y.tA < 0.99 && y.tB > 0.01 && y.tB < 0.99) { q = "X"; r = y.p; }
}
if (!q) continue;
k.push({
tipo: q, ponto: { x: d(r.x), y: d(r.y) },
a: o.id, b: p.id, pontaA: s, pontaB: t,
anguloGraus: c(this._angulo(o, p))
});
}
}
return k;
},
_distPonto: function (g, h, i) {
var j = i.x - h.x, k = i.y - h.y;
var l = j * j + k * k;
if (l < 1e-12) return { dist: e(g, h), t: 0 };
var m = ((g.x - h.x) * j + (g.y - h.y) * k) / l;
var n = Math.max(0, Math.min(1, m));
var o = h.x + n * j, p = h.y + n * k;
return { dist: Math.sqrt((g.x - o) * (g.x - o) + (g.y - p) * (g.y - p)), t: m };
},
_interseccao: function (g, h) {
var i = g.p1.x, j = g.p1.y, k = g.p2.x, l = g.p2.y;
var m = h.p1.x, n = h.p1.y, o = h.p2.x, p = h.p2.y;
var q = (i - k) * (n - p) - (j - l) * (m - o);
if (Math.abs(q) < 1e-12) return null;
var r = ((i - m) * (n - p) - (j - n) * (m - o)) / q;
var s = -((i - k) * (j - n) - (j - l) * (i - m)) / q;
return { p: { x: i + r * (k - i), y: j + r * (l - j) }, tA: r, tB: s };
},
_angulo: function (g, h) {
var i = Math.atan2(g.p2.y - g.p1.y, g.p2.x - g.p1.x);
var j = Math.atan2(h.p2.y - h.p1.y, h.p2.x - h.p1.x);
var k = Math.abs(i - j) * 180 / Math.PI;
while (k > 180) k -= 180;
return k > 90 ? 180 - k : k;
},
resolverEncontros: function (g, h) {
h = h || {};
var i = (g || []).filter(function (o) { return o && o.p1 && o.p2; });
var j = this;
var k = this.encontros(i, h);
var l = {};
i.forEach(function (o) {
l[o.id] = {
id: o.id, espessura: b(o.espessura), altura: b(o.altura),
funcao: o.funcao || "vedacao",
comprimentoEixo: j.comprimentoEixo(o),
desconto: 0, cedeu: [], atravessou: []
};
});
k.forEach(function (o) {
if (o.tipo === "X") {
return;
}
var p = l[o.a], q = l[o.b];
if (!p || !q) return;
var r = (g.filter(function (x) { return x.id === o.a; })[0]) || {};
var s = (g.filter(function (x) { return x.id === o.b; })[0]) || {};
var t;
if (r.atravessa && !s.atravessa) t = "a";
else if (s.atravessa && !r.atravessa) t = "b";
else if (o.tipo === "T") {
t = o.pontaA ? "b" : "a";
} else if (p.funcao !== q.funcao) {
t = p.funcao === "estrutural" ? "a" : "b";
} else if (Math.abs(p.comprimentoEixo - q.comprimentoEixo) > 1e-6) {
t = p.comprimentoEixo > q.comprimentoEixo ? "a" : "b";
} else {
t = String(p.id) <= String(q.id) ? "a" : "b";
}
var u = t === "a" ? p : q, v = t === "a" ? q : p;
var w = o.tipo === "L" ? 0 : d(u.espessura / 2);
v.desconto = d(v.desconto + w);
v.cedeu.push({ para: u.id, tipo: o.tipo, corte: w, ponto: o.ponto });
u.atravessou.push({ sobre: v.id, tipo: o.tipo, ponto: o.ponto });
});
var m = [], n = [];
i.forEach(function (o) {
var p = l[o.id];
var q = d(p.comprimentoEixo - p.desconto);
if (q <= 0) {
n.push("A parede " + o.id + " some ao descontar os encontros (" +
p.comprimentoEixo.toFixed(2) + " m de eixo, " + p.desconto.toFixed(2) + " m de desconto). Confira se ela não é curta demais para os cantos.");
q = 0;
}
m.push({
id: o.id, funcao: p.funcao, espessura: p.espessura, altura: p.altura,
comprimentoEixo: p.comprimentoEixo,
descontoEncontros: p.desconto,
comprimento: q,
cedeu: p.cedeu, atravessou: p.atravessou,
nEncontros: p.cedeu.length + p.atravessou.length
});
});
return {
ok: true, paredes: m, encontros: k, avisos: n,
totalEixo: d(m.reduce(function (o, p) { return o + p.comprimentoEixo; }, 0)),
totalLiquido: d(m.reduce(function (o, p) { return o + p.comprimento; }, 0)),
economia: d(m.reduce(function (o, p) { return o + p.descontoEncontros; }, 0)),
nota: "O comprimento líquido já desconta os encontros: o canto pertence a uma parede só."
};
},
areaVaos: function (g, h) {
h = h || {};
var i = h.descontarAcimaDe != null ? b(h.descontarAcimaDe) : 0;
var j = [], k = [];
var l = 0;
(g || []).forEach(function (m) {
var n = d(b(m.largura) * b(m.altura));
if (!(n > 0)) return;
if (i > 0 && n < i) {
k.push({ id: m.id, tipo: m.tipo, area: n });
} else {
j.push({ id: m.id, tipo: m.tipo, area: n });
l += n;
}
});
return {
ok: true, area: d(l),
descontados: j, ignorados: k,
criterio: i > 0
? "Vão com menos de " + i.toFixed(2) + " m² não desconta (critério do edital)."
: "Todo vão desconta.",
aviso: k.length
? k.length + " vão(s) não descontado(s) por serem menores que " + i.toFixed(2) + " m²."
: ""
};
},
quantificar: function (g, h) {
h = h || {};
var i = this.resolverEncontros(g, h);
var j = this;
var k = [], l = i.avisos.slice();
var m = 0, n = 0, o = 0, p = 0;
i.paredes.forEach(function (q) {
var r = (g.filter(function (w) { return w.id === q.id; })[0]) || {};
var s = j.areaVaos(r.vaos, h);
var t = d(q.comprimento * q.altura);
var u = d(Math.max(0, t - s.area));
var v = d(u * q.espessura);
if (s.area > t) {
l.push("Os vãos da parede " + q.id + " somam mais que a própria parede (" +
s.area.toFixed(2) + " m² em " + t.toFixed(2) + " m²). Confira as medidas.");
}
m += t; n += s.area; o += u; p += v;
k.push({
id: q.id, funcao: q.funcao,
comprimentoEixo: q.comprimentoEixo, descontoEncontros: q.descontoEncontros,
comprimento: q.comprimento, altura: q.altura, espessura: q.espessura,
areaBruta: t, areaVaos: s.area, area: u, volume: v,
vaosDescontados: s.descontados, vaosIgnorados: s.ignorados,
nEncontros: q.nEncontros
});
});
return {
ok: true, paredes: k, avisos: l,
criterioVaos: this.areaVaos([], h).criterio,
totais: {
comprimentoEixo: i.totalEixo,
descontoEncontros: i.economia,
comprimento: i.totalLiquido,
areaBruta: d(m), areaVaos: d(n), area: d(o), volume: d(p)
},
semResolverEncontros: {
comprimento: i.totalEixo,
diferenca: i.economia,
nota: i.economia > 0
? "Medindo de eixo a eixo, sem tratar os cantos, sairiam " + i.economia.toFixed(2) +
" m de parede a mais — sempre para mais, nunca para menos."
: "Não há encontros a resolver neste conjunto."
}
};
},
conferirVao: function (g, h) {
var i = this.comprimentoEixo(g), j = b(g.altura);
var k = b(h.largura), l = b(h.altura), m = b(h.peitoril);
var n = [];
if (!(k > 0) || !(l > 0)) n.push("O vão precisa de largura e altura.");
if (k > i) n.push("O vão tem " + k.toFixed(2) + " m e a parede só " + i.toFixed(2) + " m.");
if (m + l > j) n.push("Peitoril + altura do vão dão " + (m + l).toFixed(2) + " m, mais que o pé-direito de " + j.toFixed(2) + " m.");
if (String(h.tipo) === "porta" && m > 0.001) n.push("Porta com peitoril de " + m.toFixed(2) + " m — porta começa no piso.");
return { ok: n.length === 0, erros: n };
}
};
a.AlvGeo = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
