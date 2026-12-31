/*RA:88a144ef484799c6cfd0b8d7063124d5:fceeb82abb473fe96c9e0d7c6fc59ce8*/
(function (a) {
"use strict";
var b = {
resolucao: "Resolução CONTRAN nº 973, de 18/07/2022 (Regulamento de Sinalização Viária), art. 2º (os 9 volumes do MBST) e art. 10 (revoga a Res. 600/2016, que tratava das lombadas) — conferido no DOU de 25/07/2022 (vigência a partir de 01/08/2022; adequação das soluções antigas até 31/07/2025). Alterada pela Res. CONTRAN nº 986/2022 (Anexo I) e pela Res. CONTRAN nº 1.012/2024, DOU 16/10/2024 (Anexos I e IV, por seu Anexo III): o CONTEÚDO dessas alterações NÃO foi conferido contra as medidas usadas aqui (vêm das cópias dos Volumes I e IV, edição 2022). A Res. CONTRAN nº 1.023/2026 NÃO altera a 973 (trata de veículos fora de estrada)",
lfo1: "MBST Vol. IV, item 4.1.1, p. 11 [PDF 14] e quadro da p. 11 [PDF 14]",
lfo2: "MBST Vol. IV, item 4.1.2, quadro da p. 13 [PDF 16]",
lfo3: "MBST Vol. IV, item 4.1.3, p. 15 [PDF 18]",
lbo: "MBST Vol. IV, item 4.3, quadro da p. 26 [PDF 29] e colocação (0,10 a 0,20 m do limite da pista) na p. 27 [PDF 30]",
lre: "MBST Vol. IV, item 5.1, p. 38 [PDF 41] (largura 0,30 a 0,60 m) e p. 39 [PDF 42] (≥ 1,60 m antes da faixa de pedestres)",
ftp: "MBST Vol. IV, item 5.4, p. 47 [PDF 50] (FTP-1: l 0,30 a 0,40 m; d 0,30 a 0,80 m; extensão mínima 3,00 m, recomendada 4,00 m; ≥ 1,00 m do alinhamento da pista transversal)",
seta: "MBST Vol. IV, item 8.1.1 (seta PEM, em frente), quadro de dimensões da p. 83 [PDF 86]",
legenda: "MBST Vol. IV, item 8.3, quadro de alturas da p. 115 [PDF 118]; legenda PARE ≥ 1,60 m antes da LRE, p. 120 [PDF 123]",
placaR: "MBST Vol. I, item 3.7, dimensões mínimas p. 12-13 [PDF 16-17] e recomendadas p. 13-14 [PDF 17-18]",
placaA: "MBST Vol. II, item 3.7, dimensões mínimas, p. 19 [PDF 19]",
placaPos: "MBST Vol. I, colocação lateral, p. 18 [PDF 22] (urbana: altura livre 2,0 a 2,5 m; afastamento lateral ≥ 0,30 m em reta e 0,40 m em curva)",
tacha: "MBST Vol. VI, item 3.3: tabela 4.6 (espaçamento) na p. 29; marca seccionada (uma tacha no meio de cada intervalo) na p. 28; obrigatória em rodovia e túnel, p. 26",
ondulacao: "MBST Vol. VI, item 5.1: dimensões p. 64-65 (Tipo A: C 3,70 m, H 0,08 a 0,10 m; Tipo B: C 1,50 m, H 0,06 a 0,08 m), pintura p. 66, uso p. 67 (Tipo A em via coletora/local; Tipo B só em via local sem transporte coletivo), colocação p. 68, R-19 de 30 km/h (A) e 20 km/h (B) antecedendo a ondulação p. 69",
placaPosRural: "MBST Vol. I, em vias rurais, p. 19 [PDF 23] (borda inferior a 1,2 m da pista; afastamento mínimo de 1,2 m do bordo externo do acostamento, ou da pista quando não há acostamento; 0,80 m de defensa ou barreira contínua)",
legendaRural: "MBST Vol. IV, item 8.3, quadro de alturas da p. 115 [PDF 118] (via rural: v ≤ 60 km/h → 2,40 m; v > 60 km/h → 4,00 m)",
sentidoUnico: "MBST Vol. IV, item 4, p. 10 [PDF 13] e item 4.1, p. 10-11 [PDF 13-14] (a LFO amarela separa movimentos de sentidos opostos; a linha branca contínua separa faixas de mesmo sentido)",
lreAbrange: "MBST Vol. IV, item 5.1, p. 39 [PDF 42] (a LRE abrange a largura da pista destinada ao sentido de tráfego ao qual a sinalização se dirige)",
faixaElevada: "MBST Vol. VI, item 5.2: dimensões p. 75-76 (plataforma L1 4,0 a 7,0 m; rampa 5 a 10 %; H = calçada ≤ 0,15 m), triângulos brancos p. 77, restrições p. 78-79"
};
var c = [
{ faixa: "v<60", l: 0.10, cad: "1:2", t: 1, e: 2, ciclovia: true }, { faixa: "v<60", l: 0.10, cad: "1:2", t: 2, e: 4 }, { faixa: "v<60", l: 0.10, cad: "1:3", t: 2, e: 6 },
{ faixa: "60<=v<80", l: 0.10, cad: "1:2", t: 3, e: 6 }, { faixa: "60<=v<80", l: 0.10, cad: "1:2", t: 4, e: 8 }, { faixa: "60<=v<80", l: 0.10, cad: "1:3", t: 2, e: 6 }, { faixa: "60<=v<80", l: 0.10, cad: "1:3", t: 3, e: 9 },
{ faixa: "v>=80", l: 0.15, cad: "1:3", t: 3, e: 9 }, { faixa: "v>=80", l: 0.15, cad: "1:3", t: 4, e: 12 }
];
function d(z) { return z < 60 ? "v<60" : (z < 80 ? "60<=v<80" : "v>=80"); }
function e(z) { var A = d(z); return c.filter(function (B) { return B.faixa === A && !B.ciclovia; }); }
function f(z) { return z < 80 ? 0.10 : 0.15; }
var g = { lMin: 0.10, lMax: 0.15, dMin: 0.10, dMax: 0.15 };
var h = { distMin: 0.10, distMax: 0.20 };
var i = { lMin: 0.30, lMax: 0.60, distFTP: 1.60, distPistaTransv: 1.00 };
var j = { lMin: 0.30, lMax: 0.40, dMin: 0.30, dMax: 0.80, extMin: 3.00, extRec: 4.00, recuoTransv: 1.00 };
var k = { "5,00": { a: 5.00, b: 0.75, c: 1.50, d: 3.50, e: 0.15, f: 0.30 }, "7,50": { a: 7.50, b: 0.75, c: 2.25, d: 5.25, e: 0.15, f: 0.30 } };
function l(z) { var A = z >= 7 ? k["7,50"] : k["5,00"]; return A.b * A.c / 2 + A.e * A.d; }
function m(z) { return z > 80 ? 2.40 : 1.60; }
function n(z, A) { return z === "estrada" || z === "rodovia" ? (A > 60 ? 4.00 : 2.40) : m(A); }
var o = { urbana: { afast: 0.30, afastCurva: 0.40, alturaMin: 2.0, alturaMax: 2.5 }, rural: { afast: 1.20, altura: 1.20, afastDefensa: 0.80 } };
function p(z) { return z === "estrada" || z === "rodovia" ? o.rural : o.urbana; }
var q = [ { faixa: "V<80", normal: 8, especial: 6, antecede: 2, ate: 70 }, { faixa: "80<=V<=90", normal: 12, especial: 9, antecede: 4, ate: 100 }, { faixa: "V>90", normal: 16, especial: 12, antecede: 6, ate: 150 } ];
function r(z) { return z < 80 ? q[0] : (z <= 90 ? q[1] : q[2]); }
var s = { A: { C: 3.70, Hmin: 0.08, Hmax: 0.10, vMax: 30 }, B: { C: 1.50, Hmin: 0.06, Hmax: 0.08, vMax: 20 }, faixaPintura: { lMin: 0.25, eMax: 0.50, ang: 45 }, esquinaMin: 15, entreDupla: 50, entreUnica: 100, entreRodovia: 100 };
var t = { L1min: 4.0, L1max: 7.0, rampaMin: 5, rampaMax: 10, Hmax: 0.15, trianguloBase: 0.80, trianguloAltura: 0.90, trianguloEsp: 0.20, declivMax: 6, esquinaMin: 12 };
var u = { urbana: "Urbana", estrada: "Rural (estrada)", rodovia: "Rural (rodovia)" };
var v = {
"R-1": { nome: "Parada obrigatória", forma: "octogonal", vol: "I", min: { urbana: 0.25, estrada: 0.35, rodovia: 0.40 }, rec: { urbana: 0.35, estrada: 0.35, rodovia: 0.50 }, cor: "#c8102e", fonte: b.placaR },
"R-2": { nome: "Dê a preferência", forma: "triangular", vol: "I", min: { urbana: 0.75, estrada: 0.75, rodovia: 0.90 }, rec: { urbana: 0.90, estrada: 0.90, rodovia: 1.00 }, cor: "#ffffff", fonte: b.placaR },
"R-6a": { nome: "Proibido estacionar", forma: "circular", vol: "I", min: { urbana: 0.40, estrada: 0.50, rodovia: 0.75 }, rec: { urbana: 0.50, estrada: 0.75, rodovia: 1.00 }, cor: "#0057b8", fonte: b.placaR },
"R-19": { nome: "Velocidade máxima permitida", forma: "circular", vol: "I", min: { urbana: 0.40, estrada: 0.50, rodovia: 0.75 }, rec: { urbana: 0.50, estrada: 0.75, rodovia: 1.00 }, cor: "#ffffff", fonte: b.placaR, comValor: true },
"A-18": { nome: "Saliência ou lombada", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: b.placaA },
"A-32b": { nome: "Passagem sinalizada de pedestres", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: b.placaA },
"A-33a": { nome: "Área escolar", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: b.placaA },
"A-33b": { nome: "Passagem sinalizada de escolares", forma: "quadrada", vol: "II", min: { urbana: 0.45, estrada: 0.50, rodovia: 0.60 }, rec: null, cor: "#ffd100", fonte: b.placaA }
};
function w(z, A, B) {
var C = v[z]; if (!C || !C.min[A]) return null;
var D = B === "recomendada" && C.rec; var E = D ? C.rec[A] : C.min[A];
return { dim: E, criterio: D ? "recomendada" : "minima", semRecomendada: B === "recomendada" && !C.rec, forma: C.forma };
}
function x(z, A) {
if (z === "octogonal") return 2 * (1 + Math.SQRT2) * A * A;
if (z === "circular") return Math.PI * A * A / 4;
if (z === "triangular") return Math.sqrt(3) / 4 * A * A;
return A * A;
}
var y = { VERSAO: 1, FONTE: b, LFO2: c, lfo2: e, larguraLinha: f, LFO3: g, LBO: h, LRE: i, FTP1: j, SETAS: k, areaSeta: l, alturaLegendaUrbana: m, alturaLegenda: n, PLACA_POS: o, posicaoPlaca: p,
TACHA: q, tacha: r, ONDULACAO: s, FAIXA_ELEVADA: t, PLACAS: v, VIAS: u, dimensao: w, areaPlaca: x, faixaV: d };
a.InfSinalDados = y;
if (typeof module !== "undefined" && module.exports) module.exports = y;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
