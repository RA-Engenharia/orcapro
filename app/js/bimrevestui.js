/*RA:4e0bd1095f1529c6b62d8c6c7075be2c:02a6642f53fd9100b5d2706c8f28448f*/
(function (a) {
"use strict";
var b = 6, c = 160;
function d() { return a.BimPintarCat || (typeof require === "function" ? require("./bimpintarcat.js") : null); }
function e() { return a.BimRevest || (typeof require === "function" ? require("./bimrevest.js") : null); }
function f() { try { return a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; } catch (sa) { return null; } }
function g() { var sa = f(); return sa ? sa.revest : null; }
function h(sa) { return String(sa == null ? "" : sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function i(sa) { return String(Math.round(sa * 100) / 100).replace(".", ","); }
function j(sa) { return sa == null ? "" : (Math.round(sa * 1000) / 1000).toFixed(2).replace(".", ","); }
function k(sa, ta) { return a.Icones && a.Icones.solo ? a.Icones.solo(sa, ta || 16) : ""; }
function l(sa) { try { if (a.BimShell) a.BimShell.status(sa); } catch (ta) {} }
var m = [
{ id: "vol", rotulo: "Com volume", chips: [["rev-pedra", "Pedras", "Pedras naturais"], ["rev-madeira", "Madeira", "Ripado e madeira"], ["rev-tijolo", "Cerâmica", "Tijolinho e cerâmica"], ["rev-placa", "Gesso", "Concreto e gesso 3D"], ["rev-verde", "Plantas", "Grama e plantas de muro"]] },
{ id: "liso", rotulo: "Lisos e tintas", chips: [["tintas", "Tintas", "Tintas"], ["ceramicos", "Porcelanato", "Porcelanato e cerâmica"], ["pedras", "Mármore", "Mármore, granito e quartzo"], ["madeira", "MDF", "MDF"], ["metais", "Metais", "Metais"], ["outros", "Outros", "Vidro, papel de parede e cimento"], ["padrao", "Padrão RA", "Padrão RA"]] }
];
var n = { no: null, lado: "vol", chip: "", tinta: "", busca: "", item: null, rev: null, ref: null, barra: null, ajuste: {}, tempo: 0 }, o = null, p = 0;
function q(sa) { var ta = sa.nome.indexOf(" — "); return ta < 0 ? sa.nome : sa.nome.slice(ta + 3).replace(/ \(RA-\w+\)$/, ""); }
function r(sa) { return d().grupoItens("tintas").filter(function (ta) { return ta.sub === sa; }); }
function s() { var sa = {}, ta = []; d().grupoItens("tintas").forEach(function (ua) { if (!sa[ua.sub]) { sa[ua.sub] = 1; ta.push(ua.sub); } }); return ta; }
function t(sa) {
var ta = m.filter(function (va) { return va.id === sa.lado; })[0] || m[0], ua;
if (sa.busca && sa.busca.trim()) {
ua = d().pesquisar(sa.busca); ua.sort(function (va, wa) { return (wa.volume ? 1 : 0) - (va.volume ? 1 : 0); });
return [{ titulo: ua.length === 1 ? "1 encontrado" : ua.length + " encontrados", itens: ua.slice(0, c), corte: ua.length > c, busca: true }];
}
return ta.chips.filter(function (va) { return !sa.chip || sa.chip === va[0]; }).map(function (va) {
if (va[0] !== "tintas") return { titulo: va[2], itens: d().grupoItens(va[0]) };
var wa = s(), xa = wa.indexOf(sa.tinta) >= 0 ? sa.tinta : wa[0]; return { titulo: va[2], itens: r(xa), tintas: wa, sub: xa };
});
}
function u(sa) {
var ta = d().bolaDe(sa);
if (ta.charAt(0) === "_") return '<span class="rvt-esf rvt-tinta' + (ta === "_rugoso" ? " rvt-rugoso" : "") + '" style="--c:' + h(sa.cor) + '"></span>';
return '<span class="rvt-esf"><img src="img/revest/' + ta + '.webp" alt="" draggable="false" loading="lazy" decoding="async"></span>';
}
function v(sa) {
return '<button type="button" class="rvt-bola" data-id="' + h(sa.id) + '" aria-pressed="' + (n.item && n.item.id === sa.id ? "true" : "false") + '" title="' + h(sa.nome) + '">' + u(sa) + '<span class="rvt-nome">' + h(q(sa)) + "</span></button>";
}
function w(sa) { return n.no ? n.no.querySelector(sa) : null; }
function x() {
var sa = w(".rvt-grade"); if (!sa) return;
sa.innerHTML = t(n).map(function (ta) {
return '<section class="rvt-sec"><div class="rvt-sec-tit"><h4>' + h(ta.titulo) + "</h4>" +
(ta.tintas ? '<select data-rvt="tinta" aria-label="Tipo de tinta">' + ta.tintas.map(function (ua) { return "<option" + (ua === ta.sub ? " selected" : "") + ">" + h(ua) + "</option>"; }).join("") + "</select>" : "") + "</div>" +
(ta.itens.length ? '<div class="rvt-bolas' + (ta.tintas ? " rvt-miudas" : "") + '">' + ta.itens.map(v).join("") + "</div>" : '<p class="rvt-vazio">Nada com esse nome. Tente a cor ou o tipo: pedra, ripado, hera, cinza.</p>') +
(ta.corte ? '<p class="rvt-vazio">Mostrando os ' + c + " primeiros. Escreva mais uma palavra para fechar a lista.</p>" : "") + "</section>";
}).join("");
}
function y() {
var sa = m.filter(function (ua) { return ua.id === n.lado; })[0], ta = w(".rvt-chips"); if (!ta) return;
[].forEach.call(n.no.querySelectorAll("[data-lado]"), function (ua) { ua.setAttribute("aria-pressed", ua.getAttribute("data-lado") === n.lado ? "true" : "false"); });
ta.innerHTML = [["", "Todos"]].concat(sa.chips).map(function (ua) { return '<button type="button" data-chip="' + ua[0] + '" aria-pressed="' + (ua[0] === n.chip ? "true" : "false") + '" title="' + h(ua[2] || "") + '">' + h(ua[1]) + "</button>"; }).join("");
}
function z() { if (n.no) [].forEach.call(n.no.querySelectorAll(".rvt-bola"), function (sa) { sa.setAttribute("aria-pressed", n.item && sa.getAttribute("data-id") === n.item.id ? "true" : "false"); }); }
function A() {
var sa = g(), ta = sa ? sa.atual() : null; if (!ta || !n.no) return;
["de", "ate"].forEach(function (ua) { var va = w('.rvt-alt [data-prox="' + ua + '"]'); if (va && va !== document.activeElement) va.value = j(ta[ua]); });
}
function B(sa) {
var ta = "rvt-c-" + sa.campo, ua;
if (sa.un === "cor") ua = '<input type="color" id="' + ta + '" data-campo="' + sa.campo + '" value="' + h(sa.valor || "#888888") + '">';
else if (sa.un === "op") ua = '<select id="' + ta + '" data-campo="' + sa.campo + '">' + sa.opcoes.map(function (va) { return '<option value="' + va[0] + '"' + (va[0] === sa.valor ? " selected" : "") + ">" + h(va[1]) + "</option>"; }).join("") + "</select>";
else ua = '<span class="rvt-med"><input id="' + ta + '" data-campo="' + sa.campo + '" inputmode="decimal" value="' + i(sa.valor) + '"><i>' + sa.un + "</i></span>";
return "<label>" + h(sa.rotulo) + ua + "</label>";
}
function C(sa) { return sa.volume ? (sa.sub || "") : (sa.codigo ? "Composição SINAPI " + sa.codigo : (sa.aOrcar ? "A orçar: ainda sem composição" : "")); }
function D(sa, ta, ua, va, wa) { return '<button type="button" class="rvt-bt' + (wa ? " " + wa : "") + '" data-rvt="' + sa + '" title="' + h(va) + '">' + k(ta, 14) + "<span>" + h(ua) + "</span></button>"; }
function E() {
var sa = g(), ta = n.ref, ua = sa && ta ? sa.dados(ta) : null, va = ua ? sa.previa(ta, {}) : null; if (!ua) return null;
return { comodo: !!ta.comodo, parte: !!(ta.comodo && ta.camada), piso: !!(ta.comodo && ta.face === "topo"), de: ua.de != null ? ua.de : null, ate: ua.ate != null ? ua.ate : null, rev: ua.rev || null, forma: ua.forma || "", material: ua.material, texto: va && !va.erro ? va.area.toFixed(2).replace(".", ",") + " m² " + va.onde : "" };
}
function F(sa) {
if (sa.comodo) return "";
return '<span class="rvt-alt">De <input data-alt="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros" value="' + j(sa.de) + '"> até <input data-alt="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros" value="' + j(sa.ate) + '"> m</span>';
}
function G(sa) { return (!sa.comodo || (sa.piso && (sa.parte || !!(n.ref && n.ref.antes)))) && !!(a.BimDelimitaUI && a.BimDelimitaUI.abrir); }
function H(sa) { return sa.comodo ? "Só numa parte do piso: desenhe a área; o resto fica como estava" : "Abre a parede de frente para desenhar onde o revestimento fica: retas, arcos, curvas"; }
function I(sa) { return sa.parte ? "Tira esta parte: o piso de baixo aparece ali" : "Tira o revestimento desta face"; }
function J() {
var sa = w(".rvt-ficha"), ta = n.item, ua, va; if (!sa) return;
if (!ta) { sa.innerHTML = '<p class="rvt-dica">Puxe uma bola até a parede, o muro ou o piso e solte: já sai revestido. Ou clique na bola e depois na parede.</p>'; return; }
va = E();
ua = '<div class="rvt-fi-tit">' + u(ta) + "<div><b>" + h(ta.nome) + "</b><span>" + h(C(ta)) + "</span></div></div>";
if (n.rev) {
ua += '<div class="rvt-fi-campos">' + e().ajustes(n.rev).map(B).join("") + "</div>";
ua += '<div class="rvt-fi-bts">' + (e().embaralha(n.rev) ? D("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + (K() ? D("padrao", "restaurar", "Voltar ao padrão", "As medidas de fábrica deste revestimento") : "") + "</div>";
}
if (va) ua += '<div class="rvt-fi-face"><b>' + h(va.texto) + "</b>" + F(va) + '<div class="rvt-fi-bts">' + (G(va) ? D("delimitar", "editar", "Delimitar", H(va), "rvt-bt-forte") : "") + D("remover", "lixeira", "Remover", I(va)) + "</div></div>";
sa.innerHTML = ua;
}
function K() { var sa = n.item && n.item.rev, ta; if (!sa || !n.rev) return false; for (ta in n.rev) if (ta !== "semente" && String(n.rev[ta]) !== String(sa[ta])) return true; return false; }
function L(sa, ta) {
n.item = sa; n.rev = sa.rev ? (n.ajuste[sa.id] || sa.rev) : null; n.ref = null; da();
if (ta && a.BIM && a.BIM.editarArmar) a.BIM.editarArmar("pintar");
if (d().host && d().host.escolher) d().host.escolher(sa, n.rev);
z(); J();
}
function M() { var sa = { material: n.item.material, codigo: n.item.codigo || "" }; if (n.rev) sa.rev = n.rev; return sa; }
function N() { var sa = g(), ta = sa ? sa.atual() : null; return ta ? { de: ta.de, ate: ta.ate } : {}; }
function O(sa, ta) {
var ua = g(), va = E(), wa = f();
n.rev = sa; n.ajuste[n.item.id] = sa; if (wa && wa.p4) wa.p4({ rev: sa });
if (va && va.rev && ua) { var xa = ua.mudar(n.ref, { rev: sa }); if (xa.ok) W(xa.ref); }
else if (ta) l(ta);
J(); ca();
}
function P(sa) {
var ta = sa.getAttribute("data-campo"), ua = e().ajustes(n.rev).filter(function (wa) { return wa.campo === ta; })[0], va = e().comAjuste(n.rev, ta, sa.value);
if (!va) { if (ua) l(ua.rotulo + ": use um número de " + i(ua.min) + " a " + i(ua.max) + " " + ua.un + "."); J(); return; }
O(va, "A medida vale para as próximas faces.");
}
function Q() { var sa = {}, ta; for (ta in n.rev) sa[ta] = n.rev[ta]; sa.semente = 1 + Math.floor(Math.random() * 99998); O(sa, "Embaralhado: vale para as próximas faces."); }
function R(sa) { var ta = a.BimPrecisao, ua = String(sa || "").trim(), va; if (!ua) return null; va = ta && ta.lerNumero ? ta.lerNumero(ua) : parseFloat(ua.replace(",", ".")); return va != null && isFinite(va) && va >= 0 && va <= 100 ? (va > 0 ? va : null) : NaN; }
function S(sa) {
var ta = sa.getAttribute("data-alt"), ua = R(sa.value), va = g(), wa = {};
if (ua !== ua) { l("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (ta === "ate" ? "até o topo." : "da base.")); J(); ca(); return; }
wa[ta] = ua; if (va && n.ref) { var xa = va.mudar(n.ref, wa); if (xa.ok) W(xa.ref); else l(xa.erro); }
J(); ca();
}
function T(sa) {
var ta = sa.getAttribute("data-prox"), ua = R(sa.value), va = f(), wa = {};
if (ua !== ua) l("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (ta === "ate" ? "até o topo." : "da base."));
else if (va && va.p4) { wa[ta] = ua; va.p4(wa); }
sa.blur(); A();
}
function U() { var sa = g(); if (sa && n.ref) sa.remover(n.ref); n.ref = null; da(); J(); }
function V() {
if (!n.ref || !a.BimDelimitaUI || !a.BimDelimitaUI.abrir) return;
var sa = n.ref, ta; da();
if (sa.comodo && !sa.camada) {
ta = g(); var ua = ta && ta.parcial ? ta.parcial(sa) : null;
if (!ua || !ua.ok) { if (ua && ua.erro) l(ua.erro); return; }
W(ua.ref); sa = n.ref; J();
}
a.BimDelimitaUI.abrir(sa);
}
function W(sa) {
var ta = sa ? { id: sa.id, face: sa.face, camada: sa.camada, regiao: sa.regiao, comodo: !!sa.comodo } : null;
if (ta && sa.antes) { ta.antes = sa.antes; ta.codigo = sa.codigo || ""; }
if (ta && sa.voltar) { ta.voltar = sa.voltar; ta.original = sa.original; }
n.ref = ta;
}
function X(sa) {
var ta = sa.target && sa.target.closest ? sa.target.closest(".rvt-bola") : null; if (!ta || (sa.button != null && sa.button !== 0)) return;
if (o) $(null, true);
var ua = d().porId(ta.getAttribute("data-id")); if (!ua) return;
o = { b: ta, t: ua, id: sa.pointerId, x0: sa.clientX, y0: sa.clientY, x: sa.clientX, y: sa.clientY, on: false, q: 0, el: null };
try { ta.setPointerCapture(sa.pointerId); } catch (va) {}
}
function Y() {
o.on = true;
if (!n.item || n.item.id !== o.t.id) { n.item = o.t; n.rev = o.t.rev ? (n.ajuste[o.t.id] || o.t.rev) : null; }
n.ref = null; da(); z(); J();
o.el = document.createElement("div"); o.el.className = "rvt-fantasma"; o.el.innerHTML = u(o.t); document.body.appendChild(o.el);
document.documentElement.classList.add("rvt-puxando");
}
function Z(sa) {
if (!o || sa.pointerId !== o.id) return;
o.x = sa.clientX; o.y = sa.clientY;
if (!o.on) { if (Math.abs(o.x - o.x0) + Math.abs(o.y - o.y0) < b) return; Y(); }
sa.preventDefault(); if (!o.q) o.q = a.requestAnimationFrame(_);
}
function _() {
if (!o) return; o.q = 0;
if (o.el) o.el.style.transform = "translate(" + o.x + "px," + o.y + "px)";
var sa = g(), ta = !!sa && sa.sobre(o.x, o.y), ua = null;
if (ta) ua = sa.realce(o.x, o.y, M(), N()); else if (sa) sa.limpar();
if (o.el) o.el.setAttribute("data-em", ta && ua && !ua.erro ? "1" : "0");
}
function $(sa, ta) {
if (!o || (sa && sa.pointerId != null && sa.pointerId !== o.id)) return;
var ua = o, va = g(), wa; o = null;
if (ua.q) a.cancelAnimationFrame(ua.q);
if (!ua.on) return;
p = Date.now(); document.documentElement.classList.remove("rvt-puxando");
if (ua.el && ua.el.parentNode) ua.el.parentNode.removeChild(ua.el);
try { ua.b.releasePointerCapture(ua.id); } catch (xa) {}
if (va) va.limpar(); if (ta) return;
if (!va) { l("Abra um projeto com o modelo 3D para aplicar o revestimento."); return; }
if (!va.sobre(sa.clientX, sa.clientY)) { l("Solte a bola em cima de uma parede, muro, piso, pilar ou laje na vista 3D."); return; }
wa = va.soltar(sa.clientX, sa.clientY, M(), N());
if (wa.ok) { W(wa.ref); J(); aa(sa.clientX, sa.clientY); }
}
function aa(sa, ta) {
var ua = g(), va = ua && ua.host(); da(); if (!va || !E()) return;
var wa = document.createElement("div"); wa.className = "rvt-barra"; wa.setAttribute("role", "group"); wa.setAttribute("aria-label", "Revestimento aplicado"); va.appendChild(wa); n.barra = wa;
["pointerdown", "pointerup", "wheel", "dblclick"].forEach(function (za) { wa.addEventListener(za, function (Aa) { Aa.stopPropagation(); }); });
wa.addEventListener("keydown", function (za) { za.stopPropagation(); if (za.key === "Escape") da(); else if (za.key === "Enter" && za.target.tagName === "INPUT") za.target.blur(); });
wa.addEventListener("click", ea); wa.addEventListener("change", fa);
ca();
var xa = va.getBoundingClientRect(), ya = ba(ua.naTela(n.ref), { w: wa.offsetWidth, h: wa.offsetHeight }, { w: xa.width, h: xa.height }, { x: sa - xa.left, y: ta - xa.top });
wa.style.left = ya.x + "px"; wa.style.top = ya.y + "px";
}
function ba(sa, ta, ua, va) {
var wa = 14, xa = 8, ya = sa ? (Math.max(sa.x0, 0) + Math.min(sa.x1, ua.w)) / 2 : va.x, za = sa ? (Math.max(sa.y0, 0) + Math.min(sa.y1, ua.h)) / 2 : va.y;
function Aa(Da, Ea) { return Math.round(Math.max(xa, Math.min(Ea, Da))); }
var Ba = Aa(ya - ta.w / 2, ua.w - ta.w - xa), Ca = Aa(za - ta.h / 2, ua.h - ta.h - xa);
if (!sa) return { x: Ba, y: Aa(va.y + 20, ua.h - ta.h - xa) };
if (sa.y1 + wa + ta.h <= ua.h - xa) return { x: Ba, y: Math.round(Math.max(xa, sa.y1 + wa)) };
if (sa.y0 - wa - ta.h >= xa) return { x: Ba, y: Math.round(sa.y0 - wa - ta.h) };
if (sa.x1 + wa + ta.w <= ua.w - xa) return { x: Math.round(sa.x1 + wa), y: Ca };
if (sa.x0 - wa - ta.w >= xa) return { x: Math.round(sa.x0 - wa - ta.w), y: Ca };
return { x: Ba, y: Math.round(Math.max(xa, ua.h - ta.h - xa)) };
}
function ca() {
var sa = n.barra, ta = sa ? E() : null; if (!sa) return; if (!ta) { da(); return; }
sa.innerHTML = '<div class="rvt-ba-tit">' + (n.item ? u(n.item) : "") + "<div><b>" + h(ta.material) + "</b><span>" + h(ta.texto) + '</span></div><button type="button" class="rvt-x" data-rvt="fechar-barra" title="Fechar (Esc)" aria-label="Fechar">' + k("fechar", 14) + "</button></div>" +
'<div class="rvt-ba-lin">' + F(ta) + (G(ta) ? D("delimitar", "editar", "Delimitar", H(ta), "rvt-bt-forte") : "") +
(ta.rev && e().embaralha(ta.rev) ? D("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + D("remover", "lixeira", "Remover", I(ta)) + "</div>";
}
function da() { var sa = n.barra; n.barra = null; if (sa && sa.parentNode) sa.parentNode.removeChild(sa); }
function ea(sa) {
var ta = sa.target && sa.target.closest ? sa.target.closest("button") : null; if (!ta) return;
if (ta.classList.contains("rvt-bola")) { if (Date.now() - p < 300) return; var ua = d().porId(ta.getAttribute("data-id")); if (ua) L(ua, true); return; }
if (ta.hasAttribute("data-lado")) { n.lado = ta.getAttribute("data-lado"); n.chip = ""; y(); x(); w(".rvt-grade").scrollTop = 0; return; }
if (ta.hasAttribute("data-chip")) { n.chip = ta.getAttribute("data-chip"); y(); x(); w(".rvt-grade").scrollTop = 0; return; }
var va = ta.getAttribute("data-rvt");
if (va === "fechar") ma(); else if (va === "fechar-barra") da(); else if (va === "embaralhar") Q(); else if (va === "remover") U(); else if (va === "delimitar") V();
else if (va === "padrao") { delete n.ajuste[n.item.id]; O(n.item.rev, "Medidas de fábrica de volta."); delete n.ajuste[n.item.id]; }
}
function fa(sa) {
var ta = sa.target; if (!ta || !ta.getAttribute) return;
if (ta.hasAttribute("data-campo")) P(ta); else if (ta.hasAttribute("data-alt")) S(ta); else if (ta.hasAttribute("data-prox")) T(ta);
else if (ta.getAttribute("data-rvt") === "tinta") { n.tinta = ta.value; x(); }
}
function ga(sa) { if (sa.key !== "Escape") return; if (o && o.on) { sa.preventDefault(); sa.stopPropagation(); $(null, true); } else if (n.barra) da(); }
function ha(sa) { if (!n.barra || n.barra.contains(sa.target)) return; var ta = g(), ua = ta && ta.host(); if (!ua || !ua.contains(sa.target)) return; if (sa.type === "pointerdown") n._pd = { x: sa.clientX, y: sa.clientY }; else if (n._pd && sa.button === 0 && Math.abs(sa.clientX - n._pd.x) + Math.abs(sa.clientY - n._pd.y) < b) da(); }
function ia(sa) {
if (!sa) return; n.no = sa; if (sa.__rvt) { na(); return; } sa.__rvt = 1;
sa.innerHTML = '<div class="rv-doca-cab"><span>Revestimentos</span><button type="button" class="rv-x" data-rvt="fechar" title="Fechar o painel" aria-label="Fechar o painel">' + (k("fechar", 14) || "×") + "</button></div>" +
'<div class="rvt"><div class="rvt-topo"><input type="search" class="rvt-busca" placeholder="Buscar pedra, ripado, hera, azul" aria-label="Buscar revestimento">' +
'<div class="rvt-lados" role="group" aria-label="Com volume ou liso">' + m.map(function (ta) { return '<button type="button" data-lado="' + ta.id + '">' + ta.rotulo + "</button>"; }).join("") + '</div><div class="rvt-chips" role="group" aria-label="Filtrar"></div>' +
'<label class="rvt-alt" title="Vale para a próxima face. Vazio: da base ao topo da parede.">Aplicar de <input data-prox="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros"> até <input data-prox="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros"> m</label></div>' +
'<div class="rvt-grade"></div><div class="rvt-ficha"></div></div>';
sa.addEventListener("click", ea); sa.addEventListener("change", fa);
sa.addEventListener("input", function (ta) { if (!ta.target.classList.contains("rvt-busca")) return; n.busca = ta.target.value; clearTimeout(n.tempo); n.tempo = setTimeout(x, 120); });
sa.addEventListener("keydown", function (ta) { if (/^(INPUT|SELECT)$/.test(ta.target.tagName)) { ta.stopPropagation(); if (ta.key === "Enter" && ta.target.tagName === "INPUT") ta.target.blur(); } });
sa.addEventListener("pointerdown", X); sa.addEventListener("pointermove", Z); sa.addEventListener("pointerup", function (ta) { $(ta); }); sa.addEventListener("pointercancel", function (ta) { $(ta, true); });
sa.addEventListener("dragstart", function (ta) { ta.preventDefault(); });
if (!n.global) { n.global = 1; document.addEventListener("keydown", ga, true); document.addEventListener("pointerdown", ha, true); document.addEventListener("pointerup", ha, true); }
y(); x(); J(); A();
}
function ja() { return a.BimShell && a.BimShell.painelRevest ? a.BimShell : null; }
function ka() { var sa = ja(); return !!(sa && sa.revestAberto && sa.revestAberto()); }
function la() { var sa = ja(); return sa ? sa.painelRevest(true) : false; }
function ma() { da(); if (o) $(null, true); var sa = ja(); return sa ? sa.painelRevest(false) : false; }
function na() {
if (!n.no) return; var sa = g();
if (n.ref && (!sa || !sa.dados(n.ref))) { n.ref = null; da(); J(); } else if (n.barra) ca();
var ta = sa ? sa.atual() : null, ua = ta && ta.armado ? d().porNome(ta.material) : null;
if (ua && (!n.item || n.item.id !== ua.id)) { n.item = ua; n.rev = ta.rev || ua.rev || null; z(); J(); }
A();
}
function oa(sa) { if (!n.no || !n.item) return; W(sa); J(); }
function pa(sa, ta) {
var ua = ka() ? g() : null, va = ua && ua.atual(), wa, xa; if (!ua || !va || va.ferramenta) return false;
wa = ua.alvoEm(sa, ta); if (!wa || wa.erro || wa.vao != null) return false;
if (!wa.dados && wa.tipo !== "ambiente") { wa.camada = ua.camadaDe(wa); if (wa.camada) wa.dados = ua.dados(wa); }
if (!wa.dados) return false;
xa = d().porNome(wa.dados.material); if (xa) { n.item = xa; n.rev = wa.dados.rev ? e().receita(wa.dados.rev) : null; z(); }
W({ id: wa.id, face: wa.face, camada: wa.camada, regiao: wa.regiao, comodo: wa.tipo === "ambiente" }); J();
if (!E() || !G(E())) { aa(sa, ta); return true; }
V(); return true;
}
function qa(sa) {
var ta = a.BimRibbon; if (!ta || !sa || !d() || !e()) return false;
ta.acrescentar("acabamentos", "Acabamentos", "Pintar", [
{ id: "revestimentos", rotulo: "Revestimentos", icone: "revestimento", grande: true, tipo: "alterna",
dica: "Abre a aba com as texturas em bolas: pedras naturais, ripado e madeira, tijolinho, gesso 3D, grama e plantas de muro, tintas e porcelanatos. Puxe a bola até a parede, o muro ou o piso e solte: ele sai com as peças em volume. Depois mude a altura ou delimite com retas, arcos e curvas." }
]);
sa["revestimentos"] = function () { var ua = ja(); return ua ? (ua.painelRevest(), true) : false; };
return true;
}
var ra = {
bola: u,
registrar: qa, montar: ia, abrir: la, fechar: ma, aberto: ka, sincronizar: na, aoAplicar: oa, cliqueEm: pa, escolher: L,
estado: function () { return { lado: n.lado, chip: n.chip, item: n.item ? n.item.id : null, rev: n.rev, ref: n.ref, barra: !!n.barra, puxando: !!(o && o.on) }; },
_p: { secoes: t, lugarBarra: ba, curto: q, LADOS: m, MAX_LISTA: c }
};
if (typeof module !== "undefined" && module.exports) module.exports = ra;
a.BimRevestUI = ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
