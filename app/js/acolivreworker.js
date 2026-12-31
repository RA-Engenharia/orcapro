/*RA:85ce6cf4cf5993dfe8cac4a3c4328c96:590afbd31ace211bc61aa16cabcccee4*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
var c = ["perfisaco.js", "bimarq.js", "bimedit.js", "bimprecisao.js", "metalnorma.js", "metalpeca.js", "metalcriar.js", "metalligacao.js",
"acomateriais.js", "acosecao.js", "acofsm.js", "acodim14762.js", "acoanalise.js", "acocargas.js", "acomodelo.js", "acodim8800.js",
"acoisopletas.js", "acovento.js", "acosecundarias.js", "acoligcalc.js", "acodimensionar.js", "acomodelolivre.js", "acofechamentos.js",
"acoenvoltorio.js", "acodimlivre.js", "acoligcalc2.js", "metalnostubo.js", "metaltubou.js", "metalchapano.js", "metalligdim.js", "acoresolverlivre.js"];
var d = { "perfisaco.js": 1, "acomateriais.js": 1, "acosecao.js": 1, "acoanalise.js": 1, "acocargas.js": 1, "acodim8800.js": 1, "acomodelolivre.js": 1, "acodimlivre.js": 1 };
function e() { return (typeof performance !== "undefined" && performance.now) ? performance.now() : Date.now(); }
function f(p, q) {
var r = -1e9, s = null;
return function (t) { var u = e(); if (t.fase !== s || u - r >= q) { r = u; s = t.fase; p(t); } };
}
function g(p, q, r) {
var s = a.AcoDimLivre; if (!s) return { ok: false, motivo: "O cálculo da estrutura desenhada (js/acodimlivre.js) não carregou." };
var t = {}; Object.keys(q || {}).forEach(function (u) { t[u] = q[u]; });
if (typeof r === "function") t.aoProgresso = r;
return s.calcular(p, t);
}
function h(p) { return JSON.parse(JSON.stringify(p)); }
var i = { MOTORES: c, rodar: g, limpo: h, limitador: f };
if (!b) {
a.AcoLivreWorker = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
return;
}
var j = null, k = [], l = "";
try { var m = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (m) l = "?v=" + m[1]; } catch (p) {}
function n() {
if (j) return; j = [];
c.forEach(function (p) { try { a.importScripts(p + l); j.push(p); } catch (q) { if (d[p]) k.push(p + " (" + (q && q.message) + ")"); } });
}
var o = [];
a.onmessage = function (p) {
var q = p.data || {};
if (q.tipo === "analise") {
var r = o.filter(function (z) { return z.id === q.de; })[0];
if (r && r.compacta && a.AcoDimLivre.descompactar) { a.AcoDimLivre.descompactar(r.analise); r.compacta = false; }
var s = r ? JSON.stringify(r.analise) : "null";
a.postMessage({ tipo: "analise", id: q.id, de: q.de, achou: !!r, bytes: s.length, texto: s }); return;
}
if (q.tipo !== "calcular") return;
var t = Date.now();
try {
n();
if (k.length) { a.postMessage({ tipo: "erro", id: q.id, mensagem: "Não carregou: " + k.join(", ") }); return; }
var u = f(function (z) { z.tipo = "progresso"; z.id = q.id; a.postMessage(z); }, 250);
var v = g(q.entrada, q.op || {}, u), w = null;
if (q.op && q.op.leve && v && v.analise) { w = v.analise; v.analise = null; v._analiseNoWorker = q.id;
var x = !!a.AcoDimLivre.compactar; if (x) a.AcoDimLivre.compactar(w); o.push({ id: q.id, analise: w, compacta: x }); if (o.length > 2) o.shift(); }
var y = JSON.stringify(v);
a.postMessage({ tipo: "fim", id: q.id, ms: Date.now() - t, bytes: y.length, texto: y });
} catch (z) {
a.postMessage({ tipo: "erro", id: q.id, mensagem: z && z.message ? z.message : String(z), pilha: z && z.stack ? String(z.stack).slice(0, 1200) : "" });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
