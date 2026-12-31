/*RA:cceb99c310fc4150fe2710788cb21eb8:6c2e26c71b8a20d7358b0b9b310b462b*/
(function (a) {
"use strict";
function b(A, B) { if (a[A]) return a[A]; if (typeof require === "function") { try { return require(B); } catch (C) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js"), e = b("EleFamilias3", "./elefamilias3.js");
b("EleFotoModulo", "./elefotomodulo.js");
var f = e.util.P, g = e.util.comuns, h = e.util.familia;
var i = "não informado pelo fabricante", j = "SINAPI 06/2026 ";
var k = "10 anos (90 dias legal + 9 anos e 9 meses contratual)";
var l = "Placa 4×2 de 115 × 73 mm: medida informada pelo Rogério em 28/10/2026 para a linha (o varejo publica 120 × 83: conferir na ficha do modelo comprado)";
function m(A, B, C) {
var D = g(f("Peso_kg", "numero", 0, "Propriedades físicas", "Peso líquido publicado na página do produto (kg)"), B);
D.forEach(function (E) {
if (E.nome === "Altura_montagem") { E.valor = A; E.descricao = "Do piso ao centro da placa"; }
if (E.nome === "Nivel_fonte") E.valor = "primaria-lida";
});
return D.concat([f("Preco_pendente", "texto", C || "", "Catálogo e preço", "Por que a peça sai sem preço"),
f("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")]);
}
function n(A) {
var B = "Propriedades físicas";
return [f("Corrente", "texto", A.corrente || i, "Elétrica"), f("Tensao_nominal", "texto", A.tensao || i, "Elétrica"), f("Potencia_ficha", "texto", A.potencia || i, "Elétrica"),
f("Grau_protecao", "texto", A.ip || i, B, "Grau de proteção IP"), f("Norma", "texto", A.norma || i, B), f("Garantia", "texto", A.garantia || k, B, "Página do produto"),
f("Material_descricao", "texto", A.material, B), f("Instalacao_ficha", "texto", A.instalacao || "Instalar por profissional habilitado, com a energia desligada", B), f("Manutencao", "texto", i, B)];
}
var o = [{ id: "el", nome: "Eletroduto", sistema: "eletrica", dn: 25, x: "0", y: "Altura_montagem", z: "-0.03", papel: "entrada", dir: { x: 0, y: 0, z: -1 }, origemPos: "catalogo",
aConferir: "eletroduto (fora do escopo hidrossanitário): o tubo chega por dentro da parede" }];
function p(A, B, C, D, E) {
return [{ id: "ponto", nome: A, forma: "gerada", gerador: B, x: "0", y: "Altura_montagem", z: "0", material: "Material", p: C,
env: { x: "0", y: "0 - " + E + "/2", z: "0.00475", dx: D, dy: E, dz: "0.0095" } }];
}
function q(A) {
var B = [{ id: "cp", nome: "Com suporte e placa 4×2 (" + A.codigo + ")", valores: { Codigo_fabricante: A.codigo, Peso_kg: A.peso, Fonte: A.fonte } },
{ id: "sm", nome: "Só o módulo (" + A.codigo + "), para placa composta", valores: { Codigo_fabricante: A.codigo, Peso_kg: A.peso, Fonte: A.fonte, Placa: false } }];
if (A.sinapi) B.forEach(function (C) { var D = A.sinapi[C.id]; C.codigo = D[0]; C.fonte = j + D[0] + " — " + D[1]; });
return h({
id: A.id, nome: A.nome, ifc: A.ifc || "IFCOUTLET", descricao: A.descricao + " A caixa de embutir 4″ × 2″ é outra peça (família de caixa), como na composição SINAPI.",
parametros: [f("Placa", "simnao", true, "Construção", "Com suporte e placa 4×2"), f("Placa_L", "comprimento", 0.073, "Dimensões", "Largura da placa em pé"), f("Placa_A", "comprimento", 0.115, "Dimensões", "Altura da placa"),
f("Material", "material", "plástico branco", "Materiais", "Cor da placa e do módulo")].concat(n(A.dossie), m(A.altura, A.cota + ". " + l, A.pendente)),
tipos: B,
solidos: p(A.nome, "ele_modulo", { k: String(A.k), placa: "se(Placa; 1; 0)", pl: "Placa_L", pa: "Placa_A" }, "Placa_L", "Placa_A"),
conectores: o
});
}
var r = q({
id: "ele-pulsador-campainha", nome: "Pulsador de campainha", k: 0, codigo: "57115027", peso: 0.014, altura: 1.30, ifc: "IFCSWITCHINGDEVICE",
descricao: "Interruptor pulsador para campainha, 10 A / 250 V, um módulo com o sino em relevo (Tramontina Liz). Volta sozinho: acende só enquanto apertado.",
fonte: "Tramontina 57115027, ficha DT-019-Rev.01: 22 × 42 × 40,5 mm", cota: "Sino, ponto e bornes: lidos nas fotos do código",
dossie: { corrente: "10 A", tensao: "250 V~", ip: "IP20", norma: "ABNT NBR NM 60669-1; portaria Inmetro 028/2022", material: "termoplástico antichama, acabamento brilho" },
sinapi: { cp: ["91985", "INTERRUPTOR PULSADOR CAMPAINHA (1 MÓDULO), 10A/250V, INCLUINDO SUPORTE E PLACA - FORNECIMENTO E INSTALAÇÃO. AF_03/2023"],
sm: ["91984", "INTERRUPTOR PULSADOR CAMPAINHA (1 MÓDULO), 10A/250V, SEM SUPORTE E SEM PLACA - FORNECIMENTO E INSTALAÇÃO. AF_03/2023"] }
});
var s = q({
id: "ele-saida-fio", nome: "Saída de fio (tampo com furo de 9,5 mm)", k: 1, codigo: "57115092", peso: 0.006, altura: 1.30,
descricao: "Módulo tampo com um furo de 9,5 mm para a passagem de um cabo (Tramontina Liz). Não é prensa-cabo e não serve para o cabo de chuveiro.",
fonte: "Tramontina 57115092, ficha DT-019-Rev.01: 22 × 42 × 19 mm, furo 9,5 mm", cota: "Garras de trás: proporção das fotos",
dossie: { corrente: "não se aplica (não faz ligação)", tensao: "não se aplica", potencia: "não se aplica", ip: "IP20", material: "termoplástico antichama" },
pendente: "a SINAPI não tem composição de tampo com furo para saída de fio: cotar"
});
var t = q({
id: "ele-tomada-tv", nome: "Tomada de TV SAT coaxial", k: 2, codigo: "57115042", peso: 0.01, altura: 0.30, ifc: "IFCOUTLET",
descricao: "Módulo de tomada de TV/SAT coaxial direta, com conector F (Tramontina Liz).",
fonte: "Tramontina 57115042, página do produto: 45 × 22 × 35 mm (a ficha técnica do código não traz desenho próprio)", cota: "Sextavado, rosca e isolante do conector F: medidos na foto pela largura do módulo (estimativa)",
dossie: { corrente: "não se aplica (sinal)", tensao: "não se aplica (sinal)", potencia: "não se aplica", norma: "portaria Inmetro 090/2022", material: "termoplástico, acabamento brilho; conector F metálico" },
pendente: "a SINAPI não tem composição de tomada de TV coaxial (só o cabo): cotar"
});
var u = q({
id: "ele-tomada-rj45", nome: "Tomada de rede RJ45 Cat 6", k: 3, codigo: "57115056", peso: 0.014, altura: 0.30, ifc: "IFCOUTLET",
descricao: "Módulo de tomada para dados RJ45 categoria 6, com keystone e janela para etiqueta (Tramontina Liz). Cabo AWG 24 a 26.",
fonte: "Tramontina 57115056, fichas DT-066-Rev.03 (keystone) e DT-019 (tampo RJ)", cota: "Janela, contatos e etiqueta: lidos na foto de frente; corpo de trás: envelope de 30 mm da página",
dossie: { corrente: i, tensao: i, potencia: "não se aplica (dados)", norma: "portaria Inmetro 090/2022; Cat 6", material: "termoplástico antichama UL94 V-0; contatos de bronze fosforoso", instalacao: "Cabo AWG 24 a 26 no keystone; por profissional habilitado" },
pendente: "a SINAPI tem a RJ45 98307 e a Cat 6E 106077; nenhuma descreve a Cat 6: cotar ou escolher a composição no orçamento"
});
var v = q({
id: "ele-tomada-usb-c", nome: "Tomada com duas USB-C (carregador)", k: 4, codigo: "57115020", peso: 0.032, altura: 0.30,
descricao: "Módulo carregador com duas portas USB-C, bivolt, 5 V, 2 A somando as duas (Tramontina Liz).",
fonte: "Tramontina 57115020, ficha DT-066: 22 × 42 × 40,5 mm", cota: "Portas e rabichos: lidos nas fotos",
dossie: { corrente: "saída 2 A somando as duas portas (a ficha técnica diz 2,1 A: conferir)", tensao: "127 V / 250 V~, 50/60 Hz", potencia: "10 W máximo (5 V DC)", material: "termoplástico antichama brilhante; contatos de bronze fosforoso", instalacao: "Bornes a parafuso; por profissional habilitado" },
pendente: "a SINAPI não tem composição de tomada USB: cotar"
});
var w = h({
id: "ele-sensor-presenca-parede", nome: "Sensor de presença de parede (embutir 4×2)", ifc: "IFCSENSOR",
descricao: "Sensor de presença de 120° e 9 m, de embutir em caixa 4″ × 2″, com fotocélula e temporizador de 5 s, 1, 5 ou 8 min (Tramontina 57100140). Uso interno, de 1 a 1,8 m do piso. A caixa de embutir é outra peça.",
parametros: [f("Placa_L", "comprimento", 0.082, "Dimensões", "Largura da placa do sensor"), f("Placa_A", "comprimento", 0.122, "Dimensões", "Altura da placa do sensor"),
f("Material", "material", "plástico branco", "Materiais", "Cor da placa"), f("Angulo_deteccao", "numero", 120, "Elétrica", "Ângulo de detecção (graus)"), f("Alcance_m", "numero", 9, "Elétrica", "Alcance (m)")]
.concat(n({ tensao: "127/220 V", potencia: "incandescente 800 W (127 V) / 1200 W (220 V); fluorescente 200 / 300 VA; consumo abaixo de 0,9 W", ip: "uso interno; grau IP não informado pelo fabricante",
garantia: "3 anos (90 dias legal + 2 anos e 9 meses contratual)", material: "materiais metálicos e plásticos isolantes", instalacao: "De 1 a 1,8 m do piso, -20 a +40 °C; por eletricista (manual MI-173)" }),
m(1.30, "Lente, corpo de embutir, marca e fios: medidos nas fotos pela placa de 82 mm (estimativa); não há desenho cotado publicado")),
tipos: [{ id: "t120", nome: "120°, bivolt, com fotocélula (57100140)", codigo: "97595", fonte: j + "97595 — SENSOR DE PRESENÇA COM FOTOCÉLULA, FIXAÇÃO EM PAREDE - FORNECIMENTO E INSTALAÇÃO. AF_09/2024",
valores: { Codigo_fabricante: "57100140", Peso_kg: 0.12, Fonte: "Tramontina 57100140, página do produto (122 × 82 × 41 mm), ficha DT-095-Rev.00 e manual MI-173-Rev.01" } }],
solidos: p("Sensor de presença de parede", "ele_sensor_parede", { pl: "Placa_L", pa: "Placa_A" }, "Placa_L", "Placa_A"),
conectores: o
});
var x = [r, s, t, u, v, w];
var y = { "plástico grafite do módulo": "#46474b", "etiqueta do rj45": "#c2a27a", "lente leitosa do sensor": "#e3e5e3", "isolação marrom": "#6e3f22" };
if (d && d.CORES) Object.keys(y).forEach(function (A) { if (!d.CORES[A]) d.CORES[A] = y[A]; });
if (c && c.registrar) c.registrar(x);
var z = { VERSAO: 1, familias: x, ids: x.map(function (A) { return A.id; }), MATERIAIS_NOVOS: y };
a.EleFamiliasModulo = z;
if (typeof module !== "undefined" && module.exports) module.exports = z;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
