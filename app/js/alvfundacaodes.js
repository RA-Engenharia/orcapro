/*RA:6d07260f91b752aa4d147211417bda57:ab35241b51fc1f32422b58d0c27b88d3*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c(E) { return Array.isArray(E) ? E : []; }
function d(E) { return String(E == null ? "" : E).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function e(E, F) { return Number(E).toFixed(F == null ? 2 : F).replace(".", ","); }
function f(E) { return String(Math.round(E * 1000) / 10).replace(".", ","); }
function g(E) { return Math.round(E * 100) / 100; }
function h() { return b("AlvFundacao", "./alvfundacao.js"); }
function i() { return b("AlvMapa", "./alvmapa.js"); }
var j = "#c0392b", k = "#cfd4da";
function l(E, F) { return E.sentidos && /^[is][xz]$/.test(F[0]) ? F[1].replace(/, .*/, ", ") + E.sentidos[F[0].charAt(1)] : F[1]; }
var m = [["w", "Afundamento", "mm", 1, 1000], ["p", "Pressão no solo", "kPa", 0, 1], ["ix", "Momento embaixo, horizontal", "kN·m/m", 1, 1], ["iz", "Momento embaixo, vertical", "kN·m/m", 1, 1], ["sx", "Momento em cima, horizontal", "kN·m/m", 1, 1], ["sz", "Momento em cima, vertical", "kN·m/m", 1, 1]];
function n(E) {
if (E.tipo === "radier") return m.map(function (F) { return { id: F[0], nome: l(E, F) }; });
return E.tipo === "corrida" ? [{ id: "tensao", nome: "Pressão no solo" }, { id: "uso", nome: "Quanto do limite usa" }] : [{ id: "carga", nome: "Carga por estaca" }, { id: "mom", nome: "Momento nas vigas" }];
}
function o(E) { var F = h().eixo(E), G = (E.A || E.b) / 2, H = Math.sqrt(Math.pow(F.b[0] - F.a[0], 2) + Math.pow(F.b[1] - F.a[1], 2)) || 1, I = -(F.b[1] - F.a[1]) / H * G, J = (F.b[0] - F.a[0]) / H * G; return [[F.a[0] + I, F.a[1] + J], [F.b[0] + I, F.b[1] + J], [F.b[0] - I, F.b[1] - J], [F.a[0] - I, F.a[1] - J]]; }
function p(E) { var F = E.t / 2, G = E.dir, H = [E.o[0] + G[0] * E.L, E.o[1] + G[1] * E.L]; return [[E.o[0] - G[1] * F, E.o[1] + G[0] * F], [H[0] - G[1] * F, H[1] + G[0] * F], [H[0] + G[1] * F, H[1] - G[0] * F], [E.o[0] + G[1] * F, E.o[1] - G[0] * F]]; }
function q(E) { var F = E.dir, G = E.A / 2, H = E.B / 2; return [[-G, -H], [G, -H], [G, H], [-G, H]].map(function (I) { return [E.p[0] + I[0] * F[0] - I[1] * F[1], E.p[1] + I[0] * F[1] + I[1] * F[0]]; }); }
function r(E) { var F = E.dir; return E.estacas === 1 ? [E.p] : [[E.p[0] - F[0] * E.e / 2, E.p[1] - F[1] * E.e / 2], [E.p[0] + F[0] * E.e / 2, E.p[1] + F[1] * E.e / 2]]; }
function s(E) { var F = 1e9, G = -1e9, H = 1e9, I = -1e9; function J(K) { F = Math.min(F, K[0]); G = Math.max(G, K[0]); H = Math.min(H, K[1]); I = Math.max(I, K[1]); } if (E.tipo === "radier") c(E.contorno).forEach(J); else c(E.pecas).forEach(function (K) { o(K).forEach(J); }); c(E.blocos).forEach(function (K) { q(K).forEach(J); }); c(E.paredes).forEach(function (K) { p(K).forEach(J); }); return { x0: F, x1: G, z0: H, z1: I }; }
function t(E, F) {
F = F || {}; var G = n(E).filter(function (ba) { return ba.id === F.modo; })[0] || n(E)[0], H = F.w || 620, I = F.h || 420, J = s(E), K = Math.min((H - 50) / (J.x1 - J.x0), (I - 50) / (J.z1 - J.z0)), L = (H - (J.x1 - J.x0) * K) / 2, M = (I - (J.z1 - J.z0) * K) / 2, N = [], O = [], P = "", Q = 0, R;
function S(ba) { return g(L + (ba[0] - J.x0) * K) + "," + g(M + (ba[1] - J.z0) * K); }
function T(ba, ca, da) { return '<polygon points="' + ba.map(S).join(" ") + '" fill="' + ca + '"' + (da || "") + "/>"; }
function U(ba, ca, da, ea) { var fa = S(ba).split(","); return '<text x="' + fa[0] + '" y="' + g(+fa[1] + (ea || 0)) + '" font-size="11" font-weight="600" text-anchor="middle" dominant-baseline="middle" fill="' + (da || "#14233B") + '" stroke="#fff" stroke-width="3" paint-order="stroke">' + d(ca) + "</text>"; }
if (E.tipo === "radier") {
var V = m.filter(function (ba) { return ba[0] === G.id; })[0], W = E.campo, X = W[G.id]; P = V[2]; Q = V[3];
var Y = W.con.map(function (ba) { return Math.max(0, (X[ba[0]] + X[ba[1]] + X[ba[2]] + X[ba[3]]) / 4 * V[4]); }); O = Y;
} else if (E.tipo === "corrida") { O = E.pecas.map(function (ba) { return G.id === "tensao" ? ba.tensao : ba.uso * 100; }); P = G.id === "tensao" ? "kPa" : "%"; }
else { O = G.id === "carga" ? E.blocos.map(function (ba) { return ba.porEstaca; }) : E.pecas.map(function (ba) { return Math.max(ba.Mi, ba.Ms); }); P = G.id === "carga" ? "kN" : "kN·m"; Q = G.id === "carga" ? 0 : 1; }
var Z = Math.max.apply(null, O.concat([0])), _ = Math.min.apply(null, O.concat([Z])); if (Z - _ < Math.max(1e-9, Z * 0.02)) _ = 0; if (!(Z > 0)) Z = 1;
var $ = G.id === "tensao" ? E.op.sigAdm : G.id === "uso" ? 100 : G.id === "carga" ? E.estaca.carga : 0; if ($ > 0) { _ = 0; Z = Math.max($, Z); } R = { modo: G.id === "uso" ? "uso" : G.id, min: _, max: Z, casas: Q }; function aa(ba) { return i() ? i().cor(ba, R) : "#9db7dd"; }
if (E.tipo === "radier") {
E.campo.con.forEach(function (ba, ca) { var da = ba.map(function (fa) { var ga = E.campo.nos[fa]; return [E.campo.x0 + ga.x, E.campo.z0 + ga.z]; }), ea = aa(O[ca]); N.push(T(da, ea, ' stroke="' + ea + '" stroke-width=".7"')); });
N.push(T(E.contorno, "none", ' stroke="#14233B" stroke-width="1.6"'));
} else {
E.pecas.forEach(function (ba, ca) { N.push(T(o(ba), G.id === "carga" ? k : aa(O[ca]), ' stroke="#14233B" stroke-width="' + (F.sel === ba.id ? 2.6 : 0.9) + '" data-fund-peca="' + d(ba.id) + '"')); });
c(E.blocos).forEach(function (ba, ca) { N.push(T(q(ba), G.id === "carga" ? aa(O[ca]) : "#eef1f5", ' stroke="#14233B" stroke-width="1.2" data-fund-bloco="' + ca + '"')); r(ba).forEach(function (da) { var ea = S(da).split(","); N.push('<circle cx="' + ea[0] + '" cy="' + ea[1] + '" r="' + g(E.estaca.d / 2 * K) + '" fill="none" stroke="#14233B" stroke-width="1" stroke-dasharray="4 2.5"/>'); }); });
}
c(E.paredes).forEach(function (ba) { N.push(T(p(ba), E.tipo === "radier" ? "none" : "#ffffff", ' fill-opacity=".45" stroke="#14233B" stroke-width=".7" stroke-dasharray="5 3"')); });
if (E.tipo !== "radier") E.pecas.forEach(function (ba, ca) { var da = h().eixo(ba), ea = E.tipo === "baldrame" ? 0.25 / Math.max(1, ba.apoios.length - 1) * 2 : 0.5, fa = [da.a[0] + (da.b[0] - da.a[0]) * ea, da.a[1] + (da.b[1] - da.a[1]) * ea]; if (G.id === "carga") { N.push(U(fa, ba.nome)); return; } N.push(U(fa, ba.nome + ": " + e(O[ca], Q))); });
if (G.id === "carga" && E.tipo === "baldrame") E.blocos.forEach(function (ba, ca) { N.push(U(ba.p, e(O[ca], 0))); });
if (E.tipo === "radier") c(E.paredes).forEach(function (ba) { N.push(U([ba.o[0] + ba.dir[0] * ba.L / 2, ba.o[1] + ba.dir[1] * ba.L / 2], ba.nome)); });
return { svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + H + " " + I + '" width="100%" role="img" aria-label="' + d("Planta da fundação: " + G.nome) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + H + '" height="' + I + '" fill="#fff"/>' + N.join("") + "</svg>", min: _, max: Z, un: P, casas: Q, limite: $ > 0 ? $ : null, titulo: G.nome, modo: G.id, mapa: R };
}
function u(E, F) {
if (E.tipo === "radier") return { b: 0.9, h: E.h, t: c(E.paredes)[0].t, borda: true, linhas: ["ix", "iz", "sx", "sz"].map(function (H) { return E.ferro[H] ? E.ferro[H].nome + ": " + E.ferro[H].texto : ""; }).filter(Boolean), titulo: "Radier, corte na borda" };
var G = E.pecas[F || 0]; if (!G) return null;
if (E.tipo === "corrida") return { b: G.A, h: G.h, t: G.t, prof: E.prof, sup: G.longo.sup, inf: G.longo.inf, trans: G.principal, linhas: ["Atravessado, embaixo: " + G.principal.texto, "Corrido, embaixo: " + G.longo.inf.texto, "Corrido, em cima: " + G.longo.sup.texto], titulo: "Sapata da parede " + G.nome };
return { b: G.b, h: G.h, t: G.t, prof: E.prof, sup: G.sup, inf: G.inf, estribo: G.estribo, linhas: ["Em cima: " + (G.sup ? G.sup.texto : "não cabe"), "Embaixo: " + (G.inf ? G.inf.texto : "não cabe"), "Estribo: " + (G.estribo ? G.estribo.texto : "não passa")], titulo: "Viga da parede " + G.nome };
}
function v(E, F, G) {
var H = F.b, I = F.h, J = F.borda ? 0 : -H / 2, K = Math.max(0, F.prof || 0), L = K + 0.3, M = F.borda ? 0.3 : -F.t / 2;
E.ret(J - (F.borda ? 0.05 : 0.05), -I - 0.05, H + (F.borda ? 0.05 : 0.1), 0.05, "#e9e4d8", 0.18); E.ret(J, -I, H, I, k, 0.5); E.ret(M, 0, F.t, L, "#d9d6cf", 0.35);
if (K) { E.lin(J - 0.12, K, M, K, "#7a5a2f", 0.35); E.lin(M + F.t, K, J + H + 0.12, K, "#7a5a2f", 0.35); }
function N(O, P) { if (!O || !O.n) return; var Q = H - 2 * G - 0.02, R = O.phi / 1000, S = Math.max(2, Math.floor((Q + 0.02) / (R + 0.02) + 0.05)), T, U = O.n, V = 0, W; while (U > 0) { W = Math.min(U, S); for (T = 0; T < W; T++) E.bola(J + G + 0.01 + (W > 1 ? Q * T / (W - 1) : 0), P + V * (P < -I / 2 ? 1 : -1) * (R + 0.02), Math.max(0.005, R / 2)); U -= W; V++; } }
if (F.borda) { [-I + G, -G].forEach(function (O, P) { E.lin(J + G, O, J + H, O, j, 0.5); for (var Q = J + G + 0.03; Q < J + H - 0.02; Q += 0.15) E.bola(Q, O + (P ? -0.009 : 0.009), 0.006); }); E.lin(J + G, -I + G, J + G, -G, j, 0.5); }
else if (F.trans) { E.lin(J + G, -I + G, J + H - G, -I + G, j, 0.5); E.lin(J + G, -I + G, J + G, -I + G + Math.min(0.1, I - 2 * G), j, 0.5); E.lin(J + H - G, -I + G, J + H - G, -I + G + Math.min(0.1, I - 2 * G), j, 0.5); N(F.inf, -I + G + 0.012); N(F.sup, -G - 0.005); }
else { [[J + G, -G, J + H - G, -G], [J + H - G, -G, J + H - G, -I + G], [J + H - G, -I + G, J + G, -I + G], [J + G, -I + G, J + G, -G]].forEach(function (O) { E.lin(O[0], O[1], O[2], O[3], j, 0.35); }); N(F.inf, -I + G + 0.012); N(F.sup, -G - 0.012); }
if (!F.borda) E.cota(J, -I - 0.05, J + H, -I - 0.05, 1, f(H)); E.cota(J + H, -I, J + H, 0, 1, f(I)); if (K) E.cota(J + H, 0, J + H, K, 1, f(K));
return { x0: J - 0.12, x1: J + H + 0.12, y0: -I - 0.05, y1: L };
}
function w(E, F) {
var G = u(E, F); if (!G) return ""; var H = 330, I = 230, J = (G.prof || 0) + 0.3, K = Math.min((H - 110) / (G.b + 0.24), (I - 60) / (G.h + 0.05 + J)), L = G.borda ? 40 : H / 2 - 14, M = 16 + J * K, N = [];
function O(Q) { return g(L + Q * K); } function P(Q) { return g(M - Q * K); }
v({ ret: function (Q, R, S, T, U, V) { N.push('<rect x="' + O(Q) + '" y="' + P(R + T) + '" width="' + g(S * K) + '" height="' + g(T * K) + '" fill="' + U + '" stroke="#14233B" stroke-width="' + V * 2.4 + '"/>'); }, lin: function (Q, R, S, T, U, V) { N.push('<line x1="' + O(Q) + '" y1="' + P(R) + '" x2="' + O(S) + '" y2="' + P(T) + '" stroke="' + U + '" stroke-width="' + V * 4 + '" stroke-linecap="round"/>'); }, bola: function (Q, R, S) { N.push('<circle cx="' + O(Q) + '" cy="' + P(R) + '" r="' + Math.max(2.2, g(S * K)) + '" fill="' + j + '"/>'); },
cota: function (Q, R, S, T, U, V) { var W = Math.abs(R - T) < 1e-6, X = 16; if (W) N.push('<path d="M' + O(Q) + " " + (P(R) + X) + "H" + O(S) + "M" + O(Q) + " " + (P(R) + X - 4) + "v8M" + O(S) + " " + (P(R) + X - 4) + 'v8" stroke="#14233B" fill="none"/><text x="' + g((O(Q) + O(S)) / 2) + '" y="' + (P(R) + X + 13) + '" font-size="11" text-anchor="middle" fill="#14233B">' + V + "</text>"); else { var Y = O(Q) + X + 8, Z = g((P(R) + P(T)) / 2); N.push('<path d="M' + Y + " " + P(R) + "V" + P(T) + "M" + (Y - 4) + " " + P(R) + "h8M" + (Y - 4) + " " + P(T) + 'h8" stroke="#14233B" fill="none"/><text x="' + (Y + 7) + '" y="' + Z + '" font-size="11" dominant-baseline="middle" fill="#14233B">' + V + "</text>"); } } }, G, 0.04);
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + H + " " + I + '" width="100%" role="img" aria-label="' + d(G.titulo + ". " + G.linhas.join(". ")) + '" font-family="Arial,Helvetica,sans-serif"><rect width="' + H + '" height="' + I + '" fill="#fff"/>' + N.join("") + "</svg>";
}
var x = [20, 25, 50, 75, 100, 125, 150, 200, 250];
function y(E, F) {
var G = E.fund, H = E.D, I = b("AcoPranchas", "./acopranchas.js"), J = H.E.T, K = E.geo.area, L = Math.max(250, K.w * 0.4), M = K.w - L - 8, N = s(G), O = N.x1 - N.x0, P = N.z1 - N.z0, Q = 26, R = M - 2 * Q, S = K.h - 2 * Q - 18, T = x.filter(function (Ca) { return O * 1000 / Ca <= R && P * 1000 / Ca <= S; })[0] || 250, U = 1000 / T, V = K.x + Q + (R - O * U) / 2, W = K.y + 16 + Q + Math.min(30, (S - P * U) / 2), X = K.x + M + 6, Y = K.y + 2;
function Z(Ca) { return [V + (Ca[0] - N.x0) * U, W + (Ca[1] - N.z0) * U]; }
I.tituloVista(H, K.x + 4, K.y + 2, "PLANTA DA FUNDAÇÃO: " + G.nome.toUpperCase(), "ESCALA 1:" + T);
if (G.tipo === "radier") F.poli(H, G.contorno.map(Z), k, 0.55, 0.5);
G.pecas.forEach(function (Ca) { F.poli(H, o(Ca).map(Z), k, 0.7, 0.5); });
c(G.blocos).forEach(function (Ca) { F.poli(H, q(Ca).map(Z), "#b9c0c9", 0.9, 0.5); r(Ca).forEach(function (Da) { var Ea = Z(Da); H.circ(Ea[0], Ea[1], G.estaca.d / 2 * U, "MET-OCULTA"); }); });
c(G.paredes).forEach(function (Ca) { H.poli(p(Ca).map(Z), "MET-OCULTA", true); });
var _ = V + O * U / 2, $ = W + P * U / 2, aa = [K.x + 2, K.y + 16, K.x + M - 2, K.y + K.h - 4];
c(G.paredes).forEach(function (Ca) {
var Da = G.pecas.filter(function (La) { return La.id === Ca.id; })[0], Ea = Z(Ca.o), Fa = Z([Ca.o[0] + Ca.dir[0] * Ca.L, Ca.o[1] + Ca.dir[1] * Ca.L]), Ga = [(Ea[0] + Fa[0]) / 2, (Ea[1] + Fa[1]) / 2], Ha = Math.abs(Fa[0] - Ea[0]) >= Math.abs(Fa[1] - Ea[1]), Ia = Da ? (Da.A || Da.b) : Ca.t, Ja = Ca.nome + (Da ? " (" + f(Ia) + "x" + f(Da.h) + ")" : ""), Ka = Ia / 2 * U + 3.4;
F.livreTx(H, Ha ? [Ga[0], Ga[1] + (Ga[1] >= $ ? Ka : -Ka)] : [Ga[0] + (Ga[0] >= _ && Ga[0] < V + O * U - 12 ? 1 : -1) * (Ia / 2 * U + I.largTexto(Ja, 3) / 2 + 2), Ga[1]], Ja, 3, aa, { passo: 1, cor: "#0F4FA3" });
});
c(G.blocos).forEach(function (Ca) { var Da = Z(Ca.p), Ea = Da[0] >= _ ? 1 : -1, Fa = Da[1] >= $ ? 1 : -1; F.livreTx(H, [Da[0] + Ea * (Ca.A / 2 * U + 6), Da[1] + Fa * (Ca.B / 2 * U + 3.5)], Ca.nome, 3, aa, { passo: 1 }); });
var ba = z(G), ca = ba ? A(ba.est, 0) : [], da = ba ? A(ba.est, 1) : [], ea = B(ca, U), fa = B(da, U);
if (ea) ca.forEach(function (Ca, Da) { if (Da) H.cota(V + (ca[Da - 1] - N.x0) * U, W + P * U, V + (Ca - N.x0) * U, W + P * U, -12, f(Ca - ca[Da - 1])); });
if (fa) da.forEach(function (Ca, Da) { if (Da) H.cota(V + O * U, W + (da[Da - 1] - N.z0) * U, V + O * U, W + (Ca - N.z0) * U, 14, f(Ca - da[Da - 1])); });
H.cota(V, W + P * U, V + O * U, W + P * U, ea ? -19 : -16, f(O)); H.cota(V + O * U, W, V + O * U, W + P * U, fa ? 21 : 18, f(P));
I.tituloVista(H, X, Y, "ARMAÇÃO", "MEDIDAS EM CENTÍMETROS"); Y += 16;
function ga(Ca, Da, Ea) { H.texto(X, Y + 3, Ca, J.marca, { peso: 0.2 }); Y += 6; Y += H.tabela(X, Y, Da, Ea).h + 6; }
var ha = {}, ia = []; if (G.tipo === "radier") ia = [0]; else G.pecas.forEach(function (Ca, Da) { var Ea = JSON.stringify(u(G, Da).linhas) + (Ca.A || Ca.b) + "x" + Ca.h; if (!ha[Ea]) { ha[Ea] = []; ia.push(Da); ha[Ea].i = Da; } ha[Ea].push(Ca.nome); });
var ja = Object.keys(ha).map(function (Ca) { return ha[Ca]; }), ka = Math.min(3, ia.length), la = L / ka, ma = 0; ia.slice(0, ka).forEach(function (Ca) { var Da = u(G, Ca); ma = Math.max(ma, Da.h + 0.35 + (Da.prof || 0)); });
var na = Math.max.apply(null, ia.slice(0, ka).map(function (Ca) { return u(G, Ca).b; })), oa = [10, 20, 25, 50].filter(function (Ca) { return (na + 0.3) * 1000 / Ca <= la - 26 && ma * 1000 / Ca <= 90; })[0] || 50, pa = 1000 / oa;
ia.slice(0, ka).forEach(function (Ca, Da) {
var Ea = u(G, Ca), Fa = X + la * Da + (Ea.borda ? 12 : (la - 16) / 2), Ga = Y + 6 + ((Ea.prof || 0) + 0.3) * pa, Ha = ja.filter(function (Ka) { return Ka.i === Ca; })[0], Ia = Ea.borda ? "RADIER, CORTE NA BORDA" : (G.tipo === "corrida" ? "SAPATA " : "VIGA ") + Ha.slice(0, 5).join(", ") + (Ha.length > 5 ? " E OUTRAS" : "");
H.texto(X + la * Da + 2, Y, Ia, 2.5, { peso: 0.2 });
v({ ret: function (Ka, La, Ma, Na, Oa, Pa) { F.caixa(H, Fa + Ka * pa, Ga - (La + Na) * pa, Ma * pa, Na * pa, Oa, 1, Pa); }, lin: function (Ka, La, Ma, Na, Oa, Pa) { if (Oa === j) F.ferro(H, Fa + Ka * pa, Ga - La * pa, Fa + Ma * pa, Ga - Na * pa, Pa); else H.linha(Fa + Ka * pa, Ga - La * pa, Fa + Ma * pa, Ga - Na * pa, "MET-FINA"); }, bola: function (Ka, La, Ma) { F.bola(H, Fa + Ka * pa, Ga - La * pa, Math.max(0.55, Ma * pa)); }, cota: function (Ka, La, Ma, Na, Oa, Pa) { H.cota(Fa + Ka * pa, Ga - La * pa, Fa + Ma * pa, Ga - Na * pa, Math.abs(La - Na) < 1e-6 ? -6 : -7, Pa); } }, Ea, 0.04);
var Ja = Y + 6 + ma * pa + 14; Ea.linhas.forEach(function (Ka) { Ja += H.textos(X + la * Da + 2, Ja, [Ka], 2.5, { wmax: la - 6 }) + 0.8; });
});
Y += 6 + ma * pa + 14 + (G.tipo === "radier" ? 20 : 18) + (ka > 2 ? 8 : 0); H.texto(X, Y, "CORTES EM ESCALA 1:" + oa + ". LASTRO DE 5 CM EM TODA A BASE.", 2.3, {}); Y += 7;
var qa = function (Ca) { return Ca ? Ca.texto.replace(/ a cada /g, " c/").replace(" cm", "").toUpperCase().replace(/C\//g, "c/") : "-"; };
if (G.tipo === "corrida") ga("SAPATAS CORRIDAS", [{ t: "PAREDE", w: 24 }, { t: "LARG. x ALT.", w: 34 }, { t: "ATRAVESSADO", w: 46 }, { t: "CORRIDO EMBAIXO", w: 48 }, { t: "CORRIDO EM CIMA", w: 48 }, { t: "SOLO kPa", w: 28 }], G.pecas.map(function (Ca) { return [Ca.nome, f(Ca.A) + " x " + f(Ca.h), qa(Ca.principal), qa(Ca.longo.inf), qa(Ca.longo.sup), e(Math.max(Ca.tensao, Ca.tensaoVento || 0), 0)]; }));
if (G.tipo === "baldrame") {
ga("VIGAS BALDRAMES", [{ t: "PAREDE", w: 24 }, { t: "SEÇÃO", w: 30 }, { t: "EMBAIXO", w: 38 }, { t: "EM CIMA", w: 38 }, { t: "ESTRIBO", w: 40 }, { t: "VÃO MAIOR", w: 30 }], G.pecas.map(function (Ca) { return [Ca.nome, f(Ca.b) + " x " + f(Ca.h), qa(Ca.inf), qa(Ca.sup), qa(Ca.estribo), f(Ca.vao)]; }));
var ra = {}, sa = []; G.blocos.forEach(function (Ca) { var Da = [Ca.A, Ca.B, Ca.h, Ca.estacas, Ca.ferro].join("|"); if (!ra[Da]) { ra[Da] = { b: Ca, n: [], r: 0 }; sa.push(ra[Da]); } ra[Da].n.push(Ca.nome); ra[Da].r = Math.max(ra[Da].r, Ca.porEstaca); });
ga("BLOCOS", [{ t: "BLOCOS", w: 60 }, { t: "MEDIDAS", w: 40 }, { t: "ESTACAS", w: 40 }, { t: "CARGA POR ESTACA (kN)", w: 54 }], sa.map(function (Ca) { return [Ca.n.length > 5 ? Ca.n.length + " iguais ao " + Ca.n[0] : Ca.n.join(", "), f(Ca.b.A) + " x " + f(Ca.b.B) + " x " + f(Ca.b.h), Ca.b.estacas + " Ø" + f(G.estaca.d) + (Ca.b.e ? " a cada " + f(Ca.b.e) : ""), e(Ca.r, 0)]; }));
sa.forEach(function (Ca) { Y += H.textos(X, Y, [Ca.n.join(", ") + ": " + Ca.b.ferro + "."], 2.5, { wmax: L - 4 }) + 1; }); Y += 4;
}
if (G.tipo === "radier") ga("RADIER", [{ t: "CAMADA", w: 70 }, { t: "FERRO", w: 50 }, { t: "MOMENTO (kN·m/m)", w: 46 }], ["ix", "iz", "sx", "sz"].map(function (Ca) { var Da = G.ferro[Ca]; return Da ? [Da.nome.toUpperCase(), qa(Da), e(Da.M, 1)] : ["-", "-", "-"]; }));
var ta = G.quant; ga("MATERIAIS DA FUNDAÇÃO", [{ t: "ITEM", w: 90 }, { t: "UN", w: 16 }, { t: "QUANTIDADE", w: 34 }], [["CONCRETO fck " + e(G.op.fck || 25, 0) + " MPa", "m³", e(ta.concreto, 2)], ["LASTRO DE CONCRETO MAGRO", "m³", e(ta.lastro, 2)], ["FÔRMA", "m²", e(ta.forma, 1)], E.acoLista ? ["AÇO DA LISTA DE FERROS, COM 10% DE PERDA", "kg", e(E.acoLista * 1.1, 0)] : ["AÇO CA-50 (COM 10% DE EMENDAS)", "kg", e(ta.aco, 0)]].concat(ta.estacas ? [["ESTACAS Ø" + f(G.estaca.d), "UN", String(ta.estacas)]] : []));
Y += H.textos(X, Y, C(G), 2.5, { wmax: L - 4 }) + 8;
if (ba) {
var ua = [V + (ba.o[0] - N.x0) * U, W + (ba.o[1] - N.z0) * U], va = ba.est.map(function (Ca) { return [Ca.nome, f(Ca.x), f(Ca.y)]; }), wa = [{ t: "ESTACA", w: 24 }, { t: "X", w: 22 }, { t: "Y", w: 22 }], xa = 4.6, ya = Math.max(6, Math.floor((K.y + K.h - Y - 22) / xa)), za = Math.max(1, Math.min(3, Math.floor((L + 4) / 72))), Aa = Math.max(Math.min(ya, 14), Math.ceil(va.length / za)), Ba;
if (va.length <= ya * za) {
H.linha(ua[0] - 7, ua[1], ua[0] + 7, ua[1], "MET-FINA"); H.linha(ua[0], ua[1] - 7, ua[0], ua[1] + 7, "MET-FINA");
H.texto(X, Y + 3, "LOCAÇÃO DAS ESTACAS", J.marca, { peso: 0.2 }); H.textos(X, Y + 6, ["Eixo da estaca, em centímetros. X para a direita e Y para baixo na folha, a partir do eixo da estaca " + ba.nomeO + "."], 2.5, { wmax: L - 4 });
for (Ba = 0; Ba * Aa < va.length; Ba++) H.tabela(X + Ba * 72, Y + 13, wa, va.slice(Ba * Aa, (Ba + 1) * Aa));
} else H.textos(X, Y, ["Locação das estacas: " + va.length + " eixos, pelas cotas da planta."], 2.5, { wmax: L - 4 });
}
return { escala: "1:" + T };
}
function z(E) {
if (!c(E.blocos).length) return null; var F = [], G = 1e9, H = null;
E.blocos.forEach(function (J) { r(J).forEach(function (K, L) { F.push({ nome: J.estacas > 1 ? J.nome + (L ? "b" : "a") : J.nome, p: K, x: 0, y: 0 }); }); });
var I = s(E); F.forEach(function (J) { var K = J.p[0] - I.x0 + J.p[1] - I.z0; if (K < G - 1e-6) { G = K; H = J; } });
F.forEach(function (J) { J.x = Math.round((J.p[0] - H.p[0]) * 1000) / 1000 + 0; J.y = Math.round((J.p[1] - H.p[1]) * 1000) / 1000 + 0; });
return { o: H.p, nomeO: H.nome, est: F };
}
function A(E, F) { var G = E.map(function (I) { return I.p[F]; }).sort(function (I, J) { return I - J; }), H = []; G.forEach(function (I) { if (!H.length || I - H[H.length - 1] > 0.02) H.push(I); }); return H; }
function B(E, F) { return E.length > 2 && E.every(function (G, H) { return !H || (G - E[H - 1]) * F >= 8; }); }
function C(E) {
var F = E.op || {}, G = []; if (E.tipo !== "baldrame") G.push("Tensão admissível do solo: " + e(F.sigAdm, 0) + " kPa" + (E.origemSolo ? " (" + E.origemSolo + ")" : "") + ". O engenheiro confere o solo no fundo da vala antes de concretar."); else G.push("Carga admissível da estaca: " + e(F.estaca.carga, 0) + " kN" + (E.origemEstaca ? " (" + E.origemEstaca + ")" : "") + "." + (F.estaca.L ? " Comprimento previsto: " + e(F.estaca.L, 2) + " m." : ""));
if (E.tipo === "corrida") G.push("Nos cantos, encontros e emendas de parede, dobrar ou emendar o ferro corrido 45 diâmetros para dentro da outra sapata: elas trabalham juntas."); G.push("Cobrimento de " + e(F.cob == null ? 4 : F.cob, 0) + " cm. Emenda dos ferros corridos fora dos vãos de porta."); G.push("Deixar as esperas dos furos com graute no lugar marcado na 1ª fiada."); return G;
}
var D = { modos: n, planta: t, corte: w, dadosCorte: u, folha: y, notas: C, faixa: o, limites: s, locacao: z };
a.AlvFundacaoDes = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
