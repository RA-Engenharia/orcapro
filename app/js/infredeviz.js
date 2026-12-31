/*RA:af1ca9c91b930f7c5dc60fafcf517f57:be08f6ce24aade6b9cd9fed2cceff606*/
(function (a) {
"use strict";
function b(B, C) { if (B == null || B === "") return C; var D = Number(B); return isFinite(D) ? D : C; }
function c(B) { return Array.isArray(B) ? B : []; }
function d(B) { return typeof B === "number" && isFinite(B); }
function e(B) { return d(B) ? (Math.round(B * 10) / 10).toFixed(1).replace(".", ",") : "—"; }
var f = [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]];
function g(B) {
B = d(B) ? Math.max(0, Math.min(1, B)) : 0;
var C = B * (f.length - 1), D = Math.min(f.length - 2, Math.floor(C)), E = C - D, F = f[D], G = f[D + 1];
return [Math.round(F[0] + (G[0] - F[0]) * E), Math.round(F[1] + (G[1] - F[1]) * E), Math.round(F[2] + (G[2] - F[2]) * E)];
}
function h(B) { var C = g(B); return "rgb(" + C[0] + "," + C[1] + "," + C[2] + ")"; }
function i(B) { var C = g(B); return (C[0] << 16) | (C[1] << 8) | C[2]; }
function j(B, C, D, E) {
var F = C && C.passos ? C.passos[Math.max(0, Math.min(C.passos.length - 1, E | 0))] : null, G = Infinity, H = -Infinity, I, J;
if (!F) return { min: 0, max: 1, un: D === "velocidade" ? "m/s" : "mca" };
if (D === "velocidade") {
c(B.trechos).forEach(function (K, L) { if (K.tipo === "tubo") { J = Math.abs(F.velocidade[L]); if (d(J)) { if (J < G) G = J; if (J > H) H = J; } } });
} else {
c(B.nos).forEach(function (K, L) { if (K.tipo === "juncao") { J = F.pressao[L]; if (d(J)) { if (J < G) G = J; if (J > H) H = J; } } });
}
if (!d(G)) { G = 0; H = 1; }
if (H - G < 1e-9) H = G + 1;
return { min: G, max: H, un: D === "velocidade" ? "m/s" : "mca" };
}
function k(B, C) { return d(B) ? (B - C.min) / (C.max - C.min) : 0; }
function l(B, C, D) {
D = D || {};
var E = [], F, G = [], H = B === "velocidade" ? { a: b(D.velMin, null), b: b(D.velMax, null) } : { a: b(D.pMin, null), b: b(D.pMax, null) };
for (F = 0; F <= 4; F++) E.push({ f: F / 4, cor: h(F / 4) });
if (H.a != null) G.push({ v: H.a, rot: (B === "velocidade" ? "mín. " : "mín. ") + e(H.a) });
if (H.b != null) G.push({ v: H.b, rot: "máx. " + e(H.b) });
return { titulo: B === "velocidade" ? "Velocidade" : "Pressão", un: C.un, min: C.min, max: C.max, stops: E, marcas: G.map(function (I) { return { v: I.v, rot: I.rot, f: (I.v - C.min) / (C.max - C.min) }; }) };
}
function m(B, C) { C = C || {}; var D = b(C.pMin, null), E = b(C.pMax, null); return d(B) && ((D != null && B < D) || (E != null && B > E)); }
function n(B, C) { C = C || {}; var D = b(C.velMin, null), E = b(C.velMax, null); return d(B) && ((D != null && B < D) || (E != null && B > E)); }
function o(B, C, D, E, F) {
E = E == null ? 36 : E;
var G = Infinity, H = -Infinity, I = Infinity, J = -Infinity;
c(B && B.nos).forEach(function (N) { if (d(N.x) && d(N.z)) { if (N.x < G) G = N.x; if (N.x > H) H = N.x; if (N.z < I) I = N.z; if (N.z > J) J = N.z; } });
if (F && F.length === 4 && F.every(d)) { G = Math.min(G, F[0]); I = Math.min(I, F[1]); H = Math.max(H, F[2]); J = Math.max(J, F[3]); }
if (!d(G)) { G = -50; H = 50; I = -50; J = 50; }
var K = Math.max(H - G, 20), L = Math.max(J - I, 20), M = Math.min((C - 2 * E) / K, (D - 2 * E) / L);
if (!(M > 0)) M = 1;
return { k: M, ox: G - (C / M - K) / 2, oz: I - (D / M - L) / 2, w: C, h: D, pad: E };
}
function p(B, C, D) { return [(C - B.ox) * B.k, (D - B.oz) * B.k]; }
function q(B, C, D) { return [C / B.k + B.ox, D / B.k + B.oz]; }
function r(B, C, D) {
var E = null, F;
for (F = 0; F + 1 < B.length; F++) {
var G = B[F].x, H = B[F].z, I = B[F + 1].x, J = B[F + 1].z, K = I - G, L = J - H, M = K * K + L * L, N = M > 0 ? ((C - G) * K + (D - H) * L) / M : 0;
N = Math.max(0, Math.min(1, N));
var O = G + K * N, P = H + L * N, Q = Math.sqrt((C - O) * (C - O) + (D - P) * (D - P));
if (!E || Q < E.d) E = { x: O, z: P, d: Q };
}
return E;
}
function s(B, C, D, E, F) {
F = F || {};
var G = b(F.raio, 12), H = q(C, D, E), I = null;
c(B.nos).forEach(function (L) { var M = p(C, L.x, L.z), N = Math.sqrt((M[0] - D) * (M[0] - D) + (M[1] - E) * (M[1] - E)); if (N <= G && (!I || N < I.d)) I = { d: N, no: L }; });
if (I) return { tipo: "no", noId: I.no.id, x: I.no.x, z: I.no.z };
var J = null;
c(F.eixos).forEach(function (L, M) { var N = r(c(L), H[0], H[1]); if (N && N.d * C.k <= G && (!J || N.d < J.d)) J = { d: N.d, x: N.x, z: N.z, eixo: M }; });
if (J) return { tipo: "eixo", x: J.x, z: J.z, eixo: J.eixo };
var K = b(F.grade, 0);
if (K > 0) return { tipo: "livre", x: Math.round(H[0] / K) * K, z: Math.round(H[1] / K) * K };
return { tipo: "livre", x: H[0], z: H[1] };
}
function t(B, C, D, E, F) {
var G = {}, H = null; c(B.nos).forEach(function (I) { G[I.id] = I; });
c(B.trechos).forEach(function (I) {
var J = G[I.de], K = G[I.para]; if (!J || !K) return;
var L = p(C, J.x, J.z), M = p(C, K.x, K.z), N = r([{ x: L[0], z: L[1] }, { x: M[0], z: M[1] }], D, E);
if (N && N.d <= b(F, 8) && (!H || N.d < H.d)) H = { d: N.d, id: I.id };
});
return H ? H.id : null;
}
function u(B, C, D, E, F, G) {
var H = E - C, I = F - D, J = Math.sqrt(H * H + I * I); if (J < 26) return;
var K = (C + E) / 2, L = (D + F) / 2, M = H / J, N = I / J, O = 5;
B.fillStyle = G; B.beginPath(); B.moveTo(K + M * O, L + N * O); B.lineTo(K - M * O - N * O * 0.7, L - N * O + M * O * 0.7); B.lineTo(K - M * O + N * O * 0.7, L - N * O - M * O * 0.7); B.closePath(); B.fill();
}
function v(B, C, D, E, F) {
F = F || {};
var G = F.modo || "pressao", H = F.k | 0, I = D && D.passos ? D.passos[Math.max(0, Math.min(D.passos.length - 1, H))] : null, J = F.lim || j(C, D, G, H), K = {}, L;
c(C.nos).forEach(function (P, Q) { K[P.id] = Q; });
B.save();
c(F.eixos).forEach(function (P) {
if (c(P).length < 2) return; B.strokeStyle = "rgba(120,120,120,.55)"; B.setLineDash([8, 5]); B.lineWidth = 1; B.beginPath();
P.forEach(function (Q, R) { var S = p(E, Q.x, Q.z); if (R) B.lineTo(S[0], S[1]); else B.moveTo(S[0], S[1]); }); B.stroke(); B.setLineDash([]);
});
c(C.trechos).forEach(function (P, Q) {
var R = C.nos[K[P.de]], S = C.nos[K[P.para]]; if (!R || !S) return;
var T = p(E, R.x, R.z), U = p(E, S.x, S.z), V = "#6b7280", W = false, X = null;
if (I) {
if (G === "velocidade") { X = Math.abs(I.velocidade[Q]); V = P.tipo === "tubo" ? h(k(X, J)) : "#6b7280"; W = P.tipo === "tubo" && n(X, F.crit); }
else { var Y = I.pressao[K[P.de]], Z = I.pressao[K[P.para]]; X = Y != null && Z != null ? (Y + Z) / 2 : (Y != null ? Y : Z); V = X != null && P.tipo === "tubo" ? h(k(X, J)) : "#6b7280"; W = P.tipo === "tubo" && (m(Y, F.crit) || m(Z, F.crit)); }
}
var _ = F.sel && F.sel.trecho === P.id;
B.lineCap = "round";
if (W) { B.strokeStyle = "#c00000"; B.lineWidth = Math.max(3, (P.diam || 100) / 25) + 3; B.beginPath(); B.moveTo(T[0], T[1]); B.lineTo(U[0], U[1]); B.stroke(); }
if (_) { B.strokeStyle = "#f59e0b"; B.lineWidth = Math.max(3, (P.diam || 100) / 25) + 6; B.beginPath(); B.moveTo(T[0], T[1]); B.lineTo(U[0], U[1]); B.stroke(); }
B.strokeStyle = V; B.lineWidth = Math.max(2.5, Math.min(9, (P.diam || 100) / 25)); if (P.tipo !== "tubo") B.setLineDash([2, 3]);
B.beginPath(); B.moveTo(T[0], T[1]); B.lineTo(U[0], U[1]); B.stroke(); B.setLineDash([]);
if (I && I.vazao && P.tipo === "tubo" && Math.abs(I.vazao[Q]) > 1e-9) { if (I.vazao[Q] >= 0) u(B, T[0], T[1], U[0], U[1], "#111"); else u(B, U[0], U[1], T[0], T[1], "#111"); }
if (F.rotulos !== false && P.tipo === "tubo" && Math.abs(U[0] - T[0]) + Math.abs(U[1] - T[1]) > 70) {
B.fillStyle = "#1f2937"; B.font = "10px sans-serif"; B.textAlign = "center"; B.fillText("DN" + Math.round(P.diam), (T[0] + U[0]) / 2, (T[1] + U[1]) / 2 - 6);
}
});
c(C.nos).forEach(function (P, Q) {
var R = p(E, P.x, P.z), S = I ? I.pressao[Q] : null, T = F.sel && F.sel.no === P.id;
if (P.tipo === "juncao") {
var U = m(S, F.crit);
B.beginPath(); B.arc(R[0], R[1], T ? 7 : 5, 0, Math.PI * 2); B.fillStyle = S != null && G === "pressao" ? h(k(S, J)) : "#fff"; B.fill();
B.lineWidth = U ? 2.5 : 1.2; B.strokeStyle = U ? "#c00000" : (T ? "#f59e0b" : "#111"); B.stroke();
} else {
B.fillStyle = P.tipo === "tanque" ? "#1d4ed8" : "#0f766e"; B.strokeStyle = T ? "#f59e0b" : "#111"; B.lineWidth = T ? 3 : 1.5;
if (P.tipo === "tanque") { B.fillRect(R[0] - 8, R[1] - 8, 16, 16); B.strokeRect(R[0] - 8, R[1] - 8, 16, 16); }
else { B.beginPath(); B.moveTo(R[0], R[1] - 9); B.lineTo(R[0] + 9, R[1] + 7); B.lineTo(R[0] - 9, R[1] + 7); B.closePath(); B.fill(); B.stroke(); }
}
if (F.rotulos !== false) {
B.fillStyle = "#111"; B.font = "10px sans-serif"; B.textAlign = "left";
B.fillText(P.id + (S != null && P.tipo === "juncao" ? "  " + e(S) : ""), R[0] + 8, R[1] - 7);
}
});
if (F.pendente && F.de != null && K[F.de] != null) {
var M = C.nos[K[F.de]], N = p(E, M.x, M.z), O = p(E, F.pendente.x, F.pendente.z);
B.strokeStyle = "#f59e0b"; B.lineWidth = 2; B.setLineDash([6, 4]); B.beginPath(); B.moveTo(N[0], N[1]); B.lineTo(O[0], O[1]); B.stroke(); B.setLineDash([]);
}
B.restore();
}
function w(B, C, D) {
var E = C && C.passos ? C.passos[Math.max(0, Math.min(C.passos.length - 1, D | 0))] : null;
return c(B.nos).map(function (F, G) { return { id: F.id, tipo: F.tipo, cota: F.cota, demanda: F.tipo === "juncao" ? F.demanda : null, carga: E ? E.carga[G] : null, pressao: E ? E.pressao[G] : null }; });
}
function x(B, C, D) {
var E = C && C.passos ? C.passos[Math.max(0, Math.min(C.passos.length - 1, D | 0))] : null;
return c(B.trechos).map(function (F, G) { return { id: F.id, de: F.de, para: F.para, tipo: F.tipo, diam: F.diam, comp: F.comp, material: F.material || "", vazao: E ? E.vazao[G] : null, velocidade: E ? E.velocidade[G] : null, perda: E ? E.perda[G] : null, gradiente: E ? E.gradiente[G] : null, status: E ? E.status[G] : null }; });
}
function y(B, C, D, E) {
var F = {}, G = 0, H = null; c(C.nos).forEach(function (I, J) { F[I.id] = J; });
E.envolver(B, { cor: function (I, J, K) {
var L = c(C.trechos).indexOf(I), M = D && D.passos ? D.passos[Math.max(0, Math.min(D.passos.length - 1, G | 0))] : null; if (!M || L < 0 || I.tipo !== "tubo") return null;
if (J === "velocidade") { var N = Math.abs(M.velocidade[L]); return n(N, K) ? 0xc00000 : i(k(N, H)); }
var O = M.pressao[F[I.de]], P = M.pressao[F[I.para]], Q = O != null && P != null ? (O + P) / 2 : (O != null ? O : P); return m(O, K) || m(P, K) ? 0xc00000 : i(k(Q, H)); } });
B.atualizar = function (I, J, K) { G = I; H = j(C, D, J, I); B.definirModo(J, K); return H; };
return B;
}
function z(B, C, D, E) {
E = E || {};
var F = B && B.THREE, G = B && B.scene;
if (!F || !G) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
var H = a.InfCenaSolidos;
if (H && E.esquematico !== true) { var I = H.agua(B, C, { prof: E.prof, terreno: E.terreno, raioX: E.raioX, espParede: E.espParede }); if (I && I.ok) return y(I, C, D, H); }
var J = b(E.prof, 1.2), K = Math.max(1, b(E.exag, 8)), L = E.raioX !== false, M = new F.Group(), N = {}, O = [], P = [], Q;
M.name = "inf-rede"; c(C.nos).forEach(function (T, U) { N[T.id] = U; });
function R(T) { return T.tipo === "juncao" ? T.cota - J : T.cota; }
c(C.trechos).forEach(function (T, U) {
var V = C.nos[N[T.de]], W = C.nos[N[T.para]]; if (!V || !W) return;
var X = new F.Vector3(V.x, R(V), V.z), Y = new F.Vector3(W.x, R(W), W.z), Z = new F.Vector3().subVectors(Y, X), _ = Z.length(); if (!(_ > 0)) return;
var $ = Math.max(0.25, (b(T.diam, 100) / 2000) * K);
var aa = new F.CylinderGeometry($, $, _, 10, 1, false), ba = new F.MeshBasicMaterial({ color: 0x888888 }), ca = new F.Mesh(aa, ba); ba.depthTest = !L; ca.renderOrder = L ? 999 : 0;
ca.position.copy(X).add(Y).multiplyScalar(0.5); ca.quaternion.setFromUnitVectors(new F.Vector3(0, 1, 0), Z.clone().normalize());
ca.raycast = function () {}; ca.userData.trecho = U; M.add(ca); O.push({ me: ca, j: U, tipo: T.tipo });
});
c(C.nos).forEach(function (T, U) {
var V = T.tipo === "juncao" ? 1.0 : 3.0, W = T.tipo === "juncao" ? new F.SphereGeometry(V, 12, 8) : new F.BoxGeometry(V * 2, V * 2, V * 2), X = new F.MeshBasicMaterial({ color: T.tipo === "juncao" ? 0xffffff : (T.tipo === "tanque" ? 0x1d4ed8 : 0x0f766e) }), Y = new F.Mesh(W, X);
Y.position.set(T.x, R(T), T.z); Y.raycast = function () {}; Y.material.depthTest = !L; Y.renderOrder = L ? 1000 : 0; M.add(Y); P.push({ me: Y, j: U, tipo: T.tipo });
if (T.tipo === "juncao") {
var Z = [new F.Vector3(T.x, T.cota, T.z), new F.Vector3(T.x, T.cota - J, T.z)], _ = new F.BufferGeometry().setFromPoints(Z), $ = new F.Line(_, new F.LineBasicMaterial({ color: 0x444444 })); $.raycast = function () {}; M.add($);
}
});
G.add(M);
var S = {
ok: true, grupo: M,
raioX: function (T) { L = !!T; O.concat(P).forEach(function (U) { U.me.material.depthTest = !L; U.me.renderOrder = L ? 999 : 0; if (U.me.material.needsUpdate !== undefined) U.me.material.needsUpdate = true; }); },
atualizar: function (T, U, V) {
var W = D && D.passos ? D.passos[Math.max(0, Math.min(D.passos.length - 1, T | 0))] : null, X = j(C, D, U, T);
O.forEach(function (Y) {
var Z = C.trechos[Y.j], _ = 0x888888;
if (W && Z.tipo === "tubo") {
if (U === "velocidade") { var $ = Math.abs(W.velocidade[Y.j]); _ = n($, V) ? 0xc00000 : i(k($, X)); }
else { var aa = W.pressao[N[Z.de]], ba = W.pressao[N[Z.para]], ca = aa != null && ba != null ? (aa + ba) / 2 : (aa != null ? aa : ba); _ = m(aa, V) || m(ba, V) ? 0xc00000 : i(k(ca, X)); }
}
Y.me.material.color.setHex(_);
});
P.forEach(function (Y) { if (Y.tipo === "juncao" && W) { var Z = W.pressao[Y.j]; Y.me.material.color.setHex(m(Z, V) ? 0xc00000 : (U === "pressao" ? i(k(Z, X)) : 0xffffff)); } });
return X;
},
destruir: function () { G.remove(M); M.traverse(function (T) { if (T.geometry && T.geometry.dispose) T.geometry.dispose(); if (T.material && T.material.dispose) T.material.dispose(); }); }
};
return S;
}
var A = { VERSAO: 1, rampa: h, hex: i, limites: j, legenda: l, foraNo: m, foraTr: n, vista: o, paraTela: p, paraMundo: q, capturar: s, trechoEm: t, projeta: r,
desenharPlano: v, tabelaNos: w, tabelaTrechos: x, cena3d: z };
a.InfRedeViz = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
