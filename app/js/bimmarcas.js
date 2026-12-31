/*RA:b023e266336c4b9f097c4007292d28a6:6ffc3e99f08f068888aa2f7cbed4329a*/
(function (a) {
"use strict";
var b = {}, c = null, d = "bim-marcas";
function e(k) { return Array.isArray(k) ? k : []; }
function f(k) { return String(k == null ? "" : k).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
var g = "#bim-marcas{position:fixed;inset:0;pointer-events:none;z-index:90}#bim-marcas div{position:absolute;display:flex;align-items:center;gap:4px;transform:translate(-10px,-50%);white-space:nowrap;font-size:12px}#bim-marcas i{box-sizing:border-box;width:20px;height:20px;border-radius:50%;border:3px solid #fff;background:#1f7a3a;box-shadow:0 0 0 1.5px #1a1a1a}#bim-marcas .falta i{background:#c25e00}#bim-marcas span{background:#fff;color:#1a1a1a;border:1px solid #1a1a1a;border-radius:4px;padding:1px 6px}";
function h() {
var k = a.Bim2D, l = null; try { l = e(k && k.plantasAbertas ? k.plantasAbertas() : []).filter(function (q) { return k.visivel(q); })[0] || null; } catch (q) { l = null; }
if (l == null) return function (q) { var r = a.BIM && a.BIM.telaDe ? a.BIM.telaDe(q.x, q.y || 0, q.z) : null; return r && !r.atras ? r : null; };
var m = k._cache[l], n = m && m.svg, o = n && n.getScreenCTM ? n.getScreenCTM() : null, p = n && n.getBoundingClientRect(); if (!o) return null;
return function (q) { var r = o.a * q.x + o.c * q.z + o.e, s = o.b * q.x + o.d * q.z + o.f; return r < p.left || r > p.right || s < p.top || s > p.bottom ? null : { x: r, y: s }; };
}
function i() {
var k = a.document, l = k && k.getElementById(d), m; if (!k || !k.body) return; try { m = h(); } catch (p) { m = null; }
if (!l) { if (!k.getElementById(d + "-css")) { var n = k.createElement("style"); n.id = d + "-css"; n.textContent = g; k.head.appendChild(n); } l = k.createElement("div"); l.id = d; l.setAttribute("aria-hidden", "true"); k.body.appendChild(l); }
var o = ""; if (m) Object.keys(b).forEach(function (p) { var q = []; try { q = e(b[p]()); } catch (r) { q = []; } q.forEach(function (r) { var s = m(r); if (s) o += '<div class="' + (r.ok ? "ok" : "falta") + '" style="left:' + Math.round(s.x) + "px;top:" + Math.round(s.y) + 'px"><i></i><span>' + f(r.t) + "</span></div>"; }); });
if (l._h !== o) { l._h = o; l.innerHTML = o; }
}
var j = {
mostrar: function (k, l) { b[k] = l; if (!a.document) return; i(); if (!c) c = setInterval(i, 120); },
esconder: function (k) { delete b[k]; if (Object.keys(b).length) { i(); return; } if (c) { clearInterval(c); c = null; } var l = a.document, m = l && l.getElementById(d); if (m) m.parentNode.removeChild(m); },
pintar: i
};
a.BimMarcas = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
