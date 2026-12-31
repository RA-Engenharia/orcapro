/*RA:5fdd6a6be60b9e1ed37c6b9a0ac5b604:4987b8090eb63c668ca0ad1d380cf8a9*/
(function (a) {
"use strict";
function b(B, C) { var D = typeof B === "number" ? B : parseFloat(B); return isFinite(D) ? D : (C == null ? 0 : C); }
function c(B) { return Array.isArray(B) ? B : []; }
function d(B) { return Math.round(b(B) * 1e6) / 1e6; }
var e = 0.001;
var f = 0.003;
function g(B) {
var C = Math.cos(b(B.rotY, 0)), D = Math.sin(b(B.rotY, 0));
return { cx: b(B.cx, 0), cz: b(B.cz, 0), co: C, si: D, L: b(B.comprimento, 0), t: b(B.espessura, 0), H: b(B.altura, 0),
y0: b(B.cy, 0) - b(B.altura, 0) / 2, y1: b(B.cy, 0) + b(B.altura, 0) / 2 };
}
function h(B, C, D) { return [B.cx + C * B.co + D * B.si, B.cz - C * B.si + D * B.co]; }
function i(B, C, D) { var E = C - B.cx, F = D - B.cz; return [E * B.co - F * B.si, E * B.si + F * B.co]; }
function j(B, C, D) {
var E = i(B, C[0], C[1]), F = i(B, D[0], D[1]), G = F[1] - E[1];
if (Math.abs(G) < 1e-9) return null;
var H = (F[0] - E[0]) / G;
return { c0: E[0] - H * E[1], c1: H };
}
function k(B, C) { return B.c0 + B.c1 * C; }
function l(B) {
if (B && B.mat3d) return String(B.mat3d);
var C = String((B && B.id) || ""), D = String((B && B.material) || "");
if (B && B.face === "nucleo") {
if (/drywall|seco|steel|^dw|^sf/.test(C + " " + D)) return "cavidade";
if (/woodframe|^wf/.test(C + " " + D)) return "la";
if (/blocok/.test(C)) return "eps";
if (/celular/.test(C)) return "celular";
if (/vidro/.test(C)) return "vidro";
if (/solo/.test(C)) return "soloCimento";
if (/concreto_armado|concreto$|^concreto_/.test(C) && !/bloco/.test(C)) return "concreto";
if (/bloco_concreto|^bc|concreto/.test(C + " " + D)) return "blocoConcreto";
if (/tijol|tm_|tl_/.test(C)) return "tijolo";
return "ceramico";
}
if (/^chapisco/.test(C)) return "chapisco";
if (/^(emboco|reboco|massa_unica)/.test(C)) return "reboco";
if (/gesso_acart_rf|_rf$/.test(C)) return "chapaRF";
if (/gesso_acart_ru|_ru$/.test(C)) return "chapaRU";
if (/gesso_acart|chapa_st|_st$/.test(C)) return "chapaST";
if (/^gesso/.test(C)) return "gesso";
if (/massa_corrida/.test(C)) return "massa";
if (/massa_acrilica/.test(C)) return "massaAcrilica";
if (/textura/.test(C)) return "textura";
if (/pintura_acril/.test(C)) return "pinturaExt";
if (/pintura/.test(C)) return "pintura";
if (/porcelanato/.test(C)) return "porcelanato";
if (/ceramica|pastilha/.test(C)) return "ceramica";
if (/cimenticia|siding/.test(C)) return "cimenticia";
if (/glass|viu|veu/.test(C)) return "glassmat";
if (/^osb/.test(C)) return "osb";
if (/membrana/.test(C)) return "membrana";
if (/vapor/.test(C)) return "membrana";
if (/imper/.test(C)) return "imper";
if (/^la_|^la$|lã/.test(C)) return "la";
if (/ripa|camara/.test(C)) return "madeira";
return "reboco";
}
function m(B) {
if (B && B.hach) return String(B.hach);
var C = l(B);
var D = { cavidade: "la", la: "la", eps: "eps", celular: "celular", vidro: "solido", soloCimento: "bloco", concreto: "concreto", blocoConcreto: "bloco",
tijolo: "alvenaria", ceramico: "alvenaria", chapisco: "argamassa", reboco: "argamassa", gesso: "gesso", chapaST: "gesso", chapaRU: "gesso",
chapaRF: "gesso", massa: "fino", massaAcrilica: "fino", textura: "fino", pintura: "fino", pinturaExt: "fino", porcelanato: "ceramica",
ceramica: "ceramica", cimenticia: "cimenticia", glassmat: "cimenticia", osb: "osb", membrana: "membrana", imper: "imper", madeira: "ripa",
gessoBloco: "gesso", pastilha: "ceramica", divisoria: "solido" };
return D[C] || "solido";
}
function n(B) {
if (!B || B.tipo !== "parede" || !B.tipoParede || B.tipoParede.wf) return false;
var C = c(B.tipoParede.camadas);
if (C.length < 2) return false;
var D = 0; C.forEach(function (E) { D += b(E.e, 0); });
return D > 0.005;
}
function o(B) {
var C = B && B.tipoParede, D = c(C && C.camadas);
var E = B && B.inverterFaces ? -1 : 1;
if (!D.length) { var F = b(B && B.espessura, 0); return { T: F, sgn: E, nucleo: 0, camadas: [{ id: "nucleo", rotulo: "Núcleo", face: "nucleo", e: F, w0: -F / 2, w1: F / 2, v0: -F / 2, v1: F / 2, mat3d: "ceramico", hach: "alvenaria" }] }; }
var G = 0; D.forEach(function (O) { G += Math.max(0, b(O.e, 0)); });
var H = G > 0 ? G : b(B.espessura, 0), I = [-H / 2], J;
D.forEach(function (O, P) { I.push(I[P] + Math.max(0, b(O.e, 0))); });
I[I.length - 1] = H / 2;
var K = -1; D.forEach(function (O, P) { if (O.face === "nucleo" && K < 0) K = P; });
if (K < 0) { var L = -1; D.forEach(function (O, P) { if (b(O.e, 0) > L) { L = b(O.e, 0); K = P; } }); }
var M = I.slice();
for (J = 0; J < K; J++) if (M[J + 1] - M[J] < e) M[J + 1] = M[J] + e;
for (J = D.length - 1; J > K; J--) if (M[J + 1] - M[J] < e) M[J] = M[J + 1] - e;
if (M[K + 1] - M[K] < e) M = I.slice();
var N = D.map(function (O, P) {
return { id: String(O.id || ("c" + P)), rotulo: O.rotulo || "", face: O.face || (P < K ? "fora" : (P > K ? "dentro" : "nucleo")), e: Math.max(0, b(O.e, 0)),
w0: d(I[P]), w1: d(I[P + 1]), v0: d(M[P]), v1: d(M[P + 1]), mat3d: l(O), hach: m(O), idx: P };
});
return { T: H, sgn: E, nucleo: K, camadas: N };
}
function p(B, C, D) {
var E = (D ? C.v0 : C.w0) * B.sgn, F = (D ? C.v1 : C.w1) * B.sgn;
return E < F ? [E, F] : [F, E];
}
function q(B, C, D) {
var E = B.camadas[B.nucleo], F = p(B, E, false);
var G = [C.t / 2 - D * F[0], C.t / 2 - D * F[1]].sort(function (H, I) { return H - I; });
return { f: G[0], c: G[1], T: C.t };
}
function r(B, C, D) {
var E = g(D), F = null;
["ini", "fim"].forEach(function (G) {
var H = h(C, G === "ini" ? -C.L / 2 : C.L / 2, 0), I = i(E, H[0], H[1]);
var J = Math.max(0, Math.abs(I[0]) - E.L / 2), K = Math.sqrt(J * J + I[1] * I[1]);
if (!F || K < F.d) F = { p: G, d: K };
});
return F && F.d < E.t + 0.15 ? F.p : null;
}
function s(B, C, D, E) {
var F = B.uniao || {}, G = { ini: null, fim: null };
c(F.juntas).forEach(function (H) {
if (!H || H.tipo !== "L" || H.modo !== "topo") return;
var I = E && E[H.com]; if (!I || I.tipo !== "parede" || !n(I) || I.arco || B.arco) return;
var J = r(B, C, I); if (!J || !(J === "ini" ? F.ini : F.fim) || G[J]) return;
var K = g(I); if (!(K.t > 0)) return;
var L = o(I);
var M = i(C, K.cx, K.cz)[1], N = i(K, C.cx, C.cz)[1];
var O = M > 0 ? -1 : 1, P = N > 0 ? -1 : 1;
var Q = q(D, C, O), R = q(L, K, P);
function S(U) {
var V = P * (K.t / 2 - U), W = h(K, 0, V);
return j(C, W, [W[0] + K.co, W[1] - K.si]);
}
var T = {};
D.camadas.forEach(function (U, V) {
var W = V === D.nucleo ? "nucleo" : null;
if (!W) {
var X = p(D, U, false), Y = Math.min(C.t / 2 - O * X[0], C.t / 2 - O * X[1]);
W = Y < Q.f - 1e-9 ? "fora" : "dentro";
}
var Z = null;
if (H.passa) {
if (W === "nucleo") Z = S(R.f);
else if (W === "dentro") Z = S(R.T);
} else {
if (W === "fora") Z = S(R.f);
else Z = S(R.c);
}
T[U.id + "#" + V] = Z;
});
G[J] = T;
});
c(F.juntas).forEach(function (H) {
if (!H || H.tipo !== "T") return;
var I = E && E[H.com]; if (!I || I.tipo !== "parede" || !n(I) || I.arco || B.arco || !t(B, I)) return;
var J = c(I.uniao && I.uniao.abut).filter(function (S) { return S && S.com === B.id; })[0]; if (!J) return;
var K = r(B, C, I); if (!K || !(K === "ini" ? F.ini : F.fim) || G[K]) return;
var L = g(I); if (!(L.t > 0)) return;
var M = J.lado > 0 ? 1 : -1, N = q(o(I), L, M);
var O = h(L, 0, M * (L.t / 2 - N.f)), P = j(C, O, [O[0] + L.co, O[1] - L.si]);
if (!P) return;
var Q = {}, R = D.camadas[D.nucleo]; Q[R.id + "#" + D.nucleo] = P;
G[K] = Q;
G[K === "ini" ? "bandaIni" : "bandaFim"] = { y0: L.y0, y1: L.y1 };
});
return G;
}
function t(B, C) {
if (!B || !C) return false;
var D = c(B.uniao && B.uniao.juntas).some(function (I) { return I && I.tipo === "T" && I.com === C.id; });
var E = c(C.uniao && C.uniao.juntas).some(function (I) { return I && I.tipo === "T" && I.com === B.id; });
var F = c(C.uniao && C.uniao.abut).some(function (I) { return I && I.com === B.id; });
var G = c(B.uniao && B.uniao.abut).some(function (I) { return I && I.com === C.id; });
var H = c(B.uniao && B.uniao.juntas).concat(c(C.uniao && C.uniao.juntas)).some(function (I) { return I && I.tipo === "X" && (I.com === C.id || I.com === B.id); });
return D && E && F && !G && !H;
}
function u(B, C, D) {
var E = [];
if (B.arco) return E;
c(B.uniao && B.uniao.abut).forEach(function (F) {
var G = D && D[F.com]; if (!G || G.tipo !== "parede" || !n(G) || G.arco || !t(G, B)) return;
var H = g(G), I = o(G), J = I.camadas[I.nucleo]; if (!J || !(H.t > 0)) return;
var K = r(G, H, B), L = G.uniao || {}; if (!K || !(K === "ini" ? L.ini : L.fim)) return;
var M = p(I, J, false);
function N(R) { return j(C, h(H, 0, R), h(H, 1, R)); }
var O = N(M[0]), P = N(M[1]); if (!O || !P) return;
if (k(O, 0) > k(P, 0)) { var Q = O; O = P; P = Q; }
E.push({ lado: F.lado > 0 ? 1 : -1, G0: O, G1: P, base: b(F.base, -1e9), topo: b(F.topo, 1e9), com: F.com });
});
return E;
}
function v(B, C, D, E) {
if (!n(B)) return [];
var F = g(B), G = o(B), H = F.t, I = B.uniao || {};
if (!(H > 0)) return [];
var J = s(B, F, G, D), K = u(B, F, D), L = [];
var M = G.camadas[G.nucleo], N = M ? M.id + "#" + G.nucleo : null;
function O(P, Q) { return !!(P && Q) && Math.abs(k(P, -H / 2) - k(Q, -H / 2)) < 2e-5 && Math.abs(k(P, H / 2) - k(Q, H / 2)) < 2e-5; }
c(C).forEach(function (P) {
var Q = c(P.pts); if (Q.length !== 4) return;
var R = Q.map(function (_) { return i(F, _[0], _[1]); });
var S = { c0: (R[0][0] + R[3][0]) / 2, c1: (R[3][0] - R[0][0]) / H }, T = { c0: (R[1][0] + R[2][0]) / 2, c1: (R[2][0] - R[1][0]) / H };
var U = O(S, I.ini), V = O(T, I.fim);
var W = P.lin || null, X = b(P.y0, F.y0), Y = c(P.ytopo);
function Z(_) {
if (W) return Math.max(X, b(W.a, 0) + b(W.b, 0) * _);
return b(Y[0], F.y1);
}
G.camadas.forEach(function (_, $) {
var aa = p(G, _, E), ba = aa[0], ca = aa[1];
if (!(ca - ba > 1e-7)) return;
var da = S, ea = T, fa = _.id + "#" + $;
if (U && J.ini && J.ini[fa]) da = J.ini[fa];
if (V && J.fim && J.fim[fa]) ea = J.fim[fa];
function ga(sa, ta) {
var ua = [k(sa, ba), k(ta, ba), k(ta, ca), k(sa, ca)];
if (ua[1] - ua[0] < 1e-6 || ua[2] - ua[3] < 1e-6) return null;
return ua;
}
var ha = [ba, ba, ca, ca];
function ia(sa, ta, ua) {
var va = ta != null ? ta : X, wa = sa.map(function (xa) { var ya = Z(xa); return ua != null ? Math.min(ua, ya) : ya; });
if (!(Math.max.apply(null, wa) > va + 1e-4)) return;
L.push({ camada: _.id, idx: $, mat3d: _.mat3d, hach: _.hach, face: _.face, rotulo: _.rotulo, e: _.e,
pts: sa.map(function (xa, ya) { var za = h(F, xa, ha[ya]); return [d(za[0]), d(za[1])]; }),
y0: d(va), ytopo: wa.map(function (xa) { return d(Math.max(va, xa)); }) });
}
var ja = (ba + ca) / 2, ka = ja > 0 ? 1 : -1;
var la = $ === G.nucleo ? [] : K.filter(function (sa) {
if (sa.lado !== ka) return false;
var ta = k(da, ja), ua = k(ea, ja);
return k(sa.G1, ja) > ta + 1e-6 && k(sa.G0, ja) < ua - 1e-6;
}).sort(function (sa, ta) { return k(sa.G0, ja) - k(ta.G0, ja); });
if (la.length) {
var ma = da;
la.forEach(function (sa) {
var ta = k(sa.G0, ja) > k(ma, ja) ? sa.G0 : ma, ua = k(sa.G1, ja) < k(ea, ja) ? sa.G1 : ea;
var va = ga(ma, ta); if (va) ia(va);
var wa = ga(ta, ua);
if (wa) {
if (sa.base > X + 0.01) ia(wa, X, sa.base);
if (sa.topo < Math.max.apply(null, wa.map(Z)) - 0.01) ia(wa, sa.topo, null);
}
ma = ua;
});
var na = ga(ma, ea); if (na) ia(na);
return;
}
var oa = U && $ === G.nucleo && J.bandaIni && da !== S ? J.bandaIni : null, pa = V && $ === G.nucleo && J.bandaFim && ea !== T ? J.bandaFim : null;
if (oa || pa) {
var qa = [X];
[oa, pa].forEach(function (sa) { if (sa) { if (sa.y0 > X + 1e-4) qa.push(sa.y0); qa.push(sa.y1); } });
qa = qa.sort(function (sa, ta) { return sa - ta; }).filter(function (sa, ta, ua) { return ta === 0 || sa - ua[ta - 1] > 1e-4; });
qa.forEach(function (sa, ta) {
var ua = ta + 1 < qa.length ? qa[ta + 1] : null, va = ua != null ? (sa + ua) / 2 : sa + 1e-3;
function wa(ya) { return ya && va > ya.y0 && va < ya.y1; }
var xa = ga(wa(oa) ? da : S, wa(pa) ? ea : T);
if (xa) ia(xa, sa, ua);
});
return;
}
var ra = ga(da, ea);
if (!ra && (da !== S || ea !== T)) ra = ga(S, T);
if (!ra) return;
ia(ra);
});
});
return L;
}
var w = 0.0008;
function x(B, C) {
if (!n(B) || !c(C).length) return [];
var D = g(B), E = o(B), F = D.t, G = [];
var H = E.camadas.filter(function (L) { return L.face === "dentro"; }), I = H.length ? H[H.length - 1] : E.camadas[E.camadas.length - 1];
var J = I.mat3d === "ar" ? "pintura" : I.mat3d;
function K(L, M, N, O) {
var P = [[L, -F / 2], [M, -F / 2], [M, F / 2], [L, F / 2]].map(function (Q) { var R = h(D, Q[0], Q[1]); return [d(R[0]), d(R[1])]; });
G.push({ camada: "requadro", idx: -1, mat3d: J, hach: "fino", face: "requadro", rotulo: "Requadro", e: 0, pts: P, y0: d(D.y0 + N), ytopo: [d(D.y0 + O), d(D.y0 + O), d(D.y0 + O), d(D.y0 + O)] });
}
c(C).forEach(function (L) {
var M = b(L.x0), N = b(L.x1), O = b(L.y0), P = Math.min(b(L.y1), D.H);
if (!(N - M > 0.02 && P - O > 0.02)) return;
if (M > -D.L / 2 + 0.01) K(M, M + w, O, P);
if (N < D.L / 2 - 0.01) K(N - w, N, O, P);
if (P < D.H - 0.01) K(M, N, P - w, P);
if (O > 0.01) K(M, N, O, O + w);
});
return G;
}
function y(B) { var C = 0; for (var D = 0; D < B.length; D++) { var E = B[D], F = B[(D + 1) % B.length]; C += E[0] * F[1] - F[0] * E[1]; } return Math.abs(C) / 2; }
function z(B, C, D, E) {
if (!n(B)) return null;
var F = v(B, C, E, false), G = [];
F.forEach(function (J) {
if (J.e < f) return;
var K = Math.max.apply(null, J.ytopo);
if (!(D > J.y0 + 1e-6 && D < K - 1e-6)) return;
G.push({ k: "camada", hach: J.hach, camada: J.camada, rotulo: J.rotulo, e: J.e, face: J.face, pts: J.pts });
});
if (!G.length) return null;
var H = g(B), I = B.inverterFaces ? -1 : 1;
return { id: String(B.id), itens: G, cotas: [], n: [d(I * H.si), d(I * H.co)], metade: H.t / 2, camadas: true };
}
var A = {
MIN_VIS: e, MIN_PLANTA: f,
ehCamadas: n, layout: o, fatias: v, planta: z, requadros: x,
mat3dDe: l, hachDe: m, area4: y,
_linhasCanto: function (B, C) { var D = g(B); return s(B, D, o(B), C); }
};
a.ParedeCamadas = A;
if (typeof module !== "undefined" && module.exports) module.exports = A;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
