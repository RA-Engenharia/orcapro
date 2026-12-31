/*RA:1f617d67264b1e34491f4670ae0727fc:a3a7d7d9a6ce72c9b63eb0f10d104e0e*/
(function (a) {
"use strict";
function b(x, y) {
var z = a[x];
if (!z && typeof require !== "undefined") { try { z = require(y); } catch (A) { z = null; } }
return z || null;
}
function c(x, y) { return !!x && typeof x === "object" && Object.prototype.hasOwnProperty.call(x, y); }
function d(x) { return Object.prototype.toString.call(x) === "[object Array]"; }
function e(x) { return !!x && typeof x === "object" && !d(x); }
function f(x, y) { var z = e(x) ? x[y] : null; return e(z) ? z : null; }
var g = ["TI", "II", "TT", "IT"];
var h = { etapa: ["dia", "dta", "nta", "nid", "mtp", "tae"], folha: ["nia", "tae", "dia", "dta", "nta", "nid", "mtp"] };
var i = /^\d{4}-\d{2}-\d{2}$/;
function j(x) {
if (x === undefined) return "null";
if (d(x)) { var y = [], z; for (z = 0; z < x.length; z++) y.push(j(x[z])); return "[" + y.join(",") + "]"; }
if (x && typeof x === "object") {
var A = Object.keys(x).sort(), B = [], C;
for (C = 0; C < A.length; C++) if (x[A[C]] !== undefined) B.push(JSON.stringify(A[C]) + ":" + j(x[A[C]]));
return "{" + B.join(",") + "}";
}
return JSON.stringify(x);
}
function k(x) {
var y = 0x811c9dc5, z, A = unescape(encodeURIComponent(String(x)));
for (z = 0; z < A.length; z++) {
y ^= A.charCodeAt(z);
y = (y + ((y << 1) + (y << 4) + (y << 7) + (y << 8) + (y << 24))) >>> 0;
}
return ("0000000" + (y >>> 0).toString(16)).slice(-8);
}
function l(x) { return k(j(x === undefined ? null : x)); }
function m(x, y) { return x && c(x, y) ? x[y] : null; }
function n(x, y, z) {
if (y === "datas") return l(m(f(x, "restricoes"), z));
var A = y === "folhas" ? f(x, "sub") : x;
var B = { p: m(f(A, "predecessoras"), z), l: m(f(A, "lags"), z) };
if (y === "folhas") B.t = m(f(A, "tipos"), z);
return l(B);
}
function o(x) { return typeof x === "number" && isFinite(x) && Math.floor(x) === x && Math.abs(x) <= 9999; }
function p(x) {
if (!e(x) || typeof x.i !== "string" || !x.i) return { erro: "forma" };
var y = c(x, "t") ? String(x.t).toUpperCase() : "TI";
if (g.indexOf(y) < 0) return { erro: "tipo", i: x.i };
if (c(x, "l") && x.l !== null && !o(x.l)) return { erro: "espera", i: x.i };
return { i: x.i, t: y, l: (c(x, "l") && x.l !== null) ? x.l : null };
}
function q(x) {
if (!e(x)) return null;
var y = { v: x.v, etapas: {}, folhas: {}, datas: {}, avisos: [] };
function z(B, C, D, E) { var F = { tipo: B, nivel: C, id: D }, G; for (G in (E || {})) if (c(E, G)) F[G] = E[G]; y.avisos.push(F); }
["etapas", "folhas"].forEach(function (B) {
var C = f(x, B);
if (!C) return;
Object.keys(C).forEach(function (D) {
var E = C[D];
if (!e(E)) { z("rede-forma", B, D); return; }
var F = { s: typeof E.s === "string" ? E.s : null };
if (E.c === 1 || E.c === true) F.c = true;
else if (!d(E.e)) { z("rede-forma", B, D); return; }
else {
F.e = [];
for (var G = 0; G < E.e.length; G++) {
var H = p(E.e[G]);
if (H.erro) { z(H.erro === "tipo" ? "rede-tipo" : "rede-forma", B, D, { elo: H.i || null }); continue; }
F.e.push(H);
}
}
y[B][D] = F;
});
});
var A = f(x, "datas");
if (A) Object.keys(A).forEach(function (B) {
var C = A[B];
if (!e(C) || typeof C.t !== "string") { z("rede-forma", "datas", B); return; }
var D = C.t.toLowerCase();
if (h.folha.indexOf(D) < 0) { z("rede-tipo", "datas", B, { t: C.t }); return; }
var E = c(C, "d") ? C.d : null;
if (E != null && (typeof E !== "string" || !i.test(E))) { z("rede-forma", "datas", B); return; }
y.datas[B] = { t: D, d: E, s: typeof C.s === "string" ? C.s : null };
});
return y;
}
function r(x, y, z, A) {
var B = y && y[z] && c(y[z], A) ? y[z][A] : null;
if (!B) return { fonte: "legado" };
var C = n(x, z, A);
if (B.s !== C) return { fonte: "legado", substituida: { de: B.e || null, c: !!B.c } };
return B.c ? { fonte: "rede", c: true } : { fonte: "rede", elos: B.e };
}
function s(x, y, z) {
var A = y && c(y.datas, z) ? y.datas[z] : null;
if (!A || A.t !== "tae" || A.d) return false;
if (A.s !== n(x, "datas", z)) return false;
var B = m(f(x, "restricoes"), z);
if (e(B) && B.origem !== "mat" && String(B.tipo).toLowerCase() === "tae") return true;
var C = f(x, "mat"), D = C ? f(C, "restricoes") : null, E = D && c(D, z) && e(D[z]) ? D[z].u : null;
return e(E) && String(E.tipo).toLowerCase() === "tae";
}
function t(x, y, z, A, B) {
var C = [];
(A || []).forEach(function (D) {
var E = z("folhas", D);
if (!E || E.fonte !== "rede" || !E.elos) return;
var F = x[D];
E.elos.forEach(function (G) {
if (c(x, G.i) && x[G.i] !== F) C.push({ Ep: x[G.i], Ef: F, pf: G.i, f: D, t: G.t, l: G.l });
else if (y(G.i) && G.i !== F) C.push({ Ep: G.i, Ef: F, pf: null, f: D, t: G.t, l: G.l });
});
});
(B || []).forEach(function (D) {
var E = z("etapas", D);
if (!E || E.fonte !== "rede" || !E.elos) return;
E.elos.forEach(function (F) {
if (c(x, F.i) && x[F.i] !== D) C.push({ Ep: x[F.i], Ef: D, pf: F.i, f: null, t: F.t, l: F.l });
});
});
return C;
}
function u(x, y, z) {
for (var A = 0; A < (y || []).length; A++) {
var B = y[A];
if (!z(B.i)) return false;
if (B.t === "TI") continue;
if (B.t === "II" && x === "folhas") continue;
return false;
}
return true;
}
function v(x) {
var y = { i: x.i };
if (x.t && x.t !== "TI") y.t = x.t;
if (x.l != null) y.l = x.l;
return y;
}
var w = {
pronto: true,
_dep: b,
TIPOS_ELO: g,
TIPOS_DATA: h,
canon: j,
hash: k,
assinar: l,
assinatura: n,
normalizar: q,
efetiva: r,
marcaTae: s,
arestasCruzadas: t,
cabeNoLegado: u,
eloDisco: v,
lerElo: p
};
a.CronoRede = w;
if (typeof module !== "undefined" && module.exports) module.exports = w;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
