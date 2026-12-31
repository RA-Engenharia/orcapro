/*RA:29f485bfbabb1e890f9fd19863031b69:60fbe5760bc0bfc396e5c5315a9d4f47*/
(function (a) {
"use strict";
function b(m) {
return String(m == null ? "" : m).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
var c = /^(var\(--[a-z0-9-]+\)|#[0-9a-fA-F]{3,8})$/;
function d(m) { return c.test(String(m || "")) ? String(m) : ""; }
function e(m) { return JSON.stringify(m || {}); }
function f(m) {
var n;
try { n = JSON.parse(String(m)); } catch (r) { return null; }
if (!n || typeof n !== "object") return null;
var o = [];
(Array.isArray(n.l) ? n.l : []).forEach(function (r) {
if (!Array.isArray(r) || r.length < 2) return;
o.push([String(r[0]), String(r[1]), d(r[2])]);
});
var p = n.t == null ? "" : String(n.t), q = n.r == null ? "" : String(n.r);
if (!p && !o.length && !q) return null;
return { t: p, l: o, r: q };
}
function g(m) {
if (!m) return "";
var n = "";
if (m.t) n += '<div class="gt-t">' + b(m.t) + "</div>";
(m.l || []).forEach(function (o) {
n += '<div class="gt-l">' + (o[2] ? '<i style="background:' + b(o[2]) + '"></i>' : "<i></i>") + "<span>" + b(o[0]) + "</span><b>" + b(o[1]) + "</b></div>";
});
if (m.r) n += '<div class="gt-r">' + b(m.r) + "</div>";
return n;
}
function h(m, n, o, p, q, r, s, t) {
s = s == null ? 8 : s; t = t == null ? 14 : t;
var u = m + t, v = n + t;
if (u + o + s > q) u = m - t - o;
if (v + p + s > r) v = n - t - p;
u = Math.max(s, Math.min(u, q - o - s));
v = Math.max(s, Math.min(v, r - p - s));
return { x: Math.round(u), y: Math.round(v) };
}
function i(m, n, o) {
var p = String(m || "").split(/\s+/).filter(Boolean);
var q = p.indexOf(n);
if (q > -1) p.splice(q, 1);
else {
if (o != null && p.length + 1 >= o) return p.join(" ");
p.push(n);
}
return p.join(" ");
}
var j = { esc: b, codificar: e, decodificar: f, html: g, posicionar: h, alternar: i, corSegura: d };
var k = false;
j.ligar = function (m) {
m = m || (typeof document !== "undefined" ? document : null);
if (!m || k) return false;
k = true;
try { m.documentElement.classList.add("gt-ativo"); } catch (A) {}
var n = m.defaultView || a;
var o = null, p = null, q = null, r = false, s = null;
function t() {
if (o && o.parentNode) return o;
o = m.createElement("div");
o.id = "gt-tip"; o.className = "gt-tip"; o.setAttribute("role", "tooltip"); o.hidden = true;
m.body.appendChild(o);
return o;
}
function u(A) { return A && A.closest ? A.closest("[data-gt]") : null; }
function v() {
if (s) { n.clearTimeout(s); s = null; }
if (o) o.hidden = true;
if (p) { try { p.removeAttribute("aria-describedby"); } catch (A) {} }
p = null;
}
function w(A, B, C) {
var D = f(A.getAttribute("data-gt"));
if (!D) return;
var E = t();
if (p !== A) {
E.innerHTML = g(D);
if (p) { try { p.removeAttribute("aria-describedby"); } catch (G) {} }
try { A.setAttribute("aria-describedby", "gt-tip"); } catch (G) {}
p = A;
}
E.hidden = false;
var F = h(B, C, E.offsetWidth, E.offsetHeight, n.innerWidth || 1024, n.innerHeight || 768);
E.style.left = F.x + "px"; E.style.top = F.y + "px";
}
function x(A) {
var B = A.getBoundingClientRect();
return { x: B.left + B.width / 2, y: B.top + Math.min(B.height / 2, 24) };
}
function y(A, B) {
var C = A && A.getAttribute ? A.getAttribute("data-gt-k") : null;
if (!C) return;
var D = A.closest("[data-gt-grafico]") || A.parentNode;
if (!D || !D.querySelectorAll) return;
var E = D.querySelectorAll("[data-gt-k]");
for (var F = 0; F < E.length; F++) {
if (B && E[F].getAttribute("data-gt-k") === C) E[F].classList.add("gt-hl");
else E[F].classList.remove("gt-hl");
}
if (B) D.classList.add("gt-tem-hl"); else D.classList.remove("gt-tem-hl");
}
m.addEventListener("pointermove", function (A) {
if (A.pointerType === "touch") return;
var B = u(A.target);
if (!B) { if (p && !(m.activeElement && m.activeElement === p)) v(); return; }
w(B, A.clientX, A.clientY);
}, true);
function z(A, B) {
var C = A && A.closest ? A.closest("[data-gt-serie-bt]") : null;
if (!C) return;
var D = C.closest("[data-gt-grafico]");
if (!D) return;
if (B) D.setAttribute("data-foco", C.getAttribute("data-gt-serie-bt")); else D.removeAttribute("data-foco");
}
m.addEventListener("pointerover", function (A) {
if (A.pointerType === "touch") return;
var B = A.target && A.target.closest ? A.target.closest("[data-gt-k]") : null;
if (B) y(B, true);
z(A.target, true);
}, true);
m.addEventListener("pointerout", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-gt-k]") : null;
if (B) y(B, false);
z(A.target, false);
if (A.pointerType !== "touch" && u(A.target) && !u(A.relatedTarget)) v();
}, true);
m.addEventListener("focusin", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-gt-k]") : null;
if (B) y(B, true);
z(A.target, true);
var C = u(A.target);
if (!C) return;
var D = x(C); w(C, D.x, D.y);
});
m.addEventListener("focusout", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-gt-k]") : null;
if (B) y(B, false);
z(A.target, false);
if (u(A.target)) v();
});
m.addEventListener("keydown", function (A) {
if (A.key === "Escape" && p) { v(); return; }
if ((A.key === "Enter" || A.key === " ") && A.target && A.target.hasAttribute && A.target.hasAttribute("data-gt") && (A.target.hasAttribute("data-gacao") || A.target.hasAttribute("data-view"))) {
A.preventDefault();
A.target.dispatchEvent(new n.MouseEvent("click", { bubbles: true, cancelable: true }));
}
});
m.addEventListener("pointerdown", function (A) {
if (A.pointerType !== "touch") return;
var B = u(A.target);
if (!B) { v(); q = null; return; }
if (q === B) { r = false; return; }
q = B; r = B.hasAttribute("data-gacao") || B.hasAttribute("data-view");
w(B, A.clientX, A.clientY);
if (s) n.clearTimeout(s);
s = n.setTimeout(function () { v(); q = null; }, 4500);
}, true);
m.addEventListener("click", function (A) {
if (!r) return;
r = false;
if (u(A.target)) { A.stopPropagation(); A.preventDefault(); }
}, true);
m.addEventListener("click", function (A) {
var B = A.target && A.target.closest ? A.target.closest("[data-gt-serie-bt]") : null;
if (!B) return;
var C = B.closest("[data-gt-grafico]");
if (!C) return;
var D = B.getAttribute("data-gt-serie-bt");
var E = C.querySelectorAll("[data-gt-serie-bt]").length;
var F = i(C.getAttribute("data-off") || "", D, E);
if (F) C.setAttribute("data-off", F); else C.removeAttribute("data-off");
var G = C.querySelectorAll("[data-gt-serie-bt]");
for (var H = 0; H < G.length; H++) {
var I = (" " + F + " ").indexOf(" " + G[H].getAttribute("data-gt-serie-bt") + " ") < 0;
G[H].setAttribute("aria-pressed", I ? "true" : "false");
}
v();
});
return true;
};
a.GrafTip = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
if (typeof document !== "undefined" && document.addEventListener) {
var l = function () { try { j.ligar(document); } catch (m) {} };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", l); else l();
}
})(typeof window !== "undefined" ? window : this);
