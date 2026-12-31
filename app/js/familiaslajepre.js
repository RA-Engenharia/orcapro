/*RA:2c004fdf95c5c0d3dd443f1eaaa369f5:12e60b7eb710cd660ac425a6a4c79fea*/
(function (a) {
"use strict";
function b(r, s) { if (a[r]) return a[r]; if (typeof require === "function") { try { return require(s); } catch (t) {} } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("LajesPre", "./lajespre.js");
if (!c || !c.registrar || !d) return;
var e = 36;
var f = function (r) { return "se(D_x; " + r[0] + "; " + r[1] + ")"; };
var g = [];
var h;
for (h = 1; h <= e; h++) {
var i = "I_ef*" + (h - 0.5), j = "N_cel >= " + h;
g.push({ id: "v" + h, nome: "Vigota " + h, forma: "caixa", x: f(["Comprimento/2", i]), y: "0", z: f([i, "Comprimento/2"]), dx: f(["Comprimento", "B_vigota"]), dy: "H_base", dz: f(["B_vigota", "Comprimento"]), material: "Material_concreto", visivel: j });
g.push({ id: "n" + h, nome: "Nervura " + h, forma: "caixa", x: f(["Comprimento/2", i]), y: "H_base", z: f([i, "Comprimento/2"]), dx: f(["Comprimento", "Nerv"]), dy: "H_ench - H_base", dz: f(["Nerv", "Comprimento"]), material: "Material_concreto", visivel: j });
g.push({ id: "pe" + h, nome: "Nervura (pé esquerdo) " + h, forma: "caixa", x: f(["Comprimento/2", i + " - (Nerv + B_vigota)/4"]), y: "0", z: f([i + " - (Nerv + B_vigota)/4", "Comprimento/2"]), dx: f(["Comprimento", "(Nerv - B_vigota)/2"]), dy: "H_base", dz: f(["(Nerv - B_vigota)/2", "Comprimento"]), material: "Material_concreto", visivel: j + " e Nerv > B_vigota + 0.000001" });
g.push({ id: "pd" + h, nome: "Nervura (pé direito) " + h, forma: "caixa", x: f(["Comprimento/2", i + " + (Nerv + B_vigota)/4"]), y: "0", z: f([i + " + (Nerv + B_vigota)/4", "Comprimento/2"]), dx: f(["Comprimento", "(Nerv - B_vigota)/2"]), dy: "H_base", dz: f(["(Nerv - B_vigota)/2", "Comprimento"]), material: "Material_concreto", visivel: j + " e Nerv > B_vigota + 0.000001" });
}
for (h = 0; h <= e; h++) {
var k = "(" + h + " = 0 ou " + h + " = N_cel)", l = "se(" + h + " = 0; W_ench/4; se(" + h + " = N_cel; Largura - W_ench/4; I_ef*" + h + "))", m = "se(" + k + "; W_ench/2; W_ench)";
var n = "se(" + h + " = 0; Gap/4; se(" + h + " = N_cel; Largura - Gap/4; I_ef*" + h + "))", o = "se(" + k + "; Gap/2; Gap)";
g.push({ id: "ec" + h, nome: "Enchimento " + h + " (corpo)", forma: "caixa", x: f(["Comprimento/2", l]), y: "se(Degrau = 1; H_base; 0)", z: f([l, "Comprimento/2"]), dx: f(["Comprimento", m]), dy: "se(Degrau = 1; H_ench - H_base; H_ench)", dz: f([m, "Comprimento"]), material: "Material_ench", visivel: "N_cel >= " + h });
g.push({ id: "ep" + h, nome: "Enchimento " + h + " (pé)", forma: "caixa", x: f(["Comprimento/2", n]), y: "0", z: f([n, "Comprimento/2"]), dx: f(["Comprimento", o]), dy: "H_base", dz: f([o, "Comprimento"]), material: "Material_ench", visivel: "N_cel >= " + h + " e Degrau = 1" });
}
g.push({ id: "capa", nome: "Capa de concreto", forma: "caixa", x: f(["Comprimento/2", "Largura/2"]), y: "H_ench", z: f(["Largura/2", "Comprimento/2"]), dx: f(["Comprimento", "Largura"]), dy: "H_capa", dz: f(["Largura", "Comprimento"]), material: "Material_concreto" });
var p = [], q = [];
d.series({ semUsuario: true }).forEach(function (r) {
if (!r.intereixo || r.hEnch == null || (r.tabela && r.tabela.tipo === "vao-maximo-por-painel")) return;
var s = d.geometria(r);
p.push({ id: "lp-" + r.id, nome: r.fabricante + " " + r.designacao + (r.enchimento === "eps" ? " EPS" : " cerâmica") + (r.tipoVigota === "VP" ? " (vigota protendida)" : ""),
fonte: d.fonteTxt(r) + (s.assumidos.length ? " · ASSUMIDO: " + s.assumidos.join("; ") : ""),
valores: { Intereixo: r.intereixo / 100, B_vigota: r.bVigota / 100, H_base: s.hBase, H_ench: r.hEnch / 100, H_capa: r.hCapa / 100, L_ench: s.wEnch, Compr_ench: s.comprEnch || 0, Tipo_ench: r.enchimento === "eps" ? 1 : 2, Material_ench: r.enchimento === "eps" ? "EPS" : "Cerâmica", Peso_proprio: r.pesoProprio, Consumo_concreto: r.consumoConcreto } });
});
c.registrar([{
id: "ra-laje-pre", nome: "Laje pré-fabricada (vigota + enchimento + capa)", categoria: "laje", hospedagem: "livre",
descricao: "Laje unidirecional de vigotas pré-fabricadas (treliçada ou protendida) com enchimento de EPS ou cerâmica, nervuras e capa como peças reais. Os tipos vêm do catálogo dos fabricantes (com a fonte); duplicar um tipo e mudar os parâmetros o marca como parâmetro do usuário.",
justificativaForma: "A laje pré-fabricada é um conjunto de prismas retos: vigota (base de concreto), enchimento (bloco de EPS ou lajota cerâmica), nervuras moldadas no local e capa. Essa é a forma real das peças; as dimensões vêm do catálogo do fabricante.",
parametros: [
{ nome: "Comprimento", tipoDado: "comprimento", escopo: "instancia", valor: 4.0, grupo: "Dimensões", descricao: "Ao longo das vigotas (m): é o vão que a tabela do fabricante usa" },
{ nome: "Largura", tipoDado: "comprimento", escopo: "instancia", valor: 3.0, grupo: "Dimensões", descricao: "Perpendicular às vigotas (m): onde o intereixo se repete" },
{ nome: "Direcao", tipoDado: "inteiro", escopo: "instancia", valor: 1, grupo: "Dimensões", descricao: "1 = nervuras ao longo de X · 2 = ao longo de Z" },
{ nome: "Intereixo", tipoDado: "comprimento", escopo: "tipo", valor: 0.42, grupo: "Catálogo" },
{ nome: "B_vigota", tipoDado: "comprimento", escopo: "tipo", valor: 0.12, grupo: "Catálogo", descricao: "Largura da base de concreto da vigota" },
{ nome: "H_base", tipoDado: "comprimento", escopo: "tipo", valor: 0.03, grupo: "Catálogo", descricao: "Altura da base de concreto da vigota" },
{ nome: "H_ench", tipoDado: "comprimento", escopo: "tipo", valor: 0.07, grupo: "Catálogo", descricao: "Altura do enchimento (NBR 14859-1:2002, he)" },
{ nome: "H_capa", tipoDado: "comprimento", escopo: "tipo", valor: 0.04, grupo: "Catálogo", descricao: "Altura da capa (NBR 14859-1:2002, hc; mínimo resistente da Tabela 8)" },
{ nome: "L_ench", tipoDado: "comprimento", escopo: "tipo", valor: 0.30, grupo: "Catálogo", descricao: "Largura do enchimento" },
{ nome: "Compr_ench", tipoDado: "comprimento", escopo: "tipo", valor: 0.20, grupo: "Catálogo", descricao: "Comprimento da peça de enchimento ao longo da vigota (0 = não informado)" },
{ nome: "Tipo_ench", tipoDado: "inteiro", escopo: "tipo", valor: 2, grupo: "Catálogo", descricao: "1 = EPS · 2 = cerâmica" },
{ nome: "Peso_proprio", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Peso próprio publicado pelo fabricante (kgf/m²)" },
{ nome: "Consumo_concreto", tipoDado: "numero", escopo: "tipo", valor: 0, grupo: "Catálogo", descricao: "Consumo de concreto no local publicado (L/m²)" },
{ nome: "Material_concreto", tipoDado: "material", escopo: "tipo", valor: "Concreto", grupo: "Materiais" },
{ nome: "Material_ench", tipoDado: "material", escopo: "tipo", valor: "Cerâmica", grupo: "Materiais" },
{ nome: "H_total", tipoDado: "comprimento", escopo: "instancia", formula: "H_ench + H_capa", grupo: "Quantidades" },
{ nome: "N_cel", tipoDado: "inteiro", escopo: "instancia", formula: "max(1; teto(Largura/Intereixo - 0.000001))", grupo: "Quantidades", descricao: "Número de vigotas (uma por célula)" },
{ nome: "I_ef", tipoDado: "comprimento", escopo: "instancia", formula: "Largura/N_cel", grupo: "Quantidades", descricao: "Intereixo efetivo (≤ nominal)" },
{ nome: "W_ench", tipoDado: "comprimento", escopo: "instancia", formula: "L_ench - (Intereixo - I_ef)", grupo: "Quantidades", descricao: "Largura efetiva do enchimento (encolhe junto com o intereixo)" },
{ nome: "Nerv", tipoDado: "comprimento", escopo: "instancia", formula: "Intereixo - L_ench", grupo: "Quantidades", descricao: "Largura da nervura moldada no local" },
{ nome: "Gap", tipoDado: "comprimento", escopo: "instancia", formula: "I_ef - B_vigota", grupo: "Quantidades", descricao: "Vão livre entre as bases de duas vigotas" },
{ nome: "Degrau", tipoDado: "inteiro", escopo: "instancia", formula: "se(L_ench > Intereixo - B_vigota + 0.000001; 1; 0)", grupo: "Quantidades", descricao: "1 se o enchimento apoia nas abas da base da vigota (EPS mais largo que o vão entre bases)" },
{ nome: "D_x", tipoDado: "inteiro", escopo: "instancia", formula: "se(Direcao = 1; 1; 0)", grupo: "Quantidades" },
{ nome: "Area", tipoDado: "area", escopo: "instancia", formula: "Comprimento*Largura", grupo: "Quantidades" },
{ nome: "Vigotas_m", tipoDado: "comprimento", escopo: "instancia", formula: "N_cel*Comprimento", grupo: "Quantidades", descricao: "Metros de vigota" },
{ nome: "Pecas_ench", tipoDado: "numero", escopo: "instancia", formula: "se(Compr_ench > 0; N_cel*Comprimento/Compr_ench; 0)", grupo: "Quantidades", descricao: "Peças de enchimento (0 se o comprimento da peça não foi informado)" },
{ nome: "Vol_capa", tipoDado: "volume", escopo: "instancia", formula: "Area*H_capa", grupo: "Quantidades" },
{ nome: "Vol_nervuras", tipoDado: "volume", escopo: "instancia", formula: "N_cel*Comprimento*(Nerv*(H_ench - H_base) + se(Nerv > B_vigota; (Nerv - B_vigota)*H_base; 0))", grupo: "Quantidades" },
{ nome: "Capacidade_ok", tipoDado: "inteiro", escopo: "instancia", formula: "se(N_cel <= " + e + "; 1; 0)", grupo: "Quantidades", descricao: "0 se a largura precisa de mais de " + e + " vigotas (a família só desenha " + e + ")" }
],
tipos: p,
solidos: g,
quantitativo: { unidade: "m2", quantidade: "Area", codigo: "", fonte: "", descricao: "Laje pré-fabricada (vigota treliçada/protendida + enchimento + capa) — catálogo de fabricantes" }
}]);
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
