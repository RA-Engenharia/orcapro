/*RA:7825c5310b95bcc86f574aa79837f854:de552bb72bbbffc3349968a763a143d9*/
(function (a) {
"use strict";
var b = typeof a.importScripts === "function" && typeof a.document === "undefined";
function c(j) {
var k = j.h.length, l = j.exibicao(), m = new Uint16Array(k), n = new Int16Array(k), o = new Int16Array(k), p, q;
for (p = 0; p < k; p++) {
q = Math.round(l.h[p] * 2000); m[p] = q > 65535 ? 65535 : q;
q = Math.round(l.u[p] * 200); n[p] = q > 32767 ? 32767 : (q < -32768 ? -32768 : q);
q = Math.round(l.w[p] * 200); o[p] = q > 32767 ? 32767 : (q < -32768 ? -32768 : q);
}
return { t: j.st.t, h: m, u: n, w: o };
}
function d(j, k, l) {
return { ok: true, resumo: j.resumo(), hidrograma: j.hidrograma, hmax: j.hmax, vmax: j.vmax, rmax: j.rmax, cmax: j.cmax, avisos: (j.nRapidas() ? [(a.InfAgua || (typeof require === "function" ? require("./infagua.js") : { avisoRapido: String })).avisoRapido(j.nRapidas())] : []).concat(j.avisos.slice(0, 20)), sumidouros: j.sumidouros.map(function (m) { return m.vol; }), ms: k, modo: l };
}
function e(j, k, l, m, n) {
var o = a.InfAgua || (typeof require === "function" ? require("./infagua.js") : null), p = Date.now(), q = Math.max(2, (k && k.quadros) || 90);
var r = {}; Object.keys(j).forEach(function (w) { r[w] = j[w]; });
r.passoVisS = (j.tFim || 3600) / q;
var s = null;
if (j.qualidade) {
var t = a.InfQuim || (typeof require === "function" ? require("./infquim.js") : null);
if (!t) { l.onFim({ ok: false, erro: "O motor de qualidade da água (infquim.js) não carregou.", pendencias: [] }); return; }
s = t.criar(j.qualidade, j);
if (!s.ok) { l.onFim({ ok: false, erro: s.motivo, pendencias: s.pendencias || [] }); return; }
r.aoPasso = s.aoPasso;
}
var u = o.criar(r);
if (!u.ok) { l.onFim({ ok: false, erro: u.motivo, pendencias: u.pendencias || [] }); return; }
var v = 0;
l.onQuadro(v++, 0, c(u));
(function w() {
if (n()) return;
var x = Date.now();
while (!u.fim && Date.now() - x < 60) {
u.avancar(null, 25);
while (u.visPronta()) l.onQuadro(v++, u.st.t, c(u));
}
l.onProgresso(u.st.t, u.tFim, { erroMassa: u.balanco().erroRel, hmaxAgora: u.st.hmaxPasso });
if (!u.fim) { m(w); return; }
l.onQuadro(v++, u.st.t, c(u));
var y = d(u, Date.now() - p, a.document ? "pagina" : "worker");
if (s) { try { y.quim = s.finalizar(u); } catch (z) { y.quim = { ok: false, erro: "Qualidade da água falhou ao fechar: " + (z && z.message ? z.message : z) }; } }
l.onFim(y);
})();
}
if (!b) {
var f = 0;
function rodar(j, k, l) {
l = l || {}; k = k || {};
var m = { onProgresso: l.onProgresso || function () {}, onQuadro: l.onQuadro || function () {}, onFim: l.onFim || function () {} };
var n = false, o = null;
function p(s) {
if (n) return; var t = false; n = "pagina";
e(j, k, { onProgresso: m.onProgresso, onQuadro: m.onQuadro, onFim: function (u) { u.motivoPagina = s || ""; m.onFim(u); } },
function (u) { a.setTimeout(u, 0); }, function () { return t; });
q.cancelar = function () { t = true; };
}
var q = { cancelar: function () { n = true; try { if (o) o.terminate(); } catch (s) {} } };
if (k.naPagina) { p(k.naPagina); return q; }
try { if (a.Worker) o = new a.Worker(k.caminho || "js/infaguaworker.js"); } catch (s) { o = null; }
if (!o) { p("o navegador não abriu o processo paralelo"); return q; }
var r = "a" + (++f) + "_" + Date.now();
o.onmessage = function (s) {
var t = s.data || {}; if (t.id !== r || n === true) return;
if (t.tipo === "progresso") m.onProgresso(t.t, t.tFim, t.parcial);
else if (t.tipo === "quadro") m.onQuadro(t.i, t.t, t.q);
else if (t.tipo === "fim") { n = true; try { o.terminate(); } catch (u) {} m.onFim(t.r); }
else if (t.tipo === "erro") { try { o.terminate(); } catch (u) {} if (!n) p(t.mensagem); }
};
o.onerror = function (s) { if (s && s.preventDefault) s.preventDefault(); try { o.terminate(); } catch (t) {} if (!n) p("o processo paralelo falhou"); };
try { o.postMessage({ tipo: "simular", id: r, cfg: j, opts: { quadros: k.quadros } }); } catch (s) { try { o.terminate(); } catch (t) {} p("não foi possível enviar os dados ao processo paralelo"); }
return q;
};
var g = { rodar: rodar, _laco: e, _quadro: c };
a.InfAguaWorker = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
return;
}
var h = "";
try { var i = /[?&]v=([^&]+)/.exec(String(a.location && a.location.search || "")); if (i) h = "?v=" + i[1]; } catch (j) {}
a.onmessage = function (j) {
var k = j.data || {}; if (k.tipo !== "simular") return;
try {
a.importScripts("infagua.js" + h, "infquim.js" + h);
var l = [];
e(k.cfg, k.opts, {
onProgresso: function (m, n, o) { a.postMessage({ tipo: "progresso", id: k.id, t: m, tFim: n, parcial: o }); },
onQuadro: function (m, n, o) { a.postMessage({ tipo: "quadro", id: k.id, i: m, t: n, q: o }, [o.h.buffer, o.u.buffer, o.w.buffer]); },
onFim: function (m) {
var n = m.ok ? [m.hmax.buffer, m.vmax.buffer, m.rmax.buffer, m.cmax.buffer] : [];
a.postMessage({ tipo: "fim", id: k.id, r: m }, n);
}
}, function (m) { a.setTimeout(m, 0); }, function () { return false; });
} catch (m) {
a.postMessage({ tipo: "erro", id: k.id, mensagem: m && m.message ? m.message : String(m) });
}
};
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : (typeof global !== "undefined" ? global : this)));
