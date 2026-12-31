/*RA:275266564648f7ca04c4dbc5369fb144:a2ffdaf7178049fe6e7b2879d501ea73*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
function c() { return b("InfContEmpuxo", "./infcontempuxo.js"); }
function d() { return b("InfContEstab", "./infcontestab.js"); }
function e(r) { return Array.isArray(r) ? r : []; }
function f(r) { return typeof r === "number" && isFinite(r); }
function g(r, s) { if (r == null || r === "") return s; var t = Number(String(r).replace(",", ".")); return isFinite(t) ? t : s; }
function h(r) { return r * Math.PI / 180; }
var i = 9.81;
var j = { gravidade: "Muro de gravidade (concreto ciclópico ou alvenaria de pedra)", flexao: "Muro de flexão (L ou T)", gabiao: "Muro de gabião" };
function k(r) {
var s = 0, t = 0, u = 0, v, w = r.length; for (v = 0; v < w; v++) { var x = r[v], y = r[(v + 1) % w], z = x[0] * y[1] - y[0] * x[1]; s += z; t += (x[0] + y[0]) * z; u += (x[1] + y[1]) * z; }
s /= 2; if (Math.abs(s) < 1e-12) return { a: 0, x: 0, y: 0 }; return { a: Math.abs(s), x: t / (6 * s), y: u / (6 * s) };
}
function l(r) { var s = 0, t; for (t = 0; t < r.length; t++) { var u = r[t], v = r[(t + 1) % r.length]; s += Math.sqrt((v[0] - u[0]) * (v[0] - u[0]) + (v[1] - u[1]) * (v[1] - u[1])); } return s; }
function m(r, s) {
r = r || {}; var t = r.tipo, u = [], v, w, x = [], y = [], z, A = null, B = Math.tan(h(s || 0));
if (t === "gravidade") {
v = g(r.H, NaN); w = g(r.B, NaN); var C = g(r.tc, NaN), D = g(r.ar, 0);
if (!f(v) || v <= 0) u.push("pendente: altura H do muro."); if (!f(w) || w <= 0) u.push("pendente: largura B da base."); if (!f(C) || C <= 0) u.push("pendente: largura do topo."); if (u.length) return { ok: false, pendencias: u };
var E = w - D - C; if (E < -1e-9 || D < 0) return { ok: false, pendencias: ["Geometria impossível: B − recuo do tardoz − largura do topo < 0."] };
x.push({ poly: [[0, 0], [w, 0], [w - D, v], [E, v]], gamma: g(r.gamma, null), tipo: "muro" }); y = [[0, 0], [E, v], [w - D, v]]; z = w - D;
A = { x0: w, y0: 0, x1: w - D, y1: v };
if (D > 1e-9) x.push({ poly: [[w, 0], [w, v], [w - D, v]], gamma: "aterro", tipo: "solo" });
} else if (t === "flexao") {
v = g(r.H, NaN); w = g(r.B, NaN); var F = g(r.bp, 0), G = g(r.tb, NaN), H = g(r.ts, NaN), I = g(r.tsb, NaN);
if (!f(v) || v <= 0) u.push("pendente: altura total H."); if (!f(w) || w <= 0) u.push("pendente: largura da base B."); if (!f(G) || G <= 0) u.push("pendente: espessura da sapata."); if (!f(H) || H <= 0) u.push("pendente: espessura do fuste no topo."); if (!f(I) || I < H) u.push("pendente: espessura do fuste na base (≥ a do topo)."); if (u.length) return { ok: false, pendencias: u };
var J = F + I; if (J > w + 1e-9 || G >= v) return { ok: false, pendencias: ["Geometria impossível: o fuste não cabe na base, ou a sapata é mais alta que o muro."] };
x.push({ poly: [[0, 0], [w, 0], [w, G], [0, G]], gamma: g(r.gamma, null), tipo: "muro" });
x.push({ poly: [[F, G], [J, G], [J, v], [J - H, v]], gamma: g(r.gamma, null), tipo: "muro" });
if (w - J > 1e-9) x.push({ poly: [[J, G], [w, G], [w, v], [J, v]], gamma: "aterro", tipo: "solo" });
y = [[0, 0], [0, G], [F, G], [J - H, v], [J, v]]; z = J;
} else if (t === "gabiao") {
var K = e(r.degraus).map(function (Z) { return { w: g(Z && Z.w, NaN), h: g(Z && Z.h, NaN) }; }).filter(function (Z) { return f(Z.w) && Z.w > 0 && f(Z.h) && Z.h > 0; });
if (!K.length) return { ok: false, pendencias: ["pendente: degraus do gabião (largura e altura de cada camada, de baixo para cima)."] };
w = Math.max.apply(null, K.map(function (Z) { return Z.w; })); var L = 0, M = r.alinhar === "frente" ? "frente" : "tardoz"; v = 0; K.forEach(function (Z) { v += Z.h; });
K.forEach(function (Z, _) {
var $ = M === "frente" ? 0 : w - Z.w, aa = $ + Z.w; x.push({ poly: [[$, L], [aa, L], [aa, L + Z.h], [$, L + Z.h]], gamma: g(r.gamma, null), tipo: "muro" });
if (aa < w - 1e-9) x.push({ poly: [[aa, L], [w, L], [w, L + Z.h], [aa, L + Z.h]], gamma: "aterro", tipo: "solo" });
L += Z.h;
});
if (M === "tardoz") { y = [[w - K[0].w, 0]]; var N = 0; K.forEach(function (Z) { y.push([w - Z.w, N + Z.h]); if (K.indexOf(Z) + 1 < K.length) y.push([w - K[K.indexOf(Z) + 1].w, N + Z.h]); N += Z.h; }); y.push([w, v]); z = w; }
else { y = [[0, 0]]; var O = 0; K.forEach(function (Z, _) { y.push([0, O + Z.h]); O += Z.h; }); z = K[K.length - 1].w; y.push([z, v]); }
} else return { ok: false, pendencias: ["pendente: tipo do muro (gravidade, flexão ou gabião)."] };
if (w - z > 1e-9) x.push({ poly: [[z, v], [w, v], [w, v + (w - z) * B]], gamma: "aterro", tipo: "solo", cunha: true });
var P = v + Math.max(0, w - z) * B, Q = 0, R = 0, S = 0;
x.forEach(function (Z) { if (Z.tipo === "muro") { var _ = k(Z.poly); Q += _.a; } });
var T = 0, U = y; for (var V = 0; V + 1 < U.length; V++) { var W = U[V], X = U[V + 1]; T += Math.sqrt((X[0] - W[0]) * (X[0] - W[0]) + (X[1] - W[1]) * (X[1] - W[1])); }
var Y = A ? Math.sqrt((A.x1 - A.x0) * (A.x1 - A.x0) + (A.y1 - A.y0) * (A.y1 - A.y0)) : v; T += Y;
return { ok: true, pendencias: [], partes: x, contorno: y, B: w, H: v, Hv: P, xbt: z, back: A, area: Q, forma: T, tipo: t };
}
function n(r, s) {
var t = c(), u = [], v = [], w = m(r, s && s.beta); if (!w.ok) return { ok: false, pendencias: w.pendencias, avisos: v };
s = s || {}; var x = g(r.gamma, null), y = g(s.cotaBase, NaN), z = g(r.D, 0), A = g(s.beta, 0), B = g(s.q, 0);
if (x == null) u.push("pendente: peso específico do material do muro (kN/m³)."); if (!f(y)) u.push("pendente: cota da base do muro.");
var C = g(r.deltaBase, NaN); if (!f(C)) u.push("pendente: ângulo de atrito entre a base do muro e o solo (δ base)."); if (!e(s.camadas).length) u.push("pendente: camadas do retroaterro (γ, c', φ').");
if (u.length) return { ok: false, pendencias: u, avisos: v, geometria: w };
if (r.tipo === "gabiao" && x != null && x > 24 + 1e-9) v.push("γ do gabião = " + x + " kN/m³ parece ser o γ da PEDRA: o γ do gabião é γ_pedra·(1 − n), com n a porosidade (típico 16 a 19 kN/m³ para pedra de 26 a 27 e n ≈ 30 a 40 %). Confira.");
var D = r.teoria === "coulomb" && r.tipo === "gravidade" ? "coulomb" : "rankine"; if (r.teoria === "coulomb" && r.tipo !== "gravidade") v.push("Coulomb só no muro de gravidade: usado Rankine no plano do calcanhar.");
var E = d(), F = null; (function () { var va = { camadas: e(s.camadas).map(function (wa) { return { topo: wa.topo == null ? Infinity : g(wa.topo, Infinity), gamma: g(wa.gamma, null) }; }) }; va.camadas.sort(function (wa, xa) { return xa.topo - wa.topo; }); F = function (wa) { for (var xa = va.camadas.length - 1; xa >= 0; xa--) if (wa <= va.camadas[xa].topo + 1e-12) return va.camadas[xa].gamma; return va.camadas[0].gamma; }; })();
var G = w.partes.map(function (va) { var wa = va.gamma === "aterro" ? F(y + (H(va.poly).y)) : va.gamma; return { poly: va.poly, gamma: wa, tipo: va.tipo, cunha: va.cunha }; });
function H(va) { return k(va); }
if (G.some(function (va) { return va.gamma == null; })) { u.push("pendente: γ do retroaterro."); return { ok: false, pendencias: u, avisos: v, geometria: w }; }
var I = y + w.Hv, J = g(s.nivelAgua, null), K;
if (D === "coulomb") {
var L = Math.atan2(w.H, Math.max(0, w.B - w.xbt)) * 180 / Math.PI; if (!(w.B - w.xbt > 1e-9)) L = 90;
K = t.calcular({ teoria: "coulomb", modo: "ativo", cotaTopo: y + w.H, cotaBase: y, camadas: s.camadas, nivelAgua: J, q: B, beta: A, alfa: L, delta: g(r.delta, NaN), desprezarCoesao: r.desprezarCoesao === true });
} else K = t.calcular({ teoria: "rankine", modo: "ativo", cotaTopo: I, cotaBase: y, camadas: s.camadas, nivelAgua: J, q: B, beta: A, desprezarCoesao: r.desprezarCoesao === true });
if (!K.ok) return { ok: false, pendencias: K.pendencias, avisos: v.concat(K.avisos), geometria: w };
v = v.concat(K.avisos);
var M = 0, N = 0, O = [], P;
G.forEach(function (va) { var wa = k(va.poly); if (va.cunha && D === "coulomb") return; if (va.tipo === "solo" && D === "coulomb") return; var xa = wa.a * va.gamma; O.push({ tipo: va.tipo, W: xa, x: wa.x, y: wa.y }); M += xa; N += xa * wa.x; });
var Q = w.B;
var R = K.Eh, S = K.Ev, T = K.yE;
if (D === "coulomb" && w.back) { var U = T / w.H; Q = w.back.x0 + (w.back.x1 - w.back.x0) * U; }
M += S; N += S * Q;
var V = R * T + K.Ew * K.yW, W = R + K.Ew;
var X = J != null ? Math.max(0, J - y) : 0, Y = J != null ? Math.max(0, Math.min(J, y + z) - y) : 0, Z = 0.5 * (Y + X) * i * w.B, _ = (Y + X) > 1e-12 ? w.B * (Y + 2 * X) / (3 * (Y + X)) : 0;
if (Z > 0) v.push("Subpressão na base considerada: U = " + Z.toFixed(1) + " kN/m (carga piezométrica linear do pé, " + Y.toFixed(2) + " m, ao calcanhar, " + X.toFixed(2) + " m). Confira o dreno do tardoz e a cortina de impermeabilização.");
var $ = M - Z, aa = V + Z * _;
var ba = 0, ca = 0, da = g(r.passivoFator, null), ea = [];
if (r.passivo === true && z > 0) {
if (da == null || !(da > 0 && da <= 1)) { ea.push("pendente: fator de redução do empuxo passivo (0 a 1, dado do projetista): sem ele o passivo NÃO entra."); }
else {
var fa = e(s.camadasFrente).length ? s.camadasFrente : s.camadas; if (!e(s.camadasFrente).length) v.push("Empuxo passivo calculado com as camadas da seção (solo da frente = o mesmo perfil por cota): informe as camadas da FRENTE se forem outras.");
var ga = t.calcular({ teoria: "rankine", modo: "passivo", cotaTopo: y + z, cotaBase: y, camadas: fa, nivelAgua: null, q: 0 }); if (ga.ok) { ba = da * ga.Eh; ca = ga.yE; } else v = v.concat(ga.pendencias);
v.push("Empuxo passivo reduzido pelo fator " + da + " (informado pelo projetista); a camada de embutimento pode ser removida/erodida: confira.");
}
}
var ha = N + (r.passivoNoTombamento === true ? ba * ca : 0);
var ia = { FS: aa > 1e-9 ? ha / aa : Infinity, Mres: ha, Msol: aa, min: g(r.fsTomb, null), subpressao: Z, passivoNoMomento: r.passivoNoTombamento === true };
var ja = g(r.adesaoBase, 0), ka = $ > 1e-9 ? (N - aa) / $ : -Infinity, la = w.B / 2 - ka, ma = Math.abs(la) <= w.B / 6 + 1e-9, na = ma ? w.B : (la > 0 ? 3 * ka : 3 * (w.B - ka));
var oa = Math.max(0, $) * Math.tan(h(C)) + ja * Math.max(0, Math.min(w.B, na)) + ba;
var pa = { FS: W > 1e-9 ? oa / W : Infinity, Hres: oa, Hsol: W, min: g(r.fsDesliz, null), deltaBase: C, adesao: ja, passivo: ba, subpressao: Z };
var qa, ra, sa = ka > 0 && ka < w.B;
if (!sa) { qa = ka <= 0 ? Infinity : 0; ra = ka >= w.B ? Infinity : 0; if ($ <= 1e-9) { qa = Infinity; ra = Infinity; } }
else if (ma) { qa = $ / w.B * (1 + 6 * la / w.B); ra = $ / w.B * (1 - 6 * la / w.B); }
else if (la > 0) { qa = 2 * $ / (3 * ka); ra = 0; } else { qa = 0; ra = 2 * $ / (3 * (w.B - ka)); }
var ta = { V: $, Vbruto: M, U: Z, x: ka, e: la, nucleo: ma, sigPe: qa, sigCalcanhar: ra, sigMax: Math.max(qa, ra), ladoMax: ra > qa ? "calcanhar" : "pé", sigAdm: g(r.sigAdm, null), resultanteDentro: sa };
if (!ma && sa) v.push("Resultante fora do núcleo central (|e| = " + Math.abs(la).toFixed(2) + " m > B/6 = " + (w.B / 6).toFixed(2) + " m): contato parcial, tensão máxima no " + ta.ladoMax + ".");
ta.ok = ta.sigAdm == null ? null : (ta.resultanteDentro && ta.sigMax <= ta.sigAdm);
ia.ok = ia.min == null ? null : ia.FS >= ia.min; pa.ok = pa.min == null ? null : pa.FS >= pa.min;
var ua = ea.slice(); if (ia.min == null) ua.push("pendente: FS mínimo ao tombamento (premissa do projetista, com a fonte)."); if (pa.min == null) ua.push("pendente: FS mínimo ao deslizamento."); if (ta.sigAdm == null) ua.push("pendente: tensão admissível do solo da base (NBR 6122:2022, dado do projetista).");
return { ok: true, pendencias: ua, avisos: v, geometria: w, empuxo: K, teoria: D, forcas: { V: $, Vbruto: M, U: Z, Eh: R, Ev: S, Ew: K.Ew, yE: T, xE: Q, pesos: O, Ep: ba }, tombamento: ia, deslizamento: pa, base: ta };
}
function o(r, s, t) {
var u = d(), v = m(r, s.beta); if (!v.ok) return { ok: false, pendencias: v.pendencias };
var w = g(s.X0, 0), x = g(s.cotaBase, NaN), y = g(r.D, 0), z = g(s.beta, 0), A = Math.tan(h(z)), B = v.H, C = v.B, D = g(t && t.frente, 1.5 * B + 4), E = g(t && t.tras, 3 * B + 6), F = g(s.fundoGlobal, x - B);
var G = v.contorno.map(function (Y) { return [Y[0], Y[1]]; }), H = [], I, J = false;
for (I = 0; I + 1 < G.length; I++) {
var K = G[I], L = G[I + 1];
if (!J && y >= Math.min(K[1], L[1]) - 1e-12 && y <= Math.max(K[1], L[1]) + 1e-12 && Math.abs(L[1] - K[1]) > 1e-12) { var M = (y - K[1]) / (L[1] - K[1]); H.push([K[0] + (L[0] - K[0]) * M, y]); J = true; H.push(L); }
else if (J) H.push(L);
}
if (!J) { H = G.slice(); if (y <= 1e-9) H = G.slice(); }
var N = [[-D, y], [H[0][0], y]].concat(H.slice(1)).map(function (Y) { return [Y[0] + w, Y[1] + x]; });
var O = N[N.length - 1]; if (Math.abs(O[1] - (x + B)) > 1e-6 || true) { }
var P = v.xbt + w, Q = x + B, R = C + w + E; N.push([R, Q + (R - P) * A]);
var S = []; N.forEach(function (Y) { S.push(Y[0], Y[1]); });
var T = g(s.q, 0) > 0 ? [{ q: g(s.q, 0), x0: P, x1: R }] : [];
var U = v.partes.filter(function (Y) { return Y.tipo === "muro"; }).map(function (Y) { return { poly: Y.poly.map(function (Z) { return [Z[0] + w, Z[1] + x]; }), gamma: g(r.gamma, null) }; });
var V = g(s.nivelAgua, null), W = Math.min(V == null ? 0 : V, x + y);
var X = V != null && s.gsatOk !== false ? { modo: "piezo", pts: [-D + w, W, w, W, C + w, V, R, V] } : { modo: "nenhum" };
return u.modelo({ perfil: S, camadas: s.camadas, agua: X, sobrecarga: T, blocos: U, fundo: F, trinca: s.trinca === "nao" ? null : "auto", trincaAgua: s.trinca === "agua" });
}
function p(r, s, t) {
var u = d(), v = o(r, s, t); if (v.ok === false && v.pendencias && !v.P) return { ok: false, pendencias: v.pendencias };
if (v.pendencias && v.pendencias.length) return { ok: false, pendencias: v.pendencias };
var w = (t && t.metodo) || "bishop", x = u.buscar(v, w, { fatias: 30, malha: t && t.malha, nRaios: 22 }); x.modelo = v; return x;
}
var q = { VERSAO: 1, TIPOS: j, geometria: m, verificar: n, modeloGlobal: o, global: p, areaCentro: k };
a.InfContMuro = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
