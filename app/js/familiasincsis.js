/*RA:4313cdfabb9f5c4398c9807bed84dab9:70514507b26dd3b3c30b13390272009f*/
(function (a) {
"use strict";
function b(ca, da) { if (a[ca]) return a[ca]; if (typeof require === "function") { try { return require(da); } catch (ea) { return null; } } return null; }
var c = b("FamiliasMob", "./familiasmob.js"), d = b("IncSimbolos", "./incsimbolos.js"), e = b("Mob", "./mobgeo.js");
if (!c || !d || !e) return;
var f = c.P, g = "2026-12-29", h = Math.PI, i = [];
var j = "PENDENTE: conferir";
var k = { verde: "sinalização verde", vermelho: "sinalização vermelha", amarelo: "sinalização amarela", preto: "sinalização preta", branco: "sinalização branca", foto: "fotoluminescente" };
var l = "vermelho", m = "preto", n = "metal cromado", o = "branco", p = "aço inox", q = "latão", r = "aço galvanizado", s = "vidro", t = "concreto", u = "ferro fundido", v = "borracha preta";
var w = { "sinalização verde": "#003d00", "sinalização vermelha": "#ff0017", "sinalização amarela": "#ffff00", "sinalização preta": "#000000", "sinalização branca": "#ffffff", "fotoluminescente": "#f2f7dc" };
Object.keys(w).forEach(function (ca) { c.CORES[ca] = w[ca]; });
[["vermelho", "#b3201f"], ["preto", "#222428"], ["branco", "#f0f0ee"], ["ferro fundido", "#3a3d42"], ["latão", "#c9a24a"], ["aço galvanizado", "#aab0b4"], ["concreto", "#9c9b97"], ["vidro", "#c6dde6"], ["aço inox", "#c6cacf"], ["metal cromado", "#fafbfc"]].forEach(function (ca) { if (!c.CORES[ca[0]]) c.CORES[ca[0]] = ca[1]; });
function x(ca, da) { var ea = Number(ca); return ca != null && ca !== "" && isFinite(ea) ? ea : da; }
function y(ca, da, ea) { return Math.max(da, Math.min(ea, ca)); }
var z = [
f("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI, só quando o tipo não tem composição SINAPI com preço (provisório = o maior preço público lido)"),
f("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), f("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
f("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), f("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"),
f("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório")
];
function A(ca) {
return [f("Simbolo_IT03", "texto", ca || "", "Norma", "Símbolo da peça na planta do PSCIP (CBMMG IT 03, Anexo D)"), f("Medida_fonte", "texto", j, "Catálogo e preço", "De onde vieram as medidas (documento, página)"), f("Medida_pendente", "simnao", true, "Catálogo e preço", "Medida ainda não conferida em catálogo"),
f("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), f("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), f("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha do fabricante")].concat(z);
}
var B = "https://backend.intelbras.com/sites/default/files/", C = B + "2025-04/tabela_comparativa_incendio_portugues_2024_1_1.pdf", D = "https://www.kidde.com/fire-safety/pt/br/";
var E = {
dfl: ["Intelbras", "DFL 3100", "190 × 94 × 127 mm, 0,7 kg; alcance de 8 a 100 m", B + "2023-04/Datasheet%20DFL%203100.pdf"],
amb: ["Intelbras", "AMB 3201", "100 × 130 × 56 mm (tabela comparativa de incêndio)", C],
cic: ["Intelbras", "CIC 24L", "240 × 290 × 100 mm, 1,2 kg, 24 laços", B + "2019-05/Manual_do_usuario_CIC_24L_%2001-17.pdf"],
bosch: ["Bosch", "016589", "142 × 108 × 79 mm, 1,75 kg, ângulo de 90°", "https://cdn.commerce.boschsecurity.com/public/documents/016589_Flame_detecto_Data_sheet_ptBR_122932109067.pdf"],
bla12: ["Intelbras", "BLA 1200", "275 × 260 × 70 mm, 1,26 kg", "https://www.dicomp.com.br/downloads/materiais_apoio/datasheet/17237.pdf"],
bla22: ["Intelbras", "BLA 2200", "275 × 260 × 70 mm, 1,26 kg", "https://www.dicomp.com.br/downloads/materiais_apoio/datasheet/17237.pdf"],
lume: ["Intelbras", "Lume 1000", "227 × 252 × 110 mm, 1 kg", "https://www.aecweb.com.br/produto/lume-1000/39461"],
slim: ["Intelbras", "New Slim LED", "260 × 205 × 31 mm, 24 Vdc, 3 W", "https://www.aecweb.com.br/produto/39456"],
ipr: ["Intelbras", "IPR 1010, módulo interno", "89,3 × 173,5 × 59 mm, 263 g", "https://backend.intelbras.com/api/product/4801/datasheet"],
em10: ["Kidde Brasil", "KB-EM10", "Ø 177 × 705 mm, 15,5 kg", D + "media/Catalogo-Kidde-Final-December-2021_tcm530-65133.pdf"],
p20: ["Kidde Brasil", "KB-P20BCK95", "Ø 177 × 1.060 mm, 29,7 kg", "folha de dados Kidde 13, P20"],
p55: ["Kidde Brasil", "KB-P55ABC90", "Ø 360 × 1.350 mm, 167 kg", "folha de dados Kidde 03, P25 e P55"],
em50: ["Kidde Brasil", "KB-EM50", "Ø 360 × 1.155 mm, 98 kg", "folha de dados Kidde 17, espuma"],
co25: ["Kidde Brasil", "KB-CO2-25", "Ø 219 × 1.360 mm, 90 kg", "folha de dados Kidde 16, CO2"],
co10: ["Kidde Brasil", "KB-CO2-10", "Ø 165 × 975 mm", "folha de dados Kidde 16, CO2"],
c260: ["Amerex", "C260", "482 × 229 × 178 mm, 10,2 kg", "https://amerex-fire.com/upl/downloads/library/kp-marketing-brochure-2021-portuguese.pdf"],
b570: ["Amerex", "B570", "35 × 13 × 8 pol (889 × 330 × 203 mm), 24 kg", "catálogo Amerex de extintores"],
casty: ["Metalcasty", "Abrigo para extintor", "75 × 30 × 25 cm", "https://www.aecweb.com.br/produto/abrigo-para-extintor-de-incendio/50037"],
kcol: ["Kidde Brasil", "Coluna de hidrante, tipo industrial", "tubo 4 pol sch 40, 1 m, 2 saídas a 45°, flange classe 150", D + "media/coluna%20de%20hidrante_tcm530-65100.pdf"],
cp670: ["Hilti", "CP 670", "placa de lã de rocha de 50 mm, 160 kg/m³, com pintura ablativa", "https://www.hilti.com.br/content/dam/documents/w2/Manual-selagem-resistente-ao-fogo-PT.pdf"],
p45: ["Mangels", "P-45 (NBR 8460)", "Ø 373,3 × 1.292 mm, 108 L, tara de 38,2 kg", "https://mangels.com.br/en/cilindros-para-glp/"]
};
function F(ca, da) { return { ficha: E[ca], falta: da || "" }; }
function G(ca, da, ea, fa, ga, ha) {
var ia = fa && fa.ficha; if (ia) { ea.Fabricante = ia[0]; ea.Modelo = ia[1]; ea.Link_ficha = /^https/.test(ia[3]) ? ia[3] : ""; }
ea.Medida_fonte = ia ? (fa.falta ? j + " " + fa.falta + ". " : "") + ia[0] + " " + ia[1] + ": " + ia[2] : (fa || j); ea.Medida_pendente = !fa || !!(ia && fa.falta);
var ja = { id: ca, nome: da, valores: ea };
if (ha) { ja.codigo = ha[0]; ja.fonte = ha[1]; }
else if (ga) { ea.Preco_unitario = ga[0]; ea.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + ga[1]; ea.Data_preco = g; ea.Peca_catalogo = "INC-SIS-" + ca.toUpperCase(); ea.Preco_provisorio = true; ea.Motivo_preco = ga[2] || "sem composição SINAPI com preço para esta peça"; }
return ja;
}
function H(ca) {
var da = c.def({ id: ca.id, nome: ca.nome, categoria: ca.categoria || "equipamento", descricao: ca.descricao, semOrigem: true, parametros: ca.parametros.concat(A(ca.simbolo)), tipos: ca.tipos, gerar: ca.gerar, moveis: ca.moveis });
da.descricao = ca.descricao; da.disciplina = "incendio"; da.previa = undefined; delete da.previa;
da.quantitativo = { unidade: "un", quantidade: "1", codigo: "", fonte: "", descricao: ca.quant || ca.nome };
if (ca.avisos) da.avisos = ca.avisos;
i.push(ca.id); return da;
}
var I = function (ca, da, ea) { return f(ca, "comprimento", da, "Restrições", ea, "instancia"); };
var J = " Origem no piso, na face da parede; a frente aponta para dentro do ambiente.";
function K(ca, da, ea, fa, ga, ha, ia, ja) {
var ka = d.placa(da), la = ka.forma === "ret" ? fa : ea, ma = ka.forma === "ret" ? ka.prop : 1, na = ea / ma; ja = ja || {};
if (ka.forma === "ret") la = fa;
d.partes(da, ja).forEach(function (oa) {
var pa = [], qa = [], ra = ia + 0.0022 + oa.camada * 0.0006;
if (oa.camada === 0) {
oa.polys.forEach(function (sa) { var ta = sa.map(function (ua) { return [ga + (ua[0] - ma / 2) * na, ua[1] * la]; }); ca.prisma(k[oa.cor], 0, 0, 0, ta.map(function (ua) { return [ua[0], -ua[1]]; }), 0.002, ja.deitada ? { y: 0 } : { rotX: 90, y: 0 }); });
return;
}
oa.polys.forEach(function (sa) {
var ta = pa.length / 3; sa.forEach(function (ua) { var va = ga + (ua[0] - ma / 2) * na, wa = ua[1] * la; if (ja.deitada) pa.push(va, ra, -wa); else pa.push(va, wa, ra); });
e.orelha(sa).forEach(function (ua) { var va = sa[ua[0]], wa = sa[ua[1]], xa = sa[ua[2]], ya = (wa[0] - va[0]) * (xa[1] - va[1]) - (wa[1] - va[1]) * (xa[0] - va[0]); if (ya >= 0) qa.push(ta + ua[0], ta + ua[1], ta + ua[2]); else qa.push(ta + ua[0], ta + ua[2], ta + ua[1]); });
});
ca._add(k[oa.cor], pa, qa, { aberta: true, volume: 0 });
});
}
function L(ca, da, ea, fa, ga) { ca.empilhar(da, ea, fa, 0); try { ga(); } finally { ca.desempilhar(); } }
var M = { proibicao: "Proibição", alerta: "Alerta", orientacao: "Orientação e salvamento", equipamento: "Equipamento", mensagem: "Mensagem escrita", continuada: "Rota de fuga continuada", obstaculo: "Obstáculo" };
function N(ca) {
if (ca.cod === "M1") return [76.88, "ORSE-SE 05/2026 14022 (placa M1 45 × 45 cm)"];
if (ca.tipo === "proibicao" || ca.tipo === "alerta") return [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização); ORSE-SE 13580 R$ 14,50"];
if (ca.solo) return [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização; a pintura de piso não tem composição lida)", "pintura de piso E12 sem composição lida: cotar"];
return [44.89, "AGESUL-MS 06/2026 1401000173 (placa fotoluminescente); CPOS-SP 08/2026 004078 R$ 37,79"];
}
H({
id: "inc-placa-it15", nome: "Placa de sinalização de emergência (IT 15 CBMMG, todos os códigos)", simbolo: "",
descricao: "Placa de sinalização de emergência com o código da IT 15 do CBMMG: proibição P1 a P5, alerta A1 a A7, orientação S1 a S21, equipamento E1 a E16, mensagens M1 a M5, rota continuada C1 a C7 e obstáculo O1 e O2. O tamanho sai da distância de leitura pela Tabela 1 (de 4 a 30 m)." + J,
avisos: ["O pictograma é desenho nosso a partir da figura do Anexo B da IT 15; a placa comprada tem de ter o símbolo da instrução.", "M1 e M2: escreva o texto real da edificação no parâmetro Mensagem (linhas separadas por ponto e vírgula)."],
parametros: [
f("Codigo_simbolo", "texto", "S2", "Sinalização", "Código da IT 15, Anexo B"), f("Funcao", "texto", "", "Sinalização", "O que a placa diz"), f("Tipo_sinalizacao", "texto", "", "Sinalização", "Grupo da IT 15"),
f("Distancia_leitura", "numero", 10, "Sinalização", "Distância de leitura em metros: define o tamanho (IT 15, Anexo A, Tabela 1)", "instancia"),
f("Largura", "comprimento", 0, "Dimensões", "0 = calculada pela distância de leitura"), f("Altura", "comprimento", 0, "Dimensões", "0 = calculada pela distância de leitura"),
f("Area_minima", "numero", 0, "Norma", "Área mínima pela distância de leitura, em m² (A > L²/2000)"),
I("Altura_base", 1.8, "Do piso à base da placa. IT 15: proibição, alerta e equipamento a 1,80 m; saída logo acima da verga"),
f("Texto", "texto", "", "Sinalização", "Número do pavimento (S17) ou do extintor (E6)", "instancia"), f("Mensagem", "texto", "", "Sinalização", "Linhas da mensagem escrita (M1 e M2), separadas por ponto e vírgula", "instancia")
],
tipos: d.placas().map(function (ca) {
var da = d.placa(ca), ea = da.solo ? 0 : (da.tipo === "continuada" && ca === "C1" ? 0.35 : (ca === "M3" || ca === "M4" || ca === "S19" || ca === "S20" ? 1.2 : (da.tipo === "obstaculo" ? 0 : 1.8)));
return G(ca.toLowerCase(), ca + " " + da.significado, { Codigo_simbolo: ca, Funcao: da.significado, Tipo_sinalizacao: M[da.tipo], Altura_base: ea }, da.fonte + "; tamanho pela Tabela 1 do Anexo A", N(da));
}),
quant: "Placa de sinalização de emergência",
gerar: function (ca, da) {
var ea = String(da.Codigo_simbolo || "").toUpperCase(), fa = d.placa(ea); if (!fa) throw new Error("código \"" + da.Codigo_simbolo + "\" não existe na IT 15");
var ga = d.dimPlaca(ea, x(da.Distancia_leitura, 10)); if (ga.erro) throw new Error(ga.erro);
var ha = x(da.Largura, 0) || ga.larg / 1000, ia = x(da.Altura, 0) || ga.alt / 1000;
if (ha < ga.larg / 1000 - 1e-6 || ia < ga.alt / 1000 - 1e-6) { ca.avisos = ["placa " + ea + " menor que o mínimo da IT 15 para " + ga.distancia + " m (" + ga.larg + " × " + ga.alt + " mm)"]; }
da.Largura = ha; da.Altura = ia; da.Area_minima = Math.max(4, x(da.Distancia_leitura, 10)); da.Area_minima = da.Area_minima * da.Area_minima / 2000;
var ja = { texto: da.Texto || null, linhas: da.Mensagem ? String(da.Mensagem).toUpperCase().split(";").map(function (ka) { return ka.trim(); }).filter(Boolean) : null, deitada: !!fa.solo };
L(ca, 0, fa.solo ? 0 : x(da.Altura_base, 1.8), fa.solo ? ha / 2 + 0.05 : 0, function () { K(ca, ea, ha, ia, 0, 0, 0, ja); });
if (fa.solo) ca._soloE12 = true;
}
});
function O(ca, da, ea, fa, ga, ha, ia, ja, ka) {
var la = [], ma = []; d.tracosTexto(0, 0, ja, ea, ka).forEach(function (na) { d.pontos(na).forEach(function (oa) { var pa = la.length / 3, qa; oa.forEach(function (sa) { var ta = sa[0] / ia; la.push(fa + Math.sin(ta) * ia, ga + sa[1], ha + Math.cos(ta) * ia); }); for (qa = 1; qa + 1 < oa.length; qa++) { var ra = (oa[qa][0] - oa[0][0]) * (oa[qa + 1][1] - oa[0][1]) - (oa[qa][1] - oa[0][1]) * (oa[qa + 1][0] - oa[0][0]); if (ra >= 0) ma.push(pa, pa + qa, pa + qa + 1); else ma.push(pa, pa + qa + 1, pa + qa); } }); });
ca._add(da, la, ma, { aberta: true, volume: 0 });
}
function P(ca, da, ea, fa, ga, ha, ia, ja) {
var ka = ha / 2, la = [[ka * 0.62, 0], [ka * 0.92, ia * 0.012], [ka, ia * 0.05], [ka, ia * 0.72]], ma, na = Math.min(ia * 0.15, ka * 1.1);
for (ma = 1; ma <= 8; ma++) { var oa = ma / 8 * h / 2 * 0.86; la.push([ka * (0.12 + 0.88 * Math.cos(oa)), ia * 0.72 + na * Math.sin(oa)]); }
var pa = ia * 0.72 + na * Math.sin(h / 2 * 0.86), qa = ia - pa, ra = Math.min(0.02, ka * 0.3); ca.torno(da, ea, fa, ga, la, { seg: 36 });
ca.torno(o, ea, fa + ia * 0.26, ga, [[ka + 0.0006, 0], [ka + 0.0006, ia * 0.34]], { seg: 36, aberto: true });
if (ja) { var sa = ka + 0.0014; O(ca, "sinalização vermelha", "EXTINTOR", ea, fa + ia * 0.545, ga, sa, ia * 0.028, ka * 1.5); O(ca, m, ja[0], ea, fa + ia * 0.5, ga, sa, ia * 0.018, ka * 1.7); O(ca, m, ja[1], ea, fa + ia * 0.46, ga, sa, ia * 0.024, ka * 1.2);
var ta = String(ja[2] || "").split(""), ua = ka * 0.62; ta.forEach(function (wa, xa) { var ya = (xa - (ta.length - 1) / 2) * ua; d.tracosTexto(0, 0, ia * 0.05, wa, ua * 0.8).length && va(wa, ya); }); }
function va(wa, xa) { var ya = xa / sa; ca.grupo(ea + Math.sin(ya) * 0, 0, ga + Math.cos(ya) * 0, ya * 180 / h, function (za) { O(za, "sinalização vermelha", wa, 0, fa + ia * 0.33, 0, sa, ia * 0.06, ua); }); }
ca.cil(q, ea, fa + pa - 0.004, ga, ra, qa * 0.55, { seg: 18 }); ca.caixaR(q, ea, fa + pa + qa * 0.42, ga, ra * 1.7, qa * 0.2, ra * 2.4, 0.003);
ca.caixa(m, ea, fa + pa + qa * 0.82, ga + ka * 0.35, 0.024, 0.008, Math.min(0.13, ha * 0.75), { rotX: -9 }); ca.caixa(m, ea, fa + pa + qa * 0.56, ga + ka * 0.35, 0.022, 0.008, Math.min(0.12, ha * 0.7), { rotX: 4 }); ca.cil(n, ea, fa + pa + qa * 0.56, ga + 0.004, 0.0025, qa * 0.3, { seg: 8 });
ca.cilH(n, ea + ra + 0.012, fa + pa + qa * 0.45, ga, 0.015, 0.016, "x", { seg: 20 }); ca.cilH("sinalização verde", ea + ra + 0.0205, fa + pa + qa * 0.45, ga, 0.011, 0.001, "x", { seg: 18 });
return fa + pa + qa * 0.45;
}
function Q(ca, da, ea, fa, ga, ha, ia, ja) { var ka = [[da - 0.01, fa, ea], [da - 0.05, fa + 0.012, ea], [da - ja * 0.95 - 0.01, fa - 0.05, ea + ja * 0.12], [da - ja - ha - 0.006, fa - 0.16, ea + ja * 0.2], [da - ja - ha - 0.006, ga + 0.09, ea + ja * 0.2]]; e.tubo(ca, v, ka, ha, { seg: 12, suave: 8 }); ca.cil(m, da - ja - ha - 0.006, ga, ea + ja * 0.2, ia, 0.1, { r2: ha * 1.15, seg: 18 }); }
H({
id: "inc-extintor-esp", nome: "Extintor especial e sobre rodas (IT 16 CBMMG)", simbolo: "ext-espuma",
descricao: "Extintores que não estavam na biblioteca: espuma mecânica, pó classe D, classe K e os modelos sobre rodas. O de parede tem a alça na Altura_alca (IT 16 5.2.2.2: no máximo 1,60 m; base a pelo menos 0,20 m do piso)." + J,
parametros: [f("Agente", "texto", "Espuma mecânica", "Extintor", "Agente extintor"), f("Carga", "texto", "10 L", "Extintor", "Carga nominal"), f("Capacidade_extintora", "texto", j, "Extintor", "Capacidade extintora do rótulo"), f("Classe", "texto", "AB", "Extintor", "Classes de fogo"), f("Peso_total", "texto", "", "Extintor", "Peso do extintor carregado, da ficha"),
f("Sobre_rodas", "simnao", false, "Extintor", "Modelo sobre rodas (carreta)"), f("Diametro", "comprimento", 0.18, "Dimensões", "Diâmetro do cilindro"), f("Altura_total", "comprimento", 0.6, "Dimensões", "Altura total com a válvula"), f("Cor_corpo", "material", l, "Materiais", "Pintura do cilindro"),
I("Altura_alca", 1.5, "Do piso à alça de manuseio (IT 16 5.2.2.2: no máximo 1,60 m; 1,50 m é critério RA)"), f("Base", "comprimento", 0, "Norma", "Do piso à parte de baixo do extintor")],
tipos: [
G("espuma10", "Espuma mecânica 10 L", { Agente: "Espuma mecânica", Carga: "10 L", Classe: "AB", Capacidade_extintora: "2-A:10-B", Peso_total: "15,5 kg", Diametro: 0.177, Altura_total: 0.705, Simbolo_IT03: "ext-espuma" }, F("em10"), null),
G("po-d", "Pó classe D 13,6 kg (30 lb)", { Agente: "Pó D (cloreto de sódio)", Carga: "13,6 kg", Classe: "D", Peso_total: "24 kg", Diametro: 0.203, Altura_total: 0.889, Cor_corpo: "sinalização amarela", Simbolo_IT03: "ext-d" }, F("b570"), null),
G("classe-k", "Classe K 6 L (cozinha industrial)", { Agente: "Classe K (acetato de potássio)", Carga: "6 L", Classe: "K", Peso_total: "10,2 kg", Diametro: 0.178, Altura_total: 0.482, Cor_corpo: p, Simbolo_IT03: "ext-k" }, F("c260"), [2430.09, "CPOS-SP 08/2026 155950 (extintor classe K 6 L)"]),
G("rodas-pqs20", "Sobre rodas, pó BC 20 kg", { Agente: "Pó BC", Carga: "20 kg", Classe: "BC", Capacidade_extintora: "30-B:C", Peso_total: "29,7 kg", Sobre_rodas: true, Diametro: 0.177, Altura_total: 1.06, Simbolo_IT03: "rod-bc" }, F("p20"), [2447.21, "ORSE-SE 05/2026 08752 (extintor PQS 20 kg sobre rodas)"]),
G("rodas-abc55", "Sobre rodas, pó ABC 55 kg", { Agente: "Pó ABC", Carga: "55 kg", Classe: "ABC", Capacidade_extintora: "30-A:160-B:C", Peso_total: "167 kg", Sobre_rodas: true, Diametro: 0.36, Altura_total: 1.35, Simbolo_IT03: "rod-abc" }, F("p55"), null),
G("rodas-agua75", "Sobre rodas, água 75 L", { Agente: "Água", Carga: "75 L", Classe: "A", Sobre_rodas: true, Diametro: 0.38, Altura_total: 1.2, Simbolo_IT03: "rod-agua" }, null, null),
G("rodas-espuma50", "Sobre rodas, espuma 50 L", { Agente: "Espuma mecânica", Carga: "50 L", Classe: "AB", Capacidade_extintora: "6-A:80-B", Peso_total: "98 kg", Sobre_rodas: true, Diametro: 0.36, Altura_total: 1.155, Simbolo_IT03: "rod-espuma" }, F("em50"), null),
G("rodas-co2-10", "Sobre rodas, CO2 10 kg", { Agente: "CO2", Carga: "10 kg", Classe: "BC", Capacidade_extintora: "5-B:C", Sobre_rodas: true, Diametro: 0.165, Altura_total: 0.975, Simbolo_IT03: "rod-co2" }, F("co10"), null),
G("rodas-co2", "Sobre rodas, CO2 25 kg", { Agente: "CO2", Carga: "25 kg", Classe: "BC", Capacidade_extintora: "10-B:C", Peso_total: "90 kg", Sobre_rodas: true, Diametro: 0.219, Altura_total: 1.36, Simbolo_IT03: "rod-co2" }, F("co25"), null)
],
quant: "Extintor de incêndio",
gerar: function (ca, da) {
var ea = x(da.Diametro, 0.18), fa = x(da.Altura_total, 0.6), ga = da.Cor_corpo || l, ha = ea / 2;
var ia = [String(da.Agente || "").replace(/ \(.*/, "").toUpperCase(), String(da.Carga || "").toUpperCase(), String(da.Classe || "")];
if (!da.Sobre_rodas) {
var ja = x(da.Altura_alca, 1.5) - fa, ka = ha + 0.02; da.Base = ja; if (ja < 0.2 - 1e-6) ca.avisos = ["a base do extintor fica a " + ja.toFixed(2).replace(".", ",") + " m do piso (IT 16 5.2.2.2: no mínimo 0,20 m)"];
ca.caixa(m, 0, ja + fa * 0.55, 0.003, 0.06, 0.2, 0.006); ca.torno(m, 0, ja + fa * 0.6, ka, [[ha + 0.003, 0], [ha + 0.003, 0.03]], { seg: 28, aberto: true });
var la = P(ca, ga, 0, ja, ka, ea, fa, ia); Q(ca, 0, ka, la, ja + fa * 0.2, 0.0085, da.Classe === "K" ? 0.022 : 0.0135, ha); return;
}
var ma = Math.max(0.1, ea * 0.4), na = ma + 0.12, oa = ma * 0.62, pa = fa * 0.93 - oa, qa = na - ha - 0.022; da.Base = 0;
var ra = P(ca, ga, 0, oa, na, ea, pa, ia);
[-1, 1].forEach(function (ya) {
e.anel(ca, v, ya * (ha + 0.05), ma, na - ha * 0.5, ma - 0.022, 0.022, 32, 12); ca.cilH(r, ya * (ha + 0.05), ma, na - ha * 0.5, ma - 0.03, 0.022, "x", { seg: 26 }); ca.cilH(m, ya * (ha + 0.05), ma, na - ha * 0.5, ma * 0.24, 0.05, "x", { seg: 18 });
});
e.tubo(ca, l, [[-ha * 0.72, oa * 0.8, qa], [-ha * 0.72, fa - 0.06, qa], [-ha * 0.72 + 0.012, fa - 0.026, qa], [-ha * 0.72 + 0.045, fa - 0.014, qa], [ha * 0.72 - 0.045, fa - 0.014, qa], [ha * 0.72 - 0.012, fa - 0.026, qa], [ha * 0.72, fa - 0.06, qa], [ha * 0.72, oa * 0.8, qa]], 0.014, { seg: 14 });
ca.cilH(m, 0, fa - 0.014, qa, 0.0165, Math.max(0.05, ha * 1.44 - 0.11), "x", { seg: 14 }); ca.cilH(r, 0, ma, na - ha * 0.5, 0.012, ea + 0.1, "x", { seg: 12 });
[0.19, 0.66].forEach(function (ya) { ca.torno(m, 0, oa + pa * ya, na, [[ha + 0.003, 0], [ha + 0.003, 0.028]], { seg: 36, aberto: true }); [-1, 1].forEach(function (za) { ca.caixa(m, za * ha * 0.72, oa + pa * ya, (qa + na - ha * 0.6) / 2, 0.02, 0.028, Math.abs(na - ha * 0.6 - qa)); }); });
ca.caixa(l, 0, oa - 0.012, na, ea * 0.86, 0.012, ea * 0.86); e.tubo(ca, l, [[-ha * 0.6, oa - 0.01, na + ha * 0.5], [-ha * 0.6, 0.012, na + ha * 0.7], [ha * 0.6, 0.012, na + ha * 0.7], [ha * 0.6, oa - 0.01, na + ha * 0.5]], 0.0115, { seg: 12 });
var sa = -ha - 0.05, ta = oa + pa * 0.46, ua = [[-0.01, ra, na], [-0.06, ra + 0.01, na], [sa - 0.01, ra - 0.09, na + 0.02]], va, wa, xa = Math.min(0.13, pa * 0.16); for (va = 0; va <= 72; va++) { wa = h / 2 + va / 24 * 2 * h; ua.push([sa - 0.024 * (va / 72) * 2 + 0.02, ta + Math.sin(wa) * xa * 1.5, na + Math.cos(wa) * xa]); } ua.push([sa - 0.03, ta - xa * 0.4, na + xa * 1.1]);
e.tubo(ca, v, ua, 0.0105, { seg: 10, suave: 2 }); ca.cil(m, sa - 0.03, ta - xa * 0.4 - 0.2, na + xa * 1.1, da.Agente === "CO2" ? 0.036 : 0.017, 0.2, { r2: 0.012, seg: 18 }); ca.caixa(m, -ha - 0.012, ta + xa * 1.5 - 0.024, na, 0.075, 0.012, 0.02);
}
});
H({
id: "inc-extintor-apoio", nome: "Suporte de piso e abrigo de extintor", simbolo: "",
descricao: "Suporte tripé de piso ou abrigo de embutir e de sobrepor para extintor portátil. O extintor é outra família e entra na mesma posição." + J,
parametros: [f("Modelo_apoio", "texto", "suporte", "Construção", "suporte ou abrigo"), f("Largura", "comprimento", 0.3, "Dimensões"), f("Altura", "comprimento", 0.7, "Dimensões"), f("Profundidade", "comprimento", 0.25, "Dimensões"), I("Altura_base", 0.7, "Do piso à base do abrigo")],
tipos: [G("suporte", "Suporte de piso (tripé)", { Modelo_apoio: "suporte", Largura: 0.3, Altura: 0.62, Profundidade: 0.3 }, null, null), G("abrigo", "Abrigo com visor, 30 × 75 × 25 cm", { Modelo_apoio: "abrigo", Largura: 0.3, Altura: 0.75, Profundidade: 0.25 }, F("casty"), null)],
moveis: true, quant: "Suporte ou abrigo de extintor",
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade;
if (da.Modelo_apoio !== "abrigo") {
var ha = ga / 2 + 0.02; ca.cil(l, 0, 0.1, ha, 0.011, fa - 0.1, { seg: 12 }); ca.torno(l, 0, 0.08, ha, [[0.1, 0], [0.105, 0.006], [0.1, 0.012]], { seg: 24 });
[90, 210, 330].forEach(function (ia) { var ja = ia * h / 180; ca.grupo(0, 0, ha, ia, function (ka) { ka.caixa(l, 0.075, 0.03, 0, 0.16, 0.012, 0.018, { rotZ: -28 }); ka.cil(m, 0.15, 0, 0, 0.012, 0.012, { seg: 12 }); }); return ja; });
ca.caixa(l, 0, fa, ha, 0.05, 0.03, 0.012); return;
}
R(ca, ea, fa, ga, x(da.Altura_base, 0.7), 0);
}
});
function R(ca, da, ea, fa, ga, ha) {
var ia = 0.012;
ca.caixa(l, 0, ga, ha + ia / 2, da, ea, ia); ca.caixa(l, 0, ga, ha + fa / 2, da, ia, fa); ca.caixa(l, 0, ga + ea - ia, ha + fa / 2, da, ia, fa);
[-1, 1].forEach(function (ja) { ca.caixa(l, ja * (da / 2 - ia / 2), ga + ia, ha + fa / 2, ia, ea - 2 * ia, fa); });
[-1, 1].forEach(function (ja) { ca.caixa(l, ja * (da / 2 - 0.01), ga, ha + fa, 0.035, ea, 0.006); }); ca.caixa(l, 0, ga, ha + fa, da, 0.03, 0.006); ca.caixa(l, 0, ga + ea - 0.03, ha + fa, da, 0.03, 0.006);
ca.parte("porta", { nome: "Porta do abrigo", tipo: "giro", eixo: [-da / 2 + 0.02, ga, ha + fa + 0.004], dir: [0, 1, 0], angulo: 110, sentido: -1 }, function (ja) {
var ka = da - 0.04, la = ea - 0.04, ma = Math.min(0.09, ka * 0.16), na = ha + fa + 0.011, oa = ga + 0.02;
[-1, 1].forEach(function (ua) { ja.caixa(l, ua * (ka / 2 - ma / 2), oa, na, ma, la, 0.012); }); ja.caixa(l, 0, oa, na, ka - 2 * ma, la * 0.3, 0.012); ja.caixa(l, 0, oa + la - ma, na, ka - 2 * ma, ma, 0.012);
ja.caixa(s, 0, oa + la * 0.3, na, ka - 2 * ma, la * 0.7 - ma, 0.004);
var pa, qa = 5; for (pa = 0; pa < qa; pa++) ja.caixa(m, 0, oa + la * 0.07 + pa * la * 0.036, na + 0.0065, ka * 0.42, 0.008, 0.001);
ja.cilH(n, ka / 2 - ma / 2, oa + la * 0.5, na + 0.012, 0.012, 0.018, "z", { seg: 16 });
var ra = d.tracosTexto(0, 0, 0.055, "INCÊNDIO", ka - 2 * ma - 0.04), sa = [], ta = [];
ra.forEach(function (ua) { d.pontos(ua).forEach(function (va) { var wa = sa.length / 3; va.forEach(function (za) { sa.push(za[0], oa + la * 0.58 + za[1], na + 0.0028); }); for (var xa = 1; xa + 1 < va.length; xa++) { var ya = (va[xa][0] - va[0][0]) * (va[xa + 1][1] - va[0][1]) - (va[xa][1] - va[0][1]) * (va[xa + 1][0] - va[0][0]); if (ya >= 0) ta.push(wa, wa + xa, wa + xa + 1); else ta.push(wa, wa + xa + 1, wa + xa); } }); });
ja._add(l, sa, ta, { aberta: true, volume: 0 });
});
}
function S(ca, da, ea, fa, ga, ha, ia, ja) {
var ka = [], la = [], ma, na, oa = ja || 28, pa = 8;
for (ma = 0; ma < oa; ma++) for (na = 0; na < pa; na++) { var qa = ma / oa * 2 * h, ra = na / pa * 2 * h, sa = ha + ia * Math.cos(ra); ka.push(sa * Math.cos(qa), sa * Math.sin(qa), ia * Math.sin(ra)); }
for (ma = 0; ma < oa; ma++) for (na = 0; na < pa; na++) { var ta = (ma + 1) % oa, ua = (na + 1) % pa, va = ma * pa + na, wa = ta * pa + na, xa = ta * pa + ua, ya = ma * pa + ua; la.push(va, wa, xa, va, xa, ya); }
ca._add(da, ka, la, { x: ea, y: fa, z: ga });
}
function T(ca, da, ea, fa) {
ca.cilH(q, da, ea, fa - 0.03, 0.032, 0.09, "z", { seg: 18 }); ca.elipsoide(q, da, ea, fa + 0.02, 0.045, 0.045, 0.045, { seg: 18 });
ca.cil(q, da, ea + 0.03, fa + 0.02, 0.02, 0.05, { seg: 14 }); ca.torno(l, da, ea + 0.08, fa + 0.02, [[0.012, 0], [0.05, 0.002], [0.05, 0.014], [0.012, 0.016]], { seg: 20 });
ca.cil(q, da, ea - 0.1, fa + 0.045, 0.036, 0.075, { seg: 18 }); ca.torno(q, da, ea - 0.115, fa + 0.045, [[0.044, 0], [0.047, 0.004], [0.047, 0.018], [0.036, 0.022]], { seg: 18 });
}
function U(ca, da, ea, fa, ga, ha, ia, ja, ka, la) { for (var ma = 0; ma < ha; ma++) { var na = (ma + 0.5) / ha * 2 * h; if (la === "z") ca.cilH(da, ea + Math.cos(na) * ia, fa + Math.sin(na) * ia, ga, ja, ka, "z", { seg: 6 }); else ca.cil(da, ea + Math.cos(na) * ia, fa, ga + Math.sin(na) * ia, ja, ka, { seg: 6 }); } }
function V(ca, da, ea, fa, ga) {
var ha = ga ? -1 : 1, ia = ga ? 135 : 45;
ca.elipsoide(q, da, ea, fa, 0.056, 0.056, 0.056, { seg: 20 });
ca.empilhar(da, ea, fa, 0);
try {
ca.cil(q, 0, 0, 0, 0.040, 0.115, { seg: 22, rotX: ia });
[[0.095, 0.05, 0.016], [0.118, 0.054, 0.012]].forEach(function (la) { var ma = la[0] * Math.SQRT1_2; ca.cil(la[0] > 0.1 ? n : q, 0, ha * ma, ma, la[1], la[2], { seg: 24, rotX: ia }); });
[-1, 1].forEach(function (la) { var ma = 0.128 * Math.SQRT1_2; ca.caixa(n, la * 0.052, ha * ma - 0.006, ma, 0.022, 0.014, 0.02); });
ca.cil(q, 0, 0.03, -0.012, 0.024, 0.075, { seg: 16, rotX: -35 }); var ja = 0.13, ka = -0.082;
ca.cil(q, 0, 0.085, -0.05, 0.009, 0.05, { seg: 10, rotX: -35 });
ca.empilhar(0, ja, ka, 0); try { ca.torno(l, 0, 0, 0, [[0.05, -0.006], [0.058, 0], [0.05, 0.006], [0.044, 0], [0.05, -0.006]], { seg: 28, rotX: -35 }); [0, 60, 120].forEach(function (la) { ca.caixa(l, 0, -0.004, 0, 0.1, 0.008, 0.01, { rotY: la, rotX: 0, rotZ: 0 }); }); } finally { ca.desempilhar(); }
} finally { ca.desempilhar(); }
}
H({
id: "inc-hidrante", nome: "Hidrante e mangotinho em abrigo (IT 17 CBMMG)", simbolo: "hid-simples", moveis: true,
descricao: "Abrigo de hidrante simples ou duplo e de mangotinho, de sobrepor ou de embutir, com registro angular, mangueira e esguicho. O dimensionamento da rede é do módulo de incêndio do hidrossanitário." + J,
avisos: ["Abrigo de embutir: abra o nicho na parede; a caixa entra " + "na espessura informada em Embutir."],
parametros: [f("Sistema", "texto", "Hidrante simples", "Hidrante", "Hidrante simples, hidrante duplo ou mangotinho"), f("Saidas", "inteiro", 1, "Hidrante", "Número de saídas (registros)"), f("Mangotinho", "simnao", false, "Hidrante", "Carretel com mangueira semirrígida"), f("Mangueira", "texto", "38 mm", "Hidrante", "Diâmetro da mangueira"),
f("Largura", "comprimento", 0.6, "Dimensões"), f("Altura", "comprimento", 0.9, "Dimensões"), f("Profundidade", "comprimento", 0.17, "Dimensões"), f("Embutir", "comprimento", 0, "Dimensões", "Quanto da caixa entra na parede (0 = sobrepor)"), I("Altura_base", 0.7, "Do piso à base do abrigo; o registro fica entre 1,0 e 1,5 m (conferir na IT 17)")],
tipos: [
G("simples-90x60", "Simples, abrigo 90 × 60 × 17 cm", { Largura: 0.6, Altura: 0.9, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 96765 (abrigo 90 × 60 × 17 cm)", null, ["96765", "SINAPI 06/2026 96765"]),
G("simples-75x45", "Simples, abrigo 75 × 45 × 17 cm", { Largura: 0.45, Altura: 0.75, Altura_base: 0.8, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 101912 (abrigo 75 × 45 × 17 cm)", null, ["101912", "SINAPI 06/2026 101912"]),
G("simples-90x60-emb", "Simples de embutir, 90 × 60 × 17 cm", { Largura: 0.6, Altura: 0.9, Embutir: 0.15, Simbolo_IT03: "hid-simples" }, "SINAPI 06/2026, descrição da composição 96765 (abrigo 90 × 60 × 17 cm)", null, ["96765", "SINAPI 06/2026 96765"]),
G("duplo-90x80", "Duplo, abrigo 90 × 80 × 17 cm", { Sistema: "Hidrante duplo", Saidas: 2, Largura: 0.8, Altura: 0.9, Mangueira: "38 mm (2 lances) e 63 mm", Simbolo_IT03: "hid-duplo" }, "IOPES-ES 05/2026, descrição do 160671 (abrigo 80 × 90 cm)", [2209.30, "IOPES-ES 05/2026 160671 (abrigo de hidrante 80 × 90 cm)"]),
G("mangotinho", "Mangotinho com carretel", { Sistema: "Mangotinho", Mangotinho: true, Mangueira: "25 mm semirrígida, 30 m", Largura: 0.75, Altura: 0.75, Profundidade: 0.25, Altura_base: 0.75, Simbolo_IT03: "mangotinho" }, null, null)
],
quant: "Abrigo de hidrante ou mangotinho",
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_base, 0.7), ia = -Math.min(x(da.Embutir, 0), ga - 0.01), ja = Math.max(1, Math.round(x(da.Saidas, 1))), ka, la;
R(ca, ea, fa, ga, ha, ia);
if (da.Mangotinho) {
var ma = Math.min(ea, fa) * 0.4, na = ha + fa * 0.52, oa = ia + ga * 0.5;
ca.cilH(l, 0, na, oa - ga * 0.28, ma, 0.006, "z", { seg: 32 }); S(ca, l, 0, na, oa + ga * 0.28, ma, 0.008, 32); S(ca, l, 0, na, oa + ga * 0.28, 0.06, 0.006, 20);
[0, 60, 120].forEach(function (ta) { ca.cilH(l, 0, na, oa + ga * 0.28, 0.006, 2 * ma, "x", { seg: 8, rotZ: ta }); });
ca.cilH(r, 0, na, oa, 0.03, ga * 0.8, "z", { seg: 16 });
for (ka = 0; ka < 3; ka++) for (la = 0; la < 3; la++) S(ca, v, 0, na, oa + (ka - 1) * 0.036, ma * 0.55 + la * 0.034, 0.0165, 30);
ca.cil(m, ea * 0.3, ha + 0.03, oa + ga * 0.32, 0.016, 0.18, { r2: 0.012, seg: 14 }); return;
}
for (ka = 0; ka < ja; ka++) {
var pa = ja === 1 ? -ea * 0.26 : (ka ? 1 : -1) * ea * 0.3; T(ca, pa, ha + fa * 0.8, ia + 0.075);
}
var qa = ja === 1 ? ea * 0.12 : 0, ra = ha + fa * 0.32, sa = Math.min(ea * 0.27, fa * 0.24);
for (la = 0; la < 7; la++) S(ca, "sinalização branca", qa, ra, ia + ga * 0.45, sa * (0.28 + la * 0.12), sa * 0.056, 30);
ca.cil(q, ja === 1 ? ea * 0.34 : 0, ha + fa * 0.62, ia + 0.05, 0.03, 0.05, { seg: 16 }); ca.cil(q, ja === 1 ? ea * 0.34 : 0, ha + fa * 0.67, ia + 0.05, 0.026, 0.14, { r2: 0.012, seg: 16 });
}
});
H({
id: "inc-recalque", nome: "Registro de recalque no passeio (IT 17 CBMMG)", simbolo: "recalque-ret",
descricao: "Caixa de recalque enterrada no passeio, com tampa articulada de ferro fundido escrita INCÊNDIO, fundo de brita que drena, registro globo angular de 45° DN 63 e adaptador com tampão para o caminhão do Bombeiro. Fica a pelo menos 0,50 m da guia (IT 17, 5.3.4). Origem no nível do passeio, no centro da caixa.",
moveis: true,
parametros: [f("Largura", "comprimento", 0.4, "Dimensões", "IT 17 5.3.4: tampa de 0,40 × 0,60 m"), f("Comprimento", "comprimento", 0.6, "Dimensões"), f("Profundidade", "comprimento", 0.4, "Dimensões", "Do passeio à brita do fundo"), f("Profundidade_introducao", "comprimento", 0.13, "Norma", "Da tampa à boca do engate (IT 17 5.3.4: no máximo 0,15 m)", "instancia"), f("Diametro_registro", "texto", "DN 63, 45°, classe 300", "Hidrante", "Registro globo angular"), f("Retencao", "simnao", true, "Hidrante", "Com válvula de retenção na chegada")],
tipos: [G("com-retencao", "Com válvula de retenção", { Retencao: true, Simbolo_IT03: "recalque-ret" }, "CBMMG IT 17 (4ª edição), item 5.3.4: tampa de 0,40 × 0,60 m, boca a até 0,15 m de profundidade, registro angular de 45° DN 63", [964.54, "IOPES-ES 05/2026 160625 (hidrante de recalque no passeio)"]), G("sem-retencao", "Sem válvula de retenção", { Retencao: false, Simbolo_IT03: "recalque" }, "CBMMG IT 17 (4ª edição), item 5.3.4: tampa de 0,40 × 0,60 m, boca a até 0,15 m de profundidade, registro angular de 45° DN 63", [964.54, "IOPES-ES 05/2026 160625 (hidrante de recalque no passeio)"])],
gerar: function (ca, da) {
var ea = da.Comprimento, fa = da.Largura, ga = da.Profundidade, ha = 0.1, ia = "sinalização vermelha", ja = x(da.Profundidade_introducao, 0.13), ka;
if (ja > 0.15 + 1e-6) ca.avisos = ["boca do recalque a " + ja.toFixed(2).replace(".", ",") + " m de profundidade (IT 17 5.3.4: no máximo 0,15 m)"];
[-1, 1].forEach(function (na) { ca.caixa(t, na * (ea / 2 + ha / 2), -ga - 0.05, 0, ha, ga + 0.05 - 0.004, fa + 2 * ha); ca.caixa(t, 0, -ga - 0.05, na * (fa / 2 + ha / 2), ea, ga + 0.05 - 0.004, ha); });
ca.caixa("seixo", 0, -ga - 0.05, 0, ea, 0.05, fa); for (ka = 0; ka < 46; ka++) ca.elipsoide("seixo", ((ka * 37) % 97 / 97 - 0.5) * (ea - 0.05), -ga + 0.002, ((ka * 61) % 89 / 89 - 0.5) * (fa - 0.05), 0.02 + (ka % 3) * 0.004, 0.012, 0.018, { seg: 7, rotY: ka * 40 });
[-1, 1].forEach(function (na) { ca.caixa(u, na * (ea / 2 + 0.018), -0.03, 0, 0.036, 0.032, fa + 0.072); ca.caixa(u, 0, -0.03, na * (fa / 2 + 0.018), ea, 0.032, 0.036); });
var la = -ja - 0.095, ma = ea * 0.12; ca.cilH(ia, -ea / 2 - ha - 0.06 + (ma + ea / 2 + ha) / 2, la, 0, 0.0375, ma + ea / 2 + ha, "x", { seg: 22 });
if (da.Retencao) { ca.torno(u, -ea * 0.26, la, 0, [[0.045, -0.06], [0.058, -0.045], [0.058, 0.045], [0.045, 0.06]], { seg: 24, rotZ: 90 }); [-1, 1].forEach(function (na) { ca.cilH(u, -ea * 0.26 + na * 0.062, la, 0, 0.066, 0.016, "x", { seg: 24 }); }); ca.cil(u, -ea * 0.26, la + 0.045, 0, 0.034, 0.03, { seg: 18 }); U(ca, r, -ea * 0.26, la + 0.073, 0, 6, 0.026, 0.005, 0.008); }
V(ca, ma, la, 0);
ca.parte("tampa", { nome: "Tampa do recalque", tipo: "giro", eixo: [0, 0, -fa / 2], dir: [1, 0, 0], angulo: 100, sentido: -1 }, function (na) {
na.caixa(ia, 0, -0.018, 0, ea - 0.006, 0.02, fa - 0.006); var oa, pa; for (oa = 0; oa < 9; oa++) for (pa = 0; pa < 2; pa++) na.caixa(ia, (oa - 4) * ea * 0.1, 0.002, -fa * 0.33 + pa * fa * 0.13 + (oa % 2) * 0.012, ea * 0.06, 0.004, 0.009, { rotY: (oa + pa) % 2 ? 45 : -45 });
d.tracosTexto(0, 0, 0.085, "INCÊNDIO", ea * 0.86).forEach(function (qa) { for (var ra = 0; ra + 1 < qa.l.length; ra++) { var sa = qa.l[ra], ta = qa.l[ra + 1], ua = Math.sqrt((ta[0] - sa[0]) * (ta[0] - sa[0]) + (ta[1] - sa[1]) * (ta[1] - sa[1])); if (ua > 1e-6) na.caixa(o, (sa[0] + ta[0]) / 2, 0.002, fa * 0.3 - (sa[1] + ta[1]) / 2, ua + 0.01, 0.004, 0.012, { rotY: Math.atan2(ta[1] - sa[1], ta[0] - sa[0]) * 180 / h }); } });
na.caixa(u, 0, 0.002, fa * 0.42, 0.07, 0.003, 0.018); [-1, 1].forEach(function (qa) { na.cilH(u, qa * ea * 0.3, 0.002, -fa / 2, 0.009, 0.07, "x", { seg: 12 }); });
});
}
});
H({
id: "inc-hidrante-urbano", nome: "Hidrante urbano (coluna ou subterrâneo)", simbolo: "hid-coluna",
descricao: "Hidrante de coluna ou subterrâneo, na calçada ou em área externa. Origem no nível do piso, no centro da peça.",
parametros: [f("Subterraneo", "simnao", false, "Hidrante", "Caixa enterrada em vez de coluna"), f("Diametro_rede", "texto", "DN 100", "Hidrante", "Diâmetro da ligação"), f("Altura", "comprimento", 0.9, "Dimensões", "Altura da coluna acima do piso"), f("Diametro", "comprimento", 0.2, "Dimensões", "Diâmetro do corpo"), f("Industrial", "simnao", false, "Hidrante", "Coluna de tubo de aço com flange e registros a 45°")],
tipos: [G("coluna-ind", "Coluna industrial 4 pol, 2 saídas a 45°", { Industrial: true, Diametro_rede: "DN 100", Diametro: 0.1143, Altura: 1, Simbolo_IT03: "hid-coluna" }, F("kcol"), null), G("coluna-80", "De coluna, DN 80", { Diametro_rede: "DN 80", Diametro: 0.18, Simbolo_IT03: "hid-coluna" }, null, [6435.65, "CPOS-SP 08/2026 300126 (hidrante de coluna DN 80); ORSE-SE 06193 R$ 6.020,46"]), G("coluna-100", "De coluna, DN 100", { Diametro_rede: "DN 100", Diametro: 0.21, Simbolo_IT03: "hid-coluna" }, null, [7985.65, "CPOS-SP 08/2026 300127 (hidrante de coluna DN 100); ORSE-SE 06194 R$ 7.308,12"]),
G("subterraneo", "Subterrâneo", { Subterraneo: true, Simbolo_IT03: "hid-subterraneo" }, null, [9710.73, "CPOS-SP 08/2026 300125 (hidrante subterrâneo); ORSE-SE 06195 R$ 3.634,55"])],
gerar: function (ca, da) {
var ea = da.Altura, fa = da.Diametro / 2, ga = "sinalização vermelha";
if (da.Subterraneo) { ca.torno(u, 0, -0.03, 0, [[0.3, 0], [0.31, 0.032], [0.24, 0.032], [0.235, 0.026]], { seg: 32 }); ca.torno(u, 0, -0.03, 0, [[0.235, 0], [0.232, 0.03]], { seg: 32 }); ca.torno(t, 0, -0.9, 0, [[0.36, 0], [0.36, 0.86], [0.3, 0.87]], { seg: 28 }); ca.cil(ga, 0, -0.8, 0, fa, 0.6, { seg: 20 }); return; }
if (da.Industrial) {
ca.cil(ga, 0, 0, 0, 0.1145, 0.024, { seg: 36 }); U(ca, r, 0, 0.018, 0, 8, 0.0953, 0.011, 0.02); ca.torno(ga, 0, 0.024, 0, [[fa * 1.18, 0], [fa * 1.18, 0.02], [fa, 0.05], [fa, ea - 0.05], [fa * 0.92, ea - 0.02], [fa * 0.6, ea - 0.004], [0.001, ea]], { seg: 32 });
[-1, 1].forEach(function (ja) { ca.cilH(ga, ja * (fa + 0.03), ea * 0.78, 0, 0.0365, 0.1, "x", { seg: 20 }); ca.grupo(ja * (fa + 0.115), ea * 0.78, 0, ja * 90, function (ka) { V(ka, 0, 0, 0, true); }); });
return;
}
ca.torno(ga, 0, 0, 0, [[fa * 1.7, 0], [fa * 1.7, 0.03], [fa * 1.05, 0.05], [fa, 0.09], [fa, ea * 0.62], [fa * 1.18, ea * 0.64], [fa * 1.18, ea * 0.78], [fa, ea * 0.8], [fa * 0.95, ea * 0.88], [fa * 0.6, ea * 0.94], [fa * 0.22, ea * 0.955]], { seg: 28 }); ca.cil(ga, 0, ea * 0.95, 0, fa * 0.22, ea * 0.05, { seg: 6 });
for (var ha = 0; ha < 8; ha++) { var ia = ha * h / 4; ca.cil(u, Math.cos(ia) * fa * 1.42, 0.03, Math.sin(ia) * fa * 1.42, 0.011, 0.014, { seg: 6 }); }
[["x", 1, 0.035], ["x", -1, 0.035], ["z", 1, 0.055]].forEach(function (ja) { var ka = fa * 1.18 + 0.03, la = ja[0] === "x" ? ja[1] * ka : 0, ma = ja[0] === "z" ? ka : 0; ca.cilH(ga, la, ea * 0.71, ma, ja[2], 0.07, ja[0], { seg: 18 }); ca.cilH(u, la + (ja[0] === "x" ? ja[1] * 0.045 : 0), ea * 0.71, ma + (ja[0] === "z" ? 0.045 : 0), ja[2] * 1.18, 0.03, ja[0], { seg: 18 }); ca.cilH(u, la + (ja[0] === "x" ? ja[1] * 0.065 : 0), ea * 0.71, ma + (ja[0] === "z" ? 0.065 : 0), 0.014, 0.02, ja[0], { seg: 6 }); });
}
});
var W = "Intelbras, ";
var X = W + "manual DFE 521 e DTE 521 (02-22), seções 2 e 3: Ø 100 × 48 mm", Y = W + "folha de dados AME 522: 100 × 130 × 48 mm", Z = W + "manual SAV 521E (02-23): 100 × 130 × 56 mm", _ = W + "manual CIE 1125, 1250 e 2500, p. 6: 240 × 290 × 100 mm";
H({
id: "inc-detector", nome: "Detector de incêndio (IT 14 CBMMG)", simbolo: "det-fumaca",
descricao: "Detector de fumaça, calor, chama ou gás, pontual de teto, ou de parede (feixe e chama). O de teto tem a origem no piso, sob o detector, e a face de fixação em Altura_montagem; o de parede tem a origem na face da parede e Altura_montagem é o eixo. O espaçamento entre detectores é da NBR 17240, que não foi lida: o projeto marca como pendente.",
parametros: [f("Principio", "texto", "fumaça", "Detecção", "O que o detector sente"), f("Linear", "simnao", false, "Detecção", "Detector linear (feixe entre emissor e refletor)"), f("Tensao", "texto", "24 V", "Detecção", "Tensão de alimentação"), f("Diametro", "comprimento", 0.1, "Dimensões"), f("Altura", "comprimento", 0.048, "Dimensões", "Altura com a base"), f("Local", "texto", "teto", "Detecção", "teto, entre forro, entre piso ou armário", "instancia"), f("Largura", "comprimento", 0, "Dimensões", "Peça de parede (feixe e chama)"), f("Profundidade", "comprimento", 0, "Dimensões", "Peça de parede (feixe e chama)"), f("Distancia_refletor", "comprimento", 0, "Detecção", "Feixe: distância até o refletor em frente (0 = não desenha o refletor). A ficha pede de 8 a 100 m", "instancia"), I("Altura_montagem", 2.7, "Do piso à face do teto ou forro (peça de parede: ao eixo)")],
tipos: [
G("fumaca", "Fumaça, óptico pontual", { Principio: "fumaça", Tensao: "20 a 30 V", Simbolo_IT03: "det-fumaca" }, X, [277.81, "ORSE-SE 05/2026 12018 (detector de fumaça); 11978 R$ 125,30; IOPES-ES 160675 R$ 202,87"]),
G("calor", "Calor, termovelocimétrico pontual (54 °C)", { Principio: "calor", Tensao: "20 a 30 V", Simbolo_IT03: "det-calor" }, X, [277.81, "ORSE-SE 05/2026 12017 (detector térmico); 11977 R$ 107,30"]),
G("chama", "Chama, infravermelho triplo, de parede", { Principio: "chama", Tensao: "14 a 30 V", Largura: 0.108, Altura: 0.142, Profundidade: 0.079, Altura_montagem: 2.4, Simbolo_IT03: "det-chama" }, F("bosch"), null), G("gas", "Gás, pontual", { Principio: "gás", Simbolo_IT03: "det-gas" }, null, null),
G("fumaca-linear", "Fumaça, linear por feixe, de parede", { Principio: "fumaça", Linear: true, Tensao: "20 a 28 V", Largura: 0.19, Altura: 0.094, Profundidade: 0.127, Altura_montagem: 2.6, Simbolo_IT03: "det-fumaca-linear" }, F("dfl"), [4412.74, "ORSE-SE 05/2026 14021 (detector linear de fumaça)"])
],
quant: "Detector de incêndio",
gerar: function (ca, da) {
var ea = da.Diametro / 2, fa = da.Altura, ga = x(da.Altura_montagem, 2.7) - fa, ha = String(da.Local || "").toLowerCase(), ia = { "fumaça": "fumaca", "calor": "calor", "chama": "chama", "gás": "gas" }[da.Principio];
if (ia && !da.Linear) da.Simbolo_IT03 = "det-" + ia + (/forro/.test(ha) ? "-forro" : (/piso/.test(ha) ? "-piso" : (/arm/.test(ha) ? "-armario" : "")));
if (x(da.Largura, 0) > 0) {
var ja = da.Largura, ka = da.Profundidade, la = x(da.Altura_montagem, 2.4), ma = la - fa / 2;
if (da.Linear) {
ca.caixaR(m, 0, ma + fa * 0.04, ka * 0.05, ja * 0.94, fa * 0.92, ka * 0.1, 0.004); ca.caixaR(o, 0, ma, ka * 0.32, ja, fa, ka * 0.46, 0.012, { k: 3 }); ca.caixaR(o, 0, ma + fa * 0.03, ka * 0.72, ja * 0.96, fa * 0.94, ka * 0.36, 0.02, { k: 4 });
[-1, 1].forEach(function (qa) { ca.torno(m, qa * ja * 0.25, la, ka * 0.89, [[0.012, 0], [fa * 0.37, 0], [fa * 0.4, ka * 0.06], [fa * 0.34, ka * 0.11], [fa * 0.3, ka * 0.04]], { seg: 32, rotX: 90 }); ca.elipsoide(qa < 0 ? m : s, qa * ja * 0.25, la, ka * 0.92, fa * 0.29, fa * 0.29, ka * 0.03, { seg: 26 }); });
["sinalização vermelha", "sinalização amarela", "sinalização verde"].forEach(function (qa, ra) { ca.elipsoide(qa, 0, la + fa * (0.2 - ra * 0.14), ka * 0.9, 0.0032, 0.0032, 0.002, { seg: 10 }); }); ca.caixa("fotoluminescente", 0, la - fa * 0.32, ka * 0.9, ja * 0.1, fa * 0.1, 0.0015);
var na = x(da.Distancia_refletor, 0);
if (na > 0) {
if (na < 8 - 1e-6 || na > 100 + 1e-6) ca.avisos = ["refletor a " + na.toFixed(1).replace(".", ",") + " m (ficha do DFL 3100: de 8 a 100 m)"];
[[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (qa) { ca.caixaR("sinalização branca", qa[0] * 0.052, la + qa[1] * 0.052 - 0.05, na - 0.005, 0.1, 0.1, 0.01, 0.004); ca.caixa(n, qa[0] * 0.052, la + qa[1] * 0.052 - 0.044, na - 0.0105, 0.088, 0.088, 0.001); });
}
return;
}
ca.caixaR(r, 0, la - 0.045, 0.004, 0.08, 0.09, 0.008, 0.004); ca.cilH(r, 0, la, 0.022, 0.016, 0.034, "z", { seg: 16 }); ca.caixaR("tecido azul", 0, ma, 0.035 + ka / 2, ja, fa, ka, 0.012, { k: 3 });
U(ca, n, 0, la, 0.036 + ka, 4, ja * 0.56, 0.005, 0.005, "z"); ca.cilH(m, 0, la + fa * 0.06, 0.036 + ka, ja * 0.36, 0.006, "z", { seg: 32 });
[90, 210, 330].forEach(function (qa) { var ra = qa * h / 180; ca.cilH(n, Math.cos(ra) * ja * 0.17, la + fa * 0.06 + Math.sin(ra) * ja * 0.17, 0.04 + ka, ja * 0.09, 0.003, "z", { seg: 20 }); ca.cilH(s, Math.cos(ra) * ja * 0.17, la + fa * 0.06 + Math.sin(ra) * ja * 0.17, 0.0418 + ka, ja * 0.07, 0.002, "z", { seg: 20 }); });
ca.elipsoide(l, 0, la - fa * 0.36, 0.036 + ka, 0.004, 0.004, 0.002, { seg: 10 }); ca.cil(q, ja * 0.22, ma - 0.028, 0.035 + ka * 0.45, 0.013, 0.03, { seg: 6 }); return;
}
ca.torno(o, 0, ga, 0, [[ea * 0.3, 0], [ea * 0.42, fa * 0.03], [ea * 0.6, fa * 0.2]], { seg: 28, aberto: true }); ca.torno(m, 0, ga + fa * 0.2, 0, [[ea * 0.56, 0], [ea * 0.6, fa * 0.22]], { seg: 24, aberto: true });
for (var oa = 0; oa < 10; oa++) { var pa = oa / 10 * 2 * h; ca.caixa(o, Math.cos(pa) * ea * 0.62, ga + fa * 0.18, Math.sin(pa) * ea * 0.62, 0.006, fa * 0.27, 0.006); }
ca.torno(o, 0, ga + fa * 0.44, 0, [[ea * 0.66, 0], [ea * 0.9, fa * 0.06], [ea * 0.96, fa * 0.2], [ea * 0.96, fa * 0.3], [ea, fa * 0.32], [ea, fa * 0.56]], { seg: 32 });
ca.elipsoide(l, ea * 0.8, ga + fa * 0.5, 0, 0.0035, 0.003, 0.0035, { seg: 10 });
if (da.Principio === "calor") ca.cil(n, 0, ga - fa * 0.16, 0, ea * 0.05, fa * 0.2, { seg: 10 });
}
});
function $(ca, da, ea, fa, ga, ha) { ca.caixa(m, 0, ha + 0.002, ga * 0.06, ea * 0.96, fa - 0.004, ga * 0.12); ca.caixaR(da, 0, ha, ga * 0.12 + ga * 0.44, ea, fa, ga * 0.88, Math.min(0.008, ga * 0.2), { k: 3 }); }
function aa(ca, da, ea, fa, ga, ha, ia, ja) {
var ka = [], la = []; d.tracosTexto(fa, ga, ia, ea, ja).forEach(function (ma) { d.pontos(ma).forEach(function (na) { var oa = ka.length / 3, pa; na.forEach(function (ra) { ka.push(ra[0], ra[1], ha); }); for (pa = 1; pa + 1 < na.length; pa++) { var qa = (na[pa][0] - na[0][0]) * (na[pa + 1][1] - na[0][1]) - (na[pa][1] - na[0][1]) * (na[pa + 1][0] - na[0][0]); if (qa >= 0) la.push(oa, oa + pa, oa + pa + 1); else la.push(oa, oa + pa + 1, oa + pa); } }); });
ca._add(da, ka, la, { aberta: true, volume: 0 });
}
H({
id: "inc-acionador", nome: "Acionador manual de alarme ou de bomba (IT 14 e IT 17 CBMMG)", simbolo: "acionador",
descricao: "Acionador manual do alarme de incêndio ou botoeira da bomba. IT 14 5.10: de 0,90 a 1,35 m do piso, vermelho. IT 14 5.8: distância máxima de 30 m até o acionador." + J,
parametros: [f("Funcao", "texto", "Alarme", "Alarme", "Alarme ou bomba"), f("Largura", "comprimento", 0.1, "Dimensões"), f("Altura", "comprimento", 0.13, "Dimensões"), f("Profundidade", "comprimento", 0.048, "Dimensões"), I("Altura_montagem", 1.2, "Do piso ao eixo (IT 14 5.10: de 0,90 a 1,35 m; 1,20 m é critério RA)")],
tipos: [G("alarme", "Acionador do alarme", { Funcao: "Alarme", Simbolo_IT03: "acionador" }, Y, [361.55, "ORSE-SE 05/2026 13850 (acionador manual); 12016 R$ 252,31; IOPES-ES 160674 R$ 156,57"]), G("bomba", "Botoeira da bomba de incêndio", { Funcao: "Bomba", Profundidade: 0.056, Simbolo_IT03: "botoeira" }, F("amb"), [160.27, "ORSE-SE 05/2026 12015 (botoeira da bomba)"])],
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 1.2), ia = ha - fa / 2; if (da.Funcao === "Alarme" && (ha < 0.9 - 1e-6 || ha > 1.35 + 1e-6)) ca.avisos = ["acionador a " + ha.toFixed(2).replace(".", ",") + " m do piso (IT 14 5.10: de 0,90 a 1,35 m)"];
$(ca, "sinalização vermelha", ea, fa, ga, ia); aa(ca, o, da.Funcao === "Bomba" ? "BOMBA" : "INCÊNDIO", 0, ia + fa * 0.82, ga + 0.0006, fa * 0.075, ea * 0.8);
if (da.Funcao === "Bomba") { [["sinalização verde", 0.58], ["sinalização preta", 0.3]].forEach(function (ja) { ca.cilH(n, 0, ia + fa * ja[1], ga + 0.002, ea * 0.17, 0.006, "z", { seg: 22 }); ca.cilH(ja[0], 0, ia + fa * ja[1], ga + 0.008, ea * 0.13, 0.012, "z", { seg: 22 }); }); return; }
ca.caixaR(o, 0, ia + fa * 0.2, ga, ea * 0.68, fa * 0.52, 0.006, 0.002); ca.cilH(m, 0, ia + fa * 0.46, ga + 0.004, ea * 0.13, 0.004, "z", { seg: 22 });
[1, -1].forEach(function (ja) { ca.prisma(m, 0, ia + fa * 0.46 + ja * fa * 0.16, ga + 0.0032, [[-0.008, -ja * -0.0], [0.008, 0], [0, ja * 0.013]].map(function (ka) { return [ka[0], ka[1]]; }), 0.0012, { rotX: 90 }); });
ca.elipsoide(l, -ea * 0.32, ia + fa * 0.1, ga, 0.003, 0.003, 0.002, { seg: 10 }); ca.elipsoide("sinalização verde", ea * 0.32, ia + fa * 0.1, ga, 0.003, 0.003, 0.002, { seg: 10 });
}
});
H({
id: "inc-avisador", nome: "Avisador sonoro e visual de alarme (IT 14 CBMMG)", simbolo: "al-audiovisual",
descricao: "Sirene, avisador visual ou audiovisual do alarme de incêndio. IT 14 5.7: o alarme tem de ser ouvido em toda a edificação; visual onde o ruído impede ouvir e na divisão F-6." + J,
parametros: [f("Som", "simnao", true, "Alarme", "Tem sirene"), f("Luz", "simnao", true, "Alarme", "Tem sinal luminoso"), f("Nivel_sonoro", "texto", "", "Alarme", "Nível sonoro declarado"), f("Largura", "comprimento", 0.1, "Dimensões"), f("Altura", "comprimento", 0.13, "Dimensões"), f("Profundidade", "comprimento", 0.056, "Dimensões"), I("Altura_montagem", 2.3, "Do piso ao eixo (critério RA: acima das portas, fora do alcance)")],
tipos: [G("audiovisual", "Sirene audiovisual", { Som: true, Luz: true, Nivel_sonoro: "mais de 90 dB a 1 m", Simbolo_IT03: "al-audiovisual" }, Z, [143.36, "SCO-RJ 09/2026 AP 09.99.0200 (sirene audiovisual); AGESUL-MS 1401000240 R$ 97,98"]), G("sirene", "Sirene", { Som: true, Luz: false, Simbolo_IT03: "al-sirene" }, null, [339.52, "ORSE-SE 05/2026 10446 (sirene); IOPES-ES 160676 R$ 125,49"]), G("visual", "Avisador visual", { Som: false, Luz: true, Simbolo_IT03: "al-visual" }, null, [65.27, "CPOS-SP 08/2026 135461 (sinalizador audiovisual)"])],
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 2.3) - fa / 2, ia;
$(ca, "sinalização vermelha", ea, fa, ga * 0.8, ha);
if (da.Luz) { ca.caixaR(s, 0, ha + fa * 0.56, ga * 0.8, ea * 0.8, fa * 0.34, ga * 0.34, 0.008, { k: 3 }); for (ia = 0; ia < 6; ia++) ca.elipsoide("fotoluminescente", -ea * 0.25 + (ia % 3) * ea * 0.25, ha + fa * (0.66 + Math.floor(ia / 3) * 0.13), ga * 0.82, 0.005, 0.005, 0.005, { seg: 10 }); }
if (da.Som) for (ia = 0; ia < 5; ia++) ca.caixa(m, 0, ha + fa * (0.12 + ia * 0.065), ga * 0.8 + 0.0008, ea * (0.66 - Math.abs(ia - 2) * 0.1), fa * 0.03, 0.0015);
}
});
H({
id: "inc-central", nome: "Central, repetidor e bateria do alarme (IT 14 CBMMG)", simbolo: "al-central",
descricao: "Central de detecção e alarme, painel repetidor ou caixa de baterias. IT 14: central vigiada ou de fácil acesso (5.6.1), 1,0 m² livre à frente (5.6.6) e interface de 1,40 a 1,60 m do piso para operação em pé (5.6.3); duas fontes, com bateria para 24 h em supervisão e 15 min em alarme (5.3)." + J,
parametros: [f("Equipamento", "texto", "Central", "Alarme", "Central, repetidor ou bateria"), f("Largura", "comprimento", 0.24, "Dimensões"), f("Altura", "comprimento", 0.29, "Dimensões"), f("Profundidade", "comprimento", 0.1, "Dimensões"), I("Altura_montagem", 1.5, "Do piso ao centro da interface (IT 14 5.6.3: de 1,40 a 1,60 m em pé; de 0,90 a 1,20 m sentado)"), f("Area_livre", "simnao", true, "Alarme", "Mostrar no 3D a área livre de 1,0 m² à frente", "instancia")],
tipos: [G("central", "Central endereçável, até 125 a 500 dispositivos", { Equipamento: "Central", Simbolo_IT03: "al-central" }, _, [6914.85, "ORSE-SE 05/2026 11820 (central endereçável, 250 dispositivos); IOPES-ES 160673 R$ 3.534,31"]), G("central-conv", "Central convencional, 24 laços", { Equipamento: "Central", Simbolo_IT03: "al-central" }, F("cic"), [718.76, "CPOS-SP 08/2026 134791 (central de alarme); ORSE-SE 08058 R$ 496,08"]),
G("repetidor", "Painel repetidor", { Equipamento: "Repetidor", Largura: 0.2, Altura: 0.2, Profundidade: 0.06, Area_livre: false, Simbolo_IT03: "al-repetidor" }, null, null), G("bateria", "Caixa de baterias", { Equipamento: "Bateria", Largura: 0.3, Altura: 0.25, Profundidade: 0.15, Area_livre: false, Altura_montagem: 0.6, Simbolo_IT03: "al-bateria" }, null, null)],
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 1.5), ia = ha - fa * 0.55, ja;
ca.caixaR(o, 0, ia, ga * 0.42, ea, fa, ga * 0.84, 0.006, { k: 2 }); ca.caixaR(o, 0, ia + 0.003, ga * 0.92, ea - 0.006, fa - 0.006, ga * 0.16, 0.005, { k: 2 });
[0.2, 0.8].forEach(function (ka) { ca.cil(n, -ea / 2 - 0.002, ia + fa * ka - 0.014, ga * 0.84, 0.0035, 0.028, { seg: 10 }); }); ca.cilH(n, ea * 0.42, ia + fa * 0.5, ga + 0.001, 0.008, 0.003, "z", { seg: 18 }); ca.caixa(m, ea * 0.42, ia + fa * 0.5 - 0.004, ga + 0.0028, 0.0016, 0.008, 0.0006);
[-1, 1].forEach(function (ka) { for (ja = 0; ja < 6; ja++) ca.caixa(m, ka * ea / 2, ia + fa * 0.12 + ja * 0.008, ga * 0.4, 0.001, 0.003, ga * 0.45); });
if (da.Equipamento === "Bateria") { for (ja = 0; ja < 5; ja++) ca.caixa(m, 0, ia + fa * 0.2 + ja * fa * 0.05, ga + 0.0008, ea * 0.5, fa * 0.02, 0.001); aa(ca, m, "BATERIA", 0, ia + fa * 0.72, ga + 0.0008, fa * 0.09, ea * 0.8); return; }
ca.caixa(m, 0, ia + fa * 0.64, ga + 0.001, ea * 0.62, fa * 0.2, 0.002); ca.caixa("fotoluminescente", 0, ia + fa * 0.67, ga + 0.0022, ea * 0.54, fa * 0.14, 0.001);
for (ja = 0; ja < 12; ja++) ca.caixaR("borracha preta", -ea * 0.27 + (ja % 4) * ea * 0.1, ia + fa * (0.44 - Math.floor(ja / 4) * 0.1), ga + 0.0015, ea * 0.075, fa * 0.07, 0.004, 0.001);
for (ja = 0; ja < 4; ja++) ca.elipsoide(ja ? "sinalização verde" : "sinalização vermelha", ea * 0.26, ia + fa * (0.48 - ja * 0.08), ga, 0.0035, 0.0035, 0.002, { seg: 10 });
aa(ca, "sinalização vermelha", da.Equipamento === "Central" ? "ALARME DE INCÊNDIO" : "REPETIDOR", 0, ia + fa * 0.9, ga + 0.0008, fa * 0.05, ea * 0.84);
}
});
H({
id: "inc-telefone", nome: "Interfone de emergência", simbolo: "al-telefone",
descricao: "Telefone ou interfone de emergência ligado à central de segurança." + J,
avisos: ["A medida é a do interfone de parede da ficha. O interfone tem de ser compatível com a central de segurança da obra: conferir na compra."],
parametros: [f("Largura", "comprimento", 0.0893, "Dimensões"), f("Altura", "comprimento", 0.1735, "Dimensões"), f("Profundidade", "comprimento", 0.059, "Dimensões"), I("Altura_montagem", 1.2, "Do piso ao eixo")],
tipos: [G("interfone", "Interfone de parede", {}, F("ipr"), null)],
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 1.2) - fa / 2, ia, ja = -ea * 0.17, ka = ga * 0.42;
ca.caixaR(l, 0, ha, ka / 2, ea, fa, ka, 0.007, { k: 3 });
[0.8, 0.2].forEach(function (qa) { ca.caixaR(m, ja, ha + fa * qa - fa * 0.1, ka, ea * 0.44, fa * 0.2, 0.004, 0.003); });
e.tubo(ca, o, [[ja, ha + fa * 0.12, ka + ga * 0.3], [ja, ha + fa * 0.3, ka + ga * 0.46], [ja, ha + fa * 0.5, ka + ga * 0.5], [ja, ha + fa * 0.7, ka + ga * 0.46], [ja, ha + fa * 0.88, ka + ga * 0.3]], [ea * 0.17, ea * 0.13, ea * 0.115, ea * 0.13, ea * 0.17], { seg: 18, suave: 6, ex: [1, 0.62] });
[0.86, 0.14].forEach(function (qa) { ca.cilH(o, ja, ha + fa * qa, ka + ga * 0.17, ea * 0.2, ga * 0.28, "z", { seg: 26 }); });
var la = [], ma = 170; for (ia = 0; ia <= ma; ia++) { var na = ia / ma, oa = na * 2 * h * 12, pa = Math.sin(na * h); la.push([ja + ea * 0.42 * na + Math.cos(oa) * 0.0045, ha + fa * 0.03 - 0.05 * pa + Math.sin(oa) * 0.0045, ka * 0.7 + ga * 0.25 * (1 - na)]); } e.tubo(ca, m, la, 0.0013, { seg: 6 });
ca.cilH(n, ea * 0.31, ha + fa * 0.46, ka + 0.002, ea * 0.12, 0.004, "z", { seg: 26 }); ca.cilH(o, ea * 0.31, ha + fa * 0.46, ka + 0.005, ea * 0.09, 0.004, "z", { seg: 24 }); ca.elipsoide("sinalização verde", ea * 0.31, ha + fa * 0.6, ka, 0.0028, 0.0028, 0.002, { seg: 10 });
aa(ca, o, "EMERGÊNCIA", ea * 0.27, ha + fa * 0.36, ka + 0.0006, fa * 0.026, ea * 0.36);
}
});
H({
id: "inc-ilum-esp", nome: "Balizamento, farol duplo e central de iluminação de emergência (IT 13 CBMMG)", categoria: "luminaria", simbolo: "ilum-baliza",
descricao: "Luminária de balizamento com o sentido da saída, bloco autônomo com dois faróis e central de baterias. A luminária comum continua na família Luminária de emergência." + J,
parametros: [f("Modelo_luz", "texto", "balizamento", "Iluminação", "balizamento, farol ou central"), f("Codigo_simbolo", "texto", "S2", "Iluminação", "Pictograma da IT 15 no balizamento"), f("Largura", "comprimento", 0.3, "Dimensões"), f("Altura", "comprimento", 0.15, "Dimensões"), f("Profundidade", "comprimento", 0.05, "Dimensões"), I("Altura_montagem", 2.2, "Do piso à base da peça"), f("Fluxo_lm", "numero", 0, "Iluminação", "Fluxo luminoso da ficha (lm)"), f("Autonomia_h", "numero", 0, "Iluminação", "Autonomia da ficha, em horas"), f("Potencia_W", "numero", 0, "Iluminação", "Potência da ficha (W)"), f("Bateria", "texto", "", "Iluminação", "Bateria da ficha"), f("Tensao", "texto", "", "Iluminação", "Tensão de alimentação da ficha"), f("Angulo_farol", "numero", 25, "Iluminação", "Abertura de cada farol para o lado, em graus (a ficha permite 120°)", "instancia")],
tipos: [G("baliza-s2", "Balizamento com seta (S2)", { Modelo_luz: "balizamento", Codigo_simbolo: "S2", Largura: 0.26, Altura: 0.205, Profundidade: 0.031, Potencia_W: 3, Tensao: "24 V" }, F("slim"), null), G("baliza-s12", "Balizamento SAÍDA (S12)", { Modelo_luz: "balizamento", Codigo_simbolo: "S12", Largura: 0.26, Altura: 0.205, Profundidade: 0.031, Potencia_W: 3, Tensao: "24 V" }, F("slim"), null),
G("farol", "Bloco com dois faróis, 1.200 lm", { Modelo_luz: "farol", Largura: 0.275, Altura: 0.26, Profundidade: 0.07, Altura_montagem: 2.3, Fluxo_lm: 1200, Autonomia_h: 4, Potencia_W: 3, Bateria: "6 V 4,5 Ah", Tensao: "100 a 240 V", Simbolo_IT03: "ilum-farol" }, F("bla12"), null), G("farol-2200", "Bloco com dois faróis, 2.200 lm", { Modelo_luz: "farol", Largura: 0.275, Altura: 0.26, Profundidade: 0.07, Altura_montagem: 2.3, Fluxo_lm: 2200, Autonomia_h: 2, Potencia_W: 3, Bateria: "6 V 4,5 Ah", Tensao: "100 a 240 V", Simbolo_IT03: "ilum-farol" }, F("bla22"), null),
G("central", "Central de iluminação, 1.000 W em 24 V", { Modelo_luz: "central", Largura: 0.227, Altura: 0.252, Profundidade: 0.11, Altura_montagem: 1.3, Potencia_W: 1000, Tensao: "100 a 240 V; saída 12 ou 24 V", Simbolo_IT03: "ilum-central" }, F("lume"), null)],
quant: "Iluminação de emergência",
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 2.2);
if (da.Modelo_luz === "farol") {
var ia = fa * 0.6, ja = Math.min(ea * 0.2, fa * 0.2), ka = ha + ia + (fa - ia) - ja, la = y(x(da.Angulo_farol, 25), -60, 60), ma, na;
ca.caixaR(m, 0, ha + 0.004, 0.003, ea * 0.95, ia - 0.008, 0.006, 0.003); ca.caixaR(o, 0, ha, 0.006 + (ga - 0.006) / 2, ea, ia, ga - 0.006, 0.012, { k: 4 });
for (ma = 0; ma < 7; ma++) ca.caixa(m, ea * 0.25, ha + ia * 0.22 + ma * ia * 0.055, ga + 0.0004, ea * 0.3, ia * 0.02, 0.0008);
ca.caixaR(o, -ea * 0.24, ha + ia * 0.2, ga, ea * 0.32, ia * 0.34, 0.004, 0.002); ca.cilH("sinalização vermelha", -ea * 0.32, ha + ia * 0.37, ga + 0.004, 0.006, 0.005, "z", { seg: 18 }); ["sinalização verde", "sinalização vermelha"].forEach(function (wa, xa) { ca.elipsoide(wa, -ea * (0.24 - xa * 0.07), ha + ia * 0.37, ga + 0.002, 0.003, 0.003, 0.002, { seg: 10 }); });
aa(ca, m, "TESTE", -ea * 0.24, ha + ia * 0.24, ga + 0.0024, ia * 0.045, ea * 0.2);
[-1, 1].forEach(function (wa) {
ca.cil(m, wa * ea * 0.27, ha + ia - 0.004, ga * 0.5, 0.014, ka - ja * 0.75 - ha - ia + 0.01, { seg: 16 }); ca.elipsoide(m, wa * ea * 0.27, ka - ja * 0.8, ga * 0.5, 0.017, 0.014, 0.017, { seg: 16 });
ca.grupo(wa * ea * 0.27, ka, ga * 0.5, wa * la, function (xa) {
xa.torno(o, 0, 0, -ga * 0.34, [[ja * 0.5, 0], [ja * 0.78, ga * 0.1], [ja * 0.94, ga * 0.34], [ja, ga * 0.46], [ja, ga * 0.62], [ja * 0.9, ga * 0.68]], { seg: 36, rotX: 90 }); xa.cilH(n, 0, 0, ga * 0.33, ja * 0.88, 0.003, "z", { seg: 34 });
for (ma = 0; ma < 19; ma++) { na = ma === 0 ? [0, 0] : (ma < 7 ? [Math.cos(ma * h / 3) * ja * 0.34, Math.sin(ma * h / 3) * ja * 0.34] : [Math.cos(ma * h / 6) * ja * 0.66, Math.sin(ma * h / 6) * ja * 0.66]); xa.elipsoide("fotoluminescente", na[0], na[1], ga * 0.33 + 0.002, ja * 0.085, ja * 0.085, 0.003, { seg: 10 }); }
for (ma = 0; ma < 5; ma++) xa.caixa(m, (ma - 2) * ja * 0.24, -ja * 0.32, -ga * 0.36, ja * 0.07, ja * 0.64, ga * 0.08);
});
});
return;
}
if (da.Modelo_luz === "central") { ca.caixaR(o, 0, ha, ga * 0.42, ea, fa, ga * 0.84, 0.006, { k: 2 }); ca.caixaR(o, 0, ha + 0.003, ga * 0.92, ea - 0.006, fa - 0.006, ga * 0.16, 0.006, { k: 2 }); for (var oa = 0; oa < 7; oa++) ca.caixa(m, 0, ha + fa * 0.12 + oa * fa * 0.035, ga + 0.0008, ea * 0.6, fa * 0.014, 0.001);
["REDE", "CARGA", "FALHA"].forEach(function (wa, xa) { ca.elipsoide(xa === 2 ? "sinalização vermelha" : "sinalização verde", (xa - 1) * ea * 0.24, ha + fa * 0.56, ga, 0.0035, 0.0035, 0.002, { seg: 10 }); aa(ca, m, wa, (xa - 1) * ea * 0.24, ha + fa * 0.48, ga + 0.0008, fa * 0.032, ea * 0.2); }); aa(ca, m, "ILUMINAÇÃO", 0, ha + fa * 0.8, ga + 0.0008, fa * 0.05, ea * 0.8); aa(ca, m, "DE EMERGÊNCIA", 0, ha + fa * 0.71, ga + 0.0008, fa * 0.05, ea * 0.8); return; }
var pa = d.placa(da.Codigo_simbolo) ? da.Codigo_simbolo : "S2", qa = d.placa(pa), ra = qa.forma === "ret" ? qa.prop : 1, sa = Math.max(Math.min(0.045, fa * 0.24), fa - ea / ra), ta = Math.min(ea, (fa - sa) * ra), ua = ta / ra, va = Math.max(0.004, ga * 0.2);
ca.caixaR(o, 0, ha + fa - sa, ga / 2, ea, sa, ga, 0.006, { k: 3 }); ca.caixa("fotoluminescente", 0, ha + fa - sa - 0.001, ga * 0.5, ea * 0.9, 0.002, va); ca.elipsoide("sinalização verde", ea * 0.42, ha + fa - sa * 0.5, ga, 0.003, 0.003, 0.002, { seg: 10 }); ca.cilH(m, ea * 0.36, ha + fa - sa * 0.5, ga, 0.004, 0.002, "z", { seg: 14 });
ca.caixa(s, 0, ha + fa - sa - ua, ga * 0.5 - va * 0.3, ta, ua, va * 0.6); L(ca, 0, ha + fa - sa - ua, ga * 0.5, function () { K(ca, pa, ta, ua, 0, 0, 0, {}); });
}
});
H({
id: "inc-compart", nome: "Selo corta-fogo e dâmper", simbolo: "damper-cf",
descricao: "Selagem corta-fogo da passagem de tubos e cabos (shaft e parede de compartimentação) e dâmper corta-fogo do duto." + " Origem no piso, na face da parede, no eixo da passagem.",
parametros: [f("Peca", "texto", "selo", "Compartimentação", "selo ou damper"), f("Tempo_fogo", "texto", j, "Compartimentação", "Tempo de resistência ao fogo do laudo do produto"), f("Largura", "comprimento", 0.4, "Dimensões"), f("Altura", "comprimento", 0.3, "Dimensões"), f("Profundidade", "comprimento", 0.15, "Dimensões", "Selo: espessura da parede"), f("Tubos", "inteiro", 3, "Compartimentação", "Selo: tubos que passam (0 a 6)", "instancia"), f("Eletrocalha", "simnao", true, "Compartimentação", "Selo: passa uma eletrocalha com cabos", "instancia"), f("Espessura_placa", "comprimento", 0.05, "Dimensões", "Selo: placa de lã de rocha em cada face"), I("Altura_montagem", 2.4, "Do piso ao eixo da passagem")],
tipos: [G("selo-40x30", "Selo corta-fogo 40 × 30 cm", { Peca: "selo", Simbolo_IT03: "shaft" }, F("cp670"), null), G("damper-45x35", "Dâmper corta-fogo 45 × 35 cm", { Peca: "damper", Largura: 0.45, Altura: 0.35, Profundidade: 0.3, Simbolo_IT03: "damper-cf" }, "SCO-RJ 09/2026, descrição do AP 09.25.0005 (35 × 45 cm)", [1229.71, "SCO-RJ 09/2026 AP 09.25.0005 (dâmper corta-fogo 35 × 45 cm)"])],
gerar: function (ca, da) {
var ea = da.Largura, fa = da.Altura, ga = da.Profundidade, ha = x(da.Altura_montagem, 2.4), ia = ha - fa / 2, ja;
if (da.Peca === "selo") {
var ka = Math.min(x(da.Espessura_placa, 0.05), ga / 2), la = y(Math.round(x(da.Tubos, 3)), 0, 6), ma = !!da.Eletrocalha, na = ma ? ia + fa * 0.3 : ha, oa;
[0, -ga].forEach(function (ta, ua) {
var va = ua ? 1 : -1, wa = ta + va * ka / 2; ca.caixa(o, 0, ia, wa, ea, fa, ka); var xa = ta - va * 0.002;
[-1, 1].forEach(function (ya) { ca.caixaR("sinalização vermelha", ya * (ea / 2 + 0.004), ia - 0.012, xa, 0.024, fa + 0.024, 0.008, 0.003); ca.caixaR("sinalização vermelha", 0, ha + ya * (fa / 2 + 0.004) - 0.012, xa, ea, 0.024, 0.008, 0.003); });
});
for (oa = 0; oa < la; oa++) {
var pa = la === 1 ? 0 : (oa / (la - 1) - 0.5) * ea * 0.7, qa = Math.min([0.05, 0.0375, 0.025][oa % 3], ea * 0.7 / Math.max(1, la) * 0.42, fa * 0.2);
ca.cilH(o, pa, na, -ga / 2, qa, ga + 0.36, "z", { seg: 26 }); ca.cilH(r, pa, na, 0.017, qa + 0.013, 0.034, "z", { seg: 30 }); ca.cilH("sinalização vermelha", pa, na, 0.0345, qa + 0.008, 0.002, "z", { seg: 30 });
[45, 135, 225, 315].forEach(function (ta) { var ua = ta * h / 180; ca.caixa(r, pa + Math.cos(ua) * (qa + 0.022), na + Math.sin(ua) * (qa + 0.022) - 0.008, 0.002, 0.018, 0.016, 0.003); ca.cilH(n, pa + Math.cos(ua) * (qa + 0.024), na + Math.sin(ua) * (qa + 0.024), 0.005, 0.004, 0.004, "z", { seg: 6 }); });
}
if (ma) {
var ra = ea * 0.62, sa = ia + fa * 0.64; ca.caixa(r, 0, sa, -ga / 2, ra, 0.0015, ga + 0.36); [-1, 1].forEach(function (ta) { ca.caixa(r, ta * ra / 2, sa, -ga / 2, 0.0015, fa * 0.17, ga + 0.36); });
for (oa = 0; oa < 11; oa++) ca.cilH([m, o, "tecido azul", l][oa % 4], (oa - 5) * ra * 0.082, sa + 0.011 + (oa % 2) * 0.006, -ga / 2, 0.009, ga + 0.36, "z", { seg: 12 });
ca.caixaR("sinalização vermelha", 0, sa - 0.01, 0.003, ra + 0.03, fa * 0.2, 0.006, 0.003);
}
ca.caixaR(o, ea / 2 + 0.085, ha - 0.03, 0.001, 0.11, 0.06, 0.002, 0.001); aa(ca, "sinalização vermelha", "SELAGEM", ea / 2 + 0.085, ha + 0.004, 0.0026, 0.014, 0.1); aa(ca, "sinalização vermelha", "CORTA-FOGO", ea / 2 + 0.085, ha - 0.018, 0.0026, 0.012, 0.1);
return;
}
[-1, 1].forEach(function (ta) { ca.caixa(r, ta * ea / 2, ia, ga / 2, 0.012, fa, ga); }); ca.caixa(r, 0, ia, ga / 2, ea, 0.012, ga); ca.caixa(r, 0, ia + fa - 0.012, ga / 2, ea, 0.012, ga);
for (ja = 0; ja < 3; ja++) ca.caixa(r, 0, ia + fa * (0.2 + ja * 0.3) - 0.003, ga / 2, ea - 0.03, 0.006, fa * 0.29, { rotX: 55 });
ca.caixaR("sinalização vermelha", ea / 2 + 0.05, ha - 0.06, ga / 2, 0.08, 0.12, 0.12, 0.006); ca.cilH(q, ea / 2 + 0.005, ha, ga / 2, 0.01, 0.06, "x", { seg: 12 });
}
});
H({
id: "inc-glp", nome: "Central de GLP com cilindros P-45", simbolo: "glp",
descricao: "Central de GLP com cilindros P-45 em abrigo de alvenaria e portão de tela. Origem no piso, no meio do fundo; a frente aponta para +Z. Afastamentos e quantidade pela IT do CBMMG para GLP, que não foi lida: a conferência marca como pendente.",
parametros: [f("Cilindros", "inteiro", 4, "GLP", "Cilindros P-45, em duas filas quando passa de 3"), f("Altura", "comprimento", 1.8, "Dimensões", "Altura do abrigo"), f("Profundidade", "comprimento", 1.1, "Dimensões"), f("Largura", "comprimento", 0, "Dimensões", "0 = calculada pelos cilindros"), f("Abrigo", "simnao", true, "GLP", "Abrigo de alvenaria com portão")],
tipos: [G("p45x2", "2 cilindros P-45", { Cilindros: 2, Profundidade: 0.7 }, F("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null), G("p45x4", "4 cilindros P-45", { Cilindros: 4 }, F("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null), G("p45x6", "6 cilindros P-45", { Cilindros: 6 }, F("p45", "afastamentos e abrigo pela IT de GLP do CBMMG (não lida)"), null)],
gerar: function (ca, da) {
var ea = Math.max(1, Math.round(x(da.Cilindros, 4))), fa = ea > 3 ? 2 : 1, ga = Math.ceil(ea / fa), ha = 0.373, ia = 1.232, ja = da.Profundidade, ka = da.Altura, la = x(da.Largura, 0) || ga * (ha + 0.08) + 0.4, ma, na = 0.14; da.Largura = la;
for (ma = 0; ma < ea; ma++) {
var oa = (ma % ga - (ga - 1) / 2) * (ha + 0.08), pa = (da.Abrigo ? na : 0.05) + ha / 2 + 0.06 + Math.floor(ma / ga) * (ha + 0.06), qa = ha / 2;
ca.torno("alumínio fundido", oa, 0.06, pa, [[qa * 0.8, 0], [qa, 0.07], [qa, ia * 0.72], [qa * 0.86, ia * 0.82], [qa * 0.3, ia * 0.88]], { seg: 24 }); ca.torno("alumínio fundido", oa, 0.06 + ia * 0.86, pa, [[qa * 0.5, 0], [qa * 0.5, ia * 0.12]], { seg: 20, aberto: true }); ca.cil(q, oa, 0.06 + ia * 0.88, pa, 0.018, 0.07, { seg: 12 }); ca.torno(r, oa, 0, pa, [[qa * 0.82, 0], [qa * 0.82, 0.08]], { seg: 20, aberto: true });
}
ca.cilH("polietileno amarelo", 0, ia + 0.2, (da.Abrigo ? na : 0) + 0.05, 0.014, la - 0.4, "x", { seg: 12 });
if (da.Abrigo) {
ca.caixa(t, 0, 0, na / 2, la + 2 * na, ka, na); [-1, 1].forEach(function (ra) { ca.caixa(t, ra * (la / 2 + na / 2), 0, na + ja / 2, na, ka, ja); }); ca.caixa(t, 0, ka, (ja + na) / 2 + 0.05, la + 2 * na + 0.1, 0.08, ja + na + 0.1);
[-1, 1].forEach(function (ra) { var sa = la / 2 - 0.01, ta = ra * la / 4, ua = na + ja - 0.02, va; ca.caixa(r, ta, 0.08, ua, sa, 0.04, 0.03); ca.caixa(r, ta, ka - 0.12, ua, sa, 0.04, 0.03); [-1, 1].forEach(function (wa) { ca.caixa(r, ta + wa * (sa / 2 - 0.02), 0.08, ua, 0.04, ka - 0.16, 0.03); }); for (va = 1; va < 8; va++) { ca.caixa(r, ta - sa / 2 + sa * va / 8, 0.1, ua, 0.006, ka - 0.2, 0.006); } for (va = 1; va < 12; va++) ca.caixa(r, ta, 0.1 + (ka - 0.2) * va / 12, ua, sa, 0.006, 0.006); });
L(ca, 0, ka * 0.55, na + ja - 0.004, function () { K(ca, "A2", 0.27, 0.27 * Math.sqrt(3) / 2, -la * 0.24, 0, 0, {}); K(ca, "P1", 0.25, 0.25, la * 0.24, 0, 0, {}); });
}
}
});
H({
id: "inc-viatura", nome: "Acesso de viatura do Bombeiro (marca no piso)", simbolo: "viatura",
descricao: "Marca no piso da faixa de estacionamento e do acesso da viatura do Bombeiro. As medidas mínimas são da IT de acesso de viatura, que não foi lida: ajuste no projeto; a conferência marca como pendente. Origem no centro da faixa.",
parametros: [f("Largura", "comprimento", 6, "Dimensões", "Largura da faixa", "instancia"), f("Comprimento", "comprimento", 8, "Dimensões", "Comprimento da faixa", "instancia")],
tipos: [G("faixa", "Faixa da viatura", {}, null, null)],
gerar: function (ca, da) {
var ea = da.Comprimento, fa = da.Largura, ga = 0.1, ha, ia = Math.max(3, Math.round(ea / 1)); ca.caixa("sinalização amarela", 0, 0, -fa / 2 + ga / 2, ea, 0.004, ga); ca.caixa("sinalização amarela", 0, 0, fa / 2 - ga / 2, ea, 0.004, ga); [-1, 1].forEach(function (la) { ca.caixa("sinalização amarela", la * (ea / 2 - ga / 2), 0, 0, ga, 0.004, fa - 2 * ga); });
for (ha = 0; ha < ia; ha++) ca.caixa("sinalização amarela", -ea / 2 + (ha + 0.5) * ea / ia, 0, fa * 0.38, 0.1, 0.0035, fa * 0.18, { rotY: 45 });
var ja = [], ka = []; ["ACESSO DE VIATURA", "BOMBEIROS"].forEach(function (la, ma) { d.tracosTexto(0, 0, fa * 0.13, la, ea * 0.86).forEach(function (na) { d.pontos(na).forEach(function (oa) { var pa = ja.length / 3, qa; oa.forEach(function (sa) { ja.push(sa[0], 0.005, (ma ? fa * 0.2 : -fa * 0.05) - sa[1]); }); for (qa = 1; qa + 1 < oa.length; qa++) { var ra = (oa[qa][0] - oa[0][0]) * (oa[qa + 1][1] - oa[0][1]) - (oa[qa][1] - oa[0][1]) * (oa[qa + 1][0] - oa[0][0]); if (ra >= 0) ka.push(pa, pa + qa, pa + qa + 1); else ka.push(pa, pa + qa + 1, pa + qa); } }); }); }); ca._add("sinalização amarela", ja, ka, { aberta: true, volume: 0 });
}
});
H({
id: "inc-vga", nome: "Válvula de governo e alarme dos chuveiros automáticos", simbolo: "spk-vga",
descricao: "Conjunto da válvula de governo e alarme (VGA) dos chuveiros automáticos, com gongo hidráulico e manômetros. O bico de sprinkler continua na família do hidrossanitário." + J,
parametros: [f("Diametro_tubo", "comprimento", 0.1143, "Dimensões", "Diâmetro externo da coluna"), f("Altura", "comprimento", 1.8, "Dimensões", "Altura do conjunto"), f("Afastamento", "comprimento", 0.32, "Dimensões", "Da parede ao eixo da coluna"), f("Dreno", "texto", "2 pol", "Chuveiros automáticos", "Dreno principal")],
tipos: [G("vga-100", "VGA DN 100", {}, null, null), G("vga-150", "VGA DN 150", { Diametro_tubo: 0.1683, Altura: 2, Afastamento: 0.36 }, null, null)],
gerar: function (ca, da) {
var ea = da.Diametro_tubo / 2, fa = da.Altura, ga = x(da.Afastamento, 0.32), ha = "sinalização vermelha", ia = ea * 2, ja = 0.024, ka;
function la(Aa) { ca.cil(ha, 0, Aa - ja, ga, ia, ja, { seg: 36 }); ca.cil(ha, 0, Aa, ga, ia, ja, { seg: 36 }); U(ca, r, 0, Aa - ja - 0.012, ga, 8, ia * 0.83, 0.009, 2 * ja + 0.024); }
var ma = fa * 0.2, na = ma + ea * 4.2, oa = na + ea * 5.2; ca.cil(ha, 0, 0, ga, ea, ma, { seg: 30 }); ca.cil(ha, 0, oa, ga, ea, fa - oa, { seg: 30 }); la(ma); la(na); la(oa);
var pa = (ma + na) / 2; ca.torno(ha, 0, ma + ja, ga, [[ea * 1.1, 0], [ea * 1.35, (pa - ma) * 0.5], [ea * 1.35, (pa - ma) * 1.3], [ea * 1.1, na - ma - 2 * ja]], { seg: 30 }); ca.cilH(ha, 0, pa, ga + ea * 1.6, ea * 1.1, ea * 1.2, "z", { seg: 28 }); ca.cilH(ha, 0, pa, ga + ea * 2.25, ea * 1.45, ja, "z", { seg: 28 }); U(ca, r, 0, pa, ga + ea * 2.25 + ja * 0.7, 8, ea * 1.24, 0.008, 0.02, "z");
[-1, 1].forEach(function (Aa) { ca.caixa(ha, Aa * ea * 0.62, pa - 0.012, ga + ea * 3.1, 0.016, 0.024, ea * 1.7); }); ca.cilH(ha, 0, pa, ga + ea * 3.95, ea * 0.8, 0.02, "z", { seg: 22 }); ca.cilH(n, 0, pa, ga + ea * 3.9, 0.012, ea * 3.2, "z", { seg: 14 });
var qa = ga + ea * 4.25, ra = ea * 2; ca.empilhar(0, pa, qa, 0); try { ca.torno(ha, 0, 0, 0, [[ra, -0.011], [ra + 0.011, 0], [ra, 0.011], [ra - 0.011, 0], [ra, -0.011]], { seg: 40, rotX: 90 }); [0, 60, 120].forEach(function (Aa) { ca.cilH(ha, 0, 0, 0, 0.009, 2 * ra, "x", { seg: 10, rotZ: Aa }); }); } finally { ca.desempilhar(); }
[0, 60, 120].forEach(function (Aa) { var Ba = Aa * h / 180; e.tubo(ca, ha, [[-Math.cos(Ba) * ra, pa - Math.sin(Ba) * ra, qa], [Math.cos(Ba) * ra, pa + Math.sin(Ba) * ra, qa]], 0.008, { seg: 10 }); });
var sa = (na + oa) / 2; ca.torno(ha, 0, na + ja, ga, [[ea * 1.15, 0], [ea * 1.7, (sa - na) * 0.45], [ea * 1.85, sa - na - ja], [ea * 1.6, (sa - na) * 1.45], [ea * 1.12, oa - na - 2 * ja]], { seg: 34 });
ca.cilH(ha, 0, sa, ga + ea * 1.75, ea * 1.25, ea * 0.9, "z", { seg: 30 }); ca.cilH(ha, 0, sa, ga + ea * 2.25, ea * 1.55, 0.022, "z", { seg: 32 }); ca.elipsoide(ha, 0, sa, ga + ea * 2.32, ea * 1.05, ea * 1.05, ea * 0.28, { seg: 26 }); U(ca, r, 0, sa, ga + ea * 2.32, 8, ea * 1.36, 0.009, 0.022, "z");
aa(ca, o, "ALARME", 0, sa - ea * 0.16, ga + ea * 2.32 + ea * 0.285, ea * 0.34, ea * 1.6);
function ta(Aa, Ba) { ca.cilH(q, Ba * (ea * 1.7 + 0.03), Aa, ga, 0.009, 0.1, "x", { seg: 12 }); var Ca = Ba * (ea * 1.7 + 0.085); ca.cil(q, Ca, Aa, ga, 0.009, 0.06, { seg: 12 }); ca.caixaR(q, Ca, Aa + 0.02, ga, 0.028, 0.022, 0.028, 0.004); var Da = Aa + 0.115; ca.cilH(m, Ca, Da, ga, 0.052, 0.03, "z", { seg: 32 }); ca.cilH(o, Ca, Da, ga + 0.0156, 0.046, 0.002, "z", { seg: 32 }); for (var Ea = -45; Ea <= 225; Ea += 30) { var Fa = Ea * h / 180; ca.caixa(m, Ca + Math.cos(Fa) * 0.038, Da + Math.sin(Fa) * 0.038 - 0.001, ga + 0.0172, 0.009, 0.002, 0.0008, { rotZ: Ea }); } ca.caixa(l, Ca + 0.008, Da + 0.008, ga + 0.0178, 0.032, 0.002, 0.0008, { rotZ: 45 }); }
ta(na + ea * 1.1, 1); ta(oa + ea * 1.2, 1);
var ua = -(ea * 1.85 + 0.16), va = na + ea * 1.2; e.tubo(ca, ha, [[-ea * 1.3, va, ga], [ua + 0.05, va, ga], [ua + 0.015, va - 0.015, ga], [ua, va - 0.05, ga], [ua, 0.02, ga]], 0.030, { seg: 16, reto: true }); ca.cilH(q, ua + 0.085, va, ga, 0.042, 0.09, "x", { seg: 20 }); ca.cilH(q, ua + 0.085, va, ga + 0.06, 0.018, 0.07, "z", { seg: 14 }); ca.cilH(ha, ua + 0.085, va, ga + 0.1, 0.05, 0.012, "z", { seg: 24 });
var wa = -(ea * 1.85 + 0.3), xa = sa + 0.05; e.tubo(ca, q, [[-ea * 1.4, sa, ga], [wa, sa, ga], [wa, xa + 0.02, ga]], 0.0105, { seg: 12, reto: true }); ca.elipsoide(q, wa, sa, ga, 0.017, 0.017, 0.017, { seg: 12 });
ca.torno(ha, wa, xa, ga, [[0.02, 0], [0.062, 0.02], [0.07, 0.05], [0.07, 0.2], [0.062, 0.23], [0.02, 0.25]], { seg: 28 }); var ya = xa + 0.25; ca.cil(q, wa, ya, ga, 0.0105, 0.12, { seg: 12 }); ca.caixaR("alumínio fundido", wa - 0.05, ya + 0.04, ga, 0.075, 0.09, 0.06, 0.006); ca.cilH(m, wa - 0.05, ya + 0.03, ga, 0.012, 0.02, "z", { seg: 10 }); aa(ca, m, "PRESSOSTATO", wa - 0.05, ya + 0.08, ga + 0.0308, 0.009, 0.068);
var za = ya + 0.24; e.tubo(ca, q, [[wa, ya + 0.12, ga], [wa, za - 0.02, ga], [wa, za, ga - 0.02], [wa, za, 0.03]], 0.0105, { seg: 12, reto: true });
ca.cilH(ha, wa, za, 0.012, 0.05, 0.024, "z", { seg: 24 }); ca.torno(ha, wa, za, 0.03, [[0.115, 0], [0.12, 0.012], [0.108, 0.034], [0.07, 0.048], [0.02, 0.052]], { seg: 40, rotX: 90 }); ca.cilH(n, wa, za, 0.086, 0.012, 0.012, "z", { seg: 14 }); aa(ca, o, "INCÊNDIO", wa, za - 0.055, 0.0785, 0.018, 0.1);
}
});
H({
id: "inc-antipanico", nome: "Barra antipânico (peça avulsa)", simbolo: "antipanico",
descricao: "Barra antipânico para pôr em porta que já existe no projeto. A porta corta-fogo da biblioteca já tem o tipo com barra. Origem no piso, na face da folha, no centro da largura.",
parametros: [f("Largura", "comprimento", 0.8, "Dimensões", "Comprimento da barra"), I("Altura_montagem", 1.0, "Do piso ao eixo da barra (NBR 11785 não lida: conferir)")],
tipos: [G("barra-80", "Barra simples 80 cm", { Largura: 0.8 }, null, [1300.15, "ORSE-SE 05/2026 09736 (barra antipânico)"]), G("barra-100", "Barra simples 100 cm", { Largura: 1 }, null, [1300.15, "ORSE-SE 05/2026 09736 (barra antipânico)"])],
gerar: function (ca, da) {
var ea = da.Largura, fa = x(da.Altura_montagem, 1); [-1, 1].forEach(function (ga) { ca.caixaR("metal preto", ga * (ea / 2 - 0.04), fa - 0.09, 0.03, 0.07, 0.18, 0.06, 0.008, { k: 2 }); ca.caixaR("metal preto", ga * (ea / 2 - 0.06), fa - 0.015, 0.075, 0.03, 0.03, 0.05, 0.005); }); ca.cilH(n, 0, fa, 0.1, 0.016, ea - 0.06, "x", { seg: 20 });
}
});
c.registrar();
var ba = { IDS: i, MATERIAIS: w, DATA_PRECO: g, placa3d: K, escrita: aa };
a.FamiliasIncSis = ba;
if (typeof module !== "undefined" && module.exports) module.exports = ba;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
