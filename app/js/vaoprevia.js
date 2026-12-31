/*RA:a13a670d44c9988032eebb8777158876:6e350a6256997c206aa12c60fcaa1ab8*/
(function (a) {
"use strict";
function b(q, r) { if (a[q]) return a[q]; if (typeof require === "function") { try { return require(r); } catch (s) {} } return null; }
function c() { return b("EsquadriaReal", "./esquadriareal.js"); }
function d() { return b("SimboloPorta", "./simboloporta.js"); }
function e(q) { return Array.isArray(q) ? q : []; }
function f(q, r) { var s = +q; return q != null && q !== "" && isFinite(s) ? s : r; }
function g(q) { return Math.round(q * 1e5) / 1e5; }
function h(q, r) {
if (!(q.y <= r && q.y + q.dy >= r)) return null;
var s = f(q.rot, 0) * Math.PI / 180, t = Math.cos(s), u = Math.sin(s), v = q.dx / 2, w = q.dz / 2;
return [[-v, -w], [v, -w], [v, w], [-v, w]].map(function (x) { return [q.x + x[0] * t + x[1] * u, q.z - x[0] * u + x[1] * t]; });
}
var i = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function j(q, r, s) {
var t = JSON.stringify(s || {}), u = i ? i.get(r) : null; if (u && u.k === t) return u.o;
var v = c(), w = d(), x = r.abertura || {}, y = f(x.largura, 0.8) / 2, z = f(s && s.Espessura_parede, f(r.valores && r.valores.Espessura_parede, 0.15)) / 2;
var A = f(x.profundidade, 0) > 0 && 2 * z - x.profundidade >= 0.005 ? z - x.profundidade : -z;
var B = f(x.deslocX, 0), C = B - y, D = B + y;
var E = { vao: [[C, A], [D, A], [D, z], [C, z]], cortes: [], folhas: [], arcos: [], linhas: A > -z ? [[C, A, D, A]] : [], ferragem: [] };
if (e(r.linhasPlanta).length) {
for (var F = 0; F + 3 < r.linhasPlanta.length; F += 4) E.linhas.push(r.linhasPlanta.slice(F, F + 4));
} else {
var G = v && r.esquadria ? v.planta(r) : null, H = null, I = {};
if (q && q.categoria === "porta" && w) {
var J = w.daFamilia(q, r, s || {});
H = w.gerar({ centro: [0, 0], dir: [1, 0], largura: J.largura, espParede: J.espParede, espFolha: J.espFolha, dobradica: J.dobradica, abre: J.abre, tipo: J.tipo, folhas: J.folhas, pivo: J.pivo, correm: J.correm });
if (H.ok) J.folhaIds.forEach(function (M) { I[M] = 1; }); else H = null;
}
if (G) { E.cortes = G.cortes.map(function (M) { return { pts: M.pts, vidro: !!M.vidro }; }); E.linhas = E.linhas.concat(G.linhas); }
else {
var K = f(x.peitoril, 0), L = K + f(x.altura, 2.1) * (K > 0.05 ? 0.4 : 0.57);
e(r.solidos).forEach(function (M) {
if (I[M.id] || M.marca) return;
var N = /vidro/i.test(String(M.material || ""));
if (M.forma === "caixa") { var O = h(M, L); if (O) E.cortes.push({ pts: O, vidro: N }); }
else if (M.forma === "malha" && v) v.cortar({ v: M.v, f: M.f, x: f(M.x, 0), y: f(M.y, 0), z: f(M.z, 0) }, L).forEach(function (P) { E.cortes.push({ pts: P, vidro: N }); });
});
}
if (H) {
if (!(G && H.tipo === "correr")) E.folhas = H.folhas;
E.arcos = H.arcos; E.linhas = E.linhas.concat(H.linhas);
if (G) E.ferragem = v.aberta(r) || [];
}
}
if (i) i.set(r, { k: t, o: E });
return E;
}
function k(q, r, s, t) {
if (!r || !t) return null;
var u = j(q, r, s), v = Math.cos(t.rotY || 0), w = Math.sin(t.rotY || 0);
function x(y) { return [t.x + y[0] * v + y[1] * w, t.z - y[0] * w + y[1] * v]; }
return {
vao: u.vao.map(x), folhas: u.folhas.map(function (y) { return y.map(x); }), ferragem: u.ferragem.map(function (y) { return y.map(x); }),
cortes: u.cortes.map(function (y) { return { pts: y.pts.map(x), vidro: y.vidro }; }),
arcos: u.arcos.map(function (y) { return { c: x(y.c), r: y.r, de: x(y.de), ate: x(y.ate) }; }),
linhas: u.linhas.map(function (y) { return x([y[0], y[1]]).concat(x([y[2], y[3]])); })
};
}
function l(q) { return "M" + q.map(function (r) { return g(r[0]) + " " + g(r[1]); }).join("L") + "Z"; }
function m(q) {
if (!q) return null;
var r = d();
return {
vao: l(q.vao), ombreiras: "M" + [q.vao[0], q.vao[3]].map(function (s) { return g(s[0]) + " " + g(s[1]); }).join("L") + "M" + [q.vao[1], q.vao[2]].map(function (s) { return g(s[0]) + " " + g(s[1]); }).join("L"),
corte: q.cortes.filter(function (s) { return !s.vidro; }).map(function (s) { return l(s.pts); }).join(""),
vidro: q.cortes.filter(function (s) { return s.vidro; }).map(function (s) { return l(s.pts); }).join(""),
folha: q.folhas.map(l).join(""), ferragem: q.ferragem.map(l).join(""),
arco: q.arcos.map(function (s) { return "M" + g(s.de[0]) + " " + g(s.de[1]) + "A" + g(s.r) + " " + g(s.r) + " 0 0 " + (r.positivo(s) ? 1 : 0) + " " + g(s.ate[0]) + " " + g(s.ate[1]); }).join(""),
linha: q.linhas.map(function (s) { return "M" + g(s[0]) + " " + g(s[1]) + "L" + g(s[2]) + " " + g(s[3]); }).join("")
};
}
var n = typeof WeakMap !== "undefined" ? new WeakMap() : null;
function o(q, r, s) {
s = s < 0 ? -1 : 1;
var t = n ? n.get(r) : null; if (t && t[s]) return t[s];
var u = c(), v = u && r && r.esquadria ? u.solidos(r) : null, w = [];
(v || e(r && r.solidos)).forEach(function (x) {
var y = /vidro/i.test(String(x.material || "")), z = "", A = "", B = -Infinity, C = Infinity, D;
if (x.marca) return;
if (x.forma === "caixa") {
var E = f(x.rot, 0) * Math.PI / 180, F = (Math.abs(x.dx * Math.cos(E)) + Math.abs(x.dz * Math.sin(E))) / 2, G = (Math.abs(x.dx * Math.sin(E)) + Math.abs(x.dz * Math.cos(E))) / 2, H = x.x * s;
B = x.z * s + G; z = l([[H - F, x.y], [H + F, x.y], [H + F, x.y + x.dy], [H - F, x.y + x.dy]]); A = z;
} else if (x.forma === "malha" && x.v && x.f) {
var I = x.v, J = x.f, K = f(x.x, 0), L = f(x.y, 0), M = f(x.z, 0);
for (D = 2; D < I.length; D += 3) { var N = (I[D] + M) * s; if (N > B) B = N; if (N < C) C = N; }
for (D = 0; D < J.length; D += 3) {
var O = J[D] * 3, P = J[D + 1] * 3, Q = J[D + 2] * 3;
var R = (I[P] - I[O]) * (I[Q + 1] - I[O + 1]) - (I[P + 1] - I[O + 1]) * (I[Q] - I[O]);
if (R * s < 1e-7) continue;
z += l([[(I[O] + K) * s, I[O + 1] + L], [(I[P] + K) * s, I[P + 1] + L], [(I[Q] + K) * s, I[Q + 1] + L]]);
}
var S = (B + C) / 2, T = x.linhas || [];
for (D = 0; D + 5 < T.length; D += 6) {
if ((T[D + 2] + M) * s < S - 1e-6 || (T[D + 5] + M) * s < S - 1e-6) continue;
if (Math.abs(T[D] - T[D + 3]) + Math.abs(T[D + 1] - T[D + 4]) < 0.001) continue;
A += "M" + g((T[D] + K) * s) + " " + g(T[D + 1] + L) + "L" + g((T[D + 3] + K) * s) + " " + g(T[D + 4] + L);
}
} else return;
if (z) w.push({ id: x.id, d: z, linhas: A, vidro: y, topo: B });
});
w.sort(function (x, y) { return x.topo - y.topo; });
if (n) { t = t || {}; t[s] = w; n.set(r, t); }
return w;
}
var p = { planta: k, caminhos: m, frente: o, local: j };
a.VaoPrevia = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
