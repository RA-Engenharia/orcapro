/*RA:0e987a2ba9e5784242d4388bc3562fd6:4b32857216fa3e4f99d87de60313bf45*/
(function (a) {
"use strict";
var b = a.document;
var c = {
"met-clip": "clip-terca", "met-placa-base": "placa-base-rotulada", "met-chapa-ext": "chapa-extremidade",
"met-cant-dupla": "cantoneira-dupla", "met-emenda": "emenda-cobrejunta", "met-contravento": "contraventamento-cobertura",
"met-no": "gusset", "met-enrijecedor": "enrijecedor", "met-perfil": "secao-w", "met-conferir": "parafuso",
"met-galpao-portico": "portico-alma-cheia", "met-galpao": "portico-alma-cheia", "met-calc-assistente": "portico-alma-cheia", "met-calc-modelos": "portico-trelicado",
"met-calc-calcular": "deformada", "met-calc-resultados": "flambagem-lateral"
};
var d = {};
var e = 260, f = null, g = null, h = null, i = null;
function j(D) { return String(D == null ? "" : D).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(D) {
if (!D) return null;
if (Object.prototype.hasOwnProperty.call(d, D)) return d[D];
var E = a.MetalDicas;
return E && E.obter ? E.obter(D) : null;
}
function l(D) {
if (!D || D.nodeType !== 1) return null;
var E = D.getAttribute("data-dica");
if (E) return k(E) ? E : null;
var F = D.getAttribute("data-rv-cmd");
if (F) { var G = c[F] || F; return k(G) ? G : null; }
var H = D.getAttribute("data-fx-op");
if (H && Object.prototype.hasOwnProperty.call(c, H)) return k(c[H]) ? c[H] : null;
return null;
}
function m(D) {
var E = D;
while (E && E.nodeType === 1 && E !== b.body) {
if ((E.hasAttribute("data-dica") || E.hasAttribute("data-rv-cmd") || E.hasAttribute("data-fx-op")) && l(E)) return E;
E = E.parentNode;
}
return null;
}
function n() {
if (!b || b.getElementById("dica-rica-css")) return;
var D = b.createElement("style");
D.id = "dica-rica-css";
D.textContent = [
".dica-rica{position:fixed;z-index:95;width:348px;max-width:calc(100vw - 16px);box-sizing:border-box;pointer-events:none;",
"background:#fff;color:#1d2733;border:1px solid #d5dde6;border-radius:12px;overflow:hidden;",
"box-shadow:0 2px 6px rgba(13,27,42,.08),0 14px 34px rgba(13,27,42,.22);font:13px/1.45 var(--fonte,'Segoe UI',system-ui,sans-serif);",
"opacity:0;transform:translateY(4px);transition:opacity .14s ease,transform .14s ease}",
".dica-rica.on{opacity:1;transform:none}",
".dica-rica .dr-cab{display:flex;align-items:center;gap:8px;padding:10px 14px 8px;border-top:3px solid #e9a23b}",
".dica-rica .dr-selo{font-size:10.5px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:#a86a10;background:#fdf3e2;border-radius:99px;padding:2px 8px}",
".dica-rica .dr-tit{font-size:14.5px;font-weight:700;letter-spacing:-.1px}",
".dica-rica .dr-fig{margin:0 12px;border:1px solid #e3e9ef;border-radius:8px;background-color:#f8fafc;",
"background-image:linear-gradient(#eef2f6 1px,transparent 1px),linear-gradient(90deg,#eef2f6 1px,transparent 1px);background-size:16px 16px}",
".dica-rica .dr-fig svg{display:block;width:100%;height:auto}",
".dica-rica .dr-corpo{padding:9px 14px 12px}",
".dica-rica .dr-l{margin:0 0 6px}",
".dica-rica .dr-l b{display:block;font-size:10.5px;letter-spacing:.5px;text-transform:uppercase;color:#5d6b7a;font-weight:700;margin-bottom:1px}",
".dica-rica .dr-dica{margin:8px 0 0;padding:7px 10px;background:#f2f7fc;border-left:3px solid #0d6ebd;border-radius:0 6px 6px 0;font-size:12.5px}",
".dica-rica .dr-cmd{margin:8px 0 0;padding-top:7px;border-top:1px dashed #d5dde6;color:#516375;font-size:12px}",
"@media (prefers-reduced-motion:reduce){.dica-rica{transition:none}}"
].join("");
(b.head || b.documentElement).appendChild(D);
}
function o(D) {
var E = D.querySelectorAll ? D.querySelectorAll(".rv-cmd-rot span") : [], F = "";
if (!E.length) return (D.textContent || "").replace(/\s+/g, " ").trim();
for (var G = 0; G < E.length; G++) {
var H = String(E[G].textContent || "").trim(); if (!H) continue;
if (!F) F = H; else if (/-$/.test(F)) F = F.slice(0, -1) + H; else F += " " + H;
}
return F;
}
function p(D, E) {
var F = k(D); if (!F) return null;
n();
if (!f) {
f = b.createElement("div");
f.className = "dica-rica";
f.id = "dica-rica";
f.setAttribute("role", "tooltip");
b.body.appendChild(f);
}
var G = E.getAttribute("data-dica-titulo") || E.getAttribute("title") || "";
var H = E.getAttribute("data-rv-cmd") || E.getAttribute("data-fx-op") ? o(E) : "";
f.setAttribute("data-dica-id", D);
f.innerHTML =
'<div class="dr-cab"><span class="dr-selo">Dica</span><span class="dr-tit">' + j(F.titulo) + "</span></div>" +
(F.svg ? '<div class="dr-fig">' + F.svg + "</div>" : "") +
'<div class="dr-corpo">' +
(F.oQueE ? '<p class="dr-l"><b>O que é</b>' + j(F.oQueE) + "</p>" : "") +
(F.ondeUsa ? '<p class="dr-l"><b>Onde se usa</b>' + j(F.ondeUsa) + "</p>" : "") +
(F.dica ? '<p class="dr-dica">' + j(F.dica) + "</p>" : "") +
(G ? '<p class="dr-cmd"><b>' + j(H ? "Neste comando (" + H + ")" : "Neste campo") + ":</b> " + j(G) + "</p>" : "") +
"</div>";
return f;
}
function q(D) {
if (!f) return;
var E = D.getBoundingClientRect(), F = a.innerWidth || 1200, G = a.innerHeight || 800, H = 8;
f.style.left = "0px"; f.style.top = "0px";
var I = f.offsetWidth || 348, J = f.offsetHeight || 320;
var K = D.getAttribute("data-dica-lado"), L, M;
if (!K && D.hasAttribute("data-fx-op")) K = E.right + H + I <= F - H ? "direita" : "esquerda";
if (K === "direita" && E.right + H + I <= F - H) { L = E.right + H; M = Math.min(Math.max(H, E.top), G - J - H); }
else if (K === "esquerda" && E.left - H - I >= H) { L = E.left - H - I; M = Math.min(Math.max(H, E.top), G - J - H); }
else {
L = E.left + E.width / 2 - I / 2;
M = E.bottom + H;
if (M + J > G - H) { M = E.top - H - J; if (M < H) { M = Math.max(H, G - J - H); L = E.right + H; if (L + I > F - H) L = E.left - H - I; } }
}
L = Math.min(Math.max(H, L), F - I - H);
f.style.left = Math.round(L) + "px"; f.style.top = Math.round(M) + "px";
}
function r(D) {
if (D && D.hasAttribute("title")) { D.setAttribute("data-dica-titulo", D.getAttribute("title")); D.removeAttribute("title"); }
}
function s(D) {
if (D && D.hasAttribute("data-dica-titulo")) {
if (!D.hasAttribute("title")) D.setAttribute("title", D.getAttribute("data-dica-titulo"));
D.removeAttribute("data-dica-titulo");
}
}
function t(D) {
var E = l(D); if (!E) return false;
clearTimeout(h); clearTimeout(i);
if (g && g.alvo !== D) u();
r(D);
if (!p(E, D)) return false;
q(D);
D.setAttribute("aria-describedby", "dica-rica");
g = { id: E, alvo: D };
void f.offsetWidth;
f.classList.add("on");
return true;
}
function u() {
clearTimeout(h); clearTimeout(i);
if (g && g.alvo) { s(g.alvo); if (g.alvo.getAttribute("aria-describedby") === "dica-rica") g.alvo.removeAttribute("aria-describedby"); }
g = null;
if (f) { f.classList.remove("on"); f.removeAttribute("data-dica-id"); }
}
var v = null, w = null;
function x(D) {
if (D.pointerType === "touch") return;
var E = m(D.target); if (!E) return;
if (w && Math.abs(D.clientX - w.x) < 4 && Math.abs(D.clientY - w.y) < 4) { r(E); return; }
if (g && g.alvo === E) { clearTimeout(i); return; }
r(E);
v = E;
clearTimeout(h);
h = setTimeout(function () { if (v === E && b.body.contains(E)) t(E); }, g ? 60 : e);
}
function y(D) {
var E = m(D.target); if (!E) return;
var F = D.relatedTarget;
if (F && E.contains(F)) return;
if (v === E) { v = null; clearTimeout(h); }
if (g && g.alvo === E) { clearTimeout(i); i = setTimeout(u, 70); }
else s(E);
}
function z(D) {
var E = m(D.target); if (!E) return;
var F = true;
try { F = D.target.matches(":focus-visible"); } catch (G) {}
if (F) t(E);
}
function A(D) { var E = m(D.target); if (E && g && g.alvo === E) u(); }
var B = false;
var C = {
MAPA: c,
iniciar: function () {
if (B || !b || !b.addEventListener) return false;
B = true;
var D = typeof a.PointerEvent === "function";
b.addEventListener(D ? "pointerover" : "mouseover", x, true);
b.addEventListener(D ? "pointerout" : "mouseout", y, true);
b.addEventListener("focusin", z, true);
b.addEventListener("focusout", A, true);
b.addEventListener("pointerdown", function (E) { v = null; w = { x: E.clientX, y: E.clientY }; u(); }, true);
b.addEventListener("pointermove", function (E) {
if (!w || (Math.abs(E.clientX - w.x) < 4 && Math.abs(E.clientY - w.y) < 4)) return;
w = null;
var F = m(E.target); if (F && !g) { v = F; clearTimeout(h); h = setTimeout(function () { if (v === F && b.body.contains(F)) t(F); }, e); }
}, true);
a.addEventListener("keydown", function (E) { if (E.key === "Escape" && g) { var F = !!(g.alvo && g.alvo.hasAttribute("data-fx-op")); u(); if (!F) E.stopPropagation(); } }, true);
b.addEventListener("wheel", function () { if (g) u(); }, { capture: true, passive: true });
a.addEventListener("scroll", function () { if (g) u(); }, true);
a.addEventListener("blur", function () { u(); });
return true;
},
registrar: function (D, E) { if (D && E) c[D] = E; },
item: function (D, E) { if (D && E) d[D] = E; return d[D] || null; },
obter: k,
tem: function (D) { return !!k(c[D] || D); },
mostrar: function (D) { return t(D); },
esconder: u,
atual: function () { return g ? { id: g.id, alvo: g.alvo } : null; }
};
a.DicaRica = C;
if (b && b.addEventListener) {
if (b.readyState === "loading") b.addEventListener("DOMContentLoaded", function () { C.iniciar(); });
else C.iniciar();
}
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
