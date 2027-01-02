/*RA:c4372e22f4fc2ab58762635059a13e60:419f633752e146ac475a378e6aa13bc6*/
(function (a) {
"use strict";
var b = {
SERIE: [0.001, 0.005, 0.01, 0.05, 0.1, 0.5],
pxBase: 5,
pxFino: 1,
fatorShift: 10,
minM: 0.001,
janelaMs: 600
};
var c = { ArrowLeft: 1, ArrowRight: 1, ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1 };
function d(D) { return typeof D === "number" && isFinite(D); }
function e(D) { return Math.round(D * 1e6) / 1e6; }
function f(D) { return Array.isArray(D) ? D : []; }
function g(D) {
var E = b.SERIE, F = E[0], G = Infinity;
if (!(D > 0)) return E[0];
for (var H = 0; H < E.length; H++) { var I = Math.abs(Math.log(E[H] / D)); if (I < G) { G = I; F = E[H]; } }
return F;
}
function h(D) {
var E = d(D) && D > 0 ? D : 0.01;
var F = g(E * b.pxBase), G = Math.min(F, Math.max(b.minM, g(E * b.pxFino)));
return { base: F, fino: G, grande: e(F * b.fatorShift) };
}
function i(D) { var E = String(Math.round(D * 100) / 100); return E.replace(".", ","); }
function j(D) {
if (D < 0.01 - 1e-9) return i(D * 1000) + " mm";
if (D < 1 - 1e-9) return i(D * 100) + " cm";
return i(D) + " m";
}
function k(D) { return "Seta: " + j(D.base) + " (Ctrl: " + j(D.fino) + " · Shift: " + j(D.grande) + ")"; }
function l(D) {
if (!D || !d(D.x) || !d(D.z) || (Math.abs(D.x) < 1e-9 && Math.abs(D.z) < 1e-9)) return null;
return Math.abs(D.x) >= Math.abs(D.z) ? { x: D.x < 0 ? -1 : 1, z: 0 } : { x: 0, z: D.z < 0 ? -1 : 1 };
}
var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
function n(D, E) {
if (E === "PageUp") return { x: 0, y: 1, z: 0 };
if (E === "PageDown") return { x: 0, y: -1, z: 0 };
var F = m[E]; if (!F) return { erro: "Tecla sem direção." };
if (D.vista === "3d") {
var G = l(D.forward); if (!G) return { erro: "Não achei a direção da câmera." };
var H = { x: -G.z, z: G.x };
var I = E === "ArrowUp" ? [1, 0] : E === "ArrowDown" ? [-1, 0] : E === "ArrowRight" ? [0, 1] : [0, -1];
return { x: G.x * I[0] + H.x * I[1], y: 0, z: G.z * I[0] + H.z * I[1] };
}
if (D.vista === "corte") {
if (F[0] === 0) return { x: 0, y: F[1] < 0 ? 1 : -1, z: 0 };
var J = D.along && d(D.along.x) && d(D.along.z) ? o(D.along) : null;
if (!J) return { erro: "Nesta vista as setas ← → não têm o plano do corte: use ↑ ↓ ou a planta." };
var K = D.ctm && d(D.ctm.a) && D.ctm.a < 0 ? -1 : 1;
return { x: J.x * F[0] * K, y: 0, z: J.z * F[0] * K };
}
var L = D.ctm || { a: 1, b: 0, c: 0, d: 1 }, M = L.a * L.d - L.b * L.c;
if (!d(M) || Math.abs(M) < 1e-12) return { erro: "Vista sem escala." };
var N = (L.d * F[0] - L.c * F[1]) / M, O = (-L.b * F[0] + L.a * F[1]) / M, P = l({ x: N, z: O });
return P ? { x: P.x, y: 0, z: P.z } : { erro: "Vista sem escala." };
}
function o(D) { var E = Math.sqrt(D.x * D.x + D.z * D.z); return E > 1e-12 ? { x: D.x / E, z: D.z / E } : null; }
var p = null;
function q() { p = null; }
function r(D, E, F, G) {
return [G.vista, D, F.ctrlKey || F.metaKey ? "c" : "", F.shiftKey ? "s" : "", E.slice().sort().join(",")].join("|");
}
function s(D, E, F) {
var G = [], H = false, I = 0, J;
var K = Math.abs(E.x) + Math.abs(E.z) > 1e-9, L = Math.abs(E.y) > 1e-9;
if (D.editor.length) {
J = D.editor.concat(D.vao);
if (K) { var M = F.moverEditor(E.x, E.z); if (M && M.ok) I += J.length; else G.push((M && M.erro) || "O editor recusou o mover."); }
if (L && (!K || I)) { var N = F.elevar(J, E.y); if (N && N.ok) { if (!K) I += J.length; } else G.push((N && N.erro) || "O editor recusou o subir/descer."); }
} else if (D.vao.length) {
if (K) D.vao.forEach(function (Q) { var R = F.moverVao(Q, E.x, E.z); if (R && R.ok && !R.nada) I++; else if (R && R.ok) H = true; else G.push((R && R.erro) || "A abertura não pôde andar."); });
if (L) { var O = F.elevar(D.vao, E.y); if (O && O.ok) I += D.vao.length; else G.push((O && O.erro) || "A abertura não pôde subir/descer."); }
}
if (D.inst.length) {
var P = F.moverInst(D.inst, E);
if (P && P.ok) I += D.inst.length; else G.push((P && P.erro) || "O tubo não pôde andar.");
}
return { movidos: I, falhas: G, nada: H };
}
function t(D, E) {
var F = D && D.key; if (!c[F] || D.altKey) return false;
var G = f(E.uids()); if (!G.length) { q(); return false; }
var H = E.contexto(); if (!H || H.ocupado) return false;
var I = { editor: [], vao: [], inst: [], outro: [] };
G.forEach(function (X) { var Y = E.tipo(X); (I[Y] || I.outro).push(X); });
var J = h(H.mPorPx), K = k(J);
if (!I.editor.length && !I.vao.length && !I.inst.length) { E.status(K + " — esta peça não se move pelas setas (a peça do IFC importado não tem op de mover)."); return true; }
var L = G.filter(function (X) { return E.fixo(X); });
if (L.length) { q(); E.status(K + " — " + L.length + " peça(s) fixada(s) não andam: use Desafixar antes."); if (E.presa) E.presa(L); return true; }
var M = n(H, F);
if (M.erro) { E.status(K + " — " + M.erro); return true; }
var N = D.ctrlKey || D.metaKey ? J.fino : D.shiftKey ? J.grande : J.base;
var O = { x: e(M.x * N), y: e(M.y * N), z: e(M.z * N) };
var P = E.agora(), Q = r(F, G, D, H), R = E.histTam();
var S = !!(p && p.chave === Q && P - p.t <= b.janelaMs && p.h1 === R && R > p.h0);
var T = S ? { x: e(p.soma.x + O.x), y: e(p.soma.y + O.y), z: e(p.soma.z + O.z) } : O, U = S ? p.h0 : R;
if (S) { while (E.histTam() > U) { if (!E.desfazer()) break; } }
var V = s(I, T, E);
if (!V.movidos && S && V.falhas.length) {
s(I, p.soma, E);
p.t = P; p.h1 = E.histTam();
E.status(K + " — " + V.falhas[0]);
return true;
}
if (!V.movidos) { q(); E.status(K + " — " + (V.falhas[0] || (V.nada ? "A porta/janela anda só ao longo da parede: use a seta na direção dela." : "Nada andou."))); return true; }
p = { chave: Q, t: P, soma: T, h0: U, h1: E.histTam() };
var W = Math.sqrt(T.x * T.x + T.y * T.y + T.z * T.z);
E.status(K + " — movido " + j(W < 0.01 ? Math.max(W, b.minM) : W) + (I.outro.length ? " (" + I.outro.length + " peça(s) da seleção não andam pelas setas)" : "") + (V.falhas.length ? " · " + V.falhas[0] : "") + " (Ctrl+Z desfaz).");
return true;
}
function u() { return a.BIM || null; }
function v() { var D = u(), E = D && D.editarEstado ? D.editarEstado() : null; return E ? E.estado : null; }
function w() { var D = a.document; return D && D.querySelector ? D.querySelector('.bim-tela[data-ativa="1"]') : null; }
function x() {
var D = w(), E = D ? D.getAttribute("data-vista") : null, F = a.Bim2D;
return E && F && F.ehVista2d && F.ehVista2d(E) ? E : null;
}
var y = {
uids: function () { var D = u(), E = D && D.selecao ? D.selecao() : null; return (E && E.uids) || []; },
agora: function () { return Date.now(); },
histTam: function () { var D = u(), E = D && D.editarEstado ? D.editarEstado() : null; return E ? E.ops : 0; },
desfazer: function () { var D = u(); return !!(D && D.desfazer && D.desfazer()); },
status: function (D) {
try { if (a.BimShell && a.BimShell.status) { a.BimShell.status(D); return; } } catch (F) {}
try { var E = u(); if (E && E.dica) E.dica(D); } catch (F) {}
},
contexto: function () {
var D = u(), E = D && D.setasCtx ? D.setasCtx() : null; if (!E) return null;
var F = a.BimSelecao;
var G = x(), H = { ocupado: !!E.ocupado, vista: "3d", mPorPx: E.mPorPx, forward: E.forward };
if (G) {
var I = a.Bim2D, J = I && I._cache ? I._cache[G] : null, K = J && (J.svg || (J.el && J.el.querySelector ? J.el.querySelector("svg") : null));
var L = K && K.getScreenCTM ? K.getScreenCTM() : null, M = I.def ? I.def(G) : null;
if (!L || !(Math.abs(L.a) > 0)) return null;
H.ctm = { a: L.a, b: L.b, c: L.c, d: L.d }; H.mPorPx = 1 / Math.abs(L.a);
H.vista = M && M.tipo === "planta" ? "planta" : "corte";
if (H.vista === "corte") {
var N = M && (M.corte || M.linha || (M.p6 && M.p6.linha)) || null;
if (N) {
var O = N.a || { x: N.ax, z: N.az }, P = N.b || { x: N.bx, z: N.bz };
if (O && P && d(O.x) && d(O.z) && d(P.x) && d(P.z)) H.along = { x: P.x - O.x, z: P.z - O.z };
}
}
try { if (F && F.ferramenta2d && F.ferramenta2d()) H.ocupado = true; } catch (Q) {}
}
return H;
},
tipo: function (D) {
var E = u(); if (!/^edit:/.test(D)) return "outro";
var F = a.BimVaoArr, G = a.BimInstArr, H = a.BimPrecisao, I = v();
if (F && F.pode && F.pode(D)) return "vao";
if (G && G.pode && G.pode(D)) return "inst";
if (H && H.tipoNoEstado && I && H.tipoNoEstado(I, D.slice(5))) return "editor";
return "outro";
},
presa: function (D) { if (a.BimPecaPresa) a.BimPecaPresa.avisar(D, null, null, true); },
fixo: function (D) {
var E = a.BimPrecisao, F = v(); if (!/^edit:/.test(D) || !E || !E.fixado || !F) return false;
return !!E.fixado(F, D.slice(5));
},
moverEditor: function (D, E) { var F = u(), G = F && F.precisao ? F.precisao() : null; if (!G || !G.mover) return { ok: false, erro: "Sem editor." }; return G.mover(D, E, null); },
moverVao: function (D, E, F) { var G = a.BimVaoArr; return G && G.moverDelta ? G.moverDelta(D, E, F) : { ok: false, erro: "Sem o mover de abertura." }; },
moverInst: function (D, E) { var F = a.BimInstArr; return F && F.moverDelta ? F.moverDelta(D, E) : { ok: false, erro: "Sem o mover de tubo." }; },
elevar: function (D, E) {
var F = u(); if (!F || !F.editarLote) return { ok: false, erro: "Sem editor." };
var G = D.map(function (I) { return String(I).replace(/^edit:/, ""); });
var H = F.editarLote({ op: "lote", id: "seta" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), origem: "setas", pedido: "Subir/descer com as setas", ops: [{ op: "elevar", ids: G, dy: e(E) }] });
return H ? { ok: true } : { ok: false, erro: "O editor recusou o subir/descer." };
}
};
var z = '[role="menu"],[role="listbox"],[role="tablist"],[role="slider"],[role="dialog"],[role="combobox"],dialog,[aria-modal="true"],.modal,.rv-doca-menu';
function A(D) {
if (!D) return false;
if (/^(INPUT|TEXTAREA|SELECT)$/.test(D.tagName || "") || D.isContentEditable) return true;
try { if (D.closest && D.closest(z)) return true; } catch (F) {}
try { var E = a.BimSelInst; if (E && E.menuAberto && E.menuAberto()) return true; } catch (F) {}
return false;
}
function B(D) {
if (!c[D.key] || D.defaultPrevented || D.isComposing || D.altKey) return;
if (A(D.target)) return;
var E = w(); if (E && !(E.getClientRects && E.getClientRects().length)) return;
var F = false;
try { F = t(D, y); } catch (G) { F = false; try { if (a.console) console.warn("[bimsetas]", G); } catch (H) {} }
if (F) { D.preventDefault(); D.stopPropagation(); }
}
if (a.addEventListener && a.document) a.addEventListener("keydown", B, true);
var C = { CFG: b, redondo: g, passos: h, fmtPasso: j, textoPassos: k, direcao: n, eixoMaisProximo: l, executar: t, reiniciar: q, ambienteReal: y, _aoTeclar: B };
a.BimSetas = C;
if (typeof module !== "undefined" && module.exports) module.exports = C;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
