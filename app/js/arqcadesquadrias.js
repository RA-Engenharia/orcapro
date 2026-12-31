/*RA:852d8eefe69d50dfcc79f0a298b5649c:50b79b206a734f119d5da42b7ac6414b*/
(function (a) {
"use strict";
function b(w, x) {
if (a[w]) return a[w];
if (typeof require === "function") { try { return require(x); } catch (y) { } }
return null;
}
function c() { return b("ArqDesenho", "./arqdesenho.js"); }
function d() { return b("ArqQuadros", "./arqquadros.js"); }
function e(w) { return Array.isArray(w) ? w : []; }
function f(w) { return w == null ? "" : String(w); }
function g(w, x) { w = parseFloat(w); return isFinite(w) ? w : x; }
function h(w) { return (Math.round(w * 1000) / 1000).toString(); }
var i = "#c00000";
var j = { escalas: [25, 50], colPlanta: 60, colCorte: 60, colVista: 100, passoCol: 6 };
function k(w) {
return e(w && w.esquadrias).filter(function (x) { return g(x.qtd && x.qtd.novo, 0) + g(x.qtd && x.qtd.existente, 0) > 0; });
}
function l(w) { return g(w.qtd && w.qtd.novo, 0) + g(w.qtd && w.qtd.existente, 0); }
function m(w) { return (w < 10 ? "0" : "") + w; }
function n(w) { return String(Math.round(g(w, 0) * 100)); }
function o(w, x) {
var y = f(w.nome).toUpperCase(), z = w.folha || w;
return [w.cod, m(l(w)), x ? y + " - " + x.toUpperCase() : { t: y + " - ABERTURA: informe", cor: i },
f(w.material) ? f(w.material).toUpperCase() : { t: "informe", cor: i }, { t: "informe", cor: i }, n(z.altura), n(z.largura), w.tipo === "janela" ? n(w.peitoril) : "-"];
}
function p(w, x, y, z, A, B, C) {
w.add('<circle cx="' + h(x) + '" cy="' + h(y) + '" r="0.7" fill="#000" stroke="none" data-cam="ARQ-SIMBOLO"/>');
w.linha(x, y, z, A, "CAD-CHAMADA");
w.texto(z + 1.2, A + 0.9, B, w.E.T.nota, C ? { cor: C } : {});
}
function q(w) { return (Math.round(w * 100) / 100).toFixed(2).replace(".", ","); }
function r(w, x, y) {
var z = {}, A = [], B = {};
e(w && w.paredes).forEach(function (C) { z[C.id] = C; });
e(w && w.vaos).forEach(function (C) {
if (C.status === "demolido" || e(x.ids).indexOf(C.id) < 0) return;
var D = z[C.parede] || null, E = D ? g(D.altura, 0) : 0, F = D ? g(D.espessura, 0) : 0, G = Math.round(E * 1000) + "|" + Math.round(F * 1000), H = B[G];
if (!H) { H = B[G] = { alt: E > 0 ? E : 0, esp: F > 0 ? F : 0, par: D, n: 0 }; A.push(H); }
H.n++;
});
if (!A.length) A.push({ alt: y ? Math.max(0, g(y.altura, 0)) : 0, esp: y ? Math.max(0, g(y.espessura, 0)) : 0, par: y || null, n: 0 });
A.sort(function (C, D) { return ((C.alt || 1e9) - (D.alt || 1e9)) || ((C.esp || 1e9) - (D.esp || 1e9)); });
return A;
}
function s(w, x) {
if (x) return w.temEsp ? " (PAREDE " + Math.round(w.esp * 100) + " cm)" : " (PAREDE: informe)";
return w.temAlt ? " (PAREDE H = " + Math.round(w.altReal * 100) + " cm)" : " (PAREDE: informe)";
}
function t(w, x, y) {
if (x.tipo !== "porta" || /correr/i.test(String(y || "") + " " + f(x.famId) + " " + f(x.nome))) return { txt: "", falta: !y };
var z = 0, A = 0, B = 0;
e(w && w.vaos).forEach(function (H) {
if (H.status === "demolido" || e(x.ids).indexOf(H.id) < 0) return;
z++; if (H.abreFora) A++; if (H.maoDireita) B++;
});
if (!z) return { txt: "; mão e sentido: informe", falta: true };
var C = z - A, D = z - B, E = z === 1 ? "ABRE" : "ABREM";
var F = !A ? E + " PARA DENTRO" : (!C ? E + " PARA FORA" : C + " PARA DENTRO E " + A + " PARA FORA");
var G = !B ? "MÃO ESQUERDA" : (!D ? "MÃO DIREITA" : D + " MÃO ESQUERDA E " + B + " MÃO DIREITA");
return { txt: "; NO MODELO, " + (z === 1 ? "O VÃO " : "OS " + z + " VÃOS ") + F + ", " + G + " (A MÃO DE CADA VÃO ESTÁ NA PLANTA)", falta: false };
}
function u(w, x, y, z) {
var A = w.A, B = c(), C = x.E.T, D = w.avisos, E = w.def && w.def.numero, F = z.paredeDoVao(w.dados, y), G = z.tipoAbertura(y);
var H = F ? g(F.espessura, 0.15) : 0.15, I = y.tipo === "janela" ? g(y.peitoril, 0) : 0, J = g(y.altura, 2.1), K = g(y.largura, 0.8), L = r(w.dados, y, F), M = L.length;
var N = 0, O = H, P = A.x + 2, Q = A.w - 4, R = A.y + 2;
L.forEach(function (Ba) {
Ba.altReal = Ba.alt; Ba.temAlt = Ba.altReal > 0; Ba.extGraf = Ba.temAlt ? 0 : 0.3; Ba.wallH = Math.max(Ba.altReal, I + J); Ba.hDes = Ba.wallH + Ba.extGraf; Ba.temEsp = Ba.esp > 0; Ba.t = Ba.temEsp ? Ba.esp : 0.15;
N = Math.max(N, Ba.hDes); O = Math.max(O, Ba.t);
if (Ba.temAlt && Ba.altReal < I + J - 0.005) D.push("Página " + (w.def && w.def.numero) + " (" + y.cod + "): a parede do modelo (" + h(Ba.altReal) + " m) é mais baixa que o vão (" + h(I + J) + " m): conferir.");
});
var S = d(), T = [{ t: "ITEM", f: 0.9 }, { t: "QTD", f: 0.7 }, { t: "ESPECIFICAÇÃO", f: 4.2, al: "E" }, { t: "MATERIAL", f: 2, al: "E" }, { t: "FERRAGEM", f: 1.4, al: "E" }, { t: "ALTURA (cm)", f: 1.2 }, { t: "LARGURA (cm)", f: 1.2 }, { t: "PEITORIL (cm)", f: 1.2 }];
var U = S.tabela(x, P, R, Q, "QUADRO DE ESQUADRIAS", T, [o(y, G)]);
R += U.h + 6;
var V = L.some(function (Ba) { return Ba.alt !== L[0].alt; }), W = L.some(function (Ba, Ca) { return L.some(function (Da, Ea) { return Ca !== Ea && Da.alt === Ba.alt; }); });
var X = j.escalas[j.escalas.length - 1], Y = 20, Z, _;
for (Z = 0; Z < j.escalas.length; Z++) {
var $ = 1000 / j.escalas[Z], aa = Math.max(j.colPlanta, K * $ + 30), ba = Math.max(j.colCorte, O * $ + 44), ca = Math.max(j.colVista, K * $ + 62);
if (aa + M * ba + ca + (M + 1) * j.passoCol <= Q && (I + J) * $ + (N - I - J) * $ + 40 <= A.y + A.h - R - 30) { X = j.escalas[Z]; Y = $; _ = [aa, ba, ca]; break; }
}
if (!_) { Y = 1000 / X; _ = [Math.max(j.colPlanta, K * Y + 30), Math.max(j.colCorte, O * Y + 44), Math.max(j.colVista, K * Y + 62)]; D.push("Página " + E + " (" + y.cod + "): a esquadria não cabe em 1:25 nem em 1:50 nesta folha."); }
var da = [P], ea = 0, fa = "1:" + X, ga = ["PLANTA - " + y.cod];
L.forEach(function (Ba, Ca) { da.push(P + _[0] + j.passoCol + Ca * (_[1] + j.passoCol)); ga.push("CORTE AA - " + y.cod); });
da.push(P + _[0] + M * _[1] + (M + 1) * j.passoCol); ga.push("VISTA - " + y.cod);
var ha = da[da.length - 1];
ga.forEach(function (Ba, Ca) { ea = Math.max(ea, B.titulo(x, da[Ca] + 2, R, Ba, fa, Ca + 1)); });
if (M > 1) L.forEach(function (Ba, Ca) { x.texto(da[1 + Ca] + 2, R + ea + 3.4, s(Ba, W).replace(/^ /, ""), C.nota * 1.15, { peso: 0.2 }); });
if (W && V) L.forEach(function (Ba, Ca) { x.texto(da[1 + Ca] + 2, R + ea + 7.6, Ba.temAlt ? "PAREDE H = " + n(Ba.altReal) + " cm" : "ALTURA DA PAREDE: informe", C.nota * 0.9, Ba.temAlt ? {} : { cor: i }); });
var ia = R + ea + (W && V ? 13 : (M > 1 ? 9 : 6)), ja = ia + 12 + N * Y + 6;
var ka = da[0] + _[0] / 2, la = ia + 22, ma = Math.max(2.4, H * Y);
z.simboloPlanta(x, y, ka, la, H, Y);
x.cota(ka - K * Y / 2, la - 4.5, ka + K * Y / 2, la - 4.5, 0, B.cotaTxt(+y.largura), { desde: [false, false], semExt: true });
x.texto(ka, la - 12, "EXTERNO", C.nota, { al: "C" });
var na = la + ma + (y.tipo === "porta" ? K * Y + 7 : 8);
x.texto(ka, na, "INTERNO", C.nota, { al: "C" });
var oa = ka + K * Y / 2 + 14;
x.linha(oa, la - 7, oa, la + ma + 7, "ARQ-FINA");
x.texto(oa, la - 8, "A", C.nota, { al: "C", negrito: true }); x.texto(oa, la + ma + 11, "A", C.nota, { al: "C", negrito: true });
var pa = t(w.dados, y, G), qa = b("AcoPranchas", "./acopranchas.js"), ra = "SENTIDO DE ABERTURA: " + (G ? G.toUpperCase() + " (símbolo típico)" : "informe") + pa.txt, sa = qa && qa.quebrar ? qa.quebrar(ra, C.nota * 0.9, Math.max(30, da[1] - da[0] - 6)) : [ra];
sa.forEach(function (Ba, Ca) { x.texto(da[0] + 2, na + 9 + Ca * C.nota * 1.4, Ba, C.nota * 0.9, pa.falta ? { cor: i } : {}); });
var ta = z.pocheCor || "#8a8a8a", ua = ja - (I + J) * Y, va = ja - I * Y;
L.forEach(function (Ba, Ca) {
var Da = da[1 + Ca] + _[1] / 2 - 8, Ea = Math.max(4, Ba.t * Y), Fa = Da - Ea / 2, Ga = ja - Ba.hDes * Y, Ha = Ba.wallH, Ia = Ba.extGraf, Ja = Ba.temAlt;
function Ka(Pa, Qa) { if (Qa - Pa < 0.2) return; x.fundo(Fa, Pa, Ea, Qa - Pa, ta); x.ret(Fa, Pa, Ea, Qa - Pa, "ARQ-PAREDE"); }
Ka(Ga, ua); if (I > 0.005) Ka(va, ja);
if (Ia > 0) {
var La = Fa - 1.5, Ma = Ea + 3, Na;
x.fundo(Fa - 1, Ga - 1.6, Ea + 2, 3.2, "#fff");
for (Na = 0; Na < 4; Na++) x.linha(La + Ma * Na / 4, Ga + (Na % 2 ? 1.2 : -1.2), La + Ma * (Na + 1) / 4, Ga + (Na % 2 ? -1.2 : 1.2), "ARQ-FINA");
}
x.linha(Fa - 8, ja, Fa + Ea + 8, ja, "ARQ-TERRENO");
x.ret(Da - 0.7, ua, 1.4, va - ua, "ARQ-VAO");
x.texto(Da - Ea / 2 - 2, Ga - 4, "EXTERNO", C.nota, { al: "D" }); x.texto(Da + Ea / 2 + 2, Ga - 4, "INTERNO", C.nota);
var Oa = Fa + Ea + 6;
if (I > 0.005) x.cota(Oa, ja, Oa, va, 0, B.cotaTxt(I), { desde: [false, false], semExt: true });
x.cota(Oa, va, Oa, ua, 0, B.cotaTxt(+y.altura), { desde: [false, false], semExt: true });
if (Ja && Ha - I - J > 0.02) x.cota(Oa, ua, Oa, Ga, 0, B.cotaTxt(Ha - I - J), { desde: [false, false], semExt: true });
if (!Ja) x.texto(Oa + 1.5, (ua + Ga) / 2, "ALTURA DA PAREDE: informe", C.nota * 0.9, { cor: i });
if (Ba.temEsp) x.cota(Fa, Ga - 8.5, Fa + Ea, Ga - 8.5, 0, B.cotaTxt(Ba.t), { desde: [false, false], semExt: true });
else x.texto(Fa, Ga - 8.5, "ESPESSURA DA PAREDE: informe", C.nota * 0.9, { cor: i });
});
var wa = ha + 18 + K * Y / 2;
z.elevacao(x, y, wa, ja, Y);
var xa = wa + K * Y / 2, ya = ja - I * Y, za = ya - J * Y;
p(x, xa - 2.5, za + 3, xa + 12, za - 6, "ESQUADRIA: " + (f(y.material) ? f(y.material).toUpperCase() : "informe"), f(y.material) ? null : i);
p(x, xa - 2.5, (za + ya) / 2, xa + 12, (za + ya) / 2 - 1, "ABERTURA: " + (G ? G.toUpperCase() : "informe"), G ? null : i);
p(x, xa - 2.5, ya - 3, xa + 12, ya + 4, "FERRAGEM: informe", i);
var Aa = ja + 22;
x.texto(P, Aa, "NOTAS", C.tabelaCab, { peso: 0.2 });
[y.folha ? "1- No quadro, a medida da folha da porta em centímetros; nas cotas (sem unidade), a do vão da parede: " + n(y.largura) + " x " + n(y.altura) + ". Conferir no local antes de pedir a esquadria."
: "1- Medidas do vão em centímetros, nas cotas (sem unidade) e no quadro; conferir no local antes de pedir a esquadria.",
"2- Ferragem, vidro e acabamento: o modelo não traz; informar antes de emitir (em vermelho).",
"3- A planta desta folha mostra o símbolo típico; a mão e o sentido de cada vão estão na planta do pavimento."].concat(M > 1 ? ["4- Esta sigla está em paredes de " + (V ? "alturas" + (W ? " e espessuras" : "") : "espessuras") + " diferentes: um corte para cada " + (V ? "altura" + (W ? " e espessura" : "") : "espessura") + ". " + L.map(function (Ba) { return Ba.temAlt ? "Parede " + q(Ba.altReal) + " m" + (W ? ", esp. " + (Ba.temEsp ? q(Ba.esp) + " m" : "informe") : "") + ": " + q(Math.max(0, Ba.wallH - I - J)) + " m acima do vão (" + Ba.n + " un)" : "Parede sem altura no modelo: informe (" + Ba.n + " un)"; }).join("; ") + "."] : []).forEach(function (Ba, Ca) { x.texto(P, Aa + 5 + Ca * C.nota * 1.5, Ba, C.nota); });
return { escala: fa };
}
var v = { VERSAO: 1, K: j, itens: k, linhaQuadro: o, desenhar: u, qtdDe: l, tituloParede: s, gruposDeParede: r };
a.ArqCadEsquadrias = v;
if (typeof module !== "undefined" && module.exports) module.exports = v;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
