/*RA:932e93585c739a047ed358e2f8915936:4dcef191fe650bcc44d6291fc3465e46*/
(function (a) {
"use strict";
function b(m) { return m == null ? "" : String(m); }
function c(m) { return Object.prototype.toString.call(m) === "[object Array]" ? m : []; }
function d(m) { m = Number(m); return isFinite(m) ? m : 0; }
function e(m) { return Math.round(d(m) * 100) / 100; }
function f(m) { var n = b(m).replace(/^\s+|\s+$/g, ""); return (n === "—" || n === "-") ? "" : n; }
var g = {};
g.fonteDe = function (m) {
var n = b(m && (m.baseFonte || m.origem)).toUpperCase();
return n;
};
g.familia = function (m) { m = b(m).toUpperCase(); return m === "SINAPI_DES" ? "SINAPI" : m; };
g.precoNaBase = function (m, n) {
if (!n) return null;
var o = d(n.custoUnitario), p = d(n.custoMO), q = d(n.custoMAT), r = d(n.custoEQ), s;
if (m && m.modoCusto === "mo") s = p;
else if (m && m.modoCusto === "matEq") s = q + r;
else s = o;
if (!(s > 0)) return null;
return { unit: s, cheio: o, mo: p, mat: q, eq: r };
};
function h(m, n) {
c(m && m.etapas).forEach(function (o) { c(o && o.itens).forEach(function (p) { n(o, p); }); });
}
var i = {
atualizar: "Atualiza", igual: "Já está igual", sem_correspondencia: "Sem correspondência na base",
cotacao: "Mantido: preço de cotação", ajustado: "Mantido: preço alterado por você", outra_base: "Mantido: é de outra base", proprio: "Mantido: item próprio",
sem_codigo: "Mantido: item sem código"
};
g.MOTIVOS = i;
function j(m, n, o) {
var p = g.fonteDe(m), q = f(m.codigo);
if (p === "PROPRIO" || p === "PROPRIA" || m.origem === "PROPRIO") return { estado: "proprio" };
if (!q) return { estado: "sem_codigo" };
if (p !== b(n.fonte).toUpperCase()) return { estado: "outra_base" };
if (a.CotPreco && CotPreco.vigente(m)) return { estado: "cotacao" };
if (m.ajustes && m.ajustes.custoUnitario) return { estado: "ajustado" };
var r = o(n.fonte, q), s = g.precoNaBase(m, r);
if (!s) return { estado: "sem_correspondencia" };
if (Math.abs(s.unit - d(m.custoUnitario)) < 0.005) return { estado: "igual", base: r, preco: s };
return { estado: "atualizar", base: r, preco: s };
}
function k(m) { var n = Orcamento.totais(m); return { custoDireto: e(n.custoDireto), total: e(n.precoVenda) }; }
function l(m) { return JSON.parse(JSON.stringify(m)); }
g.prever = function (m, n, o) {
var p = [], q = { atualizar: 0, igual: 0, sem_correspondencia: 0, mantidos: 0 };
h(m, function (u, v) {
var w = j(v, n, o), x = d(v.quantidade), y = d(v.custoUnitario);
var z = w.estado === "atualizar" ? w.preco.unit : y;
var A = {
etapaId: u.id, etapa: b(u.nome), itemId: v.id, codigo: b(v.codigo), descricao: b(v.descricao), unidade: b(v.unidade), quantidade: x,
estado: w.estado, motivo: i[w.estado], antes: y, depois: z,
dif: e((z - y) * x), pct: y > 0 && w.estado === "atualizar" ? ((z - y) / y) * 100 : null
};
p.push(A);
if (w.estado === "atualizar") q.atualizar++;
else if (w.estado === "igual") q.igual++;
else if (w.estado === "sem_correspondencia") q.sem_correspondencia++;
else q.mantidos++;
});
var r = k(m), s = l(m);
g._aplicarEm(s, n, o);
var t = k(s);
return {
alvo: n, linhas: p, contagem: q, antes: r, depois: t,
dif: e(t.total - r.total), difCusto: e(t.custoDireto - r.custoDireto),
pct: r.total > 0 ? ((t.total - r.total) / r.total) * 100 : null
};
};
g._aplicarEm = function (m, n, o) {
var p = 0;
h(m, function (q, r) {
var s = j(r, n, o);
if (s.estado !== "atualizar") return;
var t = s.base, u = s.preco;
r.custoUnitario = u.unit;
r.custoMO = u.mo; r.custoMAT = u.mat; r.custoEQ = u.eq;
if (r.modoCusto === "mo" || r.modoCusto === "matEq") r.custoBase = u.cheio;
else if (r.custoBase != null) r.custoBase = u.cheio;
if (typeof t.desonerado === "boolean") r.desonerado = t.desonerado;
p++;
});
return p;
};
g.aplicar = function (m, n, o) {
if (a.Orcamento && Orcamento.travadoPorAprovacao && Orcamento.travadoPorAprovacao(m))
return { ok: false, n: 0, motivo: "Orçamento aprovado não muda o preço. Crie uma revisão." };
var p = g._aplicarEm(m, n, o);
if (p && b(n.fonte).toUpperCase() === "SINAPI" && n.competencia) m.competenciaSinapi = b(n.competencia);
if (p && b(n.fonte).toUpperCase() === "SINAPI" && n.uf) m.uf = b(n.uf);
return { ok: true, n: p };
};
g.comparar = function (m, n, o, p) {
var q = [], r = 0, s = 0, t = 0, u = 0, v = 0, w = 0, x = 0, y = 0, z = 0;
var A = d(m && m.bdi && m.bdi.percentual);
var B = d(m && m.bdiDiferenciado && m.bdiDiferenciado.percentual);
var C = !!(m && m.config && m.config.bdiIncidencia === "final");
var D = 0, E = 0, F = 0, G = false;
h(m, function (I, J) {
var K = f(J.codigo), L = d(J.quantidade);
var M = (B > 0 && J.bdiDiferenciado === true && !C);
if (M) G = true;
var N = 1 + (M ? B : A) / 100;
var O = g.familia(g.fonteDe(J));
var P = (K && O === g.familia(n.fonte)) ? g.precoNaBase(J, p(n.fonte, K)) : null;
var Q = (K && O === g.familia(o.fonte)) ? g.precoNaBase(J, p(o.fonte, K)) : null;
var R = P ? P.unit : null, S = Q ? Q.unit : null;
if (R != null) { r += R * L; D += R * L * N; t++; } else x++;
if (S != null) { s += S * L; E += S * L * N; u++; } else y++;
if (R != null && S != null) { v += (S - R) * L; F += (S - R) * L * N; w++; }
if (R == null && S == null) z++;
q.push({
etapa: b(I.nome), itemId: J.id, codigo: b(J.codigo), descricao: b(J.descricao), unidade: b(J.unidade), quantidade: L,
atual: d(J.custoUnitario), a: R, b: S,
dif: (R != null && S != null) ? e(S - R) : null,
pct: (R != null && S != null && R > 0) ? ((S - R) / R) * 100 : null,
difTotal: (R != null && S != null) ? e((S - R) * L) : null
});
});
function H(I) { return e(I * (1 + A / 100)); }
return {
a: n, b: o, linhas: q, pctBdi: A,
totalA: e(r), totalB: e(s), comBdiA: G ? e(D) : H(r), comBdiB: G ? e(E) : H(s),
coberturaA: t, coberturaB: u, semA: x, semB: y, ambosSem: z, nComum: w,
difComum: e(v), difComumComBdi: G ? e(F) : H(v)
};
};
a.OrcBases = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
