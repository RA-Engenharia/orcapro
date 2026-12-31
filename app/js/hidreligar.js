/*RA:e1e3d22bbc71670f1f71e41ea97a668b:3dbf1dd62baa40d74288a71d5f9d968a*/
(function (a) {
"use strict";
var b = 0.03;
var c = 0.0015;
var d = 1.0;
var e = 0.01;
var f = 0.10;
var g = ["comprimento", "comprimentoH", "desnivel", "inclinacao", "vertical", "diametro", "avisos"];
var h = { esgoto: 1, pluvial: 1, ventilacao: 1 };
function i(z) { return Array.isArray(z) ? z : []; }
function j(z) { return Math.round(z * 1e4) / 1e4; }
function k(z) { return Math.round(z * 1e6) / 1e6; }
function l(z) { return JSON.parse(JSON.stringify(z)); }
function m(z, A) { return Math.sqrt(Math.pow(z.x - A.x, 2) + Math.pow(z.y - A.y, 2) + Math.pow(z.z - A.z, 2)); }
function n(z, A) { return Math.sqrt(Math.pow(z.x - A.x, 2) + Math.pow(z.z - A.z, 2)); }
function o(z) { return { x: +z.x, y: +z.y, z: +z.z }; }
function p(z) { return n(z.p1, z.p2) <= e; }
function q(z) { return Number(z) >= 100 ? 0.01 : 0.02; }
function r(z, A) {
var B = A.p2.x - A.p1.x, C = A.p2.z - A.p1.z, D = B * B + C * C; if (D < e * e) return null;
var E = Math.max(0, Math.min(1, ((z.x - A.p1.x) * B + (z.z - A.p1.z) * C) / D));
return { x: A.p1.x + B * E, y: A.p1.y + (A.p2.y - A.p1.y) * E, z: A.p1.z + C * E, k: E };
}
function s(z, A) {
var B = A.p2.x - A.p1.x, C = A.p2.y - A.p1.y, D = A.p2.z - A.p1.z, E = B * B + C * C + D * D; if (!E) return m(z, A.p1) <= b;
var F = Math.max(0, Math.min(1, ((z.x - A.p1.x) * B + (z.y - A.p1.y) * C + (z.z - A.p1.z) * D) / E));
return m(z, { x: A.p1.x + B * F, y: A.p1.y + C * F, z: A.p1.z + D * F }) <= b;
}
function t(z, A, B) {
var C = A.x - z.x, D = A.z - z.z, E = B.p2.x - B.p1.x, F = B.p2.z - B.p1.z, G = C * F - D * E, H = Math.sqrt(C * C + D * D);
if (H < e || Math.abs(G) < 1e-9) return null;
var I = B.p1.x - z.x, J = B.p1.z - z.z, K = (I * F - J * E) / G, L = (I * D - J * C) / G;
if (L < 0 || L > 1 || K <= 0 || (K - 1) * H > d) return null;
return { x: z.x + C * K, y: B.p1.y + (B.p2.y - B.p1.y) * L, z: z.z + D * K };
}
function u(z) { return (Math.round(Math.abs(z) * 1000) / 10).toString().replace(".", ","); }
function v(z) {
var A = { ops: [], religados: [], sobras: [], falhas: [] }, B = i(z && z.antes), C = i(z && z.depois), D = (z && z.novos) || {}, E = (z && z.saiu) || {};
var F = B.filter(function (M) { return E[String(M.id)]; }), G = C.filter(function (M) { return D[String(M.id)]; });
var H = C.filter(function (M) { return !D[String(M.id)] && !E[String(M.id)] && (!z.manuais || z.manuais[String(M.id)]); });
if (!F.length || !G.length || !H.length) return A;
var I = {}, J = true;
while (J) {
J = false;
H.forEach(function (M) {
if (I[M.id]) return;
var N = F.concat(H.filter(function (Q) { return I[Q.id]; })).filter(function (Q) {
if (String(M.id).indexOf(String(Q.id)) !== 0 || !/^[b-z0-9_-]{1,4}$/.test(String(M.id).slice(String(Q.id).length)) || Q.sistema !== M.sistema || Number(Q.dn) !== Number(M.dn)) return false;
return [Q.p1, Q.p2].some(function (R) { return [M.p1, M.p2].some(function (S) { return m(R, S) <= b; }); });
})[0];
if (!N) return;
var O = H.some(function (Q) { return Q !== M && !I[Q.id] && Q.sistema === M.sistema && ([Q.p1, Q.p2].some(function (R) { return s(R, M); }) || [M.p1, M.p2].some(function (R) { return s(R, Q); })); });
if (!O) { I[M.id] = 1; J = true; return; }
if (p(M)) return;
var P = [M.p1, M.p2].every(function (Q) { return G.some(function (R) { var S = R.sistema === M.sistema && r(Q, R); return !!S && n(Q, S) <= b; }); });
if (P) { I[M.id] = 1; J = true; }
});
}
H.forEach(function (M) { if (I[M.id]) { A.sobras.push(String(M.id)); A.ops.push({ op: "apagar", id: String(M.id) }); } });
H = H.filter(function (M) { return !I[M.id]; });
var K = F.concat(B.filter(function (M) { return I[M.id]; })), L = {};
H.forEach(function (M) {
if (p(M)) return;
["p1", "p2"].forEach(function (N) {
if (L[M.id]) return;
var O = M[N], P = M[N === "p1" ? "p2" : "p1"];
if (!K.some(function (T) { return T.sistema === M.sistema && s(O, T); })) return;
if (G.some(function (T) { return T.sistema === M.sistema && s(O, T) && Math.abs((r(O, T) || O).y - O.y) <= c; })) return;
var Q = null, R = Infinity;
G.forEach(function (T) {
if (T.sistema !== M.sistema || p(T)) return;
var U = r(O, T), V = U ? n(O, U) : Infinity; if (V > b) { U = t(P, O, T); V = U ? n(O, U) : Infinity; }
if (U && V < R) { R = V; Q = U; }
});
if (!Q) { A.falhas.push({ id: String(M.id), motivo: "a rede nova não passa mais no caminho deste tubo", ponto: o(O) }); L[M.id] = 1; return; }
var S = w(M, N, Q, H, G, i(z.pecas), i(z.fixos));
S.ids.forEach(function (T) { L[T] = 1; });
if (S.falha) { A.falhas.push({ id: String(M.id), motivo: S.falha, ponto: o(O) }); return; }
S.ops.forEach(function (T) { A.ops.push(T); });
A.religados.push({ ids: S.ids, dy: S.dy, ponto: { x: j(Q.x), y: j(Q.y), z: j(Q.z) }, caimento: S.caimento });
});
});
return A;
}
function w(z, A, B, C, D, E, F) {
var G = A === "p1" ? "p2" : "p1", H = {}, I = {}, J = null, K = {}, L = [], M = null;
var N = { p1: o(z.p1), p2: o(z.p2) }, O = n(z.p1, z.p2), P = O > e ? (z[G].y - z[A].y) / O : 0;
var Q = n(B, z[G]); N[A] = { x: j(B.x), y: k(B.y), z: j(B.z) }; N[G].y = k(B.y + P * Q);
var R = N[G].y - z[G].y; H[z.id] = N; I[z.id] = 1; L.push(String(z.id));
function S(la) {
if (F.some(function (ma) { return m(la, ma) <= b; })) return "aparelho";
if (D.some(function (ma) { return ma.sistema === z.sistema && s(la, ma); })) return "rede";
return null;
}
function T(la) { return E.filter(function (ma) { return /^caixa_(inspecao|gordura|areia|passagem)/.test(String(ma.peca || ma.tipoCaixa || "")) && n(ma, la) <= 0.35; })[0] || null; }
var U = [{ p: o(z[G]), dy: R, vem: z.id, trilha: [{ id: z.id, k: A }] }], V = null;
while (U.length && !M) {
var W = U.shift(); if (Math.abs(W.dy) <= 1e-6) continue;
if (T(W.p)) continue;
var X = S(W.p); if (X) { J = W; V = W.trilha; break; }
C.forEach(function (la) {
if (I[la.id] || la.sistema !== z.sistema) return;
var ma = m(la.p1, W.p) <= b ? "p1" : m(la.p2, W.p) <= b ? "p2" : null;
if (!ma) { if (s(W.p, la)) J = W; return; }
I[la.id] = 1; L.push(String(la.id));
var na = ma === "p1" ? "p2" : "p1", oa = { p1: o(la.p1), p2: o(la.p2) }; oa[ma].y = k(oa[ma].y + W.dy);
if (p(la)) {
if ((oa[ma].y - oa[na].y) * (la[ma].y - la[na].y) <= 0 || Math.abs(oa[ma].y - oa[na].y) < f) M = "a descida " + la.id + " ficaria curta demais";
H[la.id] = oa; return;
}
oa[na].y = k(oa[na].y + W.dy); H[la.id] = oa;
U.push({ p: o(la[na]), dy: W.dy, vem: la.id, trilha: W.trilha.concat([{ id: la.id, k: ma }]) });
});
}
if (M) return { falha: M, ids: L, ops: [] };
if (J) {
if (!V) return { falha: "outro tubo entra no meio dele", ids: L, ops: [] };
var Y = {}; C.forEach(function (la) { Y[la.id] = la; });
var Z = 0, _ = V.map(function (la, ma) { var na = ma ? n(Y[la.id].p1, Y[la.id].p2) : Q; Z += na; return na; }), $ = B.y - (z[G].y - P * Q), aa = 0; H = {}; L = [];
for (var ba = 0; ba < V.length; ba++) {
var ca = Y[V[ba].id], da = V[ba].k, ea = da === "p1" ? "p2" : "p1", fa = { p1: o(ca.p1), p2: o(ca.p2) };
var ga = ba ? ca[da].y : z[G].y - P * Q; if (!ba) { fa[da].x = j(B.x); fa[da].z = j(B.z); }
fa[da].y = k(ga + $ * (1 - aa / Z)); aa += _[ba]; fa[ea].y = k(ca[ea].y + $ * (1 - aa / Z));
if (h[ca.sistema]) {
var ha = (fa[ea].y - fa[da].y) / Math.max(_[ba], e), ia = (ca[ea].y - ga) / Math.max(_[ba], e), ja = Math.min(q(ca.dn), Math.abs(ia));
if (ha * ia < 0 || Math.abs(ha) < ja - 1e-6) return { falha: "não sobra caimento entre a rede nova e a ponta presa", ids: V.map(function (la) { return String(la.id); }), ops: [] };
}
H[ca.id] = fa; L.push(String(ca.id));
}
R = $;
}
var ka = {}; C.forEach(function (la) { ka[la.id] = la; });
Object.keys(H).forEach(function (la) { var ma = ka[la], na = Number(ma.dn) / 2000; if (p(ma)) return; ["p1", "p2"].forEach(function (oa) { if (ma[oa].y + na < 0 && H[la][oa].y + na >= 0) M = "ele sairia do chão"; }); });
if (M) return { falha: M, ids: L, ops: [] };
return {
ids: L, dy: j(R), caimento: !!J,
ops: L.filter(function (la) { return H[la]; }).map(function (la) { var ma = l(ka[la]); g.forEach(function (na) { delete ma[na]; }); if (ma.aplicacaoAuto) delete ma.aplicacao; delete ma.aplicacaoAuto; ma.op = "trecho"; ma.p1 = H[la].p1; ma.p2 = H[la].p2; ma.religado = 1; return ma; })
};
}
function x(z) {
var A = [];
i(z.religados).forEach(function (B) {
var C = B.ids.length, D = B.ids.slice(0, 4).join(", ") + (C > 4 ? " e mais " + (C - 4) : "");
A.push({ texto: "Religuei à rede nova " + (C > 1 ? "os tubos que você desenhou (" : "o tubo que você desenhou (") + D + "): " + (Math.abs(B.dy) < 0.001 ? "a ponta andou até o eixo da rede" : (C > 1 ? (B.dy > 0 ? "subiram " : "desceram ") : (B.dy > 0 ? "subiu " : "desceu ")) + u(B.dy) + " cm") + (B.caimento ? ", com o caimento acertado até a ponta presa." : ", com o mesmo caimento."), elementos: B.ids.slice() });
});
if (i(z.sobras).length) A.push({ texto: "Tirei " + (z.sobras.length > 1 ? "os pedaços" : "o pedaço") + " da rede antiga que tinha" + (z.sobras.length > 1 ? "m" : "") + " sobrado (" + z.sobras.join(", ") + ").", elementos: [] });
return A;
}
var y = { propor: v, textos: x };
a.HidReligar = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : this);
