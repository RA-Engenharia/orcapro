/*RA:7faa8a9f157cbbe6dc0056f91cd35441:a2ba8b568cfea45ca603301cfd1e97a0*/
(function (a) {
"use strict";
function b() { return a.MetalModelos || null; }
function c() { return a.MetalProntasUI || null; }
function d() { return a.MetalProntas || null; }
function e(k) { return String(k == null ? "" : k).replace(/[&<>"]/g, function (l) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[l]; }); }
function f(k) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(k); } catch (l) {} }
function g(k, l, m) { try { if (a.UI && a.UI.toast) a.UI.toast(k, l || "info", m || 6000); } catch (n) {} }
function h() {
if (typeof document === "undefined" || document.getElementById("mmod-css")) return;
var k = document.createElement("style"); k.id = "mmod-css";
k.textContent = ".mmod{display:flex;flex-direction:column;gap:10px;max-height:72vh;overflow:auto;padding-right:4px}" +
".mmod-abas{display:flex;gap:6px;flex-wrap:wrap}.mmod-abas button{min-height:32px}.mmod-abas button[aria-pressed=true]{background:var(--azul,#2563eb);color:#fff;border-color:transparent}" +
".mmod-grade{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}" +
".mmod-card{border:1px solid var(--linha);border-radius:10px;background:var(--surface);padding:10px;display:flex;flex-direction:column;gap:6px;color:var(--texto)}" +
".mmod-card h4{margin:0;font-size:13px;display:flex;gap:6px;align-items:center}.mmod-novo{font-size:10px;font-weight:700;color:var(--verde);border:1px solid var(--verde);border-radius:999px;padding:0 6px}" +
".mmod-prev{min-height:96px;border-radius:6px;background:var(--fundo,transparent);display:flex;align-items:center;justify-content:center;color:var(--texto-fraco);font-size:11px}" +
".mmod-prev svg{width:100%;height:auto}.mmod-prev .mpr-esq-barra{stroke:var(--aco,#5b6b7c);stroke-width:1.3}.mmod-prev .mpr-esq-chapa{stroke:var(--texto-fraco);stroke-width:.6}.mmod-prev .mpr-esq-guarda{stroke:var(--amarelo);stroke-width:.8}.mmod-prev .mpr-esq-rot{fill:var(--texto-fraco);font-size:9px}" +
".mmod-desc{font-size:11.5px;margin:0;color:var(--texto)}.mmod-normas{font-size:10.5px;margin:0;padding-left:14px;color:var(--texto-fraco)}" +
".mmod-selos{display:flex;gap:6px;flex-wrap:wrap;font-size:10.5px}.mmod-selo{border-radius:999px;padding:1px 8px;border:1px solid var(--linha)}" +
".mmod-selo.ok{color:var(--verde);border-color:var(--verde)}.mmod-selo.falha{color:var(--vermelho);border-color:var(--vermelho)}.mmod-selo.inc{color:var(--amarelo);border-color:var(--amarelo)}" +
".mmod-card button.primary{margin-top:auto;min-height:32px}";
document.head.appendChild(k);
}
function i(k, l) {
var m = l === "conforme" || l === "aprovado" ? "ok" : (l === "nao-conforme" || l === "reprovado" ? "falha" : "inc");
var n = { conforme: "atende", aprovado: "passa", "nao-conforme": "NÃO ATENDE", reprovado: "NÃO PASSA", incompleto: "INCOMPLETO", "sem-requisitos": "sem regra" }[l] || "—";
return '<span class="mmod-selo ' + m + '" data-mmod-selo="' + e(k) + '">' + e(k) + ": " + n + "</span>";
}
var j = {
ultimo: null, _grupo: "guarda",
pronto: function () { return !!(b() && c() && d() && a.UI); },
abrir: function (k) {
if (!this.pronto()) { g("A galeria de modelos não carregou (js/metalmodelos.js).", "erro", 8000); return false; }
h();
var l = this, m = b(); this._grupo = k || this._grupo || "guarda";
var n = '<div class="mmod" data-mmod="galeria" data-modal-largo><div class="mmod-abas" role="tablist">' + m.GRUPOS.map(function (p) { return '<button type="button" class="secondary" data-mmod-grupo="' + p.id + '" aria-pressed="' + (p.id === l._grupo) + '">' + e(p.rotulo) + " (" + m.lista(p.id).length + ")</button>"; }).join("") + "</div>" +
'<p class="mmod-desc">Cada modelo abre o diálogo com os valores dele: mude o que quiser e a conformidade e o cálculo aparecem ao vivo. Depois de criado, ele é um <b>componente</b>: o clique seleciona tudo, o duplo clique edita, as alças esticam.</p>' +
'<div class="mmod-grade" data-mmod="grade"></div></div>';
UI.modal("Galeria de modelos — guarda-corpos e escadas", n, [{ texto: "Fechar", classe: "ghost", onClick: function () { UI.fecharModal(); } }]);
var o = document.querySelector('[data-mmod="galeria"]'); if (!o) return false;
o.addEventListener("click", function (p) {
var q = p.target.closest ? p.target.closest("[data-mmod-grupo]") : null;
if (q) { l._grupo = q.getAttribute("data-mmod-grupo"); [].slice.call(o.querySelectorAll("[data-mmod-grupo]")).forEach(function (s) { s.setAttribute("aria-pressed", String(s === q)); }); l.cartoes(o); return; }
var r = p.target.closest ? p.target.closest("[data-mmod-usar]") : null;
if (r) l.usar(r.getAttribute("data-mmod-usar"));
});
this.cartoes(o);
return true;
},
cartoes: function (k) {
var l = b(), m = k.querySelector('[data-mmod="grade"]'); if (!m) return;
var n = l.lista(this._grupo);
m.innerHTML = n.map(function (r) {
return '<article class="mmod-card" data-mmod-modelo="' + e(r.id) + '"><h4>' + e(r.rotulo) + (r.novo ? ' <span class="mmod-novo">novo</span>' : "") + "</h4>" +
'<div class="mmod-prev" data-mmod-prev="' + e(r.id) + '">desenhando…</div><div class="mmod-selos" data-mmod-selos="' + e(r.id) + '"></div>' +
'<p class="mmod-desc">' + e(r.descricao) + '</p><ul class="mmod-normas">' + (r.normas || []).map(function (s) { return "<li>" + e(s) + "</li>"; }).join("") + "</ul>" +
'<button type="button" class="primary" data-mmod-usar="' + e(r.id) + '">Usar este modelo</button></article>';
}).join("");
var o = 0, p = this, q = ++this._vez;
(function r() {
if (q !== p._vez || o >= n.length || !m.isConnected) return;
var s = n[o++], t = m.querySelector('[data-mmod-prev="' + s.id + '"]'), u = m.querySelector('[data-mmod-selos="' + s.id + '"]');
try {
var v = l.avaliar(s.id);
if (t) t.innerHTML = v.ok ? d().esquema(v.r) : e(v.motivo || "sem prévia");
if (u && v.ok) u.innerHTML = (v.norma ? i("Norma", v.norma) : "") + (v.calculo ? i("Cálculo", v.calculo) : "");
} catch (w) { if (t) t.textContent = "sem prévia"; }
setTimeout(r, 0);
})();
},
_vez: 0,
usar: function (k) {
var l = b(), m = c(), n = l.modelo(k); if (!n || !m) return false;
var o = l.parDe(k);
UI.fecharModal();
this.ultimo = { id: k, tipo: n.tipo };
f("Modelo: " + n.rotulo + " — ajuste os valores e posicione (ou crie nas coordenadas).");
return m.dialogo(n.tipo, { par: o });
}
};
a.MetalModelosUI = j;
if (typeof module !== "undefined" && module.exports) module.exports = j;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
