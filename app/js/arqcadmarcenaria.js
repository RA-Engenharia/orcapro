/*RA:ab4e69c395fa4f65240b7d166ceebbc5:8fadcb5c562292bc6a4b2da9bcec0cb1*/
(function (a) {
"use strict";
function b(y, z) {
if (a[y]) return a[y];
if (typeof require === "function") { try { return require(z); } catch (A) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("AcoPranchas", "./acopranchas.js"); }
function e() { return b("ArqQuadros", "./arqquadros.js"); }
function f() { return b("ArqGeo", "./arqgeo.js"); }
function g() { return b("Marcenaria", "./marcenaria.js"); }
function h(y) { return Array.isArray(y) ? y : []; }
function i(y) { return y == null ? "" : String(y); }
function j(y, z) { y = parseFloat(y); return isFinite(y) ? y : z; }
function k(y) { return (Math.round(y * 1000) / 1000).toString(); }
var l = "#c00000", m = [20, 25, 50], n = "#ffffff", o = "#c8c8c8";
function p(y) { var z = g(); return !!(z && z.FamiliasMarcenaria && z.FamiliasMarcenaria.ehMarcenaria(y)); }
function q(y) {
var z = g(), A = f(), B = [];
if (!z) return B;
h(y && y.moveis).forEach(function (C) {
if (C.status === "demolido" || !p(C.famId) || !h(C.pecas).length) return;
var D = null, E = null;
try { D = z.moduloDeValores(C.valores || {}); E = z.projeto([D]); } catch (H) { D = null; }
if (!D || !E || !E.modulos.length) return;
var F = "";
h(y.ambientes).forEach(function (H) { if (!F && H.status !== "demolido" && H.pav === C.pav && h(H.pts).length >= 3 && A.pontoEmPol([C.x, C.z], H.pts)) F = i(H.nome).toUpperCase(); });
var G = B.length + 1;
B.push({ id: "marc-" + C.id, rotulo: "M" + G, m: C, mod: D, pj: E, ambiente: F, nome: i(E.modulos[0].nome) || i(C.nome) });
});
return B;
}
function r(y) {
return h(y.pecas).map(function (z) { return { x0: z.x0, x1: z.x1, y0: z.y0, y1: z.y1, z0: z.z0, z1: z.z1, mat: i(z.mat) }; }).filter(function (z) { return isFinite(z.x0 + z.x1 + z.y0 + z.y1 + z.z0 + z.z1); });
}
function s(y) {
var z = { x0: Infinity, x1: -Infinity, y0: Infinity, y1: -Infinity, z0: Infinity, z1: -Infinity };
y.forEach(function (A) { z.x0 = Math.min(z.x0, A.x0); z.x1 = Math.max(z.x1, A.x1); z.y0 = Math.min(z.y0, A.y0); z.y1 = Math.max(z.y1, A.y1); z.z0 = Math.min(z.z0, A.z0); z.z1 = Math.max(z.z1, A.z1); });
return z;
}
function t(y, z, A, B, C, D, E) {
var F = s(z), G = z.slice();
function H(K) { return D === "f" ? K.z1 : (D === "l" ? K.x1 : K.y1); }
G.sort(function (K, L) { return H(K) - H(L); });
var I = { x: A, y: B, w: 0, h: 0, E: F };
function J(K) {
var L, M, N, O;
if (D === "f") { L = K.x0; M = K.x1; N = F.y1 - K.y1; O = F.y1 - K.y0; }
else if (D === "l") { L = F.z1 - K.z1; M = F.z1 - K.z0; N = F.y1 - K.y1; O = F.y1 - K.y0; }
else { L = K.x0 - F.x0; M = K.x1 - F.x0; N = K.z0 - F.z0; O = K.z1 - F.z0; }
if (D === "f") { L -= F.x0; M -= F.x0; }
return { x: A + L * C, y: B + N * C, w: (M - L) * C, h: (O - N) * C };
}
G.forEach(function (K) {
var L = K, M = false;
if (E && E.eixo === D) {
if (D === "l") {
if (K.x0 >= E.v) return;
if (K.x1 > E.v) { M = true; L = { x0: K.x0, x1: E.v, y0: K.y0, y1: K.y1, z0: K.z0, z1: K.z1 }; }
} else if (D === "p") {
if (K.y0 >= E.v) return;
if (K.y1 > E.v) { M = true; L = { x0: K.x0, x1: K.x1, y0: K.y0, y1: E.v, z0: K.z0, z1: K.z1 }; }
}
}
var N = J(L);
if (N.w < 0.05 || N.h < 0.05) return;
y.fundo(N.x, N.y, N.w, N.h, M ? o : n); y.ret(N.x, N.y, N.w, N.h, M ? "ARQ-PAREDE" : "ARQ-FINA");
});
if (D === "f") { I.w = (F.x1 - F.x0) * C; I.h = (F.y1 - F.y0) * C; }
else if (D === "l") { I.w = (F.z1 - F.z0) * C; I.h = (F.y1 - F.y0) * C; }
else { I.w = (F.x1 - F.x0) * C; I.h = (F.z1 - F.z0) * C; }
return I;
}
function u(y, z) {
var A = [z.y0, z.y1];
y.forEach(function (C) {
var D = C.y1 - C.y0, E = C.x1 - C.x0;
if (D > 0.002 && D <= 0.03 && E > 0.25 * (z.x1 - z.x0) && C.y0 > z.y0 + 0.02 && C.y1 < z.y1 - 0.02) A.push(Math.round(C.y0 * 1000) / 1000);
});
A.sort(function (C, D) { return C - D; });
var B = []; A.forEach(function (C) { if (!B.length || C - B[B.length - 1] > 0.004) B.push(C); });
return B;
}
function v(y, z, A, B, C, D, E, F) {
y.add('<circle cx="' + k(z) + '" cy="' + k(A) + '" r="0.7" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
y.linha(z, A, B, C, "CAD-CHAMADA");
d().quebrar(D, y.E.T.nota, F || 40).forEach(function (G, H) { y.texto(B + 1.2, C + 0.9 + H * y.E.T.nota * 1.3, G, y.E.T.nota, E ? { cor: E } : {}); });
}
function w(y, z, A, B) {
var C = y.A, D = c(), E = z.E.T, F = y.avisos, G = y.def && y.def.numero, H = r(A.m), I = s(H), J = A.mod, K = A.pj, L = K.modulos[0];
var M = Math.round(C.w * 0.70), N = C.x + 2, O = C.y + 2, P, Q = m[m.length - 1], R = false, S = 12, T = 42;
var U = I.x1 - I.x0, V = I.y1 - I.y0, W = I.z1 - I.z0;
for (P = 0; P < m.length && !R; P++) {
var X = 1000 / m[P];
if (U * X + T + W * X + 104 <= M && S + V * X + 10 + S + W * X + 12 <= C.h - 6) { Q = m[P]; R = true; }
}
if (!R) F.push("Página " + G + " (" + A.rotulo + "): o móvel não cabe em 1:20, 1:25 nem 1:50 nesta folha.");
var Y = 1000 / Q, Z = "1:" + Q;
var _ = N + 12, $ = D.titulo(z, N + 2, O, "VISTA 1", Z, 1), aa = O + $ + 4;
var ba = t(z, H, _, aa, Y, "f");
D.cotaTxt && z.cota(_, aa + ba.h + 5, _ + ba.w, aa + ba.h + 5, 0, D.cotaTxt(U), { desde: [false, false], semExt: true });
z.cota(_ - 5, aa + ba.h, _ - 5, aa, 0, D.cotaTxt(V), { desde: [false, false], semExt: true });
var ca = _ + ba.w + 6, da = aa + 6;
var ea = H.filter(function (Za) { return Za.z1 >= I.z1 - 0.001 && (Za.x1 - Za.x0) < U - 0.01 || (Za.z1 >= I.z1 - 0.001 && (Za.y1 - Za.y0) > 0.15 && (Za.y1 - Za.y0) < V - 0.02); })[0];
var fa = ea ? ea.mat : i(J.chapaFrente), ga = i(J.puxador);
var ha = j(J.portas, 0), ia = j(J.gavetas, 0), ja = ha + ia > 0;
var ka = ea ? _ + ((ea.x0 + ea.x1) / 2 - I.x0) * Y : _ + ba.w / 2, la = ea ? aa + (I.y1 - (ea.y0 + ea.y1) / 2) * Y : aa + ba.h / 2;
var ma = h(K.ferragens).filter(function (Za) { return Za.id === "dobradica"; })[0], na = h(K.ferragens).filter(function (Za) { return /corredi/.test(i(Za.id)); })[0];
if (ja) {
v(z, ka, la - 4, ca, da, "FRENTE: " + (fa ? fa.toUpperCase() : "informe"), fa ? null : l);
if (ga && ga !== "nenhum" && ga !== "sem") v(z, ka + (ea ? ((ea.x1 - ea.x0) / 2 - 0.05) * Y * (i(J.abertura).indexOf("esq") >= 0 ? -1 : 1) * -1 : 0), la + 2, ca, da + 11, "PUXADOR: " + ga.toUpperCase() + (j(J.entreFuros, 0) ? " " + Math.round(j(J.entreFuros, 0)) + " MM" : ""), null);
else v(z, ka, la + 2, ca, da + 11, "PUXADOR: informe", l);
v(z, ka, la + 8, ca, da + 22, "FERRAGEM: " + (ma ? "DOBRADIÇA CANECO 35 MM" : (na ? "CORREDIÇA" : "informe")), ma || na ? null : l);
} else {
v(z, _ + ba.w / 2, aa + ba.h / 2, ca, da, "FRENTE: SEM PORTA/GAVETA NESTE MÓDULO", null);
}
var oa = ca + T + 6, pa = D.titulo(z, oa - 2, O, "VISTA 2", Z, 2);
var qa = t(z, H, oa + 4, aa, Y, "l");
z.cota(oa + 4, aa + qa.h + 5, oa + 4 + qa.w, aa + qa.h + 5, 0, D.cotaTxt(W), { desde: [false, false], semExt: true });
var ra = Math.max(oa + 4 + qa.w + 22, oa + 50), sa = D.titulo(z, ra - 6, O, "CORTE AA", Z, 3);
var ta = t(z, H, ra, aa, Y, "l", { eixo: "l", v: (I.x0 + I.x1) / 2 });
z.cota(ra, aa + ta.h + 5, ra + ta.w, aa + ta.h + 5, 0, D.cotaTxt(W), { desde: [false, false], semExt: true });
var ua = u(H, I);
for (P = 0; P + 1 < ua.length; P++) z.cota(ra + ta.w + 4, aa + (I.y1 - ua[P]) * Y, ra + ta.w + 4, aa + (I.y1 - ua[P + 1]) * Y, 0, D.cotaTxt(ua[P + 1] - ua[P]), { desde: [false, false], semExt: true });
var va = aa + ba.h + 5 + S, wa = D.titulo(z, N + 2, va, "PLANTA BAIXA", Z, 4), xa = va + wa + 4;
var ya = t(z, H, _, xa, Y, "p", { eixo: "p", v: (I.y0 + I.y1) / 2 });
z.cota(_, xa + ya.h + 5, _ + ya.w, xa + ya.h + 5, 0, D.cotaTxt(U), { desde: [false, false], semExt: true });
z.cota(_ - 5, xa + ya.h, _ - 5, xa, 0, D.cotaTxt(W), { desde: [false, false], semExt: true });
z.texto(_ + ya.w + 4, xa + 4, "CORTE EM H/2 (" + D.cotaTxt((I.y0 + I.y1) / 2) + "); FRENTE PARA BAIXO", E.nota * 0.9);
z.texto(_ + ya.w + 4, xa + 4 + E.nota * 1.4, "CORTE AA PASSA PELO EIXO DO MÓVEL", E.nota * 0.9);
var za = C.x + M + 4, Aa = C.w - M - 8, Ba = C.y + 2, Ca = Math.round(C.h * 0.27);
var Da = D.titulo(z, za, Ba, "IMAGEM 3D - " + A.rotulo, "SEM ESCALA", 5), Ea = Ba + Da + 2, Fa = Ca - Da - 2, Ga = null;
if (B && B.temFoto) {
var Ha = A.m.pts ? f().bbox(A.m.pts) : [A.m.x - 1, A.m.z - 1, A.m.x + 1, A.m.z + 1], Ia = { x0: Ha[0] - 0.4, z0: Ha[1] - 0.4, x1: Ha[2] + 0.4, z1: Ha[3] + 0.4, y0: j(A.m.h0, 0) - 0.05, y1: j(A.m.h1, 2) + 0.3 };
Ga = B.fotoDe("marc-" + A.m.id, B.argsIso(Ia, 45));
}
if (Ga) {
var Ja = Math.min(Aa, Fa * Ga.w / Ga.h), Ka = Ja * Ga.h / Ga.w;
z.add('<image data-im="' + Ga.key + '" x="' + k(za) + '" y="' + k(Ea) + '" width="' + k(Ja) + '" height="' + k(Ka) + '" preserveAspectRatio="none" href="' + Ga.href + '"/>'); z.ret(za, Ea, Ja, Ka, "ARQ-FINA");
} else {
z.ret(za, Ea, Aa, Fa, "ARQ-FINA");
var La = d().quebrar("IMAGEM 3D DO MÓVEL: ABRA O MODELO NO BIM PARA GERAR (A FOTO SAI DA PRÓPRIA CENA 3D; NADA É DESENHADO POR FORA)", E.nota, Aa - 6), Ma = Ea + Fa / 2 - (La.length - 1) * E.nota * 0.7;
La.forEach(function (Za, _a) { z.texto(za + Aa / 2, Ma + _a * E.nota * 1.4, Za, E.nota, { al: "C", cor: l }); });
F.push("Página " + G + " (" + A.rotulo + "): a imagem 3D do móvel não saiu — o 3D do BIM não está aberto.");
}
var Na = e(), Oa = Ba + Ca + 6, Pa = { t: "informe", cor: l };
var Qa = "", Ra = "", Sa = "";
h(L.pecas).forEach(function (Za) { if (Za.grupo === "caixa" && !Qa) Qa = i(Za.material); else if (Za.grupo === "fundo" && !Ra) Ra = i(Za.material); else if (Za.grupo === "rodape" && !Sa) Sa = i(Za.material); });
var Ta = Na.tabela(z, za, Oa, Aa, "MARCENARIA", [{ t: "CÓD", f: 0.8, al: "C" }, { t: "LEGENDA", f: 2.6, al: "E" }, { t: "QTD", f: 0.7, al: "C" }, { t: "L x A x P (CM)", f: 2, al: "C" }, { t: "AMBIENTE", f: 1.6, al: "E" }],
[[A.rotulo, i(A.nome).toUpperCase(), "01", D.cotaTxt(U) + " x " + D.cotaTxt(V) + " x " + D.cotaTxt(W), A.ambiente || Pa]]);
var Ua = [["A", "CAIXA", Qa ? Qa.toUpperCase() : Pa, Pa]];
if (fa && ja) Ua.push(["B", "FRENTES", fa.toUpperCase(), Pa]);
if (Ra) Ua.push(["C", "FUNDO", Ra.toUpperCase(), Pa]);
if (Sa) Ua.push(["D", "RODAPÉ", Sa.toUpperCase(), Pa]);
var Va = Na.tabela(z, za, Oa + Ta.h + 5, Aa, "LEGENDA DE ACABAMENTO", [{ t: "LEG", f: 0.6, al: "C" }, { t: "ELEMENTO", f: 1.4, al: "E" }, { t: "MATERIAL", f: 3, al: "E" }, { t: "LACA / COR", f: 1.6, al: "E" }], Ua);
var Wa = h(K.ferragens).map(function (Za) { return [i(Za.nome).toUpperCase(), { t: String(Za.quantidade).replace(".", ","), al: "C" }, i(Za.unidade)]; });
var Xa = Na.tabela(z, za, Oa + Ta.h + 5 + Va.h + 5, Aa, "FERRAGENS", [{ t: "DESCRIÇÃO", f: 5.2, al: "E" }, { t: "QTD", f: 0.8, al: "C" }, { t: "UN", f: 0.5, al: "C" }], Wa.length ? Wa : [[Pa, "", ""]]);
var Ya = Oa + Ta.h + 5 + Va.h + 5 + Xa.h + E.nota * 2.4;
["Cotas em centímetros, sem unidade. Conferir os vãos e as instalações na obra antes de cortar.", "Laca/cor e brilho: o modelo não os carrega; informar antes de liberar a produção.", "Tampo, fundo e peças serradas conforme a lista de corte da marcenaria."].forEach(function (Za) {
d().quebrar(Za, E.nota * 0.9, Aa).forEach(function (_a) { if (Ya < C.y + C.h - 1) { z.texto(za, Ya, _a, E.nota * 0.9); Ya += E.nota * 1.4; } });
});
h(K.avisos).forEach(function (Za) { F.push("Página " + G + " (" + A.rotulo + "): " + i(Za)); });
F.push("Página " + G + " (" + A.rotulo + "): laca/cor das peças, local exato do puxador e sentido de abertura não vêm do modelo: ficam como 'informe' ou nota.");
return { escala: Z, niveis: ua.length };
}
var x = { VERSAO: 1, ESCALAS: m, moveis: q, desenhar: w, caixas: r, niveis: u };
a.ArqCadMarcenaria = x;
if (typeof module !== "undefined" && module.exports) module.exports = x;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
