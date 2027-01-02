/*RA:e31b485098571100c0673d6fad8145b3:28a00e5348a6256a1c976880715245e9*/
(function (a) {
"use strict";
function b(L) { return typeof L === "number" && isFinite(L); }
function c(L, M) { return { x: L, z: M }; }
function d(L, M) { var N = L.x - M.x, O = L.z - M.z; return Math.sqrt(N * N + O * O); }
function e(L) { return Math.round(L * 10000) / 10000; }
var f = 0, g = 1, h = 2, i = -1;
var j = 4;
function k(L) {
L = L || {};
var M = L.vista === "3d";
if (L.botao === 1) return M && L.shift ? "orbitar" : "pan";
if (L.botao === 2) return M ? "pan" : null;
if (L.botao !== 0) return null;
if (L.toque) return M ? "orbitar" : "pan";
if (M && L.visitante) return "orbitar";
if (L.mao) return "pan";
if (L.ferramenta) return "ferramenta";
if (L.alvo === "alca") return "alca";
if (L.alvo === "peca") {
if (L.ctrl) return "alternar";
return L.editavel && L.modelador ? "peca-mover" : "peca";
}
return L.modelador ? "janela" : "vazio";
}
function l(L) {
L = L || {};
if (L.visitante) return { LEFT: f, MIDDLE: g, RIGHT: h };
var M = !!(L.ctrl || L.meta);
return { LEFT: L.mao ? h : i, MIDDLE: (M && !L.shift) ? f : h, RIGHT: h };
}
function m(L, M, N) { if (!L || !M) return false; var O = M.x - L.x, P = M.y - L.y; return O * O + P * P > (N == null ? j : N) * (N == null ? j : N); }
function n(L, M) { return M >= L ? "dentro" : "cruzando"; }
function o(L, M, N) {
return { x0: Math.min(L[0], M[0]), y0: Math.min(L[1], M[1]), x1: Math.max(L[0], M[0]), y1: Math.max(L[1], M[1]), modo: N || n(L[0], M[0]) };
}
function p(L, M) { return L[0] >= M.x0 - 1e-9 && L[0] <= M.x1 + 1e-9 && L[1] >= M.y0 - 1e-9 && L[1] <= M.y1 + 1e-9; }
function q(L, M) {
var N = L[0], O = L[1], P = L[2] - L[0], Q = L[3] - L[1], R = 0, S = 1;
var T = [-P, P, -Q, Q], U = [N - M.x0, M.x1 - N, O - M.y0, M.y1 - O];
for (var V = 0; V < 4; V++) {
if (Math.abs(T[V]) < 1e-12) { if (U[V] < -1e-9) return false; continue; }
var W = U[V] / T[V];
if (T[V] < 0) { if (W > S) return false; if (W > R) R = W; }
else { if (W < R) return false; if (W < S) S = W; }
}
return R <= S + 1e-12;
}
function r(L, M) {
var N = false;
for (var O = 0, P = M.length - 1; O < M.length; P = O++) {
var Q = M[O], R = M[P];
if (((Q[1] > L[1]) !== (R[1] > L[1])) && (L[0] < (R[0] - Q[0]) * (L[1] - Q[1]) / ((R[1] - Q[1]) || 1e-12) + Q[0])) N = !N;
}
return N;
}
function s(L, M) {
var N = [];
(M || []).forEach(function (O) {
var P = O.pts || [], Q = O.segs || [];
if (!P.length && !Q.length) return;
var R = P.concat(Q.reduce(function (T, U) { T.push([U[0], U[1]], [U[2], U[3]]); return T; }, []));
var S;
if (L.modo === "cruzando") {
S = R.some(function (T) { return p(T, L); }) || Q.some(function (T) { return q(T, L); }) ||
(O.polis || []).some(function (T) { return T.length >= 3 && r([(L.x0 + L.x1) / 2, (L.y0 + L.y1) / 2], T); });
} else S = R.every(function (T) { return p(T, L); });
if (S && N.indexOf(O.id) < 0) N.push(O.id);
});
return N;
}
function t(L, M, N) {
var O = [], P = {};
(L || []).forEach(function (R) { if (R != null && !P[R]) { P[R] = 1; O.push(R); } });
var Q = []; (M || []).forEach(function (R) { if (R != null && Q.indexOf(R) < 0) Q.push(R); });
if (N === "somar") { Q.forEach(function (R) { if (!P[R]) { P[R] = 1; O.push(R); } }); return O; }
if (N === "alternar") {
Q.forEach(function (R) { var S = O.indexOf(R); if (S >= 0) O.splice(S, 1); else O.push(R); });
return O;
}
return Q;
}
function u(L) {
var M = (L || []).filter(function (S) { return S && b(S[0]) && b(S[1]); }).map(function (S) { return [S[0], S[1]]; });
M.sort(function (S, T) { return S[0] - T[0] || S[1] - T[1]; });
if (M.length < 3) return M;
function N(S, T, U) { return (T[0] - S[0]) * (U[1] - S[1]) - (T[1] - S[1]) * (U[0] - S[0]); }
var O = [], P = [];
for (var Q = 0; Q < M.length; Q++) { while (O.length >= 2 && N(O[O.length - 2], O[O.length - 1], M[Q]) <= 0) O.pop(); O.push(M[Q]); }
for (var R = M.length - 1; R >= 0; R--) { while (P.length >= 2 && N(P[P.length - 2], P[P.length - 1], M[R]) <= 0) P.pop(); P.push(M[R]); }
P.pop(); O.pop();
return O.concat(P);
}
function v(L, M) {
var N = u(M), O = [];
for (var P = 0; P < N.length; P++) { var Q = N[P], R = N[(P + 1) % N.length]; if (N.length > 1) O.push([Q[0], Q[1], R[0], R[1]]); }
return { id: L, pts: N, segs: O, polis: N.length >= 3 ? [N] : [] };
}
function w(L, M, N, O, P, Q, R) {
R = R || {};
var S = R.R || a.BimPrecisao, T = R.Bo || a.BimBarraOpcoes;
if (!M || !b(M.x) || !b(M.z)) return { p: M, sn: null, travado: false };
P = P || (T && T.padrao ? T.padrao() : { orto: true, inc: [45, 90, 180], snap: true, grade: true, passo: 0.1 });
var U = null;
if (S && P.snap && N) {
var V = {}; (S.TIPOS || []).forEach(function ($) { V[$] = !P.tipos || P.tipos[$] !== false; }); V.grade = !!P.grade && V.grade !== false;
U = S.snap(M, N, { tol: O, tipos: V, grade: P.grade ? P.passo : 0 });
}
var W = U ? c(U.p.x, U.p.z) : c(M.x, M.z), X = !!(U && S && S.CLASSE && S.CLASSE[U.sub || U.tipo] <= 1), Y = false;
if (L && T && T.ajustarPontoCom && !X) {
var Z = !U || U.tipo === "grade";
var _ = T.ajustarPontoCom(L, Z ? c(M.x, M.z) : W, P, !!Q);
if (_.travado) {
if (Z && P.snap && P.grade && T.arredondar) _ = T.arredondar(L, _, P.passo);
W = c(_.p.x, _.p.z); Y = true;
U = (Z && U) ? { p: W, tipo: "grade" } : (U && d(W, U.p) <= 1e-6 ? U : null);
} else if (Z && !U && P.snap && P.grade && P.passo > 0 && L) {
W = c(L.x + Math.round((M.x - L.x) / P.passo) * P.passo, L.z + Math.round((M.z - L.z) / P.passo) * P.passo);
}
}
return { p: c(e(W.x), e(W.z)), sn: U, travado: Y };
}
function x(L) {
var M = [], N = [];
((L && L.cortes) || []).forEach(function (O) {
if (O && O.partes && O.partes.length) {
if (N.indexOf(O.partes) >= 0) return; N.push(O.partes);
O.partes.forEach(function (P) { if (P && P.u && P.pts) M.push({ u: P.u, pts: P.pts, fechado: true }); });
} else M.push(O);
});
return M;
}
function y(L, M, N, O) {
if (!L || !M) return [];
var P = x(L), Q = {};
function R(ea) { var fa = 0; for (var ga = 0, ha = ea.length - 1; ga < ea.length; ha = ga++) fa += (ea[ha][0] + ea[ga][0]) * (ea[ha][1] - ea[ga][1]); return Math.abs(fa / 2); }
function S(ea, fa, ga) {
var ha = ga[0] - fa[0], ia = ga[1] - fa[1], ja = ha * ha + ia * ia, ka = ja > 0 ? Math.max(0, Math.min(1, ((ea[0] - fa[0]) * ha + (ea[1] - fa[1]) * ia) / ja)) : 0;
var la = fa[0] + ha * ka - ea[0], ma = fa[1] + ia * ka - ea[1]; return Math.sqrt(la * la + ma * ma);
}
function T(ea, fa, ga) {
var ha = O ? O(ea) : 2, ia = [ha, fa, ga], ja = Q[ea];
if (!ja || ia[0] < ja[0] || (ia[0] === ja[0] && (ia[1] < ja[1] || (ia[1] === ja[1] && ia[2] < ja[2])))) Q[ea] = ia;
}
var U = N > 0 ? N : 0.1;
P.forEach(function (ea) {
if (!ea || !ea.u || !ea.pts) return;
if (ea.pts.length >= 3 && ea.fechado !== false && r(M, ea.pts)) T(ea.u, 0, R(ea.pts));
var fa = ea.pts.length;
for (var ga = 0; ga + 1 < fa + (ea.fechado !== false && fa > 2 ? 1 : 0); ga++) { var ha = S(M, ea.pts[ga], ea.pts[(ga + 1) % fa]); if (ha < U) T(ea.u, 1, ha); }
});
var V = L.linhas || [], W = L.linhasUd || [], X = {};
var Y = L.eleHit || {}, Z = L.eleAlias || {};
Object.keys(Y).forEach(function (ea) {
Y[ea].caixas.forEach(function (fa) { if (M[0] >= fa[0] && M[0] <= fa[2] && M[1] >= fa[1] && M[1] <= fa[3]) T(ea, 0, Math.max(1e-9, (fa[2] - fa[0]) * (fa[3] - fa[1]))); });
Y[ea].segs.forEach(function (fa) { var ga = S(M, [fa[0], fa[1]], [fa[2], fa[3]]); if (ga < U) T(ea, 1, ga); });
});
for (var _ = 0; _ < V.length && _ < W.length; _++) {
var $ = V[_], aa = W[_]; if (!$ || !aa || !aa.u || Y[aa.u] || Z[aa.u]) continue;
var ba = S(M, [$[0], $[1]], [$[2], $[3]]); if (ba < U) T(aa.u, 1, ba);
if (O && O(aa.u) === 0) {
var ca = X[aa.u] || (X[aa.u] = [Infinity, Infinity, -Infinity, -Infinity]);
ca[0] = Math.min(ca[0], $[0], $[2]); ca[1] = Math.min(ca[1], $[1], $[3]); ca[2] = Math.max(ca[2], $[0], $[2]); ca[3] = Math.max(ca[3], $[1], $[3]);
}
}
Object.keys(X).forEach(function (ea) { var fa = X[ea]; if (M[0] >= fa[0] - U && M[0] <= fa[2] + U && M[1] >= fa[1] - U && M[1] <= fa[3] + U) T(ea, 0, Math.max(1e-9, (fa[2] - fa[0]) * (fa[3] - fa[1]))); });
var da = L.acima || [];
da.forEach(function (ea) {
if (!ea || !ea.u) return;
if (ea.segs) ea.segs.forEach(function (ia) { var ja = S(M, [ia[0], ia[1]], [ia[2], ia[3]]); if (ja < U) T(ea.u, 1, ja); });
else if (ea.pts) for (var fa = 0, ga = ea.pts.length; fa < ga; fa++) { var ha = S(M, ea.pts[fa], ea.pts[(fa + 1) % ga]); if (ha < U) T(ea.u, 1, ha); }
if (ea.pts && ea.pts.length >= 3 && r(M, ea.pts)) T(ea.u, 2, R(ea.pts));
});
return Object.keys(Q).map(function (ea) { return { u: ea, chave: Q[ea] }; }).sort(function (ea, fa) {
return ea.chave[0] - fa.chave[0] || ea.chave[1] - fa.chave[1] || ea.chave[2] - fa.chave[2];
});
}
function z(L, M, N, O) {
var P = y(L, M, N, O);
return P.length ? P[0].u : null;
}
function A(L, M) {
var N = {}, O = [];
function P(W) { if (!N[W]) { N[W] = { id: W, pts: [], segs: [], polis: [] }; O.push(W); } return N[W]; }
x(L).forEach(function (W) {
if (!W || !W.u || !W.pts || !W.pts.length || (M && !M(W.u))) return;
var X = P(W.u), Y = W.pts.length, Z = W.fechado !== false && Y > 2;
W.pts.forEach(function (ba) { X.pts.push([ba[0], ba[1]]); });
for (var _ = 0; _ + 1 < Y + (Z ? 1 : 0); _++) { var $ = W.pts[_], aa = W.pts[(_ + 1) % Y]; X.segs.push([$[0], $[1], aa[0], aa[1]]); }
if (Z) X.polis.push(W.pts);
});
var Q = (L && L.linhas) || [], R = (L && L.linhasUd) || [], S = (L && L.eleHit) || {}, T = (L && L.eleAlias) || {};
Object.keys(S).forEach(function (W) {
if (M && !M(W)) return;
var X = P(W); S[W].segs.forEach(function (Y) { X.segs.push(Y.slice()); X.pts.push([Y[0], Y[1]], [Y[2], Y[3]]); });
});
for (var U = 0; U < Q.length && U < R.length; U++) {
var V = R[U]; if (!V || !V.u || S[V.u] || T[V.u] || (M && !M(V.u))) continue;
P(V.u).segs.push([Q[U][0], Q[U][1], Q[U][2], Q[U][3]]);
}
((L && L.acima) || []).forEach(function (W) {
if (!W || !W.u || (M && !M(W.u))) return;
var X = P(W.u);
if (W.segs) W.segs.forEach(function (aa) { X.segs.push([aa[0], aa[1], aa[2], aa[3]]); X.pts.push([aa[0], aa[1]], [aa[2], aa[3]]); });
else if (W.pts && W.pts.length) {
var Y = W.pts.length;
W.pts.forEach(function (aa) { X.pts.push([aa[0], aa[1]]); });
for (var Z = 0; Z < Y; Z++) { var _ = W.pts[Z], $ = W.pts[(Z + 1) % Y]; X.segs.push([_[0], _[1], $[0], $[1]]); }
if (Y > 2) X.polis.push(W.pts);
}
});
return O.map(function (W) { return N[W]; });
}
var B = "http://www.w3.org/2000/svg";
function C() { return a.BIM || null; }
function D() { return a.Bim2D || null; }
function E() { return a.BimPrecisao || null; }
function F() { return a.BimBarraOpcoes || null; }
function G() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (L) { return false; } }
function H(L) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(L); } catch (M) {} }
function I(L) { return (Math.round(L * 100) / 100).toFixed(2).replace(".", ","); }
var J = { mao: false, d: null, hover: null, tHover: 0 };
var K = {
acao: k, botoesOrbita: l, arrastou: m, modoJanela: n, janela: o, pegaJanela: s,
combinar: t, casco: u, pecaDoCasco: v, pontoArrasto: w, pecaNoDesenho: z, candidatosNoDesenho: y, pecasDoDesenho: A, cortesDe: x,
segToca: q, LIMIAR: j,
mao: function (L) {
if (L != null) {
J.mao = !!L;
this._pintarMao(); this.mudou();
H(J.mao ? "Mão ligada: o botão esquerdo move a vista. Clique em Mão de novo para voltar a selecionar."
: "Selecionar: clique na peça; arraste no vazio para a janela. Botão do meio move a vista.");
}
return J.mao;
},
_pintarMao: function () {
try {
if (a.document && a.document.documentElement) {
if (J.mao) a.document.documentElement.setAttribute("data-bim-mao", "1"); else a.document.documentElement.removeAttribute("data-bim-mao");
var L = a.document.querySelectorAll('[data-rv-vb="mao"]');
for (var M = 0; M < L.length; M++) L[M].setAttribute("aria-pressed", J.mao ? "true" : "false");
}
} catch (N) {}
},
panPlanta: function (L) { return !!L && (L.button === 1 || (L.button === 0 && (L.pointerType === "touch" || J.mao))); },
uids: function () { var L = C(); try { var M = L && L.selecao ? L.selecao() : null; return (M && M.uids) || []; } catch (N) { return []; } },
selecionar: function (L, M) { var N = C(); if (!N || !N.selecionar) return []; return N.selecionar(L || [], M || "trocar") || []; },
_comp: function (L) { var M; try { var N = a.MetalComponenteUI; M = N && N.expandir ? N.expandir(L) : [L]; } catch (P) { M = [L]; } if (M.length <= 1) { try { var O = a.MetalElementoUI; if (O && O.expandir) M = O.expandir(L); } catch (P) {} } return M; },
ferramenta2d: function () {
try {
var L = D(); if (L && L._pick) return true;
if (a.BimAnot2DUI && a.BimAnot2DUI._f) return true;
if (a.BimAmbienteUI && a.BimAmbienteUI.ferramenta && a.BimAmbienteUI.ferramenta()) return true;
if (a.BimPlantaModelar && a.BimPlantaModelar.ativo && a.BimPlantaModelar.ativo() && a.BimPlantaModelar.ferramenta()) return true;
var M = a.BimModeloVista; if (M && M._pick) return true;
var N = a.BimAnot; if (N && N._ferr) return true;
} catch (O) {}
return false;
},
_cache: function (L) { var M = D(); return M && M._cache ? M._cache[L] : null; },
_escala: function (L) { var M = D(), N = M && M.escalaTela ? M.escalaTela(L) : 0; return N > 0 ? N : 100; },
_ehPlanta: function (L) {
var M = D(), N = M && M.def ? M.def(L) : null;
return !!(N && N.tipo === "planta" && N.p6 !== "forro" && N.p6base !== "forro");
},
_nivelUid: function () {
var L = this._estado(), M = a.BimInstUI, N = M ? M._ultimaRede : null, O = J.niv;
if (O && O.est === L && O.R === N) return O.fn;
var P = {}, Q = {};
if (L) {
var R = L.instalacoes || {};
(R.trechos || []).forEach(function (T) { P["edit:" + T.id] = 1; });
(R.pecas || []).forEach(function (T) { Q["edit:" + T.id] = 1; });
(R.acessorios || []).forEach(function (T) { Q["edit:" + T.id] = 1; });
(L.familias || []).forEach(function (T) { Q["edit:" + T.id] = 1; });
}
if (N && N.conexoes) N.conexoes.forEach(function (T) { Q["edit:" + T.id] = 1; });
var S = function (T) { return Q[T] ? 0 : (P[T] ? 1 : 2); };
J.niv = { est: L, R: N, fn: S };
return S;
},
_hidro: function () { var L = a.BimInstUI; return !(L && L._previaHidro && !L._previaHidro()); },
_refEm: function (L, M) {
if (!M || !this._ehPlanta(L)) return null;
var N = this._estado(), O = N && N.instalacoes && N.instalacoes.referencias, P = a.HidLinhaRef, Q = 5 / this._escala(L), R = null;
if (!O || !O.length || !P) return null;
O.forEach(function (S) { var T = P.projetar({ x: M[0], z: M[1] }, S.pts); if (T && T.d <= Q && (!R || T.d < R.d)) R = { d: T.d, u: "edit:" + S.id }; });
return R ? R.u : null;
},
_semFundoTemp: function (L) {
try {
var M = a.BIM, N = a.BimSelInst, O = N && N.meioTomMapa ? N.meioTomMapa() : null, P = N && N.ocultosMapa ? N.ocultosMapa() : null;
if (((O && Object.keys(O).length) || (P && Object.keys(P).length)) && M && M.foraDoCliqueTemp) {
var Q = M.foraDoCliqueTemp();
return L.filter(function (R) { return !Q[R]; });
}
} catch (R) { }
return L;
},
candidatosEm: function (L, M) {
var N = this._refEm(L, M);
var O = this._cache(L), P = O && O.dados && M ? y(O.dados, M, 6 / this._escala(L), this._hidro() ? this._nivelUid() : null).map(function (Y) { return Y.u; }) : [];
if (N) return [N].concat(P.filter(function (Y) { return Y !== N; }));
if (!P.length && M && a.BimVaoArr && a.BimVaoArr.naPlanta && this._ehPlanta(L)) {
var Q = D(), R = Q && Q.def ? Q.def(L) : null, S = R && R.nivel && isFinite(R.nivel.y) ? R.nivel.y + (+R.altura || 1.2) : null;
var T = a.BimVaoArr.naPlanta(this._estado(), this._avaliar(), { x: M[0], z: M[1] }, S); if (T) P = ["edit:" + T];
}
if (P.length && M && this._hidro() && this._ehPlanta(L)) {
var U = a.BimInstUI ? a.BimInstUI._ultimaRede : null, V = this._escala(L), W = null, X = Infinity;
if (U && U.conexoes) U.conexoes.forEach(function (Y) {
var Z = Y.x - M[0], _ = Y.z - M[1], $ = Math.sqrt(Z * Z + _ * _), aa = Math.max(0.02, (+Y.dn || 50) / 2000 * 1.3) + 6 / V;
if ($ > aa || $ >= X) return;
if (!(Y.ramos || []).some(function (ba) { return P.indexOf("edit:" + ba) >= 0; })) return;
W = "edit:" + Y.id; X = $;
});
if (W) P = [W].concat(P.filter(function (Y) { return Y !== W; }));
}
if (a.PiscinaDeriv) P = P.filter(function (Y) { return !PiscinaDeriv.ehDerivado(String(Y).replace(/^edit:/, "")); });
if (a.BimFocoUI && a.BimFocoUI.selecionavelNaVista) P = P.filter(function (Y) { return a.BimFocoUI.selecionavelNaVista(L, Y); });
return this._semFundoTemp(P);
},
pecaEm: function (L, M) {
var N = J.tab;
if (N && N.id === L && M && Math.abs(M[0] - N.p[0]) + Math.abs(M[1] - N.p[1]) <= 3 / this._escala(L)) return N.lista[N.i] || null;
var O = this.candidatosEm(L, M); return O.length ? O[0] : null;
},
_louca: function (L, M, N, O) {
var P = a.HidLoucaPresa, Q = this; if (!P || !N || (J.tab && J.tab.lista[J.tab.i] === N)) return { u: N, presa: null };
return P.clique(N, Q.candidatosEm(L, M), { ctrl: O, sel: Q.uids(), ehInst: function (R) { return !!(a.BimInstUI && a.BimInstUI.ehInst && a.BimInstUI.ehInst(R)); } });
},
alternar: function () {
var L = J.ult; if (!L || J.mao || this.ferramenta2d() || !this._hidro()) return false;
var M = J.tab && J.tab.id === L.id && Math.abs(L.p[0] - J.tab.p[0]) + Math.abs(L.p[1] - J.tab.p[1]) <= 3 / this._escala(L.id) ? J.tab : null;
if (!M) { var N = this.candidatosEm(L.id, L.p); if (N.length < 2) return false; M = J.tab = { id: L.id, p: L.p.slice(), lista: N, i: 0 }; }
M.i = (M.i + 1) % M.lista.length;
J.hover = M.lista[M.i]; J.hoverId = L.id;
this.desenhar(L.id); this._statusHover(M.lista[M.i], M.i, M.lista.length);
return true;
},
_nome: function (L) {
var M = null; try { (C().elementos || []).some(function (N) { if (N.uid === L) { M = N.nome; return true; } return false; }); } catch (N) {}
return M || String(L).replace(/^edit:/, "");
},
_statusHover: function (L, M, N) {
if (!L || !this._hidro()) return;
var O = a.HidLoucaPresa, P = !!(O && O.presa(L) && this.uids().indexOf(L) < 0 && !J.tab);
H((P ? "Peça presa (clique mostra os pontos e como liberar): " : "Clique seleciona: ") + this._nome(L) + (N > 1 ? " — Tab alterna (" + (M + 1) + " de " + N + ")" : ""));
},
_estado: function () { var L = C(); try { var M = L && L.editarEstado ? L.editarEstado() : null; return M ? M.estado : null; } catch (N) { return null; } },
_precisao: function () { var L = C(); try { return L && L.precisao ? L.precisao() : null; } catch (M) { return null; } },
_avaliar: function () { var L = C(); return L && L.familiaAvaliar ? function (M, N, O) { return L.familiaAvaliar(M, N, O); } : null; },
_cfgMover: function () { var L = F(); return L && L.cfg ? L.cfg("mover") : null; },
down2d: function (L, M, N) {
if (J.d && J.d.flutuante) {
if (!M || M.button !== 0 || J.d.id !== L) { this.cancelar(); H("Cópias encerradas."); return true; }
J.d.clicou = true; return true;
}
if (!M || M.button !== 0 || M.pointerType === "touch" || J.mao || !N) return false;
var O = this._cache(L); if (!O || !O.dados || !O.el) return false;
var P = M.target && M.target.closest ? M.target.closest("[data-sl-alca]") : null;
var Q = P ? null : this.pecaEm(L, N), R = G(), S = this._ehPlanta(L), T = this._louca(L, N, Q, !!(M.ctrlKey || M.metaKey)); Q = T.u;
var U = !!(Q && a.BimInstArr && a.BimInstArr.pode && a.BimInstArr.pode(Q));
var V = !U && !!(Q && a.BimVaoArr && a.BimVaoArr.pode && a.BimVaoArr.pode(Q));
var W = U || V || !!(Q && /^edit:/.test(Q) && S && R && this._precisao());
var X = k({ botao: 0, vista: "2d", alvo: P ? "alca" : (Q ? "peca" : "vazio"), editavel: W, modelador: R || U, ctrl: !!(M.ctrlKey || M.metaKey), shift: !!M.shiftKey });
J.d = { id: L, x: M.clientX, y: M.clientY, p0: N, u: Q, presa: T.presa, acao: X, ctrl: !!(M.ctrlKey || M.metaKey), planta: S, modo: null,
alca: P ? { k: P.getAttribute("data-sl-alca"), id: P.getAttribute("data-sl-id") } : null };
if (J.d.alca && /^[0-9]+$/.test(J.d.alca.k)) J.d.alca.k = +J.d.alca.k;
try { O.el.setPointerCapture(M.pointerId); } catch (Y) {}
return true;
},
move2d: function (L, M, N) {
var O = J.d;
if (!O || O.id !== L) { this._hover(L, M, N); return false; }
if (!O.modo) {
if (!m({ x: O.x, y: O.y }, { x: M.clientX, y: M.clientY })) return true;
this._comecar(O);
}
if (O.modo === "inst") { if (a.BimInstArr) a.BimInstArr.mover(M); return true; }
if (O.modo === "vao") { if (a.BimVaoArr) a.BimVaoArr.mover(M); return true; }
if (O.modo === "alcaV") { if (N && a.BimCorteAlinharUI) a.BimCorteAlinharUI.arrastar(O, N, M); this.desenhar(L); return true; }
if (!N) return true;
if (O.modo === "janela") O.j = o([O.p0[0], O.p0[1]], [N[0], N[1]], n(O.x, M.clientX));
else if (O.modo === "mover" || O.modo === "alca") {
var P = w(O.base, c(N[0], N[1]), O.geo, 12 / this._escala(L), this._cfgMover(), !!M.shiftKey);
O.dest = P.p; O.sn = P.sn;
var Q = d(O.base, O.dest);
var R = a.BimVinculosUI, S = null, T = "";
if (R && O.st && Q > 1e-4 && !O.copia) {
if (O.modo === "mover") S = { op: "transformar", ids: (O.sel || []).slice(), T: { tipo: "mover", dx: O.dest.x - O.base.x, dz: O.dest.z - O.base.z }, copia: false };
else if (typeof O.alca.k === "string") S = { op: "esticar", id: O.alca.id, ponta: O.alca.k, x: O.dest.x, z: O.dest.z };
O.vinc = S ? R.previa(O.st, S, M) : null; T = R.textoPrevia(O.vinc, M);
} else O.vinc = null;
try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(O.modo === "mover" && O.sel && O.sel.length === 1 ? O.sel[0] : null, O.dest.x - O.base.x, O.dest.z - O.base.z); } catch (U) {}
H((O.modo === "mover" ? (O.copia ? "Copiando (a original fica): " : "Movendo: ") : "Esticando: ") + I(Q) + " m" + (P.sn && P.sn.tipo ? " · snap " + P.sn.tipo : "") + (T ? " · " + T : "") + " (Esc cancela; Shift solta o ângulo).");
}
this.desenhar(L);
return true;
},
_comecar: function (L) {
var M = L.acao, N = this._precisao();
L.modo = "nada";
if (L.presa && !L.u && a.BimPecaPresa && a.BimPecaPresa.avisar(L.presa, { clientX: L.x, clientY: L.y })) return;
if (M === "janela") { L.modo = "janela"; return; }
var O = M === "alternar" && !!L.ctrl && !!L.u && /^edit:/.test(L.u) && !!N && (!!L.planta || !!(a.BimVaoArr && a.BimVaoArr.pode && a.BimVaoArr.pode(L.u)));
if (O) M = "peca-mover";
if (M === "peca-mover" && L.u && a.BimVaoArr && a.BimVaoArr.pode && a.BimVaoArr.pode(L.u)) {
if (a.BimVaoArr.iniciar(L.id, L.u, { clientX: L.x, clientY: L.y }, O ? { copia: true } : undefined)) L.modo = "vao";
return;
}
if (O && L.u && a.BimInstArr && a.BimInstArr.pode && a.BimInstArr.pode(L.u)) { H("Esta peça não se copia arrastando (o tubo copiado solto quebraria as ligações)."); return; }
if (M === "peca-mover" && L.u && a.BimInstArr && a.BimInstArr.pode && a.BimInstArr.pode(L.u)) {
if (a.BimInstArr.iniciar(L.id, L.u, { clientX: L.x, clientY: L.y }, null)) L.modo = "inst";
return;
}
if (M === "alca" && L.alca && !L.planta && /^c(topo|base)$/.test(String(L.alca.k))) {
if (a.BimCorteAlinharUI && a.BimCorteAlinharUI.iniciar(L)) L.modo = "alcaV";
return;
}
if (M === "alca" && L.alca && L.planta && N) {
var P = this._estado(), Q = E(), R = P && (P.caixas || []).filter(function (aa) { return aa.id === L.alca.id; })[0];
var S = R && Q ? Q.alcas(R).filter(function (aa) { return aa.k === L.alca.k; })[0] : null;
if (!S) return;
L.modo = "alca"; L.base = c(S.p.x, S.p.z); L.dest = L.base;
L.geo = Q.geometria(P, { excluir: [L.alca.id], avaliar: this._avaliar() });
L.st = P; if (a.BimVinculosUI) a.BimVinculosUI.preparar(P);
return;
}
if (M === "peca-mover" && N) {
var T = L.u.slice(5);
if (this.uids().indexOf(L.u) < 0) this.selecionar(this._comp(L.u), "trocar");
var U = (N.selecao ? N.selecao() : []), V = this._estado(), W = E();
if (!U.length || !W) return;
var X = O ? [] : U.filter(function (aa) { return W.fixado(V, aa); });
if (X.length) { H("Elemento fixado: use Desafixar antes (a peça fixada não anda)."); if (a.BimPecaPresa) a.BimPecaPresa.avisar(X.map(function (aa) { return "edit:" + aa; }), { clientX: L.x, clientY: L.y }, V, true); return; }
if (U.indexOf(T) < 0) return;
var Y = W.geometria(V, { avaliar: this._avaliar() }), Z = {}; U.forEach(function (aa) { Z[aa] = 1; });
L.geoSel = { els: Y.els.filter(function (aa) { return Z[aa.id]; }), segs: Y.segs.filter(function (aa) { return Z[aa.id]; }), pontos: Y.pontos.filter(function (aa) { return Z[aa.id]; }) };
var _ = c(L.p0[0], L.p0[1]), $ = W.snap(_, L.geoSel, { tol: 12 / this._escala(L.id), tipos: { fim: true, meio: true, centro: true, intersecao: true } });
L.base = $ ? c($.p.x, $.p.z) : _; L.dest = L.base;
L.geo = W.geometria(V, { excluir: U, avaliar: this._avaliar() });
L.modo = "mover";
L.st = V; L.sel = U.slice(); L.copia = O; if (a.BimVinculosUI && !O) a.BimVinculosUI.preparar(V);
}
},
up2d: function (L, M, N, O) {
var P = J.d; if (!P || P.id !== L) return false;
J.d = null;
if (P.flutuante && !P.clicou && !O) { J.d = P; return true; }
try { if (P.modo === "mover" && a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch ($) {}
var Q = this._cache(L); try { if (Q && Q.el && M) Q.el.releasePointerCapture(M.pointerId); } catch ($) {}
if (P.modo === "inst") { if (a.BimInstArr) { if (O) a.BimInstArr.cancelar(); else a.BimInstArr.soltar(M); } this.desenhar(L); return true; }
if (P.modo === "vao") { if (a.BimVaoArr) { if (O) a.BimVaoArr.cancelar(); else a.BimVaoArr.soltar(M); } this.desenhar(L); return true; }
if (P.modo === "alcaV") { var R = a.BimCorteAlinharUI; if (R) { if (O) R.cancelar(); else R.soltar(P, M); } this.desenhar(L); return true; }
if (O) { if (a.BimVinculosUI) a.BimVinculosUI.soltar(); this.desenhar(L); return true; }
var S = this._precisao();
if (!P.modo) {
if (P.acao === "alca") {
this.desenhar(L);
if (P.alca && P.planta && M && a.BimPaletaUI && a.BimPaletaUI.abrirAlca) a.BimPaletaUI.abrirAlca(P.alca.id, P.alca.k, M.clientX, M.clientY, L);
return true;
}
if (P.u) this.selecionar(this._comp(P.u), P.ctrl ? "alternar" : "trocar");
else if (!P.ctrl) this.selecionar([], "trocar");
if (P.presa && !P.u) a.HidLoucaPresa.mostrar(P.presa);
this.desenhar(L);
return true;
}
if (P.modo === "janela" && P.j) {
var T = s(P.j, A(Q && Q.dados, function ($) { return /^edit:/.test($) && (!a.BimFocoUI || !a.BimFocoUI.selecionavelNaVista || a.BimFocoUI.selecionavelNaVista(L, $)); }));
T = this._semFundoTemp(T); if (a.HidLoucaPresa) T = a.HidLoucaPresa.janela(T);
var U = []; try { var V = a.BimAnot2DUI; if (V && V.pegarJanela) U = V.pegarJanela(L, P.j); } catch ($) { U = []; }
if (U.length && !T.length) {
a.BimAnot2DUI.selecionarVarios(U, L, !!P.ctrl);
H(a.BimAnot2DUI.selecionados().length + " anotação(ões) selecionada(s) pela janela (" + (P.j.modo === "dentro" ? "só o que está inteiro dentro" : "o que a janela toca") + "). Delete apaga todas de uma vez.");
this.desenhar(L); return true;
}
this.selecionar(T, P.ctrl ? "somar" : "trocar");
try { if (a.BimInstJanela && a.BimInstJanela.aposJanela) a.BimInstJanela.aposJanela(T, "2d"); } catch ($) {}
H((T.length ? T.length + " peça(s) selecionada(s) pela janela (" + (P.j.modo === "dentro" ? "só o que está inteiro dentro" : "o que a janela toca") + ")." : "A janela não pegou nenhuma peça.") + (a.HidLoucaPresa ? a.HidLoucaPresa.textoJanela() : ""));
} else if (P.modo === "mover" && S && P.dest && P.base) {
var W = e(P.dest.x - P.base.x), X = e(P.dest.z - P.base.z);
var Y = !!(P.flutuante || (M && (M.ctrlKey || M.metaKey) && M.altKey));
if (P.flutuante && !P.clicou) { J.d = P; return true; }
if (Y && Math.abs(W) + Math.abs(X) > 1e-4 && S.copiarDesloc) {
if (a.BimVinculosUI && !P.copia) a.BimVinculosUI.soltar();
var Z = S.copiarDesloc(W, X, M);
if (Z && Z.ok && Z.novos && Z.novos[0] && N) {
var _ = { id: L, x: M.clientX, y: M.clientY, p0: N, u: "edit:" + Z.novos[0], acao: "alternar", ctrl: true, planta: P.planta, modo: null, flutuante: true, n: (P.n || 0) + 1 };
this._comecar(_);
if (_.modo === "mover") { J.d = _; H("Cópia " + _.n + " feita. Mova e clique para soltar a próxima; Esc termina (cada cópia é um Ctrl+Z)."); }
}
this.desenhar(L); return true;
}
if (Math.abs(W) + Math.abs(X) > 1e-4) { if (P.copia && S.copiarDesloc) S.copiarDesloc(W, X, M); else if (S.mover) S.mover(W, X, M); }
} else if (P.modo === "alca" && S && P.dest && P.base && d(P.dest, P.base) > 1e-4 && S.esticar) {
S.esticar(P.alca.id, P.alca.k, P.dest, M);
}
this.desenhar(L);
return true;
},
clique2d: function (L, M, N) {
if (!N) return false;
var O = this._louca(L, N, this.pecaEm(L, N), false), P = O.u;
this.selecionar(P ? this._comp(P) : [], "trocar"); if (O.presa) a.HidLoucaPresa.mostrar(O.presa);
this.desenhar(L);
return true;
},
cancelar: function () { var L = J.d; if (!L) return false; J.d = null; try { if (a.BimVaoArr && a.BimVaoArr.arrasteParede) a.BimVaoArr.arrasteParede(null); } catch (M) {} if (L.modo === "inst" && a.BimInstArr) a.BimInstArr.cancelar(); if (L.modo === "vao" && a.BimVaoArr) a.BimVaoArr.cancelar(); if (a.BimVinculosUI) a.BimVinculosUI.soltar(); this.desenhar(L.id); H("Cancelado."); return true; },
arrastando: function () { return !!(J.d && J.d.modo); },
multiCopia: function () { return !!(J.d && J.d.flutuante); },
alcaFlutuante: function (L, M, N, O) {
if (!this._ehPlanta(L) || !this._precisao()) return false;
var P = null; try { var Q = a.Bim2DUI || a.Bim2D; P = Q && Q._ptSvg ? Q._ptSvg(L, O) : null; } catch (S) { P = null; }
var R = { id: L, x: O.clientX, y: O.clientY, p0: P || [0, 0], u: null, acao: "alca", ctrl: false, planta: true, modo: null, flutuante: true, alca: { k: N, id: String(M) } };
this._comecar(R);
if (R.modo !== "alca") return false;
J.d = R; this.desenhar(L);
H("Mover vértice: mova o mouse e clique onde o ponto fica (snap ligado); Esc cancela.");
return true;
},
_hover: function (L, M, N) {
var O = this;
if (J.mao || !N || (M && M.buttons)) return;
J.ult = { id: L, p: [N[0], N[1]] };
if (a.BimPecaPresa && M && G()) a.BimPecaPresa.passou(M, function () { return O.ferramenta2d() || J.mao || J.d ? null : O.pecaEm(L, N); });
if (J.tab && (J.tab.id !== L || Math.abs(N[0] - J.tab.p[0]) + Math.abs(N[1] - J.tab.p[1]) > 3 / this._escala(L))) J.tab = null;
var P = Date.now(); if (P - J.tHover < 40) return; J.tHover = P;
var Q = null, R = [];
if (!this.ferramenta2d()) { if (J.tab) Q = J.tab.lista[J.tab.i]; else { R = this.candidatosEm(L, N); Q = R[0] || null; } }
if (Q === J.hover && J.hoverId === L) return;
J.hover = Q; J.hoverId = L;
if (Q && !J.tab) this._statusHover(Q, 0, R.length);
this.desenhar(L);
},
mudou: function () { var L = D(), M = this; if (!L || !L._cache) return; Object.keys(L._cache).forEach(function (N) { M.desenhar(N); }); },
aposDesenhar: function (L) { this.desenhar(L); },
desenhar: function (L) {
var M = this._cache(L); if (!M || !M.svg || !a.document) return;
var N = M.svg.querySelector("g.sl-cam");
if (!N) { N = a.document.createElementNS(B, "g"); N.setAttribute("class", "sl-cam"); }
if (N.parentNode !== M.svg || M.svg.lastChild !== N) M.svg.appendChild(N);
while (N.firstChild) N.removeChild(N.firstChild);
if (M.el) { if (J.mao) M.el.setAttribute("data-d2-mao", "1"); else M.el.removeAttribute("data-d2-mao"); }
var O = M.dados; if (!O) return;
var P = 1 / this._escala(L), Q = this.uids(), R = {}, S = J.d && J.d.id === L ? J.d : null;
Q.forEach(function (ga) { R[ga] = 1; });
function T(ga, ha, ia) { var ja = a.document.createElementNS(B, ga); Object.keys(ha).forEach(function (ka) { ja.setAttribute(ka, ha[ka]); }); (ia || N).appendChild(ja); return ja; }
var U = {}; try { var V = this._estado(); ((V && V.instalacoes && V.instalacoes.referencias) || []).forEach(function (ga) { U["edit:" + ga.id] = ga; }); } catch (ga) {}
function W(ga, ha) {
if (U[ga]) { var ia = ""; U[ga].pts.forEach(function (oa, pa) { ia += (pa ? "L" : "M") + oa.x + " " + oa.z; }); T("path", { d: ia, "class": ha, "vector-effect": "non-scaling-stroke" }); }
x(O).forEach(function (oa) {
if (!oa || oa.u !== ga || !oa.pts || oa.pts.length < 2) return;
var pa = ""; oa.pts.forEach(function (qa, ra) { pa += (ra ? "L" : "M") + qa[0] + " " + qa[1]; }); if (oa.fechado !== false && oa.pts.length > 2) pa += "Z";
T("path", { d: pa, "class": ha, "vector-effect": "non-scaling-stroke" });
});
var ja = O.eleHit && O.eleHit[ga];
if (ja) { var ka = ""; ja.segs.forEach(function (oa) { ka += "M" + oa[0] + " " + oa[1] + "L" + oa[2] + " " + oa[3]; }); if (ka) T("path", { d: ka, "class": ha, "data-sl-simbolo": ga, "vector-effect": "non-scaling-stroke" }); }
var la = ja ? [] : (O.linhas || []), ma = O.linhasUd || [];
for (var na = 0; na < la.length && na < ma.length; na++) if (ma[na] && ma[na].u === ga) T("line", { x1: la[na][0], y1: la[na][1], x2: la[na][2], y2: la[na][3], "class": ha, "vector-effect": "non-scaling-stroke" });
(O.acima || []).forEach(function (oa) {
if (!oa || oa.u !== ga) return;
var pa = "";
if (oa.segs) oa.segs.forEach(function (qa) { pa += "M" + qa[0] + " " + qa[1] + "L" + qa[2] + " " + qa[3]; });
else if (oa.pts && oa.pts.length > 1) { oa.pts.forEach(function (qa, ra) { pa += (ra ? "L" : "M") + qa[0] + " " + qa[1]; }); pa += "Z"; }
if (pa) T("path", { d: pa, "class": ha + " sl-acima", "vector-effect": "non-scaling-stroke" });
});
}
if (J.hover && J.hoverId === L && !R[J.hover] && !S) W(J.hover, "sl-hover");
Q.forEach(function (ga) { W(ga, "sl-sel"); });
var X = this._precisao(), Y = E(), Z = this._ehPlanta(L);
var _ = Q.filter(function (ga) { return /^edit:/.test(ga); });
if (Z && G() && X && Y && _.length === 1 && Q.length === 1 && !(S && S.modo === "mover") && !this.ferramenta2d()) {
var $ = this._estado(), aa = _[0].slice(5), ba = $ && ($.caixas || []).filter(function (ga) { return ga.id === aa; })[0];
(ba ? Y.alcas(ba) : []).forEach(function (ga) {
var ha = (S && S.modo === "alca" && S.alca && String(S.alca.k) === String(ga.k) && S.dest) ? S.dest : ga.p;
T("circle", { cx: ha.x, cy: ha.z, r: 5 * P, "class": "sl-alca", "data-sl-alca": String(ga.k), "data-sl-id": aa, "vector-effect": "non-scaling-stroke" });
});
if (S && S.modo === "alca" && S.base && S.dest) T("line", { x1: S.base.x, y1: S.base.z, x2: S.dest.x, y2: S.dest.z, "class": "sl-fantasma", "vector-effect": "non-scaling-stroke" });
}
if (!Z && a.BimCorteAlinharUI && a.BimCorteAlinharUI.desenhar) {
try { a.BimCorteAlinharUI.desenhar(L, T, P, { sel: Q, d: S, ferr: this.ferramenta2d(), mod: G() }); } catch (ga) {}
}
if (S && S.modo === "mover" && S.geoSel && S.dest) {
var ca = S.dest.x - S.base.x, da = S.dest.z - S.base.z;
S.geoSel.segs.forEach(function (ga) { if (ga.k === "eixo") return; T("line", { x1: ga.a.x + ca, y1: ga.a.z + da, x2: ga.b.x + ca, y2: ga.b.z + da, "class": "sl-fantasma", "vector-effect": "non-scaling-stroke" }); });
T("line", { x1: S.base.x, y1: S.base.z, x2: S.dest.x, y2: S.dest.z, "class": "sl-guia", "vector-effect": "non-scaling-stroke" });
}
if (S && (S.modo === "mover" || S.modo === "alca") && S.vinc && a.BimVinculosUI) {
var ea = a.BimVinculosUI, fa = S.modo === "mover" ? (S.sel || []) : [S.alca.id];
ea.linhas(S.vinc, fa).forEach(function (ga) {
var ha = ga.k === "parede" ? ea.contorno(ga) : [[{ x: ga.a[0], z: ga.a[2] }, { x: ga.b[0], z: ga.b[2] }]];
ha.forEach(function (ia) { T("line", { x1: ia[0].x, y1: ia[0].z, x2: ia[1].x, y2: ia[1].z, "class": "sl-vinculo", "data-sl-vinculo": ga.id, "vector-effect": "non-scaling-stroke" }); });
});
}
if (S && S.modo === "janela" && S.j) {
T("rect", { x: S.j.x0, y: S.j.y0, width: Math.max(S.j.x1 - S.j.x0, 1e-6), height: Math.max(S.j.y1 - S.j.y0, 1e-6),
"class": "sl-janela sl-janela-" + S.j.modo, "data-sl-janela": S.j.modo, "vector-effect": "non-scaling-stroke" });
}
},
estado: function () { var L = J.d; return { mao: J.mao, arrasto: L ? { id: L.id, modo: L.modo, acao: L.acao, u: L.u, dest: L.dest || null, base: L.base || null, janela: L.j || null, vinculos: L.vinc ? L.vinc.acompanharam.slice() : null } : null, hover: J.hover,
tab: J.tab ? { i: J.tab.i, n: J.tab.lista.length, u: J.tab.lista[J.tab.i] } : null }; }
};
try {
if (a.document && a.document.addEventListener) a.document.addEventListener("keydown", function (L) {
if (L.key !== "Tab" || L.defaultPrevented || L.ctrlKey || L.metaKey || L.altKey || L.shiftKey) return;
var M = L.target, N = M && M.tagName ? String(M.tagName).toLowerCase() : "";
if (N === "input" || N === "textarea" || N === "select" || (M && M.isContentEditable)) return;
if (!J.ult) return;
var O = K._cache(J.ult.id); if (!O || !O.el || !O.el.matches) return;
var P = false; try { P = O.el.matches(":hover"); } catch (Q) { P = false; }
if (!P) return;
if (K.alternar()) { L.preventDefault(); L.stopPropagation(); }
});
} catch (L) {}
a.BimSelecao = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
