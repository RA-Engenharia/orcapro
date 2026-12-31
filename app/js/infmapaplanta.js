/*RA:59bc3823a3aec15e101b3a4c75dabe9d:a34212f90516bdb01c686e64e282812d*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = {
zMin: 16, zMax: 19,
zPiso: 12,
tilesMax: 64,
tilesTotal: 400,
ladoTilesMax: 20,
lote: 64,
margem: 0.15,
ladoMaxM: 6000
};
var d = "Imagem: Esri, Maxar, Earthstar Geographics e a comunidade de usuários GIS";
var e = "Sem local da obra: localize a obra no Terreno pelo mapa ou na aba Local para ligar o mapa de fundo.";
function f() { return a.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
function g(I) { return typeof I === "number" && isFinite(I); }
function h(I) { return Math.round(I * 100) / 100; }
function i(I) { return Math.round(I * 1e6) / 1e6; }
function j(I, J, K) { return I < J ? J : I > K ? K : I; }
function k(I, J, K) { var L = 256 * Math.pow(2, K), M = I * b; return { x: (J + 180) / 360 * L, y: (1 - Math.log(Math.tan(M) + 1 / Math.cos(M)) / Math.PI) / 2 * L }; }
function l(I, J, K) {
var L = 256 * Math.pow(2, K), M = Math.PI * (1 - 2 * J / L);
return { lat: Math.atan((Math.exp(M) - Math.exp(-M)) / 2) / b, lon: I / L * 360 - 180 };
}
function m(I, J, K, L) { var M = l(K, L, J), N = f().paraMotor(I, M.lat, M.lon); return { x: N.x, z: -N.y }; }
function n(I, J, K, L) { var M = f().deMotor(I, K, -L); return k(M.lat, M.lon, J); }
function o(I, J) { return 156543.03392 * Math.cos(I * b) / Math.pow(2, J); }
function p(I, J) {
var K = I && I.terreno ? I.terreno.implantacao : null;
if (K && K.lat != null && K.lat !== "" && K.lon != null && K.lon !== "" && g(+K.lat) && g(+K.lon) && Math.abs(+K.lat) <= 90 && Math.abs(+K.lon) <= 180)
return { lat: +K.lat, lon: +K.lon, norte: g(+K.anguloNorte) ? +K.anguloNorte : 0, x0: 0, y0: 0, fonte: "implantação do terreno" };
if (J && g(+J.lat) && g(+J.lon) && Math.abs(+J.lat) <= 90 && Math.abs(+J.lon) <= 180)
return { lat: +J.lat, lon: +J.lon, norte: g(+J.anguloNorte) ? +J.anguloNorte : 0, x0: 0, y0: 0, fonte: "local da obra (Içamento)" };
return null;
}
function q(I, J, K) {
K = K || {};
var L = K.zMin != null ? K.zMin : c.zMin, M = K.zMax != null ? K.zMax : c.zMax;
if (!(J > 0)) return M;
return j(Math.ceil(Math.log(156543.03392 * Math.cos(I * b) / J) / Math.LN2 - 1e-9), L, M);
}
function r(I, J, K) { return { x: I[0] * J + I[2] * K + I[4], z: I[1] * J + I[3] * K + I[5] }; }
function s(I) { return [[I.x0, I.z0], [I.x1, I.z0], [I.x1, I.z1], [I.x0, I.z1]]; }
function t(I, J, K) {
var L = s(K).map(function (S) { return n(I, J, S[0], S[1]); }), M = L.map(function (S) { return S.x; }), N = L.map(function (S) { return S.y; });
var O = Math.floor(Math.min.apply(null, M) / 256), P = Math.floor(Math.max.apply(null, M) / 256), Q = Math.floor(Math.min.apply(null, N) / 256), R = Math.floor(Math.max.apply(null, N) / 256);
return { z: J, x0: O, y0: Q, nx: P - O + 1, ny: R - Q + 1 };
}
function u(I, J, K) {
K = K || {};
if (!J || !g(J.lat) || !g(J.lon)) return { ok: false, motivo: e, semGeo: true };
if (!I || !g(I.x0) || !g(I.x1) || !g(I.z0) || !g(I.z1) || !(I.x1 > I.x0) || !(I.z1 > I.z0)) return { ok: false, motivo: "A planta ainda não tem uma área desenhada para pôr o mapa." };
var L = Math.max(I.x1 - I.x0, I.z1 - I.z0);
if (L > c.ladoMaxM) return { ok: false, motivo: "A área da planta passa de " + (c.ladoMaxM / 1000) + " km: aproxime a vista para pedir a foto." };
var M = g(K.margem) ? K.margem : c.margem, N = (I.x1 - I.x0) * M, O = (I.z1 - I.z0) * M;
var P = { x0: I.x0 - N, x1: I.x1 + N, z0: I.z0 - O, z1: I.z1 + O };
var Q = K.tilesMax || c.tilesMax, R = q(J.lat, K.mPorPx, K), S = null, T = null;
for (; R >= c.zPiso; R--) {
S = t(J, R, P);
if (S.nx * S.ny <= Q && S.nx <= c.ladoTilesMax && S.ny <= c.ladoTilesMax) break;
S = null;
}
if (!S) return { ok: false, motivo: "Não consegui montar a foto desta área (blocos demais mesmo no zoom mínimo): aproxime a vista." };
var U = q(J.lat, K.mPorPx, K);
if (R < c.zMin) T = "A área é grande demais para a nitidez z" + c.zMin + ": a foto saiu em z" + R + " (menos nítida). Aproxime a vista para ganhar detalhe.";
else if (R < U) T = "Nitidez limitada a z" + R + " pelo teto de " + Q + " blocos; aproxime a vista para z" + U + ".";
var V = S.nx * 256, W = S.ny * 256, X = S.x0 * 256, Y = S.y0 * 256;
var Z = m(J, R, X, Y), _ = m(J, R, X + V, Y), $ = m(J, R, X, Y + W);
var aa = [(_.x - Z.x) / V, (_.z - Z.z) / V, ($.x - Z.x) / W, ($.z - Z.z) / W, Z.x, Z.z];
var ba = m(J, R, X + V, Y + W), ca = m(J, R, X + V / 2, Y + W / 2), da = r(aa, V, W), ea = r(aa, V / 2, W / 2);
var fa = Math.max(Math.sqrt(Math.pow(ba.x - da.x, 2) + Math.pow(ba.z - da.z, 2)), Math.sqrt(Math.pow(ca.x - ea.x, 2) + Math.pow(ca.z - ea.z, 2)));
var ga = []; for (var ha = 0; ha < S.ny; ha++) for (var ia = 0; ia < S.nx; ia++) ga.push({ z: R, x: S.x0 + ia, y: S.y0 + ha });
var ja = []; for (var ka = 0; ka < ga.length; ka += c.lote) ja.push(ga.slice(ka, ka + c.lote));
return { ok: true, z: R, resolucao_m: h(o(J.lat, R)), x0: S.x0, y0: S.y0, nx: S.nx, ny: S.ny, w: V, h: W, tiles: ga, lotes: ja, matriz: aa.map(i), erroMax_m: h(fa), caixa: P, aviso: T, pedidoZ: U };
}
function v(I, J, K) {
K = K || {};
var L = u(I, J, { mPorPx: K.mPorPx, zMax: K.zMax, zMin: K.zMin, margem: K.margem });
if (!L.ok) return L;
var M = { mPorPx: K.mPorPx, zMax: K.zMax, zMin: K.zMin, tilesMax: c.tilesTotal }, N = u(I, J, M);
if (N.ok && N.z < N.pedidoZ) { var O = u(I, J, { mPorPx: K.mPorPx, zMax: K.zMax, zMin: K.zMin, tilesMax: c.tilesTotal, margem: 0.03 }); if (O.ok && O.z > N.z) N = O; }
var P = [L];
if (N.ok && N.z > L.z) P.push(N);
return { ok: true, etapas: P, z: P[P.length - 1].z, pedidoZ: L.pedidoZ };
}
function w(I, J, K, L) {
if (!I || !I.ok || !J || !K) return false;
var M = q(K.lat, (L || {}).mPorPx, L);
if (M !== I.pedidoZ) return false;
var N = I.matriz, O = N[0] * N[3] - N[1] * N[2]; if (!O) return false;
return s(J).every(function (P) {
var Q = P[0] - N[4], R = P[1] - N[5], S = (N[3] * Q - N[2] * R) / O, T = (-N[1] * Q + N[0] * R) / O;
return S >= 0 && S <= I.w && T >= 0 && T <= I.h;
});
}
function x(I) { return "matrix(" + I.map(function (J) { return String(Math.round(J * 1e9) / 1e9); }).join(" ") + ")"; }
function y(I) { return I ? { x0: I.x, z0: I.y, x1: I.x + I.w, z1: I.y + I.h } : null; }
function z() { return { ligado: {}, opacidade: 0.75 }; }
function A(I) {
var J = z();
if (I && typeof I === "object") {
if (I.ligado && typeof I.ligado === "object") Object.keys(I.ligado).forEach(function (K) { if (I.ligado[K] === true) J.ligado[String(K).slice(0, 80)] = true; });
if (g(+I.opacidade)) J.opacidade = j(+I.opacidade, 0.1, 1);
if (I.folha === true || I.folha === false) J.folha = I.folha;
}
return J;
}
var B = { dpi: 200, ladoMaxPx: 4096, mmRodape: 2.2 };
function C(I, J, K, L) {
L = L || {};
if (!I || !(I.w > 0) || !(I.h > 0) || !(J > 0)) return { ok: false, motivo: "A vista da folha não tem área ou escala." };
var M = g(L.dpi) && L.dpi > 0 ? L.dpi : B.dpi, N = g(L.ladoMaxPx) && L.ladoMaxPx > 0 ? L.ladoMaxPx : B.ladoMaxPx;
var O = J * 0.0254 / M, P = g(K) ? o(K, c.zMax) : 0, Q = Math.max(I.w, I.h) / N, R = O, S = "impressao";
if (P > R) { R = P; S = "nativa"; }
if (Q > R) { R = Q; S = "teto"; }
return { ok: true, mPorPx: R, pxW: Math.max(1, Math.ceil(I.w / R)), pxH: Math.max(1, Math.ceil(I.h / R)), dpiEfetivo: Math.round(J * 0.0254 / R), dpiPedido: M, limitadoPor: S };
}
function D(I, J, K) {
return [I[0] / K, I[1] / K, I[2] / K, I[3] / K, (I[4] - J.x0) / K, (I[5] - J.z0) / K].map(i);
}
function E(I) { return String(I == null ? "" : I).replace(/[&<>"]/g, function (J) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;" }[J]; }); }
function F(I, J) { return "Mapa de fundo: " + d + " · z" + I + (J ? " · ~" + J + " dpi" : ""); }
function G(I, J, K, L, M) {
I = String(I == null ? "" : I);
var N = /<rect\b[^>]*class="d2-papel"[^>]*\/>/, O = N.exec(I); if (!O || !K || !J) return I;
var P = B.mmRodape * M / 1000, Q = '<g class="inf-mapa-fundo" data-inf-mapa-fundo="1" pointer-events="none"><image href="' + K + '" x="' + i(J.x) + '" y="' + i(J.y) + '" width="' + i(J.w) + '" height="' + i(J.h) + '" preserveAspectRatio="none"/></g>';
var R = L ? '<text class="inf-mapa-rodape" x="' + i(J.x + P * 0.6) + '" y="' + i(J.y + J.h - P * 0.6) + '" font-size="' + i(P) + '" fill="#222">' + E(L) + "</text>" : "";
var S = I.slice(0, O.index + O[0].length) + Q + I.slice(O.index + O[0].length), T = S.lastIndexOf("</svg>");
return T >= 0 ? S.slice(0, T) + R + S.slice(T) : S + R;
}
var H = { LIM: c, ATRIBUICAO: d, MSG_SEM_GEO: e, pixelMerc: k, latLonDePixel: l, obraDePixel: m, pixelDeObra: n,
resolucao: o, geoDaObra: p, zoomPara: q, blocosDe: t, planejar: u, planejarEtapas: v, serve: w, aplicar: r, transformSvg: x,
caixaDeViewBox: y, FOLHA: B, resolucaoFolha: C, matrizParaRaster: D, rodapeFolha: F, injetarNoSvg: G, estadoPadrao: z, normalizar: A };
a.InfMapaPlanta = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
