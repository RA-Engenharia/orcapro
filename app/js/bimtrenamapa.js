/*RA:96a2b02ef58397f51e77401d4248f3a4:e86af6d69870b0f1279f01194f7b36c7*/
(function (a) {
"use strict";
var b = {
google: "o 3D do Google", entorno: "a volumetria do entorno", terreno: "o terreno",
satelite: "a imagem de satélite", planta: "a planta do projeto", chao: "o plano do chão"
};
function c(j) {
var k = Array.isArray(j) ? j : [j];
for (var l = 0; l < k.length; l++) {
var m = String(k[l] == null ? "" : k[l]);
if (!m) continue;
if (m === "google-3d") return "google";
if (m === "entorno") return "entorno";
if (m === "local-relevo" || m === "local-levantamento" || m === "local-gramado") return "terreno";
if (m === "local-imagem") return "satelite";
if (m === "planta-imagem") return "planta";
}
return "";
}
function d(j, k) {
var l = j != null && isFinite(+j), m = k != null && isFinite(+k);
if (l && (!m || +j <= +k + Math.max(0.02, 0.002 * +k))) return "projeto";
if (m) return "mapa";
return "";
}
function e(j) { var k = [], l = {}; (j || []).forEach(function (m) { if (m && !l[m]) { l[m] = 1; k.push(m); } }); return k; }
function f(j, k) {
var l = e(k);
return String(j) + (l.length ? " · sobre o mapa" : "");
}
function g(j) {
var k = e(j);
if (!k.length) return "";
if (k.indexOf("google") >= 0) return "Medido sobre o 3D do Google: a precisão dele é de METROS (malha de foto aérea) — serve para estimar, não para executar.";
if (k.indexOf("chao") >= 0 && k.length === 1) return "Medido sobre o plano do chão da obra (não há malha do mapa neste ponto).";
return "Medido sobre " + k.map(function (l) { return b[l] || l; }).join(" e ") + ": a precisão é a do mapa, não a do projeto.";
}
function h(j) { return b[j] || ""; }
var i = { NOMES: b, fonteDe: c, escolher: d, rotulo: f, aviso: g, nome: h };
a.BimTrenaMapa = i;
if (typeof module !== "undefined" && module.exports) module.exports = i;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
