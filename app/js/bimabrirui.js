/*RA:3579d2309f081035753059cdd931a26e:4fe0af5f3df8051bc157bd677fdb6310*/
(function (a) {
"use strict";
var b = 4;
var c = 3.5;
var d = 0.25;
var e = 0.6;
var f = 6;
function g(v, w) { v = +v; return isFinite(v) ? v : w; }
function h(v) { v = v || {}; return !!(v.manual || v.passeio || v.apresentacao); }
function i(v, w) { w = w || {}; return (w.button == null || w.button === 0) && (h(v) || !!w.altKey); }
function j(v, w, x, y, z) { var A = g(x, 0) - g(v, 0), B = g(y, 0) - g(w, 0), C = z == null ? b : z; return A * A + B * B <= C * C; }
function k(v, w, x, y, z, A) {
var B = z.x0 - A, C = z.x1 + A, D = z.z0 - A, E = z.z1 + A, F = 0, G = 1, H = x - v, I = y - w;
function J(K, L, M, N) {
if (Math.abs(L) < 1e-12) return K >= M && K <= N;
var O = (M - K) / L, P = (N - K) / L; if (O > P) { var Q = O; O = P; P = Q; }
if (O > F) F = O; if (P < G) G = P;
return F <= G;
}
return J(v, H, B, C) && J(w, I, D, E);
}
function l(v, w, x, y) { return v >= x.x0 - y && v <= x.x1 + y && w >= x.z0 - y && w <= x.z1 + y; }
function m(v, w, x, y) {
y = y == null ? d : y;
var z = { x: w.x, y: w.y, z: w.z, barrou: false };
for (var A = 0; A < (x || []).length; A++) {
var B = x[A];
if (!B || B.aberta) continue;
var C = Math.min(v.y, w.y), D = Math.max(v.y, w.y);
if (D < B.y0 - 0.3 || C > B.y1 + 0.3) continue;
if (l(v.x, v.z, B, y)) continue;
if (k(v.x, v.z, z.x, z.z, B, y)) { z.x = v.x; z.z = v.z; z.barrou = true; }
}
return z;
}
var n = ".rv-pt{display:inline-flex;align-items:center;gap:2px;margin-left:6px;padding-left:6px;border-left:1px solid rgba(128,128,128,.35)}" +
".rv-pt[hidden]{display:none}.rv-pt button{display:inline-flex;align-items:center;gap:4px;border:0;border-radius:5px;padding:3px 6px;background:transparent;color:inherit;font:600 11px var(--fonte,system-ui),sans-serif;cursor:pointer}" +
".rv-pt button:hover{background:rgba(128,128,128,.22)}.rv-pt button[aria-pressed=true]{background:var(--aco,#2d6a9c);color:var(--sobre-aco,#fff)}.rv-pt button:focus-visible{outline:2px solid var(--aco,#2d6a9c);outline-offset:1px}";
var o = [];
var p = null;
function q() {
if (typeof document === "undefined" || document.getElementById("rv-pt-css")) return;
var v = document.createElement("style"); v.id = "rv-pt-css"; v.textContent = n; document.head.appendChild(v);
}
function r(v, w) {
q();
var x = v("span", "rv-pt"); x.setAttribute("data-rv-pt", "1"); x.hidden = true;
var y = v("button", null, ""); y.type = "button"; y.setAttribute("data-pt", "modo");
y.innerHTML = w("mao", 14) + "<span>Portas</span>";
y.title = "Abrir portas (O): com o botão ligado, o clique numa porta, portão ou gaveta a abre ou fecha. Desligado, o Alt+clique faz o mesmo e o clique seleciona como sempre.";
y.setAttribute("aria-label", "Abrir portas"); y.setAttribute("aria-pressed", "false");
y.onclick = function () { if (p) p.alternar(); };
var z = v("button", null, ""); z.type = "button"; z.setAttribute("data-pt", "abrir");
z.innerHTML = w("porta", 14) + "<span>Abrir todas</span>"; z.title = "Abrir todas as portas, portões e gavetas do modelo"; z.onclick = function () { if (p) p.todas(true); };
var A = v("button", null, ""); A.type = "button"; A.setAttribute("data-pt", "fechar");
A.innerHTML = w("porta", 14) + "<span>Fechar todas</span>"; A.title = "Fechar tudo o que está aberto"; A.onclick = function () { if (p) p.todas(false); };
x.appendChild(y); x.appendChild(z); x.appendChild(A);
o.push(x);
s();
return x;
}
function s() {
var v = 0, w = false;
try { v = p && p.S._partes ? p.S._partes.total() : 0; w = !!(p && p.estado().manual); } catch (x) { v = 0; }
o = o.filter(function (x) { if (x.isConnected) x._visto = true; return x.isConnected || !x._visto; });
o.forEach(function (x) {
x.hidden = !v;
var y = x.querySelector('[data-pt="modo"]'); if (y) y.setAttribute("aria-pressed", w ? "true" : "false");
});
}
function t(v, w, x) {
x = x || {};
var y = x.win || (typeof window !== "undefined" ? window : null);
var z = x.doc || (typeof document !== "undefined" ? document : null);
if (!y || !z || !v || !w) return { dispor: function () {}, gate: function () { return false; } };
if (y.__bimAbrirDispor) { try { y.__bimAbrirDispor(); } catch (ca) {} }
var A = { ticks: 0, barrou: 0, caixas: 0, passos: 0, desceu: 0, anotou: 0, subiu: 0, abriu: 0 };
var B = v.renderer.domElement, C = false, D = null, E = 0, F = false, G = new w.Raycaster(), H = new w.Vector2();
G.layers.enableAll();
function I() { try { var ca = y.BimApresentacaoUI && y.BimApresentacaoUI.Apres; return !!(ca && ca.ativa); } catch (da) { return false; } }
function J() { return { manual: C, passeio: !!(v.fly && v.fly.on), apresentacao: I() || K() }; }
function K() { try { return !!(y.BimMouseNavUI && y.BimMouseNavUI.ligado()); } catch (ca) { return false; } }
function L() { var ca = v.host; return ca && ca.closest ? (ca.closest(".bim-revit") || ca) : ca; }
function M() { var ca = L(); return !!(ca && ca.isConnected && ca.getClientRects().length); }
function N(ca) { for (var da = ca; da; da = da.parent) { if (da.visible === false) return false; if (da === v.modelRoot) break; } return true; }
function O(ca, da, ea) {
if (!v._partes || !v._partes.total()) return null;
var fa = B.getBoundingClientRect(); if (!fa.width || !fa.height) return null;
if (ea) H.set(0, 0); else H.set(((ca - fa.left) / fa.width) * 2 - 1, -((da - fa.top) / fa.height) * 2 + 1);
G.setFromCamera(H, v.camera);
var ga = G.intersectObjects(v.modelRoot.children, true), ha = v.renderer.clippingPlanes || [];
for (var ia = 0; ia < ga.length; ia++) {
var ja = ga[ia], ka = ja.object;
if (!ka.isMesh || !N(ka)) continue;
var la = false; for (var ma = 0; ma < ha.length; ma++) if (ha[ma].distanceToPoint(ja.point) < -1e-6) { la = true; break; }
if (la) continue;
if (!ka.userData || ka.userData.expressID == null) continue;
var na = ka.userData.parte ? v._partes.de(ka) : null;
if (!na) return null;
if (v.fly && v.fly.on && ja.distance > c) return null;
return { pt: na, mesh: ka, dist: ja.distance };
}
return null;
}
function P() { return !!(v.fly && v.fly.on && z.pointerLockElement === B); }
function Q(ca) {
D = null; A.desceu++;
if (!v.alive || v._visitante || !M() || ca.button !== 0) { A.motivo = "viva/tela/botao " + [v.alive, v._visitante, M(), ca.button].join(); return; }
if (!i(J(), ca)) { A.motivo = "modo"; return; }
if (v.medir && v.medir.on) { A.motivo = "trena"; return; }
var da = O(ca.clientX, ca.clientY, P());
A.motivo = da ? "achou" : "sem alvo (centro=" + P() + ", lock=" + !!z.pointerLockElement + ")";
if (da) { D = { id: ca.pointerId, x: ca.clientX, y: ca.clientY, pt: da.pt }; A.anotou++; }
}
function R(ca) {
var da = D; D = null; A.subiu++;
if (!da || da.id !== ca.pointerId) return;
if (!j(da.x, da.y, ca.clientX, ca.clientY)) return;
var ea = O(ca.clientX, ca.clientY, P());
if (!ea || ea.pt !== da.pt) return;
ca.stopImmediatePropagation(); ca.preventDefault();
var fa = v._partes.abrir(ea.pt, null); A.abriu++;
if (v._hint) v._hint((fa ? "Aberta: " : "Fechada: ") + (ea.pt.nome || "peça") + " — " + ea.pt.rotulo);
}
function S() { D = null; }
function T(ca) {
if (!v.alive || !M() || !i(J(), ca)) return;
if (O(ca.clientX, ca.clientY, P())) { ca.stopImmediatePropagation(); ca.preventDefault(); }
}
function U(ca) {
if (!h(J()) || !v.alive) { if (F) { B.style.cursor = ""; F = false; } return; }
var da = (y.performance && performance.now) ? performance.now() : Date.now();
if (da - E < 70 || ca.buttons) return;
E = da;
var ea = O(ca.clientX, ca.clientY, P());
if (ea && !F) { B.style.cursor = "pointer"; F = true; }
else if (!ea && F) { B.style.cursor = ""; F = false; }
}
function V(ca) {
if (!v.alive || v._visitante || ca.ctrlKey || ca.altKey || ca.metaKey || ca.shiftKey || ca.repeat) return;
if (String(ca.key || "").toLowerCase() !== "o") return;
var da = ca.target || {}, ea = z.activeElement || {};
function fa(ga) { return /^(INPUT|TEXTAREA|SELECT)$/.test(ga.tagName || "") || !!ga.isContentEditable; }
if (fa(da) || fa(ea) || !M() || z.getElementById("modal-bg")) return;
if (!v._partes || !v._partes.total()) return;
ca.preventDefault(); $();
}
var W = null, X = null, Y = -1;
function Z() {
var ca = v._partes ? v._partes.versao() : 0;
if (X && Y === ca) return X;
X = []; Y = ca;
(v._partes ? v._partes.lista() : []).forEach(function (da) {
if (da.categoria !== "porta" && da.categoria !== "janela") return;
var ea = new w.Box3();
da.folhas.forEach(function (fa) { fa.malhas.forEach(function (ga) {
if (!ga.geometry) return; if (!ga.geometry.boundingBox) ga.geometry.computeBoundingBox();
ea.union(ga.geometry.boundingBox.clone().applyMatrix4(ga.userData._matFechada || ga.matrix));
}); });
if (ea.isEmpty()) return;
X.push({ pt: da, x0: ea.min.x, x1: ea.max.x, z0: ea.min.z, z1: ea.max.z, y0: ea.min.y, y1: ea.max.y, aberta: false });
});
return X;
}
function _() {
if (!v.fly || !v.fly.on) { W = null; return; }
A.ticks++;
var ca = v.camera.position;
if (W && Math.abs(ca.x - W.x) + Math.abs(ca.z - W.z) > f) W = null;
if (W) {
var da = Z(), ea = 0;
da.forEach(function (ga) { ga.aberta = ga.pt.t > 0.5 && ga.pt.alvo > 0; ea++; });
A.caixas = ea; A.passos++;
if (ea) {
var fa = m(W, { x: ca.x, y: ca.y, z: ca.z }, da, d);
if (fa.barrou) { A.barrou++; ca.x = fa.x; ca.z = fa.z; if (v._hint && !v._freioAviso) { v._freioAviso = 1; v._hint("Porta fechada: clique nela para abrir (Alt+clique, ou o botão Portas) e passe."); setTimeout(function () { v._freioAviso = 0; }, 4000); } }
}
}
W = { x: ca.x, y: ca.y, z: ca.z };
}
v._tickExtra.push(_);
function $(ca) {
C = ca == null ? !C : !!ca;
if (!h(J()) && F) { B.style.cursor = ""; F = false; }
s();
if (v._hint) v._hint(C ? "Abrir portas ligado: clique numa porta, portão ou gaveta para abrir ou fechar (O desliga)." : "Abrir portas desligado: o clique volta a selecionar.");
return C;
}
function aa(ca) {
var da = v._partes ? v._partes.todas(!!ca) : 0;
if (v._hint) v._hint(da ? ((ca ? "Abrindo " : "Fechando ") + da + " parte(s) móvel(is).") : (ca ? "Tudo já está aberto." : "Tudo já está fechado."));
return da;
}
B.addEventListener("pointerdown", Q, true);
B.addEventListener("pointerup", R, true);
B.addEventListener("pointercancel", S, true);
B.addEventListener("dblclick", T, true);
B.addEventListener("pointermove", U, { passive: true });
y.addEventListener("keydown", V, true);
function ba() {
B.removeEventListener("pointerdown", Q, true); B.removeEventListener("pointerup", R, true);
B.removeEventListener("pointercancel", S, true); B.removeEventListener("dblclick", T, true);
B.removeEventListener("pointermove", U, { passive: true }); y.removeEventListener("keydown", V, true);
var ca = v._tickExtra.indexOf(_); if (ca >= 0) v._tickExtra.splice(ca, 1);
if (y.__bimAbrirDispor === ba) y.__bimAbrirDispor = null;
if (p && p.S === v) p = null;
o = [];
}
y.__bimAbrirDispor = ba;
p = {
S: v, dispor: ba, alternar: $, todas: aa, estado: J, atualizar: s,
gate: function (ca) { return !!(D && D.id === ca.pointerId); },
alvoEm: O, caixas: Z, diag: A, resetFreio: function () { var ca = v.camera.position; W = v.fly && v.fly.on ? { x: ca.x, y: ca.y, z: ca.z } : null; }
};
return p;
}
var u = {
LIMIAR_CLIQUE: b, ALCANCE_PASSEIO: c, RAIO_CORPO: d, DUR_ABRIR: e,
modoAtivo: h, deveAbrir: i, ehClique: j, segmentoNaCaixa: k, pontoNaCaixa: l, freiar: m,
instalar: t, botaoBarra: r, atualizar: s,
atual: function () { return p; }
};
a.BimAbrirUI = u;
if (typeof module !== "undefined" && module.exports) module.exports = u;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
