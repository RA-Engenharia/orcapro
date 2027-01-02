/*RA:c1e7fd6818b110e8e29d400f06402b22:8e8a535dbcdaa1778d0e63a076551201*/
(function (a) {
"use strict";
var b = 12000, c = 260, d = null, e = null, f = null, g = null, h = { x: 0, y: 0 }, i = null, j = false;
function k(F) { return Array.isArray(F) ? F : []; }
function l(F) { return String(F).replace(/^edit:/, ""); }
function m() { return a.BIM || null; }
function n() { var F = m(); try { var G = F && F.editarEstado ? F.editarEstado() : null; return G ? G.estado : null; } catch (H) { return null; } }
function o(F) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(F); } catch (G) {} }
function p(F, G) { var H = a.BimPrecisao, I = G || n(); try { return !!(H && H.fixado && I && H.fixado(I, l(F))); } catch (J) { return false; } }
function q(F, G) {
if (!/^edit:/.test(String(F))) return null;
var H = a.HidLoucaPresa;
try { if (H && H.presa(F)) return "louca"; } catch (I) {}
return p(F, G) ? "fixada" : null;
}
function r(F, G) {
var H = G || null, I = { louca: [], fixada: [] };
k(F).forEach(function (J) { if (!H) H = n(); var K = q(J, H); if (K) I[K].push(J); });
return I;
}
function s(F, G, H, I) {
var J = G > 1, K = J ? G + " peças" : (H || "Esta peça");
if (I) return { titulo: J ? K + " liberadas" : K + ": liberada", corpo: J ? "Arraste para mover. Quando terminar, prenda de novo." : "Arraste a peça para mover. Quando terminar, prenda de novo.", botao: "Prender de novo" };
return {
titulo: J ? K + " presas" : K + ": peça presa",
corpo: F === "louca" ? "Louças e metais ficam parados para não sair do lugar sem querer." : (J ? "Elas foram fixadas com o cadeado e não se movem nem se apagam." : "Ela foi fixada com o cadeado e não se move nem se apaga."),
botao: J ? "Clique aqui para liberar as peças" : "Clique aqui para liberar esta peça"
};
}
function t(F) { try { var G = a.BimSelecao && a.BimSelecao._nome ? a.BimSelecao._nome(F) : ""; G = G && G !== l(F) ? String(G).split(" : ")[0] : ""; return G.length > 60 ? G.slice(0, 57) + "..." : G; } catch (H) { return ""; } }
function u(F) {
var G = a.document, H = G.querySelector(".bim-revit"), I = H && a.getComputedStyle ? a.getComputedStyle(H) : null;
if (I) ["--rv-painel-bg", "--rv-painel-tx", "--rv-linha-forte"].forEach(function (J) { var K = I.getPropertyValue(J); if (K) F.style.setProperty(J, K); });
if (I) F.style.fontFamily = I.fontFamily;
G.body.appendChild(F);
}
function v(F) { return F && isFinite(F.clientX) && isFinite(F.clientY) ? { x: F.clientX, y: F.clientY } : { x: h.x, y: h.y }; }
function w(F, G, H, I) {
var J = F.offsetWidth, K = F.offsetHeight, L = a.innerWidth, M = a.innerHeight, N = G.x + H, O = G.y + I;
if (N + J > L - 8) N = G.x - J - H;
if (O + K > M - 8) O = G.y - K - I;
F.style.left = Math.max(8, Math.round(N)) + "px"; F.style.top = Math.max(8, Math.round(O)) + "px";
}
function x(F, G, H) { var I = a.document.createElement(F); if (G) I.className = G; if (H) I.textContent = H; return I; }
function y() { var F = x("span", "bim-presa-ic"); try { if (a.Icones) F.innerHTML = a.Icones.get("cadeado", 15); } catch (G) {} F.setAttribute("aria-hidden", "true"); return F; }
function z(F) { if (d && !d.contains(F.target)) E.fechar(); }
function A(F) { if (F.key === "Escape") E.fechar(); }
function B() { clearTimeout(f); f = setTimeout(function () { E.fechar(); }, b); }
function C() { clearTimeout(g); g = null; if (e && e.parentNode) e.parentNode.removeChild(e); e = null; }
function D(F, G) {
var H = m(), I = a.BimPrecisao, J = I && I.opFixar ? I.opFixar(n(), F.map(l), G) : null;
if (!H || !H.editarLote || !J || !J.op) return false;
return !!H.editarLote({ op: "lote", id: "pin" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "modificar", pedido: G ? "Fixar peça" : "Desafixar peça", ops: [J.op] });
}
var E = {
motivo: q, presas: r, textos: s,
aberto: function () { return i; },
fechar: function () {
clearTimeout(f); f = null; i = null; if (!d) return false;
a.document.removeEventListener("pointerdown", z, true); a.document.removeEventListener("keydown", A, true);
if (d.parentNode) d.parentNode.removeChild(d); d = null; return true;
},
avisar: function (F, G, H, I) {
var J = Array.isArray(F) ? F : [F], K = H || n(), L = I ? { louca: [], fixada: J.filter(function (N) { return p(N, K); }) } : r(J, K);
var M = L.louca.length ? "louca" : (L.fixada.length ? "fixada" : null);
if (!M) return false;
E._cartao(M, L[M], v(G), false);
if (M === "louca") o(s(M, L[M].length, t(L[M][0])).titulo + ". Para mover, use o botão de liberar ao lado do mouse.");
return true;
},
_cartao: function (F, G, H, I) {
var J = a.document, K = s(F, G.length, G.length === 1 ? t(G[0]) : "", I);
C(); E.fechar();
i = { tipo: F, uids: G.slice(), soltou: !!I };
d = x("div", "bim-presa"); d.setAttribute("role", "status"); d.setAttribute("data-presa", I ? "solta" : F);
var L = x("div", "bim-presa-cab"), M = x("button", "bim-presa-x", "×"), N = x("button", "bim-presa-bt", K.botao);
if (!I) L.appendChild(y());
L.appendChild(x("b", "", K.titulo)); M.type = "button"; M.title = "Fechar"; M.setAttribute("aria-label", "Fechar o aviso"); L.appendChild(M);
N.type = "button"; N.setAttribute("data-presa-acao", I ? "prender" : "liberar");
if (I) N.className += " leve";
d.appendChild(L); d.appendChild(x("div", "bim-presa-tx", K.corpo)); d.appendChild(N);
M.onclick = function () { E.fechar(); };
N.onclick = function () { if (I) E.prender(F, G); else E.liberar(F, G, H); };
d.onmouseenter = function () { clearTimeout(f); }; d.onmouseleave = B;
u(d); w(d, H, 16, 14);
J.addEventListener("pointerdown", z, true); J.addEventListener("keydown", A, true);
B();
},
liberar: function (F, G, H) {
var I = true;
if (F === "louca") G.forEach(function (K) { a.HidLoucaPresa.soltar(K); if (p(K)) D([K], false); });
else {
I = D(G, false);
if (I) { try { var J = k(m().selecao().uids); if (!G.some(function (K) { return J.indexOf(K) >= 0; })) m().selecionar(G, "trocar"); } catch (K) {} o("Peça liberada: dá para mover e apagar (Ctrl+Z desfaz)."); }
}
if (!I) { E.fechar(); o("Não foi possível liberar a peça: nada mudou."); return false; }
E._cartao(F, G, H || v(null), true);
return true;
},
prender: function (F, G) {
var H = true; if (F === "louca") G.forEach(function (I) { a.HidLoucaPresa.prender(I); }); else { H = D(G, true); o(H ? "Peça presa de novo." : "Não foi possível prender a peça: nada mudou."); }
E.fechar(); return H;
},
passou: function (F, G) {
if (!j) {
j = true; ["pointermove", "pointerdown", "wheel"].forEach(function (H) { a.document.addEventListener(H, C, { capture: true, passive: true }); });
}
h = { x: F.clientX, y: F.clientY }; C();
if (F.buttons || F.pointerType === "touch" || d) return;
g = setTimeout(function () {
g = null; var H = null; try { H = G(); } catch (J) { H = null; }
var I = H && !d ? q(H) : null; if (!I) return;
e = x("div", "bim-presa-dica"); e.setAttribute("data-presa-dica", I); e.appendChild(y());
e.appendChild(x("span", "", I === "louca" ? "Peça presa: clique para ver como liberar" : "Peça fixada: arraste para ver como liberar"));
u(e); w(e, h, 14, 18);
}, c);
}
};
if (typeof module !== "undefined" && module.exports) module.exports = E;
a.BimPecaPresa = E;
})(typeof window !== "undefined" ? window : globalThis);
