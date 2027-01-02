/*RA:1f3c628ae93e63136e16efde90ef07de:211d1ce7b5e2d55cd1580458ce542a3c*/
(function () {
"use strict";
if (typeof importScripts !== "function") return;
var a = /[?&]v=([^&]+)/.exec(String(self.location && self.location.search || ""));
importScripts("plantafoto.js" + (a ? "?v=" + a[1] : ""));
function b(c, d) { var e; if (c && c.buffer && c.BYTES_PER_ELEMENT) { if (d.indexOf(c.buffer) < 0) d.push(c.buffer); } else if (c && typeof c === "object") for (e in c) if (e !== "lista") b(c[e], d); return d; }
self.onmessage = function (c) {
var d = c.data || {}, e; try { e = PlantaFoto.pacote(d.id, d.o, d.parte, d.nivel); self.postMessage({ k: d.k, D: e }, b(e, [])); } catch (f) { self.postMessage({ k: d.k, erro: String(f && f.message || f) }); }
};
})();
