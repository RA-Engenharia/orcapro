/*RA:2a66ef08a937940ac677c67cc52843bf:106fbe12dd054c98b7874a07050c0e8f*/
(function (a) {
"use strict";
function b(E, F) { if (a[E]) return a[E]; if (typeof require === "function") { try { return require(F); } catch (G) {} } return null; }
function c() { return b("BimInst", "./biminst.js"); }
function d() { return b("HidCriterios", "./hidcriterios.js"); }
function e(E) { return Array.isArray(E) ? E : []; }
function f(E, F) { if (E === null || E === undefined || E === "") return F; var G = Number(E); return isFinite(G) ? G : F; }
function g(E) { return String(Math.round(E * 100) / 100).replace(".", ","); }
function h(E) { return String(Math.round(Math.abs(E) * 1000) / 10).replace(".", ","); }
function i(E, F) { var G = E.x - F.x, H = E.z - F.z; return Math.sqrt(G * G + H * H); }
var j = { "estrutura.pilar": "pilar", "estrutura.viga": "viga", "interferencia.louca": "louca" };
var k = "__traco";
function l(E, F, G) {
G = G || {}; var H = d(); if (!H || !H.auditar) return null;
var I = null;
if (G.obstaculos) I = { obstaculos: G.obstaculos, aparelhos: e(G.aparelhos), caixas: [], pecas: [], ambientes: [], parametros: G.parametros || {} };
else if (H.doEstado) {
try { I = H.doEstado(E, F, { parametros: G.parametros || {}, leve: true }); } catch (L) { I = null; }
}
if (!I) return null;
var J = I.obstaculos || {};
var K = { pilares: e(J.pilares), vigas: e(J.vigas), familias: e(J.familias) };
return { E: { trechos: [], obstaculos: K, aparelhos: e(I.aparelhos), caixas: [], pecas: [], ambientes: [], parametros: I.parametros || {}, piso: I.piso },
n: { pilares: K.pilares.length, vigas: K.vigas.length, familias: K.familias.length } };
}
var m = null, n = { montagens: 0 };
function o(E) { var F = E && Array.isArray(E.ops) ? E.ops : [], G = F.length; return { est: E ? E.estado : null, n: G, ult: G ? F[G - 1] : null }; }
function p(E, F) { return !!(E && F && E.est === F.est && E.n === F.n && E.ult === F.ult); }
function q(E, F, G) {
var H = o(E); if (!H.est) return null;
if (m && p(m.chave, H)) return m.cx;
var I = null; try { I = l(H.est, F, G); } catch (J) { I = null; }
n.montagens++; m = { chave: H, cx: I }; return I;
}
function r() { m = null; }
function s(E, F, G) {
if (F !== "louca") return String(G);
var H = e(E.E.obstaculos.familias).filter(function (I) { return String(I.id) === String(G); })[0];
return String(G) + (H && H.famId ? " (" + H.famId + ")" : "");
}
function t(E, F) {
if (!E || !E.E || !F || !F.p1 || !F.p2) return [];
if (!(E.n.pilares || E.n.vigas || E.n.familias)) return [];
var G = d(); if (!G) return [];
var H = {}; Object.keys(E.E).forEach(function (J) { H[J] = E.E[J]; });
H.trechos = [{ id: k, sistema: F.sistema, dn: F.dn, material: F.material, p1: F.p1, p2: F.p2 }];
var I = [];
try {
e((G.auditar(H) || {}).apontamentos).forEach(function (J) {
var K = j[J.regra]; if (!K) return;
var L = s(E, K, J.obstaculo);
var M = K === "pilar" ? "atravessa o pilar " + L + " (ou passa colado nele)" : (K === "viga" ? "fura a viga " + L + " (furo em viga é do estrutural)" : "passa por dentro da louça/equipamento " + L);
I.push({ tipo: K, obstaculo: J.obstaculo, texto: M, regra: J.regra, ponto: J.ponto });
});
} catch (J) { return []; }
return I;
}
function u(E, F) {
F = F || {}; var G = c(); if (!G || !E || !E.p1 || !E.p2) return [];
var H = G.SISTEMAS[E.sistema]; if (!H || !H.gravidade) return [];
var I = i(E.p1, E.p2); if (!(I > 0.0005)) {
var J = E.p2.y - E.p1.y, K = F.sobe ? J < -1e-6 : J > 1e-6;
return K ? [{ tipo: "sobe", texto: "o " + H.nome.toLowerCase() + " SOBE contra o escoamento (" + h(Math.abs(J)) + " cm)" }] : [];
}
var L = F.sobe ? E.p2.y : E.p1.y, M = F.sobe ? E.p1.y : E.p2.y, N = L - M;
if (N < -1e-6) return [{ tipo: "sobe", texto: "o " + H.nome.toLowerCase() + " SOBE contra o escoamento (" + h(-N) + " cm em " + h(I) + " cm): tem de descer no sentido da saída" }];
var O = N / I * 100;
if (G.abaixoDaMinima && G.abaixoDaMinima(E.sistema, f(E.dn, 100), O)) {
var P = G.declMinDn ? G.declMinDn(E.sistema, f(E.dn, 100)) : G.inclinacaoMinima(E.sistema, f(E.dn, 100));
return [{ tipo: "declividade", texto: "a declividade fica em " + g(O) + " %, abaixo da mínima de " + g(P) + " % do DN " + f(E.dn, 100) }];
}
return [];
}
function v(E, F, G) {
var H = u(F, G).concat(E ? t(E, F) : []), I = {};
H.forEach(function (J) { I[J.tipo] = true; });
return { conflitos: H, tipos: Object.keys(I), texto: H.length ? "⚠ " + H.map(function (J) { return J.texto; }).join("; ") : "" };
}
var w = 2, x = 0.001, y = 0.45;
function z(E, F, G, H) { var I = b("HidCriterios", "./hidcriterios.js"); return I._int.segSeg3(E, F, G, H); }
function A(E, F) { var G = E.x - F.x, H = E.y - F.y, I = E.z - F.z; return Math.sqrt(G * G + H * H + I * I); }
function B(E, F) { return E.sistema === F.sistema || (/^(esgoto|ventilacao)$/.test(E.sistema) && /^(esgoto|ventilacao)$/.test(F.sistema)); }
function C(E, F) {
F = F || {}; var G = c(), H = d(), I = []; if (!G || !H || !H._int || !H._int.segSeg3) return null;
var J = f(G.TOL, 0.02), K = e(E && E.instalacoes && E.instalacoes.trechos).filter(function (U) { return U && U.p1 && U.p2 && f(U.dn, 0) > 0 && !/^ele/.test(String(U.sistema)); });
var L = K.map(function (U) { var V = f(U.dn, 0) / 2000; return { t: U, r: V, x0: Math.min(U.p1.x, U.p2.x) - V, x1: Math.max(U.p1.x, U.p2.x) + V, y0: Math.min(U.p1.y, U.p2.y) - V, y1: Math.max(U.p1.y, U.p2.y) + V, z0: Math.min(U.p1.z, U.p2.z) - V, z1: Math.max(U.p1.z, U.p2.z) + V, viz: null }; });
function M(U) { U = String(U); return !F.novos || !!F.novos[U] || !!F.novos[U.replace(/(#\d+|b)$/, "")]; }
L.sort(function (U, V) { return U.x0 - V.x0; });
var N = {}, O = null; try { O = F.rede || (G.rede ? G.rede(E, F.avaliarFam) : null); } catch (U) { O = null; }
e(O && O.ligacoes).forEach(function (U) { if (U && U.trecho != null && (U.tipo === "peca" || U.famInst != null)) (N[String(U.trecho)] = N[String(U.trecho)] || []).push({ k: String(U.famInst != null ? U.famInst : U.alvo), x: U.x, y: U.y, z: U.z }); });
function P(U, V, W) { return e(N[String(U.t.id)]).some(function (X) { return e(N[String(V.t.id)]).some(function (Y) { return X.k === Y.k && A(X, W) <= y && A(Y, W) <= y; }); }); }
function Q(U, V) { var W = null, X = Infinity; [U.p1, U.p2].forEach(function (Y) { var Z = z(Y, Y, V.p1, V.p2); if (Z < X) { X = Z; W = Y; } }); [V.p1, V.p2].forEach(function (Y) { var Z = z(Y, Y, U.p1, U.p2); if (Z < X) { X = Z; W = Y; } }); return X <= J ? W : null; }
function R(U) { return L.filter(function (V) { return V !== U && V.x0 <= U.x1 + J && V.x1 >= U.x0 - J && V.y0 <= U.y1 + J && V.y1 >= U.y0 - J && V.z0 <= U.z1 + J && V.z1 >= U.z0 - J; }); }
function S(U) { if (!U.viz) { U.viz = []; R(U).forEach(function (V) { if (!B(U.t, V.t)) return; var W = Q(U.t, V.t); if (W) U.viz.push({ s: V, p: W }); }); } return U.viz; }
function T(U, V) {
var W = [U], X = S(U).map(function (_) { return { s: _.s, p: _.p, d: 0 }; }), Y = w * (U.r + V.r) + x;
while (X.length) { var Z = X.shift(); if (Z.s === V) return true; if (W.indexOf(Z.s) >= 0) continue; W.push(Z.s); S(Z.s).forEach(function (_) { var $ = Z.d + A(Z.p, _.p); if ($ <= Y) X.push({ s: _.s, p: _.p, d: $ }); }); }
return false;
}
L.forEach(function (U, V) {
for (var W = V + 1; W < L.length && L[W].x0 <= U.x1; W++) {
var X = L[W]; if (X.y0 > U.y1 || X.y1 < U.y0 || X.z0 > U.z1 || X.z1 < U.z0) continue;
if (!M(U.t.id) && !M(X.t.id)) continue;
var Y = z(U.t.p1, U.t.p2, X.t.p1, X.t.p2) - U.r - X.r; if (Y >= -x || T(U, X)) continue;
var Z = M(U.t.id) ? U : X, _ = Z === U ? X : U, $ = null, aa = Infinity;
for (var ba = 0; ba <= 40; ba++) { var ca = ba / 40, da = { x: Z.t.p1.x + (Z.t.p2.x - Z.t.p1.x) * ca, y: Z.t.p1.y + (Z.t.p2.y - Z.t.p1.y) * ca, z: Z.t.p1.z + (Z.t.p2.z - Z.t.p1.z) * ca }, ea = z(da, da, _.t.p1, _.t.p2); if (ea < aa) { aa = ea; $ = da; } }
if (P(U, X, $)) continue;
I.push({ a: Z.t, b: _.t, folga: Y, x: $.x, y: $.y, z: $.z });
}
});
return I;
}
var D = { VERSAO: 3, entreTubos: C, contexto: l, contextoGuardado: q, esquecerContexto: r, stats: n, trecho: t, sentido: u, avaliar: v, REGRAS: j };
a.HidConflito = D;
if (typeof module !== "undefined" && module.exports) module.exports = D;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
