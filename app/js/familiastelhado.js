/*RA:73af1a90aaf45696257f220c6bff1675:fa90d1529e3b8609034d325965f9b89b*/
(function (a) {
"use strict";
function b(i) { return Math.round(i * 1e6) / 1e6; }
function c(i, j, k, l, m, n) { return { nome: i, tipoDado: j, escopo: k, valor: l, grupo: m, descricao: n }; }
function d(i, j, k, l, m) { return { nome: i, tipoDado: j, formula: k, grupo: l, descricao: m }; }
var e = { madeira: "Madeira", chapa: "Telha metálica", eps: "Plástico branco", forro: "Gesso", aco: "Aço", metal: "Galvanizado" };
function f() {
var i = 60, j = 1.0;
var k = 0.012, l = 0.20, m = 0.08;
var n = [
c("Comprimento", "comprimento", "instancia", 6.0, "Telhado (ajuste aqui)", "PROFUNDIDADE do telhado (sentido da queda)"),
c("Largura", "comprimento", "instancia", 5.0, "Telhado (ajuste aqui)", "LARGURA do telhado"),
c("Caimento", "comprimento", "instancia", 0.08, "Telhado (ajuste aqui)", "CAIMENTO: queda por metro (0,08 = 8%)"),
c("Base", "comprimento", "instancia", 3.0, "Telhado (ajuste aqui)", "COTA da beira baixa (onde fica a calha)"),
c("Beiral", "comprimento", "instancia", 0.30, "Telhado (ajuste aqui)", "Avanço do beiral no perímetro"),
c("e_mad", "comprimento", "tipo", 0.010, "Camadas da telha", "Forro de madeira oculto (acabamento de baixo da telha)"),
c("e_nuc", "comprimento", "tipo", 0.030, "Camadas da telha", "Núcleo isolante EPS"),
c("e_forro", "comprimento", "tipo", 0.015, "Forro", "Espessura do forro liso de baixo"),
d("Area", "area", "Largura * Comprimento", "Quantitativo", "Área projetada (m²)")
];
function o(C, D) {
function E(F, G) { return "Base + Caimento*(" + F + ") + (" + G + ")"; }
return [
["-Beiral", E("-Beiral", C)],
["Comprimento + Beiral", E("Comprimento + Beiral", C)],
["Comprimento + Beiral", E("Comprimento + Beiral", D)],
["-Beiral", E("-Beiral", D)]
];
}
var p = "-Beiral", q = "Largura + 2*Beiral", r = [];
r.push({ id: "forro", nome: "Forro liso", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q, contorno: o("0", "e_forro"), material: e.forro });
var s = "e_forro", t = "e_forro + " + l;
r.push({ id: "tel_mad", nome: "Telha: forro madeira (oculto)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q, contorno: o(t, t + " + e_mad"), material: e.madeira, visivel: "e_mad > 0" });
r.push({ id: "tel_eps", nome: "Telha: núcleo EPS", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q, contorno: o(t + " + e_mad", t + " + e_mad + e_nuc"), material: e.eps, visivel: "e_nuc > 0" });
r.push({ id: "tel_cha", nome: "Telha: chapa", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q, contorno: o(t + " + e_mad + e_nuc", t + " + e_mad + e_nuc + " + k), material: e.chapa });
var u = Math.ceil(i / j) + 1;
for (var v = 0; v < u; v++) {
var w = b(v * j), x = b(w) + " <= Comprimento + 0.001";
var y = [
[String(w), "Base + Caimento*(" + w + ") + " + s],
[String(b(w + m)), "Base + Caimento*(" + w + ") + " + s],
[String(b(w + m)), "Base + Caimento*(" + w + ") + " + s + " + " + l],
[String(w), "Base + Caimento*(" + w + ") + " + s + " + " + l]
];
r.push({ id: "terca" + v, nome: "Terça (estrutura)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: "0", altura: "Largura", contorno: y, material: e.madeira, visivel: x });
}
function z(C, D, E, F, G) {
var H = 0.05;
return { id: C, nome: "Travamento (X)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: "0.02", altura: "Largura - 0.04",
contorno: [
[String(D), "Base + Caimento*(" + D + ") + " + F],
[String(b(D + H)), "Base + Caimento*(" + D + ") + " + F],
[String(b(E + H)), "Base + Caimento*(" + E + ") + " + G],
[String(E), "Base + Caimento*(" + E + ") + " + G]
], material: e.aco, visivel: "Comprimento > 1.2" };
}
r.push(z("travX1", 0.0, 1.0, s, s + " + " + l));
r.push(z("travX2", 1.0, 0.0, s, s + " + " + l));
var A = t + " + e_mad + e_nuc + " + k;
r.push({ id: "rufo_baixo", nome: "Rufo (beira baixa)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q,
contorno: [["-Beiral", "Base + Caimento*(-Beiral) + " + A], ["-Beiral + 0.12", "Base + Caimento*(-Beiral) + " + A],
["-Beiral + 0.12", "Base + Caimento*(-Beiral) + " + A + " + 0.04"], ["-Beiral", "Base + Caimento*(-Beiral) + " + A + " + 0.04"]], material: e.metal });
r.push({ id: "rufo_alto", nome: "Rufo (beira alta)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q,
contorno: [["Comprimento + Beiral - 0.12", "Base + Caimento*(Comprimento + Beiral) + " + A], ["Comprimento + Beiral", "Base + Caimento*(Comprimento + Beiral) + " + A],
["Comprimento + Beiral", "Base + Caimento*(Comprimento + Beiral) + " + A + " + 0.04"], ["Comprimento + Beiral - 0.12", "Base + Caimento*(Comprimento + Beiral) + " + A + " + 0.04"]], material: e.metal });
var B = "Base + Caimento*(-Beiral) + " + t + " - 0.02";
r.push({ id: "calha", nome: "Calha (lado da queda)", forma: "extrusao", plano: "frente", x: "0", y: "0", z: p, altura: q,
contorno: [
["-Beiral - 0.12", B], ["-Beiral", B], ["-Beiral", B + " + 0.12"], ["-Beiral - 0.02", B + " + 0.12"],
["-Beiral - 0.02", B + " + 0.02"], ["-Beiral - 0.10", B + " + 0.02"], ["-Beiral - 0.10", B + " + 0.12"], ["-Beiral - 0.12", B + " + 0.12"]
], material: e.metal });
return {
id: "ra-telhado-parametrico", nome: "Telhado sanduíche paramétrico", categoria: "generico", hospedagem: "livre", previa: "modelador",
descricao: "Telhado sanduíche COMPLETO e paramétrico: telha (madeira oculta+EPS+chapa) sobre estrutura de terças + travamento em X, forro liso embaixo, rufos no perímetro e calha no lado da queda (sem tubo de queda). Ajuste Comprimento, Largura, Caimento, Base e Beiral nas Propriedades.",
parametros: n,
tipos: [
{ id: "tp40", nome: "TP40 EPS30", valores: { e_mad: 0.010, e_nuc: 0.030, e_forro: 0.015 } },
{ id: "tp50", nome: "Termoacústica EPS50", valores: { e_mad: 0.010, e_nuc: 0.050, e_forro: 0.015 } },
{ id: "simples", nome: "Chapa simples (sem núcleo)", valores: { e_mad: 0, e_nuc: 0, e_forro: 0.015 } }
],
solidos: r,
quantitativo: { unidade: "m2", quantidade: "Area", codigo: "", fonte: "", descricao: "Telhado sanduíche" }
};
}
var g = null;
var h = {
lista: function () { if (!g) g = [f()]; return g.map(function (i) { return JSON.parse(JSON.stringify(i)); }); }
};
a.FamiliasTelhado = h;
if (typeof module !== "undefined" && module.exports) module.exports = h;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
