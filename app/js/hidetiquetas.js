/*RA:467bc3921181bc47cbb4e690192b3080:0848fc4b8391d622948e427fdd53c529*/
(function (a) {
"use strict";
function b(I, J) { if (a[I]) return a[I]; if (typeof require === "function") { try { return require(J); } catch (K) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d(I) { return Array.isArray(I) ? I : []; }
function e(I, J) { var K = Number(I); return isFinite(K) ? K : J; }
function f(I) { return I == null ? "" : String(I); }
function g(I) { return Math.round(I * 10000) / 10000; }
function h(I, J) { return (Math.round(I * Math.pow(10, J)) / Math.pow(10, J)).toFixed(J).replace(".", ","); }
var i = {
compMin_m: 0.6,
hTexto_mm: 2.5,
larguraLetra: 0.62,
pad_mm: 2, padV_mm: 1.6,
folgaTubo_mm: 0.8,
folga_mm: 0.5,
fracs: [0.5, 0.35, 0.65, 0.22, 0.78, 0.1, 0.9],
cfPos: 0.0,
arrPos: 0.4, arrComp: 2.6, arrLarg: 0.9, arrMinM: 0.5, arrEspaco: 25
};
var j = "tubo:dn", k = "tubo:dnmat", l = "prumada:nome";
function m(I) { return /^(tubo|prumada):/.test(f(I)); }
function n(I, J) { var K = I && I.MATERIAIS && I.MATERIAIS[J.material]; return K && K.nome ? String(K.nome).replace(/\s*\(.*\)\s*$/, "") : ""; }
function o(I, J) {
J = J || {}; var K = c(), L = K && K.SISTEMAS && K.SISTEMAS[I.sistema], M = null;
var N = b("BimInstPadrao", "./biminstpadrao.js");
var O = L && L.gravidade && I.inclinacao != null ? I.inclinacao : null;
if (N && N.pronto && N.pronto() && N.rotuloTrecho) { try { M = N.rotuloTrecho({ sistema: I.sistema, dn: I.dn, inclinacao: O }); } catch (Q) { M = null; } }
if (!M) { M = (L ? L.abrev : "") + " Ø" + I.dn; if (O != null) M += " i=" + String(Math.round(O * 100) / 100).replace(".", ",") + "%"; M = M.trim(); }
if (J.material) { var P = n(K, I); if (P) M += " · " + P; }
return M;
}
function p(I, J) { var K = d(I && I.instalacoes && I.instalacoes.trechos); for (var L = 0; L < K.length; L++) if (K[L] && String(K[L].id) === String(J)) return K[L]; return null; }
function q(I, J, K, L) {
K = f(K);
if (K === j || K === k) { var M = p(I, J); return M ? o(M, { material: K === k }) : "?"; }
if (K === l) {
var N = b("HidPrumadas", "./hidprumadas.js"); if (!N) return "?";
var O = N.nomear(I, null, {}).de(J); if (!O) return "?";
return O.nome + (O.dn ? " Ø" + O.dn : "");
}
return null;
}
function r(I, J) { var K = I && I.MATERIAIS && I.MATERIAIS[J.material] || {}; return K.secao === "retangular" ? e(J.larg, 0) : e(J.diametro, 0); }
function s(I, J, K) {
K = K || {}; J = J || {};
var L = c(), M = e(J.yFundo, -Infinity), N = e(J.yCorte, Infinity), O = e(J.yTopo, N + 3), P = K.compMin != null ? K.compMin : i.compMin_m;
var Q = [], R = [];
d(I && I.instalacoes && I.instalacoes.trechos).forEach(function (T) {
if (!T || !T.p1 || !T.p2 || T.vertical) return;
var U = Math.min(T.p1.y, T.p2.y), V = Math.max(T.p1.y, T.p2.y);
if (V < M - 1e-6 || U > O + 1e-6) return;
var W = e(T.comprimentoH, Math.sqrt(Math.pow(T.p2.x - T.p1.x, 2) + Math.pow(T.p2.z - T.p1.z, 2)));
if (W < P - 1e-9 || W < 1e-6) return;
var X = (T.p2.x - T.p1.x) / W, Y = (T.p2.z - T.p1.z) / W;
Q.push({ id: String(T.id), cat: "tubo", x: (T.p1.x + T.p2.x) / 2, y: (T.p1.z + T.p2.z) / 2, ux: X, uy: Y, meia: Math.max(r(L, T), 0.02) / 2, L: W, sistema: T.sistema, dn: T.dn, t: T });
});
if (K.prumadas !== false) {
var S = b("HidPrumadas", "./hidprumadas.js");
if (S) S.nomear(I, null, {}).lista.forEach(function (T) {
if (T.ymax < M - 1e-6 || T.ymin > O + 1e-6) return;
R.push({ id: String(T.chave), cat: "prumada", x: T.x, y: T.z, ux: 1, uy: 0, r: Math.max(e(T.dn, 20) / 2000, 0.025) + 0.02, sistema: T.sistema, dn: T.dn, nome: T.nome, p: T });
});
}
return { tubos: Q, prumadas: R };
}
function t(I, J) {
var K = i.hTexto_mm * J, L = Math.max(f(I).length * K * i.larguraLetra, K * 1.2);
return { w: L, h: K, bw: L + 2 * i.pad_mm * J, bh: K + 2 * i.padV_mm * J };
}
function u(I) {
var J = -I.uy, K = I.ux;
if (K > 1e-9 || (Math.abs(K) <= 1e-9 && J < 0)) { J = -J; K = -K; }
return { x: J, y: K };
}
function v(I, J, K, L, M) {
var N = t(K, J), O = u(I), P = N.bw / 2, Q = N.bh / 2;
var R = Math.abs(O.x) * P + Math.abs(O.y) * Q + i.folgaTubo_mm * J;
var S = I.L * ((L == null ? 0.5 : L) - 0.5), T = (M == null ? 1 : M) * (I.meia + R);
return { x: I.x + I.ux * S + O.x * T, y: I.y + I.uy * S + O.y * T };
}
function w(I, J, K) {
if (I.cat === "prumada") return { x: I.x + I.r + 1.5 * J, y: I.y - I.r - 1.5 * J, ancora: "start" };
var L = v(I, J, K, 0.5, 1); return { x: L.x, y: L.y, ancora: "middle" };
}
function x(I, J, K, L, M) {
var N = t(L, M), O = K === "start" ? I + N.w / 2 : I;
return [O - N.bw / 2, J - N.bh / 2, O + N.bw / 2, J + N.bh / 2];
}
function y(I, J, K) { return I[0] < J[2] + K && I[2] > J[0] - K && I[1] < J[3] + K && I[3] > J[1] - K; }
function z(I, J) {
var K = I[2] - I[0], L = I[3] - I[1], M = 0, N = 1, O = [-K, K, -L, L], P = [I[0] - J[0], J[2] - I[0], I[1] - J[1], J[3] - I[1]];
for (var Q = 0; Q < 4; Q++) {
if (Math.abs(O[Q]) < 1e-12) { if (P[Q] < 0) return false; continue; }
var R = P[Q] / O[Q];
if (O[Q] < 0) { if (R > N) return false; if (R > M) M = R; } else { if (R < M) return false; if (R < N) N = R; }
}
return true;
}
function A(I, J, K) {
return d(I && I.identificadores).filter(function (L) { return L && m(L.param) && (L.vista === J || (K && L.vista === K)); });
}
function B(I, J, K) {
var L = {}; A(I, J, K).forEach(function (M) { L[String(M.alvo)] = 1; }); return L;
}
function C(I, J) {
var K = {}; K[String(J.alvo)] = 1; d(J.cadeia).forEach(function (O) { K[String(O)] = 1; });
var L = Array.isArray(I) ? I : Object.keys(I || {}).map(function (O) { return I[O]; });
for (var M = 0; M < L.length; M++) {
var N = L[M]; if (!N || N.cat !== "prumada" || !N.p) continue;
if (d(N.p.ids).some(function (O) { return K[String(O)]; })) return N;
}
return null;
}
function D(I, J, K, L) {
L = L || {}; J = J || {};
var M = e(J.k, 0.05), N = String(J.id || "");
if (!/^d2p-[\w\-]{1,80}$/.test(N)) return { ok: false, motivo: "Abra uma planta: a etiqueta é da vista.", ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
if (["todos", "faltam", "arrumar"].indexOf(K) < 0) return { ok: false, motivo: "Modo desconhecido.", ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
var O = L.param || (L.material ? k : j);
var P = s(I, J, { compMin: K === "arrumar" ? 0 : (L.compMin != null ? L.compMin : i.compMin_m), prumadas: true });
var Q = P.tubos.concat(P.prumadas), R = {}; Q.forEach(function (ta) { R[ta.cat + ":" + ta.id] = ta; });
var S = A(I, N, L.raiz), T = {};
function U(ta) { if (!/^prumada:/.test(ta.param)) return String(ta.alvo); var ua = C(P.prumadas, ta); return ua ? String(ua.id) : String(ta.alvo); }
S.forEach(function (ta) { T[U(ta)] = ta; });
var V = e(L.dnMin, 0), W = d(L.sistemas).length ? L.sistemas : null;
function X(ta) { return (!W || W.indexOf(ta.sistema) >= 0) && e(ta.dn, 0) >= V; }
var Y = [];
if (K === "arrumar") {
S.forEach(function (ta) { var ua = R[(/^prumada:/.test(ta.param) ? "prumada" : "tubo") + ":" + U(ta)]; if (ua && Y.indexOf(ua) < 0) Y.push(ua); });
} else {
P.tubos.forEach(function (ta) { if (X(ta) && (K === "todos" || !T[ta.id])) Y.push(ta); });
if (L.prumadas) P.prumadas.forEach(function (ta) { if (X(ta) && (K === "todos" || !T[ta.id])) Y.push(ta); });
}
if (!Y.length) return { ok: false, motivo: K === "arrumar" ? "Esta planta não tem etiqueta de tubo para arrumar." : (K === "faltam" ? "Nada a etiquetar: os tubos desta planta (dentro do filtro) já têm etiqueta." : "Nenhum tubo desta planta passa pelo filtro."), ops: [], n: 0, novas: 0, movidas: 0, sobrepostas: 0 };
var Z = {}; Y.forEach(function (ta) { Z[ta.cat + ":" + ta.id] = 1; });
function _(ta) { return ta.cat === "prumada" ? l : (K === "arrumar" && T[ta.id] ? T[ta.id].param : O); }
function $(ta) {
if (ta.cat === "prumada") return ta.nome + (ta.dn ? " Ø" + ta.dn : "");
var ua = _(ta); return o(ta.t, { material: ua === k });
}
var aa = d(L.obstaculos).map(function (ta) { return ta.slice(); });
S.forEach(function (ta) {
var ua = /^prumada:/.test(ta.param) ? "prumada" : "tubo", va = R[ua + ":" + U(ta)]; if (!va || Z[ua + ":" + va.id]) return;
var wa = q(I, ta.alvo, ta.param) || "?", xa = w(va, M, wa); aa.push(x(xa.x + e(ta.dx, 0), xa.y + e(ta.dy, 0), xa.ancora, wa, M));
});
var ba = P.tubos.map(function (ta) { return { id: ta.id, s: [ta.x - ta.ux * ta.L / 2, ta.y - ta.uy * ta.L / 2, ta.x + ta.ux * ta.L / 2, ta.y + ta.uy * ta.L / 2] }; });
var ca = [], da = Y.slice().sort(function (ta, ua) { return (ua.L || 0) - (ta.L || 0) || (ta.id < ua.id ? -1 : ta.id > ua.id ? 1 : 0); });
var ea = i.folga_mm * M, fa = {}, ga = 0;
da.forEach(function (ta) {
var ua = $(ta), va = w(ta, M, ua), wa = null;
if (ta.cat === "prumada") {
var xa = x(va.x, va.y, va.ancora, ua, M), ya = 0;
aa.concat(ca).forEach(function (Aa) { if (y(xa, Aa, ea)) ya++; });
fa[ta.cat + ":" + ta.id] = { dx: 0, dy: 0, caixa: xa }; ca.push(xa); if (ya) ga++; return;
}
var za = 0;
i.fracs.forEach(function (Aa) {
[1, -1].forEach(function (Ba) {
var Ca = v(ta, M, ua, Aa, Ba), Da = x(Ca.x, Ca.y, "middle", ua, M), Ea = 0, Fa = 0;
aa.forEach(function (Ha) { if (y(Da, Ha, ea)) Ea++; });
ca.forEach(function (Ha) { if (y(Da, Ha, ea)) Ea++; });
ba.forEach(function (Ha) { if (Ha.id !== ta.id && z(Ha.s, Da)) Fa++; });
var Ga = Ea * 1000 + Fa * 10 + za++;
if (!wa || Ga < wa.nota) wa = { nota: Ga, c: Ca, caixa: Da, rej: Ea };
});
});
if (wa.rej) ga++;
fa[ta.cat + ":" + ta.id] = { dx: g(wa.c.x - va.x), dy: g(wa.c.y - va.y), caixa: wa.caixa }; ca.push(wa.caixa);
});
var ha = [], ia = {}, ja = 0, ka = {}, la = 0, ma = {}, na = 0, oa = {}, pa = 0, qa = 0, ra = 0;
Y.forEach(function (ta) {
var ua = T[ta.id], va = !!(ua && String(ua.alvo) !== String(ta.id));
if (K !== "arrumar") { ia[ta.id] = _(ta); ja++; if (!ua) qa++; }
if (ta.cat === "prumada" && ta.p && d(ta.p.ids).length) { ka[ta.id] = d(ta.p.ids).map(String); la++; }
if (va && K !== "arrumar") { var wa = String(ua.vista); (ma[wa] = ma[wa] || {})[String(ua.alvo)] = 1; na++; }
var xa = fa[ta.cat + ":" + ta.id];
var ya = ua ? (va ? true : (Math.abs(e(ua.dx, 0) - xa.dx) > 1e-6 || Math.abs(e(ua.dy, 0) - xa.dy) > 1e-6)) : (Math.abs(xa.dx) > 1e-6 || Math.abs(xa.dy) > 1e-6);
if (va && K !== "arrumar") { xa = { dx: e(ua.dx, 0), dy: e(ua.dy, 0) }; }
if (ya) { oa[(K === "arrumar" && ua) ? String(ua.alvo) : ta.id] = { dx: xa.dx, dy: xa.dy }; pa++; ra++; }
});
if (na) Object.keys(ma).forEach(function (ta) { ha.push({ op: "desidentificar", vista: ta, alvos: ma[ta] }); });
if (ja) { var sa = { op: "identificar", vista: N, alvos: ia }; if (la) sa.cadeias = ka; ha.push(sa); }
if (pa) ha.push({ op: "identificarAjustar", vista: N, alvos: oa });
if (!ha.length) return { ok: false, motivo: "As etiquetas já estão arrumadas.", ops: [], n: Y.length, novas: 0, movidas: 0, sobrepostas: ga };
return { ok: true, ops: ha, n: Y.length, novas: qa, movidas: ra, sobrepostas: ga };
}
function E() {
var I = b("HidIsometrico", "./hidisometrico.js"), J = I && I.K ? I.K : i;
return { pos: e(J.arrPos, i.arrPos), comp: e(J.arrComp, i.arrComp), larg: e(J.arrLarg, i.arrLarg), minM: e(J.arrMinM, i.arrMinM), esp: e(J.arrEspaco, i.arrEspaco) };
}
function F(I, J, K) {
K = K || {}; J = J || {};
var L = e(J.k, 0.05), M = E(), N = [], O = c();
var P = s(I, J, { compMin: 0, prumadas: false }).tubos.filter(function (Q) { return Q.sistema === "esgoto" || Q.sistema === "pluvial"; });
P.sort(function (Q, R) { return Q.id < R.id ? -1 : Q.id > R.id ? 1 : 0; });
void O;
P.forEach(function (Q) {
var R = Q.t, S = Q.L / L;
if (S < 2 * M.comp) return;
var T = Math.sqrt(Math.pow(R.p2.x - R.p1.x, 2) + Math.pow(R.p2.y - R.p1.y, 2) + Math.pow(R.p2.z - R.p1.z, 2)); if (T < M.minM) return;
var U = R.p1, V = R.p2; if (R.p2.y > R.p1.y + 1e-6) { U = R.p2; V = R.p1; }
var W = V.x - U.x, X = V.z - U.z, Y = Math.sqrt(W * W + X * X); if (Y < 1e-9) return;
var Z = W / Y, _ = X / Y, $ = U.x + W * M.pos, aa = U.z + X * M.pos, ba = M.comp * L / 2, ca = -_ * M.larg * L, da = Z * M.larg * L;
var ea = true; N.forEach(function (fa) { if (Math.sqrt((fa.x - $) * (fa.x - $) + (fa.y - aa) * (fa.y - aa)) < M.esp * L) ea = false; });
if (!ea) return;
N.push({ id: Q.id, sistema: Q.sistema, x: g($), y: g(aa), pts: [[g($ + Z * ba), g(aa + _ * ba)], [g($ - Z * ba + ca), g(aa - _ * ba + da)], [g($ - Z * ba - ca), g(aa - _ * ba - da)]] });
});
return N;
}
function G(I, J, K) {
K = K || {}; J = J || {};
var L = e(K.piso, e(J.piso, 0)), M = {}, N = [];
function O(R, S) { return S + "|" + Math.round(R.x / 0.05) + "|" + Math.round(R.z / 0.05); }
var P = c();
s(I, J, { compMin: 0, prumadas: false }).tubos.forEach(function (R) {
if (R.sistema !== "esgoto" && R.sistema !== "pluvial") return;
var S = R.t, T = Math.max(r(P, S), 0);
[S.p1, S.p2].forEach(function (U) {
var V = O(U, R.sistema), W = U.y - T / 2 - L;
if (!M[V]) { M[V] = { id: R.id, sistema: R.sistema, x: U.x, z: U.z, n: 0, cfs: [], dns: [], incs: [] }; N.push(V); }
M[V].n++; M[V].cfs.push(W); M[V].dns.push(e(S.dn, 0)); M[V].incs.push(e(S.inclinacao, 0));
});
});
var Q = [];
N.forEach(function (R) {
var S = M[R], T = Math.min.apply(null, S.cfs), U = Math.max.apply(null, S.cfs);
var V = K.mudancas && S.n > 1 && (Math.max.apply(null, S.dns) - Math.min.apply(null, S.dns) > 1e-9 || Math.max.apply(null, S.incs) - Math.min.apply(null, S.incs) > e(K.tolInc, 1e-6));
var W = d(K.caixas).some(function (_) { return Math.abs(e(_.x, 1e9) - S.x) < 0.1 && Math.abs(e(_.z, 1e9) - S.z) < 0.1; });
if (S.n > 1 && U - T < 0.005 && !V && !W) return;
var X = Math.round(T * 100) / 100, Y = X > 0 ? "+" : (X < 0 ? "-" : "");
var Z = { id: S.id, sistema: S.sistema, x: g(S.x), y: g(S.z), cf: X, t: "CF " + Y + h(Math.abs(X), 2), caixa: W };
if (K.deduplicar && !W && Q.some(function (_) { return _.t === Z.t && Math.sqrt((_.x - Z.x) * (_.x - Z.x) + (_.y - Z.y) * (_.y - Z.y)) < K.deduplicar; })) return;
Q.push(Z);
});
return Q;
}
var H = { VERSAO: 1, K: i, PARAMS: { dn: j, dnmat: k, prumada: l }, ehParamInst: m,
textoTubo: o, textoItem: q, alvosDaVista: s, tamanhoCaixa: t, posicao: w, caixaDe: x, centro: v,
etiquetar: D, etiquetados: B, prumadaDaCadeia: C, identsDaVista: A, setasEscoamento: F, cotasFundo: G, cruzaCaixas: y, segNaCaixa: z };
a.HidEtiquetas = H;
if (typeof module !== "undefined" && module.exports) module.exports = H;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
