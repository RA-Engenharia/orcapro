/*RA:3005aa57bc2411590d5ab3010ef4cb82:0118707b99207342a510d864f316e301*/
(function (a) {
"use strict";
function b() { return { apar: "real", paredes: "normal", ferro: false, fund: "normal", catFora: {}, sisFora: {}, pecas: {}, iso: "", tags: false }; }
function c(g) {
function h(i) { return Object.keys(i).some(function (j) { return !!i[j]; }); }
return !!g && (g.apar !== "real" || g.paredes !== "normal" || g.ferro || g.fund !== "normal" || !!g.iso || !!g.tags || h(g.catFora) || h(g.sisFora) || h(g.pecas));
}
function d(g, h, i) {
var j = {};
(h || []).forEach(function (k) {
if (!k || !k.uid) return;
var l = i(k) || {}, m = k.uid, n = "";
if (g.iso && m !== g.iso) n = "oculta";
else if (g.pecas[m]) n = g.pecas[m];
else if (g.catFora[l.cat]) n = "oculta";
else if (l.inst && l.sis && g.sisFora[l.sis]) n = "oculta";
else if (g.fund === "so" && l.cat !== "fundacoes") n = "oculta";
else if (g.fund === "oculta" && l.cat === "fundacoes") n = "oculta";
else if (g.tags && l.cat === "fundacoes") n = "oculta";
else if (l.parede && g.paredes !== "normal") n = g.paredes === "oculta" ? "oculta" : (g.tags ? "fantasma" : "transparente");
else if (g.tags && !l.inst) n = "fantasma";
else if (g.apar === "raiox" && !l.inst) n = "fantasma";
if (n) j[m] = n;
});
return j;
}
function e(g, h, i) { if (g.pecas[h] === i) delete g.pecas[h]; else g.pecas[h] = i; return g; }
var f = { novo: b, ligado: c, mapa: d, alternarPeca: e };
a.RvVer = f;
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
