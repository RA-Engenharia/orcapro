/*RA:9da4926693c122d9715bc943c9ffad92:b60b399e8a32ad594dc34e04c153e441*/
(function (a) {
"use strict";
var b = 0.005;
var c = 0.00005;
function d(C) {
if (typeof C === "number") return isFinite(C) ? C : 0;
if (C == null) return 0;
var D = String(C).trim();
if (!D) return 0;
D = D.replace(/[^0-9.,\-]/g, "");
if (!D) return 0;
var E = D.indexOf(",") > -1, F = D.indexOf(".") > -1;
if (E && F) {
if (D.lastIndexOf(",") > D.lastIndexOf(".")) D = D.replace(/\./g, "").replace(",", ".");
else D = D.replace(/,/g, "");
} else if (E) {
D = (D.match(/,/g) || []).length > 1 ? D.replace(/,/g, "") : D.replace(",", ".");
} else if (F && (D.match(/\./g) || []).length > 1) {
if (/^-?\d{1,3}(\.\d{3})+$/.test(D)) D = D.replace(/\./g, "");
else { var G = D.lastIndexOf("."); D = D.slice(0, G).replace(/\./g, "") + "." + D.slice(G + 1); }
} else if (F && /^-?\d{1,3}(\.\d{3})+$/.test(D) && !/^-?0\./.test(D)) {
D = D.replace(/\./g, "");
}
var H = parseFloat(D);
return isFinite(H) ? H : 0;
}
function e(C) { return C == null ? "" : String(C); }
function f(C) { return e(C).indexOf("coef:") === 0; }
function g(C) { return f(C) ? c : b; }
function h(C, D, E) { return Math.abs(d(C) - d(D)) < g(E); }
function i(C) {
if (!C || typeof C !== "object") return false;
return !!e(C.codigo).trim();
}
function j(C, D) {
if (!C || typeof C !== "object") return null;
if (!C.ajustes && D) C.ajustes = {};
return C.ajustes || null;
}
function k(C, D, E, F, G) {
if (!C || !D) return null;
if (!i(C)) return null;
var H = G || {};
var I = j(C, true);
var J = I[D];
var K = J ? d(J.base)
: (H.valorBase != null ? d(H.valorBase) : d(E));
if (h(F, K, D)) {
if (J) delete I[D];
if (!Object.keys(I).length) delete C.ajustes;
return null;
}
if (!J) {
J = I[D] = {
base: K,
de: d(E),
fonte: e(H.fonte || C.fonte || C.origem || ""),
competencia: e(H.competencia || ""),
uf: e(H.uf || ""),
baseMudou: null,
criadoEm: e(H.em || l())
};
}
J.em = e(H.em || l());
if (H.por != null) J.por = e(H.por);
if (H.motivo != null) J.motivo = e(H.motivo);
return J;
}
function l() {
try { return new Date().toISOString(); } catch (C) { return ""; }
}
function m(C, D, E, F) {
var G = j(C, false);
if (!G || !G[D]) return null;
var H = G[D], I = d(H.base), J = d(E);
if (h(I, J, D)) return H;
H.baseMudou = { de: I, para: J, em: e((F || {}).em || l()) };
H.base = J;
if ((F || {}).competencia) H.competencia = e(F.competencia);
return H;
}
function n(C, D) {
var E = j(C, false);
return !!(E && E[D]);
}
function o(C, D, E) {
var F = j(C, false);
var G = F && F[D];
if (!G) return null;
var H = d(G.base), I = d(E), J = I - H;
var K = f(D);
var L = Math.abs(H) < g(D);
var M = L ? null : (J / H) * 100;
return {
campo: D,
coeficiente: K,
base: H,
atual: I,
dif: J,
pct: M,
semBase: L,
sentido: J > 0 ? "aumento" : (J < 0 ? "reducao" : "igual"),
de: d(G.de),
em: e(G.em),
por: e(G.por),
motivo: e(G.motivo),
fonte: e(G.fonte),
competencia: e(G.competencia),
uf: e(G.uf),
baseMudou: G.baseMudou || null
};
}
function p(C, D) {
var E = j(C, false);
var F = E && E[D];
if (!F) return null;
var G = d(F.base);
delete E[D];
if (!Object.keys(E).length) delete C.ajustes;
return G;
}
function q(C) {
var D = j(C, false);
if (!D) return [];
var E = Object.keys(D).map(function (F) { return { campo: F, base: d(D[F].base) }; });
delete C.ajustes;
return E;
}
function r(C) {
var D = j(C, false);
return D ? Object.keys(D) : [];
}
function s(C, D) {
if (!C) return 0;
if (!f(D)) return d(C[D]);
var E = e(D).slice(5);
var F = C.coeficientes || {};
return d(F[E]);
}
function t(C) {
return r(C).map(function (D) { return o(C, D, s(C, D)); })
.filter(function (D) { return !!D; });
}
function u(C) {
var D = [], E = 0, F = 0, G = 0, H = 0, I = 0, J = 0;
var K = (C && Array.isArray(C.etapas)) ? C.etapas : [];
K.forEach(function (L) {
if (!L || !Array.isArray(L.itens)) return;
L.itens.forEach(function (M) {
var N = t(M);
if (!N.length) return;
var O = d(M.quantidade);
var P = null;
N.forEach(function (Q) {
if (Q.coeficiente) { H++; return; }
if (Q.campo === "custoUnitario") P = Q;
});
if (P) {
E += P.dif * O;
F += P.base * O;
G += P.atual * O;
if (P.dif > 0) I++; else if (P.dif < 0) J++;
}
D.push({
etapaId: L.id, etapaNome: e(L.nome), itemId: M.id,
codigo: e(M.codigo), descricao: e(M.descricao),
unidade: e(M.unidade), quantidade: O,
deltas: N, preco: P,
impacto: P ? P.dif * O : 0
});
});
});
D.sort(function (L, M) { return Math.abs(M.impacto) - Math.abs(L.impacto); });
return {
n: D.length, itens: D,
nCoeficientes: H, acimaDaBase: I, abaixoDaBase: J,
impacto: E,
totalBase: F, totalAtual: G,
pct: Math.abs(F) < b ? null : (E / F) * 100
};
}
function v(C, D, E) {
var F = d(C), G = E || {};
(D || []).forEach(function (H) {
if (!H) return;
var I = e(H.codigo);
if (!(I in G)) return;
var J = d(G[I]), K = d(H.coeficiente);
F += (J - K) * d(H.custoUnitario);
});
return Math.round(F * 100) / 100;
}
function w(C) {
if (C == null) return "";
var D = Math.abs(C) >= 100 ? C.toFixed(0) : C.toFixed(1);
return (C > 0 ? "+" : "") + D.replace(".", ",") + "%";
}
function x(C) {
if (!C) return "";
if (C.semBase) return "novo";
return w(C.pct);
}
function y(C) {
if (C === "custoUnitario") return "Custo unitário";
if (C === "quantidade") return "Quantidade";
if (f(C)) return "Coeficiente de " + e(C).slice(5);
return e(C);
}
function z(C) {
if (!C) return "";
if (C.semBase) return "Sem preço na base — valor informado por você.";
var D = C.coeficiente ? 4 : 2;
var E = C.dif > 0 ? "acima" : "abaixo";
return "Você alterou de " + A(C.base, D) + " para " + A(C.atual, D) +
" — " + w(Math.abs(C.pct)).replace("+", "") + " " + E + " da base" +
(C.fonte ? " (" + C.fonte + (C.competencia ? " " + C.competencia : "") + ")" : "") + ".";
}
function A(C, D) {
var E = d(C), F = D == null ? 2 : D;
var G = E.toFixed(F);
var H = G.split(".");
H[0] = H[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return H.join(",");
}
var B = {
TOL_VALOR: b, TOL_COEF: c,
temBase: i, registrar: k, moverBase: m,
tem: n, delta: o, doItem: t, campos: r, valorAtual: s,
restaurar: p, restaurarTudo: q,
resumo: u, precoComCoeficientes: v,
selo: x, frase: z, rotulo: y, fmtPct: w, fmtN: A,
_num: d
};
a.Ajustes = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
