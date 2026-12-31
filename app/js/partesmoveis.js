/*RA:387d06276a0d602b37d54ca3e1bd55b9:609160954c0cef64942ec60fe75872d5*/
(function (a) {
"use strict";
var b = Math.PI / 180;
var c = {
giro: { mov: "rotacao", nome: "Porta de giro", dir: [0, 1, 0] },
pivotante: { mov: "rotacao", nome: "Porta pivotante", dir: [0, 1, 0] },
basculante: { mov: "rotacao", nome: "Folha basculante", dir: [1, 0, 0] },
correr: { mov: "translacao", nome: "Folha de correr", dir: null },
gaveta: { mov: "translacao", nome: "Gaveta", dir: null },
recolher: { mov: "composto", nome: "Folha que recolhe", dir: [0, 1, 0] },
enrolar: { mov: "enrolar", nome: "Portão de enrolar", dir: null }
};
var d = 0.03;
function e(x, y) { var z = +x; return isFinite(z) && x !== null && x !== "" && typeof x !== "boolean" ? z : y; }
function f(x) { return Array.isArray(x) ? x : []; }
function g(x) { return Math.round(x * 1e6) / 1e6; }
function h(x, y) {
if (!Array.isArray(x) || x.length !== 3) return y || null;
var z = [e(x[0], NaN), e(x[1], NaN), e(x[2], NaN)];
return (isFinite(z[0]) && isFinite(z[1]) && isFinite(z[2])) ? z : (y || null);
}
function i(x) {
var y = Math.sqrt(x[0] * x[0] + x[1] * x[1] + x[2] * x[2]);
return y > 1e-9 ? [x[0] / y, x[1] / y, x[2] / y] : null;
}
function j(x) {
var y = [], z = x || {}, A = String(z.id == null ? "" : z.id), B = c[z.tipo];
if (!A) y.push("parte móvel sem id");
if (!B) { y.push("parte \"" + A + "\": tipo \"" + String(z.tipo) + "\" desconhecido (" + Object.keys(c).join(", ") + ")"); return { ok: false, parte: null, erros: y }; }
var C = { id: A, nome: String(z.nome || B.nome), tipo: z.tipo, movimento: B.mov, solidos: f(z.solidos).map(String) };
if (z.grupo) C.grupo = String(z.grupo);
if (z.geoEstado) C.geoEstado = true;
if (B.mov === "rotacao" || B.mov === "composto") {
var D = h(z.eixo), E = i(h(z.dir, B.dir ? B.dir.slice() : null) || [0, 1, 0]);
var F = e(z.angulo, NaN), G = e(z.sentido, 1) < 0 ? -1 : 1;
if (!D) y.push("parte \"" + A + "\": falta o ponto do eixo");
if (!E) y.push("parte \"" + A + "\": a direção do eixo é nula");
if (!isFinite(F)) y.push("parte \"" + A + "\": falta o ângulo de abertura");
else if (F < 0 || F > 180) y.push("parte \"" + A + "\": ângulo de abertura " + g(F) + "° fora de 0 a 180");
if (y.length) return { ok: false, parte: null, erros: y };
C.eixoPonto = D; C.eixoDir = E; C.anguloMax = F; C.angulo = F * G;
if (B.mov === "composto") {
var H = i(h(z.vetor) || [0, 0, 0]), I = e(z.curso, NaN);
if (!H) y.push("parte \"" + A + "\": o vetor do movimento é nulo");
if (!(I > 0)) y.push("parte \"" + A + "\": curso ausente ou ≤ 0");
if (y.length) return { ok: false, parte: null, erros: y };
C.curso = I; C.vetor = [g(H[0] * I), g(H[1] * I), g(H[2] * I)];
}
} else if (B.mov === "enrolar") {
var J = h(z.eixo), K = e(z.minimo, 0.03);
if (!J) y.push("parte \"" + A + "\": falta o ponto da caixa do rolo (eixo: a cota Y dele é onde as lâminas se recolhem)");
if (!(K > 0 && K < 1)) y.push("parte \"" + A + "\": fração enrolada (minimo) fora de 0 a 1");
if (y.length) return { ok: false, parte: null, erros: y };
C.eixoPonto = J; C.minimo = K;
} else {
var L = i(h(z.vetor) || [0, 0, 0]), M = e(z.curso, NaN);
if (!L) y.push("parte \"" + A + "\": o vetor do movimento é nulo");
if (!isFinite(M)) y.push("parte \"" + A + "\": falta o curso");
else if (!(M > 0)) y.push("parte \"" + A + "\": curso ≤ 0 (" + g(M) + ")");
if (y.length) return { ok: false, parte: null, erros: y };
C.curso = M; C.vetor = [g(L[0] * M), g(L[1] * M), g(L[2] * M)];
}
if (z.janela != null) {
var N = e(z.janela[0], NaN), O = e(z.janela[1], NaN);
if (!(N >= 0 && O <= 1 && N < O)) return { ok: false, parte: null, erros: ["parte \"" + A + "\": janela de tempo inválida (0 ≤ início < fim ≤ 1)"] };
C.janela = [N, O];
}
return { ok: true, parte: C, erros: [] };
}
function k(x, y) {
var z = [];
f(x).forEach(function (A) {
if (!A) return;
if (A.movimento === "rotacao" || A.movimento === "composto") {
if (A.movimento === "composto" && !(A.curso > 0)) z.push("parte \"" + A.id + "\": curso ≤ 0");
if (A.anguloMax < 0 || A.anguloMax > 180) z.push("parte \"" + A.id + "\": ângulo de abertura fora de 0 a 180");
if (y && A.eixoPonto) {
var B = A.eixoPonto;
if (B[0] < y.x0 - d || B[0] > y.x1 + d || B[1] < y.y0 - d || B[1] > y.y1 + d || B[2] < y.z0 - d || B[2] > y.z1 + d)
z.push("parte \"" + A.id + "\": o eixo (" + B.map(g).join("; ") + ") está fora da caixa da peça");
}
} else if (A.movimento === "enrolar") {
if (!A.eixoPonto || !(A.minimo > 0 && A.minimo < 1)) z.push("parte \"" + A.id + "\": portão de enrolar sem a caixa do rolo ou com fração inválida");
} else if (A.movimento === "translacao") {
if (!(A.curso > 0)) z.push("parte \"" + A.id + "\": curso ≤ 0");
} else z.push("parte \"" + A.id + "\": movimento desconhecido");
});
return { ok: !z.length, erros: z };
}
function l() { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; }
function m(x, y, z) {
var A = Math.max(0, Math.min(1, +y || 0)), B = l();
if (x && x.janela && !(z && z.sinc)) A = Math.max(0, Math.min(1, (A - x.janela[0]) / (x.janela[1] - x.janela[0])));
if (!x || A === 0) return B;
if (x.movimento === "enrolar") { var C = 1 - A * (1 - x.minimo); B[5] = C; B[13] = x.eixoPonto[1] * (1 - C); return B; }
if (x.movimento === "translacao") { B[12] = x.vetor[0] * A; B[13] = x.vetor[1] * A; B[14] = x.vetor[2] * A; return B; }
if (x.movimento !== "rotacao" && x.movimento !== "composto") return B;
var D = x.eixoDir, E = x.eixoPonto, F = x.angulo * b * A, G = Math.cos(F), H = Math.sin(F), I = 1 - G, J = D[0], K = D[1], L = D[2];
var M = G + J * J * I, N = J * K * I - L * H, O = J * L * I + K * H;
var P = K * J * I + L * H, Q = G + K * K * I, R = K * L * I - J * H;
var S = L * J * I - K * H, T = L * K * I + J * H, U = G + L * L * I;
B[0] = M; B[1] = P; B[2] = S; B[4] = N; B[5] = Q; B[6] = T; B[8] = O; B[9] = R; B[10] = U;
B[12] = E[0] - (M * E[0] + N * E[1] + O * E[2]);
B[13] = E[1] - (P * E[0] + Q * E[1] + R * E[2]);
B[14] = E[2] - (S * E[0] + T * E[1] + U * E[2]);
if (x.movimento === "composto") { B[12] += x.vetor[0] * A; B[13] += x.vetor[1] * A; B[14] += x.vetor[2] * A; }
return B;
}
function n(x, y) {
return [x[0] * y[0] + x[4] * y[1] + x[8] * y[2] + x[12], x[1] * y[0] + x[5] * y[1] + x[9] * y[2] + x[13], x[2] * y[0] + x[6] * y[1] + x[10] * y[2] + x[14]];
}
function o(x, y) {
var z = new Array(16), A, B, C;
for (A = 0; A < 4; A++) for (B = 0; B < 4; B++) { var D = 0; for (C = 0; C < 4; C++) D += x[C * 4 + A] * y[B * 4 + C]; z[B * 4 + A] = D; }
return z;
}
function p(x) {
var y = Math.cos(+x.rotY || 0), z = Math.sin(+x.rotY || 0);
return [y, 0, -z, 0, 0, 1, 0, 0, z, 0, y, 0, +x.x || 0, +x.y || 0, +x.z || 0, 1];
}
function q(x) {
var y = l();
y[0] = x[0]; y[1] = x[4]; y[2] = x[8]; y[4] = x[1]; y[5] = x[5]; y[6] = x[9]; y[8] = x[2]; y[9] = x[6]; y[10] = x[10];
y[12] = -(y[0] * x[12] + y[4] * x[13] + y[8] * x[14]); y[13] = -(y[1] * x[12] + y[5] * x[13] + y[9] * x[14]); y[14] = -(y[2] * x[12] + y[6] * x[13] + y[10] * x[14]);
return y;
}
function r(x, y, z, A) {
var B = p(z);
return o(B, o(m(x, y, A), q(B)));
}
function s(x, y) {
if (!x) return undefined;
if (Object.prototype.hasOwnProperty.call(x, y)) return x[y];
var z = y.toLowerCase(), A = Object.keys(x);
for (var B = 0; B < A.length; B++) if (A[B].toLowerCase() === z) return x[A[B]];
return undefined;
}
function t(x) { return x === true || x === 1 || x === "1" || String(x).toLowerCase() === "sim" || String(x).toLowerCase() === "true"; }
function u(x, y) {
var z = s(y, "Aberto"); if (z === undefined) z = s(x, "Aberto");
if (t(z)) return 1;
var A = s(y, "Abertura"); if (A === undefined) A = s(x, "Abertura");
var B = e(A, 0); return Math.max(0, Math.min(1, B));
}
function v() {
return [
{ nome: "Aberto", tipoDado: "simnao", escopo: "instancia", valor: false, grupo: "Abertura", descricao: "Posição para o 3D: aberto (todas as partes móveis). Não muda o quantitativo." },
{ nome: "Abertura", tipoDado: "numero", escopo: "instancia", valor: 0, grupo: "Abertura", descricao: "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado" }
];
}
var w = {
TIPOS: c, TOL_EIXO: d, normalizar: j, checar: k, pose: m, aplicar: n, mult: o,
matrizInstancia: p, inversaRigida: q, poseMundo: r, fracaoDe: u, parametrosEstado: v
};
a.PartesMoveis = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
