/*RA:70dae0eefd37d8869978101d737bdc9a:196bb33f926aec1b399b64e6757aac8e*/
(function (a) {
"use strict";
var b = a.document;
function c() { return a.NativMenu; }
function d() { return a.BimRibbon; }
function e() { return a.BimDisciplinas; }
function f() { return a.BimShell; }
function g(q) { return Object.prototype.toString.call(q) === "[object Array]" ? q : []; }
function h(q) { return String(q == null ? "" : q).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(q, r, s) { return q + " " + (q === 1 ? r : s); }
var j = { arquitetura: "parede", paredes: "parede", concreto: "estrutura", fundacoes: "estrutura", contencao: "via", metalica: "perfil", madeira: "madeira", hidro: "tubo", incendio: "alerta", eletrica: "raio", climatizacao: "vento", infra: "via", orcamento: "tabela", documentos: "prancha" };
function k(q, r, s) { var t = a.IconesBim; if (!t) return ""; try { return t.get(q, r, s) || ""; } catch (u) { return ""; } }
function l(q, r, s, t) {
var u = q && q.cmd ? t.comando(q.cmd) : null;
return (u && u.icone ? k(u.icone, s, u.id) : "") || k(j[r], s);
}
function m() {
var q = d(), r = e();
return {
comando: function (s) { return q ? q.comando(s) : null; },
abaDe: function (s) {
var t = "";
g(q && q.ABAS).forEach(function (u) {
g(u.paineis).forEach(function (v) {
g(v.comandos).forEach(function (w) {
if (t) return;
if (w.id === s || g(w.itens).some(function (x) { return x.id === s; })) t = u.id;
});
});
});
return t;
},
visivel: function (s) { try { return q.visivel ? !!q.visivel(s) : true; } catch (t) { return false; } },
discs: r ? r.lista().map(function (s) { return s.id; }) : ["completo"],
trancada: function (s) { return r ? !!r.trancada(s) : false; },
oculta: function (s) { try { return !!(r && r.oculta && r.oculta(s)); } catch (t) { return false; } },
mostra: function (s, t, u) { return r ? !!r.mostra(s, t, u) : true; },
atual: function () { return r ? r.atual() : "completo"; }
};
}
var n = { pronta: "Abrir", trancada: "Licença", breve: "Em breve", indisponivel: "Prévia", ausente: "Em breve" };
function o() {
var q = f(), r = q && q.raiz ? q.raiz() : null;
var s = r ? r.getAttribute("data-rv-tema") : (q && q.temaSalvo ? q.temaSalvo() : "claro");
return s === "escuro" ? "escuro" : "claro";
}
var p = {
_el: null, _disc: "arquitetura", _busca: "", _voltar: null, _tecla: null, _vigia: null, _amb: null,
faixa: function (q) {
if (!q || !c()) return;
var r = q.closest ? q.closest(".bp-inicio") : null;
if (!q.getAttribute("data-nm-ok")) {
q.setAttribute("data-nm-ok", "1");
q.innerHTML = '<section class="nm-faixa" id="nativ-faixa" aria-labelledby="nm-faixa-t">' +
'<div class="nm-faixa-topo"><div><h3 id="nm-faixa-t">NATIV Menu</h3><p>Os módulos do NativBIM por disciplina, do terreno à entrega.</p></div>' +
'<button type="button" class="nm-abrir" data-nm="abrir">Abrir o NATIV Menu</button></div>' +
'<div class="nm-chips">' + c().DISCIPLINAS.map(function (u) {
var v = c().contar(u);
return '<button type="button" class="nm-chip" data-nm="abrir" data-nm-disc="' + h(u.id) + '" style="--nm-cor:' + u.cor + '"><i aria-hidden="true"></i><b>' + h(u.nome) + "</b><span>" + i(v.total, "módulo", "módulos") + "</span></button>";
}).join("") + "</div></section>";
}
if (r && !r.getAttribute("data-nm-ligada")) {
r.setAttribute("data-nm-ligada", "1");
r.addEventListener("click", function (u) {
var v = u.target && u.target.closest ? u.target.closest('[data-nm="abrir"]') : null;
if (v) p.abrir(v.getAttribute("data-nm-disc") || "", v);
});
}
var s = r && r.querySelector('[data-bi-vao="nav"]');
if (s && !s.querySelector('[data-nm="abrir"]')) {
var t = b.createElement("button");
t.type = "button"; t.className = "bi-ir nm-ir"; t.setAttribute("data-nm", "abrir"); t.textContent = "NATIV Menu";
s.insertBefore(t, s.firstChild);
}
},
aberto: function () { return !!this._el; },
abrir: function (q, r) {
if (!c()) return false;
if (q && c().disciplina(q)) this._disc = q;
if (this._el) { this._pintar(); return true; }
var s = b.createElement("div");
s.id = "nativ-menu";
s.setAttribute("data-tema", o());
s.innerHTML = '<div class="nm-janela" role="dialog" aria-modal="true" aria-labelledby="nm-titulo">' +
'<header class="nm-cab">' + (a.IconesBim ? a.IconesBim.marca(28) : "") +
'<div class="nm-tit"><h2 id="nm-titulo">NATIV Menu</h2><p>NativBIM 2027</p></div>' +
'<input type="search" class="nm-busca" placeholder="Buscar módulo ou ferramenta" aria-label="Buscar módulo ou ferramenta">' +
'<button type="button" class="nm-x" data-nm="fechar" aria-label="Fechar o NATIV Menu">Fechar</button></header>' +
'<div class="nm-corpo"><nav class="nm-lado" aria-label="Disciplinas"></nav><div class="nm-conteudo"></div></div>' +
'<footer class="nm-pe"><p class="nm-legenda"><span><i class="nm-sel nm-s-pronta">Abrir</i> funciona hoje</span><span><i class="nm-sel nm-s-trancada">Licença</i> fora da sua licença</span><span><i class="nm-sel nm-s-breve">Em breve</i> ainda não existe</span></p></footer></div>';
var t = 0;
[].forEach.call(b.querySelectorAll(".jn-janela, #jn-doca"), function (v) {
if (!v.getClientRects().length) return;
var w = +(a.getComputedStyle ? a.getComputedStyle(v).zIndex : v.style.zIndex) || 0;
if (w > t) t = w;
});
if (t > 40) s.style.zIndex = String(t);
b.body.appendChild(s);
this._el = s;
this._voltar = r || b.activeElement;
this._busca = "";
s.addEventListener("click", function (v) { p._clique(v); });
s.querySelector(".nm-busca").addEventListener("input", function (v) { p._busca = v.target.value; p._pintar(); });
this._tecla = function (v) {
if (!p._el || b.querySelector(".modal-bg")) return;
if (v.key === "Escape") { v.preventDefault(); v.stopPropagation(); p.fechar(); return; }
if (v.key !== "Tab") return;
var w = [].slice.call(p._el.querySelectorAll("button, input")).filter(function (z) { return z.offsetParent !== null; });
if (!w.length) return;
var x = w.indexOf(b.activeElement), y = v.shiftKey ? x - 1 : x + 1;
if (x < 0 || y < 0 || y >= w.length) { v.preventDefault(); w[v.shiftKey ? w.length - 1 : 0].focus(); }
};
b.addEventListener("keydown", this._tecla, true);
if (a.MutationObserver && b.body.classList.contains("bim-app")) {
this._vigia = new a.MutationObserver(function () { if (!b.body.classList.contains("bim-app")) p.fechar(); });
this._vigia.observe(b.body, { attributes: true, attributeFilter: ["class"] });
}
this._pintar();
var u = s.querySelector('.nm-lado [aria-current="true"]');
try { (u || s.querySelector(".nm-x")).focus(); } catch (v) {}
return true;
},
fechar: function () {
if (!this._el) return;
if (this._el.parentNode) this._el.parentNode.removeChild(this._el);
this._el = null;
if (this._vigia) { this._vigia.disconnect(); this._vigia = null; }
if (this._tecla) { b.removeEventListener("keydown", this._tecla, true); this._tecla = null; }
var q = this._voltar; this._voltar = null;
try { if (q && q.focus && b.body.contains(q)) q.focus(); } catch (r) {}
},
_cartao: function (q, r, s) {
var t = c().estadoModulo(r, s);
if (t.estado === "oculta") return "";
var u = c().itens(r), v = u.slice(0, 5).map(function (y) { return y.nome; }).join(", ");
var w = t.estado === "pronta" || t.estado === "trancada";
var x = w ? "button" : "div";
return "<" + x + (w ? ' type="button" data-nm="modulo"' : "") + ' class="nm-card nm-c-' + t.estado + '" data-nm-id="' + h(r.id) + '" data-nm-estado="' + t.estado + '">' +
'<span class="nm-ic" aria-hidden="true">' + l(u[0], q.id, 40, s) + "</span>" +
'<span class="nm-txt"><b>' + h(r.nome) + '</b><span class="nm-entrega">' + h(r.entrega) + "</span>" +
(u.length > 1 ? '<span class="nm-dentro">' + h(v) + (u.length > 5 ? " e mais " + (u.length - 5) : "") + "</span>" : "") + "</span>" +
'<span class="nm-rodape"><i class="nm-sel nm-s-' + t.estado + '">' + n[t.estado] + "</i>" +
(u.length ? "<span>" + i(u.length, "ferramenta", "ferramentas") + "</span>" : "") + "</span></" + x + ">";
},
_bloco: function (q, r, s) {
var t = this._busca, u = this;
var v = q.modulos.filter(function (w) { return c().bate(q, w, t); }).map(function (w) { return u._cartao(q, w, r); }).join("");
if (!v) return "";
return '<section class="nm-grupo" style="--nm-cor:' + q.cor + '">' + (s ? "<h4>" + h(q.nome) + "</h4>" : "") + '<div class="nm-grade">' + v + "</div></section>";
},
_pintar: function () {
var q = this._el; if (!q) return;
var r = m(), s = this, t = c().disciplina(this._disc) || c().DISCIPLINAS[0], u = !!String(this._busca).replace(/\s+/g, "");
var v = q.querySelector(".nm-lado"), w = q.querySelector(".nm-conteudo"), x = v.scrollTop;
v.innerHTML = c().DISCIPLINAS.map(function (A) {
var B = c().contar(A), C = !u && A.id === t.id;
return '<button type="button" data-nm="disc" data-nm-disc="' + h(A.id) + '"' + (C ? ' aria-current="true"' : "") + ' style="--nm-cor:' + A.cor + '"><i aria-hidden="true"></i><b>' + h(A.nome) + "</b><span>" +
i(B.total, "módulo", "módulos") + (B.roteiro ? " · " + B.roteiro + " em breve" : "") + "</span></button>";
}).join("");
v.scrollTop = x;
if (u) {
var y = c().DISCIPLINAS.map(function (A) { return s._bloco(A, r, true); }).join("");
w.innerHTML = y || '<p class="nm-vazio">Nenhum módulo com “' + h(this._busca) + '”.</p>';
} else {
w.innerHTML = '<div class="nm-disc-cab" style="--nm-cor:' + t.cor + '"><h3>' + h(t.nome) + "</h3><p>" + h(t.sub) + "</p></div>" + this._bloco(t, r, false);
}
w.scrollTop = 0;
var z = v.querySelector('[aria-current="true"]');
try { if (z && v.scrollWidth > v.clientWidth) v.scrollLeft = z.offsetLeft - 12; } catch (A) {}
},
_clique: function (q) {
var r = this._el, s = q.target && q.target.closest ? q.target.closest("[data-nm]") : null;
if (q.target === r) { this.fechar(); return; }
if (!s) return;
var t = s.getAttribute("data-nm");
if (t === "fechar") { this.fechar(); return; }
if (t === "disc") {
this._disc = s.getAttribute("data-nm-disc"); this._busca = ""; r.querySelector(".nm-busca").value = "";
this._pintar();
try { r.querySelector('.nm-lado [aria-current="true"]').focus(); } catch (u) {}
return;
}
if (t === "modulo") this.abrirModulo(s.getAttribute("data-nm-id"));
},
abrirModulo: function (q) {
var r = c().modulo(q);
if (!r) return { ok: false, motivo: "Módulo desconhecido." };
var s = m(), t = c().estadoModulo(r, s), u = f();
if (t.estado === "trancada") {
this.fechar();
if (u && u.escolherDisciplina) u.escolherDisciplina(t.disc);
return { ok: false, trancada: true };
}
if (t.estado !== "pronta" || !u) return { ok: false, motivo: "Ainda não disponível." };
this.fechar();
var v = a.BimProjetosUI;
try { if (v && v.antesDoComando) v.antesDoComando(); } catch (y) {}
var w = c().disciplina(r.disciplina), x = w && s.discs.indexOf(w.disc) >= 0 && !s.trancada(w.disc) ? w.disc : t.disc;
if (x && x !== s.atual()) u.escolherDisciplina(x);
return { ok: this._ambiente(r) };
},
fecharAmbiente: function () {
if (this._amb && this._amb.parentNode) this._amb.parentNode.removeChild(this._amb);
this._amb = null;
},
_ambiente: function (q) {
this.fecharAmbiente();
var r = f(), s = r && r.raiz ? r.raiz() : null, t = s && s.querySelector(".rv-palco");
if (!t) return false;
var u = c().disciplina(q.disciplina), v = m();
var w = b.createElement("aside");
w.id = "nativ-ambiente";
w.setAttribute("aria-label", "Módulo " + q.nome);
w.setAttribute("data-na-modulo", q.id);
w.style.setProperty("--nm-cor", u.cor);
w.innerHTML = '<header><i aria-hidden="true"></i><div><b>' + h(q.nome) + "</b><span>" + h(u.nome) + "</span></div>" +
'<button type="button" data-na="recolher" aria-expanded="true" title="Recolher" aria-label="Recolher as ferramentas do módulo">−</button>' +
'<button type="button" data-na="fechar" title="Fechar o módulo" aria-label="Fechar o módulo">×</button></header>' +
'<div class="na-corpo">' + q.grupos.map(function (y) {
var z = y.itens.map(function (A) {
var B = c().estado(A, v);
if (B.estado === "oculta") return "";
var C = B.estado === "pronta" || B.estado === "trancada";
return '<button type="button" data-na="ferramenta" data-nm-id="' + h(A.id) + '" data-nm-estado="' + B.estado + '" title="' + h(A.desc) + '"' + (C ? "" : " disabled") + ">" +
'<span class="na-ic" aria-hidden="true">' + l(A, q.disciplina, 24, v) + "</span><span>" + h(A.nome) + "</span>" +
(B.estado === "pronta" ? "" : '<i class="na-sel">' + n[B.estado] + "</i>") + "</button>";
}).join("");
if (!z) return "";
return (q.grupos.length > 1 ? "<h5>" + h(y.nome) + "</h5>" : "") + z;
}).join("") + "</div>" +
'<footer><p class="na-aviso" role="status" aria-live="polite"></p><button type="button" data-na="trocar">Trocar de módulo</button></footer>';
["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "touchend", "wheel", "dblclick", "contextmenu"].forEach(function (y) {
w.addEventListener(y, function (z) { z.stopPropagation(); });
});
w.addEventListener("click", function (y) {
y.stopPropagation();
var z = y.target && y.target.closest ? y.target.closest("[data-na]") : null;
if (!z) return;
var A = z.getAttribute("data-na");
if (A === "fechar") p.fecharAmbiente();
else if (A === "recolher") p._recolher(w.getAttribute("data-na-fechado") !== "1");
else if (A === "trocar") p.abrir(q.disciplina, z);
else if (A === "ferramenta") p.usar(z.getAttribute("data-nm-id"));
});
var x = a.matchMedia && a.matchMedia("(max-width: 720px)").matches;
(x ? s : t).appendChild(w);
this._amb = w;
return true;
},
_recolher: function (q) {
var r = this._amb; if (!r) return;
r.setAttribute("data-na-fechado", q ? "1" : "0");
var s = r.querySelector('[data-na="recolher"]');
s.textContent = q ? "+" : "−";
s.setAttribute("aria-expanded", q ? "false" : "true");
s.title = q ? "Mostrar" : "Recolher";
s.setAttribute("aria-label", (q ? "Mostrar" : "Recolher") + " as ferramentas do módulo");
},
_aviso: function (q) {
var r = this._amb && this._amb.querySelector(".na-aviso");
if (r) r.textContent = q || "";
},
usar: function (q) {
var r = c().ferramenta(q);
if (!r) return { ok: false, motivo: "Ferramenta desconhecida." };
var s = m(), t = c().estado(r, s), u = f();
if (t.estado === "trancada") {
if (u && u.escolherDisciplina) u.escolherDisciplina(t.disc);
return { ok: false, trancada: true };
}
if (t.estado !== "pronta" || !u) return { ok: false, motivo: "Ainda não disponível." };
var v = d().disponibilidade(r.cmd);
if (!v.ok) {
this._recolher(false);
this._aviso(r.nome + ": " + v.motivo);
return { ok: false, motivo: v.motivo };
}
this._aviso("");
if (t.disc && t.disc !== s.atual()) u.escolherDisciplina(t.disc);
var w = u.executar(r.cmd);
if (w && w.ok !== false) {
if (a.matchMedia && a.matchMedia("(max-width: 720px)").matches) this._recolher(true);
if (r.ir) this.mostrarTrecho(r.ir);
}
return w;
},
mostrarTrecho: function (q) {
var r = 0, s = 0;
(function t() {
var u = null;
try { u = b.querySelector(q); } catch (w) { return; }
if (u) {
var v = u;
while (v) { if (v.tagName === "DETAILS") v.open = true; v = v.parentNode; }
try { u.scrollIntoView({ block: "start" }); } catch (w) {}
s++;
}
r++;
if (r < 40 && s < 3) a.setTimeout(t, u ? 500 : 150);
})();
}
};
a.NativMenuUI = p;
if (typeof module !== "undefined" && module.exports) module.exports = p;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
