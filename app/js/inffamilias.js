/*RA:ad69a81aed0ad93662f102ceaf6c4c2b:f066aac58663951dfc38e072b6c75ba3*/
(function (a) {
"use strict";
function b(V) { return typeof V === "number" && isFinite(V); }
function c(V, W) { if (V == null || V === "") return W; var X = Number(String(V).replace(",", ".")); return isFinite(X) ? X : W; }
function d(V) { return Array.isArray(V) ? V : []; }
function e(V) { return V == null ? V : JSON.parse(JSON.stringify(V)); }
var f = "valor inicial de catálogo comum — confirmar com o padrão da prefeitura";
var g = {
asfalto: { slug: "asfalto_cbuq", cor: [0.24, 0.24, 0.25], tom: [0.62, 0.62, 0.64], rug: 0.94, metal: 0, nota: "CBUQ novo: cinza muito escuro com agregado graúdo (ambientCG Asphalt015, CC0, 1,6 m por peça); luminosidade e trilhas de roda por vértice" },
concreto_guia: { slug: "concreto_liso_claro", cor: [0.66, 0.66, 0.64], tom: [0.90, 0.90, 0.88], rug: 0.88, metal: 0, nota: "concreto do meio-fio, claro; borda boleada e junta mais escura por vértice" },
concreto_rampa: { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], tom: [0.88, 0.87, 0.85], rug: 0.88, metal: 0, nota: "concreto da rampa de acessibilidade: o mesmo do passeio, um pouco mais escuro e liso (a inclinação e as abas se leem na vista)" },
concreto_calcada: { slug: "concreto_natural_greige", cor: [0.62, 0.60, 0.56], tom: [0.97, 0.96, 0.94], rug: 0.92, metal: 0, nota: "concreto vassourado do passeio" },
sarjeta_boca: { slug: "concreto_liso_claro", cor: [0.46, 0.46, 0.44], tom: [0.62, 0.62, 0.60], rug: 0.92, metal: 0, nota: "depressão da sarjeta na frente da boca de lobo: concreto molhado e sujo, um pouco mais escuro que a sarjeta" },
sarjeta: { slug: "concreto_liso_claro", cor: [0.52, 0.52, 0.50], tom: [0.74, 0.74, 0.72], rug: 0.9, metal: 0, nota: "concreto da sarjeta, mais escuro que o meio-fio (pó, óleo e pneu)" },
tatil_amarelo: { slug: "concreto_liso_claro", soRelevo: true, cor: [0.76, 0.47, 0.02], rug: 0.62, metal: 0, nota: "piso tátil amarelo de alto contraste (NBR 16537: contraste visual com o piso adjacente)" },
ferro_fundido: { slug: "metal_preto_fosco", soRelevo: true, cor: [0.11, 0.10, 0.095], rug: 0.5, metal: 0.85, nota: "ferro fundido dúctil, relevo geométrico antiderrapante, brilho metálico baixo" },
junta: { slug: null, cor: [0.36, 0.35, 0.33], rug: 0.95, metal: 0, nota: "junta de dilatação / selante" },
vazio: { slug: null, cor: [0.09, 0.09, 0.09], rug: 1, metal: 0, nota: "interior escuro da boca de lobo" },
intertravado: { slug: "piso_tijolo_macico", cor: [0.62, 0.34, 0.26], rug: 0.88, metal: 0, nota: "peça de concreto pigmentada" },
areia: { slug: "areia", cor: [0.76, 0.68, 0.52], rug: 1, metal: 0, nota: "areia de assentamento nas juntas" },
grama: { slug: "grama", cor: [0.30, 0.42, 0.18], tom: [0.80, 0.79, 0.60], rug: 1, metal: 0, nota: "grama de loteamento novo: verde seco, sem jardim" },
terra: { slug: "terra", cor: [0.45, 0.33, 0.22], tom: [0.96, 0.9, 0.84], rug: 1, metal: 0, nota: "terra vermelha da borda do passeio" },
faixa_branca: { slug: "asfalto_cbuq", soRelevo: true, cor: [0.86, 0.86, 0.84], rug: 0.72, metal: 0, nota: "tinta / termoplástico branco, desgastada, com o grão do asfalto por baixo" },
faixa_amarela: { slug: "asfalto_cbuq", soRelevo: true, cor: [0.88, 0.64, 0.05], rug: 0.72, metal: 0, nota: "tinta / termoplástico amarelo de sinalização central" }
};
var h = { pista: "asfalto", ciclo: "asfalto", sarjeta: "concreto_liso_claro", meio_fio: "concreto_liso_claro", calcada: "concreto_natural_greige", canteiro: "grama", parede: "concreto_liso_claro" };
var i = { pista: "asfalto", ciclo: "asfalto", sarjeta: "sarjeta", meio_fio: "concreto_guia", calcada: "concreto_calcada", canteiro: "grama", parede: "concreto_guia" };
function j(V, W, X) {
if (V === "talude") return X === "corte" || W === "terra" ? "terra" : "grama";
if (!i[V]) return null;
if (W && h[V] !== W && W !== "asfalto" && W !== "concreto_natural_greige") return null;
return i[V];
}
function k(V) { return g[V] || g.concreto_guia; }
function l(V, W, X) { var Y = k(W), Z = { cls: V, materialKey: W, material: Y.slug, pbr: { cor: Y.cor, rug: Y.rug, metal: Y.metal, tom: Y.tom || null, soRelevo: !!Y.soRelevo }, pos: [], nor: [], uv: [], col: [], idx: [] }; if (X) for (var _ in X) Z[_] = X[_]; return Z; }
function m(V, W) { return [V[0] - W[0], V[1] - W[1], V[2] - W[2]]; }
function n(V, W) { return [V[1] * W[2] - V[2] * W[1], V[2] * W[0] - V[0] * W[2], V[0] * W[1] - V[1] * W[0]]; }
function o(V) { var W = Math.sqrt(V[0] * V[0] + V[1] * V[1] + V[2] * V[2]) || 1; return [V[0] / W, V[1] / W, V[2] / W]; }
function p(V, W, X, Y) {
var Z = V.pos.length / 3, _ = o(n(m(W[1], W[0]), m(W[2], W[0]))), $, aa = Math.abs(_[0]), ba = Math.abs(_[1]), ca = Math.abs(_[2]);
for ($ = 0; $ < W.length; $++) {
V.pos.push(W[$][0], W[$][1], W[$][2]); V.nor.push(_[0], _[1], _[2]); var da = X ? X[$] : 1; V.col.push(da, da, da);
var ea = Y ? Y[$] : (ba >= aa && ba >= ca ? [W[$][0], W[$][2]] : (aa >= ca ? [W[$][2], W[$][1]] : [W[$][0], W[$][1]]));
V.uv.push(ea[0], ea[1]);
}
for ($ = 1; $ + 1 < W.length; $++) V.idx.push(Z, Z + $, Z + $ + 1);
}
function q(V, W, X, Y, Z, _, $) { p(V, [W, X, Y, Z], _, $); }
function r(V) {
var W = 0, X, Y = V.pos;
for (X = 0; X < V.idx.length; X += 3) { var Z = V.idx[X] * 3, _ = V.idx[X + 1] * 3, $ = V.idx[X + 2] * 3; W += (Y[Z] * (Y[_ + 1] * Y[$ + 2] - Y[_ + 2] * Y[$ + 1]) - Y[Z + 1] * (Y[_] * Y[$ + 2] - Y[_ + 2] * Y[$]) + Y[Z + 2] * (Y[_] * Y[$ + 1] - Y[_ + 1] * Y[$])) / 6; }
return W;
}
function s(V) {
var W = 0, X, Y = V.pos;
for (X = 0; X < V.idx.length; X += 3) { var Z = V.idx[X] * 3, _ = V.idx[X + 1] * 3, $ = V.idx[X + 2] * 3, aa = [Y[_] - Y[Z], Y[_ + 1] - Y[Z + 1], Y[_ + 2] - Y[Z + 2]], ba = [Y[$] - Y[Z], Y[$ + 1] - Y[Z + 1], Y[$ + 2] - Y[Z + 2]], ca = n(aa, ba); W += Math.sqrt(ca[0] * ca[0] + ca[1] * ca[1] + ca[2] * ca[2]) / 2; }
return W;
}
function t(V) { var W = 0, X = V.length; for (var Y = 0; Y < X; Y++) { var Z = V[Y], _ = V[(Y + 1) % X]; W += Z[0] * _[1] - _[0] * Z[1]; } return W / 2; }
var u = {
guia_comum: { altura: 0.15, topo: 0.12, base: 0.12, raio: 0.02, embutido: 0.10, fonte: "altura 0,15 m: IPR-736 d. 5.1, PDF p. 67; topo/base/raio: " + f },
"MFC-01": { altura: 0.15, topo: 0.06, base: 0.15, raio: 0.05, embutido: 0.10, fonte: "DNIT IPR-736 (2018), d. 1.10, PDF p. 36" },
"MFC-03": { altura: 0.13, topo: 0.07, base: 0.12, raio: 0.03, embutido: 0.10, fonte: "DNIT IPR-736 (2018), d. 1.10, PDF p. 36" }
};
function v(V) {
V = V || {}; var W = u[V.modelo] || u.guia_comum, X = {};
X.modelo = u[V.modelo] ? V.modelo : (V.modelo ? "personalizado" : "guia_comum");
X.altura = Math.max(0.02, c(V.altura, W.altura)); X.topo = Math.max(0.02, c(V.topo, W.topo)); X.base = Math.max(X.topo, c(V.base, W.base)); X.embutido = Math.max(0, c(V.embutido, W.embutido));
X.raio = Math.max(0, Math.min(c(V.raio, W.raio), X.altura * 0.45, X.topo * 0.9)); X.segmento = Math.max(0.2, c(V.segmento, 1.0)); X.junta = Math.max(0, c(V.junta, 0.012));
X.fonte = W.fonte; return X;
}
function w(V, W) {
V = v(V); W = W == null ? 1 : W;
var X = Math.max(0.006, V.altura * W), Y = V.topo, Z = V.base, _ = Math.min(V.raio, X * 0.45), $ = Math.max(0.03, Math.min(V.embutido, 0.12)), aa = Z - Y, ba = [];
ba.push([0, -$, 0.9]);
ba.push([Z, -$, 0.9]);
ba.push([Z, X, 1.12]);
if (_ > 1e-6 && X > 0.004) {
var ca = Math.atan2(aa, X), da = Math.cos(ca), ea = Math.sin(ca), fa = [aa + _, X], ga = [aa - ea * _, X - da * _], ha = [aa, X];
ba.push([fa[0] > Z ? Z : fa[0], X, 1.15]);
for (var ia = 1; ia <= 3; ia++) { var ja = ia / 4, ka = (1 - ja) * (1 - ja), la = 2 * ja * (1 - ja), ma = ja * ja; ba.push([ka * fa[0] + la * ha[0] + ma * ga[0], ka * fa[1] + la * ha[1] + ma * ga[1], 1.18]); }
ba.push([ga[0], ga[1], 1.05]);
} else ba.push([aa, X, 1.12]);
ba.push([0, 0, 0.92]);
var na = []; ba.forEach(function (oa) { var pa = na[na.length - 1]; if (!pa || Math.abs(pa[0] - oa[0]) > 1e-9 || Math.abs(pa[1] - oa[1]) > 1e-9) na.push(oa); });
return { pontos: na, area: Math.abs(t(na)), p: V };
}
function x(V, W, X) {
var Y = 1;
d(W).forEach(function (Z) {
var _ = Z.s0, $ = Z.s1, aa = Math.max(1e-6, c(Z.rampa, 0.5)), ba = Math.max(0, c(Z.altura, 0)) / X, ca;
if (V >= _ && V <= $) ca = ba; else if (V < _ && V > _ - aa) ca = ba + (1 - ba) * (_ - V) / aa; else if (V > $ && V < $ + aa) ca = ba + (1 - ba) * (V - $) / aa; else return;
if (ca < Y) Y = ca;
});
return Math.max(0, Math.min(1, Y));
}
function y(V) { var W = [0], X; for (X = 1; X < V.length; X++) { var Y = V[X][0] - V[X - 1][0], Z = V[X][2] - V[X - 1][2], _ = V[X][1] - V[X - 1][1]; W.push(W[X - 1] + Math.sqrt(Y * Y + Z * Z)); } return W; }
function z(V, W, X) {
var Y = 1; while (Y < V.length - 1 && W[Y] < X) Y++;
var Z = (X - W[Y - 1]) / ((W[Y] - W[Y - 1]) || 1); Z = Math.max(0, Math.min(1, Z));
return { p: [V[Y - 1][0] + (V[Y][0] - V[Y - 1][0]) * Z, V[Y - 1][1] + (V[Y][1] - V[Y - 1][1]) * Z, V[Y - 1][2] + (V[Y][2] - V[Y - 1][2]) * Z], d: o([V[Y][0] - V[Y - 1][0], 0, V[Y][2] - V[Y - 1][2]]), i: Y };
}
function A(V, W) {
W = W || {}; var X = v(W), Y = W.lado < 0 ? -1 : 1, Z = d(V), _ = y(Z), $ = _[_.length - 1];
var aa = l("meio_fio", "concreto_guia"), ba = 0, ca = 0, da = w(X).area, ea = da;
if (Z.length < 2 || $ < 1e-6) return { grupos: [aa], medidas: { comprimento: 0, nSegmentos: 0, nJuntas: 0, volumeConcreto: 0 }, params: X, pendencias: [] };
var fa = Math.max(1, Math.ceil($ / X.segmento - 1e-9)), ga = $ / fa, ha = 0.5;
for (var ia = 0; ia < fa; ia++) {
var ja = ia * ga + (ia > 0 ? X.junta / 2 : 0), ka = (ia + 1) * ga - (ia < fa - 1 ? X.junta / 2 : 0);
var la = [ja]; for (var ma = 1; ma < Z.length - 1; ma++) if (_[ma] > ja + 1e-6 && _[ma] < ka - 1e-6) la.push(_[ma]);
var na = Math.max(0, Math.floor((ka - ja) / ha)); for (var oa = 1; oa < na; oa++) la.push(ja + oa * (ka - ja) / na);
la.push(ka); la.sort(function (Ka, La) { return Ka - La; });
var pa = []; la.forEach(function (Ka) { if (!pa.length || Ka - pa[pa.length - 1] > 1e-6) pa.push(Ka); }); la = pa;
var qa = la.map(function (Ka) { var La = x(Ka, X.rebaixos || W.rebaixos, X.altura), Ma = w(X, La); return { s: Ka, pr: Ma, fr: La, loc: z(Z, _, Ka) }; });
var ra = qa[0].pr.pontos.length, sa = qa.every(function (Ka) { return Ka.pr.pontos.length === ra; });
var ta = qa.map(function (Ka) {
var La = Ka.loc.d, Ma = [-La[2] * Y, 0, La[0] * Y];
return Ka.pr.pontos.map(function (Na) { return { p: [Ka.loc.p[0] + Ma[0] * Na[0], Ka.loc.p[1] + Na[1], Ka.loc.p[2] + Ma[2] * Na[0]], c: Na[2] }; });
});
var ua = aa.idx.length, va = aa.pos.length / 3;
for (var wa = 0; wa + 1 < qa.length; wa++) for (var xa = 0; xa < ra; xa++) {
var ya = (xa + 1) % ra, za = ta[wa][xa], Aa = ta[wa][ya], Ba = ta[wa + 1][ya], Ca = ta[wa + 1][xa];
q(aa, za.p, Ca.p, Ba.p, Aa.p, [za.c, Ca.c, Ba.c, Aa.c]);
}
var Da = ta[0].map(function (Ka) { return Ka.p; }), Ea = ta[ta.length - 1].map(function (Ka) { return Ka.p; });
p(aa, Da, Da.map(function () { return 0.34; })); p(aa, Ea.slice().reverse(), Ea.map(function () { return 0.34; }));
var Fa = { pos: aa.pos.slice(va * 3), idx: aa.idx.slice(ua).map(function (Ka) { return Ka - va; }) }, Ga = r(Fa);
if (Ga < 0) { for (var Ha = ua; Ha < aa.idx.length; Ha += 3) { var Ia = aa.idx[Ha + 1]; aa.idx[Ha + 1] = aa.idx[Ha + 2]; aa.idx[Ha + 2] = Ia; } for (var Ja = va * 3; Ja < aa.nor.length; Ja++) aa.nor[Ja] = -aa.nor[Ja]; Ga = -Ga; }
ca += Ga; ba++;
}
return { grupos: [aa], medidas: { comprimento: $, nSegmentos: ba, nJuntas: ba - 1, volumeConcreto: ca, areaSecao: da, junta: X.junta, segmento: ga }, params: X,
pendencias: [(X.modelo === "guia_comum" || X.modelo === "personalizado") ? "Meio-fio: topo, base, raio e segmento de 1,00 m com " + f + "." : "Meio-fio " + X.modelo + ": altura exposta lida do desenho do IPR-736 (a confirmar); segmento pré-moldado de 1,00 m com " + f + "."] };
}
var B = { alerta: { base: 0.025, topo: 0.015, centros: 0.050, altura: 0.004, nLados: 8, fonte: "NBR 16537:2024, 5.2, Tabela 1, p. 5 (PDF p. 13): base 25 mm, centros 50 mm, altura 4 mm (recomendados)" },
direcional: { base: 0.030, topo: 0.025, centros: 0.083, altura: 0.004, fonte: "NBR 16537:2024, 5.4, Tabela 3, p. 8 (PDF p. 16): base 30 mm, topo 25 mm, centros 83 mm, altura 4 mm (recomendados)" },
placa: 0.25, faixaAlerta: 0.50, afastamento: 0.50 };
function C(V, W, X, Y, Z, _, $, aa, ba) {
var ca, da = [], ea = [];
for (ca = 0; ca < aa; ca++) { var fa = ba + ca * 2 * Math.PI / aa; da.push([W + Z * Math.cos(fa), X, Y + Z * Math.sin(fa)]); ea.push([W + _ * Math.cos(fa), X + $, Y + _ * Math.sin(fa)]); }
for (ca = 0; ca < aa; ca++) { var ga = (ca + 1) % aa; q(V, da[ca], da[ga], ea[ga], ea[ca], [1, 1, 1, 1.12]); }
p(V, ea.slice().reverse(), ea.map(function () { return 1.12; }));
}
function D(V) {
V = V || {}; var W = V.tipo === "direcional" ? "direcional" : "alerta", X = B[W], Y = c(V.placa, B.placa);
var Z = o([c(V.tang && V.tang[0], 1), 0, c(V.tang && V.tang[1], 0)]), _ = o([c(V.fora && V.fora[0], 0), 0, c(V.fora && V.fora[1], 1)]);
var $ = Math.max(Y, c(V.largura, 1.5)), aa = Math.max(Y, c(V.profundidade, B.faixaAlerta)), ba = Math.max(1, Math.round($ / Y)), ca = Math.max(1, Math.round(aa / Y)), da = ba * Y, ea = ca * Y;
var fa = c(V.centro && V.centro[0], 0), ga = c(V.centro && V.centro[1], 0), ha = c(V.y, 0);
var ia = l("piso_tatil", "tatil_amarelo", { pecaTatil: W }), ja = l("piso_tatil_relevo", "tatil_amarelo", { pecaTatil: W });
function ka(Ta, Ua, Va) { return [fa + Z[0] * Ta + _[0] * Ua, ha + Va, ga + Z[2] * Ta + _[2] * Ua]; }
var la, ma, na = 0, oa = 0.001, pa = 0.002;
for (la = 0; la < ba; la++) for (ma = 0; ma < ca; ma++) {
var qa = -da / 2 + la * Y + pa / 2, ra = qa + Y - pa, sa = ma * Y + pa / 2, ta = sa + Y - pa;
q(ia, ka(qa, sa, oa), ka(ra, sa, oa), ka(ra, ta, oa), ka(qa, ta, oa), [1, 1, 1, 1]);
if (W === "alerta") {
var ua = Math.round(Y / X.centros);
for (var va = 0; va < ua; va++) for (var wa = 0; wa < ua; wa++) { var xa = qa - pa / 2 + (va + 0.5) * X.centros, ya = sa - pa / 2 + (wa + 0.5) * X.centros, za = ka(xa, ya, oa); C(ja, za[0], za[1], za[2], X.base / 2, X.topo / 2, X.altura, X.nLados, 0.3926990817); na++; }
} else {
var Aa = Math.max(1, Math.round(Y / X.centros)), Ba = X.base, Ca = X.topo;
for (var Da = 0; Da < Aa; Da++) {
var Ea = qa - pa / 2 + (Da + 0.5) * Y / Aa, Fa = Ea - Ba / 2, Ga = Ea + Ba / 2, Ha = Ea - Ca / 2, Ia = Ea + Ca / 2, Ja = sa + 0.01, Ka = ta - 0.01;
var La = ka(Fa, Ja, oa), Ma = ka(Ga, Ja, oa), Na = ka(Ga, Ka, oa), Oa = ka(Fa, Ka, oa), Pa = ka(Ha, Ja, oa + X.altura), Qa = ka(Ia, Ja, oa + X.altura), Ra = ka(Ia, Ka, oa + X.altura), Sa = ka(Ha, Ka, oa + X.altura);
q(ja, Pa, Qa, Ra, Sa); q(ja, La, Pa, Sa, Oa); q(ja, Ma, Na, Ra, Qa); q(ja, La, Ma, Qa, Pa); q(ja, Oa, Sa, Ra, Na); na++;
}
}
}
return { grupos: [ia, ja], medidas: { tipo: W, largura: da, profundidade: ea, area: da * ea, nPlacas: ba * ca, nRelevos: na, alturaRelevo: X.altura }, fonte: X.fonte,
pendencias: ["Placa do piso tátil de " + Y.toFixed(2).replace(".", ",") + " × " + Y.toFixed(2).replace(".", ",") + " m: " + f + "."] };
}
function E(V) {
V = V || {};
var W = Math.max(0.01, c(V.altura, 0.15)), X = Math.max(0.5, c(V.largura, 1.50)), Y = c(V.inclinacao, 1 / 12), Z = c(V.comprimento, null);
var _ = [], $ = [];
if (Z == null || !(Z > 0)) Z = W / Y; else Y = W / Z;
var aa = o([c(V.tang && V.tang[0], 1), 0, c(V.tang && V.tang[1], 0)]), ba = o([c(V.fora && V.fora[0], 0), 0, c(V.fora && V.fora[1], 1)]);
var ca = Math.max(0.1, c(V.aba, Z)), da = c(V.ponto && V.ponto[0], 0), ea = c(V.ponto && V.ponto[1], 0), fa = c(V.yRua, 0);
if (Y > 1 / 12 + 1e-9) _.push("Rampa com inclinação " + (Y * 100).toFixed(2).replace(".", ",") + " %, acima de 8,33 % (NBR 9050:2020 6.12.7.3, p. 78).");
else if (Y > 0.05 + 1e-9) _.push("Rampa com inclinação " + (Y * 100).toFixed(2).replace(".", ",") + " %: a norma pede preferencialmente menos de 5 % (admite até 8,33 %).");
if (X < 1.20 - 1e-9) _.push("Largura da rampa " + X.toFixed(2).replace(".", ",") + " m, abaixo do mínimo de 1,20 m (NBR 9050:2020 6.12.7.3, p. 78" + (X >= 0.90 ? "; 0,90 m só em caso excepcional justificado" : "") + ").");
else if (X < 1.50 - 1e-9) _.push("Largura da rampa " + X.toFixed(2).replace(".", ",") + " m: recomenda-se 1,50 m ou mais (admite o mínimo de 1,20 m).");
function ga(ra, sa, ta) { return [da + aa[0] * ra + ba[0] * sa, ta, ea + aa[2] * ra + ba[2] * sa]; }
var ha = l("rampa", "concreto_rampa"), ia = X / 2;
function ja(ra, sa, ta, ua) { var va = n(m(ta, sa), m(ua, sa)); if (va[1] < 0) p(ra, [sa, ua, ta], [0.98, 1.02, 1.02]); else p(ra, [sa, ta, ua], [0.98, 1.02, 1.02]); }
ja(ha, ga(-ia, 0, fa), ga(ia, 0, fa), ga(ia, Z, fa + W)); ja(ha, ga(-ia, 0, fa), ga(ia, Z, fa + W), ga(-ia, Z, fa + W));
ja(ha, ga(-ia, 0, fa), ga(-ia, Z, fa + W), ga(-ia - ca, 0, fa + W));
ja(ha, ga(ia, 0, fa), ga(ia + ca, 0, fa + W), ga(ia, Z, fa + W));
var ka = [ha], la = [];
var ma = [ [[-ia, 0], [ia, 0], [ia, Z], [-ia, Z]], [[-ia, 0], [-ia, Z], [-ia - ca, 0]], [[ia, 0], [ia + ca, 0], [ia, Z]] ].map(function (ra) { return ra.map(function (sa) { var ta = ga(sa[0], sa[1], 0); return [ta[0], ta[2]]; }); });
if (V.alerta !== false) {
var na = c(V.afastamento, B.afastamento); if (na < 0.40 - 1e-9 || na > 0.60 + 1e-9) _.push("Faixa de alerta afastada " + na.toFixed(2).replace(".", ",") + " m do rebaixamento: a norma indica 0,40 a 0,60 m (NBR 16537:2024, 6.6).");
var oa = D({ tipo: "alerta", centro: [da + ba[0] * (Z + na), ea + ba[2] * (Z + na)], y: fa + W, tang: [aa[0], aa[2]], fora: [ba[0], ba[2]], largura: X, profundidade: B.faixaAlerta });
oa.grupos.forEach(function (ra) { ka.push(ra); }); la.push(oa.medidas);
la[la.length - 1].afastamento = na;
}
var pa = null;
if (V.direcional) {
var qa = D({ tipo: "direcional", centro: [da + ba[0] * (Z + c(V.afastamento, B.afastamento) + B.faixaAlerta), ea + ba[2] * (Z + c(V.afastamento, B.afastamento) + B.faixaAlerta)], y: fa + W, tang: [aa[0], aa[2]], fora: [ba[0], ba[2]], largura: B.placa, profundidade: c(V.comprimentoDirecional, 1.0) });
qa.grupos.forEach(function (ra) { ka.push(ra); }); pa = qa.medidas;
}
return { grupos: ka, buraco: ma, medidas: { comprimento: Z, largura: X, inclinacao: Y, inclinacaoAba: W / Z, abaAoLongoDoMeioFio: ca, altura: W, area: X * Z + ca * Z, alerta: la[0] || null, direcional: pa },
rebaixo: { centro: [da, ea], largura: X, aba: ca, altura: 0 }, avisos: _, fonte: "NBR 9050:2020 6.12.7.3, p. 78-79 (PDF p. 92-93); NBR 16537:2024 6.6, p. 17 (PDF p. 25)",
pendencias: $.concat(["Comprimento da aba ao longo do meio-fio (= comprimento da rampa): valor inicial — confirmar com o padrão da prefeitura."]) };
}
var F = { abertura: 1.00, aduela: 0.65, guia: 0.15, depressao: 0.10, depressaoCompr: 0.60, caixaL: 1.00, caixaP: 0.78, parede: 0.20, lajeTopo: 0.20, folgaTampa: 0.015, hMax: 1.50, fonte: "DNIT IPR-736 (2018), d. 5.1 (PDF p. 67) e d. 5.8 (PDF p. 74)" };
function G(V) {
V = V || {}; var W = V.tipo === "BLG" ? "BLG" : "BLS", X = Math.min(F.hMax, Math.max(0.5, c(V.h, 1.00)));
var Y = o([c(V.tang && V.tang[0], 1), 0, c(V.tang && V.tang[1], 0)]), Z = o([c(V.fora && V.fora[0], 0), 0, c(V.fora && V.fora[1], 1)]);
var _ = c(V.ponto && V.ponto[0], 0), $ = c(V.ponto && V.ponto[1], 0), aa = c(V.yRua, 0), ba = F.guia, ca = F.abertura, da = F.aduela * 2 + ca;
function ea(Da, Ea, Fa) { return [_ + Y[0] * Da + Z[0] * Ea, Fa, $ + Y[2] * Da + Z[2] * Ea]; }
var fa = l("boca_lobo_depressao", "sarjeta_boca"), ga = l("boca_lobo_vazio", "vazio"), ha = l("boca_lobo_guia", "concreto_guia"), ia = l("boca_lobo_tampa", "concreto_calcada"), ja = l("boca_lobo_grelha", "ferro_fundido");
var ka = F.depressao, la = F.depressaoCompr, ma = aa + ba;
var na = -0.50, oa = -ca / 2 - la, pa = ca / 2 + la;
q(fa, ea(-ca / 2, na, aa - ka), ea(ca / 2, na, aa - ka), ea(ca / 2, 0, aa - ka), ea(-ca / 2, 0, aa - ka), [0.8, 0.8, 0.8, 0.8]);
q(fa, ea(oa, na, aa), ea(-ca / 2, na, aa - ka), ea(-ca / 2, 0, aa - ka), ea(oa, 0, aa), [1, 0.8, 0.8, 1]);
q(fa, ea(ca / 2, na, aa - ka), ea(pa, na, aa), ea(pa, 0, aa), ea(ca / 2, 0, aa - ka), [0.8, 1, 1, 0.8]);
var qa = { tipo: W, profundidade: X, abertura: ca, extensaoAoLongoDoMeioFio: da, depressao: ka, caixa: { largura: F.caixaL + 2 * F.parede, profundidade: F.caixaP + 2 * F.parede }, area: da * (F.caixaP + 2 * F.parede) };
if (W === "BLS") {
var ra = ka + 0.07;
q(ga, ea(-ca / 2, 0.01, aa - ka), ea(ca / 2, 0.01, aa - ka), ea(ca / 2, 0.01, aa + ra - ka), ea(-ca / 2, 0.01, aa + ra - ka));
q(ha, ea(-ca / 2, 0, aa + ra - ka), ea(ca / 2, 0, aa + ra - ka), ea(ca / 2, 0, ma), ea(-ca / 2, 0, ma), [1.1, 1.1, 1.14, 1.14]);
q(ha, ea(-ca / 2, 0, ma), ea(ca / 2, 0, ma), ea(ca / 2, 0.12, ma), ea(-ca / 2, 0.12, ma), [1.12, 1.12, 1.1, 1.1]);
} else {
var sa = Math.round(ca / 0.06), ta = aa - ka + 0.002;
q(ga, ea(-ca / 2, -0.50, ta - 0.001), ea(ca / 2, -0.50, ta - 0.001), ea(ca / 2, 0, ta - 0.001), ea(-ca / 2, 0, ta - 0.001));
for (var ua = 0; ua < sa; ua++) { var va = -ca / 2 + (ua + 0.5) * ca / sa; q(ja, ea(va - 0.01, -0.50, ta + 0.012), ea(va + 0.01, -0.50, ta + 0.012), ea(va + 0.01, -0.01, ta + 0.012), ea(va - 0.01, -0.01, ta + 0.012)); q(ja, ea(va - 0.01, -0.50, ta), ea(va - 0.01, -0.01, ta), ea(va - 0.01, -0.01, ta + 0.012), ea(va - 0.01, -0.50, ta + 0.012)); q(ja, ea(va + 0.01, -0.50, ta), ea(va + 0.01, -0.50, ta + 0.012), ea(va + 0.01, -0.01, ta + 0.012), ea(va + 0.01, -0.01, ta)); }
q(ja, ea(-ca / 2, -0.51, ta + 0.012), ea(ca / 2, -0.51, ta + 0.012), ea(ca / 2, -0.50, ta + 0.012), ea(-ca / 2, -0.50, ta + 0.012));
qa.grelha = { barras: sa, largura: ca, profundidade: 0.50 };
}
var wa = 0.12 + F.caixaP / 2 + 0.01, xa = ca - 2 * F.folgaTampa, ya = F.caixaP - 2 * F.folgaTampa;
q(ia, ea(-xa / 2, wa - ya / 2, ma + 0.001), ea(xa / 2, wa - ya / 2, ma + 0.001), ea(xa / 2, wa + ya / 2, ma + 0.001), ea(-xa / 2, wa + ya / 2, ma + 0.001), [1, 1, 1, 1]);
var za = l("boca_lobo_junta", "junta"), Aa = F.folgaTampa;
[[-ca / 2, -ca / 2 + Aa, wa - ya / 2 - Aa, wa + ya / 2 + Aa], [ca / 2 - Aa, ca / 2, wa - ya / 2 - Aa, wa + ya / 2 + Aa]].forEach(function (Da) { q(za, ea(Da[0], Da[2], ma + 0.0015), ea(Da[1], Da[2], ma + 0.0015), ea(Da[1], Da[3], ma + 0.0015), ea(Da[0], Da[3], ma + 0.0015)); });
q(za, ea(-ca / 2, wa - ya / 2 - Aa, ma + 0.0015), ea(ca / 2, wa - ya / 2 - Aa, ma + 0.0015), ea(ca / 2, wa - ya / 2, ma + 0.0015), ea(-ca / 2, wa - ya / 2, ma + 0.0015));
q(za, ea(-ca / 2, wa + ya / 2, ma + 0.0015), ea(ca / 2, wa + ya / 2, ma + 0.0015), ea(ca / 2, wa + ya / 2 + Aa, ma + 0.0015), ea(-ca / 2, wa + ya / 2 + Aa, ma + 0.0015));
var Ba = l("boca_lobo_pega", "ferro_fundido");
[-0.30, 0.30].forEach(function (Da) { q(Ba, ea(Da - 0.04, wa - 0.015, ma + 0.004), ea(Da + 0.04, wa - 0.015, ma + 0.004), ea(Da + 0.04, wa + 0.015, ma + 0.004), ea(Da - 0.04, wa + 0.015, ma + 0.004)); });
var Ca = [[-ca / 2 - 0.02, 0.12 - 0.02], [ca / 2 + 0.02, 0.12 - 0.02], [ca / 2 + 0.02, 0.12 + F.caixaP + 0.04], [-ca / 2 - 0.02, 0.12 + F.caixaP + 0.04]].map(function (Da) { var Ea = ea(Da[0], Da[1], 0); return [Ea[0], Ea[2]]; });
return { grupos: [fa, ga, ha, ia, za, Ba, ja].filter(function (Da) { return Da.idx.length; }), recorte: Ca, medidas: qa,
rebaixo: { centro: [_, $], largura: ca, aba: F.aduela, altura: ba - (ka + 0.07) + 0, tipo: "chapeu" }, fonte: F.fonte,
pendencias: W === "BLG" ? ["Grelha da boca de lobo: barras e quadro com valor inicial (os desenhos 5.3/5.4 do IPR-736 não foram transcritos)."] : [],
chaves: [{ chave: "boca_lobo", tipo: W, profundidade_m: X, unidade: "un", quantidade: 1 }] };
}
var H = { 40: { H: 0.80, L: 0.90 }, 60: { H: 0.80, L: 0.90 }, 80: { H: 1.00, L: 0.90 }, 100: { H: 1.30, L: 1.00 }, 120: { H: 1.50, L: 1.20 }, 150: { H: 1.80, L: 1.50 } };
var I = { aroExt: 0.73, aroInt: 0.585, caixilhoExt: 0.595, tampa: 0.54, alturaAro: 0.11, espTampa: 0.028, espFlange: 0.028, pesoKgf: "105 a 110", fonte: "DNIT IPR-736 (2018), d. 5.8 (PDF p. 74): tampão de ferro fundido, Ø 73 cm, peso 105 a 110 kgf (NBR 6598/81, trem-tipo 45 t)" };
function J(V, W, X, Y, Z, _, $, aa) { var ba = [], ca; for (ca = 0; ca < _; ca++) { var da = ca * 2 * Math.PI / _; ba.push([W + Z * Math.cos(da), X, Y + Z * Math.sin(da)]); } p(V, $ ? ba.slice().reverse() : ba, ba.map(function () { return aa || 1; })); }
function K(V, W, X, Y, Z, _, $, aa, ba) {
var ca; for (ca = 0; ca < $; ca++) { var da = ca * 2 * Math.PI / $, ea = (ca + 1) * 2 * Math.PI / $; var fa = [W + Z * Math.cos(da), X, Y + Z * Math.sin(da)], ga = [W + Z * Math.cos(ea), X, Y + Z * Math.sin(ea)], ha = [W + _ * Math.cos(da), aa == null ? X : aa, Y + _ * Math.sin(da)], ia = [W + _ * Math.cos(ea), aa == null ? X : aa, Y + _ * Math.sin(ea)]; q(V, fa, ha, ia, ga, ba || [1, 1, 1, 1]); }
}
function L(V, W, X, Y, Z, _, $, aa) {
for (var ba = 0; ba < $; ba++) { var ca = ba * 2 * Math.PI / $, da = (ba + 1) * 2 * Math.PI / $, ea = [W + _ * Math.cos(ca), X, Z + _ * Math.sin(ca)], fa = [W + _ * Math.cos(da), X, Z + _ * Math.sin(da)], ga = [W + _ * Math.cos(da), Y, Z + _ * Math.sin(da)], ha = [W + _ * Math.cos(ca), Y, Z + _ * Math.sin(ca)]; if (aa) q(V, ea, fa, ga, ha); else q(V, fa, ea, ha, ga); }
}
function M(V) {
V = V || {}; var W = c(V.D, 80), X = H[W] || H[80], Y = c(V.centro && V.centro[0], 0), Z = c(V.centro && V.centro[1], 0), _ = c(V.y, 0), $ = I, aa = 48;
var ba = l("pv_aro", "ferro_fundido"), ca = l("pv_tampa", "ferro_fundido"), da = l("pv_nervura", "ferro_fundido"), ea = l("pv_vazio", "vazio");
K(ba, Y, _ + 0.002, Z, $.aroInt / 2, $.aroExt / 2, aa, _ + 0.002, [1.05, 1.05, 1.05, 1.05]);
L(ba, Y, _ - $.alturaAro, _ + 0.002, Z, $.aroExt / 2, aa, false);
K(ba, Y, _ - $.alturaAro, Z, $.caixilhoExt / 2, $.aroExt / 2, aa, _ - $.alturaAro, null);
L(ba, Y, _ - $.alturaAro, _ + 0.002, Z, $.aroInt / 2, aa, true);
var fa = _ + 0.001, ga = $.tampa / 2 + 0.012;
J(ca, Y, fa, Z, ga, aa, false, 1); L(ca, Y, fa - $.espTampa, fa, Z, ga, aa, false);
K(ea, Y, fa - 0.0005, Z, ga, $.aroInt / 2, aa, fa - 0.0005);
var ha = 0.03, ia = 0.006, ja = 0.003, ka, la = 0, ma = ga - 0.015;
if (V.nervuras !== false) {
for (ka = -Math.floor(ma / ha); ka <= Math.floor(ma / ha); ka++) {
[1, -1].forEach(function (na) {
var oa = ka * ha * Math.SQRT2, pa = Math.sqrt(Math.max(0, ma * ma - oa * oa)); if (pa < 0.02) return;
var qa = Math.SQRT1_2, ra = na * Math.SQRT1_2, sa = -ra, ta = qa, ua = [Y + sa * oa - qa * pa, fa, Z + ta * oa - ra * pa], va = [Y + sa * oa + qa * pa, fa, Z + ta * oa + ra * pa];
var wa = [ua[0] - sa * ia / 2, fa + ja, ua[2] - ta * ia / 2], xa = [ua[0] + sa * ia / 2, fa + ja, ua[2] + ta * ia / 2], ya = [va[0] + sa * ia / 2, fa + ja, va[2] + ta * ia / 2], za = [va[0] - sa * ia / 2, fa + ja, va[2] - ta * ia / 2];
q(da, wa, za, ya, xa); la++;
});
}
[[0.17, 0], [-0.17, 0], [0, 0.17], [0, -0.17]].forEach(function (na) { J(ea, Y + na[0], fa + ja + 0.0005, Z + na[1], 0.015, 16, false); });
}
return { grupos: [ba, ca, da, ea].filter(function (na) { return na.idx.length; }), medidas: { D: W, H: X.H, L: X.L, diametroAro: $.aroExt, diametroTampa: $.tampa, nNervuras: la, pesoKgf: $.pesoKgf, alturaChamine: null },
fonte: $.fonte + "; caixa: IPR-736 d. 5.6 (PDF p. 72), PVI de D = " + W + " cm: H = " + X.H + " m, L = " + X.L + " m", chaves: [{ chave: "pv", altura_m: X.H, D_cm: W, unidade: "un", quantidade: 1 }],
pendencias: ["Chaminé do poço (altura entre a caixa e o tampão): depende da cota do greide — fica por conta da rede de drenagem (INF-6)."] };
}
function N(V, W, X) { var Y = false, Z = V.length; for (var _ = 0, $ = Z - 1; _ < Z; $ = _++) { if (((V[_][1] > X) !== (V[$][1] > X)) && (W < (V[$][0] - V[_][0]) * (X - V[_][1]) / (V[$][1] - V[_][1]) + V[_][0])) Y = !Y; } return Y; }
function O(V) {
V = V || {}; var W = d(V.poligono), X = V.peca || {}, Y = c(X.c, 0.20), Z = c(X.l, 0.10), _ = c(X.e, 0.08), $ = V.tipo || "fileira", aa = c(V.angulo, 0), ba = c(V.junta, 0.003), ca = c(V.y, 0), da, ea;
var fa = { ok: false, pecas: [], contagem: 0, area: 0, avisos: [], pendencias: [] };
if (W.length < 3) { fa.motivo = "Polígono com menos de 3 vértices."; return fa; }
var ga = Math.cos(aa), ha = Math.sin(aa), ia = 1e18, ja = -1e18, ka = 1e18, la = -1e18;
W.forEach(function (Fa) { var Ga = Fa[0] * ga + Fa[1] * ha, Ha = -Fa[0] * ha + Fa[1] * ga; ia = Math.min(ia, Ga); ja = Math.max(ja, Ga); ka = Math.min(ka, Ha); la = Math.max(la, Ha); });
function ma(Fa, Ga, Ha) { var Ia = Fa * ga - Ga * ha, Ja = Fa * ha + Ga * ga; if (N(W, Ia, Ja)) fa.pecas.push({ x: Ia, z: Ja, rot: Ha + aa }); }
if ($ === "fileira") {
var na = Math.ceil((la - ka) / Z - 1e-9);
for (ea = 0; ea < na; ea++) { var oa = (ea % 2) * Y / 2, pa = Math.ceil((ja - ia) / Y + 1); for (da = -1; da < pa; da++) ma(ia + oa + (da + 0.5) * Y, ka + (ea + 0.5) * Z, 0); }
} else {
if (Math.abs(Y - 2 * Z) > 1e-6) fa.avisos.push("Espinha: a peça tem c ≠ 2·l; o desenho usa c = 2·l (" + (2 * Z).toFixed(2).replace(".", ",") + " m) para fechar o padrão.");
var qa = $ === "espinha45" ? Math.PI / 4 : 0, ra = Math.cos(qa), sa = Math.sin(qa), ta = (ia + ja) / 2, ua = (ka + la) / 2, va = Math.sqrt(Math.pow(ja - ia, 2) + Math.pow(la - ka, 2)) / 2 + 2 * Y, wa = Math.ceil(va / Z) + 2, xa, ya;
for (xa = -wa; xa <= wa; xa++) for (ya = -wa; ya <= wa; ya++) {
var za = (2 * ya + xa + 1) * Z, Aa = (2 * ya - xa + 0.5) * Z, Ba = (2 * ya + 1 + xa + 0.5) * Z, Ca = (2 * ya + 1 - xa + 1) * Z;
ma(ta + za * ra - Aa * sa, ua + za * sa + Aa * ra, qa); ma(ta + Ba * ra - Ca * sa, ua + Ba * sa + Ca * ra, qa + Math.PI / 2);
}
}
fa.area = Math.abs(t(W)); fa.contagem = fa.pecas.length; fa.ok = true; fa.peca = { c: Y, l: Z, e: _ };
fa.pecasPorM2 = 1 / (Y * Z); fa.volumeConcreto = fa.area * _;
fa.pendencias.push("Peça de " + Y.toFixed(2).replace(".", ",") + " × " + Z.toFixed(2).replace(".", ",") + " × " + _.toFixed(2).replace(".", ",") + " m: " + f + " (NBR 9781: confirmar a classe de resistência pelo tráfego).");
var Da = l("intertravado", "intertravado", { espinha: $ !== "fileira" }), Ea = l("intertravado_areia", "areia");
fa.pecas.forEach(function (Fa, Ga) {
var Ha = Math.cos(Fa.rot), Ia = Math.sin(Fa.rot), Ja = Y / 2 - ba, Ka = Z / 2 - ba, La = 0.93 + 0.12 * (((Ga * 2654435761) >>> 0) % 1000) / 1000;
function Ma(Na, Oa) { return [Fa.x + Na * Ha - Oa * Ia, ca + 0.0005, Fa.z + Na * Ia + Oa * Ha]; }
q(Da, Ma(-Ja, -Ka), Ma(Ja, -Ka), Ma(Ja, Ka), Ma(-Ja, Ka), [La, La, La, La]);
});
fa.grupos = [Da];
return fa;
}
function P(V, W) {
W = W || {}; var X = a.InfViaCorredor || (typeof require === "function" ? (function () { try { return require("./infviacorredor.js"); } catch (ia) { return null; } })() : null); var Y = Math.max(0.5, c(W.cada, 1.20)), Z = c(W.largura, 0.012), _ = l("junta_calcada", "junta"), $ = d(V && V.estacoes), aa = 0;
for (var ba = 1; ba < $.length; ba++) {
var ca = $[ba - 1], da = $[ba]; if (!ca.ok || !da.ok || ca.regiao !== da.regiao || da.s - ca.s < 1e-9 || ca.perfil.trechos.length !== da.perfil.trechos.length) continue;
var ea = X && X.aberto ? X.aberto(V.def, ca.s, da.s) : { E: false, D: false };
var fa = Math.ceil(ca.s / Y - 1e-9) * Y;
for (var ga = fa; ga < da.s - 1e-9; ga += Y) {
var ha = (ga - ca.s) / (da.s - ca.s);
ca.perfil.trechos.forEach(function (ia, ja) {
if (ia.cls !== "calcada" || (ia.lado < 0 ? ea.E : ea.D)) return; var ka = da.perfil.trechos[ja];
function la(Fa, Ga, Ha) { return [Fa.x + Fa.nn[0] * Ga, Ha, Fa.z + Fa.nn[1] * Ga]; }
var ma = ia.off0, na = ia.off1, oa = ka.off0, pa = ka.off1, qa = ia.y0, ra = ia.y1, sa = ka.y0, ta = ka.y1;
function ua(Fa, Ga) { return Fa + (Ga - Fa) * ha; }
var va = la(ca, ma, qa), wa = la(ca, na, ra), xa = la(da, oa, sa), ya = la(da, pa, ta);
var za = [ua(va[0], xa[0]), ua(va[1], xa[1]) + 0.0015, ua(va[2], xa[2])], Aa = [ua(wa[0], ya[0]), ua(wa[1], ya[1]) + 0.0015, ua(wa[2], ya[2])];
var Ba = ca.az != null ? Math.cos(ca.az - Math.PI / 2) : 1, Ca = ca.az != null ? Math.sin(ca.az - Math.PI / 2) : 0;
var Da = [Math.sin(ca.az), 0, -Math.cos(ca.az)], Ea = Z / 2;
q(_, [za[0] - Da[0] * Ea, za[1], za[2] - Da[2] * Ea], [za[0] + Da[0] * Ea, za[1], za[2] + Da[2] * Ea], [Aa[0] + Da[0] * Ea, Aa[1], Aa[2] + Da[2] * Ea], [Aa[0] - Da[0] * Ea, Aa[1], Aa[2] - Da[2] * Ea]);
aa++;
});
}
}
return { grupos: [_], nJuntas: aa, cada: Y, pendencias: ["Junta de dilatação do passeio a cada " + Y.toFixed(2).replace(".", ",") + " m: " + f + "."] };
}
function Q(V) {
V = V || {}; var W = V.a || [0, 0], X = V.b || [1, 0], Y = Math.max(0.5, c(V.largura, 2.0)), Z = Math.max(0.02, c(V.profundidade, 0.10)), _ = c(V.yA, 0), $ = c(V.yB, 0);
var aa = X[0] - W[0], ba = X[1] - W[1], ca = Math.sqrt(aa * aa + ba * ba) || 1, da = [aa / ca, ba / ca], ea = [-da[1], da[0]], fa = l("sarjetao", "sarjeta");
function ga(ha, ia, ja) { return [W[0] + aa * ha + ea[0] * ia, _ + ($ - _) * ha - ja, W[1] + ba * ha + ea[1] * ia]; }
q(fa, ga(0, -Y / 2, 0), ga(1, -Y / 2, 0), ga(1, 0, Z), ga(0, 0, Z), [1, 1, 0.85, 0.85]); fa.idx.length; q(fa, ga(0, 0, Z), ga(1, 0, Z), ga(1, Y / 2, 0), ga(0, Y / 2, 0), [0.85, 0.85, 1, 1]);
return { grupos: [fa], medidas: { largura: Y, profundidade: Z, comprimento: ca, area: Y * ca }, pendencias: ["Sarjetão (seção em V de " + Y.toFixed(2).replace(".", ",") + " m e " + (Z * 100).toFixed(0) + " cm de fundo): sem fonte lida — " + f + "."] };
}
function R(V, W) { var X = Math.imul((V * 73856093) ^ (W * 19349663), 2654435761) >>> 0; return X / 4294967296; }
function S(V, W) { var X = Math.floor(V / 6), Y = V / 6 - X, Z = Math.floor(W / 3), _ = W / 3 - Z; function $(ga) { return ga * ga * (3 - 2 * ga); } var aa = R(X, Z), ba = R(X + 1, Z), ca = R(X, Z + 1), da = R(X + 1, Z + 1), ea = $(Y), fa = $(_); return (aa * (1 - ea) + ba * ea) * (1 - fa) + (ca * (1 - ea) + da * ea) * fa; }
function T(V, W, X) {
var Y = 0.85, Z = Math.abs(V - Y), _ = Math.abs(V + Y), $ = Math.exp(-Z * Z / (2 * 0.22 * 0.22)) + Math.exp(-_ * _ / (2 * 0.22 * 0.22)), aa = Math.exp(-V * V / (2 * 0.3 * 0.3));
var ba = (S(W, V + 100) - 0.5) * 0.14, ca = (R(Math.round(W * 10), Math.round(V * 10)) - 0.5) * 0.04;
return Math.max(0.55, Math.min(1.15, 1 - 0.14 * $ + 0.05 * aa + ba + ca));
}
var U = { VERSAO: 1, MATERIAIS: g, MODELOS_MEIO_FIO: u, TATIL: B, BOCA_LOBO: F, TAMPAO: I, PV_TAB: H, FONTE_INICIAL: f,
paramsMeioFio: v, perfilMeioFio: w, meioFio: A, fatorRebaixo: x, pisoTatil: D, rampaAcessibilidade: E, bocaDeLobo: G, pocoVisita: M,
intertravado: O, juntasTransversais: P, sarjetao: Q, asfaltoVar: T, materialDaClasse: j, volumeAssinado: r, areaMalha: s, area2d: t, mat: k };
a.InfFamilias = U;
if (typeof module !== "undefined" && module.exports) module.exports = U;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
