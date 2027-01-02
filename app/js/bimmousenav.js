/*RA:00c93b6eac4024d88fd5a11b1291eb87:9c37dc6c6a4f225ba72c73c6c2699b2d*/
(function (a) {
"use strict";
var b = {
limiar: 5,
folga: 7,
curso: 170,
curva: 1.5,
reto: 0.38,
tauAnda: 0.16, tauPara: 0.24, tauLento: 0.3,
lento: 0.22,
marchas: [0.25, 0.5, 1, 1.5, 2, 3, 4, 6], marchaPadrao: 2,
voltaDeg: 90,
virar: 1.15,
olhar: 0.0032,
chegada: 0.55,
circAng: 235 * Math.PI / 180, circJanela: 5, circPausa: 0.9, circMin: 22, circPasso: 5, circAspecto: 0.34
};
var c = [
{ id: "andar", botao: "direito", mao: "frente e trás", faz: "Anda para a frente e para trás", det: "Quanto mais longe a mão, mais rápido. Vai para onde a câmera olha; com o olhar quase reto, mantém a altura dos olhos." },
{ id: "virar", botao: "direito", mao: "para os lados", faz: "Vira para a esquerda ou a direita", det: "Junto com a frente, faz curva: dá para entrar na casa e dobrar o corredor sem soltar o botão." },
{ id: "subir", botao: "esquerdo", mao: "frente e trás", faz: "Sobe e desce", det: "Reto, como um elevador." },
{ id: "lado", botao: "esquerdo", mao: "para os lados", faz: "Desliza de lado", det: "Percorre a fachada sem virar a câmera." },
{ id: "predio", botao: "direito", mao: "em círculo", faz: "Rodeia o prédio", det: "Uma volta da mão dá um quarto de volta no prédio. O prédio gira para o lado em que a mão gira." },
{ id: "peca", botao: "esquerdo", mao: "em círculo", faz: "Rodeia uma peça", det: "Aperte em cima da peça e faça o círculo: o ponto em que apertou fica parado na tela e a câmera dá a volta nele. Vale também no chão; no céu, rodeia o prédio." },
{ id: "girar", botao: "os dois", mao: "qualquer lado", faz: "Gira e inclina em volta do ponto", det: "Para ver de cima ou de baixo, no ângulo exato." },
{ id: "marcha", botao: "qualquer um, segurado", mao: "roda para a frente ou para trás", faz: "Aumenta ou diminui a velocidade", det: "Cada dente troca uma marcha, sem parar o movimento. A marcha fica guardada." },
{ id: "lento", botao: "qualquer um, segurado", mao: "roda apertada", faz: "Câmera lenta", det: "Reduz suave enquanto a roda está apertada e volta suave quando solta." },
{ id: "zoom", botao: "nenhum", mao: "roda", faz: "Aproxima e afasta", det: "No ponto onde está o cursor." },
{ id: "ir", botao: "dois cliques", mao: "parada", faz: "Voa até a peça", det: "No vazio, enquadra o projeto inteiro." },
{ id: "olhar", botao: "direito ou esquerdo + Shift", mao: "qualquer lado", faz: "Olha em volta sem sair do lugar", det: "A única tecla: para ver o teto, o piso e os cantos do ambiente." }
];
function d(y) { y = +y; return isFinite(y) ? y : 0; }
function e(y, z, A) { return y < z ? z : (y > A ? A : y); }
function f(y, z, A) { var B = e((A - y) / (z - y), 0, 1); return B * B * (3 - 2 * B); }
function g(y, z, A) { return { x: y, y: z, z: A }; }
function h(y, z, A) { A = A == null ? 1 : A; return g(y.x + z.x * A, y.y + z.y * A, y.z + z.z * A); }
function i(y, z) { return g(y.x - z.x, y.y - z.y, y.z - z.z); }
function j(y) { return Math.sqrt(y.x * y.x + y.y * y.y + y.z * y.z); }
function k(y) { var z = j(y); return z > 1e-9 ? g(y.x / z, y.y / z, y.z / z) : g(0, 0, -1); }
function l(y) { return { p: g(y.p.x, y.p.y, y.p.z), a: g(y.a.x, y.a.y, y.a.z) }; }
function m(y, z, A) {
var B = Math.cos(A), C = Math.sin(A), D = (y.x * z.x + y.y * z.y + y.z * z.z) * (1 - B);
return g(y.x * B + (z.y * y.z - z.z * y.y) * C + z.x * D, y.y * B + (z.z * y.x - z.x * y.z) * C + z.y * D, y.z * B + (z.x * y.y - z.y * y.x) * C + z.z * D);
}
var n = g(0, 1, 0);
function o(y, z, A, B) { return { p: h(z, m(i(y.p, z), A, B)), a: h(z, m(i(y.a, z), A, B)) }; }
function p(y) { return k(i(y.a, y.p)); }
function q(y) { var z = p(y), A = Math.sqrt(z.x * z.x + z.z * z.z); return A > 1e-4 ? g(-z.z / A, 0, z.x / A) : g(1, 0, 0); }
function r(y, z, A) {
var B = e(p(y).y, -1, 1), C = Math.asin(B), D = e(C + A, -1.5, 1.5);
if (Math.abs(D - C) < 1e-7) return y;
return o(y, z, q(y), D - C);
}
function s(y) {
var z = p(y), A = Math.sqrt(z.x * z.x + z.z * z.z), B = f(12, 28, Math.abs(Math.asin(e(z.y, -1, 1))) * 180 / Math.PI);
if (A < 1e-4) return z;
return k(g(z.x / A * (1 - B) + z.x * B, z.y * B, z.z / A * (1 - B) + z.z * B));
}
function t(y, z, A) {
A = A || b; var B = Math.abs(y), C = Math.abs(z), D = Math.max(B, C);
if (B < C) B = Math.max(0, B - A.reto * D) / (1 - A.reto); else C = Math.max(0, C - A.reto * D) / (1 - A.reto);
function E(F) { var G = e((F - A.folga) / (A.curso - A.folga), 0, 1); return Math.pow(G, A.curva); }
return [E(B) * (y < 0 ? -1 : 1), E(C) * (z < 0 ? -1 : 1)];
}
function u(y, z, A) {
var B = Math.max(d(z), 4), C = e(B * 0.02, 0.35, 1.2), D = B * 0.45;
if (A === false) return e(B * 0.16, C, D);
return e(d(y) * b.chegada, C, D);
}
function v() { this.zera(); }
v.prototype.zera = function () { this.pts = []; this.dir = null; };
v.prototype.ponto = function (y, z, A) {
var B = this.pts, C = B[B.length - 1];
if (!C) { B.push({ x: y, y: z, t: A, v: 0 }); return null; }
var D = y - C.x, E = z - C.y; if (D * D + E * E < b.circPasso * b.circPasso) return null;
if (A - C.t > b.circPausa) { this.zera(); this.pts.push({ x: y, y: z, t: A, v: 0 }); return 0; }
var F = Math.atan2(E, D), G = 0;
if (this.dir != null) { G = F - this.dir; while (G > Math.PI) G -= 2 * Math.PI; while (G < -Math.PI) G += 2 * Math.PI; }
this.dir = F;
if (Math.abs(G) > 1.75) { this.pts = [{ x: y, y: z, t: A, v: 0 }]; return 0; }
B.push({ x: y, y: z, t: A, v: G });
while (B.length && A - B[0].t > b.circJanela) B.shift();
return G;
};
v.prototype.fechou = function () {
var y = this.pts, z = 0, A = 0, B, C = 1e9, D = -1e9, E = 1e9, F = -1e9;
for (B = y.length - 1; B >= 0; B--) {
C = Math.min(C, y[B].x); D = Math.max(D, y[B].x); E = Math.min(E, y[B].y); F = Math.max(F, y[B].y);
z += y[B].v; A += Math.abs(y[B].v);
if (Math.abs(z) >= b.circAng) {
var G = D - C, H = F - E;
return Math.min(G, H) >= b.circMin && Math.min(G, H) / Math.max(G, H) >= b.circAspecto && Math.abs(z) >= A * 0.8 ? { desde: y[B].t } : null;
}
}
return null;
};
function w(y) {
y = y || {};
var z = { auto: y.auto !== false, voltaDeg: d(y.voltaDeg) || b.voltaDeg, marcha: y.marcha == null ? b.marchaPadrao : e(Math.round(d(y.marcha)), 0, b.marchas.length - 1) };
var A = null;
var B = { f: 0, l: 0, s: 0, g: 0 };
var C = { x: 0, y: 0, ox: 0, oy: 0, c: 0 };
var D = null, E = 1, F = null, G = null, H = null;
function I(U, V) { if ((U & 3) === 3) return "girar"; if (!(U & 3)) return "solta"; return V ? "olhar" : ((U & 2) ? "andar" : "subir"); }
function J(U) { A.modo = U; A.zx = A.x; A.zy = A.y; A.circ.zera(); }
function K(U, V) {
H = null; G = null; C.x = C.y = C.ox = C.oy = C.c = 0;
B.f = B.l = B.s = B.g = 0; F = null;
A = { x: U.x, y: U.y, zx: U.x, zy: U.y, x0: U.x, y0: U.y, t0: U.t, mexeu: false, piv: V || {}, circ: new v(), hist: [], botoes: U.botoes };
A.modo = I(U.botoes, U.shift); A.lento = !!(U.botoes & 4); A.circ.ponto(U.x, U.y, U.t);
}
function L(U) {
if (!A) return;
var V = U.x - A.x, W = U.y - A.y; A.x = U.x; A.y = U.y; A.lento = !!(U.botoes & 4);
var X = A.modo, Y = I(U.botoes, U.shift);
if (U.botoes !== A.botoes || !!U.shift !== !!A.shift) {
A.botoes = U.botoes; A.shift = !!U.shift;
if (X === "girar" && Y !== "girar") { A.modo = "solta"; }
else if (Y === "girar") { J("girar"); A.mexeu = true; D = A.piv.peca || A.piv.predio; }
else if (X !== "solta" && X !== "circulo" && Y !== X) J(Y);
else if (X === "circulo" && Y === "solta") A.modo = "solta";
}
if (!A.mexeu) {
if (Math.abs(A.x - A.x0) + Math.abs(A.y - A.y0) <= b.limiar) return;
A.mexeu = true;
}
var Z = A.modo, _ = 2 * Math.PI / Math.max(d(U.altura) || 800, 200) * 0.8;
if (Z === "girar") { C.x -= V * _; C.y -= W * _; return; }
if (Z === "olhar") { C.ox -= V * b.olhar; C.oy -= W * b.olhar; return; }
if (Z === "solta") return;
var $ = A.circ.ponto(A.x, A.y, U.t);
if (Z === "circulo") { if ($) C.c += $ * (z.voltaDeg / 360) * b.marchas[z.marcha]; return; }
var aa = $ != null ? A.circ.fechou() : null;
if (aa) {
D = Z === "andar" ? (A.piv.predio || A.piv.peca) : (A.piv.peca || A.piv.predio);
if (D) { A.qual = D === A.piv.peca ? "peca" : "predio"; A.doEsq = Z !== "andar"; A.modo = "circulo"; B.f = B.l = B.s = B.g = 0; G = { desde: aa.desde }; return; }
}
var ba = A.x - A.zx, ca = A.y - A.zy;
if (Math.abs(ba) > b.curso) A.zx = A.x - b.curso * (ba < 0 ? -1 : 1);
if (Math.abs(ca) > b.curso) A.zy = A.y - b.curso * (ca < 0 ? -1 : 1);
}
function M() { var U = { clique: !!(A && !A.mexeu) }; A = null; return U; }
function N(U) { if (A) A.mexeu = true; z.marcha = e(z.marcha + (U > 0 ? 1 : -1), 0, b.marchas.length - 1); return b.marchas[z.marcha]; }
function O() { A = null; H = null; G = null; B.f = B.l = B.s = B.g = 0; C.x = C.y = C.ox = C.oy = C.c = 0; }
function P(U, V) {
var W = i(U.p, V), X = j(W), Y = Math.min(X, Math.max(2.2, X * 0.3)); if (X < 1e-6) return;
Q(U, { p: h(V, k(W), Y), a: V });
}
function Q(U, V) { O(); H = { q0: l(U), q1: l(V), e: 0, dur: 0.9 }; }
function R() {
return !!(A || H || G) || Math.abs(B.f) + Math.abs(B.l) + Math.abs(B.s) > 1e-3 || Math.abs(B.g) > 1e-4 ||
Math.abs(C.x) + Math.abs(C.y) + Math.abs(C.ox) + Math.abs(C.oy) + Math.abs(C.c) > 1e-5;
}
function S(U, V, W) {
W = W || {}; U = e(d(U), 0, 0.1);
if (!U || !R()) return null;
var X = l(V), Y = A && A.mexeu ? A.modo : "solta", Z = [0, 0], _;
if (H) {
H.e = Math.min(1, H.e + U / H.dur); _ = f(0, 1, H.e);
X.p = h(H.q0.p, i(H.q1.p, H.q0.p), _); X.a = h(H.q0.a, i(H.q1.a, H.q0.a), _);
if (H.e >= 1) H = null;
return X;
}
E += ((A && A.lento ? b.lento : 1) - E) * (1 - Math.exp(-U / b.tauLento));
if (Y === "andar" || Y === "subir") Z = t(A.x - A.zx, A.y - A.zy);
var $ = b.marchas[z.marcha], aa = { f: 0, l: 0, s: 0, g: 0 };
if (Z[0] || Z[1]) {
var ba = Y === "andar" ? (Z[1] > 0 ? h(g(0, 0, 0), s(X), -1) : s(X)) : p(X);
var ca = W.dist ? W.dist(ba, X) : null, da = d(W.tam) || 20; if (ca == null) ca = da;
F = F == null ? ca : F + (ca - F) * (1 - Math.exp(-U / (ca < F ? 0.12 : 0.7)));
var ea = u(F, da, z.auto) * $ * E;
if (Y === "andar") { aa.f = -Z[1] * ea; aa.g = -Z[0] * b.virar * Math.sqrt($) * E; }
else { aa.s = -Z[1] * ea * 0.7; aa.l = Z[0] * ea * 0.8; }
}
for (_ in aa) B[_] += (aa[_] - B[_]) * (1 - Math.exp(-U / (Math.abs(aa[_]) > Math.abs(B[_]) ? b.tauAnda : b.tauPara)));
if (B.g) X = o(X, X.p, n, B.g * U);
if (B.f || B.l || B.s) { var fa = h(h(h(g(0, 0, 0), s(X), B.f * U), q(X), B.l * U), n, B.s * U); X.p = h(X.p, fa); X.a = h(X.a, fa); }
if (G) {
if (G.desde != null) {
var ga = null, ha = (A && A.hist) || []; for (_ = 0; _ < ha.length; _++) if (ha[_].t <= G.desde || !ga) ga = ha[_];
if (ga) { var ia = p(ga.q), ja = p(X), ka = Math.atan2(ia.x, ia.z) - Math.atan2(ja.x, ja.z); while (ka > Math.PI) ka -= 2 * Math.PI; while (ka < -Math.PI) ka += 2 * Math.PI; G = { d: i(ga.q.p, X.p), g: ka }; } else G = null;
}
if (G) {
var la = 1 - Math.exp(-U / 0.13), ma = g(G.d.x * la, G.d.y * la, G.d.z * la), na = G.g * la;
X.p = h(X.p, ma); X.a = h(X.a, ma); X = o(X, X.p, n, na); G.d = i(G.d, ma); G.g -= na;
if (j(G.d) < 1e-3 && Math.abs(G.g) < 1e-4) G = null;
}
}
var oa = C.c * (1 - Math.exp(-U / 0.11)); C.c -= oa; oa *= E < 0.99 ? E : 1;
if (oa && D) { X = o(X, D, n, oa); if (G && G.d) G.d = m(G.d, n, oa); }
la = 1 - Math.exp(-U / 0.07);
if (C.x || C.y) { var pa = C.x * la, qa = C.y * la; C.x -= pa; C.y -= qa; if (D) { X = o(X, D, n, pa * E); X = r(X, D, qa * E); } }
if (C.ox || C.oy) { var ra = C.ox * la, sa = C.oy * la; C.ox -= ra; C.oy -= sa; X = o(X, X.p, n, ra * E); X = r(X, X.p, sa * E); }
if (A && A.modo !== "circulo") { A.hist.push({ t: d(W.t), q: l(X) }); while (A.hist.length && d(W.t) - A.hist[0].t > b.circJanela + 0.3) A.hist.shift(); }
return X;
}
function T() {
var U = null;
if (A && A.mexeu) {
if (A.modo === "circulo") U = A.qual; else if (A.modo === "girar" || A.modo === "olhar") U = A.modo;
else if (A.modo !== "solta") {
var V = t(A.x - A.zx, A.y - A.zy), W = Math.abs(V[1]) >= Math.abs(V[0]);
if (V[0] || V[1]) U = A.modo === "andar" ? (W ? (V[1] < 0 ? "frente" : "tras") : (V[0] < 0 ? "viraEsq" : "viraDir")) : (W ? (V[1] < 0 ? "sobe" : "desce") : (V[0] < 0 ? "ladoEsq" : "ladoDir"));
else U = "parado";
}
}
return { modo: A ? A.modo : null, mexeu: !!(A && A.mexeu), acao: U, zero: A ? [A.zx, A.zy] : null, mao: A ? [A.x, A.y] : null, marcha: b.marchas[z.marcha], marchaN: z.marcha, lento: !!(A && A.lento), auto: z.auto, pivo: D, rodando: !!(A && (A.modo === "circulo" || A.modo === "girar")), esquerdo: !!(A && A.modo === "circulo" && A.doEsq) };
}
return { apertar: K, mover: L, soltar: M, roda: N, parar: O, irAte: P, voar: Q, passo: S, ativo: R, estado: T, cfg: z };
}
var x = { P: b, GESTOS: c, criar: w, Circulo: v, alavanca: t, velocidade: u, frente: s, emTorno: o, inclinar: r, olhar: p };
a.BimMouseNav = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
