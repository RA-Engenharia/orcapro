/*RA:86a57caaf374a921820a5994d671ef86:3bed78063e0a60ec2d2c571b688d6a39*/
(function (a, b) {
if (typeof module !== "undefined" && module.exports) module.exports = b(require("./prancha.js"), require("./blocokpranchas.js"), require("./marmoraria.js"));
else a.MarmorariaPranchas = b(a.Prancha, a.BlocokPranchas, a.Marmoraria);
})(typeof self !== "undefined" ? self : this, function (a, b, c) {
"use strict";
function d(w) { return w == null ? "" : String(w); }
function e(w, x) { var y = +w; return isFinite(y) ? y : (x == null ? 0 : x); }
function f(w) { return Array.isArray(w) ? w : []; }
function g(w) { return Math.round(w * 1000); }
function h(w, x) { var y = Math.pow(10, x == null ? 2 : x); return (Math.round(w * y) / y).toFixed(x == null ? 2 : x).replace(".", ","); }
function i(w) { return (w < 10 ? "0" : "") + w; }
var j = b.PADRAO.textos, k = [10, 15, 20, 25, 50];
var l = { sobrepor: "FURO P/ CUBA DE SOBREPOR", embutir: "FURO P/ CUBA DE EMBUTIR", undermount: "CORTE C/ BORDA POLIDA (CUBA POR BAIXO)", semi_encaixe: "ENTALHE P/ SEMI-ENCAIXE", esculpida: "REBAIXO ESCULPIDO", tanque: "FURO P/ TANQUE" };
function m(w, x, y, z, A, B) {
if (b.larg(B, j.cota) <= Math.abs(y - x) - 1) return w.cotaH(x, y, z, A, B);
var C = w.cotaH(x, y, z, A, ""); w.texto(Math.max(x, y) + 1.2, z - b.PADRAO.cotas.textoFolga, B, j.cota, "EST-COTA", { al: "E", g: C }); return C;
}
function n(w, x, y, z, A, B) {
if (b.larg(B, j.cota) <= Math.abs(y - x) - 1) return w.cotaV(x, y, z, A, B);
var C = w.cotaV(x, y, z, A, ""); w.texto(z - 1.2, (x + y) / 2 + j.cota * 0.35, B, j.cota, "EST-COTA", { al: "D", g: C }); return C;
}
function o(w, x, y, z, A) {
var B = 1000 / A, C = x.L * B, D = x.P * B, E = w.novoGrupo("pl");
function F(W) { return y + W * B; } function G(W) { return z + D - W * B; }
w.ret(y, z, C, D, "EST-FORMA-CORTE");
if (x.rodabanca.h > 0 && x.rodabanca.lados.fundo) w.linha(y, z + x.e * B, y + C, z + x.e * B, "EST-OCULTA");
if (x.rodabanca.h > 0 && x.rodabanca.lados.esq) w.linha(y + x.e * B, z, y + x.e * B, z + D, "EST-OCULTA");
if (x.rodabanca.h > 0 && x.rodabanca.lados.dir) w.linha(y + C - x.e * B, z, y + C - x.e * B, z + D, "EST-OCULTA");
if (x.saia.h > 0) w.linha(y, z + D - x.e * B, y + C, z + D - x.e * B, "EST-OCULTA");
var H = [0, x.L], I = [0, x.P], J = [], K = [], L = [];
x.cubas.forEach(function (W) {
var X = W.rec, Y = W.xL, Z = W.zFrente;
if (W.instalacao !== "apoio") {
var _ = c.contorno(X, 40).map(function (ga) { return [F(Y + ga[0]), G(Z - ga[1])]; });
if (W.instalacao === "semi_encaixe") { var $ = F(Y - X.L / 2), aa = F(Y + X.L / 2), ba = G(X.P); w.poli([[$, z + D], [$, ba], [aa, ba], [aa, z + D]], "EST-FORMA-CORTE", false); }
else w.poli(_, "EST-FORMA-CORTE", true);
if (W.instalacao === "undermount" || W.instalacao === "esculpida") {
var ca = c.contorno({ forma: X.forma, L: W.ext.L, P: W.ext.P, raio: X.raio }, 40).map(function (ga) { return [F(Y + ga[0]), G(Z - ga[1])]; });
w.poli(ca, "EST-OCULTA", true);
}
var da = g(Y - X.L / 2) / 1000, ea = g(Z - X.P / 2) / 1000;
H.push(da, da + g(X.L) / 1000);
if (W.instalacao !== "semi_encaixe") I.push(ea, ea + g(X.P) / 1000); else I.push(X.P);
L.push({ x: F(Y), y: G(Z), w: X.L * B, h: X.P * B, linhas: ["R" + (W.i + 1)],
nota: "R" + (W.i + 1) + ": " + (l[W.instalacao] || "RECORTE") + " " + g(X.L) + " x " + g(X.P) + (X.raio > 0.002 && X.forma === "retangular" ? " R" + g(X.raio) : "") + (X.forma !== "retangular" ? " (" + X.forma.toUpperCase() + ")" : "") + " - " + (X.fonte === "fabricante" ? "GABARITO DO FABRICANTE" : (X.fonte === "loja" ? "GABARITO DA FICHA (LOJA)" : "A CONFERIR NA CUBA")) });
} else {
var fa = c.contorno({ forma: W.cat.formato === "retangular" ? "retangular" : "oval", L: W.ext.L, P: W.ext.P, raio: 0.02 }, 40).map(function (ga) { return [F(Y + ga[0]), G(Z - ga[1])]; });
w.poli(fa, "EST-OCULTA", true);
L.push({ x: F(Y), y: G(Z) - Math.min(W.ext.P * B / 2 - 4, 8), w: W.ext.L * B, h: W.ext.P * B * 0.45, linhas: ["C" + (W.i + 1)], nota: "C" + (W.i + 1) + ": CUBA DE APOIO " + g(W.ext.L) + " x " + g(W.ext.P) + " (PROJEÇÃO) - FURO DA VÁLVULA NO EIXO" });
}
});
x.furos.forEach(function (W) {
w.circ(F(W.xL), G(W.zFrente), Math.max(0.6, W.d * B / 2), "EST-FORMA-CORTE", false);
w.linha(F(W.xL) - W.d * B * 0.8, G(W.zFrente), F(W.xL) + W.d * B * 0.8, G(W.zFrente), "EST-EIXO"); w.linha(F(W.xL), G(W.zFrente) - W.d * B * 0.8, F(W.xL), G(W.zFrente) + W.d * B * 0.8, "EST-EIXO");
J.push(W.xL); K.push(W.zFrente);
});
function M(W) { W = W.map(function (Y) { return Math.round(Y * 1000) / 1000; }).sort(function (Y, Z) { return Y - Z; }); var X = []; W.forEach(function (Y) { if (!X.length || Y - X[X.length - 1] > 0.0005) X.push(Y); }); return X; }
H = M(H); I = M(I); J = M(J); K = M(K);
var N = z - 7;
J.forEach(function (W, X) { m(w, F(0), F(W), N - X * 7, z, String(g(W))); });
if (J.length) N -= 7 * J.length;
if (H.length > 2) { for (var O = 0; O + 1 < H.length; O++) m(w, F(H[O]), F(H[O + 1]), N, z, String(g(H[O + 1] - H[O]))); N -= 7; }
m(w, F(0), F(x.L), N, z, String(g(x.L)));
var P = N - 6;
var Q = y - 7;
K.forEach(function (W, X) { n(w, G(W), G(0), Q - X * 7, y, String(g(W))); });
if (K.length) Q -= 7 * K.length;
if (I.length > 2) { for (var R = 0; R + 1 < I.length; R++) n(w, G(I[R + 1]), G(I[R]), Q, y, String(g(I[R + 1] - I[R]))); Q -= 7; }
n(w, G(x.P), G(0), Q, y, String(g(x.P)));
var S = z + D + 6;
x.furos.forEach(function (W) {
var X = Math.max(0.6, W.d * B / 2);
if (W.tipo === "valvula") return;
w.texto(F(W.xL) + X + 1.2, G(W.zFrente) + j.nota * 0.35, "Ø" + g(W.d), j.nota, "EST-TEXTO", { al: "E" });
});
var T = x.furos.filter(function (W) { return W.tipo === "torneira"; });
if (T.length) w.texto(y, S, T.length + " FURO(S) Ø" + g(T[0].d) + " P/ TORNEIRA DE MESA, NO EIXO DA CUBA", j.nota, "EST-TEXTO", { al: "E" });
if (x.furos.some(function (W) { return W.tipo === "valvula"; })) w.texto(y, S + (T.length ? 5 : 0), "FURO DA VÁLVULA DA CUBA DE APOIO NO EIXO DA CUBA", j.nota, "EST-TEXTO", { al: "E" });
var U = (T.length ? 1 : 0) + (x.furos.some(function (W) { return W.tipo === "valvula"; }) ? 1 : 0);
L.forEach(function (W) {
var X = j.nota;
if (b.larg(W.linhas[0], X) < W.w - 2 && X < W.h - 1) w.texto(W.x, W.y + X * 0.35, W.linhas[0], X, "EST-TEXTO", { al: "C" });
});
var V = S + U * 5 + 1;
L.forEach(function (W) { w.texto(y, V, W.nota, j.nota, "EST-TEXTO", { al: "E" }); V += 5; });
return { w: C, h: D, topo: P, base: V };
}
function p(w, x, y, z, A) {
var B = 1000 / A, C = x.L * B, D = x.e * B, E = x.rodabanca.h * B, F = Math.max(x.saia.h * B, D), G = z + E;
if (E > 0 && x.rodabanca.lados.fundo) w.ret(y, z, C, E, "EST-FORMA-VISTA");
w.ret(y, G, C, D, "EST-FORMA-CORTE");
if (x.saia.h > 0) w.ret(y, G + D, C, F - D, "EST-FORMA-CORTE");
x.cubas.forEach(function (L) {
var M = y + L.xL * B, N = L.ext.L * B, O = L.ext.H * B;
if (L.instalacao === "apoio") w.ret(M - N / 2, G - O, N, O, "EST-OCULTA");
else w.ret(M - N / 2, G + (L.instalacao === "undermount" ? D : 0), N, O, "EST-OCULTA");
});
var H = y + C + 7, I;
if (E > 0) w.cotaV(z, G, H, y + C, String(g(x.rodabanca.h)));
var J = E > 0 ? H + 9 : H;
if (x.saia.h > 0) w.cotaV(G, G + F, y - 7, y, String(g(x.saia.h)));
w.texto(J + 1, G + D / 2 + j.nota * 0.35, "e = " + g(x.e), j.nota, "EST-TEXTO", { al: "E" });
var K = G + Math.max(F, Math.max.apply(null, [0].concat(x.cubas.map(function (L) { return L.instalacao === "apoio" ? 0 : L.ext.H * B + D; }))));
w.texto(y, K + 6, "TOPO DO TAMPO A " + h(x.H, 2) + " M DO PISO ACABADO", j.nota, "EST-TEXTO", { al: "E" });
return { w: C + 40, h: K + 7 - z };
}
function q(w, x, y, z) {
var A = 500, B = x.e * A, C = x.saia.h > 0 ? x.saia.h * A : 0, D = 46, E = y + D;
var F = [[y, z], [E, z], [E, z + B], [y, z + B]], G = x.borda, H = B * 0.5;
var I = [];
if (G === "Chanfro") I = [[y, z], [E - H * 0.6, z], [E, z + H * 0.6]];
else if (G === "Meia-cana" || G === "Boleado") {
var J = G === "Boleado" ? B / 2 : H * 0.8, K = E - J, L = z + J;
I = [[y, z]]; for (var M = 0; M <= 8; M++) { var N = -Math.PI / 2 + (Math.PI / 2) * M / 8; I.push([K + Math.cos(N) * J, L + Math.sin(N) * J]); }
if (G === "Boleado") for (var O = 1; O <= 8; O++) { var P = (Math.PI / 2) * O / 8; I.push([K + Math.cos(P) * J, L + Math.sin(P) * J]); }
} else I = [[y, z], [E, z]];
var Q = I[I.length - 1], R = I.slice();
if (C > 0) { R.push([E, z + C], [E - B, z + C], [E - B, z + B], [y, z + B]); w.linha(E - B, z + B, E, z, "EST-FORMA-VISTA"); }
else { if (Q[1] < z + B - 0.01) R.push([E, z + B]); R.push([y, z + B]); }
w.poli(R, "EST-FORMA-CORTE", false); w.linha(y, z, y, z + B, "EST-OCULTA");
w.hach(R.concat([[y, z + B]]), "EST-HACHURA", 1.0);
w.cotaV(z, z + B, E + 6, E, String(g(x.e)));
if (C > 0) w.cotaV(z, z + C, E + 14, E, String(g(x.saia.h)));
var S = z + Math.max(B, C) + 6;
w.texto(y, S, "BORDA: " + G.toUpperCase() + (C > 0 ? " - SAIA EM MEIA-ESQUADRIA" : ""), j.nota, "EST-TEXTO", { al: "E" });
w.texto(y, S + 4.5, "ACABAMENTO: " + x.superficie.toUpperCase(), j.nota, "EST-TEXTO", { al: "E" });
return { w: D + 22, h: S + 6 - z };
}
function r(w, x, y, z, A, B) {
if (!x || !x.ok || !f(x.chapas).length) {
w.texto(y, z + 4, x && x.motivo ? "PLANO DE CHAPA: " + x.motivo.toUpperCase() : "PLANO DE CHAPA: SEM TAMANHO DE CHAPA", j.nota, "EST-TEXTO", { al: "E" });
return { w: A, h: 8 };
}
var C = x.chapa, D = 0;
[20, 25, 30, 40, 50, 75, 100].some(function (F) { if (C.comprimento / F <= A && C.largura / F * x.chapas.length + 8 * x.chapas.length <= B) { D = F; return true; } return false; });
if (!D) D = 100;
var E = z;
x.chapas.forEach(function (F, G) {
var H = C.comprimento / D, I = C.largura / D;
w.ret(y, E, H, I, "EST-FORMA-VISTA");
F.pecas.forEach(function (J) {
var K = y + J.x / D, L = E + J.y / D, M = J.w / D, N = J.h / D;
w.ret(K, L, M, N, "EST-FORMA-CORTE");
var O = d(J.codigo).replace(/^.*-/, ""), P = 1.8;
if (b.larg(O, P) < M - 1 && N > P + 1) w.texto(K + M / 2, L + N / 2 + P * 0.35, O, P, "EST-TEXTO", { al: "C" });
});
w.texto(y, E + I + 4, "CHAPA " + (G + 1) + ": " + C.comprimento + " x " + C.largura + " MM - APROVEITAMENTO " + h(F.aproveitamento, 0) + "%", 2.0, "EST-TEXTO", { al: "E" });
E += I + 8;
});
return { w: A, h: E - z, esc: D };
}
function s(w, x, y, z) {
var A = x.coluna, B = A.x + 3, C = A.w - 6, D = A.y + 6, E = j.nota, F = y.def, G = w.zona;
w.zona = "coluna";
function H(J, K) { b.quebrar(J, E, C).forEach(function (L) { w.texto(B, D, L, E, K ? "EST-TITULO" : "EST-TEXTO", { al: "E", peso: K ? 0.12 : null }); D += E * 1.45; }); }
function I(J) { D += 1.5; H(J, true); D += 0.5; }
I("PEDRA");
H(F.pedra.nome + " (" + F.pedra.tipo + "), " + F.superficie.toLowerCase() + ", e = " + g(F.e) + " mm.");
if (z && z.chapa) H("Chapa " + z.chapa.comprimento + " x " + z.chapa.largura + " mm" + (z.chapa.generica ? " (chapa usual da classe)" : "") + ".");
F.cubas.forEach(function (J, K) {
I("CUBA " + (K + 1));
H(J.rotulo + ".");
H("Recorte " + g(J.rec.L) + " x " + g(J.rec.P) + " mm: " + (J.rec.fonte === "fabricante" ? "gabarito do fabricante" : J.rec.texto) + ".");
if (J.torneira) H("Torneira: " + c.rotuloTorneira(J.torneira) + (J.furosTorneira.length ? " - furo Ø" + g(J.furosTorneira[0].d) + " mm." : " - de parede, sem furo na pedra."));
});
I("NOTAS");
["Cotas em milímetros, a partir da borda ESQUERDA e da borda FRONTAL da peça.", "Conferir o gabarito com a cuba e a torneira na obra antes do corte.",
"Recorte de cuba por baixo e rebaixo esculpido com borda polida.", "Pontos de água e esgoto pelo projeto hidrossanitário (sobre o eixo de cada cuba)."].forEach(function (J) { H("- " + J); });
w.zona = G;
}
function t(w, x) {
var y = ["PEÇA", "DESCRIÇÃO", "DIMENSÕES (MM)", "ÁREA (M²)", "FUROS/REC."], z = [];
w.pecas.forEach(function (C) { z.push([C.codigo, C.nome.toUpperCase(), C.comprimento + " x " + C.largura + " x " + C.espessura, h(C.area, 3), C.codigo === "P1" ? (C.recortes + " / " + C.furos) : "-"]); });
z.push({ total: ["", "TOTAL", "", h(x.m2, 3), (x.unRecorte + x.unRecorteUndermount) + " / " + x.unFuro] });
var A = ["SERVIÇO", "UN", "QUANT."], B = [
["ACABAMENTO DE BORDA " + w.borda.toUpperCase(), "m", h(x.mlBorda, 2)], ["POLIMENTO RETO DE TOPO", "m", h(x.mlPolimentoReto, 2)], ["MEIA-ESQUADRIA DA SAIA", "m", h(x.mlMeiaEsquadria, 2)],
["POLIMENTO DO RECORTE", "m", h(x.mlPolidoRecorte, 2)], ["RECORTE DE CUBA", "un", String(x.unRecorte + x.unRecorteUndermount)], ["FURO (TORNEIRA/VÁLVULA)", "un", String(x.unFuro)]];
if (x.maosFrancesas) B.push(["MÃO-FRANCESA", "un", String(x.maosFrancesas)]);
return { cab: y, linhas: z, cab2: A, linhas2: B.filter(function (C) { return C[2] !== "0,00" && C[2] !== "0"; }) };
}
function u(w, x) {
x = x || {}; var y = [], z = [];
w = f(w).filter(function (O) { return O && O.def; });
if (!w.length) return { ok: false, folhas: [], avisos: ["Nenhuma bancada de pedra no modelo."] };
if (!a || !a.carimboRA) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js) não carregado."] };
var A = c.planoChapa(w.map(function (O) { var P = O.def; P.rotulo = O.rotulo; return P; }));
var B = d(x.codigo).trim() || "MAR", C = (d(x.revisao).trim() || "R00").toUpperCase(), D = b.dataBR(x.data), E = C.replace(/^R/i, "") || "00";
var F = x.empresa && typeof x.empresa === "object" ? x.empresa : {}, G = [];
function H(O, P, Q) { if (O) return O; G.push(Q); return P; }
var I = d(x.responsavel).trim() || d(F.responsavel).trim(), J = d(x.registro).trim() || (F.crea && a.fmtRegistro ? a.fmtRegistro(F.crea, d(F.titulo)) : "");
var K = d(x.contratante).trim() || d(x.cliente).trim() || d(x.proprietario).trim();
var L = { modelo: "RA", empresa: d(F.nome).trim() ? "" : H(d(x.empresa && typeof x.empresa !== "object" ? x.empresa : ""), "[EMPRESA]", "empresa"), titulo: d(F.titulo),
responsavel: H(I, "[RESPONSÁVEL TÉCNICO]", "responsável técnico"), registro: H(J, "[REGISTRO CREA/CAU]", "registro profissional"),
obra: H(d(x.obra).trim(), "[OBRA]", "obra"), proprietario: H(d(x.proprietario).trim() || K, "[PROPRIETÁRIO]", "proprietário"),
contratante: H(K, "[CONTRATANTE]", "contratante"), local: H(d(x.local).trim(), "[LOCAL DA OBRA]", "local da obra"),
codigo: B, data: D, revisoes: [[E, d(x.descricaoRevisao) || "EMISSÃO INICIAL - EXECUTIVO DE MARMORARIA", D]] };
if (G.length) y.push("Carimbo com placeholder em vermelho (sem dado no cadastro): " + G.join(", ") + ".");
var M = b.MODELOS.ra, N = w.length;
w.forEach(function (O, P) {
var Q = O.def, R = c.quantitativo(Q), S = A.filter(function (na) { return na.pedra === Q.pedra.nome; })[0] || null;
var T = Q.furos.length + (Q.cubas.length ? 1 : 0) + 1;
var U = t(Q, R), V = b.medirTabela(U.cab, U.linhas, { al: ["C", "E", "C", "D", "C"] }), W = b.medirTabela(U.cab2, U.linhas2, { al: ["E", "C", "D"] });
function X(na, oa) {
var pa = a.geometria(na, "paisagem", "RA"); pa.formato = na;
var qa = new b.Desenho(M), ra = pa.area, sa = ra.x + 8 + T * 7, ta = ra.y + 4;
if (Q.L * 1000 / oa + T * 7 + 24 > ra.w) return null;
var ua = b.tituloDesenho(qa, ra.x + 2, ta, "PLANTA DA PEÇA - " + O.rotulo + (O.nome ? " - " + d(O.nome).toUpperCase() : ""), "ESCALA 1:" + oa, ra.w - 4);
ta += ua + T * 7 + 6;
var va = o(qa, Q, sa, ta, oa);
ta = va.base + 10;
ua = b.tituloDesenho(qa, ra.x + 2, ta, "VISTA FRONTAL", "ESCALA 1:" + oa); ta += ua + 4;
var wa = p(qa, Q, sa, ta, oa);
ta += wa.h + 8;
var xa = ta, ya = ra.x + 2;
ua = b.tituloDesenho(qa, ya, xa, "DETALHE DA BORDA", "ESCALA 1:2"); var za = q(qa, Q, ya + 4, xa + ua + 4);
var Aa = ya + Math.max(za.w, 76) + 8;
var Ba = b.tituloDesenho(qa, Aa, xa, "PLANO DE CHAPA", "SEM ESCALA (PROPORCIONAL)"), Ca = r(qa, S, Aa, xa + Ba + 3, ra.x + ra.w - Aa - 4, 44);
var Da = xa + Math.max(ua + za.h + 6, Ba + 3 + Ca.h + 4);
var Ea = b.tituloDesenho(qa, ya, Da, "LISTA DE PEÇAS", "");
var Fa = b.tabela(qa, ya, Da + Ea + 1, U.cab, U.linhas, { al: ["C", "E", "C", "D", "C"] });
var Ga = ya + V.w + 8 + W.w <= ra.x + ra.w - 2, Ha = Ga ? ya + V.w + 8 : ya, Ia = Ga ? Da : Da + Ea + 1 + Fa.h + 4;
var Ja = b.tituloDesenho(qa, Ha, Ia, "SERVIÇOS DE MARMORARIA", "");
var Ka = b.tabela(qa, Ha, Ia + Ja + 1, U.cab2, U.linhas2, { al: ["E", "C", "D"] });
var La = Math.max(Da + Ea + 1 + Fa.h, Ia + Ja + 1 + Ka.h);
if (La > ra.y + ra.h - 2) return null;
if (b.sobreposicoes({ caixasTexto: qa.cx, segmentosCota: qa.cs }).length) return null;
return { D: qa, geo: pa };
}
var Y = null, Z = null, _ = null, $ = null;
["A3", "A2"].some(function (na) { return k.some(function (oa) { var pa = X(na, oa); if (pa) { Y = oa; Z = na; _ = pa.geo; $ = pa.D; } return !!pa; }); });
if (!_) { Z = "A2"; Y = 50; var aa = X("A2", 50) || { D: new b.Desenho(M), geo: a.geometria("A2", "paisagem", "RA") }; $ = aa.D; _ = aa.geo; _.formato = "A2"; y.push("Bancada " + O.rotulo + ": não coube no A2 em 1:50 — conferir a folha."); }
s($, _, O, S);
var ba = a.normalizar({ id: "marmoraria", nome: "Executivo de marmoraria", formato: Z, orientacao: "paisagem", origem: "marmoraria", carimbo: L,
folhas: w.map(function (na, oa) { return { id: "marm-" + na.rotulo, n: oa + 1, conteudo: "EXECUTIVO DE MARMORARIA - " + na.rotulo, escala: "INDICADA", numero: B + "-" + i(oa + 1) + " " + C }; }) });
var ca = ba.folhas[P]; ca.escala = "INDICADA";
var da = i(P + 1), ea = B + "-" + da, fa = b.carimboSvg(ba, ca, _, F.nome ? F : null, x.logo || null, da + "/" + i(N), M);
var ga = _.papel.w, ha = _.papel.h, ia = _.moldura;
var ja = '<rect x="' + ia.x + '" y="' + ia.y + '" width="' + ia.w + '" height="' + ia.h + '" fill="none" stroke="#000" stroke-width="0.5"/>' +
'<line x1="' + _.coluna.x + '" y1="' + _.coluna.y + '" x2="' + _.coluna.x + '" y2="' + _.carimbo.y + '" stroke="#000" stroke-width="0.5"/>';
var ka = "EXECUTIVO DE MARMORARIA - " + O.rotulo;
var la = '<svg xmlns="http://www.w3.org/2000/svg" width="' + ga + 'mm" height="' + ha + 'mm" viewBox="0 0 ' + ga + " " + ha + '" font-family="' + b.PADRAO.fonte + '" text-rendering="geometricPrecision" data-folha="marm-' + O.rotulo + '" data-numero="' + ea + '" data-formato="' + Z + '">' +
"<title>" + ea + " - " + ka + " - " + C + "</title>" + '<rect x="0" y="0" width="' + ga + '" height="' + ha + '" fill="#fff"/>' + '<g data-corpo="1">' + $.svg() + "</g>" + ja + fa.svg + "</svg>";
var ma = { id: "marm-" + O.rotulo, rotulo: da, numero: ea, titulo: ka, formato: Z, modelo: "ra", escala: "1:" + Y, svg: la,
entidades: $.e, caixasTexto: $.cx, segmentosCota: $.cs, caixasCarimbo: fa.caixas, linhasCarimbo: fa.linhas, _pr: ba, _folhaPr: ca, _geo: _, quantitativo: R };
ma.sobreposicoes = b.sobreposicoes(ma);
if (ma.sobreposicoes.length) y.push("Folha " + ea + ": " + ma.sobreposicoes.length + " sobreposição(ões)/texto fora da caixa (ex.: '" + ma.sobreposicoes[0].a + "' x '" + ma.sobreposicoes[0].b + "').");
if (/NaN|undefined/.test(la)) y.push("Folha " + ea + ": valor inválido (NaN/undefined) no desenho.");
Q.avisos.concat(Q.pendencias).forEach(function (na) { y.push("Bancada " + O.rotulo + ": " + na); });
z.push(ma);
});
return { ok: true, folhas: z, avisos: y, plano: A };
}
function v(w, x) {
var y = typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : {}), z = y.BlocokDxf || (typeof require === "function" ? require("./blocokdxf.js") : null), A = y.BimDxf || (typeof require === "function" ? require("./bimdxf.js") : null);
if (!z || !A) return { ok: false, arquivos: [], avisos: ["conversor de DXF não carregado"] };
if (!y.Prancha) y.Prancha = a;
var B = [];
f(w && w.folhas).forEach(function (C) { var D = z.folhaParaDxf(C, x || {}); B.push({ nome: C.numero.replace(/[^A-Za-z0-9_-]+/g, "_") + "-" + C.id + ".dxf", texto: A.escrever(D), folha: C.numero }); });
return { ok: B.length > 0, arquivos: B, avisos: ["DWG: abrir o DXF no AutoCAD e Salvar como DWG (o sistema não gera DWG nativo)."] };
}
return { gerar: u, dxf: v, htmlImpressao: b.htmlImpressao, desenhos: { planta: o, frontal: p, detalheBorda: q, lista: t, BP: b } };
});
