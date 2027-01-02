/*RA:55c9422ef21c9dbeacb13446b01d1eb0:cba571368e7f69e83fcf244208a668a0*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = {
giro: { mov: "rotacao", nome: "Porta de giro", dir: [0, 1, 0] },
pivotante: { mov: "rotacao", nome: "Porta pivotante", dir: [0, 1, 0] },
basculante: { mov: "rotacao", nome: "Folha basculante", dir: [1, 0, 0] },
volante: { mov: "rotacao", nome: "Volante ou manípulo", dir: [0, 1, 0], max: 3600 },
correr: { mov: "translacao", nome: "Folha de correr", dir: null },
gaveta: { mov: "translacao", nome: "Gaveta", dir: null },
recolher: { mov: "composto", nome: "Folha que recolhe", dir: [0, 1, 0] },
enrolar: { mov: "enrolar", nome: "Portão de enrolar", dir: null },
franzir: { mov: "franzir", nome: "Folha de cortina", dir: null }
};
var d = 0.03;
function e(y, z) { var A = +y; return isFinite(A) && y !== null && y !== "" && typeof y !== "boolean" ? A : z; }
function f(y) { return Array.isArray(y) ? y : []; }
function g(y) { return Math.round(y * 1e6) / 1e6; }
function h(y, z) {
if (!Array.isArray(y) || y.length !== 3) return z || null;
var A = [e(y[0], NaN), e(y[1], NaN), e(y[2], NaN)];
return (isFinite(A[0]) && isFinite(A[1]) && isFinite(A[2])) ? A : (z || null);
}
function i(y) {
var z = Math.sqrt(y[0] * y[0] + y[1] * y[1] + y[2] * y[2]);
return z > 1e-9 ? [y[0] / z, y[1] / z, y[2] / z] : null;
}
function j(y) {
var z = [], A = y || {}, B = String(A.id == null ? "" : A.id), C = c[A.tipo];
if (!B) z.push("parte móvel sem id");
if (!C) { z.push("parte \"" + B + "\": tipo \"" + String(A.tipo) + "\" desconhecido (" + Object.keys(c).join(", ") + ")"); return { ok: false, parte: null, erros: z }; }
var D = { id: B, nome: String(A.nome || C.nome), tipo: A.tipo, movimento: C.mov, solidos: f(A.solidos).map(String) };
if (A.grupo) D.grupo = String(A.grupo);
if (A.desenhadaAberta) D.desenhadaAberta = true;
if (A.geoEstado) D.geoEstado = true;
if (C.mov === "rotacao" || C.mov === "composto") {
var E = h(A.eixo), F = i(h(A.dir, C.dir ? C.dir.slice() : null) || [0, 1, 0]);
var G = e(A.angulo, NaN), H = e(A.sentido, 1) < 0 ? -1 : 1;
if (!E) z.push("parte \"" + B + "\": falta o ponto do eixo");
if (!F) z.push("parte \"" + B + "\": a direção do eixo é nula");
if (!isFinite(G)) z.push("parte \"" + B + "\": falta o ângulo de abertura");
else if (G < 0 || G > (C.max || 180)) z.push("parte \"" + B + "\": ângulo de abertura " + g(G) + "° fora de 0 a " + (C.max || 180));
if (z.length) return { ok: false, parte: null, erros: z };
D.eixoPonto = E; D.eixoDir = F; D.anguloMax = G; D.angulo = G * H;
if (C.mov === "composto") {
var I = i(h(A.vetor) || [0, 0, 0]), J = e(A.curso, NaN);
if (!I) z.push("parte \"" + B + "\": o vetor do movimento é nulo");
if (!(J > 0)) z.push("parte \"" + B + "\": curso ausente ou ≤ 0");
if (z.length) return { ok: false, parte: null, erros: z };
D.curso = J; D.vetor = [g(I[0] * J), g(I[1] * J), g(I[2] * J)];
}
} else if (C.mov === "enrolar") {
var K = h(A.eixo), L = e(A.minimo, 0.03);
if (!K) z.push("parte \"" + B + "\": falta o ponto da caixa do rolo (eixo: a cota Y dele é onde as lâminas se recolhem)");
if (!(L > 0 && L < 1)) z.push("parte \"" + B + "\": fração enrolada (minimo) fora de 0 a 1");
if (z.length) return { ok: false, parte: null, erros: z };
D.eixoPonto = K; D.minimo = L;
} else if (C.mov === "franzir") {
var M = h(A.eixo), N = e(A.minimo, 0.25), O = e(A.engrossa, 1);
if (!M) z.push("parte \"" + B + "\": falta a ponta do trilho onde a folha se recolhe (eixo)");
if (!(N > 0 && N < 1)) z.push("parte \"" + B + "\": fração recolhida (minimo) fora de 0 a 1");
if (!(O > 0)) z.push("parte \"" + B + "\": engrossa ≤ 0");
if (z.length) return { ok: false, parte: null, erros: z };
D.eixoPonto = M; D.minimo = N; D.engrossa = O;
} else {
var P = i(h(A.vetor) || [0, 0, 0]), Q = e(A.curso, NaN);
if (!P) z.push("parte \"" + B + "\": o vetor do movimento é nulo");
if (!isFinite(Q)) z.push("parte \"" + B + "\": falta o curso");
else if (!(Q > 0)) z.push("parte \"" + B + "\": curso ≤ 0 (" + g(Q) + ")");
if (z.length) return { ok: false, parte: null, erros: z };
D.curso = Q; D.vetor = [g(P[0] * Q), g(P[1] * Q), g(P[2] * Q)];
}
if (A.janela != null) {
var R = e(A.janela[0], NaN), S = e(A.janela[1], NaN);
if (!(R >= 0 && S <= 1 && R < S)) return { ok: false, parte: null, erros: ["parte \"" + B + "\": janela de tempo inválida (0 ≤ início < fim ≤ 1)"] };
D.janela = [R, S];
}
return { ok: true, parte: D, erros: [] };
}
function k(y, z) {
var A = [];
f(y).forEach(function (B) {
if (!B) return;
if (B.movimento === "rotacao" || B.movimento === "composto") {
if (B.movimento === "composto" && !(B.curso > 0)) A.push("parte \"" + B.id + "\": curso ≤ 0");
var C = (c[B.tipo] && c[B.tipo].max) || 180;
if (B.anguloMax < 0 || B.anguloMax > C) A.push("parte \"" + B.id + "\": ângulo de abertura fora de 0 a " + C);
if (z && B.eixoPonto) {
var D = B.eixoPonto;
if (D[0] < z.x0 - d || D[0] > z.x1 + d || D[1] < z.y0 - d || D[1] > z.y1 + d || D[2] < z.z0 - d || D[2] > z.z1 + d)
A.push("parte \"" + B.id + "\": o eixo (" + D.map(g).join("; ") + ") está fora da caixa da peça");
}
} else if (B.movimento === "enrolar") {
if (!B.eixoPonto || !(B.minimo > 0 && B.minimo < 1)) A.push("parte \"" + B.id + "\": portão de enrolar sem a caixa do rolo ou com fração inválida");
} else if (B.movimento === "franzir") {
if (!B.eixoPonto || !(B.minimo > 0 && B.minimo < 1) || !(B.engrossa > 0)) A.push("parte \"" + B.id + "\": folha de cortina sem a ponta do trilho ou com fração inválida");
} else if (B.movimento === "translacao") {
if (!(B.curso > 0)) A.push("parte \"" + B.id + "\": curso ≤ 0");
} else A.push("parte \"" + B.id + "\": movimento desconhecido");
});
return { ok: !A.length, erros: A };
}
function l() { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; }
function m(y, z, A) {
var B = 1 - y * (1 - z), C = 1 - z * z;
return 1 + (A - 1) * Math.sqrt(Math.max(0, (1 - B * B) / C));
}
function n(y, z, A) {
var B = Math.max(0, Math.min(1, +z || 0)), C = l();
if (y && y.desenhadaAberta) B = 1 - B;
if (y && y.janela && !(A && A.sinc)) B = Math.max(0, Math.min(1, (B - y.janela[0]) / (y.janela[1] - y.janela[0])));
if (!y || B === 0) return C;
if (y.movimento === "enrolar") { var D = 1 - B * (1 - y.minimo); C[5] = D; C[13] = y.eixoPonto[1] * (1 - D); return C; }
if (y.movimento === "franzir") {
var E = 0.5 - Math.sin(Math.asin(1 - 2 * B) / 3), F = 1 - E * (1 - y.minimo), G = m(E, y.minimo, y.engrossa);
C[0] = F; C[10] = G; C[12] = y.eixoPonto[0] * (1 - F); C[14] = y.eixoPonto[2] * (1 - G); return C;
}
if (y.movimento === "translacao") { C[12] = y.vetor[0] * B; C[13] = y.vetor[1] * B; C[14] = y.vetor[2] * B; return C; }
if (y.movimento !== "rotacao" && y.movimento !== "composto") return C;
var H = y.eixoDir, I = y.eixoPonto, J = y.angulo * b * B, K = Math.cos(J), L = Math.sin(J), M = 1 - K, N = H[0], O = H[1], P = H[2];
var Q = K + N * N * M, R = N * O * M - P * L, S = N * P * M + O * L;
var T = O * N * M + P * L, U = K + O * O * M, V = O * P * M - N * L;
var W = P * N * M - O * L, X = P * O * M + N * L, Y = K + P * P * M;
C[0] = Q; C[1] = T; C[2] = W; C[4] = R; C[5] = U; C[6] = X; C[8] = S; C[9] = V; C[10] = Y;
C[12] = I[0] - (Q * I[0] + R * I[1] + S * I[2]);
C[13] = I[1] - (T * I[0] + U * I[1] + V * I[2]);
C[14] = I[2] - (W * I[0] + X * I[1] + Y * I[2]);
if (y.movimento === "composto") { C[12] += y.vetor[0] * B; C[13] += y.vetor[1] * B; C[14] += y.vetor[2] * B; }
return C;
}
function o(y, z) {
return [y[0] * z[0] + y[4] * z[1] + y[8] * z[2] + y[12], y[1] * z[0] + y[5] * z[1] + y[9] * z[2] + y[13], y[2] * z[0] + y[6] * z[1] + y[10] * z[2] + y[14]];
}
function p(y, z) {
var A = new Array(16), B, C, D;
for (B = 0; B < 4; B++) for (C = 0; C < 4; C++) { var E = 0; for (D = 0; D < 4; D++) E += y[D * 4 + B] * z[C * 4 + D]; A[C * 4 + B] = E; }
return A;
}
function q(y) {
var z = Math.cos(+y.rotY || 0), A = Math.sin(+y.rotY || 0);
return [z, 0, -A, 0, 0, 1, 0, 0, A, 0, z, 0, +y.x || 0, +y.y || 0, +y.z || 0, 1];
}
function r(y) {
var z = l(), A = y[0] * y[0] + y[1] * y[1] + y[2] * y[2], B = y[8] * y[8] + y[9] * y[9] + y[10] * y[10];
if (Math.abs(A - 1) > 1e-9 || Math.abs(B - 1) > 1e-9) {
var C = y[0], D = y[4], E = y[8], F = y[1], G = y[5], H = y[9], I = y[2], J = y[6], K = y[10], L = C * (G * K - H * J) - D * (F * K - H * I) + E * (F * J - G * I);
z[0] = (G * K - H * J) / L; z[4] = (E * J - D * K) / L; z[8] = (D * H - E * G) / L; z[1] = (H * I - F * K) / L; z[5] = (C * K - E * I) / L; z[9] = (E * F - C * H) / L; z[2] = (F * J - G * I) / L; z[6] = (D * I - C * J) / L; z[10] = (C * G - D * F) / L;
z[12] = -(z[0] * y[12] + z[4] * y[13] + z[8] * y[14]); z[13] = -(z[1] * y[12] + z[5] * y[13] + z[9] * y[14]); z[14] = -(z[2] * y[12] + z[6] * y[13] + z[10] * y[14]);
return z;
}
z[0] = y[0]; z[1] = y[4]; z[2] = y[8]; z[4] = y[1]; z[5] = y[5]; z[6] = y[9]; z[8] = y[2]; z[9] = y[6]; z[10] = y[10];
z[12] = -(z[0] * y[12] + z[4] * y[13] + z[8] * y[14]); z[13] = -(z[1] * y[12] + z[5] * y[13] + z[9] * y[14]); z[14] = -(z[2] * y[12] + z[6] * y[13] + z[10] * y[14]);
return z;
}
function s(y, z, A, B) {
var C = q(A);
return p(C, p(n(y, z, B), r(C)));
}
function t(y, z) {
if (!y) return undefined;
if (Object.prototype.hasOwnProperty.call(y, z)) return y[z];
var A = z.toLowerCase(), B = Object.keys(y);
for (var C = 0; C < B.length; C++) if (B[C].toLowerCase() === A) return y[B[C]];
return undefined;
}
function u(y) { return y === true || y === 1 || y === "1" || String(y).toLowerCase() === "sim" || String(y).toLowerCase() === "true"; }
function v(y, z) {
var A = t(z, "Aberto"); if (A === undefined) A = t(y, "Aberto");
if (u(A)) return 1;
var B = t(z, "Abertura"); if (B === undefined) B = t(y, "Abertura");
var C = e(B, 0); return Math.max(0, Math.min(1, C));
}
function w() {
return [
{ nome: "Aberto", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Abertura", descricao: "Posição para o 3D: aberto (todas as partes móveis). Não muda o quantitativo." },
{ nome: "Abertura", tipoDado: "numero", escopo: "instancia", valor: 0, grupo: "Abertura", descricao: "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado" }
];
}
var x = {
TIPOS: c, TOL_EIXO: d, normalizar: j, checar: k, pose: n, aplicar: o, mult: p,
matrizInstancia: q, inversaRigida: r, poseMundo: s, fracaoDe: v, parametrosEstado: w
};
a.PartesMoveis = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
