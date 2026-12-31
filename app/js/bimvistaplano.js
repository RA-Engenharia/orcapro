/*RA:7b03e6c16e95e1199f17161f75d7b235:a733ae8a1cdb71061178373caade549f*/
(function (a) {
"use strict";
function b(z) { return typeof z === "number" && isFinite(z); }
function c(z, A) { var B = Number(z); return isFinite(B) ? B : A; }
function d(z) { return Math.round(z * 10000) / 10000; }
function e(z, A) { var B = z[0] - A[0], C = z[1] - A[1]; return Math.sqrt(B * B + C * C); }
function f(z) {
if (!z || typeof z !== "object") return null;
if (z.tipo === "planta") return { tipo: "planta", vista: z.p6 || "planta", y: b(z.nivel && z.nivel.y) ? z.nivel.y : 0 };
if (z.tipo === "3d") return { tipo: "3d", vista: "3d", y: c(z.y, 0) };
var A = z.corte || z.linha;
if (!A || !b(+A.ax) || !b(+A.az) || !b(+A.bx) || !b(+A.bz)) return null;
var B = +A.bx - +A.ax, C = +A.bz - +A.az, D = Math.sqrt(B * B + C * C);
if (!(D > 0.05)) return null;
var E = C / D, F = -B / D; if (A.inv) { E = -E; F = -F; }
return { tipo: "corte", vista: z.p6 === "elevacao" ? "elevacao" : "corte",
A: [+A.ax, +A.az], n: [E, F], r: [-F, E], L: D, prof: (A.prof != null && +A.prof > 0) ? +A.prof : null };
}
function g(z, A, B, C) {
if (!z || !b(A) || !b(B)) return null;
C = C || {};
if (z.tipo === "planta" || z.tipo === "3d") return { x: A, y: C.y != null ? C.y : z.y, z: B };
var D = c(C.prof, 0);
return { x: d(z.A[0] + z.r[0] * A + z.n[0] * D), y: d(-B), z: d(z.A[1] + z.r[1] * A + z.n[1] * D) };
}
function h(z, A) {
if (!z || !A) return null;
if (z.tipo === "planta" || z.tipo === "3d") return [A.x, A.z];
return [(A.x - z.A[0]) * z.r[0] + (A.z - z.A[1]) * z.r[1], -A.y];
}
function i(z, A) {
if (!z || z.tipo !== "corte") return 0;
return (A.x - z.A[0]) * z.n[0] + (A.z - z.A[1]) * z.n[1];
}
function j(z, A, B) {
var C = g(z, A, B);
if (!C) return null;
if (z.tipo === "corte") return { o: C, d: { x: z.n[0], y: 0, z: z.n[1] } };
return { o: C, d: { x: 0, y: -1, z: 0 } };
}
function k(z, A, B) {
var C = (z || []).filter(function (F) { return F && b(+F.y); }).map(function (F) { return { id: F.id, nome: F.nome, y: +F.y }; });
if (!C.length || !b(A)) return null;
C.sort(function (F, G) { return F.y - G.y; });
var D = B != null ? B : 0.05, E = null;
C.forEach(function (F) { if (F.y <= A + D) E = F; });
if (E) return { nivel: E, abaixo: false };
return { nivel: C[0], abaixo: true };
}
function l(z) { return z && b(z.cx) && b(z.cy) && b(z.cz) && b(z.comprimento) && b(z.altura) && b(z.espessura); }
function m(z) {
var A = c(z.rotY, 0), B = Math.cos(A), C = Math.sin(A), D = z.comprimento / 2, E = z.altura / 2, F = z.espessura / 2, G = [];
[-1, 1].forEach(function (H) { [-1, 1].forEach(function (I) { [-1, 1].forEach(function (J) {
var K = H * D, L = J * F;
G.push({ x: z.cx + K * B + L * C, y: z.cy + I * E, z: z.cz - K * C + L * B });
}); }); });
return G;
}
function n(z) {
var A = z.slice().sort(function (G, H) { return G[0] - H[0] || G[1] - H[1]; }), B = A.length;
if (B < 3) return A;
function C(G, H, I) { return (H[0] - G[0]) * (I[1] - G[1]) - (H[1] - G[1]) * (I[0] - G[0]); }
var D = [], E;
for (E = 0; E < B; E++) { while (D.length >= 2 && C(D[D.length - 2], D[D.length - 1], A[E]) <= 1e-12) D.pop(); D.push(A[E]); }
var F = [];
for (E = B - 1; E >= 0; E--) { while (F.length >= 2 && C(F[F.length - 2], F[F.length - 1], A[E]) <= 1e-12) F.pop(); F.push(A[E]); }
D.pop(); F.pop();
return D.concat(F);
}
function o(z) {
if (Array.isArray(z.contorno) && z.contorno.length >= 3 && b(z.cy) && b(z.altura)) {
var A = [];
z.contorno.forEach(function (B) {
var C = Array.isArray(B) ? +B[0] : +B.x, D = Array.isArray(B) ? +B[1] : +B.z;
A.push({ x: C, y: z.cy - z.altura / 2, z: D }, { x: C, y: z.cy + z.altura / 2, z: D });
});
return A;
}
return m(z);
}
function p(z, A) {
if (!l(z) && !(Array.isArray(z && z.contorno))) return null;
var B = o(z), C = [], D = Infinity, E = -Infinity;
B.forEach(function (G) { var H = h(A, G); if (H) C.push(H); var I = i(A, G); if (I < D) D = I; if (I > E) E = I; });
if (C.length < 3) return null;
var F = n(C); if (F.length < 3) return null;
return { poli: F.map(function (G) { return [d(G[0]), d(G[1])]; }), dmin: D, dmax: E };
}
function q(z, A, B) {
if (!z) return false;
if (A.tipo !== "corte") return true;
var C = B != null ? B : 0.02;
if (z.dmax < -C) return false;
if (A.prof != null && z.dmin > A.prof + C) return false;
return true;
}
function r(z, A, B) {
B = B || {};
var C = [], D = [], E = [], F = {};
(B.excluir || []).forEach(function (J) { F[J] = 1; });
if (!z || z.tipo !== "corte") return { els: E, segs: C, pontos: D, circs: [] };
function G(J, K) { return { x: J, z: K }; }
((A && A.caixas) || []).forEach(function (J) {
if (!J || F[J.id]) return;
var K = p(J, z); if (!K || !q(K, z)) return;
var L = K.poli.map(function (_) { return G(_[0], _[1]); }), M = [];
for (var N = 0; N < L.length; N++) {
var O = L[N], P = L[(N + 1) % L.length];
if (Math.abs(O.x - P.x) + Math.abs(O.z - P.z) < 1e-6) continue;
C.push({ a: O, b: P, id: J.id, k: "face" });
D.push({ p: O, tipo: "fim", id: J.id }, { p: G((O.x + P.x) / 2, (O.z + P.z) / 2), tipo: "meio", id: J.id });
M.push(O);
}
var Q = 0, R = 0; L.forEach(function (_) { Q += _.x; R += _.z; }); Q /= L.length; R /= L.length;
if (J.tipo === "viga" || J.tipo === "pilar") {
var S = L.map(function (_) { return _.x; }), T = L.map(function (_) { return _.z; });
var U = Math.min.apply(null, S), V = Math.max.apply(null, S), W = Math.min.apply(null, T), X = Math.max.apply(null, T), Y, Z;
if (J.tipo === "viga") { Y = G(U, (W + X) / 2); Z = G(V, (W + X) / 2); } else { Y = G((U + V) / 2, W); Z = G((U + V) / 2, X); }
if (Math.abs(Y.x - Z.x) + Math.abs(Y.z - Z.z) > 1e-6) {
C.push({ a: Y, b: Z, id: J.id, k: "eixo" });
D.push({ p: Y, tipo: "fim", id: J.id, eixo: true }, { p: Z, tipo: "fim", id: J.id, eixo: true }, { p: G((Y.x + Z.x) / 2, (Y.z + Z.z) / 2), tipo: "meio", id: J.id, eixo: true });
}
}
D.push({ p: G(Q, R), tipo: "centro", id: J.id });
E.push({ id: J.id, tipo: J.tipo || "caixa", centro: G(Q, R), rotY: 0, cantos: M, segs: [], pontos: [], circs: [] });
});
var H = B.xr && b(B.xr[0]) && b(B.xr[1]) ? B.xr : [0, z.L];
(B.niveis || []).forEach(function (J, K) {
if (!J || !b(+J.y)) return;
C.push({ a: G(H[0], -J.y), b: G(H[1], -J.y), id: "nivel:" + (J.id != null ? J.id : K), k: "nivel" });
});
if (B.eixos && A && A.eixos) {
var I = B.yr && b(B.yr[0]) && b(B.yr[1]) ? B.yr : [-3, 12];
A.eixos.forEach(function (J) {
if (!J || !b(J.x0) || !b(J.z0) || !b(J.x1) || !b(J.z1)) return;
var K = J.x1 - J.x0, L = J.z1 - J.z0;
var M = i(z, { x: J.x0, z: J.z0 }), N = i(z, { x: J.x1, z: J.z1 });
if (Math.abs(N - M) < 1e-9 || M * N > 0) return;
var O = M / (M - N), P = h(z, { x: J.x0 + K * O, y: 0, z: J.z0 + L * O })[0];
C.push({ a: G(P, -I[1]), b: G(P, -I[0]), id: "eixo:" + J.id, k: "eixo-grade" });
});
}
return { els: E, segs: C, pontos: D, circs: [] };
}
function s(z, A) {
if (!z || z.tipo !== "corte" || !l(A)) return null;
var B = i(z, { x: A.cx, z: A.cz });
if (A.tipo === "pilar") return d(B);
if (A.tipo === "parede" || A.tipo === "viga") {
var C = c(A.rotY, 0), D = Math.cos(C), E = -Math.sin(C);
return Math.abs(D * z.n[0] + E * z.n[1]) < 0.1 ? d(B) : null;
}
return null;
}
function t(z, A, B, C, D) {
D = D || {};
if (!z || z.tipo !== "corte") return null;
var E = j(z, B, C); if (!E) return null;
var F = null;
((A && A.caixas) || []).forEach(function (G) {
if (!G || G.tipo !== "parede" || !l(G) || G.arco) return;
if (D.excluir && D.excluir.indexOf(G.id) >= 0) return;
var H = E.o.y; if (H < G.cy - G.altura / 2 - 1e-6 || H > G.cy + G.altura / 2 + 1e-6) return;
var I = c(G.rotY, 0), J = Math.cos(I), K = Math.sin(I);
var L = E.o.x - G.cx, M = E.o.z - G.cz;
var N = [L * J - M * K, L * K + M * J], O = [E.d.x * J - E.d.z * K, E.d.x * K + E.d.z * J];
var P = G.comprimento / 2, Q = G.espessura / 2, R = -Infinity, S = Infinity, T = true;
[[N[0], O[0], P], [N[1], O[1], Q]].forEach(function (Z) {
if (!T) return;
if (Math.abs(Z[1]) < 1e-12) { if (Math.abs(Z[0]) > Z[2]) T = false; return; }
var _ = (-Z[2] - Z[0]) / Z[1], $ = (Z[2] - Z[0]) / Z[1];
if (_ > $) { var aa = _; _ = $; $ = aa; }
if (_ > R) R = _; if ($ < S) S = $;
});
if (!T || R > S || S < -1e-9) return;
if (z.prof != null && R > z.prof + 1e-9) return;
var U = R <= 1e-9;
var V = Math.abs(O[0]) > 0.7071;
if (V && !U) return;
var W = U ? 0 : R, X = N[0] + O[0] * W;
var Y = { parede: G, id: G.id, t: d(Math.max(-P, Math.min(P, X))), prof: W, cortada: U,
ponto: { x: d(E.o.x + E.d.x * W), y: d(E.o.y), z: d(E.o.z + E.d.z * W) } };
if (!F || W < F.prof - 1e-9) F = Y;
});
return F;
}
var u = { parede: "Parede", laje: "Laje (piso)", furo: "Furo na laje", forro: "Forro", pilar: "Pilar", viga: "Viga", eixo: "Eixo da grade", escada: "Escada", rampa: "Rampa",
trelica: "Treliça", guarda: "Guarda-corpo", familia: "Porta, janela e componente", inst: "Tubo e eletroduto", cobertura: "Cobertura", telhado: "Telhado", fundacao: "Fundação" };
var v = {
laje: "A laje (piso) é uma superfície horizontal: o contorno dela se desenha de cima, na planta do nível. Num corte ou numa elevação só se vê a espessura dela.",
furo: "O furo na laje é um contorno horizontal: desenhe na planta do nível.",
forro: "O forro é um contorno horizontal (ou automático, clicando dentro da sala): desenhe na planta do nível ou na planta de forro.",
escada: "A escada nasce do meio do 1º degrau e da direção da subida — dois pontos horizontais: desenhe na planta do nível.",
rampa: "A rampa nasce do pé e da direção da subida — pontos horizontais: desenhe na planta do nível.",
guarda: "O guarda-corpo segue um caminho horizontal (ou a lateral de uma escada): desenhe na planta do nível.",
cobertura: "A cobertura por retângulo parte de dois cantos horizontais: desenhe na planta, ou use o telhado \"Por corte\" aqui na vista.",
eixo: "O eixo da grade é uma linha horizontal de referência: desenhe na planta.",
fundacao: "A fundação se posiciona pelos eixos e pelo pilar, de cima: desenhe na planta de fundação."
};
var w = { parede: 1, pilar: 1, viga: 1, trelica: 1, familia: 1, inst: 1, telhado: 1 };
function x(z, A) {
var B = String(A || "planta");
if (B === "planta" || B === "forro" || B === "estrutural" || B === "3d") return { modo: "direto", plano: B === "3d" ? "plano de trabalho / nível ativo" : "plano do nível" };
if (w[z]) return { modo: "direto", plano: "plano da vista" + (B === "elevacao" ? " (elevação)" : " (corte)") };
if (v[z]) return { modo: "recusa", motivo: v[z], oferecer: "planta" };
return { modo: "direto", plano: "plano da vista" };
}
var y = {
quadro: f, paraMundo: g, daVista: h, profundidade: i, raio: j, nivelNaCota: k,
profundidadeDaPeca: s, cantos8: m, pontos3d: o, fecho: n, projetarCaixa: p, naVista: q, geometria: r, paredeNoRaio: t,
ferramentaNaVista: x, NOME: u, RECUSA: v, DIRETO_CORTE: w, dist2: e
};
a.BimVistaPlano = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
