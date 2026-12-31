/*RA:c79a118cb8bca0f4cbbf2a852e3ed634:68f19f3fea451ca57d505df52e834bbd*/
(function (a) {
"use strict";
function b(s, t) {
if (a[s]) return a[s];
if (typeof require === "function") { try { return require("./" + t); } catch (u) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
if (!c || !c.def) return;
var d = c.P, e = c.T, f = c.def;
var g = ["pintura automotiva branca", "pintura automotiva prata", "pintura automotiva grafite", "pintura automotiva preta",
"pintura automotiva vermelha", "pintura automotiva azul"];
var h = { VIDRO: "vidro automotivo", PNEU: "pneu", RODA: "roda de liga", FAROL: "farol", LANTERNA: "lanterna vermelha", PRETO: "plástico preto",
GRADE: "tela preta", PLACA: "placa branca" };
function i(s, t) { return typeof s === "number" && isFinite(s) ? s : t; }
function j(s, t, u) { return s < t ? t : (s > u ? u : s); }
function k(s, t, u) { return s + (t - s) * u; }
function l(s) { s = j(s, 0, 1); return s * s * (3 - 2 * s); }
function m(s, t, u) {
var v = u[0].pts.length, w = [], x = [], y, z;
u.forEach(function (E) { E.pts.forEach(function (F) { w.push(F[0], F[1], E.z); }); });
for (y = 0; y + 1 < u.length; y++) for (z = 0; z < v; z++) {
var A = y * v + z, B = y * v + (z + 1) % v, C = A + v, D = B + v;
x.push(A, C, B, B, C, D);
}
[0, u.length - 1].forEach(function (E, F) {
var G = u[E], H = 0, I = 0;
G.pts.forEach(function (M) { H += M[0]; I += M[1]; });
var J = w.length / 3; w.push(H / v, I / v, G.z);
for (z = 0; z < v; z++) { var K = E * v + z, L = E * v + (z + 1) % v; if (F) x.push(J, K, L); else x.push(J, L, K); }
});
s._add(t, w, x, {});
}
function n(s, t, u, v, w, x) {
var y = [], z;
for (z = 0; z < x; z++) {
var A = Math.PI * 2 * z / x, B = Math.cos(A), C = Math.sin(A);
var D = (B < 0 ? -1 : 1) * Math.pow(Math.abs(B), 2 / w), E = (C < 0 ? -1 : 1) * Math.pow(Math.abs(C), 2 / w);
var F = (E + 1) / 2;
y.push([D * k(s, t, F), k(u, v, F)]);
}
return y;
}
var o = {
hatch: { cintura: 0.62, capo: 0.76, pb0: 0.30, pb1: 0.06, teto1: -0.36, vig: -0.47, bal: 0.80, sobe: 0.14, vigia: "reta" },
seda: { cintura: 0.62, capo: 0.76, pb0: 0.24, pb1: 0.02, teto1: -0.20, vig: -0.36, bal: 0.85, sobe: 0.12, vigia: "inclinada" },
suv: { cintura: 0.60, capo: 0.80, pb0: 0.28, pb1: 0.08, teto1: -0.40, vig: -0.47, bal: 0.85, sobe: 0.16, vigia: "reta", rack: true },
picape: { cintura: 0.58, capo: 0.82, pb0: 0.27, pb1: 0.13, teto1: -0.10, vig: -0.13, bal: 0.92, sobe: 0.16, vigia: "cabine" }
};
function p(s, t) {
var u = i(t.Comprimento, 4.05), v = i(t.Largura, 1.74), w = i(t.Altura, 1.48), x = i(t.Entre_eixos, 2.55);
var y = i(t.Diametro_roda, 0.62), z = i(t.Altura_livre, 0.17);
var A = o[String(t.Carroceria || "hatch")] || o.hatch, B = String(t.Cor || g[0]);
u = j(u, 3, 7); v = j(v, 1.4, 2.3); w = j(w, 1.2, 2.4); y = j(y, 0.45, 1); z = j(z, 0.1, 0.4);
x = j(x, u * 0.45, u - A.bal - 0.5);
y = Math.min(y, w * A.cintura - 0.10);
var C = u / 2, D = w * A.cintura, E = v / 2, F = y / 2, G = F + 0.045;
var H = C - A.bal, I = H - x;
function J(ra) { return ra * C; }
var K = 52, L = [], M;
for (M = 0; M <= K; M++) {
var N = -1 + 2 * M / K, O = N * C, P = Math.abs(N);
var Q = l((P - 0.72) / 0.28);
var R = E * (1 - 0.10 * Q * Q), S = R * 0.95;
var T = D;
if (N > 0) T = k(D, D * A.capo, l((O - J(A.pb0)) / (C - J(A.pb0))));
else T = k(D, D * 0.94, l((P - 0.85) / 0.15));
var U = z + A.sobe * l((P - 0.70) / 0.30);
[H, I].forEach(function (ra) { var sa = Math.abs(O - ra); if (sa < G) U = Math.max(U, F + Math.sqrt(G * G - sa * sa) * 0.98); });
U = Math.min(U, T - 0.12);
var V = 1 - 0.06 * Q;
var W = l((P - 0.92) / 0.08);
V *= 1 - 0.16 * W; T -= W * (T - U) * 0.16; U += W * 0.05;
L.push({ z: O, pts: n(R * V, S * V, U, T, 4.2, 24) });
}
m(s, B, L);
var X = J(A.pb0), Y = J(A.pb1), Z = J(A.teto1), _ = J(A.vig), $ = w - 0.012;
function aa(ra) {
if (ra >= Y) return k(D, $, l((X - ra) / (X - Y)));
if (ra >= Z) return $;
if (A.vigia === "cabine") return $;
return k($, D, l((Z - ra) / (Z - _)) * (A.vigia === "reta" ? 1 : 1));
}
var ba = 28, ca = [], da = [], O;
var ea = A.vigia === "cabine" ? _ : _;
for (M = 0; M <= ba; M++) {
O = k(X, ea, M / ba);
var fa = Math.max(D + 0.015, aa(O));
var ga = E * 0.94, ha = E * 0.76;
ca.push({ z: O, pts: n(ga, k(ga, ha, j((fa - D) / ($ - D), 0, 1)), D - 0.02, fa, 3.6, 18) });
if (O <= Y + 0.02 && O >= Z - 0.02) da.push({ z: O, pts: n(ha * 0.995, ha * 0.93, fa - 0.04, fa + 0.006, 5, 18) });
}
if (A.vigia === "cabine") ca.push({ z: _ - 0.005, pts: ca[ca.length - 1].pts.map(function (ra) { return [ra[0] * 0.98, Math.min(ra[1], D + 0.02)]; }) });
m(s, h.VIDRO, ca);
if (da.length > 2) m(s, B, da);
var ia = k(Y, Z, A.vigia === "cabine" ? 0.42 : 0.45);
[-1, 1].forEach(function (ra) {
var sa = E * (0.94 - 0.76), ta = $ - D, ua = Math.atan2(sa, ta) * 180 / Math.PI;
s.caixa(B, ra * (E * 0.94 + 0.004), D - 0.02, ia, 0.06, Math.sqrt(sa * sa + ta * ta) + 0.01, 0.10, { rotZ: ra * ua });
s.caixa(h.PRETO, ra * (E * 0.97), D - 0.035, (X + ea) / 2, 0.012, 0.03, X - ea);
});
if (A.vigia === "cabine") s.caixa(B, 0, D - 0.02, _ + 0.02, E * 1.5, $ - D - 0.005, 0.05);
if (A.vigia === "cabine") {
var ja = _ - 0.06, ka = -C + 0.04, la = ja - ka, ma = 0.05;
s.caixa(h.PRETO, 0, D - 0.012, (ja + ka) / 2, E * 1.78, 0.02, la);
[-1, 1].forEach(function (ra) { s.caixa(B, ra * E * 0.92, D - 0.01, (ja + ka) / 2, E * 0.13, ma, la); });
}
var na = Math.min(0.24, v * 0.11), oa = E - na / 2 - 0.035;
[H, I].forEach(function (ra) {
[-1, 1].forEach(function (sa) {
s.cilH(h.PNEU, sa * oa, F, ra, F, na, "x", { seg: 24 });
s.cilH(h.RODA, sa * (oa + na * 0.06), F, ra, F * 0.64, na * 0.92, "x", { seg: 18 });
s.cilH(h.PRETO, sa * (oa + na * 0.12), F, ra, F * 0.14, na * 0.86, "x", { seg: 12 });
});
});
var pa = k(z + A.sobe, D * A.capo, 0.70), qa = C - 0.05;
[-1, 1].forEach(function (ra) {
s.elipsoide(h.FAROL, ra * E * 0.60, pa, C - 0.135, E * 0.24, 0.06, 0.13, { seg: 16 });
s.elipsoide(h.LANTERNA, ra * E * 0.64, D * 0.84, -C + 0.17, E * 0.20, 0.07, 0.10, { seg: 16 });
s.caixaR(B, ra * (E + 0.045), D + 0.01, X - 0.16, 0.13, 0.09, 0.07, 0.025);
s.caixa(h.PRETO, ra * (E - 0.01), D + 0.03, X - 0.16, 0.05, 0.03, 0.04);
});
s.caixa(h.GRADE, 0, k(z + A.sobe, pa, 0.35), C - 0.07, E * 0.80, Math.max(0.10, (pa - z - A.sobe) * 0.45), 0.12);
s.caixa(h.PLACA, 0, z + A.sobe + 0.08, C - 0.03, 0.40, 0.13, 0.015);
s.caixa(h.PLACA, 0, D * 0.62, -C + 0.03, 0.40, 0.13, 0.015);
if (A.rack) [-1, 1].forEach(function (ra) { s.caixa(h.PRETO, ra * E * 0.62, $ + 0.005, (Y + Z) / 2, 0.035, 0.035, (Y - Z) * 0.9); });
}
var q = "Medida típica do segmento: estimativa de modelagem RA, sem ficha de um modelo específico — conferir o carro real se a vaga for justa.";
var r = [
["hatch", "Carro hatch compacto", { Comprimento: 4.05, Largura: 1.74, Altura: 1.48, Entre_eixos: 2.55, Diametro_roda: 0.62, Altura_livre: 0.17, Carroceria: "hatch", Cor: "pintura automotiva branca", Estilo: "Hatch compacto" }],
["seda", "Carro sedã compacto", { Comprimento: 4.48, Largura: 1.74, Altura: 1.47, Entre_eixos: 2.62, Diametro_roda: 0.62, Altura_livre: 0.16, Carroceria: "seda", Cor: "pintura automotiva prata", Estilo: "Sedã compacto" }],
["suv", "SUV compacto", { Comprimento: 4.30, Largura: 1.80, Altura: 1.62, Entre_eixos: 2.60, Diametro_roda: 0.68, Altura_livre: 0.20, Carroceria: "suv", Cor: "pintura automotiva grafite", Estilo: "SUV compacto" }],
["picape", "Picape média cabine dupla", { Comprimento: 5.30, Largura: 1.87, Altura: 1.82, Entre_eixos: 3.10, Diametro_roda: 0.76, Altura_livre: 0.23, Carroceria: "picape", Cor: "pintura automotiva vermelha", Estilo: "Picape média" }]
];
r.forEach(function (s) {
var t = s[2];
var u = f({
id: "ra-veic-" + s[0], nome: s[1], categoria: "veiculo", centro: true,
descricao: s[1] + " genérico para garagem, vaga e fachada. Não entra no orçamento (ambientação). Sem marca nem modelo real.",
parametros: [
d("Comprimento", "comprimento", t.Comprimento, "Dimensões", "Do para-choque dianteiro ao traseiro."),
d("Largura", "comprimento", t.Largura, "Dimensões", "Sem os retrovisores (com eles, cerca de 0,20 m a mais)."),
d("Altura", "comprimento", t.Altura, "Dimensões", "Do piso ao teto."),
d("Entre_eixos", "comprimento", t.Entre_eixos, "Dimensões", "Distância entre os eixos."),
d("Diametro_roda", "comprimento", t.Diametro_roda, "Dimensões", "Diâmetro externo do pneu."),
d("Altura_livre", "comprimento", t.Altura_livre, "Dimensões", "Do piso ao fundo da carroceria."),
d("Carroceria", "texto", t.Carroceria, "Construção", "hatch, seda, suv ou picape"),
d("Cor", "material", t.Cor, "Materiais", "Pintura: " + g.join(", ") + "."),
d("Estilo", "texto", t.Estilo, "Identificação")
],
tipos: [e(s[0], s[1], t, q)],
gerar: p
});
u.quantitativo.ambientacao = true; u.quantitativo.descricao = s[1] + " (ambientação — fora do orçamento)";
});
c.registrar();
if (typeof module !== "undefined" && module.exports) module.exports = { PINTURAS: g, PERFIS: o, gerar: p };
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
