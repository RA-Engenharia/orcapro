/*RA:2c0a51107e5ebc3fa90f682f7a0bd481:fab8ef8957238d5bcb3b2176bd6e6129*/
(function (a) {
"use strict";
function b(P) { return Array.isArray(P) ? P : []; }
function c(P, Q) { var R = Number(P); return isFinite(R) ? R : Q; }
function d(P) { return Math.round(P * 10000) / 10000; }
function e(P) { return (Math.round(c(P, 0) * 100) / 100).toFixed(2).replace(".", ","); }
var f = "Modelar na parede";
function g(P, Q) { return Math.max(c(Q, 0.05), c(P, 0) / 2000 + 0.01); }
function h(P) { var Q = Math.cos(c(P.rotY, 0)), R = Math.sin(c(P.rotY, 0)); return { u: [Q, 0, -R], n: [R, 0, Q] }; }
function i(P, Q, R, S, T) {
if (!P || P.tipo !== "parede" || !(c(P.comprimento, 0) > 0)) return null;
var U = h(P), V = c(P.cx, 0), W = c(P.cz, 0), X = c(P.espessura, 0.15), Y = c(P.altura, 2.8);
var Z = Q ? (Q.x - V) * U.n[0] + (Q.z - W) * U.n[2] : 0;
if (!(Math.abs(Z) > X * 0.25) && R) Z = (R.x - V) * U.n[0] + (R.z - W) * U.n[2];
var _ = Z < 0 ? -1 : 1, $ = g(S, T), aa = X / 2 - $, ba = c(P.cy, Y / 2) - Y / 2;
var ca = [d(V + U.n[0] * _ * aa), d(ba), d(W + U.n[2] * _ * aa)];
return { tipo: "parede", id: String(P.id), o: ca, u: U.u, v: [0, 1, 0], n: [U.n[0] * _, 0, U.n[2] * _], lado: _, prof: $, esp: X,
L: c(P.comprimento, 0), H: Y, yb: ba, cabe: $ + c(S, 0) / 2000 <= X + 1e-9 };
}
function j(P, Q, R, S) {
if (!P || !P.n || !(P.s1 > P.s0)) return null;
var T = [c(P.n[0], 0), 0, c(P.n[2], 0)], U = [T[2], 0, -T[0]], V = (P.s0 + P.s1) / 2, W = g(R, S);
var X = isFinite(Q) && Q <= P.p.y + 0.01 ? Q : P.y0;
return { tipo: "parede", id: String(P.uid), ref: true, o: [d(P.p.x + U[0] * V - T[0] * W), d(X), d(P.p.z + U[2] * V - T[2] * W)], u: U, v: [0, 1, 0], n: T,
lado: 1, prof: W, esp: null, L: d(P.s1 - P.s0), H: d(P.y1 - X), yb: d(X), cabe: true };
}
function k(P, Q) {
var R = [];
b(P).forEach(function (S) {
if (S.uid === Q.id) return;
var T = (S.min[0] + S.max[0]) / 2, U = (S.min[2] + S.max[2]) / 2, V = (T - Q.o[0]) * Q.n[0] + (U - Q.o[2]) * Q.n[2];
if (/^IFC(SLAB|ROOF|COVERING)/.test(S.tipo) && S.min[1] > Q.yb + 1) R.push(S.uid);
else if (/^IFC(WALL|DOOR|WINDOW|CURTAINWALL|COLUMN|MEMBER|PLATE|COVERING)/.test(S.tipo) && V > 0.3) R.push(S.uid);
});
return R;
}
var l = "Modelar na parede: isso não é a face de uma parede. Clique numa face EM PÉ de parede (ou pilar) — não no piso, no teto, no topo, num tubo ou numa louça.";
function m(P, Q) { return { tipo: "piso", o: [0, d(P), 0], u: [1, 0, 0], v: [0, 0, -1], n: [0, 1, 0], yb: c(Q, P) }; }
function n(P, Q) {
var R = P.n[0] * Q.d.x + P.n[1] * Q.d.y + P.n[2] * Q.d.z; if (Math.abs(R) < 1e-6) return null;
var S = (P.n[0] * (P.o[0] - Q.o.x) + P.n[1] * (P.o[1] - Q.o.y) + P.n[2] * (P.o[2] - Q.o.z)) / R; if (S < 0) return null;
return { x: d(Q.o.x + Q.d.x * S), y: d(Q.o.y + Q.d.y * S), z: d(Q.o.z + Q.d.z * S) };
}
function o(P, Q) {
var R = (Q.x - P.o[0]) * P.u[0] + (Q.z - P.o[2]) * P.u[2], S = R + P.L / 2;
return { s: R, altura: Q.y - P.yb, canto: Math.min(S, P.L - S), fora: S < -0.02 || S > P.L + 0.02 };
}
function p(P, Q, R) {
var S = null, T = {}; b(R).forEach(function (U) { T[U] = 1; });
b(P && P.caixas).forEach(function (U) {
if (U.tipo !== "parede" || T[String(U.id)] || !(c(U.comprimento, 0) > 0)) return;
var V = h(U), W = c(U.altura, 2.8), X = c(U.cy, W / 2), Y = Q.o.x - c(U.cx, 0), Z = Q.o.y - X, _ = Q.o.z - c(U.cz, 0);
var $ = [Y * V.u[0] + _ * V.u[2], Z, Y * V.n[0] + _ * V.n[2]], aa = [Q.d.x * V.u[0] + Q.d.z * V.u[2], Q.d.y, Q.d.x * V.n[0] + Q.d.z * V.n[2]];
var ba = [c(U.comprimento, 0) / 2, W / 2, c(U.espessura, 0.15) / 2], ca = 0, da = Infinity, ea;
for (ea = 0; ea < 3; ea++) {
if (Math.abs(aa[ea]) < 1e-9) { if (Math.abs($[ea]) > ba[ea]) return; continue; }
var fa = (-ba[ea] - $[ea]) / aa[ea], ga = (ba[ea] - $[ea]) / aa[ea]; ca = Math.max(ca, Math.min(fa, ga)); da = Math.min(da, Math.max(fa, ga));
}
if (ca > da) return;
if (!S || ca < S.t) S = { c: U, t: ca, p: { x: d(Q.o.x + Q.d.x * ca), y: d(Q.o.y + Q.d.y * ca), z: d(Q.o.z + Q.d.z * ca) } };
});
return S;
}
function q(P, Q) {
var R = P.u[0] * Q.u[2] - P.u[2] * Q.u[0]; if (Math.abs(R) < 0.05) return null;
var S = ((Q.o[0] - P.o[0]) * Q.u[2] - (Q.o[2] - P.o[2]) * Q.u[0]) / R;
return { x: d(P.o[0] + P.u[0] * S), z: d(P.o[2] + P.u[2] * S) };
}
function r(P, Q) {
var R = Q ? 0 : 35 * Math.PI / 180, S = Q ? 0 : 28 * Math.PI / 180, T = Math.max(P.L, P.H * 1.6) * 1.15 + 0.8;
var U = Math.cos(R), V = Math.sin(R), W = P.n[0] * U + P.u[0] * V, X = P.n[2] * U + P.u[2] * V, Y = Math.cos(S);
var Z = [d(P.o[0]), d(P.yb + P.H * 0.45), d(P.o[2])];
return { pos: [d(Z[0] + W * Y * T), d(Z[1] + Math.sin(S) * T), d(Z[2] + X * Y * T)], alvo: Z, up: [0, 1, 0], fov: 40 };
}
function s(P, Q) {
var R = [], S = {};
b(P && P.caixas).forEach(function (T) {
if (String(T.id) === Q.id) return;
if (T.tipo === "parede") { var U = (c(T.cx, 0) - Q.o[0]) * Q.n[0] + (c(T.cz, 0) - Q.o[2]) * Q.n[2]; if (U > 0.3) { R.push(String(T.id)); S[T.id] = 1; } }
else if (/^(laje|cobertura|telhado|forro)/.test(String(T.tipo)) && c(T.cy, 0) > Q.yb + 1) R.push(String(T.id));
});
b(P && P.familias).forEach(function (T) { var U = T.paredeId != null ? T.paredeId : T.host; if (U != null && S[U]) R.push(String(T.id)); });
return R;
}
var t = 0.35;
function u(P, Q, R) {
var S = false, T, U;
for (T = 0, U = P.length - 1; T < P.length; U = T++) {
var V = P[T], W = P[U], X = W.x - V.x, Y = W.z - V.z, Z = X * X + Y * Y, _ = Z > 0 ? Math.max(0, Math.min(1, ((Q - V.x) * X + (R - V.z) * Y) / Z)) : 0;
var $ = V.x + X * _ - Q, aa = V.z + Y * _ - R;
if ($ * $ + aa * aa <= t * t) return true;
if ((V.z > R) !== (W.z > R) && Q < (W.x - V.x) * (R - V.z) / (W.z - V.z) + V.x) S = !S;
}
return S;
}
function v(P, Q, R) {
R = R || {};
var S = { fora: [], quase: [], louca: [] }, T = R.amb && R.amb.calc ? b(R.amb.calc.contorno) : [], U = T.length >= 3, V = {};
b(R.fora).forEach(function (ba) { V[String(ba)] = 1; });
var W = Q.yb - 0.5, X = Q.yb + Math.max(Q.H, 2.4) + 0.3;
var Y = function (ba) { return !isFinite(ba) || (ba >= W && ba <= X); };
var Z = function (ba, ca) { if (!V[ca]) ba.push(ca); };
var _ = function (ba) { if (U || !V[ba]) S.quase.push(ba); };
b(P && P.caixas).forEach(function (ba) {
var ca = String(ba.id); if (ca === Q.id) return;
if (ba.tipo === "parede") {
if (U) {
var da = h(ba), ea = c(ba.comprimento, 0), fa = Math.max(1, Math.ceil(ea / 0.25)), ga, ha = 0;
for (ga = 0; ga <= fa; ga++) { var ia = -ea / 2 + ea * ga / fa; if (u(T, c(ba.cx, 0) + da.u[0] * ia, c(ba.cz, 0) + da.u[2] * ia)) ha++; }
if (!Y(c(ba.cy, 1.4)) || (ha / (fa + 1) < 0.4 && ha * ea / fa < 1)) { Z(S.fora, ca); return; }
}
_(ca);
} else if (U && (!u(T, c(ba.cx, 0), c(ba.cz, 0)) || !Y(c(ba.cy, 1)))) Z(S.fora, ca);
});
b(P && P.familias).forEach(function (ba) {
var ca = String(ba.id), da = !U || (u(T, c(ba.x, 0), c(ba.z, 0)) && Y(c(ba.y, Q.yb)));
if (!da) Z(S.fora, ca);
else if (R.ehLouca && R.ehLouca(ba)) Z(S.louca, ca);
});
if (U) {
var $ = (P && P.instalacoes) || {};
var aa = function (ba) { return ba && u(T, ba.x, ba.z) && Y(ba.y); };
b($.trechos).forEach(function (ba) { if (!aa(ba.p1) && !aa(ba.p2)) Z(S.fora, String(ba.id)); });
b($.pecas).forEach(function (ba) { if (!u(T, c(ba.x, 0), c(ba.z, 0)) || !Y(c(ba.y, Q.yb))) Z(S.fora, String(ba.id)); });
}
b(R.elems).forEach(function (ba) {
if (ba.uid === Q.id) return;
var ca = (ba.min[0] + ba.max[0]) / 2, da = (ba.min[2] + ba.max[2]) / 2, ea = /^IFC(WALL|CURTAINWALL)/.test(ba.tipo);
if (U) {
var fa = Math.min.apply(null, T.map(function (ka) { return ka.x; })) - t, ga = Math.max.apply(null, T.map(function (ka) { return ka.x; })) + t;
var ha = Math.min.apply(null, T.map(function (ka) { return ka.z; })) - t, ia = Math.max.apply(null, T.map(function (ka) { return ka.z; })) + t;
var ja = ea ? (ba.max[0] < fa || ba.min[0] > ga || ba.max[2] < ha || ba.min[2] > ia) : !u(T, ca, da);
if (ja || ba.min[1] > X || ba.max[1] < W) { Z(S.fora, ba.uid); return; }
}
if (ea) _(ba.uid);
else if (/^IFCSANITARY/.test(ba.tipo)) Z(S.louca, ba.uid);
});
return S;
}
function w(P) {
var Q = String(P || "").toLowerCase().split(/\s+/); if (!Q[0]) return "";
if (/^(caixa|ponto|máquina|aquecedor)$/.test(Q[0]) && Q[1]) return Q.slice(0, Q[1] === "de" && Q[2] ? 3 : 2).join(" ");
return Q[0];
}
function x(P, Q) {
var R = b(P).slice().sort(function (T, U) { return T.h - U.h; }), S = [];
R.forEach(function (T) {
var U = S[S.length - 1];
if (U && Math.abs(T.y - U.ult) < Q) { U.hs.push(T.h); U.ult = T.y; }
else S.push(U = { x: T.x, y0: T.y, ult: T.y, hs: [T.h], nomes: [] });
b(T.nomes).forEach(function (V) { if (V && U.nomes.indexOf(V) < 0) U.nomes.push(V); });
});
return S.map(function (T) {
return { x: T.x, y: (T.y0 + T.ult) / 2, txt: (T.nomes.length ? T.nomes.join(", ") : "ponto") + " " + T.hs.map(e).join(" / ") };
});
}
function y(P, Q) {
if (!Q) return P;
return P.filter(function (R) {
var S = String(R[2]).length * 6.4, T = R[3] === "end" ? R[0] - S : R[0];
return T + S < Q.left - 2 || T > Q.right + 2 || R[1] + 3 < Q.top - 2 || R[1] - 10 > Q.bottom + 2;
});
}
function z(P) {
var Q = null; try { Q = a.FamiliaUI && a.FamiliaUI.biblioteca ? a.FamiliaUI.biblioteca() : null; } catch (T) {}
var R = {}, S = {}; b(Q).forEach(function (T) { if (T && T.id) R[T.id] = T.nome; });
b(P && P.familias).forEach(function (T) { if (R[T.famId]) S[T.id] = w(R[T.famId]); });
return S;
}
var A = null;
function B() { return a.BIM || null; }
function C() { return a.BimInstUI || null; }
function D(P) { try { var Q = C() && C()._ctx(); if (Q && Q.hint) Q.hint(P); } catch (R) {} try { if (a.BimShell && a.BimShell.status) a.BimShell.status(P); } catch (R) {} }
function E(P) { try { if (a.UI && a.UI.toast) a.UI.toast(P, "aviso"); } catch (Q) {} }
function F() { try { return C() && C()._ctx(); } catch (P) { return null; } }
function G() { var P = F(); return (P && P.edit && P.edit.estado) || (B() && B().editarEstado && B().editarEstado().estado) || { caixas: [], familias: [] }; }
function H() { var P = F(); return P && P.edit && P.edit.p1 ? P.edit.p1 : null; }
function I(P) {
if (!A || !A.pl || A.pl.tipo !== "parede" || !B()) return;
var Q = G(), R = B().elementosRef ? B().elementosRef() : [], S = a.HidKit, T = null;
try { if (S && S._int && S._int.ambienteDe) T = S._int.ambienteDe(Q, { x: A.pl.o[0] + A.pl.n[0] * 0.3, y: A.pl.yb + 0.5, z: A.pl.o[2] + A.pl.n[2] * 0.3 }); } catch (X) { T = null; }
var U = s(Q, A.pl).concat(k(R, A.pl));
var V = v(Q, A.pl, { amb: T, elems: R, fora: U, ehLouca: function (X) { try { return !!(S && S.tipoDaFamilia(X.famId, X.tipoId)); } catch (Y) { return false; } } });
var W = {}; V.quase.forEach(function (X) { W[X] = 1; });
A.ignora = U.concat(V.fora);
A.fora = U.filter(function (X) { return !W[String(X)]; }).concat(V.fora); A.iso = { comodo: T ? (T.nome || String(T.id)) : null, fora: V.fora, quase: V.quase, louca: V.louca };
B().paredeVista(A.fora, A.pl.id, { quase: V.quase, contorno: V.louca });
A.versao = B().versaoCena ? B().versaoCena() : 0;
if (!P) B().irCamera(r(A.pl, A.frente));
}
function J(P, Q, R) {
var S = p(G(), Q, R), T = B() && B().faceNoRaio && P && isFinite(P.clientX) ? B().faceNoRaio(P.clientX, P.clientY) : null;
if (T && T.uid != null && R && R.indexOf(T.uid) >= 0) T = null;
if (T && !T.recusa && (!S || T.t < S.t - 0.02)) return { id: T.uid, p: T.p, t: T.t, f: T };
if (S) return { id: String(S.c.id), p: S.p, t: S.t, c: S.c };
return T ? { recusa: true, t: T.t } : null;
}
function K(P, Q) {
var R = C().cfg;
if (P.c) return i(P.c, P.p, Q, R && R.dn, C().EMBUTIR);
return j(P.f, B().pisoSob ? B().pisoSob(P.p.y, P.f.y0) : P.f.y0, R && R.dn, C().EMBUTIR);
}
function L() { var P = B().cameraAtual(); return P && P.pos ? { x: P.pos[0], y: P.pos[1], z: P.pos[2] } : null; }
function M(P, Q) {
var R = F(), S = K(P, L()); if (!S) return false;
A.pl = S; A.parede = S; I(Q);
D(f + ": parede " + (S.ref ? "do modelo aberto " : "") + "escolhida (" + e(S.L) + " m, eixo a " + e(S.prof * 100) + " cm da face" + (S.ref ? "; espessura não conhecida" : "") + "). " + (R && R.edit && R.edit.p1 ? "Siga o traço." : "Clique o 1º ponto.") +
" Clique na parede vizinha para passar o canto · P = piso/teto · F = de frente/isométrico · Esc sai." + (A.iso && A.iso.comodo ? " Mostrando só o cômodo " + A.iso.comodo + "." : " Defina o ambiente (Arquitetura › Ambiente) para isolar o cômodo.") + (S.cabe ? "" : " ATENÇÃO: este diâmetro não cabe embutido nesta parede."));
if (!S.cabe) E("O diâmetro escolhido não cabe embutido nesta parede de " + e(S.esp * 100) + " cm.");
return true;
}
function N(P, Q, R) {
if (!A || !A.pl) return null;
var S = C(), T = H(), U = null;
try { var V = a.HidSelecaoUI; U = V && V.encaixeDoClique && S.cfg ? V.encaixeDoClique(S.cfg.sistema) : null; } catch (aa) { U = null; }
if (U && U.P && Math.abs((U.P.x - A.pl.o[0]) * A.pl.n[0] + (U.P.y - A.pl.o[1]) * A.pl.n[1] + (U.P.z - A.pl.o[2]) * A.pl.n[2]) <= 0.25) return { p: { x: U.P.x, y: U.P.y, z: U.P.z }, alvo: true };
var W = n(A.pl, Q); if (!W) return null;
if (T) {
var X = S.travaCorte ? S.travaCorte() : null, Y;
if (A.pl.tipo === "piso") Y = { tipo: "horizontal", p: S.travar ? (function () { var aa = P && P.altKey ? W : S.travar(T, W, !!(P && P.shiftKey)); return { x: aa.x, y: T.y, z: aa.z }; })() : { x: W.x, y: T.y, z: W.z } };
else Y = S.pontoCorte(T, W, !!(P && P.altKey), X);
Y = S.alinharCorte(T, Y, P, { desenhar: !!R });
return { p: Y.p, alvo: false };
}
var Z = a.HidGuias;
if (Z && A.pl.tipo === "parede" && !Z.suspenso(P)) {
var _ = S._refsGuias(F()), $ = _ ? Z.cota(W.y, _, S.tolGuia(W, W.y)) : null;
if ($) { W.y = d($.y); if (R) Z.desenhar([{ a: $.anc, b: { x: W.x, y: $.y, z: W.z }, tipo: "cota", rotulo: $.rotulo }], $.y, function () { return !!A; }); }
else if (R) Z.limpar();
}
return { p: W, alvo: false };
}
var O = {
planoFace: j, isolar: v, escondidasRef: k, NAO_E_PAREDE: l,
nomeCurto: w, juntarRotulos: x, foraDaCaixa: y, profundidade: g, plano: i, deitado: m, noRaio: n, naFace: o, canto: q, camera: r, escondidas: s, paredeNoRaio: p,
ativo: function () { return !!A; },
plano3d: function () { return A && A.pl; },
isolado: function () { return (A && A.iso) || null; },
ligar: function () {
var P = B(), Q = a.BimShell; if (!P || !P.paredeVista || !C()) return false;
if (A) { O.sair(); return true; }
if (!b(G().caixas).some(function (T) { return T.tipo === "parede"; }) && !(P.temModeloAberto && P.temModeloAberto())) { E("Não há parede no modelo. Lance as paredes em Arquitetura › Parede ou abra um modelo IFC."); return false; }
try { if (a.Gestao && a.Gestao._bimVxAtivar) a.Gestao._bimVxAtivar("3d"); } catch (T) {}
try { Q.executar("tubo"); } catch (T) {}
var R = P.cameraAtual ? P.cameraAtual() : null;
A = { pl: null, parede: null, frente: false, camAntes: R, ultima: null, el: null, raf: null, sig: "", xy: null };
setTimeout(function () { if (A && !A.pl) D(f + ": clique na face da parede onde o tubo vai passar. Esc sai."); }, 400);
if (typeof requestAnimationFrame === "function") { var S = function () { if (!A) return; O._quadro(); A.raf = requestAnimationFrame(S); }; A.raf = requestAnimationFrame(S); }
return true;
},
sair: function () {
if (!A) return false;
var P = A; A = null;
if (P.raf && typeof cancelAnimationFrame === "function") cancelAnimationFrame(P.raf);
if (P.el && P.el.parentNode) P.el.parentNode.removeChild(P.el);
if (a.HidGuias) a.HidGuias.limpar();
try { B().paredeVista(null); if (P.camAntes) B().irCamera(P.camAntes); } catch (Q) {}
D("Saiu de Modelar na parede: a vista voltou como estava.");
return true;
},
clique: function (P, Q) {
if (!A) return null;
var R = J(P, Q, A.pl ? A.ignora : null), S = R && !R.recusa;
if (!A.pl) { if (!S || !M(R, false)) { D(l); E(l); } return false; }
var T = n(A.pl, Q), U = T ? Math.sqrt(Math.pow(T.x - Q.o.x, 2) + Math.pow(T.y - Q.o.y, 2) + Math.pow(T.z - Q.o.z, 2)) : Infinity;
if (S && A.pl.tipo === "parede" && R.id !== A.pl.id && (!T || R.t < U - 0.02 || o(A.pl, T).fora)) {
var V = K(R, L()), W = V ? q(A.pl, V) : null, X = H();
var Y = W && X ? Math.abs(o(A.pl, { x: W.x, y: X.y, z: W.z }).canto) < 0.6 : false;
if (V && (!X || Y)) {
M(R, !!X);
if (X && W && Math.sqrt(Math.pow(W.x - X.x, 2) + Math.pow(W.z - X.z, 2)) > 0.05) { D(f + ": canto — o trecho foi até ele e o traço segue na outra parede."); return { p: { x: W.x, y: X.y, z: W.z }, alvo: false, canto: true }; }
return false;
}
}
var Z = N(P, Q, false); if (!Z) { D(f + ": a vista está de lado para a parede. Gire um pouco (F volta à frente)."); return false; }
return Z;
},
mover: function (P, Q) {
if (!A || !A.pl) return null;
A.xy = { x: P.clientX, y: P.clientY };
var R = N(P, Q, true); if (!R) return null;
A.ultima = { p: R.p, p1: H() };
return R.p;
},
direcao: function () {
var P = H(), Q = A && A.ultima; if (!P || !Q) return null;
var R = Q.p.x - P.x, S = Q.p.y - P.y, T = Q.p.z - P.z, U = Math.sqrt(R * R + S * S + T * T);
return U > 1e-4 ? { x: R / U, y: S / U, z: T / U } : null;
},
piso: function () {
if (!A || !A.pl) return false;
if (A.pl.tipo === "piso") { A.pl = A.parede; D(f + ": de volta à parede."); return true; }
var P = H(); if (!P) { D(f + ": clique um ponto antes de seguir pelo piso ou pelo teto."); return false; }
A.pl = m(P.y, A.parede.yb);
D(f + ": deitado a " + e(P.y - A.parede.yb) + " m do pé da parede (90° e 45°). P volta à parede.");
return true;
},
frente: function () { if (!A || !A.parede) return false; A.frente = !A.frente; B().irCamera(r(A.parede, A.frente)); return true; },
_quadro: function () {
if (!A || typeof document === "undefined") return;
var P = F();
if (!P || !P.edit || P.edit.sub !== "inst") { if (A.pl) O.sair(); return; }
if (A.pl && A.pl.tipo === "parede" && B().versaoCena && B().versaoCena() !== A.versao) I(true);
var Q = A.pl, R = a.BimInstCon, S = R && R._projetor ? R._projetor() : null; if (!Q || !S) { if (A.el) A.el.style.display = "none"; return; }
var T = "http://www.w3.org/2000/svg", U = [], V = [];
if (!A.el) { A.el = document.createElementNS(T, "svg"); A.el.setAttribute("class", "hid-parede"); A.el.setAttribute("aria-hidden", "true"); A.el.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:37;pointer-events:none"; document.body.appendChild(A.el); }
A.el.style.display = "";
var W = A.parede, X = W.u[0], Y = W.u[2], Z = W.o[0] - X * W.L / 2, _ = W.o[2] - Y * W.L / 2;
var $ = function (ma, na) { return S({ x: Z + X * ma, y: W.yb + na, z: _ + Y * ma }); };
var aa = function (ma, na, oa) { if (ma && na && !ma.atras && !na.atras) U.push([Math.round(ma.x), Math.round(ma.y), Math.round(na.x), Math.round(na.y), oa]); };
var ba, ca;
for (ba = 0; ba <= W.L + 1e-6; ba += 0.5) aa($(ba, 0), $(ba, W.H), "g");
for (ca = 0; ca <= W.H + 1e-6; ca += 0.5) { aa($(0, ca), $(W.L, ca), "g"); var da = $(0, ca); if (da && !da.atras && ca > 0) V.push([Math.round(da.x) - 4, Math.round(da.y) + 3, e(ca), "end"]); }
var ea = C()._refsGuias(P), fa = {}, ga = [];
if (A.nomesDe !== ea) { A.nomesDe = ea; A.nomes = z(G()); }
b(ea && ea.cotas).forEach(function (ma) {
if (ma.prio !== 0) return; var na = ma.y - W.yb, oa = Math.round(na * 100); if (na < 0 || na > W.H) return;
if (!fa[oa]) { var pa = $(W.L, na); aa($(0, na), pa, "m"); fa[oa] = { x: pa && !pa.atras ? Math.round(pa.x) + 6 : null, y: pa ? Math.round(pa.y) : 0, h: na, nomes: [] }; if (fa[oa].x !== null) ga.push(fa[oa]); }
var qa = ma.inst != null ? A.nomes[ma.inst] : ""; if (qa && fa[oa].nomes.indexOf(qa) < 0) fa[oa].nomes.push(qa);
});
x(ga, 14).forEach(function (ma) { V.push([ma.x, Math.round(ma.y) + 3, ma.txt, "start"]); });
var ha = document.querySelector('input[data-edd="inp"]'), ia = ha && ha.parentNode && ha.parentNode.offsetParent ? ha.parentNode.getBoundingClientRect() : null;
V = y(V, ia);
var ja = function () {
var ma = A.ultima && A.xy ? o(W, A.ultima.p) : null;
if (!ma) { if (A.cota) A.cota.style.display = "none"; return; }
if (!A.cota) { A.cota = document.createElementNS(T, "text"); var na = { "class": "hp-cota", fill: "#21445f", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "font-size": 11, "font-family": "sans-serif" }; Object.keys(na).forEach(function (pa) { A.cota.setAttribute(pa, na[pa]); }); A.el.appendChild(A.cota); }
var oa = "altura " + e(A.ultima.p.y - W.yb) + " m" + (ma.fora ? "" : " · " + e(ma.canto) + " m do canto");
A.cota.style.display = ""; A.cota.setAttribute("x", A.xy.x + 16); A.cota.setAttribute("y", A.xy.y - 14); if (A.cota.textContent !== oa) A.cota.textContent = oa;
};
var ka = JSON.stringify([U, V, Q.tipo]); if (ka === A.sig) { ja(); return; } A.sig = ka;
while (A.el.firstChild) A.el.removeChild(A.el.firstChild);
A.cota = null;
var la = function (ma, na, oa) { var pa = document.createElementNS(T, ma); Object.keys(na).forEach(function (qa) { pa.setAttribute(qa, na[qa]); }); if (oa != null) pa.textContent = oa; A.el.appendChild(pa); };
U.forEach(function (ma) { la("line", { x1: ma[0], y1: ma[1], x2: ma[2], y2: ma[3], stroke: ma[4] === "m" ? "#d6007e" : "#5b7c99", "stroke-width": ma[4] === "m" ? 1 : 0.7, "stroke-opacity": ma[4] === "m" ? 0.7 : 0.35, "stroke-dasharray": ma[4] === "m" ? "5 4" : "", "class": ma[4] === "m" ? "hp-ponto" : "hp-grade" }); });
V.forEach(function (ma) { la("text", { x: ma[0], y: ma[1], fill: "#21445f", stroke: "#fff", "stroke-width": 3, "paint-order": "stroke", "font-size": 11, "font-family": "sans-serif", "text-anchor": ma[3] }, ma[2]); });
ja();
},
_tecla: function (P) {
if (!A || P.ctrlKey || P.metaKey || P.altKey) return;
var Q = P.target || {}; if (/^(INPUT|TEXTAREA|SELECT)$/.test(Q.tagName || "") || Q.isContentEditable || (typeof document !== "undefined" && document.getElementById("modal-bg"))) return;
var R = String(P.key || "").toLowerCase();
if (R === "escape") { if (!H()) O.sair(); return; }
if (R === "p" && O.piso()) { P.preventDefault(); P.stopImmediatePropagation(); return; }
if (R === "f" && O.frente()) { P.preventDefault(); P.stopImmediatePropagation(); }
},
registrar: function (P, Q) {
Q = Q || a.BimRibbon; if (!Q || !P) return false;
var R = "hid-parede";
if (!(Q.comando && Q.comando(R))) try {
Q.acrescentar("instalacoes", "Instalações", "Hidrossanitário", [
{ id: R, rotulo: "Modelar na\nparede", icone: "cubo", grande: true,
dica: "Modela o tubo direto na parede, vendo em 3D: clique na face da parede e ela vira o plano de trabalho, na profundidade em que o tubo fica embutido. Vertical, horizontal e 45°; clique na parede vizinha para passar o canto; P segue pelo piso ou pelo teto; F alterna de frente e isométrico; dá para digitar o comprimento. Esc sai e devolve a vista como estava." }
]);
} catch (T) {}
P[R] = function () { return O.ligar(); };
try { var S = a.BimDisciplinas; if (S && S.declarar) S.declarar([R], "hidraulica"); } catch (T) {}
return true;
},
_registrarTarde: function () {
try {
var P = a.BimRibbon, Q = a.BimCmd; if (!P || !Q || !P.aba || !P.aba("instalacoes") || (P.comando && P.comando("hid-parede"))) return false;
var R = {}; O.registrar(R, P); Q.registrar(R);
var S = a.BimShell; if (S && S.pintarFita && S._raiz) S.pintarFita();
return true;
} catch (T) { return false; }
}
};
(function P() {
var Q = a.HidKitUI; if (!Q || Q._hidParedeEmbrulho) return;
Q._hidParedeEmbrulho = true;
var R = Q.registrar;
if (typeof R === "function") Q.registrar = function (S, T) { var U = R.apply(this, arguments); try { O.registrar(S, T); } catch (V) {} return U; };
})();
a.HidParede = O;
if (typeof window !== "undefined" && window.addEventListener && a.document) { window.addEventListener("keydown", O._tecla, true); a.setTimeout(function () { O._registrarTarde(); }, 0); }
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
