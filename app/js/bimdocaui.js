/*RA:ddd9d4d237273882cf444b76f4d4b6b2:59a7ab35629587e3c960bca1c059416c*/
(function (a) {
"use strict";
function b() { return a.BimDoca; }
function c(Ea, Fa, Ga) { var Ha = document.createElement(Ea); if (Fa) Ha.className = Fa; if (Ga != null) Ha.textContent = Ga; return Ha; }
function d(Ea) {
var Fa = {
esq: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
dir: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
base: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 14h18"/>',
topo: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18"/>',
solto: '<rect x="3" y="7" width="12" height="12" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-2"/>',
mais: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
fixar: '<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/>',
fechar: '<path d="M6 6l12 12M18 6L6 18"/>',
sombra: '<path d="M5 12h14"/>',
baixo: '<path d="M6 9l6 6 6-6"/>',
cima: '<path d="M6 15l6-6 6 6"/>'
}[Ea] || "";
return '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + Fa + "</svg>";
}
var e = { esq: "esq", dir: "dir", base: "base", topo: "topo" };
var f = { esq: "à esquerda", dir: "à direita", base: "embaixo", topo: "em cima" };
var g = null;
function h() { try { return g && g.cfg.storage ? g.cfg.storage : (typeof localStorage !== "undefined" ? localStorage : null); } catch (Ea) { return null; } }
function i() { try { return g && g.cfg.usuario ? g.cfg.usuario() : ""; } catch (Ea) { return ""; } }
function j(Ea) {
try { if (g.cfg.rotulo) { var Fa = g.cfg.rotulo(Ea); if (Fa) return Fa; } } catch (Ga) {}
return b().ROTULO[Ea] || Ea;
}
function k(Ea) { try { return g.cfg.visivel ? !!g.cfg.visivel(Ea) : true; } catch (Fa) { return true; } }
function l(Ea) { var Fa = g.painel[Ea]; return !!(Fa && Fa.fechar); }
function m() {
if (g.ativo) return g.L;
var Ea = b().padrao(); return Ea;
}
function n(Ea) { var Fa = Ea.getBoundingClientRect(); return { l: Fa.left, t: Fa.top, r: Fa.right, b: Fa.bottom }; }
function o(Ea) { try { if (g.cfg.status) g.cfg.status(Ea); } catch (Fa) {} }
function p() { try { if (g.cfg.onLayout) g.cfg.onLayout(); } catch (Ea) {} }
function q() { return g.raiz.getBoundingClientRect(); }
function r(Ea, Fa) {
s();
g = { raiz: Ea, cfg: Fa, L: b().padrao(), ativo: true, congelado: 0, sobre: null, drag: null, press: null, menu: null, z: 100,
zonas: Fa.zonas, bordas: Fa.bordas, alcas: Fa.alcas, corpo: Fa.corpo, centro: Fa.centro, flutEl: Fa.flutEl, guarda: Fa.guarda, painel: Fa.paineis,
quadros: {}, fitaSobre: false, origem: "padrao", ouvintes: [] };
var Ga = null;
try { Ga = a.matchMedia ? a.matchMedia("(min-width: 901px)") : null; } catch (Ia) {}
g.mq = Ga; g.ativo = Ga ? Ga.matches : true;
var Ha = b().carregar(h(), i());
g.origem = Ha.origem;
g.L = Ha.layout;
if (Ha.origem === "padrao" || Ha.origem === "sem-armazenamento") u();
Ca();
y();
I();
return Da;
}
function s() {
if (!g) return;
Z(true); _();
g.ouvintes.forEach(function (Ea) { try { Ea.alvo.removeEventListener(Ea.tipo, Ea.fn, Ea.cap); } catch (Fa) {} });
if (g.mq && g.mqFn) { try { g.mq.removeListener(g.mqFn); } catch (Ea) {} }
if (g.obsTit) { try { g.obsTit.disconnect(); } catch (Ea) {} }
if (g.roCorpo) { try { g.roCorpo.disconnect(); } catch (Ea) {} }
g = null;
}
function t(Ea, Fa, Ga, Ha) { Ea.addEventListener(Fa, Ga, !!Ha); g.ouvintes.push({ alvo: Ea, tipo: Fa, fn: Ga, cap: !!Ha }); }
function u() {
var Ea = h(); if (!Ea) return;
try {
var Fa = g.L, Ga = false;
if (Ea.getItem("orcapro:bim:lateral-off") === "1") { Fa = b().recolher(Fa, "props", true); Fa = b().recolher(Fa, "nav", true); Ga = true; }
var Ha = +Ea.getItem("orcapro:bim:lateral-w"); if (Ha >= 200 && Ha <= 700) { Fa = b().tamZona(Fa, "esq", Ha); Ga = true; }
var Ia = +Ea.getItem("orcapro:bim:props-h"); if (Ia >= 15 && Ia <= 85) { Fa = b().divisoria(Fa, "esq", 0, Ia); Ga = true; }
if (Ea.getItem("orcapro:bim:lateral-lado") === "dir") { Fa = b().encaixar(Fa, "props", "dir", {}); Fa = b().encaixar(Fa, "nav", "dir", {}); Ga = true; }
if (Ga) g.L = Fa;
} catch (Ja) {}
}
function v(Ea) {
if (!Ea || !g.guarda) return;
if (Ea.parentNode !== g.guarda) g.guarda.appendChild(Ea);
Ea.classList.add("rv-pn-off");
}
function w() {
var Ea = document.getElementById("bim-drawer-tit");
if (!Ea || g.titObs === Ea || !a.MutationObserver) return;
if (g.obsTit) { try { g.obsTit.disconnect(); } catch (Fa) {} }
g.titObs = Ea;
g.obsTit = new MutationObserver(function () {
if (!g) return;
[].forEach.call(g.raiz.querySelectorAll('.rv-gp-aba[data-pn="ferr"]'), function (Fa) { Fa.textContent = j("ferr"); });
[].forEach.call(g.raiz.querySelectorAll('.rv-borda-bt[data-pn-rec="ferr"] .rv-borda-rot'), function (Fa) { Fa.textContent = j("ferr"); });
});
g.obsTit.observe(Ea, { childList: true, characterData: true, subtree: true });
}
function x() { return g.flutEl.getBoundingClientRect(); }
function y() {
if (!g) return;
Z(true);
var Ea = m();
Object.keys(g.painel).forEach(function (Fa) { v(g.painel[Fa].el); });
g.quadros = {};
b().ZONAS.forEach(function (Fa) { C(Fa, Ea); });
D(Ea);
F(Ea);
G(Ea);
H(Ea);
w();
}
function z(Ea, Fa) {
var Ga = [];
Fa.zonas[Ea].forEach(function (Ha, Ia) {
var Ja = Ha.abas.filter(function (Ka) { return !Fa.rec[Ka] && k(Ka); });
if (Ja.length) Ga.push({ g: Ha, i: Ia, vis: Ja, ativa: Ja.indexOf(Ha.ativa) >= 0 ? Ha.ativa : Ja[0] });
});
return Ga;
}
function A(Ea, Fa, Ga, Ha, Ia) {
var Ja = c("button", "rv-gp-bt " + (Ea || ""));
Ja.type = "button"; Ja.setAttribute("data-doca-acao", Fa); Ja.title = Ga; Ja.setAttribute("aria-label", Ga);
Ja.innerHTML = Ha;
if (Ia) Object.keys(Ia).forEach(function (Ka) { Ja.setAttribute(Ka, Ia[Ka]); });
return Ja;
}
function B(Ea) {
var Fa = c("div", "rv-gp" + (Ea.cls ? " " + Ea.cls : ""));
Fa.setAttribute("data-z", Ea.zona || "");
if (Ea.grupo != null) Fa.setAttribute("data-g", String(Ea.grupo));
Fa.setAttribute("data-ativa", Ea.ativa);
var Ga = c("div", "rv-gp-cab");
if (Ea.abas.indexOf("nav") >= 0) Ga.setAttribute("data-rv-seta", "1");
var Ha = c("div", "rv-gp-abas"); Ha.setAttribute("role", "tablist");
Ea.abas.forEach(function (La) {
var Ma = c("button", "rv-gp-aba", j(La));
Ma.type = "button"; Ma.setAttribute("role", "tab"); Ma.setAttribute("data-pn", La);
Ma.setAttribute("aria-selected", La === Ea.ativa ? "true" : "false");
Ma.title = j(La) + " — arraste pela barra para encaixar onde quiser";
Ha.appendChild(Ma);
});
Ga.appendChild(Ha);
var Ia = c("div", "rv-gp-acoes");
Ia.appendChild(A("", "menu", "Mover este painel para… (esquerda, direita, embaixo, em cima, janela solta)", d("mais")));
if (Ea.modo === "flut") {
Ia.appendChild(A("", "sombrear", "Enrolar a janela (fica só a barra de título)", d("sombra")));
Ia.appendChild(A("", "encaixar", "Encaixar de volta na borda", d("esq")));
} else if (Ea.modo === "sobre") {
Ia.appendChild(A("", "fixar", "Fixar: encaixa o painel de volta e empurra o 3D", d("fixar")));
Ia.appendChild(A("", "solto", "Soltar como janela flutuante", d("solto")));
Ia.appendChild(A("", "fechar-sobre", "Fechar (volta a ser uma aba na borda)", d("fechar")));
} else {
Ia.appendChild(A("", "recolher", "Recolher: vira uma aba fina na borda (clique nela para abrir por cima do 3D)", d(e[Ea.zona] || "esq")));
Ia.appendChild(A("", "solto", "Soltar como janela flutuante", d("solto")));
}
if (Ea.modo !== "sobre" && Ea.abas.some(l)) {
var Ja = A("", "fechar-painel", "Fechar o painel (abre de novo pela fita)", d("fechar"));
Ja.hidden = !l(Ea.ativa); Ia.appendChild(Ja);
}
Ga.appendChild(Ia);
Fa.appendChild(Ga);
var Ka = c("div", "rv-gp-corpo");
Ea.abas.forEach(function (La) {
var Ma = g.painel[La]; if (!Ma) return;
Ma.el.classList.toggle("rv-pn-off", La !== Ea.ativa);
Ka.appendChild(Ma.el);
g.quadros[La] = Fa;
});
Fa.appendChild(Ka);
return Fa;
}
function C(Ea, Fa) {
var Ga = g.zonas[Ea], Ha = g.alcas[Ea];
while (Ga.firstChild) Ga.removeChild(Ga.firstChild);
var Ia = z(Ea, Fa);
Ga.setAttribute("data-vazia", Ia.length ? "0" : "1");
Ga.setAttribute("data-ferr", Ia.some(function (Ja) { return Ja.vis.indexOf("ferr") >= 0 || Ja.vis.indexOf("revest") >= 0 || Ja.vis.indexOf("custo") >= 0; }) ? "1" : "0");
if (Ha) Ha.setAttribute("data-vazia", Ia.length ? "0" : "1");
Ia.forEach(function (Ja, Ka) {
if (Ka > 0) {
var La = c("div", "rv-split " + (b().vertical(Ea) ? "rv-split-h" : "rv-split-v"));
La.setAttribute("data-z", Ea); La.setAttribute("data-ga", String(Ia[Ka - 1].i)); La.setAttribute("data-gb", String(Ja.i));
La.setAttribute("role", "separator"); La.tabIndex = 0;
La.setAttribute("aria-orientation", b().vertical(Ea) ? "horizontal" : "vertical");
La.title = b().vertical(Ea) ? "Arraste para dividir o espaço entre os painéis" : "Arraste para dividir a largura entre os painéis";
Ga.appendChild(La);
}
var Ma = B({ zona: Ea, grupo: Ja.i, abas: Ja.vis, ativa: Ja.ativa, modo: "zona" });
Ma.style.flex = String(Ja.g.tam) + " 1 0px";
Ga.appendChild(Ma);
});
}
function D(Ea) {
var Fa = g.flutEl;
while (Fa.firstChild) Fa.removeChild(Fa.firstChild);
if (!g.ativo) return;
var Ga = x();
Object.keys(Ea.flut).forEach(function (Ha) {
if (!g.painel[Ha] || !k(Ha)) return;
var Ia = Ea.flut[Ha], Ja = !!Ea.rec[Ha];
var Ka = B({ zona: "", abas: [Ha], ativa: Ha, modo: "flut", cls: "rv-gp-flut" + (Ja ? " rv-gp-enrolado" : "") });
Ka.setAttribute("data-flut", Ha);
var La = E(Ia, Ga);
Ka.style.left = La.x + "px"; Ka.style.top = La.y + "px"; Ka.style.width = La.w + "px"; Ka.style.height = Ja ? "" : La.h + "px";
Ka.style.zIndex = String(g.z + (Ia.z || 0));
["n", "s", "e", "w", "ne", "nw", "se", "sw"].forEach(function (Ma) {
var Na = c("div", "rv-gp-alca rv-gp-alca-" + Ma); Na.setAttribute("data-dir", Ma); Ka.appendChild(Na);
});
Fa.appendChild(Ka);
});
}
function E(Ea, Fa) {
var Ga = Math.max(300, Fa.width || 1000), Ha = Math.max(240, Fa.height || 700), Ia = b().FLUT_MIN;
var Ja = Math.max(Ia.w, Math.min(Ea.w, Ga - 20)), Ka = Math.max(Ia.h, Math.min(Ea.h, Ha - 60));
var La = Math.max(-Ja + 90, Math.min(Ea.x, Ga - 90)), Ma = Math.max(0, Math.min(Ea.y, Ha - 40));
return { x: Math.round(La), y: Math.round(Ma), w: Math.round(Ja), h: Math.round(Ka) };
}
function F(Ea) {
b().ZONAS.forEach(function (Fa) {
var Ga = g.bordas[Fa]; while (Ga.firstChild) Ga.removeChild(Ga.firstChild);
var Ha = 0;
Ea.zonas[Fa].forEach(function (Ia) {
Ia.abas.forEach(function (Ja) {
if (!Ea.rec[Ja] || !k(Ja)) return;
var Ka = c("button", "rv-borda-bt");
Ka.type = "button"; Ka.setAttribute("data-pn-rec", Ja); Ka.setAttribute("aria-expanded", g.sobre && g.sobre.id === Ja ? "true" : "false");
Ka.title = j(Ja) + " — clique para abrir por cima do 3D; arraste para encaixar em outro lugar";
Ka.innerHTML = '<span class="rv-borda-seta">' + (Fa === "dir" ? "◀" : Fa === "esq" ? "▶" : Fa === "base" ? "▲" : "▼") + '</span><span class="rv-borda-rot">' + j(Ja).replace(/</g, "&lt;") + "</span>";
Ga.appendChild(Ka); Ha++;
});
});
Ga.setAttribute("data-n", String(Ha));
});
}
function G(Ea) {
var Fa = g.raiz, Ga = k("ferr") && !Ea.rec.ferr && g.cfg.largFerr ? g.cfg.largFerr() : 0, Ha = b().onde(Ea, "ferr");
function Ia(La) {
var Ma = Ea.tam[La], Na = window.innerWidth || 0;
if (La === "esq" && Ma === b().LIM.esq.pad) Ma = Na >= 1800 ? 358 : (Na >= 1600 ? 320 : Ma);
if (Ga && Ha && Ha.zona === La && (La === "esq" || La === "dir")) Ma = Math.max(b().LIM[La].min, Ga);
return Ma;
}
var Ja = Math.max(300, (g.corpo.clientWidth || 1200) * 0.75), Ka = Math.max(200, (g.corpo.clientHeight || 700) * 0.6);
Fa.style.setProperty("--rv-lat-w", Math.round(Math.min(Ia("esq"), Ja)) + "px");
Fa.style.setProperty("--rv-dir-w", Math.round(Math.min(Ia("dir"), Ja)) + "px");
Fa.style.setProperty("--rv-base-h", Math.round(Math.min(Ia("base"), Ka)) + "px");
Fa.style.setProperty("--rv-topo-h", Math.round(Math.min(Ia("topo"), Ka)) + "px");
}
function H(Ea) {
var Fa = g.raiz;
Fa.setAttribute("data-rv-doca", g.ativo ? "on" : "off");
var Ga = z("esq", Ea).length;
var Ha = !!Ea.rec.props, Ia = !!Ea.rec.nav;
var Ja = b().onde(Ea, "props"), Ka = b().onde(Ea, "nav");
var La = function (Oa) { return Oa && Oa.zona === "esq"; };
var Ma = (Ha || !La(Ja)) && (Ia || !La(Ka)) && (Ha || Ia) && Ga === 0;
if (g.ativo) Fa.setAttribute("data-rv-lateral-off", Ma ? "1" : "0"); else Fa.setAttribute("data-rv-lateral-off", "0");
var Na = g.ativo && !Ma && g.bordas.esq.getAttribute("data-n") !== "0";
if (Na) g.bordas.esq.setAttribute("data-parcial", "1"); else g.bordas.esq.removeAttribute("data-parcial");
if (g.ativo && Ja && Ja.zona === "dir") Fa.setAttribute("data-rv-lat-lado", "dir"); else Fa.removeAttribute("data-rv-lat-lado");
I();
}
function I() {
if (!g) return;
var Ea = g.ativo && g.L.fita.rec;
g.raiz.setAttribute("data-rv-fita-rec", Ea ? "1" : "0");
if (!Ea) { g.fitaSobre = false; }
try { if (a.BimBarraOpcoes && a.BimBarraOpcoes.lugar) a.BimBarraOpcoes.lugar(); } catch (Ga) {}
g.raiz.setAttribute("data-rv-fita-sobre", Ea && g.fitaSobre ? "1" : "0");
var Fa = g.raiz.querySelector(".rv-fita-pin");
if (Fa) { Fa.setAttribute("aria-pressed", Ea ? "true" : "false"); Fa.title = Ea ? "Fixar a fita (mostrar os botões o tempo todo)" : "Recolher a fita (só as abas; clique numa aba para abrir por cima do 3D)"; }
}
function J(Ea, Fa, Ga) {
Ga = Ga || {};
g.L = b().validar(Ea);
b().salvar(h(), i(), g.L);
y();
if (Fa) o(Fa);
if (!Ga.semLayout) p();
return g.L;
}
function K(Ea, Fa) {
var Ga = b().recolher(g.L, Ea, Fa == null ? undefined : !!Fa);
R();
return J(Ga, !!Ga.rec[Ea] ? j(Ea) + " recolhido na borda (clique na aba para abrir)." : j(Ea) + " fixado.");
}
function L(Ea, Fa) {
return J(b().encaixar(g.L, Ea, Fa, {}), j(Ea) + " encaixado " + f[Fa] + ".");
}
function M(Ea, Fa) {
var Ga = x(), Ha = Fa || {};
var Ia = b().onde(g.L, Ea), Ja = Ia && Ia.zona && N(Ea);
if (!Fa && Ja) Ha = { x: Ja.l - Ga.left + 24, y: Ja.t - Ga.top + 24, w: Math.max(b().FLUT_MIN.w, Ja.r - Ja.l), h: Math.max(b().FLUT_MIN.h, Math.min(Ja.b - Ja.t, 520)) };
return J(b().flutuar(g.L, Ea, Ha), j(Ea) + " solto como janela (arraste pela barra; ⊞ encaixa de volta).");
}
function N(Ea) { var Fa = g.quadros[Ea]; return Fa ? n(Fa) : null; }
function O(Ea) { return J(b().voltar(g.L, Ea), j(Ea) + " encaixado de volta."); }
function P(Ea) {
var Fa = b().PRONTOS.filter(function (Ia) { return Ia.id === Ea; })[0];
var Ga = b().pronto(Ea); Ga.fita = { rec: !!Ga.fita.rec };
var Ha = J(Ga, "Layout \"" + (Fa ? Fa.rotulo : Ea) + "\".");
I();
return Ha;
}
function Q() {
var Ea = h();
try {
["orcapro:bim:lateral-w", "orcapro:bim:props-h", "orcapro:bim:lateral-off", "orcapro:bim:lateral-lado"].forEach(function (Ia) { if (Ea) Ea.removeItem(Ia); });
if (Ea) { var Fa = []; for (var Ga = 0; Ga < Ea.length; Ga++) { var Ha = Ea.key(Ga); if (String(Ha).indexOf("orcapro:bim:direita-w:") === 0) Fa.push(Ha); } Fa.forEach(function (Ia) { Ea.removeItem(Ia); }); }
} catch (Ia) {}
b().esquecer(Ea, i());
g.L = b().padrao();
g.fitaSobre = false;
y(); I();
o("Layout padrão restaurado.");
p();
return g.L;
}
function R() {
var Ea = h(); if (!Ea) return;
try { Ea.setItem("orcapro:bim:lateral-off", g.L.rec.props && g.L.rec.nav ? "1" : "0"); } catch (Fa) {}
}
function S(Ea) {
var Fa = g.raiz.getAttribute("data-rv-lateral-off") === "1";
var Ga = Ea == null ? !Fa : !!Ea;
var Ha = b().recolher(g.L, "props", Ga); Ha = b().recolher(Ha, "nav", Ga);
J(Ha, Ga ? "Propriedades e Navegador recolhidos nas bordas." : "Propriedades e Navegador à vista.");
R();
return Ga;
}
function T(Ea) {
var Fa = g.L;
if (Ea === "dir" || Ea === "esq") {
Fa = b().encaixar(Fa, "props", Ea, {}); Fa = b().encaixar(Fa, "nav", Ea, {});
J(Fa, Ea === "dir" ? "Propriedades e Navegador encaixados à direita." : "Propriedades e Navegador encaixados à esquerda.");
}
var Ga = b().onde(g.L, "props");
return Ga && Ga.zona === "dir" ? "dir" : "esq";
}
function U(Ea) {
if (!g) return;
if (Ea && g.L.rec.ferr && g.ativo) { g.L = b().recolher(g.L, "ferr", false); b().salvar(h(), i(), g.L); }
if (Ea && g.ativo) { var Fa = b().onde(g.L, "ferr"); if (Fa && !Fa.flut && g.L.zonas[Fa.zona][Fa.grupo].ativa === "revest") g.L = b().ativar(g.L, "ferr"); }
y();
}
function V(Ea) {
var Fa = g.L, Ga = b().onde(Fa, Ea);
if (Fa.rec[Ea]) Fa = b().recolher(Fa, Ea, false);
if (Ga && !Ga.flut) Fa = b().ativar(Fa, Ea);
if (Fa !== g.L) J(Fa, "");
return true;
}
function W(Ea) {
var Fa = b().fitaRec(g.L, Ea == null ? undefined : !!Ea);
g.fitaSobre = false;
g.L = Fa; b().salvar(h(), i(), g.L);
I();
o(Fa.fita.rec ? "Fita recolhida: só as abas (clique numa aba para abrir)." : "Fita fixada.");
p();
return Fa.fita.rec;
}
function X(Ea) {
if (!g.ativo || !g.L.fita.rec) return false;
var Fa = Ea == null ? !g.fitaSobre : !!Ea;
g.fitaSobre = Fa;
if (Fa) {
var Ga = g.raiz.querySelector(".rv-abas");
if (Ga) g.raiz.style.setProperty("--rv-fita-top", Math.round(Ga.getBoundingClientRect().bottom - g.raiz.getBoundingClientRect().top) + "px");
}
I();
return Fa;
}
function Y(Ea) {
var Fa = m(), Ga = b().onde(Fa, Ea);
if (!Ga || Ga.flut || !g.painel[Ea]) return false;
if (g.sobre && g.sobre.id === Ea) { Z(); return false; }
Z(true);
var Ha = Ga.zona;
var Ia = c("div", "rv-sobre"); Ia.setAttribute("data-z", Ha); Ia.setAttribute("data-pn", Ea);
var Ja = B({ zona: Ha, abas: [Ea], ativa: Ea, modo: "sobre", cls: "rv-gp-sobre" });
Ia.appendChild(Ja);
Ia.style.setProperty("--rv-sobre-t", Fa.tam[Ha] + "px");
g.corpo.appendChild(Ia);
g.sobre = { id: Ea, el: Ia, zona: Ha };
F(Fa);
if (g.cfg.aoAbrirSobre) { try { g.cfg.aoAbrirSobre(Ea); } catch (Ka) {} }
return true;
}
function Z(Ea) {
if (!g || !g.sobre) return;
var Fa = g.sobre; g.sobre = null;
v(g.painel[Fa.id] && g.painel[Fa.id].el);
if (Fa.el.parentNode) Fa.el.parentNode.removeChild(Fa.el);
if (!Ea) {
if (!m().rec[Fa.id]) y(); else F(m());
}
}
function _() {
if (!g || !g.menu) return;
var Ea = g.menu; g.menu = null;
if (Ea.el.parentNode) Ea.el.parentNode.removeChild(Ea.el);
if (Ea.foco && Ea.foco.focus) { try { Ea.foco.focus(); } catch (Fa) {} }
}
function $(Ea, Fa, Ga, Ha) {
_();
var Ia = c("div", "rv-doca-menu"); Ia.setAttribute("role", "menu");
Ga.forEach(function (Na) {
if (Na.sep) { Ia.appendChild(c("div", "rv-doca-menu-sep")); return; }
if (Na.tit) { Ia.appendChild(c("div", "rv-doca-menu-tit", Na.tit)); return; }
var Oa = c("button", "rv-doca-menu-it"); Oa.type = "button"; Oa.setAttribute("role", Na.check != null ? "menuitemcheckbox" : "menuitem");
if (Na.check != null) Oa.setAttribute("aria-checked", Na.check ? "true" : "false");
Oa.innerHTML = '<span class="rv-doca-menu-ck">' + (Na.check ? "✓" : "") + "</span><span></span>";
Oa.lastChild.textContent = Na.rot;
if (Na.dica) Oa.title = Na.dica;
if (Na.off) Oa.disabled = true;
Oa.onclick = function () { _(); try { Na.fn(); } catch (Pa) {} };
Ia.appendChild(Oa);
});
g.raiz.appendChild(Ia);
var Ja = q(), Ka = Ia.offsetWidth || 240, La = Ia.offsetHeight || 240;
Ia.style.left = Math.max(4, Math.min(Ea - Ja.left, Ja.width - Ka - 4)) + "px";
Ia.style.top = Math.max(4, Math.min(Fa - Ja.top, Ja.height - La - 4)) + "px";
g.menu = { el: Ia, foco: Ha || null };
var Ma = Ia.querySelector("button:not([disabled])"); if (Ma) Ma.focus();
return Ia;
}
function aa(Ea) {
var Fa = b().onde(g.L, Ea) || {}, Ga = !!Fa.flut, Ha = !!g.L.rec[Ea], Ia = [{ tit: j(Ea) }];
b().ZONAS.forEach(function (Ja) {
Ia.push({ rot: "Encaixar " + f[Ja], check: !Ga && Fa.zona === Ja && !Ha, fn: function () { L(Ea, Ja); } });
});
Ia.push({ rot: "Soltar como janela flutuante", check: Ga, fn: function () { M(Ea); } });
Ia.push({ sep: true });
if (!Ga) Ia.push({ rot: Ha ? "Fixar (empurra o 3D)" : "Recolher na borda", fn: function () { K(Ea, !Ha); } });
Ia.push({ sep: true });
Ia.push({ rot: "Restaurar layout padrão", fn: function () { Q(); } });
return Ia;
}
function ba() {
var Ea = [{ tit: "Painéis" }];
b().PAINEIS.forEach(function (Fa) {
if (l(Fa)) {
Ea.push({ rot: b().ROTULO[Fa], check: k(Fa) && !g.L.rec[Fa], dica: "Abrir ou fechar o painel",
fn: function () { var Ha = g.painel[Fa]; if (k(Fa) && !g.L.rec[Fa]) Ha.fechar(); else if (Ha.abrir) Ha.abrir(); } });
return;
}
var Ga = Fa === "ferr" ? k("ferr") : true;
Ea.push({ rot: b().ROTULO[Fa], check: !g.L.rec[Fa] && Ga,
dica: Fa === "ferr" ? "A gaveta onde abrem Instalações, Famílias, Pranchas, Render… (abre pela fita)" : "Mostrar ou recolher na borda",
fn: function () { if (Fa === "ferr" && !k("ferr")) { o("Abra uma ferramenta pela fita: ela aparece neste painel."); return; } K(Fa, !g.L.rec[Fa]); } });
});
Ea.push({ sep: true }); Ea.push({ tit: "Layouts prontos" });
b().PRONTOS.forEach(function (Fa) { Ea.push({ rot: Fa.rotulo, dica: Fa.dica, fn: function () { P(Fa.id); } }); });
Ea.push({ sep: true });
Ea.push({ rot: "Fita só com as abas", check: !!g.L.fita.rec, fn: function () { W(); } });
Ea.push({ rot: "Modo modelagem (tela cheia do 3D)", dica: "Esconde tudo menos a vista (F11 ou Esc para sair)", fn: function () { try { if (g.cfg.foco) g.cfg.foco(); } catch (Fa) {} } });
Ea.push({ rot: "Restaurar layout padrão", fn: function () { Q(); } });
return Ea;
}
function ca() {
var Ea = [{ tit: "Abrir por cima do 3D" }];
b().PAINEIS.forEach(function (Fa) {
Ea.push({ rot: b().ROTULO[Fa], off: Fa === "ferr" && !k("ferr"), dica: Fa === "ferr" ? "Disponível quando uma ferramenta está aberta" : "",
fn: function () { var Ga = g.painel[Fa]; if (l(Fa) && !k(Fa) && Ga.abrir) Ga.abrir(); else Y(Fa); } });
});
Ea.push({ sep: true });
Ea.push({ rot: "Sair do modo modelagem (F11)", fn: function () { try { if (g.cfg.foco) g.cfg.foco(); } catch (Fa) {} } });
return Ea;
}
function da(Ea, Fa) {
var Ga = Ea && Ea.getBoundingClientRect ? Ea.getBoundingClientRect() : { left: 20, bottom: 40 };
return $(Ga.left, Ga.bottom + 2, Fa ? ca() : ba(), Ea);
}
function ea() {
var Ea = { corpo: n(g.corpo), centro: n(g.centro.querySelector(".rv-area") || g.centro), zonas: {}, grupos: [], borda: 72, pad: {} };
var Fa = m();
b().ZONAS.forEach(function (Ga) {
Ea.pad[Ga] = Fa.tam[Ga];
var Ha = g.zonas[Ga];
Ea.zonas[Ga] = Ha.getAttribute("data-vazia") === "1" ? null : n(Ha);
[].forEach.call(Ha.querySelectorAll(":scope > .rv-gp"), function (Ia) {
var Ja = n(Ia), Ka = n(Ia.querySelector(".rv-gp-cab")), La = [];
[].forEach.call(Ia.querySelectorAll(".rv-gp-aba"), function (Ma) { var Na = n(Ma); La.push({ id: Ma.getAttribute("data-pn"), l: Na.l, r: Na.r }); });
Ea.grupos.push({ zona: Ga, i: +Ia.getAttribute("data-g"), l: Ja.l, t: Ja.t, r: Ja.r, b: Ja.b, cab: Ka, abas: La });
});
});
return Ea;
}
function fa() {
var Ea = g.drag;
if (!Ea.alvoEl) { Ea.alvoEl = c("div", "rv-alvo"); Ea.alvoEl.setAttribute("aria-hidden", "true"); g.raiz.appendChild(Ea.alvoEl); }
return Ea.alvoEl;
}
function ga(Ea) {
var Fa = g.drag, Ga = q();
if (!Ea || !Ea.rect) { if (Fa.alvoEl) Fa.alvoEl.style.display = "none"; return; }
var Ha = fa(), Ia = Ea.rect;
Ha.style.display = "block";
Ha.setAttribute("data-tipo", Ea.tipo);
Ha.style.transform = "translate(" + Math.round(Ia.l - Ga.left) + "px," + Math.round(Ia.t - Ga.top) + "px)";
Ha.style.width = Math.max(4, Math.round(Ia.r - Ia.l)) + "px"; Ha.style.height = Math.max(4, Math.round(Ia.b - Ia.t)) + "px";
var Ja = Ea.tipo === "flut" ? "Soltar como janela" : (Ea.tipo === "aba" ? "Juntar em abas" : "Encaixar " + f[Ea.zona]);
Ha.setAttribute("data-rot", Ja);
}
function ha(Ea) {
if (!g || !g.ativo || Ea.button !== 0) return;
var Fa = Ea.target;
if (!Fa || !Fa.closest) return;
var Ga = Fa.closest(".rv-borda-bt");
var Ha = Fa.closest(".rv-gp-cab");
if (Ha && Fa.closest(".rv-gp-bt")) return;
if (!Ha && !Ga) return;
var Ia = Ha ? Ha.closest(".rv-gp") : null;
var Ja = Fa.closest(".rv-gp-aba");
var Ka = Ga ? Ga.getAttribute("data-pn-rec") : (Ja ? Ja.getAttribute("data-pn") : (Ia && Ia.getAttribute("data-ativa")));
if (!Ka) return;
g.press = { id: Ka, x0: Ea.clientX, y0: Ea.clientY, gp: Ia, borda: !!Ga, aba: !!Ja, flut: !!(Ia && Ia.classList.contains("rv-gp-flut")), pid: Ea.pointerId, dragging: false, alvo: Fa };
if (g.press.flut) { var La = Ia; g.z++; La.style.zIndex = String(g.z); }
try { (Ja || Ga || Ha).setPointerCapture(Ea.pointerId); } catch (Ma) {}
t(document, "pointermove", ka, true);
t(document, "pointerup", la, true);
t(document, "pointercancel", oa, true);
t(document, "keydown", pa, true);
}
function ia() {
if (!g) return;
["pointermove", "pointerup", "pointercancel", "keydown"].forEach(function (Ea) {
g.ouvintes = g.ouvintes.filter(function (Fa) {
var Ga = Fa.alvo === document && Fa.tipo === Ea && (Fa.fn === ka || Fa.fn === la || Fa.fn === oa || Fa.fn === pa);
if (Ga) { try { Fa.alvo.removeEventListener(Fa.tipo, Fa.fn, Fa.cap); } catch (Ha) {} }
return !Ga;
});
});
}
function ja(Ea) {
var Fa = g.press; Fa.dragging = true;
g.drag = { id: Fa.id, flut: Fa.flut, geo: null, alvo: null, alvoEl: null, ghost: null, pos0: null };
_();
if (g.sobre) Z(false);
g.congelado++;
g.raiz.setAttribute("data-rv-movendo", "1");
if (Fa.flut) {
var Ga = g.flutEl.querySelector('[data-flut="' + Fa.id + '"]'), Ha = x();
var Ia = Ga ? Ga.getBoundingClientRect() : { left: Ea.clientX, top: Ea.clientY };
g.drag.pos0 = { x: Ia.left - Ha.left, y: Ia.top - Ha.top, q: Ga };
if (Ga) Ga.classList.add("rv-gp-arrastando");
} else {
var Ja = c("div", "rv-ghost", j(Fa.id)); Ja.setAttribute("aria-hidden", "true");
g.raiz.appendChild(Ja); g.drag.ghost = Ja;
}
g.drag.geo = ea();
}
function ka(Ea) {
if (!g || !g.press) return;
var Fa = g.press;
if (!Fa.dragging) {
if (Math.abs(Ea.clientX - Fa.x0) + Math.abs(Ea.clientY - Fa.y0) < 6) return;
ja(Ea);
}
var Ga = g.drag, Ha = q();
var Ia = b().alvo(Ga.geo, { x: Ea.clientX, y: Ea.clientY });
Ga.alvo = Ia;
if (Ga.flut && Ga.pos0 && Ga.pos0.q) {
var Ja = Ga.pos0.x + (Ea.clientX - Fa.x0), Ka = Ga.pos0.y + (Ea.clientY - Fa.y0);
Ga.pos0.q.style.left = Math.round(Ja) + "px"; Ga.pos0.q.style.top = Math.round(Ka) + "px";
Ga.livre = { x: Ja, y: Ka };
ga(Ia && Ia.tipo !== "flut" ? Ia : null);
} else {
if (Ga.ghost) Ga.ghost.style.transform = "translate(" + Math.round(Ea.clientX - Ha.left + 14) + "px," + Math.round(Ea.clientY - Ha.top + 10) + "px)";
ga(Ia);
}
Ea.preventDefault();
}
function la(Ea) {
if (!g || !g.press) return;
var Fa = g.press, Ga = g.drag;
try { if (Fa.alvo && Fa.alvo.releasePointerCapture) Fa.alvo.releasePointerCapture(Ea.pointerId); } catch (Ia) {}
ia();
g.press = null;
if (!Fa.dragging) return;
var Ha = Ga.alvo;
ma();
if (Ga.flut) {
if (Ha && Ha.tipo !== "flut") J(b().soltar(g.L, Fa.id, Ha), j(Fa.id) + " encaixado.");
else if (Ga.livre) { J(b().posFlut(g.L, Fa.id, { x: Ga.livre.x, y: Ga.livre.y }), "", { semLayout: true }); }
return;
}
if (Ha && Ha.tipo === "flut") Ha = na(Ha);
if (Ha) J(b().soltar(g.L, Fa.id, Ha), Ha.tipo === "flut" ? j(Fa.id) + " solto como janela." : j(Fa.id) + (Ha.tipo === "aba" ? " juntado em abas." : " encaixado " + f[Ha.zona] + "."));
else o("Solte sobre uma borda do 3D, sobre outro painel ou no meio da vista (janela solta).");
}
function ma() {
var Ea = g.drag; g.drag = null;
if (Ea) {
if (Ea.ghost && Ea.ghost.parentNode) Ea.ghost.parentNode.removeChild(Ea.ghost);
if (Ea.alvoEl && Ea.alvoEl.parentNode) Ea.alvoEl.parentNode.removeChild(Ea.alvoEl);
if (Ea.pos0 && Ea.pos0.q) Ea.pos0.q.classList.remove("rv-gp-arrastando");
}
g.raiz.removeAttribute("data-rv-movendo");
g.congelado = Math.max(0, g.congelado - 1);
g.sup = true; setTimeout(function () { if (g) g.sup = false; }, 0);
}
function na(Ea) {
var Fa = x(), Ga = Ea.rect;
return { tipo: "flut", rect: { l: Ga.l - Fa.left, t: Ga.t - Fa.top, r: Ga.r - Fa.left, b: Ga.b - Fa.top } };
}
function oa() {
if (!g || !g.press) return;
var Ea = g.press.dragging;
ia(); g.press = null;
if (Ea) { ma(); y(); }
}
function pa(Ea) { if (Ea.key === "Escape" && g && g.press) { Ea.stopPropagation(); Ea.preventDefault(); oa(); } }
function qa(Ea) {
var Fa = b().ativar(g.L, Ea);
g.L = Fa; b().salvar(h(), i(), g.L);
var Ga = g.quadros[Ea];
if (Ga) {
Ga.setAttribute("data-ativa", Ea);
[].forEach.call(Ga.querySelectorAll(".rv-gp-aba"), function (Ia) { Ia.setAttribute("aria-selected", Ia.getAttribute("data-pn") === Ea ? "true" : "false"); });
[].forEach.call(Ga.querySelectorAll(".rv-gp-corpo > *"), function (Ia) { Ia.classList.add("rv-pn-off"); });
if (g.painel[Ea]) g.painel[Ea].el.classList.remove("rv-pn-off");
var Ha = Ga.querySelector('.rv-gp-bt[data-doca-acao="fechar-painel"]'); if (Ha) Ha.hidden = !l(Ea);
}
}
function ra(Ea) {
if (!g) return;
var Fa = Ea.target; if (!Fa || !Fa.closest) return;
if (g.sup) return;
var Ga = Fa.closest(".rv-gp-aba");
if (Ga) { qa(Ga.getAttribute("data-pn")); return; }
var Ha = Fa.closest(".rv-borda-bt");
if (Ha) { Y(Ha.getAttribute("data-pn-rec")); return; }
var Ia = Fa.closest(".rv-gp-bt");
if (Ia) {
var Ja = Ia.closest(".rv-gp"), Ka = Ja && Ja.getAttribute("data-ativa"), La = Ia.getAttribute("data-doca-acao");
if (!Ka) return;
Ea.stopPropagation();
if (La === "recolher") K(Ka, true);
else if (La === "solto") M(Ka);
else if (La === "encaixar") O(Ka);
else if (La === "fixar") { Z(true); K(Ka, false); }
else if (La === "fechar-sobre") { Z(false); }
else if (La === "fechar-painel") { if (l(Ka)) { try { g.painel[Ka].fechar(); } catch (Pa) {} } }
else if (La === "sombrear") { var Ma = b().recolher(g.L, Ka); J(Ma, ""); }
else if (La === "menu") { var Na = Ia.getBoundingClientRect(); $(Na.left, Na.bottom + 2, aa(Ka), Ia); }
return;
}
var Oa = Fa.closest(".rv-borda");
if (Oa && Fa === Oa && Oa.classList.contains("rv-lat-aba")) { S(false); return; }
}
function sa(Ea) {
if (!g) return;
var Fa = Ea.target;
if (Fa && Fa.closest && Fa.closest(".rv-doca-menu") && /^(ArrowDown|ArrowUp|Home|End)$/.test(Ea.key)) {
var Ga = [].slice.call(Fa.closest(".rv-doca-menu").querySelectorAll(".rv-doca-menu-it:not(:disabled)")), Ha = Ga.indexOf(Fa), Ia;
if (Ea.key === "ArrowDown") Ia = Ga[(Ha + 1) % Ga.length]; else if (Ea.key === "ArrowUp") Ia = Ga[(Ha - 1 + Ga.length) % Ga.length]; else if (Ea.key === "Home") Ia = Ga[0]; else Ia = Ga[Ga.length - 1];
if (Ia) { Ia.focus(); Ea.preventDefault(); }
return;
}
if (Fa && Fa.classList && Fa.classList.contains("rv-gp-aba")) {
if (Ea.key === "ArrowRight" || Ea.key === "ArrowLeft") {
var Ja = [].slice.call(Fa.parentNode.querySelectorAll(".rv-gp-aba")), Ka = Ja.indexOf(Fa) + (Ea.key === "ArrowRight" ? 1 : -1);
if (Ja[Ka]) { Ja[Ka].focus(); qa(Ja[Ka].getAttribute("data-pn")); Ea.preventDefault(); }
} else if (Ea.key === "ContextMenu" || (Ea.shiftKey && Ea.key === "F10")) {
var La = Fa.getBoundingClientRect(); $(La.left, La.bottom, aa(Fa.getAttribute("data-pn")), Fa); Ea.preventDefault();
}
}
if (Fa && Fa.classList && Fa.classList.contains("rv-split") && /^Arrow/.test(Ea.key)) {
var Ma = b().vertical(Fa.getAttribute("data-z")), Na = Ea.shiftKey ? 8 : 3;
var Oa = (Ea.key === "ArrowUp" || Ea.key === "ArrowLeft") ? -1 : 1;
if ((Ma && (Ea.key === "ArrowUp" || Ea.key === "ArrowDown")) || (!Ma && (Ea.key === "ArrowLeft" || Ea.key === "ArrowRight"))) { ya(Fa, Oa * Na, true); Ea.preventDefault(); }
}
if (Fa && Fa.classList && Fa.classList.contains("rv-alca") && /^Arrow/.test(Ea.key)) {
var Pa = Fa.getAttribute("data-z"), Qa = b().vertical(Pa), Ra = Ea.shiftKey ? 48 : 16;
var Sa = 0;
if (Qa && Ea.key === "ArrowLeft") Sa = Pa === "esq" ? -1 : 1; else if (Qa && Ea.key === "ArrowRight") Sa = Pa === "esq" ? 1 : -1;
else if (!Qa && Ea.key === "ArrowUp") Sa = Pa === "topo" ? -1 : 1; else if (!Qa && Ea.key === "ArrowDown") Sa = Pa === "topo" ? 1 : -1;
if (Sa) { var Ta = ua(Pa); wa(Pa, Ta + Sa * Ra); Ea.preventDefault(); }
}
}
function ta(Ea) {
var Fa = Ea.target; if (!Fa || !Fa.closest) return;
var Ga = Fa.closest(".rv-gp-flut .rv-gp-cab");
if (Ga && !Fa.closest(".rv-gp-bt")) { var Ha = Ga.closest(".rv-gp"); var Ia = Ha.getAttribute("data-ativa"); J(b().recolher(g.L, Ia), ""); }
}
function ua(Ea) {
var Fa = g.zonas[Ea], Ga = Fa.getBoundingClientRect();
return Math.round(b().vertical(Ea) ? Ga.width : Ga.height) || g.L.tam[Ea];
}
function va(Ea) {
var Fa = b().LIM[Ea], Ga = g.corpo.clientWidth || 1200, Ha = g.corpo.clientHeight || 700;
return Math.max(Fa.min, Math.min(Fa.max, Math.round(b().vertical(Ea) ? Ga * 0.75 : Ha * 0.6)));
}
function wa(Ea, Fa) {
Fa = Math.max(b().LIM[Ea].min, Math.min(va(Ea), Math.round(Fa)));
var Ga = b().onde(g.L, "ferr"), Ha = (Ea === "esq" || Ea === "dir") && Ga && Ga.zona === Ea && k("ferr") && !g.L.rec.ferr;
if (Ha && g.cfg.salvarLargFerr) { try { g.cfg.salvarLargFerr(Fa); } catch (Ja) {} }
else g.L = b().tamZona(g.L, Ea, Fa);
if (Ea === "esq") { try { var Ia = h(); if (Ia) Ia.setItem("orcapro:bim:lateral-w", String(Fa)); } catch (Ja) {} }
b().salvar(h(), i(), g.L);
G(m());
p();
}
function xa(Ea) {
if (!g || !g.ativo || Ea.button !== 0) return;
var Fa = Ea.target; if (!Fa || !Fa.closest) return;
var Ga = Fa.closest(".rv-alca"), Ha = Fa.closest(".rv-split"), Ia = Fa.closest(".rv-gp-alca");
if (!Ga && !Ha && !Ia) return;
Ea.preventDefault();
try { (Ga || Ha || Ia).setPointerCapture(Ea.pointerId); } catch (ib) {}
var Ja = Ea.clientX, Ka = Ea.clientY;
g.congelado++;
g.raiz.setAttribute("data-rv-arrastando", "1");
var La, Ma;
if (Ga) {
var Na = Ga.getAttribute("data-z"), Oa = ua(Na), Pa = b().vertical(Na);
var Qa = Na === "esq" || Na === "topo" ? 1 : -1;
g.raiz.setAttribute("data-rv-eixo", Pa ? "x" : "y");
La = function (ib) {
var jb = Pa ? ib.clientX - Ja : ib.clientY - Ka;
var kb = Math.max(b().LIM[Na].min, Math.min(va(Na), Oa + Qa * jb));
g.raiz.style.setProperty(Na === "esq" ? "--rv-lat-w" : Na === "dir" ? "--rv-dir-w" : Na === "base" ? "--rv-base-h" : "--rv-topo-h", Math.round(kb) + "px");
g.vivo = kb;
};
Ma = function () { var ib = g.vivo; g.vivo = null; if (ib != null) wa(Na, ib); };
} else if (Ha) {
var Ra = Ha.getAttribute("data-z"), Sa = +Ha.getAttribute("data-ga"), Ta = +Ha.getAttribute("data-gb"), Ua = b().vertical(Ra);
var Va = Ha.previousElementSibling, Wa = Ha.nextElementSibling;
var Xa = Va.getBoundingClientRect(), Ya = Wa.getBoundingClientRect();
var Za = Ua ? Xa.height : Xa.width, _a = Ua ? Ya.height : Ya.width, $a = Za + _a;
g.raiz.setAttribute("data-rv-eixo", Ua ? "y" : "x");
La = function (ib) {
var jb = Ua ? ib.clientY - Ka : ib.clientX - Ja;
var kb = Math.max($a * 0.12, Math.min($a * 0.88, Za + jb));
var lb = parseFloat(Va.style.flexGrow) || 1, mb = parseFloat(Wa.style.flexGrow) || 1, nb = lb + mb;
Va.style.flex = (kb / $a * nb) + " 1 0px"; Wa.style.flex = (($a - kb) / $a * nb) + " 1 0px";
g.divPct = kb / $a * 100;
};
Ma = function () {
var ib = g.divPct; g.divPct = null;
if (ib != null) {
g.L = b().divisoria(g.L, Ra, Sa, ib, Ta);
b().salvar(h(), i(), g.L);
if (Ra === "esq" && Sa === 0) { try { var jb = h(); if (jb) jb.setItem("orcapro:bim:props-h", String(Math.round(ib * 10) / 10)); } catch (kb) {} }
y();
}
p();
};
} else {
var ab = Ia.closest(".rv-gp"), bb = ab.getAttribute("data-flut"), cb = Ia.getAttribute("data-dir");
var db = ab.getBoundingClientRect(), eb = x(), fb = b().FLUT_MIN;
var gb = { x: db.left - eb.left, y: db.top - eb.top, w: db.width, h: db.height };
La = function (ib) {
var jb = ib.clientX - Ja, kb = ib.clientY - Ka, lb = gb.x, mb = gb.y, nb = gb.w, ob = gb.h;
if (cb.indexOf("e") >= 0) nb = Math.max(fb.w, gb.w + jb);
if (cb.indexOf("s") >= 0) ob = Math.max(fb.h, gb.h + kb);
if (cb.indexOf("w") >= 0) { nb = Math.max(fb.w, gb.w - jb); lb = gb.x + (gb.w - nb); }
if (cb.indexOf("n") >= 0) { ob = Math.max(fb.h, gb.h - kb); mb = gb.y + (gb.h - ob); }
ab.style.left = Math.round(lb) + "px"; ab.style.top = Math.round(mb) + "px"; ab.style.width = Math.round(nb) + "px"; ab.style.height = Math.round(ob) + "px";
g.vivoF = { x: lb, y: mb, w: nb, h: ob };
};
Ma = function () { var ib = g.vivoF; g.vivoF = null; if (ib) { g.L = b().posFlut(g.L, bb, ib); b().salvar(h(), i(), g.L); } p(); };
}
function hb() {
document.removeEventListener("pointermove", La, true); document.removeEventListener("pointerup", hb, true); document.removeEventListener("pointercancel", hb, true);
g.raiz.removeAttribute("data-rv-arrastando"); g.raiz.removeAttribute("data-rv-eixo");
g.congelado = Math.max(0, g.congelado - 1);
Ma();
}
document.addEventListener("pointermove", La, true); document.addEventListener("pointerup", hb, true); document.addEventListener("pointercancel", hb, true);
}
function ya(Ea, Fa, Ga) {
var Ha = Ea.getAttribute("data-z"), Ia = +Ea.getAttribute("data-ga"), Ja = +Ea.getAttribute("data-gb"), Ka = b().vertical(Ha);
var La = Ea.previousElementSibling, Ma = Ea.nextElementSibling, Na = La.getBoundingClientRect(), Oa = Ma.getBoundingClientRect();
var Pa = Ka ? Na.height : Na.width, Qa = Ka ? Oa.height : Oa.width, Ra = (Pa + Fa) / (Pa + Qa) * 100;
g.L = b().divisoria(g.L, Ha, Ia, Ra, Ja); b().salvar(h(), i(), g.L);
y(); if (Ga) p();
}
function za(Ea) {
if (!g) return;
var Fa = Ea.target;
if (g.menu && !(Fa.closest && Fa.closest(".rv-doca-menu"))) _();
if (g.sobre && !(Fa.closest && (Fa.closest(".rv-sobre") || Fa.closest('[data-pn-rec="' + g.sobre.id + '"]') || Fa.closest(".rv-doca-menu")))) Z(false);
if (g.fitaSobre && !(Fa.closest && (Fa.closest(".rv-fita") || Fa.closest(".rv-abas") || Fa.closest(".rv-doca-menu") || Fa.closest(".rv-menu-doc") || Fa.closest("[data-fx-menu]")))) { g.fitaSobre = false; I(); }
}
function Aa(Ea) {
if (!g) return;
if (Ea.key === "Escape") {
if (g.menu) { _(); Ea.stopPropagation(); return; }
if (g.sobre) { Z(false); Ea.stopPropagation(); return; }
if (g.fitaSobre) { g.fitaSobre = false; I(); Ea.stopPropagation(); return; }
}
}
function Ba() {
if (!g || !g.ativo) return;
var Ea = x(), Fa = m();
[].forEach.call(g.flutEl.querySelectorAll(".rv-gp-flut"), function (Ga) {
var Ha = Fa.flut[Ga.getAttribute("data-flut")]; if (!Ha) return;
var Ia = E(Ha, Ea);
Ga.style.left = Ia.x + "px"; Ga.style.top = Ia.y + "px"; Ga.style.width = Ia.w + "px";
if (!Ga.classList.contains("rv-gp-enrolado")) Ga.style.height = Ia.h + "px";
});
}
function Ca() {
var Ea = g.raiz;
if (a.ResizeObserver) {
g.roCorpo = new a.ResizeObserver(function () { if (g && !g.congelado) { clearTimeout(g._rf); g._rf = setTimeout(Ba, 60); } });
g.roCorpo.observe(g.corpo);
}
t(Ea, "pointerdown", ha);
t(Ea, "pointerdown", xa);
t(Ea, "click", ra);
t(Ea, "keydown", sa);
t(Ea, "dblclick", ta);
t(document, "pointerdown", za, true);
t(document, "keydown", Aa, true);
t(a, "resize", function () { if (!g) return; clearTimeout(g._rz); g._rz = setTimeout(function () { if (g) { D(m()); G(m()); } }, 120); });
if (g.mq) {
g.mqFn = function (Fa) { if (!g) return; g.ativo = !!Fa.matches; y(); I(); p(); };
try { g.mq.addListener(g.mqFn); } catch (Fa) {}
}
t(Ea, "click", function (Fa) {
var Ga = Fa.target; if (!Ga || !Ga.closest || !g.ativo) return;
var Ha = Ga.closest(".rv-abas [data-rv-aba]");
if (Ha && g.L.fita.rec) { X(!(g.fitaSobre && Ha.getAttribute("aria-selected") === "true" && g._abaAnt === Ha.getAttribute("data-rv-aba")) ? true : false); g._abaAnt = Ha.getAttribute("data-rv-aba"); }
var Ia = Ga.closest(".rv-fita-pin");
if (Ia) W();
}, true);
}
var Da = {
montar: r, desmontar: s,
layout: function () { return g ? g.L : null; },
origem: function () { return g ? g.origem : null; },
ativo: function () { return !!(g && g.ativo); },
congelado: function () { return !!(g && g.congelado > 0); },
render: function () { if (g) y(); },
recolher: function (Ea, Fa) { return g ? K(Ea, Fa) : null; },
mostrar: function (Ea) { return g ? V(Ea) : false; },
encaixar: function (Ea, Fa) { return g ? L(Ea, Fa) : null; },
soltarJanela: function (Ea, Fa) { return g ? M(Ea, Fa) : null; },
voltar: function (Ea) { return g ? O(Ea) : null; },
abrirSobre: function (Ea) { return g ? Y(Ea) : false; },
fecharSobre: function () { if (g) Z(false); },
sobre: function () { return g && g.sobre ? g.sobre.id : null; },
pronto: function (Ea) { return g ? P(Ea) : null; },
restaurar: function () { return g ? Q() : null; },
lateralFixa: function (Ea) { return g ? S(Ea) : false; },
ladoLateral: function (Ea) { return g ? T(Ea) : "esq"; },
sincronizar: function (Ea) { if (g) U(Ea); },
fitaRec: function (Ea) { return g ? W(Ea) : false; },
fitaAbrirSobre: function (Ea) { return g ? X(Ea) : false; },
fitaSobre: function () { return !!(g && g.fitaSobre); },
fitaRecolhida: function () { return !!(g && g.ativo && g.L.fita.rec); },
atributosFita: I,
itensMenu: function () { return g ? ba() : []; },
menuGeral: function (Ea, Fa) { return g ? da(Ea, Fa) : null; },
fecharMenu: _,
geo: function () { return g ? ea() : null; },
aplicarTamanhos: function () { if (g) G(m()); }
};
a.BimDocaUI = Da;
if (typeof module !== "undefined" && module.exports) module.exports = Da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
