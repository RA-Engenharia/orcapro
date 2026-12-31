/*RA:4e20be94e32522474df2d10d19f5a00d:7360207a2d9dd98871162456463344f9*/
(function (a) {
"use strict";
function b() { return a.InfRedeViz || (typeof require === "function" ? require("./infredeviz.js") : null); }
function c(y) { return Array.isArray(y) ? y : []; }
function d(y) { return typeof y === "number" && isFinite(y); }
function e(y, z) { if (y == null || y === "") return z; var A = Number(y); return isFinite(A) ? A : z; }
function f(y, z) { return d(y) ? (Math.round(y * Math.pow(10, z == null ? 1 : z)) / Math.pow(10, z == null ? 1 : z)).toFixed(z == null ? 1 : z).replace(".", ",") : "—"; }
var g = { lamina: { titulo: "Lâmina y/D (fim de plano)", un: "", dec: 2 }, tensao: { titulo: "Tensão trativa (início de plano)", un: "Pa", dec: 2 }, velocidade: { titulo: "Velocidade (fim de plano)", un: "m/s", dec: 2 }, profundidade: { titulo: "Profundidade do fundo (media)", un: "m", dec: 2 } };
function h(y, z) {
if (z === "tensao") return y.hIni.tau; if (z === "velocidade") return y.hFim.V; if (z === "profundidade") return (y.profMont + y.profJus) / 2; return y.hFim.yD;
}
function i(y, z) {
var A = Infinity, B = -Infinity; c(y && y.listaTrechos).forEach(function (C) { var D = h(C, z); if (d(D)) { if (D < A) A = D; if (D > B) B = D; } });
if (!d(A)) { A = 0; B = 1; } if (B - A < 1e-9) B = A + 1; return { min: A, max: B };
}
function j(y, z) {
z = z || {}; var A = [];
if (y === "lamina" && e(z.yDmax, null) != null) A.push({ v: Number(z.yDmax), rot: "max. " + f(Number(z.yDmax), 2) });
if (y === "tensao" && e(z.tauMin, null) != null) A.push({ v: Number(z.tauMin), rot: "min. " + f(Number(z.tauMin), 2) + " Pa" });
if (y === "velocidade" && e(z.velMax, null) != null) A.push({ v: Number(z.velMax), rot: "max. " + f(Number(z.velMax), 2) + " m/s" });
if (y === "profundidade" && e(z.recobMin, null) != null) A.push({ v: Number(z.recobMin), rot: "recob. min. " + f(Number(z.recobMin), 2) + " m" });
return A;
}
function k(y, z, A) {
var B = i(y, z), C = b(), D = [], E; for (E = 0; E <= 4; E++) D.push({ f: E / 4, cor: C.rampa(E / 4) });
var F = g[z] || g.lamina;
return { titulo: F.titulo, un: F.un, min: B.min, max: B.max, stops: D, marcas: j(z, A).map(function (G) { return { v: G.v, rot: G.rot, f: (G.v - B.min) / (B.max - B.min) }; }) };
}
function l(y, z) { return d(y) ? Math.max(0, Math.min(1, (y - z.min) / (z.max - z.min))) : 0; }
function m(y, z, A, B, C) { return b().vista({ nos: c(y && y.nos) }, z, A, B, C); }
function n(y, z, A, B, C) { return b().capturar({ nos: c(y && y.nos) }, z, A, B, C); }
function o(y, z, A, B, C) { return b().trechoEm({ nos: c(y && y.nos), trechos: c(y && y.trechos) }, z, A, B, C); }
function p() {
var y = { caixas: [], segs: [], marc: [], falhas: 0 };
function z(D, E) { return D.x0 < E.x1 && D.x1 > E.x0 && D.y0 < E.y1 && D.y1 > E.y0; }
function A(D, E) {
var F = Math.sqrt(Math.pow(D[2] - D[0], 2) + Math.pow(D[3] - D[1], 2)), G = Math.max(2, Math.ceil(F / 2)), H, I, J;
for (H = 0; H <= G; H++) { I = D[0] + (D[2] - D[0]) * H / G; J = D[1] + (D[3] - D[1]) * H / G; if (I > E.x0 + 1 && I < E.x1 - 1 && J > E.y0 + 1 && J < E.y1 - 1) return true; }
return false;
}
function B(D) { var E = 0; y.caixas.forEach(function (F) { if (z(F, D)) E++; }); y.marc.forEach(function (F) { if (z(F, D)) E++; }); y.segs.forEach(function (F) { if (A(F, D)) E++; }); return E; }
function C(D, E) {
var F = [E[0], E[1], Math.max(D.x0, Math.min(D.x1, E[0])), Math.max(D.y0, Math.min(D.y1, E[1]))], G = 0; y.caixas.forEach(function (H) { if (A(F, H)) G++; }); return G;
}
y.segmento = function (D, E, F, G) { y.segs.push([D, E, F, G]); };
y.marcador = function (D, E, F) { y.marc.push({ x0: D - F, y0: E - F, x1: D + F, y1: E + F }); };
y.cruza = B;
y.rotular = function (D, E, F, G) {
G = G || {}; var H = G.fonte || "10px sans-serif", I = G.h || 11, J;
D.font = H; J = (D.measureText ? D.measureText(E).width : E.length * 5.4) + 4;
var K = F(J, I), L = null, M = 1e9, N, O, P, Q;
for (N = 0; N < K.length; N++) {
O = K[N]; P = { x0: O.x - J / 2, y0: O.y - I / 2, x1: O.x + J / 2, y1: O.y + I / 2, t: E };
Q = B(P) + (O.lider ? 0.01 + C(P, O.lider) : 0); if (Q < M) { M = Q; L = { p: O, b: P }; } if (Q < 0.5) break;
}
if (M >= 0.5 && K.length) {
var R = null; for (N = 0; N < K.length && !R; N++) if (K[N].lider) R = K[N].lider; if (!R) R = [K[0].x, K[0].y];
var S = [[1, 0], [1, -1], [1, 1], [-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1]];
[130, 165, 210, 260].some(function (V) { return S.some(function (W) {
var X = { x: R[0] + W[0] * (V + J / 2), y: R[1] + W[1] * (V + I / 2), lider: [R[0], R[1]] }, Y = { x0: X.x - J / 2, y0: X.y - I / 2, x1: X.x + J / 2, y1: X.y + I / 2, t: E };
var Z = B(Y) + 0.01 + C(Y, X.lider); if (Z < M) { M = Z; L = { p: X, b: Y }; } return Z < 0.5;
}); });
}
if (!L) return null; if (M >= 0.5) y.falhas++;
O = L.p; P = L.b; y.caixas.push(P);
D.save(); D.font = H; D.textAlign = "center"; D.textBaseline = "middle";
if (O.lider) {
var T = Math.max(P.x0, Math.min(P.x1, O.lider[0])), U = Math.max(P.y0, Math.min(P.y1, O.lider[1]));
D.strokeStyle = "rgba(75,85,99,.8)"; D.lineWidth = 0.8; D.beginPath(); D.moveTo(O.lider[0], O.lider[1]); D.lineTo(T, U); D.stroke(); y.segs.push([O.lider[0], O.lider[1], T, U]);
}
D.lineWidth = 3; D.strokeStyle = "rgba(247,244,238,.95)"; D.strokeText(E, O.x, O.y + 0.5); D.fillStyle = G.cor || "#111"; D.fillText(E, O.x, O.y + 0.5); D.restore();
return P;
};
return y;
}
function q(y, z, A, B) {
var C = [], D = [8, 16, 30, 48, 72, 100], E = [[1, 0], [1, -1], [1, 1], [-1, 0], [-1, -1], [-1, 1], [0, -1], [0, 1]];
D.forEach(function (F, G) { E.forEach(function (H) { C.push({ x: y + H[0] * (F + A / 2), y: z + H[1] * (F + B / 2) - (H[1] === 0 && H[0] !== 0 ? 0 : 0), lider: G >= 1 ? [y, z] : null }); }); });
return C;
}
function r(y, z, A, B) {
var C = z[0] - y[0], D = z[1] - y[1], E = Math.sqrt(C * C + D * D) || 1, F = C / E, G = D / E, H = -G, I = F, J = [], K = [0.5, 0.35, 0.65, 0.22, 0.78, 0.12, 0.88];
var L = Math.abs(H) * A / 2 + Math.abs(I) * B / 2 + 4;
[0, 14, 30, 52].forEach(function (M, N) { K.forEach(function (O) { [1, -1].forEach(function (P) {
var Q = y[0] + C * O, R = y[1] + D * O; J.push({ x: Q + H * P * (L + M), y: R + I * P * (L + M), lider: N >= 1 ? [Q, R] : null });
}); }); });
return J;
}
function s(y, z, A, B, C, D) {
var E = B - z, F = C - A, G = Math.sqrt(E * E + F * F); if (G < 30) return;
var H = (z + B) / 2, I = (A + C) / 2, J = E / G, K = F / G, L = 5.5;
y.fillStyle = D; y.beginPath(); y.moveTo(H + J * L, I + K * L); y.lineTo(H - J * L - K * L * 0.7, I - K * L + J * L * 0.7); y.lineTo(H - J * L + K * L * 0.7, I - K * L - J * L * 0.7); y.closePath(); y.fill();
}
function t(y, z, A, B, C) {
C = C || {}; var D = C.modo || "lamina", E = b(), F = A && A.ok ? i(A, D) : { min: 0, max: 1 }, G = {};
c(z.nos).forEach(function (N, O) { G[N.id] = O; });
var H = C.registro || p(), I = [], J = [];
y.save();
c(C.eixos).forEach(function (N) {
if (c(N).length < 2) return; y.strokeStyle = "rgba(120,120,120,.55)"; y.setLineDash([8, 5]); y.lineWidth = 1; y.beginPath();
N.forEach(function (O, P) { var Q = E.paraTela(B, O.x, O.z); if (P) y.lineTo(Q[0], Q[1]); else y.moveTo(Q[0], Q[1]); }); y.stroke(); y.setLineDash([]);
});
c(C.aguas).forEach(function (N) { var O = E.paraTela(B, N[0].x, N[0].z), P = E.paraTela(B, N[1].x, N[1].z); y.strokeStyle = "rgba(30,100,200,.55)"; y.setLineDash([3, 4]); y.lineWidth = 2; y.beginPath(); y.moveTo(O[0], O[1]); y.lineTo(P[0], P[1]); y.stroke(); y.setLineDash([]); });
c(z.trechos).forEach(function (N) {
var O = z.nos[G[N.de]], P = z.nos[G[N.para]]; if (!O || !P) return;
var Q = E.paraTela(B, O.x, O.z), R = E.paraTela(B, P.x, P.z), S = A && A.ok ? A.trechos[String(N.id)] : null, T = "#6b7280", U = !!(S && S.fora);
if (S) T = E.rampa(l(h(S, D), F));
var V = C.sel && C.sel.trecho === N.id, W = Math.max(2.5, Math.min(8, (N.diam || 150) / 40));
y.lineCap = "round";
if (U) { y.strokeStyle = "#c00000"; y.lineWidth = W + 4; y.beginPath(); y.moveTo(Q[0], Q[1]); y.lineTo(R[0], R[1]); y.stroke(); }
if (V) { y.strokeStyle = "#f59e0b"; y.lineWidth = W + 7; y.beginPath(); y.moveTo(Q[0], Q[1]); y.lineTo(R[0], R[1]); y.stroke(); }
y.strokeStyle = T; y.lineWidth = W; y.beginPath(); y.moveTo(Q[0], Q[1]); y.lineTo(R[0], R[1]); y.stroke();
s(y, Q[0], Q[1], R[0], R[1], "#111");
H.segmento(Q[0], Q[1], R[0], R[1]);
if (C.rotulos !== false && Math.abs(R[0] - Q[0]) + Math.abs(R[1] - Q[1]) > 80) I.push({ A: Q, B: R, tx: "DN" + Math.round(N.diam) + " " + f(N.decl * 100, 2) + "%", cor: U ? "#c00000" : "#1f2937" });
});
c(z.nos).forEach(function (N) {
var O = E.paraTela(B, N.x, N.z), P = C.sel && C.sel.no === N.id, Q = A && A.ok ? A.nos[String(N.id)] : null, R = N.tipo || "pv";
y.lineWidth = P ? 3 : 1.5; y.strokeStyle = P ? "#f59e0b" : "#111";
if (R === "exutorio") { y.fillStyle = "#0f766e"; y.beginPath(); y.moveTo(O[0], O[1] - 9); y.lineTo(O[0] + 9, O[1] + 7); y.lineTo(O[0] - 9, O[1] + 7); y.closePath(); y.fill(); y.stroke(); }
else if (R === "til" || R === "tl") { y.fillStyle = "#fff"; y.fillRect(O[0] - 4, O[1] - 4, 8, 8); y.strokeRect(O[0] - 4, O[1] - 4, 8, 8); }
else { y.beginPath(); y.arc(O[0], O[1], P ? 7 : 5.5, 0, Math.PI * 2); y.fillStyle = D === "profundidade" && Q ? E.rampa(l(Q.profundidade, F)) : "#fff"; y.fill(); y.stroke(); }
if (Q && Q.degraus.some(function (S) { return S.tuboQueda; })) { y.strokeStyle = "#c00000"; y.lineWidth = 2; y.beginPath(); y.arc(O[0], O[1], 9, 0, Math.PI * 2); y.stroke(); }
H.marcador(O[0], O[1], 10);
if (C.rotulos !== false) J.push({ s: O, tx: N.id + (Q ? "  " + f(Q.profundidade, 2) + " m" : "") });
});
J.forEach(function (N) { H.rotular(y, N.tx, function (O, P) { return q(N.s[0], N.s[1], O, P); }, { cor: "#111" }); });
I.forEach(function (N) { H.rotular(y, N.tx, function (O, P) { return r(N.A, N.B, O, P); }, { cor: N.cor }); });
c(C.conflitos).forEach(function (N) { if (N.x == null) return; var O = E.paraTela(B, N.x, N.z); y.strokeStyle = "#c00000"; y.lineWidth = 2.5; y.beginPath(); y.moveTo(O[0] - 7, O[1] - 7); y.lineTo(O[0] + 7, O[1] + 7); y.moveTo(O[0] + 7, O[1] - 7); y.lineTo(O[0] - 7, O[1] + 7); y.stroke(); });
if (C.pendente && C.de != null && G[C.de] != null) {
var K = z.nos[G[C.de]], L = E.paraTela(B, K.x, K.z), M = E.paraTela(B, C.pendente.x, C.pendente.z);
y.strokeStyle = "#f59e0b"; y.lineWidth = 2; y.setLineDash([6, 4]); y.beginPath(); y.moveTo(L[0], L[1]); y.lineTo(M[0], M[1]); y.stroke(); y.setLineDash([]);
}
y.restore();
return H;
}
function u(y, z, A, B, C) {
y.save(); y.fillStyle = "#fff"; y.fillRect(0, 0, z, A);
var D = 84, E = 28, F = 28, G = 56, H = B.pts, I = Infinity, J = -Infinity;
H.forEach(function (S) { I = Math.min(I, S.fundo, S.terreno); J = Math.max(J, S.terreno, S.topo); });
I = Math.floor(I - 0.5); J = Math.ceil(J + 0.5); var K = Math.max(B.extensao, 1), L = (z - D - E) / K, M = (A - F - G) / (J - I);
function N(S) { return D + S * L; } function O(S) { return A - G - (S - I) * M; }
y.fillStyle = "#111"; y.font = "bold 12px sans-serif"; y.textAlign = "left"; y.fillText(C || "Perfil do coletor", D, 16);
y.strokeStyle = "#e2e8f0"; y.fillStyle = "#64748b"; y.font = "10px sans-serif"; y.textAlign = "right";
var P = Math.max(1, Math.ceil((J - I) / 8)), Q;
for (Q = I; Q <= J; Q += P) { y.beginPath(); y.moveTo(D, O(Q)); y.lineTo(z - E, O(Q)); y.stroke(); y.fillText(f(Q, 0), D - 4, O(Q) + 3); }
y.strokeStyle = "#8b6b3e"; y.lineWidth = 1.5; y.beginPath(); H.forEach(function (S, T) { if (T) y.lineTo(N(S.s), O(S.terreno)); else y.moveTo(N(S.s), O(S.terreno)); }); y.stroke();
y.fillStyle = "rgba(100,116,139,.25)"; y.beginPath(); H.forEach(function (S, T) { if (T) y.lineTo(N(S.s), O(S.topo)); else y.moveTo(N(S.s), O(S.topo)); }); for (var R = H.length - 1; R >= 0; R--) y.lineTo(N(H[R].s), O(H[R].fundo)); y.closePath(); y.fill();
y.strokeStyle = "#0f4c75"; y.lineWidth = 2; y.beginPath(); H.forEach(function (S, T) { if (T) y.lineTo(N(S.s), O(S.fundo)); else y.moveTo(N(S.s), O(S.fundo)); }); y.stroke();
y.lineWidth = 1; y.strokeStyle = "#475569"; y.beginPath(); H.forEach(function (S, T) { if (T) y.lineTo(N(S.s), O(S.topo)); else y.moveTo(N(S.s), O(S.topo)); }); y.stroke();
y.textAlign = "center"; y.fillStyle = "#111";
B.pvs.forEach(function (S, T) {
var U = N(S.s); y.strokeStyle = "#111"; y.lineWidth = 1.2; y.beginPath(); y.moveTo(U, O(S.cota)); y.lineTo(U, O(Math.min(S.fundoSaida, S.fundoChegada == null ? S.fundoSaida : S.fundoChegada))); y.stroke();
y.fillRect(U - 3, O(S.cota) - 2, 6, 3);
y.font = "bold 10px sans-serif"; y.fillText(S.id, U, A - G + 12); y.font = "9px sans-serif"; y.fillText(f(S.cota, 2), U, A - G + 23); y.fillText(f(S.fundoSaida, 2), U, A - G + 33); y.fillText(f(S.prof, 2) + " m", U, A - G + 43);
});
y.textAlign = "left"; y.font = "9px sans-serif"; y.fillStyle = "#64748b"; y.fillText("CT", 6, A - G + 23); y.fillText("CF", 6, A - G + 33); y.fillText("Prof.", 6, A - G + 43);
y.restore();
}
function v(y, z, A) {
A.envolver(y, { cor: function (B, C) { var D = b(), E = C || "lamina", F = i(z, E); return B.fora ? 0xc00000 : D.hex(l(h(B, E), F)); } });
y.atualizar = function (B, C) { y.definirModo(B, C); return i(z, B); };
return y;
}
function w(y, z, A, B) {
B = B || {};
var C = y && y.THREE, D = y && y.scene;
if (!C || !D) return { ok: false, motivo: "A cena 3D do BIM não está aberta." };
if (!A || !A.ok) return { ok: false, motivo: "Calcule a rede antes de ver na cena 3D." };
var E = a.InfCenaSolidos;
if (E && B.esquematico !== true) { var F = (B.sistemaSolidos === "dren" ? E.drenagem : E.esgoto)(y, z, A, B); if (F && F.ok) return v(F, A, E); }
var G = Math.max(1, e(B.exag, 6)), H = B.raioX !== false, I = new C.Group(), J = [], K = [], L = b();
I.name = "inf-esgoto";
c(A.listaTrechos).forEach(function (N) {
var O = A.nos[N.de], P = A.nos[N.para], Q = N.diam / 1000;
var R = new C.Vector3(O.x, N.cotaFundoMont + Q / 2, O.z), S = new C.Vector3(P.x, N.cotaFundoJus + Q / 2, P.z), T = new C.Vector3().subVectors(S, R), U = T.length(); if (!(U > 0)) return;
var V = Math.max(0.2, Q / 2 * G), W = new C.CylinderGeometry(V, V, U, 10, 1, false), X = new C.MeshBasicMaterial({ color: 0x888888 }), Y = new C.Mesh(W, X); X.depthTest = !H; Y.renderOrder = H ? 999 : 0;
Y.position.copy(R).add(S).multiplyScalar(0.5); Y.quaternion.setFromUnitVectors(new C.Vector3(0, 1, 0), T.clone().normalize()); Y.raycast = function () {}; Y.userData.trecho = N.id; I.add(Y); J.push({ me: Y, r: N });
});
c(A.listaNos).forEach(function (N) {
var O = Math.max(0.3, N.profundidade), P;
if (typeof B.criarPV === "function") P = B.criarPV(C, N);
if (!P) {
var Q = N.tipo === "pv" ? 0.6 : 0.3, R = N.tipo === "exutorio" ? 0x0f766e : 0xffffff;
P = new C.Group();
var S = new C.Mesh(new C.CylinderGeometry(Q, Q, O, 14, 1, false), new C.MeshBasicMaterial({ color: R })); S.position.set(N.x, N.cota - O / 2, N.z); S.material.depthTest = !H; S.renderOrder = H ? 1000 : 0; S.raycast = function () {}; P.add(S);
var T = new C.Mesh(new C.CylinderGeometry(Q * 0.8, Q * 0.8, 0.08, 14, 1, false), new C.MeshBasicMaterial({ color: 0x222222 })); T.position.set(N.x, N.cota + 0.04, N.z); T.raycast = function () {}; P.add(T);
K.push({ me: S, n: N });
}
I.add(P);
});
D.add(I);
function M(N, O, P, Q) { return N.fora ? 0xc00000 : L.hex(l(h(N, O), P)); }
return {
ok: true, grupo: I,
raioX: function (N) { H = !!N; J.concat(K).forEach(function (O) { O.me.material.depthTest = !H; O.me.renderOrder = H ? 999 : 0; if (O.me.material.needsUpdate !== undefined) O.me.material.needsUpdate = true; }); },
atualizar: function (N, O) { var P = i(A, N); J.forEach(function (Q) { Q.me.material.color.setHex(M(Q.r, N, P, O)); }); return P; },
destruir: function () { D.remove(I); I.traverse(function (N) { if (N.geometry && N.geometry.dispose) N.geometry.dispose(); if (N.material && N.material.dispose) N.material.dispose(); }); }
};
}
var x = { VERSAO: 1, MODOS: g, valor: h, limites: i, legenda: k, vista: m, capturar: n, trechoEm: o, desenharPlano: t, novoRegistro: p, aoRedor: q, aoLongo: r, desenharPerfil: u, cena3d: w, solidosCtrl: v };
a.InfEsgotoViz = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
