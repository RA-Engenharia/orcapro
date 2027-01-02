/*RA:aef94655a16a2592b94eb447b0f5f57d:32d6894191890dac0ab5c087e8cccc5c*/
(function (a) {
"use strict";
var b = 6, c = 160;
function d() { return a.BimPintarCat || (typeof require === "function" ? require("./bimpintarcat.js") : null); }
function e() { return a.BimRevest || (typeof require === "function" ? require("./bimrevest.js") : null); }
function f() { try { return a.BIM && a.BIM.precisao ? a.BIM.precisao() : null; } catch (Fa) { return null; } }
function g() { return a.BimPinturaPeca || null; }
function h() { var Fa = f(); return Fa ? Fa.revest : null; }
function i(Fa) { return String(Fa == null ? "" : Fa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function j(Fa) { return String(Math.round(Fa * 100) / 100).replace(".", ","); }
function k(Fa) { return Fa == null ? "" : (Math.round(Fa * 1000) / 1000).toFixed(2).replace(".", ","); }
function l(Fa, Ga) { return a.Icones && a.Icones.solo ? a.Icones.solo(Fa, Ga || 16) : ""; }
function m(Fa) { try { if (a.BimShell) a.BimShell.status(Fa); } catch (Ga) {} }
var n = [
{ id: "vol", rotulo: "Com volume", chips: [["rev-pedra", "Pedras", "Pedras naturais"], ["rev-madeira", "Madeira", "Ripado e madeira"], ["rev-tijolo", "Cerâmica", "Tijolinho e cerâmica"], ["rev-placa", "Gesso", "Concreto e gesso 3D"], ["rev-verde", "Plantas", "Grama e plantas de muro"]] },
{ id: "liso", rotulo: "Lisos", chips: [["ceramicos", "Porcelanato", "Porcelanato e cerâmica"], ["pedras", "Mármore", "Mármore, granito e quartzo"], ["madeira", "MDF", "MDF"], ["metais", "Metais", "Metais"], ["outros", "Outros", "Vidro, papel de parede e cimento"], ["padrao", "Padrão RA", "Padrão RA"]] },
{ id: "tinta", rotulo: "Tintas e verniz", chips: [["pp-madeira", "Madeira", "Móvel, porta e madeira"], ["pp-metal", "Metal", "Portão, grade, esquadria e aço"], ["tintas", "Casa e muro", "Casa e muro"]] }
];
var o = { no: null, lado: "vol", chip: "", tinta: "", busca: "", brilho: "brilhante", livre: {}, item: null, rev: null, ref: null, barra: null, ajuste: {}, tempo: 0 }, p = null, q = 0;
function r(Fa) { if (Fa.curto) return Fa.curto; var Ga = Fa.nome.indexOf(" — "); return Ga < 0 ? Fa.nome : Fa.nome.slice(Ga + 3).replace(/ \(RA-\w+\)$/, ""); }
function s(Fa) { return d().grupoItens("tintas").filter(function (Ga) { return Ga.sub === Fa; }); }
function t() { var Fa = {}, Ga = []; d().grupoItens("tintas").forEach(function (Ha) { if (!Fa[Ha.sub]) { Fa[Ha.sub] = 1; Ga.push(Ha.sub); } }); return Ga; }
function u(Fa) { return (g() && g().deId(Fa)) || d().porId(Fa); }
function v(Fa) { var Ga = g() && g().deNome(Fa); return d().porNome(Fa) || (Ga ? g().item(Ga.cod) : null); }
function w(Fa, Ga) { var Ha = g().itens(Fa, Ga.brilho), Ia = (Ga.livre || {})[Fa], Ja = Ia ? g().item(g().codigo(Fa, Ia, g().brilhoDe(Fa, Ga.brilho))) : null; return Ja ? [Ja].concat(Ha) : Ha; }
function x(Fa, Ga, Ha) {
return g().SECOES[Fa.slice(3)].filter(function (Ia) { var Ja = Ha[Ia]; Ha[Ia] = 1; return !Ja; }).map(function (Ia) {
var Ja = g().acab(Ia); return { titulo: Ja.nome, dica: Ja.dica, itens: w(Ia, Ga), livre: Ja.paleta === "tons" ? "" : Ia, miudas: Ja.paleta !== "tons" };
});
}
function y(Fa) { var Ga = g() && /^(.+) · (\S+)$/.exec(Fa || ""), Ha = Ga ? d().TIPOS_TINTA.filter(function (Ia) { return Ia.rotulo === Ga[1]; })[0] : null; return Ha && g().acab(Ha.id) && g().acab(Ha.id).classes[0] === "alvenaria" ? Ha.id + "." + Ga[2] : ""; }
function z(Fa) {
var Ga = n.filter(function (Ka) { return Ka.id === Fa.lado; })[0] || n[0], Ha;
if (Fa.busca && Fa.busca.trim()) {
Ha = d().pesquisar(Fa.busca); Ha.sort(function (Ka, La) { return (La.volume ? 1 : 0) - (Ka.volume ? 1 : 0); });
if (g()) Ha = g().pesquisar(Fa.busca, Fa.brilho).concat(Ha);
return [{ titulo: Ha.length === 1 ? "1 encontrado" : Ha.length + " encontrados", itens: Ha.slice(0, c), corte: Ha.length > c, busca: true }];
}
var Ia = [], Ja = {};
Ga.chips.filter(function (Ka) { return !Fa.chip || Fa.chip === Ka[0]; }).forEach(function (Ka) { Ia = Ia.concat(Ka[0].indexOf("pp-") === 0 ? (g() ? x(Ka[0], Fa, Ja) : []) : A(Ka, Fa)); });
return Ia;
}
function A(Fa, Ga) {
if (Fa[0] !== "tintas") return { titulo: Fa[2], itens: d().grupoItens(Fa[0]) };
var Ha = t(), Ia = Ha.indexOf(Ga.tinta) >= 0 ? Ga.tinta : Ha[0], Ja = y(Ia), Ka = Ja && (Ga.livre || {})[Ja], La = Ka ? g().item(Ja.replace(".", "." + Ka + ".")) : null;
return { titulo: Fa[2], itens: La ? [La].concat(s(Ia)) : s(Ia), tintas: Ha, sub: Ia, livre: Ja, miudas: true };
}
function B(Fa) {
var Ga = Fa.bola || d().bolaDe(Fa);
if (Ga.indexOf("_b-") === 0) return '<span class="rvt-esf rvt-tinta rvt-' + Ga.slice(3) + '" style="--c:' + i(Fa.cor) + '"></span>';
if (Ga.charAt(0) === "_") return '<span class="rvt-esf rvt-tinta' + (Ga === "_rugoso" ? " rvt-rugoso" : "") + '" style="--c:' + i(Fa.cor) + '"></span>';
return '<span class="rvt-esf"><img src="img/revest/' + Ga + '.webp" alt="" draggable="false" loading="lazy" decoding="async"></span>';
}
function C(Fa) {
return '<button type="button" class="rvt-bola" data-id="' + i(Fa.id) + '" aria-pressed="' + (o.item && o.item.id === Fa.id ? "true" : "false") + '" title="' + i(Fa.nome) + '">' + B(Fa) + '<span class="rvt-nome">' + i(r(Fa)) + "</span></button>";
}
function D(Fa) { return '<label class="rvt-bola rvt-outra" title="Escolher outra cor"><span class="rvt-esf"><i aria-hidden="true">+</i><input type="color" data-livre="' + i(Fa) + '" aria-label="Outra cor" value="' + i(o.livre[Fa] || "#7a8f9c") + '"></span><span class="rvt-nome">Outra cor</span></label>'; }
function E(Fa) { return o.no ? o.no.querySelector(Fa) : null; }
function F() {
var Fa = E(".rvt-grade"); if (!Fa) return;
Fa.innerHTML = z(o).map(function (Ga) {
return '<section class="rvt-sec"><div class="rvt-sec-tit"><h4>' + i(Ga.titulo) + "</h4>" +
(Ga.tintas ? '<select data-rvt="tinta" aria-label="Tipo de tinta">' + Ga.tintas.map(function (Ha) { return "<option" + (Ha === Ga.sub ? " selected" : "") + ">" + i(Ha) + "</option>"; }).join("") + "</select>" : "") + "</div>" +
(Ga.dica ? '<p class="rvt-sec-dica">' + i(Ga.dica) + "</p>" : "") +
(Ga.itens.length ? '<div class="rvt-bolas' + (Ga.miudas ? " rvt-miudas" : "") + '">' + Ga.itens.map(C).join("") + (Ga.livre ? D(Ga.livre) : "") + "</div>" : '<p class="rvt-vazio">Nada com esse nome. Tente a cor ou o tipo: pedra, ripado, hera, cinza.</p>') +
(Ga.corte ? '<p class="rvt-vazio">Mostrando os ' + c + " primeiros. Escreva mais uma palavra para fechar a lista.</p>" : "") + "</section>";
}).join("");
}
function G() {
var Fa = E(".rvt-brilho"), Ga = o.lado === "tinta" && o.chip !== "tintas", Ha = E(".rvt-topo > .rvt-alt"), Ia; if (!Fa || !g()) return;
Ia = h() && h().atual();
Fa.hidden = !Ga; if (Ha) Ha.hidden = Ga && (!!o.chip || !(Ia && (Ia.de || Ia.ate)));
Fa.innerHTML = "<span>Brilho</span>" + g().BRILHOS.map(function (Ja) { return '<button type="button" data-brilho="' + Ja.id + '" aria-pressed="' + (Ja.id === o.brilho) + '">' + Ja.nome + "</button>"; }).join("");
}
function H() {
var Fa = n.filter(function (Ha) { return Ha.id === o.lado; })[0], Ga = E(".rvt-chips"); if (!Ga) return;
[].forEach.call(o.no.querySelectorAll("[data-lado]"), function (Ha) { Ha.setAttribute("aria-pressed", Ha.getAttribute("data-lado") === o.lado ? "true" : "false"); });
Ga.innerHTML = [["", "Todos"]].concat(Fa.chips).map(function (Ha) { return '<button type="button" data-chip="' + Ha[0] + '" aria-pressed="' + (Ha[0] === o.chip ? "true" : "false") + '" title="' + i(Ha[2] || "") + '">' + i(Ha[1]) + "</button>"; }).join("");
G();
}
function I() { if (o.no) [].forEach.call(o.no.querySelectorAll(".rvt-bola"), function (Fa) { Fa.setAttribute("aria-pressed", o.item && Fa.getAttribute("data-id") === o.item.id ? "true" : "false"); }); }
function J() {
var Fa = h(), Ga = Fa ? Fa.atual() : null; if (!Ga || !o.no) return;
["de", "ate"].forEach(function (Ha) { var Ia = E('.rvt-alt [data-prox="' + Ha + '"]'); if (Ia && Ia !== document.activeElement) Ia.value = k(Ga[Ha]); });
}
function K(Fa) {
var Ga = "rvt-c-" + Fa.campo, Ha;
if (Fa.un === "cor") Ha = '<input type="color" id="' + Ga + '" data-campo="' + Fa.campo + '" value="' + i(Fa.valor || "#888888") + '">';
else if (Fa.un === "op") Ha = '<select id="' + Ga + '" data-campo="' + Fa.campo + '">' + Fa.opcoes.map(function (Ia) { return '<option value="' + Ia[0] + '"' + (Ia[0] === Fa.valor ? " selected" : "") + ">" + i(Ia[1]) + "</option>"; }).join("") + "</select>";
else Ha = '<span class="rvt-med"><input id="' + Ga + '" data-campo="' + Fa.campo + '" inputmode="decimal" value="' + j(Fa.valor) + '"><i>' + Fa.un + "</i></span>";
return "<label>" + i(Fa.rotulo) + Ha + "</label>";
}
function L(Fa) { if (Fa.pintura) return ""; return Fa.volume ? (Fa.sub || "") : (Fa.codigo ? "Composição SINAPI " + Fa.codigo : (Fa.aOrcar ? "A orçar: ainda sem composição" : "")); }
function M(Fa, Ga, Ha, Ia, Ja) { return '<button type="button" class="rvt-bt' + (Ja ? " " + Ja : "") + '" data-rvt="' + Fa + '" title="' + i(Ia) + '">' + l(Ga, 14) + "<span>" + i(Ha) + "</span></button>"; }
function N() {
var Fa = h(), Ga = o.ref, Ha = Fa && Ga && Ga.peca ? Fa.peca(Ga) : null;
if (Ga && Ga.peca) return Ha ? { peca: true, outras: Ha.outras, iguais: Ha.iguais, material: g().item(Ha.cod).nome, texto: Ha.parte.charAt(0).toUpperCase() + Ha.parte.slice(1) + " de " + Ha.nome } : null;
var Ia = Fa && Ga ? Fa.dados(Ga) : null, Ja = Ia ? Fa.previa(Ga, {}) : null; if (!Ia) return null;
return { comodo: !!Ga.comodo, parte: !!(Ga.comodo && Ga.camada), piso: !!(Ga.comodo && Ga.face === "topo"), de: Ia.de != null ? Ia.de : null, ate: Ia.ate != null ? Ia.ate : null, rev: Ia.rev || null, forma: Ia.forma || "", material: Ia.material, texto: Ja && !Ja.erro ? Ja.area.toFixed(2).replace(".", ",") + " m² " + Ja.onde : "" };
}
function O(Fa) { return (Fa.outras ? M("toda", "pincel", "Na peça toda", "Passa esta pintura às outras partes que aceitam; vidro, tecido e pedra ficam como são") : "") + (Fa.iguais ? M("iguais", "copiar", Fa.iguais === 1 ? "Na outra igual" : "Nas outras " + Fa.iguais + " iguais", "Copia a pintura desta peça para as iguais da obra") : ""); }
function P(Fa) {
if (Fa.comodo || Fa.peca) return "";
return '<span class="rvt-alt">De <input data-alt="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros" value="' + k(Fa.de) + '"> até <input data-alt="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros" value="' + k(Fa.ate) + '"> m</span>';
}
function Q(Fa) { return !Fa.peca && (!Fa.comodo || (Fa.piso && (Fa.parte || !!(o.ref && o.ref.antes)))) && !!(a.BimDelimitaUI && a.BimDelimitaUI.abrir); }
function R(Fa) { return Fa.comodo ? "Só numa parte do piso: desenhe a área; o resto fica como estava" : "Abre a parede de frente para desenhar onde o revestimento fica: retas, arcos, curvas"; }
function S(Fa) { return Fa.peca ? "Tira a pintura: a parte volta a ser como veio" : Fa.parte ? "Tira esta parte: o piso de baixo aparece ali" : "Tira o revestimento desta face"; }
function T() {
var Fa = E(".rvt-ficha"), Ga = o.item, Ha, Ia; if (!Fa) return;
if (!Ga) { Fa.innerHTML = '<p class="rvt-dica">Puxe uma bola até a parede, o piso ou o móvel e solte: já sai pronto. Ou clique na bola e depois na peça.</p>'; return; }
Ia = N();
Ha = '<div class="rvt-fi-tit">' + B(Ga) + "<div><b>" + i(Ga.nome) + "</b><span>" + i(L(Ga)) + "</span></div></div>";
if (o.rev) {
Ha += '<div class="rvt-fi-campos">' + e().ajustes(o.rev).map(K).join("") + "</div>";
Ha += '<div class="rvt-fi-bts">' + (e().embaralha(o.rev) ? M("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + (U() ? M("padrao", "restaurar", "Voltar ao padrão", "As medidas de fábrica deste revestimento") : "") + "</div>";
}
if (Ia) Ha += '<div class="rvt-fi-face"><b>' + i(Ia.texto) + "</b>" + P(Ia) + '<div class="rvt-fi-bts">' + (Q(Ia) ? M("delimitar", "editar", "Delimitar", R(Ia), "rvt-bt-forte") : "") + O(Ia) + M("remover", "lixeira", "Remover", S(Ia)) + "</div></div>";
Fa.innerHTML = Ha;
}
function U() { var Fa = o.item && o.item.rev, Ga; if (!Fa || !o.rev) return false; for (Ga in o.rev) if (Ga !== "semente" && String(o.rev[Ga]) !== String(Fa[Ga])) return true; return false; }
function V(Fa, Ga) {
o.item = Fa; o.rev = Fa.rev ? (o.ajuste[Fa.id] || Fa.rev) : null; o.ref = null; qa();
if (Ga && a.BIM && a.BIM.editarArmar) a.BIM.editarArmar("pintar");
if (d().host && d().host.escolher) d().host.escolher(Fa, o.rev);
I(); T();
}
function W() { var Fa = { material: o.item.material, codigo: o.item.codigo || "" }; if (o.rev) Fa.rev = o.rev; if (o.item.pintura) Fa.pintura = o.item.pintura; return Fa; }
function X() { var Fa = h(), Ga = Fa ? Fa.atual() : null; return Ga ? { de: Ga.de, ate: Ga.ate } : {}; }
function Y(Fa, Ga) {
var Ha = h(), Ia = N(), Ja = f();
o.rev = Fa; o.ajuste[o.item.id] = Fa; if (Ja && Ja.p4) Ja.p4({ rev: Fa });
if (Ia && Ia.rev && Ha) { var Ka = Ha.mudar(o.ref, { rev: Fa }); if (Ka.ok) ha(Ka.ref); }
else if (Ga) m(Ga);
T(); pa();
}
function Z(Fa) {
var Ga = o.item, Ha, Ia, Ja = h(), Ka = N(), La; o.brilho = Fa;
if (Ga && Ga.pintura) {
Ha = g().partesCod(Ga.pintura); Ia = g().item(g().codigo(Ha.acab, Ha.cor, g().brilhoDe(Ha.acab, Fa)));
if (Ia && Ia.id !== Ga.id) {
o.item = Ia; if (f() && f().p4) f().p4({ pintura: Ia.pintura, material: Ia.material });
if (Ka && Ka.peca && Ja) { La = Ja.pecaPintar(o.ref, Ia.pintura); if (La.ok) ha(La.ref); }
}
}
G(); F(); T(); pa();
}
function _(Fa) {
var Ga = Fa.getAttribute("data-livre"), Ha = Fa.value.toLowerCase(), Ia; o.livre[Ga] = Ha;
Ia = g().item(Ga.indexOf(".") > 0 ? Ga.replace(".", "." + Ha + ".") : g().codigo(Ga, Ha, g().brilhoDe(Ga, o.brilho)));
F(); if (Ia) V(Ia, true);
}
function $(Fa) { var Ga = h(), Ha = Ga && o.ref && o.ref.peca ? Ga[Fa](o.ref) : null; if (Ha && Ha.ok) ha(Ha.ref); T(); pa(); }
function aa(Fa) {
var Ga = Fa.getAttribute("data-campo"), Ha = e().ajustes(o.rev).filter(function (Ja) { return Ja.campo === Ga; })[0], Ia = e().comAjuste(o.rev, Ga, Fa.value);
if (!Ia) { if (Ha) m(Ha.rotulo + ": use um número de " + j(Ha.min) + " a " + j(Ha.max) + " " + Ha.un + "."); T(); return; }
Y(Ia, "A medida vale para as próximas faces.");
}
function ba() { var Fa = {}, Ga; for (Ga in o.rev) Fa[Ga] = o.rev[Ga]; Fa.semente = 1 + Math.floor(Math.random() * 99998); Y(Fa, "Embaralhado: vale para as próximas faces."); }
function ca(Fa) { var Ga = a.BimPrecisao, Ha = String(Fa || "").trim(), Ia; if (!Ha) return null; Ia = Ga && Ga.lerNumero ? Ga.lerNumero(Ha) : parseFloat(Ha.replace(",", ".")); return Ia != null && isFinite(Ia) && Ia >= 0 && Ia <= 100 ? (Ia > 0 ? Ia : null) : NaN; }
function da(Fa) {
var Ga = Fa.getAttribute("data-alt"), Ha = ca(Fa.value), Ia = h(), Ja = {};
if (Ha !== Ha) { m("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (Ga === "ate" ? "até o topo." : "da base.")); T(); pa(); return; }
Ja[Ga] = Ha; if (Ia && o.ref) { var Ka = Ia.mudar(o.ref, Ja); if (Ka.ok) ha(Ka.ref); else m(Ka.erro); }
T(); pa();
}
function ea(Fa) {
var Ga = Fa.getAttribute("data-prox"), Ha = ca(Fa.value), Ia = f(), Ja = {};
if (Ha !== Ha) m("Altura inválida: escreva em metros (1,10) ou em centímetros (110 cm). Vazio vale " + (Ga === "ate" ? "até o topo." : "da base."));
else if (Ia && Ia.p4) { Ja[Ga] = Ha; Ia.p4(Ja); }
Fa.blur(); J();
}
function fa() { var Fa = h(); if (Fa && o.ref) Fa.remover(o.ref); o.ref = null; qa(); T(); }
function ga() {
if (!o.ref || !a.BimDelimitaUI || !a.BimDelimitaUI.abrir) return;
var Fa = o.ref, Ga; qa();
if (Fa.comodo && !Fa.camada) {
Ga = h(); var Ha = Ga && Ga.parcial ? Ga.parcial(Fa) : null;
if (!Ha || !Ha.ok) { if (Ha && Ha.erro) m(Ha.erro); return; }
ha(Ha.ref); Fa = o.ref; T();
}
a.BimDelimitaUI.abrir(Fa);
}
function ha(Fa) {
if (Fa && Fa.peca) { o.ref = { peca: true, id: Fa.id, parte: Fa.parte }; return; }
var Ga = Fa ? { id: Fa.id, face: Fa.face, camada: Fa.camada, regiao: Fa.regiao, comodo: !!Fa.comodo } : null;
if (Ga && Fa.antes) { Ga.antes = Fa.antes; Ga.codigo = Fa.codigo || ""; }
if (Ga && Fa.voltar) { Ga.voltar = Fa.voltar; Ga.original = Fa.original; }
o.ref = Ga;
}
function ia(Fa) {
var Ga = Fa.target && Fa.target.closest ? Fa.target.closest(".rvt-bola") : null; if (!Ga || (Fa.button != null && Fa.button !== 0)) return;
if (p) ma(null, true);
var Ha = u(Ga.getAttribute("data-id")); if (!Ha) return;
p = { b: Ga, t: Ha, id: Fa.pointerId, x0: Fa.clientX, y0: Fa.clientY, x: Fa.clientX, y: Fa.clientY, on: false, q: 0, el: null };
try { Ga.setPointerCapture(Fa.pointerId); } catch (Ia) {}
}
function ja() {
p.on = true;
if (!o.item || o.item.id !== p.t.id) { o.item = p.t; o.rev = p.t.rev ? (o.ajuste[p.t.id] || p.t.rev) : null; }
o.ref = null; qa(); I(); T();
p.el = document.createElement("div"); p.el.className = "rvt-fantasma"; p.el.innerHTML = B(p.t); document.body.appendChild(p.el);
document.documentElement.classList.add("rvt-puxando");
}
function ka(Fa) {
if (!p || Fa.pointerId !== p.id) return;
p.x = Fa.clientX; p.y = Fa.clientY;
if (!p.on) { if (Math.abs(p.x - p.x0) + Math.abs(p.y - p.y0) < b) return; ja(); }
Fa.preventDefault(); if (!p.q) p.q = a.requestAnimationFrame(la);
}
function la() {
if (!p) return; p.q = 0;
if (p.el) p.el.style.transform = "translate(" + p.x + "px," + p.y + "px)";
var Fa = h(), Ga = !!Fa && Fa.sobre(p.x, p.y), Ha = null;
if (Ga) Ha = Fa.realce(p.x, p.y, W(), X()); else if (Fa) Fa.limpar();
if (p.el) p.el.setAttribute("data-em", Ga && Ha && !Ha.erro ? "1" : "0");
}
function ma(Fa, Ga) {
if (!p || (Fa && Fa.pointerId != null && Fa.pointerId !== p.id)) return;
var Ha = p, Ia = h(), Ja; p = null;
if (Ha.q) a.cancelAnimationFrame(Ha.q);
if (!Ha.on) return;
q = Date.now(); document.documentElement.classList.remove("rvt-puxando");
if (Ha.el && Ha.el.parentNode) Ha.el.parentNode.removeChild(Ha.el);
try { Ha.b.releasePointerCapture(Ha.id); } catch (Ka) {}
if (Ia) Ia.limpar(); if (Ga) return;
if (!Ia) { m("Abra um projeto com o modelo 3D para aplicar o revestimento."); return; }
if (!Ia.sobre(Fa.clientX, Fa.clientY)) { m(Ha.t.pintura ? "Solte a bola em cima de um móvel, uma porta ou uma peça de aço na vista 3D." : "Solte a bola em cima de uma parede, muro, piso, pilar ou laje na vista 3D."); return; }
Ja = Ia.soltar(Fa.clientX, Fa.clientY, W(), X());
if (Ja.ok) { ha(Ja.ref); T(); na(Fa.clientX, Fa.clientY); }
}
function na(Fa, Ga) {
var Ha = h(), Ia = Ha && Ha.host(); qa(); if (!Ia || !N()) return;
var Ja = document.createElement("div"); Ja.className = "rvt-barra"; Ja.setAttribute("role", "group"); Ja.setAttribute("aria-label", "Revestimento aplicado"); Ia.appendChild(Ja); o.barra = Ja;
["pointerdown", "pointerup", "wheel", "dblclick"].forEach(function (Ma) { Ja.addEventListener(Ma, function (Na) { Na.stopPropagation(); }); });
Ja.addEventListener("keydown", function (Ma) { Ma.stopPropagation(); if (Ma.key === "Escape") qa(); else if (Ma.key === "Enter" && Ma.target.tagName === "INPUT") Ma.target.blur(); });
Ja.addEventListener("click", ra); Ja.addEventListener("change", sa);
pa();
var Ka = Ia.getBoundingClientRect(), La = oa(Ha.naTela(o.ref), { w: Ja.offsetWidth, h: Ja.offsetHeight }, { w: Ka.width, h: Ka.height }, { x: Fa - Ka.left, y: Ga - Ka.top });
Ja.style.left = La.x + "px"; Ja.style.top = La.y + "px";
}
function oa(Fa, Ga, Ha, Ia) {
var Ja = 14, Ka = 8, La = Fa ? (Math.max(Fa.x0, 0) + Math.min(Fa.x1, Ha.w)) / 2 : Ia.x, Ma = Fa ? (Math.max(Fa.y0, 0) + Math.min(Fa.y1, Ha.h)) / 2 : Ia.y;
function Na(Qa, Ra) { return Math.round(Math.max(Ka, Math.min(Ra, Qa))); }
var Oa = Na(La - Ga.w / 2, Ha.w - Ga.w - Ka), Pa = Na(Ma - Ga.h / 2, Ha.h - Ga.h - Ka);
if (!Fa) return { x: Oa, y: Na(Ia.y + 20, Ha.h - Ga.h - Ka) };
if (Fa.y1 + Ja + Ga.h <= Ha.h - Ka) return { x: Oa, y: Math.round(Math.max(Ka, Fa.y1 + Ja)) };
if (Fa.y0 - Ja - Ga.h >= Ka) return { x: Oa, y: Math.round(Fa.y0 - Ja - Ga.h) };
if (Fa.x1 + Ja + Ga.w <= Ha.w - Ka) return { x: Math.round(Fa.x1 + Ja), y: Pa };
if (Fa.x0 - Ja - Ga.w >= Ka) return { x: Math.round(Fa.x0 - Ja - Ga.w), y: Pa };
return { x: Oa, y: Math.round(Math.max(Ka, Ha.h - Ga.h - Ka)) };
}
function pa() {
var Fa = o.barra, Ga = Fa ? N() : null; if (!Fa) return; if (!Ga) { qa(); return; }
Fa.innerHTML = '<div class="rvt-ba-tit">' + (o.item ? B(o.item) : "") + "<div><b>" + i(Ga.material) + "</b><span>" + i(Ga.texto) + '</span></div><button type="button" class="rvt-x" data-rvt="fechar-barra" title="Fechar (Esc)" aria-label="Fechar">' + l("fechar", 14) + "</button></div>" +
'<div class="rvt-ba-lin">' + P(Ga) + (Q(Ga) ? M("delimitar", "editar", "Delimitar", R(Ga), "rvt-bt-forte") : "") +
O(Ga) + (Ga.rev && e().embaralha(Ga.rev) ? M("embaralhar", "ciclo", "Embaralhar", "Sorteia de novo: as peças mudam de lugar") : "") + M("remover", "lixeira", "Remover", S(Ga)) + "</div>";
}
function qa() { var Fa = o.barra; o.barra = null; if (Fa && Fa.parentNode) Fa.parentNode.removeChild(Fa); }
function ra(Fa) {
var Ga = Fa.target && Fa.target.closest ? Fa.target.closest("button") : null; if (!Ga) return;
if (Ga.classList.contains("rvt-bola")) { if (Date.now() - q < 300) return; var Ha = u(Ga.getAttribute("data-id")); if (Ha) V(Ha, true); return; }
if (Ga.hasAttribute("data-lado")) { o.lado = Ga.getAttribute("data-lado"); o.chip = ""; H(); F(); E(".rvt-grade").scrollTop = 0; return; }
if (Ga.hasAttribute("data-chip")) { o.chip = Ga.getAttribute("data-chip"); H(); F(); E(".rvt-grade").scrollTop = 0; return; }
if (Ga.hasAttribute("data-brilho")) { Z(Ga.getAttribute("data-brilho")); return; }
var Ia = Ga.getAttribute("data-rvt");
if (Ia === "toda") $("pecaToda"); else if (Ia === "iguais") $("pecaIguais");
if (Ia === "fechar") za(); else if (Ia === "fechar-barra") qa(); else if (Ia === "embaralhar") ba(); else if (Ia === "remover") fa(); else if (Ia === "delimitar") ga();
else if (Ia === "padrao") { delete o.ajuste[o.item.id]; Y(o.item.rev, "Medidas de fábrica de volta."); delete o.ajuste[o.item.id]; }
}
function sa(Fa) {
var Ga = Fa.target; if (!Ga || !Ga.getAttribute) return;
if (Ga.hasAttribute("data-livre")) _(Ga); else if (Ga.hasAttribute("data-campo")) aa(Ga); else if (Ga.hasAttribute("data-alt")) da(Ga); else if (Ga.hasAttribute("data-prox")) ea(Ga);
else if (Ga.getAttribute("data-rvt") === "tinta") { o.tinta = Ga.value; F(); }
}
function ta(Fa) { if (Fa.key !== "Escape") return; if (p && p.on) { Fa.preventDefault(); Fa.stopPropagation(); ma(null, true); } else if (o.barra) qa(); }
function ua(Fa) { if (!o.barra || o.barra.contains(Fa.target)) return; var Ga = h(), Ha = Ga && Ga.host(); if (!Ha || !Ha.contains(Fa.target)) return; if (Fa.type === "pointerdown") o._pd = { x: Fa.clientX, y: Fa.clientY }; else if (o._pd && Fa.button === 0 && Math.abs(Fa.clientX - o._pd.x) + Math.abs(Fa.clientY - o._pd.y) < b) qa(); }
function va(Fa) {
if (!Fa) return; o.no = Fa; if (Fa.__rvt) { Aa(); return; } Fa.__rvt = 1;
Fa.innerHTML = '<div class="rv-doca-cab"><span>Revestimentos</span><button type="button" class="rv-x" data-rvt="fechar" title="Fechar o painel" aria-label="Fechar o painel">' + (l("fechar", 14) || "×") + "</button></div>" +
'<div class="rvt"><div class="rvt-topo"><input type="search" class="rvt-busca" placeholder="Buscar pedra, ripado, verniz, azul" aria-label="Buscar revestimento">' +
'<div class="rvt-lados" role="group" aria-label="Com volume, lisos ou tintas">' + n.map(function (Ga) { return '<button type="button" data-lado="' + Ga.id + '">' + Ga.rotulo + "</button>"; }).join("") + '</div><div class="rvt-chips" role="group" aria-label="Filtrar"></div><div class="rvt-brilho" role="group" aria-label="Brilho da pintura" hidden></div>' +
'<label class="rvt-alt" title="Vale para a próxima face. Vazio: da base ao topo da parede.">Aplicar de <input data-prox="de" inputmode="decimal" placeholder="base" aria-label="De que altura, em metros"> até <input data-prox="ate" inputmode="decimal" placeholder="topo" aria-label="Até que altura, em metros"> m</label></div>' +
'<div class="rvt-grade"></div><div class="rvt-ficha"></div></div>';
Fa.addEventListener("click", ra); Fa.addEventListener("change", sa);
Fa.addEventListener("input", function (Ga) { if (!Ga.target.classList.contains("rvt-busca")) return; o.busca = Ga.target.value; clearTimeout(o.tempo); o.tempo = setTimeout(F, 120); });
Fa.addEventListener("keydown", function (Ga) { if (/^(INPUT|SELECT)$/.test(Ga.target.tagName)) { Ga.stopPropagation(); if (Ga.key === "Enter" && Ga.target.tagName === "INPUT") Ga.target.blur(); } });
Fa.addEventListener("pointerdown", ia); Fa.addEventListener("pointermove", ka); Fa.addEventListener("pointerup", function (Ga) { ma(Ga); }); Fa.addEventListener("pointercancel", function (Ga) { ma(Ga, true); });
Fa.addEventListener("dragstart", function (Ga) { Ga.preventDefault(); });
if (!o.global) { o.global = 1; document.addEventListener("keydown", ta, true); document.addEventListener("pointerdown", ua, true); document.addEventListener("pointerup", ua, true); }
H(); F(); T(); J();
}
function wa() { return a.BimShell && a.BimShell.painelRevest ? a.BimShell : null; }
function xa() { var Fa = wa(); return !!(Fa && Fa.revestAberto && Fa.revestAberto()); }
function ya() { var Fa = wa(); return Fa ? Fa.painelRevest(true) : false; }
function za() { qa(); if (p) ma(null, true); var Fa = wa(); return Fa ? Fa.painelRevest(false) : false; }
function Aa() {
if (!o.no) return; var Fa = h();
if (o.ref && (!Fa || !Fa.dados(o.ref))) { o.ref = null; qa(); T(); } else if (o.barra) pa();
var Ga = Fa ? Fa.atual() : null, Ha = Ga && Ga.armado ? (Ga.pintura ? g().item(Ga.pintura) : v(Ga.material)) : null;
if (Ha && (!o.item || o.item.id !== Ha.id)) { o.item = Ha; o.rev = Ga.rev || Ha.rev || null; I(); T(); }
J();
}
function Ba(Fa) { if (!o.no || !o.item) return; ha(Fa); T(); }
function Ca(Fa, Ga) {
var Ha = xa() ? h() : null, Ia = Ha && Ha.atual(), Ja, Ka; if (!Ha || !Ia || Ia.ferramenta) return false;
Ja = Ha.pecaEm ? Ha.pecaEm(Fa, Ga) : null;
if (Ja) { if (Ja.cod) { o.item = g().item(Ja.cod); o.rev = null; o.brilho = g().partesCod(Ja.cod).brilho; ha(Ja); I(); G(); F(); T(); na(Fa, Ga); } return false; }
Ja = Ha.alvoEm(Fa, Ga); if (!Ja || Ja.erro || Ja.vao != null) return false;
if (!Ja.dados && Ja.tipo !== "ambiente") { Ja.camada = Ha.camadaDe(Ja); if (Ja.camada) Ja.dados = Ha.dados(Ja); }
if (!Ja.dados) return false;
Ka = v(Ja.dados.material); if (Ka) { o.item = Ka; o.rev = Ja.dados.rev ? e().receita(Ja.dados.rev) : null; I(); }
ha({ id: Ja.id, face: Ja.face, camada: Ja.camada, regiao: Ja.regiao, comodo: Ja.tipo === "ambiente" }); T();
if (!N() || !Q(N())) { na(Fa, Ga); return true; }
ga(); return true;
}
function Da(Fa) {
var Ga = a.BimRibbon; if (!Ga || !Fa || !d() || !e()) return false;
Ga.acrescentar("acabamentos", "Acabamentos", "Pintar", [
{ id: "revestimentos", rotulo: "Revestimentos", icone: "revestimento", grande: true, tipo: "alterna",
dica: "Abre a aba com as texturas em bolas: pedras naturais, ripado e madeira, tijolinho, gesso 3D, grama e plantas de muro, porcelanatos, e todas as tintas: verniz, laca e esmalte para móvel e porta, pintura eletrostática para metal, tinta de casa e muro. Puxe a bola até a parede, o piso ou o móvel e solte. Depois mude a altura ou delimite com retas, arcos e curvas." }
]);
Fa["revestimentos"] = function () { var Ha = wa(); return Ha ? (Ha.painelRevest(), true) : false; };
return true;
}
var Ea = {
bola: B,
registrar: Da, montar: va, abrir: ya, fechar: za, aberto: xa, sincronizar: Aa, aoAplicar: Ba, cliqueEm: Ca, escolher: V,
estado: function () { return { lado: o.lado, chip: o.chip, item: o.item ? o.item.id : null, rev: o.rev, ref: o.ref, barra: !!o.barra, puxando: !!(p && p.on) }; },
_p: { itemDe: u, secoes: z, lugarBarra: oa, curto: r, LADOS: n, MAX_LISTA: c }
};
if (typeof module !== "undefined" && module.exports) module.exports = Ea;
a.BimRevestUI = Ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
