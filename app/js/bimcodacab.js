/*RA:2cf28f2fd0abf852423cd3d3e6b322e7:d4669189b07f819c01134a20f46dc27b*/
(function (a) {
"use strict";
function b(t) { return Array.isArray(t) ? t : []; }
function c(t) { return t == null ? "" : String(t); }
function d(t, u) { var v = Number(t); return t != null && t !== "" && isFinite(v) ? v : u; }
function e(t) { return Math.round(t * 100) / 100; }
function f(t) { return Math.round(t * 10000) / 10000; }
function g(t) {
var u = c(t).replace(/^\s+|\s+$/g, "").toLowerCase();
if (u.normalize) u = u.normalize("NFD").replace(/[̀-ͯ]/g, "");
else u = u.replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c");
return u.replace(/\s+/g, " ");
}
var h = /(ceram|azulej|porcelan|pastilha|pedra|granit|ardosi|marmor|mosaic|revestiment|cimenticia|tijolinho|ripado|pelicula|laminad)/;
var i = /(pintur|tint|acril|latex|textur|massa|verniz|stain|esmalte|reboco|epoxi|grafiato)/;
var j = /(gesso|drywall)/;
var k = ["PS", "RP", "PT", "RV", "FG", "FR"];
var l = { PS: "Piso", RP: "Rodapé", PT: "Pintura de parede", RV: "Revestimento de parede", FG: "Forro de gesso", FR: "Forro" };
function m(t, u) {
if (t === "piso") return "PS";
if (t === "base") return "RP";
if (t === "forro") return j.test(u) ? "FG" : "FR";
if (h.test(u) && !/^pintur/.test(u)) return "RV";
if (i.test(u)) return "PT";
return "RV";
}
function n(t, u, v) {
var w = false;
for (var x = 0, y = t.length - 1; x < t.length; y = x++) {
var z = t[x], A = t[y];
if (((z[1] > v) !== (A[1] > v)) && (u < (A[0] - z[0]) * (v - z[1]) / (A[1] - z[1]) + z[0])) w = !w;
}
return w;
}
function o(t) { var u = Math.abs(t) < 0.005 ? 0 : t, v = Math.abs(u).toFixed(2).replace(".", ","); return u > 0 ? "+" + v : u < 0 ? "-" + v : "0,00"; }
function p(t) { var u = e(t).toFixed(2).replace(".", ","); return u.replace(/,00$/, "").replace(/(,\d)0$/, "$1"); }
function q(t, u) {
var v = b(t.pintura).filter(function (x) { return x && c(x.material).replace(/\s/g, ""); });
if (v.length) {
var w = v.reduce(function (x, y) { return d(y.area, 0) > d(x.area, 0) ? y : x; });
return c(w.material).replace(/^\s+|\s+$/g, "");
}
return c(u.acabParede).replace(/^\s+|\s+$/g, "");
}
function r(t, u) {
u = u || {};
var v = u.fixos || {}, w = {}, x = {};
function y(G, H, I, J) {
var K = c(H).replace(/^\s+|\s+$/g, ""); if (!K) return null;
var L = g(K), M = m(G, L), N = M + "|" + L, O = w[N];
if (!O) { O = w[N] = { classe: M, chave: L, especificacao: K, area: 0, un: J }; (x[M] = x[M] || []).push(O); }
O.area += d(I, 0);
return N;
}
var z = {};
Object.keys(v).forEach(function (G) { var H = c(v[G]).toUpperCase(), I = /^([A-Z]{2})(\d+)$/.exec(H); if (I) z[H] = G; });
var A = {}, B = b(t).filter(function (G) { return G && G.id != null; });
B.forEach(function (G) {
y("piso", G.acabPiso, G.partesPiso && G.partesPiso.length ? G.areaPisoBase : G.areaPiso, "m2"); y("forro", G.acabForro, G.areaTeto, "m2"); y("base", G.acabBase, G.rodape, "m");
b(G.partesPiso).forEach(function (H) { if (H) y("piso", H.material, H.area, "m2"); });
b(G.lados).forEach(function (H) {
if (!H || H.tipo !== "parede") return;
var I = b(H.pintura).filter(function (K) { return K && c(K.material).replace(/\s/g, ""); });
if (I.length) { var J = I.reduce(function (K, L) { return K + d(L.area, 0); }, 0); I.forEach(function (K) { y("parede", K.material, J > 0 ? d(H.area, 0) * d(K.area, 0) / J : d(H.area, 0) / I.length, "m2"); }); }
else y("parede", G.acabParede, H.area, "m2");
});
});
var C = {};
Object.keys(w).forEach(function (G) { var H = w[G], I = c(v[H.chave]).toUpperCase(); if (/^[A-Z]{2}\d+$/.test(I) && I.slice(0, 2) === H.classe) C[G] = I; });
Object.keys(x).forEach(function (G) {
var H = 0;
x[G].forEach(function (I) {
var J = G + "|" + I.chave; if (C[J]) return;
do { H++; } while (z[G + H] && z[G + H] !== I.chave);
C[J] = G + H;
});
});
function D(G, H) {
var I = c(H).replace(/^\s+|\s+$/g, ""); if (!I) return "";
var J = g(I); return C[m(G, J) + "|" + J] || "";
}
var E = {};
B.forEach(function (G) {
var H = { piso: D("piso", G.acabPiso), teto: D("forro", G.acabForro), base: D("base", G.acabBase),
h: G.altura != null && d(G.altura, 0) > 0 ? String(Math.round(d(G.altura, 0) * 100)) : "", a: G.areaPiso != null && d(G.areaPiso, -1) >= 0 ? p(d(G.areaPiso, 0)) : "",
nivel: o(d(G.nivel, d(G.deslocBase, 0))), triangulos: [] };
var I = b(G.contorno).filter(function (L) { return L && L.length >= 2; });
if (I.length >= 3) {
var J = [];
b(G.lados).forEach(function (L) {
if (!L || L.tipo !== "parede") return;
var M = d(L.comprimento, Math.sqrt(Math.pow(d(L.x1, 0) - d(L.x0, 0), 2) + Math.pow(d(L.z1, 0) - d(L.z0, 0), 2)));
if (!(M >= 0.4)) return;
var N = q(L, G), O = D("parede", N); if (!O) return;
J.push({ l: L, L: M, cod: O, esp: N });
});
var K = [];
J.forEach(function (L) { var M = K[K.length - 1]; if (M && M.cod === L.cod) M.itens.push(L); else K.push({ cod: L.cod, itens: [L] }); });
function daFace(L) {
var M = L.l, N = (d(M.x1, 0) - d(M.x0, 0)) / L.L, O = (d(M.z1, 0) - d(M.z0, 0)) / L.L;
var P = (d(M.x0, 0) + d(M.x1, 0)) / 2, Q = (d(M.z0, 0) + d(M.z1, 0)) / 2, R = -O, S = N;
if (!n(I, P + R * 0.05, Q + S * 0.05)) { R = -R; S = -S; if (!n(I, P + R * 0.05, Q + S * 0.05)) return null; }
return { x: f(P), y: f(Q), nx: f(R), ny: f(S), ang: e(Math.atan2(-R, S) * 180 / Math.PI), len: f(L.L) };
}
K.forEach(function (L) {
var M = L.itens.reduce(function (O, P) { return P.L > O.L ? P : O; }), N = daFace(M); if (!N) return;
H.triangulos.push({ x: N.x, y: N.y, nx: N.nx, ny: N.ny, ang: N.ang, cod: M.cod, especificacao: M.esp, len: N.len, amb: String(G.id),
faces: [N].concat(L.itens.filter(function (O) { return O !== M; }).sort(function (O, P) { return P.L - O.L; }).map(daFace).filter(Boolean)) });
});
}
E[String(G.id)] = H;
});
var F = Object.keys(w).map(function (G) { var H = w[G]; return { codigo: C[G], especificacao: H.especificacao, area: e(H.area), un: H.un, classe: H.classe, chave: H.chave }; });
F.sort(function (G, H) {
var I = k.indexOf(G.classe), J = k.indexOf(H.classe); if (I !== J) return I - J;
return (parseInt(G.codigo.slice(2), 10) || 0) - (parseInt(H.codigo.slice(2), 10) || 0);
});
return { porAmb: E, quadro: F, de: D };
}
var s = { montar: r, chaveDe: g, classeDe: m, ROTULO_CLASSE: l, ORDEM_CLASSES: k, fmtArea: p, fmtNivel: o };
a.BimCodAcab = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
