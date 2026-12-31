/*RA:b34fc4877f64cb6a9af8115651ed8f73:0492d6d8b84662bd48eba196ea664f20*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
function c(l) {
if (!l || !l.ok) return { ok: false, motivo: (l && l.motivo) || "Sem superfície.", avisos: (l && l.avisos) || [] };
var m = l.P.length, n = l.T.length, o = new Float64Array(3 * m), p = new Uint32Array(3 * n), q;
for (q = 0; q < m; q++) { o[3 * q] = l.P[q][0]; o[3 * q + 1] = l.P[q][1]; o[3 * q + 2] = l.P[q][2]; }
for (q = 0; q < n; q++) { p[3 * q] = l.T[q][0]; p[3 * q + 1] = l.T[q][1]; p[3 * q + 2] = l.T[q][2]; }
var r = l.fixas || [], s = new Uint32Array(2 * r.length);
for (q = 0; q < r.length; q++) { s[2 * q] = r[q][0]; s[2 * q + 1] = r[q][1]; }
return { ok: true, P: o, T: p, fixas: s, avisos: l.avisos || [], restricao: l.restricao || null };
}
function d(l) {
var m = a.BimTerreno || (typeof require === "function" ? require("./bimterreno.js") : null);
if (!l || !l.ok) return { ok: false, motivo: (l && l.motivo) || "Sem superfície.", P: [], T: [], avisos: (l && l.avisos) || [] };
var n = [], o = [], p;
for (p = 0; p + 2 < l.P.length; p += 3) n.push([l.P[p], l.P[p + 1], l.P[p + 2]]);
for (p = 0; p + 2 < l.T.length; p += 3) o.push([l.T[p], l.T[p + 1], l.T[p + 2]]);
var q = m.montar(n, o, (l.avisos || []).slice(), !!l.restricao);
var r = []; for (p = 0; p + 1 < l.fixas.length; p += 2) r.push([l.fixas[p], l.fixas[p + 1]]);
Object.defineProperty(q, "fixas", { value: r, enumerable: false, configurable: true });
if (l.restricao) Object.defineProperty(q, "restricao", { value: l.restricao, enumerable: false, configurable: true });
return q;
}
if (!b) {
var e = 0;
function rodar(l, m, n, o) {
var p = a.InfSuperficie, q = Date.now(), r = false;
function s(v) {
if (r) return; r = true;
var w; try { w = p.triangular(l, m); } catch (x) { w = { ok: false, motivo: "Falhou: " + (x && x.message ? x.message : x), P: [], T: [], avisos: [] }; }
n(w, { modo: "pagina", ms: Date.now() - q, motivo: v || "" });
}
var t = null;
try { if (a.Worker) t = new a.Worker(o || "js/infsuperficieworker.js"); } catch (v) { t = null; }
if (!t) { s("o navegador não abriu o processo paralelo"); return { cancelar: function () { r = true; } }; }
var u = "t" + (++e) + "_" + Date.now();
t.onmessage = function (v) {
var w = v.data || {}; if (w.id !== u || r) return;
if (w.tipo === "fim") { r = true; var x = d(w.r); try { t.terminate(); } catch (y) {} n(x, { modo: "worker", ms: Date.now() - q, msWorker: w.ms }); }
else if (w.tipo === "erro") { try { t.terminate(); } catch (y) {} s(w.mensagem); }
};
t.onerror = function (v) { if (v && v.preventDefault) v.preventDefault(); try { t.terminate(); } catch (w) {} s("o processo paralelo falhou"); };
try { t.postMessage({ tipo: "triangular", id: u, pontos: l, opts: m || {} }); } catch (v) { try { t.terminate(); } catch (w) {} s("não foi possível enviar os pontos ao processo paralelo"); }
return { cancelar: function () { r = true; try { t.terminate(); } catch (v) {} } };
}
var f = { empacotar: c, reconstruir: d, rodar: rodar };
a.InfSuperficieWorker = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
return;
}
var g = false, h = [], i = "";
try { var j = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (j) i = "?v=" + j[1]; } catch (l) {}
function k() {
if (g) return; g = true;
["bimterreno.js", "vendor/delaunator.js", "infsuperficie.js"].forEach(function (l) {
try { a.importScripts(l + i); } catch (m) { if (l !== "vendor/delaunator.js") h.push(l); }
});
}
a.onmessage = function (l) {
var m = l.data || {}; if (m.tipo !== "triangular") return;
var n = Date.now();
try {
k();
if (h.length) { a.postMessage({ tipo: "erro", id: m.id, mensagem: "Não carregou: " + h.join(", ") }); return; }
var o = c(a.InfSuperficie.triangular(m.pontos, m.opts || {}));
var p = o.ok ? [o.P.buffer, o.T.buffer, o.fixas.buffer] : [];
a.postMessage({ tipo: "fim", id: m.id, ms: Date.now() - n, r: o }, p);
} catch (q) {
a.postMessage({ tipo: "erro", id: m.id, mensagem: q && q.message ? q.message : String(q) });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
