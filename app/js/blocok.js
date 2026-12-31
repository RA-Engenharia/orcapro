/*RA:a65df1275f849d5a19407ad59a91b0fe:0e22b37fa22a8507f538c7f3b2643286*/
(function (a, b) {
if (typeof module !== 'undefined' && module.exports) module.exports = b();
else a.Blocok = b();
})(typeof self !== 'undefined' ? self : this, function () {
'use strict';
var a = 0.90;
var b = [10, 13, 15, 20];
function c(t) { return Math.round(t * 1000) / 1000; }
function d(t) { return Math.round(t * 1e6) / 1e6; }
function e(t) {
t = t || {};
var u = Math.max(0, +t.comprimento || 0), v = Math.max(0, +t.altura || 0), w = +t.placa || a;
var x = t.vaos || [];
if (u < 0.01 || v < 0.01) return f(u, v);
var y = Math.max(1, Math.ceil(d(u / w))), z = Math.max(1, Math.ceil(d(v / w)));
var A = [], B = 0, C = 0, D = 0, E = 0;
for (var F = 0; F < z; F++) {
for (var G = 0; G < y; G++) {
var H = G * w, I = F * w;
var J = Math.min(w, d(u - H)), K = Math.min(w, d(v - I));
if (J <= 0.005 || K <= 0.005) continue;
if (g(H, I, J, K, x)) continue;
B++;
var L = (J < w - 0.005 || K < w - 0.005);
A.push({ n: B, col: G, lin: F, x: c(H), y: c(I), w: c(J), h: c(K), tipo: L ? 'recorte' : 'inteira' });
if (L) D++; else C++;
E += J * K;
}
}
var M = x.reduce(function (N, O) { return N + Math.max(0, +O.w || 0) * Math.max(0, +O.h || 0); }, 0);
return {
comprimento: c(u), altura: c(v), placa: w, colunas: y, linhas: z, placas: A,
inteiras: C, recortes: D, total: A.length,
areaParede: c(u * v), areaVaos: c(M), areaLiquida: c(Math.max(0, u * v - M)), areaPlacas: c(E)
};
}
function f(t, u) { return { comprimento: c(t || 0), altura: c(u || 0), placa: a, colunas: 0, linhas: 0, placas: [], inteiras: 0, recortes: 0, total: 0, areaParede: 0, areaVaos: 0, areaLiquida: 0, areaPlacas: 0 }; }
function g(t, u, v, w, x) {
for (var y = 0; y < x.length; y++) {
var z = x[y];
if (t >= (z.x - 0.005) && u >= (z.y - 0.005) && (t + v) <= (z.x + z.w + 0.005) && (u + w) <= (z.y + z.h + 0.005)) return true;
}
return false;
}
function h(t, u) {
if (u && u[t] != null) return +u[t];
return 46;
}
function i(t, u) {
u = u || {};
var v = {}, w = 0, x = 0, y = 0, z = 0, A = 0;
(t || []).forEach(function (B) {
var C = +B.espessura || 15, D = B.pag || e(B);
var E = String(C);
if (!v[E]) v[E] = { espessura: C, inteiras: 0, recortes: 0, placas: 0, area: 0, peso: 0 };
var F = h(C, u.pesoPorEsp);
v[E].inteiras += D.inteiras; v[E].recortes += D.recortes; v[E].placas += D.total;
v[E].area += D.areaPlacas; v[E].peso += D.total * F;
w += D.inteiras; x += D.recortes; y += D.total;
z += D.areaPlacas; A += D.total * F;
});
Object.keys(v).forEach(function (B) { v[B].area = c(v[B].area); v[B].peso = c(v[B].peso); });
return {
porEspessura: Object.keys(v).sort(function (B, C) { return B - C; }).map(function (B) { return v[B]; }),
totalInteiras: w, totalRecortes: x, totalPlacas: y,
areaPlacas: c(z), pesoTotalKg: c(A), pesoTotalT: c(A / 1000)
};
}
function j() {
return {
faceCm: 1.5,
epsDensidade: 13,
mix: { cimento: 380, areia: 0.50, pedrisco: 0.45, aditivo: 5.7, agua: 170 },
junta: { tipo: 'cola', colaKgM2: 1.5, gapCm: 1.0, comprimentoMporM2: 2.2, argamassaDensidade: 1800 }
};
}
function k(t, u) {
var v = j(); u = u || v;
var w = (u.faceCm != null) ? +u.faceCm : v.faceCm, x = w / 100;
var y = u.mix || v.mix, z = u.junta || v.junta;
var A = (z.comprimentoMporM2 != null) ? +z.comprimentoMporM2 : v.junta.comprimentoMporM2;
var B = 0, C = 0, D = 0, E = 0, F = 0, G = 0;
(t || []).forEach(function (K) {
var L = K.pag || e(K), M = (+K.espessura || 15) / 100;
var N = L.total * (a * a);
var O = L.areaPlacas;
F += N; G += O;
B += N * (2 * x);
C += N * Math.max(0, M - 2 * x);
if (z.tipo === 'cola') D += O * ((z.colaKgM2 != null) ? +z.colaKgM2 : v.junta.colaKgM2);
else if (z.tipo === 'argamassa') E += O * A * (((z.gapCm != null) ? +z.gapCm : v.junta.gapCm) / 100) * M;
});
var H = [
{ nome: 'Cimento CP-V (micro concreto)', unid: 'kg', total: c(B * (+y.cimento || 0)) },
{ nome: 'Areia industrial', unid: 'm³', total: c(B * (+y.areia || 0)) },
{ nome: 'Pedrisco', unid: 'm³', total: c(B * (+y.pedrisco || 0)) },
{ nome: 'Aditivo polimérico', unid: 'kg', total: c(B * (+y.aditivo || 0)) },
{ nome: 'EPS antichama (núcleo)', unid: 'm³', total: c(C) },
{ nome: 'Água (referência de traço)', unid: 'L', total: c(B * (+y.agua || 0)) }
];
var I = [];
if (z.tipo === 'cola') I.push({ nome: 'Adesivo/argamassa polimérica (cordão de junta)', unid: 'kg', total: c(D) });
else if (z.tipo === 'argamassa') {
var J = (z.argamassaDensidade != null) ? +z.argamassaDensidade : v.junta.argamassaDensidade;
I.push({ nome: 'Argamassa polimérica de junta preenchida', unid: 'kg', total: c(E * J) });
I.push({ nome: 'Argamassa polimérica de junta preenchida', unid: 'm³', total: c(E) });
}
return {
juntaTipo: z.tipo, areaCheia: c(F), areaInstalada: c(G),
concretoVol: c(B), epsVol: c(C), producao: H, montagem: I
};
}
function l(t, u) {
u = u || {};
var v = (t || []).map(function (x) {
var y = +x.espessura || 15, z = x.pag || e(x);
var A = h(y, u.pesoPorEsp) / (a * a);
var B = z.areaPlacas * A;
var C = z.comprimento || +x.comprimento || 0;
var D = C > 0.01 ? B / C : 0;
return { id: x.id || null, comprimento: c(C), altura: c(z.altura || +x.altura || 0), espessura: y,
placas: z.total, areaPlacas: c(z.areaPlacas), pesoKg: c(B), cargaKgM: c(D), cargaKNm: c(D * 0.00981) };
});
var w = v.reduce(function (x, y) { return x + y.pesoKg; }, 0);
return { linhas: v, pesoTotalKg: c(w), pesoTotalT: c(w / 1000) };
}
function m() {
return { placasDiaEquipe: 40, pessoasEquipe: 2, nEquipes: 1, jornadaH: 8, custoHh: 0 };
}
function n(t, u) {
var v = m(); u = u || v;
var w = Math.max(1, +u.placasDiaEquipe || v.placasDiaEquipe);
var x = Math.max(1, +u.nEquipes || v.nEquipes);
var y = Math.max(1, +u.pessoasEquipe || v.pessoasEquipe);
var z = Math.max(1, +u.jornadaH || v.jornadaH);
var A = Math.max(0, +u.custoHh || 0);
var B = Math.max(0, +(t && t.totalPlacas) || 0);
var C = Math.max(0, +(t && t.areaPlacas) || 0);
var D = w * x;
var E = D > 0 ? Math.ceil(B / D) : 0;
var F = E * z * y * x;
return {
placasDiaEquipe: w, nEquipes: x, pessoasEquipe: y, jornadaH: z,
producaoDia: D, dias: E, pessoasTotal: y * x, Hh: F,
m2PorDia: E > 0 ? c(C / E) : 0, placasPorHh: F > 0 ? c(B / F) : 0,
custoHh: A, custoTotal: c(F * A)
};
}
function o() { return { pesoViagemKg: 5000, placasPallet: 25 }; }
function p(t, u) {
var v = o(); u = u || v;
var w = Math.max(1, +u.pesoViagemKg || v.pesoViagemKg);
var x = Math.max(1, +u.placasPallet || v.placasPallet);
var y = Math.max(0, +(t && t.pesoTotalKg) || 0), z = Math.max(0, +(t && t.totalPlacas) || 0);
return {
pesoTotalKg: c(y), pesoTotalT: c(y / 1000), pesoViagemKg: w,
viagens: y > 0 ? Math.ceil(y / w) : 0, placasPallet: x,
pallets: z > 0 ? Math.ceil(z / x) : 0,
placasPorViagemMedia: y > 0 ? Math.round(z / Math.max(1, Math.ceil(y / w))) : 0
};
}
function q(t, u, v) {
v = (v == null) ? 0.20 : v;
(t || []).forEach(function (x) { x.vlist = []; });
var w = 0;
(u || []).forEach(function (x) {
var y = null, z = Infinity, A = 0;
(t || []).forEach(function (G) {
var H = x.cx - G.p1[0], I = x.cz - G.p1[1];
var J = H * G.ux + I * G.uz, K = Math.abs(-H * G.uz + I * G.ux);
if (K > (G.esp / 2 + v)) return;
if (J < -0.2 || J > G.L + 0.2) return;
var L = +x.y0 || 0, M = +x.y1 || 0;
if (M <= G.yMin + 0.01 || L >= G.yMin + G.H - 0.01) return;
if (K < z) { z = K; y = G; A = J; }
});
if (!y) return;
var B = Math.max(+x.sx || 0, +x.sz || 0);
var C = Math.max(0, A - B / 2), D = Math.min(y.L, A + B / 2);
var E = Math.max(0, Math.min(y.H, (+x.y0 || 0) - y.yMin));
var F = Math.max(0, Math.min(y.H, (+x.y1 || 0) - y.yMin));
if ((D - C) < 0.2 || (F - E) < 0.2) return;
y.vlist.push({ x: c(C), y: c(E), w: c(D - C), h: c(F - E) }); w++;
});
return w;
}
function r(t) {
var u = t.length; if (!u) return null;
var v = 0, w = 0, x;
for (x = 0; x < u; x++) { v += t[x][0]; w += t[x][1]; }
v /= u; w /= u;
var y = 0, z = 0, A = 0;
for (x = 0; x < u; x++) { var B = t[x][0] - v, C = t[x][1] - w; y += B * B; z += C * C; A += B * C; }
y /= u; z /= u; A /= u;
var D = 0.5 * Math.atan2(2 * A, y - z);
var E = Math.cos(D), F = Math.sin(D);
var G = Infinity, H = -Infinity, I = Infinity, J = -Infinity;
for (x = 0; x < u; x++) {
var K = t[x][0] - v, L = t[x][1] - w;
var M = K * E + L * F, N = -K * F + L * E;
if (M < G) G = M; if (M > H) H = M;
if (N < I) I = N; if (N > J) J = N;
}
var O = H - G, P = J - I;
if (P > O) { var Q = O; O = P; P = Q; D += Math.PI / 2; E = Math.cos(D); F = Math.sin(D); }
var R = (G + H) / 2, S = (I + J) / 2;
G = Infinity; H = -Infinity;
for (x = 0; x < u; x++) { var T = t[x][0] - v, U = t[x][1] - w; var V = T * E + U * F; if (V < G) G = V; if (V > H) H = V; }
O = H - G;
var W = v + (E * R - F * S), X = w + (F * R + E * S);
var Y = [v + E * G, w + F * G], Z = [v + E * H, w + F * H];
return { cx: c(W), cz: c(X), comprimento: c(O), espessura: c(P), dir: [c(E), c(F)], p1: [c(Y[0]), c(Y[1])], p2: [c(Z[0]), c(Z[1])] };
}
function s(t) {
var u = t * 100, v = b[0], w = Infinity;
b.forEach(function (x) { var y = Math.abs(x - u); if (y < w) { w = y; v = x; } });
return v;
}
return { PLACA: a, ESPESSURAS: b, paginar: e, pesoPlaca: h, material: i, insumos: k, insumoDefaults: j, maoDeObra: n, maoDeObraDefaults: m, logistica: p, logisticaDefaults: o, cargaFundacao: l, distribuirVaos: q, obb2dXZ: r, espBlocok: s };
});
