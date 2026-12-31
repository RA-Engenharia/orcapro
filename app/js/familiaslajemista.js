/*RA:3be6009d073ba6ca112740e7dfa0eb6c:f3042b0db09273d4ad14b8c61f4f98dc*/
(function (a) {
"use strict";
function b(t, u) { if (a[t]) return a[t]; if (typeof require === "function") { try { return require(u); } catch (v) {} } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("LajesMista", "./lajesmista.js"), e = b("LajesMistaGeo", "./lajesmistageo.js");
if (!c || !c.registrar || !d || !e) return;
var f = 24;
var g = function (t) { return Math.round(t * 1e6) / 1e6; };
var h = [], i;
for (i = 1; i <= f; i++) {
var j = "(" + (i - 1) + ")*Passo", k = "Ondas >= " + i;
var l = function (t) { return j + " + " + t; };
var m = "Vale + Alma", n = "Vale + Alma + Mesa";
h.push({ id: "ch" + i, nome: "Chapa — onda " + i, forma: "extrusao", plano: "frente", x: "0", y: "0", z: "se(D_x = 1; Largura; 0)", rot: "se(D_x = 1; 90; 0)", altura: "Comprimento", material: "Material_chapa", visivel: k,
contorno: [[j, "0"], [l("Vale"), "0"], [l(m), "H_perfil"], [l(n), "H_perfil"], [l("Passo"), "0"],
[l("Passo"), "T_chapa"], [l(n), "H_perfil + T_chapa"], [l(m), "H_perfil + T_chapa"], [l("Vale"), "T_chapa"], [j, "T_chapa"]] });
h.push({ id: "co" + i, nome: "Concreto — onda " + i, forma: "extrusao", plano: "frente", x: "0", y: "0", z: "se(D_x = 1; Largura; 0)", rot: "se(D_x = 1; 90; 0)", altura: "Comprimento", material: "Material_concreto", visivel: k,
contorno: [[j, "T_chapa"], [l("Vale"), "T_chapa"], [l(m), "H_perfil + T_chapa"], [l(n), "H_perfil + T_chapa"], [l("Passo"), "T_chapa"], [l("Passo"), "H_total"], [j, "H_total"]] });
}
h.push({ id: "tela", nome: "Tela soldada (representação: 2 camadas de fio)", forma: "caixa", x: "se(D_x = 1; Comprimento/2; Largura/2)", y: "H_total - Cob_tela - 2*D_fio", z: "se(D_x = 1; Largura/2; Comprimento/2)",
dx: "se(D_x = 1; Comprimento; Largura)", dy: "2*D_fio", dz: "se(D_x = 1; Largura; Comprimento)", material: "Material_aco", visivel: "D_fio > 0" });
var o = [];
d.series({ tipo: "steel-deck", semUsuario: true }).forEach(function (t) {
var u = d.perfilSteelDeck(t), v = [];
if (/MEDIDA/.test(t.geometria.mesaSuperiorOrigem || "")) v.push("mesa superior " + t.geometria.mesaSuperiorMm + " mm MEDIDA no desenho do catálogo (não é cota impressa)");
if (/NÃO publicada/.test(t.geometria.coberturaTelaOrigem || "")) v.push("cobertura da tela de " + t.geometria.coberturaTelaMm + " mm é padrão editável (o catálogo não a publica)");
d.alturasCm(t).forEach(function (w) {
var x = d.quantitativos(t, { hCm: w.hCm }, { hCm: w.hCm }), y = t.tabela.tipo === "sobrecarga-por-vao-unica" ? t.tabela.linhas.filter(function (C) { return Math.abs(C.hMm / 10 - w.hCm) < 1e-9; })[0] : null;
var z = (y && y.tela) || (function () { var C = null; (t.concreto || []).forEach(function (D) { if (D.h === w.hCm && D.tela) C = D.tela; }); return C; })();
var A = z ? (e.fioDeTela(z.composicao) || 0) : 0;
var B = y ? y.pesoProprioKnM2 : (function () { var C = 0; (t.concreto || []).forEach(function (D) { if (D.h === w.hCm) C = D.pesoPropriokgM2 * 9.80665 / 1000; }); return g(C); })();
o.push({ id: "sd-" + t.id + "-h" + Math.round(w.hCm * 10), nome: t.fabricante + " " + t.designacao + " · h " + Math.round(w.hCm * 10) + " mm",
fonte: d.fonteTxt(t) + (v.length ? " · ASSUMIDO: " + v.join("; ") : ""),
valores: { H_total: w.hCm / 100, Passo: u.passo, Vale: u.vale, Mesa: u.mesa, Base_nerv: u.base, H_perfil: u.altura, T_chapa: u.t, Cob_tela: u.cobTela, D_fio: A,
Peso_chapa: t.fisicas.pesoKgM2, Consumo_concreto: x.publicado.consumoConcretoM3M2 || 0, Peso_proprio: B || 0, Peso_tela: (z && z.pesoKgM2) || 0 } });
});
});
var p = [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 4.0, grupo: "Dimensões", descricao: "Ao longo das nervuras (m): é o vão que as tabelas do fabricante usam" },
{ nome: "Ondas", tipoDado: "inteiro", escopo: "instancia", valor: 10, grupo: "Dimensões", descricao: "Número de ondas inteiras na largura (máx. " + f + "); Largura = Ondas × Passo" },
{ nome: "Direcao", tipoDado: "inteiro", escopo: "instancia", valor: 1, grupo: "Dimensões", descricao: "1 = nervuras ao longo de X · 2 = ao longo de Z" },
{ nome: "H_total", tipoDado: "comprimento", escopo: "tipo", valor: 0.14, grupo: "Catálogo", descricao: "Altura total da laje (chapa + concreto)" },
{ nome: "Passo", tipoDado: "comprimento", escopo: "tipo", valor: 0.274, grupo: "Catálogo", descricao: "Distância entre ondas (catálogo)" },
{ nome: "Vale", tipoDado: "comprimento", escopo: "tipo", valor: 0.119, grupo: "Catálogo", descricao: "Largura do vale (mesa inferior) entre as nervuras" },
{ nome: "Mesa", tipoDado: "comprimento", escopo: "tipo", valor: 0.113, grupo: "Catálogo", descricao: "Largura da mesa superior da nervura (Metform: medida no desenho)" },
{ nome: "Base_nerv", tipoDado: "comprimento", escopo: "tipo", valor: 0.155, grupo: "Catálogo", descricao: "Largura da base da nervura (pé a pé)" },
{ nome: "H_perfil", tipoDado: "comprimento", escopo: "tipo", valor: 0.075, grupo: "Catálogo", descricao: "Altura da nervura da chapa" },
{ nome: "T_chapa", tipoDado: "comprimento", escopo: "tipo", valor: 0.00095, grupo: "Catálogo", descricao: "Espessura nominal da chapa" },
{ nome: "Cob_tela", tipoDado: "comprimento", escopo: "tipo", valor: 0.02, grupo: "Catálogo", descricao: "Distância da face superior do concreto até a tela (Perfilor: 20 mm; Metform: padrão editável)" },
{ nome: "D_fio", tipoDado: "comprimento", escopo: "tipo", valor: 0.0038, grupo: "Catálogo", descricao: "Diâmetro do fio da tela (0 = sem tela especificada na fonte)" },
{ nome: "Peso_chapa", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Peso da chapa publicado pelo fabricante (kg/m²)" },
{ nome: "Consumo_concreto", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Consumo de concreto publicado (m³/m²)" },
{ nome: "Peso_proprio", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Peso próprio da laje publicado (kN/m²)" },
{ nome: "Peso_tela", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Peso da tela soldada publicado (kg/m²; 0 = não publicado)" },
{ nome: "Material_chapa", tipoDado: "material", escopo: "tipo", valor: "Aço", grupo: "Materiais" },
{ nome: "Material_concreto", tipoDado: "material", escopo: "tipo", valor: "Concreto", grupo: "Materiais" },
{ nome: "Material_aco", tipoDado: "material", escopo: "tipo", valor: "Aço", grupo: "Materiais" },
{ nome: "Largura", tipoDado: "comprimento", escopo: "instancia", formula: "Ondas*Passo", grupo: "Quantidades", descricao: "Largura da laje = Ondas × Passo" },
{ nome: "Alma", tipoDado: "comprimento", escopo: "instancia", formula: "(Base_nerv - Mesa)/2", grupo: "Quantidades", descricao: "Projeção horizontal de cada alma (almas retas e simétricas: modelagem da RA)" },
{ nome: "D_x", tipoDado: "inteiro", escopo: "instancia", formula: "se(Direcao = 1; 1; 0)", grupo: "Quantidades" },
{ nome: "H_h", tipoDado: "comprimento", escopo: "instancia", formula: "H_total - H_perfil - T_chapa", grupo: "Quantidades", descricao: "Capa de concreto acima da chapa" },
{ nome: "Area", tipoDado: "area", escopo: "instancia", formula: "Comprimento*Largura", grupo: "Quantidades" },
{ nome: "Vol_concreto", tipoDado: "volume", escopo: "instancia", formula: "Comprimento*Ondas*(Passo*H_total - H_perfil*(Alma + Mesa) - T_chapa*Passo)", grupo: "Quantidades", descricao: "Concreto da geometria (confere com o publicado dentro de ~1 mm de altura equivalente)" },
{ nome: "Vol_chapa", tipoDado: "volume", escopo: "instancia", formula: "Comprimento*Ondas*T_chapa*Passo", grupo: "Quantidades", descricao: "Volume da faixa de chapa modelada (não inclui as mossas)" },
{ nome: "Massa_chapa", tipoDado: "numero", escopo: "instancia", formula: "Peso_chapa*Area", grupo: "Quantidades", descricao: "Massa da chapa (kg) pelo peso PUBLICADO" },
{ nome: "Massa_tela", tipoDado: "numero", escopo: "instancia", formula: "Peso_tela*Area", grupo: "Quantidades", descricao: "Massa da tela (kg) pelo peso publicado (0 = não publicado)" },
{ nome: "Concreto_publicado", tipoDado: "volume", escopo: "instancia", formula: "Consumo_concreto*Area", grupo: "Quantidades", descricao: "Concreto pelo consumo PUBLICADO (m³)" },
{ nome: "Capacidade_ok", tipoDado: "inteiro", escopo: "instancia", formula: "se(Ondas <= " + f + "; 1; 0)", grupo: "Quantidades", descricao: "0 se precisa de mais de " + f + " ondas (a família só desenha " + f + ")" }
];
var q = [];
d.series({ tipo: "painel-wall", semUsuario: true }).forEach(function (t) {
var u = t.dimensoes[0], v = t.tabela.opcoes, w = null;
v.forEach(function (x) { if (x.cargaKgfM2 != null) w = x; });
q.push({ id: "pw-" + t.id, nome: t.fabricante + " " + t.designacao + " (" + u.larguraMm + " × " + u.comprimentoMm + " mm)",
fonte: d.fonteTxt(t) + " · ASSUMIDO: espessura das placas cimentícias = " + (17) + "% da espessura (fração em volume do fibrocimento da Eternit 14% a 20%; a espessura da placa não é publicada)",
valores: { Espessura: t.espessuraMm / 1000, Frac_fibro: 0.17, L_painel: u.larguraMm / 1000, C_painel: u.comprimentoMm / 1000, Peso_m2: u.pesoKgM2, Esp_apoio_max: w.espacamentoMm / 1000, Carga_tabelada: w.cargaKgfM2 } });
});
var r = [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 2.5, grupo: "Dimensões", descricao: "Ao longo do comprimento do painel (perpendicular aos apoios)" },
{ nome: "Largura", tipoDado: "comprimento", escopo: "instancia", valor: 2.4, grupo: "Dimensões", descricao: "Ao longo dos apoios" },
{ nome: "Espessura", tipoDado: "comprimento", escopo: "tipo", valor: 0.04, grupo: "Catálogo", descricao: "Espessura do painel (catálogo)" },
{ nome: "Frac_fibro", tipoDado: "numero", escopo: "tipo", valor: 0.17, grupo: "Catálogo", descricao: "Fração em volume do fibrocimento (as duas faces): ASSUMIDO (Eternit: 14% a 20%); a espessura da placa não é publicada" },
{ nome: "L_painel", tipoDado: "comprimento", escopo: "tipo", valor: 1.2, grupo: "Catálogo", descricao: "Largura do painel de fábrica" },
{ nome: "C_painel", tipoDado: "comprimento", escopo: "tipo", valor: 2.5, grupo: "Catálogo", descricao: "Comprimento do painel de fábrica (1ª dimensão do catálogo)" },
{ nome: "Peso_m2", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Peso do painel publicado (kg/m²)" },
{ nome: "Esp_apoio_max", tipoDado: "comprimento", escopo: "tipo", valor: 1.25, grupo: "Catálogo", descricao: "Maior espaçamento entre apoios com carga tabelada (m)" },
{ nome: "Carga_tabelada", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Carga distribuída publicada nesse espaçamento (kgf/m²; a fonte não diz se inclui o peso próprio)" },
{ nome: "Material_face", tipoDado: "material", escopo: "tipo", valor: "Fibrocimento", grupo: "Materiais" },
{ nome: "Material_miolo", tipoDado: "material", escopo: "tipo", valor: "Madeira", grupo: "Materiais" },
{ nome: "Esp_face", tipoDado: "comprimento", escopo: "instancia", formula: "Frac_fibro*Espessura/2", grupo: "Quantidades", descricao: "Espessura de cada placa cimentícia (assumida)" },
{ nome: "Esp_miolo", tipoDado: "comprimento", escopo: "instancia", formula: "Espessura - 2*Esp_face", grupo: "Quantidades" },
{ nome: "Area", tipoDado: "area", escopo: "instancia", formula: "Comprimento*Largura", grupo: "Quantidades" },
{ nome: "Pecas_painel", tipoDado: "numero", escopo: "instancia", formula: "Area/(L_painel*C_painel)", grupo: "Quantidades", descricao: "Painéis de fábrica por área (sem juntas, cortes e perdas)" },
{ nome: "Massa", tipoDado: "numero", escopo: "instancia", formula: "Peso_m2*Area", grupo: "Quantidades", descricao: "Massa pelo peso PUBLICADO (kg)" }
];
var s = [
{ id: "fi", nome: "Placa cimentícia inferior", forma: "caixa", x: "Comprimento/2", y: "0", z: "Largura/2", dx: "Comprimento", dy: "Esp_face", dz: "Largura", material: "Material_face" },
{ id: "mi", nome: "Miolo de madeira", forma: "caixa", x: "Comprimento/2", y: "Esp_face", z: "Largura/2", dx: "Comprimento", dy: "Esp_miolo", dz: "Largura", material: "Material_miolo" },
{ id: "fs", nome: "Placa cimentícia superior", forma: "caixa", x: "Comprimento/2", y: "Esp_face + Esp_miolo", z: "Largura/2", dx: "Comprimento", dy: "Esp_face", dz: "Largura", material: "Material_face" }
];
c.registrar([{
id: "ra-laje-steel-deck", nome: "Laje steel deck (chapa colaborante + concreto + tela)", categoria: "laje", hospedagem: "livre",
descricao: "Laje mista com fôrma de aço trapezoidal incorporada (Perfilor Polydeck 59S, Metform MF-50 e MF-75): chapa, concreto e tela como sólidos reais. Os tipos vêm do catálogo dos fabricantes (com a fonte e a página); duplicar um tipo e mudar os parâmetros o marca como parâmetro do usuário (a tabela do fabricante deixa de valer). A verificação normativa é do calculista.",
justificativaForma: "A laje steel deck é uma chapa dobrada em ondas trapezoidais cheia de concreto até a face superior. A família extruda o contorno real de cada onda (as cotas — passo, vale, base, altura — são do catálogo; a mesa superior do Metform é medida no desenho).",
parametros: p, tipos: o, solidos: h,
quantitativo: { unidade: "m2", quantidade: "Area", codigo: "", fonte: "", descricao: "Laje steel deck (chapa de aço colaborante + concreto + tela) — catálogo de fabricantes" }
}, {
id: "ra-laje-painel-wall", nome: "Laje seca de Painel Wall (placas cimentícias + miolo de madeira)", categoria: "laje", hospedagem: "livre",
descricao: "Laje seca/mezanino de painel sanduíche (miolo de madeira laminada/sarrafeada e placas cimentícias nas faces) apoiada em perfis metálicos ou de madeira (Decorlit e Eternit). Os tipos vêm do catálogo (com a fonte e a página); a espessura das placas das faces é ASSUMIDA (fração de fibrocimento da Eternit) porque nenhum fabricante a publica.",
justificativaForma: "O Painel Wall é uma placa maciça de três camadas: duas placas cimentícias finas e o miolo de madeira. A família modela as três camadas como caixas contínuas (juntas e cortes de painel: use o motor puro js/lajesmistageo.js).",
parametros: r, tipos: q, solidos: s,
quantitativo: { unidade: "m2", quantidade: "Area", codigo: "", fonte: "", descricao: "Laje seca de Painel Wall — catálogo de fabricantes" }
}]);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
