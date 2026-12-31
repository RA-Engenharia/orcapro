/*RA:994232edca68a5277d99fdb22774cd1a:5f80c3fe6858330b1dfc69958e960138*/
(function (a) {
"use strict";
var b = 200, c = 140;
function d(p) { return '<path d="' + p + '"/>'; }
function e(p, q, r, s) { return "M" + p + " " + q + "L" + r + " " + s; }
var f = {
porticoTrelicado: function () {
var p = "", q, r;
function s(u) { return u <= 100 ? 46 - (u - 18) * 28 / 82 : 18 + (u - 100) * 28 / 82; }
function t(u) { return s(u) + 12; }
[[18, 36], [164, 182]].forEach(function (u) {
p += e(u[0], 130, u[0], 46) + e(u[1], 130, u[1], t(u[1] === 36 ? 36 : 164));
for (q = 0; q < 6; q++) { var v = 130 - q * 14, w = v - 14; p += e(u[0], v, u[1], w) + e(u[1], v, u[0], w) + e(u[0], w, u[1], w); }
});
p += "M18 46L100 18L182 46" + "M36 " + t(36) + "L100 " + t(100) + "L164 " + t(164);
for (q = 0; q <= 8; q++) { r = 36 + q * 16; p += e(r, s(r), r, t(r)); if (q < 8) p += e(r, t(r), r + 16, s(r + 16)); }
p += e(8, 130, 46, 130) + e(154, 130, 192, 130);
return d(p);
},
tesoura: function () {
var p = e(10, 110, 190, 110) + "M10 110L100 36L190 110", q;
function r(u) { return 110 - (u <= 100 ? (u - 10) : (190 - u)) * 74 / 90; }
var s = [10, 32.5, 55, 77.5, 100];
for (q = 1; q < s.length; q++) p += e(s[q], 110, s[q], r(s[q])) + e(s[q - 1], 110, s[q], r(s[q]));
for (q = 0; q < s.length - 1; q++) { var t = 200 - s[q]; p += e(t, 110, t, r(t)) + e(t, 110, 200 - s[q + 1], r(200 - s[q + 1])); }
p += e(4, 118, 26, 118) + e(174, 118, 196, 118);
return d(p);
},
perfilI: function () {
return d("M52 22H148V40H112V100H148V118H52V100H88V40H52Z") + d(e(160, 22, 160, 118) + e(154, 22, 166, 22) + e(154, 118, 166, 118)) + d(e(52, 128, 148, 128) + e(52, 123, 52, 133) + e(148, 123, 148, 133));
},
perfilU: function () {
return d("M140 30H66V110H140") + d("M140 30V42M140 110V98") + d(e(66, 30, 66, 110) + e(52, 30, 52, 110) + e(46, 30, 58, 30) + e(46, 110, 58, 110)) + d(e(66, 122, 140, 122) + e(66, 117, 66, 127) + e(140, 117, 140, 127));
},
cantoneira: function () {
return d("M56 24H76V96H148V116H56Z") + '<circle cx="66" cy="100" r="4"/>' + d(e(56, 130, 148, 130) + e(56, 125, 56, 135) + e(148, 125, 148, 135)) + d(e(40, 24, 40, 116) + e(35, 24, 45, 24) + e(35, 116, 45, 116));
},
escada: function () {
var p = e(30, 130, 120, 20) + e(54, 130, 144, 20) + e(10, 130, 74, 130), q;
for (q = 0; q <= 8; q++) { var r = 130 - 110 * q / 8, s = 30 + 90 * q / 8; p += e(s, r, s + 24, r); }
p += e(120, 20, 150, 20) + e(144, 20, 144, 36);
return d(p);
},
guardaCorpo: function () {
var p = e(10, 40, 190, 40) + e(10, 76, 190, 76) + e(10, 104, 190, 104) + e(4, 120, 196, 120), q;
for (q = 0; q < 6; q++) { var r = 20 + q * 32; p += e(r, 112, r, 36) + e(r - 6, 112, r + 6, 112); }
return d(p);
},
galpaoIso: function () {
var p = e(30, 92, 100, 128) + e(100, 128, 170, 92) + e(100, 128, 100, 92) + e(170, 92, 170, 56) + e(30, 92, 30, 56), q;
p += e(30, 56, 100, 92) + e(100, 92, 170, 56) + e(170, 56, 100, 20) + e(100, 20, 30, 56);
p += e(30, 56, 65, 60) + e(65, 60, 100, 92) + e(65, 60, 135, 24) + e(135, 24, 170, 56) + e(135, 24, 100, 20);
[0.33, 0.66].forEach(function (t) { p += e(100 - 35 * t, 92 - 32 * t, 170 - 35 * t, 56 - 32 * t); });
for (q = 1; q <= 5; q++) { var r = q / 6, s = 100 + 70 * r; p += e(s, 92 - 36 * r, s - 35, 60 - 36 * r) + e(s, 128 - 36 * r, s, 92 - 36 * r); }
return d(p);
}
};
var g = Object.keys(f);
function h(p) {
var q = f[p]; if (!q) return "";
var r = q().replace(/d="([^"]*)"/g, function (s, t) { return 'd="' + t.replace(/\s+/g, " ").trim() + '"'; });
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + b + " " + c + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" data-fm="' + p + '">' + r + "</svg>";
}
function i(p) {
if (p == null) return Math.random;
var q = ((((p >>> 0) * 40503 + 12345) >>> 0) ^ 0x9e3779b9) >>> 0 || 1;
var r = function () { q ^= q << 13; q >>>= 0; q ^= q >>> 17; q ^= q << 5; q >>>= 0; return q / 4294967296; };
for (var s = 0; s < 12; s++) r();
return r;
}
function j(p, q) { for (var r = p.length - 1; r > 0; r--) { var s = Math.floor(q() * (r + 1)), t = p[r]; p[r] = p[s]; p[s] = t; } return p; }
function k(p) {
p = p || {};
var q = i(p.semente), r = Math.max(5, Math.min(8, Math.round(p.n != null ? p.n : 5 + Math.floor(q() * 4))));
var s = j(g.slice(), q), t = [], u, v;
for (u = 0; u < 4; u++) for (v = 0; v < 3; v++) t.push([u, v]);
j(t, q);
var w = [];
for (u = 0; u < r; u++) {
var x = t[u], y = 0.7 + q() * 0.9;
w.push({
tipo: s[u % s.length],
x: Math.round(((x[0] + 0.15 + q() * 0.7) / 4) * 1000) / 10,
y: Math.round(((x[1] + 0.15 + q() * 0.7) / 3) * 1000) / 10,
escala: Math.round(y * 100) / 100,
rot: Math.round((q() * 50 - 25) * 10) / 10,
op: Math.round((0.12 + q() * 0.06) * 1000) / 1000,
dx: Math.round((q() * 50 - 25)), dy: Math.round((q() * 40 - 20)), dr: Math.round((q() * 10 - 5) * 10) / 10,
dur: Math.round(50 + q() * 60),
atraso: -Math.round(q() * 60)
});
}
return w;
}
var l = ".fm-hosp{position:relative;isolation:isolate}.fm-hosp>*:not(.fm-fundo){position:relative;z-index:1}" +
".fm-fundo{position:absolute;left:0;top:0;right:0;bottom:0;overflow:hidden;pointer-events:none;z-index:0;color:var(--aco,#0d6ebd)}" +
".fm-el{position:absolute;display:block;pointer-events:none;will-change:transform;animation:fm-deriva var(--dur,70s) ease-in-out var(--atraso,0s) infinite alternate}" +
".fm-el svg{display:block;width:100%;height:auto;overflow:visible}" +
"@keyframes fm-deriva{from{transform:translate(-50%,-50%) rotate(var(--rot,0deg)) translate(0,0)}to{transform:translate(-50%,-50%) rotate(calc(var(--rot,0deg) + var(--dr,3deg))) translate(var(--dx,12px),var(--dy,8px))}}" +
"@media (prefers-reduced-motion:reduce){.fm-el{animation:none;transform:translate(-50%,-50%) rotate(var(--rot,0deg))}}" +
".fm-fundo.fm-parado .fm-el{animation:none;transform:translate(-50%,-50%) rotate(var(--rot,0deg))}";
function m(p) { try { if (!p || p.getElementById("fm-css")) return; var q = p.createElement("style"); q.id = "fm-css"; q.textContent = l; p.head.appendChild(q); } catch (r) {} }
function n(p, q) {
q = q || {};
var r = typeof document !== "undefined" ? document : null;
if (typeof p === "string" && r) p = r.querySelector(p);
if (!p || !r) return { elemento: null, composicao: [], remover: function () {}, parar: function () {} };
m(r);
var s = k({ n: q.n, semente: q.semente }), t = r.createElement("div");
t.className = "fm-fundo" + (q.semMovimento ? " fm-parado" : ""); t.setAttribute("aria-hidden", "true"); t.setAttribute("data-fundo-metal", String(s.length));
var u = 170;
t.innerHTML = s.map(function (v) {
return '<span class="fm-el" style="left:' + v.x + "%;top:" + v.y + "%;width:" + Math.round(u * v.escala) + "px;opacity:" + v.op + ";--rot:" + v.rot + "deg;--dr:" + v.dr + "deg;--dx:" + v.dx + "px;--dy:" + v.dy + "px;--dur:" + v.dur + "s;--atraso:" + v.atraso + 's">' + h(v.tipo) + "</span>";
}).join("");
if (p.classList) p.classList.add("fm-hosp");
p.insertBefore(t, p.firstChild);
return {
elemento: t, composicao: s,
parar: function () { try { t.classList.add("fm-parado"); } catch (v) {} },
remover: function () { try { if (t.parentNode) t.parentNode.removeChild(t); if (p.classList) p.classList.remove("fm-hosp"); } catch (v) {} }
};
}
var o = { montar: n, compor: k, svg: h, TIPOS: g, CSS: l };
a.FundoMetal = o;
if (typeof module !== "undefined" && module.exports) module.exports = o;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
