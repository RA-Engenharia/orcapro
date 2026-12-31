/*RA:9a22529e3424b95490a48db65a6c5460:344d7f049fb526b202bf1d97429e1e2d*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
var c = ["acomateriais.js", "perfisaco.js", "acosecao.js", "acofsm.js", "acodim14762.js", "acosecundarias.js", "acoanalise.js", "acocargas.js",
"acomodelo.js", "acodim8800.js", "acoisopletas.js", "acovento.js", "acoligcalc.js", "acodimensionar.js"];
var d = { "acomateriais.js": 1, "perfisaco.js": 1, "acosecao.js": 1, "acoanalise.js": 1, "acocargas.js": 1, "acomodelo.js": 1, "acodim8800.js": 1, "acodimensionar.js": 1 };
function e(v, w) { if (v == null || v === "") return w; var x = Number(v); return isFinite(x) ? x : w; }
function f(v) { return Array.isArray(v) ? v : []; }
var g = ["frente", "fundo", "esquerda", "direita"];
function h(v) {
var w = String(v || "").toLowerCase();
if (!w || /abert/.test(w)) return null;
if (/pr[eé].?moldad/.test(w)) return "pré-moldado";
if (/misto/.test(w)) return "misto";
if (/bloco|alvenaria|cer[aâ]mic|concreto/.test(w)) return "alvenaria";
return "telha";
}
function i(v) {
var w = (v && v.geometria) || {}, x = (v && v.vento) || {}, y = (v && v.fechamentos) || {};
var z = e(w.vao, 20), A = e(w.comprimento, 40), B = e(w.peDireito, 6), C = e(w.inclinacaoPct, 10) / 100;
var D = e(w.aguas, 2) === 1 ? 1 : 2, E = {}, F = 0;
g.forEach(function (G) {
var H = y[G] || { tipo: "telha" }, I = h(H.tipo);
var J = f(H.aberturas).map(function (K) {
var L = { area: e(K.area, e(K.largura, 0) * e(K.altura, 0)), dominante: !!K.dominante };
if (K.s0 != null) L.s0 = e(K.s0, 0); if (K.s1 != null) L.s1 = e(K.s1, 0);
return L;
}).filter(function (K) { return K.area > 0; });
if (I) E[G] = { fechada: true, vedacao: I, aberturas: J }; else { E[G] = { fechada: false }; F++; }
});
return {
local: { lat: x.lat, lon: x.lon, v0: x.v0, descricao: x.endereco || x.descricao || "" }, s1: x.s1 || { tipo: "plano" },
categoria: x.categoria || "II", grupoS3: e(x.grupoS3, 2),
geometria: { a: A, b: z, h: B, hCumeeira: D === 1 ? B + z * C : B + z / 2 * C, inclinacaoGraus: Math.atan(C) * 180 / Math.PI,
cobertura: D === 1 ? "uma-agua" : "duas-aguas", aberta: F === 4, ladoAlto: D === 1 ? "direita" : undefined },
faces: E
};
}
function j(v) {
var w = a.AcoVento; if (!w || !w.calcular) return { ok: false, erros: ["o motor de vento (js/acovento.js) não carregou"] };
try { return w.calcular(i(v), { isopletas: a.AcoIsopletas || null }); } catch (x) { return { ok: false, erros: ["vento: " + (x && x.message ? x.message : x)] }; }
}
function k(v, w) {
var x = a.AcoModelo, y = a.AcoAnalise, z = a.AcoDim8800, A = a.AcoVento, B = a.AcoSecundarias, C = a.AcoLigCalc;
var D = [], E = 0, F = 0, G = 0, H = Date.now();
function I(K) { K.rodada = E; K.ms = Date.now() - H; try { w(K); } catch (L) {} }
function J(K, L, M) {
if (!K || typeof K[L] !== "function") return;
var N = K[L]; D.push([K, L, N]);
K[L] = function () { M.apply(this, arguments); return N.apply(this, arguments); };
}
J(A, "calcular", function () { I({ etapa: "vento" }); });
J(B, "dimensionar", function () { I({ etapa: "secundarias" }); });
J(x, "cargas", function () { E++; F = 0; I({ etapa: "modelo" }); });
J(y, "analisar", function (K, L) {
var M = L && L.combinacoes ? L.combinacoes.length : 0, N = L && L.combinacoes && L.combinacoes.some(function (O) { return O && O.reducaoRigidez; });
I({ etapa: N ? "analise80" : "analise", combinacoes: M, barras: K && K.barras ? K.barras.length : 0 });
});
J(y, "flambagem", function () { I({ etapa: "flambagem" }); });
J(z, "verificarBarra", function () { F++; var K = Date.now(); if (K - G > 150) { G = K; I({ etapa: "verificacao", n: F }); } });
if (C) Object.keys(C).forEach(function (K) { if (typeof C[K] === "function") J(C, K, function () { var L = Date.now(); if (L - G > 150) { G = L; I({ etapa: "ligacoes" }); } }); });
try { return v(); }
finally { D.forEach(function (K) { K[0][K[1]] = K[2]; }); }
}
function l(v, w, x) {
x = typeof x === "function" ? x : function () {};
var y = a.AcoDimensionar;
if (!y || !y.calcular) return { ok: false, motivo: "O motor do cálculo (js/acodimensionar.js) não carregou." };
return k(function () { return y.calcular(JSON.parse(JSON.stringify(v || {})), w || {}); }, x);
}
function m(v, w, x, y) {
y = typeof y === "function" ? y : function () {};
var z = a.AcoDimensionar;
if (!z || !z.alternativaBase) return { ok: false, motivo: "O motor desta versão não compara as bases (AcoDimensionar.alternativaBase)." };
return k(function () { return z.alternativaBase(JSON.parse(JSON.stringify(v || {})), w || {}, x || null); }, y);
}
function n(v) { return JSON.parse(JSON.stringify(v)); }
var o = { MOTORES: c, entradaVento: i, calcularVento: j, rodar: l, rodarAlternativa: m, limpo: n, comProgresso: k };
if (!b) {
a.AcoCalcWorker = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
return;
}
var p = null, q = [], r = [], s = "";
try { var t = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (t) s = "?v=" + t[1]; } catch (v) {}
function u() {
if (p) return;
p = [];
c.forEach(function (v) {
try { a.importScripts(v + s); p.push(v); }
catch (w) { if (d[v]) q.push(v); else r.push(v); }
});
}
a.onmessage = function (v) {
var w = v.data || {};
if (w.tipo !== "calcular" && w.tipo !== "alternativaBase") return;
var x = Date.now();
try {
u();
a.postMessage({ tipo: "motores", id: w.id, carregados: p, faltam: q, opcionais: r });
if (q.length) { a.postMessage({ tipo: "erro", id: w.id, mensagem: "Não carregou: " + q.join(", ") }); return; }
var y = function (B) { B.tipo = "progresso"; B.id = w.id; a.postMessage(B); };
var z = w.tipo === "alternativaBase" ? m(w.par, w.op, w.atual, y) : l(w.par, w.op, y);
var A = JSON.stringify(z);
a.postMessage({ tipo: "fim", id: w.id, ms: Date.now() - x, bytes: A.length, texto: A });
} catch (B) {
a.postMessage({ tipo: "erro", id: w.id, mensagem: B && B.message ? B.message : String(B), pilha: B && B.stack ? String(B.stack).slice(0, 1200) : "" });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
