/*RA:be3c7e92140de26b614b58e309c65e8c:3565b2869eae21d73acdaf1c6143f05f*/
(function (a) {
"use strict";
var b = "#1d2733", c = "#c5d0dc", d = "#4f6275", e = "#e9a23b", f = "#a86a10",
g = "#3a4652", h = "#d6d1c7", i = "#8a94a3", j = "#ece8de";
function k(N, O, P, Q, R, S, T) {
return '<line x1="' + N + '" y1="' + O + '" x2="' + P + '" y2="' + Q + '" stroke="' + (R || b) +
'" stroke-width="' + (S || 1.6) + '"' + (T ? ' stroke-dasharray="' + T + '"' : "") + "/>";
}
function l(N, O, P, Q) { return k(N, O, P, Q, i, 0.8, "3 3"); }
function m(N, O, P, Q) {
return '<text x="' + N + '" y="' + O + '" font-size="11" font-family="sans-serif" fill="' + b +
'" text-anchor="' + (Q || "start") + '">' + P + "</text>";
}
function n(N) {
if (N === "h") return 'fill="' + e + '" stroke="' + f + '" stroke-width="1.2"';
if (N === "c") return 'fill="' + h + '" stroke="' + b + '" stroke-width="1"';
if (N === "p") return 'fill="' + g + '" stroke="' + g + '" stroke-width="1"';
if (N === "g") return 'fill="' + j + '" stroke="' + i + '" stroke-width="0.8"';
if (N === "n") return 'fill="none" stroke="' + b + '" stroke-width="1.6"';
if (N === "d") return 'fill="none" stroke="' + i + '" stroke-width="0.8" stroke-dasharray="3 3"';
return 'fill="' + c + '" stroke="' + d + '" stroke-width="1.2"';
}
function o(N, O, P, Q, R) {
return '<rect x="' + N + '" y="' + O + '" width="' + P + '" height="' + Q + '" ' + n(R) + "/>";
}
function p(N, O) {
var P = [], Q;
for (Q = 0; Q < N.length; Q++) P.push(N[Q][0] + "," + N[Q][1]);
return '<polygon points="' + P.join(" ") + '" ' + n(O) + ' stroke-linejoin="miter"/>';
}
function q(N, O, P, Q) {
return '<circle cx="' + N + '" cy="' + O + '" r="' + P + '" ' + n(Q || "p") + "/>";
}
function r(N, O, P, Q, R, S) {
S = S || 6;
var T = (R === "h");
return k(N, O, P, Q, T ? f : d, S + 2.4) + k(N, O, P, Q, T ? e : c, S);
}
function s(N, O, P) {
P = P || 5;
var Q = [], R, S = (O === "h");
for (R = 0; R < N.length; R++) Q.push(N[R][0] + "," + N[R][1]);
Q = Q.join(" ");
return '<polyline points="' + Q + '" fill="none" stroke="' + (S ? f : d) + '" stroke-width="' + (P + 2.4) +
'" stroke-linejoin="miter"/><polyline points="' + Q + '" fill="none" stroke="' + (S ? e : c) +
'" stroke-width="' + P + '" stroke-linejoin="miter"/>';
}
function t(N, O, P, Q) {
return l(N, P, O, P) + k(N, P - 3, N, P + 3, i, 0.8) + k(O, P - 3, O, P + 3, i, 0.8) +
(Q ? m((N + O) / 2, P - 4, Q, "middle") : "");
}
function u(N, O, P, Q) {
return l(N, O, N, P) + k(N - 3, O, N + 3, O, i, 0.8) + k(N - 3, P, N + 3, P, i, 0.8) +
(Q ? m(N + 5, (O + P) / 2 + 4, Q, "start") : "");
}
function v(N, O, P, Q, R) {
var S = Math.atan2(Q - O, P - N), T = 8, U = 3.4, V = P - T * Math.cos(S), W = Q - T * Math.sin(S);
var X = [V - U * Math.sin(S), W + U * Math.cos(S)], Y = [V + U * Math.sin(S), W - U * Math.cos(S)];
function Z(_) { return Math.round(_ * 10) / 10; }
return k(N, O, V, W, R || b, 1.6) + '<polygon points="' + P + "," + Q + " " + Z(X[0]) + "," + Z(X[1]) + " " +
Z(Y[0]) + "," + Z(Y[1]) + '" fill="' + (R || b) + '"/>';
}
function w(N, O, P, Q) {
return '<polygon points="' + N + "," + O + " " + (N + 6 * P) + "," + O + " " + N + "," + (O + 6 * Q) + '" fill="#000000"/>';
}
function x(N, O, P, Q) {
var R = [], S, T, U = 0;
for (T = 12; T < Q; T += 22) {
for (S = 12 + ((U++ % 2) ? 11 : 0); S < P - 4; S += 22) R.push("M" + (N + S) + " " + (O + T) + "h0.1");
}
return '<path d="' + R.join("") + '" stroke="#8f8a7e" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
}
function y(N, O, P, Q) { return o(N, O, P, Q, "c") + x(N, O, P, Q); }
function z(N, O, P) {
var Q = [], R;
for (R = N + 6; R <= O; R += 10) Q.push("M" + R + " " + P + "l-6 6");
return k(N, P, O, P, b, 1.6) + '<path d="' + Q.join("") + '" stroke="' + i + '" stroke-width="0.8" fill="none"/>';
}
function A(N) {
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200">' + N + "</svg>";
}
function B(N, O) {
return r(60, 88, 160, 52, O ? "h" : "a", 7) + r(160, 52, 260, 88, O ? "h" : "a", 7) +
r(60, 168, 60, 88, N ? "h" : "a", 7) + r(260, 168, 260, 88, N ? "h" : "a", 7) +
z(30, 290, 170);
}
function C(N) { return 88 - 0.36 * (Math.min(N, 320 - N) - 60); }
var D = {};
D["portico-alma-cheia"] = function () {
return B(true, true) + m(10, 132, "Pilar") + m(100, 60, "Viga", "middle") + m(160, 44, "Cumeeira", "middle") +
m(4, 82, "Joelho") + m(60, 192, "Base", "middle") + t(60, 260, 22, "vão") + u(272, 88, 168, "altura");
};
D["portico-trelicado"] = function () {
var N = "", O, P = [60, 110, 160, 210, 260], Q = [85, 135, 185, 235];
N += r(60, 168, 60, 88, "a", 7) + r(260, 168, 260, 88, "a", 7) + z(30, 290, 170);
N += r(60, 88, 160, 52, "h", 4) + r(160, 52, 260, 88, "h", 4) + r(60, 100, 260, 100, "h", 4);
for (O = 0; O < 4; O++) {
N += r(P[O], C(P[O]), Q[O], 100, "h", 2.4) + r(Q[O], 100, P[O + 1], C(P[O + 1]), "h", 2.4);
}
return N + m(160, 42, "Banzo superior", "middle") + m(160, 122, "Banzo inferior", "middle") +
m(98, 150, "Diagonais") + m(10, 132, "Pilar") + t(60, 260, 20, "vão");
};
D["pilar"] = function () {
return B(true, false) + m(10, 132, "Pilar") + m(268, 132, "Pilar") + m(160, 44, "Viga", "middle") +
m(60, 192, "Placa de base", "middle") + u(36, 88, 168, "H");
};
D["viga-cobertura"] = function () {
return B(false, true) + m(80, 62, "Viga", "middle") + m(240, 62, "Viga", "middle") +
m(160, 40, "Cumeeira", "middle") + m(10, 132, "Pilar") + t(60, 160, 22, "meia água");
};
D["misula"] = function () {
return B(false, false) + p([[63, 90], [63, 122], [122, 69]], "h") + p([[257, 90], [257, 122], [198, 69]], "h") +
m(70, 142, "Mísula") + m(10, 62, "Viga") + m(10, 76, "mais alta") + m(10, 90, "no apoio") + m(160, 40, "Cumeeira", "middle");
};
D["joelho"] = function () {
return o(60, 70, 40, 120, "a") + o(108, 70, 190, 60, "a") + o(100, 66, 8, 68, "h") +
o(92, 76, 22, 4, "p") + o(92, 86, 22, 4, "p") + o(92, 114, 22, 4, "p") + o(92, 124, 22, 4, "p") +
w(108, 70, 1, -1) + w(108, 130, 1, 1) + z(30, 130, 190) +
m(10, 50, "Pilar") + m(200, 56, "Viga") + m(132, 156, "Chapa de extremidade") + l(150, 144, 106, 130) +
m(180, 172, "Parafusos") + l(205, 166, 112, 122) + m(70, 36, "Joelho (canto)");
};
D["cumeeira"] = function () {
return r(30, 162, 157, 102, "a", 24) + r(290, 162, 163, 102, "a", 24) + o(155, 84, 10, 56, "h") +
q(160, 94, 3) + q(160, 112, 3) + q(160, 130, 3) + m(160, 66, "Chapa de topo", "middle") + l(160, 70, 160, 82) +
m(40, 120, "Viga") + m(250, 120, "Viga") + m(160, 162, "Cumeeira", "middle");
};
D["terca"] = function () {
var N = o(120, 100, 80, 7, "a") + o(157, 107, 6, 48, "a") + o(120, 155, 80, 7, "a") +
s([[170, 94], [170, 100], [140, 100], [140, 70], [170, 70], [170, 76]], "h", 3.4) +
k(110, 62, 120, 62) + k(120, 62, 124, 56) + k(124, 56, 134, 56) + k(134, 56, 138, 62) + k(138, 62, 160, 62) +
k(160, 62, 164, 56) + k(164, 56, 174, 56) + k(174, 56, 178, 62) + k(178, 62, 210, 62) + k(152, 62, 152, 70, g, 1.6);
return '<g transform="rotate(-12 160 100)">' + N + "</g>" + m(222, 60, "Telha") + m(60, 74, "Terça (Ue)") +
m(160, 184, "Viga do pórtico", "middle") + m(60, 150, "Mesa superior") + l(130, 144, 130, 128);
};
D["clip-terca"] = function () {
return o(100, 130, 120, 7, "a") + o(157, 137, 6, 43, "a") + o(100, 180, 120, 7, "a") +
p([[150, 70], [157, 70], [157, 123], [190, 123], [190, 130], [150, 130]], "h") +
s([[190, 78], [190, 72], [161, 72], [161, 122], [190, 122], [190, 116]], "a", 3.4) +
o(143, 92, 4, 8, "p") + o(147, 94, 20, 4, "p") + o(167, 92, 4, 8, "p") +
w(190, 130, 1, -1) + w(150, 130, -1, -1) +
m(10, 66, "Clipe (cantoneira)") + m(196, 62, "Terça Ue") + m(176, 106, "Parafuso na alma") +
m(200, 150, "Solda na mesa") + m(10, 160, "Viga") + l(90, 156, 100, 150);
};
D["corrente-terca"] = function () {
var N = "", O, P, Q = [40, 70, 100, 130, 160];
N += r(50, 20, 50, 176, "a", 6) + r(150, 20, 150, 176, "a", 6) + r(250, 20, 250, 176, "a", 6);
for (O = 0; O < Q.length; O++) N += r(50, Q[O], 250, Q[O], "a", 4);
for (O = 0; O < Q.length - 1; O++) {
N += r(100, Q[O], 100, Q[O + 1], "h", 2.4) + r(200, Q[O], 200, Q[O + 1], "h", 2.4);
}
return N + m(100, 14, "Corrente", "middle") + m(200, 14, "Corrente", "middle") + m(262, 44, "cumeeira") +
m(262, 164, "beiral") + m(262, 104, "Terça") + m(50, 198, "Viga", "middle") + t(50, 150, 184, "vão da terça");
};
D["contraventamento-cobertura"] = function () {
var N = "", O, P = [40, 70, 100, 130, 160], Q = [50, 130, 210, 290];
for (O = 0; O < Q.length; O++) N += r(Q[O], 28, Q[O], 172, "a", 6);
for (O = 0; O < P.length; O++) N += r(50, P[O], 290, P[O], "a", 3);
N += r(50, 40, 130, 160, "h", 3) + r(130, 40, 50, 160, "h", 3);
return N + m(90, 18, "Contraventamento em X", "middle") + m(90, 192, "vão extremo", "middle") +
m(170, 33, "Terça", "middle") + m(210, 192, "Viga", "middle");
};
D["contraventamento-parede"] = function () {
return r(70, 40, 250, 40, "a", 7) + r(70, 168, 70, 40, "a", 8) + r(250, 168, 250, 40, "a", 8) +
r(70, 40, 250, 168, "h", 3) + r(250, 40, 70, 168, "h", 3) + z(40, 280, 170) +
m(160, 24, "Contraventamento vertical (X)", "middle") + m(14, 108, "Pilar") + m(264, 108, "Pilar") +
m(160, 192, "Placas de base", "middle");
};
D["tirante"] = function () {
var N = "", O = [0.25, 0.5, 0.75], P, Q, R;
N += r(40, 150, 160, 70, "a", 3) + r(280, 150, 160, 70, "a", 3);
for (P = 0; P < O.length; P++) {
Q = 40 + 120 * O[P]; R = 150 - 80 * O[P];
N += o(Q - 5, R - 11, 10, 8, "a") + o(320 - Q - 5, R - 11, 10, 8, "a");
}
N += o(154, 56, 12, 9, "a");
N += r(70, 129, 100, 109, "h", 2.4) + r(100, 109, 130, 89, "h", 2.4) + r(130, 89, 160, 69, "h", 2.4) +
r(250, 129, 220, 109, "h", 2.4) + r(220, 109, 190, 89, "h", 2.4) + r(190, 89, 160, 69, "h", 2.4);
return N + m(160, 44, "Cumeeira", "middle") + m(50, 112, "Tirante") + m(14, 176, "Beiral") + m(250, 176, "Beiral") +
m(100, 70, "Terça") + l(104, 74, 100, 94);
};
D["mao-francesa"] = function () {
return o(130, 120, 60, 6, "a") + o(157, 126, 6, 34, "a") + o(130, 160, 60, 6, "a") +
r(20, 114, 300, 114, "a", 10) + r(190, 163, 244, 119, "h", 5) + q(190, 163, 2.6) + q(244, 119, 2.6) +
m(10, 150, "Viga:") + m(10, 164, "mesa inferior") + m(10, 178, "comprimida") +
m(214, 96, "Terça") + m(212, 156, "Mão-francesa") + m(60, 86, "Vista ao longo da viga");
};
D["viga-beiral"] = function () {
return r(50, 168, 50, 62, "a", 7) + r(150, 168, 150, 62, "a", 7) + r(250, 168, 250, 62, "a", 7) +
r(50, 62, 250, 62, "h", 8) + o(95, 48, 14, 10, "a") + o(190, 48, 14, 10, "a") + k(30, 46, 270, 46) +
o(54, 72, 192, 94, "d") + z(30, 280, 170) + m(150, 30, "Telhado", "middle") + m(100, 86, "Viga de beiral", "middle") +
m(4, 120, "Pilar") + m(250, 192, "Fechamento lateral", "end");
};
D["travessa-fechamento"] = function () {
var N = "", O, P = [50, 80, 110, 140];
N += r(60, 168, 60, 36, "a", 8) + r(240, 168, 240, 36, "a", 8) + z(30, 270, 170);
for (O = 0; O < P.length; O++) N += r(60, P[O], 240, P[O], "h", 5);
N += o(150, 42, 90, 124, "d");
for (O = 0; O < 6; O++) N += k(158 + O * 14, 42, 158 + O * 14, 166, d, 1);
return N + m(100, 30, "Travessa (longarina)", "middle") + m(195, 186, "Telha de fechamento", "middle") + m(6, 108, "Pilar");
};
D["coluna-tapamento"] = function () {
var N = "", O = [100, 160, 220], P;
N += r(40, 168, 40, 100, "a", 7) + r(280, 168, 280, 100, "a", 7) + r(40, 100, 160, 50, "a", 6) + r(160, 50, 280, 100, "a", 6);
for (P = 0; P < O.length; P++) N += r(O[P], 168, O[P], E(O[P]) + 3, "h", 6);
N += r(40, 134, 280, 134, "a", 2.4) + z(20, 300, 170);
return N + m(160, 38, "Oitão", "middle") + m(100, 190, "Colunas de tapamento", "start") + m(4, 92, "Pilar do pórtico") +
m(220, 128, "Travessa");
};
function E(N) { return 100 - (50 / 120) * (Math.min(N, 320 - N) - 40); }
D["placa-base-rotulada"] = function () {
return y(40, 142, 240, 48) + o(100, 136, 120, 6, "g") + o(100, 128, 120, 8, "h") + o(142, 30, 36, 98, "a") +
k(160, 24, 160, 128, i, 0.8, "6 3") + w(142, 128, -1, -1) + w(178, 128, 1, -1) +
o(133, 118, 4, 62, "p") + o(183, 118, 4, 62, "p") + o(128, 110, 14, 8, "p") + o(178, 110, 14, 8, "p") +
m(228, 122, "Placa de base") + m(228, 168, "Concreto") + m(228, 138, "Graute") + m(10, 50, "Pilar") +
m(10, 90, "2 chumbadores") + m(10, 104, "perto do eixo") + m(190, 60, "rótula: sem momento", "start");
};
D["placa-base-engastada"] = function () {
return y(30, 148, 260, 42) + o(70, 142, 180, 6, "g") + o(70, 132, 180, 10, "h") + o(142, 30, 36, 102, "a") +
p([[142, 132], [142, 92], [110, 132]], "h") + p([[178, 132], [178, 92], [210, 132]], "h") +
o(83, 120, 5, 62, "p") + o(232, 120, 5, 62, "p") + o(78, 112, 15, 8, "p") + o(227, 112, 15, 8, "p") +
t(85, 235, 172, "braço grande") + m(216, 86, "Enrijecedor") + l(214, 90, 200, 112) +
m(10, 30, "Placa maior,") + m(10, 44, "4 a 8 chumbadores") + m(100, 188, "Concreto");
};
D["chumbador"] = function () {
var N = '<path d="M160 36V160Q160 180 180 180H196" fill="none" stroke="' + f + '" stroke-width="8"/>' +
'<path d="M160 36V160Q160 180 180 180H196" fill="none" stroke="' + e + '" stroke-width="5.6"/>';
return y(80, 100, 160, 90) + o(120, 94, 80, 6, "g") + o(120, 86, 80, 8, "a") + N +
o(146, 80, 28, 5, "a") + o(150, 71, 20, 9, "p") + k(154, 44, 166, 44, b, 0.8) + k(154, 52, 166, 52, b, 0.8) + k(154, 60, 166, 60, b, 0.8) +
m(180, 78, "Porca e arruela") + m(206, 92, "Placa de base") + m(246, 108, "Graute") + m(6, 60, "Barra roscada") + m(6, 74, "(rosca no topo)") +
m(246, 184, "Gancho") + m(246, 146, "Concreto");
};
D["chapa-extremidade"] = function () {
var N = o(40, 30, 100, 140, "h") + o(52, 52, 76, 6, "d") + o(87, 58, 6, 84, "d") + o(52, 142, 76, 6, "d");
var O = [44, 62, 138, 156], P;
for (P = 0; P < O.length; P++) N += q(62, O[P], 4) + q(118, O[P], 4);
N += o(205, 30, 12, 140, "a") + o(217, 38, 8, 124, "h") + o(225, 62, 70, 4, "a") + o(225, 134, 70, 4, "a") + o(225, 66, 70, 68, "d");
for (P = 0; P < O.length; P++) N += o(200, O[P] - 2, 30, 4, "p");
return N + m(90, 186, "Vista frontal", "middle") + m(240, 186, "Vista lateral", "middle") + m(40, 24, "Chapa de extremidade") +
m(232, 24, "Parafusos") + m(250, 100, "Viga");
};
D["cantoneira-dupla"] = function () {
return o(60, 20, 10, 160, "a") + o(70, 96, 230, 8, "a") + p([[70, 70], [78, 70], [78, 88], [170, 88], [170, 96], [70, 96]], "h") +
p([[70, 130], [78, 130], [78, 112], [170, 112], [170, 104], [70, 104]], "h") +
o(56, 78, 26, 4, "p") + o(56, 118, 26, 4, "p") +
o(108, 84, 4, 32, "p") + o(104, 80, 12, 4, "p") + o(104, 116, 12, 4, "p") +
o(148, 84, 4, 32, "p") + o(144, 80, 12, 4, "p") + o(144, 116, 12, 4, "p") +
m(10, 14, "Pilar (mesa)") + m(184, 80, "Cantoneira dupla") + m(220, 130, "Alma da viga") + m(120, 156, "Parafusos na alma");
};
D["emenda-cobrejunta"] = function () {
var N = o(30, 60, 125, 60, "a") + o(165, 60, 125, 60, "a") + k(30, 66, 155, 66, d, 1) + k(30, 114, 155, 114, d, 1) +
k(165, 66, 290, 66, d, 1) + k(165, 114, 290, 114, d, 1) +
o(120, 53, 90, 6, "h") + o(120, 121, 90, 6, "h") + o(125, 68, 80, 44, "h");
var O = [132, 152, 178, 198], P;
for (P = 0; P < O.length; P++) N += q(O[P], 56, 2.5) + q(O[P], 124, 2.5) + q(O[P], 82, 3) + q(O[P], 98, 3);
return N + m(160, 40, "Cobrejuntas das mesas", "middle") + m(160, 150, "Cobrejunta da alma", "middle") + l(160, 138, 160, 110) +
t(155, 165, 176, "folga") + m(30, 190, "Viga A") + m(260, 190, "Viga B");
};
D["gusset"] = function () {
return p([[110, 140], [110, 108], [160, 82], [210, 108], [210, 140]], "h") + r(20, 130, 300, 130, "a", 8) +
r(40, 36, 160, 120, "a", 7) + r(280, 36, 160, 120, "a", 7) + r(160, 36, 160, 120, "a", 6) +
q(135, 125, 3) + q(185, 125, 3) + q(135, 108, 3) + q(185, 108, 3) + q(160, 100, 3) + q(160, 134, 3) +
m(160, 166, "Chapa de nó (gusset)", "middle") + l(160, 150, 160, 140) + m(20, 112, "Banzo") + m(46, 30, "Diagonal") +
m(166, 30, "Montante");
};
D["enrijecedor"] = function () {
return o(30, 78, 260, 52, "a") + o(30, 70, 260, 8, "a") + o(30, 130, 260, 8, "a") + o(150, 78, 6, 52, "h") +
o(60, 78, 6, 52, "h") + w(150, 78, -1, 1) + w(156, 130, 1, -1) + w(60, 130, -1, -1) +
v(153, 30, 153, 68) + v(63, 176, 63, 142) + m(170, 40, "Carga concentrada") +
m(72, 170, "Reação do apoio") + m(170, 112, "Enrijecedor") + m(230, 160, "Alma") + m(230, 62, "Mesa");
};
D["solda-filete"] = function () {
return o(60, 120, 160, 10, "a") + o(135, 50, 10, 70, "a") + p([[145, 120], [165, 120], [145, 100]], "h") + p([[135, 120], [115, 120], [135, 100]], "h") +
t(145, 165, 142, "a") + u(180, 100, 120, "a") + l(165, 120, 165, 146) + l(145, 100, 184, 100) +
v(215, 60, 162, 106, b) + k(215, 60, 295, 60) + w(240, 60, 1, 1) +
m(228, 80, "a", "middle") + m(250, 52, "AWS: filete") + m(60, 160, "Perna a") + m(60, 174, "(lado do triângulo)") + m(20, 90, "Solda de filete");
};
D["solda-penetracao"] = function () {
return p([[40, 100], [148, 100], [159, 128], [40, 128]], "a") + p([[172, 100], [280, 100], [280, 128], [161, 128]], "a") +
p([[148, 100], [160, 96], [172, 100], [161, 128], [159, 128]], "h") +
v(215, 60, 170, 96, b) + k(215, 60, 295, 60) + '<polyline points="240,60 247,74 254,60" fill="none" stroke="#000000" stroke-width="1.6"/>' +
m(250, 52, "AWS: V", "middle") + m(160, 150, "Raiz", "middle") + l(160, 140, 160, 130) + m(160, 84, "Reforço", "middle") +
m(40, 160, "Chanfro em V:") + m(40, 174, "penetra a espessura toda") + m(60, 90, "Chapa");
};
D["parafuso"] = function () {
return o(70, 57, 180, 16, "a") + o(70, 73, 180, 16, "a") + o(154, 52, 12, 78, "h") + o(130, 36, 60, 16, "h") +
o(125, 52, 70, 5, "a") + o(125, 89, 70, 5, "a") + o(130, 94, 60, 16, "h") +
k(138, 102, 182, 102, f, 0.8) + u(270, 57, 89, "aperto") + u(262, 110, 130, "3 fios") +
m(205, 46, "Cabeça") + m(200, 99, "Arruela") + m(200, 114, "Porca") +
m(20, 40, "Parafuso") + m(20, 54, "sextavado") + m(20, 160, "Projeção da ponta:") + m(20, 174, "pelo menos a porca cheia");
};
D["telha-trapezoidal"] = function () {
var N = [], O, P = [15, 115, 215];
for (O = 0; O < 3; O++) {
N.push([P[O], 130], [P[O] + 35, 130], [P[O] + 45, 90], [P[O] + 75, 90], [P[O] + 85, 130]);
}
N.push([315, 130]);
return s(N, "h", 2.4) + l(90, 90, 108, 90) + u(106, 90, 130, "h = 40") + t(15, 315, 168, "largura útil (módulo)") +
m(160, 56, "Telha trapezoidal TP-40 (seção)", "middle") + m(60, 84, "Onda") + m(18, 150, "Vale");
};
D["telha-sanduiche"] = function () {
var N = [], O, P = [30, 130, 230], Q, R;
for (O = 0; O < 3; O++) N.push([P[O], 80], [P[O] + 25, 80], [P[O] + 35, 62], [P[O] + 65, 62], [P[O] + 75, 80]);
N.push([305, 80]);
R = p(N.concat([[305, 132], [30, 132]]), "g");
R += s(N, "h", 2.4) + s([[30, 132], [305, 132]], "h", 2.4);
return R + m(30, 40, "Face externa (aço)") + m(30, 168, "Face interna (aço)") + m(160, 108, "Núcleo isolante", "middle") +
u(312, 80, 132, "") + m(30, 184, "Peça única: isola e veda");
};
D["fechamento-alvenaria"] = function () {
var N = "", O, P;
N += r(40, 168, 40, 30, "a", 8) + r(280, 168, 280, 30, "a", 8) + z(20, 300, 170);
N += o(44, 70, 232, 98, "h");
for (O = 1; O < 5; O++) { P = 70 + O * 19.6; N += k(44, Math.round(P), 276, Math.round(P), f, 0.8); }
for (O = 0; O < 5; O++) N += k(100 + (O % 2) * 30, 70 + O * 19.6, 100 + (O % 2) * 30, 70 + (O + 1) * 19.6, f, 0.8) + k(190 + (O % 2) * 30, 70 + O * 19.6, 190 + (O % 2) * 30, 70 + (O + 1) * 19.6, f, 0.8);
N += o(44, 58, 232, 12, "c");
return N + m(160, 130, "Alvenaria", "middle") + m(160, 50, "Cinta de amarração", "middle") + m(2, 104, "Pilar") + m(160, 192, "Ligação com o pilar por tela ou barras", "middle");
};
D["fechamento-misto"] = function () {
var N = "", O;
N += r(40, 168, 40, 30, "a", 8) + r(280, 168, 280, 30, "a", 8) + z(20, 300, 170);
N += o(44, 120, 232, 48, "h");
for (O = 1; O < 3; O++) N += k(44, 120 + O * 16, 276, 120 + O * 16, f, 0.8);
N += o(44, 112, 232, 8, "c") + o(44, 40, 232, 72, "a");
for (O = 1; O < 15; O++) N += k(44 + O * 15.5, 40, 44 + O * 15.5, 112, d, 1);
return N + u(26, 120, 168, "h") + m(160, 150, "Alvenaria", "middle") + m(160, 80, "Telha de aço", "middle") +
m(160, 192, "Alvenaria até h; telha acima, presa nas travessas", "middle");
};
D["pre-moldado"] = function () {
var N = "", O;
N += r(40, 168, 40, 20, "a", 8) + r(160, 168, 160, 20, "a", 8) + r(280, 168, 280, 20, "a", 8) + z(20, 300, 170);
for (O = 0; O < 5; O++) N += o(46, 166 - (O + 1) * 28, 108, 26, "h");
for (O = 0; O < 3; O++) N += o(166, 166 - (O + 1) * 28, 108, 26, "h");
N += o(166, 40, 108, 26, "d") + v(220, 8, 220, 36) + q(48, 140, 2.4) + q(152, 140, 2.4) + q(48, 84, 2.4) + q(152, 84, 2.4);
return N + m(100, 14, "Painéis pré-moldados", "middle") + m(232, 20, "içamento") + m(6, 100, "Pilar") + m(160, 190, "Painéis encaixados entre os pilares", "middle");
};
function F() {
return o(90, 70, 160, 60, "a") + o(95, 75, 150, 50, "d") + t(90, 250, 62, "a (comprimento)") + u(272, 70, 130, "b");
}
D["vento-0"] = function () {
return F() + v(10, 86, 84, 86, b) + v(10, 100, 84, 100, b) + v(10, 114, 84, 114, b) +
m(10, 40, "Vento 0°") + m(10, 150, "(incide na face") + m(10, 164, "de largura b)") + m(120, 190, "Planta do galpão");
};
D["vento-90"] = function () {
return F() + v(130, 196, 130, 136, b) + v(170, 196, 170, 136, b) + v(210, 196, 210, 136, b) +
m(10, 40, "Vento 90°") + m(10, 100, "(incide no") + m(10, 114, "lado a)");
};
D["coef-pressao"] = function () {
return o(60, 40, 150, 50, "d") +
o(52, 40, 8, 50, "h") + o(210, 40, 8, 50, "h") +
o(60, 32, 45, 8, "h") + o(105, 32, 105, 8, "h") + o(60, 90, 45, 8, "h") + o(105, 90, 105, 8, "h") +
m(82, 29, "A1", "middle") + m(158, 29, "A2", "middle") + m(82, 110, "B1", "middle") + m(158, 110, "B2", "middle") +
m(36, 69, "C", "middle") + m(228, 69, "D", "middle") + v(2, 52, 46, 52) + m(250, 46, "Paredes") + m(250, 60, "(planta)") +
o(60, 122, 150, 60, "a") + k(135, 122, 135, 182, d, 1) + k(60, 152, 210, 152, d, 1) +
m(97, 141, "E", "middle") + m(97, 171, "F", "middle") + m(172, 141, "G", "middle") + m(172, 171, "H", "middle") +
m(222, 140, "Telhado") + m(222, 154, "(planta)") + m(222, 176, "Esquema");
};
D["abertura-dominante"] = function () {
var N = "";
N += r(70, 90, 160, 60, "a", 4) + r(160, 60, 250, 90, "a", 4) + r(250, 170, 250, 90, "a", 5) +
r(70, 90, 70, 108, "a", 5) + r(70, 150, 70, 170, "a", 5) + z(40, 280, 170) +
k(70, 150, 40, 150, f, 4) + k(70, 150, 40, 150, e, 2.4);
N += v(8, 128, 64, 128) + v(8, 140, 64, 140) + v(120, 112, 100, 84, b) + v(200, 112, 220, 84, b) + v(190, 135, 232, 135, b) + v(130, 135, 88, 135, b);
return N + m(8, 118, "Vento") + m(8, 186, "Portão aberto") + m(160, 40, "Pressão interna", "middle") + m(160, 52, "sobe com a abertura", "middle") +
m(130, 190, "Abertura dominante") ;
};
D["deformada"] = function () {
var N = "#3f9e5a", O = "#f0c419", P = "#d9473d";
function Q(R, S, T, U, V) { return k(R, S, T, U, V, 3.2, "6 3"); }
return r(60, 168, 60, 88, "a", 3) + r(60, 88, 160, 52, "a", 3) + r(160, 52, 260, 88, "a", 3) + r(260, 168, 260, 88, "a", 3) + z(30, 290, 170) +
Q(60, 168, 65, 128, N) + Q(65, 128, 71, 92, O) + Q(71, 92, 124, 76, O) + Q(124, 76, 176, 62, P) + Q(176, 62, 226, 77, O) +
Q(226, 77, 273, 92, N) + Q(273, 92, 266, 128, N) + Q(266, 128, 260, 168, N) +
o(20, 14, 10, 8, "n").replace(/fill="none"/, 'fill="' + N + '"') + m(34, 22, "pequeno") +
o(88, 14, 10, 8, "n").replace(/fill="none"/, 'fill="' + O + '"') + m(102, 22, "médio") +
o(150, 14, 10, 8, "n").replace(/fill="none"/, 'fill="' + P + '"') + m(164, 22, "máximo") +
m(60, 192, "Deformada ampliada (tracejada)", "start");
};
D["flambagem-lateral"] = function () {
return r(50, 100, 270, 100, "a", 4) + k(50, 70, 50, 130, b, 1.6) + k(270, 70, 270, 130, b, 1.6) +
'<path d="M50 100Q160 44 270 100" fill="none" stroke="' + f + '" stroke-width="5"/><path d="M50 100Q160 44 270 100" fill="none" stroke="' + e + '" stroke-width="3"/>' +
v(160, 100, 160, 60, i) + m(160, 38, "Mesa comprimida sai de lado", "middle") + m(50, 148, "Travamento", "middle") + m(270, 148, "Travamento", "middle") +
t(50, 270, 124, "") + m(160, 140, "comprimento destravado", "middle") +
k(130, 190, 190, 190, d, 4) + k(160, 190, 166, 168, d, 3) + k(150, 166, 182, 170, e, 4) + m(196, 176, "seção desloca e gira") + m(10, 14, "Vista em planta (de cima)");
};
function G(N, O, P, Q, R, S, T) {
var U = R + N / 2, V = U - P / 2, W = U + P / 2;
return p([[R, S], [R + N, S], [R + N, S + Q], [W, S + Q], [W, S + O - Q], [R + N, S + O - Q], [R + N, S + O], [R, S + O], [R, S + O - Q], [V, S + O - Q], [V, S + Q], [R, S + Q]], "h");
}
D["secao-w"] = function () {
return G(120, 130, 12, 14, 100, 35) + t(100, 220, 24, "bf") + u(240, 35, 165, "d") + u(78, 35, 49, "tf") +
l(154, 165, 154, 182) + l(166, 165, 166, 182) + t(154, 166, 182) + m(160, 196, "tw", "middle") + m(20, 100, "Perfil I laminado");
};
D["secao-soldado"] = function () {
return G(100, 140, 8, 16, 110, 30) + w(118, 46, -1, 1) + w(118, 154, -1, -1) + w(202, 46, 1, 1) + w(202, 154, 1, -1) +
t(110, 210, 22, "bf") + u(230, 30, 170, "d") + u(88, 30, 46, "tf") + l(156, 170, 156, 184) + l(164, 170, 164, 184) + m(160, 197, "tw", "middle") +
m(10, 100, "Perfil soldado") + m(10, 114, "(chapas + solda)");
};
D["secao-ue"] = function () {
return s([[190, 58], [190, 40], [110, 40], [110, 160], [190, 160], [190, 142]], "h", 6) +
u(80, 40, 160, "bw") + t(110, 190, 182, "bf") + u(214, 40, 58, "D") + m(140, 104, "t = espessura") + m(222, 150, "Ue enrijecido");
};
D["secao-z"] = function () {
return s([[215, 58], [215, 40], [160, 40], [160, 160], [105, 160], [105, 142]], "h", 6) +
u(134, 40, 160, "bw") + t(160, 215, 30, "bf") + u(236, 40, 58, "D") + t(105, 160, 182, "bf") + m(176, 104, "t = espessura") + m(240, 150, "Z enrijecido");
};
D["secao-u"] = function () {
return p([[100, 40], [200, 40], [200, 52], [114, 52], [114, 148], [200, 148], [200, 160], [100, 160]], "h") +
u(80, 40, 160, "d") + t(100, 200, 30, "bf") + l(100, 160, 100, 180) + l(114, 160, 114, 180) + m(107, 195, "tw", "middle") +
u(222, 40, 52, "tf") + m(222, 110, "U");
};
D["secao-cantoneira"] = function () {
return p([[90, 40], [104, 40], [104, 146], [210, 146], [210, 160], [90, 160]], "h") +
u(70, 40, 160, "b") + t(90, 210, 182, "b") + t(90, 104, 30, "t") + m(230, 100, "Cantoneira L") + m(230, 114, "(abas iguais)");
};
D["secao-tubo-retangular"] = function () {
return '<path d="M90 50h140v100h-140z M98 58h124v84h-124z" fill-rule="evenodd" fill="' + e + '" stroke="' + f + '" stroke-width="1.2"/>' +
u(252, 50, 150, "h") + t(90, 230, 40, "b") + t(90, 98, 172) + m(94, 190, "t", "middle") + m(40, 100, "Tubo") + m(30, 114, "retangular");
};
D["secao-tubo-circular"] = function () {
return '<path d="M100 100a60 60 0 1 0 120 0a60 60 0 1 0 -120 0z M108 100a52 52 0 1 0 104 0a52 52 0 1 0 -104 0z" fill-rule="evenodd" fill="' + e + '" stroke="' + f + '" stroke-width="1.2"/>' +
l(100, 160, 100, 180) + l(220, 160, 220, 180) + t(100, 220, 180, "D") + u(176, 40, 48, "t") + m(230, 100, "Tubo circular") ;
};
var H = [
["portico-alma-cheia", "Pórtico de alma cheia",
"Conjunto de pilares e vigas em perfis de alma cheia, ligados por joelhos rígidos, que resiste sozinho às cargas no plano transversal do galpão.",
"Galpões industriais e comerciais, em geral com vãos médios e grandes.",
"Confira a rigidez dos joelhos e das bases: ela define se o pórtico é rotulado ou engastado nos cálculos."],
["portico-trelicado", "Pórtico treliçado",
"Pórtico cuja viga (e às vezes o pilar) é uma treliça de banzos e diagonais. Troca peso de aço por mais mão de obra de fabricação.",
"Vãos grandes, onde o perfil de alma cheia ficaria muito alto e pesado.",
"Modele os nós da treliça com o eixo das barras concorrendo no mesmo ponto, para evitar momentos que o cálculo não previu."],
["pilar", "Pilar",
"Elemento vertical que leva as cargas da cobertura e do vento até a fundação.",
"Nas laterais do pórtico e nos oitões, apoiado em placa de base sobre o bloco ou a sapata.",
"Defina o comprimento de flambagem nos dois planos: o plano do pórtico e o plano das travessas e contraventos."],
["viga-cobertura", "Viga de cobertura",
"Viga inclinada do pórtico que recebe as terças e transmite a carga ao pilar pelo joelho.",
"Entre o beiral e a cumeeira, em cada pórtico transversal.",
"Trave a mesa inferior, que fica comprimida sob vento de sucção, com mão-francesa ou travamento equivalente."],
["misula", "Mísula",
"Aumento da altura da viga junto ao pilar, onde o momento fletor é maior. Dá resistência sem usar um perfil alto em todo o vão.",
"No joelho de pórticos de alma cheia, nos dois lados.",
"Faça o comprimento da mísula acompanhar o diagrama de momentos e verifique a mesa inferior comprimida na região."],
["joelho", "Joelho (ligação viga-pilar)",
"Ligação de canto entre viga e pilar, feita com chapa de extremidade soldada na viga e parafusada na mesa do pilar.",
"No encontro entre o pilar e a viga de cobertura, no beiral do pórtico.",
"Verifique a alma do pilar na região do joelho; se faltar resistência, entram enrijecedores ou chapa de reforço."],
["cumeeira", "Cumeeira",
"Ponto mais alto da cobertura, onde as duas vigas se encontram, normalmente por chapas de topo parafusadas.",
"No meio do vão do pórtico de duas águas.",
"Posicione as terças de cumeeira dos dois lados e preveja o travamento da chapa de topo contra o giro."],
["terca", "Terça",
"Perfil de aço leve (em geral Ue) apoiado sobre a viga, que recebe a telha e passa a carga para o pórtico.",
"Em toda a água do telhado, perpendicular às vigas do pórtico.",
"O espaçamento entre terças é limitado pela telha e pelo vento: confirme os dois antes de fixar o vão."],
["clip-terca", "Clipe de terça",
"Cantoneira soldada na mesa da viga que serve de apoio e de ligação da terça, que é aparafusada na alma do clipe.",
"No apoio da terça sobre a mesa superior da viga do pórtico.",
"Solde o clipe em oficina e deixe só o parafuso para a obra; folga de furo ajuda a compensar o prumo da terça."],
["corrente-terca", "Corrente de terça",
"Barra redonda entre terças, no meio do vão, que trava o movimento delas no plano do telhado e reduz o vão de flexão fraca.",
"Em todas as terças de vão grande, nas linhas de terça paralelas à cumeeira.",
"Ancore as correntes em um ponto fixo (tirante ou cumeeira), senão elas só transferem esforço de terça em terça."],
["contraventamento-cobertura", "Contraventamento da cobertura",
"Barras em X no plano do telhado, entre dois pórticos, que formam uma treliça horizontal e levam o vento das empenas às fundações.",
"No vão extremo do galpão e em vãos intermediários a cada trecho de projeto.",
"Faça o X usar as terças como banzos; confira se elas aguentam o esforço axial além da flexão."],
["contraventamento-parede", "Contraventamento de parede",
"Barras em X no plano vertical, entre dois pilares, que impedem o tombamento do galpão no sentido longitudinal.",
"Nas paredes laterais, no vão onde há o contraventamento da cobertura.",
"Alinhe o X da parede com o da cobertura para o caminho da carga fechar até a fundação."],
["tirante", "Tirante",
"Barra que prende as terças no sentido da inclinação do telhado e segura a componente da carga que escorrega para o beiral.",
"Nas águas do telhado, junto às correntes, ancorado na cumeeira.",
"Dimensione o tirante da cumeeira para a soma dos esforços de todas as correntes de uma água."],
["mao-francesa", "Mão-francesa",
"Escora curta que liga a mesa inferior da viga à terça e trava essa mesa contra a flambagem lateral.",
"Em vigas de pórtico, nos pontos onde a mesa inferior fica comprimida.",
"Coloque as mãos-francesas nos trechos de momento negativo, onde a mesa inferior trabalha comprimida."],
["viga-beiral", "Viga de beiral",
"Viga horizontal no topo da parede lateral que apoia a terça de beiral e fecha o contorno do galpão.",
"No alinhamento do beiral, entre pilares, no lado da calha.",
"Considere a carga da calha e do fechamento além da terça de beiral."],
["travessa-fechamento", "Travessa de fechamento",
"Perfil horizontal preso aos pilares que recebe a telha de fechamento da parede e leva o vento ao pilar.",
"Nas paredes laterais e de oitão, de baixo até o beiral.",
"Verifique o espaçamento pelo vento na parede e pela telha; use correntes quando o vão for grande."],
["coluna-tapamento", "Coluna de tapamento",
"Pilar secundário da empena que reduz o vão das travessas e leva o vento do tapamento até a fundação e até a viga.",
"No oitão, entre o pórtico de extremidade e a cobertura.",
"Faça a ligação superior permitir deslocamento vertical da viga, para ela não receber a carga da cobertura."],
["placa-base-rotulada", "Placa de base rotulada",
"Placa soldada ao pilar com poucos chumbadores perto do eixo e sem enrijecedores. Transmite força vertical e horizontal, mas não momento.",
"Pórticos calculados com bases rotuladas e pilares secundários.",
"Mantenha os chumbadores perto do eixo: afastados demais, eles passam a transmitir momento sem ter sido previsto."],
["placa-base-engastada", "Placa de base engastada",
"Placa maior, com 4 a 8 chumbadores afastados e enrijecedores, que resiste a momento fletor além da força vertical e horizontal.",
"Pórticos em que a base é calculada como engaste, ou pilares muito esbeltos.",
"Os chumbadores tracionados definem o braço de alavanca: afaste-os o necessário e confira a flexão da placa."],
["chumbador", "Chumbador",
"Barra roscada ancorada no concreto (com gancho ou placa de ancoragem) que prende a placa de base à fundação.",
"Sob todo pilar e contraventamento de base.",
"Deixe graute sob a placa e porca com arruela; confira a ancoragem e o cobrimento do bloco ou da sapata."],
["chapa-extremidade", "Chapa de extremidade",
"Chapa soldada na ponta da viga com furos para parafusos, que liga a peça ao pilar ou a outra viga sem cobrejunta.",
"No joelho, na cumeeira e em emendas de viga.",
"Chapa mais espessa que a mesa da viga evita alavanca e o descolamento entre chapa e pilar."],
["cantoneira-dupla", "Cantoneira dupla",
"Par de cantoneiras presas dos dois lados da alma da viga, que liga a alma ao pilar ou à viga principal. A ligação é flexível, só de cortante.",
"Em vigas secundárias, longarinas e travessas.",
"Os parafusos da alma são carregados ao cisalhamento duplo; fure com tolerância para a montagem."],
["emenda-cobrejunta", "Emenda com cobrejuntas",
"Ligação de dois trechos de perfil feita com chapas sobrepostas (cobrejuntas) nas mesas e na alma.",
"Em vigas e pilares longos que não cabem no transporte, ou em mudança de seção.",
"Posicione a emenda onde o momento é baixo e deixe folga entre as pontas para absorver a tolerância."],
["gusset", "Chapa de nó (gusset)",
"Chapa que reúne em um ponto as barras de uma treliça ou contraventamento e transmite esforço entre elas.",
"Nos nós de treliça e nas pontas dos X dos contraventamentos.",
"Faça os eixos das barras se cruzarem no mesmo ponto e confira o bloco de cisalhamento e a flambagem da chapa."],
["enrijecedor", "Enrijecedor",
"Chapa soldada na alma da viga, perpendicular à mesa, que reforça a alma contra esmagamento e flambagem sob carga concentrada.",
"Sob cargas pontuais, nos apoios e nos joelhos.",
"Alinhe os enrijecedores com as mesas da outra peça, para a força ter caminho direto."],
["solda-filete", "Solda de filete",
"Solda de seção triangular que une duas peças em ângulo. A perna \"a\" define a espessura e a resistência.",
"Em quase toda ligação soldada: clipes, enrijecedores, chapas de base.",
"Respeite a perna mínima da norma pela espessura da chapa mais grossa e evite pernas maiores que o necessário."],
["solda-penetracao", "Solda de penetração",
"Solda em chanfro que atravessa a espessura das chapas e as une com a seção cheia da menor delas.",
"Em emendas de topo de mesas e almas e em ligações que transmitem toda a carga da peça.",
"Prefira penetração parcial quando a carga permitir: reduz o custo de chanfro e de ensaio."],
["parafuso", "Parafuso",
"Elemento de ligação com cabeça, arruela e porca. O aperto da chapa define o comprimento do corpo; a ponta deve passar da porca.",
"Em todas as ligações aparafusadas de montagem.",
"Some chapas e arruelas para obter o aperto e escolha o comprimento comercial que deixe pelo menos a ponta fora da porca."],
["telha-trapezoidal", "Telha trapezoidal",
"Chapa de aço dobrada em ondas trapezoidais. O perfil TP-40 tem onda de 40 mm, e a largura útil é a que cobre a cobertura depois da sobreposição.",
"Cobertura e fechamento de galpões.",
"O vão máximo da telha vem do fabricante, para a espessura usada; ele define o espaçamento das terças."],
["telha-sanduiche", "Telha sanduíche",
"Duas chapas de aço com núcleo isolante entre elas, formando uma peça única.",
"Cobertura e fechamento onde há exigência térmica ou acústica.",
"Peso e vão da telha dependem do fabricante e do núcleo; confirme antes de fixar o espaçamento das terças."],
["fechamento-alvenaria", "Fechamento em alvenaria",
"Parede de blocos entre os pilares metálicos, ligada a eles por tela ou barras e travada no topo por cinta.",
"Fechamento em que a vedação precisa ser resistente ao impacto, ao fogo ou ao som.",
"Deixe junta de dilatação entre a alvenaria e o pilar ou use ligação que acompanhe o deslocamento da estrutura."],
["fechamento-misto", "Fechamento misto",
"Alvenaria até uma altura h e telha de aço acima, presa nas travessas. Une a robustez embaixo e a leveza em cima.",
"Galpões com parede baixa de alvenaria, para proteger contra impacto e água.",
"Escolha h para que a cinta de coroamento fique no nível de uma travessa."],
["pre-moldado", "Painel pré-moldado",
"Painel de concreto fabricado fora da obra e encaixado nos pilares, que serve de fechamento.",
"Galpões com prazo curto e parede resistente.",
"Combine o peso dos painéis com o guindaste e a fundação, e detalhe as chapas de ligação aos pilares."],
["vento-0", "Vento a 0°",
"Direção do vento que incide na face de largura b do galpão, ao longo do comprimento a. É uma das duas direções-base da NBR 6123.",
"Na combinação de ações, para os coeficientes de pressão das paredes e do telhado.",
"Calcule sempre as duas direções e, em cada uma, as pressões interna e externa em conjunto; confira a figura da norma."],
["vento-90", "Vento a 90°",
"Direção do vento que incide na lateral de comprimento a, perpendicular à direção de 0°.",
"Na combinação de ações, junto com a direção de 0°.",
"No sentido de 90° a cobertura sofre o maior arrasto em muitos galpões: não repita só os coeficientes de 0°."],
["coef-pressao", "Coeficientes de pressão",
"A NBR 6123 divide paredes (A1, A2, B1, B2, C, D) e telhado (E, F, G, H) em zonas, cada uma com seu coeficiente de pressão externa.",
"No cálculo do vento sobre cada região da edificação.",
"O desenho é um esquema: use sempre a tabela e a figura da norma para os valores e a posição das zonas."],
["abertura-dominante", "Abertura dominante",
"Abertura (portão aberto, por exemplo) em uma face, bem maior que as demais, que muda a pressão interna do galpão.",
"No cálculo do vento quando existe portão ou janela que pode ficar aberta na tempestade.",
"A pressão interna soma com a externa no telhado: examine o caso com portão aberto na direção desfavorável."],
["deformada", "Deformada",
"Forma que a estrutura assume sob carga, ampliada no desenho. As cores mostram onde o deslocamento é pequeno, médio ou máximo.",
"Na conferência de deslocamentos de serviço e para achar travamentos que faltam.",
"Compare o deslocamento máximo com o limite da norma para o tipo de elemento; vale também para o vento."],
["flambagem-lateral", "Flambagem lateral",
"Instabilidade da viga em que a mesa comprimida sai de lado e a seção gira entre dois pontos travados.",
"Em vigas de pórtico e terças com mesa comprimida livre.",
"O comprimento destravado é o que decide. Mais travamento (terça, mão-francesa) reduz o problema."],
["secao-w", "Seção I laminada",
"Perfil laminado em I, com mesas de largura bf e espessura tf, alma de espessura tw e altura total d.",
"Vigas e pilares de pórticos e estruturas em geral.",
"Use as propriedades do catálogo do fabricante: pequenas diferenças de seção mudam o resultado."],
["secao-soldado", "Seção I soldada",
"Perfil formado por chapas soldadas, com a altura e a largura escolhidas pelo projetista. Cada solda alma-mesa aparece como um cordão.",
"Vigas e pilares de pórticos e estruturas em geral, com altura que o laminado não oferece.",
"A solda alma-mesa precisa transmitir o cisalhamento; dimensione a perna além do mínimo da norma."],
["secao-ue", "Seção Ue enrijecida",
"Perfil formado a frio com alma de altura bw, mesas de largura bf, enrijecedores de borda D e espessura t.",
"Terças, travessas e longarinas.",
"A flexão ao redor do eixo fraco é crítica: use correntes e confira a flambagem distorcional."],
["secao-z", "Seção Z enrijecida",
"Perfil formado a frio em forma de Z, com alma bw, mesas bf, enrijecedores D e espessura t. Permite trespasse nos apoios.",
"Terças e travessas contínuas, com trespasse sobre as vigas.",
"O trespasse dá continuidade e reduz a flecha; o eixo principal é inclinado, então confira a flexão oblíqua."],
["secao-u", "Seção U",
"Perfil em U (laminado ou dobrado), com alma de altura d e espessura tw e mesas de largura bf e espessura tf.",
"Tirantes, reforços, guias e barras secundárias.",
"O centro de torção fica fora da alma: carga sem alinhar com ele provoca torção."],
["secao-cantoneira", "Seção cantoneira",
"Perfil em L com duas abas de largura b e espessura t.",
"Contraventamentos, banzos de treliça e ligações.",
"Ligada por uma só aba, a cantoneira trabalha excêntrica: considere o coeficiente de redução da área líquida."],
["secao-tubo-retangular", "Seção tubular retangular",
"Tubo de seção retangular, de altura h, largura b e espessura t. Boa rigidez à torção e à flambagem.",
"Pilares, banzos de treliça e contraventamentos.",
"A ligação é de execução mais cara: considere o custo de corte e de solda no fechamento do tubo."],
["secao-tubo-circular", "Seção tubular circular",
"Tubo de seção circular, de diâmetro externo D e espessura t. Boa resposta nos dois eixos.",
"Pilares, treliças espaciais e contraventamentos.",
"O corte das pontas em boca-de-lobo pesa na fabricação; fale com a oficina antes de fixar a ligação."]
];
var I = {}, J = [], K;
for (K = 0; K < H.length; K++) {
var L = H[K];
J.push(L[0]);
I[L[0]] = {
titulo: L[1],
oQueE: L[2],
ondeUsa: L[3],
dica: L[4],
svg: A(D[L[0]]())
};
}
var M = {
ITENS: I,
obter: function (N) { return Object.prototype.hasOwnProperty.call(I, N) ? I[N] : null; },
ids: function () { return J.slice(); }
};
a.MetalDicas = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
