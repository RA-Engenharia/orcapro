/*RA:92e0d4cf16c81070f65c7a3eabb1f6dd:72fecabb98ef6394afd89282a6681f38*/
(function (a) {
"use strict";
var b = a.FolhaDesenho, c = a.FolhaGeom;
if (!b || !c) return;
var d = c.r3, e = 600;
function f(y) { return y == null ? "" : String(y); }
function g(y, z) { var A = +y; return isFinite(A) ? A : z; }
function h(y, z) { y = f(y); return /^#[0-9a-fA-F]{6}$/.test(y) ? y.toLowerCase() : z; }
function i(y, z, A) { return Math.max(z, Math.min(A, y)); }
function j(y) { return f(y).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(y) { return String(d(y)); }
function l(y) {
var z = [];
(y && y.length ? y : []).forEach(function (A) { if (z.length < e && A && isFinite(+A[0]) && isFinite(+A[1])) z.push([+A[0], +A[1]]); });
return z;
}
function m(y, z) { z.esp = d(i(g(y.esp, 0.35), 0.05, 5)); z.cor = h(y.cor, "#000000"); z.trac = y.trac === true; }
function n(y, z, A) {
var B = A || c.caixa(z);
y.x = d(B.x); y.y = d(B.y); y.w = d(B.w); y.h = d(B.h); y.pts = z.map(function (C) { return [d(C[0] - B.x), d(C[1] - B.y)]; });
return y;
}
function o(y) { return (y.pts || []).map(function (z) { return [d(y.x + z[0]), d(y.y + z[1])]; }); }
function p(y) { var z = g(y.x, 0), A = g(y.y, 0); return l(y.pts).map(function (B) { return [z + B[0], A + B[1]]; }); }
function q(y) { var z = []; y.forEach(function (A) { var B = z[z.length - 1]; if (!B || c.dist(B, A) > 0.01) z.push(A); }); return z; }
var r = {};
r.polilinha = {
rotulo: "Polilinha",
normalizar: function (y, z) {
var A = q(p(y)); if (A.length < 2) return null;
m(y, z); z.fechada = y.fechada === true && A.length > 2; z.preench = z.fechada ? h(y.preench, "") : "";
return n(z, A);
},
primitivas: function (y) { return [{ t: "poli", pts: o(y), fechada: !!y.fechada, preench: y.preench || "" }]; }
};
r.arco = {
rotulo: "Arco",
normalizar: function (y, z) {
var A = p(y); if (A.length !== 3) return null;
var B = c.arco3(A[0], A[1], A[2]); if (!B) return null;
m(y, z);
return n(z, A, c.caixaArco(B));
},
primitivas: function (y) { var z = o(y), A = c.arco3(z[0], z[1], z[2]); return A ? [{ t: "arco", x: A.x, y: A.y, r: A.r, a0: A.a0, a1: A.a1 }] : []; }
};
function s(y, z, A) { var B = A * Math.PI / 180, C = Math.cos(B), D = Math.sin(B); return [Math.sqrt(y * y * C * C + z * z * D * D), Math.sqrt(y * y * D * D + z * z * C * C)]; }
function t(y, z, A, B, C, D) {
var E = C * Math.PI / 180, F = Math.cos(E), G = Math.sin(E), H = [];
for (var I = 0; I < D; I++) { var J = 2 * Math.PI * I / D, K = A * Math.cos(J), L = B * Math.sin(J); H.push([d(y + K * F - L * G), d(z - (K * G + L * F))]); }
return H;
}
r.elipse = {
rotulo: "Elipse",
normalizar: function (y, z) {
var A = g(y.rx, g(y.w, 0) / 2), B = g(y.ry, g(y.h, 0) / 2); if (!(A >= 0.5 && B >= 0.5)) return null;
m(y, z); z.rx = d(A); z.ry = d(B); z.ang = d(c.volta(g(y.ang, 0))); z.preench = h(y.preench, "");
var C = s(z.rx, z.ry, z.ang), D = y.cx != null ? g(y.cx, 0) : g(y.x, 0) + g(y.w, 2 * C[0]) / 2, E = y.cy != null ? g(y.cy, 0) : g(y.y, 0) + g(y.h, 2 * C[1]) / 2;
z.x = d(D - C[0]); z.y = d(E - C[1]); z.w = d(2 * C[0]); z.h = d(2 * C[1]);
return z;
},
primitivas: function (y) {
var z = y.x + y.w / 2, A = y.y + y.h / 2, B = t(z, A, y.rx, y.ry, y.ang || 0, 96);
return [{ t: "poli", pts: B, fechada: true, preench: y.preench || "", curva: true, centro: [d(z), d(A)] }];
}
};
r.poligono = {
rotulo: "Polígono regular",
normalizar: function (y, z) {
var A = g(y.r, Math.max(g(y.w, 0), g(y.h, 0)) / 2); if (!(A >= 0.5)) return null;
m(y, z); z.lados = Math.round(i(g(y.lados, 6), 3, 64)); z.r = d(A); z.ang = d(c.volta(g(y.ang, 90))); z.preench = h(y.preench, "");
var B = y.cx != null ? g(y.cx, 0) : g(y.x, 0) + g(y.w, 2 * A) / 2, C = y.cy != null ? g(y.cy, 0) : g(y.y, 0) + g(y.h, 2 * A) / 2;
z.x = d(B - A); z.y = d(C - A); z.w = z.h = d(2 * A);
return z;
},
primitivas: function (y) {
var z = [y.x + y.w / 2, y.y + y.h / 2], A = [];
for (var B = 0; B < y.lados; B++) A.push(c.polar(z, y.r, (y.ang || 0) + 360 * B / y.lados));
return [{ t: "poli", pts: A, fechada: true, preench: y.preench || "" }];
}
};
function u(y, z, A, B) {
var C = c.dist(y, z); if (C < 0.01) return null;
var D = (z[0] - y[0]) / C, E = (z[1] - y[1]) / C, F = z[0] - D * A, G = z[1] - E * A, H = A * 0.3;
return { t: "poli", pts: [[d(z[0]), d(z[1])], [d(F - E * H), d(G + D * H)], [d(F + E * H), d(G - D * H)]], fechada: true, preench: B, trac: false, ponta: true };
}
r.seta = {
rotulo: "Seta",
normalizar: function (y, z) {
var A = q(p(y)); if (A.length < 2) return null;
m(y, z); z.cab = d(i(g(y.cab, 3), 0.8, 15)); z.ambas = y.ambas === true;
return n(z, A);
},
primitivas: function (y) {
var z = o(y), A = z.length, B = [{ t: "poli", pts: z, fechada: false }], C = u(z[A - 2], z[A - 1], y.cab, y.cor || "#000000");
if (C) B.push(C);
if (y.ambas) { var D = u(z[1], z[0], y.cab, y.cor || "#000000"); if (D) B.push(D); }
return B;
}
};
r.hachura = {
rotulo: "Hachura",
normalizar: function (y, z) {
var A = q(p(y)); if (A.length < 3) return null;
m(y, z); z.esp = d(i(g(y.esp, 0.13), 0.05, 2));
z.padrao = c.PADROES[y.padrao] ? y.padrao : "Diagonal ascendente"; z.fator = d(i(g(y.fator, 1), 0.25, 8)); z.angulo = d(i(g(y.angulo, 0), -180, 180));
z.borda = y.borda !== false; z.trac = false;
return n(z, A);
},
primitivas: function (y) {
var z = o(y), A = c.hachura(y.padrao, z, y.fator, y.angulo), B = [], C = y.cor || "#000000";
if (A.solido || A.cinza) B.push({ t: "poli", pts: z, fechada: true, preench: A.cinza ? "#c8c8c8" : C, semTraco: true });
A.linhas.forEach(function (D) { B.push({ t: "linha", p: D, motivo: true }); });
A.polis.forEach(function (D) { B.push({ t: "poli", pts: D, fechada: false, motivo: true }); });
A.pontos.forEach(function (D) { B.push({ t: "circulo", x: D.x, y: D.y, r: D.r, cheio: true, motivo: true }); });
if (y.borda) B.push({ t: "poli", pts: z, fechada: true, esp: Math.max(0.25, y.esp) });
else B.push({ t: "poli", pts: z, fechada: true, so: "encaixe" });
return B;
}
};
function v(y, z, A) {
A = A || {}; var B = A.x || 0, C = A.y || 0, D = "", E = "", F = y.cor || "#000000", G = y.esp || 0.35;
function H(K) { return K.map(function (L) { return k(L[0] - B) + "," + k(L[1] - C); }).join(" "); }
function I(K) {
if (K.semTraco) return ' stroke="none"';
var L = K.esp || G, M = y.trac && K.trac !== false;
if (K.dash) return ' stroke="' + (K.cor || F) + '" stroke-width="' + k(L) + '" stroke-dasharray="' + j(K.dash) + '"';
return ' stroke="' + (K.cor || F) + '" stroke-width="' + k(K.ponta ? Math.min(L, 0.25) : L) + '"' + (M ? ' stroke-dasharray="' + k(Math.max(2, L * 6)) + " " + k(Math.max(1, L * 3)) + '"' : "") + ' stroke-linejoin="round" stroke-linecap="butt"';
}
var J = ' stroke="transparent" stroke-width="3" style="pointer-events:stroke"';
z.forEach(function (K) {
var L = K.preench ? K.preench : "none";
if (K.t === "linha") {
D += '<line x1="' + k(K.p[0] - B) + '" y1="' + k(K.p[1] - C) + '" x2="' + k(K.p[2] - B) + '" y2="' + k(K.p[3] - C) + '"' + I(K) + "/>";
if (A.editor && !K.motivo) E += '<line x1="' + k(K.p[0] - B) + '" y1="' + k(K.p[1] - C) + '" x2="' + k(K.p[2] - B) + '" y2="' + k(K.p[3] - C) + '" fill="none"' + J + "/>";
} else if (K.t === "poli") {
var M = K.fechada ? "polygon" : "polyline";
if (K.so !== "encaixe") D += "<" + M + ' points="' + H(K.pts) + '" fill="' + L + '"' + I(K) + "/>";
if (A.editor && !K.motivo) E += "<" + M + ' points="' + H(K.pts) + '" fill="' + (K.so === "encaixe" || K.preench || y.forma === "hachura" ? "transparent" : "none") + '"' + (K.so === "encaixe" || K.preench || y.forma === "hachura" ? ' stroke="transparent" stroke-width="3" style="pointer-events:all"' : J) + "/>";
} else if (K.t === "circulo") {
D += '<circle cx="' + k(K.x - B) + '" cy="' + k(K.y - C) + '" r="' + k(K.r) + '"' + (K.cheio ? ' fill="' + (K.cor || F) + '" stroke="none"' : ' fill="' + L + '"' + I(K)) + "/>";
if (A.editor && !K.motivo) E += '<circle cx="' + k(K.x - B) + '" cy="' + k(K.y - C) + '" r="' + k(K.r) + '" fill="none"' + J + "/>";
} else if (K.t === "arco") {
var N = c.polar([K.x, K.y], K.r, K.a0), O = c.polar([K.x, K.y], K.r, K.a1), P = c.volta(K.a1 - K.a0);
var Q = "M" + k(N[0] - B) + " " + k(N[1] - C) + " A" + k(K.r) + " " + k(K.r) + " 0 " + (P > 180 ? 1 : 0) + " 0 " + k(O[0] - B) + " " + k(O[1] - C);
D += '<path d="' + Q + '" fill="none"' + I(K) + "/>";
if (A.editor) E += '<path d="' + Q + '" fill="none"' + J + "/>";
} else if (K.t === "texto") {
var R = k(K.x - B), S = k(K.y - C);
D += '<text x="' + R + '" y="' + S + '" font-size="' + k(K.h) + '" text-anchor="' + (K.ancora || "middle") + '"' + (K.negrito ? ' font-weight="bold"' : "") + (K.italico ? ' font-style="italic"' : "") + ' fill="' + (K.cor || F) + '"' + (K.ang ? ' transform="rotate(' + k(-K.ang) + " " + R + " " + S + ')"' : "") + ">" + j(K.s) + "</text>";
}
});
return D + E;
}
function w(y, z) {
b.registrar(y, { rotulo: z.rotulo, normalizar: z.normalizar, primitivas: z.primitivas, svg: z.svg || function (A, B) { return v(A, z.primitivas(A), B); }, porPontos: z.porPontos });
}
Object.keys(r).forEach(function (y) { r[y].porPontos = y === "polilinha" || y === "arco" || y === "seta" || y === "hachura"; w(y, r[y]); });
var x = { NOMES: Object.keys(r), svgPrim: v, registrar: w, absPts: o, elipsePontos: t, cabeca: u };
a.FolhaFormas = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
