/*RA:49c36a6d68816bc60f6409c8c6180962:2f4c1d46841dea88139a8c66e1b563dd*/
(function (a) {
"use strict";
function b(C, D) { if (a[C]) return a[C]; if (typeof require === "function") { try { return require(D); } catch (E) {} } return null; }
function c() { return b("HidBocas", "./hidbocas.js"); }
function d(C) { return Array.isArray(C) ? C : []; }
function e(C, D) { var E = Number(C); return isFinite(E) ? E : D; }
function f(C) { return C == null ? "" : String(C); }
function g(C) { return Math.round(C * 10000) / 10000; }
function h(C, D) { return Math.sqrt(C * C + D * D); }
var i = 1e-6;
var j = {
margemPonta: 0.25,
passoMeio: 0.10,
folgaCota: 0.02,
pesoPrio: 0.6,
pesoA: 0.3,
raioIma: 0.35,
vertical: 0.02,
descidaPonto: 0.15,
pontoLigado: 0.03
};
function k(C) { return /^caixa_sifonada/.test(f(C)); }
function l(C) { return /^ralo_sifonado/.test(f(C)); }
function m(C) {
var D = c(), E = null;
d(C && C.instalacoes && C.instalacoes.pecas).forEach(function (F) {
if (!k(F.peca) || !D || !D.bocas) return;
try { D.bocas(C, F).forEach(function (G) { if (G.papel !== "saida" && e(G.dn, 0) > 0) E = Math.max(E || 0, e(G.dn, 0)); }); } catch (G) {}
});
return E;
}
var n = { agua_fria: 1, agua_quente: 1 };
function o(C) { return n[f(C)] === 1; }
function p(C, D, E) {
return d(C.trechos).some(function (F) {
if (!F || F.sistema !== E || !F.p1 || !F.p2) return false;
return [F.p1, F.p2].some(function (G) { return Math.abs(G.x - D.x) + Math.abs(G.y - D.y) + Math.abs(G.z - D.z) <= j.pontoLigado; });
});
}
function q(C, D, E, F) {
var G = C.filter(function (M) { return M && M.sistema === E && M.p1 && M.p2; }), H = {}, I = G.filter(function (M) { return String(M.id) === String(D); }), J = j.pontoLigado;
I.forEach(function (M) { H[M.id] = 1; });
function K(M, N) {
var O = N.p2.x - N.p1.x, P = N.p2.y - N.p1.y, Q = N.p2.z - N.p1.z, R = O * O + P * P + Q * Q; if (!(R > 0)) return false;
var S = Math.max(0, Math.min(1, ((M.x - N.p1.x) * O + (M.y - N.p1.y) * P + (M.z - N.p1.z) * Q) / R));
return Math.abs(N.p1.x + O * S - M.x) + Math.abs(N.p1.y + P * S - M.y) + Math.abs(N.p1.z + Q * S - M.z) <= J;
}
F = d(F).filter(function (M) { return M && M.sistema === E && M.a && M.b; });
while (I.length) { var L = I.pop();
F.forEach(function (M) { if (K(M.a, L) || K(M.b, L)) G.forEach(function (N) { if (!H[N.id] && (K(M.a, N) || K(M.b, N))) { H[N.id] = 1; I.push(N); } }); });
G.forEach(function (M) { if (H[M.id] || !(K(L.p1, M) || K(L.p2, M) || K(M.p1, L) || K(M.p2, L))) return; H[M.id] = 1; I.push(M); }); }
return H;
}
function r(C, D, E, F) {
var G = [], H = (C && C.instalacoes) || {}, I = E.excluir || {}, J = E.cursor || null;
var K = D.tipo === "ponta" || D.tipo === "meio" || D.tipo === "vertical";
if (K) {
d(E.conectores).forEach(function (O) {
if (!O || O.sistema !== F || O.famInst == null || !isFinite(O.x) || !isFinite(O.z)) return;
if (O.papel === "saida" || O.papel === "respiro") return;
if (p(H, O, F)) return;
G.push({ alvo: { tipo: "aparelho", famInst: O.famInst, x: O.x, y: O.y, z: O.z, dn: O.dn, parede: O.parede || null, sistema: O.sistema, nome: O.nome },
P: { x: O.x, y: e(O.y, 0), z: O.z }, prio: 0, rot: "ponto " + f(O.nome || "do aparelho") + " (" + f(O.famInst) + ")" });
});
}
var L = {}, M = "rede|" + F + "|" + f(D.trecho);
if (K) { L = (E.cache && E.cache[M]) || q(d(H.trechos), D.trecho, F, H.acessorios); if (E.cache) E.cache[M] = L; }
function N(O, P) {
function Q(R, S) { return R && Math.abs(R.x - P.x) + Math.abs(e(R.y, P.y) - P.y) + Math.abs(R.z - P.z) <= S; }
return !d(H.trechos).some(function (R) { return R && R !== O && R.sistema === F && (Q(R.p1, j.pontoLigado) || Q(R.p2, j.pontoLigado)); }) &&
!d(E.conectores).some(function (R) { return R && R.sistema === F && Q(R, j.pontoLigado); }) && !d(H.pecas).some(function (R) { return Q(R, j.raioIma); }) &&
!d(H.acessorios).some(function (R) { return R && R.sistema === F && (Q(R.a, j.pontoLigado) || Q(R.b, j.pontoLigado)); });
}
d(H.trechos).forEach(function (O) {
if (!O || O.sistema !== F || I[O.id] || !O.p1 || !O.p2) return;
if (L[O.id]) return;
var P = e(O.dn, 0), Q = O.p2.x - O.p1.x, R = O.p2.z - O.p1.z, S = h(Q, R);
if (K) [O.p1, O.p2].forEach(function (ca) {
if (h(ca.x - (J || D).x, ca.z - (J || D).z) > j.raioIma || !N(O, ca)) return;
G.push({ alvo: { tipo: "ponta", trecho: O.id, x: ca.x, y: ca.y, z: ca.z, dn: P }, P: { x: ca.x, y: ca.y, z: ca.z }, prio: 0, ponta: true, rot: "ponta do tubo " + O.id + " (DN " + P + ")" });
});
if (S <= j.vertical) {
if (Math.abs(O.p2.y - O.p1.y) < 0.5) return;
var T = Math.min(O.p1.y, O.p2.y), U = Math.max(O.p1.y, O.p2.y), V = Math.max(T, Math.min(U, e(D.y, T)));
var W = d(E.conectores).some(function (ca) { return ca && ca.sistema === F && h(ca.x - O.p1.x, ca.z - O.p1.z) <= j.descidaPonto && e(ca.y, 0) >= T - j.descidaPonto && e(ca.y, 0) <= U + j.descidaPonto; });
if (W) return;
G.push({ alvo: { tipo: "vertical", trecho: O.id, x: O.p1.x, y: V, z: O.p1.z, dn: P }, P: { x: O.p1.x, y: V, z: O.p1.z }, prio: 1, rot: "coluna " + O.id + " (DN " + P + ")", yBase: T });
return;
}
if (S < 2 * j.margemPonta + j.passoMeio) return;
var X = Q / S, Y = R / S, Z = J || D, _ = (Z.x - O.p1.x) * X + (Z.z - O.p1.z) * Y;
_ = Math.max(j.margemPonta, Math.min(S - j.margemPonta, _)); _ = Math.round(_ / j.passoMeio) * j.passoMeio;
_ = Math.max(j.margemPonta, Math.min(S - j.margemPonta, _));
if (K) { var $ = (D.x - O.p1.x) * X + (D.z - O.p1.z) * Y; if (Math.abs($ - _) <= j.raioIma && $ >= j.margemPonta && $ <= S - j.margemPonta) _ = $; }
var aa = _ / S, ba = { x: g(O.p1.x + Q * aa), y: g(O.p1.y + (O.p2.y - O.p1.y) * aa), z: g(O.p1.z + R * aa) };
G.push({ alvo: { tipo: "meio", trecho: O.id, x: ba.x, y: ba.y, z: ba.z, dn: P }, P: ba, prio: 0, rot: "ramal " + O.id + " (DN " + P + ")" });
});
return G;
}
function s(C, D, E) {
E = E || {}; var F = [], G = f(E.sistema || "esgoto"), H = (C && C.instalacoes) || {}, I = c();
if (D && o(G)) return r(C, D, E, G);
if (!D || G !== "esgoto") return F;
var J = e(E.dn, e(D.dn, 0)), K = D.tipo === "peca" && (k(D.peca) || l(D.peca));
var L = m(C), M = !K && J > 0 && L != null && J <= L;
var N = E.excluir || {}, O = e(D.y, 0), P = E.cursor || null;
function Q(R) { return R <= O + j.folgaCota; }
if (M) d(H.pecas).forEach(function (R) {
if (!k(R.peca) || (D.tipo === "peca" && String(D.id) === String(R.id))) return;
var S = []; try { var T = I && I.entradasLivres ? I.entradasLivres(C, R, { x: D.x, y: D.y, z: D.z }, J) : null; S = Array.isArray(T) ? T : d(T && T.ok !== false ? T.bocas : null); } catch (V) { S = []; }
if (I && I.bocas && !S.length) return;
var U = S[0] ? e(S[0].y, e(R.y, 0)) : e(R.y, 0);
if (!Q(U)) return;
F.push({ alvo: { tipo: "peca", id: R.id, peca: R.peca, x: R.x, y: R.y, z: R.z, hub: R.hub || null, sistema: R.sistema }, P: { x: R.x, y: U, z: R.z }, prio: 0, rot: "caixa sifonada " + R.id });
});
d(H.trechos).forEach(function (R) {
if (!R || R.sistema !== "esgoto" || N[R.id] || !R.p1 || !R.p2) return;
var S = e(R.dn, 0), T = R.p2.x - R.p1.x, U = R.p2.z - R.p1.z, V = h(T, U);
if (V <= j.vertical) {
if (Math.abs(R.p2.y - R.p1.y) < 0.5 || S <= J) return;
var W = Math.min(R.p1.y, R.p2.y), X = Math.max(R.p1.y, R.p2.y);
F.push({ alvo: { tipo: "vertical", trecho: R.id, x: R.p1.x, y: Math.min(X, O), z: R.p1.z, dn: S }, P: { x: R.p1.x, y: Math.min(X, O), z: R.p1.z }, prio: 1, rot: "tubo de queda " + R.id, yBase: W });
return;
}
if (S < J || (K && S <= J)) return;
if (V < 2 * j.margemPonta + j.passoMeio) return;
var Y = T / V, Z = U / V, _ = P || D, $ = (_.x - R.p1.x) * Y + (_.z - R.p1.z) * Z;
$ = Math.max(j.margemPonta, Math.min(V - j.margemPonta, $)); $ = Math.round($ / j.passoMeio) * j.passoMeio;
$ = Math.max(j.margemPonta, Math.min(V - j.margemPonta, $));
var aa = $ / V, ba = { x: g(R.p1.x + T * aa), y: g(R.p1.y + (R.p2.y - R.p1.y) * aa), z: g(R.p1.z + U * aa) };
if (!Q(ba.y)) return;
var ca = K ? 0 : (M ? 2 : 0);
F.push({ alvo: { tipo: "meio", trecho: R.id, x: ba.x, y: ba.y, z: ba.z, dn: S }, P: ba, prio: ca, rot: "tubo " + R.id + " (DN " + S + ")" });
});
d(H.pecas).forEach(function (R) {
if (f(R.peca) !== "caixa_inspecao" || !Q(e(R.y, 0))) return;
F.push({ alvo: { tipo: "peca", id: R.id, peca: R.peca, x: R.x, y: R.y, z: R.z, hub: R.hub || null, sistema: R.sistema }, P: { x: R.x, y: e(R.y, 0), z: R.z }, prio: M ? 3 : 1, rot: "caixa de inspeção " + R.id });
});
return F;
}
function t(C, D, E) {
var F = E && isFinite(E.x) && isFinite(E.z) ? E : { x: D.x, z: D.z }, G = null, H = Infinity;
d(C).forEach(function (I) {
var J = h(I.P.x - F.x, I.P.z - F.z), K = h(I.P.x - D.x, I.P.z - D.z);
var L = J <= j.raioIma ? J - (I.ponta ? 200 : 100) : J + j.pesoA * K + j.pesoPrio * I.prio;
if (L < H - i) { H = L; G = I; }
});
return G;
}
function u(C, D) {
if (!C || !D) return "";
function E(F) { return [f(F.tipo), f(F.id != null ? F.id : F.trecho), g(e(F.x, 0)), g(e(F.y, 0)), g(e(F.z, 0))].join(","); }
return E(C) + ">" + E(D);
}
function v(C) {
var D = [];
(function E(F) { d(F).forEach(function (G) { if (!G) return; if (G.op === "lote") E(G.ops); else if (G.op === "trecho" && G.p1 && G.p2) {
D.push({ id: G.id, a: { x: G.p1.x, y: G.p1.y, z: G.p1.z }, b: { x: G.p2.x, y: G.p2.y, z: G.p2.z }, sistema: G.sistema, dn: G.dn, vertical: h(G.p2.x - G.p1.x, G.p2.z - G.p1.z) <= j.vertical });
} }); })(C);
return D;
}
function w(C) {
var D = d(C).filter(function (F) { return !F.vertical; }), E = [];
D.forEach(function (F) {
D.forEach(function (G) {
if (F === G || F.sistema !== G.sistema) return;
if (h(F.b.x - G.a.x, F.b.z - G.a.z) > 0.01 || Math.abs(F.b.y - G.a.y) > 0.01) return;
var H = F.b.x - F.a.x, I = F.b.z - F.a.z, J = G.b.x - G.a.x, K = G.b.z - G.a.z, L = h(H, I), M = h(J, K);
if (L < i || M < i) return;
var N = Math.max(-1, Math.min(1, (H * J + I * K) / (L * M)));
E.push(Math.round(Math.acos(N) * 1800 / Math.PI) / 10);
});
});
return E;
}
function x(C) {
if (!C) return false;
if (/^(INPUT|SELECT|TEXTAREA)$/.test(f(C.tagName).toUpperCase())) return true;
return C.isContentEditable === true || f(C.contentEditable) === "true" || f(C.contentEditable) === "plaintext-only";
}
function y(C) { try { return !C.getClientRects || C.getClientRects().length > 0; } catch (D) { return true; } }
function z(C) { return !!C && (/^SELECT$/i.test(f(C.tagName)) || (/^INPUT$/i.test(f(C.tagName)) && /^(checkbox|radio|range|button)$/i.test(f(C.type)))); }
function A(C, D, E) {
function F(G) { return x(G) && !(E && z(G)); }
if (!C || F(C.target)) return false;
if (D) {
if (F(D.activeElement)) return false;
try { if (D.getElementById && D.getElementById("modal-bg")) return false; } catch (G) {}
try { if (D.querySelectorAll && d([].slice.call(D.querySelectorAll('dialog[open], [aria-modal="true"]') || [])).some(y)) return false; } catch (G) {}
}
return true;
}
var B = { G: j, SIS_AGUA: n, candidatos: s, escolher: t, chave: u, segmentos: v, angulosPlanta: w, dnEntradaCaixa: m, enterLivre: A };
a.HidSugestao = B;
if (typeof module !== "undefined" && module.exports) module.exports = B;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : this));
