/*RA:88f2e21bba9e25abb5b4ab2243ca1656:b49fd2640be6c180b859a6c65c34e5b4*/
(function (a) {
"use strict";
function b(r) { var s = Number(r); return isFinite(s) ? s : 0; }
function c(r) { return String(r == null ? "" : r).trim(); }
function d(r) {
return c(r).replace(/[áàâãä]/gi, "a").replace(/[éèêë]/gi, "e").replace(/[íìîï]/gi, "i")
.replace(/[óòôõö]/gi, "o").replace(/[úùûü]/gi, "u").replace(/ç/gi, "c");
}
function e(r) {
var s = d(r).toLowerCase().replace(/\s+/g, "");
if (s === "mo" || /mao|m\.o|encargo/.test(s)) return "MO";
if (s === "eq" || /equip/.test(s)) return "EQ";
return "MAT";
}
function f(r) {
var s = d(r).toUpperCase().replace(/\s+/g, "");
if (!s || s === "SINAPI" || s === "SINAPI_DES" || s === "SINAPI-DES" || s === "ISD" || s === "CSD") return "SINAPI";
if (s === "PROPRIA" || s === "PROPRIO") return "PROPRIA";
return s;
}
function g(r) {
var s = c(r.codigo);
if (s) return "c:" + s;
return "d:" + c(r.descricao).toLowerCase() + "|" + c(r.unidade).toLowerCase();
}
function h(r) { return !!(r && r.insumos && r.insumos.length); }
function i(r, s) {
return {
codigo: c(r.codigo), descricao: c(r.descricao), unidade: c(r.unidade),
custoUnitario: b(r.custoUnitario), propria: !!s,
custoMO: b(r.custoMO), custoMAT: b(r.custoMAT), custoEQ: b(r.custoEQ),
insumos: r.insumos.map(function (t) {
return {
codigo: c(t.codigo), descricao: c(t.descricao), unidade: c(t.unidade),
coeficiente: b(t.coeficiente), custoUnitario: b(t.custoUnitario),
categoria: e(t.categoria), tipoInsumo: c(t.tipoInsumo),
tipo: (/composi/i.test(c(t.tipo)) || /composi/i.test(d(t.categoria))) ? "COMPOSICAO" : "INSUMO",
fonte: c(t.fonte)
};
})
};
}
function j(r) {
r = r || {};
var s = r.item || {};
var t = f(r.baseFonte != null ? r.baseFonte : s.baseFonte);
var u = f(r.origem != null ? r.origem : s.origem);
if (t === "PROPRIA" || u === "PROPRIA") return "PROPRIA";
return c(r.baseFonte != null ? r.baseFonte : s.baseFonte) ? t : u;
}
function k(r) {
r = r || {};
var s = typeof r.sinapi === "function" ? r.sinapi : function () { return null; };
var t = typeof r.base === "function" ? r.base : function () { return null; };
var u = typeof r.oficial === "function" ? r.oficial : function () { return false; };
var v = typeof r.estadual === "function" ? r.estadual : function () { return null; };
var w = typeof r.estadualEstado === "function" ? r.estadualEstado : function () { return "nao-suporta"; };
function x(C, D) {
return {
codigo: c(C.codigo), descricao: c(C.descricao), unidade: c(C.unidade),
custoUnitario: b(C.custoUnitario), propria: false, fonte: D,
custoMO: b(C.custoMO), custoMAT: b(C.custoMAT), custoEQ: b(C.custoEQ),
insumos: (C.insumos || []).map(function (E) {
return {
codigo: c(E.codigo), descricao: c(E.descricao), unidade: c(E.unidade),
coeficiente: b(E.coeficiente), custoUnitario: b(E.custoUnitario),
categoria: e(E.categoria), tipoInsumo: c(E.tipoInsumo),
tipo: /composi/i.test(c(E.tipo)) ? "COMPOSICAO" : "INSUMO",
fonte: c(E.fonte) || D
};
})
};
}
function y(C, D) {
C = c(C);
if (!C) return null;
var E = j(D);
if (E === "PROPRIA" || /^PROP-/i.test(C)) {
var F = t("PROPRIA", C);
return h(F) ? i(F, true) : null;
}
if (E === "SINAPI") {
var G = s(C);
if (G) return G;
var H = t("PROPRIA", C);
return (h(H) && !u(C)) ? i(H, true) : null;
}
var I = t(E, C);
if (h(I)) return i(I, false);
var J = v(E, C);
return h(J) ? x(J, E) : null;
}
function z(C, D) {
var E = j(D);
if (!c(C)) return "item digitado à mão, sem código";
if (E === "PROPRIA" || /^PROP-/i.test(c(C))) return "composição própria sem insumos, ou que não está mais na base própria";
if (E === "SINAPI") return r.temAnalitico ? "fora do detalhamento SINAPI carregado" : "detalhamento SINAPI não carregado";
switch (w(E)) {
case "carregado": return "código fora do detalhamento " + E + " publicado pelo órgão";
case "carregando": return "carregando o detalhamento " + E + "…";
case "pendente": return "detalhamento " + E + " ainda não carregado";
case "falhou": return "não consegui baixar o detalhamento " + E + " — confira a internet e abra a aba de novo";
case "sem-publicacao": return "o órgão da " + E + " não publica o detalhamento em arquivo aberto";
}
return "a base " + E + " não traz o detalhamento em insumos";
}
function A(C) {
var D = {}, E = [];
(C || []).forEach(function (F) {
if (!F || !c(F.codigo)) return;
var G = j(F);
if (G === "SINAPI" || G === "PROPRIA" || /^PROP-/i.test(c(F.codigo)) || D[G]) return;
D[G] = 1;
if (w(G) === "pendente") E.push(G);
});
return E;
}
function B(C) {
return (C || []).some(function (D) {
if (!D || !c(D.codigo)) return false;
var E = j(D);
return E === "SINAPI" && !/^PROP-/i.test(c(D.codigo));
});
}
return { obter: y, motivoSem: z, precisaAnalitico: B,
basesEstaduaisPendentes: A, daEstadual: x };
}
var l = 1, m = 0.05;
function n(r, s, t) {
r = r || []; t = t || {};
var u = {}, v = [];
var w = 0, x = 0, y = 0;
var z = [], A = [];
r.forEach(function (E) {
if (!E) return;
var F = b(E.quantidade), G = b(E.custoTotal);
w += G;
var H = (typeof s === "function") ? s(c(E.codigo), E) : null;
var I = H && H.insumos && H.insumos.length ? H.insumos : null;
if (!I || F <= 0) {
y += G;
var J = !H ? ((typeof t.motivoSem === "function" && t.motivoSem(c(E.codigo), E)) || "sem composição na base")
: (F <= 0 ? "quantidade zerada" : "composição sem insumos");
z.push({
codigo: c(E.codigo), descricao: c(E.descricao),
unidade: c(E.unidade), quantidade: F, custoTotal: G,
motivo: J
});
return;
}
x += G;
var K = c((E.item && E.item.modoCusto) || E.modoCusto);
if (H.propria && K !== "mo" && K !== "matEq") {
var L = 0;
I.forEach(function (O) { L += b(O.coeficiente) * b(O.custoUnitario); });
var M = b(E.custoUnitario) || (F > 0 ? G / F : 0);
var N = M - L;
if (Math.abs(N) > Math.max(m, Math.abs(M) * l / 100)) {
A.push({
codigo: c(E.codigo), descricao: c(E.descricao), unidade: c(E.unidade),
quantidade: F, custoItem: M, custoComposicao: L, diferencaTotal: F * N
});
}
}
I.forEach(function (O) {
var P = g(O);
var Q = u[P];
if (!Q) {
Q = u[P] = {
codigo: c(O.codigo), descricao: c(O.descricao),
unidade: c(O.unidade), categoria: e(O.categoria),
tipoInsumo: c(O.tipoInsumo),
subcomposicao: /composi/i.test(c(O.tipo)),
custoUnitario: b(O.custoUnitario),
quantidade: 0, custoTotal: 0, emServicos: 0
};
v.push(P);
}
var R = F * b(O.coeficiente);
Q.quantidade += R;
Q.custoTotal += R * b(O.custoUnitario);
Q.emServicos++;
});
});
var B = v.map(function (E) { return u[E]; });
B.sort(function (E, F) { return F.custoTotal - E.custoTotal; });
var C = 0;
B.forEach(function (E) { C += E.custoTotal; });
var D = 0;
B.forEach(function (E) {
E.pct = C > 0 ? (E.custoTotal / C * 100) : 0;
var F = D;
D += E.pct;
E.pctAcum = D;
E.classe = F < 80 ? "A" : (F < 95 ? "B" : "C");
});
z.sort(function (E, F) { return F.custoTotal - E.custoTotal; });
A.sort(function (E, F) { return Math.abs(F.diferencaTotal) - Math.abs(E.diferencaTotal); });
return {
insumos: B,
naoDetalhado: z,
divergentes: A,
somaInsumos: C,
custoTotal: w,
custoAberto: x,
custoFechado: y,
cobertura: w > 0 ? (x / w * 100) : 0,
nInsumos: B.length,
nLinhas: r.length
};
}
function o(r) {
var s = { A: { n: 0, valor: 0 }, B: { n: 0, valor: 0 }, C: { n: 0, valor: 0 } };
((r && r.insumos) || []).forEach(function (t) {
var u = s[t.classe]; if (!u) return;
u.n++; u.valor += t.custoTotal;
});
return s;
}
function p(r, s, t) {
var u = c(s).toLowerCase();
var v = c(t).toUpperCase();
return (r || []).filter(function (w) {
if (v && v !== "TODAS" && e(w.categoria) !== v) return false;
if (!u) return true;
return (w.descricao + " " + w.codigo).toLowerCase().indexOf(u) > -1;
});
}
var q = { consolidar: n, resumoABC: o, filtrar: p, resolvedor: k,
categoria: e, fonteDaLinha: j, _chave: g, _normFonte: f };
a.InsumosOrc = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
