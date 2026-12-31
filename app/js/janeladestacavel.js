/*RA:1bb075f48cf1fd5d36a651433ecf5d76:6bb677401c7a817bd0733f7d8cef3e7d*/
(function (a) {
"use strict";
var b = "O navegador bloqueou a nova janela — libere pop-ups para este site e tente de novo.";
var c = [];
function d(l) {
try {
var m = a.localStorage && a.localStorage.getItem(l); if (!m) return null;
var n = JSON.parse(m);
if (!n || !isFinite(n.w) || !isFinite(n.h) || n.w < 320 || n.h < 220 || n.w > 10000 || n.h > 10000) return null;
if (!isFinite(n.x) || !isFinite(n.y)) { n.x = null; n.y = null; }
return n;
} catch (o) { return null; }
}
function e(l, m) { try { if (a.localStorage) a.localStorage.setItem(l, JSON.stringify(m)); } catch (n) {} }
function f(l) {
try {
var m = { x: Math.round(l.screenX != null ? l.screenX : l.screenLeft), y: Math.round(l.screenY != null ? l.screenY : l.screenTop), w: Math.round(l.outerWidth), h: Math.round(l.outerHeight) };
return isFinite(m.x) && isFinite(m.y) && m.w >= 320 && m.h >= 220 ? m : null;
} catch (n) { return null; }
}
function g(l) { return String(l == null ? "" : l).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function h(l) { return String(l || "janela").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "janela"; }
function i(l, m) {
try { if (typeof l.aviso === "function") return l.aviso(m); if (a.UI && a.UI.toast) return a.UI.toast(m, "aviso", 10000); } catch (n) {}
}
function j(l) { for (var m = 0; m < c.length; m++) if (c[m].no === l) return c[m].api; return null; }
function k(l, m) {
m = m || {};
if (!l) return { ok: false, motivo: "sem-conteudo" };
var n = j(l); if (n) { n.focar(); return n; }
var o = l.ownerDocument || a.document;
var p = m.nome || "orcapro-" + h(m.titulo), q = m.chaveArmazem || "orcapro:janela:" + p;
var r = d(q), s = "popup=yes,resizable=yes,scrollbars=yes";
if (r) s += ",width=" + r.w + ",height=" + r.h + (r.x != null ? ",left=" + r.x + ",top=" + r.y : "");
else {
var t = Math.max(900, Math.min(1280, ((a.screen && a.screen.availWidth) || 1280) - 120)), u = Math.max(640, Math.min(900, ((a.screen && a.screen.availHeight) || 900) - 100));
s += ",width=" + t + ",height=" + u + ",left=" + Math.round((a.screenX || 0) + 60) + ",top=" + Math.round((a.screenY || 0) + 40);
}
var v = null;
try { v = a.open("", p, s); } catch (U) { v = null; }
var w = false; try { w = !!(v && !v.closed && v.document); } catch (U) { w = false; }
if (!w) { i(m, b); return { ok: false, motivo: "bloqueada", aviso: b }; }
var x = v.document, y = { fim: false, ultima: r };
try {
x.open();
x.write('<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + g(m.titulo || "OrçaPRO") + '</title></head><body></body></html>');
x.close();
} catch (U) { try { v.close(); } catch (V) {} i(m, b); return { ok: false, motivo: "sem-documento", aviso: b }; }
try {
var z = o.documentElement.attributes;
for (var A = 0; A < z.length; A++) { if (z[A].name !== "lang" && z[A].name.indexOf("data-mk-") !== 0) x.documentElement.setAttribute(z[A].name, z[A].value); }
if (o.body && o.body.className) x.body.className = o.body.className;
var B = o.head ? o.head.querySelectorAll('link[rel~="stylesheet"],style') : [];
for (var C = 0; C < B.length; C++) {
var D = B[C], E;
if (/^link$/i.test(D.tagName)) { E = x.createElement("link"); E.rel = "stylesheet"; E.href = D.href || D.getAttribute("href"); if (D.media) E.media = D.media; }
else { E = x.createElement("style"); E.textContent = D.textContent; }
x.head.appendChild(E);
}
} catch (U) {}
var F = x.createElement("style");
F.textContent = "html,body{margin:0;height:100%;overflow:hidden}body{display:flex;flex-direction:column;background:#0e1824;color:#e3ecf5;font-family:'Segoe UI',system-ui,sans-serif}" +
".jd-barra{flex:0 0 auto;display:flex;align-items:center;gap:12px;padding:6px 12px;background:#0f2740;color:#e6eff8;border-bottom:2px solid #e9a23b;font-size:13px}" +
".jd-barra b{flex:1;font-weight:650}.jd-barra button{height:28px;padding:0 12px;border-radius:8px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:inherit;font:600 12.5px inherit;cursor:pointer}" +
".jd-conteudo{flex:1 1 auto;min-height:0;position:relative;overflow:auto}" + (m.css || "");
x.head.appendChild(F);
var G = o.createComment("janela-destacavel"), H = l.parentNode;
if (H) H.insertBefore(G, l);
var I = x.createElement("div"); I.className = "jd-conteudo";
var J = null, K = null;
if (m.barra !== false) {
var L = x.createElement("div"); L.className = "jd-barra";
var M = x.createElement("b"); M.textContent = m.titulo || "OrçaPRO"; L.appendChild(M);
var N = x.createElement("button"); N.type = "button"; N.textContent = "Voltar para a tela principal";
N.addEventListener("click", function () { J.voltar(); });
L.appendChild(N); x.body.appendChild(L);
}
x.body.appendChild(I);
var O = x.adoptNode(l); I.appendChild(O);
function P() { var U = f(v); if (U) { var V = y.ultima; if (!V || V.x !== U.x || V.y !== U.y || V.w !== U.w || V.h !== U.h) { y.ultima = U; e(q, U); } } }
function Q() {
y.fim = true;
if (K) { try { a.clearInterval(K); } catch (V) {} K = null; }
try { v.removeEventListener("pagehide", S); } catch (V) {}
try { a.removeEventListener("pagehide", T); a.removeEventListener("beforeunload", T); } catch (V) {}
for (var U = c.length - 1; U >= 0; U--) if (c[U].no === l) c.splice(U, 1);
}
function R(U, V) { try { if (typeof m.aoMudarDocumento === "function") m.aoMudarDocumento(U, V); } catch (W) {} }
function S() { if (!y.fim) J.voltar(); }
function T() { if (y.fim) return; P(); Q(); try { v.close(); } catch (U) {} }
J = {
ok: true, janela: v, nome: p, chave: q,
destacada: function () { return !y.fim; },
focar: function () { try { v.focus(); } catch (U) {} },
posicao: function () { return y.ultima; },
voltar: function () {
if (y.fim) return false;
P(); Q();
var U = o, V = null;
try { V = U.adoptNode(l); } catch (W) { V = null; }
if (!V) { try { V = U.importNode(l, true); } catch (W) { V = null; } }
if (V) {
if (G.parentNode) G.parentNode.insertBefore(V, G);
else if (U.body) U.body.appendChild(V);
}
try { if (G.parentNode) G.parentNode.removeChild(G); } catch (W) {}
R(U, a);
try { if (!v.closed) v.close(); } catch (W) {}
try { if (typeof m.aoVoltar === "function") m.aoVoltar(V || l); } catch (W) { try { if (a.console) a.console.error(W); } catch (X) {} }
return true;
},
descartar: function () {
if (y.fim) return false;
P(); Q();
try { if (G.parentNode) G.parentNode.removeChild(G); } catch (U) {}
R(o, a);
try { if (!v.closed) v.close(); } catch (U) {}
return true;
}
};
c.push({ no: l, api: J });
R(x, v);
try { v.addEventListener("pagehide", S); } catch (U) {}
try { a.addEventListener("pagehide", T); a.addEventListener("beforeunload", T); } catch (U) {}
try { K = a.setInterval(function () { if (y.fim) return; var U = false; try { U = !!v.closed; } catch (V) { U = true; } if (U) J.voltar(); else P(); }, 500); } catch (U) {}
try { v.focus(); } catch (U) {}
return J;
}
a.JanelaDestacavel = { destacar: k, destacada: j, AVISO_BLOQUEIO: b };
if (typeof module !== "undefined" && module.exports) module.exports = a.JanelaDestacavel;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
