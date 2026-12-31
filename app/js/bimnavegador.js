/*RA:4537bed6703293b1978f3b4b1970d5a0:610f21ed120ed9b41d611288cfcdecee*/
(function (a) {
"use strict";
var b = "orcapro:bim:navegador:org";
var c = {
tipo: "Todas (por tipo de vista)",
disciplina: "Disciplina › tipo de vista",
nivel: "Tipo de vista › nível"
};
var d = "orcapro:bim:navegador:filtro";
var e = { tudo: "Tudo", vistas: "Vistas", legendas: "Legendas", tabelas: "Tabelas", folhas: "Folhas", familias: "Famílias", grupos: "Grupos", vinculos: "Vínculos", modelo: "Modelo", publicar: "Publicar" };
var f = { legendas: "legendas", tabelas: "tabelas", familias: "fam", grupos: "grupos", vinculos: "mods" };
var g = { tudo: "pasta", vistas: "planta", legendas: "lista", tabelas: "tabela", folhas: "prancha", familias: "familia", grupos: "camadas", vinculos: "link", modelo: "cubo", publicar: "imprimir" };
var h = { vistas: "vistas", legendas: "vistas", tabelas: "vistas", folhas: "folhas", publicar: "publicar" };
function i(J) { return h[String(J || "")] || "modelo"; }
var j = "orcapro:bim:navegador:etapa";
var k = { todas: "Todas as etapas", estudo: "Estudo preliminar", legal: "Projeto legal", executivo: "Executivo" };
var l = { auto: "Automática (pelo tipo)", estudo: "Estudo preliminar", legal: "Projeto legal", executivo: "Executivo", todas: "Todas as etapas" };
var m = { estudo: 1, legal: 1, executivo: 1 };
function n(J) {
J = J || {};
if (J.etapa === "todas") return m;
if (J.etapa && m[J.etapa]) { var K = {}; K[J.etapa] = 1; return K; }
if (J.modeloId === "ra-planta-cobertura") return { legal: 1, executivo: 1 };
if (J.tipo === "planta" && !J.kit) return m;
if (J.tipo === "corte" || (J.tipo === "elevacao" && !J.interior)) return { legal: 1, executivo: 1 };
return { executivo: 1 };
}
function o(J) { return Array.isArray(J) ? J : []; }
function p(J, K) {
for (var L = 0; L < J.length; L++) {
var M = J[L]; if (!M) continue;
if (M.id === K) return M;
if (M.filhos && M.filhos.length) { var N = p(M.filhos, K); if (N) return N; }
}
return null;
}
function q(J, K) { for (var L = 0; L < J.length; L++) if (J[L] && J[L].id === K) return L; return -1; }
var r = "orcapro:bim:navegador:arvore:", s = 1500;
function t(J) { return J === "d3:atual" ? "3d" : /^d3:/.test(J) ? "pv:" + J.slice(3) : J; }
function u(J) {
var K = String((J && J.id) || ""), L;
if (J && J.vistaRef) return { aba: t(String(J.vistaRef)), papel: String(J.vistaRef), tipo: "quadro" };
if (K === "3d") return { aba: "3d", papel: "d3:atual", tipo: "vista" };
if ((L = /^d2:(d2[a-z]-.+)$/.exec(K))) return { aba: L[1], papel: L[1], tipo: "vista" };
if ((L = /^vx:(.+)$/.exec(K))) return { aba: L[1], papel: "", tipo: "vista" };
if ((L = /^v3s:(.+)$/.exec(K))) return { aba: "pv:" + L[1], papel: "d3:" + L[1], tipo: "vista" };
if ((L = /^pv:(.+)$/.exec(K)) && L[1] !== "vazio") return { aba: "pv:" + L[1], papel: "d3:" + L[1], tipo: "ponto" };
if ((L = /^fl:(fl-.+--.+)$/.exec(K))) return { aba: L[1], papel: "", tipo: "folha" };
if ((L = /^p5t:(.+)$/.exec(K)) && !J.nova) return { aba: "d2t-" + L[1], papel: "", tipo: "tabela" };
return null;
}
function v(J, K) { o(J).forEach(function (L) { if (!L) return; K(L); if (L.filhos) v(L.filhos, K); }); }
function w(J) {
var K = {};
v(J, function (L) { if (!L.vistaRef || !L.folha) return; var M = K[L.vistaRef] || (K[L.vistaRef] = []); if (!M.some(function (N) { return N.id === L.folha.id; })) M.push(L.folha); });
return K;
}
function x(J, K) {
var L = u(J); if (!L) return null;
K = K || {};
var M = L.papel ? o((K.folhas || {})[L.papel]) : [], N = !!(K.abertas || {})[L.aba];
return { est: N ? "aberta" : L.tipo === "quadro" || M.length ? "folha" : L.tipo === "vista" ? "fora" : "",
ativa: N && K.ativa === L.aba, aba: L.aba, folhas: M, tipo: L.tipo };
}
function y(J, K, L) {
var M = x(J, K); if (!M || M.tipo === "quadro") return false;
if (L === "aberta") return M.est === "aberta";
return M.tipo === "vista" && (L === "folha" ? M.folhas.length > 0 : !M.folhas.length);
}
function z(J, K) {
var L = {}, M = { aberta: 0, folha: 0, fora: 0 };
v(J, function (N) {
var O = u(N); if (!O || O.tipo === "quadro") return;
["aberta", "folha", "fora"].forEach(function (P) { var Q = P === "aberta" ? "a:" + O.aba : "p:" + (O.papel || O.aba); if (L[P + Q] || !y(N, K, P)) return; L[P + Q] = 1; M[P]++; });
});
return M;
}
function A(J) { J = String(J == null ? "" : J).toLowerCase(); try { J = J.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); } catch (K) { } return J.trim(); }
function B(J) {
var K = { a: {}, o: {} };
if (!J || typeof J !== "object") return K;
Object.keys(J.a || {}).slice(-s).forEach(function (L) { K.a[L] = J.a[L] ? 1 : 0; });
Object.keys(J.o || {}).slice(-s).forEach(function (L) { if (J.o[L]) K.o[L] = 1; });
return K;
}
function C(J) { var K = null; try { K = JSON.parse(a.localStorage.getItem(r + (J || "geral")) || "null"); } catch (L) { K = null; } return B(K); }
function D(J, K) { try { a.localStorage.setItem(r + (J || "geral"), JSON.stringify(B(K))); return true; } catch (L) { return false; } }
function E(J, K, L) { delete J[K]; J[K] = L; }
function F(J, K, L) { return K && L && L !== "tudo" ? L + "|" + J.id : String(J.id); }
function G(J, K, L) { var M = J.a[L == null ? K.id : L]; return M == null ? K.aberto !== false : !!M; }
function H(J, K) {
K = K || {};
var L = K.estado || { a: {}, o: {} }, M = K.ctx || {}, N = A(K.texto), O = K.sit || "";
function P(R, S, T) {
var U = [], V = 0, W = false;
o(R).forEach(function (X) {
if (!X) return;
var Y = !!L.o[X.id]; if (Y) V++;
if (Y && !K.verOcultas && !N) return;
var Z = !N || A(X.rotulo).indexOf(N) >= 0, _ = Z && (!O || y(X, M, O)), $ = o(X.filhos).length > 0;
var aa = $ ? P(X.filhos, false, T || (!!N && !O && Z)) : { itens: [], ocultas: 0, achou: false };
if ((N || O) && !_ && !T && !aa.achou) return;
if (_ || aa.achou) W = true;
U.push({ no: X, tem: $, oculto: Y, filhos: aa.itens, ocultas: aa.ocultas, chave: F(X, S, K.filtro),
aberto: $ && ((N || O) && aa.achou ? true : G(L, X, F(X, S, K.filtro))) });
});
return { itens: U, ocultas: V, achou: W && !!(N || O) };
}
var Q = P(J, true, false);
return { itens: Q.itens, ocultas: Q.ocultas };
}
var I = {
ORGANIZACOES: c,
chaves: u, folhasDe: w, situacao: x, contar: z, plano: H, andar: v,
estadoArvore: C,
definirAberto: function (J, K, L) { var M = C(J); E(M.a, String(K), L ? 1 : 0); return D(J, M); },
definirTodos: function (J, K, L, M) {
var N = C(J), O = 0;
o(K).forEach(function (P) { if (P && o(P.filhos).length) { E(N.a, F(P, true, M), L ? 1 : 0); O++; } v(P && P.filhos, function (Q) { if (o(Q.filhos).length) { E(N.a, String(Q.id), L ? 1 : 0); O++; } }); });
D(J, N); return O;
},
ocultar: function (J, K, L) { var M = C(J); if (L) E(M.o, String(K), 1); else delete M.o[String(K)]; return D(J, M); },
_ramos: [],
registrar: function (J) {
if (!J || !J.id || typeof J.montar !== "function") return false;
var K = J.dentro || "";
this._ramos = this._ramos.filter(function (L) { return !(L.id === J.id && (L.dentro || "") === K); });
this._ramos.push({ id: String(J.id), dentro: K, depois: J.depois || "", antes: J.antes || "", montar: J.montar });
return true;
},
remover: function (J, K) {
var L = this._ramos.length, M = K || "";
this._ramos = this._ramos.filter(function (N) { return !(N.id === J && (N.dentro || "") === M); });
return this._ramos.length !== L;
},
ramos: function () { return this._ramos.map(function (J) { return { id: J.id, dentro: J.dentro, depois: J.depois, antes: J.antes }; }); },
aplicar: function (J, K) {
var L = o(J).slice();
this._ramos.forEach(function (M) {
var N = null;
try { N = M.montar(K || {}); } catch (S) { N = null; }
if (!N || !N.id) return;
var O = L;
if (M.dentro) {
var P = p(L, M.dentro);
if (!P) return;
P.filhos = o(P.filhos).slice();
O = P.filhos;
}
var Q = q(O, N.id);
if (Q >= 0) { O[Q] = N; return; }
var R = M.depois ? q(O, M.depois) : -1;
if (R >= 0) { O.splice(R + 1, 0, N); return; }
R = M.antes ? q(O, M.antes) : -1;
if (R >= 0) { O.splice(R, 0, N); return; }
O.push(N);
});
return L;
},
organizacao: function () {
var J = null;
try { J = a.localStorage ? a.localStorage.getItem(b) : null; } catch (K) { J = null; }
return c[J] ? J : "tipo";
},
definirOrganizacao: function (J) {
if (!c[J]) return false;
try { if (a.localStorage) a.localStorage.setItem(b, J); } catch (K) { return false; }
return true;
},
acharNo: function (J, K) { return p(o(J), K); },
FILTROS: e, ICONES_FILTRO: g,
ETAPAS: k, ETAPAS_VISTA: l,
etapasDe: n,
filtrarEtapa: function (J, K) { if (!k[K] || K === "todas") return o(J).slice(); return o(J).filter(function (L) { return !!n(L)[K]; }); },
etapa: function () {
var J = null;
try { J = a.localStorage ? a.localStorage.getItem(j) : null; } catch (K) { J = null; }
return k[J] ? J : "todas";
},
definirEtapa: function (J) {
if (!k[J]) return false;
try { if (a.localStorage) a.localStorage.setItem(j, J); } catch (K) { return false; }
return true;
},
categoria: i,
filtrar: function (J, K) {
var L = o(J);
if (!e[K] || K === "tudo") return L.slice();
return L.filter(function (M) { return M && (f[K] ? M.id === f[K] : i(M.id) === K); }).map(function (M) {
var N = {}; for (var O in M) if (Object.prototype.hasOwnProperty.call(M, O)) N[O] = M[O];
N.aberto = true; return N;
});
},
filtro: function () {
var J = null;
try { J = a.localStorage ? a.localStorage.getItem(d) : null; } catch (K) { J = null; }
return e[J] ? J : "tudo";
},
definirFiltro: function (J) {
if (!e[J]) return false;
try { if (a.localStorage) a.localStorage.setItem(d, J); } catch (K) { return false; }
return true;
}
};
I.registrar({ id: "publicar", montar: function () {
return { id: "publicar", rotulo: "Publicar", icone: "imprimir", aberto: false, filhos: [
{ id: "pub:pdf", rotulo: "PDF em lote (folhas)", icone: "imprimir", acao: "pdf-lote" },
{ id: "pub:cad", rotulo: "CAD único (conjunto de folhas aberto)", icone: "exportar", acao: "exportar-cad" },
{ id: "pub:dwg", rotulo: "DWG (conjunto de folhas aberto)", icone: "exportar", acao: "exportar-dwg" },
{ id: "pub:ifc", rotulo: "IFC do modelado", icone: "exportar", acao: "exportar-ifc" }
] };
} });
a.BimNavegador = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
