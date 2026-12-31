/*RA:d7098e3bbce35e0f6de9688a8785c992:11c10d7c19f35b21e1bb2ddf8e1fcd65*/
(function (a) {
"use strict";
var b = 8;
var c = { x: "#e03c31", y: "#2ea043", z: "#1f6feb" };
var d = { x: "X (lado)", y: "Y (sobe/desce)", z: "Z (frente/trás)" };
var e = ["x", "z", "y"];
var f = { x: { x: 1, y: 0, z: 0 }, y: { x: 0, y: 1, z: 0 }, z: { x: 0, y: 0, z: 1 } };
function g(r) { return typeof r === "number" && isFinite(r); }
function h(r, s) { return r.x * s.x + r.y * s.y; }
function i(r) { return Math.sqrt(h(r, r)); }
function j(r, s) {
if (!r || !s || i(r) < b) return null;
var t = [], u = i(r), v = -1;
["x", "z", "y"].forEach(function (y) {
var z = s[y]; if (!z || !g(z.x) || !g(z.y)) return;
var A = i(z); if (A < 1e-6) return;
var B = Math.abs(h(r, z)) / (u * A);
t.push({ k: y, c: B, L: A }); if (B > v) v = B;
});
var w = null, x = -1;
t.forEach(function (y) { if (y.c >= v - 0.05 && y.L > x) { x = y.L; w = y.k; } });
return w;
}
function k(r, s) {
if (!r || !s) return 0; var t = h(s, s); if (!(t > 1e-12)) return 0;
return h(r, s) / t;
}
function l(r) { var s = e.indexOf(r); return e[(s + 1) % e.length]; }
function m(r, s) {
var t = r(s.x, s.y, s.z); if (!t) return null;
var u = 0.05;
function v(w) { var x = r(s.x + w.x * u, s.y + w.y * u, s.z + w.z * u); return x ? { x: (x.x - t.x) / u, y: (x.y - t.y) / u } : null; }
return { x: v(f.x), y: v(f.y), z: v(f.z) };
}
function n(r, s) {
var t = f[s]; if (!t || !r) return { x: 0, y: 0, z: 0 };
var u = r.x * t.x + r.y * t.y + r.z * t.z;
return { x: t.x * u, y: t.y * u, z: t.z * u };
}
var o = null;
function p() { if (o) o.style.display = "none"; }
function q(r, s, t, u) {
var v = a.BIM, w = a.document; if (!w || !v || !v.telaDe || !c[r]) return;
var x = v.telaDe(s.x, s.y, s.z), y = v.telaDe(t.x, t.y, t.z); if (!x || !y) return;
if (!o) {
o = w.createElementNS("http://www.w3.org/2000/svg", "svg"); o.setAttribute("data-bim", "eixo-guia");
o.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:62;overflow:visible";
o.innerHTML = '<line stroke-width="3" stroke-linecap="round"></line><circle r="4"></circle><text font-size="12" font-weight="700" font-family="sans-serif"></text>';
w.body.appendChild(o);
}
var z = o.childNodes[0], A = o.childNodes[1], B = o.childNodes[2];
z.setAttribute("x1", x.x); z.setAttribute("y1", x.y); z.setAttribute("x2", y.x); z.setAttribute("y2", y.y); z.setAttribute("stroke", c[r]);
A.setAttribute("cx", x.x); A.setAttribute("cy", x.y); A.setAttribute("fill", c[r]);
B.setAttribute("x", y.x + 8); B.setAttribute("y", y.y - 8); B.setAttribute("fill", c[r]);
B.textContent = r.toUpperCase() + " " + (Math.round(Math.abs(u) * 1000) / 10) + " cm";
o.setAttribute("data-eixo", r); o.setAttribute("data-m", String(Math.round(u * 10000) / 10000));
o.style.display = "block";
}
a.BimEixo = { LIMIAR_PX: b, COR: c, NOME: d, ORDEM: e, UNIT: f, escolher: j, distancia: k, proximo: l, vetores: m, travar: n, mostrarGuia: q, esconderGuia: p };
if (typeof module !== "undefined" && module.exports) module.exports = a.BimEixo;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
