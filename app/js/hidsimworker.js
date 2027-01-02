/*RA:31fe322f0181314527ecaa43fafb2aca:02f3a555287f740f439d9430cd5796f6*/
(function () {
"use strict";
if (typeof importScripts !== "function") return;
importScripts("hidsimcena.js", "hidsimfluido.js");
var a = null, b = 0, c = [];
function d(e) {
var f = a.nx, g = a.ny, h = (a.x1 - a.x0) / f, i = new Uint8Array(f * g), j, k, l, m, n, o = []; c = [];
for (k = 0; k < g; k++) for (j = 0; j < f; j++) { var p = Math.floor(j / 2), q = Math.floor(k / 2); i[k * f + j] = p === 0 || q === 0 || p === f / 2 - 1 || e.solido(a.x0 + (p + 0.5) * 2 * h, a.y0 + (q + 0.5) * 2 * h) ? 0 : 1; }
for (n = 0; n < 4; n++) { o = []; for (k = 1; k < g - 1; k++) for (j = 1; j < f - 1; j++) { l = k * f + j; if (i[l]) continue; m = []; if (i[l - 1]) m.push(l - 1); if (i[l + 1]) m.push(l + 1); if (!m.length) { if (i[l + f]) m.push(l + f); if (i[l - f]) m.push(l - f); } if (m.length) o.push([l, m]); } o.forEach(function (r) { i[r[0]] = 1; c.push(r); }); }
}
self.onmessage = function (e) {
var f = e.data || {}, g, h;
if (f.criar) { var i = HidSimCena.plano(f.criar.geo, f.criar.h); i.oleo = f.criar.oleo; a = HidSimFluido.criar(i); b = f.criar.n; d(i); }
if (!a) return;
if (f.passo) { if (f.passo > 1 / 30) { a.passo(f.passo / 2, f.c); a.passo(f.passo / 2, f.c); } else a.passo(f.passo, f.c); }
h = new Uint8Array(a.campo.length); for (g = 0; g < h.length; g++) h[g] = Math.max(0, Math.min(255, a.campo[g] * 255));
for (g = 0; g < c.length; g++) { var j = c[g], k, l, m; for (k = 0; k < 4; k++) { l = 0; for (m = 0; m < j[1].length; m++) l += h[j[1][m] * 4 + k]; h[j[0] * 4 + k] = l / j[1].length; } }
self.postMessage({ n: b, nx: a.nx, ny: a.ny, x0: a.x0, y0: a.y0, x1: a.x1, y1: a.y1, campo: h, topo: new Float32Array(a.topo), espuma: new Float32Array(a.espuma), conta: a.contar() }, [h.buffer]);
};
})();
