/*RA:58b4f9a27ad1f7a14c85e9ad17010476:a540f5154bbd61039c03f80ef3d0b875*/
(function (a) {
"use strict";
var b = {};
function c(g) { return String(g == null ? "" : g).trim(); }
function d(g) { return Array.isArray(g) ? g : []; }
function e(g) {
if (typeof g === "number") return isFinite(g) ? g : 0;
if (a.Util && a.Util.parseNum) { var h = a.Util.parseNum(g); return isFinite(h) ? h : 0; }
var i = String(g == null ? "" : g).replace(/[^0-9,.\-]/g, "");
if (i.indexOf(",") > -1) i = i.replace(/\./g, "").replace(",", ".");
var j = parseFloat(i);
return isFinite(j) ? j : 0;
}
function f(g) {
if (a.Arred && a.Arred.valor) return a.Arred.valor(e(g), "arred2");
return Math.round(e(g) * 100) / 100;
}
b.num = e;
b.MARGEM_MINIMA_PCT = 1;
b.PADRAO = {
nome: "",
login: "",
ativo: true,
margemMadeiraPct: null,
ajusteMOPct: 0,
fornecedorId: ""
};
b.normalizar = function (g) {
var h = g && typeof g === "object" ? g : {};
return {
id: c(h.id),
nome: c(h.nome),
login: c(h.login).toLowerCase(),
ativo: h.ativo !== false,
margemMadeiraPct: h.margemMadeiraPct == null || c(h.margemMadeiraPct) === "" ? null : e(h.margemMadeiraPct),
ajusteMOPct: h.ajusteMOPct == null || c(h.ajusteMOPct) === "" ? 0 : e(h.ajusteMOPct),
fornecedorId: c(h.fornecedorId),
publicadoEm: c(h.publicadoEm)
};
};
b.validar = function (g) {
var h = b.normalizar(g);
var i = [];
if (!h.nome) i.push("Falta o nome do parceiro.");
if (!h.login) i.push("Falta o login — é por ele que o parceiro entra no portal.");
else if (!/^[a-z0-9._-]{3,}$/.test(h.login)) i.push("O login só aceita letras, números, ponto, hífen e sublinhado (mínimo 3).");
if (h.margemMadeiraPct == null) {
i.push("Falta a margem da madeira para este parceiro — sem ela o portal mostraria o SEU custo de compra.");
} else if (h.margemMadeiraPct < 0) {
i.push("A margem da madeira não pode ser negativa: venderia abaixo do custo.");
} else if (h.margemMadeiraPct < b.MARGEM_MINIMA_PCT) {
i.push("Margem de " + h.margemMadeiraPct + "% é praticamente o seu custo de compra ("
+ b.MARGEM_MINIMA_PCT + "% é o mínimo). Se quis dizer "
+ (h.margemMadeiraPct * 100) + "%, escreva o número inteiro.");
}
if (h.ajusteMOPct <= -100) {
i.push("O ajuste da mão de obra não pode chegar a −100%: o preço iria a zero ou ficaria negativo.");
}
return i;
};
b.loginLivre = function (g, h, i) {
var j = c(g).toLowerCase();
if (!j) return false;
return !d(i).some(function (k) {
return k && c(k.login).toLowerCase() === j && c(k.id) !== c(h);
});
};
b.precos = function (g, h) {
var i = b.normalizar(g);
var j = h || {};
var k = b.validar(g);
var l = [];
var m = [], n = [];
d(j.madeiras).forEach(function (o) {
if (!o) return;
var p = (a.Carpintaria && a.Carpintaria.descricaoMadeira)
? a.Carpintaria.descricaoMadeira(o) : c(o.especie);
var q = (a.Carpintaria && a.Carpintaria.menorCusto)
? a.Carpintaria.menorCusto(o) : null;
if (!q) {
l.push('"' + (p || "item sem nome") + '" não tem preço de compra e ficou fora da tabela dele.');
return;
}
if (i.margemMadeiraPct == null) return;
m.push({
id: c(o.id),
descricao: p,
unidade: c(o.unidade),
preco: f(q.valor * (1 + i.margemMadeiraPct / 100)),
_custo: q.valor
});
});
d(j.servicos).forEach(function (o) {
if (!o) return;
if (o.valor == null || c(o.valor) === "") {
l.push('"' + c(o.servico) + '" não tem valor de tabela e ficou fora da tabela dele.');
return;
}
var p = f(e(o.valor) * (1 + i.ajusteMOPct / 100));
if (!(p > 0)) {
k.push('"' + c(o.servico) + '" ficaria em ' + p + ' com o ajuste de ' + i.ajusteMOPct + '%.');
return;
}
n.push({
id: c(o.id),
servico: c(o.servico),
unidade: c(o.unidade) || "m2",
preco: p
});
});
if (!m.length && !n.length) {
k.push("Nenhum item com preço para publicar — cadastre madeira ou mão de obra antes.");
}
return {
parceiroId: i.id, nome: i.nome, login: i.login,
madeiras: m, mo: n,
pendencias: k,
avisos: l,
completa: k.length === 0 && (m.length > 0 || n.length > 0)
};
};
b.PACOTE_VERSAO = 1;
b.paraPortal = function (g, h, i, j) {
var k = b.normalizar(g);
var l = h || {};
var m = i || {};
return {
v: b.PACOTE_VERSAO,
empresa: c(m.nome),
contato: c(m.contato),
parceiro: k.nome,
login: k.login,
publicadoEm: c(j) || (a.Util && a.Util.agoraISO ? a.Util.agoraISO() : new Date().toISOString()),
madeiras: d(l.madeiras).map(function (n) {
return { descricao: c(n.descricao), unidade: c(n.unidade), preco: e(n.preco) };
}),
mo: d(l.mo).map(function (n) {
return { servico: c(n.servico), unidade: c(n.unidade), preco: e(n.preco) };
})
};
};
b.CAMPOS_PROIBIDOS = [
"custo", "custoUnit", "custoUnitario", "precos", "fornecedorId",
"fornecedor", "margemMadeiraPct", "ajusteMOPct", "dataPreco", "margemPct"
];
b.auditar = function (g, h) {
var i = [];
var j = b.CAMPOS_PROIBIDOS;
(function m(n, o) {
if (n == null || typeof n !== "object") return;
if (Array.isArray(n)) { n.forEach(function (p, q) { m(p, o + "[" + q + "]"); }); return; }
Object.keys(n).forEach(function (p) {
if (j.indexOf(p) > -1) {
i.push({ caminho: o + "." + p, motivo: "campo proibido", valor: n[p] });
return;
}
m(n[p], o + "." + p);
});
})(g, "pacote");
var k = d(h && h.madeiras);
if (k.length) {
var l = 1 + b.MARGEM_MINIMA_PCT / 100;
d(g && g.madeiras).forEach(function (m, n) {
var o = e(k[n] && k[n]._custo);
if (!(o > 0)) return;
var p = e(m && m.preco);
if (p < o * l - 0.005) {
i.push({
caminho: "pacote.madeiras[" + n + "].preco",
motivo: "o preço está a menos de " + b.MARGEM_MINIMA_PCT + "% do custo de compra — na prática, é o custo",
valor: p
});
}
});
}
return i;
};
a.Parceiro = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
