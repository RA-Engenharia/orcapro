/*RA:a1537e3b5f3bac9905931431634d02dd:2aa39fb1433d1b65cdddd57e4ba2afff*/
(function (a) {
"use strict";
function b(tb, ub) {
if (a[tb]) return a[tb];
if (typeof require === "function") { try { return require("./" + ub); } catch (vb) { return null; } }
return null;
}
var c = b("FamiliasMob", "familiasmob.js");
var d = b("EleFamiliasGeo", "elefamiliasgeo.js");
var e = b("EleCatalogoDados", "elecatalogodados.js");
function f(tb, ub) { var vb = typeof tb === "number" ? tb : parseFloat(String(tb == null ? "" : tb).replace(",", ".")); return isFinite(vb) ? vb : ub; }
function g(tb) { return tb == null ? "" : String(tb); }
function h(tb) { return Array.isArray(tb) ? tb : []; }
function i(tb) { return JSON.parse(JSON.stringify(tb)); }
function j(tb) { var ub = e && e.item(tb); if (!ub) throw new Error("catálogo elétrico (L1) sem o item \"" + tb + "\""); return ub; }
function k(tb, ub) { var vb = e && e.cota(tb, ub); if (!vb) throw new Error("catálogo elétrico (L1): o item \"" + tb + "\" não tem a cota \"" + ub + "\""); return vb.valor; }
function l(tb, ub) { return k(tb, ub) / 1000; }
function m(tb, ub, vb) { var wb = e && e.cota(tb, ub); return (wb ? wb.valor : vb) / 1000; }
var n = { "primaria-lida": 0, "secundaria-lida": 1, "decisao-RA": 2, "sem-fonte-conferir": 3 };
function o(tb, ub) {
var vb = "primaria-lida", wb = [], xb = [];
h(tb).forEach(function (yb) {
var zb = j(yb);
Object.keys(zb.cotas).forEach(function (Ab) {
if (ub && ub.indexOf(Ab) < 0) return;
var Bb = e.cota(yb, Ab).nivel;
if ((n[Bb] || 0) > (n[vb] || 0)) vb = Bb;
if (Bb !== "primaria-lida") xb.push(Ab + ": " + Bb);
});
wb.push(zb.fonte.nivel);
});
return { nivel: vb, detalhe: xb };
}
function p(tb) {
return h(tb).map(function (ub) { var vb = j(ub); return vb.fonte.doc + (vb.fonte.pagina ? " p." + vb.fonte.pagina : "") + " [" + vb.fonte.nivel + "]"; }).join(" | ");
}
var q = c.P, r = c.T;
function s(tb, ub, vb, wb, xb, yb) { return q(tb, ub, vb, wb, xb, yb); }
function t() {
return [
s("Item_catalogo", "texto", "", "Fonte", "Id do item no catálogo elétrico da RA (dados-fonte/eletrica/catalogo), de onde saem as cotas do tipo"),
s("Fonte", "texto", "", "Fonte", "Documento e página do fabricante (nível entre colchetes: primaria-lida, secundaria-lida, sem-fonte-conferir)"),
s("Nivel_fonte", "texto", "", "Fonte", "A pior fonte entre as cotas usadas: primaria-lida · secundaria-lida · sem-fonte-conferir (valor usual, NÃO usar em projeto assinado)"),
s("Cotas_a_conferir", "texto", "", "Fonte", "As cotas do tipo que NÃO são de ficha primária (nome: nível); vazio = todas primárias")
];
}
function u(tb, ub) {
var vb = o(tb, ub);
return { Item_catalogo: h(tb)[0], Fonte: p(tb), Nivel_fonte: vb.nivel, Cotas_a_conferir: vb.detalhe.join("; ") };
}
function v(tb, ub, vb, wb) {
var xb = r(tb, ub, vb, p(wb));
return xb;
}
var w = [];
var x = " (modelagem RA — a ficha não publica)";
function y(tb, ub, vb, wb, xb, yb, zb) {
var Ab = { id: tb, nome: ub, sistema: "eletrica", dn: "Entrada_DN", x: vb, y: wb, z: xb, papel: "entrada", dir: yb, origemPos: "catalogo" };
if (zb) Ab.opcional = true;
return Ab;
}
function z(tb) {
var ub = c.def({ id: tb.id, nome: tb.nome, categoria: tb.categoria || "dispositivo_eletrico", descricao: tb.descricao, semOrigem: true, parametros: tb.parametros, tipos: tb.tipos, gerar: tb.gerar, quantDesc: tb.nome });
ub.descricao = tb.descricao;
ub.disciplina = "eletrica";
if (tb.mep) ub.mep = { peca: tb.mep };
if (tb.conectores) ub.conectores = tb.conectores;
ub.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: tb.nome };
ub.catalogo = { ids: tb.ids || [] };
w.push(tb.id);
return ub;
}
function A(tb, ub) { return tb[ub] === true; }
var B = 4 * 25.4;
var C = "Ficha técnica Tigreflex da Tigre, julho de 2025", D = "ABNT NBR 15465 e NBR 5410", E = "PVC antichama, amarelo";
var F = {
cx_4x2_pvc: { corpo: E, norma: D, ip: "IP40", cod: "33043538", ent: "Laterais: 3/4, 1/2 e 3/4; em cima e embaixo: 1/2 e 3/4; fundo: 3/4, 1 e 3/4 (desenho da p. 3; a figura da p. 2 traz duas de 1 ou 3/4)", fonte: C + ", p. 1 a 3" },
cx_4x4_pvc: { corpo: E, norma: D, ip: "IP40", cod: "33043619", ent: "Cada lateral: 3/4, 1/2 e 3/4; fundo: três de 3/4 e duas de 1", fonte: C + ", p. 1 a 3" },
cx_4x4_pvc_wavin: { corpo: "PVC que não propaga chama, preto", norma: "ABNT NBR 15465, NBR 5410 e NBR IEC 60670-1", ip: "", ent: "10 de 20 mm e 6 de 25 mm", temp: "Até 45 °C", peso: 0.069, cod: "11557", fonte: "Ficha técnica Eletroduto Rígido da Amanco Wavin (FTC000021), p. 2 e 13" },
cx_oct_4x4_fundo_movel: { corpo: E, norma: D, ip: "IP40", cod: "33043155", ent: "Até 1 polegada", carga: 8, fonte: C + ", p. 1, 2 e 4" },
cx_oct_3x3_anel: { corpo: E, norma: D, ip: "IP40", ent: "Até 1 polegada na linha; 3/4 nas laterais e no fundo (desenho)", fonte: C + ", p. 1 a 3" }
};
function G(tb) {
var ub = " (vazio = a ficha lida não traz)", vb = "Propriedades", wb = [
s("Modelo_cod", "inteiro", 0, "Dimensões", tb ? "Forma da caixa de PVC: 0 = fundo móvel, com o aro e as orelhas de fora; 1 = 3×3 de anel deslizante. A metálica segue o Material_caixa" : "Forma da caixa de PVC: 0 = amarela, com cinta de encaixe; 1 = preta, para eletroduto rígido. A metálica segue o Material_caixa"),
s("Material_corpo", "texto", "", vb, "Material e cor do corpo" + ub), s("Norma", "texto", "", vb, "Normas citadas na ficha" + ub), s("Grau_protecao", "texto", "", vb, "Grau de proteção" + ub),
s("Entradas", "texto", "", vb, "Entradas de eletroduto que a caixa traz marcadas" + ub), s("Temperatura", "texto", "", vb, "Temperatura de uso" + ub), s("Peso_kg", "numero", 0, vb, "Peso da peça (kg); 0 = a ficha lida não traz, e a soma de peso acusa a falta"),
s("Fonte_propriedades", "texto", "", vb, "Documento e página de onde saíram as propriedades"), s("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
if (tb) wb.splice(6, 0, s("Carga_lingueta_kg", "numero", 0, vb, "Carga que a lingueta do fundo segura (kg; 0 = não tem ou a ficha não traz). Não serve para ventilador nem para o que vibra"));
return wb;
}
function H(tb, ub) {
var vb = F[ub]; if (!vb) return tb;
tb.Material_corpo = vb.corpo; tb.Norma = vb.norma; tb.Grau_protecao = vb.ip; tb.Entradas = vb.ent; tb.Fonte_propriedades = vb.fonte;
if (vb.temp) tb.Temperatura = vb.temp; if (vb.peso) tb.Peso_kg = vb.peso; if (vb.cod) tb.Codigo_fabricante = vb.cod; if (vb.carga) tb.Carga_lingueta_kg = vb.carga; return tb;
}
function I(tb, ub, vb) { return Math.max(ub, Math.min(vb, tb)); }
function J(tb, ub, vb, wb, xb, yb) {
var zb = b("EleFoto", "elefoto.js"); if (!zb) throw new Error("a malha da peça (js/elefoto.js) não carregou");
zb.naCena(tb, ub, vb, { y: yb, mat: xb ? d.MAT.GALV : (g(wb.Material) || d.MAT.PVC_AM) });
}
function K(tb) {
return [
s("Material_caixa", "texto", "PVC", "Materiais", "PVC (antichama, amarela) ou Metalica (chapa estampada, galvanizada): muda a aparência e a composição SINAPI"),
s("Material", "material", "pvc amarelo caixa", "Materiais", "Material do corpo (nome do 3D); a metálica usa o aço galvanizado estampado"),
s("Largura", "comprimento", 0.07, "Dimensões", "Largura do corpo — catálogo"),
s("Altura", "comprimento", 0.1085, "Dimensões", "Altura total, com as orelhas — catálogo"),
s("Profundidade", "comprimento", 0.0475, "Dimensões", "Profundidade — catálogo"),
s("Parede", "comprimento", 0.002, "Dimensões", "Espessura da parede (PVC) ou da chapa (metálica) — a ficha da caixa PVC NÃO publica a espessura: valor usual, a conferir"),
s("Dist_furos", "comprimento", 0.0835, "Dimensões", "Distância entre os furos das orelhas (parafusos do suporte), na vertical — catálogo; metálica: usual (83,5), a conferir"),
s("Dist_furos_h", "comprimento", 0, "Dimensões", "Distância horizontal entre os furos (4×4: 45 mm do catálogo); 0 = um furo por orelha"),
s("Orelha_sai", "comprimento", 0, "Dimensões", "Medida antiga (quanto a borda passa das 4″ nominais). A forma da caixa sai hoje da cota total; fica para o projeto salvo abrir igual"),
s("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra (20 = 1/2″, 25 = 3/4″, 32 = 1″): é o tamanho da boca de ligação; as medalhas da caixa são as do catálogo", "instancia"),
s("Altura_montagem", "comprimento", 0.30, "Restrições", "Do piso ao centro da caixa: a SINAPI separa baixa (0,30 m), média (1,30 m) e alta (2,00 m)", "instancia"),
s("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
].concat(tb || [], G(false), t());
}
function L() {
return [y("el", "Eletroduto (fundo)", "0", "Altura_montagem", "-Profundidade", { x: 0, y: 0, z: -1 }),
y("el_e", "Eletroduto (lateral esquerda)", "-Largura/2", "Altura_montagem", "-Profundidade/2", { x: -1, y: 0, z: 0 }, true),
y("el_d", "Eletroduto (lateral direita)", "Largura/2", "Altura_montagem", "-Profundidade/2", { x: 1, y: 0, z: 0 }, true)];
}
function M() {
return function (tb, ub) {
var vb = /^metal/i.test(g(ub.Material_caixa));
J(tb, "ele_caixa_luz", { mod: vb ? 2 : (Math.round(f(ub.Modelo_cod, 0)) === 1 ? 1 : 0), W: I(f(ub.Largura, 0.07), 0.04, 0.6), H: I(f(ub.Altura, 0.1085), 0.05, 0.6), D: I(f(ub.Profundidade, 0.0475), 0.028, 0.3), t: I(f(ub.Parede, 0.002), 0.0008, 0.006),
fv: Math.max(0, f(ub.Dist_furos, 0.0835)), fh: Math.max(0, f(ub.Dist_furos_h, 0)) }, ub, vb, f(ub.Altura_montagem, 0.3));
};
}
function N(tb, ub, vb, wb) {
var xb = j(vb), yb = u([vb], null), zb = /metal/.test(vb);
var Ab = { Material_caixa: zb ? "Metalica" : "PVC", Material: zb ? d.MAT.GALV : (vb === "cx_4x4_pvc_wavin" ? "pvc preto da caixa" : d.MAT.PVC_AM), Modelo_cod: vb === "cx_4x4_pvc_wavin" ? 1 : 0,
Largura: l(vb, "largura_mm"), Altura: l(vb, "altura_mm"), Profundidade: l(vb, "profundidade_mm"),
Parede: zb ? l(vb, "chapa_mm") : m(vb, "parede_mm", 2), Dist_furos: m(vb, "dist_furos_orelha_mm", 83.5), Dist_furos_h: m(vb, "dist_furos_orelha_horizontal_mm", 0) };
Object.keys(yb).forEach(function (Bb) { Ab[Bb] = yb[Bb]; });
if (!zb && !e.cota(vb, "parede_mm")) Ab.Cotas_a_conferir = (Ab.Cotas_a_conferir ? Ab.Cotas_a_conferir + "; " : "") + "parede_mm: sem-fonte-conferir (a ficha não publica; usual 2 mm)";
Object.keys(wb || {}).forEach(function (Bb) { Ab[Bb] = wb[Bb]; });
void xb;
return v(tb, ub, H(Ab, vb), [vb]);
}
var O = z({
id: "ele-caixa-4x2", nome: "Caixa de luz 4×2 (embutir)", mep: "caixa_4x2", ids: ["cx_4x2_pvc", "cx_4x2_metal"], conectores: L(),
descricao: "Caixa de luz 4×2 de embutir (tomada, interruptor, ponto). A forma da peça do catálogo: a medalha de cada entrada cortada na parede com as duas pontes, a cinta da boca onde outra caixa se encaixa, as orelhas do parafuso a 83,5 mm e as fendas de recorte. PVC amarela (Tigre Tigreflex) ou metálica estampada, com a medalha dupla de 1 1/8″ e 7/8″. Origem: na face da parede, no centro da caixa; o corpo fica atrás e a boca abre para +Z. A SINAPI orça pelo material e pela altura (baixa, média, alta).",
parametros: K(),
tipos: [N("pvc", "PVC amarela 4×2 (Tigre)", "cx_4x2_pvc", { Orelha_sai: (k("cx_4x2_pvc", "altura_mm") - B) / 2 / 1000 }),
N("metal", "Metálica estampada 4×2 (galvanizada)", "cx_4x2_metal")],
gerar: M()
});
var P = z({
id: "ele-caixa-4x4", nome: "Caixa de luz 4×4 (embutir)", mep: "caixa_4x4", ids: ["cx_4x4_pvc", "cx_4x4_pvc_wavin", "cx_4x4_metal"], conectores: L(),
descricao: "Caixa de luz 4×4 de embutir (dois a seis módulos na placa 4×4). A forma da peça do catálogo: quatro orelhas de parafuso (83,5 mm na vertical e 45 mm na horizontal), as medalhas cortadas na parede e no fundo e a borda reforçada. PVC amarela (Tigre), PVC preta (Amanco Wavin, para eletroduto rígido) ou metálica estampada. Origem: na face da parede, no centro da caixa; o corpo fica atrás e a boca abre para +Z.",
parametros: K(),
tipos: [N("pvc", "PVC amarela 4×4 (Tigre)", "cx_4x4_pvc"),
N("wavin", "PVC 4×4 (Amanco Wavin, eletroduto rígido)", "cx_4x4_pvc_wavin"),
N("metal", "Metálica estampada 4×4 (galvanizada)", "cx_4x4_metal", { Dist_furos: 0.0835, Dist_furos_h: 0.045 })],
gerar: M()
});
function Q() {
return [
s("Material_caixa", "texto", "PVC", "Materiais", "PVC (antichama, amarela) ou Metalica (chapa estampada, galvanizada)"),
s("Material", "material", "pvc amarelo caixa", "Materiais", "Material do corpo (nome do 3D)"),
s("Diametro_total", "comprimento", 0.1056, "Dimensões", "Diâmetro do aro da boca (cota A da ficha Tigre); as orelhas de fora passam 7,6 mm dele, medido no desenho. Metálica: o diâmetro do catálogo"),
s("Diametro_corpo", "comprimento", 0.0855, "Dimensões", "Distância entre faces do corpo de oito lados, por dentro (cota B da ficha Tigre, no desenho); 3×3 e metálica: por fora"),
s("Profundidade", "comprimento", 0.0605, "Dimensões", "Profundidade — catálogo (cota C)"),
s("Parede", "comprimento", 0.002, "Dimensões", "Espessura da parede / da chapa — PVC: usual, a ficha não publica; metálica: catálogo (chapa)"),
s("Fundo_recuo", "comprimento", 0, "Dimensões", "Quanto o FUNDO MÓVEL desceu da posição de fábrica (0 = no fundo): o fundo se destaca e reduz a profundidade útil", "instancia"),
s("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra (20 ou 25): é o tamanho da boca de ligação; as medalhas da caixa são as do catálogo", "instancia"),
s("Altura_montagem", "comprimento", 2.60, "Restrições", "Do piso à face de baixo da laje ou do forro (a boca da caixa)", "instancia"),
s("Aplicacao", "texto", "laje", "Elétrica", "laje ou forro (a SINAPI orça só laje: o forro usa a de laje)", "instancia"),
s("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
].concat(G(true), t());
}
function R(tb, ub, vb, wb, xb) {
var yb = /metal/.test(vb), zb = u([vb], null);
var Ab = { Material_caixa: yb ? "Metalica" : "PVC", Material: yb ? d.MAT.GALV : d.MAT.PVC_AM, Profundidade: l(vb, "profundidade_mm"), Parede: yb ? l(vb, "chapa_mm") : 0.002 };
if (vb === "cx_oct_4x4_fundo_movel") { Ab.Diametro_total = l(vb, "diametro_externo_mm"); Ab.Diametro_corpo = l(vb, wb); }
else if (vb === "cx_oct_3x3_anel") { Ab.Diametro_total = l(vb, "dim_A_mm"); Ab.Diametro_corpo = l(vb, wb); Ab.Modelo_cod = 1; }
else { Ab.Diametro_total = l(vb, "diametro_externo_mm"); Ab.Diametro_corpo = Ab.Diametro_total; }
Object.keys(zb).forEach(function (Bb) { Ab[Bb] = zb[Bb]; });
Object.keys(xb || {}).forEach(function (Bb) { Ab[Bb] = xb[Bb]; });
return v(tb, ub, H(Ab, vb), [vb]);
}
var S = z({
id: "ele-caixa-octogonal", nome: "Caixa octogonal 4×4 (laje)", mep: "caixa_octogonal", ids: ["cx_oct_4x4_fundo_movel", "cx_oct_3x3_anel", "cx_oct_4x4_metal"],
conectores: [y("el", "Eletroduto (fundo móvel, por cima)", "0", "Altura_montagem + Profundidade", "0", { x: 0, y: 1, z: 0 }),
y("el_l1", "Eletroduto (lateral +Z)", "0", "Altura_montagem + Profundidade*0.55", "Diametro_corpo/2", { x: 0, y: 0, z: 1 }, true),
y("el_l2", "Eletroduto (lateral −Z)", "0", "Altura_montagem + Profundidade*0.55", "-Diametro_corpo/2", { x: 0, y: 0, z: -1 }, true)],
descricao: "Caixa octogonal de embutir na laje (ponto de teto, luminária, caixa de passagem do forro). A forma da peça do catálogo: aro da boca, corpo de oito faces com a medalha cortada em cada uma, orelhas de fora que pregam na fôrma, orelhas do parafuso e o FUNDO MÓVEL (parâmetro Fundo_recuo) com a lingueta que segura luminária de até 8 kg. PVC amarela (Tigre, fundo móvel e 3×3 de anel deslizante) ou metálica estampada, de oito faces com a tampa redonda. Origem: na face de baixo da laje, no centro; a boca abre para BAIXO e o corpo sobe para dentro da laje. A lingueta da octogonal não serve para ventilador (nota da ficha Tigre).",
parametros: Q(),
tipos: [R("pvc", "PVC amarela 4×4 fundo móvel (Tigre)", "cx_oct_4x4_fundo_movel", "dim_B_mm"),
R("pvc3", "PVC amarela 3×3 com anel deslizante (Tigre)", "cx_oct_3x3_anel", "dim_B_mm"),
R("metal", "Metálica estampada 4×4 (galvanizada)", "cx_oct_4x4_metal")],
gerar: function (tb, ub) {
var vb = /^metal/i.test(g(ub.Material_caixa));
var wb = vb ? 2 : (Math.round(f(ub.Modelo_cod, 0)) === 1 ? 1 : 0), xb = I(f(ub.Diametro_corpo, 0.0855), 0.055, 0.4), yb = vb ? xb : Math.max(f(ub.Diametro_total, 0.1056), wb === 1 ? xb * 1.11 + 0.001 : xb * 1.1 + 0.0105);
J(tb, "ele_caixa_oct", { mod: wb, A: yb, B: xb, D: I(f(ub.Profundidade, 0.0605), 0.035, 0.3), t: I(f(ub.Parede, 0.002), 0.0008, 0.006), recuo: Math.max(0, f(ub.Fundo_recuo, 0)) }, ub, vb, f(ub.Altura_montagem, 2.6));
}
});
var T = 0.0305;
function U(tb) {
return [
s("Postos", "inteiro", tb, "Elétrica", "Número de postos (módulos) da placa; 0 = placa cega"),
s("Placa_L", "comprimento", 0.12, "Dimensões", "Lado MAIOR da placa — catálogo"),
s("Placa_A", "comprimento", 0.083, "Dimensões", "Lado MENOR da placa — catálogo"),
s("Espessura", "comprimento", 0.0025, "Dimensões", "Medida antiga (sem fonte). A placa hoje tem o perfil curvo da ficha, com 9,5 mm no meio; fica para o projeto salvo abrir igual"),
s("Passo_posto", "comprimento", T, "Dimensões", "Medida antiga. O passo entre módulos hoje é o da ficha (22,4 mm)"),
s("Janela_L", "comprimento", 0.0265, "Dimensões", "Medida antiga. A janela hoje é a da ficha (42,7 mm de largura)"),
s("Janela_A", "comprimento", 0.0515, "Dimensões", "Medida antiga. A janela hoje é a da ficha (22,6 mm por módulo)"),
s("Afastados", "simnao", false, "Dimensões", "2 postos AFASTADOS: duas janelas, com os centros a 44,7 mm (foto do produto)"),
s("Marca_relevo", "simnao", false, "Dimensões", "Marca do fabricante em relevo no canto de baixo, como na foto. Só muda o desenho"),
s("Modulo_preenchido", "texto", "cego", "Elétrica", "cego (módulo cego em cada posto) ou vazio (a janela aberta, como a placa sai da loja)", "instancia"),
s("Altura_montagem", "comprimento", 0.30, "Restrições", "Do piso ao centro da placa", "instancia"),
s("Material", "material", "plástico branco", "Materiais", "Termoplástico branco")
].concat(_(), t());
}
var V = "Ficha técnica Tramontina DT-003-Rev.01 (placas Liz), p. 1; peso: página do produto no site da Tramontina, 28/12/2026";
var W = { "4x2": { cega: [0.045, "57106001"], p1: [0.043, "57106003"], p2: [0.040, "57106005"], p3: [0.043, "57106007"], p2af: [0.044, "57106006"] }, "4x4": { cega: [0.070, "57106021"], p2: [0.068, "57106023"], p6: [0.065, "57106031"] } };
var X = { "4x2": { sup: ["38099", 1.42], n: { 0: ["38091", 2.28], 1: ["38092", 2.16], 2: ["38093", 2.24] } }, "4x4": { sup: ["38100", 2.33], n: { 0: ["38095", 4.83], 2: ["38096", 5.19], 4: ["38097", 5.57] } } };
var Y = { "4x2": { n: 3, baixa: "91947", media: "91946", alta: "91945" }, "4x4": { n: 6, baixa: "91951", media: "91950", alta: "91949" } };
function Z() {
var tb = "Catálogo e preço";
return [s("Codigo_fabricante", "texto", "", tb, "Referência do fabricante"), s("Preco_unitario", "numero", 0, tb, "R$ por unidade, sem BDI: só quando não há composição SINAPI da peça"), s("Fonte_preco", "texto", "", tb), s("Data_preco", "texto", "", tb),
s("Peca_catalogo", "texto", "", tb), s("Preco_provisorio", "simnao", false, tb), s("Motivo_preco", "texto", "", tb)];
}
function _() {
var tb = "Propriedades", ub = " (vazio = a ficha lida não traz)";
return [s("Material_corpo", "texto", "", tb, "Matéria-prima e acabamento" + ub), s("Fixacao", "texto", "", tb, "Como a placa prende" + ub), s("Itens_inclusos", "texto", "", tb, "O que vem com a placa" + ub), s("Certificacao", "texto", "", tb, "Certificação" + ub),
s("Peso_kg", "numero", 0, tb, "Peso líquido da placa com suporte e parafusos (kg), sem os módulos: cada módulo cego soma 0,006 kg (cód. 57115090). 0 = sem fonte, e a soma de peso acusa a falta"),
s("Fonte_propriedades", "texto", "", tb, "Documento e página de onde saíram as propriedades")].concat(Z());
}
function $(tb, ub, vb) {
var wb = X[tb], xb = wb.n[ub.Postos]; if (!xb) return ub;
ub.Preco_unitario = Math.round((xb[1] + wb.sup[1]) * 100) / 100; ub.Fonte_preco = "SINAPI MG 06/2026, insumos: placa " + xb[0] + " + suporte " + wb.sup[0]; ub.Data_preco = "06/2026"; ub.Peca_catalogo = "ELE-PLACA-" + tb.toUpperCase() + "-" + vb.toUpperCase();
ub.Preco_provisorio = true; ub.Motivo_preco = "só o material (placa e suporte): a SINAPI não tem a composição desta placa instalada" + (ub.Afastados ? ", nem separa postos juntos de afastados" : "") + (ub.Postos ? "; o módulo cego não está no preço" : "");
return ub;
}
function aa(tb, ub) {
var vb = "Suporte parafusado com placa de encaixe " + (ub === "4x2" ? "4×2" : "4×4") + ", ", wb = [["baixa", "baixo (0,30 m do piso)", "se(Altura_montagem < 0.8; 1; 0)"], ["media", "médio (1,30 m do piso)", "se(Altura_montagem < 0.8; 0; se(Altura_montagem < 1.65; 1; 0))"], ["alta", "alto (2,00 m do piso)", "se(Altura_montagem < 1.65; 0; 1)"]];
tb.servicos = wb.map(function (xb) { return { id: "placa_" + xb[0], descricao: vb + xb[1], unidade: "un", quantidade: xb[2], alternativa: true }; }); tb.quantitativo.porServicos = true;
tb.tipos.forEach(function (xb) { if (xb.valores.Postos === Y[ub].n) { xb.codigos = {}; wb.forEach(function (yb) { xb.codigos["placa_" + yb[0]] = Y[ub][yb[0]]; }); } });
return tb;
}
function ba(tb, ub, vb, wb, xb) {
var yb = u([vb], null), zb = /4x4/.test(vb) ? "4x4" : "4x2", Ab = W[zb][tb];
var Bb = { Postos: wb, Placa_L: l(vb, "largura_mm"), Placa_A: l(vb, "altura_mm"), Espessura: l(vb, "espessura_mm") };
Object.keys(yb).forEach(function (Cb) { Bb[Cb] = yb[Cb]; });
Object.keys(xb || {}).forEach(function (Cb) { Bb[Cb] = xb[Cb]; });
Bb.Marca_relevo = true; Bb.Material_corpo = "Termoplástico injetado, branco, alto brilho"; Bb.Fixacao = "Encaixe no suporte; parafuso autoatarraxante 3,5 × 22 mm bicromatizado amarelo, escondido pela placa"; Bb.Itens_inclusos = "Placa, suporte e parafusos";
Bb.Certificacao = "Certificada em conjunto com os módulos de interruptor e tomada"; Bb.Fonte_propriedades = V; if (Ab) { Bb.Peso_kg = Ab[0]; Bb.Codigo_fabricante = Ab[1]; }
return v(tb, ub, $(zb, Bb, tb), [vb]);
}
function ca(tb) {
return function (ub, vb) {
var wb = b("EleFoto", "elefoto.js"), xb = tb === "4x4" ? 6 : 3, yb = Math.max(0, Math.round(f(vb.Postos, 0))), zb = f(vb.Placa_L, 0.12), Ab = f(vb.Placa_A, 0.083); if (!wb) throw new Error("a malha da peça (js/elefoto.js) não carregou");
if (yb > xb) { (ub.avisos = ub.avisos || []).push("A placa " + (tb === "4x4" ? "4×4" : "4×2") + " leva no máximo " + xb + " postos; pediu " + yb + "."); yb = xb; }
wb.naCena(ub, "ele_placa", { k: tb === "4x4" ? 1 : 0, n: yb, af: A(vb, "Afastados") ? 1 : 0, W: I(tb === "4x4" ? Math.max(zb, Ab) : Math.min(zb, Ab), tb === "4x4" ? 0.108 : 0.07, 0.4), L: I(tb === "4x4" ? Math.min(zb, Ab) : Math.max(zb, Ab), 0.1, 0.4),
cheio: g(vb.Modulo_preenchido) === "vazio" ? 0 : 1, marca: A(vb, "Marca_relevo") ? 1 : 0 }, { y: f(vb.Altura_montagem, 0.3), mat: g(vb.Material) || d.MAT.BRANCO });
};
}
var da = "Medida informada pelo Rogério em 28/10/2026 para Tramontina Liz e Pial Plus (a mesma da ra-tomada); o varejo publica a medida do catálogo L1 — conferir na ficha do modelo comprado.";
var ea = z({
id: "ele-placa-4x2", nome: "Placa 4×2 (cega, 1 a 3 postos)", ids: ["placa_cega_4x2", "placa_4x2_liz", "placa_2postos_afastados_liz"],
descricao: "Placa (espelho) 4×2 da linha Liz: cega, com 1 posto (módulo em pé), 2 ou 3 postos juntos (módulos deitados, um em cima do outro) e 2 postos afastados. Perfil curvo, janela com chanfro, suporte e módulo cego da ficha do fabricante (Modulo_preenchido = vazio mostra a janela aberta). É a placa avulsa, para fechar caixa sem aparelho: a tomada e o interruptor já trazem a placa deles, e o preço dos dois já inclui suporte e placa. Origem: na face da parede, no centro da placa; a placa sai para +Z.",
parametros: U(1),
tipos: [ba("cega", "Placa cega 4×2", "placa_cega_4x2", 0), ba("p1", "Placa 4×2, 1 posto", "placa_4x2_liz", 1), ba("p2", "Placa 4×2, 2 postos", "placa_4x2_liz", 2),
ba("p3", "Placa 4×2, 3 postos", "placa_4x2_liz", 3), ba("p2af", "Placa 4×2, 2 postos afastados", "placa_2postos_afastados_liz", 2, { Afastados: true }),
{ id: "ra-cega", nome: "Placa cega 4×2 (115 × 73, medida da ra-tomada)", valores: { Postos: 0, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: da, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: da },
{ id: "ra-p1", nome: "Placa 4×2, 1 posto (115 × 73, medida da ra-tomada)", valores: { Postos: 1, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: da, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: da },
{ id: "ra-p2", nome: "Placa 4×2, 2 postos (115 × 73, medida da ra-tomada)", valores: { Postos: 2, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: da, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: da },
{ id: "ra-p3", nome: "Placa 4×2, 3 postos (115 × 73, medida da ra-tomada)", valores: { Postos: 3, Placa_L: 0.115, Placa_A: 0.073, Espessura: 0.0025, Item_catalogo: "", Fonte: da, Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: medida informada" }, fonte: da }],
gerar: ca("4x2")
});
ea.tipos.forEach(function (tb) { if (/^ra-/.test(tb.id)) $("4x2", tb.valores, tb.id); }); aa(ea, "4x2");
var fa = z({
id: "ele-placa-4x4", nome: "Placa 4×4 (cega, 2 a 6 postos)", ids: ["placa_cega_4x4", "placa_4x4_liz"],
descricao: "Placa (espelho) 4×4 da linha Liz: cega e de 2 a 6 postos em duas colunas de até três módulos deitados. Perfil curvo, janelas com chanfro e a nervura do meio, suporte e módulo cego da ficha do fabricante. A linha tem a cega, a de 2 e a de 6 postos; as de 3, 4 e 5 seguem a mesma arrumação e estão a conferir. É a placa avulsa: a tomada e o interruptor já trazem a deles. Origem: na face da parede, no centro da placa; a placa sai para +Z.",
parametros: U(2).map(function (tb) { if (tb.nome === "Placa_L") tb.valor = 0.125; if (tb.nome === "Placa_A") tb.valor = 0.125; if (tb.nome === "Janela_A") tb.valor = 0.0415; return tb; }),
tipos: [ba("cega", "Placa cega 4×4", "placa_cega_4x4", 0), ba("p2", "Placa 4×4, 2 postos", "placa_4x4_liz", 2), ba("p3", "Placa 4×4, 3 postos", "placa_4x4_liz", 3),
ba("p4", "Placa 4×4, 4 postos", "placa_4x4_liz", 4), ba("p5", "Placa 4×4, 5 postos", "placa_4x4_liz", 5), ba("p6", "Placa 4×4, 6 postos", "placa_4x4_liz", 6),
{ id: "ra-p4", nome: "Placa 4×4, 4 postos (124 × 118, medida da ra-tomada)", valores: { Postos: 4, Placa_L: 0.124, Placa_A: 0.118, Espessura: 0.0025, Item_catalogo: "", Fonte: "Pial Plus, placa cega 4×4 branca, Telhanorte 632392 (a medida da ra-tomada, lote 2 de 28/10/2026)", Nivel_fonte: "secundaria-lida", Cotas_a_conferir: "Placa_L, Placa_A: varejo" }, fonte: "varejo" }],
gerar: ca("4x4")
});
fa.tipos.forEach(function (tb) { if (/^ra-/.test(tb.id)) $("4x4", tb.valores, tb.id); }); aa(fa, "4x4");
var ga = z({
id: "ele-tampa-octogonal", nome: "Tampa da octogonal (cega ou com furo do plafon)", ids: ["tampa_octogonal"],
descricao: "Tampa cega da caixa octogonal 4×4 (tampa de laje), lisa ou com o FURO CENTRAL do plafon (a passagem do cabo da luminária), com os dois parafusos sobre as orelhas. O diâmetro é o do catálogo (105,6 mm, o do conjunto com orelhas) e o furo central de 25 mm é modelagem. Origem: na face de baixo da laje; a tampa fica logo abaixo dela.",
parametros: [
s("Diametro", "comprimento", 0.1056, "Dimensões", "Diâmetro da tampa — catálogo (sem fonte: tomado do conjunto Tigre; conferir)"),
s("Espessura", "comprimento", 0.002, "Dimensões", "Espessura da tampa (usual — conferir)"),
s("Furo_central", "comprimento", 0, "Dimensões", "Diâmetro do furo central do plafon (0 = tampa cega); 25 mm" + x),
s("Altura_montagem", "comprimento", 2.60, "Restrições", "Do piso à face de baixo da laje ou do forro", "instancia"),
s("Material", "material", "pvc amarelo caixa", "Materiais", "PVC amarelo, a cor da caixa")
].concat(t()),
tipos: [v("cega", "Tampa cega", Object.assign({ Diametro: l("tampa_octogonal", "diametro_mm"), Espessura: l("tampa_octogonal", "espessura_mm"), Furo_central: 0 }, u(["tampa_octogonal"], null)), ["tampa_octogonal"]),
v("plafon", "Tampa com furo central (plafon)", Object.assign({ Diametro: l("tampa_octogonal", "diametro_mm"), Espessura: l("tampa_octogonal", "espessura_mm"), Furo_central: 0.025 }, u(["tampa_octogonal"], null)), ["tampa_octogonal"])],
gerar: function (tb, ub) {
d.tampaOct(tb, { d: Math.max(0.05, f(ub.Diametro, 0.1056)), e: Math.max(0.001, f(ub.Espessura, 0.002)), yc: f(ub.Altura_montagem, 2.6), furo: Math.max(0, f(ub.Furo_central, 0)), mat: g(ub.Material) || d.MAT.PVC_AM });
}
});
function ha() {
return [
s("Comprimento", "comprimento", 0.095, "Dimensões", "Cota A da ficha Tramontina (95 mm): eixo Z da família"),
s("Largura", "comprimento", 0.065, "Dimensões", "Cota B da ficha Tramontina (65 mm na 4x2, 100 mm na 4x4): eixo X da família"),
s("Profundidade", "comprimento", 0.045, "Dimensões", "Cota C da ficha Tramontina (45 mm baixa, 65 mm alta)"),
s("Parede", "comprimento", 0.004, "Dimensões", "Espessura da parede da fundição (modelagem RA: a ficha NÃO publica) — sem-fonte-conferir"),
s("Rosca", "texto", "furada", "Elétrica", "furada (um furo roscado BSP 1/2″, 3/4″ ou 1″ por lateral: 4x2 nas duas laterais menores, 4x4 nas quatro) ou cega (sem furação)"),
s("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que entra pela rosca (20 = 1/2″ ou 3/4″ BSP, 25 = 3/4″, 32 = 1″)", "instancia"),
s("Tampa", "texto", "cega", "Elétrica", "sem (só a caixa) · cega · unha (janela para o módulo Liz/Giz/Lux2)", "instancia"),
s("Tampa_comp", "comprimento", 0.11, "Dimensões", "Comprimento da tampa (eixo Z): 110 mm — varejo Tramontina, a ficha não traz as cotas da tampa"),
s("Tampa_larg", "comprimento", 0.07, "Dimensões", "Largura da tampa (eixo X): 70 mm na 4x2, 110 mm na 4x4 — varejo"),
s("Tampa_esp", "comprimento", 0.005, "Dimensões", "Espessura da tampa (modelagem RA: o varejo mistura 5 e 25 mm) — sem-fonte-conferir"),
s("Altura_montagem", "comprimento", 0, "Restrições", "Do piso acabado à boca da caixa (0 = rente ao piso; a tampa fica 5 mm acima)", "instancia"),
s("Material", "material", "aço galvanizado estampado", "Materiais", "Alumínio fundido (o 3D usa o metal acinzentado mais próximo)"),
s("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (informativo)", "instancia")
].concat(t());
}
function ia() {
var tb = "Altura_montagem - Profundidade/2";
return [y("el_a", "Eletroduto (lateral menor −Z)", "0", tb, "-Comprimento/2", { x: 0, y: 0, z: -1 }),
y("el_b", "Eletroduto (lateral menor +Z)", "0", tb, "Comprimento/2", { x: 0, y: 0, z: 1 }, true),
y("el_c", "Eletroduto (lateral −X, só 4x4)", "-Largura/2", tb, "0", { x: -1, y: 0, z: 0 }, true),
y("el_d", "Eletroduto (lateral +X, só 4x4)", "Largura/2", tb, "0", { x: 1, y: 0, z: 0 }, true)];
}
function ja(tb, ub, vb, wb) {
var xb = u([vb, wb], null), yb = { Comprimento: l(vb, "comprimento_mm"), Largura: l(vb, "largura_mm"), Profundidade: l(vb, "profundidade_mm"),
Tampa_comp: l(wb, "comprimento_mm"), Tampa_larg: l(wb, "largura_mm"), Tampa_esp: l(wb, "espessura_mm") };
Object.keys(xb).forEach(function (zb) { yb[zb] = xb[zb]; });
yb.Cotas_a_conferir = (yb.Cotas_a_conferir ? yb.Cotas_a_conferir + "; " : "") + "Parede: modelagem RA (a ficha não publica); a tampa 110 mm vem do varejo Tramontina";
if (yb.Nivel_fonte === "primaria-lida") yb.Nivel_fonte = "secundaria-lida";
return v(tb, ub, yb, [vb, wb]);
}
var ka = z({
id: "ele-caixa-piso", nome: "Caixa de piso (tomada de piso)", mep: "", ids: ["cx_piso_4x2", "cx_piso_4x4_baixa", "cx_piso_4x4_alta", "tampa_piso_4x2", "tampa_piso_4x4"], conectores: ia(),
descricao: "Caixa de piso de alumínio fundido Tramontina (ficha DT-020-Rev.02): 4x2 (95 x 65 x 45 mm), 4x4 baixa (95 x 100 x 45) e 4x4 alta (95 x 100 x 65), com quatro pinos de parafuso nos cantos, furo roscado BSP (4x2: nas duas laterais menores; 4x4: nas quatro) ou cega, e a tampa (cega ou unha para os módulos Liz/Giz/Lux2) por cima. Boca para CIMA: a origem fica no centro da caixa, na boca, e o corpo desce; Altura_montagem = distância do piso à boca (0 = rente). A tomada de piso é a caixa + a tampa unha + o módulo de tomada Tramontina (22 x 42 x 35 mm, ficha DT-019). Vale colocar à mão e mudar tipo, rosca, DN, tampa e altura. Cotas da caixa: ficha do fabricante; da tampa: varejo; parede e espessura da tampa: modelagem RA (sem-fonte-conferir). Sem composição SINAPI: orçar à parte.",
parametros: ha(),
tipos: [ja("4x2", "Caixa de piso 4x2 (95 × 65 × 45)", "cx_piso_4x2", "tampa_piso_4x2"), ja("4x4b", "Caixa de piso 4x4 baixa (95 × 100 × 45)", "cx_piso_4x4_baixa", "tampa_piso_4x4"),
ja("4x4a", "Caixa de piso 4x4 alta (95 × 100 × 65)", "cx_piso_4x4_alta", "tampa_piso_4x4")],
gerar: function (tb, ub) {
var vb = g(ub.Tampa), wb = f(ub.Largura, 0.065) > 0.08 ? "4x4" : "4x2";
d.caixaPiso(tb, { A: Math.max(0.05, f(ub.Comprimento, 0.095)), B: Math.max(0.04, f(ub.Largura, 0.065)), C: Math.max(0.03, f(ub.Profundidade, 0.045)), t: Math.min(0.008, Math.max(0.0015, f(ub.Parede, 0.004))),
yc: f(ub.Altura_montagem, 0), mat: g(ub.Material) || d.MAT.GALV, dn: f(ub.Entrada_DN, 25), rosca: /^cega/i.test(g(ub.Rosca)) ? "cega" : "furada", kind: wb,
tampa: /^cega/i.test(vb) ? "cega" : (/^unha/i.test(vb) ? "unha" : "sem"), tl: f(ub.Tampa_comp, 0.11), tw: f(ub.Tampa_larg, 0.07), te: f(ub.Tampa_esp, 0.005) });
}
});
function la(tb) {
return [
s("Polos", "inteiro", 1, "Elétrica", "Número de polos"),
s("Largura", "comprimento", 0.0177, "Dimensões", "Largura (17,7 mm por polo, passo do módulo DIN) — catálogo Steck"),
s("Altura", "comprimento", 0.08, "Dimensões", "Altura total, com a trava do trilho — catálogo"),
s("Profundidade", "comprimento", 0.073, "Dimensões", "Profundidade da ficha com a alavanca reta: no disjuntor é do trilho para a frente (a peça ainda passa 5,5 mm para trás dele); no DR e no DPS é a total"),
s("Prof_corpo", "comprimento", 0.039, "Dimensões", "Profundidade até a frente do corpo, onde ficam os parafusos dos bornes — catálogo"),
s("Altura_frontal", "comprimento", 0.0448, "Dimensões", "Altura da face frontal (a que passa pela janela do espelho) — catálogo"),
s("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do dispositivo", "instancia"),
s("Circuito", "texto", "", "Elétrica", "Circuito de proteção no quadro (Cn) — informativo", "instancia")
].concat(tb || [], na(), t());
}
var ma = [["Norma", "norma"], ["Tensao", "tensao"], ["Tensao_impulso_kV", "tensao_impulso_kV"], ["Interrupcao", "interrupcao"], ["Grau_protecao", "grau_protecao"], ["Torque_Nm", "torque_Nm"], ["Decapagem_mm", "decapagem_mm"], ["Borne", "borne"],
["Temperatura", "temperatura"], ["Manobras", "manobras"], ["Fonte_propriedades", "fonte"]];
function na() {
var tb = "Propriedades físicas", ub = " (vazio = a ficha lida não traz)";
return [s("Material_corpo", "texto", "", tb, "Material e cor do corpo" + ub), s("Norma", "texto", "", tb, "Norma do produto na ficha" + ub), s("Tensao", "texto", "", tb, "Tensão de operação e frequência" + ub), s("Tensao_impulso_kV", "numero", 0, tb, "Tensão suportável de impulso Uimp (kV; 0 = a ficha lida não traz)"),
s("Interrupcao", "texto", "", tb, "Capacidade de interrupção por tensão" + ub), s("Grau_protecao", "texto", "", tb, "Grau de proteção IP" + ub), s("Torque_Nm", "numero", 0, tb, "Aperto do parafuso do borne (N·m; 0 = a ficha lida não traz)"),
s("Decapagem_mm", "numero", 0, tb, "Quanto desencapar do fio (mm; 0 = a ficha lida não traz)"), s("Borne", "texto", "", tb, "Seção de cabo que o borne aceita" + ub), s("Temperatura", "texto", "", tb, "Temperatura de uso e de armazenagem" + ub),
s("Manobras", "texto", "", tb, "Durabilidade mecânica e elétrica" + ub), s("Peso_kg", "numero", 0, tb, "Peso da peça (kg); 0 = a ficha lida não traz, e a soma de peso acusa a falta"), s("Fonte_propriedades", "texto", "", tb, "Documento e página de onde saíram as propriedades"),
s("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
}
function oa(tb, ub) {
var vb = j(tb), wb = vb.propriedades || {}, xb = {}, yb = String(ub.In < 10 ? "0" + ub.In : ub.In);
ma.forEach(function (zb) { if (wb[zb[1]] != null) xb[zb[0]] = wb[zb[1]]; });
xb.Material_corpo = g(vb.aparencia && vb.aparencia.material);
if (wb.codigo) xb.Codigo_fabricante = wb.codigo.replace("{In}", yb).replace("{polos}", ub.polos).replace("{Imax}", ub.Imax);
if (wb.peso_kg && wb.peso_kg[ub.In] > 0) xb.Peso_kg = wb.peso_kg[ub.In];
return xb;
}
function pa(tb) {
return function (ub, vb) {
var wb = f(vb.Altura_montagem, 1.5);
ub.grupo(0, wb, 0, 0, function (xb) {
d.dispDin(xb, { W: f(vb.Largura, 0.0177), Ht: f(vb.Altura, 0.08), Dc: f(vb.Prof_corpo, 0.039), Dt: f(vb.Profundidade, 0.073), Hf: f(vb.Altura_frontal, 0.0448), polos: Math.max(1, Math.round(f(vb.Polos, 1))), tipo: tb,
In: f(vb.Corrente_A, 0), curva: g(vb.Curva), kA: f(vb.Icn_kA, 0), sens: f(vb.Sensibilidade_mA, 30), imax: f(vb.Imax_kA, 20), inom: f(vb.Inominal_kA, 0), uc: f(vb.Uc_V, 275), up: f(vb.Up_kV, 0), claro: /^claro/i.test(g(vb.Cor_corpo)),
ligado: A(vb, "Ligado"), mp: g(vb.Manipulo) === "preto" ? "preto" : "vermelho", ficha: g(vb.Gravacao) === "ficha", nivel: 0 });
});
};
}
var qa = "Alavanca para cima (ligado) ou para baixo (desligado, como sai da caixa). Só o desenho";
function ra(tb) { for (var ub = 1; ub < arguments.length; ub++) for (var vb in arguments[ub]) tb[vb] = arguments[ub][vb]; return tb; }
var sa = [6, 10, 16, 20, 25, 32, 40, 50, 63], ta = [80, 100, 125];
var ua = [];
[1, 2, 3, 4].forEach(function (tb) {
var ub = "disj_mini_" + tb + "p_steck";
sa.forEach(function (vb) {
if (j(ub).eletrico.In_A.indexOf(vb) < 0) return;
var wb = u([ub], null), xb = { Polos: tb, Corrente_A: vb, Curva: "C", Rotulo: "C" + vb, Icn_kA: j(ub).eletrico.Icn_kA, Largura: l(ub, "largura_mm"), Altura: l(ub, "altura_mm"), Profundidade: l(ub, "profundidade_mm"),
Prof_corpo: l(ub, "profundidade_corpo_mm"), Altura_frontal: l(ub, "altura_frontal_mm") };
xb = ra(xb, wb, oa(ub, { In: vb, polos: tb }));
ua.push(v(tb + "p-c" + vb, "Mini-disjuntor " + tb + "P curva C " + vb + " A (Steck)", xb, [ub]));
});
if (tb <= 4) ta.forEach(function (vb) {
var wb = "disj_geral_80_125a_steck", xb = u([wb], null);
var yb = { Polos: tb, Corrente_A: vb, Curva: j(wb).eletrico.curva, Rotulo: String(vb), Icn_kA: j(wb).eletrico.Icn_kA, Largura: l(wb, "largura_" + tb + "p_mm"), Altura: l(wb, "altura_mm"), Profundidade: l(wb, "profundidade_mm"),
Prof_corpo: l(wb, "profundidade_corpo_mm"), Altura_frontal: l(wb, "altura_frontal_mm") };
yb = ra(yb, xb, oa(wb, { In: vb, polos: tb }));
ua.push(v("g" + tb + "p-" + vb, "Disjuntor geral " + tb + "P " + vb + " A (Steck, 80 a 125 A)", yb, [wb]));
});
});
var va = z({
id: "ele-disjuntor", nome: "Disjuntor DIN (1P a 4P)", mep: "", ids: ["disj_mini_1p_steck", "disj_mini_2p_steck", "disj_mini_3p_steck", "disj_mini_4p_steck", "disj_geral_80_125a_steck"],
descricao: "Mini-disjuntor DIN termomagnético 1P, 2P, 3P e 4P, curva C, 6 a 63 A (Steck: 17,7 mm por polo, 80 mm de altura, 73 mm do trilho à ponta da alavanca), e o geral de 80 a 125 A (27 mm por polo, 10 kA). A forma é a da ficha e da foto do produto: perfil com o rasgo do trilho de 35 mm e a trava, a face de 44,8 mm que passa pelo espelho, o tambor com a alavanca vermelha, o parafuso e a boca do fio em cada borne e a gravação (corrente, curva, tensão, capacidade de interrupção). Origem: no fundo do dispositivo, no centro; a frente em +Z.",
parametros: la([s("Corrente_A", "numero", 16, "Elétrica", "Corrente nominal In (A)"), s("Curva", "texto", "C", "Elétrica", "Curva de disparo"), s("Rotulo", "texto", "C16", "Elétrica", "Como o quadro e a legenda escrevem este disjuntor (curva + In)"),
s("Icn_kA", "numero", 3, "Elétrica", "Capacidade de interrupção (kA) — catálogo"), s("Ligado", "simnao", false, "Abertura", qa, "instancia"), s("Manipulo", "texto", "vermelho", "Materiais", "vermelho (o produto da ficha) ou preto")]),
tipos: ua, gerar: pa("disj")
});
var wa = [];
[2, 4].forEach(function (tb) {
var ub = "idr_" + tb + "p_30ma_steck";
j(ub).eletrico.In_A.forEach(function (vb) {
var wb = u([ub], null), xb = { Polos: tb, Corrente_A: vb, Sensibilidade_mA: j(ub).eletrico.IDn_mA, Rotulo: vb + "A", Largura: l(ub, "largura_mm"), Altura: l(ub, "altura_mm"), Profundidade: l(ub, "profundidade_mm"),
Prof_corpo: l(ub, "profundidade_corpo_mm"), Altura_frontal: l(ub, "altura_frontal_mm") };
xb = ra(xb, wb, oa(ub, { In: vb, polos: tb })); xb.Icn_kA = j(ub).eletrico.Inc_kA;
wa.push(v(tb + "p-" + vb, "IDR " + tb + "P " + vb + " A, 30 mA (Steck)", xb, [ub]));
});
});
var xa = z({
id: "ele-dr", nome: "Interruptor diferencial residual (IDR/DR)", ids: ["idr_2p_30ma_steck", "idr_4p_30ma_steck"],
descricao: "Interruptor diferencial residual (IDR) 2P e 4P de 25, 40 e 63 A, 30 mA (Steck: 36 e 72 mm de largura, 78 mm de profundidade; a altura de 82 mm é a do desenho em escala, dentro do limite de 90 da ficha). A forma é a da ficha e da foto do produto: alavanca vermelha, BOTÃO DE TESTE vermelho com o \"T\", o neutro marcado com \"N\", o esquema de ligação gravado na face e o parafuso e a boca do fio em cada borne. O DR protege pessoas contra choque e não substitui o disjuntor. Origem: no fundo do dispositivo, no centro; a frente em +Z.",
parametros: la([s("Corrente_A", "numero", 25, "Elétrica", "Corrente nominal In (A)"), s("Sensibilidade_mA", "numero", 30, "Elétrica", "Corrente diferencial residual nominal IΔn (mA)"),
s("Rotulo", "texto", "25A", "Elétrica", "Como o quadro e a legenda escrevem este DR"), s("Icn_kA", "numero", 6, "Elétrica", "Corrente condicional de curto-circuito (kA) — catálogo"), s("Ligado", "simnao", false, "Abertura", qa, "instancia"),
s("Manipulo", "texto", "vermelho", "Materiais", "vermelho (o produto da ficha) ou preto")]).map(function (tb) { if (tb.nome === "Polos") tb.valor = 2; if (tb.nome === "Largura") tb.valor = 0.036; if (tb.nome === "Altura") tb.valor = 0.082; if (tb.nome === "Profundidade") tb.valor = 0.078; if (tb.nome === "Prof_corpo") tb.valor = 0.05; if (tb.nome === "Altura_frontal") tb.valor = 0.045; return tb; }),
tipos: wa, gerar: pa("dr")
});
var ya = [];
j("dps_classe2_1p_steck").eletrico.Imax_kA.forEach(function (tb, ub) {
var vb = "dps_classe2_1p_steck", wb = j(vb).eletrico, xb = u([vb], null), yb = { Polos: 1, Uc_V: wb.Uc_V, Imax_kA: tb, Inominal_kA: wb.In_kA[ub], Up_kV: wb.Up_kV[ub], Classe: "II", Rotulo: "II", Largura: l(vb, "largura_mm"), Altura: l(vb, "altura_mm"), Profundidade: l(vb, "profundidade_mm"),
Prof_corpo: l(vb, "profundidade_corpo_mm"), Altura_frontal: l(vb, "altura_face_mm") };
yb = ra(yb, xb, oa(vb, { In: tb, polos: 1, Imax: tb }));
ya.push(v("1p-" + tb + "ka", "DPS classe II 1P 275 V " + tb + " kA (Steck)", yb, [vb]));
});
var za = z({
id: "ele-dps", nome: "DPS classe II (1P, 275 V)", ids: ["dps_classe2_1p_steck"],
descricao: "Dispositivo de proteção contra surtos classe II 1P, 275 V, 20 ou 40 kA (Steck: 18 × 92 × 70 mm; 44 mm do trilho à frente do corpo). A forma é a do desenho e da foto do produto: corpo vermelho (ou cinza-claro, na referência de final C), a JANELA DE INDICAÇÃO (verde = funcionando, vermelha = trocar), a gravação (Imáx, In, Uc, Up) e o parafuso e a boca do fio em cada borne. Origem: no fundo do dispositivo, no centro; a frente em +Z.",
parametros: la([s("Uc_V", "numero", 275, "Elétrica", "Tensão máxima de operação contínua Uc (V) — catálogo"), s("Imax_kA", "numero", 20, "Elétrica", "Corrente máxima de descarga Imáx, onda 8/20 µs (kA) — catálogo"),
s("Inominal_kA", "numero", 10, "Elétrica", "Corrente nominal de descarga In, onda 8/20 µs (kA) — catálogo"), s("Up_kV", "numero", 1.3, "Elétrica", "Nível de proteção de tensão Up (kV) — catálogo"),
s("Classe", "texto", "II", "Elétrica", "Classe do DPS"), s("Rotulo", "texto", "II", "Elétrica", "Como o quadro e a legenda escrevem este DPS"), s("Cor_corpo", "texto", "vermelho", "Materiais", "vermelho (referência de final V) ou claro (final C)")]).map(function (tb) { if (tb.nome === "Altura") tb.valor = 0.092; if (tb.nome === "Profundidade") tb.valor = 0.07; if (tb.nome === "Prof_corpo") tb.valor = 0.044; if (tb.nome === "Altura_frontal") tb.valor = 0.045; return tb; }),
tipos: ya, gerar: pa("dps")
});
var Aa = "Telhanorte, ref. ", Ba = { "12-1": [0.052, 23.9, "980323"], "12-2": [0.084, 43.9, "980340"], "12-3": [0.122, 82.9, "1399853", "980366"], "57-1": [0.247, 109.9, "1749714"], "57-2": [0.426, 234.9, "1749722"], "57-3": [0.597, 294.9, "1749730"] };
var Ca = { 12: 210, 16: 285, 19: 320, 57: 1000 }, Da = { 1: "monofásico", 2: "bifásico", 3: "trifásico" };
function Ea(tb, ub, vb) {
var wb = "pente_fase_" + ub + "p", xb = u([wb], null), yb = Ba[ub + "-" + vb], zb = { Polos: ub, Fases: vb, Comprimento: l(wb, "comprimento_mm"), Passo: l(wb, "passo_mm"), Espessura: l(wb, "espessura_mm"), Codigo_fabricante: "S" + vb + "F" + Ca[ub] + "B" };
Object.keys(xb).forEach(function (Ab) { zb[Ab] = xb[Ab]; });
if (yb) {
zb.Peso_kg = yb[0]; zb.Fonte_propriedades = "Ficha técnica Steck FT-04/03, p. 8; material, tensão e peso: " + Aa + yb[2] + ", 28/12/2026"; zb.Preco_unitario = yb[1]; zb.Fonte_preco = Aa + (yb[3] || yb[2]); zb.Data_preco = "28/12/2026";
zb.Peca_catalogo = "ELE-PENTE-" + zb.Codigo_fabricante; zb.Preco_provisorio = true; zb.Motivo_preco = "preço de uma loja só, conferir; é o material, sem a montagem";
}
return v(tb, "Barramento pente (fase) " + ub + " polos" + (tb === ub + "p" ? "" : ", " + Da[vb]), zb, [wb]);
}
var Fa = [12, 16, 19, 57].map(function (tb) { return Ea(tb + "p", tb, 3); });
[1, 2].forEach(function (tb) { [12, 16, 19, 57].forEach(function (ub) { Fa.push(Ea(ub + "p-" + tb + "f", ub, tb)); }); });
var Ga = z({
id: "ele-barramento-pente", nome: "Barramento pente (fase)", ids: ["pente_fase_12p", "pente_fase_16p", "pente_fase_19p", "pente_fase_57p"],
descricao: "Barramento pente de fase, 80 A, com 12, 16, 19 ou 57 polos (passo de 17,7 mm), monofásico, bifásico ou trifásico: perfil isolante cinza com um canal por fase, a barra de cobre dentro de cada canal e o dente que dobra até o alinhamento dos bornes de cima dos disjuntores (o primeiro dente é da fase 1, o segundo da fase 2, e repete). Substitui os fios de ligação entre disjuntores. Dente sem disjuntor leva o protetor isolante. Origem: no meio do comprimento, na face de onde os dentes saem; os dentes descem.",
parametros: [s("Polos", "inteiro", 12, "Elétrica", "Número de polos (dentes)"), s("Fases", "inteiro", 3, "Elétrica", "1 monofásico, 2 bifásico ou 3 trifásico: um canal por fase"), s("Corrente_A", "numero", 80, "Elétrica", "Corrente do barramento (A) — ficha"),
s("Comprimento", "comprimento", 0.21, "Dimensões", "Comprimento — catálogo"), s("Passo", "comprimento", 0.0177, "Dimensões", "Passo entre os dentes — catálogo (com 19 polos ele encolhe para caber nos 321 mm da ficha)"),
s("Espessura", "comprimento", 0.0015, "Dimensões", "Espessura do cobre (usual — a ficha não publica)"), s("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso à face de onde os dentes saem", "instancia"),
s("Material_corpo", "texto", "Cobre, com capa de termoplástico autoextinguível cinza", "Propriedades", "Materiais (varejo)"), s("Tensao", "texto", "440 V", "Propriedades", "Tensão de uso (gravação da peça e varejo)"),
s("Peso_kg", "numero", 0, "Propriedades", "Peso (kg), do varejo; 0 = sem fonte, e a soma de peso acusa a falta"), s("Fonte_propriedades", "texto", "Ficha técnica Steck FT-04/03, p. 8", "Propriedades", "Documento e página de onde saíram as propriedades")].concat(Z(), t()),
tipos: Fa,
gerar: function (tb, ub) {
var vb = b("EleFoto", "elefoto.js"), wb = I(Math.round(f(ub.Polos, 12)), 1, 80), xb = I(f(ub.Comprimento, 0.21), 0.02, 3), yb = /F(\d+)B$/.exec(g(ub.Codigo_fabricante)); if (!vb) throw new Error("a malha da peça (js/elefoto.js) não carregou");
vb.naCena(tb, "ele_pente", { f: I(Math.round(f(ub.Fases, 3)), 1, 3), n: wb, L: xb, p: f(ub.Passo, 0.0177), e: I(f(ub.Espessura, 0.0015), 0.0005, 0.00165), ref: yb ? +yb[1] : 0 }, { y: f(ub.Altura_montagem, 1.5) });
}
});
var Ha = "trilho_din_35";
var Ia = z({
id: "ele-trilho-din", nome: "Trilho DIN 35 mm", ids: [Ha],
descricao: "Trilho DIN 35 × 7,5 mm (perfil chapéu, aço zincado) com as fendas de fixação. O comprimento é da instância (a barra do catálogo tem 2 m). Origem: no centro do trilho, na face de baixo; o chapéu sobe para +Z.",
parametros: [s("Largura_perfil", "comprimento", l(Ha, "largura_mm"), "Dimensões", "Largura do perfil — catálogo"), s("Altura_perfil", "comprimento", l(Ha, "altura_mm"), "Dimensões", "Altura do chapéu (7,5 mm: da norma de perfil, não lida)"),
s("Espessura", "comprimento", l(Ha, "espessura_mm"), "Dimensões", "Espessura da chapa (usual — conferir)"), s("Comprimento", "comprimento", 0.30, "Dimensões", "Comprimento do trecho", "instancia"),
s("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do trilho", "instancia")].concat(t()),
tipos: [v("t35", "Trilho DIN 35 × 7,5 (aço zincado)", Object.assign({ Largura_perfil: l(Ha, "largura_mm"), Altura_perfil: l(Ha, "altura_mm"), Espessura: l(Ha, "espessura_mm") }, u([Ha], null)), [Ha])],
gerar: function (tb, ub) { tb.grupo(0, f(ub.Altura_montagem, 1.5), 0, 0, function (vb) { d.trilho(vb, { L: Math.max(0.05, f(ub.Comprimento, 0.3)), esp: f(ub.Espessura, 0.001), w: f(ub.Largura_perfil, 0.035), h: f(ub.Altura_perfil, 0.0075) }); }); }
});
var Ja = [["Norma", "norma"], ["Grau_protecao", "grau_protecao"], ["Barramento_A", "barramento_A"], ["Tensao", "tensao"], ["Tensao_impulso_kV", "tensao_impulso_kV"], ["Interrupcao", "interrupcao"], ["Temperatura", "temperatura"], ["Entradas", "entradas"], ["Montagem", "montagem"], ["Fonte_propriedades", "fonte"]];
function Ka(tb) {
var ub = "Propriedades físicas", vb = " (vazio = a ficha lida não traz)";
return [s("Material_corpo", "texto", "", ub, "Material e cor do corpo" + vb), s("Norma", "texto", "", ub, "Normas do produto na ficha" + vb), s("Grau_protecao", "texto", "", ub, "Grau de proteção" + vb), s("Barramento_A", "numero", 0, ub, "Corrente do barramento de neutro e terra (A; 0 = a ficha lida não traz)"),
s("Tensao", "texto", "", ub, "Tensão de operação e de isolamento" + vb), s("Tensao_impulso_kV", "numero", 0, ub, "Tensão suportável de impulso Uimp (kV; 0 = a ficha lida não traz)"), s("Interrupcao", "texto", "", ub, "Corrente condicional de curto-circuito" + vb), s("Temperatura", "texto", "", ub, "Temperatura de uso" + vb),
s("Entradas", "texto", "", ub, "Entradas de eletroduto" + vb), s("Montagem", "texto", "", ub, "Como se instala, segundo a ficha" + vb), s("Peso_kg", "numero", 0, ub, tb), s("Fonte_propriedades", "texto", "", ub, "Documento e página de onde saíram as propriedades"), s("Codigo_fabricante", "texto", "", "Catálogo e preço", "Referência do fabricante")];
}
function La(tb, ub) {
var vb = j(tb), wb = vb.propriedades, xb = { Material_corpo: g(vb.aparencia && vb.aparencia.material) }; if (!wb) return xb;
Ja.forEach(function (yb) { if (wb[yb[1]] != null) xb[yb[0]] = wb[yb[1]]; });
if (wb.codigo) xb.Codigo_fabricante = wb.codigo; if (wb.peso_kg && wb.peso_kg[ub] > 0) xb.Peso_kg = wb.peso_kg[ub]; return xb;
}
function Ma(tb) {
return [8, 12, 24, 36].map(function (ub) {
var vb = "barra_nt_" + ub, wb = ra({ Disjuntores: ub, Comprimento: l(vb, "comprimento_mm"), Altura_barra: l(vb, "altura_barra_mm"), Espessura_barra: l(vb, "espessura_barra_mm"), Furo_grande: l(vb, "furo_grande_mm"), Furo_pequeno: l(vb, "furo_pequeno_mm") },
u([vb], null), La(vb, ub));
return v("d" + ub, "Barramento de " + tb + " para quadro de " + ub + " disjuntores", wb, [vb]);
});
}
function Na(tb, ub, vb, wb) {
return z({
id: tb, nome: ub, ids: wb,
descricao: ub + " do kit do quadro (Wavin): barra de latão de 9,6 × 6,3 mm com os furos de 3,3 mm, os dois maiores de 5,5 mm e um parafuso para cada um, no comprimento do catálogo para o quadro de 8, 12, 24 ou 36 disjuntores. O suporte isolante das pontas sai " + (vb === "azul" ? "AZUL (neutro)" : "VERDE (terra)") + ", a cor que a NBR 5410 dá à função; no kit ele vem sem cor e é o adesivo que identifica. Origem: no centro da barra, no fundo; os parafusos saem para +Z.",
parametros: [s("Disjuntores", "inteiro", 12, "Dimensões", "Quadro a que a barra serve (8, 12, 24 ou 36 disjuntores)"), s("Comprimento", "comprimento", 0.077, "Dimensões", "Comprimento da barra — catálogo"),
s("Altura_barra", "comprimento", 0.0096, "Dimensões", "Altura da face dos furos — catálogo"), s("Espessura_barra", "comprimento", 0.0063, "Dimensões", "Espessura da barra — catálogo"),
s("Furo_grande", "comprimento", 0.0055, "Dimensões", "Diâmetro dos dois furos grandes — catálogo"), s("Furo_pequeno", "comprimento", 0.0033, "Dimensões", "Diâmetro dos furos pequenos — catálogo"),
s("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro da barra", "instancia")].concat(Ka("Peso de uma barra (kg): metade do kit da ficha, que traz as duas; 0 = sem peso publicado"), t()),
tipos: Ma(vb === "azul" ? "neutro" : "terra"),
gerar: function (xb, yb) { xb.grupo(0, f(yb.Altura_montagem, 1.5), 0, 0, function (zb) { d.barraNT(zb, { L: f(yb.Comprimento, 0.077), B: f(yb.Altura_barra, 0.0096), C: f(yb.Espessura_barra, 0.0063), D: f(yb.Furo_grande, 0.0055), E: f(yb.Furo_pequeno, 0.0033), cor: vb, nivel: 0 }); }); }
});
}
var Oa = Na("ele-barramento-neutro", "Barramento de neutro", "azul", ["barra_nt_8", "barra_nt_12", "barra_nt_24", "barra_nt_36"]);
var Pa = Na("ele-barramento-terra", "Barramento de terra", "verde", ["barra_nt_8", "barra_nt_12", "barra_nt_24", "barra_nt_36"]);
var Qa = d.P17;
var Ra = [6, 12, 18, 24, 36];
var Sa = { 6: [1, 6], 12: [1, 12], 18: [1, 18], 24: [2, 12], 36: [3, 12] };
var Ta = { 18: [2, 9] };
function Ua(tb, ub) { return (ub && Ta[tb]) || Sa[tb]; }
var Va = { 6: "quadro_pvc_embutir_6din", 12: "quadro_pvc_embutir_12din", 18: "quadro_pvc_embutir_18din", 24: "quadro_pvc_embutir_24din", 36: "quadro_pvc_embutir_36din" };
var Wa = { 8: "barra_nt_8", 12: "barra_nt_12", 24: "barra_nt_24", 36: "barra_nt_36" };
function Xa(tb) { return Wa[tb <= 8 ? 8 : (tb <= 12 ? 12 : (tb <= 24 ? 24 : 36))]; }
function Ya(tb, ub) {
var vb = ub > 63, wb = vb ? "disj_geral_80_125a_steck" : "disj_mini_" + tb + "p_steck";
var xb = { Ht: l(wb, "altura_mm"), Dt: l(wb, "profundidade_mm"), Dc: l(wb, "profundidade_corpo_mm"), Hf: l(wb, "altura_frontal_mm"), curva: "C", kA: j(wb).eletrico.Icn_kA };
if (vb) { xb.W = l(wb, "largura_" + tb + "p_mm"); xb.modulos = Math.ceil(xb.W / Qa - 1e-9); }
else xb.modulos = tb;
return xb;
}
function Za(tb) { var ub = "idr_" + tb + "p_30ma_steck", vb = j(ub).eletrico; return { Ht: l(ub, "altura_mm"), Dt: l(ub, "profundidade_mm"), Dc: l(ub, "profundidade_corpo_mm"), Hf: l(ub, "altura_frontal_mm"), kA: vb.Inc_kA, sens: vb.IDn_mA, modulos: tb }; }
function _a(tb) { var ub = "dps_classe2_1p_steck", vb = j(ub).eletrico, wb = Math.max(0, vb.Imax_kA.indexOf(tb)); return { Ht: l(ub, "altura_mm"), Dt: l(ub, "profundidade_mm"), Dc: l(ub, "profundidade_corpo_mm"), Hf: l(ub, "altura_face_mm"), uc: vb.Uc_V, inom: vb.In_kA[wb], up: vb.Up_kV[wb], modulos: 1 }; }
function $a(tb) {
if (tb && typeof tb === "object") return tb;
if (typeof tb === "string" && tb) { try { var ub = JSON.parse(tb); return ub && typeof ub === "object" ? ub : null; } catch (vb) { return null; } }
return null;
}
function ab(tb, ub) { if (ub > 63) return "g" + tb + "p-" + ub; return tb + "p-c" + ub; }
function bb(tb, ub) {
ub = ub || {};
var vb = $a(tb), wb = [], xb = [];
function yb(Ub, Vb, Wb, Xb, Yb, Zb, _b, $b, ac, bc) {
return { tipo: Ub, famId: Vb, tipoId: Wb, polos: Xb, In: Yb, modulos: Zb.modulos, rotulo: _b, etiqueta: $b, circuito: ac || null, dr: bc || null, dim: Zb };
}
if (vb && (h(vb.circuitos).length || vb.geral || h(vb.drs).length)) {
var zb = {}; h(vb.circuitos).forEach(function (Ub) { zb[String(Ub.id)] = Ub; });
var Ab = {};
function addCirc(Ub, Vb) {
if (!Ub || Ab[Ub.id]) return; Ab[Ub.id] = 1;
var Wb = Math.max(1, Math.min(4, Math.round(f(Ub.polos, 1)))), Xb = f(Ub.disjuntor, 0), Yb = Xb;
if (!(Xb > 0)) { wb.push(Ub.id + ": sem corrente de disjuntor no projeto — desenhado 1P sem marca."); xb.push(yb("disj", "ele-disjuntor", null, Wb, null, Ya(Wb, 16), "", Ub.id, Ub.id, Vb)); return; }
if (Yb < 6) Yb = 6;
if (sa.indexOf(Yb) < 0 && Yb <= 63) { var Zb = 63; sa.forEach(function (_b) { if (_b >= Yb && _b < Zb) Zb = _b; }); wb.push(Ub.id + ": disjuntor de " + Xb + " A fora da série do catálogo — desenhado como " + Zb + " A."); Yb = Zb; }
if (Xb > 125) { wb.push(Ub.id + ": disjuntor de " + Xb + " A passa de 125 A (maior do catálogo) — desenhado como 125 A."); Yb = 125; }
else if (Xb > 63 && ta.indexOf(Xb) < 0) { Yb = Xb <= 80 ? 80 : (Xb <= 100 ? 100 : 125); }
xb.push(yb("disj", "ele-disjuntor", ab(Wb, Yb), Wb, Yb, Ya(Wb, Yb), Yb > 63 ? String(Yb) : "C" + Yb, Ub.id, Ub.id, Vb));
}
if (vb.geral && f(vb.geral.In, 0) > 0) {
var Bb = Math.max(1, Math.min(4, Math.round(f(vb.geral.polos, 1)))), Cb = f(vb.geral.In, 0), Db = Cb;
if (Cb > 125) { wb.push("Geral de " + Cb + " A passa de 125 A (maior do catálogo) — desenhado como 125 A."); Db = 125; }
else if (Cb > 63) Db = Cb <= 80 ? 80 : (Cb <= 100 ? 100 : 125);
else if (Cb < 6) Db = 6;
else if (sa.indexOf(Db) < 0) { var Eb = 63; sa.forEach(function (Ub) { if (Ub >= Db && Ub < Eb) Eb = Ub; }); Db = Eb; }
xb.push(yb("geral", "ele-disjuntor", ab(Bb, Db), Bb, Db, Ya(Bb, Db), Db > 63 ? String(Db) : "C" + Db, "G", null, null));
}
if (vb.dps && f(vb.dps.quantidade, 0) > 0) {
var Fb = f(vb.dps.in_kA, 20) >= 40 ? 40 : 20;
var Gb = vb.dps.classe === "I" ? "I" : "II";
if (Gb === "I") wb.push("DPS classe I desenhado com o corpo do DPS do catálogo (classe II): escolha o produto classe I e confira a largura.");
for (var Hb = 0; Hb < Math.round(vb.dps.quantidade); Hb++) xb.push(yb("dps", "ele-dps", "1p-" + Fb + "ka", 1, Fb, _a(Fb), Gb, "DPS", null, null));
}
h(vb.drs).forEach(function (Ub) {
var Vb = f(Ub.polos, 2) >= 4 ? 4 : 2, Wb = f(Ub.In, 0), Xb = [25, 40, 63].filter(function (Yb) { return Yb >= Wb; })[0] || 63;
if (!(Wb > 0)) wb.push(Ub.id + ": sem corrente no projeto — desenhado 25 A.");
else if (Xb !== Wb) wb.push(Ub.id + ": DR de " + Wb + " A fora da série do catálogo (25/40/63) — desenhado como " + Xb + " A.");
xb.push(yb("dr", "ele-dr", Vb + "p-" + (Wb > 0 ? Xb : 25), Vb, Wb > 0 ? Xb : 25, Za(Vb), (Wb > 0 ? Xb : 25) + "A", Ub.id, null, null));
h(Ub.circuitos).forEach(function (Yb) { addCirc(zb[String(Yb)], Ub.id); });
});
h(vb.circuitos).forEach(function (Ub) { addCirc(Ub, null); });
} else {
var Ib = Math.max(0, Math.round(f(ub.disjuntores, f(ub.capacidade, 0))));
for (var Jb = 0; Jb < Ib; Jb++) xb.push(yb("disj", "ele-disjuntor", null, 1, null, Ya(1, 16), "", "", null, null));
}
var Kb, Lb;
function Mb(Ub, Vb) {
var Wb = 0, Xb = 0;
xb.forEach(function (Yb) { var Zb = Wb % Ub; if (Zb + Yb.modulos > Ub) Wb += Ub - Zb; Wb += Yb.modulos; Xb = Wb; });
return { fim: Xb, ok: Xb <= Ub * Vb };
}
if (f(ub.capacidade, 0) > 0) {
Kb = f(ub.capFileira, 0) > 0 ? Math.round(ub.capFileira) : (Sa[ub.capacidade] ? Sa[ub.capacidade][1] : Math.min(12, Math.round(ub.capacidade)));
Lb = f(ub.fileiras, 0) > 0 ? Math.round(ub.fileiras) : Math.max(1, Math.ceil(ub.capacidade / Kb));
} else {
var Nb = null;
Ra.forEach(function (Ub) { if (!Nb && Mb(Sa[Ub][1], Sa[Ub][0]).ok) Nb = Ub; });
if (Nb) { Kb = Sa[Nb][1]; Lb = Sa[Nb][0]; }
else { Kb = 12; Lb = 3; while (!Mb(Kb, Lb).ok && Lb < 8) Lb++; }
}
var Ob = Kb * Lb, Pb = 0, Qb = [], Rb = 0, Sb = 0;
xb.forEach(function (Ub) {
var Vb = Pb % Kb;
if (Vb + Ub.modulos > Kb) { var Wb = Kb - Vb; for (var Xb = 0; Xb < Wb && Pb < Ob; Xb++) { Qb.push(Tb(Pb, Kb, true)); Pb++; } Vb = 0; }
if (Pb + Ub.modulos > Ob) { Rb += Ub.modulos; return; }
var Yb = i({ tipo: Ub.tipo, famId: Ub.famId, tipoId: Ub.tipoId, polos: Ub.polos, In: Ub.In, modulos: Ub.modulos, rotulo: Ub.rotulo, etiqueta: Ub.etiqueta, circuito: Ub.circuito, dr: Ub.dr, dim: Ub.dim });
Yb.fileira = Math.floor(Pb / Kb); Yb.coluna = Pb % Kb; Qb.push(Yb); Pb += Ub.modulos; Sb += Ub.modulos;
});
while (Pb < Ob) { Qb.push(Tb(Pb, Kb, false)); Pb++; }
function Tb(Ub, Vb, Wb) { return { tipo: "reserva", famId: "", tipoId: null, polos: 0, In: null, modulos: 1, rotulo: "", etiqueta: "", circuito: null, dr: null, fileira: Math.floor(Ub / Vb), coluna: Ub % Vb, sobra: !!Wb, dim: { Ht: 0.08, Dt: 0.073, Dc: 0.039, Hf: 0.0448, modulos: 1 } }; }
if (Rb) wb.push("O quadro de " + Ob + " módulos não comporta o projeto: faltam " + Rb + " módulo(s) — escolha um quadro maior.");
Qb.forEach(function (Ub, Vb) { Ub.ordem = Vb; });
return { itens: Qb, usados: Sb, capacidade: Ob, fileiras: Lb, capFileira: Kb, reserva: Qb.filter(function (Ub) { return Ub.tipo === "reserva"; }).length, excedeu: Rb, avisos: wb, temProjeto: !!(vb && (h(vb.circuitos).length || vb.geral)) };
}
function cb(tb, ub) {
var vb = $a(tb); if (!vb || !ub.temProjeto) return null;
var wb = {}; h(vb.circuitos).forEach(function (zb) { wb[String(zb.id)] = zb; });
var xb = [];
ub.itens.forEach(function (zb) {
var Ab = zb.tipo === "disj" ? wb[String(zb.circuito)] : null; if (!Ab) return;
var Bb = g(Ab.nome).replace(/\s*\([^)]*(ponto dedicado|decisão RA)[^)]*\)/gi, "");
xb.push({ id: String(Ab.id), rotulo: zb.rotulo || "?", secao: f(Ab.secao, 0) > 0 ? String(Ab.secao).replace(".", ",") : "", nome: Bb, dr: zb.dr ? String(zb.dr) : "", fileira: zb.fileira });
});
var yb = vb.geral && f(vb.geral.In, 0) > 0 ? " - GERAL " + vb.geral.In + "A" : "";
return { titulo: "DIAGRAMA DO QUADRO" + yb + (vb.dps && f(vb.dps.quantidade, 0) > 0 ? " - DPS " + Math.round(vb.dps.quantidade) : ""), linhas: xb };
}
function db(tb) { var ub = $a(tb), vb = ub && ub.geral; return Math.max(1, Math.min(3, Math.round(f(vb && vb.polos, 1)))); }
var eb = { 6: "janela", 18: "janela" }, fb = 0.024;
function gb(tb, ub, vb) {
var wb = Va[tb], xb = "quadro_metal_sobrepor_12din", yb = Ua(tb, ub)[0], zb = Ua(tb, ub)[1], Ab = Wa[tb <= 8 ? 8 : (tb <= 12 ? 12 : (tb <= 24 ? 24 : 36))];
var Bb, Cb;
if (!ub) {
Cb = [wb, Xa(tb)];
Bb = { Material_quadro: "pvc", Instalacao: "embutir", Corrente: "", Disjuntores: tb, Fileiras: yb, Modulos_fileira: zb, Largura: l(wb, "largura_mm"), Altura: l(wb, "altura_mm"), Profundidade: l(wb, "profundidade_mm"),
Aba: m(wb, "aba_frontal_mm", 22), Moldura: eb[tb] ? l(wb, "moldura_mm") : fb, Modelo: eb[tb] || "faixa", Porta: eb[tb] ? "fumê" : "branca", Parede: 0.0025, Material: d.MAT.QUADRO_PVC };
} else {
Cb = [xb, wb, Xa(tb)];
var Db = tb === 12 ? k(xb, "largura_mm") : Math.round((zb * 17.7 + (k(xb, "largura_mm") - 12 * 17.7)) * 2) / 2;
var Eb = tb === 12 ? k(xb, "altura_mm") : k(xb, "altura_mm") + (yb - 1) * 115;
Bb = { Material_quadro: "aco", Instalacao: vb ? "embutir" : "sobrepor", Corrente: "100A", Disjuntores: tb, Fileiras: yb, Modulos_fileira: zb, Largura: Db / 1000, Altura: Eb / 1000, Profundidade: l(xb, "profundidade_mm"), Aba: vb ? 0.022 : 0, Moldura: vb ? 0.022 : 0, Modelo: "chapa", Porta: "branca", Parede: l(xb, "chapa_mm"), Material: d.MAT.QUADRO_METAL };
}
Bb.Barra_N = l(Ab, "comprimento_mm"); Bb.Barra_T = Bb.Barra_N;
var Fb = u(Cb, null);
Object.keys(Fb).forEach(function (Gb) { Bb[Gb] = Fb[Gb]; });
ra(Bb, La(ub ? xb : wb, tb));
if (!ub) Bb.Cotas_a_conferir = (Bb.Cotas_a_conferir ? Bb.Cotas_a_conferir + "; " : "") + "Parede: usual, a ficha não publica" + (eb[tb] ? "; barras de neutro e terra: desenhadas com a seção das do quadro Wavin (a ficha do fabricante só traz as dela por código)" : "; Moldura e altura da porta: medidas no desenho em escala da ficha");
if (ub) Bb.Cotas_a_conferir = (Bb.Cotas_a_conferir ? Bb.Cotas_a_conferir + "; " : "") + (tb === 12 ? "medidas: sem-fonte-conferir (usuais)" : "medidas DERIVADAS do metálico de 12 DIN (largura = módulos × 17,7 + a folga do 12; altura + 115 mm por fileira): sem-fonte-conferir");
if (ub && vb) Bb.Cotas_a_conferir = (Bb.Cotas_a_conferir ? Bb.Cotas_a_conferir + "; " : "") + "metálico de EMBUTIR: corpo = o do de sobrepor e moldura de 22 mm — DERIVADO, sem-fonte-conferir (a ficha do metálico é só de sobrepor)";
return v((ub ? (vb ? "aco-e-" : "aco-s-") : "pvc-") + tb, ub ? (vb ? "Metálico de embutir, " : "Metálico de sobrepor, ") + tb + " módulos DIN (chapa pintada, com porta)" : "PVC de embutir, " + tb + " módulos DIN (porta " + Bb.Porta + ")", Bb, Cb);
}
var hb = []; Ra.forEach(function (tb) { hb.push(gb(tb, false)); }); Ra.forEach(function (tb) { hb.push(gb(tb, true)); }); Ra.forEach(function (tb) { hb.push(gb(tb, true, true)); });
function ib(tb) { return bb(tb.Projeto_eletrico, { capacidade: Math.max(1, Math.round(f(tb.Disjuntores, 12))), fileiras: Math.max(1, Math.round(f(tb.Fileiras, 1))), capFileira: Math.max(1, Math.round(f(tb.Modulos_fileira, 12))), disjuntores: Math.round(f(tb.Disjuntores, 12)) }); }
function jb(tb, ub) {
var vb = g(tb.Material_quadro) === "aco" || f(tb.Aba, 0) <= 0.001 && /sobrepor/.test(g(tb.Instalacao));
var wb = g(tb.Modelo).toLowerCase(), xb = Math.round(f(tb.Disjuntores, 12)), yb = vb || /^chapa/.test(wb) ? 2 : /^janela/.test(wb) || !wb && eb[xb] ? 1 : 0;
var zb = g(tb.Instalacao) === "embutir", Ab = Math.max(0.12, f(tb.Largura, 0.381)), Bb = Math.max(0.12, f(tb.Altura, 0.199));
var Cb = !zb && yb === 2 ? 0 : f(tb.Moldura, -1) >= 0 ? tb.Moldura : yb === 2 ? f(tb.Aba, 0.022) : yb === 1 ? 0.006 : fb, Db = Wa[xb <= 8 ? 8 : xb <= 12 ? 12 : xb <= 24 ? 24 : 36];
return { modelo: yb, L: Ab, A: Bb, D: Math.max(0.06, f(tb.Profundidade, 0.1)), df: yb === 1 ? Math.max(0.03, f(tb.Aba, 0.034)) : f(tb.Aba, 0.022), sob: Math.min(Cb, Ab * 0.15, Bb * 0.15),
t: Math.min(0.006, Math.max(0.0008, f(tb.Parede, 0.0025))), yc: f(tb.Altura_montagem, 1.5), rows: Math.max(1, Math.round(f(tb.Fileiras, 1))), capRow: Math.max(1, Math.round(f(tb.Modulos_fileira, 12))),
itens: ub.itens, projeto: tb.Projeto_eletrico, anilha: /^c[oó]d/i.test(g(tb.Anilhas)) ? "cores" : "amarela", diagrama: cb(tb.Projeto_eletrico, ub), portaAberta: A(tb, "Porta_aberta"), fume: yb !== 2 && /^fum/i.test(g(tb.Porta)), frente: tb.Frente === undefined || A(tb, "Frente"),
barraN: f(tb.Barra_N, 0.077), barraT: f(tb.Barra_T, 0.077), secao: { B: l(Db, "altura_barra_mm"), C: l(Db, "espessura_barra_mm"), D: l(Db, "furo_grande_mm"), E: l(Db, "furo_pequeno_mm") }, manipulo: g(tb.Manipulo) === "preto" ? "preto" : "vermelho",
pente: tb.Frente !== undefined && !A(tb, "Frente") && A(tb, "Porta_aberta") && ub.temProjeto ? db(tb.Projeto_eletrico) : 0 };
}
function kb(tb, ub) { return d && d.ligacoes ? d.ligacoes(jb(tb, ub || ib(tb))) : null; }
var lb = z({
id: "ele-quadro", nome: "Quadro de distribuição (montado pelo projeto)", categoria: "equipamento_eletrico", mep: "quadro", ids: ["quadro_pvc_embutir_12din", "quadro_metal_sobrepor_12din"],
conectores: [y("el", "Eletroduto (entrada, por cima)", "0", "Altura_montagem + Altura/2", "Profundidade/2", { x: 0, y: 1, z: 0 })],
descricao: "Quadro de distribuição com a forma do produto e tudo dentro: a caixa com os discos de eletroduto, as torres do trilho, a frente com a janela de cada fileira, as barras de neutro (azul) e de terra (verde) e a porta. 12, 24 e 36 módulos: PVC Wavin, uma porta branca em faixa por fileira; 6 e 18: PVC WEG, porta fumê que abre para cima; metálico: chapa pintada, sem ficha de fabricante (medidas usuais). Os DISPOSITIVOS são montados pelo PROJETO: lê o Projeto_eletrico gravado pelo js/elecircuitos.js (geral → DPS → DR → disjuntores do DR → circuitos sem DR → reserva com tampa cega), com a etiqueta Cn de cada disjuntor; sem projeto, monta a quantidade de disjuntores 1P do tipo. Mesmos parâmetros do ra-quadro-distribuicao (Material_quadro, Instalacao, Disjuntores, Corrente) e mep.peca quadro: orçamento e eletroduto funcionam igual. Origem: no fundo do quadro (a parede), no meio da largura; a frente em +Z; Altura_montagem = o centro do quadro.",
parametros: [
s("Material_quadro", "texto", "pvc", "Elétrica", "pvc (de embutir) ou aco (chapa pintada) — o mesmo código do ra-quadro-distribuicao para o orçamento"),
s("Instalacao", "texto", "embutir", "Elétrica", "embutir ou sobrepor"),
s("Disjuntores", "inteiro", 12, "Elétrica", "Capacidade em módulos DIN (de 17,7 mm)"),
s("Corrente", "texto", "", "Elétrica", "Barramento (aço): 100A, 150A"),
s("Fileiras", "inteiro", 1, "Elétrica", "Fileiras de trilho DIN (derivado: altura ÷ 17,7 mm do catálogo)"),
s("Modulos_fileira", "inteiro", 12, "Elétrica", "Módulos por fileira (derivado do catálogo)"),
s("Modelo", "texto", "", "Dimensões", "Forma do produto: faixa (uma porta por fileira), janela (porta que abre para cima) ou chapa. Vazio = pelo material e pela capacidade"),
s("Largura", "comprimento", 0.381, "Dimensões", "Largura EXTERNA (com a aba de embutir) — catálogo"),
s("Altura", "comprimento", 0.199, "Dimensões", "Altura EXTERNA (com a aba de embutir) — catálogo"),
s("Profundidade", "comprimento", 0.1, "Dimensões", "Profundidade — catálogo"),
s("Aba", "comprimento", 0.022, "Dimensões", "Espessura da frente que fica para fora da parede (D da ficha Wavin; no WEG, a profundidade total menos a da caixa); 0 = sobrepor"),
s("Moldura", "comprimento", -1, "Dimensões", "Quanto a frente passa da caixa, de cada lado, e tampa o corte da parede. Negativo = a do modelo"),
s("Parede", "comprimento", 0.0025, "Dimensões", "Espessura da parede/chapa (PVC: usual, a ficha não publica; metálico: catálogo)"),
s("Barra_N", "comprimento", 0.077, "Dimensões", "Comprimento da barra de neutro — catálogo (kit de barramento)"),
s("Barra_T", "comprimento", 0.077, "Dimensões", "Comprimento da barra de terra — catálogo (kit de barramento)"),
s("Material", "material", "plástico branco", "Materiais", "PVC antichama branco; metálico: chapa pintada"),
s("Porta", "texto", "branca", "Materiais", "Porta de PVC: branca ou fumê (a linha Wavin só tem a branca; a WEG tem as duas). A de chapa é sempre fechada"),
s("Manipulo", "texto", "vermelho", "Materiais", "Cor das alavancas dos disjuntores e DR: vermelho (o produto da ficha) ou preto"),
s("Anilhas", "texto", "amarela", "Materiais", "Anilha com o número do circuito em cada fio: amarela (número preto) ou código de cores (cada algarismo numa cor)", "instancia"),
s("Altura_montagem", "comprimento", 1.50, "Restrições", "Do piso ao centro do quadro", "instancia"),
s("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto de entrada (informativo: o conector usa este DN)", "instancia"),
s("Porta_aberta", "simnao", false, "Abertura", "Porta aberta (para ver os dispositivos) ou fechada, como o projeto abre. No 3D a porta também abre no duplo clique, sem mudar este parâmetro. A caixa envolvente é a do quadro fechado.", "instancia"),
s("Frente", "simnao", true, "Abertura", "Espelho e porta no lugar. Desligado mostra o quadro por dentro: a caixa, o trilho, os dispositivos inteiros e as barras. Só muda o desenho", "instancia"),
s("Projeto_eletrico", "texto", "", "Elétrica", "O projeto elétrico gravado pelo \"Circuitos e quadro\" (JSON); desenha os dispositivos na ordem da fileira. Vazio = só a quantidade de disjuntores.", "instancia")
].concat(Ka("Peso do quadro vazio com o kit de barramento (kg), sem os disjuntores; 0 = a ficha lida não traz, e a soma de peso acusa a falta"), t()),
tipos: hb,
gerar: function (tb, ub) {
var vb = ib(ub);
vb.avisos.forEach(function (wb) { (tb.avisos = tb.avisos || []).push(wb); });
d.quadro(tb, jb(ub, vb));
}
});
function mb(tb) {
var ub = { baixa: 0.30, media: 1.30, alta: 2.00 }, vb = "baixa", wb = Infinity; tb = f(tb, 0.30);
Object.keys(ub).forEach(function (xb) { var yb = Math.abs(ub[xb] - tb); if (yb < wb) { wb = yb; vb = xb; } });
return vb;
}
function nb(tb) { return { status: "pendente", codigo: "", motivo: tb }; }
function ob(tb, ub) {
var vb = b("BimInstSinapi", "biminstsinapi.js"), wb = vb && vb.chaves && vb.chaves[tb];
if (!wb || !wb.length) return null;
var xb = wb[0];
if (ub) { var yb = wb.filter(ub)[0]; if (yb) xb = yb; }
return { status: "ok", codigo: xb[0], unidade: xb[1], descricao: xb[2], chave: tb };
}
function pb(tb) { return !/^metal/i.test(g(tb && tb.Material_caixa)) && Math.round(f(tb && tb.Modelo_cod, 0)) === 1; }
function qb(tb, ub) {
ub = ub || {};
var vb = b("EleTabelas", "eletabelas.js");
if (tb === "ele-caixa-4x2" || tb === "ele-caixa-4x4") {
var wb = /^metal/i.test(g(ub.Material_caixa)) ? "metalica" : "pvc", xb = mb(ub.Altura_montagem), yb = (tb === "ele-caixa-4x2" ? "caixa_4x2" : "caixa_4x4") + "|" + wb + "|" + xb + "|-";
return ob(yb) || nb("a base de instalações não tem " + yb);
}
if (tb === "ele-caixa-octogonal") {
var zb = /^metal/i.test(g(ub.Material_caixa)) ? "metalica" : "pvc", Ab = g(ub.Aplicacao) === "forro" ? "forro" : "laje";
var Bb = pb(ub) ? "3x3" : "-";
return ob("caixa_octogonal|" + zb + "|" + Ab + "|" + Bb) || nb("a base de instalações não tem a octogonal " + (Bb === "3x3" ? "3×3 " : "") + zb + " " + Ab);
}
if (tb === "ele-disjuntor") {
var Cb = Math.round(f(ub.Polos, 1)), Db = f(ub.Corrente_A, 0);
if (!vb) return nb("EleTabelas não carregou");
if (Db < 10) return nb("a SINAPI MG 06/2026 não tem disjuntor DIN de " + Db + " A (a série começa em 10 A) — nunca o parecido");
var Eb = vb.disjuntorCodigo(Cb, Db);
if (!Eb) return nb("acima do maior disjuntor da SINAPI");
return Eb.provisorio ? { status: "provisorio", codigo: Eb.codigo, motivo: Eb.motivo } : { status: "ok", codigo: Eb.codigo, unidade: "UN" };
}
if (tb === "ele-dr") {
var Fb = Math.round(f(ub.Polos, 2)), Gb = f(ub.Corrente_A, 0), Hb = vb && vb.SINAPI.dr[Fb] && vb.SINAPI.dr[Fb][Gb];
return Hb ? { status: "ok", codigo: Hb, unidade: "UN" } : nb("a SINAPI MG 06/2026 não tem DR " + Fb + "P " + Gb + " A (30 mA tipo AC)");
}
if (tb === "ele-dps") {
if (f(ub.Imax_kA, 20) !== 20) return nb("a composição SINAPI do DPS é de 20 kA; o de " + f(ub.Imax_kA, 0) + " kA não tem código — nunca o parecido");
return vb ? { status: "ok", codigo: vb.SINAPI.dps, unidade: "UN", motivo: "DPS 20 kA, 175 V ou 275 V, 1 polo" } : nb("EleTabelas não carregou");
}
if (tb === "ele-quadro") {
var Ib = Math.round(f(ub.Disjuntores, 0)), Jb = "quadro|" + g(ub.Material_quadro) + "|" + g(ub.Instalacao) + "|" + Ib;
return ob(Jb, function (Mb) { return !g(ub.Corrente) || !Mb[3] || Mb[3].corrente === g(ub.Corrente); }) || nb("a SINAPI MG 06/2026 não tem o quadro " + g(ub.Material_quadro) + " " + g(ub.Instalacao) + " de " + Ib + " módulos");
}
if (tb === "ele-placa-4x2" || tb === "ele-placa-4x4") {
var Kb = tb.slice(10), Lb = Y[Kb]; if (Math.round(f(ub.Postos, 0)) === Lb.n) return { status: "ok", codigo: Lb[mb(ub.Altura_montagem)], unidade: "UN" };
return nb("a SINAPI só tem a composição da placa " + (Kb === "4x2" ? "4×2 de 3 postos" : "4×4 de 6 postos") + ", com suporte e instalação" + (f(ub.Preco_unitario, 0) > 0 ? "; aqui entra o material (" + g(ub.Fonte_preco) + ")" : " — nunca a parecida"));
}
if (tb === "ele-tampa-octogonal") return nb("a tampa avulsa não tem composição nem insumo SINAPI");
return nb("sem composição SINAPI nas bases carregadas para " + tb);
}
var rb = { "pvc amarelo caixa": "#ded028", "pvc preto da caixa": "#2c2b31", "pvc laranja reforçado": "#e8731a", "aço galvanizado estampado": "#b9bec4", "plástico branco": "#f3f3f0", "chapa pintada": "#dadada", "acrílico": "#e4eef2", "acrílico translúcido": "#e4eef2", "plástico cinza din": "#d8d8d8",
"plástico cinza quente din": "#d5d0cd", "plástico branco din": "#ebecee", "plástico vermelho din": "#f0434c", "visor cinza din": "#9c9c9c", "plástico verde da caixa": "#0d4a22",
"manípulo preto": "#141414", "manípulo vermelho": "#c82f34", "cobre": "#b87333", "cobre do pente": "#e8a887", "latão borne": "#d6b044", "isolação azul": "#1f5fb4", "isolação verde-amarela": "#4fa02a", "isolação preta": "#1c1c1e", "isolação vermelha": "#c0282d",
"isolação verde": "#2e9e3e", "anilha amarela": "#f0c419", "anilha preta": "#222224", "anilha marrom": "#7a4a24", "anilha vermelha": "#c62828", "anilha laranja": "#ec7a1c", "anilha verde": "#2e8b3a", "anilha azul": "#2458b8", "anilha violeta": "#7a3fa0", "anilha cinza": "#9a9da1", "anilha branca": "#f2f2ee",
"terminal branco": "#f1f1ed", "terminal cinza": "#8b9095", "terminal vermelho": "#d0312d", "terminal preto": "#232326", "terminal azul": "#2f6fd0", "terminal amarelo": "#f2cf2a", "isolação branca": "#eeeeea", "isolação cinza": "#8a8d90", "policarbonato fumê": "#4a545c", "policarbonato fumê escuro": "#3a3a3c", "botão de teste amarelo": "#f2c400", "indicador dps verde": "#73b588",
"alumínio natural da peça": "#b9bdc1", "aço pintado branco": "#f2f2f0", "difusor leitoso": "#fafaf8", "acrílico leitoso cinza": "#c9cdcb", "alumínio facetado do refletor": "#e2e4e6", "acrílico amarelo do led": "#f0eba5", "acrílico amarelo vivo do led": "#f3e23a", "acrílico creme do led": "#e4e1bc", "plástico laranja da presilha": "#da8f54", "plástico metalizado do farol": "#d3d6d9",
"plástico branco azulado": "#ebf0f5", "plástico cinza da marca": "#8d8f92", "alumínio pintado preto": "#2a2929", "vidro fosco da arandela": "#e6eaec", "lente cristal": "#eef4f8" };
if (c && c.CORES) Object.keys(rb).forEach(function (tb) { c.CORES[tb] = rb[tb]; });
if (c && c.registrar) c.registrar();
var sb = {
definicoesDin: { "ele-disjuntor": va, "ele-dr": xa, "ele-dps": za },
ids: function () { return w.slice(); },
obter: function (tb) { return c.obter(tb); },
montarQuadro: bb, ligacoesDoQuadro: kb, octogonal3: pb, sinapi: qb, lerProjeto: $a,
MATERIAIS_COR: rb, PADROES_QUADRO: Ra.slice(), CAP_PADRAO: i(Sa),
tiposDe: function (tb) { var ub = c.obter(tb); return ub ? ub.tipos : []; }
};
void O; void P; void S; void ea; void fa; void ga; void ka; void va; void xa; void za; void Ga; void Ia; void Oa; void Pa; void lb;
a.EleFamilias = sb;
if (typeof module !== "undefined" && module.exports) module.exports = sb;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
