/*RA:a0fee14cc34b437b6c2e6dcec59d1bab:6c72d51c5227be470b98f1e3adb6d233*/
(function (a) {
"use strict";
var b = 304.8;
var c = "EPANET 2.2 Users Manual (EPA/600/R-20/133), tab. 3.2, p. 20 (traducao oficial da EPA em espanhol); rugosidade de tubo NOVO";
function d(u) { return Math.round(u * 1e-3 * b * 1e6) / 1e6; }
var e = [
{ id: "ferro_fundido", nome: "Ferro fundido", hwMin: 130, hwMax: 140, dwMin: d(0.85), dwMax: d(0.85), fonte: c },
{ id: "concreto", nome: "Concreto ou revestimento de concreto", hwMin: 120, hwMax: 140, dwMin: d(1.0), dwMax: d(10), fonte: c },
{ id: "ferro_galvanizado", nome: "Ferro galvanizado", hwMin: 120, hwMax: 120, dwMin: d(0.5), dwMax: d(0.5), fonte: c },
{ id: "plastico", nome: "Plastico (classe 'Plastico' do manual)", hwMin: 140, hwMax: 150, dwMin: d(0.005), dwMax: d(0.005), fonte: c },
{ id: "aco", nome: "Aco", hwMin: 140, hwMax: 150, dwMin: d(0.15), dwMax: d(0.15), fonte: c },
{ id: "gres", nome: "Tubo de gres", hwMin: 110, hwMax: 110, dwMin: null, dwMax: null, fonte: c }
];
function f(u) { for (var v = 0; v < e.length; v++) if (e[v].id === u) return e[v]; return null; }
function g(u, v) {
var w = f(u); if (!w) return null;
var x = v !== "DW";
var y = x ? w.hwMin : w.dwMin;
if (y == null) return { valor: null, motivo: "O manual nao traz rugosidade de Darcy-Weisbach para este material." };
return { valor: y, faixa: x ? [w.hwMin, w.hwMax] : [w.dwMin, w.dwMax], unidade: x ? "C (adimensional)" : "mm", fonte: w.fonte, nota: "Limite inferior da faixa de tubo novo; a rugosidade piora com a idade." };
}
var h = [50, 75, 100, 150, 200, 250, 300, 350, 400, 500, 600];
function i() { return h.map(function (u) { return { dn: u, interno: u }; }); }
var j = "SEM FONTE: lista editavel de partida (DN usual); diametro interno = DN ate o projetista informar o do catalogo do fabricante";
var k = [
{ id: "pMin", rotulo: "Pressao dinamica minima (mca)" }, { id: "pMax", rotulo: "Pressao estatica maxima (mca) = nivel maximo do reservatorio menos a cota do no, sem demanda" },
{ id: "velMin", rotulo: "Velocidade minima (m/s)" }, { id: "diamMin", rotulo: "Diametro minimo (mm)" }, { id: "jMax", rotulo: "Perda de carga unitaria maxima (m/km), verificada em cada trecho" }
];
var l = [
{ id: "velMax", rotulo: "Velocidade maxima (m/s), opcional (a norma limita pela perda de carga unitaria)" },
{ id: "k3", rotulo: "K3 (hora de menor consumo): se informado, verifica tambem a pressao maxima NOTURNA (NBR 12218 5.2.6)" }
];
var m = "valor conferido no texto da NBR 12218:2017 (exemplar de consulta, nao licenciado a RA; conferir a edicao vigente antes de assinar)";
var n = {
id: "nbr12218", rotulo: "NBR 12218:2017",
criterio: { pMax: 40.8, pMin: 10.2, diamMin: 50, velMin: 0.4, jMax: 10, k3: 0.5, fonte: "NBR 12218:2017 itens 5.3.1 (pressao estatica maxima 400 kPa, dinamica minima 100 kPa), 5.6.2 (DN minimo 50 mm), 5.6.4 (perda de carga ate 10 m/km; velocidade minima 0,40 m/s), 5.2.6 e 5.2.7 (K3 = 0,5 na pressao maxima noturna); " + m },
coeficientes: { k1: 1.2, k2: 1.5, k3: 0.5 },
notas: ["5.3.1: a pressao estatica maxima pode chegar a 500 kPa em regioes de topografia acidentada (50,9 mca); valores acima do maximo e abaixo do minimo podem ser aceitos se justificados (5.3.1.1).",
"5.2.7: K1, K2 e K3 devem vir dos dados da localidade; na falta de historico, 1,2; 1,5 e 0,5 respectivamente.",
"5.6.2: o DN minimo de 50 mm vale para condutos secundarios; excecao so com justificativa tecnica.",
"5.6.4: velocidade minima abaixo de 0,40 m/s deve ser evitada; excecao so com justificativa tecnica.", m]
};
var o = [n];
function p(u) { for (var v = 0; v < o.length; v++) if (o[v].id === u) return o[v]; return null; }
function q(u) {
u = u || {}; var v = [];
k.forEach(function (w) { var x = u[w.id]; if (x == null || x === "" || !isFinite(Number(x))) v.push("Informar " + w.rotulo + " (NBR 12218 / concessionaria)."); });
if (!u.fonte || !String(u.fonte).trim()) v.push("Informar a FONTE dos criterios (norma, edicao e item, ou documento da concessionaria).");
return v;
}
function r(u, v, w, x) {
var y = Number(u), z = Number(v), A = Number(w), B = Number(x);
if (!(y >= 0) || !(z > 0) || !(A >= 1) || !(B >= 1)) return null;
return y * z * A * B / 86400;
}
function s(u, v) { var w = Number(u), x = Number(v); if (!(w >= 0) || !(x >= 0)) return null; return w * x; }
var t = { VERSAO: 1, MATERIAIS: e, material: f, rugosidadeSugerida: g, SERIE_DN: h, serieInicial: i, FONTE_SERIE: j,
CRITERIO_CAMPOS: k, CRITERIO_OPCIONAIS: l, PRESETS: o, preset: p, RESSALVA_12218: m, pendenciasCriterio: q, demandaPopulacao: r, demandaArea: s, FONTE_RUG: c };
a.InfRedeTabelas = t;
if (typeof module !== "undefined" && module.exports) module.exports = t;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
