/*RA:2c8a98a914dc2129eb437d00401297d7:93814d17ff1bbcbc8a3330f9d9e305db*/
(function (a) {
"use strict";
var b = a.FolhaGeom, c = a.FolhaFormas;
if (!b || !c) return;
var d = b.r3, e = 60;
function f(u) { return u == null ? "" : String(u); }
function g(u, v) { var w = +u; return isFinite(w) ? w : v; }
function h(u, v, w) { return Math.max(v, Math.min(w, u)); }
function i(u, v) { u = f(u); return /^#[0-9a-fA-F]{6}$/.test(u) ? u.toLowerCase() : v; }
function j(u, v, w) {
var x = [];
(u && u.length ? u : []).forEach(function (y) { if (x.length < e && y && isFinite(+y[0]) && isFinite(+y[1])) x.push([v + +y[0], w + +y[1]]); });
return x;
}
function k(u, v, w) { var x = a.SvgPdf; return x && x.largura ? x.largura(f(u), v, !!w) : f(u).length * v * (w ? 0.6 : 0.55); }
var l = { m: { f: 1, casas: 2 }, cm: { f: 100, casas: 0 }, mm: { f: 1000, casas: 0 } };
function m(u, v, w) {
var x = w * Math.PI / 180, y = [Math.cos(x), -Math.sin(x)];
var z = u.map(function (C, D) { var E = (C[0] - v[0]) * y[0] + (C[1] - v[1]) * y[1]; return { t: E, p: C, q: [v[0] + y[0] * E, v[1] + y[1] * E], i: D }; });
z.sort(function (C, D) { return C.t - D.t; });
var A = b.volta(w); if (A > 90 && A <= 270) A -= 180; else if (A > 270) A -= 360;
var B = A * Math.PI / 180;
return { q: z, u: y, ang: d(A), up: [-Math.sin(B), -Math.cos(B)] };
}
function n(u, v) {
var w;
if (u.escala > 0) { var x = l[u.un] || l.m; w = b.fmt(v * u.escala / 1000 * x.f, u.casas != null ? u.casas : x.casas); }
else w = b.fmt(v, u.casas != null ? u.casas : 1) + " mm";
w = f(u.prefixo) + w + f(u.sufixo);
return u.texto ? f(u.texto).replace(/<>/g, w) : w;
}
function o(u) {
var v = (u.pts || []).map(function (L) { return [u.x + L[0], u.y + L[1]]; }); if (v.length < 2) return [];
var w = [u.x + u.pos[0], u.y + u.pos[1]], x = m(v, w, u.dir), y = [], z = u.alt, A = z * 0.55;
var B = x.q, C = u.cor || "#000000", D = null;
function E(L, M) { y.push({ t: "linha", p: [d(L[0]), d(L[1]), d(M[0]), d(M[1])] }); }
B.forEach(function (L) {
var M = L.q[0] - L.p[0], N = L.q[1] - L.p[1], O = Math.sqrt(M * M + N * N); if (O < 1.2) return;
E([L.p[0] + M / O, L.p[1] + N / O], [L.q[0] + M / O * 1.5, L.q[1] + N / O * 1.5]);
});
E(B[0].q, B[B.length - 1].q);
B.forEach(function (L, M) {
if (u.ponta === "seta") {
var N = M === 0 ? B[1] : B[M - 1], O = c.cabeca(N.q, L.q, z * 0.9, C); if (O) y.push(O);
} else {
var P = Math.cos((u.dir + 45) * Math.PI / 180) * A, Q = -Math.sin((u.dir + 45) * Math.PI / 180) * A;
y.push({ t: "linha", p: [d(L.q[0] - P), d(L.q[1] - Q), d(L.q[0] + P), d(L.q[1] + Q)], esp: Math.max(0.35, (u.esp || 0.18) * 2) });
}
});
for (var F = 0; F + 1 < B.length; F++) {
var G = B[F + 1].t - B[F].t; if (G < 0.05) continue;
var H = n(u, G), I = (B[F].q[0] + B[F + 1].q[0]) / 2, J = (B[F].q[1] + B[F + 1].q[1]) / 2;
var K = 0.8; if (k(H, z) > G - 0.6 && D === false) { K = 0.8 + z * 1.25; D = true; } else D = false;
y.push({ t: "texto", x: d(I + x.up[0] * K), y: d(J + x.up[1] * K), h: z, s: H, ang: x.ang, ancora: "middle" });
}
return y;
}
c.registrar("cota", {
rotulo: "Cota",
normalizar: function (u, v) {
var w = g(u.x, 0), x = g(u.y, 0), y = j(u.pts, w, x), z = u.pos ? [w + g(u.pos[0], 0), x + g(u.pos[1], 0)] : null;
if (y.length < 2 || !z) return null;
v.modo = u.modo === "alinhada" || u.modo === "cadeia" ? u.modo : "linear";
v.dir = d(b.volta(g(u.dir, 0)));
v.escala = Math.max(0, Math.min(100000, g(u.escala, 0))); v.un = l[u.un] ? u.un : "m";
if (u.casas != null && isFinite(+u.casas)) v.casas = Math.round(h(+u.casas, 0, 4));
if (u.prefixo) v.prefixo = f(u.prefixo).slice(0, 20); if (u.sufixo) v.sufixo = f(u.sufixo).slice(0, 20); if (u.texto) v.texto = f(u.texto).slice(0, 60);
v.alt = d(h(g(u.alt, 2.2), 1, 10)); v.ponta = u.ponta === "seta" ? "seta" : "traco";
v.esp = d(h(g(u.esp, 0.18), 0.05, 2)); v.cor = i(u.cor, "#000000"); v.trac = false;
var A = m(y, z, v.dir), B = y.concat(A.q.map(function (D) { return D.q; }), [z]), C = b.caixa(B);
if (A.q[A.q.length - 1].t - A.q[0].t < 0.05) return null;
v.x = d(C.x); v.y = d(C.y); v.w = d(C.w); v.h = d(C.h);
v.pts = y.map(function (D) { return [d(D[0] - C.x), d(D[1] - C.y)]; }); v.pos = [d(z[0] - C.x), d(z[1] - C.y)];
return v;
},
primitivas: o
});
function p(u, v, w) {
var x = v[0], y = v[v.length - 1];
if (u === "alinhada") return b.angulo(x, y);
var z = b.caixa(v), A = w[0] < z.x ? z.x - w[0] : w[0] > z.x + z.w ? w[0] - z.x - z.w : 0, B = w[1] < z.y ? z.y - w[1] : w[1] > z.y + z.h ? w[1] - z.y - z.h : 0;
var C = B >= A ? 0 : 90;
if (!A && !B) C = z.w >= z.h ? 0 : 90;
if (C === 0 && z.w < 0.05) C = 90; else if (C === 90 && z.h < 0.05) C = 0;
return C;
}
function q(u) { return (u.linhas && u.linhas.length ? u.linhas : [""]); }
function r(u, v, w, x, y) {
var z = x / 0.716, A = 4;
w.forEach(function (C) { A = Math.max(A, k(C, z, y) + 1); });
var B = v[0] <= u[0] + 1e-6;
return { x0: B ? u[0] : u[0] - A, w: A, direita: B, fs: z, topo: u[1] - 0.8 - w.length * z * 1.2 };
}
function s(u) {
var v = (u.pts || []).map(function (E) { return [u.x + E[0], u.y + E[1]]; }); if (v.length < 3) return [];
var w = v[0], x = v[1], y = q(u), z = r(w, x, y, u.alt, u.negrito), A = [], B = u.cor || "#000000";
A.push({ t: "linha", p: [d(w[0] + (z.direita ? z.w : -z.w)), w[1], w[0], w[1]] });
A.push({ t: "linha", p: [w[0], w[1], x[0], x[1]] });
for (var C = 2; C < v.length; C++) {
A.push({ t: "linha", p: [x[0], x[1], v[C][0], v[C][1]] });
if (u.ponta === "ponto") A.push({ t: "circulo", x: v[C][0], y: v[C][1], r: d(u.cab * 0.22), cheio: true });
else if (u.ponta !== "nada") { var D = c.cabeca(x, v[C], u.cab, B); if (D) A.push(D); }
}
y.forEach(function (E, F) {
if (!E) return;
A.push({ t: "texto", x: d(z.direita ? w[0] + 0.5 : w[0] - 0.5), y: d(w[1] - 0.8 - (y.length - 1 - F) * z.fs * 1.2), h: d(z.fs), s: E, ancora: z.direita ? "start" : "end", negrito: u.negrito, italico: u.italico });
});
return A;
}
c.registrar("chamada", {
rotulo: "Chamada",
normalizar: function (u, v) {
var w = g(u.x, 0), x = g(u.y, 0), y = j(u.pts, w, x); if (y.length < 3) return null;
v.linhas = (u.linhas && u.linhas.length ? u.linhas : ["Texto"]).slice(0, 12).map(function (B) { return f(B).slice(0, 200); });
v.alt = d(h(g(u.alt, 2.5), 1, 20)); if (u.negrito) v.negrito = true; if (u.italico) v.italico = true;
v.cab = d(h(g(u.cab, 2.5), 0.8, 10)); v.ponta = u.ponta === "ponto" || u.ponta === "nada" ? u.ponta : "seta";
v.esp = d(h(g(u.esp, 0.25), 0.05, 2)); v.cor = i(u.cor, "#000000"); v.trac = false;
var z = r(y[0], y[1], v.linhas, v.alt, v.negrito), A = b.caixa(y.concat([[z.x0, z.topo], [z.x0 + z.w, y[0][1]]]));
v.x = d(A.x); v.y = d(A.y); v.w = d(A.w); v.h = d(A.h); v.pts = y.map(function (B) { return [d(B[0] - A.x), d(B[1] - A.y)]; });
return v;
},
primitivas: s
});
var t = { geometria: m, valorTexto: n, direcao: p, UNIDADES: l };
a.FolhaCota = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
