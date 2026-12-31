/*RA:09dc6df62af351a11d20e87c526aff5c:6416d2d79ff1da6a67969fa129c41c4c*/
(function (a) {
"use strict";
function b(h) { return Array.isArray(h) ? h : []; }
function c(h) { return typeof h === "number" && isFinite(h); }
function d(h, i) { return (Math.round(h * Math.pow(10, i)) / Math.pow(10, i)).toFixed(i); }
function e(h) { return String(h).replace(/[\s;]/g, "_"); }
function f(h, i) {
i = i || {}; var j = [];
if (!h || !h.ok || !b(h.listaTrechos).length) return { ok: false, motivo: "Sem calculo da galeria: calcule antes de exportar para o SWMM.", avisos: j };
var k = h.listaTrechos, l = h.listaNos, m = {}, n = {}, o = {};
l.forEach(function (r) { o[r.id] = []; });
k.forEach(function (r) { n[r.de] = r; o[r.para].push(r); });
l.forEach(function (r) {
var s = [], t = n[r.id]; if (t) s.push(t.cotaFundoMont); o[r.id].forEach(function (u) { s.push(u.cotaFundoJus); });
if (!s.length) s.push(r.cotaFundoSaida); m[r.id] = Math.min.apply(null, s);
});
var p = [];
p.push("[TITLE]", ";;Galeria de aguas pluviais exportada pelo NativBIM Infra (INF-6): " + e(i.nome || "galeria"), ";;Vazao de projeto de cada trecho aplicada como vazao constante; escoamento permanente por onda cinematica.", "");
p.push("[OPTIONS]", "FLOW_UNITS             CMS", "INFILTRATION           HORTON", "FLOW_ROUTING           KINWAVE", "LINK_OFFSETS           DEPTH", "START_DATE             01/01/2026", "START_TIME             00:00:00", "REPORT_START_DATE      01/01/2026", "REPORT_START_TIME      00:00:00",
"END_DATE               01/01/2026", "END_TIME               06:00:00", "SWEEP_START            01/01", "SWEEP_END              12/31", "DRY_DAYS               0", "REPORT_STEP            00:15:00", "WET_STEP               00:05:00", "DRY_STEP               01:00:00", "ROUTING_STEP           0:00:30", "ALLOW_PONDING          NO", "MIN_SLOPE              0", "");
p.push("[JUNCTIONS]", ";;Name           Elevation  MaxDepth   InitDepth  SurDepth   Aponded");
l.forEach(function (r) { if (r.tipo === "exutorio") return; var s = Math.max(0.01, r.cota - m[r.id]); p.push(e(r.id) + "  " + d(m[r.id], 4) + "  " + d(s, 4) + "  0  0  0"); });
p.push("", "[OUTFALLS]", ";;Name           Elevation  Type       Stage Data       Gated");
l.forEach(function (r) { if (r.tipo === "exutorio") p.push(e(r.id) + "  " + d(m[r.id], 4) + "  FREE  " + "  NO"); });
p.push("", "[CONDUITS]", ";;Name           From Node  To Node    Length     Roughness  InOffset   OutOffset  InitFlow   MaxFlow");
k.forEach(function (r) { p.push(e(r.id) + "  " + e(r.de) + "  " + e(r.para) + "  " + d(r.comp, 3) + "  " + d(r.n, 4) + "  " + d(r.cotaFundoMont - m[r.de], 4) + "  " + d(r.cotaFundoJus - m[r.para], 4) + "  0  0"); });
p.push("", "[XSECTIONS]", ";;Link           Shape        Geom1      Geom2      Geom3      Geom4      Barrels");
k.forEach(function (r) { if (r.forma === "retangular") p.push(e(r.id) + "  RECT_CLOSED  " + d(r.diam / 1000, 4) + "  " + d(r.B, 4) + "  0  0  1"); else p.push(e(r.id) + "  CIRCULAR  " + d(r.diam / 1000, 4) + "  0  0  0  1"); });
p.push("", "[INFLOWS]", ";;Node           Constituent  Time Series  Type  Mfactor  Sfactor  Baseline  Pattern");
var q = 0;
l.forEach(function (r) {
if (r.tipo === "exutorio") return; var s = n[r.id]; if (!s) return;
var t = s.qIni != null ? s.qIni : s.qFim; o[r.id].forEach(function (u) { t -= u.qFim; });
if (t < -1e-9) { j.push("PV " + r.id + ": a vazao de projeto do trecho " + s.id + " (" + d(s.qIni != null ? s.qIni : s.qFim, 4) + " m3/s) e menor que a soma das chegadas: inflow truncado em zero, o SWMM leva a soma das chegadas."); t = 0; }
if (t > 0) { p.push(e(r.id) + "  FLOW  \"\"  FLOW  1.0  1.0  " + d(t, 6)); q++; }
});
p.push("", "[REPORT]", "INPUT      NO", "CONTROLS   NO", "SUBCATCHMENTS NONE", "NODES ALL", "LINKS ALL", "", "[COORDINATES]", ";;Node           X-Coord            Y-Coord");
l.forEach(function (r) { p.push(e(r.id) + "  " + d(r.x, 3) + "  " + d(r.z, 3)); });
p.push("");
return { ok: true, inp: p.join("\r\n"), avisos: j, resumo: { nos: l.length, trechos: k.length, inflows: q } };
}
var g = { VERSAO: 1, exportar: f };
a.InfDrenInp = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
