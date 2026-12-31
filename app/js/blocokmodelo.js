/*RA:19ce6e795ace673ee209c3c41bfa3613:8912776e485ea0987fb12605c6a54b91*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b();
else a.BlocokModelo = b();
})(typeof self !== "undefined" ? self : this, function () {
"use strict";
function a(l, m) { var n = +l; return isFinite(n) ? n : (m == null ? 0 : m); }
function b(l) { return Math.round((+l || 0) * 1000) / 1000; }
function c(l, m) { return [l[0] - m[0], l[1] - m[1]]; }
function d(l, m) { return l[0] * m[0] + l[1] * m[1]; }
function e(l) { return Math.sqrt(d(l, l)); }
function f(l, m) {
if (!l || !l.length || !m) return null;
var n = a(m.L), o = a(m.y0), p = [];
l.forEach(function (q) {
if (!q) return;
var r = a(q.a), s = a(q.b), t = Math.max(a(q.u0, -1e9), -n / 2), u = Math.min(a(q.u1, 1e9), n / 2);
if (u - t < 1e-6) return;
p.push({ x0: b(t + n / 2), x1: b(u + n / 2), y0: Math.max(0, r + s * t - o), y1: Math.max(0, r + s * u - o) });
});
p.sort(function (q, r) { return q.x0 - r.x0; });
return p.length ? p : null;
}
function g(l) { var m = 0; (l || []).forEach(function (n) { m = Math.max(m, a(n.y0), a(n.y1)); }); return m; }
function h(l, m) {
var n = l.map(function (r) { return { x0: a(r.x0), x1: a(r.x1), y0: a(r.y0), y1: a(r.y1) }; });
n.sort(function (r, s) { return r.x0 - s.x0; });
if (!n.length) return n;
var o = n[0], p = n[n.length - 1];
function q(r, s) { var t = r.x1 - r.x0; return t > 1e-9 ? r.y0 + (r.y1 - r.y0) * (s - r.x0) / t : r.y0; }
if (o.x0 > 1e-6) { o.y0 = Math.max(0, q(o, 0)); o.x0 = 0; }
if (p.x1 < m - 1e-6) { p.y1 = Math.max(0, q(p, m)); p.x1 = m; }
return n;
}
function i(l) {
var m = c(l.p2, l.p1), n = e(m) || 1e-9;
return { L: n, u: [m[0] / n, m[1] / n] };
}
function j(l, m) {
var n = i(m), o = c(l, m.p1);
return { along: d(o, n.u), perp: Math.abs(-o[0] * n.u[1] + o[1] * n.u[0]), L: n.L, u: n.u };
}
function k(l, m) {
m = m || {};
var n = [], o = a(m.tolerancia, 0.05);
var p = (l || []).filter(function (D) { return D && D.p1 && D.p2 && e(c(D.p2, D.p1)) > 0.1; });
p = p.map(function (D) {
var E = {}; for (var F in D) E[F] = D[F]; E.p1 = D.p1.slice(); E.p2 = D.p2.slice();
E.vaos = (D.vaos || []).map(function (G) { var H = {}; for (var I in G) H[I] = G[I]; return H; });
if (D.topoPerfil && D.topoPerfil.length) E.topoPerfil = D.topoPerfil.map(function (G) { return { x0: G.x0, x1: G.x1, y0: G.y0, y1: G.y1 }; });
return E;
});
function q(D, E) {
var F = i(D), G = i(E), H = F.u[0] * G.u[1] - F.u[1] * G.u[0];
if (Math.abs(H) < 1e-6) return null;
var I = c(E.p1, D.p1), J = (I[0] * G.u[1] - I[1] * G.u[0]) / H;
return [D.p1[0] + F.u[0] * J, D.p1[1] + F.u[1] * J];
}
p.forEach(function (D) {
["p1", "p2"].forEach(function (E) {
var F = D[E], G = null, H = Infinity;
p.forEach(function (K) {
if (K === D) return;
var L = j(F, K), M = Math.max(a(D.t), a(K.t)) / 2 + o * 2;
if (L.perp > M * 1.5 || L.along < -M || L.along > L.L + M) return;
if (Math.abs(d(i(D).u, L.u)) > 0.9) return;
var N = q(D, K); if (!N) return;
var O = e(c(N, F)); if (O < H && O <= Math.max(a(D.t), a(K.t)) + o) { H = O; G = N; }
});
if (G && H > 1e-4) {
var I = i(D).u, J = d(c(G, F), I);
D[E] = G;
if (E === "p1") {
D.vaos.forEach(function (K) { K.x0 = a(K.x0) - J; K.x1 = a(K.x1) - J; });
if (D.topoPerfil) D.topoPerfil.forEach(function (K) { K.x0 = a(K.x0) - J; K.x1 = a(K.x1) - J; });
}
}
});
});
var r = { ini: {}, fim: {} }, s = {};
p.forEach(function (D) { s[D.id] = []; });
p.forEach(function (D) {
[["ini", D.p1], ["fim", D.p2]].forEach(function (E) {
var F = E[0], G = E[1], H = null;
p.forEach(function (I) {
if (I === D || H) return;
var J = j(G, I), K = Math.max(a(D.t), a(I.t)) / 2 + o;
if (J.perp > K) return;
var L = Math.abs(d(i(D).u, J.u)) > 0.9;
if (L) return;
if (J.along < K || J.along > J.L - K) {
var M = J.along < J.L / 2 ? "ini" : "fim";
var N = String(D.id) < String(I.id);
H = { tipo: "canto", espOutro: a(I.t), passaPar: N ? 0 : 1, com: I.id, ladoB: M };
} else if (J.along > K && J.along < J.L - K) {
H = { tipo: "T", espOutro: a(I.t), com: I.id };
s[I.id].push(b(J.along));
}
});
r[F][D.id] = H || { tipo: "livre" };
});
});
var t = [], u = [];
p.forEach(function (D) { t.push(D.p1[0], D.p2[0]); u.push(D.p1[1], D.p2[1]); });
var v = t.length ? { x0: Math.min.apply(null, t), x1: Math.max.apply(null, t), z0: Math.min.apply(null, u), z1: Math.max.apply(null, u) } : { x0: 0, x1: 0, z0: 0, z1: 0 };
function w(D) {
var E = a(D.t) / 2 + o;
var F = function (H) { return Math.abs(D.p1[0] - H) <= E && Math.abs(D.p2[0] - H) <= E; };
var G = function (H) { return Math.abs(D.p1[1] - H) <= E && Math.abs(D.p2[1] - H) <= E; };
return F(v.x0) || F(v.x1) || G(v.z0) || G(v.z1);
}
var x = m.laje && m.laje.tipo && m.laje.tipo !== "nenhuma";
var y = 0;
var z = p.map(function (D) {
var E = i(D), F = w(D);
var G = D.topoPerfil && D.topoPerfil.length ? h(D.topoPerfil, E.L) : null;
var H = G ? g(G) : a(D.H);
y = Math.max(y, H);
var I = m.apoiaLaje && m.apoiaLaje[D.id] != null ? !!m.apoiaLaje[D.id] : (x && F);
var J = m.apoiaCobertura && m.apoiaCobertura[D.id] != null ? !!m.apoiaCobertura[D.id] : (!x && F);
var K = (D.vaos || []).map(function (L) {
return { id: L.id, tipo: L.tipo === "porta" ? "porta" : "janela", x: b(a(L.x0)), y: b(a(L.y0)), w: b(a(L.x1) - a(L.x0)), h: b(a(L.y1) - a(L.y0)) };
});
return {
id: String(D.id), nome: D.nome || "", comprimento: b(E.L), altura: b(H), espessura: a(D.esp, 15),
topoPerfil: G ? G.map(function (L) { return { x0: b(L.x0), x1: b(L.x1), y0: b(L.y0), y1: b(L.y1) }; }) : undefined,
cfg: m.fiadaAcerto ? { fiadaAcerto: String(m.fiadaAcerto) } : undefined,
externa: F, face: F ? "maior" : "interna", apoiaLaje: !!I, apoiaCobertura: !!J,
ini: r.ini[D.id], fim: r.fim[D.id], tees: s[D.id].sort(function (L, M) { return L - M; }), vaos: K,
topo: D.topo ? (D.topo === "encunhamento" ? "encunhamento" : "cinta") : ((x && !I && !J) ? "encunhamento" : "cinta"), base: b(a(D.y0)),
planta: { p1: D.p1.slice(), p2: D.p2.slice() }
};
});
z.forEach(function (D) {
["ini", "fim"].forEach(function (E) {
var F = D[E]; if (F.tipo !== "canto") return;
var G = z.filter(function (I) { return I.id === String(F.com); })[0]; if (!G) return;
var H = G[F.ladoB]; if (H && H.tipo === "canto" && H.passaPar === F.passaPar) { H.passaPar = 1 - F.passaPar; n.push("Canto " + D.id + "/" + G.id + ": paridade da amarração ajustada."); }
});
});
z.forEach(function (D) {
["ini", "fim"].forEach(function (E) { var F = D[E]; if (F.tipo === "canto") F.dono = String(D.id) < String(F.com); });
});
var A = b(v.x1 - v.x0), B = b(v.z1 - v.z0);
var C = {
nome: m.nome || "", cliente: m.cliente || "", local: m.local || "",
edificacao: { comprimento: Math.max(A, B), largura: Math.min(A, B), altura: b(y || 2.75), inclinacaoGraus: a(m.inclinacaoGraus, 17), areaPlanta: b(A * B), lat: m.lat, lon: m.lon, local: m.local || "" },
parametros: { vento: m.vento || {}, laje: m.laje || { tipo: "nenhuma" }, cobertura: m.cobertura || {}, solo: m.solo || {}, painel: m.painel || {} },
paredes: z
};
if (!p.length) n.push("Nenhuma parede Blocok no modelo (escolha um tipo \"Blocok\" nas paredes).");
return { obra: C, avisos: n };
}
return { obra: k, perfilDoTopo: f, _projetar: j };
});
