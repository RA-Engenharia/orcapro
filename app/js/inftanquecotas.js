/*RA:129809d3cc7839a47488264ea18b94b7:de7bfdd83e4aa4e6127dfa1cb9e90edd*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function c(n) { return typeof n === "number" && isFinite(n); }
function d(n) { return c(n) ? n.toFixed(2).replace(".", ",") : "—"; }
function e(n) { return String(n).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function f(n, o, p, q) {
var r = [], s = false; q = q || 4000;
if (!(p > 0) || !o || !n) return { pts: r, truncado: false };
var t = Math.ceil(o[0] / p - 1e-9), u = Math.floor(o[2] / p + 1e-9), v = Math.ceil(o[1] / p - 1e-9), w = Math.floor(o[3] / p + 1e-9), x, y;
for (x = t; x <= u && !s; x++) for (y = v; y <= w; y++) {
if (r.length >= q) { s = true; break; }
var z = x * p, A = y * p, B = n(z, A); if (c(B)) r.push({ x: z, z: A, y: B });
}
return { pts: r, truncado: s };
}
function g(n, o) {
o = o == null ? 2 : o; var p = [];
return n.map(function (q) {
for (var r = 0; r < p.length; r++) { var s = p[r]; if (q.x < s.x + s.w + o && s.x < q.x + q.w + o && q.y < s.y + s.h + o && s.y < q.y + q.h + o) return false; }
p.push(q); return true;
});
}
function h(n, o, p) {
if (!n || n.length < 3) return null;
var q = 0, r = 0, s, t = 0;
n.forEach(function (v) { q += v[0]; r += v[1]; }); q /= n.length; r /= n.length;
if (o && Math.hypot(o[0] - q, o[1] - r) > 1e-6) { var u = Math.hypot(o[0] - q, o[1] - r); s = [(o[0] - q) / u, (o[1] - r) / u]; }
else if (c(p)) s = [Math.cos(p * Math.PI / 180), Math.sin(p * Math.PI / 180)];
else return null;
n.forEach(function (v) { t = Math.max(t, Math.abs((v[0] - q) * s[0] + (v[1] - r) * s[1])); }); t += 2;
return [[q - s[0] * t, r - s[1] * t], [q + s[0] * t, r + s[1] * t]];
}
function i(n, o, p, q) {
var r = Math.hypot(p[0] - o[0], p[1] - o[1]), s = b("InfEixo", "./infeixo.js"), t = b("InfEixoPerfil", "./infeixoperfil.js"), u = b("BimTerreno", "./bimterreno.js"), v = [], w = [], x = "";
if (!n || !n.ok) return { ok: false, motivo: "Sem terreno (superfície)." };
if (!(r > 1e-6)) return { ok: false, motivo: "A linha de perfil tem comprimento zero." };
q = q > 0 ? q : Math.max(1, r / 40);
if (s && t) {
var y = s.calcular({ pis: [{ x: o[0], z: o[1] }, { x: p[0], z: p[1] }], estacaInicial: 0, estaca: q }), z = y && y.ok ? t.perfilTerreno(y, n, { passo: q }) : null;
if (z && z.ok) { z.pontos.forEach(function (I) { if (c(I.y)) v.push({ s: I.s, y: I.y, x: I.x, z: I.z }); }); w = z.fora || []; x = "InfEixoPerfil.perfilTerreno (INF-3): cota exata nos cruzamentos com a triangulação"; }
}
if (!v.length && u) {
var A = Math.max(2, Math.ceil(r / q)), B;
for (B = 0; B <= A; B++) { var C = B / A, D = o[0] + (p[0] - o[0]) * C, E = o[1] + (p[1] - o[1]) * C, F = u.cota(n, D, E); if (c(F)) v.push({ s: r * C, y: F, x: D, z: E }); }
x = "amostragem a cada " + q + " m (BimTerreno.cota)";
}
if (!v.length) return { ok: false, motivo: "A linha fica fora da superfície do terreno." };
var G = v[0], H = v[0]; v.forEach(function (I) { if (I.y < G.y) G = I; if (I.y > H.y) H = I; });
return { ok: true, pontos: v, L: r, min: { s: G.s, y: G.y }, max: { s: H.s, y: H.y }, fora: w, motor: x, p0: o, p1: p };
}
function j(n, o, p) {
if (!n || n.length < 3) return null;
var q = 0, r, s = n.length; for (r = 0; r < s; r++) { var t = n[r], u = n[(r + 1) % s]; q += t[0] * u[1] - u[0] * t[1]; }
var v = q >= 0 ? 1 : -1, w = 0, x = 1, y = p[0] - o[0], z = p[1] - o[1];
for (r = 0; r < s; r++) {
var A = n[r], B = n[(r + 1) % s], C = B[0] - A[0], D = B[1] - A[1];
var E = v * (C * (o[1] - A[1]) - D * (o[0] - A[0])), F = v * (C * z - D * y);
if (Math.abs(F) < 1e-12) { if (E < -1e-9) return null; continue; }
var G = -E / F; if (F > 0) { if (G > w) w = G; } else { if (G < x) x = G; }
if (w > x) return null;
}
return [w, x];
}
function k(n, o, p) {
var q = { per: n, fundo: null, na: null, zc: null };
if (!n || !n.ok || !o) return q;
var r = n.p0, s = n.p1, t = n.L, u = j(o.F, r, s);
if (u && o.pf) { var v = function (x) { return o.pf.a + o.pf.b * (r[0] + (s[0] - r[0]) * x) + o.pf.c * (r[1] + (s[1] - r[1]) * x); }; q.fundo = { s0: u[0] * t, s1: u[1] * t, y0: v(u[0]), y1: v(u[1]) }; }
var w = j(p && p.length >= 3 ? p : o.F, r, s); if (w && c(o.NA)) q.na = { s0: w[0] * t, s1: w[1] * t, y: o.NA };
if (c(o.Zc)) q.zc = o.Zc;
return q;
}
function l(n, o) {
o = o || {}; var p = n && n.per; if (!p || !p.ok) return "";
var q = o.w || 640, r = o.h || 320, s = 56, t = 18, u = 18, v = 42, w = [], x = p.L;
p.pontos.forEach(function (K) { w.push(K.y); });
if (n.fundo) w.push(n.fundo.y0, n.fundo.y1); if (n.na) w.push(n.na.y); if (c(n.zc)) w.push(n.zc);
var y = Math.min.apply(null, w), z = Math.max.apply(null, w), A = Math.max(0.2, (z - y) * 0.08); y -= A; z += A;
function B(K) { return s + (K / x) * (q - s - t); } function C(K) { return r - v - ((K - y) / (z - y)) * (r - u - v); }
var D = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + q + " " + r + "' width='" + q + "' height='" + r + "' id='it-perfil-svg' data-min='" + p.min.y.toFixed(3) + "' data-max='" + p.max.y.toFixed(3) + "' style='background:#fff;border:1px solid #cfe1e8;border-radius:6px;font:11px Segoe UI,Arial,sans-serif;max-width:100%;height:auto'>";
var E, F = 5;
for (E = 0; E <= F; E++) { var G = y + (z - y) * E / F; D += "<line x1='" + s + "' y1='" + C(G).toFixed(1) + "' x2='" + (q - t) + "' y2='" + C(G).toFixed(1) + "' stroke='#e3ecf0'/><text x='" + (s - 4) + "' y='" + (C(G) + 3).toFixed(1) + "' text-anchor='end' fill='#47606b'>" + d(G) + "</text>"; }
for (E = 0; E <= F; E++) { var H = x * E / F; D += "<line x1='" + B(H).toFixed(1) + "' y1='" + (r - v) + "' x2='" + B(H).toFixed(1) + "' y2='" + (r - v + 4) + "' stroke='#47606b'/><text x='" + B(H).toFixed(1) + "' y='" + (r - v + 16) + "' text-anchor='middle' fill='#47606b'>" + H.toFixed(1).replace(".", ",") + "</text>"; }
D += "<text x='" + ((s + q - t) / 2) + "' y='" + (r - 6) + "' text-anchor='middle' fill='#16313c'>distância ao longo da linha (m)</text><text x='12' y='" + ((u + r - v) / 2) + "' transform='rotate(-90 12 " + ((u + r - v) / 2) + ")' text-anchor='middle' fill='#16313c'>cota (m)</text>";
var I = p.pontos.map(function (K) { return B(K.s).toFixed(1) + "," + C(K.y).toFixed(1); }).join(" ");
D += "<g id='pf-terreno'><polygon points='" + B(p.pontos[0].s).toFixed(1) + "," + (r - v) + " " + I + " " + B(p.pontos[p.pontos.length - 1].s).toFixed(1) + "," + (r - v) + "' fill='#ead9b8' opacity='.7'/><polyline points='" + I + "' fill='none' stroke='#7d5a2c' stroke-width='2'/></g>";
if (c(n.zc)) D += "<g id='pf-crista'><line x1='" + s + "' y1='" + C(n.zc).toFixed(1) + "' x2='" + (q - t) + "' y2='" + C(n.zc).toFixed(1) + "' stroke='#b8860b' stroke-width='1.4' stroke-dasharray='2 3'/><text x='" + (q - t - 2) + "' y='" + (C(n.zc) - 4).toFixed(1) + "' text-anchor='end' fill='#b8860b'>crista " + d(n.zc) + " m</text></g>";
if (n.na) D += "<g id='pf-na'><line x1='" + B(n.na.s0).toFixed(1) + "' y1='" + C(n.na.y).toFixed(1) + "' x2='" + B(n.na.s1).toFixed(1) + "' y2='" + C(n.na.y).toFixed(1) + "' stroke='#1f6fa0' stroke-width='2' stroke-dasharray='5 3'/><text x='" + B(n.na.s1).toFixed(1) + "' y='" + (C(n.na.y) - 4).toFixed(1) + "' text-anchor='end' fill='#1f6fa0'>NA " + d(n.na.y) + " m</text></g>";
if (n.fundo) D += "<g id='pf-fundo'><line x1='" + B(n.fundo.s0).toFixed(1) + "' y1='" + C(n.fundo.y0).toFixed(1) + "' x2='" + B(n.fundo.s1).toFixed(1) + "' y2='" + C(n.fundo.y1).toFixed(1) + "' stroke='#0f5a73' stroke-width='3'/><text x='" + ((B(n.fundo.s0) + B(n.fundo.s1)) / 2).toFixed(1) + "' y='" + (C((n.fundo.y0 + n.fundo.y1) / 2) + 14).toFixed(1) + "' text-anchor='middle' fill='#0f5a73'>fundo " + d(n.fundo.y0) + " → " + d(n.fundo.y1) + " m</text></g>";
function J(K, L, M, N, O) { return "<g id='" + K + "'><circle cx='" + B(L.s).toFixed(1) + "' cy='" + C(L.y).toFixed(1) + "' r='4' fill='" + N + "' stroke='#fff'/><text x='" + Math.min(Math.max(B(L.s), s + 40), q - t - 40).toFixed(1) + "' y='" + (C(L.y) + O).toFixed(1) + "' text-anchor='middle' fill='" + N + "' font-weight='700'>" + M + " " + d(L.y) + " m</text></g>"; }
D += J("pf-min", p.min, "mín", "#a01f1f", 16) + J("pf-max", p.max, "máx", "#1d6b32", -8);
return D + "</svg>";
}
var m = { VERSAO: 1, gradeCotas: f, semSobreposicao: g, linhaPeloDreno: h, perfilLinha: i, recorte: j, perfilDados: k, perfilSvg: l };
a.InfTanqueCotas = m; if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
