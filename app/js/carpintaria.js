/*RA:ce3eab33f2b26b9ba0435f7703da75a0:5b9df55bca3bb92b6e13cb49b3d88db0*/
(function (a) {
"use strict";
var b = {};
function c(i) {
if (typeof i === "number") return isFinite(i) ? i : 0;
if (a.Util && a.Util.parseNum) {
var j = a.Util.parseNum(i);
return isFinite(j) ? j : 0;
}
var k = String(i == null ? "" : i).replace(/[^0-9,.\-]/g, "");
if (!k) return 0;
if (k.indexOf(",") > -1) k = k.replace(/\./g, "").replace(",", ".");
else if (/^-?\d{1,3}(\.\d{3})+$/.test(k)) k = k.replace(/\./g, "");
var l = parseFloat(k);
return isFinite(l) ? l : 0;
}
b.num = c;
function d(i) {
if (a.Arred && a.Arred.valor) return a.Arred.valor(c(i), "arred2");
return Math.round(c(i) * 100) / 100;
}
b.money = d;
function e(i) { return String(i == null ? "" : i).trim(); }
function f(i) { return Array.isArray(i) ? i : []; }
b.PADRAO = {
corteM2: null,
acrescimoAbaixoPct: null,
incideAcrescimo: "mo",
detalhes: [],
incideDetalhe: "mo",
composicaoAcrescimos: "somado",
validadeDias: 30,
unidadeMO: "m2",
incideExtra: "fora"
};
b.BASES = { mo: "só a mão de obra", total: "o total da proposta" };
b.GRUPOS_EXTRA = [
["mobilizacao", "Mobilização e deslocamento"],
["hospedagem", "Hospedagem e alimentação"],
["insumo", "Insumos e consumíveis"],
["outro", "Outras despesas"]
];
b.rotuloGrupo = function (i) {
var j = "";
b.GRUPOS_EXTRA.forEach(function (k) { if (k[0] === e(i)) j = k[1]; });
return j || e(i) || "Outras despesas";
};
b.BASES_EXTRA = {
fora: "não recebem os acréscimos",
dentro: "recebem os acréscimos junto com o resto"
};
b.COMPOSICOES = {
somado: "somados sobre a tabela (1 + 50% + 8,3%)",
composto: "um sobre o outro (1,50 × 1,083)"
};
b.parametros = function (i) {
var j = i && typeof i === "object" ? i : {};
var k = {
corteM2: j.corteM2 == null || e(j.corteM2) === "" ? null : c(j.corteM2),
acrescimoAbaixoPct: j.acrescimoAbaixoPct == null || e(j.acrescimoAbaixoPct) === "" ? null : c(j.acrescimoAbaixoPct),
incideAcrescimo: b.BASES[j.incideAcrescimo] ? j.incideAcrescimo : "mo",
incideDetalhe: b.BASES[j.incideDetalhe] ? j.incideDetalhe : "mo",
composicaoAcrescimos: b.COMPOSICOES[j.composicaoAcrescimos] ? j.composicaoAcrescimos : "somado",
validadeDias: j.validadeDias == null || e(j.validadeDias) === "" ? 30 : c(j.validadeDias),
unidadeMO: e(j.unidadeMO) || "m2",
incideExtra: b.BASES_EXTRA[j.incideExtra] ? j.incideExtra : "fora",
detalhes: []
};
f(j.detalhes).forEach(function (l) {
if (!l) return;
var m = e(l.nome);
var n = e(l.id) || g(m);
if (!n) return;
k.detalhes.push({ id: n, nome: m || n, pct: l.pct == null || e(l.pct) === "" ? null : c(l.pct) });
});
return k;
};
function g(i) {
var j = e(i).toLowerCase();
if (a.Util && a.Util.normalizar) j = a.Util.normalizar(j);
else j = j.normalize ? j.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : j;
return j.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
b.chaveDe = g;
b.validarParametros = function (i) {
var j = b.parametros(i);
var k = [];
if (j.corteM2 == null) k.push("Falta a metragem que separa as duas faixas de mão de obra.");
else if (j.corteM2 <= 0) k.push("A metragem de corte precisa ser maior que zero.");
if (j.acrescimoAbaixoPct == null) k.push("Falta o acréscimo cobrado abaixo da metragem de corte.");
j.detalhes.forEach(function (l) {
if (l.pct == null) k.push('O detalhe "' + l.nome + '" está sem percentual — cadastre ou remova.');
});
return k;
};
b.descricaoMadeira = function (i) {
if (!i) return "";
return [e(i.especie), e(i.aplicacao), e(i.dimensao)]
.filter(function (j) { return j; }).join(" · ");
};
b.fornecedoresDe = function (i) {
var j = {}, k = [];
f(i && i.precos).forEach(function (l) {
var m = e(l && l.fornecedorId);
if (!m || j[m]) return;
j[m] = 1; k.push(m);
});
return k;
};
b.precoFornecedor = function (i, j) {
var k = e(j);
if (!k) return null;
var l = null;
f(i && i.precos).forEach(function (m) {
if (!m || e(m.fornecedorId) !== k) return;
if (m.valor == null || e(m.valor) === "") return;
if (!l || e(m.data) >= e(l.data)) l = m;
});
if (!l) return null;
return { fornecedorId: k, valor: c(l.valor), data: e(l.data) };
};
b.menorCusto = function (i) {
var j = null;
b.fornecedoresDe(i).forEach(function (k) {
var l = b.precoFornecedor(i, k);
if (!l) return;
if (!j || l.valor < j.valor) j = l;
});
return j;
};
b.indiceMO = function (i) {
var j = {};
f(i).forEach(function (k) {
if (k && e(k.id)) j[e(k.id)] = k;
});
return j;
};
b.metragem = function (i, j) {
var k = b.parametros(j);
var l = String(k.unidadeMO).toLowerCase();
var m = 0, n = [];
f(i).forEach(function (o) {
if (!o) return;
var p = String(e(o.unidade) || l).toLowerCase().replace("²", "2");
if (p !== l) { n.push(e(o.servico) || e(o.servicoId)); return; }
m += c(o.qtd);
});
return { total: m, fora: n };
};
b.fatorFaixa = function (i, j) {
var k = b.parametros(j);
if (k.corteM2 == null || k.acrescimoAbaixoPct == null) {
return { fator: 1, abaixo: false, corte: k.corteM2, pct: k.acrescimoAbaixoPct, indefinido: true };
}
var l = c(i) > 0 && c(i) < k.corteM2;
return {
fator: l ? 1 + k.acrescimoAbaixoPct / 100 : 1,
abaixo: l, corte: k.corteM2, pct: k.acrescimoAbaixoPct, indefinido: false
};
};
b.fatorDetalhe = function (i, j) {
var k = b.parametros(j);
var l = {};
k.detalhes.forEach(function (q) { l[q.id] = q; });
var m = 0, n = [], o = [], p = [];
f(i).forEach(function (q) {
var r = e(q);
var s = l[r];
if (!s) { o.push(r); return; }
if (s.pct == null) { p.push(s.nome); return; }
m += s.pct;
n.push({ id: s.id, nome: s.nome, pct: s.pct });
});
return { fator: 1 + m / 100, pct: m, aplicados: n, desconhecidos: o, semPct: p };
};
b.linhasExtra = function (i, j, k, l) {
var m = i || {}, n = j || {};
var o = {};
f(n.custos).forEach(function (v) { if (v && e(v.id)) o[e(v.id)] = v; });
var p = [], q = 0, r = 0, s = 0, t = [];
var u = l == null || e(l) === "" ? null : c(l);
f(m.itensExtra).forEach(function (v, w) {
var x = o[e(v && v.custoId)] || null;
var y = e(v && v.descricao) || (x && e(x.nome)) || ("custo " + (w + 1));
var z = e(v && v.grupo) || (x && e(x.grupo)) || "outro";
var A = e(v && v.unidade) || (x && e(x.unidade)) || "";
var B = c(v && v.qtd);
var C = null;
var D = !!(v && v.comMargem);
var E = null;
if (D) {
var F = v && v.custoUnit != null && e(v.custoUnit) !== "" ? v.custoUnit
: (!k && x && x.valor != null && e(x.valor) !== "" ? x.valor : null);
if (F != null) E = c(F);
if (k && v && v.valorUnit != null && e(v.valorUnit) !== "") {
C = c(v.valorUnit);
} else if (F == null) {
t.push('"' + y + '": falta o custo de compra deste item.');
} else if (c(F) < 0) {
t.push('"' + y + '": o custo não pode ser negativo.');
E = null;
} else if (u == null) {
t.push('"' + y + '": sem a margem da proposta este item sairia a preço de custo.');
} else {
C = d(E * (1 + u / 100));
}
if (E != null) r += d(B * E);
if (B <= 0) t.push('"' + y + '": quantidade zerada.');
var G = C == null ? null : d(B * C);
if (G != null) { q += G; s += G; }
p.push({
custoId: e(v && v.custoId), descricao: y, grupo: z,
unidade: A, qtd: B, comMargem: true, custoUnit: E,
valorUnit: C, subtotal: G, semPreco: C == null
});
return;
}
var H = v && v.valorUnit != null && e(v.valorUnit) !== "";
if (H) {
C = c(v.valorUnit);
} else if (k) {
t.push('"' + y + '": a proposta está fechada e este custo não tem valor congelado.');
} else if (x && x.valor != null && e(x.valor) !== "") {
C = c(x.valor);
} else {
t.push('"' + y + '": falta o valor deste custo.');
}
if (B <= 0) t.push('"' + y + '": quantidade zerada.');
if (C != null && C < 0) { t.push('"' + y + '": o valor não pode ser negativo.'); C = null; }
var I = C == null ? null : d(B * C);
if (I != null) q += I;
p.push({
custoId: e(v && v.custoId), descricao: y, grupo: z,
unidade: A, qtd: B, comMargem: false, custoUnit: null,
valorUnit: C, subtotal: I, semPreco: C == null
});
});
return {
linhas: p, total: d(q),
custo: d(r), lucro: d(d(s) - d(r)),
pendencias: t
};
};
b.calcular = function (i, j) {
var k = i || {};
var l = j || {};
var m = b.estaFechada(k);
var n = b.parametros(m && k.parametros ? k.parametros : l.parametros);
var o = {}, p = b.indiceMO(l.servicos);
f(l.madeiras).forEach(function (J) { if (J && e(J.id)) o[e(J.id)] = J; });
var q = [];
var r = [], s = 0;
f(k.itensMadeira).forEach(function (J, K) {
var L = o[e(J && J.madeiraId)] || null;
var M = e(J && J.descricao) || b.descricaoMadeira(L) || ("item " + (K + 1));
var N = c(J && J.qtd);
var O = e(J && J.fornecedorId);
var P = null, Q = "";
if (m && J && J.custoUnit != null && e(J.custoUnit) !== "") {
P = c(J.custoUnit);
Q = e(J.dataPreco);
} else if (!O) {
q.push('"' + M + '": falta escolher o fornecedor.');
} else {
var R = L ? b.precoFornecedor(L, O) : null;
if (!R) q.push('"' + M + '": sem preço cadastrado para o fornecedor escolhido.');
else { P = R.valor; Q = R.data; }
}
if (N <= 0) q.push('"' + M + '": quantidade zerada.');
var S = P == null ? null : d(N * P);
if (S != null) s += S;
r.push({
madeiraId: e(J && J.madeiraId), descricao: M,
unidade: e(J && J.unidade) || (L && e(L.unidade)) || "",
qtd: N, fornecedorId: O, custoUnit: P, dataPreco: Q,
subtotal: S, semPreco: P == null
});
});
s = d(s);
var t = k.margemPct == null || e(k.margemPct) === "" ? null : c(k.margemPct);
if (t == null) q.push("Falta a margem da proposta — sem ela a madeira sai a preço de custo.");
else if (t < 0) q.push("A margem não pode ser negativa.");
var u = t == null ? null : d(s * (1 + t / 100));
var v = [], w = 0;
f(k.itensMO).forEach(function (J, K) {
var L = p[e(J && J.servicoId)] || null;
var M = e(J && J.servico) || (L && e(L.servico)) || ("serviço " + (K + 1));
var N = c(J && J.qtd);
var O = null;
if (m && J && J.valorUnit != null && e(J.valorUnit) !== "") O = c(J.valorUnit);
else if (L && L.valor != null && e(L.valor) !== "") O = c(L.valor);
else q.push('"' + M + '": sem valor por m² na tabela de mão de obra.');
if (N <= 0) q.push('"' + M + '": metragem zerada.');
var P = O == null ? null : d(N * O);
if (P != null) w += P;
v.push({
servicoId: e(J && J.servicoId), servico: M,
unidade: e(J && J.unidade) || (L && e(L.unidade)) || n.unidadeMO,
qtd: N, valorUnit: O, subtotal: P, semPreco: O == null
});
});
w = d(w);
var x = b.metragem(v, n);
var y = x.fora.map(function (J) {
return '"' + J + '" não está em ' + n.unidadeMO + ": ele é cobrado normalmente, mas não entra na metragem que decide a faixa.";
});
var z = b.linhasExtra(k, l, m, t);
f(z.pendencias).forEach(function (J) { q.push(J); });
var A = m && k.faixa ? k.faixa : b.fatorFaixa(x.total, n);
var B = m && k.detalhe ? k.detalhe : b.fatorDetalhe(k.detalhes, n);
if (A.indefinido) q.push("Os parâmetros da faixa de metragem não estão preenchidos.");
f(B.semPct).forEach(function (J) { q.push('O detalhe "' + J + '" está sem percentual.'); });
f(B.desconhecidos).forEach(function (J) { q.push('Detalhe "' + J + '" não existe mais nos parâmetros.'); });
var C = d((u || 0) + w + (n.incideExtra === "dentro" ? z.total : 0));
var D = n.incideAcrescimo === "total" ? C : w;
var E = n.incideDetalhe === "total" ? C : w;
var F, G;
if (n.composicaoAcrescimos === "composto" && n.incideAcrescimo === n.incideDetalhe) {
var H = d(D * A.fator * B.fator);
F = d(D * (A.fator - 1));
G = d(H - D - F);
} else {
F = d(D * (A.fator - 1));
G = d(E * (B.fator - 1));
}
var I = u == null ? null : d(u + w + F + G + z.total);
return {
fechada: m,
linhasMadeira: r, linhasMO: v, linhasExtra: z.linhas,
totalExtras: z.total, custoExtras: z.custo, lucroExtras: z.lucro,
custoMadeira: s, margemPct: t, vendaMadeira: u,
lucroMadeira: u == null ? null : d(u - s),
metragem: x.total, moBase: w,
faixa: A, detalhe: B,
acrescimoFaixa: F, acrescimoDetalhe: G,
moTotal: d(w + (n.incideAcrescimo === "mo" ? F : 0) + (n.incideDetalhe === "mo" ? G : 0)),
total: I,
pendencias: q,
avisos: y,
completa: q.length === 0 && I != null,
parametros: n
};
};
b.estaFechada = function (i) { return !!(i && i.fechadaEm); };
b.podeFechar = function (i, j) {
var k = b.calcular(i, j);
var l = k.pendencias.slice();
if (!f(i && i.itensMadeira).length && !f(i && i.itensMO).length
&& !f(i && i.itensExtra).length) {
l.push("A proposta está vazia.");
}
return { ok: l.length === 0, pendencias: l, resultado: k };
};
b.congelar = function (i, j, k, l) {
var m = b.podeFechar(i, j);
if (!m.ok) return { ok: false, pendencias: m.pendencias };
var n = m.resultado;
var o = i;
o.itensMadeira = n.linhasMadeira.map(function (p) {
return {
madeiraId: p.madeiraId, descricao: p.descricao, unidade: p.unidade,
qtd: p.qtd, fornecedorId: p.fornecedorId, custoUnit: p.custoUnit, dataPreco: p.dataPreco
};
});
o.itensMO = n.linhasMO.map(function (p) {
return { servicoId: p.servicoId, servico: p.servico, unidade: p.unidade, qtd: p.qtd, valorUnit: p.valorUnit };
});
o.itensExtra = f(n.linhasExtra).map(function (p) {
return {
custoId: p.custoId, descricao: p.descricao, grupo: p.grupo,
unidade: p.unidade, qtd: p.qtd, valorUnit: p.valorUnit,
comMargem: !!p.comMargem, custoUnit: p.comMargem ? p.custoUnit : null
};
});
o.parametros = n.parametros;
o.faixa = n.faixa;
o.detalhe = n.detalhe;
o.totais = {
custoMadeira: n.custoMadeira, vendaMadeira: n.vendaMadeira, moBase: n.moBase,
acrescimoFaixa: n.acrescimoFaixa, acrescimoDetalhe: n.acrescimoDetalhe,
moTotal: n.moTotal, metragem: n.metragem, totalExtras: n.totalExtras,
custoExtras: n.custoExtras, lucroExtras: n.lucroExtras, total: n.total
};
o.fechadaEm = e(k) || (a.Util && a.Util.agoraISO ? a.Util.agoraISO() : new Date().toISOString());
if (e(l)) o.fechadaPor = e(l);
return { ok: true, proposta: o, resultado: n };
};
b.reabrir = function (i, j, k) {
var l = i || {};
if (l.fechadaEm) {
l.reabertaEm = e(k) || (a.Util && a.Util.agoraISO ? a.Util.agoraISO() : new Date().toISOString());
if (e(j)) l.reabertaPor = e(j);
l.fechadaAnteriorEm = l.fechadaEm;
}
delete l.fechadaEm; delete l.fechadaPor; delete l.faixa; delete l.detalhe;
delete l.totais; delete l.parametros;
f(l.itensMadeira).forEach(function (m) { delete m.custoUnit; delete m.dataPreco; });
f(l.itensMO).forEach(function (m) { delete m.valorUnit; });
f(l.itensExtra).forEach(function (m) { if (m && m.comMargem) delete m.valorUnit; });
return l;
};
function h(i) {
var j = e(i).slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/.test(j)) return null;
return Date.UTC(+j.slice(0, 4), +j.slice(5, 7) - 1, +j.slice(8, 10));
}
b.validade = function (i, j, k) {
var l = i || {};
var m = b.parametros(b.estaFechada(l) && l.parametros ? l.parametros : k);
if (!b.estaFechada(l)) return { aplicavel: false, vencida: false, restam: null, dias: m.validadeDias };
var n = h(l.fechadaEm), o = h(j);
if (n == null || o == null) return { aplicavel: true, vencida: false, restam: null, dias: m.validadeDias };
var p = Math.floor((o - n) / 86400000);
var q = m.validadeDias - p;
return { aplicavel: true, vencida: q < 0, restam: q, passados: p, dias: m.validadeDias };
};
b.refazer = function (i, j) {
var k = i || {};
var l = {
clienteId: k.clienteId, obraId: k.obraId,
titulo: e(k.titulo), margemPct: k.margemPct,
detalhes: f(k.detalhes).slice(),
refazDe: e(k.id),
data: e(j) || (a.Util && a.Util.agoraISO ? a.Util.agoraISO() : new Date().toISOString()),
itensMadeira: f(k.itensMadeira).map(function (m) {
return { madeiraId: m.madeiraId, descricao: m.descricao, unidade: m.unidade, qtd: m.qtd, fornecedorId: m.fornecedorId };
}),
itensMO: f(k.itensMO).map(function (m) {
return { servicoId: m.servicoId, servico: m.servico, unidade: m.unidade, qtd: m.qtd };
}),
itensExtra: f(k.itensExtra).map(function (m) {
return {
custoId: m.custoId, descricao: m.descricao, grupo: m.grupo,
unidade: m.unidade, qtd: m.qtd,
valorUnit: m.comMargem ? null : m.valorUnit,
comMargem: !!m.comMargem, custoUnit: m.comMargem ? m.custoUnit : null
};
})
};
return l;
};
a.Carpintaria = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
