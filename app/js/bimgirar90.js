/*RA:3c9cef91e829e746b7b313c96791b207:dc0a082b0f8f017a93cb2003ed9c17be*/
(function (a) {
"use strict";
function b() { return a.BIM || null; }
function c(e) { return Array.isArray(e) ? e : []; }
var d = {
alvos: function () {
var e = b(), f = null, g = null;
try { f = e && e.precisao ? e.precisao() : null; g = e && e.editarEstado ? e.editarEstado().estado : null; } catch (j) { return []; }
if (!f || !f.selecao || !g) return [];
var h = c(f.selecao()).map(String), i = {};
c(g.familias).forEach(function (j) { i[String(j.id)] = j; });
return h.map(function (j) { return i[j]; }).filter(function (j) { return j && !j.host; });
},
pode: function () { return this.alvos().length > 0; },
atualizar: function () {
var e = a.document; if (!e) return;
var f = e.querySelector(".bim-revit"), g = e.getElementById("bim-girar90"), h = !!f && this.pode();
if (!h) { if (g) g.style.display = "none"; return; }
if (!g || g.parentNode !== f) {
if (g && g.parentNode) g.parentNode.removeChild(g);
g = e.createElement("button"); g.id = "bim-girar90"; g.type = "button"; g.textContent = "⟳ Girar 90°  (Espaço)";
g.style.cssText = "position:absolute;left:50%;bottom:104px;transform:translateX(-50%);z-index:60;padding:8px 16px;border:0;border-radius:999px;background:#17324d;color:#fff;font:600 13px/1 inherit;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.28)";
g.addEventListener("click", function () { d.girar(90); });
f.appendChild(g);
}
g.style.display = "block";
},
girar: function (e) {
var f = b(), g = this.alvos(), h = e == null ? 90 : e;
if (!g.length || !f || !f.editarLote) return false;
return !!f.editarLote({ op: "lote", id: "girar90-" + Date.now().toString(36), origem: "girar90", pedido: "Girar " + h + "°",
ops: g.map(function (i) { return { op: "transformar", ids: [i.id], T: { tipo: "girar", cx: i.x, cz: i.z, graus: h }, copia: false }; }) });
}
};
try {
if (a.document && a.document.addEventListener) a.document.addEventListener("keydown", function (e) {
if ((e.key !== " " && e.code !== "Space") || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat) return;
var f = e.target, g = f && f.tagName ? String(f.tagName).toLowerCase() : "";
if (g === "input" || g === "textarea" || g === "select" || g === "button" || (f && f.isContentEditable)) return;
var h = a.document.querySelector(".bim-revit");
if (!h || !h.getClientRects().length) return;
if (d.girar(90)) { e.preventDefault(); e.stopPropagation(); }
});
} catch (e) {}
a.BimGirar90 = d;
if (typeof module !== "undefined" && module.exports) module.exports = d;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
