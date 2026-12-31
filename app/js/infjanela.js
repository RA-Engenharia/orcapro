/*RA:f19892061109ed14efff6261e3e8eb6c:a8f9f02b0c4697087f0a9a75b0339a7a*/
(function (a) {
"use strict";
var b = a.document || null;
function c(p, q) { var r = String(p == null ? "" : p).replace(/\s+/g, " ").trim(); return r || String(q || "Janela"); }
function d(p) { return /(^|\s)[a-z]{1,3}-topo(\s|$)/.test(String(p || "")); }
function e() {
if (!b || !b.head || b.getElementById("inf-jan-css")) return;
var p = b.createElement("style"); p.id = "inf-jan-css";
p.textContent = ".jn-janela.jn-adotada.inf-jan{overflow:hidden;transform:none!important}" +
".jn-janela.inf-jan>.jn-barra{margin:0!important;border-radius:9px 9px 0 0;z-index:6;position:relative;flex:0 0 auto}" +
".jn-janela.jn-adotada.inf-jan.inf-jan-rolar{overflow:auto}.jn-janela.inf-jan.inf-jan-rolar>.jn-barra{position:sticky;top:0}";
b.head.appendChild(p);
}
var f = {}, g = {};
function h(p, q, r) { (f[p] = f[p] || []).push({ ev: q, fn: r }); a.addEventListener(q, r); if (g[p]) { try { g[p].addEventListener(q, r); } catch (s) {} } }
function i(p, q) {
var r = p.__infJan; if (!r) return;
if (r.ro) { try { r.ro.disconnect(); } catch (u) {} r.ro = null; }
var s = (q && q.ResizeObserver) || a.ResizeObserver;
if (!r.cb || !s) return;
var t = null;
r.ro = new s(function () {
if (t) return;
var u = function () { t = null; try { r.cb(); } catch (v) {} };
t = (q && q.requestAnimationFrame) ? q.requestAnimationFrame(u) : a.setTimeout(u, 30);
});
r.ro.observe(p);
}
function j(p) { return !!(p && a.JanelaDestacavel && a.JanelaDestacavel.destacada(p)); }
function k(p) { var q = p && a.JanelaDestacavel ? a.JanelaDestacavel.destacada(p) : null; return q ? q.voltar() : false; }
function l(p, q, r) {
var s = a.JanelaDestacavel;
if (!p || !s) return { ok: false, motivo: "sem-janela-destacavel" };
var t = s.destacada(p); if (t) { t.focar(); return t; }
var u = { left: p.style.left, top: p.style.top, width: p.style.width, height: p.style.height };
var v = p.__infJan || (p.__infJan = { ro: null, cb: null });
return s.destacar(p, {
titulo: r || q, nome: "orcapro-" + q, chaveArmazem: "orcapro:janela:" + q,
css: ".jd-conteudo>.jn-janela{position:absolute!important;left:0!important;top:0!important;right:0!important;bottom:0!important;width:auto!important;height:auto!important;max-width:none!important;max-height:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;resize:none!important;transform:none!important;margin:0!important}.jd-conteudo>.jn-janela>.jn-barra{display:none!important}.jd-conteudo{overflow:hidden}",
aoMudarDocumento: function (w, x) {
if (x && x !== a) {
g[q] = x;
(f[q] || []).forEach(function (z) { try { x.addEventListener(z.ev, z.fn); } catch (A) {} });
i(p, x);
a.setTimeout(function () { try { if (v.cb) v.cb(); } catch (z) {} }, 120);
} else {
var y = g[q]; g[q] = null;
if (y) (f[q] || []).forEach(function (z) { try { y.removeEventListener(z.ev, z.fn); } catch (A) {} });
i(p, a);
}
},
aoVoltar: function (w) {
var x = w || p;
x.style.left = u.left; x.style.top = u.top; x.style.width = u.width; x.style.height = u.height;
a.setTimeout(function () { try { if (v.cb) v.cb(); } catch (y) {} }, 60);
}
});
}
function m(p, q, r) {
var s = p.querySelector(".jn-barra"), t = s && s.querySelector(".jn-botoes");
if (!t || t.querySelector("[data-inf-acao=separar]")) return;
var u = p.ownerDocument.createElement("button"); u.type = "button"; u.className = "jn-bt"; u.setAttribute("data-inf-acao", "separar");
u.title = "Abrir em outra janela (segundo monitor)"; u.setAttribute("aria-label", u.title); u.textContent = "⧉";
u.addEventListener("click", function (v) { v.stopPropagation(); l(p, q, r); });
t.insertBefore(u, t.firstChild);
}
function n(p, q) {
q = q || {};
var r = p && p.ownerDocument;
if (!r || !a.JanelasFlut || !a.JanelasFlut.adotar) return null;
e();
var s = !p.__infJan || !p.__infJan.adotada;
if (s) {
p.__infJan = p.__infJan || { ro: null, cb: null }; p.__infJan.adotada = true;
var t, u = null;
for (t = 0; t < p.children.length; t++) { if (d(p.children[t].className)) { u = p.children[t]; break; } }
var v = u && u.querySelector("span");
if (u) { q.titulo = c(v ? v.textContent : u.textContent, q.titulo); u.parentNode.removeChild(u); }
var w = p.getBoundingClientRect();
if (w && w.width > 50) { p.style.transform = "none"; p.style.left = Math.round(w.left) + "px"; p.style.top = Math.round(w.top) + "px"; p.style.width = Math.round(w.width) + "px"; }
p.classList.add("inf-jan"); if (q.rolar) p.classList.add("inf-jan-rolar");
p.__infJan.cb = q.aoRedimensionar || null; i(p, a);
}
var x = a.JanelasFlut.adotar(p, { tipo: q.tipo, titulo: q.titulo, aoFechar: q.aoFechar });
m(p, q.tipo, q.titulo);
return x;
}
var o = { adotar: n, separar: l, voltar: k, destacada: j, ouvir: h, tituloDe: c, ehTopo: d };
a.InfJanela = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
