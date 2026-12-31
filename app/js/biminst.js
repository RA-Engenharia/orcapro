/*RA:48540c70fd705953e78ca0ab4b252873:ec625badd39f82b7ea2e0bb584f2e5ec*/
(function (a) {
"use strict";
function b($c, ad) { var bd = Number($c); return isFinite(bd) ? bd : ad; }
function c($c) { return Math.round($c * 10000) / 10000; }
function d($c) { return Math.round($c * 100) / 100; }
function e($c) { return $c == null ? "" : String($c); }
function f($c) { return Array.isArray($c) ? $c : []; }
function g($c) { return JSON.parse(JSON.stringify($c)); }
function h($c, ad) {
if (a[$c]) return a[$c];
if (typeof require === "function") { try { return require(ad); } catch (bd) {} }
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
var $c = h("BimInstPadraoDados", "./biminstpadraodados.js"), ad = $c && $c.sistemas;
if (!ad) return;
Object.keys(ad).forEach(function (bd) {
if (!i[bd]) return;
var cd = i[bd].cor, dd = ad[bd].cor;
try {
Object.defineProperty(i[bd], "cor", { enumerable: true, configurable: true,
get: function () { return n() ? dd : cd; },
set: function (ed) { if (ed === dd) return; dd = ed; cd = ed; } });
} catch (ed) { i[bd].cor = dd; }
i[bd].linha = { pena: ad[bd].pena, mm: ad[bd].mm, padrao: ad[bd].padrao };
});
})();
(function () { var $c = h("HidCores", "./bimcoreshid.js"); if ($c) $c.aplicar(i); })();
var m = { t: -1e9, v: true };
function n() {
var $c = a.BimPrevia; if (!$c || typeof $c.hidro !== "function") return true;
var ad = Date.now(); if (ad - m.t < 250) return m.v;
var bd = true; try { bd = !!$c.hidro(); } catch (cd) { bd = true; }
m = { t: ad, v: bd };
return bd;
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
function q($c, ad) {
if ($c === "dreno") { var bd = h("HidNormas", "./hidnormas.js"), cd = null; try { cd = bd && bd.valor ? bd.valor("cl.dreno.inclinacao_minima") : null; } catch (dd) { cd = null; } return cd == null || !isFinite(Number(cd)) ? 0 : Number(cd); }
if ($c === "esgoto") return b(ad, 100) <= 75 ? 2 : 1;
if ($c === "pluvial") return 0.5;
return 0;
}
var r = 1;
function s($c, ad, bd, cd) {
if (bd == null || !isFinite(+bd)) return false;
var dd = q($c, ad); if (!(dd > 0)) return false;
var ed = Math.pow(10, cd == null ? r : cd);
return Math.round(+bd * ed + 1e-9) / ed < dd - 1e-9;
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
function v($c) {
var ad = b($c, 0.30), bd = "baixa", cd = Infinity;
Object.keys(u).forEach(function (dd) { var ed = Math.abs(u[dd] - ad); if (ed < cd) { cd = ed; bd = dd; } });
return bd;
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
function z($c, ad) {
var bd = h("HidPortas", "./biminstportas.js");
return typeof $c === "string" && !!y[ad] && !!bd && !!bd.info($c);
}
var A = { uniao: { pvc_soldavel: 1, cpvc: 1 }, te_inspecao: { pvc_esgoto: 1, pvc_serie_r: 1 } };
function B($c, ad, bd) {
if (!A[$c] || !A[$c][ad]) return false;
if ($c !== "te_inspecao") return true;
var cd = h("HidGeoDados", "./biminstgeodados.js"), dd = lb(), ed = e(bd);
if (cd && cd.conexoes && cd.conexoes[ad] && cd.conexoes[ad].te_inspecao && cd.conexoes[ad].te_inspecao[ed]) return true;
if (dd && dd.chaves && Object.keys(dd.chaves).some(function (gd) { var hd = gd.split("|"); return hd[0] === "te_inspecao" && hd[1] === ad && hd[3] === ed; })) return true;
var fd = a.HidPrecoMercado || null;
return !!(fd && fd.ref && ad === "pvc_esgoto" && fd.ref("te_inspecao_esgoto|" + ed));
}
function C($c, ad) {
if (ad === "eletrocalha") return { joelho90: "Curva 90° de eletrocalha", te: "Tê 90° de eletrocalha", reducao: "Redução de eletrocalha" }[$c] || (w[$c] || $c) + " de eletrocalha";
if (ad === "pvc_descarga") return { joelho90: "Joelho azul do tubo de descida com anéis", luva: "Luva de ligação com anel (espude)" }[$c] || (w[$c] || $c) + " do tubo de descarga";
if (/^elet_/.test(ad || "") && ($c === "joelho90" || $c === "joelho45")) return $c === "joelho90" ? "Curva 90°" : "Curva 135° (desvio de 45°)";
if ($c === "reducao" && (ad === "pvc_esgoto" || ad === "pvc_serie_r" || ad === "pvc_esgoto_enterrado")) return "Redução excêntrica";
return w[$c] || $c;
}
var D = 0.02;
var E = 0.01;
var F = 0.7;
var G = 1e-4;
var H = 0.03;
function I($c) { return $c && isFinite(Number($c.x)) && isFinite(Number($c.y)) && isFinite(Number($c.z)) ? { x: Number($c.x), y: Number($c.y), z: Number($c.z) } : null; }
function J($c, ad) { var bd = $c.x - ad.x, cd = $c.y - ad.y, dd = $c.z - ad.z; return Math.sqrt(bd * bd + cd * cd + dd * dd); }
function K($c, ad) {
var bd = ad.x - $c.x, cd = ad.y - $c.y, dd = ad.z - $c.z;
var ed = Math.sqrt(bd * bd + cd * cd + dd * dd), fd = Math.sqrt(bd * bd + dd * dd);
return { comprimento: ed, comprimentoH: fd, desnivel: $c.y - ad.y,
inclinacao: fd > 1e-6 ? ($c.y - ad.y) / fd * 100 : null,
vertical: ed > 0 && fd <= 0.05 * ed };
}
function L($c) { return (i[$c] || {}).grupo || ""; }
function M($c, ad) {
var bd = L($c);
if (bd === "agua") return ad ? "prumada" : "ramal";
if (bd === "esgoto") return ad ? "prumada" : "ramal";
if (bd === "ventilacao") return ad ? "prumada" : "ramal_ventilacao";
if (bd === "pluvial") return ad ? "prumada" : "ramal";
if (bd === "eletrica") return ad ? "parede" : "laje";
if (bd === "ar") return "ar";
if (bd === "incendio") return ad ? "prumada" : "ramal";
if (bd === "industrial") return ad ? "ramal" : "linha";
if (bd === "frigorigeno" || bd === "dreno") return ad ? "parede" : "forro";
if (bd === "bandeja") return "bandeja";
return "";
}
function N($c, ad, bd) {
var cd = bd.x - ad.x, dd = bd.y - ad.y, ed = bd.z - ad.z, fd = cd * cd + dd * dd + ed * ed;
var gd = fd > 0 ? ((b($c.x, 0) - ad.x) * cd + (b($c.y, 0) - ad.y) * dd + (b($c.z, 0) - ad.z) * ed) / fd : 0; gd = Math.max(0, Math.min(1, gd));
var hd = ad.x + cd * gd - b($c.x, 0), id = ad.y + dd * gd - b($c.y, 0), jd = ad.z + ed * gd - b($c.z, 0);
return Math.sqrt(hd * hd + id * id + jd * jd);
}
var O = { elet_corrugado: 1, elet_corrugado_ref: 1 };
function P($c) { var ad = /^(.*)-(\d+)(-p\d+)?$/.exec(String($c)); return ad ? { b: ad[1] + (ad[3] || ""), n: Number(ad[2]) } : null; }
function Q($c, ad) {
var bd = {}, cd = f($c).filter(function (pd) { return pd && pd.sistema === "eletrica" && O[pd.material] && pd.p1 && pd.p2; });
if (!cd.some(function (pd) { return b(pd.curvaDN, 0) > 0; })) return bd;
var dd = 0.02, ed = {}, fd = {}, gd = {}, hd = f(ad).filter(function (pd) { return pd && /^caixa_/.test(String(pd.peca)); });
function id(pd) { return Math.floor(pd / 0.05); }
function jd(pd, qd) { return Math.sqrt(Math.pow(pd.x - qd.x, 2) + Math.pow(pd.y - qd.y, 2) + Math.pow(pd.z - qd.z, 2)); }
cd.forEach(function (pd) { gd[pd.id] = pd; [pd.p1, pd.p2].forEach(function (qd, rd) { var sd = id(qd.x) + "," + id(qd.y) + "," + id(qd.z); (ed[sd] = ed[sd] || []).push({ t: pd, lado: rd, p: qd }); }); });
function kd(pd) { return hd.some(function (qd) { var rd = { x: b(qd.x, 0), y: b(qd.y, 0), z: b(qd.z, 0) }, sd = Math.sqrt(Math.pow(rd.x - pd.x, 2) + Math.pow(rd.z - pd.z, 2)); return /^caixa_4x/.test(String(qd.peca)) ? sd <= 0.07 && Math.abs(rd.y - pd.y) <= 0.12 : jd(rd, pd) <= 0.12; }); }
function ld(pd, qd) {
var rd = qd ? pd.p2 : pd.p1, sd = [], td, ud, vd, wd = P(pd.id);
for (td = -1; td <= 1; td++) for (ud = -1; ud <= 1; ud++) for (vd = -1; vd <= 1; vd++) f(ed[(id(rd.x) + td) + "," + (id(rd.y) + ud) + "," + (id(rd.z) + vd)]).forEach(function (xd) { if (xd.t !== pd && jd(xd.p, rd) <= dd) sd.push(xd); });
if (sd.length > 1) sd = sd.filter(function (xd) { var yd = P(xd.t.id); return wd && yd && yd.b === wd.b && Math.abs(yd.n - wd.n) === 1; });
return sd.length === 1 && b(sd[0].t.curvaDN, 0) > 0 && !kd(rd) ? sd[0] : null;
}
function md(pd, qd) { var rd = qd ? pd.p2 : pd.p1, sd = qd ? pd.p1 : pd.p2, td = jd(rd, sd) || 1; return [(sd.x - rd.x) / td, (sd.y - rd.y) / td, (sd.z - rd.z) / td]; }
cd.forEach(function (pd) {
if (!(b(pd.curvaDN, 0) > 0)) return;
fd[pd.id] = [0, 1].map(function (qd) {
var rd = ld(pd, qd); if (!rd) return null;
var sd = md(pd, qd), td = md(rd.t, rd.lado), ud = Math.PI - Math.acos(Math.max(-1, Math.min(1, sd[0] * td[0] + sd[1] * td[1] + sd[2] * td[2])));
return ud < 0.035 || ud > Math.PI - 0.17 ? null : { e: rd, del: ud };
});
});
function nd(pd, qd) { return Math.max(b(pd.curvaDN, 0) * b(pd.dn, 0), b(qd.e.t.curvaDN, 0) * b(qd.e.t.dn, 0)) / 1000; }
function od(pd, qd) {
var rd = jd(pd.p1, pd.p2), sd = fd[pd.id], td = sd && sd[qd ? 0 : 1]; if (!td) return Math.max(0.5 * rd, rd - 0.05);
return Math.max(0.48 * rd, 0.96 * rd - nd(pd, td) * Math.tan(td.del / 2));
}
Object.keys(fd).forEach(function (pd) {
var qd = fd[pd]; if (!qd[0] && !qd[1]) return;
var rd = gd[pd], sd = jd(rd.p1, rd.p2), td = { p1: null, p2: null, real: 0 };
qd.forEach(function (ud, vd) {
if (!ud) return;
var wd = ud.e.t, xd = nd(rd, ud), yd = Math.tan(ud.del / 2), zd = Math.min(xd * yd, od(rd, vd), od(wd, ud.e.lado)), Ad = zd / yd;
td[vd ? "p2" : "p1"] = { viz: wd.id, vizLado: ud.e.lado, R: Ad, Rmin: xd, tl: zd, del: ud.del };
sd -= zd - Ad * ud.del / 2;
});
td.real = c(sd); bd[pd] = td;
});
return bd;
}
function R($c) { return $c.comprimentoReal != null ? $c.comprimentoReal : $c.comprimento; }
var S = "Cabo unipolar 0,6/1 kV";
function T($c) {
var ad = I($c.p1), bd = I($c.p2), cd = i[$c.sistema];
if (!ad || !bd || !cd) return null;
var dd = cd.materiais.indexOf($c.material) >= 0 ? $c.material : cd.material, ed = o[dd];
var fd = K(ad, bd);
if (!(fd.comprimento > 0.005)) return null;
var gd = { id: $c.id, sistema: $c.sistema, material: dd, p1: ad, p2: bd };
if (ed.secao === "retangular") {
gd.larg = b($c.larg, ed.larg || 0.40); gd.alt = b($c.alt, ed.alt || 0.25);
if (!(gd.larg > 0.02) || !(gd.alt > 0.02)) return null;
gd.dn = 0;
if (ed.bitolas) { gd.bitola = ed.bitolas.indexOf(e($c.bitola)) >= 0 ? e($c.bitola) : ed.bitola; gd.iso = ed.isos.indexOf(e($c.iso)) >= 0 ? e($c.iso) : ed.iso; }
if (ed.larguras) gd.dn = Math.round(gd.larg * 1000);
} else {
var hd = b($c.dn, ed.dn);
if (!(hd > 0)) return null;
if (ed.tolDn) for (var id = 0; id < ed.dns.length; id++) if (Math.abs(ed.dns[id] - hd) <= ed.tolDn) { hd = ed.dns[id]; break; }
gd.dn = hd;
}
if (ed.pns) gd.pn = ed.pns.indexOf(e($c.pn)) >= 0 ? e($c.pn) : ed.pn;
if (ed.classes) gd.classe = ed.classes.indexOf(e($c.classe)) >= 0 ? e($c.classe) : ed.classe;
if (ed.isos && !ed.secao) gd.iso = ed.isos.indexOf(e($c.iso)) >= 0 ? e($c.iso) : ed.iso;
if ($c.sistema === "eletrica" && $c.cabo === S) gd.cabo = S;
if ($c.sistema === "eletrica" && O[dd] && b($c.curvaDN, 0) > 0) gd.curvaDN = Math.min(20, b($c.curvaDN, 0));
if ($c.serie != null && $c.serie !== "") gd.serie = e($c.serie);
if ($c.linha === "liquido" || $c.linha === "succao") gd.linha = $c.linha;
if ($c.continua === "p1" || $c.continua === "p2" || $c.continua === "ambos") gd.continua = $c.continua;
if ($c.isolamento === true && $c.sistema === "agua_quente") gd.isolamento = true;
if ($c.aparente === true) gd.aparente = true;
if (Array.isArray($c.passantes) && $c.passantes.length) {
var jd = $c.passantes.filter(function (qd) { return qd && qd.laje != null && qd.laje !== "" && isFinite(b(qd.x, NaN)) && isFinite(b(qd.z, NaN)); }).slice(0, 12)
.map(function (qd) { return { laje: e(qd.laje).slice(0, 80), x: c(b(qd.x, 0)), y: c(b(qd.y, 0)), z: c(b(qd.z, 0)) }; })
.filter(function (qd) { return gd.p1 && gd.p2 && N(qd, gd.p1, gd.p2) <= b(gd.dn, 0) / 2000 + D; });
if (jd.length) gd.passantes = jd;
}
if ($c.tomada != null && $c.tomada !== "" && gd.continua) gd.tomada = e($c.tomada).slice(0, 120);
if (gd.continua && $c.predio != null && $c.predio !== "") gd.predio = e($c.predio).slice(0, 120);
if (gd.continua && $c.piscLinha != null && $c.piscLinha !== "") gd.piscLinha = e($c.piscLinha).slice(0, 120);
if (gd.continua && $c.saidaLivre != null && $c.saidaLivre !== "") gd.saidaLivre = e($c.saidaLivre).slice(0, 120);
if ($c.bar != null && $c.bar !== "" && $c.barParte) { gd.bar = e($c.bar).slice(0, 120); gd.barParte = e($c.barParte).slice(0, 40); }
if (ib[$c.juntaIni]) gd.juntaIni = $c.juntaIni;
if ($c.excentrica === "inferior" || $c.excentrica === "superior") gd.excentrica = $c.excentrica;
if (ib[$c.juntaFim]) gd.juntaFim = $c.juntaFim;
if ($c.emenda === "luva" || $c.emenda === "bolsa") gd.emenda = $c.emenda;
if ($c.partidoIni === true) gd.partidoIni = true;
if ($c.partidoFim === true) gd.partidoFim = true;
if ($c.juntaMotivo) gd.juntaMotivo = e($c.juntaMotivo).slice(0, 200);
["pecaIni", "pecaFim"].forEach(function (qd) { var rd = x[$c[qd]]; if (rd && rd.indexOf(cd.grupo) >= 0) gd[qd] = $c[qd]; else if (!rd && z($c[qd], cd.grupo)) gd[qd] = $c[qd]; });
if ($c.transpLado && isFinite(Number($c.transpLado.x)) && isFinite(Number($c.transpLado.z))) { var kd = Number($c.transpLado.x), ld = Number($c.transpLado.z), md = Number($c.transpLado.y) || 0, nd = Math.sqrt(kd * kd + md * md + ld * ld); if (nd > 0.5) { gd.transpLado = { x: kd / nd, z: ld / nd }; if (md) gd.transpLado.y = md / nd; } }
W($c, gd);
if (cd.grupo === "esgoto" && ($c.redeParte === "coletor" || $c.redeParte === "saida")) gd.redeParte = $c.redeParte;
var od = p[cd.grupo] || {};
gd.aplicacaoAuto = !($c.aplicacao && od[$c.aplicacao]);
gd.aplicacao = gd.aplicacaoAuto ? M($c.sistema, fd.vertical) : $c.aplicacao;
if (ed.aplicacaoUnica) { gd.aplicacao = ed.aplicacaoUnica; gd.aplicacaoAuto = true; }
gd.comprimento = c(fd.comprimento); gd.comprimentoH = c(fd.comprimentoH); gd.desnivel = c(fd.desnivel);
gd.inclinacao = fd.inclinacao == null ? null : c(fd.inclinacao); gd.vertical = fd.vertical;
gd.diametro = ed.secao === "retangular" ? 0 : gd.dn / 1000;
gd.avisos = [];
if ($c.dnPendente) gd.avisos.push("DN pendente: o catálogo/dimensionamento não deu o diâmetro; usado o padrão do material (DN " + gd.dn + "), conferir");
if (ed.larguras && (ed.larguras.indexOf(gd.dn) < 0 || ed.alturas.indexOf(Math.round(gd.alt * 1000)) < 0)) gd.avisos.push("eletrocalha " + Math.round(gd.larg * 1000) + " × " + Math.round(gd.alt * 1000) + " mm fora das medidas da SINAPI (largura " + ed.larguras.join(", ") + " mm; altura " + ed.alturas.join(", ") + " mm): pendente");
if (!ed.secao && ed.dns.indexOf(gd.dn) < 0) gd.avisos.push("DN " + gd.dn + " não é bitola comercial de " + ed.nome + " (" + ed.dns.join(", ") + ")");
if (cd.gravidade && !fd.vertical) {
var pd = q($c.sistema, gd.dn);
if (gd.inclinacao < -1e-6) gd.avisos.push("o trecho SOBE no sentido do escoamento (" + U(-gd.inclinacao) + "): esgoto e pluvial descem de p1 para p2");
else if (s($c.sistema, gd.dn, gd.inclinacao)) gd.avisos.push("inclinação " + U(gd.inclinacao) + " abaixo da mínima de " + U(pd) + " (" + ($c.sistema === "esgoto" ? "NBR 8160" : ($c.sistema === "dreno" ? "norma do dreno de condensado (HidNormas)" : "NBR 10844")) + ")");
}
return gd;
}
function U($c) { return String(d($c)).replace(".", ",") + "%"; }
function V($c, ad) {
ad = ad || {};
var bd = b(ad.cotaInicial, 0), cd = b(ad.inclinacao, 0) / 100, dd = [], ed = [], fd = 0;
f($c).forEach(function (gd, hd) {
var id = { x: b(gd.x, 0), z: b(gd.z, 0), y: bd };
if (hd > 0) {
var jd = dd[hd - 1], kd = Math.sqrt((id.x - jd.x) * (id.x - jd.x) + (id.z - jd.z) * (id.z - jd.z));
bd = jd.y - cd * kd; id.y = c(bd);
var ld = Math.sqrt(kd * kd + (jd.y - id.y) * (jd.y - id.y));
ed.push({ p1: jd, p2: id, comprimento: c(ld), comprimentoH: c(kd), desnivel: c(jd.y - id.y) });
fd += ld;
} else id.y = c(bd);
dd.push(id);
});
return { pontos: dd, trechos: ed, cotaInicial: c(b(ad.cotaInicial, 0)), cotaSaida: dd.length ? dd[dd.length - 1].y : c(b(ad.cotaInicial, 0)),
desnivel: dd.length ? c(dd[0].y - dd[dd.length - 1].y) : 0, comprimento: c(fd) };
}
function W($c, ad) {
if ($c.nome) ad.nome = e($c.nome).slice(0, 40);
if ($c.comentarios) ad.comentarios = e($c.comentarios).slice(0, 300);
if ($c.faseCriada) ad.faseCriada = e($c.faseCriada).slice(0, 40);
if ($c.faseDemolida && $c.faseDemolida !== "Nenhum") ad.faseDemolida = e($c.faseDemolida).slice(0, 40);
if ($c.nivelId != null && $c.nivelId !== "") ad.nivelId = e($c.nivelId).slice(0, 80);
}
function X($c) {
var ad = t[$c.peca]; if (!ad) return null;
var bd = b($c.x, NaN), cd = b($c.y, NaN), dd = b($c.z, NaN);
if (!isFinite(bd) || !isFinite(cd) || !isFinite(dd)) return null;
var ed = ad.sistemas.indexOf($c.sistema) >= 0 ? $c.sistema : ad.sistemas[0];
var fd = ad.materiais ? (ad.materiais.indexOf($c.material) >= 0 ? $c.material : ad.material) : ad.material;
var gd = ad.dns.indexOf(e($c.dn)) >= 0 ? e($c.dn) : ad.dn;
var hd = { id: $c.id, peca: $c.peca, sistema: ed, material: fd, dn: gd, x: bd, y: cd, z: dd, rotY: b($c.rotY, 0) };
if ($c.saidaGirada === true) hd.saidaGirada = true;
if ($c.peca === "espera_maquina" && $c.aquecimento === true) hd.aquecimento = true;
if (b($c.rebaixo, 0) > 0) { var id = Pb($c); if (id > 0) hd.rebaixo = c(Math.min(b($c.rebaixo, 0), id)); }
if ($c.peca === "extintor" && e($c.capacidade)) hd.capacidade = e($c.capacidade).slice(0, 40);
if (ad.sistemas[0] === "eletrica") {
hd.alturaPiso = b($c.alturaPiso, null);
hd.aplicacao = $c.peca === "caixa_octogonal" ? ($c.aplicacao === "forro" ? "forro" : "laje") : v(hd.alturaPiso);
} else hd.aplicacao = ed;
var jd = ad.captura, kd = ad.forma === "cil" ? (ad.prof || 0) : 0.06;
if (ad.profVariavel && isFinite(b($c.prof, NaN)) && b($c.prof, 0) > 0) kd = b($c.prof, kd);
if (ad.profVariavel) hd.prof = c(kd);
if (ad.tipos) {
hd.tipoCaixa = ad.tipos[$c.tipoCaixa] ? $c.tipoCaixa : "alvenaria";
var ld = hd.tipoCaixa === "pvc300" || hd.tipoCaixa === "tigre";
hd.tampa = ld ? "pvc" : ($c.tampa === "ferro" ? "ferro" : "concreto");
hd.dn = ld ? "300" : "600";
}
W($c, hd);
hd.hub = { x: bd, z: dd, yTop: cd + (ad.forma === "caixa" ? 0.06 : 0.02), yBot: cd - kd - 0.02, r: jd };
return hd;
}
function Y() { return { trechos: {}, ordemT: [], pecas: {}, ordemP: [], acessorios: {}, ordemAc: [], nomesSis: {} }; }
function Z($c, ad) {
var bd = {}, cd = ($c && $c.instalacoes) || {};
[cd.trechos, cd.pecas, cd.acessorios, $c && $c.familias, $c && $c.caixas].forEach(function (dd) { f(dd).forEach(function (ed) { if (ed && ed.id != null) bd[String(ed.id)] = 1; }); });
f($c && $c.identificadores).forEach(function (dd) { if (!dd) return; if (dd.alvo != null) bd[String(dd.alvo)] = 1; f(dd.cadeia).forEach(function (ed) { bd[String(ed)] = 1; }); });
Object.keys(cd.nomesPrumada || {}).forEach(function (dd) { bd[dd] = 1; });
Object.keys(cd.nomesPrumadaIds || {}).forEach(function (dd) { f(cd.nomesPrumadaIds[dd]).forEach(function (ed) { bd[String(ed)] = 1; }); });
Object.keys(cd.nomesSistema || {}).forEach(function (dd) { bd[dd] = 1; });
(function dd(ed) { f(ed).forEach(function (fd) {
if (!fd) return;
if (fd.id != null) bd[String(fd.id)] = 1;
if (fd.novoId != null) bd[String(fd.novoId)] = 1;
if (fd.alvos && typeof fd.alvos === "object") Object.keys(fd.alvos).forEach(function (gd) { bd[gd] = 1; });
if (Array.isArray(fd.ops)) dd(fd.ops);
}); })(ad);
return bd;
}
function _($c, ad, bd) {
bd = bd || {}; var cd = bd.sufixo == null ? "-e" : String(bd.sufixo), dd = bd.usados || {}, ed = Z($c, bd.ops), fd = 100000;
for (var gd = 1; gd < fd; gd++) { var hd = String(ad) + cd + gd; if (!dd[hd] && !ed[hd]) { dd[hd] = 1; return hd; } }
var id = String(ad) + cd + Date.now().toString(36); dd[id] = 1; return id;
}
function $($c) {
if (!$c || $c.id == null || !Array.isArray($c.pts) || $c.pts.length < 2) return null;
var ad = [];
for (var bd = 0; bd < $c.pts.length; bd++) {
var cd = $c.pts[bd];
if (!cd || typeof cd.x !== "number" || typeof cd.y !== "number" || typeof cd.z !== "number" || !isFinite(cd.x) || !isFinite(cd.y) || !isFinite(cd.z)) return null;
ad.push({ x: c(cd.x), y: kc(cd.y), z: c(cd.z) });
}
var dd = { id: $c.id, pts: ad };
var ed = e($c.nome).trim().slice(0, 60); if (ed) dd.nome = ed;
if ($c.perfil && typeof $c.perfil === "object") { dd.perfil = {}; ["dn", "decl", "prof", "terreno", "ele"].forEach(function (fd) { var gd = $c.perfil[fd]; if (typeof gd === "number" && isFinite(gd)) dd.perfil[fd] = gd; }); }
return dd;
}
function aa($c, ad) {
if (!$c || !ad || !ad.op) return false;
if (!$c.acessorios) { $c.acessorios = {}; $c.ordemAc = []; $c.nomesSis = {}; }
if (ad.op === "instRef") {
var bd = $(ad); if (!bd) return false;
if (!$c.referencias) { $c.referencias = {}; $c.ordemR = []; }
if ($c.trechos[ad.id] || $c.pecas[ad.id]) return false;
$c.referencias[ad.id] = bd;
if ($c.ordemR.indexOf(ad.id) < 0) $c.ordemR.push(ad.id);
return true;
}
if (ad.op === "apagar" && ad.id != null && $c.referencias && $c.referencias[ad.id]) { delete $c.referencias[ad.id]; $c.ordemR.splice($c.ordemR.indexOf(ad.id), 1); return true; }
if (ad.op === "acessorio") return oc($c, ad);
if (ad.op === "ligEletrica" && ad.id != null) {
if (!$c.ligacoes) { $c.ligacoes = {}; $c.ordemLig = []; }
$c.ligacoes[ad.id] = g(ad);
if ($c.ordemLig.indexOf(ad.id) < 0) $c.ordemLig.push(ad.id);
return true;
}
if (ad.op === "apagar" && ad.id != null && $c.ligacoes && $c.ligacoes[ad.id]) { delete $c.ligacoes[ad.id]; $c.ordemLig.splice($c.ordemLig.indexOf(ad.id), 1); return true; }
if (ad.op === "instOpcao" && ad.id === "partirNasConexoes") { if (!$c.opcoes) $c.opcoes = {}; if (ad.valor === false) $c.opcoes.partirNasConexoes = false; else delete $c.opcoes.partirNasConexoes; return true; }
if (ad.op === "instSistema" && ad.id != null) {
if (!$c.trechos[ad.id]) return false;
var cd = e(ad.nome).trim().slice(0, 60);
if (cd) $c.nomesSis[ad.id] = cd; else delete $c.nomesSis[ad.id];
return true;
}
if (ad.op === "instPrumada" && ad.id != null) {
var dd = e(ad.nome).trim().slice(0, 60);
if (!$c.trechos[ad.id]) {
if (!dd && $c.nomesPrum && $c.nomesPrum[ad.id] != null) { delete $c.nomesPrum[ad.id]; if ($c.nomesPrumIds) delete $c.nomesPrumIds[ad.id]; return true; }
return false;
}
if (!$c.nomesPrum) $c.nomesPrum = {};
if (dd) {
$c.nomesPrum[ad.id] = dd;
var ed = f(ad.ids).map(e).filter(function (rd) { return rd && rd.length <= 80; }).slice(0, 500);
if (ed.length) { if (!$c.nomesPrumIds) $c.nomesPrumIds = {}; $c.nomesPrumIds[ad.id] = ed; } else if ($c.nomesPrumIds) delete $c.nomesPrumIds[ad.id];
} else { delete $c.nomesPrum[ad.id]; if ($c.nomesPrumIds) delete $c.nomesPrumIds[ad.id]; }
return true;
}
if ($c.acessorios[ad.id] && ad.id != null) {
if (ad.op === "instAlterar") {
var fd = g($c.acessorios[ad.id]);
if (ad.tipoId !== undefined) fd.tipoId = e(ad.tipoId);
if (ad.dn !== undefined && isFinite(Number(ad.dn)) && Number(ad.dn) > 0) fd.dn = Number(ad.dn);
if (ad.dy !== undefined && isFinite(Number(ad.dy)) && fd.centro) fd.centro = { x: fd.centro.x, y: Math.round((fd.centro.y + Number(ad.dy)) * 1e6) / 1e6, z: fd.centro.z };
if (ad.giro !== undefined) { var gd = ((b(ad.giro, 0) % 360) + 360) % 360; if (gd) fd.giro = gd; else delete fd.giro; }
if (!nc(fd)) return false;
$c.acessorios[ad.id] = fd; return true;
}
if (ad.op === "apagar") return pc($c, ad.id);
return false;
}
if (ad.op === "trecho" && ad.id != null) {
var hd = T(ad); if (!hd) return false;
if ($c.pecas[ad.id]) return false;
$c.trechos[ad.id] = g(ad);
if ($c.ordemT.indexOf(ad.id) < 0) $c.ordemT.push(ad.id);
return true;
}
if (ad.op === "peca" && ad.id != null) {
if (!X(ad) || $c.trechos[ad.id]) return false;
$c.pecas[ad.id] = g(ad);
if ($c.ordemP.indexOf(ad.id) < 0) $c.ordemP.push(ad.id);
return true;
}
if (ad.op === "instAlterar" && ad.id != null) {
var id = $c.trechos[ad.id] || $c.pecas[ad.id]; if (!id) return false;
var jd = g(id);
["sistema", "material", "dn", "aplicacao", "pn", "classe", "iso", "larg", "alt", "bitola", "serie", "peca", "alturaPiso", "rotY", "saidaGirada", "rebaixo", "aquecimento", "continua", "juntaIni", "juntaFim", "juntaMotivo", "emenda", "excentrica", "comentarios", "nome", "faseCriada", "faseDemolida", "pecaIni", "pecaFim", "partidoIni", "partidoFim", "tipoCaixa", "tampa", "prof", "nivelId", "cabo", "curvaDN"].forEach(function (rd) { if (ad[rd] !== undefined) jd[rd] = ad[rd]; });
if (ad.cabo === "") delete jd.cabo;
if (ad.curvaDN === "") delete jd.curvaDN;
if (ad.nivelId === "" || ad.nivelId === null) delete jd.nivelId;
if (ad.continua === "") delete jd.continua;
if (ad.pecaIni === "") delete jd.pecaIni;
if (ad.pecaFim === "") delete jd.pecaFim;
if (ad.aplicacao === "") delete jd.aplicacao;
if ($c.trechos[ad.id]) { if (!T(jd)) return false; $c.trechos[ad.id] = jd; }
else { if (!X(jd)) return false; $c.pecas[ad.id] = jd; }
return true;
}
if (ad.op === "mover" && ad.id != null) {
var kd = b(ad.cx, NaN), ld = b(ad.cz, NaN); if (!isFinite(kd) || !isFinite(ld)) return false;
if ($c.trechos[ad.id]) {
var md = $c.trechos[ad.id], nd = (md.p1.x + md.p2.x) / 2, od = (md.p1.z + md.p2.z) / 2, pd = kd - nd, qd = ld - od;
md.p1 = { x: c(md.p1.x + pd), y: md.p1.y, z: c(md.p1.z + qd) }; md.p2 = { x: c(md.p2.x + pd), y: md.p2.y, z: c(md.p2.z + qd) };
return true;
}
if ($c.pecas[ad.id]) { $c.pecas[ad.id].x = c(kd); $c.pecas[ad.id].z = c(ld); return true; }
return false;
}
if (ad.op === "apagar" && ad.id != null) {
if ($c.trechos[ad.id]) {
f($c.ordemAc).slice().forEach(function (rd) { var sd = $c.acessorios[rd]; if (sd && (String(sd.trecho) === String(ad.id) || (sd.novoId != null && String(sd.novoId) === String(ad.id)))) { delete $c.acessorios[rd]; $c.ordemAc.splice($c.ordemAc.indexOf(rd), 1); } });
delete $c.trechos[ad.id]; $c.ordemT.splice($c.ordemT.indexOf(ad.id), 1); return true;
}
if ($c.pecas[ad.id]) { delete $c.pecas[ad.id]; $c.ordemP.splice($c.ordemP.indexOf(ad.id), 1); return true; }
return false;
}
return false;
}
function ba($c) {
if (!$c) return { trechos: [], pecas: [] };
var ad = {
trechos: $c.ordemT.map(function (gd) { return T($c.trechos[gd]); }).filter(Boolean),
pecas: $c.ordemP.map(function (gd) { return X($c.pecas[gd]); }).filter(Boolean)
};
var bd = Q(ad.trechos, ad.pecas);
ad.trechos.forEach(function (gd) { if (bd[gd.id]) gd.comprimentoReal = bd[gd.id].real; });
var cd = f($c.ordemAc).map(function (gd) { return nc($c.acessorios[gd]); }).filter(Boolean);
if (cd.length) ad.acessorios = cd;
if ($c.nomesSis && Object.keys($c.nomesSis).length) ad.nomesSistema = g($c.nomesSis);
if ($c.nomesPrum) {
var dd = function (gd) { if ($c.trechos[gd]) return true; var hd = $c.nomesPrumIds && $c.nomesPrumIds[gd]; return !!(hd && hd.some(function (id) { return $c.trechos[id]; })); };
var ed = Object.keys($c.nomesPrum).filter(dd);
if (ed.length) {
ad.nomesPrumada = {}; ed.forEach(function (gd) { ad.nomesPrumada[gd] = $c.nomesPrum[gd]; });
var fd = ed.filter(function (gd) { return $c.nomesPrumIds && $c.nomesPrumIds[gd]; });
if (fd.length) { ad.nomesPrumadaIds = {}; fd.forEach(function (gd) { ad.nomesPrumadaIds[gd] = $c.nomesPrumIds[gd].slice(); }); }
}
}
if ($c.opcoes && Object.keys($c.opcoes).length) ad.opcoes = g($c.opcoes);
if ($c.ordemR && $c.ordemR.length) ad.referencias = $c.ordemR.map(function (gd) { return $($c.referencias[gd]); }).filter(Boolean);
if ($c.ordemLig && $c.ordemLig.length) ad.ligacoes = $c.ordemLig.map(function (gd) { var hd = g($c.ligacoes[gd]); delete hd.op; return hd; });
return ad;
}
function ca($c) {
if (!$c) return false;
function ad(cd) { return typeof cd === "number" && isFinite(cd); }
function bd(cd) { return !!cd && ad(cd.x) && ad(cd.y) && ad(cd.z); }
if ($c.op === "trecho") return $c.id != null && !!i[$c.sistema] && bd($c.p1) && bd($c.p2) && ($c.dn == null || ad($c.dn));
if ($c.op === "peca") return $c.id != null && !!t[$c.peca] && ad($c.x) && ad($c.y) && ad($c.z);
if ($c.op === "instAlterar") return $c.id != null;
if ($c.op === "acessorio") return $c.id != null && typeof $c.famId === "string" && !!cc[$c.famId] && ad($c.x) && ad($c.y) && ad($c.z) &&
($c.trecho == null ? true : $c.novoId != null) && ($c.comprimento == null || ad($c.comprimento)) && ($c.giro == null || ad($c.giro));
if ($c.op === "instSistema") return $c.id != null && typeof $c.nome === "string";
if ($c.op === "instPrumada") return $c.id != null && typeof $c.nome === "string";
if ($c.op === "instOpcao") return $c.id === "partirNasConexoes" && typeof $c.valor === "boolean";
if ($c.op === "ligEletrica") return $c.id != null && typeof $c.amb === "string" && Array.isArray($c.comandos);
if ($c.op === "instRef") return $c.id != null && Array.isArray($c.pts) && $c.pts.length >= 2 && $c.pts.length <= 500 && $c.pts.every(bd);
return false;
}
function da($c) { return /^(?:[^:]|::)*/.exec(e($c))[0]; }
function ea($c) { return e($c).slice(da($c).length + 1); }
function fa($c, ad) {
var bd = [];
if (!$c) return bd;
var cd = b(ad && ad.rotY, 0), dd = Math.cos(cd), ed = Math.sin(cd), fd = $c.caixa;
var gd = fd && isFinite(fd.z0) && isFinite(fd.z1) && fd.z1 - fd.z0 > E * 2;
if (gd && f($c.conectores).some(function (id) { return id && Math.abs(b(id.z, 0) - fd.z1) <= E; })) gd = false;
var hd = gd && $c.faceParede != null && isFinite(Number($c.faceParede)) ? Number($c.faceParede) : (fd ? fd.z0 : 0);
f($c.conectores).forEach(function (id, jd) {
if (!id || !i[id.sistema]) return;
var kd = b(id.x, 0), ld = b(id.y, 0), md = b(id.z, 0);
var nd = { id: (ad && ad.id != null ? ad.id : "") + ":" + (id.id || ("c" + jd)), famInst: ad ? ad.id : null, nome: e(id.nome) || i[id.sistema].nome,
sistema: id.sistema, dn: b(id.dn, 0),
x: c(b(ad && ad.x, 0) + kd * dd + md * ed), y: c(b(ad && ad.y, 0) + ld), z: c(b(ad && ad.z, 0) - kd * ed + md * dd) };
if (gd && Math.abs(md - hd) <= E) nd.parede = { x: c(-ed), z: c(-dd), d: c(Math.max(0, md - hd)) };
if (id.papel) nd.papel = e(id.papel);
if (id.porta) nd.porta = e(id.porta);
if (id.opcional === true) nd.opcional = true;
if (id.bidirecional === true || id.bidirecional === false) nd.bidirecional = id.bidirecional;
if (id.rosca) nd.rosca = e(id.rosca);
if (id.roscaFemea === true) nd.roscaFemea = true;
if (id.solda) nd.solda = e(id.solda);
if (id.cabe != null) { nd.cabe = id.cabe ? 1 : 0; nd.pecaCabe = id.pecaCabe === 0 ? 0 : 1; }
if (id.dir && typeof id.dir === "object") { var od = b(id.dir.x, 0), pd = b(id.dir.y, 0), qd = b(id.dir.z, 0); nd.dirTubo = { x: c(od * dd + qd * ed), y: c(pd), z: c(-od * ed + qd * dd) }; }
nd.rotY = cd;
bd.push(nd);
});
return bd;
}
var ga = { fn: null, m: null, t: 0 };
function ha($c, ad) {
var bd = Date.now();
if (ga.fn !== $c || !ga.m || bd - ga.t > 60000) { ga.fn = $c; ga.m = {}; }
ga.t = bd;
var cd = String(ad.famId) + "|" + String(ad.tipoId) + "|" + JSON.stringify(ad.inst === undefined ? null : ad.inst);
if (Object.prototype.hasOwnProperty.call(ga.m, cd)) return ga.m[cd];
return (ga.m[cd] = $c(ad.famId, ad.tipoId, ad.inst));
}
var ia = { "ra-caixa-dagua": 1, "hid-caixa-dagua": 1, "hid-reservatorio-tanque": 1 };
function ja($c, ad) {
var bd = [];
f($c && $c.familias).forEach(function (cd) {
var dd = typeof ad === "function" ? ha(ad, cd) : null, ed = dd && (dd.caixaObstaculo || dd.caixa);
if (!ed || ![ed.x0, ed.x1, ed.y0, ed.y1, ed.z0, ed.z1].every(isFinite) || ed.y1 <= D) return;
var fd = b(cd.rotY, 0), gd = Math.cos(fd), hd = Math.sin(fd), id = (ed.x0 + ed.x1) / 2, jd = (ed.z0 + ed.z1) / 2;
var kd = (dd && dd.valores) || {}, ld = ia[cd.famId] ? Math.max(b(kd.Diametro, 0), b(kd.Diametro_corpo, 0)) : 0;
bd.push({ raio: ld > 0 ? c(ld / 2 + 0.02) : 0, ru: c(-id), rw: c(-jd), id: cd.id, famId: cd.famId, cx: c(b(cd.x, 0) + id * gd + jd * hd), cz: c(b(cd.z, 0) - id * hd + jd * gd), ux: gd, uz: -hd,
hl: c((ed.x1 - ed.x0) / 2), hw: c((ed.z1 - ed.z0) / 2), y0: c(b(cd.y, 0) + ed.y0), y1: c(b(cd.y, 0) + ed.y1) });
});
return bd;
}
function ka($c, ad, bd, cd) {
var dd = b(cd, 0), ed = 0, fd = 1;
function gd(Ad) { var Bd = Ad.x - $c.cx, Cd = Ad.z - $c.cz; return { u: Bd * $c.ux + Cd * $c.uz, w: -Bd * $c.uz + Cd * $c.ux, y: Ad.y }; }
var hd = gd(ad), id = gd(bd), jd = [["u", -$c.hl + dd, $c.hl - dd], ["w", -$c.hw + dd, $c.hw - dd], ["y", $c.y0 + dd, $c.y1 - dd]];
for (var kd = 0; kd < 3; kd++) {
var ld = jd[kd][0], md = jd[kd][1], nd = jd[kd][2], od = hd[ld], pd = id[ld] - od;
if (!(nd > md)) return false;
if (Math.abs(pd) < 1e-12) { if (od <= md || od >= nd) return false; continue; }
var qd = (md - od) / pd, rd = (nd - od) / pd; if (qd > rd) { var sd = qd; qd = rd; rd = sd; }
if (qd > ed) ed = qd; if (rd < fd) fd = rd; if (ed >= fd) return false;
}
if ($c.raio > 0) {
var td = hd.u + (id.u - hd.u) * ed - b($c.ru, 0), ud = hd.w + (id.w - hd.w) * ed - b($c.rw, 0), vd = (id.u - hd.u) * (fd - ed), wd = (id.w - hd.w) * (fd - ed), xd = vd * vd + wd * wd;
var ld = xd > 1e-12 ? Math.max(0, Math.min(1, -(td * vd + ud * wd) / xd)) : 0, yd = td + vd * ld, zd = ud + wd * ld;
return Math.sqrt(yd * yd + zd * zd) < $c.raio - dd;
}
return true;
}
function la($c, ad, bd, cd, dd, ed) {
var fd = b(ed, 0.002), gd = Math.max(0, b(cd, 0)), hd = { x: ad.x, y: ad.y, z: ad.z }, id = { x: bd.x, y: bd.y, z: bd.z };
var jd = J(hd, id); if (!(jd > 1e-9)) return false;
function kd(qd) { return f(dd).some(function (rd) { return J(rd, qd) <= H; }); }
var ld = { x: (id.x - hd.x) / jd, y: (id.y - hd.y) / jd, z: (id.z - hd.z) / jd }, md = kd(hd) ? gd + fd : 0, nd = kd(id) ? gd + fd : 0;
if (md + nd >= jd) return false;
var od = { x: hd.x + ld.x * md, y: hd.y + ld.y * md, z: hd.z + ld.z * md }, pd = { x: id.x - ld.x * nd, y: id.y - ld.y * nd, z: id.z - ld.z * nd };
return ka($c, od, pd, fd - gd);
}
function ma($c, ad) {
var bd = q($c, ad);
if ($c !== "esgoto") return bd;
var cd = h("HidNormas", "./hidnormas.js");
try {
var dd = cd && cd.tabela ? cd.tabela("es.declividade_minima") : null;
var ed = dd && dd.linhas ? dd.linhas.filter(function (fd) { return fd.dn_max === "*" || Number(fd.dn_max) >= ad; })
.sort(function (fd, gd) { return (fd.dn_max === "*" ? Infinity : Number(fd.dn_max)) - (gd.dn_max === "*" ? Infinity : Number(gd.dn_max)); })[0] : null;
if (ed && isFinite(Number(ed.declividade_pct))) bd = Math.max(bd, Number(ed.declividade_pct));
} catch (fd) {}
return bd;
}
function na($c) {
var ad = { op: "trecho", id: $c.id, sistema: $c.sistema, material: $c.material, dn: $c.dn, p1: { x: $c.p1.x, y: $c.p1.y, z: $c.p1.z }, p2: { x: $c.p2.x, y: $c.p2.y, z: $c.p2.z } };
["pn", "classe", "iso", "serie", "linha", "continua", "larg", "alt", "bitola", "pecaIni", "pecaFim", "nivelId", "cabo", "curvaDN"].forEach(function (bd) { if ($c[bd] != null && $c[bd] !== "") ad[bd] = $c[bd]; });
if ($c.transpLado) { ad.transpLado = { x: $c.transpLado.x, z: $c.transpLado.z }; if ($c.transpLado.y) ad.transpLado.y = $c.transpLado.y; }
if (!$c.aplicacaoAuto && $c.aplicacao) ad.aplicacao = $c.aplicacao;
return ad;
}
function oa($c, ad, bd, cd) {
var dd = ($c && $c.instalacoes) || { trechos: [] }, ed = f(dd.trechos).filter(function (id) { return id.id === ad; })[0];
if (!ed || (bd !== "p1" && bd !== "p2") || !isFinite(Number(cd))) return { ok: false, erro: "Trecho ou cota inválida.", ops: [] };
var fd = ed[bd], gd = [];
f(dd.trechos).forEach(function (id) {
if (id.sistema !== ed.sistema) return;
var jd = null;
["p1", "p2"].forEach(function (kd) { if (J(id[kd], fd) <= D) { jd = jd || na(id); jd[kd] = { x: id[kd].x, y: c(Number(cd)), z: id[kd].z }; } });
if (jd) gd.push(jd);
});
var hd = gd.filter(function (id) { return !T(id); });
if (hd.length) return { ok: false, erro: "A cota nova deixa o trecho " + hd[0].id + " sem comprimento.", ops: [] };
return { ok: true, ops: gd };
}
function pa($c, ad, bd) {
var cd = f($c && $c.instalacoes && $c.instalacoes.trechos).filter(function (id) { return id.id === ad; })[0]; if (!cd || !bd) return [];
var dd = Math.pow(cd.p2.x - cd.p1.x, 2) + Math.pow(cd.p2.y - cd.p1.y, 2) + Math.pow(cd.p2.z - cd.p1.z, 2); if (!(dd > 0)) return [];
var ed = ((bd.x - cd.p1.x) * (cd.p2.x - cd.p1.x) + (bd.y - cd.p1.y) * (cd.p2.y - cd.p1.y) + (bd.z - cd.p1.z) * (cd.p2.z - cd.p1.z)) / dd;
if (!(ed > 0.001 && ed < 0.999)) return [];
var fd = { x: c(cd.p1.x + (cd.p2.x - cd.p1.x) * ed), y: c(cd.p1.y + (cd.p2.y - cd.p1.y) * ed), z: c(cd.p1.z + (cd.p2.z - cd.p1.z) * ed) };
var gd = na(cd), hd = na(cd); gd.p2 = fd; hd.p1 = fd; hd.id = ad + "b";
delete gd.continua; delete hd.continua;
delete gd.pecaFim; delete hd.pecaIni;
if (cd.continua === "p1" || cd.continua === "ambos") gd.continua = "p1";
if (cd.continua === "p2" || cd.continua === "ambos") hd.continua = "p2";
return [gd, hd];
}
function qa($c, ad, bd, cd) {
var dd = b(cd, NaN);
if (!(dd > 0)) return { ok: false, erro: "DN inválido.", ops: [], avisos: [] };
var ed = ($c && $c.instalacoes) || { trechos: [] }, fd = {}, gd = [], hd = [];
f(ed.trechos).forEach(function (rd) { fd[rd.id] = rd; });
var id = null;
f(bd).forEach(function (rd) {
rd = e(rd).replace(/^edit:/, "");
if (fd[rd]) { if (gd.indexOf(rd) < 0) gd.push(rd); return; }
if (!id) id = eb($c, ad);
var sd = id.conexoes.filter(function (td) { return td.id === rd; })[0];
if (sd) f(sd.ramos).forEach(function (td) { if (fd[td] && gd.indexOf(td) < 0) gd.push(td); });
});
if (!gd.length) return { ok: false, erro: "Nada para trocar: selecione um tubo ou uma conexão.", ops: [], avisos: [] };
for (var jd = 0; jd < gd.length; jd++) {
var kd = fd[gd[jd]], ld = o[kd.material];
if (!ld || ld.secao) return { ok: false, erro: "O trecho " + kd.id + " não tem diâmetro (seção retangular).", ops: [], avisos: [] };
if (f(ld.dns).length && ld.dns.indexOf(dd) < 0) return { ok: false, erro: "DN " + dd + " não existe em " + ld.nome + " (" + ld.dns.join(", ") + "): nada foi trocado.", ops: [], avisos: [] };
}
var md = {}; f(ed.trechos).forEach(function (rd) { md[rd.id] = { t: rd, p1: { x: rd.p1.x, y: rd.p1.y, z: rd.p1.z }, p2: { x: rd.p2.x, y: rd.p2.y, z: rd.p2.z }, mudou: false, dn: rd.dn }; });
gd.forEach(function (rd) { md[rd].dn = dd; });
function nd(rd, sd) { return J(rd, sd) <= D; }
function od(rd) { return Math.sqrt(Math.pow(rd.p2.x - rd.p1.x, 2) + Math.pow(rd.p2.z - rd.p1.z, 2)) > D; }
function pd(rd, sd, td, ud, vd) {
var wd = c(rd.x) + "," + c(rd.y) + "," + c(rd.z); if (ud[wd]) return; ud[wd] = 1;
var xd = { x: rd.x, y: rd.y, z: rd.z };
Object.keys(md).forEach(function (yd) {
var zd = md[yd]; if (zd.t.sistema !== td || yd === vd) return;
if (!od(zd)) {
var Ad = zd.p1.y >= zd.p2.y ? "p1" : "p2";
if (nd(zd[Ad], xd)) { zd[Ad].y = c(zd[Ad].y - sd); zd.mudou = true; }
return;
}
if (nd(zd.p1, xd)) {
zd.p1.y = c(zd.p1.y - sd); var Bd = { x: zd.p2.x, y: zd.p2.y, z: zd.p2.z }; zd.p2.y = c(zd.p2.y - sd); zd.mudou = true;
pd(Bd, sd, td, ud, null);
} else if (nd(zd.p2, xd)) { zd.p2.y = c(zd.p2.y - sd); zd.mudou = true; }
});
}
gd.forEach(function (rd) {
var sd = md[rd], td = sd.t, ud = i[td.sistema]; if (!ud || !ud.gravidade || !od(sd)) return;
var vd = Math.sqrt(Math.pow(sd.p2.x - sd.p1.x, 2) + Math.pow(sd.p2.z - sd.p1.z, 2)), wd = ma(td.sistema, dd), xd = sd.p1.y - sd.p2.y, yd = wd / 100 * vd;
if (xd >= yd - 1e-6) return;
var zd = Math.ceil((yd - xd) * 10000 - 1e-6) / 10000, Ad = { x: sd.p2.x, y: sd.p2.y, z: sd.p2.z };
pd(Ad, zd, td.sistema, {}, rd);
sd.p2.y = c(sd.p2.y - zd); sd.mudou = true;
hd.push("trecho " + td.id + ": a inclinação mínima do DN " + dd + " é " + String(wd).replace(".", ",") + "% — a ponta de jusante e o que vem depois desceram " + String(Math.round(zd * 1000) / 10).replace(".", ",") + " cm");
});
var qd = [];
Object.keys(md).forEach(function (rd) {
var sd = md[rd];
if (sd.mudou) { var td = na(sd.t); td.dn = sd.dn; td.p1 = sd.p1; td.p2 = sd.p2; qd.push(td); }
else if (gd.indexOf(rd) >= 0 && sd.t.dn !== dd) qd.push({ op: "instAlterar", id: rd, dn: dd });
});
if (!qd.length) hd.push("o DN já era " + dd + ": nada a trocar");
return { ok: true, ops: qd, avisos: hd, trechos: gd };
}
function ra($c, ad) {
var bd = [];
f($c && $c.familias).forEach(function (cd) {
var dd = typeof ad === "function" ? ha(ad, cd) : null;
if (!dd || !f(dd.conectores).length) return;
fa(dd, cd).forEach(function (ed) { bd.push(ed); });
});
return bd;
}
function sa($c, ad) { var bd = ad.x - $c.x, cd = ad.y - $c.y, dd = ad.z - $c.z, ed = Math.sqrt(bd * bd + cd * cd + dd * dd) || 1; return { x: bd / ed, y: cd / ed, z: dd / ed }; }
function ta($c, ad) { return $c.x * ad.x + $c.y * ad.y + $c.z * ad.z; }
function ua($c) { return Math.acos(Math.max(-1, Math.min(1, $c))) * 180 / Math.PI; }
function va($c, ad) { return ua(-ta($c, ad)); }
var wa = { x: 0, y: 0, z: 0 }, xa = { ligada: true };
function ya($c, ad, bd) {
var cd = bd.x - ad.x, dd = bd.y - ad.y, ed = bd.z - ad.z, fd = cd * cd + dd * dd + ed * ed; if (!(fd > 0)) return null;
var gd = (($c.x - ad.x) * cd + ($c.y - ad.y) * dd + ($c.z - ad.z) * ed) / fd, hd = Math.sqrt(fd);
if (gd * hd <= D || (1 - gd) * hd <= D) return null;
wa.x = ad.x + cd * gd; wa.y = ad.y + dd * gd; wa.z = ad.z + ed * gd;
return J(wa, $c);
}
function za($c, ad, bd) {
var cd = D * 2;
return ($c.x < ad.x - cd && $c.x < bd.x - cd) || ($c.x > ad.x + cd && $c.x > bd.x + cd) || ($c.z < ad.z - cd && $c.z < bd.z - cd) || ($c.z > ad.z + cd && $c.z > bd.z + cd) ||
($c.y < ad.y - cd && $c.y < bd.y - cd) || ($c.y > ad.y + cd && $c.y > bd.y + cd);
}
function Aa($c, ad, bd) {
if (bd !== "agua_fria" && bd !== "agua_quente") return false;
var cd = b((t[ad.peca] || {}).h, 0); return cd > 0 && $c.y < ad.y - cd - b(ad.rebaixo, 0) - 0.05;
}
function Ba($c, ad) {
var bd = $c.x - ad.x, cd = $c.z - ad.z;
return Math.sqrt(bd * bd + cd * cd) <= ad.r + 1e-9 && $c.y <= ad.yTop + 1e-9 && $c.y >= ad.yBot - 1e-9;
}
var Ca = { "pvc_esgoto|150": 553.6, "pvc_esgoto|200": 607.1, "pvc_serie_r|100": 0 };
function Da($c, ad, bd) {
var cd = h("HidGeoDados", "./biminstgeodados.js"), dd = e(bd);
if (!cd) return false;
if (ad === "juncao_dupla" && dd.indexOf("x") < 0 && Da($c, ad, dd + "x" + dd)) return true;
return ["conexoes", "conexoesBrutas"].some(function (ed) { var fd = cd[ed] && cd[ed][$c]; return !!(fd && fd[ad] && fd[ad][dd]); }) ||
f(cd.semCota).some(function (ed) { return !!ed && ed.material === $c && ed.tipo === ad && e(ed.dn) === dd; });
}
function Ea($c) { var ad = h("HidGeoDados", "./biminstgeodados.js"); return !(ad && ad.conexoes && ad.conexoes[$c] && ad.conexoes[$c].te); }
function Fa($c) { return $c && $c.length === 3 ? { x: +$c[0], y: +$c[1], z: +$c[2] } : $c; }
function Ga($c) {
var ad = h("HidPortas", "./biminstportas.js"), bd = [];
if (!ad || !$c || !$c.tipo || !ad.info($c.tipo)) return { ok: true, itens: bd, semDados: true };
var cd = ad.info($c.tipo), dd = cd.portas, ed = C($c.tipo, $c.material), fd = f($c.ramos);
var gd = dd.filter(function (ld) { return ld.papel !== "tampa" && (ld.papel !== "ponto" || $c.conector); });
var hd = gd.map(function (ld) { return ld.id; }).join(", ");
var id = fd.length + ($c.conector ? 1 : 0);
if (id !== gd.length) bd.push({ tipo: "contagem", texto: ed + ": o nó tem " + id + " bocas ligadas, mas a peça tem " + gd.length + " que ligam tubo (portas " + hd + ")" });
if (cd.naoDeduzir) bd.push({ tipo: "invertida", texto: ed + ": ramal contra o fluxo — uso só em ventilação, nunca deduzida automaticamente; confira" });
if (dd.length === 2 && fd.length === 2 && fd[0].dir && fd[1].dir) {
var jd = ad.deflexao($c.tipo), kd = va(Fa(fd[0].dir), Fa(fd[1].dir));
if (jd > 1 && Math.abs(kd - jd) > 10) bd.push({ tipo: "deflexao", texto: ed + ": o desvio medido no nó é " + Math.round(kd) + "°, mas a deflexão entre as portas " + dd[0].id + " e " + dd[1].id + " da peça é " + Math.round(jd) + "°" });
}
return { ok: !bd.length, itens: bd };
}
function Ha($c, ad) {
var bd = h("HidTransp", "./biminsttransp.js"); if (!bd) return null;
var cd = $c.filter(function (gd) { return gd.pecaLinha === "curva_transposicao"; }); if (!cd.length) cd = $c;
var dd = Math.round(Math.max.apply(null, cd.map(function (gd) { return gd.dn || 0; }))), ed = (cd[0] || {}).material, fd = bd.regra(dd, ed);
if (!fd) return bd.DNS[ed] ? "a curva de transposição só existe para DN " + bd.DNS[ed].join("/") + " de " + o[ed].nome + "; este tubo é DN " + dd : "a curva de transposição só existe em PVC soldável e CPVC";
if (ad && !(ad.sistema === "agua_fria" || ad.sistema === "agua_quente")) return "só se cruza outro tubo de água";
if (ad && bd.deDe(ad) > fd.deMaxCruzado + 1e-6) return "o arco libera tubo de até DE " + fd.deMaxCruzado + " mm; o tubo cruzado é DN " + ad.dn;
return null;
}
function Ia($c, ad) {
var bd = L(ad), cd = o[($c[0] || {}).material] || {};
if (!y[bd] || cd.larguras || cd.flexivel) return null;
for (var dd = 0; dd < $c.length; dd++) { var ed = $c[dd].pecaLinha; if (ed && !x[ed] && z(ed, bd)) return ed; }
return null;
}
function Ja($c, ad, bd, cd, dd) {
if ($c !== "joelho90") return false;
try { var ed = Ab(Jb({ tipo: $c, material: ad, dn: bd, dn2: 0, sistema: cd, aplicacao: dd })); return !!ed && ed.status === "ok"; } catch (fd) { return false; }
}
function Ka($c, ad) {
var bd = f((o[$c] || {}).dns).map(Number).filter(function (dd) { return dd < ad; }).sort(function (dd, ed) { return ed - dd; });
for (var cd = 0; cd < bd.length; cd++) if (Da($c, "joelho90_visita", ad + "x" + bd[cd])) return bd[cd];
return 0;
}
function La($c, ad, bd, cd, dd) {
var ed = [], fd = Pa(ad, bd, cd, ed), gd = h("HidPortas", "./biminstportas.js");
var hd = ad.slice().sort(function (ud, vd) { return vd.dn - ud.dn; })[0], id = Math.round(hd.dn), jd = Math.round(Math.min.apply(null, ad.map(function (ud) { return ud.dn; })));
var kd = C($c, hd.material), ld = hd.material, md = $c === "curva_transposicao" ? Ha(ad, null) : null, nd = [];
var od = id === jd ? e(id) : id + "x" + jd, pd = $c === "joelho90_visita" && id === jd ? Ka(ld, id) : 0;
if (pd) od = id + "x" + pd;
var qd = Ga({ tipo: $c, material: ld, ramos: ad, conector: !!cd });
qd.itens.forEach(function (ud) {
if (ud.tipo === "invertida") nd.push(ud.texto);
else if (!md) {
if (ud.tipo === "deflexao") {
var vd = ad.length === 2 ? Math.round(va(Fa(ad[0].dir), Fa(ad[1].dir))) : null, wd = gd.deflexao($c);
md = kd + " não serve num nó de " + (vd == null ? "?" : vd) + "°: a peça muda a direção em " + Math.round(wd) + "°";
} else md = ud.texto;
}
});
var rd = (bd === "esgoto" || bd === "pluvial") && id === jd && Ja($c, ld, id, bd, hd.aplicacao);
if (!md && !rd && !Da(ld, $c, od)) md = kd + " DN " + od.replace("x", " × ") + " não existe no catálogo de " + ((o[ld] || {}).nome || ld);
if (md) {
ed.forEach(function (ud) { dd.push(ud); });
dd.push("conexão escolhida não aplicada — " + md + ". Ficou a conexão automática" + (fd.length ? " (" + C(fd[0].tipo, fd[0].material) + ")" : "") + "; use \"Voltar ao automático\" ou escolha outra peça");
return fd;
}
ed.forEach(function (ud) { if (/^transição de material/.test(ud)) dd.push(ud); });
nd.forEach(function (ud) { dd.push(ud); });
var sd = { tipo: $c, sistema: bd, material: ld, aplicacao: hd.aplicacao, dn: id, dn2: pd || (id === jd ? 0 : jd), forcada: true };
if ($c === "curva_transposicao") { var td = ad.filter(function (ud) { return ud.pecaLinha === $c && ud.transpLado; })[0]; if (td) sd.cima = [td.transpLado.x, td.transpLado.y || 0, td.transpLado.z]; }
return [sd];
}
var Ma = { pvc_soldavel: [25, 50] };
function Na($c, ad) {
var bd = null, cd = 999, dd, ed;
for (dd = 0; dd < 4; dd++) for (ed = dd + 1; ed < 4; ed++) { var fd = va($c[dd].dir, $c[ed].dir); if (fd < cd) { cd = fd; bd = [dd, ed]; } }
var gd = [0, 1, 2, 3].filter(function (qd) { return qd !== bd[0] && qd !== bd[1]; });
var hd = $c[bd[0]], id = $c[bd[1]], jd = $c[gd[0]], kd = $c[gd[1]];
if (cd > 15) return { ok: false, motivo: "sem um tubo principal reto" };
function ld(qd) { return ua(Math.abs(ta(qd.dir, hd.dir))); }
if (!(ld(jd) >= 25 && ld(jd) <= 65 && ld(kd) >= 25 && ld(kd) <= 65)) return { ok: false, motivo: "os ramais não chegam a 45° do tubo principal" };
function md(qd) { var rd = ta(qd.dir, hd.dir), sd = { x: qd.dir.x - hd.dir.x * rd, y: qd.dir.y - hd.dir.y * rd, z: qd.dir.z - hd.dir.z * rd }, td = Math.sqrt(ta(sd, sd)) || 1; return { x: sd.x / td, y: sd.y / td, z: sd.z / td }; }
if (ta(md(jd), md(kd)) > -0.7) return { ok: false, motivo: "os dois ramais não estão em lados opostos do tubo principal" };
if (ta(jd.dir, hd.dir) * ta(kd.dir, hd.dir) <= 0) return { ok: false, motivo: "os dois ramais vêm de sentidos contrários do tubo principal" };
if (ad === "esgoto" || ad === "pluvial") {
var nd = hd.dir.y - id.dir.y, od = Math.abs(nd) > G ? (nd < 0 ? hd : id) : (hd.jus && !id.jus ? hd : (id.jus && !hd.jus ? id : null));
if (od && ((!jd.jus && ta(jd.dir, od.dir) > 0) || (!kd.jus && ta(kd.dir, od.dir) > 0))) return { ok: false, motivo: "um ramal entra CONTRA o fluxo da linha principal" };
}
var pd = Math.round(hd.dn);
if ([id, jd, kd].some(function (qd) { return Math.abs(qd.dn - hd.dn) >= 0.5; }))
return { ok: false, motivo: "junção dupla com DN diferentes (" + [hd, id, jd, kd].map(function (qd) { return Math.round(qd.dn); }).join("/") + ") não existe no catálogo" };
if ([id, jd, kd].some(function (qd) { return qd.material !== hd.material; })) return { ok: false, motivo: "junção dupla com materiais diferentes" };
return { ok: true, dn: pd };
}
function Oa($c, ad, bd, cd) {
var dd = Ia($c, ad);
if (dd) return La(dd, $c, ad, bd, cd);
var ed = Pa($c, ad, bd, cd);
var fd = o[$c[0].material] || {};
if ($c.length >= 2 && ed.length && !fd.larguras && !fd.flexivel) {
var gd = ed.filter(function (id) { return id.tipo !== "reducao" && !id.extra; })[0] || ed[0];
var hd = cd.some(function (id) { return /^mudança de direção de/.test(id); });
Ga({ tipo: gd.tipo, material: gd.material, ramos: $c, conector: !!bd }).itens.forEach(function (id) {
if (id.tipo === "deflexao" && hd) return;
cd.push(id.texto);
});
}
return ed;
}
function Pa($c, ad, bd, cd) {
var dd = [];
var ed = $c[0].material, fd = o[ed] || {};
var gd = {}; $c.forEach(function (_d) { gd[_d.material] = 1; });
if (Object.keys(gd).length > 1) cd.push("transição de material no nó (" + Object.keys(gd).map(function (_d) { return o[_d] ? o[_d].nome : _d; }).join(" × ") + "): a peça de transição não é deduzida — orce à parte");
var hd = $c.slice().sort(function (_d, $d) { return $d.dn - _d.dn; })[0];
function id(_d, $d, ae, be) {
if (_d === "te_reducao" && ae && (ad === "esgoto" || ad === "pluvial" || ad === "ventilacao") && !Ea(hd.material) && Da(hd.material, "juncao_reducao", e($d) + "x" + e(ae))) _d = "juncao_reducao";
var ce = { tipo: _d, sistema: ad, material: hd.material, aplicacao: hd.aplicacao, dn: $d, dn2: ae || 0 };
if (be) Object.keys(be).forEach(function (le) { ce[le] = be[le]; });
if (_d === "reducao" && ae && !zb(hd.material)) {
var de = { peca: "reducao", sistema: ad, material: ce.material, aplicacao: ce.aplicacao, dn: $d, dn2: ae };
if (Ab(de).status !== "ok") {
var ee = f((o[ce.material] || {}).dns).filter(function (le) { return le < $d - 0.5 && le > ae + 0.5; }).sort(function (le, me) { return me - le; });
for (var fe = 0; fe < ee.length; fe++) {
var ge = ee[fe], he = { peca: "reducao", sistema: ad, material: ce.material, aplicacao: ce.aplicacao, dn: $d, dn2: ge }, ie = { peca: "reducao", sistema: ad, material: ce.material, aplicacao: ce.aplicacao, dn: ge, dn2: ae };
if (Ab(he).status === "ok" && Ab(ie).status === "ok") {
var je = {}, ke = {}; Object.keys(ce).forEach(function (le) { je[le] = ce[le]; ke[le] = ce[le]; });
je.dn2 = ge; ke.dn = ge; je.serie = ke.serie = $d + "x" + ge + "x" + ae;
dd.push(je); dd.push(ke); return;
}
}
}
}
dd.push(ce);
}
if (fd.larguras) return qc($c, ad, bd, cd, dd, id);
var jd = !!fd.flexivel;
var kd = $c.length;
if (kd === 1) {
if (bd) {
if (!jd && bd.dn > 0 && Math.abs(bd.dn - $c[0].dn) > 0.5) {
id("reducao", Math.max(bd.dn, $c[0].dn), Math.min(bd.dn, $c[0].dn));
}
}
return dd;
}
if (jd) {
if (kd >= 3) cd.push("derivação de " + (fd.nome || "tubo flexível") + " sem caixa: ponha uma caixa de passagem no ponto");
return dd;
}
if (kd === 2) {
var ld = $c[0], md = $c[1], nd = va(ld.dir, md.dir), od = Math.max(ld.dn, md.dn), pd = Math.min(ld.dn, md.dn);
if (nd < 10) {
var qd = [ld.pecaLinha, md.pecaLinha].filter(function (_d) { return x[_d] && x[_d].indexOf(L(ad)) >= 0; })[0];
if (qd && !B(qd, ed, od)) { cd.push(w[qd] + " DN " + od + " de " + (fd.nome || ed) + " não existe no catálogo dos fabricantes: ficou a luva (escolha outro DN ou outra peça)"); qd = null; }
if (qd && Math.abs(ld.dn - md.dn) < 0.5) { id(qd, od, 0, { forcada: true }); return dd; }
if (qd) cd.push(w[qd] + " pedida num nó com DN " + pd + " × " + od + ": a peça é de um DN só — ficou a redução (confira)");
if ((ad === "esgoto" || ad === "pluvial") && Math.abs(ld.dn - md.dn) >= 0.5) {
var rd = ld.dir.y - md.dir.y, sd = Math.abs(rd) > G ? (rd < 0 ? ld : md) : (ld.jus && !md.jus ? ld : (md.jus && !ld.jus ? md : null));
var td = sd ? (sd === ld ? md : ld) : null;
if (sd && td.dn > sd.dn + 0.5)
cd.push("o diâmetro diminui no sentido do escoamento (trecho " + td.trecho + " DN " + td.dn + " → trecho " + sd.trecho + " DN " + sd.dn + "): na rede de " + i[ad].nome.toLowerCase() + " o DN não pode reduzir a jusante — corrija");
}
if (ld.partido && md.partido && !ld.passante && !md.passante && Math.abs(ld.dn - md.dn) < 0.5 && ld.material === md.material) return dd;
if (Math.abs(ld.dn - md.dn) < 0.5) id("luva", od); else id("reducao", od, pd);
return dd;
}
var ud;
if (nd <= 67.5) ud = "joelho45"; else ud = "joelho90";
if (!((nd >= 35 && nd <= 55) || (nd >= 80 && nd <= 100))) cd.push("mudança de direção de " + Math.round(nd) + "°: fora de 45°/90° — conexão de " + (ud === "joelho45" ? "45°" : "90°") + " assumida, confira o traçado");
if (ud === "joelho90" && (ad === "esgoto" || ad === "pluvial") && !ld.vertical && !md.vertical)
cd.push("joelho de 90° no trecho horizontal de " + i[ad].nome.toLowerCase() + ": a NBR 8160 pede, no horizontal, peças de ângulo central até 45° — confira");
if (ud === "joelho90" && (ad === "esgoto" || ad === "pluvial") && !!ld.vertical !== !!md.vertical) {
if (!Da(hd.material, "curva90", od)) cd.push("curva de raio longo DN " + od + " não está no catálogo do material: ficou joelho 90°");
else {
var vd = h("HidGeo", "./biminstgeo.js"), wd = null; try { wd = vd && vd.cotasConexao ? vd.cotasConexao(hd.material, "curva90", od) : null; } catch (_d) { wd = null; }
var xd = wd && wd.z > 0 ? wd.z / 1000 : 0;
if (Ca[e(hd.material) + "|" + e(od)] != null) xd = Ca[e(hd.material) + "|" + e(od)] / 1000;
var yd = xd > 0 && [ld, md].filter(function (_d) { return isFinite(_d.comprimento) && _d.comprimento + 1e-6 < xd; })[0];
if (yd) cd.push("curva de raio longo DN " + od + " não cabe no trecho " + yd.trecho + " (" + Math.round(yd.comprimento * 100) + " cm < perna da curva " + Math.round(xd * 100) + " cm): ficou joelho 90°");
else ud = "curva90";
}
}
id(ud, od);
if (Math.abs(ld.dn - md.dn) >= 0.5) id("reducao", od, pd);
return dd;
}
if (kd === 3) {
var zd = null, Ad = 999;
for (var Bd = 0; Bd < 3; Bd++) for (var Cd = Bd + 1; Cd < 3; Cd++) { var Dd = va($c[Bd].dir, $c[Cd].dir); if (Dd < Ad) { Ad = Dd; zd = [Bd, Cd]; } }
var Ed = zd[0], Fd = zd[1], Gd = 3 - Ed - Fd, Hd = $c[Ed], Id = $c[Fd], Jd = $c[Gd];
if (Ad > 15) cd.push("nó de três trechos sem dois alinhados (o mais próximo desvia " + Math.round(Ad) + "°): tê assumido, confira o traçado");
var Kd = Math.max(Hd.dn, Id.dn);
if (Math.abs(Hd.dn - Id.dn) >= 0.5) id("reducao", Kd, Math.min(Hd.dn, Id.dn));
var Ld = Math.abs(ta(Jd.dir, Hd.dir)), Md = ua(Ld);
var Nd = ad === "esgoto" || ad === "pluvial" || ad === "ventilacao";
var Od = Nd && Md >= 25 && Md <= 65;
if (Od && (ad === "esgoto" || ad === "pluvial")) {
var Pd = Hd.dir.y - Id.dir.y, Qd = Math.abs(Pd) > G ? (Pd < 0 ? Hd : Id) : (Hd.jus && !Id.jus ? Hd : (Id.jus && !Hd.jus ? Id : null));
if (Qd && !Jd.jus && ta(Jd.dir, Qd.dir) > 0) {
cd.push("derivação de " + i[ad].nome.toLowerCase() + " (trecho " + Jd.trecho + ") entra CONTRA o fluxo da linha principal (a " + Math.round(180 - ua(Math.abs(ta(Jd.dir, Qd.dir)))) + "° do escoamento): a junção de 45° só liga a favor do fluxo (NBR 8160) — refaça a ligação no sentido do escoamento; nenhuma conexão foi deduzida");
return dd;
}
}
var Rd = !Nd && ad !== "eletrica" && Md >= 25 && Md <= 65;
if (Rd) { id("joelho45", Jd.dn, 0, { soQto: true, extra: true }); cd.push("derivação a " + Math.round(Md) + "° da linha de água: não existe tê a 45° — contados o tê de 90° e um joelho de 45° DN " + Jd.dn + "; para o 3D bater, refaça a saída a partir do meio do tubo (o traço põe o toco do tê)"); }
else if (!Nd && Md < 70) cd.push("derivação a " + Math.round(Md) + "° da linha: na água e na elétrica o tê é de 90° — confira");
var Sd = Jd.dn;
if (Sd > Kd + 0.5) { id(Od ? "juncao" : "te", Sd); id("reducao", Sd, Kd); }
else if (Sd < Kd - 0.5) {
if (Od) {
var Td = e(Kd) + "x" + e(Sd);
if (Da(hd.material, "juncao_reducao", Td)) id("juncao_reducao", Kd, Sd);
else { id("juncao", Kd, Sd); cd.push("junção de redução DN " + Kd + "x" + Sd + " não existe no catálogo: ficou a junção simples DN " + Kd + " (a redução do ramal NÃO é contada à parte — orce-a)"); }
} else {
var Ud = e(Kd) + "x" + e(Sd);
if (!Nd || Ea(hd.material)) id("te_reducao", Kd, Sd);
else if (Da(hd.material, "juncao_reducao", Ud)) { id("juncao_reducao", Kd, Sd); if (Hd.vertical || Id.vertical || !Od) cd.push("derivação de redução DN " + Kd + " × " + Sd + " no " + i[ad].nome.toLowerCase() + ": tê de redução não se usa — ligada com junção de redução 45° " + Kd + " × " + Sd + " do catálogo (refaça a derivação a 45° a favor do fluxo)"); }
else if (!Hd.vertical && !Id.vertical && Da(hd.material, "juncao_reducao", Ud)) { id("juncao_reducao", Kd, Sd); cd.push("tê de redução DN " + Kd + " × " + Sd + " não existe na ficha do fabricante: ligação feita com junção de redução " + Kd + " × " + Sd + " (a peça que existe)"); }
else if (Da(hd.material, "te", e(Kd)) && Da(hd.material, "reducao", Ud)) { id("te", Kd); id("reducao", Kd, Sd); cd.push("tê de redução DN " + Kd + " × " + Sd + " não existe na ficha do fabricante: tê DN " + Kd + " + redução " + Kd + " × " + Sd + " (peças que existem), com tubo entre elas"); }
else cd.push("tê de redução DN " + Kd + " × " + Sd + " não existe na ficha do fabricante e não há junção nem tê + redução que o substituam: nenhuma conexão foi deduzida — refaça a ligação com outro DN");
}
}
else id(Od ? "juncao" : "te", Kd);
return dd;
}
if (kd === 4) {
var Vd = ad === "esgoto" || ad === "pluvial" || ad === "ventilacao";
if (!Vd) {
var Wd = Math.round(hd.dn), Xd = Ma[hd.material] || [];
var Yd = $c.every(function (_d) { return Math.abs(_d.dn - hd.dn) < 0.5 && _d.material === hd.material; });
cd.push(Yd && Xd.indexOf(Wd) >= 0
? "nó com quatro trechos (cruzeta DN " + Wd + "): a SINAPI 06/2026 não tem composição de cruzeta — orce à parte ou desdobre em dois tês"
: "nó com quatro trechos: cruzeta de " + ((o[hd.material] || {}).nome || hd.material) + " DN " + Wd + " não existe no catálogo dos fabricantes" +
(Xd.length ? " (só DN " + Xd.join(" e ") + ", com as quatro bocas iguais)" : "") + " — desdobre em dois tês");
id("cruzeta", hd.dn);
return dd;
}
var Zd = Na($c, ad);
if (Zd.ok && Da(hd.material, "juncao_dupla", e(Zd.dn))) { id("juncao_dupla", Zd.dn); return dd; }
cd.push("nó com quatro trechos: " + (Zd.ok
? "junção dupla DN " + Zd.dn + " de " + ((o[hd.material] || {}).nome || hd.material) + " não existe no catálogo dos fabricantes"
: Zd.motivo) + " — não há cruzeta de " + i[ad].nome.toLowerCase() + " no catálogo: ligue cada ramal com a sua junção de 45°, uma adiante da outra");
id("cruzeta", hd.dn);
return dd;
}
cd.push("nó com " + kd + " trechos: desdobre a ligação — nenhuma conexão foi deduzida");
return dd;
}
var Qa = Math.SQRT1_2;
var Ra = { joelho_bucha: "Joelho 90° soldável com bucha de latão", luva_bucha: "Luva soldável com bucha de latão", adaptador: "Adaptador soldável curto com rosca", adaptador_caixa: "Adaptador soldável com flange para caixa d'água",
terminal_ventilacao: "Terminal de ventilação", transicao: "Peça de transição para rosca", joelho90_transicao: "Joelho 90° de transição para rosca" };
function Sa($c) {
var ad = 0; e($c).replace(/"/g, "").trim().split(/\s+/).forEach(function (bd) { var cd = bd.split("/"); ad += cd.length === 2 ? Number(cd[0]) / Number(cd[1]) : Number(cd[0]); });
return isFinite(ad) ? ad : 0;
}
var Ta = { "1/2": 15, "3/4": 20, "1": 25, "1 1/4": 32, "1 1/2": 40, "2": 50, "2 1/2": 65, "3": 80, "4": 100 };
function Ua($c) { return Ta[e($c).replace(/"/g, "").replace(/\s+/g, " ").trim()] || 0; }
function Va($c) {
var ad = h("HidFamilias", "./hidfamilias.js"), bd = ad && ad.porId ? ad.porId($c.famId) : null;
return "ponto de " + ((bd && bd.nome) || e($c.famId) || "aparelho") + " (" + e($c.famInst) + ") sem rosca padrão — peça de ligação a definir (nem a família nem a tabela RA declaram a bitola)";
}
function Wa($c, ad) {
var bd = h("HidGeoDados", "./biminstgeodados.js"), cd = {};
if (!bd) return [];
["conexoes", "conexoesBrutas"].forEach(function (dd) { var ed = bd[dd] && bd[dd][$c]; if (ed && ed[ad]) Object.keys(ed[ad]).forEach(function (fd) { cd[fd] = 1; }); });
f(bd.semCota).forEach(function (dd) { if (dd && dd.material === $c && dd.tipo === ad && dd.dn != null) cd[e(dd.dn)] = 1; });
return Object.keys(cd);
}
function Xa($c, ad, bd, cd) {
var dd = Wa($c, ad).filter(function (kd) { return kd.split("x")[0] === e(bd); });
if (!dd.length) return null;
var ed = e(bd) + "x" + e(cd);
if (cd != null && dd.indexOf(ed) >= 0) return { chave: ed, rosca: e(cd), exata: true };
var fd = Sa(cd), gd = function (kd) { return Sa(kd.split("x")[1]); };
var hd = dd.filter(function (kd) { return gd(kd) >= fd - 1e-9; }).sort(function (kd, ld) { return gd(kd) - gd(ld); }), id = dd.filter(function (kd) { return gd(kd) < fd - 1e-9; }).sort(function (kd, ld) { return gd(ld) - gd(kd); });
var jd = (hd.length ? hd : id)[0];
return { chave: jd, rosca: jd.split("x")[1] || "", exata: cd == null };
}
function Ya() { var $c = h("HidPecas", "./hidpecas.js"); return $c && $c.roscaPonto ? $c.roscaPonto() : null; }
function Za($c, ad) {
if (!$c || !ad) return null;
if ($c.familias && $c.familias[ad.famId]) return $c.familias[ad.famId];
var bd = h("HidFamilias", "./hidfamilias.js"), cd = bd && bd.porId ? bd.porId(ad.famId) : null, dd = cd ? f(cd.tipos).filter(function (gd) { return gd.id === ad.tipoId; })[0] : null, ed = dd ? e(dd.nome) : "";
var fd = null; f($c.porNomeDoTipo).forEach(function (gd) { if (!fd && new RegExp(gd.re, "i").test(ed)) fd = gd.aparelho; });
return fd;
}
var _a = { ppr: { reto: "transicao", curva: "joelho90_transicao" }, cpvc: { reto: "transicao", curva: "joelho90_transicao" } };
function $a($c, ad, bd) {
var cd = ad.material; if (cd !== "pvc_soldavel" && cd !== "ppr" && cd !== "cpvc") return null;
var dd = f(bd && bd.familias).filter(function (ud) { return String(ud.id) === String($c.famInst); })[0];
if (!dd || $c.origem === "acessorio" || !/^agua_/.test($c.sistema)) return null;
var ed = h("HidFamilias", "./hidfamilias.js"), fd = ed && ed.porId ? ed.porId(dd.famId) : null;
if (fd && fd.categoria === "acessorio_tubo") return null;
var gd = Ya(), hd = gd && gd.semPontoDeRosca ? f(gd.semPontoDeRosca.familias) : [];
if (hd.indexOf(dd.famId) >= 0) return null;
if (bb.test(dd.famId)) return null;
if ($c.solda) return $c.solda === cd ? null : { semTransicao: true, material: cd, dn: e(Math.round(b(ad.dn, 0))), avisos: [(/misturador/.test(dd.famId) ? "o corpo do misturador " : "a ponta de " + ((fd && fd.nome) || "aparelho") + " ") + dd.id + " é de " + ((o[$c.solda] || {}).nome || $c.solda) + ($c.solda === "ppr" ? " (solda por termofusão)" : " (junta soldável)") + " e o tubo que chega é de " + (o[cd] || {}).nome + (/misturador/.test(dd.famId) ? ": troque o misturador pelo de rosca ou o material do tubo" : ": use o adaptador entre os dois materiais ou troque o material do tubo")] };
var id = $c.rosca ? e($c.rosca) : null, jd = id ? "declarada pela família" : "", kd = null;
if (!id) {
kd = Za(gd, dd);
if (kd && gd.aparelhos && gd.aparelhos[kd]) { id = e(gd.aparelhos[kd].rosca); jd = "tabela RA (" + gd.aparelhos[kd].nome + "), " + e(gd.meta && gd.meta.fonte); }
}
if (!id) return { semRosca: true, famId: dd.famId };
var ld = $c.dirTubo ? [$c.dirTubo.x, $c.dirTubo.y, $c.dirTubo.z] : ($c.parede ? [$c.parede.x, 0, $c.parede.z] : [-Math.sin(b($c.rotY, 0)), 0, -Math.cos(b($c.rotY, 0))]);
var md = Math.abs(ld[0] * ad.dir.x + ld[1] * ad.dir.y + ld[2] * ad.dir.z), nd = md > Qa;
var od = [], pd = e(Math.round(b(ad.dn, 0)));
var qd = { material: cd, dn: pd, saida: [-ld[0], -ld[1], -ld[2]], paralelo: nd, avisos: od, rosca: id };
if (cd === "pvc_soldavel") {
qd.tipo = nd ? "luva_bucha" : "joelho_bucha";
if ($c.roscaFemea) qd.tipo = "adaptador";
var rd = Xa(cd, qd.tipo, pd, id);
if (rd) { qd.chave = rd.chave; qd.rosca = rd.rosca; if (!rd.exata) od.push("ponto de água: " + Ra[qd.tipo].toLowerCase() + " " + pd + " × " + id + "\" não existe no catálogo; usada a de mesmo DN mais próxima (" + rd.chave.replace("x", " × ") + "\") — confira a rosca do metal"); }
else { qd.chave = pd + "x" + id; qd.semFicha = true; od.push("ponto de água: " + Ra[qd.tipo].toLowerCase() + " DN " + pd + " não existe no catálogo dos fabricantes — a peça fica na lista sem ficha; confira o diâmetro do tubo"); }
} else {
var sd = _a[cd][nd || $c.roscaFemea ? "reto" : "curva"], td = Xa(cd, sd, pd, id);
if (!td && sd !== "transicao") { sd = "transicao"; td = Xa(cd, sd, pd, id); }
if (!td) return { semTransicao: true, material: cd, dn: pd, avisos: ["ponto de água em " + (o[cd] || {}).nome + ": peça de transição sem ficha — conferir"] };
qd.tipo = sd; qd.chave = td.chave; qd.rosca = td.rosca;
if (!td.exata) od.push("ponto de água em " + (o[cd] || {}).nome + ": transição " + pd + " × " + id + "\" não existe no catálogo; usada " + td.chave.replace("x", " × ") + "\" — confira a rosca do metal");
}
qd.premissa = "rosca do ponto de água " + (kd ? "(" + kd.replace(/_/g, " ") + ") " : "") + dd.id + " (" + dd.famId + "): " + qd.rosca + "\" — " + (jd || "prática RA") + (qd.rosca !== id ? "; pedida " + id + "\", usada a do catálogo" : "") + ($c.roscaFemea ? "; boca fêmea, peça de rosca macho" : "") + (/conferir/i.test(jd) ? "" : ". Conferir com o metal escolhido");
return qd;
}
function ab($c, ad, bd) {
var cd = { tipo: $c, nome: Ra[$c] || C($c, ad.material), sistema: ad.sistema, material: ad.material, aplicacao: ad.aplicacao, dn: ad.dn, dn2: ad.dn2 || 0, soQto: true, extra: true };
Object.keys(bd || {}).forEach(function (dd) { cd[dd] = bd[dd]; });
return cd;
}
var bb = /(^|-)(caixa-dagua|cisterna|reservatorio|tanque-ret-agua|tanque-cil-agua)/;
function cb($c, ad, bd, cd) {
if (!{ saida: 1, saida2: 1, extravasor: 1, limpeza: 1 }[bd]) return null;
var dd = e($c && $c.id);
if (cd[dd] == null) cd[dd] = f($c && $c.servicos).filter(function (gd) { return e(gd.rotulo).indexOf("Barrilete · adaptador com flange DN ") === 0; })
.map(function (gd) { var hd = /flange DN (\d+)/.exec(e(gd.rotulo)); return { s: gd, rest: b(gd.fator, 1), dn: hd ? hd[1] : "" }; });
var ed = cd[dd], fd = ed.filter(function (gd) { return gd.rest >= 1 - 1e-9 && gd.dn === e(ad); })[0] || ed.filter(function (gd) { return gd.rest >= 1 - 1e-9; })[0];
if (!fd) return null;
fd.rest--;
return { rotulo: fd.s.rotulo, codigo: fd.s.codigo, dnServico: fd.dn, diverge: fd.dn !== e(ad) };
}
function db($c, ad, bd, cd) {
var dd = { novos: f(bd).map(function (Ad) { return JSON.parse(JSON.stringify(Ad)); }), extras: [], ajustes: [], avisos: [] };
var ed = ($c && $c.instalacoes) || {}, fd = f(ed.trechos);
for (var gd = 0; gd < 6; gd++) {
var hd = {}, id = fd.map(function (Ad) { return Ad; });
dd.extras.forEach(function (Ad) { hd[Ad.id] = Ad; });
id = id.map(function (Ad) { return hd[Ad.id] ? T(hd[Ad.id]) || Ad : Ad; });
var jd = dd.novos.map(function (Ad) { return T(Ad); }).filter(Boolean);
var kd = {}; Object.keys($c || {}).forEach(function (Ad) { kd[Ad] = $c[Ad]; });
kd.instalacoes = {}; Object.keys(ed).forEach(function (Ad) { kd.instalacoes[Ad] = ed[Ad]; });
kd.instalacoes.trechos = id.concat(jd);
var ld = eb(kd, ad), md = null;
f(ld.avisos).forEach(function (Ad) {
if (md || !(Ad.faltaMm > 0)) return;
var Bd = -1; dd.novos.forEach(function (Dd, Ed) { if (Bd < 0 && J(Dd.p1, Ad) <= D + 1e-6) Bd = Ed; });
if (Bd < 0) return;
var Cd = kd.instalacoes.trechos.filter(function (Dd) { return String(Dd.id) === String(Ad.trecho); })[0];
if (Cd && String(Cd.id) !== String(dd.novos[Bd].id)) md = { a: Ad, k: Bd, t: Cd };
});
if (!md) break;
var nd = md.t, od = J(nd.p2, md.a) <= J(nd.p1, md.a) ? "p2" : "p1", pd = od === "p2" ? nd.p1 : nd.p2, qd = J(nd.p1, nd.p2);
if (!(qd > 1e-6) || (cd && md.k >= 0)) { dd.avisos.push(md.a.texto); break; }
var rd = md.a.faltaMm / 1000, sd = { x: (nd[od].x - pd.x) / qd * rd, y: (nd[od].y - pd.y) / qd * rd, z: (nd[od].z - pd.z) / qd * rd };
function mov(Ad) { return { x: c(Ad.x + sd.x), y: c(Ad.y + sd.y), z: c(Ad.z + sd.z) }; }
var td = -1; dd.novos.forEach(function (Ad, Bd) { if (String(Ad.id) === String(nd.id)) td = Bd; });
if (td < 0) {
var ud = nd[od], vd = {}; dd.novos.forEach(function (Ad) { vd[Ad.id] = 1; });
var wd = kd.instalacoes.trechos.some(function (Ad) { return String(Ad.id) !== String(nd.id) && !vd[Ad.id] && (J(Ad.p1, ud) <= D || J(Ad.p2, ud) <= D || J(Ad.p1, ud) + J(ud, Ad.p2) - J(Ad.p1, Ad.p2) <= D); });
var xd = f(ld.ligacoes).some(function (Ad) { return String(Ad.trecho) === String(nd.id) && J(Ad, ud) <= D + H; });
if (wd || xd) { dd.avisos.push(md.a.texto + " (a virada não foi movida: a ponta do trecho " + nd.id + " está ligada a outro elemento)"); break; }
}
if (td >= 0) dd.novos[td][od] = mov(dd.novos[td][od]);
else { var yd = na(nd); yd[od] = mov(nd[od]); dd.extras = dd.extras.filter(function (Ad) { return Ad.id !== nd.id; }).concat([yd]); }
for (var zd = md.k; zd < dd.novos.length; zd++) { dd.novos[zd].p1 = mov(dd.novos[zd].p1); dd.novos[zd].p2 = mov(dd.novos[zd].p2); }
dd.ajustes.push({ trecho: nd.id, mm: md.a.faltaMm });
}
return dd;
}
function eb($c, ad) {
var bd = ($c && $c.instalacoes) || { trechos: [], pecas: [] };
var cd = f(bd.trechos), dd = f(bd.pecas), ed = f(bd.acessorios);
ed = ed.map(function (Md) {
if (!Md || Md.acessorio !== "registro_gaveta" || Md.variante !== "bruto") return Md;
var Nd = cd.filter(function (Qd) { return Qd && Qd.id === Md.trecho; })[0]; if (!Nd || !ac(Nd)) return Md;
var Od = {}, Pd; for (Pd in Md) Od[Pd] = Md[Pd]; Od.base = true; return Od;
});
var fd = ra($c, ad);
ed.forEach(function (Md) { Md.conectores.forEach(function (Nd) { fd.push(Nd); }); });
var gd = [];
f($c && $c.familias).forEach(function (Md) {
if (!Md || !/quadro/i.test(String(Md.famId || "")) || typeof ad !== "function") return;
var Nd = null; try { Nd = ad(Md.famId, Md.tipoId, Md.inst || {}); } catch (Od) { Nd = null; }
if (Nd && Nd.mep && Nd.mep.peca === "quadro" && Nd.caixa && isFinite(Nd.caixa.x0)) gd.push({ id: String(Md.id), x: +Md.x || 0, y: +Md.y || 0, z: +Md.z || 0, r: +Md.rotY || 0, c: Nd.caixa });
});
function hd(Md) {
for (var Nd = 0; Nd < gd.length; Nd++) {
var Od = gd[Nd], Pd = Md.x - Od.x, Qd = Md.z - Od.z, Rd = Pd * Math.cos(Od.r) - Qd * Math.sin(Od.r), Sd = Pd * Math.sin(Od.r) + Qd * Math.cos(Od.r), Td = Md.y - Od.y, Ud = 0.02 + 1e-6;
if (Rd >= Od.c.x0 - Ud && Rd <= Od.c.x1 + Ud && Td >= Od.c.y0 - Ud && Td <= Od.c.y1 + Ud && Sd >= Od.c.z0 - Ud && Sd <= Od.c.z1 + Ud) return Od;
}
return null;
}
var id = [];
cd.forEach(function (Md) {
id.push({ t: Md, lado: 0, p: Md.p1, dir: sa(Md.p1, Md.p2) });
id.push({ t: Md, lado: 1, p: Md.p2, dir: sa(Md.p2, Md.p1) });
});
var jd = id.map(function (Md, Nd) { return Nd; }).sort(function (Md, Nd) { return id[Md].p.x - id[Nd].p.x; });
var kd = new Array(id.length), ld = [];
jd.forEach(function (Md, Nd) {
if (kd[Md] != null) return;
var Od = ld.length; ld.push({ pontas: [Md] }); kd[Md] = Od;
for (var Pd = Nd + 1; Pd < jd.length; Pd++) {
var Qd = jd[Pd]; if (id[Qd].p.x - id[Md].p.x > D) break;
if (kd[Qd] == null && J(id[Md].p, id[Qd].p) <= D) { kd[Qd] = Od; ld[Od].pontas.push(Qd); }
}
});
var md = [], nd = [], od = [], pd = [], qd = [], rd = {}, sd = {}, td = [], ud = [], vd = [], wd = [], xd = [], yd = {};
var zd = {}; cd.forEach(function (Md) { zd[Md.id] = Md; });
function Ad(Md, Nd) {
var Od = J(Md.p1, Nd) <= D ? Md.p2 : Md.p1;
function Pd(Rd) { var Sd = J(Rd, Nd); if (Sd > Ic || J(Rd, Od) <= D) return false; if (Sd <= D) return true; var Td = sa(Od, Nd), Ud = sa(Nd, Rd); return Td.x * Ud.x + Td.y * Ud.y + Td.z * Ud.z >= Jc; }
var Qd = cd.some(function (Rd) {
if (Rd.id === Md.id) return false;
if (Rd.sistema === Md.sistema) { if (Pd(Rd.p1) || Pd(Rd.p2)) return true; var Sd = ya(Nd, Rd.p1, Rd.p2); return Sd != null && Sd <= Ic; }
if (Rd.sistema === "esgoto") { if (J(Rd.p1, Nd) <= D || J(Rd.p2, Nd) <= D) return true; var Td = ya(Nd, Rd.p1, Rd.p2); return Td != null && Td <= D; }
return false;
});
return Qd || fd.some(function (Rd) { return !rd[Rd.id] && Rd.sistema === Md.sistema && Pd(Rd); });
}
ld.forEach(function (Md, Nd) {
var Od = id[Md.pontas[0]].p, Pd = { x: 0, y: 0, z: 0 };
Md.pontas.forEach(function (ae) { Pd.x += id[ae].p.x; Pd.y += id[ae].p.y; Pd.z += id[ae].p.z; });
Pd.x /= Md.pontas.length; Pd.y /= Md.pontas.length; Pd.z /= Md.pontas.length;
var Qd = {};
Md.pontas.forEach(function (ae) {
var be = id[ae], ce = be.t.sistema;
(Qd[ce] = Qd[ce] || []).push({ trecho: be.t.id, dir: be.dir, dn: be.t.dn || 0, material: be.t.material, aplicacao: be.t.aplicacao, vertical: be.t.vertical, comprimento: be.t.comprimento,
lado: be.lado, jus: be.lado === 0, junta: be.lado === 0 ? be.t.juntaIni : be.t.juntaFim, juntaMotivo: be.t.juntaMotivo,
pecaLinha: be.lado === 0 ? be.t.pecaIni : be.t.pecaFim, transpLado: be.t.transpLado, partido: be.lado === 0 ? be.t.partidoIni === true : be.t.partidoFim === true });
});
cd.forEach(function (ae) {
if (!Qd[ae.sistema]) return;
if (xa.ligada && za(Pd, ae.p1, ae.p2)) return;
if (Qd[ae.sistema].some(function (ce) { return ce.trecho === ae.id; })) return;
if (Qd[ae.sistema].some(function (ce) { return ce.pecaLinha === "curva_transposicao"; }) && !Ha(Qd[ae.sistema].filter(function (ce) { return ce.pecaLinha === "curva_transposicao"; }), ae)) return;
var be = ya(Pd, ae.p1, ae.p2);
if (be != null && be <= D) {
Qd[ae.sistema].push({ trecho: ae.id, dir: sa(ae.p1, ae.p2), dn: ae.dn || 0, material: ae.material, aplicacao: ae.aplicacao, vertical: ae.vertical, comprimento: ae.comprimento, passante: true, jus: true });
Qd[ae.sistema].push({ trecho: ae.id, dir: sa(ae.p2, ae.p1), dn: ae.dn || 0, material: ae.material, aplicacao: ae.aplicacao, vertical: ae.vertical, comprimento: ae.comprimento, passante: true, jus: false });
}
});
if (Qd.ventilacao && Qd.ventilacao.length === 1 && Object.keys(Qd).length === 1) {
var Rd = Qd.ventilacao[0], Sd = zd[Rd.trecho];
var Td = Sd && (Sd.continua === "ambos" || Sd.continua === (Rd.lado === 0 ? "p1" : "p2")) ? cd.filter(function (ae) { if (ae.sistema !== "esgoto") return false; var be = ya(Pd, ae.p1, ae.p2); return be != null && be <= D; }) : [];
var Ud = Sd && Sd.tomada && Rd.dir.y > -G ? Td.filter(function (ae) { return String(ae.id) === String(Sd.tomada); })[0] || null : null;
if (!Ud && Rd.dir.y > G) Ud = Td.filter(function (ae) { var be = Math.sqrt(Math.pow(ae.p2.x - ae.p1.x, 2) + Math.pow(ae.p2.z - ae.p1.z, 2)); return Math.abs(ae.p2.y - ae.p1.y) >= be || Rd.dir.y >= F; })[0] || null;
if (Ud) {
Qd.esgoto = [{ trecho: Ud.id, dir: sa(Ud.p1, Ud.p2), dn: Ud.dn || 0, material: Ud.material, aplicacao: Ud.aplicacao, vertical: Ud.vertical, passante: true, jus: true },
{ trecho: Ud.id, dir: sa(Ud.p2, Ud.p1), dn: Ud.dn || 0, material: Ud.material, aplicacao: Ud.aplicacao, vertical: Ud.vertical, passante: true, jus: false }, Rd];
delete Qd.ventilacao;
}
}
if (Qd.ventilacao && Qd.esgoto && Qd.ventilacao.length === 1 && Qd.esgoto.length === 1 && Object.keys(Qd).length === 2) {
var Vd = Qd.ventilacao[0], Wd = Qd.esgoto[0], Xd = zd[Vd.trecho];
var Yd = zd[Wd.trecho];
var Zd = Xd && Yd && !Xd.predio && !Yd.predio && !Vd.passante && !Wd.passante && Xd.tomada != null && String(Xd.tomada) === String(Wd.trecho) &&
(Xd.continua === "ambos" || Xd.continua === (Vd.lado === 0 ? "p1" : "p2"));
if (Zd && Vd.dir.y >= F && Wd.dir.y <= -F) { Qd.esgoto = [Wd, Vd]; delete Qd.ventilacao; }
}
var _d = Object.keys(Qd);
var $d = _d.length === 2 && Qd.esgoto && Qd.ventilacao && Qd.ventilacao.every(function (ae) { var be = zd[ae.trecho]; return !ae.passante && be && (be.continua === "ambos" || be.continua === (ae.lado === 0 ? "p1" : "p2")); });
if (_d.length > 1 && !$d) qd.push({ x: c(Pd.x), y: c(Pd.y), z: c(Pd.z), texto: "sistemas diferentes se tocam no mesmo ponto (" + _d.map(function (ae) { return i[ae].nome; }).join(" × ") + "): não se ligam" });
_d.forEach(function (ae) {
var be = Qd[ae], ce = [];
td.push(be.map(function (De) { return De.trecho; }));
var de = null; dd.forEach(function (De) { if (!de && De.sistema === ae && Ba(Pd, De.hub)) de = De; });
if (!de) dd.forEach(function (De) { if (!de && Ba(Pd, De.hub) && De.sistema !== ae && !Aa(Pd, De, ae)) ce.push("tubo de " + i[ae].nome.toLowerCase() + " terminando em " + t[De.peca].nome.toLowerCase() + " de " + i[De.sistema].nome.toLowerCase()); });
if (de) {
be.forEach(function (De) { nd.push({ trecho: De.trecho, alvo: de.id, tipo: "peca", x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) }); });
sd[de.id] = (sd[de.id] || 0) + be.length;
if (L(ae) === "eletrica") fd.forEach(function (De) { if (!rd[De.id] && De.sistema === ae && Ba(De, de.hub)) { rd[De.id] = 1; nd.push({ trecho: be[0].trecho, alvo: De.id, famInst: De.famInst, tipo: "aparelho", pelaCaixa: de.id, x: De.x, y: De.y, z: De.z }); } });
return;
}
var ee = null;
if (be.length === 1) fd.forEach(function (De) { if (!ee && !rd[De.id] && J(De, Pd) <= H) ee = De; });
if (ee && ee.sistema !== ae) { ce.push("tubo de " + i[ae].nome.toLowerCase() + " no ponto de " + i[ee.sistema].nome.toLowerCase() + " do aparelho"); ee = null; }
var fe = null;
if (ee) { rd[ee.id] = 1; fe = { trecho: be[0].trecho, alvo: ee.id, famInst: ee.famInst, tipo: ee.origem === "acessorio" ? "acessorio" : "aparelho", x: ee.x, y: ee.y, z: ee.z }; nd.push(fe); }
var ge = Oa(be, ae, ee, ce);
if (ee && be.length === 1 && ee.origem !== "acessorio" && /^agua_/.test(ae)) {
var he = f($c && $c.familias).filter(function (De) { return String(De.id) === String(ee.famInst); })[0], ie = ea(ee.id);
var je = { sistema: ae, material: be[0].material, aplicacao: be[0].aplicacao, dn: be[0].dn }, ke = { id: "pa:" + ee.id, ramos: [be[0].trecho], x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) };
if (he && bb.test(he.famId)) {
if (be[0].material === "pvc_soldavel" && !/^(entrada|alimentacao)/.test(ie) && ee.porta !== "alimentacao") {
var le = Xa("pvc_soldavel", "adaptador_caixa", e(Math.round(b(be[0].dn, 0))), null);
if (le) {
var me = cb(he, e(Math.round(b(be[0].dn, 0))), ie, yd);
ke.id = "ac:" + ee.id; ke.dn2 = le.rosca;
if (me && me.diverge) ce.push("o serviço da caixa " + he.id + " tem o adaptador com flange DN " + me.dnServico + " e o tubo desta porta está em DN " + je.dn + " — refaça o Montar barrilete para o serviço acompanhar o tubo (o orçamento não cobra o adaptador duas vezes)");
wd.push(ab("adaptador_caixa", Object.assign({}, je, { aplicacao: "reservacao" }), Object.assign(ke, me ? { incluso: "já contado nos serviços da caixa " + he.id + " (\"" + e(me.rotulo) + "\", SINAPI " + e(me.codigo) + "): a lista mostra a peça, o orçamento não a soma outra vez", inclusoCodigo: e(me.codigo) } : {})));
} else ce.push("adaptador com flange DN " + je.dn + " (reservatório " + he.id + ") não existe no catálogo dos fabricantes — confira o diâmetro do tubo");
} else if (be[0].material === "pvc_soldavel" && (/^(entrada|alimentacao)/.test(ie) || ee.porta === "alimentacao")) {
var ne = e(Math.round(b(be[0].dn, 0))), oe = Xa("pvc_soldavel", "adaptador", ne, ec.pvc_soldavel[ne] || null);
if (oe) {
ke.id = "ab:" + ee.id; ke.dn2 = oe.rosca; ke.chave = oe.chave;
ke.premissa = "adaptador soldável curto × rosca da torneira de boia de " + he.id + ": DN " + ne + " × " + oe.rosca + "\" — a bitola da boia é a de referência do DN (NBR 5648); conferir com a boia escolhida";
wd.push(ab("adaptador", Object.assign({}, je, { aplicacao: "reservacao" }), ke));
} else ce.push("adaptador soldável × rosca da torneira de boia DN " + ne + " (reservatório " + he.id + ") não existe no catálogo dos fabricantes — confira o diâmetro do tubo");
}
} else {
var pe = $a(ee, be[0], $c);
if (pe && pe.semRosca) xd.push({ famInst: ee.famInst, famId: pe.famId, conector: ee.id, x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) });
else if (pe && pe.semTransicao) pe.avisos.forEach(function (De) { ce.push(De); });
else if (pe) {
pe.avisos.forEach(function (De) { ce.push(De); });
ge = ge.filter(function (De) { return !(De.tipo === "reducao" && b(ee.dn, 0) > 0 && b(ee.dn, 0) <= Ua(pe.rosca)); });
if (fe) fe.pontoAgua = { tipo: pe.tipo, material: pe.material, dn: Number(pe.dn), rosca: pe.rosca, chave: pe.chave, saida: pe.saida, paralelo: pe.paralelo, semFicha: !!pe.semFicha };
ke.dn2 = pe.rosca; ke.premissa = pe.premissa; ke.chave = pe.chave; ke.semFicha = !!pe.semFicha;
wd.push(ab(pe.tipo, je, ke));
}
}
}
if (ee && ee.origem !== "acessorio" && be.length === 1 && /^agua_/.test(ae) && be[0].material === "pvc_soldavel" && !(fe && fe.pontoAgua)) {
var qe = Math.round(b(be[0].dn, 0)), re = ec.pvc_soldavel[qe], se = ge.filter(function (De) { return De.tipo === "reducao"; })[0];
if (se && re && Ua(re) === Math.round(b(ee.dn, 0))) {
var te = Xa("pvc_soldavel", "adaptador", e(qe), re);
if (te && te.chave === e(qe) + "x" + re) {
ge = ge.filter(function (De) { return De !== se; });
wd.push(ab("adaptador", { sistema: ae, material: "pvc_soldavel", aplicacao: be[0].aplicacao, dn: qe },
{ id: "ar:" + ee.id, ramos: [be[0].trecho], x: c(Pd.x), y: c(Pd.y), z: c(Pd.z), dn2: te.rosca, chave: te.chave,
premissa: "adaptador soldável curto DN " + qe + " × " + re + "\" no ponto de rosca " + ee.id + " (DN " + Math.round(b(ee.dn, 0)) + " = " + re + "\", a mesma bitola do tubo — NBR 5648)" }));
} else ce.push("sem adaptador na base: o ponto de rosca " + ee.id + " (DN " + Math.round(b(ee.dn, 0)) + " = " + re + "\") no tubo soldável DE " + qe + " (a mesma bitola) pede o adaptador soldável curto " + qe + " × " + re + "\", que o catálogo não tem — ficou a redução " + se.dn + " × " + se.dn2 + "; troque o tubo ou orce o adaptador à parte");
}
}
var ue = null;
if (n()) jb(ge, be, ae, ce).forEach(function (De) { ud.push(De); });
else { var ve = ge.slice(); jb(ve, be, ae, []); ue = ve.slice(ge.length); }
var we = be.length === 1 && !ee && L(ae) === "eletrica" ? hd(Pd) : null;
if (we) nd.push({ trecho: be[0].trecho, alvo: we.id + ":quadro", famInst: we.id, tipo: "aparelho", x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) });
else if (be.length === 1 && !ee) {
var xe = zd[be[0].trecho], ye = xe && xe.continua ? (J(xe.p1, Pd) <= D ? "p1" : (J(xe.p2, Pd) <= D ? "p2" : "")) : "";
if (ye && (xe.continua === "ambos" || xe.continua === ye)) pd.push({ trecho: be[0].trecho, ponta: ye, x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) });
else {
var ze = dd.some(function (De) { return De && De.peca === "terminal_ventilacao" && isFinite(+De.x) && Math.hypot(+De.x - Pd.x, (+De.y || 0) - Pd.y, +De.z - Pd.z) <= Ic; });
var Ae = ae === "ventilacao" && be[0].vertical && be[0].dir.y < -0.5 && !Ad(xe, Pd) && !ze, Be = ze;
if (Ae) {
var Ce = e(Math.round(b(be[0].dn, 0))), te = Xa(be[0].material, "terminal_ventilacao", Ce, null);
if (te) {
Be = true;
wd.push(ab("terminal_ventilacao", { sistema: ae, material: be[0].material, aplicacao: "ventilacao", dn: Number(Ce) }, { id: "tv:" + be[0].trecho + ":" + (J(xe.p1, Pd) <= D ? "p1" : "p2"), ramos: [be[0].trecho], x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) }));
} else ce.push("ponta de ventilação sem terminal: o terminal de ventilação DN " + Ce + " de " + ((o[be[0].material] || {}).nome || be[0].material) + " não existe no catálogo — escolha outro DN/material ou orce à parte");
}
if (!Be) od.push({ trecho: be[0].trecho, x: c(Pd.x), y: c(Pd.y), z: c(Pd.z) });
}
}
ge.forEach(function (De, Ee) {
De.id = "cx" + Nd + (_d.length > 1 ? ae.slice(0, 2) : "") + (ge.length > 1 ? "-" + Ee : "");
De.x = c(Pd.x); De.y = c(Pd.y); De.z = c(Pd.z);
De.ramos = be.map(function (Fe) { return Fe.trecho; }).filter(function (Fe, Ge, He) { return He.indexOf(Fe) === Ge; });
De.nome = C(De.tipo, De.material);
md.push(De);
});
(ue || []).forEach(function (De, Ee) {
De.id = "cx" + Nd + (_d.length > 1 ? ae.slice(0, 2) : "") + "-lq" + Ee; De.soQto = true;
De.x = c(Pd.x); De.y = c(Pd.y); De.z = c(Pd.z); De.ramos = [De.juntaDe]; De.nome = C(De.tipo, De.material);
vd.push(De);
});
ce.forEach(function (De) { qd.push({ x: c(Pd.x), y: c(Pd.y), z: c(Pd.z), texto: De }); });
});
});
var Bd = {}; cd.forEach(function (Md) { Bd[Md.id] = Md; });
ed.forEach(function (Md) {
var Nd = $b[Md.acessorio], Od = Nd && Nd.variantes[Md.variante];
if (!Od || !Od.rosca || Md.material !== "pvc_soldavel") return;
var Pd = [["ad1", Md.a, Md.id + ":e"], ["ad2", Md.b, Md.id + ":s"]].filter(function (Wd) { return rd[Wd[2]]; });
if (Md.variante === "pe_crivo") Pd = Pd.slice(0, 1);
if (!Pd.length) return;
var Qd = e(Math.round(b(Md.dn, 0))), Rd = Xa("pvc_soldavel", "adaptador", Qd, ec.pvc_soldavel[Qd] || null), Sd = null;
if (!Rd) {
var Td = Wa("pvc_soldavel", "adaptador").map(function (Wd) { return Wd.split("x")[0]; }).filter(function (Wd, Xd, Yd) { return Yd.indexOf(Wd) === Xd; })
.sort(function (Wd, Xd) { return Math.abs(Number(Wd) - b(Md.dn, 0)) - Math.abs(Number(Xd) - b(Md.dn, 0)); });
if (Td.length) { Rd = Xa("pvc_soldavel", "adaptador", Td[0], null); Sd = "o adaptador soldável × rosca DN " + Qd + " não existe no catálogo; usado o de DN " + Td[0] + " (mais próximo) — confira"; }
}
if (!Rd) { qd.push({ x: Md.centro.x, y: Md.centro.y, z: Md.centro.z, texto: Nd.nome.toLowerCase() + " " + Md.id + ": adaptadores soldável × rosca DN " + Qd + " sem peça no catálogo — orce à parte" }); return; }
if (Sd) qd.push({ x: Md.centro.x, y: Md.centro.y, z: Md.centro.z, texto: Nd.nome.toLowerCase() + " " + Md.id + ": " + Sd });
var Ud = Md.trecho != null ? Bd[Md.trecho] : null, Vd = { sistema: Md.sistema, material: "pvc_soldavel", aplicacao: (Ud && Ud.aplicacao) || M(Md.sistema, !!Md.vertical), dn: b(Md.dn, 0) };
Pd.forEach(function (Wd) {
wd.push(ab("adaptador", Vd, { id: Md.id + ":" + Wd[0], ramos: [], x: Wd[1].x, y: Wd[1].y, z: Wd[1].z, dn2: Rd.rosca, chave: Rd.chave,
premissa: "adaptadores do " + Nd.nome.toLowerCase() + " " + Md.id + " (" + Od.rot + "): DN " + Qd + " × " + Rd.rosca + "\" — a rosca do catálogo para o DN do tubo; conferir com o registro escolhido" }));
});
});
var Cd = fd.filter(function (Md) { return !rd[Md.id] && !Md.opcional; });
var Dd = {}; cd.forEach(function (Md) { Dd[Md.sistema] = 1; });
var Ed = Cd.filter(function (Md) { return Dd[Md.sistema]; });
var Fd = h("HidGeo", "./biminstgeo.js"), Gd = 0.002;
if (Fd && Fd.no && Fd.cotasConexao) {
var Hd = {}; cd.forEach(function (Md) { Hd[Md.id] = Md; });
var Id = Fd.medirNo || Fd.no;
ud.forEach(function (Md) {
if (Md.junta !== "luva" || !Md.auto) return;
var Nd = Hd[Md.trecho]; if (!Nd) return;
var Od = Md.lado === 0 ? Nd.p2 : Nd.p1, Pd = Md.lado === 0 ? Nd.p1 : Nd.p2, Qd = J(Nd.p1, Nd.p2);
var Rd = md.filter(function (ie) { return ie.juntaDe == null && ie.tipo !== "reducao" && f(ie.ramos).indexOf(Nd.id) >= 0 && J(ie, Od) <= D; })[0]; if (!Rd) return;
var Sd = md.filter(function (ie) { return ie.sistema === Nd.sistema && J(ie, Pd) <= D; }), Td = md.filter(function (ie) { return ie.sistema === Nd.sistema && J(ie, Od) <= D; });
var Ud = null, Vd = null; try { Ud = Id(Sd, Hd, { tol: D }); Vd = Id(Td, Hd, { tol: D }); } catch (ie) { Ud = Vd = null; }
var Wd = Ud && Ud.recuos ? Ud.recuos[Nd.id + ":" + Md.lado] : null, Xd = Vd && Vd.recuos ? Vd.recuos[Nd.id + ":" + (Md.lado ? 0 : 1)] : null;
var Yd = null; try { Yd = Fd.cotasConexao(Nd.material, "luva", Nd.dn); } catch (ie) { Yd = null; }
var Zd = Yd ? b(Yd.pb2 || Yd.pb, 0) / 1000 : 0;
if (!(Wd > 0) || !(Xd > 0) || !(Zd > 0) || Qd - Wd - Xd >= 2 * Zd - Gd) return;
var _d = null; try { _d = Fd.perfilProduto ? Fd.perfilProduto(Md.material, Md.principal, Md.dnPrincipal || Md.dn) : null; } catch (ie) { _d = null; }
var $d = !!(_d && f(_d.pernas).some(function (ie) { return ie.luva; }));
var ae = null; try { ae = Id(Sd.filter(function (ie) { return !(ie.tipo === "luva" && String(ie.juntaDe) === String(Nd.id)); }), Hd, { tol: D }); } catch (ie) { ae = null; }
var be = Nd.id + ":" + Md.lado, ce = ae && ae.recuos ? ((ae.recuos[be] || 0) + ((ae.faces || {})[be] || ae.recuos[be] || 0)) / 2 : null;
var de = $d && ce > 0 ? ce + Xd - Gd : Wd + Xd;
var ee = Wd, fe = Xd;
Md.junta = "direta"; Md.motivo = "trecho de " + Math.round(Qd * 1000) + " mm: entre a luva (fundo a " + Math.round(ee * 1000) + " mm) e a peça seguinte (fundo a " + Math.round(fe * 1000) + " mm) não cabem as duas bolsas" + ($d ? "" : " — o tubo entra direto nas duas bolsas");
if (Qd < de - 1e-4) {
var ge = Math.ceil((de - Qd) * 1000);
qd.push({ x: c(Od.x), y: c(Od.y), z: c(Od.z), trecho: Nd.id, faltaMm: ge, texto: "trecho " + Nd.id + " de " + Math.round(Qd * 1000) + " mm entre duas conexões: nem " + ($d ? "a ponta direto na bolsa" : "o tubo entre as duas bolsas") + " cabe (mínimo " + Math.round(de * 1000) + " mm) — afaste a virada " + ge + " mm" });
}
function he(ie) { return ie.tipo === "luva" && String(ie.juntaDe) === String(Nd.id) && J(ie, Pd) <= D; }
md = md.filter(function (ie) { return !he(ie); }); vd = vd.filter(function (ie) { return !he(ie); });
});
}
var Jd = h("HidGeo", "./biminstgeo.js");
if (Jd && Jd.corpoPeca) {
var Kd = {}; cd.forEach(function (Md) { Kd[Md.id] = Md; });
dd.forEach(function (Md) {
if (!/^(ralo_|caixa_sifonada)/.test(Md.peca)) return;
var Nd = nd.filter(function (Pd) { return Pd.tipo === "peca" && Pd.alvo === Md.id; }).map(function (Pd) {
var Qd = Kd[Pd.trecho]; if (!Qd) return null;
var Rd = J(Qd.p1, Pd) <= J(Qd.p2, Pd) ? Qd.p1 : Qd.p2, Sd = Rd === Qd.p1 ? Qd.p2 : Qd.p1;
return { trecho: Qd.id, dn: Qd.dn, ponto: Rd, dir: [Sd.x - Rd.x, Sd.y - Rd.y, Sd.z - Rd.z] };
}).filter(Boolean);
try { var Od = Jd.corpoPeca(Md, Nd); if (Od) Md.corpo = { base: c(Od.base), baseCatalogo: c(Od.baseCatalogo), prolongador: c(Od.prolongador), diam: Od.diam, porTrecho: Od.porTrecho }; } catch (Pd) {}
});
}
function Ld(Md) { var Nd = o[Md]; return /^(cobre_frigorigeno|elet_corrugado|elet_corrugado_ref|duto_flex|pead|pex)$/.test(String(Md || "")) || !!(Nd && /(rolo|flex[ií]vel)/i.test(String(Nd.nome || ""))); }
(function () {
var Md = h("HidGeo", "./biminstgeo.js");
cd.forEach(function (Nd) {
var Od = null; try { var Pd = Md && Md.cotasTubo ? Md.cotasTubo(Nd.material, Nd.dn) : null; Od = Pd ? b(Pd.barra, 0) : 0; } catch (Ud) { Od = 0; }
if (Ld(Nd.material)) return;
if (Nd.emenda !== "luva") return;
if (!(Od > 0) || !(b(Nd.comprimento, 0) > Od + 1e-6)) return;
var Qd = Math.ceil(b(Nd.comprimento, 0) / Od - 1e-6) - 1;
for (var Rd = 1; Rd <= Qd; Rd++) {
var Sd = Rd * Od / b(Nd.comprimento, 1), Td = { x: c(Nd.p1.x + (Nd.p2.x - Nd.p1.x) * Sd), y: c(Nd.p1.y + (Nd.p2.y - Nd.p1.y) * Sd), z: c(Nd.p1.z + (Nd.p2.z - Nd.p1.z) * Sd) };
vd.push({ id: "lb:" + Nd.id + ":" + Rd, tipo: "luva", sistema: Nd.sistema, material: Nd.material, aplicacao: Nd.aplicacao, dn: Nd.dn, x: Td.x, y: Td.y, z: Td.z, ramos: [Nd.id], juntaDe: Nd.id, soQto: true, barra: true, nome: C("luva", Nd.material), premissa: "luva de emenda da barra de " + Od + " m (tubo de " + c(Nd.comprimento) + " m)" });
}
});
})();
cd.forEach(function (Md) {
var Nd = (o[Md.material] || {}).luvaBarraM, Od = b(Md.comprimento, 0), Pd, Qd; if (!Nd) return;
Qd = Math.ceil(Od / Nd - 1e-6) - 1;
for (Pd = 1; Pd <= Qd; Pd++) { var Rd = Pd * Nd / Od; vd.push({ id: "lb:" + Md.id + ":" + Pd, tipo: "luva", sistema: Md.sistema, material: Md.material, aplicacao: Md.aplicacao, dn: Md.dn, x: c(Md.p1.x + (Md.p2.x - Md.p1.x) * Rd), y: c(Md.p1.y + (Md.p2.y - Md.p1.y) * Rd), z: c(Md.p1.z + (Md.p2.z - Md.p1.z) * Rd), ramos: [Md.id], juntaDe: Md.id, soQto: true, barra: true, nome: C("luva", Md.material), premissa: "luva de emenda da barra de " + Nd + " m" }); }
});
md.forEach(function (Md) {
var Nd = o[Md.material] || {}; if (!Nd.luvaBarraM || Nd.semRosca || !/^joelho/.test(Md.tipo)) return;
[0, 1].forEach(function (Od) { vd.push({ id: "lc:" + Md.id + ":" + Od, tipo: "luva", sistema: Md.sistema, material: Md.material, aplicacao: Md.aplicacao, dn: Md.dn, x: Md.x, y: Md.y, z: Md.z, ramos: Md.ramos || [], soQto: true, barra: true, nome: C("luva", Md.material), premissa: "luva na ponta da curva (as duas são macho)" }); });
});
return { trechos: cd, pecas: dd, conectores: fd, conexoes: md, ligacoes: nd, pontasLivres: od, continuacoes: pd,
conectoresLivres: Cd, conectoresMarcar: Ed, ligacoesPeca: sd, avisos: qd, acessorios: ed, nosRamos: td, juntas: ud, luvasQto: vd, extrasQto: wd, pontosSemRosca: xd };
}
var fb = { chave: null, R: null, acertos: 0, faltas: 0, desligado: false };
function gb($c, ad) {
var bd = ($c && $c.instalacoes) || {};
return String(ad == null ? "" : ad) + "" + JSON.stringify([bd.trechos || null, bd.pecas || null, bd.acessorios || null, ($c && $c.familias) || null]);
}
function hb($c, ad, bd) {
var cd = (typeof _c !== "undefined" && _c && typeof _c.rede === "function") ? _c.rede : eb;
if (fb.desligado || bd == null) return cd($c, ad);
var dd = null; try { dd = gb($c, bd); } catch (fd) { dd = null; }
if (dd != null && fb.R && fb.chave === dd) { fb.acertos++; return fb.R; }
fb.faltas++;
var ed = cd($c, ad);
try { fb.chave = gb($c, bd); fb.R = ed; } catch (fd) { fb.chave = null; fb.R = null; }
return ed;
}
var ib = { luva: "Luva (padrão)", bolsa: "Bolsa do próprio tubo", invertida: "Luva invertida (contra o fluxo)", direta: "Ponta direto na bolsa da próxima peça (trecho curto)" };
function jb($c, ad, bd, cd) {
var dd = h("HidGeo", "./biminstgeo.js"), ed = [];
if (!dd || !dd.temPonta || !i[bd] || !i[bd].gravidade && bd !== "ventilacao") return ed;
var fd = $c.filter(function (ld) { return ld.tipo !== "reducao" && ld.tipo !== "luva"; })[0];
var gd = !fd && $c.length === 1 && $c[0].tipo === "reducao" ? $c[0] : null;
if (gd) fd = gd;
if (!fd || !dd.temPonta(fd.material, fd.tipo, fd.dn)) return ed;
var hd = ad.filter(function (ld) { return !ld.passante && ld.lado === 0; }), id = ad.filter(function (ld) { return !ld.passante && ld.lado === 1; });
if (hd.length !== 1 || !id.length) return ed;
if (gd && Math.abs((+hd[0].dn || 0) - (+gd.dn || 0)) > 0.5) return ed;
var jd = hd[0], kd = ib[jd.junta] ? jd.junta : "luva";
ed.push({ trecho: jd.trecho, lado: 0, junta: kd, dn: jd.dn, material: jd.material, principal: fd.tipo, dnPrincipal: fd.dn, auto: !ib[jd.junta] });
if (kd === "bolsa" || kd === "direta") return ed;
$c.push({ tipo: "luva", sistema: bd, material: jd.material, aplicacao: jd.aplicacao || fd.aplicacao, dn: jd.dn, dn2: 0,
juntaDe: jd.trecho, juntaLado: 0, invertida: kd === "invertida" });
if (kd === "invertida") cd.push("luva INVERTIDA (contra o fluxo) entre a ponta da conexão (" + C(fd.tipo, fd.material).toLowerCase() + ") e o trecho " + jd.trecho +
(jd.juntaMotivo ? " — motivo registrado: " + jd.juntaMotivo : ": confirme o motivo (Propriedades da junta)"));
return ed;
}
var kb = { "": 0, luva: 1, curta: 2, longa: 3, passante: 4, curva: 1, cotovelo: 2 };
function lb() { return h("BimInstSinapi", "./biminstsinapi.js"); }
var mb = { agua: "agua", esgoto: "esgoto", ventilacao: "esgoto", pluvial: "pluvial", eletrica: "eletrica" };
var nb = { frigorigeno: 1, dreno: 1 };
var ob = { juncao_reducao: "juncao", bucha: "reducao", bucha_longa: "reducao", luva_reducao: "reducao" };
function pb($c) {
var ad = $c.dn2 ? e($c.dn2).replace(/\./g, " ").replace(/\s+/g, " ").trim() : "";
var bd = $c.peca === "tubo" && $c.material === "duto_chapa" ? "-" : e($c.dn) + (ad ? "x" + ad : "");
var cd = $c.peca === "adaptador_caixa" ? "reservacao" : $c.aplicacao, dd = mb[L($c.sistema)];
if (!t[$c.peca] && !$b[$c.peca] && !fc[$c.peca] && dd) cd = dd + ":" + cd;
if (!t[$c.peca] && !$b[$c.peca] && !fc[$c.peca] && nb[L($c.sistema)]) cd = L($c.sistema);
return [ob[$c.peca] || $c.peca, $c.material, cd, bd].join("|");
}
function qb($c) {
if (($b[$c.peca] || fc[$c.peca]) && !t[$c.peca]) return Fc($c);
if ($c.peca === "cabo") return "Cabo de cobre flexível isolado " + String($c.dn).replace(".", ",") + " mm² " + ($c.material === "cobre_450_750" ? "450/750 V" : $c.material) + ", circuitos terminais";
var ad = o[$c.material], bd = t[$c.peca];
if (bd && $c.nome) return $c.nome + (i[$c.sistema] ? " — " + i[$c.sistema].nome.toLowerCase() : "");
if ($c.peca === "tubo") return (ad ?(ad.secao === "retangular" ? ad.nome + " " + Math.round($c.larg * 100) + "×" + Math.round($c.alt * 100) + " cm" : ad.nome + " DN " + $c.dn) : $c.material) + rb($c);
if (bd && $c.peca === "caixa_octogonal") return bd.nome.replace(" (laje)", "").replace("4×4", $c.dn === "3x3" ? "3×3" : "4×4") + ($c.material === "metalica" ? " metálica" : "") + " (" + ($c.aplicacao === "forro" ? "sobre o forro" : "na laje") + ")";
if (bd) return bd.nome + ($c.dn && $c.dn !== "-" ? " " + $c.dn : "") + ($c.material === "metalica" ? " metálica" : "") + ($c.aplicacao && bd.sistemas[0] === "eletrica" ? " (" + ({ media: "média" }[$c.aplicacao] || $c.aplicacao) + ")" : "") + (bd.sistemas[0] !== "eletrica" ? " — " + i[$c.sistema].nome.toLowerCase() : "");
return C($c.peca, $c.material) + " " + (ad ? ad.nome : $c.material) + " DN " + $c.dn + ($c.dn2 ? " × " + $c.dn2 : "") + rb($c);
}
function rb($c) {
var ad = L($c.sistema), bd = (p[ad] || {})[$c.aplicacao];
return bd ? " — " + bd.toLowerCase() + " (" + (i[$c.sistema] ? i[$c.sistema].nome.toLowerCase() : "") + ")" : "";
}
var sb = { curva90: "joelho90", curva45: "joelho45" };
var tb = { pvc_esgoto: 1, pvc_serie_r: 1, pvc_esgoto_enterrado: 1 };
function ub($c) { var ad = $c.dn2 ? e($c.dn2).replace(/\./g, " ").replace(/\s+/g, " ").trim() : ""; return e($c.dn) + (ad ? "x" + ad : ""); }
function vb($c) { return [$c.peca === "reducao" && $c.material === "ppr" ? "bucha" : $c.peca, $c.material, ub($c)].join("|"); }
function wb($c) {
if ($c.material && !tb[$c.material]) return vb($c);
return $c.peca + "_" + ($c.sistema === "pluvial" ? "pluvial" : "esgoto") + "|" + e($c.dn);
}
function xb($c) {
if ($c && $c.mercadoDireto && /^abc/.test(e($c.chaveExtra))) return { codigo: "101908", descricao: "EXTINTOR DE INCÊNDIO PORTÁTIL COM CARGA DE PQS DE 4 KG, CLASSE BC - FORNECIMENTO E INSTALAÇÃO", observacao: "extintor portátil fornecido e instalado: encanador + auxiliar (suporte e fixação na parede)", insumos: ["4350"], texto: "mão de obra da composição 101908 (montagem do extintor)" };
var ad = lb(); if (!ad || !ad.insumos || !$c || !$c.peca || !$c.material) return null;
var bd = ad.insumos[vb($c)]; if (!bd) return null;
var cd = mb[L($c.sistema)], dd = bd.mo ? bd.mo[cd + ":" + $c.aplicacao] : null;
if (!dd) return { falta: true, texto: "instalação sem composição análoga (a SINAPI não tem peça análoga de DN igual ou acima em " + cd + ":" + $c.aplicacao + ")" };
return { codigo: dd[0], descricao: dd[1], observacao: dd[2], texto: "mão de obra da composição " + dd[0] + " (" + dd[2] + ")" };
}
function yb($c, ad, bd, cd) {
var dd = ad.insumos ? ad.insumos[vb($c)] : null; if (!dd || !dd.i) return null;
var ed = xb($c), fd = { status: "ok", chave: cd, rotulo: bd, codigo: dd.i[0], unidade: dd.i[1], descricao: dd.i[2], alternativas: 0, insumo: true }, gd = "material: insumo SINAPI " + dd.i[0];
if (ed && !ed.falta) { fd.moDe = { codigo: ed.codigo, descricao: ed.descricao, observacao: ed.observacao }; fd.observacao = gd + "; instalação: " + ed.texto; }
else { fd.moFalta = true; fd.observacao = gd + "; PENDÊNCIA: " + (ed ? ed.texto : "instalação sem composição análoga") + " — só o material entra no orçamento"; }
return fd;
}
function zb($c) { var ad = o[$c] || {}; return !!(ad.flexivel || ad.semSinapi || ad.secao || /^duto_/.test($c)); }
function Ab($c) {
var ad = lb(), bd = pb($c), cd = qb($c);
if (!ad || !ad.chaves) return { status: "pendente", chave: bd, rotulo: cd, motivo: "a tabela SINAPI das instalações (js/biminstsinapi.js) não carregou" };
var dd = f(ad.chaves[bd]).slice(), ed = null;
if ($c.semTabela) return { status: "pendente", chave: bd, rotulo: cd, motivo: $c.semTabela };
var fd = sb[$c.peca] ? Sb({ mercado: wb($c) }) : null;
if (!dd.length && sb[$c.peca] && !fd) {
var gd = {}; Object.keys($c).forEach(function (qd) { gd[qd] = $c[qd]; }); gd.peca = sb[$c.peca];
var hd = pb(gd), id = f(ad.chaves[hd]).slice();
if (id.length) { dd = id; ed = sb[$c.peca]; }
}
var jd = $c.peca === "tubo" ? ["pn", "classe", "iso", "bitola"] : (gc[$c.peca] || []);
jd.forEach(function (qd) { if ($c[qd] != null && $c[qd] !== "") dd = dd.filter(function (rd) { return !rd[3] || rd[3][qd] == null || rd[3][qd] === e($c[qd]); }); });
if (!dd.length && !f(ad.chaves[bd]).length) { var kd = yb($c, ad, cd, bd); if (kd) return kd; }
if (!dd.length) {
var ld = f(ad.chaves[bd]).length ? " com " + jd.filter(function (qd) { return $c[qd]; }).map(function (qd) { return qd.toUpperCase() + " " + $c[qd]; }).join(", ") : "";
return { status: "pendente", chave: bd, rotulo: cd, motivo: "sem composição SINAPI (" + (ad.fonte ? ad.fonte.mes : "") + ") para " + cd + ld + " — pendente (nunca a parecida)" };
}
dd.sort(function (qd, rd) { var sd = kb[(qd[3] && qd[3]["var"]) || ""], td = kb[(rd[3] && rd[3]["var"]) || ""]; return (sd - td) || (Number(qd[0]) - Number(rd[0])); });
var md = h("SinapiMapa", "./sinapimapa.js"), nd = dd[0][0];
if (md && md.classeDe) {
var od = md.classeDe(nd);
if (od !== "instalacao_trecho" && od !== "instalacao_peca") return { status: "pendente", chave: bd, rotulo: cd, motivo: "o código " + nd + " não está no mapa de instalações — pendente" };
}
var pd = { status: "ok", chave: bd, rotulo: cd, codigo: nd, unidade: dd[0][1], descricao: dd[0][2], alternativas: dd.length - 1 };
if (dd[0][3] && dd[0][3].obs) pd.observacao = dd[0][3].obs;
if (ed) { pd.substituto = ed; pd.observacao = (pd.observacao ? pd.observacao + " · " : "") + "a SINAPI não tem a " + C($c.peca, $c.material).toLowerCase() + ": vale a composição do " + C(ed, $c.material).toLowerCase() + " (peça equivalente de mesmo ângulo) — confira o preço do fabricante"; }
return pd;
}
function Bb($c) {
var ad = o[$c.material] || {};
if (ad.unidadeQto === "m") return { unidade: "m", quantidade: c($c.comprimento) };
if (ad.secao === "retangular") return { unidade: "m2", quantidade: c(2 * ($c.larg + $c.alt) * $c.comprimento) };
return { unidade: "m", quantidade: c(R($c)) };
}
function Cb($c) { return !!$c && $c.material === "pvc_descarga" && !!Sb({ mercado: "joelho90|pvc_descarga|" + e($c.dn) }); }
function Db($c) { return { status: "ok", chave: pb($c), rotulo: qb($c), codigo: "", unidade: "M", descricao: "incluso no kit do tubo de descida com joelho azul (orçado na linha do joelho azul)", alternativas: 0, incluso: true, observacao: "incluso no kit do tubo de descida (tubo + joelho azul + anéis)" }; }
function Eb($c) {
var ad = { peca: "tubo", sistema: $c.sistema, material: $c.material, aplicacao: $c.aplicacao, dn: $c.material === "duto_chapa" ? "-" : $c.dn, pn: $c.pn, classe: $c.classe, iso: $c.iso, bitola: $c.bitola, larg: $c.larg, alt: $c.alt };
var bd = o[$c.material] || {};
if ($c.sistema === "incendio" || $c.sistema === "industrial") ad.semTabela = "a SINAPI 06/2026 não tem composição mapeada para tubulação de " + ($c.sistema === "industrial" ? "fluido industrial" : "incêndio") + " — pendente (nunca a parecida: a de água é outro produto)";
if (bd.semSinapi) ad.semTabela = "a SINAPI 06/2026 não tem composição de " + bd.nome.toLowerCase() + " — pendente (nunca a parecida: outro material, outro produto)";
if (bd.alturas && bd.alturas.indexOf(Math.round($c.alt * 1000)) < 0) ad.semTabela = "a SINAPI 06/2026 só tem eletrocalha de altura " + bd.alturas.join(", ") + " mm (esta tem " + Math.round($c.alt * 1000) + " mm) — pendente (nunca a parecida)";
return ad;
}
function Fb($c) {
if ($c && $c.tipo === "te_reducao" && $c.dn2 && ($c.sistema === "esgoto" || $c.sistema === "pluvial" || $c.sistema === "ventilacao") && !Ea($c.material) && Da($c.material, "juncao_reducao", e($c.dn) + "x" + e($c.dn2))) {
var ad = {}; Object.keys($c).forEach(function (ed) { ad[ed] = $c[ed]; }); ad.tipo = "juncao_reducao"; ad.nome = C("juncao_reducao", $c.material);
return [ad];
}
if ($c && $c.tipo === "juncao" && $c.material === "pvc_esgoto" && Number($c.dn2) === 40 && (Number($c.dn) === 75 || Number($c.dn) === 100)) {
var bd = {}, cd = {}; Object.keys($c).forEach(function (ed) { bd[ed] = $c[ed]; cd[ed] = $c[ed]; });
bd.dn2 = "50"; bd.partede = $c.dn + "x40";
cd.tipo = "reducao"; cd.dn = "50"; cd.dn2 = "40"; cd.id = $c.id + ":bucha"; cd.partede = $c.dn + "x40"; cd.nome = "Bucha de redução longa 50 × 40 (derivação da junção " + $c.dn + " × 40)";
return [bd, cd];
}
if ($c && $c.tipo === "joelho90_visita" && $c.dn2) {
var dd = {}; Object.keys($c).forEach(function (ed) { dd[ed] = $c[ed]; });
dd.tipo = "plug"; dd.dn = Number($c.dn2); dd.dn2 = 0; dd.id = $c.id + ":plug"; dd.partede = $c.dn + "x" + $c.dn2; dd.nome = C("plug", $c.material);
return [$c, dd];
}
return Hb($c) || [$c];
}
function Gb($c) { var ad = Jb($c); return !ad.semTabela && (Ab(ad).status === "ok" || !!Sb(ad)); }
function Hb($c) {
if (!$c || $c.tipo !== "te_reducao" || !$c.dn2 || $c.incluso || L($c.sistema) !== "agua" || zb($c.material) || Gb($c)) return null;
var ad = Math.round(b($c.dn, 0)), bd = Math.round(b($c.dn2, 0)), cd = ad + "x" + bd, dd, ed, fd;
if (!(ad > bd && bd > 0)) return null;
function gd(id, jd, kd, ld) {
var md = {}; Object.keys($c).forEach(function (nd) { md[nd] = $c[nd]; });
md.tipo = id; md.dn = jd; md.dn2 = kd || 0; md.partede = cd; if (ld) md.id = $c.id + ":bucha" + (ld > 1 ? ld : "");
md.nome = C(id, $c.material);
return md;
}
function hd(id) { return id.every(Gb) ? id : null; }
dd = f((o[$c.material] || {}).dns).map(Number).filter(function (id) { return id > bd && id < ad; }).sort(function (id, jd) { return id - jd; });
for (fd = 0; fd < dd.length; fd++) { ed = hd([gd("te_reducao", ad, dd[fd]), gd("reducao", dd[fd], bd, 1)]); if (ed) return ed; }
ed = hd([gd("te", ad), gd("reducao", ad, bd, 1)]); if (ed) return ed;
for (fd = 0; fd < dd.length; fd++) { ed = hd([gd("te", ad), gd("reducao", ad, dd[fd], 1), gd("reducao", dd[fd], bd, 2)]); if (ed) return ed; }
return null;
}
function Ib($c) {
var ad = Fb($c), bd = ad.map(function (ed) { var fd = Jb(ed), gd = fd.semTabela ? { status: "pendente", rotulo: qb(fd), motivo: fd.semTabela } : Ab(fd), hd = gd.status === "ok" ? null : Sb(fd);
return { p: ed, s: gd, m: hd, tx: ed.nome + " " + ed.dn + (ed.dn2 ? " × " + ed.dn2 : "") }; });
if (bd.length === 1) {
if (!bd[0].m) return bd[0].s;
var cd = {}; Object.keys(bd[0].s).forEach(function (ed) { cd[ed] = bd[0].s[ed]; }); cd.motivo = (cd.motivo ? cd.motivo + " — " : "") + bd[0].m.texto + ": R$ " + bd[0].m.valor.toFixed(2).replace(".", ","); return cd;
}
var dd = { status: bd.every(function (ed) { return ed.s.status === "ok"; }) ? "ok" : "pendente", unidade: "UN", alternativas: 0, rotulo: $c.nome + " DN " + $c.dn + ($c.dn2 ? " × " + $c.dn2 : ""),
codigo: bd.map(function (ed) { return ed.s.codigo || (ed.m ? "ref. de mercado" : "pendente"); }).join(" + "), descricao: bd.map(function (ed) { return ed.s.descricao || ed.tx; }).join(" + "),
observacao: "montagem com " + bd.map(function (ed) { return ed.tx.toLowerCase(); }).join(" + ") + ($c.tipo === "joelho90_visita" ? " (o plug fecha a boca de visita)" : " (a SINAPI não tem a peça " + $c.dn + " × " + $c.dn2 + ")") };
if (dd.status !== "ok") dd.motivo = dd.observacao + ": " + bd.filter(function (ed) { return ed.s.status !== "ok"; }).map(function (ed) { return ed.m ? ed.m.texto : ed.s.motivo; }).join("; ");
return dd;
}
function Jb($c) {
var ad = o[$c.material] || {};
if (ad.semSinapi) return { peca: $c.tipo, sistema: $c.sistema, material: $c.material, aplicacao: $c.aplicacao, dn: $c.dn, dn2: $c.dn2, mercado: vb({ peca: $c.tipo, material: $c.material, dn: $c.dn, dn2: $c.dn2 }), semTabela: "a SINAPI 06/2026 não tem composição de conexão de " + ad.nome.toLowerCase() + " — pendente" };
if (/^duto_/.test($c.material)) return { peca: $c.tipo, sistema: $c.sistema, material: $c.material, aplicacao: $c.aplicacao, dn: $c.dn, dn2: $c.dn2, semTabela: "conexão de duto é orçada em m² de chapa (SINAPI \"curva, redução ou tê\"): a área depende do raio e do comprimento da peça — informe no orçamento" };
var bd = { peca: $c.tipo, sistema: $c.sistema, material: $c.material, aplicacao: $c.aplicacao, dn: $c.dn, dn2: $c.dn2, nomeMat: ad.nome };
if (ad.larguras && $c.aplicacao === "vertical") bd.semTabela = "curva/tê VERTICAL de eletrocalha: a SINAPI 06/2026 só tem as peças horizontais — pendente (orce à parte)";
if ($c.tipo === "te_inspecao" && $c.material === "pvc_esgoto") bd.mercado = "te_inspecao_esgoto|" + $c.dn;
if (sb[$c.tipo]) bd.mercado = wb(bd);
else if (!bd.mercado) bd.mercado = vb(bd);
return bd;
}
var Kb = { insumos: { "1/2": "39712", "3/4": "39715", "1": "39714", "1 1/4": "39708", "1 1/2": "39707" }, coeficiente: 1.022727, coefFonte: "SINAPI 97329 (insumo de isolamento por metro de tubo)",
descricao: "Tubo de espuma de polietileno expandido flexível para isolamento térmico de água quente, E = 10 mm" };
var Lb = [[32, "90453", 40], [40, "104783", 50], [50, "90454", 75], [75, "90455", 100], [100, "104784", 150]];
function Mb($c) {
var ad = Lb.filter(function (cd) { return $c <= cd[0] + 1e-6; })[0];
if (!ad) return { status: "pendente", chave: "passante|" + $c, rotulo: "Passante na laje para tubo DN " + $c, motivo: "passante na laje para tubo DN " + $c + ": a SINAPI 06/2026 só tem passante tipo tubo até tubulação de 100 mm — pendente (nunca a parecida)" };
var bd = "PASSANTE TIPO TUBO COM DIÂMETRO DE " + ad[2] + " MM, FIXADO EM LAJE, PARA PASSAGEM DE TUBULAÇÕES COM NO MÁXIMO " + ad[0] + " MM DE DIÂMETRO. AF_09/2023";
return { status: "ok", chave: "passante|" + ad[0], rotulo: "Passante na laje Ø " + ad[2] + " mm (tubo até " + ad[0] + " mm)", codigo: ad[1], unidade: "UN", descricao: bd, alternativas: 0 };
}
function Nb($c) { return b($c.dn, 0); }
var Ob = { classes: [100, 150, 250], insumos: { "100": [[0.2, "11735", "100 MM X 200 MM"]], "150": [[0.15, "11737", "150 MM X 150 MM"], [0.2, "11738", "150 MM X 200 MM"]] }, comercial: 0.2,
descricao: "Prolongamento / prolongador para caixa sifonada, PVC (NBR 5688), cortado na medida" };
function Pb($c) {
if (!$c || !/^(caixa_sifonada|ralo_)/.test(e($c.peca))) return 0;
var ad = h("HidGeo", "./biminstgeo.js"), bd = null; try { bd = ad && ad.cotasPeca ? ad.cotasPeca($c) : null; } catch (fd) { bd = null; }
var cd = bd ? b(bd.diam, 0) : b(e($c.dn).split("x")[0], 0); if (!(cd > 0)) return 0;
var dd = Ob.classes.slice().sort(function (fd, gd) { return Math.abs(fd - cd) - Math.abs(gd - cd); })[0], ed = Ob.insumos[String(dd)];
return ed ? Ob.comercial : 0;
}
function Qb($c) {
var ad = $c && $c.corpo, bd = ad ? b(ad.prolongador, 0) : 0; if (!(bd > 0)) return null;
var cd = Ob.classes.slice().sort(function (hd, id) { return Math.abs(hd - b(ad.diam, 0)) - Math.abs(id - b(ad.diam, 0)); })[0], dd = Ob.insumos[String(cd)];
var ed = Math.ceil(bd / Ob.comercial - 1e-6), fd = { peca: "prolongador_cs", sistema: $c.sistema, material: "pvc_esgoto", aplicacao: $c.sistema, dn: String(cd) };
if (!dd) return { item: fd, n: ed, comprimento: bd, sinapi: { status: "pendente", chave: "prolongador|" + cd, rotulo: "Prolongador Ø " + cd, motivo: "prolongador da caixa Ø " + cd + ": sem insumo SINAPI 06/2026 (só Ø 100 e Ø 150) — pendente" } };
var gd = ed === 1 ? (dd.filter(function (hd) { return bd <= hd[0] + 1e-6; })[0] || dd[dd.length - 1]) : dd[dd.length - 1];
return { item: fd, n: ed, comprimento: bd, emenda: ed > 1, sinapi: { status: "ok", chave: "prolongador|" + cd + "|" + gd[1], rotulo: "Prolongador para caixa sifonada Ø " + cd + " (" + gd[2] + ")", codigo: gd[1], unidade: "UN", descricao: "PROLONGAMENTO / PROLONGADOR PARA CAIXA SIFONADA, PVC, " + gd[2] + " (NBR 5688)", insumo: true, alternativas: 0,
observacao: (ed > 1 ? ed + " peças emendadas" : "1 peça") + " para " + Math.round(bd * 1000) + " mm (corpo na cota da tubulação; " + Ob.descricao + ")" } };
}
function Rb($c) {
var ad = (ec[$c.material] || {})[$c.dn], bd = ad ? Kb.insumos[ad] : null;
if (!bd) return { status: "pendente", chave: "isolamento|" + $c.material + "|" + $c.dn, rotulo: "Isolamento térmico DN " + $c.dn, motivo: "isolamento térmico do tubo " + $c.material + " DN " + $c.dn + ": sem a bitola do insumo SINAPI — pendente" };
return { status: "ok", chave: "isolamento|" + ad, rotulo: Kb.descricao + ", DN " + ad + "\"", codigo: bd, unidade: "M", descricao: Kb.descricao + ", DN " + ad + "\"", insumo: true, alternativas: 0,
observacao: "metro de isolamento = metro de tubo × " + Kb.coeficiente + " (" + Kb.coefFonte + ")" };
}
function Sb($c) {
var ad = a.HidPrecoMercado || null;
if ($c && $c.mercadoDireto) return $c.mercadoDireto;
if (!ad || !$c) return null;
if ($c.mercadoSoma) return ad.soma($c.mercadoSoma, $c.mercadoRotulo);
return $c.mercado && ad.ref ? ad.ref($c.mercado) : null;
}
function Tb($c) {
var ad = /(\d+)\s*-\s*A/i.exec(e($c)), bd = /(\d+)\s*-\s*B/i.exec(e($c)), cd = ad ? Number(ad[1]) : 2, dd = bd ? Number(bd[1]) : 20;
return dd >= 40 ? "abc-40b" : (cd >= 3 ? "abc6-3a" : "abc4");
}
function Ub($c, ad, bd) {
var cd = Tb($c.capacidade), dd = null;
try { dd = typeof ad === "function" ? ad("inc-extintor", cd, {}) : null; } catch (hd) { dd = null; }
var ed = dd && dd.valores ? dd.valores : null, fd = ed ? b(ed.Preco_unitario, 0) : 0;
if (!ed || !(fd > 0)) return;
bd.nome = "Extintor portátil de pó ABC (Hidro) — " + cd + " " + (e(ed.Capacidade_extintora) || "");
bd.chaveExtra = cd;
var gd = e(ed.Fonte_preco) + (e(ed.Data_preco) ? " (" + e(ed.Data_preco) + ")" : "");
bd.mercadoDireto = { id: e(ed.Peca_catalogo) || ("INC-EXT-" + cd), valor: fd, unidade: "un", texto: gd, data: e(ed.Data_preco), url: "", provisorio: ed.Preco_provisorio === true,
motivo: e(ed.Motivo_preco), criterio: "mesmo preço da família inc-extintor (" + cd + "): maior preço público lido, fornecimento sem montagem" + ($c.capacidade ? "" : "; peça sem capacidade gravada (projeto antigo): 2-A:20-B:C") };
}
function Vb($c, ad) {
return f(ad && ad.familias).some(function (bd) {
return bd && /inc-extintor(?!-apoio|-esp)/.test(e(bd.famId)) && Math.abs(b(bd.x, 0) - $c.x) <= 0.5 && Math.abs(b(bd.z, 0) - $c.z) <= 0.5 && Math.abs(b(bd.y, 0) - $c.y) <= 2.5;
});
}
function Wb($c, ad) {
var bd = { peca: $c.peca, sistema: $c.sistema, material: $c.material, aplicacao: $c.aplicacao, dn: $c.dn };
if ($c.peca === "caixa_inspecao") {
var cd = h("HidCI", "./hidcigeo.js"), dd = cd && cd.orcamento ? cd.orcamento($c) : null;
if (!dd) { bd.semTabela = "caixa de inspeção: o motor da caixa (js/hidcigeo.js) não carregou — pendente"; return bd; }
bd.nome = dd.nome; bd.chaveExtra = dd.chaveExtra;
if (dd.composicoes) bd.composicoes = dd.composicoes;
if (dd.semTabela) bd.semTabela = dd.semTabela;
if (dd.mercadoSoma) { bd.mercadoSoma = dd.mercadoSoma; bd.mercadoRotulo = dd.mercadoRotulo; }
return bd;
}
if ($c.peca === "espera_maquina") { bd.peca = "joelho90"; bd.material = "pvc_esgoto"; bd.aplicacao = "ramal"; bd.dn = "50"; bd.nome = "Joelho 90° PVC esgoto DN 50 (pé da espera da máquina de lavar roupa)"; return bd; }
if ((t[$c.peca] || {}).semSinapi) bd.semTabela = "a SINAPI 06/2026 não tem composição mapeada para " + t[$c.peca].nome.toLowerCase() + " — pendente (nunca a parecida)";
if ($c.peca === "extintor") Ub($c, ad, bd);
return bd;
}
function Xb($c) { var ad = {}; f($c && $c.juntas).forEach(function (bd) { if (bd && bd.junta === "direta") ad[String(bd.trecho)] = 1; }); return ad; }
function Yb($c, ad) {
var bd = eb($c, ad);
var cd = {}, dd = [], ed = {}, fd = [], gd = {}, hd = [], id = {}, jd = {}, kd = [];
function ld(Ed) { return id[Ed] || (id[Ed] = { sistema: Ed, nome: i[Ed].nome, cor: i[Ed].cor, metros: 0, conexoes: 0, pecas: 0 }); }
var md = Xb(bd), nd = [];
bd.trechos.forEach(function (Ed) {
if (md[String(Ed.id)]) { nd.push({ trecho: Ed.id, sistema: Ed.sistema, dn: Ed.dn, comprimento: c(Ed.comprimento), motivo: "junta direta: a ponta da conexão entra na bolsa da peça seguinte, sem tubo" }); return; }
var Fd = Eb(Ed), Gd = Bb(Ed);
var Hd = [Ed.sistema, Ed.material, Ed.material === "duto_chapa" ? d(Ed.larg) + "x" + d(Ed.alt) : Ed.dn, Ed.aplicacao, Ed.pn || "", Ed.classe || "", Ed.iso || "", Ed.bitola || ""].join("|");
var Id = cd[Hd];
if (!Id) { Id = cd[Hd] = { sistema: Ed.sistema, material: Ed.material, dn: Ed.dn, larg: Ed.larg, alt: Ed.alt, aplicacao: Ed.aplicacao, pn: Ed.pn, classe: Ed.classe, iso: Ed.iso, bitola: Ed.bitola, n: 0, metros: 0, quantidade: 0, unidade: Gd.unidade, trechos: [], sinapi: Cb(Ed) ? Db(Fd) : Ab(Fd) }; dd.push(Hd); }
Id.n++; Id.metros = c(Id.metros + R(Ed)); Id.quantidade = c(Id.quantidade + Gd.quantidade); Id.trechos.push(Ed.id);
ld(Ed.sistema).metros = c(ld(Ed.sistema).metros + R(Ed));
});
var od = []; bd.conexoes.concat(f(bd.luvasQto), f(bd.extrasQto)).forEach(function (Ed) { Fb(Ed).forEach(function (Fd) { od.push(Fd); }); });
od.forEach(function (Ed) {
var Fd = [Ed.sistema, Ed.material, Ed.tipo, Ed.dn, Ed.dn2 || "", Ed.aplicacao, Ed.incluso ? "incl" : ""].join("|");
var Gd = ed[Fd];
if (!Gd) {
var Hd = Jb(Ed);
Gd = ed[Fd] = { tipo: Ed.tipo, nome: Ed.nome, sistema: Ed.sistema, material: Ed.material, dn: Ed.dn, dn2: Ed.dn2, aplicacao: Ed.aplicacao, n: 0, ids: [],
sinapi: Ed.incluso ? { status: "ok", chave: pb(Hd), rotulo: qb(Hd), codigo: Ed.inclusoCodigo, unidade: "UN", descricao: "orçado nos serviços da caixa d'água (Barrilete)", alternativas: 0, incluso: true, observacao: Ed.incluso } : (Hd.semTabela ? { status: "pendente", chave: pb(Hd), rotulo: qb(Hd), motivo: Hd.semTabela } : Ab(Hd)) };
if (Ed.premissa) Gd.premissa = Ed.premissa;
if (Ed.incluso) Gd.incluso = Ed.incluso;
if (Ed.chave) Gd.chave = Ed.chave;
if (Gd.sinapi.status !== "ok") { var Id = Sb(Hd); if (Id) { Gd.mercado = Id; var Jd = xb(Hd); if (Jd) { if (Jd.falta) Gd.moFalta = Jd.texto; else Gd.moDe = Jd; } } }
if (Gd.sinapi.status === "ok" && Gd.sinapi.moDe) Gd.moDe = Gd.sinapi.moDe;
if (Gd.sinapi.status === "ok" && Gd.sinapi.moFalta) Gd.moFalta = Gd.sinapi.observacao;
fd.push(Fd);
}
Gd.n++; Gd.ids.push(Ed.id); ld(Ed.sistema).conexoes++;
});
bd.pecas.forEach(function (Ed) {
if (Ed.peca === "extintor" && Vb(Ed, $c)) return;
var Fd = Wb(Ed, ad), Gd = [Ed.peca, Ed.sistema, Ed.material, Ed.dn, Ed.aplicacao, Fd.chaveExtra || ""].join("|");
var Hd = gd[Gd];
if (!Hd) {
Hd = gd[Gd] = { peca: Ed.peca, nome: Fd.nome || t[Ed.peca].nome, sistema: Ed.sistema, material: Ed.material, dn: Ed.dn, aplicacao: Ed.aplicacao, n: 0, ids: [], sinapi: Fd.composicoes ? Fd.composicoes[0] : Ab(Fd) };
if (Fd.composicoes) Hd.composicoes = Fd.composicoes;
if (Hd.sinapi.status !== "ok") { var Id = Sb(Fd); if (Id) Hd.mercado = Id; }
hd.push(Gd);
}
Hd.n++; Hd.ids.push(Ed.id); ld(Ed.sistema).pecas++;
var Jd = Qb(Ed);
if (Jd) { var Kd = Jd.sinapi.chave, Ld = jd[Kd]; if (!Ld) { Ld = jd[Kd] = { peca: "prolongador_cs", nome: Jd.sinapi.rotulo, sistema: Ed.sistema, dn: Jd.item.dn, n: 0, quantidade: 0, unidade: "UN", ids: [], comprimentos: [], emendas: 0, sinapi: Jd.sinapi }; kd.push(Kd); }
Ld.n++; Ld.quantidade += Jd.n; Ld.ids.push(Ed.id); Ld.comprimentos.push(c(Jd.comprimento)); if (Jd.emenda) Ld.emendas++; }
});
var pd = {}, qd = [];
bd.trechos.forEach(function (Ed) {
if (!Ed.isolamento || md[String(Ed.id)]) return;
var Fd = Rb(Ed), Gd = Fd.chave, Hd = pd[Gd];
if (!Hd) { Hd = pd[Gd] = { sistema: Ed.sistema, material: Ed.material, dn: Ed.dn, n: 0, metros: 0, quantidade: 0, unidade: "m", coeficiente: Kb.coeficiente, trechos: [], sinapi: Fd }; qd.push(Gd); }
Hd.n++; Hd.metros = c(Hd.metros + Ed.comprimento); Hd.quantidade = c(Hd.metros * Kb.coeficiente); Hd.trechos.push(Ed.id);
});
var rd = {}, sd = [];
bd.trechos.forEach(function (Ed) {
f(Ed.passantes).forEach(function (Fd) {
var Gd = Mb(Nb(Ed)), Hd = Gd.chave, Id = rd[Hd];
if (!Id) { Id = rd[Hd] = { peca: "passante_laje", nome: Gd.rotulo, sistema: Ed.sistema, dn: Ed.dn, n: 0, quantidade: 0, unidade: "UN", ids: [], lajes: [], sinapi: Gd }; sd.push(Hd); }
Id.n++; Id.quantidade++; Id.ids.push(Ed.id); if (Id.lajes.indexOf(Fd.laje) < 0) Id.lajes.push(Fd.laje);
});
});
var td = {}, ud = [], vd = h("HidEmbutido", "./biminstembutido.js");
if (vd && vd.rasgos) { try { vd.rasgos($c, ad).forEach(function (Ed) { Ed.linhas.forEach(function (Fd) {
var Gd = Fd.chave + "|" + Ed.dn, Hd = td[Gd];
if (!Hd) { Hd = td[Gd] = { peca: "rasgo_alvenaria", nome: Fd.rotulo || Fd.chave, sistema: Ed.sistema, dn: Ed.dn, n: 0, metros: 0, quantidade: 0, unidade: "m", ids: [], sinapi: Fd }; ud.push(Gd); }
Hd.n++; Hd.metros = c(Hd.metros + Ed.metros); Hd.quantidade = Hd.metros; Hd.ids.push(Ed.id);
}); }); } catch (Ed) {} }
var wd = {}, xd = [], yd = {}, zd = [];
f(bd.acessorios).forEach(function (Ed) {
var Fd = rc(Ed), Gd = [Ed.acessorio, Ed.sistema, Fd.material, Fd.aplicacao, Fd.dn].join("|");
var Hd = wd[Gd];
if (!Hd) { Hd = wd[Gd] = { acessorio: Ed.acessorio, nome: $b[Ed.acessorio].nome, variante: Ed.variante, sistema: Ed.sistema, dn: Ed.dn, material: Fd.material, aplicacao: Fd.aplicacao, dnSinapi: Fd.dn, n: 0, ids: [], sinapi: Ab(Fd) }; if (Hd.sinapi.status !== "ok") { var Id = Sb(Fd); if (Id) Hd.mercado = Id; } xd.push(Gd); }
Hd.n++; Hd.ids.push(Ed.id); ld(Ed.sistema).pecas++;
});
xc($c, ad).forEach(function (Ed) {
if (Ed.item.material === "fita_led" && Ed.item.composicoes) {
Ed.item.composicoes.forEach(function (Id) {
var Jd = ["fita", Id.codigo || "", Id.status, Id.rotulo, Id.unidadeQto].join("|"), Kd = yd[Jd];
if (!Kd) { Kd = yd[Jd] = { peca: Ed.item.peca, nome: fc[Ed.item.peca].nome, material: Ed.item.material, aplicacao: Ed.item.aplicacao, dn: Ed.item.dn, n: 0, ids: [], quantidade: 0, unidade: Id.unidadeQto || "un", aDefinir: !!Id.aDefinir, sinapi: Id, rotulo: Id.rotulo }; zd.push(Jd); }
Kd.n++; Kd.ids.push(Ed.id); if (Id.aDefinir || Kd.quantidade === null) Kd.quantidade = null; else Kd.quantidade += Id.qtd != null ? Id.qtd : 1;
});
return;
}
var Fd = Ed.item, Gd = [Fd.peca, Fd.material, Fd.aplicacao, Fd.dn, Fd.placa || "", Fd.corrente || "", Fd.composicoes ? Fd.composicoes.map(function (Id) { return Id.codigo; }).join("+") : ""].join("|");
var Hd = yd[Gd];
if (!Hd) { Hd = yd[Gd] = { peca: Fd.peca, nome: fc[Fd.peca].nome, material: Fd.material, aplicacao: Fd.aplicacao, dn: Fd.dn, placa: Fd.placa, corrente: Fd.corrente, n: 0, ids: [], sinapi: Fd.composicoes ? Fd.composicoes[0] : Ab(Fd), rotulo: Fc(Fd) }; if (Fd.composicoes) Hd.composicoes = Fd.composicoes; zd.push(Gd); }
Hd.n++; Hd.ids.push(Ed.id);
if (Fd.peca === "tomada" && Fd.altura != null) { Hd.altMin = Hd.altMin == null ? Fd.altura : Math.min(Hd.altMin, Fd.altura); Hd.altMax = Hd.altMax == null ? Fd.altura : Math.max(Hd.altMax, Fd.altura); }
});
zd.forEach(function (Ed) { var Fd = yd[Ed]; if (Fd.peca === "tomada" && Fd.altMin != null) { Fd.rotulo = Fc(Fd); if (Fd.sinapi && Fd.sinapi.rotulo) { var Gd = {}; Object.keys(Fd.sinapi).forEach(function (Hd) { Gd[Hd] = Fd.sinapi[Hd]; }); Gd.rotulo = Fd.rotulo; Fd.sinapi = Gd; } } });
var Ad = h("EleCircuitos", "./elecircuitos.js"), Bd = !!(Ad && Ad.cuidaDoCabo && Ad.cuidaDoCabo($c, ad));
var Cd = h("EletIlum", "./eletilum.js"), Dd = !Bd && Cd && Cd.cabos ? Cd.cabos($c).map(function (Ed) {
var Fd = { peca: "cabo", sistema: "", material: Ed.material, aplicacao: "terminal", dn: String(Ed.secao) };
Ed.sinapi = Ab(Fd); Ed.rotulo = qb(Fd); Ed.unidade = "m"; Ed.quantidade = Ed.metros; return Ed;
}) : [];
return {
cabos: Dd, caboDoProjeto: Bd,
acessorios: xd.map(function (Ed) { return wd[Ed]; }),
dispositivos: zd.map(function (Ed) { return yd[Ed]; }),
isolamentos: qd.map(function (Ed) { return pd[Ed]; }),
passantes: sd.map(function (Ed) { return rd[Ed]; }),
rasgos: ud.map(function (Ed) { return td[Ed]; }),
prolongadores: kd.map(function (Ed) { return jd[Ed]; }),
tubos: dd.map(function (Ed) { return cd[Ed]; }), semTubo: nd,
conexoes: fd.map(function (Ed) { return ed[Ed]; }),
premissas: fd.map(function (Ed) { return ed[Ed]; }).filter(function (Ed) { return Ed.premissa; }).map(function (Ed) { return { item: Ed.nome + " " + Ed.dn + (Ed.dn2 ? " × " + Ed.dn2 + "\"" : ""), valor: Ed.premissa, n: Ed.n }; }),
pontosSemRosca: f(bd.pontosSemRosca).map(function (Ed) { var Fd = {}; Object.keys(Ed).forEach(function (Gd) { Fd[Gd] = Ed[Gd]; }); Fd.texto = Va(Ed); return Fd; }),
pecas: hd.map(function (Ed) { return gd[Ed]; }),
porSistema: Object.keys(id).map(function (Ed) { return id[Ed]; }),
ligacoes: bd.ligacoes.length, pontasLivres: bd.pontasLivres.length, conectoresLivres: bd.conectoresLivres.length,
avisos: bd.avisos.map(function (Ed) { return Ed.texto; }).concat(bd.trechos.reduce(function (Ed, Fd) { return Ed.concat(Fd.avisos.map(function (Gd) { return "trecho " + Fd.id + ": " + Gd; })); }, []))
.concat(f(bd.acessorios).reduce(function (Ed, Fd) { return Ed.concat(Fd.avisos.map(function (Gd) { return $b[Fd.acessorio].nome.toLowerCase() + " " + Fd.id + ": " + Gd; })); }, [])),
rede: bd
};
}
function Zb($c, ad) {
var bd = eb($c, ad), cd = [];
function dd(jd, kd, ld, md, nd) {
var od = { id: jd, rotulo: nd.rotulo || qb(kd), unidade: md, quantidade: ld, sistema: kd.sistema || "", pecaOrc: kd.peca || "" };
if (nd.status === "ok") { od.codigo = nd.codigo; od.descricao = nd.descricao; od.alternativas = nd.alternativas; if (nd.observacao) od.observacao = nd.observacao;
if (nd.moDe) od.moDe = nd.moDe; if (nd.moFalta) od.moFalta = nd.observacao;
if (nd.mercadoSemPreco) { od.mercadoSemPrecoId = nd.mercadoSemPreco; var pd = a.HidPrecoMercado || null, qd = pd && pd.ref ? pd.ref(nd.mercadoSemPreco) : null; if (qd) od.mercadoSemPreco = qd; } }
else {
od.codigo = ""; od.motivo = nd.motivo;
var rd = Sb(kd); if (rd) { od.referenciaMercado = rd; var sd = xb(kd); if (sd) { if (sd.falta) od.moFalta = sd.texto; else od.moDe = sd; } }
else if (kd.peca === "cruzeta" || kd.peca === "juncao_dupla") od.semPrecoBase = true;
}
cd.push(od);
}
var ed = Xb(bd);
bd.trechos.forEach(function (jd) { var kd = Eb(jd), ld = Bb(jd);
if (Cb(jd)) return;
if (!ed[String(jd.id)]) dd(jd.id, kd, ld.quantidade, ld.unidade, Ab(kd));
if (jd.isolamento && !ed[String(jd.id)]) dd(jd.id, kd, c(jd.comprimento * Kb.coeficiente), "m", Rb(jd));
f(jd.passantes).forEach(function () { dd(jd.id, { peca: "passante_laje", sistema: jd.sistema, material: jd.material, dn: jd.dn }, 1, "un", Mb(Nb(jd))); });
});
var fd = h("HidEmbutido", "./biminstembutido.js");
if (fd && fd.rasgos) { try { fd.rasgos($c, ad).forEach(function (jd) { jd.linhas.forEach(function (kd) { dd(jd.id, { peca: "rasgo_alvenaria", sistema: jd.sistema, material: jd.material, dn: jd.dn }, jd.metros, "m", kd); }); }); } catch (jd) {} }
var gd = []; bd.conexoes.concat(f(bd.luvasQto), f(bd.extrasQto)).forEach(function (jd) { Fb(jd).forEach(function (kd) { gd.push(kd); }); });
gd.forEach(function (jd) {
if (jd.incluso) return;
var kd = Jb(jd);
dd(jd.id, kd, 1, "un", kd.semTabela ? { status: "pendente", rotulo: qb(kd), motivo: kd.semTabela } : Ab(kd));
});
f(bd.pontosSemRosca).forEach(function (jd) { cd.push({ id: e(jd.famInst) + ":" + e(jd.conector), rotulo: "Peça de ligação do ponto de água (" + e(jd.famId) + ")", unidade: "un", quantidade: 1, codigo: "", motivo: Va(jd) }); });
bd.pecas.forEach(function (jd) {
if (jd.peca === "extintor" && Vb(jd, $c)) return;
var kd = Wb(jd, ad);
if (kd.composicoes) { kd.composicoes.forEach(function (md) { dd(jd.id, kd, md.qtd != null ? md.qtd : 1, md.unidadeQto || "un", md); }); return; }
dd(jd.id, kd, 1, "un", Ab(kd));
var ld = Qb(jd); if (ld) dd(jd.id, ld.item, ld.n, "un", ld.sinapi);
});
f(bd.acessorios).forEach(function (jd) { var kd = rc(jd); dd(jd.id, kd, 1, "un", Ab(kd)); });
xc($c, ad).forEach(function (jd) {
if (jd.item.composicoes) { jd.item.composicoes.forEach(function (kd) { dd(jd.id, jd.item, kd.qtd != null ? kd.qtd : 1, kd.unidadeQto || "un", kd); }); return; }
dd(jd.id, jd.item, 1, "un", Ab(jd.item));
});
var hd = {}; bd.trechos.forEach(function (jd) { hd[jd.id] = jd; });
var id = h("EleCircuitos", "./elecircuitos.js");
if (!(id && id.cuidaDoCabo && id.cuidaDoCabo($c, ad))) f($c && $c.instalacoes && $c.instalacoes.ligacoes).forEach(function (jd) {
Object.keys(jd.fiacao || {}).forEach(function (kd) {
var ld = hd[kd], md = jd.fiacao[kd]; if (!ld || !md || !(b(md.n, 0) > 0)) return;
var nd = { peca: "cabo", sistema: "", material: "cobre_450_750", aplicacao: "terminal", dn: String(b(jd.secao, 1.5)) };
dd(kd, nd, c(R(ld) * b(md.n, 0)), "m", Ab(nd));
});
});
return cd;
}
function _b($c, ad) {
ad = ad || {};
var bd = ($c && $c.instalacoes) || { trechos: [], pecas: [] };
var cd = b(ad.yFundo, -Infinity), dd = b(ad.yCorte, Infinity), ed = b(ad.yTopo, dd + 3);
var fd = { linhas: [], simbolos: [], textos: [] };
var gd = {}, hd = f(bd.ligacoes);
hd.forEach(function (pd) { Object.keys(pd.fiacao || {}).forEach(function (qd) { gd[qd] = pd.fiacao[qd].n + "#" + String(b(pd.secao, 1.5)).replace(".", ","); }); });
var id = null; try { var jd = h("HidCores", "./bimcoreshid.js"); if (jd && ad.rede) id = jd.mapa(ad.rede, $c); } catch (pd) { id = null; }
f(bd.trechos).forEach(function (pd) {
var qd = Math.min(pd.p1.y, pd.p2.y), rd = Math.max(pd.p1.y, pd.p2.y);
if (rd < cd - 1e-6 || qd > ed + 1e-6) return;
var sd = i[pd.sistema], td = qd > dd + 1e-6;
if (id && id[pd.id]) sd = { cor: id[pd.id], abrev: sd.abrev, gravidade: sd.gravidade, linha: sd.linha, nome: sd.nome, grupo: sd.grupo };
var ud = o[pd.material] || {};
var vd = ud.secao === "retangular" ? pd.larg : pd.diametro;
if (pd.vertical) { fd.simbolos.push({ tipo: "prumada", x: c(pd.p1.x), y: c(pd.p1.z), r: c(Math.max(vd, 0.05) / 2 + 0.02), cor: sd.cor, id: pd.id, sistema: pd.sistema }); }
else fd.linhas.push({ seg: [c(pd.p1.x), c(pd.p1.z), c(pd.p2.x), c(pd.p2.z)], cor: sd.cor, tracejado: td, largura: c(vd), sistema: pd.sistema, id: pd.id });
if (!pd.vertical && pd.comprimentoH >= 0.6) {
var wd = ud.secao === "retangular" ? Math.round(pd.larg * 100) + "×" + Math.round(pd.alt * 100) : (sd.abrev + " Ø" + pd.dn);
if (sd.gravidade && pd.inclinacao != null) wd += " i=" + U(pd.inclinacao);
var xd = h("BimInstPadrao", "./biminstpadrao.js");
if (xd && xd.pronto && xd.pronto() && ud.secao !== "retangular" && n()) { var yd = xd.rotuloTrecho({ sistema: pd.sistema, dn: pd.dn, inclinacao: sd.gravidade ? pd.inclinacao : null }); if (yd) wd = yd; }
if (gd[pd.id]) wd += " · " + gd[pd.id];
var zd = Math.atan2(pd.p2.z - pd.p1.z, pd.p2.x - pd.p1.x) * 180 / Math.PI;
if (zd > 90) zd -= 180; if (zd < -90) zd += 180;
if (!(ad.semRotulo && ad.semRotulo[pd.id])) fd.textos.push({ x: c((pd.p1.x + pd.p2.x) / 2), y: c((pd.p1.z + pd.p2.z) / 2), t: wd, cor: sd.cor, rot: d(zd), sistema: pd.sistema });
}
});
var kd = ad.rede || ad.prumadas ? h("HidPrumadas", "./hidprumadas.js") : null;
if (kd) {
kd.nomear($c, null, {}).lista.forEach(function (pd) {
if (pd.ymax < cd - 1e-6 || pd.ymin > ed + 1e-6 || (ad.semRotulo && ad.semRotulo[pd.chave])) return;
var qd = i[pd.sistema]; if (!qd) return;
fd.textos.push({ x: c(pd.x + 0.15), y: c(pd.z - 0.12), t: pd.nome, cor: qd.cor, rot: 0, id: pd.chave, livre: true, prumada: true, sistema: pd.sistema });
});
}
if (ad.setas) {
var ld = h("HidEtiquetas", "./hidetiquetas.js");
if (ld) fd.setas = ld.setasEscoamento($c, { yFundo: cd, yCorte: dd, yTopo: ed, k: ad.setas.k }, {}).map(function (pd) { return { pts: pd.pts, x: pd.x, y: pd.y, id: pd.id, sistema: pd.sistema, cor: i[pd.sistema].cor }; });
}
if (ad.cotaFundo) {
var md = h("HidEtiquetas", "./hidetiquetas.js");
if (md) md.cotasFundo($c, { yFundo: cd, yCorte: dd, yTopo: ed }, { piso: ad.cotaFundo.piso }).forEach(function (pd) {
fd.textos.push({ x: pd.x, y: pd.y, t: pd.t, cor: i[pd.sistema].cor, rot: 0, id: "cf:" + pd.id, livre: true, cf: true, sistema: pd.sistema });
});
}
f(bd.pecas).forEach(function (pd) {
if (pd.y < cd - 1e-6 || pd.y > ed + 1e-6) return;
var qd = t[pd.peca];
fd.simbolos.push({ tipo: qd.forma === "caixa" ? "caixa" : "ralo", x: c(pd.x), y: c(pd.z), r: c(qd.forma === "caixa" ? qd.w / 2 : qd.r), cor: qd.sistemas[0] === "eletrica" ? j : i[pd.sistema].cor, id: pd.id, sistema: qd.sistemas[0] === "eletrica" ? "eletrica" : pd.sistema });
});
if (ad.rede) f(ad.rede.conexoes).forEach(function (pd) {
if (pd.y < cd - 1e-6 || pd.y > ed + 1e-6) return;
fd.simbolos.push({ tipo: "conexao", x: pd.x, y: pd.z, r: c(Math.max(pd.dn, 20) / 2000 + 0.015), cor: i[pd.sistema].cor, id: pd.id, sistema: pd.sistema });
});
f(bd.referencias).forEach(function (pd) {
var qd = f(pd.pts); if (qd.length < 2) return;
var rd = Infinity, sd = -Infinity; qd.forEach(function (ud) { rd = Math.min(rd, ud.y); sd = Math.max(sd, ud.y); });
if (sd < cd - 1e-6 || rd > ed + 1e-6) return;
for (var td = 0; td + 1 < qd.length; td++) fd.linhas.push({ seg: [c(qd[td].x), c(qd[td].z), c(qd[td + 1].x), c(qd[td + 1].z)], cor: pd.perfil ? k : l, tracejado: true, fina: true, ref: true, largura: 0, id: pd.id });
});
f(bd.acessorios).forEach(function (pd) {
if (pd.centro.y < cd - 1e-6 || pd.centro.y > ed + 1e-6) return;
Uc(pd).forEach(function (qd) { fd.linhas.push({ seg: qd, cor: i[pd.sistema].cor, tracejado: false, largura: 0, sistema: pd.sistema, id: pd.id }); });
});
if (hd.length) {
var nd = {}; hd.forEach(function (pd) { f(pd.comandos).forEach(function (qd, rd) { nd[qd.id] = (pd.circuito || "") + "·" + String.fromCharCode(97 + rd); }); });
var od = { simples: "S", paralelo: "S3w", intermediario: "S4w" };
f($c && $c.familias).forEach(function (pd) {
var qd = pd.inst || {}, rd = b(pd.y, 0); if (rd < cd - 3 || rd > ed + 1e-6) return;
if (qd.Comandos && qd.Esquemas) {
var sd = b(pd.rotY, 0), td = e(qd.Esquemas).split(",").map(function (vd) { return od[vd.trim()] || "S"; }).join("+");
var ud = e(qd.Comandos).split(",").map(function (vd) { return (nd[vd.trim()] || "").split("·")[1] || ""; }).join("");
fd.textos.push({ x: c(b(pd.x, 0) + Math.sin(sd) * 0.2), y: c(b(pd.z, 0) + Math.cos(sd) * 0.2), t: td + (ud ? " " + ud : ""), cor: j, rot: 0, id: pd.id, livre: true, sistema: "eletrica" });
} else if (qd.Comando && nd[qd.Comando]) fd.textos.push({ x: c(b(pd.x, 0) + 0.18), y: c(b(pd.z, 0) - 0.18), t: nd[qd.Comando], cor: j, rot: 0, id: pd.id, livre: true, sistema: "eletrica" });
});
}
if (ad.legenda) Tc($c, fd);
return fd;
}
var $b = {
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
function ac($c) {
if (!$c || L($c.sistema) !== "agua") return false;
var ad = $c.aplicacao || M($c.sistema, !!$c.vertical);
return ad === "ramal";
}
function bc($c, ad) {
var bd = $b[$c]; if (!bd) return null;
var cd = ac(ad), dd = !!ad && ad.material === "pvc_soldavel", ed;
if ($c === "registro_gaveta") ed = cd ? "acabamento" : "bruto";
else if ($c === "registro_pressao") ed = cd ? "acabamento" : (dd ? "soldavel" : "bruto");
else if ($c === "registro_esfera") ed = dd ? "soldavel" : "roscavel";
else if ($c === "valvula_retencao") ed = dd ? "pvc" : "bronze";
return bd.variantes[ed] ? ed : Object.keys(bd.variantes)[0];
}
var cc = {};
Object.keys($b).forEach(function ($c) { cc[$b[$c].fam] = $c; });
var dc = { "hid-registro-gaveta": "registro_gaveta", "hid-registro-pressao": "registro_pressao", "hid-registro-esfera": "registro_esfera" };
Object.keys(dc).forEach(function ($c) { cc[$c] = dc[$c]; });
var ec = { pvc_soldavel: { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 60: "2", 75: "2 1/2", 85: "3", 110: "4" },
ppr: { 20: "1/2", 25: "3/4", 32: "1", 40: "1 1/4", 50: "1 1/2", 63: "2", 75: "2 1/2", 90: "3", 110: "4" },
cpvc: { 15: "1/2", 22: "3/4", 28: "1", 35: "1 1/4", 42: "1 1/2", 54: "2" } };
var fc = {
tomada: { nome: "Tomada", categoria: "Dispositivos elétricos", ifc: "IFCOUTLET", pre: "POWEROUTLET" },
interruptor: { nome: "Interruptor", categoria: "Dispositivos elétricos", ifc: "IFCSWITCHINGDEVICE", pre: "TOGGLESWITCH" },
luminaria: { nome: "Luminária", categoria: "Luminárias", ifc: "IFCLIGHTFIXTURE", pre: "POINTSOURCE" },
quadro: { nome: "Quadro de distribuição", categoria: "Equipamento elétrico", ifc: "IFCELECTRICDISTRIBUTIONBOARD", pre: "DISTRIBUTIONBOARD" },
caixa_4x2: { nome: "Caixa 4×2 (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" },
caixa_4x4: { nome: "Caixa 4×4 (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" },
caixa_octogonal: { nome: "Caixa octogonal (família)", categoria: "Dispositivos elétricos", ifc: "IFCJUNCTIONBOX", pre: "JUNCTIONBOX" }
};
var gc = { tomada: ["placa"], interruptor: ["placa"], quadro: ["corrente"] };
var hc = 0.04, ic = 0.6, jc = 0.06;
function kc($c) { return Math.round($c * 1e6) / 1e6; }
function lc($c) { return { x: kc($c.x), y: kc($c.y), z: kc($c.z) }; }
function mc($c, ad, bd) { return { x: $c.x + ad.x * bd, y: $c.y + ad.y * bd, z: $c.z + ad.z * bd }; }
function nc($c) {
if (!$c) return null;
var ad = cc[$c.famId], bd = $b[ad]; if (!bd) return null;
var cd = I($c.centro), dd = I($c.dir); if (!cd || !dd) return null;
var ed = Math.sqrt(dd.x * dd.x + dd.y * dd.y + dd.z * dd.z); if (!(ed > 1e-9)) return null;
dd = { x: dd.x / ed, y: dd.y / ed, z: dd.z / ed };
var fd = b($c.comprimento, jc); if (!(fd >= hc - 1e-9 && fd <= ic + 1e-9)) return null;
var gd = i[$c.sistema]; if (!gd) return null;
var hd = bd.variantes[$c.tipoId] ? $c.tipoId : Object.keys(bd.variantes)[0], id = bd.variantes[hd];
var jd = lc(mc(cd, dd, -fd / 2)), kd = lc(mc(cd, dd, fd / 2)), ld = b($c.dn, 0);
var md = { id: $c.id, famId: $c.famId, tipoId: $c.tipoId, produto: $c.produto != null ? e($c.produto) : undefined, acessorio: ad, variante: hd, nome: bd.nome, sistema: $c.sistema, material: $c.material, dn: ld,
centro: lc(cd), dir: lc(dd), comprimento: c(fd), a: jd, b: kd, vertical: Math.abs(dd.y) > 0.95, trecho: $c.trecho != null ? $c.trecho : null, novoId: $c.novoId != null ? $c.novoId : null, avisos: [] };
if (b($c.giro, 0) % 360) md.giro = ((b($c.giro, 0) % 360) + 360) % 360;
var nd = bd.nome.toLowerCase();
md.conectores = [{ id: $c.id + ":e", famInst: $c.id, origem: "acessorio", nome: bd.nome + " (face 1)", sistema: $c.sistema, dn: ld, x: jd.x, y: jd.y, z: jd.z },
{ id: $c.id + ":s", famInst: $c.id, origem: "acessorio", nome: bd.nome + " (face 2)", sistema: $c.sistema, dn: ld, x: kd.x, y: kd.y, z: kd.z }];
if (bd.sistemas.indexOf($c.sistema) < 0) md.avisos.push(nd + " num tubo de " + gd.nome.toLowerCase() + ": confira (o acessório é de água)");
if (id.rosca && o[$c.material] && !o[$c.material].flexivel && $c.material !== "pvc_soldavel") md.avisos.push("adaptadores soldável × rosca nas duas faces não são deduzidos — orce à parte");
return md;
}
function oc($c, ad) {
var bd = cc[ad.famId], cd = $b[bd]; if (!cd || ad.id == null) return false;
if ($c.acessorios[ad.id] || $c.trechos[ad.id] || $c.pecas[ad.id]) return false;
var dd = b(ad.comprimento, jc), ed = I(ad);
if (!ed || !(dd >= hc && dd <= ic)) return false;
var fd = { id: ad.id, famId: ad.famId, tipoId: e(ad.tipoId), comprimento: c(dd) };
if (ad.produto != null && e(ad.produto)) fd.produto = e(ad.produto);
if (b(ad.giro, 0) % 360) fd.giro = ((b(ad.giro, 0) % 360) + 360) % 360;
if (ad.trecho != null) {
var gd = $c.trechos[ad.trecho];
if (!gd || ad.novoId == null || $c.trechos[ad.novoId] || $c.pecas[ad.novoId] || $c.acessorios[ad.novoId]) return false;
var hd = T(gd); if (!hd) return false;
var id = o[hd.material] || {};
if (id.secao || id.flexivel || cd.sistemas.indexOf(hd.sistema) < 0) return false;
var jd = sa(hd.p1, hd.p2), kd = (ed.x - hd.p1.x) * jd.x + (ed.y - hd.p1.y) * jd.y + (ed.z - hd.p1.z) * jd.z;
var ld = mc(hd.p1, jd, kd);
if (J(ld, ed) > 0.05) return false;
if (kd - dd / 2 < D || kd + dd / 2 > hd.comprimento - D) return false;
var md = lc(mc(hd.p1, jd, kd - dd / 2)), nd = lc(mc(hd.p1, jd, kd + dd / 2));
var od = g(gd); od.id = ad.novoId; od.p1 = nd; od.p2 = g(gd.p2);
gd.p2 = md;
$c.trechos[ad.novoId] = od;
$c.ordemT.splice($c.ordemT.indexOf(ad.trecho) + 1, 0, ad.novoId);
fd.trecho = ad.trecho; fd.novoId = ad.novoId; fd.centro = lc(ld); fd.dir = lc(jd);
fd.sistema = hd.sistema; fd.material = hd.material; fd.dn = hd.dn;
} else {
var pd = cd.sistemas.indexOf(ad.sistema) >= 0 ? ad.sistema : cd.sistemas[0], qd = i[pd];
var rd = I(ad.dir) || { x: 1, y: 0, z: 0 };
fd.sistema = pd; fd.material = qd.materiais.indexOf(ad.material) >= 0 ? ad.material : qd.material;
fd.dn = b(ad.dn, o[fd.material].dn); fd.centro = lc(ed); fd.dir = rd;
}
if (!nc(fd)) return false;
$c.acessorios[ad.id] = fd; $c.ordemAc.push(ad.id);
return true;
}
function pc($c, ad) {
var bd = nc($c.acessorios[ad]);
delete $c.acessorios[ad]; $c.ordemAc.splice($c.ordemAc.indexOf(ad), 1);
if (!bd) return true;
var cd = bd.trecho != null ? $c.trechos[bd.trecho] : null, dd = bd.novoId != null ? $c.trechos[bd.novoId] : null;
if (cd && dd && I(cd.p2) && I(dd.p1) && J(I(cd.p2), bd.a) <= D && J(I(dd.p1), bd.b) <= D) {
cd.p2 = g(dd.p2);
delete $c.trechos[bd.novoId]; $c.ordemT.splice($c.ordemT.indexOf(bd.novoId), 1);
}
return true;
}
function qc($c, ad, bd, cd, dd, ed) {
var fd = $c.length; if (fd < 2) return dd;
var gd = $c.map(function (md) { return md.dn; }), hd = Math.max.apply(null, gd);
var id = $c.every(function (md) { return Math.abs(md.dir.y) < 0.1; }), jd = id ? "horizontal" : "vertical";
function kd(md) { $c.forEach(function (nd) { if (nd.dn < md - 0.5) ed("reducao", md, nd.dn, { aplicacao: "horizontal" }); }); }
if (fd === 2) {
var ld = va($c[0].dir, $c[1].dir);
if (ld < 10) { kd(hd); return dd; }
if (!(ld >= 80 && ld <= 100)) cd.push("eletrocalha muda de direção em " + Math.round(ld) + "°: a SINAPI só tem curva de 90° — confira o traçado");
if (!id) cd.push("curva VERTICAL de eletrocalha: a SINAPI 06/2026 não tem a peça — pendente");
ed("joelho90", hd, 0, { aplicacao: jd }); kd(hd);
return dd;
}
if (fd === 3) {
if (!id) cd.push("tê VERTICAL de eletrocalha: a SINAPI 06/2026 não tem a peça — pendente");
ed("te", hd, 0, { aplicacao: jd }); kd(hd);
return dd;
}
cd.push("nó com " + fd + " eletrocalhas: a SINAPI 06/2026 não tem cruzeta de eletrocalha — desdobre em dois tês");
return dd;
}
function rc($c) {
var ad = $b[$c.acessorio], bd = ad.variantes[$c.variante];
var cd = { peca: $c.acessorio, sistema: $c.sistema, material: bd.material, aplicacao: bd.aplicacao === "auto" ? ($c.vertical ? "vertical" : "horizontal") : bd.aplicacao, dn: "", variante: $c.variante, dnTubo: $c.dn };
if (bd.rosca) {
var dd = (ec[$c.material] || {})[$c.dn];
cd.dn = dd || ("DN " + $c.dn);
if (!dd) cd.semTabela = ad.nome + " " + bd.rot + ": a bitola de rosca para o tubo " + ((o[$c.material] || {}).nome || $c.material) + " DN " + $c.dn + " não está tabelada (BITOLA_REF: PVC soldável, PPR e CPVC) — pendente";
} else {
cd.dn = String($c.dn);
if ($c.material !== bd.material) cd.semTabela = ad.nome + " " + bd.rot + " no tubo de " + ((o[$c.material] || {}).nome || $c.material) + ": não casa — troque o tipo do registro (pendente)";
else if (bd.semSinapi) cd.semTabela = "a SINAPI 06/2026 não tem composição de " + ad.nome.toLowerCase() + " " + bd.rot.replace(/\s*\(.*\)$/, "") + " — pendente (nunca a parecida)";
}
if (bd.mercado) cd.mercado = bd.mercado + "|" + $c.dn;
return cd;
}
function sc($c, ad) { var bd = Math.round(b($c, ad)); return isFinite(bd) ? bd : ad; }
function tc($c, ad) {
var bd = b(ad.Largura, 0);
if ($c.material === "painel_quadrado" && $c.aplicacao === "embutir" && Math.abs(bd - 0.6) < 0.0055) { $c.material = "painel_60x60"; $c.dn = "-"; }
else if (($c.material === "plafon_quadrado" && /^(sobrepor|embutir)$/.test($c.aplicacao) || $c.material === "painel_quadrado" && $c.aplicacao === "embutir") && /^(12|18|24)$/.test($c.dn)) $c.material = "plafon_quadrada";
else if ($c.material === "calha_tubular" && b(ad.Tubos, 0) > 0 && b(ad.Potencia_tubo_W, 0) > 0) $c.dn = sc(ad.Tubos, 1) + "x" + b(ad.Potencia_tubo_W, 0);
else if ($c.material === "plafon_circular" && $c.aplicacao === "sobrepor" && /^1[23]$/.test($c.dn)) $c.dn = "12/13";
else if ($c.material === "bloco_emergencia_2farois") $c.dn = "-";
}
function uc($c) {
var ad = $c && $c.mep, bd = ($c && $c.valores) || {};
if (!ad || !fc[ad.peca]) return null;
var cd = ad.peca, dd = { peca: cd, sistema: "eletrica", material: "", aplicacao: "", dn: "" };
if (cd === "tomada") { dd.material = "2pt" + sc(bd.Corrente_A, 10) + "a"; dd.aplicacao = v(b(bd.Altura_montagem, 0.3)); dd.dn = String(sc(bd.Modulos, 1)); dd.placa = bd.Placa === false ? "sem" : "com";
dd.altura = bd.Altura_montagem != null && bd.Altura_montagem !== "" && isFinite(Number(bd.Altura_montagem)) ? Number(bd.Altura_montagem) : null; }
else if (cd === "interruptor") { dd.material = e(bd.Tipo_interruptor).toLowerCase(); dd.aplicacao = "10a"; dd.dn = String(sc(bd.Modulos, 1)); dd.placa = bd.Placa === false ? "sem" : "com"; }
else if (cd === "luminaria") { dd.material = e(bd.Modelo); dd.aplicacao = e(bd.Instalacao); dd.dn = e(bd.Potencia_W) || "-"; tc(dd, bd); }
else if (cd === "quadro") { dd.material = e(bd.Material_quadro); dd.aplicacao = e(bd.Instalacao); dd.dn = String(sc(bd.Disjuntores, 0)); if (e(bd.Corrente)) dd.corrente = e(bd.Corrente); }
else if (/^caixa_(4x2|4x4|octogonal)$/.test(cd)) {
dd.material = /^metal/i.test(e(bd.Material_caixa)) ? "metalica" : "pvc"; dd.dn = "-";
dd.aplicacao = cd === "caixa_octogonal" ? (e(bd.Aplicacao) === "forro" ? "forro" : "laje") : v(b(bd.Altura_montagem, 0.3));
if (cd === "caixa_octogonal" && a.EleFamilias && a.EleFamilias.octogonal3 && a.EleFamilias.octogonal3(bd)) dd.dn = "3x3";
var ed = a.EleFamilias, fd = ed && ed.sinapi ? ed.sinapi("ele-" + cd.replace("_", "-"), bd) : null; if (fd && fd.status === "pendente") dd.semTabela = fd.motivo || "sem composição SINAPI para esta caixa";
}
return dd;
}
function vc($c, ad) {
if (ad && f(ad.servicos).length) return null;
return uc($c);
}
function wc($c, ad, bd) {
var cd = b(ad.y, 0) + b(bd && bd.valores && bd.valores.Altura_montagem, 0);
return f($c && $c.instalacoes && $c.instalacoes.pecas).some(function (dd) { return dd && /^caixa_/.test(dd.peca) && Math.sqrt(Math.pow(b(dd.x, 0) - b(ad.x, 0), 2) + Math.pow(b(dd.z, 0) - b(ad.z, 0), 2)) <= 0.08 && Math.abs(b(dd.y, 0) - cd) <= 0.12; });
}
function xc($c, ad) {
var bd = [];
if (typeof ad !== "function") return bd;
f($c && $c.familias).forEach(function (cd) {
var dd = ad(cd.famId, cd.tipoId, cd.inst), ed = vc(dd, cd);
if (ed && ed.peca === "interruptor") { var fd = Dc(ed, cd); if (fd) ed.composicoes = fd; }
if (ed && /^caixa_/.test(ed.peca) && wc($c, cd, dd)) return;
if (ed) bd.push({ id: cd.id, item: ed, av: dd, inst: cd });
});
Bc(bd);
return bd;
}
var yc = 72, zc = 1.2, Ac = 0.010;
function Bc($c) {
var ad = {}, bd = [];
$c.forEach(function (cd) {
var dd = cd.item, ed = (cd.av && cd.av.valores) || {};
if (!dd || dd.peca !== "luminaria" || dd.material !== "fita_led") return;
var fd = Math.max(0, b(ed.Comprimento, 0)), gd = b(ed.Temperatura_K, 0), hd = b(ed.Fluxo_lm_m, 0), id = b(ed.Potencia_W_m, 0), jd = b(ed.Largura_fita, NaN), kd = b(ed.Tensao_V, 0);
var ld = isFinite(jd) && jd > 0 && jd <= Ac + 1e-9;
var md = gd === 3000 && hd === 650 && ld, nd = { peca: "luminaria", material: "fita_led", aplicacao: "3000k_650lm", dn: "-" };
var od = md ? Ab(nd) : { status: "pendente", motivo: "a SINAPI só tem a fita LED 3000 K, 650 lm/m, até 10 mm de largura (105547, insumo 45192); esta fita (" + (gd || "?") + " K, " + (hd || "?") + " lm/m, " + (isFinite(jd) && jd > 0 ? Math.round(jd * 1000) + " mm" : "largura não informada") + ") fica pendente — troque o tipo para a fita da SINAPI ou orce à parte (nunca a parecida)" };
if (md) od.mercadoSemPreco = "fita_led|3000k_650lm";
od.rotulo = "Fita LED " + (gd || "?") + " K, " + (hd || "?") + " lm/m (sanca)"; od.qtd = fd; od.unidadeQto = "m";
dd.composicoes = [od];
var pd = e(cd.inst && cd.inst.inst && cd.inst.inst.Sanca) || cd.id;
if (!ad[pd]) { ad[pd] = { primeiro: cd, W: 0, semW: false, todas12: true, L: 0 }; bd.push(pd); }
var qd = ad[pd]; qd.L += fd; if (id > 0) qd.W += id * fd; else qd.semW = true; if (kd !== 12) qd.todas12 = false;
});
bd.forEach(function (cd) {
var dd = ad[cd], ed = { peca: "driver_fita", material: "slim", aplicacao: "12v", dn: String(yc) }, fd;
if (!dd.todas12) fd = { status: "pendente", aDefinir: true, motivo: "driver: a SINAPI só tem o driver slim de 12 V, 72 W (105549) — a fita desta sanca não é de 12 V (Tensao_V); orce o driver da tensão dela à parte" };
else if (!(dd.L > 0)) fd = { status: "pendente", aDefinir: true, motivo: "driver: a fita desta sanca está com comprimento zero" };
else if (dd.semW) fd = { status: "pendente", aDefinir: true, motivo: "quantidade de drivers A DEFINIR: a potência da fita (W/m) não está informada — a SINAPI não publica; informe Potencia_W_m na fita (ficha do fabricante) e o orçamento conta 1 driver 105549 a cada " + yc + " W com folga de 20 %" };
else { fd = Ab(ed); fd.mercadoSemPreco = "driver_fita|12v_72w"; fd.qtd = Math.max(1, Math.ceil(zc * dd.W / yc - 1e-9)); fd.observacao = "fita " + (Math.round(dd.W * 100) / 100) + " W × 1,2 = " + (Math.round(zc * dd.W * 100) / 100) + " W ÷ " + yc + " W por driver (folga de 20 %, critério RA nível C)"; }
fd.rotulo = (dd.todas12 ? "Driver slim para fita LED, 12 V, 72 W (sanca)" : "Driver para fita LED da tensão da fita (sanca)") + (fd.aDefinir ? " — quantidade a definir" : ""); if (fd.aDefinir) fd.qtd = null; fd.unidadeQto = "un";
dd.primeiro.item.composicoes.push(fd);
});
}
var Cc = { "paralelo1+simples1": ["91957", "91956", "INTERRUPTOR SIMPLES (1 MÓDULO) COM INTERRUPTOR PARALELO (1 MÓDULO)"], "paralelo2+simples1": ["91963", "91962", "INTERRUPTOR SIMPLES (1 MÓDULO) COM INTERRUPTOR PARALELO (2 MÓDULOS)"],
"paralelo1+simples2": ["91965", "91964", "INTERRUPTOR SIMPLES (2 MÓDULOS) COM INTERRUPTOR PARALELO (1 MÓDULO)"], "paralelo2+simples2": ["91973", "91972", "INTERRUPTOR SIMPLES (2 MÓDULOS) COM INTERRUPTOR PARALELO (2 MÓDULOS)"],
"paralelo1+simples3": ["91971", "91970", "INTERRUPTOR SIMPLES (3 MÓDULOS) COM INTERRUPTOR PARALELO (1 MÓDULO)"] };
function Dc($c, ad) {
if (Ab($c).status === "ok") return null;
var bd = lb(); if (!bd || !bd.chaves) return null;
var cd = Math.max(1, b($c.dn, 1)), dd = e(ad && ad.inst && ad.inst.Esquemas).split(",").map(function (od) { return od.trim().toLowerCase(); }).filter(Boolean);
if (dd.length !== cd) { if ($c.material === "misto") return null; dd = []; for (var ed = 0; ed < cd; ed++) dd.push($c.material); }
var fd = $c.placa !== "sem", gd = {};
dd.forEach(function (od) { gd[od] = (gd[od] || 0) + 1; });
function hd(od, pd) { var qd = f(bd.chaves[od]).filter(function (rd) { return rd[3] && rd[3].placa === pd; })[0]; return qd || null; }
function id(od, pd, qd) { return { status: "ok", codigo: od[0], unidade: od[1], descricao: od[2], rotulo: Fc($c), alternativas: 0, qtd: pd, observacao: qd }; }
var jd = Object.keys(gd).sort().map(function (od) { return od + gd[od]; }).join("+"), kd = Cc[jd];
if (kd) {
return [{ status: "ok", codigo: kd[fd ? 0 : 1], unidade: "UN", descricao: kd[2] + ", 10A/250V, " + (fd ? "INCLUINDO SUPORTE E PLACA" : "SEM SUPORTE E SEM PLACA") + " - FORNECIMENTO E INSTALAÇÃO. AF_03/2023", rotulo: Fc($c), alternativas: 0, qtd: 1,
observacao: "placa " + dd.join(" + ") + ": a composição SINAPI da combinação (integração n23)" }];
}
var ld = [], md = true, nd = null;
dd.forEach(function (od) {
if (nd) return;
var pd = hd("interruptor|" + od + "|10a|1", md && fd ? "com" : "sem");
if (!pd) { nd = od; return; }
var qd = ld.filter(function (rd) { return rd.codigo === pd[0]; })[0];
if (qd) qd.qtd += 1;
else ld.push(id(pd, 1, "placa de " + cd + " módulos (" + dd.join(" + ") + ") sem composição SINAPI única: orçada pela soma dos módulos — 1 com suporte e placa, os outros sem (integração n23)"));
md = false;
});
return nd ? null : ld;
}
function Ec($c, ad, bd) {
var cd = { baixa: "baixa", media: "média", alta: "alta" }[$c]; if (!cd) return $c;
if (typeof ad === "number" && isFinite(ad)) {
var dd = function (jd) { return jd.toFixed(2).replace(".", ","); };
return cd + " (" + (typeof bd === "number" && isFinite(bd) && Math.abs(bd - ad) >= 0.005 ? dd(ad) + " a " + dd(bd) : dd(ad)) + " m)";
}
var ed = h("EleRegras", "./eleregras.js"), fd = null; try { fd = ed && ed.criteriosObra ? ed.criteriosObra() : (ed && ed.criterios ? ed.criterios() : null); } catch (jd) { fd = null; }
var gd = { baixa: "alturaBaixa", media: "alturaMedia", alta: "alturaAlta" }[$c], hd = fd && fd[gd] && fd[gd].valor, id = typeof hd === "number" && isFinite(hd) ? hd : { baixa: 0.30, media: 1.30, alta: 2.00 }[$c];
return cd + " (" + id.toFixed(2).replace(".", ",") + " m)";
}
function Fc($c) {
var ad = $b[$c.peca];
if (ad) {
var bd = ad.variantes[$c.variante] || {};
return ad.nome + " " + (bd.rot || $c.material) + " " + (bd.rosca ? $c.dn + (/^DN/.test($c.dn) ? "" : "\"") : "DN " + $c.dn) + ($c.aplicacao === "vertical" || $c.aplicacao === "horizontal" ? " (" + $c.aplicacao + ")" : "");
}
if ($c.peca === "tomada") return "Tomada 2P+T " + $c.material.replace(/^2pt|a$/g, "") + " A, " + $c.dn + ($c.dn === "1" ? " módulo" : " módulos") + ", " + Ec($c.aplicacao, $c.altMin != null ? $c.altMin : $c.altura, $c.altMax != null ? $c.altMax : $c.altura) + ($c.placa === "sem" ? ", sem placa" : ", com suporte e placa");
if ($c.peca === "interruptor") return "Interruptor " + $c.material + ", " + $c.dn + ($c.dn === "1" ? " módulo" : " módulos") + ($c.placa === "sem" ? ", sem placa" : ", com suporte e placa");
if ($c.peca === "luminaria") return "Luminária " + $c.material.replace(/_/g, " ") + " de " + $c.aplicacao + ($c.dn && $c.dn !== "-" ? ", " + $c.dn + " W" : "");
if ($c.peca === "quadro") return "Quadro de distribuição " + $c.material.replace(/_/g, " ").replace(/\baco\b/g, "aço") + ($c.aplicacao && $c.aplicacao !== "qdl" ? " de " + $c.aplicacao : "") + ", " + $c.dn + " disjuntores" + ($c.corrente ? " " + $c.corrente : "");
return $c.peca;
}
function Gc($c, ad, bd) {
bd = bd || eb($c, ad);
var cd = {};
function dd(nd) { while (cd[nd] !== nd) { cd[nd] = cd[cd[nd]]; nd = cd[nd]; } return nd; }
function ed(nd, od) { if (cd[nd] == null || cd[od] == null) return; var pd = dd(nd), qd = dd(od); if (pd !== qd) cd[qd] = pd; }
var fd = {};
bd.trechos.forEach(function (nd) { cd[nd.id] = nd.id; fd[nd.id] = nd.sistema; });
f(bd.nosRamos).forEach(function (nd) { var od = {}; nd.forEach(function (pd) { var qd = fd[pd]; if (od[qd] == null) od[qd] = pd; else ed(od[qd], pd); }); });
var gd = {};
bd.ligacoes.forEach(function (nd) { if (nd.tipo === "acessorio" || nd.tipo === "peca") { var od = (nd.tipo === "peca" ? "k:" + nd.alvo : "a:" + nd.famInst) + "|" + fd[nd.trecho]; (gd[od] = gd[od] || []).push(nd.trecho); } });
Object.keys(gd).forEach(function (nd) { var od = gd[nd]; for (var pd = 1; pd < od.length; pd++) ed(od[0], od[pd]); });
var hd = ($c && $c.instalacoes && $c.instalacoes.nomesSistema) || {};
var id = {}, jd = [], kd = {}, ld = {};
bd.trechos.forEach(function (nd) {
var od = dd(nd.id);
if (!id[od]) { kd[nd.sistema] = (kd[nd.sistema] || 0) + 1; var pd = i[nd.sistema]; id[od] = { sistema: nd.sistema, n: kd[nd.sistema], codigo: pd.abrev + "-" + kd[nd.sistema], nomeAuto: pd.nome + " " + kd[nd.sistema], nome: null, trechos: [], metros: 0, acessorios: [], pecas: [] }; jd.push(od); }
id[od].trechos.push(nd.id); id[od].metros = c(id[od].metros + R(nd));
if (!id[od].nome && hd[nd.id]) id[od].nome = e(hd[nd.id]);
ld[nd.id] = id[od];
});
var md = jd.map(function (nd) { var od = id[nd]; if (!od.nome) od.nome = od.nomeAuto; return od; });
f(bd.acessorios).forEach(function (nd) { var od = ld[nd.trecho] || ld[nd.novoId]; if (od) od.acessorios.push(nd.id); });
bd.ligacoes.forEach(function (nd) { if (nd.tipo === "peca" && ld[nd.trecho] && ld[nd.trecho].pecas.indexOf(nd.alvo) < 0) ld[nd.trecho].pecas.push(nd.alvo); });
return { lista: md, porTrecho: ld, de: function (nd) { return ld[nd] || null; } };
}
var Hc = { ponta: "Ponta solta", conector: "Ponto de ligação sem tubo", misturado: "Sistemas misturados", inclinacao: "Inclinação", bitola: "Medida fora da tabela", rede: "Traçado", acessorio: "Acessório" };
var Ic = 0.15;
var Jc = 0.9;
var Kc = { esgoto: 1, pluvial: 1, ventilacao: 1, agua_fria: 1, agua_quente: 1 };
function Lc($c, ad, bd) {
if (!$c || !Kc[$c.sistema]) return "fora do hidrossanitário";
var cd = $c[ad], dd = $c[ad === "p1" ? "p2" : "p1"]; if (!cd || !dd) return null;
var ed = cd.y - dd.y, fd = Math.sqrt((cd.x - dd.x) * (cd.x - dd.x) + (cd.z - dd.z) * (cd.z - dd.z)), gd = ed > fd;
function hd(ld) { var md = J(ld, cd); if (md > Ic || J(ld, dd) <= D) return false; if (md <= D) return true; var nd = sa(dd, cd), od = sa(cd, ld); return nd.x * od.x + nd.y * od.y + nd.z * od.z >= Jc; }
var id = bd && (f(bd.trechos).some(function (ld) { return ld.id !== $c.id && ld.sistema === $c.sistema && (hd(ld.p1) || hd(ld.p2)); }) ||
f(bd.conectoresLivres).some(function (ld) { return ld.sistema === $c.sistema && hd(ld); }));
if (id) return null;
if ($c.predio || $c.piscLinha) return "espera de projeto (" + ($c.predio ? "prédio" : "piscina") + ")";
if ($c.saidaLivre) return "saída livre (" + $c.saidaLivre + ")";
if ($c.sistema === "ventilacao" && bd && f(bd.trechos).some(function (ld) { if (ld.sistema !== "esgoto" || !ld.p1 || !ld.p2) return false; var md = ya(cd, ld.p1, ld.p2); return md != null && md <= D; })) return null;
if ($c.sistema === "ventilacao") return gd ? "terminal da ventilação" : null;
if ($c.sistema === "esgoto" || $c.sistema === "pluvial") return ed < -Mc || (Math.abs(ed) <= Mc && ad === "p2") ? "espera de jusante (lançamento)" : null;
var jd = bd && bd._topoAgua ? bd._topoAgua($c) : null, kd = bd && bd._abertas ? bd._abertas($c) : 0;
if (jd == null) return gd ? "espera de alimentação (barrilete/coluna)" : null;
return cd.y >= jd - Mc ? "espera de alimentação (barrilete/coluna)" : (kd === 1 ? "espera de alimentação do kit (o ramal chega por ela)" : null);
}
var Mc = 1e-4;
function Nc($c, ad, bd) {
var cd = bd || eb($c, ad), dd = cd, ed = {}, fd = [], gd = [];
f(cd.trechos).forEach(function (pd) { ed[pd.id] = pd; });
var hd = {};
function id(pd) { while (hd[pd] != null && hd[pd] !== pd) pd = hd[pd]; return pd; }
function jd(pd, qd) { if (!ed[pd] || !ed[qd] || ed[pd].sistema !== ed[qd].sistema) return; var rd = id(pd), sd = id(qd); if (rd !== sd) hd[rd] = sd; }
f(cd.trechos).forEach(function (pd) { hd[pd.id] = pd.id; });
f(cd.nosRamos).forEach(function (pd) { for (var qd = 1; qd < pd.length; qd++) jd(pd[0], pd[qd]); });
var kd = {}; f(cd.ligacoes).forEach(function (pd) { if (pd.famInst == null) return; var qd = pd.famInst + "|" + (ed[pd.trecho] || {}).sistema; if (kd[qd]) jd(kd[qd], pd.trecho); else kd[qd] = pd.trecho; });
var ld = {};
f(cd.trechos).forEach(function (pd) { var qd = id(pd.id), rd = Math.max(pd.p1.y, pd.p2.y); if (ld[qd] == null || rd > ld[qd]) ld[qd] = rd; });
var md = {}; f(cd.pontasLivres).concat(f(cd.continuacoes)).forEach(function (pd) { if (!ed[pd.trecho]) return; var qd = id(pd.trecho); md[qd] = (md[qd] || 0) + 1; });
cd = Object.create(cd); cd._topoAgua = function (pd) { return ld[id(pd.id)]; }; cd._abertas = function (pd) { return md[id(pd.id)] || 0; };
cd.pontasLivres.forEach(function (pd) { var qd = ed[pd.trecho]; fd.push({ trecho: pd.trecho, sistema: qd ? qd.sistema : null, x: pd.x, y: pd.y, z: pd.z, motivo: "ponta solta" }); });
f(cd.continuacoes).forEach(function (pd) {
var qd = ed[pd.trecho], rd = Lc(qd, pd.ponta, cd);
if (rd) gd.push({ trecho: pd.trecho, sistema: qd ? qd.sistema : null, ponta: pd.ponta, x: pd.x, y: pd.y, z: pd.z, motivo: rd });
else fd.push({ trecho: pd.trecho, sistema: qd ? qd.sistema : null, ponta: pd.ponta, x: pd.x, y: pd.y, z: pd.z, motivo: "ponta marcada \"continua\" que não é espera permitida (só terminal de ventilação, lançamento do esgoto e espera de alimentação)", continua: true });
});
var nd = [], od = {};
f(cd.ligacoes).forEach(function (pd) { var qd = ed[pd.trecho]; if (!qd || qd.sistema !== "agua_fria" || pd.tipo !== "aparelho" || pd.y == null) return; var rd = id(pd.trecho); if (od[rd] == null || pd.y > od[rd]) od[rd] = pd.y; });
f(dd.pontasLivres).forEach(function (pd) {
var qd = ed[pd.trecho]; if (!qd || qd.sistema !== "agua_fria" || qd.continua || qd.saidaLivre || qd.predio || qd.piscLinha || /^bar-/.test(String(qd.id))) return;
var rd = J(qd.p1, pd) <= D ? "p1" : (J(qd.p2, pd) <= D ? "p2" : ""); if (!rd) return;
var sd = id(qd.id);
if (od[sd] == null || pd.y < od[sd] + Oc || pd.y < cd._topoAgua(qd) - Mc) return;
nd.push({ trecho: pd.trecho, sistema: "agua_fria", ponta: rd, x: pd.x, y: pd.y, z: pd.z, motivo: "coluna de água fria solta (sem ligação ao barrilete)" });
});
return { soltas: fd, esperas: gd, colunasSoltas: nd, rede: dd, redeDe: function (pd) { return hd[pd] != null ? id(pd) : null; } };
}
var Oc = 0.30;
function Pc($c, ad) {
var bd = eb($c, ad), cd = Gc($c, ad, bd), dd = [];
function ed(gd, hd, id, jd, kd) { dd.push({ tipo: gd, rotuloTipo: Hc[gd], gravidade: hd, texto: id, x: jd ? c(jd.x) : null, y: jd ? c(jd.y) : null, z: jd ? c(jd.z) : null, ids: kd || [] }); }
Nc($c, ad, bd).soltas.forEach(function (gd) { var hd = cd.de(gd.trecho); ed("ponta", "erro", "ponta solta do trecho " + gd.trecho + (hd ? " (" + hd.codigo + " — " + hd.nome + ")" : "") + (gd.continua ? " — marcada \"continua\", mas não é espera permitida" : ""), gd, [gd.trecho]); });
bd.conectoresLivres.forEach(function (gd) { ed("conector", "aviso", (gd.origem === "acessorio" ? gd.nome.toLowerCase() + " " + gd.famInst : "ponto \"" + gd.nome + "\" de " + gd.famInst) + " sem tubo (" + i[gd.sistema].nome.toLowerCase() + ")", gd, [gd.famInst]); });
bd.avisos.forEach(function (gd) { var hd = /sistemas diferentes|terminando em|no ponto de/.test(gd.texto); ed(hd ? "misturado" : "rede", hd ? "erro" : "aviso", gd.texto, gd, []); });
bd.trechos.forEach(function (gd) {
gd.avisos.forEach(function (hd) {
var id = /abaixo da mínima|SOBE/.test(hd) ? "inclinacao" : (/bitola comercial|fora das medidas/.test(hd) ? "bitola" : "rede");
ed(id, id === "inclinacao" ? "erro" : "aviso", "trecho " + gd.id + ": " + hd, { x: (gd.p1.x + gd.p2.x) / 2, y: (gd.p1.y + gd.p2.y) / 2, z: (gd.p1.z + gd.p2.z) / 2 }, [gd.id]);
});
});
f(bd.acessorios).forEach(function (gd) { gd.avisos.forEach(function (hd) { ed("acessorio", "aviso", gd.nome.toLowerCase() + " " + gd.id + ": " + hd, gd.centro, [gd.id]); }); });
var fd = {}; Object.keys(Hc).forEach(function (gd) { fd[gd] = 0; });
dd.forEach(function (gd) { fd[gd.tipo]++; });
return { itens: dd, resumo: fd, total: dd.length, erros: dd.filter(function (gd) { return gd.gravidade === "erro"; }).length, sistemas: cd.lista, rede: bd };
}
function Qc($c, ad, bd) {
bd = bd || {};
var cd = Math.max(1, Math.min(10, Math.round(b(bd.n, 1)))), dd = b(bd.espacamento, 0.15), ed = b(bd.lado, 1) < 0 ? -1 : 1;
if (!(dd >= 0.02 && dd <= 3)) return { ok: false, motivo: "espaçamento entre 0,02 e 3 m" };
var fd = f($c && $c.instalacoes && $c.instalacoes.trechos), gd = {};
fd.forEach(function (vd) { gd[vd.id] = vd; });
var hd = gd[ad]; if (!hd) return { ok: false, motivo: "trecho " + ad + " não existe" };
if (hd.vertical || hd.comprimentoH < 0.01) return { ok: false, motivo: "trecho vertical: paralelos são em planta (desloque a prumada à mão)" };
function id(vd, wd) { return fd.filter(function (xd) { if (xd.id === wd) return false; if (J(xd.p1, vd) <= D || J(xd.p2, vd) <= D) return true; var yd = ya(vd, xd.p1, xd.p2); return yd != null && yd <= D; }); }
function jd(vd, wd, xd) {
var yd = [];
for (var zd = 0; zd < 500; zd++) {
var Ad = id(wd, vd.id);
if (Ad.length !== 1) break;
var Bd = Ad[0];
if (xd[Bd.id] || Bd.sistema !== hd.sistema || Bd.vertical || Bd.comprimentoH < 0.01) break;
var Cd = J(Bd.p1, wd) <= D, Dd = J(Bd.p2, wd) <= D; if (!Cd && !Dd) break;
xd[Bd.id] = 1;
var Ed = Cd ? Bd.p2 : Bd.p1;
yd.push({ t: Bd, de: wd, ate: Ed });
vd = Bd; wd = Ed;
}
return yd;
}
var kd = {}; kd[hd.id] = 1;
var ld = jd(hd, hd.p1, kd), md = jd(hd, hd.p2, kd);
var nd = ld.reverse().map(function (vd) { return { t: vd.t, a: vd.ate, b: vd.de }; }).concat([{ t: hd, a: hd.p1, b: hd.p2 }]).concat(md.map(function (vd) { return { t: vd.t, a: vd.de, b: vd.ate }; }));
var od = [nd[0].a].concat(nd.map(function (vd) { return vd.b; }));
var pd = nd.map(function (vd) { var wd = vd.b.x - vd.a.x, xd = vd.b.z - vd.a.z, yd = Math.sqrt(wd * wd + xd * xd) || 1; return { x: -xd / yd, z: wd / yd }; });
var qd = [], rd = [];
for (var sd = 1; sd <= cd; sd++) {
var td = sd * dd * ed, ud = od.map(function (vd, wd) {
var xd = pd[Math.max(0, wd - 1)], yd = pd[Math.min(pd.length - 1, wd)];
var zd = xd.x + yd.x, Ad = xd.z + yd.z, Bd = Math.sqrt(zd * zd + Ad * Ad);
if (Bd < 1e-6) { zd = xd.x; Ad = xd.z; Bd = 1; }
zd /= Bd; Ad /= Bd;
var Cd = zd * xd.x + Ad * xd.z; if (Cd < 0.25) { Cd = 0.25; if (sd === 1) rd.push("canto muito fechado no ponto " + (wd + 1) + ": a esquadria foi limitada"); }
return { x: c(vd.x + zd * td / Cd), y: vd.y, z: c(vd.z + Ad * td / Cd) };
});
qd.push(nd.map(function (vd, wd) { return { de: vd.t.id, p1: ud[wd], p2: ud[wd + 1] }; }));
}
return { ok: true, cadeia: nd.map(function (vd) { return vd.t.id; }), copias: qd, avisos: rd };
}
function Rc($c) { var ad = o[$c.material] || {}; return ad.secao === "retangular" ? Math.round($c.larg * 1000) + "×" + Math.round($c.alt * 1000) : "Ø" + $c.dn; }
function Sc($c) {
var ad = {}, bd = [];
f($c && $c.instalacoes && $c.instalacoes.trechos).forEach(function (dd) {
var ed = i[dd.sistema]; if (!ed) return;
if (!ad[dd.sistema]) { ad[dd.sistema] = { sistema: dd.sistema, nome: ed.nome, abrev: ed.abrev, cor: ed.cor, tamanhos: [], metros: 0 }; bd.push(dd.sistema); }
var fd = ad[dd.sistema], gd = Rc(dd);
if (fd.tamanhos.indexOf(gd) < 0) fd.tamanhos.push(gd);
fd.metros = c(fd.metros + R(dd));
});
var cd = Object.keys(i);
return bd.sort(function (dd, ed) { return cd.indexOf(dd) - cd.indexOf(ed); }).map(function (dd) {
ad[dd].tamanhos.sort(function (ed, fd) { return parseFloat(ed.replace(/^Ø/, "")) - parseFloat(fd.replace(/^Ø/, "")); });
return ad[dd];
});
}
function Tc($c, ad) {
var bd = Sc($c); if (!bd.length) return;
var cd = [], dd = [];
ad.linhas.forEach(function (hd) { cd.push(hd.seg[0], hd.seg[2]); dd.push(hd.seg[1], hd.seg[3]); });
ad.simbolos.forEach(function (hd) { cd.push(hd.x); dd.push(hd.y); });
if (!cd.length) return;
var ed = c(Math.max.apply(null, cd) + 0.8), fd = c(Math.min.apply(null, dd)), gd = 0.45;
ad.textos.push({ x: c(ed + 1.4), y: fd, t: "LEGENDA — TUBULAÇÃO", cor: "#333333", rot: 0, legenda: true });
bd.forEach(function (hd, id) {
var jd = c(fd + gd * (id + 1)), kd = hd.abrev + " — " + hd.nome + ": " + hd.tamanhos.join(", ");
ad.linhas.push({ seg: [ed, jd, c(ed + 0.6), jd], cor: hd.cor, tracejado: false, largura: 0, sistema: hd.sistema, id: "leg:" + hd.sistema, legenda: true });
ad.textos.push({ x: c(ed + 0.75 + kd.length * 0.0275), y: c(jd + 0.12), t: kd, cor: hd.cor, rot: 0, legenda: true });
});
ad.legenda = bd;
}
function Uc($c) {
var ad = $c.dir.x, bd = $c.dir.z, cd = Math.sqrt(ad * ad + bd * bd);
var dd = $c.centro;
if (cd < 1e-6) { var ed = Math.max($c.comprimento / 2, 0.05); return [[c(dd.x - ed), c(dd.z - ed), c(dd.x + ed), c(dd.z + ed)], [c(dd.x - ed), c(dd.z + ed), c(dd.x + ed), c(dd.z - ed)]]; }
ad /= cd; bd /= cd;
var fd = Math.max($c.comprimento / 2, 0.06), gd = Math.max(fd * 0.8, 0.05), hd = -bd, id = ad;
var jd = [dd.x - ad * fd + hd * gd, dd.z - bd * fd + id * gd], kd = [dd.x - ad * fd - hd * gd, dd.z - bd * fd - id * gd];
var ld = [dd.x + ad * fd + hd * gd, dd.z + bd * fd + id * gd], md = [dd.x + ad * fd - hd * gd, dd.z + bd * fd - id * gd];
function nd(od, pd) { return [c(od[0]), c(od[1]), c(pd[0]), c(pd[1])]; }
return [nd(jd, kd), nd(jd, md), nd(kd, ld), nd(ld, md)];
}
function Vc($c, ad, bd) {
var cd = L(ad), dd = o[bd] || {};
if ($c === "trecho") return cd === "eletrica" ? "Conduites" : (cd === "bandeja" ? "Bandejas de cabos" : (cd === "ar" ? (dd.flexivel ? "Dutos flexíveis" : "Dutos") : (dd.flexivel ? "Tubulação flexível" : "Tubulação")));
if ($c === "conexao") return cd === "eletrica" ? "Conexões do conduite" : (cd === "bandeja" ? "Conexões da bandeja de cabos" : (cd === "ar" ? "Conexões de duto" : "Conexões de tubo"));
if ($c === "acessorio") return "Acessórios do tubo";
return null;
}
function Wc($c, ad) {
var bd = eb($c, ad), cd = Gc($c, ad, bd), dd = {}, ed = [];
Zb($c, ad).forEach(function (jd) { dd[jd.id] = jd; });
function fd(jd) { var kd = dd[jd]; return kd ? { codigo: kd.codigo || "", situacao: kd.codigo ? "ok" : "pendente", motivo: kd.motivo || "", unidade: kd.unidade, quantidade: kd.quantidade } : { codigo: "", situacao: "—", motivo: "", unidade: "", quantidade: null }; }
function gd(jd) { var kd = cd.de(jd); return kd ? kd.codigo + " " + kd.nome : ""; }
function hd(jd) { var kd = fd(jd.id), ld = [":bucha", ":bucha2"].map(function (od) { return dd[jd.id + od]; }).filter(Boolean); if (!ld.length) return kd;
var md = [dd[jd.id]].concat(ld).filter(Boolean), nd = md.filter(function (od) { return !od.codigo; });
return { codigo: md.map(function (od) { return od.codigo || (od.referenciaMercado ? "ref. de mercado" : "pendente"); }).join(" + "), situacao: nd.length ? "pendente" : "ok", motivo: nd.map(function (od) { return od.motivo || ""; }).join("; "), unidade: kd.unidade, quantidade: kd.quantidade }; }
bd.trechos.forEach(function (jd) {
var kd = o[jd.material] || {}, ld = fd(jd.id);
ed.push({ id: jd.id, categoria: Vc("trecho", jd.sistema, jd.material), tipo: kd.nome, sistema: i[jd.sistema].nome, nomeSistema: gd(jd.id), tamanho: Rc(jd),
comprimento: R(jd), quantidade: ld.quantidade, unidade: ld.unidade, codigo: ld.codigo, situacao: ld.situacao, motivo: ld.motivo });
});
bd.conexoes.forEach(function (jd) {
var kd = hd(jd);
ed.push({ id: jd.id, categoria: Vc("conexao", jd.sistema, jd.material), tipo: jd.nome, sistema: i[jd.sistema].nome, nomeSistema: gd(f(jd.ramos)[0]), tamanho: jd.dn + (jd.dn2 ? " × " + jd.dn2 : ""),
comprimento: null, quantidade: 1, unidade: "un", codigo: kd.codigo, situacao: kd.situacao, motivo: kd.motivo });
});
f(bd.acessorios).forEach(function (jd) {
var kd = fd(jd.id), ld = $b[jd.acessorio].variantes[jd.variante];
ed.push({ id: jd.id, categoria: "Acessórios do tubo", tipo: jd.nome + " — " + ld.rot, sistema: i[jd.sistema].nome, nomeSistema: gd(jd.trecho || jd.novoId), tamanho: "DN " + jd.dn,
comprimento: jd.comprimento, quantidade: 1, unidade: "un", codigo: kd.codigo, situacao: kd.situacao, motivo: kd.motivo });
});
bd.pecas.forEach(function (jd) {
var kd = fd(jd.id), ld = t[jd.peca];
ed.push({ id: jd.id, categoria: ld.sistemas[0] === "eletrica" ? "Dispositivos elétricos" : "Peças hidrossanitárias", tipo: ld.nome + (jd.nome ? " " + jd.nome : ""), sistema: i[jd.sistema].nome, nomeSistema: "", tamanho: jd.dn,
comprimento: null, quantidade: 1, unidade: "un", codigo: kd.codigo, situacao: kd.situacao, motivo: kd.motivo });
});
xc($c, ad).forEach(function (jd) {
var kd = fc[jd.item.peca];
if (jd.item.composicoes) {
jd.item.composicoes.forEach(function (md) {
var nd = md.status === "ok", od = md.unidadeQto || "un", pd = md.qtd != null ? md.qtd : 1;
ed.push({ id: jd.id, categoria: kd.categoria, tipo: md.rotulo || (jd.av && jd.av.tipo ? jd.av.tipo.nome : kd.nome), sistema: "Elétrica", nomeSistema: "", tamanho: jd.item.dn,
comprimento: od === "m" ? pd : null, quantidade: md.aDefinir ? null : pd, unidade: od, codigo: nd ? md.codigo : "", situacao: nd ? "ok" : "pendente", motivo: nd ? "" : (md.motivo || "") });
});
return;
}
var ld = fd(jd.id);
ed.push({ id: jd.id, categoria: kd.categoria, tipo: (jd.av && jd.av.tipo ? jd.av.tipo.nome : kd.nome), sistema: "Elétrica", nomeSistema: "", tamanho: jd.item.dn,
comprimento: null, quantidade: 1, unidade: "un", codigo: ld.codigo, situacao: ld.situacao, motivo: ld.motivo });
});
var id = ["Tubulação", "Tubulação flexível", "Conexões de tubo", "Acessórios do tubo", "Peças hidrossanitárias", "Conduites", "Conexões do conduite", "Bandejas de cabos", "Conexões da bandeja de cabos", "Dispositivos elétricos", "Luminárias", "Equipamento elétrico", "Dutos", "Dutos flexíveis", "Conexões de duto"];
ed.sort(function (jd, kd) { return (id.indexOf(jd.categoria) - id.indexOf(kd.categoria)) || (jd.nomeSistema < kd.nomeSistema ? -1 : (jd.nomeSistema > kd.nomeSistema ? 1 : 0)); });
return { linhas: ed, sistemas: cd.lista, colunas: ["Categoria", "Tipo", "Sistema", "Nome do sistema", "Tamanho", "Comprimento (m)", "Quantidade", "Unidade", "Código SINAPI", "Situação"] };
}
var Xc = { agua: "tubo", esgoto: "tubo", ventilacao: "tubo", pluvial: "tubo", eletrica: "eletroduto", bandeja: "bandeja" };
var Yc = { tubo: "conexao_tubo", eletroduto: "conexao_eletroduto", bandeja: "conexao_bandeja" };
function Zc($c, ad) {
var bd = $c && $c.instalacoes; if (!bd || !(f(bd.trechos).length || f(bd.acessorios).length)) return [];
var cd = eb($c, ad), dd = Gc($c, ad, cd), ed = {}, fd = [];
Zb($c, ad).forEach(function (hd) { ed[hd.id] = hd; });
function gd(hd, id, jd) {
var kd = i[id] || {}, ld = dd.de(jd), md = ed[hd] || {};
return { id: hd, sistemaNome: kd.nome || "", sistemaAbrev: kd.abrev || "", nomeSistema: ld ? ld.nome : "", codigoSistema: ld ? ld.codigo : "",
trechoSistema: ld ? jd : null, codigo: md.codigo || "", situacao: md.codigo ? "ok" : "pendente", motivo: md.motivo || "", rotuloSinapi: md.rotulo || "" };
}
cd.trechos.forEach(function (hd) {
var id = Xc[L(hd.sistema)]; if (!id) return;
var jd = o[hd.material] || {}, kd = gd(hd.id, hd.sistema, hd.id), ld = (p[L(hd.sistema)] || {})[hd.aplicacao];
kd._mep = { tipoId: "mep:" + hd.material + (jd.secao === "retangular" ? "" : ":" + hd.dn), tipoNome: jd.nome + " " + Rc(hd), familia: id === "tubo" ? "Tipos de tubos" : (id === "eletroduto" ? "Eletroduto" : "Eletrocalha") };
kd.comprimento = R(hd); kd.comprimentoH = hd.comprimentoH; kd.desnivel = hd.desnivel; kd.inclinacao = hd.inclinacao;
kd.elevIni = hd.p1.y; kd.elevFim = hd.p2.y; kd.dn = jd.secao === "retangular" ? null : hd.dn; kd.tamanho = Rc(hd);
kd.largura = jd.secao === "retangular" ? hd.larg : null; kd.altura = jd.secao === "retangular" ? hd.alt : null;
kd.material = jd.nome || hd.material; kd.segmento = (jd.nome || hd.material) + (jd.norma ? " — " + jd.norma : ""); kd.aplicacao = ld || hd.aplicacao || "";
kd.avisos = hd.avisos.slice();
fd.push({ id: String(hd.id), categoria: id, el: kd });
});
cd.conexoes.forEach(function (hd) {
var id = Xc[L(hd.sistema)]; if (!id) return;
var jd = gd(hd.id, hd.sistema, f(hd.ramos)[0]);
jd._mep = { tipoId: "mep:" + hd.tipo + ":" + hd.material, tipoNome: hd.nome, familia: hd.nome };
jd.dn = hd.dn; jd.tamanho = hd.dn + (hd.dn2 ? " × " + hd.dn2 : ""); jd.angulo = /^(joelho|curva)90/.test(hd.tipo) ? 90 : (/^(joelho|curva)45/.test(hd.tipo) ? 45 : null);
jd.tipoConexao = hd.nome; jd.ramos = f(hd.ramos).join(", "); jd.elevIni = hd.y; jd.avisos = [];
fd.push({ id: String(hd.id), categoria: Yc[id], el: jd });
});
f(cd.acessorios).forEach(function (hd) {
var id = gd(hd.id, hd.sistema, hd.trecho != null ? hd.trecho : hd.novoId), jd = $b[hd.acessorio].variantes[hd.variante];
id._mep = { tipoId: hd.famId + "|" + hd.variante, tipoNome: jd.rot, familia: hd.nome };
id.dn = hd.dn; id.tamanho = "DN " + hd.dn; id.faceAFace = hd.comprimento; id.variante = jd.rot; id.elevIni = hd.centro.y; id.avisos = hd.avisos.slice();
id.trechos = [hd.trecho, hd.novoId].filter(function (kd) { return kd != null; }).join(" | ");
fd.push({ id: String(hd.id), categoria: "acessorio_tubo", el: id });
});
return fd;
}
var _c = {
VERSAO: 1, COR_REFERENCIA: l, COR_PERFIL: k, normRef: $,
CABO_1KV: S, SISTEMAS: i, MATERIAIS: o, APLICACOES: p, PECAS: t, ALTURAS_CAIXA: u,
COR_CAIXA_ELETRICA: j, NOMES_CONEXAO: w, TOL: D, TOL_CONECTOR: H, PERTO_ESPERA: Ic,
conexaoNoCatalogo: Da, CRUZETA_DN: Ma, joelhoOrcado: Ja, inclinacaoMinima: q, abaixoDaMinima: s, CASAS_INCLINACAO: r, geometria: K, tracar: V, aplicacaoAuto: M, alturaCaixa: v,
normTrecho: T, curvasDe: Q, compReal: R, normPeca: X, JUNTAS: ib, juntasDaPonta: jb, novoEstado: Y, aplicarOp: aa, fechar: ba, opValida: ca,
conectoresDe: fa, famDoPonto: da, cidDoPonto: ea, conectoresDoEstado: ra, idLivre: _, idsCitados: Z, volumesFamilias: ja, cortaVolume: ka, trocarDn: qa, declMinDn: ma, opDoTrecho: na, moverCota: oa, dividirTrecho: pa, tuboEmVolume: la, FACE_TOL: E, rede: eb, redeDesenho: hb, _redeMemo: fb, _caixa: xa, decidir: Oa, desvio: va, conferirPortas: Ga, conexaoNoCatalogo: Da,
ajustarViradas: db, limiteRebaixo: Pb, prolongadorDe: Qb, partesConexao: Fb, visitaDn: Ka, sinapiConexao: Ib, chaveSinapi: pb, chaveMat: vb, moAnalogaDe: xb, sinapiDe: Ab, idMercadoCurvaDe: wb, rotuloItem: qb, nomeConexao: C,
quantidadeTrecho: Bb, qto: Yb, servicosOrc: Zb, planta: _b,
ACESSORIOS: $b, ACESSORIO_DA_FAM: cc, DISPOSITIVOS: fc, BITOLA_REF: ec, TIPOS_VERIF: Hc,
ACESSORIO_MIN: hc, ACESSORIO_MAX: ic, ACESSORIO_PADRAO: jc,
normAcessorio: nc, itemAcessorio: rc, itemDispositivo: uc, familiaMep: vc, dispositivosDo: xc,
PASSANTE_LAJE: Lb, passanteDe: Mb,
PECAS_LINHA: x, pecaLinhaExiste: B, embutidoNaParede: ac, varianteAuto: bc, refMercado: Sb, itemPeca: Wb, itemConexao: Jb,
pecasRegistro: Zc, CAT_REGISTRO: Xc,
sistemas: Gc, verificar: Pc, conectividade: Nc, esperaPermitida: Lc, paralelos: Qc, legenda: Sc, tabelaPecas: Wc, categoriaRevit: Vc, simboloAcessorio: Uc,
ehOp: function ($c) { return $c === "trecho" || $c === "peca" || $c === "instAlterar" || $c === "acessorio" || $c === "instSistema" || $c === "instPrumada" || $c === "instOpcao" || $c === "ligEletrica" || $c === "instRef"; }
};
a.BimInst = _c;
if (typeof module !== "undefined" && module.exports) module.exports = _c;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
