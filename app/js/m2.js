/*RA:f01db0f38b2f0f5d01b914eceba5b86b:a843c6e69b9ede5541047031d2b8cce8*/
(function (a) {
"use strict";
var b = {};
function c(g) { return Math.round((Number(g) || 0) * 100) / 100; }
function d(g) { return String(g == null ? "" : g).trim(); }
function e(g) { return Array.isArray(g) ? g : []; }
function f(g) {
var h = d(g).toLowerCase().replace(/\s+/g, "");
if (a.Util && a.Util.unidadeChave) {
try { return String(a.Util.unidadeChave(h) || h).toLowerCase(); } catch (i) {}
}
return h.replace("²", "2").replace("³", "3");
}
b.un = f;
b.UNIDADE_PADRAO = "m2";
b.EIXOS = {
executado: {
id: "executado",
rotulo: "executado nos diários",
explica: "o quanto o serviço andou — inclui o que ainda está em aprovação"
},
atribuido: {
id: "atribuido",
rotulo: "atribuído a pessoas",
explica: "o quanto cada pessoa produziu — só de diário aprovado, é o que vira pagamento"
}
};
b.rotulo = function (g) {
var h = b.EIXOS[d(g)];
return h ? h.rotulo : "";
};
b.daObra = function (g, h) {
var i = h || {};
var j = f(i.unidade || b.UNIDADE_PADRAO);
var k = e(g);
var l = d(i.obraId);
var m = { total: 0, porServico: [], porData: [], estados: i.estadosExecutado || null };
var n = [];
var o = {};
k.forEach(function (w) {
if (!w) return;
if (l && d(w.obraId) !== l) return;
var x = d(w.data);
if (i.de && x && x < i.de) return;
if (i.ate && x && x > i.ate) return;
if (m.estados && m.estados.length) {
var y = d(w.estado) || d(w.status);
if (m.estados.indexOf(y) < 0) return;
}
e(w.atividadesItens).forEach(function (z) {
if (!z) return;
var A = Number(z.qtdExecutada) || 0;
if (!A) return;
if (f(z.unidade) !== j) {
if (n.indexOf(d(z.unidade)) < 0 && d(z.unidade)) n.push(d(z.unidade));
return;
}
m.total = c(m.total + A);
if (x) o[x] = c((o[x] || 0) + A);
});
});
if (a.Fisico && a.Fisico.porServico) {
try {
var p = a.Fisico.porServico(k, l || null, {
de: i.de, ate: i.ate, estados: m.estados
});
m.porServico = p.filter(function (w) { return f(w.unidade) === j && w.executado > 0; })
.map(function (w) {
return { chave: w.chave, descricao: w.descricao, etapa: w.etapa, unidade: w.unidade, qtd: c(w.executado) };
}).sort(function (w, x) { return x.qtd - w.qtd; });
} catch (w) { m.porServico = []; }
}
m.porData = Object.keys(o).sort().map(function (w) { return { data: w, qtd: o[w] }; });
var q = { total: 0, porPessoa: [], estados: null, pendentes: 0, linhas: [] };
if (a.Producao && a.Producao.acumular) {
q.estados = a.Producao.ESTADOS_QUE_PAGAM || null;
var r = a.Producao.acumular(k, {
obraId: l || undefined, de: i.de, ate: i.ate, jaMedido: i.jaMedido
}) || {};
var s = e(r.linhas).filter(function (w) { return f(w.unidade) === j; });
q.linhas = s;
var t = {};
s.forEach(function (w) {
var x = d(w.colaboradorId);
if (!t[x]) t[x] = { colaboradorId: x, nome: w.nome || "", qtd: 0 };
t[x].qtd = c(t[x].qtd + (Number(w.qtd) || 0));
q.total = c(q.total + (Number(w.qtd) || 0));
});
q.porPessoa = Object.keys(t).map(function (w) { return t[w]; })
.sort(function (w, x) { return x.qtd - w.qtd; });
q.pendentes = e(r.pendentes).length;
}
var u = c(m.total - q.total);
var v = "";
if (u > 0.005 && m.total > 0) {
v = "De " + m.total + " " + j + " executados, " + q.total + " estão atribuídos a alguém. "
+ "A diferença (" + u + ") ou está em diário ainda não aprovado, ou foi lançada sem dono.";
} else if (u < -0.005) {
v = "Atribuído (" + q.total + ") MAIOR que o executado (" + m.total + "). Confira os diários — isso não deveria acontecer.";
}
return {
unidade: j,
obraId: l,
de: d(i.de), ate: d(i.ate),
executado: m,
atribuido: q,
semDono: u,
divergem: Math.abs(u) > 0.005,
foraDaUnidade: n,
aviso: v
};
};
b.porObra = function (g, h, i) {
var j = i || {};
var k = {};
e(h).forEach(function (m) { if (m && m.id) k[d(m.id)] = m.nome || m.titulo || ""; });
var l = [];
e(g).forEach(function (m) {
var n = d(m && m.obraId);
if (n && l.indexOf(n) < 0) l.push(n);
});
return l.map(function (m) {
var n = b.daObra(g, { obraId: m, de: j.de, ate: j.ate, unidade: j.unidade, estadosExecutado: j.estadosExecutado });
return {
obraId: m, nome: k[m] || "(obra removida)",
executado: n.executado.total, atribuido: n.atribuido.total, semDono: n.semDono
};
}).sort(function (m, n) { return n.executado - m.executado; });
};
a.M2 = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
