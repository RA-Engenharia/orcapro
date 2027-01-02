/*RA:5c3d18ecb54713d11dbd47ae444f6c41:c718b0daed6dba92d9e73035b7276e22*/
(function (a) {
"use strict";
var b = { "ra-pais-palmeira-rafia": "palmeira-rafia", "ra-pais-areca": "areca-bambu", "ra-pais-fenix": "fenix", "ra-pais-reseda": "reseda", "ra-pais-ipe-jardim": "ipe-amarelo", "ra-pais-moreia": "moreia", "ra-pais-clusia": "clusia", "ra-pais-grama-esmeralda": "grama-esmeralda", "ra-pais-grama-amendoim": "grama-amendoim" };
function c(i, j) { var k = typeof i === "number" ? i : parseFloat(i); return isFinite(k) ? k : j; }
function d(i) { return Math.round(i * 10000) / 10000; }
function e(i) { var j = a.PlantaEspecies || (typeof require === "function" ? require("./plantaespecies.js") : null), k = Object.prototype.hasOwnProperty.call(b, i) ? b[i] : null; return k && j && j.liberada(k) ? "ra-planta-" + k : null; }
function f(i) { return (i || []).filter(function (j) { return j && e(j.famId); }); }
function g(i, j) {
var k = [], l = [], m = {}, n = 0; (i || []).forEach(function (o) { if (o) m[o.id] = 1; });
f(i).forEach(function (o) {
var p = null; try { p = j(o); } catch (H) { p = null; }
var q = p && c(p.Altura, 0), r = b[o.famId], s = /^grama-/.test(r), t = e(o.famId);
if (!p || (!s && !(q > 0)) || (s && !(c(p.Largura, 0) > 0 && c(p.Profundidade, 0) > 0))) { l.push({ id: o.id, motivo: "não consegui ler as medidas dela" }); return; }
n++;
if (s) { k.push({ op: "instancia", id: o.id, famId: t, tipoId: "a43", inst: { Comprimento: c(p.Largura), Largura: c(p.Profundidade) } }); return; }
var u = { Altura: q, Semente: c(p.Semente, 7) };
if (r !== "clusia") { k.push({ op: "instancia", id: o.id, famId: t, tipoId: "adulta", inst: u }); return; }
var v = c(p.Comprimento, 1), w = Math.max(1, Math.min(200, Math.round(v / (q * 0.5)))), x = v / w, y = Math.cos(c(o.rotY, 0)), z = Math.sin(c(o.rotY, 0)), A;
for (A = 0; A < w; A++) {
var B = (A + 0.5) * x - v / 2, C = d(c(o.x, 0) + B * y), D = d(c(o.z, 0) - B * z), E = { Altura: q, Semente: u.Semente + A * 3 };
if (!A) { k.push({ op: "instancia", id: o.id, famId: t, tipoId: "adulta", x: C, z: D, inst: E }); continue; }
var F = o.id + "-pe" + (A + 1); while (m[F]) F += "b"; m[F] = 1;
var G = { op: "familia", id: F, famId: t, tipoId: "adulta", x: C, y: c(o.y, 0), z: D, rotY: c(o.rotY, 0), inst: E }; if (o.nivelId) G.nivelId = o.nivelId; k.push(G);
}
});
return { ops: k, trocadas: n, ficam: l };
}
var h = { VERSAO: 1, MAPA: b, nova: e, antigas: f, plano: g };
a.PlantaTroca = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
