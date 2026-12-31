/*RA:9d10d4d76a74115045800b4592e2fd98:f1860a867f35c1129c15d8891df829e1*/
(function (a) {
"use strict";
var b = { x: "x", z: "z", y: "v", n: "h", b: "d45" };
var c = { s: "direção da seta", x: "eixo X (lado)", z: "eixo Z (frente/trás)", v: "VERTICAL (sobe/desce)", h: "plano HORIZONTAL (90°/45°)", d45: "45° no plano do corte" };
var d = { x: 1, z: 1, v: 1, h: 1 }, e = { h: 1, v: 1, d45: 1 };
var f = { x: "#e03c31", z: "#1f6feb", v: "#2ea043", h: "#d97706", d45: "#7c3aed" };
var g = 500;
var h = 0.01;
function i(E) { return typeof E === "number" && isFinite(E); }
function j(E) { return Math.round(E * 10000) / 10000; }
function k(E) { return Math.round(E * 1e6) / 1e6; }
function l(E) { var F = Math.sqrt(E.x * E.x + E.y * E.y + E.z * E.z); return F > 1e-12 ? { x: E.x / F, y: E.y / F, z: E.z / F } : null; }
function m(E, F) {
F = F || {};
if (!E || F.campo || F.modal || !F.contexto) return null;
if (E.ctrlKey || E.altKey || E.metaKey || E.shiftKey || E.repeat) return null;
var G = String(E.key == null ? "" : E.key).toLowerCase();
if (!Object.prototype.hasOwnProperty.call(b, G)) return null;
var H = b[G];
return (F.contexto === "corte" ? e : d)[H] ? H : null;
}
function n(E, F) { return !F ? E || null : (E === F ? null : F); }
function o(E, F) {
if (!E) return null;
if (E === "s") return "s";
if (F === "corte") return E === "x" || E === "z" ? "h" : E;
return E === "d45" ? null : E;
}
function p(E, F) {
var G = E && l(E.d); if (!G || !E.o || Math.abs(G.y) < 1e-6) return null;
var H = (F - E.o.y) / G.y; if (!(H > 0) || H > g * 4) return null;
return { x: E.o.x + G.x * H, y: F, z: E.o.z + G.z * H };
}
function q(E, F, G) {
var H = E && l(E.d), I = l(G); if (!H || !I || !E.o) return null;
var J = { x: F.x - E.o.x, y: F.y - E.o.y, z: F.z - E.o.z };
var K = I.x * H.x + I.y * H.y + I.z * H.z, L = 1 - K * K;
if (L < h) return null;
var M = I.x * J.x + I.y * J.y + I.z * J.z, N = H.x * J.x + H.y * J.y + H.z * J.z;
var O = (K * N - M) / L, P = (N - K * M) / L;
if (!(P > 0) || !i(O) || Math.abs(O) > g) return null;
return O;
}
function r(E, F, G) {
var H = F.x - E.x, I = F.z - E.z, J = Math.sqrt(H * H + I * I); if (!(J > 1e-9)) return { x: F.x, z: F.z };
var K = Math.PI / (G ? 2 : 4), L = Math.round(Math.atan2(I, H) / K) * K, M = Math.cos(L), N = Math.sin(L), O = Math.max(0, H * M + I * N);
return { x: j(E.x + M * O), z: j(E.z + N * O) };
}
function s(E, F, G, H) {
H = H || {}; if (!F || !G) return null;
if (E === "s") {
var I = H.dir ? l(H.dir) : null, J = I ? q(G, F, I) : null; if (J == null || !(J > 0.01)) return null;
var K = Math.abs(I.y) > 0.999, L = Math.abs(I.y) < 1e-6;
return { modo: "s", p: { x: j(F.x + I.x * J), y: L ? F.y : k(F.y + I.y * J), z: j(F.z + I.z * J) }, dir: I, tipo: K ? "vertical" : (L ? "horizontal" : "inclinado"), dist: J, graus: Math.round(Math.atan2(-I.z, I.x) * 1800 / Math.PI) / 10 };
}
if (!d[E]) return null;
if (E === "x" || E === "z") {
var M = E === "x" ? { x: 1, y: 0, z: 0 } : { x: 0, y: 0, z: 1 }, N = q(G, F, M); if (N == null) return null;
return { modo: E, p: { x: j(F.x + M.x * N), y: F.y, z: j(F.z + M.z * N) }, dir: M, tipo: "horizontal", dist: Math.abs(N), graus: E === "x" ? (N >= 0 ? 0 : 180) : (N >= 0 ? 90 : -90) };
}
if (E === "v") {
var O = q(G, F, { x: 0, y: 1, z: 0 }); if (O == null) return null;
return { modo: "v", p: { x: F.x, y: k(F.y + O), z: F.z }, dir: { x: 0, y: O >= 0 ? 1 : -1, z: 0 }, tipo: "vertical", dist: Math.abs(O), graus: O >= 0 ? 90 : -90 };
}
var P = p(G, F.y); if (!P) return null;
var Q = H.livre ? { x: j(P.x), z: j(P.z) } : r(F, P, !!H.so90), R = Q.x - F.x, S = Q.z - F.z, T = Math.sqrt(R * R + S * S);
if (T > g) return null;
return { modo: "h", p: { x: Q.x, y: F.y, z: Q.z }, dir: T > 1e-9 ? { x: R / T, y: 0, z: S / T } : { x: 1, y: 0, z: 0 }, tipo: "horizontal", dist: T, graus: T > 1e-9 ? Math.round(Math.atan2(-S, R) * 1800 / Math.PI) / 10 : 0 };
}
function t(E, F, G, H) {
H = H || {}; if (!F || !G || !i(G.x) || !i(G.z)) return false;
if (E === "s") {
var I = H.dir ? l(H.dir) : null; if (!I) return false;
var J = G.x - F.x, K = i(G.y) ? G.y - F.y : 0, L = G.z - F.z, M = J * I.x + K * I.y + L * I.z; if (!(M > 0.03)) return false;
if (Math.abs(I.y) < 1e-6) K = 0;
return Math.sqrt(Math.max(0, J * J + K * K + L * L - M * M)) <= (i(H.tol) ? H.tol : 0.02);
}
if (!d[E]) return false;
var N = i(H.tol) ? H.tol : 0.02, O = G.x - F.x, P = G.z - F.z, Q = Math.sqrt(O * O + P * P), R = i(G.y) && i(F.y) ? G.y - F.y : 0;
if (E === "v") return Q <= N && Math.abs(R) > 0.03;
if (Q < 0.03) return false;
if (E === "x") return Math.abs(P) <= N;
if (E === "z") return Math.abs(O) <= N;
var S = Math.PI / (H.so90 ? 2 : 4), T = Math.atan2(P, O), U = Math.round(T / S);
return Q * Math.abs(Math.sin(T - U * S)) <= N;
}
function u(E, F, G) {
G = G || {}; var H = Math.sqrt(Math.pow(F.x - E.x, 2) + Math.pow(F.z - E.z, 2));
var I = G.gravidade ? (G.sobe ? 1 : -1) : 0;
return { x: F.x, y: k(E.y + I * (+G.inclinacao || 0) / 100 * H), z: F.z };
}
function v(E, F, G, H) {
if (!E || !F || !G) return null;
if (G === "s") {
var I = H ? l(H) : null; if (!I) return null;
var J = (F.x - E.x) * I.x + (F.y - E.y) * I.y + (F.z - E.z) * I.z, K = Math.abs(I.y) < 1e-6;
if (!(J > 0.01)) return null;
return { tipo: Math.abs(I.y) > 0.999 ? "vertical" : (K ? "horizontal" : "inclinado"), p: { x: j(E.x + I.x * J), y: K ? E.y : k(E.y + I.y * J), z: j(E.z + I.z * J) } };
}
if (G === "v") return { tipo: "vertical", p: { x: E.x, y: k(F.y), z: E.z } };
if (G === "h" || G === "x" || G === "z") return { tipo: "horizontal", p: { x: j(F.x), y: E.y, z: j(F.z) } };
if (G === "d45") {
var L = F.x - E.x, M = F.z - E.z, N = Math.sqrt(L * L + M * M), O = F.y - E.y, P = Math.sqrt(N * N + O * O);
if (N < 1e-9) return { tipo: "vertical", p: { x: E.x, y: k(F.y), z: E.z } };
var Q = Math.SQRT1_2 * P, R = L / N, S = M / N;
return { tipo: "inclinado", p: { x: j(E.x + R * Q), y: k(E.y + (O >= 0 ? Q : -Q)), z: j(E.z + S * Q) } };
}
return null;
}
function w(E, F) {
F = F || {};
var G = "Trava: " + (c[E] || E);
if (F.dist != null && isFinite(F.dist)) G += " · " + (Math.round(F.dist * 100) / 100).toFixed(2).replace(".", ",") + " m";
if (F.graus != null && isFinite(F.graus) && E === "h") G += " · " + String(Math.round(F.graus * 10) / 10).replace(".", ",") + "°";
return G;
}
function x(E) { var F = null; Object.keys(b).forEach(function (G) { if (b[G] === E) F = G.toUpperCase(); }); return F; }
function y() {
return [
["X", "Tubo (3D, com o traço aberto): trava no eixo X (lado); a mesma tecla solta"],
["Z", "Tubo (3D): trava no eixo Z (frente/trás)"],
["Y", "Tubo (3D e corte): trava na VERTICAL (sobe/desce; a cota vem do cursor)"],
["N", "Tubo (3D e corte): trava no plano HORIZONTAL (N de nível) com 45°/90°; no corte, ao longo dele; esgoto desce na declividade do DN"],
["B", "Tubo (corte): trava em 45° no plano do corte"]
];
}
var z = { TECLAS: b, NOMES: c, COR: f, MODOS_3D: d, MODOS_CORTE: e,
modoDaTecla: m, alvoNaTrava: t, alternar: n, modoNoContexto: o, rayPlanoY: p, maisPertoDaReta: q,
travarAngulo: r, projetar3d: s, comDeclividade: u, pontoTravado: v, rotulo: w, teclaDoModo: x, linhasAtalhos: y };
var A = { tubo: 1, eletroduto: 1, eletrocalha: 1, duto: 1 };
function B() { return a.BIM; }
function C(E) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(E); } catch (F) {} }
function D(E, F) {
if (!E) return false;
F = F || {};
var G = F.win !== undefined ? F.win : (typeof window !== "undefined" ? window : null), H = F.doc !== undefined ? F.doc : (typeof document !== "undefined" ? document : null);
E._trava = null;
E.travaContexto = function () {
var L = this.cfg; if (!L || !A[L.ferramenta]) return null;
var M = this._ctx ? this._ctx() : null; if (!M || !M.edit || !M.edit.p1) return null;
if (!H) return "3d";
var N = H.querySelector ? H.querySelector('.bim-tela[data-ativa="1"]') : null, O = N ? N.getAttribute("data-vista") : "3d";
if (!O || O === "3d") return "3d";
return /^d2[cv]-/.test(String(O)) ? "corte" : null;
};
E.travaAtiva = function () {
var L = this._ctx ? this._ctx() : null;
if (!this._trava) return null;
if (!this.cfg || !A[this.cfg.ferramenta] || !L || !L.edit || !L.edit.p1) { this._trava = null; return null; }
if (this._trava === "s") { var M = this._setaP1, N = L.edit.p1; if (!M || Math.abs(M.x - N.x) + Math.abs(M.y - N.y) + Math.abs(M.z - N.z) > 1e-3) { this._trava = null; return null; } }
var O = this.travaContexto(); if (!O) return null;
return o(this._trava, O);
};
E.alternarTrava = function (L) {
var M = this.travaContexto(); if (!M) return null;
var N = o(L, M); if (!N) return null;
this._trava = o(this._trava, M) === N ? null : N;
var O = this.travaAtiva();
var P = O ? "Trava: " + c[O] + " — " + x(O) + " de novo solta; Esc sai do traço." : "Trava solta — o traço anda a 90°/45° como sempre (X, Z, Y ou N trava de novo).";
C(P); try { var Q = this._ctx(); if (Q && Q.hint) Q.hint(P); } catch (S) {}
if (!O) { this.travaEsconderGuia(); }
try { if (M === "corte") { if (this._ultCorte) this.moverCorte(this._ultCorte.id, this._ultCorte.ev, this._ultCorte.p); } else { var R = B(); if (R && R._travaMoverUltimo) R._travaMoverUltimo(); } } catch (S) {}
return O;
};
E.soltarTrava = function () { this._trava = null; this.travaEsconderGuia(); };
E.travaCorte = function () { return this.travaContexto() === "corte" ? this.travaAtiva() : null; };
var I = "", J = 0;
E._teclaTrava = function (L) {
var M = String(L && L.key != null ? L.key : "").toLowerCase(), N = Date.now();
var O = N - J < 1200 ? (I + M).toUpperCase() : "";
if (M.length === 1 && /[a-z]/.test(M)) { I = M; J = N; }
var P = E.travaContexto(); if (!P) return;
var Q = (L && L.target) || {}, R = H ? H.activeElement : null;
var S = function (W) { return !!W && (/^(INPUT|TEXTAREA|SELECT)$/.test(W.tagName || "") || !!W.isContentEditable); };
var T = !!(H && H.getElementById && H.getElementById("modal-bg"));
var U = m(L, { contexto: P, campo: S(Q) || S(R), modal: T });
if (!U) return;
try { var V = a.BimInstTipos; if (O.length === 2 && V && V.ehAtalho && V.ehAtalho(O)) return; } catch (W) {}
E.alternarTrava(U);
L.preventDefault(); L.stopImmediatePropagation();
};
if (G && G.addEventListener) {
if (G.__hidTravaTecla) { try { G.removeEventListener("keydown", G.__hidTravaTecla, true); } catch (L) {} }
G.__hidTravaTecla = E._teclaTrava; G.addEventListener("keydown", E._teclaTrava, true);
}
E.travaProjetar = function (L, M) {
var N = this.travaAtiva(), O = this._ctx ? this._ctx() : null, P = this.cfg, Q = a.BimInst;
if (!N || !O || !O.edit || !O.edit.p1 || !L || this.travaContexto() !== "3d") return null;
var R = { x: O.edit.p1.x, y: O.edit.p1.y, z: O.edit.p1.z };
var S = s(N, R, L, { dir: this._setaDir, so90: !!(P && P.angulo === "orto") || !!(M && M.shiftKey), livre: this.livre ? this.livre(M) : false });
if (!S) return null;
var T = Q && Q.SISTEMAS && P ? Q.SISTEMAS[P.sistema] : null;
S.pv = S.tipo === "horizontal" ? u(R, S.p, { gravidade: !!(T && T.gravidade), inclinacao: P ? P.inclinacao : 0, sobe: !!this._sobe }) : { x: S.p.x, y: S.p.y, z: S.p.z };
S.p1 = R; S.rotulo = w(N, S);
return S;
};
var K = null;
E.travaEsconderGuia = function () { if (K) K.style.display = "none"; };
E.travaMostrarGuia = function (L) {
var M = B(); if (!H || !M || !M.telaDe || !L || !L.dir) return;
var N = f[L.modo] || "#d97706", O = 3;
var P = { x: L.p1.x - L.dir.x * O, y: L.p1.y - L.dir.y * O, z: L.p1.z - L.dir.z * O }, Q = { x: L.p1.x + L.dir.x * O, y: L.p1.y + L.dir.y * O, z: L.p1.z + L.dir.z * O };
var R = M.telaDe(P.x, P.y, P.z), S = M.telaDe(Q.x, Q.y, Q.z), T = M.telaDe(L.p1.x, L.p1.y, L.p1.z), U = M.telaDe(L.pv.x, L.pv.y, L.pv.z);
if (!T || !U) return;
if (!R || R.atras) R = T; if (!S || S.atras) S = U;
if (!K) {
K = H.createElementNS("http://www.w3.org/2000/svg", "svg"); K.setAttribute("data-bim", "trava-guia");
K.style.cssText = "position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:62;overflow:visible";
K.innerHTML = '<line stroke-width="2.5" stroke-dasharray="8 5" stroke-linecap="round"></line><circle r="4"></circle><circle r="3.5" fill="#fff" stroke-width="2"></circle>' +
'<text font-size="12" font-weight="700" font-family="sans-serif" paint-order="stroke" stroke="#fff" stroke-width="3"></text>';
H.body.appendChild(K);
}
var V = K.childNodes[0], W = K.childNodes[1], X = K.childNodes[2], Y = K.childNodes[3];
V.setAttribute("x1", R.x); V.setAttribute("y1", R.y); V.setAttribute("x2", S.x); V.setAttribute("y2", S.y); V.setAttribute("stroke", N);
W.setAttribute("cx", T.x); W.setAttribute("cy", T.y); W.setAttribute("fill", N);
X.setAttribute("cx", U.x); X.setAttribute("cy", U.y); X.setAttribute("stroke", N);
Y.textContent = "";
K.setAttribute("data-modo", L.modo); K.setAttribute("data-dist", String(Math.round(L.dist * 10000) / 10000));
K.style.display = "block";
};
E._travaGuiaCorte = function (L, M, N, O, P, Q) {
var R = f[P] || f.h, S = O.x - N.x, T = O.y - N.y, U = Math.sqrt(S * S + T * T), V = (Q && Q.w ? Q.w : 10);
var W, X;
if (P === "v") { W = 0; X = 1; } else if (P === "h") { W = 1; X = 0; } else if (U > 1e-9) { W = S / U; X = T / U; } else return;
var Y = H.createElementNS(M, "line");
Y.setAttribute("x1", N.x - W * V); Y.setAttribute("y1", N.y - X * V); Y.setAttribute("x2", N.x + W * V); Y.setAttribute("y2", N.y + X * V);
Y.setAttribute("stroke", R); Y.setAttribute("stroke-width", "1.5"); Y.setAttribute("stroke-dasharray", "10 6"); Y.setAttribute("vector-effect", "non-scaling-stroke"); Y.setAttribute("data-trava-guia", P);
L.insertBefore(Y, L.firstChild);
};
return true;
}
z.instalar = D;
a.HidTrava = z;
if (a.BimInstUI) { try { D(a.BimInstUI); } catch (E) { if (typeof console !== "undefined") console.warn("HidTrava:", E); } }
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
