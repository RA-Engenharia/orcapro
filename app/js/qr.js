/*RA:14218efd8fec777f71df8e9498fc5565:20bb692a0bfaf1d5f629dec2947a6bd5*/
(function () {
"use strict";
var a = (typeof qrcode !== "undefined") ? qrcode
: (typeof window !== "undefined" && window.qrcode) ? window.qrcode : null;
var b = {
_setLib: function (c) { a = c; },
svg: function (c, d) {
if (!c || !a) return "";
d = d || {};
var e = d.tamanhoPx || 96;
var f = (d.margemModulos == null) ? 4 : d.margemModulos;
var g;
try {
g = a(0, d.correcao || "M");
g.addData(String(c));
g.make();
} catch (m) { return ""; }
var h = g.getModuleCount();
var i = h + f * 2;
var j = "";
for (var k = 0; k < h; k++) {
for (var l = 0; l < h; l++) {
if (g.isDark(k, l)) j += "M" + (l + f) + " " + (k + f) + "h1v1h-1z";
}
}
return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + i + " " + i + '" width="' + e + '" height="' + e + '" shape-rendering="crispEdges" role="img" aria-label="QR code">' +
'<rect width="' + i + '" height="' + i + '" fill="#fff"/>' +
'<path d="' + j + '" fill="#000"/></svg>';
},
blocoImpresso: function (c, d) {
var e = b.svg(c, { tamanhoPx: 88 });
if (!e) return "";
var f = true;
try { if (typeof Empresa !== "undefined" && Empresa.docsCfg) f = Empresa.docsCfg().creditos; } catch (g) {}
return '<div class="qr-verif" style="display:flex;align-items:center;gap:10px;margin-top:14px;padding:10px 12px;border:1px solid #d8e0ea;border-radius:8px;page-break-inside:avoid">' +
e +
'<div style="font-size:10px;color:#5a6b7b;line-height:1.5"><b style="color:#14202e;font-size:11px">Verificação digital</b><br>' +
(d || "Escaneie para acompanhar esta obra no Portal do Cliente.") +
(f ? '<br><span style="word-break:break-all">' + String(c).replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span>" : "") + "</div></div>";
}
};
if (typeof window !== "undefined") window.QR = b;
if (typeof module !== "undefined" && module.exports) module.exports = b;
})();
