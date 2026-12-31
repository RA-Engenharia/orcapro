/*RA:b3dc331c233c8772274335cb40f16e40:c87426e426d0deb2d3ca882ac66ab99f*/
(function (a) {
"use strict";
var b = "orcapro:inf:terrenomouse", c = 50;
var d = null, e = null, f = 0, g = null;
function h(s) { return typeof s === "number" && isFinite(s); }
function i(s) {
var t = s < 0, u = (Math.round(Math.abs(s) * 100) / 100).toFixed(2), v = u.split("."), w = v[0], x = "";
while (w.length > 3) { x = "." + w.slice(-3) + x; w = w.slice(0, -3); }
return (t ? "-" : "") + w + x + "," + v[1];
}
function j(s) { return h(s) ? "terreno " + i(s) + " m" : ""; }
function k() {
if (d != null) return d;
var s = null; try { s = a.localStorage.getItem(b); } catch (t) { s = null; }
d = s !== "0"; return d;
}
function l(s) {
d = !!s; try { a.localStorage.setItem(b, d ? "1" : "0"); } catch (t) {}
if (!d) n();
p(); return d;
}
function m() {
var s = a.document; if (!s) return null;
if (e && e.parentNode) return e;
e = s.createElement("div"); e.setAttribute("data-inf-terreno-mouse", "1"); e.setAttribute("role", "status");
e.style.cssText = "position:fixed;z-index:9000;pointer-events:none;display:none;padding:2px 7px;border-radius:4px;font:600 12px/1.4 system-ui,sans-serif;color:#fff;background:rgba(20,32,48,.88);border:1px solid rgba(255,255,255,.25);white-space:nowrap";
s.body.appendChild(e); return e;
}
function n() { g = null; if (e) e.style.display = "none"; }
function o(s, t) {
if (!k() || !s || typeof t !== "function") return false;
if (s.buttons) { n(); return false; }
var u = Date.now(); if (u - f < c) return false; f = u;
var v = null; try { v = t(s.clientX, s.clientY); } catch (x) { v = null; }
var w = m(); if (!w) return false;
if (!h(v)) { n(); return false; }
g = v; w.textContent = j(v);
w.style.left = Math.round(s.clientX + 14) + "px"; w.style.top = Math.round(s.clientY + 16) + "px"; w.style.display = "block";
return true;
}
function p() {
var s = a.document; if (!s) return;
[].forEach.call(s.querySelectorAll('[data-rv-vb="cota-terreno"]'), function (t) { t.setAttribute("aria-pressed", k() ? "true" : "false"); });
}
function q(s, t) {
var u = s("button", "rv-vb"); u.type = "button"; u.setAttribute("data-rv-vb", "cota-terreno");
u.title = "Mostra a cota do terreno do projeto ao lado do cursor (só sobre a superfície do terreno)"; u.setAttribute("aria-label", "Cota do terreno sob o cursor");
u.innerHTML = (t ? t("obra", 14) : "") + "<span>Cota do terreno</span>";
u.setAttribute("aria-pressed", k() ? "true" : "false");
u.onclick = function (v) { v.stopPropagation(); l(!k()); };
return u;
}
var r = { INTERVALO_MS: c, formatar: j, numBR: i, ligado: k, ligar: l, mover: o, esconder: n, botaoBarra: q, pintarBotoes: p,
_tip: function () { return e; }, _ultimaCota: function () { return g; }, _reset: function () { d = null; f = 0; g = null; if (e && e.parentNode) e.parentNode.removeChild(e); e = null; } };
a.InfTerrenoMouse = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
