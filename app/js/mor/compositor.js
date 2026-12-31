/*RA:f2e9763e21f937c33ba9752280b6ea1f:953ee312ec248d2ed0f3ba828dabf216*/
(function (a) {
"use strict";
var b = a.MorConversoes || (typeof require === "function" ? require("./conversoes.js") : null);
var c = a.MorFamilias || (typeof require === "function" ? require("./familias.js") : null);
var d = function () { return a.ComposicaoPropria || (typeof require === "function" ? require("../composicaopropria.js") : null); };
var e = function () { return a.Orcamentista || (typeof require === "function" ? require("../orcamentista.js") : null); };
var f = function (j) { return Math.round(j * 100) / 100; };
function g(j) {
var k = 0;
(j || []).forEach(function (m) {
var n = String(m || "").match(/^PROP-AUTO-(\d{1,6})$/i);
if (n) { var o = parseInt(n[1], 10); if (o > k) k = o; }
});
var l = String(k + 1);
while (l.length < 4) l = "0" + l;
return "PROP-AUTO-" + l;
}
function h(j, k, l) {
var m = e(), n = {}, o;
for (o in l) if (Object.prototype.hasOwnProperty.call(l, o)) n[o] = l[o];
var p = String(k.tipo || "").toUpperCase() !== "COMPOSICAO";
n.buscar = function (v, w) {
var x = {}, y; for (y in (w || {})) x[y] = w[y];
if (p) x.tipo = "insumo";
return l.buscar(v, x);
};
var q = m.candidatosInsumo(j.descBusca, n) || [];
try {
var r = l.normalizar || function (v) { return String(v || "").toLowerCase(); };
var s = m.tokens(j.descBusca, r).join(" "), t = {};
q.forEach(function (v) { t[(v.fonte || "SINAPI") + ":" + v.item.codigo] = 1; });
(n.buscar(s, { fontes: l.fontesInsumo || l.fontes, max: 200 }) || []).forEach(function (v) {
var w = (v.fonte || "SINAPI") + ":" + v.item.codigo; if (t[w]) return; t[w] = 1; q.push(v);
});
} catch (v) { }
var u = q.filter(function (v) { return v && v.item && Number(v.item.custoUnitario) > 0 && j.aceita(v.item); });
if (!u.length) return { ok: false, motivo: "falta na base o insumo «" + j.rotulo + "» (busca: " + j.descBusca.slice(0, 90) + ")", candidatosVistos: q.length };
u = u.map(function (v) { return { r: v, s: m.pontuarInsumo(j.descBusca, k.unidade, v.item, n) }; });
u.sort(function (v, w) { return (w.s - v.s) || (String(v.r.item.codigo) < String(w.r.item.codigo) ? -1 : 1); });
return { ok: true, item: u[0].r.item, fonte: u[0].r.fonte || "SINAPI", alternativas: u.slice(1, 4).map(function (v) { return v.r.item.codigo; }) };
}
var i = {
gerarCodigoAuto: g,
referencias: function (j, k, l, m, n, o) {
o = o || {};
var p = b.chaveUn(k), q = l.chave(j), r = [], s = null;
(n.analitico || []).forEach(function (u) {
if (!u || !u.insumos || !u.insumos.length) return;
if (o.excluirCodigo && String(u.codigo) === String(o.excluirCodigo)) return;
if (b.chaveUn(u.unidade) !== p) return;
var v = l.reconhece(u.descricao); if (!v) return;
if (l.chave(u.descricao) !== q) return;
if (l.distancia(v, m) === 0) { if (!s) s = String(u.codigo); return; }
r.push({ comp: u, params: v, codigo: String(u.codigo), d: l.distancia(v, m) });
});
if (!r.length) return { refs: [], oficial: s };
var t = {};
try {
d().analogas(j, r.map(function (u) { return u.comp; }), r.length, { semFiltro: true }).forEach(function (u) { t[String(u.codigo)] = u.score; });
} catch (u) { }
r.sort(function (u, v) { return (u.d - v.d) || ((t[v.codigo] || 0) - (t[u.codigo] || 0)) || (u.codigo < v.codigo ? -1 : 1); });
return { refs: r, oficial: s };
},
compor: function (j, k, l, m) {
m = m || {};
var n = String(j || "").trim(), o = d(), p = [];
var q = function (M, N) {
var O = { ok: false, motivo: M, faltou: p.slice(), familia: null, regras: [] };
var P; for (P in (N || {})) O[P] = N[P];
return O;
};
if (n.length < 10) return q("descrição curta demais para reconhecer a família");
if (!k) return q("sem unidade — o coeficiente é POR unidade do serviço");
if (!l || !l.analitico || !l.analitico.length) { p.push("base analítica carregada"); return q("sem base analítica: é dela que saem os coeficientes"); }
var r = c.detectar(n, k);
if (!r) {
p.push("família tabelada para este serviço (hoje: " + c.nomes().join("; ") + ")");
return q("nenhuma família tabelada reconhece este serviço (ou a unidade não é a da família)");
}
var s = r.familia, t = r.params;
var u = this.referencias(n, k, s, t, l, m);
if (u.oficial) return q("a base já tem este serviço (" + u.oficial + ") — use o código oficial, não crie composição", { familia: s.id, rota: "oficial", codigoOficial: u.oficial });
var v = u.refs;
if (m.referencia) {
var w = v.filter(function (M) { return M.codigo === String(m.referencia); })[0];
if (!w) return q("a referência " + m.referencia + " não é da mesma família/unidade do serviço", { familia: s.id });
v = [w].concat(v.filter(function (M) { return M !== w; }));
}
if (!v.length) {
p.push("composição SINAPI da família «" + s.nome + "» com o mesmo serviço e outro parâmetro");
return q("a família foi reconhecida, mas a base não tem composição irmã (mesmo serviço, parâmetro diferente, mesma unidade)", { familia: s.id });
}
var x = s.variante(v, t, m);
x.faltou.forEach(function (M) { p.push(M); });
if (p.length) return q("a família não consegue aplicar a regra", { familia: s.id });
var y = v[0], z = o.daReferencia(y.comp, { resolve: l.resolve }), A = x.regras.slice(), B = [], C = [];
x.insumos.forEach(function (M, N) {
var O = z.insumos[N] || {};
var P = {
codigo: String(M.ref.codigo), descricao: M.ref.descricao, unidade: M.ref.unidade,
coeficiente: M.coef, custoUnitario: Number(O.custoUnitario) > 0 ? Number(O.custoUnitario) : Number(M.ref.custoUnitario) || 0,
categoria: M.ref.categoria || M.ref.tipoInsumo || "", tipo: M.ref.tipo || "insumo", fonte: "SINAPI", memoria: M.regra
};
if (M.troca) {
var Q = h(M.troca, M.ref, l);
if (!Q.ok) { p.push(Q.motivo); return; }
P.codigo = String(Q.item.codigo); P.descricao = Q.item.descricao; P.unidade = Q.item.unidade || P.unidade;
P.custoUnitario = Number(Q.item.custoUnitario); P.fonte = Q.fonte || "SINAPI";
P.memoria = M.regra + " — insumo da referência " + M.ref.codigo + " substituído por " + Q.item.codigo + (Q.alternativas.length ? " (outras opções: " + Q.alternativas.join(", ") + ")" : "");
A.push("insumo " + M.ref.codigo + " → " + Q.item.codigo + " (" + M.troca.rotulo + ")");
var R = M.troca.nota ? M.troca.nota(Q.item) : "";
if (R) { B.push(R); P.memoria += " — " + R; A.push(R); }
}
C.push(P);
});
if (p.length) return q("falta insumo na base para aplicar a regra", { familia: s.id });
var D = { fonte: "SINAPI", codigo: y.codigo, competencia: l.competencia || "" };
var E = o.grupoDoCriador(m.grupo || y.comp.grupo || "");
var F = {
codigo: g(l.codigosExistentes || []),
codigoSec: "",
descricao: n,
grupo: E,
unidade: String(k).toLowerCase(),
modeloRef: "SINAPI",
metodo: "truncar2",
maoDeObra: C.some(function (M) { return o.catDe(M.categoria) === "MO"; }),
observacao: "Composição gerada pelo Motor (família «" + s.nome + "») a partir da SINAPI " + y.codigo + " — " + String(y.comp.descricao).slice(0, 80) + ". " + x.premissas.join(" "),
insumos: C,
origem: { familia: s.id, referencia: D, regras: A.concat(x.premissas) }
};
var G = o.validar(F, {
codigosExistentes: l.codigosExistentes || [],
resolve: l.resolve || null,
referencia: { codigo: y.codigo, insumos: y.comp.insumos }
});
if (!G.ok) { G.erros.forEach(function (M) { p.push(M); }); return q("a validação da composição reprovou: " + G.erros.join(" | "), { familia: s.id, erros: G.erros }); }
(G.avisos || []).forEach(function (M) { B.push(M); });
var H = t.esp !== undefined && y.params.esp !== undefined ? t.esp === y.params.esp : true;
var I = c.erroCusto(s.id, y.params, t), J = I.erro > c.LIMITE_CONFERIR;
if (J) {
var K = "CONFERIR: nos ensaios sobre a SINAPI MG 2026-06 o custo total desta família divergiu até " + String(I.erro).replace(".", ",") + "% da composição oficial (" + I.nota + "). Confira insumo por insumo antes de usar.";
F.origem.regras.push(K); F.origem.conferir = true; F.origem.erroCustoMedido = I.erro; F.observacao += " " + K; x.premissas.push(K);
} else F.origem.erroCustoMedido = I.erro;
var L = (s.id === "concreto-fck" && !J) ? "alta" : "media";
if (!H) L = "media";
return {
ok: true, comp: F, custo: G.custo, familia: s.id, referencia: D,
refDescricao: y.comp.descricao, refPreco: y.comp.custoUnitario,
regras: F.origem.regras, premissas: x.premissas, confianca: L, conferir: J, erroCustoMedido: I.erro, avisos: B, faltou: [], params: t
};
}
};
if (typeof module !== "undefined" && module.exports) module.exports = i;
a.MorCompositor = i;
})(typeof window !== "undefined" ? window : globalThis);
