/*RA:b74d90ce65dda926c4b1e4290480c9e0:0ee36934b3ca1928878eed601cc5bb3c*/
(function (a) {
"use strict";
function b(H, I) { if (a[H]) return a[H]; if (typeof require === "function") { try { return require(I); } catch (J) { return null; } } return null; }
var c = b("FamiliasRA", "./familiasra.js"), d = b("FamiliasMob", "./familiasmob.js"), e = b("EleFamilias3", "./elefamilias3.js"), f = b("EleTabelas", "./eletabelas.js");
var g = e.util.P, h = e.util.F, i = e.util.comuns;
function j(H, I, J, K, L) { var M = h(H, I, J, K, L); M.escopo = "instancia"; return M; }
function k(H, I, J, K, L, M, N, O) { var P = e.util.con(H, I, K, L, M, N, true, O); P.dn = J; return P; }
function l(H) { return String(H).replace(".", ","); }
var m = "CEMIG ND-5.1 (MAR/2026)";
var n = { PA1: [5, 1, 0.076, 0.076, 20], PA2: [5, 1, 0.102, 0.102, 27], PA4: [7, 1, 0.102, 0.102, 38], PA5: [7, 1, 0.102, 0.102, 85], PC1: [5, 1, 0.19, 0.12, 350], PC2: [7, 1, 0.19, 0.12, 430], PT1: [3, 0.5, 0.076, 0.076, 12] };
var o = { A1: { mono: true, aco: ["PA1", "PA4"] }, B1: { aco: ["PA1", "PA4"] }, C1: { aco: ["PA1", "PA4"] }, C2: { aco: ["PA1", "PA4"] }, C3: { aco: ["PA2", "PA5"] } };
var p = { 1: ["Monofásico", "MONOFÁSICA", "2 fios (fase e neutro)"], 2: ["Bifásico", "BIFÁSICA", "3 fios (duas fases e neutro)"], 3: ["Trifásico", "TRIFÁSICA", "4 fios (três fases e neutro)"] };
var q = { 32: 32.9, 40: 41.9 };
var r = { aco: { mono: ["CM-1, aço", 0.25, 0.16, 0.3], poli: ["CM-2, aço", 0.345, 0.21, 0.46] }, pc: { mono: ["CM-20, policarbonato", 0.26, 0.181, 0.42], poli: ["CM-21, policarbonato", 0.26, 0.184, 0.52] } };
var s = { "1x16": ["101490", "101494", "101518"], "2x16": ["101498", "101502", "101526"], "3x16": ["101506", "101510", "101534"], "3x25": ["101507", "101511", "101535"], "3x35": ["101508", "101512", "101536"] };
function t(H, I, J) { return "ENTRADA DE ENERGIA ELÉTRICA, " + (H === 2 ? "SUBTERRÂNEA" : "AÉREA") + ", " + p[I][1] + ", COM CAIXA DE " + (H === 0 ? "SOBREPOR" : "EMBUTIR") + ", CABO DE " + J + " MM2 E DISJUNTOR DIN 50A (" + (H === 2 ? "NÃO INCLUSA MURETA DE ALVENARIA" : "NÃO INCLUSO O POSTE DE CONCRETO") + "). AF_12/2025"; }
var u = { caixa: { 1: ["101938"], 2: ["1062", 255.87], 3: ["1062", 255.87] }, disj: { 1: ["34688", 18.89], 2: ["34628", 84.27] }, nu10: ["862", 13.64] };
var v = {}; [f.CEMIG.tabela1, f.CEMIG.tabela2].forEach(function (H) { H.dados.forEach(function (I) { v[I[0]] = { l: I, tb: H }; }); });
var w = {
aco: { nome: "Poste de aço", texto: "Caixa presa no poste de aço galvanizado", cod: 0, poste: 0, caixa: "pc", via: 0 },
conc: { nome: "Poste de concreto", texto: "Caixa presa no poste de concreto", cod: 0, poste: 1, caixa: "pc", via: 0 },
mureta: { nome: "Mureta com poste", texto: "Caixa embutida na mureta, com poste no ramal aéreo", cod: 1, poste: 1, caixa: "aco", via: 1 },
parede: { nome: "Parede da divisa", texto: "Caixa embutida na parede da divisa, com a roldana chumbada", cod: 2, poste: 2, caixa: "aco", via: -1 },
pontalete: { nome: "Pontalete", texto: "Caixa embutida na parede, com pontalete de aço chumbado no alto", cod: 3, poste: 0, caixa: "aco", via: -1 },
subt: { nome: "Mureta, ramal subterrâneo", texto: "Caixa embutida na mureta, com o ramal pelo chão e caixa no passeio", cod: 1, poste: 2, caixa: "aco", via: 2 }
};
function x(H, I) {
var J = w[H], K = o[I], L = v[I], M = L.l, N = M[4], O = M[7], P = M[6], Q = r[J.caixa][K.mono ? "mono" : "poli"], R = n.PT1, S = J.cod > 1, T = M[10];
var U = J.cod === 3 ? "PT1" : J.poste === 1 ? "PC1" : K.aco[0], V = J.cod === 3 ? "PT1" : J.poste === 1 ? "PC2" : K.aco[1], W = n[U], X = n[V]; void R;
var Y = {
Montagem: J.texto, Cod_montagem: J.cod, Poste_cod: J.poste, Policarbonato: J.caixa === "pc", Caixa_medicao: Q[0], Caixa_largura: Q[1], Caixa_profundidade: Q[2], Caixa_altura: Q[3],
Poste_tipo: J.poste === 2 ? "sem poste" : U, Poste_tipo_oposto: J.poste === 2 ? "sem poste" : V, Poste_L: W[0], Poste_L_oposto: X[0], Poste_engaste: W[1], Poste_base: W[2], Poste_topo: W[3], Poste_base_oposto: X[2], Poste_massa: J.poste === 2 ? 0 : W[4], Poste_massa_oposto: J.poste === 2 ? 0 : X[4],
Faixa: I, Ligacao: p[N][0] + ", " + p[N][2], Fases: N, Capacidade: (L.tb === f.CEMIG.tabela1 ? "carga instalada até " + l(M[2]) + " kW" : "demanda provável até " + l(M[2]) + " kVA"), Disjuntor_A: M[5], Condutor_mm2: P, Aterramento_mm2: M[9], Protecao_mm2: M[11], Hastes: T,
Eletroduto_DN: O, Eletroduto_ext_mm: q[O], Condutor_mm: f.DIAMETRO_CABO.mm[P], Altura_roldana: J.cod === 3 ? 5.2 : 3.9, Com_caixa_passagem: !S, Mureta_largura: J.poste === 2 ? 0.8 : 1.1,
Fonte: m + ", " + L.tb.item + ", faixa " + I + "; caixa " + Q[0].split(",")[0]
};
var Z = { id: H + "-" + I.toLowerCase(), nome: J.nome + " · " + p[N][0].toLowerCase() + " " + M[5] + " A · " + P + " mm² (" + I + ")", valores: Y, codigos: {} }, _ = [];
if (J.via >= 0) {
Z.codigo = s[N + "x" + P][J.via]; Z.fonte = "SINAPI 06/2026 " + Z.codigo + " — " + t(J.via, N, P); Z.codigos.caixa_saida = "97882"; Z.codigos.duto_50 = "97667"; Z.codigos.duto_63 = "97668"; Z.codigos.duto_90 = "97669"; Z.codigos.duto_100 = "97670";
if (T > 1) { Z.codigos.haste_extra = "96986"; Z.codigos.grampo_extra = "104749"; }
_.push("a composição traz disjuntor de 50 A e a norma pede " + M[5] + " A: conferir a diferença");
if (J.via < 2) _.push("fornecimento do poste (a composição só assenta)");
if (J.cod === 1) _.push("a mureta");
if (J.via === 2) _.push("a caixa do passeio com a tampa de ferro");
} else {
Z.codigos = { eletroduto: "91872", curva90: J.cod === 2 ? "91917" : "", luva: "91885", cabo: "91935", armacao: "101538", haste_toda: "96986", grampo_todo: "104749", caixa_terra: "98111" };
if (N === 3) Z.codigos.disjuntor = "106020"; if (N === 1) Z.codigos.caixa_medicao = "101938";
var $ = 0, aa = []; function mais(ba, ca, da, ea) { $ += Math.round(da * ea * 100) / 100; aa.push(ba + " " + ca); }
if (N > 1) mais("caixa de medição", u.caixa[N][0], u.caixa[N][1], 1); if (N < 3) mais("disjuntor de 63 A", u.disj[N][0], u.disj[N][1], 1); mais("2,5 m de cabo nu de 10 mm²", u.nu10[0], u.nu10[1], 2.5);
Y.Preco_unitario = Math.round($ * 100) / 100; Y.Fonte_preco = "SINAPI MG 06/2026, insumos: " + aa.join(" + "); Y.Data_preco = "06/2026"; Y.Peca_catalogo = "ELE-PADRAO-" + Z.id.toUpperCase(); Y.Preco_provisorio = true; Y.Motivo_preco = "só o material: " + aa.join(", ") + "; os outros serviços estão medidos à parte";
_.push(J.cod === 3 ? "o pontalete, o cabeçote e a cinta" : "a curva de 45° com bucha e o chumbador olhal");
}
Y.Preco_pendente = "Fora do preço: " + _.join("; ") + ".";
return Z;
}
var y = [["aco", ["A1", "B1", "C1", "C2", "C3"]], ["conc", ["A1", "B1", "C1", "C2", "C3"]], ["mureta", ["A1", "B1", "C1", "C2", "C3"]], ["subt", ["A1", "B1", "C1", "C2", "C3"]], ["parede", ["A1", "B1", "C1"]], ["pontalete", ["A1", "B1", "C1"]]], z = [];
y.forEach(function (H) { H[1].forEach(function (I) { z.push(x(H[0], I)); }); });
var A = "Contas do desenho", B = "Saida_X", C = "Saida_eixo";
var D = e.util.familia({
id: "ele-padrao-entrada", nome: "Padrão de entrada de energia", ifc: "IFCELECTRICDISTRIBUTIONBOARD",
descricao: "Entrada de energia completa, da rede até a saída para o quadro: poste (ou parede, mureta, pontalete), roldana, cabeçote, eletroduto, caixa de medição com o medidor e o disjuntor, caixa de passagem da saída, haste e caixa do aterramento. Monofásica, bifásica e trifásica, com ramal aéreo ou subterrâneo, nas medidas da norma da concessionária de Minas Gerais (ND-5.1). A saída tem ponto de ligação: puxe dela o eletroduto do alimentador até o quadro, que o comprimento passa a ser o do modelo. O medidor é da concessionária e só está desenhado.",
parametros: [
g("Montagem", "texto", "", "Construção", "Onde a caixa de medição e o ramal ficam"), g("Cod_montagem", "inteiro", 0, "Construção", "Código para o desenho: 0 no poste · 1 em mureta · 2 na parede da divisa · 3 com pontalete"),
g("Poste_cod", "inteiro", 0, "Construção", "Código para o desenho: 0 aço · 1 concreto · 2 sem poste"),
g("Lado_oposto_da_rede", "simnao", false, "Construção", "Rede do outro lado da rua (ou área rural): a roldana sobe para 5,90 m e o poste passa a 7 m", "instancia"),
g("Curva_180", "simnao", false, "Construção", "Ponta do eletroduto com curva de 180° no lugar do cabeçote", "instancia"),
g("Base_concretada", "simnao", true, "Construção", "A norma exige no bifásico e no trifásico", "instancia"),
g("Com_aterramento", "simnao", true, "Construção", "Desenha a haste e a caixa de inspeção junto do padrão", "instancia"),
g("Hastes_no_modelo", "simnao", false, "Construção", "Ligue se as outras hastes já estão no modelo como peças: elas deixam de ser contadas aqui", "instancia"),
g("Com_caixa_passagem", "simnao", true, "Construção", "Caixa de passagem na saída para o quadro (concreto, 40 × 40 × 40 cm). Na parede e no pontalete a saída vai por dentro da parede", "instancia"),
g("Com_tampas", "simnao", true, "Construção", "Desligado mostra as caixas do chão abertas, com os condutores e a haste (só o desenho: o preço não muda)", "instancia"),
g("Faixa", "texto", "", "Elétrica", "Faixa de fornecimento da norma"), g("Ligacao", "texto", "", "Elétrica"), g("Fases", "inteiro", 1, "Elétrica"), g("Capacidade", "texto", "", "Elétrica", "Até onde a faixa atende"),
g("Disjuntor_A", "numero", 63, "Elétrica", "Disjuntor da entrada (A), curva C ou D"), g("Condutor_mm2", "numero", 16, "Elétrica", "Cobre, fases e neutro (mm²)"), g("Protecao_mm2", "numero", 16, "Elétrica", "Condutor de proteção (mm²)"), g("Aterramento_mm2", "numero", 10, "Elétrica", "Cobre nu até a haste (mm²)"), g("Hastes", "inteiro", 1, "Elétrica", "Quantidade de hastes que a faixa pede"),
g("Condutor_mm", "numero", 7, "Elétrica", "Diâmetro externo do condutor (mm), isolação 750 V"), g("Eletroduto_DN", "numero", 32, "Elétrica", "Eletroduto de PVC da entrada e da saída (mm)"), g("Eletroduto_ext_mm", "numero", 32.9, "Elétrica", "Diâmetro externo do eletroduto (mm)"),
g("Poste_tipo", "texto", "", "Dimensões", "Tipo da norma, rede do mesmo lado"), g("Poste_tipo_oposto", "texto", "", "Dimensões", "Tipo da norma, rede do lado oposto"), g("Poste_L", "comprimento", 5, "Dimensões", "Comprimento, rede do mesmo lado"), g("Poste_L_oposto", "comprimento", 7, "Dimensões", "Comprimento, rede do lado oposto"),
g("Poste_engaste", "comprimento", 1, "Dimensões", "Parte enterrada (ou chumbada)"), g("Poste_base", "comprimento", 0.076, "Dimensões", "Diâmetro, ou lado na base"), g("Poste_base_oposto", "comprimento", 0.102, "Dimensões"), g("Poste_topo", "comprimento", 0.076, "Dimensões", "Lado no topo do poste de concreto"),
g("Altura_roldana", "comprimento", 3.9, "Dimensões", "Na parede e no pontalete: do piso à roldana (3,90 m no mínimo; 5,90 m com a rede do lado oposto). Com poste, a altura sai do comprimento dele", "instancia"),
g("Altura_caixa", "comprimento", 1.5, "Dimensões", "Do piso ao topo da caixa de medição (1,50 m, com 10 cm de tolerância)", "instancia"),
g("Policarbonato", "simnao", true, "Dimensões", "Caixa de policarbonato, com a tampa transparente; desligado, caixa de aço com visor"), g("Caixa_medicao", "texto", "", "Dimensões"), g("Caixa_largura", "comprimento", 0.26, "Dimensões"), g("Caixa_profundidade", "comprimento", 0.181, "Dimensões"), g("Caixa_altura", "comprimento", 0.42, "Dimensões"),
g("Saliencia", "comprimento", 0.03, "Dimensões", "Quanto a caixa embutida sai da parede (3 cm, com 5 mm de tolerância). Para a caixa de sobrepor, ponha a profundidade dela", "instancia"),
g("Mureta_largura", "comprimento", 1.1, "Dimensões", "", "instancia"), g("Mureta_altura", "comprimento", 2.1, "Dimensões", "A norma pede 2,10 m no mínimo", "instancia"), g("Mureta_espessura", "comprimento", 0.3, "Dimensões", "", "instancia"),
g("Recuo", "comprimento", 0.7, "Conexões", "Do eixo do padrão ao centro da caixa de passagem", "instancia"), g("Profundidade_saida", "comprimento", 0.75, "Conexões", "Do piso ao eixo do eletroduto que segue para o quadro. A NBR 5410 (6.2.11.6.3) pede 0,70 m até o topo dele; 1,00 m onde passa veículo. Com a caixa de passagem, o duto sai dela a 0,37 m e desce em curva até aqui (0,37 = sai reto)", "instancia"),
g("Saida_DN", "numero", 50, "Conexões", "DN do duto corrugado de PEAD que sai da caixa de passagem para o quadro (50, 63, 90 ou 100 mm)", "instancia"),
g("Boca_fundos", "simnao", true, "Conexões", "Saída da caixa de passagem para dentro do terreno", "instancia"), g("Boca_direita", "simnao", false, "Conexões", "", "instancia"), g("Boca_esquerda", "simnao", false, "Conexões", "", "instancia"),
g("Saida_sobe", "simnao", false, "Conexões", "Na parede e no pontalete: a saída para o quadro sobe em vez de descer", "instancia"), g("Saida_comprimento", "comprimento", 0.3, "Conexões", "Na parede e no pontalete: eletroduto da saída que já vem na peça", "instancia"),
j("Poste_comprimento", "comprimento", "se(Cod_montagem = 3; Poste_L; se(Lado_oposto_da_rede; Poste_L_oposto; Poste_L))", A), j("Secao_base", "comprimento", "se(Lado_oposto_da_rede; Poste_base_oposto; Poste_base)", A), j("Secao_topo", "comprimento", "se(Poste_cod = 1; Poste_topo; Secao_base)", A),
j("Roldana", "comprimento", "se(Cod_montagem > 1; se(Lado_oposto_da_rede; max(Altura_roldana; 5.9); Altura_roldana); Poste_comprimento - Poste_engaste - 0.1)", A, "Altura da roldana: o ponto de ancoragem do ramal"),
j("Tem_poste", "inteiro", "se(Cod_montagem > 1; 0; se(Poste_cod > 1; 0; 1))", A), j("Aereo", "inteiro", "se(Cod_montagem > 1; 1; Tem_poste)", A), j("Raio_eletroduto", "comprimento", "Eletroduto_ext_mm/2000", A),
j("Meia_piso", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*Poste_engaste/Poste_comprimento)/2", A), j("Meia_caixa", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*(Altura_caixa - Caixa_altura + Poste_engaste)/Poste_comprimento)/2", A), j("Meia_roldana", "comprimento", "(Secao_base + (Secao_topo - Secao_base)*(Poste_comprimento - 0.1)/Poste_comprimento)/2", A),
j("Furo_x", "comprimento", "se(Policarbonato; 0.08; Caixa_largura/2 - se(Caixa_largura > 0.3; 0.05; 0.04))", A), j("Furo_z", "comprimento", "se(Policarbonato; 0.08; se(Caixa_largura > 0.3; 0.055; 0.06))", A),
j("Frente_mureta", "comprimento", "se(Tem_poste; Meia_piso + 2*Raio_eletroduto + 0.024; Mureta_espessura/2)", A),
j("Caixa_x", "comprimento", "se(Cod_montagem = 1; se(Tem_poste; Meia_piso + 0.09 + Caixa_largura/2; 0); 0)", A),
j("Caixa_z", "comprimento", "se(Cod_montagem = 1; Frente_mureta - Caixa_profundidade + se(Policarbonato; 0.013; 0) + 0.004; se(Cod_montagem > 1; Saliencia - Caixa_profundidade; Meia_caixa + 0.008))", A),
j(B, "comprimento", "Caixa_x + Furo_x", A), j("Saida_Z", "comprimento", "Caixa_z + Furo_z", A), j("Entrada_X", "comprimento", "Caixa_x - Furo_x", A), j("Prumada_Z", "comprimento", "se(Saida_Z > Raio_eletroduto + 0.004; Raio_eletroduto + 0.0015; Saida_Z)", A),
j("Caixa_passagem", "inteiro", "se(Cod_montagem > 1; 0; se(Com_caixa_passagem; 1; 0))", A),
j("Saida_ext", "comprimento", "se(Caixa_passagem; se(Saida_DN = 50; 0.056; se(Saida_DN = 63; 0.0634; se(Saida_DN = 90; 0.0895; se(Saida_DN = 100; 0.1245; Saida_DN/1000)))); 2*Raio_eletroduto)", A, "Ø externo do duto da saída"),
j(C, "comprimento", "se(Profundidade_saida < 0.7; se(Caixa_passagem; max(0.37; Profundidade_saida); Profundidade_saida); max(Profundidade_saida; 0.702 + Saida_ext/2))", A, "Do piso ao eixo do eletroduto da saída"),
j("Descida_altura", "comprimento", "se(Caixa_passagem; Saida_eixo - 0.37; 0)", A), j("Descida_raio", "comprimento", "8*Saida_ext", A, "Curva mínima do duto de PEAD"), j("Descida_cos", "numero", "max(0.70710678; 1 - Descida_altura/(2*Descida_raio))", A), j("Descida_sen", "numero", "raiz(1 - Descida_cos*Descida_cos)", A),
j("Descida_reta", "comprimento", "max(0; Descida_altura - 2*Descida_raio*(1 - Descida_cos))", A), j("Descida_avanco", "comprimento", "2*Descida_raio*Descida_sen + Descida_reta", A, "Da face da caixa de passagem até o duto ficar na profundidade da vala"),
j("Descida_comprimento", "comprimento", "2*Descida_raio*(Descida_sen + Descida_sen*Descida_sen*Descida_sen/6 + 0.075*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen + 0.0446*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen*Descida_sen) + 1.41421356*Descida_reta", "Quantidades", "Duto da curva, por saída da caixa de passagem"),
j("Descida_total", "comprimento", "Descida_comprimento*(se(Boca_fundos; 1; 0) + se(Boca_direita; 1; 0) + se(Boca_esquerda; 1; 0))", "Quantidades", "Duto das curvas de todas as saídas"),
j("Saida_interna", "comprimento", "se(Cod_montagem > 1; Saida_comprimento; Altura_caixa - Caixa_altura + se(Caixa_passagem; 0.37; Saida_eixo) + Saida_Z + Recuo + se(Caixa_passagem; 0.23 + Descida_comprimento; 0))", "Quantidades", "Da caixa de medição ao ponto de ligação da saída, por dentro do padrão: entra no comprimento do alimentador"),
j("Hastes_extras", "inteiro", "se(Hastes_no_modelo; 0; Hastes - 1)", "Quantidades", "A primeira haste está na composição da entrada"),
j("Prumada", "comprimento", "Roldana - 0.25 - Altura_caixa", "Quantidades", "Eletroduto da caixa de medição até a ponta"),
j("Cabo_por_fio", "comprimento", "Prumada + 0.6 + se(Fases > 1; 1.2; 0.8)", "Quantidades", "Prumada + 0,60 m fora do cabeçote + 0,80 ou 1,20 m dentro da caixa (item 7.2.2.2.4 da norma)"),
j("Poste_massa_kg", "numero", "se(Lado_oposto_da_rede; Poste_massa_oposto; Poste_massa)", "Propriedades físicas", "Massa do poste ou do pontalete na norma (aproximada)"), g("Poste_massa", "numero", 0, "Propriedades físicas"), g("Poste_massa_oposto", "numero", 0, "Propriedades físicas"),
g("Material_poste", "texto", "Aço carbono zincado por imersão a quente; concreto armado no poste de concreto", "Propriedades físicas"), g("Norma", "texto", m + "; ABNT NBR 5410 (instalações elétricas de baixa tensão)", "Propriedades físicas"),
g("Preco_pendente", "texto", "", "Catálogo e preço", "O que o preço deste tipo não traz")
].concat(i(g("Peso_kg", "numero", 0, "Propriedades físicas", "0 = o conjunto não tem peso publicado; a massa do poste está em Poste_massa_kg"),
"Posição do visor e da janela na caixa de aço, medidor, folga da mureta e tampa de ferro do passeio: proporção do desenho da norma, sem cota escrita. Acabamento da caixa de aço: a norma lida não diz a cor").filter(function (H) { return H.nome !== "Altura_montagem"; })),
tipos: z,
solidos: [{ id: "padrao", nome: "Padrão de entrada", forma: "gerada", gerador: "ele_padrao_entrada", x: "0", y: "0", z: "0", material: "aço galvanizado",
p: { mt: "Cod_montagem", pt: "Poste_cod", pl: "Poste_comprimento", pe: "Poste_engaste", pa: "Secao_base", pb: "Secao_topo", bc: "se(Base_concretada; 1; 0)", hr: "Roldana", xm: "se(Policarbonato; 1; 0)", xl: "Caixa_largura", xp: "Caixa_profundidade", xh: "Caixa_altura", yt: "Altura_caixa", sl: "Saliencia",
ml: "Mureta_largura", mh: "Mureta_altura", me: "Mureta_espessura", nf: "Fases", rf: "Condutor_mm/2000", dn: "Eletroduto_ext_mm", tc: "se(Curva_180; 1; 0)", rc: "Recuo", cp: "Caixa_passagem", ccx: "0.4", cch: "0.4", cpa: "0.03", cte: "0.07", cbr: "0.1", cfb: "0.12", cyb: "0.1", cdn: "Saida_DN",
f0: "se(Boca_direita; 1; 0)", f1: "se(Boca_esquerda; 1; 0)", f3: "se(Boca_fundos; 1; 0)", ab: "se(Com_tampas; 0; 1)", ps: "Saida_eixo", sd: "se(Saida_sobe; 1; 0)", sc: "Saida_comprimento", at: "se(Com_aterramento; 1; 0)", hd: "17.3", hl: "3", ad: "0.3", ah: "0.4" },
env: { x: "Caixa_x/2", y: "0", z: "0", dx: "Caixa_largura + Caixa_x", dy: "se(Aereo; Roldana + 0.1; Mureta_altura)", dz: "0.3" } }],
conectores: [
k("saida_fundos", "Saída para o quadro, fundos", "Saida_DN", B, "0 - " + C, "0 - Recuo - 0.23 - Descida_avanco", { x: 0, y: 0, z: -1 }, "se(Caixa_passagem e Boca_fundos; 1; 0)"),
k("saida_direita", "Saída para o quadro, direita", "Saida_DN", B + " + 0.23 + Descida_avanco", "0 - " + C, "0 - Recuo", { x: 1, y: 0, z: 0 }, "se(Caixa_passagem e Boca_direita; 1; 0)"),
k("saida_esquerda", "Saída para o quadro, esquerda", "Saida_DN", B + " - 0.23 - Descida_avanco", "0 - " + C, "0 - Recuo", { x: -1, y: 0, z: 0 }, "se(Caixa_passagem e Boca_esquerda; 1; 0)"),
k("saida_duto", "Saída para o quadro", "Eletroduto_DN", B, "0 - " + C, "0 - Recuo", { x: 0, y: 0, z: -1 }, "se(Cod_montagem < 2 e Caixa_passagem = 0; 1; 0)"),
k("saida_desce", "Saída para o quadro, pela parede", "Eletroduto_DN", B, "Altura_caixa - Caixa_altura - Saida_comprimento", "Saida_Z", { x: 0, y: -1, z: 0 }, "se(Cod_montagem > 1 e Saida_sobe = 0; 1; 0)"),
k("saida_sobe", "Saída para o quadro, pela parede", "Eletroduto_DN", B, "Altura_caixa + Saida_comprimento", "Saida_Z", { x: 0, y: 1, z: 0 }, "se(Cod_montagem > 1 e Saida_sobe; 1; 0)"),
k("rede", "Ramal da rede da concessionária", "Eletroduto_DN", "se(Cod_montagem = 2; Entrada_X - 0.3; se(Cod_montagem = 3; Entrada_X + min(Meia_piso*0.35; 0.028); se(Tem_poste; 0; Entrada_X)))",
"se(Aereo; Roldana; Raio_eletroduto - 0.255)", "se(Cod_montagem = 2; 0.113; se(Cod_montagem = 3; Prumada_Z - Raio_eletroduto + 0.1145; se(Tem_poste; Meia_roldana + 0.116; Frente_mureta + 0.69)))", { x: 0, y: 0, z: 1 }),
k("terra", "Malha de aterramento", "20", "se(Cod_montagem > 1; 0 - 0.33; se(Tem_poste; 0 - Meia_piso - 0.33; 0 - Mureta_largura/2 - 0.26)) - 0.153", "0 - 0.2", "se(Cod_montagem > 1; 0.24; se(Tem_poste; Saida_Z; Frente_mureta + 0.16))", { x: -1, y: 0, z: 0 }, "se(Com_aterramento; 1; 0)")
],
servicos: [
{ id: "duto_50", descricao: "Duto corrugado de PEAD DN 50, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 50; Descida_total; 0)" }, { id: "duto_63", descricao: "Duto corrugado de PEAD DN 63, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 63; Descida_total; 0)" },
{ id: "duto_90", descricao: "Duto corrugado de PEAD DN 90, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 90; Descida_total; 0)" }, { id: "duto_100", descricao: "Duto corrugado de PEAD DN 100, curva da caixa de passagem até a vala", unidade: "m", quantidade: "se(Saida_DN = 100; Descida_total; 0)" },
{ id: "caixa_saida", descricao: "Caixa de passagem da saída para o quadro", unidade: "un", quantidade: "Caixa_passagem" },
{ id: "haste_extra", descricao: "Hastes de aterramento além da que está na composição", unidade: "un", quantidade: "Hastes_extras" }, { id: "grampo_extra", descricao: "Grampos das hastes a mais", unidade: "un", quantidade: "Hastes_extras" },
{ id: "poste", descricao: "Fornecimento do poste ou do pontalete", unidade: "un", quantidade: "se(Cod_montagem = 2; 0; se(Poste_cod > 1; 0; 1))" },
{ id: "mureta", descricao: "Mureta de alvenaria (face da frente)", unidade: "m2", quantidade: "se(Cod_montagem = 1; Mureta_largura*Mureta_altura; 0)" },
{ id: "caixa_passeio", descricao: "Caixa de inspeção do passeio, com aro e tampa de ferro fundido", unidade: "un", quantidade: "se(Aereo; 0; 1)" },
{ id: "caixa_medicao", descricao: "Caixa de medição embutida", unidade: "un", quantidade: "1" }, { id: "disjuntor", descricao: "Disjuntor da entrada", unidade: "un", quantidade: "1" },
{ id: "eletroduto", descricao: "Eletroduto da entrada e da saída, na parede", unidade: "m", quantidade: "Prumada + Saida_comprimento" }, { id: "curva90", descricao: "Curva de 90° da ponta do eletroduto", unidade: "un", quantidade: "1" }, { id: "luva", descricao: "Luva do eletroduto (barra de 3 m)", unidade: "un", quantidade: "max(1; arred((Prumada + Saida_comprimento)/3; 0))" },
{ id: "cabo", descricao: "Condutores da entrada, da ponta do eletroduto ao disjuntor", unidade: "m", quantidade: "(Fases + 1)*Cabo_por_fio" }, { id: "armacao", descricao: "Armação secundária com o isolador roldana", unidade: "un", quantidade: "1" },
{ id: "haste_toda", descricao: "Hastes de aterramento", unidade: "un", quantidade: "se(Hastes_no_modelo; 1; Hastes)" }, { id: "grampo_todo", descricao: "Grampos das hastes", unidade: "un", quantidade: "se(Hastes_no_modelo; 1; Hastes)" }, { id: "caixa_terra", descricao: "Caixa de inspeção do aterramento", unidade: "un", quantidade: "1" }
]
});
D.categoria = "equipamento_eletrico";
var E = [D];
var F = { "porcelana do isolador": "#7a3f28", "pvc preto do eletroduto": "#2b2c2e", "pead preto do duto": "#31353d", "aço pintado da caixa": "#b9bcbc", "policarbonato cinza da caixa": "#8d9297", "policarbonato transparente": "#d5dfe6", "vidro do visor": "#a9bcc6", "plástico claro do medidor": "#dcdbd5", "alumínio natural da peça": "#c3c6c9", "aço galvanizado": "#a9adb1", "aço galvanizado estampado": "#b7bbbf" };
if (d && d.CORES) Object.keys(F).forEach(function (H) { if (!d.CORES[H]) d.CORES[H] = F[H]; });
if (c && c.registrar) c.registrar(E);
var G = { VERSAO: 1, familias: E, ids: E.map(function (H) { return H.id; }), ID: "ele-padrao-entrada", COMPOSICOES: s, descSinapi: t };
a.EleFamilias4 = G;
if (typeof module !== "undefined" && module.exports) module.exports = G;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
