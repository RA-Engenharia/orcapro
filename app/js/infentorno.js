/*RA:c67aec026faaa5505aeb53aa7a10e245:e2ca9ed588e2f1f7160bbab35dc06bb2*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = 5;
var d = 150;
var e = 300;
var f = 100;
var g = 5000;
function h() { return a.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
function i(F) { return typeof F === "number" && isFinite(F); }
function j(F) { return Math.round(F * 10) / 10; }
function k(F) { return Math.round(F * 100) / 100; }
function l(F) { return Math.round(F * 1e6) / 1e6; }
function m(F) { return String(F).replace(".", ","); }
function n(F) {
var G = h(), H = 90, I = -90, J = 180, K = -180;
F.forEach(function (M) { H = Math.min(H, M.lat); I = Math.max(I, M.lat); J = Math.min(J, M.lon); K = Math.max(K, M.lon); });
var L = G.fusoDe((J + K) / 2);
return { fuso: L, U: F.map(function (M) { var N = G.utm(M.lat, M.lon, L); return { e: N.e, n: N.n }; }), caixa: { sul: H, norte: I, oeste: J, leste: K, lat: (H + I) / 2, lon: (J + K) / 2 } };
}
function o(F) {
var G = null, H = F.length, I, J;
for (I = 0; I < H; I++) {
var K = F[I], L = F[(I + 1) % H], M = L.e - K.e, N = L.n - K.n, O = Math.sqrt(M * M + N * N); if (O < 1e-6) continue;
var P = M / O, Q = N / O, R = Infinity, S = -Infinity, T = Infinity, U = -Infinity;
for (J = 0; J < H; J++) { var V = (F[J].e - K.e) * P + (F[J].n - K.n) * Q, W = -(F[J].e - K.e) * Q + (F[J].n - K.n) * P; R = Math.min(R, V); S = Math.max(S, V); T = Math.min(T, W); U = Math.max(U, W); }
var X = (S - R) * (U - T);
if (!G || X < G.area - 1e-9) G = { area: X, w: S - R, h: U - T, ang: Math.atan2(Q, P) / b };
}
return G;
}
function p(F) {
if (!F || F.length < 3) return { ok: false, texto: "", aviso: null };
var G = n(F), H = o(G.U);
if (!H) return { ok: false, texto: "", aviso: null };
var I = Math.max(H.w, H.h), J = Math.min(H.w, H.h), K = J > 0.01 ? I / J : Infinity;
var L = H.w >= H.h ? H.ang : H.ang + 90; L = ((L % 180) + 180) % 180;
var M = Math.round(I) + " × " + Math.round(J) + " m (proporção " + (isFinite(K) ? m(j(K)) : "—") + ":1)";
var N = K > c ? "A área desenhada é uma faixa estreita: " + Math.round(I) + " m por " + Math.round(J) + " m (proporção " + (isFinite(K) ? m(j(K)) : "—") + ":1, o limite de aviso é " + c + ":1). Se não era isso, limpe e desenhe de novo; a superfície sairá com esse mesmo formato." : null;
return { ok: true, largura_m: j(I), altura_m: j(J), razao: isFinite(K) ? k(K) : null, anguloGraus: Math.round(L * 10) / 10, estreita: K > c, texto: M, aviso: N, caixa: G.caixa };
}
function q(F, G, H) {
H = H || {};
var I = h(), J = n(F), K = J.fuso, L = J.caixa;
var M = G && i(+G.lat) && i(+G.lon) && G.lat !== null && G.lat !== "" ? { lat: +G.lat, lon: +G.lon } : { lat: L.lat, lon: L.lon };
var N = I.utm(M.lat, M.lon, K), O = N.e, P = N.n;
var Q = J.U.map(function (ba) { return ba.e - O; }), R = J.U.map(function (ba) { return ba.n - P; });
var S = i(+H.margem) && +H.margem >= 0 ? +H.margem : f;
var T = Math.min.apply(null, Q), U = Math.max.apply(null, Q), V = Math.min.apply(null, R), W = Math.max.apply(null, R);
var X = Math.max(U - T, W - V);
var Y = { xmin: k(T - S), xmax: k(U + S), ymin: k(V - S), ymax: k(W + S) };
var Z = (Y.xmin + Y.xmax) / 2, _ = (Y.ymin + Y.ymax) / 2;
var $ = Math.max(+H.raioMin || d, Math.sqrt(Math.pow(Y.xmax - Y.xmin, 2) + Math.pow(Y.ymax - Y.ymin, 2)) / 2);
var aa = I.deUtm(O + Z, P + _, K, L.lat < 0);
return { origem: { lat: l(M.lat), lon: l(M.lon), anguloNorte: G && i(+G.anguloNorte) ? +G.anguloNorte : r(M.lat, M.lon, K) },
centro: { lat: l(aa.lat), lon: l(aa.lon), x: k(Z), y: k(_) }, regiao: Y, raio_m: j($), folga_m: S, lado_m: j(X), fuso: K, sul: L.lat < 0, e0: O, n0: P,
grande: X > g };
}
function r(F, G, H) { var I = h(), J = I.utm(F, G, H), K = I.utm(F + 0.001, G, H); return Math.round(I.norteDeTrueNorth(K.e - J.e, K.n - J.n) * 1e4) / 1e4; }
function s(F, G, H, I) {
I = I || {};
var J = (i(+I.elev) ? +I.elev : 35) * b, K = (i(+I.azim) ? +I.azim : 0) * b, L = (i(+I.fov) ? +I.fov : 45) * b;
var M = Math.max(120, H / Math.tan(L / 2) * 1.15);
var N = M * Math.cos(J), O = M * Math.sin(J);
var P = +F.x || 0, Q = +F.y || 0;
return { pos: [k(P + N * Math.sin(K)), k((+G || 0) + O), k(-Q + N * Math.cos(K))], alvo: [k(P), k(+G || 0), k(-Q)], up: [0, 1, 0], dist: j(M), elevacao: I.elev != null ? +I.elev : 35 };
}
function t(F, G, H) {
var I = h(), J = i(+H) && +H > 0 ? +H : e;
return [[-J, J], [J, J], [J, -J], [-J, -J]].map(function (K) { var L = I.deslocar(F, G, K[0], K[1]); return { lat: l(L.lat), lon: l(L.lon) }; });
}
function u(F) { var G = F.filter(i).slice().sort(function (I, J) { return I - J; }); if (!G.length) return null; var H = Math.floor(G.length / 2); return G.length % 2 ? G[H] : (G[H - 1] + G[H]) / 2; }
function v(F, G, H, I) {
I = I || {};
var J = u((H || []).map(function (K) { return K.y; }));
if (J == null) J = i(+I.cota) ? +I.cota : 0;
return { chave: F, lat: G.origem.lat, lon: G.origem.lon, norte: G.origem.anguloNorte, x0: 0, y0: 0, zChao: k(J), altitude: k(J), ajuste: +I.ajuste || 0,
recortar: false, regiao: { xmin: G.regiao.xmin, xmax: G.regiao.xmax, ymin: G.regiao.ymin, ymax: G.regiao.ymax }, reajustar: !!I.reajustar };
}
function w(F, G, H) { return h().paraMotor({ lat: F.lat, lon: F.lon, x0: 0, y0: 0, norte: F.anguloNorte || 0 }, G, H); }
var x = { sobreposto: { google: true, projeto: true }, "so-google": { google: true, projeto: false }, "so-projeto": { google: false, projeto: true } };
function y(F) { return x[F] ? F : "sobreposto"; }
function z(F) { return x[y(F)]; }
function A(F) { var G = +F; if (!isFinite(G)) return 0.6; return Math.max(0, Math.min(1, G)); }
function B(F, G) { var H = z(F); return { visivel: H.projeto, opacidade: H.projeto ? A(G) : 0 }; }
var C = "clique no seu nome (canto superior direito da tela) › Licença › cole a chave › Ativar";
function D(F) {
var G = F ? F.s : 0, H = (F && F.j) || {};
if (G === 403) return { tipo: "licenca", acao: "licenca", texto: "O servidor da RA recusou o pedido do 3D do Google porque este programa está SEM LICENÇA ATIVA. Ative sua licença do OrçaPRO neste programa: " + C + ". Depois volte e toque em Entorno 3D de novo." };
if (G === 503 && H.semChave) return { tipo: "sem-chave", texto: "O servidor da RA ainda não tem a chave do 3D do Google configurada (nada a fazer neste aparelho). Avise a RA." };
if (G === 503) return { tipo: "servidor", texto: "O servidor da RA não respondeu agora (503). Tente de novo em alguns minutos." };
if (G === 0) return { tipo: "rede", texto: "Sem conexão com o servidor da RA: confira a internet e tente de novo." };
if (G === 200 && H.ok && H.chave) return { tipo: "ok", texto: "" };
return { tipo: "erro", texto: "O 3D do Google não abriu: " + (H.error ? String(H.error).slice(0, 160) : "o servidor respondeu " + G) + "." };
}
var E = {
RAZAO_MAX: c, MARGEM: f, RAIO_MIN: d, CAMINHO_LICENCA: C, MODOS: x,
areaPadrao: t, RAIO_PADRAO: e, dimensoes: p, retanguloMinimo: o, enquadrar: q, camera: s, configGoogle: v, paraMotor: w, anguloDaQuadricula: r,
modoValido: y, camadas: z, opacidade: A, superficie: B, mensagemGoogle: D, mediana: u
};
a.InfEntorno = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
