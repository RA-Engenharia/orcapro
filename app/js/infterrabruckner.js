/*RA:e6881f98fff87b77868cdb0c1e6542c8:ccac65526851afce71b57eb5322641f8*/
(function (a) {
"use strict";
function b(q) { return typeof q === "number" && isFinite(q); }
function c(q, r) { if (q == null || q === "") return r; var s = Number(q); return isFinite(s) ? s : r; }
function d(q) { return Array.isArray(q) ? q : []; }
function e(q, r) { return (Math.round(q * Math.pow(10, r)) / Math.pow(10, r)).toFixed(r).replace(".", ","); }
var f = 1e-9;
var g = {
ate_200m: { id: "ate_200m", rotulo: "DMT até 200 m (escavação horizontal com carga e transporte, por m³)", unidade: "m3", ate: 200 },
m3xkm_ate_30km: { id: "m3xkm_ate_30km", rotulo: "DMT de 200 m até 30 km (transporte por m³·km)", unidade: "m3xkm", ate: 30000 },
m3xkm_acima_30km: { id: "m3xkm_acima_30km", rotulo: "DMT acima de 30 km (transporte até 30 km + adicional excedente, por m³·km)", unidade: "m3xkm", ate: Infinity }
};
function h(q) {
var r = Number(q);
if (!b(r) || r < 0) return null;
return r <= g.ate_200m.ate ? g.ate_200m : (r <= g.m3xkm_ate_30km.ate ? g.m3xkm_ate_30km : g.m3xkm_acima_30km);
}
function i(q, r, s, t) {
if (q.length < 2) return;
var u = [], v;
for (v = 0; v < q.length; v++) {
u.push({ s: q[v].s, f: q[v].y - r });
if (v + 1 < q.length) {
var w = q[v].y - r, x = q[v + 1].y - r;
if (Math.abs(w) > f && Math.abs(x) > f && w * x < 0) {
var y = w / (w - x);
u.push({ s: q[v].s + y * (q[v + 1].s - q[v].s), f: 0, ins: true });
}
}
}
var z = [];
u.forEach(function (O, P) { if (Math.abs(O.f) <= f) { O.f = 0; z.push(P); } });
if (!z.length) {
var A = q[q.length - 1].y;
if (s < 4 && Math.abs(A - r) > f) i(q, A, s + 1, t);
return;
}
var B;
for (B = 0; B + 1 < z.length; B++) {
var C = z[B], D = z[B + 1], E = 0, F = 0, G = 0;
for (v = C; v < D; v++) {
var H = u[v + 1].s - u[v].s, I = Math.abs(u[v].f), J = Math.abs(u[v + 1].f);
E += (I + J) / 2 * H;
if (I > F) F = I; if (J > F) F = J;
if (!G) { if (u[v].f !== 0) G = u[v].f > 0 ? 1 : -1; else if (u[v + 1].f !== 0) G = u[v + 1].f > 0 ? 1 : -1; }
}
if (F > f) t.push({ s0: u[C].s, s1: u[D].s, nivel: r, volume: F, momento: E, dmt: E / F, sentido: G > 0 ? "avante" : "ré" });
}
var K = z[0], L = z[z.length - 1];
if (s < 4) {
if (K > 0) { var M = u.slice(0, K + 1).map(function (O, P) { return { s: O.s, y: P === K ? r : (O.f + r) }; }); if (Math.abs(M[0].y - r) > f) i(M, M[0].y, s + 1, t); }
if (L < u.length - 1) { var N = u.slice(L).map(function (O) { return { s: O.s, y: O.f + r }; }); if (Math.abs(N[N.length - 1].y - r) > f) i(N, N[N.length - 1].y, s + 1, t); }
}
}
function j(q, r) {
r = r || {};
var s = d(q).filter(function (L) { return L && b(Number(L.s)); }).map(function (L) { return { s: Number(L.s), volC: c(L.volC, 0), volA: c(L.volA, 0), estaca: L.estaca }; });
if (s.length < 2) return { ok: false, motivo: "Menos de duas estações: não há diagrama." };
var t = Number(r.fh) > 0 ? Number(r.fh) : 1, u = [], v = 0, w;
for (w = 0; w < s.length; w++) { if (w > 0) v += s[w].volC - t * s[w].volA; u.push({ s: s[w].s, y: v, estaca: s[w].estaca }); }
var x = u[0].y, y = u[u.length - 1].y, z = b(Number(r.linha)) && r.linha !== null && r.linha !== "";
var A = 0; s.forEach(function (L) { A += L.volC + t * L.volA; });
var B = Math.abs(y - x) <= Math.max(1e-6, 1e-6 * A);
var C = z ? Number(r.linha) : x;
var D = z ? "manual" : (B ? "pontas" : "inicio");
var E = [];
i(u, C, 0, E);
E.sort(function (L, M) { return L.s0 - M.s0 || L.s1 - M.s1; });
var F = 0, G = 0; E.forEach(function (L) { F += L.volume; G += L.momento; });
var H = C - x, I = y - C, J = 0, K = 0;
[H, I].forEach(function (L) { if (L > 1e-9) J += L; else if (L < -1e-9) K += -L; });
if (!z && B) { J = 0; K = 0; }
return {
ok: true, metodo: "linear", fh: t, modo: D, linha: C, ordenadas: u, trechos: E,
volume: F, momento: G, momentoKm: G / 1000, dmt: F > 0 ? G / F : null,
botaFora: J, emprestimo: K, fecha: B, saldo: y - x,
texto: "Diagrama de Brückner pelas estações: ordenada = Σ (corte − " + e(t, 2) + " · aterro), com os volumes pelas médias das áreas; a ordenada é linear entre estações. Linha de compensação horizontal em " + e(C, 3) + " m³ (" +
(D === "pontas" ? "passa pelas duas pontas: a obra fecha" : (D === "inicio" ? "passa pela ordenada do início; a obra não fecha, a sobra do fim é bota-fora ou empréstimo" : "informada")) + "). Volume transportado de cada trecho = a maior distância da curva à linha; momento = área entre a curva e a linha; DMT = momento / volume."
};
}
function k(q, r) {
r = r || {};
var s = d(q).filter(function (E) { return E && E.v > 0 && b(E.x) && b(E.z); });
var t = { corte: [], aterro: [], celula: 0 };
if (!s.length) return t;
var u = Infinity, v = Infinity, w = -Infinity, x = -Infinity;
s.forEach(function (E) { if (E.x < u) u = E.x; if (E.z < v) v = E.z; if (E.x > w) w = E.x; if (E.z > x) x = E.z; });
var y = Math.max(w - u, x - v, 1e-6), z = c(r.celula, 0) > 0 ? Number(r.celula) : 2 * y / Math.sqrt(s.length);
t.celula = z;
var A = {}, B = [];
s.forEach(function (E) {
var F = Math.floor((E.x - u) / z), G = Math.floor((E.z - v) / z), H = (E.s > 0 ? "c" : "a") + F + "|" + G, I = A[H];
if (!I) { I = A[H] = { s: E.s > 0 ? 1 : -1, i: F, j: G, v: 0, vx: 0, vz: 0, n: 0, pai: null }; B.push(I); I.pai = I; }
I.v += E.v; I.vx += E.v * E.x; I.vz += E.v * E.z; I.n++;
});
function C(E) { while (E.pai !== E) { E.pai = E.pai.pai; E = E.pai; } return E; }
B.forEach(function (E) {
for (var F = -1; F <= 1; F++) for (var G = -1; G <= 1; G++) {
if (!F && !G) continue;
var H = A[(E.s > 0 ? "c" : "a") + (E.i + F) + "|" + (E.j + G)]; if (!H) continue;
var I = C(E), J = C(H); if (I !== J) J.pai = I;
}
});
var D = {};
B.forEach(function (E) { var F = C(E), G = (F.s > 0 ? "c" : "a") + F.i + "|" + F.j; var H = D[G] = D[G] || { sinal: F.s, volume: 0, vx: 0, vz: 0, n: 0 }; H.volume += E.v; H.vx += E.vx; H.vz += E.vz; H.n += E.n; });
Object.keys(D).forEach(function (E) {
var F = D[E], G = { sinal: F.sinal, volume: F.volume, x: F.vx / F.volume, z: F.vz / F.volume, n: F.n };
(F.sinal > 0 ? t.corte : t.aterro).push(G);
});
t.corte.sort(function (E, F) { return F.volume - E.volume; }); t.aterro.sort(function (E, F) { return F.volume - E.volume; });
t.corte.forEach(function (E, F) { E.id = "C" + (F + 1); }); t.aterro.forEach(function (E, F) { E.id = "A" + (F + 1); });
return t;
}
function l(q, r, s) {
s = Number(s) > 0 ? Number(s) : 1;
var t = d(q).map(function (B) { return { z: B, rest: B.volume }; }), u = d(r).map(function (B) { return { z: B, rest: B.volume * s }; }), v = [];
t.forEach(function (B, C) { u.forEach(function (D, E) { v.push({ i: C, j: E, d: Math.sqrt(Math.pow(B.z.x - D.z.x, 2) + Math.pow(B.z.z - D.z.z, 2)) }); }); });
v.sort(function (B, C) { return B.d - C.d || B.i - C.i || B.j - C.j; });
var w = [], x = 0, y = 0;
v.forEach(function (B) {
var C = t[B.i], D = u[B.j], E = Math.min(C.rest, D.rest);
if (!(E > 1e-9)) return;
C.rest -= E; D.rest -= E; x += E; y += E * B.d;
w.push({ de: C.z.id, para: D.z.id, volume: E, distancia: B.d, momento: E * B.d });
});
var z = 0, A = 0; t.forEach(function (B) { if (B.rest > 1e-9) z += B.rest; }); u.forEach(function (B) { if (B.rest > 1e-9) A += B.rest / s; });
return { movimentos: w, volume: x, momento: y, momentoKm: y / 1000, dmt: x > 0 ? y / x : null, botaFora: z, emprestimo: A };
}
function m(q, r, s) {
s = s || {};
var t = k(q, s);
if (!t.corte.length && !t.aterro.length) return { ok: false, motivo: "Sem volume de corte nem de aterro." };
var u = l(t.corte, t.aterro, r);
u.ok = true; u.metodo = "area"; u.fh = Number(r) > 0 ? Number(r) : 1; u.zonas = t; u.celula = t.celula;
u.texto = "Método dos centros de massa: " + t.corte.length + " zona(s) de corte e " + t.aterro.length + " de aterro da superfície final (agrupamento por células de " + e(t.celula, 2) + " m = 2 × o espaçamento médio das peças, 8 vizinhos); o volume e o centroide do volume de cada zona são exatos. O corte vai aos aterros (Fh = " + e(u.fh, 2) + ") pelo par de menor distância entre centroides — solução GULOSA, aproximação do problema de transporte (o momento é um limite superior do mínimo). A distância é a reta entre centroides, não o trajeto de obra. DMT = Σ(volume · distância) / Σ volume.";
return u;
}
function n(q, r) {
r = r || {};
if (!q || !q.ok) return null;
var s = q.dmt, t = s != null ? h(s) : null, u = {
metodo: q.metodo, fh: q.fh, volume: q.volume, momento: q.momento, momentoKm: q.momentoKm, dmt_m: s, faixa: t ? t.id : null, faixaRotulo: t ? t.rotulo : null,
botaFora: q.botaFora, emprestimo: q.emprestimo, pendencias: []
};
u.chave = s != null ? { escav_carga_transp: true, dmt_m: Math.round(s * 1000) / 1000, faixa: t.id } : null;
u.unidade = t ? t.unidade : null;
u.quantidade = t ? (t.unidade === "m3" ? q.volume : q.momentoKm) : null;
if (q.botaFora > 1e-6) { var v = c(r.dmtBotaFora, null); u.botaForaDmt_m = v; if (v == null) u.pendencias.push("Bota-fora de " + e(q.botaFora, 3) + " m³: a DMT até o bota-fora não foi informada — o transporte dessa parcela fica PENDENTE."); }
if (q.emprestimo > 1e-6) { var w = c(r.dmtEmprestimo, null); u.emprestimoDmt_m = w; if (w == null) u.pendencias.push("Empréstimo de " + e(q.emprestimo, 3) + " m³ (aterro): a DMT até a jazida não foi informada — o transporte dessa parcela fica PENDENTE."); }
return u;
}
function o(q) {
return d(q && q.secoes).map(function (r) { return { s: r.s, volC: r.volCorteMedias || 0, volA: r.volAterroMedias || 0, estaca: r.estaca }; });
}
var p = { FAIXAS: g, faixaDe: h, linear: j, zonas: k, transporte: l, area: m, resumo: n, estacoesDeSecoes: o };
a.InfTerraBruckner = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
