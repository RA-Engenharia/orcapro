/*RA:e02b15757a1cc1843e49f4a4cc6841d0:0b17079f125373937f83209113279157*/
(function (a) {
"use strict";
function b(n, o) { if (a[n]) return a[n]; if (typeof require === "function") { try { return require(o); } catch (p) {} } return null; }
function c(n, o) { var p = Number(n); return n == null || n === "" || !isFinite(p) ? o : p; }
function d(n) { return n.toFixed(2).replace(".", ","); }
var e = { chave: "", r: null };
function f(n) { var o = c(n.comprimento, 0) / 2, p = Math.cos(c(n.rotY, 0)), q = Math.sin(c(n.rotY, 0)); return [{ x: n.cx - o * p, z: n.cz + o * q }, { x: n.cx + o * p, z: n.cz - o * q }]; }
function g(n, o, p) { var q = p.x - o.x, r = p.z - o.z, s = q * q + r * r, t = s > 1e-12 ? Math.max(0, Math.min(1, ((n.x - o.x) * q + (n.z - o.z) * r) / s)) : 0, u = n.x - o.x - t * q, v = n.z - o.z - t * r; return Math.sqrt(u * u + v * v); }
function h(n, o) {
var p = f(n), q = f(o), r = (c(n.espessura, 0.14) + c(o.espessura, 0.14)) / 2 + 0.05;
if (Math.min(g(p[0], q[0], q[1]), g(p[1], q[0], q[1]), g(q[0], p[0], p[1]), g(q[1], p[0], p[1])) < r) return true;
function s(t, u, v) { return (u.x - t.x) * (v.z - t.z) - (u.z - t.z) * (v.x - t.x); }
return s(p[0], p[1], q[0]) * s(p[0], p[1], q[1]) < 0 && s(q[0], q[1], p[0]) * s(q[0], q[1], p[1]) < 0;
}
function i(n) { return n.juntasFora.length > 0 || n.pecas.some(function (o) { return o.k < 2 && (o.papel === "compensador" || o.papel === "cortado"); }); }
function j(n) { return !i(n) && !n.pecas.some(function (o) { return o.k < 2 && o.papel === "amarracao-l" && o.pano; }); }
function k(n, o, p) { var q = {}; Object.keys(n).forEach(function (r) { q[r] = n[r]; }); q[o] = p; return q; }
function l(n, o, p) {
var q = b("AlvUnidades", "./alvunidades.js"), r = b("AlvAssentamento", "./alvassentamento.js"), s = b("AlvAssentamento3D", "./alvassentamento3d.js"), t = b("AlvPlanta", "./alvplanta.js"), u = a.ParedeCamadas;
if (!n || !q || !r || !s || !t || n.arco || !(c(n.comprimento, 0) >= 0.4)) return null;
var v = s.familiaDe(n, false), w = v && q.familia(v); if (!w || w.funcao !== "estrutural") return null;
var x = k(k(n, "id", "~nova"), "tipo", "parede"), y = (o || []).filter(function (O) { return O && O.tipo === "parede" && !O.arco && s.familiaDe(O, false) && h(x, O); });
var z = JSON.stringify([n.cx, n.cz, n.rotY, n.comprimento, v, !!p.encadeado, y.map(function (O) { return [O.id, O.cx, O.cz, O.rotY, O.comprimento]; })]);
if (e.chave === z) return e.r;
var A = [x].concat(y), B = f(x);
var C = B.map(function (O) { return !y.some(function (P) { var Q = f(P); return g(O, Q[0], Q[1]) < (c(P.espessura, 0.14)) / 2 + 0.04; }); });
if (p.encadeado) B.forEach(function (O, P) {
if (!C[P]) return;
var Q = c(n.rotY, 0) + Math.PI / 2, R = 1.15;
A.push(k(k(k(k(k(x, "id", "~canto" + P), "rotY", Q), "comprimento", R), "cx", O.x + Math.cos(Q) * R / 2), "cz", O.z - Math.sin(Q) * R / 2));
});
var D = s.paredesDoEstado({ caixas: A }, p.vaos || {}, true, p.frameDe, p.aMundo, false).filter(function (O) { return O.id === "~nova"; })[0]; if (!D) return null;
var E = D.junta ? { junta: D.junta } : null, F = k(k(D.entrada, "H", 0.61), "apoios", []), G = r.paginar(F, E); if (!G.ok) return null;
var H = 0; if (u && u.ehCamadas && u.ehCamadas(n)) { var I = u.layout(n), J = I.camadas[I.nucleo]; if (J) H = (J.w0 + J.w1) / 2 * I.sgn; }
var K = { familia: v, blocos: t.planta(x, G, { fiada: 1, wN: H }).blocos, noModulo: j(G), medidas: [], texto: "" };
if (K.noModulo) K.texto = "blocos no módulo";
else {
var L = F.fim, M = L && L.fiadas ? k(F, "fim", k(k(L, "fiadas", [L.fiadas[1], L.fiadas[0]]), "passa", L.passa === "par" ? "impar" : (L.passa === "impar" ? "par" : L.passa))) : null;
if (C[1]) [-1, 1].forEach(function (O) {
var P = O < 0 ? Math.ceil(D.entrada.L / 0.05 - 1e-6) * 0.05 : Math.floor(D.entrada.L / 0.05 + 1e-6) * 0.05;
for (var Q = 1; Q <= 5; Q++) { var R = Math.round((P + O * Q * 0.05) * 100) / 100; if (R < 0.5) return; if ([F, M].some(function (S) { var T = S && r.paginar(k(S, "L", R), E); return T && T.ok && j(T); })) { K.medidas.push(R); return; } }
});
var N = G.pecas.some(function (O) { return O.k < 2 && O.papel === "compensador"; });
K.texto = (N ? "com compensador" : (i(G) ? "junta fora de 1 cm" : "com bloco 34 no pano")) + (K.medidas.length ? " (no módulo: " + K.medidas.map(d).join(" ou ") + " m)" : "");
}
e = { chave: z, r: K };
return K;
}
var m = { calcular: l, encosta: h };
a.AlvPrevia = m;
if (typeof module !== "undefined" && module.exports) module.exports = m;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
