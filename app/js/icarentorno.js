/*RA:71252c3fcd9ce9d7e62353bdb78c64fa:c7d437e75b29f3a0fe75477b743f72db*/
(function (a) {
"use strict";
var b = {
alturaPav_m: 3.0,
alturaPadrao_m: 3.0,
alturaMuroPadrao_m: 2.0,
espessuraMuro_m: 0.20,
larguraCorrego_m: 3.0,
larguraRio_m: 15.0,
larguraFaixa_m: 3.5,
areaMinEdif_m2: 4,
maxPropostas: 300,
arvorePorM2: 60,
maxArvores: 300
};
function c(y) { var z = {}, A; for (A in b) z[A] = b[A]; if (y) for (A in y) if (y[A] != null && y[A] !== "") z[A] = +y[A]; return z; }
function d(y, z) { var A = +y; if (!isFinite(A)) return "—"; var B = Math.pow(10, z == null ? 2 : z); return String(Math.round(A * B) / B).replace(".", ","); }
function e(y) { return Math.round(y * 1000) / 1000; }
function f(y) {
if (y == null) return null;
var z = String(y).trim().toLowerCase().replace(",", "."), A;
if ((A = /^(\d+(?:\.\d+)?)\s*(?:m|meters?|metros?)?$/.exec(z))) return +A[1];
if ((A = /^(\d+(?:\.\d+)?)\s*(?:'|ft|feet)$/.exec(z))) return +A[1] * 0.3048;
return null;
}
function g(y) {
if (y == null || y === "") return null;
var z = String(y).split(/[;,]/).map(function (A) { return +String(A).trim(); }).filter(function (A) { return A > 0 && isFinite(A); });
if (!z.length) return null;
return Math.max.apply(null, z) / 1000;
}
function h(y) { var z = 0; for (var A = 0, B = y.length - 1; A < y.length; B = A++) z += (y[B][0] * y[A][1] - y[A][0] * y[B][1]); return z / 2; }
function i(y, z) {
var A = false; for (var B = 0, C = z.length - 1; B < z.length; C = B++) {
var D = z[B][0], E = z[B][1], F = z[C][0], G = z[C][1];
if ((E > y[1]) !== (G > y[1]) && y[0] < (F - D) * (y[1] - E) / (G - E) + D) A = !A;
}
return A;
}
function j(y, z, A, B, C, D) { var E = C - A, F = D - B, G = E * E + F * F, H = G > 0 ? Math.max(0, Math.min(1, ((y - A) * E + (z - B) * F) / G)) : 0, I = A + H * E - y, J = B + H * F - z; return Math.sqrt(I * I + J * J); }
function k(y, z, A) { var B = Infinity, C = z.length; for (var D = A ? 0 : 1, E = A ? C - 1 : 0; D < C; E = D++) B = Math.min(B, j(y[0], y[1], z[E][0], z[E][1], z[D][0], z[D][1])); return B; }
function l(y, z) {
if (!z) return false;
var A = z.min[0], B = z.min[1], C = z.max[0], D = z.max[1], E;
for (E = 0; E < y.length; E++) if (y[E][0] >= A && y[E][0] <= C && y[E][1] >= B && y[E][1] <= D) return true;
var F = [[A, B], [C, B], [C, D], [A, D]];
for (E = 0; E < 4; E++) if (i(F[E], y)) return true;
for (var G = 0, H = y.length - 1; G < y.length; H = G++) for (var I = 0, J = 3; I < 4; J = I++) if (m(y[H], y[G], F[J], F[I])) return true;
return false;
}
function m(y, z, A, B) {
function C(H, I, J) { return (I[0] - H[0]) * (J[1] - H[1]) - (I[1] - H[1]) * (J[0] - H[0]); }
var D = C(A, B, y), E = C(A, B, z), F = C(y, z, A), G = C(y, z, B);
return ((D > 0) !== (E > 0)) && ((F > 0) !== (G > 0));
}
function n(y, z) {
var A = y.length, B = [], C = [], D = z / 2;
for (var E = 0; E < A; E++) {
var F = y[Math.max(0, E - 1)], G = y[Math.min(A - 1, E + 1)], H = G[0] - F[0], I = G[1] - F[1], J = Math.sqrt(H * H + I * I) || 1;
var K = -I / J, L = H / J, M = 1;
if (E > 0 && E < A - 1) {
var N = y[E][0] - y[E - 1][0], O = y[E][1] - y[E - 1][1], P = Math.sqrt(N * N + O * O) || 1, Q = (K * -O / P + L * N / P);
M = Q > 0.5 ? 1 / Q : 2;
}
B.push([e(y[E][0] + K * D * M), e(y[E][1] + L * D * M)]); C.push([e(y[E][0] - K * D * M), e(y[E][1] - L * D * M)]);
}
return B.concat(C.reverse());
}
function o(y) { var z = 0; for (var A = 1; A < y.length; A++) { var B = y[A][0] - y[A - 1][0], C = y[A][1] - y[A - 1][1]; z += Math.sqrt(B * B + C * C); } return z; }
function p(y, z, A) {
A = A || {};
var B = a.IcarGeo; if (!B || !B.paraMotor) return { ok: false, motivo: "falta js/icargeo.js" };
if (!z || !isFinite(+z.lat) || !isFinite(+z.lon)) return { ok: false, motivo: "a obra ainda não está no mapa: informe a localização antes de buscar o entorno" };
var C = c(A.premissas), D = (y && y.elementos) || [], E = {};
(A.jaAceitos || []).forEach(function (T) { E[T] = true; });
var F = [+z.x0 || 0, +z.y0 || 0], G = +A.raio > 0 ? +A.raio : Infinity, H = A.caixaModelo || null;
function I(T) { var U = B.paraMotor(z, +T[0], +T[1]); return [e(U.x), e(U.y)]; }
var J = [], K = [], L = [], M = [], N = [], O = 0, P = 0;
D.forEach(function (T) {
var U = T.tags || {}, V = "osm:" + T.id;
if (T.p) {
if (U.power === "pole" || U.power === "tower") { var W = I(T.p); if (k(W, [F, F], false) <= G) N.push({ fonte: V, tipo: U.power === "tower" ? "torre" : "poste", x: W[0], y: W[1] }); else O++; }
else P++;
return;
}
var X = (T.g || []).map(I); if (X.length < 2) { P++; return; }
var Y = X.length >= 4 && X[0][0] === X[X.length - 1][0] && X[0][1] === X[X.length - 1][1];
var Z = Y ? X.slice(0, -1) : null, _ = Z && i(F, Z) ? 0 : k(F, Z || X, !!Z);
if (_ > G) { O++; return; }
var $ = U.name ? String(U.name) : "";
if (U.building && Z) {
var aa = Math.abs(h(Z)); if (aa < C.areaMinEdif_m2) { P++; return; }
var ba = f(U.height), ca = false, da = ["contorno do mapa (" + d(aa, 0) + " m²)"];
if (ba != null) da.push("altura no mapa: " + d(ba, 1) + " m");
else if (+U["building:levels"] > 0) { ba = +U["building:levels"] * C.alturaPav_m; ca = true; da.push(U["building:levels"] + " pavimento(s) no mapa × " + d(C.alturaPav_m, 2) + " m = " + d(ba, 1) + " m (ESTIMADA)"); }
else { ba = C.alturaPadrao_m; ca = true; da.push("sem altura nem pavimentos no mapa: " + d(ba, 2) + " m (premissa, ESTIMADA)"); }
var ea = _ === 0 || l(Z, H);
if (ea) da.push("⚠ sobre o terreno da obra: pode ser a construção que está sendo demolida ou a própria obra no mapa");
J.push({ tipo: "edificacao", poligono: Z, area: Math.round(aa * 100) / 100, espessura: null, altura: e(ba), alturaEstimada: ca, origem: "OpenStreetMap" + ($ ? " · " + $ : ""),
confianca: ba != null && !ca ? 0.85 : (ca && +U["building:levels"] > 0 ? 0.7 : 0.5), motivos: da, fonte: V, distancia: Math.round(_ * 10) / 10, sobreModelo: ea, jaAceita: !!E[V] });
return;
}
if (U.barrier === "wall") {
var fa = f(U.height), ga = fa == null, ha = Z ? Z.concat([Z[0]]) : X;
J.push({ tipo: "muro", poligono: n(ha, C.espessuraMuro_m), area: Math.round(o(ha) * C.espessuraMuro_m * 100) / 100, espessura: C.espessuraMuro_m,
altura: ga ? C.alturaMuroPadrao_m : e(fa), alturaEstimada: ga, origem: "OpenStreetMap" + ($ ? " · " + $ : ""), confianca: ga ? 0.6 : 0.8,
motivos: ["muro no mapa, " + d(o(ha), 1) + " m (linha → faixa de " + d(C.espessuraMuro_m, 2) + " m)", ga ? "sem altura no mapa: " + d(C.alturaMuroPadrao_m, 2) + " m (premissa, ESTIMADA)" : "altura no mapa: " + d(fa, 2) + " m"],
fonte: V, distancia: Math.round(_ * 10) / 10, sobreModelo: false, jaAceita: !!E[V] });
return;
}
if ((U.natural === "water" && Z) || U.waterway) {
var ia, ja;
if (Z && U.natural === "water") { ia = Z; ja = ["espelho d'água no mapa (" + d(Math.abs(h(Z)), 0) + " m²)"]; }
else if (Z && U.waterway === "riverbank") { ia = Z; ja = ["margem de rio no mapa"]; }
else {
var ka = f(U.width), la = ka == null, ma = la ? (U.waterway === "river" ? C.larguraRio_m : C.larguraCorrego_m) : ka;
ia = n(X, ma); ja = [(U.waterway === "river" ? "rio" : U.waterway === "canal" ? "canal" : "córrego/vala") + " no mapa (linha → faixa de " + d(ma, 1) + " m" + (la ? ", largura ESTIMADA" : "") + ")"];
}
J.push({ tipo: "agua", poligono: ia, area: Math.round(Math.abs(h(ia)) * 100) / 100, espessura: null, altura: null, alturaEstimada: false, origem: "OpenStreetMap" + ($ ? " · " + $ : ""),
confianca: 0.8, motivos: ja, fonte: V, distancia: Math.round(_ * 10) / 10, sobreModelo: false, jaAceita: !!E[V] });
return;
}
if (U.power === "line" || U.power === "minor_line" || U.power === "cable") {
var na = g(U.voltage), oa = U.power === "cable";
if (oa) { P++; return; }
for (var pa = 1; pa < X.length; pa++) {
var qa = j(F[0], F[1], X[pa - 1][0], X[pa - 1][1], X[pa][0], X[pa][1]); if (qa > G) continue;
K.push({ fonte: V + ":" + pa, nome: (U.power === "line" ? "linha de transmissão" : "rede de distribuição") + ($ ? " " + $ : ""), a: X[pa - 1], b: X[pa],
kV: na, kVDoMapa: na != null, altura: null, distancia: Math.round(qa * 10) / 10, cabos: U.cables ? +U.cables || null : null, jaAceita: !!E[V + ":" + pa] });
}
return;
}
if (U.highway) {
var ra = f(U.width), sa = +U.lanes > 0 ? +U.lanes : null;
L.push({ fonte: V, nome: $ || "", tipo: String(U.highway), pontos: X, largura: ra != null ? ra : (sa ? sa * C.larguraFaixa_m : null), larguraEstimada: ra == null && !!sa, distancia: Math.round(_ * 10) / 10 });
return;
}
if ((U.leisure === "park" || U.landuse === "grass") && Z) { M.push({ fonte: V, nome: $ || (U.leisure === "park" ? "praça/parque" : "gramado"), poligono: Z, distancia: Math.round(_ * 10) / 10 }); return; }
P++;
});
J.sort(function (T, U) { return T.distancia - U.distancia; });
var Q = J.length > C.maxPropostas ? J.length - C.maxPropostas : 0; if (Q) J = J.slice(0, C.maxPropostas);
K.sort(function (T, U) { return T.distancia - U.distancia; });
J.forEach(function (T, U) { T.n = U; });
var R = {}; J.forEach(function (T) { R[T.tipo] = (R[T.tipo] || 0) + 1; });
var S = [];
if (K.some(function (T) { return T.kV == null; })) S.push("rede elétrica sem tensão no mapa: informe a tensão (pergunte à concessionária ou leia a placa do poste) — sem ela não há raio da NR-10");
if (K.length) S.push("o mapa não traz a altura dos cabos: meça ou pergunte à concessionária antes de aceitar a rede");
if (M.some(function (T) { return T.distancia <= 30; })) S.push("gramado/praça a menos de 30 m: se a patola for apoiar nele, confira o solo e use placa de apoio");
if (!D.length) S.push("o mapa não tem nada mapeado neste raio — use a planta ou desenhe o entorno à mão");
return { ok: true, propostas: J, porTipo: R, redes: K, ruas: L, verdes: M, postes: N,
conta: { elementos: D.length, fora: O, ignorados: P, cortadas: Q }, avisos: S, atribuicao: (y && y.atribuicao) || "© OpenStreetMap contributors (ODbL)", premissas: C };
}
function q(y, z, A, B) {
var C = +z, D = A != null && A !== "" ? +A : null, E = +B || 0;
if (!(C > 0)) return { ok: false, motivo: "informe a altura dos cabos (m) — o mapa não traz" };
if (!(D > 0)) return { ok: false, motivo: "informe a tensão da rede (kV) — sem ela não há raio da NR-10" };
return { ok: true, rede: { id: "rede" + String(y.fonte || "").replace(/[^a-z0-9]/gi, ""), nome: y.nome || "rede elétrica", kV: D, altura: C, a: [y.a[0], y.a[1], E + C], b: [y.b[0], y.b[1], E + C], fonte: y.fonte || "" } };
}
function r(y, z, A, B) {
var C = a.IcarGeo; if (!y || !y.cotas || !(y.n >= 2) || !C) return null;
var D = C.deMotor(z, A, B), E = C.enu(+y.lat, +y.lon, D.lat, D.lon), F = y.n, G = 2 * y.raio / (F - 1);
var H = (E.e + y.raio) / G, I = (E.n + y.raio) / G;
if (H < 0 || I < 0 || H > F - 1 || I > F - 1) return null;
var J = Math.min(F - 2, Math.floor(H)), K = Math.min(F - 2, Math.floor(I)), L = H - J, M = I - K, N = y.cotas;
return N[K * F + J] * (1 - L) * (1 - M) + N[K * F + J + 1] * L * (1 - M) + N[(K + 1) * F + J] * (1 - L) * M + N[(K + 1) * F + J + 1] * L * M;
}
function s(y, z, A) {
var B = a.IcarGeo; if (!y || !y.cotas || !(y.n >= 2) || !B) return null;
var C = y.n, D = 2 * y.raio / (C - 1), E = r(y, z, +z.x0 || 0, +z.y0 || 0), F = +A || 0, G = [], H = [], I = Infinity, J = -Infinity;
if (E == null) return null;
for (var K = 0; K < C; K++) for (var L = 0; L < C; L++) {
var M = B.deslocar(+y.lat, +y.lon, -y.raio + L * D, -y.raio + K * D), N = B.paraMotor(z, M.lat, M.lon), O = y.cotas[K * C + L];
if (O < I) I = O; if (O > J) J = O;
G.push(e(N.x), e(N.y), e(O - E + F));
}
for (K = 0; K < C - 1; K++) for (L = 0; L < C - 1; L++) { var P = K * C + L; H.push(P, P + 1, P + C + 1, P, P + C + 1, P + C); }
return { pos: G, idx: H, n: C, cotaObra: Math.round(E * 10) / 10, desnivel: Math.round((J - I) * 10) / 10, min: I, max: J, passo: Math.round(D * 10) / 10 };
}
function t(y, z, A) { var B = Math.pow(2, A), C = Math.PI * (1 - 2 * z / B); return { lat: Math.atan(0.5 * (Math.exp(C) - Math.exp(-C))) * 180 / Math.PI, lon: y / B * 360 - 180 }; }
function u(y, z, A) {
var B = a.IcarGeo; if (!B || !y) return null;
A = A || 36; z = Math.max(30, +z || 150);
for (var C = 18; C >= 16; C--) {
var D = B.deslocar(+y.lat, +y.lon, -z, z), E = B.deslocar(+y.lat, +y.lon, z, -z);
var F = B.tileDe(D.lat, D.lon, C), G = B.tileDe(E.lat, E.lon, C), H = Math.floor(F.x), I = Math.floor(F.y), J = Math.floor(G.x), K = Math.floor(G.y);
var L = J - H + 1, M = K - I + 1;
if (L * M > A && C > 16) continue;
var N = []; for (var O = 0; O < M; O++) for (var P = 0; P < L; P++) N.push({ z: C, x: H + P, y: I + O });
return { z: C, x0: H, y0: I, nx: L, ny: M, tiles: N, resolucao_m: Math.round(B.resolucao(+y.lat, C) * 100) / 100 };
}
return null;
}
function v(y, z) {
var A = a.IcarGeo; if (!A || !z) return null;
return [[z.x0, z.y0], [z.x0 + z.nx, z.y0], [z.x0 + z.nx, z.y0 + z.ny], [z.x0, z.y0 + z.ny]].map(function (B) {
var C = t(B[0], B[1], z.z), D = A.paraMotor(y, C.lat, C.lon); return [e(D.x), e(D.y)];
});
}
function w(y, z) {
var A = c(z && z.premissas), B = [], C = 12345;
function D() { C = (C * 16807) % 2147483647; return C / 2147483647; }
(y || []).forEach(function (E) {
var F = E.poligono; if (!F || F.length < 3 || B.length >= A.maxArvores) return;
var G = Math.abs(h(F)), H = Math.min(Math.floor(G / A.arvorePorM2), A.maxArvores - B.length);
if (H < 1) return;
var I = Infinity, J = Infinity, K = -Infinity, L = -Infinity;
F.forEach(function (Q) { I = Math.min(I, Q[0]); J = Math.min(J, Q[1]); K = Math.max(K, Q[0]); L = Math.max(L, Q[1]); });
for (var M = 0, N = 0; N < H && M < H * 20; M++) {
var O = I + D() * (K - I), P = J + D() * (L - J);
if (i([O, P], F)) { B.push({ x: e(O), y: e(P), escala: e(0.8 + 0.5 * D()) }); N++; }
}
});
return B;
}
var x = { PREMISSAS: b, arvores: w, propostas: p, redeParaPlano: q, metros: f, kVdo: g, faixa: n, tocaCaixa: l, cotaRelevo: r, malhaRelevo: s,
latLonDoTile: t, planoImagem: u, cantosImagem: v };
a.IcarEntorno = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : this);
