/*RA:6a3908c0ba088d3e8144aa3b483dce82:f8925fa1478f9d3d9bdc5d122ccdde73*/
(function (a) {
"use strict";
function b() { return a.InfRede || (typeof require === "function" ? require("./infrede.js") : null); }
function c() { return a.InfRedeTabelas || (typeof require === "function" ? require("./infredetabelas.js") : null); }
function d(o, p) { if (o == null || o === "") return p; var q = Number(o); return isFinite(q) ? q : p; }
function e(o) { return Array.isArray(o) ? o : []; }
function f(o) { return JSON.parse(JSON.stringify(o)); }
function g(o, p) {
var q = f(o), r;
e(q.nos).forEach(function (t) {
if (t.demanda != null) t.demanda = d(t.demanda, 0) * p;
e(t.demandas).forEach(function (u) { u.vazao = d(u.vazao, 0) * p; });
if (t.tipo === "tanque" && t.nivelMax != null && t.nivelMax !== "") t.nivelIni = t.nivelMax;
});
try { r = b().simular(q); } catch (t) { return null; }
if (!r || !r.ok) return null;
var s = {};
r.nos.forEach(function (t, u) { var v = -Infinity; r.passos.forEach(function (w) { var x = w.pressao[u]; if (x != null && x > v) v = x; }); s[t] = isFinite(v) ? v : null; });
return s;
}
function h(o, p, q) {
var r = [], s = [], t, u, v;
var w = d(q.velMax, null), x = d(q.velMin, null), y = d(q.pMin, null), z = d(q.pMax, null), A = d(q.diamMin, null);
var B = d(q.jMax, null), C = d(q.k3, null), D = z != null ? g(o, 0) : null, E = (z != null && C != null && C > 0) ? g(o, C) : null;
var F = [], G = [], H = [], I = [], J = [];
for (t = 0; t < p.nos.length; t++) { F.push(Infinity); G.push(-Infinity); J.push(0); }
for (u = 0; u < p.trechos.length; u++) { H.push(0); I.push(0); }
p.passos.forEach(function (R, S) {
for (t = 0; t < p.nos.length; t++) { var T = R.pressao[t]; if (T == null) continue; if (T < F[t]) { F[t] = T; J[t] = S; } if (T > G[t]) G[t] = T; }
for (u = 0; u < p.trechos.length; u++) { var U = Math.abs(R.velocidade[u]); if (U > H[u]) H[u] = U; var V = Math.abs(R.gradiente[u]); if (V > I[u]) I[u] = V; }
});
var K = {}; e(o.nos).forEach(function (R) { K[R.id] = R.tipo; });
for (t = 0; t < p.nos.length; t++) {
if (K[p.nos[t]] !== "juncao" && K[p.nos[t]]) continue;
if (!isFinite(F[t])) continue;
var L = [];
if (y != null && F[t] < y) L.push("pressao minima " + F[t].toFixed(2) + " mca abaixo de " + y);
var M = p.nos[t], N = D ? D[M] : null, O = E ? E[M] : null;
if (z != null) {
if (N != null) { if (N > z + 1e-9) L.push("pressao estatica maxima " + N.toFixed(2) + " mca (nivel maximo menos a cota do no, sem demanda) acima de " + z); }
else if (G[t] > z + 1e-9) L.push("pressao maxima de servico " + G[t].toFixed(2) + " mca acima de " + z + " (estatica nao calculavel neste modelo)");
if (O != null && O > z + 1e-9) L.push("pressao maxima noturna (K3 = " + C + ") " + O.toFixed(2) + " mca acima de " + z);
}
r.push({ id: M, pMin: F[t], pMax: G[t], pEstatica: N, pNoturna: O, estaticaCalculada: N != null, tPior: J[t], fora: L.length > 0, motivos: L });
}
var P = e(o.trechos);
for (u = 0; u < P.length; u++) {
if (P[u].tipo !== "tubo") continue;
var Q = [];
if (w != null && H[u] > w + 1e-9) Q.push("velocidade " + H[u].toFixed(2) + " m/s acima de " + w);
if (B != null && I[u] > B + 1e-9) Q.push("perda de carga unitaria " + I[u].toFixed(2) + " m/km acima de " + B + " (NBR 12218:2017 5.6.4)");
if (x != null && H[u] < x && H[u] > 0) Q.push("velocidade maxima " + H[u].toFixed(2) + " m/s abaixo de " + x + " (so informativo)");
if (A != null && d(P[u].diam, 0) < A) Q.push("diametro " + P[u].diam + " mm abaixo do minimo " + A);
s.push({ id: P[u].id, diam: P[u].diam, vMax: H[u], jMax: I[u], fora: Q.some(function (R) { return !/informativo/.test(R); }), motivos: Q });
}
return { nos: r, trechos: s, nosFora: r.filter(function (R) { return R.fora; }), trechosFora: s.filter(function (R) { return R.fora; }) };
}
function i(o, p) { for (var q = 0; q < o.length; q++) if (o[q].interno > p + 1e-9) return o[q]; return null; }
function j(o, p, q) {
for (var r = 0; r < o.length; r++) { var s = Math.PI * Math.pow(o[r].interno / 1000, 2) / 4; if (Math.abs(p) / 1000 / s <= q + 1e-12) return o[r]; }
return o[o.length - 1];
}
function k(o, p, q) {
q = q || {};
p = p || {};
var r = c().pendenciasCriterio(p);
var s = ["pMin", "velMax", "diamMin", "jMax"].some(function (M) { return p[M] != null && p[M] !== "" && isFinite(Number(p[M])); });
if (!s) return { ok: false, motivo: "Sem criterio informado: informar ao menos perda de carga unitaria maxima, pressao minima ou diametro minimo (NBR 12218 / concessionaria).", pendencias: r };
var t = e(q.diametros).length ? e(q.diametros).map(function (M) { return { dn: d(M.dn, d(M.interno, 0)), interno: d(M.interno, d(M.dn, 0)) }; }) : c().serieInicial();
t = t.filter(function (M) { return M.interno > 0; }).sort(function (M, N) { return M.interno - N.interno; });
var u = d(q.maxIter, 40), v = f(o), w = {}, x, y, z;
var A = null;
var B = d(p.velMax, null), C = d(p.pMin, null), D = d(p.diamMin, null);
var E = d(p.jMax, null);
for (x = 0; x <= u; x++) {
y = b().simular(v);
if (!y.ok) return { ok: false, motivo: "A rede nao calcula: " + y.motivo, pendencias: r };
z = h(v, y, p);
if (x === 0) A = z;
var F = false, G = {}; y.trechos.forEach(function (M, N) { G[M] = N; });
var H = e(v.trechos);
H.forEach(function (M, N) {
if (M.tipo !== "tubo" || M.travado) return;
var O = d(M.diam, 0), P = O;
if (D != null && O < D) { var Q = l(t, D); if (Q) P = Q.interno; }
var R = z.trechos.filter(function (V) { return V.id === M.id; })[0];
if (B != null && R && R.vMax > B + 1e-9) {
var S = 0; y.passos.forEach(function (V) { var W = Math.abs(V.vazao[G[M.id]]); if (W > S) S = W; });
var T = j(t, S, B); if (T && T.interno > P) P = T.interno;
}
if (E != null && R && R.jMax > E + 1e-9) { var U = i(t, Math.max(P, O)); if (U && U.interno > P) P = U.interno; }
if (P > O + 1e-9) { w[M.id] = w[M.id] || { trecho: M.id, de: o.trechos[N].diam, motivos: [] }; M.diam = P; F = true; w[M.id].para = P; if (w[M.id].motivos.indexOf("velocidade/perda unitaria/diametro minimo") < 0) w[M.id].motivos.push("velocidade/perda unitaria/diametro minimo"); }
});
if (F) continue;
if (C != null && z.nosFora.some(function (M) { return M.motivos.some(function (N) { return /minima/.test(N) && /abaixo/.test(N) && /pressao minima/.test(N); }); })) {
var I = {}; y.nos.forEach(function (M, N) { I[M] = N; });
var J = {};
z.nosFora.forEach(function (M) {
if (!M.motivos.some(function (Y) { return /pressao minima/.test(Y); })) return;
var N = y.passos[M.tPior], O = M.id, P = {}, Q = null, R = -1, S = 0;
while (O != null && S++ < 500) {
P[O] = 1;
if (m(v, O) !== "juncao") break;
var T = null, U = 0;
H.forEach(function (Y, Z) {
var _ = N.vazao[Z], $ = (Y.para === O && _ > 0) || (Y.de === O && _ < 0);
if ($ && Math.abs(_) > U) { U = Math.abs(_); T = Y; }
});
if (!T) break;
var V = G[T.id];
if (T.tipo === "tubo" && !T.travado && !J[T.id] && i(t, d(T.diam, 0)) && N.gradiente[V] > R) { R = N.gradiente[V]; Q = T; }
O = T.de === O ? T.para : T.de;
if (P[O]) break;
}
if (Q) { J[Q.id] = 1; var W = i(t, d(Q.diam, 0)), X = G[Q.id]; w[Q.id] = w[Q.id] || { trecho: Q.id, de: o.trechos[X].diam, motivos: [] }; Q.diam = W.interno; w[Q.id].para = W.interno; if (w[Q.id].motivos.indexOf("pressao minima") < 0) w[Q.id].motivos.push("pressao minima"); F = true; }
});
}
if (!F) break;
}
var K = z.nosFora.length + z.trechosFora.length;
var L = [];
z.nosFora.forEach(function (M) { M.motivos.forEach(function (N) { if (/pressao (estatica )?maxima|pressao maxima/.test(N)) L.push("No " + M.id + ": " + N + " — diametro nao resolve; avaliar valvula redutora de pressao ou zona de pressao."); }); });
z.nosFora.forEach(function (M) { M.motivos.forEach(function (N) { if (/minima/.test(N)) L.push("No " + M.id + " ainda fora do criterio: " + N + " — com a serie de diametros disponivel o diametro nao basta; avaliar carga do reservatorio, bomba ou outro tracado."); }); });
z.trechosFora.forEach(function (M) { e(M.motivos).forEach(function (N) { L.push("Trecho " + M.id + " ainda fora do criterio: " + N + "."); }); });
return { ok: true, modelo: v, mudancas: Object.keys(w).map(function (M) { return w[M]; }), iteracoes: x, antes: A, depois: z, converge: K === 0, avisos: L, pendencias: r, serie: t, fonteSerie: c().FONTE_SERIE };
}
function l(o, p) { for (var q = 0; q < o.length; q++) if (o[q].interno >= p - 1e-9) return o[q]; return null; }
function m(o, p) { var q = e(o.nos); for (var r = 0; r < q.length; r++) if (q[r].id === p) return q[r].tipo || "juncao"; return null; }
var n = { VERSAO: 1, dimensionar: k, relatorio: h, pressaoMaxComFator: g };
a.InfRedeDim = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
