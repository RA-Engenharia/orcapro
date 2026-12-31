/*RA:d2584433a21b7f1e19e8a959fbf958c9:2811da9d2887e6f6263fd629bd14f3bf*/
(function (a) {
"use strict";
function b(z) { return Array.isArray(z) ? z : []; }
function c(z) { return z == null ? "" : String(z); }
function d(z, A) { var B = Number(z); return z != null && z !== "" && isFinite(B) ? B : A; }
function e(z) { return Math.round(z * 100) / 100; }
function f(z) { return JSON.parse(JSON.stringify(z)); }
var g = 1e-6, h = 15, i = 2, j = 100;
var k = { A0: [1189, 841], A1: [841, 594], A2: [594, 420], A3: [420, 297], A4: [297, 210] };
var l = ["A0", "A1", "A2", "A3", "A4"];
function m(z) { return !!k[c(z).toUpperCase()]; }
function n(z, A) {
var B = m(z) ? c(z).toUpperCase() : "A1", C = k[B], D = A === "retrato";
var E = D ? C[1] : C[0], F = D ? C[0] : C[1], G = { A0: 1, A1: 1, A2: 1, A3: 0.75, A4: 0.6 }[B], H = 180 * G, I = 115 * G;
var J = D ? { w: e(E - 20 - 10 - 6), h: e(F - 20 - I - 6) } : { w: e(E - 20 - 10 - H - 6), h: e(F - 20 - 6) };
return { w: J.w, h: J.h, carimbo: null };
}
function o(z) { return { x: z.x, y: z.y, w: z.w, h: z.h }; }
function p(z, A, B) { B = B || 0; return z.x < A.x + A.w + B - g && z.x + z.w > A.x - B + g && z.y < A.y + A.h + B - g && z.y + z.h > A.y - B + g; }
function q(z, A, B) { return z.x >= B - g && z.y >= B - g && z.x + z.w <= A.w - B + g && z.y + z.h <= A.h - B + g; }
function r(z) {
var A = f(z || {}), B = 0;
A.versao = 1;
A.folhas = b(A.folhas).map(function (C) {
var D = { id: c(C.id) || ("folha-" + (++B)), titulo: c(C.titulo), formato: m(C.formato) ? c(C.formato).toUpperCase() : "A1", orientacao: C.orientacao === "retrato" ? "retrato" : "paisagem", blocos: [] };
D.blocos = b(C.blocos).map(function (E) {
return { id: c(E.id), desenho: c(E.desenho != null ? E.desenho : (E.titulo != null ? E.titulo : E.id)), x: d(E.x, 0), y: d(E.y, 0), w: Math.max(0, d(E.w, 0)), h: Math.max(0, d(E.h, 0)), escala: c(E.escala), fixo: !!E.fixo };
});
return D;
});
return A;
}
function s(z, A) { for (var B = 0; B < z.folhas.length; B++) if (z.folhas[B].id === A) return B; return -1; }
function t(z, A) { for (var B = 0; B < z.folhas.length; B++) for (var C = 0; C < z.folhas[B].blocos.length; C++) if (z.folhas[B].blocos[C].id === A) return { fi: B, bi: C, f: z.folhas[B], b: z.folhas[B].blocos[C] }; return null; }
function u(z, A, B) {
var C = B || {}, D = C.margem != null ? C.margem : i, E = C.gap != null ? C.gap : h, F = { ok: true, erros: [], avisos: [], porBloco: {}, porFolha: {} };
function G(J, K) { (F.porBloco[J] = F.porBloco[J] || []).push(K); }
function H(J, K) { (F.porFolha[J] = F.porFolha[J] || []).push(K); }
function I(J, K, L, M) { F.erros.push({ tipo: J, folha: K.id, blocos: L, msg: M }); L.forEach(function (N) { G(N, M); }); H(K.id, M); }
z.folhas.forEach(function (J, K) {
var L = A(J.formato, J.orientacao), M = "folha " + (K + 1) + " (" + J.formato + ")", N = J.blocos.map(o);
J.blocos.forEach(function (O, P) {
if (!q(N[P], L, D)) I("fora", J, [O.id], 'O bloco "' + O.desenho + '" está fora da área útil da ' + M + " (" + e(L.w) + " x " + e(L.h) + " mm): arraste para dentro ou use um formato maior.");
if (L.carimbo && p(N[P], L.carimbo, 0)) I("carimbo", J, [O.id], 'O bloco "' + O.desenho + '" invade o carimbo da ' + M + ".");
for (var Q = P + 1; Q < J.blocos.length; Q++) {
var R = J.blocos[Q];
if (p(N[P], N[Q], 0)) I("sobreposicao", J, [O.id, R.id], 'Os blocos "' + O.desenho + '" e "' + R.desenho + '" estão um em cima do outro na ' + M + ".");
else if (p(N[P], N[Q], E - 0.01)) { var S = 'Os blocos "' + O.desenho + '" e "' + R.desenho + '" ficaram a menos de ' + E + " mm um do outro na " + M + "."; F.avisos.push({ tipo: "perto", folha: J.id, blocos: [O.id, R.id], msg: S }); }
}
});
});
F.ok = F.erros.length === 0;
return F;
}
function v(z, A, B, C, D, E) {
var F = E || {}, G = F.margem != null ? F.margem : i, H = F.gap != null ? F.gap : h;
var I = z.blocos.filter(function (Q) { return Q.id !== D; }), J = [G], K = [G];
I.forEach(function (Q) { J.push(e(Q.x + Q.w + H)); K.push(e(Q.y + Q.h + H)); J.push(e(Q.x)); K.push(e(Q.y)); });
J.sort(function (Q, R) { return Q - R; }); K.sort(function (Q, R) { return Q - R; });
for (var L = 0; L < K.length; L++) for (var M = 0; M < J.length; M++) {
var N = { x: J[M], y: K[L], w: A, h: B };
if (!q(N, C, G)) continue;
var O = true;
for (var P = 0; P < I.length && O; P++) if (p(N, o(I[P]), H - 0.01)) O = false;
if (C.carimbo && p(N, C.carimbo, 0)) O = false;
if (O) return { x: J[M], y: K[L] };
}
return null;
}
function w(z, A, B) {
var C = B || {}, D = C.margem != null ? C.margem : i, E = C.gap != null ? C.gap : h, F = [], G = [];
function H() { var J = F.length; F.push({ a: A(J), itens: [], x: D, y: D, h: 0 }); return F[J]; }
var I = z.slice().sort(function (J, K) { return K.h - J.h || K.w - J.w; });
H();
I.forEach(function (J) {
var K = false;
for (var L = 0; L < F.length && !K; L++) {
var M = F[L];
if (M.x + J.w > M.a.w - D + g) { if (M.y + M.h + E + J.h <= M.a.h - D + g && M.h > 0) { M.y = M.y + M.h + E; M.x = D; M.h = 0; } }
if (M.x + J.w <= M.a.w - D + g && M.y + J.h <= M.a.h - D + g) { M.itens.push({ id: J.id, x: e(M.x), y: e(M.y) }); M.x += J.w + E; M.h = Math.max(M.h, J.h); K = true; }
}
if (!K) {
var N = H();
if (J.w <= N.a.w - 2 * D + g && J.h <= N.a.h - 2 * D + g) { N.itens.push({ id: J.id, x: D, y: D }); N.x = D + J.w + E; N.h = J.h; }
else { G.push(J.id); N.itens.push({ id: J.id, x: D, y: D }); N.x = N.a.w; N.h = J.h; }
}
});
return { folhas: F.filter(function (J) { return J.itens.length; }).map(function (J) { return J.itens; }), naoCabe: G };
}
function x(z, A) {
var B = A || {}, C = typeof B.areaDe === "function" ? B.areaDe : n, D = r(z), E = f(D);
var F = [], G = [], H = 0;
var I = m(B.formatoBase) ? c(B.formatoBase).toUpperCase() : (D.folhas.length ? D.folhas[0].formato : "A1");
D.folhas.forEach(function (Q) { var R = /^folha-(\d+)$/.exec(Q.id); if (R) H = Math.max(H, +R[1]); });
function J(Q) { var R = C(Q.formato, Q.orientacao) || n(Q.formato, Q.orientacao); return R; }
function K() { return { margem: B.margem, gap: B.gap }; }
function L(Q) { F.push(f(D)); if (F.length > j) F.shift(); G = []; D = Q; }
function M(Q) { var R = { ok: true }; Object.keys(Q || {}).forEach(function (S) { R[S] = Q[S]; }); return R; }
function N(Q) { return { ok: false, erro: Q }; }
var O = {
conjunto: function () { return f(D); },
area: function (Q) { var R = s(D, Q); return R < 0 ? null : J(D.folhas[R]); },
validar: function () { return u(D, C, K()); },
pode: function () { return { desfazer: F.length > 0, refazer: G.length > 0 }; },
alterado: function () { return JSON.stringify(D) !== JSON.stringify(E); },
trocarFormato: function (Q, R) {
var S = c(R).toUpperCase(), T = s(D, Q);
if (T < 0) return N("A folha " + Q + " não existe.");
if (!m(S)) return N('Formato "' + R + '" inválido: use A0, A1, A2, A3 ou A4.');
if (D.folhas[T].formato === S) return M({ aviso: "A folha já está em " + S + "." });
var U = f(D), V = U.folhas[T], W = C(S, V.orientacao) || n(S, V.orientacao), X = [], Y = [];
V.formato = S;
var Z = V.blocos.filter(function (aa) { return !q(o(aa), W, B.margem != null ? B.margem : i) || (W.carimbo && p(o(aa), W.carimbo, 0)); });
var _ = V.blocos.filter(function (aa) { return Z.indexOf(aa) < 0; });
V.blocos = _;
Z.sort(function (aa, ba) { return ba.h * ba.w - aa.h * aa.w; }).forEach(function (aa) {
var ba = v(V, aa.w, aa.h, W, aa.id, K());
if (ba) { aa.x = ba.x; aa.y = ba.y; X.push(aa.desenho); } else Y.push(aa.desenho);
V.blocos.push(aa);
});
V.blocos.forEach(function (aa) { aa.fixo = true; });
L(U);
var $ = [];
if (X.length) $.push(X.length + " bloco(s) reacomodado(s) no espaço livre da " + S + ".");
if (Y.length) $.push("Sem lugar na " + S + " para: " + Y.join(", ") + " (o erro aparece na folha; use um formato maior ou mova para outra folha).");
return M({ aviso: $.join(" "), reacomodados: X, semLugar: Y });
},
moverBloco: function (Q, R, S, T) {
var U = f(D), V = t(U, Q), W = s(U, R);
if (!V) return N("O bloco " + Q + " não existe.");
if (W < 0) return N("A folha " + R + " não existe.");
var X = U.folhas[W], Y = C(X.formato, X.orientacao) || n(X.formato, X.orientacao), Z = V.b, _ = B.margem != null ? B.margem : i;
var $ = S, aa = T;
if ($ == null || aa == null || !isFinite(+$) || !isFinite(+aa)) {
var ba = v(X, Z.w, Z.h, Y, Z.id, K());
if (!ba) return N('Não há lugar livre para "' + Z.desenho + '" na folha ' + (W + 1) + " (" + X.formato + "): troque o formato dela ou escolha outra folha.");
$ = ba.x; aa = ba.y;
}
V.f.blocos.splice(V.bi, 1);
Z.x = e(+$); Z.y = e(+aa); Z.fixo = true;
X.blocos.push(Z);
L(U);
return M({ folha: W + 1, x: Z.x, y: Z.y });
},
criarFolha: function (Q) {
var R = f(D), S = m(Q) ? c(Q).toUpperCase() : (R.folhas.length ? R.folhas[R.folhas.length - 1].formato : I);
var T; do { T = "folha-" + (++H); } while (s(R, T) >= 0);
R.folhas.push({ id: T, titulo: "", formato: S, orientacao: "paisagem", blocos: [] });
L(R);
return M({ id: T, numero: R.folhas.length });
},
apagarFolha: function (Q) {
var R = s(D, Q);
if (R < 0) return N("A folha " + Q + " não existe.");
if (D.folhas[R].blocos.length) return N("A folha " + (R + 1) + " tem " + D.folhas[R].blocos.length + " bloco(s): mova-os para outra folha antes de apagar (só folha vazia se apaga).");
var S = f(D); S.folhas.splice(R, 1); L(S);
return M({});
},
reordenar: function (Q, R) {
var S = s(D, Q), T = Math.round(+R) - 1;
if (S < 0) return N("A folha " + Q + " não existe.");
if (!isFinite(T) || T < 0 || T >= D.folhas.length) return N("Posição inválida: use de 1 a " + D.folhas.length + ".");
if (T === S) return M({ aviso: "A folha já está nessa posição." });
var U = f(D), V = U.folhas.splice(S, 1)[0]; U.folhas.splice(T, 0, V);
V.blocos.forEach(function (W) { W.fixo = true; });
L(U);
return M({ numero: T + 1 });
},
fixar: function (Q) { return P(Q, true); },
soltar: function (Q) { return P(Q, false); },
reorganizarAuto: function () {
var Q = f(D), R = [];
Q.folhas.forEach(function (Z) { Z.blocos.forEach(function (_) { _.fixo = false; R.push(_); }); });
if (!R.length) return M({ aviso: "Não há blocos para reorganizar." });
var S = {}; R.forEach(function (Z) { S[Z.id] = Z; });
var T = null;
if (typeof B.empacotar === "function") { try { T = B.empacotar(Q); } catch (Z) { return N("O arranjo automático do gerador falhou: " + (Z && Z.message ? Z.message : String(Z))); } }
if (T && T.folhas) {
var U = r(T); L(U); return M({ aviso: "Arranjo automático do gerador aplicado: " + U.folhas.length + " folha(s)." });
}
var V = Q.folhas.map(function (Z) { return Z.formato; }), W = V.length ? V[V.length - 1] : I;
var X = w(R.slice().sort(function (Z, _) { return (Z.y - _.y) || (Z.x - _.x); }), function (Z) { var _ = V[Z] || W; return C(_, "paisagem") || n(_, "paisagem"); }, K());
var Y = X.folhas.map(function (Z, _) {
var $ = V[_] || W, aa = Q.folhas[_] || { id: "folha-" + (++H), titulo: "", orientacao: "paisagem" };
return { id: aa.id, titulo: aa.titulo, formato: $, orientacao: aa.orientacao || "paisagem", blocos: Z.map(function (ba) { var ca = S[ba.id]; ca.x = ba.x; ca.y = ba.y; return ca; }) };
});
Q.folhas = Y; L(Q);
return M({ aviso: X.naoCabe.length ? "Não cabem em nenhum formato escolhido: " + X.naoCabe.join(", ") : "", naoCabe: X.naoCabe });
},
desfazer: function () { if (!F.length) return N("Nada para desfazer."); G.push(f(D)); D = F.pop(); return M({}); },
refazer: function () { if (!G.length) return N("Nada para refazer."); F.push(f(D)); D = G.pop(); return M({}); },
paraConfig: function () {
var Q = {}, R = {};
D.folhas.forEach(function (S, T) {
var U = s(E, S.id), V = U !== T, W = U < 0 || E.folhas[U].formato !== S.formato;
if (S.formato !== I) R[String(T + 1)] = S.formato;
S.blocos.forEach(function (X) {
var Y = t(E, X.id), Z = !Y || Y.fi !== T || Math.abs(Y.b.x - X.x) > 0.005 || Math.abs(Y.b.y - X.y) > 0.005;
if (X.fixo || Z || V || W) Q[X.id] = { folha: T + 1, x: e(X.x), y: e(X.y) };
});
if (S.formato !== I && S.blocos.length && !S.blocos.some(function (X) { return Q[X.id] && Q[X.id].folha === T + 1; })) S.blocos.forEach(function (X) { Q[X.id] = { folha: T + 1, x: e(X.x), y: e(X.y) }; });
});
return { fixos: Q, formatosFolha: R, arranjoFormato: I };
}
};
function P(Q, R) {
var S = t(D, Q);
if (!S) return N("O bloco " + Q + " não existe.");
if (S.b.fixo === R) return M({ aviso: R ? "O bloco já está fixado." : "O bloco já está solto." });
var T = f(D), U = t(T, Q); U.b.fixo = R; L(T);
return M({});
}
return O;
}
var y = { VERSAO: 1, FORMATOS: k, ORDEM_FORMATOS: l, GAP: h, MARGEM: i, criar: x, validar: u, normalizar: r, areaPadrao: n, acharLugar: v, prateleiras: w, formatoValido: m };
a.FolhasEditor = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
