/*RA:e04b7344c1eec0e3763858d8225b1c6c:59d247114cd97bca86c1b74da22d10b0*/
(function (a) {
"use strict";
function b(n, o) { var p = +n; return isFinite(p) ? p : (o == null ? 0 : o); }
function c(n) { return Math.round(n * 100) / 100; }
function d(n) { return String(n == null ? "" : n); }
var e = {
"Título": "obra", "Projeto - Título": "obra", "Projeto - Endereço": "local", "Projeto - Cliente": "proprietario",
"Pavimento": "pavimento", "Desenho - Pavimento": "pavimento", "Conteúdo da Prancha": "conteudo", "Desenho - Título": "conteudo",
"Nº da folha": "folhaN", "Nº de folhas": "folhas", "Data": "data", "Desenho - Data": "data", "Escala": "escala",
"Revisões - Números": "revNumero", "Revisões - Comentários": "revDescricao", "Revisões - Datas": "revData", "Revisões - Autores": "revAutor",
"Projeto - Tipo": "projeto", "Disciplina": "projeto", "Conferência": "revisor"
};
function f(n, o) {
o = o || {};
var p = n.objs, q, r = Object.keys(p);
function s(P) { return P ? p[P] || null : null; }
function t(P) { var Q = s(P); return Q ? { x: b(Q.x), y: b(Q.y) } : null; }
var u = [], v = [], w = [], x = [], y = [], z = [];
r.forEach(function (P) {
var Q = p[P];
if (Q._c === "TCadHatch") u.push(Q); else if (Q._c === "TCadLine") v.push(Q); else if (Q._c === "TCadPolygon") w.push(Q);
else if (Q._c === "TCadText" || Q._c === "TCadField") x.push(Q); else if (Q._c === "TCadCircle") y.push(Q); else if (Q._c === "TCadImage") z.push(Q);
});
var A = 1e9, B = -1e9, C = 1e9, D = -1e9;
function E(P) { if (!P) return; A = Math.min(A, P.x); B = Math.max(B, P.x); C = Math.min(C, P.y); D = Math.max(D, P.y); }
v.forEach(function (P) { E(t(P.initialPos)); E(t(P.finalPos)); });
w.concat(u).forEach(function (P) { (P.points || []).forEach(function (Q) { E(t(Q)); }); });
if (!(B > A)) throw new Error("A folha não tem moldura nem linhas: não achei o carimbo neste arquivo.");
var F = o.xMin;
if (F == null) {
F = 1e9;
u.forEach(function (P) { (P.points || []).forEach(function (Q) { var R = t(Q); if (R && R.x > (A + B) / 2) F = Math.min(F, R.x); }); });
if (F === 1e9) x.forEach(function (P) { var Q = t(P.position); if (Q && Q.x > (A + B) / 2) F = Math.min(F, Q.x - 0.1); });
}
if (!(F < B)) throw new Error("Não achei a coluna do carimbo na metade direita da folha.");
var G = B, H = D, I = C, J = 10;
function K(P) { return c((P - F) * J); }
function L(P) { return c((H - P) * J); }
var M = { versao: 1, origem: "QiBuilder", nome: o.nome || "Carimbo importado", w: c((G - F) * J), h: c((H - I) * J),
papel: { w: c((B - A) * J), h: c((D - C) * J) }, linhas: [], faixas: [], textos: [], logo: null, logoImagem: "" };
var N = 0.02;
function O(P, Q, R) {
if (!P || !Q) return;
if (P.x < F - N && Q.x < F - N) return;
if (P.x < F - N || Q.x < F - N) {
var S = (F - P.x) / (Q.x - P.x), T = { x: F, y: P.y + S * (Q.y - P.y) };
if (P.x < F) P = T; else Q = T;
}
M.linhas.push({ x1: K(P.x), y1: L(P.y), x2: K(Q.x), y2: L(Q.y), pena: c(Math.max(0.13, b(R, 25) / 100)) });
}
v.forEach(function (P) { O(t(P.initialPos), t(P.finalPos), P.lineWidth); });
w.forEach(function (P) {
var Q = (P.points || []).map(t).filter(Boolean), R;
for (R = 0; R + 1 < Q.length; R++) O(Q[R], Q[R + 1], P.lineWidth);
if (P.closed && Q.length > 2) O(Q[Q.length - 1], Q[0], P.lineWidth);
});
u.forEach(function (P) {
var Q = (P.points || []).map(t).filter(Boolean);
if (Q.length < 3) return;
var R = Q.map(function (X) { return X.x; }), S = Q.map(function (X) { return X.y; });
var T = Math.max(F, Math.min.apply(null, R)), U = Math.max.apply(null, R), V = Math.min.apply(null, S), W = Math.max.apply(null, S);
if (U <= F) return;
M.faixas.push({ x: K(T), y: L(W), w: c((U - T) * J), h: c((W - V) * J) });
});
y.forEach(function (P) {
var Q = t(P.center), R = b(P.radiusX), S = 12, T;
if (!Q || Q.x < F) return;
for (T = 0; T < S; T++) {
var U = 2 * Math.PI * T / S, V = 2 * Math.PI * (T + 1) / S;
O({ x: Q.x + R * Math.cos(U), y: Q.y + R * Math.sin(U) }, { x: Q.x + R * Math.cos(V), y: Q.y + R * Math.sin(V) }, P.lineWidth);
}
});
x.forEach(function (P) {
var Q = t(P.position), R = s(P.font);
if (!Q || Q.x < F - N) return;
var S = c(b(R && R.height, 0.2) * J), T = P._c === "TCadField" ? s(P.field) : null;
var U = P.horizAlignment === 1 ? "C" : (P.horizAlignment === 2 ? "D" : "E");
var V = { s: d(P.text), x: K(Q.x), y: L(Q.y), h: S, al: U, va: b(P.vertAlignment), negrito: !!(R && R.bold) };
if (P.textWrap) V.largura = c(b(P.width) * J);
if (T) { V.qiCampo = d(T.name); var W = V.qiCampo.replace(/°/g, "º"); if (e[W]) V.campo = e[W]; }
M.textos.push(V);
});
z.forEach(function (P) {
var Q = (P.points || []).map(t).filter(Boolean);
if (Q.length < 2) return;
var R = Q.map(function (Y) { return Y.x; }), S = Q.map(function (Y) { return Y.y; });
var T = Math.min.apply(null, R), U = Math.max.apply(null, R), V = Math.max.apply(null, S), W = Math.min.apply(null, S);
if (U < F) return;
M.logo = { x: K(T), y: L(V), w: c((U - T) * J), h: c((V - W) * J) };
var X = P.imageBlob;
if (X && X.length > 8 && X[0] === 0x89 && X[1] === 0x50) M.logoImagem = "data:image/png;base64," + g(X);
else if (X && X.length > 3 && X[0] === 0xFF && X[1] === 0xD8) M.logoImagem = "data:image/jpeg;base64," + g(X);
});
return M;
}
function g(n) {
if (typeof Buffer !== "undefined" && Buffer.from) return Buffer.from(n).toString("base64");
var o = "", p, q = 8192;
for (p = 0; p < n.length; p += q) o += String.fromCharCode.apply(null, Array.prototype.slice.call(n.subarray(p, p + q)));
return a.btoa(o);
}
function h(n) {
if (!n || n.versao !== 1 || !(b(n.w) > 20) || !(b(n.h) > 20) || !Array.isArray(n.linhas) || !Array.isArray(n.textos)) return null;
return n;
}
function i(n, o) { return d(n).length * o / 0.716 * 0.58; }
function j(n, o, p) {
var q = [];
d(n).split(/\r?\n/).forEach(function (r) {
if (!(p > 0) || i(r, o) <= p) { q.push(r); return; }
var s = r.split(" "), t = "";
s.forEach(function (u) {
var v = t ? t + " " + u : u;
if (i(v, o) > p && t) { q.push(t); t = u; } else t = v;
});
if (t) q.push(t);
});
return q;
}
function k(n, o, p) {
var q = b(p.k, 1), r = { x: p.x, y: p.y, w: p.w, h: p.h, k: q, retangulos: [], linhas: [], textos: [], logos: [], zonas: [], dados: o, modeloConta: true };
function s(w) { return c(w * q); }
r.retangulos.push({ x: 0, y: 0, w: s(n.w), h: s(n.h), camada: "RA-CARIMBO-MOLDURA" });
n.linhas.forEach(function (w) { r.linhas.push({ x1: s(w.x1), y1: s(w.y1), x2: s(w.x2), y2: s(w.y2), camada: w.pena >= 0.4 ? "RA-CARIMBO-MOLDURA" : "RA-CARIMBO-LINHA" }); });
(n.faixas || []).forEach(function (w) { r.retangulos.push({ x: s(w.x), y: s(w.y), w: s(w.w), h: s(w.h), camada: "RA-CARIMBO-LINHA", faixa: true }); });
var t = (o.revisoes && o.revisoes.length) ? o.revisoes[o.revisoes.length - 1] : {};
var u = d(o.folha).split("/");
var v = { obra: o.obra, local: o.local, proprietario: o.proprietario, pavimento: o.pavimento, conteudo: o.conteudo, data: o.data, escala: o.escala,
folhaN: o.folhaN != null ? o.folhaN : u[0], folhas: o.folhas != null ? o.folhas : u[1], revNumero: t.rev, revDescricao: t.desc, revData: t.data,
revAutor: t.exec, projeto: o.projeto, revisor: t.ver };
n.textos.forEach(function (w) {
var x = w.campo ? d(v[w.campo]) : w.s;
if (w.campo) r.zonas.push({ campo: w.campo, x: s(w.al === "C" ? w.x - 20 : w.x), y: s(w.y - w.h * 1.6), w: s(40), h: s(w.h * 2.2) });
if (!x) return;
var y = w.h, z = j(x, y, w.largura || 0), A = y * 1.6;
var B = w.va === 2 ? w.y + y : (w.va === 1 ? w.y + y / 2 - (z.length - 1) * A / 2 : w.y);
z.forEach(function (C, D) {
r.textos.push({ s: C, x: s(w.x), y: s(B + D * A), h: s(y), al: w.al === "D" ? "E" : w.al, camada: w.campo ? "RA-CARIMBO-TEXTO" : "RA-CARIMBO-ROTULO",
negrito: !!w.negrito, campo: w.campo || "" });
});
});
if (n.logo) r.logos.push({ x: s(n.logo.x), y: s(n.logo.y), w: s(n.logo.w), h: s(n.logo.h), imagem: n.logoImagem || "" });
return r;
}
function l(n, o, p, q) {
var r = o.h - 2 * q, s = c(r / n.h), t = c(n.w * s);
var u = { x: p, y: q, w: o.w - p - q, h: r }, v = { x: c(o.w - q - t), y: q, w: t, h: r, k: s };
return { papel: o, colW: t, modelo: "RA", modeloConta: true, moldura: u, carimbo: v,
area: { x: p + 3, y: q + 3, w: c(u.w - t - 6), h: r - 6 }, coluna: { x: v.x, y: q, w: t, h: r } };
}
var m = { CAMPOS: e, extrair: f, validar: h, desenhar: k, geometria: l, quebrar: j };
a.QibCarimbo = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : this);
