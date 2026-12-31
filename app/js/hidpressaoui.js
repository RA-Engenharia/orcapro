/*RA:537f796beeb46cc9d8fd65d18106938b:65bab183da1d68aaca2319e94439c7ed*/
(function (a) {
"use strict";
function b(h) { return Array.isArray(h) ? h : []; }
function c(h) { return h == null ? "" : String(h); }
function d(h, i) {
return b(h && h.opcoes).map(function (j, k) {
var l = b(j.ops).length > 0;
return { id: "pz" + i + "_" + k, temOps: l, ops: j.ops, pecas: [],
texto: l ? "(" + j.id + ") modelar " + (j.modelo ? (j.n > 1 ? j.n + " × " : "") + j.modelo : j.titulo) : "(" + j.id + ") " + j.titulo + ": " + c(j.consequencia) + (j.custo ? " — custo: " + j.custo : ""),
rotulo: "(" + j.id + ") " + j.titulo.replace(/ \(.*\)$/, ""),
muda: c(j.consequencia) + (j.custo ? " · custo: " + j.custo : "") };
});
}
function e(h) {
return b(h && h.opcoes).map(function (i) { return "(" + i.id + ") " + i.titulo + (i.resolve ? "" : " — não resolve") + ": " + c(i.consequencia) + (i.custo ? " · custo estimado: " + i.custo : ""); }).join("  ‖  ");
}
function f(h, i) {
var j = a.HidCalcUI, k = j && j.estado, l = k && k.resultado && k.resultado.avisos[h], m = l && l.corrigir && b(l.corrigir.opcoes)[i];
var n = a.BIM;
if (!m || !b(m.ops).length) return false;
if (!n || !n.editarLote) { k.msg = { k: "erro", t: "O editor do BIM não está disponível para modelar o conjunto." }; j.redesenhar(); return false; }
var o = n.editarLote({ op: "lote", id: "hidpz-" + String(new Date().getTime()), origem: "hidrossanitario", ops: JSON.parse(JSON.stringify(m.ops)) });
if (!o) { k.msg = { k: "erro", t: "O editor recusou o conjunto de pressurização (nada foi alterado)." }; j.redesenhar(); return false; }
j.dimensionar();
k.msg = { k: "ok", t: "Modelado: " + m.titulo + " — " + c(m.consequencia).split(";")[0] + ". A rede foi recalculada com a curva do equipamento. Ctrl+Z desfaz o conjunto inteiro." };
j.redesenhar();
try { if (n.enquadrarUids) n.enquadrarUids(b(m.pecas).slice(0, 40).map(function (p) { return "edit:" + p; })); } catch (p) {}
return true;
}
var g = { VERSAO: 1, solucoes: d, texto: e, aplicar: f };
a.HidPressaoUI = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
