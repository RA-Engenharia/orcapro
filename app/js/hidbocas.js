/*RA:fdaca5f4a47f8d1d85242b2e1b893b0e:b031395ce2313cdb0c9c06dd7ee8af8a*/
(function (a) {
"use strict";
function b(v, w) { if (a[v]) return a[v]; if (typeof require === "function") { try { return require(w); } catch (x) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidGeo", "./biminstgeo.js"); }
function e() { return b("HidCatalogo", "./hidcatalogo.js"); }
function f(v) { return Array.isArray(v) ? v : []; }
function g(v, w) { var x = Number(v); return isFinite(x) ? x : w; }
function h(v) { return Math.round(v * 10000) / 10000; }
function i(v) { return v == null ? "" : String(v); }
var j = 0.001;
var k = [180, 90, -90, 135, -135, 45, -45];
var l = {};
function m() { var v = e(); try { return v && v.itens ? f(v.itens()) : []; } catch (w) { return []; } }
function n(v, w) { var x = f(v.conectores).filter(function (y) { return i(y.papel).indexOf(w) === 0 && typeof y.dn === "number"; })[0]; return x ? x.dn : null; }
function o(v, w) {
var x = i(v) + "|" + i(w); if (l[x] !== undefined) return l[x];
var y = null, z = d();
if (/^(caixa_sifonada|ralo_)/.test(i(v)) && z && z.cotasPeca) {
var A = null; try { A = z.cotasPeca({ peca: v, dn: w }); } catch (D) { A = null; }
if (A && A.fontes && A.fontes.length && A.dnS > 0) y = { fonte: A.fontes.join("; "), entradas: g(A.nE, 0), dnEntrada: A.nE ? A.dnE : null, dnSaida: A.dnS, alt: A.alt, diam: A.diam, hSaida: A.hS };
}
var B = i(w).split("x").map(Number);
if (!y && v === "caixa_sifonada" && B.length === 3) {
var C = m().filter(function (D) {
if (D.tipo !== "caixa_sifonada" || !f(D.conectores).length) return false;
var E = /(\d+)\s*X\s*(\d+)\s*X\s*DN\s*(\d+)/i.exec(i(D.descricao)); return E && +E[1] === B[0] && +E[2] === B[1] && +E[3] === B[2];
})[0];
if (C && n(C, "entrada") && n(C, "saida") && g(C.dados && C.dados.entradas, 0) > 0)
y = { fonte: (C.fabricante || "") + " " + C.codigo + " — " + C.descricao, entradas: g(C.dados.entradas, 0), dnEntrada: n(C, "entrada"), dnSaida: n(C, "saida"), alt: B[1], diam: B[0], hSaida: null };
}
l[x] = y; return y;
}
function p() {
var v = c(), w = []; if (!v) return w;
Object.keys(v.PECAS).forEach(function (x) {
var y = v.PECAS[x]; if (!f(y.sistemas).some(function (z) { return z === "esgoto" || z === "pluvial"; }) || x === "terminal_ventilacao") return;
f(y.dns).forEach(function (z) {
var A = o(x, z);
if (!A) w.push({ peca: x, dn: z, falta: "entradas e saída", nome: y.nome });
else if (!A.entradas) w.push({ peca: x, dn: z, falta: "entradas (o catálogo só dá a saída DN " + A.dnSaida + ")", nome: y.nome });
});
});
return w;
}
function q(v) { var w = c(); return w && w.limiteRebaixo ? w.limiteRebaixo(v) : 0; }
function r(v, w) {
var x = c(); if (!x || !w) return [];
var y = x.PECAS[w.peca] || {}, z = u.catalogo(w.peca, w.dn); if (!z) return [];
var A = g(w.rotY, 0), B = g(z.diam, 100) / 2 * j, C = [];
var D = Math.max(0, g(w.rebaixo, 0)), E = g(w.y, 0) - g(z.alt, 100) * j - D, F = g(w.y, 0) - D;
function G(N, O, P, Q, R) {
var S = A + P * Math.PI / 180, T = { x: h(Math.cos(S)), y: 0, z: h(-Math.sin(S)) };
C.push({ id: N, papel: O, x: h(w.x + T.x * B), y: h(Q), z: h(w.z + T.z * B), dir: T, dn: R, aConferir: "posição da boca não cotada na ficha (" + z.fonte + ")" });
}
var H = z.hSaida != null ? z.hSaida : z.dnSaida / 2 + 2;
G("saida", "saida", 0, E + H * j, z.dnSaida);
var I = F - z.dnEntrada / 2 * j - 0.005;
for (var J = 0; J < z.entradas && J < k.length; J++) G("entrada" + (J + 1), "entrada", k[J], I, z.dnEntradas && g(z.dnEntradas[J], 0) > 0 ? g(z.dnEntradas[J], 0) : z.dnEntrada);
var K = f(v && v.instalacoes && v.instalacoes.trechos), L = w.hub || { r: g(y.captura, 0.1), yTop: w.y + 0.02, yBot: w.y - g(y.prof, 0.3) };
var M = { r: Math.max(g(L.r, 0.1), B), yTop: L.yTop, yBot: L.yBot - D };
C.forEach(function (N) {
N.ocupada = K.some(function (O) {
return [["p1", "p2"], ["p2", "p1"]].some(function (P) {
var Q = O[P[0]], R = O[P[1]];
if (Math.hypot(Q.x - N.x, Q.y - N.y, Q.z - N.z) <= N.dn / 2000 + 0.005) return true;
var S = Math.hypot(Q.x - w.x, Q.z - w.z); if (S > M.r + 0.01 || Q.y > M.yTop + 0.01 || Q.y < M.yBot - 0.01) return false;
var T = R.x - Q.x, U = R.z - Q.z, V = Math.hypot(T, U); if (V < 0.01) return false;
return (T * N.dir.x + U * N.dir.z) / V > 0.92 && (N.papel === "saida" ? P[0] === "p1" : P[0] === "p2");
});
});
});
return C;
}
function s(v, w, x, y) {
var z = r(v, w).filter(function (H) { return H.papel === "entrada"; }), A = i((c().PECAS[w.peca] || {}).nome).toLowerCase() + " " + w.id;
if (!z.length) return { ok: false, semBoca: true, bocas: [] };
var B = z.filter(function (H) { return g(H.dn, 0) >= g(y, 0); }), C = z.filter(function (H) { return g(H.dn, 0) < g(y, 0); });
if (!B.length) return { ok: false, dnDiferente: true, dnBoca: z[0].dn, erro: "a " + A + " tem entradas DN " + z[0].dn + " e o ramal que chega é DN " + y + " (nenhuma redução é posta na caixa)", bocas: [], puladas: C };
var D = B.filter(function (H) { return !H.ocupada; });
if (!D.length) return { ok: false, erro: "a " + A + " não tem entrada livre (" + B.length + " de " + B.length + " entradas DN " + B[0].dn + (B[0].dn !== g(y, 0) ? " ou mais" : "") + " ocupadas) — use uma caixa com mais entradas ou ligue no tubo de saída dela", bocas: [], puladas: C };
var E = g(x && x.x, w.x) - w.x, F = g(x && x.z, w.z) - w.z, G = Math.hypot(E, F) || 1;
D.sort(function (H, I) { return -((H.dir.x * E + H.dir.z * F) - (I.dir.x * E + I.dir.z * F)) / G; });
return { ok: true, bocas: D, puladas: C };
}
function t(v, w, x) {
var y = r(v, w).filter(function (z) { return z.papel === "saida"; })[0];
return y ? h(y.y - y.dn / 2000 + g(x, 40) / 2000) : -Infinity;
}
var u = { VERSAO: 2, yMinEntrada: t, catalogo: o, bocas: r, entradasLivres: s, semBoca: p, limiteRebaixo: q, ANG_ENTRADAS: k };
a.HidBocas = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
