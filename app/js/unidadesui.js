/*RA:1bc28d80279537a352788052b16efc5a:2489e03fe1b4a4680aafaba73e9521f1*/
(function (a) {
"use strict";
var b = a.document;
function c() { return a.Unidades || null; }
var d = "input[data-grandeza],select[data-grandeza]";
var e = "orcapro:unidades:";
function f() { try { var z = a.Auth && Auth.usuario ? Auth.usuario() : null; return String((z && (z.id || z.uid || z.email)) || "anon"); } catch (A) { return "anon"; } }
function g(z) { return e + f() + ":" + z; }
function h(z) { try { var A = a.localStorage.getItem(g(z)); var B = c() && c().GRANDEZAS[z]; return A && B && B.unidades[A] != null ? A : null; } catch (C) { return null; } }
function i(z, A) { try { a.localStorage.setItem(g(z), A); } catch (B) {} }
function j(z) { z = String(z == null ? "" : z).trim().replace(/[−–]/g, "-"); if (!z) return null; var A = Number(z.replace(",", ".")); return isFinite(A) ? A : NaN; }
function k(z, A) {
if (z == null || !isFinite(z)) return "";
var B = /^(kgf|N|Pa)/.test(A) && !/^N\/mm²/.test(A) ? 2 : 4;
return c().numeroBR(z, B, { aparar: true, menos: "-" });
}
function l() {
if (!b || b.getElementById("un-ui-css")) return;
var z = b.createElement("style"); z.id = "un-ui-css";
z.textContent = ".un-campo{display:flex;flex-wrap:wrap;align-items:center;gap:4px;min-width:0;width:100%}" +
".un-campo>input{flex:1 1 64px;min-width:0}" +
".un-campo select.un-sel{flex:0 0 auto;width:auto;min-width:0;max-width:none;height:auto;min-height:28px;padding:0 4px;font:inherit;font-size:12px;border:1px solid var(--linha,#c9d3dd);border-radius:6px;background:var(--surface,#fff);color:var(--texto,#1d2733);cursor:pointer}" +
".un-campo select.un-sel:focus-visible{outline:2px solid #0d6ebd;outline-offset:1px}" +
".un-campo .un-eq{flex:1 0 100%;font-size:11px;line-height:1.3;color:var(--texto-2,#5b6774);min-height:0}" +
".un-campo .un-eq:empty{display:none}.un-campo .un-eq.erro{color:#c81e25}.un-campo .un-eq.aviso{color:#8a5a00}" +
".mc-in .un-campo{padding-right:4px}.mc-in .un-campo .un-eq{padding:0 0 3px 10px}";
(b.head || b.documentElement).appendChild(z);
}
function m(z) { return z && z.__un ? z.__un : null; }
function n(z) {
var A = m(z), B = c(); if (!A || !B) return j(z && z.value);
if (z.value === A.texto) return A.valor;
var C = B.ler(z.value, A.g, A.u);
if (C.ok) return C.valor;
return C.vazio ? null : NaN;
}
function o(z) {
if (!z || !z.getAttribute || !z.getAttribute("data-grandeza")) return z ? z.value : "";
if (!m(z) || z.tagName === "SELECT") return z.value;
var A = n(z);
if (A == null) return "";
if (!isFinite(A)) return z.value;
return String(A).replace(".", ",");
}
function p(z) {
var A = m(z), B = c(); if (!A || !A.eq) return;
var C = B.ler(z.value, A.g, A.u), D = B.GRANDEZAS[A.g], E = "", F = "un-eq";
if (z.value === A.texto && A.valor != null && isFinite(A.valor)) C = { ok: true, valor: A.valor, unidade: A.u, aviso: null };
if (C.ok) {
if (C.unidade !== D.interna) E = "= " + B.formatar(C.valor, A.g, D.interna, { casas: 2 }) + " no cálculo";
else if (C.valor) E = "≈ " + B.formatar(C.valor, A.g, "tecnica");
if (C.aviso) { E += (E ? " · " : "") + C.aviso; F += " aviso"; }
} else if (!C.vazio) { E = C.motivo || "Valor inválido."; F += " erro"; }
A.eq.className = F; A.eq.textContent = E;
z.setAttribute("aria-invalid", !C.ok && !C.vazio ? "true" : "false");
}
function q(z, A) {
var B = m(z), C = c(); if (!B || !C || B.u === A) return;
var D = n(z);
B.u = A; B.sel.value = A;
if (D != null && isFinite(D)) { z.value = k(C.converter(D, B.g, C.GRANDEZAS[B.g].interna, A), A); B.valor = D; B.texto = z.value; }
p(z);
}
function r(z) {
var A = m(z), B = c(); if (!A || !B) return;
var C = B.ler(z.value, A.g, A.u);
if (C.ok) {
var D = B.GRANDEZAS[A.g];
if (C.unidade !== A.u) {
if (D.seletor.indexOf(C.unidade) >= 0) { A.u = C.unidade; A.sel.value = C.unidade; z.value = k(C.numero, C.unidade); i(A.g, C.unidade); }
else z.value = k(B.converter(C.valor, A.g, D.interna, A.u), A.u);
}
A.valor = C.valor; A.texto = z.value;
}
p(z);
}
function s(z, A) {
var B = z.closest ? z.closest("label") : null; if (!B) return;
var C = A.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&");
function D(G) { if (G.nodeType === 3 && G.nodeValue.indexOf(A) >= 0) G.nodeValue = G.nodeValue.replace(new RegExp("\\s*\\(" + C + "\\)"), "").replace(new RegExp("\\(" + C + ",\\s*"), "("); }
for (var E = B.firstChild; E; E = E.nextSibling) {
if (E.nodeType === 3) D(E);
else if (E.nodeType === 1 && E.tagName === "SPAN" && !/un-campo/.test(E.className || "")) for (var F = E.firstChild; F; F = F.nextSibling) D(F);
}
}
function t(z, A) {
var B = c(), C = B.GRANDEZAS[A]; z.__un = { g: A, select: true };
var D = Object.keys(C.unidades).filter(function (F) { return /^(kN|N|kPa|MPa)/.test(F); }).sort(function (F, G) { return G.length - F.length; });
var E = new RegExp("([+\\-−]?\\d+(?:,\\d+)?)\\s*(" + D.map(function (F) { return F.replace(/[.*+?^${}()|[\]\\\/]/g, "\\$&"); }).join("|") + ")(?![\\wÀ-ÿ²³·/])");
[].slice.call(z.options).forEach(function (F) {
var G = F.textContent, H = E.exec(G); if (!H || /≈/.test(G)) return;
var I = B.lerNumero(H[1]) * C.unidades[H[2]]; if (!isFinite(I) || !I) return;
var J = H.index + H[0].length;
F.textContent = G.slice(0, J) + " (≈ " + B.formatar(I, A, "tecnica") + ")" + G.slice(J);
});
return true;
}
function u(z) {
var A = c(); if (!A || !z || z.__un || z.type === "checkbox" || z.type === "hidden") return false;
var B = z.getAttribute("data-grandeza"), C = A.GRANDEZAS[B]; if (!C) return false;
if (z.tagName === "SELECT") return t(z, B);
l();
var D = j(z.value), E = h(B) || C.interna;
var F = b.createElement("span"); F.className = "un-campo";
var G = b.createElement("select"); G.className = "un-sel"; G.setAttribute("aria-label", "Unidade de " + C.nome); G.setAttribute("data-un-sel", B);
G.title = "Unidade — o cálculo é em " + C.interna + "; 1 kgf = 9,80665 N";
C.seletor.forEach(function (J) { var K = b.createElement("option"); K.value = J; K.textContent = J; G.appendChild(K); });
var H = b.createElement("small"); H.className = "un-eq"; H.setAttribute("aria-live", "polite"); H.setAttribute("data-un-eq", B);
z.parentNode.insertBefore(F, z); F.appendChild(z); F.appendChild(G); F.appendChild(H);
var I = F.nextElementSibling; if (I && /(^|\s)mc-un(\s|$)/.test(I.className || "")) I.style.display = "none";
s(z, C.interna);
z.__un = { g: B, u: C.interna, sel: G, eq: H, valor: isFinite(D) ? D : null, texto: z.value };
G.value = C.interna;
if (E !== C.interna) q(z, E); else p(z);
z.addEventListener("input", function () { p(z); });
z.addEventListener("change", function () { r(z); });
G.addEventListener("change", function (J) {
J.stopPropagation();
var K = G.value; q(z, K); i(B, K);
if (b) [].slice.call(b.querySelectorAll('input[data-grandeza="' + B + '"]')).forEach(function (L) { if (L !== z && m(L)) q(L, K); });
});
return true;
}
function v(z) {
if (!z || !c()) return 0; var A = 0;
if (z.nodeType === 1 && z.matches && z.matches(d)) { if (u(z)) A++; }
if (z.querySelectorAll) [].slice.call(z.querySelectorAll(d)).forEach(function (B) { if (u(B)) A++; });
return A;
}
var w = null;
function x() {
if (!b || w || typeof a.MutationObserver !== "function") return;
w = new a.MutationObserver(function (z) {
for (var A = 0; A < z.length; A++) {
var B = z[A].addedNodes;
for (var C = 0; C < B.length; C++) { var D = B[C]; if (D.nodeType === 1 && (D.tagName === "INPUT" || D.tagName === "SELECT" ? D.hasAttribute("data-grandeza") : D.querySelector && D.querySelector(d))) v(D); }
}
});
w.observe(b.documentElement, { childList: true, subtree: true });
v(b.documentElement);
}
var y = {
ligar: u, ligarEm: v, texto: o, valor: n, iniciar: x,
unidade: function (z) { var A = m(z); return A ? A.u : null; },
preferida: function (z) { return h(z); },
escolher: function (z, A) { var B = c() && c().GRANDEZAS[z]; if (!B || B.unidades[A] == null) return false; i(z, A); if (b) [].slice.call(b.querySelectorAll('input[data-grandeza="' + z + '"]')).forEach(function (C) { if (m(C)) q(C, A); }); return true; }
};
a.UnidadesUI = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
if (b) { if (b.readyState === "loading") b.addEventListener("DOMContentLoaded", x); else x(); }
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
