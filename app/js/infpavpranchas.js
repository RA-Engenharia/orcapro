/*RA:bc732125fa69b33af5e9b1a047527038:e35a788723df18956dfaf5364f2bc42c*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
function c() { return b("AcoPranchas", "./acopranchas.js"); }
function d() { return b("Prancha", "./prancha.js"); }
function e() { return b("InfViaSecao", "./infviasecao.js"); }
function f(t) { return Array.isArray(t) ? t : []; }
function g(t) { return t == null ? "" : String(t); }
function h(t) { return typeof t === "number" && isFinite(t); }
function i(t) { return h(t) ? String(Math.round(t * 1000) / 1000) : "NaN"; }
function j(t) { return g(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function k(t, u) { return t != null && h(Number(t)) ? (Math.round(Number(t) * Math.pow(10, u)) / Math.pow(10, u)).toFixed(u).replace(".", ",") : "—"; }
function l(t) { return ("0" + t).slice(-2); }
function m() { var t = new Date(); return l(t.getDate()) + "/" + l(t.getMonth() + 1) + "/" + t.getFullYear(); }
var n = "#c00000", o = [10, 20, 25, 40, 50, 75, 100, 125, 150, 200];
function p(t) {
var u = t.D, v = t.E, w = v.T, x = t.geo, y = t.d, z = x.area, A = e(), B = y.tipo, C = t.avisos;
u.texto(z.x + 4, z.y + 8, "SEÇÃO-TIPO DO PAVIMENTO — " + g(y.nome).toUpperCase(), w.titulo, { peso: 0.3 });
var D = A.normalizar(B), E = A.larguraPista(D.lado), F = A.larguraPista(D.ladoE);
var G = A.perfil(D, { iE: 0.02, iD: 0.02, cotaEixo: 0, larguraE: F, larguraD: E }, {});
if (!G || !G.ok) { C.push("Não consegui montar o perfil da seção-tipo."); return { escala: "—" }; }
var H = G.offD - G.offE, I = -1e9, J = 1e9;
G.pontos.forEach(function (sa) { if (sa.y > I) I = sa.y; if (sa.y < J) J = sa.y; }); G.formacao.forEach(function (sa) { if (sa.y < J) J = sa.y; });
var K = z.x + 8, L = z.w - 16, M = z.y + 14, N = o[o.length - 1], O;
for (O = 0; O < o.length; O++) if (H * 1000 / o[O] <= L - 30 && (I - J) * 1000 / o[O] <= z.h * 0.30) { N = o[O]; break; }
var P = 1000 / N, Q = (I - J) * P + 38, R = K + L / 2 - (G.offE + G.offD) / 2 * P, S = M + 14 + I * P;
function T(sa) { return R + sa * P; } function U(sa) { return S - sa * P; }
u.ret(K, M, L, Q + 6, "MET-TABELA");
u.texto(K + 4, M + 6, "SEÇÃO-TIPO — ESCALA 1:" + N, w.nota, { peso: 0.3 });
u.poli(G.pontos.map(function (sa) { return [T(sa.off), U(sa.y)]; }), "MET-PRINCIPAL", false);
var V = D.camadas, W = D.camadasCalcada, X = [];
G.trechos.forEach(function (sa) {
var ta = sa.camadas ? V : (sa.cls === "calcada" ? W : []), ua = 0, va;
if (!ta.length) return;
for (va = 0; va < ta.length; va++) {
ua += ta[va].espessura; if (!(ta[va].espessura > 1e-9)) continue;
u.linha(T(sa.off0), U(sa.y0 - ua), T(sa.off1), U(sa.y1 - ua), va === ta.length - 1 ? "MET-PRINCIPAL" : "MET-SECUNDARIO");
}
X.push(sa);
});
if (X.length) {
var Y = X[0], Z = X[X.length - 1];
u.linha(T(Y.off0), U(Y.y0), T(Y.off0), U(Y.yf0), "MET-PRINCIPAL"); u.linha(T(Z.off1), U(Z.y1), T(Z.off1), U(Z.yf1), "MET-PRINCIPAL");
}
u.linha(T(0), U(I) - 4, T(0), U(J) + 6, "MET-EIXO"); u.texto(T(0), U(I) - 6, "EIXO", w.nota * 0.8, { al: "C" });
var _ = [], $ = {};
G.trechos.forEach(function (sa) { [sa.off0, sa.off1].forEach(function (ta) { var ua = Math.round(ta * 1000); if (!$[ua]) { $[ua] = 1; _.push(ta); } }); });
_.sort(function (sa, ta) { return sa - ta; });
var aa = U(J) + 6;
if (_.length > 1) u.cadeia(_.map(function (sa) { return [T(sa), aa]; }), 5, _.slice(1).map(function (sa, ta) { return k(sa - _[ta], 2); }), { h: w.cota });
u.cota(T(G.offE), aa + 11, T(G.offD), aa + 11, 5, k(H, 2) + " m", { h: w.cota });
var ba = [], ca = {};
G.trechos.forEach(function (sa) { var ta = sa.lado + "|" + sa.el; if (ca[ta]) { ca[ta].o1 = sa.off1; return; } ca[ta] = { nome: sa.nome, o0: sa.off0, o1: sa.off1, cls: sa.cls }; ba.push(ca[ta]); });
ba.forEach(function (sa) { if (sa.cls === "meio_fio") return; var ta = T((sa.o0 + sa.o1) / 2); u.textoLivre([ta, U(I) - 13], g(sa.nome.replace(/ — faixa.*/, "")).toUpperCase(), w.nota * 0.75, [K, M, K + L, M + Q + 6], { al: "C" }); });
var da = z.x + 14, ea = M + Q + 26, fa = 1000 / 10, ga = B.camadas.filter(function (sa) { return sa.espessura > 1e-9; });
var ha = 0; ga.forEach(function (sa) { ha += sa.espessura; });
var ia = 5; if (ha * 1000 / ia > z.h * 0.40) ia = 10; if (ha * 1000 / ia > z.h * 0.40) ia = 20; fa = 1000 / ia;
u.texto(da, ea - 2, "DETALHE DAS CAMADAS — ESCALA 1:" + ia, w.nota, { peso: 0.3 });
var ja = ea + 8, ka = 60, la = ja;
u.linha(da - 10, ja, da + ka + 10, ja, "MET-PRINCIPAL");
ga.forEach(function (sa, ta) {
var ua = sa.espessura * fa, va = ja; ja += ua;
u.ret(da, va, ka, ua, "MET-PRINCIPAL");
u.cota(da, va, da, ja, -9, k(sa.espessura * 100, sa.espessura * 100 % 1 ? 1 : 0) + " cm", { h: w.cota });
u.textoLivre([da + ka + 5, va + ua / 2], (ta + 1) + ". " + g(sa.nome).toUpperCase() + " — " + g(sa.material), w.nota, [da + ka + 2, la - 3, z.x + z.w - 6, ja + 12], { al: "E", meio: true });
});
u.linha(da - 10, ja, da + ka + 10, ja, "MET-PRINCIPAL");
u.texto(da + ka / 2, ja + 8, "SUBLEITO" + (y.flex && y.flex.cbrSubleito ? " — CBR " + k(y.flex.cbrSubleito, 1) + " %" : ""), w.nota, { al: "C" });
u.cota(da + ka + 36, la, da + ka + 36, ja, 0, k(ha * 100, ha * 100 % 1 ? 1 : 0) + " cm", { h: w.cota });
var ma = ea, na = z.x + z.w * 0.40, oa = [{ t: "CAMADA", w: 52 }, { t: "MATERIAL", w: 74 }, { t: "K", w: 12 }, { t: "ESP. (cm)", w: 20 }, { t: "ÁREA (m2)", w: 28 }, { t: "VOLUME (m3)", w: 28 }, { t: "MASSA (t)", w: 26 }];
var pa = y.quadro, qa = y.flex ? y.flex.detalhe : [], ra = [];
u.texto(na, ma - 2, "QUADRO DE CAMADAS" + (y.alvo ? " — " + g(y.alvo).toUpperCase() : ""), w.titulo * 0.8, { peso: 0.3 });
B.camadas.forEach(function (sa) {
var ta = pa ? f(pa.linhas).filter(function (va) { return va.id === sa.id; })[0] : null, ua = qa.filter(function (va) { return va.id === sa.id; })[0];
ra.push([g(sa.nome).toUpperCase(), g(sa.material).toUpperCase(), ua ? k(ua.K, 2) : "—", k(sa.espessura * 100, 1), ta ? k(ta.areaM2, 1) : "—", ta ? k(ta.volumeM3, 2) : "—", ta && ta.betuminosa ? (ta.massaT != null ? k(ta.massaT, 1) : "PENDENTE") : "—"]);
});
f(B.camadasCalcada).forEach(function (sa) { var ta = pa ? f(pa.linhas).filter(function (ua) { return ua.id === sa.id; })[0] : null; ra.push([g(sa.nome).toUpperCase() + " (PASSEIO)", g(sa.material).toUpperCase(), "—", k(sa.espessura * 100, 1), "—", "—", "—"]); });
u.tabela(na, ma + 6, oa, ra, { fs: w.nota * 0.85, fsc: w.nota * 0.85, hl: 5 });
return { escala: "1:" + N + " (detalhe 1:" + ia + ")" };
}
function q(t, u) {
var v = [], w = t.flex, x = t.trafego;
f(u.avisos).forEach(function (z) { v.push({ t: z, cor: n }); });
if (w) { f(w.pendencias).forEach(function (z) { v.push({ t: z, cor: n }); }); }
if (t.alt) f(t.alt.pendencias).forEach(function (z) { v.push({ t: z, cor: n }); });
if (t.quadro) f(t.quadro.pendencias).forEach(function (z) { v.push({ t: z, cor: n }); });
var y = ["Medidas em metros, exceto as espessuras das camadas, em centímetros. Seção-tipo da via com o caimento normal; as camadas seguem a superfície (espessura vertical)."];
if (t.metodo === "flexivel" && w && w.ok) {
y.push("Pavimento flexível pelo método do DNER (DNIT IPR-719, 2006, p. 142-149): Ht = 77,67 · N^0,0482 · CBR^−0,598; K pela Tabela 31 (p. 146); revestimento mínimo pela Tabela 32 (p. 147); camadas pelas inequações da p. 148.");
y.push("N = " + (x && x.N ? Number(x.N).toExponential(2).replace(".", ",") : "—") + " (eixo-padrão de 8,2 tf; DNIT IPR-723, 2006, 9.5, p. 245-246) · CBR do subleito " + k(w.cbrSubleito, 1) + " % · Hm = " + k(w.H.Hm, 1) + " cm · H20 = " + k(w.H.H20, 1) + " cm · espessura total " + k(w.espessuraPavimentoCm, 0) + " cm.");
y.push("Camada granular executada em camadas compactadas de 10 a 20 cm; espessura construtiva mínima de 15 cm (IPR-719, p. 147).");
} else y.push("Estrutura-tipo como PREMISSA do projetista: sem dimensionamento por norma (NBR 15953, NBR 16416 e ABCP ET-27 fora da biblioteca de normas).");
y.push("Volumes e áreas do corredor da via; a massa de CBUQ é volume × densidade informada. Códigos SINAPI só por escolha do orçamentista.");
return [{ titulo: "NOTAS GERAIS", numerar: true, itens: y }, { titulo: "PENDÊNCIAS E AVISOS", numerar: false, itens: v.length ? v : ["Sem pendencias registradas."] }];
}
function r(t, u) {
u = u || {}; t = t || {};
var v = [], w = c(), x = d(), y = e();
if (!w || !x || !x.carimboRA || !y) return { ok: false, folhas: [], avisos: ["Motor de pranchas (js/prancha.js, js/acopranchas.js) ou das seções não carregado."] };
if (!t.tipo || !f(t.tipo.camadas).length) return { ok: false, folhas: [], avisos: ["Sem camadas de pavimento: dimensione e aplique antes de gerar a prancha."] };
var z = "A1", A = x.geometria(z, "paisagem", "RA"), B = w.estilo(u.padrao), C = w.Desenho;
var D = g(u.codigo).trim() || "PAVIMENTO", E = (g(u.revisao).trim() || "R00").toUpperCase(), F = g(u.data).trim() || m(), G = E.replace(/^R/i, "") || "00";
var H = u.empresa, I = H && typeof H === "object" ? H : null;
var J = new C(B, null), K = {};
try { K = p({ D: J, E: B, geo: A, d: t, avisos: v }) || {}; } catch (U) { v.push("Folha 01: " + (U && U.message ? U.message : U)); J.texto(A.area.x + 10, A.area.y + 20, "FALHA AO DESENHAR ESTA FOLHA: " + (U && U.message ? U.message : U), B.T.nota, { cor: n }); }
var L = q(t, { avisos: v });
var M = x.normalizar({ id: "pavimento", nome: "Pavimento", formato: z, orientacao: "paisagem", origem: "pavimento",
carimbo: { modelo: "RA", empresa: I ? "" : g(H), responsavel: g(u.responsavel), registro: g(u.registro), titulo: g(u.tituloProfissional), obra: g(u.obra), proprietario: g(u.proprietario),
contratante: g(u.contratante), local: g(u.local), codigo: D, data: F, revisoes: [[G, g(u.descricaoRevisao) || "EMISSÃO INICIAL - PROJETO DO PAVIMENTO", F]] },
folhas: [{ id: "secao", n: 1, conteudo: "SEÇÃO-TIPO E CAMADAS DO PAVIMENTO", escala: K.escala || "INDICADA", numero: D + " " + E }] });
var N = new C(B, null), O = M.folhas[0], P = A.papel.w, Q = A.papel.h, R = A.moldura;
N.ret(R.x, R.y, R.w, R.h, "MET-MOLDURA");
if (!w.colunaNotas(N, A, L)) v.push("As notas não cabem na coluna da direita com a letra mínima do padrão: conferir.");
w.carimbo(N, M, O, A, I, u.logo || null, "01/01");
var S = D + "-PAV-01";
var T = '<svg xmlns="http://www.w3.org/2000/svg" width="' + i(P) + 'mm" height="' + i(Q) + 'mm" viewBox="0 0 ' + i(P) + " " + i(Q) + '" font-family="' + w.FONTE + '" data-folha="secao" data-numero="' + j(S) + '">' +
"<title>" + j(S + " - SEÇÃO-TIPO E CAMADAS DO PAVIMENTO - " + E) + "</title>" + '<rect x="0" y="0" width="' + i(P) + '" height="' + i(Q) + '" fill="#fff"/>' + '<g data-corpo="1">' + J.svg() + "</g>" + N.svg() + "</svg>";
if (/NaN|undefined/.test(T)) v.push("Folha " + S + ": há valor inválido (NaN/undefined) no desenho.");
return { ok: true, folhas: [{ id: "secao", rotulo: "01", numero: S, titulo: "SEÇÃO-TIPO E CAMADAS DO PAVIMENTO", formato: z, escala: K.escala || "INDICADA", svg: T, caixas: J.tb.concat(N.tb), area: A.area }], avisos: v };
}
var s = { VERSAO: 1, gerar: r };
a.InfPavPranchas = s;
if (typeof module !== "undefined" && module.exports) module.exports = s;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
