/*RA:7ca8c368c4d5faff2e08703343e9d61c:e59931191a38789839df8276090e5e79*/
(function (a) {
"use strict";
function b(J) { return typeof J === "number" && isFinite(J); }
function c(J, K) { return { x: J, z: K }; }
function d(J, K) { var L = J.x - K.x, M = J.z - K.z; return Math.sqrt(L * L + M * M); }
function e(J) { return Math.round(J * 1e6) / 1e6; }
function f(J, K) { return (Math.round(J * Math.pow(10, K == null ? 2 : K)) / Math.pow(10, K == null ? 2 : K)).toFixed(K == null ? 2 : K).replace(".", ","); }
var g = Math.PI * 2;
function h(J, K, L) {
var M = J.x, N = J.z, O = K.x, P = K.z, Q = L.x, R = L.z;
var S = 2 * (M * (P - R) + O * (R - N) + Q * (N - P));
if (Math.abs(S) < 1e-12) return null;
var T = M * M + N * N, U = O * O + P * P, V = Q * Q + R * R;
var W = (T * (P - R) + U * (R - N) + V * (N - P)) / S, X = (T * (Q - O) + U * (M - Q) + V * (O - M)) / S;
return { c: c(W, X), r: d(c(W, X), J) };
}
function i(J) { while (J < 0) J += g; while (J >= g) J -= g; return J; }
function j(J, K, L, M) {
var N = h(J, K, L); if (!N) return [c(J.x, J.z), c(L.x, L.z)];
var O = Math.atan2(J.z - N.c.z, J.x - N.c.x), P = Math.atan2(K.z - N.c.z, K.x - N.c.x), Q = Math.atan2(L.z - N.c.z, L.x - N.c.x);
var R = i(Q - O), S = i(P - O), T = S <= R ? R : R - g;
if (Math.abs(R) < 1e-12) T = S > 0 ? g : -g;
var U = Math.max(2, Math.ceil(Math.abs(T) / ((M > 0 ? M : 10) * Math.PI / 180))), V = [];
for (var W = 0; W <= U; W++) { var X = O + T * W / U; V.push(c(N.c.x + N.r * Math.cos(X), N.c.z + N.r * Math.sin(X))); }
V[0] = c(J.x, J.z); V[U] = c(L.x, L.z);
return V;
}
function k(J, K) {
var L = [];
function M(N) { if (!L.length || d(L[L.length - 1], N) > 1e-6) L.push(c(N.x, N.z)); }
(J || []).forEach(function (N) {
if (!N || !N.a || !N.b) return;
if (N.tipo === "arco" && N.m) j(N.a, N.m, N.b, K).forEach(M);
else { M(N.a); M(N.b); }
});
return L;
}
function l(J, K) {
var L = [];
(J || []).forEach(function (M) {
if (!M || !M.a || !M.b) return;
if (M.tipo === "arco" && M.m) { var N = j(M.a, M.m, M.b, K); for (var O = 1; O < N.length; O++) L.push({ tipo: "reta", a: N[O - 1], b: N[O] }); }
else L.push({ tipo: "reta", a: c(M.a.x, M.a.z), b: c(M.b.x, M.b.z) });
});
return L;
}
function m(J, K) {
var L = [];
for (var M = 0; M + 1 < J.length; M++) if (d(J[M], J[M + 1]) > 1e-6) L.push({ tipo: "reta", a: J[M], b: J[M + 1] });
if (K && J.length >= 3 && d(J[J.length - 1], J[0]) > 1e-6) L.push({ tipo: "reta", a: J[J.length - 1], b: J[0] });
return L;
}
function n(J, K, L) {
var M = J.length; if (M < 2 || !b(L) || Math.abs(L) < 1e-12) return J.map(function (ba) { return c(ba.x, ba.z); });
var N = [];
var O = K ? M : M - 1;
for (var P = 0; P < O; P++) {
var Q = J[P], R = J[(P + 1) % M], S = d(Q, R); if (S < 1e-9) { N.push(null); continue; }
var T = (R.x - Q.x) / S, U = (R.z - Q.z) / S, V = U, W = -T;
N.push({ o: c(Q.x + V * L, Q.z + W * L), u: c(T, U), f: c(R.x + V * L, R.z + W * L) });
}
function X(ba, ca) {
if (!ba || !ca) return null;
var da = ba.u.x * ca.u.z - ba.u.z * ca.u.x; if (Math.abs(da) < 1e-9) return null;
var ea = ca.o.x - ba.o.x, fa = ca.o.z - ba.o.z, ga = (ea * ca.u.z - fa * ca.u.x) / da;
return c(ba.o.x + ba.u.x * ga, ba.o.z + ba.u.z * ga);
}
var Y = [];
for (var Z = 0; Z < M; Z++) {
var _ = K ? N[(Z - 1 + O) % O] : (Z > 0 ? N[Z - 1] : null), $ = (K || Z < O) ? N[Z % O] : null;
var aa = (_ && $) ? X(_, $) : null;
if (!aa) aa = $ ? c($.o.x, $.o.z) : (_ ? c(_.f.x, _.f.z) : c(J[Z].x, J[Z].z));
Y.push(c(e(aa.x), e(aa.z)));
}
return Y;
}
function o(J, K, L) {
var M = J.length, N = [], O = 0;
if (M < 2 || !(L > 0)) return { segmentos: m(J, K), semRaio: 0 };
var P = [];
for (var Q = 0; Q < M; Q++) {
var R = K || Q > 0, S = K || Q < M - 1;
if (!R || !S) { P.push(null); continue; }
var T = J[Q], U = J[(Q - 1 + M) % M], V = J[(Q + 1) % M];
var W = d(U, T), X = d(V, T); if (W < 1e-9 || X < 1e-9) { P.push(null); continue; }
var Y = c((U.x - T.x) / W, (U.z - T.z) / W), Z = c((V.x - T.x) / X, (V.z - T.z) / X);
var _ = Math.max(-1, Math.min(1, Y.x * Z.x + Y.z * Z.z)), $ = Math.acos(_);
if ($ < 1e-3 || Math.PI - $ < 1e-3) { P.push(null); continue; }
var aa = L / Math.tan($ / 2);
if (aa > W / 2 + 1e-9 || aa > X / 2 + 1e-9) { P.push(null); O++; continue; }
var ba = Y.x + Z.x, ca = Y.z + Z.z, da = Math.sqrt(ba * ba + ca * ca); ba /= da; ca /= da;
var ea = L / Math.sin($ / 2), fa = c(T.x + ba * ea, T.z + ca * ea);
P.push({ t1: c(e(T.x + Y.x * aa), e(T.z + Y.z * aa)), t2: c(e(T.x + Z.x * aa), e(T.z + Z.z * aa)), m: c(e(fa.x - ba * L), e(fa.z - ca * L)) });
}
var ga = K ? M : M - 1;
for (var ha = 0; ha < ga; ha++) {
var ia = ha, ja = (ha + 1) % M;
var ka = P[ia] ? P[ia].t2 : J[ia], la = P[ja] ? P[ja].t1 : J[ja];
if (d(ka, la) > 1e-6) N.push({ tipo: "reta", a: c(ka.x, ka.z), b: c(la.x, la.z) });
if (P[ja] && (K || ja < M - 1)) N.push({ tipo: "arco", a: P[ja].t1, b: P[ja].t2, m: P[ja].m });
}
return { segmentos: N, semRaio: O };
}
function p(J) {
var K = [];
for (var L = 0; L < J.length; L++) {
var M = J[L]; if (M.tipo === "arco") return null;
if (!K.length) K.push(c(M.a.x, M.a.z));
else if (d(K[K.length - 1], M.a) > 1e-6) return null;
K.push(c(M.b.x, M.b.z));
}
return K;
}
function q(J) {
var K = (J || []).filter(function (ga) { return ga && ga.tipo !== "arco" && ga.a && ga.b && d(ga.a, ga.b) > 1e-6; });
if (K.length < 3) return null;
var L = K.map(function () { return false; }), M = [{ a: K[0].a, b: K[0].b }], N, O;
L[0] = true;
for (N = 1; N < K.length; N++) {
var P = M[M.length - 1].b, Q = -1, R = false, S = 1.0;
for (O = 0; O < K.length; O++) {
if (L[O]) continue;
var T = d(P, K[O].a), U = d(P, K[O].b);
if (T < S) { S = T; Q = O; R = false; }
if (U < S) { S = U; Q = O; R = true; }
}
if (Q < 0) return null;
L[Q] = true; M.push(R ? { a: K[Q].b, b: K[Q].a } : { a: K[Q].a, b: K[Q].b });
}
if (d(M[M.length - 1].b, M[0].a) >= 1.0) return null;
var V = [], W = M.length;
for (N = 0; N < W; N++) {
var X = M[(N - 1 + W) % W], Y = M[N];
var Z = X.b.x - X.a.x, _ = X.b.z - X.a.z, $ = Y.b.x - Y.a.x, aa = Y.b.z - Y.a.z, ba = Z * aa - _ * $;
if (Math.abs(ba) < 1e-9 * Math.sqrt((Z * Z + _ * _) * ($ * $ + aa * aa))) return null;
var ca = ((Y.a.x - X.a.x) * aa - (Y.a.z - X.a.z) * $) / ba;
V.push(c(e(X.a.x + Z * ca), e(X.a.z + _ * ca)));
}
var da = 0; for (N = 0; N < W; N++) { var ea = V[N], fa = V[(N + 1) % W]; da += ea.x * fa.z - fa.x * ea.z; }
return Math.abs(da) / 2 > 0.01 ? V : null;
}
function r(J, K) {
var L = false;
for (var M = 0, N = K.length - 1; M < K.length; N = M++) {
var O = K[M], P = K[N];
if (((O.z > J.z) !== (P.z > J.z)) && (J.x < (P.x - O.x) * (J.z - O.z) / ((P.z - O.z) || 1e-12) + O.x)) L = !L;
}
return L;
}
function s(J) { var K = 0; for (var L = 0, M = J.length - 1; L < J.length; M = L++) K += (J[M].x + J[L].x) * (J[M].z - J[L].z); return Math.abs(K / 2); }
function t(J, K, L) {
var M = L.x - K.x, N = L.z - K.z, O = M * M + N * N, P = O > 0 ? Math.max(0, Math.min(1, ((J.x - K.x) * M + (J.z - K.z) * N) / O)) : 0;
return d(J, c(K.x + M * P, K.z + N * P));
}
function u(J) {
if (J.length < 3) return J;
var K = [J[0]];
for (var L = 1; L < J.length - 1; L++) {
var M = K[K.length - 1], N = J[L], O = J[L + 1];
var P = (N.x - M.x) * (O.z - M.z) - (N.z - M.z) * (O.x - M.x), Q = d(M, O);
if (Q > 1e-9 && Math.abs(P) / Q < 2e-4) continue;
K.push(N);
}
K.push(J[J.length - 1]);
return K;
}
var v = {
dubl: true,
ferramentas: function (J) {
var K = [{ id: "linha", rotulo: "Linha", icone: "linha", dica: "Clique ponto a ponto.", pontos: "livre" }];
if (J !== "eixo" && J !== "guarda") K.push({ id: "retangulo", rotulo: "Retângulo", icone: "retangulo", dica: "Dois cantos opostos.", pontos: 2 });
return K;
},
gerar: function (J, K, L) {
K = (K || []).filter(function (O) { return O && b(O.x) && b(O.z); });
if (J === "retangulo") {
if (K.length < 2) return { segmentos: [], fechado: true };
var M = K[0], N = K[1];
if (Math.abs(N.x - M.x) < 1e-6 || Math.abs(N.z - M.z) < 1e-6) return { segmentos: [], fechado: true };
return { segmentos: m([c(M.x, M.z), c(N.x, M.z), c(N.x, N.z), c(M.x, N.z)], true), fechado: true };
}
return { segmentos: m(K, false), fechado: false };
},
previa: function (J, K, L, M) { return this.gerar(J, (K || []).concat(L ? [L] : []), M); }
};
function w() { try { return !!(a.BimPrevia && a.BimPrevia.modelador()); } catch (J) { return false; } }
function x() { return a.BIM || null; }
function y() { return a.BimBarraOpcoes || null; }
function z() { return a.BimPrecisao || null; }
function A() { return a.Bim2D || null; }
function B() { var J = x(); try { return J && J.precisao ? J.precisao() : null; } catch (K) { return null; } }
function C(J) { try { if (a.BimShell && a.BimShell.status) a.BimShell.status(J); } catch (K) {} }
var D = "http://www.w3.org/2000/svg";
var E = { parede: 1, viga: 1, laje: 1, furo: 1, forro: 1, guarda: 1, eixo: 1 };
var F = { laje: 1, furo: 1, forro: 1 };
var G = ["Abre_para_fora", "Virar", "Inverter", "Espelhar"];
var H = { ciclo: {}, id: null, cur: null, forma: null, geo: null, gk1: null, gk2: null, dig: null, tMov: 0, ultEv: null, texto: "" };
var I = {
circulo3: h, amostrarArco: j, amostrar: k, emRetas: l, retasDe: m, deslocar: n, concordar: o,
polilinha: p, contornoDeLinhas: q, pontoEmPoligono: r, simplificar: u, DUBLE: v,
desenho: function () { var J = a.BimDesenho; return (J && typeof J.ferramentas === "function" && typeof J.gerar === "function") ? J : v; },
alvoForma: function (J) { return J; },
_conjuntoTelhado: function () { try { var J = a.BimP3UI; return !!(J && J.cfg && J.cfg("telhado").conjunto === true); } catch (K) { return false; } },
aceitaForma: function (J) {
if (!E[J] && !(J === "telhado" && this._conjuntoTelhado())) return false;
try { if (a.BimContornoUI && a.BimContornoUI.modoNovo(J)) return false; } catch (K) {}
if (J === "forro") { try { if (a.BimForroUI && a.BimForroUI.cfg().modo !== "contorno") return false; } catch (K) {} }
return true;
},
ativo: function () { return w() && !!this.api(); },
api: function () { var J = x(); try { return J && J.planta2d ? J.planta2d() : null; } catch (K) { return null; } },
ferramenta: function () {
var J = this.api(); if (!J) return null;
var K = J.traco(); if (!K.on || !K.sub) return null;
try { if (a.BimAmbienteUI && a.BimAmbienteUI.ferramenta && a.BimAmbienteUI.ferramenta()) return null; } catch (L) {}
return K.sub;
},
_def: function (J) { var K = A(); var L = K && K.def ? K.def(J) : null; return L && L.tipo === "planta" && L.nivel ? L : null; },
_vistaAtiva: function () { try { return a.Gestao && a.Gestao._bimVxEst ? a.Gestao._bimVxEst().ativa : null; } catch (J) { return null; } },
ocupado: function () {
var J = this._vistaAtiva(); if (!(this.ativo() && J)) return false;
if (this._def(J)) return !!this.ferramenta();
return !!(this.ferramenta() && a.BimVistaModelar && a.BimVistaModelar.ocupado(J, this.ferramenta()));
},
_escala: function (J) {
var K = A(), L = K && K._cache ? K._cache[J] : null;
var M = L && L.svg && L.svg.getScreenCTM ? L.svg.getScreenCTM() : null;
return M && M.a > 0 ? M.a : 100;
},
_tol: function (J, K) { return Math.max(0.005, (K || 12) / this._escala(J)); },
_geo: function (J) {
var K = x(), L = null; try { L = K && K.editarEstado ? K.editarEstado().estado : null; } catch (V) { L = null; }
var M = A(), N = M && M._cache ? M._cache[J] : null, O = N ? N.dados : null;
var P = this.ferramenta(), Q = (y() && y().snapLigado && y().TIPOS_SNAP && y().TIPOS_SNAP.indexOf("eixos") >= 0) ? !!(P && y().snapLigado("eixos")) : !!(P && ((a.MetalCriarUI && a.MetalCriarUI.querEixos && a.MetalCriarUI.querEixos(P)) ||
(a.MetalProntasUI && a.MetalProntasUI.querEixos && a.MetalProntasUI.querEixos(P)) ||
(y() && y().querEixos && y().querEixos(P)) ||
(y() && y().snapLigado && y().snapLigado("eixos"))));
if (H.geo && H.gk1 === L && H.gk2 === O && H.geo.id === J && H.gk3 === Q) return H.geo;
var R = z(), S = R ? R.geometria(L || {}, { avaliar: K && K.familiaAvaliar ? function (V, W, X) { return K.familiaAvaliar(V, W, X); } : null, eixos: Q }) : { els: [], segs: [], pontos: [] };
var T = S.segs.slice(), U = S.pontos.slice();
this._juntarDesenho(O, T, U);
H.geo = { id: J, els: S.els, segs: T, pontos: U, circs: S.circs || [] }; H.gk1 = L; H.gk2 = O; H.gk3 = Q;
return H.geo;
},
_juntarDesenho: function (J, K, L) {
var M = 0, N = 4000;
function O(P, Q) {
if (M >= N || d(P, Q) < 1e-4) return;
M++; var R = "d" + M;
K.push({ a: P, b: Q, id: R, k: "desenho" });
L.push({ p: P, tipo: "fim", id: R }, { p: Q, tipo: "fim", id: R }, { p: c((P.x + Q.x) / 2, (P.z + Q.z) / 2), tipo: "meio", id: R });
}
if (!J) return;
(J.cortes || []).forEach(function (P) {
if (!Array.isArray(P)) return;
var Q = u(P.filter(function (S) { return S && b(S[0]) && b(S[1]); }).map(function (S) { return c(S[0], S[1]); }));
for (var R = 0; R + 1 < Q.length; R++) O(Q[R], Q[R + 1]);
});
(J.linhas || []).forEach(function (P) { if (P && b(P[0]) && b(P[1]) && b(P[2]) && b(P[3])) O(c(P[0], P[1]), c(P[2], P[3])); });
},
_alvo: function (J, K, L) {
var M = this._geo(J), N = this._tol(J, 8), O = K === "familia" && this._familiaHospedada(), P = null, Q = Infinity;
M.els.forEach(function (S) {
if (O && S.tipo !== "parede") return;
if (S.cantos && S.cantos.length >= 3 && r(L, S.cantos)) { var T = s(S.cantos); if (T < Q) { Q = T; P = S.id; } }
});
if (P != null) return P;
var R = N;
M.els.forEach(function (S) {
if (O && S.tipo !== "parede") return;
(S.segs || []).forEach(function (T) { var U = t(L, T.a, T.b); if (U < R) { R = U; P = S.id; } });
});
return P;
},
_familiaHospedada: function () {
var J = this.api(), K = J ? J.traco() : null, L = K && K.famSel, M = x();
if (!L || !M) return false;
try {
var N = a.FamiliaUI && a.FamiliaUI.biblioteca ? a.FamiliaUI.biblioteca() : [];
var O = N.filter(function (Q) { return Q.id === L.famId; })[0];
if (O) return O.hospedagem === "parede";
var P = M.familiaAvaliar(L.famId, L.tipoId, L.inst || {}); return !!(P && P.abertura);
} catch (Q) { return false; }
},
_base: function (J) {
var K = H.forma;
if (K && K.sub === J && K.pts.length) { var L = K.pts[K.pts.length - 1]; return { snap: L, ang: K.f.pontos === "livre" ? L : null }; }
var M = x(), N = M && M.precisao ? M.precisao() : null;
if (N && N.ferramenta && N.ferramenta()) { var O = N.basePlanta ? N.basePlanta() : null; return { snap: O, ang: O }; }
if (J === "telhado" && a.BimP3UI && a.BimP3UI._m3d && a.BimP3UI._m3d.base) { var P = a.BimP3UI._m3d.base(); if (P) return { snap: P, ang: P }; }
var Q = this.api(), R = Q ? Q.traco() : null;
var S = (J === "laje" || J === "furo") && R && R.lajeModo === "retangulo" && R.pts.length === 1;
if (R && R.p1) return { snap: R.p1, ang: y() && y().ehTraco(J) && !S ? R.p1 : null };
return { snap: null, ang: null };
},
_ponto: function (J, K, L, M) {
var N = c(L[0], L[1]), O = z(), P = y(), Q = P ? P.cfg(M) : null, R = this._base(M), S = this._tol(J, 12);
var T = null, U = [], V = null;
if (M === "familia" && this._familiaHospedada()) {
var W = this._alvo(J, "familia", N), X = W != null ? this.vaoEm(this._paredeDe(W), N, 1 / this._escala(J)) : null;
return { p: X && X.pose ? c(X.pose.x, X.pose.z) : N, raw: N, sn: null, tol: S, base: null, graus: null, dist: 0, travado: false, lista: [], tabIdx: 0, tabN: 0, vao: X };
}
if (O && Q && Q.snap) {
var Y = {}; (O.TIPOS || []).forEach(function (fa) { Y[fa] = !Q.tipos || Q.tipos[fa] !== false; }); Y.grade = !!Q.grade && Y.grade;
U = O.snapTodos(N, this._geo(J), { tol: S, tipos: Y, ref: R.snap, grade: Q.grade ? Q.passo : 0, prefereCentro: !!(O.CENTRO_SUB && O.CENTRO_SUB[M]) });
V = O.escolherCiclo(H.ciclo, U, K && isFinite(K.clientX) ? { x: K.clientX, y: K.clientY } : null, false);
T = V.sn;
}
var Z = T ? c(T.p.x, T.p.z) : N, _ = !!(T && O && (O.forteParaTrava ? O.forteParaTrava(M, T, (this._geo(J) || {}).els, O.CLASSE) : (O.CLASSE[T.sub || T.tipo] <= 1 || T.tipo === "paralelo" || T.tipo === "rastreamento"))), $ = null;
if (R.ang && P && !_) {
var aa = !T || T.tipo === "grade";
$ = P.ajustarPontoCom(R.ang, aa ? N : Z, Q, !!(K && K.shiftKey));
if ($.travado) {
if (aa && Q.snap && Q.grade) $ = P.arredondar(R.ang, $, Q.passo);
Z = $.p;
T = (aa && T) ? { p: Z, tipo: "grade" } : (T && d(Z, T.p) <= 1e-6 ? T : null);
}
}
if (M === "inst" && a.BimInstUI && a.BimInstUI.alinharPonto) {
var ba = a.BimInstUI, ca = !!(ba.alvoEm && ba.alvoEm(N)) || !!(a.HidSelecaoUI && a.HidSelecaoUI.encaixeDoClique && a.HidSelecaoUI.encaixeDoClique(ba.cfg && ba.cfg.sistema));
if (ca) { if (a.HidGuias) a.HidGuias.limpar(); }
else { var da = ba.alinharPonto(R.ang || null, Z, K, { desenhar: true }); if (da) { Z = c(da.p.x, da.p.z); if (T && d(Z, T.p) > 1e-6) T = null; } }
}
var ea = R.ang || R.snap;
return { p: Z, raw: N, sn: T, tol: S, base: ea, graus: ea && d(ea, Z) > 1e-9 && P ? P.grausDe(ea, Z) : null, dist: ea ? d(ea, Z) : 0, travado: !!($ && $.travado),
lista: U, tabIdx: V ? V.idx : 0, tabN: V ? V.n : 0 };
},
_nivelDaPlanta: function (J) {
var K = a.BimArqUI; if (!K || !K.ativo || !K.ativo() || !J || !J.nivel) return;
try {
var L = K.niveis() || [], M = L.some(function (N) { return String(N.id) === String(J.nivel.id); });
if (M && String((K.cfg() || {}).nivelId) !== String(J.nivel.id)) {
K.cfg().nivelId = J.nivel.id; K.enviar();
if (y() && y().pintar) y().pintar();
C("Nível atual: " + J.nivel.nome + " (a planta aberta).");
} else if (K.garantirContexto) K.garantirContexto();
} catch (N) {}
},
modoForma: function (J) {
var K = y(); if (!this.aceitaForma(J) || !K) return null;
var L = K.formaAtual(J); if (!L) return null;
if (J === "telhado") { try { var M = a.BimP3UI && a.BimP3UI._m3d; if (M && M.quedaPendente && M.quedaPendente()) return null; } catch (O) {} }
if (L.id === "linha") {
var N = K.cfg(J);
if (J === "parede" && (Math.abs(N.desloc) > 1e-9 || N.raio > 1e-9)) return { id: "linha", rotulo: L.rotulo, pontos: "livre", composta: true };
return null;
}
return L;
},
_opcoesForma: function (J) { var K = y() ? y().cfg(J) : {}; return { alvo: J, lados: K.lados, raio: K.raio, desloc: K.desloc }; },
_formaPonto: function (J, K, L, M, N) {
var O = H.forma;
if (!O || O.sub !== J || O.f.id !== K.id) { this._formaLimpar(); O = H.forma = { sub: J, f: K, pts: [], picks: [] }; }
if (K.id === "selecionarLinhas") {
var P = N ? this._geo(N) : null, Q = null, R = N ? this._tol(N, 10) : 0.2;
(P ? P.segs : []).forEach(function (T) { var U = t(M, T.a, T.b); if (U < R) { R = U; Q = T; } });
if (!Q) { C("Selecionar linhas: clique perto de uma linha (parede, eixo ou linha do desenho). Enter cria."); return; }
O.picks.push({ tipo: "reta", a: c(Q.a.x, Q.a.z), b: c(Q.b.x, Q.b.z) });
C(O.picks.length + " linha(s) — clique outra ou Enter para criar.");
return;
}
var S = N ? this._tol(N, 10) : 0.15;
if (K.pontos === "livre" && O.pts.length >= 3 && d(L, O.pts[0]) <= S) { this._formaConcluir(true); return; }
O.pts.push(c(L.x, L.z));
if (typeof K.pontos === "number" && O.pts.length >= K.pontos) { this._formaConcluir(false); return; }
C(this._formaDica(O));
},
_formaDica: function (J) {
if (!J) return "";
if (J.f.pontos === "livre") return J.f.rotulo + ": " + J.pts.length + " ponto(s) — Enter termina; clique no 1º ponto fecha; Esc cancela.";
return J.f.rotulo + ": ponto " + (J.pts.length + 1) + " de " + J.f.pontos + (J.f.dica ? " (" + J.f.dica + ")" : "") + ". Esc cancela.";
},
_formaLimpar: function () {
H.forma = null;
var J = this.api(); if (J && J.previa3d) J.previa3d(null);
if (H.id) this._desenhar(H.id);
},
_formaConcluir: function (J) {
var K = H.forma; if (!K) return false;
var L = this.desenho(), M = this._opcoesForma(K.sub), N = null;
if (K.f.id === "selecionarLinhas") N = { segmentos: K.picks.slice(), fechado: false };
else if (K.f.composta) N = { segmentos: m(K.pts, J), fechado: !!J };
else { try { N = L.gerar(K.f.id, K.pts.slice(), M); } catch (Q) { N = null; } }
this._formaLimpar();
if (!N || !N.segmentos || !N.segmentos.length) { C("A forma não gerou nenhum trecho: confira os pontos."); return false; }
if (J && !N.fechado && N.segmentos.length >= 2) {
var O = N.segmentos[0], P = N.segmentos[N.segmentos.length - 1];
if (d(P.b, O.a) > 1e-6) N.segmentos.push({ tipo: "reta", a: c(P.b.x, P.b.z), b: c(O.a.x, O.a.z) });
N.fechado = true;
}
return this._criar(K.sub, N);
},
_criar: function (J, K) {
var L = this.api(); if (!L) return false;
var M = K.segmentos.filter(function (Y) { return Y && Y.a && Y.b && b(Y.a.x) && b(Y.a.z) && b(Y.b.x) && b(Y.b.z); }), N = !!K.fechado, O = "";
if (J === "telhado") {
var P = p(M), Q = null;
if (P && P.length > 2 && N) { if (d(P[0], P[P.length - 1]) < 1e-6) P.pop(); Q = P; }
if (!Q) Q = q(M);
var R = a.BimP3UI && a.BimP3UI._m3d;
if (!Q || Q.length < 3) { C("Telhado: as linhas não fecham um contorno. Escolha 3 ou mais linhas que se emendam (cada ponta a menos de 1 m da próxima) e tecle Enter."); return false; }
if (!R || !R.criarPorContorno) { C("Telhado: a ferramenta não está pronta para receber o contorno."); return false; }
return !!R.criarPorContorno(Q, {});
}
if (F[J] || J === "guarda") {
var S = k(M, 10);
if (N && S.length > 2 && d(S[0], S[S.length - 1]) < 1e-6) S.pop();
var T = L.contorno(S);
this._status(); return T;
}
if (J === "parede") {
var U = y() ? y().cfg("parede") : { desloc: 0, raio: 0 }, V = p(M);
if (V && N && V.length > 2 && d(V[0], V[V.length - 1]) < 1e-6) V.pop();
if (Math.abs(U.desloc) > 1e-9) {
if (V) { V = n(V, N, U.desloc); M = m(V, N); }
else O = " (o deslocamento vale para traço reto; com arco a parede fica na linha clicada)";
}
if (U.raio > 1e-9 && V) { var W = o(V, N, U.raio); M = W.segmentos; if (W.semRaio) O += " — " + W.semRaio + " canto(s) sem espaço para o raio de " + f(U.raio) + " m ficaram vivos"; }
} else M = l(M, 10);
var X = L.criarSegmentos(J, M);
if (X && X.ok) C((y() ? y().rotulo(J) : J) + ": " + X.n + " peça(s) criada(s) de uma vez (Ctrl+Z desfaz a forma inteira)" + O + ".");
else C("Nada foi criado: os trechos ficaram curtos demais.");
return !!(X && X.ok);
},
clique2d: function (J, K, L) {
if (!this.ativo() || !L || (K && K.button !== 0)) return false;
var M = this.ferramenta(); if (!M) return false;
if (M === "inst" && a.BimInstUI && a.BimInstUI.cliqueCorte && a.BimInstUI.cliqueCorte(J, K, L)) return true;
if (M === "telhado" && a.BimTelhadoCorte && a.BimTelhadoCorte.cliqueCorte && a.BimTelhadoCorte.cliqueCorte(J, K, L)) return true;
var N = this._def(J);
if (!N) return !!(a.BimVistaModelar && a.BimVistaModelar.clique(J, K, L, M));
var O = K && K.target && K.target.closest ? K.target.closest("[data-pm-virar]") : null;
if (O) { this._virarColocada(O.getAttribute("data-pm-virar")); return true; }
this._nivelDaPlanta(N);
H.id = J;
var P = this._ponto(J, K, L, M);
if (P.vao && !P.vao.c.ok) { H.cur = P; this._desenhar(J); C(P.vao.c.erro + " Nada foi colocado."); return true; }
if (M === "inst" && P.raw && a.BimInstUI && a.BimInstUI.alvoEm && a.BimInstUI.alvoEm(P.raw)) P.p = P.raw;
this._fecharDig();
var Q = null, R = null;
if (M === "inst") {
try { var S = A() && A()._cache ? A()._cache[J] : null, T = S && S.svg ? S.svg.querySelector("g.pm-tubo-prev") : null;
if (T && T.style.display !== "none") { Q = T.cloneNode(true); Q.setAttribute("class", "pm-tubo-fixo"); Q.removeAttribute("data-pm-tubo-prev"); var U = x() && x().editarOps ? x().editarOps() : null; R = U ? [U.length, U[U.length - 1]] : null; } } catch (W) { Q = null; }
}
this._aplicarPonto(J, M, P.p, P.raw, { shift: !!(K && K.shiftKey), ctrl: !!(K && (K.ctrlKey || K.metaKey)), alt: !!(K && K.altKey) }, P.tol);
if (Q && R) { try { var V = x().editarOps(); if (V.length > R[0]) A().fixarJa(J, Q); } catch (W) {} }
H.ciclo = {};
H.cur = this._ponto(J, K, L, M); this._desenhar(J);
return true;
},
_aplicarPonto: function (J, K, L, M, N, O) {
var P = this.api(); if (!P) return;
var Q = this.modoForma(K);
if (Q) { this._formaPonto(K, Q, L, M, J); this._desenhar(J); return; }
var R = x(), S = R && R.precisao ? R.precisao() : null;
if (S && S.ferramenta && S.ferramenta() && S.cliquePlanta) { N.raw = M; N.tol = O; S.cliquePlanta(L, this._alvo(J, K, M), N); this._status(); return; }
var T = P.traco();
if (F[K] && T.pts.length >= 3 && d(L, T.pts[0]) <= (O || 0.1)) { P.fechar(); this._status(); return; }
P.clique(L, { alvoId: this._alvo(J, K, M), shift: N.shift, ctrl: N.ctrl });
this._status();
},
_status: function () {
var J = this.api(); if (!J) return;
var K = String(J.traco().dica || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
if (K) C(K);
},
mover2d: function (J, K, L) {
var M = this;
var N = A(), O = N && N._cache ? N._cache[J] : null; if (!O || !O.el) return;
var P = this.ativo() ? this.ferramenta() : null;
if (P === "inst" && !this._def(J) && a.BimInstUI && a.BimInstUI.moverCorte && a.BimInstUI.moverCorte(J, K, L)) return;
if (P === "telhado" && !this._def(J) && a.BimTelhadoCorte && a.BimTelhadoCorte.moverCorte && a.BimTelhadoCorte.moverCorte(J, K, L)) return;
if (P && !this._def(J) && a.BimVistaModelar && a.BimVistaModelar.mover(J, K, L, P)) return;
if (!P || !this._def(J)) { if (O.el.hasAttribute("data-pm-ferr")) { O.el.removeAttribute("data-pm-ferr"); this._limparCamada(J); } return; }
O.el.setAttribute("data-pm-ferr", P);
if (!L) return;
H.ultEv = { x: K.clientX, y: K.clientY, shift: !!K.shiftKey };
if (P === "inst" && typeof requestAnimationFrame === "function") {
H.pend = { id: J, ev: K, p: L, sub: P };
if (!H.raf) H.raf = requestAnimationFrame(function () {
H.raf = 0; var R = H.pend; H.pend = null; if (!R || !M.ferramenta()) return;
var S = performance.now();
H.id = R.id; H.cur = M._ponto(R.id, R.ev, R.p, R.sub);
try { if (H.cur && H.cur.p && a.BimInstUI && a.BimInstUI.sugestaoMover) a.BimInstUI.sugestaoMover({ x: H.cur.p.x, z: H.cur.p.z }); } catch (T) {}
M._desenhar(R.id);
H.medidas = H.medidas || []; H.medidas.push(performance.now() - S); if (H.medidas.length > 400) H.medidas.shift();
});
return;
}
var Q = Date.now(); if (Q - H.tMov < 25) return; H.tMov = Q;
H.id = J; H.cur = this._ponto(J, K, L, P);
this._desenhar(J);
},
aposDesenhar: function (J) { var K = this; if (H.id === J && this.ferramenta()) setTimeout(function () { if (H.id === J && K.ferramenta()) K._desenhar(J); }, 0); },
tuboPrev: function () { return H.tuboPrev || null; },
tempos: function () { return (H.medidas || []).slice(); },
redesenharSugestao: function () {
if (!(H.id && this.ferramenta())) return;
this._sugPedido = this._nDesenho || 0;
if (this._sugRaf) return;
var J = this;
var K = function () { J._sugRaf = 0; if ((J._nDesenho || 0) !== J._sugPedido) return; if (H.id && J.ferramenta()) J._desenhar(H.id); };
this._sugRaf = (typeof requestAnimationFrame === "function") ? requestAnimationFrame(K) : setTimeout(K, 16);
},
_sugestaoPlanta: function (J, K) {
var L = a.BimInstUI, M = L && L.sugestaoSegs ? L.sugestaoSegs() : [], N = a.BimInst;
if (!M || !M.length) return 0;
var O = 0;
M.forEach(function (P) {
var Q = P.sistema === "ventilacao" ? "#2e7d32" : ((N && N.SISTEMAS && N.SISTEMAS[P.sistema] && N.SISTEMAS[P.sistema].cor) || "#b0413e");
var R;
if (P.vertical) {
R = document.createElementNS(D, "circle"); R.setAttribute("cx", e(P.a.x)); R.setAttribute("cy", e(P.a.z)); R.setAttribute("r", e(5 * K));
} else {
R = document.createElementNS(D, "line"); R.setAttribute("x1", e(P.a.x)); R.setAttribute("y1", e(P.a.z)); R.setAttribute("x2", e(P.b.x)); R.setAttribute("y2", e(P.b.z));
}
R.setAttribute("class", "pm-sugestao"); R.setAttribute("data-sistema", P.sistema || ""); R.setAttribute("vector-effect", "non-scaling-stroke");
R.style.stroke = Q; J.appendChild(R); O++;
});
return O;
},
_tuboLimpar: function (J) { var K = J && J.svg ? J.svg.querySelector("g.pm-tubo-prev") : null; if (K && K.parentNode) K.parentNode.removeChild(K); },
_tuboCfg: function () {
var J = a.BimInstUI, K = J && J.cfg; if (!K || ["tubo", "eletroduto", "eletrocalha", "duto"].indexOf(K.ferramenta) < 0) return null;
return a.BimTuboPrevia && a.BimInst ? K : null;
},
_tuboPlanta: function (J, K, L, M, N) {
var O = this._tuboCfg(), P = a.BimTuboPrevia; if (!O || !P || !M || !N) { this._tuboLimpar(K); return; }
var Q = x(), R = null; try { R = Q.editarEstado().estado; } catch (oa) { R = null; }
var S = a.BimInst, T = ((R && R.instalacoes && R.instalacoes.trechos) || []);
var U = P.preparar(O, T, { x: M.x, z: M.z }, { x: N.x, z: N.z }, a.HidGeo, S.MATERIAIS, S.SISTEMAS);
if (!(U.faixa.L > 1e-6)) { this._tuboLimpar(K); return false; }
var V = K.svg.querySelector("g.pm-tubo-prev"), W = 1 / this._escala(J), X = false;
if (!V) {
X = true; V = document.createElementNS(D, "g"); V.setAttribute("class", "pm-tubo-prev"); V.setAttribute("pointer-events", "none"); V.setAttribute("data-pm-tubo-prev", "1");
var Y = document.createElementNS(D, "polygon"); Y.setAttribute("class", "pm-tubo-faixa"); Y.setAttribute("vector-effect", "non-scaling-stroke"); V.appendChild(Y);
for (var Z = 0; Z < 2; Z++) {
var _ = document.createElementNS(D, "g"); _.setAttribute("class", "pm-tubo-cx"); _.style.display = "none";
var $ = document.createElementNS(D, "line"), aa = document.createElementNS(D, "circle");
[$, aa].forEach(function (oa) { oa.setAttribute("vector-effect", "non-scaling-stroke"); _.appendChild(oa); });
$.setAttribute("class", "pm-tubo-barra"); aa.setAttribute("class", "pm-tubo-disco"); V.appendChild(_);
}
H.tuboCriados = (H.tuboCriados || 0) + 1;
}
if (V.parentNode !== K.svg) K.svg.insertBefore(V, L && L.parentNode === K.svg ? L : null);
var ba = V.firstChild, ca = U.faixa.pts, da = U.cor;
ba.setAttribute("points", e(ca[0].x) + "," + e(ca[0].z) + " " + e(ca[1].x) + "," + e(ca[1].z) + " " + e(ca[2].x) + "," + e(ca[2].z) + " " + e(ca[3].x) + "," + e(ca[3].z));
ba.style.fill = da; ba.style.fillOpacity = "0.55"; ba.style.stroke = da; ba.style.strokeWidth = "0.9";
ba.setAttribute("data-de", String(U.de)); ba.setAttribute("data-comp", String(e(U.faixa.L)));
var ea = V.querySelectorAll("g.pm-tubo-cx"), fa;
for (fa = 0; fa < ea.length; fa++) {
var ga = U.conexoes[fa], ha = ea[fa];
if (!ga) { ha.style.display = "none"; continue; }
var ia = ga.simbolo, ja = ha.firstChild, ka = ha.lastChild;
ha.style.display = ""; ha.setAttribute("data-conexao", ga.tipo); ha.setAttribute("data-simbolo", ia.chave); ha.setAttribute("data-graus", String(ga.graus));
ka.setAttribute("cx", e(ga.x)); ka.setAttribute("cy", e(ga.z)); ka.setAttribute("r", e(ia.raio));
ka.style.fill = ga.tipo === "te" ? "var(--d2-papel, #fff)" : da; ka.style.fillOpacity = ga.tipo === "te" ? "0.9" : "0.9"; ka.style.stroke = da; ka.style.strokeWidth = "1.2";
if (ga.tipo === "te" && ga.hx != null) {
var la = Math.sqrt(ga.hx * ga.hx + ga.hz * ga.hz) || 1, ma = ga.hx / la * ia.barra / 2, na = ga.hz / la * ia.barra / 2;
ja.setAttribute("x1", e(ga.x - ma)); ja.setAttribute("y1", e(ga.z - na)); ja.setAttribute("x2", e(ga.x + ma)); ja.setAttribute("y2", e(ga.z + na));
ja.style.stroke = da; ja.style.strokeWidth = "3"; ja.style.display = "";
} else ja.style.display = "none";
}
H.tuboPrev = { de: U.de, comp: U.faixa.L, cor: da, conexoes: U.conexoes.map(function (oa) { return { tipo: oa.tipo, graus: oa.graus }; }), criados: H.tuboCriados || 0, fresco: X };
return true;
},
_limparCamada: function (J) {
var K = A(), L = K && K._cache ? K._cache[J] : null; if (!L) return;
var M = L.svg ? L.svg.querySelector("g.pm-cam") : null; if (M) M.parentNode.removeChild(M);
this._tuboLimpar(L);
var N = L.tela ? L.tela.querySelector(".pm-rot") : null; if (N) N.style.display = "none";
var O = L.tela ? L.tela.querySelector(".pm-snaprot") : null; if (O) O.style.display = "none";
},
_desenhar: function (J) {
if (a.FerramaoGeral) a.FerramaoGeral.aviso("vista");
this._nDesenho = (this._nDesenho || 0) + 1;
var K = A(), L = K && K._cache ? K._cache[J] : null; if (!L || !L.svg) return;
var M = this.ferramenta(); if (!M) { this._limparCamada(J); return; }
var N = L.svg.querySelector("g.pm-cam");
if (!N) { N = document.createElementNS(D, "g"); N.setAttribute("class", "pm-cam"); N.setAttribute("pointer-events", "none"); }
if (N.parentNode !== L.svg || L.svg.lastChild !== N) L.svg.appendChild(N);
while (N.firstChild) N.removeChild(N.firstChild);
var O = this.api(), P = O ? O.traco() : null, Q = H.cur, R = 1 / this._escala(J);
function S(ra, sa) { var ta = document.createElementNS(D, ra); Object.keys(sa).forEach(function (ua) { ta.setAttribute(ua, sa[ua]); }); ta.setAttribute("vector-effect", "non-scaling-stroke"); N.appendChild(ta); return ta; }
function T(ra, sa, ta) { if (!ra || ra.length < 2) return null; var ua = ""; ra.forEach(function (va, wa) { ua += (wa ? "L" : "M") + e(va.x) + " " + e(va.z); }); if (ta) ua += "Z"; return S("path", { d: ua, "class": sa }); }
var U = H.forma;
if (U && U.sub === M) {
var V = [];
if (U.f.id === "selecionarLinhas") V = U.picks.slice();
else {
var W = null;
try { W = U.f.composta ? { segmentos: m(U.pts.concat(Q ? [Q.p] : []), false) } : this.desenho().previa(U.f.id, U.pts.slice(), Q ? Q.p : null, this._opcoesForma(M)); } catch (ra) { W = null; }
V = W && W.segmentos ? W.segmentos : [];
}
T(k(V, 6), "pm-forma");
U.pts.forEach(function (ra) { S("circle", { cx: e(ra.x), cy: e(ra.z), r: e(3 * R), "class": "pm-vert" }); });
} else if (P && P.p1 && Q && y() && y().ehTraco(M) && !F[M] && M !== "guarda") {
if (M === "parede" && d(P.p1, Q.p) > 1e-6) {
var X = Q.p.x - P.p1.x, Y = Q.p.z - P.p1.z, Z = Math.sqrt(X * X + Y * Y), _ = (P.esp || 0.15) / 2, $ = Y / Z * _, aa = -X / Z * _;
var ba = P.b2 ? this._wLinhaLoc(P.esp) : 0, ca = Math.atan2(-Y, X), da = -ba * Math.sin(ca), ea = -ba * Math.cos(ca);
T([c(P.p1.x + $ + da, P.p1.z + aa + ea), c(Q.p.x + $ + da, Q.p.z + aa + ea), c(Q.p.x - $ + da, Q.p.z - aa + ea), c(P.p1.x - $ + da, P.p1.z - aa + ea)], "pm-faixa", true);
var fa = P.b2 ? this._faixaNucleo(P.esp) : null;
if (fa) {
var ga = function (ra, sa) { return c(ra.x + (sa - ba) * Math.sin(ca), ra.z + (sa - ba) * Math.cos(ca)); };
T([ga(P.p1, fa[0]), ga(Q.p, fa[0]), ga(Q.p, fa[1]), ga(P.p1, fa[1])], "pm-nucleo", true);
T([P.p1, Q.p], "pm-puxa");
}
var ha = this._previaBlocos(P, Q.p);
if (ha) ha.blocos.forEach(function (ra) {
var sa = a.AlvPlanta.CORES[ra.tipo] || a.AlvPlanta.CORES.inteiro;
function ta(va) { return va.map(function (wa) { return c(wa[0], wa[1]); }); }
var ua = T(ta(ra.pts), "pm-bloco", true); if (ua) { ua.style.fill = sa.cor; ua.style.fillOpacity = sa.op; ua.style.stroke = "currentColor"; ua.style.strokeWidth = "1"; }
ra.alveolos.forEach(function (va) { var wa = T(ta(va.pts), "pm-bloco-furo", true); if (wa) { wa.style.fill = "none"; wa.style.stroke = "currentColor"; wa.style.strokeWidth = "0.6"; } });
});
}
var ia = M === "inst" ? this._tuboPlanta(J, L, N, P.p1, Q.p) : false;
if (!ia) T([P.p1, Q.p], "pm-elastico");
if (M === "inst") this._sugestaoPlanta(N, R);
}
var ja = M === "inst" && a.BimInstUI && a.BimInstUI._ref; if (ja && ja.pts && ja.pts.length) {
var ka = (a.BimInstUI.cfg && a.BimInstUI.cfg.perfil && a.BimInst && a.BimInst.COR_PERFIL) || "", la = T(ja.pts, "pm-elastico"); if (la && ka) la.style.stroke = ka; if (la) la.setAttribute("data-pm-ref", "1");
ja.pts.forEach(function (ra) { var sa = S("circle", { cx: e(ra.x), cy: e(ra.z), r: e(3 * R), "class": "pm-vert" }); if (ka) sa.style.stroke = ka; });
}
if (P && P.pts && P.pts.length && (F[M] || M === "guarda")) {
T(P.pts.concat(Q ? [Q.p] : []), "pm-elastico");
if (F[M] && Q && P.pts.length >= 2) T([Q.p, P.pts[0]], "pm-fecho");
P.pts.forEach(function (ra) { S("circle", { cx: e(ra.x), cy: e(ra.z), r: e(3 * R), "class": "pm-vert" }); });
}
if (M === "met-pronta-colocar" && Q && a.MetalProntasUI && a.MetalProntasUI.previaPlanta) {
var ma = null; try { ma = a.MetalProntasUI.previaPlanta(Q.p.x, Q.p.z); } catch (ra) { ma = null; }
if (ma) ma.segs.forEach(function (ra) { var sa = T([c(ra[0], ra[1]), c(ra[2], ra[3])], ra[4]); if (sa && ma.falta) sa.style.stroke = "var(--vermelho)"; });
}
if (M === "telhado" && a.BimP3UI && a.BimP3UI._m3d && a.BimP3UI._m3d.previaPlanta) {
var na = []; try { na = a.BimP3UI._m3d.previaPlanta(Q ? Q.p : null) || []; } catch (ra) { na = []; }
na.forEach(function (ra) { T(ra.pts, ra.cls, ra.fechar); });
}
if (M === "cob-descida" && a.BimDescidaUI) {
var oa = []; try { oa = a.BimDescidaUI.previaPlanta(Q ? Q.p : null) || []; } catch (ra) { oa = []; }
oa.forEach(function (ra) { T(ra.pts, ra.cls, ra.fechar); });
}
if (a.BimSubFerr) a.BimSubFerr.previaPlanta(M, Q ? Q.p : null).forEach(function (ra) { T(ra.pts, ra.cls, ra.fechar); });
if (M === "familia" && Q && this._familiaHospedada()) this._desenharVao(J, T, Q, P, S, R);
if (M === "familia") this._desenharSetas(J, N, R);
var pa = a.BimInstColocar, qa = !!(pa && pa.tela && pa.tela.engatado && pa.tela.engatado());
if (!qa && Q && Q.sn && Q.sn.tipo) {
(Q.sn.guias || []).forEach(function (ra) { T([ra.a, ra.b], "pm-guia"); });
this._marcador(S, Q.sn.tipo, Q.p, 6 * R, N);
}
if (Q && !Q.vao) { S("line", { x1: e(Q.p.x - 9 * R), y1: e(Q.p.z), x2: e(Q.p.x + 9 * R), y2: e(Q.p.z), "class": "pm-mira" }); S("line", { x1: e(Q.p.x), y1: e(Q.p.z - 9 * R), x2: e(Q.p.x), y2: e(Q.p.z + 9 * R), "class": "pm-mira" }); }
if (!(M === "inst" && P && P.p1 && Q && this._tuboCfg())) this._tuboLimpar(L);
this._rotulo(J, qa ? null : Q);
this._rotuloSnap(J, qa ? null : Q);
},
_faixaNucleo: function (J) {
var K = a.BimArq, L = a.BimArqUI; if (!K || !K.wLinhaLoc) return null;
var M = null; try { M = L && L.tipoParede ? L.tipoParede() : null; } catch (Q) { M = null; }
if (!M || !M.camadas) return null;
var N = { espessura: M.espessura > 0 ? M.espessura : J, tipoParede: M }, O = K.wLinhaLoc(N, 4), P = K.wLinhaLoc(N, 5);
return b(O) && b(P) && P - O > 1e-6 ? [O, P] : null;
},
_wLinhaLoc: function (J) {
var K = a.BimArq, L = a.BimArqUI, M = y(); if (!K || !K.linhaLocDe || !K.wLinhaLoc || !M) return 0;
var N = K.linhaLocDe(M.cfg("parede").linhaLoc); if (!N) return 0;
var O = null; try { O = L && L.tipoParede ? L.tipoParede() : null; } catch (Q) { O = null; }
var P = K.wLinhaLoc({ espessura: O && O.espessura > 0 ? O.espessura : J, tipoParede: O }, N);
return b(P) ? P : 0;
},
_marcador: function (J, K, L, M, N) {
var O = e(L.x), P = e(L.z), Q = "pm-snap pm-snap-" + K, R = z(), S = R && R.GLIFO ? R.GLIFO[K] : null;
if (S && N && N.ownerDocument) {
var T = document.createElementNS(D, "g");
T.setAttribute("class", Q + " pm-snap-glifo"); T.setAttribute("data-pm-snap", K);
T.setAttribute("transform", "translate(" + e(O - M) + " " + e(P - M) + ") scale(" + e(2 * M / 16) + ")");
T.innerHTML = S;
Array.prototype.forEach.call(T.querySelectorAll("*"), function (U) { U.setAttribute("vector-effect", "non-scaling-stroke"); });
N.appendChild(T);
return;
}
J("rect", { x: e(L.x - M), y: e(L.z - M), width: e(2 * M), height: e(2 * M), "class": Q });
},
_textoSnap: function (J) {
if (J && J.vao) return this.vaoTexto(J.vao);
if (!J || !J.sn || !J.sn.tipo) return "";
var K = z(), L = (K && K.ROTULO && K.ROTULO[J.sn.sub || J.sn.tipo]) || J.sn.tipo;
if (J.sn.tipo === "extensao") L = "prolongamento";
L = L.charAt(0).toUpperCase() + L.slice(1);
var M = L + (J.sn.y != null && isFinite(J.sn.y) ? " · cota " + f(J.sn.y) + " m" : "");
if (J.tabN > 1) M += " · Tab " + (J.tabIdx + 1) + "/" + J.tabN;
return M;
},
_rotuloSnap: function (J, K, L) {
var M = A(), N = M && M._cache ? M._cache[J] : null; if (!N || !N.tela) return;
var O = N.tela.querySelector(".pm-snaprot");
var P = this._textoSnap(K);
try { if (a.BimBarraSnaps && a.BimBarraSnaps.mostrarNome && !a.BimBarraSnaps.mostrarNome()) P = ""; } catch (T) {}
if (!P) { if (O) O.style.display = "none"; return; }
if (!O) { O = document.createElement("div"); O.className = "pm-snaprot"; O.setAttribute("aria-live", "off"); O.setAttribute("data-pm", "snaprot"); N.tela.appendChild(O); }
O.textContent = P; O.setAttribute("data-tipo", K.sn ? K.sn.tipo : "vao"); O.classList.toggle("pm-erro", !!(K.vao && !K.vao.c.ok));
var Q = N.tela.getBoundingClientRect(), R = L || H.ultEv, S = K.vao && K.vao.c.ok ? this._caixaDaPeca(N.svg) : null;
O.style.display = "";
if (S) { O.style.left = (S.x1 - Q.left + 10) + "px"; O.style.top = ((S.y0 + S.y1) / 2 - Q.top - 11) + "px"; }
else if (R) { O.style.left = (R.x - Q.left + 16) + "px"; O.style.top = (R.y - Q.top + 36) + "px"; }
},
_caixaDaPeca: function (J) {
var K = J ? J.querySelectorAll(".pm-cam [data-pm-frente], .pm-cam .pm-esq-arco, .pm-cam .pm-esq-folha") : [], L = null;
Array.prototype.forEach.call(K, function (M) {
var N = M.getBoundingClientRect(); if (!(N.width + N.height > 0)) return;
L = L ? { x1: Math.max(L.x1, N.right), y0: Math.min(L.y0, N.top), y1: Math.max(L.y1, N.bottom) } : { x1: N.right, y0: N.top, y1: N.bottom };
});
return L;
},
_paredeDe: function (J) {
var K = x(), L = null; try { L = K.editarEstado().estado; } catch (M) { return null; }
return ((L && L.caixas) || []).filter(function (M) { return M.id === J && M.tipo === "parede"; })[0] || null;
},
_familiaDef: function (J) {
try { var K = a.FamiliaUI && a.FamiliaUI.biblioteca ? a.FamiliaUI.biblioteca() : []; for (var L = 0; L < K.length; L++) if (K[L].id === J) return K[L]; } catch (M) {}
return null;
},
vaoEm: function (J, K, L) {
var M = x(), N = this.api(), O = N ? N.traco() : null, P = O && O.famSel, Q = a.BimVaoArr, R = a.BimEdit; if (!J || !K || !M || !P || !R) return null;
var S = {}, T = null, U = null, V = y(), W = V ? V.cfg("familia") : null; Object.keys(P.inst || {}).forEach(function (Z) { S[Z] = P.inst[Z]; });
S.Espessura_parede = J.espessura;
try { T = M.familiaAvaliar(P.famId, P.tipoId, S); U = M.editarEstado().estado; } catch (Z) { return null; }
if (!T || !T.abertura || !(T.abertura.largura > 0)) return null;
var X = Q && Q.colocar ? Q.colocar(U, function (Z, _, $) { return M.familiaAvaliar(Z, _, $); }, { famId: P.famId, tipoId: P.tipoId, inst: S }, J, K,
{ tol: 8 * (L || 0), passo: Q.passoDaTela(L), modos: Q.modos ? Q.modos() : null, livre: !!(W && W.snap === false) }) : null;
if (!X) {
var Y = J.comprimento / 2 - T.abertura.largura / 2;
X = { ok: Y > 0, motivo: Y > 0 ? "" : "naoCabe", erro: Y > 0 ? "" : "A parede é mais curta que o vão de " + f(T.abertura.largura) + " m.", t: Y > 0 ? Math.round(Math.max(-Y, Math.min(Y, R.tNaParede(J, K))) * 1000) / 1000 : 0, esq: null, dir: null, meio: false };
}
return { w: J, fam: this._familiaDef(P.famId), av: T, inst: S, c: X, pose: R.posicaoHospedada(J, X.t), k: this._chaveArmada() };
},
_chaveArmada: function () { var J = this.api(), K = J ? J.traco() : null; return K && K.famSel ? JSON.stringify(K.famSel) : ""; },
vaoTexto: function (J) {
if (!J) return ""; if (!J.c.ok) return J.c.erro;
var K = a.VaoInverter, L = K && K.posicao && J.fam ? K.posicao(J.fam, J.av, J.inst) : null, M = [];
if (J.c.meio) M.push("Meio do trecho");
if (L) M.push("Posição " + L.n + " de " + L.de + " · Espaço troca");
return M.join(" · ");
},
_desenharVao: function (J, K, L, M, N, O) {
var P = this._paredeDe(this._alvo(J, "familia", L.raw)), Q = a.VaoPrevia, R = L.vao;
if (!R || R.k !== this._chaveArmada()) R = L.vao = this.vaoEm(P, L.raw, O);
H.vao = null; if (!P) return;
var S = Math.cos(P.rotY), T = Math.sin(P.rotY), U = P.comprimento / 2, V = P.espessura / 2;
function W(Z, _) { return c(P.cx + Z * S + _ * T, P.cz - Z * T + _ * S); }
if (!P.arco) K([W(-U, -V), W(U, -V), W(U, V), W(-U, V)], "pm-hospede", true);
if (!R || !R.pose || !Q) return;
var X = Q.caminhos(Q.planta(R.fam, R.av, R.inst, R.pose)), Y = R.c.ok ? "" : " pm-choque"; if (!X) return;
H.vao = { parede: P.id, t: R.c.t, esq: R.c.esq, dir: R.c.dir, meio: !!R.c.meio, choque: !R.c.ok };
N("path", { d: X.vao, "class": "pm-vao pm-vao-peca" + Y });
N("path", { d: X.ombreiras, "class": "pm-ombreira" + Y });
[["linha", "pm-esq-linha"], ["vidro", "pm-esq-vidro"], ["corte", "pm-esq-corte"], ["arco", "pm-esq-arco"], ["folha", "pm-esq-folha"], ["ferragem", "pm-esq-ferragem"]].forEach(function (Z) {
if (X[Z[0]]) N("path", { d: X[Z[0]], "class": Z[1] + Y });
});
if (R.c.ok && !P.arco) this._cotasVao(N, O, W, P, R);
},
_cotasVao: function (J, K, L, M, N) {
var O = a.VaoInverter, P = O && O.posicao && N.fam ? O.posicao(N.fam, N.av, N.inst) : null, Q = P && P.fora ? -1 : 1, R = Q * (M.espessura / 2 + 16 * K), S = 4 * K;
function T(U, V) {
var W = V - U; if (!(W > 0.004)) return;
var X = L(U, R), Y = L(V, R), Z = L(U, R - S), _ = L(U, R + S), $ = L(V, R - S), aa = L(V, R + S), ba = L((U + V) / 2, R + Q * 9 * K);
J("path", { d: "M" + e(X.x) + " " + e(X.z) + "L" + e(Y.x) + " " + e(Y.z) + "M" + e(Z.x) + " " + e(Z.z) + "L" + e(_.x) + " " + e(_.z) + "M" + e($.x) + " " + e($.z) + "L" + e(aa.x) + " " + e(aa.z), "class": "pm-vcota" });
var ca = -(M.rotY || 0) * 180 / Math.PI; ca = ((ca % 180) + 180) % 180; if (ca > 90 + 1e-6) ca -= 180;
var da = J("text", { x: e(ba.x), y: e(ba.z), "font-size": e(11 * K), "text-anchor": "middle", "dominant-baseline": "central", transform: "rotate(" + e(ca) + " " + e(ba.x) + " " + e(ba.z) + ")", "class": "pm-vcota-tx", style: "stroke-width:" + e(3 * K) });
da.textContent = f(W);
}
if (N.c.esq != null) T(N.c.x0 - N.c.esq, N.c.x0);
if (N.c.dir != null) T(N.c.x1, N.c.x1 + N.c.dir);
},
_ladoDaSeta: function (J, K, L, M, N) {
var O = J && J.querySelector ? J.querySelector('[data-d2-rotulo="esq:' + K.id + '"] circle') : null;
if (O) { var P = (+O.getAttribute("cx") - K.x) * L + (+O.getAttribute("cy") - K.z) * M; if (isFinite(P) && Math.abs(P) > 1e-6) return P > 0 ? -1 : 1; }
return N ? 1 : -1;
},
_desenharSetas: function (J, K, L) {
var M = x(), N = null; try { N = M.editarEstado().estado; } catch (Q) { return; }
var O = this, P = K.ownerSVGElement;
((N && N.familias) || []).forEach(function (Q) {
if (!Q.host) return;
var R = O._paramVirar(Q.famId, Q.tipoId, Q.inst); if (!R) return;
var S = O._paredeDe(Q.host.id); if (!S) return;
var T = Math.cos(S.rotY), U = Math.sin(S.rotY), V = (S.espessura / 2 + 14 * L) * O._ladoDaSeta(P, Q, U, T, R.valor), W = U, X = T;
var Y = Q.x + W * V, Z = Q.z + X * V, _ = 6 * L;
var $ = document.createElementNS(D, "g"); $.setAttribute("class", "pm-seta"); $.setAttribute("data-pm-virar", Q.id); $.setAttribute("pointer-events", "all");
var aa = document.createElementNS(D, "title"); aa.textContent = "Virar o lado da folha"; $.appendChild(aa);
var ba = document.createElementNS(D, "circle"); ba.setAttribute("cx", e(Y)); ba.setAttribute("cy", e(Z)); ba.setAttribute("r", e(9 * L)); ba.setAttribute("class", "pm-seta-fundo"); $.appendChild(ba);
var ca = document.createElementNS(D, "path"); ca.setAttribute("vector-effect", "non-scaling-stroke");
ca.setAttribute("d", "M" + e(Y - W * _) + " " + e(Z - X * _) + "L" + e(Y + W * _) + " " + e(Z + X * _) +
"M" + e(Y + W * _ - T * _ * 0.6 - W * _ * 0.5) + " " + e(Z + X * _ + U * _ * 0.6 - X * _ * 0.5) + "L" + e(Y + W * _) + " " + e(Z + X * _) + "L" + e(Y + W * _ + T * _ * 0.6 - W * _ * 0.5) + " " + e(Z + X * _ - U * _ * 0.6 - X * _ * 0.5) +
"M" + e(Y - W * _ - T * _ * 0.6 + W * _ * 0.5) + " " + e(Z - X * _ + U * _ * 0.6 + X * _ * 0.5) + "L" + e(Y - W * _) + " " + e(Z - X * _) + "L" + e(Y - W * _ + T * _ * 0.6 + W * _ * 0.5) + " " + e(Z - X * _ - U * _ * 0.6 + X * _ * 0.5));
$.appendChild(ca); K.appendChild($);
});
K.setAttribute("pointer-events", "none");
},
_paramVirar: function (J, K, L) {
var M = x(), N = null; try { N = M ? M.familiaAvaliar(J, K, L || {}) : null; } catch (P) { N = null; }
if (!N || !N.valores) return null;
for (var O = 0; O < G.length; O++) if (Object.prototype.hasOwnProperty.call(N.valores, G[O])) return { nome: G[O], valor: !!(L && L[G[O]] != null ? L[G[O]] : N.valores[G[O]]) };
return null;
},
_virarColocada: function (J) {
var K = x(), L = null; try { L = K.editarEstado().estado; } catch (Q) { return false; }
var M = ((L && L.familias) || []).filter(function (Q) { return Q.id === J; })[0]; if (!M) return false;
var N = this._paramVirar(M.famId, M.tipoId, M.inst); if (!N) return false;
var O = {}; O[N.nome] = !N.valor;
var P = K.instanciaAlterar && K.instanciaAlterar(J, { inst: O });
C(P ? "Folha virada (" + (O[N.nome] ? "abre para fora" : "abre para dentro") + "). Ctrl+Z desfaz." : "Não consegui virar a folha.");
return !!P;
},
familiaVira: function () {
var J = this.api(), K = J ? J.traco() : null, L = K && K.famSel; if (!L) return null;
return this._paramVirar(L.famId, L.tipoId, L.inst);
},
familiaPosicao: function () {
var J = this.api(), K = J ? J.traco() : null, L = K && K.famSel, M = a.VaoInverter, N = x(); if (!L || !M || !M.posicao || !N) return null;
var O = this._familiaDef(L.famId), P = null; if (!O) return null;
try { P = N.familiaAvaliar(L.famId, L.tipoId, L.inst || {}); } catch (Q) { P = null; }
return P ? M.posicao(O, P, L.inst || {}) : null;
},
familiaPor: function (J) {
var K = this.api(); if (!K || !J) return null;
K.famInst(J);
if (y()) { if (J.Abre_para_fora != null) y().mudar("familia", "virar", !!J.Abre_para_fora); if (J.Mao_direita != null) y().mudar("familia", "mao", !!J.Mao_direita); y().pintar(); }
if (H.id) this._desenhar(H.id);
try { if (B() && B().repetir) B().repetir(); } catch (L) {}
try { if (a.BimVistaModelar && a.BimVistaModelar.repetir) a.BimVistaModelar.repetir(); } catch (L) {}
return this.familiaPosicao();
},
familiaProxima: function () {
var J = this.familiaPosicao(); if (!J) return false;
J = this.familiaPor(J.inst);
if (J) C(this.familiaTexto(J));
return true;
},
familiaTexto: function (J) {
J = J || this.familiaPosicao(); if (!J) return "";
var K = []; if (J.fora != null) K.push(J.fora ? "abre para fora" : "abre para dentro"); if (J.mao != null) K.push(J.mao ? "do outro lado" : "deste lado");
return "Posição " + J.n + " de " + J.de + ": " + K.join(", ") + ". Espaço troca.";
},
familiaVirar: function (J) {
var K = this.api(), L = this.familiaVira(); if (!K || !L) return null;
var M = {}; M[L.nome] = J == null ? !L.valor : !!J;
K.famInst(M);
if (y()) y().mudar("familia", "virar", M[L.nome]);
if (H.id) this._desenhar(H.id);
return M[L.nome];
},
textoAnotar: function (J) {
H.texto = String(J || "");
var K = this.api(); if (K && K.anotarTexto) K.anotarTexto(H.texto);
},
_rotulo: function (J, K) {
var L = A(), M = L && L._cache ? L._cache[J] : null; if (!M || !M.tela) return;
var N = M.tela.querySelector(".pm-rot");
if (!N) { N = document.createElement("div"); N.className = "pm-rot"; N.setAttribute("aria-live", "off"); M.tela.appendChild(N); }
if (!K || !K.base || !(K.dist > 1e-6) || H.dig) { N.style.display = "none"; return; }
N.textContent = f(K.dist) + " m · " + (y() ? y().fmtAng(K.graus) : f(K.graus, 1) + "°") + (K.travado ? "" : " (livre)") + this._rotuloParede();
var O = M.tela.getBoundingClientRect(), P = H.ultEv;
N.style.display = "";
if (P) { var Q = P.x - O.left + 16, R = N.offsetWidth; N.style.left = (Q + R > O.width - 4 ? Math.max(4, Q - 32 - R) : Q) + "px"; N.style.top = (P.y - O.top + 14) + "px"; }
},
_previaBlocos: function (J, K) {
var L = this.api(), M = a.AlvPrevia, N = a.BimArq, O = a.BIM; if (!L || !L.caixaParede || !M || !N || !a.AlvPlanta) return null;
try {
var P = O && O.editarEstado ? O.editarEstado() : null;
return M.calcular(L.caixaParede(J.p1, K), P && P.estado ? P.estado.caixas : [], { encadeado: J.chain, frameDe: N.frameDe, aMundo: N.aMundo });
} catch (Q) { return null; }
},
_rotuloParede: function () {
var J = this.api(), K = J ? J.traco() : null, L = a.BimArq, M = y();
if (this.ferramenta() !== "parede" || !K || !K.b2 || !L || !L.linhaLocCurto || !M) return "";
var N = K.p1 && H.cur ? this._previaBlocos(K, H.cur.p) : null;
return " · " + L.linhaLocCurto(M.cfg("parede").linhaLoc) + (N ? " · " + N.texto : "");
},
_abrirDig: function (J) {
var K = H.id, L = A(), M = K && L && L._cache ? L._cache[K] : null; if (!M || !M.tela) return false;
var N = this.ferramenta(), O = N ? this._base(N) : null; if (!O || !(O.ang || O.snap)) return false;
var P = M.tela.querySelector(".pm-dig");
if (!P) {
P = document.createElement("div"); P.className = "pm-dig"; P.setAttribute("data-pm", "digita");
P.innerHTML = '<label>Comprimento <input data-pm="comp" inputmode="decimal" autocomplete="off" aria-label="Comprimento em metros"></label>' +
'<label>Ângulo <input data-pm="ang" inputmode="decimal" autocomplete="off" aria-label="Ângulo em graus"></label>';
M.tela.appendChild(P);
var Q = this;
P.addEventListener("keydown", function (V) {
V.stopPropagation();
if (V.key === "Tab") { V.preventDefault(); var W = P.querySelector('[data-pm="comp"]'), X = P.querySelector('[data-pm="ang"]'); (document.activeElement === W ? X : W).focus(); return; }
if (V.key === "Enter") { V.preventDefault(); Q._confirmarDig(); return; }
if (V.key === "Escape") { V.preventDefault(); Q._fecharDig(); }
});
}
var R = M.tela.getBoundingClientRect(), S = H.ultEv;
if (S) { P.style.left = (S.x - R.left + 16) + "px"; P.style.top = (S.y - R.top + 14) + "px"; }
P.style.display = "flex";
var T = P.querySelector('[data-pm="comp"]'); T.value = J || ""; P.querySelector('[data-pm="ang"]').value = "";
H.dig = { id: K }; T.focus();
var U = M.tela.querySelector(".pm-rot"); if (U) U.style.display = "none";
return true;
},
_fecharDig: function () {
if (!H.dig) return;
var J = A(), K = J && J._cache ? J._cache[H.dig.id] : null;
var L = K && K.tela ? K.tela.querySelector(".pm-dig") : null;
if (L) { L.style.display = "none"; if (L.contains(document.activeElement)) document.activeElement.blur(); }
H.dig = null;
},
_confirmarDig: function () {
var J = H.dig && H.dig.id, K = A(), L = J && K ? K._cache[J] : null; if (!L) return false;
var M = L.tela.querySelector(".pm-dig"), N = z(), O = this.ferramenta(); if (!M || !N || !O) return false;
var P = this._base(O), Q = P.ang || P.snap; if (!Q) { this._fecharDig(); return false; }
var R = M.querySelector('[data-pm="comp"]').value, S = M.querySelector('[data-pm="ang"]').value;
var T = H.cur, U = R.trim() ? N.lerNumero(R) : (T ? T.dist : null), V = S.trim() ? N.lerAngulo(S) : (T && T.graus != null ? T.graus : 0);
if (U == null || !(U > 0.005)) { C("Comprimento inválido — use metros (2,50) ou 250 cm."); return false; }
if (S.trim() && V == null) { C("Ângulo inválido — use graus (30 ou −45)."); return false; }
var W = N.pontoPor(Q, U, V);
this._fecharDig();
this._aplicarPonto(J, O, c(e(W.x), e(W.z)), W, {}, 0);
H.cur = null; this._desenhar(J);
return true;
},
_tab: function () {
var J = this.ferramenta(); if (!J || /^(cota|inst|telhado)/.test(J)) return false;
var K = a.BimVistaModelar, L = this._vistaAtiva();
if (K && K.tab && L && !this._def(L)) return K.tab();
var M = H.id, N = A(), O = M && N && N._cache ? N._cache[M] : null, P = z(), Q = H.ultEv;
if (!O || !O.el || !P || !H.cur || !H.cur.lista || H.cur.lista.length < 2 || !Q) return false;
try { var R = document.elementFromPoint(Q.x, Q.y); if (!R || !O.el.contains(R)) return false; } catch (U) { return false; }
var S = P.escolherCiclo(H.ciclo, H.cur.lista, { x: Q.x, y: Q.y }, true);
var T = this.ferramenta(); if (!S || !T) return false;
H.cur.sn = S.sn; H.cur.tabIdx = S.idx; H.cur.tabN = S.n;
this._aposTabPlanta(M, T);
return true;
},
_aposTabPlanta: function (J, K) {
var L = H.cur; if (!L || !L.sn) return;
var M = y(), N = this._base(K), O = M ? M.cfg(K) : null, P = c(L.sn.p.x, L.sn.p.z), Q = z();
var R = !!(Q && Q.CLASSE[L.sn.sub || L.sn.tipo] <= 1);
if (N.ang && M && !R && O) { var S = M.ajustarPontoCom(N.ang, P, O, !!(H.ultEv && H.ultEv.shift)); if (S.travado) P = S.p; }
L.p = P; var T = N.ang || N.snap;
L.graus = T && d(T, P) > 1e-9 && M ? M.grausDe(T, P) : null; L.dist = T ? d(T, P) : 0;
this._desenhar(J);
},
_tecla: function (J) {
var K = I;
if (!K.ativo()) return;
var L = J.target || {}, M = /^(INPUT|TEXTAREA|SELECT)$/.test(L.tagName || "") || L.isContentEditable;
if (M) return;
var N = K.ferramenta(), O = H.forma;
if (!N) { if (O) K._formaLimpar(); return; }
var P = !!K._def(K._vistaAtiva());
if (J.key === "Tab" && !J.ctrlKey && !J.altKey && !J.metaKey && !J.shiftKey && K._tab()) { J.preventDefault(); J.stopImmediatePropagation(); return; }
if (J.key === "Escape" && !P && a.BimVistaModelar && a.BimVistaModelar.esc()) { J.preventDefault(); J.stopImmediatePropagation(); return; }
if (J.key === "Escape") {
if (O && (O.pts.length || O.picks.length)) { K._formaLimpar(); C("Forma cancelada — clique o 1º ponto de novo, ou Esc para sair."); J.preventDefault(); J.stopImmediatePropagation(); return; }
if (P) {
var Q = K.api().traco();
var R = N === "telhado" && a.BimP3UI && a.BimP3UI._m3d && a.BimP3UI._m3d.pendentes ? a.BimP3UI._m3d.pendentes() : 0;
var S = N === "cob-descida" && a.BimDescidaUI && a.BimDescidaUI.pendente();
if (Q.p1 || Q.pts.length || Q.vol.length || R || S) { K.api().cancelar(); H.cur = null; if (H.id) K._desenhar(H.id); C("Traço encerrado — clique o início do próximo, ou Esc para sair da ferramenta."); J.preventDefault(); J.stopImmediatePropagation(); return; }
}
return;
}
if (J.key === "Enter" && O && O.sub === N && (O.pts.length >= 2 || O.picks.length)) { K._formaConcluir(false); J.preventDefault(); J.stopImmediatePropagation(); return; }
if (J.key === " " && N === "familia" && !J.ctrlKey && !J.altKey && !J.metaKey && (P || (a.BimVistaModelar && a.BimVistaModelar.naFrente())) && K.familiaProxima()) { J.preventDefault(); J.stopImmediatePropagation(); return; }
if (!P) return;
if (J.key === " " && N === "familia" && K.familiaVira()) { var T = K.familiaVirar(); C("A folha abre para " + (T ? "fora" : "dentro") + " (espaço vira de novo)."); if (y()) y().pintar(); J.preventDefault(); J.stopImmediatePropagation(); return; }
if (!J.ctrlKey && !J.metaKey && !J.altKey && /^[0-9.,-]$/.test(J.key)) {
var U = K._base(N);
if ((U.ang || U.snap) && K._abrirDig(J.key)) { J.preventDefault(); J.stopImmediatePropagation(); }
}
},
formaPendente: function () { return !!(H.forma && ((H.forma.pts && H.forma.pts.length) || (H.forma.picks && H.forma.picks.length))); },
cliqueForma: function (J, K, L) {
if (!this.ativo() || (L && L._planta)) return false;
var M = this.modoForma(J); if (!M) return false;
var N = H.forma, O = c(K.x, K.z);
if (N && N.sub === J && N.pts.length && M.pontos === "livre" && y()) { var P = y().ajustarPonto(J, N.pts[N.pts.length - 1], O, !!(L && L.shiftKey)); O = P.p; }
this._formaPonto(J, M, O, O, null);
this.moverForma3d();
return true;
},
moverForma3d: function () {
var J = H.forma, K = this.api(); if (!J || !K || !K.previa3d) return;
var L = x(), M = L && L.precisao ? L.precisao() : null, N = null;
try { N = M && M.estado ? M.estado().ultimo : null; } catch (Q) { N = null; }
var O = N && N.p ? c(N.p.x, N.p.z) : null, P = null;
if (O && J.pts.length && J.f.pontos === "livre" && y()) O = y().ajustarPonto(J.sub, J.pts[J.pts.length - 1], O, false).p;
try { P = J.f.composta ? { segmentos: m(J.pts.concat(O ? [O] : []), false) } : this.desenho().previa(J.f.id, J.pts.slice(), O, this._opcoesForma(J.sub)); } catch (Q) { P = null; }
K.previa3d(P && P.segmentos ? [k(P.segmentos, 6)] : null);
},
aoSub: function (J) {
if (H.forma && H.forma.sub !== J) this._formaLimpar();
this._fecharDig();
if (J === "familia" && y()) {
var K = y().cfg("familia"), L = this.familiaVira(), M = this.api(); if (L && L.valor !== !!K.virar) { var N = {}; N[L.nome] = !!K.virar; if (M) M.famInst(N); }
var O = this.familiaPosicao(); if (M && O && O.mao != null && O.mao !== !!K.mao) M.famInst({ Mao_direita: !!K.mao });
}
if (J !== "familia") H.vao = null;
var P = A(); if (P && P._cache) Object.keys(P._cache).forEach(function (Q) { var R = P._cache[Q]; if (!J && R && R.el) { R.el.removeAttribute("data-pm-ferr"); I._limparCamada(Q); } });
},
aoMudarBarra: function (J, K) {
if (K === "forma" || K === "desloc" || K === "raio" || K === "lados") { if (H.forma) this._formaLimpar(); }
if (H.id) this._desenhar(H.id);
},
cursorVivo: function () { var J = H.cur; return J && J.p ? { id: H.id, x: J.p.x, y: J.p.z, ima: !!(J.sn && J.sn.tipo) } : null; },
estado: function () {
var J = H.forma;
return { ativo: this.ativo(), ferramenta: this.ferramenta(), ocupado: this.ocupado(), forma: J ? { sub: J.sub, id: J.f.id, pts: J.pts.length, picks: J.picks.length } : null,
cursor: H.cur ? { p: H.cur.p, snap: H.cur.sn ? H.cur.sn.tipo : null, graus: H.cur.graus, dist: H.cur.dist, travado: H.cur.travado, tabN: H.cur.tabN || 0, tabIdx: H.cur.tabIdx || 0, y: H.cur.sn && H.cur.sn.y != null ? H.cur.sn.y : null } : null,
vao: H.vao || null, digitando: !!H.dig, dubl: !!this.desenho().dubl };
}
};
if (typeof document !== "undefined" && document.addEventListener) document.addEventListener("keydown", I._tecla, true);
a.BimPlantaModelar = I;
if (typeof module !== "undefined" && module.exports) module.exports = I;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
