/*RA:a5f067f6abe7d57713511be59a3204db:e2ab5448e0ac8aa4f6d9821a319a6bc1*/
(function (a) {
"use strict";
function b(Oa, Pa) {
if (a[Oa]) return a[Oa];
if (typeof require === "function") { try { return require(Pa); } catch (Qa) {} }
return null;
}
function c() { return b("AcoVento", "./acovento.js"); }
function d() { return b("AcoIsopletas", "./acoisopletas.js"); }
function e() { return b("PerfisAco", "./perfisaco.js"); }
function f() { return a.AcoCatalogoInd || null; }
function g(Oa, Pa) { if (Oa == null || Oa === "") return Pa; var Qa = Number(String(Oa).replace(",", ".")); return isFinite(Qa) ? Qa : Pa; }
function h(Oa) { return typeof Oa === "number" && isFinite(Oa); }
function i(Oa) { return Oa == null ? Oa : JSON.parse(JSON.stringify(Oa)); }
function j(Oa) { return Array.isArray(Oa) ? Oa : []; }
function k(Oa) { return Math.round(Oa * 10) / 10; }
function l(Oa) { return Math.round(Oa * 100) / 100; }
function m(Oa) { return Math.round(Oa * 1000) / 1000; }
function n(Oa) { return Math.round(Oa * 1e4) / 1e4; }
var o = "−";
function p(Oa, Pa) {
if (!h(Oa)) return "—";
Pa = Pa == null ? 2 : Pa;
var Qa = Math.abs(Oa).toFixed(Pa), Ra = Qa.split("."), Sa = Ra[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
return (Oa < 0 && Number(Qa) !== 0 ? o : "") + Sa + (Pa ? "," + Ra[1] : "");
}
function q(Oa, Pa, Qa, Ra) { return { rotulo: Oa, formula: Pa || "", valor: Qa, extra: Ra || "" }; }
var r = Math.PI, s = 9.81, t = 7850, u = 77.0;
var v = {
api650: { id: "API 650", titulo: "Welded Tanks for Oil Storage", edicao: "14ª ed. (ago/2025)", usada: "fórmulas conferidas no texto oficial da 11ª ed. (2007, adendo 3 de 2011, incorporado ao 49 CFR 195) — conferir na 14ª", fonte: "https://law.resource.org/pub/us/cfr/ibr/002/api.650.2007.pdf", conferir: true },
nbr7821: { id: "ABNT NBR 7821", titulo: "Tanques soldados para armazenamento de petróleo e derivados", edicao: "04/1983, confirmada em 01/2022 (catálogo ABNT, fonte secundária)", usada: "referência (o cálculo segue a API 650, de que ela deriva)", conferir: true },
awwaD100: { id: "AWWA D100", titulo: "Welded Carbon Steel Tanks for Water Storage", edicao: "D100-21", usada: "referência para reservatório de água (soldado) e tanque elevado", conferir: true },
awwaD103: { id: "AWWA D103", titulo: "Factory-Coated Bolted Carbon Steel Tanks for Water Storage", edicao: "D103-19", usada: "referência (tanque aparafusado — não calculado aqui)", conferir: true },
nbr6123: { id: "ABNT NBR 6123", titulo: "Forças devidas ao vento em edificações", edicao: "2023 (versão corrigida 2025)", usada: "1988 (único texto na biblioteca; mapa de isopletas igual na 2023) — S3 da edição escolhida no tanque; S1 e S2 de 1988, com os mesmos valores na 2023; Ca do cilindro (Tabela 10) de 1988, a conferir na 2023", conferir: true },
nbr15421: { id: "ABNT NBR 15421", titulo: "Projeto de estruturas resistentes a sismos — Procedimento", edicao: "05/2023", usada: "zona sísmica informada; zona 0 sem requisito sísmico (texto de 2006 — conferir na 2023); a edição de 2006 excluía tanques do escopo (API 650, Anexo E)", conferir: true },
nbr8800: { id: "ABNT NBR 8800", titulo: "Projeto de estruturas de aço e de estruturas mistas de aço e concreto", edicao: "2024 (errata 2025)", usada: "2008 nas expressões de compressão e tração (caibros, coluna, torre)", conferir: false },
nr12: { id: "NR-12", titulo: "Segurança no trabalho em máquinas e equipamentos — Anexo III (meios de acesso)", edicao: "texto atualizado 2025 (biblioteca)", usada: "escada de marinheiro, gaiola, plataforma e guarda-corpo", conferir: true },
nr13: { id: "NR-13", titulo: "Caldeiras, vasos de pressão, tubulações e tanques metálicos de armazenamento", edicao: "texto atualizado 2023 (biblioteca); tanques desde 04/07/2026 (Portaria MTP 1.846/2022, art. 3º)", usada: "aviso: tanque de fluido inflamável/combustível com Ø externo > 3 m e > 20.000 L entra na NR-13 (inspeção e pós-construção; 13.7.2.1 manda seguir o código de construção)", conferir: true },
nr20: { id: "NR-20", titulo: "Segurança e saúde no trabalho com inflamáveis e combustíveis", edicao: "texto atualizado 2025 (biblioteca)", usada: "aviso para produto inflamável — não verificado aqui", conferir: true },
nbr17505: { id: "ABNT NBR 17505", titulo: "Armazenamento de líquidos inflamáveis e combustíveis (partes 1 a 7)", edicao: "parte 2: 2026 (publ. 25/08/2026); parte 7: 2024; partes 1, 3, 5 e 6: 2013/2015", usada: "aviso para produto inflamável/combustível — não verificado aqui", conferir: true },
zick: { id: "Zick (1951)", titulo: "Stresses in large horizontal cylindrical pressure vessels on two saddle supports (Welding Journal)", edicao: "1951 (reproduzido em ASME VIII-2, 4.15, e no Pressure Vessel Handbook)", usada: "tensões nas selas", conferir: true }
};
var w = {
"ASTM A283 Gr.C": { fy: 205, fu: 380, grupo: "I", tmax: 25, fonte: "ASTM A283/A283M (Grade C: 30 ksi / 55 ksi)" },
"ASTM A285 Gr.C": { fy: 205, fu: 380, grupo: "I", tmax: 25, fonte: "ASTM A285/A285M (Grade C: 30 ksi / 55 ksi)" },
"ASTM A36": { fy: 250, fu: 400, grupo: "II", tmax: 40, fonte: "ASTM A36/A36M (36 ksi / 58 ksi)" },
"ASTM A516 Gr.70": { fy: 260, fu: 485, grupo: "IV", tmax: 40, fonte: "ASTM A516/A516M (Grade 70: 38 ksi / 70 ksi); API 650, Tabela 4-4a: A516M-485 laminado = Grupo IV" }
};
function x(Oa) {
var Pa = w[Oa], Qa = f(), Ra = null;
try { Ra = Qa && Qa.fyFu ? Qa.fyFu(Oa) : null; } catch (Sa) { Ra = null; }
if (Ra && h(Ra.fy) && h(Ra.fu) && Pa) return { id: Oa, fy: Ra.fy, fu: Ra.fu, grupo: Pa.grupo, tmax: Pa.tmax, fonte: Ra.fonte || Pa.fonte, catalogo: true };
return Pa ? { id: Oa, fy: Pa.fy, fu: Pa.fu, grupo: Pa.grupo, tmax: Pa.tmax, fonte: Pa.fonte } : null;
}
function y(Oa) {
var Pa = typeof Oa === "string" ? x(Oa) : Oa; if (!Pa) return null;
var Qa = Math.min(2 / 3 * Pa.fy, 2 / 5 * Pa.fu), Ra = Math.min(3 / 4 * Pa.fy, 3 / 7 * Pa.fu);
return { Sd: k(Qa), St: k(Ra), fy: Pa.fy, fu: Pa.fu, ref: "API 650, 5.6.2.1 e 5.6.2.2: Sd = min(2/3·fy; 2/5·fu), St = min(3/4·fy; 3/7·fu)" };
}
var z = [4.75, 5.0, 6.3, 8.0, 9.5, 12.5, 16.0, 19.0, 22.4, 25.0, 31.5, 37.5, 44.5, 50.0];
function A() {
var Oa = f(), Pa = null;
try { Pa = Oa && Oa.espessurasChapa ? Oa.espessurasChapa("grossa") : null; } catch (Qa) { Pa = null; }
Pa = j(Pa).map(function (Qa) { return g(Qa, NaN); }).filter(function (Qa) { return Qa >= 4.5 && Qa <= 80; }).sort(function (Qa, Ra) { return Qa - Ra; });
return Pa.length >= 6 ? Pa : z.slice();
}
function B(Oa) { var Pa = A(); for (var Qa = 0; Qa < Pa.length; Qa++) if (Pa[Qa] >= Oa - 1e-9) return Pa[Qa]; return Math.ceil(Oa); }
var C = {
"agua": { nome: "Água (industrial / incêndio)", G: 1.0, inflamavel: false, agua: true },
"agua-potavel": { nome: "Água potável", G: 1.0, inflamavel: false, agua: true, potavel: true },
"diesel": { nome: "Óleo diesel", G: 0.85, inflamavel: false, combustivel: true },
"gasolina": { nome: "Gasolina", G: 0.75, inflamavel: true },
"etanol": { nome: "Etanol", G: 0.81, inflamavel: true },
"oleo-combustivel": { nome: "Óleo combustível", G: 0.98, inflamavel: false, combustivel: true },
"petroleo": { nome: "Petróleo cru", G: 0.90, inflamavel: true },
"oleo-vegetal": { nome: "Óleo vegetal", G: 0.92, inflamavel: false },
"produto": { nome: "Produto industrial (G informado)", G: 1.0, inflamavel: false, informado: true }
};
var D = { hl: [0.5, 1, 2, 5, 10, 20, Infinity],
lisoSub: [0.7, 0.7, 0.7, 0.8, 0.9, 1.0, 1.2], lisoSuper: [0.5, 0.5, 0.5, 0.5, 0.5, 0.6, 0.6],
rugoso: [0.7, 0.7, 0.8, 0.8, 0.9, 1.0, 1.2], muitoRugoso: [0.8, 0.8, 0.9, 1.0, 1.1, 1.2, 1.4],
ref: "NBR 6123:1988, 6.3 e Tabela 10 (seção circular), p. 22" };
function E(Oa, Pa) {
var Qa = D.hl;
if (Pa <= Qa[0]) return Oa[0];
for (var Ra = 0; Ra < Qa.length - 1; Ra++) {
if (Pa <= Qa[Ra + 1]) { if (!isFinite(Qa[Ra + 1])) return Oa[Ra + 1]; return Oa[Ra] + (Oa[Ra + 1] - Oa[Ra]) * (Pa - Qa[Ra]) / (Qa[Ra + 1] - Qa[Ra]); }
}
return Oa[Qa.length - 1];
}
function F(Oa, Pa, Qa) {
var Ra = Qa || "rugoso", Sa, Ta;
if (Ra === "liso") {
var Ua = E(D.lisoSub, Oa), Va = E(D.lisoSuper, Oa), Wa = Pa / 1e5;
if (Wa <= 3.5) { Sa = Ua; Ta = "liso, Re ≤ 3,5·10⁵"; }
else if (Wa >= 4.2) { Sa = Va; Ta = "liso, Re ≥ 4,2·10⁵"; }
else { Sa = Ua + (Va - Ua) * (Wa - 3.5) / 0.7; Ta = "liso, Re entre 3,5 e 4,2·10⁵ (interpolado, nota A)"; }
} else if (Ra === "muito-rugoso") { Sa = E(D.muitoRugoso, Oa); Ta = "saliências = 0,08·l1"; }
else { Sa = E(D.rugoso, Oa); Ta = "rugosidade ou saliências = 0,02·l1 (escada, anéis, bocais)"; }
return { Ca: m(Sa), texto: Ta, hl: Oa, Re: Pa, ref: D.ref };
}
var G = {
guardaCorpo: { altura: 1.10, alturaMax: 1.20, intermediario: 0.70, rodape: 0.20, fonte: "NR-12, Anexo III, item 7 (travessão superior de 1,10 a 1,20 m, intermediário a 0,70 m, rodapé ≥ 0,20 m)", conferir: false },
marinheiro: { gaiolaAcima: 3.5, gaiolaDesde: 2.0, gaiolaAlem: 1.10, diamGaiolaMin: 0.65, diamGaiolaMax: 0.80, barrasGaiola: 0.30, arcosGaiola: 1.50, larguraMin: 0.40, larguraMax: 0.60,
espDegrauMin: 0.25, espDegrauMax: 0.30, primeiroDegrau: 0.55, afastamento: 0.15, barraMin: 0.025, barraMax: 0.038, lanceUnico: 10.0, lanceMulti: 6.0,
fonte: "NR-12, Anexo III, itens 13 e 13.1 (escada fixa tipo marinheiro e gaiola)", conferir: false },
escada: { larguraMin: 0.60, profundidadeMin: 0.15, alturaMax: 0.25, gMais2hMin: 0.600, gMais2hMax: 0.660, patamarCada: 3.00, patamarLargura: 0.60, anguloMin: 20, anguloMax: 45,
fonte: "NR-12, Anexo III, item 11 (escada de degraus sem espelho: largura ≥ 0,60 m, degrau ≥ 0,15 m, altura ≤ 0,25 m, 600 ≤ g + 2h ≤ 660 mm, plataforma de descanso a cada 3,00 m de altura); ângulo pela Figura 1 (ISO 14122) — conferir", conferir: true },
plataforma: { larguraMin: 0.60, fonte: "NR-12, Anexo III, item 10 (largura útil mínima 0,60 m)", conferir: false },
aplicacao: "A NR-12 (Anexo III) é a referência brasileira de meio de acesso permanente; o item 1.2 exclui acessos de estruturas industriais fixas que não sirvam a máquina — adotada por analogia, a favor da segurança.",
api650: { escadaLarguraMin: 0.61, escadaAnguloMax: 50, fonte: "API 650, Tabelas 5-17/5-18/5-19 (plataformas, passarelas e escadas) — referência; vale o mais exigente com a NR-12", conferir: true }
};
function H() {
var Oa = a.AcoAcessos || null, Pa = i(G);
try { if (Oa && Oa.REF) Pa.frenteA = i(Oa.REF); } catch (Qa) {}
return Pa;
}
var I = {
vertical: { id: "vertical", rotulo: "Tanque vertical (fundo plano)" },
horizontal: { id: "horizontal", rotulo: "Tanque horizontal sobre selas" },
elevado: { id: "elevado", rotulo: "Reservatório elevado (torre)" }
};
var J = { "conico-suportado": "Cônico suportado (caibros + coluna central)", "conico-autoportante": "Cônico autoportante", "domo": "Domo autoportante", "aberto": "Aberto (anel de contraventamento de topo)" };
var K = {
vertical: { tipo: "vertical", nome: "", produto: "agua", G: null, D: 6, H: 7.32, bordaLivre: 0.30, hMorto: 0.30, CA: 1.5, CAfundo: 1.5, CAteto: 0,
aco: "ASTM A36", larguraChapa: 2.44, comprimentoChapa: 6.0, teto: "conico-autoportante", inclTeto: 20, raioDomo: 1.0, Lr: 1.0, Pe: 0.25, isolamento: 0,
vento: { v0: 35, lat: null, lon: null, categoria: "II", grupoS3: 20234, s1: "plano", superficie: "rugoso" }, sismo: { zona: 0 },
ancoragem: "auto", acoChumbador: "ASTM F1554 Gr.36", fundacao: "anel", fckFundacao: 0,
acessorios: { escada: "auto", larguraEscada: 0.80, plataforma: true, guardaCorpoTeto: true, bocaVisitaCostado: 1, bocaVisitaTeto: 1, indicadorNivel: true, bocais: "auto" },
x0: 0, y0: 0, z0: 0, giro: 0 },
horizontal: { tipo: "horizontal", nome: "", produto: "diesel", G: null, D: 2.5, L: 6.0, A: 0, anguloSela: 120, bSela: 0.25, alturaSela: 0.5, CA: 1.5, E: 0.85, pv: 0,
aco: "ASTM A36", larguraChapa: 2.44, comprimentoChapa: 6.0, tampo: "plano",
vento: { v0: 35, lat: null, lon: null, categoria: "II", grupoS3: 20234, s1: "plano", superficie: "rugoso" }, sismo: { zona: 0 },
acessorios: { escada: "marinheiro", plataforma: true, bocaVisitaTeto: 1, indicadorNivel: true, bocais: "auto" },
x0: 0, y0: 0, z0: 0, giro: 0 },
elevado: { tipo: "elevado", nome: "", produto: "agua-potavel", G: null, D: 4.0, H: 4.88, bordaLivre: 0.30, hMorto: 0.15, CA: 1.5, CAfundo: 1.5, CAteto: 0,
aco: "ASTM A36", larguraChapa: 2.44, comprimentoChapa: 6.0, teto: "conico-autoportante", inclTeto: 20, raioDomo: 1.0, Lr: 1.0, Pe: 0.25, isolamento: 0,
alturaTorre: 15, pilares: 4, aberturaBase: 0, paineis: 0, pilar: "auto", contravento: "auto", vigaFundo: "auto", fckFundacao: 0,
vento: { v0: 35, lat: null, lon: null, categoria: "II", grupoS3: 20234, s1: "plano", superficie: "rugoso" }, sismo: { zona: 0 },
acessorios: { escada: "marinheiro", plataforma: true, guardaCorpoTeto: true, bocaVisitaTeto: 1, indicadorNivel: true, bocais: "auto" },
x0: 0, y0: 0, z0: 0, giro: 0 }
};
function L(Oa) { return i(K[Oa] || K.vertical); }
function M(Oa, Pa) { Object.keys(Pa || {}).forEach(function (Qa) { var Ra = Pa[Qa]; if (Ra == null || Ra === "") return; if (Ra && typeof Ra === "object" && !Array.isArray(Ra) && Oa[Qa] && typeof Oa[Qa] === "object" && !Array.isArray(Oa[Qa])) M(Oa[Qa], Ra); else Oa[Qa] = i(Ra); }); return Oa; }
var N = ["G", "D", "H", "L", "A", "bordaLivre", "hMorto", "CA", "CAfundo", "CAteto", "larguraChapa", "comprimentoChapa", "inclTeto", "raioDomo", "Lr", "Pe", "isolamento", "anguloSela", "bSela", "alturaSela", "E", "pv", "alturaTorre", "pilares", "aberturaBase", "paineis", "fckFundacao", "x0", "y0", "z0", "giro"];
function O(Oa) {
var Pa = Oa && I[Oa.tipo] ? Oa.tipo : "vertical", Qa = M(L(Pa), Oa || {});
Qa.tipo = Pa;
N.forEach(function (Ta) { if (Ta in Qa && Qa[Ta] !== null) Qa[Ta] = g(Qa[Ta], K[Pa][Ta]); });
var Ra = Qa.vento || {}; ["v0", "lat", "lon", "grupoS3"].forEach(function (Ta) { if (Ra[Ta] != null && Ra[Ta] !== "") Ra[Ta] = g(Ra[Ta], null); else Ra[Ta] = null; });
if (Ra.grupoS3 == null) Ra.grupoS3 = 20234;
Qa.sismo = Qa.sismo || {}; Qa.sismo.zona = Math.round(g(Qa.sismo.zona, 0));
var Sa = C[Qa.produto] || C.agua; if (!C[Qa.produto]) Qa.produto = "agua";
if (!(g(Qa.G, 0) > 0)) Qa.G = Sa.G;
return Qa;
}
function P(Oa) {
var Pa = O(Oa);
if (!x(Pa.aco)) return "Aço do costado desconhecido: " + Pa.aco + " (use " + Object.keys(w).join(", ") + ").";
if (!(Pa.G >= 0.3 && Pa.G <= 2.5)) return "Densidade relativa G do produto entre 0,30 e 2,50.";
if (!(Pa.CA >= 0 && Pa.CA <= 6)) return "Sobreespessura de corrosão entre 0 e 6 mm.";
if (Pa.tipo !== "horizontal") {
if (!(Pa.Pe >= 0 && Pa.Pe <= 0.25)) return "Vácuo de projeto (Pe) entre 0 e 0,25 kPa (API 650, 5.2.1 e 5.2.5): acima disso o tanque segue o Anexo V — fora do escopo desta ferramenta.";
if (!(Pa.Lr >= 1.0 && Pa.Lr <= 10)) return "Carga acidental do teto (Lr) de no mínimo 1,0 kPa (API 650, 5.2.1-f).";
if (!(Pa.isolamento >= 0 && Pa.isolamento <= 3)) return "Peso do isolamento do teto entre 0 e 3 kPa.";
if (!(Pa.CAfundo >= 0 && Pa.CAfundo <= 6) || !(Pa.CAteto >= 0 && Pa.CAteto <= 6)) return "Corrosão do fundo e do teto entre 0 e 6 mm.";
} else {
if (!(Pa.E >= 0.5 && Pa.E <= 1)) return "Eficiência da junta (E) entre 0,5 e 1,0.";
if (!(g(Pa.pv, 0) >= 0 && g(Pa.pv, 0) <= 1.0)) return "Pressão do respiro entre 0 e 1,0 kPa (tanque atmosférico — acima disso é vaso de pressão, fora do escopo; limite adotado).";
}
if (!(Pa.larguraChapa >= 1.0 && Pa.larguraChapa <= 3.2)) return "Largura comercial da chapa (altura do anel) entre 1,00 e 3,20 m.";
var Qa = Pa.vento; if (!(h(Qa.v0) && Qa.v0 >= 25 && Qa.v0 <= 55) && !(h(Qa.lat) && h(Qa.lon))) return "Vento: informe o endereço da obra (latitude e longitude) ou o V0 (25 a 55 m/s).";
if (["I", "II", "III", "IV", "V"].indexOf(String(Qa.categoria)) < 0) return "Vento: categoria de rugosidade do terreno de I a V (NBR 6123, 5.3.1).";
if (Pa.tipo === "vertical" || Pa.tipo === "elevado") {
if (!(Pa.D >= 1.0 && Pa.D <= 61)) return "Diâmetro do tanque entre 1,0 e 61 m (o método de um pé da API 650 vale até 61 m).";
if (!(Pa.H >= 1.0 && Pa.H <= 30)) return "Altura do costado entre 1,0 e 30 m.";
if (!(Pa.bordaLivre >= 0 && Pa.bordaLivre < Pa.H - 0.5)) return "Borda livre entre 0 e a altura do costado menos 0,50 m.";
if (!(Pa.hMorto >= 0 && Pa.hMorto < Pa.H - Pa.bordaLivre - 0.2)) return "Fundo morto (do fundo à saída) menor que o nível do líquido.";
if (!J[Pa.teto]) return "Teto: cônico suportado, cônico autoportante, domo ou aberto.";
if (Pa.teto === "conico-autoportante" && !(Pa.inclTeto >= 9.5 && Pa.inclTeto <= 37)) return "Teto cônico autoportante: inclinação entre 9,5° e 37° (API 650, 5.10.5).";
if (Pa.teto === "conico-suportado" && !(Pa.inclTeto >= 3.57 && Pa.inclTeto <= 37)) return "Teto cônico suportado: inclinação de 1:16 (3,6°) a 37° (API 650, 5.10.4.1).";
if (Pa.teto === "domo" && !(Pa.raioDomo >= 0.8 && Pa.raioDomo <= 1.2)) return "Domo: raio entre 0,8·D e 1,2·D (API 650, 5.10.6).";
if (Pa.tipo === "elevado") {
if (!(Pa.alturaTorre >= 2 && Pa.alturaTorre <= 40)) return "Altura da torre (até o fundo da cuba) entre 2 e 40 m.";
if ([3, 4, 6, 8].indexOf(Math.round(Pa.pilares)) < 0) return "Torre: 3, 4, 6 ou 8 pilares.";
if (!(Pa.D <= 12)) return "Reservatório elevado: diâmetro da cuba até 12 m nesta ferramenta.";
}
} else {
if (!(Pa.D >= 0.8 && Pa.D <= 4.5)) return "Tanque horizontal: diâmetro entre 0,8 e 4,5 m.";
if (!(Pa.L >= 1.0 && Pa.L <= 25)) return "Tanque horizontal: comprimento do costado entre 1,0 e 25 m.";
if (!(Pa.anguloSela >= 120 && Pa.anguloSela <= 150)) return "Ângulo de contato da sela entre 120° e 150° (método de Zick).";
if (!(Pa.bSela >= 0.1 && Pa.bSela <= 1.0)) return "Largura da sela entre 0,10 e 1,0 m.";
if (Pa.A && !(Pa.A >= 0.1 && Pa.A <= 0.25 * Pa.L)) return "Distância da sela ao tampo entre 0,10 m e L/4.";
}
return null;
}
function Q(Oa, Pa, Qa, Ra) {
var Sa = c(), Ta = d(), Ua = Oa.vento || {}, Va = null, Wa = null;
if (h(Ua.lat) && h(Ua.lon) && Ta && Ta.v0) {
var Xa = Ta.v0(Ua.lat, Ua.lon);
if (Xa && h(Xa.v0Adotado)) { Va = Xa.v0Adotado; Wa = Xa; }
}
if (h(Ua.v0) && (Va == null || Ua.v0Forcado)) { Va = Ua.v0; Wa = { texto: "V0 = " + p(Ua.v0, 0) + " m/s informado pelo usuário (NBR 6123, 5.1).", informado: true }; }
if (Va == null) return { erro: "Sem V0: informe o endereço da obra ou o V0." };
var Ya = 1, Za = "terreno plano ou fracamente acidentado: S1 = 1,0 (NBR 6123, 5.2-a)";
if (Sa && Sa.fatorS1) { var _a = Sa.fatorS1({ tipo: Ua.s1 || "plano", theta: Ua.theta, d: Ua.d, valor: Ua.s1Valor }, Qa); if (_a && h(_a.valor)) { Ya = _a.valor; Za = _a.formula; } }
var $a = Sa && Sa.classePorDimensao ? Sa.classePorDimensao(Math.max(Qa, Ra)) : (Math.max(Qa, Ra) <= 20 ? "A" : (Math.max(Qa, Ra) <= 50 ? "B" : "C"));
var ab = Ua.grupoS3 || 20234, bb = false, cb = C[Oa.produto] || {};
if (cb.inflamavel && ab > 20231 && ab <= 20235) { ab = 20231; bb = true; }
var db = Sa && Sa.fatorS3 ? Sa.fatorS3(ab) : null, eb = db ? db.valor : (bb ? 1.11 : 0.95), fb = db ? db.edicao : "2023";
if (bb) Pa.avisos.push("Vento: produto inflamável é grupo 1 da NBR 6123:2023. O cálculo usou S3 = 1,11 no lugar do grupo escolhido.");
if (cb.combustivel && fb === "2023" && ab !== 20231) Pa.avisos.push("Vento: confira se o tanque de " + cb.nome.toLowerCase() + " deve entrar no grupo 1 da NBR 6123:2023 (S3 = 1,11, para inflamáveis, tóxicos e explosivos). Com ele a pressão do vento fica " + p((1.11 * 1.11 / (eb * eb) - 1) * 100, 0) + " % maior.");
var gb = Sa && Sa.avisoS3 ? Sa.avisoS3(ab) : ""; if (gb) Pa.avisos.push("Vento: " + gb);
Pa.naoVerificado.push("Ca do cilindro não comparado com a NBR 6123:2023 (usada a Tabela 10 de 1988): a força do vento no costado muda na mesma proporção do Ca");
function hb(kb) { var lb = Sa && Sa.fatorS2 ? Sa.fatorS2(String(Ua.categoria || "II"), $a, kb) : null; return lb ? lb.valor : 1; }
function ib(kb) { return Va * Ya * hb(kb) * eb; }
function jb(kb) { var lb = ib(kb); return 0.613 * lb * lb / 1000; }
return { v0: Va, v0Info: Wa, s1: Ya, s1Texto: Za, classe: $a, categoria: String(Ua.categoria || "II"), S3: eb, s3: db, S2: hb, vk: ib, q: jb, superficie: Ua.superficie || "rugoso",
lat: Ua.lat, lon: Ua.lon, edicaoS3: fb, ref: "NBR 6123:1988, 4.2 (Vk = V0·S1·S2·S3; q = 0,613·Vk²), 5.1–5.3; S3: NBR 6123:" + fb + ", 5.4" };
}
function R(Oa, Pa) {
var Qa = Oa < 15 ? 5 : (Oa < 36 ? 6 : (Oa <= 60 ? 8 : 10)), Ra = Pa && Oa > 3.2 && Oa < 15;
if (Ra) Qa = 6;
return { t: Qa, ref: "API 650, 5.6.1.1 (espessura nominal mínima: D < 15 m → 5 mm; 15 a 36 m → 6 mm; 36 a 60 m → 8 mm; > 60 m → 10 mm" + (Ra ? "; nota 4: 1º anel com 3,2 m < D < 15 m → 6 mm" : "") + ")" };
}
function S(Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = Math.max(0, Pa - 0.3);
return { td: 4.9 * Oa * Ua * Qa / Ra + Ta, tt: 4.9 * Oa * Ua / Sa, h: Ua };
}
function T(Oa, Pa, Qa) {
var Ra = Oa.D, Sa = Oa.larguraChapa, Ta = Math.max(1, Math.ceil(Oa.H / Sa - 1e-6)), Ua = y(Oa.aco), Va = R(Ra), Wa = [], Xa = Math.min(45, g((x(Oa.aco) || {}).tmax, 45));
if (Sa < 1.8) Pa.avisos.push("Chapa do costado com " + p(Sa * 1000, 0) + " mm de largura: a API 650 (5.6.1.2) pede no mínimo 1.800 mm, salvo acordo com o comprador.");
for (var Ya = 0; Ya < Ta; Ya++) {
Va = R(Ra, Ya === 0);
var Za = Ya * Sa, _a = Math.min(Sa, Oa.H - Za), $a = Math.max(0, Qa - Za), ab = S(Ra, $a, Oa.G, Ua.Sd, Ua.St, Oa.CA);
var bb = Math.max(ab.td, ab.tt, Va.t), cb = B(bb), db = bb === Va.t ? "mínimo construtivo" : (ab.td >= ab.tt ? "projeto (produto)" : "teste hidrostático");
var eb = $a > 0.3 && cb - Oa.CA > 0 ? 4.9 * Ra * ab.h * Oa.G / (cb - Oa.CA) : 0, fb = $a > 0.3 ? 4.9 * Ra * ab.h / cb : 0;
var gb = [
q("Altura de líquido sobre o pé do anel", "H = nível − cota do pé do anel = " + p(Qa, 3) + " − " + p(Za, 3), p($a, 3) + " m"),
q("Espessura de projeto (produto)", "td = 4,9·D·(H − 0,3)·G/Sd + CA = 4,9 × " + p(Ra, 2) + " × " + p(ab.h, 3) + " × " + p(Oa.G, 2) + " / " + p(Ua.Sd, 1) + " + " + p(Oa.CA, 1), p(ab.td, 2) + " mm"),
q("Espessura do teste hidrostático (água)", "tt = 4,9·D·(H − 0,3)/St = 4,9 × " + p(Ra, 2) + " × " + p(ab.h, 3) + " / " + p(Ua.St, 1), p(ab.tt, 2) + " mm"),
q("Espessura mínima construtiva", Va.ref, p(Va.t, 1) + " mm"),
q("Espessura adotada (chapa comercial)", "t ≥ máx(td; tt; tmín) = " + p(bb, 2) + " mm → " + db, p(cb, 2) + " mm"),
q("Limite de espessura do aço", "API 650, 4.2.2 (" + Oa.aco + ": até " + Xa + " mm) e 4.2.1.4 (costado até 45 mm)", p(cb, 1) + (cb <= Xa + 1e-9 ? " ≤ " : " > ") + Xa + " mm")
];
var hb = Math.max(bb / cb, cb / Xa);
Pa.verificacoes.push({ nome: "Costado — anel " + (Ya + 1), item: "API 650 (texto conferido: 11ª ed.; vigente: 14ª), 5.6.3.2 (método de um pé), 5.6.1.1 e 4.2.2", passos: gb, resistencia: Xa, solicitante: cb, unidade: "mm", razao: hb, ok: hb <= 1 + 1e-9, conferir: true });
if (cb > Xa + 1e-9 && !Pa.problemas.some(function (ib) { return ib.tipo === "espessura"; })) Pa.problemas.push({ tipo: "espessura", texto: "Costado com " + p(cb, 1) + " mm no anel " + (Ya + 1) + ": acima do limite de " + Xa + " mm do " + Oa.aco + " (API 650, 4.2.2 / 4.2.1.4).", solucoes: [{ id: "aco", texto: "Aço de maior resistência (ex.: ASTM A516 Gr 70)" }, { id: "geometria", texto: "Reduzir o diâmetro ou a altura" }] });
Wa.push({ i: Ya + 1, z0: n(Za), largura: n(_a), Hl: n($a), td: l(ab.td), tt: l(ab.tt), tmin: Va.t, treq: l(bb), t: cb, governa: db, sigmaProduto: k(eb), sigmaTeste: k(fb),
massa: k(r * Ra * _a * cb / 1000 * t) });
}
if (Ra > 61) Pa.avisos.push("D > 61 m: a API 650 exige o método do ponto de projeto variável (5.6.4) — não implementado.");
return { aneis: Wa, n: Ta, Sd: Ua.Sd, St: Ua.St, adm: Ua, tmin: R(Ra) };
}
var U = { tmax: [19, 25, 32, 40, 45], sig: [190, 210, 220, 250], t: [[6, 6, 7, 9], [6, 7, 10, 11], [6, 9, 12, 14], [8, 11, 14, 17], [9, 13, 16, 19]], ref: "API 650, Tabela 5-1a (SI) — conferir" };
function V(Oa, Pa, Qa, Ra) {
var Sa = B(6 + Oa.CAfundo), Ta = Qa.aneis[0];
var Ua = [q("Espessura mínima do fundo", "API 650, 5.4.1: 6 mm + corrosão do fundo (" + p(Oa.CAfundo, 1) + " mm)", p(6 + Oa.CAfundo, 1) + " mm"), q("Chapa comercial adotada", "", p(Sa, 2) + " mm")];
Pa.verificacoes.push({ nome: "Fundo — espessura", item: "API 650, 5.4.1", passos: Ua, resistencia: Sa, solicitante: 6 + Oa.CAfundo, unidade: "mm", razao: (6 + Oa.CAfundo) / Sa, ok: true, conferir: true });
var Va = (x(Oa.aco) || {}).grupo || "I", Wa = /^(IV|IVA|V|VI)$/.test(Va);
var Xa = Wa && (Ta.sigmaProduto > 160 || Ta.sigmaTeste > 171), Ya = null;
if (Xa) {
var Za = Math.max(Ta.sigmaProduto, Ta.sigmaTeste);
var _a = 0; U.tmax.forEach(function (eb, fb) { if (!_a && (Ta.t - Oa.CA) <= eb) _a = fb + 1; }); _a = (_a || U.tmax.length) - 1;
var $a = 0; while ($a < U.sig.length - 1 && Za > U.sig[$a]) $a++;
var ab = Math.max(U.t[_a][$a], 6) + Oa.CAfundo, bb = B(ab), cb = Math.max(0.6, 0.215 * (bb - Oa.CAfundo) / Math.sqrt(Math.max(Ra, 0.5) * Oa.G));
Ya = { t: bb, largura: l(cb + 0.05 + Ta.t / 1000), interna: m(cb), ref: U.ref, conferir: true };
Pa.verificacoes.push({ nome: "Fundo — anel anular", item: "API 650, 5.5.1–5.5.3 e Tabela 5-1a", passos: [
q("Material do 1º anel", Oa.aco + " = Grupo " + Va + " (API 650, Tabela 4-4a): Grupos IV a VI pedem anel anular soldado de topo (5.5.1)", "Grupo " + Va),
q("Tensões no 1º anel", "produto " + p(Ta.sigmaProduto, 1) + " MPa (> 160?) · teste " + p(Ta.sigmaTeste, 1) + " MPa (> 171?) — abaixo dos dois o fundo sobreposto seria aceito", "anel anular exigido"),
q("Espessura do anel anular", "Tabela 5-1a (t do 1º anel " + p(Ta.t - Oa.CA, 1) + " mm; maior tensão " + p(Za, 0) + " MPa) + corrosão", p(bb, 2) + " mm"),
q("Largura radial interna", "L = máx(600 mm; 215·ta/√(H·G)) = máx(600; 215 × " + p(bb - Oa.CAfundo, 1) + " / √(" + p(Ra, 2) + " × " + p(Oa.G, 2) + "))", p(cb * 1000, 0) + " mm")
], resistencia: bb, solicitante: ab, unidade: "mm", razao: ab / bb, ok: true, conferir: true });
Pa.decisoes.push({ tema: "Fundo", decisao: "Anel anular de " + p(bb, 1) + " mm, largura " + p(Ya.largura * 1000, 0) + " mm", motivo: "a tensão no 1º anel passa do limite que a API 650 aceita com o fundo sobreposto (5.5.1)" });
}
var db = 0.05;
return { t: Sa, anular: Ya, projecao: db, Dext: m(Oa.D + Ta.t / 1000 + 2 * db), ref: "API 650, 5.4 (6 mm corroídos, 5.4.1; projeção ≥ 50 mm, 5.4.2; chapas com largura ≥ 1.800 mm)", inclinacao: "1:120 subindo para o centro, salvo outra indicação (API 650, 5.4.4)" };
}
function W(Oa, Pa) {
var Qa = (Pa / 1000) * u + g(Oa.isolamento, 0), Ra = Math.max(g(Oa.Pe, 0.25), 0.25);
var Sa = Qa + Oa.Lr + 0.4 * Ra, Ta = Qa + Ra + 0.4 * Oa.Lr, Ua = Math.max(Sa, Ta);
return { DL: Qa, T: Ua, T1: Sa, T2: Ta, Pe: Ra, texto: "T = máx(DL + Lr + 0,4·Pe; DL + Pe + 0,4·Lr) = máx(" + p(Sa, 3) + "; " + p(Ta, 3) + ") kPa (API 650, 5.10.2.1 e 5.2.1; Lr = " + p(Oa.Lr, 2) + " kPa; Pe de projeto = máx(Pe informado " + p(g(Oa.Pe, 0.25), 2) + "; 0,25) = " + p(Ra, 2) + " kPa)" };
}
function X(Oa) {
var Pa = Oa <= 11 ? "L 50×50×5" : (Oa <= 18 ? "L 50×50×6" : "L 75×75×10"), Qa = Oa <= 11 ? "L51X51X4.8" : (Oa <= 18 ? "L51X51X6.4" : "L76X76X9.5");
return { nome: Pa, cat: Qa, ref: "API 650, 5.1.5.9-e (cantoneira de topo mínima por diâmetro) — conferir", conferir: true };
}
function Y(Oa) { var Pa = e(); return Pa && Pa.obter ? Pa.obter(Oa) : null; }
function Z(Oa) { var Pa = x(Oa.aco) || w["ASTM A36"]; return Math.min(Pa.fy, 250) / 1.67; }
function _(Oa, Pa, Qa, Ra) { return Oa * Pa * Pa * 1000 / (8 * Qa * Math.tan(Ra)); }
function $(Oa, Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = Oa.D / 2 * 1000, Wa = 0.6 * Math.sqrt(Va * Ua), Xa = Math.min(0.3 * Math.sqrt(Ra * 1000 * Sa), 300), Ya = Y(Ta.cat), Za = Ya ? Ya.A : 0;
return { A: Wa * Ua + Xa * Sa + Za, wc: Wa, wh: Xa, Acant: Za };
}
function aa(Oa, Pa, Qa, Ra) {
var Sa = Oa.D, Ta = Sa / 2, Ua = Qa.aneis[Qa.aneis.length - 1].t, Va = X(Sa), Wa = { tipo: Oa.teto, rotulo: J[Oa.teto], cantoneira: Va };
var Xa = 5 + Oa.CAteto;
if (Oa.teto === "aberto") {
Wa.t = 0; Wa.area = 0; Wa.massa = 0; Wa.flecha = 0;
return Wa;
}
if (Oa.teto === "conico-autoportante") {
var Ya = Math.max(Oa.inclTeto, 9.5) * r / 180, Za = Math.sin(Ya), _a = Xa, $a = null, ab = 0;
for (var bb = 0; bb < 4; bb++) { $a = W(Oa, _a); ab = Sa / (4.8 * Za) * Math.sqrt($a.T / 2.2) + Oa.CAteto; _a = B(Math.max(ab, Xa)); }
var cb = ab - Oa.CAteto <= 13 + 1e-9;
Pa.verificacoes.push({ nome: "Teto cônico autoportante — espessura", item: "API 650, 5.10.5.1", passos: [
q("Carga de projeto do teto", $a.texto, p($a.T, 3) + " kPa"),
q("Espessura mínima", "t = máx[D/(4,8·sen θ)·√(T/2,2); D/(5,5·sen θ)·√(U/2,2)] + CA, U = T (sem neve) = " + p(Sa, 2) + "/(4,8 × sen " + p(Oa.inclTeto, 1) + "°) × √(" + p($a.T, 3) + "/2,2) + " + p(Oa.CAteto, 1), p(ab, 2) + " mm"),
q("Limites", "5 mm ≤ t (sem CA) ≤ 13 mm", cb ? "dentro" : "acima de 13 mm"), q("Adotada", "", p(_a, 2) + " mm")
], resistencia: Math.min(_a, 13 + Oa.CAteto), solicitante: Math.max(ab, Xa), unidade: "mm", razao: Math.max(ab, Xa) / Math.min(_a, 13 + Oa.CAteto), ok: cb, conferir: true });
if (!cb) Pa.problemas.push({ tipo: "teto", texto: "Teto cônico autoportante passaria de 13 mm (D = " + p(Sa, 1) + " m).", solucoes: [{ id: "teto-domo", texto: "Usar domo autoportante" }, { id: "teto-suportado", texto: "Usar teto cônico suportado (caibros + coluna)" }, { id: "inclinar", texto: "Aumentar a inclinação do teto" }] });
var db = Ta / Za, eb = Ta * Math.tan(Ya), fb = Ta / Math.cos(Ya);
var gb = Z(Oa), hb = _($a.T, Sa, gb, Ya), ib = $(Oa, Pa, null, db, _a - Oa.CAteto, Va, Ua - Oa.CA);
var jb = ["L51X51X4.8", "L51X51X6.4", "L64X64X6.4", "L76X76X6.4", "L76X76X9.5", "L102X102X9.5", "L102X102X12.7", "L127X127X12.7", "L152X152X12.7", "L152X152X15.9"], kb = Math.max(0, jb.indexOf(Va.cat));
while (ib.A < hb && kb < jb.length - 1) { kb++; Va = { nome: jb[kb], cat: jb[kb], ref: "aumentada para a área participante (API 650, 5.10.5.2)", conferir: true }; ib = $(Oa, Pa, null, db, _a - Oa.CAteto, Va, Ua - Oa.CA); }
Wa.cantoneira = Va;
Pa.verificacoes.push({ nome: "Junção teto-costado — área participante", item: "API 650, 5.10.5.2 e Figura F-2", passos: [
q("Área exigida", "A = p·D²/(8·Fa·tg θ) = " + p($a.T, 3) + " kPa × " + p(Sa, 2) + "² / (8 × " + p(gb, 1) + " MPa × tg " + p(Oa.inclTeto, 1) + "°); Fa = fy/1,67 (5.10.3.1, AISC 360 ASD)", p(hb, 0) + " mm²"),
q("Costado participante", "wc = 0,6·√(Rc·tc) = 0,6 × √(" + p(Sa * 500, 0) + " × " + p(Ua - Oa.CA, 1) + ")", p(ib.wc, 0) + " mm"),
q("Teto participante", "wh = 0,3·√(R2·th) ≤ 300 mm, R2 = R/sen θ = " + p(db, 2) + " m", p(ib.wh, 0) + " mm"),
q("Área disponível", "A = wc·tc + wh·th + A(" + Va.nome + ")", p(ib.A, 0) + " mm²")
], resistencia: ib.A, solicitante: hb, unidade: "mm²", razao: hb / ib.A, ok: hb <= ib.A, conferir: true });
Wa.t = _a; Wa.T = $a.T; Wa.flecha = m(eb); Wa.geratriz = m(fb); Wa.area = l(r * Ta * fb); Wa.massa = k(Wa.area * _a / 1000 * t); Wa.theta = Oa.inclTeto;
return Wa;
}
if (Oa.teto === "domo") {
var lb = Oa.raioDomo * Sa, mb = Xa, nb = null, ob = 0;
for (var pb = 0; pb < 4; pb++) { nb = W(Oa, mb); ob = lb / 2.4 * Math.sqrt(nb.T / 2.2) + Oa.CAteto; mb = B(Math.max(ob, Xa)); }
var qb = ob - Oa.CAteto <= 13 + 1e-9, rb = lb - Math.sqrt(lb * lb - Ta * Ta), sb = Ta / lb;
Pa.verificacoes.push({ nome: "Domo autoportante — espessura", item: "API 650, 5.10.6.1", passos: [
q("Carga de projeto do teto", nb.texto, p(nb.T, 3) + " kPa"),
q("Espessura mínima", "t = máx[Rr/2,4·√(T/2,2); Rr/2,7·√(U/2,2)] + CA, U = T (sem neve) = " + p(lb, 2) + "/2,4 × √(" + p(nb.T, 3) + "/2,2) + " + p(Oa.CAteto, 1), p(ob, 2) + " mm"),
q("Adotada", "5 mm ≤ t (sem CA) ≤ 13 mm", p(mb, 2) + " mm")
], resistencia: Math.min(mb, 13 + Oa.CAteto), solicitante: Math.max(ob, Xa), unidade: "mm", razao: Math.max(ob, Xa) / Math.min(mb, 13 + Oa.CAteto), ok: qb, conferir: true });
if (!qb) Pa.problemas.push({ tipo: "teto", texto: "Domo passaria de 13 mm (D = " + p(Sa, 1) + " m).", solucoes: [{ id: "teto-suportado", texto: "Usar teto cônico suportado com colunas" }] });
var tb = Math.asin(Math.min(1, Ta / lb)), ub = Z(Oa), vb = _(nb.T, Sa, ub, tb), wb = ["L51X51X4.8", "L51X51X6.4", "L64X64X6.4", "L76X76X6.4", "L76X76X9.5", "L102X102X9.5", "L102X102X12.7", "L127X127X12.7", "L152X152X12.7", "L152X152X15.9"], xb = Math.max(0, wb.indexOf(Va.cat));
var yb = $(Oa, Pa, null, lb, mb - Oa.CAteto, Va, Ua - Oa.CA);
while (yb.A < vb && xb < wb.length - 1) { xb++; Va = { nome: wb[xb], cat: wb[xb], ref: "aumentada para a área participante (API 650, 5.10.6.2)", conferir: true }; yb = $(Oa, Pa, null, lb, mb - Oa.CAteto, Va, Ua - Oa.CA); }
Wa.cantoneira = Va;
Pa.verificacoes.push({ nome: "Junção domo-costado — área participante", item: "API 650, 5.10.6 e 5.10.5.2", passos: [
q("Área exigida", "A = p·D²/(8·Fa·tg θ), θ = ângulo do domo na borda = " + p(tb * 180 / r, 1) + "°; Fa = " + p(ub, 1) + " MPa", p(vb, 0) + " mm²"),
q("Área disponível", "costado " + p(yb.wc, 0) + " mm + teto " + p(yb.wh, 0) + " mm + " + Va.nome, p(yb.A, 0) + " mm²")
], resistencia: yb.A, solicitante: vb, unidade: "mm²", razao: vb / yb.A, ok: vb <= yb.A, conferir: true });
Wa.t = mb; Wa.T = nb.T; Wa.Rd = m(lb); Wa.flecha = m(rb); Wa.area = l(2 * r * lb * rb); Wa.massa = k(Wa.area * mb / 1000 * t); Wa.senAbertura = sb;
return Wa;
}
var zb = Math.max(Oa.inclTeto, 3.58) * r / 180, Ab = B(Xa), Bb = W(Oa, Ab), Cb = Ta * Math.tan(zb), Db = Ta / Math.cos(zb);
var Eb = (w["ASTM A36"]).fy, Fb = Math.min(2100, (Ab - Oa.CAteto) * Math.sqrt(1.5 * Eb / (Bb.T / 1000)));
var Gb = Math.max(4, Math.ceil(r * Sa * 1000 / Fb - 1e-9)); Gb = Math.ceil(Gb / 4) * 4;
var Hb = 0.35, Ib = Ta - Hb, Jb = r * Sa / Gb, Kb = Bb.T * Jb;
var Lb = (Bb.DL) * Jb, Mb = (Bb.T - Bb.DL) * Jb;
var Nb = function (kc) { return kc * Ib * Ib / (9 * Math.sqrt(3)); };
var Ob = 1.25 * Nb(Lb) + 1.5 * Nb(Mb), Pb = 345, Qb = 200000, Rb = Math.tan(zb) <= 1 / 6 + 1e-9;
var Sb = e(), Tb = Sb ? Sb.listar("W").map(function (kc) { return Sb.obter(kc); }).filter(function (kc) { return kc && kc.d <= 375 && kc.Cw > 0 && kc.J > 0; }) : [];
Tb.sort(function (kc, lc) { return kc.massa - lc.massa; });
var Ub = null, Vb = 0, Wb = null;
function Xb(kc) {
var lc = Ib * 1000, mc = r * r * Qb * kc.Iy / (lc * lc) * Math.sqrt(kc.Cw / kc.Iy * (1 + 0.039 * kc.J * lc * lc / kc.Cw)) / 1e6, nc = kc.Zx * Pb / 1e6;
var oc = Math.min(nc, 0.7 * mc) / 1.10, pc = 1.25 * Nb(Lb + kc.massa * s / 1000);
return { Mcr: mc, MRd: oc, Md: pc, ok: pc <= oc };
}
for (var Yb = 0; Yb < Tb.length; Yb++) {
var Zb = Tb[Yb], _b = Zb.Zx * Pb / 1.10 / 1e6, $b = 0.01304 * Kb * Math.pow(Ib * 1000, 4) / (Qb * Zb.Ix), ac = Xb(Zb);
if (Ob <= _b && $b <= Ib * 1000 / 250 && ac.ok) { Ub = Zb; Vb = $b; Wb = ac; break; }
}
Wa.t = Ab; Wa.T = Bb.T; Wa.flecha = m(Cb); Wa.geratriz = m(Db); Wa.area = l(r * Ta * Db); Wa.massa = k(Wa.area * Ab / 1000 * t); Wa.theta = Oa.inclTeto;
Wa.caibros = { n: Gb, espacamento: m(Jb), bmax: m(Fb / 1000), vao: m(Ib), perfil: Ub ? Ub.nome : null, aco: "ASTM A572 Gr.50", massa: Ub ? k(Ub.massa * Db * Gb) : 0 };
Pa.verificacoes.push({ nome: "Teto suportado — chapa", item: "API 650, 5.10.2.2", passos: [q("Espessura mínima", "5 mm + CA do teto", p(Xa, 1) + " mm"), q("Adotada", "", p(Ab, 2) + " mm")], resistencia: Ab, solicitante: Xa, unidade: "mm", razao: Xa / Ab, ok: true, conferir: true });
if (!Rb) Pa.avisos.push("Teto suportado com inclinação acima de 1:6: o atrito das chapas não trava os caibros (API 650, 5.10.4.3-c) — a flambagem lateral com a sobrecarga não foi verificada.");
if (!Ub) {
Pa.problemas.push({ tipo: "teto", texto: "Nenhum perfil W até 375 mm de altura vence o caibro de " + p(Ib, 2) + " m.", solucoes: [{ id: "teto-domo", texto: "Usar domo autoportante" }, { id: "colunas", texto: "Teto com anel de colunas intermediárias (não gerado — projetar à parte)" }] });
Pa.verificacoes.push({ nome: "Caibro do teto suportado", item: "NBR 8800:2008, 5.4.2 (flexão) e API 650, 5.10.4.3", passos: [q("Momento de cálculo", "Md = 1,25·MG + 1,5·MQ (carga triangular)", p(Ob, 2) + " kN·m")], resistencia: 0, solicitante: Ob, unidade: "kN·m", razao: Infinity, ok: false });
} else {
Pa.verificacoes.push({ nome: "Caibro do teto suportado (" + Ub.nome + ")", item: "API 650, 5.10.4.3 e 5.10.4.4; NBR 8800:2008, 5.4.2 e Anexo G — conferir", passos: [
q("Espaçamento máximo dos caibros", "b = t·√(1,5·Fy/p) ≤ 2.100 mm = " + p(Ab - Oa.CAteto, 1) + " × √(1,5 × " + Eb + "/" + p(Bb.T / 1000, 5) + ")", p(Fb, 0) + " mm"),
q("Número de caibros", "n ≥ π·D/b, múltiplo de 4", Gb + " caibros a " + p(Jb, 3) + " m no costado"),
q("Carga no apoio do costado", "w0 = T·s = " + p(Bb.T, 3) + " × " + p(Jb, 3), p(Kb, 3) + " kN/m"),
q("Momento de cálculo (carga linearmente crescente)", "Md = (1,25·wG + 1,5·wQ)·L²/(9√3), L = " + p(Ib, 2) + " m", p(Ob, 2) + " kN·m"),
q("Momento resistente (mesa travada pelo atrito: d ≤ 375 mm" + (Rb ? ", inclinação ≤ 1:6)" : " — inclinação > 1:6!)"), "MRd = Zx·fy/γa1 = " + p(Ub.Zx / 1000, 0) + " cm³ × 345 / 1,10", p(Ub.Zx * Pb / 1.10 / 1e6, 2) + " kN·m"),
q("Só o peso próprio, mesa sem travamento", "Mcr = π²·E·Iy/Lb²·√(Cw/Iy·(1 + 0,039·J·Lb²/Cw)) = " + p(Wb.Mcr, 2) + " kN·m; MRd = mín(Mpl; 0,7·Mcr)/1,10 (a favor da segurança)", p(Wb.Md, 2) + " ≤ " + p(Wb.MRd, 2) + " kN·m"),
q("Flecha (serviço)", "δ = 0,01304·w0·L⁴/(E·I) ≤ L/250", p(Vb, 1) + " mm ≤ " + p(Ib * 4, 1) + " mm")
], resistencia: Ub.Zx * Pb / 1.10 / 1e6, solicitante: Ob, unidade: "kN·m", razao: Ob / (Ub.Zx * Pb / 1.10 / 1e6), ok: true, conferir: true });
Pa.decisoes.push({ tema: "Teto", decisao: Gb + " caibros " + Ub.nome + " (o mais leve que passa)", motivo: "carga do teto " + p(Bb.T, 2) + " kPa no vão de " + p(Ib, 2) + " m; espaçamento ≤ " + p(Fb, 0) + " mm pela chapa do teto" });
}
var bc = (Bb.T * r * Ta * Ta / 2) * 1.0, cc = 1.4 * bc, dc = Oa.H + Cb, ec = null, fc = null;
var gc = Sb ? Sb.listar("HSSC").map(function (kc) { return Sb.obter(kc); }).filter(Boolean) : [];
gc.sort(function (kc, lc) { return kc.massa - lc.massa; });
for (var hc = 0; hc < gc.length; hc++) {
var ic = gc[hc], jc = ba(ic, dc, 250); if (jc.esb > 180 || ic.D / ic.t > 0.11 * 200000 / 250) continue;
if (cc <= jc.NcRd) { ec = ic; fc = jc; break; }
}
Wa.coluna = { L: m(dc), N: l(bc), Nd: l(cc), perfil: ec ? ec.nome : null, aco: "ASTM A36", massa: ec ? k(ec.massa * dc) : 0 };
if (ec) Pa.verificacoes.push({ nome: "Coluna central (" + ec.nome + ")", item: "NBR 8800:2008, 5.3 (compressão) — esbeltez ≤ 180 (API 650, 5.10.3.3 — conferir)", passos: [
q("Carga na coluna", "metade da carga do teto (caibros biapoiados): T·π·R²/2", p(bc, 1) + " kN"), q("Força de cálculo", "Nd = 1,4·N", p(cc, 1) + " kN"),
q("Comprimento de flambagem", "L = H + flecha do teto (K = 1)", p(dc, 2) + " m"), q("Esbeltez", "KL/r", p(fc.esb, 0)),
q("Índice de esbeltez reduzido", "λ0 = √(A·fy/Ne)", p(fc.l0, 3)), q("Fator de redução", fc.l0 <= 1.5 ? "χ = 0,658^(λ0²)" : "χ = 0,877/λ0²", p(fc.chi, 3)),
q("Resistência", "Nc,Rd = χ·A·fy/1,10", p(fc.NcRd, 1) + " kN")
], resistencia: fc.NcRd, solicitante: cc, unidade: "kN", razao: cc / fc.NcRd, ok: true });
else Pa.problemas.push({ tipo: "teto", texto: "Nenhum tubo do catálogo vence a coluna central (" + p(cc, 0) + " kN em " + p(dc, 1) + " m).", solucoes: [{ id: "teto-domo", texto: "Usar domo autoportante" }] });
return Wa;
}
function ba(Oa, Pa, Qa) {
var Ra = Math.min(Oa.Ix || 0, Oa.Iy || Oa.Ix || 0), Sa = Oa.A, Ta = Math.sqrt(Ra / Sa), Ua = Pa * 1000 / Ta, Va = r * r * 200000 * Ra / Math.pow(Pa * 1000, 2) / 1000;
var Wa = Math.sqrt(Sa * Qa / 1000 / Va), Xa = Wa <= 1.5 ? Math.pow(0.658, Wa * Wa) : 0.877 / (Wa * Wa);
return { esb: Ua, Ne: Va, l0: Wa, chi: Xa, NcRd: Xa * Sa * Qa / 1.10 / 1000, r: Ta };
}
function ca(Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = Oa.D, Va = Oa.H, Wa = Ta || 0, Xa = Va + (Ra.flecha || 0), Ya = Sa.vk(Wa + Xa), Za = 70000 * Ya * Ua;
var _a = F(Xa / Ua, Za, Sa.superficie);
var $a = 0, ab = 0, bb = 0.5;
for (var cb = 0; cb < Va - 1e-9; cb += bb) { var db = Math.min(bb, Va - cb), eb = cb + db / 2, fb = _a.Ca * Sa.q(Wa + eb) * Ua * db; $a += fb; ab += fb * eb; }
var gb = 0, hb = 0;
if (Ra.flecha > 0) { var ib = Ua * Ra.flecha / (Oa.teto === "domo" ? 1.5 : 2), jb = Va + Ra.flecha / 3; gb = _a.Ca * Sa.q(Wa + Va + Ra.flecha) * ib; hb = gb * jb; }
var kb = Ya * 3.6, lb = Oa.teto === "aberto" ? 0 : 1.44 * Math.pow(kb / 190, 2), mb = lb * r * Ua * Ua / 4, nb = mb * Ua / 2;
var ob = { Ca: _a, Re: k(Za), vkTopo: m(Ya), qTopo: n(Sa.q(Wa + Xa)), Fcostado: l($a), Mcostado: l(ab), Fteto: l(gb), Mteto: l(hb), pSuccao: n(lb), Fsuccao: l(mb), Msuccao: l(nb),
F: l($a + gb), Mw: l(ab + hb + nb), Vkmh: k(kb) };
Pa.verificacoes.push({ nome: "Vento — forças no tanque", item: "NBR 6123:1988, 4.2, 5.1–5.3, 6.3.6 e Tabela 10; S3 da NBR 6123:" + Sa.edicaoS3 + "; sucção no teto: API 650, 5.2.1(k)", passos: [
q("Velocidade básica", Sa.v0Info && Sa.v0Info.texto ? Sa.v0Info.texto : "V0", p(Sa.v0, 1) + " m/s"),
q("Fatores", "S1 = " + p(Sa.s1, 2) + "; S2 pela categoria " + Sa.categoria + ", classe " + Sa.classe + " (5.3); S3 = " + p(Sa.S3, 2) + (Sa.edicaoS3 === "2023" ? " (Tabela 4 da 2023)" : " (Tabela 3 da 1988)"), "Vk(topo) = " + p(Ya, 2) + " m/s"),
q("Pressão dinâmica no topo", "q = 0,613·Vk²", p(Sa.q(Wa + Xa), 3) + " kN/m²"),
q("Número de Reynolds", "Re = 70000·Vk·d = 70000 × " + p(Ya, 2) + " × " + p(Ua, 2), p(Za, 0)),
q("Coeficiente de arrasto", "Tabela 10, seção circular, h/l1 = " + p(Xa / Ua, 2) + " (" + _a.texto + ")", "Ca = " + p(_a.Ca, 2)),
q("Força no costado", "Fa = Σ Ca·q(z)·D·Δz (fatias de 0,5 m; 6.3.6)", p($a, 1) + " kN"),
q("Força no teto (projeção vertical)", "Ca·q·A", p(gb, 1) + " kN"),
q("Sucção no teto", "p = 1,44·(V/190)² kPa, V = " + p(kb, 0) + " km/h; F = p·π·D²/4", p(mb, 1) + " kN"),
q("Momento de tombamento na base do costado", "Mw = Σ F·z + Fsucção·D/2", p(ab + hb + nb, 1) + " kN·m")
], resistencia: null, solicitante: ab + hb + nb, unidade: "kN·m", razao: 0, ok: true, info: true, conferir: true });
return ob;
}
function da(Oa, Pa, Qa, Ra) {
var Sa = Oa.D, Ta = Math.max(Ra.Vkmh, 1), Ua = Qa.aneis, Va = Ua[Ua.length - 1].t - Oa.CA;
var Wa = 9.47 * Va * Math.sqrt(Math.pow(Va / Sa, 3)) * Math.pow(190 / Ta, 2), Xa = 0, Ya = [];
Ua.slice().reverse().forEach(function (nb) { var ob = nb.largura * Math.sqrt(Math.pow(Va / (nb.t - Oa.CA), 5)); Ya.push({ anel: nb.i, W: nb.largura, Wtr: m(ob) }); Xa += ob; });
var Za = Xa > Wa ? Math.ceil(Xa / Wa - 1e-9) - 1 : 0, _a = [];
if (Za > 5) { Pa.avisos.push("O costado pediria " + Za + " anéis intermediários de contraventamento: acima de 5 reveja o tanque (chapas mais grossas no topo, menor diâmetro ou menor altura) — ficaram 5."); Pa.problemas.push({ tipo: "vento", texto: "Costado muito flexível sob o vento: " + Za + " anéis intermediários (limite prático 5).", solucoes: [{ id: "topo-grosso", texto: "Engrossar os anéis de cima" }, { id: "reduzir-d", texto: "Reduzir o diâmetro" }] }); Za = 5; }
var $a = [
q("Velocidade de projeto", "V = Vk no topo × 3,6 (a pressão da fórmula escala com V²)", p(Ta, 0) + " km/h"),
q("Altura máxima não enrijecida", "H1 = 9,47·t·√((t/D)³)·(190/V)² = 9,47 × " + p(Va, 2) + " × √((" + p(Va, 2) + "/" + p(Sa, 2) + ")³) × (190/" + p(Ta, 0) + ")²", p(Wa, 2) + " m"),
q("Costado transformado", "Wtr = W·√((t_topo/t_anel)⁵), somado do topo para baixo", p(Xa, 2) + " m"),
q("Anéis intermediários", Xa > Wa ? "Htr > H1 → n = ⌈Htr/H1⌉ − 1, espaçados igualmente no costado transformado" : "Htr ≤ H1 → dispensados", String(Za))
];
for (var ab = 1; ab <= Za; ab++) {
var bb = Xa * ab / (Za + 1), cb = 0, db = Oa.H, eb = null;
for (var fb = Ua.length - 1; fb >= 0 && eb == null; fb--) {
var gb = Ua[fb], hb = Math.sqrt(Math.pow(Va / (gb.t - Oa.CA), 5)), ib = gb.largura * hb;
if (cb + ib >= bb - 1e-9) eb = db - (bb - cb) / hb;
cb += ib; db -= gb.largura;
}
var jb = eb; Ua.forEach(function (nb) { if (Math.abs(jb - nb.z0) < 0.15 && nb.z0 > 0) jb = nb.z0 + (jb >= nb.z0 ? 0.15 : -0.15); });
var kb = Sa * Sa * Wa / 17 * Math.pow(Ta / 190, 2);
_a.push({ cota: m(jb), Zreq: k(kb), secao: ea(kb), tipo: "intermediario" });
}
if (Za) Pa.decisoes.push({ tema: "Anéis de contraventamento", decisao: Za + " anel(éis) intermediário(s) em " + _a.map(function (nb) { return p(nb.cota, 2) + " m"; }).join("; "), motivo: "o costado transformado (" + p(Xa, 2) + " m) passa da altura máxima não enrijecida sob o vento (" + p(Wa, 2) + " m)" });
if (Oa.teto === "aberto") {
var lb = Oa.H, mb = Sa * Sa * lb / 17 * Math.pow(Ta / 190, 2);
_a.unshift({ cota: m(Oa.H - 0.6), Zreq: k(mb), secao: ea(mb), tipo: "topo" });
$a.push(q("Anel de contraventamento de topo (tanque aberto)", "Z = D²·H2/17·(V/190)² = " + p(Sa, 2) + "² × " + p(lb, 2) + "/17 × (" + p(Ta, 0) + "/190)² (API 650, 5.9.6.1)", p(mb, 1) + " cm³"));
Pa.decisoes.push({ tema: "Tanque aberto", decisao: "Anel de contraventamento de topo: " + _a[0].secao.nome, motivo: "sem teto o topo do costado precisa de anel para não ovalizar sob o vento (API 650, 5.9.6)" });
}
_a.forEach(function (nb) { if (nb.tipo === "intermediario") $a.push(q("Anel intermediário a " + p(nb.cota, 2) + " m", "Z = D²·H1/17·(V/190)² (5.9.7.6)", p(nb.Zreq, 1) + " cm³ → " + nb.secao.nome)); });
_a.forEach(function (nb) { $a.push(q("Largura × espessura do anel a " + p(nb.cota, 2) + " m", "b ≤ 16·t dispensa suportes (API 650, 5.9.5 — conferir)", "b/t = " + p(nb.secao.b / nb.secao.t, 1) + (nb.secao.suportes ? " > 16" : " ≤ 16")));
if (nb.secao.suportes) Pa.naoVerificado.push("Anel de contraventamento a " + p(nb.cota, 2) + " m (" + nb.secao.nome + "): b/t > 16 — suportes do anel (API 650, 5.9.5) não dimensionados"); });
Pa.verificacoes.push({ nome: "Costado sob vento — anéis de contraventamento", item: "API 650, 5.9.6 e 5.9.7", passos: $a, resistencia: Wa, solicitante: Xa / (Za + 1), unidade: "m", razao: Xa / (Za + 1) / Wa, ok: Xa / (Za + 1) <= Wa * (1 + 1e-9), conferir: true });
return { H1: m(Wa), Htr: m(Xa), transformado: Ya, n: Za, aneis: _a, V: Ta };
}
function ea(Oa) {
var Pa = [6.3, 8.0, 9.5, 12.5, 16.0, 19.0, 22.4, 25.0], Qa = null;
Pa.forEach(function (Ta) { var Ua = Math.sqrt(6 * Oa * 1000 / Ta); Ua = Math.max(100, Math.ceil(Ua / 25) * 25); var Va = Ua * Ta; if (Ua <= 16 * Ta && (!Qa || Va < Qa.m)) Qa = { t: Ta, b: Ua, m: Va }; });
if (!Qa) Pa.forEach(function (Ta) { var Ua = Math.sqrt(6 * Oa * 1000 / Ta); Ua = Math.max(100, Math.ceil(Ua / 25) * 25); var Va = Ua * Ta; if (Ua <= 1000 && (!Qa || Va < Qa.m)) Qa = { t: Ta, b: Ua, m: Va }; });
if (!Qa) { var Ra = 12.5, Sa = Math.ceil(Math.sqrt(6 * Oa * 1000 / Ra) / 25) * 25; Qa = { t: Ra, b: Sa, m: Sa * Ra }; }
return { nome: "chapa " + Qa.b + " × " + String(Qa.t).replace(".", ",") + " mm", b: Qa.b, t: Qa.t, suportes: Qa.b > 16 * Qa.t, Z: k(Qa.t * Qa.b * Qa.b / 6 / 1000), ref: "Z = t·b²/6, sem a contribuição do costado (a favor da segurança)" };
}
function fa(Oa, Pa, Qa, Ra, Sa, Ta, Ua) {
var Va = Oa.D, Wa = Oa.H - Oa.bordaLivre, Xa = x(Oa.aco), Ya = Math.min((Ra.anular ? Ra.anular.t : Ra.t) - Oa.CAfundo, Qa.aneis[0].t - Oa.CA);
var Za = Ua.costado + Ua.aneis + Ua.cantoneira + Ua.acessCostado, _a = Ua.teto + (Ua.caibros || 0) * 0.5;
var $a = Za * Va / 2, ab = _a * Va / 2;
var bb = Math.min(59 * Ya * Math.sqrt(Xa.fy * Wa), 140.8 * Wa * Va) / 1000;
var cb = (Va / 2) * bb * r * Va, db = Ta.Mw;
var eb = 0.6 * db, fb = $a / 1.5 + ab, gb = db, hb = ($a + cb) / 2 + ab;
var ib = eb < fb, jb = gb < hb, kb = 0.4 * Math.max(0, Ua.total - Ta.Fsuccao), lb = Ta.F > kb;
var mb = Oa.ancoragem === "sempre" || (Oa.ancoragem !== "nunca" && (!(ib && jb) || lb));
Pa.verificacoes.push({ nome: "Tombamento sob vento (tanque sem ancoragem)", item: "API 650, 5.11.2", passos: [
q("Momento do peso do costado (e do que ele carrega)", "MDL = W·D/2 = " + p(Za, 1) + " × " + p(Va / 2, 3), p($a, 1) + " kN·m"),
q("Momento do peso do teto", "MDLR = Wteto·D/2", p(ab, 1) + " kN·m"),
q("Peso do líquido que resiste (por metro de costado)", "faixa de líquido junto ao costado com G = 0,7 e altura H/2: wL = 59·tb·√(Fby·H) ≤ 140,8·H·D (tb = fundo corroído sob o costado, ≤ 1º anel corroído) = 59 × " + p(Ya, 1) + " × √(" + p(Xa.fy, 0) + " × " + p(Wa, 2) + ")", p(bb, 2) + " kN/m"),
q("Momento do líquido", "MF = (D/2)·wL·π·D", p(cb, 1) + " kN·m"),
q("Critério 1", "0,6·Mw < MDL/1,5 + MDLR → " + p(eb, 1) + " < " + p(fb, 1), ib ? "atende" : "não atende"),
q("Critério 2", "Mw < (MDL + MF)/2 + MDLR → " + p(gb, 1) + " < " + p(hb, 1), jb ? "atende" : "não atende")
], resistencia: Math.min(fb / 0.6, hb), solicitante: db, unidade: "kN·m", razao: mb ? 0 : Math.max(eb / fb, gb / hb), ok: (ib && jb) || mb, info: mb, conferir: true });
if (!(ib && jb) && !mb) Pa.problemas.push({ tipo: "tombamento", texto: "O tanque sem ancoragem não atende ao tombamento sob o vento (API 650, 5.11.2) e a ancoragem foi recusada.", solucoes: [{ id: "ancorar", texto: "Ancorar (chumbadores)" }, { id: "geometria", texto: "Tanque mais baixo e mais largo" }] });
var nb = Ua.total, ob = Math.max(0, nb - Ta.Fsuccao), pb = 0.4 * ob, qb = Ta.F > pb;
var rb = !!(Pa.teto && Pa.teto.caibros), sb = 0;
Qa.aneis.forEach(function (vb) { sb += r * Va * vb.largura * Math.max(0, vb.t - Oa.CA) / 1000 * t * s / 1000; });
sb += Ua.cantoneira + Ua.aneis + (Pa.teto && Pa.teto.t > 0 ? Ua.teto * Math.max(0, Pa.teto.t - Oa.CAteto) / Pa.teto.t : 0) * (rb ? 0.5 : 1) + (Ua.caibros || 0) * (rb ? 0.5 : 0);
var tb = { MDL: k($a), MDLR: k(ab), wL: m(bb), MF: k(cb), Mw: k(db), criterio1: ib, criterio2: jb, ancorado: mb, deslizamento: !qb, W2: k(sb) };
if (mb) tb.chumbadores = ha(Oa, Pa, Ta, sb, qb);
var ub = qb ? (mb && tb.chumbadores ? tb.chumbadores.razaoCisal : Ta.F / pb) : Ta.F / pb;
Pa.verificacoes.push({ nome: "Deslizamento sob vento (tanque vazio)", item: "API 650, 5.11.4 (atrito máximo 0,40 da força contra o fundo)", passos: [
q("Força horizontal do vento", "F", p(Ta.F, 1) + " kN"),
q("Força contra o fundo", "peso do tanque vazio − levantamento do vento no teto = " + p(nb, 1) + " − " + p(Ta.Fsuccao, 1), p(ob, 1) + " kN"),
q("Atrito resistente", "0,40 × força contra o fundo", p(pb, 1) + " kN"),
q("Se o atrito não vence", qb ? (mb ? "cortante nos chumbadores, verificado na ancoragem (interação tração + cisalhamento)" : "tanque sem ancoragem: desliza") : "o atrito vence", qb ? (mb ? "razão " + p(ub, 3) : "desliza") : "não desliza")
], resistencia: 1, solicitante: ub, unidade: "", razao: ub, ok: ub <= 1 + 1e-9, conferir: true });
if (qb && !mb) Pa.problemas.push({ tipo: "deslizamento", texto: "O vento faz o tanque vazio deslizar (atrito 0,40) e a ancoragem foi recusada.", solucoes: [{ id: "ancorar", texto: "Ancorar (chumbadores)" }] });
if (mb) Pa.decisoes.push({ tema: "Ancoragem", decisao: tb.chumbadores ? tb.chumbadores.n + " chumbadores " + tb.chumbadores.nome + " no círculo de " + p(tb.chumbadores.dc, 2) + " m" : "ancorar", motivo: Oa.ancoragem === "sempre" ? "pedida pelo usuário" : ((ib && jb) ? "o atrito (0,40 da força contra o fundo, descontada a sucção do teto) não vence o vento — API 650, 5.11.4" : "o tanque sem ancoragem não atende " + (!ib ? "o critério 1 " : "") + (!jb ? "o critério 2 " : "") + "do tombamento (API 650, 5.11.2)") });
else Pa.decisoes.push({ tema: "Ancoragem", decisao: "Tanque sem chumbadores (só guias de montagem)", motivo: "os dois critérios de tombamento sob vento atendem com folga e o atrito vence o deslizamento" });
return tb;
}
var ga = [{ nome: "Ø 1\" (25,4 mm)", d: 25.4, Ar: 355 }, { nome: "Ø 1 1/4\" (31,8 mm)", d: 31.75, Ar: 574 }, { nome: "Ø 1 1/2\" (38,1 mm)", d: 38.1, Ar: 835 }, { nome: "Ø 1 3/4\" (44,5 mm)", d: 44.45, Ar: 1125 }, { nome: "Ø 2\" (50,8 mm)", d: 50.8, Ar: 1484 }];
function ha(Oa, Pa, Qa, Ra, Sa) {
var Ta = Oa.D, Ua = Ta + 0.3, Va = Math.max(4, Math.ceil(r * Ua / 3.0 - 1e-9)); Va = Math.ceil(Va / 4) * 4;
var Wa = Qa.Mcostado + Qa.Mteto, Xa = Math.max(0, Qa.Fsuccao + 4 * Wa / Ta - Ra), Ya = 250, Za = 0.8 * Ya, _a = 25.4 + g(Oa.CA, 0);
function $a(mb, nb) { var ob = Xa / mb, pb = Sa ? Qa.F / (mb / 2) : 0, qb = r * nb.d * nb.d / 4, rb = 0.75 * qb * 400 / 1.35 / 1000, sb = 0.4 * qb * 400 / 1.35 / 1000;
return { tB: ob, Vb: pb, sig: ob * 1000 / nb.Ar, FtRd: rb, FvRd: sb, inter: Sa ? Math.pow(1.4 * ob / rb, 2) + Math.pow(1.4 * pb / sb, 2) : 0 }; }
var ab = null, bb = null, cb = Va;
for (var db = cb; db <= 3 * cb && !ab; db += 4) for (var eb = 0; eb < ga.length; eb++) { if (ga[eb].d < _a - 1e-9) continue; var fb = $a(db, ga[eb]); if (fb.sig <= Za && fb.inter <= 1 + 1e-9) { ab = ga[eb]; bb = fb; Va = db; break; } }
if (!ab) { ab = ga[ga.length - 1]; Va = 3 * cb; bb = $a(Va, ab); }
var gb = bb.tB, hb = bb.Vb, ib = bb.sig, jb = bb.FtRd, kb = bb.FvRd, lb = bb.inter;
Pa.verificacoes.push({ nome: "Chumbadores (" + Va + " × " + ab.nome + ", " + Oa.acoChumbador + ")", item: "API 650, 5.12 (mínimo 4, espaçamento ≤ 3 m, Ø ≥ 1\" + corrosão) e Tabela 5-21a (vento: 0,8·fy na área de raiz)", passos: [
q("Número", "n ≥ π·dc/3 m, mínimo 4, múltiplo de 4; dc = D + 0,30 m = " + p(Ua, 2) + " m" + (Va > cb ? "; aumentado para passar na interação tração + cortante" : ""), String(Va)),
q("Levantamento no vento", "U = PWR·π·D²/4 + 4·MWH/D − W2 (W2 = costado e teto apoiado, corroídos) = " + p(Qa.Fsuccao, 1) + " + 4 × " + p(Wa, 1) + "/" + p(Ta, 2) + " − " + p(Ra, 1), p(Xa, 1) + " kN"),
q("Tração por chumbador", "tB = U/n", p(gb, 1) + " kN"),
q("Diâmetro", "≥ 1\" (25,4 mm) + corrosão " + p(g(Oa.CA, 0), 1) + " mm; o menor que passa na tração e na interação tração + cortante", p(_a, 1) + " mm → " + ab.nome),
q("Tensão na raiz", "σ = tB/Ar (Ar = " + ab.Ar + " mm²) ≤ 0,8·fy = " + p(Za, 0) + " MPa", p(ib, 1) + " MPa"),
q("Cisalhamento (se o atrito não vence)", Sa ? "V = F/(n/2) por chumbador; (1,4·tB/Ft,Rd)² + (1,4·V/Fv,Rd)² ≤ 1, Ft,Rd = " + p(jb, 1) + " kN, Fv,Rd = " + p(kb, 1) + " kN" : "o atrito vence: sem cisalhamento nos chumbadores", Sa ? p(hb, 1) + " kN → " + p(lb, 3) : "—")
], resistencia: Za, solicitante: ib, unidade: "MPa", razao: Math.max(ib / Za, lb), ok: ib <= Za && lb <= 1 + 1e-9, conferir: true });
Pa.naoVerificado.push("Cadeira de ancoragem no costado e tensão local no costado (API 650, 5.12.10; admissível 170 MPa no vento — Tabela 5-21a) e ancoragem do chumbador no concreto (projeto de fundação)");
Pa.incompleto = "cadeira de ancoragem (API 650, 5.12.10) e ancoragem no concreto pelo projeto de fundação";
Pa.problemas.push({ tipo: "ancoragem-tanque", critico: true, texto: "INCOMPLETO — " + Pa.incompleto + ": não calculadas aqui (" + Va + " × " + ab.nome + ", tração " + p(gb, 1) + " kN" + (Sa ? " e cortante " + p(hb, 1) + " kN" : "") + " por chumbador).",
solucoes: [{ id: "cadeira", texto: "Detalhar e verificar a cadeira de ancoragem e a tensão local no costado (API 650, 5.12.10; admissível da Tabela 5-21a) com a tração por chumbador deste memorial" },
{ id: "fundacao", texto: "Dimensionar a ancoragem do chumbador no concreto no projeto de fundação com a tração e o cortante por chumbador deste memorial" }] });
if (!(g(Oa.fckFundacao, 0) > 0) || Oa.fckFundacaoReferencia) {
Pa.aConfirmar = "fck do concreto da fundação (ancoragem do chumbador no concreto)";
Pa.problemas.push({ tipo: "fck-fundacao", critico: true, texto: "A CONFIRMAR: chumbadores do tanque — falta o fck do concreto da fundação: ancoragem do chumbador no concreto não verificada (" + Va + " × " + ab.nome + ", tração " + p(gb, 1) + " kN por chumbador).",
solucoes: [{ id: "fck", texto: "Informe o fck do concreto da base do tanque (campo \"fck do concreto da fundação\") e detalhe a ancoragem no projeto de fundação" }] });
}
return { n: Va, dc: m(Ua), nome: ab.nome, d: ab.d, U: l(Xa), tB: l(gb), V: l(hb), razaoCisal: m(lb), aco: Oa.acoChumbador, ancoragem: "cadeira de ancoragem no costado (API 650, 5.12.10 — detalhar)" };
}
function ia(Oa, Pa) {
var Qa = Math.round(g(Oa.sismo && Oa.sismo.zona, 0));
if (Qa <= 0) { Pa.decisoes.push({ tema: "Sismo", decisao: "Verificação sísmica dispensada (zona sísmica 0)", motivo: "NBR 15421: na zona 0 (ag ≤ 0,025·g) nenhum requisito de resistência sísmica é exigido — a maior parte do território brasileiro (texto de 2006; edição vigente 2023 — conferir o item e o mapa)" }); return { zona: 0, dispensado: true, ref: "NBR 15421:2006 (zona 0, categoria A) — conferir na 2023" }; }
if (Qa === 1) Pa.avisos.push("Zona sísmica 1: a NBR 15421 (2006) pede forças horizontais mínimas Fx = 0,01·wx nas duas direções; a edição de 2006 excluía tanques do escopo (vale a API 650, Anexo E).");
Pa.naoVerificado.push("Sismo (zona " + Qa + "): efeitos hidrodinâmicos (impulsivo/convectivo) pela API 650 Anexo E e NBR 15421 — exige estudo específico");
Pa.problemas.push({ tipo: "sismo", texto: "Zona sísmica " + Qa + ": a verificação sísmica do tanque é obrigatória e não foi feita aqui.", solucoes: [{ id: "anexo-e", texto: "Fazer a verificação sísmica (API 650, Anexo E / NBR 15421) em estudo específico" }] });
Pa.avisos.push("Zona sísmica " + Qa + ": a verificação sísmica do tanque (massa impulsiva e convectiva) NÃO foi feita.");
return { zona: Qa, dispensado: false };
}
function ja(Oa, Pa, Qa, Ra, Sa, Ta) {
var Ua = Oa.D, Va = r * Ua, Wa = 9.81 * Oa.G, Xa = r * Ua * Ua / 4;
var Ya = (Qa.costado + Qa.aneis + Qa.cantoneira + Qa.acessCostado + Qa.teto * (Qa.caibros ? 0.5 : 1) + (Qa.caibros || 0) * 0.5) / Va;
var Za = {
tipo: Oa.fundacao === "radier" ? "radier" : "anel",
G: { linha: l(Ya), fundo: m((Qa.fundo + (Qa.anular || 0)) / Xa), colunaCentral: Qa.colunaCarga ? k(Qa.colunaCarga) : 0, total: k(Qa.total), texto: "peso próprio (costado, teto, anéis, acessórios) por metro de anel; fundo por m²" },
L: { pressao: l(Wa * Ta), total: k(Wa * Ta * Xa), texto: "líquido de projeto (G = " + p(Oa.G, 2) + ", nível " + p(Ta, 2) + " m) — sobre o fundo" },
T: { pressao: l(9.81 * Ta), total: k(9.81 * Ta * Xa), texto: "teste hidrostático com água até o nível de projeto" },
W: { M: k(Ra.Mw), V: k(Ra.F), linhaMax: l(4 * Ra.Mw / (r * Ua * Ua)), succaoTeto: k(Ra.Fsuccao), texto: "vento: momento na base, cortante e variação da carga de linha ±4·M/(π·D²)" },
chumbadores: Sa && Sa.chumbadores ? { n: Sa.chumbadores.n, tracao: Sa.chumbadores.tB, cortante: Sa.chumbadores.V, dc: Sa.chumbadores.dc } : null,
nota: "Valores CARACTERÍSTICOS por caso (G, L, T, W): combinar pela NBR 8681 e dimensionar a base pela NBR 6122 (projeto de fundação). Base " + (Oa.fundacao === "radier" ? "em radier" : "anelar sob o costado, com aterro compactado e camada de areia/asfalto sob o fundo") + "."
};
return Za;
}
function ka(Oa, Pa) {
var Qa = Pa <= 50 ? 50 : (Pa <= 500 ? 100 : (Pa <= 5000 ? 200 : 300)), Ra = C[Oa.produto] || {};
if (Oa.tipo === "horizontal") Oa = { tipo: Oa.tipo, H: Oa.D, bordaLivre: 0.05 * Oa.D, hMorto: 0.15, teto: "horizontal" };
var Sa = [{ id: "entrada", nome: "Entrada", dn: Qa, onde: "costado", cota: Math.max(0.3, Oa.H - Oa.bordaLivre - 0.3), ang: 30 },
{ id: "saida", nome: "Saída", dn: Qa, onde: "costado", cota: Math.max(0.25, Oa.hMorto), ang: 150 },
{ id: "dreno", nome: "Dreno", dn: 50, onde: "costado", cota: 0.15, ang: 210 }];
if (Ra.agua) Sa.push({ id: "ladrao", nome: "Ladrão (extravasor)", dn: Qa, onde: "costado", cota: Math.max(0.3, Oa.H - Oa.bordaLivre + 0.05), ang: 60 });
if (Oa.teto !== "aberto") Sa.push({ id: "respiro", nome: "Respiro", dn: Math.max(50, Qa), onde: "teto", raio: 0.25, ang: 0 });
return Sa;
}
function la(Oa, Pa, Qa, Ra) {
var Sa = Oa.acessorios || {}, Ta = Oa.D, Ua = Oa.H, Va = { itens: [], massa: 0, area: 0 }, Wa = G;
var Xa = Sa.escada === "auto" || !Sa.escada ? (Ua > 6 && Ta >= 6 ? "helicoidal" : "marinheiro") : Sa.escada;
if (Oa.tipo === "horizontal" && Xa === "helicoidal") Xa = "marinheiro";
Va.escada = Xa;
if (Sa.escada === "auto" || !Sa.escada) Pa.decisoes.push({ tema: "Acesso ao teto", decisao: Xa === "helicoidal" ? "Escada helicoidal no costado" : (Xa === "marinheiro" ? "Escada de marinheiro com gaiola" : "Sem escada"), motivo: Xa === "helicoidal" ? "tanque alto (H > 6 m) e largo (D ≥ 6 m): a escada inclinada é mais segura para subir com ferramenta" : "tanque baixo ou estreito: a escada de marinheiro ocupa menos e atende à NR-12 com gaiola" });
function Ya(xb, yb, zb, Ab) { var Bb = { nome: xb, massa: k(yb), area: l(zb) }; Object.keys(Ab || {}).forEach(function (Cb) { Bb[Cb] = Ab[Cb]; }); Va.itens.push(Bb); Va.massa += yb; Va.area += zb; return Bb; }
var Za = Oa.tipo === "horizontal" ? Oa.D + Oa.alturaSela : Ua;
if (Xa === "helicoidal") {
var _a = Math.max(g(Sa.larguraEscada, 0.8), Wa.escada.larguraMin), $a = 0.20, ab = 0.24, bb = Math.atan($a / ab) * 180 / r, cb = Math.ceil(Za / $a), db = Math.max(0, Math.ceil(Za / Wa.escada.patamarCada - 1e-9) - 1);
var eb = cb * Math.sqrt($a * $a + ab * ab) + db * 0.8, fb = 2 * eb * 17.1 + cb * _a * ab * 0.00635 * t * 1.2 + db * 0.8 * _a * 40 + eb * 2 * 3 * 2.0 * 4.0;
Ya("Escada helicoidal", fb, eb * 2 * 0.6 + cb * _a * ab * 2 + eb * 6 * 0.15, { degraus: cb, espelho: $a, piso: ab, angulo: k(bb), largura: _a, comprimento: l(eb), patamares: db, patamarComp: 0.8, voltas: m((cb * ab + db * 0.8) / (r * (Ta + 2 * 0.05 + _a))) });
Pa.verificacoes.push({ nome: "Escada helicoidal — geometria", item: Wa.escada.fonte, passos: [
q("Degrau", "altura h = " + p($a * 100, 0) + " cm (≤ " + p(Wa.escada.alturaMax * 100, 0) + " cm); profundidade g = " + p(ab * 100, 0) + " cm (≥ " + p(Wa.escada.profundidadeMin * 100, 0) + " cm)", cb + " degraus"),
q("Regra do passo", "600 ≤ g + 2h ≤ 660 mm → " + p(ab * 1000, 0) + " + 2 × " + p($a * 1000, 0), p((ab + 2 * $a) * 1000, 0) + " mm"),
q("Inclinação", "tg α = h/g (faixa de " + Wa.escada.anguloMin + "° a " + Wa.escada.anguloMax + "° — Figura 1, conferir)", p(bb, 1) + "°"),
q("Plataformas de descanso", "a cada " + p(Wa.escada.patamarCada, 2) + " m de altura, largura ≥ " + p(Wa.escada.patamarLargura, 2) + " m", db + " patamar(es) de 0,80 m"),
q("Largura", "≥ " + p(Wa.escada.larguraMin, 2) + " m (NR-12) e ≥ " + p(Wa.api650.escadaLarguraMin, 2) + " m (API 650)", p(_a, 2) + " m"),
q("Guarda-corpo do lado de fora", Wa.guardaCorpo.fonte, p(Wa.guardaCorpo.altura, 2) + " m + 0,70 m + rodapé 0,20 m")
], resistencia: Wa.escada.gMais2hMax, solicitante: ab + 2 * $a, unidade: "m", razao: (ab + 2 * $a) / Wa.escada.gMais2hMax, ok: (ab + 2 * $a) >= Wa.escada.gMais2hMin && $a <= Wa.escada.alturaMax && _a >= Wa.escada.larguraMin, conferir: true });
} else if (Xa === "marinheiro") {
var gb = Wa.marinheiro, hb = Za, ib = hb > gb.gaiolaAcima, jb = hb > gb.lanceUnico ? Math.ceil(hb / gb.lanceMulti - 1e-9) : 1, kb = Math.ceil(hb / 0.30);
var lb = 2 * (hb + 1.1) * 6.3 + kb * 0.45 * 3.85 + (ib ? (Math.ceil((hb + 1.1 - gb.gaiolaDesde) / 1.2) * 2.2 * 4.5 + 5 * (hb + 1.1 - gb.gaiolaDesde) * 2.4) : 0) + (jb - 1) * 60;
Ya("Escada de marinheiro" + (ib ? " com gaiola" : ""), lb, (hb + 1.1) * 2 * 0.15 + kb * 0.45 * 0.08 + (ib ? (hb - 1) * 1.2 : 0), { altura: l(hb), prolongamento: 1.10, degraus: kb, passo: 0.30, largura: 0.45, barra: 0.025, gaiola: ib, gaiolaDesde: gb.gaiolaDesde, diamGaiola: 0.70, arcos: 1.20, afastamento: 0.20, lances: jb });
Pa.verificacoes.push({ nome: "Escada de marinheiro — geometria", item: gb.fonte, passos: [
q("Altura a vencer", "do piso ao topo; os montantes passam 1,10 m acima (item 13-d)", p(hb, 2) + " m"),
q("Gaiola", "obrigatória acima de " + p(gb.gaiolaAcima, 2) + " m, a partir de " + p(gb.gaiolaDesde, 2) + " m do piso; Ø de " + p(gb.diamGaiolaMin, 2) + " a " + p(gb.diamGaiolaMax, 2) + " m; barras verticais a ≤ 0,30 m e arcos a ≤ 1,50 m (13.1)", ib ? "com gaiola Ø 0,70 m, arcos a 1,20 m" : "dispensada"),
q("Degraus", "espaçamento de " + p(gb.espDegrauMin, 2) + " a " + p(gb.espDegrauMax, 2) + " m; 1º a ≤ 0,55 m do piso; barra de 25 a 38 mm; largura de " + p(gb.larguraMin, 2) + " a " + p(gb.larguraMax, 2) + " m; ≥ 0,15 m da estrutura", kb + " degraus Ø 25 mm a 0,30 m, largura 0,45 m, a 0,20 m do costado"),
q("Lances", "lance único até " + p(gb.lanceUnico, 0) + " m; acima, lances de até " + p(gb.lanceMulti, 0) + " m com plataforma de descanso (13-f/g)", jb > 1 ? jb + " lances" : "lance único")
], resistencia: jb > 1 ? gb.lanceMulti : gb.lanceUnico, solicitante: hb / jb, unidade: "m", razao: hb / jb / (jb > 1 ? gb.lanceMulti : gb.lanceUnico), ok: true, conferir: false });
if (jb > 1) Pa.decisoes.push({ tema: "Escada de marinheiro", decisao: jb + " lances com plataformas de descanso", motivo: "altura de " + p(hb, 1) + " m passa do lance único de 10 m (NR-12, Anexo III, item 13-f)" });
}
if (Sa.plataforma !== false && !(Sa.passarelaAnel && Oa.tipo !== "horizontal")) {
var mb = Oa.tipo === "horizontal" ? Math.min(2.0, Oa.L * 0.5) : 1.5, nb = 0.9, ob = mb * nb * 30 + 2 * (mb + nb) * 4 * 2.0 + 4 * 1.1 * 4.0;
Ya("Plataforma de topo com guarda-corpo", ob, mb * nb * 1.5 + 2 * (mb + nb) * 0.6, { comprimento: mb, largura: nb, guarda: Wa.guardaCorpo.altura });
}
if (Sa.passarelaAnel && Oa.tipo !== "horizontal") {
var pb = G.plataforma, qb = Math.max(g(Sa.larguraPassarela, 0.8), pb.larguraMin), rb = Ta / 2 + 0.05 + qb / 2, sb = 2 * r * rb, tb = sb * qb * 30 + 2 * r * (Ta / 2 + 0.05 + qb) * (2 * 4.0 + 0.2 * 0.003 * t) + Math.ceil(sb / 1.5) * (1.1 * 4.0 + 2 * qb * 6.1);
Ya("Passarela em volta do topo (manutenção)", tb, sb * qb * 1.5 + sb * 0.6, { largura: qb, perimetro: l(sb), cota: g(Sa.cotaPassarela, 0) > 0 ? g(Sa.cotaPassarela, 0) : null });
Pa.verificacoes.push({ nome: "Passarela em volta — geometria", item: pb.fonte + "; " + G.guardaCorpo.fonte, passos: [q("Largura útil", "≥ " + p(pb.larguraMin, 2) + " m", p(qb, 2) + " m"), q("Guarda-corpo do lado de fora", "travessão a 1,10 m, intermediário a 0,70 m, rodapé 0,20 m", "em todo o perímetro (" + p(sb, 1) + " m)")],
resistencia: qb, solicitante: pb.larguraMin, unidade: "m", razao: pb.larguraMin / qb, ok: qb >= pb.larguraMin, conferir: false });
Pa.naoVerificado.push("Passarela em volta: consoles e grade pela carga de uso (dimensionar pelo fabricante da grade e pela NBR 8800)");
}
if (Sa.guardaCorpoTeto !== false && Oa.tipo !== "horizontal" && Oa.teto !== "aberto") {
var ub = Math.min(r * Ta * 0.25, 12), vb = ub * (3 * 4.0) + Math.ceil(ub / 1.5) * 1.1 * 4.0;
Ya("Guarda-corpo no teto (trecho de acesso)", vb, ub * 0.6, { arco: l(ub), altura: Wa.guardaCorpo.altura });
}
var wb = Sa.bocais === "auto" || !Array.isArray(Sa.bocais) ? ka(Oa, Qa) : Sa.bocais;
Va.bocais = wb;
wb.forEach(function (xb) { var yb = g(xb.dn, 100) / 1000, zb = r * yb * 0.3 * 0.006 * t + r / 4 * Math.pow(yb + 0.12, 2) * 0.02 * t; Ya("Bocal " + xb.nome + " DN " + xb.dn, zb, r * yb * 0.3 * 2); });
if (Sa.bocaVisitaCostado && Oa.tipo === "vertical") Ya("Boca de visita no costado DN 600", 180, 2.5, { dn: 600 });
if (Sa.bocaVisitaTeto) Ya("Boca de visita no teto DN 600", 90, 1.5, { dn: 600 });
if (Sa.indicadorNivel) Ya("Indicador de nível (régua externa com boia)", 25 + Za * 3, Za * 0.2);
if (!(wb.some(function (xb) { return xb.id === "respiro"; })) && Oa.teto !== "aberto" && Oa.tipo !== "horizontal") Pa.naoVerificado.push("Respiro: sem bocal de respiro informado");
Pa.naoVerificado.push(Oa.tipo === "horizontal" ? "Bocais: diâmetros de PARTIDA (o processo define a vazão); reforço das aberturas do tanque horizontal não verificado" : "Bocais: diâmetros de PARTIDA (o processo define a vazão) — o reforço e os afastamentos estão verificados (API 650, 5.7)");
Pa.naoVerificado.push("Respiro / alívio de pressão e vácuo: dimensionar pela API 2000 (8ª ed., conferir) / ISO 28300 com as vazões de enchimento e esvaziamento (NR-13, 13.7.2.1: dispositivo conforme o código de construção)");
Va.massa = k(Va.massa); Va.area = l(Va.area);
return Va;
}
function ma() {
var Oa = f(), Pa = null;
try { var Qa = Oa && Oa.chapas ? Oa.chapas() : null; Pa = Qa && Qa.chapaGrossa && Qa.chapaGrossa.comprimentos_mm ? Qa.chapaGrossa.comprimentos_mm.arcelormittal_LTQ : null; } catch (Ra) { Pa = null; }
Pa = j(Pa).map(function (Ra) { return g(Ra, NaN) / 1000; }).filter(function (Ra) { return Ra >= 1.5 && Ra <= 15; });
return Pa.length ? { lista: Pa, fonte: "catálogo industrial (chapa grossa, comprimentos de estoque)" } : { lista: [2, 3, 6, 12], fonte: "chapa grossa: comprimentos de 2, 3, 6 e 12 m (catálogo ArcelorMittal — conferir com o fornecedor)" };
}
function na(Oa, Pa, Qa) {
var Ra = Oa.D, Sa = r * Ra, Ta = g(Oa.comprimentoChapa, 6), Ua = ma(), Va = [], Wa = Infinity, Xa = 0;
var Ya = Math.max(1, Math.ceil(Sa / Ta - 1e-9)), Za = Sa / Ya, _a = 360 / Ya;
Qa.aneis.forEach(function ($a, ab) {
var bb = (ab % 3) * _a / 3, cb = []; for (var db = 0; db < Ya; db++) cb.push(m(bb + _a * db));
Va.push({ i: $a.i, t: $a.t, largura: $a.largura, n: Ya, comprimento: m(Za), chapaComercial: m(Ta) + " × " + m($a.largura), sobra: m(Ta - Za), juntas: cb, defasagem: m(bb) });
if (ab > 0) {
var eb = Va[ab - 1], fb = Infinity;
cb.forEach(function (ib) { eb.juntas.forEach(function (jb) { var kb = Math.abs(ib - jb) % 360; kb = Math.min(kb, 360 - kb); if (kb < fb) fb = kb; }); });
var gb = fb * r / 180 * Ra / 2 * 1000, hb = 5 * Math.max($a.t, eb.t); if (gb < Wa) { Wa = gb; Xa = hb; }
}
});
if (Va.length > 1) Pa.verificacoes.push({ nome: "Plano de chapas — juntas verticais defasadas", item: "API 650, 5.1.5.2-a/b (juntas verticais de topo com penetração total, defasadas no mínimo 5·t entre anéis vizinhos)", passos: [
q("Chapas por anel", "n = ⌈π·D/L⌉ = ⌈" + p(Sa, 3) + "/" + p(Ta, 2) + "⌉, chapas iguais de π·D/n", Ya + " chapas de " + p(Za * 1000, 0) + " mm"),
q("Defasagem entre anéis", "1/3 da chapa (" + p(_a / 3, 2) + "°) — arco mínimo entre juntas de anéis vizinhos", p(Wa, 0) + " mm"),
q("Mínimo exigido", "5·t do anel mais grosso no ponto", p(Xa, 0) + " mm")
], resistencia: Wa, solicitante: Xa, unidade: "mm", razao: Xa / Wa, ok: Wa >= Xa, conferir: false });
return { aneis: Va, n: Ya, comprimento: m(Za), comprimentoComercial: Ta, comprimentos: Ua.lista, fonte: Ua.fonte, ref: "API 650, 5.1.5.2" };
}
var oa = {
2: { OD: 60.3, tn: 5.54, DR: 63, Do: 0, J: 150, HN: 175 }, 3: { OD: 88.9, tn: 7.62, DR: 92, Do: 265, J: 175, HN: 239 }, 4: { OD: 114.3, tn: 8.56, DR: 117, Do: 305, J: 175, HN: 259 },
6: { OD: 168.3, tn: 10.97, DR: 171, Do: 400, J: 200, HN: 306 }, 8: { OD: 219.1, tn: 12.7, DR: 222, Do: 485, J: 200, HN: 349 }, 10: { OD: 273.0, tn: 12.7, DR: 276, Do: 585, J: 225, HN: 399 },
12: { OD: 323.8, tn: 12.7, DR: 327, Do: 685, J: 225, HN: 449 }, 14: { OD: 355.6, tn: 12.7, DR: 359, Do: 750, J: 250, HN: 481 }, 16: { OD: 406.4, tn: 12.7, DR: 410, Do: 850, J: 250, HN: 531 },
18: { OD: 457.2, tn: 12.7, DR: 460, Do: 950, J: 250, HN: 581 }, 20: { OD: 508.0, tn: 12.7, DR: 511, Do: 1055, J: 275, HN: 634 }, 24: { OD: 609.6, tn: 12.7, DR: 613, Do: 1255, J: 300, HN: 734 },
ref: "API 650 (11ª ed.), Tabela 5-6a-(SI) — conferir na 14ª" };
var pa = { 50: 2, 80: 3, 100: 4, 150: 6, 200: 8, 250: 10, 300: 12, 350: 14, 400: 16, 450: 18, 500: 20, 600: 24 };
function qa(Oa) { var Pa = pa[Math.round(g(Oa, 100))]; if (Pa) return Pa; var Qa = 2, Ra = Infinity; Object.keys(pa).forEach(function (Sa) { var Ta = Math.abs(+Sa - g(Oa, 100)); if (Ta < Ra) { Ra = Ta; Qa = pa[Sa]; } }); return Qa; }
function ra(Oa) {
var Pa = Oa.d, Qa = Oa.t, Ra = Oa.treq, Sa = Oa.tn, Ta = Oa.CA || 0, Ua = Oa.Sd, Va = Math.min(1, Math.min(2 / 3 * 240, 2 / 5 * 415) / Ua);
var Wa = Pa * Ra, Xa = Pa * Math.max(0, Qa - Ra), Ya = Math.max(0, Sa - Ta), Za = 2 * Ya * (4 * Sa + Qa) * Va;
var _a = A(), $a = 0, ab = 0, bb = 0, cb = Oa.DR || Pa, db;
if (Xa + Za < Wa) {
var eb = _a.filter(function (jb) { return jb >= Qa - 1e-9 && jb <= 2 * Qa + 1e-9; }); if (!eb.length) eb = [Qa];
var fb = [Math.max(Oa.Do || 0, cb + 50), cb + Pa];
outer: for (var gb = 0; gb < fb.length; gb++) for (db = 0; db < eb.length; db++) {
var hb = Math.min((fb[gb] - cb) / 2, Pa / 2), ib = 2 * hb * (eb[db] - Ta * 0);
if (Xa + Za + ib >= Wa) { $a = eb[db]; ab = fb[gb]; bb = ib; break outer; }
$a = eb[db]; ab = fb[gb]; bb = ib;
}
}
return { Areq: Wa, Acos: Xa, Aneck: Za, Apad: bb, Adisp: Xa + Za + bb, tpad: $a, Do: ab, fNeck: Va, ok: Xa + Za + bb >= Wa - 1e-6 };
}
function sa(Oa, Pa, Qa, Ra, Sa) {
var Ta = [], Ua = Oa.D, Va = Ua / 2 * 1000, Wa = Qa.aneis, Xa = Qa.Sd, Ya = [], Za = 0;
j(Pa.acessorios && Pa.acessorios.bocais).forEach(function (kb) { Ta.push({ ref: kb, id: kb.id, nome: "Bocal " + kb.nome, dn: g(kb.dn, 100), onde: kb.onde || "costado", ang: g(kb.ang, 0), cota: g(kb.cota, 0.3), visita: false }); });
var _a = Oa.acessorios || {};
if (_a.bocaVisitaCostado && Oa.tipo === "vertical") Ta.push({ id: "visita-costado", nome: "Boca de visita do costado", dn: 600, onde: "costado", ang: 330, cota: 0.75, visita: true });
if (_a.bocaVisitaTeto && Oa.teto !== "aberto") Ta.push({ id: "visita-teto", nome: "Boca de visita do teto", dn: 600, onde: "teto", visita: true });
var $a = Ta.filter(function (kb) { return kb.onde === "costado"; });
function ab(kb) { for (var lb = 0; lb < Wa.length; lb++) if (kb >= Wa[lb].z0 - 1e-9 && kb <= Wa[lb].z0 + Wa[lb].largura + 1e-9) return Wa[lb]; return Wa[Wa.length - 1]; }
function bb(kb) {
var lb = qa(kb.dn), mb = kb.visita ? null : oa[lb], nb = ab(kb.cota), ob = nb.t;
var pb = kb.visita ? Math.max(10, ob) : (mb ? mb.tn : 12.7), qb = kb.visita ? 600 + 2 * pb : mb.OD, rb = kb.visita ? qb + 3 : mb.DR;
var sb = Math.max(nb.td, nb.tt), tb = (kb.visita || lb > 2) ? ra({ d: rb, t: ob, treq: sb, tn: pb, CA: Oa.CA, Sd: Xa, DR: rb, Do: kb.visita ? oa[24].Do : mb.Do }) : null;
var ub = tb && tb.tpad ? tb.tpad : 0, vb = ub ? Math.max(5, Math.min(Math.round(Math.min(ub, ob)), 40)) : Math.max(5, Math.round(Math.min(pb, ob))), wb = (ub ? tb.Do / 2 : qb / 2) + vb;
return { nps: lb, tb: mb, anel: nb, t: ob, tn: pb, OD: qb, DR: rb, treq: sb, rf: tb, tpad: ub, w: vb, rToe: wb };
}
function cb(kb) { return kb.t > 12.5 ? Math.max(8 * kb.w, 250) : 150; }
function db(kb) { return kb.t > 12.5 ? Math.max(8 * kb.w, 250) : Math.max(75, 2.5 * kb.t); }
function eb(kb, lb) { var mb = Math.max(kb.t, lb.t), nb = Math.max(kb.w, lb.w); return mb > 12.5 ? Math.max(8 * nb, 150) : Math.max(75, 2.5 * mb); }
function fb(kb, lb) { var mb = (Sa && Sa.aneis[lb.anel.i - 1]) || null; if (!mb) return Infinity; var nb = Infinity; mb.juntas.forEach(function (ob) { var pb = Math.abs(kb.ang - ob) % 360; pb = Math.min(pb, 360 - pb); nb = Math.min(nb, pb); }); return nb * r / 180 * Va - lb.rToe; }
function gb(kb, lb) { var mb = kb.cota * 1000, nb = lb.anel.z0 * 1000, ob = (lb.anel.z0 + lb.anel.largura) * 1000, pb = db(lb), qb = lb.anel.z0 > 0 ? pb : (lb.tpad ? pb : 75 + 8);
return Math.min(mb - nb - lb.rToe - qb, ob - mb - lb.rToe - pb); }
function hb(kb, lb) { var mb = kb.cota * 1000, nb = lb.anel.z0 * 1000, ob = (lb.anel.z0 + lb.anel.largura) * 1000; return Math.min(mb - nb, ob - mb) - lb.rToe; }
function ib(kb, lb, mb, nb) { var ob = Math.abs(kb.ang - mb.ang) % 360; ob = Math.min(ob, 360 - ob); var pb = ob * r / 180 * Va, qb = (kb.cota - mb.cota) * 1000; return Math.sqrt(pb * pb + qb * qb) - lb.rToe - nb.rToe; }
$a.forEach(function (kb, lb) {
var mb = bb(kb), nb = kb.visita ? 0.75 : (mb.tb ? mb.tb.HN / 1000 : 0.3);
if (kb.cota < nb - 1e-9) { Ya.push(kb.nome + ": centro subiu de " + p(kb.cota, 3) + " para " + p(nb, 3) + " m (altura mínima HN da Tabela 5-6a)"); kb.cota = nb; mb = bb(kb); }
var ob = function (Bb, Cb) { if (fb(Bb, Cb) < cb(Cb) - 1e-6) return false; if (gb(Bb, Cb) < -1e-6) return false;
for (var Db = 0; Db < lb; Db++) { var Eb = $a[Db], Fb = bb(Eb); if (ib(Bb, Cb, Eb, Fb) < eb(Cb, Fb) - 1e-6) return false; } return true; };
if (!ob(kb, mb)) {
var pb = kb.ang, qb = kb.cota, rb = false;
var sb = [qb], tb = Math.max(nb, mb.anel.z0), ub = mb.anel.z0 + mb.anel.largura;
for (var vb = 0.05; vb < mb.anel.largura; vb += 0.05) { if (qb + vb <= ub) sb.push(m(qb + vb)); if (qb - vb >= tb) sb.push(m(qb - vb)); }
for (var wb = 0; wb < sb.length && !rb; wb++) for (var xb = 0; xb <= 60 && !rb; xb += 1) for (var yb = -1; yb <= 1 && !rb; yb += 2) {
var zb = { ang: ((pb + yb * xb) % 360 + 360) % 360, cota: sb[wb], dn: kb.dn, visita: kb.visita }; var Ab = bb(zb);
if (ob(zb, Ab)) { kb.ang = k(zb.ang); kb.cota = m(zb.cota); rb = true; }
}
if (rb && (Math.abs(kb.ang - pb) > 1e-6 || Math.abs(kb.cota - qb) > 1e-6)) Ya.push(kb.nome + ": de " + p(pb, 0) + "° / " + p(qb, 2) + " m para " + p(kb.ang, 0) + "° / " + p(kb.cota, 2) + " m (afastar das juntas do costado e das outras aberturas — 5.7.3)");
if (!rb) { Za++; Pa.problemas.push({ tipo: "abertura", texto: kb.nome + ": não cabe com os afastamentos da 5.7.3 no anel " + mb.anel.i + ".", solucoes: [{ id: "insert", texto: "Usar chapa de inserção (insert plate) ou mudar a abertura de anel" }] }); }
}
if (kb.ref) { kb.ref.ang = kb.ang; kb.ref.cota = kb.cota; }
});
var jb = [];
$a.forEach(function (kb, lb) {
var mb = bb(kb), nb = mb.rf, ob = [], pb = true, qb = 0;
ob.push(q("Posição", "anel " + mb.anel.i + " (t = " + p(mb.t, 1) + " mm); centro a " + p(kb.cota, 3) + " m, " + p(kb.ang, 0) + "°", "NPS " + (kb.visita ? "24 (DN 600)" : mb.nps)));
if (!nb) ob.push(q("Reforço", "abertura até NPS 2: dispensada (5.7.2.1)", "sem chapa"));
else {
ob.push(q("Área exigida", "A = d·t_req = " + p(mb.DR, 0) + " × " + p(mb.treq, 2) + " (t_req = máx(td; tt) no anel — 5.7.2.1)", p(nb.Areq, 0) + " mm²"));
ob.push(q("Excesso do costado", "(t − t_req)·d = (" + p(mb.t, 1) + " − " + p(mb.treq, 2) + ") × " + p(mb.DR, 0) + " (5.7.2.3-d)", p(nb.Acos, 0) + " mm²"));
ob.push(q("Pescoço", "2·(tn − CA)·(4·tn + t)·f, tn = " + p(mb.tn, 2) + " mm" + (kb.visita ? " (boca de visita: tn ≥ máx(10 mm; t) adotado — conferir Tabela 5-4a)" : " (Tabela 5-6a)") + ", f = " + p(nb.fNeck, 3) + " (A106 Gr B — 5.7.2.3-e, 5.7.2.4)", p(nb.Aneck, 0) + " mm²"));
ob.push(q("Chapa de reforço", nb.tpad ? "Ø " + p(nb.Do, 0) + " × " + p(nb.tpad, 1) + " mm (efetiva até d/2 de cada lado do furo — 5.7.2.3)" : "não precisa (costado e pescoço bastam)", p(nb.Apad, 0) + " mm²"));
ob.push(q("Área disponível", "costado + pescoço + chapa", p(nb.Adisp, 0) + " mm² ≥ " + p(nb.Areq, 0)));
pb = pb && nb.ok; qb = Math.max(qb, nb.Areq / Math.max(nb.Adisp, 1e-9));
ob.push(q("Solda pescoço–costado", "penetração total através do costado e da chapa de reforço (5.7.2.2)", "penetração total"));
if (nb.tpad) {
var rb = nb.Apad * Xa / 1000, sb = 0.49 * Xa * mb.w * (r * nb.Do / 2) / 1000, tb = 0.49 * Xa * Math.min(mb.tn, nb.tpad) * (r * mb.OD / 2) / 1000, ub = nb.Aneck * Xa / 1000;
ob.push(q("Solda da periferia da chapa", "F = A_chapa·Sd = " + p(rb, 1) + " kN ≤ 0,49·Sd·w·(π·Do/2), filete w = mín(tchapa; t) = " + mb.w + " mm (5.7.2.6; fator 0,49 de cisalhamento do filete da ASME VIII-1 UW-15 como referência — conferir)", p(sb, 1) + " kN"));
ob.push(q("Solda chapa–pescoço", "F = A_pescoço·Sd = " + p(ub, 1) + " kN ≤ 0,49·Sd·mín(tn; tchapa)·(π·OD/2) (5.7.2.5)", p(tb, 1) + " kN"));
pb = pb && rb <= sb && ub <= tb; qb = Math.max(qb, rb / sb, ub / tb);
}
}
var vb = fb(kb, mb), wb = hb(kb, mb), xb = cb(mb), yb = db(mb), zb = gb(kb, mb);
if (mb.anel.z0 === 0 && !mb.tpad && kb.cota * 1000 - mb.rToe < mb.anel.largura * 500) yb = Math.min(yb, 83);
ob.push(q("Afastamento das juntas verticais", "do pé da solda à junta mais próxima do anel ≥ " + (mb.t > 12.5 ? "máx(8·w; 250 mm)" : "150 mm") + " (5.7.3.1-a / 5.7.3.2)", p(vb, 0) + " ≥ " + p(xb, 0) + " mm"));
ob.push(q("Afastamento das juntas horizontais / do fundo", "≥ " + (mb.t > 12.5 ? "máx(8·w; 250 mm)" : "máx(75 mm; 2,5·t)") + "; sem chapa, do fundo: 75 mm até o pé da solda costado-fundo (5.7.3.1 a 5.7.3.3)", p(wb, 0) + " mm (folga " + p(zb, 0) + " mm)"));
var Ab = Infinity, Bb = 0; $a.forEach(function (Db, Eb) { if (Eb === lb) return; var Fb = bb(Db), Gb = ib(kb, mb, Db, Fb); if (Gb < Ab) { Ab = Gb; Bb = eb(mb, Fb); } });
if (isFinite(Ab)) ob.push(q("Afastamento entre aberturas", "pé a pé ≥ " + (mb.t > 12.5 ? "máx(8·w; 150 mm)" : "máx(75 mm; 2,5·t)") + " (5.7.3.1-b / 5.7.3.2)", p(Ab, 0) + " ≥ " + p(Bb, 0) + " mm"));
var Cb = !isFinite(Ab) || Ab >= Bb - 1e-6;
pb = pb && vb >= xb - 1e-6 && zb >= -1e-6 && Cb;
qb = Math.max(qb, xb / Math.max(vb, 1e-9), zb >= 0 ? (wb > 0 ? (wb - zb) / wb : 1) : 1 + Math.abs(zb) / 100, isFinite(Ab) ? Bb / Math.max(Ab, 1e-9) : 0);
Pa.verificacoes.push({ nome: "Abertura — " + kb.nome + (kb.visita ? "" : " DN " + kb.dn), item: "API 650, 5.7.2 (reforço), 5.7.3 (afastamentos) e Tabela 5-6a", passos: ob, resistencia: 1, solicitante: qb, unidade: "", razao: qb, ok: pb, conferir: true });
jb.push({ id: kb.id, nome: kb.nome, onde: "costado", dn: kb.dn, nps: mb.nps, ang: k(kb.ang), cota: m(kb.cota), anel: mb.anel.i, t: mb.t, tn: l(mb.tn), OD: k(mb.OD), furo: k(mb.DR), reforco: nb && nb.tpad ? { Do: k(nb.Do), t: nb.tpad, solda: mb.w } : null, Areq: nb ? k(nb.Areq) : 0, Adisp: nb ? k(nb.Adisp) : 0, ok: pb });
});
Ta.filter(function (kb) { return kb.onde === "teto"; }).forEach(function (kb) {
if (!(Ra && Ra.t > 0)) return;
var lb = qa(kb.dn), mb = [], nb = true, ob = 0, pb = kb.visita ? 625 : (oa[lb] ? oa[lb].OD + 6 : g(kb.dn, 100) + 10), qb = Math.max(5, (Ra.t || 5) - Oa.CAteto), rb = null;
if (!kb.visita && lb <= 6) mb.push(q("Reforço", "bocal de teto até NPS 6: chapa de reforço não exigida (Tabela 5-14a, nota a)", "sem chapa"));
else {
var sb = ra({ d: pb, t: Ra.t, treq: qb, tn: kb.visita ? 6 : (oa[lb] ? oa[lb].tn : 6), CA: Oa.CAteto, Sd: Xa, DR: pb, Do: 2 * pb });
mb.push(q("Furo no teto", kb.visita ? "Dp = 625 mm (Tabela 5-13a, boca de visita de 600 mm; pescoço ≥ 6 mm)" : "Dp ≈ OD do pescoço", p(pb, 0) + " mm"));
mb.push(q("Área exigida", "A = Dp·t_req do teto = " + p(pb, 0) + " × " + p(qb, 2), p(sb.Areq, 0) + " mm²"));
mb.push(q("Área disponível", "excesso do teto + pescoço + chapa " + (sb.tpad ? "Ø " + p(sb.Do, 0) + " × " + p(sb.tpad, 1) + " mm" : "(não precisa)"), p(sb.Adisp, 0) + " mm²"));
nb = sb.ok; ob = sb.Areq / Math.max(sb.Adisp, 1e-9); rb = sb.tpad ? { Do: k(sb.Do), t: sb.tpad, solda: Math.max(5, Math.round(0.7 * sb.tpad)) } : null;
}
Pa.verificacoes.push({ nome: "Abertura — " + kb.nome + (kb.visita ? "" : " DN " + kb.dn), item: kb.visita ? "API 650, 5.8.4 e Tabela 5-13a; reforço pela área (critério da 5.7.2 aplicado ao teto — conferir)" : "API 650, 5.8.5.6 e Tabela 5-14a", passos: mb, resistencia: 1, solicitante: ob, unidade: "", razao: ob, ok: nb, conferir: true });
jb.push({ id: kb.id, nome: kb.nome, onde: "teto", dn: kb.dn, nps: lb, furo: k(pb), reforco: rb, ok: nb });
});
Ya.forEach(function (kb) { Pa.decisoes.push({ tema: "Aberturas", decisao: kb, motivo: "API 650, Tabela 5-6a e 5.7.3" }); });
return { lista: jb, problemas: Za, tabela: oa.ref };
}
function ta(Oa, Pa) {
var Qa = {}, Ra = [];
function Sa(Ua, Va, Wa) { if (!(Va > 0)) return; if (!Qa[Ua]) { Qa[Ua] = { tipo: Ua, m: 0, itens: [] }; Ra.push(Ua); } Qa[Ua].m += Va; Qa[Ua].itens.push(Wa); }
j(Oa.solda).forEach(function (Ua) {
var Va = /juntas verticais|juntas horizontais|longitudinais|circunferenciais|juntas radiais/.test(Ua.item) ? "Topo, penetração total" : (/Costado-fundo|Tampo-costado/.test(Ua.item) ? "Filete dos dois lados" : (/sobrepostas|Teto — juntas/.test(Ua.item) ? "Filete de junta sobreposta" : "Filete"));
Sa(Va, Ua.m, Ua.item);
});
j(Pa && Pa.lista).forEach(function (Ua) {
var Va = (Ua.OD || Ua.furo || 100) / 1000;
Sa("Penetração total (pescoço–costado/teto)", r * Va, Ua.nome);
if (Ua.reforco) { Sa("Filete (chapa de reforço)", r * Ua.reforco.Do / 1000 + r * Va, Ua.nome); }
});
var Ta = 0; Ra.forEach(function (Ua) { Qa[Ua].m = k(Qa[Ua].m); Ta += Qa[Ua].m; });
return { tipos: Ra.map(function (Ua) { return Qa[Ua]; }), total: k(Ta) };
}
function ua(Oa, Pa, Qa) {
var Ra = Math.ceil(Oa / Pa - 1e-9), Sa = 0, Ta = [];
for (var Ua = 0; Ua < Ra; Ua++) { var Va = -Oa / 2 + Ua * Pa, Wa = Math.min(Oa / 2, Va + Pa), Xa = Math.abs(Va) < Math.abs(Wa) ? Va : Wa; if (Va < 0 && Wa > 0) Xa = 0; var Ya = 2 * Math.sqrt(Math.max(0, Oa * Oa / 4 - Xa * Xa)); var Za = Math.ceil(Ya / Qa - 1e-9); Ta.push({ corda: m(Ya), chapas: Za }); Sa += Za; }
return { faixas: Ta, total: Sa };
}
function va(Oa, Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = Oa.D, Xa = Oa.larguraChapa, Ya = Oa.comprimentoChapa, Za = [], _a = [], $a = [];
var ab = Math.ceil(r * Wa / Ya - 1e-9);
Qa.aneis.forEach(function (rb) { Za.push({ item: "Costado — anel " + rb.i, t: rb.t, L: Ya, B: rb.largura, qtd: ab, massa: k(rb.massa), obs: "calandrada (Ø " + p(Wa, 2) + " m)" }); });
var bb = ua(Ra.Dext, Xa, Ya);
Za.push({ item: "Fundo", t: Ra.t, L: Ya, B: Xa, qtd: bb.total, massa: k(r * Ra.Dext * Ra.Dext / 4 * Ra.t / 1000 * t), obs: "sobreposta; recorte em arco" });
if (Ra.anular) { var cb = Math.ceil(r * Wa / Ya - 1e-9); Za.push({ item: "Fundo — anel anular", t: Ra.anular.t, L: Ya, B: Ra.anular.largura, qtd: cb, massa: k(r * Wa * Ra.anular.largura * Ra.anular.t / 1000 * t), obs: "segmentos soldados de topo" }); }
if (Sa.t > 0) { var db = Sa.area, eb = Math.ceil(db * 1.12 / (Ya * Xa) - 1e-9); Za.push({ item: "Teto (" + Sa.rotulo + ")", t: Sa.t, L: Ya, B: Xa, qtd: eb, massa: k(Sa.massa), obs: "área desenvolvida " + p(db, 1) + " m² + 12 % de recorte" }); }
Ta.aneis.forEach(function (rb, sb) { Za.push({ item: "Anel de contraventamento " + (rb.tipo === "topo" ? "de topo" : (sb + 1)), t: rb.secao.t, L: Ya, B: rb.secao.b / 1000, qtd: Math.ceil(r * (Wa + rb.secao.b / 1000) / Ya - 1e-9), massa: k(r * (Wa + rb.secao.b / 1000) * rb.secao.b / 1000 * rb.secao.t / 1000 * t), obs: "segmentos curvos" }); });
var fb = Qa.aneis.length;
_a.push({ item: "Costado — juntas verticais (topo, penetração total)", m: k(ab * Oa.H) });
if (fb > 1) _a.push({ item: "Costado — juntas horizontais (topo, penetração total)", m: k((fb - 1) * r * Wa) });
_a.push({ item: "Costado-fundo (filete dos dois lados)", m: k(2 * r * Wa) });
_a.push({ item: "Fundo — juntas sobrepostas (filete)", m: k(bb.total * (Ya + Xa) / 2 + r * Ra.Dext) });
if (Ra.anular) _a.push({ item: "Anel anular — juntas radiais e anel interno", m: k(Math.ceil(r * Wa / Ya) * Ra.anular.largura + r * (Wa - 2 * Ra.anular.interna)) });
if (Sa.t > 0) { _a.push({ item: "Teto — juntas (filete)", m: k(Sa.area / (Ya * Xa) * (Ya + Xa) / 1.0) }); _a.push({ item: "Teto-cantoneira e cantoneira-costado", m: k(2 * r * Wa) }); }
Ta.aneis.forEach(function (rb) { _a.push({ item: "Anel de contraventamento a " + p(rb.cota, 2) + " m", m: k(2 * r * Wa) }); });
var gb = 0; _a.forEach(function (rb) { gb += rb.m; });
var hb = Oa.H;
$a.push({ item: "Costado — externa", m2: k(r * (Wa + Qa.aneis[0].t / 1000) * hb) });
$a.push({ item: "Costado — interna" + ((C[Oa.produto] || {}).potavel ? " (revestimento atóxico p/ água potável)" : ""), m2: k(r * Wa * hb) });
$a.push({ item: "Fundo — face superior (interna)", m2: k(r * Wa * Wa / 4) });
$a.push({ item: "Fundo — face inferior (proteção antes da montagem)", m2: k(r * Ra.Dext * Ra.Dext / 4) });
if (Sa.t > 0) { $a.push({ item: "Teto — externa", m2: k(Sa.area) }); $a.push({ item: "Teto — interna", m2: k(Sa.area) }); }
if (Sa.caibros && Sa.caibros.perfil) { var ib = e(), jb = ib ? ib.obter(Sa.caibros.perfil) : null; if (jb) $a.push({ item: "Caibros e coluna", m2: k(jb.per * Sa.geratriz * Sa.caibros.n + r * 0.2 * (Sa.coluna ? Sa.coluna.L : 0)) }); }
$a.push({ item: "Acessórios (escada, plataforma, bocais)", m2: k(Ua.area) });
var kb = 0, lb = 0; $a.forEach(function (rb) { if (/interna/.test(rb.item)) kb += rb.m2; else lb += rb.m2; });
var mb = r * Wa * Wa / 4 * Oa.H, nb = Oa.H - Oa.bordaLivre, ob = r * Wa * Wa / 4 * (nb - Oa.hMorto);
var pb = f(), qb = null; try { qb = pb && pb.sistemaPintura ? pb.sistemaPintura("C3", "M") : null; } catch (rb) { qb = null; }
return { volumeNominal: l(mb), volumeUtil: l(ob), volumeProjeto: l(r * Wa * Wa / 4 * nb), chapas: Za, solda: _a, soldaTotal: k(gb), pintura: $a, pinturaInterna: k(kb), pinturaExterna: k(lb), sistemaPintura: qb ? { id: qb.id, nome: qb.nome || qb.id, eps: qb.epsSoma_um || null, ambiente: "C3 (ISO 12944-2) — de partida, conferir o ambiente da obra" } : null };
}
function wa(Oa, Pa) {
var Qa = Oa.H - Oa.bordaLivre;
var Ra = T(Oa, Pa, Qa);
var Sa = V(Oa, Pa, Ra, Qa);
var Ta = aa(Oa, Pa, Ra);
var Ua = Oa.tipo === "elevado" ? Oa.alturaTorre : 0;
var Va = Q(Oa, Pa, Ua + Oa.H + (Ta.flecha || 0), Oa.D); if (Va.erro) { Pa.ok = false; Pa.motivo = Va.erro; return Pa; }
var Wa = ca(Oa, Pa, Ra, Ta, Va, Ua);
var Xa = da(Oa, Pa, Ra, Wa);
var Ya = r * Oa.D * Oa.D / 4 * (Qa - Oa.hMorto);
var Za = la(Oa, Pa, Ya, Ta);
Pa.acessorios = Za;
var _a = na(Oa, Pa, Ra), $a = sa(Oa, Pa, Ra, Ta, _a);
var ab = Y(Ta.cantoneira.cat);
var bb = { costado: 0, fundo: r * Sa.Dext * Sa.Dext / 4 * Sa.t / 1000 * t * s / 1000, anular: Sa.anular ? r * Oa.D * Sa.anular.largura * Sa.anular.t / 1000 * t * s / 1000 : 0,
teto: Ta.massa * s / 1000, caibros: Ta.caibros ? (Ta.caibros.massa + (Ta.coluna ? Ta.coluna.massa : 0)) * s / 1000 : 0, cantoneira: ab ? ab.massa * r * Oa.D * s / 1000 : 0,
aneis: 0, acessCostado: (h(Oa._acessKg) ? Oa._acessKg : Za.massa) * s / 1000 };
Ra.aneis.forEach(function (hb) { bb.costado += hb.massa * s / 1000; });
Xa.aneis.forEach(function (hb) { bb.aneis += r * (Oa.D + hb.secao.b / 1000) * hb.secao.b / 1000 * hb.secao.t / 1000 * t * s / 1000; });
bb.total = bb.costado + bb.fundo + bb.anular + bb.teto + bb.caibros + bb.cantoneira + bb.aneis + bb.acessCostado;
if (Ta.coluna) bb.colunaCarga = Ta.coluna.N + Ta.coluna.massa * s / 1000;
var cb = Oa.tipo === "elevado" ? null : fa(Oa, Pa, Ra, Sa, Ta, Wa, bb);
var db = ia(Oa, Pa);
var eb = Oa.tipo === "elevado" ? null : ja(Oa, Pa, bb, Wa, cb, Qa);
var fb = va(Oa, Pa, Ra, Sa, Ta, Xa, Za, cb);
fb.planoChapas = _a; fb.mapaSoldas = ta(fb, $a);
fb.chapas.forEach(function (hb) { var ib = /^Costado — anel (\d+)/.exec(hb.item); if (ib && _a.aneis[+ib[1] - 1]) { var jb = _a.aneis[+ib[1] - 1]; hb.obs = "calandrada (Ø " + p(Oa.D, 2) + " m); " + jb.n + " chapas de " + p(jb.comprimento * 1000, 0) + " mm cortadas de " + p(_a.comprimentoComercial * 1000, 0) + " mm; juntas defasadas " + p(jb.defasagem, 1) + "°"; } });
$a.lista.forEach(function (hb) { if (hb.reforco) fb.chapas.push({ item: "Chapa de reforço — " + hb.nome, t: hb.reforco.t, L: hb.reforco.Do / 1000, B: hb.reforco.Do / 1000, qtd: 1, massa: k(r / 4 * (Math.pow(hb.reforco.Do / 1000, 2) - Math.pow(hb.furo / 1000, 2)) * hb.reforco.t / 1000 * t), obs: "calandrada no " + (hb.onde === "teto" ? "teto" : "costado") + "; furo Ø " + p(hb.furo, 0) + " mm; furo de teste 6 mm" }); });
Pa.aberturas = $a;
var gb = function (hb) { return k(hb * 1000 / s); };
fb.pesos = { costado: gb(bb.costado), fundo: gb(bb.fundo + bb.anular), teto: gb(bb.teto), estruturaTeto: gb(bb.caibros), cantoneira: gb(bb.cantoneira), aneisVento: gb(bb.aneis), acessorios: gb(bb.acessCostado),
chumbadores: cb && cb.chumbadores ? k(cb.chumbadores.n * r / 4 * Math.pow(cb.chumbadores.d / 1000, 2) * 1.5 * t) : 0 };
fb.pesos.total = k(fb.pesos.costado + fb.pesos.fundo + fb.pesos.teto + fb.pesos.estruturaTeto + fb.pesos.cantoneira + fb.pesos.aneisVento + fb.pesos.acessorios + fb.pesos.chumbadores);
fb.pesoChapas = k(fb.pesos.costado + fb.pesos.fundo + fb.pesos.teto);
Pa.costado = Ra; Pa.fundo = Sa; Pa.teto = Ta; Pa.vento = { v0: Va.v0, v0Info: Va.v0Info, s1: Va.s1, s1Texto: Va.s1Texto, classe: Va.classe, categoria: Va.categoria, S3: Va.S3, s3: Va.s3, edicaoS3: Va.edicaoS3, lat: Va.lat, lon: Va.lon, ref: Va.ref, tanque: Wa };
Pa.contraventamento = Xa; Pa.acessorios = Za; Pa.estabilidade = cb; Pa.sismo = db; Pa.fundacao = eb; Pa.quantitativo = fb; Pa.pesosKN = bb;
Pa.geometria = { D: Oa.D, H: Oa.H, nivel: m(Qa), HD: m(Oa.H / Oa.D), aneis: Ra.n, bordaLivre: Oa.bordaLivre, hMorto: Oa.hMorto, flechaTeto: Ta.flecha || 0 };
return Pa;
}
function xa(Oa) {
var Pa = g(Oa.a, 50), Qa = g(Oa.b, Pa), Ra = g(Oa.t, 5), Sa = Qa * Ra, Ta = Qa / 2, Ua = Ra / 2, Va = (Pa - Ra) * Ra, Wa = Ra / 2, Xa = Ra + (Pa - Ra) / 2;
var Ya = Sa + Va, Za = (Sa * Ta + Va * Wa) / Ya, _a = (Sa * Ua + Va * Xa) / Ya, $a = Sa * (Ta - Za) * (Ua - _a) + Va * (Wa - Za) * (Xa - _a);
var ab = g(Oa.Ix, 0), bb = g(Oa.Iy, ab), cb = (ab + bb) / 2, db = Math.sqrt(Math.pow((ab - bb) / 2, 2) + $a * $a), eb = cb - db;
return { Iv: eb, Iu: cb + db, rv: Math.sqrt(eb / Oa.A), rx: Math.sqrt(Math.min(ab, bb) / Oa.A), bt: Math.max(Pa, Qa) / Ra };
}
function ya(Oa, Pa, Qa) {
var Ra = xa(Oa), Sa = 200000, Ta = Math.sqrt(Sa / Qa), Ua = Ra.bt, Va = Ua <= 0.45 * Ta ? 1 : (Ua <= 0.91 * Ta ? 1.34 - 0.76 * Ua / Ta : 0.53 * Sa / (Qa * Ua * Ua));
var Wa = Pa * 1000 / Ra.rx, Xa = Wa <= 80 ? 72 + 0.75 * Wa : 32 + 1.25 * Wa, Ya = Math.max(Xa, Pa * 1000 / Ra.rv);
var Za = r * r * Sa / (Ya * Ya), _a = Math.sqrt(Va * Qa / Za), $a = _a <= 1.5 ? Math.pow(0.658, _a * _a) : 0.877 / (_a * _a);
return { NcRd: $a * Va * Oa.A * Qa / 1.10 / 1000, esb: Ya, eq: Xa, Lrv: Pa * 1000 / Ra.rv, Q: Va, chi: $a, l0: _a, rv: Ra.rv, rx: Ra.rx, bt: Ua };
}
function za(Oa, Pa, Qa) {
var Ra = b("AcoAnalise", "./acoanalise.js"), Sa = e(); if (!Ra || !Sa || !Ra.analisar) return null;
var Ta = Qa.nP, Ua = Qa.nPan, Va = Qa.Ht, Wa = Qa.Rb, Xa = Qa.Rt, Ya = 45;
function Za(Ob, Pb) { var Qb = Ob.Ix * 1e-12, Rb = (Ob.Iy || Ob.Ix) * 1e-12; if (Pb) { var Sb = xa(Ob).Iv * 1e-12; Qb = Sb; Rb = Sb; } return { A: Ob.A * 1e-6, Iz: Qb, Iy: Rb, J: Math.max(Ob.J || 0, 1) * 1e-12 }; }
function _a(Ob, Pb) { return "n" + Ob + "_" + Pb; }
function $a(Ob, Pb) { var Qb = Wa + (Xa - Wa) * Pb / Ua, Rb = (Ya + 360 * Ob / Ta) * r / 180; return [Qb * Math.cos(Rb), Va * Pb / Ua, -Qb * Math.sin(Rb)]; }
function ab(Ob, Pb) { return Math.sqrt(Math.pow(Ob[0] - Pb[0], 2) + Math.pow(Ob[1] - Pb[1], 2) + Math.pow(Ob[2] - Pb[2], 2)); }
function bb(Ob, Pb, Qb) {
var Rb = [], Sb = [], Tb = [], Ub, Vb;
for (Ub = 0; Ub < Ta; Ub++) for (Vb = 0; Vb <= Ua; Vb++) { var Wb = $a(Ub, Vb); Rb.push({ id: _a(Ub, Vb), x: Wb[0], y: Wb[1], z: Wb[2] }); }
var Xb = { i: { ry: true, rz: true }, j: { ry: true, rz: true } }, Yb = Xb;
for (Ub = 0; Ub < Ta; Ub++) {
var Zb = (Ub + 1) % Ta, _b = $a(Ub, 0); _b = [_b[0], 0, _b[2]];
Tb.push({ no: _a(Ub, 0), ux: true, uy: true, uz: true });
for (Vb = 0; Vb < Ua; Vb++) {
Sb.push({ id: "P" + Ub + "_" + Vb, i: _a(Ub, Vb), j: _a(Ub, Vb + 1), secao: Za(Ob), vy: _b, nElem: 2 });
Sb.push({ id: "D" + Ub + "_" + Vb + "a", i: _a(Ub, Vb), j: _a(Zb, Vb + 1), secao: Za(Pb, true), libera: Yb });
Sb.push({ id: "D" + Ub + "_" + Vb + "b", i: _a(Zb, Vb), j: _a(Ub, Vb + 1), secao: Za(Pb, true), libera: Yb });
}
for (Vb = 1; Vb <= Ua; Vb++) Sb.push({ id: "T" + Ub + "_" + Vb, i: _a(Ub, Vb), j: _a(Zb, Vb), secao: Za(Vb === Ua && Qa.viga ? Qa.viga : Qb, Vb !== Ua || !Qa.viga), libera: Xb });
}
for (Ub = 0; Ub < Ta; Ub++) for (var $b = Ub + 2; $b < Ta; $b++) { if (Ub === 0 && $b === Ta - 1) continue; Sb.push({ id: "X" + Ub + "_" + $b, i: _a(Ub, Ua), j: _a($b, Ua), secao: Za(Pb, true), libera: Yb }); }
var ac = [{ tipo: "pesoProprio" }], bc = [], cc = { W0: [], W45: [] };
for (Ub = 0; Ub < Ta; Ub++) { ac.push({ tipo: "no", no: _a(Ub, Ua), F: [0, -(Qa.Wcuba + Qa.Wgrade) / Ta, 0, 0, 0, 0] }); bc.push({ tipo: "no", no: _a(Ub, Ua), F: [0, -Qa.Wagua / Ta, 0, 0, 0, 0] }); }
[["W0", 0], ["W45", 180 / Ta]].forEach(function (dc) {
var ec = dc[1] * r / 180, fc = [Math.cos(ec), 0, -Math.sin(ec)], gc = 0, hc = [], ic;
for (ic = 0; ic < Ta; ic++) { var jc = $a(ic, Ua), kc = jc[0] * fc[0] + jc[2] * fc[2]; hc.push(kc); gc += kc * kc; }
var lc = Qa.Fc * (Qa.zc - Va);
for (ic = 0; ic < Ta; ic++) cc[dc[0]].push({ tipo: "no", no: _a(ic, Ua), F: [Qa.Fc / Ta * fc[0], -lc * hc[ic] / gc + Qa.Fup / Ta, Qa.Fc / Ta * fc[2], 0, 0, 0] });
Qa.forcasPainel.forEach(function (mc, nc) { for (var oc = 0; oc < Ta; oc++) { [nc, nc + 1].forEach(function (pc) { if (pc === 0) return; cc[dc[0]].push({ tipo: "no", no: _a(oc, pc), F: [mc / 2 / Ta * fc[0], 0, mc / 2 / Ta * fc[2], 0, 0, 0] }); }); } });
});
return { nos: Rb, barras: Sb, apoios: Tb, casos: [{ id: "G", cargas: ac }, { id: "L", cargas: bc }, { id: "W0", cargas: cc.W0 }, { id: "W45", cargas: cc.W45 }] };
}
var cb = [{ id: "ELU1", nome: "1,25·G + 1,4·L", fatores: { G: 1.25, L: 1.4 }, segundaOrdem: true },
{ id: "ELU2a", nome: "1,25·G + 1,4·L + 1,4·W0", fatores: { G: 1.25, L: 1.4, W0: 1.4 }, segundaOrdem: true },
{ id: "ELU2b", nome: "1,25·G + 1,4·L + 1,4·W45", fatores: { G: 1.25, L: 1.4, W45: 1.4 }, segundaOrdem: true },
{ id: "ELU3a", nome: "1,0·G + 1,4·W0 (vazio)", fatores: { G: 1.0, W0: 1.4 }, segundaOrdem: true },
{ id: "ELU3b", nome: "1,0·G + 1,4·W45 (vazio)", fatores: { G: 1.0, W45: 1.4 }, segundaOrdem: true },
{ id: "SERV", nome: "1,0·G + 1,0·L + 1,0·W0 (característica)", fatores: { G: 1, L: 1, W0: 1 }, segundaOrdem: true }];
var db = Sa.listar("HSSC").map(function (Ob) { return Sa.obter(Ob); }).filter(Boolean).sort(function (Ob, Pb) { return Ob.massa - Pb.massa; });
var eb = Sa.listar("L").map(function (Ob) { return Sa.obter(Ob); }).filter(function (Ob) { return Ob && Ob.a === Ob.b; }).sort(function (Ob, Pb) { return Ob.massa - Pb.massa; });
var fb = (Qa.pilar && Sa.obter(Qa.pilar)) || db[10], gb = (Qa.diagonal && Sa.obter(Qa.diagonal)) || eb[2], hb = Sa.obter("L76X76X6.4") || eb[4], ib = null, jb;
var kb = Math.sqrt(Math.pow(Va / Ua, 2) + Math.pow((Wa - Xa) / Ua, 2)), lb = ab($a(0, 0), $a(1, 1)), mb = 2 * Wa * Math.sin(r / Ta);
function nb(Ob) {
var Pb = { pil: { Nc: 0, M: 0, comb: "" }, dg: { Nt: 0, Nc: 0, comb: "", combC: "" }, tr: { Nc: 0, comb: "" }, reac: { comp: 0, trac: 0, H: 0 }, ok: Ob.ok };
Object.keys(Ob.combinacoes).forEach(function (Qb) {
if (Qb === "SERV") return;
var Rb = Ob.combinacoes[Qb]; if (!Rb.ok) { Pb.ok = false; return; }
Object.keys(Rb.barras).forEach(function (Sb) {
var Tb = Rb.barras[Sb].estacoes || [], Ub = Sb.charAt(0);
Tb.forEach(function (Vb) {
var Wb = Math.sqrt(Vb.My * Vb.My + Vb.Mz * Vb.Mz);
if (Ub === "P") { if (-Vb.N > Pb.pil.Nc) { Pb.pil.Nc = -Vb.N; Pb.pil.comb = Qb; } if (Wb > Pb.pil.M) Pb.pil.M = Wb; }
else if (Ub === "D" || Ub === "X") { if (Vb.N > Pb.dg.Nt) { Pb.dg.Nt = Vb.N; Pb.dg.comb = Qb; } if (-Vb.N > Pb.dg.Nc) { Pb.dg.Nc = -Vb.N; Pb.dg.combC = Qb; } }
else if (Ub === "T") { if (-Vb.N > Pb.tr.Nc) { Pb.tr.Nc = -Vb.N; Pb.tr.comb = Qb; } }
});
});
Object.keys(Rb.reacoes || {}).forEach(function (Sb) { var Tb = Rb.reacoes[Sb]; if (Tb[1] > Pb.reac.comp) Pb.reac.comp = Tb[1]; if (Tb[1] < Pb.reac.trac) Pb.reac.trac = Tb[1]; var Ub = Math.sqrt(Tb[0] * Tb[0] + Tb[2] * Tb[2]); if (Ub > Pb.reac.H) Pb.reac.H = Ub; });
});
return Pb;
}
function ob(Ob, Pb) { var Qb = ba(Ob, kb, 250), Rb = Ob.Zx * 250 / 1.10 / 1e6, Sb = Pb.pil.Nc / Qb.NcRd, Tb = Pb.pil.M / Rb, Ub = Sb >= 0.2 ? Sb + 8 / 9 * Tb : Sb / 2 + Tb; return { c: Qb, MRd: Rb, int: Ub, ok: Ub <= 1 && Qb.esb <= 180 }; }
function pb(Ob) { return Math.min(Ob.A * 250 / 1.10, 0.75 * Ob.A * 400 / 1.35) / 1000; }
function qb(Ob, Pb) { var Qb = ya(Ob, lb / 2, 250); return { NtRd: pb(Ob), c: Qb, esb: Qb.esb, ok: Pb.dg.Nt <= pb(Ob) && Pb.dg.Nc <= Qb.NcRd && Qb.esb <= 200 }; }
function rb(Ob, Pb) { var Qb = ya(Ob, mb, 250); return { c: Qb, ok: Pb.tr.Nc <= Qb.NcRd && Qb.esb <= 200 }; }
var sb = null, tb = "2ª ordem", ub = 1, vb = null;
function wb(Ob) {
var Pb = Ra.analisar(Ob, { combinacoes: cb });
if (Pb && Pb.ok) { tb = "2ª ordem"; ub = 1; return Pb; }
var Qb = cb.map(function (Ub) { return { id: Ub.id, nome: Ub.nome, fatores: Ub.fatores }; }), Rb = Ra.analisar(Ob, { combinacoes: Qb });
if (!Rb || !Rb.ok || !Ra.flambagem) return Pb;
var Sb = Ra.flambagem(Ob, { combinacao: { id: "ELU2a", fatores: cb[1].fatores } }), Tb = Sb && Sb.ok && Sb.modos && Sb.modos.length ? Sb.modos[0].lambda : null;
if (!(Tb > 1.05)) return Pb;
vb = Tb; ub = 1 / (1 - 1 / Tb); tb = "1ª ordem × B2"; return Rb;
}
function xb(Ob) { if (ub === 1) return Ob; Ob.pil.Nc *= ub; Ob.pil.M *= ub; Ob.dg.Nt *= ub; Ob.dg.Nc *= ub; Ob.tr.Nc *= ub; Ob.reac.comp *= ub; Ob.reac.trac *= ub; Ob.reac.H *= ub; return Ob; }
var yb = null;
function zb(Ob, Pb) { for (var Qb = 0; Qb < Ob.length; Qb++) if (Ob[Qb].massa >= Pb.massa * 1.3) return Ob[Qb]; return null; }
for (var Ab = 0; Ab < 6; Ab++) {
var Bb = wb(bb(fb, gb, hb)); if (Bb && Bb.ok) break;
var Cb = zb(db, fb), Db = zb(eb, gb); if (!Cb && !Db) break;
if (Cb) fb = Cb; if (Db) gb = Db;
}
for (jb = 0; jb < 6; jb++) {
ib = wb(bb(fb, gb, hb));
if (!ib || !ib.ok) { if (yb) { ib = yb.res; sb = yb.env; tb = yb.metodo + " (esforços da rodada anterior: a torre contraventada quase não redistribui com a troca de perfil)"; ub = yb.amp; vb = yb.lamb; } break; }
sb = xb(nb(ib));
yb = { res: ib, env: sb, pil: fb, dg: gb, trv: hb, metodo: tb, amp: ub, lamb: vb };
var Eb = fb.nome + "|" + gb.nome + "|" + hb.nome, Fb = fb, Gb = gb, Hb = hb, Ib;
for (Ib = 0; Ib < db.length; Ib++) { if (ob(db[Ib], sb).ok) { Fb = db[Ib]; break; } }
for (Ib = 0; Ib < eb.length; Ib++) { if (qb(eb[Ib], sb).ok) { Gb = eb[Ib]; break; } }
for (Ib = 0; Ib < eb.length; Ib++) { if (rb(eb[Ib], sb).ok) { Hb = eb[Ib]; break; } }
fb = Fb; gb = Gb; hb = Hb;
if (fb.nome + "|" + gb.nome + "|" + hb.nome === Eb) break;
}
if (!ib || !ib.ok || !sb) return { ok: false, motivo: ib ? ib.motivo : "a análise não rodou" };
var Jb = ob(fb, sb), Kb = qb(gb, sb), Lb = rb(hb, sb), Mb = ib.combinacoes.SERV, Nb = 0;
if (Mb && Mb.ok) Object.keys(Mb.desloc || {}).forEach(function (Ob) { if (Ob.split("_")[1] === String(Ua)) { var Pb = Mb.desloc[Ob]; Nb = Math.max(Nb, Math.sqrt(Pb[0] * Pb[0] + Pb[2] * Pb[2])); } });
return { ok: true, pilar: fb, diagonal: gb, travessa: hb, env: sb, vp: Jb, vd: Kb, vt: Lb, iteracoes: jb + 1, nGL: ib.nGL, combs: cb, dTopo: Nb * ub, Lleg: kb, Ldg: lb, Ltr: mb, avisos: ib.avisos, metodo: tb, amp: ub, lambda: vb };
}
function Aa(Oa, Pa, Qa, Ra, Sa) {
var Ta = b("AcoLigCalc", "./acoligcalc.js"), Ua = e(), Va = {}; if (!Ta || !Ta.placaBase) { Pa.naoVerificado.push("Torre: ligações (o js/acoligcalc.js não carregou)"); return Va; }
var Wa = Ua ? Ua.obter(Qa) : null, Xa = Ua ? Ua.obter(Ra) : null;
if (Wa) {
var Ya = Wa.D || Wa.d || 150, Za = Wa.t || Wa.tn || 6;
var _a = g(Oa.fckFundacao, 0), $a = !(_a > 0) || !!Oa.fckFundacaoReferencia;
var ab = Ta.placaBase({ tipo: "rotulada", pilar: { d: Ya, bf: Ya, tw: Za, tf: Za }, aco: { fy: 250, fu: 400 }, chumbador: { id: "ASTM F1554 Gr.36", fy: 250, fu: 400 }, concreto: { fck: _a > 0 ? _a : 25, referencia: $a },
esforcos: [{ comb: Sa.combC || "ELU (compressão)", N: -Sa.Nc, Vx: Sa.V / Math.SQRT2, Vz: Sa.V / Math.SQRT2 }].concat(Sa.Nt > 0 ? [{ comb: Sa.combT || "ELU (arrancamento)", N: Sa.Nt, Vx: Sa.V / Math.SQRT2, Vz: Sa.V / Math.SQRT2 }] : []) });
j(ab.verificacoes).forEach(function (Gb) { Pa.verificacoes.push({ nome: "Torre — placa de base: " + Gb.nome, item: Gb.item + " (AcoLigCalc.placaBase; pilar tubular pela envoltória d = bf = Ø — conferir)", passos: Gb.passos, resistencia: Gb.resistencia, solicitante: Gb.solicitante, unidade: Gb.unidade, razao: Gb.razao, ok: Gb.razao <= 1 + 1e-9, conferir: true }); });
Va.placaBase = { ok: !!ab.ok, resumo: ab.resumo, dimensoes: ab.dimensoes, razao: ab.razao };
if (j(ab.pendenciasPlaca).length) {
var bb = ab.dimensoes && ab.dimensoes.chumbadores ? ab.dimensoes.chumbadores.ancoragem : null;
Va.placaBase.okVerificacoes = Va.placaBase.ok; Va.placaBase.ok = false; Va.placaBase.aConfirmar = Pa.aConfirmar = "fck do concreto da fundação (ancoragem do chumbador por aderência)";
Va.placaBase.pendencias = ab.pendenciasPlaca.slice();
Pa.problemas.push({ tipo: "fck-fundacao", critico: true, texto: "A CONFIRMAR: placa de base da torre — falta o fck do concreto da fundação: ancoragem do chumbador por aderência não verificada" + (bb ? " (os " + p(bb, 0) + " mm saíram com fck = 25 MPa de referência)" : "") + ".",
solucoes: [{ id: "fck", texto: "Informe o fck do concreto dos blocos da torre (campo \"fck do concreto dos blocos da torre\")" }] });
}
if (!ab.ok) Pa.problemas.push({ tipo: "ligacao", texto: "Placa de base do pilar da torre não fechou: " + (ab.governante || ""), solucoes: [{ id: "placa", texto: ab.sugestao || "Aumentar a placa ou os chumbadores" }] });
else Pa.decisoes.push({ tema: "Torre — placa de base", decisao: ab.resumo, motivo: "a menor placa e o menor chumbador que passam com a compressão, o arrancamento e o cortante da análise da torre" });
}
if (Xa) {
var cb = Math.max(Sa.Ndt, Sa.Ndc), db = Xa.t, eb = Xa.b || Xa.a, fb = eb <= 76.3 ? 15.88 : 19.05, gb = fb < 17 ? "5/8\"" : "3/4\"", hb = 825, ib = Ta.furoPadrao(fb);
var jb = Math.max(Math.ceil(1.75 * fb), 30), kb = Math.ceil(3 * fb), lb = Math.min(jb - ib / 2, kb - ib), mb = Ta.parafusoCisal(fb, hb, true), nb = Ta.pressaoContato(fb, db, 400, lb), ob = Math.min(mb, nb);
var pb = Math.max(2, Math.ceil(cb / ob - 1e-9)), qb = Math.round(eb * 0.55), rb = Ta.rasgamento({ t: db, fy: 250, fu: 400, lv: (pb - 1) * kb + jb, lt: eb - qb, dh: ib, furosV: pb - 0.5, furosT: 0.5, Cts: 1 });
var sb = B(Math.max(8, db + 1.6)), tb = 2 * (pb - 1) * kb * Math.tan(30 * r / 180) + ib * 2, ub = tb * sb * 250 / 1.10 / 1000;
var vb = 1.5 * kb, wb = sb / Math.sqrt(12), xb = 0.65 * vb / wb, yb = r * r * 200000 * (tb * Math.pow(sb, 3) / 12) / Math.pow(0.65 * vb, 2) / 1000, zb = Math.sqrt(tb * sb * 250 / 1000 / yb), Ab = zb <= 1.5 ? Math.pow(0.658, zb * zb) : 0.877 / (zb * zb), Bb = Ab * tb * sb * 250 / 1.10 / 1000;
var Cb = (pb - 1) * kb + 2 * jb + 40, Db = Math.max(5, Ta.pernaMinima(Math.max(sb, Wa ? (Wa.t || 6) : 6))), Eb = Ta.soldaFilete(Db, 2 * Cb, 485, 250);
var Fb = Math.max(cb / (pb * ob), Sa.Ndt / rb.Rd, Sa.Ndt / ub, Sa.Ndc / Bb, cb / Eb);
Pa.verificacoes.push({ nome: "Torre — ligação da diagonal (" + Ra + " em gusset)", item: "NBR 8800:2008, 6.3 (parafusos), 6.5.6 (rasgamento) e 6.2 (solda), pelos helpers do AcoLigCalc; gusset pela largura de Whitmore e flambagem com K = 0,65 (método de Thornton — conferir)", passos: [
q("Força na diagonal", "máx(tração; compressão) " + (Sa.fonte || "da análise da torre"), p(cb, 1) + " kN (tração " + p(Sa.Ndt, 1) + "; compressão " + p(Sa.Ndc, 1) + ")"),
q("Parafusos", pb + " × ASTM A325 Ø " + gb + " (furo " + p(ib, 1) + " mm), cisalhamento simples com rosca no plano: " + p(mb, 1) + " kN; contato na cantoneira (t = " + p(db, 1) + " mm, lf = " + p(lb, 1) + " mm): " + p(nb, 1) + " kN", p(pb * ob, 1) + " kN"),
q("Rasgamento da cantoneira", "lv = " + p((pb - 1) * kb + jb, 0) + " mm, lt = " + p(eb - qb, 0) + " mm (6.5.6)", p(rb.Rd, 1) + " kN"),
q("Gusset à tração (Whitmore)", "Lw = 2·(n − 1)·s·tg 30° + 2·dh = " + p(tb, 0) + " mm; t = " + p(sb, 1) + " mm; Lw·t·fy/1,10", p(ub, 1) + " kN"),
q("Gusset à compressão", "K·L = 0,65 × " + p(vb, 0) + " mm; λ0 = " + p(zb, 3) + ", χ = " + p(Ab, 3), p(Bb, 1) + " kN"),
q("Solda gusset–pilar", "2 filetes de " + Db + " mm × " + p(Cb, 0) + " mm (6.2.5)", p(Eb, 1) + " kN")
], resistencia: 1, solicitante: Fb, unidade: "", razao: Fb, ok: Fb <= 1 + 1e-9, conferir: true });
Va.diagonal = { parafusos: pb, d: gb, classe: "ASTM A325", gusset: { t: sb, L: k(Cb), Lw: k(tb) }, solda: Db, ok: Fb <= 1 };
if (Fb > 1) Pa.problemas.push({ tipo: "ligacao", texto: "Ligação da diagonal da torre não fechou (razão " + p(Fb, 2) + ").", solucoes: [{ id: "mais-parafusos", texto: "Mais parafusos, parafuso maior ou gusset mais grosso" }] });
}
Pa.naoVerificado.push("Torre: cruzamento das diagonais (parafuso no X), travessas e emendas dos pilares — não dimensionados");
return Va;
}
function Ba(Oa, Pa, Qa) {
var Ra = Oa.D, Sa = e(), Ta = Oa.CAfundo, Ua = 250, Va = 9.81 * Oa.G * Qa, Wa = Sa ? Sa.listar("W").map(function (ab) { return Sa.obter(ab); }).filter(Boolean) : [];
Wa.sort(function (ab, bb) { return ab.massa - bb.massa; });
function Xa(ab, bb, cb) { for (var db = 0; db < Wa.length; db++) { var eb = Wa[db], fb = eb.Zx * Ua / 1.10 / 1e6, gb = 5 * cb * Math.pow(bb * 1000, 4) / (384 * 200000 * eb.Ix); if (ab <= fb && gb <= bb * 1000 / 250) return { q: eb, MRd: fb, flecha: gb }; } return null; }
var Ya = null, Za = Pa.fundo.t, _a = A().filter(function (ab) { return ab >= Za - 1e-9 && ab <= 25.4; });
_a.forEach(function (ab) {
var bb = Va + (ab / 1000) * u, cb = 1.4 * bb / 1000, db = Math.pow(ab - Ta, 2) / 4 * Ua / 1.10, eb = Math.sqrt(10 * db / cb) / 1000;
var fb = Math.max(0, Math.ceil(Ra / eb - 1e-9) - 1), gb = Ra / (fb + 1), hb = 1.4 * bb * gb, ib = hb * Ra * Ra / 8, jb = fb ? Xa(ib, Ra, bb * gb) : { q: null, MRd: 0 };
var kb = hb * Ra / 2, lb = (fb * kb + 1.4 * bb * gb / 2 * Ra) / Ra, mb = lb * Ra * Ra / 8, nb = Xa(mb, Ra, lb / 1.4);
if (!jb || !nb) return;
var ob = r * Ra * Ra / 4 * ab / 1000 * t + (jb.q ? jb.q.massa * Ra * fb : 0) + nb.q.massa * Ra * 4;
if (!Ya || ob < Ya.massa) Ya = { t: ab, nb: fb, s: gb, sMax: eb, pK: bb, MdC: cb * gb * gb * 1e6 / 10, MRdC: db, vI: jb, MdI: ib, vP: nb, MdP: mb, massa: ob };
});
if (!Ya) { Pa.problemas.push({ tipo: "fundo-cuba", texto: "Fundo da cuba sobre a grelha: nenhuma combinação de chapa (até 25 mm) e vigas W fecha.", solucoes: [{ id: "fundo", texto: "Fundo cônico ou em domo, ou grelha projetada à parte" }] }); return null; }
var $a = Ya;
Pa.verificacoes.push({ nome: "Fundo da cuba — chapa entre as vigas da grelha", item: "flexão da faixa contínua (NBR 8800:2008, plástico da chapa por unidade de largura — conferir); API 650, 5.4.1 (mínimo)", passos: [
q("Pressão no fundo", "p = 9,81·G·nível + peso da chapa = 9,81 × " + p(Oa.G, 2) + " × " + p(Qa, 2) + " + …", p($a.pK, 2) + " kPa"),
q("Vigas internas", $a.nb + " vigas paralelas, s = D/(n + 1) = " + p($a.s * 1000, 0) + " mm (s máx. " + p($a.sMax * 1000, 0) + " mm)", $a.nb + " × " + ($a.vI.q ? $a.vI.q.nome : "-")),
q("Momento de cálculo na chapa", "Md = 1,4·p·s²/10", p($a.MdC, 0) + " N·mm/mm"),
q("Momento resistente", "MRd = (t − CA)²/4·fy/1,10, t = " + p($a.t, 1) + " mm, CA = " + p(Ta, 1) + " mm", p($a.MRdC, 0) + " N·mm/mm")
], resistencia: $a.MRdC, solicitante: $a.MdC, unidade: "N·mm/mm", razao: $a.MdC / $a.MRdC, ok: $a.MdC <= $a.MRdC + 1e-9, conferir: true });
if ($a.nb) Pa.verificacoes.push({ nome: "Fundo da cuba — vigas internas (" + $a.vI.q.nome + ")", item: "NBR 8800:2008, 5.4.2 (flexão, mesa comprimida travada pela chapa do fundo) e flecha L/250", passos: [
q("Carga", "w = 1,4·p·s = 1,4 × " + p($a.pK, 2) + " × " + p($a.s, 3), p(1.4 * $a.pK * $a.s, 2) + " kN/m"), q("Momento", "Md = w·D²/8, D = " + p(Ra, 2) + " m", p($a.MdI, 2) + " kN·m"),
q("Resistência", "MRd = Zx·fy/1,10", p($a.vI.MRd, 2) + " kN·m"), q("Flecha (serviço)", "5·w·L⁴/(384·E·I) ≤ L/250", p($a.vI.flecha, 1) + " mm")
], resistencia: $a.vI.MRd, solicitante: $a.MdI, unidade: "kN·m", razao: $a.MdI / $a.vI.MRd, ok: true, conferir: true });
Pa.verificacoes.push({ nome: "Fundo da cuba — vigas de perímetro (" + $a.vP.q.nome + ")", item: "NBR 8800:2008, 5.4.2 (flexão; reações das vigas internas como carga distribuída equivalente — conferir)", passos: [
q("Momento", "Md = w_eq·D²/8 (reações das " + $a.nb + " vigas internas + faixa de borda)", p($a.MdP, 2) + " kN·m"), q("Resistência", "MRd = Zx·fy/1,10", p($a.vP.MRd, 2) + " kN·m")
], resistencia: $a.vP.MRd, solicitante: $a.MdP, unidade: "kN·m", razao: $a.MdP / $a.vP.MRd, ok: true, conferir: true });
Pa.decisoes.push({ tema: "Fundo da cuba", decisao: "Chapa de " + p($a.t, 1) + " mm sobre " + $a.nb + " viga(s) interna(s) " + ($a.vI.q ? $a.vI.q.nome : "") + " a cada " + p($a.s * 1000, 0) + " mm e vigas de perímetro " + $a.vP.q.nome, motivo: "o par chapa + vigas de menor peso que passa à flexão da chapa entre as vigas e das vigas (quadrado circunscrito à cuba: o fundo inteiro apoiado)" });
return { t: $a.t, nb: $a.nb, s: m($a.s), vigaInterna: $a.vI.q ? $a.vI.q.nome : null, vigaPerimetro: $a.vP.q.nome, massa: k($a.massa), lado: Ra };
}
function Ca(Oa, Pa) {
wa(Oa, Pa); if (Pa.ok === false) return Pa;
var Qa = Oa.D, Ra = Math.round(Oa.pilares), Sa = Oa.alturaTorre, Ta = Oa.H - Oa.bordaLivre, Ua = null;
if (Ra === 4) {
Ua = Ba(Oa, Pa, Ta);
if (Ua) {
var Va = Pa.fundo.t, Wa = r * Pa.fundo.Dext * Pa.fundo.Dext / 4 * (Ua.t - Va) / 1000 * t;
Pa.fundo.t = Ua.t; Pa.fundo.grelha = Ua; Pa.pesosKN.fundo += Wa * s / 1000; Pa.pesosKN.total += Wa * s / 1000;
Pa.quantitativo.pesos.fundo = k(Pa.quantitativo.pesos.fundo + Wa); Pa.quantitativo.pesos.total = k(Pa.quantitativo.pesos.total + Wa); Pa.quantitativo.pesoChapas = k(Pa.quantitativo.pesoChapas + Wa);
Pa.quantitativo.chapas.forEach(function (bc) { if (bc.item === "Fundo") { bc.t = Ua.t; bc.massa = k(bc.massa + Wa); bc.obs = "sobre a grelha (" + Ua.nb + " vigas internas a " + Math.round(Ua.s * 1000) + " mm)"; } });
}
} else Pa.problemas.push({ tipo: "fundo-cuba", texto: "Fundo da cuba sobre a grelha: dimensionado só para torre de 4 pilares (aqui " + Ra + ").", solucoes: [{ id: "4-pilares", texto: "Usar 4 pilares" }, { id: "fundo", texto: "Projetar o fundo e a grelha à parte" }] });
var Xa = Ua ? Qa / 2 * Math.SQRT2 : Qa / 2 * 0.85, Ya = Oa.aberturaBase > 0 ? Oa.aberturaBase / 2 : Math.max(Xa, Sa / 8);
var Za = Oa.paineis > 0 ? Math.round(Oa.paineis) : Math.max(2, Math.ceil(Sa / 4.0 - 1e-9)), _a = Sa / Za;
var $a = Q(Oa, Pa, Sa + Oa.H + (Pa.teto.flecha || 0), Qa), ab = Oa.H - Oa.bordaLivre, bb = r * Qa * Qa / 4;
var cb = 9.81 * Oa.G * ab * bb, db = Pa.pesosKN.total, eb = 0;
var fb = 2 * Xa * Math.sin(r / Ra), gb = e(), hb = gb ? gb.listar("W").map(function (bc) { return gb.obter(bc); }).filter(Boolean) : [], ib = null;
hb.sort(function (bc, cc) { return bc.massa - cc.massa; });
if (Ua) { ib = gb.obter(Ua.vigaPerimetro); eb = (Ua.massa - r * Qa * Qa / 4 * Ua.t / 1000 * t) * s / 1000; }
else {
var jb = (cb + db) / (Ra * fb), kb = 1.4 * jb * fb * fb / 8;
for (var lb = 0; lb < hb.length; lb++) { if (kb <= hb[lb].Zx * 250 / 1.1 / 1e6) { ib = hb[lb]; break; } }
if (ib) eb = ib.massa * fb * Ra * 2 * s / 1000;
}
var mb = $a.vk(Sa + Oa.H / 2), nb = F(Oa.H / Qa, 70000 * mb * Qa, $a.superficie).Ca, ob = nb * $a.q(Sa + Oa.H / 2) * Qa * Oa.H, pb = Sa + Oa.H / 2;
var qb = 0, rb = 0, sb = 0.2, tb = [];
for (var ub = 0; ub < Za; ub++) { var vb = (ub + 0.5) * _a, wb = (2 * sb + 2 * 0.08 * Math.sqrt(1 + Math.pow(_a / (2 * Ya), 2))) * _a, xb = 2.0 * $a.q(vb) * wb; qb += xb; rb += xb * vb; tb.push(xb); }
var yb = 1.44 * Math.pow($a.vk(Sa + Oa.H) * 3.6 / 190, 2) * bb, zb = ob * pb + rb + yb * Qa / 2, Ab = ob + qb;
var Bb = cb + db + eb, Cb = 2 * zb / (Ra * Ya), Db = Ra * Ya / 2, Eb = 1;
var Fb = Bb / Ra + Cb, Gb = (db + eb) / Ra - Cb;
var Hb = 1.4 * Fb, Ib = gb ? gb.listar("HSSC").map(function (bc) { return gb.obter(bc); }).filter(Boolean) : [], Jb = null, Kb = null;
Ib.sort(function (bc, cc) { return bc.massa - cc.massa; });
for (var Lb = 0; Lb < Ib.length; Lb++) { var Mb = ba(Ib[Lb], _a, 250); if (Mb.esb <= 200 && Hb <= Mb.NcRd) { Jb = Ib[Lb]; Kb = Mb; break; } }
var Nb = 2 * Ya * Math.sin(r / Ra), Ob = Ab, Pb = Math.atan2(_a, Nb), Qb = 1.4 * (2 * Ob / Ra) / Math.cos(Pb), Rb = gb ? gb.listar("L").map(function (bc) { return gb.obter(bc); }).filter(function (bc) { return bc && bc.a === bc.b; }) : [], Sb = null;
Rb.sort(function (bc, cc) { return bc.massa - cc.massa; });
for (var Tb = 0; Tb < Rb.length; Tb++) { var Ub = Math.sqrt(_a * _a + Nb * Nb), Vb = xa(Rb[Tb]).rv; if (Ub * 1000 / Vb > 300) continue; if (Qb <= 0.9 * Rb[Tb].A * 250 / 1.1 / 1000) { Sb = Rb[Tb]; break; } }
var Wb = za(Oa, Pa, { nP: Ra, nPan: Za, Ht: Sa, Rb: Ya, Rt: Xa, Wcuba: db, Wgrade: eb, Wagua: cb, Fc: ob, zc: pb, Fup: yb, forcasPainel: tb, viga: ib, pilar: Jb ? Jb.nome : null, diagonal: Sb ? Sb.nome : null });
if (Wb && Wb.ok) {
Jb = Wb.pilar; Sb = Wb.diagonal;
var Xb = Wb.env, Yb = Wb.vp, Zb = Wb.vd, _b = Wb.vt;
Pa.verificacoes.push({ nome: "Torre — pilares (" + Jb.nome + ")", item: "NBR 8800:2008, 5.3 e 5.5.1.2 (compressão com flexão; K = 1 no painel); esforços do pórtico espacial com 2ª ordem (js/acoanalise.js)", passos: [
q("Modelo", Ra + " pilares contínuos, " + Za + " painéis, travessas, vigas do topo e diagonais em X rotuladas, fundo da cuba como diafragma, bases rotuladas — " + Wb.nGL + " graus de liberdade, " + Wb.iteracoes + " rodada(s) até os perfis pararem de mudar", Wb.amp > 1 ? Wb.metodo.replace("B2", "B2 = " + p(Wb.amp, 3) + " (λcr = " + p(Wb.lambda, 2) + ")") : "análise " + Wb.metodo),
q("Combinações (ELU)", Wb.combs.filter(function (bc) { return bc.id !== "SERV"; }).map(function (bc) { return bc.nome; }).join("; ") + " — fatores a favor da segurança (conferir NBR 8681:2025)", "pior: " + Xb.pil.comb),
q("Compressão máxima no pilar", "Nd (envoltória)", p(Xb.pil.Nc, 1) + " kN"),
q("Momento máximo no pilar", "Md (envoltória, √(My² + Mz²))", p(Xb.pil.M, 2) + " kN·m"),
q("Resistência à compressão", "Nc,Rd = χ·A·fy/1,10 (L = " + p(Wb.Lleg, 2) + " m; λ0 = " + p(Yb.c.l0, 3) + ", χ = " + p(Yb.c.chi, 3) + ")", p(Yb.c.NcRd, 1) + " kN"),
q("Resistência à flexão", "MRd = Z·fy/1,10", p(Yb.MRd, 2) + " kN·m"),
q("Interação", (Xb.pil.Nc / Yb.c.NcRd >= 0.2 ? "Nd/NRd + 8/9·Md/MRd" : "Nd/(2·NRd) + Md/MRd") + " ≤ 1", p(Yb.int, 3)),
q("Conferência por equilíbrio de painel", "N = W/n + M/braço (característico) = " + p(Fb, 1) + " kN × 1,4", p(1.4 * Fb, 1) + " kN")
], resistencia: 1, solicitante: Yb.int, unidade: "", razao: Yb.int, ok: Yb.ok, conferir: true });
Pa.verificacoes.push({ nome: "Torre — diagonais (" + Sb.nome + ")", item: "NBR 8800:2008, 5.2 e 5.3 (tração com Ae ≈ 0,75·A — conferir com a ligação; compressão no cruzamento)", passos: [
q("Tração máxima", "Nt,Sd (envoltória, " + Xb.dg.comb + ")", p(Xb.dg.Nt, 1) + " kN"),
q("Resistência à tração", "Nt,Rd = mín(A·fy/1,10; 0,75·A·fu/1,35)", p(Zb.NtRd, 1) + " kN"),
q("Compressão máxima", "Nc,Sd (envoltória, " + (Xb.dg.combC || "—") + ")", p(Xb.dg.Nc, 1) + " kN"),
q("Resistência à compressão", "Nc,Rd = χ·Q·A·fy/1,10, L/2 = " + p(Wb.Ldg / 2, 2) + " m (cruzamento ligado); r_mín = " + p(Zb.c.rv, 1) + " mm (eixo principal), b/t = " + p(Zb.c.bt, 1) + " → Q = " + p(Zb.c.Q, 3) + "; λ0 = " + p(Zb.c.l0, 3), p(Zb.c.NcRd, 1) + " kN"),
q("Esbeltez", "máx(esbeltez equivalente da cantoneira ligada por uma aba; L/r_mín) ≤ 200", p(Zb.esb, 0))
], resistencia: 1, solicitante: Math.max(Xb.dg.Nt / Zb.NtRd, Xb.dg.Nc / Zb.c.NcRd), unidade: "", razao: Math.max(Xb.dg.Nt / Zb.NtRd, Xb.dg.Nc / Zb.c.NcRd), ok: Zb.ok, conferir: true });
Pa.verificacoes.push({ nome: "Torre — travessas (" + Wb.travessa.nome + ")", item: "NBR 8800:2008, 5.3 e Anexo F (cantoneira simples: eixo principal de menor inércia, Q; esbeltez equivalente da cantoneira ligada por uma aba — conferir)", passos: [
q("Compressão máxima", "Nc,Sd (envoltória, " + Xb.tr.comb + ")", p(Xb.tr.Nc, 1) + " kN"), q("Resistência", "Nc,Rd = χ·Q·A·fy/1,10 (L = " + p(Wb.Ltr, 2) + " m; r_mín = " + p(_b.c.rv, 1) + " mm; Q = " + p(_b.c.Q, 3) + "; esbeltez " + p(_b.c.esb, 0) + " ≤ 200)", p(_b.c.NcRd, 1) + " kN")
], resistencia: _b.c.NcRd, solicitante: Xb.tr.Nc, unidade: "kN", razao: Xb.tr.Nc / Math.max(_b.c.NcRd, 1e-9), ok: _b.ok, conferir: true });
Pa.verificacoes.push({ nome: "Torre — deslocamento do topo (serviço)", item: "limite H/400 adotado (critério de projeto — conferir)", passos: [q("Deslocamento horizontal do topo", "1,0·G + 1,0·L + 1,0·W0", p(Wb.dTopo * 1000, 1) + " mm"), q("Limite", "H/400", p(Sa / 400 * 1000, 1) + " mm")],
resistencia: Sa / 400, solicitante: Wb.dTopo, unidade: "m", razao: Wb.dTopo / (Sa / 400), ok: Wb.dTopo <= Sa / 400, conferir: true });
Pa.torreAnalise = { metodo: Wb.metodo, amp: m(Wb.amp), lambda: Wb.lambda ? l(Wb.lambda) : null, pilar: Jb.nome, diagonal: Sb.nome, travessa: Wb.travessa.nome, Nc: k(Xb.pil.Nc), M: l(Xb.pil.M), Nt: k(Xb.dg.Nt), NcDiag: k(Xb.dg.Nc), reacaoCompressaoELU: k(Xb.reac.comp), reacaoTracaoELU: k(Xb.reac.trac), reacaoHorizontalELU: k(Xb.reac.H), dTopo: n(Wb.dTopo), iteracoes: Wb.iteracoes, nGL: Wb.nGL, avisos: Wb.avisos };
if (Yb.ok && Zb.ok && _b.ok) Pa.decisoes.push({ tema: "Torre (pórtico espacial)", decisao: "pilares " + Jb.nome + ", diagonais " + Sb.nome + ", travessas " + Wb.travessa.nome, motivo: "os perfis mais leves que passam com os esforços da análise de 2ª ordem (" + Wb.iteracoes + " rodada(s))" });
} else {
Pa.verificacoes.push({ nome: "Torre — pilares" + (Jb ? " (" + Jb.nome + ")" : ""), item: "NBR 8800:2008, 5.3 (compressão, K = 1 no painel); esforços por equilíbrio de painel", passos: [
q("Peso total na torre", "água " + p(cb, 0) + " + cuba " + p(db, 0) + " + grelha " + p(eb, 0), p(Bb, 1) + " kN"),
q("Vento: cuba + torre", "Fcuba = Ca·q·D·H = " + p(ob, 1) + " kN a " + p(pb, 2) + " m; torre (Ca = 2,0 por barra, conferir) = " + p(qb, 1) + " kN; sucção no teto " + p(yb, 1) + " kN", "M = " + p(zb, 1) + " kN·m"),
q("Força no pilar mais carregado", "N = W/n + 2·M/(n·a), a = " + p(Ya, 3) + " m (Σx² = n·a²/2)", p(Fb, 1) + " kN"),
q("Arrancamento (tanque vazio)", "N = Wvazio/n − 2·M/(n·a)", p(Gb, 1) + " kN" + (Gb < 0 ? " → chumbadores à tração" : "")),
q("Compressão de cálculo", "Nd = 1,4·N", p(Hb, 1) + " kN"),
q("Resistência", Jb ? "Nc,Rd = χ·A·fy/1,10 (painel " + p(_a, 2) + " m; λ0 = " + p(Kb.l0, 3) + ", χ = " + p(Kb.chi, 3) + ")" : "nenhum tubo do catálogo", Jb ? p(Kb.NcRd, 1) + " kN" : "—")
], resistencia: Jb ? Kb.NcRd : 0, solicitante: Hb, unidade: "kN", razao: Jb ? Hb / Kb.NcRd : Infinity, ok: !!Jb });
Pa.verificacoes.push({ nome: "Torre — diagonais" + (Sb ? " (" + Sb.nome + ")" : ""), item: "NBR 8800:2008, 5.2 (tração, área líquida ≈ 0,90·A — conferir com a ligação)", passos: [
q("Cortante no painel de baixo", "V = Fcuba + Ftorre", p(Ob, 1) + " kN"),
q("Força na diagonal tracionada", "Nd = 1,4·(2·V/n)/cos α; face de " + p(Nb, 3) + " m, α = " + p(Pb * 180 / r, 1) + "°", p(Qb, 1) + " kN"),
q("Resistência", Sb ? "Nt,Rd = 0,90·A·fy/1,10" : "nenhuma cantoneira do catálogo", Sb ? p(0.9 * Sb.A * 250 / 1.1 / 1000, 1) + " kN" : "—")
], resistencia: Sb ? 0.9 * Sb.A * 250 / 1.1 / 1000 : 0, solicitante: Qb, unidade: "kN", razao: Sb ? Qb / (0.9 * Sb.A * 250 / 1.1 / 1000) : Infinity, ok: !!Sb, conferir: true });
Pa.naoVerificado.push("Torre: análise espacial (pórtico com 2ª ordem) não feita — esforços por equilíbrio de painel; conferir no Cálculo › Estrutura desenhada com as peças geradas");
if (Wb && !Wb.ok) Pa.avisos.push("Torre: a análise espacial não fechou (" + Wb.motivo + ") — ficaram os esforços por equilíbrio de painel.");
Pa.problemas.push({ tipo: "torre", texto: "Análise da torre não fechou" + (Wb && Wb.motivo ? ": " + Wb.motivo : "") + " — no caminho de reserva (equilíbrio de painel) as travessas, que travam os pilares, não são dimensionadas.", solucoes: [{ id: "perfis", texto: "Pilares e diagonais mais robustos, mais painéis ou base mais aberta" }, { id: "estrutura-desenhada", texto: "Calcular a torre no Cálculo › Estrutura desenhada" }] });
}
Pa.torre = { pilares: Ra, altura: Sa, paineis: Za, hPainel: m(_a), raioTopo: m(Xa), raioBase: m(Ya), pilar: Jb ? Jb.nome : null, diagonal: Sb ? Sb.nome : null, travessa: Pa.torreAnalise ? Pa.torreAnalise.travessa : null, viga: ib ? ib.nome : null, lado: m(fb), grelha: Ua,
Nmax: k(Fb), Nmin: k(Gb), M: k(zb), V: k(Ab), Fcuba: k(ob), Ftorre: k(qb), Wagua: k(cb), Wtotal: k(Bb),
massa: k((Jb ? Jb.massa * Math.sqrt(Sa * Sa + Math.pow(Ya - Xa, 2)) * Ra : 0) + (Sb ? Sb.massa * Math.sqrt(_a * _a + 4 * Ya * Ya) * 2 * Ra * Za : 0) + (Ua ? Ua.massa - r * Qa * Qa / 4 * Ua.t / 1000 * t : (ib ? ib.massa * fb * Ra * 2 : 0)) + Za * Ra * 2 * Ya * 8.0) };
Pa.fundacao = { tipo: "blocos sob os pilares", porPilar: { compressao: k(Fb), tracao: k(Math.min(0, Gb)), cortante: k(Ab / Ra) }, G: { total: k(db + eb + Pa.torre.massa * s / 1000) }, L: { total: k(cb) }, W: { M: k(zb), V: k(Ab) },
nota: "Valores CARACTERÍSTICOS (G + L + W combinados no pior pilar): conferir a combinação pela NBR 8681 e dimensionar os blocos pela NBR 6122." };
Pa.quantitativo.pesos.torre = Pa.torre.massa; Pa.quantitativo.pesos.total = k(Pa.quantitativo.pesos.total + Pa.torre.massa);
if (Jb && Sb) {
var $b = Pa.torreAnalise, ac = $b ? { Nc: $b.reacaoCompressaoELU, Nt: Math.max(0, -$b.reacaoTracaoELU), V: $b.reacaoHorizontalELU, Ndt: $b.Nt, Ndc: $b.NcDiag || 0, combC: "envoltória ELU", combT: "envoltória ELU (vazio)" }
: { Nc: 1.4 * Fb, Nt: 1.4 * Math.max(0, -Gb), V: 1.4 * Ab / Ra, Ndt: Qb, Ndc: Qb, fonte: "do equilíbrio de painel × 1,4 (a análise espacial não fechou)" };
Pa.torre.ligacoes = Aa(Oa, Pa, Jb.nome || Jb, Sb.nome || Sb, ac);
}
if (!Jb || !Sb) Pa.problemas.push({ tipo: "torre", texto: "A torre não fechou com os perfis do catálogo.", solucoes: [{ id: "mais-pilares", texto: "Usar mais pilares ou abrir a base" }] });
Pa.decisoes.push({ tema: "Torre", decisao: Ra + " pilares " + (Jb ? Jb.nome : "?") + ", " + Za + " painéis de " + p(_a, 2) + " m com diagonais " + (Sb ? Sb.nome : "?") + " em X, base Ø " + p(2 * Ya, 2) + " m", motivo: Pa.torreAnalise ? "base com abertura ≥ altura/4 e painéis de até 4 m; perfis pela análise do pórtico espacial" : "o perfil mais leve que passa à compressão (pilar) e à tração (diagonal) pelo equilíbrio de painel" });
return Pa;
}
var Da = {
120: { K1: 0.335, K2a: 1.171, K2b: 0.880, K4: 0.401, K5: 0.760, K6a: 0.053, K6b: 0.0132 },
150: { K1: 0.485, K2a: 0.799, K2b: 0.485, K4: 0.297, K5: 0.673, K6a: 0.032, K6b: 0.0079 },
ref: "L. P. Zick (1951), constantes da sela em Megyesy, Pressure Vessel Handbook — conferir", conferir: true
};
function Ea(Oa) {
var Pa = Da[Oa.ang >= 150 ? 150 : 120], Qa = Oa.Q, Ra = Oa.R, Sa = Oa.t, Ta = Oa.L, Ua = Oa.A, Va = Oa.H || 0, Wa = Oa.b;
var Xa = Ua <= Ra / 2, Ya = Xa ? Pa.K2b : Pa.K2a, Za = Xa ? 3.14 : Pa.K1;
var _a = Qa * Ua * (1 - (1 - Ua / Ta + (Ra * Ra - Va * Va) / (2 * Ua * Ta)) / (1 + 4 * Va / (3 * Ta))) / (Za * Ra * Ra * Sa);
var $a = Qa * Ta / 4 * ((1 + 2 * (Ra * Ra - Va * Va) / (Ta * Ta)) / (1 + 4 * Va / (3 * Ta)) - 4 * Ua / Ta) / (r * Ra * Ra * Sa);
var ab = Ya * Qa / (Ra * Sa);
var bb = Wa + 1.56 * Math.sqrt(Ra * Sa), cb = Ua / Ra >= 1 ? Pa.K6a : (Ua / Ra <= 0.5 ? Pa.K6b : Pa.K6b + (Pa.K6a - Pa.K6b) * (Ua / Ra - 0.5) / 0.5);
var db = Ta >= 8 * Ra ? -Qa / (4 * Sa * bb) - 3 * cb * Qa / (2 * Sa * Sa) : -Qa / (4 * Sa * bb) - 12 * cb * Qa * Ra / (Ta * Sa * Sa);
var eb = -Pa.K5 * Qa / (Sa * bb);
return { s1Sela: _a, s1Meio: $a, s2: ab, s4: db, s5: eb, K1: Za, K2: Ya, K6: cb, enrijecido: Xa, largEf: bb,
adm: { s1: Oa.S, s2: 0.8 * Oa.S, s4: 1.5 * Oa.S, s5: 0.5 * Oa.fy } };
}
function Fa(Oa, Pa) {
var Qa = Oa.D, Ra = Oa.L, Sa = Qa / 2, Ta = y(Oa.aco), Ua = x(Oa.aco), Va = C[Oa.produto] || {};
var Wa = Oa.A > 0 ? Oa.A : Math.min(0.2 * Ra, 0.5 * Sa);
var Xa = 9.81 * Oa.G * Qa + g(Oa.pv, 0), Ya = Xa * Sa * 1000 / (Ta.Sd * Oa.E) / 1000 + Oa.CA, Za = 5, _a = B(Math.max(Ya, Za + Oa.CA * 0, Za));
var $a = Xa / 1000, ab = Qa * 1000 * Math.sqrt(0.33 * $a / Ta.Sd) + Oa.CA, bb = B(ab), cb = Math.max(bb, _a);
Pa.verificacoes.push({ nome: "Tampos planos — flexão de placa", item: "forma da ASME VIII-1, UG-34 (tampo plano soldado, C = 0,33 como referência — conferir; a norma de fabricação do tanque aéreo pode permitir tampo enrijecido)", passos: [
q("Pressão de cálculo", "P = γ·G·D + pv = " + p(Xa, 2) + " kPa (fundo do tanque cheio, a favor da segurança)", p($a, 4) + " MPa"),
q("Espessura exigida", "t = d·√(C·P/(S·E)) + CA = " + p(Qa * 1000, 0) + " × √(0,33 × " + p($a, 4) + "/" + p(Ta.Sd, 1) + ") + " + p(Oa.CA, 1), p(ab, 2) + " mm"),
q("Adotada", "chapa comercial", p(bb, 2) + " mm")
], resistencia: bb, solicitante: ab, unidade: "mm", razao: ab / bb, ok: ab <= bb + 1e-9, conferir: true });
Pa.decisoes.push({ tema: "Costado do tanque horizontal", decisao: "Chapa de " + p(_a, 1) + " mm", motivo: "tensão circunferencial do líquido cheio (Sd·E) e mínimo construtivo de 5 mm adotado por analogia à API 650, 5.6.1.1 (a norma de fabricação do tanque aéreo horizontal define o mínimo — conferir)" });
Pa.verificacoes.push({ nome: "Costado — tensão circunferencial", item: "membrana: t = p·R/(Sd·E) + CA (Sd pela API 650, 5.6.2.1; E = eficiência da junta)", passos: [
q("Pressão no fundo do tanque cheio", "p = γ·G·D + pv = 9,81 × " + p(Oa.G, 2) + " × " + p(Qa, 2) + " + " + p(g(Oa.pv, 0), 2), p(Xa, 2) + " kPa"),
q("Espessura exigida", "t = p·R/(Sd·E) + CA = " + p(Xa, 2) + " × " + p(Sa * 1000, 0) + "/(" + p(Ta.Sd, 1) + " × 1000 × " + p(Oa.E, 2) + ") + " + p(Oa.CA, 1), p(Ya, 2) + " mm"),
q("Adotada", "máx(t; 5 mm) → chapa comercial", p(_a, 2) + " mm")
], resistencia: _a, solicitante: Math.max(Ya, Za), unidade: "mm", razao: Math.max(Ya, Za) / _a, ok: true, conferir: true });
var db = r * Qa * Qa / 4 * Ra, eb = 9.81 * Oa.G * db;
var fb = Q(Oa, Pa, Qa + Oa.alturaSela, Ra); if (fb.erro) { Pa.ok = false; Pa.motivo = fb.erro; return Pa; }
var gb = db * 0.95, hb = Qa * 0.95;
var ib = l(db), jb = la(Oa, Pa, ib, { flecha: 0 });
var kb = Math.min(45, g((x(Oa.aco) || {}).tmax, 45));
var lb, mb, nb, ob, pb, qb, rb = _a, sb = A().filter(function (Jb) { return Jb >= _a - 1e-9 && Jb <= kb + 1e-9; });
if (!sb.length) sb = [_a];
for (var tb = 0; tb < sb.length; tb++) {
_a = sb[tb]; cb = Math.max(bb, _a);
lb = r * Qa * Ra * _a / 1000 * t * s / 1000; mb = 2 * r * Qa * Qa / 4 * cb / 1000 * t * s / 1000;
nb = lb + mb + eb + (h(Oa._acessKg) ? Oa._acessKg : jb.massa) * s / 1000; ob = nb / 2 * 1000;
pb = Ea({ Q: ob, R: Sa * 1000, t: _a - Oa.CA, L: Ra * 1000, A: Wa * 1000, H: 0, b: Oa.bSela * 1000, ang: Oa.anguloSela, S: Ta.Sd, fy: Ua.fy }); qb = pb.adm;
if (Math.abs(pb.s1Sela) <= qb.s1 && Math.abs(pb.s1Meio) <= qb.s1 && Math.abs(pb.s2) <= qb.s2 && Math.abs(pb.s4) <= qb.s4 && Math.abs(pb.s5) <= qb.s5) break;
}
var ub = _a <= kb + 1e-9 && cb <= kb + 1e-9;
Pa.verificacoes.push({ nome: "Costado e tampos — limite de espessura do aço", item: "API 650, 4.2.2 (" + Oa.aco + ": até " + kb + " mm) e 4.2.1.4 (até 45 mm) — o mesmo limite do tanque vertical", passos: [
q("Costado", "espessura final (pressão e selas)", p(_a, 1) + " mm"), q("Tampos planos", "espessura pela flexão de placa", p(cb, 1) + " mm"), q("Limite do aço", "", kb + " mm")
], resistencia: kb, solicitante: Math.max(_a, cb), unidade: "mm", razao: Math.max(_a, cb) / kb, ok: ub, conferir: true });
if (!ub) Pa.problemas.push({ tipo: "espessura", texto: "Tanque horizontal com " + (cb > kb ? "tampo de " + p(cb, 1) + " mm" : "costado de " + p(_a, 1) + " mm") + ": acima do limite de " + kb + " mm do " + Oa.aco + ".", solucoes: [{ id: "desgaste", texto: "Chapa de desgaste na sela ou anel enrijecedor (costado); tampo enrijecido ou conformado (tampos)" }, { id: "geometria", texto: "Reduzir o diâmetro" }] });
if (_a > rb) Pa.decisoes.push({ tema: "Costado nas selas", decisao: "Costado de " + p(_a, 1) + " mm (a pressão pedia " + p(rb, 1) + " mm)", motivo: "a tensão circunferencial no chifre da sela (Zick) passava do admissível; alternativa: chapa de desgaste soldada sob a sela" });
function vb(Jb, Kb, Lb, Mb) { var Nb = Math.abs(Kb) <= Lb + 1e-9; Pa.verificacoes.push({ nome: "Selas (Zick) — " + Jb, item: Da.ref, passos: [q(Jb, Mb, p(Kb, 1) + " MPa"), q("Admissível", "", p(Lb, 1) + " MPa")], resistencia: Lb, solicitante: Math.abs(Kb), unidade: "MPa", razao: Math.abs(Kb) / Lb, ok: Nb, conferir: true }); }
vb("flexão longitudinal na sela", pb.s1Sela, qb.s1, "S1 = Q·A·[1 − (1 − A/L + (R² − H²)/(2AL))/(1 + 4H/3L)]/(K1·R²·t), K1 = " + p(pb.K1, 3));
vb("flexão longitudinal no meio do vão", pb.s1Meio, qb.s1, "S1 = (Q·L/4)·[(1 + 2(R² − H²)/L²)/(1 + 4H/3L) − 4A/L]/(π·R²·t)");
vb("cisalhamento tangencial", pb.s2, qb.s2, "S2 = K2·Q/(R·t), K2 = " + p(pb.K2, 3) + (pb.enrijecido ? " (A ≤ R/2: costado enrijecido pelo tampo)" : ""));
vb("tensão circunferencial no chifre da sela", pb.s4, qb.s4, "S4 = −Q/(4t(b + 1,56√(Rt))) − " + (Ra >= 8 * Sa ? "3K6·Q/(2t²)" : "12K6·Q·R/(L·t²)") + ", K6 = " + p(pb.K6, 4));
vb("compressão do anel na base da sela", pb.s5, qb.s5, "S5 = −K5·Q/(t(b + 1,56√(Rt)))");
var wb = fb.vk(Qa + Oa.alturaSela), xb = F(Ra / 2 / Qa, 70000 * wb * Qa, fb.superficie), yb = xb.Ca * fb.q(Qa + Oa.alturaSela) * Qa * Ra, zb = Oa.alturaSela + Qa / 2;
var Ab = lb + mb + (h(Oa._acessKg) ? Oa._acessKg : jb.massa) * s / 1000, Bb = 2 * Sa * Math.sin(Oa.anguloSela / 2 * r / 180), Cb = Ab * Bb / 2, Db = yb * zb;
Pa.verificacoes.push({ nome: "Vento transversal — tombamento (vazio)", item: "NBR 6123:1988, 6.3.3 e Tabela 10 (cilindro de eixo horizontal: h = metade do comprimento, 6.3.4)", passos: [
q("Ca", "h/l1 = (L/2)/D = " + p(Ra / 2 / Qa, 2) + " (" + xb.texto + ")", p(xb.Ca, 2)), q("Força", "Fa = Ca·q·D·L", p(yb, 1) + " kN"),
q("Momento de tombamento", "Fa × altura do eixo " + p(zb, 2) + " m", p(Db, 1) + " kN·m"), q("Momento resistente (vazio)", "W × meia largura de apoio na sela (" + p(Bb / 2, 2) + " m)", p(Cb, 1) + " kN·m")
], resistencia: Cb / 1.5, solicitante: Db, unidade: "kN·m", razao: Db / (Cb / 1.5), ok: Db <= Cb / 1.5, conferir: true });
if (Db > Cb / 1.5) Pa.decisoes.push({ tema: "Selas", decisao: "Chumbar as selas na base", motivo: "o vento transversal tomba o tanque vazio com segurança menor que 1,5" });
Pa.naoVerificado.push("Tampos planos: detalhe da solda tampo-costado (o C = 0,33 pressupõe o detalhe da UG-34) e a norma de fabricação do tanque aéreo — conferir");
Pa.naoVerificado.push("Selas: chapa de desgaste, alma e base da sela e chumbadores da sela (só a carga por sela é dada)");
if (Va.inflamavel || Va.combustivel) Pa.naoVerificado.push("Tanque aéreo de combustível/inflamável: dique de contenção, distâncias e aterramento pela NBR 17505 e NR-20");
var Eb = function (Jb) { return k(Jb * 1000 / s); };
var Fb = 2 * (Oa.bSela * (Qa * 0.6) * 0.0125 + 0.25 * Qa * 0.6 * 0.0125 * 2 + Oa.bSela * Qa * 0.016) * t;
Pa.geometria = { D: Qa, L: Ra, A: m(Wa), nivel: m(hb), volumeNominal: l(db), volumeUtil: l(gb), LD: m(Ra / Qa) };
Pa.costado = { aneis: [{ i: 1, t: _a, largura: Ra, treq: l(Ya), massa: Eb(lb) }], tampo: cb, n: 1, Sd: Ta.Sd };
Pa.selas = { n: 2, A: m(Wa), angulo: Oa.anguloSela, b: Oa.bSela, altura: Oa.alturaSela, Q: k(ob / 1000), zick: { s1Sela: k(pb.s1Sela), s1Meio: k(pb.s1Meio), s2: k(pb.s2), s4: k(pb.s4), s5: k(pb.s5) }, massa: k(Fb) };
Pa.vento = { v0: fb.v0, v0Info: fb.v0Info, s1: fb.s1, classe: fb.classe, categoria: fb.categoria, S3: fb.S3, edicaoS3: fb.edicaoS3, lat: fb.lat, lon: fb.lon, ref: fb.ref, tanque: { Ca: xb, F: k(yb), Mw: k(Db), vkTopo: l(wb) } };
Pa.acessorios = jb; Pa.sismo = ia(Oa, Pa);
Pa.fundacao = { tipo: "duas selas", porSela: { vertical: k(ob / 1000), horizontalVento: k(yb / 2), momentoVento: k(Db / 2) }, G: { total: k(lb + mb) }, L: { total: k(eb) }, W: { V: k(yb), M: k(Db) },
nota: "Valores CARACTERÍSTICOS por sela: combinar pela NBR 8681 e dimensionar as bases pela NBR 6122." };
var Gb = [{ item: "Costado", t: _a, L: Oa.comprimentoChapa, B: Oa.larguraChapa, qtd: Math.ceil(Ra / Oa.larguraChapa - 1e-9) * Math.ceil(r * Qa / Oa.comprimentoChapa - 1e-9), massa: Eb(lb), obs: "calandrada" },
{ item: "Tampos planos", t: cb, L: Qa + 0.05, B: Qa + 0.05, qtd: 2, massa: Eb(mb), obs: "disco Ø " + p(Qa, 2) + " m" }];
var Hb = { costado: Eb(lb), tampos: Eb(mb), selas: k(Fb), acessorios: jb.massa };
Hb.total = k(Hb.costado + Hb.tampos + Hb.selas + Hb.acessorios);
Pa.quantitativo = { volumeNominal: l(db), volumeUtil: l(gb), chapas: Gb,
solda: [{ item: "Costado — juntas longitudinais", m: k(Math.ceil(Ra / Oa.larguraChapa - 1e-9) * Oa.larguraChapa) }, { item: "Costado — juntas circunferenciais", m: k((Math.ceil(Ra / Oa.larguraChapa - 1e-9) - 1) * r * Qa) }, { item: "Tampo-costado (2 tampos)", m: k(2 * 2 * r * Qa) }],
pintura: [{ item: "Costado e tampos — externa", m2: k(r * Qa * Ra + 2 * r * Qa * Qa / 4) }, { item: "Costado e tampos — interna", m2: k(r * Qa * Ra + 2 * r * Qa * Qa / 4) }, { item: "Acessórios e selas", m2: k(jb.area + 2 * Qa * 1.5) }],
pesos: Hb, pesoChapas: k(Hb.costado + Hb.tampos) };
var Ib = 0; Pa.quantitativo.solda.forEach(function (Jb) { Ib += Jb.m; }); Pa.quantitativo.soldaTotal = k(Ib);
Pa.quantitativo.pinturaInterna = Pa.quantitativo.pintura[1].m2; Pa.quantitativo.pinturaExterna = k(Pa.quantitativo.pintura[0].m2 + Pa.quantitativo.pintura[2].m2);
Pa.decisoes.push({ tema: "Selas", decisao: "2 selas de " + Oa.anguloSela + "° a " + p(Wa, 2) + " m dos tampos", motivo: Wa <= Sa / 2 ? "A ≤ R/2: o tampo enrijece o costado na sela (Zick) — menores tensões" : "A ≤ 0,2·L (Zick): momentos equilibrados entre sela e meio do vão" });
return Pa;
}
function Ga(Oa) {
var Pa = P(Oa); if (Pa) return { ok: false, motivo: Pa };
var Qa = O(Oa), Ra = C[Qa.produto];
var Sa = { ok: true, tipo: Qa.tipo, par: Qa, produto: { id: Qa.produto, nome: Qa.nomeProduto || Ra.nome, G: Qa.G, inflamavel: !!Ra.inflamavel, combustivel: !!Ra.combustivel, potavel: !!Ra.potavel },
aco: x(Qa.aco), verificacoes: [], decisoes: [], avisos: [], problemas: [], naoVerificado: [], pendencias: [], normas: [] };
if (h(g(Oa && Oa._acessKg, NaN))) Qa._acessKg = g(Oa._acessKg, 0);
if (Qa.tipo === "vertical") wa(Qa, Sa); else if (Qa.tipo === "elevado") Ca(Qa, Sa); else Fa(Qa, Sa);
if (Sa.ok === false) return Sa;
if (Ra.inflamavel || Ra.combustivel) Sa.naoVerificado.push("Junta frágil teto-costado e alívio de emergência (API 650, 5.10.2.6 / API 2000) — não verificados");
if (Ra.inflamavel) { Sa.avisos.push("Produto INFLAMÁVEL: arranjo, distâncias, bacia de contenção, ventilação de emergência e aterramento pela ABNT NBR 17505 e a NR-20 — não verificados aqui."); Sa.naoVerificado.push("Requisitos de armazenamento de inflamáveis (NBR 17505, NR-20): bacia de contenção, distâncias, respiro de emergência, aterramento"); }
else if (Ra.combustivel) { Sa.avisos.push("Produto COMBUSTÍVEL: arranjo e bacia de contenção pela ABNT NBR 17505 e a NR-20 — não verificados aqui."); Sa.naoVerificado.push("Requisitos de armazenamento de combustíveis (NBR 17505, NR-20)"); }
if (Ra.potavel) Sa.naoVerificado.push("Água potável: revestimento interno atóxico certificado para contato com água potável (especificar com o fornecedor)");
if (Ra.informado) Sa.avisos.push("Produto industrial: G = " + p(Qa.G, 2) + " informado — confirme na FISPQ; compatibilidade química do aço e do revestimento não verificada.");
Sa.naoVerificado.push("Fundação: só as cargas (dimensionamento da base pelo projeto de fundação, NBR 6122)");
Sa.naoVerificado.push("Temperatura mínima de projeto do metal e tenacidade do aço (API 650, 4.2 e Figura 4-1) — confirmar com a temperatura mínima do local");
Sa.naoVerificado.push("Pressão interna acima da atmosférica (API 650, Anexo F) e vácuo acima de 0,25 kPa (Anexo V — recusados na entrada); teto flutuante (Anexos C e H) não é tratado aqui");
Sa.naoVerificado.push("Cargas de tubulação nos bocais (API 650, Anexo P)");
if (Ra.agua) Sa.decisoes.push({ tema: "Norma do tanque de água", decisao: "Cálculo pela API 650 (com a AWWA D100 como referência)", motivo: "no Brasil não há norma específica de tanque metálico de água: os fabricantes usam a API 650, inteira ou em parte, ou a AWWA D100 — o memorial diz isso em vez de citar uma NBR que não trata do assunto" });
Sa.naoVerificado.push("Ligações soldadas: procedimento de soldagem, ensaios não destrutivos e teste hidrostático pela norma de fabricação");
var Ta = 0, Ua = null, Va = 0;
Sa.verificacoes.forEach(function (fb) { if (fb.info) return; if (h(fb.razao) && fb.razao > Ta) { Ta = fb.razao; Ua = fb.nome; } if (!fb.ok) Va++; if (fb.razao === Infinity) Va += 0; });
Sa.razao = m(Ta); Sa.governante = Ua; Sa.falhas = Va; Sa.aprovado = Va === 0 && !Sa.problemas.length;
Sa.okVerificacoes = Va === 0 && !Sa.problemas.filter(function (fb) { return fb.tipo !== "fck-fundacao" && fb.tipo !== "ancoragem-tanque"; }).length;
var Wa = []; if (Sa.incompleto) Wa.push("INCOMPLETO — " + Sa.incompleto); if (Sa.aConfirmar) Wa.push("A CONFIRMAR: falta o fck do concreto da fundação (ancoragem do chumbador não verificada); informe o fck do concreto da fundação");
Sa.situacaoTexto = !Sa.aprovado && Sa.okVerificacoes && Wa.length ? "NÃO APROVADO — " + Wa.join("; ") : null;
var Xa = ["api650", "nbr6123", "nbr15421", "nr12"];
if (Qa.tipo !== "horizontal") Xa.push("nbr7821");
if (Ra.agua) Xa.push("awwaD100");
if (Qa.tipo === "horizontal") Xa.push("zick");
if ((Sa.teto && (Sa.teto.caibros || Sa.teto.coluna)) || Qa.tipo === "elevado") Xa.push("nbr8800");
if (Ra.inflamavel || Ra.combustivel) Xa.push("nbr17505", "nr20");
var Ya = Qa.tipo === "horizontal" ? Qa.D : Qa.D + 0.02, Za = Sa.quantitativo ? Sa.quantitativo.volumeNominal : 0;
if ((Ra.inflamavel || Ra.combustivel) && Ya > 3 && Za > 20) {
Xa.push("nr13");
Sa.avisos.push("NR-13: tanque metálico de armazenamento de fluido inflamável/combustível com Ø externo > 3 m e mais de 20.000 L — entra na NR-13 desde 04/07/2026 (Portaria MTP 1.846/2022): inspeção inicial, periódica e pós-construção a cargo do proprietário (a NR cita a API 653).");
}
Sa.normas = Xa.map(function (fb) { return i(v[fb]); });
Sa.verificacoes.forEach(function (fb) { if (fb.conferir && Sa.pendencias.indexOf(fb.item) < 0) Sa.pendencias.push(fb.item); });
var _a = b("MetalTanque", "./metaltanque.js");
if (_a && _a.gerarResultado && _a.massasPorParte) {
var $a = 0, ab = null; try { ab = _a.gerarResultado(Sa, function () { return "q" + (++$a); }); } catch (fb) { ab = null; }
if (ab && ab.ok) {
var bb = _a.massasPorParte(ab.pecas), cb = Sa.quantitativo;
if (!h(Qa._acessKg) && Math.abs(bb.acessorios - Sa.acessorios.massa) > 0.01 * Math.max(bb.acessorios, 1)) {
var db = i(Oa); db._acessKg = bb.acessorios; var eb = Ga(db); if (eb && eb.ok) { delete eb.par._acessKg; return eb; }
}
cb.pesosEstimados = i(cb.pesos);
cb.pesos = bb; cb.pesosFonte = "peças do modelo 3D (" + ab.pecas.length + " peças)";
cb.pesoChapas = k((bb.costado || 0) + (bb.fundo || 0) + (bb.teto || 0) + (bb.tampos || 0));
Sa.acessorios.massaModelo = bb.acessorios;
}
}
Sa.resumo = Ha(Sa);
return Sa;
}
function Ha(Oa) {
var Pa = Oa.quantitativo || {}, Qa = Oa.geometria || {}, Ra = Oa.par;
var Sa = Ra.tipo === "horizontal" ? "Tanque horizontal Ø " + p(Qa.D, 2) + " × " + p(Qa.L, 2) + " m" : (Ra.tipo === "elevado" ? "Reservatório elevado Ø " + p(Qa.D, 2) + " × " + p(Qa.H, 2) + " m a " + p(Ra.alturaTorre, 1) + " m" : "Tanque Ø " + p(Qa.D, 2) + " × " + p(Qa.H, 2) + " m");
return Sa + " — " + p(Pa.volumeUtil, 1) + " m³ úteis (" + p(Pa.volumeNominal, 1) + " m³ nominais), " + (Oa.produto ? Oa.produto.nome.toLowerCase() : "") + "; " + p(Pa.pesos ? Pa.pesos.total : 0, 0) + " kg de aço" + (Oa.aprovado ? "; verificações atendem" : (Oa.situacaoTexto ? "; " + Oa.situacaoTexto : "; NÃO APROVADO — " + (Oa.falhas + Oa.problemas.length) + " pendência(s) de cálculo"));
}
function Ia(Oa, Pa) {
var Qa = g(Oa, 0); if (!(Qa >= 1 && Qa <= 100000)) return { ok: false, motivo: "Volume útil entre 1 e 100.000 m³." };
var Ra = O(Pa || {}), Sa = Ra.larguraChapa, Ta = [], Ua = null;
var Va = Ra.tipo === "elevado" ? 4 : 8;
for (var Wa = 1; Wa <= Va; Wa++) {
var Xa = m(Wa * Sa), Ya = Xa - Ra.bordaLivre - Ra.hMorto; if (Ya < 0.5) continue;
var Za = Math.sqrt(4 * Qa / (r * Ya)); Za = Math.ceil(Za * 20 - 1e-9) / 20;
var _a = Xa / Za; if (_a < 0.35 || _a > 2.0 || Za > 61 || Za < 1.0) continue;
var $a = i(Ra); $a.H = Xa; $a.D = l(Za);
var ab = Ga($a); if (!ab.ok) continue;
var bb = ab.quantitativo.pesoChapas, cb = ab.okVerificacoes;
Ta.push({ aneis: Wa, H: Xa, D: $a.D, HD: m(_a), peso: bb, pesoTotal: ab.quantitativo.pesos.total, aprovado: cb, volumeUtil: ab.quantitativo.volumeUtil, _q: $a, _r: ab });
}
var db = Ta.filter(function (jb) { return jb.aprovado; }), eb = Infinity;
db.forEach(function (jb) { if (jb.peso < eb) eb = jb.peso; });
db.filter(function (jb) { return jb.peso <= eb * 1.03 + 1e-9; }).forEach(function (jb) { if (!Ua || Math.abs(Math.log(jb.HD)) < Math.abs(Math.log(Ua.par.H / Ua.par.D))) Ua = { par: jb._q, r: jb._r, peso: jb.peso, n: jb.aneis }; });
var fb = db.filter(function (jb) { return jb.peso === eb; })[0];
Ta.forEach(function (jb) { delete jb._q; delete jb._r; });
if (!Ua) { var gb = Ta.length ? Ta.slice().sort(function (jb, kb) { return jb.peso - kb.peso; })[0] : null; if (!gb) return { ok: false, motivo: "Nenhuma combinação de D e H atende ao volume com 0,35 ≤ H/D ≤ 2.", alternativas: Ta }; var hb = i(Ra); hb.H = gb.H; hb.D = gb.D; Ua = { par: hb, r: Ga(hb), peso: gb.peso, n: gb.aneis }; }
var ib = "Relação H/D econômica: de " + Ta.length + " alturas possíveis (1 a " + Va + " anéis de " + p(Sa, 2) + " m), a de menor peso de chapas (costado + fundo + teto) que atende é " + (fb && Math.abs(fb.peso - Ua.peso) > 0.5 ? "H = " + p(fb.H, 2) + " m (" + p(fb.peso, 0) + " kg); entre as alternativas até 3 % mais pesadas ficou a de H/D mais perto de 1: " : "") + "H = " + p(Ua.par.H, 2) + " m com D = " + p(Ua.par.D, 2) + " m (H/D = " + p(Ua.par.H / Ua.par.D, 2) + "; " + p(Ua.peso, 0) + " kg). " +
"Tanque baixo e largo gasta fundo e teto; alto e estreito gasta costado (a espessura cresce com a altura do líquido)." ;
Ua.r.decisoes.unshift({ tema: "Dimensões (H/D econômica)", decisao: "D = " + p(Ua.par.D, 2) + " m, H = " + p(Ua.par.H, 2) + " m (" + Ua.n + " anel(éis))", motivo: ib });
return { ok: true, par: Ua.par, resultado: Ua.r, alternativas: Ta, justificativa: ib };
}
var Ja = [
{ id: "agua-5", nome: "Água potável 5 m³", volume: 5, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante", larguraChapa: 1.8 } },
{ id: "agua-10", nome: "Água potável 10 m³", volume: 10, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante", larguraChapa: 1.8 } },
{ id: "agua-20", nome: "Água potável 20 m³", volume: 20, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante" } },
{ id: "agua-50", nome: "Água potável 50 m³", volume: 50, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante" } },
{ id: "agua-100", nome: "Água potável 100 m³", volume: 100, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante" } },
{ id: "agua-250", nome: "Água potável 250 m³", volume: 250, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante" } },
{ id: "agua-500", nome: "Água potável 500 m³", volume: 500, par: { tipo: "vertical", produto: "agua-potavel", teto: "conico-autoportante" } },
{ id: "agua-1000", nome: "Água potável 1.000 m³", volume: 1000, par: { tipo: "vertical", produto: "agua-potavel", teto: "domo" } },
{ id: "diesel-h15", nome: "Diesel horizontal 15 m³", volume: 15, par: { tipo: "horizontal", produto: "diesel", D: 2.2, L: 4.2 } },
{ id: "diesel-h30", nome: "Diesel horizontal 30 m³", volume: 30, par: { tipo: "horizontal", produto: "diesel", D: 2.6, L: 6.0 } },
{ id: "oleo-1000", nome: "Óleo combustível 1.000 m³", volume: 1000, par: { tipo: "vertical", produto: "oleo-combustivel", teto: "conico-suportado", inclTeto: 3.58 } },
{ id: "oleo-5000", nome: "Óleo combustível 5.000 m³", volume: 5000, par: { tipo: "vertical", produto: "oleo-combustivel", teto: "conico-suportado", inclTeto: 3.58 } },
{ id: "elevado-50", nome: "Reservatório elevado 50 m³ a 15 m", volume: 50, par: { tipo: "elevado", produto: "agua-potavel", alturaTorre: 15, teto: "conico-autoportante" } }
];
var Ka = {};
function La(Oa) {
var Pa = Ja.filter(function (Ta) { return Ta.id === Oa; })[0]; if (!Pa) return null;
if (Ka[Oa]) return i(Ka[Oa]);
var Qa;
if (Pa.par.tipo === "horizontal") { var Ra = Ga(Pa.par); Qa = { id: Pa.id, nome: Pa.nome, volume: Pa.volume, par: Ra.ok ? Ra.par : O(Pa.par), resumo: Ra.ok ? Ra.resumo : Ra.motivo, justificativa: "Ø " + p(Pa.par.D, 2) + " × " + p(Pa.par.L, 2) + " m (L/D ≈ " + p(Pa.par.L / Pa.par.D, 1) + ": transporte rodoviário e selas a A ≤ R/2)", peso: Ra.ok ? Ra.quantitativo.pesos.total : 0, aprovado: Ra.ok && Ra.aprovado }; }
else { var Sa = Ia(Pa.volume, Pa.par); Qa = { id: Pa.id, nome: Pa.nome, volume: Pa.volume, par: Sa.ok ? Sa.par : O(Pa.par), resumo: Sa.ok ? Sa.resultado.resumo : Sa.motivo, justificativa: Sa.ok ? Sa.justificativa : Sa.motivo, peso: Sa.ok ? Sa.resultado.quantitativo.pesos.total : 0, aprovado: Sa.ok && Sa.resultado.aprovado, okVerificacoes: Sa.ok && !!Sa.resultado.okVerificacoes, aConfirmar: Sa.ok ? Sa.resultado.aConfirmar || null : null }; }
Qa.par.nome = Pa.nome;
Ka[Oa] = Qa; return i(Qa);
}
function Ma() { return Ja.map(function (Oa) { return La(Oa.id); }); }
var Na = {
TIPOS: I, TETOS: J, PRODUTOS: C, ACOS: w, NORMAS: v, PADRAO: K, TAB10: D, ZICK: Da, MODELOS_ID: Ja.map(function (Oa) { return Oa.id; }),
padrao: L, normalizar: O, validar: P, calcular: Ga, dimensionar: Ia, modelos: Ma, modelo: La,
caTabela10: F, tensoesAdm: y, umPe: S, tMinCostado: R, zick: Ea, acessosRef: H, espessuras: A, comercial: B,
acoDe: x, secaoAnel: ea, compressao: ba, br: p, reforco: ra, T56A: oa, npsDe: qa, ligacoesTorre: Aa, cantoneiraComp: ya, cantoneiraProps: xa
};
a.AcoTanque = Na;
if (typeof module !== "undefined" && module.exports) module.exports = Na;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
