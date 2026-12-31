/*RA:f8ee09d37738b021729696f2286376cd:194e6f2e25bdf64a89c1002128dc12d5*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./blocokexec.js"));
else a.BlocokFabrica = b(a.BlocokExec);
})(typeof self !== "undefined" ? self : this, function (a) {
"use strict";
var b = 1e-6;
function c(D, E) { var F = +D; return isFinite(F) ? F : (E == null ? 0 : E); }
function d(D) { return Array.isArray(D) ? D : []; }
function e(D) { return Math.round((+D || 0) * 10000) / 10000; }
function f(D) { return Math.round((+D || 0) * 1000) / 1000; }
function g(D) { return (D < 10 ? "00" : (D < 100 ? "0" : "")) + D; }
var h = [
{ id: "comum", letra: "", curto: "Comum", nome: "Peça comum (inteira 90 x 90, sem recorte)", cor: "#F1F3F5", forte: "#B8C0C8" },
{ id: "recortada", letra: "R", curto: "Recortada", nome: "Peça recortada no tamanho (meia, recorte ou L), sem EPS retirado", cor: "#FFF1B8", forte: "#D9A800" },
{ id: "F-PIL", letra: "F", curto: "F pilarete", nome: "Peça F de PILARETE: EPS retirado, fôrma removível no lugar", cor: "#C3E6C3", forte: "#2F9E44" },
{ id: "F-VER", letra: "F", curto: "F verga", nome: "Peça F de VERGA: EPS retirado, fôrma removível no lugar", cor: "#FBD5A8", forte: "#E8590C" },
{ id: "F-CVE", letra: "F", curto: "F contraverga", nome: "Peça F de CONTRAVERGA: EPS retirado, fôrma removível no lugar", cor: "#F7C6DE", forte: "#C2255C" },
{ id: "F-CIN", letra: "F", curto: "F cinta", nome: "Peça F de CINTA: EPS retirado, fôrma removível no lugar", cor: "#D8CCF4", forte: "#6741D9" },
{ id: "F-ENC", letra: "F", curto: "F enchimento", nome: "Peça F de ENCHIMENTO da cinta sob o telhado (ponta sem peça)", cor: "#BDE9E9", forte: "#0C8599" },
{ id: "E", letra: "E", curto: "E elétrica", nome: "Peça E: caixa 4x2/4x4 e eletroduto embutidos, pontas macho/fêmea", cor: "#BCD8F8", forte: "#1971C2" }
];
var i = ["F-PIL", "F-VER", "F-CVE", "F-CIN"];
var j = { "F-PIL": "pilarete", "F-VER": "verga", "F-CVE": "contraverga", "F-CIN": "cinta", "F-ENC": "enchimento" };
var k = {
"4x2": { w: 0.0508, h: 0.1016, nome: "caixa 4x2 (nominal 4 x 2 pol, 10,2 x 5,1 cm), na vertical" },
"4x4": { w: 0.1016, h: 0.1016, nome: "caixa 4x4 (nominal 4 x 4 pol, 10,2 x 10,2 cm)" }
};
function l(D) { for (var E = 0; E < h.length; E++) if (h[E].id === D) return h[E]; return h[0]; }
function m(D) { return [[D.x, D.y], [D.x + D.w, D.y], [D.x + D.w, D.y + D.h], [D.x, D.y + D.h]]; }
function n(D) { var E = 0; for (var F = 0; F < D.length; F++) { var G = D[(F + 1) % D.length]; E += D[F][0] * G[1] - G[0] * D[F][1]; } return E / 2; }
function o(D) { return n(D) < 0 ? D.slice().reverse() : D; }
function p(D, E) {
var F = D.slice(), G = o(E), H;
for (H = 0; H < G.length && F.length; H++) {
var I = G[H], J = G[(H + 1) % G.length], K = F; F = [];
var L = function (R) { return (J[0] - I[0]) * (R[1] - I[1]) - (J[1] - I[1]) * (R[0] - I[0]); };
for (var M = 0; M < K.length; M++) {
var N = K[M], O = K[(M + K.length - 1) % K.length], P = L(N), Q = L(O);
if (P >= -1e-12) {
if (Q < -1e-12) F.push(q(O, N, Q, P));
F.push(N);
} else if (Q >= -1e-12) F.push(q(O, N, Q, P));
}
}
return F;
}
function q(D, E, F, G) { var H = F / (F - G); return [D[0] + (E[0] - D[0]) * H, D[1] + (E[1] - D[1]) * H]; }
function r(D) {
var E = Infinity, F = Infinity, G = -Infinity, H = -Infinity;
D.forEach(function (I) { E = Math.min(E, I[0]); F = Math.min(F, I[1]); G = Math.max(G, I[0]); H = Math.max(H, I[1]); });
return { x: E, y: F, w: G - E, h: H - F };
}
function s(D) { return [e(D[0]), e(D[1])]; }
function t(D) {
if (D.pts && D.pts.length >= 3) return [D.pts.map(function (G) { return [G[0], G[1]]; })];
var E = a._ret, F = [{ x: D.x, y: D.y, w: D.w, h: D.h }];
d(D.furos).forEach(function (G) { var H = []; F.forEach(function (I) { H = H.concat(E.subtrair(I, G)); }); F = H; });
return F.map(m);
}
function u(D) {
var E = D.reforcos || {}, F = [];
function G(H, I) { d(I).forEach(function (J) { F.push({ tipo: H, id: J.id, x: J.x, y: J.y, w: J.w, h: J.h, pts: J.pts || null }); }); }
G("F-PIL", E.pilaretes); G("F-VER", E.vergas); G("F-CVE", E.contravergas); G("F-CIN", E.cintas);
return F;
}
function v(D, E, F) {
var G = t(D), H = [];
E.forEach(function (J) {
var K = J.pts ? J.pts.map(function (L) { return [L[0], L[1]]; }) : m(J);
G.forEach(function (L) {
var M = p(K, L);
if (M.length < 3) return;
var N = Math.abs(n(M)), O = r(M);
if (N < 2e-4 || O.w < 0.01 || O.h < 0.01) return;
H.push({ tipo: J.tipo, ref: J.id, pts: M.map(s), x: e(O.x), y: e(O.y), w: e(O.w), h: e(O.h), area: e(N), retangular: !J.pts && !(D.pts && D.pts.length) });
});
});
var I = [];
H.forEach(function (J) {
var K = [{ x: J.x, y: J.y, w: J.w, h: J.h }];
if (J.retangular) I.forEach(function (L) { if (!L.retangular) return; var M = []; K.forEach(function (N) { M = M.concat(a._ret.subtrair(N, L)); }); K = M; });
if (!J.retangular) { I.push(J); return; }
K.forEach(function (L) {
if (L.w < 0.01 || L.h < 0.01) return;
I.push({ tipo: J.tipo, ref: J.ref, pts: m(L).map(s), x: e(L.x), y: e(L.y), w: e(L.w), h: e(L.h), area: e(L.w * L.h), retangular: true });
});
});
I.forEach(function (J) {
J.profundidade = F; J.volumeEpsM3 = e(J.area * F);
J.forma = { largura: J.w, altura: J.h, profundidade: F, tipo: "fôrma removível com desmoldante" };
});
return I;
}
function w(D) {
var E = [], F = [], G = [];
D = D || {};
d(D.pontos).forEach(function (H, I) {
if (!H || H.parede == null || !isFinite(+H.x) || !isFinite(+H.y)) { G.push("Ponto elétrico " + (I + 1) + " ignorado: faltam parede, x ou y."); return; }
var J = String(H.tipo || "").toLowerCase(), K = /4\s*x\s*4/.test(J) ? "4x4" : (/4\s*x\s*2/.test(J) ? "4x2" : J);
E.push({ id: H.id != null ? String(H.id) : "PT" + (I + 1), parede: String(H.parede), x: +H.x, y: +H.y, tipo: K || "4x2", rotulo: H.rotulo || "" });
});
d(D.trechos).forEach(function (H, I) {
var J = H && (H.p1 || H.a), K = H && (H.p2 || H.b);
function L(M) { return M ? (Array.isArray(M) ? [+M[0], +M[1]] : [+M.x, +M.y]) : null; }
J = L(J); K = L(K);
if (!H || H.parede == null || !J || !K || !isFinite(J[0]) || !isFinite(J[1]) || !isFinite(K[0]) || !isFinite(K[1])) { G.push("Eletroduto " + (I + 1) + " ignorado: faltam parede ou pontas."); return; }
F.push({ id: H.id != null ? String(H.id) : "ED" + (I + 1), parede: String(H.parede), p1: J, p2: K, dn: H.dn != null && isFinite(+H.dn) ? +H.dn : null });
});
return { pontos: E, trechos: F, avisos: G };
}
function x(D, E, F) {
var G = E[0] - D[0], H = E[1] - D[1], I = 0, J = 1, K = true;
function L(M, N) { if (Math.abs(M) < 1e-12) { if (N < -1e-9) K = false; return; } var O = N / M; if (M < 0) { if (O > J) K = false; else if (O > I) I = O; } else { if (O < I) K = false; else if (O < J) J = O; } }
L(-G, D[0] - F.x); L(G, F.x + F.w - D[0]); L(-H, D[1] - F.y); L(H, F.y + F.h - D[1]);
return K && J - I > 1e-9 ? { t0: I, t1: J } : null;
}
function y(D, E, F) {
var G = F[0] - E[0], H = F[1] - E[1], I = G * G + H * H, J = I > 1e-12 ? Math.max(0, Math.min(1, ((D[0] - E[0]) * G + (D[1] - E[1]) * H) / I)) : 0;
return Math.sqrt(Math.pow(D[0] - E[0] - J * G, 2) + Math.pow(D[1] - E[1] - J * H, 2));
}
function z(D, E) {
var F = 0.004, G = Math.abs(D[1] - (E.y + E.h)) < F, H = Math.abs(D[0] - (E.x + E.w)) < F, I = Math.abs(D[1] - E.y) < F, J = Math.abs(D[0] - E.x) < F;
if (G) return "topo"; if (H) return "direita"; if (I) return "base"; if (J) return "esquerda";
return null;
}
function A(D) {
if (D === "topo" || D === "direita") return "macho";
if (D === "base" || D === "esquerda") return "fêmea";
return null;
}
function B(D, E) {
E = E || {};
var F = [], G = [], H = [], I = {}, J = 0, K = 0, L = { paredes: 0, pecasTotal: 0, comuns: 0, recortadas: 0, F: { "F-PIL": 0, "F-VER": 0, "F-CVE": 0, "F-CIN": 0, "F-ENC": 0 }, totalF: 0, totalE: 0, janelas: 0, volumeEpsM3: 0, areaFormaM2: 0, eletrodutoM: 0, caixas: 0 };
if (!D || !d(D.paredes).length) return { ok: false, pecas: [], eletricas: [], todas: [], porParede: {}, resumo: L, legenda: h, eletrica: { estado: "aguardando", pontos: [], trechos: [] }, avisos: ["Resultado do Blocok vazio."] };
var M = w(E.eletrica), N = M.pontos.length > 0 || M.trechos.length > 0;
M.avisos.forEach(function (Q) { F.push(Q); });
var O = [];
D.paredes.forEach(function (Q) {
var R = Q && Q.pag; if (!R || !d(R.pecas).length) return;
var S = String(R.id != null ? R.id : Q.id), T = R.catalogo || a.catalogo(R.espessura), U = T && T.nucleo ? T.nucleo : 0.12;
var V = u(R), W = {}, X = [];
L.paredes++;
d(R.pecas).forEach(function ($) {
var aa = v($, V, U), ba = [];
aa.forEach(function (da) { if (ba.indexOf(da.tipo) < 0) ba.push(da.tipo); });
ba.sort(function (da, ea) { return i.indexOf(da) - i.indexOf(ea); });
var ca = {
parede: S, cod: $.cod, fiada: $.fiada, x: $.x, y: $.y, w: $.w, h: $.h, tipoPeca: $.tipo, peso: $.peso,
corteTopo: $.corteTopo ? { hEsq: $.corteTopo.hEsq, hDir: $.corteTopo.hDir } : null,
janelas: aa, tipos: ba, tipo: ba.length ? ba[0] : ($.tipo !== "inteira" ? "recortada" : "comum"), categoria: ba.length ? "F" : "comum", codigo: null, num: null,
eletrica: null, areaRecorteM2: e(aa.reduce(function (da, ea) { return da + ea.area; }, 0)), volumeEpsM3: e(aa.reduce(function (da, ea) { return da + ea.volumeEpsM3; }, 0)), nucleo: U
};
if (ba.length) { ca.categoria = "F"; ca.num = ++J; ca.codigo = "F" + g(J); }
W[$.cod] = ca; X.push(ca); L.pecasTotal++;
});
d(R.enchimentos).forEach(function ($) {
var aa = d($.pts).map(function (ea) { return [ea[0], ea[1]]; }), ba = aa.length >= 3 ? Math.abs(n(aa)) : c($.area), ca = aa.length >= 3 ? r(aa) : { x: $.x, y: $.y, w: $.w, h: $.hMax };
J++;
var da = {
parede: S, cod: null, fiada: $.fiada, x: e(ca.x), y: e(ca.y), w: e(ca.w), h: e(ca.h), tipoPeca: "enchimento", peso: null, corteTopo: null, semPeca: true,
janelas: [{ tipo: "F-ENC", ref: "enchimento", pts: aa.map(s), x: e(ca.x), y: e(ca.y), w: e(ca.w), h: e(ca.h), area: e(ba), retangular: false, profundidade: U, volumeEpsM3: e(ba * U), forma: { largura: e(ca.w), altura: e(ca.h), profundidade: U, tipo: "fôrma removível com desmoldante" } }],
tipos: ["F-ENC"], tipo: "F-ENC", categoria: "F", num: J, codigo: "F" + g(J), eletrica: null, areaRecorteM2: e(ba), volumeEpsM3: e(ba * U), nucleo: U
};
X.push(da);
});
I[S] = { id: S, nome: Q.nome || R.nome || "", pecas: X, mapa: W, nucleo: U };
if (N) {
var Y = M.pontos.filter(function ($) { return $.parede === S; }), Z = M.trechos.filter(function ($) { return $.parede === S; });
var _ = X.filter(function ($) { return !$.semPeca; });
function pecaEm($, aa) {
for (var ba = 0; ba < _.length; ba++) { var ca = _[ba]; if ($ >= ca.x - 1e-3 && $ <= ca.x + ca.w + 1e-3 && aa >= ca.y - 1e-3 && aa <= ca.y + ca.h + 1e-3) return ca; }
return null;
}
function eletDe($) { return $.eletrica || ($.eletrica = { caixas: [], eletrodutos: [] }); }
Y.forEach(function ($) {
var aa = pecaEm($.x, $.y);
if (!aa) { F.push("Parede " + S + ": ponto elétrico " + $.id + " (" + e($.x) + "; " + e($.y) + ") cai fora das peças (junta, vão ou fora da parede): mover."); return; }
var ba = k[$.tipo] || null;
eletDe(aa).caixas.push({ id: $.id, tipo: $.tipo, rotulo: $.rotulo, x: e($.x), y: e($.y), lx: e($.x - aa.x), ly: e($.y - aa.y), nicho: ba ? { w: ba.w, h: ba.h, descricao: ba.nome } : null });
aa.janelas.forEach(function (ca) { if ($.x >= ca.x - 1e-3 && $.x <= ca.x + ca.w + 1e-3 && $.y >= ca.y - 1e-3 && $.y <= ca.y + ca.h + 1e-3) F.push("Parede " + S + ": caixa " + $.id + " cai dentro da faixa de reforço " + ca.ref + ": mover."); });
});
Z.forEach(function ($) {
_.forEach(function (aa) {
var ba = x($.p1, $.p2, aa); if (!ba) return;
var ca = [$.p1[0] + ($.p2[0] - $.p1[0]) * ba.t0, $.p1[1] + ($.p2[1] - $.p1[1]) * ba.t0], da = [$.p1[0] + ($.p2[0] - $.p1[0]) * ba.t1, $.p1[1] + ($.p2[1] - $.p1[1]) * ba.t1];
var ea = Math.sqrt(Math.pow(da[0] - ca[0], 2) + Math.pow(da[1] - ca[1], 2)); if (ea < 0.005) return;
function fa(ia, ja, ka) {
var la = z(ja, aa);
if (!ka && la) return { tipo: A(la), borda: la };
if (!ka) return { tipo: "espera", borda: null };
var ma = Y.filter(function (na) { return Math.sqrt(Math.pow(na.x - ja[0], 2) + Math.pow(na.y - ja[1], 2)) <= 0.12; })[0];
if (ma) return { tipo: "caixa", borda: la, caixa: ma.id };
return la ? { tipo: A(la), borda: la, extremidade: true } : { tipo: "espera", borda: null };
}
var ga = fa(ba.t0, ca, ba.t0 <= 1e-9), ha = fa(ba.t1, da, ba.t1 >= 1 - 1e-9);
eletDe(aa).eletrodutos.push({ id: $.id, dn: $.dn, x0: e(ca[0]), y0: e(ca[1]), x1: e(da[0]), y1: e(da[1]), lx0: e(ca[0] - aa.x), ly0: e(ca[1] - aa.y), lx1: e(da[0] - aa.x), ly1: e(da[1] - aa.y), comprimento: e(ea),
ponta0: ga.tipo, borda0: ga.borda, ponta1: ha.tipo, borda1: ha.borda });
aa.janelas.forEach(function (ia) { if (x(ca, da, ia)) F.push("Parede " + S + ": eletroduto " + $.id + " cruza a faixa de reforço " + ia.ref + " na peça " + aa.cod + ": conferir o traçado."); });
});
});
_.forEach(function ($) { if ($.eletrica && !$.eletrica.caixas.length && !$.eletrica.eletrodutos.length) $.eletrica = null; });
}
});
D.paredes.forEach(function (Q) {
var R = Q && Q.pag; if (!R) return; var S = I[String(R.id != null ? R.id : Q.id)]; if (!S) return;
S.pecas.forEach(function (T) { if (T.eletrica && T.categoria !== "F") { T.categoria = "E"; T.tipo = "E"; T.tipos = ["E"]; T.num = ++K; T.codigo = "E" + g(K); } });
});
D.paredes.forEach(function (Q) {
var R = Q && Q.pag; if (!R) return; var S = I[String(R.id != null ? R.id : Q.id)]; if (!S) return;
S.pecas.forEach(function (T) {
O.push(T);
if (T.categoria === "comum") L.comuns++;
else if (T.categoria === "F") {
G.push(T); L.totalF++; L.F[T.tipo] = (L.F[T.tipo] || 0) + 1;
T.janelas.forEach(function (U) { L.janelas++; L.areaFormaM2 += U.area; });
L.volumeEpsM3 += T.volumeEpsM3;
if (T.tipoPeca !== "inteira" && T.cod) L.recortadas += 0;
} else if (T.categoria === "E") { H.push(T); L.totalE++; }
if (T.categoria === "comum" && T.tipo === "recortada") { L.recortadas++; L.comuns--; }
if (T.eletrica) { L.caixas += T.eletrica.caixas.length; T.eletrica.eletrodutos.forEach(function (U) { L.eletrodutoM += U.comprimento; }); }
});
});
L.volumeEpsM3 = e(L.volumeEpsM3); L.areaFormaM2 = e(L.areaFormaM2); L.eletrodutoM = f(L.eletrodutoM);
var P = { estado: N ? "projetada" : "aguardando", pontos: M.pontos, trechos: M.trechos,
mensagem: N ? (L.totalE + " peça(s) E e " + L.caixas + " caixa(s) no total (as peças F com eletroduto contam nas caixas)") : "Aguardando projeto elétrico — as peças E serão geradas automaticamente quando o projeto elétrico for feito no sistema." };
return { ok: true, pecas: G, eletricas: H, todas: O, porParede: I, resumo: L, legenda: h, eletrica: P, avisos: F,
infoPeca: function (Q, R) { var S = I[String(Q)]; return S ? (S.mapa[R] || null) : null; } };
}
function C(D, E) {
var F = (D && D.instalacoes) || {}, G = [], H = [], I = [], J = [];
d(E).forEach(function (N) {
var O = N && N.planta; if (!O || !O.p1 || !O.p2) return;
var P = O.p2[0] - O.p1[0], Q = O.p2[1] - O.p1[1], R = Math.sqrt(P * P + Q * Q); if (R < 0.1) return;
J.push({ id: String(N.id), p1: O.p1, ux: P / R, uz: Q / R, L: R, meia: c(N.espessura, 15) / 200 + 0.03, base: c(N.base, 0), alt: c(N.altura, 3) });
});
function K(N, O) { var P = N.x - O.p1[0], Q = N.z - O.p1[1], R = P * O.ux + Q * O.uz, S = Math.abs(P * O.uz - Q * O.ux); return { s: R, perp: S, y: N.y - O.base }; }
function L(N, O) { var P = K(N, O); return P.perp <= O.meia && P.s >= -0.05 && P.s <= O.L + 0.05 && P.y >= -0.05 && P.y <= O.alt + 0.3 ? P : null; }
d(F.pecas).forEach(function (N) {
if (!N || N.sistema !== "eletrica" || !/^caixa_4x[24]$/.test(String(N.peca))) return;
for (var O = 0; O < J.length; O++) {
var P = L({ x: c(N.x), y: c(N.y), z: c(N.z) }, J[O]);
if (P) { G.push({ id: String(N.id), parede: J[O].id, x: e(P.s), y: e(P.y), tipo: String(N.peca).replace("caixa_", "") }); return; }
}
});
var M = 0;
d(F.trechos).forEach(function (N) {
if (!N || N.sistema !== "eletrica" || !N.p1 || !N.p2) return;
for (var O = 0; O < J.length; O++) {
var P = L({ x: c(N.p1.x), y: c(N.p1.y), z: c(N.p1.z) }, J[O]), Q = L({ x: c(N.p2.x), y: c(N.p2.y), z: c(N.p2.z) }, J[O]);
if (P && Q) { H.push({ id: String(N.id), parede: J[O].id, p1: [e(P.s), e(P.y)], p2: [e(Q.s), e(Q.y)], dn: N.dn != null && isFinite(+N.dn) ? +N.dn : null }); return; }
if (P || Q) { M++; return; }
}
});
if (M) I.push(M + " eletroduto(s) entram ou saem da parede por uma ponta só (descida do teto, saída para o quadro): só o que está inteiro dentro da parede vira peça E; conferir as esperas na laje.");
return { pontos: G, trechos: H, avisos: I };
}
return { TIPOS: h, CAIXAS: k, NOMEREF: j, tipoDe: l, gerar: B, eletricaDoModelo: C, normalizarEletrica: w,
_clipConvexo: p, _recorteSeg: x };
});
