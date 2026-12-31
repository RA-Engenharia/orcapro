/*RA:9083a0781d463dc7f4093fbbb11b7fee:7bf14eeaf3d78b5b647f07b5deddc87c*/
(function (a) {
"use strict";
function b(Q, R) { if (a[Q]) return a[Q]; if (typeof require === "function") { try { return require(R); } catch (S) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js"), e = b("EleFamilias3", "./elefamilias3.js"), f = b("EleFotoInfra", "./elefotoinfra.js");
var g = e.util.P, h = e.util.F, i = e.util.con, j = e.util.comuns, k = e.util.familia;
function l(Q) { return String(Q).replace(".", ","); }
function m(Q, R, S, T, U, V) { var W = g(Q, R, S, T, U, "instancia"); if (V) W.opcoes = V; return W; }
function n(Q, R) {
var S = j(g("Peso_kg", "numero", 0, "Propriedades físicas", "0 = o fabricante não informa o peso nos documentos lidos"), Q);
S.forEach(function (T) { if (T.nome === "Altura_montagem") T.descricao = R; if (T.nome === "Nivel_fonte") T.valor = "primaria-lida"; });
return S.concat([g("Preco_pendente", "texto", "", "Catálogo e preço", "Por que a peça sai sem preço"), g("Preco_nao_inclui", "texto", "", "Catálogo e preço", "O que aparece no desenho e não está no preço")]);
}
function o(Q) {
return [g("Fabricante", "texto", Q.fabricante, "Identificação"), g("Linha", "texto", Q.linha, "Identificação"), g("Codigo", "texto", Q.codigo, "Identificação", "Código do produto no fabricante"),
g("Material_corpo", "texto", Q.material, "Propriedades físicas"), g("Norma", "texto", Q.norma, "Propriedades físicas"), g("Uso", "texto", Q.uso, "Uso e manutenção"),
g("Instalacao", "texto", Q.instalacao, "Uso e manutenção", Q.fonteInst), g("Manutencao", "texto", Q.manutencao, "Uso e manutenção", Q.fonteInst),
g("Garantia", "texto", "não informado pelo fabricante", "Uso e manutenção", Q.fonteGar), g("Vida_util", "texto", "não informado pelo fabricante", "Uso e manutenção", Q.fonteGar)];
}
var p = "Tigre, Catálogo Técnico Predial Eletricidade 2021", q = "Tigre, ficha técnica Condulete Top (abr/2018)";
var r = [
["½″", 20, 20.8, "36005270", 41.4, 26, 17, 4.1],
["¾″", 25, 25.9, "36005297", 41.4, 31, 20, 4.1],
["1″", 32, 33, "36005262", 42, 39, 23, 0]
];
var s = [
["C", "passagem reta", 5, [1, 2], 0, ["104401", "104402", "104403"]],
["B", "uma saída no meio do lado", 5, [4], 0, ["95804", "95805", "95806"]],
["E", "uma saída na ponta", 5, [1], 0, ["104395", "104396", "104397"]],
["LB", "ponta e fundo", 5, [1, 3], 0, ["95810", "95811", "95812"]],
["LL", "ponta e lado de cima", 6, [2, 6], 180, ["95807", "95808", "95809"]],
["LR", "ponta e lado de baixo", 6, [1, 4], 0, ["104398", "104399", "104400"]],
["T", "duas pontas e um lado", 5, [1, 2, 4], 0, ["", "104404", "104405"]],
["TB", "duas pontas e fundo", 5, [1, 2, 3], 0, ["95813", "95814", "95815"]],
["X", "quatro saídas", 5, [1, 2, 4, 5], 0, ["95816", "95817", "95818"]]
];
var t = { 5: "36005319", 6: "36005300" }, u = ["12", "34", "1"], v = ["1/2", "3/4", "1"];
var w = "a composição traz o condulete SEM TAMPA: a tampa cega do desenho (cód. 36005556) e os parafusos dela não estão no preço";
var x = [];
s.forEach(function (Q) {
r.forEach(function (R, S) {
var T = { Tipo_condulete: Q[0], Entradas: Q[2], Codigo: t[Q[2]], Codigo_adaptador: R[3], Giro_tipo: Q[4], Entrada_DN: R[1], Bitola: R[0], Diam_eletroduto_mm: R[2], Adaptador_D_mm: R[4], Adaptador_D2_mm: R[5], Adaptador_L_mm: R[6], Descentrado_mm: R[7],
Fonte: q + ", p. 3, 4 e 6; códigos: " + p + ", p. 69 a 72" + (Q[0] === "TB" ? " (a tabela da p. 68 não desenha o TB; a caixa de 5 entradas tem os três furos que ele pede)" : ", p. 68 (qual caixa faz o tipo " + Q[0] + ")") };
[1, 2, 3, 4, 5, 6].forEach(function (V) { T["Usa_" + V] = Q[3].indexOf(V) >= 0; });
var U = { id: Q[0].toLowerCase() + u[S], nome: "Tipo " + Q[0] + " " + R[0] + " (DN " + R[1] + "), " + Q[1] + ", caixa de " + Q[2] + " entradas", valores: T };
if (Q[5][S]) { U.codigo = Q[5][S]; U.fonte = "SINAPI 06/2026 " + Q[5][S] + " — CONDULETE DE PVC, TIPO " + Q[0] + ", PARA ELETRODUTO DE PVC SOLDÁVEL DN " + R[1] + " MM (" + v[S] + "''), APARENTE - FORNECIMENTO E INSTALAÇÃO. AF_01/2026"; T.Preco_nao_inclui = w; }
else T.Preco_pendente = "a SINAPI 06/2026 não tem composição nem insumo de condulete de PVC tipo " + Q[0] + " de " + R[0] + ": cotar";
x.push(U);
});
});
var y = C(f.FURO_Z), z = C(f.DESL), A = "(0 - " + C(-f.FUNDO_X) + ")", B = "(Giro_tipo + Giro)";
function C(Q) { return String(Math.round(Q * 10) / 1e4 === 0 ? 0 : Q / 1000); }
function D(Q, R, S, T, U, V, W, X, Y, Z) {
var _ = i(Q, R, "(" + T + ")*cos(" + B + ") - (" + U + ")*sen(" + B + ")", "Altura_montagem + (" + T + ")*sen(" + B + ") + (" + U + ")*cos(" + B + ")", V, { x: W, y: X, z: Y }, S > 1, "se(Usa_" + S + "; " + (Z ? "se(Entradas > 5; 1; 0)" : "1") + "; 0)");
if (!Y) _.dirf = { x: "arred(" + W + "*cos(" + B + ") - " + X + "*sen(" + B + "); 6)", y: "arred(" + W + "*sen(" + B + ") + " + X + "*cos(" + B + "); 6)", z: "0" };
return _;
}
var E = y + " - Descentrado_mm/1000";
var F = k({
id: "ele-condulete", nome: "Condulete múltiplo de PVC (aparente)", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa de derivação aparente de PVC cinza com 5 ou 6 entradas de 1″: as usadas levam adaptador para ½″, ¾″ ou 1″, as outras ficam com a tampinha, e a tampa cega é aparafusada na frente.",
parametros: [
g("Tipo_condulete", "texto", "C", "Elétrica", "Desenho das saídas, como na tabela do fabricante"), g("Bitola", "texto", "¾″", "Elétrica"), g("Entrada_DN", "inteiro", 25, "Elétrica", "DN do eletroduto que encaixa no adaptador"),
g("Entradas", "inteiro", 5, "Construção", "Entradas da caixa: 5 (uma em cada lado e uma no fundo) ou 6 (duas num dos lados compridos)"),
g("Usa_1", "simnao", true, "Construção", "Adaptador na ponta direita"), g("Usa_2", "simnao", true, "Construção", "Adaptador na ponta esquerda"), g("Usa_3", "simnao", false, "Construção", "Adaptador no fundo"),
g("Usa_4", "simnao", false, "Construção", "Adaptador no lado de baixo"), g("Usa_5", "simnao", false, "Construção", "Adaptador no lado de cima"), g("Usa_6", "simnao", false, "Construção", "Adaptador no segundo furo do lado de baixo (caixa de 6 entradas)"),
m("Com_tampa", "simnao", true, "Construção", "Tampa cega aparafusada; desligado = caixa aberta"), m("Giro", "numero", 0, "Restrições", "Giro da caixa na parede, em graus: 0 = deitada, 90 = em pé", [0, 90, 180, 270]),
g("Giro_tipo", "numero", 0, "Construção", "Giro que põe as saídas na posição do desenho do fabricante"),
g("Comprimento", "comprimento", 0.0945, "Dimensões", "Comprimento da caixa, cota L da ficha de 2018"), g("Largura", "comprimento", 0.061, "Dimensões", "Largura da caixa, cota H"), g("Profundidade", "comprimento", 0.051, "Dimensões", "Profundidade da caixa sem a tampa, cota H1"),
g("Entre_parafusos_mm", "numero", 83.5, "Dimensões", "Distância entre os parafusos da tampa, cota E"), g("Furo_mm", "numero", 37, "Dimensões", "Diâmetro das entradas, cota D1"),
g("Tampa_esp_mm", "numero", 6, "Dimensões", "Altura da tampa cega, cota e"), g("Tampinha_D_mm", "numero", 37.9, "Dimensões", "Tampinha das entradas sem uso, cota D"), g("Tampinha_e_mm", "numero", 5.5, "Dimensões", "Tampinha, cota e"),
g("Diam_eletroduto_mm", "numero", 25.9, "Dimensões", "Diâmetro externo do eletroduto da linha"), g("Adaptador_D_mm", "numero", 41.4, "Dimensões", "Aba do adaptador, cota D"), g("Adaptador_D2_mm", "numero", 31, "Dimensões", "Bolsa do adaptador, cota D2"), g("Adaptador_L_mm", "numero", 20, "Dimensões", "Comprimento do adaptador, cota L"),
g("Descentrado_mm", "numero", 4.1, "Dimensões", "Quanto a bolsa do adaptador de redução fica fora do centro, para o lado da parede"),
h("Saliencia", "comprimento", "(Adaptador_L_mm - se(Descentrado_mm > 0; 2.6; 6.7))/1000", "Dimensões", "Quanto o adaptador sai da caixa: onde o eletroduto encaixa"),
h("Profundidade_total", "comprimento", "Profundidade - 0.0011 + se(Com_tampa; Tampa_esp_mm/1000; 0)", "Dimensões", "Da parede à frente da tampa"),
g("Codigo_adaptador", "texto", "36005297", "Identificação", "Código do adaptador da bitola"), g("Codigo_tampa", "texto", "36005556", "Identificação", "Tampa cega")
].concat(o({
fabricante: "Tigre", linha: "Condulete Top", codigo: "36005319", material: "PVC cinza",
norma: "ABNT NBR 5410 (instalações elétricas de baixa tensão) e NBR 15465 (eletrodutos plásticos)", uso: "Instalação aparente de baixa tensão; uso doméstico e análogo, até 20 A / 250 V",
instalacao: "Marcar a passagem e fixar as braçadeiras; montar os adaptadores nas entradas usadas; fixar a caixa na parede encaixando os eletrodutos até o batente; passar os fios e aparafusar a tampa. Guarde as tampinhas retiradas",
manutencao: "Limpar com pano macio, água e sabão ou detergente. Trecho danificado: retirar e emendar com luva, ou trocar a barra", fonteInst: p + ", p. 67, 68 e 75", fonteGar: "Procurado na ficha técnica de 2018, no catálogo de 2021 e na página do produto (31/12/2026)"
})).concat(n("Espessura da parede (2,6 mm), raio dos cantos (8 mm), altura do eixo das entradas (26 mm da parede), posição do furo do fundo e dos dois furos do lado (22,25 mm do meio), orelhas dos parafusos, garras e descentrado do adaptador de redução: medidos na foto do fabricante, na escala da cota L. A ficha de 2018 dá 94,5 mm de comprimento e o catálogo de 2021 repete 117 mm da caixa antiga; a foto atual confere com 94,5. O encaixe da tampa (assenta no ombro da caixa) é dedução da foto",
"Altura do centro da caixa, a partir do nível do piso")),
tipos: x,
solidos: [{ id: "peca", nome: "Condulete", forma: "gerada", gerador: "ele_condulete", x: "0", y: "Altura_montagem", z: "0", material: "pvc cinza condulete",
p: { L: "Comprimento*1000", A: "Largura*1000", H1: "Profundidade*1000", E: "Entre_parafusos_mm", D1: "Furo_mm", n: "Entradas", Dt: "Tampinha_D_mm", et: "Tampinha_e_mm", e: "Tampa_esp_mm", dn: "Diam_eletroduto_mm", Da: "Adaptador_D_mm", D2: "Adaptador_D2_mm", La: "Adaptador_L_mm", exc: "Descentrado_mm",
e1: "se(Usa_1; 1; 0)", e2: "se(Usa_2; 1; 0)", e3: "se(Usa_3; 1; 0)", e4: "se(Usa_4; 1; 0)", e5: "se(Usa_5; 1; 0)", e6: "se(Usa_6; 1; 0)", tampa: "se(Com_tampa; 1; 0)", giro: B },
env: { x: "0", y: "0", z: "Profundidade_total/2", dx: "abs(cos(" + B + "))*Comprimento + abs(sen(" + B + "))*Largura", dy: "abs(sen(" + B + "))*Comprimento + abs(cos(" + B + "))*Largura", dz: "Profundidade_total" } }],
conectores: [
D("el_1", "Eletroduto da ponta direita", 1, "Comprimento/2 + Saliencia", "0", E, 1, 0, 0),
D("el_2", "Eletroduto da ponta esquerda", 2, "0 - Comprimento/2 - Saliencia", "0", E, -1, 0, 0),
D("el_3", "Eletroduto do fundo", 3, A + " + Descentrado_mm/1000", "0", "0 - Saliencia", 0, 0, -1),
D("el_4", "Eletroduto do lado de baixo", 4, "se(Entradas > 5; 0 - " + z + "; 0)", "0 - Largura/2 - Saliencia", E, 0, -1, 0),
D("el_5", "Eletroduto do lado de cima", 5, "se(Entradas > 5; " + z + "; 0)", "Largura/2 + Saliencia", E, 0, 1, 0),
D("el_6", "Eletroduto do segundo furo de baixo", 6, z, "0 - Largura/2 - Saliencia", E, 0, -1, 0, true)
]
});
var G = "Tigre, ficha técnica Caixas de Passagem (ago/2015), p. 3";
var H = "Medidos na foto do fabricante, na escala das cotas A e B: profundidade do corpo sem a tampa, raio dos cantos, raio do arco da base, recuo do corpo para trás, posição dos parafusos, das pastilhas e das peças de dentro. A ficha não dá essas medidas";
var I = [
["cpt15", "33047177", 15, 173, 186, 88.5, 78.5, 1, 5.7, 601, 77.1, 90, 0, 44.6, 59, 4, "43097", 66.26, "150 × 150 × *100*", ""],
["cpt20", "33044453", 20, 240, 240, 98, 85, 0, 6.3, 0, 105.4, 58.1, 181.7, 65, 65, 0, "43098", 111.85, "200 × 200 × *100*", ""],
["cpt30", "33047185", 30, 350, 379, 88.5, 78, 1, 6.7, 1009, 163, 92.3, 272, 123, 150, 8.5, "43102", 200.78, "300 × 300 × *100*", " A ficha de 2015 dá A 379, B 350 e C 85,5; a página do produto dá A 350, B 379 e C 88,5, que é o que a foto mostra (a caixa é mais alta que larga)."],
["cpt40", "33044470", 40, 447, 447, 98, 85, 0, 7.4, 0, 206.5, 83.4, 362.6, 132, 157, 0, "43103", 295.65, "400 × 400 × *120*", ""]
];
var J = I.map(function (Q) {
var R = { Modelo: Q[2], Codigo: Q[1], Largura: Q[3] / 1000, Altura: Q[4] / 1000, Profundidade: Q[5] / 1000, Prof_corpo_mm: Q[6], Forma: Q[7], Raio_canto_mm: Q[8], Raio_base_mm: Q[9], Paraf_x_mm: Q[10], Paraf_y1_mm: Q[11], Paraf_y2_mm: Q[12], Past_x_mm: Q[13], Past_y_mm: Q[14], Past_sobe_mm: Q[15],
Fonte: G + " e página do produto (31/12/2026)", Cotas_a_conferir: H + "." + Q[19] };
e.util.soMaterial(R, Q[16], Q[17], "Caixa de passagem elétrica de parede CPT " + Q[2] + ", de sobrepor");
R.Preco_nao_inclui = "a instalação; e o insumo é de " + Q[18] + " mm, medida nominal (a CPT " + Q[2] + " tem " + l(Q[3]) + " × " + l(Q[4]) + " × " + l(Q[5]) + " mm por fora)";
return { id: Q[0], nome: "CPT " + Q[2] + ", " + l(Q[3]) + " × " + l(Q[4]) + " × " + l(Q[5]) + " mm", valores: R };
});
var K = "se(Forma > 0; 0.0009; 0.0019)";
function L(Q, R, S, T, U, V, W, X, Y) { var Z = i(Q, R, T, "Altura_montagem + (" + U + ")", V, { x: W, y: X, z: Y }, S > 1, "se(Entrada_" + ["direita", "esquerda", "cima", "baixo", "fundo"][S - 1] + "; 1; 0)"); return Z; }
var M = k({
id: "ele-caixa-sobrepor", nome: "Caixa de passagem de sobrepor, PVC branco", ifc: "IFCJUNCTIONBOX",
descricao: "Caixa de passagem elétrica de parede, aparente, de PVC branco com tampa aparafusada, para eletroduto DN 25 ou 32: pastilhas no fundo e, nos lados, furo aberto com serra-copo.",
parametros: [
g("Modelo", "inteiro", 20, "Identificação", "CPT 15, 20, 30 ou 40"),
m("Entrada_DN", "inteiro", 32, "Elétrica", "DN do eletroduto que entra na caixa (o fabricante marca DN 25 e DN 32)", [25, 32]),
m("Entrada_direita", "simnao", false, "Construção", "Furo no meio do lado direito"), m("Entrada_esquerda", "simnao", false, "Construção", "Furo no meio do lado esquerdo"), m("Entrada_cima", "simnao", true, "Construção", "Furo no meio do lado de cima"),
m("Entrada_baixo", "simnao", true, "Construção", "Furo no meio do lado de baixo"), m("Entrada_fundo", "simnao", false, "Construção", "Pastilha de cima, à esquerda, retirada do fundo"), m("Com_tampa", "simnao", true, "Construção", "Tampa aparafusada; desligado = caixa aberta"),
g("Largura", "comprimento", 0.24, "Dimensões", "Largura por fora"), g("Altura", "comprimento", 0.24, "Dimensões", "Altura por fora"), g("Profundidade", "comprimento", 0.098, "Dimensões", "Da parede à frente da tampa, cota C"),
g("Prof_corpo_mm", "numero", 85, "Dimensões", "Profundidade do corpo, sem a tampa"), g("Forma", "inteiro", 0, "Construção", "0 = quadrada; 1 = base em arco e costas curvas"), g("Raio_canto_mm", "numero", 6.3, "Dimensões"), g("Raio_base_mm", "numero", 0, "Dimensões", "Raio do arco da base; 0 = reta"),
g("Paraf_x_mm", "numero", 105.4, "Dimensões", "Parafuso da tampa: distância ao meio"), g("Paraf_y1_mm", "numero", 58.1, "Dimensões", "Parafuso da tampa: distância ao topo"), g("Paraf_y2_mm", "numero", 181.7, "Dimensões", "Segundo parafuso de cada lado: distância ao topo; 0 = não tem"),
g("Past_x_mm", "numero", 65, "Dimensões", "Pastilhas do fundo: distância ao meio"), g("Past_y_mm", "numero", 65, "Dimensões", "Pastilhas do fundo: distância ao meio, na altura"), g("Past_sobe_mm", "numero", 0, "Dimensões", "Quanto o conjunto das pastilhas fica acima do meio"),
g("Eixo_furo_mm", "numero", 40, "Dimensões", "Da parede ao eixo do furo de lado: o fabricante marca o lugar no corpo e não dá a cota; aqui fica no meio do corpo"),
h("Diam_eletroduto_mm", "numero", "se(Entrada_DN > 26; 33; 25.9)", "Dimensões", "Diâmetro externo do eletroduto roscável")
].concat(o({
fabricante: "Tigre", linha: "Caixas de passagem elétrica de parede (CPT), de sobrepor", codigo: "33044453", material: "PVC antichama, branco opaco",
norma: "ABNT NBR 5410 (instalações elétricas de baixa tensão) e NBR IEC 60670 (caixas para instalações elétricas fixas)", uso: "Passagem, derivação e acesso a redes elétricas de baixa tensão, telefonia, lógica e televisão, aparente. Grau de proteção IP 40",
instalacao: "Marcar a altura e os pontos de fixação pelo fundo da caixa, no nível; abrir a passagem dos eletrodutos (pastilhas no fundo, serra-copo nas marcas dos lados); fixar com os parafusos 4,2 × 32 mm e buchas S-6 que acompanham; passar os fios e aparafusar a tampa (4,2 × 19 mm)",
manutencao: "O fabricante diz que dispensa manutenção; limpar de tempos em tempos com pano macio, água e sabão neutro, sem produto químico corrosivo", fonteInst: "Tigre, ficha técnica Caixas de Passagem (ago/2015), p. 1 a 3", fonteGar: "Procurado na ficha técnica de 2015 e na página do produto (31/12/2026)"
})).concat(n(H, "Altura do centro da caixa, a partir do nível do piso")),
tipos: J,
solidos: [{ id: "peca", nome: "Caixa de passagem", forma: "gerada", gerador: "ele_caixa_sobrepor", x: "0", y: "Altura_montagem", z: "0", material: "pvc branco caixa",
p: { L: "Largura*1000", A: "Altura*1000", C: "Profundidade*1000", Cb: "Prof_corpo_mm", forma: "Forma", mod: "Modelo", r: "Raio_canto_mm", Ra: "Raio_base_mm", px: "Paraf_x_mm", py1: "Paraf_y1_mm", py2: "Paraf_y2_mm", dn: "Diam_eletroduto_mm", zb: "Eixo_furo_mm", kx: "Past_x_mm", ky: "Past_y_mm", k0: "Past_sobe_mm",
b1: "se(Entrada_direita; 1; 0)", b2: "se(Entrada_esquerda; 1; 0)", b3: "se(Entrada_cima; 1; 0)", b4: "se(Entrada_baixo; 1; 0)", b5: "se(Entrada_fundo; 1; 0)", tampa: "se(Com_tampa; 1; 0)" },
env: { x: "0", y: "0", z: "Profundidade/2", dx: "Largura", dy: "Altura", dz: "Profundidade" } }],
conectores: [
L("el_1", "Eletroduto da direita", 1, "Largura/2 - " + K, "0", "Eixo_furo_mm/1000", 1, 0, 0), L("el_2", "Eletroduto da esquerda", 2, "0 - Largura/2 + " + K, "0", "Eixo_furo_mm/1000", -1, 0, 0),
L("el_3", "Eletroduto de cima", 3, "0", "Altura/2 - " + K, "Eixo_furo_mm/1000", 0, 1, 0), L("el_4", "Eletroduto de baixo", 4, "0", "0 - Altura/2 + " + K, "Eixo_furo_mm/1000", 0, -1, 0),
L("el_5", "Eletroduto do fundo", 5, "0 - Past_x_mm/1000", "(Past_y_mm + Past_sobe_mm)/1000", "0", 0, 0, -1)
]
});
var N = [F, M];
var O = { "pvc cinza condulete": "#6e7782", "pvc branco caixa": "#e4e4e5" };
if (d && d.CORES) Object.keys(O).forEach(function (Q) { if (!d.CORES[Q]) d.CORES[Q] = O[Q]; });
if (c && c.registrar) c.registrar(N);
var P = { VERSAO: 1, familias: N, ids: N.map(function (Q) { return Q.id; }), MATERIAIS_NOVOS: O };
a.EleFamilias6 = P;
if (typeof module !== "undefined" && module.exports) module.exports = P;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
