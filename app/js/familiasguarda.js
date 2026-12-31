/*RA:1b02e2f5a21fd97f21501916d9a18afc:e80918f79e7717ccdf8de21eb02c82bf*/
(function (a) {
"use strict";
function b(o, p) { if (a[o]) return a[o]; if (typeof require === "function") { try { return require(p); } catch (q) {} } return null; }
var c = b("GuardaCorpo", "./guardacorpo.js"), d = b("FamiliasRA", "./familiasra.js");
if (!d || !d.registrar) return;
var e = c ? c.cargaFormulas() : { uso: "500", seguranca: "800" }, f = c ? c.NORMA : null;
var g = f ? f.altura.valor : 1.10, h = f ? f.vaoLuz.valor : 0.11, i = f ? f.esferaPiso.valor : 0.05, j = f ? f.escalada.valor : 0.45;
var k = 24, l = 12;
var m = [
{ id: "m1", nome: "Montante inicial", forma: "caixa", x: "0", y: "0", z: "0", dx: "Sec_montante", dy: "Altura - Sec_corrimao", dz: "Sec_montante", material: "Material_metal" },
{ id: "m2", nome: "Montante final", forma: "caixa", x: "Comprimento", y: "0", z: "0", dx: "Sec_montante", dy: "Altura - Sec_corrimao", dz: "Sec_montante", material: "Material_metal" },
{ id: "co", nome: "Corrimão (travessa superior)", forma: "caixa", x: "Comprimento/2", y: "Altura - Sec_corrimao", z: "0", dx: "Comprimento + Sec_montante", dy: "Sec_corrimao", dz: "Sec_corrimao", material: "Material_metal" },
{ id: "ro", nome: "Rodapé (barreira de piso)", forma: "caixa", x: "Comprimento/2", y: "0", z: "0", dx: "Livre", dy: "Rodape", dz: "0.03", material: "Material_metal" },
{ id: "fe", nome: "Fechamento interno até 0,45 m", forma: "caixa", x: "Comprimento/2", y: "0", z: "-0.02", dx: "Livre", dy: "Altura_fechamento", dz: "0.006", material: "Material_metal", visivel: "Modo = 2" },
{ id: "vi", nome: "Vidro (painel)", forma: "caixa", x: "Comprimento/2", y: "Rodape", z: "0", dx: "Livre", dy: "Altura - Sec_corrimao - Rodape", dz: "Esp_vidro", material: "Material_vidro", visivel: "Modo = 3" }
];
var n;
for (n = 1; n <= k; n++) m.push({ id: "b" + n, nome: "Barra vertical " + n, forma: "caixa", x: "Sec_montante/2 + Gap_barras*" + n + " + Larg_barra*" + (n - 0.5), y: "Rodape", z: "0", dx: "Larg_barra", dy: "Altura - Sec_corrimao - Rodape", dz: "Larg_barra", material: "Material_metal", visivel: "Modo = 1 e N_barras >= " + n });
for (n = 1; n <= l; n++) m.push({ id: "t" + n, nome: "Travessa horizontal " + n, forma: "caixa", x: "Comprimento/2", y: "Rodape + Gap_trav*" + n + " + Larg_trav*" + (n - 1), z: "0", dx: "Livre", dy: "Larg_trav", dz: "Larg_trav", material: "Material_metal", visivel: "Modo = 2 e N_trav >= " + n });
d.registrar([{
id: "ra-guarda-corpo", nome: "Guarda-corpo (NBR 14718:2019)", categoria: "guarda_corpo", hospedagem: "livre",
descricao: "Módulo de guarda-corpo (até 1,20 m entre montantes): altura, vão-luz, escalabilidade e cargas pela NBR 14718:2019. Origem no pé do montante inicial; +Z é o lado do vazio.",
parametros: [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 1.20, grupo: "Dimensões", descricao: "Entre os eixos dos montantes (módulo de até 1,20 m)" },
{ nome: "Altura", tipoDado: "comprimento", escopo: "instancia", valor: g, grupo: "Dimensões", descricao: "Altura de proteção H ≥ 1,10 m acima da zona de estacionamento normal (NBR 14718, 4.4.1.1)" },
{ nome: "Modo", tipoDado: "inteiro", escopo: "tipo", valor: 1, grupo: "Construção", descricao: "1 barras verticais · 2 travessas horizontais com fechamento interno até 0,45 m · 3 vidro" },
{ nome: "Vao_luz", tipoDado: "comprimento", escopo: "tipo", valor: h, grupo: "Norma", descricao: "Vão-luz máximo entre perfis (NBR 14718, 4.4.2.1): ≤ 0,11 m" },
{ nome: "Larg_barra", tipoDado: "comprimento", escopo: "tipo", valor: 0.02, grupo: "Dimensões", descricao: "Barra vertical 20 × 20 mm" },
{ nome: "Larg_trav", tipoDado: "comprimento", escopo: "tipo", valor: 0.02, grupo: "Dimensões", descricao: "Travessa horizontal (modo 2)" },
{ nome: "Sec_montante", tipoDado: "comprimento", escopo: "tipo", valor: 0.04, grupo: "Dimensões" },
{ nome: "Sec_corrimao", tipoDado: "comprimento", escopo: "tipo", valor: 0.05, grupo: "Dimensões" },
{ nome: "Rodape", tipoDado: "comprimento", escopo: "tipo", valor: 0.10, grupo: "Norma", descricao: "Barreira de piso: nenhuma esfera de 0,05 m rola pelo piso (NBR 14718, 4.4.2.5)" },
{ nome: "Altura_fechamento", tipoDado: "comprimento", escopo: "tipo", valor: j, grupo: "Norma", descricao: "Fechamento no lado interno onde há apoios para escalar até 0,45 m (NBR 14718, 4.4.2.2)" },
{ nome: "Esp_vidro", tipoDado: "comprimento", escopo: "tipo", valor: 0.008, grupo: "Dimensões", descricao: "Vidro laminado 8 mm (4+4): NÃO dimensionado aqui (NBR 7199 e fabricante)" },
{ nome: "Material_metal", tipoDado: "material", escopo: "tipo", valor: "Metal", grupo: "Materiais" },
{ nome: "Material_vidro", tipoDado: "material", escopo: "tipo", valor: "Vidro", grupo: "Materiais" },
{ nome: "Grupo_uso", tipoDado: "inteiro", escopo: "instancia", valor: 1, grupo: "Cargas (Tabela 1)", descricao: "1 residencial/comercial de uso privativo e áreas técnicas · 2 coletivo de médio tráfego · 3 coletivo de alto tráfego" },
{ nome: "Pavimentos", tipoDado: "inteiro", escopo: "instancia", valor: 2, grupo: "Cargas (Tabela 1)", descricao: "Nº de pavimentos do edifício (Tabela 1: 2, 5, 10, 20, 30 — cai no bloco igual ou maior)" },
{ nome: "Regiao", tipoDado: "inteiro", escopo: "instancia", valor: 5, grupo: "Cargas (Tabela 1)", descricao: "Região do país I a V (1 a 5) pela NBR 10821-2, Fig. 4 — NÃO lida: V (a mais exigente) até ser informada" },
{ nome: "Livre", tipoDado: "comprimento", escopo: "instancia", formula: "Comprimento - Sec_montante", grupo: "Quantidades" },
{ nome: "N_barras", tipoDado: "inteiro", escopo: "instancia", formula: "max(1; teto((Livre - Vao_luz)/(Vao_luz + Larg_barra) - 0.000001))", grupo: "Norma" },
{ nome: "Gap_barras", tipoDado: "comprimento", escopo: "instancia", formula: "(Livre - N_barras*Larg_barra)/(N_barras + 1)", grupo: "Norma" },
{ nome: "H_livre", tipoDado: "comprimento", escopo: "instancia", formula: "Altura - Sec_corrimao - Rodape", grupo: "Norma" },
{ nome: "N_trav", tipoDado: "inteiro", escopo: "instancia", formula: "max(1; teto((H_livre - Vao_luz)/(Vao_luz + Larg_trav) - 0.000001))", grupo: "Norma" },
{ nome: "Gap_trav", tipoDado: "comprimento", escopo: "instancia", formula: "(H_livre - N_trav*Larg_trav)/(N_trav + 1)", grupo: "Norma" },
{ nome: "Vao_real", tipoDado: "comprimento", escopo: "instancia", formula: "se(Modo = 1; Gap_barras; se(Modo = 2; Gap_trav; 0))", grupo: "Norma", descricao: "O vão-luz que a geometria entrega (0 no vidro)" },
{ nome: "Carga_uso", tipoDado: "numero", escopo: "instancia", formula: e.uso, grupo: "Cargas (Tabela 1)", descricao: "Carga horizontal de uso do ensaio (N/m); deslocamento ≤ 25 mm, residual ≤ 3 mm (5.1.1)" },
{ nome: "Carga_seguranca", tipoDado: "numero", escopo: "instancia", formula: e.seguranca, grupo: "Cargas (Tabela 1)", descricao: "Carga de segurança do ensaio (N/m); deslocamento ≤ 150 mm (5.1.2); na vertical ≤ 20 mm (5.2); impacto de 600 J (5.3)" },
{ nome: "Conforme", tipoDado: "numero", escopo: "instancia", formula: "se(Altura >= " + g + " e Vao_real <= " + (h + 0.000001) + " e Rodape >= " + i + "; 1; 0)", grupo: "Norma", descricao: "1 se a altura, o vão-luz e a barreira de piso atendem à NBR 14718" }
],
tipos: [
{ id: "gcb", nome: "Barras verticais (vão-luz ≤ 11 cm)", valores: { Modo: 1 } },
{ id: "gct", nome: "Travessas horizontais + fechamento interno até 45 cm", valores: { Modo: 2 } },
{ id: "gcv", nome: "Vidro laminado (painel)", valores: { Modo: 3 } }
],
solidos: m,
quantitativo: { unidade: "m", quantidade: "Comprimento", codigo: "", fonte: "", descricao: "Guarda-corpo de aço (barras verticais, travessas ou vidro) — NBR 14718:2019" }
}]);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
