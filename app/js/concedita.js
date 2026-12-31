/*RA:b679fd8c3123154778ae139f8028a184:3b4529dd19d20c7d10dbe7b9caf05a77*/
(function (a) {
"use strict";
function b(P, Q) { return a[P] || (typeof require === "function" ? require(Q) : null); }
function c() { return b("ConcViga", "./concviga.js"); }
function d() { return b("ConcPilar", "./concpilar.js"); }
function e() { return b("ConcDetalhe", "./concdetalhe.js"); }
function f(P) { return Array.isArray(P) ? P : []; }
function g(P) { var Q = {}, R; for (R in P || {}) Q[R] = P[R]; return Q; }
function h(P, Q) { return (Math.round(P * Math.pow(10, Q)) / Math.pow(10, Q)).toFixed(Q).replace(".", ","); }
function i(P, Q) { return f(P.an && P.an.modelo && P.an.modelo.barras).filter(function (R) { return R.id === Q; })[0] || {}; }
function j(P) {
var Q = [];
if (!P || !P.an) return Q;
var R = (P.an.modelo && P.an.modelo.pecas) || {};
f(P.dv && P.dv.vigas).forEach(function (S) {
f(S.tramos).forEach(function (T, U) {
if (!T.ok || !T.e || !T.entrada) return;
var V = (R.vigas || {})[i(P, T.id).peca] || {}, W = S.marca || V.marca || T.id, X = T.entrada;
Q.push({ ref: "v:" + T.id, tipo: "viga", v: S, t: T, i: U, sig: [Math.round(X.bw), Math.round(X.h), Math.round(X.L)].join("x"),
rotulo: "Viga " + W + (S.tramos.length > 1 ? ", tramo " + (U + 1) : "") + " (" + h(X.bw, 0) + " × " + h(X.h, 0) + ", L = " + h(X.L / 100, 2) + " m)" });
});
});
f(P.dp && P.dp.pilares).forEach(function (S, T) {
if (!S.ok || !S.e || !S.secao) return;
var U = S.lance && S.lance.L != null ? S.lance.L : i(P, S.id).L;
Q.push({ ref: "p:" + S.id, tipo: "pilar", q: S, i: T, sig: [Math.round(S.secao.hx), Math.round(S.secao.hy), Math.round((U || 0) * 100)].join("x"),
rotulo: "Pilar " + (S.marca || S.id) + (S.lance ? ", de " + h(S.lance.base, 2) + " a " + h(S.lance.topo, 2) + " m" : "") + " (" + h(S.secao.hx, 0) + " × " + h(S.secao.hy, 0) + ")" });
});
return Q;
}
function k(P, Q) { return j(P).filter(function (R) { return R.ref === Q; })[0] || null; }
function l(P) { return j(P).map(function (Q) { return { ref: Q.ref, tipo: Q.tipo, rotulo: Q.rotulo }; }); }
function m(P, Q, R) {
if (P.tipo === "viga") return c().dimensionarTramo(P.t.e, { fixo: Q });
var S = g(P.q.opcUsada); S.fixo = Q; delete S.fatiado; if (R) S.fatias = R;
var T = d().dimensionarPilar(P.q.e, S);
["lance", "marca"].forEach(function (U) { if (P.q[U] !== undefined) T[U] = P.q[U]; });
return T;
}
function n(P, Q, R) {
var S = P.projeto && P.projeto.caa, T;
if (Q.tipo === "viga") { T = e().detalharDeAnalise(P.an, { vigas: [{ id: Q.v.id, marca: Q.v.marca, tramos: [R] }] }, { pilares: [] }, [], { caa: S }); return T.vigas[0] || null; }
T = e().detalharDeAnalise(P.an, { vigas: [] }, { pilares: [R] }, [], { caa: S }); return T.pilares[0] || null;
}
function o(P, Q) {
var R = P.tipo === "viga" ? f(Q.verificacoes) : f(Q.verificacoesFixo);
return R.map(function (S) { return { nome: S.nome, valor: S.valor }; });
}
function p(P, Q) {
return f(P && P.falhas).filter(function (R) { return !f(Q && Q.falhas).some(function (S) { return S.nome === R.nome && S.valor >= R.valor - 1e-9; }); });
}
function q(P) { return !!(P && P.ok !== false && P.atende !== false); }
function r(P, Q, R) {
var S = k(P, Q);
if (!S) return { ok: false, motivo: "Essa peça não está no último Calcular. Calcule a estrutura de novo." };
var T = m(S, R), U = T.ok === false ? null : n(P, S, T);
var V = S.tipo === "viga" ? S.t : S.q, W = n(P, S, V);
if (T.ok === false) return { ok: false, motivo: T.motivo || "O motor não fechou com esses ferros.", peca: S, auto: { res: V, det: W } };
var X = o(S, T), Y = p(U, W).filter(function (Z) { return !X.some(function (_) { return _.nome === Z.nome; }); });
return { ok: true, peca: S, res: T, det: U, atende: q(T) && !!U && U.ok && !Y.length, verificacoes: X.concat(Y), avisosDet: f(U && U.falhas).map(function (Z) { return Z.nome + " = " + h(Z.valor, 2) + " (> 1)" + (Y.indexOf(Z) < 0 ? ": já é assim no automático; alargue o apoio ou use bitola menor." : "."); }), auto: { res: V, det: W } };
}
var s = [8, 10, 12.5, 16, 20], t = [30, 25, 22.5, 20, 17.5, 15, 12.5, 10, 7.5];
function u(P, Q) {
var R = [], S = 0;
Q.posicoes.forEach(function (T) { if (R.indexOf(T.phi) < 0) R.push(T.phi); S += T.qtd || 0; });
return { fixo: P, kg: Q.tabela.totalKg, bitolas: R.sort(function (T, U) { return T - U; }), nPos: Q.posicoes.length, nBarras: S };
}
function v(P) { return function (Q, R) { for (var S = 0; S < P.length; S++) { var T = P[S](Q), U = P[S](R); if (Math.abs(T - U) > 1e-6) return T - U; } return 0; }; }
function w(P) { return P.kg; }
function x(P) { return P.bitolas.length; }
function y(P) { return P.nPos; }
function z(P) { return P.nBarras; }
var A = [
["economica", "Menos aço", [w, x, y], function (P, Q) { return P.kg < Q.kg - 0.05; }],
["bitolas", "Poucas bitolas", [x, w, y], function (P, Q) { return x(P) < x(Q) || (x(P) === x(Q) && P.kg < Q.kg - 0.05); }],
["facil", "Mais fácil de armar", [y, z, w], function (P, Q) { return P.nPos < Q.nPos || (P.nPos === Q.nPos && P.nBarras < Q.nBarras); }]];
function B(P, Q) { return Math.abs(P.kg - Q.kg) < 0.005 && P.nPos === Q.nPos && P.nBarras === Q.nBarras && P.bitolas.join() === Q.bitolas.join(); }
function C(P, Q) {
var R = Q.filter(function (T) { return T.kg <= 1.15 * P.kg + 0.05; });
var S = [{ id: "auto", nome: "Automático", fixo: null, kg: P.kg, bitolas: P.bitolas, nPos: P.nPos, nBarras: P.nBarras }];
A.forEach(function (T) {
var U = R.filter(function (X) { return T[3](X, P); }).sort(v(T[2])), V;
for (V = 0; V < U.length; V++) {
if (S.some(function (X) { return B(X, U[V]); })) continue;
var W = g(U[V]); W.id = T[0]; W.nome = T[1]; S.push(W); return;
}
});
return S;
}
function D(P, Q, R) {
var S = [], T = [];
function U(W, X) {
for (var Y = 2; Y <= 5; Y++) { var Z = {}; W.forEach(function (_) { Z[_] = { n: Y, phi: X }; }); if (P(Z)) return Y; }
return 0;
}
function V(W, X) {
for (var Y = 0; Y < t.length; Y++) { var Z = { phi: W, s: t[Y] }; if (X) { if (t[Y] < X) return 0; Z.sPontas = X; } if (P({ estribo: Z })) return t[Y]; }
return 0;
}
[5, 6.3, 8].forEach(function (W) {
if (S.length >= 4) return;
var X = V(W); if (!X) return;
S.push({ phi: W, s: X });
var Y = V(W, X);
S.push(Y > X ? { phi: W, s: Y, sPontas: X, zonas: true } : { phi: W, s: X, repetido: true });
});
s.forEach(function (W) {
var X = {}, Y = U(["positivo"], W); if (!Y) return;
X.positivo = { n: Y, phi: W };
for (var Z = 0; Z < R.length; Z++) { var _ = U(R[Z], W); if (!_) return; R[Z].forEach(function ($) { X[$] = { n: _, phi: W }; }); }
S.forEach(function ($) {
if ($.repetido) return;
var aa = Math.max($.phi > 6.3 ? 8 : 6.3, 6.3);
(W === aa ? [aa] : [aa, W]).forEach(function (ba) {
if (ba < $.phi) return;
var ca = g(X); ca.porta = { n: 2, phi: ba }; ca.estribo = { phi: $.phi, s: $.s }; if ($.sPontas) ca.estribo.sPontas = $.sPontas;
var da = Q(ca); if (da) T.push(da);
});
});
});
return T;
}
function E(P, Q, R) {
var S = [], T = (P.q.armadura && P.q.armadura.AsEf) || 0;
[10, 12.5, 16, 20].forEach(function (U) {
var V = null, W = [], X, Y, Z, _ = Math.PI * U * U / 400;
for (X = 0; X <= 3; X++) for (Y = 0; Y <= 3; Y++) {
var $ = (4 + 2 * (X + Y)) * _;
if ($ >= 0.5 * T && $ <= 2 * T + 4 * _) W.push({ nx: X, ny: Y, phi: U });
}
W.sort(function (ca, da) { return (ca.nx + ca.ny) - (da.nx + da.ny) || Math.abs(ca.nx - ca.ny) - Math.abs(da.nx - da.ny); });
for (Z = 0; Z < W.length && !V; Z++) if (Q(W[Z])) V = W[Z];
if (!V) return;
var aa = Math.min(20, P.q.secao.hx, P.q.secao.hy, 1.2 * U), ba = t.filter(function (ca) { return ca <= aa + 1e-9; })[0];
if (!ba) return;
[5, 6.3].forEach(function (ca) { var da = g(V); da.phiT = ca; da.s = ba; var ea = R(da); if (ea) S.push(ea); });
});
return S;
}
function F(P, Q) {
var R = k(P, Q);
if (!R) return { ok: false, motivo: "Essa peça não está no último Calcular. Calcule a estrutura de novo." };
var S = R.tipo === "viga" ? R.t : R.q, T = n(P, R, S);
if (!q(S) || !T || !T.ok) return { ok: false, motivo: "Essa peça não atende nem no automático: mude a seção e calcule de novo." };
function U(Z) { return q(m(R, Z, 24)); }
function V(Z) { var _ = m(R, Z, 60); if (!q(_)) return null; var $ = n(P, R, _); return $ && $.ok && !p($, T).length ? u(Z, $) : null; }
var W;
if (R.tipo === "viga") { var X = R.t.trechos, Y = []; if (X.negEsq && X.negEsq.barras) Y.push(["negEsq"]); if (X.negDir && X.negDir.barras) Y.push(["negDir"]); W = D(U, V, Y); }
else W = E(R, U, V);
return { ok: true, opcoes: C(u(null, T), W) };
}
function G(P) {
return P.nome + ": " + h(P.kg, 1) + " kg, bitolas " + P.bitolas.map(function (Q) { return h(Q, Q % 1 ? 1 : 0); }).join(" e ") + ", " + P.nPos + " posições";
}
function H() { var P = a.Gestao; return String((P && P._bimSel) || "geral"); }
function I(P) { return "orcapro:conc:ferros:" + (P || "geral"); }
function J() { return { v: 1, pecas: {} }; }
function K(P, Q) {
try { var R = JSON.parse((P && P.getItem(I(Q))) || "null"); return R && R.v === 1 && R.pecas && typeof R.pecas === "object" ? R : J(); } catch (S) { return J(); }
}
function L(P, Q, R) { try { P.setItem(I(Q), JSON.stringify(R)); return true; } catch (S) { return false; } }
function M(P, Q, R, S) {
var T = P || J(), U = k(Q, R);
if (!S) delete T.pecas[R]; else if (U) T.pecas[R] = { sig: U.sig, fixo: S };
return T;
}
function N(P, Q) {
var R = { pac: P, aplicados: [], ignorados: [] }, S = Q && Q.pecas;
if (!P || !S || !Object.keys(S).length) return R;
var T = f(P.dv && P.dv.vigas).slice(), U = f(P.dp && P.dp.pilares).slice(), V = j(P);
Object.keys(S).forEach(function (X) {
var Y = V.filter(function (ca) { return ca.ref === X; })[0], Z = S[X];
if (!Y) { R.ignorados.push({ ref: X, rotulo: X, motivo: "a peça não está mais no cálculo" }); return; }
if (Z.sig !== Y.sig) { R.ignorados.push({ ref: X, rotulo: Y.rotulo, motivo: "a seção ou o vão mudou desde a escolha" }); return; }
var _ = m(Y, Z.fixo);
if (!q(_)) { R.ignorados.push({ ref: X, rotulo: Y.rotulo, motivo: _.ok === false ? _.motivo : "com o cálculo atual esses ferros não atendem" + (_.governa && typeof _.governa === "string" ? " (" + _.governa + ")" : "") }); return; }
var $ = Y.tipo === "viga" ? p(n(P, Y, _), n(P, Y, Y.t)) : [];
if ($.length) { R.ignorados.push({ ref: X, rotulo: Y.rotulo, motivo: "com o cálculo atual esses ferros não atendem (" + $[0].nome + ")" }); return; }
if (Y.tipo === "viga") {
var aa = T.indexOf(Y.v); if (aa < 0) aa = T.map(function (ca) { return ca.id; }).indexOf(Y.v.id);
var ba = g(T[aa]); ba.tramos = f(ba.tramos).slice(); ba.tramos[Y.i] = _;
ba.aproveitamento = Math.max.apply(null, ba.tramos.map(function (ca) { return ca.aproveitamento || 0; }));
ba.atende = ba.ok !== false && ba.aproveitamento <= 1 + 1e-9; T[aa] = ba;
} else U[Y.i] = _;
R.aplicados.push({ ref: X, rotulo: Y.rotulo });
});
if (R.aplicados.length) {
var W = g(P);
if (P.dv) { W.dv = g(P.dv); W.dv.vigas = T; }
if (P.dp) { W.dp = g(P.dp); W.dp.pilares = U; }
delete W.det;
R.pac = W;
}
return R;
}
var O = { otimizar: F, buscarViga: D, escolher: C, medir: u, rotuloOpcao: G, achar: k, obraAtual: H, listar: l, conferir: r, aplicar: N, ler: K, gravar: L, definir: M, chave: I };
a.ConcEdita = O;
if (typeof module !== "undefined" && module.exports) module.exports = O;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
