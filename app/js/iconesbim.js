/*RA:c6d27c59d570f058007f5150b62fe720:e7adacd84dffcc3e4382a6c24436d576*/
(function (a) {
"use strict";
var b = { a: "#ffffff", b: "#cbd8ea", c: "#7e97bc", v: "#5f7ca6", j: "#aeccfb", k: "#4c8df5", K: "#3a6cbe", s: "#eaf0f8", S: "#8fa6c8", e: "#4c8df5", E: "#4078d2", y: "#ffd21a", Y: "#d9ad00", r: "#ff7a72", g: "#2fd27a" };
var c = "abcjkK";
function d(o) { var p = o.toLowerCase(); return p === o ? o : p + "2"; }
function e(o) {
var p = o.split(/\s+/), q = +p[1], r = +p[2], s = +p[3];
return "M" + (q - s) + " " + r + "a" + s + " " + s + " 0 1 0 " + (2 * s) + " 0a" + s + " " + s + " 0 1 0 " + (-2 * s) + " 0z";
}
function f(o, p) {
var q = "", r = o.split("|"), s, t, u, v, w, x, y;
for (s = 0; s < r.length; s++) {
t = r[s].indexOf(":"); if (t < 0) continue;
u = r[s].slice(0, t);
v = r[s].slice(t + 1).split(";"); for (w = 0; w < v.length; w++) if (v[w].charAt(0) === "c") v[w] = e(v[w]);
v = v.join("");
if (/^[lt]/.test(u)) {
x = u.charAt(1) && u.charAt(1) !== "d" ? u.charAt(1) : "s"; if (!b[x]) continue;
q += '<path class="nb-l nb-l' + d(x) + '" fill="none" stroke="' + b[x] + '" stroke-width="' + (u.charAt(0) === "t" && !p ? 1 : 2) + '"' + (/d$/.test(u) ? ' stroke-dasharray="4 2"' : "") + ' d="' + v + '"/>';
continue;
}
x = u.charAt(0); if (!b[x]) continue;
y = (c.indexOf(x) >= 0 ? "nb-f " : "nb-t ") + "nb-" + d(x) + (u.charAt(1) === "h" ? " nb-h" : "");
q += '<path class="' + y + '" fill="' + b[x] + '" fill-rule="' + (x === "e" ? "nonzero" : "evenodd") + '" d="' + v + '"/>';
}
return q;
}
function g(o, p) { return !!p && Object.prototype.hasOwnProperty.call(o, p); }
function h() { return a.Icones27 || { G: {}, M: {}, D: {} }; }
var i = {}, j = null;
function k(o, p) {
var q = h(), r = p >= 28 ? ["G", "D", "M"] : p > 20 ? ["D", "G", "M"] : ["M", "G", "D"], s;
for (s = 0; s < 3; s++) if (q[r[s]] && g(q[r[s]], o)) return [r[s], r[s] === "G" ? 32 : r[s] === "D" ? 24 : 16, q[r[s]][o]];
return null;
}
function l(o, p) {
var q = h().CMD || {};
if (g(q, p) && k(q[p], 16)) return q[p];
if (k(o, 16)) return o;
q = h().NOME || {};
return g(q, o) && k(q[o], 16) ? q[o] : "";
}
var m = '<defs><linearGradient id="@a" gradientUnits="userSpaceOnUse" x1="317" y1="121.6" x2="317" y2="277.1"><stop offset="0" stop-color="#1d446f"/><stop offset="1" stop-color="#0b1d35"/></linearGradient><linearGradient id="@i" gradientUnits="userSpaceOnUse" x1="259.1" y1="92.6" x2="394.3" y2="83"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d9ec"/></linearGradient>' +
'<linearGradient id="@j" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="120.7" y2="282.6"><stop offset="0" stop-color="#947c17"/><stop offset="0.16" stop-color="#927c1a"/><stop offset="0.28" stop-color="#717930"/><stop offset="0.47" stop-color="#20713f"/><stop offset="0.59" stop-color="#176c58"/><stop offset="0.81" stop-color="#25588c"/><stop offset="0.97" stop-color="#295394"/><stop offset="1" stop-color="#295394"/></linearGradient>' +
'<linearGradient id="@k" gradientUnits="userSpaceOnUse" x1="278.4" y1="335.3" x2="220.5" y2="306.3"><stop offset="0" stop-color="#000a18" stop-opacity="0"/><stop offset="1" stop-color="#000a18" stop-opacity="0.72"/></linearGradient>' +
'<linearGradient id="@l" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="162.5" y2="458"><stop offset="0" stop-color="#1d446f"/><stop offset="1" stop-color="#0b1d35"/></linearGradient><linearGradient id="@m" gradientUnits="userSpaceOnUse" x1="104.6" y1="169.9" x2="239.8" y2="160.2"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c9d9ec"/></linearGradient>' +
'<linearGradient id="@n" gradientUnits="userSpaceOnUse" x1="201.2" y1="179.5" x2="201.2" y2="438.7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f3"/></linearGradient><linearGradient id="@o" gradientUnits="userSpaceOnUse" x1="355.7" y1="102.3" x2="355.7" y2="361.4"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dfe8f3"/></linearGradient>' +
'<linearGradient id="@p" gradientUnits="userSpaceOnUse" x1="201.2" y1="244.3" x2="160" y2="295.6"><stop offset="0" stop-color="#071529" stop-opacity="0.62"/><stop offset="0.35" stop-color="#071529" stop-opacity="0.26"/><stop offset="1" stop-color="#071529" stop-opacity="0"/></linearGradient>' +
'<linearGradient id="@b" gradientUnits="userSpaceOnUse" x1="201.2" y1="244.3" x2="149.7" y2="308.4"><stop offset="0" stop-color="#ffd528" stop-opacity="0.34"/><stop offset="1" stop-color="#ffd528" stop-opacity="0"/></linearGradient>' +
'<linearGradient id="@c" gradientUnits="userSpaceOnUse" x1="355.7" y1="296.6" x2="391.7" y2="251.8"><stop offset="0" stop-color="#071529" stop-opacity="0.4"/><stop offset="0.4" stop-color="#071529" stop-opacity="0.12"/><stop offset="1" stop-color="#071529" stop-opacity="0"/></linearGradient>' +
'<linearGradient id="@d" gradientUnits="userSpaceOnUse" x1="355.7" y1="296.6" x2="396.8" y2="245.4"><stop offset="0" stop-color="#468fff" stop-opacity="0.36"/><stop offset="1" stop-color="#468fff" stop-opacity="0"/></linearGradient>' +
'<linearGradient id="@e" gradientUnits="userSpaceOnUse" x1="162.5" y1="198.9" x2="252.9" y2="166.8"><stop offset="0" stop-color="#ffec9e"/><stop offset="1" stop-color="#ffe268"/></linearGradient>' +
'<linearGradient id="@f" gradientUnits="userSpaceOnUse" x1="175.7" y1="205.4" x2="133.8" y2="289.1"><stop offset="0" stop-color="#9e8419"/><stop offset="0.16" stop-color="#9c841b"/><stop offset="0.25" stop-color="#83822e"/><stop offset="0.44" stop-color="#327a42"/><stop offset="0.47" stop-color="#227944"/><stop offset="0.56" stop-color="#197556"/><stop offset="0.75" stop-color="#216488"/><stop offset="0.88" stop-color="#2b599d"/><stop offset="1" stop-color="#2b599e"/></linearGradient>' +
'<linearGradient id="@g" gradientUnits="userSpaceOnUse" x1="175.7" y1="205.4" x2="279.3" y2="412.7"><stop offset="0" stop-color="#ffd528"/><stop offset="0.16" stop-color="#fbd52c"/><stop offset="0.22" stop-color="#e5d341"/><stop offset="0.34" stop-color="#98cb5f"/><stop offset="0.47" stop-color="#37c36d"/><stop offset="0.5" stop-color="#2cc272"/><stop offset="0.66" stop-color="#29b2b4"/><stop offset="0.81" stop-color="#3f98f1"/><stop offset="0.91" stop-color="#468fff"/><stop offset="1" stop-color="#468fff"/></linearGradient>' +
'<linearGradient id="@h" gradientUnits="userSpaceOnUse" x1="214.3" y1="186.1" x2="182.3" y2="213.3"><stop offset="0" stop-color="#00101f" stop-opacity="0"/><stop offset="1" stop-color="#00101f" stop-opacity="0.17"/></linearGradient><linearGradient id="@q" x1=".1" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#1c4c80"/><stop offset="1" stop-color="#0a1d39"/></linearGradient>' +
'<radialGradient id="@r" cx=".74" cy=".16" r=".75"><stop offset="0" stop-color="#5fa8ef" stop-opacity="0.42"/><stop offset="1" stop-color="#5fa8ef" stop-opacity="0"/></radialGradient></defs><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@q)"/><rect x="6" y="6" width="500" height="500" rx="112" fill="url(#@r)"/>' +
'<polygon points="317,251.2 317,121.6 259.1,92.6 259.1,222.2" fill="url(#@a)" stroke="url(#@a)" stroke-width=".5" stroke-linejoin="round"/><polygon points="317,121.6 394.3,83 336.4,54 259.1,92.6" fill="url(#@i)" stroke="url(#@i)" stroke-width=".5" stroke-linejoin="round"/><polygon points="239.8,289.8 317,380.7 259.1,351.8 181.8,260.8" fill="url(#@j)" stroke="url(#@j)" stroke-width=".5" stroke-linejoin="round"/>' +
'<polygon points="239.8,289.8 317,380.7 259.1,351.8 181.8,260.8" fill="url(#@k)"/><polygon points="162.5,458 162.5,198.9 104.6,169.9 104.6,429" fill="url(#@l)" stroke="url(#@l)" stroke-width=".5" stroke-linejoin="round"/><polygon points="162.5,198.9 239.8,160.2 181.8,131.3 104.6,169.9" fill="url(#@m)" stroke="url(#@m)" stroke-width=".5" stroke-linejoin="round"/>' +
'<polygon points="162.5,458 239.8,419.4 239.8,289.8 162.5,198.9" fill="url(#@n)" stroke="url(#@n)" stroke-width=".5" stroke-linejoin="round"/><polygon points="317,251.2 394.3,342.1 394.3,83 317,121.6" fill="url(#@o)" stroke="url(#@o)" stroke-width=".5" stroke-linejoin="round"/><polygon points="162.5,198.9 239.8,289.8 239.8,400.4 162.5,309.4" fill="url(#@p)"/>' +
'<polygon points="162.5,198.9 239.8,289.8 239.8,400.4 162.5,309.4" fill="url(#@b)"/><polygon points="317,251.2 394.3,342.1 394.3,252.3 317,161.3" fill="url(#@c)"/><polygon points="317,251.2 394.3,342.1 394.3,252.3 317,161.3" fill="url(#@d)"/><polygon points="175.7,205.4 252.9,166.8 239.8,160.2 162.5,198.9" fill="url(#@e)" stroke="url(#@e)" stroke-width=".5" stroke-linejoin="round"/>' +
'<polygon points="175.7,205.4 330.2,387.3 317,380.7 162.5,198.9" fill="url(#@f)" stroke="url(#@f)" stroke-width=".5" stroke-linejoin="round"/><polygon points="175.7,205.4 252.9,166.8 407.4,348.7 330.2,387.3" fill="url(#@g)" stroke="url(#@g)" stroke-width=".5" stroke-linejoin="round"/><polygon points="175.7,205.4 252.9,166.8 407.4,348.7 330.2,387.3" fill="url(#@h)"/>';
var n = {
CORES: b,
desenhoDe: l,
svg: function (o, p, q) {
var r = p || 16, s = l(o, q); if (!s) return "";
var t = h(), u = k(s, r), v = u[1] === 32 && r <= 20, w = u[1] === 32 && g(t.FAGULHO, q), x = u[0] + s + (v ? "m" : "") + (w ? "+" : "");
if (j !== a.Icones27) { i = {}; j = a.Icones27; }
if (!i[x]) i[x] = f(u[2] + (w ? "|" + t.SELO_AUTO : ""), v);
return '<svg class="ic-svg ix-svg nb-svg' + (v ? " nb-meio" : "") + (r >= 24 ? " ix27" : "") + '" data-ic="' + o + '" data-ix="' + s + '" viewBox="0 0 ' + u[1] + " " + u[1] + '" width="' + r + '" height="' + r + '" fill="none" aria-hidden="true" style="flex:0 0 auto;background:none">' + i[x] + "</svg>";
},
get: function (o, p, q) {
var r = this.svg(o, p, q); if (r) return r;
if (!a.Icones || !a.Icones.solo) return "";
r = a.Icones.solo(o, p || 16);
return r ? r.replace('class="ic-svg"', 'class="ic-svg icx"') : "";
},
marca: function (o) {
var p = "nbm" + (this._seq = (this._seq || 0) + 1);
return '<svg class="nb-marca" viewBox="0 0 512 512" width="' + (o || 22) + '" height="' + (o || 22) + '" role="img" aria-label="NativBIM">' + m.replace(/@/g, p) + "</svg>";
},
marcaN: function () {
var o = "nbn" + (this._seq = (this._seq || 0) + 1);
return '<svg class="nb-n" viewBox="0 0 327.9 299.2" aria-hidden="true" style="height:.7em;width:.767em;display:inline-block;vertical-align:baseline;margin-right:.055em;overflow:visible"><defs><linearGradient id="' + o + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd528"/><stop offset=".16" stop-color="#fbd52c"/><stop offset=".34" stop-color="#98cb5f"/><stop offset=".48" stop-color="#37c36d"/><stop offset=".66" stop-color="#29b2b4"/><stop offset=".81" stop-color="#3f98f1"/><stop offset="1" stop-color="#468fff"/></linearGradient></defs>' +
'<path fill="currentColor" d="M0 0H109.3V299.2H0ZM218.6 0H327.9V299.2H218.6Z"/><path fill="url(#' + o + ')" d="M0 0H109.3L327.9 299.2H218.6Z"/></svg>';
}
};
a.IconesBim = n;
if (typeof module !== "undefined" && module.exports) module.exports = n;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
