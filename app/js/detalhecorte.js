/*RA:949ae187b0dc26505bd56157c0673090:52cd177b16a3332e3af5a42e977747e1*/
(function (a) {
"use strict";
var b = [5, 10, 20, 25];
var c = { w: 0.180, h: 0.150 };
var d = 2.5;
var e = 1e-6;
function f(s) { return Array.isArray(s) ? s : []; }
function g(s, t) { s = Number(s); return isFinite(s) ? s : t; }
function h(s) { return Math.round(s * 1e4) / 1e4; }
function i(s) { return s == null ? "" : String(s); }
function j(s, t, u) { return s < t ? t : (s > u ? u : s); }
function k(s, t) {
if (a[s]) return a[s];
if (typeof require === "function") { try { return require(t); } catch (u) { return null; } }
return null;
}
function l(s, t) { var u = k("SvgPdf", "./svgpdf.js"); return u && u.largura ? u.largura(s, t) : i(s).length * t * 0.66; }
function m(s) { var t = parseFloat(i(s).split(/[x×]/)[0]); return (t > 0 ? t : 50) / 2000; }
function n(s, t, u) {
var v = 0, w = 1, x = t.x - s.x, y = t.z - s.z;
var z = [-x, x, -y, y], A = [s.x - u.x0, u.x1 - s.x, s.z - u.z0, u.z1 - s.z];
for (var B = 0; B < 4; B++) {
if (Math.abs(z[B]) < 1e-12) { if (A[B] < 0) return null; continue; }
var C = A[B] / z[B];
if (z[B] < 0) { if (C > w) return null; if (C > v) v = C; }
else { if (C < v) return null; if (C < w) w = C; }
}
function D(E) { return { x: s.x + x * E, y: s.y + (t.y - s.y) * E, z: s.z + y * E }; }
return { a: D(v), b: D(w), t0: v, t1: w };
}
function o(s, t) { return s.x >= t.x0 - e && s.x <= t.x1 + e && s.z >= t.z0 - e && s.z <= t.z1 + e; }
function p(s) { return { x0: Math.min(s.x0, s.x1), x1: Math.max(s.x0, s.x1), z0: Math.min(s.z0, s.z1), z1: Math.max(s.z0, s.z1) }; }
function q(s) { var t = s.centro || s; return { x: g(t.x, 0), y: g(t.y, 0), z: g(t.z, 0) }; }
var r = {
ESCALAS: b,
pecasNoRet: function (s, t) {
t = p(t);
var u = { trechos: [], pecas: [] };
f(s && s.trechos).forEach(function (v) {
if (!v || !v.p1 || !v.p2) return;
var w = n(v.p1, v.p2, t); if (!w) return;
var x = Math.abs(w.b.x - w.a.x), y = Math.abs(w.b.z - w.a.z), z = Math.abs(w.b.y - w.a.y);
if (x + y + z < 0.005) return;
u.trechos.push({ t: v, a: w.a, b: w.b, lx: x, lz: y, ly: z, vertical: !!v.vertical || (z > 3 * (x + y)) });
});
["conexoes", "pecas", "acessorios"].forEach(function (v) {
f(s && s[v]).forEach(function (w) {
if (!w || w.id == null) return;
if (w.peca === "terminal_ventilacao") return;
var x = q(w); if (!o(x, t)) return;
u.pecas.push({ o: w, grupo: v, p: x });
});
});
return u;
},
eixoDe: function (s, t) {
var u = 0, v = 0;
s.trechos.forEach(function (z) { u += z.lx; v += z.lz; });
var w = (t.x1 - t.x0) >= (t.z1 - t.z0) ? "x" : "z", x = w === "x" ? "z" : "x", y = { x: u > 0.05, z: v > 0.05 };
return !y[w] && y[x] ? x : w;
},
planoDe: function (s, t, u) {
var v = u === "x" ? "z" : "x";
var w = s.pecas.filter(function (A) { return /^(ralo|caixa_sifonada|caixa_seca)/.test(i(A.o.peca)); });
if (w.length) {
w.sort(function (A, B) { return (/sifonada/.test(B.o.peca) ? 1 : 0) - (/sifonada/.test(A.o.peca) ? 1 : 0) || m(B.o.dn) - m(A.o.dn); });
return w[0].p[v];
}
var x = s.trechos.filter(function (A) { return A.vertical; });
if (x.length) {
x.sort(function (A, B) { return g(B.t.dn, 0) - g(A.t.dn, 0) || B.ly - A.ly; });
return x[0].a[v];
}
var y = 0, z = 0;
s.trechos.forEach(function (A) { var B = A.lx + A.lz + A.ly; y += (A.a[v] + A.b[v]) / 2 * B; z += B; });
if (z > 0) return y / z;
return (t[v + "0"] + t[v + "1"]) / 2;
},
olharDe: function (s, t, u, v) {
var w = u === "x" ? "z" : "x", x = u === "x" ? "cima" : "esq", y = u === "x" ? "baixo" : "dir";
if (s === x || s === y) return s;
var z = 0, A = 0;
t.trechos.forEach(function (B) { var C = (B.a[w] + B.b[w]) / 2, D = B.lx + B.lz + B.ly; if (C < v - 0.02) z += D; else if (C > v + 0.02) A += D; });
t.pecas.forEach(function (B) { if (B.p[w] < v - 0.02) z += 0.1; else if (B.p[w] > v + 0.02) A += 0.1; });
return A > z + 1e-9 ? y : x;
},
linhaDe: function (s, t, u) {
var v = (s === "cima" || s === "baixo") ? "x" : "z";
if (v === "x") return s === "cima" ? { ax: t.x0, az: u, bx: t.x1, bz: u } : { ax: t.x1, az: u, bx: t.x0, bz: u };
return s === "dir" ? { ax: u, az: t.z0, bx: u, bz: t.z1 } : { ax: u, az: t.z1, bx: u, bz: t.z0 };
},
escalaDe: function (s, t, u) {
var v = parseInt(i(s).replace(/^1:/, ""), 10);
if (v > 0) return v;
for (var w = 0; w < b.length; w++) if (t / b[w] <= c.w + 1e-9 && u / b[w] <= c.h + 1e-9) return b[w];
return b[b.length - 1];
},
vistaDe: function (s) {
var t = s.bx - s.ax, u = s.bz - s.az, v = Math.sqrt(t * t + u * u) || 1, w = t / v, x = u / v;
var y = x, z = -w;
return {
L: v, ux: w, uz: x, nx: y, nz: z,
x: function (A) { return (A.x - s.ax) * w + (A.z - s.az) * x; },
y: function (A) { return -A.y; },
prof: function (A) { return (A.x - s.ax) * y + (A.z - s.az) * z; }
};
},
lajeSob: function (s, t, u) {
var v = (t.x0 + t.x1) / 2, w = (t.z0 + t.z1) / 2, x = null;
f(s && s.caixas).forEach(function (y) {
if (!y || y.tipo !== "laje" || (y.ifc && y.ifc !== "IFCSLAB")) return;
var z = g(y.comprimento, 0) / 2, A = g(y.espessura, 0) / 2, B = g(y.cy, 0) + g(y.altura, 0) / 2;
if (v < y.cx - z - e || v > y.cx + z + e || w < y.cz - A - e || w > y.cz + A + e) return;
if (isFinite(u) && (B > u + 0.35 || B < u - 0.8)) return;
if (!x || B > x.topo) {
var C = i((y.tipoPiso && y.tipoPiso.nome) || (y.tipoLaje && y.tipoLaje.nome) || y.nome);
x = { topo: B, id: y.id, contrapiso: /contrapiso/i.test(C) || y.papel === "contrapiso" };
}
});
return x;
},
paredesCortadas: function (s, t) {
var u = this.vistaDe(t), v = k("ParedeCamadas", "./paredecamadas.js"), w = [];
f(s && s.caixas).forEach(function (x) {
if (!x || x.tipo !== "parede" || x.arco) return;
var y = Math.cos(g(x.rotY, 0)), z = Math.sin(g(x.rotY, 0)), A = z, B = y, C = u.ux * A + u.uz * B;
if (Math.abs(C) < 0.7) return;
var D = v ? v.layout(x) : null, E = D && D.T > 0 ? D.T : g(x.espessura, 0); if (!(E > 0)) return;
var F = D ? D.sgn : 1;
function G(Q) { return (Q - ((t.ax - x.cx) * A + (t.az - x.cz) * B)) / C; }
var H = G(-E / 2), I = G(E / 2), J = Math.min(H, I), K = Math.max(H, I);
if (K < -0.001 || J > u.L + 0.001) return;
var L = (J + K) / 2, M = t.ax + u.ux * L - x.cx, N = t.az + u.uz * L - x.cz, O = M * y - N * z;
if (Math.abs(O) > g(x.comprimento, 0) / 2 + E) return;
var P = [];
f(D && D.camadas).forEach(function (Q) {
var R = G(Q.w0 * F), S = G(Q.w1 * F);
P.push({ x0: Math.min(R, S), x1: Math.max(R, S), face: Q.face, rotulo: Q.rotulo });
});
w.push({ id: x.id, x0: J, x1: K, y0: g(x.cy, 0) - g(x.altura, 0) / 2, y1: g(x.cy, 0) + g(x.altura, 0) / 2, camadas: P });
});
return w;
},
linhaDoRet: function (s, t, u) {
t = p(t);
var v = this.pecasNoRet(s, t);
var w = { "cima": "cima", "baixo": "baixo", "esq": "esq", "dir": "dir" }[u] || "auto";
var x = w === "cima" || w === "baixo" ? "x" : (w === "esq" || w === "dir" ? "z" : this.eixoDe(v, t));
var y = this.planoDe(v, t, x), z = x === "x" ? "z" : "x";
y = j(y, t[z + "0"] + 0.01, t[z + "1"] - 0.01);
var A = this.olharDe(w, v, x, y), B = A === "cima" || A === "esq";
return { dentro: v, eixo: x, plano: y, olhar: A, linha: this.linhaDe(A, t, y),
prof: B ? y - t[z + "0"] : t[z + "1"] - y, frente: B ? t[z + "1"] - y : y - t[z + "0"] };
},
faixaDe: function (s, t, u) {
var v = s.piso, w = s.teto, x = null;
u.trechos.forEach(function (B) { var C = Math.min(B.a.y, B.b.y) - m(B.t.dn); if (x === null || C < x) x = C; });
u.pecas.forEach(function (B) {
var C = B.p.y - m(B.o.dn);
if (B.o.corpo && isFinite(+B.o.corpo.base)) C = Math.min(C, +B.o.corpo.base);
if (x === null || C < x) x = C;
});
var y = (u.trechos.length || u.pecas.length) ? x - 0.10 : v - 0.30;
var z = v + 0.45, A = null;
u.pecas.forEach(function (B) { if (B.grupo === "conexoes") return; var C = B.p.y + m(B.o.dn); if (C <= w && (A === null || C > A)) A = C; });
if (A !== null && A + 0.15 > z) z = A + 0.15;
this.loucasNoRet(s.loucas, t).forEach(function (B) {
if (B.y0 < v + 1.10 && B.y1 > v) z = Math.max(z, Math.min(B.y1 + 0.05, v + 1.10));
});
z = Math.min(z, w);
if (y > v - 0.15) y = v - 0.15;
return { fundo: x, base: y, topo: z };
},
planejar: function (s) {
s = s || {};
if (!s.ret) return { ok: false, motivo: "Desenhe o retângulo na planta." };
var t = p(s.ret);
if (t.x1 - t.x0 < 0.1 || t.z1 - t.z0 < 0.1) return { ok: false, motivo: "Região pequena demais: marque dois cantos mais afastados." };
var u = this.linhaDoRet(s.R, t, s.olhar), v = u.dentro, w = u.eixo, x = u.olhar, y = u.linha, z = u.prof, A = u.frente;
y.inv = false; y.prof = h(Math.max(0.05, z));
var B = this.lajeSob(s.estado, t, Number(s.piso));
var C = B ? B.topo : g(s.piso, 0), D = g(s.teto, C + 3);
var E = this.vistaDe(y);
var F = this.faixaDe({ piso: C, teto: D, loucas: s.loucas }, t, v), G = F.fundo, H = F.base, I = F.topo;
var J = { x0: 0, y0: h(-I), x1: h(E.L), y1: h(-H) };
var K = this.escalaDe(s.escala, J.x1 - J.x0, J.y1 - J.y0);
var L = this.alvos({ estado: s.estado, linha: y, recorte: J, escala: K, dentro: v, piso: C, laje: B, fichaDe: s.fichaDe, acabamento: s.acabamento, ret: t, frente: A, prof: z, loucas: s.loucas });
var M = this.colunas(L.chamadas, J, K);
var N = null;
if (G !== null && v.trechos.length + v.pecas.length) {
var O = null;
v.trechos.forEach(function (R) { var S = Math.min(R.a.y, R.b.y) - m(R.t.dn); if (O === null || S < O) O = S; });
if (O === null) O = G;
if (C - O > 0.02) {
var P = K / 1000, Q = J.x1 + M.larguraDir + 8 * P;
N = { x: h(Q), yTopo: h(-C), yBase: h(-O), valor: h(C - O) };
}
}
return { ok: true, motivo: "", linha: y, frente: h(Math.max(0, A)), eixo: w, olhar: x, recorte: J, escala: K,
piso: h(C), base: h(H), topo: h(I), cotaH: N, chamadas: M.chamadas, pecas: L.pecas };
},
camaraIso: function (s, t, u) {
var v = (t.x0 + t.x1) / 2, w = (t.z0 + t.z1) / 2, x = { xn: 0, xp: 0, zn: 0, zp: 0 };
f(s && s.caixas).forEach(function (F) {
if (!F || F.tipo !== "parede" || F.arco) return;
var G = Math.abs(Math.cos(g(F.rotY, 0))) > 0.7, H = g(F.comprimento, 0) / 2, I = g(F.espessura, 0) / 2;
var J = Math.min(F.cx + (G ? H : I), t.x1) - Math.max(F.cx - (G ? H : I), t.x0);
var K = Math.min(F.cz + (G ? I : H), t.z1) - Math.max(F.cz - (G ? I : H), t.z0);
if (G && J > 0.05 && F.cz > t.z0 - 0.15 && F.cz < t.z1 + 0.15) x[F.cz < w ? "zn" : "zp"] += J;
if (!G && K > 0.05 && F.cx > t.x0 - 0.15 && F.cx < t.x1 + 0.15) x[F.cx < v ? "xn" : "xp"] += K;
});
var y = x.xp > x.xn ? -1 : 1, z = x.zp > x.zn ? -1 : 1;
if (u === "cima") z = 1; else if (u === "baixo") z = -1;
if (u === "esq") y = 1; else if (u === "dir") y = -1;
var A = Math.sqrt(3), B = [y / A, 1 / A, z / A], C = [B[2], 0, -B[0]], D = Math.sqrt(C[0] * C[0] + C[2] * C[2]);
C = [C[0] / D, 0, C[2] / D];
var E = [B[1] * C[2] - B[2] * C[1], B[2] * C[0] - B[0] * C[2], B[0] * C[1] - B[1] * C[0]];
return { sx: y, sz: z, V: B, R: C, U: E,
x: function (F) { return F.x * C[0] + F.y * C[1] + F.z * C[2]; },
y: function (F) { return -(F.x * E[0] + F.y * E[1] + F.z * E[2]); },
prof: function (F) { return -(F.x * B[0] + F.y * B[1] + F.z * B[2]); } };
},
paredesDoFundo: function (s, t, u) {
var v = (t.x0 + t.x1) / 2, w = (t.z0 + t.z1) / 2;
return f(s && s.caixas).filter(function (x) {
if (!x || x.tipo !== "parede" || x.arco) return false;
var y = Math.abs(Math.cos(g(x.rotY, 0))) > 0.7, z = g(x.comprimento, 0) / 2, A = g(x.espessura, 0) / 2;
var B = Math.min(x.cx + (y ? z : A), t.x1) - Math.max(x.cx - (y ? z : A), t.x0);
var C = Math.min(x.cz + (y ? A : z), t.z1) - Math.max(x.cz - (y ? A : z), t.z0);
if (y) return B > 0.05 && x.cz > t.z0 - 0.15 && x.cz < t.z1 + 0.15 && (x.cz - w) * u.sz < 0;
return C > 0.05 && x.cx > t.x0 - 0.15 && x.cx < t.x1 + 0.15 && (x.cx - v) * u.sx < 0;
});
},
planejarIso: function (s) {
var t = this.planejar(s); if (!t.ok) return t;
var u = p(s.ret), v = this.camaraIso(s.estado, u, s.olhar), w = this.paredesDoFundo(s.estado, u, v), x = t.piso;
var y = this.lajeSob(s.estado, u, Number(s.piso));
var z = [u.x0 - (v.sx > 0 ? 0.12 : 0), t.base, u.z0 - (v.sz > 0 ? 0.12 : 0)], A = [u.x1 + (v.sx < 0 ? 0.12 : 0), t.topo, u.z1 + (v.sz < 0 ? 0.12 : 0)];
var B = { x0: z[0], x1: A[0], z0: z[2], z1: A[2] }, C = this.naAltura(this.pecasNoRet(s.R, B), t.base, t.topo);
var D = [], E = [];
function F(R, S, T, U) { var V = { x: R, y: j(S, z[1], A[1]), z: T }, W = v.x(V), X = v.y(V); D.push(W - U, W + U); E.push(X - U, X + U); }
function G(R, S, T, U, V, W) { [R, S].forEach(function (X) { [T, U].forEach(function (Y) { [V, W].forEach(function (Z) { F(j(X, z[0], A[0]), Y, j(Z, z[2], A[2]), 0); }); }); }); }
G(z[0], A[0], z[1], x, z[2], A[2]);
w.forEach(function (R) {
var S = Math.abs(Math.cos(g(R.rotY, 0))) > 0.7, T = g(R.espessura, 0) / 2, U = g(R.comprimento, 0) / 2;
G(R.cx - (S ? U : T), R.cx + (S ? U : T), x, t.topo, R.cz - (S ? T : U), R.cz + (S ? T : U));
});
C.trechos.forEach(function (R) { F(R.a.x, R.a.y, R.a.z, 0.08); F(R.b.x, R.b.y, R.b.z, 0.08); });
C.pecas.forEach(function (R) { F(R.p.x, R.p.y, R.p.z, 0.1); });
this.loucasNoRet(s.loucas, B).forEach(function (R) { G(R.x0, R.x1, R.y0, R.y1, R.z0, R.z1); });
var H = { x0: h(Math.min.apply(null, D) - 0.02), y0: h(Math.min.apply(null, E) - 0.02), x1: h(Math.max.apply(null, D) + 0.02), y1: h(Math.max.apply(null, E) + 0.02) };
var I = this.escalaDe(s.escala, H.x1 - H.x0, H.y1 - H.y0);
var J = v.sx > 0 ? u.x1 : u.x0, K = v.sz > 0 ? u.z1 : u.z0, L = { x: (u.x0 + u.x1) / 2, z: (u.z0 + u.z1) / 2 };
var M = s.acabamento ? s.acabamento(L) : null;
function N(R, S, T) { var U = { x: R, y: S, z: T }; return [v.x(U), v.y(U)]; }
var O = { arquitetura: function (R) {
if (w.length) {
var S = w[0], T = Math.abs(Math.cos(g(S.rotY, 0))) > 0.7, U = g(S.espessura, 0) / 2, V = g(S.comprimento, 0) / 2;
var W = T ? Math.max(S.cx - V, u.x0) : Math.max(S.cz - V, u.z0), X = T ? Math.min(S.cx + V, u.x1) : Math.min(S.cz + V, u.z1);
var Y = [];
[0.85, 0.65, 0.45].forEach(function (_) {
[0.3, 0.6, 0.45, 0.15, 0.85, 0.06, 0.94].forEach(function ($) { var aa = W + (X - W) * $, ba = x + (t.topo - x) * _; Y.push(T ? N(aa, ba, S.cz + v.sz * U) : N(S.cx + v.sx * U, ba, aa)); });
});
R("edit:" + S.id, "PAREDE", Y);
}
var Z = [0.25, 0.4, 0.6, 0.75, 0.12, 0.88];
if (M && i(M.acabPiso)) R("piso", "PISO ACABADO", Z.map(function (_) { return N(u.x0 + (u.x1 - u.x0) * _, x, K - v.sz * (u.z1 - u.z0) * 0.12); }));
if (y) R("edit:" + y.id, y.contrapiso ? "CONTRAPISO" : "LAJE", Z.map(function (_) { return N(u.x0 + (u.x1 - u.x0) * _, x - 0.06, K); }));
} };
var P = this.alvos({ estado: s.estado, linha: t.linha, V: v, iso: O, recorte: H, escala: I, dentro: C, piso: x, laje: y, fichaDe: s.fichaDe, ret: B, topo: t.topo, base: t.base, loucas: s.loucas });
var Q = this.colunas(P.chamadas, H, I);
t.recorte = H; t.escala = I; t.chamadas = Q.chamadas; t.pecas = P.pecas; t.cotaH = null;
t.iso = { sx: v.sx, sz: v.sz, V: v.V, R: v.R, U: v.U, min: z.map(h), max: A.map(h), paredes: w.map(function (R) { return R.id; }) };
return t;
},
naAltura: function (s, t, u) {
var v = { trechos: [], pecas: s.pecas.filter(function (w) { return w.p.y >= t - e && w.p.y <= u + e; }) };
s.trechos.forEach(function (w) {
var x = w.a.y, y = w.b.y, z = Math.min(x, y), A = Math.max(x, y);
if (A < t || z > u) return;
function B(E, F) { var G = j(E.y, t, u); if (G === E.y) return E; var H = (G - E.y) / (F.y - E.y); return { x: E.x + (F.x - E.x) * H, y: G, z: E.z + (F.z - E.z) * H }; }
var C = B(w.a, w.b), D = B(w.b, w.a);
v.trechos.push({ t: w.t, a: C, b: D, lx: Math.abs(D.x - C.x), lz: Math.abs(D.z - C.z), ly: Math.abs(D.y - C.y), vertical: w.vertical });
});
return v;
},
mesmoRet: function (s, t) {
if (!s || !t) return false;
var u = p(s), v = p(t), w = Math.max(0, Math.min(u.x1, v.x1) - Math.max(u.x0, v.x0)) * Math.max(0, Math.min(u.z1, v.z1) - Math.max(u.z0, v.z0));
var x = (u.x1 - u.x0) * (u.z1 - u.z0) + (v.x1 - v.x0) * (v.z1 - v.z0) - w;
return x > 0 && w / x > 0.7;
},
loucasNoRet: function (s, t) {
return f(s).filter(function (u) { return u && Math.min(u.x1, t.x1) - Math.max(u.x0, t.x0) > 0.05 && Math.min(u.z1, t.z1) - Math.max(u.z0, t.z0) > 0.05; });
},
materialDe: function (s) {
if (!s) return "";
var t = { pvc_esgoto: "PVC N", pvc_serie_r: "PVC R", pvc_soldavel: "PVC SOLDÁVEL", pvc_descarga: "PVC DE DESCARGA", pvc_esgoto_enterrado: "PVC ENTERRADO", ppr: "PPR", cpvc: "CPVC", cobre: "COBRE" }[s];
if (t) return t;
var u = k("BimInst", "./biminst.js"), v = u && u.MATERIAIS ? u.MATERIAIS[s] : null;
return v ? i(v.nome).replace(/\s*\(.*$/, "").toUpperCase() : "";
},
nomeChamada: function (s, t, u, v) {
var w = i(s.dn).replace(/x/g, " × ") + (s.dn2 ? " × " + s.dn2 : ""), x = i(u), y = "";
if (s.dn && s.dn !== "-" && x.slice(-w.length) === w) {
x = x.slice(0, x.length - w.length).replace(/\s*DN\s*$/, "").replace(/\s+$/, "");
y = (t === "peca" && /×/.test(w) ? "" : "Ø") + w + "MM";
}
if (t === "tubo") x = v || "TUBO";
var z = t === "tubo" || t === "conexao" ? this.materialDe(s.material) : "";
return [x.toUpperCase(), z, y].filter(function (A) { return !!A; }).join(" ");
},
nomeDoTubo: function (s, t, u) {
var v = s.t, w = v.p1, x = v.p2, y = w.y >= x.y ? w : x, z = t.recorte;
if (s.vertical) {
var A = t.dentro.pecas.some(function (C) {
if (!/^(ralo|caixa_sifonada|caixa_seca)/.test(i(C.o.peca))) return false;
return Math.abs(C.p.x - y.x) < 0.2 && Math.abs(C.p.z - y.z) < 0.2 && C.p.y >= y.y - 0.1 && C.p.y - y.y < 0.45;
}) || f(t.loucas).some(function (C) {
return y.x > C.x0 - 0.1 && y.x < C.x1 + 0.1 && y.z > C.z0 - 0.1 && y.z < C.z1 + 0.1 && y.y > t.piso - 0.25 && y.y < t.piso + 0.1 && C.y0 < t.piso + 0.3;
});
if (A) return "PROLONGAMENTO";
}
var B = [w, x].some(function (C) {
if (t.ret && t.iso) return C.y > t.topo + 0.01 || C.y < t.base - 0.01 || !o(C, { x0: t.ret.x0 - 0.01, x1: t.ret.x1 + 0.01, z0: t.ret.z0 - 0.01, z1: t.ret.z1 + 0.01 });
var D = u.x(C), E = u.y(C); return D < z.x0 - 0.01 || D > z.x1 + 0.01 || E < z.y0 - 0.01 || E > z.y1 + 0.01;
});
return B && !t.semSaida ? "SAÍDA" : "TUBO";
},
silhuetas: function (s, t, u) {
var v = [];
s.trechos.forEach(function (w) {
var x = m(w.t.dn);
v.push({ id: w.t.id, tubo: true, r: x, ax: u.x(w.a), ay: u.y(w.a), ap: u.prof(w.a), bx: u.x(w.b), by: u.y(w.b), bp: u.prof(w.b) });
});
s.pecas.forEach(function (w) {
var x = { x: w.p.x, y: w.p.y, z: w.p.z }; if (w.o.corpo && isFinite(+w.o.corpo.base)) x.y = (w.p.y + +w.o.corpo.base) / 2;
var y = m(w.o.dn) * 1.3;
v.push({ id: w.o.id, r: y, x: u.x(x), y: u.y(x), prof: u.prof(x) });
var z = w.o.corpo, A = z && +z.diam > 0 ? +z.diam / 2000 : 0;
if (A && isFinite(+z.base) && w.p.y - +z.base > 0.02) {
var B = { x: w.p.x, y: w.p.y, z: w.p.z }, C = { x: w.p.x, y: +z.base, z: w.p.z }, D = u.x(B), E = Math.min(u.y(B), u.y(C)), F = Math.max(u.y(B), u.y(C));
v.push({ id: w.o.id, corpo: true, x0: D - A, x1: D + A, y0: E, y1: F, frente: Math.min(u.prof(B), u.prof(C)) - A });
}
});
f(t).forEach(function (w) {
if (w.vazado) return;
var x = [], y = [], z = [];
[w.y0, w.y1].forEach(function (A) {
[[w.x0, w.z0], [w.x0, w.z1], [w.x1, w.z0], [w.x1, w.z1]].forEach(function (B) { var C = { x: B[0], y: A, z: B[1] }; x.push(u.x(C)); y.push(u.y(C)); z.push(u.prof(C)); });
});
v.push({ id: w.id, louca: true, x0: Math.min.apply(null, x), x1: Math.max.apply(null, x), y0: Math.min.apply(null, y), y1: Math.max.apply(null, y), frente: Math.min.apply(null, z) });
});
return v;
},
coberto: function (s, t, u, v, w, x) {
for (var y = 0; y < s.length; y++) {
var z = s[y]; if (z.id === w) continue;
if (z.corpo) { if (t > z.x0 && t < z.x1 && u > z.y0 && u < z.y1 && z.frente < v - 0.004) return true; continue; }
if (z.louca) { if (!x && t > z.x0 && t < z.x1 && u > z.y0 && u < z.y1 && z.frente < v - 0.004) return true; continue; }
if (z.tubo) {
var A = z.bx - z.ax, B = z.by - z.ay, C = A * A + B * B, D = C > 1e-8 ? j(((t - z.ax) * A + (u - z.ay) * B) / C, 0, 1) : 0;
var E = z.ax + A * D - t, F = z.ay + B * D - u;
var G = C > 1e-8 ? z.ap + (z.bp - z.ap) * D : Math.min(z.ap, z.bp);
if (E * E + F * F < z.r * z.r && G - z.r < v - 0.004) return true;
continue;
}
if ((t - z.x) * (t - z.x) + (u - z.y) * (u - z.y) < z.r * z.r && z.prof - z.r < v - 0.004) return true;
}
return false;
},
escolherPonto: function (s, t, u, v, w, x) {
var y = null, z = -1, A = 0.001;
for (var B = 0; B < s.length; B++) {
var C = s[B];
if (C.x < w.x0 + A || C.x > w.x1 - A || C.y < w.y0 + A || C.y > w.y1 - A) continue;
if (this.coberto(t, C.x, C.y, C.frente, u, C.baixo)) continue;
var D = Infinity;
for (var E = 0; E < v.length; E++) D = Math.min(D, Math.sqrt((C.x - v[E][0]) * (C.x - v[E][0]) + (C.y - v[E][1]) * (C.y - v[E][1])));
if (D >= 3 * x) return [h(C.x), h(C.y)];
if (D > z) { z = D; y = [h(C.x), h(C.y)]; }
}
return y;
},
alvos: function (s) {
var t = this, u = s.V || this.vistaDe(s.linha), v = s.recorte, w = [], x = [], y = {}, z = [], A = [], B = (s.escala || 10) / 1000;
var C = this.silhuetas(s.dentro, s.loucas, u), D = {}, E = false;
function F(V, W, X) { if (t.escolherPonto(X, C, W, [], v, B)) D[V] = 1; }
function G(V) { if (s.iso) return true; var W = u.prof(V); return W >= -s.frente - e && W <= s.linha.prof + e; }
function H(V) { var W = u.x(V), X = u.y(V); return W >= v.x0 + e && W <= v.x1 - e && X >= v.y0 - e && X <= v.y1 + e && G(V); }
function I(V, W, X, Y) {
var Z = s.fichaDe ? s.fichaDe(V) : null;
if (!Z || !Z.titulo) return null;
return { nome: t.nomeChamada(W, X, Z.titulo, Y), sis: Z.sistema && Z.sistema.nome ? Z.sistema.nome.toUpperCase() : "" };
}
var J = [];
function K(V, W, X, Y, Z, _) {
F(W, Y, Z);
J.push({ t: V, uid: X, id: Y, amostras: Z, peso: _ });
}
s.dentro.pecas.forEach(function (V) {
var W = V.p, X = { x: W.x, y: W.y, z: W.z };
if (V.o.corpo && isFinite(+V.o.corpo.base)) X.y = (W.y + +V.o.corpo.base) / 2;
if (!H(X)) return;
var Y = V.grupo === "conexoes" ? "conexao" : (V.grupo === "pecas" ? "peca" : "acessorio");
var Z = "edit:" + V.o.id, _ = I(Z, V.o, Y); if (!_) return;
var $ = u.x(X), aa = u.y(X), ba = m(V.o.dn) * 1.3, ca = u.prof(X) - ba, da = [{ x: $, y: aa, frente: ca }];
[0.45, 0.8].forEach(function (ea) { for (var fa = 0; fa < 8; fa++) da.push({ x: $ + ba * ea * Math.cos(fa * Math.PI / 4), y: aa + ba * ea * Math.sin(fa * Math.PI / 4), frente: ca }); });
if (X.y < s.piso - 0.02) da.forEach(function (ea) { ea.baixo = true; });
K(_, V.o.sistema, Z, V.o.id, da, -u.prof(X));
});
s.dentro.trechos.forEach(function (V) {
var W = { x: (V.a.x + V.b.x) / 2, y: (V.a.y + V.b.y) / 2, z: (V.a.z + V.b.z) / 2 };
var X = Math.abs(u.x(V.b) - u.x(V.a)) + V.ly;
if (X < 0.06 || !G(W)) return;
var Y = "edit:" + V.t.id, Z = I(Y, V.t, "tubo", t.nomeDoTubo(V, s, u)); if (!Z) return;
var _ = m(V.t.dn), $ = u.x(V.a), aa = u.y(V.a), ba = u.x(V.b), ca = u.y(V.b), da = Math.sqrt((ba - $) * (ba - $) + (ca - aa) * (ca - aa)) || 1;
var ea = -(ca - aa) / da, fa = (ba - $) / da, ga = [];
[0.5, 0.35, 0.65, 0.22, 0.78, 0.1, 0.9].forEach(function (ha) {
var ia = u.prof(V.a) + (u.prof(V.b) - u.prof(V.a)) * ha;
[0, 0.5, -0.5].forEach(function (ja) { ga.push({ x: $ + (ba - $) * ha + ea * _ * ja, y: aa + (ca - aa) * ha + fa * _ * ja, frente: ia - _ }); });
});
if (W.y < s.piso - 0.02) ga.forEach(function (ha) { ha.baixo = true; });
K(Z, V.t.sistema, Y, V.t.id, ga, X);
});
var L = s.iso ? [] : this.paredesCortadas(s.estado, s.linha).filter(function (V) { return V.x1 > v.x0 + 0.01 && V.x0 < v.x1 - 0.01; });
function M(V, W, X) {
var Y = X.map(function (_) { return { x: _[0], y: _[1], frente: 1e9 }; }), Z = t.escolherPonto(Y, C, null, A, v, B) || [h(X[0][0]), h(X[0][1])];
A.push(Z); w.push({ uid: V, texto: W, ponto: Z });
}
function N(V, W, X, Y) { M(V, W, X.map(function (Z) { return [Z, Y]; })); }
if (s.iso) s.iso.arquitetura(M);
if (L.length) {
var O = L[0], P = Math.max(O.x0, v.x0), Q = Math.min(O.x1, v.x1);
var R = Math.max(v.y0, -O.y1), S = Math.min(v.y1, -s.piso);
if (S > R) N("edit:" + O.id, "PAREDE", [(P + Q) / 2, P + (Q - P) * 0.3, P + (Q - P) * 0.7], R + (S - R) * 0.45);
}
var T = null;
if (s.acabamento && !s.iso) T = s.acabamento({ x: (s.ret.x0 + s.ret.x1) / 2, z: (s.ret.z0 + s.ret.z1) / 2 });
function U(V) {
var W = [];
[0, 0.08, -0.08, 0.16, -0.16, 0.24, -0.24, 0.32].forEach(function (X) {
var Y = j(v.x0 + (v.x1 - v.x0) * (V + X), v.x0 + 0.02, v.x1 - 0.03);
if (!L.some(function (Z) { return Y > Z.x0 - 0.02 && Y < Z.x1 + 0.02; })) W.push(Y);
});
return W.length ? W : [v.x1 - 0.03];
}
if (T && i(T.acabPiso)) N("piso", "PISO ACABADO", U(0.22), -s.piso + 0.0015);
if (s.laje && !s.iso) N("edit:" + s.laje.id, s.laje.contrapiso ? "CONTRAPISO" : "LAJE", U(0.72), -s.piso + 0.07);
E = s.comSistema != null ? !!s.comSistema : Object.keys(D).length > 1;
J.forEach(function (V) {
if (s.omitir && s.omitir[V.t.nome + "|" + V.t.sis]) return;
var W = V.t.nome + (E && V.t.sis ? " - " + V.t.sis : "") + (s.sufixo ? s.sufixo(V.uid) : "");
if (!y[W]) { y[W] = []; z.push(W); }
y[W].push(V);
});
z.forEach(function (V) {
var W = y[V].sort(function (Z, _) { return _.peso - Z.peso; });
for (var X = 0; X < W.length; X++) {
var Y = t.escolherPonto(W[X].amostras, C, W[X].id, A, v, B);
if (!Y) continue;
A.push(Y); w.push({ uid: W[X].uid, texto: V, ponto: Y }); x.push(W[X].uid);
break;
}
});
return { chamadas: w, pecas: x };
},
quebrarTexto: function (s, t) {
if (i(s).indexOf("\n") >= 0) { var u = this, v = []; i(s).split("\n").forEach(function (G) { v = v.concat(u.quebrarTexto(G, t)); }); return v; }
var w = i(s), x = w.indexOf(" - "), y = x > 0 ? w.slice(x + 3) : "";
function z(G) { return G.replace(/ /g, "\u0001"); }
w = (x > 0 ? w.slice(0, x) : w).replace(/ × /g, z).replace(/PVC (N|R|SOLDÁVEL|DE DESCARGA|ENTERRADO)(?= |$)/, z);
var A = w.split(" ").concat(y ? [z("- " + y)] : []);
function B(G) {
var H = [], I = "";
A.forEach(function (J) {
if (I && (I + " " + J).length > G) { H.push(I); I = J.replace(/^-\u0001/, ""); }
else I = I ? I + " " + J : J;
});
return I ? H.concat([I]) : H;
}
function C(G) { return G.reduce(function (H, I) { return Math.max(H, I.length); }, 0); }
t = t || 22;
if (y && i(s).length > t && x <= t + 4) return [i(s).slice(0, x), y];
var D = B(t), E;
for (var F = t - 1; F > 3 && (E = B(F)).length === D.length; F--) if (C(E) < C(D)) D = E;
return D.map(function (G) { return G.replace(/\u0001/g, " "); });
},
caixaTexto: function (s, t) {
var u = t / 1000, v = d * u, w = i(s.texto).split("\n"), x = 0;
w.forEach(function (z) { x = Math.max(x, l(z, v)); });
var y = s.lado === "esq" ? s.x - x : s.x;
return { x0: y, x1: y + x, y0: s.y - v, y1: s.y + (w.length - 1) * v * 1.45 + v * 0.2 };
},
caminho: function (s, t) {
var u = t / 1000, v = d * u, w = this.caixaTexto(s, t), x = 2 * u;
var y = [s.lado === "esq" ? w.x1 + x : w.x0 - x, s.y - v * 0.35], z = s.ponto;
var A = s.cot === "d" ? [y[0] + (s.lado === "esq" ? 1 : -1) * 3 * u, y[1]] : [z[0], y[1]];
return [y, A, [z[0], z[1]]];
},
cruzam: function (s, t) {
function u(y, z, A) { var B = (z[0] - y[0]) * (A[1] - y[1]) - (z[1] - y[1]) * (A[0] - y[0]); return B > 1e-12 ? 1 : B < -1e-12 ? -1 : 0; }
function v(y, z, A, B) { return u(y, z, A) * u(y, z, B) < 0 && u(A, B, y) * u(A, B, z) < 0; }
for (var w = 0; w + 1 < s.length; w++) for (var x = 0; x + 1 < t.length; x++) if (v(s[w], s[w + 1], t[x], t[x + 1])) return true;
return false;
},
cortaCaixa: function (s, t) {
for (var u = 0; u + 1 < s.length; u++) {
for (var v = 0; v <= 40; v++) {
var w = s[u][0] + (s[u + 1][0] - s[u][0]) * v / 40, x = s[u][1] + (s[u + 1][1] - s[u][1]) * v / 40;
if (w > t.x0 + 1e-6 && w < t.x1 - 1e-6 && x > t.y0 + 1e-6 && x < t.y1 - 1e-6) return true;
}
}
return false;
},
sobrepoe: function (s, t, u) {
for (var v = 0; v + 1 < s.length; v++) for (var w = 0; w + 1 < t.length; w++) {
var x = s[v], y = s[v + 1], z = t[w], A = t[w + 1], B = y[0] - x[0], C = y[1] - x[1], D = Math.sqrt(B * B + C * C);
if (D < u) continue;
var E = B / D, F = C / D;
if (Math.abs((z[0] - x[0]) * F - (z[1] - x[1]) * E) > u || Math.abs((A[0] - x[0]) * F - (A[1] - x[1]) * E) > u) continue;
var G = (z[0] - x[0]) * E + (z[1] - x[1]) * F, H = (A[0] - x[0]) * E + (A[1] - x[1]) * F;
if (Math.min(D, Math.max(G, H)) - Math.max(0, Math.min(G, H)) > 2 * u) return true;
}
return false;
},
pertoDe: function (s, t, u) {
for (var v = 0; v + 1 < s.length; v++) {
var w = s[v], x = s[v + 1][0] - w[0], y = s[v + 1][1] - w[1], z = x * x + y * y;
var A = z > 0 ? j(((t[0] - w[0]) * x + (t[1] - w[1]) * y) / z, 0, 1) : 0;
var B = w[0] + x * A - t[0], C = w[1] + y * A - t[1];
if (Math.sqrt(B * B + C * C) < u) return true;
}
return false;
},
colunas: function (s, t, u, v) {
if (!s.length) return { chamadas: [], larguraEsq: 0, larguraDir: 0, custo: 0, contas: 0 };
var w = this, x = u / 1000, y = d * x, z = 1.6 * x, A = (t.x0 + t.x1) / 2, B = Math.max(1e-6, (t.x1 - t.x0) / 2), C = t.y1 + 8 * x;
function D(Ca) { var Da = 0; s.forEach(function (Ea) { Da += y * 1.45 * w.quebrarTexto(Ea.texto, Ca).length + z; }); return Da / 2; }
var E = 22; [28, 34].forEach(function (Ca) { if (D(E) > 0.9 * (t.y1 - t.y0)) E = Ca; });
var F = s.map(function (Ca) {
var Da = w.quebrarTexto(Ca.texto, E), Ea = 0;
Da.forEach(function (Fa) { Ea = Math.max(Ea, l(Fa, y)); });
return { c: { uid: Ca.uid, texto: Da.join("\n"), ponto: [Ca.ponto[0], Ca.ponto[1]], lado: Ca.ponto[0] < A ? "esq" : "dir", x: 0, y: 0, cot: "o" },
w: Ea, n: Da.length, alt: y * 1.45 * Da.length };
});
function G(Ca) {
var Da = Ca.c, Ea = Da.lado === "esq" ? 1 : -1;
Da.x = Ea > 0 ? t.x0 - 8 * x : t.x1 + 8 * x;
Ca.ax = Da.x + Ea * 2 * x; Ca.ay = Da.y - y * 0.35; Ca.px = Da.ponto[0]; Ca.py = Da.ponto[1]; Ca.bx = Da.cot === "d" ? Ca.ax + Ea * 3 * x : Ca.px;
Ca.x0 = Ea > 0 ? Da.x - Ca.w : Da.x; Ca.x1 = Ca.x0 + Ca.w; Ca.y0 = Da.y - y; Ca.y1 = Da.y + (Ca.n - 1) * y * 1.45 + y * 0.2;
Ca.cy0 = Math.min(Ca.y0, Ca.py); Ca.cy1 = Math.max(Ca.y1, Ca.py); Ca.cx0 = Math.min(Ca.x0, Ca.px); Ca.cx1 = Math.max(Ca.x1, Ca.px);
}
function H(Ca, Da, Ea, Fa, Ga, Ha) { var Ia = (Ea - Ca) * (Ha - Da) - (Fa - Da) * (Ga - Ca); return Ia > 1e-12 ? 1 : Ia < -1e-12 ? -1 : 0; }
function I(Ca, Da, Ea, Fa, Ga, Ha, Ia, Ja) {
if (Math.max(Ca, Ea) < Math.min(Ga, Ia) - x || Math.max(Ga, Ia) < Math.min(Ca, Ea) - x || Math.max(Da, Fa) < Math.min(Ha, Ja) - x || Math.max(Ha, Ja) < Math.min(Da, Fa) - x) return false;
if (H(Ca, Da, Ea, Fa, Ga, Ha) * H(Ca, Da, Ea, Fa, Ia, Ja) < 0 && H(Ga, Ha, Ia, Ja, Ca, Da) * H(Ga, Ha, Ia, Ja, Ea, Fa) < 0) return true;
var Ka = Ea - Ca, La = Fa - Da, Ma = Math.sqrt(Ka * Ka + La * La), Na = 0.5 * x; if (Ma < Na) return false;
Ka /= Ma; La /= Ma;
if (Math.abs((Ga - Ca) * La - (Ha - Da) * Ka) > Na || Math.abs((Ia - Ca) * La - (Ja - Da) * Ka) > Na) return false;
var Oa = (Ga - Ca) * Ka + (Ha - Da) * La, Pa = (Ia - Ca) * Ka + (Ja - Da) * La;
return Math.min(Ma, Math.max(Oa, Pa)) - Math.max(0, Math.min(Oa, Pa)) > 2 * Na;
}
function J(Ca, Da, Ea, Fa, Ga) {
var Ha = 0, Ia = 1, Ja = Ea - Ca, Ka = Fa - Da, La = [-Ja, Ja, -Ka, Ka], Ma = [Ca - Ga.x0, Ga.x1 - Ca, Da - Ga.y0, Ga.y1 - Da];
for (var Na = 0; Na < 4; Na++) {
if (Math.abs(La[Na]) < 1e-12) { if (Ma[Na] <= 0) return false; }
else { var Oa = Ma[Na] / La[Na]; if (La[Na] < 0) { if (Oa > Ia) return false; if (Oa > Ha) Ha = Oa; } else { if (Oa < Ha) return false; if (Oa < Ia) Ia = Oa; } }
}
return Ia - Ha > 1e-9;
}
function K(Ca, Da, Ea, Fa, Ga, Ha) {
var Ia = Ea - Ca, Ja = Fa - Da, Ka = Ia * Ia + Ja * Ja, La = Ka > 0 ? j(((Ga - Ca) * Ia + (Ha - Da) * Ja) / Ka, 0, 1) : 0, Ma = Ca + Ia * La - Ga, Na = Da + Ja * La - Ha;
return Ma * Ma + Na * Na < 1.96 * x * x;
}
function L(Ca, Da) {
if (Ca.cy1 < Da.cy0 - 2 * x || Da.cy1 < Ca.cy0 - 2 * x || Ca.cx1 < Da.cx0 - 2 * x || Da.cx1 < Ca.cx0 - 2 * x) return 0;
var Ea = 0;
if (I(Ca.ax, Ca.ay, Ca.bx, Ca.ay, Da.ax, Da.ay, Da.bx, Da.ay) || I(Ca.ax, Ca.ay, Ca.bx, Ca.ay, Da.bx, Da.ay, Da.px, Da.py) ||
I(Ca.bx, Ca.ay, Ca.px, Ca.py, Da.ax, Da.ay, Da.bx, Da.ay) || I(Ca.bx, Ca.ay, Ca.px, Ca.py, Da.bx, Da.ay, Da.px, Da.py)) Ea += 200;
if (J(Ca.ax, Ca.ay, Ca.bx, Ca.ay, Da) || J(Ca.bx, Ca.ay, Ca.px, Ca.py, Da) || J(Da.ax, Da.ay, Da.bx, Da.ay, Ca) || J(Da.bx, Da.ay, Da.px, Da.py, Ca)) Ea += 200;
if (Ca.x0 < Da.x1 && Ca.x1 > Da.x0 && Ca.y0 < Da.y1 && Ca.y1 > Da.y0) Ea += 1000;
if (K(Ca.ax, Ca.ay, Ca.bx, Ca.ay, Da.px, Da.py) || K(Ca.bx, Ca.ay, Ca.px, Ca.py, Da.px, Da.py)) Ea += 60;
if (K(Da.ax, Da.ay, Da.bx, Da.ay, Ca.px, Ca.py) || K(Da.bx, Da.ay, Da.px, Da.py, Ca.px, Ca.py)) Ea += 60;
return Ea;
}
function M(Ca, Da, Ea, Fa, Ga) {
var Ha = Ga.a[0], Ia = Ga.a[1], Ja = Ga.b[0], Ka = Ga.b[1], La = (Ga.r || 0) + 0.5 * x;
if (Math.max(Ca, Ea) < Math.min(Ha, Ja) - La || Math.max(Ha, Ja) < Math.min(Ca, Ea) - La || Math.max(Da, Fa) < Math.min(Ia, Ka) - La || Math.max(Ia, Ka) < Math.min(Da, Fa) - La) return false;
if (H(Ca, Da, Ea, Fa, Ha, Ia) * H(Ca, Da, Ea, Fa, Ja, Ka) < 0 && H(Ha, Ia, Ja, Ka, Ca, Da) * H(Ha, Ia, Ja, Ka, Ea, Fa) < 0) return true;
var Ma = Ea - Ca, Na = Fa - Da, Oa = Math.sqrt(Ma * Ma + Na * Na); if (Oa < La) return false;
Ma /= Oa; Na /= Oa;
if (Math.abs((Ha - Ca) * Na - (Ia - Da) * Ma) > La || Math.abs((Ja - Ca) * Na - (Ka - Da) * Ma) > La) return false;
var Pa = (Ha - Ca) * Ma + (Ia - Da) * Na, Qa = (Ja - Ca) * Ma + (Ka - Da) * Na;
return Math.min(Oa, Math.max(Pa, Qa)) - Math.max(0, Math.min(Pa, Qa)) > 2 * La;
}
function N(Ca) {
var Da = 0;
for (var Ea = 0; Ea < v.length; Ea++) if (M(Ca.ax, Ca.ay, Ca.bx, Ca.ay, v[Ea]) || M(Ca.bx, Ca.ay, Ca.px, Ca.py, v[Ea])) Da += 150;
return Da;
}
function O(Ca) { return Math.abs(Ca.ay - Ca.py) / x + (Ca.c.cot === "d" ? 40 : 0) + Math.max(0, Ca.c.lado === "esq" ? Ca.px - A : A - Ca.px) * 0.5 / x + (v ? N(Ca) : 0); }
function P(Ca) { var Da = O(Ca); for (var Ea = 0; Ea < F.length; Ea++) if (F[Ea] !== Ca) Da += L(Ca, F[Ea]); return Da; }
function Q() { var Ca = 0; for (var Da = 0; Da < F.length; Da++) { Ca += O(F[Da]); for (var Ea = Da + 1; Ea < F.length; Ea++) Ca += L(F[Da], F[Ea]); } return Ca; }
function R(Ca) {
var Da = [], Ea = 0, Fa = [], Ga, Ha = 0;
for (Ga = 0; Ga < Ca.length; Ga++) {
Fa.push(Ea); Da.push([Ca[Ga].c.ponto[1] + y * 0.35 - Ea, 1]); Ea += Ca[Ga].alt + z;
while (Da.length > 1 && Da[Da.length - 2][0] / Da[Da.length - 2][1] > Da[Da.length - 1][0] / Da[Da.length - 1][1]) { var Ia = Da.pop(); Da[Da.length - 1][0] += Ia[0]; Da[Da.length - 1][1] += Ia[1]; }
}
var Ja = C - (Ea - z), Ka = Math.min(t.y0 + y, Ja);
Da.forEach(function (La) { var Ma = j(La[0] / La[1], Ka, Ja); for (var Na = 0; Na < La[1]; Na++, Ha++) { Ca[Ha].c.y = Ma + Fa[Ha]; G(Ca[Ha]); } });
}
var S = { esq: [], dir: [] }, T = Math.ceil(F.length / 2) + 1;
F.forEach(function (Ca) { S[Ca.c.lado].push(Ca); });
["esq", "dir"].forEach(function (Ca) {
var Da = Ca === "esq" ? "dir" : "esq";
while (S[Ca].length > T) {
S[Ca].sort(function (Fa, Ga) { return Math.abs(Fa.c.ponto[0] - A) - Math.abs(Ga.c.ponto[0] - A); });
var Ea = S[Ca].shift(); Ea.c.lado = Da; S[Da].push(Ea);
}
});
["esq", "dir"].forEach(function (Ca) { S[Ca].sort(function (Da, Ea) { return Da.c.ponto[1] - Ea.c.ponto[1] || Da.c.ponto[0] - Ea.c.ponto[0]; }); R(S[Ca]); });
var U = F.length, V = [], W = [], X = [], Y = 20271, Z = 0, _, $;
function aa(Ca) { Y = (Y * 16807) % 2147483647; return Ca ? Y % Ca : Y / 2147483647; }
for (_ = 0; _ < U; _++) { F[_].i = _; X[_] = false; }
function ba() {
var Ca = 0;
for (_ = 0; _ < U; _++) { W[_] = O(F[_]); F[_].ladoV = F[_].c.lado; F[_].cotV = F[_].c.cot; for ($ = 0; $ < U; $++) { V[_ * U + $] = _ === $ ? 0 : L(F[_], F[$]); if ($ > _ && V[_ * U + $] >= 200) Ca++; } }
return Ca;
}
function ca() { return { esq: S.esq.slice(), dir: S.dir.slice(), cot: F.map(function (Ca) { return Ca.c.cot; }) }; }
function da(Ca) { ["esq", "dir"].forEach(function (Da) { S[Da] = Ca[Da].slice(); S[Da].forEach(function (Ea) { Ea.c.lado = Da; Ea.c.cot = Ca.cot[Ea.i]; }); R(S[Da]); }); }
function ea(Ca) {
var Da = [], Ea = [], Fa = [], Ga = 0, Ha, Ia, Ja, Ka;
Ca.forEach(function (La) { La.forEach(function (Ma) { Da.push([Ma, Ma.c.y, Ma.ladoV, Ma.cotV]); }); R(La); });
Da.forEach(function (La) { var Ma = La[0]; if (Math.abs(Ma.c.y - La[1]) > 1e-9 || Ma.c.lado !== La[2] || Ma.c.cot !== La[3]) { Ea.push(Ma); X[Ma.i] = true; } });
for (Ha = 0; Ha < Ea.length; Ha++) {
Ja = Ea[Ha]; Ka = O(Ja); Ga += Ka - W[Ja.i]; Fa.push(Ja.i, -1, Ka);
for (Ia = 0; Ia < U; Ia++) { if (Ia === Ja.i || (X[Ia] && Ia < Ja.i)) continue; Ka = L(Ja, F[Ia]); Ga += Ka - V[Ja.i * U + Ia]; Fa.push(Ja.i, Ia, Ka); }
}
Ea.forEach(function (La) { X[La.i] = false; }); Z++;
return { d: Ga, cand: Fa, mex: Ea };
}
function fa(Ca) {
for (var Da = 0; Da < Ca.cand.length; Da += 3) { var Ea = Ca.cand[Da], Fa = Ca.cand[Da + 1], Ga = Ca.cand[Da + 2]; if (Fa < 0) W[Ea] = Ga; else { V[Ea * U + Fa] = Ga; V[Fa * U + Ea] = Ga; } }
Ca.mex.forEach(function (Ha) { Ha.ladoV = Ha.c.lado; Ha.cotV = Ha.c.cot; });
}
function ga() { da(ka); if (!ba() && na > 1) return false; ia = ja; ma = 0; na++; return true; }
function ha(Ca, Da) { var Ea = 0; while (Ea < Ca.length && Ca[Ea].c.ponto[1] < Da.c.ponto[1]) Ea++; Ca.splice(j(Ea + aa(5) - 2, 0, Ca.length), 0, Da); }
ba();
var ia = Q(), ja = ia, ka = ca(), la = U < (v ? 1 : 3) ? 0 : Math.min(14000, Math.max(8000, 380 * U));
for (var ma = 0, na = 1; ma < la || (na < 4 && ga()); ma++) {
var oa = 90 * Math.pow(0.012, ma / la), pa = F[aa(U)], qa = pa.c.lado, ra = qa === "esq" ? "dir" : "esq", sa = S[qa], ta = sa.indexOf(pa), ua = aa(10), va = sa.slice(), wa = null, xa;
if (ua < 4) { xa = j(ta + (aa(2) ? 1 : -1) * (1 + aa(3)), 0, sa.length - 1); if (xa === ta) continue; va[ta] = sa[xa]; va[xa] = pa; }
else if (ua < 7) { xa = aa(sa.length); if (xa === ta) continue; va.splice(ta, 1); va.splice(xa, 0, pa); }
else if (ua < 8) pa.c.cot = pa.c.cot === "o" ? "d" : "o";
else {
var ya = ua === 9 && S[ra].length ? S[ra][aa(S[ra].length)] : null;
if (Math.abs(pa.c.ponto[0] - A) > 0.5 * B || (ya ? Math.abs(ya.c.ponto[0] - A) > 0.5 * B : S[ra].length >= T)) continue;
wa = S[ra].slice(); va.splice(ta, 1); if (ya) wa.splice(wa.indexOf(ya), 1);
ha(wa, pa); pa.c.lado = ra; if (ya) { ha(va, ya); ya.c.lado = qa; }
}
var za = ea(wa ? [va, wa] : [va]);
if (za.d <= 0 || aa() < Math.exp(-za.d / oa)) {
fa(za); S[qa] = va; if (wa) S[ra] = wa; ia += za.d;
if (ia < ja - 0.01) { ja = ia; ka = ca(); }
} else { pa.c.lado = pa.ladoV; pa.c.cot = pa.cotV; if (wa) S[ra].forEach(function (Ca) { Ca.c.lado = ra; }); R(sa); if (wa) R(S[ra]); }
}
da(ka);
var Aa = { esq: 0, dir: 0 };
["esq", "dir"].forEach(function (Ca) { S[Ca].forEach(function (Da) { Da.c.x = h(Da.c.x); Da.c.y = h(Da.c.y); Aa[Ca] = Math.max(Aa[Ca], Da.w + 8 * x); }); });
function Ba(Ca) { return Ca.c; }
return { chamadas: S.esq.map(Ba).concat(S.dir.map(Ba)), larguraEsq: Aa.esq, larguraDir: Aa.dir, custo: Math.round(ja), contas: Z };
},
elementos: function (s) {
var t = s.escala / 1000, u = s.recorte, v = { quebras: [], pontas: [], faixa: [], camadas: [], bordas: [] };
var w = 1e-5;
var x = {}, y = [];
["topo", "base", "esq", "dir"].forEach(function (F) { x[F] = { piso: [], resto: [] }; });
f(s.cortes).forEach(function (F) {
if (!F || !F.fechado) return;
var G = i(F.t || F.ifc), H = /WALL|SLAB|COLUMN|BEAM|ROOF/i.test(G), I = /PIPESEGMENT/i.test(G) && /\|inst:/.test(i(F.k));
if (!H && !I) return;
if (!F.semContorno) return;
for (var J = 0; J < F.pts.length; J++) {
var K = F.pts[J], L = F.pts[(J + 1) % F.pts.length], M = null, N, O;
if (Math.abs(K[1] - u.y0) < w && Math.abs(L[1] - u.y0) < w) { M = "topo"; N = Math.min(K[0], L[0]); O = Math.max(K[0], L[0]); }
else if (Math.abs(K[1] - u.y1) < w && Math.abs(L[1] - u.y1) < w) { M = "base"; N = Math.min(K[0], L[0]); O = Math.max(K[0], L[0]); }
else if (Math.abs(K[0] - u.x0) < w && Math.abs(L[0] - u.x0) < w) { M = "esq"; N = Math.min(K[1], L[1]); O = Math.max(K[1], L[1]); }
else if (Math.abs(K[0] - u.x1) < w && Math.abs(L[0] - u.x1) < w) { M = "dir"; N = Math.min(K[1], L[1]); O = Math.max(K[1], L[1]); }
if (!M || O - N < 1e-4) continue;
if (I) { y.push({ lado: M, e0: N, e1: O, key: F.k, u: F.u }); continue; }
x[M][/SLAB/i.test(G) ? "piso" : "resto"].push([N, O]);
}
});
["topo", "base", "esq", "dir"].forEach(function (F) {
["piso", "resto"].forEach(function (G) {
var H = x[F][G].slice().sort(function (J, K) { return J[0] - K[0]; }), I = [];
H.forEach(function (J) { var K = I[I.length - 1]; if (K && J[0] <= K[1] + 0.004) K[1] = Math.max(K[1], J[1]); else I.push([J[0], J[1]]); });
I.forEach(function (J) { v.bordas.push({ lado: F, a: J[0], b: J[1] }); v.quebras.push(r.quebraPontos(F, J[0], J[1], u, t)); });
});
});
var z = {};
y.sort(function (F, G) { return (G.e1 - G.e0) - (F.e1 - F.e0); });
y.forEach(function (F) {
var G = F.lado + "|" + F.u;
if (z[G]) return; z[G] = 1;
var H = F.e1 - F.e0; if (H > 0.35) return;
var I = (F.e0 + F.e1) / 2, J = F.lado === "topo" || F.lado === "base";
var K = J ? [I, F.lado === "topo" ? u.y0 : u.y1] : [F.lado === "esq" ? u.x0 : u.x1, I];
var L = F.lado === "topo" ? [0, -1] : F.lado === "base" ? [0, 1] : F.lado === "esq" ? [-1, 0] : [1, 0];
var M = (s.estilos || {})[F.key] || {}, N = s.corDe ? s.corDe(F.u) : null;
v.pontas.push({ q: K, fora: L, r: H / 2, cor: r.corCheia(N || M.corPreench || "#888888"), u: F.u });
});
var A = s.estado && s.linha ? this.paredesCortadas(s.estado, s.linha) : [];
var B = {};
f(s.cortes).forEach(function (F) {
if (!F || !F.fechado || !/WALL/i.test(i(F.t || F.ifc))) return;
var G = Infinity, H = -Infinity, I = Infinity, J = -Infinity;
F.pts.forEach(function (K) { G = Math.min(G, K[0]); H = Math.max(H, K[0]); I = Math.min(I, K[1]); J = Math.max(J, K[1]); });
A.forEach(function (K) {
var L = Math.max(G, K.x0), M = Math.min(H, K.x1);
if (M - L < 0.02) return;
var N = B[K.id] || (B[K.id] = { x0: L, x1: M, y0: I, y1: J, w: K });
N.y0 = Math.min(N.y0, I); N.y1 = Math.max(N.y1, J); N.x0 = Math.min(N.x0, L); N.x1 = Math.max(N.x1, M);
});
});
Object.keys(B).forEach(function (F) {
var G = B[F];
G.w.camadas.forEach(function (H) {
var I = Math.max(H.x0, G.x0), J = Math.min(H.x1, G.x1);
if (J - I < 0.003) return;
v.camadas.push({ x0: I, x1: J, y0: G.y0, y1: G.y1, nucleo: H.face === "nucleo" });
});
});
if (s.acabado) {
var C = -s.piso, D = 2.2 * t;
var E = [];
f(s.cortes).forEach(function (F) {
if (!F || !F.fechado || !/SLAB/i.test(i(F.t || F.ifc))) return;
var G = Infinity, H = -Infinity, I = Infinity;
F.pts.forEach(function (J) { G = Math.min(G, J[0]); H = Math.max(H, J[0]); I = Math.min(I, J[1]); });
if (Math.abs(I - C) < 0.01) E.push([G, H]);
});
E.sort(function (F, G) { return F[0] - G[0]; });
E.forEach(function (F) {
var G = [[F[0], F[1]]];
A.forEach(function (H) {
var I = [];
G.forEach(function (J) {
if (H.x1 <= J[0] || H.x0 >= J[1]) { I.push(J); return; }
if (H.x0 > J[0]) I.push([J[0], H.x0]);
if (H.x1 < J[1]) I.push([H.x1, J[1]]);
});
G = I;
});
G.forEach(function (H) { if (H[1] - H[0] > 0.01) v.faixa.push({ x0: H[0], x1: H[1], y0: C, y1: C + D }); });
});
}
return v;
},
quebraPontos: function (s, t, u, v, w) {
var x = s === "topo" || s === "base", y = s === "topo" ? v.y0 : s === "base" ? v.y1 : s === "esq" ? v.x0 : v.x1;
var z = 3 * w, A = t - z, B = u + z, C = (t + u) / 2;
var D = B - A, E = Math.min(2.0 * w, D * 0.18), F = Math.min(3.0 * w, D * 0.3);
var G = [[A, 0], [C - E, 0], [C - E * 0.35, -F], [C + E * 0.35, F], [C + E, 0], [B, 0]];
return G.map(function (H) { return x ? [H[0], y + H[1]] : [y + H[1], H[0]]; });
},
corCheia: function (s) {
var t = /^#?([0-9a-f]{6})$/i.exec(i(s)); if (!t) return "#888888";
var u = [parseInt(t[1].slice(0, 2), 16), parseInt(t[1].slice(2, 4), 16), parseInt(t[1].slice(4), 16)], v = Math.max(u[0], u[1], u[2], 1);
return "#" + u.map(function (w) { var x = Math.min(255, Math.round(w * 0.8 * 255 / v)).toString(16); return x.length < 2 ? "0" + x : x; }).join("");
},
pontaSVG: function (s) {
var t = s.fora, u = [-t[1], t[0]], v = s.r, w = v * 0.75;
function x(C, D) { return (s.q[0] + u[0] * C + t[0] * D).toFixed(5) + " " + (s.q[1] + u[1] * C + t[1] * D).toFixed(5); }
var y = "M" + x(-v, 0) + "C" + x(-v, w) + " " + x(0, w) + " " + x(0, 0) + "Z";
var z = "M" + x(0, 0) + "C" + x(0, -w) + " " + x(v, -w) + " " + x(v, 0) + "Z";
var A = "M" + x(0, 0) + "C" + x(0, w) + " " + x(v, w) + " " + x(v, 0) + "C" + x(v, -w) + " " + x(0, -w) + " " + x(0, 0) + "Z";
var B = "M" + x(-v, 0) + "C" + x(-v, w) + " " + x(0, w) + " " + x(0, 0) + "C" + x(0, -w) + " " + x(v, -w) + " " + x(v, 0);
return { lobo: y, recuo: z, boca: A, contorno: B };
}
};
a.DetalheCorte = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
