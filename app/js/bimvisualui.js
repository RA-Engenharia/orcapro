/*RA:dd400d9bb7dc2627d5fc7b174fe9c0a7:408e7c2b02f542dce5e2b41e348f2ebf*/
(function (a) {
"use strict";
function b() { return a.BimVisual || null; }
function c() { return a.BimModeloVista || null; }
function d(f) { return String(f == null ? "" : f).replace(/[&<>"]/g, function (g) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[g]; }); }
var e = {
vistaAtiva: function () { try { return a.BimVistasUI && a.BimVistasUI._vista2d ? a.BimVistasUI._vista2d() || null : null; } catch (f) { return null; } },
doProjeto: function () { var f = c(), g = null; try { g = f && f.ativo() ? f.visualDe(null) : null; } catch (h) { g = null; } return g ? g.id : ""; },
_tres: "",
aplicar3d: function (f) {
var g = a.BIM, h = this.doProjeto(), i = h && b() ? b().ler(h, "tres") : null; if (!g || !g.visual3d) return false;
if (!f && this._tres === h) return false;
this._tres = h; g.visual3d(i ? i.tres : null);
if (i && i.fundo && g.fundoPreparar) { try { g.fundoPreparar(i.fundo); } catch (j) { } }
return true;
},
escolher: function (f, g, h) {
var i = c(), j = this.vistaAtiva(), k, l; if (!i || !b()) return false;
k = i.escolherVisual(f || "", g ? j : null, h); this.pintar();
if (k && f && !g && j && b().disciplina(f)) { l = i.visualDe(j); if ((!l || l.id !== f) && a.UI && a.UI.toast) a.UI.toast("“" + b().nome(f) + "” vale no 3D, na Coordenação e nas vistas e folhas de " + (b().disciplina(f) === "eletrica" ? "elétrica" : "hidrossanitário") + ". Esta vista é de outra disciplina e continua como estava.", "info"); }
return k;
},
pintar: function () {
var f = typeof document !== "undefined" ? document.querySelector("[data-rv-visual-caixa]") : null, g = f && f.querySelector("select"), h = c(); if (!f || !g) return;
if (!b() || !h || !h.ativo()) { f.hidden = true; return; }
var i = this.vistaAtiva(), j = h.visualDe(i), k = j ? j.id : "", l = i ? h.estado().vistas[i] : null, m = !!(l && l.visual), n = k + "|" + m; f.hidden = false;
if (g.getAttribute("data-dig") === n) return;
function o(p) { return '<option value="' + d(p.id) + '"' + (p.id === k ? " selected" : "") + ">" + d(p.nome) + (m && p.id === k ? " (só nesta vista)" : "") + "</option>"; }
g.innerHTML = b().SECOES.map(function (p) { return '<optgroup label="' + d(p.rotulo) + '">' + b().lista().filter(function (q) { return q.disc === p.disc; }).map(o).join("") + "</optgroup>"; }).join("") + '<option value="*">Ver todos com miniatura…</option>';
g.value = k; g.setAttribute("data-dig", n);
},
mudarBarra: function (f) {
var g = this.vistaAtiva(), h = c(), i = g && h ? h.estado().vistas[g] : null, j = document.querySelector("[data-rv-visual-caixa] select");
if (j) j.removeAttribute("data-dig");
if (f === "*") { this.pintar(); this.abrir(); return; }
this.escolher(f, !!(i && i.visual));
},
abrir: function () {
var f = a.UI, g = c(), h = this; if (!f || !g || !b()) return false;
if (!g.ativo()) { f.toast("Abra um projeto no NativBIM para escolher o modelo de vista.", "aviso"); return false; }
var i = this.vistaAtiva(), j = i && a.Bim2D ? a.Bim2D.def(i) : null, k = i ? g.estado().vistas[i] : null, l = k && k.visual ? "vista" : "obra";
function m() { var v = g.visualDe(l === "vista" ? i : null); return v ? v.id : ""; }
function n(v, w, x) { var y; if (l === "vista") return b().disciplina(w) === v.disc ? w : null; if (v.disc) return x[v.disc] || ""; y = g.visualDaDisciplina("arquitetura"); return y ? y.id : ""; }
function o(v, w, x) {
var y = n(v, w, x), z = b().lista().filter(function (A) { return A.disc === v.disc; });
if (v.disc && l !== "vista") z.unshift({ id: "", nome: "Igual ao de arquitetura", para: "Sem modelo próprio", resumo: "As vistas de " + v.rotulo.toLowerCase() + " seguem o modelo escolhido na primeira parte. As folhas geradas saem no padrão de sempre." });
return '<h3 class="bvz-sec" tabindex="-1" data-bvz-sec="' + (v.disc || "geral") + '">' + d(v.rotulo) + '</h3><div class="bvz-grade" role="listbox" aria-label="' + d("Modelos de vista: " + v.rotulo) + '">' + z.map(function (A) {
return '<button type="button" role="option" class="bvz-item" data-bvz="' + d(A.id) + '" data-bvz-disc="' + (v.disc || "geral") + '" aria-selected="' + (A.id === y) + '"><span class="bvz-mini">' + b().miniatura(A.id, v.disc) + '</span><b>' + d(A.nome) + (A.id && A.id === x.id && l !== "vista" ? ' <em class="bvz-3d">no 3D</em>' : "") + "</b><i>" + d(A.para) + "</i><span>" + d(A.resumo) + "</span></button>";
}).join("") + "</div>";
}
function p() {
var v = m(), w = (g.estado().visual || {}).obra || {}, x = v ? b().ler(v, "corte") : null;
return '<div data-modal-largo class="bvz">' +
'<p class="muted" style="margin:0 0 10px">O modelo muda a planta, o corte, a fachada, o 3D e a folha: linhas, cores, vidro, piso, cotas e símbolos. Hidrossanitário e elétrica têm os deles, e o último que você escolher vale no 3D. Folha de hidrossanitário ou de elétrica que já estava pronta muda quando você gerar de novo. O seu projeto não muda, e Ctrl+Z desfaz.</p>' +
(j ? '<div class="bvz-onde" role="radiogroup" aria-label="Onde vale"><label><input type="radio" name="bvz-onde" value="obra"' + (l === "obra" ? " checked" : "") + '> No projeto inteiro</label><label><input type="radio" name="bvz-onde" value="vista"' + (l === "vista" ? " checked" : "") + "> Só em " + d(j.nome) + "</label></div>" : "") +
'<div class="bvz-ir" role="group" aria-label="Ir para">' + b().SECOES.map(function (y) { return '<button type="button" class="btn sm" data-bvz-ir="' + (y.disc || "geral") + '">' + d(y.rotulo) + "</button>"; }).join("") + "</div>" +
b().SECOES.map(function (y) { return o(y, v, w); }).join("") +
(x ? '<label class="bvz-cotas">Cotas e níveis <select data-bvz-cotas><option value="">Como o modelo ' + (x.cota.ver ? "(mostra)" : "(não mostra)") + '</option><option value="sim"' + (w.cotas === "sim" ? " selected" : "") + '>Mostrar</option><option value="nao"' + (w.cotas === "nao" ? " selected" : "") + ">Esconder</option></select></label>" : "") + "</div>";
}
var q = f.modal("Modelos de vista prontos", p(), [{ texto: "Fechar", classe: "primary", onClick: function () { f.fecharModal(); } }]), r = q && q.querySelector ? q.querySelector(".body") : document.querySelector("#modal-bg .body"); if (!r) return false;
function s() { var v = r.scrollTop; r.innerHTML = p(); r.scrollTop = v; }
function t(v) { var w = r.querySelector('[data-bvz-sec="' + v + '"]'); if (!w) return; r.scrollTop += w.getBoundingClientRect().top - r.getBoundingClientRect().top - 10; w.focus({ preventScroll: true }); }
var u = ""; try { u = k ? g.efetivo(k, g.estado()).disciplina : ""; } catch (v) { u = ""; }
if (u === "hidraulica" || u === "eletrica") t(u);
r.addEventListener("click", function (v) {
var w = v.target.closest ? v.target.closest("[data-bvz-ir]") : null; if (w) { t(w.getAttribute("data-bvz-ir")); return; }
var x = v.target.closest ? v.target.closest("[data-bvz]") : null; if (!x) return;
var y = x.getAttribute("data-bvz"), z = x.getAttribute("data-bvz-disc");
h.escolher(y, l === "vista", y ? "" : z); s();
var A = r.querySelector('[data-bvz="' + y + '"][data-bvz-disc="' + z + '"]'); if (A) A.focus();
});
r.addEventListener("change", function (v) {
if (v.target.name === "bvz-onde") { l = v.target.value; s(); }
else if (v.target.hasAttribute("data-bvz-cotas")) { if ((g.estado().visual || {}).obra) g.cotasVisual(v.target.value); else f.toast("Isto vale para o modelo do projeto inteiro. Escolha um em “No projeto inteiro”.", "aviso"); s(); }
});
return true;
},
_ligar: function () {
var f = this; if (this._ligado || typeof window === "undefined" || !window.addEventListener) return; this._ligado = true;
window.addEventListener("bim:modelos", function () { try { var g = f.doProjeto(); if (g !== f._tres || g) f.aplicar3d(!!g && g !== f._tres); f.pintar(); } catch (h) { } });
}
};
e._ligar();
a.BimVisualUI = e;
if (typeof module !== "undefined" && module.exports) module.exports = e;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
