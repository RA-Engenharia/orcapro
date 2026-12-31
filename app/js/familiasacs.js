/*RA:48a1a57c33b5309706ba77c21c828a55:c563b3abaf0b1d166fb6eaa375db08e2*/
(function (a) {
"use strict";
function b(ea, fa) { if (a[ea]) return a[ea]; if (typeof require === "function") { try { return require(fa); } catch (ga) { return null; } } return null; }
var c = b("FamiliasMob", "./familiasmob.js"), d = b("IncSimbolos", "./incsimbolos.js"), e = b("Mob", "./mobgeo.js");
if (!c || !d || !e) return;
var f = c.P, g = "2026-12-29", h = Math.PI, i = [], j = "PENDENTE: conferir";
var k = "ABNT NBR 9050:2020 ", l = "ABNT NBR 16537:2024 ", m = "Resolução Contran 965/2022, Anexo I, ";
var n = "sinalização azul", o = "sinalização branca", p = "vermelho", q = "preto", r = "metal cromado", s = "aço inox", t = "louça branca", u = "concreto", v = "borracha preta", w = "vidro", x = "branco", y = "aço galvanizado";
var z = { "sinalização azul": "#0b4ea2", "pele clara": "#e3b596", "pele morena": "#b57f58", "pele negra": "#6f4630", "cabelo": "#2b1d16", "piso tátil amarelo": "#e0b11c", "piso tátil preto": "#33353a" };
Object.keys(z).forEach(function (ea) { c.CORES[ea] = z[ea]; });
function A(ea, fa) { var ga = Number(ea); return ea != null && ea !== "" && isFinite(ga) ? ga : fa; }
function B(ea) { return A(ea, 0).toFixed(2).replace(".", ","); }
var C = [
f("Preco_unitario", "numero", 0, "Catálogo e preço", "R$ por unidade, SEM BDI, só quando o tipo não tem composição SINAPI com preço (provisório = o maior preço público lido)"),
f("Fonte_preco", "texto", "", "Catálogo e preço", "De onde veio o preço"), f("Data_preco", "texto", "", "Catálogo e preço", "Data da consulta (AAAA-MM-DD)"),
f("Peca_catalogo", "texto", "", "Catálogo e preço", "Identificador da peça na referência de mercado"), f("Preco_provisorio", "simnao", false, "Catálogo e preço", "Preço provisório: cotar com o fornecedor"),
f("Motivo_preco", "texto", "", "Catálogo e preço", "Por que o preço é provisório"),
f("Medida_fonte", "texto", j, "Catálogo e preço", "De onde vieram as medidas (documento, item)"), f("Medida_pendente", "simnao", false, "Catálogo e preço", "Medida sem fonte lida: conferir antes de executar"),
f("Fabricante", "texto", "", "Catálogo e preço", "Fabricante da ficha de onde saíram as medidas (referência: pode ser outro equivalente)"), f("Modelo", "texto", "", "Catálogo e preço", "Modelo da ficha"), f("Link_ficha", "texto", "", "Catálogo e preço", "Endereço da ficha do fabricante")
];
var D = {
d100: ["Dellamed", "D100", "63 × 102 × 89 cm, assento a 49 cm (40 × 46 cm), rodas de 59 e 20 cm, 15 kg, até 120 kg", "https://www.araujo.com.br/cadeira-de-rodas-manual-dobravel-dellamed-d100/110342.html"],
d1000: ["Dellamed", "D1000", "107,5 × 68 × 94,5 cm, assento de 45 cm entre 48 e 52 cm do piso, rodas de 32 e 20 cm, giro de 100 cm", "https://www.drogaraia.com.br/cadeira-de-rodas-motorizada-em-aluminio-dobravel-ate-120-kg-assento-de-45-cm-d1000-dellamed-prata-1451238.html"],
slim: ["Levevida", "Alarme PCD Slim, sem fio", "acionador de 8 × 6 × 8 cm e sirene de 14 × 8 × 8 cm", "https://www.aecweb.com.br/produto/alarme-pcd-pne-audiovisual-sem-fio-wireless-slim/59272"],
easy: ["TK Elevator", "Easy, de 2 a 4 m", "cabine de 800 × 1.400 mm, caixa de vidro de 1.340 × 1.620 mm, portas de 800 × 2.000 mm, 275 a 325 kg, última parada com 2,20 m", "https://www.tkelevator.com/media/brasil/on_elevadores_e_escadas/catalogo-easy_plataformas_verticais.pdf"],
koala: ["Koala Kare", "KB200", "894 mm de largura, 589 mm aberto, superfície a 838 mm do piso", "https://cdn11.bigcommerce.com/s-6en05n3m/content/pdf/kb200_tds.pdf"]
};
function E(ea, fa) { return { ficha: D[ea], norma: fa || "" }; }
function F(ea, fa, ga, ha, ia, ja) {
var ka = ha && ha.ficha; if (ka) { ga.Fabricante = ka[0]; ga.Modelo = ka[1]; ga.Link_ficha = ka[3]; }
ga.Medida_fonte = ka ? (ha.norma ? ha.norma + "; " : "") + ka[0] + " " + ka[1] + ": " + ka[2] : (ha || j); ga.Medida_pendente = !ha;
var la = { id: ea, nome: fa, valores: ga };
if (ja) { la.codigo = ja[0]; la.fonte = ja[1]; }
else if (ia) { ga.Preco_unitario = ia[0]; ga.Fonte_preco = "PROVISÓRIO: maior preço público lido, " + ia[1]; ga.Data_preco = g; ga.Peca_catalogo = "ACS-" + ea.toUpperCase(); ga.Preco_provisorio = true; ga.Motivo_preco = ia[2] || "sem composição SINAPI com preço: cotar com o fornecedor"; }
return la;
}
function G(ea) {
var fa = c.def({ id: ea.id, nome: ea.nome, categoria: ea.categoria || "equipamento", descricao: ea.descricao, semOrigem: true, centro: ea.centro, parametros: ea.parametros.concat(C), tipos: ea.tipos, gerar: ea.gerar, moveis: ea.moveis });
fa.descricao = ea.descricao; fa.disciplina = "acessibilidade"; delete fa.previa;
fa.quantitativo = { unidade: ea.unidade || "un", quantidade: ea.quantidade || "1", codigo: "", fonte: "", descricao: ea.quant || ea.nome };
if (ea.ambientacao) fa.quantitativo.ambientacao = true;
if (ea.avisos) fa.avisos = ea.avisos;
i.push(ea.id); return fa;
}
var H = function (ea, fa, ga) { return f(ea, "comprimento", fa, "Restrições", ga, "instancia"); };
var I = " Origem no piso, na face da parede; a frente aponta para dentro do ambiente.";
var J = e.tubo, K = e.anel;
function L(ea, fa) { return [ea[0] - fa[0], ea[1] - fa[1], ea[2] - fa[2]]; }
function M(ea) { var fa = Math.sqrt(ea[0] * ea[0] + ea[1] * ea[1] + ea[2] * ea[2]) || 1; return [ea[0] / fa, ea[1] / fa, ea[2] / fa]; }
function N(ea, fa) { return [ea[1] * fa[2] - ea[2] * fa[1], ea[2] * fa[0] - ea[0] * fa[2], ea[0] * fa[1] - ea[1] * fa[0]]; }
function O(ea, fa) { var ga = L(ea, fa); return Math.sqrt(ga[0] * ga[0] + ga[1] * ga[1] + ga[2] * ga[2]); }
function P(ea, fa, ga, ha) {
ha = ha || {}; var ia = 24, ja = [], ka = [], la = [], ma, na, oa, pa = ha.suave || 4;
for (ma = 0; ma + 1 < ga.length; ma++) { var qa = ga[Math.max(0, ma - 1)], ra = ga[ma], sa = ga[ma + 1], ta = ga[Math.min(ga.length - 1, ma + 2)]; for (na = 0; na < pa; na++) { var ua = na / pa; la.push(ra.map(function (za, Aa) { return 0.5 * (2 * za + (sa[Aa] - qa[Aa]) * ua + (2 * qa[Aa] - 5 * za + 4 * sa[Aa] - ta[Aa]) * ua * ua + (3 * za - qa[Aa] - 3 * sa[Aa] + ta[Aa]) * ua * ua * ua); })); } }
la.push(ga[ga.length - 1]);
la.forEach(function (za) { for (oa = 0; oa < ia; oa++) { var Aa = oa / ia * 2 * h, Ba = Math.cos(Aa), Ca = Math.sin(Aa), Da = 2 / (ha.n || 2.4); ja.push(za[1] + (Ba < 0 ? -1 : 1) * Math.pow(Math.abs(Ba), Da) * Math.max(0.002, za[3]), za[0], za[2] + (Ca < 0 ? -1 : 1) * Math.pow(Math.abs(Ca), Da) * Math.max(0.002, za[4])); } });
for (ma = 0; ma + 1 < la.length; ma++) for (na = 0; na < ia; na++) { var va = (na + 1) % ia; ka.push(ma * ia + na, (ma + 1) * ia + va, ma * ia + va, ma * ia + na, (ma + 1) * ia + na, (ma + 1) * ia + va); }
var wa = ja.length / 3; ja.push(la[0][1], la[0][0], la[0][2]); for (na = 0; na < ia; na++) ka.push(wa, na, (na + 1) % ia);
var xa = la.length - 1, ya = ja.length / 3; ja.push(la[xa][1], la[xa][0], la[xa][2]); for (na = 0; na < ia; na++) ka.push(ya, xa * ia + (na + 1) % ia, xa * ia + na);
ea._add(fa, ja, ka, {});
}
var Q = null;
function R() { if (!Q) { var ea = d.placa("S15"); Q = ea.prims.slice(0, 4); } return Q; }
function S(ea) { var fa = []; ea.forEach(function (ga) { if (ga.cc) { var ha = [], ia; for (ia = 0; ia < 24; ia++) ha.push([ga.cc[0] + ga.cc[2] * Math.cos(ia / 24 * 2 * h), ga.cc[1] + ga.cc[2] * Math.sin(ia / 24 * 2 * h)]); fa.push(ha); } else if (ga.p) fa.push(ga.p); else if (ga.l) d.pontos({ l: ga.l, w: ga.w || 0.04 }).forEach(function (ja) { if (ja.length > 2) fa.push(ja); }); }); return fa; }
function T(ea, fa, ga, ha) {
var ia = [], ja = [];
ga.forEach(function (ka) { var la = ia.length / 3, ma = ka.map(ha); ma.forEach(function (na) { ia.push(na[0], na[1], na[2]); }); e.orelha(ka).forEach(function (na) { var oa = ka[na[0]], pa = ka[na[1]], qa = ka[na[2]], ra = (pa[0] - oa[0]) * (qa[1] - oa[1]) - (pa[1] - oa[1]) * (qa[0] - oa[0]); if (ra >= 0) ja.push(la + na[0], la + na[1], la + na[2]); else ja.push(la + na[0], la + na[2], la + na[1]); }); });
ea._add(fa, ia, ja, { aberta: true, volume: 0 });
}
function U(ea) { var fa = [9, 9, -9, -9]; ea.forEach(function (ga) { ga.forEach(function (ha) { fa[0] = Math.min(fa[0], ha[0]); fa[1] = Math.min(fa[1], ha[1]); fa[2] = Math.max(fa[2], ha[0]); fa[3] = Math.max(fa[3], ha[1]); }); }); return fa; }
function V() { var ea = S(R()), fa = U(ea), ga = 0.76 / Math.max(fa[2] - fa[0], fa[3] - fa[1]), ha = 0.5 - (fa[0] + fa[2]) / 2 * ga, ia = 0.5 - (fa[1] + fa[3]) / 2 * ga; return ea.map(function (ja) { return ja.map(function (ka) { return [ha + ka[0] * ga, ia + ka[1] * ga]; }); }); }
function W(ea, fa, ga, ha, ia, ja, ka) {
if (ka !== false) { if (ja) ea.caixa(n, fa + ia / 2, ha, ga - ia / 2, ia, 0.002, ia); else ea.caixa(n, fa + ia / 2, ga, ha + 0.001, ia, ia, 0.002); }
T(ea, o, V(), ja ? function (la) { return [fa + la[0] * ia, ha + 0.0026, ga - la[1] * ia]; } : function (la) { return [fa + la[0] * ia, ga + la[1] * ia, ha + 0.0026]; });
}
function X(ea, fa, ga, ha, ia, ja, ka, la, ma) {
var na = []; d.tracosTexto(0, 0, ja, ka, la).forEach(function (oa) { d.pontos(oa).forEach(function (pa) { if (pa.length > 2) na.push(pa); }); });
T(ea, fa, na, ma ? function (oa) { return [ga + oa[0], ia, ha - oa[1]]; } : function (oa) { return [ga + oa[0], ha + oa[1], ia]; });
}
var Y = { a: "1", b: "12", c: "14", d: "145", e: "15", f: "124", g: "1245", h: "125", i: "24", j: "245", k: "13", l: "123", m: "134", n: "1345", o: "135", p: "1234", q: "12345", r: "1235", s: "234", t: "2345", u: "136", v: "1236", w: "2456", x: "1346", y: "13456", z: "1356",
"á": "12356", "é": "123456", "í": "34", "ó": "346", "ú": "23456", "â": "16", "ê": "126", "ô": "1456", "ã": "345", "õ": "246", "à": "1246", "ç": "12346" };
function Z(ea) { var fa = [], ga = false; String(ea).toLowerCase().split("").forEach(function (ha) { if (/[0-9]/.test(ha)) { if (!ga) fa.push("3456"); ga = true; fa.push(Y["jabcdefghi".charAt(+ha)]); } else { ga = false; fa.push(Y[ha] || ""); } }); return fa; }
function _(ea, fa, ga, ha, ia, ja) { var ka = Z(fa), la = 0.0066 * ja, ma = 0.0027 * ja; ka.forEach(function (na, oa) { na.split("").forEach(function (pa) { var qa = +pa - 1; ea.elipsoide(o, ga + (oa - (ka.length - 1) / 2) * la + (qa > 2 ? ma / 2 : -ma / 2), ha + (1 - qa % 3) * ma, ia, 0.001 * ja, 0.001 * ja, 0.0008, { seg: 6, aneis: 3 }); }); }); }
function $(ea, fa) {
var ga = fa.estatura, ha = fa.sexo !== "mulher", ia = ga / 1.72, ja = fa.pele, ka = (ha ? 0.078 : 0.080) * ia, la = fa.assento + ka + 0.002, ma = fa.encosto + (ha ? 0.125 : 0.120) * ia, na = (ha ? 0.095 : 0.085) * ia;
var oa = 0.245 * ga, pa = 0.246 * ga, qa = ma + oa, ra = fa.pe, sa = fa.camisa, ta = fa.calca;
var ua = la + 0.004, va = la + 0.288 * ga;
var wa = Math.max(ra + 0.075 * ia, ua - pa * 0.985), xa = Math.sqrt(Math.max(0.0004, pa * pa - (ua - wa) * (ua - wa))), ya = qa + Math.min(xa, 0.16);
[-1, 1].forEach(function (Da) {
J(ea, ta, [[Da * na * 0.95, la, ma - 0.02 * ia], [Da * na, la + 0.004, ma + oa * 0.5], [Da * na, ua, qa]], [0.082 * ia, 0.074 * ia, 0.056 * ia], { seg: 16 });
J(ea, ta, [[Da * na, ua - 0.004, qa], [Da * na, (ua + wa) / 2 + 0.02, qa + (ya - qa) * 0.42 - 0.008], [Da * na, wa + 0.02, ya]], [0.056 * ia, 0.053 * ia, 0.036 * ia], { seg: 16 });
ea.caixaR(fa.sapato, Da * na, ra + 0.004, ya + 0.055 * ia, 0.092 * ia, 0.05 * ia, 0.262 * ia, 0.022 * ia, { k: 3 }); ea.elipsoide(fa.sapato, Da * na, ra + 0.052 * ia, ya + 0.004, 0.046 * ia, 0.045 * ia, 0.062 * ia, { seg: 14 });
});
ea.elipsoide(ta, 0, la + 0.012, ma + 0.004, 0.172 * ia * (ha ? 0.98 : 1.03), 0.088 * ia, 0.125 * ia, { seg: 22 });
var za = va - la, Aa = ha ? 0 : 0.012 * ia;
P(ea, sa, [[la + 0.01, 0, ma, 0.158 * ia, 0.108 * ia], [la + za * 0.2, 0, ma + 0.004, (ha ? 0.152 : 0.14) * ia, 0.104 * ia], [la + za * 0.45, 0, ma + 0.004, (ha ? 0.158 : 0.136) * ia, 0.103 * ia], [la + za * 0.72, 0, ma + 0.008 + Aa, (ha ? 0.178 : 0.156) * ia, 0.11 * ia + Aa], [la + za * 0.92, 0, ma + 0.004, (ha ? 0.185 : 0.164) * ia, 0.092 * ia], [va + 0.024 * ia, 0, ma, 0.105 * ia, 0.066 * ia], [va + 0.05 * ia, 0, ma + 0.004, 0.058 * ia, 0.055 * ia]]);
J(ea, ja, [[0, va + 0.03 * ia, ma + 0.002], [0, va + 0.105 * ia, ma + 0.014]], [0.052 * ia, 0.048 * ia], { seg: 16 });
var Ba = va + 0.202 * ia, Ca = ma + 0.026 * ia;
P(ea, ja, [[Ba - 0.112 * ia, 0, Ca + 0.034 * ia, 0.028 * ia, 0.03 * ia], [Ba - 0.092 * ia, 0, Ca + 0.022 * ia, 0.05 * ia, 0.062 * ia], [Ba - 0.04 * ia, 0, Ca + 0.008 * ia, 0.067 * ia, 0.086 * ia], [Ba + 0.02 * ia, 0, Ca, 0.074 * ia, 0.094 * ia], [Ba + 0.07 * ia, 0, Ca - 0.004 * ia, 0.066 * ia, 0.082 * ia], [Ba + 0.102 * ia, 0, Ca - 0.006 * ia, 0.034 * ia, 0.044 * ia]], { n: 2.1 });
ea.elipsoide(ja, 0, Ba - 0.022 * ia, Ca + 0.095 * ia, 0.012 * ia, 0.02 * ia, 0.017 * ia, { seg: 10 }); [-1, 1].forEach(function (Da) { ea.elipsoide(ja, Da * 0.076 * ia, Ba - 0.008 * ia, Ca - 0.006 * ia, 0.008 * ia, 0.028 * ia, 0.017 * ia, { seg: 10 }); ea.elipsoide("cabelo", Da * 0.028 * ia, Ba + 0.012 * ia, Ca + 0.086 * ia, 0.0085 * ia, 0.005 * ia, 0.004 * ia, { seg: 8 }); });
if (ha) ea.elipsoide("cabelo", 0, Ba + 0.028 * ia, Ca - 0.014 * ia, 0.083 * ia, 0.092 * ia, 0.096 * ia, { seg: 22, meia: true });
else { ea.elipsoide("cabelo", 0, Ba + 0.02 * ia, Ca - 0.014 * ia, 0.086 * ia, 0.1 * ia, 0.099 * ia, { seg: 22, meia: true }); P(ea, "cabelo", [[Ba - 0.17 * ia, 0, Ca - 0.062 * ia, 0.05 * ia, 0.018 * ia], [Ba - 0.1 * ia, 0, Ca - 0.066 * ia, 0.078 * ia, 0.03 * ia], [Ba + 0.0 * ia, 0, Ca - 0.05 * ia, 0.084 * ia, 0.05 * ia], [Ba + 0.05 * ia, 0, Ca - 0.036 * ia, 0.078 * ia, 0.05 * ia]]); }
if (!ha) ea.elipsoide("cabelo", 0, Ba + 0.02 * ia, Ca - 0.03 * ia, 0.082 * ia, 0.03 * ia, 0.082 * ia, { seg: 18 }); else ea.elipsoide("cabelo", 0, Ba + 0.012 * ia, Ca - 0.036 * ia, 0.078 * ia, 0.05 * ia, 0.074 * ia, { seg: 18 });
[-1, 1].forEach(function (Da) {
var Ea = [Da * (ha ? 0.114 : 0.104) * ga, va - 0.02 * ia, ma], Fa = [Da * fa.mao[0], fa.mao[1], fa.mao[2]], Ga = 0.186 * ga, Ha = 0.176 * ga, Ia = O(Ea, Fa), Ja;
if (Ia > (Ga + Ha) * 0.985) { var Ka = M(L(Fa, Ea)); Fa = [0, 1, 2].map(function (Ta) { return Ea[Ta] + Ka[Ta] * (Ga + Ha) * 0.985; }); Ia = (Ga + Ha) * 0.985; }
var La = M(L(Fa, Ea)), Ma = (Ia * Ia + Ga * Ga - Ha * Ha) / (2 * Ia), Na = Math.sqrt(Math.max(0, Ga * Ga - Ma * Ma)), Oa = [Da * 0.55, 0.1, -1], Pa = Oa[0] * La[0] + Oa[1] * La[1] + Oa[2] * La[2], Qa = M([Oa[0] - La[0] * Pa, Oa[1] - La[1] * Pa, Oa[2] - La[2] * Pa]);
var Ra = [0, 1, 2].map(function (Ta) { return Ea[Ta] + La[Ta] * Ma + Qa[Ta] * Na; });
function Sa(Ta, Ua, Va) { return [0, 1, 2].map(function (Wa) { return Ta[Wa] + (Ua[Wa] - Ta[Wa]) * Va; }); }
ea.elipsoide(sa, Ea[0] - Da * 0.022 * ia, Ea[1] + 0.002, Ea[2], 0.07 * ia, 0.058 * ia, 0.062 * ia, { seg: 18 });
J(ea, sa, [Ea, Sa(Ea, Ra, 0.55)], [0.05 * ia, 0.046 * ia], { seg: 14, reto: false }); J(ea, ja, [Sa(Ea, Ra, 0.5), Ra], [0.04 * ia, 0.035 * ia], { seg: 14 });
J(ea, ja, [Ra, Sa(Ra, Fa, 0.35), Sa(Ra, Fa, 0.88)], [0.036 * ia, 0.036 * ia, 0.024 * ia], { seg: 14 });
ea.elipsoide(ja, Fa[0], Fa[1], Fa[2], 0.024 * ia, 0.036 * ia, 0.046 * ia, { seg: 12 }); for (Ja = 0; Ja < 1; Ja++) ea.elipsoide(ja, Fa[0] - Da * 0.02 * ia, Fa[1] + 0.012 * ia, Fa[2] + 0.02 * ia, 0.012 * ia, 0.012 * ia, 0.03 * ia, { seg: 8 });
});
return { topo: Ba + 0.12 * ia, joelho: ua + 0.056 * ia };
}
function aa(ea, fa) {
var ga = A(fa.Largura, 0.65), ha = A(fa.Comprimento, 1.05), ia = A(fa.Altura_assento, 0.5), ja = fa.Cor_quadro || "azul marinho", ka = fa.Cor_assento || "tecido grafite", la = fa.Motorizada === true || fa.Motorizada === 1;
var ma = la ? Math.min(0.16, ha * 0.17) : Math.min(0.295, ia * 0.61), na = 0.1, oa = ha / 2, pa = -ha / 2 + ma, qa = ga / 2 - 0.028, ra = ga - (la ? 0.18 : 0.2), sa = Math.min(0.43, ha * 0.41), ta = la ? -ha / 2 + 0.24 : pa + 0.0, ua = A(fa.Altura_braco, 0.72), va = A(fa.Altura_manopla, 0.92), wa = 0.0125, xa = ra / 2 + 0.012, ya = oa - 0.3, za = 0.11;
ea.caixaR(ka, 0, ia - 0.055, ta + 0.035 + sa / 2, ra - 0.01, 0.055, sa, 0.02, { k: 3 });
var Aa = ia + 0.04, Ba = va - (la ? -0.02 : 0.06); ea.caixaR(ka, 0, Aa, ta - 0.004, ra - 0.012, Ba - Aa, la ? 0.05 : 0.026, 0.012, { k: 3 });
[-1, 1].forEach(function (Ca) {
var Da = Ca * xa;
if (la) { J(ea, ja, [[Da, ia - 0.07, ta - 0.012], [Da, va - 0.02, ta - 0.022]], wa, { seg: 10 }); J(ea, ja, [[Da, ia - 0.07, ta - 0.02], [Da, ia - 0.07, ta + sa + 0.03]], wa, { seg: 10 }); }
else {
J(ea, ja, [[Da, ma * 0.62, pa + 0.0], [Da, ia - 0.06, ta - 0.018], [Da, va - 0.03, ta - 0.03], [Da, va, ta - 0.05], [Da, va, ta - 0.115]], wa, { seg: 10, suave: 5 });
J(ea, ja, [[Da, ia - 0.066, ta - 0.02], [Da, ia - 0.066, ta + sa + 0.015], [Da, ia - 0.12, ta + sa + 0.05], [Da * 0.86, za + 0.08, oa - 0.17], [Da * 0.84, za + 0.02, oa - 0.13]], wa, { seg: 10, suave: 5 });
J(ea, ja, [[Da, ma * 0.62, pa], [Da, ma * 0.62, ya]], wa, { seg: 10 }); J(ea, ja, [[Da, ma * 0.62, ya], [Da, ia - 0.066, ya]], wa, { seg: 10 });
ea.cilH(v, Da, va, ta - 0.1, 0.017, 0.1, "z", { seg: 14 });
J(ea, r, [[Da + Ca * 0.02, ia - 0.09, pa + ma * 0.78], [Da + Ca * 0.025, ia + 0.02, pa + ma * 0.92]], 0.006, { seg: 8 }); ea.elipsoide(v, Da + Ca * 0.025, ia + 0.03, pa + ma * 0.94, 0.011, 0.02, 0.011, { seg: 10 });
}
J(ea, ja, [[Da, ia - 0.06, ta + sa - 0.06], [Da, ua - 0.03, ta + sa - 0.06], [Da, ua - 0.02, ta + sa - 0.09], [Da, ua - 0.02, ta + 0.01]], wa * 0.9, { seg: 10, suave: 4 }); ea.caixaR(v, Da, ua - 0.012, ta + sa * 0.5, 0.05, 0.026, sa * 0.72, 0.012, { k: 2 });
ea.caixa(ka, Da - Ca * 0.004, ia - 0.03, ta + sa * 0.43, 0.004, ua - ia, sa * 0.62);
ea.caixaR(q, Ca * ra * 0.21, za - 0.012, oa - 0.085, ra * 0.36, 0.012, 0.17, 0.005, { k: 1, rotX: 0 });
if (la) J(ea, ja, [[Ca * ra * 0.3, ia - 0.09, ta + sa + 0.02], [Ca * ra * 0.27, za, oa - 0.13]], wa, { seg: 10 });
var Ea = Ca * (ra / 2 - (la ? -0.02 : 0.005)), Fa = la ? oa - 0.24 : ya + 0.0; K(ea, v, Ea, na, Fa, na - 0.018, 0.018, 24, 8); ea.cilH("roda de liga", Ea, na, Fa, na - 0.022, 0.024, "x", { seg: 20 });
if (la) { J(ea, ja, [[Ea, na * 2 + 0.03, Fa + 0.02], [Ca * 0.12, na * 2 + 0.03, Fa - 0.1]], wa, { seg: 10 }); }
[-1, 1].forEach(function (La) { J(ea, r, [[Ea + La * 0.022, na, Fa], [Ea + La * 0.02, na * 2 + 0.02, Fa + 0.022]], 0.006, { seg: 8 }); }); ea.cil(r, Ea, na * 2 + 0.015, Fa + 0.022, 0.016, Math.max(0.02, (la ? 0.04 : ma * 0.62 - na * 2 - 0.005)), { seg: 12 });
var Ga = Ca * (la ? qa - 0.02 : qa - 0.012); K(ea, v, Ga, ma, pa, ma - (la ? 0.04 : 0.016), la ? 0.04 : 0.016, 44, 8);
if (la) ea.cilH("roda de liga", Ga, ma, pa, ma - 0.06, 0.05, "x", { seg: 24 });
else {
K(ea, s, Ga, ma, pa, ma - 0.034, 0.009, 44, 8); ea.cilH(r, Ga, ma, pa, 0.028, 0.06, "x", { seg: 18 });
for (var Ha = 0; Ha < 18; Ha++) { var Ia = Ha / 18 * 2 * h; J(ea, r, [[Ga + Ca * 0.014 * (Ha % 2 ? 1 : -1), ma + Math.sin(Ia) * 0.02, pa + Math.cos(Ia) * 0.02], [Ga, ma + Math.sin(Ia + 0.2) * (ma - 0.036), pa + Math.cos(Ia + 0.2) * (ma - 0.036)]], 0.0016, { seg: 5, reto: true }); }
K(ea, s, Ca * (ga / 2 - 0.009), ma, pa, ma - 0.045, 0.009, 44, 8); for (var Ja = 0; Ja < 6; Ja++) { var Ka = Ja / 6 * 2 * h; J(ea, s, [[Ga, ma + Math.sin(Ka) * (ma - 0.036), pa + Math.cos(Ka) * (ma - 0.036)], [Ca * (ga / 2 - 0.009), ma + Math.sin(Ka) * (ma - 0.045), pa + Math.cos(Ka) * (ma - 0.045)]], 0.004, { seg: 6, reto: true }); }
}
});
if (la) {
ea.caixaR(q, 0, 0.12, ta + 0.17, ra * 0.72, 0.2, 0.44, 0.03, { k: 3 }); ea.caixaR(ja, 0, 0.32, ta + 0.17, ra * 0.66, 0.03, 0.4, 0.012, { k: 2 }); ea.cil(q, 0, 0.34, ta + 0.2, 0.045, ia - 0.4, { seg: 18 });
ea.caixaR(q, xa, ua + 0.012, ta + sa * 0.86, 0.06, 0.03, 0.12, 0.012, { k: 2 }); ea.cil(q, xa, ua + 0.04, ta + sa * 0.88, 0.006, 0.045, { seg: 10 }); ea.elipsoide(q, xa, ua + 0.09, ta + sa * 0.88, 0.014, 0.014, 0.014, { seg: 12 });
} else {
[-1, 1].forEach(function (Ca) { J(ea, ja, [[-Ca * (xa - 0.01), ma * 0.62 + 0.02, ta + sa * 0.45 + Ca * 0.012], [Ca * (xa - 0.01), ia - 0.075, ta + sa * 0.45 + Ca * 0.012]], wa * 0.85, { seg: 10 }); });
ea.cilH(r, 0, ma, pa, 0.009, 2 * qa - 0.06, "x", { seg: 10 });
}
return { R: ma, zt: pa, ze: ta, hs: ia, L: ga, pe: za, mot: la, xq: xa, hb: ua, pa: sa, aro: ma - 0.045 };
}
var ba = [
f("Largura", "comprimento", 0.63, "Dimensões", "Largura total da cadeira aberta"), f("Comprimento", "comprimento", 1.02, "Dimensões", "Comprimento total, com o apoio dos pés"),
f("Altura_assento", "comprimento", 0.49, "Dimensões", "Do piso ao topo do assento"), f("Altura_braco", "comprimento", 0.683, "Dimensões", "Do piso ao apoio de braço"), f("Altura_manopla", "comprimento", 0.875, "Dimensões", "Do piso à manopla de quem empurra"),
f("Motorizada", "simnao", false, "Construção", "Cadeira motorizada, com bateria e comando no braço"), f("Pessoa", "texto", "", "Construção", "vazio, homem ou mulher", "instancia"), f("Estatura", "comprimento", 1.72, "Construção", "Altura da pessoa em pé: o corpo sentado é calculado dela", "instancia"),
f("Tom_pele", "material", "pele morena", "Materiais", "pele clara, pele morena ou pele negra", "instancia"), f("Cor_quadro", "material", "azul marinho", "Materiais", "Pintura do quadro"), f("Cor_assento", "material", "tecido grafite", "Materiais", "Assento e encosto"),
f("Modulo_largura", "comprimento", 0.8, "Norma", "Módulo de referência, largura (NBR 9050:2020 4.2.2)"), f("Modulo_comprimento", "comprimento", 1.2, "Norma", "Módulo de referência, comprimento (NBR 9050:2020 4.2.2)")
];
G({
id: "acs-cadeira", nome: "Cadeira de rodas", categoria: "equipamento", centro: true, ambientacao: true, parametros: ba, quant: "Cadeira de rodas (ambientação, fora do orçamento)",
descricao: "Cadeira de rodas manual ou motorizada, vazia ou com uma pessoa sentada. Serve para conferir a passagem e para mostrar o uso no 3D. Na planta aparece com o módulo de 0,80 × 1,20 m. Não entra no orçamento. Origem no piso, no centro da cadeira; a frente aponta para a vista frontal.",
avisos: ["A cadeira tem a medida de um modelo de catálogo. O espaço que o projeto reserva é o módulo de 0,80 × 1,20 m, esse sim lido no item 4.2.2."],
tipos: [
F("manual", "Manual, vazia", { Pessoa: "" }, E("d100")), F("manual-homem", "Manual, com homem", { Pessoa: "homem", Estatura: 1.74 }, E("d100")), F("manual-mulher", "Manual, com mulher", { Pessoa: "mulher", Estatura: 1.62, Tom_pele: "pele clara", Cor_quadro: "vermelho" }, E("d100")),
F("motorizada", "Motorizada, vazia", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74 }, E("d1000")), F("motorizada-homem", "Motorizada, com homem", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74, Pessoa: "homem", Estatura: 1.78, Tom_pele: "pele negra" }, E("d1000")),
F("motorizada-mulher", "Motorizada, com mulher", { Motorizada: true, Largura: 0.68, Comprimento: 1.075, Altura_assento: 0.5, Altura_manopla: 0.945, Altura_braco: 0.74, Pessoa: "mulher", Estatura: 1.6 }, E("d1000"))
],
gerar: function (ea, fa) {
var ga = aa(ea, fa), ha = String(fa.Pessoa || "").toLowerCase(); if (fa.Largura > 0.8 || fa.Comprimento > 1.2) ea.avisos = ["a cadeira de " + B(fa.Largura) + " × " + B(fa.Comprimento) + " m passa do módulo de 0,80 × 1,20 m da NBR 9050"];
if (ha !== "homem" && ha !== "mulher") return;
var ia = 0.62 * h / 2 + 0.35, ja = ga.mot ? [ga.xq, ga.hb + 0.045, ga.ze + ga.pa * 0.72] : [ga.L / 2 - 0.002, ga.R + Math.sin(ia) * ga.aro + 0.02, ga.zt + Math.cos(ia) * ga.aro + 0.01];
$(ea, { sexo: ha, estatura: Math.max(1.4, Math.min(2, A(fa.Estatura, 1.72))), assento: ga.hs, encosto: ga.ze + 0.028, pe: ga.pe, mao: ja, pele: fa.Tom_pele || "pele morena", camisa: ha === "homem" ? "tecido azul" : "tecido terracota", calca: ha === "homem" ? "tecido grafite" : "azul marinho", sapato: ha === "homem" ? "couro caramelo" : "preto" });
}
});
G({
id: "acs-barra-lav", nome: "Barra lateral do lavatório, em U (NBR 9050)", parametros: [
f("Comprimento", "comprimento", 0.4, "Dimensões", "Da parede à ponta da barra"), f("Altura_u", "comprimento", 0.24, "Dimensões", "Altura do U"), f("Diametro", "comprimento", 0.032, "Dimensões", "Diâmetro da seção: 30 a 45 mm (NBR 9050 4.6.5)"),
H("Altura_montagem", 0.79, "Do piso à face de cima da barra: 0,78 a 0,80 m (NBR 9050 7.8.1)")],
descricao: "Barra de apoio em U para os lados do lavatório acessível. Vai uma de cada lado, com a ponta a no máximo 0,20 m da borda da frente do lavatório." + I, quant: "Barra de apoio lateral do lavatório, em U",
tipos: [F("u-40", "U de 40 cm", { Comprimento: 0.4 }, k + "7.8.1 e 4.6.5; comprimento de catálogo de mercado", [164.74, "CPOS-SP 08/2026 003863 (barra em U para lavatório 24 × 40 cm); ORSE-SE 05/2026 14020 R$ 138,04"]), F("u-30", "U de 30 cm", { Comprimento: 0.3, Altura_u: 0.2 }, k + "7.8.1 e 4.6.5; comprimento de catálogo de mercado", [154.74, "CPOS-SP 08/2026 003960 (barra em U para lavatório 20 × 30 cm); ORSE-SE 05/2026 13873 R$ 147,93"])],
gerar: function (ea, fa) {
var ga = fa.Comprimento, ha = fa.Diametro / 2, ia = A(fa.Altura_montagem, 0.79) - ha, ja = ia - fa.Altura_u + 2 * ha, ka = 0.05, la, ma = [[0, ia, 0.004]]; fa.Ponta = ga;
ma.push([0, ia, ga - ha - ka]); for (la = 1; la <= 5; la++) ma.push([0, ia - ka + ka * Math.cos(la / 5 * h / 2), ga - ha - ka + ka * Math.sin(la / 5 * h / 2)]); for (la = 0; la <= 5; la++) ma.push([0, ja + ka - ka * Math.sin(la / 5 * h / 2), ga - ha - ka + ka * Math.cos(la / 5 * h / 2)]); ma.push([0, ja, 0.004]);
J(ea, s, ma, ha, { seg: 16, reto: true }); [ia, ja].forEach(function (na) { ea.cilH(s, 0, na, 0.003, 0.038, 0.006, "z", { seg: 24 }); });
}
});
G({
id: "acs-alarme", nome: "Alarme do sanitário acessível", moveis: false, parametros: [f("Modelo_alarme", "texto", "botao", "Construção", "botao (dentro, a 0,40 m) ou avisador (fora, sobre a porta)"), f("Largura", "comprimento", 0.09, "Dimensões"), f("Altura", "comprimento", 0.12, "Dimensões"), f("Profundidade", "comprimento", 0.04, "Dimensões"), H("Altura_montagem", 0.4, "Do piso ao centro do botão: 0,40 m (NBR 9050 5.6.4.1); avisador acima da verga")],
descricao: "Alarme de emergência do sanitário acessível: botão a 0,40 m do piso, perto da bacia e dentro do boxe, e avisador com som e luz do lado de fora." + I, quant: "Alarme de emergência do sanitário acessível",
tipos: [F("avisador", "Avisador com som e luz, do lado de fora (conjunto com o botão)", { Modelo_alarme: "avisador", Largura: 0.08, Altura: 0.14, Profundidade: 0.08, Altura_montagem: 2.3 }, E("slim", k + "5.6.4.1 (existência e altura do botão)"), [551.08, "ORSE-SE 05/2026 11961 (alarme de banheiro PNE com acionador)"]), F("botao", "Botão a 0,40 m (vem no conjunto do avisador)", { Modelo_alarme: "botao", Largura: 0.08, Altura: 0.08, Profundidade: 0.06, Altura_montagem: 0.4 }, E("slim", k + "5.6.4.1 (botão a 0,40 m)"), null)],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Altura, ia = fa.Profundidade, ja = A(fa.Altura_montagem, 0.4) - ha / 2;
if (fa.Modelo_alarme === "avisador") { ea.caixaR(x, 0, ja, ia * 0.45, ga, ha, ia * 0.9, 0.008, { k: 2 }); ea.elipsoide(p, 0, ja + ha * 0.7, ia * 0.9, ga * 0.3, ha * 0.2, 0.03, { seg: 18 }); for (var ka = 0; ka < 4; ka++) ea.caixa(q, 0, ja + ha * 0.14 + ka * 0.011, ia * 0.9 + 0.0005, ga * 0.55, 0.004, 0.001); return; }
ea.caixaR(x, 0, ja, ia * 0.25, ga, ha, ia * 0.5, 0.006, { k: 2 }); ea.cilH(p, 0, ja + ha * 0.58, ia * 0.72, Math.min(ga * 0.3, ha * 0.28), ia * 0.54, "z", { seg: 30 }); ea.cilH(o, 0, ja + ha * 0.58, ia * 0.5, Math.min(ga * 0.36, ha * 0.34), 0.004, "z", { seg: 26 }); X(ea, p, 0, ja + ha * 0.07, ia * 0.5 + 0.001, ha * 0.1, "SOS", ga * 0.5);
}
});
G({
id: "acs-espelho", nome: "Espelho do sanitário acessível", parametros: [f("Largura", "comprimento", 0.5, "Dimensões"), f("Altura", "comprimento", 0.9, "Dimensões"), H("Altura_base", 0.9, "Do piso à borda de baixo: no máximo 0,90 m (NBR 9050 7.11)")],
descricao: "Espelho plano com a borda de baixo a no máximo 0,90 m do piso, para a pessoa sentada se ver." + I, quant: "Espelho cristal 4 mm",
tipos: [F("50x90", "0,50 × 0,90 m", {}, k + "7.11 (altura da borda); tamanho de projeto", [263.48, "AGESUL-MS 06/2026 1801000120 (espelho cristal 4 mm, R$ 585,50/m² × 0,45 m²)"]), F("60x100", "0,60 × 1,00 m", { Largura: 0.6, Altura: 1 }, k + "7.11 (altura da borda); tamanho de projeto", [351.3, "AGESUL-MS 06/2026 1801000120 (espelho cristal 4 mm, R$ 585,50/m² × 0,60 m²)"])],
gerar: function (ea, fa) { var ga = A(fa.Altura_base, 0.9); ea.caixa("alumínio fundido", 0, ga, 0.005, fa.Largura, fa.Altura, 0.01); ea.caixa("espelho", 0, ga + 0.006, 0.0105, fa.Largura - 0.012, fa.Altura - 0.012, 0.004); if (ga > 0.9 + 1e-6) ea.avisos = ["a borda do espelho está a " + B(ga) + " m (NBR 9050 7.11: no máximo 0,90 m)"]; }
});
G({
id: "acs-acessorio", nome: "Acessório do sanitário acessível", parametros: [f("Modelo_acessorio", "texto", "papeleira", "Construção", "papeleira, saboneteira, toalheiro, cabide ou porta-objetos"), f("Largura", "comprimento", 0.15, "Dimensões"), f("Altura", "comprimento", 0.12, "Dimensões"), f("Profundidade", "comprimento", 0.08, "Dimensões"), H("Altura_montagem", 1.0, "Do piso ao centro: entre 0,80 e 1,20 m (NBR 9050 7.11)")],
descricao: "Papeleira, saboneteira, toalheiro, cabide e porta-objetos na faixa de alcance de 0,80 a 1,20 m do piso." + I, quant: "Acessório de sanitário",
tipos: [
F("papeleira", "Papeleira", { Modelo_acessorio: "papeleira", Largura: 0.14, Altura: 0.1, Profundidade: 0.09 }, k + "7.11 (altura); tamanho do produto a conferir", [63.42, "AGESUL-MS 06/2026 1301002030 (papeleira para rolão, com instalação)"]),
F("saboneteira", "Saboneteira para sabonete líquido", { Modelo_acessorio: "saboneteira", Largura: 0.11, Altura: 0.22, Profundidade: 0.1 }, k + "7.11 (altura); tamanho do produto a conferir", [63.87, "AGESUL-MS 06/2026 1301004065 (SINAPI 95547, saboneteira de 800 a 1.500 mL)"]),
F("toalheiro", "Toalheiro para papel interfolhado", { Modelo_acessorio: "toalheiro", Largura: 0.26, Altura: 0.3, Profundidade: 0.12 }, k + "7.11 (altura); tamanho do produto a conferir", [63.42, "AGESUL-MS 06/2026 1301004064 (toalheiro para papel interfolhado)"]),
F("cabide", "Cabide", { Modelo_acessorio: "cabide", Largura: 0.05, Altura: 0.07, Profundidade: 0.06 }, k + "7.11 (altura); tamanho do produto a conferir", [92.2, "IOPES-ES 05/2026 170524 (cabide simples cromado)"]),
F("porta-objetos", "Porta-objetos", { Modelo_acessorio: "porta-objetos", Largura: 0.3, Altura: 0.03, Profundidade: 0.12, Altura_montagem: 0.9 }, k + "7.11 (altura); tamanho do produto a conferir", null)
],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Altura, ia = fa.Profundidade, ja = A(fa.Altura_montagem, 1), ka = ja - ha / 2, la = fa.Modelo_acessorio;
if (ja < 0.8 - 1e-6 || ja > 1.2 + 1e-6) ea.avisos = ["acessório a " + B(ja) + " m do piso (NBR 9050 7.11: de 0,80 a 1,20 m)"];
if (la === "cabide") { ea.caixaR(r, 0, ka, 0.004, ga, ha, 0.008, 0.003, { k: 1 }); J(ea, r, [[0, ka + ha * 0.7, 0.008], [0, ka + ha * 0.35, ia * 0.6], [0, ka + ha * 0.42, ia - 0.008], [0, ka + ha * 0.8, ia - 0.006]], 0.006, { seg: 10, suave: 5 }); return; }
if (la === "papeleira") { [-1, 1].forEach(function (ma) { ea.caixaR(r, ma * (ga / 2 - 0.004), ka + ha * 0.2, ia * 0.45, 0.006, ha * 0.55, ia * 0.9, 0.002, { k: 1 }); }); ea.caixaR(r, 0, ka + ha * 0.85, ia * 0.5, ga, 0.006, ia, 0.002, { k: 1 }); ea.caixa(r, 0, ka, 0.003, ga * 0.8, ha, 0.006); ea.cilH(x, 0, ka + ha * 0.45, ia * 0.5, ia * 0.44, ga - 0.02, "x", { seg: 26 }); ea.cilH(q, 0, ka + ha * 0.45, ia * 0.5, 0.012, ga - 0.012, "x", { seg: 14 }); return; }
if (la === "porta-objetos") { ea.caixaR(s, 0, ka, ia / 2, ga, 0.006, ia, 0.003, { k: 1 }); ea.caixa(s, 0, ka, 0.003, ga, ha * 1.6, 0.006); J(ea, s, [[-ga / 2 + 0.008, ka + 0.03, 0.004], [-ga / 2 + 0.008, ka + 0.03, ia - 0.008], [ga / 2 - 0.008, ka + 0.03, ia - 0.008], [ga / 2 - 0.008, ka + 0.03, 0.004]], 0.004, { seg: 8 }); return; }
ea.caixaR(x, 0, ka, ia / 2, ga, ha, ia, 0.014, { k: 3 }); ea.caixaR("plástico", 0, ka + ha * 0.1, ia + 0.0005, ga * 0.3, ha * 0.26, 0.002, 0.0009, { k: 1 });
if (la === "saboneteira") ea.caixaR(r, 0, ka + 0.004, ia * 0.72, ga * 0.6, 0.016, ia * 0.6, 0.004, { k: 1 }); else ea.caixa(q, 0, ka - 0.0005, ia * 0.55, ga * 0.7, 0.002, ia * 0.35);
}
});
G({
id: "acs-banco", nome: "Banco articulado do boxe (NBR 9050)", moveis: false, parametros: [f("Largura", "comprimento", 0.7, "Dimensões", "Ao longo da parede (NBR 9050 7.12: 0,70 m)"), f("Profundidade", "comprimento", 0.45, "Dimensões", "Da parede para fora (NBR 9050 7.12: 0,45 m)"), f("Aberto_uso", "simnao", true, "Construção", "Sim = baixado para uso; não = levantado na parede", "instancia"), H("Altura_assento", 0.46, "Do piso ao assento: 0,46 m (NBR 9050 7.12)")],
descricao: "Banco articulado de 0,70 × 0,45 m, com o assento a 0,46 m do piso, para o boxe acessível." + I, quant: "Banco articulado para PCD",
tipos: [F("inox", "Aço inox, 0,70 × 0,45 m (SINAPI 100875)", {}, k + "7.12", null, ["100875", "SINAPI 06/2026 100875 — BANCO ARTICULADO, EM AÇO INOX, PARA PCD, FIXADO NA PAREDE - FORNECIMENTO E INSTALAÇÃO"])],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Profundidade, ia = A(fa.Altura_assento, 0.46), ja;
if (fa.Aberto_uso === false || fa.Aberto_uso === 0) { ea.caixaR(x, 0, ia, 0.05, ga, ha - 0.05, 0.02, 0.008, { k: 2 }); ea.cilH(s, 0, ia, 0.03, 0.014, ga, "x", { seg: 14 }); return; }
J(ea, s, [[-ga / 2 + 0.016, ia - 0.03, 0.01], [-ga / 2 + 0.016, ia - 0.03, ha - 0.016], [ga / 2 - 0.016, ia - 0.03, ha - 0.016], [ga / 2 - 0.016, ia - 0.03, 0.01]], 0.014, { seg: 12 });
for (ja = 0; ja < 5; ja++) ea.caixaR(x, 0, ia - 0.016, 0.055 + ja * (ha - 0.08) / 4.6, ga - 0.012, 0.016, (ha - 0.08) / 5.6, 0.005, { k: 2 });
[-1, 1].forEach(function (ka) { J(ea, s, [[ka * (ga / 2 - 0.06), ia - 0.03, ha - 0.05], [ka * (ga / 2 - 0.06), 0.012, ha - 0.05]], 0.011, { seg: 12 }); ea.cil(v, ka * (ga / 2 - 0.06), 0, ha - 0.05, 0.016, 0.02, { seg: 14 }); ea.caixaR(s, ka * (ga / 2 - 0.016), ia - 0.09, 0.004, 0.06, 0.12, 0.008, 0.003, { k: 1 }); });
}
});
G({
id: "acs-ducha", nome: "Chuveiro com ducha manual (boxe acessível)", parametros: [f("Altura_haste", "comprimento", 0.75, "Dimensões", "Comprimento da haste deslizante"), H("Altura_montagem", 1.0, "Do piso ao registro (NBR 9050 4.6: comandos de 0,80 a 1,20 m)"), f("Altura_chuveiro", "comprimento", 2.1, "Restrições", "Do piso ao chuveiro fixo", "instancia")],
descricao: "Chuveiro fixo com desviador e ducha manual em haste deslizante, para o banho sentado." + I, quant: "Chuveiro com desviador e ducha manual",
tipos: [F("ducha", "Com desviador e haste", {}, null, [1125.49, "AGESUL-MS 06/2026 2401001022 (ducha manual com desviador); IOPES-ES 05/2026 170357 R$ 866,56"])],
gerar: function (ea, fa) {
var ga = A(fa.Altura_montagem, 1), ha = A(fa.Altura_chuveiro, 2.1), ia = fa.Altura_haste; ea.cilH(r, 0, ga, 0.004, 0.035, 0.008, "z", { seg: 22 }); ea.cilH(r, 0, ga, 0.03, 0.018, 0.05, "z", { seg: 16 }); ea.caixaR(r, 0.03, ga - 0.008, 0.055, 0.1, 0.014, 0.014, 0.004, { k: 1 });
J(ea, r, [[0.14, ga + 0.12, 0.05], [0.14, ga + 0.12 + ia, 0.05]], 0.011, { seg: 12 }); [0.02, ia - 0.02].forEach(function (ja) { ea.cilH(r, 0.14, ga + 0.12 + ja, 0.022, 0.012, 0.044, "z", { seg: 12 }); });
J(ea, r, [[0.14, ga + 0.35, 0.075], [0.14, ga + 0.52, 0.12]], [0.012, 0.016], { seg: 12 }); ea.cil(r, 0.14, ga + 0.53, 0.135, 0.045, 0.02, { seg: 22, rotX: 65 });
J(ea, "metal cromado acetinado", [[0.02, ga - 0.03, 0.045], [0.06, ga - 0.32, 0.07], [0.17, ga - 0.3, 0.09], [0.16, ga + 0.1, 0.09], [0.14, ga + 0.35, 0.075]], 0.006, { seg: 8, suave: 8 });
J(ea, r, [[0, ha + 0.06, 0.004], [0, ha + 0.06, 0.2], [0, ha + 0.03, 0.24]], 0.01, { seg: 12 }); ea.cil(r, 0, ha, 0.245, 0.075, 0.03, { r2: 0.02, seg: 26 });
}
});
G({
id: "acs-porta-ferragem", nome: "Ferragem da porta acessível (puxador e chapa)", parametros: [f("Largura_folha", "comprimento", 0.9, "Dimensões", "Largura da folha da porta"), f("Puxador", "comprimento", 0.4, "Dimensões", "Comprimento do puxador horizontal: no mínimo 0,40 m (NBR 9050 4.6.6.3)"), f("Altura_chapa", "comprimento", 0.4, "Dimensões", "Chapa de proteção até 0,40 m do piso (NBR 9050 6.11.2.6); 0 = sem chapa"), f("Mao", "inteiro", 1, "Construção", "1 = dobradiça à esquerda de quem olha; -1 = à direita", "instancia"), H("Altura_montagem", 0.95, "Do piso ao puxador: 0,80 a 1,10 m (NBR 9050 4.6.6)")],
descricao: "Puxador horizontal de no mínimo 0,40 m e chapa de proteção contra batida, no lado oposto à abertura da folha. A porta continua sendo a do projeto. Origem no piso, na face da folha, no centro da largura.", quant: "Puxador para PCD, fixado na porta",
tipos: [F("puxador-chapa", "Puxador de 40 cm e chapa de 40 cm (SINAPI 100874, só o puxador)", {}, k + "4.6.6.3, 6.11.2.6 e 6.11.2.7", null, ["100874", "SINAPI 06/2026 100874 — PUXADOR PARA PCD, FIXADO NA PORTA - FORNECIMENTO E INSTALAÇÃO (a chapa de proteção não tem composição lida: orçar à parte)"]), F("puxador", "Só o puxador de 40 cm (SINAPI 100874)", { Altura_chapa: 0 }, k + "4.6.6.3 e 6.11.2.7", null, ["100874", "SINAPI 06/2026 100874 — PUXADOR PARA PCD, FIXADO NA PORTA - FORNECIMENTO E INSTALAÇÃO"])],
gerar: function (ea, fa) {
var ga = fa.Largura_folha, ha = fa.Puxador, ia = A(fa.Altura_montagem, 0.95), ja = A(fa.Mao, 1) < 0 ? -1 : 1, ka = -ja * (ga / 2 - 0.1 - ha / 2), la = 0.0155;
J(ea, s, [[ka - ha / 2, ia, 0.002], [ka - ha / 2, ia, 0.05], [ka - ha / 2 + 0.02, ia, 0.0555 + la * 0], [ka + ha / 2 - 0.02, ia, 0.0555], [ka + ha / 2, ia, 0.05], [ka + ha / 2, ia, 0.002]], la, { seg: 14, reto: true }); [-1, 1].forEach(function (ma) { ea.cilH(s, ka + ma * ha / 2, ia, 0.003, 0.03, 0.005, "z", { seg: 20 }); });
if (fa.Altura_chapa > 0) ea.caixa(s, 0, 0.01, 0.0008, ga - 0.03, fa.Altura_chapa - 0.01, 0.0016);
if (ha < 0.4 - 1e-6) ea.avisos = ["puxador de " + B(ha) + " m (NBR 9050 4.6.6.3: no mínimo 0,40 m)"];
}
});
G({
id: "acs-placa", nome: "Placa de acessibilidade", parametros: [f("Modelo_placa", "texto", "sia", "Sinalização", "sia, tatil, pavimento ou mapa"), f("Texto", "texto", "", "Sinalização", "Texto em relevo da placa tátil", "instancia"), f("Largura", "comprimento", 0.2, "Dimensões"), f("Altura", "comprimento", 0.2, "Dimensões"), H("Altura_base", 1.4, "Do piso à base da placa. A altura da seção 5 da NBR 9050 não foi lida: conferir")],
descricao: "Símbolo Internacional de Acesso para a porta, placa com texto em relevo e Braille para a parede ao lado da maçaneta, placa de pavimento e mapa tátil." + I, quant: "Placa de sinalização de acessibilidade",
avisos: ["Altura de instalação da placa tátil (seção 5 da NBR 9050) não lida: conferir antes de executar.", "O Braille sai letra por letra do texto da placa. A distância entre pontos segue o que o fabricante da placa usar: conferir na compra."],
tipos: [
F("sia-20", "Símbolo Internacional de Acesso, 20 × 20 cm", { Modelo_placa: "sia" }, k + "5.5.2.2 (mínimo 15 × 15 cm); altura a conferir", [44.89, "AGESUL-MS 06/2026 1401000173 (placa de sinalização)"]),
F("tatil", "Placa tátil com Braille", { Modelo_placa: "tatil", Largura: 0.2, Altura: 0.1, Texto: "SANITÁRIO" }, null, [86.22, "SEINFRA-CE 028.1 C4648 (placa com Braille)"]),
F("mapa", "Mapa tátil em pedestal", { Modelo_placa: "mapa", Largura: 0.6, Altura: 0.4, Altura_base: 0.9 }, null, [984.57, "SEINFRA-CE 028.1 I8635 (placa em acrílico 60 × 40 cm com Braille e alto relevo, sem o pedestal)"])
],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Altura, ia = A(fa.Altura_base, 1.4), ja, ka;
if (fa.Modelo_placa === "sia") { W(ea, -ga / 2, ia, 0, ga); return; }
if (fa.Modelo_placa === "mapa") {
ea.cil(s, 0, 0, 0.3, 0.16, 0.012, { seg: 30 }); ea.cil(s, 0, 0.01, 0.3, 0.03, ia - 0.05, { seg: 18 });
ea.empilhar(0, ia, 0.3, 0); ea.caixaR(n, 0, 0, 0, ga, 0.02, ha, 0.006, { k: 2, rotX: 20 }); ea.desempilhar();
var la = 20 * h / 180, ma = function (na) { var oa = (na[1] - 0.5) * ha, pa = 0.0208; return [(na[0] - 0.5) * ga, ia + pa * Math.cos(la) + oa * Math.sin(la), 0.3 + pa * Math.sin(la) - oa * Math.cos(la)]; };
function rt(na, oa, pa, qa) { return [[na, oa], [pa, oa], [pa, qa], [na, qa]]; }
T(ea, o, [rt(0.08, 0.12, 0.92, 0.15), rt(0.08, 0.85, 0.92, 0.88), rt(0.08, 0.15, 0.1, 0.85), rt(0.9, 0.15, 0.92, 0.85), rt(0.4, 0.15, 0.42, 0.6), rt(0.1, 0.58, 0.3, 0.6), rt(0.62, 0.4, 0.9, 0.42), rt(0.62, 0.55, 0.64, 0.85)], ma); return;
}
ea.caixaR(n, 0, ia, 0.0025, ga, ha, 0.005, 0.002, { k: 1 }); X(ea, o, 0, ia + ha * 0.5, 0.0058, Math.min(0.032, ha * 0.32), String(fa.Texto || "SANITÁRIO").toUpperCase(), ga * 0.86);
_(ea, String(fa.Texto || "SANITÁRIO"), 0, ia + ha * 0.2, 0.0052, Math.min(1, ga * 0.86 / (String(fa.Texto || "SANITÁRIO").length * 0.0066)));
}
});
G({
id: "acs-piso-tatil", nome: "Piso tátil (NBR 16537)", centro: true, unidade: "m2", quantidade: "Comprimento * Largura", parametros: [f("Tipo_piso", "texto", "alerta", "Construção", "alerta ou direcional"), f("Comprimento", "comprimento", 1.2, "Dimensões", "Ao longo da faixa", "instancia"), f("Largura", "comprimento", 0.25, "Dimensões", "Largura da faixa: alerta de 0,25 a 0,60 m; direcional de 0,25 a 0,40 m", "instancia"), f("Espessura", "comprimento", 0.004, "Dimensões", "Altura do relevo: 3 a 5 mm"), f("Cor_piso", "material", "piso tátil amarelo", "Materiais", "Diferença de luminância de no mínimo 30 pontos para o piso ao lado (NBR 16537 5.6.1)")],
descricao: "Faixa de piso tátil de alerta (relevo em pontos) ou direcional (relevo em barras). Alerta no começo e no fim de escada e de rampa com 5 % ou mais. Origem no piso, no centro da faixa.", quant: "Piso podotátil",
tipos: [F("alerta", "De alerta (SINAPI 104658)", { Tipo_piso: "alerta" }, l + "Tabela 1, 5.6 e 6.4", null, ["104658", "SINAPI 06/2026 104658 — PISO PODOTÁTIL DE CONCRETO"]), F("direcional", "Direcional (SINAPI 104658)", { Tipo_piso: "direcional" }, l + "Tabela 3 e 7.3", null, ["104658", "SINAPI 06/2026 104658 — PISO PODOTÁTIL DE CONCRETO"])],
gerar: function (ea, fa) {
var ga = Math.max(0.1, A(fa.Comprimento, 1.2)), ha = Math.max(0.1, A(fa.Largura, 0.25)), ia = fa.Espessura, ja = fa.Cor_piso || "piso tátil amarelo", ka = fa.Tipo_piso === "direcional", la, ma, na = 0.002; ea.caixa(ja, 0, 0, 0, ga, na, ha);
if (ka) { var oa = Math.max(1, Math.round(ha / 0.083)), pa = ha / oa; for (la = 0; la < oa; la++) ea.tronco(ja, 0, na, -ha / 2 + (la + 0.5) * pa, ga - 0.01, 0.03, ga - 0.02, 0.025, ia); }
else {
var qa = 0.05; while ((ga / qa) * (ha / qa) > 400) qa *= 2; var ra = Math.max(1, Math.round(ga / qa)), sa = Math.max(1, Math.round(ha / qa)); for (la = 0; la < ra; la++) for (ma = 0; ma < sa; ma++) ea.cil(ja, -ga / 2 + (la + 0.5) * ga / ra, na, -ha / 2 + (ma + 0.5) * ha / sa, 0.0125, ia, { r2: 0.008, seg: 8 });
}
if (ha < 0.25 - 1e-6 || ha > (ka ? 0.4 : 0.6) + 1e-6) ea.avisos = ["faixa tátil de " + B(ha) + " m de largura (NBR 16537: " + (ka ? "0,25 a 0,40" : "0,25 a 0,60") + " m)"];
}
});
G({
id: "acs-vaga", nome: "Vaga acessível com faixa de embarque", centro: true, parametros: [f("Largura", "comprimento", 2.4, "Dimensões", "Largura da vaga: no mínimo 2,40 m (perpendicular)", "instancia"), f("Comprimento", "comprimento", 5, "Dimensões", "Comprimento da vaga: no mínimo 5,00 m", "instancia"), f("Faixa", "comprimento", 1.2, "Dimensões", "Área de embarque ao lado da vaga: no mínimo 1,20 m; 0 = vaga larga sem faixa", "instancia"), f("Faixa_esquerda", "simnao", false, "Construção", "Faixa do lado esquerdo de quem entra", "instancia"), f("Linha", "comprimento", 0.1, "Dimensões", "Largura da linha branca: 0,10 a 0,20 m"), f("Simbolo_lado", "comprimento", 1, "Dimensões", "Lado do símbolo no piso: mínimo 0,80 m, recomendado 1,00 m")],
descricao: "Pintura da vaga reservada para pessoa com deficiência, com o símbolo no piso e a área zebrada de embarque. Origem no piso, no centro da vaga (sem a faixa); a entrada fica na frente.", quant: "Pintura de vaga acessível",
tipos: [F("perpendicular", "Perpendicular, 2,40 × 5,00 m com faixa de 1,20 m", {}, m + "itens 1.1 a 1.3 e 3.2.1 (figuras 13 e 14)", null), F("larga", "Perpendicular sem faixa, 3,60 × 5,00 m", { Largura: 3.6, Faixa: 0 }, m + "item 3.2.1 (figura 14)", null), F("paralela", "Paralela à rua, 2,20 × 5,00 m com faixa de 1,20 m", { Largura: 2.2 }, m + "item 3.1 (figuras 11 e 12)", null)],
gerar: function (ea, fa) {
var ga = A(fa.Largura, 2.4), ha = A(fa.Comprimento, 5), ia = A(fa.Faixa, 1.2), ja = fa.Linha, ka = fa.Faixa_esquerda ? -1 : 1, la = 0.003, ma = fa.Simbolo_lado, na;
[-1, 1].forEach(function (Aa) { ea.caixa(o, Aa * (ga / 2 - ja / 2), 0, 0, ja, la, ha); }); ea.caixa(o, 0, 0, -ha / 2 + ja / 2, ga - 2 * ja, la, ja); W(ea, -ma / 2, ha / 2 - 0.55, 0.001, ma, true);
if (ia > 0) {
var oa = ka * (ga / 2), pa = ka * (ga / 2 + ia), qa = Math.min(oa, pa), ra = Math.max(oa, pa), sa = Math.ceil((ha + ia) / 0.6), ta = []; ea.caixa(o, pa - ka * ja / 2, 0, 0, ja, la, ha); [-1, 1].forEach(function (Aa) { ea.caixa(o, (qa + ra) / 2 - ka * ja / 2, 0, Aa * (ha / 2 - ja / 2), ia - ja, la, ja); });
for (na = 0; na < sa; na++) { var ua = -ha / 2 + na * 0.6, va = 0.14, wa = [[qa, ua], [ra, ua - ia], [ra, ua - ia + va], [qa, ua + va]], xa = -ha / 2 + ja, ya = ha / 2 - ja; wa = ca(ca(wa, xa, 1), ya, -1); if (wa.length > 2) ta.push(wa.map(function (Aa) { return [Aa[0], -Aa[1]]; })); }
T(ea, o, ta, function (Aa) { return [Aa[0], la, -Aa[1]]; });
}
var za = []; if (ia === 0 && ga < 3.6 - 1e-6) za.push("vaga sem faixa com " + B(ga) + " m de largura (Contran 965/2022: 3,60 m)"); if (ga < 2.2 - 1e-6 || ha < 5 - 1e-6) za.push("vaga de " + B(ga) + " × " + B(ha) + " m abaixo do mínimo da Contran 965/2022"); if (ia > 0 && ia < 1.2 - 1e-6) za.push("faixa de embarque de " + B(ia) + " m (mínimo 1,20 m)"); if (za.length) ea.avisos = za;
}
});
function ca(ea, fa, ga) { var ha = [], ia; for (ia = 0; ia < ea.length; ia++) { var ja = ea[ia], ka = ea[(ia + 1) % ea.length], la = (ja[1] - fa) * ga, ma = (ka[1] - fa) * ga; if (la >= 0) ha.push(ja); if (la * ma < 0) { var na = la / (la - ma); ha.push([ja[0] + (ka[0] - ja[0]) * na, fa]); } } return ha; }
G({
id: "acs-rebaixo", nome: "Rebaixo de calçada para travessia", centro: true, parametros: [f("Largura", "comprimento", 1.5, "Dimensões", "Largura da rampa"), f("Altura", "comprimento", 0.15, "Dimensões", "Altura da calçada sobre a rua"), f("Inclinacao", "numero", 8.33, "Dimensões", "Inclinação da rampa em %: no máximo 8,33"), f("Aba", "comprimento", 1.5, "Dimensões", "Largura de cada aba lateral")],
descricao: "Rampa na calçada com abas laterais e piso tátil de alerta. O recuo sai da altura e da inclinação. Origem no nível da rua, no meio-fio, no centro da largura; a rua fica na frente.", quant: "Rampa de acessibilidade em calçada",
avisos: ["A folga livre da calçada atrás da rampa e a inclinação da aba (item 6.12 da NBR 9050) não foram lidas: conferir."],
tipos: [F("150", "Largura de 1,50 m", {}, null, [1346.48, "SINAPI-MG 06/2026 105001 (rampa de acessibilidade a 8,33 %, por metro) como teto provisório", "composição de rampa em calçada é por unidade com outra largura: cotar"])],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Altura, ia = Math.max(1, A(fa.Inclinacao, 8.33)) / 100, ja = ha / ia, ka = fa.Aba, la = [[-ga / 2, 0, 0], [ga / 2, 0, 0], [ga / 2, ha, -ja], [-ga / 2, ha, -ja], [-ga / 2 - ka, ha, 0], [ga / 2 + ka, ha, 0], [-ga / 2, 0, -ja], [ga / 2, 0, -ja], [-ga / 2 - ka, 0, 0], [ga / 2 + ka, 0, 0]];
function ma(pa, qa) { var ra = []; pa.forEach(function (sa) { ra.push(la[sa][0], la[sa][1], la[sa][2]); }); ea._add(u, ra, qa, {}); }
ma([0, 1, 7, 6, 3, 2], [0, 1, 5, 0, 5, 4, 0, 3, 2, 0, 2, 1, 1, 2, 5, 0, 4, 3, 3, 4, 5, 3, 5, 2]);
ma([0, 4, 3, 8, 6], [0, 2, 1, 0, 1, 3, 3, 1, 2, 3, 2, 4, 0, 4, 2, 0, 3, 4]); ma([1, 5, 2, 9, 7], [0, 1, 2, 0, 3, 1, 3, 2, 1, 3, 4, 2, 0, 2, 4, 0, 4, 3]);
var na = Math.atan(ia) * 180 / h, oa = -0.45; ea.empilhar(0, -oa * ia + 0.002, oa, 0); ea.caixa("piso tátil amarelo", 0, 0, 0, ga, 0.006, 0.4, { rotX: na }); ea.desempilhar(); fa.Recuo = ja;
if (A(fa.Inclinacao, 8.33) > 8.33 + 1e-6) ea.avisos = ["rebaixo com " + B(fa.Inclinacao) + " % (máximo 8,33 %)"];
}
});
G({
id: "acs-resgate", nome: "Área de resgate para cadeira de rodas", centro: true, parametros: [f("Largura", "comprimento", 0.8, "Dimensões", "0,80 m (módulo de referência)"), f("Comprimento", "comprimento", 1.2, "Dimensões", "1,20 m (módulo de referência)")],
descricao: "Demarcação azul no piso com o Símbolo Internacional de Acesso, para a espera protegida do resgate. Origem no piso, no centro.", quant: "Demarcação de área de resgate", tipos: [F("mr", "0,80 × 1,20 m", {}, "CBMMG IT 08 5.13; " + k + "6.4.2", null)],
gerar: function (ea, fa) { var ga = fa.Largura, ha = fa.Comprimento, ia = 0.05; [-1, 1].forEach(function (ja) { ea.caixa(n, ja * (ga / 2 - ia / 2), 0, 0, ia, 0.003, ha); ea.caixa(n, 0, 0, ja * (ha / 2 - ia / 2), ga - 2 * ia, 0.003, ia); }); W(ea, -0.2, 0.2, 0.001, 0.4, true); }
});
G({
id: "acs-balcao", nome: "Balcão de atendimento com parte acessível", parametros: [f("Comprimento", "comprimento", 2.4, "Dimensões"), f("Comprimento_acessivel", "comprimento", 0.9, "Dimensões", "Trecho baixo"), f("Profundidade", "comprimento", 0.6, "Dimensões"), f("Altura_alta", "comprimento", 1.05, "Dimensões"), f("Altura_acessivel", "comprimento", 0.8, "Dimensões", "Tampo do trecho baixo"), f("Livre_inferior", "comprimento", 0.73, "Dimensões", "Vão livre para os joelhos"), f("Cor_corpo", "material", "madeira freijo", "Materiais"), f("Cor_tampo", "material", "quartzo branco", "Materiais")],
descricao: "Balcão com um trecho baixo e vão livre embaixo para a aproximação de frente. O público fica na frente." + I, quant: "Balcão de atendimento acessível", avisos: ["Medidas do balcão (seção 9 da NBR 9050) não lidas: conferir."], tipos: [F("240", "2,40 m com 0,90 m acessível", {}, null, null)],
gerar: function (ea, fa) {
var ga = fa.Comprimento, ha = fa.Comprimento_acessivel, ia = fa.Profundidade, ja = fa.Altura_alta, ka = fa.Altura_acessivel, la = Math.min(0.05, ka - fa.Livre_inferior), ma = -ga / 2, na = ga / 2 - ha;
ea.caixa(fa.Cor_corpo, (ma + na) / 2, 0.08, ia / 2, na - ma, ja - 0.12, ia - 0.04); ea.caixa(q, (ma + na) / 2, 0, ia / 2, na - ma - 0.06, 0.08, ia - 0.12); ea.caixaR(fa.Cor_tampo, (ma + na) / 2, ja - 0.04, ia / 2, na - ma + 0.02, 0.04, ia + 0.02, 0.006, { k: 2 });
ea.caixaR(fa.Cor_tampo, na + ha / 2 + 0.01, ka - la, ia / 2, ha, la, ia + 0.02, 0.006, { k: 2 }); ea.caixa(fa.Cor_corpo, ga / 2 - 0.0125 + 0.01, 0, ia / 2, 0.025, ka - la, ia - 0.04); ea.caixa(fa.Cor_corpo, na + ha / 2, 0.08, 0.02, ha - 0.04, ka - la - 0.08, 0.02); W(ea, na + ha / 2 - 0.075, ka - la - 0.25, 0.031, 0.15);
}
});
G({
id: "acs-bebedouro", nome: "Bebedouro acessível com duas bicas", parametros: [f("Largura", "comprimento", 0.7, "Dimensões"), f("Profundidade", "comprimento", 0.38, "Dimensões"), f("Altura_bica_baixa", "comprimento", 0.9, "Dimensões", "Bica para a pessoa sentada"), f("Altura_bica_alta", "comprimento", 1.05, "Dimensões", "Bica para a pessoa em pé"), f("Livre_inferior", "comprimento", 0.73, "Dimensões", "Vão livre embaixo da bica baixa")],
descricao: "Bebedouro de parede com duas alturas de bica e vão livre embaixo da mais baixa." + I, quant: "Bebedouro acessível", avisos: ["Alturas do bebedouro (seção 8 da NBR 9050) não lidas: conferir."], tipos: [F("duplo", "Duas bicas, aço inox", {}, null, [3389.02, "IOPES-ES 05/2026 170562 (bebedouro para acessibilidade)"])],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Profundidade; [[-1, fa.Altura_bica_alta], [1, fa.Altura_bica_baixa]].forEach(function (ia) {
var ja = ia[0] * ga / 4, ka = ia[1], la = ia[0] > 0 ? Math.min(fa.Livre_inferior, ka - 0.14) : ka - 0.32; ea.caixaR(s, ja, la, ha / 2, ga / 2 - 0.008, ka - 0.03 - la, ha, 0.02, { k: 3 }); ea.torno("metal cromado acetinado", ja, ka - 0.0295, ha * 0.52, [[0.004, 0], [0.09, 0.0008], [0.115, 0.003]], { seg: 28, aberto: true }); J(ea, r, [[ja - 0.08, ka - 0.035, ha * 0.3], [ja - 0.08, ka - 0.005, ha * 0.34], [ja - 0.066, ka, ha * 0.4]], 0.008, { seg: 10, suave: 4 }); ea.caixaR(q, ja, ka - 0.1, ha + 0.004, 0.09, 0.03, 0.01, 0.004, { k: 1 });
});
W(ea, ga / 4 - 0.05, fa.Livre_inferior + 0.01, ha + 0.001, 0.05);
}
});
G({
id: "acs-plataforma", nome: "Plataforma elevatória e elevador acessível (cabine)", centro: true, moveis: true, parametros: [f("Modelo_cabine", "texto", "plataforma", "Construção", "plataforma ou elevador"), f("Largura", "comprimento", 0.8, "Dimensões", "Largura interna da cabine"), f("Comprimento", "comprimento", 1.4, "Dimensões", "Comprimento interno da cabine"),
f("Largura_caixa", "comprimento", 1.34, "Dimensões", "Largura da caixa (torre)"), f("Comprimento_caixa", "comprimento", 1.62, "Dimensões", "Comprimento da caixa (torre)"), f("Largura_porta", "comprimento", 0.8, "Dimensões", "Vão livre da porta"), f("Altura_porta", "comprimento", 2, "Dimensões"),
f("Percurso", "comprimento", 3, "Dimensões", "Altura vencida, do piso de baixo ao de cima", "instancia"), f("Ultima_parada", "comprimento", 2.2, "Dimensões", "Altura livre na última parada"), f("Altura_cabine", "comprimento", 2.2, "Dimensões", "Altura da cabine do elevador")],
descricao: "Plataforma elevatória vertical em torre de vidro, com porta em cada parada, cabine com piso antiderrapante, corrimão e comando; ou cabine de elevador. Origem no piso de baixo, no centro; as portas ficam na frente.", quant: "Plataforma elevatória vertical",
avisos: ["Medidas do modelo de catálogo. A NBR ISO 9386-1 e a NBR NM 313 não foram lidas: confirmar poço, casa de máquinas e carga com o fabricante."], tipos: [F("plataforma", "Plataforma em torre de vidro, cabine de 0,80 × 1,40 m", {}, E("easy"), [37000, "SCO-RJ 09/2026 AP 19.05.0200 (plataforma de transporte vertical, percurso de 3,17 m, 230 kg)"]), F("elevador", "Cabine de elevador de 1,10 × 1,40 m", { Modelo_cabine: "elevador", Largura: 1.1, Largura_caixa: 1.2, Comprimento_caixa: 1.5 }, null, null)],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Comprimento, ia = fa.Altura_cabine, ja = 0.05, ka = fa.Modelo_cabine === "elevador", la = Math.max(ga + 0.1, fa.Largura_caixa), ma = Math.max(ha + 0.1, fa.Comprimento_caixa), na = A(fa.Percurso, 3), oa = na + A(fa.Ultima_parada, 2.2), pa = ma / 2 - 0.08 - ha / 2, qa = ka ? 0 : la / 2 - 0.1 - ga / 2;
function ra(ua, va) { ea.caixaR("metal preto", ua, va, pa + 0.05, 0.02, 0.28, 0.12, 0.004, { k: 1 }); [0.05, 0.12, 0.19].forEach(function (wa, xa) { ea.cilH(xa === 0 ? p : r, ua - 0.012, va + wa, pa + 0.05, 0.016, 0.006, "x", { seg: 18 }); }); }
if (ka) {
ea.caixaR(v, 0, 0.02, 0, ga, 0.05, ha, 0.006, { k: 1 }); [-1, 1].forEach(function (ua) { [-1, 1].forEach(function (va) { ea.caixa(s, ua * (ga / 2 + ja / 2), 0, va * (ha / 2 + ja / 2), ja, ia, ja); }); ea.caixa(s, ua * (ga / 2 + ja / 2), 0.06, 0, 0.012, ia - 0.1, ha); });
ea.caixa("espelho", 0, 0.06, -ha / 2 - ja / 2, ga, ia - 0.1, 0.012); ea.caixa(s, 0, ia, 0, ga + 2 * ja, 0.04, ha + 2 * ja); pa = 0;
J(ea, s, [[-ga / 2 + 0.012, 0.9, -ha / 2 + 0.2], [-ga / 2 + 0.05, 0.9, -ha / 2 + 0.22], [-ga / 2 + 0.05, 0.9, ha / 2 - 0.22], [-ga / 2 + 0.012, 0.9, ha / 2 - 0.2]], 0.018, { seg: 14 }); ra(ga / 2 - 0.012, 0.9); return;
}
var sa = [0, na], ta = [0.05, na - 0.12, na + 1.05, oa - 0.06].filter(function (ua, va, wa) { return va === 0 || ua > wa[va - 1] + 0.3; });
[-1, 1].forEach(function (ua) { [-1, 1].forEach(function (va) { ea.caixa(s, ua * (la / 2 - ja / 2), 0, va * (ma / 2 - ja / 2), ja, oa, ja); }); ea.caixa(w, ua * (la / 2 - ja / 2), 0.06, 0, 0.01, oa - 0.1, ma - 2 * ja); ta.forEach(function (va) { ea.caixa(s, ua * (la / 2 - ja / 2), va, 0, ja, 0.06, ma - 2 * ja); }); });
ea.caixa(w, 0, 0.06, -ma / 2 + ja / 2, la - 2 * ja, oa - 0.1, 0.01); ta.forEach(function (ua) { ea.caixa(s, 0, ua, -ma / 2 + ja / 2, la - 2 * ja, 0.06, ja); }); ea.caixa(s, 0, oa - 0.06, ma / 2 - ja / 2, la - 2 * ja, 0.06, ja); ea.caixa(s, 0, oa, 0, la, 0.03, ma);
[-0.22, 0.22].forEach(function (ua) { ea.caixaR(y, -la / 2 + 0.1, 0.02, ua, 0.05, oa - 0.1, 0.06, 0.004, { k: 1 }); }); ea.cil(s, -la / 2 + 0.11, 0.02, 0, 0.028, oa - 0.12, { seg: 16 }); ea.caixaR(x, -la / 2 + 0.13, 0.02, 0, 0.16, 0.34, 0.3, 0.01, { k: 2 });
ea.caixaR(v, qa, 0.02, pa, ga, 0.05, ha, 0.006, { k: 1 }); [-1, 1].forEach(function (ua) { ea.caixa(x, qa + ua * (ga / 2 + 0.012), 0.02, pa, 0.024, 1.12, ha); }); ea.caixa(x, qa, 0.02, pa - ha / 2 - 0.012, ga + 0.048, 1.12, 0.024); [-0.22, 0.22].forEach(function (ua) { ea.caixa(y, (qa - ga / 2 - la / 2 + 0.1) / 2, 0.08, ua, Math.max(0.05, qa - ga / 2 + la / 2 - 0.12), 0.08, 0.05); });
J(ea, s, [[qa - ga / 2 + 0.006, 0.9, pa - ha / 2 + 0.2], [qa - ga / 2 + 0.05, 0.9, pa - ha / 2 + 0.22], [qa - ga / 2 + 0.05, 0.9, pa + ha / 2 - 0.22], [qa - ga / 2 + 0.006, 0.9, pa + ha / 2 - 0.2]], 0.018, { seg: 14 }); ra(qa + ga / 2 - 0.01, 0.82);
sa.forEach(function (ua, va) {
var wa = Math.min(fa.Largura_porta, la - 0.24), xa = Math.min(fa.Altura_porta, oa - ua - 0.1), ya = ma / 2 - ja / 2, za = qa - wa / 2;
[-1, 1].forEach(function (Ca) { ea.caixa(s, qa + Ca * (wa / 2 + 0.03), ua, ya, 0.06, xa + 0.06, ja); }); ea.caixa(s, qa, ua + xa, ya, wa, 0.06, ja); var Aa = -la / 2 + ja, Ba = za - 0.06; if (Ba - Aa > 0.03) ea.caixa(w, (Aa + Ba) / 2, ua + 0.02, ya, Ba - Aa, (va ? oa : na) - ua - 0.14, 0.01);
ea.parte("porta" + (va + 1), { nome: va ? "Porta do piso de cima" : "Porta do piso de baixo", tipo: "giro", eixo: [za, ua, ma / 2], dir: [0, 1, 0], angulo: 90, sentido: -1 }, function (Ca) {
[-1, 1].forEach(function (Da) { Ca.caixa(s, qa + Da * (wa / 2 - 0.04), ua + 0.01, ya, 0.08, xa - 0.015, 0.04); }); Ca.caixa(s, qa, ua + 0.01, ya, wa - 0.16, 0.2, 0.04); Ca.caixa(s, qa, ua + xa - 0.085, ya, wa - 0.16, 0.08, 0.04); Ca.caixa(w, qa, ua + 0.21, ya, wa - 0.16, xa - 0.295, 0.01);
J(Ca, s, [[qa + wa / 2 - 0.04, ua + 0.86, ya + 0.02], [qa + wa / 2 - 0.04, ua + 0.86, ya + 0.07], [qa + wa / 2 - 0.04, ua + 1.2, ya + 0.07], [qa + wa / 2 - 0.04, ua + 1.2, ya + 0.02]], 0.012, { seg: 12 });
});
ea.caixaR("metal preto", za - 0.03, ua + 0.92, ya + 0.03, 0.045, 0.14, 0.012, 0.003, { k: 1 }); ea.cilH(r, za - 0.03, ua + 0.99, ya + 0.038, 0.013, 0.006, "z", { seg: 16 });
});
}
});
G({
id: "acs-maca", nome: "Maca de troca (fraldas)", parametros: [f("Largura", "comprimento", 0.9, "Dimensões", "Ao longo da parede"), f("Profundidade", "comprimento", 0.55, "Dimensões"), H("Altura_montagem", 0.85, "Do piso ao topo")],
descricao: "Superfície de troca de fraldas fixada na parede, para o sanitário familiar." + I, quant: "Trocador de fraldas", avisos: ["Medidas do trocador (item 7.9 da NBR 9050) não lidas: conferir."], tipos: [F("infantil", "Infantil de parede, 0,89 × 0,59 m aberto", { Largura: 0.894, Profundidade: 0.589, Altura_montagem: 0.838 }, E("koala"), null), F("adulto", "Adulto, 1,80 × 0,80 m a 0,46 m do piso", { Largura: 1.8, Profundidade: 0.8, Altura_montagem: 0.46 }, null, null)],
gerar: function (ea, fa) {
var ga = fa.Largura, ha = fa.Profundidade, ia = A(fa.Altura_montagem, 0.85), ja = "polipropileno branco";
if (ga < 1.2) {
ea.caixaR(ja, 0, ia - 0.02, 0.05, ga, 0.5, 0.1, 0.03, { k: 4 }); ea.caixaR("tecido cinza", 0, ia + 0.03, 0.101, ga - 0.12, 0.4, 0.004, 0.002, { k: 2 }); W(ea, ga * 0.2, ia + 0.24, 0.103, 0.12, false);
ea.caixaR(ja, 0, ia - 0.07, 0.09 + (ha - 0.09) / 2, ga, 0.07, ha - 0.09, 0.03, { k: 4 }); ea.caixaR(ja, 0, ia - 0.004, ha - 0.03, ga - 0.03, 0.045, 0.05, 0.02, { k: 3 }); [-1, 1].forEach(function (ka) { ea.caixaR(ja, ka * (ga / 2 - 0.03), ia - 0.004, 0.09 + (ha - 0.1) / 2, 0.05, 0.045, ha - 0.12, 0.02, { k: 3 }); });
ea.caixaR("tecido cinza", 0, ia - 0.002, 0.09 + (ha - 0.09) / 2 - 0.02, ga - 0.13, 0.008, ha - 0.2, 0.003, { k: 2 }); J(ea, q, [[-0.02, ia + 0.006, 0.12], [-0.01, ia + 0.03, ha * 0.5], [-0.02, ia + 0.008, ha - 0.06]], 0.018, { seg: 12, suave: 6, ex: [1, 0.16] }); ea.caixaR(q, -0.012, ia + 0.026, ha * 0.52, 0.05, 0.012, 0.035, 0.004);
[-1, 1].forEach(function (ka) { J(ea, r, [[ka * (ga / 2 - 0.05), ia - 0.2, 0.03], [ka * (ga / 2 - 0.05), ia - 0.07, ha * 0.55]], 0.009, { seg: 10 }); }); return;
}
ea.caixaR(ja, 0, ia - 0.07, ha / 2, ga, 0.05, ha, 0.02, { k: 3 }); ea.caixaR("tecido azul", 0, ia - 0.03, ha / 2, ga - 0.06, 0.03, ha - 0.06, 0.014, { k: 3 });
[-1, 1].forEach(function (ka) { J(ea, s, [[ka * (ga / 2 - 0.08), ia - 0.36, 0.01], [ka * (ga / 2 - 0.08), ia - 0.08, ha - 0.1]], 0.012, { seg: 10 }); ea.caixaR(s, ka * (ga / 2 - 0.08), ia - 0.4, 0.004, 0.05, 0.34, 0.008, 0.003, { k: 1 }); });
}
});
c.registrar();
var da = { IDS: i, MATERIAIS: z, DATA_PRECO: g, siaPolis: V, celas: Z };
a.FamiliasAcs = da;
if (typeof module !== "undefined" && module.exports) module.exports = da;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
