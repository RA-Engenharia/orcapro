/*RA:6ce738020924c20c77fa5e7934dcdbb3:7a3f9b845e395277793e12c8a9af7011*/
(function (a) {
"use strict";
var b = 4000, c = 9000;
var d = "button:disabled, [aria-disabled=\"true\"]";
var e = ["data-motivo", "data-bcx-motivo", "data-fx-title", "title"];
var f = null, g = 0, h = [];
var i = {
motivoDe: function (j) {
if (!j || !j.getAttribute) return "";
for (var k = 0; k < e.length; k++) {
var l = String(j.getAttribute(e[k]) || "").replace(/^\s+|\s+$/g, "");
if (l) return l;
}
return "";
},
alvoDe: function (j) {
while (j && j.nodeType !== 1) j = j.parentNode;
return j && j.closest ? j.closest(d) : null;
},
posicao: function (j, k, l, m, n) {
var o = j.left + j.width / 2 - k / 2, p = j.bottom + 6;
o = Math.max(6, Math.min(o, m - k - 6));
if (p + l > n - 6) p = Math.max(6, j.top - l - 6);
return { x: Math.round(o), y: Math.round(p) };
},
esconder: function () {
if (g) { clearTimeout(g); g = 0; }
if (f && f.parentNode) f.parentNode.removeChild(f);
f = null;
},
porta: function (j) { if (typeof j === "function" && h.indexOf(j) < 0) h.push(j); return h.length; },
acaoDe: function (j) {
for (var k = 0; k < h.length; k++) {
var l = null;
try { l = h[k](j); } catch (m) { l = null; }
if (l && l.rotulo && typeof l.fn === "function") return l;
}
return null;
},
mostrar: function (j, k, l) {
var m = a.document;
if (!m || !j || !k) return null;
this.esconder();
var n = m.createElement("div"), o = this;
n.className = "indisp-balao";
n.setAttribute("role", "status");
n.textContent = k;
if (l) {
var p = m.createElement("button");
p.type = "button"; p.className = "indisp-ir"; p.textContent = l.rotulo;
p.onclick = function (r) { if (r) r.stopPropagation(); o.esconder(); l.fn(); };
n.classList.add("indisp-com-acao");
n.appendChild(p);
n.onpointerenter = function () { if (g) { clearTimeout(g); g = 0; } };
n.onpointerleave = function () { if (f === n && !g) g = setTimeout(function () { o.esconder(); }, b); };
}
this._cores(n, j);
m.body.appendChild(n);
var q = this.posicao(j.getBoundingClientRect(), n.offsetWidth, n.offsetHeight, a.innerWidth || 1200, a.innerHeight || 800);
n.style.left = q.x + "px";
n.style.top = q.y + "px";
f = n;
g = setTimeout(function () { o.esconder(); }, l ? c : b);
return n;
},
_cores: function (j, k) {
var l = k.closest ? k.closest(".bim-revit") : null;
if (!l || !a.getComputedStyle) return;
var m = a.getComputedStyle(l), n = function (r) { return String(m.getPropertyValue(r) || "").replace(/^\s+|\s+$/g, ""); };
var o = n("--rv-painel-bg"), p = n("--rv-painel-tx"), q = n("--rv-linha-forte");
if (o && p) { j.style.background = o; j.style.color = p; }
if (q) j.style.borderColor = q;
},
aoApertar: function (j) {
if (f && j && j.target && f.contains && f.contains(j.target)) return;
if (f) this.esconder();
if (j && j.button > 0) return;
var k = this.alvoDe(j && j.target);
if (!k) return;
var l = this.motivoDe(k);
if (l) this.mostrar(k, l, this.acaoDe(k));
},
ligar: function () {
if (this._ligado || !a.addEventListener || !a.document) return false;
this._ligado = true;
var j = this;
a.addEventListener("pointerdown", function (k) { j.aoApertar(k); }, true);
a.addEventListener("keydown", function (k) { if (k.key === "Escape") j.esconder(); }, true);
a.addEventListener("scroll", function () { j.esconder(); }, true);
return true;
}
};
a.Indisponivel = i;
i.ligar();
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
