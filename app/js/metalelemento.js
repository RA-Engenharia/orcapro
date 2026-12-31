/*RA:923b226fb4b1667e7842d02c19194a18:d9dd9b3fabe030eed002fac5cc5660c3*/
(function (a) {
"use strict";
function b(G, H) {
if (a[G]) return a[G];
if (typeof require === "function") { try { return require(H); } catch (I) {} }
return null;
}
function c(G) { return Array.isArray(G) ? G : []; }
function d(G) { return G == null ? G : JSON.parse(JSON.stringify(G)); }
function e(G) { return Math.round(G * 1000); }
var f = {
pilar: { pre: "PT", rot: "Pilar" }, tesoura: { pre: "TS", rot: "Tesoura" }, vigaCob: { pre: "VC", rot: "Viga de cobertura" },
terca: { pre: "TR", rot: "Terça" }, escora: { pre: "ES", rot: "Escora" }, contravento: { pre: "CV", rot: "Contravento" },
corrente: { pre: "CR", rot: "Corrente" }, tapamento: { pre: "CT", rot: "Coluna de tapamento" }, rolamento: { pre: "VR", rot: "Viga de rolamento" },
maoFrancesa: { pre: "MF", rot: "Mão-francesa" }, secMez: { pre: "VS", rot: "Viga secundária do mezanino" }, pilarMez: { pre: "PM", rot: "Pilar do mezanino" },
vigaMez: { pre: "VM", rot: "Viga do mezanino" }, outro: { pre: "EL", rot: "Elemento" }
};
var g = { pilar: 1, banzoColuna: 1, travejamento: 1, console: 1, pilarInterno: 1 };
var h = { pilarMez: 1, vigaMez: 1 };
var i = { banzoSup: 1, banzoInf: 1, diagonal: 1, montante: 1 };
var j = { cat: 1, aco: 1, giro: 1 };
function k(G) { return f[G] || f.outro; }
function l(G, H, I, J) {
if (h[G]) return null;
if (g[G]) {
var K;
if (J.porFila && c(J.colX).length) { var L = 0, M = Infinity; J.colX.forEach(function (N, O) { var P = Math.abs(N - I); if (P < M) { M = P; L = O; } }); K = "F" + L; }
else K = I < J.vao / 2 ? "L" : "R";
return { el: "k" + H + ":col:" + K, cat: "pilar" };
}
return { el: "k" + H + ":cob", cat: "cob" };
}
function m(G, H, I) {
I = I || {};
var J = {}, K = [];
c(G).forEach(function (N) {
if (!N.elem) N.elem = { el: "b:" + N.id, cat: f[N.grupo] ? N.grupo : "outro" };
var O = J[N.elem.el]; if (!O) { O = J[N.elem.el] = { el: N.elem.el, cat: N.elem.cat, barras: [] }; K.push(N.elem.el); }
O.barras.push(N);
});
var L = {}, M = {};
K.forEach(function (N) {
var O = J[N];
if (O.cat === "cob") O.cat = O.barras.some(function (Z) { return i[Z.grupo]; }) ? "tesoura" : "vigaCob";
var P = []; O.barras.forEach(function (Z) { if (H[Z.a]) P.push(H[Z.a]); if (H[Z.b]) P.push(H[Z.b]); });
var Q = [Infinity, Infinity, Infinity], R = [-Infinity, -Infinity, -Infinity];
P.forEach(function (Z) { for (var _ = 0; _ < 3; _++) { Q[_] = Math.min(Q[_], Z[_]); R[_] = Math.max(R[_], Z[_]); } });
var S = 1, T = Q[0];
if (O.cat === "pilar" && I.xc != null && (Q[0] + R[0]) / 2 > I.xc) { S = -1; T = R[0]; }
var U = function (Z) { return [e((Z[0] - T) * S), e(Z[1] - Q[1]), e(Z[2] - Q[2])].join(","); };
var V = [];
O.barras.forEach(function (Z) {
var _ = H[Z.a], $ = H[Z.b]; if (!_ || !$) { Z.elem.slot = Z.id; return; }
var aa = U(_), ba = U($), ca = aa < ba ? aa + "|" + ba : ba + "|" + aa;
Z.elem.slot = (Z.grupo || "") + "@" + ca;
V.push(Z.elem.slot + "=" + (Z.cat || JSON.stringify(Z.perfil || null)));
});
V.sort();
var W = O.cat + "#" + V.join(";");
var X = L[W];
if (!X) { var Y = k(O.cat).pre; M[Y] = (M[Y] || 0) + 1; X = L[W] = Y + "-" + M[Y]; }
O.barras.forEach(function (Z) { Z.elem.cat = O.cat; Z.elem.rot = k(O.cat).rot; Z.elem.tipo = X; Z.elem.tipoBase = X; });
});
return { elementos: K.length, tipos: Object.keys(L).length };
}
function n(G, H) {
if (!G || !G.elem || !H) return null;
var I = (H.tipos && H.tipos[G.elem.el]) || G.elem.tipo, J = null;
c(H.mud).forEach(function (K) { if (K && K.tipo === I && K.slot === G.elem.slot && j[K.campo]) { J = J || {}; J[K.campo] = K.valor; } });
return { tipo: I, mud: J };
}
function o(G) { var H = String(G == null ? "" : G); return /^edit:/.test(H) ? H.slice(5) : H; }
function p(G) { var H = {}; c(G).forEach(function (I) { if (I && I.id != null) H[String(I.id)] = I; }); return H; }
function q(G) { return G && G.elemMetal && G.portico ? String(G.portico) + "|" + G.elemMetal.el : null; }
function r(G, H) {
var I = c(G), J = p(I), K = J[o(H)], L = q(K); if (!L) return null;
var M = I.filter(function (O) { return q(O) === L; }).map(function (O) { return String(O.id); });
var N = K.elemMetal;
return { chave: L, portico: String(K.portico), el: N.el, cat: N.cat, rot: N.rot || k(N.cat).rot, tipo: N.tipo, pecas: M, n: M.length };
}
function s(G, H, I) {
var J = {}, K = [];
c(G).forEach(function (L) {
if (!L || !L.elemMetal || String(L.portico) !== String(H) || L.elemMetal.anexo || L.elemMetal.tipo !== I) return;
var M = q(L); if (!J[M]) { J[M] = { chave: M, el: L.elemMetal.el, pecas: [] }; K.push(M); }
J[M].pecas.push(String(L.id));
});
return K.map(function (L) { return J[L]; });
}
function t(G, H, I) {
var J = r(G, H); if (!J || J.n < 2) return { uids: [H], st: J ? { chave: J.chave, peca: H, dentro: true } : null };
if (I && I.dentro && I.chave === J.chave) return { uids: [H], st: { chave: J.chave, peca: H, dentro: true } };
return { uids: J.pecas.map(function (K) { return "edit:" + K; }), st: { chave: J.chave, peca: H, dentro: false } };
}
function u(G, H) { var I = G[o(H)]; return I && I.metal ? (I.metal.papel || "peça") : "peça"; }
function v(G, H, I) {
if (!H || !H.chave) return null;
var J = c(G), K = p(J), L = J.filter(function (P) { return q(P) === H.chave; }).map(function (P) { return "edit:" + P.id; });
if (!L.length) return null;
var M = d(H), N = r(J, L[0]);
if (I) { M.dentro = false; return { uids: L, st: M, texto: N.rot + " " + N.tipo + " inteiro (" + L.length + " peças). Tab entra na peça." }; }
if (!H.dentro) { M.dentro = true; if (L.indexOf(M.peca) < 0) M.peca = L[0]; }
else { var O = L.indexOf(H.peca); M.peca = L[(O + 1 + L.length) % L.length]; }
return { uids: [M.peca], st: M, texto: "Peça do " + N.rot.toLowerCase() + " " + N.tipo + ": " + u(K, M.peca) + " (" + (L.indexOf(M.peca) + 1) + " de " + L.length + "). Tab passa para a próxima; Shift+Tab ou Esc volta ao elemento." };
}
function w(G, H) {
var I = c(G), J = p(I)[o(H)]; if (!J || !J.elemMetal || J.elemMetal.anexo) return [];
var K = J.elemMetal, L = q(J);
return I.filter(function (M) { return M !== J && M.elemMetal && !M.elemMetal.anexo && String(M.portico) === String(J.portico) && M.elemMetal.tipo === K.tipo && M.elemMetal.slot === K.slot && q(M) !== L; })
.map(function (M) { return String(M.id); });
}
function x(G, H) { return c(G).filter(function (I) { return I && I.porticoInfo && String(I.portico) === String(H); })[0] || null; }
function y(G, H, I, J, K) {
var L = c(G), M = p(L), N = M[o(H)];
if (!N || !N.elemMetal || typeof J !== "function") return { ops: [], ids: [], erros: [] };
var O = Object.keys(I || {}).filter(function (X) { return j[X]; });
var P = N.elemMetal.anexo ? [] : w(L, H), Q = [], R = [String(N.id)], S = [];
var T = {}; O.forEach(function (X) { T[X] = I[X]; });
var U = J(N, I); if (!U || U.erro) return { ops: [], ids: [], erros: [U ? U.erro : "falhou"] };
Q.push({ op: "metalAjustar", id: String(N.id), caixa: U.caixa });
if (O.length) P.forEach(function (X) {
var Y = J(M[X], T); if (!Y || Y.erro) { S.push(X + ": " + (Y ? Y.erro : "falhou")); return; }
Q.push({ op: "metalAjustar", id: X, caixa: Y.caixa }); R.push(X);
});
var V = null;
if (O.length && !N.elemMetal.anexo) {
var W = {}; O.forEach(function (X) { W[X] = X === "cat" ? (N.metal && N.metal.perfil && N.metal.perfil.cat) || null : X === "aco" ? (N.metal && N.metal.aco) || null : null; });
V = { em: K || new Date().toISOString(), acao: "editar-tipo", tipo: N.elemMetal.tipo, slot: N.elemMetal.slot, campos: T, de: W, n: R.length };
Q.push({ op: "metalElemento", ids: R.slice(), mud: T, portico: String(N.portico), log: V });
}
return { ops: Q, ids: R, erros: S, log: V, tipo: N.elemMetal.tipo };
}
function z(G, H, I) {
var J = String(I || "EL-1").split("-")[0], K = 0;
c(G).forEach(function (L) {
if (!L || !L.elemMetal || String(L.portico) !== String(H)) return;
[L.elemMetal.tipo, L.elemMetal.tipoBase].forEach(function (M) { var N = /^([A-Z]+)-(\d+)$/.exec(String(M || "")); if (N && N[1] === J) K = Math.max(K, +N[2]); });
});
return J + "-" + (K + 1);
}
function A(G, H, I) {
var J = c(G), K = r(J, H); if (!K) return { ok: false, motivo: "Esta peça não faz parte de um elemento do pórtico." };
var L = s(J, K.portico, K.tipo).length;
if (L < 2) return { ok: false, motivo: K.rot + " " + K.tipo + " já é o único do tipo." };
var M = z(J, K.portico, K.tipo);
var N = { em: I || new Date().toISOString(), acao: "separar", tipo: K.tipo, para: M, el: K.el, n: K.n };
return { ok: true, tipo: M, de: K.tipo, op: { op: "metalElemento", ids: K.pecas.slice(), tipo: M, portico: K.portico, log: N } };
}
function B(G, H) {
var I = c(G), J = r(I, H); if (!J) return null;
var K = s(I, J.portico, J.tipo).length;
return { tipo: J.tipo, rot: J.rot, n: K, el: J.el, pecas: J.n, texto: "Editando tipo " + J.tipo + " (" + K + (K === 1 ? " elemento" : " iguais") + ")", proximo: K > 1 ? z(I, J.portico, J.tipo) : null };
}
function C(G, H) {
var I = c(G), J = {}, K = [], L = {};
I.forEach(function (N) {
if (!N || !N.elemMetal || String(N.portico) !== String(H) || N.elemMetal.anexo) return;
var O = N.elemMetal;
if (O.tipo && O.tipoBase && O.tipo !== O.tipoBase) J[O.el] = O.tipo;
if (O.mud) Object.keys(O.mud).forEach(function (P) { var Q = O.tipo + "|" + O.slot + "|" + P; if (L[Q]) return; L[Q] = 1; K.push({ tipo: O.tipo, slot: O.slot, campo: P, valor: O.mud[P] }); });
});
var M = x(I, H);
return { tipos: J, mud: K, log: M && M.porticoInfo && c(M.porticoInfo.elemLog).slice() };
}
var D = {
nome: "metalElemento",
valida: function (G) {
if (!G || G.op !== "metalElemento") return undefined;
if (!Array.isArray(G.ids) || !G.ids.length) return false;
if (G.tipo != null && !/^[A-Z]{1,3}-\d{1,4}$/.test(String(G.tipo))) return false;
if (G.mud != null && (typeof G.mud !== "object" || Object.keys(G.mud).some(function (H) { return !j[H]; }))) return false;
return G.tipo != null || G.mud != null;
},
aplicar: function (G, H) {
if (!G || G.op !== "metalElemento" || !H) return false;
var I = 0;
G.ids.forEach(function (L) {
var M = H.caixas[String(L)]; if (!M || !M.elemMetal) return;
var N = d(M.elemMetal);
if (G.tipo != null) N.tipo = String(G.tipo);
if (G.mud) { N.mud = N.mud || {}; Object.keys(G.mud).forEach(function (O) { N.mud[O] = G.mud[O]; }); }
M.elemMetal = N; I++;
});
if (I && G.log && G.portico != null) {
var J = null; Object.keys(H.caixas).forEach(function (L) { var M = H.caixas[L]; if (!J && M && M.porticoInfo && String(M.portico) === String(G.portico)) J = M; });
if (J) { var K = d(J.porticoInfo); K.elemLog = c(K.elemLog).concat([d(G.log)]).slice(-300); J.porticoInfo = K; }
}
return I > 0;
}
};
var E = b("BimEdit", "./bimedit.js"); if (E && E.estender) E.estender(D);
var F = {
CAT: f, CAMPOS_TIPO: j, chaveQuadro: l, marcar: m, edicaoDaBarra: n,
idDe: o, chave: q, elemento: r, doTipo: s, expandir: t, tab: v, correspondentes: w,
propagar: y, separar: A, painel: B, edicoesDe: C, proximoTipo: z, extensao: D
};
a.MetalElemento = F;
if (typeof module !== "undefined" && module.exports) module.exports = F;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
