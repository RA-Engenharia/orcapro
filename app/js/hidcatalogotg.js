/*RA:e979ebe2b8329aec09d510b693c72d9e:d872768560f4c7b68120e916f57d3c82*/
(function (a) {
"use strict";
var b = {
fonte: "Tigre, página do produto", lidoEm: "26/12/2026", base: "https://www.tigre.com.br/produto/",
buchaLongaSR: { pagina: "bucha-de-reducao-longa-serie-r", desenho: true, itens: { "26750601": { dn: 50, dn2: 40, A: 87.8, B: 37, De: 50.7, D: 40 } } },
luvaCorrerSR: { pagina: "luva-de-correr-serie-r", desenho: true, itens: { "100001315": { dn: 50, A: 82.5, D: 50.7 }, "26751985": { dn: 75, A: 85.9, D: 76.3 },
"26752000": { dn: 100, A: 97.1, D: 102.7 }, "26752027": { dn: 150, A: 140, D: 150.5 } } },
adaptadorRegistro: { pagina: "adaptador-para-caixa-dagua-com-registro", desenho: false, itens: {
"27955703": { dn: 20, A: 125.7, B: 72.6, D: 64.3, rosca: "1/2", A1: 43 }, "27955657": { dn: 25, A: 124, B: 75, D: 70.3, rosca: "3/4", A1: 43 },
"27955673": { dn: 32, A: 139, B: 84, D: 79.6, rosca: "1", A1: 43 }, "27955738": { dn: 40, A: 164.4, B: 104.1, D: 87.4, rosca: "1 1/4", A1: 48, fora: true },
"27955690": { dn: 50, A: 164, B: 106, D: 94.95, rosca: "1 1/2", A1: 48.1 } } },
flangesCurto: { pagina: "adaptador-soldavel-com-flanges-livres-para-caixa-dagua", desenho: false, itens: {
"22028081": { dn: 75, A: 250, rosca: "2 1/2", Dn: 175 }, "22028138": { dn: 85, A: 255, rosca: "3", Dn: 193 }, "22028189": { dn: 110, A: 275, rosca: "4", Dn: 220 } } },
flangesLongo: { pagina: "adaptador-soldavel-longo-com-flanges-livres-para-caixa-dagua", desenho: false, itens: {
"22048082": { dn: 75, A: 290, rosca: "2 1/2", Dn: 175 }, "22048139": { dn: 85, A: 295, rosca: "3", Dn: 193 }, "22048180": { dn: 110, A: 315, rosca: "4", Dn: 220 } } }
};
var c = { fonte: "Tigre, Catálogo técnico de esgoto com cotas (2016)", edicao: "Catálogo de 2016", link: "https://tigresite.s3.amazonaws.com/2021/12/ct-esgoto.pdf" };
var d = { fonte: c, itens: {
"27505333": { d: 1, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "branca", pag: 42 }, "27505376": { d: 1, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "branca", pag: 42 },
"27505007": { d: 1, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "branca", pag: 42 }, "27505040": { d: 1, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "branca", pag: 42 },
"27505406": { d: 2, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "cromada", pag: 44 }, "27505457": { d: 2, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "cromada", pag: 44 },
"27505112": { d: 2, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "cromada", pag: 44 }, "27505155": { d: 2, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "cromada", pag: 44 },
"27471340": { d: 3, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "inox", pag: 44 }, "27471357": { d: 3, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "inox", pag: 44 },
"27471349": { d: 3, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "inox", pag: 44 }, "27471367": { d: 3, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "inox", pag: 44 },
"27505708": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "branca", pag: 45, eSemCota: true }, "27505724": { d: 4, r: 1, bit: 150, l: 151, C: 9, e: 3.5, cor: "branca", pag: 45 },
"27505716": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "branca", pag: 45 }, "27505732": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "branca", pag: 45 },
"27501508": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "titanio", pag: 45 },
"27501516": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "titanio", pag: 45 }, "27501532": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "titanio", pag: 45 },
"27502300": { d: 4, r: 1, bit: 100, l: 96.9, C: 9, e: 4, cor: "cromada", pag: 46 },
"27502318": { d: 4, r: 0, bit: 100, l: 94.2, C: 8.5, e: 3.5, cor: "cromada", pag: 46 }, "27502334": { d: 4, r: 0, bit: 150, l: 149.8, C: 9.6, e: 3.8, cor: "cromada", pag: 46 } } };
var e = { fonte: c, itens: {
"27671004": { r: 1, bit: 100, l: 100, d: 96.9, C: 0, e: 3.5, pag: 46 }, "27682502": { r: 1, bit: 250, l: 250.5, d: 237, C: 13, e: 3, pag: 46 },
"27651151": { r: 0, bit: 150, l: 150.2, d: 136.6, C: 9, e: 3.5, pag: 46 } } };
var f = { fonte: c, itens: {
"27621007": { t: 1, bit: 100, A: 107, B: 97.5, C: 21.5, e: 6.5, cor: "branca", pag: 47 }, "27621163": { t: 1, bit: 150, A: 156.5, B: 151.6, C: 22, e: 7, cor: "branca", pag: 47 },
"27651003": { t: 1, bit: 100, A: 107, B: 97.5, C: 21.5, e: 6.5, cor: "prata", pag: 47 }, "27621228": { t: 1, bit: 150, A: 156.5, B: 151.6, C: 22, e: 7, cor: "prata", pag: 47 },
"27591167": { t: 2, bit: 100, A: 110.5, B: 97.5, C: 21, e: 6, cor: "branca", pag: 47 },
"27611222": { t: 3, bit: 100, A: 100, B: 95, C: 22, e: 0, cor: "branca", pag: 47 }, "27591183": { t: 3, bit: 150, A: 155.5, B: 150.8, C: 22, e: 0, cor: "branca", pag: 47 },
"27611249": { t: 3, bit: 100, A: 100, B: 95, C: 22, e: 0, cor: "prata", pag: 47 }, "27591205": { t: 3, bit: 150, A: 155.5, B: 150.8, C: 22, e: 0, cor: "prata", pag: 47, outroCodigo: "27611205" } } };
var g = { fonte: c, itens: { "27258824": { DE: 103, D: 97.5, A: 37, F: 18, d: 40, pag: 48 } } };
var h = { fonte: c, itens: { "27279503": { A: 52, D: 101.6, d: 40, DE: 103.8, F: 31, colar: 107, pag: 42 } } };
var i = { fonte: c, itens: {
"27289207": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 1, pag: 48 }, "27289279": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 3, pag: 48 },
"27289231": { L1: 103.8, L2: 99.5, F: 25, A: 53, L: 94.8, d: 37, grelha: 0, pag: 48 } } };
var j = { fonte: c, itens: { "27279210": { colar: 24.2, B: 15.7, D: 101.6, d: 40, H: 84.5, b: 18, h: 73, pag: 48 } } };
var k = { fonte: c, itens: (function () {
var r = { D: 101.6, F: 50.5, H: 141.5, d1: 50.7, d2: 40, bit: 100, pag: 40 }, s = { D: 150.3, F: 50.5, H: 173, d1: 75.5, d2: 40, bit: 150, pag: 40 }, t = {};
function u(v, w, x, y) { var z = {}, A; for (A in v) z[A] = v[A]; z.g = x; z.r = y; t[w] = z; }
u(r, "27038107", 1, 0); u(r, "27038158", 1, 1); u(r, "27038358", 3, 0); u(r, "27150250", 0, 0);
u(s, "27038450", 1, 0); u(s, "27038506", 1, 1); u(s, "27038564", 3, 0); u(s, "27150276", 0, 0);
return t;
})() };
var l = { fonte: c, itens: { "27161006": { bit: 100, B: 6.3, D: 91, L: 50, H: 77.3, pag: 49 }, "27161502": { bit: 150, B: 6.3, D: 134.5, L: 50, H: 77.3, pag: 49 } } };
var m = { fonte: c, itens: { "27151000": { bit: 100, C: 40, D: 101.6, DE: 97.8, D1: 218.1, E: 24, pag: 49 }, "27151507": { bit: 150, C: 40.5, D: 147, DE: 142.6, D1: 273.5, E: 24.5, pag: 49 } } };
var n = { fonte: c, itens: { "26321654": { bit: 100, D: 101.6, H: 67.7, h2: 40.5, pag: 49 }, "26321662": { bit: 150, D: 150, H: 57, h2: 27, pag: 49 } } };
var o = { fonte: c, itens: { "27307507": { bit: 100, A: 200, e: 1.8, DE: 101.6, pag: 49 }, "27309003": { bit: 250, A: 200, e: 3, DE: 250, pag: 49 } } };
var p = { fonte: c, itens: { "27265456": { bit: 100, D1: 40, D2: 101.6, H: 32, H1: 16, pag: 57 }, "27265464": { bit: 150, D1: 40, D2: 150.2, H: 32, H1: 16, pag: 57 } } };
b.grelhas = d; b.tampas = e; b.portaGrelhas = f; b.raloConico = g; b.raloCilindrico = h;
b.raloQuadrado = i; b.raloArticulado = j; b.girafacil = k; b.antiespuma = l;
b.antiInfiltracao = m; b.luvaFixadores = n; b.prolongamento = o; b.adaptadorLinear = p;
var q = { DADOS: b };
a.HidCatalogoTG = q;
if (typeof module !== "undefined" && module.exports) module.exports = q;
})(typeof window !== "undefined" ? window : this);
