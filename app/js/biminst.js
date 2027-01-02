/*RA:05c8ec0414cbb825c36df91d1b12f552:4a8533d82ac48baa6e973d66637b73ea*/
(function (a) {
"use strict";
function b(id, jd) { var kd = Number(id); return isFinite(kd) ? kd : jd; }
function c(id) { return Math.round(id * 10000) / 10000; }
function d(id) { return Math.round(id * 100) / 100; }
function e(id) { return id == null ? "" : String(id); }
function f(id) { return Array.isArray(id) ? id : []; }
function g(id) { return a.BimRefaz && a.BimRefaz.clonaJson ? a.BimRefaz.clonaJson(id) : JSON.parse(JSON.stringify(id)); }
function h(id, jd) {
if (a[id]) return a[id];
if (typeof require === "function") { try { return require(jd); } catch (kd) {} }
return null;
}
var i = {
agua_fria: { nome: "Água fria", abrev: "AF", cor: "#0080FF", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel", "ppr", "cpvc", "cobre", "pvc_descarga"], material: "pvc_soldavel" },
agua_quente: { nome: "Água quente", abrev: "AQ", cor: "#FF0000", grupo: "agua", gravidade: false, materiais: ["ppr", "cpvc", "cobre"], material: "ppr" },
esgoto: { nome: "Esgoto", abrev: "ES", cor: "#008000", grupo: "esgoto", gravidade: true, materiais: ["pvc_esgoto", "pvc_serie_r", "pvc_esgoto_enterrado"], material: "pvc_esgoto" },
ventilacao: { nome: "Ventilação", abrev: "VE", cor: "#808080", grupo: "ventilacao", gravidade: false, materiais: ["pvc_esgoto", "pvc_serie_r"], material: "pvc_esgoto" },
pluvial: { nome: "Pluvial", abrev: "AP", cor: "#8080C0", grupo: "pluvial", gravidade: true, materiais: ["pvc_serie_r", "pvc_esgoto", "pvc_esgoto_enterrado"], material: "pvc_serie_r" },
eletrica: { nome: "Elétrica (eletroduto)", abrev: "EL", cor: "#F2B600", grupo: "eletrica", gravidade: false, materiais: ["elet_corrugado_ref", "elet_corrugado", "elet_roscavel", "elet_soldavel", "elet_aco", "elet_pead", "elet_pvc_enterrado"], material: "elet_corrugado_ref" },
ar: { nome: "Ar-condicionado (duto)", abrev: "AR", cor: "#7F95A8", grupo: "ar", gravidade: false, materiais: ["duto_chapa", "duto_flex"], material: "duto_chapa" },
frigorigeno: { nome: "Frigorígeno (cobre)", abrev: "FR", cor: "#0FA3A3", grupo: "frigorigeno", gravidade: false, materiais: ["cobre_frigorigeno"], material: "cobre_frigorigeno" },
dreno: { nome: "Dreno de condensado", abrev: "DR", cor: "#5DADE2", grupo: "dreno", gravidade: true, materiais: ["pvc_soldavel", "pvc_esgoto"], material: "pvc_soldavel" },
incendio: { nome: "Incêndio (hidrantes e chuveiros)", abrev: "IN", cor: "#C62828", grupo: "incendio", gravidade: false, materiais: ["aco_galvanizado", "aco_preto", "cobre"], material: "aco_galvanizado" },
industrial: { nome: "Fluidos industriais", abrev: "IND", cor: "#6D4C41", grupo: "industrial", gravidade: false, materiais: ["aco_carbono", "inox", "cobre", "pead"], material: "aco_carbono" },
gas: { nome: "Gás combustível (GLP)", abrev: "GAS", cor: "#C9A400", grupo: "industrial", gravidade: false, materiais: ["cobre"], material: "cobre" },
piscina: { nome: "Piscina (filtragem)", abrev: "PSC", cor: "#00897B", grupo: "agua", gravidade: false, materiais: ["pvc_soldavel"], material: "pvc_soldavel" },
bandeja: { nome: "Eletrocalha (bandeja de cabos)", abrev: "EC", cor: "#8A7F1F", grupo: "bandeja", gravidade: false, materiais: ["eletrocalha"], material: "eletrocalha" }
};
var j = "#F57C00";
var k = "#b3261e";
var l = "#6f8ba3";
(function () {
var id = h("BimInstPadraoDados", "./biminstpadraodados.js"), jd = id && id.sistemas;
if (!jd) return;
Object.keys(jd).forEach(function (kd) {
if (!i[kd]) return;
var ld = i[kd].cor, md = jd[kd].cor;
try {
Object.defineProperty(i[kd], "cor", { enumerable: true, configurable: true,
get: function () { return n() ? md : ld; },
set: function (nd) { if (nd === md) return; md = nd; ld = nd; } });
} catch (nd) { i[kd].cor = md; }
i[kd].linha = { pena: jd[kd].pena, mm: jd[kd].mm, padrao: jd[kd].padrao };
});
})();
(function () { var id = h("HidCores", "./bimcoreshid.js"); if (id) id.aplicar(i); })();
var m = { t: -1e9, v: true };
function n() {
var id = a.BimPrevia; if (!id || typeof id.hidro !== "function") return true;
var jd = Date.now(); if (jd - m.t < 250) return m.v;
var kd = true; try { kd = !!id.hidro(); } catch (ld) { kd = true; }
m = { t: jd, v: kd };
return kd;
}
var o = {
pvc_soldavel: { nome: "PVC soldável (marrom)", norma: "ABNT NBR 5648", dns: [20, 25, 32, 40, 50, 60, 75, 85, 110], dn: 25 },
pvc_esgoto: { nome: "PVC esgoto série normal", norma: "ABNT NBR 5688", dns: [40, 50, 75, 100, 150], dn: 100 },
pvc_serie_r: { nome: "PVC série reforçada (R)", norma: "ABNT NBR 5688", dns: [40, 50, 75, 100, 150], dn: 100 },
pvc_esgoto_enterrado: { nome: "PVC ocre enterrado (coletor/ramal predial)", norma: "ABNT NBR 7362:2025", dns: [100, 150, 200, 250, 300, 350, 400, 450, 500, 630, 710, 800, 900, 1000], dn: 150, semSinapi: true },
pvc_descarga: { nome: "Tubo de descida da válvula para bacia (PVC branco, joelho azul)", norma: "peça de catálogo 'tubo de descida com joelho azul' 1 1/2\" x 82 cm (aecweb TVDV 120798; Krona acessórios 01/2023): norma do produto a conferir", dns: [40], dn: 40, semSinapi: true },
ppr: { nome: "PPR (polipropileno)", norma: "ABNT NBR 15813", dns: [20, 25, 32, 40, 50, 63, 75, 90, 110], dn: 25, pns: ["12", "20", "25"], pn: "25" },
cpvc: { nome: "CPVC", norma: "ABNT NBR 15884", dns: [15, 22, 28, 35, 42, 54, 73, 89, 114], dn: 22 },
cobre: { nome: "Cobre rígido", norma: "ABNT NBR 13206", dns: [15, 22, 28, 35, 42, 54, 66, 79, 104], dn: 22, classes: ["E", "A"], classe: "E", isos: ["sem", "com"], iso: "sem" },
elet_corrugado_ref: { nome: "Eletroduto PVC flexível corrugado reforçado", norma: "ABNT NBR 15465", dns: [20, 25, 32], dn: 25, flexivel: true },
elet_corrugado: { nome: "Eletroduto PVC flexível corrugado", norma: "ABNT NBR 15465", dns: [20, 25, 32], dn: 25, flexivel: true },
elet_roscavel: { nome: "Eletroduto PVC rígido roscável", norma: "ABNT NBR 15465", dns: [20, 25, 32, 40], dn: 25, luvaBarraM: 3 },
elet_pead: { nome: "Eletroduto flexível corrugado de PEAD (rede enterrada)", norma: "ABNT NBR 15715", dns: [50, 63, 90, 100], dn: 50, flexivel: true, aplicacaoUnica: "enterrada" },
elet_pvc_enterrado: { nome: "Eletroduto PVC rígido roscável (rede enterrada)", norma: "ABNT NBR 15465", dns: [50, 60, 75, 85, 110], dn: 50, aplicacaoUnica: "enterrada", luvaBarraM: 3 },
elet_soldavel: { nome: "Eletroduto PVC rígido soldável (aparente)", norma: "ABNT NBR 15465", dns: [20, 25, 32], dn: 25, luvaBarraM: 3, semRosca: true },
elet_aco: { nome: "Eletroduto rígido de aço galvanizado", norma: "SINAPI 06/2026: tipo pesado, aparente, DN 20 a 40 (3/4\" a 1 1/2\"); norma do produto a conferir", dns: [20, 25, 32, 40], dn: 25, luvaBarraM: 3 },
cobre_frigorigeno: { nome: "Tubo de cobre para refrigeração (rolo)", norma: "ABNT NBR 7541", dns: [6.35, 9.52, 12.7, 15.88, 19.05, 22.22], dn: 9.52, tolDn: 0.1,
flexivel: true, isos: ["com"], iso: "com" },
aco_galvanizado: { nome: "Aço galvanizado (incêndio)", norma: "ABNT NBR 5580", dns: [25, 32, 40, 50, 65, 80, 100, 125, 150], dn: 65, semSinapi: true },
aco_preto: { nome: "Aço carbono preto (incêndio)", norma: "ABNT NBR 5580 / 5590", dns: [25, 32, 40, 50, 65, 80, 100, 125, 150], dn: 65, semSinapi: true },
aco_carbono: { nome: "Aço carbono (ASME B36.10)", norma: "ASME B36.10 / ABNT NBR 5590", dns: [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300], dn: 50, semSinapi: true },
inox: { nome: "Aço inox (ASME B36.19)", norma: "ASME B36.19", dns: [15, 20, 25, 32, 40, 50, 65, 80, 100, 125, 150, 200, 250, 300], dn: 50, semSinapi: true },
pead: { nome: "PEAD PE 100", norma: "ABNT NBR 15561", dns: [20, 25, 32, 40, 63, 90, 110, 160, 180, 200, 225, 250, 280, 315], dn: 63, semSinapi: true },
duto_chapa: { nome: "Duto retangular de chapa galvanizada", norma: "ABNT NBR 16401 / SMACNA", secao: "retangular", dns: [], dn: 0, bitolas: ["26", "24", "22"], bitola: "24", isos: ["sem", "colada"], iso: "sem" },
duto_flex: { nome: "Duto flexível circular de alumínio isolado", norma: "SINAPI 06/2026 (diâmetros 4\" a 14\")", dns: [109, 131, 161, 185, 209, 263, 314, 364], dn: 161, flexivel: true },
eletrocalha: { nome: "Eletrocalha lisa ou perfurada de aço galvanizado", norma: "SINAPI 06/2026 (larguras 50 a 800 mm, altura 50 mm)", secao: "retangular", unidadeQto: "m",
dns: [], dn: 0, larguras: [50, 75, 100, 125, 150, 200, 250, 300, 400, 500, 600, 700, 800], alturas: [50], larg: 0.10, alt: 0.05 }
};
var p = {
agua: { ramal: "Ramal ou sub-ramal", distribuicao: "Ramal de distribuição", prumada: "Prumada", reservacao: "Reservação (barrilete)" },
esgoto: { ramal: "Ramal de descarga / de esgoto", prumada: "Tubo de queda (prumada)", subcoletor: "Subcoletor aéreo" },
ventilacao: { prumada: "Coluna de ventilação", ramal_ventilacao: "Ramal de ventilação" },
pluvial: { ramal: "Condutor horizontal (ramal)", prumada: "Condutor vertical" },
eletrica: { laje: "Embutido na laje", parede: "Embutido na parede", forro: "Sobre o forro", aparente: "Aparente", piso: "Embutido no piso", enterrada: "Rede enterrada (em vala)" },
ar: { ar: "Rede de ar-condicionado" },
frigorigeno: { parede: "Embutido na parede", forro: "Sobre o forro", laje: "Embutido na laje", aparente: "Aparente (canaleta)" },
dreno: { parede: "Embutido na parede", forro: "Sobre o forro", laje: "Embutido na laje", aparente: "Aparente", bomba: "Recalcado (bomba de dreno)" },
industrial: { linha: "Linha de distribuição", ramal: "Ramal de consumo", dreno: "Dreno / condensado", suspiro: "Suspiro / alívio" },
incendio: { prumada: "Prumada (coluna de incêndio)", ramal: "Ramal / barrilete", chuveiros: "Rede de chuveiros (subramais)" },
bandeja: { bandeja: "Bandeja de cabos" }
};
function q(id, jd) {
if (id === "dreno") { var kd = h("HidNormas", "./hidnormas.js"), ld = null; try { ld = kd && kd.valor ? kd.valor("cl.dreno.inclinacao_minima") : null; } catch (md) { ld = null; } return ld == null || !isFinite(Number(ld)) ? 0 : Number(ld); }
if (id === "esgoto") return b(jd, 100) <= 75 ? 2 : 1;
if (id === "pluvial") return 0.5;
return 0;
}
var r = 1;
function s(id, jd, kd, ld) {
if (kd == null || !isFinite(+kd)) return false;
var md = q(id, jd); if (!(md > 0)) return false;
var nd = Math.pow(10, ld == null ? r : ld);
return Math.round(+kd * nd + 1e-9) / nd < md - 1e-9;
}
var t = {
ralo_sifonado: { nome: "Ralo sifonado", sistemas: ["esgoto", "pluvial"], dns: ["100x40"], dn: "100x40", material: "pvc", ifc: "IFCWASTETERMINAL", forma: "cil", r: 0.05, h: 0.12, prof: 0.45, captura: 0.09 },
ralo_seco: { nome: "Ralo seco", sistemas: ["esgoto"], dns: ["100x40"], dn: "100x40", material: "pvc", ifc: "IFCWASTETERMINAL", forma: "cil", r: 0.05, h: 0.12, prof: 0.45, captura: 0.09 },
espera_maquina: { nome: "Pé da espera da máquina de lavar roupa", sistemas: ["esgoto"], dns: ["50"], dn: "50", material: "pvc", ifc: "IFCPIPEFITTING", forma: "cil", r: 0.035, h: 0.06, prof: 0.10, captura: 0.05 },
caixa_sifonada: { nome: "Caixa sifonada", sistemas: ["esgoto", "pluvial"], dns: ["100x100x50", "150x185x75"], dn: "150x185x75", material: "pvc", ifc: "IFCWASTETERMINAL", forma: "cil", r: 0.075, h: 0.185, prof: 0.6, captura: 0.12 },
caixa_4x2: { nome: "Caixa 4×2 (parede)", sistemas: ["eletrica"], dns: ["-"], dn: "-", material: "pvc", materiais: ["pvc", "metalica"], ifc: "IFCJUNCTIONBOX", forma: "caixa", w: 0.1016, hh: 0.0508, d: 0.05, captura: 0.08 },
caixa_4x4: { nome: "Caixa 4×4 (parede)", sistemas: ["eletrica"], dns: ["-"], dn: "-", material: "pvc", materiais: ["pvc", "metalica"], ifc: "IFCJUNCTIONBOX", forma: "caixa", w: 0.1016, hh: 0.1016, d: 0.05, captura: 0.09 },
caixa_octogonal:{ nome: "Caixa octogonal 4×4 (laje)", sistemas: ["eletrica"], dns: ["-"], dn: "-", material: "pvc", materiais: ["pvc", "metalica"], ifc: "IFCJUNCTIONBOX", forma: "cil", r: 0.0508, h: 0.05, prof: 0.0, captura: 0.09 },
hidrante_abrigo: { nome: "Hidrante com abrigo", sistemas: ["incendio"], dns: ["65"], dn: "65", material: "aco", ifc: "IFCFIRESUPPRESSIONTERMINAL", forma: "caixa", w: 0.75, hh: 0.90, d: 0.30, captura: 0.20, semSinapi: true },
extintor: { nome: "Extintor portátil", sistemas: ["incendio"], dns: ["-"], dn: "-", material: "aco", ifc: "IFCFIRESUPPRESSIONTERMINAL", forma: "cil", r: 0.09, h: 0.55, prof: 0, captura: 0, semSinapi: true },
chuveiro_automatico: { nome: "Chuveiro automático (sprinkler)", sistemas: ["incendio"], dns: ["15", "20"], dn: "15", material: "latao", ifc: "IFCFIRESUPPRESSIONTERMINAL", forma: "cil", r: 0.03, h: 0.06, prof: 0, captura: 0.04, semSinapi: true },
lira_expansao: { nome: "Lira de dilatação (U)", sistemas: ["industrial"], dns: ["*"], dn: "*", material: "aco", ifc: "IFCPIPEFITTING", forma: "caixa", w: 1, hh: 1, d: 0.1, captura: 0.05, semSinapi: true },
purgador: { nome: "Purgador de vapor", sistemas: ["industrial"], dns: ["15", "20", "25"], dn: "15", material: "aco", ifc: "IFCVALVE", forma: "caixa", w: 0.12, hh: 0.10, d: 0.10, captura: 0.05, semSinapi: true },
valvula_bloqueio: { nome: "Válvula de bloqueio", sistemas: ["industrial"], dns: ["*"], dn: "*", material: "aco", ifc: "IFCVALVE", forma: "caixa", w: 0.15, hh: 0.15, d: 0.10, captura: 0.05, semSinapi: true },
reservatorio_ar: { nome: "Reservatório de ar comprimido", sistemas: ["industrial"], dns: ["*"], dn: "*", material: "aco", ifc: "IFCTANK", forma: "cil", r: 0.30, h: 1.40, prof: 0, captura: 0.10, semSinapi: true },
terminal_ventilacao: { nome: "Terminal de ventilação", sistemas: ["ventilacao"], dns: ["50", "75", "100"], dn: "50", material: "pvc_esgoto", ifc: "IFCPIPEFITTING", forma: "cil", r: 0.033, h: 0.069, prof: 0.031, captura: 0.04 },
caixa_inspecao: { nome: "Caixa de inspeção", sistemas: ["esgoto", "pluvial"], dns: ["600", "300"], dn: "600", material: "pvc_esgoto", ifc: "IFCDISTRIBUTIONCHAMBERELEMENT", forma: "cil", r: 0.30, h: 0.06, prof: 0.60, captura: 0.28, profVariavel: true,
tipos: { alvenaria: "Caixa de alvenaria 0,60 m (tijolo maciço)", premoldado: "Caixa pré-moldada de concreto 0,60 m", pvc300: "Dispositivo de inspeção de PVC Ø 300 (só fora da rede enterrada)", tigre: "Caixa de inspeção Tigre DN 100 (PVC, uma entrada)" },
tampas: { concreto: "Tampa de concreto", ferro: "Tampa de ferro fundido" } },
registro_recalque: { nome: "Registro de recalque (passeio)", sistemas: ["incendio"], dns: ["65"], dn: "65", material: "aco", ifc: "IFCVALVE", forma: "caixa", w: 0.40, hh: 0.40, d: 0.30, captura: 0.15, semSinapi: true }
};
var u = { baixa: 0.30, media: 1.30, alta: 2.00 };
function v(id) {
var jd = b(id, 0.30), kd = "baixa", ld = Infinity;
Object.keys(u).forEach(function (md) { var nd = Math.abs(u[md] - jd); if (nd < ld) { ld = nd; kd = md; } });
return kd;
}
var w = { joelho90: "Joelho 90°", joelho45: "Joelho 45°", te: "Tê", te_reducao: "Tê de redução", juncao: "Junção simples", luva: "Luva", reducao: "Redução", cruzeta: "Cruzeta",
uniao: "União", te_inspecao: "Tê de inspeção",
curva90: "Curva 90° longa", curva90_curta: "Curva 90° curta", curva45: "Curva 45° longa", curva45_curta: "Curva 45° curta",
curva_pe_coluna: "Curva de pé de coluna", curva_transposicao: "Curva de transposição (luva de transposição)",
joelho90_reducao: "Joelho 90° de redução", joelho90_bolsa_curta: "Joelho 90° com bolsa curta", joelho90_anel_labial: "Joelho 90° com anel labial",
joelho90_az_anel: "Joelho 90° com anel de vedação", joelho90_visita: "Joelho 90° com visita", joelho45_misto: "Joelho 45° misto",
te_bucha: "Tê com bucha de latão", te_rosca: "Tê com rosca", te_transicao: "Tê de transição",
juncao_reducao: "Junção de redução", juncao_dupla: "Junção dupla", juncao_invertida: "Junção invertida",
luva_correr: "Luva de correr", luva_reducao: "Luva de redução", luva_rosca: "Luva com rosca", luva_bucha: "Luva com bucha de latão",
uniao_mista: "União mista", uniao_flangeada: "União flangeada", transicao: "Peça de transição",
adaptador: "Adaptador soldável curto", adaptador_caixa: "Adaptador para caixa d'água (flange)", adaptador_anel_labial: "Adaptador com anel labial",
bucha: "Bucha de redução", bucha_longa: "Bucha de redução longa", joelho_bucha: "Joelho 90° com bucha de latão", joelho_rosca: "Joelho 90° com rosca",
cap: "Cap", plug: "Plug", terminal_ventilacao: "Terminal de ventilação" };
var x = { uniao: ["agua"], te_inspecao: ["esgoto", "ventilacao", "pluvial"] };
var y = { agua: 1, esgoto: 1, ventilacao: 1, pluvial: 1 };
function z(id, jd) {
var kd = h("HidPortas", "./biminstportas.js");
return typeof id === "string" && !!y[jd] && !!kd && !!kd.info(id);
}
var A = { uniao: { pvc_soldavel: 1, cpvc: 1 }, te_inspecao: { pvc_esgoto: 1, pvc_serie_r: 1 } };
function B(id, jd, kd) {
if (!A[id] || !A[id][jd]) return false;
if (id !== "te_inspecao") return true;
var ld = h("HidGeoDados", "./biminstgeodados.js"), md = ub(), nd = e(kd);
if (ld && ld.conexoes && ld.conexoes[jd] && ld.conexoes[jd].te_inspecao && ld.conexoes[jd].te_inspecao[nd]) return true;
if (md && md.chaves && Object.keys(md.chaves).some(function (pd) { var qd = pd.split("|"); return qd[0] === "te_inspecao" && qd[1] === jd && qd[3] === nd; })) return true;
var od = a.HidPrecoMercado || null;
return !!(od && od.ref && jd === "pvc_esgoto" && od.ref("te_inspecao_esgoto|" + nd));
}
function C(id, jd) {
if (jd === "eletrocalha") return { joelho90: "Curva 90° de eletrocalha", te: "Tê 90° de eletrocalha", reducao: "Redução de eletrocalha" }[id] || (w[id] || id) + " de eletrocalha";
if (jd === "pvc_descarga") return { joelho90: "Joelho azul do tubo de descida com anéis", luva: "Luva de ligação com anel (espude)" }[id] || (w[id] || id) + " do tubo de descarga";
if (/^elet_/.test(jd || "") && (id === "joelho90" || id === "joelho45")) return id === "joelho90" ? "Curva 90°" : "Curva 135° (desvio de 45°)";
if (id === "reducao" && (jd === "pvc_esgoto" || jd === "pvc_serie_r" || jd === "pvc_esgoto_enterrado")) return "Redução excêntrica";
return w[id] || id;
}
var D = 0.02;
var E = 0.01;
var F = 0.7;
var G = 1e-4;
var H = 0.03;
function I(id) { return id && isFinite(Number(id.x)) && isFinite(Number(id.y)) && isFinite(Number(id.z)) ? { x: Number(id.x), y: Number(id.y), z: Number(id.z) } : null; }
function J(id, jd) { var kd = id.x - jd.x, ld = id.y - jd.y, md = id.z - jd.z; return Math.sqrt(kd * kd + ld * ld + md * md); }
function K(id, jd) {
var kd = jd.x - id.x, ld = jd.y - id.y, md = jd.z - id.z;
var nd = Math.sqrt(kd * kd + ld * ld + md * md), od = Math.sqrt(kd * kd + md * md);
return { comprimento: nd, comprimentoH: od, desnivel: id.y - jd.y,
inclinacao: od > 1e-6 ? (id.y - jd.y) / od * 100 : null,
vertical: nd > 0 && od <= 0.05 * nd };
}
function L(id) { return (i[id] || {}).grupo || ""; }
function M(id, jd) {
var kd = L(id);
if (kd === "agua") return jd ? "prumada" : "ramal";
if (kd === "esgoto") return jd ? "prumada" : "ramal";
if (kd === "ventilacao") return jd ? "prumada" : "ramal_ventilacao";
if (kd === "pluvial") return jd ? "prumada" : "ramal";
if (kd === "eletrica") return jd ? "parede" : "laje";
if (kd === "ar") return "ar";
if (kd === "incendio") return jd ? "prumada" : "ramal";
if (kd === "industrial") return jd ? "ramal" : "linha";
if (kd === "frigorigeno" || kd === "dreno") return jd ? "parede" : "forro";
if (kd === "bandeja") return "bandeja";
return "";
}
function N(id, jd, kd) {
var ld = kd.x - jd.x, md = kd.y - jd.y, nd = kd.z - jd.z, od = ld * ld + md * md + nd * nd;
var pd = od > 0 ? ((b(id.x, 0) - jd.x) * ld + (b(id.y, 0) - jd.y) * md + (b(id.z, 0) - jd.z) * nd) / od : 0; pd = Math.max(0, Math.min(1, pd));
var qd = jd.x + ld * pd - b(id.x, 0), rd = jd.y + md * pd - b(id.y, 0), sd = jd.z + nd * pd - b(id.z, 0);
return Math.sqrt(qd * qd + rd * rd + sd * sd);
}
var O = { elet_corrugado: 1, elet_corrugado_ref: 1 };
function P(id) { var jd = /^(.*)-(\d+)(-p\d+)?$/.exec(String(id)); return jd ? { b: jd[1] + (jd[3] || ""), n: Number(jd[2]) } : null; }
function Q(id, jd) {
var kd = {}, ld = f(id).filter(function (yd) { return yd && yd.sistema === "eletrica" && O[yd.material] && yd.p1 && yd.p2; });
if (!ld.some(function (yd) { return b(yd.curvaDN, 0) > 0; })) return kd;
var md = 0.02, nd = {}, od = {}, pd = {}, qd = f(jd).filter(function (yd) { return yd && /^caixa_/.test(String(yd.peca)); });
function rd(yd) { return Math.floor(yd / 0.05); }
function sd(yd, zd) { return Math.sqrt(Math.pow(yd.x - zd.x, 2) + Math.pow(yd.y - zd.y, 2) + Math.pow(yd.z - zd.z, 2)); }
ld.forEach(function (yd) { pd[yd.id] = yd; [yd.p1, yd.p2].forEach(function (zd, Ad) { var Bd = rd(zd.x) + "," + rd(zd.y) + "," + rd(zd.z); (nd[Bd] = nd[Bd] || []).push({ t: yd, lado: Ad, p: zd }); }); });
function td(yd) { return qd.some(function (zd) { var Ad = { x: b(zd.x, 0), y: b(zd.y, 0), z: b(zd.z, 0) }, Bd = Math.sqrt(Math.pow(Ad.x - yd.x, 2) + Math.pow(Ad.z - yd.z, 2)); return /^caixa_4x/.test(String(zd.peca)) ? Bd <= 0.07 && Math.abs(Ad.y - yd.y) <= 0.12 : sd(Ad, yd) <= 0.12; }); }
function ud(yd, zd) {
var Ad = zd ? yd.p2 : yd.p1, Bd = [], Cd, Dd, Ed, Fd = P(yd.id);
for (Cd = -1; Cd <= 1; Cd++) for (Dd = -1; Dd <= 1; Dd++) for (Ed = -1; Ed <= 1; Ed++) f(nd[(rd(Ad.x) + Cd) + "," + (rd(Ad.y) + Dd) + "," + (rd(Ad.z) + Ed)]).forEach(function (Gd) { if (Gd.t !== yd && sd(Gd.p, Ad) <= md) Bd.push(Gd); });
if (Bd.length > 1) Bd = Bd.filter(function (Gd) { var Hd = P(Gd.t.id); return Fd && Hd && Hd.b === Fd.b && Math.abs(Hd.n - Fd.n) === 1; });
return Bd.length === 1 && b(Bd[0].t.curvaDN, 0) > 0 && !td(Ad) ? Bd[0] : null;
}
function vd(yd, zd) { var Ad = zd ? yd.p2 : yd.p1, Bd = zd ? yd.p1 : yd.p2, Cd = sd(Ad, Bd) || 1; return [(Bd.x - Ad.x) / Cd, (Bd.y - Ad.y) / Cd, (Bd.z - Ad.z) / Cd]; }
ld.forEach(function (yd) {
if (!(b(yd.curvaDN, 0) > 0)) return;
od[yd.id] = [0, 1].map(function (zd) {
var Ad = ud(yd, zd); if (!Ad) return null;
var Bd = vd(yd, zd), Cd = vd(Ad.t, Ad.lado), Dd = Math.PI - Math.acos(Math.max(-1, Math.min(1, Bd[0] * Cd[0] + Bd[1] * Cd[1] + Bd[2] * Cd[2])));
return Dd < 0.035 || Dd > Math.PI - 0.17 ? null : { e: Ad, del: Dd };
});
});
function wd(yd, zd) { return Math.max(b(yd.curvaDN, 0) * b(yd.dn, 0), b(zd.e.t.curvaDN, 0) * b(zd.e.t.dn, 0)) / 1000; }
function xd(yd, zd) {
var Ad = sd(yd.p1, yd.p2), Bd = od[yd.id], Cd = Bd && Bd[zd ? 0 : 1]; if (!Cd) return Math.max(0.5 * Ad, Ad - 0.05);
return Math.max(0.48 * Ad, 0.96 * Ad - wd(yd, Cd) * Math.tan(Cd.del / 2));
}
Object.keys(od).forEach(function (yd) {
var zd = od[yd]; if (!zd[0] && !zd[1]) return;
var Ad = pd[yd], Bd = sd(Ad.p1, Ad.p2), Cd = { p1: null, p2: null, real: 0 };
zd.forEach(function (Dd, Ed) {
if (!Dd) return;
var Fd = Dd.e.t, Gd = wd(Ad, Dd), Hd = Math.tan(Dd.del / 2), Id = Math.min(Gd * Hd, xd(Ad, Ed), xd(Fd, Dd.e.lado)), Jd = Id / Hd;
Cd[Ed ? "p2" : "p1"] = { viz: Fd.id, vizLado: Dd.e.lado, R: Jd, Rmin: Gd, tl: Id, del: Dd.del };
Bd -= Id - Jd * Dd.del / 2;
});
Cd.real = c(Bd); kd[yd] = Cd;
});
return kd;
}
function R(id) { return id.comprimentoReal != null ? id.comprimentoReal : id.comprimento; }
var S = "Cabo unipolar 0,6/1 kV";
function T(id) {
var jd = I(id.p1), kd = I(id.p2), ld = i[id.sistema];
if (!jd || !kd || !ld) return null;
var md = ld.materiais.indexOf(id.material) >= 0 ? id.material : ld.material, nd = o[md];
var od = K(jd, kd);
if (!(od.comprimento > 0.005)) return null;
var pd = { id: id.id, sistema: id.sistema, material: md, p1: jd, p2: kd };
if (nd.secao === "retangular") {
pd.larg = b(id.larg, nd.larg || 0.40); pd.alt = b(id.alt, nd.alt || 0.25);
if (!(pd.larg > 0.02) || !(pd.alt > 0.02)) return null;
pd.dn = 0;
if (nd.bitolas) { pd.bitola = nd.bitolas.indexOf(e(id.bitola)) >= 0 ? e(id.bitola) : nd.bitola; pd.iso = nd.isos.indexOf(e(id.iso)) >= 0 ? e(id.iso) : nd.iso; }
if (nd.larguras) pd.dn = Math.round(pd.larg * 1000);
} else {
var qd = b(id.dn, nd.dn);
if (!(qd > 0)) return null;
if (nd.tolDn) for (var rd = 0; rd < nd.dns.length; rd++) if (Math.abs(nd.dns[rd] - qd) <= nd.tolDn) { qd = nd.dns[rd]; break; }
pd.dn = qd;
}
if (nd.pns) pd.pn = nd.pns.indexOf(e(id.pn)) >= 0 ? e(id.pn) : nd.pn;
if (nd.classes) pd.classe = nd.classes.indexOf(e(id.classe)) >= 0 ? e(id.classe) : nd.classe;
if (nd.isos && !nd.secao) pd.iso = nd.isos.indexOf(e(id.iso)) >= 0 ? e(id.iso) : nd.iso;
if (id.sistema === "eletrica" && id.cabo === S) pd.cabo = S;
if (id.sistema === "eletrica" && O[md] && b(id.curvaDN, 0) > 0) pd.curvaDN = Math.min(20, b(id.curvaDN, 0));
if (id.serie != null && id.serie !== "") pd.serie = e(id.serie);
if (id.linha === "liquido" || id.linha === "succao") pd.linha = id.linha;
if (id.continua === "p1" || id.continua === "p2" || id.continua === "ambos") pd.continua = id.continua;
if (id.isolamento === true && id.sistema === "agua_quente") pd.isolamento = true;
if (id.aparente === true) pd.aparente = true;
if (Array.isArray(id.passantes) && id.passantes.length) {
var sd = id.passantes.filter(function (zd) { return zd && zd.laje != null && zd.laje !== "" && isFinite(b(zd.x, NaN)) && isFinite(b(zd.z, NaN)); }).slice(0, 12)
.map(function (zd) { return { laje: e(zd.laje).slice(0, 80), x: c(b(zd.x, 0)), y: c(b(zd.y, 0)), z: c(b(zd.z, 0)) }; })
.filter(function (zd) { return pd.p1 && pd.p2 && N(zd, pd.p1, pd.p2) <= b(pd.dn, 0) / 2000 + D; });
if (sd.length) pd.passantes = sd;
}
if (id.tomada != null && id.tomada !== "" && pd.continua) pd.tomada = e(id.tomada).slice(0, 120);
if (pd.continua && id.predio != null && id.predio !== "") pd.predio = e(id.predio).slice(0, 120);
if (pd.continua && id.piscLinha != null && id.piscLinha !== "") pd.piscLinha = e(id.piscLinha).slice(0, 120);
if (pd.continua && id.saidaLivre != null && id.saidaLivre !== "") pd.saidaLivre = e(id.saidaLivre).slice(0, 120);
if (id.bar != null && id.bar !== "" && id.barParte) { pd.bar = e(id.bar).slice(0, 120); pd.barParte = e(id.barParte).slice(0, 40); }
if (rb[id.juntaIni]) pd.juntaIni = id.juntaIni;
if (id.excentrica === "inferior" || id.excentrica === "superior") pd.excentrica = id.excentrica;
if (rb[id.juntaFim]) pd.juntaFim = id.juntaFim;
if (id.emenda === "luva" || id.emenda === "bolsa") pd.emenda = id.emenda;
if (id.partidoIni === true) pd.partidoIni = true;
if (id.partidoFim === true) pd.partidoFim = true;
if (id.juntaMotivo) pd.juntaMotivo = e(id.juntaMotivo).slice(0, 200);
["pecaIni", "pecaFim"].forEach(function (zd) { var Ad = x[id[zd]]; if (Ad && Ad.indexOf(ld.grupo) >= 0) pd[zd] = id[zd]; else if (!Ad && z(id[zd], ld.grupo)) pd[zd] = id[zd]; });
if (id.transpLado && isFinite(Number(id.transpLado.x)) && isFinite(Number(id.transpLado.z))) { var td = Number(id.transpLado.x), ud = Number(id.transpLado.z), vd = Number(id.transpLado.y) || 0, wd = Math.sqrt(td * td + vd * vd + ud * ud); if (wd > 0.5) { pd.transpLado = { x: td / wd, z: ud / wd }; if (vd) pd.transpLado.y = vd / wd; } }
W(id, pd);
if (ld.grupo === "esgoto" && (id.redeParte === "coletor" || id.redeParte === "saida")) pd.redeParte = id.redeParte;
var xd = p[ld.grupo] || {};
pd.aplicacaoAuto = !(id.aplicacao && xd[id.aplicacao]);
pd.aplicacao = pd.aplicacaoAuto ? M(id.sistema, od.vertical) : id.aplicacao;
if (nd.aplicacaoUnica) { pd.aplicacao = nd.aplicacaoUnica; pd.aplicacaoAuto = true; }
pd.comprimento = c(od.comprimento); pd.comprimentoH = c(od.comprimentoH); pd.desnivel = c(od.desnivel);
pd.inclinacao = od.inclinacao == null ? null : c(od.inclinacao); pd.vertical = od.vertical;
pd.diametro = nd.secao === "retangular" ? 0 : pd.dn / 1000;
pd.avisos = [];
if (id.dnPendente) pd.avisos.push("DN pendente: o catálogo/dimensionamento não deu o diâmetro; usado o padrão do material (DN " + pd.dn + "), conferir");
if (nd.larguras && (nd.larguras.indexOf(pd.dn) < 0 || nd.alturas.indexOf(Math.round(pd.alt * 1000)) < 0)) pd.avisos.push("eletrocalha " + Math.round(pd.larg * 1000) + " × " + Math.round(pd.alt * 1000) + " mm fora das medidas da SINAPI (largura " + nd.larguras.join(", ") + " mm; altura " + nd.alturas.join(", ") + " mm): pendente");
if (!nd.secao && nd.dns.indexOf(pd.dn) < 0) pd.avisos.push("DN " + pd.dn + " não é bitola comercial de " + nd.nome + " (" + nd.dns.join(", ") + ")");
if (ld.gravidade && !od.vertical) {
var yd = q(id.sistema, pd.dn);
if (pd.inclinacao < -1e-6) pd.avisos.push("o trecho SOBE no sentido do escoamento (" + U(-pd.inclinacao) + "): esgoto e pluvial descem de p1 para p2");
else if (s(id.sistema, pd.dn, pd.inclinacao)) pd.avisos.push("inclinação " + U(pd.inclinacao) + " abaixo da mínima de " + U(yd) + " (" + (id.sistema === "esgoto" ? "NBR 8160" : (id.sistema === "dreno" ? "norma do dreno de condensado (HidNormas)" : "NBR 10844")) + ")");
}
return pd;
}
function U(id) { return String(d(id)).replace(".", ",") + "%"; }
function V(id, jd) {
jd = jd || {};
var kd = b(jd.cotaInicial, 0), ld = b(jd.inclinacao, 0) / 100, md = [], nd = [], od = 0;
f(id).forEach(function (pd, qd) {
var rd = { x: b(pd.x, 0), z: b(pd.z, 0), y: kd };
if (qd > 0) {
var sd = md[qd - 1], td = Math.sqrt((rd.x - sd.x) * (rd.x - sd.x) + (rd.z - sd.z) * (rd.z - sd.z));
kd = sd.y - ld * td; rd.y = c(kd);
var ud = Math.sqrt(td * td + (sd.y - rd.y) * (sd.y - rd.y));
nd.push({ p1: sd, p2: rd, comprimento: c(ud), comprimentoH: c(td), desnivel: c(sd.y - rd.y) });
od += ud;
} else rd.y = c(kd);
md.push(rd);
});
return { pontos: md, trechos: nd, cotaInicial: c(b(jd.cotaInicial, 0)), cotaSaida: md.length ? md[md.length - 1].y : c(b(jd.cotaInicial, 0)),
desnivel: md.length ? c(md[0].y - md[md.length - 1].y) : 0, comprimento: c(od) };
}
function W(id, jd) {
if (id.nome) jd.nome = e(id.nome).slice(0, 40);
if (id.comentarios) jd.comentarios = e(id.comentarios).slice(0, 300);
if (id.faseCriada) jd.faseCriada = e(id.faseCriada).slice(0, 40);
if (id.faseDemolida && id.faseDemolida !== "Nenhum") jd.faseDemolida = e(id.faseDemolida).slice(0, 40);
if (id.nivelId != null && id.nivelId !== "") jd.nivelId = e(id.nivelId).slice(0, 80);
}
function X(id) {
var jd = t[id.peca]; if (!jd) return null;
var kd = b(id.x, NaN), ld = b(id.y, NaN), md = b(id.z, NaN);
if (!isFinite(kd) || !isFinite(ld) || !isFinite(md)) return null;
var nd = jd.sistemas.indexOf(id.sistema) >= 0 ? id.sistema : jd.sistemas[0];
var od = jd.materiais ? (jd.materiais.indexOf(id.material) >= 0 ? id.material : jd.material) : jd.material;
var pd = jd.dns.indexOf(e(id.dn)) >= 0 ? e(id.dn) : jd.dn;
var qd = { id: id.id, peca: id.peca, sistema: nd, material: od, dn: pd, x: kd, y: ld, z: md, rotY: b(id.rotY, 0) };
if (id.saidaGirada === true) qd.saidaGirada = true;
if (id.peca === "espera_maquina" && id.aquecimento === true) qd.aquecimento = true;
if (b(id.rebaixo, 0) > 0) { var rd = Yb(id); if (rd > 0) qd.rebaixo = c(Math.min(b(id.rebaixo, 0), rd)); }
if (id.peca === "extintor" && e(id.capacidade)) qd.capacidade = e(id.capacidade).slice(0, 40);
if (jd.sistemas[0] === "eletrica") {
qd.alturaPiso = b(id.alturaPiso, null);
qd.aplicacao = id.peca === "caixa_octogonal" ? (id.aplicacao === "forro" ? "forro" : "laje") : v(qd.alturaPiso);
} else qd.aplicacao = nd;
var sd = jd.captura, td = jd.forma === "cil" ? (jd.prof || 0) : 0.06;
if (jd.profVariavel && isFinite(b(id.prof, NaN)) && b(id.prof, 0) > 0) td = b(id.prof, td);
if (jd.profVariavel) qd.prof = c(td);
if (jd.tipos) {
qd.tipoCaixa = jd.tipos[id.tipoCaixa] ? id.tipoCaixa : "alvenaria";
var ud = qd.tipoCaixa === "pvc300" || qd.tipoCaixa === "tigre";
qd.tampa = ud ? "pvc" : (id.tampa === "ferro" ? "ferro" : "concreto");
qd.dn = ud ? "300" : "600";
}
W(id, qd);
qd.hub = { x: kd, z: md, yTop: ld + (jd.forma === "caixa" ? 0.06 : 0.02), yBot: ld - td - 0.02, r: sd };
return qd;
}
function Y() { return { trechos: {}, ordemT: [], pecas: {}, ordemP: [], acessorios: {}, ordemAc: [], nomesSis: {} }; }
function Z(id, jd) {
var kd = {}, ld = (id && id.instalacoes) || {};
[ld.trechos, ld.pecas, ld.acessorios, id && id.familias, id && id.caixas].forEach(function (md) { f(md).forEach(function (nd) { if (nd && nd.id != null) kd[String(nd.id)] = 1; }); });
f(id && id.identificadores).forEach(function (md) { if (!md) return; if (md.alvo != null) kd[String(md.alvo)] = 1; f(md.cadeia).forEach(function (nd) { kd[String(nd)] = 1; }); });
Object.keys(ld.nomesPrumada || {}).forEach(function (md) { kd[md] = 1; });
Object.keys(ld.nomesPrumadaIds || {}).forEach(function (md) { f(ld.nomesPrumadaIds[md]).forEach(function (nd) { kd[String(nd)] = 1; }); });
Object.keys(ld.nomesSistema || {}).forEach(function (md) { kd[md] = 1; });
(function md(nd) { f(nd).forEach(function (od) {
if (!od) return;
if (od.id != null) kd[String(od.id)] = 1;
if (od.novoId != null) kd[String(od.novoId)] = 1;
if (od.alvos && typeof od.alvos === "object") Object.keys(od.alvos).forEach(function (pd) { kd[pd] = 1; });
if (Array.isArray(od.ops)) md(od.ops);
}); })(jd);
return kd;
}
function _(id, jd, kd) {
kd = kd || {}; var ld = kd.sufixo == null ? "-e" : String(kd.sufixo), md = kd.usados || {}, nd = Z(id, kd.ops), od = 100000;
for (var pd = 1; pd < od; pd++) { var qd = String(jd) + ld + pd; if (!md[qd] && !nd[qd]) { md[qd] = 1; return qd; } }
var rd = String(jd) + ld + Date.now().toString(36); md[rd] = 1; return rd;
}
function $(id) {
if (!id || id.id == null || !Array.isArray(id.pts) || id.pts.length < 2) return null;
var jd = [];
for (var kd = 0; kd < id.pts.length; kd++) {
var ld = id.pts[kd];
if (!ld || typeof ld.x !== "number" || typeof ld.y !== "number" || typeof ld.z !== "number" || !isFinite(ld.x) || !isFinite(ld.y) || !isFinite(ld.z)) return null;
jd.push({ x: c(ld.x), y: tc(ld.y), z: c(ld.z) });
}
var md = { id: id.id, pts: jd };
var nd = e(id.nome).trim().slice(0, 60); if (nd) md.nome = nd;
if (id.perfil && typeof id.perfil === "object") { md.perfil = {}; ["dn", "decl", "prof", "terreno", "ele"].forEach(function (od) { var pd = id.perfil[od]; if (typeof pd === "number" && isFinite(pd)) md.perfil[od] = pd; }); }
return md;
}
function aa(id, jd) {
if (!id || !jd || !jd.op) return false;
if (!id.acessorios) { id.acessorios = {}; id.ordemAc = []; id.nomesSis = {}; }
if (jd.op === "instRef") {
var kd = $(jd); if (!kd) return false;
if (!id.referencias) { id.referencias = {}; id.ordemR = []; }
if (id.trechos[jd.id] || id.pecas[jd.id]) return false;
id.referencias[jd.id] = kd;
if (id.ordemR.indexOf(jd.id) < 0) id.ordemR.push(jd.id);
return true;
}
if (jd.op === "apagar" && jd.id != null && id.referencias && id.referencias[jd.id]) { delete id.referencias[jd.id]; id.ordemR.splice(id.ordemR.indexOf(jd.id), 1); return true; }
if (jd.op === "acessorio") return xc(id, jd);
if (jd.op === "ligEletrica" && jd.id != null) {
if (!id.ligacoes) { id.ligacoes = {}; id.ordemLig = []; }
id.ligacoes[jd.id] = g(jd);
if (id.ordemLig.indexOf(jd.id) < 0) id.ordemLig.push(jd.id);
return true;
}
if (jd.op === "apagar" && jd.id != null && id.ligacoes && id.ligacoes[jd.id]) { delete id.ligacoes[jd.id]; id.ordemLig.splice(id.ordemLig.indexOf(jd.id), 1); return true; }
if (jd.op === "instOpcao" && jd.id === "partirNasConexoes") { if (!id.opcoes) id.opcoes = {}; if (jd.valor === false) id.opcoes.partirNasConexoes = false; else delete id.opcoes.partirNasConexoes; return true; }
if (jd.op === "instSistema" && jd.id != null) {
if (!id.trechos[jd.id]) return false;
var ld = e(jd.nome).trim().slice(0, 60);
if (ld) id.nomesSis[jd.id] = ld; else delete id.nomesSis[jd.id];
return true;
}
if (jd.op === "instPrumada" && jd.id != null) {
var md = e(jd.nome).trim().slice(0, 60);
if (!id.trechos[jd.id]) {
if (!md && id.nomesPrum && id.nomesPrum[jd.id] != null) { delete id.nomesPrum[jd.id]; if (id.nomesPrumIds) delete id.nomesPrumIds[jd.id]; return true; }
return false;
}
if (!id.nomesPrum) id.nomesPrum = {};
if (md) {
id.nomesPrum[jd.id] = md;
var nd = f(jd.ids).map(e).filter(function (Ad) { return Ad && Ad.length <= 80; }).slice(0, 500);
if (nd.length) { if (!id.nomesPrumIds) id.nomesPrumIds = {}; id.nomesPrumIds[jd.id] = nd; } else if (id.nomesPrumIds) delete id.nomesPrumIds[jd.id];
} else { delete id.nomesPrum[jd.id]; if (id.nomesPrumIds) delete id.nomesPrumIds[jd.id]; }
return true;
}
if (id.acessorios[jd.id] && jd.id != null) {
if (jd.op === "instAlterar") {
var od = g(id.acessorios[jd.id]);
if (jd.tipoId !== undefined) od.tipoId = e(jd.tipoId);
if (jd.dn !== undefined && isFinite(Number(jd.dn)) && Number(jd.dn) > 0) od.dn = Number(jd.dn);
if (jd.dy !== undefined && isFinite(Number(jd.dy)) && od.centro) od.centro = { x: od.centro.x, y: Math.round((od.centro.y + Number(jd.dy)) * 1e6) / 1e6, z: od.centro.z };
if (jd.giro !== undefined) { var pd = ((b(jd.giro, 0) % 360) + 360) % 360; if (pd) od.giro = pd; else delete od.giro; }
if (!wc(od)) return false;
id.acessorios[jd.id] = od; return true;
}
if (jd.op === "apagar") return yc(id, jd.id);
return false;
}
if (jd.op === "trecho" && jd.id != null) {
var qd = T(jd); if (!qd) return false;
if (id.pecas[jd.id]) return false;
id.trechos[jd.id] = g(jd);
if (id.ordemT.indexOf(jd.id) < 0) id.ordemT.push(jd.id);
return true;
}
if (jd.op === "peca" && jd.id != null) {
if (!X(jd) || id.trechos[jd.id]) return false;
id.pecas[jd.id] = g(jd);
if (id.ordemP.indexOf(jd.id) < 0) id.ordemP.push(jd.id);
return true;
}
if (jd.op === "instAlterar" && jd.id != null) {
var rd = id.trechos[jd.id] || id.pecas[jd.id]; if (!rd) return false;
var sd = g(rd);
["sistema", "material", "dn", "aplicacao", "pn", "classe", "iso", "larg", "alt", "bitola", "serie", "peca", "alturaPiso", "rotY", "saidaGirada", "rebaixo", "aquecimento", "continua", "juntaIni", "juntaFim", "juntaMotivo", "emenda", "excentrica", "comentarios", "nome", "faseCriada", "faseDemolida", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "tipoCaixa", "tampa", "prof", "nivelId", "cabo", "curvaDN"].forEach(function (Ad) { if (jd[Ad] !== undefined) sd[Ad] = jd[Ad]; });
if (jd.cabo === "") delete sd.cabo;
if (jd.curvaDN === "") delete sd.curvaDN;
if (jd.nivelId === "" || jd.nivelId === null) delete sd.nivelId;
if (jd.continua === "") delete sd.continua;
if (jd.pecaIni === "") delete sd.pecaIni;
if (jd.pecaFim === "") delete sd.pecaFim;
if (jd.aplicacao === "") delete sd.aplicacao;
if (id.trechos[jd.id]) { if (!T(sd)) return false; id.trechos[jd.id] = sd; }
else { if (!X(sd)) return false; id.pecas[jd.id] = sd; }
return true;
}
if (jd.op === "mover" && jd.id != null) {
var td = b(jd.cx, NaN), ud = b(jd.cz, NaN); if (!isFinite(td) || !isFinite(ud)) return false;
if (id.trechos[jd.id]) {
var vd = id.trechos[jd.id], wd = (vd.p1.x + vd.p2.x) / 2, xd = (vd.p1.z + vd.p2.z) / 2, yd = td - wd, zd = ud - xd;
vd.p1 = { x: c(vd.p1.x + yd), y: vd.p1.y, z: c(vd.p1.z + zd) }; vd.p2 = { x: c(vd.p2.x + yd), y: vd.p2.y, z: c(vd.p2.z + zd) };
return true;
}
if (id.pecas[jd.id]) { id.pecas[jd.id].x = c(td); id.pecas[jd.id].z = c(ud); return true; }
return false;
}
if (jd.op === "apagar" && jd.id != null) {
if (id.trechos[jd.id]) {
f(id.ordemAc).slice().forEach(function (Ad) { var Bd = id.acessorios[Ad]; if (Bd && (String(Bd.trecho) === String(jd.id) || (Bd.novoId != null && String(Bd.novoId) === String(jd.id)))) { delete id.acessorios[Ad]; id.ordemAc.splice(id.ordemAc.indexOf(Ad), 1); } });
delete id.trechos[jd.id]; id.ordemT.splice(id.ordemT.indexOf(jd.id), 1); return true;
}
if (id.pecas[jd.id]) { delete id.pecas[jd.id]; id.ordemP.splice(id.ordemP.indexOf(jd.id), 1); return true; }
return false;
}
return false;
}
function ba(id) {
if (!id) return { trechos: [], pecas: [] };
var jd = {
trechos: id.ordemT.map(function (pd) { return T(id.trechos[pd]); }).filter(Boolean),
pecas: id.ordemP.map(function (pd) { return X(id.pecas[pd]); }).filter(Boolean)
};
var kd = Q(jd.trechos, jd.pecas);
jd.trechos.forEach(function (pd) { if (kd[pd.id]) pd.comprimentoReal = kd[pd.id].real; });
var ld = f(id.ordemAc).map(function (pd) { return wc(id.acessorios[pd]); }).filter(Boolean);
if (ld.length) jd.acessorios = ld;
if (id.nomesSis && Object.keys(id.nomesSis).length) jd.nomesSistema = g(id.nomesSis);
if (id.nomesPrum) {
var md = function (pd) { if (id.trechos[pd]) return true; var qd = id.nomesPrumIds && id.nomesPrumIds[pd]; return !!(qd && qd.some(function (rd) { return id.trechos[rd]; })); };
var nd = Object.keys(id.nomesPrum).filter(md);
if (nd.length) {
jd.nomesPrumada = {}; nd.forEach(function (pd) { jd.nomesPrumada[pd] = id.nomesPrum[pd]; });
var od = nd.filter(function (pd) { return id.nomesPrumIds && id.nomesPrumIds[pd]; });
if (od.length) { jd.nomesPrumadaIds = {}; od.forEach(function (pd) { jd.nomesPrumadaIds[pd] = id.nomesPrumIds[pd].slice(); }); }
}
}
if (id.opcoes && Object.keys(id.opcoes).length) jd.opcoes = g(id.opcoes);
if (id.ordemR && id.ordemR.length) jd.referencias = id.ordemR.map(function (pd) { return $(id.referencias[pd]); }).filter(Boolean);
if (id.ordemLig && id.ordemLig.length) jd.ligacoes = id.ordemLig.map(function (pd) { var qd = g(id.ligacoes[pd]); delete qd.op; return qd; });
return jd;
}
function ca(id) {
if (!id) return false;
function jd(ld) { return typeof ld === "number" && isFinite(ld); }
function kd(ld) { return !!ld && jd(ld.x) && jd(ld.y) && jd(ld.z); }
if (id.op === "trecho") return id.id != null && !!i[id.sistema] && kd(id.p1) && kd(id.p2) && (id.dn == null || jd(id.dn));
if (id.op === "peca") return id.id != null && !!t[id.peca] && jd(id.x) && jd(id.y) && jd(id.z);
if (id.op === "instAlterar") return id.id != null;
if (id.op === "acessorio") return id.id != null && typeof id.famId === "string" && !!lc[id.famId] && jd(id.x) && jd(id.y) && jd(id.z) &&
(id.trecho == null ? true : id.novoId != null) && (id.comprimento == null || jd(id.comprimento)) && (id.giro == null || jd(id.giro));
if (id.op === "instSistema") return id.id != null && typeof id.nome === "string";
if (id.op === "instPrumada") return id.id != null && typeof id.nome === "string";
if (id.op === "instOpcao") return id.id === "partirNasConexoes" && typeof id.valor === "boolean";
if (id.op === "ligEletrica") return id.id != null && typeof id.amb === "string" && Array.isArray(id.comandos);
if (id.op === "instRef") return id.id != null && Array.isArray(id.pts) && id.pts.length >= 2 && id.pts.length <= 500 && id.pts.every(kd);
return false;
}
function da(id) { return /^(?:[^:]|::)*/.exec(e(id))[0]; }
function ea(id) { return e(id).slice(da(id).length + 1); }
function fa(id, jd) {
var kd = [];
if (!id) return kd;
var ld = b(jd && jd.rotY, 0), md = Math.cos(ld), nd = Math.sin(ld), od = id.caixa;
var pd = od && isFinite(od.z0) && isFinite(od.z1) && od.z1 - od.z0 > E * 2;
if (pd && f(id.conectores).some(function (rd) { return rd && Math.abs(b(rd.z, 0) - od.z1) <= E; })) pd = false;
var qd = pd && id.faceParede != null && isFinite(Number(id.faceParede)) ? Number(id.faceParede) : (od ? od.z0 : 0);
f(id.conectores).forEach(function (rd, sd) {
if (!rd || !i[rd.sistema]) return;
var td = b(rd.x, 0), ud = b(rd.y, 0), vd = b(rd.z, 0);
var wd = { id: (jd && jd.id != null ? jd.id : "") + ":" + (rd.id || ("c" + sd)), famInst: jd ? jd.id : null, nome: e(rd.nome) || i[rd.sistema].nome,
sistema: rd.sistema, dn: b(rd.dn, 0),
x: c(b(jd && jd.x, 0) + td * md + vd * nd), y: c(b(jd && jd.y, 0) + ud), z: c(b(jd && jd.z, 0) - td * nd + vd * md) };
if (pd && Math.abs(vd - qd) <= E) wd.parede = { x: c(-nd), z: c(-md), d: c(Math.max(0, vd - qd)) };
if (rd.papel) wd.papel = e(rd.papel);
if (rd.porta) wd.porta = e(rd.porta);
if (rd.opcional === true) wd.opcional = true;
if (rd.bidirecional === true || rd.bidirecional === false) wd.bidirecional = rd.bidirecional;
if (rd.rosca) wd.rosca = e(rd.rosca);
if (rd.roscaFemea === true) wd.roscaFemea = true;
if (rd.solda) wd.solda = e(rd.solda);
if (rd.cabe != null) { wd.cabe = rd.cabe ? 1 : 0; wd.pecaCabe = rd.pecaCabe === 0 ? 0 : 1; }
if (rd.dir && typeof rd.dir === "object") { var xd = b(rd.dir.x, 0), yd = b(rd.dir.y, 0), zd = b(rd.dir.z, 0); wd.dirTubo = { x: c(xd * md + zd * nd), y: c(yd), z: c(-xd * nd + zd * md) }; }
wd.rotY = ld;
kd.push(wd);
});
return kd;
}
var ga = { fn: null, m: null, t: 0 };
function ha(id, jd) {
var kd = Date.now();
if (ga.fn !== id || !ga.m || kd - ga.t > 60000) { ga.fn = id; ga.m = {}; }
ga.t = kd;
var ld = String(jd.famId) + "|" + String(jd.tipoId) + "|" + JSON.stringify(jd.inst === undefined ? null : jd.inst);
if (Object.prototype.hasOwnProperty.call(ga.m, ld)) return ga.m[ld];
return (ga.m[ld] = id(jd.famId, jd.tipoId, jd.inst));
}
var ia = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };
function ja(id, jd) {
var kd = [];
f(id && id.familias).forEach(function (ld) {
var md = typeof jd === "function" ? ha(jd, ld) : null, nd = md && (md.caixaObstaculo || md.caixa);
if (!nd || ![nd.x0, nd.x1, nd.y0, nd.y1, nd.z0, nd.z1].every(isFinite) || nd.y1 <= D) return;
var od = b(ld.rotY, 0), pd = Math.cos(od), qd = Math.sin(od), rd = (nd.x0 + nd.x1) / 2, sd = (nd.z0 + nd.z1) / 2;
var td = (md && md.valores) || {}, ud = ia[ld.famId] ? Math.max(b(td.Diametro, 0), b(td.Diametro_corpo, 0)) : 0;
kd.push({ raio: ud > 0 ? c(ud / 2 + 0.02) : 0, ru: c(-rd), rw: c(-sd), id: ld.id, famId: ld.famId, cx: c(b(ld.x, 0) + rd * pd + sd * qd), cz: c(b(ld.z, 0) - rd * qd + sd * pd), ux: pd, uz: -qd,
hl: c((nd.x1 - nd.x0) / 2), hw: c((nd.z1 - nd.z0) / 2), y0: c(b(ld.y, 0) + nd.y0), y1: c(b(ld.y, 0) + nd.y1) });
});
return kd;
}
function ka(id, jd, kd, ld) {
var md = b(ld, 0), nd = 0, od = 1;
function pd(Jd) { var Kd = Jd.x - id.cx, Ld = Jd.z - id.cz; return { u: Kd * id.ux + Ld * id.uz, w: -Kd * id.uz + Ld * id.ux, y: Jd.y }; }
var qd = pd(jd), rd = pd(kd), sd = [["u", -id.hl + md, id.hl - md], ["w", -id.hw + md, id.hw - md], ["y", id.y0 + md, id.y1 - md]];
for (var td = 0; td < 3; td++) {
var ud = sd[td][0], vd = sd[td][1], wd = sd[td][2], xd = qd[ud], yd = rd[ud] - xd;
if (!(wd > vd)) return false;
if (Math.abs(yd) < 1e-12) { if (xd <= vd || xd >= wd) return false; continue; }
var zd = (vd - xd) / yd, Ad = (wd - xd) / yd; if (zd > Ad) { var Bd = zd; zd = Ad; Ad = Bd; }
if (zd > nd) nd = zd; if (Ad < od) od = Ad; if (nd >= od) return false;
}
if (id.raio > 0) {
var Cd = qd.u + (rd.u - qd.u) * nd - b(id.ru, 0), Dd = qd.w + (rd.w - qd.w) * nd - b(id.rw, 0), Ed = (rd.u - qd.u) * (od - nd), Fd = (rd.w - qd.w) * (od - nd), Gd = Ed * Ed + Fd * Fd;
var ud = Gd > 1e-12 ? Math.max(0, Math.min(1, -(Cd * Ed + Dd * Fd) / Gd)) : 0, Hd = Cd + Ed * ud, Id = Dd + Fd * ud;
return Math.sqrt(Hd * Hd + Id * Id) < id.raio - md;
}
return true;
}
function la(id, jd, kd, ld, md, nd) {
var od = b(nd, 0.002), pd = Math.max(0, b(ld, 0)), qd = { x: jd.x, y: jd.y, z: jd.z }, rd = { x: kd.x, y: kd.y, z: kd.z };
var sd = J(qd, rd); if (!(sd > 1e-9)) return false;
function td(zd) { return f(md).some(function (Ad) { return J(Ad, zd) <= H; }); }
var ud = { x: (rd.x - qd.x) / sd, y: (rd.y - qd.y) / sd, z: (rd.z - qd.z) / sd }, vd = td(qd) ? pd + od : 0, wd = td(rd) ? pd + od : 0;
if (vd + wd >= sd) return false;
var xd = { x: qd.x + ud.x * vd, y: qd.y + ud.y * vd, z: qd.z + ud.z * vd }, yd = { x: rd.x - ud.x * wd, y: rd.y - ud.y * wd, z: rd.z - ud.z * wd };
return ka(id, xd, yd, od - pd);
}
function ma(id, jd) {
var kd = q(id, jd);
if (id !== "esgoto") return kd;
var ld = h("HidNormas", "./hidnormas.js");
try {
var md = ld && ld.tabela ? ld.tabela("es.declividade_minima") : null;
var nd = md && md.linhas ? md.linhas.filter(function (od) { return od.dn_max === "*" || Number(od.dn_max) >= jd; })
.sort(function (od, pd) { return (od.dn_max === "*" ? Infinity : Number(od.dn_max)) - (pd.dn_max === "*" ? Infinity : Number(pd.dn_max)); })[0] : null;
if (nd && isFinite(Number(nd.declividade_pct))) kd = Math.max(kd, Number(nd.declividade_pct));
} catch (od) {}
return kd;
}
function na(id) {
var jd = { op: "trecho", id: id.id, sistema: id.sistema, material: id.material, dn: id.dn, p1: { x: id.p1.x, y: id.p1.y, z: id.p1.z }, p2: { x: id.p2.x, y: id.p2.y, z: id.p2.z } };
["pn", "classe", "iso", "serie", "linha", "continua", "larg", "alt", "bitola", "pecaIni", "pecaFim", "nivelId", "cabo", "curvaDN"].forEach(function (kd) { if (id[kd] != null && id[kd] !== "") jd[kd] = id[kd]; });
if (id.transpLado) { jd.transpLado = { x: id.transpLado.x, z: id.transpLado.z }; if (id.transpLado.y) jd.transpLado.y = id.transpLado.y; }
if (!id.aplicacaoAuto && id.aplicacao) jd.aplicacao = id.aplicacao;
return jd;
}
function oa(id, jd, kd, ld) {
var md = (id && id.instalacoes) || { trechos: [] }, nd = f(md.trechos).filter(function (rd) { return rd.id === jd; })[0];
if (!nd || (kd !== "p1" && kd !== "p2") || !isFinite(Number(ld))) return { ok: false, erro: "Trecho ou cota inválida.", ops: [] };
var od = nd[kd], pd = [];
f(md.trechos).forEach(function (rd) {
if (rd.sistema !== nd.sistema) return;
var sd = null;
["p1", "p2"].forEach(function (td) { if (J(rd[td], od) <= D) { sd = sd || na(rd); sd[td] = { x: rd[td].x, y: c(Number(ld)), z: rd[td].z }; } });
if (sd) pd.push(sd);
});
var qd = pd.filter(function (rd) { return !T(rd); });
if (qd.length) return { ok: false, erro: "A cota nova deixa o trecho " + qd[0].id + " sem comprimento.", ops: [] };
return { ok: true, ops: pd };
}
function pa(id, jd, kd) {
var ld = f(id && id.instalacoes && id.instalacoes.trechos).filter(function (rd) { return rd.id === jd; })[0]; if (!ld || !kd) return [];
var md = Math.pow(ld.p2.x - ld.p1.x, 2) + Math.pow(ld.p2.y - ld.p1.y, 2) + Math.pow(ld.p2.z - ld.p1.z, 2); if (!(md > 0)) return [];
var nd = ((kd.x - ld.p1.x) * (ld.p2.x - ld.p1.x) + (kd.y - ld.p1.y) * (ld.p2.y - ld.p1.y) + (kd.z - ld.p1.z) * (ld.p2.z - ld.p1.z)) / md;
if (!(nd > 0.001 && nd < 0.999)) return [];
var od = { x: c(ld.p1.x + (ld.p2.x - ld.p1.x) * nd), y: c(ld.p1.y + (ld.p2.y - ld.p1.y) * nd), z: c(ld.p1.z + (ld.p2.z - ld.p1.z) * nd) };
var pd = na(ld), qd = na(ld); pd.p2 = od; qd.p1 = od; qd.id = jd + "b";
delete pd.continua; delete qd.continua;
delete pd.pecaFim; delete qd.pecaIni;
if (ld.continua === "p1" || ld.continua === "ambos") pd.continua = "p1";
if (ld.continua === "p2" || ld.continua === "ambos") qd.continua = "p2";
return [pd, qd];
}
function qa(id, jd, kd, ld) {
var md = b(ld, NaN);
if (!(md > 0)) return { ok: false, erro: "DN inválido.", ops: [], avisos: [] };
var nd = (id && id.instalacoes) || { trechos: [] }, od = {}, pd = [], qd = [];
f(nd.trechos).forEach(function (Ad) { od[Ad.id] = Ad; });
var rd = null;
f(kd).forEach(function (Ad) {
Ad = e(Ad).replace(/^edit:/, "");
if (od[Ad]) { if (pd.indexOf(Ad) < 0) pd.push(Ad); return; }
if (!rd) rd = ib(id, jd);
var Bd = rd.conexoes.filter(function (Cd) { return Cd.id === Ad; })[0];
if (Bd) f(Bd.ramos).forEach(function (Cd) { if (od[Cd] && pd.indexOf(Cd) < 0) pd.push(Cd); });
});
if (!pd.length) return { ok: false, erro: "Nada para trocar: selecione um tubo ou uma conexão.", ops: [], avisos: [] };
for (var sd = 0; sd < pd.length; sd++) {
var td = od[pd[sd]], ud = o[td.material];
if (!ud || ud.secao) return { ok: false, erro: "O trecho " + td.id + " não tem diâmetro (seção retangular).", ops: [], avisos: [] };
if (f(ud.dns).length && ud.dns.indexOf(md) < 0) return { ok: false, erro: "DN " + md + " não existe em " + ud.nome + " (" + ud.dns.join(", ") + "): nada foi trocado.", ops: [], avisos: [] };
}
var vd = {}; f(nd.trechos).forEach(function (Ad) { vd[Ad.id] = { t: Ad, p1: { x: Ad.p1.x, y: Ad.p1.y, z: Ad.p1.z }, p2: { x: Ad.p2.x, y: Ad.p2.y, z: Ad.p2.z }, mudou: false, dn: Ad.dn }; });
pd.forEach(function (Ad) { vd[Ad].dn = md; });
function wd(Ad, Bd) { return J(Ad, Bd) <= D; }
function xd(Ad) { return Math.sqrt(Math.pow(Ad.p2.x - Ad.p1.x, 2) + Math.pow(Ad.p2.z - Ad.p1.z, 2)) > D; }
function yd(Ad, Bd, Cd, Dd, Ed) {
var Fd = c(Ad.x) + "," + c(Ad.y) + "," + c(Ad.z); if (Dd[Fd]) return; Dd[Fd] = 1;
var Gd = { x: Ad.x, y: Ad.y, z: Ad.z };
Object.keys(vd).forEach(function (Hd) {
var Id = vd[Hd]; if (Id.t.sistema !== Cd || Hd === Ed) return;
if (!xd(Id)) {
var Jd = Id.p1.y >= Id.p2.y ? "p1" : "p2";
if (wd(Id[Jd], Gd)) { Id[Jd].y = c(Id[Jd].y - Bd); Id.mudou = true; }
return;
}
if (wd(Id.p1, Gd)) {
Id.p1.y = c(Id.p1.y - Bd); var Kd = { x: Id.p2.x, y: Id.p2.y, z: Id.p2.z }; Id.p2.y = c(Id.p2.y - Bd); Id.mudou = true;
yd(Kd, Bd, Cd, Dd, null);
} else if (wd(Id.p2, Gd)) { Id.p2.y = c(Id.p2.y - Bd); Id.mudou = true; }
});
}
pd.forEach(function (Ad) {
var Bd = vd[Ad], Cd = Bd.t, Dd = i[Cd.sistema]; if (!Dd || !Dd.gravidade || !xd(Bd)) return;
var Ed = Math.sqrt(Math.pow(Bd.p2.x - Bd.p1.x, 2) + Math.pow(Bd.p2.z - Bd.p1.z, 2)), Fd = ma(Cd.sistema, md), Gd = Bd.p1.y - Bd.p2.y, Hd = Fd / 100 * Ed;
if (Gd >= Hd - 1e-6) return;
var Id = Math.ceil((Hd - Gd) * 10000 - 1e-6) / 10000, Jd = { x: Bd.p2.x, y: Bd.p2.y, z: Bd.p2.z };
yd(Jd, Id, Cd.sistema, {}, Ad);
Bd.p2.y = c(Bd.p2.y - Id); Bd.mudou = true;
qd.push("trecho " + Cd.id + ": a inclinação mínima do DN " + md + " é " + String(Fd).replace(".", ",") + "% — a ponta de jusante e o que vem depois desceram " + String(Math.round(Id * 1000) / 10).replace(".", ",") + " cm");
});
var zd = [];
Object.keys(vd).forEach(function (Ad) {
var Bd = vd[Ad];
if (Bd.mudou) { var Cd = na(Bd.t); Cd.dn = Bd.dn; Cd.p1 = Bd.p1; Cd.p2 = Bd.p2; zd.push(Cd); }
else if (pd.indexOf(Ad) >= 0 && Bd.t.dn !== md) zd.push({ op: "instAlterar", id: Ad, dn: md });
});
if (!zd.length) qd.push("o DN já era " + md + ": nada a trocar");
return { ok: true, ops: zd, avisos: qd, trechos: pd };
}
function ra(id, jd) {
var kd = [];
f(id && id.familias).forEach(function (ld) {
var md = typeof jd === "function" ? ha(jd, ld) : null;
if (!md || !f(md.conectores).length) return;
fa(md, ld).forEach(function (nd) { kd.push(nd); });
});
return kd;
}
function sa(id, jd) { var kd = jd.x - id.x, ld = jd.y - id.y, md = jd.z - id.z, nd = Math.sqrt(kd * kd + ld * ld + md * md) || 1; return { x: kd / nd, y: ld / nd, z: md / nd }; }
function ta(id, jd) { return id.x * jd.x + id.y * jd.y + id.z * jd.z; }
function ua(id) { return Math.acos(Math.max(-1, Math.min(1, id))) * 180 / Math.PI; }
function va(id, jd) { return ua(-ta(id, jd)); }
var wa = { x: 0, y: 0, z: 0 }, xa = { ligada: true };
function ya(id, jd, kd) {
var ld = kd.x - jd.x, md = kd.y - jd.y, nd = kd.z - jd.z, od = ld * ld + md * md + nd * nd; if (!(od > 0)) return null;
var pd = ((id.x - jd.x) * ld + (id.y - jd.y) * md + (id.z - jd.z) * nd) / od, qd = Math.sqrt(od);
if (pd * qd <= D || (1 - pd) * qd <= D) return null;
wa.x = jd.x + ld * pd; wa.y = jd.y + md * pd; wa.z = jd.z + nd * pd;
return J(wa, id);
}
function za(id, jd, kd) {
var ld = D * 2;
return (id.x < jd.x - ld && id.x < kd.x - ld) || (id.x > jd.x + ld && id.x > kd.x + ld) || (id.z < jd.z - ld && id.z < kd.z - ld) || (id.z > jd.z + ld && id.z > kd.z + ld) ||
(id.y < jd.y - ld && id.y < kd.y - ld) || (id.y > jd.y + ld && id.y > kd.y + ld);
}
function Aa(id, jd, kd) {
if (kd !== "agua_fria" && kd !== "agua_quente") return false;
var ld = b((t[jd.peca] || {}).h, 0); return ld > 0 && id.y < jd.y - ld - b(jd.rebaixo, 0) - 0.05;
}
function Ba(id, jd) {
var kd = id.x - jd.x, ld = id.z - jd.z;
return Math.sqrt(kd * kd + ld * ld) <= jd.r + 1e-9 && id.y <= jd.yTop + 1e-9 && id.y >= jd.yBot - 1e-9;
}
var Ca = { "pvc_esgoto|150": 553.6, "pvc_esgoto|200": 607.1, "pvc_serie_r|100": 0 };
function Da(id, jd, kd) {
var ld = h("HidGeoDados", "./biminstgeodados.js"), md = e(kd);
if (!ld) return false;
if (jd === "juncao_dupla" && md.indexOf("x") < 0 && Da(id, jd, md + "x" + md)) return true;
return ["conexoes", "conexoesBrutas"].some(function (nd) { var od = ld[nd] && ld[nd][id]; return !!(od && od[jd] && od[jd][md]); }) ||
f(ld.semCota).some(function (nd) { return !!nd && nd.material === id && nd.tipo === jd && e(nd.dn) === md; });
}
function Ea(id) { var jd = h("HidGeoDados", "./biminstgeodados.js"); return !(jd && jd.conexoes && jd.conexoes[id] && jd.conexoes[id].te); }
function Fa(id) { return id && id.length === 3 ? { x: +id[0], y: +id[1], z: +id[2] } : id; }
function Ga(id) {
var jd = h("HidPortas", "./biminstportas.js"), kd = [];
if (!jd || !id || !id.tipo || !jd.info(id.tipo)) return { ok: true, itens: kd, semDados: true };
var ld = jd.info(id.tipo), md = ld.portas, nd = C(id.tipo, id.material), od = f(id.ramos);
var pd = md.filter(function (ud) { return ud.papel !== "tampa" && (ud.papel !== "ponto" || id.conector); });
var qd = pd.map(function (ud) { return ud.id; }).join(", ");
var rd = od.length + (id.conector ? 1 : 0);
if (rd !== pd.length) kd.push({ tipo: "contagem", texto: nd + ": o nó tem " + rd + " bocas ligadas, mas a peça tem " + pd.length + " que ligam tubo (portas " + qd + ")" });
if (ld.naoDeduzir) kd.push({ tipo: "invertida", texto: nd + ": ramal contra o fluxo — uso só em ventilação, nunca deduzida automaticamente; confira" });
if (md.length === 2 && od.length === 2 && od[0].dir && od[1].dir) {
var sd = jd.deflexao(id.tipo), td = va(Fa(od[0].dir), Fa(od[1].dir));
if (sd > 1 && Math.abs(td - sd) > 10) kd.push({ tipo: "deflexao", texto: nd + ": o desvio medido no nó é " + Math.round(td) + "°, mas a deflexão entre as portas " + md[0].id + " e " + md[1].id + " da peça é " + Math.round(sd) + "°" });
}
return { ok: !kd.length, itens: kd };
}
function Ha(id, jd) {
var kd = h("HidTransp", "./biminsttransp.js"); if (!kd) return null;
var ld = id.filter(function (pd) { return pd.pecaLinha === "curva_transposicao"; }); if (!ld.length) ld = id;
var md = Math.round(Math.max.apply(null, ld.map(function (pd) { return pd.dn || 0; }))), nd = (ld[0] || {}).material, od = kd.regra(md, nd);
if (!od) return kd.DNS[nd] ? "a curva de transposição só existe para DN " + kd.DNS[nd].join("/") + " de " + o[nd].nome + "; este tubo é DN " + md : "a curva de transposição só existe em PVC soldável e CPVC";
if (jd && !(jd.sistema === "agua_fria" || jd.sistema === "agua_quente")) return "só se cruza outro tubo de água";
if (jd && kd.deDe(jd) > od.deMaxCruzado + 1e-6) return "o arco libera tubo de até DE " + od.deMaxCruzado + " mm; o tubo cruzado é DN " + jd.dn;
return null;
}
function Ia(id, jd) {
var kd = L(jd), ld = o[(id[0] || {}).material] || {};
if (!y[kd] || ld.larguras || ld.flexivel) return null;
for (var md = 0; md < id.length; md++) { var nd = id[md].pecaLinha; if (nd && !x[nd] && z(nd, kd)) return nd; }
return null;
}
function Ja(id, jd, kd, ld, md) {
if (id !== "joelho90") return false;
try { var nd = Jb(Sb({ tipo: id, material: jd, dn: kd, dn2: 0, sistema: ld, aplicacao: md })); return !!nd && nd.status === "ok"; } catch (od) { return false; }
}
function Ka(id, jd) {
var kd = f((o[id] || {}).dns).map(Number).filter(function (md) { return md < jd; }).sort(function (md, nd) { return nd - md; });
for (var ld = 0; ld < kd.length; ld++) if (Da(id, "joelho90_visita", jd + "x" + kd[ld])) return kd[ld];
return 0;
}
function La(id, jd, kd, ld, md) {
var nd = [], od = Pa(jd, kd, ld, nd), pd = h("HidPortas", "./biminstportas.js");
var qd = jd.slice().sort(function (Dd, Ed) { return Ed.dn - Dd.dn; })[0], rd = Math.round(qd.dn), sd = Math.round(Math.min.apply(null, jd.map(function (Dd) { return Dd.dn; })));
var td = C(id, qd.material), ud = qd.material, vd = id === "curva_transposicao" ? Ha(jd, null) : null, wd = [];
var xd = rd === sd ? e(rd) : rd + "x" + sd, yd = id === "joelho90_visita" && rd === sd ? Ka(ud, rd) : 0;
if (yd) xd = rd + "x" + yd;
var zd = Ga({ tipo: id, material: ud, ramos: jd, conector: !!ld });
zd.itens.forEach(function (Dd) {
if (Dd.tipo === "invertida") wd.push(Dd.texto);
else if (!vd) {
if (Dd.tipo === "deflexao") {
var Ed = jd.length === 2 ? Math.round(va(Fa(jd[0].dir), Fa(jd[1].dir))) : null, Fd = pd.deflexao(id);
vd = td + " não serve num nó de " + (Ed == null ? "?" : Ed) + "°: a peça muda a direção em " + Math.round(Fd) + "°";
} else vd = Dd.texto;
}
});
var Ad = (kd === "esgoto" || kd === "pluvial") && rd === sd && Ja(id, ud, rd, kd, qd.aplicacao);
if (!vd && !Ad && !Da(ud, id, xd)) vd = td + " DN " + xd.replace("x", " × ") + " não existe no catálogo de " + ((o[ud] || {}).nome || ud);
if (vd) {
nd.forEach(function (Dd) { md.push(Dd); });
md.push("conexão escolhida não aplicada — " + vd + ". Ficou a conexão automática" + (od.length ? " (" + C(od[0].tipo, od[0].material) + ")" : "") + "; use \"Voltar ao automático\" ou escolha outra peça");
return od;
}
nd.forEach(function (Dd) { if (/^transição de material/.test(Dd)) md.push(Dd); });
wd.forEach(function (Dd) { md.push(Dd); });
var Bd = { tipo: id, sistema: kd, material: ud, aplicacao: qd.aplicacao, dn: rd, dn2: yd || (rd === sd ? 0 : sd), forcada: true };
if (id === "curva_transposicao") { var Cd = jd.filter(function (Dd) { return Dd.pecaLinha === id && Dd.transpLado; })[0]; if (Cd) Bd.cima = [Cd.transpLado.x, Cd.transpLado.y || 0, Cd.transpLado.z]; }
return [Bd];
}
var Ma = { pvc_soldavel: [25, 50] };
function Na(id, jd) {
var kd = null, ld = 999, md, nd;
for (md = 0; md < 4; md++) for (nd = md + 1; nd < 4; nd++) { var od = va(id[md].dir, id[nd].dir); if (od < ld) { ld = od; kd = [md, nd]; } }
var pd = [0, 1, 2, 3].filter(function (zd) { return zd !== kd[0] && zd !== kd[1]; });
var qd = id[kd[0]], rd = id[kd[1]], sd = id[pd[0]], td = id[pd[1]];
if (ld > 15) return { ok: false, motivo: "sem um tubo principal reto" };
function ud(zd) { return ua(Math.abs(ta(zd.dir, qd.dir))); }
if (!(ud(sd) >= 25 && ud(sd) <= 65 && ud(td) >= 25 && ud(td) <= 65)) return { ok: false, motivo: "os ramais não chegam a 45° do tubo principal" };
function vd(zd) { var Ad = ta(zd.dir, qd.dir), Bd = { x: zd.dir.x - qd.dir.x * Ad, y: zd.dir.y - qd.dir.y * Ad, z: zd.dir.z - qd.dir.z * Ad }, Cd = Math.sqrt(ta(Bd, Bd)) || 1; return { x: Bd.x / Cd, y: Bd.y / Cd, z: Bd.z / Cd }; }
if (ta(vd(sd), vd(td)) > -0.7) return { ok: false, motivo: "os dois ramais não estão em lados opostos do tubo principal" };
if (ta(sd.dir, qd.dir) * ta(td.dir, qd.dir) <= 0) return { ok: false, motivo: "os dois ramais vêm de sentidos contrários do tubo principal" };
if (jd === "esgoto" || jd === "pluvial") {
var wd = qd.dir.y - rd.dir.y, xd = Math.abs(wd) > G ? (wd < 0 ? qd : rd) : (qd.jus && !rd.jus ? qd : (rd.jus && !qd.jus ? rd : null));
if (xd && ((!sd.jus && ta(sd.dir, xd.dir) > 0) || (!td.jus && ta(td.dir, xd.dir) > 0))) return { ok: false, motivo: "um ramal entra CONTRA o fluxo da linha principal" };
}
var yd = Math.round(qd.dn);
if ([rd, sd, td].some(function (zd) { return Math.abs(zd.dn - qd.dn) >= 0.5; }))
return { ok: false, motivo: "junção dupla com DN diferentes (" + [qd, rd, sd, td].map(function (zd) { return Math.round(zd.dn); }).join("/") + ") não existe no catálogo" };
if ([rd, sd, td].some(function (zd) { return zd.material !== qd.material; })) return { ok: false, motivo: "junção dupla com materiais diferentes" };
return { ok: true, dn: yd };
}
function Oa(id, jd, kd, ld) {
var md = Ia(id, jd);
if (md) return La(md, id, jd, kd, ld);
var nd = Pa(id, jd, kd, ld);
var od = o[id[0].material] || {};
if (id.length >= 2 && nd.length && !od.larguras && !od.flexivel) {
var pd = nd.filter(function (rd) { return rd.tipo !== "reducao" && !rd.extra; })[0] || nd[0];
var qd = ld.some(function (rd) { return /^mudança de direção de/.test(rd); });
Ga({ tipo: pd.tipo, material: pd.material, ramos: id, conector: !!kd }).itens.forEach(function (rd) {
if (rd.tipo === "deflexao" && qd) return;
ld.push(rd.texto);
});
}
return nd;
}
function Pa(id, jd, kd, ld) {
var md = [];
var nd = id[0].material, od = o[nd] || {};
var pd = {}; id.forEach(function (he) { pd[he.material] = 1; });
if (Object.keys(pd).length > 1) ld.push("transição de material no nó (" + Object.keys(pd).map(function (he) { return o[he] ? o[he].nome : he; }).join(" × ") + "): a peça de transição não é deduzida — orce à parte");
var qd = id.slice().sort(function (he, ie) { return ie.dn - he.dn; })[0];
function rd(he, ie, je, ke) {
if (he === "te_reducao" && je && (jd === "esgoto" || jd === "pluvial" || jd === "ventilacao") && !Ea(qd.material) && Da(qd.material, "juncao_reducao", e(ie) + "x" + e(je))) he = "juncao_reducao";
var le = { tipo: he, sistema: jd, material: qd.material, aplicacao: qd.aplicacao, dn: ie, dn2: je || 0 };
if (ke) Object.keys(ke).forEach(function (ue) { le[ue] = ke[ue]; });
if (he === "reducao" && je && !Ib(qd.material)) {
var me = { peca: "reducao", sistema: jd, material: le.material, aplicacao: le.aplicacao, dn: ie, dn2: je };
if (Jb(me).status !== "ok") {
var ne = f((o[le.material] || {}).dns).filter(function (ue) { return ue < ie - 0.5 && ue > je + 0.5; }).sort(function (ue, ve) { return ve - ue; });
for (var oe = 0; oe < ne.length; oe++) {
var pe = ne[oe], qe = { peca: "reducao", sistema: jd, material: le.material, aplicacao: le.aplicacao, dn: ie, dn2: pe }, re = { peca: "reducao", sistema: jd, material: le.material, aplicacao: le.aplicacao, dn: pe, dn2: je };
if (Jb(qe).status === "ok" && Jb(re).status === "ok") {
var se = {}, te = {}; Object.keys(le).forEach(function (ue) { se[ue] = le[ue]; te[ue] = le[ue]; });
se.dn2 = pe; te.dn = pe; se.serie = te.serie = ie + "x" + pe + "x" + je;
md.push(se); md.push(te); return;
}
}
}
}
md.push(le);
}
if (od.larguras) return zc(id, jd, kd, ld, md, rd);
var sd = !!od.flexivel;
var td = id.length;
if (td === 1) {
if (kd) {
if (!sd && kd.dn > 0 && Math.abs(kd.dn - id[0].dn) > 0.5) {
rd("reducao", Math.max(kd.dn, id[0].dn), Math.min(kd.dn, id[0].dn));
}
}
return md;
}
if (sd) {
if (td >= 3) ld.push("derivação de " + (od.nome || "tubo flexível") + " sem caixa: ponha uma caixa de passagem no ponto");
return md;
}
if (td === 2) {
var ud = id[0], vd = id[1], wd = va(ud.dir, vd.dir), xd = Math.max(ud.dn, vd.dn), yd = Math.min(ud.dn, vd.dn);
if (wd < 10) {
var zd = [ud.pecaLinha, vd.pecaLinha].filter(function (he) { return x[he] && x[he].indexOf(L(jd)) >= 0; })[0];
if (zd && !B(zd, nd, xd)) { ld.push(w[zd] + " DN " + xd + " de " + (od.nome || nd) + " não existe no catálogo dos fabricantes: ficou a luva (escolha outro DN ou outra peça)"); zd = null; }
if (zd && Math.abs(ud.dn - vd.dn) < 0.5) { rd(zd, xd, 0, { forcada: true }); return md; }
if (zd) ld.push(w[zd] + " pedida num nó com DN " + yd + " × " + xd + ": a peça é de um DN só — ficou a redução (confira)");
if ((jd === "esgoto" || jd === "pluvial") && Math.abs(ud.dn - vd.dn) >= 0.5) {
var Ad = ud.dir.y - vd.dir.y, Bd = Math.abs(Ad) > G ? (Ad < 0 ? ud : vd) : (ud.jus && !vd.jus ? ud : (vd.jus && !ud.jus ? vd : null));
var Cd = Bd ? (Bd === ud ? vd : ud) : null;
if (Bd && Cd.dn > Bd.dn + 0.5)
ld.push("o diâmetro diminui no sentido do escoamento (trecho " + Cd.trecho + " DN " + Cd.dn + " → trecho " + Bd.trecho + " DN " + Bd.dn + "): na rede de " + i[jd].nome.toLowerCase() + " o DN não pode reduzir a jusante — corrija");
}
if (ud.partido && vd.partido && !ud.passante && !vd.passante && Math.abs(ud.dn - vd.dn) < 0.5 && ud.material === vd.material) return md;
if (Math.abs(ud.dn - vd.dn) < 0.5) rd("luva", xd); else rd("reducao", xd, yd);
return md;
}
var Dd;
if (wd <= 67.5) Dd = "joelho45"; else Dd = "joelho90";
if (!((wd >= 35 && wd <= 55) || (wd >= 80 && wd <= 100))) ld.push("mudança de direção de " + Math.round(wd) + "°: fora de 45°/90° — conexão de " + (Dd === "joelho45" ? "45°" : "90°") + " assumida, confira o traçado");
if (Dd === "joelho90" && (jd === "esgoto" || jd === "pluvial") && !ud.vertical && !vd.vertical)
ld.push("joelho de 90° no trecho horizontal de " + i[jd].nome.toLowerCase() + ": a NBR 8160 pede, no horizontal, peças de ângulo central até 45° — confira");
if (Dd === "joelho90" && (jd === "esgoto" || jd === "pluvial") && !!ud.vertical !== !!vd.vertical) {
if (!Da(qd.material, "curva90", xd)) ld.push("curva de raio longo DN " + xd + " não está no catálogo do material: ficou joelho 90°");
else {
var Ed = h("HidGeo", "./biminstgeo.js"), Fd = null; try { Fd = Ed && Ed.cotasConexao ? Ed.cotasConexao(qd.material, "curva90", xd) : null; } catch (he) { Fd = null; }
var Gd = Fd && Fd.z > 0 ? Fd.z / 1000 : 0;
if (Ca[e(qd.material) + "|" + e(xd)] != null) Gd = Ca[e(qd.material) + "|" + e(xd)] / 1000;
var Hd = Gd > 0 && [ud, vd].filter(function (he) { return isFinite(he.comprimento) && he.comprimento + 1e-6 < Gd; })[0];
if (Hd) ld.push("curva de raio longo DN " + xd + " não cabe no trecho " + Hd.trecho + " (" + Math.round(Hd.comprimento * 100) + " cm < perna da curva " + Math.round(Gd * 100) + " cm): ficou joelho 90°");
else Dd = "curva90";
}
}
rd(Dd, xd);
if (Math.abs(ud.dn - vd.dn) >= 0.5) rd("reducao", xd, yd);
return md;
}
if (td === 3) {
var Id = null, Jd = 999;
for (var Kd = 0; Kd < 3; Kd++) for (var Ld = Kd + 1; Ld < 3; Ld++) { var Md = va(id[Kd].dir, id[Ld].dir); if (Md < Jd) { Jd = Md; Id = [Kd, Ld]; } }
var Nd = Id[0], Od = Id[1], Pd = 3 - Nd - Od, Qd = id[Nd], Rd = id[Od], Sd = id[Pd];
if (Jd > 15) ld.push("nó de três trechos sem dois alinhados (o mais próximo desvia " + Math.round(Jd) + "°): tê assumido, confira o traçado");
var Td = Math.max(Qd.dn, Rd.dn);
if (Math.abs(Qd.dn - Rd.dn) >= 0.5) rd("reducao", Td, Math.min(Qd.dn, Rd.dn));
var Ud = Math.abs(ta(Sd.dir, Qd.dir)), Vd = ua(Ud);
var Wd = jd === "esgoto" || jd === "pluvial" || jd === "ventilacao";
var Xd = Wd && Vd >= 25 && Vd <= 65;
if (Xd && (jd === "esgoto" || jd === "pluvial")) {
var Yd = Qd.dir.y - Rd.dir.y, Zd = Math.abs(Yd) > G ? (Yd < 0 ? Qd : Rd) : (Qd.jus && !Rd.jus ? Qd : (Rd.jus && !Qd.jus ? Rd : null));
if (Zd && !Sd.jus && ta(Sd.dir, Zd.dir) > 0) {
ld.push("derivação de " + i[jd].nome.toLowerCase() + " (trecho " + Sd.trecho + ") entra CONTRA o fluxo da linha principal (a " + Math.round(180 - ua(Math.abs(ta(Sd.dir, Zd.dir)))) + "° do escoamento): a junção de 45° só liga a favor do fluxo (NBR 8160) — refaça a ligação no sentido do escoamento; nenhuma conexão foi deduzida");
return md;
}
}
var _d = !Wd && jd !== "eletrica" && Vd >= 25 && Vd <= 65;
if (_d) { rd("joelho45", Sd.dn, 0, { soQto: true, extra: true }); ld.push("derivação a " + Math.round(Vd) + "° da linha de água: não existe tê a 45° — contados o tê de 90° e um joelho de 45° DN " + Sd.dn + "; para o 3D bater, refaça a saída a partir do meio do tubo (o traço põe o toco do tê)"); }
else if (!Wd && Vd < 70) ld.push("derivação a " + Math.round(Vd) + "° da linha: na água e na elétrica o tê é de 90° — confira");
var $d = Sd.dn;
if ($d > Td + 0.5) { rd(Xd ? "juncao" : "te", $d); rd("reducao", $d, Td); }
else if ($d < Td - 0.5) {
if (Xd) {
var ae = e(Td) + "x" + e($d);
if (Da(qd.material, "juncao_reducao", ae)) rd("juncao_reducao", Td, $d);
else { rd("juncao", Td, $d); ld.push("junção de redução DN " + Td + "x" + $d + " não existe no catálogo: ficou a junção simples DN " + Td + " (a redução do ramal NÃO é contada à parte — orce-a)"); }
} else {
var be = e(Td) + "x" + e($d);
if (!Wd || Ea(qd.material)) rd("te_reducao", Td, $d);
else if (Da(qd.material, "juncao_reducao", be)) { rd("juncao_reducao", Td, $d); if (Qd.vertical || Rd.vertical || !Xd) ld.push("derivação de redução DN " + Td + " × " + $d + " no " + i[jd].nome.toLowerCase() + ": tê de redução não se usa — ligada com junção de redução 45° " + Td + " × " + $d + " do catálogo (refaça a derivação a 45° a favor do fluxo)"); }
else if (!Qd.vertical && !Rd.vertical && Da(qd.material, "juncao_reducao", be)) { rd("juncao_reducao", Td, $d); ld.push("tê de redução DN " + Td + " × " + $d + " não existe na ficha do fabricante: ligação feita com junção de redução " + Td + " × " + $d + " (a peça que existe)"); }
else if (Da(qd.material, "te", e(Td)) && Da(qd.material, "reducao", be)) { rd("te", Td); rd("reducao", Td, $d); ld.push("tê de redução DN " + Td + " × " + $d + " não existe na ficha do fabricante: tê DN " + Td + " + redução " + Td + " × " + $d + " (peças que existem), com tubo entre elas"); }
else ld.push("tê de redução DN " + Td + " × " + $d + " não existe na ficha do fabricante e não há junção nem tê + redução que o substituam: nenhuma conexão foi deduzida — refaça a ligação com outro DN");
}
}
else rd(Xd ? "juncao" : "te", Td);
return md;
}
if (td === 4) {
var ce = jd === "esgoto" || jd === "pluvial" || jd === "ventilacao";
if (!ce) {
var de = Math.round(qd.dn), ee = Ma[qd.material] || [];
var fe = id.every(function (he) { return Math.abs(he.dn - qd.dn) < 0.5 && he.material === qd.material; });
ld.push(fe && ee.indexOf(de) >= 0
? "nó com quatro trechos (cruzeta DN " + de + "): a SINAPI 06/2026 não tem composição de cruzeta — orce à parte ou desdobre em dois tês"
: "nó com quatro trechos: cruzeta de " + ((o[qd.material] || {}).nome || qd.material) + " DN " + de + " não existe no catálogo dos fabricantes" +
(ee.length ? " (só DN " + ee.join(" e ") + ", com as quatro bocas iguais)" : "") + " — desdobre em dois tês");
rd("cruzeta", qd.dn);
return md;
}
var ge = Na(id, jd);
if (ge.ok && Da(qd.material, "juncao_dupla", e(ge.dn))) { rd("juncao_dupla", ge.dn); return md; }
ld.push("nó com quatro trechos: " + (ge.ok
? "junção dupla DN " + ge.dn + " de " + ((o[qd.material] || {}).nome || qd.material) + " não existe no catálogo dos fabricantes"
: ge.motivo) + " — não há cruzeta de " + i[jd].nome.toLowerCase() + " no catálogo: ligue cada ramal com a sua junção de 45°, uma adiante da outra");
rd("cruzeta", qd.dn);
return md;
}
ld.push("nó com " + td + " trechos: desdobre a ligação — nenhuma conexão foi deduzida");
return md;
}
var Qa = Math.SQRT1_2;
var Ra = { joelho_bucha: "Joelho 90° soldável com bucha de latão", luva_bucha: "Luva soldável com bucha de latão", adaptador: "Adaptador soldável curto com rosca", adaptador_caixa: "Adaptador soldável com flange para caixa d'água",
terminal_ventilacao: "Terminal de ventilação", transicao: "Peça de transição para rosca", joelho90_transicao: "Joelho 90° de transição para rosca" };
function Sa(id) {
var jd = 0; e(id).replace(/"/g, "").trim().split(/\s+/).forEach(function (kd) { var ld = kd.split("/"); jd += ld.length === 2 ? Number(ld[0]) / Number(ld[1]) : Number(ld[0]); });
return isFinite(jd) ? jd : 0;
}
var Ta = { "1/2": 15, "3/4": 20, "1": 25, "1 1/4": 32, "1 1/2": 40, "2": 50, "2 1/2": 65, "3": 80, "4": 100 };
function Ua(id) { return Ta[e(id).replace(/"/g, "").replace(/\s+/g, " ").trim()] || 0; }
function Va(id) {
var jd = h("HidFamilias", "./hidfamilias.js"), kd = jd && jd.porId ? jd.porId(id.famId) : null;
return "ponto de " + ((kd && kd.nome) || e(id.famId) || "aparelho") + " (" + e(id.famInst) + ") sem rosca padrão — peça de ligação a definir (nem a família nem a tabela RA declaram a bitola)";
}
function Wa(id, jd) {
var kd = h("HidGeoDados", "./biminstgeodados.js"), ld = {};
if (!kd) return [];
["conexoes", "conexoesBrutas"].forEach(function (md) { var nd = kd[md] && kd[md][id]; if (nd && nd[jd]) Object.keys(nd[jd]).forEach(function (od) { ld[od] = 1; }); });
f(kd.semCota).forEach(function (md) { if (md && md.material === id && md.tipo === jd && md.dn != null) ld[e(md.dn)] = 1; });
return Object.keys(ld);
}
function Xa(id, jd, kd, ld) {
var md = Wa(id, jd).filter(function (td) { return td.split("x")[0] === e(kd); });
if (!md.length) return null;
var nd = e(kd) + "x" + e(ld);
if (ld != null && md.indexOf(nd) >= 0) return { chave: nd, rosca: e(ld), exata: true };
var od = Sa(ld), pd = function (td) { return Sa(td.split("x")[1]); };
var qd = md.filter(function (td) { return pd(td) >= od - 1e-9; }).sort(function (td, ud) { return pd(td) - pd(ud); }), rd = md.filter(function (td) { return pd(td) < od - 1e-9; }).sort(function (td, ud) { return pd(ud) - pd(td); });
var sd = (qd.length ? qd : rd)[0];
return { chave: sd, rosca: sd.split("x")[1] || "", exata: ld == null };
}
function Ya() { var id = h("HidPecas", "./hidpecas.js"); return id && id.roscaPonto ? id.roscaPonto() : null; }
function Za(id, jd) {
if (!id || !jd) return null;
if (id.familias && id.familias[jd.famId]) return id.familias[jd.famId];
var kd = h("HidFamilias", "./hidfamilias.js"), ld = kd && kd.porId ? kd.porId(jd.famId) : null, md = ld ? f(ld.tipos).filter(function (pd) { return pd.id === jd.tipoId; })[0] : null, nd = md ? e(md.nome) : "";
var od = null; f(id.porNomeDoTipo).forEach(function (pd) { if (!od && new RegExp(pd.re, "i").test(nd)) od = pd.aparelho; });
return od;
}
var _a = { ppr: { reto: "transicao", curva: "joelho90_transicao" }, cpvc: { reto: "transicao", curva: "joelho90_transicao" } };
function $a(id, jd, kd) {
var ld = jd.material; if (ld !== "pvc_soldavel" && ld !== "ppr" && ld !== "cpvc") return null;
var md = f(kd && kd.familias).filter(function (Dd) { return String(Dd.id) === String(id.famInst); })[0];
if (!md || id.origem === "acessorio" || !/^agua_/.test(id.sistema)) return null;
var nd = h("HidFamilias", "./hidfamilias.js"), od = nd && nd.porId ? nd.porId(md.famId) : null;
if (od && od.categoria === "acessorio_tubo") return null;
var pd = Ya(), qd = pd && pd.semPontoDeRosca ? f(pd.semPontoDeRosca.familias) : [];
if (qd.indexOf(md.famId) >= 0) return null;
if (bb.test(md.famId)) return null;
if (id.solda) return id.solda === ld ? null : { semTransicao: true, material: ld, dn: e(Math.round(b(jd.dn, 0))), avisos: [(/misturador/.test(md.famId) ? "o corpo do misturador " : "a ponta de " + ((od && od.nome) || "aparelho") + " ") + md.id + " é de " + ((o[id.solda] || {}).nome || id.solda) + (id.solda === "ppr" ? " (solda por termofusão)" : " (junta soldável)") + " e o tubo que chega é de " + (o[ld] || {}).nome + (/misturador/.test(md.famId) ? ": troque o misturador pelo de rosca ou o material do tubo" : ": use o adaptador entre os dois materiais ou troque o material do tubo")] };
var rd = id.rosca ? e(id.rosca) : null, sd = rd ? "declarada pela família" : "", td = null;
if (!rd) {
td = Za(pd, md);
if (td && pd.aparelhos && pd.aparelhos[td]) { rd = e(pd.aparelhos[td].rosca); sd = "tabela RA (" + pd.aparelhos[td].nome + "), " + e(pd.meta && pd.meta.fonte); }
}
if (!rd) return { semRosca: true, famId: md.famId };
var ud = id.dirTubo ? [id.dirTubo.x, id.dirTubo.y, id.dirTubo.z] : (id.parede ? [id.parede.x, 0, id.parede.z] : [-Math.sin(b(id.rotY, 0)), 0, -Math.cos(b(id.rotY, 0))]);
var vd = Math.abs(ud[0] * jd.dir.x + ud[1] * jd.dir.y + ud[2] * jd.dir.z), wd = vd > Qa;
var xd = [], yd = e(Math.round(b(jd.dn, 0)));
var zd = { material: ld, dn: yd, saida: [-ud[0], -ud[1], -ud[2]], paralelo: wd, avisos: xd, rosca: rd };
if (ld === "pvc_soldavel") {
zd.tipo = wd ? "luva_bucha" : "joelho_bucha";
if (id.roscaFemea) zd.tipo = "adaptador";
var Ad = Xa(ld, zd.tipo, yd, rd);
if (Ad) { zd.chave = Ad.chave; zd.rosca = Ad.rosca; if (!Ad.exata) xd.push("ponto de água: " + Ra[zd.tipo].toLowerCase() + " " + yd + " × " + rd + "\" não existe no catálogo; usada a de mesmo DN mais próxima (" + Ad.chave.replace("x", " × ") + "\") — confira a rosca do metal"); }
else { zd.chave = yd + "x" + rd; zd.semFicha = true; xd.push("ponto de água: " + Ra[zd.tipo].toLowerCase() + " DN " + yd + " não existe no catálogo dos fabricantes — a peça fica na lista sem ficha; confira o diâmetro do tubo"); }
} else {
var Bd = _a[ld][wd || id.roscaFemea ? "reto" : "curva"], Cd = Xa(ld, Bd, yd, rd);
if (!Cd && Bd !== "transicao") { Bd = "transicao"; Cd = Xa(ld, Bd, yd, rd); }
if (!Cd) return { semTransicao: true, material: ld, dn: yd, avisos: ["ponto de água em " + (o[ld] || {}).nome + ": peça de transição sem ficha — conferir"] };
zd.tipo = Bd; zd.chave = Cd.chave; zd.rosca = Cd.rosca;
if (!Cd.exata) xd.push("ponto de água em " + (o[ld] || {}).nome + ": transição " + yd + " × " + rd + "\" não existe no catálogo; usada " + Cd.chave.replace("x", " × ") + "\" — confira a rosca do metal");
}
zd.premissa = "rosca do ponto de água " + (td ? "(" + td.replace(/_/g, " ") + ") " : "") + md.id + " (" + md.famId + "): " + zd.rosca + "\" — " + (sd || "prática RA") + (zd.rosca !== rd ? "; pedida " + rd + "\", usada a do catálogo" : "") + (id.roscaFemea ? "; boca fêmea, peça de rosca macho" : "") + (/conferir/i.test(sd) ? "" : ". Conferir com o metal escolhido");
return zd;
}
function ab(id, jd, kd) {
var ld = { tipo: id, nome: Ra[id] || C(id, jd.material), sistema: jd.sistema, material: jd.material, aplicacao: jd.aplicacao, dn: jd.dn, dn2: jd.dn2 || 0, soQto: true, extra: true };
Object.keys(kd || {}).forEach(function (md) { ld[md] = kd[md]; });
return ld;
}
var bb = /(^|-)(caixa-dagua|cisterna|reservatorio|tanque-ret-agua|tanque-cil-agua)/;
function cb(id, jd, kd, ld) {
if (!{ saida: 1, saida2: 1, extravasor: 1, limpeza: 1 }[kd]) return null;
var md = e(id && id.id);
if (ld[md] == null) ld[md] = f(id && id.servicos).filter(function (pd) { return e(pd.rotulo).indexOf("Barrilete · adaptador com flange DN ") === 0; })
.map(function (pd) { var qd = /flange DN (\d+)/.exec(e(pd.rotulo)); return { s: pd, rest: b(pd.fator, 1), dn: qd ? qd[1] : "" }; });
var nd = ld[md], od = nd.filter(function (pd) { return pd.rest >= 1 - 1e-9 && pd.dn === e(jd); })[0] || nd.filter(function (pd) { return pd.rest >= 1 - 1e-9; })[0];
if (!od) return null;
od.rest--;
return { rotulo: od.s.rotulo, codigo: od.s.codigo, dnServico: od.dn, diverge: od.dn !== e(jd) };
}
function db(id, jd, kd, ld) {
var md = { novos: f(kd).map(function (Jd) { return JSON.parse(JSON.stringify(Jd)); }), extras: [], ajustes: [], avisos: [] };
var nd = (id && id.instalacoes) || {}, od = f(nd.trechos);
for (var pd = 0; pd < 6; pd++) {
var qd = {}, rd = od.map(function (Jd) { return Jd; });
md.extras.forEach(function (Jd) { qd[Jd.id] = Jd; });
rd = rd.map(function (Jd) { return qd[Jd.id] ? T(qd[Jd.id]) || Jd : Jd; });
var sd = md.novos.map(function (Jd) { return T(Jd); }).filter(Boolean);
var td = {}; Object.keys(id || {}).forEach(function (Jd) { td[Jd] = id[Jd]; });
td.instalacoes = {}; Object.keys(nd).forEach(function (Jd) { td.instalacoes[Jd] = nd[Jd]; });
td.instalacoes.trechos = rd.concat(sd);
var ud = ib(td, jd), vd = null;
f(ud.avisos).forEach(function (Jd) {
if (vd || !(Jd.faltaMm > 0)) return;
var Kd = -1; md.novos.forEach(function (Md, Nd) { if (Kd < 0 && J(Md.p1, Jd) <= D + 1e-6) Kd = Nd; });
if (Kd < 0) return;
var Ld = td.instalacoes.trechos.filter(function (Md) { return String(Md.id) === String(Jd.trecho); })[0];
if (Ld && String(Ld.id) !== String(md.novos[Kd].id)) vd = { a: Jd, k: Kd, t: Ld };
});
if (!vd) break;
var wd = vd.t, xd = J(wd.p2, vd.a) <= J(wd.p1, vd.a) ? "p2" : "p1", yd = xd === "p2" ? wd.p1 : wd.p2, zd = J(wd.p1, wd.p2);
if (!(zd > 1e-6) || (ld && vd.k >= 0)) { md.avisos.push(vd.a.texto); break; }
var Ad = vd.a.faltaMm / 1000, Bd = { x: (wd[xd].x - yd.x) / zd * Ad, y: (wd[xd].y - yd.y) / zd * Ad, z: (wd[xd].z - yd.z) / zd * Ad };
function mov(Jd) { return { x: c(Jd.x + Bd.x), y: c(Jd.y + Bd.y), z: c(Jd.z + Bd.z) }; }
var Cd = -1; md.novos.forEach(function (Jd, Kd) { if (String(Jd.id) === String(wd.id)) Cd = Kd; });
if (Cd < 0) {
var Dd = wd[xd], Ed = {}; md.novos.forEach(function (Jd) { Ed[Jd.id] = 1; });
var Fd = td.instalacoes.trechos.some(function (Jd) { return String(Jd.id) !== String(wd.id) && !Ed[Jd.id] && (J(Jd.p1, Dd) <= D || J(Jd.p2, Dd) <= D || J(Jd.p1, Dd) + J(Dd, Jd.p2) - J(Jd.p1, Jd.p2) <= D); });
var Gd = f(ud.ligacoes).some(function (Jd) { return String(Jd.trecho) === String(wd.id) && J(Jd, Dd) <= D + H; });
if (Fd || Gd) { md.avisos.push(vd.a.texto + " (a virada não foi movida: a ponta do trecho " + wd.id + " está ligada a outro elemento)"); break; }
}
if (Cd >= 0) md.novos[Cd][xd] = mov(md.novos[Cd][xd]);
else { var Hd = na(wd); Hd[xd] = mov(wd[xd]); md.extras = md.extras.filter(function (Jd) { return Jd.id !== wd.id; }).concat([Hd]); }
for (var Id = vd.k; Id < md.novos.length; Id++) { md.novos[Id].p1 = mov(md.novos[Id].p1); md.novos[Id].p2 = mov(md.novos[Id].p2); }
md.ajustes.push({ trecho: wd.id, mm: vd.a.faltaMm });
}
return md;
}
var eb = { ligada: true, encolher: 0 };
function fb(id, jd, kd) {
var ld = new Map(), md = [], nd = kd || 2, od = [];
if (!eb.ligada || id.length < 24) return function () { return id; };
id.forEach(function (qd, rd) {
var sd = jd(qd), td = Math.floor(sd[0] / nd), ud = Math.floor(sd[1] / nd), vd = Math.floor(sd[2] / nd), wd = Math.floor(sd[3] / nd);
if (!((ud - td + 1) * (wd - vd + 1) <= 64)) { md.push(rd); return; }
for (var xd = td; xd <= ud; xd++) for (var yd = vd; yd <= wd; yd++) { var zd = xd * 1000003 + yd, Ad = ld.get(zd); if (Ad) Ad.push(rd); else ld.set(zd, [rd]); }
});
var pd = new Map();
return function (qd) {
var rd = Math.floor(qd.x / nd) * 1000003 + Math.floor(qd.z / nd);
if (rd !== rd) return id;
var sd = pd.get(rd); if (sd) return sd;
var td = ld.get(rd) || od, ud = md.length ? td.concat(md).sort(function (vd, wd) { return vd - wd; }) : td;
sd = ud.map(function (vd) { return id[vd]; }); pd.set(rd, sd); return sd;
};
}
function gb(id) { var jd = D * 2 + 1e-6 - (eb.encolher || 0), kd = id.p1, ld = id.p2; return [Math.min(kd.x, ld.x) - jd, Math.max(kd.x, ld.x) + jd, Math.min(kd.z, ld.z) - jd, Math.max(kd.z, ld.z) + jd]; }
function hb(id) { return function (jd) { return [jd.x - id, jd.x + id, jd.z - id, jd.z + id]; }; }
function ib(id, jd) {
var kd = (id && id.instalacoes) || { trechos: [], pecas: [] };
var ld = f(kd.trechos), md = f(kd.pecas), nd = f(kd.acessorios);
nd = nd.map(function (Zd) {
if (!Zd || Zd.acessorio !== "registro_gaveta" || Zd.variante !== "bruto") return Zd;
var _d = null; for (var $d = 0; $d < ld.length; $d++) if (ld[$d] && ld[$d].id === Zd.trecho) { _d = ld[$d]; break; }
if (!_d || !jc(_d)) return Zd;
var ae = {}, be; for (be in Zd) ae[be] = Zd[be]; ae.base = true; return ae;
});
var od = ra(id, jd);
nd.forEach(function (Zd) { Zd.conectores.forEach(function (_d) { od.push(_d); }); });
var pd = [];
f(id && id.familias).forEach(function (Zd) {
if (!Zd || !/quadro/i.test(String(Zd.famId || "")) || typeof jd !== "function") return;
var _d = null; try { _d = jd(Zd.famId, Zd.tipoId, Zd.inst || {}); } catch ($d) { _d = null; }
if (_d && _d.mep && _d.mep.peca === "quadro" && _d.caixa && isFinite(_d.caixa.x0)) pd.push({ id: String(Zd.id), x: +Zd.x || 0, y: +Zd.y || 0, z: +Zd.z || 0, r: +Zd.rotY || 0, c: _d.caixa });
});
function qd(Zd) {
for (var _d = 0; _d < pd.length; _d++) {
var $d = pd[_d], ae = Zd.x - $d.x, be = Zd.z - $d.z, ce = ae * Math.cos($d.r) - be * Math.sin($d.r), de = ae * Math.sin($d.r) + be * Math.cos($d.r), ee = Zd.y - $d.y, fe = 0.02 + 1e-6;
if (ce >= $d.c.x0 - fe && ce <= $d.c.x1 + fe && ee >= $d.c.y0 - fe && ee <= $d.c.y1 + fe && de >= $d.c.z0 - fe && de <= $d.c.z1 + fe) return $d;
}
return null;
}
var rd = [];
ld.forEach(function (Zd) {
rd.push({ t: Zd, lado: 0, p: Zd.p1, dir: sa(Zd.p1, Zd.p2) });
rd.push({ t: Zd, lado: 1, p: Zd.p2, dir: sa(Zd.p2, Zd.p1) });
});
var sd = rd.map(function (Zd, _d) { return _d; }).sort(function (Zd, _d) { return rd[Zd].p.x - rd[_d].p.x; });
var td = new Array(rd.length), ud = [];
sd.forEach(function (Zd, _d) {
if (td[Zd] != null) return;
var $d = ud.length; ud.push({ pontas: [Zd] }); td[Zd] = $d;
for (var ae = _d + 1; ae < sd.length; ae++) {
var be = sd[ae]; if (rd[be].p.x - rd[Zd].p.x > D) break;
if (td[be] == null && J(rd[Zd].p, rd[be].p) <= D) { td[be] = $d; ud[$d].pontas.push(be); }
}
});
var vd = [], wd = [], xd = [], yd = [], zd = [], Ad = {}, Bd = {}, Cd = [], Dd = [], Ed = [], Fd = [], Gd = [], Hd = {};
var Id = {}; ld.forEach(function (Zd) { Id[Zd.id] = Zd; });
function Jd(Zd, _d) {
var $d = J(Zd.p1, _d) <= D ? Zd.p2 : Zd.p1;
function ae(ce) { var de = J(ce, _d); if (de > Rc || J(ce, $d) <= D) return false; if (de <= D) return true; var ee = sa($d, _d), fe = sa(_d, ce); return ee.x * fe.x + ee.y * fe.y + ee.z * fe.z >= Sc; }
var be = ld.some(function (ce) {
if (ce.id === Zd.id) return false;
if (ce.sistema === Zd.sistema) { if (ae(ce.p1) || ae(ce.p2)) return true; var de = ya(_d, ce.p1, ce.p2); return de != null && de <= Rc; }
if (ce.sistema === "esgoto") { if (J(ce.p1, _d) <= D || J(ce.p2, _d) <= D) return true; var ee = ya(_d, ce.p1, ce.p2); return ee != null && ee <= D; }
return false;
});
return be || od.some(function (ce) { return !Ad[ce.id] && ce.sistema === Zd.sistema && ae(ce); });
}
var Kd = fb(ld, gb), Ld = fb(od, hb(H + 1e-6)), Md = fb(od, hb(1)),
Nd = fb(md, function (Zd) { var _d = Zd.hub || {}, $d = _d.r + 1e-6; return [_d.x - $d, _d.x + $d, _d.z - $d, _d.z + $d]; });
ud.forEach(function (Zd, _d) {
var $d = rd[Zd.pontas[0]].p, ae = { x: 0, y: 0, z: 0 };
Zd.pontas.forEach(function (ne) { ae.x += rd[ne].p.x; ae.y += rd[ne].p.y; ae.z += rd[ne].p.z; });
ae.x /= Zd.pontas.length; ae.y /= Zd.pontas.length; ae.z /= Zd.pontas.length;
var be = {};
Zd.pontas.forEach(function (ne) {
var oe = rd[ne], pe = oe.t.sistema;
(be[pe] = be[pe] || []).push({ trecho: oe.t.id, dir: oe.dir, dn: oe.t.dn || 0, material: oe.t.material, aplicacao: oe.t.aplicacao, vertical: oe.t.vertical, comprimento: oe.t.comprimento,
lado: oe.lado, jus: oe.lado === 0, junta: oe.lado === 0 ? oe.t.juntaIni : oe.t.juntaFim, juntaMotivo: oe.t.juntaMotivo,
pecaLinha: oe.lado === 0 ? oe.t.pecaIni : oe.t.pecaFim, transpLado: oe.t.transpLado, partido: oe.lado === 0 ? oe.t.partidoIni === true : oe.t.partidoFim === true });
});
Kd(ae).forEach(function (ne) {
if (!be[ne.sistema]) return;
if (xa.ligada && za(ae, ne.p1, ne.p2)) return;
if (be[ne.sistema].some(function (pe) { return pe.trecho === ne.id; })) return;
if (be[ne.sistema].some(function (pe) { return pe.pecaLinha === "curva_transposicao"; }) && !Ha(be[ne.sistema].filter(function (pe) { return pe.pecaLinha === "curva_transposicao"; }), ne)) return;
var oe = ya(ae, ne.p1, ne.p2);
if (oe != null && oe <= D) {
be[ne.sistema].push({ trecho: ne.id, dir: sa(ne.p1, ne.p2), dn: ne.dn || 0, material: ne.material, aplicacao: ne.aplicacao, vertical: ne.vertical, comprimento: ne.comprimento, passante: true, jus: true });
be[ne.sistema].push({ trecho: ne.id, dir: sa(ne.p2, ne.p1), dn: ne.dn || 0, material: ne.material, aplicacao: ne.aplicacao, vertical: ne.vertical, comprimento: ne.comprimento, passante: true, jus: false });
}
});
if (be.ventilacao && be.ventilacao.length === 1 && Object.keys(be).length === 1) {
var ce = be.ventilacao[0], de = Id[ce.trecho];
var ee = de && (de.continua === "ambos" || de.continua === (ce.lado === 0 ? "p1" : "p2")) ? Kd(ae).filter(function (ne) { if (ne.sistema !== "esgoto") return false; var oe = ya(ae, ne.p1, ne.p2); return oe != null && oe <= D; }) : [];
var fe = de && de.tomada && ce.dir.y > -G ? ee.filter(function (ne) { return String(ne.id) === String(de.tomada); })[0] || null : null;
if (!fe && ce.dir.y > G) fe = ee.filter(function (ne) { var oe = Math.sqrt(Math.pow(ne.p2.x - ne.p1.x, 2) + Math.pow(ne.p2.z - ne.p1.z, 2)); return Math.abs(ne.p2.y - ne.p1.y) >= oe || ce.dir.y >= F; })[0] || null;
if (fe) {
be.esgoto = [{ trecho: fe.id, dir: sa(fe.p1, fe.p2), dn: fe.dn || 0, material: fe.material, aplicacao: fe.aplicacao, vertical: fe.vertical, passante: true, jus: true },
{ trecho: fe.id, dir: sa(fe.p2, fe.p1), dn: fe.dn || 0, material: fe.material, aplicacao: fe.aplicacao, vertical: fe.vertical, passante: true, jus: false }, ce];
delete be.ventilacao;
}
}
if (be.ventilacao && be.esgoto && be.ventilacao.length === 1 && be.esgoto.length === 1 && Object.keys(be).length === 2) {
var ge = be.ventilacao[0], he = be.esgoto[0], ie = Id[ge.trecho];
var je = Id[he.trecho];
var ke = ie && je && !ie.predio && !je.predio && !ge.passante && !he.passante && ie.tomada != null && String(ie.tomada) === String(he.trecho) &&
(ie.continua === "ambos" || ie.continua === (ge.lado === 0 ? "p1" : "p2"));
if (ke && ge.dir.y >= F && he.dir.y <= -F) { be.esgoto = [he, ge]; delete be.ventilacao; }
}
var le = Object.keys(be);
var me = le.length === 2 && be.esgoto && be.ventilacao && be.ventilacao.every(function (ne) { var oe = Id[ne.trecho]; return !ne.passante && oe && (oe.continua === "ambos" || oe.continua === (ne.lado === 0 ? "p1" : "p2")); });
if (le.length > 1 && !me) zd.push({ x: c(ae.x), y: c(ae.y), z: c(ae.z), texto: "sistemas diferentes se tocam no mesmo ponto (" + le.map(function (ne) { return i[ne].nome; }).join(" × ") + "): não se ligam" });
le.forEach(function (ne) {
var oe = be[ne], pe = [];
Cd.push(oe.map(function (Re) { return Re.trecho; }));
var qe = null, re = Nd(ae); re.forEach(function (Re) { if (!qe && Re.sistema === ne && Ba(ae, Re.hub)) qe = Re; });
if (!qe) re.forEach(function (Re) { if (!qe && Ba(ae, Re.hub) && Re.sistema !== ne && !Aa(ae, Re, ne)) pe.push("tubo de " + i[ne].nome.toLowerCase() + " terminando em " + t[Re.peca].nome.toLowerCase() + " de " + i[Re.sistema].nome.toLowerCase()); });
if (qe) {
oe.forEach(function (Re) { wd.push({ trecho: Re.trecho, alvo: qe.id, tipo: "peca", x: c(ae.x), y: c(ae.y), z: c(ae.z) }); });
Bd[qe.id] = (Bd[qe.id] || 0) + oe.length;
if (L(ne) === "eletrica") (qe.hub.r < 0.99 ? Md(qe.hub) : od).forEach(function (Re) { if (!Ad[Re.id] && Re.sistema === ne && Ba(Re, qe.hub)) { Ad[Re.id] = 1; wd.push({ trecho: oe[0].trecho, alvo: Re.id, famInst: Re.famInst, tipo: "aparelho", pelaCaixa: qe.id, x: Re.x, y: Re.y, z: Re.z }); } });
return;
}
var se = null;
if (oe.length === 1) Ld(ae).forEach(function (Re) { if (!se && !Ad[Re.id] && J(Re, ae) <= H) se = Re; });
if (se && se.sistema !== ne) { pe.push("tubo de " + i[ne].nome.toLowerCase() + " no ponto de " + i[se.sistema].nome.toLowerCase() + " do aparelho"); se = null; }
var te = null;
if (se) { Ad[se.id] = 1; te = { trecho: oe[0].trecho, alvo: se.id, famInst: se.famInst, tipo: se.origem === "acessorio" ? "acessorio" : "aparelho", x: se.x, y: se.y, z: se.z }; wd.push(te); }
var ue = Oa(oe, ne, se, pe);
if (se && oe.length === 1 && se.origem !== "acessorio" && /^agua_/.test(ne)) {
var ve = f(id && id.familias).filter(function (Re) { return String(Re.id) === String(se.famInst); })[0], we = ea(se.id);
var xe = { sistema: ne, material: oe[0].material, aplicacao: oe[0].aplicacao, dn: oe[0].dn }, ye = { id: "pa:" + se.id, ramos: [oe[0].trecho], x: c(ae.x), y: c(ae.y), z: c(ae.z) };
if (ve && bb.test(ve.famId)) {
if (oe[0].material === "pvc_soldavel" && !/^(entrada|alimentacao)/.test(we) && se.porta !== "alimentacao") {
var ze = Xa("pvc_soldavel", "adaptador_caixa", e(Math.round(b(oe[0].dn, 0))), null);
if (ze) {
var Ae = cb(ve, e(Math.round(b(oe[0].dn, 0))), we, Hd);
ye.id = "ac:" + se.id; ye.dn2 = ze.rosca;
if (Ae && Ae.diverge) pe.push("o serviço da caixa " + ve.id + " tem o adaptador com flange DN " + Ae.dnServico + " e o tubo desta porta está em DN " + xe.dn + " — refaça o Montar barrilete para o serviço acompanhar o tubo (o orçamento não cobra o adaptador duas vezes)");
Fd.push(ab("adaptador_caixa", Object.assign({}, xe, { aplicacao: "reservacao" }), Object.assign(ye, Ae ? { incluso: "já contado nos serviços da caixa " + ve.id + " (\"" + e(Ae.rotulo) + "\", SINAPI " + e(Ae.codigo) + "): a lista mostra a peça, o orçamento não a soma outra vez", inclusoCodigo: e(Ae.codigo) } : {})));
} else pe.push("adaptador com flange DN " + xe.dn + " (reservatório " + ve.id + ") não existe no catálogo dos fabricantes — confira o diâmetro do tubo");
} else if (oe[0].material === "pvc_soldavel" && (/^(entrada|alimentacao)/.test(we) || se.porta === "alimentacao")) {
var Be = e(Math.round(b(oe[0].dn, 0))), Ce = Xa("pvc_soldavel", "adaptador", Be, nc.pvc_soldavel[Be] || null);
if (Ce) {
ye.id = "ab:" + se.id; ye.dn2 = Ce.rosca; ye.chave = Ce.chave;
ye.premissa = "adaptador soldável curto × rosca da torneira de boia de " + ve.id + ": DN " + Be + " × " + Ce.rosca + "\" — a bitola da boia é a de referência do DN (NBR 5648); conferir com a boia escolhida";
Fd.push(ab("adaptador", Object.assign({}, xe, { aplicacao: "reservacao" }), ye));
} else pe.push("adaptador soldável × rosca da torneira de boia DN " + Be + " (reservatório " + ve.id + ") não existe no catálogo dos fabricantes — confira o diâmetro do tubo");
}
} else {
var De = $a(se, oe[0], id);
if (De && De.semRosca) Gd.push({ famInst: se.famInst, famId: De.famId, conector: se.id, x: c(ae.x), y: c(ae.y), z: c(ae.z) });
else if (De && De.semTransicao) De.avisos.forEach(function (Re) { pe.push(Re); });
else if (De) {
De.avisos.forEach(function (Re) { pe.push(Re); });
ue = ue.filter(function (Re) { return !(Re.tipo === "reducao" && b(se.dn, 0) > 0 && b(se.dn, 0) <= Ua(De.rosca)); });
if (te) te.pontoAgua = { tipo: De.tipo, material: De.material, dn: Number(De.dn), rosca: De.rosca, chave: De.chave, saida: De.saida, paralelo: De.paralelo, semFicha: !!De.semFicha };
ye.dn2 = De.rosca; ye.premissa = De.premissa; ye.chave = De.chave; ye.semFicha = !!De.semFicha;
Fd.push(ab(De.tipo, xe, ye));
}
}
}
if (se && se.origem !== "acessorio" && oe.length === 1 && /^agua_/.test(ne) && oe[0].material === "pvc_soldavel" && !(te && te.pontoAgua)) {
var Ee = Math.round(b(oe[0].dn, 0)), Fe = nc.pvc_soldavel[Ee], Ge = ue.filter(function (Re) { return Re.tipo === "reducao"; })[0];
if (Ge && Fe && Ua(Fe) === Math.round(b(se.dn, 0))) {
var He = Xa("pvc_soldavel", "adaptador", e(Ee), Fe);
if (He && He.chave === e(Ee) + "x" + Fe) {
ue = ue.filter(function (Re) { return Re !== Ge; });
Fd.push(ab("adaptador", { sistema: ne, material: "pvc_soldavel", aplicacao: oe[0].aplicacao, dn: Ee },
{ id: "ar:" + se.id, ramos: [oe[0].trecho], x: c(ae.x), y: c(ae.y), z: c(ae.z), dn2: He.rosca, chave: He.chave,
premissa: "adaptador soldável curto DN " + Ee + " × " + Fe + "\" no ponto de rosca " + se.id + " (DN " + Math.round(b(se.dn, 0)) + " = " + Fe + "\", a mesma bitola do tubo — NBR 5648)" }));
} else pe.push("sem adaptador na base: o ponto de rosca " + se.id + " (DN " + Math.round(b(se.dn, 0)) + " = " + Fe + "\") no tubo soldável DE " + Ee + " (a mesma bitola) pede o adaptador soldável curto " + Ee + " × " + Fe + "\", que o catálogo não tem — ficou a redução " + Ge.dn + " × " + Ge.dn2 + "; troque o tubo ou orce o adaptador à parte");
}
}
var Ie = null;
if (n()) sb(ue, oe, ne, pe).forEach(function (Re) { Dd.push(Re); });
else { var Je = ue.slice(); sb(Je, oe, ne, []); Ie = Je.slice(ue.length); }
var Ke = oe.length === 1 && !se && L(ne) === "eletrica" ? qd(ae) : null;
if (Ke) wd.push({ trecho: oe[0].trecho, alvo: Ke.id + ":quadro", famInst: Ke.id, tipo: "aparelho", x: c(ae.x), y: c(ae.y), z: c(ae.z) });
else if (oe.length === 1 && !se) {
var Le = Id[oe[0].trecho], Me = Le && Le.continua ? (J(Le.p1, ae) <= D ? "p1" : (J(Le.p2, ae) <= D ? "p2" : "")) : "";
if (Me && (Le.continua === "ambos" || Le.continua === Me)) yd.push({ trecho: oe[0].trecho, ponta: Me, x: c(ae.x), y: c(ae.y), z: c(ae.z) });
else {
var Ne = md.some(function (Re) { return Re && Re.peca === "terminal_ventilacao" && isFinite(+Re.x) && Math.hypot(+Re.x - ae.x, (+Re.y || 0) - ae.y, +Re.z - ae.z) <= Rc; });
var Oe = ne === "ventilacao" && oe[0].vertical && oe[0].dir.y < -0.5 && !Jd(Le, ae) && !Ne, Pe = Ne;
if (Oe) {
var Qe = e(Math.round(b(oe[0].dn, 0))), He = Xa(oe[0].material, "terminal_ventilacao", Qe, null);
if (He) {
Pe = true;
Fd.push(ab("terminal_ventilacao", { sistema: ne, material: oe[0].material, aplicacao: "ventilacao", dn: Number(Qe) }, { id: "tv:" + oe[0].trecho + ":" + (J(Le.p1, ae) <= D ? "p1" : "p2"), ramos: [oe[0].trecho], x: c(ae.x), y: c(ae.y), z: c(ae.z) }));
} else pe.push("ponta de ventilação sem terminal: o terminal de ventilação DN " + Qe + " de " + ((o[oe[0].material] || {}).nome || oe[0].material) + " não existe no catálogo — escolha outro DN/material ou orce à parte");
}
if (!Pe) xd.push({ trecho: oe[0].trecho, x: c(ae.x), y: c(ae.y), z: c(ae.z) });
}
}
ue.forEach(function (Re, Se) {
Re.id = "cx" + _d + (le.length > 1 ? ne.slice(0, 2) : "") + (ue.length > 1 ? "-" + Se : "");
Re.x = c(ae.x); Re.y = c(ae.y); Re.z = c(ae.z);
Re.ramos = oe.map(function (Te) { return Te.trecho; }).filter(function (Te, Ue, Ve) { return Ve.indexOf(Te) === Ue; });
Re.nome = C(Re.tipo, Re.material);
vd.push(Re);
});
(Ie || []).forEach(function (Re, Se) {
Re.id = "cx" + _d + (le.length > 1 ? ne.slice(0, 2) : "") + "-lq" + Se; Re.soQto = true;
Re.x = c(ae.x); Re.y = c(ae.y); Re.z = c(ae.z); Re.ramos = [Re.juntaDe]; Re.nome = C(Re.tipo, Re.material);
Ed.push(Re);
});
pe.forEach(function (Re) { zd.push({ x: c(ae.x), y: c(ae.y), z: c(ae.z), texto: Re }); });
});
});
var Od = {}; ld.forEach(function (Zd) { Od[Zd.id] = Zd; });
nd.forEach(function (Zd) {
var _d = ic[Zd.acessorio], $d = _d && _d.variantes[Zd.variante];
if (!$d || !$d.rosca || Zd.material !== "pvc_soldavel") return;
var ae = [["ad1", Zd.a, Zd.id + ":e"], ["ad2", Zd.b, Zd.id + ":s"]].filter(function (he) { return Ad[he[2]]; });
if (Zd.variante === "pe_crivo") ae = ae.slice(0, 1);
if (!ae.length) return;
var be = e(Math.round(b(Zd.dn, 0))), ce = Xa("pvc_soldavel", "adaptador", be, nc.pvc_soldavel[be] || null), de = null;
if (!ce) {
var ee = Wa("pvc_soldavel", "adaptador").map(function (he) { return he.split("x")[0]; }).filter(function (he, ie, je) { return je.indexOf(he) === ie; })
.sort(function (he, ie) { return Math.abs(Number(he) - b(Zd.dn, 0)) - Math.abs(Number(ie) - b(Zd.dn, 0)); });
if (ee.length) { ce = Xa("pvc_soldavel", "adaptador", ee[0], null); de = "o adaptador soldável × rosca DN " + be + " não existe no catálogo; usado o de DN " + ee[0] + " (mais próximo) — confira"; }
}
if (!ce) { zd.push({ x: Zd.centro.x, y: Zd.centro.y, z: Zd.centro.z, texto: _d.nome.toLowerCase() + " " + Zd.id + ": adaptadores soldável × rosca DN " + be + " sem peça no catálogo — orce à parte" }); return; }
if (de) zd.push({ x: Zd.centro.x, y: Zd.centro.y, z: Zd.centro.z, texto: _d.nome.toLowerCase() + " " + Zd.id + ": " + de });
var fe = Zd.trecho != null ? Od[Zd.trecho] : null, ge = { sistema: Zd.sistema, material: "pvc_soldavel", aplicacao: (fe && fe.aplicacao) || M(Zd.sistema, !!Zd.vertical), dn: b(Zd.dn, 0) };
ae.forEach(function (he) {
Fd.push(ab("adaptador", ge, { id: Zd.id + ":" + he[0], ramos: [], x: he[1].x, y: he[1].y, z: he[1].z, dn2: ce.rosca, chave: ce.chave,
premissa: "adaptadores do " + _d.nome.toLowerCase() + " " + Zd.id + " (" + $d.rot + "): DN " + be + " × " + ce.rosca + "\" — a rosca do catálogo para o DN do tubo; conferir com o registro escolhido" }));
});
});
var Pd = od.filter(function (Zd) { return !Ad[Zd.id] && !Zd.opcional; });
var Qd = {}; ld.forEach(function (Zd) { Qd[Zd.sistema] = 1; });
var Rd = Pd.filter(function (Zd) { return Qd[Zd.sistema]; });
var Sd = h("HidGeo", "./biminstgeo.js"), Td = 0.002;
if (Sd && Sd.no && Sd.cotasConexao) {
var Ud = {}; ld.forEach(function (Zd) { Ud[Zd.id] = Zd; });
var Vd = Sd.medirNo || Sd.no;
Dd.forEach(function (Zd) {
if (Zd.junta !== "luva" || !Zd.auto) return;
var _d = Ud[Zd.trecho]; if (!_d) return;
var $d = Zd.lado === 0 ? _d.p2 : _d.p1, ae = Zd.lado === 0 ? _d.p1 : _d.p2, be = J(_d.p1, _d.p2);
var ce = vd.filter(function (ve) { return ve.juntaDe == null && ve.tipo !== "reducao" && f(ve.ramos).indexOf(_d.id) >= 0 && J(ve, $d) <= D; })[0]; if (!ce) return;
var de = vd.filter(function (ve) { return ve.sistema === _d.sistema && J(ve, ae) <= D; }), ee = vd.filter(function (ve) { return ve.sistema === _d.sistema && J(ve, $d) <= D; });
var fe = null, ge = null; try { fe = Vd(de, Ud, { tol: D }); ge = Vd(ee, Ud, { tol: D }); } catch (ve) { fe = ge = null; }
var he = fe && fe.recuos ? fe.recuos[_d.id + ":" + Zd.lado] : null, ie = ge && ge.recuos ? ge.recuos[_d.id + ":" + (Zd.lado ? 0 : 1)] : null;
var je = null; try { je = Sd.cotasConexao(_d.material, "luva", _d.dn); } catch (ve) { je = null; }
var ke = je ? b(je.pb2 || je.pb, 0) / 1000 : 0;
if (!(he > 0) || !(ie > 0) || !(ke > 0) || be - he - ie >= 2 * ke - Td) return;
var le = null; try { le = Sd.perfilProduto ? Sd.perfilProduto(Zd.material, Zd.principal, Zd.dnPrincipal || Zd.dn) : null; } catch (ve) { le = null; }
var me = !!(le && f(le.pernas).some(function (ve) { return ve.luva; }));
var ne = null; try { ne = Vd(de.filter(function (ve) { return !(ve.tipo === "luva" && String(ve.juntaDe) === String(_d.id)); }), Ud, { tol: D }); } catch (ve) { ne = null; }
var oe = _d.id + ":" + Zd.lado, pe = ne && ne.recuos ? ((ne.recuos[oe] || 0) + ((ne.faces || {})[oe] || ne.recuos[oe] || 0)) / 2 : null;
var qe = me && pe > 0 ? pe + ie - Td : he + ie;
var re = he, se = ie;
Zd.junta = "direta"; Zd.motivo = "trecho de " + Math.round(be * 1000) + " mm: entre a luva (fundo a " + Math.round(re * 1000) + " mm) e a peça seguinte (fundo a " + Math.round(se * 1000) + " mm) não cabem as duas bolsas" + (me ? "" : " — o tubo entra direto nas duas bolsas");
if (be < qe - 1e-4) {
var te = Math.ceil((qe - be) * 1000);
zd.push({ x: c($d.x), y: c($d.y), z: c($d.z), trecho: _d.id, faltaMm: te, texto: "trecho " + _d.id + " de " + Math.round(be * 1000) + " mm entre duas conexões: nem " + (me ? "a ponta direto na bolsa" : "o tubo entre as duas bolsas") + " cabe (mínimo " + Math.round(qe * 1000) + " mm) — afaste a virada " + te + " mm" });
}
function ue(ve) { return ve.tipo === "luva" && String(ve.juntaDe) === String(_d.id) && J(ve, ae) <= D; }
vd = vd.filter(function (ve) { return !ue(ve); }); Ed = Ed.filter(function (ve) { return !ue(ve); });
});
}
var Wd = h("HidGeo", "./biminstgeo.js");
if (Wd && Wd.corpoPeca) {
var Xd = {}; ld.forEach(function (Zd) { Xd[Zd.id] = Zd; });
md.forEach(function (Zd) {
if (!/^(ralo_|caixa_sifonada)/.test(Zd.peca)) return;
var _d = wd.filter(function (ae) { return ae.tipo === "peca" && ae.alvo === Zd.id; }).map(function (ae) {
var be = Xd[ae.trecho]; if (!be) return null;
var ce = J(be.p1, ae) <= J(be.p2, ae) ? be.p1 : be.p2, de = ce === be.p1 ? be.p2 : be.p1;
return { trecho: be.id, dn: be.dn, ponto: ce, dir: [de.x - ce.x, de.y - ce.y, de.z - ce.z] };
}).filter(Boolean);
try { var $d = Wd.corpoPeca(Zd, _d); if ($d) Zd.corpo = { base: c($d.base), baseCatalogo: c($d.baseCatalogo), prolongador: c($d.prolongador), diam: $d.diam, porTrecho: $d.porTrecho }; } catch (ae) {}
});
}
function Yd(Zd) { var _d = o[Zd]; return /^(cobre_frigorigeno|elet_corrugado|elet_corrugado_ref|duto_flex|pead|pex)$/.test(String(Zd || "")) || !!(_d && /(rolo|flex[ií]vel)/i.test(String(_d.nome || ""))); }
(function () {
var Zd = h("HidGeo", "./biminstgeo.js");
ld.forEach(function (_d) {
var $d = null; try { var ae = Zd && Zd.cotasTubo ? Zd.cotasTubo(_d.material, _d.dn) : null; $d = ae ? b(ae.barra, 0) : 0; } catch (fe) { $d = 0; }
if (Yd(_d.material)) return;
if (_d.emenda !== "luva") return;
if (!($d > 0) || !(b(_d.comprimento, 0) > $d + 1e-6)) return;
var be = Math.ceil(b(_d.comprimento, 0) / $d - 1e-6) - 1;
for (var ce = 1; ce <= be; ce++) {
var de = ce * $d / b(_d.comprimento, 1), ee = { x: c(_d.p1.x + (_d.p2.x - _d.p1.x) * de), y: c(_d.p1.y + (_d.p2.y - _d.p1.y) * de), z: c(_d.p1.z + (_d.p2.z - _d.p1.z) * de) };
Ed.push({ id: "lb:" + _d.id + ":" + ce, tipo: "luva", sistema: _d.sistema, material: _d.material, aplicacao: _d.aplicacao, dn: _d.dn, x: ee.x, y: ee.y, z: ee.z, ramos: [_d.id], juntaDe: _d.id, soQto: true, barra: true, nome: C("luva", _d.material), premissa: "luva de emenda da barra de " + $d + " m (tubo de " + c(_d.comprimento) + " m)" });
}
});
})();
ld.forEach(function (Zd) {
var _d = (o[Zd.material] || {}).luvaBarraM, $d = b(Zd.comprimento, 0), ae, be; if (!_d) return;
be = Math.ceil($d / _d - 1e-6) - 1;
for (ae = 1; ae <= be; ae++) { var ce = ae * _d / $d; Ed.push({ id: "lb:" + Zd.id + ":" + ae, tipo: "luva", sistema: Zd.sistema, material: Zd.material, aplicacao: Zd.aplicacao, dn: Zd.dn, x: c(Zd.p1.x + (Zd.p2.x - Zd.p1.x) * ce), y: c(Zd.p1.y + (Zd.p2.y - Zd.p1.y) * ce), z: c(Zd.p1.z + (Zd.p2.z - Zd.p1.z) * ce), ramos: [Zd.id], juntaDe: Zd.id, soQto: true, barra: true, nome: C("luva", Zd.material), premissa: "luva de emenda da barra de " + _d + " m" }); }
});
vd.forEach(function (Zd) {
var _d = o[Zd.material] || {}; if (!_d.luvaBarraM || _d.semRosca || !/^joelho/.test(Zd.tipo)) return;
[0, 1].forEach(function ($d) { Ed.push({ id: "lc:" + Zd.id + ":" + $d, tipo: "luva", sistema: Zd.sistema, material: Zd.material, aplicacao: Zd.aplicacao, dn: Zd.dn, x: Zd.x, y: Zd.y, z: Zd.z, ramos: Zd.ramos || [], soQto: true, barra: true, nome: C("luva", Zd.material), premissa: "luva na ponta da curva (as duas são macho)" }); });
});
return { trechos: ld, pecas: md, conectores: od, conexoes: vd, ligacoes: wd, pontasLivres: xd, continuacoes: yd,
conectoresLivres: Pd, conectoresMarcar: Rd, ligacoesPeca: Bd, avisos: zd, acessorios: nd, nosRamos: Cd, juntas: Dd, luvasQto: Ed, extrasQto: Fd, pontosSemRosca: Gd };
}
var jb = { chave: null, R: null, acertos: 0, faltas: 0, desligado: false };
function kb(id) { return String(id == null ? "" : id).length + 1; }
function lb(id, jd) {
var kd = (id && id.familias) || null; if (!Array.isArray(kd) || typeof jd !== "function") return kd;
return kd.filter(function (ld) {
if (!ld || /quadro|^ele-|^hid-|reserv|caixa/i.test(String(ld.famId || ""))) return true;
var md = null; try { md = ha(jd, ld); } catch (nd) { md = null; }
return !md || !!md.mep || f(md.conectores).length > 0;
});
}
function mb(id, jd, kd) {
var ld = (id && id.instalacoes) || {};
return String(jd == null ? "" : jd) + "" + JSON.stringify([ld.trechos || null, ld.pecas || null, ld.acessorios || null, kd || null]);
}
function nb(id, jd, kd, ld) {
var md, nd, od, pd = JSON.parse(id.slice(kb(kd))), qd = jd.instalacoes || {}, rd = [qd.trechos || [], qd.pecas || [], qd.acessorios || [], ld || []], sd = [];
for (od = 0; od < 4; od++) {
var td = pd[od] || [], ud = rd[od]; if (td.length !== ud.length) return null;
for (md = 0; md < ud.length; md++) {
for (nd in td[md]) if (!(nd in ud[md])) return null;
for (nd in ud[md]) { var vd = JSON.stringify(ud[md][nd]); if (vd !== undefined && vd !== JSON.stringify(td[md][nd])) sd.push([od, md, nd, vd]); }
}
}
return sd;
}
function ob(id, jd, kd) {
if (!jd.length) return;
var ld = id.instalacoes || {}, md = [ld.trechos, ld.pecas, ld.acessorios, kd];
jd.forEach(function (nd) { md[nd[0]][nd[1]][nd[2]] = JSON.parse(nd[3]); });
}
function pb(id, jd, kd) {
var ld = (typeof hd !== "undefined" && hd && typeof hd.rede === "function") ? hd.rede : ib;
if (jb.desligado || kd == null) return ld(id, jd);
var md = null, nd = lb(id, jd); try { md = mb(id, kd, nd); } catch (pd) { md = null; }
if (md != null && jb.R && jb.chave === md) { jb.acertos++; return jb.R; }
if (md != null && jb.R && jb.antes === md && jb.marcas) { jb.acertos++; ob(id, jb.marcas, nd); return jb.R; }
jb.faltas++;
var od = ld(id, jd);
try { jb.chave = mb(id, kd, nd); jb.R = od; jb.antes = md; jb.marcas = md == null ? null : md === jb.chave ? [] : nb(md, id, kd, nd); } catch (pd) { jb.chave = null; jb.R = null; jb.antes = null; jb.marcas = null; }
return od;
}
function qb(id, jd) {
var kd = a.BIM, ld = null; try { ld = kd && kd.familiaVersao ? kd.familiaVersao() : null; } catch (md) { ld = null; }
return pb(id, jd, ld);
}
var rb = { luva: "Luva (padrão)", bolsa: "Bolsa do próprio tubo", invertida: "Luva invertida (contra o fluxo)", direta: "Ponta direto na bolsa da próxima peça (trecho curto)" };
function sb(id, jd, kd, ld) {
var md = h("HidGeo", "./biminstgeo.js"), nd = [];
if (!md || !md.temPonta || !i[kd] || !i[kd].gravidade && kd !== "ventilacao") return nd;
var od = id.filter(function (ud) { return ud.tipo !== "reducao" && ud.tipo !== "luva"; })[0];
var pd = !od && id.length === 1 && id[0].tipo === "reducao" ? id[0] : null;
if (pd) od = pd;
if (!od || !md.temPonta(od.material, od.tipo, od.dn)) return nd;
var qd = jd.filter(function (ud) { return !ud.passante && ud.lado === 0; }), rd = jd.filter(function (ud) { return !ud.passante && ud.lado === 1; });
if (qd.length !== 1 || !rd.length) return nd;
if (pd && Math.abs((+qd[0].dn || 0) - (+pd.dn || 0)) > 0.5) return nd;
var sd = qd[0], td = rb[sd.junta] ? sd.junta : "luva";
nd.push({ trecho: sd.trecho, lado: 0, junta: td, dn: sd.dn, material: sd.material, principal: od.tipo, dnPrincipal: od.dn, auto: !rb[sd.junta] });
if (td === "bolsa" || td === "direta") return nd;
id.push({ tipo: "luva", sistema: kd, material: sd.material, aplicacao: sd.aplicacao || od.aplicacao, dn: sd.dn, dn2: 0,
juntaDe: sd.trecho, juntaLado: 0, invertida: td === "invertida" });
if (td === "invertida") ld.push("luva INVERTIDA (contra o fluxo) entre a ponta da conexão (" + C(od.tipo, od.material).toLowerCase() + ") e o trecho " + sd.trecho +
(sd.juntaMotivo ? " — motivo registrado: " + sd.juntaMotivo : ": confirme o motivo (Propriedades da junta)"));
return nd;
}
var tb = { "": 0, luva: 1, curta: 2, longa: 3, passante: 4, curva: 1, cotovelo: 2 };
function ub() { return h("BimInstSinapi", "./biminstsinapi.js"); }
var vb = { agua: "agua", esgoto: "esgoto", ventilacao: "esgoto", pluvial: "pluvial", eletrica: "eletrica" };
var wb = { frigorigeno: 1, dreno: 1 };
var xb = { juncao_reducao: "juncao", bucha: "reducao", bucha_longa: "reducao", luva_reducao: "reducao" };
function yb(id) {
var jd = id.dn2 ? e(id.dn2).replace(/\./g, " ").replace(/\s+/g, " ").trim() : "";
var kd = id.peca === "tubo" && id.material === "duto_chapa" ? "-" : e(id.dn) + (jd ? "x" + jd : "");
var ld = id.peca === "adaptador_caixa" ? "reservacao" : id.aplicacao, md = vb[L(id.sistema)];
if (!t[id.peca] && !ic[id.peca] && !oc[id.peca] && md) ld = md + ":" + ld;
if (!t[id.peca] && !ic[id.peca] && !oc[id.peca] && wb[L(id.sistema)]) ld = L(id.sistema);
return [xb[id.peca] || id.peca, id.material, ld, kd].join("|");
}
function zb(id) {
if ((ic[id.peca] || oc[id.peca]) && !t[id.peca]) return Oc(id);
if (id.peca === "cabo") return "Cabo de cobre flexível isolado " + String(id.dn).replace(".", ",") + " mm² " + (id.material === "cobre_450_750" ? "450/750 V" : id.material) + ", circuitos terminais";
var jd = o[id.material], kd = t[id.peca];
if (kd && id.nome) return id.nome + (i[id.sistema] ? " — " + i[id.sistema].nome.toLowerCase() : "");
if (id.peca === "tubo") return (jd ?(jd.secao === "retangular" ? jd.nome + " " + Math.round(id.larg * 100) + "×" + Math.round(id.alt * 100) + " cm" : jd.nome + " DN " + id.dn) : id.material) + Ab(id);
if (kd && id.peca === "caixa_octogonal") return kd.nome.replace(" (laje)", "").replace("4×4", id.dn === "3x3" ? "3×3" : "4×4") + (id.material === "metalica" ? " metálica" : "") + " (" + (id.aplicacao === "forro" ? "sobre o forro" : "na laje") + ")";
if (kd) return kd.nome + (id.dn && id.dn !== "-" ? " " + id.dn : "") + (id.material === "metalica" ? " metálica" : "") + (id.aplicacao && kd.sistemas[0] === "eletrica" ? " (" + ({ media: "média" }[id.aplicacao] || id.aplicacao) + ")" : "") + (kd.sistemas[0] !== "eletrica" ? " — " + i[id.sistema].nome.toLowerCase() : "");
return C(id.peca, id.material) + " " + (jd ? jd.nome : id.material) + " DN " + id.dn + (id.dn2 ? " × " + id.dn2 : "") + Ab(id);
}
function Ab(id) {
var jd = L(id.sistema), kd = (p[jd] || {})[id.aplicacao];
return kd ? " — " + kd.toLowerCase() + " (" + (i[id.sistema] ? i[id.sistema].nome.toLowerCase() : "") + ")" : "";
}
var Bb = { curva90: "joelho90", curva45: "joelho45" };
var Cb = { pvc_esgoto: 1, pvc_serie_r: 1, pvc_esgoto_enterrado: 1 };
function Db(id) { var jd = id.dn2 ? e(id.dn2).replace(/\./g, " ").replace(/\s+/g, " ").trim() : ""; return e(id.dn) + (jd ? "x" + jd : ""); }
function Eb(id) { return [id.peca === "reducao" && id.material === "ppr" ? "bucha" : id.peca, id.material, Db(id)].join("|"); }
function Fb(id) {
if (id.material && !Cb[id.material]) return Eb(id);
return id.peca + "_" + (id.sistema === "pluvial" ? "pluvial" : "esgoto") + "|" + e(id.dn);
}
function Gb(id) {
if (id && id.mercadoDireto && /^abc/.test(e(id.chaveExtra))) return { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar (suporte e fixação na parede)", insumos: ["4350"], texto: "mão de obra da composição 101908 (montagem do extintor)" };
var jd = ub(); if (!jd || !jd.insumos || !id || !id.peca || !id.material) return null;
var kd = jd.insumos[Eb(id)]; if (!kd) return null;
var ld = vb[L(id.sistema)], md = kd.mo ? kd.mo[ld + ":" + id.aplicacao] : null;
if (!md) return { falta: true, texto: "instalação sem composição análoga (a SINAPI não tem peça análoga de DN igual ou acima em " + ld + ":" + id.aplicacao + ")" };
return { codigo: md[0], descricao: md[1], observacao: md[2], texto: "mão de obra da composição " + md[0] + " (" + md[2] + ")" };
}
function Hb(id, jd, kd, ld) {
var md = jd.insumos ? jd.insumos[Eb(id)] : null; if (!md || !md.i) return null;
var nd = Gb(id), od = { status: "ok", chave: ld, rotulo: kd, codigo: md.i[0], unidade: md.i[1], descricao: md.i[2], alternativas: 0, insumo: true }, pd = "material: insumo SINAPI " + md.i[0];
if (nd && !nd.falta) { od.moDe = { codigo: nd.codigo, descricao: nd.descricao, observacao: nd.observacao }; od.observacao = pd + "; instalação: " + nd.texto; }
else { od.moFalta = true; od.observacao = pd + "; PENDÊNCIA: " + (nd ? nd.texto : "instalação sem composição análoga") + " — só o material entra no orçamento"; }
return od;
}
function Ib(id) { var jd = o[id] || {}; return !!(jd.flexivel || jd.semSinapi || jd.secao || /^duto_/.test(id)); }
function Jb(id) {
var jd = ub(), kd = yb(id), ld = zb(id);
if (!jd || !jd.chaves) return { status: "pendente", chave: kd, rotulo: ld, motivo: "a tabela SINAPI das instalações (js/biminstsinapi.js) não carregou" };
var md = f(jd.chaves[kd]).slice(), nd = null;
if (id.semTabela) return { status: "pendente", chave: kd, rotulo: ld, motivo: id.semTabela };
var od = Bb[id.peca] ? $b({ mercado: Fb(id) }) : null;
if (!md.length && Bb[id.peca] && !od) {
var pd = {}; Object.keys(id).forEach(function (zd) { pd[zd] = id[zd]; }); pd.peca = Bb[id.peca];
var qd = yb(pd), rd = f(jd.chaves[qd]).slice();
if (rd.length) { md = rd; nd = Bb[id.peca]; }
}
var sd = id.peca === "tubo" ? ["pn", "classe", "iso", "bitola"] : (pc[id.peca] || []);
sd.forEach(function (zd) { if (id[zd] != null && id[zd] !== "") md = md.filter(function (Ad) { return !Ad[3] || Ad[3][zd] == null || Ad[3][zd] === e(id[zd]); }); });
if (!md.length && !f(jd.chaves[kd]).length) { var td = Hb(id, jd, ld, kd); if (td) return td; }
if (!md.length) {
var ud = f(jd.chaves[kd]).length ? " com " + sd.filter(function (zd) { return id[zd]; }).map(function (zd) { return zd.toUpperCase() + " " + id[zd]; }).join(", ") : "";
return { status: "pendente", chave: kd, rotulo: ld, motivo: "sem composição SINAPI (" + (jd.fonte ? jd.fonte.mes : "") + ") para " + ld + ud + " — pendente (nunca a parecida)" };
}
md.sort(function (zd, Ad) { var Bd = tb[(zd[3] && zd[3]["var"]) || ""], Cd = tb[(Ad[3] && Ad[3]["var"]) || ""]; return (Bd - Cd) || (Number(zd[0]) - Number(Ad[0])); });
var vd = h("SinapiMapa", "./sinapimapa.js"), wd = md[0][0];
if (vd && vd.classeDe) {
var xd = vd.classeDe(wd);
if (xd !== "instalacao_trecho" && xd !== "instalacao_peca") return { status: "pendente", chave: kd, rotulo: ld, motivo: "o código " + wd + " não está no mapa de instalações — pendente" };
}
var yd = { status: "ok", chave: kd, rotulo: ld, codigo: wd, unidade: md[0][1], descricao: md[0][2], alternativas: md.length - 1 };
if (md[0][3] && md[0][3].obs) yd.observacao = md[0][3].obs;
if (nd) { yd.substituto = nd; yd.observacao = (yd.observacao ? yd.observacao + " · " : "") + "a SINAPI não tem a " + C(id.peca, id.material).toLowerCase() + ": vale a composição do " + C(nd, id.material).toLowerCase() + " (peça equivalente de mesmo ângulo) — confira o preço do fabricante"; }
return yd;
}
function Kb(id) {
var jd = o[id.material] || {};
if (jd.unidadeQto === "m") return { unidade: "m", quantidade: c(id.comprimento) };
if (jd.secao === "retangular") return { unidade: "m2", quantidade: c(2 * (id.larg + id.alt) * id.comprimento) };
return { unidade: "m", quantidade: c(R(id)) };
}
function Lb(id) { return !!id && id.material === "pvc_descarga" && !!$b({ mercado: "joelho90|pvc_descarga|" + e(id.dn) }); }
function Mb(id) { return { status: "ok", chave: yb(id), rotulo: zb(id), codigo: "", unidade: "M", descricao: "incluso no kit do tubo de descida com joelho azul (orçado na linha do joelho azul)", alternativas: 0, incluso: true, observacao: "incluso no kit do tubo de descida (tubo + joelho azul + anéis)" }; }
function Nb(id) {
var jd = { peca: "tubo", sistema: id.sistema, material: id.material, aplicacao: id.aplicacao, dn: id.material === "duto_chapa" ? "-" : id.dn, pn: id.pn, classe: id.classe, iso: id.iso, bitola: id.bitola, larg: id.larg, alt: id.alt };
var kd = o[id.material] || {};
if (id.sistema === "incendio" || id.sistema === "industrial") jd.semTabela = "a SINAPI 06/2026 não tem composição mapeada para tubulação de " + (id.sistema === "industrial" ? "fluido industrial" : "incêndio") + " — pendente (nunca a parecida: a de água é outro produto)";
if (kd.semSinapi) jd.semTabela = "a SINAPI 06/2026 não tem composição de " + kd.nome.toLowerCase() + " — pendente (nunca a parecida: outro material, outro produto)";
if (kd.alturas && kd.alturas.indexOf(Math.round(id.alt * 1000)) < 0) jd.semTabela = "a SINAPI 06/2026 só tem eletrocalha de altura " + kd.alturas.join(", ") + " mm (esta tem " + Math.round(id.alt * 1000) + " mm) — pendente (nunca a parecida)";
return jd;
}
function Ob(id) {
if (id && id.tipo === "te_reducao" && id.dn2 && (id.sistema === "esgoto" || id.sistema === "pluvial" || id.sistema === "ventilacao") && !Ea(id.material) && Da(id.material, "juncao_reducao", e(id.dn) + "x" + e(id.dn2))) {
var jd = {}; Object.keys(id).forEach(function (nd) { jd[nd] = id[nd]; }); jd.tipo = "juncao_reducao"; jd.nome = C("juncao_reducao", id.material);
return [jd];
}
if (id && id.tipo === "juncao" && id.material === "pvc_esgoto" && Number(id.dn2) === 40 && (Number(id.dn) === 75 || Number(id.dn) === 100)) {
var kd = {}, ld = {}; Object.keys(id).forEach(function (nd) { kd[nd] = id[nd]; ld[nd] = id[nd]; });
kd.dn2 = "50"; kd.partede = id.dn + "x40";
ld.tipo = "reducao"; ld.dn = "50"; ld.dn2 = "40"; ld.id = id.id + ":bucha"; ld.partede = id.dn + "x40"; ld.nome = "Bucha de redução longa 50 × 40 (derivação da junção " + id.dn + " × 40)";
return [kd, ld];
}
if (id && id.tipo === "joelho90_visita" && id.dn2) {
var md = {}; Object.keys(id).forEach(function (nd) { md[nd] = id[nd]; });
md.tipo = "plug"; md.dn = Number(id.dn2); md.dn2 = 0; md.id = id.id + ":plug"; md.partede = id.dn + "x" + id.dn2; md.nome = C("plug", id.material);
return [id, md];
}
return Qb(id) || [id];
}
function Pb(id) { var jd = Sb(id); return !jd.semTabela && (Jb(jd).status === "ok" || !!$b(jd)); }
function Qb(id) {
if (!id || id.tipo !== "te_reducao" || !id.dn2 || id.incluso || L(id.sistema) !== "agua" || Ib(id.material) || Pb(id)) return null;
var jd = Math.round(b(id.dn, 0)), kd = Math.round(b(id.dn2, 0)), ld = jd + "x" + kd, md, nd, od;
if (!(jd > kd && kd > 0)) return null;
function pd(rd, sd, td, ud) {
var vd = {}; Object.keys(id).forEach(function (wd) { vd[wd] = id[wd]; });
vd.tipo = rd; vd.dn = sd; vd.dn2 = td || 0; vd.partede = ld; if (ud) vd.id = id.id + ":bucha" + (ud > 1 ? ud : "");
vd.nome = C(rd, id.material);
return vd;
}
function qd(rd) { return rd.every(Pb) ? rd : null; }
md = f((o[id.material] || {}).dns).map(Number).filter(function (rd) { return rd > kd && rd < jd; }).sort(function (rd, sd) { return rd - sd; });
for (od = 0; od < md.length; od++) { nd = qd([pd("te_reducao", jd, md[od]), pd("reducao", md[od], kd, 1)]); if (nd) return nd; }
nd = qd([pd("te", jd), pd("reducao", jd, kd, 1)]); if (nd) return nd;
for (od = 0; od < md.length; od++) { nd = qd([pd("te", jd), pd("reducao", jd, md[od], 1), pd("reducao", md[od], kd, 2)]); if (nd) return nd; }
return null;
}
function Rb(id) {
var jd = Ob(id), kd = jd.map(function (nd) { var od = Sb(nd), pd = od.semTabela ? { status: "pendente", rotulo: zb(od), motivo: od.semTabela } : Jb(od), qd = pd.status === "ok" ? null : $b(od);
return { p: nd, s: pd, m: qd, tx: nd.nome + " " + nd.dn + (nd.dn2 ? " × " + nd.dn2 : "") }; });
if (kd.length === 1) {
if (!kd[0].m) return kd[0].s;
var ld = {}; Object.keys(kd[0].s).forEach(function (nd) { ld[nd] = kd[0].s[nd]; }); ld.motivo = (ld.motivo ? ld.motivo + " — " : "") + kd[0].m.texto + ": R$ " + kd[0].m.valor.toFixed(2).replace(".", ","); return ld;
}
var md = { status: kd.every(function (nd) { return nd.s.status === "ok"; }) ? "ok" : "pendente", unidade: "UN", alternativas: 0, rotulo: id.nome + " DN " + id.dn + (id.dn2 ? " × " + id.dn2 : ""),
codigo: kd.map(function (nd) { return nd.s.codigo || (nd.m ? "ref. de mercado" : "pendente"); }).join(" + "), descricao: kd.map(function (nd) { return nd.s.descricao || nd.tx; }).join(" + "),
observacao: "montagem com " + kd.map(function (nd) { return nd.tx.toLowerCase(); }).join(" + ") + (id.tipo === "joelho90_visita" ? " (o plug fecha a boca de visita)" : " (a SINAPI não tem a peça " + id.dn + " × " + id.dn2 + ")") };
if (md.status !== "ok") md.motivo = md.observacao + ": " + kd.filter(function (nd) { return nd.s.status !== "ok"; }).map(function (nd) { return nd.m ? nd.m.texto : nd.s.motivo; }).join("; ");
return md;
}
function Sb(id) {
var jd = o[id.material] || {};
if (jd.semSinapi) return { peca: id.tipo, sistema: id.sistema, material: id.material, aplicacao: id.aplicacao, dn: id.dn, dn2: id.dn2, mercado: Eb({ peca: id.tipo, material: id.material, dn: id.dn, dn2: id.dn2 }), semTabela: "a SINAPI 06/2026 não tem composição de conexão de " + jd.nome.toLowerCase() + " — pendente" };
if (/^duto_/.test(id.material)) return { peca: id.tipo, sistema: id.sistema, material: id.material, aplicacao: id.aplicacao, dn: id.dn, dn2: id.dn2, semTabela: "conexão de duto é orçada em m² de chapa (SINAPI \"curva, redução ou tê\"): a área depende do raio e do comprimento da peça — informe no orçamento" };
var kd = { peca: id.tipo, sistema: id.sistema, material: id.material, aplicacao: id.aplicacao, dn: id.dn, dn2: id.dn2, nomeMat: jd.nome };
if (jd.larguras && id.aplicacao === "vertical") kd.semTabela = "curva/tê VERTICAL de eletrocalha: a SINAPI 06/2026 só tem as peças horizontais — pendente (orce à parte)";
if (id.tipo === "te_inspecao" && id.material === "pvc_esgoto") kd.mercado = "te_inspecao_esgoto|" + id.dn;
if (Bb[id.tipo]) kd.mercado = Fb(kd);
else if (!kd.mercado) kd.mercado = Eb(kd);
return kd;
}
var Tb = { insumos: { "1/2": "39712", "3/4": "39715", "1": "39714", "1 1/4": "39708", "1 1/2": "39707" }, coeficiente: 1.022727, coefFonte: "SINAPI 97329 (insumo de isolamento por metro de tubo)",
descricao: "Tubo de espuma de polietileno expandido flexível para isolamento térmico de água quente, E = 10 mm" };
var Ub = [[32, "90453", 40], [40, "104783", 50], [50, "90454", 75], [75, "90455", 100], [100, "104784", 150]];
function Vb(id) {
var jd = Ub.filter(function (ld) { return id <= ld[0] + 1e-6; })[0];
if (!jd) return { status: "pendente", chave: "passante|" + id, rotulo: "Passante na laje para tubo DN " + id, motivo: "passante na laje para tubo DN " + id + ": a SINAPI 06/2026 só tem passante tipo tubo até tubulação de 100 mm — pendente (nunca a parecida)" };
var kd = "PASSANTE TIPO TUBO COM DIÂMETRO DE " + jd[2] + " MM, FIXADO EM LAJE, PARA PASSAGEM DE TUBULAÇÕES COM NO MÁXIMO " + jd[0] + " MM DE DIÂMETRO. AF_09/2023";
return { status: "ok", chave: "passante|" + jd[0], rotulo: "Passante na laje Ø " + jd[2] + " mm (tubo até " + jd[0] + " mm)", codigo: jd[1], unidade: "UN", descricao: kd, alternativas: 0 };
}
function Wb(id) { return b(id.dn, 0); }
var Xb = { classes: [100, 150, 250], insumos: { "100": [[0.2, "11735", "100 MM X 200 MM"]], "150": [[0.15, "11737", "150 MM X 150 MM"], [0.2, "11738", "150 MM X 200 MM"]] }, comercial: 0.2,
descricao: "Prolongamento / prolongador para caixa sifonada, PVC (NBR 5688), cortado na medida" };
function Yb(id) {
if (!id || !/^(caixa_sifonada|ralo_)/.test(e(id.peca))) return 0;
var jd = h("HidGeo", "./biminstgeo.js"), kd = null; try { kd = jd && jd.cotasPeca ? jd.cotasPeca(id) : null; } catch (od) { kd = null; }
var ld = kd ? b(kd.diam, 0) : b(e(id.dn).split("x")[0], 0); if (!(ld > 0)) return 0;
var md = Xb.classes.slice().sort(function (od, pd) { return Math.abs(od - ld) - Math.abs(pd - ld); })[0], nd = Xb.insumos[String(md)];
return nd ? Xb.comercial : 0;
}
function Zb(id) {
var jd = id && id.corpo, kd = jd ? b(jd.prolongador, 0) : 0; if (!(kd > 0)) return null;
var ld = Xb.classes.slice().sort(function (qd, rd) { return Math.abs(qd - b(jd.diam, 0)) - Math.abs(rd - b(jd.diam, 0)); })[0], md = Xb.insumos[String(ld)];
var nd = Math.ceil(kd / Xb.comercial - 1e-6), od = { peca: "prolongador_cs", sistema: id.sistema, material: "pvc_esgoto", aplicacao: id.sistema, dn: String(ld) };
if (!md) return { item: od, n: nd, comprimento: kd, sinapi: { status: "pendente", chave: "prolongador|" + ld, rotulo: "Prolongador Ø " + ld, motivo: "prolongador da caixa Ø " + ld + ": sem insumo SINAPI 06/2026 (só Ø 100 e Ø 150) — pendente" } };
var pd = nd === 1 ? (md.filter(function (qd) { return kd <= qd[0] + 1e-6; })[0] || md[md.length - 1]) : md[md.length - 1];
return { item: od, n: nd, comprimento: kd, emenda: nd > 1, sinapi: { status: "ok", chave: "prolongador|" + ld + "|" + pd[1], rotulo: "Prolongador para caixa sifonada Ø " + ld + " (" + pd[2] + ")", codigo: pd[1], unidade: "UN", descricao: "PROLONGAMENTO / PROLONGADOR PARA CAIXA SIFONADA, PVC, " + pd[2] + " (NBR 5688)", insumo: true, alternativas: 0,
observacao: (nd > 1 ? nd + " peças emendadas" : "1 peça") + " para " + Math.round(kd * 1000) + " mm (corpo na cota da tubulação; " + Xb.descricao + ")" } };
}
function _b(id) {
var jd = (nc[id.material] || {})[id.dn], kd = jd ? Tb.insumos[jd] : null;
if (!kd) return { status: "pendente", chave: "isolamento|" + id.material + "|" + id.dn, rotulo: "Isolamento térmico DN " + id.dn, motivo: "isolamento térmico do tubo " + id.material + " DN " + id.dn + ": sem a bitola do insumo SINAPI — pendente" };
return { status: "ok", chave: "isolamento|" + jd, rotulo: Tb.descricao + ", DN " + jd + "\"", codigo: kd, unidade: "M", descricao: Tb.descricao + ", DN " + jd + "\"", insumo: true, alternativas: 0,
observacao: "metro de isolamento = metro de tubo × " + Tb.coeficiente + " (" + Tb.coefFonte + ")" };
}
function $b(id) {
var jd = a.HidPrecoMercado || null;
if (id && id.mercadoDireto) return id.mercadoDireto;
if (!jd || !id) return null;
if (id.mercadoSoma) return jd.soma(id.mercadoSoma, id.mercadoRotulo);
return id.mercado && jd.ref ? jd.ref(id.mercado) : null;
}
function ac(id) {
var jd = /(\d+)\s*-\s*A/i.exec(e(id)), kd = /(\d+)\s*-\s*B/i.exec(e(id)), ld = jd ? Number(jd[1]) : 2, md = kd ? Number(kd[1]) : 20;
return md >= 40 ? "abc-40b" : (ld >= 3 ? "abc6-3a" : "abc4");
}
function bc(id, jd, kd) {
var ld = ac(id.capacidade), md = null;
try { md = typeof jd === "function" ? jd("inc-extintor", ld, {}) : null; } catch (qd) { md = null; }
var nd = md && md.valores ? md.valores : null, od = nd ? b(nd.Preco_unitario, 0) : 0;
if (!nd || !(od > 0)) return;
kd.nome = "Extintor portátil de pó ABC (Hidro) — " + ld + " " + (e(nd.Capacidade_extintora) || "");
kd.chaveExtra = ld;
var pd = e(nd.Fonte_preco) + (e(nd.Data_preco) ? " (" + e(nd.Data_preco) + ")" : "");
kd.mercadoDireto = { id: e(nd.Peca_catalogo) || ("INC-EXT-" + ld), valor: od, unidade: "un", texto: pd, data: e(nd.Data_preco), url: "", provisorio: nd.Preco_provisorio === true,
motivo: e(nd.Motivo_preco), criterio: "mesmo preço da família inc-extintor (" + ld + "): maior preço público lido, fornecimento sem montagem" + (id.capacidade ? "" : "; peça sem capacidade gravada (projeto antigo): 2-A:20-B:C") };
}
function cc(id, jd) {
return f(jd && jd.familias).some(function (kd) {
return kd && /inc-extintor(?!-apoio|-esp)/.test(e(kd.famId)) && Math.abs(b(kd.x, 0) - id.x) <= 0.5 && Math.abs(b(kd.z, 0) - id.z) <= 0.5 && Math.abs(b(kd.y, 0) - id.y) <= 2.5;
});
}
function dc(id, jd) {
var kd = { peca: id.peca, sistema: id.sistema, material: id.material, aplicacao: id.aplicacao, dn: id.dn };
if (id.peca === "caixa_inspecao") {
var ld = h("HidCI", "./hidcigeo.js"), md = ld && ld.orcamento ? ld.orcamento(id) : null;
if (!md) { kd.semTabela = "caixa de inspeção: o motor da caixa (js/hidcigeo.js) não carregou — pendente"; return kd; }
kd.nome = md.nome; kd.chaveExtra = md.chaveExtra;
if (md.composicoes) kd.composicoes = md.composicoes;
if (md.semTabela) kd.semTabela = md.semTabela;
if (md.mercadoSoma) { kd.mercadoSoma = md.mercadoSoma; kd.mercadoRotulo = md.mercadoRotulo; }
return kd;
}
if (id.peca === "espera_maquina") { kd.peca = "joelho90"; kd.material = "pvc_esgoto"; kd.aplicacao = "ramal"; kd.dn = "50"; kd.nome = "Joelho 90° PVC esgoto DN 50 (pé da espera da máquina de lavar roupa)"; return kd; }
if ((t[id.peca] || {}).semSinapi) kd.semTabela = "a SINAPI 06/2026 não tem composição mapeada para " + t[id.peca].nome.toLowerCase() + " — pendente (nunca a parecida)";
if (id.peca === "extintor") bc(id, jd, kd);
return kd;
}
function ec(id) { var jd = {}; f(id && id.juntas).forEach(function (kd) { if (kd && kd.junta === "direta") jd[String(kd.trecho)] = 1; }); return jd; }
function fc(id, jd) {
var kd = ib(id, jd);
var ld = {}, md = [], nd = {}, od = [], pd = {}, qd = [], rd = {}, sd = {}, td = [];
function ud(Nd) { return rd[Nd] || (rd[Nd] = { sistema: Nd, nome: i[Nd].nome, cor: i[Nd].cor, metros: 0, conexoes: 0, pecas: 0 }); }
var vd = ec(kd), wd = [];
kd.trechos.forEach(function (Nd) {
if (vd[String(Nd.id)]) { wd.push({ trecho: Nd.id, sistema: Nd.sistema, dn: Nd.dn, comprimento: c(Nd.comprimento), motivo: "junta direta: a ponta da conexão entra na bolsa da peça seguinte, sem tubo" }); return; }
var Od = Nb(Nd), Pd = Kb(Nd);
var Qd = [Nd.sistema, Nd.material, Nd.material === "duto_chapa" ? d(Nd.larg) + "x" + d(Nd.alt) : Nd.dn, Nd.aplicacao, Nd.pn || "", Nd.classe || "", Nd.iso || "", Nd.bitola || ""].join("|");
var Rd = ld[Qd];
if (!Rd) { Rd = ld[Qd] = { sistema: Nd.sistema, material: Nd.material, dn: Nd.dn, larg: Nd.larg, alt: Nd.alt, aplicacao: Nd.aplicacao, pn: Nd.pn, classe: Nd.classe, iso: Nd.iso, bitola: Nd.bitola, n: 0, metros: 0, quantidade: 0, unidade: Pd.unidade, trechos: [], sinapi: Lb(Nd) ? Mb(Od) : Jb(Od) }; md.push(Qd); }
Rd.n++; Rd.metros = c(Rd.metros + R(Nd)); Rd.quantidade = c(Rd.quantidade + Pd.quantidade); Rd.trechos.push(Nd.id);
ud(Nd.sistema).metros = c(ud(Nd.sistema).metros + R(Nd));
});
var xd = []; kd.conexoes.concat(f(kd.luvasQto), f(kd.extrasQto)).forEach(function (Nd) { Ob(Nd).forEach(function (Od) { xd.push(Od); }); });
xd.forEach(function (Nd) {
var Od = [Nd.sistema, Nd.material, Nd.tipo, Nd.dn, Nd.dn2 || "", Nd.aplicacao, Nd.incluso ? "incl" : ""].join("|");
var Pd = nd[Od];
if (!Pd) {
var Qd = Sb(Nd);
Pd = nd[Od] = { tipo: Nd.tipo, nome: Nd.nome, sistema: Nd.sistema, material: Nd.material, dn: Nd.dn, dn2: Nd.dn2, aplicacao: Nd.aplicacao, n: 0, ids: [],
sinapi: Nd.incluso ? { status: "ok", chave: yb(Qd), rotulo: zb(Qd), codigo: Nd.inclusoCodigo, unidade: "UN", descricao: "orçado nos serviços da caixa d'água (Barrilete)", alternativas: 0, incluso: true, observacao: Nd.incluso } : (Qd.semTabela ? { status: "pendente", chave: yb(Qd), rotulo: zb(Qd), motivo: Qd.semTabela } : Jb(Qd)) };
if (Nd.premissa) Pd.premissa = Nd.premissa;
if (Nd.incluso) Pd.incluso = Nd.incluso;
if (Nd.chave) Pd.chave = Nd.chave;
if (Pd.sinapi.status !== "ok") { var Rd = $b(Qd); if (Rd) { Pd.mercado = Rd; var Sd = Gb(Qd); if (Sd) { if (Sd.falta) Pd.moFalta = Sd.texto; else Pd.moDe = Sd; } } }
if (Pd.sinapi.status === "ok" && Pd.sinapi.moDe) Pd.moDe = Pd.sinapi.moDe;
if (Pd.sinapi.status === "ok" && Pd.sinapi.moFalta) Pd.moFalta = Pd.sinapi.observacao;
od.push(Od);
}
Pd.n++; Pd.ids.push(Nd.id); ud(Nd.sistema).conexoes++;
});
kd.pecas.forEach(function (Nd) {
if (Nd.peca === "extintor" && cc(Nd, id)) return;
var Od = dc(Nd, jd), Pd = [Nd.peca, Nd.sistema, Nd.material, Nd.dn, Nd.aplicacao, Od.chaveExtra || ""].join("|");
var Qd = pd[Pd];
if (!Qd) {
Qd = pd[Pd] = { peca: Nd.peca, nome: Od.nome || t[Nd.peca].nome, sistema: Nd.sistema, material: Nd.material, dn: Nd.dn, aplicacao: Nd.aplicacao, n: 0, ids: [], sinapi: Od.composicoes ? Od.composicoes[0] : Jb(Od) };
if (Od.composicoes) Qd.composicoes = Od.composicoes;
if (Qd.sinapi.status !== "ok") { var Rd = $b(Od); if (Rd) Qd.mercado = Rd; }
qd.push(Pd);
}
Qd.n++; Qd.ids.push(Nd.id); ud(Nd.sistema).pecas++;
var Sd = Zb(Nd);
if (Sd) { var Td = Sd.sinapi.chave, Ud = sd[Td]; if (!Ud) { Ud = sd[Td] = { peca: "prolongador_cs", nome: Sd.sinapi.rotulo, sistema: Nd.sistema, dn: Sd.item.dn, n: 0, quantidade: 0, unidade: "UN", ids: [], comprimentos: [], emendas: 0, sinapi: Sd.sinapi }; td.push(Td); }
Ud.n++; Ud.quantidade += Sd.n; Ud.ids.push(Nd.id); Ud.comprimentos.push(c(Sd.comprimento)); if (Sd.emenda) Ud.emendas++; }
});
var yd = {}, zd = [];
kd.trechos.forEach(function (Nd) {
if (!Nd.isolamento || vd[String(Nd.id)]) return;
var Od = _b(Nd), Pd = Od.chave, Qd = yd[Pd];
if (!Qd) { Qd = yd[Pd] = { sistema: Nd.sistema, material: Nd.material, dn: Nd.dn, n: 0, metros: 0, quantidade: 0, unidade: "m", coeficiente: Tb.coeficiente, trechos: [], sinapi: Od }; zd.push(Pd); }
Qd.n++; Qd.metros = c(Qd.metros + Nd.comprimento); Qd.quantidade = c(Qd.metros * Tb.coeficiente); Qd.trechos.push(Nd.id);
});
var Ad = {}, Bd = [];
kd.trechos.forEach(function (Nd) {
f(Nd.passantes).forEach(function (Od) {
var Pd = Vb(Wb(Nd)), Qd = Pd.chave, Rd = Ad[Qd];
if (!Rd) { Rd = Ad[Qd] = { peca: "passante_laje", nome: Pd.rotulo, sistema: Nd.sistema, dn: Nd.dn, n: 0, quantidade: 0, unidade: "UN", ids: [], lajes: [], sinapi: Pd }; Bd.push(Qd); }
Rd.n++; Rd.quantidade++; Rd.ids.push(Nd.id); if (Rd.lajes.indexOf(Od.laje) < 0) Rd.lajes.push(Od.laje);
});
});
var Cd = {}, Dd = [], Ed = h("HidEmbutido", "./biminstembutido.js");
if (Ed && Ed.rasgos) { try { Ed.rasgos(id, jd).forEach(function (Nd) { Nd.linhas.forEach(function (Od) {
var Pd = Od.chave + "|" + Nd.dn, Qd = Cd[Pd];
if (!Qd) { Qd = Cd[Pd] = { peca: "rasgo_alvenaria", nome: Od.rotulo || Od.chave, sistema: Nd.sistema, dn: Nd.dn, n: 0, metros: 0, quantidade: 0, unidade: "m", ids: [], sinapi: Od }; Dd.push(Pd); }
Qd.n++; Qd.metros = c(Qd.metros + Nd.metros); Qd.quantidade = Qd.metros; Qd.ids.push(Nd.id);
}); }); } catch (Nd) {} }
var Fd = {}, Gd = [], Hd = {}, Id = [];
f(kd.acessorios).forEach(function (Nd) {
var Od = Ac(Nd), Pd = [Nd.acessorio, Nd.sistema, Od.material, Od.aplicacao, Od.dn].join("|");
var Qd = Fd[Pd];
if (!Qd) { Qd = Fd[Pd] = { acessorio: Nd.acessorio, nome: ic[Nd.acessorio].nome, variante: Nd.variante, sistema: Nd.sistema, dn: Nd.dn, material: Od.material, aplicacao: Od.aplicacao, dnSinapi: Od.dn, n: 0, ids: [], sinapi: Jb(Od) }; if (Qd.sinapi.status !== "ok") { var Rd = $b(Od); if (Rd) Qd.mercado = Rd; } Gd.push(Pd); }
Qd.n++; Qd.ids.push(Nd.id); ud(Nd.sistema).pecas++;
});
Gc(id, jd).forEach(function (Nd) {
if (Nd.item.material === "fita_led" && Nd.item.composicoes) {
Nd.item.composicoes.forEach(function (Rd) {
var Sd = ["fita", Rd.codigo || "", Rd.status, Rd.rotulo, Rd.unidadeQto].join("|"), Td = Hd[Sd];
if (!Td) { Td = Hd[Sd] = { peca: Nd.item.peca, nome: oc[Nd.item.peca].nome, material: Nd.item.material, aplicacao: Nd.item.aplicacao, dn: Nd.item.dn, n: 0, ids: [], quantidade: 0, unidade: Rd.unidadeQto || "un", aDefinir: !!Rd.aDefinir, sinapi: Rd, rotulo: Rd.rotulo }; Id.push(Sd); }
Td.n++; Td.ids.push(Nd.id); if (Rd.aDefinir || Td.quantidade === null) Td.quantidade = null; else Td.quantidade += Rd.qtd != null ? Rd.qtd : 1;
});
return;
}
var Od = Nd.item, Pd = [Od.peca, Od.material, Od.aplicacao, Od.dn, Od.placa || "", Od.corrente || "", Od.composicoes ? Od.composicoes.map(function (Rd) { return Rd.codigo; }).join("+") : ""].join("|");
var Qd = Hd[Pd];
if (!Qd) { Qd = Hd[Pd] = { peca: Od.peca, nome: oc[Od.peca].nome, material: Od.material, aplicacao: Od.aplicacao, dn: Od.dn, placa: Od.placa, corrente: Od.corrente, n: 0, ids: [], sinapi: Od.composicoes ? Od.composicoes[0] : Jb(Od), rotulo: Oc(Od) }; if (Od.composicoes) Qd.composicoes = Od.composicoes; Id.push(Pd); }
Qd.n++; Qd.ids.push(Nd.id);
if (Od.peca === "tomada" && Od.altura != null) { Qd.altMin = Qd.altMin == null ? Od.altura : Math.min(Qd.altMin, Od.altura); Qd.altMax = Qd.altMax == null ? Od.altura : Math.max(Qd.altMax, Od.altura); }
});
Id.forEach(function (Nd) { var Od = Hd[Nd]; if (Od.peca === "tomada" && Od.altMin != null) { Od.rotulo = Oc(Od); if (Od.sinapi && Od.sinapi.rotulo) { var Pd = {}; Object.keys(Od.sinapi).forEach(function (Qd) { Pd[Qd] = Od.sinapi[Qd]; }); Pd.rotulo = Od.rotulo; Od.sinapi = Pd; } } });
var Jd = h("EleCircuitos", "./elecircuitos.js"), Kd = !!(Jd && Jd.cuidaDoCabo && Jd.cuidaDoCabo(id, jd));
var Ld = h("EletIlum", "./eletilum.js"), Md = !Kd && Ld && Ld.cabos ? Ld.cabos(id).map(function (Nd) {
var Od = { peca: "cabo", sistema: "", material: Nd.material, aplicacao: "terminal", dn: String(Nd.secao) };
Nd.sinapi = Jb(Od); Nd.rotulo = zb(Od); Nd.unidade = "m"; Nd.quantidade = Nd.metros; return Nd;
}) : [];
return {
cabos: Md, caboDoProjeto: Kd,
acessorios: Gd.map(function (Nd) { return Fd[Nd]; }),
dispositivos: Id.map(function (Nd) { return Hd[Nd]; }),
isolamentos: zd.map(function (Nd) { return yd[Nd]; }),
passantes: Bd.map(function (Nd) { return Ad[Nd]; }),
rasgos: Dd.map(function (Nd) { return Cd[Nd]; }),
prolongadores: td.map(function (Nd) { return sd[Nd]; }),
tubos: md.map(function (Nd) { return ld[Nd]; }), semTubo: wd,
conexoes: od.map(function (Nd) { return nd[Nd]; }),
premissas: od.map(function (Nd) { return nd[Nd]; }).filter(function (Nd) { return Nd.premissa; }).map(function (Nd) { return { item: Nd.nome + " " + Nd.dn + (Nd.dn2 ? " × " + Nd.dn2 + "\"" : ""), valor: Nd.premissa, n: Nd.n }; }),
pontosSemRosca: f(kd.pontosSemRosca).map(function (Nd) { var Od = {}; Object.keys(Nd).forEach(function (Pd) { Od[Pd] = Nd[Pd]; }); Od.texto = Va(Nd); return Od; }),
pecas: qd.map(function (Nd) { return pd[Nd]; }),
porSistema: Object.keys(rd).map(function (Nd) { return rd[Nd]; }),
ligacoes: kd.ligacoes.length, pontasLivres: kd.pontasLivres.length, conectoresLivres: kd.conectoresLivres.length,
avisos: kd.avisos.map(function (Nd) { return Nd.texto; }).concat(kd.trechos.reduce(function (Nd, Od) { return Nd.concat(Od.avisos.map(function (Pd) { return "trecho " + Od.id + ": " + Pd; })); }, []))
.concat(f(kd.acessorios).reduce(function (Nd, Od) { return Nd.concat(Od.avisos.map(function (Pd) { return ic[Od.acessorio].nome.toLowerCase() + " " + Od.id + ": " + Pd; })); }, [])),
rede: kd
};
}
function gc(id, jd, kd) {
var ld = kd || ib(id, jd), md = [];
function nd(td, ud, vd, wd, xd) {
var yd = { id: td, rotulo: xd.rotulo || zb(ud), unidade: wd, quantidade: vd, sistema: ud.sistema || "", pecaOrc: ud.peca || "" };
if (xd.status === "ok") { yd.codigo = xd.codigo; yd.descricao = xd.descricao; yd.alternativas = xd.alternativas; if (xd.observacao) yd.observacao = xd.observacao;
if (xd.moDe) yd.moDe = xd.moDe; if (xd.moFalta) yd.moFalta = xd.observacao;
if (xd.mercadoSemPreco) { yd.mercadoSemPrecoId = xd.mercadoSemPreco; var zd = a.HidPrecoMercado || null, Ad = zd && zd.ref ? zd.ref(xd.mercadoSemPreco) : null; if (Ad) yd.mercadoSemPreco = Ad; } }
else {
yd.codigo = ""; yd.motivo = xd.motivo;
var Bd = $b(ud); if (Bd) { yd.referenciaMercado = Bd; var Cd = Gb(ud); if (Cd) { if (Cd.falta) yd.moFalta = Cd.texto; else yd.moDe = Cd; } }
else if (ud.peca === "cruzeta" || ud.peca === "juncao_dupla") yd.semPrecoBase = true;
}
md.push(yd);
}
var od = ec(ld);
ld.trechos.forEach(function (td) { var ud = Nb(td), vd = Kb(td);
if (Lb(td)) return;
if (!od[String(td.id)]) nd(td.id, ud, vd.quantidade, vd.unidade, Jb(ud));
if (td.isolamento && !od[String(td.id)]) nd(td.id, ud, c(td.comprimento * Tb.coeficiente), "m", _b(td));
f(td.passantes).forEach(function () { nd(td.id, { peca: "passante_laje", sistema: td.sistema, material: td.material, dn: td.dn }, 1, "un", Vb(Wb(td))); });
});
var pd = h("HidEmbutido", "./biminstembutido.js");
if (pd && pd.rasgos) { try { pd.rasgos(id, jd).forEach(function (td) { td.linhas.forEach(function (ud) { nd(td.id, { peca: "rasgo_alvenaria", sistema: td.sistema, material: td.material, dn: td.dn }, td.metros, "m", ud); }); }); } catch (td) {} }
var qd = []; ld.conexoes.concat(f(ld.luvasQto), f(ld.extrasQto)).forEach(function (td) { Ob(td).forEach(function (ud) { qd.push(ud); }); });
qd.forEach(function (td) {
if (td.incluso) return;
var ud = Sb(td);
nd(td.id, ud, 1, "un", ud.semTabela ? { status: "pendente", rotulo: zb(ud), motivo: ud.semTabela } : Jb(ud));
});
f(ld.pontosSemRosca).forEach(function (td) { md.push({ id: e(td.famInst) + ":" + e(td.conector), rotulo: "Peça de ligação do ponto de água (" + e(td.famId) + ")", unidade: "un", quantidade: 1, codigo: "", motivo: Va(td) }); });
ld.pecas.forEach(function (td) {
if (td.peca === "extintor" && cc(td, id)) return;
var ud = dc(td, jd);
if (ud.composicoes) { ud.composicoes.forEach(function (wd) { nd(td.id, ud, wd.qtd != null ? wd.qtd : 1, wd.unidadeQto || "un", wd); }); return; }
nd(td.id, ud, 1, "un", Jb(ud));
var vd = Zb(td); if (vd) nd(td.id, vd.item, vd.n, "un", vd.sinapi);
});
f(ld.acessorios).forEach(function (td) { var ud = Ac(td); nd(td.id, ud, 1, "un", Jb(ud)); });
Gc(id, jd).forEach(function (td) {
if (td.item.composicoes) { td.item.composicoes.forEach(function (ud) { nd(td.id, td.item, ud.qtd != null ? ud.qtd : 1, ud.unidadeQto || "un", ud); }); return; }
nd(td.id, td.item, 1, "un", Jb(td.item));
});
var rd = {}; ld.trechos.forEach(function (td) { rd[td.id] = td; });
var sd = h("EleCircuitos", "./elecircuitos.js");
if (!(sd && sd.cuidaDoCabo && sd.cuidaDoCabo(id, jd))) f(id && id.instalacoes && id.instalacoes.ligacoes).forEach(function (td) {
Object.keys(td.fiacao || {}).forEach(function (ud) {
var vd = rd[ud], wd = td.fiacao[ud]; if (!vd || !wd || !(b(wd.n, 0) > 0)) return;
var xd = { peca: "cabo", sistema: "", material: "cobre_450_750", aplicacao: "terminal", dn: String(b(td.secao, 1.5)) };
nd(ud, xd, c(R(vd) * b(wd.n, 0)), "m", Jb(xd));
});
});
return md;
}
function hc(id, jd) {
jd = jd || {};
var kd = (id && id.instalacoes) || { trechos: [], pecas: [] };
var ld = b(jd.yFundo, -Infinity), md = b(jd.yCorte, Infinity), nd = b(jd.yTopo, md + 3);
var od = { linhas: [], simbolos: [], textos: [] };
var pd = {}, qd = f(kd.ligacoes);
qd.forEach(function (yd) { Object.keys(yd.fiacao || {}).forEach(function (zd) { pd[zd] = yd.fiacao[zd].n + "#" + String(b(yd.secao, 1.5)).replace(".", ","); }); });
var rd = null; try { var sd = h("HidCores", "./bimcoreshid.js"); if (sd && jd.rede) rd = sd.mapa(jd.rede, id); } catch (yd) { rd = null; }
f(kd.trechos).forEach(function (yd) {
var zd = Math.min(yd.p1.y, yd.p2.y), Ad = Math.max(yd.p1.y, yd.p2.y);
if (Ad < ld - 1e-6 || zd > nd + 1e-6) return;
var Bd = i[yd.sistema], Cd = zd > md + 1e-6;
if (rd && rd[yd.id]) Bd = { cor: rd[yd.id], abrev: Bd.abrev, gravidade: Bd.gravidade, linha: Bd.linha, nome: Bd.nome, grupo: Bd.grupo };
var Dd = o[yd.material] || {};
var Ed = Dd.secao === "retangular" ? yd.larg : yd.diametro;
if (yd.vertical) { od.simbolos.push({ tipo: "prumada", x: c(yd.p1.x), y: c(yd.p1.z), r: c(Math.max(Ed, 0.05) / 2 + 0.02), cor: Bd.cor, id: yd.id, sistema: yd.sistema }); }
else od.linhas.push({ seg: [c(yd.p1.x), c(yd.p1.z), c(yd.p2.x), c(yd.p2.z)], cor: Bd.cor, tracejado: Cd, largura: c(Ed), sistema: yd.sistema, id: yd.id });
if (!yd.vertical && yd.comprimentoH >= 0.6) {
var Fd = Dd.secao === "retangular" ? Math.round(yd.larg * 100) + "×" + Math.round(yd.alt * 100) : (Bd.abrev + " Ø" + yd.dn);
if (Bd.gravidade && yd.inclinacao != null) Fd += " i=" + U(yd.inclinacao);
var Gd = h("BimInstPadrao", "./biminstpadrao.js");
if (Gd && Gd.pronto && Gd.pronto() && Dd.secao !== "retangular" && n()) { var Hd = Gd.rotuloTrecho({ sistema: yd.sistema, dn: yd.dn, inclinacao: Bd.gravidade ? yd.inclinacao : null }); if (Hd) Fd = Hd; }
if (pd[yd.id]) Fd += " · " + pd[yd.id];
var Id = Math.atan2(yd.p2.z - yd.p1.z, yd.p2.x - yd.p1.x) * 180 / Math.PI;
if (Id > 90) Id -= 180; if (Id < -90) Id += 180;
if (!(jd.semRotulo && jd.semRotulo[yd.id])) od.textos.push({ x: c((yd.p1.x + yd.p2.x) / 2), y: c((yd.p1.z + yd.p2.z) / 2), t: Fd, cor: Bd.cor, rot: d(Id), sistema: yd.sistema });
}
});
var td = jd.rede || jd.prumadas ? h("HidPrumadas", "./hidprumadas.js") : null;
if (td) {
td.nomear(id, null, {}).lista.forEach(function (yd) {
if (yd.ymax < ld - 1e-6 || yd.ymin > nd + 1e-6 || (jd.semRotulo && jd.semRotulo[yd.chave])) return;
var zd = i[yd.sistema]; if (!zd) return;
od.textos.push({ x: c(yd.x + 0.15), y: c(yd.z - 0.12), t: yd.nome, cor: zd.cor, rot: 0, id: yd.chave, livre: true, prumada: true, sistema: yd.sistema });
});
}
if (jd.setas) {
var ud = h("HidEtiquetas", "./hidetiquetas.js");
if (ud) od.setas = ud.setasEscoamento(id, { yFundo: ld, yCorte: md, yTopo: nd, k: jd.setas.k }, {}).map(function (yd) { return { pts: yd.pts, x: yd.x, y: yd.y, id: yd.id, sistema: yd.sistema, cor: i[yd.sistema].cor }; });
}
if (jd.cotaFundo) {
var vd = h("HidEtiquetas", "./hidetiquetas.js");
if (vd) vd.cotasFundo(id, { yFundo: ld, yCorte: md, yTopo: nd }, { piso: jd.cotaFundo.piso }).forEach(function (yd) {
od.textos.push({ x: yd.x, y: yd.y, t: yd.t, cor: i[yd.sistema].cor, rot: 0, id: "cf:" + yd.id, livre: true, cf: true, sistema: yd.sistema });
});
}
f(kd.pecas).forEach(function (yd) {
if (yd.y < ld - 1e-6 || yd.y > nd + 1e-6) return;
var zd = t[yd.peca];
od.simbolos.push({ tipo: zd.forma === "caixa" ? "caixa" : "ralo", x: c(yd.x), y: c(yd.z), r: c(zd.forma === "caixa" ? zd.w / 2 : zd.r), cor: zd.sistemas[0] === "eletrica" ? j : i[yd.sistema].cor, id: yd.id, sistema: zd.sistemas[0] === "eletrica" ? "eletrica" : yd.sistema });
});
if (jd.rede) f(jd.rede.conexoes).forEach(function (yd) {
if (yd.y < ld - 1e-6 || yd.y > nd + 1e-6) return;
od.simbolos.push({ tipo: "conexao", x: yd.x, y: yd.z, r: c(Math.max(yd.dn, 20) / 2000 + 0.015), cor: i[yd.sistema].cor, id: yd.id, sistema: yd.sistema });
});
f(kd.referencias).forEach(function (yd) {
var zd = f(yd.pts); if (zd.length < 2) return;
var Ad = Infinity, Bd = -Infinity; zd.forEach(function (Dd) { Ad = Math.min(Ad, Dd.y); Bd = Math.max(Bd, Dd.y); });
if (Bd < ld - 1e-6 || Ad > nd + 1e-6) return;
for (var Cd = 0; Cd + 1 < zd.length; Cd++) od.linhas.push({ seg: [c(zd[Cd].x), c(zd[Cd].z), c(zd[Cd + 1].x), c(zd[Cd + 1].z)], cor: yd.perfil ? k : l, tracejado: true, fina: true, ref: true, largura: 0, id: yd.id });
});
f(kd.acessorios).forEach(function (yd) {
if (yd.centro.y < ld - 1e-6 || yd.centro.y > nd + 1e-6) return;
bd(yd).forEach(function (zd) { od.linhas.push({ seg: zd, cor: i[yd.sistema].cor, tracejado: false, largura: 0, sistema: yd.sistema, id: yd.id }); });
});
if (qd.length) {
var wd = {}; qd.forEach(function (yd) { f(yd.comandos).forEach(function (zd, Ad) { wd[zd.id] = (yd.circuito || "") + "·" + String.fromCharCode(97 + Ad); }); });
var xd = { simples: "S", paralelo: "S3w", intermediario: "S4w" };
f(id && id.familias).forEach(function (yd) {
var zd = yd.inst || {}, Ad = b(yd.y, 0); if (Ad < ld - 3 || Ad > nd + 1e-6) return;
if (zd.Comandos && zd.Esquemas) {
var Bd = b(yd.rotY, 0), Cd = e(zd.Esquemas).split(",").map(function (Ed) { return xd[Ed.trim()] || "S"; }).join("+");
var Dd = e(zd.Comandos).split(",").map(function (Ed) { return (wd[Ed.trim()] || "").split("·")[1] || ""; }).join("");
od.textos.push({ x: c(b(yd.x, 0) + Math.sin(Bd) * 0.2), y: c(b(yd.z, 0) + Math.cos(Bd) * 0.2), t: Cd + (Dd ? " " + Dd : ""), cor: j, rot: 0, id: yd.id, livre: true, sistema: "eletrica" });
} else if (zd.Comando && wd[zd.Comando]) od.textos.push({ x: c(b(yd.x, 0) + 0.18), y: c(b(yd.z, 0) - 0.18), t: wd[zd.Comando], cor: j, rot: 0, id: yd.id, livre: true, sistema: "eletrica" });
});
}
if (jd.legenda) ad(id, od);
return od;
}
var ic = {
registro_gaveta: { nome: "Registro de gaveta", fam: "ra-registro-gaveta", ifc: "IFCVALVE", pre: "ISOLATING", sistemas: ["agua_fria", "agua_quente"],
variantes: { bruto: { material: "latao", aplicacao: "bruto", rosca: true, rot: "bruto, latão roscável" },
acabamento: { material: "latao", aplicacao: "acabamento", rosca: true, rot: "latão roscável, com acabamento e canopla cromados" } } },
registro_esfera: { nome: "Registro de esfera", fam: "ra-registro-esfera", ifc: "IFCVALVE", pre: "ISOLATING", sistemas: ["agua_fria", "agua_quente"],
variantes: { soldavel: { material: "pvc_soldavel", aplicacao: "volante", rosca: false, rot: "PVC soldável, com volante" },
roscavel: { material: "pvc_roscavel", aplicacao: "volante", rosca: true, rot: "PVC roscável, com volante" },
borboleta: { material: "pvc_roscavel", aplicacao: "borboleta", rosca: true, rot: "PVC roscável, com borboleta" } } },
registro_pressao: { nome: "Registro de pressão", fam: "ra-registro-pressao", ifc: "IFCVALVE", pre: "REGULATING", sistemas: ["agua_fria", "agua_quente"],
variantes: { soldavel: { material: "pvc_soldavel", aplicacao: "volante", rosca: false, rot: "PVC soldável, volante simples" },
roscavel: { material: "pvc_roscavel", aplicacao: "volante", rosca: true, rot: "PVC roscável, volante simples" },
bruto: { material: "latao", aplicacao: "bruto", rosca: true, rot: "bruto, latão roscável" },
acabamento: { material: "latao", aplicacao: "acabamento", rosca: true, rot: "latão roscável, com acabamento e canopla cromados" } } },
valvula_retencao: { nome: "Válvula de retenção", fam: "ra-valvula-retencao", ifc: "IFCVALVE", pre: "CHECK", sistemas: ["agua_fria", "agua_quente"],
variantes: { bronze: { material: "bronze", aplicacao: "auto", rosca: true, rot: "de bronze, roscável (horizontal ou vertical pelo tubo)" },
pe_crivo: { material: "bronze", aplicacao: "pe_crivo", rosca: true, rot: "de pé com crivo, de bronze, roscável" },
pvc: { material: "pvc_soldavel", aplicacao: "auto", rosca: false, rot: "de PVC soldável (horizontal ou vertical pelo tubo)", semSinapi: true, mercado: "retencao_pvc" } } }
};
function jc(id) {
if (!id || L(id.sistema) !== "agua") return false;
var jd = id.aplicacao || M(id.sistema, !!id.vertical);
return jd === "ramal";
}
function kc(id, jd) {
var kd = ic[id]; if (!kd) return null;
var ld = jc(jd), md = !!jd && jd.material === "pvc_soldavel", nd;
if (id === "registro_gaveta") nd = ld ? "acabamento" : "bruto";
else if (id === "registro_pressao") nd = ld ? "acabamento" : (md ? "soldavel" : "bruto");
else if (id === "registro_esfera") nd = md ? "soldavel" : "roscavel";
else if (id === "valvula_retencao") nd = md ? "pvc" : "bronze";
return kd.variantes[nd] ? nd : Object.keys(kd.variantes)[0];
}
var lc = {};
Object.keys(ic).forEach(function (id) { lc[ic[id].fam] = id; });
var mc = { "hid-registro-gaveta": "registro_gaveta", "hid-registro-pressao": "registro_pressao", "hid-registro-esfera": "registro_esfera" };
Object.keys(mc).forEach(function (id) { lc[id] = mc[id]; });
var nc = { pvc_soldavel: { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2", 75: "2 1/2", 85: "3", 110: "4" },
ppr: { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 63: "2", 75: "2 1/2", 90: "3", 110: "4" },
cpvc: { 15: "1/2", 22: "3/4", 28: "1", 35: "1 1/4", 42: "1 1/2", 54: "2" } };
var oc = {
tomada: { nome: "Tomada", categoria: "Dispositivos elétricos", ifc: "IFCOUTLET", pre: "POWEROUTLET" },
interruptor: { nome: "Interruptor", categoria: "Dispositivos elétricos", ifc: "IFCSWITCHINGDEVICE", pre: "TOGGLESWITCH" },
luminaria: { nome: "Luminária", categoria: "Luminárias", ifc: "IFCLIGHTFIXTURE", pre: "POINTSOURCE" },
quadro: { nome: "Quadro de distribuição", categoria: "Equipamento elétrico", ifc: "IFCELECTRICDISTRIBUTIONBOARD", pre: "DISTRIBUTIONBOARD" },
caixa_4x2: { nome: "Caixa 4×2 (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" },
caixa_4x4: { nome: "Caixa 4×4 (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" },
caixa_octogonal: { nome: "Caixa octogonal (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" }
};
var pc = { tomada: ["placa"], interruptor: ["placa"], quadro: ["corrente"] };
var qc = 0.04, rc = 0.6, sc = 0.06;
function tc(id) { return Math.round(id * 1e6) / 1e6; }
function uc(id) { return { x: tc(id.x), y: tc(id.y), z: tc(id.z) }; }
function vc(id, jd, kd) { return { x: id.x + jd.x * kd, y: id.y + jd.y * kd, z: id.z + jd.z * kd }; }
function wc(id) {
if (!id) return null;
var jd = lc[id.famId], kd = ic[jd]; if (!kd) return null;
var ld = I(id.centro), md = I(id.dir); if (!ld || !md) return null;
var nd = Math.sqrt(md.x * md.x + md.y * md.y + md.z * md.z); if (!(nd > 1e-9)) return null;
md = { x: md.x / nd, y: md.y / nd, z: md.z / nd };
var od = b(id.comprimento, sc); if (!(od >= qc - 1e-9 && od <= rc + 1e-9)) return null;
var pd = i[id.sistema]; if (!pd) return null;
var qd = kd.variantes[id.tipoId] ? id.tipoId : Object.keys(kd.variantes)[0], rd = kd.variantes[qd];
var sd = uc(vc(ld, md, -od / 2)), td = uc(vc(ld, md, od / 2)), ud = b(id.dn, 0);
var vd = { id: id.id, famId: id.famId, tipoId: id.tipoId, produto: id.produto != null ? e(id.produto) : undefined, acessorio: jd, variante: qd, nome: kd.nome, sistema: id.sistema, material: id.material, dn: ud,
centro: uc(ld), dir: uc(md), comprimento: c(od), a: sd, b: td, vertical: Math.abs(md.y) > 0.95, trecho: id.trecho != null ? id.trecho : null, novoId: id.novoId != null ? id.novoId : null, avisos: [] };
if (b(id.giro, 0) % 360) vd.giro = ((b(id.giro, 0) % 360) + 360) % 360;
var wd = kd.nome.toLowerCase();
vd.conectores = [{ id: id.id + ":e", famInst: id.id, origem: "acessorio", nome: kd.nome + " (face 1)", sistema: id.sistema, dn: ud, x: sd.x, y: sd.y, z: sd.z },
{ id: id.id + ":s", famInst: id.id, origem: "acessorio", nome: kd.nome + " (face 2)", sistema: id.sistema, dn: ud, x: td.x, y: td.y, z: td.z }];
if (kd.sistemas.indexOf(id.sistema) < 0) vd.avisos.push(wd + " num tubo de " + pd.nome.toLowerCase() + ": confira (o acessório é de água)");
if (rd.rosca && o[id.material] && !o[id.material].flexivel && id.material !== "pvc_soldavel") vd.avisos.push("adaptadores soldável × rosca nas duas faces não são deduzidos — orce à parte");
return vd;
}
function xc(id, jd) {
var kd = lc[jd.famId], ld = ic[kd]; if (!ld || jd.id == null) return false;
if (id.acessorios[jd.id] || id.trechos[jd.id] || id.pecas[jd.id]) return false;
var md = b(jd.comprimento, sc), nd = I(jd);
if (!nd || !(md >= qc && md <= rc)) return false;
var od = { id: jd.id, famId: jd.famId, tipoId: e(jd.tipoId), comprimento: c(md) };
if (jd.produto != null && e(jd.produto)) od.produto = e(jd.produto);
if (b(jd.giro, 0) % 360) od.giro = ((b(jd.giro, 0) % 360) + 360) % 360;
if (jd.trecho != null) {
var pd = id.trechos[jd.trecho];
if (!pd || jd.novoId == null || id.trechos[jd.novoId] || id.pecas[jd.novoId] || id.acessorios[jd.novoId]) return false;
var qd = T(pd); if (!qd) return false;
var rd = o[qd.material] || {};
if (rd.secao || rd.flexivel || ld.sistemas.indexOf(qd.sistema) < 0) return false;
var sd = sa(qd.p1, qd.p2), td = (nd.x - qd.p1.x) * sd.x + (nd.y - qd.p1.y) * sd.y + (nd.z - qd.p1.z) * sd.z;
var ud = vc(qd.p1, sd, td);
if (J(ud, nd) > 0.05) return false;
if (td - md / 2 < D || td + md / 2 > qd.comprimento - D) return false;
var vd = uc(vc(qd.p1, sd, td - md / 2)), wd = uc(vc(qd.p1, sd, td + md / 2));
var xd = g(pd); xd.id = jd.novoId; xd.p1 = wd; xd.p2 = g(pd.p2);
pd.p2 = vd;
id.trechos[jd.novoId] = xd;
id.ordemT.splice(id.ordemT.indexOf(jd.trecho) + 1, 0, jd.novoId);
od.trecho = jd.trecho; od.novoId = jd.novoId; od.centro = uc(ud); od.dir = uc(sd);
od.sistema = qd.sistema; od.material = qd.material; od.dn = qd.dn;
} else {
var yd = ld.sistemas.indexOf(jd.sistema) >= 0 ? jd.sistema : ld.sistemas[0], zd = i[yd];
var Ad = I(jd.dir) || { x: 1, y: 0, z: 0 };
od.sistema = yd; od.material = zd.materiais.indexOf(jd.material) >= 0 ? jd.material : zd.material;
od.dn = b(jd.dn, o[od.material].dn); od.centro = uc(nd); od.dir = Ad;
}
if (!wc(od)) return false;
id.acessorios[jd.id] = od; id.ordemAc.push(jd.id);
return true;
}
function yc(id, jd) {
var kd = wc(id.acessorios[jd]);
delete id.acessorios[jd]; id.ordemAc.splice(id.ordemAc.indexOf(jd), 1);
if (!kd) return true;
var ld = kd.trecho != null ? id.trechos[kd.trecho] : null, md = kd.novoId != null ? id.trechos[kd.novoId] : null;
if (ld && md && I(ld.p2) && I(md.p1) && J(I(ld.p2), kd.a) <= D && J(I(md.p1), kd.b) <= D) {
ld.p2 = g(md.p2);
delete id.trechos[kd.novoId]; id.ordemT.splice(id.ordemT.indexOf(kd.novoId), 1);
}
return true;
}
function zc(id, jd, kd, ld, md, nd) {
var od = id.length; if (od < 2) return md;
var pd = id.map(function (vd) { return vd.dn; }), qd = Math.max.apply(null, pd);
var rd = id.every(function (vd) { return Math.abs(vd.dir.y) < 0.1; }), sd = rd ? "horizontal" : "vertical";
function td(vd) { id.forEach(function (wd) { if (wd.dn < vd - 0.5) nd("reducao", vd, wd.dn, { aplicacao: "horizontal" }); }); }
if (od === 2) {
var ud = va(id[0].dir, id[1].dir);
if (ud < 10) { td(qd); return md; }
if (!(ud >= 80 && ud <= 100)) ld.push("eletrocalha muda de direção em " + Math.round(ud) + "°: a SINAPI só tem curva de 90° — confira o traçado");
if (!rd) ld.push("curva VERTICAL de eletrocalha: a SINAPI 06/2026 não tem a peça — pendente");
nd("joelho90", qd, 0, { aplicacao: sd }); td(qd);
return md;
}
if (od === 3) {
if (!rd) ld.push("tê VERTICAL de eletrocalha: a SINAPI 06/2026 não tem a peça — pendente");
nd("te", qd, 0, { aplicacao: sd }); td(qd);
return md;
}
ld.push("nó com " + od + " eletrocalhas: a SINAPI 06/2026 não tem cruzeta de eletrocalha — desdobre em dois tês");
return md;
}
function Ac(id) {
var jd = ic[id.acessorio], kd = jd.variantes[id.variante];
var ld = { peca: id.acessorio, sistema: id.sistema, material: kd.material, aplicacao: kd.aplicacao === "auto" ? (id.vertical ? "vertical" : "horizontal") : kd.aplicacao, dn: "", variante: id.variante, dnTubo: id.dn };
if (kd.rosca) {
var md = (nc[id.material] || {})[id.dn];
ld.dn = md || ("DN " + id.dn);
if (!md) ld.semTabela = jd.nome + " " + kd.rot + ": a bitola de rosca para o tubo " + ((o[id.material] || {}).nome || id.material) + " DN " + id.dn + " não está tabelada (BITOLA_REF: PVC soldável, PPR e CPVC) — pendente";
} else {
ld.dn = String(id.dn);
if (id.material !== kd.material) ld.semTabela = jd.nome + " " + kd.rot + " no tubo de " + ((o[id.material] || {}).nome || id.material) + ": não casa — troque o tipo do registro (pendente)";
else if (kd.semSinapi) ld.semTabela = "a SINAPI 06/2026 não tem composição de " + jd.nome.toLowerCase() + " " + kd.rot.replace(/\s*\(.*\)$/, "") + " — pendente (nunca a parecida)";
}
if (kd.mercado) ld.mercado = kd.mercado + "|" + id.dn;
return ld;
}
function Bc(id, jd) { var kd = Math.round(b(id, jd)); return isFinite(kd) ? kd : jd; }
function Cc(id, jd) {
var kd = b(jd.Largura, 0);
if (id.material === "painel_quadrado" && id.aplicacao === "embutir" && Math.abs(kd - 0.6) < 0.0055) { id.material = "painel_60x60"; id.dn = "-"; }
else if ((id.material === "plafon_quadrado" && /^(sobrepor|embutir)$/.test(id.aplicacao) || id.material === "painel_quadrado" && id.aplicacao === "embutir") && /^(12|18|24)$/.test(id.dn)) id.material = "plafon_quadrada";
else if (id.material === "calha_tubular" && b(jd.Tubos, 0) > 0 && b(jd.Potencia_tubo_W, 0) > 0) id.dn = Bc(jd.Tubos, 1) + "x" + b(jd.Potencia_tubo_W, 0);
else if (id.material === "plafon_circular" && id.aplicacao === "sobrepor" && /^1[23]$/.test(id.dn)) id.dn = "12/13";
else if (id.material === "bloco_emergencia_2farois") id.dn = "-";
}
function Dc(id) {
var jd = id && id.mep, kd = (id && id.valores) || {};
if (!jd || !oc[jd.peca]) return null;
var ld = jd.peca, md = { peca: ld, sistema: "eletrica", material: "", aplicacao: "", dn: "" };
if (ld === "tomada") { md.material = "2pt" + Bc(kd.Corrente_A, 10) + "a"; md.aplicacao = v(b(kd.Altura_montagem, 0.3)); md.dn = String(Bc(kd.Modulos, 1)); md.placa = kd.Placa === false ? "sem" : "com";
md.altura = kd.Altura_montagem != null && kd.Altura_montagem !== "" && isFinite(Number(kd.Altura_montagem)) ? Number(kd.Altura_montagem) : null; }
else if (ld === "interruptor") { md.material = e(kd.Tipo_interruptor).toLowerCase(); md.aplicacao = "10a"; md.dn = String(Bc(kd.Modulos, 1)); md.placa = kd.Placa === false ? "sem" : "com"; }
else if (ld === "luminaria") { md.material = e(kd.Modelo); md.aplicacao = e(kd.Instalacao); md.dn = e(kd.Potencia_W) || "-"; Cc(md, kd); }
else if (ld === "quadro") { md.material = e(kd.Material_quadro); md.aplicacao = e(kd.Instalacao); md.dn = String(Bc(kd.Disjuntores, 0)); if (e(kd.Corrente)) md.corrente = e(kd.Corrente); }
else if (/^caixa_(4x2|4x4|octogonal)$/.test(ld)) {
md.material = /^metal/i.test(e(kd.Material_caixa)) ? "metalica" : "pvc"; md.dn = "-";
md.aplicacao = ld === "caixa_octogonal" ? (e(kd.Aplicacao) === "forro" ? "forro" : "laje") : v(b(kd.Altura_montagem, 0.3));
if (ld === "caixa_octogonal" && a.EleFamilias && a.EleFamilias.octogonal3 && a.EleFamilias.octogonal3(kd)) md.dn = "3x3";
var nd = a.EleFamilias, od = nd && nd.sinapi ? nd.sinapi("ele-" + ld.replace("_", "-"), kd) : null; if (od && od.status === "pendente") md.semTabela = od.motivo || "sem composição SINAPI para esta caixa";
}
return md;
}
function Ec(id, jd) {
if (jd && f(jd.servicos).length) return null;
return Dc(id);
}
function Fc(id, jd, kd) {
var ld = b(jd.y, 0) + b(kd && kd.valores && kd.valores.Altura_montagem, 0);
return f(id && id.instalacoes && id.instalacoes.pecas).some(function (md) { return md && /^caixa_/.test(md.peca) && Math.sqrt(Math.pow(b(md.x, 0) - b(jd.x, 0), 2) + Math.pow(b(md.z, 0) - b(jd.z, 0), 2)) <= 0.08 && Math.abs(b(md.y, 0) - ld) <= 0.12; });
}
function Gc(id, jd) {
var kd = [];
if (typeof jd !== "function") return kd;
f(id && id.familias).forEach(function (ld) {
var md = jd(ld.famId, ld.tipoId, ld.inst), nd = Ec(md, ld);
if (nd && nd.peca === "interruptor") { var od = Mc(nd, ld); if (od) nd.composicoes = od; }
if (nd && /^caixa_/.test(nd.peca) && Fc(id, ld, md)) return;
if (nd) kd.push({ id: ld.id, item: nd, av: md, inst: ld });
});
Kc(kd);
return kd;
}
var Hc = 72, Ic = 1.2, Jc = 0.010;
function Kc(id) {
var jd = {}, kd = [];
id.forEach(function (ld) {
var md = ld.item, nd = (ld.av && ld.av.valores) || {};
if (!md || md.peca !== "luminaria" || md.material !== "fita_led") return;
var od = Math.max(0, b(nd.Comprimento, 0)), pd = b(nd.Temperatura_K, 0), qd = b(nd.Fluxo_lm_m, 0), rd = b(nd.Potencia_W_m, 0), sd = b(nd.Largura_fita, NaN), td = b(nd.Tensao_V, 0);
var ud = isFinite(sd) && sd > 0 && sd <= Jc + 1e-9;
var vd = pd === 3000 && qd === 650 && ud, wd = { peca: "luminaria", material: "fita_led", aplicacao: "3000k_650lm", dn: "-" };
var xd = vd ? Jb(wd) : { status: "pendente", motivo: "a SINAPI só tem a fita LED 3000 K, 650 lm/m, até 10 mm de largura (105547, insumo 45192); esta fita (" + (pd || "?") + " K, " + (qd || "?") + " lm/m, " + (isFinite(sd) && sd > 0 ? Math.round(sd * 1000) + " mm" : "largura não informada") + ") fica pendente — troque o tipo para a fita da SINAPI ou orce à parte (nunca a parecida)" };
if (vd) xd.mercadoSemPreco = "fita_led|3000k_650lm";
xd.rotulo = "Fita LED " + (pd || "?") + " K, " + (qd || "?") + " lm/m (sanca)"; xd.qtd = od; xd.unidadeQto = "m";
md.composicoes = [xd];
var yd = e(ld.inst && ld.inst.inst && ld.inst.inst.Sanca) || ld.id;
if (!jd[yd]) { jd[yd] = { primeiro: ld, W: 0, semW: false, todas12: true, L: 0 }; kd.push(yd); }
var zd = jd[yd]; zd.L += od; if (rd > 0) zd.W += rd * od; else zd.semW = true; if (td !== 12) zd.todas12 = false;
});
kd.forEach(function (ld) {
var md = jd[ld], nd = { peca: "driver_fita", material: "slim", aplicacao: "12v", dn: String(Hc) }, od;
if (!md.todas12) od = { status: "pendente", aDefinir: true, motivo: "driver: a SINAPI só tem o driver slim de 12 V, 72 W (105549) — a fita desta sanca não é de 12 V (Tensao_V); orce o driver da tensão dela à parte" };
else if (!(md.L > 0)) od = { status: "pendente", aDefinir: true, motivo: "driver: a fita desta sanca está com comprimento zero" };
else if (md.semW) od = { status: "pendente", aDefinir: true, motivo: "quantidade de drivers A DEFINIR: a potência da fita (W/m) não está informada — a SINAPI não publica; informe Potencia_W_m na fita (ficha do fabricante) e o orçamento conta 1 driver 105549 a cada " + Hc + " W com folga de 20 %" };
else { od = Jb(nd); od.mercadoSemPreco = "driver_fita|12v_72w"; od.qtd = Math.max(1, Math.ceil(Ic * md.W / Hc - 1e-9)); od.observacao = "fita " + (Math.round(md.W * 100) / 100) + " W × 1,2 = " + (Math.round(Ic * md.W * 100) / 100) + " W ÷ " + Hc + " W por driver (folga de 20 %, critério RA nível C)"; }
od.rotulo = (md.todas12 ? "Driver slim para fita LED, 12 V, 72 W (sanca)" : "Driver para fita LED da tensão da fita (sanca)") + (od.aDefinir ? " — quantidade a definir" : ""); if (od.aDefinir) od.qtd = null; od.unidadeQto = "un";
md.primeiro.item.composicoes.push(od);
});
}
var Lc = { "paralelo1+simples1": ["91957", "91956", "INTERRUPTOR SIMPLES (1 MÓDULO) COM INTERRUPTOR PARALELO (1 MÓDULO)"], "paralelo2+simples1": ["91963", "91962", "INTERRUPTOR SIMPLES (1 MÓDULO) COM INTERRUPTOR PARALELO (2 MÓDULOS)"],
"paralelo1+simples2": ["91965", "91964", "INTERRUPTOR SIMPLES (2 MÓDULOS) COM INTERRUPTOR PARALELO (1 MÓDULO)"], "paralelo2+simples2": ["91973", "91972", "INTERRUPTOR SIMPLES (2 MÓDULOS) COM INTERRUPTOR PARALELO (2 MÓDULOS)"],
"paralelo1+simples3": ["91971", "91970", "INTERRUPTOR SIMPLES (3 MÓDULOS) COM INTERRUPTOR PARALELO (1 MÓDULO)"] };
function Mc(id, jd) {
if (Jb(id).status === "ok") return null;
var kd = ub(); if (!kd || !kd.chaves) return null;
var ld = Math.max(1, b(id.dn, 1)), md = e(jd && jd.inst && jd.inst.Esquemas).split(",").map(function (xd) { return xd.trim().toLowerCase(); }).filter(Boolean);
if (md.length !== ld) { if (id.material === "misto") return null; md = []; for (var nd = 0; nd < ld; nd++) md.push(id.material); }
var od = id.placa !== "sem", pd = {};
md.forEach(function (xd) { pd[xd] = (pd[xd] || 0) + 1; });
function qd(xd, yd) { var zd = f(kd.chaves[xd]).filter(function (Ad) { return Ad[3] && Ad[3].placa === yd; })[0]; return zd || null; }
function rd(xd, yd, zd) { return { status: "ok", codigo: xd[0], unidade: xd[1], descricao: xd[2], rotulo: Oc(id), alternativas: 0, qtd: yd, observacao: zd }; }
var sd = Object.keys(pd).sort().map(function (xd) { return xd + pd[xd]; }).join("+"), td = Lc[sd];
if (td) {
return [{ status: "ok", codigo: td[od ? 0 : 1], unidade: "UN", descricao: td[2] + ", 10A/250V, " + (od ? "INCLUINDO SUPORTE E PLACA" : "SEM SUPORTE E SEM PLACA") + " - FORNECIMENTO E INSTALAÇÃO. AF_03/2023", rotulo: Oc(id), alternativas: 0, qtd: 1,
observacao: "placa " + md.join(" + ") + ": a composição SINAPI da combinação (integração n23)" }];
}
var ud = [], vd = true, wd = null;
md.forEach(function (xd) {
if (wd) return;
var yd = qd("interruptor|" + xd + "|10a|1", vd && od ? "com" : "sem");
if (!yd) { wd = xd; return; }
var zd = ud.filter(function (Ad) { return Ad.codigo === yd[0]; })[0];
if (zd) zd.qtd += 1;
else ud.push(rd(yd, 1, "placa de " + ld + " módulos (" + md.join(" + ") + ") sem composição SINAPI única: orçada pela soma dos módulos — 1 com suporte e placa, os outros sem (integração n23)"));
vd = false;
});
return wd ? null : ud;
}
function Nc(id, jd, kd) {
var ld = { baixa: "baixa", media: "média", alta: "alta" }[id]; if (!ld) return id;
if (typeof jd === "number" && isFinite(jd)) {
var md = function (sd) { return sd.toFixed(2).replace(".", ","); };
return ld + " (" + (typeof kd === "number" && isFinite(kd) && Math.abs(kd - jd) >= 0.005 ? md(jd) + " a " + md(kd) : md(jd)) + " m)";
}
var nd = h("EleRegras", "./eleregras.js"), od = null; try { od = nd && nd.criteriosObra ? nd.criteriosObra() : (nd && nd.criterios ? nd.criterios() : null); } catch (sd) { od = null; }
var pd = { baixa: "alturaBaixa", media: "alturaMedia", alta: "alturaAlta" }[id], qd = od && od[pd] && od[pd].valor, rd = typeof qd === "number" && isFinite(qd) ? qd : { baixa: 0.30, media: 1.30, alta: 2.00 }[id];
return ld + " (" + rd.toFixed(2).replace(".", ",") + " m)";
}
function Oc(id) {
var jd = ic[id.peca];
if (jd) {
var kd = jd.variantes[id.variante] || {};
return jd.nome + " " + (kd.rot || id.material) + " " + (kd.rosca ? id.dn + (/^DN/.test(id.dn) ? "" : "\"") : "DN " + id.dn) + (id.aplicacao === "vertical" || id.aplicacao === "horizontal" ? " (" + id.aplicacao + ")" : "");
}
if (id.peca === "tomada") return "Tomada 2P+T " + id.material.replace(/^2pt|a$/g, "") + " A, " + id.dn + (id.dn === "1" ? " módulo" : " módulos") + ", " + Nc(id.aplicacao, id.altMin != null ? id.altMin : id.altura, id.altMax != null ? id.altMax : id.altura) + (id.placa === "sem" ? ", sem placa" : ", com suporte e placa");
if (id.peca === "interruptor") return "Interruptor " + id.material + ", " + id.dn + (id.dn === "1" ? " módulo" : " módulos") + (id.placa === "sem" ? ", sem placa" : ", com suporte e placa");
if (id.peca === "luminaria") return "Luminária " + id.material.replace(/_/g, " ") + " de " + id.aplicacao + (id.dn && id.dn !== "-" ? ", " + id.dn + " W" : "");
if (id.peca === "quadro") return "Quadro de distribuição " + id.material.replace(/_/g, " ").replace(/\baco\b/g, "aço") + (id.aplicacao && id.aplicacao !== "qdl" ? " de " + id.aplicacao : "") + ", " + id.dn + " disjuntores" + (id.corrente ? " " + id.corrente : "");
return id.peca;
}
function Pc(id, jd, kd) {
kd = kd || ib(id, jd);
var ld = {};
function md(wd) { while (ld[wd] !== wd) { ld[wd] = ld[ld[wd]]; wd = ld[wd]; } return wd; }
function nd(wd, xd) { if (ld[wd] == null || ld[xd] == null) return; var yd = md(wd), zd = md(xd); if (yd !== zd) ld[zd] = yd; }
var od = {};
kd.trechos.forEach(function (wd) { ld[wd.id] = wd.id; od[wd.id] = wd.sistema; });
f(kd.nosRamos).forEach(function (wd) { var xd = {}; wd.forEach(function (yd) { var zd = od[yd]; if (xd[zd] == null) xd[zd] = yd; else nd(xd[zd], yd); }); });
var pd = {};
kd.ligacoes.forEach(function (wd) { if (wd.tipo === "acessorio" || wd.tipo === "peca") { var xd = (wd.tipo === "peca" ? "k:" + wd.alvo : "a:" + wd.famInst) + "|" + od[wd.trecho]; (pd[xd] = pd[xd] || []).push(wd.trecho); } });
Object.keys(pd).forEach(function (wd) { var xd = pd[wd]; for (var yd = 1; yd < xd.length; yd++) nd(xd[0], xd[yd]); });
var qd = (id && id.instalacoes && id.instalacoes.nomesSistema) || {};
var rd = {}, sd = [], td = {}, ud = {};
kd.trechos.forEach(function (wd) {
var xd = md(wd.id);
if (!rd[xd]) { td[wd.sistema] = (td[wd.sistema] || 0) + 1; var yd = i[wd.sistema]; rd[xd] = { sistema: wd.sistema, n: td[wd.sistema], codigo: yd.abrev + "-" + td[wd.sistema], nomeAuto: yd.nome + " " + td[wd.sistema], nome: null, trechos: [], metros: 0, acessorios: [], pecas: [] }; sd.push(xd); }
rd[xd].trechos.push(wd.id); rd[xd].metros = c(rd[xd].metros + R(wd));
if (!rd[xd].nome && qd[wd.id]) rd[xd].nome = e(qd[wd.id]);
ud[wd.id] = rd[xd];
});
var vd = sd.map(function (wd) { var xd = rd[wd]; if (!xd.nome) xd.nome = xd.nomeAuto; return xd; });
f(kd.acessorios).forEach(function (wd) { var xd = ud[wd.trecho] || ud[wd.novoId]; if (xd) xd.acessorios.push(wd.id); });
kd.ligacoes.forEach(function (wd) { if (wd.tipo === "peca" && ud[wd.trecho] && ud[wd.trecho].pecas.indexOf(wd.alvo) < 0) ud[wd.trecho].pecas.push(wd.alvo); });
return { lista: vd, porTrecho: ud, de: function (wd) { return ud[wd] || null; } };
}
var Qc = { ponta: "Ponta solta", conector: "Ponto de ligação sem tubo", misturado: "Sistemas misturados", inclinacao: "Inclinação", bitola: "Medida fora da tabela", rede: "Traçado", acessorio: "Acessório" };
var Rc = 0.15;
var Sc = 0.9;
var Tc = { esgoto: 1, pluvial: 1, ventilacao: 1, agua_fria: 1, agua_quente: 1 };
function Uc(id, jd, kd) {
if (!id || !Tc[id.sistema]) return "fora do hidrossanitário";
var ld = id[jd], md = id[jd === "p1" ? "p2" : "p1"]; if (!ld || !md) return null;
var nd = ld.y - md.y, od = Math.sqrt((ld.x - md.x) * (ld.x - md.x) + (ld.z - md.z) * (ld.z - md.z)), pd = nd > od;
function qd(ud) { var vd = J(ud, ld); if (vd > Rc || J(ud, md) <= D) return false; if (vd <= D) return true; var wd = sa(md, ld), xd = sa(ld, ud); return wd.x * xd.x + wd.y * xd.y + wd.z * xd.z >= Sc; }
var rd = kd && (f(kd.trechos).some(function (ud) { return ud.id !== id.id && ud.sistema === id.sistema && (qd(ud.p1) || qd(ud.p2)); }) ||
f(kd.conectoresLivres).some(function (ud) { return ud.sistema === id.sistema && qd(ud); }));
if (rd) return null;
if (id.predio || id.piscLinha) return "espera de projeto (" + (id.predio ? "prédio" : "piscina") + ")";
if (id.saidaLivre) return "saída livre (" + id.saidaLivre + ")";
if (id.sistema === "ventilacao" && kd && f(kd.trechos).some(function (ud) { if (ud.sistema !== "esgoto" || !ud.p1 || !ud.p2) return false; var vd = ya(ld, ud.p1, ud.p2); return vd != null && vd <= D; })) return null;
if (id.sistema === "ventilacao") return pd ? "terminal da ventilação" : null;
if (id.sistema === "esgoto" || id.sistema === "pluvial") return nd < -Vc || (Math.abs(nd) <= Vc && jd === "p2") ? "espera de jusante (lançamento)" : null;
var sd = kd && kd._topoAgua ? kd._topoAgua(id) : null, td = kd && kd._abertas ? kd._abertas(id) : 0;
if (sd == null) return pd ? "espera de alimentação (barrilete/coluna)" : null;
return ld.y >= sd - Vc ? "espera de alimentação (barrilete/coluna)" : (td === 1 ? "espera de alimentação do kit (o ramal chega por ela)" : null);
}
var Vc = 1e-4;
function Wc(id, jd, kd) {
var ld = kd || ib(id, jd), md = ld, nd = {}, od = [], pd = [];
f(ld.trechos).forEach(function (yd) { nd[yd.id] = yd; });
var qd = {};
function rd(yd) { while (qd[yd] != null && qd[yd] !== yd) yd = qd[yd]; return yd; }
function sd(yd, zd) { if (!nd[yd] || !nd[zd] || nd[yd].sistema !== nd[zd].sistema) return; var Ad = rd(yd), Bd = rd(zd); if (Ad !== Bd) qd[Ad] = Bd; }
f(ld.trechos).forEach(function (yd) { qd[yd.id] = yd.id; });
f(ld.nosRamos).forEach(function (yd) { for (var zd = 1; zd < yd.length; zd++) sd(yd[0], yd[zd]); });
var td = {}; f(ld.ligacoes).forEach(function (yd) { if (yd.famInst == null) return; var zd = yd.famInst + "|" + (nd[yd.trecho] || {}).sistema; if (td[zd]) sd(td[zd], yd.trecho); else td[zd] = yd.trecho; });
var ud = {};
f(ld.trechos).forEach(function (yd) { var zd = rd(yd.id), Ad = Math.max(yd.p1.y, yd.p2.y); if (ud[zd] == null || Ad > ud[zd]) ud[zd] = Ad; });
var vd = {}; f(ld.pontasLivres).concat(f(ld.continuacoes)).forEach(function (yd) { if (!nd[yd.trecho]) return; var zd = rd(yd.trecho); vd[zd] = (vd[zd] || 0) + 1; });
ld = Object.create(ld); ld._topoAgua = function (yd) { return ud[rd(yd.id)]; }; ld._abertas = function (yd) { return vd[rd(yd.id)] || 0; };
ld.pontasLivres.forEach(function (yd) { var zd = nd[yd.trecho]; od.push({ trecho: yd.trecho, sistema: zd ? zd.sistema : null, x: yd.x, y: yd.y, z: yd.z, motivo: "ponta solta" }); });
f(ld.continuacoes).forEach(function (yd) {
var zd = nd[yd.trecho], Ad = Uc(zd, yd.ponta, ld);
if (Ad) pd.push({ trecho: yd.trecho, sistema: zd ? zd.sistema : null, ponta: yd.ponta, x: yd.x, y: yd.y, z: yd.z, motivo: Ad });
else od.push({ trecho: yd.trecho, sistema: zd ? zd.sistema : null, ponta: yd.ponta, x: yd.x, y: yd.y, z: yd.z, motivo: "ponta marcada \"continua\" que não é espera permitida (só terminal de ventilação, lançamento do esgoto e espera de alimentação)", continua: true });
});
var wd = [], xd = {};
f(ld.ligacoes).forEach(function (yd) { var zd = nd[yd.trecho]; if (!zd || zd.sistema !== "agua_fria" || yd.tipo !== "aparelho" || yd.y == null) return; var Ad = rd(yd.trecho); if (xd[Ad] == null || yd.y > xd[Ad]) xd[Ad] = yd.y; });
f(md.pontasLivres).forEach(function (yd) {
var zd = nd[yd.trecho]; if (!zd || zd.sistema !== "agua_fria" || zd.continua || zd.saidaLivre || zd.predio || zd.piscLinha || /^bar-/.test(String(zd.id))) return;
var Ad = J(zd.p1, yd) <= D ? "p1" : (J(zd.p2, yd) <= D ? "p2" : ""); if (!Ad) return;
var Bd = rd(zd.id);
if (xd[Bd] == null || yd.y < xd[Bd] + Xc || yd.y < ld._topoAgua(zd) - Vc) return;
wd.push({ trecho: yd.trecho, sistema: "agua_fria", ponta: Ad, x: yd.x, y: yd.y, z: yd.z, motivo: "coluna de água fria solta (sem ligação ao barrilete)" });
});
return { soltas: od, esperas: pd, colunasSoltas: wd, rede: md, redeDe: function (yd) { return qd[yd] != null ? rd(yd) : null; } };
}
var Xc = 0.30;
function Yc(id, jd) {
var kd = ib(id, jd), ld = Pc(id, jd, kd), md = [];
function nd(pd, qd, rd, sd, td) { md.push({ tipo: pd, rotuloTipo: Qc[pd], gravidade: qd, texto: rd, x: sd ? c(sd.x) : null, y: sd ? c(sd.y) : null, z: sd ? c(sd.z) : null, ids: td || [] }); }
Wc(id, jd, kd).soltas.forEach(function (pd) { var qd = ld.de(pd.trecho); nd("ponta", "erro", "ponta solta do trecho " + pd.trecho + (qd ? " (" + qd.codigo + " — " + qd.nome + ")" : "") + (pd.continua ? " — marcada \"continua\", mas não é espera permitida" : ""), pd, [pd.trecho]); });
kd.conectoresLivres.forEach(function (pd) { nd("conector", "aviso", (pd.origem === "acessorio" ? pd.nome.toLowerCase() + " " + pd.famInst : "ponto \"" + pd.nome + "\" de " + pd.famInst) + " sem tubo (" + i[pd.sistema].nome.toLowerCase() + ")", pd, [pd.famInst]); });
kd.avisos.forEach(function (pd) { var qd = /sistemas diferentes|terminando em|no ponto de/.test(pd.texto); nd(qd ? "misturado" : "rede", qd ? "erro" : "aviso", pd.texto, pd, []); });
kd.trechos.forEach(function (pd) {
pd.avisos.forEach(function (qd) {
var rd = /abaixo da mínima|SOBE/.test(qd) ? "inclinacao" : (/bitola comercial|fora das medidas/.test(qd) ? "bitola" : "rede");
nd(rd, rd === "inclinacao" ? "erro" : "aviso", "trecho " + pd.id + ": " + qd, { x: (pd.p1.x + pd.p2.x) / 2, y: (pd.p1.y + pd.p2.y) / 2, z: (pd.p1.z + pd.p2.z) / 2 }, [pd.id]);
});
});
f(kd.acessorios).forEach(function (pd) { pd.avisos.forEach(function (qd) { nd("acessorio", "aviso", pd.nome.toLowerCase() + " " + pd.id + ": " + qd, pd.centro, [pd.id]); }); });
var od = {}; Object.keys(Qc).forEach(function (pd) { od[pd] = 0; });
md.forEach(function (pd) { od[pd.tipo]++; });
return { itens: md, resumo: od, total: md.length, erros: md.filter(function (pd) { return pd.gravidade === "erro"; }).length, sistemas: ld.lista, rede: kd };
}
function Zc(id, jd, kd) {
kd = kd || {};
var ld = Math.max(1, Math.min(10, Math.round(b(kd.n, 1)))), md = b(kd.espacamento, 0.15), nd = b(kd.lado, 1) < 0 ? -1 : 1;
if (!(md >= 0.02 && md <= 3)) return { ok: false, motivo: "espaçamento entre 0,02 e 3 m" };
var od = f(id && id.instalacoes && id.instalacoes.trechos), pd = {};
od.forEach(function (Ed) { pd[Ed.id] = Ed; });
var qd = pd[jd]; if (!qd) return { ok: false, motivo: "trecho " + jd + " não existe" };
if (qd.vertical || qd.comprimentoH < 0.01) return { ok: false, motivo: "trecho vertical: paralelos são em planta (desloque a prumada à mão)" };
function rd(Ed, Fd) { return od.filter(function (Gd) { if (Gd.id === Fd) return false; if (J(Gd.p1, Ed) <= D || J(Gd.p2, Ed) <= D) return true; var Hd = ya(Ed, Gd.p1, Gd.p2); return Hd != null && Hd <= D; }); }
function sd(Ed, Fd, Gd) {
var Hd = [];
for (var Id = 0; Id < 500; Id++) {
var Jd = rd(Fd, Ed.id);
if (Jd.length !== 1) break;
var Kd = Jd[0];
if (Gd[Kd.id] || Kd.sistema !== qd.sistema || Kd.vertical || Kd.comprimentoH < 0.01) break;
var Ld = J(Kd.p1, Fd) <= D, Md = J(Kd.p2, Fd) <= D; if (!Ld && !Md) break;
Gd[Kd.id] = 1;
var Nd = Ld ? Kd.p2 : Kd.p1;
Hd.push({ t: Kd, de: Fd, ate: Nd });
Ed = Kd; Fd = Nd;
}
return Hd;
}
var td = {}; td[qd.id] = 1;
var ud = sd(qd, qd.p1, td), vd = sd(qd, qd.p2, td);
var wd = ud.reverse().map(function (Ed) { return { t: Ed.t, a: Ed.ate, b: Ed.de }; }).concat([{ t: qd, a: qd.p1, b: qd.p2 }]).concat(vd.map(function (Ed) { return { t: Ed.t, a: Ed.de, b: Ed.ate }; }));
var xd = [wd[0].a].concat(wd.map(function (Ed) { return Ed.b; }));
var yd = wd.map(function (Ed) { var Fd = Ed.b.x - Ed.a.x, Gd = Ed.b.z - Ed.a.z, Hd = Math.sqrt(Fd * Fd + Gd * Gd) || 1; return { x: -Gd / Hd, z: Fd / Hd }; });
var zd = [], Ad = [];
for (var Bd = 1; Bd <= ld; Bd++) {
var Cd = Bd * md * nd, Dd = xd.map(function (Ed, Fd) {
var Gd = yd[Math.max(0, Fd - 1)], Hd = yd[Math.min(yd.length - 1, Fd)];
var Id = Gd.x + Hd.x, Jd = Gd.z + Hd.z, Kd = Math.sqrt(Id * Id + Jd * Jd);
if (Kd < 1e-6) { Id = Gd.x; Jd = Gd.z; Kd = 1; }
Id /= Kd; Jd /= Kd;
var Ld = Id * Gd.x + Jd * Gd.z; if (Ld < 0.25) { Ld = 0.25; if (Bd === 1) Ad.push("canto muito fechado no ponto " + (Fd + 1) + ": a esquadria foi limitada"); }
return { x: c(Ed.x + Id * Cd / Ld), y: Ed.y, z: c(Ed.z + Jd * Cd / Ld) };
});
zd.push(wd.map(function (Ed, Fd) { return { de: Ed.t.id, p1: Dd[Fd], p2: Dd[Fd + 1] }; }));
}
return { ok: true, cadeia: wd.map(function (Ed) { return Ed.t.id; }), copias: zd, avisos: Ad };
}
function _c(id) { var jd = o[id.material] || {}; return jd.secao === "retangular" ? Math.round(id.larg * 1000) + "×" + Math.round(id.alt * 1000) : "Ø" + id.dn; }
function $c(id) {
var jd = {}, kd = [];
f(id && id.instalacoes && id.instalacoes.trechos).forEach(function (md) {
var nd = i[md.sistema]; if (!nd) return;
if (!jd[md.sistema]) { jd[md.sistema] = { sistema: md.sistema, nome: nd.nome, abrev: nd.abrev, cor: nd.cor, tamanhos: [], metros: 0 }; kd.push(md.sistema); }
var od = jd[md.sistema], pd = _c(md);
if (od.tamanhos.indexOf(pd) < 0) od.tamanhos.push(pd);
od.metros = c(od.metros + R(md));
});
var ld = Object.keys(i);
return kd.sort(function (md, nd) { return ld.indexOf(md) - ld.indexOf(nd); }).map(function (md) {
jd[md].tamanhos.sort(function (nd, od) { return parseFloat(nd.replace(/^Ø/, "")) - parseFloat(od.replace(/^Ø/, "")); });
return jd[md];
});
}
function ad(id, jd) {
var kd = $c(id); if (!kd.length) return;
var ld = [], md = [];
jd.linhas.forEach(function (qd) { ld.push(qd.seg[0], qd.seg[2]); md.push(qd.seg[1], qd.seg[3]); });
jd.simbolos.forEach(function (qd) { ld.push(qd.x); md.push(qd.y); });
if (!ld.length) return;
var nd = c(Math.max.apply(null, ld) + 0.8), od = c(Math.min.apply(null, md)), pd = 0.45;
jd.textos.push({ x: c(nd + 1.4), y: od, t: "LEGENDA — TUBULAÇÃO", cor: "#333333", rot: 0, legenda: true });
kd.forEach(function (qd, rd) {
var sd = c(od + pd * (rd + 1)), td = qd.abrev + " — " + qd.nome + ": " + qd.tamanhos.join(", ");
jd.linhas.push({ seg: [nd, sd, c(nd + 0.6), sd], cor: qd.cor, tracejado: false, largura: 0, sistema: qd.sistema, id: "leg:" + qd.sistema, legenda: true });
jd.textos.push({ x: c(nd + 0.75 + td.length * 0.0275), y: c(sd + 0.12), t: td, cor: qd.cor, rot: 0, legenda: true });
});
jd.legenda = kd;
}
function bd(id) {
var jd = id.dir.x, kd = id.dir.z, ld = Math.sqrt(jd * jd + kd * kd);
var md = id.centro;
if (ld < 1e-6) { var nd = Math.max(id.comprimento / 2, 0.05); return [[c(md.x - nd), c(md.z - nd), c(md.x + nd), c(md.z + nd)], [c(md.x - nd), c(md.z + nd), c(md.x + nd), c(md.z - nd)]]; }
jd /= ld; kd /= ld;
var od = Math.max(id.comprimento / 2, 0.06), pd = Math.max(od * 0.8, 0.05), qd = -kd, rd = jd;
var sd = [md.x - jd * od + qd * pd, md.z - kd * od + rd * pd], td = [md.x - jd * od - qd * pd, md.z - kd * od - rd * pd];
var ud = [md.x + jd * od + qd * pd, md.z + kd * od + rd * pd], vd = [md.x + jd * od - qd * pd, md.z + kd * od - rd * pd];
function wd(xd, yd) { return [c(xd[0]), c(xd[1]), c(yd[0]), c(yd[1])]; }
return [wd(sd, td), wd(sd, vd), wd(td, ud), wd(ud, vd)];
}
function cd(id, jd, kd) {
var ld = L(jd), md = o[kd] || {};
if (id === "trecho") return ld === "eletrica" ? "Conduites" : (ld === "bandeja" ? "Bandejas de cabos" : (ld === "ar" ? (md.flexivel ? "Dutos flexíveis" : "Dutos") : (md.flexivel ? "Tubulação flexível" : "Tubulação")));
if (id === "conexao") return ld === "eletrica" ? "Conexões do conduite" : (ld === "bandeja" ? "Conexões da bandeja de cabos" : (ld === "ar" ? "Conexões de duto" : "Conexões de tubo"));
if (id === "acessorio") return "Acessórios do tubo";
return null;
}
function dd(id, jd) {
var kd = ib(id, jd), ld = Pc(id, jd, kd), md = {}, nd = [];
gc(id, jd).forEach(function (sd) { md[sd.id] = sd; });
function od(sd) { var td = md[sd]; return td ? { codigo: td.codigo || "", situacao: td.codigo ? "ok" : "pendente", motivo: td.motivo || "", unidade: td.unidade, quantidade: td.quantidade } : { codigo: "", situacao: "—", motivo: "", unidade: "", quantidade: null }; }
function pd(sd) { var td = ld.de(sd); return td ? td.codigo + " " + td.nome : ""; }
function qd(sd) { var td = od(sd.id), ud = [":bucha", ":bucha2"].map(function (xd) { return md[sd.id + xd]; }).filter(Boolean); if (!ud.length) return td;
var vd = [md[sd.id]].concat(ud).filter(Boolean), wd = vd.filter(function (xd) { return !xd.codigo; });
return { codigo: vd.map(function (xd) { return xd.codigo || (xd.referenciaMercado ? "ref. de mercado" : "pendente"); }).join(" + "), situacao: wd.length ? "pendente" : "ok", motivo: wd.map(function (xd) { return xd.motivo || ""; }).join("; "), unidade: td.unidade, quantidade: td.quantidade }; }
kd.trechos.forEach(function (sd) {
var td = o[sd.material] || {}, ud = od(sd.id);
nd.push({ id: sd.id, categoria: cd("trecho", sd.sistema, sd.material), tipo: td.nome, sistema: i[sd.sistema].nome, nomeSistema: pd(sd.id), tamanho: _c(sd),
comprimento: R(sd), quantidade: ud.quantidade, unidade: ud.unidade, codigo: ud.codigo, situacao: ud.situacao, motivo: ud.motivo });
});
kd.conexoes.forEach(function (sd) {
var td = qd(sd);
nd.push({ id: sd.id, categoria: cd("conexao", sd.sistema, sd.material), tipo: sd.nome, sistema: i[sd.sistema].nome, nomeSistema: pd(f(sd.ramos)[0]), tamanho: sd.dn + (sd.dn2 ? " × " + sd.dn2 : ""),
comprimento: null, quantidade: 1, unidade: "un", codigo: td.codigo, situacao: td.situacao, motivo: td.motivo });
});
f(kd.acessorios).forEach(function (sd) {
var td = od(sd.id), ud = ic[sd.acessorio].variantes[sd.variante];
nd.push({ id: sd.id, categoria: "Acessórios do tubo", tipo: sd.nome + " — " + ud.rot, sistema: i[sd.sistema].nome, nomeSistema: pd(sd.trecho || sd.novoId), tamanho: "DN " + sd.dn,
comprimento: sd.comprimento, quantidade: 1, unidade: "un", codigo: td.codigo, situacao: td.situacao, motivo: td.motivo });
});
kd.pecas.forEach(function (sd) {
var td = od(sd.id), ud = t[sd.peca];
nd.push({ id: sd.id, categoria: ud.sistemas[0] === "eletrica" ? "Dispositivos elétricos" : "Peças hidrossanitárias", tipo: ud.nome + (sd.nome ? " " + sd.nome : ""), sistema: i[sd.sistema].nome, nomeSistema: "", tamanho: sd.dn,
comprimento: null, quantidade: 1, unidade: "un", codigo: td.codigo, situacao: td.situacao, motivo: td.motivo });
});
Gc(id, jd).forEach(function (sd) {
var td = oc[sd.item.peca];
if (sd.item.composicoes) {
sd.item.composicoes.forEach(function (vd) {
var wd = vd.status === "ok", xd = vd.unidadeQto || "un", yd = vd.qtd != null ? vd.qtd : 1;
nd.push({ id: sd.id, categoria: td.categoria, tipo: vd.rotulo || (sd.av && sd.av.tipo ? sd.av.tipo.nome : td.nome), sistema: "Elétrica", nomeSistema: "", tamanho: sd.item.dn,
comprimento: xd === "m" ? yd : null, quantidade: vd.aDefinir ? null : yd, unidade: xd, codigo: wd ? vd.codigo : "", situacao: wd ? "ok" : "pendente", motivo: wd ? "" : (vd.motivo || "") });
});
return;
}
var ud = od(sd.id);
nd.push({ id: sd.id, categoria: td.categoria, tipo: (sd.av && sd.av.tipo ? sd.av.tipo.nome : td.nome), sistema: "Elétrica", nomeSistema: "", tamanho: sd.item.dn,
comprimento: null, quantidade: 1, unidade: "un", codigo: ud.codigo, situacao: ud.situacao, motivo: ud.motivo });
});
var rd = ["Tubulação", "Tubulação flexível", "Conexões de tubo", "Acessórios do tubo", "Peças hidrossanitárias", "Conduites", "Conexões do conduite", "Bandejas de cabos", "Conexões da bandeja de cabos", "Dispositivos elétricos", "Luminárias", "Equipamento elétrico", "Dutos", "Dutos flexíveis", "Conexões de duto"];
nd.sort(function (sd, td) { return (rd.indexOf(sd.categoria) - rd.indexOf(td.categoria)) || (sd.nomeSistema < td.nomeSistema ? -1 : (sd.nomeSistema > td.nomeSistema ? 1 : 0)); });
return { linhas: nd, sistemas: ld.lista, colunas: ["Categoria", "Tipo", "Sistema", "Nome do sistema", "Tamanho", "Comprimento (m)", "Quantidade", "Unidade", "Código SINAPI", "Situação"] };
}
var ed = { agua: "tubo", esgoto: "tubo", ventilacao: "tubo", pluvial: "tubo", eletrica: "eletroduto", bandeja: "bandeja" };
var fd = { tubo: "conexao_tubo", eletroduto: "conexao_eletroduto", bandeja: "conexao_bandeja" };
function gd(id, jd) {
var kd = id && id.instalacoes; if (!kd || !(f(kd.trechos).length || f(kd.acessorios).length)) return [];
var ld = qb(id, jd), md = Pc(id, jd, ld), nd = {}, od = [];
gc(id, jd, ld).forEach(function (qd) { nd[qd.id] = qd; });
function pd(qd, rd, sd) {
var td = i[rd] || {}, ud = md.de(sd), vd = nd[qd] || {};
return { id: qd, sistemaNome: td.nome || "", sistemaAbrev: td.abrev || "", nomeSistema: ud ? ud.nome : "", codigoSistema: ud ? ud.codigo : "",
trechoSistema: ud ? sd : null, codigo: vd.codigo || "", situacao: vd.codigo ? "ok" : "pendente", motivo: vd.motivo || "", rotuloSinapi: vd.rotulo || "" };
}
ld.trechos.forEach(function (qd) {
var rd = ed[L(qd.sistema)]; if (!rd) return;
var sd = o[qd.material] || {}, td = pd(qd.id, qd.sistema, qd.id), ud = (p[L(qd.sistema)] || {})[qd.aplicacao];
td._mep = { tipoId: "mep:" + qd.material + (sd.secao === "retangular" ? "" : ":" + qd.dn), tipoNome: sd.nome + " " + _c(qd), familia: rd === "tubo" ? "Tipos de tubos" : (rd === "eletroduto" ? "Eletroduto" : "Eletrocalha") };
td.comprimento = R(qd); td.comprimentoH = qd.comprimentoH; td.desnivel = qd.desnivel; td.inclinacao = qd.inclinacao;
td.elevIni = qd.p1.y; td.elevFim = qd.p2.y; td.dn = sd.secao === "retangular" ? null : qd.dn; td.tamanho = _c(qd);
td.largura = sd.secao === "retangular" ? qd.larg : null; td.altura = sd.secao === "retangular" ? qd.alt : null;
td.material = sd.nome || qd.material; td.segmento = (sd.nome || qd.material) + (sd.norma ? " — " + sd.norma : ""); td.aplicacao = ud || qd.aplicacao || "";
td.avisos = qd.avisos.slice();
od.push({ id: String(qd.id), categoria: rd, el: td });
});
ld.conexoes.forEach(function (qd) {
var rd = ed[L(qd.sistema)]; if (!rd) return;
var sd = pd(qd.id, qd.sistema, f(qd.ramos)[0]);
sd._mep = { tipoId: "mep:" + qd.tipo + ":" + qd.material, tipoNome: qd.nome, familia: qd.nome };
sd.dn = qd.dn; sd.tamanho = qd.dn + (qd.dn2 ? " × " + qd.dn2 : ""); sd.angulo = /^(joelho|curva)90/.test(qd.tipo) ? 90 : (/^(joelho|curva)45/.test(qd.tipo) ? 45 : null);
sd.tipoConexao = qd.nome; sd.ramos = f(qd.ramos).join(", "); sd.elevIni = qd.y; sd.avisos = [];
od.push({ id: String(qd.id), categoria: fd[rd], el: sd });
});
f(ld.acessorios).forEach(function (qd) {
var rd = pd(qd.id, qd.sistema, qd.trecho != null ? qd.trecho : qd.novoId), sd = ic[qd.acessorio].variantes[qd.variante];
rd._mep = { tipoId: qd.famId + "|" + qd.variante, tipoNome: sd.rot, familia: qd.nome };
rd.dn = qd.dn; rd.tamanho = "DN " + qd.dn; rd.faceAFace = qd.comprimento; rd.variante = sd.rot; rd.elevIni = qd.centro.y; rd.avisos = qd.avisos.slice();
rd.trechos = [qd.trecho, qd.novoId].filter(function (td) { return td != null; }).join(" | ");
od.push({ id: String(qd.id), categoria: "acessorio_tubo", el: rd });
});
return od;
}
var hd = {
VERSAO: 1, COR_REFERENCIA: l, COR_PERFIL: k, normRef: $,
CABO_1KV: S, SISTEMAS: i, MATERIAIS: o, APLICACOES: p, PECAS: t, ALTURAS_CAIXA: u,
COR_CAIXA_ELETRICA: j, NOMES_CONEXAO: w, TOL: D, TOL_CONECTOR: H, PERTO_ESPERA: Rc,
conexaoNoCatalogo: Da, CRUZETA_DN: Ma, joelhoOrcado: Ja, inclinacaoMinima: q, abaixoDaMinima: s, CASAS_INCLINACAO: r, geometria: K, tracar: V, aplicacaoAuto: M, alturaCaixa: v,
normTrecho: T, curvasDe: Q, compReal: R, normPeca: X, JUNTAS: rb, juntasDaPonta: sb, novoEstado: Y, aplicarOp: aa, fechar: ba, opValida: ca,
conectoresDe: fa, famDoPonto: da, cidDoPonto: ea, conectoresDoEstado: ra, idLivre: _, idsCitados: Z, volumesFamilias: ja, cortaVolume: ka, trocarDn: qa, declMinDn: ma, opDoTrecho: na, moverCota: oa, dividirTrecho: pa, tuboEmVolume: la, FACE_TOL: E, rede: ib, redeDesenho: pb, redeTela: qb, _redeMemo: jb, _caixa: xa, decidir: Oa, desvio: va, conferirPortas: Ga, conexaoNoCatalogo: Da,
ajustarViradas: db, limiteRebaixo: Yb, prolongadorDe: Zb, partesConexao: Ob, visitaDn: Ka, sinapiConexao: Rb, chaveSinapi: yb, chaveMat: Eb, moAnalogaDe: Gb, sinapiDe: Jb, idMercadoCurvaDe: Fb, rotuloItem: zb, nomeConexao: C,
quantidadeTrecho: Kb, qto: fc, servicosOrc: gc, planta: hc,
ACESSORIOS: ic, ACESSORIO_DA_FAM: lc, DISPOSITIVOS: oc, BITOLA_REF: nc, TIPOS_VERIF: Qc,
ACESSORIO_MIN: qc, ACESSORIO_MAX: rc, ACESSORIO_PADRAO: sc,
normAcessorio: wc, itemAcessorio: Ac, itemDispositivo: Dc, familiaMep: Ec, dispositivosDo: Gc,
PASSANTE_LAJE: Ub, passanteDe: Vb,
PECAS_LINHA: x, pecaLinhaExiste: B, embutidoNaParede: jc, varianteAuto: kc, refMercado: $b, itemPeca: dc, itemConexao: Sb,
pecasRegistro: gd, CAT_REGISTRO: ed,
sistemas: Pc, verificar: Yc, conectividade: Wc, esperaPermitida: Uc, paralelos: Zc, legenda: $c, tabelaPecas: dd, categoriaRevit: cd, simboloAcessorio: bd,
_grade: eb, ehOp: function (id) { return id === "trecho" || id === "peca" || id === "instAlterar" || id === "acessorio" || id === "instSistema" || id === "instPrumada" || id === "instOpcao" || id === "ligEletrica" || id === "instRef"; }
};
a.BimInst = hd;
if (typeof module !== "undefined" && module.exports) module.exports = hd;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
