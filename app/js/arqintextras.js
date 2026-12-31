/*RA:83c562d697104e750558605d35af8196:37c1af22ab1d0fea2f753bef9f04526e*/
(function (a) {
"use strict";
function b(L, M) {
if (a[L]) return a[L];
if (typeof require === "function") { try { return require(M); } catch (N) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqEstilo", "./arqestilo.js"); }
function e() { return b("ArqGeo", "./arqgeo.js"); }
function f() { return b("ArqInteriores", "./arqinteriores.js"); }
function g(L) { return Array.isArray(L) ? L : []; }
function h(L) { return L == null ? "" : String(L); }
function i(L, M) { var N = Number(L); return L != null && L !== "" && isFinite(N) ? N : M; }
function j(L) { return ("0" + L).slice(-2); }
function k(L) { return Math.round(L * 1000) / 1000; }
var l = "#c00000";
var m = 50;
function n(L, M) { var N = null; Object.keys(L.valores || {}).forEach(function (O) { if (N == null && M.test(O) && typeof L.valores[O] === "number" && L.valores[O] > 0) N = { k: O, v: L.valores[O] }; }); return N; }
function o(L, M) {
var N = d(), O = f().linhasNota(L).filter(function (S) { return !/informe/.test(S.t) || S.cor !== l || /material/.test(S.t); });
var P = n(L, /^(espessura_chapa|chapa|espessura_corpo|espessura_mdf)$/i), Q = n(L, /^(espessura_tampo)$/i) || ((L.valores && typeof L.valores.Tampo === "number" && L.valores.Tampo > 0 && L.valores.Tampo < 0.2) ? { k: "Tampo", v: L.valores.Tampo } : null);
var R = O.filter(function (S) { return S.cor === l && /fabricante|ferragem/.test(S.t); });
O = O.filter(function (S) { return !(S.cor === l && /fabricante|ferragem/.test(S.t)); });
if (Q) O.push({ t: "tampo esp.: " + N.numeroCota(Q.v) });
if (P) O.push({ t: "chapa esp.: " + N.numeroCota(P.v) }); else O.push({ t: "chapa esp.: informe", cor: l });
return O.concat(R);
}
function p(L) {
var M = [];
g(L.its || [L.it]).forEach(function (N) { N.pecas.forEach(function (O) { if (O.u0 <= L.u + 1e-6 && O.u1 >= L.u - 1e-6 && O.s0 != null && O.y1 - O.y0 > 0.004) { O.item = N; M.push(O); } }); });
return M;
}
function q(L, M) {
var N = d(), O = p(L), P = 0, Q = N.TEXTOS.nota_de_material;
O.forEach(function (Y) { P = Math.max(P, Y.s1); });
P = Math.max(P, 0.1);
var R = g(L.its || [L.it]).map(function (Y) { var Z = M.quebrarNota(o(Y.m, M), Q), _ = 0; Z.forEach(function ($) { _ = Math.max(_, N.largTexto($.t, Q)); }); return { it: Y, ls: Z, w: _ }; }), S = 0, T = R[0].ls;
R.forEach(function (Y) { S = Math.max(S, Y.w); });
var U = N.entreCadeias(20) + 3, V = (L.v.tFundo || 0) * m, W = N.afastamento1() + U + 6;
var X = S + 3;
return { Dp: P, ls: T, notas: R, wN: X, tF: V, cotaW: W, entre: U, pcs: O, w: X + W + P * m + V + 6, h: 14 + L.v.H * m + 2 + N.afastamento1() + 4.5 + U + 5 };
}
function r(L, M, N, O) {
var P = [], Q = null;
M.forEach(function (R) {
R._med = q(R, f()._int);
if (R._med.w > L.w - 2 || R._med.h > L.h) N.push(O + ": o corte " + R.letra + " não cabe em 1:20 na folha A3: conferir o pé-direito e a profundidade");
if (Q && Q.length < 3 && Q.reduce(function (S, T) { return S + T._med.w; }, 0) + R._med.w + 6 * Q.length <= L.w) Q.push(R); else { Q = [R]; P.push(Q); }
});
return P;
}
function s(L, M, N, O) {
var P = L.D, Q = c(), R = d(), S = e(), T = L.A, U = [], V = T.x + 4, W = T.y + 2;
Q.escalaCota(P, 20);
M.forEach(function (X, Y) {
var Z = X._med, _ = X.v, $ = _.H, aa = m;
var ba = V + Z.wN + Z.cotaW + Z.Dp * aa, ca = W + 14 + $ * aa, da = ca - $ * aa;
function ea(za) { return ba - za * aa; }
function fa(za) { return ca - za * aa; }
R.titulo(P, V, W, j(Y + 1), "CORTE " + X.letra, "1:20");
if (Z.tF > 0) {
var ga = [[ba, da], [ba + Z.tF, da], [ba + Z.tF, ca], [ba, ca]];
Q.fundoPol(P, ga, "#bdbdbd"); S.hachuraLinhas(ga, 1.6, 45).forEach(function (za) { P.linha(za[0], za[1], za[2], za[3], "ARQ-HACHURA"); });
P.poli(ga, "ARQ-PAREDE", true);
}
var ha = ea(Z.Dp) - 6, ia = ba + Z.tF;
P.linha(ha, ca, ia, ca, "ARQ-PAREDE"); P.linha(ha, da, ia, da, "ARQ-PAREDE");
if (!Z.tF) P.linha(ba, da, ba, ca, "ARQ-PAREDE");
var ja = [0, $], ka = [0, Z.Dp];
Z.pcs.slice().sort(function (za, Aa) { return Aa.s1 - za.s1; }).forEach(function (za) {
var Aa = Math.max(0, za.y0), Ba = Math.min($, za.y1), Ca = Math.max(0, za.s0), Da = za.s1;
if (Ba <= Aa || Da <= Ca) return;
var Ea = [[ea(Da), fa(Ba)], [ea(Ca), fa(Ba)], [ea(Ca), fa(Aa)], [ea(Da), fa(Aa)]];
Q.fundoPol(P, Ea, "#d9d9d9"); P.poli(Ea, za.tampo ? "ARQ-BATENTE" : "ARQ-FINA", true);
ja.push(Aa, Ba); ka.push(Ca, Da);
});
function la(za, Aa, Ba) { var Ca = []; za.slice().sort(function (Da, Ea) { return Da - Ea; }).forEach(function (Da) { if (!Ca.length || Da - Ca[Ca.length - 1] >= Aa) Ca.push(Da); else if (Da === Ba) { Ca.pop(); Ca.push(Da); } }); return Ca; }
var ma = la(ja, 3.4 / aa, $), na = R.afastamento1(), oa = na;
if (ma.length >= 2) {
var pa = ma.map(function (za) { return [ea(Z.Dp), fa(za)]; }), qa = []; for (var ra = 0; ra + 1 < ma.length; ra++) qa.push(Q.cotaTxt(ma[ra + 1] - ma[ra]));
P.cadeia(pa, oa, qa, { offs: [oa + 3, oa + 6] });
if (ma.length > 2) P.cadeia([[ea(Z.Dp), fa(0)], [ea(Z.Dp), fa($)]], oa + Z.entre, [Q.cotaTxt($)], { semExt: true, offs: [oa + Z.entre + 3] });
}
var sa = la(ka, 2.0 / aa, Z.Dp).reverse(), ta = sa.map(function (za) { return [ea(za), ca]; }), ua = []; for (var va = 0; va + 1 < sa.length; va++) ua.push(Q.cotaTxt(sa[va] - sa[va + 1]));
if (sa.length >= 2) {
var wa = -(na + 4.5);
if (sa.length > 2) P.cadeia([[ea(Z.Dp), ca], [ea(0), ca]], wa - Z.entre, [Q.cotaTxt(Z.Dp)], { semExt: true, offs: [wa - Z.entre - 3] });
P.cadeia(ta, wa, ua, { offs: [wa + 2, wa + 3.5] });
}
var xa = [], ya = d().NOTA_MATERIAL;
Z.notas.slice().sort(function (za, Aa) { return Math.max.apply(null, Aa.it.pecas.map(function (Ba) { return Ba.y1; })) - Math.max.apply(null, za.it.pecas.map(function (Ba) { return Ba.y1; })); }).forEach(function (za) {
var Aa = Z.pcs.filter(function (Ga) { return Ga.item === za.it; });
var Ba = Aa.filter(function (Ga) { return Ga.s1 >= za.it.prof - 0.03; }).sort(function (Ga, Ha) { return (Ha.y1 - Ha.y0) - (Ga.y1 - Ga.y0); })[0] || Aa.sort(function (Ga, Ha) { return (Ha.y1 - Ha.y0) - (Ga.y1 - Ga.y0); })[0];
if (!Ba) { U.push("o corte " + X.letra + " não achou a peça " + za.it.m.nome + " no plano de corte"); return; }
var Ca = fa(Math.min($, Ba.y1)) + 1, Da = fa(Math.max(0, Ba.y0)) - 1, Ea = ya.baseline_acima_da_linha_mm + (za.ls.length - 1) * ya.entrelinha_mm + 2.4, Fa = (Ca + Da) / 2;
xa.forEach(function (Ga) { if (Fa - Ea < Ga.py + 0.5 && Fa + 0.6 > Ga.py - Ga.cima) Fa = Ga.py + 0.5 + Ea + 1.2; });
xa.push({ py: Fa, cima: Ea });
R.notaMaterial(P, ea(Ba.s1) + 0.8, Fa, V, za.ls);
});
V += Z.w + 6;
});
return { escala: "1:20", avisos: U };
}
function t(L, M, N, O, P, Q) {
var R = d(), S = R.LEGENDAS.demolir_construir, T = S.linha_titulo, U = S.linha, V = R.TEXTOS.legenda, W = R.espacado(O), X = Math.max(Q || S.largura, R.largTexto(W, R.TEXTOS.legenda_titulo) + 8);
P.forEach(function (Z) { X = Math.max(X, S.texto_x + R.largTexto(R.maiusc(Z.t), V) + 4); });
var Y = T + P.length * U;
L.ret(M, N, X, Y, "ARQ-QUADRO");
L.texto(M + X / 2, N + T / 2, W, R.TEXTOS.legenda_titulo, { al: "C", meio: true });
L.linha(M, N + T, M + X, N + T, "ARQ-QUADRO-DIV");
P.forEach(function (Z, _) {
var $ = N + T + _ * U;
if (_) L.linha(M, $, M + X, $, "ARQ-QUADRO-DIV");
if (Z.simbolo) Z.simbolo(L, M + S.amostra_da_borda + S.amostra_w / 2, $ + U / 2);
L.texto(M + S.texto_x, $ + U / 2, R.maiusc(Z.t), V, { meio: true, cor: Z.cor });
});
return { w: X, h: Y };
}
function u(L, M, N, O) {
var P = d(), Q = P.TEXTOS.obs, R = N;
P.OBS_PADRAO.forEach(function (S) { P.quebrar(P.maiusc(S), Q, O).forEach(function (T) { L.texto(M, R + Q * 0.76, T, Q); R += Q * 1.45; }); R += 0.8; });
return R - N;
}
function v(L) { var M = d(), N = M.TEXTOS.obs, O = 0; M.OBS_PADRAO.forEach(function (P) { O += M.quebrar(M.maiusc(P), N, L).length * N * 1.45 + 0.8; }); return O; }
function w(L, M, N, O) {
var P = L.ed, Q = 1.9 / N;
return O.P(P.A[0] + P.r[0] * (M.u + P.uMin) + P.nIn[0] * Q, P.A[1] + P.r[1] * (M.u + P.uMin) + P.nIn[1] * Q);
}
function x(L, M, N, O, P) { O.moveis.forEach(function (Q) { L.poli(M.polyPapel(N, Q.pts), "ARQ-CONTEXTO", true); }); }
var y = { tomada: "TOMADA", interruptor: "INTERRUPTOR", caixa: "CAIXA", dispositivo: "PONTO" };
function z(L, M, N, O) {
var P = L.D, Q = c(), R = d(), S = [], T = R.LEGENDAS.demolir_construir, U = M.amb;
var V = M.alturasEle.length + (M.semAltura ? 1 : 0), W = T.linha_titulo + Math.max(1, V) * T.linha;
var X = O.baseDaPlanta(L, M, { numero: "01", nome: "ELÉTRICO - PLANTA BAIXA", topo: 14, esq: 14, baixo: W + 14 });
X.amb = U; var Y = X.M, Z = X.k; S = S.concat(X.avisos);
x(P, Q, Y, M, U);
var _ = {}; M.vistasEle.forEach(function (da) { da.pontos.forEach(function (ea) { _[ea.e.id] = { v: da, p: ea }; }); });
M.eletricos.forEach(function (da) {
var ea = _[da.id], fa = ea ? w(ea.v, ea.p, Z, Y) : Y.P(da.x, da.z), ga = O.varianteAltura(M, da.alt);
Q.fundoPol(P, [[fa[0] - 1.6, fa[1] + 1.2], [fa[0] + 1.6, fa[1] + 1.2], [fa[0], fa[1] - 1.6]], "#fff");
O.simboloPonto(P, fa[0], fa[1], ga, da.alt == null ? "ARQ-LIDER" : "ARQ-SIMBOLO", 1.6);
});
M.vistasEle.forEach(function (da) { O.cadeiaParede(L, Y, Z, da, [0, da.L].concat(da.pontos.map(function (ea) { return ea.u; })), 9); });
M.vistasEle.forEach(function (da) { O.marcadorA ? O.marcadorA(L, X, da, N(da), S) : null; });
var $ = Y.oy + Y.alt + 10;
Q.escalaGrafica(P, L.A.x + 6, $ + 4, Z, Z * 5 >= 12 ? 5 : 10);
Q.norte(P, L.A.x + 82, $ + 2, L.dados.terreno ? L.dados.terreno.norte : 0, 6);
var aa = M.alturasEle.map(function (da, ea) {
var fa = []; M.eletricos.forEach(function (ga) { if (ga.alt != null && Math.round(ga.alt * 100) / 100 === da && fa.indexOf(y[ga.tipo] || "PONTO") < 0) fa.push(y[ga.tipo] || "PONTO"); });
return { t: fa.join(" / ") + " - ALTURA " + R.numeroCota(da) + " m", simbolo: function (ga, ha, ia) { O.simboloPonto(ga, ha, ia, ea % 4, "ARQ-SIMBOLO", 1.8); } };
});
if (M.semAltura) aa.push({ t: "ALTURA: informe", cor: l, simbolo: function (da, ea, fa) { O.simboloPonto(da, ea, fa, 0, "ARQ-LIDER", 1.8); } });
var ba = L.A.y + L.A.h - W - 2, ca = t(P, L.A.x + 4, ba, "LEGENDA PONTOS ELÉTRICOS", aa, 0);
u(P, L.A.x + 4 + ca.w + 8, ba, L.A.w - ca.w - 16);
return { escala: "1:" + X.es.escala, avisos: S, legenda: aa.map(function (da) { return da.t; }) };
}
function A(L, M, N, O, P, Q) {
Q = Q || "ARQ-LUMINARIA";
if (O === "spot_embutir" || O === "spot_dirigivel") { L.circ(M, N, 1.4 * P, Q); L.circ(M, N, 0.45 * P, Q); }
else if (O === "pendente" || O === "lustre") { L.circ(M, N, 2.4 * P, Q); L.circ(M, N, 1.2 * P, Q); }
else if (O === "arandela") { L.ret(M - 1.8 * P, N - 0.9 * P, 3.6 * P, 1.8 * P, Q); }
else { L.circ(M, N, 2.2 * P, Q); L.linha(M - 2.2 * P, N, M + 2.2 * P, N, Q); L.linha(M, N - 2.2 * P, M, N + 2.2 * P, Q); }
}
function B(L) { return (h(L.nomeFam) + (L.nomeTipo ? " - " + L.nomeTipo : "")).trim() || h(L.nome); }
function C(L, M, N, O, P) {
var Q = L.D, R = c(), S = d(), T = g(L.dados.forros).filter(function (aa) { return String(aa.ambienteId) === String(M.amb.id); }), U = null;
g(L.dados.sancas).forEach(function (aa) { if (!U && T.some(function (ba) { return String(ba.id) === String(aa.forro); }) && aa.recuo > 0 && aa.profundidade > 0) U = aa; });
if (!U) return null;
var V = 100, W = U.recuo * V, X = U.profundidade * V, Y = W + 40, Z = P + 20;
R.escalaCota(Q, 10);
S.titulo(Q, O, P, "02", "DETALHE SANCA", "1:10");
var _ = O + 14, $ = Z + X + 12;
Q.linha(_, $ - X - 8, _ + Y, $ - X - 8, "ARQ-PAREDE");
Q.linha(_, $ - X - 8, _, $ + 6, "ARQ-PAREDE");
Q.poli([[_, $ - X], [_ + W, $ - X], [_ + W, $], [_ + Y, $]], "ARQ-BATENTE", false);
if (U.luz) Q.linha(_ + 1.5, $ - X - 1.2, _ + W - 1.5, $ - X - 1.2, "ARQ-LUMINARIA");
R.escalaCota(Q, 10);
Q.cota(_, $ + 5, _ + W, $ + 5, 0, R.cotaTxt(U.recuo), { desde: [false, false], semExt: true });
Q.cadeia([[_ + W, $ - X], [_ + W, $]], -(6), [R.cotaTxt(U.profundidade)], { semExt: true });
if (U.luz) Q.texto(_ + W + 2, $ - X - 2.5, "FITA DE LED", S.TEXTOS.nota_de_material, { cor: S.CORES.luminotecnico });
return { w: Y + 30, h: X + 40, sanca: U };
}
function D(L, M, N) {
var O = L.D, P = c(), Q = d(), R = e(), S = [], T = Q.LEGENDAS.demolir_construir, U = M.amb, V, W;
var X = [], Y = {};
M.luzes.forEach(function (ya) { var za = h(ya.famId) + "|" + h(ya.tipoId); if (!Y[za]) { Y[za] = { l: ya }; X.push(Y[za]); } });
var Z = M.eletricos.filter(function (ya) { return ya.tipo === "interruptor"; });
var _ = X.length + (Z.length ? 1 : 0), $ = T.linha_titulo + Math.max(1, _) * T.linha;
var aa = g(L.dados.sancas).length > 0 && g(L.dados.forros).some(function (ya) { return String(ya.ambienteId) === String(U.id); });
var ba = N.baseDaPlanta(L, M, { numero: "01", nome: "LUMINOTÉCNICO - PLANTA BAIXA", topo: 14, esq: 14, baixo: Math.max($, aa ? 60 : 0) + 14 });
ba.amb = U; V = ba.M; W = ba.k; S = S.concat(ba.avisos);
x(O, P, V, M, U);
var ca = U.bbox || R.bbox(U.pts), da = [], ea = [];
M.luzes.forEach(function (ya) {
var za = V.P(ya.x, ya.z);
if (ya.kind === "fita" && ya.comprimento > 0) {
var Aa = V.P(ya.x, ya.z), Ba = V.P(ya.x + Math.cos(ya.rotY) * ya.comprimento, ya.z - Math.sin(ya.rotY) * ya.comprimento);
O.linha(Aa[0], Aa[1], Ba[0], Ba[1], "ARQ-LUMINARIA");
} else { if (ya.kind === "fita") S.push("a fita " + ya.id + " não traz o comprimento no modelo: desenhada como ponto"); A(O, za[0], za[1], ya.kind, 1, "ARQ-LUMINARIA"); }
da.push(ya.x); ea.push(ya.z);
var Ca = h(ya.circuito || ya.comando).trim();
if (Ca) {
var Da = Q.TEXTOS.obs, Ea = Q.largTexto(Q.maiusc(Ca), Da), Fa = [[3.4, -1.0], [-3.4 - Ea, -1.0], [3.4, 4.2], [-3.4 - Ea, 4.2], [3.4, -4.2], [-3.4 - Ea, -4.2]], Ga = false;
for (var Ha = 0; Ha < Fa.length && !Ga; Ha++) { var Ia = [[za[0] + Fa[Ha][0], za[1] + Fa[Ha][1] - Da * 0.76], [za[0] + Fa[Ha][0] + Ea, za[1] + Fa[Ha][1] - Da * 0.76], [za[0] + Fa[Ha][0] + Ea, za[1] + Fa[Ha][1] + Da * 0.18], [za[0] + Fa[Ha][0], za[1] + Fa[Ha][1] + Da * 0.18]]; if (O.livreQ(Ia, 0.3)) { O.texto(za[0] + Fa[Ha][0], za[1] + Fa[Ha][1], Q.maiusc(Ca), Da); Ga = true; } }
if (!Ga) S.push("sem lugar livre para a letra do circuito de " + ya.id);
}
});
var fa = [];
Z.forEach(function (ya) {
var za = V.P(ya.x, ya.z); P.fundoPol(O, [[za[0] - 1.4, za[1] - 1.4], [za[0] + 1.4, za[1] - 1.4], [za[0] + 1.4, za[1] + 1.4], [za[0] - 1.4, za[1] + 1.4]], "#fff");
O.circ(za[0], za[1], 1.3, "ARQ-LUMINARIA"); O.ponto(za[0], za[1], 0.7, Q.CORES.luminotecnico);
var Aa = h(ya.comandos).trim();
if (Aa) { var Ba = Q.TEXTOS.obs, Ca = Q.largTexto(Q.maiusc(Aa), Ba); var Da = false; [[2.2, -1.5], [-2.2 - Ca, -1.5], [2.2, 4.5], [-2.2 - Ca, 4.5], [2.2, -5.5], [-2.2 - Ca, -5.5]].forEach(function (Ea) { if (Da) return; var Fa = [[za[0] + Ea[0], za[1] + Ea[1] - Ba * 0.76], [za[0] + Ea[0] + Ca, za[1] + Ea[1] - Ba * 0.76], [za[0] + Ea[0] + Ca, za[1] + Ea[1] + Ba * 0.18], [za[0] + Ea[0], za[1] + Ea[1] + Ba * 0.18]]; if (O.livreQ(Fa, 0.3)) { O.texto(za[0] + Ea[0], za[1] + Ea[1], Q.maiusc(Aa), Ba); Da = true; } }); if (!Da) S.push("sem lugar livre para o comando do interruptor " + ya.id); }
fa.push(ya);
});
function ga(ya) { var za = []; ya.slice().sort(function (Aa, Ba) { return Aa - Ba; }).forEach(function (Aa) { if (!za.length || Aa - za[za.length - 1] > 0.02) za.push(Aa); }); return za; }
var ha = ga([ca[0]].concat(da).concat([ca[2]])), ia = ga([ca[1]].concat(ea).concat([ca[3]]));
function ja(ya) { var za = [ya[0]]; for (var Aa = 1; Aa < ya.length; Aa++) { if (ya[Aa] - za[za.length - 1] >= 2.6 / W || Aa === ya.length - 1) { if (ya[Aa] - za[za.length - 1] < 2.6 / W && za.length > 1) za.pop(); za.push(ya[Aa]); } } return za; }
P.escalaCota(O, ba.es.escala);
var ka = ja(ha), la = ja(ia), ma = ba.W ? 0 : 0;
if (ka.length >= 3) { var na = ka.map(function (ya) { return V.P(ya, ca[1]); }), oa = []; for (var pa = 0; pa + 1 < ka.length; pa++) oa.push(P.cotaTxt(ka[pa + 1] - ka[pa])); O.cadeia(na, N.JANELA_M * W + 5, oa, { offs: [N.JANELA_M * W + 8, N.JANELA_M * W + 11] }); }
if (la.length >= 3) { var qa = la.map(function (ya) { return V.P(ca[0], ya); }), ra = []; for (var sa = 0; sa + 1 < la.length; sa++) ra.push(P.cotaTxt(la[sa + 1] - la[sa])); O.cadeia(qa, -(N.JANELA_M * W + 5), ra, { offs: [-(N.JANELA_M * W + 8), -(N.JANELA_M * W + 11)] }); }
void ma;
var ta = V.oy + V.alt + 10;
P.escalaGrafica(O, L.A.x + 6, ta + 4, W, W * 5 >= 12 ? 5 : 10);
P.norte(O, L.A.x + 82, ta + 2, L.dados.terreno ? L.dados.terreno.norte : 0, 6);
var ua = X.map(function (ya) { return { t: B(ya.l), simbolo: function (za, Aa, Ba) { A(za, Aa, Ba, ya.l.kind, 1, "ARQ-LUMINARIA"); } }; });
if (Z.length) ua.push({ t: "INTERRUPTOR (LETRA = COMANDO)", simbolo: function (ya, za, Aa) { ya.circ(za, Aa, 1.3, "ARQ-LUMINARIA"); ya.ponto(za, Aa, 0.7, Q.CORES.luminotecnico); } });
var va = L.A.y + L.A.h - $ - 2, wa = t(O, L.A.x + 4, va, "LEGENDA LUMINOTÉCNICA", ua, 0);
var xa = null;
if (aa) xa = C(L, M, N, L.A.x + L.A.w - 115, L.A.y + L.A.h - 62);
return { escala: "1:" + ba.es.escala, avisos: S, legenda: ua.map(function (ya) { return ya.t; }), detalhe: xa ? { recuo: xa.sanca.recuo, profundidade: xa.sanca.profundidade } : null, circuitos: M.luzes.map(function (ya) { return h(ya.circuito || ya.comando); }) };
}
var E = /^(tampo|material_tampo|pedra|material_pedra|soleira|peitoril)$/i;
function F(L) {
var M = f()._int, N = [], O = g(L.ambientes);
g(L.moveis).forEach(function (P) {
if (!M.VIVO[P.status]) return;
var Q = g(P.pecas).filter(function (aa) { return M.RE_TAMPO.test(h(aa.mat)); });
var R = null; g(P.parMat).forEach(function (aa) { if (!R && E.test(aa)) R = aa; });
var S = /bancada/i.test(h(P.famId));
if (!Q.length && !R && !S) return;
var T = R ? h((P.inst && P.inst[R] != null && h(P.inst[R]) !== "") ? P.inst[R] : (P.valores || {})[R]).trim() : "";
if (!T && Q.length) T = h(Q[0].mat).trim();
var U = Q.slice().sort(function (aa, ba) { return ((ba.x1 - ba.x0) * (ba.z1 - ba.z0)) - ((aa.x1 - aa.x0) * (aa.z1 - aa.z0)); })[0] || null, V = P.caixaLocal;
var W = U ? U.x1 - U.x0 : (V ? V.x1 - V.x0 : null), X = U ? U.z1 - U.z0 : (V ? V.z1 - V.z0 : null);
var Y = n(P, /^(espessura_tampo)$/i) || ((P.valores && typeof P.valores.Tampo === "number" && P.valores.Tampo > 0 && P.valores.Tampo < 0.2) ? { v: P.valores.Tampo } : null);
var Z = g(P.pecas).filter(function (aa) { return /inox|cuba/i.test(h(aa.mat)) && (aa.x1 - aa.x0) > 0.25 && (aa.z1 - aa.z0) > 0.25; })[0] || null;
var _ = (P.valores && P.valores.Com_cuba === true) || !!Z;
var $ = null; O.forEach(function (aa) { if (!$ && aa.pav === P.pav && G(aa.pts, P.x, P.z)) $ = aa; });
N.push({ m: P, material: T, L: W, Pf: X, esp: Y ? Y.v : null, cuba: _, cubaPeca: Z, base: U, ambiente: $ ? $.nome : "" });
});
return N;
}
function G(L, M, N) { return e().pontoEmPol([M, N], L); }
function H(L) { return "BANCADA EM " + (L.material ? d().maiusc(L.material) : "INFORME") + (L.cuba ? " COM CUBA DE EMBUTIR" : ""); }
function I(L, M) {
var N = L.D, O = c(), P = d(), Q = L.A, R = F(L.dados), S = [];
if (!R.length) return { vazia: true, itens: [], avisos: [] };
P.titulo(N, Q.x + 4, Q.y + 2, "01", "PEDRAS - BANCADAS", "1:20");
O.escalaCota(N, 20);
var T = m, U = (Q.w - 8) / 2, V = Q.x + 4, W = Q.y + 18, X = W, Y = 0, Z = 0, _ = 0, $ = [];
R.forEach(function (aa) {
var ba = aa.L || 1, ca = aa.Pf || 0.6, da = ba * T + 18, ea = ca * T + 38;
if (da > U && Y === 0) { }
if (Y === 1 && (Y * U + da) > Q.w - 4) { Y = 0; X += _ + 4; _ = 0; }
if (Y === 0 && da > U) { if (_) { X += _ + 4; _ = 0; } }
if (X + ea > Q.y + Q.h - 4) { S.push("a bancada " + aa.m.nome + " (" + aa.ambiente + ") não coube na folha de pedras"); return; }
var fa = V + Y * U, ga = fa + 6, ha = X + 8;
N.texto(fa, X + 2.6, P.maiusc((aa.ambiente ? aa.ambiente + " - " : "") + h(aa.m.nome).replace(/\s*\([^)]*\)/g, "")), P.TEXTOS.nota_de_material);
var ia = [[ga, ha], [ga + ba * T, ha], [ga + ba * T, ha + ca * T], [ga, ha + ca * T]];
N.poli(ia, "ARQ-BATENTE", true);
if (aa.cubaPeca) {
var ja = aa.cubaPeca, ka = ga + (ja.x0 - (aa.base ? aa.base.x0 : (aa.m.caixaLocal ? aa.m.caixaLocal.x0 : 0))) * T, la = ha + (ja.z0 - (aa.base ? aa.base.z0 : (aa.m.caixaLocal ? aa.m.caixaLocal.z0 : 0))) * T;
N.poli([[ka, la], [ka + (ja.x1 - ja.x0) * T, la], [ka + (ja.x1 - ja.x0) * T, la + (ja.z1 - ja.z0) * T], [ka, la + (ja.z1 - ja.z0) * T]], "ARQ-OCULTA", true);
}
if (aa.L) N.cota(ia[3][0], ia[3][1], ia[2][0], ia[2][1], -5, O.cotaTxt(ba), { semExt: false });
if (aa.Pf) N.cadeia([ia[1], ia[2]], -5, [O.cotaTxt(ca)], { semExt: false, offs: [-8] });
var ma = ha + ca * T + 14, na = aa.esp != null ? { t: "ESP.: " + P.numeroCota(aa.esp) } : { t: "ESP.: INFORME", cor: l };
N.texto(ga, ma, na.t, P.TEXTOS.nota_de_material, { cor: na.cor });
N.texto(ga, ma + 4.4, H(aa), P.TEXTOS.nota_de_material, { cor: aa.material ? undefined : l });
$.push({ amb: aa.ambiente, nome: aa.m.nome, material: aa.material || "informe", texto: H(aa) });
_ = Math.max(_, ea); Z = Math.max(Z, ea);
if (da > U) { Y = 0; X += _ + 4; _ = 0; } else { Y = 1 - Y; if (Y === 0) { X += _ + 4; _ = 0; } }
});
if (!R.some(function (aa) { return aa.material; })) S.push("nenhuma bancada traz o material da pedra no modelo: 'informe' em todas");
S.push("soleiras e peitoris de pedra: o modelo não traz material para eles (os vãos só têm a altura do peitoril): não listados");
return { escala: "1:20", avisos: S, itens: $ };
}
function J(L, M, N, O) {
var P = L.D, Q = d(), R = L.A, S = O && O[N.id] ? h(O[N.id]) : "";
Q.titulo(P, R.x + 4, R.y + 2, "00", "IMAGENS ILUSTRATIVAS", "SEM ESCALA");
var T = R.x + 4, U = R.y + 20, V = R.w - 8, W = R.h - 28;
P.ret(T, U, V, W, "ARQ-QUADRO");
if (S) P.add('<image href="' + S.replace(/"/g, "&quot;") + '" x="' + T + '" y="' + U + '" width="' + V + '" height="' + W + '" preserveAspectRatio="xMidYMid meet"/>');
else P.texto(T + V / 2, U + W / 2, Q.maiusc("inserir renders do ambiente"), Q.TEXTOS.titulo_nome, { al: "C", meio: true, cor: Q.CORES.texto_secundario });
return { render: !!S };
}
var K = { VERSAO: 1, empacotarCortes: r, desenharCortes: s, eletricoPlanta: z, luminotecnico: D, pedras: I, imagens: J, itensPedra: F, descricaoPedra: H, linhasNotaCorte: o, piecasDoCorte: p };
a.ArqIntExtras = K;
if (typeof module !== "undefined" && module.exports) module.exports = K;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
