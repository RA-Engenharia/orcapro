/*RA:475617e649f4235f821afa5dfe0c5446:ab698fbbfa607506a199ec3e7387ab1d*/
(function (a) {
"use strict";
function b(ba, ca) { if (a[ba]) return a[ba]; if (typeof require === "function") { try { return require(ca); } catch (da) {} } return null; }
function c(ba, ca) { if (ba == null || ba === "") return ca; var da = Number(String(ba).replace(",", ".")); return isFinite(da) ? da : ca; }
function d(ba) { return Math.round(ba * 1e3) / 1e3; }
function e(ba) { return Math.round(ba * 1e4) / 1e4; }
function f(ba, ca) { ca = ca == null ? 2 : ca; return (Math.round(c(ba, 0) * Math.pow(10, ca)) / Math.pow(10, ca)).toFixed(ca).replace(".", ","); }
function g(ba) { return Array.isArray(ba) ? ba : []; }
function h(ba) { return ba == null ? ba : JSON.parse(JSON.stringify(ba)); }
function i(ba, ca) { return Math.sqrt(ba * ba + ca * ca); }
function j(ba, ca) { return ba[0] * ca[0] + ba[1] * ca[1]; }
function k(ba) { return !(ba === false || ba === "false" || ba === 0 || ba === "0" || ba === "nao" || ba === "não"); }
var l = Math.PI / 180;
function m() { return b("Andaime", "./andaime.js"); }
function n() { var ba = m(); return ba && ba._geo ? ba._geo : null; }
var o = {
M01: { rotulo: "Catálogo \"Andaime Multidirecional Mecanflex\" (Grupo Orguel/Locguel/Mecan), pp. 3–6", classe: "primaria", arquivo: "Downloads/515813928-Andaime-Multidirecional-Mecanflex.pdf", obs: "códigos e medidas; SEM pesos e SEM cargas" },
M02: { rotulo: "Manual \"Andaime Multidirecional\" PEMAX, versão 01, jul/2016", classe: "primaria", arquivo: "Downloads/589366997-Manual-Andaime-Multidirecional-V02.pdf", obs: "medidas; PESOS (p.6); carga do piso (p.18); montagem (pp.14–22); checklist (p.27)" },
M03: { rotulo: "Apostila \"Capacitação para montadores de andaimes\", Ultraseg", classe: "secundaria", arquivo: "Downloads/544036691-APOSTILA-MONTAGEM-DE-ANDAIMES.pdf", obs: "conexões a cada cinquenta centímetros (p.8)" },
M04: { rotulo: "Projeto de terceiro \"Esquema de montagem de andaime multidirecional — torre 1,5 × 1,5 × 6,0 + 1,0 m\", 005-R00, 14/12/2023", classe: "secundaria", arquivo: "Downloads/782936708-ANDAIME-PROJETO-005-R00.pdf", obs: "projeto de referência (nomes do terceiro não são citados no código)" },
M05: { rotulo: "Projeto de terceiro \"Escoramento — andaime multidirecional\" (plataforma em volta de 2 tanques de 20 000 L)", classe: "secundaria", arquivo: "Downloads/427551612-01-Escoramento-Andaime-Multidirecional.pdf", obs: "referência para a volumetria (E6)" },
N18: { rotulo: "NR-18 (texto atualizado 2026) — 18.12.15.2 e definição de \"Andaime Multidirecional\" (Portaria MTE nº 836, de 13/05/2026, vigência 29/06/2026); 18.12.3; 18.12.5; 18.12.14; 18.12.15/18.12.15.1", classe: "regra", arquivo: "biblioteca de normas", obs: "" },
R2: { rotulo: "ABNT NBR 6494:1990 — Segurança nos andaimes (exemplar NÃO licenciado: só valores com o item; conferir no exemplar licenciado)", classe: "secundaria", arquivo: null, exemplarLicenciado: false, obs: "regra a conferir" },
R1: { rotulo: "Apostilas de treinamento de montador (fonte secundária; mesma R1 do tubo-roll)", classe: "secundaria", arquivo: null, obs: "usada só no calço (pranchão de 9 kg/m)" }
};
function p(ba, ca, da, ea, fa, ga, ha, ia, ja, ka, la, ma, na, oa) {
return ha.map(function (pa, qa) {
var ra = ca ? ca[qa] : (ba == null ? null : ba + (qa < 9 ? "0" : "") + (qa + 1));
var sa = { cod: ra, nomeLocacao: da, descricao: ea, un: fa, medidas: {}, pesoKg: ia && ia[qa] != null ? ia[qa] : null, fonteId: ja, pagina: ka, confirmarRT: !!la, obs: ma || "" };
sa.medidas[ga] = pa;
if (na) Object.keys(na).forEach(function (ta) { var ua = na[ta]; sa.medidas[ta] = typeof ua === "function" ? ua(qa, pa) : (Array.isArray(ua) ? ua[qa] : ua); });
if (oa) Object.keys(oa).forEach(function (ta) { var ua = oa[ta]; sa[ta] = typeof ua === "function" ? ua(qa, pa) : (Array.isArray(ua) ? ua[qa] : ua); });
return sa;
});
}
function q(ba, ca, da, ea, fa, ga, ha, ia, ja, ka, la) {
var ma = { cod: ba, nomeLocacao: ca, descricao: da, un: ea, medidas: fa || {}, pesoKg: ga == null ? null : ga, fonteId: ha, pagina: ia, confirmarRT: !!ja, obs: ka || "" };
if (la) Object.keys(la).forEach(function (na) { ma[na] = la[na]; });
return ma;
}
var r = [0.80, 1.14, 1.64, 2.14, 2.48, 3.14];
var s = "Medida NOMINAL do catálogo; o motor a usa como distância entre eixos de poste (confirmar com o locador: eixo a eixo conforme o catálogo da locadora).";
var t = {
id: "roseta", rotulo: "Multidirecional de roseta",
motor: { passoNo: 0.50, passoFonteId: "M03", hPecaBase: 0.20, regulMin: 0.05, rodapeAlt: 0.20, acessoComp: [2.48], acessoForcado: 2.48, pisoModo: "n32", emenda: "pinoTrava", diagModo: "levante2", ganchos: true, alcapaoNaLargura: true },
pecas: {
poste: p("PO", null, "Poste", "Poste de roseta a cada 0,50 m; emenda por espigão + pino trava (M02 p.17).", "pç", "L", [0.5, 1.0, 1.5, 2.0, 2.5, 3.0], [3, 5, 7, 9, 11, 14], "M02", "6; 16; 17", false, "primeira emenda desencontrada: interno 2,00 m e externo 3,00 m (M02 p.16)"),
travessa: p("TR", null, "Travessa", "Travessa de encaixe por cunha na roseta (90° ou 30°–60°, M02 p.14 fig.04).", "pç", "vao", r, [3.5, 4.5, 6, 8, 9, 11], "M02", "6; 14", true, s),
diagonal: p("DI", null, "Diagonal vertical", "Diagonal de contraventamento do plano externo, levante de 2,00 m.", "pç", "L", [2.14, 2.26, 2.52, 2.85, 3.10, 3.62], [8.5, 9, 9.5, 10.5, 11.5, 13.5], "M02", "6; 10; 21", true,
"DERIVADO (DUVIDAS-M1 2): cada DI corresponde ao vão TR de mesma ordem com levante de 2,00 m (√(vão²+2²) é maior que a peça: 2,15≈2,14; 2,30≈2,26; 2,59≈2,52; 2,93≈2,85; 3,19≈3,10; 3,72≈3,62 — o catálogo dá a peça, menor que o eixo).",
{ levante: 2.0, vao: function (ba) { return r[ba]; } }),
piso: p("PI", null, "Piso metálico", "Piso metálico 0,32 m de largura, engata na travessa (M02 p.18).", "pç", "L", r, [8.5, 9.5, 11.5, 13.5, 15, 17], "M02", "6; 18", true,
"quantos pisos cabem por travessa: conferir no catálogo do locador", { larg: 0.32 },
{ cargaKgfM2: [600, 600, 600, 600, 450, 300], cargaConcentradaKgf: 300, areaCargaConcentradaM2: 0.5 }),
pisoAlcapao: [q("PI07", "Piso com alçapão e escada", "Piso com alçapão e escada incorporada.", "pç", { larg: 0.32, L: 2.5 }, 36.5, "M02", "6; 18", true,
"PI07: o catálogo escreve 0,32 × 2,5; conferir largura com o locador. O motor adota o alçapão na LARGURA DO MÓDULO (substitui os pisos do vão), com comprimento 2,48 m — só existe no vão de 2,48 m nesta linha.",
{ adotado: { L: 2.48, larg: "módulo" } })],
rodape: p("RO", null, "Rodapé metálico", "Rodapé de encaixe (sem abraçadeira), altura 0,20 m.", "pç", "L", r, [1.7, 2.4, 3.8, 4.5, 5.2, 6.6], "M02", "6", true, "", { alt: 0.20 }),
pecaBase: q("AC03", "Peça base", "Tubo de início com a 1ª roseta (M02 p.15: base = sapata ajustável + tubo de início + travessas).", "pç", { altura: 0.20 }, 1.8, "M02", "6; 15", true, "altura da 1ª roseta na peça base: padrão/fallback 0,20 m (confirmarRT); a linha roseta lê 0,065 m da família ra-andaime-m-peca-base (M2.1)"),
baseRegulavel: q("AC04", "Base regulável", "Sapata ajustável, 500 mm; regulagem máxima da rosca 0,25 m em condição normal (M02 p.10 e checklist item 15).", "pç", { comprimento: 0.5, regulagemMax: 0.25 }, 1.8, "M02", "6; 10", true, "o motor nunca passa de 0,25 m de rosca"),
baseArticulada: q("AC05", "Base regulável articulada", "Para piso inclinado, 500 mm.", "pç", { comprimento: 0.5 }, 3.2, "M02", "6", true, ""),
emenda: q("AC08", "Pino trava", "Obrigatório em toda união de postes (M02 p.17).", "pç", {}, 0.13, "M02", "6; 17", false, ""),
ganchoCurto: q("AC01", "Gancho de ancoragem 0,25 m", "Prende o poste interno à estrutura.", "pç", { L: 0.25 }, 1.5, "M02", "6; 21", true, ""),
ganchoLongo: q("AC02", "Gancho de ancoragem 0,50 m", "Prende o poste interno à estrutura (afastamento maior).", "pç", { L: 0.50 }, 2.3, "M02", "6; 21", true, ""),
abracFixa: q("AC06", "Abraçadeira fixa", "Liga tubos em ângulo reto (ancoragem).", "pç", {}, 1.1, "M02", "6", true, ""),
abracGiratoria: q("AC07", "Abraçadeira giratória", "Liga tubos em qualquer ângulo.", "pç", {}, 1.2, "M02", "6", true, "catálogo apenas (M1 não usa)"),
abracPino: q("AC15", "Abraçadeira com pino", "Abraçadeira com pino.", "pç", {}, 1.3, "M02", "6", true, "catálogo apenas; o código AC15 também aparece na treliça (código repetido no catálogo)"),
olhal: q("AC14", "Parafuso olhal", "Olhal da ancoragem (M02 pp.21–22).", "pç", {}, 0.3, "M02", "6; 21; 22", true, "o código AC14 também aparece na treliça 4,28 (código repetido no catálogo)"),
chumbador: q("AC13", "Chumbador mecânico", "Chumbador PBI 5/8\": furo Ø20 × 70 mm (M02 p.22).", "pç", { furoD: 0.020, furoProf: 0.070 }, 0.1, "M02", "6; 22", true, ""),
protetorTubo: q("AC09", "Protetor de tubo", "Protetor de tubo.", "pç", {}, null, "M02", "6", true, "sem peso na fonte; catálogo apenas"),
maoFrancesa: p("AC1", ["AC10", "AC11", "AC12"], "Mão francesa", "Depende de projeto específico (M02 p.23).", "pç", "L", [0.32, 0.64, 0.96], null, "M02", "6; 23", true, "sem peso na fonte; catálogo apenas — NÃO entra no motor M1"),
trelica: p("AC", ["AC14", "AC15", "AC16"], "Treliça", "Treliça (catálogo apenas).", "pç", "L", [4.28, 4.96, 6.28], [48, 56, 69], "M02", "6", true, "códigos AC14–AC16 repetidos no catálogo (colidem com olhal e abraçadeira com pino); guardados como estão; M1 não usa", { larg: 0.5 }),
calco: q(null, "Calço", "Pedaço de pranchão sob a base (distribui a carga no solo).", "pç", { L: 0.50, larg: 0.30, esp: 0.038 }, null, "R1", "—", true, "0,30 × 0,038 × 0,50 m e 9 kg/m: mesmo calço do tubo-roll (apostila R1); peso derivado do pranchão", { pesoPorM: 9 }),
escadaExterna: q(null, "Escada de acesso Ø48 × 2 m", "Escada de acesso externa, presa ao plano externo.", "pç", { L: 2.0 }, null, "M01", "3–6", true, "item do catálogo M01 (sem peso); usado também na linha roseta quando acesso = escada — conferir com o locador"),
tela: q(null, "Tela de proteção da fachada (m²)", "Tela da 1ª plataforma até 2 m acima da última (NR-18 18.12.15.1).", "m²", {}, null, "N18", "18.12.15.1", false, "peso SEM FONTE")
}
};
var u = [0.7, 1.0, 1.5, 2.0, 2.5, 3.0];
function v(ba) { return "200100" + ba; }
function w(ba) { return ba.map(v); }
var x = [
[1970, 500, 2000, "200"], [1170, 1000, 700, "201"], [1350, 1000, 1000, "202"], [1720, 1000, 1500, "203"], [2150, 1000, 2000, "204"], [2600, 1000, 2500, "205"], [3080, 1000, 3000, "206"],
[1620, 1500, 700, "207"], [1750, 1500, 1000, "208"], [2060, 1500, 1500, "209"], [2420, 1500, 2000, "210"], [2840, 1500, 2500, "211"], [3420, 1500, 3000, "212"],
[2090, 2000, 700, "213"], [2190, 2000, 1000, "214"], [2450, 2000, 1500, "215"], [2760, 2000, 2000, "217"], [3130, 2000, 2500, "218"], [3530, 2000, 3000, "219"]];
var y = {
id: "estribo", rotulo: "Multidirecional de estribo",
motor: { passoNo: 0.50, passoFonteId: "M01", hPecaBase: 0.20, regulMin: 0.05, rodapeAlt: 0.15, acessoComp: [1.0, 1.5, 2.0, 2.5], acessoForcado: 2.0, pisoModo: "plataformas", emenda: "espiga", diagModo: "tabela", ganchos: false, alcapaoNaLargura: false },
pecas: {
poste: p(null, w(["005", "003", "002", "001", "000"]), "Poste", "Poste do estribo.", "pç", "L", [0.5, 1.0, 1.5, 2.0, 3.0], null, "M01", "3", true, "passo do estribo (nó a cada 0,50 m) conforme o locador — M01 não diz o passo"),
posteCurto: [q(v("007"), "Poste 0,27 m com espiga", "Poste curto com espiga.", "pç", { L: 0.27 }, null, "M01", "3", true, "catálogo apenas"),
q(v("018"), "Poste 0,27 m sem espiga", "Poste curto sem espiga.", "pç", { L: 0.27 }, null, "M01", "3", true, "catálogo apenas"),
q(v("006"), "Poste 0,50 m sem espiga", "Poste sem espiga.", "pç", { L: 0.5 }, null, "M01", "3", true, "catálogo apenas"),
q(v("004"), "Poste 1,00 m sem espiga", "Poste sem espiga.", "pç", { L: 1.0 }, null, "M01", "3", true, "catálogo apenas")],
emenda: q(v("008"), "Espiga", "Espiga de emenda de postes.", "pç", {}, null, "M01", "3", true, "uma por emenda de postes (no estribo a emenda é pela espiga; não há pino trava no M01)"),
travessa: p(null, w(["101", "102", "103", "104", "105", "107", "108", "109"]), "Travessa", "Travessa simples do estribo.", "pç", "vao", [0.35, 0.50, 0.70, 1.00, 1.50, 2.00, 2.50, 3.00], null, "M01", "3", true, "8 medidas e 8 códigos; o 200100106 não existe no catálogo"),
travessaReforcada: p(null, w(["110", "111", "112", "113"]), "Travessa reforçada", "Travessa reforçada.", "pç", "vao", [1.5, 2.0, 2.5, 3.0], null, "M01", "3", true, "catálogo apenas"),
travessaDupla: p(null, w(["114", "115", "116", "118", "119", "120"]), "Travessa dupla", "Travessa dupla.", "pç", "vao", u, null, "M01", "3", true, "catálogo apenas"),
travessaIntermediaria: p(null, w(["122", "123", "124", "125", "126", "127"]), "Travessa intermediária", "Travessa intermediária.", "pç", "vao", u, null, "M01", "3", true, "catálogo apenas"),
diagonal: x.map(function (ba) { return q(v(ba[3]), "Diagonal", "Diagonal vertical: tabela comprimento da peça | altura × largura (M01 p.3). Levante 1,0 / 1,5 / 2,0 m (0,5 m só no vão de 2,0).", "pç", { alt: ba[1] / 1000, larg: ba[2] / 1000, L: ba[0] / 1000 }, null, "M01", "3", true, ""); }),
piso: p(null, w(["506", "507", "508", "509", "510", "511"]), "Plataforma 0,30 m", "Plataforma metálica 0,30 m de largura.", "pç", "L", u, null, "M01", "4", true, "", { larg: 0.30 })
.concat(p(null, w(["500", "501", "502", "503", "504", "505"]), "Plataforma 0,20 m", "Plataforma metálica 0,20 m de largura.", "pç", "L", u, null, "M01", "4", true, "", { larg: 0.20 })),
pisoAlcapao: p(null, w(["517", "512", "513", "515", "516"]), "Plataforma com escada", "Plataforma 0,60 m com alçapão e escada.", "pç", "L", [1.0, 1.5, 2.0, 2.5, 3.0], null, "M01", "4", true, "", { larg: 0.60 }),
alcapaoSemEscada: [q(v("561"), "Alçapão sem escada", "Plataforma 0,60 × 1,0 com alçapão (sem escada).", "pç", { larg: 0.60, L: 1.0 }, null, "M01", "4", true, "catálogo apenas")],
escadaAlcapao: [q(v("551"), "Escada para alçapão", "Escada para o alçapão.", "pç", {}, null, "M01", "4", true, "catálogo apenas")],
plataformaTriangular: [q(v("531"), "Plataforma triangular 1,0 × 1,0", "Plataforma triangular.", "pç", { L: 1.0, larg: 1.0 }, null, "M01", "4", true, "catálogo apenas")],
passadorS25: [q(v("585"), "Passador S25", "Passador S25.", "pç", {}, null, "M01", "4", true, "catálogo apenas")],
rodape: p(null, w(["449", "450", "451", "452", "453", "454", "455"]), "Rodapé metálico", "Rodapé do estribo.", "pç", "L", [0.5, 0.7, 1.0, 1.5, 2.0, 2.5, 3.0], null, "M01", "4", true, "o M01 não dá a altura: o motor adota 0,15 m (NR-18 18.9.4.2 c: mínimo 0,15 m) — confirmarRT", { alt: null }),
sapataFixa: [q("100305920", "Sapata simples fixa", "Sapata fixa bicromatizada.", "pç", {}, null, "M01", "3", true, "catálogo apenas")],
baseRegulavel: q("100306030", "Sapata ajustável Ø38", "Sapata ajustável bicromatizada Ø38.", "pç", { comprimento: null, regulagemMax: 0.25 }, null, "M01", "3", true, "o M01 não dá o curso da sapata; vale o limite de 0,25 m do motor (M02 p.10)"),
console: p(null, w(["300", "301", "302", "303"]), "Console", "Console.", "pç", "L", [0.30, 0.50, 0.70, 1.00], null, "M01", "3", true, "catálogo apenas; existe também o console 0,70 com ponta").concat([q(v("304"), "Console 0,70 m com ponta", "Console com ponta.", "pç", { L: 0.70 }, null, "M01", "3", true, "catálogo apenas")]),
abracFixa: q("100309004", "Abraçadeira fixa Ø48,2", "Abraçadeira revenida fixa para tubo Ø48,2.", "pç", {}, null, "M01", "4", true, ""),
abracGiratoria: q("100309002", "Abraçadeira giratória Ø48,2", "Abraçadeira revenida giratória para tubo Ø48,2.", "pç", {}, null, "M01", "4", true, "catálogo apenas"),
tubo: p(null, ["100309000", "100309001", "100309200", "100309300", "100309400", "100309500", "100309600", "100309700", "100309800", "100309900", "100310100", "100310200"], "Tubo galvanizado Ø48,2 × 3,0", "Tubo galvanizado Ø48,2 × 3,0 mm.", "pç", "L", [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0, 5.5, 6.0], null, "M01", "3", true, "no M1 só o tubo de 1,00 m da ancoragem", { D: 0.0482, parede: 0.003 }),
viga: p(null, w(["350", "351", "352"]), "Viga", "Viga.", "pç", "L", [4, 5, 6], null, "M01", "4", true, "catálogo apenas"),
trelica: p(null, w(["344", "346", "348", "624", "625", "626"]), "Treliça", "Treliça (largura × comprimento).", "pç", "L", [1.0, 2.0, 3.0, 1.0, 2.0, 3.0], null, "M01", "4", true, "catálogo apenas", { larg: [0.5, 0.5, 0.5, 1.0, 1.0, 1.0] }),
espigaTrelica: [q(v("355"), "Espiga para treliça", "Espiga para treliça.", "pç", {}, null, "M01", "4", true, "catálogo apenas")],
suporteTravessa: [q(v("140"), "Suporte da travessa", "Suporte da travessa.", "pç", {}, 0.75, "M01", "4", true, "o ÚNICO peso do M01; catálogo apenas")],
forcado: [q("100304120", "Forcado simples", "Forcado simples.", "pç", {}, null, "M01", "4", true, "catálogo apenas"), q("100304220", "Forcado duplo", "Forcado duplo.", "pç", {}, null, "M01", "4", true, "catálogo apenas")],
escadaExterna: q("100309023", "Escada de acesso Ø48 × 2 m", "Escada de acesso Ø48 × 2 m (prende ao plano externo, uma por levante).", "pç", { L: 2.0, D: 0.048 }, null, "M01", "4", true, ""),
acessoMateriais: [q(v("009"), "Poste 1000 com ligação", "Material de acesso.", "pç", { L: 1.0 }, null, "M01", "4", true, "catálogo apenas"),
q(v("015"), "Suporte para poste", "Material de acesso.", "pç", {}, null, "M01", "4", true, "catálogo apenas"),
q(v("718"), "Suporte simples para escada", "Material de acesso.", "pç", {}, null, "M01", "4", true, "catálogo apenas"),
q(v("719"), "Suporte duplo para escada", "Material de acesso.", "pç", {}, null, "M01", "4", true, "catálogo apenas"),
q(v("741"), "Degrau 1000", "Material de acesso.", "pç", { L: 1.0 }, null, "M01", "4", true, "catálogo apenas"),
q(v("582"), "Trava de degrau", "Material de acesso.", "pç", {}, null, "M01", "4", true, "catálogo apenas")],
escadaSuporteEsq: p(null, w(["710", "711", "712", "713", "714", "715", "716", "717", "701"]), "Escada suporte esquerdo", "Escada suporte esquerdo (2 a 10 degraus).", "pç", "degraus", [2, 3, 4, 5, 6, 7, 8, 9, 10], null, "M01", "4", true, "catálogo apenas"),
escadaSuporteDir: p(null, w(["702", "703", "704", "705", "706", "707", "708", "709", "700"]), "Escada suporte direito", "Escada suporte direito (2 a 10 degraus).", "pç", "degraus", [2, 3, 4, 5, 6, 7, 8, 9, 10], null, "M01", "4", true, "catálogo apenas"),
calco: q(null, "Calço", "Pedaço de pranchão sob a base.", "pç", { L: 0.50, larg: 0.30, esp: 0.038 }, null, "R1", "—", true, "mesmo calço do tubo-roll (apostila R1)", { pesoPorM: 9 }),
olhal: q(null, "Parafuso olhal", "Olhal da ancoragem.", "pç", {}, null, "M02", "21; 22", true, "o M01 não traz olhal nem chumbador: item genérico do M02 (sem código aqui; conferir o item da linha estribo com o locador)"),
chumbador: q(null, "Chumbador mecânico", "Chumbador PBI 5/8\".", "pç", { furoD: 0.020, furoProf: 0.070 }, null, "M02", "22", true, "idem: item genérico do M02"),
tela: q(null, "Tela de proteção da fachada (m²)", "Tela da 1ª plataforma até 2 m acima da última (NR-18 18.12.15.1).", "m²", {}, null, "N18", "18.12.15.1", false, "peso SEM FONTE")
}
};
y.diagonalPara = (function () {
var ba = {};
y.pecas.diagonal.forEach(function (ca) { var da = ca.medidas.larg.toFixed(2); (ba[da] = ba[da] || {})[ca.medidas.alt.toFixed(1)] = { cod: ca.cod, L: ca.medidas.L }; });
return ba;
})();
var z = {
versao: "M1", data: "2026-10-27", FONTES: o,
tubo: { cat: "HSS48.3X3.0", Dmm: 48.3, paredeNominalMm: 3.0, fonteId: "M02", obs: "M01: Ø48,20 × 3,0; M02: Ø48,3. Mesmo HSS48.3X3.0 do tubo-roll para o 3D e para o M3." },
linhas: { roseta: t, estribo: y },
diagonalPara: { "0.80": "DI01", "1.14": "DI02", "1.64": "DI03", "2.14": "DI04", "2.48": "DI05", "3.14": "DI06" }
};
var A = {
passoNo: { padrao: 0.50, fonteId: "M03", obs: "conexões a cada 0,50 m (M03 p.8; NR-18: \"rosetas fixas a intervalos regulares\"); estribo: passo conforme o locador" },
hPecaBase: { padrao: 0.20, fonteId: "M02", obs: "padrão/fallback 0,20 m (M1). Linha ROSETA: lê a cota 'posicaoDaRosetaAPartirDaBase' da família ra-andaime-m-peca-base (0,065 m, Layher B.S.9, secundária — familias-m-cotas.json, M2.1); estribo: o M01 não dá, fica 0,20" },
regulagemMin: { padrao: 0.05, fonteId: null, obs: "rosca mínima exposta da base: sem fonte (critério de modelagem para não deixar a base sem folga)" },
regulagemMax: { padrao: 0.25, fonteId: "M02", regra: true, max: 0.25, obs: "M02 p.10 e checklist item 15: regulagem máxima da sapata em condição normal; a NR não diz — vale o valor do fabricante e o motor nunca passa dele" },
larguraModulo: { padrao: 0.80, fonteId: "M02", obs: "uma travessa da linha (roseta 0,80; estribo 1,00 por padrão do motor)" },
offPiso: { padrao: 0, fonteId: null, obs: "o estrado encaixa na travessa no nível da roseta; se ficar acima, conferir o guarda-corpo" },
afastamento: { padrao: 0.15, fonteId: "M02", obs: "M02 p.15: travessas a 15 cm da fachada; checklist item 8: vão fachada-piso < 0,20 m" },
vaoMax: { padrao: 2.50, fonteId: "M02", obs: "vão longitudinal máximo adotado pela ESPEC; a carga do piso cai de 600 para 450 kgf/m² no piso de 2,48 m (M02 p.18)" },
levanteMax: { padrao: 2.0, fonteId: "M02", obs: "levante de 2,00 m (única diagonal da linha roseta)" },
diagCada: { padrao: 5, fonteId: "M02", obs: "M02 p.10/p.20: a cada 5 módulos, no mínimo um conjunto de diagonais, desde a base" },
ancH: { padrao: 6.0, fonteId: "R2", regra: true, max: 6.0, obs: "REGRA NBR 6494:1990 4.5.2 (exemplar não licenciado — conferir)" },
ancV: { padrao: 4.0, fonteId: "R2", regra: true, max: 6.0, obs: "REGRA NBR 6494:1990 4.5.2: ancH × ancV ≤ 36 m²" },
espPisoMetal: { padrao: 0.045, fonteId: null, obs: "espessura do piso metálico no 3D: nenhuma das fontes informa (mesmo valor provisório do tubo-roll)" },
larguraMinima: { padrao: 0.60, fonteId: "R2", regra: true, obs: "REGRA NBR 6494:1990 4.5.6: plataforma com largura ≥ 0,60 m" },
alturaLivreMin: { padrao: 1.75, fonteId: "R2", regra: true, obs: "REGRA NBR 6494:1990 4.5.6: altura livre ≥ 1,75 m entre pisos forrados" },
rodapeAlt: { padrao: 0.20, fonteId: "M02", obs: "rodapé metálico de encaixe, altura 0,20 m (estribo: 0,15 m, mínimo da NR-18 18.9.4.2 c, porque o M01 não dá a altura)" },
guardaSuperior: { padrao: 1.00, fonteId: "N18", regra: true, obs: "REGRA NR-18 18.12.15.2: travessão superior entre 1,00 e 1,20 m acima do estrado" },
cantoGraus: { padrao: 90, fonteId: null, obs: "cantos ortogonais (90° ± 5°) no M1; outros ângulos ligam-se com travessa em ângulo (30°–60°, M02 p.14) — conferir no projeto" }
};
function B(ba) { return z.linhas[String(ba)] || null; }
function C(ba, ca, da) {
for (var ea = 0; ea < ba.length; ea++) { var fa = ba[ea].medidas ? ba[ea].medidas[ca] : null; if (fa != null && Math.abs(fa - da) < 1e-6) return ba[ea]; }
return null;
}
function D(ba) {
if (!ba || !ba.fonteId) return "";
var ca = o[ba.fonteId];
return ba.fonteId + (ba.pagina ? " p." + ba.pagina : "") + (ca ? " — " + ca.rotulo : "");
}
var E = { ancPorCum: false, emendaNoTopo: false, ancSentido: false };
var F = { afastamento: 0.15, vaoMax: 2.50, levanteMax: 2.0, pisos: "todos", acesso: "alcapao", diagCada: 5, base: "regulavel", calco: true };
function G(ba) {
var ca = m(), da = ca && ca.PADRAO ? ca.PADRAO : {}, ea = ca && ca.NUMS ? ca.NUMS : [], fa = ca && ca.BOOLS ? ca.BOOLS : [];
var ga = h(da); ba = ba || {};
Object.keys(ba).forEach(function (ma) { if (ba[ma] != null && ba[ma] !== "") ga[ma] = h(ba[ma]); });
var ha = ba.aco != null && ba.x0 != null;
Object.keys(F).forEach(function (ma) {
var na = ba[ma] != null && ba[ma] !== "", oa = F[ma], pa = false;
if (na) pa = typeof oa === "number" ? c(ba[ma], NaN) === c(da[ma], NaN) : String(ba[ma]) === String(da[ma]);
if (!na || (ha && pa)) ga[ma] = oa;
});
ga.sistema = "multidirecional"; ga.linha = String(ga.linha == null || ga.linha === "" ? "roseta" : ga.linha).toLowerCase();
var ia = ba.larguraModulo != null && ba.larguraModulo !== "";
if (ga.linha === "estribo" && (!ia || c(ba.larguraModulo, NaN) === c(da.larguraModulo, NaN))) ga.larguraModulo = 1.00;
ea.forEach(function (ma) { ga[ma] = c(ga[ma], da[ma]); });
fa.forEach(function (ma) { ga[ma] = k(ga[ma]); });
if (String(ga.acesso) === "auto") {
var ja = B(ga.linha), ka = ja && ja.motor ? ja.motor.acessoComp : null, la = c(ga.vaoMax, 0);
ga.acesso = ka && ka.some(function (ma) { return ma <= la + 1e-9; }) ? "alcapao" : "escada";
}
return ga;
}
var H = 0.038;
function I(ba, ca) {
var da = ba.motor.hPecaBase;
if (ba.id !== "roseta") return { h: da, lido: true, fonte: "motor" };
var ea = ca !== undefined ? ca : b("FamiliasAndaimeMDados", "./familiasandaimemdados.js"), fa = null;
try { fa = ea.pecas["ra-andaime-m-peca-base"].cotas.posicaoDaRosetaAPartirDaBase.v; } catch (ga) { fa = null; }
if (typeof fa === "number" && isFinite(fa) && fa > 0 && fa < 1000) return { h: fa / 1000, lido: true, fonte: "familias-m-cotas.json (ra-andaime-m-peca-base, posicaoDaRosetaAPartirDaBase)" };
return { h: da, lido: false, fonte: "fallback do M1" };
}
function J(ba, ca) {
var da = ca.motor, ea = da.passoNo, fa = ba.calco ? H : 0, ga = I(ca), ha = ga.h, ia = da.regulMin, ja = ba.regulagemMax, ka = ba.altura, la = ba.offPiso;
var ma = la + fa + ha, na, oa = null, pa = null, qa = false, ra = null, sa = null;
for (na = 1; na <= 400; na++) {
var ta = ma + ia + ea * na, ua = ma + ja + ea * na;
if (ka >= ta - 1e-9 && ka <= ua + 1e-9) { oa = na; pa = Math.min(ja, Math.max(ia, ka - ma - ea * na)); qa = true; break; }
if (ta > ka + 1e-9) { sa = { m: na, hb: ia, topo: ta }; break; }
ra = { m: na, hb: ja, topo: ua };
}
if (oa == null) {
var va = sa;
if (ra && (!sa || (ka - ra.topo) < (sa.topo - ka) - 1e-9)) va = ra;
if (!va) return null;
oa = va.m; pa = va.hb;
}
var wa = fa + pa + ha, xa = Math.max(2, Math.floor(ba.levanteMax / ea + 1e-9)), ya = oa % xa, za = [0];
if (ya > 0) za.push(ya);
while (za[za.length - 1] < oa) za.push(za[za.length - 1] + xa);
var Aa = za.map(function (Fa, Ga) { var Ha = e(wa + ea * Fa); return { k: Ga, idx: Fa, y: Ha, yPiso: Ga > 0 ? e(Ha + la) : null, piso: false, papel: Ga === 0 ? "varredor" : "travessa" }; });
var Ba = Aa.length - 1, Ca = String(ba.pisos == null ? "todos" : ba.pisos).trim().toLowerCase(), Da = {};
Da[Ba] = true;
if (Ca === "todos") { for (var Ea = 1; Ea <= Ba; Ea++) Da[Ea] = true; }
else if (Ca !== "topo" && Ca !== "") {
String(ba.pisos).split(/[;\s]+/).forEach(function (Fa) {
var Ga = c(Fa, NaN); if (!isFinite(Ga) || Ga <= 0) return;
var Ha = 1, Ia = Infinity; for (var Ja = 1; Ja <= Ba; Ja++) { var Ka = Math.abs(Aa[Ja].yPiso - Ga); if (Ka < Ia - 1e-9) { Ia = Ka; Ha = Ja; } } Da[Ha] = true;
});
}
Aa.forEach(function (Fa) { Fa.piso = !!Da[Fa.k]; });
return { niveis: Aa, nL: Ba, m: oa, idxTopo: oa, hBase: e(pa), y0: e(wa), hCalco: fa, hPB: ha, hPBlido: ga.lido, alturaPiso: e(wa + ea * oa + la), alturaPedida: ka, exato: qa, passo: ea, q: xa, pisosK: Aa.filter(function (Fa) { return Fa.piso; }).map(function (Fa) { return Fa.k; }) };
}
function K(ba, ca) { return e(ba.y0 + ba.passo * ca); }
function L(ba, ca, da) {
if (!(da && da.length)) return null;
if (ba <= 1e-9) return ca === "ate" || ca === "cobrir" ? { seq: [], soma: 0 } : null;
var ea = da.map(function (qa) { return Math.round(qa * 100); }), fa = Math.max.apply(null, ea);
var ga = ca === "cobrir" ? Math.ceil(ba * 100 - 1e-6) : Math.floor(ba * 100 + 1e-6), ha = ca === "cobrir" ? ga + fa : ga;
var ia = [0], ja = [0], ka, la;
for (ka = 1; ka <= ha; ka++) {
ia[ka] = Infinity; ja[ka] = 0;
for (la = 0; la < ea.length; la++) { if (ka >= ea[la] && ia[ka - ea[la]] + 1 < ia[ka]) { ia[ka] = ia[ka - ea[la]] + 1; ja[ka] = ea[la]; } }
}
function ma(qa) { var ra = []; while (qa > 0) { ra.push(ja[qa] / 100); qa -= ja[qa]; } ra.sort(function (sa, ta) { return ta - sa; }); return ra; }
if (ca === "ate") {
for (ka = ga; ka >= 0; ka--) if (ia[ka] < Infinity) return { seq: ma(ka), soma: ka / 100 };
return { seq: [], soma: 0 };
}
var na = [];
for (ka = ga; ka <= ha; ka++) if (ia[ka] < Infinity) na.push({ n: ia[ka], s: ka });
na.sort(function (qa, ra) { return qa.n - ra.n || qa.s - ra.s; });
for (la = 0; la < na.length; la++) {
var oa = ma(na[la].s), pa = oa[oa.length - 1];
if (na[la].s / 100 - ba <= pa + 1e-6) return { seq: oa, soma: na[la].s / 100 };
}
return na.length ? { seq: ma(na[0].s), soma: na[0].s / 100 } : null;
}
function M(ba, ca) {
var da = ca - 0.10;
if (ba.motor.pisoModo === "n32") {
var ea = Math.floor(da / 0.32 + 1e-9), fa = []; for (var ga = 0; ga < ea; ga++) fa.push(0.32);
return { larguras: fa, util: e(ea * 0.32) };
}
var ha = null, ia, ja;
for (ia = 0; ia <= 12; ia++) for (ja = 0; ja <= 12; ja++) {
var ka = ia * 0.30 + ja * 0.20, la = ka - da;
if (la < -1e-9 || la > 0.05 + 1e-9) continue;
var ma = { n: ia + ja, sobra: la, a: ia, b: ja, soma: ka };
if (!ha || ma.n < ha.n || (ma.n === ha.n && ma.sobra < ha.sobra - 1e-9)) ha = ma;
}
if (!ha) return { larguras: [], util: 0 };
var na = []; for (ia = 0; ia < ha.a; ia++) na.push(0.30); for (ja = 0; ja < ha.b; ja++) na.push(0.20);
return { larguras: na, util: e(ha.soma) };
}
function N(ba, ca, da) {
var ea = ba.pecas.piso;
for (var fa = 0; fa < ea.length; fa++) if (Math.abs(ea[fa].medidas.larg - ca) < 1e-6 && Math.abs(ea[fa].medidas.L - da) < 1e-6) return ea[fa];
return null;
}
function O(ba, ca, da) {
if (ba.motor.diagModo === "levante2") {
if (Math.abs(da - 2.0) > 1e-6) return null;
var ea = C(ba.pecas.diagonal, "vao", ca); return ea ? { item: ea, L: ea.medidas.L, cod: ea.cod, estimada: false } : null;
}
var fa = ba.pecas.diagonal, ga;
for (ga = 0; ga < fa.length; ga++) if (Math.abs(fa[ga].medidas.alt - da) < 1e-6 && Math.abs(fa[ga].medidas.larg - ca) < 1e-6) return { item: fa[ga], L: fa[ga].medidas.L, cod: fa[ga].cod, estimada: false };
if ([0.5, 1.0, 1.5, 2.0].some(function (ha) { return Math.abs(ha - da) < 1e-6; })) return { item: null, L: d(i(da, ca)), cod: null, estimada: true };
return null;
}
function P(ba) {
var ca = G(ba), da = B(ca.linha), ea = n();
if (!da) return "Andaime multidirecional: linha «" + ca.linha + "» desconhecida — use roseta ou estribo.";
if (!ea) return "Andaime multidirecional: o módulo base (js/andaime.js) não carregou.";
var fa = da.motor, ga = ea.caminhoDe(ca), ha = ga.cam;
var ia = String(ca.caminho || "").trim(), ja = String(ca.contorno || "").trim(), ka = ea.lerCaminho(ca.caminho), la = ea.lerCaminho(ca.contorno);
if (ja && la.length < 3) return "Andaime: o contorno precisa de 3 pontos ou mais (x z; x z…).";
if (!(ja && la.length >= 3) && ia && ka.length < 2) return "Andaime: o caminho precisa de 2 pontos ou mais (x z; x z…).";
if (ca.fechado && !(la.length >= 3 || ka.length >= 3)) return "Andaime fechado (em volta de um equipamento): precisa de um contorno de 3 pontos ou mais.";
var ma = ga.fechado ? ha.length : ha.length - 1, na;
for (na = 0; na < ma; na++) { var oa = ha[na], pa = ha[(na + 1) % ha.length]; if (i(pa[0] - oa[0], pa[1] - oa[1]) < 0.30) return "Andaime: o trecho " + (na + 1) + " tem menos de 0,30 m (dois pontos quase no mesmo lugar)."; }
if (ha.length === 2 && !(ia || ja) && !(ca.comprimento >= 1 && ca.comprimento <= 200)) return "Andaime: comprimento de 1 a 200 m (clique o começo e o fim, ou digite).";
var qa = ga.fechado ? 0 : 1, ra = ga.fechado ? ha.length : ha.length - 1;
for (var sa = qa; sa < ra; sa++) {
var ta = ha[(sa - 1 + ha.length) % ha.length], ua = ha[sa], va = ha[(sa + 1) % ha.length];
var wa = [ua[0] - ta[0], ua[1] - ta[1]], xa = [va[0] - ua[0], va[1] - ua[1]];
var ya = Math.max(-1, Math.min(1, j(wa, xa) / (i(wa[0], wa[1]) * i(xa[0], xa[1]))));
var za = 180 - Math.acos(ya) / l;
if (za < 30 - 1e-6) return "Andaime: o encontro de " + f(za, 0) + "° é fechado demais para o andaime (mínimo 30°): divida em dois andaimes.";
}
if (!(ca.altura >= 0.5 && ca.altura <= 60)) return "Altura do piso de trabalho de 0,5 a 60 m.";
var Aa = da.pecas.travessa, Ba = ca.larguraModulo;
if (!C(Aa, "vao", Ba)) return "Largura " + f(Ba) + ": use uma travessa da linha (" + Aa.map(function (Ka) { return f(Ka.medidas.vao); }).join("; ") + ").";
var Ca = M(da, Ba);
if (!Ca.larguras.length) return "Largura " + f(Ba) + " m: nenhuma combinação de pisos da linha cobre o módulo (M01/M02). Escolha outra travessa de largura.";
if (Ca.util < A.larguraMinima.padrao - 1e-9) return "Largura útil do piso de " + f(Ca.util) + " m: a NBR 6494 (4.5.6) pede no mínimo 0,60 m. Escolha uma travessa de largura maior.";
if (!(ca.regulagemMax > 0 && ca.regulagemMax <= A.regulagemMax.max + 1e-9)) return "Regulagem máxima da base de " + f(ca.regulagemMax) + " m: o fabricante limita a 0,25 m em condição normal (M02 p.10 e checklist item 15). Use até 0,25 m.";
if (!(ca.afastamento >= 0.05 && ca.afastamento <= 0.60)) return "Afastamento da face de 0,05 a 0,60 m.";
if (!(ca.vaoMax >= Aa[0].medidas.vao - 1e-9 && ca.vaoMax <= 3.5)) return "Vão longitudinal máximo de " + f(Aa[0].medidas.vao) + " a 3,5 m (a menor travessa da linha é " + f(Aa[0].medidas.vao) + " m).";
if (!(ca.levanteMax >= 1 && ca.levanteMax <= 3)) return "Distância máxima entre níveis (levante) de 1,0 a 3,0 m.";
if (["alcapao", "escada", "nenhum"].indexOf(String(ca.acesso)) < 0) return "Acesso: alcapao, escada ou nenhum.";
if (["regulavel", "articulada"].indexOf(String(ca.base)) < 0) return "Base: regulável ou articulada (a linha multidirecional não tem base fixa nem rodízio no catálogo).";
if (["tubo", "gancho", "nenhuma"].indexOf(String(ca.ancoragem)) < 0) return "Ancoragem: tubo/gancho (o motor escolhe pelo afastamento) ou nenhuma.";
if (!(ca.diagCada >= 1)) return "Diagonais: uma torre a cada N vãos, N de 1 em diante.";
if (!(ca.ancH > 0 && ca.ancV > 0)) return "Ancoragem: os espaçamentos horizontal e vertical têm de ser maiores que zero.";
if (ca.ancoragem !== "nenhuma" && (ca.ancH > A.ancH.max + 1e-9 || ca.ancV > A.ancV.max + 1e-9 || ca.ancH * ca.ancV > 36 + 1e-9)) return "Ancoragem " + f(ca.ancH) + " × " + f(ca.ancV) + " m (" + f(ca.ancH * ca.ancV) + " m²): a NBR 6494 (4.5.2) pede amarração a no máximo 6,00 m nas duas direções e ao menos uma a cada 36,00 m². Diminua os espaçamentos.";
if (!(c(ca.acessoPos, 0) >= 0 && c(ca.acessoPos, 0) <= 1)) return "Posição do acesso de 0 a 1 ao longo do caminho (0 = 1º vão).";
var Da = 2 * fa.passoNo - ca.offPiso;
if (Da < A.guardaSuperior.padrao - 1e-9 || Da > 1.20 + 1e-9) return "Guarda-corpo: com o estrado a " + f(ca.offPiso) + " m do nó, o travessão superior fica a " + f(Da) + " m do estrado; a NR-18 (18.12.15.2) pede entre 1,00 e 1,20 m acima do estrado. Ajuste o nível do estrado (offPiso entre −0,20 e 0,00 m).";
if (ca.acesso === "alcapao") {
var Ea = fa.acessoComp.some(function (Ka) { return Ka <= ca.vaoMax + 1e-9; });
if (!Ea) return "Acesso por alçapão: precisa de um vão de " + fa.acessoComp.map(function (Ka) { return f(Ka); }).join(" ou ") + " m e o vão máximo é " + f(ca.vaoMax) + " m. Aumente o vão máximo ou use escada.";
}
var Fa = J(ca, da);
if (!Fa) return "Altura do piso: não foi possível compor os nós da linha para esta altura.";
if (ca.acesso === "nenhum" && Fa.niveis[Fa.pisosK[0]].yPiso > 1.0 + 1e-9) return "Sem acesso: a NR-18 (18.12.14) exige escada quando o piso de trabalho passa de 1,00 m (aqui o piso mais baixo está a " + f(Fa.niveis[Fa.pisosK[0]].yPiso) + " m). Escolha alçapão ou escada.";
for (var Ga = 1; Ga < Fa.pisosK.length; Ga++) {
var Ha = Fa.niveis[Fa.pisosK[Ga - 1]].yPiso, Ia = Fa.niveis[Fa.pisosK[Ga]].yPiso, Ja = (Ia - Ha) - A.espPisoMetal.padrao;
if (Ja < A.alturaLivreMin.padrao - 1e-9) return "Altura livre de " + f(Ja) + " m entre os pisos de " + f(Ha) + " e " + f(Ia) + " m: a NBR 6494 (4.5.6) pede no mínimo 1,75 m entre pisos forrados. Tire um dos pisos (pisos: topo) ou aumente o levante.";
}
return null;
}
function Q(ba) {
var ca = G(ba), da = P(ba);
if (da) return { ok: false, erro: da, avisos: [] };
var ea = B(ca.linha), fa = n(), ga = ea.motor, ha = ga.passoNo, ia = ca.larguraModulo, ja = ea.pecas;
var ka = [], la = {}, ma = [], na = {};
function oa(pd) { if (!la[pd]) { la[pd] = 1; ka.push(pd); } }
function pa(pd) { if (!na[pd]) { na[pd] = 1; ma.push(pd); } }
var qa = J(ca, ea), ra = qa.niveis, sa = qa.nL, ta = qa.idxTopo;
var ua = M(ea, ia), va = ua.larguras.length;
var wa = A.espPisoMetal.padrao;
oa("Espessura do piso metálico no 3D: nenhuma das fontes informa; usando " + f(wa, 3) + " m (provisório, confirmar com o responsável técnico).");
if (!qa.exato) oa("piso a " + f(qa.alturaPiso) + " m (pedido " + f(qa.alturaPedida) + " m, " + f(Math.abs(qa.alturaPiso - qa.alturaPedida), 3) + " m " + (qa.alturaPiso > qa.alturaPedida ? "acima" : "abaixo") + "): " + (ea.id === "roseta" ? "a roseta" : "o nó do estribo") + " anda de " + f(ha) + " em " + f(ha) + " m; a rosca da base fica em " + f(qa.hBase) + " m — altura alcançável mais próxima (no empate, a de cima).");
if (ca.vaoMax > 2.5 + 1e-9) oa("Vão máximo de " + f(ca.vaoMax) + " m passa de 2,50 m: a carga do piso cai (450 kgf/m² no piso de 2,48 m e 300 kgf/m² no de 3,14 m, M02 p.18) — confirmar com o responsável técnico.");
if (ca.afastamento > 0.20 + 1e-9) oa("Afastamento de " + f(ca.afastamento) + " m passa de 0,20 m (checklist M02 item 8, vão fachada-piso < 0,20 m): o guarda-corpo interno entra em todos os pisos.");
var xa = ra[0];
if (!qa.hPBlido) oa("Altura da 1ª roseta na peça base: os dados da família (js/familiasandaimemdados.js) não carregaram — usando o 0,20 m do M1 (fallback); conferir com o locador.");
var ya = fa.caminhoDe(ca), za = ya.cam, Aa = ya.fechado, Ba = za.length, Ca = Aa ? Ba : Ba - 1, Da;
if (Aa) { var Ea = fa.areaAssinada(za), Fa = Ea > 0 ? 1 : -1; Da = String(ca.lado) === "dentro" ? -Fa : Fa; }
else Da = String(ca.lado) === "direita" ? -1 : 1;
var Ga = [], Ha, Ia = 0;
for (Ha = 0; Ha < Ca; Ha++) {
var Ja = za[Ha], Ka = za[(Ha + 1) % Ba], La = i(Ka[0] - Ja[0], Ka[1] - Ja[1]), Ma = [(Ka[0] - Ja[0]) / La, (Ka[1] - Ja[1]) / La];
Ga.push({ ti: Ha, P: Ja, L: La, u: Ma, ns: [Da * Ma[1], -Da * Ma[0]], cumIni: Ia, e: 0, wI: ca.afastamento, wE: ca.afastamento + ia, seq: [], st: [], cells: [] });
Ia += La;
}
function Na(pd, qd, rd) { return [pd.P[0] + pd.u[0] * qd + pd.ns[0] * rd, pd.P[1] + pd.u[1] * qd + pd.ns[1] * rd]; }
var Oa = [];
for (Ha = 0; Ha < Ca; Ha++) {
if (!Aa && Ha === Ca - 1) { Oa.push(null); continue; }
var Pa = Ga[Ha], Qa = Ga[(Ha + 1) % Ca], Ra = Math.max(-1, Math.min(1, j(Pa.u, Qa.u))), Sa = 180 - Math.acos(Ra) / l;
if (Math.abs(Sa - 90) <= 5) Oa.push(j(Pa.ns, Qa.u) <= 1e-9 ? "convexo" : "concavo");
else {
Oa.push("livre");
oa("Canto de " + f(Sa, 0) + "° entre os trechos " + (Ha + 1) + " e " + (((Ha + 1) % Ca) + 1) + ": ligar com travessa em ângulo (30°–60°, M02 p.14) — conferir no projeto. Os trechos ficam separados, sem piso no canto.");
pa("Canto de " + f(Sa, 0) + "° (trechos " + (Ha + 1) + " e " + (((Ha + 1) % Ca) + 1) + "): ligação em ângulo fora do M1 — o responsável técnico define o encontro.");
}
}
var Ta = [];
ja.travessa.forEach(function (pd) {
var qd = pd.medidas.vao; if (qd > ca.vaoMax + 1e-9) return;
if (ga.pisoModo === "plataformas" && !ja.piso.some(function (rd) { return Math.abs(rd.medidas.L - qd) < 1e-6; })) return;
Ta.push(qd);
});
Ta.sort(function (pd, qd) { return pd - qd; });
if (!Ta.length) return { ok: false, erro: "Nenhuma travessa da linha cabe no vão máximo de " + f(ca.vaoMax) + " m.", avisos: ka };
function Ua(pd) { return ga.acessoComp.some(function (qd) { return Math.abs(qd - pd) < 1e-6; }); }
var Va = ca.acesso === "alcapao" ? Math.max(0, Math.min(1, c(ca.acessoPos, 0))) * Ia : -1, Wa = -1;
if (Va >= 0) { for (Ha = 0; Ha < Ca; Ha++) if (Va <= Ga[Ha].cumIni + Ga[Ha].L + 1e-9 || Ha === Ca - 1) { Wa = Ha; break; } }
function Xa(pd, qd, rd) {
var sd = rd === Wa, td = L(pd, qd, Ta);
if (!td) return null;
if (!sd) return { outros: td.seq, acc: null, soma: td.soma };
var ud = -1, vd;
for (vd = 0; vd < td.seq.length; vd++) if (Ua(td.seq[vd])) { ud = vd; break; }
if (ud >= 0) { var wd = td.seq.slice(); var xd = wd.splice(ud, 1)[0]; return { outros: wd, acc: xd, soma: td.soma }; }
var yd = ga.acessoForcado, zd = Ta.indexOf(yd) >= 0 ? yd : null;
if (zd == null) { for (vd = Ta.length - 1; vd >= 0; vd--) if (Ua(Ta[vd])) { zd = Ta[vd]; break; } }
if (zd == null) return null;
var Ad = qd === "cobrir" ? L(pd - zd, "cobrir", Ta) : (pd - zd >= -1e-9 ? L(pd - zd, "ate", Ta) : null);
if (!Ad) return null;
oa("O vão de acesso de " + f(zd) + " m não saiu da combinação mais curta: forcei um vão desse comprimento na posição do acesso e recombinei o resto (M02 p.18: o alçapão tem o comprimento do vão).");
return { outros: Ad.seq, acc: zd, soma: Ad.soma + zd };
}
var Ya, Za, _a, $a, ab, bb = 0;
for (;;) {
Ya = []; Za = false; $a = null; ab = -1;
var cb = -1; for (Ha = 0; Ha < Ca; Ha++) if (Oa[Ha] === "livre") { cb = Ha; break; }
if (Aa && cb < 0) { Ya.push([]); for (Ha = 0; Ha < Ca; Ha++) Ya[0].push(Ha); Za = true; }
else {
var db = Aa ? (cb + 1) % Ca : 0, eb = [];
for (_a = 0; _a < Ca; _a++) { var fb = (db + _a) % Ca; eb.push(fb); if (Oa[fb] === "livre" || Oa[fb] == null) { Ya.push(eb); eb = []; } }
if (eb.length) Ya.push(eb);
}
Ya.forEach(function (pd) {
if ($a || ab >= 0) return;
var qd = pd.length, rd = [], sd = [], td = [], ud, vd, wd;
for (wd = 0; wd < qd; wd++) rd.push(0);
function xd(Vd) {
var Wd = Vd > 0 ? Vd - 1 : (Za ? qd - 1 : -1);
if (Wd < 0) return 0;
var Xd = ca.afastamento + rd[Wd];
return Oa[pd[Wd]] === "convexo" ? -Xd : Xd + ia;
}
for (ud = 0; ud < (Za ? 12 : 1); ud++) {
vd = false;
for (wd = 0; wd < qd && !$a; wd++) {
var yd = pd[wd], zd = Ga[yd], Ad = xd(wd), Bd = wd < qd - 1 ? wd + 1 : (Za ? 0 : -1), Cd, Dd, Ed, Fd = null;
if (Bd < 0) { Cd = zd.L - Ad; Dd = "cobrir"; }
else if (Oa[yd] === "convexo") { Cd = zd.L + ca.afastamento - Ad; Dd = "cobrir"; }
else { Cd = zd.L - ca.afastamento - ia - Ad; Dd = "ate"; }
if (Bd >= 0 && Cd < -1e-9) { $a = "Andaime: o trecho " + (yd + 1) + " é curto demais para os dois cantos (faltam " + f(-Cd) + " m de comprimento): afaste os pontos ou use outro afastamento."; break; }
Ed = Xa(Cd, Dd, yd);
if (!Ed) { $a = "Andaime: não consegui compor os vãos do trecho " + (yd + 1) + " com as travessas da linha (vão máximo " + f(ca.vaoMax) + " m)."; break; }
if (Bd < 0 && !Ed.outros.length && Ed.acc == null) Ed = { outros: [Ta[0]], acc: null, soma: Ta[0] };
td[wd] = Ed; sd[wd] = Ed.soma;
if (Bd >= 0) { Fd = Oa[yd] === "convexo" ? Ed.soma - Cd : Cd - Ed.soma; if (Math.abs(rd[Bd] - Fd) > 1e-6) { rd[Bd] = Fd; vd = true; } }
}
if ($a || !vd) break;
}
if ($a) return;
if (Za) {
for (wd = 0; wd < qd; wd++) {
var Gd = pd[wd], Hd = xd(wd), Id = wd < qd - 1 ? wd + 1 : 0, Jd = ca.afastamento + rd[Id];
var Kd = Oa[Gd] === "convexo" ? Ga[Gd].L + Jd : Ga[Gd].L - Jd - ia;
if (Math.abs((Kd - Hd) - sd[wd]) > 1e-4) { ab = Gd; return; }
}
}
for (wd = 0; wd < qd; wd++) {
var Ld = Ga[pd[wd]], Md = td[wd];
Ld.e = rd[wd]; Ld.wI = ca.afastamento + rd[wd]; Ld.wE = Ld.wI + ia; Ld.sS = xd(wd); Ld.cadeiaIdx = wd; Ld.cadeia = pd; Ld.fimLivre = wd === qd - 1 && !Za;
Ld.temCanto = wd < qd - 1 || Za; Ld.tipoCanto = Oa[pd[wd]];
var Nd = Md.outros.slice(), Od = Nd;
if (Md.acc != null) {
var Pd = Math.max(0, Math.min(Md.soma, (Va - Ld.cumIni) - Ld.sS)), Qd = 0, Rd = Infinity, Sd = 0, Td;
for (Td = 0; Td <= Nd.length; Td++) {
var Ud = Math.abs(Sd + Md.acc / 2 - Pd); if (Ud < Rd - 1e-9) { Rd = Ud; Qd = Td; }
if (Td < Nd.length) Sd += Nd[Td];
}
Od = Nd.slice(0, Qd).concat([Md.acc], Nd.slice(Qd)); Ld.accIdx = Qd;
} else Ld.accIdx = -1;
Ld.seq = Od;
if (Ld.e > 0.02) oa("Trecho " + (Ld.ti + 1) + ": para fechar o canto com travessas do catálogo o afastamento da face ficou em " + f(Ld.wI) + " m (nominal " + f(ca.afastamento) + " m, +" + f(Ld.e, 3) + " m).");
if (Ld.wI > 0.45 + 1e-9) oa("Trecho " + (Ld.ti + 1) + ": afastamento de " + f(Ld.wI) + " m passa de 0,45 m — a ancoragem passa a ser por tubo + 2 abraçadeiras fixas.");
}
});
if (ab >= 0 && bb < Ca) {
var gb = ab, hb = (ab + 1) % Ca;
Oa[gb] = "livre"; bb++;
oa("Contorno fechado: as travessas do catálogo não fecham o anel no canto entre os trechos " + (gb + 1) + " e " + (hb + 1) + " — o canto ficou separado (sem piso no canto, cabeceira nos dois lados).");
pa("Canto entre os trechos " + (gb + 1) + " e " + (hb + 1) + ": o reticulado não fechou o anel; ligar com travessa em ângulo/ajuste de projeto — o responsável técnico define o encontro. (Ou ajuste os lados do contorno a medidas que fechem com as travessas da linha.)");
continue;
}
break;
}
if ($a) return { ok: false, erro: $a, avisos: ka };
var ib = [];
function jb(pd) { while (ib[pd].alias != null) pd = ib[pd].alias; return pd; }
function kb(pd) {
for (var qd = 0; qd < ib.length; qd++) if (ib[qd].alias == null && i(ib[qd].x - pd[0], ib[qd].z - pd[1]) < 0.02) return qd;
ib.push({ x: pd[0], z: pd[1], alias: null }); return ib.length - 1;
}
function lb(pd, qd) { pd = jb(pd); qd = jb(qd); if (pd !== qd) ib[pd].alias = qd; }
var mb = [], nb = [], ob = 0;
Ya.forEach(function (pd) {
pd.forEach(function (qd, rd) {
var sd = Ga[qd], td = sd.sS, ud = [], vd;
function wd(Hd, Id, Jd) { var Kd = { id: nb.length, trecho: sd.ti, s: Hd, I: Id != null ? Id : kb(Na(sd, Hd, sd.wI)), O: Jd != null ? Jd : kb(Na(sd, Hd, sd.wE)), cum: sd.cumIni + Hd }; nb.push(Kd); ud.push(Kd); return Kd; }
var xd = rd > 0 ? Ga[pd[rd - 1]] : null, yd = null, zd = null;
if (xd && xd.tipoCanto !== "livre") {
var Ad = xd.st, Bd = Ad[Ad.length - 2], Cd = Ad[Ad.length - 1];
if (xd.tipoCanto === "convexo") { yd = Bd.I; zd = Cd.I; } else { yd = Cd.O; zd = Bd.O; }
}
wd(td, yd, zd);
for (vd = 0; vd < sd.seq.length; vd++) { td += sd.seq[vd]; wd(td); }
if (sd.temCanto && sd.tipoCanto !== "livre") { td += ia; wd(td); }
sd.st = ud;
if (rd === 0 && !Za) ud[0].forca = true;
if (xd && xd.tipoCanto !== "livre") ud[0].forca = true;
if (Za && rd === 0) ud[0].forca = true;
if (sd.fimLivre) ud[ud.length - 1].forca = true;
if (sd.temCanto && sd.tipoCanto !== "livre") { ud[ud.length - 1].forca = true; if (ud.length >= 2) ud[ud.length - 2].forca = true; }
var Dd = sd.seq.length, Ed = 0;
for (vd = 0; vd + 1 < ud.length; vd++) {
var Fd = sd.temCanto && sd.tipoCanto !== "livre" && vd === ud.length - 2;
var Gd = { id: mb.length, trecho: sd.ti, kind: Fd ? "canto" : "vao", v: Fd ? -1 : Ed, s0: ud[vd].s, s1: ud[vd + 1].s, L: Fd ? ia : sd.seq[vd], a: ud[vd], b: ud[vd + 1], first: vd === 0, last: vd === ud.length - 2, acesso: false };
if (!Fd) { if (sd.accIdx === vd) Gd.acesso = true; Ed++; ob++; }
mb.push(Gd); sd.cells.push(Gd);
}
if (Dd === 0 && !sd.temCanto) oa("Trecho " + (sd.ti + 1) + " ficou sem vãos.");
});
});
if (Za) {
var pb = Ya[0], qb = Ga[pb[0]], rb = Ga[pb[pb.length - 1]], sb = rb.st, tb = sb[sb.length - 2], ub = sb[sb.length - 1];
if (rb.tipoCanto === "convexo") { lb(qb.st[0].I, tb.I); lb(qb.st[0].O, ub.I); } else { lb(qb.st[0].I, ub.O); lb(qb.st[0].O, tb.O); }
}
var vb = {}, wb = [];
function xb(pd, qd, rd, sd, td, ud) {
pd = jb(pd); qd = jb(qd); if (pd === qd) return;
var vd = pd < qd ? pd + "|" + qd : qd + "|" + pd, wd = vb[vd];
if (!wd) { wd = { id: wb.length, a: pd < qd ? pd : qd, b: pd < qd ? qd : pd, L: rd, tipo: sd, papel: td, ti: ud, cont: 0 }; vb[vd] = wd; wb.push(wd); }
wd.cont++;
}
mb.forEach(function (pd) {
var qd = Ga[pd.trecho], rd = pd.kind === "canto", sd = qd.tipoCanto === "convexo";
xb(pd.a.I, pd.b.I, pd.L, "long", "int", qd.ti);
xb(pd.a.O, pd.b.O, pd.L, "long", rd && !sd ? "tr" : "ext", qd.ti);
xb(pd.a.I, pd.a.O, ia, "transv", pd.first && (qd.cadeiaIdx === 0 && !Za) ? "cab" : "tr", qd.ti);
var td = "tr";
if (pd.last) { if (qd.fimLivre) td = "cab"; else if (rd) td = sd ? "cabCanto" : "int"; }
xb(pd.b.I, pd.b.O, ia, "transv", td, qd.ti);
});
var yb = Math.max(0, (ia - ua.util) / 2), zb = {};
function Ab(pd) { var qd = Ga[pd].wI + yb, rd = ca.guardaInterno || qd > 0.20 + 1e-9; if (rd && !ca.guardaInterno && !zb[pd]) { zb[pd] = 1; oa("Vão entre a fachada e o piso de " + f(qd) + " m no trecho " + (pd + 1) + " (passa de 0,20 m, checklist M02 item 8): o guarda-corpo do lado da fachada entra em todos os pisos desse trecho."); } return rd; }
wb.forEach(function (pd) {
pd.guarda = pd.cont === 1 && (pd.papel === "ext" || pd.papel === "cab" || pd.papel === "cabCanto");
pd.guardaInt = pd.cont === 1 && (pd.papel === "int") && Ab(pd.ti);
});
var Bb = {}, Cb = [];
function Db(pd) { var qd = jb(pd); if (!Bb[qd]) { Bb[qd] = { id: Cb.length, key: "P" + Cb.length, no: qd, x: e(ib[qd].x), z: e(ib[qd].z), inner: false, outer: false, cab: false, guarda: false, ext: false }; Cb.push(Bb[qd]); } return Bb[qd]; }
wb.forEach(function (pd) {
var qd = Db(pd.a), rd = Db(pd.b);
[qd, rd].forEach(function (sd) {
if (pd.papel === "int") sd.inner = true;
if (pd.guarda) { sd.outer = true; sd.ext = true; sd.guarda = true; if (pd.papel === "cab") sd.cab = true; }
if (pd.guardaInt) sd.guarda = true;
});
});
nb.forEach(function (pd) { Db(pd.I).interno = true; Db(pd.O).externo = true; });
var Eb = ca.faceAte == null || ca.faceAte === "" ? null : c(ca.faceAte, null);
var Fb = ta + 4;
var Gb = K(qa, Fb);
var Hb = !!(ca.tela && ca.ancTopo && ca.ancoragem !== "nenhuma" && (Eb == null || Eb >= Gb + 0.10 - 1e-9));
if (ca.tela && ca.ancTopo && ca.ancoragem !== "nenhuma" && !Hb) oa("ancTopo desligado: a face/estrutura só vai até " + f(Eb) + " m e a ancoragem do topo ficaria a " + f(Gb) + " m — o balanço da tela é verificado como balanço.");
if (Hb && Eb == null) pa("ancTopo: confirmar pelo RT que há onde ancorar a " + f(Gb) + " m (face/estrutura existente até essa cota); informe faceAte.");
var Ib = [], Jb = [], Kb = {}, Lb = 0, Mb = 0;
function Nb(pd, qd, rd, sd, td) {
var ud = d(qd[0]) + "," + d(qd[1]) + "," + d(qd[2]), vd = d(rd[0]) + "," + d(rd[1]) + "," + d(rd[2]), wd = ud < vd ? ud + "|" + vd : vd + "|" + ud;
if (Kb[wd]) return Kb[wd];
var xd = { id: "B" + (++Lb), papel: pd, a: [e(qd[0]), e(qd[1]), e(qd[2])], b: [e(rd[0]), e(rd[1]), e(rd[2])], L: sd, cod: "tubo", codCat: null };
if (td) Object.keys(td).forEach(function (yd) { xd[yd] = td[yd]; });
Ib.push(xd); Kb[wd] = xd; return xd;
}
function Ob(pd, qd, rd, sd) { var td = { id: "C" + (++Mb), tipo: pd, pos: [e(qd[0]), e(qd[1]), e(qd[2])], barras: rd }; if (sd) Object.keys(sd).forEach(function (ud) { td[ud] = sd[ud]; }); Jb.push(td); return td; }
function Pb(pd, qd) { return [ib[pd].x, qd, ib[pd].z]; }
var Qb = ja.poste.map(function (pd) { return pd.medidas.L; }).sort(function (pd, qd) { return qd - pd; });
var Rb = 0;
Cb.forEach(function (pd) {
var qd = ta + (ca.tela && (pd.ext || pd.interno) ? 4 : (pd.guarda ? 2 : 0));
if (Hb) qd = Math.max(qd, Fb);
pd.topIdx = qd;
var rd = qd * ha, sd = pd.ext ? 3.0 : 2.0, td = [], ud = rd, vd, wd = rd, xd = null;
if (!ca.tela && pd.ext && qd > ta && sa >= 2 && !E.emendaNoTopo) {
var yd = e(ra[sa - 1].y - qa.y0), zd = e(rd - yd);
if (yd >= 0.5 - 1e-9 && zd <= 3.0 + 1e-9 && C(ja.poste, "L", zd)) { wd = yd; xd = zd; }
else oa("Poste externo sem tela: não consegui pôr a última emenda no penúltimo nível (peça de cima de " + f(zd) + " m): a emenda fica acima do último nó — o RT confere o balanço do guarda-corpo.");
}
if (wd <= sd + 1e-9) { td.push(wd); ud = 0; } else { td.push(sd); ud = wd - sd; }
ud = ud > 0 ? ud : 0;
while (ud > 1e-9) { var Ad = null; for (vd = 0; vd < Qb.length; vd++) if (Qb[vd] <= ud + 1e-9 && Qb[vd] <= 3.0 + 1e-9) { Ad = Qb[vd]; break; } if (Ad == null) break; td.push(Ad); ud -= Ad; }
if (xd != null) td.push(xd);
var Bd = qa.y0, Cd = [], Dd;
td.forEach(function (Ed, Fd) {
Dd = C(ja.poste, "L", Ed);
if (!Dd) pa("Poste de " + f(Ed) + " m não existe no catálogo da linha " + ea.id + ": confirmar a composição dos postes com o locador.");
var Gd = Nb("poste", Pb(pd.no, Bd), Pb(pd.no, Bd + Ed), Ed, { poste: pd.key, linha: pd.ext ? "e" : "i", nivel: null });
Gd.cod = "poste"; Gd.codCat = Dd ? Dd.cod : null; Cd.push({ id: Gd.id, y1: Bd + Ed });
Bd += Ed;
if (Fd < td.length - 1) { Rb++; }
});
for (vd = 0; vd + 1 < Cd.length; vd++) Ob("espigao", [ib[pd.no].x, Cd[vd].y1, ib[pd.no].z], [Cd[vd].id, Cd[vd + 1].id], { pino: 1 });
pd.barras = Cd; pd.nPecas = td.length; pd.pecas = td;
});
function Sb(pd) { var qd = C(ja.travessa, "vao", pd); return qd ? qd.cod : null; }
ra.forEach(function (pd) {
wb.forEach(function (qd) {
var rd = Nb(qd.tipo === "long" ? "travessa" : "transversal", Pb(qd.a, pd.y), Pb(qd.b, pd.y), qd.L, { nivel: pd.k, linha: qd.papel === "int" ? "i" : (qd.papel === "ext" ? "e" : "t"), trecho: qd.ti });
if (rd.codCat == null) { rd.cod = "travessa"; rd.codCat = Sb(qd.L); }
});
});
var Tb = [], Ub = 0;
qa.pisosK.forEach(function (pd) {
var qd = ra[pd];
wb.forEach(function (rd) {
if (!(rd.guarda || rd.guardaInt)) return;
[[qd.idx + 2, "guarda"], [qd.idx + 1, "intermediaria"]].forEach(function (ud) {
var vd = Nb(ud[1], Pb(rd.a, K(qa, ud[0])), Pb(rd.b, K(qa, ud[0])), rd.L, { nivel: pd, linha: rd.papel === "int" ? "i" : "e", trecho: rd.ti, cabeceira: rd.papel === "cab" });
if (vd.papel === ud[1]) { vd.cod = "travessa"; vd.codCat = Sb(rd.L); }
});
var sd = C(ja.rodape, "L", rd.L), td = sd && sd.medidas.alt != null ? sd.medidas.alt : ga.rodapeAlt;
if (!sd) pa("Rodapé de " + f(rd.L) + " m não existe no catálogo da linha " + ea.id + ": confirmar com o locador.");
if (ga.pisoModo === "plataformas") pa("Rodapé do estribo: o M01 não dá a altura; adotados " + f(td) + " m (NR-18 18.9.4.2 c: mínimo 0,15 m) — confirmar com o locador.");
Tb.push({ id: "RD" + (++Ub), cod: "rodape", codCat: sd ? sd.cod : null, nivel: pd, a: [e(ib[rd.a].x), qd.yPiso, e(ib[rd.a].z)], b: [e(ib[rd.b].x), qd.yPiso, e(ib[rd.b].z)], L: rd.L, alt: td, esp: ca.rodapeEsp, yTopo: e(qd.yPiso + td), cabeceira: rd.papel === "cab", trecho: rd.ti });
});
});
if (ca.tela) {
var Vb = {}; nb.forEach(function (pd) { var qd = jb(pd.I), rd = jb(pd.O); Vb[qd < rd ? qd + "|" + rd : rd + "|" + qd] = true; });
wb.forEach(function (pd) {
if (pd.tipo === "transv" || Vb[pd.a + "|" + pd.b]) {
[ta + 2, ta + 4].forEach(function (qd) {
var rd = Nb("transversal", Pb(pd.a, K(qa, qd)), Pb(pd.b, K(qa, qd)), pd.L, { nivel: sa, linha: "t", trecho: pd.ti, topo: true, idxNo: qd });
if (rd.papel === "transversal" && rd.codCat == null) { rd.cod = "travessa"; rd.codCat = Sb(pd.L); }
});
} else if (pd.tipo === "long" && pd.guarda && pd.papel === "ext") {
[ta + 3, ta + 4].forEach(function (qd) {
var rd = Nb("travessa", Pb(pd.a, K(qa, qd)), Pb(pd.b, K(qa, qd)), pd.L, { nivel: sa, linha: "e", trecho: pd.ti, topo: true, idxNo: qd });
if (rd.papel === "travessa" && rd.codCat == null) { rd.cod = "travessa"; rd.codCat = Sb(pd.L); }
});
}
});
}
var Wb = 0, Xb = 0, Yb = {};
var Zb = 2.0, _b = ra[0].y, $b = ra[sa].y, ac = [];
for (var bc = _b; bc + Zb <= $b + 1e-6; bc += Zb) ac.push([e(bc), e(bc + Zb)]);
if (!ac.length) ac.push([e(_b), e($b)]);
else if (ac[ac.length - 1][1] < $b - 1e-6) { ac.push([e($b - Zb), e($b)]); ac.sobreposto = true; }
function cc(pd) { return ac.sobreposto && pd === ac.length ? (pd - 1) % 2 === 1 : pd % 2 === 1; }
function dc(pd, qd, rd, sd, td, ud, vd, wd, xd, yd) {
var zd = O(ea, vd, ud);
if (!zd) { var Ad = pd + "|" + f(vd) + "|" + f(ud); if (!Yb[Ad]) { Yb[Ad] = 1; oa("Sem diagonal no catálogo da linha " + ea.id + " para vão de " + f(vd) + " m e levante de " + f(ud) + " m — o plano fica sem contraventamento nesse levante."); pa("Diagonal ausente (vão " + f(vd) + " m, levante " + f(ud) + " m): o catálogo da linha " + ea.id + " não tem essa peça — o RT define o contraventamento."); } return null; }
if (zd.estimada) pa("Diagonal do estribo (alt " + f(ud) + " × larg " + f(vd) + "): a tabela do M01 p.3 não foi transcrita — comprimento geométrico " + f(zd.L) + " m, sem código.");
var Bd = Nb(pd, Pb(qd, rd), Pb(sd, td), zd.L, yd);
Bd.cod = "diagonal"; Bd.codCat = zd.cod; Bd.estimada = zd.estimada; Bd.Lgeom = d(i(i(ib[sd].x - ib[qd].x, ib[sd].z - ib[qd].z), td - rd));
if (pd === "diagonal") Wb++; else Xb++;
return Bd;
}
Ga.forEach(function (pd) {
pd.cells.forEach(function (qd) {
if (qd.kind !== "vao" || qd.v % Math.max(1, Math.round(ca.diagCada)) !== 0) return;
for (var rd = 1; rd <= ac.length; rd++) {
var sd = ac[rd - 1][0], td = ac[rd - 1][1], ud = d(td - sd), vd = cc(rd), wd = jb(qd.a.O), xd = jb(qd.b.O);
dc("diagonal", vd ? wd : xd, sd, vd ? xd : wd, td, ud, qd.L, pd.ti, rd, { lance: rd, trecho: pd.ti });
}
});
});
if (ca.diagTransv) {
var ec = [];
Ga.forEach(function (pd) {
if (!pd.cells.length) return;
if (pd.cadeiaIdx === 0 && !Za) ec.push(pd.st[0]);
if (pd.fimLivre) ec.push(pd.st[pd.st.length - 1]);
else if (pd.temCanto && pd.tipoCanto !== "livre") ec.push(pd.st[pd.st.length - 1]);
});
ec.forEach(function (pd) {
for (var qd = 1; qd <= ac.length; qd++) {
var rd = ac[qd - 1][0], sd = ac[qd - 1][1], td = cc(qd);
dc("diagonalTransv", td ? jb(pd.I) : jb(pd.O), rd, td ? jb(pd.O) : jb(pd.I), sd, d(sd - rd), ia, pd.trecho, qd, { lance: qd, estacao: pd.id });
}
});
}
var fc = [], gc = 0, hc = 0, ic = null;
var jc = ua.larguras.slice(), kc = ua.util;
function lc(pd, qd, rd, sd, td, ud) {
var vd = pd.wI + (ia - kc) / 2, wd;
td.forEach(function (xd, yd) {
var zd = vd + xd / 2, Ad = Na(pd, qd.s0, zd), Bd = Na(pd, qd.s1, zd), Cd = ga.pisoModo === "n32" ? C(ja.piso, "L", qd.L) : N(ea, xd, qd.L);
if (!Cd) { oa("Piso de " + f(xd) + " × " + f(qd.L) + " m não existe no catálogo da linha " + ea.id + "."); }
var Dd = { id: "P" + (++gc), tipo: "metalico", cod: "piso", codCat: Cd ? Cd.cod : null, nivel: rd, trecho: pd.ti, celula: qd.id, slot: yd, a: [e(Ad[0]), e(sd - wa / 2), e(Ad[1])], b: [e(Bd[0]), e(sd - wa / 2), e(Bd[1])], L: qd.L, larg: xd, esp: wa, yTopo: e(sd) };
if (ud) Object.keys(ud).forEach(function (Ed) { Dd[Ed] = ud[Ed]; });
fc.push(Dd); hc += qd.L * xd;
if (Cd && Cd.cargaKgfM2 != null) ic = ic == null ? Cd.cargaKgfM2 : Math.min(ic, Cd.cargaKgfM2);
vd += xd;
});
}
mb.forEach(function (pd) {
var qd = Ga[pd.trecho];
ra.forEach(function (rd) {
var sd = pd.acesso && ca.acesso === "alcapao";
if (rd.k === 0) { if (sd) lc(qd, pd, 0, rd.y + ca.offPiso, jc, { apoioEscada: true }); return; }
if (!rd.piso) return;
if (!sd) { lc(qd, pd, rd.k, rd.yPiso, jc); return; }
var td = rd.k % 2 === 1 ? "inicio" : "fim";
if (ga.alcapaoNaLargura) {
var ud = ja.pisoAlcapao[0], vd = qd.wI + (ia - kc) / 2 + kc / 2, wd = Na(qd, pd.s0, vd), xd = Na(qd, pd.s1, vd);
fc.push({ id: "P" + (++gc), tipo: "alcapao", cod: "pisoAlcapao", codCat: ud.cod, nivel: rd.k, trecho: qd.ti, celula: pd.id, slot: 0, a: [e(wd[0]), e(rd.yPiso - wa / 2), e(wd[1])], b: [e(xd[0]), e(rd.yPiso - wa / 2), e(xd[1])], L: pd.L, larg: kc, esp: wa, yTopo: e(rd.yPiso), escotilha: td });
hc += pd.L * kc;
} else {
var yd = null; ja.pisoAlcapao.forEach(function (Id) { if (Math.abs(Id.medidas.L - pd.L) < 1e-6) yd = Id; });
var zd = yd ? yd.medidas.larg : 0.60, Ad = qd.wI + (ia - kc) / 2 + zd / 2, Bd = Na(qd, pd.s0, Ad), Cd = Na(qd, pd.s1, Ad);
if (!yd) oa("Plataforma com escada de " + f(pd.L) + " m não existe no catálogo do estribo.");
fc.push({ id: "P" + (++gc), tipo: "alcapao", cod: "pisoAlcapao", codCat: yd ? yd.cod : null, nivel: rd.k, trecho: qd.ti, celula: pd.id, slot: 0, a: [e(Bd[0]), e(rd.yPiso - wa / 2), e(Bd[1])], b: [e(Cd[0]), e(rd.yPiso - wa / 2), e(Cd[1])], L: pd.L, larg: zd, esp: wa, yTopo: e(rd.yPiso), escotilha: td });
hc += pd.L * zd;
var Dd = ua.larguras.slice(), Ed = 0, Fd = 0;
while (Fd < Dd.length && Ed < zd - 1e-9) { Ed += Dd[Fd]; Fd++; }
var Gd = Dd.slice(Fd);
if (Gd.length) { var Hd = qd; (function () { var Id = Hd.wI + (ia - kc) / 2 + zd; Gd.forEach(function (Jd, Kd) { var Ld = Id + Jd / 2, Md = Na(Hd, pd.s0, Ld), Nd = Na(Hd, pd.s1, Ld), Od = N(ea, Jd, pd.L); fc.push({ id: "P" + (++gc), tipo: "metalico", cod: "piso", codCat: Od ? Od.cod : null, nivel: rd.k, trecho: Hd.ti, celula: pd.id, slot: Kd + 1, a: [e(Md[0]), e(rd.yPiso - wa / 2), e(Md[1])], b: [e(Nd[0]), e(rd.yPiso - wa / 2), e(Nd[1])], L: pd.L, larg: Jd, esp: wa, yTopo: e(rd.yPiso) }); hc += pd.L * Jd; Id += Jd; }); })(); }
}
});
});
if (ca.acesso === "alcapao" && Wa >= 0 && !mb.some(function (pd) { return pd.acesso; })) oa("Não encontrei o vão de acesso do alçapão no trecho do acesso.");
var mc = [], nc = [];
var oc = ca.base === "articulada" ? "baseArticulada" : "baseRegulavel";
Cb.forEach(function (pd, qd) {
var rd = Ga[0], sd = { id: "BS" + (qd + 1), cod: oc, codCat: (ja[oc] || ja.baseRegulavel).cod, tipo: ca.base, pos: [pd.x, qa.hCalco, pd.z], y0: qa.hCalco, h: qa.hBase, rosca: qa.hBase, poste: pd.key, pecaBase: { cod: "pecaBase", codCat: ja.pecaBase ? ja.pecaBase.cod : null, h: qa.hPB } };
mc.push(sd);
if (qa.hCalco > 0) {
var td = Ga[0].u, ud = Infinity;
Ga.forEach(function (vd) {
var wd = pd.x - vd.P[0], xd = pd.z - vd.P[1], yd = Math.max(0, Math.min(vd.L, wd * vd.u[0] + xd * vd.u[1])), zd = i(wd - vd.u[0] * yd, xd - vd.u[1] * yd);
if (zd < ud - 1e-9) { ud = zd; td = vd.u; }
});
nc.push({ id: "CL" + (qd + 1), cod: "calco", pos: [pd.x, qa.hCalco / 2, pd.z], L: 0.5, larg: 0.30, esp: qa.hCalco, u: [td[0], td[1]], base: sd.id });
}
Ob("base", [pd.x, qa.hCalco + qa.hBase / 2, pd.z], [pd.barras[0].id, sd.id]);
});
var pc = [], qc = 0, rc = 0, sc = 0, tc = 0;
if (ca.ancoragem !== "nenhuma") {
var uc = {}, vc = null, wc;
for (wc = 1; wc <= sa; wc++) if (ra[wc].y >= 2.0 - 1e-9) { vc = wc; break; }
if (vc != null) {
var xc = vc; uc[ra[xc].idx] = true;
while (xc < sa) { var yc = xc + 1; for (wc = xc + 1; wc <= sa; wc++) if (ra[wc].y <= ra[xc].y + ca.ancV + 1e-9) yc = wc; uc[ra[yc].idx] = true; xc = yc; }
}
uc[ta] = true;
if (Hb) uc[Fb] = true;
var zc = Object.keys(uc).map(Number).sort(function (pd, qd) { return pd - qd; }), Ac = {};
var Bc = nb.slice();
Bc.sort(function (pd, qd) { return pd.cum - qd.cum; });
var Cc = function (pd, qd) {
var rd = Db(pd.I), sd = rd.key + "|" + qd + "|" + pd.trecho;
if (Ac[sd] || rd.topIdx < qd) return;
Ac[sd] = true;
var td = Ga[pd.trecho], ud = K(qa, qd), vd = td.wI, wd;
if (ga.ganchos && vd <= 0.20 + 1e-9) wd = { cod: "ganchoCurto", item: ja.ganchoCurto, L: ja.ganchoCurto.medidas.L };
else if (ga.ganchos && vd <= 0.45 + 1e-9) wd = { cod: "ganchoLongo", item: ja.ganchoLongo, L: ja.ganchoLongo.medidas.L };
else wd = { cod: "tubo", item: ja.tubo ? C(ja.tubo, "L", 1.0) : null, L: 1.0 };
var xd = Pb(rd.no, ud), yd = [xd[0] - td.ns[0] * wd.L, ud, xd[2] - td.ns[1] * wd.L];
var zd = Nb("ancoragem", xd, yd, wd.L, { nivel: null, idx: qd, estacao: pd.id, trecho: td.ti });
zd.cod = wd.cod; zd.codCat = wd.item ? wd.item.cod : null;
Ob("ancoragem", xd, [zd.id, rd.barras[0].id]);
var Ad = wd.cod === "tubo" ? 2 : 1; qc += Ad;
if (wd.cod === "ganchoCurto") rc++; else if (wd.cod === "ganchoLongo") sc++; else tc++;
var Bd = 0; for (var Cd = 0; Cd < ra.length; Cd++) if (ra[Cd].idx <= qd) Bd = Cd;
pc.push({ id: "AN" + (pc.length + 1), barra: zd.id, estacao: pd.id, trecho: td.ti, nivel: Bd, idx: qd, y: ud, topo: qd > ta, poste: rd.key, gancho: wd.cod, hook: wd.cod, abracadeiras: Ad,
olhal: { tipo: "olhal", carga: null, cod: "olhal", pos: [e(xd[0] - td.ns[0] * vd), ud, e(xd[2] - td.ns[1] * vd)] } });
};
var Dc = {}; Bc.forEach(function (pd) { (Dc[pd.trecho] = Dc[pd.trecho] || []).push(pd); });
Object.keys(Dc).forEach(function (pd) { Dc[pd].sort(function (qd, rd) { return qd.s - rd.s; }); });
zc.forEach(function (pd, qd) {
var rd = (qd % 2) * ca.ancH / 2;
if (E.ancPorCum) {
var sd = Bc.length ? Bc[Bc.length - 1].cum : 0, td = null, ud = 0;
while (Bc.length && ud++ < 2000) {
var vd = null, wd;
if (td == null) { for (wd = 0; wd < Bc.length; wd++) if (Bc[wd].cum <= rd + 1e-9) vd = Bc[wd]; if (vd == null) vd = Bc[0]; }
else { for (wd = 0; wd < Bc.length; wd++) if (Bc[wd].cum <= td.cum + ca.ancH + 1e-9) vd = Bc[wd]; if (vd === td) vd = Bc[Bc.indexOf(td) + 1] || null; }
if (vd == null) break;
td = vd; Cc(vd, pd);
if (td.cum >= sd - 1e-9) break;
}
Bc.forEach(function (xd) { if (xd.forca) Cc(xd, pd); });
return;
}
Object.keys(Dc).forEach(function (xd) {
var yd = Dc[xd], zd = yd[0].s, Ad = yd[yd.length - 1].s - zd, Bd = null, Cd = 0;
while (yd.length && Cd++ < 2000) {
var Dd = null, Ed;
if (Bd == null) { for (Ed = 0; Ed < yd.length; Ed++) if (yd[Ed].s - zd <= rd + 1e-9) Dd = yd[Ed]; if (Dd == null) Dd = yd[0]; }
else { for (Ed = 0; Ed < yd.length; Ed++) if (yd[Ed].s - zd <= Bd.s - zd + ca.ancH + 1e-9) Dd = yd[Ed]; if (Dd === Bd) Dd = yd[yd.indexOf(Bd) + 1] || null; }
if (Dd == null) break;
Bd = Dd;
Cc(Dd, pd);
if (Bd.s - zd >= Ad - 1e-9) break;
}
});
Bc.forEach(function (xd) { if (xd.forca) Cc(xd, pd); });
});
if (tc && ga.ganchos) oa("Afastamento acima de 0,45 m em " + tc + " ancoragem(ns): usei tubo de 1,00 m + 2 abraçadeiras fixas no lugar do gancho (conferir com o locador).");
if (!ga.ganchos && tc) pa("Ancoragem do estribo: o M01 não traz gancho — usado tubo de 1,00 m + 2 abraçadeiras fixas + olhal + chumbador (olhal e chumbador do M02).");
} else if (Aa) oa("Anel fechado sem ancoragem: o responsável técnico confirma a estabilidade.");
if (ca.ancoragem === "nenhuma" && !Aa && Ca === 1) {
var Ec = Ga[0].st[Ga[0].st.length - 1].s - Ga[0].st[0].s, Fc = Math.min(Ec, ia);
if (qa.alturaPiso > 4 * Fc + 1e-9) return { ok: false, erro: "Torre sem ancoragem: a altura do piso (" + f(qa.alturaPiso) + " m) passa de 4 vezes a menor dimensão da base (" + f(Fc) + " m → máximo " + f(4 * Fc) + " m) — NR-18 18.12.3. Ancore à estrutura ou alargue a base.", avisos: ka };
}
var Gc = [];
var Hc = null; mb.forEach(function (pd) { if (pd.acesso) Hc = pd; });
if ((ca.acesso === "alcapao" || ca.acesso === "escada") && Hc) {
var Pa = Ga[Hc.trecho], Ic = (Hc.s0 + Hc.s1) / 2;
for (var Jc = 1; Jc <= sa; Jc++) {
var Kc = Jc === 1 ? 0 : (ra[Jc - 1].piso ? ra[Jc - 1].yPiso : ra[Jc - 1].y), Lc = ra[Jc];
if (ca.acesso === "alcapao") {
var Mc = Na(Pa, Ic, Pa.wI + ia / 2);
Gc.push({ id: "AC" + Jc, tipo: "escada", cod: "escadaIncorporada", incorporada: true, nivel: Jc, trecho: Pa.ti, externa: false, larg: 0.60, L: e(Lc.yPiso - Kc), a: [e(Mc[0]), e(Kc), e(Mc[1])], b: [e(Mc[0]), e(Lc.yPiso), e(Mc[1])], u: [Pa.u[0], Pa.u[1]] });
} else {
var Nc = Na(Pa, Ic, Pa.wE + 0.25), Oc = Lc.yPiso + 1.0;
Gc.push({ id: "AC" + Jc, tipo: "escada", cod: "escadaExterna", incorporada: false, nivel: Jc, trecho: Pa.ti, externa: true, larg: 0.40, L: e(Oc - Kc), nPecas: Math.ceil((Oc - Kc) / ja.escadaExterna.medidas.L - 1e-9), a: [e(Nc[0]), e(Kc), e(Nc[1])], b: [e(Nc[0]), e(Oc), e(Nc[1])], u: [Pa.u[0], Pa.u[1]] });
}
}
}
if (ca.acesso === "escada" && !Hc) {
var Pc = Math.max(0, Math.min(1, c(ca.acessoPos, 0))) * Ia, Qc = Ga[0], Rc = null, Sc = Infinity;
mb.forEach(function (pd) { if (pd.kind !== "vao") return; var qd = Ga[pd.trecho], rd = Math.abs(qd.cumIni + (pd.s0 + pd.s1) / 2 - Pc); if (rd < Sc - 1e-9) { Sc = rd; Rc = pd; Qc = qd; } });
if (Rc) { var Tc = (Rc.s0 + Rc.s1) / 2; for (var Uc = 1; Uc <= sa; Uc++) { var Vc = Uc === 1 ? 0 : ra[Uc - 1].y, Wc = Na(Qc, Tc, Qc.wE + 0.25), Xc = ra[Uc].yPiso + 1.0; Gc.push({ id: "AC" + Uc, tipo: "escada", cod: "escadaExterna", incorporada: false, nivel: Uc, trecho: Qc.ti, externa: true, larg: 0.40, L: e(Xc - Vc), nPecas: Math.ceil((Xc - Vc) / ja.escadaExterna.medidas.L - 1e-9), a: [e(Wc[0]), e(Vc), e(Wc[1])], b: [e(Wc[0]), e(Xc), e(Wc[1])], u: [Qc.u[0], Qc.u[1]] }); } }
}
var Yc = 0; wb.forEach(function (pd) { if (pd.cont === 1 && (pd.papel === "ext" || pd.papel === "cabCanto")) Yc += pd.L; });
var Zc = ra[sa].yPiso, _c = (Zc - ra[qa.pisosK[0]].yPiso) + 2.0, $c = { area: ca.tela ? d(Yc * _c) : 0, perimetro: d(Yc), altura: d(_c) };
var ad = 0;
Ib.forEach(function (pd) {
if (pd.papel === "poste" || pd.papel === "ancoragem") return;
Ob("cunha", pd.a, [pd.id]); Ob("cunha", pd.b, [pd.id]); ad += 2;
});
var bd = { cunha: ad, espigao: Rb, pinoTrava: ga.emenda === "pinoTrava" ? Rb : 0, espiga: ga.emenda === "espiga" ? Rb : 0, abracFixa: qc, olhal: pc.length, chumbador: pc.length, ancoragem: pc.length, base: mc.length };
var cd = { ok: true, sistema: "multidirecional", linha: ca.linha, par: ca, avisos: ka, pendencias: ma, niveis: ra,
estacoes: nb.map(function (pd) { var qd = Ga[pd.trecho]; return { id: pd.id, trecho: pd.trecho, k: null, s: d(pd.s), pi: [e(ib[jb(pd.I)].x), e(ib[jb(pd.I)].z)], pe: [e(ib[jb(pd.O)].x), e(ib[jb(pd.O)].z)], outerOnly: false, cum: d(pd.cum), I: jb(pd.I), O: jb(pd.O) }; }),
postes: Cb.map(function (pd) { return { id: pd.id, key: pd.key, x: pd.x, z: pd.z, inner: pd.inner, outer: pd.outer, interno: !!pd.interno, externo: !!pd.externo, cab: pd.cab, topIdx: pd.topIdx, pecas: pd.pecas }; }),
trechos: Ga.map(function (pd) { return { ti: pd.ti, L: d(pd.L), nb: pd.seq.length, u: pd.u, ns: pd.ns, wI: e(pd.wI), wE: e(pd.wE), sS: d(pd.sS), vaos: pd.seq.slice(), tipoCanto: pd.tipoCanto || null }; }),
vaos: mb.filter(function (pd) { return pd.kind === "vao"; }).map(function (pd) { return { idx: pd.id, trecho: pd.trecho, v: pd.v, s0: d(pd.s0), s1: d(pd.s1), L: pd.L, acesso: pd.acesso }; }),
celulas: mb.map(function (pd) { return { id: pd.id, trecho: pd.trecho, kind: pd.kind, s0: d(pd.s0), s1: d(pd.s1), L: pd.L, acesso: pd.acesso, nos: [jb(pd.a.I), jb(pd.b.I), jb(pd.b.O), jb(pd.a.O)] }; }),
barras: Ib, conexoes: Jb, pranchas: fc, rodapes: Tb, bases: mc, calcos: nc, ancoragens: pc, acessos: Gc, tela: $c,
yOffCalco: 0, faceAte: Eb, violacoes: [], tubo: { cat: ca.tubo, D: 0.0483, Dmm: z.tubo.Dmm, rotulo: "Tubo Ø48,3 × 3,0 mm" } };
var dd = Cb.length, ed = 0; Ib.forEach(function (pd) { if (pd.papel === "travessa" || pd.papel === "transversal") ed++; });
var fd = 0, gd = 0; fc.forEach(function (pd) { if (pd.tipo === "metalico") fd++; else gd++; });
var hd = { nVaos: ob, nLevantes: sa, alturaPiso: qa.alturaPiso, alturaPisoPedida: qa.alturaPedida, regulagemBase: qa.hBase, guardaReal: d(2 * ha - ca.offPiso), nPostes: dd, nTravessas: ed, nDiagonais: Wb + Xb, nDiagonaisVert: Wb, nDiagonaisTransv: Xb,
nPisos: fd, nAlcapoes: gd, nRodapes: Tb.length, nBases: mc.length, nAncoragens: pc.length, nConexoes: bd, nConexoesTotal: Jb.length, nEmendas: Rb, y0: qa.y0, hCalco: qa.hCalco, hPecaBase: qa.hPB,
largura: ia, larguraUtil: kc, nPisosLargura: jc.length, comprimento: d(Ia), areaForrada: d(hc), cargaPisoMinKgfM2: ic, metrosTubo: 0, nTubos: Ib.length, fechado: Aa, nMetrosBarras: 0 };
var id = 0; Ib.forEach(function (pd) { id += pd.L; }); hd.nMetrosBarras = d(id);
cd.medidas = hd;
cd.vertical = { y0: qa.y0, hBase: qa.hBase, idxTopo: ta, passo: ha, exato: qa.exato };
var jd = S(cd), kd = ["poste", "travessa", "diagonal", "piso", "pisoAlcapao"], ld = [], md = 0, nd = 0, od = false;
jd.forEach(function (pd) {
if (pd.pesoTotal != null) { nd += pd.pesoTotal; od = true; }
else if (pd.cod !== "tela" && kd.indexOf(pd.cod) >= 0) ld.push(pd.peca);
});
jd.forEach(function (pd) { if (pd.pesoTotal == null && pd.cod !== "tela") oa("Peso de " + pd.peca.toLowerCase() + " sem fonte: não somado."); });
hd.pesoParcial = d(nd);
if (!ld.length && od) hd.pesoTotal = d(nd);
else { hd.pesoTotal = null; oa("Peso total não calculado: a linha " + ea.id + " tem peças estruturais sem peso na fonte (" + (ld.length ? ld.filter(function (pd, qd) { return ld.indexOf(pd) === qd; }).join(", ") : "nenhuma pesada") + ") — a lista sai «sem peso de fonte»."); }
cd.parametrosRT = ["afastamento", "vaoMax", "levanteMax", "diagCada", "ancH", "ancV", "regulagemMax", "larguraModulo", "offPiso", "passoNo", "hPecaBase", "espPisoMetal"].map(function (pd) {
var qd = A[pd], rd = pd === "passoNo" ? ha : (pd === "hPecaBase" ? qa.hPB : (pd === "espPisoMetal" ? wa : ca[pd]));
return { chave: pd, valor: rd, fonteId: qd.fonteId, obs: qd.obs };
});
cd.avisos = ka; cd.pendencias = ma;
return cd;
}
var R = ["ITEM", "QNT", "PEÇA", "DIMENSÕES", "COMP. (m)", "ÁREA (m²)", "PESO UNIT", "PESO TOTAL"];
function S(ba) {
if (!ba || !ba.ok) return [];
var ca = B(ba.linha || (ba.par && ba.par.linha)); if (!ca) return [];
var da = ca.pecas, ea = ca.motor, fa = [], ga = ba.par || {};
function ha(sa, ta, ua, va, wa, xa, ya, za, Aa) {
var Ba = { item: fa.length + 1, cod: sa, peca: ua, dimensoes: va || "", nomeLocacao: ua + (va ? " " + va : ""), descricao: ta ? ta.descricao : "", un: ta ? ta.un : "pç",
qtd: wa, qnt: wa, comp: xa == null ? null : xa, area: ya == null ? null : d(ya * wa), pesoUnit: za == null ? null : za, pesoTotal: za == null ? null : d(za * wa),
fonte: D(ta), confirmarRT: ta ? !!ta.confirmarRT : true, refCatalogo: ta ? ta.cod : null, linhaCatalogo: ca.id };
if (xa != null) Ba.L = xa;
if (Aa) Object.keys(Aa).forEach(function (Ca) { Ba[Ca] = Aa[Ca]; });
fa.push(Ba); return Ba;
}
function ia(sa, ta, ua) {
var va = {}, wa = [];
sa.forEach(function (xa) { if (ta && !ta(xa)) return; var ya = ua(xa); if (!va[ya]) { va[ya] = { k: ya, q: 0, x: xa }; wa.push(ya); } va[ya].q++; });
return wa.map(function (xa) { return va[xa]; });
}
ia(ba.barras, function (sa) { return sa.papel === "poste"; }, function (sa) { return sa.L.toFixed(2); }).sort(function (sa, ta) { return ta.x.L - sa.x.L; }).forEach(function (sa) {
var ta = C(da.poste, "L", sa.x.L); ha("poste", ta, "Poste", f(sa.x.L, 2) + " m", sa.q, sa.x.L, Math.PI * 0.0483 * sa.x.L, ta ? ta.pesoKg : null);
});
ia(ba.barras, function (sa) { return sa.papel === "travessa" || sa.papel === "transversal" || sa.papel === "guarda" || sa.papel === "intermediaria"; }, function (sa) { return sa.L.toFixed(2); }).sort(function (sa, ta) { return ta.x.L - sa.x.L; }).forEach(function (sa) {
var ta = C(da.travessa, "vao", sa.x.L); ha("travessa", ta, "Travessa", f(sa.x.L, 2) + " m", sa.q, sa.x.L, null, ta ? ta.pesoKg : null);
});
ia(ba.barras, function (sa) { return sa.papel === "diagonal" || sa.papel === "diagonalTransv"; }, function (sa) { return sa.L.toFixed(2) + "|" + (sa.codCat || "-"); }).sort(function (sa, ta) { return ta.x.L - sa.x.L; }).forEach(function (sa) {
var ta = null; da.diagonal.forEach(function (ua) { if (Math.abs(ua.medidas.L - sa.x.L) < 1e-6 && ua.cod === sa.x.codCat) ta = ua; });
ha("diagonal", ta, "Diagonal", f(sa.x.L, 2) + " m", sa.q, sa.x.L, null, ta ? ta.pesoKg : null, ta ? null : { descricao: "Diagonal sem item de catálogo (tabela M01 p.3 não transcrita): comprimento geométrico.", fonte: "SEM ITEM DE CATÁLOGO" });
});
ia(ba.pranchas, function (sa) { return sa.tipo === "metalico"; }, function (sa) { return sa.larg.toFixed(2) + "|" + sa.L.toFixed(2); }).sort(function (sa, ta) { return ta.x.L - sa.x.L || ta.x.larg - sa.x.larg; }).forEach(function (sa) {
var ta = ea.pisoModo === "n32" ? C(da.piso, "L", sa.x.L) : N(ca, sa.x.larg, sa.x.L);
ha("piso", ta, ea.pisoModo === "n32" ? "Piso metálico" : "Plataforma", f(sa.x.larg, 2) + " × " + f(sa.x.L, 2) + " m", sa.q, sa.x.L, sa.x.larg * sa.x.L, ta ? ta.pesoKg : null);
});
ia(ba.pranchas, function (sa) { return sa.tipo === "alcapao"; }, function (sa) { return sa.L.toFixed(2); }).sort(function (sa, ta) { return ta.x.L - sa.x.L; }).forEach(function (sa) {
var ta = ea.alcapaoNaLargura ? da.pisoAlcapao[0] : null; if (!ea.alcapaoNaLargura) da.pisoAlcapao.forEach(function (ua) { if (Math.abs(ua.medidas.L - sa.x.L) < 1e-6) ta = ua; });
ha("pisoAlcapao", ta, ea.alcapaoNaLargura ? "Piso com alçapão e escada" : "Plataforma com escada", f(sa.x.larg, 2) + " × " + f(sa.x.L, 2) + " m", sa.q, sa.x.L, sa.x.larg * sa.x.L, ta ? ta.pesoKg : null);
});
ia(ba.rodapes, null, function (sa) { return sa.L.toFixed(2) + "|" + sa.alt.toFixed(2); }).sort(function (sa, ta) { return ta.x.L - sa.x.L; }).forEach(function (sa) {
var ta = C(da.rodape, "L", sa.x.L); ha("rodape", ta, "Rodapé metálico", f(sa.x.alt, 2) + " × " + f(sa.x.L, 2) + " m", sa.q, sa.x.L, sa.x.alt * sa.x.L, ta ? ta.pesoKg : null);
});
var ja = ba.bases.length;
if (ja && da.pecaBase) ha("pecaBase", da.pecaBase, "Peça base", "", ja, null, null, da.pecaBase.pesoKg);
var ka = {}; ba.bases.forEach(function (sa) { ka[sa.cod] = (ka[sa.cod] || 0) + 1; });
Object.keys(ka).forEach(function (sa) { var ta = da[sa] || da.baseRegulavel; ha(sa, ta, ta.nomeLocacao, "", ka[sa], null, null, ta.pesoKg); });
if (ba.calcos.length) ha("calco", da.calco, "Calço", "0,30 × 0,038 × 0,50 m", ba.calcos.length, 0.5, null, da.calco.pesoPorM != null ? d(da.calco.pesoPorM * 0.5) : null);
var la = ba.medidas.nConexoes;
if (la.espigao) ha("emenda", da.emenda, da.emenda.nomeLocacao, "", la.espigao, null, null, da.emenda.pesoKg);
if (ba.ancoragens.length) {
var ma = 0, na = 0, oa = 0; ba.ancoragens.forEach(function (sa) { if (sa.gancho === "ganchoCurto") ma++; else if (sa.gancho === "ganchoLongo") na++; else oa++; });
if (ma) ha("ganchoCurto", da.ganchoCurto, "Gancho de ancoragem", "0,25 m", ma, 0.25, null, da.ganchoCurto.pesoKg);
if (na) ha("ganchoLongo", da.ganchoLongo, "Gancho de ancoragem", "0,50 m", na, 0.50, null, da.ganchoLongo.pesoKg);
var pa = da.tubo ? C(da.tubo, "L", 1.0) : null;
if (oa) ha("tuboAnc", pa, "Tubo de amarração", "Ø48,3 × 3,0 mm, 1,00 m", oa, 1.0, null, null, { descricao: "Tubo de amarração (ancoragem com afastamento acima de 0,45 m ou linha sem gancho).", fonte: pa ? D(pa) : "M02" });
if (la.abracFixa) ha("abracFixa", da.abracFixa, "Abraçadeira fixa", "", la.abracFixa, null, null, da.abracFixa.pesoKg);
ha("olhal", da.olhal, "Parafuso olhal", "", ba.ancoragens.length, null, null, da.olhal.pesoKg);
ha("chumbador", da.chumbador, "Chumbador mecânico", "", ba.ancoragens.length, null, null, da.chumbador.pesoKg);
}
var qa = ba.acessos.filter(function (sa) { return !sa.incorporada; });
if (qa.length) { var ra = 0; qa.forEach(function (sa) { ra += sa.nPecas || 1; }); ha("escadaExterna", da.escadaExterna, "Escada de acesso", "Ø48 × 2,00 m", ra, 2.0, null, da.escadaExterna.pesoKg); }
if (ba.tela && ba.tela.area > 0) ha("tela", da.tela, "Tela de proteção", "(m²)", ba.tela.area, null, null, null, { area: ba.tela.area, qtd: ba.tela.area, qnt: ba.tela.area });
return fa;
}
function T(ba) {
var ca = S(ba), da = 0, ea = 0, fa = 0;
var ga = ca.map(function (ia) {
if (ia.pesoTotal != null) da += ia.pesoTotal; if (ia.area != null) ea += ia.area; fa += ia.cod === "tela" ? 0 : ia.qtd;
var ja = {}; ja["ITEM"] = ia.item; ja["QNT"] = ia.qtd; ja["PEÇA"] = ia.peca; ja["DIMENSÕES"] = (ia.dimensoes || "") + (ia.refCatalogo ? (ia.dimensoes ? " " : "") + "(ref. " + ia.refCatalogo + ")" : ""); ja["COMP. (m)"] = ia.comp; ja["ÁREA (m²)"] = ia.area; ja["PESO UNIT"] = ia.pesoUnit; ja["PESO TOTAL"] = ia.pesoTotal; return ja;
});
var ha = ca.some(function (ia) { return ia.pesoTotal == null; });
return { colunas: R.slice(), linhas: ga, total: { qtd: fa, area: d(ea), pesoTotal: ba && ba.medidas && ba.medidas.pesoTotal == null ? null : d(da) }, avisoPeso: ha ? "Linhas sem peso de fonte não entram no total." : "" };
}
var U = { poste: "Poste do andaime multidirecional", travessa: "Travessa do andaime multidirecional", transversal: "Travessa transversal do andaime multidirecional", diagonal: "Diagonal do andaime multidirecional",
diagonalTransv: "Diagonal transversal do andaime multidirecional", guarda: "Guarda-corpo do andaime multidirecional (travessão)", intermediaria: "Guarda-corpo do andaime multidirecional (intermediário)", ancoragem: "Ancoragem do andaime multidirecional" };
var V = 1500, W = 6000, X = 20000;
function Y() { var ba = b("FamiliasAndaime", "./familiasandaime.js"); return ba && ba.cota ? ba : null; }
function Z() { var ba = b("FamiliasAndaimeM", "./familiasandaimem.js"); return ba && ba.r0 && ba.IDS && ba.IDS.length === 13 ? ba : null; }
function _(ba, ca, da, ea, fa) {
var ga = Q(ba);
if (!ga.ok) return { erro: ga.erro };
var ha = (ba.familias3d === false || ba.familias3d === "false" || !ga.calcos.length) ? null : Z();
if (ha) {
var ia = ga.barras.length + ga.pranchas.length + ga.rodapes.length + 2 * ga.bases.length;
if (ia <= X) return $(ba, ga, ca, da, ha);
ca.avisos.push("Mais de " + X + " peças (" + ia + "): desenhei o modelo com o 3D provisório (sem as famílias de detalhe) — a lista de locação é a mesma.");
}
else if (!(ba.familias3d === false || ba.familias3d === "false") && !ga.calcos.length && Z()) ca.avisos.push("Sem calço (calco: false): desenhei o modelo com o 3D provisório — o conjunto «Peça pronta» precisa de uma caixa para guardar a identidade e o calço de madeira é a única do multidirecional com famílias (DUVIDAS-M2 D5).");
var ja = B(ga.linha), ka = ja.pecas, la = ca.F, ma = ga.yOffCalco, na = Y();
function oa(ya, za, Aa, Ba, Ca, Da, Ea, Fa) {
var Ga = {}; Object.keys(Ca || {}).forEach(function (Ha) { Ga[Ha] = Ca[Ha]; });
Ga.andaime = { peca: Da, cod: Ea }; if (Fa > 0) Ga.Massa_kg = Fa;
ca.ops.push({ op: "familia", id: String(da()), famId: ya, tipoId: za, x: e(Aa[0]), y: e(Aa[1]), z: e(Aa[2]), rotY: e(Ba), inst: Ga });
}
ga.avisos.forEach(function (ya) { ca.avisos.push(ya); });
var pa = ca.pecas.length;
function qa(ya, za, Aa) { if (ya) ya.andaime = { peca: za, cod: Aa }; return ya; }
function ra(ya, za) { return ya && ya.pesoKg != null ? ya.pesoKg : (za || 0); }
var sa = { poste: function (ya) { return C(ka.poste, "L", ya.L); }, travessa: function (ya) { return C(ka.travessa, "vao", ya.L); }, transversal: function (ya) { return C(ka.travessa, "vao", ya.L); }, guarda: function (ya) { return C(ka.travessa, "vao", ya.L); }, intermediaria: function (ya) { return C(ka.travessa, "vao", ya.L); } };
ga.barras.forEach(function (ya) {
var za = (U[ya.papel] || "Tubo do andaime multidirecional");
var Aa = ca.barra([ya.a[0], ya.a[1] + ma, ya.a[2]], [ya.b[0], ya.b[1] + ma, ya.b[2]], { cat: ba.tubo || z.tubo.cat, papel: za, nome: za + " " + ya.id + " — " + f(ya.L, 2) + " m" + (ya.codCat ? " (" + ya.codCat + ")" : ""), ifc: "IFCMEMBER", aco: ba.aco }, "tubos");
if (Aa) { qa(Aa, ya.papel, ya.codCat || ya.cod); var Ba = sa[ya.papel] ? sa[ya.papel](ya) : null; if (ya.papel === "diagonal" || ya.papel === "diagonalTransv") { ka.diagonal.forEach(function (Ca) { if (Ca.cod === ya.codCat && Ca.cod) Ba = Ca; }); } Aa.massa = ra(Ba, 0); }
});
var ta = {}, ua = [];
ga.barras.forEach(function (ya) { if (ya.papel === "poste" || ya.papel === "ancoragem") return; [ya.a, ya.b].forEach(function (za) { var Aa = d(za[0]) + "|" + d(za[1]) + "|" + d(za[2]); if (!ta[Aa]) { ta[Aa] = 1; ua.push(za); } }); });
if (ba.conexoes3d !== false && ja.id === "roseta") {
if (ua.length <= V) ua.forEach(function (ya, za) {
var Aa = ca.chapa({ origem: [ya[0] - 0.06, ya[1] + ma + 0.0045, ya[2] - 0.06], ex: [1, 0, 0], ey: [0, 0, 1], t: 0.009, ret: { L: 0.12, B: 0.12 }, papel: "Roseta do andaime multidirecional (provisória)", aco: ba.aco, nome: "Roseta " + (za + 1), ifc: "IFCMECHANICALFASTENER" }, "rosetas");
qa(Aa, "roseta", "roseta");
});
else ca.avisos.push("Mais de " + V + " rosetas (" + ua.length + "): não desenhei os discos provisórios no 3D — as travessas continuam na lista de locação.");
}
function va(ya, za, Aa) {
var Ba = [ya.b[0] - ya.a[0], ya.b[2] - ya.a[2]], Ca = i(Ba[0], Ba[1]) || 1; Ba = [Ba[0] / Ca, Ba[1] / Ca];
return ca.chapa({ origem: [ya.a[0] + Ba[1] * ya.larg / 2, ya.yTopo + ma, ya.a[2] - Ba[0] * ya.larg / 2], ex: [Ba[0], 0, Ba[1]], ey: [-Ba[1], 0, Ba[0]], t: ya.esp, ret: { L: ya.L, B: ya.larg }, papel: Aa, aco: ba.aco, nome: za }, "pranchas");
}
ga.pranchas.forEach(function (ya) {
var za = ya.tipo === "alcapao" ? (ka.pisoAlcapao.length === 1 ? ka.pisoAlcapao[0] : null) : (ja.motor.pisoModo === "n32" ? C(ka.piso, "L", ya.L) : N(ja, ya.larg, ya.L));
if (ya.tipo === "alcapao" && !za) ka.pisoAlcapao.forEach(function (Ba) { if (Math.abs(Ba.medidas.L - ya.L) < 1e-6) za = Ba; });
var Aa = va(ya, (ya.tipo === "alcapao" ? "Piso com alçapão do andaime multidirecional " : "Piso metálico do andaime multidirecional ") + ya.id, ya.tipo === "alcapao" ? "Piso com alçapão do andaime multidirecional" : "Piso metálico do andaime multidirecional");
if (Aa) { qa(Aa, ya.tipo === "alcapao" ? "pisoAlcapao" : "piso", ya.codCat || ya.cod); Aa.massa = ra(za, 0); }
});
ga.rodapes.forEach(function (ya) {
var za = [ya.b[0] - ya.a[0], ya.b[2] - ya.a[2]], Aa = i(za[0], za[1]) || 1; za = [za[0] / Aa, za[1] / Aa];
var Ba = ca.chapa({ origem: [ya.a[0], ya.a[1] + ma, ya.a[2]], ex: [za[0], 0, za[1]], ey: [0, 1, 0], t: ya.esp, ret: { L: Aa, B: ya.alt }, papel: "Rodapé metálico do andaime multidirecional", aco: ba.aco, nome: "Rodapé do andaime multidirecional " + ya.id + " — " + f(ya.L, 2) + " m", ifc: "IFCPLATE" }, "rodapes");
if (Ba) { qa(Ba, "rodape", ya.codCat || ya.cod); Ba.massa = ra(C(ka.rodape, "L", ya.L), 0); }
});
ga.bases.forEach(function (ya) {
if (na) {
var za = la.W([ya.pos[0], 0, ya.pos[2]]);
oa("ra-andaime-base-regulavel", "padrao", [za[0], ya.y0 + ma, za[2]], la.th, { Altura_rosca: e(ya.h), Altura_total: e(ya.h + ya.pecaBase.h) }, "base", ya.codCat || ya.cod, ra(ka[ya.cod], 0) + ra(ka.pecaBase, 0));
return;
}
var Aa = ca.chapa({ origem: [ya.pos[0] - 0.06, ya.y0 + ya.h + ya.pecaBase.h + ma, ya.pos[2] - 0.06], ex: [1, 0, 0], ey: [0, 0, 1], t: ya.h + ya.pecaBase.h, ret: { L: 0.12, B: 0.12 }, papel: "Base do andaime multidirecional", aco: ba.aco, nome: "Base do andaime multidirecional " + ya.id, ifc: "IFCMECHANICALFASTENER" }, "bases");
if (Aa) { qa(Aa, "base", ya.codCat || ya.cod); Aa.massa = ra(ka[ya.cod], 0) + ra(ka.pecaBase, 0); }
});
ga.calcos.forEach(function (ya) {
var za = ca.chapa({ origem: [ya.pos[0] - ya.u[0] * ya.L / 2 - ya.u[1] * ya.larg / 2, ya.esp + ma, ya.pos[2] - ya.u[1] * ya.L / 2 + ya.u[0] * ya.larg / 2], ex: [ya.u[0], 0, ya.u[1]], ey: [-ya.u[1], 0, ya.u[0]], t: ya.esp, ret: { L: ya.L, B: ya.larg }, papel: "Calço do andaime multidirecional", aco: ba.aco, nome: "Calço do andaime multidirecional " + ya.id }, "calcos");
if (za) { qa(za, "calco", "calco"); za.massa = d(9 * ya.L); }
});
ga.acessos.forEach(function (ya) {
if (na) {
var za = la.W([ya.a[0], 0, ya.a[2]]), Aa = la.D([-ya.u[1], 0, ya.u[0]]);
oa("ra-andaime-escada", "padrao", [za[0], ya.a[1] + ma, za[2]], Math.atan2(-Aa[2], Aa[0]), { Altura: ya.L }, "escada", ya.cod, 0);
return;
}
var Ba = [-ya.u[1], 0, ya.u[0]], Ca = [ya.a[0] - Ba[0] * ya.larg / 2, ya.a[1] + ma, ya.a[2] - Ba[2] * ya.larg / 2];
var Da = ca.chapa({ origem: Ca, ex: Ba, ey: [0, 1, 0], t: 0.03, ret: { L: ya.larg, B: ya.L }, papel: "Escada de acesso do andaime multidirecional", aco: ba.aco, nome: "Escada de acesso do andaime multidirecional " + ya.id, ifc: "IFCSTAIR" }, "acessos");
if (Da) { qa(Da, "escada", ya.cod); Da.massa = 0; }
});
for (var wa = pa; wa < ca.pecas.length; wa++) if (!ca.pecas[wa].andaime) ca.pecas[wa].andaime = { peca: "andaime", cod: "" };
var xa = ga.medidas;
return { resumo: "Andaime multidirecional (" + ga.linha + "): " + xa.nVaos + (xa.nVaos === 1 ? " vão" : " vãos") + " × " + xa.nLevantes + (xa.nLevantes === 1 ? " levante" : " levantes") + ", piso a " + f(xa.alturaPiso) + " m — " + xa.nPostes + " postes, " + xa.nTravessas + " travessas, " + xa.nDiagonais + " diagonais, " + xa.nPisos + " pisos",
medidas: { andaime: xa, locacao: S(ga) } };
}
function $(ba, ca, da, ea, fa) {
var ga = B(ca.linha), ha = ga.pecas, ia = da.F, ja = ca.yOffCalco, ka = Y(), la = ca.linha === "estribo", ma = la ? "estribo" : "roseta", na = ga.motor.passoNo, oa = "ra-andaime-m-";
var pa = {}; fa.lista().forEach(function (Pa) { pa[Pa.id] = (Pa.tipos[0] || {}).id; });
var qa = fa.r0(ma), ra = na - qa, sa = 0.001;
function ta(Pa, Qa, Ra, Sa, Ta, Ua, Va) {
var Wa = {}; Object.keys(Sa || {}).forEach(function (Xa) { Wa[Xa] = Sa[Xa]; });
Wa.andaime = { peca: Ta, cod: Ua }; if (Va > 0) Wa.Massa_kg = Va;
da.ops.push({ op: "familia", id: String(ea()), famId: Pa, tipoId: pa[Pa] || "padrao", x: e(Qa[0]), y: e(Qa[1]), z: e(Qa[2]), rotY: e(Ra), inst: Wa });
}
ca.avisos.forEach(function (Pa) { da.avisos.push(Pa); });
function ua(Pa, Qa) { return Pa && Pa.pesoKg != null ? Pa.pesoKg : (Qa || 0); }
function va(Pa, Qa) { var Ra = ia.W([Pa[0], 0, Pa[2]]); return [Ra[0], Qa + ja, Ra[2]]; }
function wa(Pa, Qa) { var Ra = ia.D([Pa, 0, Qa]); return Math.atan2(-Ra[2], Ra[0]); }
function xa(Pa, Qa) { var Ra = i(Pa, Qa) || 1; return [Pa / Ra, Qa / Ra]; }
var ya = 0, za = 0; ca.postes.forEach(function (Pa) { ya += Pa.x / ca.postes.length; za += Pa.z / ca.postes.length; });
function Aa(Pa, Qa, Ra) {
var Sa = xa(Pa - ya, Qa - za), Ta = j(Sa, Ra), Ua = [Sa[0] - Ta * Ra[0], Sa[1] - Ta * Ra[1]];
return i(Ua[0], Ua[1]) < 1e-6 ? [-Ra[1], Ra[0]] : xa(Ua[0], Ua[1]);
}
function Ba(Pa, Qa) { var Ra = ia.D([Qa[0], 0, Qa[1]]); return (Ra[0] * Math.sin(Pa) + Ra[2] * Math.cos(Pa)) >= 0 ? 1 : -1; }
var Ca = {}, Da = { travessa: 1, transversal: 1, guarda: 1, intermediaria: 1, diagonalTransv: 1 };
function Ea(Pa) { return d(Pa[0]) + "|" + d(Pa[2]); }
ca.barras.forEach(function (Pa) {
if (!Da[Pa.papel]) return;
var Qa = xa(Pa.b[0] - Pa.a[0], Pa.b[2] - Pa.a[2]); if (!Ca[Ea(Pa.a)]) Ca[Ea(Pa.a)] = Qa; if (!Ca[Ea(Pa.b)]) Ca[Ea(Pa.b)] = [-Qa[0], -Qa[1]];
});
function Fa(Pa) { var Qa = Ca[Ea(Pa)]; return Qa ? wa(Qa[0], Qa[1]) : ia.th; }
var Ga = {}; ca.ancoragens.forEach(function (Pa) { Ga[Pa.barra] = Pa; });
function Ha(Pa) { var Qa = null; ha.diagonal.forEach(function (Ra) { if (Ra.cod && Ra.cod === Pa.codCat) Qa = Ra; }); return Qa; }
ca.barras.forEach(function (Pa) {
var Qa = Pa.a, Ra = Pa.b, Sa = Ra[0] - Qa[0], Ta = Ra[2] - Qa[2], Ua = i(Sa, Ta);
if (Pa.papel === "poste") {
ta(oa + "poste", va(Qa, Qa[1] + ra), Fa(Qa), { Comprimento: d(Pa.L), Linha: ma }, "poste", Pa.codCat || Pa.cod, ua(C(ha.poste, "L", Pa.L), 0));
} else if (Pa.papel === "ancoragem") {
var Va = Ga[Pa.id], Wa = Va ? i(Va.olhal.pos[0] - Qa[0], Va.olhal.pos[2] - Qa[2]) : Math.min(Pa.L, 0.2), Xa = xa(Sa, Ta), Ya = wa(Xa[0], Xa[1]), Za = ka ? ka.cota("ra-andaime-abracadeira-fixa", "distanciaEixosTubos") * sa : 0.054;
var _a = fa.cota(oa + "poste", "roseta_espessura") * sa / 2 + (ka ? ka.cota("ra-andaime-abracadeira-fixa", "larguraCalhaAoLongoDoTubo_forjada") * sa / 2 : 0.0185) + 0.003;
ta(oa + "gancho-ancoragem", va(Qa, Qa[1] + _a), Ya, { Comprimento: d(Pa.L), Afastamento: e(Wa) }, "gancho", Pa.codCat || Pa.cod, (Pa.cod === "ganchoCurto" || Pa.cod === "ganchoLongo") ? ua(ha[Pa.cod], 0) : 0);
if (ka) {
var $a = va(Qa, Qa[1] + _a); ta("ra-andaime-abracadeira-fixa", [$a[0] + Math.sin(Ya) * Za / 2, $a[1], $a[2] + Math.cos(Ya) * Za / 2], Ya, {}, "abracFixa", ha.abracFixa.cod, ua(ha.abracFixa, 0));
}
} else if (Pa.papel === "diagonal" || Pa.papel === "diagonalTransv") {
var ab = xa(Sa, Ta), bb = wa(ab[0], ab[1]), cb = Aa((Qa[0] + Ra[0]) / 2, (Qa[2] + Ra[2]) / 2, ab), db = Ha(Pa);
ta(oa + "diagonal", va(Qa, Qa[1]), bb, { Comprimento: d(Pa.L), Vao: e(Ua), Altura: e(Ra[1] - Qa[1]), Lado: Ba(bb, cb), Linha: ma }, Pa.papel, Pa.codCat || Pa.cod, ua(db, 0));
} else {
var eb = xa(Sa, Ta), fb = C(ha.travessa, "vao", Pa.L);
ta(oa + "travessa", va(Qa, Qa[1]), wa(eb[0], eb[1]), { Comprimento: e(Ua), Linha: ma }, Pa.papel, Pa.codCat || Pa.cod, ua(fb, 0));
}
});
if (!la) ca.conexoes.forEach(function (Pa) {
if (Pa.tipo !== "espigao") return;
ta(oa + "pino-trava", va(Pa.pos, Pa.pos[1] + ra + fa.cota(oa + "poste", "espigaoFuroPosicao") * sa), Fa(Pa.pos), {}, "emenda", ha.emenda.cod, ua(ha.emenda, 0));
});
var Ia = {}; ca.acessos.forEach(function (Pa) { if (Pa.incorporada) Ia[Pa.nivel] = Pa.L; });
ca.pranchas.forEach(function (Pa) {
var Qa = Pa.tipo === "alcapao" ? (ha.pisoAlcapao.length === 1 ? ha.pisoAlcapao[0] : null) : (ga.motor.pisoModo === "n32" ? C(ha.piso, "L", Pa.L) : N(ga, Pa.larg, Pa.L));
if (Pa.tipo === "alcapao" && !Qa) ha.pisoAlcapao.forEach(function (Ta) { if (Math.abs(Ta.medidas.L - Pa.L) < 1e-6) Qa = Ta; });
var Ra = xa(Pa.b[0] - Pa.a[0], Pa.b[2] - Pa.a[2]), Sa = wa(Ra[0], Ra[1]);
if (Pa.tipo === "alcapao") ta(oa + "alcapao", va(Pa.a, Pa.yTopo), Sa, { Comprimento: e(Pa.L), Largura: e(Pa.larg), Escotilha: Pa.escotilha || "inicio", Desnivel: e(Ia[Pa.nivel] || 2.0) }, "pisoAlcapao", Pa.codCat || Pa.cod, ua(Qa, 0));
else ta(oa + "piso", va(Pa.a, Pa.yTopo), Sa, { Comprimento: e(Pa.L), Largura: e(Pa.larg) }, "piso", Pa.codCat || Pa.cod, ua(Qa, 0));
});
ca.rodapes.forEach(function (Pa) {
var Qa = xa(Pa.b[0] - Pa.a[0], Pa.b[2] - Pa.a[2]), Ra = Aa((Pa.a[0] + Pa.b[0]) / 2, (Pa.a[2] + Pa.b[2]) / 2, Qa), Sa = wa(Qa[0], Qa[1]), Ta = Pa.a;
if (Ba(Sa, Ra) < 0) { Qa = [-Qa[0], -Qa[1]]; Sa = wa(Qa[0], Qa[1]); Ta = Pa.b; }
ta(oa + "rodape", va(Ta, Pa.a[1]), Sa, { Comprimento: e(Pa.L), Altura: e(Pa.alt) }, "rodape", Pa.codCat || Pa.cod, ua(C(ha.rodape, "L", Pa.L), 0));
});
var Ja = fa.cota(oa + "peca-base", "posicaoDaRosetaAPartirDaBase") * sa, Ka = fa.cota(oa + "peca-base", "tuboAteOTopoDoTuboInterno") * sa, La = fa.cota(oa + "base-regulavel", "porcaBorboletaAltura") * sa, Ma = fa.cota(oa + "base-regulavel", "PEMAX_comprimento") * sa;
ca.bases.forEach(function (Pa) {
var Qa = va([Pa.pos[0], 0, Pa.pos[2]], 0), Ra = ca.medidas.y0 - Ja, Sa = Ra - Pa.y0, Ta = Fa([Pa.pos[0], 0, Pa.pos[2]]);
ta(oa + "base-regulavel", [Qa[0], Pa.y0 + ja, Qa[2]], Ta, { Altura_rosca: e(Sa - La), Altura_total: e(Math.min(Ma, Sa + Ka)), Articulada: Pa.tipo === "articulada" }, "base", Pa.codCat || Pa.cod, ua(ha[Pa.cod], 0));
ta(oa + "peca-base", [Qa[0], Ra + ja, Qa[2]], Ta, { Linha: ma }, "pecaBase", Pa.pecaBase.codCat || "pecaBase", ua(ha.pecaBase, 0));
});
var Na = b("BimArq", "./bimarq.js");
ca.calcos.forEach(function (Pa) {
if (!Na || !Na.vigaPerfil) { da.avisos.push("Calço de madeira: o modelador (js/bimarq.js) não carregou."); return; }
var Qa = ia.W([Pa.pos[0] - Pa.u[0] * Pa.L / 2, ja, Pa.pos[2] - Pa.u[1] * Pa.L / 2]), Ra = ia.W([Pa.pos[0] + Pa.u[0] * Pa.L / 2, ja, Pa.pos[2] + Pa.u[1] * Pa.L / 2]), Sa = ia.W([0, Pa.esp + ja, 0])[1];
var Ta = Na.vigaPerfil([Qa[0], Qa[2]], [Ra[0], Ra[2]], { perfil: { forma: "ret", b: Pa.larg, h: Pa.esp }, material: "madeira", topo: Sa });
if (!Ta) { da.avisos.push("Calço do andaime " + Pa.id + ": não foi possível criar a peça de madeira."); return; }
Ta.nome = "Calço do andaime multidirecional " + Pa.id; Ta.massa = d(9 * Pa.L); Ta.madeiraMat = "madeira eucalipto"; Ta.andaime = { peca: "calco", cod: "calco" };
da.nova(Ta, Ta.nome, "calcos");
});
ca.acessos.forEach(function (Pa) {
if (Pa.incorporada || !ka) return;
var Qa = ia.W([Pa.a[0], 0, Pa.a[2]]), Ra = ia.D([-Pa.u[1], 0, Pa.u[0]]);
ta("ra-andaime-escada", [Qa[0], Pa.a[1] + ja, Qa[2]], Math.atan2(-Ra[2], Ra[0]), { Altura: Pa.L }, "escada", Pa.cod, 0);
});
var Oa = ca.medidas;
return { resumo: "Andaime multidirecional (" + ca.linha + "): " + Oa.nVaos + (Oa.nVaos === 1 ? " vão" : " vãos") + " × " + Oa.nLevantes + (Oa.nLevantes === 1 ? " levante" : " levantes") + ", piso a " + f(Oa.alturaPiso) + " m — " + Oa.nPostes + " postes, " + Oa.nTravessas + " travessas, " + Oa.nDiagonais + " diagonais, " + Oa.nPisos + " pisos",
medidas: { andaime: Oa, locacao: S(ca) } };
}
var aa = { _legado: E,
CATALOGO_MULTI: z, FONTES: o, PARAMETROS_RT: A, PADRAO_MULTI: F, COLUNAS_LOCACAO: R,
normalizar: G, validar: P, montar: Q, pecasLocacao: S, tabelaLocacao: T, gerar: _,
planoVertical: J, hPecaBaseDe: I, combinarVaos: L, faixasPiso: M, diagCat: O, linhaDe: B, achar: C
};
a.AndaimeMulti = aa;
if (typeof module !== "undefined" && module.exports) module.exports = aa;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
