/*RA:74904c3cb76353fab6a2f9d28b4a65cc:a2b654b90df7d1e34e40c52cd3dbc716*/
(function (a) {
"use strict";
var b = "orcapro:tour:v1";
var c = [
{ seletor: ".sidebar",
titulo: "Jornada da obra",
texto: "O menu segue a ordem real de uma obra: orçar, fechar o contrato, tocar o canteiro e acompanhar o dinheiro. De cima para baixo, do estudo à entrega." },
{ seletor: '[data-acao="novo-orcamento"], [data-view="orcamentos"]',
titulo: "Comece pelo orçamento",
texto: "Tudo nasce aqui: monte o orçamento com as bases de preços oficiais, aplique o BDI e gere a proposta comercial em minutos." },
{ seletor: ".topbar [data-busca-abrir]", posicao: "baixo",
titulo: "Busca universal",
texto: "Aperte Ctrl+K em qualquer tela e pule direto para qualquer obra, orçamento ou ação do sistema." },
{ seletor: ".topbar [data-avisos-abrir]", posicao: "baixo",
titulo: "Central de avisos",
texto: "Medições a aprovar, tarefas atrasadas, restrições da semana e atrasos do cronograma das obras — tudo num sino só, para nada passar despercebido." },
{ seletor: '[data-view="bim"]',
titulo: "BIM 3D ao 7D",
texto: "Arraste seus arquivos IFC e coordene a obra em 3D: cronograma 4D, custo 5D, ciclo de vida 6D/7D, trena, planta baixa, corte livre e vista de corte técnica — tudo ligado ao orçamento." },
{ seletor: '[data-view="ajuda"]',
titulo: "Ajuda sempre à mão",
texto: "FAQ com as dúvidas mais comuns — e é por aqui que você revê este tour quando quiser." }
];
var d = {
aberto: false, idx: -1,
overlay: null, furo: null, card: null,
contador: null, titulo: null, texto: null, btnAnt: null, btnProx: null
};
var e = { passive: true };
var f = { passive: true, capture: true };
function g() { return typeof document !== "undefined" && !!document.body; }
function h(w) {
if (typeof document === "undefined") return false;
try { return !!document.querySelector(w); } catch (x) { return false; }
}
function i() {
try { return typeof localStorage !== "undefined" && !!localStorage.getItem(b); } catch (w) { return false; }
}
function j() {
try { if (typeof localStorage !== "undefined") localStorage.setItem(b, String(new Date().getTime())); } catch (w) {}
}
function k(w, x, y) { if (y < x) y = x; return w < x ? x : (w > y ? y : w); }
function l() {
if (document.getElementById("tour-css")) return;
var w = [
"#tour-overlay{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99990;overflow:hidden;font-family:var(--fonte);}",
".tour-furo{position:absolute;border-radius:10px;box-shadow:0 0 0 9999px rgba(8,18,30,.62);pointer-events:none;transition:left .18s ease,top .18s ease,width .18s ease,height .18s ease;}",
".tour-card{position:absolute;width:320px;max-width:calc(100vw - 24px);background:var(--surface);color:var(--texto);border:1px solid var(--linha);border-radius:var(--raio,13px);box-shadow:var(--sombra-lg);padding:16px 18px 14px;transition:left .18s ease,top .18s ease;}",
".tour-contador{font-size:11px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--aco-claro);margin:0 0 6px;}",
".tour-titulo{margin:0 0 6px;font-size:15.5px;font-weight:700;color:var(--texto);}",
".tour-texto{margin:0 0 14px;font-size:13px;line-height:1.55;color:var(--texto-fraco);}",
".tour-acoes{display:flex;align-items:center;gap:8px;}",
".tour-vao{flex:1;}",
".tour-btn{display:inline-block;border:1px solid var(--linha-forte);background:var(--surface-2);color:var(--texto);border-radius:var(--raio-sm,9px);padding:7px 13px;font:inherit;font-size:13px;font-weight:600;line-height:1.2;cursor:pointer;}",
".tour-btn:hover{background:var(--surface-3);}",
".tour-btn:focus-visible{outline:2px solid var(--aco-claro);outline-offset:2px;}",
".tour-btn[disabled]{opacity:.45;cursor:default;}",
".tour-btn--primario{background:var(--aco);border-color:var(--aco);color:var(--sobre-aco,#fff);}",
".tour-btn--primario:hover{background:var(--aco-claro);border-color:var(--aco-claro);}",
".tour-btn--link{background:transparent;border-color:transparent;color:var(--texto-fraco);font-weight:500;padding:7px 4px;}",
".tour-btn--link:hover{background:transparent;color:var(--texto);text-decoration:underline;}",
"@media (prefers-reduced-motion: reduce){.tour-furo,.tour-card{transition:none;}}"
].join("\n");
var x = document.createElement("style");
x.id = "tour-css";
x.type = "text/css";
if (x.styleSheet) x.styleSheet.cssText = w; else x.appendChild(document.createTextNode(w));
(document.head || document.getElementsByTagName("head")[0] || document.body).appendChild(x);
}
function m(w) {
var x = w.key || w.keyCode;
if (x === "Escape" || x === "Esc" || x === 27) u();
}
function n() { q(); }
function o() {
var w = document.createElement("div");
w.id = "tour-overlay";
var x = document.createElement("div");
x.className = "tour-furo";
var y = document.createElement("div");
y.className = "tour-card";
y.setAttribute("role", "dialog");
y.setAttribute("aria-modal", "true");
y.setAttribute("aria-label", "Tour guiado do OrçaPRO");
var z = document.createElement("div"); z.className = "tour-contador";
var A = document.createElement("h3"); A.className = "tour-titulo";
var B = document.createElement("p"); B.className = "tour-texto";
var C = document.createElement("div"); C.className = "tour-acoes";
var D = document.createElement("button");
D.type = "button"; D.className = "tour-btn tour-btn--link";
D.appendChild(document.createTextNode("Pular tour"));
var E = document.createElement("span"); E.className = "tour-vao";
var F = document.createElement("button");
F.type = "button"; F.className = "tour-btn";
F.appendChild(document.createTextNode("Anterior"));
var G = document.createElement("button");
G.type = "button"; G.className = "tour-btn tour-btn--primario";
D.onclick = function () { u(); };
F.onclick = function () { t(); };
G.onclick = function () { s(); };
C.appendChild(D); C.appendChild(E);
C.appendChild(F); C.appendChild(G);
y.appendChild(z); y.appendChild(A);
y.appendChild(B); y.appendChild(C);
w.appendChild(x); w.appendChild(y);
document.body.appendChild(w);
d.overlay = w; d.furo = x; d.card = y;
d.contador = z; d.titulo = A; d.texto = B;
d.btnAnt = F; d.btnProx = G;
a.addEventListener("resize", n, e);
a.addEventListener("scroll", n, f);
document.addEventListener("keydown", m, true);
}
function p(w) {
d.idx = w;
var x = c[w];
d.contador.textContent = (w + 1) + " de " + c.length;
d.titulo.textContent = x.titulo;
d.texto.textContent = x.texto;
var y = v._proximoVisivel(w, -1, h) >= 0;
var z = v._proximoVisivel(w, 1, h) >= 0;
d.btnAnt.disabled = !y;
d.btnProx.textContent = z ? "Próximo" : "Concluir";
try {
var A = document.querySelector(x.seletor);
if (A && A.scrollIntoView) A.scrollIntoView({ block: "nearest", inline: "nearest" });
} catch (B) {}
q();
try { d.btnProx.focus(); } catch (B) {}
}
function q() {
if (!d.aberto || !d.overlay) return;
var w = c[d.idx];
var x = null;
try { x = document.querySelector(w.seletor); } catch (K) {}
if (!x) {
var y = v._proximoVisivel(d.idx, 1, h);
if (y < 0) y = v._proximoVisivel(d.idx, -1, h);
if (y < 0) { u(); return; }
p(y); return;
}
var z = x.getBoundingClientRect();
var A = 6, B = 14, C = 12;
d.furo.style.left = (z.left - A) + "px";
d.furo.style.top = (z.top - A) + "px";
d.furo.style.width = (z.width + A * 2) + "px";
d.furo.style.height = (z.height + A * 2) + "px";
var D = a.innerWidth || document.documentElement.clientWidth || 0;
var E = a.innerHeight || document.documentElement.clientHeight || 0;
var F = d.card.offsetWidth || 320;
var G = d.card.offsetHeight || 180;
var H, I;
var J = w.posicao !== "baixo" && (z.right + B + F <= D - C);
if (J) {
H = z.right + B;
I = k(z.top, C, E - G - C);
} else {
H = k(z.left, C, D - F - C);
I = z.bottom + B;
if (I + G > E - C) I = Math.max(C, E - G - C);
}
d.card.style.left = H + "px";
d.card.style.top = I + "px";
}
function r(w) {
if (!g()) return false;
if (!w && i()) return false;
if (d.aberto) u();
var x = v._proximoVisivel(-1, 1, h);
if (x < 0) return false;
j();
l();
o();
d.aberto = true;
p(x);
return true;
}
function s() {
if (!d.aberto) return false;
var w = v._proximoVisivel(d.idx, 1, h);
if (w < 0) { u(); return true; }
p(w);
return true;
}
function t() {
if (!d.aberto) return false;
var w = v._proximoVisivel(d.idx, -1, h);
if (w < 0) return false;
p(w);
return true;
}
function u() {
if (!d.aberto && !d.overlay) return false;
d.aberto = false;
try {
a.removeEventListener("resize", n, e);
a.removeEventListener("scroll", n, f);
document.removeEventListener("keydown", m, true);
} catch (w) {}
if (d.overlay && d.overlay.parentNode) d.overlay.parentNode.removeChild(d.overlay);
d.overlay = d.furo = d.card = null;
d.contador = d.titulo = d.texto = d.btnAnt = d.btnProx = null;
d.idx = -1;
return true;
}
var v = {
PASSOS: c,
_flagKey: b,
_proximoVisivel: function (w, x, y) {
var z = x < 0 ? -1 : 1;
if (typeof y !== "function") y = h;
for (var A = w + z; A >= 0 && A < c.length; A += z) {
if (y(c[A].seletor)) return A;
}
return -1;
},
iniciar: r,
proximo: s,
anterior: t,
fechar: u
};
a.Tour = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
