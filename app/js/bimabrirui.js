/*RA:81e795da5472aa914df02f68ff51d4ba:ed5b3a2aad76300ce2cbe7ff1f06013c*/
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
if (y.__bimAbrirDispor) { try { y.__bimAbrirDispor(); } catch (ba) {} }
var A = { ticks: 0, barrou: 0, caixas: 0, passos: 0, desceu: 0, anotou: 0, subiu: 0, abriu: 0 };
var B = v.renderer.domElement, C = false, D = null, E = 0, F = false, G = new w.Raycaster(), H = new w.Vector2();
G.layers.enableAll();
function I() { try { var ba = y.BimApresentacaoUI && y.BimApresentacaoUI.Apres; return !!(ba && ba.ativa); } catch (ca) { return false; } }
function J() { return { manual: C, passeio: !!(v.fly && v.fly.on), apresentacao: I() }; }
function K() { var ba = v.host; return ba && ba.closest ? (ba.closest(".bim-revit") || ba) : ba; }
function L() { var ba = K(); return !!(ba && ba.isConnected && ba.getClientRects().length); }
function M(ba) { for (var ca = ba; ca; ca = ca.parent) { if (ca.visible === false) return false; if (ca === v.modelRoot) break; } return true; }
function N(ba, ca, da) {
if (!v._partes || !v._partes.total()) return null;
var ea = B.getBoundingClientRect(); if (!ea.width || !ea.height) return null;
if (da) H.set(0, 0); else H.set(((ba - ea.left) / ea.width) * 2 - 1, -((ca - ea.top) / ea.height) * 2 + 1);
G.setFromCamera(H, v.camera);
var fa = G.intersectObjects(v.modelRoot.children, true), ga = v.renderer.clippingPlanes || [];
for (var ha = 0; ha < fa.length; ha++) {
var ia = fa[ha], ja = ia.object;
if (!ja.isMesh || !M(ja)) continue;
var ka = false; for (var la = 0; la < ga.length; la++) if (ga[la].distanceToPoint(ia.point) < -1e-6) { ka = true; break; }
if (ka) continue;
if (!ja.userData || ja.userData.expressID == null) continue;
var ma = ja.userData.parte ? v._partes.de(ja) : null;
if (!ma) return null;
if (v.fly && v.fly.on && ia.distance > c) return null;
return { pt: ma, mesh: ja, dist: ia.distance };
}
return null;
}
function O() { return !!(v.fly && v.fly.on && z.pointerLockElement === B); }
function P(ba) {
D = null; A.desceu++;
if (!v.alive || v._visitante || !L() || ba.button !== 0) { A.motivo = "viva/tela/botao " + [v.alive, v._visitante, L(), ba.button].join(); return; }
if (!i(J(), ba)) { A.motivo = "modo"; return; }
if (v.medir && v.medir.on) { A.motivo = "trena"; return; }
var ca = N(ba.clientX, ba.clientY, O());
A.motivo = ca ? "achou" : "sem alvo (centro=" + O() + ", lock=" + !!z.pointerLockElement + ")";
if (ca) { D = { id: ba.pointerId, x: ba.clientX, y: ba.clientY, pt: ca.pt }; A.anotou++; }
}
function Q(ba) {
var ca = D; D = null; A.subiu++;
if (!ca || ca.id !== ba.pointerId) return;
if (!j(ca.x, ca.y, ba.clientX, ba.clientY)) return;
var da = N(ba.clientX, ba.clientY, O());
if (!da || da.pt !== ca.pt) return;
ba.stopImmediatePropagation(); ba.preventDefault();
var ea = v._partes.abrir(da.pt, null); A.abriu++;
if (v._hint) v._hint((ea ? "Aberta: " : "Fechada: ") + (da.pt.nome || "peça") + " — " + da.pt.rotulo);
}
function R() { D = null; }
function S(ba) {
if (!v.alive || !L() || !i(J(), ba)) return;
if (N(ba.clientX, ba.clientY, O())) { ba.stopImmediatePropagation(); ba.preventDefault(); }
}
function T(ba) {
if (!h(J()) || !v.alive) { if (F) { B.style.cursor = ""; F = false; } return; }
var ca = (y.performance && performance.now) ? performance.now() : Date.now();
if (ca - E < 70 || ba.buttons) return;
E = ca;
var da = N(ba.clientX, ba.clientY, O());
if (da && !F) { B.style.cursor = "pointer"; F = true; }
else if (!da && F) { B.style.cursor = ""; F = false; }
}
function U(ba) {
if (!v.alive || v._visitante || ba.ctrlKey || ba.altKey || ba.metaKey || ba.shiftKey || ba.repeat) return;
if (String(ba.key || "").toLowerCase() !== "o") return;
var ca = ba.target || {}, da = z.activeElement || {};
function ea(fa) { return /^(INPUT|TEXTAREA|SELECT)$/.test(fa.tagName || "") || !!fa.isContentEditable; }
if (ea(ca) || ea(da) || !L() || z.getElementById("modal-bg")) return;
if (!v._partes || !v._partes.total()) return;
ba.preventDefault(); _();
}
var V = null, W = null, X = -1;
function Y() {
var ba = v._partes ? v._partes.versao() : 0;
if (W && X === ba) return W;
W = []; X = ba;
(v._partes ? v._partes.lista() : []).forEach(function (ca) {
if (ca.categoria !== "porta" && ca.categoria !== "janela") return;
var da = new w.Box3();
ca.folhas.forEach(function (ea) { ea.malhas.forEach(function (fa) {
if (!fa.geometry) return; if (!fa.geometry.boundingBox) fa.geometry.computeBoundingBox();
da.union(fa.geometry.boundingBox.clone().applyMatrix4(fa.userData._matFechada || fa.matrix));
}); });
if (da.isEmpty()) return;
W.push({ pt: ca, x0: da.min.x, x1: da.max.x, z0: da.min.z, z1: da.max.z, y0: da.min.y, y1: da.max.y, aberta: false });
});
return W;
}
function Z() {
if (!v.fly || !v.fly.on) { V = null; return; }
A.ticks++;
var ba = v.camera.position;
if (V && Math.abs(ba.x - V.x) + Math.abs(ba.z - V.z) > f) V = null;
if (V) {
var ca = Y(), da = 0;
ca.forEach(function (fa) { fa.aberta = fa.pt.t > 0.5 && fa.pt.alvo > 0; da++; });
A.caixas = da; A.passos++;
if (da) {
var ea = m(V, { x: ba.x, y: ba.y, z: ba.z }, ca, d);
if (ea.barrou) { A.barrou++; ba.x = ea.x; ba.z = ea.z; if (v._hint && !v._freioAviso) { v._freioAviso = 1; v._hint("Porta fechada: clique nela para abrir (Alt+clique, ou o botão Portas) e passe."); setTimeout(function () { v._freioAviso = 0; }, 4000); } }
}
}
V = { x: ba.x, y: ba.y, z: ba.z };
}
v._tickExtra.push(Z);
function _(ba) {
C = ba == null ? !C : !!ba;
if (!h(J()) && F) { B.style.cursor = ""; F = false; }
s();
if (v._hint) v._hint(C ? "Abrir portas ligado: clique numa porta, portão ou gaveta para abrir ou fechar (O desliga)." : "Abrir portas desligado: o clique volta a selecionar.");
return C;
}
function $(ba) {
var ca = v._partes ? v._partes.todas(!!ba) : 0;
if (v._hint) v._hint(ca ? ((ba ? "Abrindo " : "Fechando ") + ca + " parte(s) móvel(is).") : (ba ? "Tudo já está aberto." : "Tudo já está fechado."));
return ca;
}
B.addEventListener("pointerdown", P, true);
B.addEventListener("pointerup", Q, true);
B.addEventListener("pointercancel", R, true);
B.addEventListener("dblclick", S, true);
B.addEventListener("pointermove", T, { passive: true });
y.addEventListener("keydown", U, true);
function aa() {
B.removeEventListener("pointerdown", P, true); B.removeEventListener("pointerup", Q, true);
B.removeEventListener("pointercancel", R, true); B.removeEventListener("dblclick", S, true);
B.removeEventListener("pointermove", T, { passive: true }); y.removeEventListener("keydown", U, true);
var ba = v._tickExtra.indexOf(Z); if (ba >= 0) v._tickExtra.splice(ba, 1);
if (y.__bimAbrirDispor === aa) y.__bimAbrirDispor = null;
if (p && p.S === v) p = null;
o = [];
}
y.__bimAbrirDispor = aa;
p = {
S: v, dispor: aa, alternar: _, todas: $, estado: J, atualizar: s,
gate: function (ba) { return !!(D && D.id === ba.pointerId); },
alvoEm: N, caixas: Y, diag: A, resetFreio: function () { var ba = v.camera.position; V = v.fly && v.fly.on ? { x: ba.x, y: ba.y, z: ba.z } : null; }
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
