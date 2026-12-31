/*RA:6312a6fe496cc71c9088cbcf1e5f7f20:f4b9d434d6b79a03774b6f3a7c3e1573*/
(function (a) {
"use strict";
function b($) { return typeof $ === "number" ? String($) : $; }
function c($, aa, ba, ca, da, ea, fa, ga, ha, ia) { var ja = { id: $, nome: aa, forma: "caixa", x: b(ba), y: b(ca), z: b(da), dx: b(ea), dy: b(fa), dz: b(ga), material: ha }; if (ia) ja.visivel = ia; return ja; }
function d($, aa, ba, ca, da, ea, fa, ga, ha, ia) { var ja = { id: $, nome: aa, forma: "cilindro", eixo: ba, x: b(ca), y: b(da), z: b(ea), raio: b(fa), altura: b(ga), material: ha }; if (ia) ja.visivel = ia; return ja; }
function e($, aa, ba, ca, da, ea, fa, ga, ha) { return { id: $, nome: aa, forma: "extrusao", plano: "frente", x: b(ba), y: b(ca), z: "(" + b(da) + ") - (" + b(ga) + ")/2", altura: b(ga), contorno: [["0", "0"], [b(ea), "0"], [b(ea), b(fa)], ["0", b(fa)]], material: ha }; }
function f($, aa, ba, ca, da, ea) { var fa = { nome: $, tipoDado: aa, escopo: ba, valor: ca, grupo: da }; if (ea) fa.descricao = ea; return fa; }
function g($, aa, ba, ca, da, ea) { var fa = { nome: $, tipoDado: aa, escopo: ba, formula: ca, grupo: da }; if (ea) fa.descricao = ea; return fa; }
function h($, aa, ba) { return { x: b($), y: b(aa), z: b(ba) }; }
function i($) { return JSON.parse(JSON.stringify($)); }
function j($, aa, ba) { return f($, "comprimento", "tipo", aa, "Dimensões", ba); }
function k($, aa) { return f($, "material", "tipo", aa, "Materiais"); }
function l() { return f("Espessura_parede", "comprimento", "instancia", 0.15, "Hospedeiro", "Vem da parede onde a peça é colocada"); }
function m($) {
return [f("Abre_para_fora", "simnao", "instancia", !!$, "Construção", "Lado: ligado = folha/abertura para fora; desligado = para dentro"),
g("Lado_folha", "numero", "instancia", "se(Abre_para_fora; 1; -1)", "Construção")];
}
function n() {
return [f("Mao_direita", "simnao", "instancia", false, "Construção", "Mão: ligado = dobradiça (ou o lado em que a folha corre) à direita. Espelha a folha, a maçaneta, o arco da planta e o giro."),
g("Sinal_mao", "numero", "instancia", "se(Mao_direita; -1; 1)", "Construção")];
}
function o() {
return [f("Aberto", "simnao", "instancia", false, "Abertura", "Posição para o 3D: aberto. Não muda o quantitativo."),
f("Abertura", "numero", "instancia", 0, "Abertura", "Fração aberta de 0 (fechado) a 1 (aberto), quando 'Aberto' está desligado")];
}
function p($, aa) {
return [f("Fonte_cota", "texto", "tipo", $, "Fonte", "De onde vem a cota deste tipo; o que é prática de modelagem está dito"),
f("Nivel_fonte", "texto", "tipo", aa || "B", "Fonte", "A ficha lida · B varejo/tabela publicada · C prática de modelagem, a conferir")];
}
function q($, aa, ba, ca) { var da = { Largura: aa, Altura: ba }; Object.keys(ca || {}).forEach(function (ea) { da[ea] = ca[ea]; }); return { id: $, nome: aa.toFixed(2).replace(".", ",") + " × " + ba.toFixed(2).replace(".", ","), valores: da }; }
function r($, aa) { return { unidade: $, quantidade: $ === "m2" ? "Largura * Altura" : "1", codigo: "", fonte: "", descricao: aa }; }
var s = " Perfil, ferragem e espessuras: prática de modelagem (C), sem ficha: conferir a linha do fabricante.";
var t = "Folha 210 × 60/70/80/90 (kits de porta de madeira, docs/arquitetura/esquadrias/REGRAS-PORTAS.md; SINAPI 06/2026, portas de madeira 60 a 90 × 210). Espessura da folha 35 mm, batente 50 mm, desenho dos frisos, almofadas e ripas: prática de modelagem (C). Conferir o kit comprado.";
function u($, aa, ba, ca, da, ea, fa, ga, ha, ia) {
var ja = $(aa); if (!ja) return null;
var ka = i(ja); delete ka.idsLegado; delete ka.miniatura;
ka.id = ba; ka.nome = ca; ka.descricao = da; ka.esquadria = aa; ka.previa = "modelador";
ka.parametros.forEach(function (la) {
if (Object.prototype.hasOwnProperty.call(ea, la.nome)) la.valor = ea[la.nome];
if (la.nome === "Fonte_cota" && ha) la.valor = ha;
});
ka.parametros = ka.parametros.concat(fa || []);
ka.tipos = ga; ka.quantitativo.descricao = ia || ca;
return ka;
}
var v = "0 lisa · 1 frisada · 2 almofadada · 3 com vidro · 4 veneziana · 5 ripada";
function w($, aa, ba, ca, da, ea, fa) {
return u($, "ra-porta-giro", aa, ba, "Porta de abrir de uma folha, " + ea + ", com batente, guarnição dos dois lados, dobradiças e maçaneta de alavanca. Abre o vão na parede.",
{ Material_folha: da, Material_batente: da }, [f("Modelo_folha", "inteiro", "tipo", ca, "Construção", v)].concat(fa || []),
[q("p60", 0.60, 2.10), q("p70", 0.70, 2.10), q("p80", 0.80, 2.10), q("p90", 0.90, 2.10)], t, ba);
}
var x = "Batente", y = "Espessura_parede";
function z($) {
return [c("be", "Batente esquerdo", "-(Largura + Batente)/2", 0, 0, x, "Altura + Batente", y, $), c("bd", "Batente direito", "(Largura + Batente)/2", 0, 0, x, "Altura + Batente", y, $),
c("bs", "Batente superior", 0, "Altura", 0, "Largura", x, y, $)];
}
function A($) {
var aa = [];
[["1", 1], ["2", -1]].forEach(function (ba) {
var ca = "(Espessura_parede/2 + Guarnicao_esp/2)*" + ba[1];
aa.push(c("gi_e" + ba[0], "Guarnição esquerda (lado " + ba[0] + ")", "-(Largura/2 + Guarnicao_larg/2)", 0, ca, "Guarnicao_larg", "Altura", "Guarnicao_esp", $),
c("gi_d" + ba[0], "Guarnição direita (lado " + ba[0] + ")", "(Largura/2 + Guarnicao_larg/2)", 0, ca, "Guarnicao_larg", "Altura", "Guarnicao_esp", $),
c("gi_s" + ba[0], "Guarnição superior (lado " + ba[0] + ")", 0, "Altura", ca, "Largura + 2*Guarnicao_larg", "Guarnicao_larg", "Guarnicao_esp", $));
});
return aa;
}
function B() { return [g("Guarnicao_larg", "comprimento", "tipo", "Batente", "Dimensões", "Largura da guarnição (alizar): a do batente"), j("Guarnicao_esp", 0.012, "Espessura da guarnição")]; }
function C($, aa, ba, ca, da) {
var ea = [c("me", "Marco esquerdo", "-(Largura - Marco)/2", $, 0, "Marco", aa, ba, ca), c("md", "Marco direito", "(Largura - Marco)/2", $, 0, "Marco", aa, ba, ca),
c("ms", "Marco superior", 0, $ === "0" ? aa + " - Marco" : $ + " + " + aa + " - Marco", 0, "Largura - 2*Marco", "Marco", ba, ca)];
if (!da) ea.unshift(c("mi", "Marco inferior", 0, $, 0, "Largura - 2*Marco", "Marco", ba, ca));
return ea;
}
function D($, aa, ba, ca, da, ea, fa, ga, ha, ia) {
var ja = "Perfil_folha", ka = b(ga) + " + 0.004", la = ba + " - (" + ea + ")/2";
return [c("v" + $, aa, ba, ca, da, ea, fa, ga, ia),
e("pe" + $, "Perfil esquerdo da folha " + $, la, ca, da, ja, fa, ka, ha), e("pd" + $, "Perfil direito da folha " + $, ba + " + (" + ea + ")/2 - Perfil_folha", ca, da, ja, fa, ka, ha),
e("pb" + $, "Perfil de baixo da folha " + $, la, ca, da, ea, ja, ka, ha), e("pc" + $, "Perfil de cima da folha " + $, la, ca + " + " + fa + " - Perfil_folha", da, ea, ja, ka, ha)];
}
function E($) { return ["v" + $, "pe" + $, "pd" + $, "pb" + $, "pc" + $]; }
function F() { return c("pi", "Pingadeira", 0, "Peitoril - 0.02", "Lado_fora*Espessura_parede/2", "Largura + 0.04", 0.02, 0.06, "Granito", "Com_pingadeira"); }
function G($, aa) {
return [f("Peitoril", "comprimento", "instancia", $, "Dimensões", "Altura do piso até a base do vão"), f("Com_pingadeira", "simnao", "tipo", true, "Construção", "Peitoril de granito com pingadeira"),
g("Lado_fora", "numero", "instancia", aa ? "Lado_folha" : "-Lado_folha", "Construção", "De que lado da parede é a rua (o peitoril pinga para lá)")];
}
function H($, aa, ba, ca, da) { return { id: $, nome: aa, tipo: "correr", solidos: ca, vetor: h(ba, 0, 0), curso: da }; }
function I($, aa, ba, ca, da, ea, fa, ga, ha) { return { id: $, nome: aa, tipo: ba, solidos: ca, eixo: h(da, ea, fa), angulo: b(ga), sentido: ha }; }
function J($) { $.previa = "modelador"; $.hospedagem = "parede"; if (!$.abertura) $.abertura = { largura: "Largura", altura: "Altura", peitoril: $.categoria === "janela" ? "Peitoril" : "0" }; return $; }
function K() {
var $ = z("Material_batente").concat(A("Material_batente"));
$.push(c("fo", "Folha", 0, 0.010, 0, "Largura - 0.008", "Altura - 0.015", "Espessura_folha", "Material_folha"));
$.push(d("ma", "Puxador (lado 1)", "y", "Sinal_mao*(Largura/2 - 0.10)", "1.05 - Puxador_alt/2 + max(0; Puxador_alt/2 - 0.90)", "Espessura_folha/2 + 0.055", 0.016, "Puxador_alt", "Material_puxador"));
$.push(d("mb", "Puxador (lado 2)", "y", "Sinal_mao*(Largura/2 - 0.10)", "1.05 - Puxador_alt/2 + max(0; Puxador_alt/2 - 0.90)", "-(Espessura_folha/2 + 0.055)", 0.016, "Puxador_alt", "Material_puxador"));
return J({
id: "ra-porta-pivotante", nome: "Porta pivotante (entrada)", categoria: "porta",
descricao: "Porta de entrada larga que gira num pivô no piso e em cima, com folha ripada e puxador tubular nos dois lados. Abre o vão na parede.",
parametros: [j("Largura", 1.00, "Largura da folha"), j("Altura", 2.10), j("Espessura_folha", 0.045), j("Batente", 0.05), j("Pivo_dist", 0.15, "Do batente ao pivô: a parte da folha que gira para o outro lado"), j("Puxador_alt", 1.20, "Comprimento do puxador"),
f("Modelo_folha", "inteiro", "tipo", 5, "Construção", v), l()].concat(m(false), n(), [k("Material_folha", "Madeira nogueira"), k("Material_batente", "Madeira nogueira"), k("Material_puxador", "Metal preto"), k("Material_vidro", "Vidro"),
g("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")], B(),
p("Pivotante de 1,00 e 1,20 × 2,10 e de 1,20 × 2,40: medidas de varejo (MadeiraMadeira, Lar Pontual, 12/2026). Distância do pivô, espessura da folha e puxador: prática de modelagem (C), conferir a porta comprada."), o()),
tipos: [q("v100", 1.00, 2.10), q("v120", 1.20, 2.10), q("v120a", 1.20, 2.40)],
abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: $,
partesMoveis: [I("folha", "Folha da porta", "pivotante", ["fo", "ma", "mb"], "-Sinal_mao*(Largura/2 - Pivo_dist)", 0.010, 0, 90, "-Lado_folha*Sinal_mao")],
quantitativo: r("un", "Porta pivotante de madeira, com puxador")
});
}
function L($, aa, ba, ca) {
var da = "Lado_folha*(Espessura_parede - Espessura_folha)/2", ea = C("0", "Altura", y, "Material_marco", true);
ea.push(c("fo", "Folha", 0, 0.008, da, "Folha_larg - 0.006", "Altura - Marco - 0.012", "Espessura_folha", ca ? "Material_vidro" : "Material_marco"));
var fa = "-(Folha_larg - 0.006)/2", ga = "Espessura_folha + 0.002";
if (ca) ea.push(e("qe", "Perfil esquerdo", fa, 0.008, da, 0.068, "Altura - Marco - 0.012", ga, "Material_marco"), e("qd", "Perfil direito", "(Folha_larg - 0.006)/2 - 0.068", 0.008, da, 0.068, "Altura - Marco - 0.012", ga, "Material_marco"),
e("qb", "Perfil de baixo", fa, 0.008, da, "Folha_larg - 0.006", 0.14, ga, "Material_marco"), e("qc", "Perfil de cima", fa, "Altura - Marco - 0.004 - 0.068", da, "Folha_larg - 0.006", 0.068, ga, "Material_marco"));
[0.156, "(Altura - Marco)/2 - 0.044", "Altura - Marco - 0.244"].forEach(function (ia, ja) { ea.push(d("dob" + ja, "Dobradiça " + (ja + 1), "y", "-Sinal_mao*(Folha_larg/2 - 0.003)", ia, "Lado_folha*Espessura_parede/2", 0.006, 0.088, "Metal cromado")); });
ea.push(d("ma", "Maçaneta (lado 1)", "x", "Sinal_mao*(Folha_larg/2 - 0.037) - 0.0575*(1 + Sinal_mao)", 1.05, da + " + (Espessura_folha/2 + 0.045)", 0.008, 0.115, "Metal cromado"));
ea.push(d("mb", "Maçaneta (lado 2)", "x", "Sinal_mao*(Folha_larg/2 - 0.037) - 0.0575*(1 + Sinal_mao)", 1.05, da + " - (Espessura_folha/2 + 0.045)", 0.008, 0.115, "Metal cromado"));
var ha = [j("Largura", 0.80, "Largura do vão (por fora do marco)"), j("Altura", 2.10), j("Marco", 0.045), j("Espessura_folha", 0.032), g("Folha_larg", "comprimento", "tipo", "Largura - 2*Marco", "Dimensões", "Largura da folha"), l()]
.concat(m(false), n(), [k("Material_marco", "Alumínio branco")]);
if (ca) ha.push(k("Material_vidro", "Vidro"));
ha = ha.concat([g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")], p("Porta de alumínio de abrir: SINAPI 06/2026 (94805 e 106145, 87 × 210, para vidro; 91341, veneziana, por m²); demais larguras pela grade de varejo." + s), o());
return J({
id: $, nome: aa, categoria: "porta", descricao: ba + " Abre o vão na parede.", parametros: ha,
tipos: [q("a80", 0.80, 2.10), q("a80p", 0.80, 2.10, { Material_marco: "Alumínio preto" }), q("a90", 0.90, 2.10), q("a90p", 0.90, 2.10, { Material_marco: "Alumínio preto" })].map(function (ia) { ia.nome += ia.valores.Material_marco ? " preta" : " branca"; return ia; }),
solidos: ea, partesMoveis: [I("folha", "Folha da porta", "giro", ["fo", "ma", "mb"].concat(ca ? ["qe", "qd", "qb", "qc"] : []), "Sinal_mao*(-Folha_larg/2 + 0.003)", 0.008, "Lado_folha*Espessura_parede/2", 90, "-Lado_folha*Sinal_mao")],
quantitativo: r("un", aa)
});
}
function M($) {
var aa = "(Largura - 2*Marco)", ba = aa + "/" + $ + " + 0.04", ca = "Altura - Marco - 0.02", da = C("0", "Altura", "Espessura_parede", "Material_marco", true), ea, fa, ga, ha;
if ($ === 3) { fa = ["Sinal_mao*" + aa + "/3", "0", "-Sinal_mao*" + aa + "/3"]; ga = ["-Lado_folha*0.048", "0", "Lado_folha*0.048"]; }
else { fa = ["-3*" + aa + "/8", "-" + aa + "/8", aa + "/8", "3*" + aa + "/8"]; ga = ["-Lado_folha*0.024", "Lado_folha*0.024", "Lado_folha*0.024", "-Lado_folha*0.024"]; }
for (ha = 0; ha < $; ha++) da = da.concat(D(ha + 1, "Folha " + (ha + 1), fa[ha], "0.01", ga[ha], ba, ca, 0.030, "Material_marco", "Material_folha"));
ea = $ === 3 ? [H("folha2", "Folha 2", "Sinal_mao", E(2), aa + "/3 - 0.02"), H("folha3", "Folha 3", "Sinal_mao", E(3), "2*" + aa + "/3 - 0.04")]
: [H("folha2", "Folha 2", -1, E(2), aa + "/4 - 0.02"), H("folha3", "Folha 3", 1, E(3), aa + "/4 - 0.02")];
return J({
id: "ra-porta-correr-" + $ + "f", nome: "Porta de correr " + $ + " folhas (alumínio e vidro)", categoria: "porta",
descricao: $ === 3 ? "Porta de correr de três folhas em três trilhos: uma parada e duas que recolhem sobre ela, abrindo dois terços do vão. Abre o vão na parede."
: "Porta de correr de quatro folhas: as das pontas são paradas e as duas do meio correm para os lados, abrindo metade do vão no centro. Abre o vão na parede.",
parametros: [j("Largura", $ === 3 ? 2.40 : 3.00, "Largura do vão"), j("Altura", 2.10), j("Marco", 0.05), j("Perfil_folha", 0.04, "Largura do perfil da folha"), l()].concat(m(false), $ === 3 ? n() : [],
[k("Material_marco", "Alumínio branco"), k("Material_folha", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Porta de correr de " + $ + " folhas: dimensões de obra, feitas sob medida, sem tabela de fabricante lida." + s, "C"), o()),
tipos: $ === 3 ? [q("t240", 2.40, 2.10), q("t300", 3.00, 2.10), q("t300a", 3.00, 2.40), q("t300p", 3.00, 2.40, { Material_marco: "Alumínio preto" })].map(N)
: [q("q300", 3.00, 2.10), q("q400", 4.00, 2.10), q("q400a", 4.00, 2.40), q("q400p", 4.00, 2.40, { Material_marco: "Alumínio preto" })].map(N),
solidos: da, partesMoveis: ea, quantitativo: r("m2", "Porta de correr de " + $ + " folhas em alumínio com vidro")
});
}
function N($) { $.nome += /preto/i.test($.valores.Material_marco || "") ? " preta" : ""; return $; }
function O() {
var $ = z("Material_batente").concat(A("Material_batente")), aa = "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.010 + Espessura_folha/2)", ba = "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.010 + Espessura_folha/2)";
$.push(c("fo", "Folha", 0, 0.012, aa, "Largura + 0.10", "Altura + 0.018", "Espessura_folha", "Material_folha"));
$.push(c("tr", "Trilho aparente", "-Sinal_mao*(Largura + 0.05)/2", "Altura + Batente + 0.055", ba, "2*Largura + 0.21", 0.04, 0.006, "Material_trilho"));
$.push(d("ma", "Puxador", "y", "Sinal_mao*(Largura/2 - 0.02)", 0.90, "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.050 + Espessura_folha)", 0.010, 0.30, "Material_trilho"));
["-1", "1"].forEach(function (ca, da) { $.push(c("ro" + da, "Roldana " + (da + 1), ca + "*(Largura/2 - 0.07)", "Altura - 0.17", "Lado_folha*(Espessura_parede/2 + Guarnicao_esp + 0.0135 + Espessura_folha)", 0.04, "Batente + 0.31", 0.006, "Material_trilho")); });
return J({
id: "ra-porta-correr-aparente", nome: "Porta de correr com trilho aparente", categoria: "porta",
descricao: "Porta de correr de uma folha de madeira que corre por fora da parede, pendurada em roldanas no trilho aparente (tipo celeiro). Pede a parede livre ao lado do vão, na largura da folha. Abre o vão na parede.",
parametros: [j("Largura", 0.90, "Largura livre do vão"), j("Altura", 2.10), j("Espessura_folha", 0.035), j("Batente", 0.05), f("Modelo_folha", "inteiro", "tipo", 0, "Construção", v), l()].concat(m(false), n(),
[k("Material_folha", "Madeira"), k("Material_batente", "Madeira"), k("Material_trilho", "Metal preto"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")], B(),
p("Porta de madeira de correr com trilho: SINAPI 06/2026 (106148). Sobra da folha (5 cm de cada lado), trilho de 40 × 6 mm e roldanas: prática de modelagem (C), conferir o kit comprado."), o()),
tipos: [q("r80", 0.80, 2.10), q("r90", 0.90, 2.10), q("r100", 1.00, 2.10)],
abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: $,
partesMoveis: [H("folha", "Folha da porta", "-Sinal_mao", ["fo", "ma", "ro0", "ro1"], "Largura + 0.05")],
quantitativo: r("un", "Porta de madeira de correr com trilho aparente")
});
}
function P($) {
var aa = [], ba = $ === 2, ca = [];
(ba ? [["1", "Folha esquerda (vidro)", "-Largura/4", "-1", "1"], ["2", "Folha direita (vidro)", "Largura/4", "1", "-1"]] : [["1", "Folha (vidro)", "0", "-Sinal_mao", "Sinal_mao"]]).forEach(function (da) {
var ea = ba ? "Largura/2 - 0.006" : "Largura - 0.008", fa = "*(Largura/2 - 0.0865)", ga = ba ? da[4] + "*(-0.152)" : "Sinal_mao*(Largura/2 - 0.154)";
aa.push(c("fo" + da[0], da[1], da[2], 0.010, 0, ea, "Altura - 0.016", "Espessura_folha", "Material_vidro"),
e("fb" + da[0], "Dobradiça de baixo " + da[0], da[3] + fa + " - 0.0825", 0.006, 0, 0.165, 0.054, 0.032, "Material_ferragem"), e("fc" + da[0], "Dobradiça de cima " + da[0], da[3] + fa + " - 0.0825", "Altura - 0.056", 0, 0.165, 0.054, 0.032, "Material_ferragem"),
d("ma" + da[0], "Puxador " + da[0] + " (lado 1)", "y", ga, 0.80, 0.050, 0.0125, 0.45, "Material_ferragem"), d("mb" + da[0], "Puxador " + da[0] + " (lado 2)", "y", ga, 0.80, -0.050, 0.0125, 0.45, "Material_ferragem"));
var ha = ["fo", "fb", "fc", "ma", "mb"].map(function (ia) { return ia + da[0]; });
ca.push(ba ? I(da[0] === "1" ? "folha_e" : "folha_d", da[0] === "1" ? "Folha esquerda" : "Folha direita", "pivotante", ha, da[3] + "*(Largura/2 - Pivo_dist)", 0.010, 0, 90, da[0] === "1" ? "-Lado_folha" : "Lado_folha")
: I("folha", "Folha da porta", "pivotante", ha, "-Sinal_mao*(Largura/2 - Pivo_dist)", 0.010, 0, 90, "-Lado_folha*Sinal_mao"));
});
return J({
id: "ra-porta-vidro-temperado" + (ba ? "-2f" : ""), nome: "Porta de vidro temperado" + (ba ? " 2 folhas" : ""), categoria: "porta",
descricao: (ba ? "Porta de duas folhas de vidro temperado de 10 mm" : "Porta de abrir de vidro temperado de 10 mm") + ", sem quadro: dobradiças de canto, mola de piso, fechadura e puxador tubular. Abre o vão na parede.",
parametros: [j("Largura", ba ? 1.80 : 0.90, "Largura do vão"), j("Altura", 2.10), j("Espessura_folha", 0.010, "Espessura do vidro"), j("Pivo_dist", 0.055, "Da borda ao pivô da mola de piso"), l()].concat(m(false), ba ? [] : n(),
[k("Material_vidro", "Vidro temperado"), k("Material_ferragem", "Metal cromado"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p(ba ? "Porta de vidro temperado de 10 mm, 2 folhas de 90 × 210: SINAPI 06/2026 (102185). Ferragens, puxador e mola: prática de modelagem (C), conferir o conjunto comprado."
: "Porta de vidro temperado de 10 mm: SINAPI 06/2026 (106318, 70 × 210; 106319, 80 × 210; 102184, 90 × 210; 106320, 120 × 210). Ferragens, puxador e mola: prática de modelagem (C), conferir o conjunto comprado.", "B"), o()),
tipos: ba ? [q("g160", 1.60, 2.10), q("g180", 1.80, 2.10)] : [q("g70", 0.70, 2.10), q("g80", 0.80, 2.10), q("g90", 0.90, 2.10), q("g120", 1.20, 2.10)],
solidos: aa, partesMoveis: ca, quantitativo: r("un", "Porta de vidro temperado de 10 mm" + (ba ? ", 2 folhas" : ", 1 folha") + ", com ferragens e mola de piso")
});
}
function Q($) {
var aa = z("Material_batente"), ba = $ === 2, ca = "Lado_folha*(Espessura_parede - Espessura_folha)/2", da = "Lado_folha*(Espessura_parede/2 - Espessura_folha - 0.055)", ea = "Lado_folha*(Espessura_parede/2 + 0.040)", fa = [];
(ba ? [["e", "Folha esquerda", "-Largura/4", "-1", "1"], ["d", "Folha direita", "Largura/4", "1", "-1"]] : [["o", "Folha", "0", "-Sinal_mao", "Sinal_mao"]]).forEach(function (ga) {
var ha = ba ? "(Largura/2 - 0.006)" : "(Largura - 0.008)", ia = ba ? ga[4] + "*(-0.077)" : "Sinal_mao*(Largura/2 - 0.079)";
aa.push(c("f" + ga[0], ga[1], ga[2], 0.008, ca, ha, "Altura - 0.012", "Espessura_folha", "Material_folha"),
d("ma" + ga[0], "Maçaneta " + ga[0], "x", ia + " - 0.06", 1.05, ea, 0.009, 0.12, "Metal cromado", ba && ga[0] === "e" ? "nao Barra_antipanico" : null),
d("bp" + ga[0], "Barra antipânico " + ga[0], "x", ga[2] + " - (" + ha + " - 0.12)/2", 1.0, da, 0.0125, ha + " - 0.12", "Metal cromado", "Barra_antipanico"));
[0.185, "Altura/2 - 0.065", "Altura - 0.315"].forEach(function (ja, ka) { aa.push(d("dob" + ga[0] + ka, "Dobradiça " + ga[0] + (ka + 1), "y", ga[3] + "*(Largura/2 - 0.004)", ja, "Lado_folha*Espessura_parede/2", 0.010, 0.13, "Metal cromado")); });
fa.push(I(ba ? "folha_" + ga[0] : "folha", ga[1] + (ba ? "" : " da porta"), "giro", ["f" + ga[0], "ma" + ga[0], "bp" + ga[0]], ga[3] + "*(Largura/2 - 0.004)", 0.008, "Lado_folha*Espessura_parede/2", 90, ba ? (ga[0] === "e" ? "-Lado_folha" : "Lado_folha") : "-Lado_folha*Sinal_mao"));
});
return J({
id: "ra-porta-corta-fogo" + (ba ? "-2f" : ""), nome: "Porta corta-fogo" + (ba ? " 2 folhas" : ""), categoria: "porta",
descricao: (ba ? "Porta corta-fogo de duas folhas" : "Porta corta-fogo de uma folha") + " de aço pintado, com batente de chapa. Tem tipos com barra antipânico do lado de quem empurra. Abre o vão na parede.",
parametros: [j("Largura", ba ? 1.60 : 0.90, "Largura livre"), j("Altura", 2.10), j("Espessura_folha", 0.05), j("Batente", 0.05), f("Barra_antipanico", "simnao", "tipo", ba, "Construção", "Barra antipânico do lado de quem empurra a folha"), f("Tempo_fogo", "texto", "tipo", "", "Construção", "Classe de resistência ao fogo: P-60, P-90 ou P-120 (do projeto de incêndio; vazio = não definida)"), l()].concat(m(false), ba ? [] : n(),
[k("Material_folha", "Aço pintado cinza"), k("Material_batente", "Aço pintado cinza"), g("Area_vao", "area", "tipo", "(Largura + 2*Batente) * (Altura + Batente)", "Quantidades")],
p("Porta corta-fogo de 5 cm: SINAPI 06/2026 (" + (ba ? "106141, 160 × 210, com barra antipânico" : "106139 e 106140, 80 × 210, sem e com barra antipânico; 90838, 90 × 210") + "). Classe de resistência ao fogo (P-60, P-90, P-120): escolha no tipo; é do projeto de incêndio. Batente e ferragens: prática de modelagem (C)."), o()),
tipos: ba ? [q("k160", 1.60, 2.10), q("k180", 1.80, 2.10)].map(function (ga) { ga.nome += " com barra antipânico"; return ga; })
: [q("k80", 0.80, 2.10), q("k90", 0.90, 2.10), q("k80b", 0.80, 2.10, { Barra_antipanico: true }), q("k90b", 0.90, 2.10, { Barra_antipanico: true }),
q("p60-90", 0.90, 2.10, { Tempo_fogo: "P-60" }), q("p90-90", 0.90, 2.10, { Tempo_fogo: "P-90" }), q("p120-90", 0.90, 2.10, { Tempo_fogo: "P-120" }), q("p60-90b", 0.90, 2.10, { Tempo_fogo: "P-60", Barra_antipanico: true }), q("p90-90b", 0.90, 2.10, { Tempo_fogo: "P-90", Barra_antipanico: true })
].map(function (ga) { if (ga.valores.Tempo_fogo) ga.nome = ga.valores.Tempo_fogo + " " + ga.nome; if (ga.valores.Barra_antipanico) ga.nome += " com barra antipânico"; return ga; }),
abertura: { largura: "Largura + 2*Batente", altura: "Altura + Batente", peitoril: "0" }, solidos: aa, partesMoveis: fa,
quantitativo: r("un", "Porta corta-fogo" + (ba ? ", 2 folhas" : ", 1 folha"))
});
}
var R = "(Largura - 2*Marco)";
function S() {
var $ = C("Peitoril", "Altura", 0.078, "Material_marco"), aa = R + "/4 + 0.03", ba = ["-3*" + R + "/8", "-" + R + "/8", R + "/8", "3*" + R + "/8"], ca = ["-Lado_folha*0.0195", "Lado_folha*0.0195", "Lado_folha*0.0195", "-Lado_folha*0.0195"], da;
for (da = 0; da < 4; da++) $ = $.concat(D(da + 1, "Folha " + (da + 1) + " (vidro)", ba[da], "Peitoril + Marco", ca[da], aa, "Altura - 2*Marco", 0.020, "Material_marco", "Material_vidro"));
$.push(F());
return J({
id: "ra-janela-correr-4f", nome: "Janela de correr 4 folhas", categoria: "janela",
descricao: "Janela de correr de quatro folhas de vidro: as das pontas são paradas e as duas do meio correm para os lados. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 2.00), j("Altura", 1.20), j("Marco", 0.045), j("Perfil_folha", 0.03, "Largura do perfil da folha"), l()].concat(G(1.10), m(false),
[k("Material_marco", "Alumínio branco"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Janela de 4 folhas: Esquadrivax 100 × 100/120/150/200 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md); SINAPI 06/2026 (105809, 150 × 120)." + s), o()),
tipos: [q("n1510", 1.50, 1.00), q("n1512", 1.50, 1.20), q("n2012", 2.00, 1.20), q("n2012p", 2.00, 1.20, { Material_marco: "Alumínio preto" })].map(N),
solidos: $, partesMoveis: [H("folha2", "Folha 2", -1, E(2), R + "/4 - 0.02"), H("folha3", "Folha 3", 1, E(3), R + "/4 - 0.02")],
quantitativo: r("m2", "Janela de correr de 4 folhas em alumínio com vidro")
});
}
function T() {
var $ = C("Peitoril", "Altura", 0.108, "Material_marco"), aa = R + "/2 + 0.02", ba = "Altura - 2*Marco", ca = "Peitoril + Marco";
$ = $.concat(D(1, "Folha 1 (vidro)", "-Sinal_mao*" + R + "/4", ca, "Lado_folha*0.036", aa, ba, 0.020, "Material_marco", "Material_vidro"));
$.push(c("v2", "Folha 2 (veneziana)", "-Sinal_mao*" + R + "/4", ca, 0, aa, ba, 0.020, "Material_marco"), c("v3", "Folha 3 (veneziana parada)", "Sinal_mao*" + R + "/4", ca, "-Lado_folha*0.036", aa, ba, 0.020, "Material_marco"), F());
return J({
id: "ra-janela-veneziana", nome: "Janela veneziana 3 folhas", categoria: "janela",
descricao: "Janela de quarto em três trilhos: veneziana parada por fora, veneziana que corre no meio e folha de vidro por dentro. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 1.20), j("Altura", 1.00), j("Marco", 0.045), j("Perfil_folha", 0.03, "Largura do perfil da folha"), l()].concat(G(1.10), m(false), n(),
[k("Material_marco", "Alumínio branco"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Veneziana de 3 folhas: Sasazaki Alumifort 120 × 100, 150 × 100 e 150 × 120 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md); SINAPI 06/2026 (94572, 100 × 120, 2 venezianas e 1 vidro)." + s), o()),
tipos: [q("w1012", 1.00, 1.20), q("w1210", 1.20, 1.00), q("w1510", 1.50, 1.00), q("w1512", 1.50, 1.20), q("w1512p", 1.50, 1.20, { Material_marco: "Alumínio preto" })].map(N),
solidos: $, partesMoveis: [H("folha1", "Folha de vidro", "Sinal_mao", E(1), R + "/2 - 0.02"), H("folha2", "Veneziana que corre", "Sinal_mao", ["v2"], R + "/2 - 0.02")],
quantitativo: r("m2", "Janela veneziana de 3 folhas em alumínio (2 venezianas e 1 vidro)")
});
}
function U() {
var $ = [c("mi", "Marco inferior", 0, "Peitoril", 0, R, "Marco", 0.117, "Material_marco"), c("me", "Marco esquerdo", "-(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura - Caixa_persiana", 0.117, "Material_marco"), c("md", "Marco direito", "(Largura - Marco)/2", "Peitoril", 0, "Marco", "Altura - Caixa_persiana", 0.117, "Material_marco"),
c("cp", "Caixa da persiana", 0, "Peitoril + Altura - Caixa_persiana", 0, "Largura", "Caixa_persiana", 0.137, "Material_marco")], aa = R + "/2 + 0.02", ba = "Altura - Caixa_persiana - Marco", ca = "Peitoril + Marco";
$ = $.concat(D(1, "Folha 1 (vidro)", "-Sinal_mao*" + R + "/4", ca, "Lado_folha*0.039", aa, ba, 0.020, "Material_marco", "Material_vidro"), D(2, "Folha 2 (vidro)", "Sinal_mao*" + R + "/4", ca, "0", aa, ba, 0.020, "Material_marco", "Material_vidro"));
$.push(c("ps", "Persiana", 0, "Peitoril + Altura - Caixa_persiana - (Altura - Caixa_persiana - Marco)*Persiana_baixada", "-Lado_folha*0.039", R, "(Altura - Caixa_persiana - Marco)*Persiana_baixada", 0.010, "Material_persiana", "(Altura - Caixa_persiana - Marco)*Persiana_baixada > 0.05"), F());
return J({
id: "ra-janela-integrada", nome: "Janela com persiana integrada", categoria: "janela",
descricao: "Janela de duas folhas de vidro com a persiana de enrolar no mesmo conjunto: a caixa fica em cima e as lâminas descem por fora. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 1.20), j("Altura", 1.20, "Altura do vão, com a caixa da persiana"), j("Marco", 0.045), j("Perfil_folha", 0.03, "Largura do perfil da folha"), j("Caixa_persiana", 0.17, "Altura da caixa da persiana"),
f("Persiana_baixada", "numero", "instancia", 0.3, "Abertura", "Quanto da persiana está baixado: 0 recolhida, 1 fechada. Só no desenho."), l()].concat(G(1.10), m(false), n(),
[k("Material_marco", "Alumínio branco"), k("Material_vidro", "Vidro"), k("Material_persiana", "Alumínio branco"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Janela com persiana integrada de 120 × 120: SINAPI 06/2026 (94571); demais tamanhos pela mesma grade das janelas de correr. Caixa da persiana (17 cm) e lâminas: prática de modelagem (C), conferir a linha do fabricante."), o()),
tipos: [q("i1212", 1.20, 1.20), q("i1512", 1.50, 1.20), q("i1512p", 1.50, 1.20, { Material_marco: "Alumínio preto", Material_persiana: "Alumínio preto" }), q("i2012", 2.00, 1.20)].map(N),
solidos: $, partesMoveis: [H("folha1", "Folha 1 (corre sobre a folha 2)", "Sinal_mao", E(1), R + "/2 - 0.02")],
quantitativo: r("m2", "Janela de correr em alumínio com persiana integrada")
});
}
function V() {
var $ = C("Peitoril", "Altura", 0.060, "Material_marco");
$ = $.concat(D(1, "Folha (vidro)", "0", "Peitoril + Marco", "Lado_folha*0.008", R, "Altura - 2*Marco", 0.020, "Material_marco", "Material_vidro"), [F()]);
return J({
id: "ra-janela-maxim-ar", nome: "Janela maxim-ar", categoria: "janela",
descricao: "Janela de uma folha presa em cima, que projeta para fora (banheiro, lavabo, cozinha). Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 0.80), j("Altura", 0.60), j("Marco", 0.035), j("Perfil_folha", 0.035, "Largura do perfil da folha"), l()].concat(G(1.50, true), m(true),
[k("Material_marco", "Alumínio branco"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Maxim-ar de uma folha: Sasazaki Alumifit 60 × 60, varejo 60 × 100 e 80 × 60 (docs/arquitetura/esquadrias/REGRAS-JANELAS.md; Telhanorte, 12/2026); SINAPI 06/2026 (94569, 60 × 80). Ângulo de abertura (70°)." + s), o()),
tipos: [q("x6060", 0.60, 0.60), q("x8060", 0.80, 0.60), q("x10060", 1.00, 0.60), q("x6080", 0.60, 0.80), q("x8060p", 0.80, 0.60, { Material_marco: "Alumínio preto" })].map(N),
solidos: $, partesMoveis: [I("folha", "Folha", "basculante", E(1), 0, "Peitoril + Altura - Marco", 0, 70, "-Lado_folha")],
quantitativo: r("m2", "Janela maxim-ar em alumínio com vidro")
});
}
function W() {
var $ = C("Peitoril", "Altura", 0.050, "Material_marco");
$.push(c("v1", "Vidro fixo", 0, "Peitoril + Marco", 0, R, "Altura - 2*Marco", 0.006, "Material_vidro"), F());
return J({
id: "ra-janela-vidro-fixo", nome: "Vidro fixo (caixilho)", categoria: "janela",
descricao: "Caixilho de alumínio com vidro que não abre: ilumina, mas não ventila. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 1.00), j("Altura", 1.00), j("Marco", 0.035), f("Vidro_fixo", "simnao", "tipo", true, "Construção", "Não abre: não conta para a ventilação do ambiente"), l()].concat(G(1.10), m(false),
[k("Material_marco", "Alumínio preto"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Caixilho fixo de alumínio: SINAPI 06/2026 (100674, por m²); tamanhos sob medida, sem tabela de fabricante lida." + s, "C")),
tipos: [q("f6060", 0.60, 0.60), q("f1010", 1.00, 1.00), q("f1212", 1.20, 1.20), q("f1510", 1.50, 1.00), q("f2004", 2.00, 0.40)],
solidos: $, quantitativo: r("m2", "Caixilho fixo em alumínio com vidro")
});
}
function X() {
var $ = "Lado_folha*(Espessura_parede - Espessura_folha)/2", aa = "(Largura - 2*Batente)", ba = "Peitoril + Batente", ca = "Altura - 2*Batente";
var da = [c("mi", "Batente inferior", 0, "Peitoril", 0, aa, x, y, "Material_batente"), c("ms", "Batente superior", 0, "Peitoril + Altura - Batente", 0, aa, x, y, "Material_batente"), c("me", "Batente esquerdo", "-(Largura - Batente)/2", "Peitoril", 0, x, "Altura", y, "Material_batente"), c("md", "Batente direito", "(Largura - Batente)/2", "Peitoril", 0, x, "Altura", y, "Material_batente"),
c("f1", "Folha esquerda", "-" + aa + "/4", ba, $, aa + "/2 - 0.004", ca, "Espessura_folha", "Material_folha"), c("f2", "Folha direita", aa + "/4", ba, $, aa + "/2 - 0.004", ca, "Espessura_folha", "Material_folha"), F()];
return J({
id: "ra-janela-abrir-madeira", nome: "Janela de madeira de abrir", categoria: "janela",
descricao: "Janela de madeira de duas folhas de abrir, com vidro em quadros ou veneziana, batente e guarnição. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", 1.20), j("Altura", 1.20), j("Batente", 0.045), j("Espessura_folha", 0.035), f("Modelo_folha", "inteiro", "tipo", 3, "Construção", "3 vidro em quadros · 4 veneziana"), l()].concat(G(1.00, true), m(true),
[k("Material_folha", "Madeira"), k("Material_batente", "Madeira"), k("Material_vidro", "Vidro"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Janela de madeira de 2 folhas de abrir com venezianas: SINAPI 06/2026 (100665 a 100667); tamanhos da grade comum de janela. Travessas, palhetas e seções: prática de modelagem (C), conferir a marcenaria."), o()),
tipos: [q("d1010", 1.00, 1.00), q("d1212", 1.20, 1.20), q("d1512", 1.50, 1.20), q("d1212v", 1.20, 1.20, { Modelo_folha: 4 }), q("d1512v", 1.50, 1.20, { Modelo_folha: 4 })].map(function (ea) { ea.nome += ea.valores.Modelo_folha === 4 ? " veneziana" : " com vidro"; return ea; }),
solidos: da, partesMoveis: [I("folha_e", "Folha esquerda", "giro", ["f1"], "-" + aa + "/2 + 0.003", ba, "Lado_folha*Espessura_parede/2", 90, "-Lado_folha"), I("folha_d", "Folha direita", "giro", ["f2"], aa + "/2 - 0.003", ba, "Lado_folha*Espessura_parede/2", 90, "Lado_folha")],
quantitativo: r("m2", "Janela de madeira de 2 folhas de abrir")
});
}
function Y($) {
var aa = $ === 4, ba = [c("mi", "Trilho de baixo", 0, "Peitoril", 0, "Largura", 0.024, 0.052, "Material_marco"), c("ms", "Trilho de cima", 0, "Peitoril + Altura - 0.045", 0, "Largura", 0.045, 0.052, "Material_marco"), c("me", "Perfil U esquerdo", "-Largura/2 + 0.010", "Peitoril + 0.024", 0, 0.020, "Altura - 0.069", 0.052, "Material_marco"), c("md", "Perfil U direito", "Largura/2 - 0.010", "Peitoril + 0.024", 0, 0.020, "Altura - 0.069", 0.052, "Material_marco")];
var ca = aa ? ["-3*Largura/8", "-Largura/8", "Largura/8", "3*Largura/8"] : ["-Sinal_mao*(Largura/4 - 0.0155)", "Sinal_mao*(Largura/4 - 0.0155)"], da = aa ? ["-Lado_folha*0.012", "Lado_folha*0.012", "Lado_folha*0.012", "-Lado_folha*0.012"] : ["Lado_folha*0.012", "-Lado_folha*0.012"], ea;
for (ea = 0; ea < $; ea++) ba.push(c("v" + (ea + 1), "Folha " + (ea + 1) + " (vidro)", ca[ea], "Peitoril + 0.012", da[ea], aa ? "Largura/4 + 0.02" : "Largura/2 + 0.019", "Altura - 0.039", "Espessura_vidro", "Material_vidro"));
ba.push(F());
return J({
id: "ra-janela-temperado-" + $ + "f", nome: "Janela de vidro temperado " + $ + " folhas", categoria: "janela",
descricao: (aa ? "Janela de correr de vidro temperado de 8 mm, quatro folhas: as das pontas são paradas e as do meio correm para os lados."
: "Janela de correr de vidro temperado de 8 mm, duas folhas: uma parada e uma que corre.") + " Sem quadro nas folhas, com trilhos e perfis de alumínio e fecho de bater. Com peitoril. Abre o vão na parede.",
parametros: [j("Largura", aa ? 2.00 : 1.20), j("Altura", aa ? 1.20 : 1.00), j("Espessura_vidro", 0.008), l()].concat(G(1.10), m(false), aa ? [] : n(),
[k("Material_marco", "Alumínio"), k("Material_vidro", "Vidro temperado"), k("Material_ferragem", "Metal cromado"), g("Area_vao", "area", "tipo", "Largura * Altura", "Quantidades")],
p("Vidro temperado de 8 mm em perfil U: SINAPI 06/2026 (102180, por m²); tamanhos sob medida (vidraçaria), sem tabela de fabricante lida. Trilhos e fecho: prática de modelagem (C), conferir o kit.", "C"), o()),
tipos: aa ? [q("z1512", 1.50, 1.20), q("z2012", 2.00, 1.20), q("z2012p", 2.00, 1.20, { Material_marco: "Alumínio preto", Material_ferragem: "Metal preto" }), q("z3012", 3.00, 1.20)].map(N)
: [q("y1010", 1.00, 1.00), q("y1210", 1.20, 1.00), q("y1512", 1.50, 1.20), q("y1210p", 1.20, 1.00, { Material_marco: "Alumínio preto", Material_ferragem: "Metal preto" })].map(N),
solidos: ba, partesMoveis: aa ? [H("folha2", "Folha 2", -1, ["v2"], "Largura/4 - 0.03"), H("folha3", "Folha 3", 1, ["v3"], "Largura/4 - 0.03")] : [H("folha1", "Folha 1 (corre sobre a folha 2)", "Sinal_mao", ["v1"], "Largura/2 - 0.04")],
quantitativo: r("m2", "Janela de vidro temperado de 8 mm, " + $ + " folhas")
});
}
function Z($) {
var aa = [q("c160", 1.60, 2.10), q("c200", 2.00, 2.10), q("c240", 2.40, 2.10), q("c200a", 2.00, 2.40)], ba = [q("j1010", 1.00, 1.00), q("j1210", 1.20, 1.00), q("j1510", 1.50, 1.00), q("j1512", 1.50, 1.20), q("j2012", 2.00, 1.20)];
function ca(ga, ha, ia, ja, ka, la) { return u($, ga, ha, ia, la, { Material_marco: ja }, [], i(ka), null, ia); }
var da = "Porta de correr de duas folhas em alumínio ", ea = "Janela de correr de duas folhas em alumínio ", fa = " com vidro. Abre o vão na parede.";
return [
w($, "ra-porta-lisa-branca", "Porta lisa branca", 0, "Laca branca", "lisa, pintada de branco"),
w($, "ra-porta-frisada", "Porta frisada branca", 1, "Laca branca", "com frisos horizontais, pintada de branco"),
w($, "ra-porta-almofadada", "Porta almofadada", 2, "Madeira", "de madeira com almofadas"),
w($, "ra-porta-com-vidro", "Porta de madeira com vidro", 3, "Madeira", "de madeira com vidro na parte de cima", [k("Material_vidro", "Vidro")]),
w($, "ra-porta-madeira-veneziana", "Porta de madeira veneziana", 4, "Madeira", "de madeira com palhetas de ventilação"),
w($, "ra-porta-ripada", "Porta ripada", 5, "Madeira nogueira", "de madeira com ripas em pé"),
K(),
L("ra-porta-aluminio-vidro", "Porta de alumínio com vidro", "Porta de abrir de alumínio com vidro e travessa larga embaixo.", true),
L("ra-porta-aluminio-veneziana", "Porta de alumínio veneziana", "Porta de abrir de alumínio com palhetas de ventilação."),
L("ra-porta-aluminio-lambril", "Porta de alumínio lambril", "Porta de abrir de alumínio fechada, com réguas deitadas."),
ca("ra-porta-correr", "ra-porta-correr-branca", "Porta de correr 2 folhas branca", "Alumínio branco", aa, da + "branco" + fa),
ca("ra-porta-correr", "ra-porta-correr-preta", "Porta de correr 2 folhas preta", "Alumínio preto", aa, da + "preto" + fa),
M(3), M(4), O(), P(1), P(2), Q(1), Q(2),
ca("ra-janela-correr", "ra-janela-correr-branca", "Janela de correr 2 folhas branca", "Alumínio branco", ba, ea + "branco" + fa),
ca("ra-janela-correr", "ra-janela-correr-preta", "Janela de correr 2 folhas preta", "Alumínio preto", ba, ea + "preto" + fa),
S(), T(), U(), V(), Y(2), Y(4), W(), X()
].filter(Boolean);
}
var _ = { lista: Z };
a.FamiliasEsq = _;
if (typeof module !== "undefined" && module.exports) module.exports = _;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
