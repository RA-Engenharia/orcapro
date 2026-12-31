/*RA:b301d2ce9825274c0cf01f867e2a1c16:f54604439dcc1f87cb77b7e4043eb6f3*/
(function (a) {
"use strict";
var b = [
{ attr: "data-mk-cena", alvo: ".app", tem: ".ov-cena" },
{ attr: "data-mk-compra", alvo: "table.tbl", tem: '[data-gacao="doc-compra"]' },
{ attr: "data-mk-compra", alvo: "td", tem: 'td > [data-gacao="doc-compra"]' },
{ attr: "data-mk-obra", alvo: ".tela-head", tem: '[data-gacao="bim-troca-obra"]' },
{ attr: "data-mk-delim", alvo: ".rv-palco", tem: '.bim-tela-delim[data-ativa="1"], .bim-grade[data-quadros] > .bim-tela-delim' },
{ attr: "data-mk-ferr", alvo: ".rv-palco", tem: ".d2-vista-tela[data-a7-ferr]" },
{ attr: "data-mk-sub", alvo: ".bim-revit", tem: '.bbo[data-bbo-sub]:not([data-bbo-sub=""])' },
{ attr: "data-mk-selo", alvo: "body", tem: '.bim-revit:not([data-rv-foco="1"]) .rv-status .selo-versao' },
{ attr: "data-mk-selotopo", alvo: "body", tem: "#topbar .selo-versao" }
];
var c = '.bim-revit,.app,.ov-cena,.selo-versao,.bbo,.d2-vista-tela,.bim-tela-delim,.bim-grade,[data-gacao="doc-compra"],[data-gacao="bim-troca-obra"]';
var d = ["class", "data-rv-tema", "data-rv-foco", "data-ativa", "data-quadros", "data-a7-ferr", "data-bbo-sub"];
function e(l, m, n) {
if (!l) return;
if (n == null || n === "") { if (l.hasAttribute(m)) l.removeAttribute(m); }
else if (l.getAttribute(m) !== n) l.setAttribute(m, n);
}
function f(l) {
var m = { bim: "", app: "", escuro: "" }, n = l.querySelectorAll(".bim-revit"), o, p, q;
for (o = 0; o < n.length; o++) {
p = n[o]; q = p.getAttribute("data-rv-tema") === "escuro" ? "escuro" : "claro";
if (q === "escuro") m.escuro = "1";
if (!p.classList.contains("bim-pele-revit") && m.bim !== "escuro") m.bim = q;
}
if (m.bim && l.body && l.body.classList.contains("bim-app")) m.app = m.bim;
return m;
}
function g(l) {
var m = l && l.documentElement; if (!m) return;
var n = f(l), o, p, q, r, s, t;
e(m, "data-mk-bim", n.bim); e(m, "data-mk-app", n.app); e(m, "data-mk-esc", n.escuro);
for (o = 0; o < b.length; o++) {
q = b[o]; s = l.querySelectorAll(q.tem); t = [];
for (p = 0; p < s.length; p++) { r = s[p].parentNode && s[p].parentNode.closest ? s[p].parentNode.closest(q.alvo) : null; if (r && t.indexOf(r) < 0) t.push(r); }
r = l.querySelectorAll(q.alvo + "[" + q.attr + "]");
for (p = 0; p < r.length; p++) if (t.indexOf(r[p]) < 0) r[p].removeAttribute(q.attr);
for (p = 0; p < t.length; p++) e(t[p], q.attr, "1");
}
}
function h(l) {
var m, n, o;
if (l.type === "attributes") return l.target === l.target.ownerDocument.body || (l.target.matches && l.target.matches(c));
for (o = l.addedNodes, m = 0; m < o.length; m++) { n = o[m]; if (n.nodeType === 1 && (n.matches(c) || (n.firstElementChild && n.querySelector(c)))) return true; }
for (o = l.removedNodes, m = 0; m < o.length; m++) { n = o[m]; if (n.nodeType === 1 && (n.matches(c) || (n.firstElementChild && n.querySelector(c)))) return true; }
return false;
}
var i = null;
function j(l) {
l = l || a.document; if (!l || !l.documentElement || i) return !!i;
g(l);
if (typeof a.MutationObserver !== "function") return false;
i = new a.MutationObserver(function (m) {
for (var n = 0; n < m.length; n++) if (h(m[n])) { g(l); return; }
});
i.observe(l.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: d });
return true;
}
var k = { REGRAS: b, GATILHO: c, avaliar: g, estadoBim: f, interessa: h, ligar: j };
a.MarcasCss = k;
if (typeof module !== "undefined" && module.exports) module.exports = k;
if (a.document && a.document.documentElement) j(a.document);
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
