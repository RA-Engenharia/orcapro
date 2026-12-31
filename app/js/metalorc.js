/*RA:6f0adda2bc9bc656c5bb8fd8353bf8ee:29b669d73d4540efa17c8cc5537702d2*/
(function (a) {
"use strict";
function b(sa, ta) {
if (a[sa]) return a[sa];
if (typeof require === "function") { try { return require(ta); } catch (ua) {} }
return null;
}
function c() { return b("BimMetalFab", "./metalfab.js"); }
function d() { return b("BimMetalPintura", "./metalpintura.js"); }
function e() { return b("BimMetalAcab", "./metalacab.js"); }
function f() { return b("BimPeso", "./bimpeso.js"); }
function g() { return b("BimMetalNorma", "./metalnorma.js"); }
function h() { return b("PerfisAco", "./perfisaco.js"); }
function i() { return b("IcarCatalogo", "./icarcatalogo.js"); }
function j() { return b("IcarPlano", "./icarplano.js"); }
function k(sa, ta) { if (sa == null || sa === "") return ta; var ua = Number(String(sa).replace(",", ".")); return isFinite(ua) ? ua : ta; }
function l(sa) { return Array.isArray(sa) ? sa : []; }
function m(sa) { return sa == null ? "" : String(sa); }
function n(sa) { return Math.round((k(sa, 0) + 1e-9) * 100) / 100; }
function o(sa) { return Math.round(k(sa, 0) * 1000) / 1000; }
function p(sa) { return Math.round(k(sa, 0) * 10000) / 10000; }
function q(sa) { return Math.floor(k(sa, 0) * 100 + 1e-7) / 100; }
function r(sa, ta) { ta = ta == null ? 2 : ta; var ua = (Math.round(k(sa, 0) * Math.pow(10, ta)) / Math.pow(10, ta)).toFixed(ta), va = ua.charAt(0) === "-"; if (va) ua = ua.slice(1); var wa = ua.split("."); return (va ? "-" : "") + wa[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".") + (wa[1] ? "," + wa[1] : ""); }
function s(sa) { return m(sa).normalize ? m(sa).normalize("NFD").replace(/[̀-ͯ]/g, "") : m(sa); }
var t = "2026-10-21T12:00:00.000Z";
var u = "SICRO/DNIT ES 04/2026 (relatório analítico, data/sicro-ES-analitico.json)";
var v = "SINAPI MG 06/2026 não desonerada (data/sinapi-MG-2026-06.json e analítico)";
function w(sa, ta, ua, va, wa, xa, ya) {
var za = { codigo: sa, descricao: ta, unidade: ua, custoUnitario: va, custoMO: wa === "MO" ? va : 0, custoMAT: wa === "MAT" ? va : 0, custoEQ: wa === "EQ" ? va : 0,
tipoItem: "insumo", origem: "PROPRIA", categoria: wa, criadoEm: t, atualizadoEm: t, criadoPor: "RA Engenharia — " + xa };
if (ya) za.provisorio = ya;
return za;
}
var x = [
w("PROP-9401", "ACO EM PERFIL LAMINADO OU SOLDADO (W, H, I, U/C, L, TUBO, BARRA), ASTM A572 GR.50 OU A36, QUALQUER BITOLA", "kg", 12.87, "MAT",
"maior preço público achado em 21/10/2026: SICRO ES 04/2026 M0946 'Aço em perfis ASTM A572 grau 50' R$ 12,8653/kg (arredondado para cima). Outras: SICRO M0682 A36 R$ 10,9172; SINAPI MG 06/2026 43082 'PERFIL I OU W EM ACO LAMINADO' R$ 10,00",
"preço de outra UF (SICRO ES 04/2026) — cotar o aço com o fornecedor"),
w("PROP-9402", "CHAPA DE ACO ASTM A36/A572, QUALQUER ESPESSURA (LIGACOES, PLACAS DE BASE, ENRIJECEDORES)", "kg", 10.77, "MAT",
"maior preço das chapas grossas ASTM A36 da SINAPI MG 06/2026: 43667 (1\") R$ 10,77/kg; 1330 (1/4\") 8,89; 1332 (3/8\") 9,12; 1333 (1/2\") 8,97; 1334 (5/8\") 10,11; 10957 (3/4\") 10,25; 1335 (7/8\") 10,45", null),
w("PROP-9403", "PERFIL DE ACO FORMADO A FRIO (U, UE, Z, CANTONEIRA DOBRADA — NBR 6355), QUALQUER BITOLA", "kg", 9.12, "MAT",
"maior preço dos perfis dobrados da SINAPI MG 06/2026 (analítico): 43692 U 200x50 #3 R$ 9,12/kg; 43083 Ue 200x75 #3,75 8,66; 40535 U 75x40 8,66; 40598 U 125x50 8,45", null),
w("PROP-9404", "PARAFUSO ESTRUTURAL ASTM A325, CABECA SEXTAVADA, ROSCA PARCIAL, DIAMETRO ATE 12,7 MM (1/2\" / M12)", "un", 3.39, "MAT",
"maior A325 Ø 12,7 da SICRO ES 04/2026: M0954 C = 57,15 mm R$ 3,3875 (arredondado para cima)", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9405", "PARAFUSO ESTRUTURAL ASTM A325, CABECA SEXTAVADA, ROSCA PARCIAL, DIAMETRO 16 MM (5/8\" / M16)", "un", 5.91, "MAT",
"maior A325 Ø 16 da SICRO ES 04/2026: M0957 C = 63,5 mm R$ 5,9088", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9406", "PARAFUSO ESTRUTURAL ASTM A325, CABECA SEXTAVADA, ROSCA PARCIAL, DIAMETRO 20 MM (3/4\" / M20)", "un", 8.74, "MAT",
"maior A325 Ø 20 da SICRO ES 04/2026: M0961 C = 76,2 mm R$ 8,7358", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9408", "PORCA SEXTAVADA PESADA ASTM A194 2H, DIAMETRO ATE 12,7 MM", "un", 1.23, "MAT", "SICRO ES 04/2026 M0966 R$ 1,2225", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9409", "PORCA SEXTAVADA PESADA ASTM A194 2H, DIAMETRO 16 MM", "un", 2.10, "MAT", "SICRO ES 04/2026 M0967 R$ 2,10", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9410", "PORCA SEXTAVADA PESADA ASTM A194 2H, DIAMETRO 20 MM", "un", 3.93, "MAT", "SICRO ES 04/2026 M0968 Ø 20 R$ 3,9215 (o maior publicado)", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9411", "ARRUELA LISA ASTM F436, DIAMETRO ATE 12,7 MM", "un", 0.91, "MAT", "SICRO ES 04/2026 M0948 R$ 0,906", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9412", "ARRUELA LISA ASTM F436, DIAMETRO 16 MM", "un", 1.34, "MAT", "SICRO ES 04/2026 M0949 R$ 1,3388", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9413", "ARRUELA LISA ASTM F436, DIAMETRO 20 MM", "un", 1.60, "MAT", "SICRO ES 04/2026 M0950 Ø 20 R$ 1,60 (o maior publicado)", "preço de outra UF (SICRO ES 04/2026) — cotar com o fornecedor de fixadores"),
w("PROP-9414", "CORTE DE PERFIS E CHAPAS COM MACARICO OXIACETILENO (POR KG DE ESTRUTURA)", "kg", 0.07, "MAT",
"SICRO ES 04/2026 1408173 'Corte de perfis metálicos com maçarico oxiacetileno' R$ 0,07 (coeficiente 1 por kg na 2408149)", "preço de outra UF (SICRO ES 04/2026) — cotar com a fábrica"),
w("PROP-9415", "BARRA DE ACO PARA CHUMBADOR, COM PORCAS E ARRUELAS (POR KG) — DIAMETRO ACIMA DE 25 MM", "kg", 39.58, "MAT",
"maior preço público por kg achado: SINAPI MG 06/2026 39746 'CHUMBADOR DE ACO GALVANIZADO, 1\" X 600 MM, ... INCLUSO PORCA E ARRUELA' R$ 94,44/un ÷ 2,386 kg (barra Ø 25,4 × 600 mm × 7 850 kg/m³). Outra: SICRO M2979 chumbador CA-25 R$ 7,60/kg",
"chumbador acima de 1\" sem preço público por unidade — cotar com o fornecedor"),
w("PROP-9416", "GUINDASTE AUTOPROPELIDO ACIMA DE 60 T — CUSTO HORARIO PRODUTIVO (COM OPERADOR)", "h", 2428.03, "EQ",
"a SINAPI MG 06/2026 vai até 60 t (93287); maior guindaste público achado: SICRO ES 04/2026 E9094 'Guindaste móvel todo terreno 6 eixos 350 t' R$ 2.428,0269/h produtiva",
"equipamento do plano acima de 60 t: referência SICRO de 350 t — cotar a locação com a locadora"),
w("PROP-9417", "GALVANIZACAO A FOGO POR IMERSAO A QUENTE (NBR 6323) — ZINCO E PROCESSO, POR KG DE ACO", "kg", 5.14, "MAT",
"maior diferencial público galvanizado − preto por kg (SINAPI MG 06/2026, tubos NBR 5580 classe L DN 15 e = 2,25 mm: 21008 R$ 19,43/m − 20999 R$ 13,99/m, ÷ 1,06 kg/m = R$ 5,1321, arredondado para cima). Outros pares: DN 25 R$ 3,89; DN 40 3,53; DN 80 3,36; classe M DN 80 2,92. Consumo de zinco de referência ~5 % do peso (T. H. Cook, finishing.com, 2014)",
"sem preço público do serviço de galvanização: maior diferencial galvanizado − preto da SINAPI — provisório, cotar com o galvanizador")
];
var y = [[22.3, "D22", "22 MM (M22) OU 7/8\""], [24, "D24", "24 MM (M24)"], [25.4, "D25", "25,4 MM (1\")"], [27, "D27", "27 MM (M27)"], [28.6, "D29", "28,6 MM (1.1/8\")"],
[30, "D30", "30 MM (M30)"], [31.8, "D32", "31,75 MM (1.1/4\")"], [36, "D36", "36 MM (M36)"], [42, "D42", "42 MM (M42)"], [48, "D48", "48 MM (M48)"], [56, "D56", "56 MM (M56)"], [64, "D64", "64 MM (M64)"]];
function z(sa) { return Math.ceil(k(sa, 0) * 100 - 1e-7) / 100; }
var A = "sem preço público para Ø acima de 20 mm: escalado do Ø 20 da SICRO ES 04/2026 (parafuso e arruela × (d/20)², porca × (d/20)³) — cotar com o fornecedor de fixadores";
function B(sa) {
var ta = sa[0] / 20, ua = sa[1], va = r(sa[0], 1) + " mm", wa = [];
wa.push(w("PROP-9407-" + ua, "PARAFUSO ESTRUTURAL ASTM A325, CABECA SEXTAVADA, ROSCA PARCIAL, DIAMETRO " + sa[2], "un", z(8.7358 * ta * ta), "MAT",
"SICRO ES 04/2026 M0961 (A325 Ø 20 × 76,2 mm, R$ 8,7358, o maior publicado) × (" + va + " ÷ 20)² — escala pela seção", A));
wa.push(w("PROP-9410-" + ua, "PORCA SEXTAVADA PESADA ASTM A194 2H, DIAMETRO " + sa[2], "un", z(3.9215 * ta * ta * ta), "MAT",
"SICRO ES 04/2026 M0968 (porca pesada Ø 20, R$ 3,9215) × (" + va + " ÷ 20)³ — escala pelo volume", A));
wa.push(w("PROP-9413-" + ua, "ARRUELA LISA ASTM F436, DIAMETRO " + sa[2], "un", z(1.60 * ta * ta), "MAT",
"SICRO ES 04/2026 M0950 (arruela F436 Ø 20, R$ 1,60) × (" + va + " ÷ 20)² — escala pela seção", A));
return wa;
}
y.forEach(function (sa) { B(sa).forEach(function (ta) { x.push(ta); }); });
var C = {}; x.forEach(function (sa) { C[sa.codigo] = sa; });
var D = {
"88278": { d: "MONTADOR DE ESTRUTURAS METÁLICAS COM ENCARGOS COMPLEMENTARES", u: "h", p: 31.04, c: "MO" },
"88240": { d: "AJUDANTE DE ESTRUTURA METÁLICA COM ENCARGOS COMPLEMENTARES", u: "h", p: 26.15, c: "MO" },
"88317": { d: "SOLDADOR COM ENCARGOS COMPLEMENTARES", u: "h", p: 34.70, c: "MO" },
"88245": { d: "ARMADOR COM ENCARGOS COMPLEMENTARES", u: "h", p: 33.37, c: "MO" },
"10997": { d: "ELETRODO REVESTIDO AWS - E7018, DIAMETRO IGUAL A 4,00 MM", u: "kg", p: 62.81, c: "MAT" },
"98764": { d: "INVERSOR DE SOLDA MONOFÁSICO DE 160 A, POTÊNCIA DE 7000 W, TENSÃO DE 220 V - CHP DIURNO. AF_06/2018", u: "h", p: 7.17, c: "EQ" },
"39746": { d: "CHUMBADOR DE ACO GALVANIZADO, 1\" X 600 MM, PARA POSTES DE ACO COM BASE, INCLUSO PORCA E ARRUELA", u: "un", p: 94.44, c: "MAT" }
};
function E(sa, ta, ua) {
var va = D[sa], wa = C[sa];
if (va) return { codigo: sa, descricao: va.d, unidade: va.u, coeficiente: ta, custoUnitario: va.p, categoria: va.c, tipo: "insumo", fonte: "SINAPI", memoria: ua };
return { codigo: sa, descricao: wa.descricao, unidade: wa.unidade, coeficiente: ta, custoUnitario: wa.custoUnitario, categoria: wa.categoria, tipo: "insumo", fonte: "PROPRIA", memoria: ua };
}
function F(sa, ta, ua, va, wa, xa, ya) {
var za = 0, Aa = 0, Ba = 0, Ca = 0, Da = [];
xa.forEach(function (Fa) { var Ga = q(Fa.coeficiente * Fa.custoUnitario); Ca += Ga; if (Fa.categoria === "MO") za += Ga; else if (Fa.categoria === "EQ") Ba += Ga; else Aa += Ga; var Ha = C[Fa.codigo]; if (Ha && Ha.provisorio && Da.indexOf(Ha.provisorio) < 0) Da.push(Ha.provisorio); });
var Ea = { codigo: sa, descricao: ta, unidade: ua, tipoItem: "composicao", origem: "PROPRIA", grupo: va, metodo: "truncar2", modeloRef: "SINAPI",
maoDeObra: xa.some(function (Fa) { return Fa.categoria === "MO"; }), observacao: wa, referenciaCodigo: ya || "",
custoUnitario: q(Ca), custoMO: q(za), custoMAT: q(Aa), custoEQ: q(Ba), criadoEm: t, atualizadoEm: t, criadoPor: "RA Engenharia (frente metálica F2)", insumos: xa };
if (Da.length) Ea.provisorio = Da.join("; ");
return Ea;
}
function G() {
return [
E("10997", 0.015, "solda: 0,015 kg de eletrodo por kg de estrutura (SICRO 2408149 × 2408058)"),
E("88317", 0.0053, "solda: 0,015 kg ÷ 2,81387 kg/h (produção da equipe da SICRO 2408058)"),
E("98764", 0.0053, "máquina de solda nas mesmas horas do soldador (SICRO 2408058: gerador + máquina; SINAPI: inversor de solda CHP)"),
E("PROP-9414", 1, "corte com maçarico, 1 por kg (SICRO 2408149)"),
E("88278", 0.0667, "montagem: 1 montador ÷ 15 kg/h (produção da equipe da SICRO 2408149)"),
E("88240", 0.0720, "1 ajudante ÷ 15 kg/h (SICRO 2408149) + 0,0053 h do ajudante da solda (SICRO 2408058)")
];
}
var H = "Coeficientes da " + u + ": 2408149 'Estrutura em perfil de aço ASTM A36 corte, solda e montagem - fornecimento e instalação' (equipe 15 kg/h, aço × 1,03, solda 0,015 kg/kg, corte 1408173) e 2408058 (solda E70XX, 2,81387 kg/h). Preços: " + v + "; aço/corte sem SINAPI = PROP-94xx (maior preço público, com fonte). EXCLUSIVE pintura, içamento por guindaste e frete (linhas próprias do orçamento).";
function I(sa) {
var ta = k(sa, 0);
if (!(ta > 0)) return "D36";
if (ta <= 12.71) return "12"; if (ta <= 16.01) return "16"; if (ta <= 20.01) return "20";
for (var ua = 0; ua < y.length; ua++) if (ta <= y[ua][0] + 0.01) return y[ua][1];
var va = "D" + Math.ceil(ta); P(va, Math.ceil(ta)); return va;
}
var J = { "12": ["PROP-9404", "PROP-9408", "PROP-9411", "ATE 12,7 MM (1/2\" / M12)"], "16": ["PROP-9405", "PROP-9409", "PROP-9412", "16 MM (5/8\" / M16)"],
"20": ["PROP-9406", "PROP-9410", "PROP-9413", "20 MM (3/4\" / M20)"] };
var K = { "12": "PROP-MET-9011", "16": "PROP-MET-9012", "20": "PROP-MET-9013" };
var L = { "12": "PROP-MET-9016", "16": "PROP-MET-9017", "20": "PROP-MET-9018" };
var M = ["12", "16", "20"];
y.forEach(function (sa) { var ta = sa[1]; J[ta] = ["PROP-9407-" + ta, "PROP-9410-" + ta, "PROP-9413-" + ta, sa[2]]; K[ta] = "PROP-MET-9014-" + ta; L[ta] = "PROP-MET-9019-" + ta; M.push(ta); });
var N = [
F("PROP-MET-9001", "ESTRUTURA METALICA EM PERFIL LAMINADO OU SOLDADO (W, H, I, U/C, L, TUBO, BARRA) — FORNECIMENTO DO ACO, FABRICACAO (CORTE E SOLDA) E MONTAGEM, EXCLUSIVE PINTURA, ICAMENTO POR GUINDASTE E FRETE", "kg", "OUTROS", H,
[E("PROP-9401", 1.03, "aço × 1,03 (perda de corte, SICRO 2408149)")].concat(G()), "SICRO 2408149"),
F("PROP-MET-9002", "ESTRUTURA METALICA EM PERFIL FORMADO A FRIO (UE, U, Z DA NBR 6355; CHAPA DOBRADA) — TERCAS, TRAVESSAS E PECAS LEVES — FORNECIMENTO, FABRICACAO E MONTAGEM, EXCLUSIVE PINTURA, ICAMENTO POR GUINDASTE E FRETE", "kg", "OUTROS",
H + " A SINAPI 104314 (trama de terças) não foi usada: inclui parafusos A307 e transporte vertical que aqui são medidos peça a peça (cobraria em dobro).",
[E("PROP-9403", 1.03, "perfil dobrado × 1,03 (perda de corte, SICRO 2408149)")].concat(G()), "SICRO 2408149"),
F("PROP-MET-9003", "CHAPAS DE ACO PARA LIGACOES, PLACAS DE BASE, ENRIJECEDORES E GUSSETS — FORNECIMENTO, CORTE, FURACAO, SOLDA E MONTAGEM, EXCLUSIVE PINTURA E FRETE", "kg", "OUTROS",
H + " Mesmos coeficientes de fabricação/montagem por kg da 2408149 (a SICRO não separa a chapa de ligação); a chapa entra com a peça que ela liga (sem guindaste próprio).",
[E("PROP-9402", 1.03, "chapa × 1,03 (perda de corte, SICRO 2408149)")].concat(G()), "SICRO 2408149")
];
function O(sa) {
var ta = J[sa], ua = [];
ua.push(F(K[sa], "PARAFUSO ESTRUTURAL ASTM A325 DIAMETRO " + ta[3] + ", COM PORCA PESADA E 2 ARRUELAS — FORNECIMENTO E INSTALACAO (APERTO) EM ESTRUTURA METALICA", "un", "OUTROS",
"Instalação pela SICRO ES 04/2026 4806395 'Fixação de parafuso em estrutura metálica' (10 un/h, montador + ajudante). Material: " + u + " (maior preço do diâmetro; o comprimento modelado não muda a faixa). A classe modelada (A307/8.8/A325) é orçada como A325 (a mais cara das usuais).",
[E(ta[0], 1, "1 parafuso"), E(ta[1], 1, "1 porca pesada"), E(ta[2], 2, "2 arruelas (cabeça e porca — o lado da segurança)"),
E("88278", 0.1, "1 montador ÷ 10 un/h (SICRO 4806395)"), E("88240", 0.1, "1 ajudante ÷ 10 un/h (SICRO 4806395)")], "SICRO 4806395"));
ua.push(F(L[sa], "JOGO DE 4 PORCAS E 4 ARRUELAS PARA TIRANTE DE BARRA REDONDA DIAMETRO " + ta[3] + " (2 DE CADA POR PONTA) — FORNECIMENTO E INSTALACAO", "un", "OUTROS",
"Regra de partida do js/metalfab.js listas: tirante = barra rosqueada nas pontas, 2 porcas e 2 arruelas por ponta. Preços " + u + "; instalação como 2 fixações da SICRO 4806395.",
[E(ta[1], 4, "4 porcas"), E(ta[2], 4, "4 arruelas"), E("88278", 0.2, "2 pontas × 0,1 h (SICRO 4806395)"), E("88240", 0.2, "2 pontas × 0,1 h (SICRO 4806395)")], "SICRO 4806395"));
return ua;
}
M.forEach(function (sa) { O(sa).forEach(function (ta) { N.push(ta); }); });
function P(sa, ta) {
if (J[sa]) return;
var ua = [ta, sa, ta + " MM"];
B(ua).forEach(function (va) { C[va.codigo] = va; });
J[sa] = ["PROP-9407-" + sa, "PROP-9410-" + sa, "PROP-9413-" + sa, ua[2]]; K[sa] = "PROP-MET-9014-" + sa; L[sa] = "PROP-MET-9019-" + sa; M.push(sa);
O(sa).forEach(function (va) { R[va.codigo] = va; });
}
var Q = 2.386;
N.push(F("PROP-MET-9021", "CHUMBADOR DE ACO DIAMETRO ATE 25 MM (1\") E ATE 2,386 KG (1\" X 600 MM) COM PORCA E ARRUELA — FORNECIMENTO E INSTALACAO COM GABARITO NA FUNDACAO", "un", "FUNDAÇÕES",
"Material: SINAPI MG 06/2026 39746 (o maior chumbador por unidade da base, 1\" × 600 mm, galvanizado, com porca e arruela). Instalação: SICRO ES 04/2026 0407740 'Chumbador tipo espera ... fixação de estrutura metálica em concreto' — 0,15 h de armador e 0,15 h de ajudante por kg × 2,386 kg (barra Ø 25,4 × 600 mm).",
[E("39746", 1, "1 chumbador com porca e arruela"), E("88245", 0.3579, "0,15 h/kg × 2,386 kg (SICRO 0407740)"), E("88240", 0.3579, "0,15 h/kg × 2,386 kg (SICRO 0407740)")], "SICRO 0407740"));
N.push(F("PROP-MET-9022", "CHUMBADOR DE ACO DIAMETRO ACIMA DE 25 MM OU MAIS PESADO QUE 1\" X 600 MM, COM PORCAS E ARRUELAS — FORNECIMENTO E INSTALACAO NA FUNDACAO (POR KG)", "kg", "FUNDAÇÕES",
"Material: PROP-9415 (preço por kg do maior chumbador público, SINAPI 39746 — escala pelo peso: o chumbador maior ou mais longo nunca sai pelo preço do 1\" × 600). Instalação: SICRO ES 04/2026 0407740 (0,15 h armador + 0,15 h ajudante por kg).",
[E("PROP-9415", 1, "1 kg"), E("88245", 0.15, "SICRO 0407740"), E("88240", 0.15, "SICRO 0407740")], "SICRO 0407740"));
N.push(F("PROP-MET-9031", "GALVANIZACAO A FOGO POR IMERSAO A QUENTE (NBR 6323) DA ESTRUTURA METALICA E DOS PARAFUSOS — POR KG DE ACO (PRECO PROVISORIO)", "kg", "PINTURA E ACABAMENTO",
"Sem preço público do serviço (SINAPI, SICRO, SETOP, SEINFRA, ORSE, IOPES, GOINFRA e SUDECAP do repositório, 21/10/2026): PROP-9417, o maior diferencial galvanizado − preto por kg da SINAPI MG 06/2026 (tubos NBR 5580) — zinco e processo. O frete até a galvanizadora sai em linha própria. Com a cotação do galvanizador informada, ela substitui esta composição.",
[E("PROP-9417", 1, "1 kg de aço galvanizado")], "SINAPI 21008 − 20999"));
var R = {}; N.forEach(function (sa) { R[sa.codigo] = sa; });
var S = {
fonte: "PROPRIA-RA-METALICA", uf: "MG", mes: "2026-10",
lista: function () { return JSON.parse(JSON.stringify(N.concat(x))); },
obter: function (sa) { var ta = String(sa).toUpperCase(), ua = R[ta] || C[ta]; return ua ? JSON.parse(JSON.stringify(ua)) : null; },
envelope: function () { return { app: "OrçaPRO", origem: "composicoes-proprias", exportadoEm: t, orcamentos: [], basePropria: { fonte: "PROPRIA", uf: "MG", mes: "2026-10", dados: this.lista() } }; }
};
var T = {
jateamento: "100716", guindauto: "5928", frete30: "106689", freteExc: "106690", cargaDescarga: "106721",
guindastes: [{ cod: "89272", t: 30 }, { cod: "93287", t: 60 }],
muncks: [{ cod: "93402", tm: 5.8, kg: 3300 }, { cod: "91634", tm: 5.8, kg: 6500 }, { cod: "5928", tm: 11.7, kg: 6200 }, { cod: "105984", tm: 30.4, kg: 8500 }, { cod: "106251", tm: 42.3, kg: 14340 }]
};
var U = 0.00502;
var V = 8;
var W = { dmtKm: 30, preparo: "jateamento", sistema: "auto", bordas: false };
function X(sa) {
var ta = f();
if (ta && ta.pesoDe) { var ua = ta.pesoDe({ tipo: sa.ifc || "IFCPLATE", nome: sa.nome, qto: { massa: sa.massa } }, {}); if (ua && ua.ok) return ua.kg; }
return k(sa.massa, 0);
}
function Y(sa) {
if (sa.kind === "chapa") return false;
var ta = sa.perfil && sa.perfil.cat, ua = h(), va = ta && ua ? ua.obter(ta) : null;
if (va && va.forma === "frio") return true;
return /^(ue|u|z|ze|cr)\s+\d/i.test(m(ta)) && /x\s*\d+,\d+\s*$/.test(m(ta));
}
function Z(sa) {
if (sa.kind === "chapa") return sa.dobras ? "PROP-MET-9002" : "PROP-MET-9003";
if (sa.kind === "perfil" && Y(sa)) return "PROP-MET-9002";
return "PROP-MET-9001";
}
function _(sa) {
var ta = g(), ua = ta && ta.parafuso ? ta.parafuso(sa.idP) : null;
if (ua && k(ua.d, 0) > 0) return k(ua.d, 0);
var va = /^M(\d+)/i.exec(m(sa.idP)); return va ? +va[1] : 0;
}
function $(sa, ta) {
ta = ta || {};
var ua = c(); if (!ua || !ua.numerar) return { ok: false, erro: "A numeração das peças metálicas não carregou (js/metalfab.js)." };
var va = ua.numerar(sa), wa = {}, xa = {}, ya = {}, za = [], Aa = 0, Ba = 0, Ca = [];
va.grupos.forEach(function (Za) {
var _a = Za.rep, $a = X(_a), ab = Za.ids.length, bb = Z(_a);
if (!($a > 0)) { Za.ids.forEach(function (ib) { za.push({ id: ib, marca: Za.marca, nome: _a.nome }); }); return; }
var cb = wa[bb] || (wa[bb] = { codigo: bb, kg: 0, pecas: 0, ids: [] });
cb.kg += $a * ab; cb.pecas += ab; cb.ids = cb.ids.concat(Za.ids); Aa += $a * ab; Ba += ab; Ca = Ca.concat(Za.ids);
if (_a.kind === "chapa") {
var db = r(_a.t, 2) + "|" + m(_a.aco); var eb = ya[db] || (ya[db] = { espessura: _a.t, aco: m(_a.aco), pecas: 0, area: 0, kg: 0, marcas: [], composicao: bb });
eb.pecas += ab; eb.area += ab * (k(_a.areaLiq, 0) > 0 ? _a.areaLiq : k(_a.L, 0) * k(_a.B, 0) / 1e6); eb.kg += $a * ab; if (eb.marcas.indexOf(Za.marca) < 0) eb.marcas.push(Za.marca);
} else {
var fb = _a.kind === "perfil" ? m(_a.nomePerfil) : (m(_a.tipoMec) || "Peça mecânica"), gb = fb + "|" + m(_a.aco);
var hb = xa[gb] || (xa[gb] = { perfil: fb, aco: m(_a.aco), tipo: _a.kind === "perfil" ? (Y(_a) ? "Formado a frio" : "Laminado / soldado") : "Mecânica", kgm: _a.kind === "perfil" ? k(_a.kgm, 0) : 0, pecas: 0, comprimento: 0, kg: 0, marcas: [], papeis: [], composicao: bb });
hb.pecas += ab; hb.comprimento += ab * k(_a.L, 0) / 1000; hb.kg += $a * ab; if (hb.marcas.indexOf(Za.marca) < 0) hb.marcas.push(Za.marca); if (_a.papel && hb.papeis.indexOf(_a.papel) < 0) hb.papeis.push(_a.papel);
}
});
var Da = {}, Ea = { ate25: { n: 0, kg: 0, ids: [] }, acima: { n: 0, kg: 0, ids: [] } }, Fa = 0, Ga = 0, Ha = [], Ia = 0, Ja = 0;
va.parafusos.forEach(function (Za) {
var _a = _(Za), $a = k(Za.massa, 0);
if (/chumbador/i.test(m(Za.papel))) {
var ab = $a > 0 ? $a : (_a > 0 && k(Za.Lmm, 0) > 0 ? Math.PI / 4 * _a * _a * k(Za.Lmm, 0) * 7850 / 1e9 : 0);
var bb = _a > 0 && _a <= 25.41 && ab <= Q + 0.005 ? "ate25" : "acima";
if (bb === "acima" && !(ab > 0)) { za.push({ id: Za.id, marca: "", nome: "Chumbador " + m(Za.idP) + " (sem diâmetro/comprimento)" }); return; }
Ea[bb].n++; Ea[bb].kg += ab; Ea[bb].ids.push(Za.id); Ga += ab; return;
}
if (!(_a > 0)) Ia++;
if (/A490|10\.9/i.test(m(Za.classe))) Ja++;
var cb = I(_a); var db = Da[cb] || (Da[cb] = { classe: cb, n: 0, kg: 0, ids: [], diametros: [] }); db.n++; db.kg += $a; db.ids.push(Za.id); if (db.diametros.indexOf(m(Za.idP)) < 0) db.diametros.push(m(Za.idP)); Fa += $a;
});
if (Ia) Ha.push(Ia + " parafuso(s) com diâmetro não reconhecido: orçados como Ø 36 mm (o maior do catálogo) — confira o parafuso no modelo");
if (Ja) Ha.push(Ja + " parafuso(s) A490 / 10.9: sem preço público dessa classe, orçados pelo A325 (o maior preço público) — provisório, cotar com o fornecedor de fixadores");
var Ka = {};
va.pecas.filter(function (Za) { return Za.papel === "Tirante"; }).forEach(function (Za) {
var _a = k(Za.dims && Za.dims.h, 0), $a = I(_a); var ab = Ka[$a] || (Ka[$a] = { classe: $a, n: 0, ids: [] }); ab.n++; ab.ids.push(Za.id);
});
var La = d(), Ma = 0, Na = null;
if (La && La.calcular) { Na = La.calcular(va, { bordas: !!ta.bordas }); Ma = Na.total.m2; }
var Oa = e(), Pa = {}, Qa = 0, Ra = [], Sa = !!(Oa && Oa.temAcabProprio(sa)), Ta = {};
if (Sa) l(sa && sa.caixas).forEach(function (Za) { if (Za) Ta[String(Za.id)] = Za; });
if (Oa && La && La.areaPeca) {
var Ua = { galv: !!(ta.galvanizacao && ta.galvanizacao.usar), duplex: !!(ta.galvanizacao && ta.galvanizacao.duplex), sistema: ta.pintura && ta.pintura.sistema }, Va = La.cfgDe ? La.cfgDe({ bordas: !!ta.bordas }) : { bordas: !!ta.bordas };
va.grupos.forEach(function (Za) {
var _a = Za.rep, $a = X(_a), ab = La.areaPeca(_a, Va).m2;
Za.ids.forEach(function (bb) {
var cb = Oa.efetivo(Ta[String(bb)] || null, Ua), db = cb.tipo + "|" + cb.sistema;
var eb = Pa[db] || (Pa[db] = { tipo: cb.tipo, sistema: cb.sistema, pecas: 0, kg: 0, m2: 0, ids: [], idsPeso: [], proprias: 0 });
eb.pecas++; eb.kg += $a > 0 ? $a : 0; eb.m2 += ab; eb.ids.push(bb); if ($a > 0) eb.idsPeso.push(bb); if (cb.proprio) eb.proprias++;
});
});
va.parafusos.forEach(function (Za) {
if (/chumbador/i.test(m(Za.papel))) return;
var _a = Oa.efetivo(Ta[String(Za.id)] || null, Ua);
if (_a.tipo === "galvanizado" || _a.tipo === "duplex") { Qa += k(Za.massa, 0); Ra.push(String(Za.id)); }
});
Object.keys(Pa).forEach(function (Za) { var _a = Pa[Za]; _a.kgBruto = _a.kg; _a.m2Bruto = _a.m2; _a.kg = n(_a.kg); _a.m2 = o(_a.m2); });
}
function Wa(Za) { Object.keys(Za).forEach(function (_a) { var $a = Za[_a]; ["kg", "area", "comprimento"].forEach(function (ab) { if ($a[ab] != null) $a[ab] = ab === "kg" ? n($a[ab]) : o($a[ab]); }); if ($a.marcas) $a.marcas = $a.marcas.sort().join(", "); if ($a.papeis) $a.papeis = $a.papeis.join(", "); }); return Za; }
var Xa = Object.keys(Wa(xa)).sort().map(function (Za) { return xa[Za]; }), Ya = Object.keys(Wa(ya)).sort().map(function (Za) { return ya[Za]; });
Object.keys(wa).forEach(function (Za) { wa[Za].kg = n(wa[Za].kg); });
return { ok: true, numeracao: va, porComposicao: wa, perfis: Xa, chapas: Ya, parafusos: Da, chumbadores: Ea, tirantes: Ka, pintura: Na,
area_m2: o(Ma), porAcabamento: Pa, kgParafusosGalv: Qa, idsParafusosGalv: Ra, temAcabamentoProprio: Sa, kgEstrutura: n(Aa), kgParafusos: n(Fa), kgChumbadores: n(Ga), kgTotal: n(Aa + Fa + Ga), pecas: Ba, ids: Ca, semPeso: za, avisos: l(va.avisos).concat(Ha) };
}
function aa(sa) {
if (!sa) return null;
var ta = 0;
if (sa.tabela && sa.tabela.linhas) sa.tabela.linhas.forEach(function (wa) { l(wa[1]).forEach(function (xa) { if (xa != null && xa > ta) ta = xa; }); });
if (sa.tabela && sa.tabela.pontos) sa.tabela.pontos.forEach(function (wa) { if (wa[1] > ta) ta = wa[1]; });
if (sa.tabela && sa.tabela.unidade === "t") ta *= 1000;
var ua = /^\s*(\d+(?:[.,]\d+)?)\s*t(?![a-z])/i.exec(m(sa.classe)); if (ua) ta = Math.max(ta, k(ua[1], 0) * 1000);
var va = sa.momento_tm != null || !!(sa.tabela && sa.tabela.pontos);
return { tipo: va ? "munck" : "guindaste", kg: ta, tm: k(sa.momento_tm, null) };
}
function ba(sa) {
var ta = aa(sa); if (!ta) return null;
if (ta.tipo === "guindaste") {
var ua = ta.kg / 1000, va = T.guindastes.filter(function (ya) { return ya.t >= ua - 1e-6; })[0];
if (va) return { codigo: va.cod, fonte: "SINAPI", motivo: "guindaste de " + r(ua, 1) + " t → SINAPI " + va.cod + " (" + va.t + " t)" };
return { codigo: "PROP-9416", fonte: "PROPRIA", provisorio: C["PROP-9416"].provisorio, motivo: "guindaste de " + r(ua, 1) + " t, acima do maior da SINAPI (60 t)" };
}
var wa = T.muncks, xa = null;
if (ta.tm != null) xa = wa.filter(function (ya) { return ya.tm >= ta.tm - 1e-6; })[0];
else xa = wa.filter(function (ya) { return ya.kg >= ta.kg - 1e-6; })[0];
if (xa) return { codigo: xa.cod, fonte: "SINAPI", motivo: "munck " + (ta.tm != null ? r(ta.tm, 1) + " t·m" : r(ta.kg, 0) + " kg") + " → SINAPI " + xa.cod };
return { codigo: "106251", fonte: "SINAPI", provisorio: "munck acima de 42,3 t·m (o maior da SINAPI) — cotar a locação", motivo: "munck acima do maior da SINAPI (42,3 t·m)" };
}
function ca(sa, ta, ua) {
if (!sa || !l(sa.icamentos).length) return null;
var va = sa.equipamento || {}, wa = i(), xa = va.catalogoId && wa && wa.porId ? wa.porId(va.catalogoId) : null;
if (!xa && va.outro && (k(va.outro.capacidade_kg, 0) > 0 || k(va.outro.momento_tm, 0) > 0)) xa = va.outro.tipo === "munck" ? { momento_tm: k(va.outro.momento_tm, null), tabela: { pontos: [[0, k(va.outro.capacidade_kg, 0)]] } } : { tabela: { unidade: "kg", linhas: [[0, [k(va.outro.capacidade_kg, 0)]]] } };
var ya = xa ? ba(xa) : null;
var za = {}; ta.ids.forEach(function (Ka) { za["edit:" + Ka] = 1; za[String(Ka)] = 1; });
var Aa = 0, Ba = 0, Ca = {}, Da = [], Ea = {};
function Fa(Ka) { return Ka && isFinite(+Ka.x) && isFinite(+Ka.y) ? (Math.round(+Ka.x * 10) / 10) + "|" + (Math.round(+Ka.y * 10) / 10) : null; }
sa.icamentos.forEach(function (Ka) {
var La = l(Ka.uids).filter(function (Pa) { return za[Pa]; });
if (!La.length) return;
La.forEach(function (Pa) { Ca[String(Pa).replace(/^edit:/, "")] = 1; });
var Ma = k(Ka.tempo_min, 0);
if (!(Ma > 0)) { var Na = j(); Ma = Na && Na.tempo ? Na.tempo({ altura_m: k(ua && ua.alturaMax, 6), giro_graus: 180 }).total_min : 60; Ba++; }
Aa += Ma;
var Oa = Fa(Ka.pos || sa.pos); if (Oa) Ea[Oa] = 1;
});
if (!Aa) return null;
if (Ba) Da.push(Ba + " içamento(s) do plano sem a estimativa de tempo: adotado o tempo do motor (js/icarplano.js) com giro de 180° e a altura da estrutura — confira no plano");
var Ga = Object.keys(Ea).length, Ha = b("IcarAgente", "./icaragente.js"), Ia = Ha && Ha.PREMISSAS && k(Ha.PREMISSAS.reposicionar_min, 0) > 0 ? k(Ha.PREMISSAS.reposicionar_min, 0) : 45;
var Ja = Ga > 1 ? (Ga - 1) * Ia : 0;
return { horas: Math.ceil((Aa + Ja) / 60 * 10) / 10, minutos: n(Aa), minRep: n(Ja), posicoes: Ga, repMin: Ia, ids: Object.keys(Ca), map: ya, eq: xa, avisos: Da };
}
function da(sa, ta) {
var ua = sa && sa.obter ? sa.obter(ta) : null;
if (!ua || !(k(ua.custoUnitario, 0) > 0)) return null;
return { codigo: String(ua.codigo || ta), descricao: m(ua.descricao), unidade: m(ua.unidade), cu: k(ua.custoUnitario, 0), mo: k(ua.custoMO, 0), mat: k(ua.custoMAT, 0), eq: k(ua.custoEQ, 0) };
}
function ea(sa, ta) {
var ua = null; try { ua = ta && ta.obter ? ta.obter(sa) : null; } catch (wa) { ua = null; }
var va = !ua; if (!ua) ua = S.obter(sa);
if (!ua) return null;
return { codigo: ua.codigo, descricao: ua.descricao, unidade: ua.unidade, cu: k(ua.custoUnitario, 0), mo: k(ua.custoMO, 0), mat: k(ua.custoMAT, 0), eq: k(ua.custoEQ, 0), provisorio: va ? (ua.provisorio || null) : null, daEmpresa: !va, comp: ua };
}
function fa(sa, ta) {
ta = ta || {};
var ua = $(sa, ta); if (!ua.ok) return ua;
var va = ta.base, wa = [], xa = [], ya = [], za = ua.avisos.slice();
function Aa(rb, sb, tb, ub, vb, wb, xb) {
if (!(ub > 0)) return null;
var yb = tb === "SINAPI" ? da(va, sb) : (tb === "PROPRIA" ? ea(sb, ta.propria) : null);
var zb = { grupo: rb, codigo: sb, fonte: tb, quantidade: p(ub), memoria: vb, pecas: l(wb).map(String) };
if (xb) Object.keys(xb).forEach(function (Ab) { zb[Ab] = xb[Ab]; });
if (tb === "COTACAO") { zb.descricao = xb.descricao; zb.unidade = xb.unidade; zb.unitario = xb.unitario; }
else if (!yb) { zb.status = "sem-base"; zb.descricao = (xb && xb.descricao) || sb; zb.unidade = (xb && xb.unidade) || ""; zb.unitario = null; }
else { zb.descricao = yb.descricao; zb.unidade = yb.unidade; zb.unitario = yb.cu; zb.mo = yb.mo; zb.mat = yb.mat; zb.eq = yb.eq; if (yb.provisorio && !zb.provisorio) zb.provisorio = { motivo: yb.provisorio }; if (yb.daEmpresa) zb.daEmpresa = true; }
if (zb.unitario != null) { zb.total = n(zb.quantidade * zb.unitario); zb.status = "ok"; }
if (zb.provisorio) ya.push(zb);
wa.push(zb); return zb;
}
var Ba = { "PROP-MET-9001": "perfis laminados/soldados", "PROP-MET-9002": "perfis formados a frio e chapas dobradas", "PROP-MET-9003": "chapas de ligação e placas" };
["PROP-MET-9001", "PROP-MET-9002", "PROP-MET-9003"].forEach(function (rb) {
var sb = ua.porComposicao[rb]; if (!sb) return;
Aa("Estrutura", rb, "PROPRIA", sb.kg, "Σ massa de " + sb.pecas + " peça(s) de " + Ba[rb] + " = " + r(sb.kg, 2) + " kg (geometria × 7 850 kg/m³, furos descontados — o mesmo peso das listas e do içamento)", sb.ids);
});
M.slice().forEach(function (rb) {
var sb = ua.parafusos[rb]; if (sb) Aa("Ligações", K[rb], "PROPRIA", sb.n, sb.n + " parafuso(s) modelado(s) (" + sb.diametros.join(", ") + ")", sb.ids);
var tb = ua.tirantes[rb]; if (tb) Aa("Ligações", L[rb], "PROPRIA", tb.n, tb.n + " tirante(s): 2 porcas e 2 arruelas por ponta (regra de partida do js/metalfab.js)", tb.ids);
});
if (ua.chumbadores.ate25.n) Aa("Ligações", "PROP-MET-9021", "PROPRIA", ua.chumbadores.ate25.n, ua.chumbadores.ate25.n + " chumbador(es) até 25 mm e até 2,386 kg (1\" × 600) modelado(s)", ua.chumbadores.ate25.ids);
if (ua.chumbadores.acima.n) Aa("Ligações", "PROP-MET-9022", "PROPRIA", ua.chumbadores.acima.kg, ua.chumbadores.acima.n + " chumbador(es) acima de 25 mm ou mais pesados que o 1\" × 600: " + r(ua.chumbadores.acima.kg, 2) + " kg", ua.chumbadores.acima.ids);
var Ca = ta.galvanizacao || {}, Da = ta.pintura || {}, Ea = d(), Fa = ua.area_m2;
var Ga = !Ca.usar || !!Ca.duplex, Ha = Da.sistema || W.sistema;
var Ia = Ca.usar ? n(ua.kgEstrutura + ua.kgParafusos) : 0, Ja = ua.ids;
function Ka(rb, sb, tb) {
var ub = k(Ca.precoKg, 0);
if (ub > 0 && m(Ca.fonte).trim()) Aa("Proteção", "PROP-MET-9031-COT", "COTACAO", rb, sb, tb,
{ descricao: "GALVANIZACAO A FOGO POR IMERSAO A QUENTE (NBR 6323) DA ESTRUTURA METALICA — COTACAO " + m(Ca.fonte).trim().toUpperCase() + (m(Ca.data) ? " DE " + m(Ca.data) : ""), unidade: "kg", unitario: ub, mat: ub, mo: 0, eq: 0, cotacao: { fonte: m(Ca.fonte).trim(), data: m(Ca.data) } });
else {
Aa("Proteção", "PROP-MET-9031", "PROPRIA", rb, sb + " — preço PROVISÓRIO: o maior público derivado (SINAPI), até a cotação do galvanizador", tb);
xa.push({ tipo: "galv-sem-preco", gravidade: "aviso", titulo: "Galvanização com preço provisório",
texto: "O serviço de galvanização a fogo não tem preço público. O orçamento saiu com a composição própria PROP-MET-9031 pelo maior preço público derivável (diferencial galvanizado − preto da SINAPI, R$ " + r(C["PROP-9417"].custoUnitario, 2) + "/kg), marcada provisória — informe a cotação do galvanizador para fechar o preço.",
solucoes: [{ id: "galv-preco", texto: "Informar o preço por kg e de quem é a cotação" }, { id: "galv-pintura", texto: "Proteger com pintura em vez de galvanizar" }], pecas: tb.slice(0, 200) });
}
}
var La = "galvanização de " + r(n(ua.kgEstrutura + ua.kgParafusos), 2) + " kg (" + r(ua.kgEstrutura, 2) + " kg de estrutura + " + r(ua.kgParafusos, 2) + " kg de parafusos; o chumbador já é galvanizado)";
if (Ca.usar && !ua.temAcabamentoProprio) Ka(n(ua.kgEstrutura + ua.kgParafusos), La, ua.ids);
if (ua.temAcabamentoProprio) {
var Ma = ua.porAcabamento, Na = 0, Oa = [], Pa = 0, Qa = [], Ra = {}, Sa = 0, Ta = 0, Ua = 0;
Object.keys(Ma).forEach(function (rb) {
var sb = Ma[rb];
if (sb.tipo === "galvanizado" || sb.tipo === "duplex") { Na += sb.kgBruto; Oa = Oa.concat(sb.idsPeso); }
if (sb.tipo === "pintura") { Pa += sb.m2Bruto; Qa = Qa.concat(sb.idsPeso); }
if (sb.tipo === "pintura" || sb.tipo === "duplex") { var tb = Ra[sb.sistema] || (Ra[sb.sistema] = { sistema: sb.sistema, m2: 0, ids: [] }); tb.m2 += sb.m2Bruto; tb.ids = tb.ids.concat(sb.idsPeso); }
if (sb.tipo === "bruto") { Sa += sb.pecas; Ua += sb.kgBruto; }
if (sb.tipo === "inox") Ta += sb.pecas;
});
var Va = 0; Object.keys(Ma).forEach(function (rb) { if (Ma[rb].tipo === "galvanizado" || Ma[rb].tipo === "duplex") Va += Ma[rb].pecas; });
var Wa = ua.kgParafusosGalv, Xa = n(Na + Wa);
Oa = Oa.concat(ua.idsParafusosGalv); Ia = Xa; Ja = Oa;
if (Xa > 0) Ka(Xa, "galvanização de " + r(Xa, 2) + " kg (" + Va + " peça(s) com acabamento galvanizado ou duplex = " + r(Na, 2) + " kg de estrutura" + (Wa > 0 ? " + " + r(Wa, 2) + " kg de parafusos, galvanizados — o parafuso segue o acabamento próprio ou, sem ele, a opção do projeto" : "") + "; o chumbador já é galvanizado)", Oa);
var Ya = o(Pa), Za = false;
if (Da.preparo !== "nenhum" && Ya > 0) {
var _a = m(Da.grau);
Aa("Proteção", T.jateamento, "SINAPI", Ya, "preparo de superfície em " + r(Ya, 2) + " m² (só as peças com acabamento de pintura; a galvanizada e a duplex dispensam o jateamento aqui)" + (/^St/i.test(_a) ? " — sistema pede " + _a + " (limpeza mecânica): adotado o jateamento, o de maior preço" : ""), Qa,
{ descricao: "JATEAMENTO ABRASIVO COM GRANALHA DE AÇO EM PERFIL METÁLICO EM FÁBRICA", unidade: "M2" });
}
var $a = {};
Object.keys(Ra).sort().forEach(function (rb) {
var sb = Ra[rb], tb = o(sb.m2); if (!(tb > 0)) return;
var ub = l(Da.demaos).length ? l(Da.demaos) : (Ea ? Ea.CONFIG.demaos : []);
ub.forEach(function (vb, wb) {
var xb = Ea && Ea.composicaoDaDemao ? Ea.composicaoDaDemao(vb, wb, ub.length, rb) : { codigo: "100727" };
var yb = $a[xb.codigo] || ($a[xb.codigo] = { area: 0, nomes: [], prov: null, avisos: [], ids: [], sis: [] });
yb.area += tb; yb.ids = yb.ids.concat(sb.ids); if (yb.sis.indexOf(rb) < 0) yb.sis.push(rb);
var zb = m(vb.nome) || "demão " + (wb + 1); if (yb.nomes.indexOf(zb) < 0) yb.nomes.push(zb);
if (xb.provisorio) yb.prov = xb.provisorio; if (xb.aviso && yb.avisos.indexOf(xb.aviso) < 0) yb.avisos.push(xb.aviso);
});
});
Object.keys($a).forEach(function (rb) {
var sb = $a[rb]; Za = true;
Aa("Proteção", rb, "SINAPI", o(sb.area), r(sb.area, 2) + " m² de peças com pintura/duplex (sistema: " + sb.sis.join(", ") + "; demãos: " + sb.nomes.join("; ") + ") — a tinta está na composição por demão (os litros do js/metalpintura.js não viram linha: cobrariam em dobro)" + (sb.avisos.length ? ". " + sb.avisos.join(" ") : ""), sb.ids,
sb.prov ? { provisorio: { motivo: sb.prov } } : null);
});
void Za;
if (Sa) za.push(Sa + " peça(s) (" + r(Ua, 2) + " kg) sem proteção contra corrosão (acabamento bruto, ou o projeto sem pintura): confirme que é aço patinável ou peça interna seca.");
if (Ta) za.push(Ta + " peça(s) em inox: sem pintura e sem galvanização, o acabamento é o do próprio material.");
} else {
if (Ga && Ha !== "nenhuma" && Fa > 0) {
var ab = l(Da.demaos).length ? l(Da.demaos) : (Ea ? Ea.CONFIG.demaos : []), bb = {};
if (Da.preparo !== "nenhum" && !Ca.usar) {
var cb = m(Da.grau);
Aa("Proteção", T.jateamento, "SINAPI", Fa, "preparo de superfície em " + r(Fa, 2) + " m² (área de pintura pela geometria, a mesma do js/metalpintura.js)" + (/^St/i.test(cb) ? " — sistema pede " + cb + " (limpeza mecânica): adotado o jateamento, o de maior preço" : ""), ua.ids,
{ descricao: "JATEAMENTO ABRASIVO COM GRANALHA DE AÇO EM PERFIL METÁLICO EM FÁBRICA", unidade: "M2" });
}
ab.forEach(function (rb, sb) {
var tb = Ea && Ea.composicaoDaDemao ? Ea.composicaoDaDemao(rb, sb, ab.length, Ha) : { codigo: "100727" };
var ub = bb[tb.codigo] || (bb[tb.codigo] = { n: 0, nomes: [], prov: null, avisos: [] });
ub.n++; ub.nomes.push(m(rb.nome) || "demão " + (sb + 1)); if (tb.provisorio) ub.prov = tb.provisorio; if (tb.aviso && ub.avisos.indexOf(tb.aviso) < 0) ub.avisos.push(tb.aviso);
});
Object.keys(bb).forEach(function (rb) {
var sb = bb[rb];
Aa("Proteção", rb, "SINAPI", Fa * sb.n, r(Fa, 2) + " m² × " + sb.n + " demão(ões) (" + sb.nomes.join("; ") + ") — a tinta está na composição por demão (os litros do js/metalpintura.js não viram linha: cobrariam em dobro)" + (sb.avisos.length ? ". " + sb.avisos.join(" ") : ""), ua.ids,
sb.prov ? { provisorio: { motivo: sb.prov } } : null);
});
} else if (!Ca.usar && Ha === "nenhuma") za.push("Sem pintura e sem galvanização: a estrutura sai sem proteção contra corrosão — confirme que é aço patinável ou peça interna seca.");
}
var db = 0; ua.numeracao.pecas.forEach(function (rb) { if (rb.kind === "perfil" && /pilar/i.test(m(rb.papel))) db = Math.max(db, k(rb.L, 0) / 1000); });
var eb = ca(ta.plano, ua, { alturaMax: db || 6 }), fb = 0;
if (eb && eb.map) {
var gb = {}; eb.ids.forEach(function (rb) { gb[rb] = 1; });
ua.numeracao.pecas.forEach(function (rb) { if (gb[String(rb.id)]) fb += X(rb); });
var hb = Math.max(eb.horas, V), ib = eb.map.provisorio || (hb > eb.horas ? "mínimo de 1 diária (" + V + " h) de locação do guindaste do plano — premissa RA; ajusta-se com a locadora" : null);
if (!ib && eb.minRep > 0) ib = "inclui " + eb.minRep + " min de mudança de posição do equipamento (" + eb.repMin + " min por mudança — premissa do agente, sem fonte de locadora); confirmar com a locadora";
Aa("Içamento", eb.map.codigo, eb.map.fonte, hb, "plano de içamento da obra: " + eb.minutos + " min nos içamentos das peças desta estrutura (" + eb.ids.length + " peça(s), " + r(fb, 0) + " kg)" + (eb.minRep > 0 ? " + " + eb.minRep + " min para mudar o equipamento de posição (" + (eb.posicoes - 1) + " × " + eb.repMin + " min — premissa do agente do equipamento: recolher patolas, andar e montar de novo)" : "") + " → " + r(eb.horas, 1) + " h produtivas" + (hb > eb.horas ? ", cobrado o mínimo de 1 diária (" + V + " h)" : "") + "; " + eb.map.motivo + ".", eb.ids,
ib ? { provisorio: { motivo: ib } } : null);
eb.avisos.forEach(function (rb) { za.push(rb); });
} else if (ta.plano && l(ta.plano.icamentos).length && eb && !eb.map) za.push("O plano de içamento não tem equipamento escolhido: o içamento saiu pelo guindauto de montagem (coeficiente da SICRO).");
var jb = Math.max(0, ua.kgEstrutura - (eb && eb.map ? fb : 0));
if (jb > 0) Aa("Içamento", T.guindauto, "SINAPI", n(jb * U), "guindauto 6,2 t na montagem: " + r(jb, 2) + " kg × 0,00502 h/kg (coeficiente da SICRO ES 04/2026 2408149)" + (eb && eb.map ? " — só o peso que o plano de içamento não levanta" : " — sem plano de içamento na obra"), ua.ids,
{ descricao: "GUINDAUTO HIDRÁULICO 6200 KG / 11,7 TM - CHP DIURNO", unidade: "CHP" });
var kb = ua.kgTotal / 1000, lb = Math.max(0, k(ta.dmtKm, W.dmtKm));
if (kb > 0 && lb > 0) {
Aa("Transporte", T.frete30, "SINAPI", p(kb * Math.min(lb, 30)), r(kb, 3) + " t × " + r(Math.min(lb, 30), 1) + " km (distância da fábrica à obra: " + r(lb, 1) + " km" + (ta.dmtKm == null ? ", valor de PARTIDA — informe a real" : "") + ")", ua.ids, { descricao: "TRANSPORTE COM CAMINHÃO CARROCERIA COM GUINDAUTO (MUNCK) 42,3 TM, DMT ATÉ 30 KM", unidade: "TXKM" });
if (lb > 30) Aa("Transporte", T.freteExc, "SINAPI", p(kb * (lb - 30)), r(kb, 3) + " t × " + r(lb - 30, 1) + " km além dos 30 km", ua.ids, { descricao: "TRANSPORTE COM MUNCK 42,3 TM, ADICIONAL DMT EXCEDENTE A 30 KM", unidade: "TXKM" });
}
if (kb > 0) Aa("Transporte", T.cargaDescarga, "SINAPI", p(kb), r(kb, 3) + " t (estrutura + parafusos + chumbadores)", ua.ids, { descricao: "CARGA, MANOBRA E DESCARGA DE PERFIL METÁLICO COM GUINDAUTO (MUNCK) 42,3 TM", unidade: "T" });
var mb = Ia / 1000;
if (mb > 0 && lb > 0) {
Aa("Transporte", T.frete30, "SINAPI", p(mb * Math.min(lb, 30)), r(mb, 3) + " t × " + r(Math.min(lb, 30), 1) + " km — viagem da fábrica à galvanizadora (premissa: mesma distância da obra, " + r(lb, 1) + " km; ajusta-se com a galvanizadora escolhida)", ua.ids, { descricao: "TRANSPORTE COM CAMINHÃO CARROCERIA COM GUINDAUTO (MUNCK) 42,3 TM, DMT ATÉ 30 KM", unidade: "TXKM" });
if (lb > 30) Aa("Transporte", T.freteExc, "SINAPI", p(mb * (lb - 30)), r(mb, 3) + " t × " + r(lb - 30, 1) + " km além dos 30 km — viagem à galvanizadora", ua.ids, { descricao: "TRANSPORTE COM MUNCK 42,3 TM, ADICIONAL DMT EXCEDENTE A 30 KM", unidade: "TXKM" });
Aa("Transporte", T.cargaDescarga, "SINAPI", p(mb), r(mb, 3) + " t — carga e descarga na galvanizadora", ua.ids, { descricao: "CARGA, MANOBRA E DESCARGA DE PERFIL METÁLICO COM GUINDAUTO (MUNCK) 42,3 TM", unidade: "T" });
}
if (ua.semPeso.length) xa.push({ tipo: "sem-peso", gravidade: "erro", titulo: ua.semPeso.length + " peça(s) sem peso",
texto: "Peça sem massa não entra no orçamento por kg (nem no içamento). Costuma ser perfil sem catálogo ou seção não reconhecida: " + ua.semPeso.slice(0, 6).map(function (rb) { return rb.nome || rb.id; }).join(", ") + (ua.semPeso.length > 6 ? "…" : "") + ".",
solucoes: [{ id: "sem-peso-props", texto: "Abrir as Propriedades da peça e escolher o perfil do catálogo" }], pecas: ua.semPeso.map(function (rb) { return rb.id; }) });
var nb = wa.filter(function (rb) { return rb.status === "sem-base"; });
if (nb.length) xa.push({ tipo: "sem-base", gravidade: "erro", titulo: "Base SINAPI não carregada",
texto: nb.length + " linha(s) usam composição SINAPI (" + nb.map(function (rb) { return rb.codigo; }).join(", ") + ") e a base de preços não está carregada neste aparelho.",
solucoes: [{ id: "carregar-base", texto: "Carregar a base SINAPI" }], pecas: [] });
var ob = wa.filter(function (rb) { return rb.status === "ok"; }), pb = 0, qb = {};
ob.forEach(function (rb) { pb += rb.total; qb[rb.grupo] = n((qb[rb.grupo] || 0) + rb.total); });
if (!ua.ids.length && !ua.semPeso.length) xa.push({ tipo: "sem-pecas", gravidade: "aviso", titulo: "Não há estrutura metálica no modelo", texto: "Modele as peças (Metálica › Peças, Galpão, Peças prontas) e abra de novo.", solucoes: [], pecas: [] });
return { ok: true, linhas: wa, total: n(pb), porGrupo: qb, kg: { estrutura: ua.kgEstrutura, parafusos: ua.kgParafusos, chumbadores: ua.kgChumbadores, total: ua.kgTotal },
kgPorTonelada: ua.kgEstrutura > 0 ? n(pb / (ua.kgEstrutura / 1000)) : 0, area_m2: ua.area_m2, levantamento: ua, icamento: eb, problemas: xa,
pendenciasPreco: ya.map(function (rb) { return { codigo: rb.codigo, descricao: rb.descricao, motivo: rb.provisorio.motivo }; }), avisos: za,
podeCriar: !xa.some(function (rb) { return rb.gravidade === "erro"; }) && ob.length > 0 };
}
function ga(sa) {
var ta = [];
l(sa && sa.linhas).forEach(function (ua) {
if (ua.status !== "ok" || !(ua.quantidade > 0)) return;
ta.push({ codigo: ua.codigo, fonte: ua.fonte, descricao: ua.descricao, unidade: ua.unidade, quantidade: ua.quantidade, unitario: ua.unitario, mo: ua.mo || 0, mat: ua.mat || 0, eq: ua.eq || 0,
provisorio: ua.provisorio || null, memoria: ua.memoria, elementos: ua.pecas.slice(0, 200), grupo: ua.grupo, cotacao: ua.cotacao || null });
});
return { nome: "Estrutura metálica — orçamento por peso (do modelo)", itens: ta };
}
function ha(sa) {
var ta = sa || (a.BimMetalUI && BimMetalUI.estado ? BimMetalUI.estado() : null), ua = {};
l(ta && ta.caixas).forEach(function (va) {
if (!va) return;
if (va.andaime) return;
var wa = (va.tipo === "metal" && va.metal) || ((va.tipo === "viga" || va.tipo === "pilar") && va.perfil && (va.material === "aco" || /^(I|U|L|tubo-ret|tubo-circ)$/.test(va.perfil.forma)));
if (wa) ua["edit:" + va.id] = 1;
});
return ua;
}
function ia(sa, ta, ua) {
ua = ua || {};
var va = new ta.Workbook(); va.creator = "OrçaPRO"; va.created = ua.data ? new Date(ua.data) : new Date(0);
var wa = "FF00406A", xa = sa.levantamento;
function ya(Fa, Ga, Ha, Ia, Ja, Ka) {
var La = va.addWorksheet(Fa, { pageSetup: { orientation: "landscape", fitToPage: true, fitToWidth: 1 } });
La.mergeCells(1, 1, 1, Ha.length); La.getCell(1, 1).value = Ga; La.getCell(1, 1).font = { bold: true, size: 14, color: { argb: wa } };
La.mergeCells(2, 1, 2, Ha.length); La.getCell(2, 1).value = (ua.obra ? ua.obra + " · " : "") + (Ka || "Peso = massa das peças do modelo (geometria × 7 850 kg/m³, furos descontados)."); La.getCell(2, 1).font = { italic: true, size: 9, color: { argb: "FF555555" } };
var Ma = La.getRow(4);
Ha.forEach(function (Na, Oa) { Ma.getCell(Oa + 1).value = Na[1]; La.getColumn(Oa + 1).width = Na[2] || 14; Ma.getCell(Oa + 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: wa } }; });
Ma.font = { bold: true, color: { argb: "FFFFFFFF" } }; Ma.alignment = { horizontal: "center", vertical: "middle", wrapText: true }; Ma.height = 30;
Ia.concat(Ja ? [Ja] : []).forEach(function (Na, Oa) {
var Pa = La.getRow(5 + Oa);
Ha.forEach(function (Qa, Ra) { var Sa = Na[Qa[0]]; Pa.getCell(Ra + 1).value = Sa == null ? "" : Sa; if (Qa[3]) Pa.getCell(Ra + 1).numFmt = Qa[3]; Pa.getCell(Ra + 1).border = { top: { style: "thin" }, bottom: { style: "thin" }, left: { style: "thin" }, right: { style: "thin" } }; if (Qa[4]) Pa.getCell(Ra + 1).alignment = { wrapText: true, vertical: "top" }; });
if (Ja && Oa === Ia.length) { Pa.font = { bold: true }; Ha.forEach(function (Qa, Ra) { Pa.getCell(Ra + 1).fill = { type: "pattern", pattern: "solid", fgColor: { argb: "FFDDE5EE" } }; }); }
});
La.views = [{ state: "frozen", ySplit: 4 }];
return La;
}
var za = 0, Aa = 0; xa.perfis.forEach(function (Fa) { za += Fa.kg; Aa += Fa.comprimento; });
ya("Materiais por perfil", "Lista de materiais por perfil", [["perfil", "Perfil", 26], ["tipo", "Tipo", 16], ["aco", "Aço", 16], ["papeis", "Função", 30, null, true], ["pecas", "Peças", 8, "0"], ["comprimento", "Comprimento total (m)", 14, "#,##0.000"],
["kgm", "kg/m (catálogo)", 12, "#,##0.00"], ["kg", "Peso total (kg)", 14, "#,##0.00"], ["marcas", "Marcas", 24, null, true], ["composicao", "Composição", 15]], xa.perfis,
{ perfil: "TOTAL", pecas: xa.perfis.reduce(function (Fa, Ga) { return Fa + Ga.pecas; }, 0), comprimento: o(Aa), kg: n(za) });
var Ba = 0; xa.chapas.forEach(function (Fa) { Ba += Fa.kg; });
ya("Chapas", "Chapas por espessura", [["espessura", "Espessura (mm)", 12, "#,##0.0"], ["aco", "Aço", 16], ["pecas", "Peças", 8, "0"], ["area", "Área (m²)", 12, "#,##0.000"], ["kg", "Peso (kg)", 12, "#,##0.00"], ["marcas", "Marcas", 40, null, true], ["composicao", "Composição", 15]],
xa.chapas, { espessura: "", aco: "TOTAL", pecas: xa.chapas.reduce(function (Fa, Ga) { return Fa + Ga.pecas; }, 0), kg: n(Ba) });
var Ca = [];
M.slice().forEach(function (Fa) { var Ga = xa.parafusos[Fa]; if (Ga) Ca.push({ item: "Parafuso + porca + 2 arruelas — Ø " + J[Fa][3].toLowerCase(), qtd: Ga.n, kg: n(Ga.kg), detalhe: Ga.diametros.join(", "), composicao: K[Fa] }); var Ha = xa.tirantes[Fa]; if (Ha) Ca.push({ item: "Jogo de porcas e arruelas de tirante — Ø " + J[Fa][3].toLowerCase(), qtd: Ha.n, kg: "", detalhe: "2 porcas + 2 arruelas por ponta", composicao: L[Fa] }); });
if (xa.chumbadores.ate25.n) Ca.push({ item: "Chumbador até 25 mm", qtd: xa.chumbadores.ate25.n, kg: n(xa.chumbadores.ate25.kg), detalhe: "", composicao: "PROP-MET-9021" });
if (xa.chumbadores.acima.n) Ca.push({ item: "Chumbador acima de 25 mm", qtd: xa.chumbadores.acima.n, kg: n(xa.chumbadores.acima.kg), detalhe: "orçado por kg", composicao: "PROP-MET-9022" });
ya("Ligações", "Parafusos, tirantes e chumbadores", [["item", "Item", 44], ["qtd", "Qtd", 8, "0"], ["kg", "Peso (kg)", 12, "#,##0.00"], ["detalhe", "Diâmetros / regra", 30], ["composicao", "Composição", 15]], Ca, null);
var Da = sa.linhas.map(function (Fa) { return { grupo: Fa.grupo, codigo: Fa.codigo, fonte: Fa.fonte === "PROPRIA" ? "Própria RA" : (Fa.fonte === "COTACAO" ? "Cotação" : "SINAPI"), descricao: Fa.descricao + (Fa.provisorio ? " — PROVISÓRIO, cotar com o fornecedor (" + Fa.provisorio.motivo + ")" : ""), unidade: Fa.unidade, quantidade: Fa.quantidade, unitario: Fa.unitario, total: Fa.total, memoria: Fa.memoria }; });
ya("Orçamento", "Orçamento da estrutura metálica (custo direto, sem BDI)", [["grupo", "Grupo", 12], ["codigo", "Código", 15], ["fonte", "Fonte", 10], ["descricao", "Descrição", 60, null, true], ["unidade", "Un", 7], ["quantidade", "Qtd", 12, "#,##0.0000"],
["unitario", "Unitário (R$)", 13, "#,##0.00"], ["total", "Total (R$)", 14, "#,##0.00"], ["memoria", "Memória de cálculo", 60, null, true]], Da, { descricao: "TOTAL — " + r(sa.kg.estrutura, 2) + " kg de estrutura (R$ " + r(sa.kgPorTonelada, 2) + " por tonelada)", total: sa.total },
"Preços: SINAPI da base carregada; composições próprias PROP-MET-90xx com coeficientes da SICRO e preços SINAPI MG 06/2026 / maior preço público (fonte na aba Composições).");
var Ea = [];
N.concat(x).forEach(function (Fa) { Ea.push({ codigo: Fa.codigo, descricao: Fa.descricao, unidade: Fa.unidade, custo: Fa.custoUnitario, fonte: Fa.observacao || Fa.criadoPor, prov: Fa.provisorio || "" }); });
ya("Composições", "Composições e insumos próprios de fábrica (RA)", [["codigo", "Código", 15], ["descricao", "Descrição", 60, null, true], ["unidade", "Un", 6], ["custo", "Custo (R$)", 12, "#,##0.00"], ["fonte", "De onde vem o número", 80, null, true], ["prov", "Provisório (cotar)", 40, null, true]], Ea, null, "Composição própria: coeficiente da SICRO/DNIT, preço da SINAPI MG 06/2026 ou o maior preço público com fonte e data.");
return va;
}
function ja(sa) { return String(sa == null ? "" : sa).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function ka(sa) { return "R$ " + r(sa, 2); }
function la(sa, ta, ua) { try { if (a.UI) UI.toast(sa, ta || "ok", ua || 7000); } catch (va) {} }
var ma = "orcapro:metalorc:cfg:v1";
function na() {
return { obter: function (sa) {
var ta = null; try { ta = a.Bases && Bases.obter ? Bases.obter("SINAPI", sa) : null; } catch (wa) { ta = null; }
if (!ta && a.Sinapi && Sinapi.obter) ta = Sinapi.obter(sa);
if (!ta) return null;
var ua = { codigo: ta.codigo, descricao: ta.descricao, unidade: ta.unidade, custoUnitario: ta.custoUnitario };
try { if (a.Analitico && Analitico.quebra) { var va = Analitico.quebra(sa, ta.custoUnitario); ua.custoMO = va.custoMO; ua.custoMAT = va.custoMAT; ua.custoEQ = va.custoEQ; } } catch (wa) {}
return ua;
} };
}
function oa() { return { obter: function (sa) { try { return a.Bases && Bases.obter ? Bases.obter("PROPRIA", sa) : null; } catch (ta) { return null; } } }; }
function pa() {
var sa = a.Gestao, ta = sa && (sa._icarObra ? sa._icarObra() : sa._bimSel);
if (!ta || !a.Store || !a.Auth) return null;
try { return (Store.listar(Auth.empresaId(), "bim_icamento") || []).filter(function (ua) { return ua && ua.obraId === ta; })[0] || null; } catch (ua) { return null; }
}
var qa = {
ultimo: null,
cfg: function () { var sa = {}; try { sa = JSON.parse(a.localStorage.getItem(ma) || "{}") || {}; } catch (ta) { sa = {}; } return { sistema: sa.sistema || "auto", preparo: sa.preparo || "jateamento", galv: !!sa.galv, duplex: !!sa.duplex, galvPreco: sa.galvPreco || "", galvFonte: sa.galvFonte || "", galvData: sa.galvData || "", dmtKm: sa.dmtKm != null ? sa.dmtKm : "" }; },
gravar: function (sa) { try { a.localStorage.setItem(ma, JSON.stringify(sa)); } catch (ta) {} },
opcoes: function (sa) {
var ta = a.MetalFabUI, ua = ta && ta.cfg ? ta.cfg() : {};
return { pintura: { sistema: sa.sistema, demaos: ua.demaos, preparo: sa.preparo, grau: ua.sistema && ua.sistema.preparo ? (d() ? d().grauDe(ua.sistema.preparo) : "") : "" }, bordas: !!ua.bordas,
galvanizacao: { usar: sa.galv, duplex: sa.duplex, precoKg: k(sa.galvPreco, 0), fonte: sa.galvFonte, data: sa.galvData }, dmtKm: sa.dmtKm === "" ? null : k(sa.dmtKm, null),
plano: pa(), base: na(), propria: oa() };
},
calcular: function (sa) {
var ta = sa || (a.BimMetalUI ? BimMetalUI.estado() : null);
if (!ta) { la("Abra o modelador primeiro.", "aviso"); return null; }
var ua = fa(ta, this.opcoes(this.cfg())); this.ultimo = ua; return ua;
},
abrir: function () {
var sa = this, ta = this.cfg();
function ua(ya, za, Aa) { return '<select data-mo-campo="' + ya + '">' + Aa.map(function (Ba) { return '<option value="' + Ba[0] + '"' + (String(Ba[0]) === String(za) ? " selected" : "") + ">" + ja(Ba[1]) + "</option>"; }).join("") + "</select>"; }
function va(ya, za) { return '<label style="display:flex;flex-direction:column;font-size:12px;gap:3px"><span>' + ya + "</span>" + za + "</label>"; }
var wa = '<p class="muted" style="font-size:12px;margin:0 0 8px">Orçamento da estrutura de aço <b>por peso</b>: fornecimento, fabricação e montagem, ligações, proteção, içamento e frete. Tudo com preço — o que a SINAPI não tem sai pelo maior preço público, marcado <b>provisório — cotar com o fornecedor</b>.</p>' +
'<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px 12px;margin:0 0 10px">' +
va("Pintura", ua("sistema", ta.sistema, [["auto", "Pelas demãos de Pintura e peso"], ["epoxi", "Epóxi (fundo + acabamento)"], ["alquidico", "Alquídico (zarcão + esmalte)"], ["nenhuma", "Sem pintura"]])) +
va("Preparo de superfície", ua("preparo", ta.preparo, [["jateamento", "Jateamento com granalha (fábrica)"], ["nenhum", "Sem preparo (já incluso)"]])) +
va("Galvanização a fogo", ua("galv", ta.galv ? (ta.duplex ? "duplex" : "sim") : "nao", [["nao", "Não"], ["sim", "Sim (sem pintura)"], ["duplex", "Sim + pintura (duplex)"]])) +
va("Galvanização: R$ por kg (cotação)", '<input data-mo-campo="galvPreco" inputmode="decimal" value="' + ja(ta.galvPreco) + '">') +
va("Galvanização: de quem é a cotação", '<input data-mo-campo="galvFonte" value="' + ja(ta.galvFonte) + '">') +
va("Galvanização: data da cotação", '<input data-mo-campo="galvData" value="' + ja(ta.galvData) + '" placeholder="dd/mm/aaaa">') +
va("Distância da fábrica à obra (km)", '<input data-mo-campo="dmtKm" inputmode="decimal" value="' + ja(ta.dmtKm) + '" placeholder="30 (partida)">') + "</div>" +
'<div data-mo="res"></div>';
var xa = UI.modal("Orçamento da estrutura metálica", wa, [
{ texto: "Recalcular", onClick: function () { sa._ler(); sa._render(); } },
{ texto: "Baixar .xlsx", onClick: function () { sa._ler(); sa._render(); sa.baixarXlsx(); } },
{ texto: "Criar o orçamento", classe: "primary", onClick: function () { sa._ler(); var ya = sa._render(); if (ya && ya.podeCriar) { UI.fecharModal(); sa.criarOrcamento(ya); } else la("Resolva os problemas em vermelho antes de criar o orçamento.", "aviso", 8000); } },
{ texto: "Fechar", onClick: function () { UI.fecharModal(); } }]);
if (xa && xa.addEventListener) xa.addEventListener("change", function () { sa._ler(); sa._render(); });
this._render();
},
_val: function (sa) { var ta = document.querySelector('[data-mo-campo="' + sa + '"]'); return ta ? ta.value : null; },
_ler: function () {
var sa = this.cfg(), ta = this._val("galv");
sa.sistema = this._val("sistema") || sa.sistema; sa.preparo = this._val("preparo") || sa.preparo; sa.galv = ta === "sim" || ta === "duplex"; sa.duplex = ta === "duplex";
sa.galvPreco = this._val("galvPreco") || ""; sa.galvFonte = this._val("galvFonte") || ""; sa.galvData = this._val("galvData") || ""; sa.dmtKm = this._val("dmtKm") || "";
this.gravar(sa); return sa;
},
_render: function () {
var sa = this, ta = this.calcular(), ua = document.querySelector('[data-mo="res"]'); if (!ta || !ua) return ta;
if (!ta.ok) { ua.innerHTML = '<p style="color:var(--vermelho)">' + ja(ta.erro) + "</p>"; return ta; }
var va = a.ProblemaCard, wa = ta.problemas.length && va ? va.lista(ta.problemas, { titulo: "Para fechar o orçamento", acoes: { "galv-preco": "Informar o preço da cotação", "galv-pintura": "Proteger com pintura", "carregar-base": "Carregar a base SINAPI", "sem-peso-props": "Mostrar a peça e abrir as Propriedades" } }) : "";
function xa(Ba) {
var Ca = Ba.levantamento, Da = Ca && Ca.porAcabamento; if (!Ca || !Ca.temAcabamentoProprio || !Da) return "";
var Ea = e(), Fa = { pintura: "Pintura", galvanizado: "Galvanizado a fogo", duplex: "Galvanizado + pintura (duplex)", bruto: "Sem proteção (bruto)", inox: "Inox" };
var Ga = Object.keys(Da).sort().map(function (Ha) { var Ia = Da[Ha]; return "<tr><td>" + ja((Ea && Ea.tipoNome(Ia.tipo)) || Fa[Ia.tipo] || Ia.tipo) + (Ia.sistema ? " — " + ja(Ia.sistema) : "") + '</td><td class="num">' + Ia.pecas + '</td><td class="num">' + r(Ia.kg, 1) + '</td><td class="num">' + r(Ia.m2, 2) + '</td><td class="muted">' + (Ia.proprias ? Ia.proprias + " com acabamento próprio" : "do projeto") + "</td></tr>"; });
return '<table class="tbl tbl-compacta" data-mo="tab-acab" style="margin:0 0 8px"><thead><tr><th>Acabamento</th><th class="num">Peças</th><th class="num">kg</th><th class="num">m²</th><th>Origem</th></tr></thead><tbody>' + Ga.join("") +
'<tr style="font-weight:600"><td>Total</td><td class="num">' + ya(Ca) + '</td><td class="num">' + r(Ca.kgEstrutura, 1) + '</td><td class="num">' + r(Ca.area_m2, 2) + "</td><td></td></tr></tbody></table>";
}
function ya(Ba) { var Ca = 0; Object.keys(Ba.porAcabamento).forEach(function (Da) { Ca += Ba.porAcabamento[Da].pecas; }); return Ca; }
var za = ["Estrutura", "Ligações", "Proteção", "Içamento", "Transporte"], Aa = "";
za.forEach(function (Ba) {
var Ca = ta.linhas.filter(function (Da) { return Da.grupo === Ba; }); if (!Ca.length) return;
Aa += '<tr><td colspan="6" style="font-weight:700;background:var(--surface-2)">' + Ba + (ta.porGrupo[Ba] ? " — " + ka(ta.porGrupo[Ba]) : "") + "</td></tr>";
Ca.forEach(function (Da) {
Aa += '<tr data-mo-cod="' + ja(Da.codigo) + '"><td>' + ja(Da.codigo) + '</td><td style="font-size:12px">' + ja(Da.descricao) + (Da.provisorio ? ' <span class="mod-pil mod-pil-alerta" title="' + ja(Da.provisorio.motivo) + '">provisório — cotar com o fornecedor</span>' : "") +
'<div class="muted" style="font-size:11px">' + ja(Da.memoria) + '</div></td><td>' + ja(Da.unidade) + '</td><td class="num">' + r(Da.quantidade, 2) + '</td><td class="num">' + (Da.unitario != null ? r(Da.unitario, 2) : "—") + '</td><td class="num">' + (Da.total != null ? r(Da.total, 2) : "—") + "</td></tr>";
});
});
ua.innerHTML = wa + '<p style="font-size:13px;margin:4px 0 8px"><b data-mo="total">' + ka(ta.total) + "</b> de custo direto (sem BDI) · <b>" + r(ta.kg.estrutura, 1) + " kg</b> de estrutura + " + r(ta.kg.parafusos + ta.kg.chumbadores, 1) + " kg de parafusos e chumbadores · " + r(ta.area_m2, 1) + " m² de pintura · " + ka(ta.kgPorTonelada) + " por tonelada</p>" +
xa(ta) +
'<div style="max-height:340px;overflow:auto"><table class="tbl tbl-compacta" data-mo="tab"><thead><tr><th>Código</th><th>Descrição</th><th>Un</th><th class="num">Qtd</th><th class="num">Unitário</th><th class="num">Total</th></tr></thead><tbody>' + Aa + "</tbody></table></div>" +
(ta.pendenciasPreco.length ? '<p class="muted" style="font-size:11.5px;margin:6px 0 0">Preço provisório em ' + ta.pendenciasPreco.length + " item(ns): é o maior preço público achado (fonte na aba Composições do .xlsx) — cotar com o fornecedor antes de fechar.</p>" : "") +
(ta.avisos.length ? '<p class="muted" style="font-size:11.5px;margin:4px 0 0">' + ta.avisos.map(ja).join("<br>") + "</p>" : "");
if (va && va.ligar) va.ligar(ua, { corrigir: function (Ba) { sa.corrigir(Ba); } });
return ta;
},
corrigir: function (sa) {
var ta = this.cfg();
if (sa === "galv-preco") { if (a.ProblemaCard) ProblemaCard.irPara('[data-mo-campo="galvPreco"]'); return; }
if (sa === "galv-pintura") { ta.galv = false; ta.duplex = false; this.gravar(ta); var ua = document.querySelector('[data-mo-campo="galv"]'); if (ua) ua.value = "nao"; this._render(); return; }
if (sa === "carregar-base") { var va = this; if (a.OrcModeloUI && OrcModeloUI.carregarBase) OrcModeloUI.carregarBase(function () { va._render(); }); else la("Carregue a base SINAPI em Tabelas.", "aviso"); return; }
if (sa === "sem-peso-props") { var wa = this.ultimo, xa = wa && wa.levantamento ? wa.levantamento.semPeso.map(function (ya) { return ya.id; }) : []; if (a.ProblemaCard) ProblemaCard.mostrarNo3D(xa); try { if (a.BimShell && BimShell.abrirPropriedades) BimShell.abrirPropriedades(); } catch (ya) {} }
},
baixarXlsx: function () {
var sa = this.ultimo; if (!sa || !sa.ok) return;
var ta = a.BimMetalUI, ua = (ta ? ta.arqBase() : "obra") + "-orcamento-estrutura-metalica.xlsx", va = function () {
ia(sa, a.ExcelJS, { obra: ta ? ta.nomeObra() : "" }).xlsx.writeBuffer().then(function (wa) { if (ta) ta.baixar(ua, wa, "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"); la("Lista de materiais e orçamento — " + ua + ".", "ok"); }, function (wa) { la("Não gerei a planilha: " + (wa && wa.message ? wa.message : wa), "erro"); });
};
if (a.ExcelJS) va(); else if (a.ExcelOrc && ExcelOrc.ensureExcelJS) ExcelOrc.ensureExcelJS(va); else la("O gerador de Excel não carregou.", "erro");
},
criarOrcamento: function (sa) {
var ta = a.App, ua = a.Gestao;
if (ta && ta._trialBloqueado && ta._trialBloqueado()) { if (ta._avisoTrial) ta._avisoTrial(); return null; }
if (ta && ta._orcNovoRecusado && ta._orcNovoRecusado()) return null;
if (!a.Orcamento || !a.Store || !a.Auth) { la("O módulo de orçamento não carregou.", "erro"); return null; }
var va = ga(sa); if (!va.itens.length) { la("Nada para lançar.", "aviso"); return null; }
var wa = Auth.limite ? Auth.limite("limiteItensPorOrcamento") : Infinity;
if (va.itens.length > wa) { la("O orçamento tem " + va.itens.length + " itens e o seu plano aceita " + wa + " por orçamento.", "erro", 9000); return null; }
var xa = null; try { xa = ua && ua._bimSel ? Store.obter(Auth.empresaId(), "obras", ua._bimSel) : null; } catch (Aa) {}
var ya = Orcamento.novo({ nome: "Estrutura metálica — " + (xa ? xa.nome : "BIM"), obra: xa ? xa.nome : "" });
Orcamento.addEtapa(ya, va.nome);
var za = ya.etapas[ya.etapas.length - 1];
va.itens.forEach(function (Aa) {
var Ba;
if (Aa.fonte === "SINAPI") {
var Ca = null; try { Ca = a.Bases && Bases.obter ? Bases.obter("SINAPI", Aa.codigo) : null; } catch (Ga) {}
if (!Ca && a.Sinapi && Sinapi.obter) Ca = Sinapi.obter(Aa.codigo);
Ba = Ca ? JSON.parse(JSON.stringify(Ca)) : { codigo: Aa.codigo, descricao: Aa.descricao, unidade: Aa.unidade, custoUnitario: Aa.unitario };
Ba.baseFonte = "SINAPI";
try { if (a.Analitico && Analitico.quebra) { var Da = Analitico.quebra(Aa.codigo, Ba.custoUnitario); Ba.custoMO = Da.custoMO; Ba.custoMAT = Da.custoMAT; Ba.custoEQ = Da.custoEQ; } } catch (Ga) {}
} else if (Aa.fonte === "PROPRIA") {
var Ea = null; try { Ea = a.Bases && Bases.obter ? Bases.obter("PROPRIA", Aa.codigo) : null; } catch (Ga) {}
Ba = JSON.parse(JSON.stringify(Ea || S.obter(Aa.codigo))); Ba.baseFonte = "PROPRIA";
} else Ba = { codigo: Aa.codigo, descricao: Aa.descricao, unidade: Aa.unidade, custoUnitario: Aa.unitario, custoMO: 0, custoMAT: Aa.unitario, custoEQ: 0, baseFonte: "MERCADO" };
Orcamento.addItem(ya, za.id, Ba, Aa.quantidade);
var Fa = za.itens[za.itens.length - 1];
if (Fa) { Fa.bimElementos = Aa.elementos; Fa.memoria = Aa.memoria; if (Aa.provisorio) Fa.precoProvisorio = { motivo: Aa.provisorio.motivo, desde: "metalica" }; if (Aa.cotacao) Fa.cotacao = Aa.cotacao; }
});
ya.origemBim = { obraId: (ua && ua._bimSel) || null, em: new Date().toISOString(), origem: "metalica-por-peso", kg: sa.kg.estrutura, composicoes: va.itens.length };
if (!Store.salvarOrcamento(Auth.empresaId(), ya)) { la("Não gravei o orçamento (armazenamento cheio ou lista ilegível). Nada foi criado.", "erro", 9000); return null; }
try { console.info("[metalorc] orçamento criado " + ya.id + " (" + va.itens.length + " itens, " + sa.kg.estrutura + " kg)"); } catch (Aa) {}
la("Orçamento \"" + ya.nome + "\" criado: " + va.itens.length + " item(ns), " + ka(sa.total) + " de custo direto" + (sa.pendenciasPreco.length ? " (" + sa.pendenciasPreco.length + " com preço provisório — cotar)" : "") + ". Abra em Orçamentos.", "ok", 9000);
return ya;
}
};
var ra = { VERSAO: 1, INSUMOS: x, COMPOSICOES: N, SINAPI: T, PREMISSAS: W, GUINDAUTO_H_KG: U, Propria: S,
levantar: $, orcar: fa, paraOrcamento: ga, xlsx: ia, uidsDoModelo: ha, sinapiDoEquipamento: ba, capacidadeEq: aa, tipoComp: Z, classeD: I, CODPAR: K, CODTIR: L, UI: qa,
abrir: function () { return qa.abrir(); } };
a.MetalOrc = ra;
if (typeof module !== "undefined" && module.exports) module.exports = ra;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
