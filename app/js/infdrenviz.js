/*RA:56b91ec1e35dccafdff161573415e362:d506f622354835e341812a38a372cbdb*/
(function (a) {
"use strict";
function b() { return a.InfEsgotoViz || (typeof require === "function" ? require("./infesgotoviz.js") : null); }
function c() { return a.InfRedeViz || (typeof require === "function" ? require("./infredeviz.js") : null); }
function d(q) { return Array.isArray(q) ? q : []; }
function e(q, r) { if (q == null || q === "") return r; var s = Number(q); return isFinite(s) ? s : r; }
var f = { lamina: b() && b().MODOS ? b().MODOS.lamina : { titulo: "Lamina y/D", un: "", dec: 2 }, velocidade: { titulo: "Velocidade (vazao de projeto)", un: "m/s", dec: 2 }, profundidade: { titulo: "Profundidade do PV", un: "m", dec: 2 } };
function g(q, r) { return b().limites(q, r); }
function h(q, r) { return b().valor(q, r); }
function i(q, r, s) { return b().legenda(q, r, s); }
function j(q, r, s, t, u) { return b().vista(q, r, s, t, u); }
function k(q, r, s, t, u) { return b().capturar(q, r, s, t, u); }
function l(q, r, s, t, u) { return b().trechoEm(q, r, s, t, u); }
function m(q, r, s, t, u) { return b().desenharPerfil(q, r, s, t, u || "Perfil da galeria"); }
function n(q, r, s, t, u) {
u = u || {}; var v = c(), w = u.registro || b().novoRegistro(), x = [];
q.save();
d(u.bacias).forEach(function (y) {
if (d(y.segmentos).length && y.centro) {
q.strokeStyle = "rgba(59,130,246,.7)"; q.lineWidth = 1.5; q.beginPath(); y.segmentos.forEach(function (E) { var F = v.paraTela(t, E[0][0], E[0][1]), G = v.paraTela(t, E[1][0], E[1][1]); q.moveTo(F[0], F[1]); q.lineTo(G[0], G[1]); }); q.stroke();
var z = v.paraTela(t, y.centro[0], y.centro[1]); x.push({ s: z, tx: String(y.id) + (y.areaHa != null ? " " + (Math.round(y.areaHa * 100) / 100).toString().replace(".", ",") + " ha" : "") }); return;
}
var A = d(y.poligono); if (A.length < 3) return; q.beginPath();
A.forEach(function (E, F) { var G = v.paraTela(t, E[0], E[1]); if (F) q.lineTo(G[0], G[1]); else q.moveTo(G[0], G[1]); }); q.closePath();
q.fillStyle = "rgba(59,130,246,.10)"; q.fill(); q.strokeStyle = "rgba(59,130,246,.55)"; q.lineWidth = 1; q.setLineDash([4, 3]); q.stroke(); q.setLineDash([]);
var B = 0, C = 0; A.forEach(function (E) { B += E[0]; C += E[1]; }); var D = v.paraTela(t, B / A.length, C / A.length);
x.push({ s: D, tx: String(y.id) + (y.areaHa != null ? " " + (Math.round(y.areaHa * 100) / 100).toString().replace(".", ",") + " ha" : "") });
});
d(u.calhas).forEach(function (y) {
var z = d(y.pts); if (z.length < 2) return; q.beginPath(); z.forEach(function (A, B) { var C = v.paraTela(t, A.x, A.z); if (B) q.lineTo(C[0], C[1]); else q.moveTo(C[0], C[1]); });
q.strokeStyle = y.excede ? "#c00000" : "rgba(37,99,235,.8)"; q.lineWidth = y.excede ? 3 : 1.5; q.stroke();
});
q.restore();
d(u.bocas).forEach(function (y) { var z = v.paraTela(t, y.x, y.z); w.marcador(z[0], z[1], 6); });
d(u.calhas).forEach(function (y) { var z = d(y.pts), A; for (A = 1; A < z.length; A++) { var B = v.paraTela(t, z[A - 1].x, z[A - 1].z), C = v.paraTela(t, z[A].x, z[A].z); w.segmento(B[0], B[1], C[0], C[1]); } });
b().desenharPlano(q, r, s, t, Object.assign({}, u, { registro: w }));
q.save();
d(u.bocas).forEach(function (y) {
var z = v.paraTela(t, y.x, y.z); q.lineWidth = 1.5; q.strokeStyle = "#111"; q.fillStyle = y.excede ? "#c00000" : "#2563eb"; q.fillRect(z[0] - 5, z[1] - 5, 10, 10); q.strokeRect(z[0] - 5, z[1] - 5, 10, 10);
if (y.tipo === "grelha" || y.tipo === "combinada") { q.strokeStyle = "#fff"; q.beginPath(); q.moveTo(z[0] - 3, z[1] - 3); q.lineTo(z[0] + 3, z[1] + 3); q.moveTo(z[0] + 3, z[1] - 3); q.lineTo(z[0] - 3, z[1] + 3); q.stroke(); }
});
if (u.rotulos !== false && u.rotulosBocas !== false) d(u.bocas).forEach(function (y) { var z = v.paraTela(t, y.x, y.z); w.rotular(q, String(y.id), function (A, B) { return b().aoRedor(z[0], z[1], A, B); }, { fonte: "9px sans-serif", h: 10, cor: "#1e3a8a" }); });
x.forEach(function (y) { w.rotular(q, y.tx, function (z, A) { return [{ x: y.s[0], y: y.s[1], lider: null }].concat([-30, 30, -48, 48, -66, 66, -84, 84, -104, 104].map(function (B) { return { x: y.s[0], y: y.s[1] + B, lider: null }; }), b().aoRedor(y.s[0], y.s[1], z, A)); }, { cor: "rgba(30,64,175,.95)" }); });
d(s && s.extravasam).forEach(function (y) { var z = s.nos[y]; if (!z) return; var A = v.paraTela(t, z.x, z.z); q.strokeStyle = "#c00000"; q.lineWidth = 2; q.beginPath(); q.arc(A[0], A[1], 11, 0, Math.PI * 2); q.stroke(); });
q.restore();
return w;
}
function o(q, r, s, t) {
t = t || {}; var u = q && q.THREE, v = q && q.scene;
var w = b().cena3d(q, r, s, Object.assign({}, t, { sistemaSolidos: "dren" })); if (!w.ok) return w;
var x = new u.Group(), y = [], z = [], A = t.raioX !== false; x.name = "inf-drenagem";
if (u.BoxGeometry && !w.solidos) {
var B = []; w.grupo.traverse(function (F) { if (F.userData && F.userData.trecho) B.push(F); });
d(s.listaTrechos).forEach(function (F) {
if (F.forma !== "retangular") return; var G = s.nos[F.de], H = s.nos[F.para], I = F.diam / 1000;
B.forEach(function (O) { if (O.userData.trecho === F.id) O.visible = false; });
var J = new u.Vector3(G.x, F.cotaFundoMont + I / 2, G.z), K = new u.Vector3(H.x, F.cotaFundoJus + I / 2, H.z), L = new u.Vector3().subVectors(K, J), M = L.length(); if (!(M > 0)) return;
var N = new u.Mesh(new u.BoxGeometry(F.B, I, M), new u.MeshBasicMaterial({ color: 0x9ca3af })); N.material.depthTest = !A; N.renderOrder = A ? 999 : 0;
N.position.copy(J).add(K).multiplyScalar(0.5); if (N.lookAt) N.lookAt(K.x, K.y, K.z); N.raycast = function () {}; N.userData.celula = F.id; x.add(N); y.push(N);
});
}
d(t.bocas).forEach(function (F) {
var G = e(F.y, 0), H = F.tipo === "grelha" ? 0x374151 : 0x1f2937;
if (!w.solidos) { var I = new u.Mesh(new u.BoxGeometry(e(F.L, 1), 0.12, 0.5), new u.MeshBasicMaterial({ color: H })); I.position.set(F.x, G + 0.02, F.z); I.raycast = function () {}; I.userData.boca = F.id; x.add(I); }
var J = new u.Mesh(new u.CylinderGeometry(0.35, 0.35, 1, 12, 1, false), new u.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.55 })); J.position.set(F.x, G + 0.1, F.z); J.scale.set(1, 0.001, 1); J.raycast = function () {}; J.userData.agua = F.id; x.add(J); z.push({ id: F.id, me: J, y: G });
});
v.add(x);
var C = w.solidos ? w : Object.assign({}, w);
C.bocas3d = x;
C.aguaNasBocas = function (F) {
var G = 1e-9; z.forEach(function (H) { G = Math.max(G, e(F && F[H.id], 0)); });
z.forEach(function (H) { var I = e(F && F[H.id], 0), J = Math.max(0.001, 1.5 * I / G * (I > 0 ? 1 : 0)); H.me.scale.set(1, J, 1); H.me.position.y = H.y + 0.1 + J / 2; H.me.visible = I > 0; });
};
var D = w.destruir;
C.destruir = function () { D(); v.remove(x); x.traverse(function (F) { if (F.geometry && F.geometry.dispose) F.geometry.dispose(); if (F.material && F.material.dispose) F.material.dispose(); }); };
var E = w.raioX; C.raioX = function (F) { E(F); y.forEach(function (G) { G.material.depthTest = !F; G.renderOrder = F ? 999 : 0; }); };
return C;
}
var p = { VERSAO: 1, MODOS: f, valor: h, limites: g, legenda: i, vista: j, capturar: k, trechoEm: l, desenharPlano: n, desenharPerfil: m, cena3d: o };
a.InfDrenViz = p; if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
