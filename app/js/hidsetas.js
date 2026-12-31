/*RA:65db3a1614d4ab304e764577a0071a32:5f30ecda40162920fbc228d07bd88e2c*/
(function (a) {
"use strict";
var b = Math.SQRT1_2;
function c(Q) { return Math.round(Q * 10000) / 10000; }
function d(Q) { var R = Math.sqrt(Q.x * Q.x + Q.y * Q.y + Q.z * Q.z); return R > 1e-9 ? { x: Q.x / R, y: Q.y / R, z: Q.z / R } : null; }
function e(Q, R) { return Q.x * R.x + Q.y * R.y + Q.z * R.z; }
function f(Q, R) { return d({ x: Q.x + R.x, y: Q.y + R.y, z: Q.z + R.z }); }
var g = { x: 0, y: 1, z: 0 }, h = { x: 0, y: -1, z: 0 };
var i = "Voltaria por dentro do próprio tubo.";
var j = "No horizontal, o esgoto e o pluvial só mudam de direção com peça de até 45° (NBR 8160): use a seta de 45° e, no trecho seguinte, outra de 45°.";
var k = "O trecho subiria no sentido do escoamento: o esgoto não sobe.";
var l = "Desenhando para montante, descer faria o esgoto subir no sentido do escoamento.";
function m(Q, R) {
R = R || {};
var S = Q ? d(Q) : null, T = !!S && Math.abs(S.y) > 0.85, U = !!S && !T;
var V = U ? d({ x: S.x, y: 0, z: S.z }) : null, W = [];
function X(aa, ba, ca, da) { if (ca) W.push({ id: aa, nome: ba, dir: { x: c(ca.x), y: c(ca.y), z: c(ca.z) }, grau: da }); }
if (V) {
var Y = { x: -V.z, y: 0, z: V.x }, Z = { x: V.z, y: 0, z: -V.x };
X("cima", "Subir (joelho 90°)", g, 90);
X("baixo", "Descer (joelho 90°)", h, 90);
X("esq", "Virar à esquerda (90°)", Z, 90);
X("dir", "Virar à direita (90°)", Y, 90);
X("esq45", "45° à esquerda", f(V, Z), 45);
X("dir45", "45° à direita", f(V, Y), 45);
X("cima45", "45° subindo", f(V, g), 45);
X("baixo45", "45° descendo", f(V, h), 45);
} else {
var _ = T ? (S.y > 0 ? g : h) : null;
var $ = [["xp", "para +X", { x: 1, y: 0, z: 0 }], ["zp", "para +Z", { x: 0, y: 0, z: 1 }], ["xm", "para −X", { x: -1, y: 0, z: 0 }], ["zm", "para −Z", { x: 0, y: 0, z: -1 }]];
if (!_ || _.y > 0) X("cima", _ ? "Seguir subindo" : "Subir", g, 90);
if (!_ || _.y < 0) X("baixo", _ ? "Seguir descendo" : "Descer", h, 90);
$.forEach(function (aa) { X(aa[0], (_ ? "Joelho 90° " : "Na horizontal ") + aa[1], aa[2], 90); });
if (_) $.forEach(function (aa) { X(aa[0] + "45", "45° " + aa[1], f(_, aa[2]), 45); });
}
W.forEach(function (aa) { aa.motivo = n(S, aa.dir, R); });
return W;
}
function n(Q, R, S) {
S = S || {};
var T = S.sistema === "esgoto" || S.sistema === "pluvial";
if (Q && e(Q, R) < -0.9) return i;
if (S.gravidade) {
if (!S.sobe && R.y > 0.2) return k;
if (S.sobe && R.y < -0.2) return l;
}
if (T && Q && Math.abs(Q.y) < 0.2 && Math.abs(R.y) < 0.2) {
var U = d({ x: Q.x, y: 0, z: Q.z }), V = d({ x: R.x, y: 0, z: R.z });
if (U && V && e(U, V) < 0.5) return j;
}
return "";
}
function o(Q, R, S, T) {
function U(W, X) { return Math.abs(W.x - X.x) + Math.abs(W.y - X.y) + Math.abs(W.z - X.z) <= 0.06; }
if (R && R.perto && R.longe && U(R.perto, Q)) return d({ x: R.perto.x - R.longe.x, y: R.perto.y - R.longe.y, z: R.perto.z - R.longe.z });
var V = [];
(S || []).forEach(function (W) {
if (!W || !W.p1 || !W.p2 || (T && W.sistema !== T)) return;
if (U(W.p2, Q)) V.push({ x: W.p2.x - W.p1.x, y: W.p2.y - W.p1.y, z: W.p2.z - W.p1.z });
else if (U(W.p1, Q)) V.push({ x: W.p1.x - W.p2.x, y: W.p1.y - W.p2.y, z: W.p1.z - W.p2.z });
});
return V.length ? d(V[V.length - 1]) : null;
}
function p(Q, R, S, T, U) {
var V = [];
return R.map(function (W, X) {
var Y = Math.sqrt(W.s.x * W.s.x + W.s.y * W.s.y), Z, _;
if (Y > 4) { Z = W.s.x / Y; _ = W.s.y / Y; } else { var $ = X * Math.PI / 4; Z = Math.cos($); _ = Math.sin($); }
var aa = S, ba, ca, da = 0;
function ea() { return V.some(function (ja) { return Math.abs(ja.x - ba) < T && Math.abs(ja.y - ca) < T; }) || (U || []).some(function (ja) { return r(q(ba, ca, T), ja); }); }
ba = Q.x + Z * aa; ca = Q.y + _ * aa;
while (ea() && da < 10) { da++; aa += T * 0.7; ba = Q.x + Z * aa; ca = Q.y + _ * aa; if (da >= 3) { var fa = (da - 2) * 0.5 * (da % 2 ? 1 : -1), ga = Math.cos(fa), ha = Math.sin(fa); ba = Q.x + (Z * ga - _ * ha) * aa; ca = Q.y + (Z * ha + _ * ga) * aa; } }
var ia = { x: Math.round(ba), y: Math.round(ca), ang: Math.round(Math.atan2(_, Z) * 180 / Math.PI) };
V.push(ia);
return ia;
});
}
function q(Q, R, S) { return { x0: Q - S / 2, y0: R - S / 2, x1: Q + S / 2, y1: R + S / 2 }; }
function r(Q, R) { return Q.x0 < R.x1 && Q.x1 > R.x0 && Q.y0 < R.y1 && Q.y1 > R.y0; }
function s(Q, R, S, T, U) {
var V = { dx: 0, dy: 0 };
if (!R || !R.length || !R.some(function ($) { return r(Q, $); })) return V;
var W = R.reduce(function ($, aa) { return { x0: Math.min($.x0, aa.x0), y0: Math.min($.y0, aa.y0), x1: Math.max($.x1, aa.x1), y1: Math.max($.y1, aa.y1) }; }, R[0]);
var X = [{ dx: W.x1 + 6 - Q.x0, dy: 0 }, { dx: W.x0 - 6 - Q.x1, dy: 0 }, { dx: 0, dy: W.y1 + 6 - Q.y0 }, { dx: 0, dy: W.y0 - 6 - Q.y1 }];
var Y = function ($) {
var aa = { x0: Q.x0 + $.dx, y0: Q.y0 + $.dy, x1: Q.x1 + $.dx, y1: Q.y1 + $.dy };
return aa.x0 >= 0 && aa.y0 >= 0 && aa.x1 <= T && aa.y1 <= U && !(S || []).some(function (ba) { return r(aa, ba); });
};
var Z = X.filter(Y);
(Z.length ? Z : X).sort(function ($, aa) { return Math.abs($.dx) + Math.abs($.dy) - Math.abs(aa.dx) - Math.abs(aa.dy); });
var _ = (Z.length ? Z : X)[0];
return { dx: Math.round(_.dx), dy: Math.round(_.dy) };
}
var t = { el: null, sig: "", raf: null, rel: null, alvos: [], mouse: null, engole: null, tip: null };
var u = 62, v = 24;
var w = ['[data-edd="txt"]', '[data-sm="dist"]', '[data-sm="rot"]', "svg.hid-parede text.hp-cota", 'svg[data-bim="trava-guia"] text'];
var x = "svg.hid-parede text:not(.hp-cota), svg.hid-guias text";
function y(Q) { if (!Q) return null; var R = Q.getBoundingClientRect(); return R.width > 0 && R.height > 0 ? { x0: R.left, y0: R.top, x1: R.right, y1: R.bottom } : null; }
function z() {
var Q = [];
w.forEach(function (R) { [].slice.call(document.querySelectorAll(R)).forEach(function (S) { if (R === w[0]) S = S.parentNode; if (S) Q.push(S); }); });
return Q;
}
function A(Q, R, S) {
var T = typeof Q.ownerSVGElement !== "undefined" && Q.ownerSVGElement;
if (!R && !S) { if (Q.getAttribute("data-desviada")) { if (T) Q.removeAttribute("transform"); else Q.style.margin = ""; Q.removeAttribute("data-desviada"); } return; }
if (T) Q.setAttribute("transform", "translate(" + R + "," + S + ")"); else { Q.style.marginLeft = R + "px"; Q.style.marginTop = S + "px"; }
Q.setAttribute("data-desviada", "1");
}
function B() {
var Q = [];
z().forEach(function (R) {
A(R, 0, 0);
var S = y(R); if (!S) return;
var T = s(S, t.alvos, Q, a.innerWidth || 1e4, a.innerHeight || 1e4);
A(R, T.dx, T.dy);
Q.push({ x0: S.x0 + T.dx, y0: S.y0 + T.dy, x1: S.x1 + T.dx, y1: S.y1 + T.dy });
});
}
function C() { return a.BimInstUI || null; }
function D() { return a.BIM || null; }
function E(Q) { try { var R = C() && C()._ctx(); if (R && R.hint) R.hint(Q); } catch (S) {} try { if (a.BimShell && a.BimShell.status) a.BimShell.status(Q); } catch (S) {} }
function F() {
var Q = C(); if (!Q || !Q.cfg || Q.cfg.ferramenta !== "tubo" || !Q._ctx || !Q.travaContexto) return null;
var R = Q._ctx(); if (!R || !R.edit || R.edit.sub !== "inst" || !R.edit.p1 || Q.travaContexto() !== "3d" || Q._ligacao) return null;
var S = R.edit.p1; return { u: Q, x: R, p1: { x: S.x, y: S.y, z: S.z } };
}
function G() { if (t.el) t.el.style.display = "none"; t.sig = ""; t.alvos = []; H(null); if (a.document && a.document.querySelectorAll) B(); }
function H(Q) {
if (!Q) { if (t.tip) t.tip.style.display = "none"; return; }
if (!t.tip) { t.tip = document.createElement("div"); t.tip.setAttribute("data-bim", "hid-seta-dica"); t.tip.setAttribute("role", "tooltip"); t.tip.style.cssText = "position:fixed;z-index:62;max-width:280px;pointer-events:none;background:#fff;color:#1a2b3c;border:1px solid #7b8a99;border-radius:8px;padding:4px 8px;font:600 12px/1.35 system-ui,sans-serif;box-shadow:0 3px 10px rgba(0,0,0,.2)"; document.body.appendChild(t.tip); }
var R = Q.s.nome + (Q.s.motivo ? " — " + Q.s.motivo : "");
if (t.tip.textContent !== R) t.tip.textContent = R;
t.tip.style.display = "";
var S = t.tip.offsetWidth, T = t.tip.offsetHeight;
t.tip.style.left = Math.max(4, Math.min((a.innerWidth || 1e4) - S - 4, (Q.x0 + Q.x1) / 2 - S / 2)) + "px";
t.tip.style.top = (Q.y0 - T - 6 > 4 ? Q.y0 - T - 6 : Q.y1 + 6) + "px";
}
function I(Q) {
if (!t.alvos.length || !Q || !Q.target || Q.target.tagName !== "CANVAS") return null;
for (var R = 0; R < t.alvos.length; R++) { var S = t.alvos[R]; if (Q.clientX >= S.x0 && Q.clientX <= S.x1 && Q.clientY >= S.y0 && Q.clientY <= S.y1) return S; }
return null;
}
function J() {
var Q = a.document; if (!Q || !Q.addEventListener) return;
var R = function (S) { S.preventDefault(); S.stopImmediatePropagation(); };
Q.addEventListener("pointerdown", function (S) { t.engole = null; var T = S.button ? null : I(S); if (T) { t.engole = T; R(S); } }, true);
Q.addEventListener("pointerup", function (S) { if (t.engole && !t.engole.feito) { R(S); t.engole.feito = true; var T = I(S); if (T && T.s.id === t.engole.s.id) L(t.engole.s); } }, true);
["mousedown", "mouseup", "click", "dblclick"].forEach(function (S) { Q.addEventListener(S, function (T) { if (t.engole && T.target && T.target.tagName === "CANVAS") R(T); }, true); });
Q.addEventListener("pointermove", function (S) { t.mouse = { x: S.clientX, y: S.clientY }; if (t.alvos.length || t.tip) H(I(S)); }, true);
}
function K() { if (t.raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(t.raf); t.raf = null; G(); }
function L(Q) {
var R = F(); if (!R) return false;
if (Q.motivo) { E("Seta " + Q.nome.toLowerCase() + ": " + Q.motivo); return false; }
var S = R.u._trava === "s" && R.u._setaId === Q.id;
if (S) { R.u.soltarTrava(); E("Direção solta: o traço volta a seguir o mouse."); t.sig = ""; return true; }
R.u._trava = "s"; R.u._setaId = Q.id; R.u._setaDir = Q.dir; R.u._setaP1 = R.p1;
var T = D(); if (T && T.previaTravada) T.previaTravada(Q.dir);
E("Direção travada: " + Q.nome + ". Mova o mouse e clique no comprimento, ou digite a medida e tecle Enter. A mesma seta solta.");
t.sig = "";
return true;
}
var M = '<svg viewBox="-10 -10 20 20" width="18" height="18" aria-hidden="true"><path d="M-7 0H5M0 -5L6 0L0 5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"></path></svg>';
function N() {
var Q = F(), R = D(); if (!Q || !R || !R.telaDe) { K(); return false; }
var S = R.telaDe(Q.p1.x, Q.p1.y, Q.p1.z); if (!S || S.atras) { G(); return true; }
var T = Q.u.travaAtiva ? Q.u.travaAtiva() : Q.u._trava;
if (T && T !== "s") { G(); return true; }
if (T === "s" && t.mouse && Math.sqrt(Math.pow(t.mouse.x - S.x, 2) + Math.pow(t.mouse.y - S.y, 2)) > v) { G(); return true; }
var U = a.BimInst, V = U && U.SISTEMAS ? U.SISTEMAS[Q.u.cfg.sistema] : null;
var W = o(Q.p1, Q.u._contDe, ((Q.x.edit.estado || {}).instalacoes || {}).trechos, Q.u.cfg.sistema);
var X = m(W, { sistema: Q.u.cfg.sistema, gravidade: !!(V && V.gravidade), sobe: !!Q.u._sobe });
var Y = X.map(function (ba) { var ca = R.telaDe(Q.p1.x + ba.dir.x * 0.3, Q.p1.y + ba.dir.y * 0.3, Q.p1.z + ba.dir.z * 0.3); return { s: ca && !ca.atras ? { x: ca.x - S.x, y: ca.y - S.y } : { x: 0, y: 0 } }; });
var Z = [].slice.call(document.querySelectorAll(x)).map(y).filter(function (ba) { return !!ba; });
var _ = p(S, Y, u, 30, Z), $ = T === "s" ? Q.u._setaId : "";
var aa = JSON.stringify([_, X.map(function (ba) { return [ba.id, !!ba.motivo]; }), $]);
if (!t.el) {
t.el = document.createElement("div"); t.el.setAttribute("data-bim", "hid-setas");
t.el.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;z-index:61";
document.body.appendChild(t.el);
}
t.el.style.display = "";
t.alvos = X.map(function (ba, ca) { var da = q(_[ca].x, _[ca].y, ba.grau === 45 ? 24 : 28); da.s = ba; return da; });
B();
if (aa === t.sig) return true; t.sig = aa;
while (t.el.firstChild) t.el.removeChild(t.el.firstChild);
X.forEach(function (ba, ca) {
var da = document.createElement("button"), ea = _[ca], fa = $ === ba.id, ga = ba.grau === 45, ha = ga ? 24 : 28;
da.type = "button"; da.setAttribute("data-seta", ba.id); da.setAttribute("aria-label", ba.nome + (ba.motivo ? " (não disponível: " + ba.motivo + ")" : ""));
da.title = ba.nome + (ba.motivo ? " — " + ba.motivo : "");
if (ba.motivo) da.setAttribute("aria-disabled", "true");
da.innerHTML = M; da.firstChild.style.transform = "rotate(" + ea.ang + "deg)"; if (ga) { da.firstChild.setAttribute("width", "14"); da.firstChild.setAttribute("height", "14"); }
da.style.cssText = "position:fixed;left:" + (ea.x - ha / 2) + "px;top:" + (ea.y - ha / 2) + "px;width:" + ha + "px;height:" + ha + "px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;pointer-events:none;" +
"border:1px " + (ga ? "dashed" : "solid") + " " + (fa ? "#0b5cad" : "#7b8a99") + ";background:" + (fa ? "#0b5cad" : "rgba(255,255,255,.86)") + ";color:" + (fa ? "#fff" : "#21445f") + ";box-shadow:0 1px 3px rgba(0,0,0,.18)" + (ba.motivo ? ";opacity:.38" : "");
da.addEventListener("click", function (ia) { ia.preventDefault(); ia.stopPropagation(); L(ba); });
t.el.appendChild(da);
});
return true;
}
function O() {
if (t.raf || !F()) return;
var Q = function () { t.raf = null; if (N()) t.raf = requestAnimationFrame(Q); };
t.raf = requestAnimationFrame(Q);
}
var P = { direcoes: m, motivo: n, chegada: o, arrumar: p, desviar: s, escolher: L, pintar: N, MOTIVOS: { volta: i, esgoto90: j, sobe: k, montante: l } };
a.HidSetas = P;
J();
if (a.document && typeof a.setInterval === "function" && typeof a.requestAnimationFrame === "function") t.rel = a.setInterval(function () { try { O(); } catch (Q) {} }, 200);
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
