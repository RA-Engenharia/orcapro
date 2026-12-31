/*RA:1948c264d6fef5f0cfebc70452e51319:49b6edd6b9e7764e3358b55913a2ac6c*/
(function (a) {
"use strict";
var b = {};
function c(f) { return f ? Math.min(f[0], f[1]) + "x" + Math.max(f[0], f[1]) : ""; }
function d(f) { return f ? f[0] + "x" + f[1] : ""; }
var e = "cliente (mensagem de 11/10/2026 21:33)";
b.QUIOSQUE = [
{ grupo: /^WF_GUIA_SUP$/, secoes: ["10x20"], especie: "tatajuba", origem: "DEFINIÇÃO RA (RT, 12/10/2026 — decisão delegada pelo Rogério)", data: "2026-10-12",
nota: "Viga de topo embutida na parede de wood frame: madeira dura POR CÁLCULO (Pinus 5×10 deitado chegava a 592 %; Tatajuba 10×20 dá η 0,66). Tatajuba = mesma compra do piso, peça não aparente; a Itaúba fica para o aparente (pergolado/brise)." },
{ grupo: /^WF_VERGA$/, secoes: ["5x20"], especie: "tatajuba", origem: "DEFINIÇÃO RA (RT, 12/10/2026 — decisão delegada pelo Rogério)", data: "2026-10-12",
nota: "Verga 5×20 em madeira dura por cálculo, embutida na parede de Pinus — Tatajuba, como a viga de topo." },
{ grupo: /^FORRO_BARROTE$/, especie: "tatajuba", origem: "DEFINIÇÃO RA (RT, 12/10/2026 — decisão delegada pelo Rogério)", data: "2026-10-12",
nota: "Barrotes do forro dos blocos: Pinus 5×15 reprovava (η até 2,96, escora do vento no topo das paredes) → Tatajuba 10×15 (η 0,61). A seção nova vem de MadDimensionar.QUIOSQUE.decisoesRT." },
{ grupo: /^WF_|^FORRO_/, especie: "pinus_cca", origem: e, data: "2026-10-11" },
{ grupo: /^PISO_/, especie: "tatajuba", origem: e, data: "2026-10-11" },
{ grupo: /^PILAR_|^COB_/, especie: "itauba", origem: e + "; pilares incluídos no pergolado — confirmado pelo Rogério em 12/10/2026", data: "2026-10-12",
nota: "\"Pergolado\" = a estrutura aparente da cobertura sobre o vidro: pilares compostos, vigas e bloqueadores das coberturas (era Tatajuba pelo projeto original)." },
{ grupo: /^BRISE|^RIPADO|^PERGOLADO/, especie: "itauba", origem: e, data: "2026-10-11" }
];
b.regraDe = function (f, g) {
var h = String(f.grupo || ""), i = c(f.secao_cm), j = d(f.secao_cm);
for (var k = 0; k < g.length; k++) {
var l = g[k];
if (!l.grupo.test(h)) continue;
if (l.secoes && l.secoes.indexOf(i) < 0 && l.secoes.indexOf(j) < 0) continue;
return l;
}
return null;
};
b.especieDaFonte = function (f) {
var g = String(f.especie || f.material || "").toLowerCase();
if (/tatajuba/.test(g)) return "tatajuba";
if (/ita[uú]ba/.test(g)) return "itauba";
if (/pinus/.test(g)) return "pinus_cca";
return null;
};
b.aplicar = function (f, g) {
var h = [], i = {}, j = {}, k = [], l = {};
f.forEach(function (m) {
if (!m.secao_cm) return;
var n = b.regraDe(m, g), o = b.especieDaFonte(m);
if (!n) { k.push(m.id + " (" + m.grupo + ")"); return; }
var p = m.volume_m3 || 0, q = m.comprimento_m || 0;
h.push({ id: m.id, grupo: m.grupo, secao: d(m.secao_cm), de: o, para: n.especie, regra: n });
if (o !== n.especie) {
var r = (o || "?") + "→" + n.especie;
i[r] = i[r] || { n: 0, volume_m3: 0 };
i[r].n++; i[r].volume_m3 += p;
}
j[n.especie] = j[n.especie] || { n: 0, volume_m3: 0, m: 0 };
j[n.especie].n++; j[n.especie].volume_m3 += p; j[n.especie].m += q;
if (n.conferir) { l[n.nota] = (l[n.nota] || 0) + 1; }
});
return { pecas: h, trocas: i, porEspecie: j, semRegra: k,
conferir: Object.keys(l).map(function (m) { return { nota: m, n: l[m] }; }) };
};
if (typeof module !== "undefined" && module.exports) module.exports = b;
else a.MadEspecie = b;
})(typeof window !== "undefined" ? window : this);
