/*RA:3736e17f6868a370ad738787331022bc:83bfffbd664c30bb21c201f35d62fe47*/
(function (a) {
"use strict";
function b(P, Q) {
if (a[P]) return a[P];
if (typeof require === "function") { try { return require(Q); } catch (R) { } }
return null;
}
function c() { return b("BimPintar", "./bimpintar.js"); }
function d() { return b("BimRevestCena", "./bimrevestcena.js"); }
function e() { return b("BimRevest", "./bimrevest.js"); }
function f(P, Q) { if (P == null || P === "") return Q; var R = Number(P); return isFinite(R) ? R : Q; }
function g(P) { return Array.isArray(P) ? P : []; }
function h(P) { return P == null ? "" : String(P); }
function i(P) { return (Math.round(f(P, 0) * 100) / 100).toFixed(2).replace(".", ","); }
function j(P) { var Q = String(Math.round(f(P, 0) * 1000) / 1000).replace(".", ","), R = Q.indexOf(","); return R < 0 ? Q + ",00" : (Q.length - R < 3 ? Q + "0" : Q); }
var k = 0.3;
function l(P, Q) {
return g(P && P.caixas).filter(function (R) { return R && String(R.id) === String(Q); })[0] || g(P && P.platibandas).filter(function (R) { return R && R.ok && String(R.id) === String(Q); })[0] || null;
}
function m(P, Q, R) { var S = false, T, U; for (T = 0, U = P.length - 1; T < P.length; U = T++) if (((P[T].z > R) !== (P[U].z > R)) && (Q < (P[U].x - P[T].x) * (R - P[T].z) / (P[U].z - P[T].z) + P[T].x)) S = !S; return S; }
function n(P, Q, R) { return m(P.contorno, Q, R) && !g(P.furos).some(function (S) { return S && S.length > 2 && m(S, Q, R); }); }
function o(P, Q, R) {
if (!Q || !Q.o || !Q.d || Math.abs(Q.d.y) < 1e-6) return null;
var S = Q.d.y < 0, T = null, U = R && isFinite(R.dist) ? R.dist : Infinity;
g(P && P.ambientes).forEach(function (W) {
var X = W && W.calc; if (!X || !X.contorno || X.contorno.length < 3) return;
var Y = S ? f(X.base, 0) : f(X.topo, NaN); if (!isFinite(Y)) return;
var Z = (Y - Q.o.y) / Q.d.y; if (!(Z > 1e-6)) return;
var _ = Q.o.x + Q.d.x * Z, $ = Q.o.z + Q.d.z * Z, aa = Z <= U + 1e-3 && n(X, _, $);
if (!aa && R && R.p && Math.abs(f(R.p.y, 1e9) - Y) <= k && n(X, f(R.p.x, 0), f(R.p.z, 0))) { aa = true; Z = U; _ = R.p.x; $ = R.p.z; }
if (aa && (!T || Z < T.t)) T = { a: W, t: Z, p: { x: _, y: Y, z: $ } };
});
if (!T) return null;
var V = S ? d().parteNoPonto(T.a, T.p.x, T.p.z) : "";
return { tipo: "ambiente", id: T.a.id, campo: S ? "acabPiso" : "acabForro", caixa: T.a, p: T.p, camada: V, face: S ? "topo" : "fundo" };
}
function p(P, Q, R) {
var S = g(P && P.familias).filter(function (aa) { return aa && aa.host && String(aa.id) === String(Q.id); })[0], T = S ? l(P, S.host.id) : null; if (!T || T.tipo !== "parede") return null;
var U = b("BimArq", "./bimarq.js"), V = U && !T.arco ? U.frameDe(T) : null, W = R && R.o, X = R && R.d, Y = Q.p, Z, _, $;
if (V && W && X) {
Z = U.aLocal(V, W.x, W.z); _ = U.aLocal(V, W.x + X.x, W.z + X.z); $ = ((Z[1] >= 0 ? 1 : -1) * V.t / 2 - Z[1]) / (_[1] - Z[1]);
if (isFinite($) && $ > 0) Y = { x: W.x + X.x * $, y: W.y + X.y * $, z: W.z + X.z * $ };
}
return { id: T.id, p: Y, dist: Q.dist, vao: S.id };
}
function q(P, Q, R, S) {
if (Q && Q.id != null && !l(P, Q.id)) Q = p(P, Q, R) || Q;
var T = c(), U = Q && Q.id != null ? l(P, Q.id) : null, V = U ? T.tipoDe(U) : null, W = (V && T.FACES[V]) || [];
var X = U && W.length ? T.faceDoPonto(U, Q.p) : null, Y = !!X && V !== "parede" && T.alturaDaFace(U, X.face) == null;
if (!X || Y) { var Z = o(P, R, Q); if (Z && (!X || (S && S.comodo))) return Z; }
if (!U) return { erro: "Aponte para uma parede, muro, piso, laje, pilar ou viga criada no OrçaPRO." };
if (!X) return { erro: (V === "pilar" || V === "viga") && U.material === "aco" ? "Pilar e viga de aço têm acabamento próprio: use Metálica, Acabamento." : "Esta peça não recebe revestimento. Aponte para parede, muro, piso, laje, pilar ou viga." };
return { tipo: V, id: U.id, face: X.face, regiao: X.regiao || 0, camada: X.camada || "", h: X.h, u: X.u, caixa: U, p: Q.p, vao: Q.vao != null ? Q.vao : null };
}
function r(P, Q, R, S, T) {
var U = l(P, Q); if (U) return { tipo: c().tipoDe(U), id: U.id, face: R, regiao: T || 0, camada: S || "", caixa: U };
var V = g(P && P.ambientes).filter(function (W) { return W && String(W.id) === String(Q); })[0];
return V ? { tipo: "ambiente", id: V.id, campo: R === "fundo" ? "acabForro" : "acabPiso", caixa: V, camada: R === "fundo" ? "" : (S || ""), face: R === "fundo" ? "fundo" : "topo" } : null;
}
function s(P) { return P && P.tipo === "ambiente" && P.camada ? d().partesDe(P.caixa).filter(function (Q) { return String(Q.id) === String(P.camada); })[0] || null : null; }
function t(P) {
return d().partesDe(P).map(function (Q) { var R = { id: String(Q.id), material: h(Q.material) }; ["forma", "rev", "codigo"].forEach(function (S) { if (Q[S]) R[S] = h(Q[S]); }); return R; });
}
function u(P) { return P ? JSON.stringify(e().compacta(P)) : null; }
function v(P, Q, R) {
var S = R || {}; S.partesPiso = Q.length ? Q : null;
return { op: "ajustarAmbiente", id: P, campos: S };
}
function w(P, Q) {
var R = t(P.caixa), S = -1, T; R.forEach(function (W, X) { if (W.id === String(P.camada)) S = X; });
if (S < 0) return { erro: "Esta parte do piso não está mais no modelo." };
var U = R[S];
if (Q.material != null) U.material = h(Q.material);
for (T in { forma: 1, codigo: 1 }) if (Q.hasOwnProperty(T)) { if (Q[T]) U[T] = h(Q[T]); else delete U[T]; }
if (Q.hasOwnProperty("rev")) { var V = u(Q.rev); if (V) U.rev = V; else delete U.rev; }
if (U.forma && !b("BimDelimita", "./bimdelimita.js").valida(U.forma)) return { erro: "O contorno não pôde ser lido. Refaça a forma." };
if (Q.topo != null) { R.splice(S, 1); if (Q.topo) R.push(U); else R.unshift(U); }
return { op: v(P.id, R), camada: U.id };
}
function x(P, Q, R, S) {
if (!P || P.erro || P.tipo !== "ambiente" || P.campo !== "acabPiso" || P.camada) return { erro: "Delimitar uma parte vale para o piso de um cômodo." };
var T = h(P.caixa.acabPiso).trim(); if (!T) return { erro: "Ponha antes o revestimento no piso." };
var U = t(P.caixa); if (U.length >= 12) return { erro: "Este cômodo já tem 12 partes de piso: apague uma antes." };
var V = {}, W = 1, X; U.forEach(function (aa) { V[aa.id] = 1; }); while (V["pp" + W]) W++; X = "pp" + W;
var Y = { id: X, material: T }, Z = P.caixa.params && P.caixa.params[d().PARAM.acabPiso], _ = d().volumeDoComodo(P.caixa, "acabPiso");
if (_ && Z) Y.rev = typeof Z === "string" ? Z : JSON.stringify(Z);
if (R) Y.codigo = String(R).slice(0, 24);
Q = Q || {}; var $ = {}; $[d().PARAM.acabPiso] = Q.rev || null;
U.push(Y);
return { op: v(P.id, U, { acabPiso: Q.material || null, params: $ }), camada: X, onde: "numa parte do piso de " + y(P.caixa) };
}
function y(P) { return h(P && P.nome).trim() || "ambiente"; }
function z(P, Q) {
if (!P) return "";
if (P.tipo === "ambiente") return (P.camada ? "numa parte do piso de " : (P.campo === "acabPiso" ? "no piso de " : "no teto de ")) + y(P.caixa);
var R = "na " + h(c().ROTULO_FACE[P.face] || "face").toLowerCase(), S = Q && f(Q.de, 0) > 0 ? Q.de : null, T = Q && Q.ate != null ? Q.ate : null;
if (/^na (fundo|lateral|cabeceira)/.test(R)) R = R.replace(/^na fundo/, "no fundo");
if (Q && Q.forma) return R + ", só no contorno delimitado";
return R + (S != null && T != null ? ", de " + j(S) + " a " + j(T) + " m" : (T != null ? ", até " + j(T) + " m" : (S != null ? ", de " + j(S) + " m ao topo" : "")));
}
function A(P) {
if (!P || P.erro) return null;
if (P.tipo === "ambiente" && P.camada) {
var Q = s(P), R = Q ? d().revDaParte(Q) : null;
return Q ? { material: h(Q.material), codigo: h(Q.codigo), rev: R ? e().receita(R) : null, forma: h(Q.forma), de: null, ate: null, parte: true } : null;
}
if (P.tipo === "ambiente") { var S = h(P.caixa[P.campo]).trim(), T = d().volumeDoComodo(P.caixa, P.campo); return S ? { material: S, codigo: "", rev: T ? e().receita(T.rev) : null } : null; }
var U = P.camada && P.caixa.revests ? P.caixa.revests[P.face + "|" + P.camada] : null, V = {}, W;
if (U) { for (W in U) V[W] = U[W]; return V; }
U = P.caixa.pinturas ? P.caixa.pinturas[P.face + "|" + (P.regiao || 0)] : null; if (!U) return null;
V = { material: U.material, codigo: U.codigo || "", rev: null, regiao: P.regiao || 0 };
var X = g(P.caixa.divFaces && P.caixa.divFaces[P.face]); if (P.regiao > 0) V.de = X[P.regiao - 1]; if (P.regiao < X.length) V.ate = X[P.regiao];
return V;
}
function B(P, Q, R) {
var S = l(P, Q), T = (S && S.revests) || {}, U = "", V = -Infinity; Object.keys(T).forEach(function (W) { var X = W.split("|"), Y = f(T[W].ordem, 0); if (X[0] === R && Y >= V) { V = Y; U = X[1]; } }); return U;
}
function C(P, Q, R) {
var S = {}, T = {}; S[P.campo] = Q; T[d().PARAM[P.campo]] = R ? JSON.stringify(e().compacta(R)) : null; S.params = T;
return { op: "ajustarAmbiente", id: P.id, campos: S };
}
function D(P, Q, R, S) {
if (!P || P.erro) return { erro: (P && P.erro) || "Aponte para a face que vai receber o material." };
if (!Q || !h(Q.material).trim()) return { erro: "Escolha antes o revestimento." };
R = R || {};
if (P.tipo === "ambiente" && P.camada) { var T = w(P, { material: Q.material, codigo: Q.codigo || "", rev: Q.rev || null }); if (T.erro) return T; T.trocou = true; T.onde = z(P); return T; }
if (P.tipo === "ambiente") return { op: C(P, Q.material, Q.rev), camada: "", trocou: !!h(P.caixa[P.campo]).trim(), onde: z(P) };
var U = c().opAplicar(P.caixa, P.face, Q, { regiao: P.regiao, camada: P.camada, de: R.de, ate: R.ate }, S); if (U.erro) return U;
U.onde = z(P, U.op); return U;
}
function E(P, Q, R) {
var S = A(P), T; if (!S) return { erro: "Não há revestimento nesta face para mudar." };
for (T in (Q || {})) S[T] = Q[T];
if (P.tipo === "ambiente" && P.camada) { var U = w(P, Q || {}); if (U.erro) return U; U.onde = z(P); return U; }
if (P.tipo === "ambiente") return { op: C(P, S.material, S.rev), camada: "", onde: z(P) };
var V = c().opDelimitar(P.caixa, P.face, { camada: P.camada || null, regiao: P.camada ? null : (P.regiao || 0), material: S.material, codigo: S.codigo, rev: S.rev, de: S.de, ate: S.ate, forma: S.forma, topo: S.topo }, R); if (V.erro) return V;
V.onde = z(P, V.op.op === "lote" ? V.op.ops[1] : V.op); return V;
}
function F(P) {
if (!A(P)) return { erro: "Não há pintura nem revestimento neste ponto." };
if (P.tipo === "ambiente" && P.camada) return { op: v(P.id, t(P.caixa).filter(function (T) { return T.id !== String(P.camada); })) };
if (P.tipo === "ambiente") { var Q = {}, R = {}; Q[P.campo] = null; R[d().PARAM[P.campo]] = null; Q.params = R; return { op: { op: "ajustarAmbiente", id: P.id, campos: Q } }; }
var S = { op: "removerPintura", id: P.id, face: P.face, regiao: P.camada ? c().REG_APLIC : (P.regiao || 0) }; if (P.camada) S.camada = P.camada; return { op: S };
}
function G(P, Q, R, S, T) {
S = S || {}; if (!P || P.erro) return { erro: (P && P.erro) || "" };
var U = d(), V = c(), W, X = 0, Y;
if (P.tipo === "ambiente" && P.camada) {
Y = T ? E(P, Q) : D(P, Q, R); if (Y.erro) return Y;
var Z = H(P.caixa, Y.op.campos.partesPiso), _ = U.areasDoPiso(Z);
if (!_) return { erro: "O cômodo não está fechado: confira as paredes em volta." };
_.partes.forEach(function (da) { if (da.id === String(P.camada)) X = da.area; });
W = U.trechos({ ambientes: [Z] }, {}, { ralos: S.ralos }).filter(function (da) { return da.camada === String(P.camada); });
} else if (P.tipo === "ambiente") {
W = U.planoDoComodo(P.caixa, P.campo, S.ralos); if (!W) return { erro: "O cômodo não está fechado: confira as paredes em volta." };
W.limites = P.campo === "acabPiso" && U.partesDe(P.caixa).length ? U.regioesDoPiso(P.caixa, W).resto : [];
X = e().regiao(W.poli, W.furos, W.limites).area; W = [W]; Y = { onde: z(P) };
} else {
Y = T ? E(P, Q, M) : D(P, Q, R, M); if (Y.erro) return Y;
var $ = Y.op.op === "lote" ? Y.op.ops[1] : Y.op, aa = V.simular(P.caixa, $); if (!aa) return { erro: "Não deu para aplicar aqui." };
var ba = P.tipo === "platibanda" ? { platibandas: [aa.c] } : { caixas: [aa.c] }, ca = S.vaos && S.vaos[P.id] ? S.vaos[P.id].aceitos : null;
W = U.trechos(ba, S.vaos, { ralos: S.ralos }).filter(function (da) { return da.face === P.face && da.camada === aa.camada; });
U.aplicacoes(aa.c, ca, { ralos: S.ralos }).forEach(function (da) { if (da.face === P.face && da.camada === aa.camada) X += da.area; });
}
W.forEach(function (da) { da.rev = U.PELE; if (!da.semente) da.semente = 1; });
return { trechos: W, area: X, onde: Y.onde };
}
function H(P, Q) { var R = {}, S; for (S in P) R[S] = P[S]; if (Q && Q.length) R.partesPiso = Q; else delete R.partesPiso; return R; }
function I(P, Q) {
var R = d(), S = b("BimDelimita", "./bimdelimita.js"), T = A(P), U = P.caixa, V, W, X = -1, Y = { cheia: null, abaixo: [], acima: [] }; if (!T) return null;
V = R.planoDoComodo(U, "acabPiso", Q.ralos); if (!V) return null;
W = t(U); W.forEach(function (ha, ia) { if (ha.id === String(P.camada)) X = ia; }); if (X < 0) return null;
function Z(ha) { return R.trechos({ ambientes: [ha] }, {}, { ralos: Q.ralos }).filter(function (ia) { return ia.face === "topo"; }); }
var _ = {}, $; for ($ in W[X]) if ($ !== "forma") _[$] = W[X][$];
var aa = H(U, [_]); delete aa.acabPiso; Y.cheia = Z(aa)[0]; if (!Y.cheia) return null;
var ba = H(U, []), ca = h(U.acabPiso).trim();
if (ca) { var da = Z(ba)[0]; if (!da) { da = R.planoDoComodo(U, "acabPiso", Q.ralos); da.limites = []; da.id = U.id; da.face = "topo"; da.material = ca; da.liso = true; da.rev = R.PELE; da.semente = 1; da.n = 0; } da.camada = ""; da.base = true; Y.abaixo.push(da); }
W.forEach(function (ha, ia) { if (ia === X) return; var ja = H(U, [ha]); delete ja.acabPiso; var ka = Z(ja)[0]; if (ka) Y[ia < X ? "abaixo" : "acima"].push(ka); });
var ea = [Infinity, Infinity, -Infinity, -Infinity];
V.poli.forEach(function (ha) { ea[0] = Math.min(ea[0], ha[0]); ea[1] = Math.min(ea[1], ha[1]); ea[2] = Math.max(ea[2], ha[0]); ea[3] = Math.max(ea[3], ha[1]); });
function fa(ha) { return ha.map(function (ia) { return [ia[0] - ea[0], ia[1] - ea[1]]; }); }
var ga = { ax: -ea[0], bx: 1, ay: -ea[1], by: 1 };
return { larg: ea[2] - ea[0], alt: ea[3] - ea[1], caixa: [0, 0, ea[2] - ea[0], ea[3] - ea[1]], mapa: ga, poli: fa(V.poli), furos: V.furos.map(fa), trechos: Y, dx: ea[0], dy: ea[1], y0: 0, L: 0,
plano: true, comodo: true, curva: false, M: Y.cheia.M, tinta: "", formas: S.levar(T.forma ? S.ler(T.forma) || [] : [], ga), de: null, ate: null };
}
function J(P, Q, R) {
R = R || {}; if (Q && !Q.erro && Q.tipo === "ambiente") return Q.camada ? I(Q, R) : null;
if (!Q || Q.erro || Q.tipo === "platibanda") return null;
var S = d(), T = c(), U = b("BimDelimita", "./bimdelimita.js"), V = A(Q), W = R.vaos && R.vaos[Q.id] ? R.vaos[Q.id].aceitos : null, X, Y, Z, _, $; if (!V) return null;
X = S.baseDaFace(Q.caixa, Q.face, Q.tipo === "parede" ? W : { ralos: R.ralos }); if (!X) return null; Z = X.m; Y = Z.plano ? 1 : X.s;
_ = E(Q, { forma: null, de: null, ate: null }, M); if (_.erro) return null; $ = T.simular(Q.caixa, _.op.op === "lote" ? _.op.ops[1] : _.op); if (!$) return null;
var aa = $.camada, ba = {}, ca = {}, da, ea = { cheia: null, abaixo: [], acima: [] }; g(Q.caixa.uniao && Q.caixa.uniao.juntas).forEach(function (qa) { ca[qa.com] = 1; });
function fa(qa) {
var ra = {}, sa; for (sa in $.c) ra[sa] = $.c[sa]; ra.revests = {};
for (sa in $.c.revests) if (sa.split("|")[0] === Q.face && qa(sa.split("|")[1])) ra.revests[sa] = $.c.revests[sa];
return S.trechos({ caixas: g(P && P.caixas).filter(function (ta) { return ta && ca[ta.id]; }).concat([ra]) }, R.vaos, { ralos: R.ralos }).filter(function (ta) { return ta.id === Q.id && ta.face === Q.face; });
}
for (da in $.c.revests) if (da.split("|")[0] === Q.face) ba[da.split("|")[1]] = f($.c.revests[da].ordem, 0);
ea.cheia = fa(function (qa) { return qa === aa; })[0]; if (!ea.cheia) return null;
fa(function (qa) { return qa !== aa; }).forEach(function (qa) { ea[ba[qa.camada] < ba[aa] ? "abaixo" : "acima"].push(qa); });
var ga = Z.plano ? 1 : f(Z.k, 1), ha = [Infinity, Infinity, -Infinity, -Infinity], ia = Z.plano ? 0 : f(Z.y0, 0), ja, ka, la, ma;
X.poli.forEach(function (qa) { ha[0] = Math.min(ha[0], qa[0]); ha[1] = Math.min(ha[1], qa[1]); ha[2] = Math.max(ha[2], qa[0]); ha[3] = Math.max(ha[3], qa[1]); });
if (Z.plano) {
la = ha[0]; ja = function (qa) { return qa - ha[0]; }; ka = function (qa) { return qa - ha[1]; };
ma = { ax: Z.dx - ha[0], bx: 1, ay: Z.dy - ha[1], by: Z.vira ? -1 : 1 };
} else {
la = -f(Z.L, 0) / 2 * ga; ja = function (qa) { return Y > 0 ? qa - la : -la - qa; }; ka = function (qa) { return qa - ia; };
ma = { ax: Y > 0 ? 0 : -2 * la, bx: Y > 0 ? ga : -ga, ay: 0, by: 1 };
}
function na(qa) { var ra = qa.map(function (sa) { return [ja(sa[0]), ka(sa[1])]; }); return !Z.plano && Y < 0 ? ra.reverse() : ra; }
var oa = na(X.poli), pa = [Infinity, Infinity, -Infinity, -Infinity]; oa.forEach(function (qa) { pa[0] = Math.min(pa[0], qa[0]); pa[1] = Math.min(pa[1], qa[1]); pa[2] = Math.max(pa[2], qa[0]); pa[3] = Math.max(pa[3], qa[1]); });
return { larg: pa[2] - pa[0], alt: pa[3] - pa[1], caixa: pa, mapa: ma, poli: oa, furos: X.furos.map(na), trechos: ea, dx: la, dy: Z.plano ? ha[1] : 0, y0: ia, L: Z.plano ? 0 : -2 * la, plano: !!Z.plano, curva: !!X.W, M: ea.cheia.M, tinta: K(Q),
formas: U.levar(U.ler(V.forma) || [], ma), de: V.de != null ? V.de : null, ate: V.ate != null ? V.ate : null };
}
function K(P) { var Q = P.caixa.pinturas ? P.caixa.pinturas[P.face + "|0"] : null; return Q ? h(Q.material) : ""; }
function L(P, Q) { var R = b("BimDelimita", "./bimdelimita.js"); return R.escrever(R.levar(P, R.inverso(Q))); }
function M(P) { return P + "Previa"; }
function N(P) { return i(P.area) + " m² " + P.onde; }
var O = { opParte: x, alvo: q, alvoDe: r, comodo: o, dados: A, camadaDe: B, op: D, refazer: E, remover: F, previa: G, frente: J, formaDe: L, rotulo: z, etiqueta: N, peca: l, m2: i, mt: j };
if (typeof module !== "undefined" && module.exports) module.exports = O;
a.BimAplicar = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
