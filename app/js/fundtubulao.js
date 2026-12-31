/*RA:1f93059704aed2800b19ea032397f364:de74a2bc47f6f8890a3d3f25ef0c4ba4*/
(function (a) {
"use strict";
function b(u, v) { if (a[u]) return a[u]; if (typeof require === "function") { try { return require(v); } catch (w) { } } return null; }
function c() { return b("NativCalc", "./nativcalc.js"); }
function d(u, v) { if (u == null || u === "") return v; var w = Number(String(u).replace(",", ".")); return isFinite(w) ? w : v; }
function e(u, v) { return (Math.round(u * Math.pow(10, v)) / Math.pow(10, v)).toFixed(v).replace(".", ","); }
function f(u) { return Math.ceil(u / 5 - 1e-9) * 5; }
var g = { fusteMin: 90, profMax: 15, baseMaxCm: 180, rodapeCm: 20, sigmaSemArmaduraMPa: 5, asMinFrac: 0.004, compArmM: 3, betaGraus: 60 };
function h(u, v) { return Math.PI * u * u / 4 + u * v; }
function i(u, v, w) {
var x = [], y, z = w || 32;
for (y = 0; y < z; y++) { var A = 2 * Math.PI * (y + 0.5) / z, B = Math.cos(A), C = Math.sin(A); x.push([u / 2 * B + (B >= 0 ? v / 2 : -v / 2), u / 2 * C]); }
return x;
}
function j(u) { return Math.min(1, 0.8 + 0.2 * u / 80) * 5600 * Math.sqrt(u); }
function k(u) {
var v = u.n || 200, w = u.L / v, x = 2 * (v + 1), y = [], z = [], A, B, C, D = function (O) { return u.perfil === "crescente" ? u.kh * O / u.D : u.kh; };
for (A = 0; A < x; A++) { y.push([0, 0, 0, 0]); z.push(0); }
var E = u.EI / (w * w * w), F = [[12, 6 * w, -12, 6 * w], [6 * w, 4 * w * w, -6 * w, 2 * w * w], [-12, -6 * w, 12, -6 * w], [6 * w, 2 * w * w, -6 * w, 4 * w * w]];
for (A = 0; A < v; A++) for (B = 0; B < 4; B++) for (C = B; C < 4; C++) y[2 * A + B][C - B] += E * F[B][C];
var G = []; for (A = 0; A <= v; A++) { G.push(D(A * w) * u.D * (A === 0 || A === v ? w / 2 : w)); y[2 * A][0] += G[A]; }
z[0] = u.H; z[1] = -u.M;
if (u.engastado) { var H = x - 1; for (B = 1; B < 4; B++) if (H - B >= 0) y[H - B][B] = 0; y[H] = [1, 0, 0, 0]; z[H] = 0; }
for (A = 0; A < x; A++) for (B = 1; B < 4 && A + B < x; B++) { var I = y[A][B] / y[A][0]; if (!I) continue; for (C = B; C < 4; C++) y[A + B][C - B] -= I * y[A][C]; z[A + B] -= I * z[A]; }
var J = []; for (A = x - 1; A >= 0; A--) { var K = z[A]; for (B = 1; B < 4 && A + B < x; B++) K -= y[A][B] * J[A + B]; J[A] = K / y[A][0]; }
var L = [];
for (A = 0; A <= v; A++) L.push({ z: A * w, y: J[2 * A], p: D(A * w) * J[2 * A], M: 0, V: 0 });
for (A = 0; A < v; A++) {
var M = [J[2 * A], J[2 * A + 1], J[2 * A + 2], J[2 * A + 3]], N = [0, 1, 2, 3].map(function (O) { return E * (F[O][0] * M[0] + F[O][1] * M[1] + F[O][2] * M[2] + F[O][3] * M[3]); });
L[A].M = Math.max(L[A].M, Math.abs(N[1])); L[A + 1].M = Math.max(L[A + 1].M, Math.abs(N[3]));
L[A].V = Math.max(L[A].V, Math.abs(N[0])); L[A + 1].V = Math.max(L[A + 1].V, Math.abs(N[2]));
}
return L;
}
function l(u) {
var v, w;
if (!(u.kh > 0)) {
v = []; for (w = 0; w <= 100; w++) { var x = u.L * w / 100; v.push({ z: x, y: null, p: 0, M: u.M + u.H * x, V: u.H }); }
return { pts: v, Mbase: u.M + u.H * u.L, comSolo: false };
}
var y = k(u), z = {}, A; for (A in u) z[A] = u[A]; z.engastado = true;
var B = k(z);
v = y.map(function (C, D) { var E = B[D]; return { z: C.z, y: Math.abs(C.y) >= Math.abs(E.y) ? C.y : E.y, p: Math.abs(C.p) >= Math.abs(E.p) ? C.p : E.p, M: Math.max(C.M, E.M), V: Math.max(C.V, E.V) }; });
return { pts: v, Mbase: B[B.length - 1].M, comSolo: true };
}
function m(u, v, w, x, y, z, A, B) {
var C = v / 2, D = 21000, E = C + y, F = 3.5 / 13.5 * E, G;
var H = u <= F ? 0.010 * u / (E - u) : (u <= v ? 0.0035 : 0.002 * u / (u - 3 / 7 * v));
function I(W) { return H * (u - W) / u; }
function J(W) { return W <= 0 ? 0 : (W >= 0.002 ? 0.85 * z : 0.85 * z * (1 - Math.pow(1 - W / 0.002, 2))); }
var K = 0, L = 0, M = 400, N = v / M;
for (G = 0; G < M; G++) { var O = (G + 0.5) * N, P = 2 * Math.sqrt(Math.max(0, C * C - (C - O) * (C - O))), Q = J(I(O)) * P * N; K += Q; L += Q * (C - O); }
for (G = 0; G < w; G++) {
var R = 2 * Math.PI * G / w + (B || 0), S = C - y * Math.cos(R), T = I(S), U = Math.max(-A, Math.min(A, D * T)), V = (U - J(T)) * x;
K += V; L += V * (C - S);
}
return { N: K, M: L };
}
function n(u, v, w, x, y, z, A) {
var B = Math.PI * Math.pow(x / 10, 2) / 4;
return Math.min.apply(null, [0, Math.PI / w].map(function (C) {
var D = 1e-3, E = 100 * v, F;
if (m(E, v, w, B, y, z, A, C).N < u) return 0;
for (F = 0; F < 60; F++) { var G = (D + E) / 2; if (m(G, v, w, B, y, z, A, C).N < u) D = G; else E = G; }
return Math.max(0, m(E, v, w, B, y, z, A, C).M / 100);
}));
}
var o = 7;
function p(u, v) { return u / 2 - o - 0.63 - v / 20; }
function q(u, v, w, x, y) {
var z = Math.PI * u * u / 4, A = Math.PI * Math.pow(v / 10, 2) / 4, B = p(u, v), C = Math.max(2.5, v / 10);
var D = Math.max(6, Math.ceil(g.asMinFrac * z / A - 1e-9)), E = Math.min(Math.floor(0.04 * z / A), Math.floor(2 * Math.PI * B / (v / 10 + C)));
var F = w / 10 / 2.2, G = 50 / 1.15, H, I = null;
for (H = D; H <= E; H++) {
I = J(H);
if (I.ok) return I;
}
return I || J(D);
function J(K) {
var L = x.map(function (M) { return { N: M, MSd: y(M), MRd: n(M, u, K, v, B, F, G) }; }).sort(function (M, N) { return (M.MRd - M.MSd) - (N.MRd - N.MSd); })[0];
return { ok: L.MRd >= L.MSd - 1e-6, n: K, As: K * A, MSd: L.MSd, MRd: L.MRd, NSd: L.N };
}
}
function r(u, v) { return (Math.PI * Math.pow(u, 4) / 64 + v * Math.pow(u, 3) / 12) / (u / 2); }
function s(u) {
u = u || {};
var v = c(), w = d(u.N, 0), x = d(u.sigma, 0), y = d(u.L, 0), z = u.pilar || {}, A = d(z.ap, 0), B = d(z.bp, 0), C = d(u.fck, 25), D = d(u.B, 0), E = d(u.phi, 16);
if (!(w > 0)) return v.invalido("tubulao", "Informe a carga do pilar no topo do tubulão.");
if (!(x > 0)) return v.invalido("tubulao", "Informe a tensão admissível do solo na cota da base (do laudo).");
if (!(y > 0)) return v.invalido("tubulao", "Informe a profundidade da base.");
var F = u.pesoProprio !== false, G = 25;
var H = f(Math.max(g.fusteMin, Math.sqrt(4 * w / (Math.PI * Math.max(500, g.sigmaSemArmaduraMPa * 1000 - (F ? G * y : 0)))) * 100));
var I = d(u.fuste, 0) || H;
if (I < 30 || I > 400) return v.invalido("tubulao", "Diâmetro do fuste fora do razoável.");
var J = Math.abs(d(u.M, 0)), K = Math.abs(d(u.Hh, 0)), L = J > 0 || K > 0, M = Math.max(0, d(u.kh, 0)), N = u.khPerfil === "crescente" ? "crescente" : "constante";
var O = null, P = null, Q = 0, R = 0;
function S(Qa) {
var Ra = Qa / 100, Sa = j(C) * 1000 * Math.PI * Math.pow(Ra, 4) / 64;
var Ta = l({ L: y, D: Ra, EI: Sa, kh: M, perfil: N, H: K, M: J }), Ua = 0, Va = 0;
Ta.pts.forEach(function (Ya) { if (Ya.M > Ua) { Ua = Ya.M; Va = Ya.z; } });
var Wa = [w, 1.4 * w]; if (F) Wa.push(1.4 * (w + G * Math.PI * Ra * Ra / 4 * y));
var Xa = q(Qa, E, C, Wa, function (Ya) { return Math.max(1.4 * Ua, Ya * (1.5 + 0.03 * Qa) / 100); });
return { es: Ta, Mmax: Ua, zMmax: Va, arm: Xa };
}
if (L) {
var T = S(I);
if (!d(u.fuste, 0)) while (!T.arm.ok && I + 5 <= 300) { I += 5; T = S(I); }
O = T.es; P = T.arm; Q = T.Mmax; R = T.zMmax;
}
var U = Math.PI * I * I / 4, V = 0, W = 0, X = 0, Y = 0, Z = U, _ = 0, $ = 0, aa = 0, ba = 0, ca;
for (ca = 0; ca < 30; ca++) {
var da = ba = Math.max(ba, (w + aa) / x * 1e4);
if (da <= U) { V = I; W = 0; Z = U; Y = 0; X = 0; }
else if (D > 0) {
V = D; W = Math.max(0, (da - Math.PI * D * D / 4) / D); W = f(W);
if (W === 0) { V = Math.max(I, f(Math.sqrt(4 * da / Math.PI))); }
Z = h(V, W);
} else { V = f(Math.sqrt(4 * da / Math.PI)); W = 0; Z = h(V, 0); }
if (L) {
if (V < I) V = I;
var ea = 0;
while (ea++ < 200 && V < 600) {
var fa = (w + aa) / (h(V, W) / 1e4), ga = O.Mbase / (r(V, W) / 1e6);
if (fa + ga <= 1.3 * x && fa - ga >= -1e-9) break;
if (D > 0) W += 5; else V += 5;
if (W > 1.5 * V) break;
}
Z = h(V, W);
}
if (V > I || W > 0) { Y = Math.max(0, (Math.max(V + W, V) - I) / 2) * Math.tan(g.betaGraus * Math.PI / 180); X = f(Y + g.rodapeCm); Y = X - g.rodapeCm; }
_ = X > 0 ? (Z * g.rodapeCm + Y / 3 * (Z + U + Math.sqrt(Z * U))) / 1e6 : 0;
$ = U * Math.max(0, y * 100 - X) / 1e6;
var ha = F ? G * (_ + $) : 0;
if (Math.abs(ha - aa) < 0.5) { aa = ha; break; }
aa = ha;
}
var ia = (w + aa) / (Z / 1e4), ja = (w / (U / 1e4) + (F ? G * Math.max(0, y - X / 100) : 0)) / 1000;
var ka = L ? O.Mbase / (r(V, W) / 1e6) : 0, la = ia + ka, ma = ia - ka;
var na = v.novo("tubulao");
na.norma("ABNT NBR 6122 (critérios do projeto de revisão em consulta pública)").norma("NR-18");
na.premissa("Tubulão", "a céu aberto, escavação manual, concreto C" + C, "projetista");
na.premissa("Tensão admissível do solo", e(x, 0) + " kPa na cota da base", "laudo de sondagem");
na.premissa("Carga na base", e(w, 0) + " kN do pilar" + (F ? " + " + e(aa, 0) + " kN de peso próprio" : " (peso próprio não somado)"), F ? "a favor da segurança" : "projetista");
na.premissa("Atrito lateral", "não considerado", "OrçaPRO");
na.premissa("Base", "tronco de cone com β = 60° acima do rodapé de 20 cm", "NBR 6122 (projeto de revisão), 8.2.3.6.1");
na.ver("Tensão no solo sob a base", ia, x, "kPa", { fonte: "σ = carga / área da base" });
na.ver("Tensão média no fuste" + (L ? "" : " sem armadura"), ja, g.sigmaSemArmaduraMPa, "MPa", { norma: "NBR 6122", item: "Tabela 4", fonte: F ? "no pé do fuste, com o peso dele" : "", soAviso: L, obs: ja > g.sigmaSemArmaduraMPa ? (L ? "a armadura abaixo foi calculada pela NBR 6118" : "aumente o fuste (o fuste armado não é calculado aqui)") : "" });
na.ver("Diâmetro mínimo do fuste (escavação manual)", g.fusteMin, I, "cm", { norma: "NR-18", item: "18.7.2.17" });
na.ver("Profundidade máxima (escavação manual)", y, g.profMax, "m", { norma: "NR-18", item: "18.7.2.16" });
na.ver("Altura da base", X, g.baseMaxCm, "cm", { norma: "NBR 6122", item: "8.2.3.6.1", obs: X > g.baseMaxCm ? "aumente o fuste ou divida a carga em dois tubulões" : "" });
na.ver("Base menor que o fuste enterrado", X / 100, y, "m", { obs: "a base precisa caber na profundidade" });
if (W > 0) na.ver("Falsa elipse (A+B)/B", (W + V) / V, 2.5, "", { fonte: "Alonso", soAviso: true });
if (A > 0 && B > 0) na.ver("Pilar dentro do fuste (diagonal)", Math.sqrt(A * A + B * B), I, "cm", { soAviso: true, obs: "se não couber, use bloco de transição" });
na.pendencia("Liberar o solo da base com inspeção de profissional habilitado antes de concretar.");
na.pendencia("NR-18: encamisamento em toda a extensão" + (y > 3 ? ", sondagem ou estudo geotécnico" : "") + " e plano de resgate.");
na.pendencia("Critérios da NBR 6122 lidos no projeto de revisão (2018): conferir no texto publicado.");
na.pendencia("Recalque: conferir com o laudo.");
if (u.momento && !L) na.pendencia("Momento ou força horizontal no topo NÃO considerados: verificar o tubulão à flexão.");
var oa = null;
if (L) {
var pa = 0, qa = 0, ra = 0, sa = O.comSolo ? O.pts[0].y : null;
O.pts.forEach(function (Qa) { if (Qa.V > pa) pa = Qa.V; if (Math.abs(Qa.p) > qa) { qa = Math.abs(Qa.p); ra = Qa.z; } });
na.premissa("Cargas no topo", "M = " + e(J, 1) + " kN·m e H = " + e(K, 1) + " kN, somados no mesmo sentido", "pior caso");
na.premissa("Solo lateral", O.comSolo ? (N === "crescente" ? "kh = nh·z/D, nh = " : "kh constante = ") + e(M, 0) + " kN/m³; pé livre e pé engastado, vale o pior" : "não considerado: todo o momento chega à base", O.comSolo ? "laudo / projetista" : "a favor da segurança");
na.premissa("Armadura do fuste", "flexo-compressão da seção circular; γf 1,4, γc 2,2, γs 1,15; CA-50; cobrimento " + o + " cm; força normal com 1,0 (favorável) e 1,4: vale o pior", "NBR 6118 17.2.2 e 11.7; NBR 6122 (projeto de revisão), Tabela 4");
if (O.comSolo) na.premissa("Módulo do concreto", "Ecs = " + e(j(C), 0) + " MPa", "NBR 6118 8.2.8 — a conferir");
na.ver("Flexo-compressão do fuste", P.MSd, P.MRd, "kN·m", { norma: "NBR 6118", item: "17.2.2", fonte: "N de cálculo = " + e(P.NSd, 0) + " kN", obs: P.MSd > P.MRd ? "a armadura não cabe (4 % ou vão livre): aumente o fuste" : "" });
na.ver("Borda comprimida da base (σmax)", la, 1.3 * x, "kPa", { fonte: "σ = N/A + M/W na direção mais fraca; 1,3·σadm como na sapata com momento", ressalva: la > x * (1 + 1e-6) });
na.ver("Base sem descolar (momento na base)", ka, ia, "kPa", { fonte: "M/W ≤ N/A" });
if (O.comSolo) na.pendencia("Pressão lateral no solo de até " + e(qa, 0) + " kPa a " + e(ra, 2) + " m: conferir com o empuxo passivo do laudo (NBR 6122 pede considerar a plastificação do solo).");
else na.pendencia("Informe o coeficiente de reação horizontal do laudo (kh ou nh) para o solo lateral ajudar; sem ele o momento na base fica alto.");
na.pendencia("Cortante no fuste NÃO verificado: VSd = " + e(1.4 * pa, 0) + " kN.");
na.pendencia("Efeitos de 2ª ordem e flambagem no trecho sem apoio do solo não verificados.");
oa = { M: J, H: K, Mmax: Q, zMmax: R, Mbase: O.Mbase, Vmax: pa, pmax: qa, zp: ra, y0mm: sa == null ? null : sa * 1000, comSolo: O.comSolo, kh: M, perfil: N, MSd: P.MSd, MRd: P.MRd, NSd: P.NSd, sMax: la, sMin: ma,
curva: O.pts.filter(function (Qa, Ra) { return Ra % (O.pts.length > 150 ? 4 : 2) === 0; }).map(function (Qa) { return { z: Qa.z, M: Qa.M, p: Qa.p }; }) };
}
if (C < 25) na.aviso("A Tabela 4 da NBR 6122 (projeto de revisão) pede C25 para CAA I e II.");
var ta = Math.PI * Math.pow(E / 10, 2) / 4, ua = L ? P.n : Math.max(6, Math.ceil(g.asMinFrac * U / ta - 1e-9)), va = L ? P.As : g.asMinFrac * U;
var wa = L ? Math.round(y * 100 - o) : Math.min(g.compArmM, y) * 100;
var xa = L ? Math.max(5, Math.floor(Math.min(20, 1.2 * E) / 5 + 1e-9) * 5) : 20, ya = L ? Math.max(6.3, E / 4 > 6.3 ? 8 : 6.3) : 6.3;
var za = b("NativArmadura", "./nativarmadura.js"), Aa = p(I, E), Ba = [], Ca = [], Da, Ea;
for (Da = 0; Da < ua; Da++) { var Fa = 2 * Math.PI * Da / ua, Ga = Aa * Math.cos(Fa), Ha = Aa * Math.sin(Fa); Ba.push([[Ga, 40, Ha], [Ga, -wa, Ha]]); }
var Ia = []; for (Ea = 0; Ea <= 32; Ea++) { var Ja = 2 * Math.PI * Ea / 32, Ka = Aa + E / 20 + ya / 20; Ia.push([Ka * Math.cos(Ja), 0, Ka * Math.sin(Ja)]); }
var La = Math.floor(wa / xa) + 1;
for (Da = 0; Da < La; Da++) { var Ma = -Math.min(wa - 3, 5 + Da * xa); Ca.push(Ia.map(function (Qa) { return [Qa[0], Ma, Qa[2]]; })); }
var Na = Math.round(2 * Math.PI * (Aa + E / 20 + ya / 20) + 30);
var Oa = [za.posicao({ id: "N1", elemento: "tubulão", nome: L ? "Longitudinal do fuste (flexo-compressão)" : "Arranque (0,4 % do fuste)", phi: E, pontos: Ba[0], copias: Ba.map(function (Qa) { return [Qa[0][0] - Ba[0][0][0], 0, Qa[0][2] - Ba[0][0][2]]; }), comprimentoCm: Math.round(wa + 40) }),
za.posicao({ id: "N2", elemento: "tubulão", nome: "Estribo circular c/" + xa, phi: ya, pontos: Ca[0], copias: Ca.map(function (Qa) { return [0, Qa[0][1] - Ca[0][0][1], 0]; }), comprimentoCm: Na })];
if (wa + 40 > 1200) na.pendencia("Barras longitudinais passam de 12 m: prever emenda por traspasse.");
var Pa = b("ConcDetalhe", "./concdetalhe.js").tabelaAco(Oa);
return na.fechar({ assinatura: v.assinatura(u), N: w, W: aa, sigma: x, sBase: ia, sFuste: ja, dims: { fuste: I, fusteMin: H, D: V, x: W, H: X, Hc: Y, L: y, Ab: Z / 1e4, Af: U / 1e4, rodape: g.rodapeCm }, arranque: { n: ua, phi: E, As: va, comp: wa, passo: xa, armado: L }, momento: oa,
detalhe: { posicoes: Oa, tabela: Pa }, quantitativos: { concretoM3: _ + $, baseM3: _, fusteM3: $, escavacaoM3: _ + $, acoKg: Pa.totalKg } });
}
var t = { calcular: s, contorno: i, areaBase: h, lateral: k, secaoX: m, momentoResistente: n, ecs: j, LIM: g };
a.FundTubulao = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
