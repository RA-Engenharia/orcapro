/*RA:d4961812abe7dc1ba04041f36681751c:74a38cce0209d361c74d296d834158a9*/
(function (a) {
"use strict";
var b = 9.81, c = 2100000, d = 0.070307;
var e = { TR37: { m: 37, I: 951, W: 149.1, h: 122.2, b: 62.7 }, TR45: { m: 45, I: 1605, W: 204.7, h: 142.9, b: 65.1 }, TR50: { m: 50, I: 2037, W: 246.6, h: 152.4, b: 68.2 },
TR57: { m: 57, I: 2735, W: 295.4, h: 168.3, b: 69.0 }, TR68: { m: 68, I: 3950, W: 391.7, h: 185.7, b: 74.6 } };
var f = { metrica: { v: 1.0, nome: "métrica (1,000 m)", hmax: 100 }, padrao: { v: 1.435, nome: "padrão (1,435 m)", hmax: 160 }, larga: { v: 1.6, nome: "larga (1,600 m)", hmax: 160 } };
function g(s, t) { if (a[s]) return a[s]; if (typeof require === "function") { try { return require(t); } catch (u) { return null; } } return null; }
function h() { return g("NativCalc", "./nativcalc.js"); }
function i(s, t) { if (s == null || s === "") return t; var u = Number(String(s).replace(",", ".")); return isFinite(u) ? u : t; }
function j(s, t) { if (s == null || !isFinite(s)) return "-"; return s.toFixed(t == null ? 2 : t).replace(".", ","); }
function k(s, t, u, v, w) {
var x = t / u / 0.907185, y = v / 1.609344, z = w * 10.7639;
var A = s === "loco" ? 0.03 : 0.045, B = s === "loco" ? 0.0024 : 0.0005;
return 0.5 * (1.3 + 29 / x + A * y + B * z * y * y / (x * u));
}
function l(s, t, u, v, w, x, y, z) {
var A = 0.9 * x * y * z, B = 6 * c * v / (A * u * u * u);
var C = (7 + 8 * B) / (8 * (5 + 2 * B)) * s * t * u, D = B / (2 + 3 * B) * s * t * u, E = Math.max(C, D);
var F = A / u, G = Math.pow(F / (4 * c * v), 0.25);
return { D: A, gama: B, M1: C, M2: D, M: E, sigma: E / w, u: F, beta: G, Q: s * t * G * u / 2, y: s * t * G / (2 * F), Mb: s * t / (4 * G) };
}
function m(s, t) { return Math.pow(16.8 * (s / d) / (t / d), 0.8) * 2.54; }
function n(s) {
s = s || {};
var t = function (Ea) { return { ok: false, motivo: Ea }; };
if (!h()) return t("módulos de cálculo não carregados");
var u = f[s.bitola || "metrica"] || f.metrica, v = i(s.R, NaN), w = i(s.Vp, null), x = i(s.Vc, NaN), y = i(s.rampa, 0), z = i(s.Lt, null);
var A = s.trilho === "outro" ? { m: i(s.trM, NaN), I: i(s.trI, NaN), W: i(s.trW, NaN), h: i(s.trH, 150), b: i(s.trB, 68) } : e[s.trilho || "TR57"];
if (!(v >= 50)) return t("Informe o raio da curva (m), a partir de 50.");
if (!(x > 0)) return t("Informe a velocidade do trem de carga (km/h).");
if (!A || !(A.I > 0 && A.W > 0 && A.m > 0)) return t("Informe massa, inércia e módulo resistente do trilho.");
var B = Math.round(i(s.nLoco, NaN)), C = i(s.mLoco, NaN), D = Math.round(i(s.eLoco, 6)), E = i(s.potencia, null), F = i(s.rendimento, 0.82), G = i(s.aderencia, 0.22), H = i(s.baseRigida, 4);
var I = Math.round(i(s.nVag, NaN)), J = i(s.mVag, NaN), K = Math.round(i(s.eVag, 4)), L = i(s.areaLoco, 11), M = i(s.areaVag, 10);
var N = B > 0 && C > 0 && I > 0 && J > 0;
var O = i(s.Cd, 1.4), P = i(s.a, NaN), Q = i(s.socaria, NaN), R = i(s.bDorm, NaN), S = i(s.lDorm, NaN), T = i(s.hDorm, NaN), U = i(s.lastroC, NaN), V = i(s.hLastro, NaN), W = i(s.pc, null);
var X = i(s.eixo, null) || (N ? Math.max(C / D, J / K) : null);
if (!(X > 0)) return t("Informe a carga por eixo (t) ou o trem.");
if (!(P > 30 && P < 100)) return t("Informe o espaçamento entre eixos dos dormentes (cm).");
if (!(R > 0 && Q > 0 && S > 0 && T > 0)) return t("Informe comprimento, largura, altura e faixa de socaria do dormente (cm).");
if (!(U > 0)) return t("Informe o coeficiente de lastro C (kgf/cm³). Como referência, o manual da UFPR cita 15 para via de padrão alto e 5 a 8 para padrão médio.");
if (!(V > 0)) return t("Informe a altura de lastro sob o dormente (cm).");
var Y = h().novo("ferrovia");
var Z = u.v + A.b / 1000, _ = Math.max(w || 0, x);
var $ = Z * _ * _ / (127 * v) * 1000, aa = $ * 2 / 3, ba = i(s.h, null);
if (ba == null) ba = Math.min(u.hmax, Math.max(20, Math.ceil(aa / 5 - 1e-9) * 5));
var ca = function (Ea) { return Math.pow(Ea / 3.6, 2) / v - b * (ba / 1000) / Z; };
var da = function (Ea) { return Math.sqrt(v * (Ea + b * (ba / 1000) / Z)) * 3.6; };
var ea = { B: Z, R: v, V: _, hTeor: $, hPrat: aa, h: ba, hmax: u.hmax, VlimPass: da(0.55), VlimCarga: da(0), aPass: w > 0 ? ca(w) : null, aCarga: ca(x), Lmin: ba / 2, L: z,
excesso: ba - Z * x * x / (127 * v) * 1000 };
Y.premissa("Curva", "raio " + j(v, 0) + " m, bitola " + u.nome + ", B = " + j(Z, 3) + " m" + (w > 0 ? ", passageiros a " + j(w, 0) + " km/h" : "") + ", carga a " + j(x, 0) + " km/h", "projetista");
Y.premissa("Superelevação", j(ba, 0) + " mm (teórica " + j($, 0) + ", prática " + j(aa, 0) + " mm)" + (i(s.h, null) == null ? ", adotada automaticamente" : ""), "manual UFPR; INFRA PRO-00019");
Y.ver("Superelevação ≤ máxima da bitola", ba, u.hmax, "mm", { fonte: u.v === 1.435 ? "INFRA PRO-00019 / UFPR (adotado o da bitola larga: confirmar)" : "INFRA PRO-00019 / manual UFPR" });
Y.ver("Superelevação ≥ mínima de 20 mm", 20, ba, "mm", { fonte: "INFRA PRO-00019" });
if (w > 0) Y.ver("Velocidade dos passageiros ≤ máxima na curva", w, ea.VlimPass, "km/h", { fonte: "aceleração não compensada de 0,55 m/s² (manual UFPR)" });
Y.ver("Velocidade da carga ≤ máxima sem aceleração não compensada", x, ea.VlimCarga, "km/h", { soAviso: true, fonte: "manual UFPR" });
if (z != null) Y.ver("Comprimento de transição ≥ superelevação ÷ 2 mm/m", ea.Lmin, z, "m", { fonte: "INFRA PRO-00019" });
else Y.pendencia("Curva de transição: mínimo de " + j(ea.Lmin, 0) + " m pela rampa de superelevação de 2 mm/m.");
var fa = null;
if (N) {
if (!(D > 0 && K > 0)) return t("Informe os eixos da locomotiva e do vagão.");
var ga = k("loco", C, D, x, L), ha = k("vag", J, K, x, M), ia = 0.2 + 100 / v * (H + u.v + 3.8), ja = 500 * u.v / v, ka = 10 * y;
var la = (ga + ia + ka) * C, ma = (ha + ja + ka) * J, na = la * B + ma * I;
var oa = C * B * 1000 * G / (1 + 0.01 * x), pa = E > 0 ? E * B * F * 3600 / (b * x) : null, qa = pa != null ? Math.min(oa, pa) : oa;
fa = { rL: ga, rV: ha, curvaL: ia, curvaV: ja, rampa: ka, R: na, Fad: oa, Fpot: pa, F: qa, maxVag: Math.max(0, Math.floor((qa - la * B) / ma)), massa: C * B + J * I, limita: pa != null && pa < oa ? "potência" : "aderência", nL: B, nV: I,
rampaComp: y + ja / 10 };
Y.premissa("Trem", B + " locomotiva(s) de " + j(C, 0) + " t + " + I + " vagões de " + j(J, 0) + " t; aderência f0 = " + j(G) + (E > 0 ? ", " + j(E, 0) + " kW por locomotiva, rendimento " + j(F) : ""), "projetista / fabricante");
Y.premissa("Resistências (kgf/t)", "locomotiva: Davis " + j(ga) + " + curva " + j(ia) + "; vagão: Davis " + j(ha) + " + curva " + j(ja) + "; rampa " + j(ka), "Davis original (acima da fórmula AAR moderna, a favor da segurança); manual UFPR");
Y.ver("Resistência do trem ≤ esforço trator", na / 1000, qa / 1000, "tf", { fonte: "manual UFPR", obs: "a " + j(x, 0) + " km/h cabem até " + fa.maxVag + " vagões (limite: " + fa.limita + ")" });
if (!(E > 0)) Y.pendencia("Potência da locomotiva não informada: conferida só a aderência.");
} else Y.pendencia("Trem não informado: tração e rampa não verificadas.");
var ra = X / 2 * 1000, sa = l(ra, O, P, A.I, A.W, U, R, Q), ta = sa.Q / (R * Q), ua = (s.dormente === "concreto" ? 85 : 65) * d;
var va = W > 0 ? m(ta, W) : null;
var wa = { P: ra, eixo: X, z: sa, pa: ta, paMax: ua, hReq: va, h: V, trilho: A, nomeTrilho: s.trilho === "outro" ? "informado" : (s.trilho || "TR57"), dormente: s.dormente === "concreto" ? "concreto" : "madeira", a: P, bd: R, Ld: S, hd: T, c: Q, pc: W };
Y.premissa("Via", "trilho " + wa.nomeTrilho + " (I = " + j(A.I, 0) + " cm⁴, W = " + j(A.W, 0) + " cm³), dormente de " + wa.dormente + " " + j(S, 0) + " × " + j(R, 0) + " × " + j(T, 0) + " cm a cada " + j(P, 0) + " cm, C = " + j(U, 1) + " kgf/cm³", "projetista");
Y.premissa("Carga", "eixo de " + j(X, 1) + " t, coeficiente dinâmico " + j(O), "1,4 é o recomendado no manual UFPR");
Y.ver("Tensão no trilho (Zimmermann) ≤ 1.500 kgf/cm²", sa.sigma, 1500, "kgf/cm²", { fonte: "manual UFPR", obs: "momento máximo " + j(sa.M / 100000, 2) + " tf·m" });
Y.ver("Pressão do dormente no lastro ≤ admissível", ta, ua, "kgf/cm²", { fonte: (wa.dormente === "concreto" ? "85 psi (concreto)" : "65 psi (madeira)") + ", prática norte-americana" });
if (va != null) Y.ver("Lastro necessário (Talbot) ≤ adotado", va, V, "cm", { fonte: "Talbot" });
else Y.pendencia("Informe a tensão admissível no subleito (ou sublastro) para conferir a altura do lastro. A prática AREMA usa perto de 1,4 a 1,75 kgf/cm².");
Y.pendencia("Trilho longo soldado (temperatura e flambagem), aparelhos de mudança de via, contato roda-trilho e drenagem não calculados.");
var xa = S / 100 + 0.6, ya = V / 100, za = i(s.hSublastro, 0) / 100;
var Aa = Math.round(100000 / P), Ba = S * R * T / 1e6;
var Ca = { dormentes: Aa, trilhoT: 2 * A.m, lastro: ((xa + 1.5 * ya) * ya + xa * T / 100) * 1000 - Aa * Ba, sublastro: za > 0 ? (xa + 3 * ya + 2 * 0.3 + 1.5 * za) * za * 1000 : 0 };
var Da = Y.fechar();
Da.nome = "Via ferroviária"; Da.curva = ea; Da.trem = fa; Da.via = wa; Da.quant = Ca; Da.km = i(s.km, null); Da.sublastro = za * 100; Da.bitola = u.v;
return Da;
}
function o(s) {
var t = s.via, u = [], v = [], w = 720, x = s.bitola * 100, y = Math.atan(s.curva.h / 1000 / s.curva.B), z = t.h, A = t.hd, B = s.sublastro, C = t.Ld, D;
var E = 0, F = B + z;
function G(U, V) { return [U * Math.cos(y) - V * Math.sin(y), U * Math.sin(y) + V * Math.cos(y) + F + C / 2 * Math.sin(y)]; }
function H(U, V, W, X, Y, Z) { u.push({ tipo: "perfil", pontos: U, z0: X == null ? -w / 2 : X, z1: Y == null ? w / 2 : Y, grupo: W || "solo", cor: V, opacidade: Z || 1 }); }
var I = C / 2 + 30;
H([[-I - 2 * z - 120, -40], [I + 2 * z + 120, -40], [I + 2 * z + 120, 0], [-I - 2 * z - 120, 0]], "#9c7a55", "solo");
if (B > 0) H([[-I - 1.5 * z - 60, E], [I + 1.5 * z + 60, E], [I + 1.5 * z + 40, B], [-I - 1.5 * z - 40, B]], "#b9a27a", "solo");
var J = G(-I, A * 0.7), K = G(I, A * 0.7), L = G(-I, 0), M = G(I, 0);
H([[-I - 1.5 * z, B], [I + 1.5 * z, B], [M[0], M[1]], [K[0], K[1]], G(C / 2 + 2, A * 0.7), G(C / 2 + 2, 0), G(-C / 2 - 2, 0), G(-C / 2 - 2, A * 0.7), [J[0], J[1]], [L[0], L[1]]], "#8d8f91", "concreto");
var N = Math.floor(w / t.a);
for (D = 0; D < N; D++) {
var O = -w / 2 + (w - (N - 1) * t.a) / 2 + D * t.a - t.bd / 2;
H([G(-C / 2, 0), G(C / 2, 0), G(C / 2, A), G(-C / 2, A)], t.dormente === "concreto" ? "#b9bcc0" : "#6b4a2b", "pilar", O, O + t.bd);
}
var P = t.trilho, Q = P.h / 10, R = P.b / 10, S = R * 2.05;
[-1, 1].forEach(function (U) {
var V = U * (x / 2 + R / 2);
H([[-S / 2, A], [S / 2, A], [S / 2, A + 1.5], [0.9, A + 3], [0.9, A + Q - 4], [R / 2, A + Q - 3], [R / 2, A + Q], [-R / 2, A + Q], [-R / 2, A + Q - 3], [-0.9, A + Q - 4], [-0.9, A + 3], [-S / 2, A + 1.5]].map(function (W) { return G(V + W[0], W[1]); }), "#4b3b34", "pilar");
});
var T = G(0, A + Q + 40);
v.push({ x: T[0], y: T[1] + 25, z: 0, texto: "superelev. " + j(s.curva.h, 0) + " mm" });
v.push({ x: I + z + 60, y: B + z / 2, z: w / 2, texto: "lastro " + j(z, 0) + " cm" });
return { solidos: u, barras: [], cargas: [], rotulos: v, alturaPeca: F + A + Q };
}
function p(s) {
var t = s.via, u = 640, v = 300, w = s.bitola * 100, x = t.Ld, y = t.h, z = t.hd, A = s.sublastro, B = x / 2 + 30, C = 2 * (B + 1.5 * y + 80);
var D = (u - 30) / C, E = [], F = function (M) { return u / 2 + M * D; }, G = function (M) { return v - 60 - M * D; }, H = Math.atan(s.curva.h / 1000 / s.curva.B);
function I(M, N) { return [M * Math.cos(H) - N * Math.sin(H), M * Math.sin(H) + N * Math.cos(H) + A + y + x / 2 * Math.sin(H)]; }
function J(M) { return M.map(function (N) { return F(N[0]).toFixed(1) + "," + G(N[1]).toFixed(1); }).join(" "); }
E.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + u + " " + v + '" font-family="sans-serif" font-size="11" fill="#1d2733">');
E.push('<line x1="10" x2="' + (u - 10) + '" y1="' + G(0) + '" y2="' + G(0) + '" stroke="#5a4632" stroke-width="2"/>');
if (A > 0) E.push('<polygon points="' + J([[-B - 1.5 * y - 60, 0], [B + 1.5 * y + 60, 0], [B + 1.5 * y + 40, A], [-B - 1.5 * y - 40, A]]) + '" fill="#d8c8a4" stroke="#8a7a52"/>');
E.push('<polygon points="' + J([[-B - 1.5 * y, A], [B + 1.5 * y, A], I(B, 0), I(-B, 0)]) + '" fill="#c4c6c8" stroke="#6d7074"/>');
E.push('<polygon points="' + J([I(-x / 2, 0), I(x / 2, 0), I(x / 2, z), I(-x / 2, z)]) + '" fill="' + (t.dormente === "concreto" ? "#b9bcc0" : "#a9793f") + '" stroke="#3d2a17"/>');
var K = t.trilho.h / 10, L = t.trilho.b / 10;
[-1, 1].forEach(function (M) { var N = M * (w / 2 + L / 2); E.push('<polygon points="' + J([I(N - L, z), I(N + L, z), I(N + 1, z + 3), I(N + 1, z + K - 4), I(N + L / 2, z + K - 3), I(N + L / 2, z + K), I(N - L / 2, z + K), I(N - L / 2, z + K - 3), I(N - 1, z + K - 4), I(N - 1, z + 3)]) + '" fill="#4b3b34"/>'); });
E.push('<text x="' + u / 2 + '" y="18" text-anchor="middle">bitola ' + j(s.bitola, 3) + " m · superelevação " + j(s.curva.h, 0) + " mm · " + t.nomeTrilho + "</text>");
E.push('<text x="20" y="' + (v - 26) + '">lastro ' + j(y, 0) + " cm" + (t.hReq != null ? " (necessário " + j(t.hReq, 0) + " cm)" : "") + " · sublastro " + j(A, 0) + " cm</text>");
E.push('<text x="20" y="' + (v - 9) + '">dormente ' + j(x, 0) + " × " + j(t.bd, 0) + " × " + j(z, 0) + " cm a cada " + j(t.a, 0) + " cm · tensão no trilho " + j(t.z.sigma, 0) + " kgf/cm²</text></svg>");
return E.join("");
}
function q(s) { return [{ titulo: "Seção transversal da via na curva", svg: p(s) }]; }
var r = { VERSAO: 1, TRILHOS: e, BITOLAS: f, calcular: n, davis: k, zimmermann: l, talbot: m, cena: o, figuras: q };
a.Ferrovia = r;
if (typeof module !== "undefined" && module.exports) module.exports = r;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
