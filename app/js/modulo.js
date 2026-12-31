/*RA:ab7619613da7ba04ed9a5ada093aa7ef:77a1ad98f1e31468d893fca34d6d0d46*/
(function (a) {
"use strict";
var b = 2, c = 5;
function d(g) { return String(g == null ? "" : g).replace(/[&<>"']/g, function (h) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[h]; }); }
function e(g, h) {
try { if (g && a.Gestao && Gestao.iconeModulo) { var i = Gestao.iconeModulo(g, h || 20); if (i) return i; } } catch (j) {}
try { if (g && a.Icones && Icones.get) return Icones.get(g, h || 20) || ""; } catch (j) {}
return "";
}
var f = {
MAX_ACOES: b, MAX_KPIS: c,
cab: function (g) {
g = g || {};
var h = (g.acoes || []).filter(Boolean), i = [], j = [];
h.forEach(function (l) { if (l !== f.SEP && i.length < b) i.push(l); else j.push(l); });
j = f._limparSep(j);
var k = '<header class="mod-cab"' + (g.id ? ' id="' + d(g.id) + '"' : "") + ">";
k += '<div class="mod-tit">' + (g.iconeHtml || g.icone ? '<span class="mod-ic" aria-hidden="true">' + (g.iconeHtml || e(g.icone, 22)) + "</span>" : "") +
"<div><h1>" + d(g.titulo) + "</h1>" + (g.sub || g.subHtml ? '<p class="mod-sub">' + (g.subHtml || d(g.sub)) + "</p>" : "") + "</div></div>";
if (g.obraHtml || h.length || g.primariaHtml) {
k += '<div class="mod-lado">';
if (g.obraHtml) k += '<div class="mod-obra">' + g.obraHtml + "</div>";
k += '<div class="mod-acoes">' + i.join("");
if (j.length) k += f.mais(j);
if (g.primariaHtml) k += g.primariaHtml;
k += "</div></div>";
}
return k + "</header>";
},
mais: function (g, h) {
return '<div class="mod-mais"><button type="button" class="btn mod-mais-bt" aria-haspopup="menu" aria-expanded="false">' + d(h || "Mais") +
'<span class="mod-mais-seta" aria-hidden="true">▾</span></button><div class="mod-mais-menu" role="menu" hidden>' +
f._limparSep(g).map(function (i) {
return i === f.SEP ? '<div class="mod-mais-sep" role="separator"></div>' : '<div class="mod-mais-item" role="menuitem">' + i + "</div>";
}).join("") + "</div></div>";
},
SEP: "-",
_limparSep: function (g) {
var h = [];
(g || []).filter(Boolean).forEach(function (i) {
if (i === f.SEP && (!h.length || h[h.length - 1] === f.SEP)) return;
h.push(i);
});
while (h.length && h[h.length - 1] === f.SEP) h.pop();
return h;
},
pilula: function (g, h) {
var i = /^(ok|alerta|erro|info|neutro)$/.test(h || "") ? h : "neutro";
return '<span class="mod-pil mod-pil-' + i + '">' + d(g) + "</span>";
},
kpis: function (g, h) {
g = (g || []).filter(Boolean);
if (g.length > c && !(h && h.semTeto)) g = g.slice(0, c);
return '<div class="mod-kpis" data-n="' + g.length + '">' + g.map(function (i) {
var j = /^(pos|neg|alerta|info)$/.test(i.tom || "") ? " mod-kpi-" + i.tom : "";
return '<div class="mod-kpi' + j + '"' + (i.id ? ' id="' + d(i.id) + '"' : "") + ">" +
'<span class="mod-kpi-r">' + d(i.rotulo) + "</span>" +
'<b class="mod-kpi-v">' + (i.valorHtml || d(i.valor == null ? "—" : i.valor)) + "</b>" +
(i.sub || i.subHtml ? '<span class="mod-kpi-s">' + (i.subHtml || d(i.sub)) + "</span>" : "") + "</div>";
}).join("") + "</div>";
},
roteiro: function (g, h) {
h = h || {};
var i = { ok: "Pronto", falta: "Falta", aviso: "Confira" }, j = { ok: "ok", falta: "alerta", aviso: "info" };
var k = '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7"/></svg>';
var l = (g || []).filter(Boolean).every(function (m) { return m.estado === "ok"; });
return '<nav class="mod-rot' + (l ? " mod-rot-compacto" : "") + '" aria-label="' + d(h.rotulo || "Roteiro") + '"' + (h.id ? ' id="' + d(h.id) + '"' : "") + '><ol class="mod-rot-lista">' +
(g || []).filter(Boolean).map(function (m, n) {
var o = i[m.estado] ? m.estado : "falta";
return '<li class="mod-rot-p mod-rot-' + o + (m.atual ? " mod-rot-atual" : "") + '">' +
'<button type="button" class="mod-rot-bt" data-acao="orcguia-passo" data-passo="' + d(m.id) + '"' + (m.atual ? ' aria-current="step"' : "") +
' title="' + d(m.resumo || "") + '">' +
'<span class="mod-rot-n" aria-hidden="true">' + (o === "ok" ? k : (n + 1)) + "</span>" +
'<span class="mod-rot-t"><span class="mod-rot-l"><b>' + d(m.rotulo) + "</b>" +
(o === "ok" ? '<span class="mod-rot-sr">Pronto</span>' : f.pilula(i[o], j[o])) + "</span>" +
'<span class="mod-rot-s">' + d(m.resumo || "") + "</span></span></button></li>";
}).join("") + "</ol></nav>";
},
filtros: function (g, h) {
h = h || {};
return '<div class="mod-filtros"' + (h.id ? ' id="' + d(h.id) + '"' : "") + ">" + (g || []).filter(Boolean).join("") +
(h.direitaHtml ? '<div class="mod-filtros-dir">' + h.direitaHtml + "</div>" : "") + "</div>";
},
abas: function (g, h) {
return '<div class="tabs mod-abas" role="tablist"' + (h && h.id ? ' id="' + d(h.id) + '"' : "") + ">" + (g || []).map(function (i) {
return '<div class="tab' + (i.ativa ? " ativa" : "") + '" role="tab" tabindex="0" aria-selected="' + (i.ativa ? "true" : "false") + '"' +
(i.id ? ' data-aba="' + d(i.id) + '"' : "") + (i.attrs ? " " + i.attrs : "") + ">" + (i.icone ? e(i.icone, 16) : "") + d(i.rotulo) + "</div>";
}).join("") + "</div>";
},
secao: function (g) {
g = g || {};
return '<section class="mod-sec' + (g.classe ? " " + d(g.classe) : "") + '"' + (g.id ? ' id="' + d(g.id) + '"' : "") + ">" +
(g.titulo ? '<div class="mod-sec-cab"><div><h2>' + d(g.titulo) + "</h2>" + (g.sub ? '<p class="mod-sub">' + d(g.sub) + "</p>" : "") + "</div>" +
(g.acoesHtml ? '<div class="mod-sec-acoes">' + g.acoesHtml + "</div>" : "") + "</div>" : "") +
'<div class="mod-sec-corpo">' + (g.corpoHtml || "") + "</div></section>";
},
aviso: function (g) {
g = g || {};
var h = /^(info|alerta|erro|ok)$/.test(g.tom || "") ? g.tom : "info";
return '<div class="mod-aviso mod-aviso-' + h + '" role="' + (h === "erro" ? "alert" : "status") + '">' +
'<div class="mod-aviso-txt">' + (g.titulo ? "<b>" + d(g.titulo) + "</b>" : "") + (g.textoHtml || (g.texto ? "<span>" + d(g.texto) + "</span>" : "")) + "</div>" +
(g.acaoHtml ? '<div class="mod-aviso-acao">' + g.acaoHtml + "</div>" : "") + "</div>";
},
vazio: function (g) {
g = g || {};
return '<div class="mod-vazio">' + (g.icone ? '<span class="mod-vazio-ic" aria-hidden="true">' + e(g.icone, 28) + "</span>" : "") +
"<b>" + d(g.titulo || "Nada por aqui ainda") + "</b>" + (g.texto ? "<p>" + d(g.texto) + "</p>" : "") + (g.acaoHtml || "") + "</div>";
},
ligar: function (g) {
g = g || (typeof document !== "undefined" ? document : null);
if (!g || g._modLigado) return;
g._modLigado = true;
function h(i) {
Array.prototype.forEach.call(g.querySelectorAll(".mod-mais-menu:not([hidden])"), function (j) {
if (j === i) return;
j.hidden = true; var k = j.parentNode.querySelector(".mod-mais-bt"); if (k) k.setAttribute("aria-expanded", "false");
});
}
g.addEventListener("click", function (i) {
var j = i.target && i.target.closest ? i.target.closest(".mod-mais-bt") : null;
if (j) {
var k = j.parentNode.querySelector(".mod-mais-menu"), l = k.hidden;
h(k); k.hidden = !l; j.setAttribute("aria-expanded", l ? "true" : "false");
return;
}
h(null);
});
g.addEventListener("keydown", function (i) {
if (i.key === "Escape") h(null);
if ((i.key === "Enter" || i.key === " ") && i.target && i.target.getAttribute && i.target.getAttribute("role") === "tab") { i.preventDefault(); i.target.click(); }
});
}
};
a.Modulo = f;
if (typeof document !== "undefined") { try { f.ligar(document); } catch (g) {} }
if (typeof module !== "undefined" && module.exports) module.exports = f;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
