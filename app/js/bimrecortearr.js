/*RA:f8a789e50b6e65769e1c7667b302967c:ad4472b9456dbbeda289862dfae1bcd4*/
(function (a) {
"use strict";
var b = 0.2;
var c = 8;
function d(J, K) { var L = Number(J); return isFinite(L) ? L : K; }
function e(J) { return Math.round(J * 10000) / 10000; }
function f(J) {
var K = d(J && J.x0, 0), L = d(J && J.x1, 0), M = d(J && J.y0, 0), N = d(J && J.y1, 0);
return { x0: Math.min(K, L), y0: Math.min(M, N), x1: Math.max(K, L), y1: Math.max(M, N) };
}
function g(J, K, L) {
var M = f(J), N = K[0], O = K[1], P = { x: null, y: null };
if (!(M.x1 - M.x0 > 0) || !(M.y1 - M.y0 > 0)) return null;
if (O >= M.y0 - L && O <= M.y1 + L) {
var Q = Math.abs(N - M.x0), R = Math.abs(N - M.x1);
if (Math.min(Q, R) <= L) P.x = Q <= R ? "x0" : "x1";
}
if (N >= M.x0 - L && N <= M.x1 + L) {
var S = Math.abs(O - M.y0), T = Math.abs(O - M.y1);
if (Math.min(S, T) <= L) P.y = S <= T ? "y0" : "y1";
}
return P.x || P.y ? P : null;
}
function h(J, K, L, M) {
var N = f(J), O = d(M, b);
if (K.x === "x0") N.x0 = e(Math.min(L[0], N.x1 - O));
if (K.x === "x1") N.x1 = e(Math.max(L[0], N.x0 + O));
if (K.y === "y0") N.y0 = e(Math.min(L[1], N.y1 - O));
if (K.y === "y1") N.y1 = e(Math.max(L[1], N.y0 + O));
return N;
}
function i(J) {
if (!J) return "";
if (J.x && J.y) return (J.x === "x0") === (J.y === "y0") ? "nwse-resize" : "nesw-resize";
return J.x ? "ew-resize" : "ns-resize";
}
var j = null;
var k = null;
function l() { return a.BimModeloVista; }
function m() { return a.Bim2D; }
function n(J) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(J); } catch (K) {} }
function o() {
try { if (a.BimPlantaModelar && a.BimPlantaModelar.ferramenta && a.BimPlantaModelar.ferramenta()) return true; } catch (J) {}
try { if (a.BimAnot2DUI && a.BimAnot2DUI._f) return true; } catch (J) {}
try { if (m() && m()._pick) return true; } catch (J) {}
return false;
}
function p(J) {
var K = l(); if (!K || !K.efetivo) return null;
var L = K.estado(), M = L.vistas[J];
return M ? K.efetivo(M, L) : null;
}
function q(J) {
var K = p(J); if (!K || !K.recorte) return null;
if (!K.recorte.ativo || !K.recorte.visivel || (K.travados || {}).recorte) return null;
return K.recorte;
}
function r(J) {
var K = m() && m()._cache ? m()._cache[J] : null, L = K && K.svg && K.svg.getScreenCTM ? K.svg.getScreenCTM() : null;
return L && L.a ? Math.abs(L.a) : 0;
}
function s(J, K) {
var L = K ? q(J) : null; if (!L) return null;
var M = r(J); if (!M) return null;
var N = g(L, K, c / M);
return N ? { a: N, rc: f(L) } : null;
}
function t(J) {
var K = m() && m()._cache ? m()._cache[J] : null;
return K && K.svg ? K.svg.querySelector("rect.d2-p6-recorte") : null;
}
function u(J, K) {
if (!J) return;
J.setAttribute("x", K.x0); J.setAttribute("y", K.y0); J.setAttribute("width", e(K.x1 - K.x0)); J.setAttribute("height", e(K.y1 - K.y0));
}
function v(J) {
if (!j || J.key !== "Escape") return;
J.preventDefault(); J.stopImmediatePropagation();
u(j.rect, j.base); w(); n("Recorte sem mudança.");
}
function w() {
j = null;
try { a.removeEventListener("keydown", v, true); } catch (J) {}
}
function x(J, K, L) {
if (!K || K.button !== 0 || o()) return false;
var M = s(J, L); if (!M) return false;
j = { id: J, a: M.a, base: M.rc, rc: M.rc, rect: t(J), moveu: false };
try { a.addEventListener("keydown", v, true); } catch (N) {}
n("Arrastando a borda do recorte: solte para aplicar, Esc cancela.");
return true;
}
function y(J, K, L, M) {
if (j && j.id === J) {
if (L) { j.rc = h(j.base, j.a, L, b); j.moveu = true; u(j.rect, j.rc); }
return true;
}
if (M && !(K && K.buttons)) {
var N = o() ? null : s(J, L), O = N ? i(N.a) : "";
if (O) { M.style.cursor = O; var P = M.querySelector("svg"); if (P) P.style.cursor = O; k = M; }
else if (k === M) { M.style.cursor = ""; var Q = M.querySelector("svg"); if (Q) Q.style.cursor = ""; k = null; }
}
return false;
}
function z(J, K, L) {
if (!j || j.id !== J) return false;
var M = j; w();
if (L || !M.moveu) { u(M.rect, M.base); return true; }
A(J, M.rc);
return true;
}
function A(J, K) {
var L = l(), M = m(); if (!L || !M) return false;
var N = M.def(J);
var O = L.mutar("Recorte da vista", [{ a: "vistas", k: J }], function () {
var P = L.vistaObj(J, N); if (!P) return false;
P.recorte = { ativo: true, visivel: true, x0: K.x0, y0: K.y0, x1: K.x1, y1: K.y1 };
});
if (O === false) return false;
L._redesenhar(J, true);
try { if (L._repintarProps) L._repintarProps(); } catch (P) {}
n("Recorte ajustado: " + (K.x1 - K.x0).toFixed(2).replace(".", ",") + " × " + (K.y1 - K.y0).toFixed(2).replace(".", ",") + " m. Ctrl+Z volta.");
return true;
}
function B() { try { return a.Gestao._bimVxEst().ativa; } catch (J) { return null; } }
function C(J) { return !!(J && m() && m().ehVista2d && m().ehVista2d(J) && !/^d2t-/.test(J)); }
function D(J, K) {
var L = a.BimRibbon; if (!L || !L.comando || !L.comando(J) || L.ativo(J) === !!K) return false;
L.setAtivo(J, !!K); return true;
}
function E() {
var J = B(), K = null, L = false, M = a.BimSelInst;
if (C(J)) { try { K = p(J); } catch (O) {} }
var N = (K && K.recorte) || {};
L = D("vista-recortar", !!N.ativo) || L;
L = D("vista-regiao", !!(N.ativo && N.visivel)) || L;
L = D("vista-ocultos", !!(M && M.revelando && M.revelando())) || L;
if (L && a.BimShell && a.BimShell.pintarFita) { try { a.BimShell.pintarFita(); } catch (O) {} }
return L;
}
function F(J) {
var K = B();
if (!C(K)) { n("Recorte da vista: deixe uma planta, um corte ou uma elevação na frente (no 3D use a Caixa de corte)."); return false; }
var L = l(), M = m().def(K), N = L && L.vistaObj(K, M);
if (!N) { n("Esta vista não aceita recorte."); return false; }
var O = L.efetivo(N, L.estado());
if ((O.travados || {}).recorte) { n("O recorte desta vista é do modelo de vista: tire o modelo para mudar só nela."); return false; }
var P = !!(O.recorte && O.recorte.ativo), Q = !!(O.recorte && O.recorte.visivel);
if (J === "regiao") {
if (!P) { n("Ligue o recorte primeiro (Recortar a vista)."); return false; }
L.mudar(K, "p6:rec:visivel", !Q);
n(Q ? "Região de recorte escondida." : "Região de recorte à vista: arraste a borda ou um canto.");
} else {
L.mudar(K, "p6:rec:ativo", !P);
if (!P && !Q) L.mudar(K, "p6:rec:visivel", true);
n(P ? "Recorte desligado: a vista mostra tudo." : "Recorte ligado: arraste a borda ou um canto da região tracejada.");
}
try { if (a.BimVistasUI && a.BimVistasUI.aoMudar) a.BimVistasUI.aoMudar(); } catch (R) {}
E();
return true;
}
function G() {
var J = a.BimSelInst; if (!J || !J.revelar) { n("O editor 3D não está aberto."); return false; }
J.revelar();
try { if (a.BimVistasUI && a.BimVistasUI.atualizar) a.BimVistasUI.atualizar(); } catch (K) {}
E();
return true;
}
function H(J) {
var K = a.BimRibbon; if (!K || !J) return false;
K.acrescentar("vista", "Vista", "Gráficos da vista", [
{ id: "vista-ocultos", rotulo: "Mostrar\nocultos", icone: "olho", tipo: "alterna", dica: "Mostra em magenta o que foi ocultado ou isolado temporariamente, para escolher o que reexibir." },
{ id: "vista-recortar", rotulo: "Recortar\na vista", icone: "recorte", tipo: "alterna", dica: "Liga o recorte da vista 2D. A região tracejada se arrasta pelas bordas e cantos." },
{ id: "vista-regiao", rotulo: "Região de\nrecorte", icone: "caixaSel", tipo: "alterna", dica: "Mostra ou esconde a borda do recorte (o desenho continua recortado)." }
]);
J["vista-ocultos"] = G;
J["vista-recortar"] = function () { return F("ativo"); };
J["vista-regiao"] = function () { return F("regiao"); };
return true;
}
var I = { MIN: b, normal: f, alca: g, arrastar: h, cursor: i, down: x, move: y, up: z, aplicar: A,
registrar: H, sincronizar: E, _arrastando: function () { return !!j; } };
a.BimRecorteArr = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : globalThis);
