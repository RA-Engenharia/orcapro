/*RA:5f712033bc17c5a40af2b1ead8df3228:0f25eccd28d60ce9d72ab4a5e79879b9*/
(function (a) {
"use strict";
function b(N, O) { if (a[N]) return a[N]; if (typeof require === "function") { try { return require(O); } catch (P) {} } return null; }
function c() { return b("InfContEstab", "./infcontestab.js"); }
function d() { return b("InfContMuro", "./infcontmuro.js"); }
function e(N) { return Array.isArray(N) ? N : []; }
function f(N) { return N == null ? "" : String(N); }
function g(N) { return typeof N === "number" && isFinite(N); }
function h(N, O) { if (N == null || N === "") return O; var P = Number(String(N).replace(",", ".")); return isFinite(P) ? P : O; }
function i(N) { return Math.round(N * 1e3) / 1e3; }
function j(N) { return Math.round(N * 1e4) / 1e4; }
function k(N, O) { var P = h(N, null); return P == null ? null : O(P); }
var l = 128 * 1024, m = ["infContencao", "infContencaoApagar"];
function n(N) { return !!N && typeof N.op === "string" && m.indexOf(N.op) >= 0; }
function o(N, O) { var P = [], Q = e(N), R; for (R = 0; R + 1 < Q.length && P.length < O; R += 2) { var S = h(Q[R], NaN), T = h(Q[R + 1], NaN); if (g(S) && g(T)) P.push(i(S), i(T)); } return P; }
function p(N) {
N = N || {}; if (N.id == null) return null;
var O = e(N.p0), P = e(N.p1), Q = h(O[0], NaN), R = h(O[1], NaN), S = h(P[0], NaN), T = h(P[1], NaN);
if (![Q, R, S, T].every(g)) return null;
var U = { op: "infContencao", id: String(N.id), p0: [i(Q), i(R)], p1: [i(S), i(T)] };
if (f(N.nome)) U.nome = f(N.nome).slice(0, 80);
["eixoId"].forEach(function (ca) { if (N[ca] != null && N[ca] !== "") U[ca] = String(N[ca]).slice(0, 120); });
var V = h(N.estaca, NaN); if (g(V)) U.estaca = i(V);
U.perfilExist = o(N.perfilExist, 1200); U.perfilProj = o(N.perfilProj, 1200);
U.camadas = e(N.camadas).slice(0, 20).map(function (ca) { return { nome: f(ca && ca.nome).slice(0, 60), topo: k(ca && ca.topo, i), gamma: k(ca && ca.gamma, i), gsat: k(ca && ca.gsat, i), c: k(ca && ca.c, i), phi: k(ca && ca.phi, i) }; });
var W = N.agua || {}; U.agua = { modo: W.modo === "piezo" ? "piezo" : (W.modo === "ru" ? "ru" : "nenhum") }; if (U.agua.modo === "ru") U.agua.ru = k(W.ru, j); if (U.agua.modo === "piezo") U.agua.pts = o(W.pts, 400);
U.sobrecarga = e(N.sobrecarga).slice(0, 4).map(function (ca) { return { q: h(ca && ca.q, 0), x0: h(ca && ca.x0, NaN), x1: h(ca && ca.x1, NaN) }; }).filter(function (ca) { return ca.q > 0 && g(ca.x0) && g(ca.x1) && ca.x1 > ca.x0; }).map(function (ca) { return { q: i(ca.q), x0: i(ca.x0), x1: i(ca.x1) }; });
var X = h(N.fundo, NaN); if (g(X)) U.fundo = i(X);
U.metodo = N.metodo === "fellenius" ? "fellenius" : "bishop";
var Y = h(N.comprimento, NaN); if (g(Y) && Y > 0) U.comprimento = i(Math.min(Y, 5000));
if (N.premissas && typeof N.premissas === "object") { var Z = N.premissas, _ = {};
["fsTalude", "fsTomb", "fsDesliz", "fsGlobal", "gammaConcreto", "gammaGabiao", "deltaBase", "adesaoBase", "sigAdm", "delta", "circuloMin"].forEach(function (ca) { var da = h(Z[ca], NaN); if (g(da)) _[ca] = j(da); });
if (f(Z.fonteFS)) _.fonteFS = f(Z.fonteFS).slice(0, 200); if (Z.teoria === "coulomb") _.teoria = "coulomb"; if (Z.trinca === "nao" || Z.trinca === "agua") _.trinca = Z.trinca; U.premissas = _; }
if (N.muro && typeof N.muro === "object") { var $ = N.muro, aa = { tipo: ["gravidade", "flexao", "gabiao"].indexOf($.tipo) >= 0 ? $.tipo : "gravidade" };
["xPe", "cotaBase", "H", "B", "tc", "ar", "bp", "tb", "ts", "tsb", "D", "beta", "q", "passivoFator"].forEach(function (ca) { var da = h($[ca], NaN); if (g(da)) aa[ca] = i(da); });
aa.sentido = h($.sentido, 1) < 0 ? -1 : 1; if ($.passivo === true) aa.passivo = true; if ($.passivoNoTombamento === true) aa.passivoNoTombamento = true; if ($.desprezarCoesao === true) aa.desprezarCoesao = true; if ($.alinhar === "frente") aa.alinhar = "frente";
aa.degraus = e($.degraus).slice(0, 12).map(function (ca) { return { w: h(ca && ca.w, NaN), h: h(ca && ca.h, NaN) }; }).filter(function (ca) { return g(ca.w) && g(ca.h) && ca.w > 0 && ca.h > 0; }).map(function (ca) { return { w: i(ca.w), h: i(ca.h) }; });
U.muro = aa; }
if (N.precos && typeof N.precos === "object") { var ba = {}; ["corte", "aterro", "concreto", "gabiao"].forEach(function (ca) { var da = h(N.precos[ca], NaN); if (g(da) && da >= 0) ba[ca] = i(da); }); U.precos = ba; }
if (f(N.sondagemFuro)) U.sondagemFuro = f(N.sondagemFuro).slice(0, 80);
return U;
}
function q(N) { return { op: "infContencaoApagar", id: "ap" + String(N) + "-" + Date.now().toString(36), alvo: String(N) }; }
function r(N) {
if (!n(N)) return undefined;
var O; try { O = JSON.stringify(N).length; } catch (P) { return false; }
if (O > l || N.id == null) return false;
if (N.op === "infContencaoApagar") return N.alvo != null;
if (!Array.isArray(N.p0) || !Array.isArray(N.p1) || ![N.p0[0], N.p0[1], N.p1[0], N.p1[1]].every(g) || Math.abs(N.p0[0]) > 1e6 || Math.abs(N.p0[1]) > 1e6 || Math.abs(N.p1[0]) > 1e6 || Math.abs(N.p1[1]) > 1e6) return false;
if (!Array.isArray(N.perfilExist) || N.perfilExist.length % 2 || N.perfilExist.length > 1200 || N.perfilExist.some(function (P) { return !g(P); })) return false;
if (N.perfilProj != null && (!Array.isArray(N.perfilProj) || N.perfilProj.length % 2 || N.perfilProj.length > 1200)) return false;
if (N.camadas != null && (!Array.isArray(N.camadas) || N.camadas.length > 20)) return false;
if (N.nome != null && (typeof N.nome !== "string" || N.nome.length > 80)) return false;
if (N.muro != null && ["gravidade", "flexao", "gabiao"].indexOf(N.muro.tipo) < 0) return false;
return true;
}
function s(N) {
var O = {}, P = [];
e(N).forEach(function (R) {
if (!R || typeof R.op !== "string") return;
if (R.op === "infContencao" && R.id != null) { if (!O[R.id]) P.push(String(R.id)); O[R.id] = R; }
else if (R.op === "infContencaoApagar" && R.alvo != null) { delete O[R.alvo]; P = P.filter(function (S) { return S !== String(R.alvo); }); }
});
var Q = {}; return P.filter(function (R) { if (Q[R] || !O[R]) return false; Q[R] = 1; return true; }).map(function (R) { return O[R]; });
}
function t(N) {
var O = N.p1[0] - N.p0[0], P = N.p1[1] - N.p0[1], Q = Math.sqrt(O * O + P * P) || 1;
return { L: Q, ux: O / Q, uz: P / Q, nx: -P / Q, nz: O / Q, p0: N.p0, p1: N.p1 };
}
function u(N, O, P, Q) {
var R = P[0] - O[0], S = P[1] - O[1], T = Math.sqrt(R * R + S * S), U = Math.max(2, Math.min(600, Math.ceil(T / (Q || 1)))), V = [], W;
if (!(T > 0)) return V;
for (W = 0; W <= U; W++) { var X = T * W / U, Y = N(O[0] + R * W / U, O[1] + S * W / U); if (Y != null && isFinite(Y)) V.push(i(X), i(Y)); }
return V;
}
function v(N, O) {
var P = c(), Q = P.perfilDe(N), R = P.perfilDe(O); if (Q.n < 2 || R.n < 2) return { corte: 0, aterro: 0 };
var S = Q.X.concat(R.X).sort(function (ia, ja) { return ia - ja; }), T = Math.max(Q.xmin, R.xmin), U = Math.min(Q.xmax, R.xmax), V, W = 0, X = 0, Y = [];
S.forEach(function (ia) { if (ia >= T - 1e-9 && ia <= U + 1e-9 && (!Y.length || ia - Y[Y.length - 1] > 1e-9)) Y.push(ia); });
for (V = 0; V + 1 < Y.length; V++) {
var Z = P.yEm(Q, Y[V]), _ = P.yEm(Q, Y[V + 1]), $ = P.yEm(R, Y[V]), aa = P.yEm(R, Y[V + 1]), ba = Z - $, ca = _ - aa, da = Y[V + 1] - Y[V];
if (ba * ca >= 0) { var ea = (Math.abs(ba) + Math.abs(ca)) / 2 * da; if (ba + ca > 0) W += ea; else X += ea; }
else { var fa = Math.abs(ba) / (Math.abs(ba) + Math.abs(ca)), ga = Math.abs(ba) * fa * da / 2, ha = Math.abs(ca) * (1 - fa) * da / 2; if (ba > 0) { W += ga; X += ha; } else { X += ga; W += ha; } }
}
return { corte: W, aterro: X };
}
function w(N) { return e(N.perfilProj).length >= 4 ? N.perfilProj : N.perfilExist; }
function x(N) {
if (!N.muro) return []; var O = G(N), P = d(); if (!P || !g(h(O.gamma, NaN)) || !g(h(N.muro.xPe, NaN)) || !g(h(N.muro.cotaBase, NaN))) return [];
var Q = P.geometria(O, N.muro.beta || 0); if (!Q.ok) return []; var R = h(N.muro.xPe, 0), S = h(N.muro.cotaBase, 0), T = N.muro.sentido < 0 ? -1 : 1;
return Q.partes.filter(function (U) { return U.tipo === "muro"; }).map(function (U) { return { poly: U.poly.map(function (V) { return [R + T * V[0], S + V[1]]; }), gamma: h(O.gamma, null) }; });
}
function y(N, O) {
var P = d(), Q = c(); if (!N.muro || !P) return O; var R = G(N); if (!g(h(N.muro.xPe, NaN)) || !g(h(N.muro.cotaBase, NaN))) return O;
var S = P.geometria(R, N.muro.beta || 0); if (!S.ok || !e(S.contorno).length) return O;
var T = h(N.muro.xPe, 0), U = h(N.muro.cotaBase, 0), V = N.muro.sentido < 0 ? -1 : 1, W = Q.perfilDe(O), X = S.contorno.map(function (ea) { return [T + V * ea[0], U + ea[1]]; }), Y = X.map(function (ea) { return ea[0]; }), Z = Math.min.apply(null, Y), _ = Math.max.apply(null, Y), $, aa = [], ba = [], ca = [];
for ($ = 0; $ < W.n; $++) { if (W.X[$] < Z - 1e-9) aa.push([W.X[$], W.Y[$]]); else if (W.X[$] > _ + 1e-9) ba.push([W.X[$], W.Y[$]]); }
var da = V > 0 ? X : X.slice().reverse();
aa.concat(da, ba).forEach(function (ea) { ca.push(ea[0], ea[1]); }); return ca;
}
function z(N) { return N && N.trinca === "nao" ? null : "auto"; }
function A(N, O) {
var P = c(), Q = x(N), R = O || w(N); if (Q.length) R = y(N, R);
return P.modelo({ perfil: R, camadas: N.camadas, agua: N.agua, sobrecarga: N.sobrecarga, fundo: N.fundo, blocos: Q, tamanhoMinCirculo: N.premissas && N.premissas.circuloMin, trinca: z(N.premissas), trincaAgua: !!(N.premissas && N.premissas.trinca === "agua") });
}
function B(N, O) {
var P = c(), Q = A(N, O && O.perfil); O = O || {};
var R = { ok: false, M: Q, pendencias: Q.pendencias.slice(), avisos: [], metodo: N.metodo || "bishop" };
if (Q.pendencias.length) return R;
R.bishop = P.buscar(Q, "bishop", O.busca); R.fellenius = P.buscar(Q, "fellenius", O.busca);
var S = R[R.metodo]; R.ok = !!(S && S.ok);
if (!R.ok) { R.pendencias.push((S && S.motivo) || "análise sem resultado"); return R; }
R.FS = S.FS; var T = N.premissas || {}; R.fsMin = N.muro && g(T.fsGlobal) ? T.fsGlobal : (g(T.fsTalude) ? T.fsTalude : null); R.criterio = N.muro && g(T.fsGlobal) ? "global (com muro)" : "talude";
R.status = R.fsMin == null ? "pendente" : (S.FS >= R.fsMin ? "atende" : "abaixo");
if (R.fsMin == null) R.pendencias.push("pendente: FS mínimo exigido (premissa do projetista, com a fonte; a NBR 11682 não está na biblioteca).");
R.trinca = S.trinca || null;
if (T.trinca === "nao") R.avisos.push("Trinca de tração DESLIGADA pelo projetista: em solo coesivo e corte íngreme o FS sai maior que o real.");
else if (S.trinca && !O.busca) {
var U = A(N, O.perfil); U.trinca = 0; var V = P.buscar(U, R.metodo); R.fsSemTrinca = V.ok ? V.FS : null;
R.avisos.push("Trinca de tração de " + S.trinca.z.toFixed(2).replace(".", ",") + " m no topo" + (T.trinca === "agua" ? ", cheia d'água" : ", seca") + ": FS " + S.FS.toFixed(3).replace(".", ",") + (V.ok ? " (sem a trinca seria " + V.FS.toFixed(3).replace(".", ",") + ")" : "") + "." + (T.trinca === "agua" ? "" : " Se a trinca puder encher na chuva, analise também com ela cheia d'água."));
}
["bishop", "fellenius"].forEach(function (W) { if (R[W] && R[W].ok) R.avisos = R.avisos.concat(R[W].avisos.map(function (X) { return W + ": " + X; })); });
return R;
}
function C(N, O, P) {
var Q = c(), R = Q.perfilDe(N), S = [], T; if (R.n < 2) return S;
var U = Math.max(O, R.xmin), V = Math.min(P, R.xmax); if (V <= U) return S;
S.push(U, Q.yEm(R, U));
for (T = 0; T < R.n; T++) if (R.X[T] > U + 1e-9 && R.X[T] < V - 1e-9) S.push(R.X[T], R.Y[T]);
S.push(V, Q.yEm(R, V)); return S;
}
function D(N, O, P) {
var Q = c(), R = a.InfContSug || (typeof require === "function" ? (function () { try { return require("./infcontsug.js"); } catch (ja) { return null; } })() : null);
var S = Q.perfilDe(w(N)), T = Q.perfilDe(N.perfilExist), U = [], V = [], W = Math.min(S.n ? S.xmin : Infinity, T.n ? T.xmin : Infinity), X = Math.max(S.n ? S.xmax : -Infinity, T.n ? T.xmax : -Infinity);
if (!g(W) || !g(X)) return null;
[w(N), N.perfilExist].forEach(function (ja) { var ka = R && R.taludePrincipal && e(ja).length >= 4 ? R.taludePrincipal(ja) : null; if (ka) { U.push(ka.crista[0], ka.pe[0]); V.push(ka.crista[1], ka.pe[1]); } });
var Y = N.metodo === "fellenius" ? "fellenius" : "bishop", Z = O && O.ok ? O[Y] : null;
if (Z && Z.ok && Z.circulo) { U.push(Z.xa, Z.xb); V.push(Z.circulo.yLow); }
if (P && P._g) e(P._g.partes).forEach(function (ja) { ja.poly.forEach(function (ka) { U.push(ka[0]); V.push(ka[1]); }); });
if (!U.length) { var _ = S.Y.concat(T.Y); return { x0: W, x1: X, y0: Math.min.apply(null, _), y1: Math.max.apply(null, _), recortado: false }; }
var $ = Math.min.apply(null, U), aa = Math.max.apply(null, U), ba = Math.max(aa - $, 6), ca = 0.3 * ba + 2, da = Math.max(W, $ - ca), ea = Math.min(X, aa + ca);
var fa = []; [S, T].forEach(function (ja) { if (ja.n > 1) { fa.push(Q.yEm(ja, Math.max(ja.xmin, da)), Q.yEm(ja, Math.min(ja.xmax, ea))); ja.X.forEach(function (ka, la) { if (ka >= da && ka <= ea) fa.push(ja.Y[la]); }); } });
var ga = Math.max.apply(null, fa.concat(V)), ha = Math.min.apply(null, V.concat(fa)), ia = Math.max(ga - ha, 1);
return { x0: da, x1: ea, y0: ha - 0.15 * ia, y1: ga + 0.15 * ia, recortado: da > W + 1e-9 || ea < X - 1e-9 };
}
function E(N) {
var O = N.premissas || {}, P = N.muro || {}, Q = { cotaBase: P.cotaBase, camadas: N.camadas, beta: P.beta || 0, q: P.q || 0, nivelAgua: N.agua && N.agua.modo === "piezo" ? F(N, P) : null, X0: P.xPe || 0, fundoGlobal: N.fundo, trinca: O.trinca };
return Q;
}
function F(N, O) { var P = c(), Q = P.perfilDe(N.agua.pts); return Q.n ? P.yEm(Q, h(O.xPe, 0), true) : null; }
function G(N) { var O = N.muro, P = N.premissas || {}; if (!O) return null; var Q = {}, R; for (R in O) Q[R] = O[R]; Q.gamma = O.tipo === "gabiao" ? P.gammaGabiao : P.gammaConcreto; Q.deltaBase = P.deltaBase; Q.adesaoBase = P.adesaoBase; Q.sigAdm = P.sigAdm; Q.fsTomb = P.fsTomb; Q.fsDesliz = P.fsDesliz; Q.fsGlobal = P.fsGlobal; Q.delta = P.delta; Q.teoria = P.teoria; return Q; }
function H(N) {
var O = t(N), P = { tipo: "contencao", id: String(N.id), nome: f(N.nome) || "Contenção", ok: true, op: N, avisos: [], pendencias: [] };
var Q = w(N), R = c().perfilDe(Q); if (R.n < 2) { P.pendencias.push("pendente: perfil do terreno da seção."); }
var S = N.comprimento || null, T = { corteM2: 0, aterroM2: 0 }; if (e(N.perfilProj).length >= 4) { var U = v(N.perfilExist, N.perfilProj); T.corteM2 = U.corte; T.aterroM2 = U.aterro; }
P.quantitativos = { corteM2: i(T.corteM2), aterroM2: i(T.aterroM2), comprimento: S, corte: S ? i(T.corteM2 * S) : null, aterro: S ? i(T.aterroM2 * S) : null };
var V = { S: O, p0: N.p0, X: O.L, perfilExist: N.perfilExist, perfilProj: e(N.perfilProj).length >= 4 ? N.perfilProj : null, partes: [], comprimento: S };
if (N.muro) {
var W = G(N), X = d().geometria(W, N.muro.beta || 0);
if (!X.ok) { P.pendencias = P.pendencias.concat(X.pendencias); }
else {
var Y = h(W.cotaBase, NaN), Z = h(W.xPe, NaN), _ = W.sentido < 0 ? -1 : 1;
if (!g(Y) || !g(Z)) P.pendencias.push("pendente: posição do pé do muro (X) e cota da base.");
else {
V.partes = X.partes.filter(function (ba) { return ba.tipo === "muro"; }).map(function (ba) { return { tipo: ba.tipo, poly: ba.poly.map(function (ca) { return [Z + _ * ca[0], Y + ca[1]]; }) }; });
var $ = X.area, aa = null;
P.quantitativos.muro = { tipo: W.tipo, area: i($), H: X.H, B: X.B, concretoM3m: W.tipo === "gabiao" ? 0 : i($), gabiaoM3m: W.tipo === "gabiao" ? i($) : 0, formaM2m: W.tipo === "gabiao" ? 0 : i(X.forma) };
if (S) { P.quantitativos.muro.concreto = i(P.quantitativos.muro.concretoM3m * S); P.quantitativos.muro.gabiao = i(P.quantitativos.muro.gabiaoM3m * S); P.quantitativos.muro.forma = i(P.quantitativos.muro.formaM2m * S); }
V.muro = { xPe: Z, cotaBase: Y, sentido: _, tipo: W.tipo, B: X.B, H: X.H };
}
}
}
if (!S) P.avisos.push("Comprimento do trecho não informado: quantitativos só por metro e o 3D usa 10 m de largura de desenho.");
Object.defineProperty(P, "_g", { value: V, enumerable: false, writable: true, configurable: true }); P.ok = P.pendencias.length === 0; return P;
}
function I(N) { return s(N).map(function (O) { var P; try { P = H(O); } catch (Q) { P = { tipo: "contencao", id: String(O.id), nome: f(O.nome) || "Contenção", ok: false, avisos: ["Falha ao resolver a contenção: " + (Q && Q.message ? Q.message : Q)], pendencias: [] }; } P.op = O; return P; }); }
function J(N) {
var O = N.quantitativos || {}, P = [], Q = O.muro, R = O.comprimento;
function S(T, U, V) { if (V != null && V > 0) P.push({ item: T, unidade: U, quantidade: i(V), codigoSinapi: "", status: "pendente" }); }
S("Escavação / corte do terreno", "m³", O.corte != null ? O.corte : O.corteM2); S("Aterro / reaterro", "m³", O.aterro != null ? O.aterro : O.aterroM2);
if (Q) { S(Q.tipo === "gabiao" ? "Muro de gabião" : "Concreto do muro (" + (Q.tipo === "flexao" ? "flexão" : "ciclópico") + ")", "m³", R ? (Q.gabiao || Q.concreto) : (Q.gabiaoM3m || Q.concretoM3m)); S("Fôrma do muro", "m²", R ? Q.forma : Q.formaM2m); }
return P;
}
var K = {
nome: "infContencao", valida: r,
aplicar: function (N, O) { if (!n(N) || N.id == null || r(N) !== true) return false; if (O) (O.__contOps = O.__contOps || []).push(N); return true; },
fim: function (N, O) { if (!N || !O || !N.__contOps || !N.__contOps.length) return; try { O.contencoes = I(N.__contOps); } catch (P) { O.contencoes = []; } }
};
function L() {
var N = a.BimEdit || (typeof require === "function" ? (function () { try { return require("./bimedit.js"); } catch (P) { return null; } })() : null);
if (!N || !N.estender) return false;
N.estender(K);
var O = a.InfOps || (typeof require === "function" ? (function () { try { return require("./infops.js"); } catch (P) { return null; } })() : null);
if (O && O.registrar) O.registrar();
return true;
}
L();
var M = { VERSAO: 1, OPS: m, ehCont: n, opContencao: p, opApagar: q, valida: r, ultimas: s, secaoDe: t, perfilDoTerreno: u, areasEntre: v, perfilAnalise: w, perfilComMuro: y, janelaVista: D, recorte: C,
modeloDe: A, trincaDe: z, analisar: B, contexto: E, muroEfetivo: G, resolver: H, resolverTodas: I, linhas: J, registrar: L, LIMITE: l };
a.InfCont = M;
if (typeof module !== "undefined" && module.exports) module.exports = M;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
