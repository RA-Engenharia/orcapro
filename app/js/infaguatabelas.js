/*RA:a4f3d0c05a3c1461c4d8078d586142fc:1082c4e691eb00b95ffae1232d51a043*/
(function (a) {
"use strict";
var b = "TR-55, USDA-NRCS, 2ª ed., jun/1986";
var c = {
"n_manning": [
{
"id": "n-liso",
"tabela": "3-1",
"descricao": "Superficies lisas (concreto, asfalto, cascalho ou solo nu)",
"valor": 0.011,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-pousio",
"tabela": "3-1",
"descricao": "Pousio (sem residuo)",
"valor": 0.05,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-cultivo-20",
"tabela": "3-1",
"descricao": "Solos cultivados, cobertura de residuo <= 20%",
"valor": 0.06,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-cultivo-20mais",
"tabela": "3-1",
"descricao": "Solos cultivados, cobertura de residuo > 20%",
"valor": 0.17,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-grama-curta",
"tabela": "3-1",
"descricao": "Grama: campo de grama curta (short grass prairie)",
"valor": 0.15,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-grama-densa",
"tabela": "3-1",
"descricao": "Grama: gramineas densas (inclui gramados de bluegrass, buffalo grass, etc.)",
"valor": 0.24,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-bermuda",
"tabela": "3-1",
"descricao": "Grama: bermudagrass",
"valor": 0.41,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-campo-natural",
"tabela": "3-1",
"descricao": "Campo natural (range natural)",
"valor": 0.13,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-mata-leve",
"tabela": "3-1",
"descricao": "Mata com sub-bosque leve",
"valor": 0.4,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
},
{
"id": "n-mata-densa",
"tabela": "3-1",
"descricao": "Mata com sub-bosque denso",
"valor": 0.8,
"unidade": "adimensional (s/m^(1/3))",
"pagina": "3-3"
}
],
"cn": [
{
"id": "cn-aberto-ruim",
"tabela": "2-2a",
"descricao": "Espaco aberto (gramados, parques), condicao ruim (cobertura de grama < 50%)",
"A": 68,
"B": 79,
"C": 86,
"D": 89,
"pagina": "2-5"
},
{
"id": "cn-aberto-regular",
"tabela": "2-2a",
"descricao": "Espaco aberto, condicao regular (grama 50% a 75%)",
"A": 49,
"B": 69,
"C": 79,
"D": 84,
"pagina": "2-5"
},
{
"id": "cn-aberto-boa",
"tabela": "2-2a",
"descricao": "Espaco aberto, condicao boa (grama > 75%)",
"A": 39,
"B": 61,
"C": 74,
"D": 80,
"pagina": "2-5"
},
{
"id": "cn-impermeavel",
"tabela": "2-2a",
"descricao": "Areas impermeaveis: estacionamentos pavimentados, telhados, acessos",
"A": 98,
"B": 98,
"C": 98,
"D": 98,
"pagina": "2-5"
},
{
"id": "cn-rua-meio-fio",
"tabela": "2-2a",
"descricao": "Ruas e estradas pavimentadas com meio-fio e galerias",
"A": 98,
"B": 98,
"C": 98,
"D": 98,
"pagina": "2-5"
},
{
"id": "cn-rua-vala",
"tabela": "2-2a",
"descricao": "Ruas e estradas pavimentadas com valas abertas",
"A": 83,
"B": 89,
"C": 92,
"D": 93,
"pagina": "2-5"
},
{
"id": "cn-cascalho",
"tabela": "2-2a",
"descricao": "Ruas e estradas de cascalho",
"A": 76,
"B": 85,
"C": 89,
"D": 91,
"pagina": "2-5"
},
{
"id": "cn-terra",
"tabela": "2-2a",
"descricao": "Ruas e estradas de terra",
"A": 72,
"B": 82,
"C": 87,
"D": 89,
"pagina": "2-5"
},
{
"id": "cn-recem-terraplenado",
"tabela": "2-2a",
"descricao": "Areas recem-terraplenadas (somente parte permeavel, sem vegetacao)",
"A": 77,
"B": 86,
"C": 91,
"D": 94,
"pagina": "2-5"
},
{
"id": "cn-pasto-regular",
"tabela": "2-2c",
"descricao": "Pasto, campo ou pastagem continua, condicao regular",
"A": 49,
"B": 69,
"C": 79,
"D": 84,
"pagina": "2-7"
},
{
"id": "cn-pasto-bom",
"tabela": "2-2c",
"descricao": "Pasto, campo ou pastagem continua, condicao boa",
"A": 39,
"B": 61,
"C": 74,
"D": 80,
"pagina": "2-7"
},
{
"id": "cn-capoeira-regular",
"tabela": "2-2c",
"descricao": "Mato (mistura de arbustos, ervas e capim, predominio de arbustos), condicao regular",
"A": 35,
"B": 56,
"C": 70,
"D": 77,
"pagina": "2-7"
},
{
"id": "cn-mata-regular",
"tabela": "2-2c",
"descricao": "Mata, condicao regular",
"A": 36,
"B": 60,
"C": 73,
"D": 79,
"pagina": "2-7"
}
]
};
function d(l, m) { for (var n = 0; n < l.length; n++) if (l[n].id === m) return l[n]; return null; }
var e = [
[/asfalt|pavimento|betuminos/, "n-liso", "cn-impermeavel"],
[/concret|laje|telhado|cobertura imperme/, "n-liso", "cn-impermeavel"],
[/brita|cascalho|pedregulho|saibro/, "n-liso", "cn-cascalho"],
[/plataforma/, "n-liso", "cn-cascalho"],
[/talude/, "n-grama-curta", "cn-aberto-regular"],
[/gram|jardim|gramado/, "n-grama-densa", "cn-aberto-boa"],
[/solo exposto|terra exposta|exposto|aterro|terraplen|solo nu/, "n-pousio", "cn-recem-terraplenado"],
[/mata|floresta|bosque|arvore/, "n-mata-leve", "cn-mata-regular"],
[/capoeira|arbust|mato/, "n-mata-leve", "cn-capoeira-regular"],
[/pasto|campo/, "n-campo-natural", "cn-pasto-regular"],
[/natural|terreno/, "n-campo-natural", "cn-pasto-regular"]
];
function f(l) { return String(l == null ? "" : l).toLowerCase().replace(/[áàâãä]/g, "a").replace(/[éèêë]/g, "e").replace(/[íìîï]/g, "i").replace(/[óòôõö]/g, "o").replace(/[úùûü]/g, "u").replace(/ç/g, "c"); }
function g(l, m) {
var n = String(m || "B").toUpperCase(), o = f(l), p;
if (["A", "B", "C", "D"].indexOf(n) < 0) n = "B";
for (p = 0; p < e.length; p++) if (e[p][0].test(o)) {
var q = d(c.n_manning, e[p][1]), r = d(c.cn, e[p][2]);
return { n: q.valor, cn: r[n], grupo: n, linhaN: q, linhaCN: r,
fonte: b + ": n = " + String(q.valor).replace(".", ",") + " tab. " + q.tabela + " p. " + q.pagina + " (" + q.descricao + "); CN = " + r[n] + " (solo " + n + ") tab. " + r.tabela + " p. " + r.pagina + " (" + r.descricao + ")" };
}
return null;
}
var h = [
{
"classe": "H1", "curta": "Em geral seguro",
"dv_max": 0.3,
"d_max": 0.3,
"v_max": 2.0,
"descricao": "Em geral seguro para veiculos, pessoas e edificios",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
},
{
"classe": "H2", "curta": "Inseguro para ve\u00edculos pequenos",
"dv_max": 0.6,
"d_max": 0.5,
"v_max": 2.0,
"descricao": "Inseguro para veiculos pequenos",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
},
{
"classe": "H3", "curta": "Inseguro p/ ve\u00edculos, crian\u00e7as e idosos",
"dv_max": 0.6,
"d_max": 1.2,
"v_max": 2.0,
"descricao": "Inseguro para veiculos, criancas e idosos",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
},
{
"classe": "H4", "curta": "Inseguro p/ ve\u00edculos e pessoas",
"dv_max": 1.0,
"d_max": 2.0,
"v_max": 2.0,
"descricao": "Inseguro para veiculos e pessoas",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
},
{
"classe": "H5", "curta": "Como H4, e edifica\u00e7\u00f5es com dano estrutural",
"dv_max": 4.0,
"d_max": 4.0,
"v_max": 4.0,
"descricao": "Inseguro para veiculos e pessoas; todas as edificacoes vulneraveis a dano estrutural; algumas menos robustas podem ruir",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
},
{
"classe": "H6", "curta": "Como H4, e edifica\u00e7\u00f5es em ru\u00edna",
"dv_max": null,
"d_max": null,
"v_max": null,
"descricao": "Inseguro para veiculos e pessoas; todas as edificacoes consideradas vulneraveis a ruina (D*V > 4,0 ou acima dos limites de H5)",
"tabela": "2 (descricao na tabela 1)",
"pagina": "11"
}
];
var i = "AIDR, Guideline 7-3 Flood Hazard, 2ª ed., 2017, tabelas 1 e 2, p. 11 (limites de Smith e Wasko, 2012, adotados no Australian Rainfall and Runoff)";
function j(l, m) {
var n = l * m, o;
for (o = 0; o < h.length - 1; o++) if (n <= h[o].dv_max && l <= h[o].d_max && m <= h[o].v_max) return o + 1;
return h.length;
}
function k() { return h.slice(0, h.length - 1).map(function (l) { return [l.dv_max, l.d_max, l.v_max]; }); }
a.InfAguaTabelas = { dados: c, documento: b, padraoMaterial: g, risco: h, riscoFonte: i, classeRisco: j, limitesRisco: k };
if (typeof module !== "undefined" && module.exports) module.exports = a.InfAguaTabelas;
})(typeof window !== "undefined" ? window : (typeof self !== "undefined" ? self : globalThis));
