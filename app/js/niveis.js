/*RA:3e9c7863765e7c42a49aa06fb1ae9762:4220c2428683f29c3f8b09135694f9ef*/
(function (a) {
"use strict";
function b(f) {
if (f == null) return 0;
if (typeof f === "number") return isFinite(f) ? f : 0;
var g = String(f).trim();
if (g.indexOf(",") >= 0) g = g.replace(/\./g, "").replace(",", ".");
return parseFloat(g) || 0;
}
function c(f) { return Math.round(b(f) * 1000) / 1000; }
function d(f) { return f == null ? "" : String(f); }
var e = {
CORTE_PADRAO: 1.20,
normalizar: function (f) {
var g = (f || [])
.filter(function (h) { return h && h.id != null; })
.map(function (h, i) {
return {
id: d(h.id), nome: d(h.nome) || ("Nível " + (i + 1)),
elevacao: c(h.elevacao),
corte: h.corte != null ? c(h.corte) : null,
peDireitoDeclarado: h.peDireitoDeclarado != null ? c(h.peDireitoDeclarado) : null
};
});
g.sort(function (h, i) { return h.elevacao - i.elevacao; });
return g;
},
listar: function (f) {
var g = this.normalizar(f);
var h = this;
return g.map(function (i, j) {
var k = g[j + 1];
var l = k ? c(k.elevacao - i.elevacao) : (i.peDireitoDeclarado || null);
var m = "";
if (k && i.peDireitoDeclarado != null && Math.abs(l - i.peDireitoDeclarado) > 0.005) {
m = "O pé-direito informado (" + i.peDireitoDeclarado.toFixed(2) + " m) não bate com a distância até o " +
k.nome + " (" + l.toFixed(2) + " m). Um dos dois está errado.";
}
if (!k && !l) m = "É o último nível e não tem pé-direito informado — o que estiver acima dele não tem topo definido.";
return {
id: i.id, nome: i.nome, elevacao: i.elevacao, ordem: j,
peDireito: l, peDireitoDeclarado: i.peDireitoDeclarado,
topo: l != null ? c(i.elevacao + l) : null,
corte: i.corte != null ? i.corte : h.CORTE_PADRAO,
corteAbsoluto: c(i.elevacao + (i.corte != null ? i.corte : h.CORTE_PADRAO)),
ultimo: !k, aviso: m
};
});
},
proximo: function (f, g) {
g = g || {};
var h = this.listar(f);
var i = h[h.length - 1];
var j = g.peDireito != null ? b(g.peDireito) : (i && i.peDireito) || 2.80;
var k = i ? i.elevacao : 0;
var l = h.length;
return {
id: g.id || this.idLivre(h),
nome: g.nome || (l === 0 ? "Térreo" : l + "º pavimento"),
elevacao: c(k + (i ? j : 0)),
peDireitoDeclarado: c(j)
};
},
idLivre: function (f) {
var g = 0, h = {};
(f || []).forEach(function (j) {
if (!j || j.id == null) return;
var k = String(j.id); h[k] = 1;
var l = k.indexOf("::") >= 0 ? k.slice(k.lastIndexOf("::") + 2) : k;
h[l] = 1;
var m = /^nivel-(\d+)$/.exec(l);
if (m) g = Math.max(g, parseInt(m[1], 10));
});
var i = g + 1;
while (h["nivel-" + i]) i++;
return "nivel-" + i;
},
copiarAcima: function (f, g, h) {
h = h || {};
var i = this.listar(f), j = null;
for (var k = 0; k < i.length; k++) if (String(i[k].id) === String(g)) j = i[k];
if (!j) return { ok: false, motivo: "Nível de origem não encontrado." };
var l = this.normalizar(f).filter(function (v) { return String(v.id) === String(j.id); })[0] || {};
var m = h.peDireito != null ? b(h.peDireito) : (j.peDireito || l.peDireitoDeclarado || 2.80);
if (!(m > 0)) return { ok: false, motivo: "O pé-direito tem que ser maior que zero." };
var n = h.elevacao != null && String(h.elevacao).trim() !== "" ? c(h.elevacao) : c(j.elevacao + m);
function o(v) { for (var w = 0; w < i.length; w++) if (Math.abs(i[w].elevacao - v) < 0.005) return i[w]; return null; }
var p = o(n), q = n, r = 0;
while (o(q) && r < 200) { q = c(q + m); r++; }
var s = d(h.nome).trim() || this.nomeSugerido(i);
function t(v) { return v.toFixed(2).replace(".", ","); }
var u = p ? "Já existe o " + p.nome + " na cota " + t(p.elevacao) + " m. O novo nível vai para a próxima cota livre, " + t(q) + " m." : "";
return {
ok: true,
nivel: { id: this.idLivre(i), nome: s, elevacao: q, corte: l.corte != null ? l.corte : null, peDireitoDeclarado: c(m) },
origem: { id: j.id, nome: j.nome, elevacao: j.elevacao },
cotaPedida: n, ocupadaPor: p ? { id: p.id, nome: p.nome } : null, aviso: u
};
},
criarNaCota: function (f, g, h) {
h = h || {};
var i = typeof g === "number" ? g : parseFloat(String(g == null ? "" : g).trim().replace(",", "."));
if (typeof i !== "number" || !isFinite(i)) return { ok: false, motivo: "Cota inválida." };
var j = c(g), k = this.listar(f), l;
function m(r) { return r.toFixed(2).replace(".", ","); }
for (l = 0; l < k.length; l++) {
if (Math.abs(k[l].elevacao - j) < 0.005) {
return { ok: true, nivel: null, existente: { id: k[l].id, nome: k[l].nome, elevacao: k[l].elevacao },
aviso: "Já existe o " + k[l].nome + " na cota " + m(k[l].elevacao) + " m — não dá para ter dois níveis na mesma cota. Dá para criar só a vista dele." };
}
}
var n = d(h.nome).trim() || this.nomeSugerido(k);
for (l = 0; l < k.length; l++) if (k[l].nome.toUpperCase().trim() === n.toUpperCase()) return { ok: false, motivo: "Já existe um nível chamado “" + n + "”." };
var o = null, p = null;
k.forEach(function (r) { if (r.elevacao < j) o = r; else if (!p && r.elevacao > j) p = r; });
var q = p ? null : c((o && o.peDireitoDeclarado) || (o && o.peDireito) || 2.80);
return { ok: true, existente: null, aviso: "",
nivel: { id: this.idLivre(k), nome: n, elevacao: j, corte: null, peDireitoDeclarado: q },
abaixo: o ? { id: o.id, nome: o.nome } : null, acima: p ? { id: p.id, nome: p.nome } : null };
},
cotasDaPeca: function (f) {
var g = f || {}, h, i;
if (isFinite(b(g.cy)) && g.cy != null && b(g.altura) > 0) { h = b(g.cy) - b(g.altura) / 2; i = b(g.cy) + b(g.altura) / 2; }
else if (g.min != null && g.max != null && isFinite(b(g.min)) && isFinite(b(g.max))) { h = Math.min(b(g.min), b(g.max)); i = Math.max(b(g.min), b(g.max)); }
else return [];
var j = d(g.tipo).toLowerCase(), k = /laje|piso|slab/.test(j), l = /viga|beam/.test(j);
return [
{ id: "topo", rotulo: k ? "Face de cima da laje" : l ? "Topo da viga" : "Topo da peça", cota: c(i) },
{ id: "base", rotulo: k ? "Face de baixo da laje" : l ? "Fundo da viga" : "Base da peça", cota: c(h) }
];
},
nomeSugerido: function (f) {
var g = f || [], h = {};
g.forEach(function (j) { if (j) h[d(j.nome).toUpperCase().trim()] = 1; });
var i = g.length + 1;
while (h[("Nível " + i).toUpperCase()]) i++;
return "Nível " + i;
},
nivelDe: function (f, g) {
var h = this.listar(f);
var i = b(g), j = null;
for (var k = 0; k < h.length; k++) {
if (i >= h[k].elevacao - 0.005) j = h[k]; else break;
}
return j;
},
planta: function (f, g, h, i) {
i = i || {};
var j = this.listar(f);
var k = null;
for (var l = 0; l < j.length; l++) if (j[l].id === h) k = j[l];
if (!k) return { ok: false, motivo: "Nível não encontrado." };
var m = k.corteAbsoluto;
var n = k.elevacao;
var o = k.topo != null ? k.topo : (n + 1e6);
var p = !!i.mostrarAcima;
var q = 0.005;
var r = [], s = { cortado: 0, abaixo: 0, acima: 0, fora: 0 };
(g || []).forEach(function (t) {
if (!t) return;
var u = b(t.base), v = t.topo != null ? b(t.topo) : b(t.base);
var w, x = true, y = "";
var z;
if (v - u <= q) z = (u >= n - q && u < o - q);
else z = (v > n + q && u < o - q);
if (!z) {
w = "fora"; x = false; y = "Está em outro pavimento.";
} else if (u <= m + q && v >= m - q) {
w = "cortado";
} else if (v < m) {
w = "abaixo";
} else {
w = "acima";
if (!p) { x = false; y = "Está acima do plano de corte (ligue \"mostrar o que está acima\" para ver tracejado)."; }
}
s[w]++;
r.push({
id: t.id, tipo: t.tipo, base: c(u), topo: c(v),
como: w, entra: x, motivo: y,
traco: w === "cortado" ? "grosso" : (w === "abaixo" ? "fino" : "tracejado")
});
});
return {
ok: true,
nivel: { id: k.id, nome: k.nome, elevacao: k.elevacao, peDireito: k.peDireito },
planoDeCorte: { relativo: k.corte, absoluto: m },
itens: r, contagem: s,
visiveis: r.filter(function (t) { return t.entra; }).length,
nota: "O plano de corte está a " + k.corte.toFixed(2) + " m do piso: passa acima do peitoril e abaixo do topo da porta."
};
},
agrupar: function (f, g, h) {
var i = this.listar(f);
var j = this;
var k = {};
i.forEach(function (n) { k[n.id] = { nivel: n, itens: [], total: 0 }; });
var l = { nivel: null, itens: [], total: 0 };
(g || []).forEach(function (n) {
if (!n) return;
var o = null;
if (n.nivelId && k[n.nivelId]) o = k[n.nivelId];
else {
var p = j.nivelDe(i, n.base);
o = p ? k[p.id] : l;
}
o.itens.push(n);
if (h) o.total += b(n[h]);
});
var m = i.map(function (n) { return { nivel: n, itens: k[n.id].itens, total: c(k[n.id].total), n: k[n.id].itens.length }; });
if (l.itens.length) {
m.push({ nivel: null, rotulo: "Sem nível", itens: l.itens, total: c(l.total), n: l.itens.length,
aviso: l.itens.length + " elemento(s) não caem em nenhum nível — provavelmente estão abaixo do primeiro piso ou acima do último." });
}
return { grupos: m, total: c(m.reduce(function (n, o) { return n + o.total; }, 0)) };
},
validar: function (f) {
var g = this.normalizar(f);
var h = [], i = [];
var j = {}, k = {}, l = {};
g.forEach(function (m) {
if (l[m.id]) h.push("Dois níveis com o mesmo identificador (" + m.id + ") — um apagaria o outro ao salvar.");
l[m.id] = 1;
var n = m.nome.toUpperCase().trim();
if (j[n]) h.push("Dois níveis com o mesmo nome: \"" + m.nome + "\".");
j[n] = 1;
var o = m.elevacao.toFixed(3);
if (k[o]) h.push("Dois níveis na mesma elevação (" + m.elevacao.toFixed(2) + " m): " + k[o] + " e " + m.nome + ".");
k[o] = m.nome;
});
this.listar(g).forEach(function (m) {
if (m.aviso) i.push(m.aviso);
if (m.peDireito != null && m.peDireito < 2.30) {
i.push("O pé-direito do " + m.nome + " é de " + m.peDireito.toFixed(2) + " m — abaixo do mínimo usual de 2,30 m para ambiente de permanência.");
}
if (m.peDireito != null && m.peDireito > 6) {
i.push("O pé-direito do " + m.nome + " é de " + m.peDireito.toFixed(2) + " m. Confira se não é engano de digitação.");
}
});
return { ok: h.length === 0, erros: h, avisos: i, n: g.length };
},
padrao: function (f) {
var g = b(f) || 2.80;
return [
{ id: "terreo", nome: "Térreo", elevacao: 0, peDireitoDeclarado: g },
{ id: "cobertura", nome: "Cobertura", elevacao: c(g), peDireitoDeclarado: null }
];
}
};
a.Niveis = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
