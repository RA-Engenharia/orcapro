/*RA:670f676ae06a71b368401a2e1be945a8:617e9ffc8a86f15580a48cf026aca5ba*/
(function () {
"use strict";
if (typeof importScripts !== "function") return;
importScripts("panotextura.js");
self.onmessage = function (a) {
var b = (a.data || {}).t, c = b === "amassado" ? PanoTextura.amassado() : PanoTextura.mapas(b), d = [];
if (!c) { self.postMessage({ t: b, mapas: null }); return; }
PanoTextura.solta(b);
if (c.cor) d.push(c.cor.buffer); d.push(c.normal.buffer); self.postMessage({ t: b, mapas: c }, d);
};
})();
