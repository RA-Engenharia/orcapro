/*RA:9784e739ce4ea5755f2d7069b712c7d3:c16090855d7f907c5e3949f2ec4d7374*/
(function (a) {
"use strict";
function b(F, G) {
if (a[F]) return a[F];
if (typeof require === "function") { try { return require(G); } catch (H) { } }
return null;
}
function c() { return b("BimDxf", "./bimdxf.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("PadraoDet", "./padraodet.js"); }
function f(F) { return Array.isArray(F) ? F : []; }
function g(F) { return F == null ? "" : String(F); }
function h(F, G) { var H = Number(F); return isFinite(H) ? H : G; }
function i(F, G) { return Math.sqrt(F * F + G * G); }
var j = 0.72;
var k = "#c00000";
var l = "EST-PENDENCIA", m = "FOLHA-MOLDURA";
function n(F) { var G = {}, H = /([\w:-]+)="([^"]*)"/g, I; while ((I = H.exec(F))) G[I[1]] = I[2]; return G; }
function o(F) { return g(F).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&amp;/g, "&"); }
function p(F) { return g(F).replace(/Ø/g, "%%c").replace(/ø/g, "%%c").replace(/°/g, "%%d").replace(/±/g, "%%p"); }
function q(F, G) {
var H = e(), I = null, J = {}, K = G.camadas || {};
try { I = H ? H.normPadrao(G.padrao || H.padraoRA()) : null; } catch (O) { I = null; }
function L(O) {
if (J[O]) return J[O];
var P = null; try { P = I ? H.linhaDe(I, O) : null; } catch (R) { P = null; }
var Q = P && P.dash ? (O === "EST-EIXO" ? "TRACO-PONTO" : "TRACEJADO") : "CONTINUOUS";
J[O] = F.camada(O, P ? P.mm : 0.25, Q, P ? P.aci : 7);
return J[O];
}
function M() { return J[l] || (J[l] = F.camada(l, 0.25, "CONTINUOUS", 1)); }
function N() { return J[m] || (J[m] = F.camada(m, 0.5, "CONTINUOUS", 7)); }
return {
est: L, pend: M,
de: function (O) {
O = g(O);
if (/-MOLDURA$/.test(O)) return N();
if (/-PEND(T)?$/.test(O)) return M();
return L(K[O] || "EST-LINHA-FINA");
}
};
}
function r(F, G) {
var H = h(G.tituloH, 99);
return function (I, J) {
var K = g(J.fill).toLowerCase(), L = g(J.stroke).toLowerCase(), M = K === k || L === k;
if (I === "text") return M ? F.pend() : F.est(h(J["font-size"], 0) >= H - 0.01 ? "EST-TITULO" : "EST-TEXTO");
if (I === "fill") {
if (M) return F.pend();
return (K === "#000" || K === "#000000" || K === "black") ? F.est("EST-FORMA-CORTE") : F.est("EST-HACHURA");
}
if (J["data-cam"]) return F.de(J["data-cam"]);
if (L === "#fff" || L === "#ffffff" || L === "white") return null;
return F.est("EST-LINHA-FINA");
};
}
function s(F) { return g(F).trim().split(/\s+/).filter(Boolean).map(function (G) { var H = G.split(","); return [+H[0], +H[1]]; }); }
function t(F) { var G = [], H = /<text\b([^>]*)>([^<]*)<\/text>/g, I; while ((I = H.exec(F))) G.push({ a: n(I[1]), s: o(I[2]) }); return G; }
function u(F, G, H) {
var I = F.a, J = /rotate\(([-\d.eE]+)/.exec(I.transform || ""), K = h(I["font-size"], 2.5), L = I["text-anchor"];
return { t: "TEXT", camada: G, x: h(I.x, 0), y: H - h(I.y, 0), h: K * j, s: p(F.s), ang: -(J ? +J[1] : 0), centro: L === "middle", direita: L === "end" };
}
var v = [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5, 3, 4, 5, 7.5, 10, 12.5, 15, 20, 25, 30, 40, 50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 750, 1000];
function w(F) {
var G = g(F).replace(/\s+/g, "");
if (!/^\d{1,3}(\.\d{3})*(,\d+)?$|^\d+(,\d+)?$/.test(G)) return null;
return Number(G.replace(/\./g, "").replace(",", "."));
}
function x(F, G) {
var H = w(F), I = h(G, 0), J = null;
if (H == null || !(H > 0) || !(I > 1e-6)) return 1;
var K = (g(F).split(",")[1] || "").length, L = Math.pow(10, -K);
v.forEach(function (M) {
var N = Math.abs(I * M - H);
if (N <= L + 0.002 * M + 1e-9 && (J === null || N < J.d)) J = { F: M, d: N };
});
return J ? J.F : 1;
}
function y(F, G, H, I, J) {
var K = /<g data-dimgrp="(\w+)" data-pts="([^"]*)" data-off="([^"]*)" data-seg="([^"]*)" data-ext="([^"]*)" data-e="([^"]*)">([\s\S]*?)<\/g>/g, L = 0, M = {}, N = null;
var O = F.replace(K, function (P, Q, R, S, T, U, V, W) {
var X = s(R), Y = h(S, NaN), Z = T ? T.split(",").map(Number) : [], _ = t(W);
var $ = U.split(",").map(function (ma) { return ma === "x" ? null : h(ma, null); }), aa = V.split(",").map(function (ma) { return h(ma, 1.2); });
var ba = X.length > 1 ? i(X[X.length - 1][0] - X[0][0], X[X.length - 1][1] - X[0][1]) : 0;
if (X.length < 2 || !isFinite(Y) || ba < 1e-6 || _.length !== Z.length) { J.push("Uma cota (" + Q + ") não pôde virar DIMENSION: saiu em traços soltos."); return W; }
var ca = (X[X.length - 1][0] - X[0][0]) / ba, da = (X[X.length - 1][1] - X[0][1]) / ba, ea = da, fa = -ca, ga = Y >= 0 ? 1 : -1;
var ha = X.map(function (ma) { return [ma[0] + ea * Y, ma[1] + fa * Y]; });
var ia = Math.atan2(-da, ca) * 180 / Math.PI;
if (ia > 90.0001) ia -= 180; else if (ia <= -90.0001) ia += 180;
N = N || H.est("EST-COTA");
var ja = h(_[0] && _[0].a["font-size"], 2.5) * j;
function ka(ma, na) {
var oa = x(ma, na), pa = oa === 1 && w(ma) == null ? 0 : (g(ma).replace(/\s+/g, "").split(",")[1] || "").length;
var qa = "RA mm" + (oa !== 1 ? " x" + String(oa).replace(".", ",") : "") + (pa ? " ," + pa : "");
if (!M[qa]) M[qa] = G.estiloCota(qa, { escala: 1, fator: oa, texto: ja, casas: pa, traco: 1.1 });
return M[qa];
}
function la(ma) { return [ma[0], I - ma[1]]; }
Z.forEach(function (ma, na) {
var oa = Q === "acum" ? 0 : ma, pa = Q === "acum" ? ma : ma + 1;
if (oa < 0 || pa >= X.length || oa === pa) { G.add(u(_[na], N, I)); return; }
var qa = [];
function ra(wa, xa, ya, za) { var Aa = la([wa, xa]), Ba = la([ya, za]); qa.push({ t: "LINE", camada: N, p: [Aa[0], Aa[1], Ba[0], Ba[1]] }); }
function sa(wa) { var xa = (ca + ea) / Math.SQRT2, ya = (da + fa) / Math.SQRT2; ra(wa[0] - xa * 1.1, wa[1] - ya * 1.1, wa[0] + xa * 1.1, wa[1] + ya * 1.1); }
[oa, pa].forEach(function (wa) { if ($[wa] != null) ra(X[wa][0] + ea * $[wa] * ga, X[wa][1] + fa * $[wa] * ga, ha[wa][0] + ea * 1.5 * ga, ha[wa][1] + fa * 1.5 * ga); });
var ta = oa === 0 ? aa[0] : 0, ua = pa === X.length - 1 ? aa[1] : 0;
ra(ha[oa][0] - ca * ta, ha[oa][1] - da * ta, ha[pa][0] + ca * ua, ha[pa][1] + da * ua);
if (Q !== "acum") sa(ha[oa]);
sa(ha[pa]);
qa.push(u(_[na], N, I));
var va = i(X[pa][0] - X[oa][0], X[pa][1] - X[oa][1]);
G.cota(N, ka(_[na].s, va), la(X[oa]), la(X[pa]), la(ha[oa]), ia, va, p(_[na].s), qa);
L++;
});
return W.replace(/<line\b[^>]*\/>/g, "").replace(/<text\b[^>]*>[^<]*<\/text>/g, "");
});
return { svg: O, n: L };
}
function z(F, G, H) {
var I = d(), J = I.carimboRA(G.pr, G.folha, null, G.empresa || null, G.geo, { logos: G.logo ? 1 : 0 }), K = I.CAMADAS_CARIMBO_RA;
Object.keys(K).forEach(function (N) { F.especificar(N, K[N][1], null, K[N][0]); });
function L(N) { return J.x + N; }
function M(N) { return H - (J.y + N); }
J.retangulos.forEach(function (N) { F.poli(N.camada, [[L(N.x), M(N.y)], [L(N.x + N.w), M(N.y)], [L(N.x + N.w), M(N.y + N.h)], [L(N.x), M(N.y + N.h)]], true); });
J.linhas.forEach(function (N) { F.linha(N.camada, L(N.x1), M(N.y1), L(N.x2), M(N.y2)); });
J.logos.forEach(function (N) { F.texto("RA-CARIMBO-LOGO", L(N.x + N.w / 2), M(N.y + N.h / 2) - 1.25 * J.k, 2.5 * J.k, "[LOGO]", 0, true); });
J.textos.forEach(function (N) { F.texto(N.camada, L(N.x), M(N.y), N.h, N.campo === "folha" && G.rotulo ? G.rotulo : N.s, 0, N.al === "C"); });
}
function A(F, G) {
var H = c(), I = d(); G = G || {};
if (!H || !H.novoDoc || !H.svgParaDxf) throw new Error("O motor de DXF (js/bimdxf.js) não carregou.");
if (!I || !I.carimboRA) throw new Error("O motor de pranchas (js/prancha.js) não carregou.");
if (!F || !F.svg) throw new Error("Folha sem desenho.");
var J = F.dxf;
if (!J || !J.geo || !J.pr) throw new Error("A folha não traz os dados do carimbo (folha.dxf): gere as pranchas de novo.");
var K = J.geo.papel.h, L = H.novoDoc({ unidade: "mm" }), M = f(G.avisos);
L.escala = 1;
var N = q(L, J);
var O = F.svg.replace(/<g [^>]*data-carimbo="RA"[^>]*>[\s\S]*?<\/g>/, "");
var P = y(O, L, N, K, M);
H.svgParaDxf(P.svg, L, { pt: function (R, S) { return [R, K - S]; }, s: 1 }, { camadaPor: r(N, J), alturaTexto: j, paraTexto: p });
z(L, J, K);
var Q = H.escrever(L);
return Q.replace(/(\r?\n)RA-ARIAL(\r?\n)/g, "$1RA_TQS$2").replace(/(\r?\n)arial\.ttf(\r?\n)/g, "$1romans.shx$2");
}
function B(F) {
var G = g(F);
try { G = G.normalize("NFD").replace(/[̀-ͯ]/g, ""); } catch (H) { }
return G.replace(/[^A-Za-z0-9._-]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}
function C(F, G) { return (B((F.numero || ("folha-" + (G + 1))) + "-" + (F.titulo || "")).slice(0, 90) || ("folha-" + (G + 1))) + ".dxf"; }
function D(F, G) {
G = G || {};
var H = [], I = {}, J = [], K = [];
if (!F || !F.ok || !f(F.folhas).length) return { ok: false, arquivos: {}, nomes: [], avisos: ["Sem pranchas geradas: gere as pranchas antes do DXF."], resumo: null };
F.folhas.forEach(function (L, M) {
var N = C(L, M), O = 2;
while (I[N]) { N = N.replace(/(-\d+)?\.dxf$/, "-" + (O++) + ".dxf"); }
try { I[N] = A(L, { avisos: H }); J.push(N); }
catch (P) { K.push((L.numero || ("folha " + (M + 1))) + ": " + (P && P.message ? P.message : P)); }
});
K.forEach(function (L) { H.push("DXF não gerado - " + L); });
return { ok: J.length > 0 && !K.length, arquivos: I, nomes: J, avisos: H, resumo: { folhas: F.folhas.length, dxf: J.length, bytes: J.reduce(function (L, M) { return L + I[M].length; }, 0) } };
}
var E = { dxfDaFolha: A, arquivos: D, nomeArquivo: C, paraTexto: p, PENDENCIA: l };
a.PranchasDxf = E;
if (typeof module !== "undefined" && module.exports) module.exports = E;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
