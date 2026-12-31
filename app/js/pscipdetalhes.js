/*RA:e92a250f2476753117a4c441c595da70:eb4e34b1ebe6065e24ec050e4faf225c*/
(function (a) {
"use strict";
function b(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) { } } return null; }
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("IncRegras", "./incregras.js"); }
function e() { return b("IncSimbolos", "./incsimbolos.js"); }
function f() { return b("ArqEstilo", "./arqestilo.js"); }
function g(I) { return Array.isArray(I) ? I : []; }
function h(I) { return I == null ? "" : String(I); }
function i(I, J) { var K = Number(I); return I != null && I !== "" && isFinite(K) ? K : J; }
function j(I) { return String(Math.round(I * 1000) / 1000); }
function k(I, J) { return (Math.round(I * Math.pow(10, J)) / Math.pow(10, J)).toFixed(J).replace(".", ","); }
var l = 40, m = "INC-DET", n = "INC-DET-FINO", o = "INC-MEDIDA", p = "#ff0000";
function q(I) { return { x: function (J) { return J * l; }, y: function (J) { return 100 - J * l; } }; }
function r(I, J, K, L) {
I.linha(J.x(-0.1), J.y(0), J.x(K + 0.1), J.y(0), m); I.hachura(J.x(-0.1), J.y(0), (K + 0.2) * l, 2.2, 1.6, n);
I.linha(J.x(0), J.y(0), J.x(0), J.y(L), n); I.linha(J.x(K), J.y(0), J.x(K), J.y(L), n);
I.texto(J.x(K) - 1, J.y(0) + 5.4, "PISO ACABADO", 2.2, { al: "D" });
}
function s(I, J, K, L, M, N, O) { I.ret(J.x(K), J.y(L + N), M * l, N * l, O || m); }
function t(I, J, K, L, M, N, O) {
var P = J.x(K), Q = J.y(L), R = J.y(M), S = N || k(M - L, 2); I.linha(P, Q, P, R, n); [Q, R].forEach(function (T) { I.linha(P - 0.9, T + 0.9, P + 0.9, T - 0.9, m); I.linha(P - 2, T, P + 1.2, T, n); });
I.texto(P - 1, (Q + R) / 2, S, 2.6, { al: "C", rot: -90 }); if (O) I.texto(P + 2.9, (Q + R) / 2, O, 1.8, { al: "C", rot: -90 });
}
function u(I, J, K, L, M, N, O) {
I.linha(J, K, L, M, n); I.linha(L, M, L + 2, M, n); I.ponto(J, K, 0.4, "#000"); var P = []; N.forEach(function (Q) { P = P.concat(f().quebrar(Q, 2.5, O || 54)); }); P.forEach(function (Q, R) { I.texto(L + 2.8, M + 0.85 + R * 3.5 - (P.length - 1) * 1.75, Q, 2.5); });
}
function v(I, J, K, L, M, N) {
var O = e(), P = O.placa(J); if (!P) { I.ret(K, L - N, M, N, o); return; } var Q = P.forma === "ret" ? Math.min(N, M / P.prop) : Math.min(M, N), R = P.forma === "ret" ? Q * P.prop : Q; K += (M - R) / 2;
O.partes(J, {}).forEach(function (S) { S.polys.forEach(function (T) { I.add('<polygon points="' + T.map(function (U) { return j(K + U[0] * Q) + "," + j(L - U[1] * Q); }).join(" ") + '" fill="' + O.COR[S.cor] + '"/>'); }); }); I.ret(K, L - Q, R, Q, n);
}
function w(I, J) { try { var K = I(); return i(K && K.valor, J); } catch (L) { return J; } }
function x(I, J, K, L, M, N) { I.add('<rect x="' + j(J) + '" y="' + j(K) + '" width="' + j(L) + '" height="' + j(M) + '" fill="' + N + '" stroke="none"/>'); }
function y(I, J, K, L, M) {
var N = q(I), O = K.va, P = i(O.Diametro, 0.14) / 2, Q = i(O.Altura_total, 0.6), R = i(O.Altura_alca, null), S = i(O.Base, R != null ? R - Q : 0.2), T = 0.75, U = d().EXT, V = w(U.alca, 1.6), W = w(U.base, 0.2), X = g(L).filter(function ($) { return $.codigo === "E12"; })[0], Y = g(L).filter(function ($) { return $.codigo === "E5" || $.codigo === "E6"; })[0];
if (R == null) R = S + Q; r(I, N, 1.5, 2.3);
var Z = S + Q, _ = Q * 0.78; x(I, N.x(T - P), N.y(S + _), 2 * P * l, _ * l, "#ff0000"); s(I, N, T - P, S, 2 * P, _);
I.poli([[N.x(T - P), N.y(S + _)], [N.x(T - P * 0.3), N.y(S + _ + Q * 0.08)], [N.x(T + P * 0.3), N.y(S + _ + Q * 0.08)], [N.x(T + P), N.y(S + _)]], m, false); I.linha(N.x(T - P * 0.9), N.y(Z), N.x(T + P * 0.9), N.y(Z), m); I.linha(N.x(T - P * 0.7), N.y(Z - Q * 0.06), N.x(T + P * 0.7), N.y(Z - Q * 0.06), m); I.linha(N.x(T), N.y(S + _ + Q * 0.08), N.x(T), N.y(Z), m);
I.poli([[N.x(T + P * 0.5), N.y(Z - Q * 0.08)], [N.x(T + P * 1.7), N.y(Z - Q * 0.2)], [N.x(T + P * 1.7), N.y(S + Q * 0.25)]], m, false);
if (Y) { v(I, Y.codigo, N.x(T) - Y.larg * l / 2000, N.y(i(Y.h, 1.8)), Y.larg / 1000 * l, Y.alt / 1000 * l); t(I, N, 1.32, 0, i(Y.h, 1.8), null, "mín. 1,80 (IT 15)"); u(I, N.x(T) + Y.larg * l / 2000, N.y(i(Y.h, 1.8) + 0.1), N.x(1.6), N.y(2.05), ["Placa " + Y.codigo + " (" + k(Y.larg, 0) + " x " + k(Y.alt, 0) + " mm), logo acima do extintor"]); }
t(I, N, 0.32, 0, R, null, "alça: máx. " + k(V, 2) + " (IT 16)"); t(I, N, 0.12, 0, S, null, S > 0.6 ? "base: mín. " + k(W, 2) : "");
I.linha(N.x(0.32), N.y(R), N.x(T), N.y(R), n); I.linha(N.x(0.12), N.y(S), N.x(T), N.y(S), n);
u(I, N.x(T + P), N.y(S + _ * 0.5), N.x(1.6), N.y(1.35), ["Extintor " + h(O.Agente) + (O.Carga ? ", " + O.Carga : ""), h(O.Capacidade_extintora) ? "Capacidade " + O.Capacidade_extintora : ""].filter(Boolean)); u(I, N.x(T), N.y(Z), N.x(1.6), N.y(1.7), ["Suporte de parede fixado com bucha e parafuso"]);
if (X) u(I, N.x(T), N.y(0), N.x(1.6), N.y(0.3), ["Sinalização de solo E12 à frente do extintor"]); void M;
J.titulo("Instalação do extintor", N.x(-0.1), 109);
}
function z(I, J, K, L, M) {
var N = q(I), O = M.L.saidas, P = null, Q = 2.1, R = 0.9, S = 0.35, T = L ? 2.6 : 1.7; Object.keys(O).forEach(function (X) { g(O[X]).forEach(function (Y) { if (!P && Y.v) P = Y.v; }); });
if (P) { Q = i(P.altura, 2.1); R = i(P.largura, 0.9); } r(I, N, T, 2.7); s(I, N, S, 0, R, Q); s(I, N, S + 0.05, 0, R - 0.1, Q - 0.05, n); I.circ(N.x(S + R - 0.12), N.y(1.0), 0.8, n);
if (K) { var U = i(K.h, Q + 0.05); v(I, K.codigo, N.x(S + R / 2) - K.larg * l / 2000, N.y(U), K.larg / 1000 * l, K.alt / 1000 * l); t(I, N, 0.15, 0, Q, null, "porta"); u(I, N.x(S + R / 2), N.y(U + K.alt / 2000), N.x(T + 0.15), N.y(2.5), ["Placa " + K.codigo + " (" + k(K.larg, 0) + " x " + k(K.alt, 0) + " mm): base a " + k(Math.max(0, U - Q) * 100, 0) + " cm da verga (máx. 10 cm, IT 15)"]); }
if (L) { var V = i(L.h, 1.8), W = 2.0; v(I, L.codigo, N.x(W) - L.larg * l / 2000, N.y(V), L.larg / 1000 * l, L.alt / 1000 * l); t(I, N, W, 0, V, null, "mín. 1,80 (IT 15)"); u(I, N.x(W) + L.larg * l / 2000, N.y(V + 0.1), N.x(T + 0.15), N.y(1.95), ["Placa " + L.codigo + " (" + k(L.larg, 0) + " x " + k(L.alt, 0) + " mm): sentido da saída"]); }
J.titulo("Placas de saída e de orientação", N.x(-0.1), 109);
}
function A(I, J, K, L) {
var M = q(I), N = 0.85, O = Math.max(1.2, K.length * N + 0.15); r(I, M, O, 2.7);
K.forEach(function (P, Q) {
var R = 0.5 + Q * N, S = Math.max(0.08, i(P.w, 0.12)), T = Math.max(0.05, i(P.hh, 0.12)); if (P.cor) x(I, M.x(R - S / 2), M.y(P.h + T / 2), S * l, T * l, P.cor); s(I, M, R - S / 2, P.h - T / 2, S, T); t(I, M, R - 0.2, 0, P.h, null, P.lim); I.linha(M.x(R - 0.2), M.y(P.h), M.x(R - S / 2), M.y(P.h), n);
J.simbolo(I, P.simb, M.x(R + 0.17), M.y(P.h > 2 ? 1.95 : P.h + T / 2 + 0.16), 5, {}); f().quebrar(P.nome, 2.4, N * l - 8).forEach(function (U, V) { I.texto(M.x(R - 0.06), M.y(0.95) + V * 3.3, U, 2.4); });
});
J.titulo(L, M.x(-0.1), 109);
}
function B(I) { return i(I && I.Altura_base, 0.7) + i(I && I.Altura, 0.9) * (I && I.Mangotinho ? 0.52 : 0.8); }
function C(I, J, K, L, M) {
var N = q(I), O = K.va, P = i(O.Largura, 0.6), Q = i(O.Altura, 0.9), R = i(O.Altura_base, 0.7), S = 0.6, T = B(O), U = L.hidrante; r(I, N, 1.7, 2.3); x(I, N.x(S), N.y(R + Q), P * l, Q * l, "#ffd9d9"); s(I, N, S, R, P, Q, o); s(I, N, S + 0.04, R + 0.04, P - 0.08, Q - 0.08, n);
I.circ(N.x(S + P * 0.35), N.y(R + Q * 0.32), Q * 0.24 * l, m); I.circ(N.x(S + P * 0.35), N.y(R + Q * 0.32), Q * 0.15 * l, n); I.circ(N.x(S + P * 0.35), N.y(R + Q * 0.32), Q * 0.06 * l, n); I.circ(N.x(S + P * 0.72), N.y(T), 1.8, m); I.linha(N.x(S + P * 0.72), N.y(T), N.x(S + P * 0.72), N.y(R + Q + 0.35), m);
t(I, N, 0.2, 0, T, null, "tomada de água: " + k(U.min, 2) + " a " + k(U.max, 2) + " (IT 17)"); I.linha(N.x(0.2), N.y(T), N.x(S + P * 0.72), N.y(T), n); t(I, N, 1.5, 0, R);
u(I, N.x(S + P * 0.72), N.y(T), N.x(1.8), N.y(1.75), ["Válvula angular com adaptador storz"]); u(I, N.x(S + P * 0.35), N.y(R + Q * 0.32), N.x(1.8), N.y(1.15), ["Mangueira " + h(O.Mangueira) + " e esguicho"]); u(I, N.x(S + P), N.y(R + 0.1), N.x(1.8), N.y(0.6), ["Abrigo " + k(P * 100, 0) + " x " + k(Q * 100, 0) + " x " + k(i(O.Profundidade, 0.17) * 100, 0) + " cm, vermelho ou com porta transparente (IT 17)"]);
if (M) v(I, M.codigo, N.x(S + P / 2) - M.larg * l / 2000, N.y(Math.max(1.8, R + Q + 0.06)), M.larg / 1000 * l, M.alt / 1000 * l); J.titulo("Hidrante com abrigo", N.x(-0.1), 109);
}
function D(I, J, K) {
var L = K.va, M = i(L.Comprimento, 0.6), N = i(L.Largura, 0.4), O = i(L.Profundidade, 0.4), P = 60, Q = 14, R = 14;
I.ret(Q, R, M * P, N * P, m); I.ret(Q + 2, R + 2, M * P - 4, N * P - 4, n); I.texto(Q + M * P / 2, R + N * P / 2 + 1, "INCÊNDIO", 3, { al: "C", cor: p }); I.texto(Q + M * P / 2, R - 6.5, k(M, 2), 2.3, { al: "C" }); I.linha(Q, R - 5, Q + M * P, R - 5, n); [Q, Q + M * P].forEach(function (V) { I.linha(V - 0.9, R - 4.1, V + 0.9, R - 5.9, m); });
I.linha(Q - 5, R, Q - 5, R + N * P, n); [R, R + N * P].forEach(function (V) { I.linha(Q - 5.9, V + 0.9, Q - 4.1, V - 0.9, m); }); I.texto(Q - 6, R + N * P / 2, k(N, 2), 2.3, { al: "C", rot: -90 });
var S = R + N * P + 16; I.linha(Q - 10, S, Q, S, m); I.linha(Q + M * P, S, Q + M * P + 14, S, m); I.poli([[Q, S], [Q, S + O * P], [Q + M * P, S + O * P], [Q + M * P, S]], m, false); I.linha(Q, S, Q + M * P, S, o); I.hachura(Q - 10, S, 10, 2.2, 1.6, n); I.hachura(Q + M * P, S, 14, 2.2, 1.6, n);
var T = S + O * P * 0.6; I.linha(Q + M * P + 14, T, Q + M * P * 0.55, T, o); I.linha(Q + M * P * 0.55, T, Q + M * P * 0.35, T - 8, o); I.circ(Q + M * P * 0.35, T - 8, 1.6, o); I.poli([[Q + M * P * 0.7, T - 1.8], [Q + M * P * 0.8, T + 1.8], [Q + M * P * 0.8, T - 1.8], [Q + M * P * 0.7, T + 1.8]], o, true);
I.linha(Q - 5, S, Q - 5, S + O * P, n); [S, S + O * P].forEach(function (V) { I.linha(Q - 5.9, V + 0.9, Q - 4.1, V - 0.9, m); }); I.texto(Q - 6, S + O * P / 2, k(O, 2), 2.3, { al: "C", rot: -90 });
var U = Q + M * P + 18; u(I, Q + M * P * 0.35, T - 8, U, S - 9, ["Introdução voltada para cima, com tampão storz"], 44); u(I, Q + M * P * 0.75, T, U, T + 8, [L.Retencao === false ? "Registro de gaveta" : "Registro e válvula de retenção"], 44); u(I, Q + M * P, R + 6, U, R + 6, ["Tampa de ferro fundido, pintada de vermelho, com a inscrição INCÊNDIO"], 44); I.texto(Q, R + N * P + 5, "PLANTA", 2.5); I.texto(Q, S + O * P + 5, "CORTE", 2.5);
J.titulo("Registro de recalque no passeio", Q - 10, S + O * P + 9);
}
function E(I, J, K, L) {
var M = q(I), N = d().ESC, O = N.guarda && (typeof N.guarda === "function" ? N.guarda() : N.guarda), P = N.corrimao && (typeof N.corrimao === "function" ? N.corrimao() : N.corrimao), Q = i(O && O.geral && (O.geral.valor != null ? O.geral.valor : O.geral), 1.05), R = i(P && (P.min && P.min.valor != null ? P.min.valor : P.min), 0.8), S = i(P && (P.max && P.max.valor != null ? P.max.valor : P.max), 0.92), T = i(K.espelho, 0.175), U = i(K.piso, 0.28), V, W = [];
for (V = 0; V < 5; V++) { W.push([M.x(V * U), M.y(V * T)], [M.x(V * U), M.y((V + 1) * T)]); } W.push([M.x(5 * U), M.y(5 * T)]); I.poli(W, m, false); I.linha(M.x(-0.4), M.y(0), M.x(0), M.y(0), m);
var X = [0, T], Y = [4 * U, 5 * T]; [[S, o], [Q, m]].forEach(function (_) { I.linha(M.x(X[0]), M.y(X[1] + _[0]), M.x(Y[0]), M.y(Y[1] + _[0]), _[1]); }); I.linha(M.x(-0.3), M.y(X[1] + S), M.x(0), M.y(X[1] + S), o); for (V = 0; V <= 4; V++) I.linha(M.x(V * U), M.y((V + 1) * T), M.x(V * U), M.y((V + 1) * T + Q), n);
t(I, M, 0.06 + U, 2 * T, 2 * T + S, null, ""); t(I, M, 3 * U + 0.1, 4 * T, 4 * T + Q, null, "");
var Z = M.x(5 * U + 0.15); u(I, M.x(3.4 * U), M.y(X[1] + S + (Y[1] - X[1]) * 0.85), Z, M.y(1.75), ["Corrimão dos dois lados, a " + k(S, 2) + " m do degrau (de " + k(R, 2) + " a " + k(S, 2) + " m, IT 08), a pelo menos " + k(L.corrimaoAfastamento.valor * 1000, 0) + " mm da parede"], 50); u(I, M.x(4 * U), M.y(5 * T + Q), Z, M.y(2.25), ["Guarda-corpo de " + k(Q, 2) + " m nos lados abertos (IT 08)"], 50);
u(I, M.x(4.5 * U), M.y(5 * T), Z, M.y(0.75), ["Espelho " + k(T * 100, 1) + " cm, piso " + k(U * 100, 1) + " cm, 2E + P = " + k((2 * T + U) * 100, 1) + " cm", "Faixa antiderrapante na borda do degrau"], 50);
J.titulo("Corrimão, guarda-corpo e degrau", M.x(-0.4), 106);
}
function F(I, J, K) {
var L = q(I), M = K.va, N = i(M.Largura, 0.9), O = i(M.Altura, 2.1), P = 0.4, Q = K.simb.replace("pcf-", "P-"); r(I, L, 1.8, 2.6); s(I, L, P, 0, N, O); s(I, L, P + 0.05, 0, N - 0.1, O - 0.05, n); I.linha(L.x(P + 0.12), L.y(1.0), L.x(P + N - 0.12), L.y(1.0), o); I.texto(L.x(P + N / 2), L.y(1.7), "PORTA CORTA-FOGO", 2, { al: "C" }); I.texto(L.x(P + N / 2), L.y(1.6), "É OBRIGATÓRIO MANTER FECHADA", 1.9, { al: "C" });
t(I, L, 0.18, 0, O); u(I, L.x(P + N), L.y(1.9), L.x(1.95), L.y(2.2), ["Porta corta-fogo " + Q + ", com selo de conformidade"]); u(I, L.x(P + N - 0.2), L.y(1.0), L.x(1.95), L.y(1.0), ["Barra antipânico quando exigida; abre no sentido da fuga"]); u(I, L.x(P + 0.03), L.y(0.3), L.x(1.95), L.y(0.45), ["Dobradiça com mola ou dispositivo de fechamento automático"]); J.titulo("Porta corta-fogo " + Q, L.x(-0.1), 109);
}
function G(I, J) {
var K = [], L; function M(T, U) { return I.eq.filter(function (V) { return T.test(V.simb) && (!U || U(V)); })[0]; } var N = I.eq.filter(function (T) { return /^sin-/.test(T.simb) && T.larg; });
L = M(/^(ext|rod)-/, function (T) { return T.va.Altura_total; }); if (L) (function (T) { K.push({ id: "extintor", titulo: "EXTINTOR", desenhar: function (U, V) { y(U, V, T, N, I); } }); })(L);
var O = N.filter(function (T) { return /^S(3|12|13|14)$/.test(T.codigo); })[0], P = N.filter(function (T) { return /^S([1245678]|1[156])$/.test(T.codigo); })[0]; if (O || P) K.push({ id: "placas", titulo: "PLACAS", desenhar: function (T, U) { z(T, U, O, P, I); } });
var Q = []; function R(T, U, V, W) { var X = M(T); if (X && X.h != null) Q.push({ simb: X.simb, nome: U, h: X.h, w: X.va.Largura, hh: X.va.Altura, lim: V, cor: W }); }
R(/^ilum/, "Luminária de emergência", ""); R(/^acionador$/, "Acionador manual", k(J.acionador.min, 2) + " a " + k(J.acionador.max, 2) + " (IT 14)", "#ff0000"); R(/^al-central$/, "Central de alarme", k(J.central.min, 2) + " a " + k(J.central.max, 2) + " (IT 14)"); R(/^al-(sirene|audiovisual|visual|falante|gongo)$/, "Avisador sonoro e visual", "", "#ff0000");
if (Q.length) K.push({ id: "aparelhos", titulo: "ILUMINAÇÃO E ALARME", desenhar: function (T, U) { A(T, U, Q, "Altura da iluminação de emergência e do alarme"); } });
L = M(/^(hid-simples|hid-duplo|mangotinho)$/, function (T) { return !T.tubo; }); if (L) (function (T) { K.push({ id: "hidrante", titulo: "HIDRANTE", desenhar: function (U, V) { C(U, V, T, J, N.filter(function (W) { return /^E[78]$/.test(W.codigo); })[0]); } }); })(L);
L = M(/^recalque/); if (L) (function (T) { K.push({ id: "recalque", titulo: "RECALQUE", desenhar: function (U, V) { D(U, V, T); } }); })(L);
L = M(/^pcf-/); if (L) (function (T) { K.push({ id: "pcf", titulo: "PORTA CORTA-FOGO", desenhar: function (U, V) { F(U, V, T); } }); })(L);
var S = g(I.estado && I.estado.caixas).filter(function (T) { return T && T.tipo === "escada" && T.escada && T.escada.calc; })[0]; if (S) K.push({ id: "corrimao", titulo: "CORRIMÃO E GUARDA-CORPO", desenhar: function (T, U) { E(T, U, { espelho: S.escada.calc.e, piso: S.escada.calc.p }, J); } });
return K;
}
var H = { lista: G, tomada: B, K: l };
a.PscipDetalhes = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
