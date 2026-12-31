/*RA:e2b6c7ba2e0a9707fabdf11b18e7f338:24f2a32c719f936c00a17cc4be463e29*/
(function (a) {
"use strict";
function b(x, y) { if (a[x]) return a[x]; if (typeof require === "function") { try { return require(y); } catch (z) {} } return null; }
function c() { return b("MetalProntas", "./metalprontas.js"); }
function d() { return b("MetalAcessos", "./metalacessos.js"); }
function e() { return b("MetalGuardas", "./metalguardas.js"); }
function f(x, y) { if (x == null || x === "") return y; var z = Number(String(x).replace(",", ".")); return isFinite(z) ? z : y; }
function g(x) { return Array.isArray(x) ? x : []; }
function h(x) { return x == null ? x : JSON.parse(JSON.stringify(x)); }
function i(x) { return Math.round(x * 100) / 100; }
function j(x) { return Math.round(x * 1e4) / 1e4; }
function k(x, y) { y = y == null ? 2 : y; return (Math.round(f(x, 0) * Math.pow(10, y)) / Math.pow(10, y)).toFixed(y).replace(".", ","); }
function l(x, y) {
var z = c(); if (!z) return null;
var A = g(x).filter(function (C) { return C && String(C.id) === String(y); })[0];
if (!A || !A.pronta) return null;
var B = z.prontas(x).filter(function (C) { return C.id === String(A.pronta); })[0];
return B ? { id: B.id, tipo: B.tipo, pecas: B.pecas.slice(), info: B.info, n: B.n } : null;
}
function m(x) { var y = String(x == null ? "" : x); return /^edit:/.test(y) ? y.slice(5) : null; }
function n(x, y, z) {
var A = m(y); if (!A) return { uids: [y], st: null };
var B = l(x, A); if (!B || B.n < 2) return { uids: [y], st: null };
if (z && z.dentro && z.pronta === B.id) return { uids: [y], st: { pronta: B.id, tipo: B.tipo, peca: y, dentro: true } };
return { uids: B.pecas.map(function (C) { return "edit:" + C; }), st: { pronta: B.id, tipo: B.tipo, peca: y, dentro: false } };
}
function o(x, y) { var z = m(y), A = g(x).filter(function (B) { return B && String(B.id) === z; })[0]; return A && A.metal ? (A.metal.papel || "peça") : "peça"; }
function p(x, y, z) {
if (!y || !y.pronta) return null;
var A = c(), B = A ? A.prontas(x).filter(function (F) { return F.id === y.pronta; })[0] : null; if (!B) return null;
var C = B.pecas.map(function (F) { return "edit:" + F; }), D = h(y);
if (z) { D.dentro = false; return { uids: C, st: D, texto: "Componente inteiro (" + C.length + " peças). Tab entra na peça." }; }
if (!y.dentro) { D.dentro = true; if (C.indexOf(D.peca) < 0) D.peca = C[0]; }
else { var E = C.indexOf(y.peca); D.peca = C[(E + 1 + C.length) % C.length]; }
return { uids: [D.peca], st: D, texto: "Peça do componente: " + o(x, D.peca) + " (" + (C.indexOf(D.peca) + 1) + " de " + C.length + "). Tab passa para a próxima; Shift+Tab volta ao componente inteiro." };
}
function q(x, y) {
var z = g(y).map(m).filter(Boolean); if (z.length < 2) return null;
var A = l(x, z[0]); if (!A) return null;
var B = {}; z.forEach(function (C) { B[C] = 1; });
return A.pecas.length === z.length && A.pecas.every(function (C) { return B[C]; }) ? A.id : null;
}
var r = {
guardacorpo: [{ k: "u", campo: "comprimento", rotulo: "Comprimento", min: 0.3, max: 100 }, { k: "y", campo: "alturaGuarda", rotulo: "Altura do guarda-corpo", min: 0.6, max: 1.6 }],
passarela: [{ k: "u", campo: "comprimento", rotulo: "Comprimento", min: 1, max: 60 }],
corrimaoparede: [{ k: "u", campo: "comprimento", rotulo: "Comprimento", min: 0.3, max: 60 }],
plataforma: [{ k: "u", campo: "Lx", rotulo: "Comprimento", min: 1, max: 60 }, { k: "w", campo: "Lz", rotulo: "Largura", min: 1, max: 60 }],
piso: [{ k: "u", campo: "Lx", rotulo: "Comprimento", min: 0.3, max: 60 }, { k: "w", campo: "Lz", rotulo: "Largura", min: 0.3, max: 60 }],
escada: [{ k: "y", campo: "desnivel", rotulo: "Desnível (altura)", min: 0.5, max: 8 }],
rampa: [{ k: "y", campo: "desnivel", rotulo: "Desnível (altura)", min: 0.1, max: 6 }],
marinheiro: [{ k: "y", campo: "altura", rotulo: "Altura", min: 1, max: 30 }],
helicoidal: [{ k: "y", campo: "altura", rotulo: "Altura", min: 1, max: 30 }],
andaime: [{ k: "y", campo: "altura", rotulo: "Altura do piso", min: 0.5, max: 60 }, { k: "u", campo: "comprimento", rotulo: "Comprimento", min: 1, max: 200 }]
};
function s(x, y, z) {
var A = c(), B = r[x]; if (!A || !B) return [];
var C = A.normalizar(x, y), D = A.ajudantes(), E = D.quadroLocal([C.x0, C.y0, C.z0], C.giro), F = [];
var G = z && z.mx ? z.mx[1] : null, H = z && z.mn ? [(z.mn[0] + z.mx[0]) / 2, (z.mn[2] + z.mx[2]) / 2] : null;
B.forEach(function (I) {
var J = { k: I.k, campo: I.campo, rotulo: I.rotulo, min: I.min, max: I.max, valor: f(C[I.campo], 0), p: null, dir: null };
if (x === "guardacorpo") {
if (C.soCorrimao && I.k === "y") return;
var K = d() ? d().lerCaminho(C.caminho) : [];
if (K.length >= 2) {
var L = K[K.length - 1], M = K[K.length - 2], N = D.unit([L[0] - M[0], 0, L[1] - M[1]]) || [1, 0, 0];
if (I.k === "u") { J.campo = "caminho"; J.valor = j(Math.hypot(L[0] - M[0], L[1] - M[1])); J.rotulo = "Comprimento do último trecho"; J.p = D.add(E.O, [L[0], 0, L[1]]); J.dir = N; }
else { var O = K[0]; J.p = D.add(E.O, [O[0], C.alturaGuarda, O[1]]); J.dir = [0, 1, 0]; }
} else if (I.k === "u") { J.p = E.W([C.comprimento + (f(C.retornoFim, 0) > 0.05 ? 0 : 0), 0, 0]); J.dir = E.D([1, 0, 0]); }
else { J.p = E.W([C.comprimento / 2, C.alturaGuarda, 0]); J.dir = [0, 1, 0]; }
} else if (x === "andaime") {
if (I.k === "u" && (String(C.caminho || "").trim() || String(C.contorno || "").trim())) return;
if (I.k === "u") { J.p = E.W([C.comprimento, C.altura, 0]); J.dir = E.D([1, 0, 0]); }
else { J.p = G != null && H ? [H[0], G, H[1]] : E.W([0, J.valor, 0]); J.dir = [0, 1, 0]; }
} else if (x === "passarela") { J.p = E.W([C.comprimento, C.altura, C.largura / 2]); J.dir = E.D([1, 0, 0]); }
else if (x === "corrimaoparede") { J.p = E.W([C.comprimento, C.alturaSup, 0]); J.dir = E.D([1, 0, 0]); }
else if (x === "plataforma" || x === "piso") {
var P = x === "plataforma" ? C.altura : 0;
if (I.k === "u") { J.p = E.W([C.Lx, P, C.Lz / 2]); J.dir = E.D([1, 0, 0]); } else { J.p = E.W([C.Lx / 2, P, C.Lz]); J.dir = E.D([0, 0, 1]); }
if (x === "piso" && String(C.contorno || "").trim()) return;
} else {
J.p = G != null && H ? [H[0], G, H[1]] : E.W([0, J.valor, 0]); J.dir = [0, 1, 0];
}
J.p = J.p.map(j); J.dir = J.dir.map(j);
F.push(J);
});
return F;
}
function t(x, y, z, A) {
var B = c(), C = r[x]; if (!B || !C) return { ok: false, motivo: "Esta peça não tem alça." };
var D = C.filter(function (Q) { return Q.k === z; })[0]; if (!D) return { ok: false, motivo: "Alça desconhecida: " + z + "." };
var E = Math.round(f(A, NaN) * 100) / 100; if (!isFinite(E)) return { ok: false, motivo: "Valor inválido." };
var F = h(y), G = D.campo, H = D.min, I = D.max;
if (x === "guardacorpo" && z === "u" && d()) {
var J = d().lerCaminho(F.caminho);
if (J.length >= 2) {
var K = J[J.length - 1], L = J[J.length - 2], M = Math.hypot(K[0] - L[0], K[1] - L[1]), N = (K[0] - L[0]) / M, O = (K[1] - L[1]) / M;
E = Math.max(0.3, Math.min(100, E));
J[J.length - 1] = [j(L[0] + N * E), j(L[1] + O * E)];
F.caminho = d().textoCaminho(J); G = "caminho";
} else { E = Math.max(H, Math.min(I, E)); F.comprimento = E; }
} else { E = Math.max(H, Math.min(I, E)); F[G] = E; }
var P = B.validar(x, F); if (P) return { ok: false, motivo: P, par: F, valor: E };
return { ok: true, par: F, valor: E, campo: G, texto: D.rotulo + ": " + k(E) + " m" };
}
function u(x, y, z, A) {
A = A || {};
var B = [], C = null, D = { s: 0, c: 0, n: 0 };
g(x).forEach(function (F) {
var G = z ? z(y, F[0], F[2], F[1], { tolH: f(A.tolH, 0.03), tolV: f(A.tolV, 0.06) }) : null;
var H = !G ? "n" : (G.material === "concreto" ? "c" : "s");
if (H === "c" && !C) C = { esp: G.esp, fck: G.fck, id: G.id };
B.push(H); D[H]++;
});
var E = []; if (D.s) E.push(D.s + " soldado(s) no aço"); if (D.c) E.push(D.c + " chumbado(s) no concreto"); if (D.n) E.push(D.n + " sem apoio");
return { codigos: B, texto: E.join(", "), concreto: C, n: B.length, por: D };
}
function v(x, y) {
var z = c(), A = b("BimMetal", "./metalpeca.js"); if (!z || !x || !x.ok || !x.medidas) return null;
var B = x.par || {}, C = z.ajudantes(), D = C.quadroLocal([f(B.x0, 0), f(B.y0, 0), f(B.z0, 0)], f(B.giro, 0));
var E = (g(x.medidas.partes).length ? x.medidas.partes : [x.medidas.caminho]).filter(function (I) { return g(I).length >= 2; }).map(function (I) { return I.map(function (J) { return D.W(J); }); });
if (!y) { y = []; Object.keys(x.finais || {}).forEach(function (I) { var J = x.finais[I]; if (!J || !J.metal || !/^Montante do guarda-corpo/.test(J.metal.papel || "")) return; var K = A && A.membro ? A.membro(J) : null; if (K) y.push(K.P0); }); }
function F(I, J) { var K = null, L = 0; for (var M = 0; M + 1 < J.length; M++) { var N = J[M], O = C.sub(J[M + 1], N), P = C.dot(O, O); if (P < 1e-12) continue; var Q = Math.max(0, Math.min(1, C.dot(C.sub(I, N), O) / P)), R = C.add(N, C.mul(O, Q)), S = Math.hypot(I[0] - R[0], I[2] - R[2]); if (!K || S < K.d) K = { d: S, s: L + Q * Math.sqrt(P) }; L += Math.sqrt(P); } return K; }
var G = 0, H = [];
E.forEach(function (I) {
var J = y.map(function (M) { var N = F(M, I); return N && N.d < 0.15 ? { P: M, s: N.s } : null; }).filter(Boolean).sort(function (M, N) { return M.s - N.s; });
for (var K = 1; K < J.length; K++) { var L = Math.hypot(J[K].P[0] - J[K - 1].P[0], J[K].P[2] - J[K - 1].P[2]); H.push(j(L)); G = Math.max(G, L); }
});
return { max: j(G), espac: f(B.espac, 1), ok: H.length > 0 && G <= f(B.espac, 1) + 1e-6, lista: H, montantes: y.length, bases: y };
}
var w = { grupo: l, expandir: n, tab: p, inteiro: q, ALCAS: r, alcas: s, esticar: t, fixacaoPorMontante: u, espacamentoGuarda: v, idDe: m };
a.MetalComponente = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
