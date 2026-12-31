/*RA:049381d644b69525572de5b4b6e336f3:664722f16e37413e11d16fc1069a3619*/
(function (a) {
"use strict";
function b(A, B) {
if (a[A]) return a[A];
if (typeof require === "function") { try { return require(B); } catch (C) {} }
return null;
}
function c() { return b("BimVistaPlano", "./bimvistaplano.js"); }
function d(A) { return typeof A === "number" && isFinite(A); }
function e(A) { return Math.round(A * 1e6) / 1e6; }
function f(A) { return Array.isArray(A) ? A : []; }
function g(A, B) { var C = B == null ? 2 : B; return (Math.round(A * Math.pow(10, C)) / Math.pow(10, C)).toFixed(C).replace(".", ","); }
function h(A) { return (A > 0 ? "+" : A < 0 ? "−" : "") + g(Math.abs(A)); }
var i = 0.1;
var j = { parede: "parede", pilar: "pilar", laje: "laje", viga: "viga" };
var k = { topo: "topo", base: "base", nivel: "nível" };
function l(A) {
var B = c(); if (!B || !A) return null;
var C = B.quadro(A.corte || A.linha ? { tipo: "corte", corte: A.corte || A.linha, p6: A.p6 } : A);
return C && C.tipo === "corte" ? C : null;
}
function m(A) {
if (!A || !d(A.cy) || !d(A.altura) || !(A.altura > 0)) return null;
return { base: e(A.cy - A.altura / 2), topo: e(A.cy + A.altura / 2) };
}
function n(A, B) { var C = String(B); return f(A && A.caixas).filter(function (D) { return D && String(D.id) === C; })[0] || null; }
function o(A, B, C) {
C = C || {};
var D = l(B), E = c(), F = [];
if (!D || !E) return F;
f(A && A.caixas).forEach(function (G) {
if (!G || !j[G.tipo]) return;
if (C.visiveis && !C.visiveis[String(G.id)]) return;
var H = m(G); if (!H) return;
var I = E.projetarCaixa(G, D); if (!I || !E.naVista(I, D)) return;
var J = I.poli.map(function (N) { return N[0]; }), K = Math.min.apply(null, J), L = Math.max.apply(null, J);
var M = I.dmin <= 0 && I.dmax >= 0 ? 0 : (I.dmin > 0 ? I.dmin : -I.dmax);
F.push({ id: String(G.id), tipo: G.tipo, face: "topo", y: H.topo, u0: K, u1: L, prof: M });
F.push({ id: String(G.id), tipo: G.tipo, face: "base", y: H.base, u0: K, u1: L, prof: M });
});
f(C.niveis).forEach(function (G, H) {
if (!G || !d(+G.y)) return;
F.push({ id: "nivel:" + (G.id != null ? G.id : H), tipo: "nivel", face: "nivel", y: e(+G.y), u0: -Infinity, u1: Infinity, prof: 1e6, nome: G.nome || "" });
});
return F;
}
function p(A, B, C, D, E) {
E = E || {};
if (!d(B) || !d(C) || !(D > 0)) return null;
var F = null, G = Infinity, H = E.preferir != null ? String(E.preferir) : null, I = E.excluir != null ? String(E.excluir) : null;
f(A).forEach(function (J) {
if (!J || (E.soParede && J.tipo !== "parede") || (I && J.id === I)) return;
if (B < J.u0 - D || B > J.u1 + D) return;
var K = Math.abs(J.y - C); if (K > D) return;
var L = K - (H && J.id === H ? D * 0.5 : 0) + Math.min(J.prof || 0, 1e3) * 1e-6;
if (L < G) { G = L; F = J; }
});
return F;
}
function q(A) {
if (!A) return "";
if (A.tipo === "nivel") return "nível " + (A.nome || A.id.replace(/^nivel:/, "")) + " (" + g(A.y) + " m)";
var B = { parede: "da parede", pilar: "do pilar", laje: "da laje", viga: "da viga" };
return k[A.face] + " " + (B[A.tipo] || "da peça") + " (" + g(A.y) + " m)";
}
function r(A, B, C, D) {
var E = n(A, B);
if (!E) return { ok: false, erro: "Peça não encontrada no modelo (só a parede criada no OrçaPRO se ajusta)." };
if (E.tipo !== "parede") return { ok: false, erro: "Só a parede sobe ou desce o topo e a base por aqui: clique o topo ou a base de uma parede." };
if (C !== "topo" && C !== "base") return { ok: false, erro: "Clique o topo ou a base da parede." };
if (!d(D)) return { ok: false, erro: "Cota inválida." };
if (E.fixo) return { ok: false, erro: "Parede fixada: use Desafixar antes (a peça fixada não muda)." };
var F = m(E); if (!F) return { ok: false, erro: "A parede não tem altura válida." };
if (C === "topo" && (E.anexarTopo || E.anexarTelhado === "sim"))
return { ok: false, erro: "O topo desta parede está ANEXADO (à laje ou ao telhado): a altura dele vem do anexo. Desmarque \"Anexar topo\" nas Propriedades para alinhar o topo." };
var G = e(D - F[C]), H = e(F.topo - F.base), I = e(C === "topo" ? H + G : H - G);
if (Math.abs(G) < 1e-4) return { ok: false, nada: true, erro: (C === "topo" ? "O topo" : "A base") + " desta parede já está em " + g(D) + " m." };
if (Math.abs(G) > 200) return { ok: false, erro: "Deslocamento fora do limite (200 m)." };
if (!(I >= i - 1e-9))
return { ok: false, erro: "A parede ficaria com " + g(I) + " m de altura (mínimo " + g(i) + " m): a referência está " + (C === "topo" ? "abaixo da base" : "acima do topo") + " desta parede. Nada foi alterado." };
var J = [String(E.id)], K = C === "topo" ? [{ op: "elevar", ids: J, dy: G, so: "topo" }]
: [{ op: "elevar", ids: J, dy: G }, { op: "elevar", ids: J.slice(), dy: e(-G), so: "topo" }];
var L = C === "topo" ? { base: F.base, topo: e(F.topo + G), altura: I } : { base: e(F.base + G), topo: F.topo, altura: I };
var M = [];
if (C === "base") {
var N = f(A && A.familias).filter(function (R) { return R && R.host && String(R.host.id) === String(E.id); }).length;
if (N) M.push(N === 1 ? "A porta/janela desta parede acompanha a base (o peitoril conta da base)." : "As " + N + " portas/janelas desta parede acompanham a base (o peitoril conta da base).");
}
var O = (E.nivelBase != null || E.nivelId != null) && d(E.deslocBase), P = O && E.restricaoSuperior != null && E.restricaoSuperior !== "";
var Q = C === "topo" ? (P ? "Deslocamento superior " + h(G) + " m (a restrição superior continua no nível)" : (O ? "Altura não conectada " + g(I) + " m" : "altura " + g(I) + " m"))
: (O ? "Deslocamento da base " + h(G) + " m, altura " + g(I) + " m" : "base " + h(G) + " m, altura " + g(I) + " m");
return { ok: true, ops: K, dy: G, face: C, id: String(E.id), antes: { base: F.base, topo: F.topo, altura: H }, depois: L, avisos: M,
resumo: (C === "topo" ? "Topo" : "Base") + " da parede em " + g(C === "topo" ? L.topo : L.base) + " m (" + h(G) + ") · " + Q };
}
function s(A, B, C, D, E, F) {
F = F || {};
var G = n(A, B), H = m(G); if (!H || !d(D)) return null;
var I = F.tol > 0 ? F.tol : 0.05, J = F.passo > 0 ? F.passo : 0.01, K = String(B);
var L = null, M = Infinity;
f(E).forEach(function (P) {
if (!P || P.id === K) return;
var Q = Math.abs(P.y - D); if (Q <= I && Q < M) { M = Q; L = P; }
});
var N = L ? L.y : e(Math.round(D / J) * J), O = false;
if (C === "topo" && N < H.base + i) { N = e(H.base + i); L = null; O = true; }
if (C === "base" && N > H.topo - i) { N = e(H.topo - i); L = null; O = true; }
return { y: N, linha: L, limitado: O };
}
function t(A, B, C) {
var D = n(A, C), E = l(B), F = c();
if (!D || D.tipo !== "parede" || !E || !F) return [];
var G = m(D), H = F.projetarCaixa(D, E); if (!G || !H || !F.naVista(H, E)) return [];
var I = H.poli.map(function (K) { return K[0]; }), J = e((Math.min.apply(null, I) + Math.max.apply(null, I)) / 2);
return [{ k: "topo", u: J, y: G.topo, u0: Math.min.apply(null, I), u1: Math.max.apply(null, I) }, { k: "base", u: J, y: G.base, u0: Math.min.apply(null, I), u1: Math.max.apply(null, I) }];
}
function u(A) {
if (!A) return null;
if (Array.isArray(A.contorno) && A.contorno.length >= 3) {
var B = A.contorno.map(function (H) { return Array.isArray(H) ? { x: +H[0], z: +H[1] } : { x: +H.x, z: +H.z }; });
return B.every(function (H) { return d(H.x) && d(H.z); }) ? B : null;
}
if (!d(A.cx) || !d(A.cz) || !d(A.comprimento) || !d(A.espessura)) return null;
var C = d(A.rotY) ? A.rotY : 0, D = Math.cos(C), E = Math.sin(C), F = A.comprimento / 2, G = A.espessura / 2;
return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(function (H) {
var I = H[0] * F, J = H[1] * G;
return { x: e(A.cx + I * D + J * E), z: e(A.cz - I * E + J * D) };
});
}
function v(A, B) {
B = B || {};
var C = [];
f(A && A.caixas).forEach(function (D) {
if (!D || !j[D.tipo]) return;
if (B.visiveis && !B.visiveis[String(D.id)]) return;
var E = m(D), F = E && u(D); if (!F) return;
["topo", "base"].forEach(function (G) {
for (var H = 0; H < F.length; H++) {
var I = F[H], J = F[(H + 1) % F.length];
if (Math.abs(I.x - J.x) + Math.abs(I.z - J.z) < 1e-6) continue;
C.push({ id: String(D.id), tipo: D.tipo, face: G, y: E[G], a: I, b: J });
}
});
});
return C;
}
function w(A, B, C, D, E, F) {
F = F || {};
if (typeof B !== "function" || !d(C) || !d(D) || !(E > 0)) return null;
var G = F.preferir != null ? String(F.preferir) : null, H = F.excluir != null ? String(F.excluir) : null, I = null, J = Infinity;
var K = d(F.distHit) ? Math.max(0.1, F.distHit * 0.03) : 0;
f(A).forEach(function (L) {
if (!L || (F.soParede && L.tipo !== "parede") || (H && L.id === H)) return;
var M = B(L.a.x, L.y, L.a.z), N = B(L.b.x, L.y, L.b.z);
if (!M || !N || M.atras || N.atras || !d(M.x) || !d(N.x)) return;
var O = N.x - M.x, P = N.y - M.y, Q = O * O + P * P, R = Q > 1e-9 ? ((C - M.x) * O + (D - M.y) * P) / Q : 0;
R = Math.max(0, Math.min(1, R));
var S = M.x + O * R, T = M.y + P * R, U = Math.sqrt((C - S) * (C - S) + (D - T) * (D - T));
if (U > E) return;
var V = d(M.d) && d(N.d) ? M.d + (N.d - M.d) * R : 0;
if (d(F.distHit) && V > F.distHit + K) return;
var W = U - (G && L.id === G ? E * 0.5 : 0) + V * 1e-6;
if (W < J) { J = W; I = { linha: L, px: U, p: { x: e(L.a.x + (L.b.x - L.a.x) * R), y: L.y, z: e(L.a.z + (L.b.z - L.a.z) * R) } }; }
});
return I;
}
function x(A, B) {
var C = n(A, B); if (!C || C.tipo !== "parede" || !d(C.cx) || !d(C.cz)) return [];
var D = m(C); if (!D) return [];
return [{ k: "topo", p: { x: C.cx, y: D.topo, z: C.cz } }, { k: "base", p: { x: C.cx, y: D.base, z: C.cz } }];
}
function y(A, B, C) {
if (!A || !B || !C) return null;
var D = +B[0], E = +B[1], F = +B[2], G = +A[0] - C.x, H = +A[1], I = +A[2] - C.z;
var J = D * D + E * E + F * F; if (!(J > 0)) return null;
var K = J - E * E; if (K / J < 0.01) return null;
var L = D * G + E * H + F * I, M = (J * H - E * L) / K;
return d(M) ? e(M) : null;
}
var z = {
MIN_ALTURA: i, quadro: l, faixaV: m, linhas: o, pegar: p, rotulo: q, plano: r, arraste: s, alcas: t, br: g, sinal: h,
cantosPlanta: u, arestas3d: v, pegar3d: w, alcas3d: x, yNaVertical: y
};
a.BimCorteAlinhar = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
