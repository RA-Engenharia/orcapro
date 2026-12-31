/*RA:436c746ac75a256790626bd2e9610167:5c8939f3de907b86cb958848083500e2*/
(function (a) {
"use strict";
function b() { return a.Modela || null; }
function c(h) { return String(h == null ? "" : h).replace(/[&<>"']/g, function (i) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[i]; }); }
function d(h) { try { return new Date(h).toLocaleDateString("pt-BR"); } catch (i) { return ""; } }
function e(h) { var i = b(); return i ? i.nome(h) : h; }
function f(h) { return h + (h === 1 ? " dia" : " dias"); }
var g = {
rotulo: function (h) {
if (!h) return "";
if (h.motivo === "demo") return "NativBIM · demonstração";
if (h.motivo === "vitalicia") return "NativBIM · Modelagem";
if (h.motivo === "bim" || h.motivo === "interno") return "NativBIM";
if (h.motivo === "teste") return "NativBIM · teste: " + f(Math.max(1, h.teste.dias));
if (h.motivo === "teste-disponivel") return "NativBIM · teste de 7 dias";
if (h.motivo === "teste-1h") return "NativBIM · teste de 1 hora";
if (h.motivo === "compra") {
if (h.completo) return "NativBIM · Modelagem";
if (h.disciplinas.length <= 2) return "NativBIM · " + h.disciplinas.map(e).join(" + ");
return "NativBIM · " + h.disciplinas.length + " disciplinas";
}
if (h.motivo === "revalidar") return "NativBIM · conecte à internet";
return "NativBIM · teste encerrado";
},
aviso: function (h, i, j) {
var k = b(), l = [], m = "NativBIM", n;
i = i ? String(i).toLowerCase() : "";
if (i && h.disciplinas.indexOf(i) < 0) {
n = "A disciplina <b>" + c(e(i)) + "</b> não está no seu NativBIM.";
} else if (h.motivo === "teste") {
n = "Você está no teste do NativBIM Modelagem: faltam <b>" + f(Math.max(1, h.teste.dias)) +
"</b> (até " + c(d(h.teste.fim)) + "). Depois do teste ficam liberadas só as disciplinas contratadas.";
} else if (h.motivo === "revalidar") {
n = "O NativBIM precisa confirmar a sua contratação com o servidor. Conecte à internet e abra o BIM de novo.";
} else if (!h.liberado) {
n = "Seu teste do NativBIM terminou. A modelagem (paredes, lajes, famílias, instalações, pranchas e render) " +
"é contratada por disciplina ou no pacote NativBIM Modelagem.";
} else {
n = "A modelagem (paredes, lajes, famílias, instalações, pranchas e render) é contratada por disciplina ou no pacote NativBIM Modelagem.";
}
l.push("<p>" + n + "</p>");
var o = (k ? k.DISCIPLINAS : []).map(function (q) {
var r = h.compradas && h.compradas[q.id];
var s = h.completo && h.motivo !== "compra" && h.motivo !== "teste-1h" ? (h.motivo === "teste" ? "no teste" : "liberada")
: r ? "contratada até " + d(r)
: (h.teste1h && h.teste1h[q.id]) ? "em teste (1 hora de uso)"
: (h.vencidos1h && h.vencidos1h[q.id]) ? (h.vencidos1h[q.id] === "pausado" ? "teste pausado (sem internet)" : "teste de 1 hora encerrado")
: "não contratada";
return "<li><b>" + c(q.nome) + "</b> — " + c(s) + "</li>";
}).join("");
l.push("<p style=\"margin-top:10px\">Disciplinas:</p><ul style=\"margin:4px 0 0 18px\">" + o + "</ul>");
var p = "";
if (h.play) {
l.push("<p style=\"margin-top:10px;opacity:.85\">Este aplicativo não faz contratações. As disciplinas liberadas para a sua conta aparecem aqui sozinhas.</p>");
} else if (h.podeComprar && j) {
p = j;
}
return { titulo: m, html: l.join(""), comprar: p };
},
abrirAviso: function (h) {
var i = b(); if (!i) return false;
var j = i.status();
var k = h && i.IDS.indexOf(String(h).toLowerCase()) >= 0 ? "modela_" + String(h).toLowerCase() + "_mensal" : "modela_completo_mensal";
var l = this.aviso(j, h, j.podeComprar ? i.urlCompra(k) : "");
var m = [{ texto: "Fechar", classe: "ghost", onClick: function () { try { a.UI.fecharModal(); } catch (n) {} } }];
if (l.comprar) m.push({ texto: "Comprar", classe: "primary", onClick: function () {
try { a.open(l.comprar, "_blank", "noopener"); } catch (n) {}
try { a.UI.fecharModal(); } catch (n) {}
} });
try {
if (a.UI && a.UI.modal) { a.UI.modal(l.titulo, l.html, m); return true; }
} catch (n) {}
return false;
},
montarSelo: function (h) {
var i = b(); if (!i || !h || !h.querySelector || !a.document) return null;
var j = h.querySelector(".rv-titulo-nome") || h.querySelector(".rv-titulo") || null;
if (!j) return null;
var k = j.querySelector(".modela-selo"); if (k) k.remove();
var l = a.document.createElement("button");
l.type = "button"; l.className = "modela-selo";
l.style.cssText = "margin-left:10px;padding:2px 9px;border-radius:99px;border:1px solid currentColor;background:transparent;color:inherit;opacity:.8;font-size:11px;cursor:pointer;white-space:nowrap";
var m = this;
function n() {
var o = i.status();
l.textContent = m.rotulo(o);
l.title = "NativBIM — ver as disciplinas liberadas";
l.setAttribute("data-modela", o.motivo);
}
l.onclick = function () { m.abrirAviso(); };
n();
j.appendChild(l);
try {
if (m._pintar) a.removeEventListener("orcapro:modela", m._pintar);
m._pintar = n; a.addEventListener("orcapro:modela", n);
} catch (o) {}
i.atualizar(function () {
n();
var o = i.status();
if (!o.liberado && !o.demo) {
var p = false; try { p = a.sessionStorage.getItem("orcapro:modela:avisado") === "1"; a.sessionStorage.setItem("orcapro:modela:avisado", "1"); } catch (q) {}
if (!p) m.abrirAviso();
}
});
return l;
}
};
a.ModelaUI = g;
if (typeof module !== "undefined" && module.exports) module.exports = g;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
