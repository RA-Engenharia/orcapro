/*RA:04887d39e0d785e926271f5492e78ccc:7763a0a7ffbda7fadc5a3fd0b00f0c24*/
(function (a) {
"use strict";
var b = 0.035;
function c(n, o) { var p = +n; return isFinite(p) ? p : o; }
function d(n) { var o = Math.sqrt(n[0] * n[0] + n[1] * n[1]); return o > 1e-12 ? [n[0] / o, n[1] / o] : null; }
function e(n) {
var o = String(n == null ? "" : n).toLowerCase();
return (o === "fim" || o === "direita" || o === "right" || o === "d") ? "fim" : "ini";
}
function f(n) {
n = n || {};
var o = d(n.dir || [1, 0]) || [1, 0], p = [-o[1], o[0]];
var q = n.centro || [0, 0], r = c(q[0], 0), s = c(q[1], 0);
var t = c(n.largura, 0), u = Math.max(0, c(n.espParede, 0)), v = c(n.espFolha, b);
if (!(v > 0)) v = b;
var w = c(n.abre, 1) < 0 ? -1 : 1, x = e(n.dobradica);
var y = String(n.tipo || "giro"), z = c(n.folhas, 0) === 2 ? 2 : 1, A = "";
if (y !== "giro" && y !== "giro-duplo" && y !== "correr") { A = "tipo de abertura \"" + y + "\" sem desenho próprio: giro simples"; y = "giro"; z = 1; }
if (y === "giro-duplo") z = 2;
if (y === "giro" && z === 2) y = "giro-duplo";
var B = { ok: false, tipo: y, folhas: [], arcos: [], linhas: [], aviso: A };
if (!(t > 0.05)) { B.aviso = "porta sem largura"; return B; }
B.ok = true;
function C(R, S) { return [r + o[0] * R + p[0] * S, s + o[1] * R + p[1] * S]; }
function D(R, S, T, U) { return [C(R, S), C(T, S), C(T, U), C(R, U)]; }
function E(R, S, T, U) {
var V = u / 2, W = S > R ? 1 : -1;
B.folhas.push(D(R, U * V, R + W * v, U * (V + T)));
B.arcos.push({ c: C(R, U * V), r: T, de: C(S, U * V), ate: C(R, U * (V + T)) });
}
var F = Math.max(0, Math.min(c(n.pivo, 0), t / 2));
function G(R, S, T) {
var U = S > R ? 1 : -1, V = R + U * F, W = Math.abs(S - V);
B.folhas.push(D(V - v / 2, -T * F, V + v / 2, T * W));
B.arcos.push({ c: C(V, 0), r: W, de: C(S, 0), ate: C(V, T * W) }, { c: C(V, 0), r: F, de: C(R, 0), ate: C(V, -T * F) });
}
function H(R, S, T) {
var U = Math.min(0.08, Math.abs(S - R) * 0.35), V = S > R ? 1 : -1;
var W = C(R, T), X = C(S, T), Y = C(S - V * U, T + U * 0.5), Z = C(S - V * U, T - U * 0.5);
B.linhas.push([W[0], W[1], X[0], X[1]], [X[0], X[1], Y[0], Y[1]], [X[0], X[1], Z[0], Z[1]]);
}
if (y === "giro") {
var I = x === "fim" ? t / 2 : -t / 2;
if (F > 0) G(I, -I, w); else E(I, -I, t, w);
if (n.vaivem && !F) { var J = u / 2; B.arcos.push({ c: C(I, -w * J), r: t, de: C(-I, -w * J), ate: C(I, -w * (J + t)) }); }
} else if (y === "giro-duplo") {
var K = t / 2;
if (F > 0) { G(-t / 2, 0, w); G(t / 2, 0, w); } else { E(-t / 2, 0, K, w); E(t / 2, 0, K, w); }
if (n.vaivem && !F) {
var L = u / 2;
[-t / 2, t / 2].forEach(function (R) { B.arcos.push({ c: C(R, -w * L), r: K, de: C(0, -w * L), ate: C(R, -w * (L + K)) }); });
}
} else {
var M = w * (u / 2 + 0.12);
if (n.correm && n.correm.length) {
n.correm.forEach(function (R) { B.folhas.push(D(R.x - R.w / 2, R.z - v / 2, R.x + R.w / 2, R.z + v / 2)); if (R.d) H(R.x - R.d * R.w * 0.3, R.x + R.d * R.w * 0.3, M); });
} else if (z === 2) {
var N = t / 2 + 0.025, O = v * 0.6;
B.folhas.push(D(-t / 2, -O - v / 2, -t / 2 + N, -O + v / 2));
B.folhas.push(D(t / 2 - N, O - v / 2, t / 2, O + v / 2));
H(-t / 2 + N * 0.2, -t / 2 + N * 0.8, M);
H(t / 2 - N * 0.2, t / 2 - N * 0.8, M);
} else {
var P = w * (u / 2 + 0.005 + v / 2), Q = x === "fim" ? 1 : -1;
B.folhas.push(D(-t / 2 - 0.025, P - v / 2, t / 2 + 0.025, P + v / 2));
H(-Q * t * 0.3, Q * t * 0.3, M);
}
}
return B;
}
function g(n, o, p) {
n = n || {}; o = o || {}; p = p || {};
var q = o.valores || {}, r = o.solidos || [];
var s = (String(n.id || "") + " " + String(n.nome || "") + " " + String(n.descricao || "")).toLowerCase();
var t = r.filter(function (F) { return F && F.forma === "caixa" && /^folha/i.test(String(F.nome || "")); });
var u = r.filter(function (F) { return F && /ma[cç]aneta|puxador/i.test(String(F.nome || "")); })[0];
var v = /correr/.test(s) ? "correr" : (/(2 ?f\b|2 folhas|duas folhas)/.test(s) || (t.length === 2 && !/correr/.test(s)) ? "giro-duplo" : "giro");
var w = v === "giro" ? 1 : (v === "giro-duplo" ? 2 : (t.length === 1 ? 1 : 2));
var x = c(q.Folha_larg, 0) > 0 ? c(q.Folha_larg, 0) : (c(q.Largura, 0) > 0 ? c(q.Largura, 0) : (o.abertura ? c(o.abertura.largura, 0) : 0));
var y = v === "correr" && t.length > 2 ? t.map(function (F) {
var G = (o.partesMoveis || []).filter(function (H) { return H.movimento === "translacao" && (H.solidos || []).indexOf(String(F.id)) >= 0; })[0];
return { x: c(F.x, 0), z: c(F.z, 0), w: c(F.dx, 0), d: G && G.vetor ? (G.vetor[0] < 0 ? -1 : 1) : 0 };
}) : null;
var z = c(q.Espessura_folha, 0) > 0 ? c(q.Espessura_folha, 0) : (t[0] && t[0].dz > 0 && t[0].dz < 0.2 ? t[0].dz : b);
var A = c(p.Espessura_parede, 0) > 0 ? c(p.Espessura_parede, 0) : c(q.Espessura_parede, 0.15);
var B = -1, C = p.Abre_para_fora != null ? p.Abre_para_fora : q.Abre_para_fora;
if (C != null) B = (C === true || C === 1 || C === "1" || String(C).toLowerCase() === "true" || String(C).toLowerCase() === "sim") ? 1 : -1;
else if (t[0] && Math.abs(c(t[0].z, 0)) > 1e-4) B = t[0].z > 0 ? 1 : -1;
var D = "ini", E = p.Dobradica != null ? p.Dobradica : (p.Mao != null ? p.Mao : null);
if (E != null && String(E).trim() !== "") D = e(E);
else if (u && Math.abs(c(u.x, 0)) > 1e-4) D = u.x > 0 ? "ini" : "fim";
if (p.Mao_direita === true || p.Dobradica_direita === true) D = "fim";
return { tipo: v, folhas: w, dobradica: D, abre: B, largura: x, espFolha: z, espParede: A,
folhaIds: t.map(function (F) { return F.id; }), pivo: v !== "correr" && c(q.Pivo_dist, 0) > 0 ? c(q.Pivo_dist, 0) : 0, correm: y };
}
function h(n) {
var o = String(n == null ? "" : n).toUpperCase().replace(/^\./, "").replace(/\.$/, "");
var p = { tipo: "giro", folhas: 1, mao: "esquerda", vaivem: false, aproximado: false, op: o || "NOTDEFINED" };
if (/^SINGLE_SWING_(LEFT|RIGHT)$/.test(o)) p.mao = /RIGHT/.test(o) ? "direita" : "esquerda";
else if (/^DOUBLE_SWING_(LEFT|RIGHT)$/.test(o)) { p.mao = /RIGHT/.test(o) ? "direita" : "esquerda"; p.vaivem = true; }
else if (/^DOUBLE_DOOR_SINGLE_SWING/.test(o)) { p.tipo = "giro-duplo"; p.folhas = 2; }
else if (o === "DOUBLE_DOOR_DOUBLE_SWING") { p.tipo = "giro-duplo"; p.folhas = 2; p.vaivem = true; }
else if (/^SLIDING_TO_(LEFT|RIGHT)$/.test(o)) { p.tipo = "correr"; p.mao = /RIGHT/.test(o) ? "direita" : "esquerda"; }
else if (o === "DOUBLE_DOOR_SLIDING") { p.tipo = "correr"; p.folhas = 2; }
else if (/^SWING_FIXED_(LEFT|RIGHT)$/.test(o)) p.mao = /RIGHT/.test(o) ? "direita" : "esquerda";
else p.aproximado = true;
return p;
}
function i(n, o, p) {
var q = d(n || [1, 0]) || [1, 0], r = d(o || [-q[1], q[0]]) || [-q[1], q[0]];
var s = [r[1], -r[0]], t = s[0] * q[0] + s[1] * q[1];
var u = t > 0 ? "fim" : "ini";
return String(p || "esquerda") === "direita" ? (u === "fim" ? "ini" : "fim") : u;
}
function j(n, o, p, q) {
var r = d(o || [1, 0]) || [1, 0], s = [-r[1], r[0]], t = d(p || s) || s;
var u = Infinity, v = -Infinity, w = Infinity, x = -Infinity;
(n || []).forEach(function (B) {
var C = B[0] * r[0] + B[1] * r[1], D = B[0] * s[0] + B[1] * s[1];
if (C < u) u = C; if (C > v) v = C; if (D < w) w = D; if (D > x) x = D;
});
if (!(v > u)) return null;
var y = h(q), z = (u + v) / 2, A = (w + x) / 2;
return { centro: [r[0] * z + s[0] * A, r[1] * z + s[1] * A], dir: r, largura: v - u, espParede: Math.max(0, x - w),
espFolha: b, dobradica: i(r, t, y.mao), abre: (t[0] * s[0] + t[1] * s[1]) < 0 ? -1 : 1,
tipo: y.tipo, folhas: y.folhas, vaivem: y.vaivem, aproximado: y.aproximado, op: y.op };
}
function k(n) {
var o = [];
(n.folhas || []).forEach(function (p) { p.forEach(function (q) { o.push(q); }); });
(n.arcos || []).forEach(function (p) {
o.push(p.de, p.ate);
var q = (p.de[0] + p.ate[0]) / 2 - p.c[0], r = (p.de[1] + p.ate[1]) / 2 - p.c[1], s = Math.sqrt(q * q + r * r) || 1;
o.push([p.c[0] + q / s * p.r, p.c[1] + r / s * p.r]);
});
(n.linhas || []).forEach(function (p) { o.push([p[0], p[1]], [p[2], p[3]]); });
return o;
}
function l(n) { return ((n.de[0] - n.c[0]) * (n.ate[1] - n.c[1]) - (n.de[1] - n.c[1]) * (n.ate[0] - n.c[0])) > 0; }
var m = { ESP_FOLHA: b, gerar: f, daFamilia: g, daIfc: h, ladoIfc: i, entradaIfc: j, pontos: k, positivo: l };
a.SimboloPorta = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
