/*RA:f9968fced46dad83bdbe28d311659d8e:95636af9e3120b6c172e270341ef1c49*/
(function (a) {
"use strict";
var b = 9, c = 7, d = 26, e = 3, f = 500, g = 200;
var h = 0.5, i = 5;
function j() { return a.IcarGeo || (typeof require === "function" ? require("./icargeo.js") : null); }
function k() { return a.InfMapa || (typeof require === "function" ? require("./infmapa.js") : null); }
function l(P) { return typeof P === "number" && isFinite(P); }
function m(P) { return (P || []).map(function (Q) { return { lat: Q.lat, lon: Q.lon }; }); }
function n(P, Q, R) { var S = P.x - Q, T = P.y - R; return S * S + T * T; }
function o(P, Q, R, S) {
var T = Math.pow(S == null ? b : S, 2), U = -1, V = Infinity, W;
for (W = 0; W < (P || []).length; W++) { var X = n(P[W], Q, R); if (X <= T && X < V) { V = X; U = W; } }
return U;
}
function p(P, Q) { var R = P[Q], S = P[(Q + 1) % P.length]; return { x: (R.x + S.x) / 2, y: (R.y + S.y) / 2, len: Math.sqrt(n(R, S.x, S.y)) }; }
function q(P, Q) { return p(P, Q).len >= d; }
function r(P, Q, R, S) {
var T = Math.pow(S == null ? c : S, 2), U = -1, V = Infinity, W;
if (!P || P.length < 3) return -1;
for (W = 0; W < P.length; W++) {
if (!q(P, W)) continue;
var X = p(P, W), Y = n(X, Q, R);
if (Y <= T && Y < V) { V = Y; U = W; }
}
return U;
}
function s(P, Q, R) {
var S = false, T = (P || []).length, U, V;
for (U = 0, V = T - 1; U < T; V = U++) {
if (((P[U].y > R) !== (P[V].y > R)) && (Q < (P[V].x - P[U].x) * (R - P[U].y) / (P[V].y - P[U].y) + P[U].x)) S = !S;
}
return S;
}
function t(P, Q) { return P && Q >= 0 && Q < P.length && Math.floor(Q) === Q; }
function u(P) { return P && l(P.lat) && l(P.lon) && Math.abs(P.lat) <= 85 && Math.abs(P.lon) <= 180; }
function v(P, Q, R) {
if (!t(P, Q) || !u(R)) return null;
if (P.length >= f) return null;
var S = m(P); S.splice(Q + 1, 0, { lat: R.lat, lon: R.lon }); return S;
}
function w(P, Q) {
if (!t(P, Q)) return { ok: false, motivo: "Selecione um vértice primeiro.", P: P };
if (P.length <= e) return { ok: false, motivo: "O contorno precisa de pelo menos " + e + " vértices.", P: P };
var R = m(P); R.splice(Q, 1); return { ok: true, P: R };
}
function x(P, Q, R) {
if (!t(P, Q) || !u(R)) return null;
var S = m(P); S[Q] = { lat: R.lat, lon: R.lon }; return S;
}
function y(P) {
var Q = j(), R = k().caixa(P), S = Q.fusoDe(R.lon), T = R.lat < 0;
return { G: Q, fuso: S, sul: T };
}
function z(P, Q, R) {
var S = y(P), T = S.G.utm(Q.lat, Q.lon, S.fuso), U = S.G.utm(R.lat, R.lon, S.fuso);
return { e: U.e - T.e, n: U.n - T.n };
}
function A(P, Q, R) {
if (!P || !P.length || !l(Q) || !l(R)) return null;
var S = y(P), T = P.map(function (U) {
var V = S.G.utm(U.lat, U.lon, S.fuso), W = S.G.deUtm(V.e + Q, V.n + R, S.fuso, S.sul); return { lat: W.lat, lon: W.lon };
});
return T.every(u) ? T : null;
}
function B(P, Q, R, S) {
if (!t(P, Q) || !l(R) || !l(S)) return null;
var T = y(P), U = P[Q], V = T.G.utm(U.lat, U.lon, T.fuso), W = T.G.deUtm(V.e + R, V.n + S, T.fuso, T.sul);
return x(P, Q, { lat: W.lat, lon: W.lon });
}
function C(P) { return P ? i : h; }
function D(P) {
var Q = String(P == null ? "" : P).trim().replace(/\s+/g, "").replace(/−/g, "-").replace(",", ".");
if (!/^[+-]?\d+(\.\d+)?$/.test(Q)) return null;
var R = parseFloat(Q); return l(R) ? R : null;
}
function E(P, Q, R, S) {
var T = typeof R === "string" ? D(R) : R, U = typeof S === "string" ? D(S) : S;
if (!t(P, Q)) return { ok: false, motivo: "Selecione um vértice primeiro.", P: P };
if (!l(T) || !l(U) || Math.abs(T) > 85 || Math.abs(U) > 180) return { ok: false, motivo: "Coordenada inválida: use graus decimais (latitude entre −85 e 85, longitude entre −180 e 180).", P: P };
return { ok: true, P: x(P, Q, { lat: T, lon: U }) };
}
function F(P, Q) {
if (!P || !Q || P.length !== Q.length) return false;
for (var R = 0; R < P.length; R++) if (Math.abs(P[R].lat - Q[R].lat) > 1e-10 || Math.abs(P[R].lon - Q[R].lon) > 1e-10) return false;
return true;
}
function G(P) {
if (!P || P.length < 3) return { lados: [], area: { m2: 0, ha: 0 } };
var Q = y(P), R = P.map(function (W) { return Q.G.utm(W.lat, W.lon, Q.fuso); }), S = [];
for (var T = 0; T < R.length; T++) { var U = R[T], V = R[(T + 1) % R.length]; S.push({ de: T, para: (T + 1) % R.length, m: Math.sqrt(Math.pow(V.e - U.e, 2) + Math.pow(V.n - U.n, 2)) }); }
return { lados: S, area: k().area(P) };
}
function H(P) {
if (!P || P.length < e) return { ok: false, cruza: false, motivo: "O contorno precisa de pelo menos " + e + " vértices." };
if (k().seCruza(P)) return { ok: false, cruza: true, motivo: "O contorno se cruzaria (laço de borboleta): a edição foi desfeita. Mova o vértice para outro lugar." };
return { ok: true, cruza: false };
}
function I(P) { return { pilha: [m(P)], i: 0 }; }
function J(P, Q) {
if (!P || F(P.pilha[P.i], Q)) return false;
P.pilha.length = P.i + 1; P.pilha.push(m(Q));
if (P.pilha.length > g) P.pilha.shift();
P.i = P.pilha.length - 1; return true;
}
function K(P) { return !!P && P.i > 0; }
function L(P) { return !!P && P.i < P.pilha.length - 1; }
function M(P) { if (!K(P)) return null; P.i--; return m(P.pilha[P.i]); }
function N(P) { if (!L(P)) return null; P.i++; return m(P.pilha[P.i]); }
var O = {
RAIO_VERTICE: b, RAIO_MEIO: c, LADO_MIN_PX: d, MIN_VERTICES: e, PASSO_M: h, PASSO_GRANDE_M: i,
clonar: m, hitVertice: o, hitMeio: r, pontoMeio: p, temAlcaMeio: q, dentro: s,
inserir: v, apagar: w, mover: x, deslocamentoM: z, transladar: A, empurrar: B, passoTecla: C,
lerNumero: D, definirVertice: E, iguais: F, medidas: G, checar: H,
novoHistorico: I, empilhar: J, podeDesfazer: K, podeRefazer: L, desfazer: M, refazer: N
};
a.InfMapaEdit = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
