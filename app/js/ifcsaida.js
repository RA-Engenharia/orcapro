/*RA:3e58bbad750ec502ca5ec5263129bc5b:55fa908cd0300ef4235b9436a1937930*/
(function (a) {
"use strict";
function b(fa, ga) {
if (a[fa]) return a[fa];
if (typeof require === "function") { try { return require(ga); } catch (ha) {} }
return null;
}
function c(fa, ga) { var ha = Number(fa); return isFinite(ha) ? ha : ga; }
function d(fa) { return Array.isArray(fa) ? fa : []; }
function e(fa) { return Math.round(fa * 1e6) / 1e6; }
function f(fa) {
if (fa == null) return "$";
var ga = String(fa), ha = "", ia = "";
function ja() { if (ia) { ha += "\\X2\\" + ia + "\\X0\\"; ia = ""; } }
for (var ka = 0; ka < ga.length; ka++) {
var la = ga.charCodeAt(ka), ma = ga.charAt(ka);
if (la > 126 || la < 32) { ia += ("0000" + la.toString(16).toUpperCase()).slice(-4); continue; }
ja();
ha += ma === "'" ? "''" : (ma === "\\" ? "\\\\" : ma);
}
ja();
return "'" + ha + "'";
}
function g(fa) {
fa = c(fa, 0);
if (Math.abs(fa) < 5e-10) return "0.";
var ga = (Math.round(fa * 1e9) / 1e9).toFixed(9).replace(/0+$/, "");
return ga;
}
function h(fa) {
fa = c(fa, 0);
if (Math.abs(fa) < 1e-15) return "0.";
var ga = Math.floor(Math.log(Math.abs(fa)) / Math.LN10), ha = Math.min(20, Math.max(9, 14 - ga));
return fa.toFixed(ha).replace(/0+$/, "");
}
function i(fa) { return "." + fa + "."; }
function j(fa) { return "(" + fa.join(",") + ")"; }
function k(fa) { return "#" + fa; }
function l(fa) { return j([g(fa[0]), g(fa[1]), g(fa[2])]); }
function m(fa) { return j([g(fa[0]), g(fa[1])]); }
var n = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz_$";
function o(fa) {
var ga = 1779033703, ha = 3144134277, ia = 1013904242, ja = 2773480762;
for (var ka = 0, la; ka < fa.length; ka++) {
la = fa.charCodeAt(ka);
ga = ha ^ Math.imul(ga ^ la, 597399067); ha = ia ^ Math.imul(ha ^ la, 2869860233);
ia = ja ^ Math.imul(ia ^ la, 951274213); ja = ga ^ Math.imul(ja ^ la, 2716044179);
}
ga = Math.imul(ia ^ (ga >>> 18), 597399067); ha = Math.imul(ja ^ (ha >>> 22), 2869860233);
ia = Math.imul(ga ^ (ia >>> 17), 951274213); ja = Math.imul(ha ^ (ja >>> 19), 2716044179);
ga ^= (ha ^ ia ^ ja); ha ^= ga; ia ^= ga; ja ^= ga;
return [ga >>> 0, ha >>> 0, ia >>> 0, ja >>> 0];
}
function p(fa) {
var ga = o(String(fa)), ha = [];
ga.forEach(function (la) { ha.push((la >>> 24) & 255, (la >>> 16) & 255, (la >>> 8) & 255, la & 255); });
function ia(la, ma) { var na = ""; for (var oa = 0; oa < ma; oa++) { na = n.charAt(la % 64) + na; la = Math.floor(la / 64); } return na; }
var ja = ia(ha[0], 2);
for (var ka = 1; ka < 16; ka += 3) ja += ia((ha[ka] << 16) + (ha[ka + 1] << 8) + ha[ka + 2], 4);
return ja;
}
function q(fa) { return typeof fa === "string" && fa.length === 22 && /^[0-3]/.test(fa) && fa.split("").every(function (ga) { return n.indexOf(ga) >= 0; }); }
function r(fa) { return [fa[0], -fa[2], fa[1]]; }
function s(fa, ga) { return [fa[0] - ga[0], fa[1] - ga[1], fa[2] - ga[2]]; }
function t(fa, ga) { return [fa[0] + ga[0], fa[1] + ga[1], fa[2] + ga[2]]; }
function u(fa, ga) { return [fa[0] * ga, fa[1] * ga, fa[2] * ga]; }
function v(fa, ga) { return fa[0] * ga[0] + fa[1] * ga[1] + fa[2] * ga[2]; }
function w(fa, ga) { return [fa[1] * ga[2] - fa[2] * ga[1], fa[2] * ga[0] - fa[0] * ga[2], fa[0] * ga[1] - fa[1] * ga[0]]; }
function x(fa) { var ga = Math.sqrt(v(fa, fa)); return ga > 1e-12 ? u(fa, 1 / ga) : [0, 0, 1]; }
function y(fa, ga, ha) {
var ia = Math.cos(ha), ja = Math.sin(ha), ka = fa[0], la = fa[1] * ia - fa[2] * ja, ma = fa[1] * ja + fa[2] * ia;
var na = Math.cos(ga), oa = Math.sin(ga);
return [ka * na + ma * oa, la, -ka * oa + ma * na];
}
function z(fa) { return Math.sqrt(v(fa, fa)); }
function A(fa) { var ga = 0; for (var ha = 0; ha < fa.length; ha++) { var ia = fa[ha], ja = fa[(ha + 1) % fa.length]; ga += ia[0] * ja[1] - ja[0] * ia[1]; } return ga / 2; }
function B(fa, ga) {
ga = ga || 1e-9;
var ha = [];
fa.forEach(function (ia) { var ja = ha[ha.length - 1]; if (ja && Math.abs(ja[0] - ia[0]) <= ga && Math.abs(ja[1] - ia[1]) <= ga) return; ha.push(ia); });
while (ha.length > 1 && Math.abs(ha[0][0] - ha[ha.length - 1][0]) <= ga && Math.abs(ha[0][1] - ha[ha.length - 1][1]) <= ga) ha.pop();
return ha;
}
function C(fa, ga) { var ha = A(fa); return (ha < 0) === !!ga ? fa.slice().reverse() : fa.slice(); }
function D(fa, ga, ha) {
var ia = v(fa, ga) + 1, ja;
if (ia < 1e-9) ja = Math.abs(fa[0]) > Math.abs(fa[2]) ? [-fa[1], fa[0], 0, 0] : [0, -fa[2], fa[1], 0];
else { var ka = w(fa, ga); ja = [ka[0], ka[1], ka[2], ia]; }
var la = Math.sqrt(ja[0] * ja[0] + ja[1] * ja[1] + ja[2] * ja[2] + ja[3] * ja[3]); ja = ja.map(function (qa) { return qa / la; });
var ma = [ja[0], ja[1], ja[2]], na = ja[3], oa = w(ma, ha), pa = w(ma, oa);
return t(ha, t(u(oa, 2 * na), u(pa, 2)));
}
var E = { porta: "IFCDOOR", janela: "IFCWINDOW", pilar: "IFCCOLUMN", viga: "IFCBEAM", parede: "IFCWALL", laje: "IFCSLAB", piso: "IFCSLAB" };
var F = { parede: "Parede", laje: "Laje", pilar: "Pilar", viga: "Viga", escada: "Escada", guarda: "Guarda-corpo" };
var G = { parede: "Alvenaria", laje: "Laje de concreto", pilar: "Concreto armado", viga: "Concreto armado", cobertura: "Telha cerâmica", escada: "Concreto armado", guarda: "Aço" };
var H = { "alvenaria": 0xfbfbfb , "laje de concreto": 0xb7b7b4 , "concreto armado": 0xa2a4a3 , "telha cerâmica": 0xa65a3a, "concreto": 0xa9b0b8,
"madeira": 0xb88a5a, "madeira serrada": 0xb88a5a,
"madeira mel": 0xac875b, "concreto claro": 0xc2c1bb, "madeira clara": 0xb58a55, "madeira nogueira": 0x6b4a32, "madeira macica": 0xb59068, "madeira macica avermelhada": 0x98441d, "madeira escura": 0x3b2a20, "ceramica terracota": 0xb5623c, "branco": 0xf0f0ee, "alumínio branco": 0xf1f1ee, "alumínio preto": 0x232527, "alumínio bronze": 0x58463a, "argamassa": 0xc4c2bc,
"vidro": 0x9fd3f0, "alumínio": 0xc9ced6, "aço": 0x8a8f96, "metal": 0x8a8f96 };
var I = { agua_fria: "DOMESTICCOLDWATER", agua_quente: "DOMESTICHOTWATER", esgoto: "SEWAGE", ventilacao: "VENT", pluvial: "STORMWATER", eletrica: "ELECTRICAL", ar: "AIRCONDITIONING", bandeja: "ELECTRICAL" };
var J = { ralo_sifonado: "FLOORTRAP", ralo_seco: "FLOORWASTE", caixa_sifonada: "GULLYTRAP", espera_maquina: "BEND", caixa_4x2: "POWER", caixa_4x4: "POWER", caixa_octogonal: "POWER" };
function K(fa, ga, ha) {
ga = ga || {}; var ia = "IFCFIRESUPPRESSIONTERMINAL";
switch (fa) {
case "inc-extintor": case "inc-extintor-esp": return [ia, "USERDEFINED"];
case "inc-hidrante": return [ia, ga.Mangotinho ? "HOSEREEL" : "FIREHYDRANT"];
case "inc-recalque": return [ia, "BREECHINGINLET"];
case "inc-hidrante-urbano": return [ia, "FIREHYDRANT"];
case "inc-acionador": return ga.Funcao === "Bomba" ? ["IFCSWITCHINGDEVICE", "STARTER"] : ["IFCALARM", "MANUALPULLBOX"];
case "inc-avisador": case "acs-alarme": return ["IFCALARM", ga.Som === false ? "LIGHT" : "SIREN"];
case "inc-detector": return ["IFCSENSOR", { "fumaça": "SMOKESENSOR", "calor": "HEATSENSOR", "chama": "FIRESENSOR", "gás": "GASSENSOR" }[ga.Principio] || "FIRESENSOR"];
case "inc-central": return ga.Equipamento === "Bateria" ? ["IFCELECTRICFLOWSTORAGEDEVICE", "BATTERY"] : ["IFCUNITARYCONTROLELEMENT", ga.Equipamento === "Repetidor" ? "INDICATORPANEL" : "ALARMPANEL"];
case "inc-telefone": return ["IFCCOMMUNICATIONSAPPLIANCE", "USERDEFINED"];
case "inc-luminaria": return ["IFCLIGHTFIXTURE", "SECURITYLIGHTING"];
case "inc-ilum-esp": return ga.Modelo_luz === "central" ? ["IFCELECTRICFLOWSTORAGEDEVICE", "BATTERY"] : ["IFCLIGHTFIXTURE", "SECURITYLIGHTING"];
case "inc-compart": return ga.Peca === "damper" ? ["IFCDAMPER", "FIREDAMPER"] : null;
case "inc-vga": return ["IFCVALVE", "CHECK"];
case "exa-parede": case "exa-teto": case "exa-luminaria": return ["IFCFAN", "TUBEAXIAL"];
case "exa-linha": return ["IFCFAN", "USERDEFINED"];
case "exa-veneziana": return ["IFCAIRTERMINAL", "LOUVRE"];
case "exa-boca": case "exa-grelha-porta": return ["IFCAIRTERMINAL", "GRILLE"];
case "exa-chapeu": return ["IFCSTACKTERMINAL", "COWL"];
case "inc-antipanico": return ["IFCDISCRETEACCESSORY", "USERDEFINED"];
case "inc-placa": case "inc-placa-it15": case "acs-placa": return ha ? ["IFCSIGN", "PICTORAL"] : null;
}
return null;
}
var L = { joelho90: "BEND", joelho45: "BEND", te: "JUNCTION", te_reducao: "JUNCTION", juncao: "JUNCTION", juncao_reducao: "JUNCTION", curva90: "BEND", curva45: "BEND", cruzeta: "JUNCTION", luva: "CONNECTOR", reducao: "TRANSITION" };
var M = { joelho90: "BEND", joelho45: "BEND", te: "TEE", te_reducao: "TEE", juncao: "TEE", cruzeta: "CROSS", reducao: "REDUCER" };
var N = {
sanitario: { ifc: "IFCSANITARYTERMINAL", tipo: "USERDEFINED", revitImporta: "OST_PlumbingFixtures" },
residuo: { ifc: "IFCWASTETERMINAL", tipo: null , revitImporta: "OST_PlumbingEquipment" },
fluxo: { ifc: "IFCFLOWTERMINAL", tipo: null , revitImporta: "OST_GenericModel" }
};
var O = N.sanitario;
var P = {
instancia: { chave: "instancia", pre: "CEILING", tipo: false, objectType: null },
tipo: { chave: "tipo", pre: "NOTDEFINED", tipo: "CEILING", objectType: null },
ambos: { chave: "ambos", pre: "CEILING", tipo: "CEILING", objectType: null },
objectType: { chave: "objectType", pre: "USERDEFINED", tipo: false, objectType: "CEILING" }
};
var Q = P.ambos;
var R = {
parede: { ifc: "IFCWALL", revit: "Paredes", linha: "Paredes\t\tIfcWall" },
laje: { ifc: "IFCSLAB", tipo: "FLOOR", revit: "Pisos", linha: "Pisos\t\tIfcSlab\tFLOOR" },
pilar: { ifc: "IFCCOLUMN", revit: "Pilares estruturais", linha: "Pilares estruturais\t\tIfcColumn" },
viga: { ifc: "IFCBEAM", revit: "Quadro estrutural", linha: "Quadro estrutural\t\tIfcBuildingElementProxy",
proxy: "IfcBeam chega em Quadro estrutural (ida e volta 08/10/2026: v1 e v2 ok); proxy viraria Modelo genérico" },
cobertura: { ifc: "IFCROOF", revit: "Telhados", linha: "Telhados\t\tIfcRoof" },
porta: { ifc: "IFCDOOR", revit: "Portas", linha: "Portas\t\tIfcDoor" },
janela: { ifc: "IFCWINDOW", revit: "Janelas", linha: "Janelas\t\tIfcWindow" },
generico: { ifc: "IFCBUILDINGELEMENTPROXY", revit: "Modelos genéricos", linha: "Modelos genéricos\t\tIfcBuildingElementProxy" },
escada: { ifc: "IFCSTAIR", revit: "Escadas", linha: "Escadas\t\tIfcStair" },
lance: { ifc: "IFCSTAIRFLIGHT", tipo: "STRAIGHT", revit: "Escadas", parte: "escada" },
patamar: { ifc: "IFCSLAB", tipo: "LANDING", revit: "Escadas", parte: "escada" },
guarda: { ifc: "IFCRAILING", revit: "Guarda-corpos", linha: "Guarda-corpos\t\tIfcRailing" },
rampa: { ifc: "IFCRAMP", revit: "Rampas", linha: "Rampas\t\tIfcRamp" },
lanceRampa: { ifc: "IFCRAMPFLIGHT", tipo: "STRAIGHT", revit: "Rampas", parte: "rampa" },
patamarRampa: { ifc: "IFCSLAB", tipo: "LANDING", revit: "Rampas", parte: "rampa" },
eixos: { ifc: "IFCGRID", revit: "Eixos", linha: "Eixos\t\tIfcGrid" },
tubo: { ifc: "IFCPIPESEGMENT", revit: "Tubulação", linha: "Tubulação\t\tIfcPipeSegment" },
tuboFlexivel: { ifc: "IFCPIPESEGMENT", tipo: "FLEXIBLESEGMENT", revit: "Tubulação flexível", linha: "Tubulação flexível\t\tIfcPipeSegment\tFLEXIBLESEGMENT" },
conexaoTubo: { ifc: "IFCPIPEFITTING", revit: "Conexões de tubo", linha: "Conexões de tubo\t\tIfcPipeFitting" },
eletroduto: { ifc: "IFCCABLECARRIERSEGMENT", tipo: "CONDUITSEGMENT", revit: "Conduites", linha: "Conduites\t\tIFCCableCarrierSegment\tCONDUITSEGMENT" },
conexaoEletroduto: { ifc: "IFCCABLECARRIERFITTING", revit: "Conexões do conduite", linha: "Conexões do conduite\t\tIFCCableCarrierFitting" },
duto: { ifc: "IFCDUCTSEGMENT", revit: "Dutos", linha: "Dutos\t\tIfcDuctSegment" },
dutoFlexivel: { ifc: "IFCDUCTSEGMENT", tipo: "FLEXIBLESEGMENT", revit: "Dutos flexíveis", linha: "Dutos flexíveis\t\tIfcDuctSegment\tFLEXIBLESEGMENT" },
conexaoDuto: { ifc: "IFCDUCTFITTING", revit: "Conexões de duto", linha: "Conexões de duto\t\tIfcDuctFitting" },
pecaHidro: { ifc: O.ifc, tipo: O.tipo, revit: "Peças hidrossanitárias", linha: "Peças hidrossanitárias\t\tIfcFlowTerminal",
importa: "o importador do Revit leva IfcFlowTerminal para Modelos genéricos e IfcSanitaryTerminal para Peças hidrossanitárias (revit-ifc, IFCCategoryUtil.cs; ida e volta 09/10/2026: k1 em Modelos genéricos)" },
caixaEletrica: { ifc: "IFCJUNCTIONBOX", revit: "Dispositivos elétricos", linha: "Dispositivos elétricos\t\tIfcBuildingElementProxy",
proxy: "IfcJunctionBox chega em Dispositivos elétricos (ida e volta 08/10/2026: k2 ok); proxy viraria Modelo genérico" },
bandeja: { ifc: "IFCCABLECARRIERSEGMENT", tipo: "CABLETRAYSEGMENT", revit: "Bandejas de cabos", linha: "Bandejas de cabos\t\tIFCCableCarrierSegment\tCABLETRAYSEGMENT" },
conexaoBandeja: { ifc: "IFCCABLECARRIERFITTING", revit: "Conexões da bandeja de cabos", linha: "Conexões da bandeja de cabos\t\tIFCCableCarrierFittingType", comTipo: true },
acessorioTubo: { ifc: "IFCVALVE", revit: "Acessórios do tubo", linha: "Acessórios do tubo\t\tIfcValveType", comTipo: true },
luminaria: { ifc: "IFCLIGHTFIXTURE", revit: "Luminárias", linha: "Luminárias\t\tIfcLightFixtureType", comTipo: true },
tomada: { ifc: "IFCOUTLET", revit: "Dispositivos elétricos", linha: "Dispositivos elétricos\t\tIfcBuildingElementProxy",
proxy: "o importador do Revit leva IfcOutletType para Dispositivos elétricos (revit-ifc, IFCCategoryUtil.cs); proxy viraria Modelo genérico — a ocorrência vai com o IfcOutletType" },
interruptor: { ifc: "IFCSWITCHINGDEVICE", revit: "Dispositivos elétricos", linha: "Dispositivos elétricos\t\tIfcBuildingElementProxy",
proxy: "o importador do Revit leva IfcSwitchingDevice para Dispositivos elétricos (revit-ifc, IFCCategoryUtil.cs); proxy viraria Modelo genérico" },
quadro: { ifc: "IFCELECTRICDISTRIBUTIONBOARD", revit: "Equipamento elétrico", linha: "Equipamento elétrico\t\tIfcBuildingElementProxy",
proxy: "o importador do Revit leva IfcElectricDistributionBoard para Equipamento elétrico (revit-ifc, IFCCategoryUtil.cs); proxy viraria Modelo genérico" },
ambiente: { ifc: "IFCSPACE", tipo: null, revit: "Ambientes", linha: "Ambientes\t\tIfcSpace", abrirIfc: "Ambientes", abrirIfcOst: "OST_Rooms",
importa: "o Abrir IFC do Revit 2027 recria o AMBIENTE (Room) a partir do IfcSpace (ida e volta de 09/10/2026) — a área e o volume o Revit recalcula" },
forro: { ifc: "IFCCOVERING", tipo: Q.pre, tipoIfc: Q.tipo || null, objectType: Q.objectType, variante: Q.chave,
revit: "Forros", linha: "Forros\t\tIfcCovering", abrirIfc: "Forros", abrirIfcOst: "OST_Ceilings",
importa: "pela tabela do importador (revit-ifc, IFCCategoryUtil.cs) (IfcCovering, CEILING) vai para Forros; a ida e volta de 09/10/2026 levou para Modelos genéricos — a forma do IFC sai de FORRO_IFC (prova: tools/forro-prova-ifc.js)" },
topossolido: { ifc: "IFCGEOGRAPHICELEMENT", tipo: "TERRAIN", revit: "Sólido topográfico", linha: "Sólido topográfico\t\tIfcGeographicElement\tTERRAIN", abrirIfc: "Terreno", abrirIfcOst: "OST_Site",
importa: "o importador do Revit (IFCCategoryUtil.cs) leva IfcGeographicElement para Terreno (OST_Site) como forma; não recria o Sólido topográfico" },
plataforma: { ifc: "IFCGEOGRAPHICELEMENT", tipo: "USERDEFINED", revit: "Sólido topográfico", parte: "topossolido", abrirIfc: "Terreno", abrirIfcOst: "OST_Site" }
};
(function (fa) { for (var ga in fa) if (fa.hasOwnProperty(ga)) R[ga] = fa[ga]; })({
telhado: { ifc: "IFCROOF", revit: "Telhados", linha: "Telhados\t\tIfcRoof", abrirIfc: "Telhados", abrirIfcOst: "OST_Roofs" },
aguaTelhado: { ifc: "IFCSLAB", tipo: "ROOF", revit: "Telhados", parte: "telhado", abrirIfc: "Telhados", abrirIfcOst: "OST_Roofs" },
calha: { ifc: "IFCPIPESEGMENT", tipo: "GUTTER", revit: "Telhados", linha: "Telhados\tCalhas\tIfcPipeSegment\tGUTTER", abrirIfc: "Tubulação", abrirIfcOst: "OST_PipeCurves",
importa: "o importador do Revit leva IfcPipeSegment para Tubulação (revit-ifc, IFCCategoryUtil.cs; não há linha para GUTTER): a calha chega como tubo — calha nativa, só pelo plugin" },
bordaTelhado: { ifc: "IFCCOVERING", tipo: "MOLDING", revit: "Telhados", linha: "Telhados\tBordas\tIfcCovering\tMOLDING", abrirIfc: "Modelos genéricos", abrirIfcOst: "OST_GenericModel",
importa: "o importador do Revit não tem linha para (IfcCovering, MOLDING): Modelos genéricos (revit-ifc, IFCCategoryUtil.cs)" },
intradorso: { ifc: "IFCCOVERING", tipo: "CLADDING", revit: "Telhados", linha: "Telhados\tIntradorsos de telhado\tIfcCovering\tCLADDING", abrirIfc: "Modelos genéricos", abrirIfcOst: "OST_GenericModel",
importa: "o importador do Revit não tem linha para (IfcCovering, CLADDING): Modelos genéricos (revit-ifc, IFCCategoryUtil.cs)" },
sapata: { ifc: "IFCFOOTING", tipo: "PAD_FOOTING", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation",
importa: "IfcFooting → OST_StructuralFoundation pela tabela do importador (revit-ifc, IFCCategoryUtil.cs)" },
bloco: { ifc: "IFCFOOTING", tipo: "PILE_CAP", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation",
importa: "IfcFooting → OST_StructuralFoundation pela tabela do importador (revit-ifc, IFCCategoryUtil.cs)" },
corrida: { ifc: "IFCFOOTING", tipo: "STRIP_FOOTING", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation",
importa: "IfcFooting → OST_StructuralFoundation pela tabela do importador (revit-ifc, IFCCategoryUtil.cs)" },
baldrame: { ifc: "IFCFOOTING", tipo: "FOOTING_BEAM", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation",
importa: "IfcFooting → OST_StructuralFoundation pela tabela do importador (revit-ifc, IFCCategoryUtil.cs)" },
estaca: { ifc: "IFCPILE", tipo: "BORED", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation",
importa: "IfcPile → OST_StructuralFoundation pela tabela do importador (revit-ifc, IFCCategoryUtil.cs)" },
radier: { ifc: "IFCSLAB", tipo: "BASESLAB", revit: "Fundações estruturais", linha: "Fundações estruturais\t\tIfcSlab\tBASESLAB", abrirIfc: "Fundações estruturais", abrirIfcOst: "OST_StructuralFoundation" },
membroTelhado: { ifc: "IFCMEMBER", revit: "Telhados", parte: "telhado" },
membroWoodFrame: { ifc: "IFCMEMBER", revit: "Paredes", parte: "parede" },
membroCerca: { ifc: "IFCMEMBER", tipo: "POST", revit: "Modelos genéricos", parte: "generico" },
vigaTelhado: { ifc: "IFCBEAM", tipo: "BEAM", revit: "Telhados", parte: "telhado" },
pilarTelhado: { ifc: "IFCCOLUMN", tipo: "COLUMN", revit: "Telhados", parte: "telhado" },
telhaTelhado: { ifc: "IFCCOVERING", tipo: "ROOFING", revit: "Telhados", parte: "telhado" },
placaTelhado: { ifc: "IFCPLATE", tipo: "SHEET", revit: "Telhados", parte: "telhado" }
});
var S = { IFCWALL: "parede", IFCSLAB: "laje", IFCCOLUMN: "pilar", IFCBEAM: "viga", IFCROOF: "cobertura", IFCDOOR: "porta", IFCWINDOW: "janela", IFCBUILDINGELEMENTPROXY: "generico",
IFCSPACE: "ambiente", IFCCOVERING: "forro", IFCGEOGRAPHICELEMENT: "topossolido" };
var T = { ralo_sifonado: "pecaHidro", ralo_seco: "pecaHidro", caixa_sifonada: "pecaHidro", caixa_4x2: "caixaEletrica", caixa_4x4: "caixaEletrica", caixa_octogonal: "caixaEletrica" };
function U(fa, ga) {
ga = ga || 1e-9;
var ha = B(fa, ga), ia = true;
while (ia && ha.length > 3) {
ia = false;
for (var ja = 0; ja < ha.length && ha.length > 3; ja++) {
var ka = ha[(ja - 1 + ha.length) % ha.length], la = ha[ja], ma = ha[(ja + 1) % ha.length];
var na = la[0] - ka[0], oa = la[1] - ka[1], pa = ma[0] - la[0], qa = ma[1] - la[1];
var ra = Math.sqrt(na * na + oa * oa), sa = Math.sqrt(pa * pa + qa * qa);
if (ra <= ga || sa <= ga || Math.abs(na * qa - oa * pa) <= ga * ra * sa) { ha.splice(ja, 1); ia = true; break; }
}
ha = B(ha, ga);
}
return ha;
}
function V(fa) {
var ga = fa.length;
function ha(ma, na, oa) { var pa = (na[0] - ma[0]) * (oa[1] - ma[1]) - (na[1] - ma[1]) * (oa[0] - ma[0]); return Math.abs(pa) < 1e-12 ? 0 : (pa > 0 ? 1 : -1); }
function ia(ma, na, oa) { return Math.min(ma[0], oa[0]) - 1e-12 <= na[0] && na[0] <= Math.max(ma[0], oa[0]) + 1e-12 && Math.min(ma[1], oa[1]) - 1e-12 <= na[1] && na[1] <= Math.max(ma[1], oa[1]) + 1e-12; }
function ja(ma, na, oa, pa) {
var qa = ha(ma, na, oa), ra = ha(ma, na, pa), sa = ha(oa, pa, ma), ta = ha(oa, pa, na);
if (qa !== ra && sa !== ta) return true;
return (qa === 0 && ia(ma, oa, na)) || (ra === 0 && ia(ma, pa, na)) || (sa === 0 && ia(oa, ma, pa)) || (ta === 0 && ia(oa, na, pa));
}
for (var ka = 0; ka < ga; ka++) for (var la = ka + 1; la < ga; la++) {
if (la === ka + 1 || (ka === 0 && la === ga - 1)) continue;
if (ja(fa[ka], fa[(ka + 1) % ga], fa[la], fa[(la + 1) % ga])) return true;
}
return false;
}
var W = 1.5;
function X(fa) { return Math.max((c(fa.dn, 0) || 40) / 2000, 0.008) * 1.45; }
function Y(fa, ga) {
var ha = [c(fa.x, 0), c(fa.y, 0), c(fa.z, 0)], ia = [];
function ja(ka) { if (z(ka) < 1e-9) return; ka = x(ka); if (!ia.some(function (la) { return v(la, ka) > 0.9999; })) ia.push(ka); }
d(fa.ramos).forEach(function (ka) {
var la = ga[ka]; if (!la) return;
var ma = [la.p1.x, la.p1.y, la.p1.z], na = [la.p2.x, la.p2.y, la.p2.z], oa = z(s(ma, ha)), pa = z(s(na, ha));
if (Math.min(oa, pa) <= 0.03) ja(oa <= pa ? s(na, ma) : s(ma, na));
else { ja(s(na, ma)); ja(s(ma, na)); }
});
if (!ia.length) ia.push([0, 1, 0], [0, -1, 0]);
return ia;
}
function Z(fa) {
var ga = String(fa || "").toLowerCase().trim();
if (H[ga] != null) return H[ga];
var ha = 0; for (var ia = 0; ia < ga.length; ia++) ha = (ha * 31 + ga.charCodeAt(ia)) >>> 0;
return 0x808080 + (ha & 0x3f3f3f);
}
var _ = {
Pset_BeamCommon: ["IFCBEAM", "Reference Status Span Slope Roll IsExternal ThermalTransmittance LoadBearing FireRating"],
Pset_BuildingElementProxyCommon: ["IFCBUILDINGELEMENTPROXY", "Reference Status IsExternal ThermalTransmittance LoadBearing FireRating"],
Pset_CableCarrierSegmentTypeConduitSegment: ["IFCCABLECARRIERSEGMENT", "NominalWidth NominalHeight ConduitShapeType IsRigid NominalDiameter"],
Pset_ColumnCommon: ["IFCCOLUMN", "Reference Status Slope Roll IsExternal ThermalTransmittance LoadBearing FireRating"],
Pset_CoveringCommon: ["IFCCOVERING", "Reference Status AcousticRating FlammabilityRating FragilityRating Combustible SurfaceSpreadOfFlame Finish IsExternal ThermalTransmittance FireRating"],
Pset_DoorCommon: ["IFCDOOR", "Reference Status FireRating AcousticRating SecurityRating DurabilityRating HygrothermalRating WaterTightnessRating MechanicalLoadRating WindLoadRating Infiltration IsExternal ThermalTransmittance GlazingAreaFraction HandicapAccessible FireExit HasDrive SelfClosing SmokeStop"],
Pset_DuctSegmentTypeCommon: ["IFCDUCTSEGMENT", "Reference Status CrossSectionShape WorkingPressure PressureRange TemperatureRange LongitudinalSeam NominalDiameterOrWidth NominalHeight Reinforcement ReinforcementSpacing"],
Pset_MechanicalFastenerBolt: ["IFCMECHANICALFASTENER", "ThreadDiameter ThreadLength NutsCount WashersCount HeadShape KeyShape NutShape WasherShape"],
Pset_PipeSegmentOccurrence: ["IFCPIPESEGMENT", "InteriorRoughnessCoefficient Colour Gradient InvertElevation"],
Pset_PipeSegmentTypeCommon: ["IFCPIPESEGMENT", "Reference Status WorkingPressure PressureRange TemperatureRange NominalDiameter InnerDiameter OuterDiameter Length"],
Pset_RailingCommon: ["IFCRAILING", "Reference Status Height Diameter IsExternal"],
Pset_RampCommon: ["IFCRAMP", "Reference Status RequiredHeadroom RequiredSlope HandicapAccessible HasNonSkidSurface FireExit IsExternal ThermalTransmittance LoadBearing FireRating"],
Pset_RoofCommon: ["IFCROOF", "Reference Status AcousticRating IsExternal ThermalTransmittance FireRating LoadBearing"],
Pset_SiteCommon: ["IFCSITE", "Reference BuildableArea SiteCoverageRatio FloorAreaRatio BuildingHeightLimit TotalArea"],
Pset_SlabCommon: ["IFCSLAB", "Reference Status AcousticRating FireRating PitchAngle Combustible SurfaceSpreadOfFlame Compartmentation IsExternal ThermalTransmittance LoadBearing"],
Pset_SpaceCommon: ["IFCSPATIALELEMENT", "Reference IsExternal GrossPlannedArea NetPlannedArea PubliclyAccessible HandicapAccessible"],
Pset_SpaceCoveringRequirements: ["IFCSPATIALELEMENT", "FloorCovering FloorCoveringThickness WallCovering WallCoveringThickness CeilingCovering CeilingCoveringThickness SkirtingBoard SkirtingBoardHeight Molding MoldingHeight ConcealedFlooring ConcealedFlooringOffset ConcealedCeiling ConcealedCeilingOffset"],
Pset_SpaceOccupancyRequirements: ["IFCSPATIALELEMENT IFCSPATIALZONE IFCZONE", "OccupancyType OccupancyNumber OccupancyNumberPeak OccupancyTimePerDay AreaPerOccupant MinimumHeadroom IsOutlookDesirable"],
Pset_StairCommon: ["IFCSTAIR", "Reference Status NumberOfRiser NumberOfTreads RiserHeight TreadLength NosingLength WalkingLineOffset TreadLengthAtOffset TreadLengthAtInnerSide WaistThickness RequiredHeadroom HandicapAccessible HasNonSkidSurface IsExternal ThermalTransmittance LoadBearing FireRating FireExit"],
Pset_StairFlightCommon: ["IFCSTAIRFLIGHT", "Reference Status NumberOfRiser NumberOfTreads RiserHeight TreadLength NosingLength WalkingLineOffset TreadLengthAtOffset TreadLengthAtInnerSide Headroom WaistThickness"],
Pset_WallCommon: ["IFCWALL", "Reference Status AcousticRating FireRating Combustible SurfaceSpreadOfFlame ThermalTransmittance IsExternal LoadBearing ExtendToStructure Compartmentation"],
Pset_WindowCommon: ["IFCWINDOW", "Reference Status AcousticRating FireRating SecurityRating IsExternal Infiltration ThermalTransmittance GlazingAreaFraction HasSillExternal HasSillInternal HasDrive SmokeStop FireExit WaterTightnessRating MechanicalLoadRating WindLoadRating"],
Qto_BeamBaseQuantities: ["IFCBEAM", "Length CrossSectionArea OuterSurfaceArea GrossSurfaceArea NetSurfaceArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_BuildingElementProxyQuantities: ["IFCBUILDINGELEMENTPROXY", "NetSurfaceArea NetVolume"],
Qto_CableCarrierSegmentBaseQuantities: ["IFCCABLECARRIERSEGMENT", "GrossWeight Length CrossSectionArea OuterSurfaceArea"],
Qto_ColumnBaseQuantities: ["IFCCOLUMN", "Length CrossSectionArea OuterSurfaceArea GrossSurfaceArea NetSurfaceArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_CoveringBaseQuantities: ["IFCCOVERING", "Width GrossArea NetArea"],
Qto_DoorBaseQuantities: ["IFCDOOR", "Width Height Perimeter Area"],
Qto_DuctSegmentBaseQuantities: ["IFCDUCTSEGMENT", "Length GrossCrossSectionArea NetCrossSectionArea OuterSurfaceArea GrossWeight"],
Qto_MemberBaseQuantities: ["IFCMEMBER", "Length CrossSectionArea OuterSurfaceArea GrossSurfaceArea NetSurfaceArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_OpeningElementBaseQuantities: ["IFCOPENINGELEMENT", "Width Height Depth Area Volume"],
Qto_PipeSegmentBaseQuantities: ["IFCPIPESEGMENT", "Length GrossCrossSectionArea NetCrossSectionArea OuterSurfaceArea GrossWeight NetWeight FootPrintArea"],
Qto_PlateBaseQuantities: ["IFCPLATE", "Width Perimeter GrossArea NetArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_RailingBaseQuantities: ["IFCRAILING", "Length"],
Qto_RampFlightBaseQuantities: ["IFCRAMPFLIGHT", "Length Width GrossArea NetArea GrossVolume NetVolume"],
Qto_RoofBaseQuantities: ["IFCROOF", "GrossArea NetArea ProjectedArea"],
Qto_SiteBaseQuantities: ["IFCSITE", "GrossPerimeter GrossArea"],
Qto_SlabBaseQuantities: ["IFCSLAB", "Width Length Depth Perimeter GrossArea NetArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_SpaceBaseQuantities: ["IFCSPACE", "Height FinishCeilingHeight FinishFloorHeight GrossPerimeter NetPerimeter GrossFloorArea NetFloorArea GrossWallArea NetWallArea GrossCeilingArea NetCeilingArea GrossVolume NetVolume"],
Qto_StairFlightBaseQuantities: ["IFCSTAIRFLIGHT", "Length GrossVolume NetVolume"],
Qto_WallBaseQuantities: ["IFCWALL", "Length Width Height GrossFootPrintArea NetFootPrintArea GrossSideArea NetSideArea GrossVolume NetVolume GrossWeight NetWeight"],
Qto_WindowBaseQuantities: ["IFCWINDOW", "Width Height Perimeter Area"]
};
function $(fa, ga) { return ga ? "OrcaPRO_Quantidades" : (fa === "Pset_OrcaPRO_Projeto" ? "OrcaPRO_Projeto" : "OrcaPRO_Parametros"); }
function aa(fa, ga, ha) {
var ia = _[fa]; if (!ia) return false;
var ja = " " + ia[0] + " ", ka = String(ga || "").replace(/TYPE$/, "");
if (ja.indexOf(" " + ka + " ") < 0 && !(ka === "IFCSPACE" && ja.indexOf(" IFCSPATIALELEMENT ") >= 0)) return false;
return (" " + ia[1] + " ").indexOf(" " + ha + " ") >= 0;
}
function ba(fa, ga) {
ga = ga || {};
var ha = String(ga.esquema || "").toUpperCase().indexOf("IFC4X3") === 0, ia = null;
var ja = b("BimEdit", "./bimedit.js"), ka = b("BimVolume", "./bimvolume.js");
var la = b("BimArq", "./bimarq.js"), ma = b("BimInst", "./biminst.js");
var na = b("BimCurva", "./bimcurva.js");
var oa = [], pa = 0, qa = [], ra = {}, sa = [], ta = [], ua = {};
var va = {};
var wa = {};
d(fa && fa.caixas).forEach(function (Sd) { if (Sd && Sd.id != null && Sd.conc && typeof Sd.conc.rotulo === "string" && /A CALCULAR/.test(Sd.conc.rotulo)) wa[String(Sd.id)] = Sd.conc.rotulo; });
function xa(Sd, Td) { pa++; oa.push("#" + pa + "=" + Sd + "(" + Td.join(",") + ");"); return pa; }
var ya = String(ga.semente || ga.projeto || "orcapro");
function za(Sd) { return f(p(ya + "|" + Sd)); }
var Aa = ga.agora ? new Date(ga.agora) : new Date();
if (isNaN(Aa.getTime())) Aa = new Date(0);
var Ba = xa("IFCPERSON", ["$", f(ga.autor || "Usuário OrçaPRO"), "$", "$", "$", "$", "$", "$"]);
var Ca = xa("IFCORGANIZATION", ["$", f(ga.empresa || "OrçaPRO"), "$", "$", "$"]);
var Da = xa("IFCPERSONANDORGANIZATION", [k(Ba), k(Ca), "$"]);
var Ea = xa("IFCORGANIZATION", ["$", f("RA Engenharia"), f("OrçaPRO"), "$", "$"]);
var Fa = xa("IFCAPPLICATION", [k(Ea), f(ga.versaoApp || "1"), f("OrçaPRO — modelador BIM"), f("OrcaPRO")]);
var Ga = xa("IFCOWNERHISTORY", [k(Da), k(Fa), "$", i("NOTDEFINED"), "$", "$", "$", String(Math.floor(Aa.getTime() / 1000))]);
var Ha = k(Ga);
var Ia = xa("IFCCARTESIANPOINT", [l([0, 0, 0])]), Ja = xa("IFCCARTESIANPOINT", [m([0, 0])]);
var Ka = xa("IFCDIRECTION", [l([0, 0, 1])]), La = xa("IFCDIRECTION", [l([1, 0, 0])]);
var Ma = xa("IFCAXIS2PLACEMENT3D", [k(Ia), k(Ka), k(La)]);
var Na = xa("IFCAXIS2PLACEMENT2D", [k(Ja), "$"]);
var Oa = xa("IFCGEOMETRICREPRESENTATIONCONTEXT", ["$", f("Model"), "3", "1.E-05", k(Ma), "$"]);
var Pa = xa("IFCGEOMETRICREPRESENTATIONSUBCONTEXT", [f("Body"), f("Model"), "*", "*", "*", "*", k(Oa), "$", i("MODEL_VIEW"), "$"]);
var Qa = xa("IFCGEOMETRICREPRESENTATIONSUBCONTEXT", [f("Axis"), f("Model"), "*", "*", "*", "*", k(Oa), "$", i("GRAPH_VIEW"), "$"]);
var Ra = [
xa("IFCSIUNIT", ["*", i("LENGTHUNIT"), "$", i("METRE")]), xa("IFCSIUNIT", ["*", i("AREAUNIT"), "$", i("SQUARE_METRE")]),
xa("IFCSIUNIT", ["*", i("VOLUMEUNIT"), "$", i("CUBIC_METRE")]), xa("IFCSIUNIT", ["*", i("PLANEANGLEUNIT"), "$", i("RADIAN")]),
xa("IFCSIUNIT", ["*", i("MASSUNIT"), i("KILO"), i("GRAM")])
];
var Sa = xa("IFCUNITASSIGNMENT", [j(Ra.map(k))]);
var Ta = xa("IFCPROJECT", [za("projeto"), Ha, f(ga.projeto || "Projeto OrçaPRO"), f("Modelado no OrçaPRO"), "$", "$", "$", j([k(Oa)]), k(Sa)]);
var Ua = xa("IFCLOCALPLACEMENT", ["$", k(Ma)]);
var Va = xa("IFCSITE", [za("site"), Ha, f(ga.terreno || "Terreno"), "$", "$", k(Ua), "$", "$", i("ELEMENT"), "$", "$", "$", "$", "$"]);
var Wa = xa("IFCLOCALPLACEMENT", [k(Ua), k(Ma)]);
var Xa = xa("IFCBUILDING", [za("edificio"), Ha, f(ga.edificio || ga.projeto || "Edificação"), "$", "$", k(Wa), "$", "$", i("ELEMENT"), "$", "$", "$"]);
xa("IFCRELAGGREGATES", [za("rel:projeto-site"), Ha, "$", "$", k(Ta), j([k(Va)])]);
xa("IFCRELAGGREGATES", [za("rel:site-edificio"), Ha, "$", "$", k(Va), j([k(Xa)])]);
var Ya = d(ga.niveis).filter(function (Sd) { return Sd && isFinite(Number(Sd.elevacao)); })
.map(function (Sd) { return { nome: String(Sd.nome || "Nível"), elevacao: Number(Sd.elevacao), id: Sd.id }; })
.sort(function (Sd, Td) { return Sd.elevacao - Td.elevacao; });
if (!Ya.length) Ya = [{ nome: "Térreo", elevacao: 0 }];
Ya.forEach(function (Sd, Td) {
var Ud = xa("IFCCARTESIANPOINT", [l([0, 0, Sd.elevacao])]);
var Vd = xa("IFCAXIS2PLACEMENT3D", [k(Ud), k(Ka), k(La)]);
Sd.pl = xa("IFCLOCALPLACEMENT", [k(Wa), k(Vd)]);
Sd.ent = xa("IFCBUILDINGSTOREY", [za("nivel:" + (Sd.id || Sd.nome + "@" + Sd.elevacao)), Ha, f(Sd.nome), "$", "$", k(Sd.pl), "$", "$", i("ELEMENT"), g(Sd.elevacao)]);
Sd.contidos = [];
});
xa("IFCRELAGGREGATES", [za("rel:edificio-niveis"), Ha, "$", "$", k(Xa), j(Ya.map(function (Sd) { return k(Sd.ent); }))]);
function Za(Sd) {
var Td = Ya[0];
Ya.forEach(function (Ud) { if (Ud.elevacao <= Sd + 0.01) Td = Ud; });
return Td;
}
function _a(Sd, Td) {
if (Sd && Sd.nivelId != null) for (var Ud = 0; Ud < Ya.length; Ud++) if (Ya[Ud].id != null && String(Ya[Ud].id) === String(Sd.nivelId)) return Ya[Ud];
return Za(Td);
}
function $a(Sd, Td) { var Ud = r(Sd); Ud[2] -= Td.elevacao; return Ud; }
var ab = {};
function bb(Sd) { Sd = x(Sd); var Td = g(Sd[0]) + "," + g(Sd[1]) + "," + g(Sd[2]); if (!ab[Td]) ab[Td] = xa("IFCDIRECTION", [l(Sd)]); return ab[Td]; }
function cb(Sd) { return xa("IFCCARTESIANPOINT", [l(Sd)]); }
function db(Sd, Td, Ud) { return xa("IFCAXIS2PLACEMENT3D", [k(cb(Sd)), k(bb(Td || [0, 0, 1])), k(bb(Ud || [1, 0, 0]))]); }
function eb(Sd, Td, Ud, Vd) { return xa("IFCLOCALPLACEMENT", [Sd ? k(Sd) : "$", k(db(Td, Ud, Vd))]); }
var fb = {};
var gb = ga.materiaisProjeto && ga.materiaisProjeto.porId ? ga.materiaisProjeto : null, hb = null;
function ib(Sd) { return function (Td) { hb = gb && Td && Td.materialProj ? (gb.porId[String(Td.materialProj)] || null) : null; try { return Sd.apply(this, arguments); } finally { hb = null; } }; }
function jb(Sd, Td) {
Sd = String(Sd || "Indefinido").trim() || "Indefinido";
if (fb[Sd]) return fb[Sd];
var Ud = gb && gb.porNome ? gb.porNome[Sd] : null;
var Vd = Ud ? Ud.cor : (Td != null ? Td : Z(Sd));
var Wd = xa("IFCCOLOURRGB", ["$", g(((Vd >> 16) & 255) / 255), g(((Vd >> 8) & 255) / 255), g((Vd & 255) / 255)]);
var Xd = /vidro/i.test(Sd);
var Yd = xa("IFCSURFACESTYLESHADING", [k(Wd), g(Ud ? Ud.transparencia : (Xd ? 0.65 : 0))]);
var Zd = xa("IFCSURFACESTYLE", [f(Sd), i("BOTH"), j([k(Yd)])]);
var _d = xa("IFCMATERIAL", [f(Sd), "$", "$"]);
var $d = xa("IFCSTYLEDITEM", ["$", j([k(Zd)]), "$"]);
var ae = xa("IFCSTYLEDREPRESENTATION", [k(Pa), f("Style"), f("Material"), j([k($d)])]);
xa("IFCMATERIALDEFINITIONREPRESENTATION", ["$", "$", j([k(ae)]), k(_d)]);
fb[Sd] = { m: _d, estilo: Zd, elementos: [] };
return fb[Sd];
}
function kb(Sd, Td, Ud) { if (hb) { Td = hb.nome; Ud = null; } xa("IFCSTYLEDITEM", [k(Sd), j([k(jb(Td, Ud).estilo)]), "$"]); }
var lb = null, mb = {};
function nb(Sd, Td) {
Sd = String(Sd || "").trim(); if (!Sd) return null;
if (!lb) lb = xa("IFCCLASSIFICATION", ["$", "$", "$", f("Código de orçamento OrçaPRO"), f("Composição do orçamento (SINAPI ou própria) ligada à peça no OrçaPRO"), "$", "$"]);
if (!mb[Sd]) mb[Sd] = { r: xa("IFCCLASSIFICATIONREFERENCE", ["$", f(Sd), f(Td ? Td + " " + Sd : Sd), k(lb), "$", "$"]), elementos: [] };
return mb[Sd];
}
function ob(Sd, Td) { return xa("IFCRECTANGLEPROFILEDEF", [i("AREA"), "$", k(Na), g(Sd), g(Td)]); }
var pb = {};
function qb(Sd, Td, Ud) { var Vd = xa("IFCEXTRUDEDAREASOLID", [k(Sd), k(Td), k(bb([0, 0, 1])), g(Ud)]); pb[Vd] = 1; return Vd; }
function rb(Sd, Td, Ud) {
if (Td === "Brep" && Sd.some(function (Wd) { return pb[Wd]; })) Td = "SolidModel";
var Vd = [xa("IFCSHAPEREPRESENTATION", [k(Pa), f("Body"), f(Td), j(Sd.map(k))])];
(Ud || []).forEach(function (Wd) { Vd.unshift(Wd); });
return xa("IFCPRODUCTDEFINITIONSHAPE", ["$", "$", j(Vd.map(k))]);
}
function sb(Sd, Td, Ud) {
if (!Td) Td = Ud ? "OrcaPRO_Quantidades" : "OrcaPRO_Parametros";
var Vd = Sd.conj || (Sd.conj = { ordem: [], por: {} });
if (!Vd.por[Td]) { Vd.por[Td] = { nome: Td, qto: !!Ud, ordem: [], props: {} }; Vd.ordem.push(Td); }
return Vd.por[Td];
}
function tb(Sd, Td, Ud, Vd, Wd) {
if (!Sd.props[Td]) Sd.ordem.push(Td);
if (Sd.qto && !vb[Ud]) { qa.push("quantidade " + Sd.nome + "." + Td + ": tipo desconhecido (" + Ud + ") — ficou de fora do IFC"); return; }
Sd.props[Td] = { tipo: Ud, valor: Vd, def: Wd || null };
}
function ub(Sd, Td, Ud) {
Ud.filter(function (Vd) { return Vd && Vd[2] != null && Vd[2] !== ""; }).forEach(function (Vd) { tb(sb(Sd, Td, false), Vd[0], Vd[1], Vd[2]); });
}
var vb = { L: "IFCQUANTITYLENGTH", A: "IFCQUANTITYAREA", V: "IFCQUANTITYVOLUME", C: "IFCQUANTITYCOUNT", W: "IFCQUANTITYWEIGHT" };
function wb(Sd, Td, Ud) {
Ud.filter(function (Vd) { return Vd && isFinite(Number(Vd[2])); }).forEach(function (Vd) { tb(sb(Sd, Td, true), Vd[0], Vd[1], Number(Vd[2])); });
}
function xb(Sd, Td) {
if (ha && Sd === "IFCCOUNTMEASURE") return Sd + "(" + String(Math.round(Td)) + ")";
return Sd + "(" + (Sd === "IFCBOOLEAN" ? (Td ? ".T." : ".F.") : (/MEASURE|IFCREAL|IFCINTEGER|IFCCOUNT/.test(Sd) ? (Sd === "IFCINTEGER" ? String(Math.round(Td)) : h(Td)) : f(Td))) + ")";
}
function yb(Sd, Td, Ud) {
var Vd = [];
if (ha) d(Sd.conj && Sd.conj.ordem).slice().forEach(function (Wd) {
if (!/^(Pset|Qto)_/.test(Wd)) return;
var Xd = Sd.conj.por[Wd];
Xd.ordem = Xd.ordem.filter(function (Yd) {
if (aa(Wd, Sd.entidade || Sd.classe, Yd)) return true;
var Zd = Xd.props[Yd]; tb(sb(Sd, $(Wd, Xd.qto), Xd.qto), Yd, Zd.tipo, Zd.valor, Zd.def); delete Xd.props[Yd];
return false;
});
});
d(Sd.conj && Sd.conj.ordem).forEach(function (Wd) {
var Xd = Sd.conj.por[Wd]; if (!Xd.ordem.length) return;
if (Xd.qto) {
if (Ud) Sd.qto = Sd.qto || {};
var Yd = Xd.ordem.map(function (ae) { var be = Xd.props[ae]; if (Ud) Sd.qto[ae] = be.valor; return xa(vb[be.tipo], [f(ae), "$", "$", ha && be.tipo === "C" ? String(Math.round(be.valor)) : h(be.valor), "$"]); });
var Zd = xa("IFCELEMENTQUANTITY", [za((Ud ? "qto:" : "tqto:") + Td + ":" + Wd), Ha, f(Wd), "$", f("OrçaPRO — medido na geometria modelada"), j(Yd.map(k))]);
if (Ud) xa("IFCRELDEFINESBYPROPERTIES", [za("rdq:" + Td + ":" + Wd), Ha, "$", "$", j([k(Sd.ent)]), k(Zd)]);
Vd.push(Zd);
} else {
var _d = Xd.ordem.map(function (ae) { var be = Xd.props[ae]; return xa("IFCPROPERTYSINGLEVALUE", [f(ae), "$", xb(be.tipo, be.valor), "$"]); });
var $d = xa("IFCPROPERTYSET", [za((Ud ? "pset:" : "tpset:") + Td + ":" + Wd), Ha, f(Wd), "$", j(_d.map(k))]);
if (Ud) xa("IFCRELDEFINESBYPROPERTIES", [za("rdp:" + Td + ":" + Wd), Ha, "$", "$", j([k(Sd.ent)]), k($d)]);
Vd.push($d);
}
});
return Vd;
}
function zb(Sd, Td, Ud, Vd, Wd, Xd, Yd, Zd, _d, $d) {
$d = $d || {};
var ae = Td !== "IFCOPENINGELEMENT" ? wa[String(Sd)] : null;
if (ae && !(Vd && String(Vd).indexOf(ae) >= 0)) Vd = (Vd || Ud) + " — " + ae;
var be = $d.semente || ("el:" + Sd);
var ce = Td !== "IFCOPENINGELEMENT" ? ua[Sd] : null, de = ce && ce.marca ? String(ce.marca) : "";
if (!de && $d.marca) de = String($d.marca);
var ee = de ? f(de) : f("ORC_edit_" + Sd), fe = de ? f("ORC_edit_" + Sd) : "$";
var ge = _d || Za(Zd), he = [f(p(ya + "|" + be)), Ha, f(Ud), fe, Vd ? f(Vd) : "$", k(Wd), Xd ? k(Xd) : "$", ee];
if ($d.espacial) he = [f(p(ya + "|" + be)), Ha, f(Ud), f("ORC_edit_" + Sd), Vd ? f(Vd) : "$", k(Wd), Xd ? k(Xd) : "$"];
he = he.concat(Yd || []);
var ie = xa(Td, he);
if ($d.espacial) (ge.espacos = ge.espacos || []).push(ie);
else if (Td !== "IFCOPENINGELEMENT" && !$d.parte) ge.contidos.push(ie);
ra[Td] = (ra[Td] || 0) + 1;
var je = { chave: Sd, ent: ie, entidade: Td, nome: Ud, nivel: ge.nome, guid: p(ya + "|" + be) };
var ke = d(Yd).filter(function (me) { return /^\.[A-Z_]+\.$/.test(String(me)); });
je.pre = ke.length ? String(Td === "IFCDOOR" || Td === "IFCWINDOW" ? ke[0] : ke[ke.length - 1]).replace(/\./g, "") : null;
if (ce) { je.reg = ce; je.marca = de || null; }
ta.push(je);
if ($d.parte) je.parteDe = $d.parte;
var le = $d.mapa || S[Td];
if (le && R[le]) { je.mapa = le; je.revit = R[le].revit; }
if (Td !== "IFCOPENINGELEMENT") sa.push(je);
return je;
}
function Ab(Sd, Td) { if (hb) Td = hb.nome; var Ud = jb(Td); Ud.elementos.push(Sd.ent); Sd.material = String(Td); }
function Bb(Sd, Td, Ud) {
Sd.codigos = [];
d(Td).forEach(function (Vd) { var Wd = nb(Vd, Ud); if (Wd && Wd.elementos.indexOf(Sd.ent) < 0) { Wd.elementos.push(Sd.ent); Sd.codigos.push(String(Vd).trim()); } });
}
function Cb(Sd, Td) {
ub(Sd, "OrcaPRO_Origem", [["Origem", "IFCLABEL", "Criado no OrçaPRO"], ["IdOrcaPRO", "IFCIDENTIFIER", Sd.chave]].concat(Td || []));
}
var Db = fa || {}, Eb = typeof ga.avaliarFam === "function" ? ga.avaliarFam : function () { return null; };
var Fb = ja && ja.vaosDasParedes ? ja.vaosDasParedes(Db, Eb) : {};
var Gb = b("BimParam", "./bimparam.js"), Hb = null;
function Ib(Sd) { var Td = /^(.*):lance:(\d+)$/.exec(String(Sd.id)); return Td ? Td[1] + ":lance" + (Number(Td[2]) + 1) : String(Sd.id); }
if (Gb && typeof Gb.resolver === "function") {
try {
Hb = Gb.resolver(Db, { avaliarFam: Eb, categoriaFam: ga.categoriaFam, nomeFam: ga.nomeFam, familia: ga.familia, niveis: ga.niveis,
projeto: ga.parametrosProjeto, ifcGuid: function (Sd) { return p(ya + "|el:" + Ib(Sd)); } });
Hb.pecas.forEach(function (Sd) { ua[Ib(Sd)] = Sd; });
Hb.avisos.forEach(function (Sd) { qa.push("registro de parâmetros: " + Sd); });
} catch (Sd) { qa.push("registro de parâmetros (js/bimparam.js) falhou: " + (Sd && Sd.message) + " — os Psets/Qtos do registro ficaram de fora"); Hb = null; }
} else qa.push("o registro de parâmetros (js/bimparam.js) não carregou: os Psets/Qtos, a marca e os tipos que saem dele ficaram de fora do IFC");
var Jb = {};
function Kb(Sd) { return xa("IFCCARTESIANPOINT", [m(Sd)]); }
function Lb(Sd) { return xa("IFCPOLYLINE", [j(Sd.concat([Sd[0]]).map(function (Td) { return k(Kb(Td)); }))]); }
function Mb(Sd, Td, Ud, Vd) {
function Wd(Zd) {
var _d = U(Zd);
if (_d.length >= 3 && V(_d)) qa.push((Vd || "perfil" + (Ud ? " " + Ud : "")) + ": o contorno se cruza — o Revit ignora a polilinha autointersectante e a peça chega sem sólido");
return _d;
}
Sd = Wd(Sd); Td = d(Td).map(Wd);
var Xd = Lb(C(Sd, true)), Yd = Td.filter(function (Zd) { return Zd.length >= 3; });
if (!Yd.length) return xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), Ud ? f(Ud) : "$", k(Xd)]);
return xa("IFCARBITRARYPROFILEDEFWITHVOIDS", [i("AREA"), Ud ? f(Ud) : "$", k(Xd), j(Yd.map(function (Zd) { return k(Lb(C(Zd, false))); }))]);
}
function Nb(Sd) { return xa("IFCCIRCLEPROFILEDEF", [i("AREA"), "$", k(Na), g(Sd)]); }
function Ob(Sd, Td, Ud) {
if (Td && !Ud) { var Vd = x(Td), Wd = Math.abs(Vd[0]) > 1 - 1e-9 ? [0, 1, 0] : [1, 0, 0]; Ud = x(s(Wd, u(Vd, v(Wd, Vd)))); }
return xa("IFCAXIS2PLACEMENT3D", [k(cb(Sd)), Td ? k(bb(Td)) : "$", Ud ? k(bb(Ud)) : "$"]);
}
function Pb(Sd) {
var Td = {}, Ud = [];
function Vd(Wd) { var Xd = g(Wd[0]) + "," + g(Wd[1]) + "," + g(Wd[2]); if (!Td[Xd]) Td[Xd] = xa("IFCCARTESIANPOINT", [l(Wd)]); return Td[Xd]; }
Sd.forEach(function (Wd) {
var Xd = [];
Wd.forEach(function (Zd) { var _d = Vd(Zd); if (Xd[Xd.length - 1] !== _d) Xd.push(_d); });
while (Xd.length > 1 && Xd[0] === Xd[Xd.length - 1]) Xd.pop();
if (Xd.length < 3) return;
var Yd = xa("IFCPOLYLOOP", [j(Xd.map(k))]);
Ud.push(xa("IFCFACE", [j([k(xa("IFCFACEOUTERBOUND", [k(Yd), ".T."]))])]));
});
return Ud.length >= 4 ? xa("IFCFACETEDBREP", [k(xa("IFCCLOSEDSHELL", [j(Ud.map(k))]))]) : null;
}
function Qb(Sd, Td, Ud) {
var Vd = Sd.length, Wd = Sd.map(function ($d) { return [$d[0], $d[1], Td]; }), Xd = Sd.map(function ($d, ae) { return [$d[0], $d[1], Ud[ae]]; }), Yd = [Wd.slice().reverse(), Xd];
for (var Zd = 0; Zd < Vd; Zd++) { var _d = (Zd + 1) % Vd; Yd.push([Wd[Zd], Wd[_d], Xd[_d], Xd[Zd]]); }
return Pb(Yd);
}
var Rb = {}, Sb = [];
function Tb(Sd, Td, Ud, Vd) {
var Wd = Sd + "|" + Td + "|" + Ud;
if (!Rb[Wd]) {
Rb[Wd] = { t: xa(Sd + "TYPE", [za("tipo:" + Wd), Ha, f(Td), "$", "$", "$", "$", "$", Ud === "USERDEFINED" ? f(Td) : "$", i(Ud)]), els: [] };
Sb.push(Wd);
}
Rb[Wd].els.push(Vd.ent); Vd.tipoIfc = Sd + "TYPE";
}
function Ub(Sd, Td) { var Ud = [-Td[1], Td[0], 0]; return function (Vd) { var Wd = s(Vd, Sd); return [v(Wd, Td), v(Wd, Ud), Wd[2]]; }; }
var Vb = b("BimMetal", "./metalpeca.js"), Wb = b("BimMetalFab", "./metalfab.js"), Xb = {}, Yb = null, Zb = {};
var _b = [[/terça/i, "PURLIN"], [/contravento/i, "BRACE"], [/banzo/i, "CHORD"], [/montante/i, "POST"], [/diagonal/i, "STRUT"]];
function $b(Sd, Td, Ud) {
var Vd = r(Sd.U), Wd = r(Sd.W), Xd = r(Sd.Vv), Yd = v(w(Wd, Vd), Xd) < 0 ? -1 : 1;
var Zd = Sd.poli.map(function (ie) { return [ie[0], Yd * ie[1]]; }), _d = d(Sd.furos).map(function (ie) { return ie.map(function (je) { return [je[0], Yd * je[1]]; }); });
if (Sd.cisalha && Ud) {
var $d = C(Sd.poli, true), ae = v(w(Sd.U, Sd.Vv), Sd.W) > 0;
var be = $d.map(function (ie) { return $a(Sd.ponto(ie[0], ie[1], Sd.z0), Td); }), ce = $d.map(function (ie) { return $a(Sd.ponto(ie[0], ie[1], Sd.z1), Td); });
var de = [be.slice().reverse(), ce.slice()];
for (var ee = 0; ee < $d.length; ee++) { var fe = (ee + 1) % $d.length; de.push([be[ee], be[fe], ce[fe], ce[ee]]); }
if (!ae) de = de.map(function (ie) { return ie.slice().reverse(); });
return { item: Pb(de), tipo: "Brep" };
}
var ge = Mb(Zd, _d, null, "peça metálica");
var he = xa("IFCAXIS2PLACEMENT3D", [k(cb($a(Sd.ponto(0, 0, Sd.z0), Td))), k(bb(Wd)), k(bb(Vd))]);
return { item: qb(ge, he, Sd.z1 - Sd.z0), tipo: "SweptSolid" };
}
function ac(Sd) {
if (!Vb) { qa.push("peça metálica " + Sd.id + ": o motor da metálica (js/metalpeca.js) não carregou — ficou de fora"); return; }
var Td = Sd.metal, Ud = Vb.solidos(Sd);
if (!Ud.length) { qa.push("peça metálica " + Sd.id + " sem geometria — ficou de fora"); return; }
var Vd = c(Sd.cy, 0) - c(Sd.altura, 0) / 2, Wd = Za(Vd), Xd = [], Yd = {};
var Zd = Ud.some(function (oe) { return d(oe.furos).length; });
var _d = b("BimMetalAcab", "./metalacab.js"), $d = Sd.acab && _d ? _d.normalizar(Sd.acab, Td.aco) : null;
var ae = ("Aço " + (Td.aco || (Td.kind === "parafuso" ? ((dc(Td.classe) || {}).nome || Td.classe) : ""))).trim() + ($d ? " — " + _d.rotulo($d) : "");
var be = $d ? parseInt(String($d.cor).slice(1), 16) : null;
Ud.forEach(function (oe) {
if (oe.cisalha && Zd) qa.push("peça metálica " + Sd.id + ": tubo com corte inclinado foi como prisma reto no IFC (o corte está no DSTV)");
var pe = $b(oe, Wd, !Zd); if (!pe || !pe.item) return;
if ($d) kb(pe.item, ae, be); else kb(pe.item, "Aço");
Xd.push(pe.item); Yd[pe.tipo] = 1;
});
if (!Xd.length) { qa.push("peça metálica " + Sd.id + ": o sólido não fechou — ficou de fora"); return; }
var ce = Object.keys(Yd).length === 1 ? Object.keys(Yd)[0] : "SolidModel";
var de = eb(Wd.pl, [0, 0, 0]), ee = Vb.nome(Sd), fe, ge, he = Td.papel;
if (Td.kind === "parafuso") { fe = "IFCMECHANICALFASTENER"; ge = [g(c(Td.db, 0) / 1000), g(c(Td.Lmm, 0) / 1000), i(Td.chumbador ? "ANCHORBOLT" : "BOLT")]; }
else if (Td.kind === "chapa") { fe = "IFCPLATE"; ge = [i("USERDEFINED")]; }
else if (Td.kind === "perfil") {
fe = Sd.ifc === "IFCCOLUMN" ? "IFCCOLUMN" : (Sd.ifc === "IFCBEAM" ? "IFCBEAM" : "IFCMEMBER");
var ie = fe === "IFCCOLUMN" ? "COLUMN" : (fe === "IFCBEAM" ? "BEAM" : "MEMBER");
_b.forEach(function (oe) { if (fe === "IFCMEMBER" && oe[0].test(Td.papel)) ie = oe[1]; });
ge = [i(ie)];
} else { fe = "IFCDISCRETEACCESSORY"; ge = [i("USERDEFINED")]; }
var je = zb(Sd.id, fe, ee, he, de, rb(Xd, ce), ge, Vd, Wd, { marca: Sd.marca || null });
Ab(je, ae);
var ke = [["Funcao", "IFCLABEL", Td.papel], ["Aco", "IFCLABEL", Td.aco || ""], ["Massa", "IFCMASSMEASURE", Sd.massa], ["Ligacao", "IFCIDENTIFIER", Td.lig || ""]];
if ($d) ke.push(["Acabamento", "IFCLABEL", _d.tipoNome($d.tipo)], ["CorAcabamento", "IFCLABEL", _d.corRotulo($d)]); if ($d && $d.ral) ke.push(["CorRAL", "IFCLABEL", "RAL " + $d.ral]);
if (Td.kind === "chapa") ke.push(["Espessura", "IFCPOSITIVELENGTHMEASURE", Td.t]);
if (Td.kind === "perfil") ke.push(["Perfil", "IFCLABEL", Td.perfilRotulo || (Td.perfil && (Td.perfil.cat || Td.perfil.forma))], ["Comprimento", "IFCPOSITIVELENGTHMEASURE", Td.L]);
if (Td.kind === "parafuso") ke.push(["Classe", "IFCLABEL", Td.classe], ["Comprimento", "IFCPOSITIVELENGTHMEASURE", c(Td.Lmm, 0) / 1000], ["Aperto", "IFCPOSITIVELENGTHMEASURE", Td.aperto]);
if (Td.solda) ke.push(["Solda", "IFCLABEL", (Td.solda.tipo === "topo" ? "Topo" : "Filete") + " " + Td.solda.perna + " mm" + (Td.solda.campo ? " (campo)" : " (oficina)")]);
ub(je, "OrcaPRO_Fabricacao", ke);
if (Td.kind === "parafuso") {
var le = b("BimMetalNorma", "./metalnorma.js"), me = le ? le.parafuso(Td.id) : null;
ub(je, "Pset_MechanicalFastenerBolt", [["ThreadDiameter", "IFCPOSITIVELENGTHMEASURE", c(Td.db, 0) / 1000], ["NutsCount", "IFCCOUNTMEASURE", 1], ["WashersCount", "IFCCOUNTMEASURE", c(Td.arrCabeca, 0) + c(Td.arrPorca, 0)],
["HeadShape", "IFCLABEL", Td.chumbador ? "" : "Sextavada"], ["NutShape", "IFCLABEL", "Sextavada"]]);
var ne = (le && le.CLASSES[Td.classe]) || { norma: Td.classe };
if (!Yb) Yb = xa("IFCCLASSIFICATION", ["$", "$", "$", f("Normas de parafusos e chumbadores"), f("Classe e norma do fixador (NativBIM — metálica)"), "$", "$"]);
if (!Zb[Td.classe]) Zb[Td.classe] = { r: xa("IFCCLASSIFICATIONREFERENCE", ["$", f(Td.classe), f(ne.norma), k(Yb), "$", "$"]), els: [] };
Zb[Td.classe].els.push(je.ent);
void me;
}
wb(je, Td.kind === "chapa" ? "Qto_PlateBaseQuantities" : (Td.kind === "perfil" ? (fe === "IFCCOLUMN" ? "Qto_ColumnBaseQuantities" : (fe === "IFCBEAM" ? "Qto_BeamBaseQuantities" : "Qto_MemberBaseQuantities")) : "Qto_BuildingElementProxyQuantities"),
[["NetVolume", "V", Sd.volume], ["NetWeight", "W", Sd.massa]].concat(Td.kind === "perfil" ? [["Length", "L", Td.L]] : []).concat(Td.kind === "chapa" ? [["NetArea", "A", Td.dim && Td.dim.areaLiq]] : []));
Cb(je, [["Modelador", "IFCLABEL", "Metálica"]]);
je.volume = e(c(Sd.volume, 0)); je.massa = c(Sd.massa, 0); je.metal = Td.kind;
Xb[String(Sd.id)] = je;
}
var bc = { telha: 0xc7ced6, rufo: 0xb3bac2, alvenaria: 0xbdb9b2, concreto: 0xc7c7c4 };
function cc(Sd) {
if (!Vb) { qa.push("vedação " + Sd.id + ": o motor de peças (js/metalpeca.js) não carregou — ficou de fora"); return; }
var Td = Sd.vedacao || {}, Ud = Vb.solidos(Sd);
if (!Ud.length) { qa.push("vedação " + Sd.id + " sem geometria — ficou de fora"); return; }
var Vd = c(Sd.cy, 0) - c(Sd.altura, 0) / 2, Wd = Za(Vd), Xd = [], Yd = {};
var Zd = Td.telha || null, _d = Td.parede || null, $d = Zd && Zd.nome ? "Telha " + Zd.nome : (_d && _d.nome ? _d.nome : (Td.material === "rufo" ? "Aço galvanizado (rufos e arremates)" : "Vedação"));
Ud.forEach(function (fe) { var ge = $b(fe, Wd, true); if (!ge || !ge.item) return; kb(ge.item, $d, bc[Td.material] != null ? bc[Td.material] : bc.rufo); Xd.push(ge.item); Yd[ge.tipo] = 1; });
if (!Xd.length) { qa.push("vedação " + Sd.id + ": o sólido não fechou — ficou de fora"); return; }
var ae = Object.keys(Yd).length === 1 ? Object.keys(Yd)[0] : "SolidModel";
var be = Sd.ifc === "IFCWALL" ? "IFCWALL" : (Sd.ifc === "IFCPIPESEGMENT" ? "IFCPIPESEGMENT" : "IFCCOVERING");
var ce = String(Td.ifcTipo || "NOTDEFINED").toUpperCase().replace(/[^A-Z_]/g, "") || "NOTDEFINED";
var de = zb(Sd.id, be, String(Td.nome || Td.papel || "Vedação"), String(Td.papel || ""), eb(Wd.pl, [0, 0, 0]), rb(Xd, ae), [i(ce)], Vd, Wd, { marca: Sd.marca || null });
Ab(de, $d);
ub(de, "OrcaPRO_Vedacao", [["Funcao", "IFCLABEL", Td.papel], ["Face", "IFCLABEL", Td.face], ["Telha", "IFCLABEL", Zd && Zd.nome], ["Parede", "IFCLABEL", _d && _d.nome],
["PesoPorArea_kN_m2", "IFCREAL", Zd ? Zd.peso : (_d ? _d.peso : null)], ["FonteDoPeso", "IFCLABEL", Zd ? [Zd.textoPeso, Zd.fonte].filter(Boolean).join(" — ") : (_d ? _d.fonte : null)],
["LarguraUtil", "IFCPOSITIVELENGTHMEASURE", Zd && Zd.larguraUtil], ["NumeroDeTelhas", "IFCCOUNTMEASURE", Td.nPecas], ["ComprimentoDaTelha", "IFCPOSITIVELENGTHMEASURE", Td.comprimentoPeca],
["Massa", "IFCMASSMEASURE", Sd.massa], ["MedidaDePartida", "IFCBOOLEAN", Td.partida ? true : null]]);
var ee = be === "IFCCOVERING" ? "Qto_CoveringBaseQuantities" : (be === "IFCWALL" ? "Qto_WallBaseQuantities" : "Qto_PipeSegmentBaseQuantities");
wb(de, ee, [["NetArea", "A", Td.area], ["Length", "L", Td.comprimento], ["NetVolume", "V", Sd.volume], ["NetWeight", "W", Sd.massa]]);
Cb(de, [["Modelador", "IFCLABEL", "Metálica — vedação"]]);
de.volume = e(c(Sd.volume, 0)); de.massa = c(Sd.massa, 0); de.vedacao = Td.papel || "";
}
function dc(Sd) { var Td = b("BimMetalNorma", "./metalnorma.js"); return Td && Td.CLASSES[Sd]; }
function ec() {
if (!Vb) return;
var Sd = 0;
d(Db.caixas).forEach(function ($d) {
if (!$d) return;
var ae = Vb.furosDe($d); if (!ae.length) return;
var be = null;
for (var ce = 0; ce < ta.length; ce++) { var de = ta[ce]; if (String(de.chave) === String($d.id) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER)$/.test(de.entidade)) { be = de; break; } }
var ee = Vb.membro($d); if (!be || !ee) return;
ae.forEach(function (fe, ge) {
var he = Vb.furoMundo(ee, fe); if (!he) return;
var ie = Za(he.P[1]), je = he.t + 0.004, ke = c(fe.d, c(fe.db, 0) + 1.5) / 2000;
var le = $a([he.P[0] - he.eixo[0] * je / 2, he.P[1] - he.eixo[1] * je / 2, he.P[2] - he.eixo[2] * je / 2], ie), me = r(he.eixo);
var ne = Math.abs(me[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0], oe = x(s(ne, u(me, v(ne, me))));
var pe = qb(Nb(ke), Ob(le, me, oe), je);
var qe = $d.id + "-furo" + (ge + 1);
var re = zb(qe, "IFCOPENINGELEMENT", "Furo Ø" + c(fe.d, 0) + " mm (" + (fe.face || "") + ")", "Furo", eb(ie.pl, [0, 0, 0]), rb([pe], "SweptSolid"), [i("OPENING")], he.P[1], ie);
xa("IFCRELVOIDSELEMENT", [za("void:" + qe), Ha, "$", "$", k(be.ent), k(re.ent)]);
Sd++;
});
});
Object.keys(Zb).forEach(function ($d) { var ae = Zb[$d]; xa("IFCRELASSOCIATESCLASSIFICATION", [za("clsnorma:" + $d), Ha, "$", "$", j(ae.els.map(k)), k(ae.r)]); });
if (!ga.fabricacao || !Wb) return;
var Td = Wb.numerar(Db), Ud = 0;
Td.conjuntos.forEach(function ($d) {
$d.conjuntos.forEach(function (ae, be) {
var ce = ae.ids.map(function (he) { return Xb[String(he)] || ta.filter(function (ie) { return String(ie.chave) === String(he) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER|IFCPLATE|IFCDISCRETEACCESSORY)$/.test(ie.entidade); })[0]; }).filter(Boolean);
if (!ce.length) return;
var de = ce[0], ee = Ya.filter(function (he) { return he.nome === de.nivel; })[0] || Ya[0];
var fe = zb("conj:" + ae.principal, "IFCELEMENTASSEMBLY", $d.marca, "Conjunto de montagem", eb(ee.pl, [0, 0, 0]), null, [i("FACTORY"), i("USERDEFINED")], ee.elevacao, ee, { marca: $d.marca });
ub(fe, "OrcaPRO_Fabricacao", [["Conjunto", "IFCLABEL", $d.marca], ["PecaPrincipal", "IFCLABEL", $d.principal], ["Partes", "IFCLABEL", $d.partes.join(", ")], ["Massa", "IFCMASSMEASURE", $d.massa]]);
var ge = ce.map(function (he) { return he.ent; });
Ya.forEach(function (he) { he.contidos = he.contidos.filter(function (ie) { return ge.indexOf(ie) < 0; }); });
ce.forEach(function (he) { he.parteDe = fe.ent; he.conjunto = $d.marca; ub(he, "OrcaPRO_Fabricacao", [["Marca", "IFCLABEL", Td.marcaDe[he.chave] || ""], ["Conjunto", "IFCLABEL", $d.marca]]); });
xa("IFCRELAGGREGATES", [za("conj:" + ae.principal + ":" + be), Ha, f($d.marca), "$", k(fe.ent), j(ge.map(k))]);
Ud++;
});
});
var Vd = function ($d) { return Xb[String($d)] || ta.filter(function (ae) { return String(ae.chave) === String($d) && /^(IFCBEAM|IFCCOLUMN|IFCMEMBER|IFCPLATE)$/.test(ae.entidade); })[0] || null; };
var Wd = {}, Xd = 0, Yd = 0;
function Zd($d) { return Wd[$d] || (Wd[$d] = { realiza: [], membros: [] }); }
function _d($d, ae) { if (ae && $d.indexOf(ae) < 0) $d.push(ae); }
d(Db.caixas).forEach(function ($d) {
if (!$d || !Vb) return;
var ae = Vd($d.id), be = $d.tipo === "metal" && $d.metal ? $d.metal : null;
d(Vb.furosDe($d)).forEach(function (ke) { if (ke && ke.lig != null && ae) _d(Zd(String(ke.lig)).membros, ae); });
if (!be || !ae) return;
if (be.lig != null && (be.kind === "parafuso" || be.kind === "chapa")) _d(Zd(String(be.lig)).realiza, ae);
var ce = be.soldadaEm != null ? Vd(be.soldadaEm) : null;
if (be.kind === "chapa" && be.lig != null && ce) _d(Zd(String(be.lig)).membros, ce);
if (be.kind === "chapa" && be.solda && ce) {
var de = be.solda, ee = de.tipo === "topo", fe = Ya.filter(function (ke) { return ke.nome === ae.nivel; })[0] || Ya[0];
var ge = c(de.perna, 0), he = ee ? (de.garganta != null ? c(de.garganta, 0) / 1000 : null) : e(0.7071 * ge / 1000);
var ie = "Solda " + (ee ? "de topo" : "de filete") + (ge > 0 ? " " + ge + " mm" : "") + (de.campo ? " (campo)" : " (oficina)");
var je = zb("solda:" + $d.id, "IFCFASTENER", ie, "Solda", eb(fe.pl, [0, 0, 0]), null, [i("WELD")], fe.elevacao, fe, {});
Tb("IFCFASTENER", ee ? "Solda de topo" : "Solda de filete", "WELD", je);
ub(je, "OrcaPRO_Solda", [["Tipo", "IFCLABEL", ee ? "Topo" : "Filete"], ["Perna", "IFCPOSITIVELENGTHMEASURE", ge > 0 ? ge / 1000 : null], ["Garganta", "IFCPOSITIVELENGTHMEASURE", he],
["Comprimento", "IFCPOSITIVELENGTHMEASURE", de.comprimento != null && c(de.comprimento, 0) > 0 ? c(de.comprimento, 0) : null], ["Lados", "IFCLABEL", de.lados || ""], ["Local", "IFCLABEL", de.campo ? "Campo" : "Oficina"],
["Ligacao", "IFCIDENTIFIER", be.lig != null ? String(be.lig) : ""], ["SoldaA", "IFCLABEL", ae.nome], ["SoldaEm", "IFCLABEL", ce.nome]]);
Cb(je, [["Modelador", "IFCLABEL", "Metálica — solda"]]);
je.metal = "solda"; je.massa = 0; je.volume = 0;
xa("IFCRELCONNECTSWITHREALIZINGELEMENTS", [za("solda-lig:" + $d.id), Ha, f(ie), "$", "$", k(ce.ent), k(ae.ent), j([k(je.ent)]), f("Solda")]);
Xd++;
}
});
Object.keys(Wd).sort().forEach(function ($d) {
var ae = Wd[$d]; if (ae.membros.length < 2 || !ae.realiza.length) return;
ae.membros.slice(1).forEach(function (be, ce) {
xa("IFCRELCONNECTSWITHREALIZINGELEMENTS", [za("lig-par:" + $d + ":" + ce), Ha, f("Ligação " + $d), "$", "$", k(ae.membros[0].ent), k(be.ent), j(ae.realiza.map(function (de) { return k(de.ent); })), f("Ligação parafusada")]);
Yd++;
});
});
void Sd; void Ud; void Xd; void Yd;
}
function fc(Sd) {
if (Sd.tipo === "metal" && Sd.metal) { ac(Sd); return true; }
if (Sd.tipo === "vedacao" && Sd.metal) { cc(Sd); return true; }
if (Sd.tipo === "parede" && Sd.b2) {
if (!la || !la.pecasParede) { qa.push("parede " + Sd.id + ": o motor da B2 (js/bimarq.js) não carregou — foi como caixa, sem a união dos cantos e o topo recortado"); return false; }
lc(Sd); return true;
}
if (Sd.tipo === "laje" && d(Sd.contorno).length >= 3) { rc(Sd); return true; }
if ((Sd.tipo === "pilar" || Sd.tipo === "viga") && Sd.perfil) {
if (!tc(Sd.perfil)) { qa.push((Sd.tipo === "pilar" ? "pilar " : "viga ") + Sd.id + ": perfil " + (Sd.perfil.forma || "?") + " sem perfil IFC4 correspondente — ficou de fora"); return true; }
if (Sd.tipo === "pilar") yc(Sd); else zc(Sd);
return true;
}
if (Sd.tipo === "escada") {
if (!Sd.escada || !(d(Sd.escada.lances).length || d(Sd.escada.prismas).length)) { qa.push("escada " + Sd.id + " sem lances calculados (parâmetros inválidos) — ficou de fora"); return true; }
Ac(Sd); return true;
}
if (Sd.tipo === "guarda") {
if (!Sd.guarda || !(d(Sd.guarda.montantes).length || d(Sd.guarda.suportes).length)) { qa.push("guarda-corpo " + Sd.id + " sem caminho válido — ficou de fora"); return true; }
Cc(Sd); return true;
}
if (Sd.tipo === "rampa") {
if (!Sd.rampa || !d(Sd.rampa.lances).length) { qa.push("rampa " + Sd.id + " sem segmentos calculados (parâmetros inválidos) — ficou de fora"); return true; }
Bc(Sd); return true;
}
return false;
}
var gc = {}, hc = {};
function ic(Sd) {
var Td = Sd.tipoParede, Ud = d(Td && Td.camadas);
if (!Ud.length) return null;
var Vd = Ud.reduce(function (_d, $d) { return _d + c($d.e, 0); }, 0);
if (Math.abs(Vd - c(Sd.espessura, 0)) > 5e-4) {
qa.push("parede " + Sd.id + ": as camadas do tipo \"" + Td.rotulo + "\" somam " + g(Vd) + " m e a parede tem " + g(Sd.espessura) + " m — foi com o material único, sem as camadas");
return null;
}
var Wd = String(Td.id) + "|" + g(Vd);
if (!gc[Wd]) {
var Xd = Ud.map(function (_d) {
var $d = String(_d.rotulo || _d.id || "Camada");
var ae = jb($d);
return xa("IFCMATERIALLAYER", [k(ae.m), g(c(_d.e, 0)), "$", f($d), "$", f(_d.face === "nucleo" ? "Núcleo" : (_d.face === "fora" ? "Face de fora" : "Face de dentro")), "$"]);
});
gc[Wd] = xa("IFCMATERIALLAYERSET", [j(Xd.map(k)), f(Td.rotulo), "$"]);
}
var Yd = !!Sd.inverterFaces, Zd = Wd + "|" + (Yd ? "+" : "-");
if (!hc[Zd]) hc[Zd] = { u: xa("IFCMATERIALLAYERSETUSAGE", [k(gc[Wd]), i("AXIS2"), i(Yd ? "POSITIVE" : "NEGATIVE"), g(Yd ? -Vd / 2 : Vd / 2), "$"]), elementos: [] };
return hc[Zd];
}
var jc = 4000;
function kc(Sd, Td, Ud) {
var Vd = b("BimFechamento", "./bimfechamento.js"); if (!Vd || !Vd.eh(Sd)) return null;
var Wd = Vd.solidos(Sd, Fb[Sd.id] && Fb[Sd.id].aceitos ? Fb[Sd.id].aceitos : []), Xd = Vd.fechDe(Sd), Yd = Vd.material(Xd.cor).mat;
if (!Wd || !Wd.length) return null;
if (Wd.length > jc) { qa.push("fechamento " + Sd.id + ": " + Wd.length + " peças, acima de " + jc + " — foi para o IFC como painel cheio, com o material certo"); return { mat: Yd, itens: null }; }
var Zd = Wd.map(function (_d) {
var $d = Pb(_d.faces.map(function (ae) { return ae.map(function (be) { return Ud($a(be, Td)); }); }));
if ($d) kb($d, _d.g === "junta" ? "Argamassa" : Yd);
return $d;
}).filter(Boolean);
return { mat: Yd, itens: Zd.length ? Zd : null, resumo: Vd.resumo(Sd, Fb[Sd.id] && Fb[Sd.id].aceitos ? Fb[Sd.id].aceitos : []) };
}
function lc(Sd) {
if (na && na.ehCurva(Sd)) return pc(Sd);
var Td = la.frameDe(Sd), Ud = Td.y0, Vd = c(Sd.rotY, 0), Wd = [Math.cos(Vd), Math.sin(Vd), 0];
var Xd = _a(Sd, Ud), Yd = $a([Sd.cx, Ud, Sd.cz], Xd), Zd = Ub(Yd, Wd);
var _d = eb(Xd.pl, Yd, [0, 0, 1], Wd);
var $d = la.pecasParede(Sd, []), ae = [], be = true;
$d.pecas.forEach(function (qe) {
var re = [], se = [];
qe.pts.forEach(function (te, ue) {
var ve = Zd($a([te[0], qe.y0, te[1]], Xd)), we = re[re.length - 1];
if (we && Math.abs(we[0] - ve[0]) < 1e-9 && Math.abs(we[1] - ve[1]) < 1e-9) return;
re.push([ve[0], ve[1]]); se.push(qe.ytopo[ue] - Ud);
});
while (re.length > 1 && Math.abs(re[0][0] - re[re.length - 1][0]) < 1e-9 && Math.abs(re[0][1] - re[re.length - 1][1]) < 1e-9) { re.pop(); se.pop(); }
if (re.length < 3 || Math.abs(A(re)) < 1e-12) return;
if (A(re) < 0) { re.reverse(); se.reverse(); }
if (se.some(function (te) { return Math.abs(te - se[0]) > 1e-9; })) be = false;
ae.push({ b: re, z0: qe.y0 - Ud, zt: se });
});
if (!ae.length) { qa.push("parede " + Sd.id + " sem volume depois das uniões e do topo — ficou de fora"); return; }
var ce = ic(Sd), de = ce ? d(Sd.tipoParede.camadas).filter(function (qe) { return qe.face === "nucleo"; })[0] : null;
var ee = de ? String(de.rotulo || "Núcleo") : G.parede;
var fe = kc(Sd, Xd, Zd); if (fe) ee = fe.mat;
if (fe && fe.itens) be = false;
var ge = fe && fe.itens ? fe.itens : ae.map(function (qe) {
var re = be ? qb(Mb(qe.b), Ob([0, 0, qe.z0]), qe.zt[0] - qe.z0) : Qb(qe.b, qe.z0, qe.zt);
kb(re, ee); return re;
}).filter(Boolean);
var he = Kb([-Td.L / 2, 0]), ie = Kb([Td.L / 2, 0]);
var je = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(he), k(ie)])]))])]);
var ke = Sd.tipoParede ? String(Sd.tipoParede.rotulo) : "Parede " + String(Math.round(Sd.espessura * 1000) / 10).replace(".", ",") + " cm";
var le = zb(Sd.id, "IFCWALL", (fe ? "Fechamento " : "Parede ") + Sd.id, ke, _d, rb(ge, be ? "SweptSolid" : "Brep", [je]), [i("NOTDEFINED")], Ud, Xd);
if (ce) { ce.elementos.push(le.ent); le.material = ee; le.camadas = d(Sd.tipoParede.camadas).map(function (qe) { return String(qe.rotulo || qe.id); }); }
else Ab(le, ee);
ub(le, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", ke]]);
var me = Fb[Sd.id], ne = me ? me.areaVaos : 0, oe = c(Sd.volume, 0);
if (fe && fe.resumo) { oe = fe.resumo.volume; ne = 0; }
var pe = c(Sd.espessura, 0);
wb(le, "Qto_WallBaseQuantities", [["GrossVolume", "V", oe]]);
ub(le, "OrcaPRO_Parede", [["UniaoCantos", "IFCBOOLEAN", Sd.unir !== false], ["AnexarTopo", "IFCBOOLEAN", !!Sd.anexarTopo],
["Juntas", "IFCLABEL", d(Sd.juntas).map(function (qe) { return qe.tipo + " com " + qe.com; }).join("; ") || null]]);
Bb(le, d(Sd.servicos).map(function (qe) { return qe.codigo; })); Cb(le, [["Modelador", "IFCLABEL", "B2"]]);
le.volume = e(oe - ne * pe); le.volumeBruto = e(oe);
Jb[Sd.id] = { el: le, pl: _d, c: Sd, nivel: Xd, conflitos: me ? me.conflitos : [] };
mc(Sd, le, _d, Xd, me);
}
function mc(Sd, Td, Ud, Vd, Wd) {
var Xd = b("WoodFrameQuadro", "./woodframequadro.js");
if (!Xd || !Xd.ehWf || !Xd.ehWf(Sd)) return;
var Yd = Xd.paraParede(Sd, Wd && Wd.aceitos ? Wd.aceitos : []);
if (!Yd || !Yd.ok) { qa.push("Wood Frame " + Sd.id + ": quadro não gerado (" + (Yd && Yd.motivo ? Yd.motivo : "sem motivo") + ") — a parede saiu sem as peças"); return; }
var Zd = !!Sd.inverterFaces, _d = c(Sd.comprimento, 0), $d = eb(Ud, [0, 0, 0]), ae = [], be = 0;
Yd.pecas.forEach(function (ce) {
if (ce.grupo !== "madeira") return;
var de = ce.pol ? ce.pol.map(function (me) { return [me[0] - _d / 2, me[1]]; }) : [[ce.u0 - _d / 2, ce.y0], [ce.u1 - _d / 2, ce.y0], [ce.u1 - _d / 2, ce.y1], [ce.u0 - _d / 2, ce.y1]];
var ee = Zd ? ce.w1 : -ce.w0, fe = ce.w1 - ce.w0;
var ge = qb(Mb(de.map(function (me) { return [me[0], me[1]]; }), null, ce.tipo, "Wood Frame " + Sd.id + " " + ce.tipo), Ob([0, ee, 0], [0, -1, 0], [1, 0, 0]), fe);
kb(ge, "Madeira serrada");
var he = /^montante|^ombreira|^cripple/.test(ce.tipo) ? "POST" : "MEMBER", ie = (nc[ce.tipo.replace(/-[12]$/, "")] || ce.tipo) + " " + (++be) + " da parede " + Sd.id;
var je = zb(Sd.id + ":wf:" + ce.id, "IFCMEMBER", ie, (nc[ce.tipo.replace(/-[12]$/, "")] || ce.tipo) + " " + String(ce.secao).replace("x", "×"), $d, rb([ge], "SweptSolid"), [i(he)], 0, Vd, { parte: Sd.id, mapa: "membroWoodFrame" });
Ab(je, "Madeira serrada");
var ke = /^(\d+)x(\d+)$/.exec(String(ce.secao)), le = ke ? (+ke[1] / 1000) * (+ke[2] / 1000) : 0;
wb(je, "Qto_MemberBaseQuantities", [["Length", "L", ce.comp], ["CrossSectionArea", "A", le], ["NetVolume", "V", ce.vol]]);
ub(je, "OrcaPRO_PecaWoodFrame", [["Papel", "IFCLABEL", nc[ce.tipo.replace(/-[12]$/, "")] || ce.tipo], ["Secao", "IFCLABEL", String(ce.secao).replace("x", "×") + " mm"], ["SecaoCompra", "IFCLABEL", ce.compra ? String(ce.compra).replace("x", "×") + " mm (bruta)" : null],
["Comprimento", "IFCLENGTHMEASURE", ce.comp], ["ComprimentoMinimo", "IFCLENGTHMEASURE", ce.pol ? ce.compMin : null], ["AnguloCorte", "IFCPLANEANGLEMEASURE", ce.pol && ce.ang ? ce.ang * Math.PI / 180 : null],
["Parede", "IFCIDENTIFIER", String(Sd.id)], ["Observacao", "IFCTEXT", "Peça do quadro, parte da parede: o volume NÃO se soma ao da IfcWall"]]);
je.volume = e(ce.vol); je.comprimento = e(ce.comp); ae.push(je.ent);
});
if (ae.length) { xa("IFCRELAGGREGATES", [za("rel:woodframe:" + Sd.id), Ha, "$", "$", k(Td.ent), j(ae.map(k))]); Td.partesWoodFrame = ae.length; }
}
var nc = { "guia-inferior": "Guia inferior", "guia-superior": "Guia superior", montante: "Montante", "montante-extremo": "Montante de extremidade", "montante-canto": "Montante de canto", "montante-encontro": "Montante de encontro",
"ombreira-rei": "Ombreira rei", "ombreira-jack": "Ombreira jack", verga: "Verga", "cripple-superior": "Cripple superior", "cripple-inferior": "Cripple inferior", peitoril: "Peitoril", bloco: "Bloco de pregação", bloqueador: "Bloqueador" };
function oc(Sd, Td) {
var Ud = [], Vd = [];
function Wd(_d) { var $d = Ud[Ud.length - 1]; if ($d && Math.abs($d[0] - _d[0]) < 1e-12 && Math.abs($d[1] - _d[1]) < 1e-12) return Ud.length; Ud.push(_d); return Ud.length; }
var Xd = 0; Sd.forEach(function (_d) {
var $d = _d.a, ae = _d.m || _d.b; Xd += ($d[0] * ae[1] - ae[0] * $d[1]) / 2;
if (_d.m) Xd += (_d.m[0] * _d.b[1] - _d.b[0] * _d.m[1]) / 2;
});
if (Xd < 0) Sd = Sd.slice().reverse().map(function (_d) { return { a: _d.b, b: _d.a, m: _d.m }; });
Sd.forEach(function (_d, $d) {
var ae = $d === 0 ? Wd(_d.a) : Ud.length, be = $d === Sd.length - 1;
if (_d.m) { var ce = Wd(_d.m), de = be ? 1 : Wd(_d.b); Vd.push("IFCARCINDEX(" + j([ae, ce, de]) + ")"); }
else { var ee = be ? 1 : Wd(_d.b); Vd.push("IFCLINEINDEX(" + j([ae, ee]) + ")"); }
});
var Yd = xa("IFCCARTESIANPOINTLIST2D", [j(Ud.map(function (_d) { return m(_d); }))]);
var Zd = xa("IFCINDEXEDPOLYCURVE", [k(Yd), j(Vd), ".F."]);
return xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), Td ? f(Td) : "$", k(Zd)]);
}
function pc(Sd) {
var Td = la.frameDe(Sd), Ud = Td.y0, Vd = c(Sd.rotY, 0), Wd = [Math.cos(Vd), Math.sin(Vd), 0];
var Xd = _a(Sd, Ud), Yd = $a([Sd.cx, Ud, Sd.cz], Xd), Zd = Ub(Yd, Wd);
var _d = eb(Xd.pl, Yd, [0, 0, 1], Wd);
function $d(ue) { var ve = Zd($a([ue.x, Ud, ue.z], Xd)); return [ve[0], ve[1]]; }
var ae = na.pecas(Sd, []), be = [], ce = true;
var de = ic(Sd), ee = de ? d(Sd.tipoParede.camadas).filter(function (ue) { return ue.face === "nucleo"; })[0] : null;
var fe = ee ? String(ee.rotulo || "Núcleo") : G.parede;
var ge = kc(Sd, Xd, Zd); if (ge) fe = ge.mat;
if (ge && ge.itens) { ce = false; be = ge.itens; } else ae.pecas.forEach(function (ue) {
var ve = ue.ytopo, we = ue.y0 - Ud, xe = ve.every(function (Ce) { return Math.abs(Ce - ve[0]) < 1e-9; }), ye;
if (xe) {
var ze = ue.segs.map(function (Ce) { var De = { a: $d(Ce.a), b: $d(Ce.b) }; if (Ce.tipo === "arco") De.m = $d(Ce.m); return De; });
ye = qb(oc(ze), Ob([0, 0, we]), ve[0] - ue.y0);
} else {
ce = false;
var Ae = ue.pts.map(function (Ce) { return $d({ x: Ce[0], z: Ce[1] }); }), Be = ve.map(function (Ce) { return Ce - Ud; });
if (A(Ae) < 0) { Ae.reverse(); Be.reverse(); }
ye = Qb(Ae, we, Be);
}
if (ye) { kb(ye, fe); be.push(ye); }
});
if (!be.length) { qa.push("parede " + Sd.id + " sem volume depois das uniões e do topo — ficou de fora"); return; }
var he = na.modelo(Sd), ie;
if (he.arco) {
var je = he.pt(0, 0), ke = $d({ x: he.E[0][0], z: he.E[0][1] }), le = $d({ x: je[0], z: je[1] }), me = $d({ x: he.E[1][0], z: he.E[1][1] });
var ne = xa("IFCCARTESIANPOINTLIST2D", [j([m(ke), m(le), m(me)])]);
ie = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCINDEXEDPOLYCURVE", [k(ne), j(["IFCARCINDEX((1,2,3))"]), ".F."]))])]);
} else {
ie = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(Kb([-Td.L / 2, 0])), k(Kb([Td.L / 2, 0]))])]))])]);
}
var oe = Sd.tipoParede ? String(Sd.tipoParede.rotulo) : "Parede " + String(Math.round(Sd.espessura * 1000) / 10).replace(".", ",") + " cm";
var pe = zb(Sd.id, "IFCWALL", (ge ? "Fechamento " : "Parede ") + Sd.id, oe, _d, rb(be, ce ? "SweptSolid" : "Brep", [ie]), [i("NOTDEFINED")], Ud, Xd);
if (de) { de.elementos.push(pe.ent); pe.material = fe; pe.camadas = d(Sd.tipoParede.camadas).map(function (ue) { return String(ue.rotulo || ue.id); }); }
else Ab(pe, fe);
ub(pe, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", oe]]);
var qe = Fb[Sd.id], re = qe ? qe.areaVaos : 0, se = c(Sd._exato && isFinite(Sd._exato.volume) ? Sd._exato.volume : Sd.volume, 0);
if (ge && ge.resumo) { se = ge.resumo.volume; re = 0; }
var te = c(Sd.espessura, 0);
wb(pe, "Qto_WallBaseQuantities", [["GrossVolume", "V", se]]);
ub(pe, "OrcaPRO_Parede", [["UniaoCantos", "IFCBOOLEAN", Sd.unir !== false], ["AnexarTopo", "IFCBOOLEAN", !!Sd.anexarTopo],
["Juntas", "IFCLABEL", d(Sd.juntas).map(function (ue) { return ue.tipo + " com " + ue.com; }).join("; ") || null],
["Curva", "IFCBOOLEAN", !!Sd.arco], ["Raio", "IFCPOSITIVELENGTHMEASURE", he.arco ? he.R : null]]);
Bb(pe, d(Sd.servicos).map(function (ue) { return ue.codigo; })); Cb(pe, [["Modelador", "IFCLABEL", "B2"]]);
pe.volume = e(se - re * te); pe.volumeBruto = e(se);
Jb[Sd.id] = { el: pe, pl: _d, c: Sd, nivel: Xd, conflitos: qe ? qe.conflitos : [], loc: Zd, W: he };
d(Sd._avisosCurva).forEach(function (ue) { qa.push("parede " + Sd.id + ": " + ue); });
}
function qc(Sd) {
var Td = na.vigaPlanta(Sd); if (!Td) { qa.push("viga " + Sd.id + ": o arco não serve — ficou de fora"); return; }
var Ud = _a(Sd, Td.y1), Vd = eb(Ud.pl, [0, 0, Td.y0 - Ud.elevacao]);
var Wd = qb(oc(Td.segs.map(function (_d) { var $d = { a: [_d.a.x, -_d.a.z], b: [_d.b.x, -_d.b.z] }; if (_d.tipo === "arco") $d.m = [_d.m.x, -_d.m.z]; return $d; })), Ob([0, 0, 0]), Td.y1 - Td.y0);
var Xd = vc(Sd); kb(Wd, Xd);
var Yd = "Viga " + (Sd.perfilRotulo || Sd.perfil.forma) + " curva";
var Zd = zb(Sd.id, "IFCBEAM", "Viga " + Sd.id, Yd, Vd, rb([Wd], "SweptSolid"), [i("BEAM")], Td.y1, Ud);
Ab(Zd, Xd);
ub(Zd, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", Yd]]);
wc(Zd, Sd, "Qto_BeamBaseQuantities", c(Sd.comprimentoViga, 0));
Bb(Zd, d(Sd.servicos).map(function (_d) { return _d.codigo; })); Cb(Zd, [["Modelador", "IFCLABEL", "B2"]]);
Zd.volume = e(Sd.volume);
}
function rc(Sd) {
var Td = Sd.cy - Sd.altura / 2, Ud = Sd.cy + Sd.altura / 2, Vd = _a(Sd, Ud);
var Wd = eb(Vd.pl, [0, 0, Td - Vd.elevacao]);
var Xd = B(Sd.contorno.map(function (ce) { return [ce.x, -ce.z]; }));
var Yd = d(Sd.furos).map(function (ce) { return B(d(ce && ce.pts).map(function (de) { return [de.x, -de.z]; })); });
var Zd = Sd.tipoLaje && Sd.tipoLaje.rotulo ? String(Sd.tipoLaje.rotulo) : "Laje " + String(Math.round(Sd.altura * 1000) / 10).replace(".", ",") + " cm";
var _d = null;
if (na && na.temArco(Sd.contorno)) {
if (Yd.length) Xd = na.pontosContorno(Sd.contorno).map(function (ce) { return [ce[0], -ce[1]]; });
else _d = oc(na.segsContorno(Sd.contorno).map(function (ce) { var de = { a: [ce.a.x, -ce.a.z], b: [ce.b.x, -ce.b.z] }; if (ce.tipo === "arco") de.m = [ce.m.x, -ce.m.z]; return de; }), Zd);
}
var $d = qb(_d || Mb(Xd, Yd, Zd), Ob([0, 0, 0]), Sd.altura);
kb($d, G.laje);
var ae = zb(Sd.id, "IFCSLAB", "Laje " + Sd.id, Zd, Wd, rb([$d], "SweptSolid"), [i("FLOOR")], Td, Vd);
Ab(ae, G.laje);
ub(ae, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", Zd]]);
var be = c(Sd.area, 0) + c(Sd.areaFuros, 0);
wb(ae, "Qto_SlabBaseQuantities", [["GrossArea", "A", be], ["GrossVolume", "V", be * Sd.altura]]);
ub(ae, "OrcaPRO_Laje", [["Furos", "IFCINTEGER", Yd.length]]);
Bb(ae, d(Sd.servicos).map(function (ce) { return ce.codigo; })); Cb(ae, [["Modelador", "IFCLABEL", "B2"]]);
ae.volume = e(Sd.volume);
}
var sc = { ret: ["b", "h"], circ: ["d"], I: ["d", "bf", "tw", "tf"], U: ["d", "bf", "tw", "tf"], L: ["a", "b", "t"], "tubo-ret": ["b", "h", "t"], "tubo-circ": ["D", "t"] };
function tc(Sd) {
var Td = Sd && sc[Sd.forma];
return !!Td && Td.every(function (Ud) { return c(Sd[Ud], NaN) > 0; });
}
function uc(Sd, Td) {
var Ud = Sd && Sd.forma, Vd = function (_d) { return c(Sd[_d], NaN); }, Wd = Td ? f(Td) : "$", Xd = k(Na);
function Yd() { for (var _d = 0; _d < arguments.length; _d++) if (!(arguments[_d] > 0)) return false; return true; }
if (Ud === "ret" && Yd(Vd("b"), Vd("h"))) return xa("IFCRECTANGLEPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("b")), g(Vd("h"))]);
if (Ud === "circ" && Yd(Vd("d"))) return xa("IFCCIRCLEPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("d") / 2)]);
var Zd = function (_d) { var $d = c(Sd[_d], 0); return $d > 0 ? g($d) : "$"; };
if (Ud === "I" && Yd(Vd("d"), Vd("bf"), Vd("tw"), Vd("tf"))) return xa("IFCISHAPEPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("bf")), g(Vd("d")), g(Vd("tw")), g(Vd("tf")), Zd("r"), "$", "$"]);
if (Ud === "U" && Yd(Vd("d"), Vd("bf"), Vd("tw"), Vd("tf"))) return xa("IFCUSHAPEPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("d")), g(Vd("bf")), g(Vd("tw")), g(Vd("tf")), Zd("r"), "$", "$"]);
if (Ud === "L" && Yd(Vd("a"), Vd("b"), Vd("t"))) return xa("IFCLSHAPEPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("a")), g(Vd("b")), g(Vd("t")), Zd("r"), "$", "$"]);
if (Ud === "tubo-ret" && Yd(Vd("b"), Vd("h"), Vd("t"))) return xa("IFCRECTANGLEHOLLOWPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("b")), g(Vd("h")), g(Vd("t")), Zd("ri"), Zd("ro")]);
if (Ud === "tubo-circ" && Yd(Vd("D"), Vd("t"))) return xa("IFCCIRCLEHOLLOWPROFILEDEF", [i("AREA"), Wd, Xd, g(Vd("D") / 2), g(Vd("t"))]);
return null;
}
function vc(Sd) {
var Td = la && la.MATERIAIS && la.MATERIAIS[Sd.material];
return Td ? Td.rotulo : ({ aco: "Aço", madeira: "Madeira serrada" }[Sd.material] || "Concreto armado");
}
function wc(Sd, Td, Ud, Vd) {
wb(Sd, Ud, [["CrossSectionArea", "A", Td.secaoArea], ["OuterSurfaceArea", "A", c(Td.perimetroSecao, NaN) * Vd], ["GrossVolume", "V", Td.volume]]);
ub(Sd, "OrcaPRO_Perfil", [["Forma", "IFCLABEL", Td.perfil.forma], ["Perfil", "IFCLABEL", Td.perfilRotulo], ["Material", "IFCLABEL", Td.material], ["Massa", "IFCMASSMEASURE", Td.massa],
["AreaForma", "IFCAREAMEASURE", Td.areaForma]]);
}
function xc(Sd, Td) {
var Ud = b("BimMetalAcab", "./metalacab.js"), Vd = Sd.acab && Ud && Ud.ehAcoArq(Sd) ? Ud.normalizar(Sd.acab, Ud.acoDe(Sd)) : null;
if (!Vd) return { nome: Td, cor: null, ps: [] };
var Wd = [["Acabamento", "IFCLABEL", Ud.tipoNome(Vd.tipo)], ["CorAcabamento", "IFCLABEL", Ud.corRotulo(Vd)]];
if (Vd.ral) Wd.push(["CorRAL", "IFCLABEL", "RAL " + Vd.ral]);
return { nome: Td + " — " + Ud.rotulo(Vd), cor: parseInt(String(Vd.cor).slice(1), 16), ps: Wd };
}
function yc(Sd) {
var Td = c(Sd.altura, 0), Ud = Sd.cy - Td / 2, Vd = c(Sd.rotY, 0), Wd = [Math.cos(Vd), Math.sin(Vd), 0];
var Xd = _a(Sd, Ud), Yd = $a([Sd.cx, Ud, Sd.cz], Xd);
var Zd = eb(Xd.pl, Yd, [0, 0, 1], Wd);
var _d = b("BimEstrut", "./bimestrut.js");
if (_d && _d.inclinado(Sd) && la) { var $d = _d.geomPilar(Sd, la.secao(Sd.perfil)); Td = $d.Lax; Zd = eb(Xd.pl, $a($d.B, Xd), r($d.T), r($d.U)); }
var ae = qb(uc(Sd.perfil, Sd.perfilRotulo), Ob([0, 0, Td], [0, 0, -1], [1, 0, 0]), Td);
var be = xc(Sd, vc(Sd)), ce = be.nome; if (be.cor != null) kb(ae, ce, be.cor); else kb(ae, ce);
var de = "Pilar " + (Sd.perfilRotulo || Sd.perfil.forma);
var ee = zb(Sd.id, "IFCCOLUMN", "Pilar " + Sd.id, de, Zd, rb([ae], "SweptSolid"), [i("COLUMN")], Ud, Xd);
Ab(ee, ce);
ub(ee, "Pset_ColumnCommon", [["Reference", "IFCIDENTIFIER", de]]);
if (be.ps.length) ub(ee, "OrcaPRO_Fabricacao", be.ps);
wc(ee, Sd, "Qto_ColumnBaseQuantities", c(Sd.comprimentoPilar, Td));
Bb(ee, d(Sd.servicos).map(function (fe) { return fe.codigo; })); Cb(ee, [["Modelador", "IFCLABEL", "B2"]]);
ee.volume = e(Sd.volume);
}
function zc(Sd) {
if (Sd.arco && na) return qc(Sd);
var Td = c(Sd.recuoIni, 0), Ud = c(Sd.recuoFim, 0), Vd = c(Sd.comprimento, 0) - Td - Ud, Wd = Sd.cy + Sd.altura / 2, Xd = c(Sd.rotY, 0), Yd = [Math.cos(Xd), Math.sin(Xd), 0];
var Zd = _a(Sd, Wd), _d = s($a([Sd.cx, Sd.cy, Sd.cz], Zd), u(Yd, c(Sd.comprimento, 0) / 2 - Td));
var $d = eb(Zd.pl, _d, [0, 0, 1], Yd);
var ae = b("BimEstrut", "./bimestrut.js");
if (ae && ae.temViga(Sd) && la) {
var be = ae.geomViga(Sd, la.secao(Sd.perfil)), ce = [be.C[0] + be.T[0] * be.s0, be.C[1] + be.T[1] * be.s0, be.C[2] + be.T[2] * be.s0];
Vd = be.s1 - be.s0; $d = eb(Zd.pl, $a(ce, Zd), r(be.N), r(be.T));
}
var de = qb(uc(Sd.perfil, Sd.perfilRotulo), Ob([Vd, 0, 0], [-1, 0, 0], [0, -1, 0]), Vd);
var ee = xc(Sd, vc(Sd)), fe = ee.nome; if (ee.cor != null) kb(de, fe, ee.cor); else kb(de, fe);
var ge = "Viga " + (Sd.perfilRotulo || Sd.perfil.forma);
var he = zb(Sd.id, "IFCBEAM", "Viga " + Sd.id, ge, $d, rb([de], "SweptSolid"), [i("BEAM")], Wd, Zd);
Ab(he, fe);
ub(he, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", ge]]);
if (ee.ps.length) ub(he, "OrcaPRO_Fabricacao", ee.ps);
wc(he, Sd, "Qto_BeamBaseQuantities", c(Sd.comprimentoViga, Vd));
Bb(he, d(Sd.servicos).map(function (ie) { return ie.codigo; })); Cb(he, [["Modelador", "IFCLABEL", "B2"]]);
he.volume = e(Sd.volume);
}
function Ac(Sd) {
var Td = Sd.escada, Ud = Td.par || {}, Vd = Td.calc || {}, Wd = Sd.medidas || {};
var Xd = _a(Sd, c(Ud.base, Sd.cy - Sd.altura / 2)), Yd = eb(Xd.pl, [0, 0, 0]);
var Zd = Ud.forma === "L", _d = Ud.forma === "U", $d = { retaP: ["reta com patamar", "TWO_STRAIGHT_RUN_STAIR"], tres: ["em três lances", "TWO_QUARTER_TURN_STAIR"], leque: ["em leque", "QUARTER_WINDING_STAIR"], caracol: ["caracol", "SPIRAL_STAIR"], helicoidal: ["helicoidal", "CURVED_RUN_STAIR"] }[Ud.forma];
if (Ud.forma === "retaP" && d(Td.lances).length > 2) $d = [$d[0], "USERDEFINED"];
var ae = "Escada " + ($d ? $d[0] : (Zd ? "em L" : (_d ? "em U" : "reta"))) + " " + Wd.espelhos + " espelhos";
var be = zb(Sd.id, "IFCSTAIR", "Escada " + Sd.id, ae, Yd, null, [i(Zd ? "QUARTER_TURN_STAIR" : (_d ? "HALF_TURN_STAIR" : ($d ? $d[1] : "STRAIGHT_RUN_STAIR")))], 0, Xd, { mapa: "escada" });
var ce = [], de = 0, ee = Ud.material === "aco" ? "Aço" : (Ud.material === "madeira" ? "Madeira serrada" : G.escada);
function fe(se, te) { var ue = B(d(se.pts).map(function (we) { return [we.x, -we.z]; })), ve = qb(Mb(ue, null, null, "escada " + Sd.id + ", " + te), Ob([0, 0, c(se.y0, 0) - Xd.elevacao]), c(se.y1, 0) - c(se.y0, 0)); kb(ve, ee); return ve; }
function ge(se, te) { var ue = [Math.cos(se.ang), 0, Math.sin(se.ang)], ve = [-Math.sin(se.ang), 0, Math.cos(se.ang)], we = c(se.largura, 0), xe = qb(Mb(U(d(se.perfil).map(function (ye) { return [ye.u, ye.y]; })), null, null, "escada " + Sd.id + ", " + te), Ob($a([se.x - we / 2 * ve[0], se.y, se.z - we / 2 * ve[2]], Xd), r(ve), r(ue)), we); kb(xe, ee); return xe; }
Td.lances.forEach(function (se, te) {
var ue = [Math.cos(se.ang), 0, Math.sin(se.ang)], ve = [-Math.sin(se.ang), 0, Math.cos(se.ang)], we = c(se.largura, 0);
var xe = $a([se.x - we / 2 * ve[0], se.y, se.z - we / 2 * ve[2]], Xd);
var ye = U(d(se.perfil).map(function (Ee) { return [Ee.u, Ee.y]; }));
var ze = Math.abs(A(ye));
var Ae = Td.pecas ? Td.pecas.filter(function (Ee) { return Ee.lance === te; }).map(function (Ee) { return ge(Ee, Ee.papel); }) : [qb(Mb(ye, null, null, "escada " + Sd.id + ", lance " + (te + 1)), Ob(xe, r(ve), r(ue)), we)];
if (Td.pecas) ze = Td.pecas.filter(function (Ee) { return Ee.lance === te; }).reduce(function (Ee, Fe) { return Ee + Math.abs(A(d(Fe.perfil).map(function (Ge) { return [Ge.u, Ge.y]; }))) * Fe.largura; }, 0) / (we || 1);
else kb(Ae[0], ee);
var Be = Math.round(c(se.k, 0)), Ce = Sd.id + ":lance" + (te + 1);
var De = zb(Ce, "IFCSTAIRFLIGHT", "Lance " + (te + 1) + " da escada " + Sd.id, Be + " espelhos", eb(Yd, [0, 0, 0]), rb(Ae, "SweptSolid"),
[String(Be), String(Math.max(0, Be - 1)), g(Vd.e), g(Vd.p), i("STRAIGHT")], 0, Xd, { parte: Sd.id, mapa: "lance" });
Ab(De, ee);
wb(De, "Qto_StairFlightBaseQuantities", [["Length", "L", Math.max(0, Be - 1) * c(Vd.p, 0)], ["GrossVolume", "V", ze * we]]);
Cb(De, [["Escada", "IFCIDENTIFIER", Sd.id]]);
De.volume = e(ze * we); de += ze * we; ce.push(De.ent);
});
var he = d(Td.prismas), ie = he.filter(function (se) { return se.papel !== "patamar" && se.papel !== "viga" || !Td.lances.length; });
he.filter(function (se) { return se.papel === "patamar"; }).forEach(function (se, te) {
var ue = [fe(se, "patamar " + (te + 1))].concat(te ? [] : he.filter(function (xe) { return Td.lances.length && xe.papel === "viga"; }).map(function (xe) { return fe(xe, "viga do patamar"); }));
var ve = zb(Sd.id + ":patamar" + (te + 1), "IFCSLAB", "Patamar " + (te + 1) + " da escada " + Sd.id, "Patamar", eb(Yd, [0, 0, 0]), rb(ue, "SweptSolid"), [i("LANDING")], 0, Xd, { parte: Sd.id, mapa: "patamar" });
Ab(ve, ee); Cb(ve, [["Escada", "IFCIDENTIFIER", Sd.id]]);
var we = Math.abs(A(se.pts.map(function (xe) { return [xe.x, xe.z]; }))) * (se.y1 - se.y0); ve.volume = e(we); de += we; ce.push(ve.ent);
});
if (ie.length) {
var je = ie.filter(function (se) { return se.papel === "degrau"; }).length, ke = 0; ie.forEach(function (se) { ke += Math.abs(A(se.pts.map(function (te) { return [te.x, te.z]; }))) * (se.y1 - se.y0); });
var le = zb(Sd.id + ":curvo", "IFCSTAIRFLIGHT", (Ud.forma === "leque" ? "Degraus em leque" : "Lance curvo") + " da escada " + Sd.id, je + " degraus", eb(Yd, [0, 0, 0]), rb(ie.map(function (se) { return fe(se, se.papel); }), "SweptSolid"),
[String(je + (Td.lances.length ? 0 : 1)), String(je), g(Vd.e), g(Vd.p), i(Ud.forma === "caracol" ? "SPIRAL" : (Ud.forma === "leque" ? "WINDER" : "CURVED"))], 0, Xd, { parte: Sd.id, mapa: "lance" });
Ab(le, ee); Cb(le, [["Escada", "IFCIDENTIFIER", Sd.id]]); le.volume = e(ke); de += ke; ce.push(le.ent);
}
if (Td.patamar) {
var me = Td.patamar, ne = B(d(me.pts).map(function (se) { return [se.x, -se.z]; })), oe = c(me.y1, 0) - c(me.y0, 0);
var pe = qb(Mb(ne, null, null, "escada " + Sd.id + ", patamar"), Ob([0, 0, c(me.y0, 0) - Xd.elevacao]), oe);
kb(pe, ee);
var qe = zb(Sd.id + ":patamar", "IFCSLAB", "Patamar da escada " + Sd.id, "Patamar", eb(Yd, [0, 0, 0]), rb([pe], "SweptSolid"), [i("LANDING")], 0, Xd, { parte: Sd.id, mapa: "patamar" });
Ab(qe, ee);
var re = Math.abs(A(ne));
Cb(qe, [["Escada", "IFCIDENTIFIER", Sd.id]]);
qe.volume = e(re * oe); de += re * oe; ce.push(qe.ent);
}
xa("IFCRELAGGREGATES", [za("rel:escada:" + Sd.id), Ha, "$", "$", k(be.ent), j(ce.map(k))]);
Ab(be, ee);
ub(be, "Pset_StairCommon", [["Reference", "IFCIDENTIFIER", ae]]);
ub(be, "OrcaPRO_Escada", [["Forma", "IFCLABEL", $d ? $d[0] : (Zd ? "L" : (_d ? "U" : "reta"))], ["Blondel", "IFCLENGTHMEASURE", Vd.blondel], ["RegraCalculo", "IFCLABEL", Vd.regra === "blondel" ? "Blondel RA" : "Regras do tipo"]]);
Bb(be, d(Sd.servicos).map(function (se) { return se.codigo; })); Cb(be, [["Modelador", "IFCLABEL", "B2"]]);
be.volume = e(de); be.partes = ce.length; be.semGeometriaPropria = true;
}
function Bc(Sd) {
var Td = Sd.rampa, Ud = Td.par || {}, Vd = Td.calc || {};
var Wd = _a(Sd, c(Ud.base, Sd.cy - Sd.altura / 2)), Xd = eb(Wd.pl, [0, 0, 0]), Yd = Ud.forma === "U";
var Zd = "Rampa " + String(c(Vd.inclinacao, 0)).replace(".", ",") + " % " + (Yd ? "em U" : (Ud.forma === "L" ? "em L" : (Ud.forma === "curva" ? "em curva" : "reta")));
var _d = zb(Sd.id, "IFCRAMP", "Rampa " + Sd.id, Zd, Xd, null, [i(Ud.forma === "curva" ? "SPIRAL_RAMP" : Ud.forma === "L" ? (Td.lances.length === 2 ? "QUARTER_TURN_RAMP" : "TWO_QUARTER_TURN_RAMP") : Yd ? "HALF_TURN_RAMP" : (Td.lances.length === 2 ? "TWO_STRAIGHT_RUN_RAMP" : "STRAIGHT_RUN_RAMP"))], 0, Wd, { mapa: "rampa" });
var $d = [], ae = 0, be = Ud.material === "aco" ? "Aço" : "Concreto armado";
Td.lances.forEach(function (ce, de) {
var ee = [Math.cos(ce.ang), 0, Math.sin(ce.ang)], fe = [-Math.sin(ce.ang), 0, Math.cos(ce.ang)], ge = c(ce.largura, 0);
var he = $a([ce.x - ge / 2 * fe[0], ce.y, ce.z - ge / 2 * fe[2]], Wd);
if (ce.malha) {
var ie = Pb(ce.malha.map(function (oe) { return oe.map(function (pe) { return $a(pe, Wd); }); })); kb(ie, be);
var je = zb(Sd.id + ":seg" + (de + 1), "IFCRAMPFLIGHT", "Segmento " + (de + 1) + " da rampa " + Sd.id, "Segmento " + (de + 1), eb(Xd, [0, 0, 0]), rb([ie], "Brep"), [i("SPIRAL")], 0, Wd, { parte: Sd.id, mapa: "lanceRampa" });
Ab(je, be); wb(je, "Qto_RampFlightBaseQuantities", [["Length", "L", c(Vd.comprimentoSegmento, 0)], ["Width", "L", ge], ["GrossVolume", "V", ce.volume], ["NetVolume", "V", ce.volume]]); Cb(je, [["Rampa", "IFCIDENTIFIER", Sd.id]]);
je.volume = ce.volume; ae += ce.volume; $d.push(je.ent); return;
}
var ke = U(d(ce.perfil).map(function (oe) { return [oe.u, oe.y]; })), le = Math.abs(A(ke));
var me = qb(Mb(ke, null, null, "rampa " + Sd.id + ", segmento " + (de + 1)), Ob(he, r(fe), r(ee)), ge);
kb(me, be);
var ne = zb(Sd.id + ":seg" + (de + 1), "IFCRAMPFLIGHT", "Segmento " + (de + 1) + " da rampa " + Sd.id, "Segmento " + (de + 1), eb(Xd, [0, 0, 0]), rb([me], "SweptSolid"), [i("STRAIGHT")], 0, Wd, { parte: Sd.id, mapa: "lanceRampa" });
Ab(ne, be);
wb(ne, "Qto_RampFlightBaseQuantities", [["Length", "L", c(Vd.comprimentoSegmento, 0)], ["Width", "L", ge], ["GrossVolume", "V", le * ge], ["NetVolume", "V", le * ge]]);
Cb(ne, [["Rampa", "IFCIDENTIFIER", Sd.id]]);
ne.volume = e(le * ge); ae += le * ge; $d.push(ne.ent);
});
d(Td.patamares).forEach(function (ce, de) {
var ee = B(d(ce.pts).map(function (je) { return [je.x, -je.z]; })), fe = c(ce.y1, 0) - c(ce.y0, 0);
var ge = qb(Mb(ee, null, null, "rampa " + Sd.id + ", patamar " + (de + 1)), Ob([0, 0, c(ce.y0, 0) - Wd.elevacao]), fe);
kb(ge, be);
var he = zb(Sd.id + ":patamar" + (de + 1), "IFCSLAB", "Patamar " + (de + 1) + " da rampa " + Sd.id, "Patamar", eb(Xd, [0, 0, 0]), rb([ge], "SweptSolid"), [i("LANDING")], 0, Wd, { parte: Sd.id, mapa: "patamarRampa" });
Ab(he, be);
var ie = Math.abs(A(ee));
wb(he, "Qto_SlabBaseQuantities", [["Width", "L", fe], ["NetArea", "A", ie], ["NetVolume", "V", ie * fe]]);
Cb(he, [["Rampa", "IFCIDENTIFIER", Sd.id]]);
he.volume = e(ie * fe); ae += ie * fe; $d.push(he.ent);
});
xa("IFCRELAGGREGATES", [za("rel:rampa:" + Sd.id), Ha, "$", "$", k(_d.ent), j($d.map(k))]);
Ab(_d, be);
ub(_d, "Pset_RampCommon", [["Reference", "IFCIDENTIFIER", Zd]]);
ub(_d, "OrcaPRO_Rampa", [["Forma", "IFCLABEL", Yd ? "U" : (Ud.forma === "L" || Ud.forma === "curva" ? Ud.forma : "reta")], ["Inclinacao", "IFCPOSITIVERATIOMEASURE", c(Vd.inclinacao, 0) / 100], ["DesnivelPorSegmento", "IFCLENGTHMEASURE", Vd.h], ["Norma", "IFCLABEL", "NBR 9050:2020 (limites a conferir)"]]);
Bb(_d, d(Sd.servicos).map(function (ce) { return ce.codigo; })); Cb(_d, [["Modelador", "IFCLABEL", "P9"]]);
_d.volume = e(ae); _d.partes = $d.length; _d.semGeometriaPropria = true;
}
function Cc(Sd) {
var Td = Sd.guarda, Ud = Td.par || {}, Vd = c(Ud.altura, 1.1), Wd = c(Ud.secMontante, 0.04), Xd = c(Ud.secCorrimao, 0.05), Yd = Sd.medidas || {};
var Zd = Math.min.apply(null, d(Td.pts).map(function (fe) { return c(fe.y, 0); }).concat([Sd.cy - Sd.altura / 2]));
var _d = _a(Sd, Zd), $d = eb(_d.pl, [0, 0, 0]), ae = [], be = 0, ce = G.guarda;
Td.montantes.forEach(function (fe) {
var ge = qb(ob(Wd, Wd), Ob($a([fe.x, fe.y, fe.z], _d)), Vd);
kb(ge, ce); ae.push(ge); be += Wd * Wd * Vd;
});
d(Td.corrimao).concat(d(Td.corrimaos)).forEach(function (fe) {
var ge = [fe.a.x, fe.a.y, fe.a.z], he = [fe.b.x, fe.b.y, fe.b.z], ie = z(s(he, ge));
if (!(ie > 1e-6)) return;
var je = x(s(he, ge)), ke = D([1, 0, 0], je, [0, 1, 0]);
var le = qb(ob(Xd, Xd), Ob($a(ge, _d), r(je), r(ke)), ie);
kb(le, ce); ae.push(le); be += Xd * Xd * ie;
});
d(Td.balaustres).forEach(function (fe) { var ge = qb(Nb(0.00635), Ob($a([fe.x, fe.y, fe.z], _d)), Vd - 0.10); kb(ge, ce); ae.push(ge); be += Math.PI * 0.00635 * 0.00635 * (Vd - 0.10); });
d(Td.travessas).map(function (fe) { return [fe, 0.015]; }).concat(d(Td.guias).map(function (fe) { return [fe, 0.025, 1]; }), d(Td.suportes).map(function (fe) { return [fe, 0.007]; })).forEach(function (fe) {
var ge = [fe[0].a.x, fe[0].a.y, fe[0].a.z], he = [fe[0].b.x, fe[0].b.y, fe[0].b.z], ie = z(s(he, ge)); if (!(ie > 1e-6)) return; var je = x(s(he, ge)), ke = D([1, 0, 0], je, [0, 1, 0]);
var le = qb(Nb(fe[1]), Ob($a(ge, _d), r(je), r(ke)), ie); kb(le, ce); ae.push(le); if (!fe[2]) be += Math.PI * fe[1] * fe[1] * ie;
});
var de = "Guarda-corpo h = " + String(Math.round(Vd * 100)) + " cm";
var ee = zb(Sd.id, "IFCRAILING", "Guarda-corpo " + Sd.id, de, $d, rb(ae, "SweptSolid"), [i("GUARDRAIL")], Zd, _d, { mapa: "guarda" });
Ab(ee, ce);
ub(ee, "Pset_RailingCommon", [["Reference", "IFCIDENTIFIER", de], ["Height", "IFCPOSITIVELENGTHMEASURE", Vd]]);
ub(ee, "OrcaPRO_GuardaCorpo", [["SecaoMontante", "IFCPOSITIVELENGTHMEASURE", Wd], ["SecaoCorrimao", "IFCPOSITIVELENGTHMEASURE", Xd]]);
Bb(ee, d(Sd.servicos).map(function (fe) { return fe.codigo; })); Cb(ee, [["Modelador", "IFCLABEL", "B2"]]);
ee.volumeGeometria = e(be);
}
d(Db.caixas).forEach(ib(function (Sd) {
if (Sd.b2 || Sd.contorno || Sd.perfil || Sd.tipo === "escada" || Sd.tipo === "guarda") { if (fc(Sd)) return; }
var Td = Sd.cy - Sd.altura / 2, Ud = Sd.cy + Sd.altura / 2, Vd = Za(Sd.tipo === "laje" || Sd.tipo === "viga" ? Ud : Td), Wd = c(Sd.rotY, 0), Xd = [Math.cos(Wd), Math.sin(Wd), 0];
var Yd = r([Sd.cx, Td, Sd.cz]); Yd[2] -= Vd.elevacao;
var Zd = (F[Sd.tipo] || "Elemento") + " " + Sd.id, _d, $d, ae, be, ce;
var de = d(Sd.servicos).map(function (we) { return we.codigo; });
if (Sd.tipo === "viga") {
var ee = t(Yd, u(Xd, -Sd.comprimento / 2)); ee[2] += Sd.altura / 2;
ae = eb(Vd.pl, ee, [0, 0, 1], Xd);
var fe = xa("IFCAXIS2PLACEMENT3D", [k(Ia), k(bb([1, 0, 0])), k(bb([0, 1, 0]))]);
var ge = qb(ob(Sd.espessura, Sd.altura), fe, Sd.comprimento);
kb(ge, G.viga); $d = rb([ge], "SweptSolid");
ce = "Viga " + Math.round(Sd.espessura * 100) + " × " + Math.round(Sd.altura * 100);
var he = zb(Sd.id, "IFCBEAM", Zd, ce, ae, $d, [i("BEAM")], Td, Vd);
Ab(he, G.viga);
ub(he, "Pset_BeamCommon", [["Reference", "IFCIDENTIFIER", ce]]);
var ie = c(Sd.comprimentoViga, Sd.comprimento);
wb(he, "Qto_BeamBaseQuantities", [["CrossSectionArea", "A", Sd.espessura * Sd.altura], ["OuterSurfaceArea", "A", 2 * (Sd.espessura + Sd.altura) * ie], ["GrossVolume", "V", Sd.volume]]);
Bb(he, de); Cb(he);
he.volume = e(Sd.volume);
return;
}
ae = eb(Vd.pl, Yd, [0, 0, 1], Xd);
var je = qb(ob(Sd.comprimento, Sd.espessura), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), Sd.altura);
var ke = G[Sd.tipo] || "Concreto"; kb(je, ke);
if (Sd.tipo === "parede") {
var le = xa("IFCCARTESIANPOINT", [m([-Sd.comprimento / 2, 0])]), me = xa("IFCCARTESIANPOINT", [m([Sd.comprimento / 2, 0])]);
var ne = xa("IFCSHAPEREPRESENTATION", [k(Qa), f("Axis"), f("Curve2D"), j([k(xa("IFCPOLYLINE", [j([k(le), k(me)])]))])]);
$d = rb([je], "SweptSolid", [ne]);
ce = "Parede " + String(Math.round(Sd.espessura * 1000) / 10).replace(".", ",") + " cm";
var oe = zb(Sd.id, "IFCWALL", Zd, ce, ae, $d, [i("NOTDEFINED")], Td, Vd);
Ab(oe, ke);
ub(oe, "Pset_WallCommon", [["Reference", "IFCIDENTIFIER", ce]]);
var pe = Fb[Sd.id], qe = pe ? pe.areaVaos : 0, re = Sd.comprimento * Sd.altura;
wb(oe, "Qto_WallBaseQuantities", [["GrossVolume", "V", re * Sd.espessura]]);
Bb(oe, de); Cb(oe);
oe.volume = e((re - qe) * Sd.espessura); oe.volumeBruto = e(re * Sd.espessura);
Jb[Sd.id] = { el: oe, pl: ae, c: Sd, nivel: Vd, conflitos: pe ? pe.conflitos : [] };
return;
}
$d = rb([je], "SweptSolid");
if (Sd.tipo === "pilar") {
ce = "Pilar " + Math.round(Sd.comprimento * 100) + " × " + Math.round(Sd.espessura * 100);
var se = zb(Sd.id, "IFCCOLUMN", Zd, ce, ae, $d, [i("COLUMN")], Td, Vd);
Ab(se, ke);
ub(se, "Pset_ColumnCommon", [["Reference", "IFCIDENTIFIER", ce]]);
var te = c(Sd.comprimentoPilar, Sd.altura);
wb(se, "Qto_ColumnBaseQuantities", [["CrossSectionArea", "A", Sd.comprimento * Sd.espessura], ["OuterSurfaceArea", "A", 2 * (Sd.comprimento + Sd.espessura) * te], ["GrossVolume", "V", Sd.volume]]);
Bb(se, de); Cb(se);
se.volume = e(Sd.volume);
} else if (Sd.tipo === "laje") {
ce = "Laje " + String(Math.round(Sd.altura * 1000) / 10).replace(".", ",") + " cm";
var ue = zb(Sd.id, "IFCSLAB", Zd, ce, ae, $d, [i("FLOOR")], Td, Vd);
Ab(ue, ke);
ub(ue, "Pset_SlabCommon", [["Reference", "IFCIDENTIFIER", ce]]);
wb(ue, "Qto_SlabBaseQuantities", [["GrossArea", "A", Sd.area], ["GrossVolume", "V", Sd.volume]]);
Bb(ue, de); Cb(ue);
ue.volume = e(Sd.volume);
} else {
qa.push("peça " + Sd.id + " (" + (Sd.tipo || "sem tipo") + ") não tem entidade IFC própria no escritor: foi como IfcBuildingElementProxy com a caixa dela");
var ve = zb(Sd.id, "IFCBUILDINGELEMENTPROXY", Zd, Sd.tipo || "Elemento", ae, $d, [i("ELEMENT")], Td, Vd);
Ab(ve, ke);
wb(ve, "Qto_BuildingElementProxyQuantities", [["NetVolume", "V", Sd.comprimento * Sd.altura * Sd.espessura]]);
Bb(ve, de); Cb(ve);
ve.volume = e(Sd.comprimento * Sd.altura * Sd.espessura);
}
}));
var Dc = b("BimUniao", "./bimuniao.js"), Ec = 0;
if (Dc && Dc.conexoes) {
Dc.conexoes(d(Db.caixas).filter(function (Sd) { return Sd && Sd.tipo === "parede" && Jb[Sd.id]; })).forEach(function (Sd) {
var Td = Jb[Sd.a], Ud = Jb[Sd.b]; if (!Td || !Ud) return;
var Vd = { L: "Canto em L", T: "Encontro em T", X: "Cruzamento em X", I: "Emenda" }[Sd.tipo] || "Junta";
xa("IFCRELCONNECTSPATHELEMENTS", [za("uniao:" + Sd.a + "|" + Sd.b), Ha, f(Vd + (Sd.modo ? " (" + Sd.modo + ")" : "")), f("Parede " + Sd.a + " × parede " + Sd.b), "$",
k(Td.el.ent), k(Ud.el.ent), "()", "()", i(Sd.ondeB), i(Sd.ondeA)]);
Ec++;
});
}
void Ec;
d(Db.coberturas).forEach(ib(function (Sd) {
var Td = Za(c(Sd.base, 0)), Ud = [];
d(Sd.planos).forEach(function (Yd) {
var Zd = y([1, 0, 0], Yd.rotY, Yd.rotX), _d = y([0, 1, 0], Yd.rotY, Yd.rotX);
var $d = r(s([Yd.cx, Yd.cy, Yd.cz], u(_d, Yd.espessura / 2))); $d[2] -= Td.elevacao;
var ae = xa("IFCAXIS2PLACEMENT3D", [k(cb($d)), k(bb(r(_d))), k(bb(r(Zd)))]);
var be = qb(ob(Yd.comprimento, Yd.largura), ae, Yd.espessura);
kb(be, G.cobertura); Ud.push(be);
});
if (!Ud.length) return;
var Vd = eb(Td.pl, [0, 0, 0]);
var Wd = "Cobertura " + (Sd.aguas === 1 ? "1 água" : "2 águas") + " " + String(Sd.inclinacao).replace(".", ",") + "%";
var Xd = zb(Sd.id, "IFCROOF", "Cobertura " + Sd.id, Wd, Vd, rb(Ud, "SweptSolid"), [i(Sd.aguas === 1 ? "SHED_ROOF" : "GABLE_ROOF")], c(Sd.base, 0), Td, { mapa: "cobertura" });
Ab(Xd, G.cobertura);
ub(Xd, "Pset_RoofCommon", [["Reference", "IFCIDENTIFIER", Wd]]);
wb(Xd, "Qto_RoofBaseQuantities", [["GrossArea", "A", Sd.area]]);
Bb(Xd, d(Sd.servicos).map(function (Yd) { return Yd.codigo; })); Cb(Xd);
Xd.volume = e(Sd.volume);
}));
d(Db.familias).forEach(ib(function (Sd) {
var Td = Eb(Sd.famId, Sd.tipoId, Sd.inst);
if (!Td || !d(Td.solidos).length) { qa.push("família " + Sd.id + " (" + Sd.famId + ") não está na biblioteca deste aparelho — ficou de fora do IFC"); return; }
var Ud = (ga.categoriaFam && ga.categoriaFam(Sd.famId)) || "generico";
var Vd = E[Ud] || "IFCBUILDINGELEMENTPROXY";
var Wd = Td.mep && ma && ma.DISPOSITIVOS ? ma.DISPOSITIVOS[Td.mep.peca] : null;
if (Wd) Vd = Wd.ifc;
var Xd = Td.importada || null, Yd = Xd && R[Xd.mapaIfc] ? Xd.mapaIfc : null;
if (Yd) Vd = R[Yd].ifc;
var Zd = !Wd && !Xd ? K(Sd.famId, Td.valores, ha) : null;
if (Zd) Vd = Zd[0];
var _d = Za(c(Sd.y, 0)), $d = c(Sd.rotY, 0);
var ae = r([Sd.x, Sd.y, Sd.z]); ae[2] -= _d.elevacao;
var be = eb(_d.pl, ae, [0, 0, 1], [Math.cos($d), Math.sin($d), 0]);
var ce = [], de = 0, ee = {}, fe = false, ge = false;
d(Td.solidos).forEach(function (Ye) {
if (Ye.marca) return;
var Ze = c(Ye.rot, 0) * Math.PI / 180, _e = [Ye.x, -Ye.z, Ye.y], $e = null;
if (Ye.forma === "malha") {
var af = [], bf = Ye.v, cf = Ye.f;
for (var df = 0; df + 2 < cf.length; df += 3) af.push([0, 1, 2].map(function (wf) { var xf = cf[df + wf] * 3; return [c(Ye.x, 0) + bf[xf], -(c(Ye.z, 0) + bf[xf + 2]), c(Ye.y, 0) + bf[xf + 1]]; }));
$e = Pb(af);
if (!$e) { qa.push("família " + Sd.id + ": a parte \"" + (Ye.material || Ye.id) + "\" tem menos de 4 faces — ficou de fora do IFC"); return; }
fe = true; if (Ye.volume == null) ge = true; else de += c(Ye.volume, 0);
var ef = /^#([0-9a-f]{6})$/i.exec(String(Ye.cor || "")), ff = Ye.material || "Indefinido";
kb($e, ff, ef ? parseInt(ef[1], 16) : undefined); ee[ff] = (ee[ff] || 0) + cf.length / 3;
ce.push($e); return;
}
if (Ye.forma === "caixa") {
$e = qb(ob(Ye.dx, Ye.dz), xa("IFCAXIS2PLACEMENT3D", [k(cb(_e)), k(bb([0, 0, 1])), k(bb([Math.cos(Ze), Math.sin(Ze), 0]))]), Ye.dy);
de += Ye.dx * Ye.dy * Ye.dz;
} else if (Ye.forma === "cilindro") {
var gf = xa("IFCCIRCLEPROFILEDEF", [i("AREA"), "$", k(Na), g(Ye.raio)]);
var hf = Ye.eixo === "x" ? [[1, 0, 0], [0, 1, 0]] : (Ye.eixo === "z" ? [[0, -1, 0], [1, 0, 0]] : [[0, 0, 1], [1, 0, 0]]);
$e = qb(gf, xa("IFCAXIS2PLACEMENT3D", [k(cb(_e)), k(bb(hf[0])), k(bb(hf[1]))]), Ye.altura);
de += Math.PI * Ye.raio * Ye.raio * Ye.altura;
} else {
var jf = Ye.plano === "frente";
var kf = d(Ye.contorno).map(function (wf) { return jf ? [wf[0], wf[1]] : [wf[0], -wf[1]]; });
if (kf.length < 3) return;
var lf = xa("IFCPOLYLINE", [j(kf.concat([kf[0]]).map(function (wf) { return k(xa("IFCCARTESIANPOINT", [m(wf)])); }))]);
var mf = xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), "$", k(lf)]);
var nf = jf ? [Math.sin(Ze), -Math.cos(Ze), 0] : [0, 0, 1], pf = [Math.cos(Ze), Math.sin(Ze), 0];
$e = qb(mf, xa("IFCAXIS2PLACEMENT3D", [k(cb(_e)), k(bb(nf)), k(bb(pf))]), Ye.altura);
var qf = 0; for (var rf = 0; rf < kf.length; rf++) { var sf = kf[rf], tf = kf[(rf + 1) % kf.length]; qf += sf[0] * tf[1] - tf[0] * sf[1]; }
de += Math.abs(qf) / 2 * Ye.altura;
}
var uf = Ye.material || "Indefinido", vf = /^#([0-9a-f]{6})$/i.exec(String(Ye.cor || ""));
kb($e, uf, vf ? parseInt(vf[1], 16) : undefined); ee[uf] = (ee[uf] || 0) + 1;
ce.push($e);
});
if (!ce.length) { qa.push("família " + Sd.id + " sem sólido exportável"); return; }
if (ge) de = NaN;
if (Td.marcenaria && d(Td.solidos).length === ce.length) {
var he = !!Td.marcenaria.carpintaria, ie = Td.marcenaria.modulo ? Td.marcenaria.modulo.tipo : "";
var je = Td.tipo ? Td.tipo.nome : "", ke = (ga.nomeFam && ga.nomeFam(Sd.famId)) || Sd.famId;
var le = he ? [i("NOTDEFINED"), i(Td.marcenaria.carpintaria === "tesoura" ? "TRUSS" : "NOTDEFINED")] : [i(ie === "prateleira" || ie === "nicho" ? "SHELF" : "NOTDEFINED")];
var me = zb(Sd.id, he ? "IFCELEMENTASSEMBLY" : "IFCFURNITURE", ke + (je ? " : " + je : ""), je || ke, be, null, le, c(Sd.y, 0), _d, { mapa: "generico" });
var ne = [], oe = 0, pe = {}, qe = { COLUMN: "POST", BEAM: "MEMBER", RAFTER: "RAFTER", CHORD: "CHORD", POST: "POST", STRUT: "STRUT", PLATE: "PLATE" };
Td.solidos.forEach(function (Ye, Ze) {
var _e = Ye.peca || {}, $e = 0;
if (Ye.forma === "caixa") $e = Ye.dx * Ye.dy * Ye.dz;
else { var af = 0, bf = d(Ye.contorno); for (var cf = 0; cf < bf.length; cf++) { var df = bf[cf], ef = bf[(cf + 1) % bf.length]; af += df[0] * ef[1] - ef[0] * df[1]; } $e = Math.abs(af) / 2 * c(Ye.altura, 0); }
var ff = zb(Sd.id + ":pc" + (Ze + 1), he ? "IFCMEMBER" : "IFCBUILDINGELEMENTPART", Ye.nome || ("Peça " + (Ze + 1)), _e.funcao || Ye.nome || "peça", eb(be, [0, 0, 0]),
rb([ce[Ze]], "SweptSolid"), [i(he ? (qe[_e.ifc] || "MEMBER") : "USERDEFINED")], c(Sd.y, 0), _d, { parte: Sd.id });
Ab(ff, Ye.material || "Indefinido"); pe[Ye.material || "Indefinido"] = (pe[Ye.material || "Indefinido"] || 0) + 1;
ub(ff, "OrcaPRO_Marcenaria", [["Funcao", "IFCLABEL", _e.funcao], ["Medidas", "IFCLABEL", _e.medidas], ["Veio", "IFCBOOLEAN", _e.veio == null ? null : !!_e.veio],
["Fitas", "IFCLABEL", _e.fitas], ["Secao", "IFCLABEL", _e.secao], ["Corte1", "IFCLABEL", _e.corte1], ["Corte2", "IFCLABEL", _e.corte2], ["Especie", "IFCLABEL", _e.especie]]);
Cb(ff, [["Movel", "IFCIDENTIFIER", Sd.id]]);
ff.volume = e($e); oe += $e; ne.push(ff.ent);
});
xa("IFCRELAGGREGATES", [za("rel:marcenaria:" + Sd.id), Ha, "$", "$", k(me.ent), j(ne.map(k))]);
Ab(me, Object.keys(pe).sort(function (Ye, Ze) { return pe[Ze] - pe[Ye]; })[0]);
var re = Td.quantitativo || {};
ub(me, "OrcaPRO_Quantitativo", [["Descricao", "IFCTEXT", re.descricao], ["CodigoOrcamento", "IFCIDENTIFIER", re.codigo]]);
ub(me, "OrcaPRO_Marcenaria", [["Pecas", "IFCINTEGER", ne.length], ["Tipo", "IFCLABEL", he ? Td.marcenaria.carpintaria : ie]]);
Bb(me, [re.codigo].concat(d(Sd.servicos).map(function (Ye) { return Ye.codigo; })), re.fonte);
Cb(me, [["Familia", "IFCLABEL", ke], ["Tipo", "IFCLABEL", je]]);
me.volume = e(oe); me.partes = ne.length; me.semGeometriaPropria = true;
va[Sd.id] = { el: me, pl: be, av: Td };
return;
}
var se = Td.tipo ? Td.tipo.nome : "";
var te = (ga.nomeFam && ga.nomeFam(Sd.famId)) || Sd.famId;
var ue = [i(Vd === "IFCDOOR" ? "DOOR" : Vd === "IFCWINDOW" ? "WINDOW" : Vd === "IFCCOLUMN" ? "COLUMN" : Vd === "IFCBEAM" ? "BEAM" : Vd === "IFCSLAB" ? "FLOOR" : Vd === "IFCWALL" ? "NOTDEFINED" : "ELEMENT")];
if (Vd === "IFCDOOR" || Vd === "IFCWINDOW") {
var ve = Td.abertura || {};
ue = [ve.altura ? g(ve.altura) : "$", ve.largura ? g(ve.largura) : "$", i(Vd === "IFCDOOR" ? "DOOR" : "WINDOW"), i("NOTDEFINED"), "$"];
}
if (Wd) ue = [i(Wd.pre)];
var we = Yd && !/^(IFCDOOR|IFCWINDOW|IFCCOLUMN|IFCBEAM|IFCBUILDINGELEMENTPROXY)$/.test(Vd) ? (R[Yd].tipo || "NOTDEFINED") : null;
if (we) ue = [i(we)];
if (Zd) ue = [i(Zd[1])];
var xe = zb(Sd.id, Vd, te + (se ? " : " + se : ""), se || te, be, rb(ce, fe ? "Brep" : "SweptSolid"), ue, c(Sd.y, 0), _d, Wd ? { mapa: Td.mep.peca } : (Yd ? { mapa: Yd } : null));
va[Sd.id] = { el: xe, pl: be, av: Td };
if (Wd && !xe.reg) Tb(Vd, se || te, Wd.pre, xe);
if (we && R[Yd].comTipo && !xe.reg) Tb(Vd, se || te, we, xe);
if (Zd && !xe.reg) Tb(Vd, se || te, Zd[1], xe);
if (Xd && d(Xd.pset).length) ub(xe, String(te).slice(0, 120), Xd.pset);
var ye = Object.keys(ee).sort(function (Ye, Ze) { return ee[Ze] - ee[Ye]; })[0];
Ab(xe, ye);
var ze = Td.quantitativo || {};
if (Vd === "IFCDOOR" || Vd === "IFCWINDOW") {
ub(xe, Vd === "IFCDOOR" ? "Pset_DoorCommon" : "Pset_WindowCommon", [["Reference", "IFCIDENTIFIER", se]]);
} else {
var Ae = { IFCCOLUMN: "Pset_ColumnCommon", IFCBEAM: "Pset_BeamCommon", IFCWALL: "Pset_WallCommon", IFCSLAB: "Pset_SlabCommon", IFCBUILDINGELEMENTPROXY: "Pset_BuildingElementProxyCommon" }[Vd];
if (Ae || !(Xd || Zd)) ub(xe, Ae, [["Reference", "IFCIDENTIFIER", se]]);
var Be = { IFCCOLUMN: "Qto_ColumnBaseQuantities", IFCBEAM: "Qto_BeamBaseQuantities", IFCWALL: "Qto_WallBaseQuantities", IFCSLAB: "Qto_SlabBaseQuantities", IFCBUILDINGELEMENTPROXY: "Qto_BuildingElementProxyQuantities" }[Vd];
if (Be || !(Xd || Zd)) wb(xe, Be, [["GrossVolume", "V", Vd === "IFCBUILDINGELEMENTPROXY" ? NaN : de], ["NetVolume", "V", de]]);
}
ub(xe, "OrcaPRO_Quantitativo", [["Descricao", "IFCTEXT", ze.descricao], ["CodigoOrcamento", "IFCIDENTIFIER", ze.codigo]]);
Bb(xe, [ze.codigo].concat(d(Td.servicos).map(function (Ye) { return Ye.codigo; })).concat(d(Sd.servicos).map(function (Ye) { return Ye.codigo; })), ze.fonte);
Cb(xe, [["Familia", "IFCLABEL", te], ["Tipo", "IFCLABEL", se]]);
xe.volume = e(de);
if (Sd.host && Jb[Sd.host.id] && Td.abertura) {
var Ce = Jb[Sd.host.id], De = Ce.c;
if (Ce.conflitos.indexOf(Sd.id) >= 0) { qa.push(Sd.id + " encavala outro vão na parede " + De.id + " — vai sem abertura"); return; }
var Ee = Sd.host.t + (c(Td.abertura.deslocX, 0) || 0);
var Fe = De.comprimento / 2, Ge = Math.max(-Fe, Ee - Td.abertura.largura / 2), He = Math.min(Fe, Ee + Td.abertura.largura / 2);
var Ie = Math.max(0, c(Td.abertura.peitoril, 0)), Je = Math.min(De.altura, c(Td.abertura.peitoril, 0) + Td.abertura.altura);
if (He - Ge <= 0.01 || Je - Ie <= 0.01) return;
var Ke = eb(Ce.pl, [(Ge + He) / 2, 0, Ie]);
var Le = De.espessura, Me;
var Ne = null; d(Fb[De.id] && Fb[De.id].aceitos).forEach(function (Ye) { if (String(Ye.id) === String(Sd.id) && Ye.nicho) Ne = Ye.nicho; });
if (Ne && !(Ce.W && Ce.W.arco)) {
Le = Ne.prof;
Me = qb(ob(He - Ge, Ne.prof + 0.02), xa("IFCAXIS2PLACEMENT3D", [k(cb([0, -(De.espessura / 2 - Ne.prof / 2 + 0.01), 0])), "$", "$"]), Je - Ie);
} else Me = qb(ob(He - Ge, De.espessura + 0.04), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), Je - Ie);
if (Ce.W && Ce.W.arco) {
var Oe = Ce.W, Pe = Td.abertura.largura, Qe = Oe.pt(c(Sd.host.t, 0), 0), Re = Oe.tan(c(Sd.host.t, 0)), Se = la.frameDe(De).y0;
var Te = Ce.loc($a([Qe[0], Se, Qe[1]], Ce.nivel)), Ue = Ce.loc($a([Qe[0] + Re[0], Se, Qe[1] + Re[1]], Ce.nivel));
var Ve = Math.min(Oe.rho(-De.espessura / 2), Oe.rho(De.espessura / 2)), We = Ve - Math.sqrt(Math.max(0, Ve * Ve - Pe * Pe / 4));
Ge = -Pe / 2; He = Pe / 2;
Ke = eb(Ce.pl, [Te[0], Te[1], Ie], [0, 0, 1], [Ue[0] - Te[0], Ue[1] - Te[1], 0]);
Me = qb(ob(Pe, De.espessura + 2 * We + 0.04), xa("IFCAXIS2PLACEMENT3D", [k(Ia), "$", "$"]), Je - Ie);
}
var Xe = zb(Sd.id + "-vao", "IFCOPENINGELEMENT", "Vão de " + xe.nome, "Vão", Ke, rb([Me], "SweptSolid"), [i(Ne && !(Ce.W && Ce.W.arco) ? "RECESS" : "OPENING")], 0, Ce.nivel);
wb(Xe, "Qto_OpeningElementBaseQuantities", [["Width", "L", He - Ge], ["Height", "L", Je - Ie], ["Depth", "L", Le]]);
xa("IFCRELVOIDSELEMENT", [za("void:" + Sd.id), Ha, "$", "$", k(Ce.el.ent), k(Xe.ent)]);
xa("IFCRELFILLSELEMENT", [za("fill:" + Sd.id), Ha, "$", "$", k(Xe.ent), k(xe.ent)]);
xe.hospedeiro = De.id;
}
}));
d(Db.volumes).forEach(ib(function (Sd) {
var Td = Sd.malha, Ud = Sd.medidas;
if (!Td && ka) {
var Vd = ka.avaliar(Sd.receita, ga.csg || null, ga.cacheVolume || {});
if (Vd.ok) { Td = Vd.malha; Ud = ka.medir(Vd.malha, Sd.receita, Vd.meta); }
else { qa.push("volume " + Sd.id + " ficou de fora: " + Vd.erro); return; }
}
if (!Td || !Td.f || !Td.f.length) { qa.push("volume " + Sd.id + " sem geometria — ficou de fora"); return; }
var Wd = ka ? ka.caixa(Td) : null, Xd = Wd ? Wd.min[1] : 0, Yd = Za(Xd);
var Zd = eb(Yd.pl, [0, 0, 0]), _d, $d, ae = ka ? ka.prismaDe(Sd.receita) : null;
if (ae) {
var be = r(ae.plano.o); be[2] -= Yd.elevacao;
var ce = xa("IFCPOLYLINE", [j(ae.contorno.concat([ae.contorno[0]]).map(function (me) { return k(xa("IFCCARTESIANPOINT", [m(me)])); }))]);
var de = xa("IFCARBITRARYCLOSEDPROFILEDEF", [i("AREA"), "$", k(ce)]);
var ee = xa("IFCAXIS2PLACEMENT3D", [k(cb(be)), k(bb(r(ae.plano.n))), k(bb(r(ae.plano.u)))]);
_d = qb(de, ee, ae.altura); $d = "SweptSolid";
} else {
_d = Gc(Td, Yd.elevacao); $d = "Brep";
if (!_d) { qa.push("volume " + Sd.id + ": malha sem face — ficou de fora"); return; }
}
kb(_d, Sd.material);
var fe = Sd.ifc || "IFCBUILDINGELEMENTPROXY";
var ge = { IFCWALL: "NOTDEFINED", IFCSLAB: "FLOOR", IFCCOLUMN: "COLUMN", IFCBEAM: "BEAM", IFCROOF: "NOTDEFINED", IFCBUILDINGELEMENTPROXY: "ELEMENT" }[fe] || "NOTDEFINED";
var he = Sd.nome || ("Volume " + Sd.id);
var ie = zb(Sd.id, fe, he, "Volume livre (" + (Sd.categoria || "genérico") + ")", Zd, rb([_d], $d), [i(ge)], Xd, Yd);
Ab(ie, Sd.material);
var je = Ud ? Ud.volume : (ka ? Math.abs(ka.volume(Td)) : NaN), ke = Ud ? Ud.area : (ka ? ka.area(Td) : NaN);
var le = { IFCWALL: "Qto_WallBaseQuantities", IFCSLAB: "Qto_SlabBaseQuantities", IFCCOLUMN: "Qto_ColumnBaseQuantities", IFCBEAM: "Qto_BeamBaseQuantities", IFCROOF: "Qto_RoofBaseQuantities", IFCBUILDINGELEMENTPROXY: "Qto_BuildingElementProxyQuantities" }[fe];
if (fe === "IFCROOF") wb(ie, le, [["ProjectedArea", "A", Ud && Ud.areaProjecao != null ? Ud.areaProjecao : NaN]]);
else if (fe === "IFCBUILDINGELEMENTPROXY") wb(ie, le, [["NetSurfaceArea", "A", ke], ["NetVolume", "V", je]]);
else wb(ie, le, [["GrossVolume", "V", je], ["NetVolume", "V", je]]);
ub(ie, "OrcaPRO_Volume", [["Forma", "IFCLABEL", Fc(Sd.receita)], ["Volume", "IFCVOLUMEMEASURE", je], ["AreaSuperficie", "IFCAREAMEASURE", ke],
["Comprimento", "IFCLENGTHMEASURE", Ud && Ud.comprimento != null ? Ud.comprimento : null], ["Altura", "IFCLENGTHMEASURE", Ud && Ud.altura != null ? Ud.altura : null]]);
Bb(ie, d(Sd.servicos).map(function (me) { return me.codigo; })); Cb(ie, [["Categoria", "IFCLABEL", Sd.categoria]]);
if (Sd.psets && typeof Sd.psets === "object") Object.keys(Sd.psets).forEach(function (me) { ub(ie, me, d(Sd.psets[me])); });
ie.volume = e(je);
}));
function Fc(Sd) { var Td = Sd; while (Td && Td.forma === "mover") Td = Td.base; return Td ? { extrusao: "Extrusão", revolucao: "Revolução", varredura: "Varredura", bool: Td.tipo === "subtracao" ? "Subtração" : (Td.tipo === "uniao" ? "União" : "Interseção"), empurrar: "Empurrar/puxar" }[Td.forma] || Td.forma : ""; }
function Gc(Sd, Td) {
var Ud = ka.regioesPlanas(Sd), Vd = {}, Wd = [];
function Xd(Yd) { if (!Vd[Yd]) { var Zd = r([Sd.v[3 * Yd], Sd.v[3 * Yd + 1], Sd.v[3 * Yd + 2]]); Zd[2] -= Td; Vd[Yd] = xa("IFCCARTESIANPOINT", [l(Zd)]); } return Vd[Yd]; }
Ud.forEach(function (Yd) {
var Zd = ka.lacos(Sd, Yd);
if (Zd && Zd.length) {
var _d = x(Math.abs(Yd.n[0]) < 0.9 ? w(Yd.n, [1, 0, 0]) : w(Yd.n, [0, 1, 0])), $d = w(Yd.n, _d);
var ae = Zd.map(function (de) { var ee = 0; for (var fe = 0; fe < de.length; fe++) { var ge = de[fe], he = de[(fe + 1) % de.length]; var ie = [Sd.v[3 * ge], Sd.v[3 * ge + 1], Sd.v[3 * ge + 2]], je = [Sd.v[3 * he], Sd.v[3 * he + 1], Sd.v[3 * he + 2]]; ee += v(ie, _d) * v(je, $d) - v(je, _d) * v(ie, $d); } return Math.abs(ee); });
var be = ae.indexOf(Math.max.apply(null, ae));
var ce = Zd.map(function (de, ee) {
var fe = xa("IFCPOLYLOOP", [j(de.map(function (ge) { return k(Xd(ge)); }))]);
return xa(ee === be ? "IFCFACEOUTERBOUND" : "IFCFACEBOUND", [k(fe), ".T."]);
});
Wd.push(xa("IFCFACE", [j(ce.map(k))]));
} else {
Yd.tris.forEach(function (de) {
var ee = xa("IFCPOLYLOOP", [j([0, 1, 2].map(function (fe) { return k(Xd(Sd.f[3 * de + fe])); }))]);
Wd.push(xa("IFCFACE", [j([k(xa("IFCFACEOUTERBOUND", [k(ee), ".T."]))])]));
});
}
});
if (!Wd.length) return null;
return xa("IFCFACETEDBREP", [k(xa("IFCCLOSEDSHELL", [j(Wd.map(k))]))]);
}
var Hc = b("BimAmbiente", "./bimambiente.js"), Ic = b("BimAcabamento", "./bimacabamento.js");
var Jc = {}, Kc = {};
d(Db.forros).forEach(function (Sd) { if (Sd && Sd.ok !== false && Sd.ambienteId != null) (Kc[String(Sd.ambienteId)] = Kc[String(Sd.ambienteId)] || []).push(Sd); });
var Lc = d(Db.ambientes).filter(function (Sd) { return Sd && Sd.id != null; });
if (Lc.length) {
var Mc = null, Nc = null;
try { Nc = Ic ? Ic.quantidades(Db, { avaliarFam: Eb, vaos: Fb }) : null; }
catch (Sd) { qa.push("ambientes: as quantidades do acabamento (js/bimacabamento.js) falharam (" + (Sd && Sd.message) + ") — o OrcaPRO_Acabamento ficou de fora"); }
Lc.forEach(function (Sd) {
var Td = Sd.calc || {}, Ud = String(Sd.nome || "Ambiente");
if (Td.estado !== "delimitado") { qa.push("ambiente " + Sd.id + " (" + Ud + "): " + (Td.estado === "redundante" ? "redundante" : "não delimitado") + " — sem região fechada, ficou de fora do IFC (ambiente sem área não vira IfcSpace)"); return; }
var Vd = Td;
if (Td.regra && Td.regra !== "face") {
if (!Mc) Mc = Hc && Hc.calcular ? Hc.calcular(Db, { regra: "face", niveis: ga.niveis }).porId : {};
Vd = Mc[Sd.id] || null;
}
var Wd = c(Td.altura, 0);
var Xd = isFinite(Number(Td.alturaVolume)) && Number(Td.alturaVolume) > 0 && Number(Td.alturaVolume) < Wd ? Number(Td.alturaVolume) : Wd;
if (!Vd || d(Vd.contorno).length < 3 || !(Wd > 0)) { qa.push("ambiente " + Sd.id + " (" + Ud + "): sem contorno na face ou sem altura — ficou de fora do IFC"); return; }
var Yd = _a(Sd, c(Td.base, 0)), Zd = eb(Yd.pl, [0, 0, c(Td.base, 0) - Yd.elevacao]);
var _d = Vd.contorno.map(function (he) { return [he.x, -he.z]; }), $d = d(Vd.furos).map(function (he) { return d(he).map(function (ie) { return [ie.x, -ie.z]; }); });
var ae = qb(Mb(_d, $d, null, "ambiente " + Sd.id), Ob([0, 0, 0]), Xd);
var be = Hc && Hc.numero ? Hc.numero(Sd) : (Sd.numero || Td.numeroAuto || null);
var ce = zb(Sd.id, "IFCSPACE", be || Ud, "Ambiente", Zd, rb([ae], "SweptSolid"), [f(Ud), i("ELEMENT"), i("INTERNAL"), "$"], c(Td.base, 0), Yd, { mapa: "ambiente", espacial: true });
var de = ua[Sd.id], ee = de && de.porId && de.porId.ROOM_NUMBER && de.porId.ROOM_NUMBER.valor != null ? String(de.porId.ROOM_NUMBER.valor) : be;
ub(ce, "Pset_SpaceCommon", [["Reference", "IFCIDENTIFIER", ee], ["IsExternal", "IFCBOOLEAN", false]]);
var fe = d(Kc[String(Sd.id)]).filter(function (he) { return !(c(he.inclinacao, 0) > 0) && isFinite(Number(he.cota)); });
if (fe.length) wb(ce, "Qto_SpaceBaseQuantities", [["FinishCeilingHeight", "L", Math.min.apply(null, fe.map(function (he) { return Number(he.cota); })) - c(Td.base, 0)]]);
ub(ce, "OrcaPRO_Ambiente", [["Situacao", "IFCLABEL", "Delimitado"], ["RegraArea", "IFCLABEL", Td.regraNome || null], ["AreaNaFace", "IFCAREAMEASURE", Td.areaFace], ["PerimetroNaFace", "IFCLENGTHMEASURE", Td.perimetroFace]]);
var ge = Nc && Nc.porId ? Nc.porId[String(Sd.id)] : null;
if (ge && ge.estado === "delimitado") ub(ce, "OrcaPRO_Acabamento", [["AreaPiso", "IFCAREAMEASURE", ge.areaPiso], ["Rodape", "IFCLENGTHMEASURE", ge.rodape], ["AreaParede", "IFCAREAMEASURE", ge.areaParede],
["AreaTeto", "IFCAREAMEASURE", ge.areaTeto], ["TetoFonte", "IFCLABEL", ge.tetoFonte === "forro" ? "Forro" : "Ambiente"]]);
Bb(ce, d(Sd.servicos).map(function (he) { return he.codigo; })); Cb(ce, [["Modelador", "IFCLABEL", "P2"]]);
ce.volume = e(c(Vd.areaFace, 0) * Xd); ce.alturaSolido = e(Xd); ce.volumeApp = Td.volume; ce.numero = be; ce.nomeLongo = Ud;
Jc[String(Sd.id)] = ce;
});
}
d(Db.forros).forEach(ib(function (Sd) {
if (!Sd || Sd.id == null) return;
if (!Sd.ok) { qa.push("forro " + Sd.id + ": " + (d(Sd.avisos)[0] || "sem contorno") + " — ficou de fora do IFC"); return; }
var Td = Sd.tipoForro || {}, Ud = c(Sd.espessura, 0);
if (!(Ud > 0) || d(Sd.contorno).length < 3) { qa.push("forro " + Sd.id + ": sem espessura ou sem contorno — ficou de fora do IFC"); return; }
var Vd = _a(Sd, c(Sd.elevNivel, c(Sd.cota, 0)));
var Wd = c(Sd.inclinacao, 0) * Math.PI / 180, Xd = c(Sd.dirInclinacao, 0) * Math.PI / 180;
var Yd = Math.cos(Xd), Zd = -Math.sin(Xd), _d = Math.cos(Wd), $d = Math.sin(Wd), ae = Wd > 1e-12;
var be = c(Sd.cota, 0) - (ae ? c(Sd.projMin, 0) * Math.tan(Wd) : 0) - Vd.elevacao;
var ce = ae ? [Yd * _d, Zd * _d, $d] : [1, 0, 0], de = ae ? [-Yd * $d, -Zd * $d, _d] : [0, 0, 1];
function ee(pe) { var qe = pe.x, re = -pe.z; if (!ae) return [qe, re]; return [(qe * Yd + re * Zd) / _d, -qe * Zd + re * Yd]; }
var fe = eb(Vd.pl, [0, 0, be], de, ce);
var ge = String(Td.rotulo || "Forro");
var he = qb(Mb(Sd.contorno.map(ee), d(Sd.furos).map(function (pe) { return d(pe && pe.pts).map(ee); }), ge, "forro " + Sd.id), Ob([0, 0, 0]), Ud);
var ie = d(Td.camadas), je = String((ie[0] && (ie[0].material || ie[0].rotulo)) || "Forro");
kb(he, je);
var ke = zb(Sd.id, "IFCCOVERING", "Forro " + Sd.id, Q.objectType || ge, fe, rb([he], "SweptSolid"), [i(Q.pre)], c(Sd.cota, 0), Vd, { mapa: "forro" });
ke.forroIfc = Q.chave;
var le = ie.reduce(function (pe, qe) { return pe + c(qe.e, 0); }, 0);
if (ie.length && Math.abs(le - Ud) <= 5e-4) {
var me = "forro|" + String(Td.id || ge) + "|" + g(le);
if (!gc[me]) gc[me] = xa("IFCMATERIALLAYERSET", [j(ie.map(function (pe) {
return k(xa("IFCMATERIALLAYER", [k(jb(String(pe.material || pe.rotulo || "Camada")).m), g(c(pe.e, 0)), "$", f(String(pe.rotulo || pe.material || "Camada")), "$", "$", "$"]));
})), f(ge), "$"]);
var ne = me + "|AXIS3";
if (!hc[ne]) hc[ne] = { u: xa("IFCMATERIALLAYERSETUSAGE", [k(gc[me]), i("AXIS3"), i("POSITIVE"), g(0), "$"]), elementos: [] };
hc[ne].elementos.push(ke.ent); ke.material = je; ke.camadas = ie.map(function (pe) { return String(pe.material || pe.rotulo); });
} else { if (ie.length) qa.push("forro " + Sd.id + ": as camadas do tipo somam " + g(le) + " m e o forro tem " + g(Ud) + " m — foi com o material único"); Ab(ke, je); }
ub(ke, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", ge]]);
ub(ke, "OrcaPRO_Forro", [["Modo", "IFCLABEL", Sd.modo === "automatico" ? "Automático (pelas paredes)" : "Desenhado (contorno)"], ["Ambiente", "IFCIDENTIFIER", Sd.ambienteId != null ? String(Sd.ambienteId) : null]]);
Bb(ke, d(Sd.servicos).map(function (pe) { return pe.codigo; })); Cb(ke, [["Modelador", "IFCLABEL", "P2"]]);
ke.volume = e(c(Sd.volume, 0)); ke.area = Sd.area;
var oe = Sd.ambienteId != null ? Jc[String(Sd.ambienteId)] : null;
if (oe) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Sd.id), Ha, "$", "$", k(oe.ent), j([k(ke.ent)])]); ke.ambiente = String(Sd.ambienteId); }
}));
var Oc = b("BimRodape", "./bimrodape.js");
if (Oc && Db.rodapeSpecs && !Db.rodapes) { try { Oc.derivar(Db, Fb); } catch (Sd) { qa.push("rodapé: não foi possível derivar os trechos (" + Sd.message + ") — ficou de fora do IFC"); } }
d(Db.rodapes).forEach(ib(function (Sd) {
if (!Sd || Sd.id == null || d(Sd.cantos).length < 3 || !(c(Sd.altura, 0) > 0)) return;
var Td = Za(c(Sd.y0, 0)), Ud = eb(Td.pl, [0, 0, c(Sd.y0, 0) - Td.elevacao], [0, 0, 1], [1, 0, 0]);
var Vd = Sd.cantos.map(function (be) { return [be.x, -be.z]; }), Wd = 0;
for (var Xd = 0; Xd < Vd.length; Xd++) { var Yd = (Xd + 1) % Vd.length; Wd += Vd[Xd][0] * Vd[Yd][1] - Vd[Yd][0] * Vd[Xd][1]; }
if (Wd < 0) Vd.reverse();
var Zd = qb(Mb(Vd, [], "Rodapé", "rodapé " + Sd.id), Ob([0, 0, 0]), c(Sd.altura, 0));
var _d = String(Sd.material || "Rodapé");
kb(Zd, _d);
var $d = zb(Sd.id, "IFCCOVERING", "Rodapé " + Sd.id, "Rodapé " + (Sd.embutido ? "embutido" : "sobreposto"), Ud, rb([Zd], "SweptSolid"), [i("SKIRTINGBOARD")], c(Sd.y0, 0), Td, { mapa: "generico" });
Ab($d, _d);
ub($d, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", "Rodapé"]]);
ub($d, "OrcaPRO_Rodape", [["Altura", "IFCLENGTHMEASURE", Sd.altura], ["Espessura", "IFCLENGTHMEASURE", Sd.espessura], ["Comprimento", "IFCLENGTHMEASURE", Sd.comprimento], ["Volume", "IFCVOLUMEMEASURE", Sd.volume],
["Embutido", "IFCBOOLEAN", !!Sd.embutido], ["Parede", "IFCIDENTIFIER", String(Sd.paredeId)], ["Face", "IFCLABEL", Sd.face === "fora" ? "Fora" : "Dentro"], ["Ambiente", "IFCIDENTIFIER", Sd.ambienteId != null ? String(Sd.ambienteId) : null],
["MaterialIgualAoPiso", "IFCBOOLEAN", Sd.materialModo === "piso"]]);
wb($d, "Qto_CoveringBaseQuantities", [["Length", "L", Sd.comprimento], ["Width", "L", Sd.espessura], ["NetArea", "A", Sd.area]]);
Cb($d, [["Modelador", "IFCLABEL", "Rodapé"]]);
$d.volume = e(c(Sd.volume, 0)); $d.area = Sd.area; $d.comprimento = Sd.comprimento;
var ae = Sd.ambienteId != null ? Jc[String(Sd.ambienteId)] : null;
if (ae) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Sd.id), Ha, "$", "$", k(ae.ent), j([k($d.ent)])]); $d.ambiente = String(Sd.ambienteId); }
}));
var Pc = b("BimRevestCena", "./bimrevestcena.js"), Qc = b("BimRevest", "./bimrevest.js"), Rc = [], Sc = {}, Tc = {};
if (Pc && Qc && Pc.formasDe) {
try { Rc = Pc.trechos(Db, Fb, { ralos: ja && ja.furosDosRalos ? ja.furosDosRalos(Db, Eb) : [] }); } catch (Sd) { qa.push("revestimentos: não foi possível montar as áreas (" + Sd.message + ") — ficaram de fora do IFC"); }
d(Db.caixas).forEach(function (Sd) { if (Sd && Sd.id != null) Tc[Sd.id] = c(Sd.cy, 0) - c(Sd.altura, 0) / 2; });
}
Rc.forEach(function (Sd) {
if (Sd.liso || !Sd.M) return; if (Sd.arco) { Sc[Sd.id] = 1; return; }
var Td = c(Qc.receita(Sd.rev).esp, 0), Ud = Pc.formasDe(Sd); if (!(Td > 0) || !Ud.length) return;
var Vd = c(Sd.M.ry, 0), Wd = c(Sd.M.rx, 0), Xd = Sd.ambiente ? Sd.M.y : c(Tc[Sd.id], Sd.M.y), Yd = Za(Xd), Zd = "rev:" + Sd.id + ":" + Sd.face + ":" + (Sd.camada || "0") + (Sd.n ? ":" + Sd.n : "");
var _d = [Math.cos(Wd) * Math.sin(Vd), -Math.cos(Wd) * Math.cos(Vd), -Math.sin(Wd)], $d = [Math.cos(Vd), Math.sin(Vd), 0], ae = eb(Yd.pl, [Sd.M.x, -Sd.M.z, Sd.M.y - Yd.elevacao], _d, $d), be = String(Sd.material || "Revestimento"), ce = 0;
var de = Ud.map(function (ge) { var he = qb(Mb(ge.p, ge.furos, "Revestimento", "revestimento " + be + " em " + Sd.id), Ob([0, 0, 0]), Td); kb(he, be); [ge.p].concat(ge.furos).forEach(function (ie, je) { var ke = 0; ie.forEach(function (le, me) { var ne = ie[(me + 1) % ie.length]; ke += le[0] * ne[1] - ne[0] * le[1]; }); ce += (je ? -1 : 1) * Math.abs(ke) / 2; }); return he; });
var ee = zb(Zd, "IFCCOVERING", be + " em " + Sd.id, be, ae, rb(de, "SweptSolid"), [i(Sd.ambiente ? (Sd.face === "topo" ? "FLOORING" : "CEILING") : "CLADDING")], Xd, Yd, { mapa: "generico" });
Ab(ee, be); ub(ee, "Pset_CoveringCommon", [["Reference", "IFCIDENTIFIER", be]]);
ub(ee, "OrcaPRO_Revestimento", [["Material", "IFCLABEL", be], ["Espessura", "IFCLENGTHMEASURE", Td], ["Peca", "IFCIDENTIFIER", Sd.ambiente ? null : String(Sd.id)], ["Face", "IFCLABEL", Sd.ambiente ? null : (Sd.face === "fora" ? "Fora" : Sd.face === "dentro" ? "Dentro" : String(Sd.face))], ["Ambiente", "IFCIDENTIFIER", Sd.ambiente ? String(Sd.ambiente) : null]]);
wb(ee, "Qto_CoveringBaseQuantities", [["Width", "L", Td], ["NetArea", "A", ce]]); Cb(ee, [["Modelador", "IFCLABEL", "Revestimento"]]); ee.area = e(ce); ee.volume = e(ce * Td);
var fe = Sd.ambiente ? Jc[String(Sd.ambiente)] : null; if (fe) { xa("IFCRELCOVERSSPACES", [za("cobre:" + Zd), Ha, "$", "$", k(fe.ent), j([k(ee.ent)])]); ee.ambiente = String(Sd.ambiente); }
});
Object.keys(Sc).forEach(function (Sd) { qa.push("revestimento da parede curva " + Sd + ": ficou de fora do IFC (a parede vai sem ele)"); });
var Uc = Db.terreno, Vc = [];
var Wc = function (Sd) { Ya.forEach(function (Td) { var Ud = Td.contidos.indexOf(Sd.ent); if (Ud >= 0) Td.contidos.splice(Ud, 1); }); Vc.push(Sd.ent); };
if (Uc) {
var Xc = b("BimTerreno", "./bimterreno.js");
var Yc = function (Sd) { Ya.forEach(function (Td) { var Ud = Td.contidos.indexOf(Sd.ent); if (Ud >= 0) Td.contidos.splice(Ud, 1); }); Vc.push(Sd.ent); };
var Zc = {};
d(Uc.subregioes).forEach(function (Sd) { if (Sd && Sd.ok && Sd.topoHost != null) (Zc[Sd.topoHost] = Zc[Sd.topoHost] || []).push(Sd); });
d(Uc.topos).forEach(function (Sd) {
if (!Sd || Sd.id == null) return;
var Td = Sd.ok && Xc && Xc.superficieDe ? Xc.superficieDe(Db, Sd.id) : null;
if (!Td || !Td.ok || d(Td.borda).length < 3) { qa.push("sólido topográfico " + Sd.id + ": " + ((Sd.avisos || [])[0] || "sem superfície") + " — ficou de fora do IFC"); return; }
var Ud = Td.P.map(function (he) { return [he[0], -he[1], he[2]]; }), Vd = Number(Sd.cotaFundo), Wd = [];
Td.T.forEach(function (he) {
var ie = Ud[he[0]], je = Ud[he[1]], ke = Ud[he[2]], le = (je[0] - ie[0]) * (ke[1] - ie[1]) - (je[1] - ie[1]) * (ke[0] - ie[0]);
Wd.push(le > 0 ? [ie, je, ke] : [ie, ke, je]);
});
var Xd = Td.borda.map(function (he) { return Ud[he]; }), Yd = 0;
for (var Zd = 0; Zd < Xd.length; Zd++) { var _d = Xd[Zd], $d = Xd[(Zd + 1) % Xd.length]; Yd += _d[0] * $d[1] - $d[0] * _d[1]; }
if (Yd < 0) Xd.reverse();
var ae = Xd.map(function (he) { return [he[0], he[1], Vd]; });
for (var be = 0; be < Xd.length; be++) { var ce = (be + 1) % Xd.length; Wd.push([Xd[be], ae[be], ae[ce], Xd[ce]]); }
Wd.push(ae.slice().reverse());
var de = Pb(Wd);
if (!de) { qa.push("sólido topográfico " + Sd.id + ": o sólido não fechou — ficou de fora do IFC"); return; }
var ee = String(Sd.material || "Terra");
kb(de, ee, 0x8a6d46);
var fe = zb(Sd.id, "IFCGEOGRAPHICELEMENT", String(Sd.nome || "Sólido topográfico " + Sd.id), "Sólido topográfico", eb(Ua, [0, 0, 0]), rb([de], "Brep"), [i("TERRAIN")], 0, Ya[0], { mapa: "topossolido" });
Yc(fe); Ab(fe, ee);
ub(fe, "OrcaPRO_Terreno", [["Origem", "IFCLABEL", Sd.origem === "dxf" ? "Curvas de nível (DXF)" : (Sd.origem === "csv" ? "Pontos (CSV)" : "Pontos")], ["Pontos", "IFCINTEGER", Sd.nPontos], ["Triangulos", "IFCINTEGER", Sd.nTriangulos], ["CotaFundo", "IFCLENGTHMEASURE", Vd]]);
var ge = Zc[String(Sd.id)];
if (ge) ub(fe, "OrcaPRO_Subregioes", ge.map(function (he) { return [String(he.material || "Sub-região") + " (" + he.id + ")", "IFCAREAMEASURE", he.areaSuperficie]; }));
Bb(fe, d(Sd.servicos).map(function (he) { return he.codigo; })); Cb(fe, [["Modelador", "IFCLABEL", "P11"]]);
fe.volume = Sd.volume; fe.areaProjetada = Sd.areaProjetada;
});
d(Uc.plataformas).forEach(function (Sd) {
if (!Sd || Sd.id == null) return;
if (!Sd.ok || d(Sd.contorno).length < 3) { qa.push("plataforma " + Sd.id + ": " + ((Sd.avisos || [])[0] || "sem contorno") + " — ficou de fora do IFC"); return; }
var Td = Sd.contorno.map(function (Xd) { return [Xd.x, -Xd.z]; }), Ud = 0.05;
var Vd = qb(Mb(Td, [], "Plataforma", "plataforma " + Sd.id), Ob([0, 0, Number(Sd.cota) - Ud]), Ud);
kb(Vd, "Plataforma (terraplenagem)", 0xb59a6a);
var Wd = zb(Sd.id, "IFCGEOGRAPHICELEMENT", String(Sd.nome || "Plataforma " + Sd.id), "Plataforma", eb(Ua, [0, 0, 0]), rb([Vd], "SweptSolid"), [i("USERDEFINED")], 0, Ya[0], { mapa: "plataforma" });
Yc(Wd); Ab(Wd, "Plataforma (terraplenagem)");
if (Sd.solo && Sd.solo.furo) ub(Wd, "OrcaPRO_Terraplenagem", [["FuroSondagem", "IFCIDENTIFIER", String(Sd.solo.furo.id)]]);
Bb(Wd, d(Sd.servicos).map(function (Xd) { return Xd.codigo; })); Cb(Wd, [["Modelador", "IFCLABEL", "P11"]]);
Wd.corte = Sd.corte; Wd.aterro = Sd.aterro;
});
d(Uc.componentes).forEach(function (Sd) {
if (!Sd || Sd.id == null) return;
var Td = (Xc && Xc.TIPOS_COMP && Xc.TIPOS_COMP[Sd.tipoComp]) || { raio: 0.5 }, Ud = Number(Sd.alturaEf) || 1, Vd = Math.max(0.05, Math.min(Number(Td.raio) || 0.5, 3));
var Wd = qb(Nb(Vd), Ob([0, 0, 0]), Ud);
var Xd = zb(Sd.id, "IFCBUILDINGELEMENTPROXY", String(Sd.rotulo || "Componente de terreno"), String(Sd.rotulo || "Componente de terreno"), eb(Ua, r([Number(Sd.x) || 0, Number(Sd.y) || 0, Number(Sd.z) || 0])), rb([Wd], "SweptSolid"), [i("NOTDEFINED")], 0, Ya[0], { mapa: "generico" });
Yc(Xd); Ab(Xd, Sd.tipoComp === "arvore" || Sd.tipoComp === "arbusto" ? "Vegetação" : "Componente de terreno");
Bb(Xd, d(Sd.servicos).map(function (Yd) { return Yd.codigo; })); Cb(Xd, [["Modelador", "IFCLABEL", "P11"]]);
});
var _c = d(Uc.divisas).filter(function (Sd) { return Sd && Sd.ok; }), $c = Uc.implantacao;
if (_c.length) {
var ad = { ent: Va, chave: "site", entidade: "IFCSITE" };
var bd = _c.reduce(function (Sd, Td) { return Sd + Number(Td.area || 0); }, 0), cd = _c.reduce(function (Sd, Td) { return Sd + Number(Td.perimetro || 0); }, 0);
wb(ad, "Qto_SiteBaseQuantities", [["GrossArea", "A", bd], ["GrossPerimeter", "L", cd]]);
ub(ad, "Pset_SiteCommon", [["TotalArea", "IFCAREAMEASURE", bd]]);
ub(ad, "OrcaPRO_Divisa", _c.map(function (Sd) { return ["Divisa " + Sd.id, "IFCLABEL", d(Sd.segmentos).map(function (Td) { return Td.de + "-" + Td.para + " " + Td.rumo + " " + g(Td.distancia) + " m"; }).join("; ")]; }));
yb(ad, "site", true);
}
if ($c) {
var dd = function (Sd) {
var Td = Sd < 0 ? -1 : 1, Ud = Math.abs(Sd), Vd = Math.floor(Ud), Wd = (Ud - Vd) * 60, Xd = Math.floor(Wd), Yd = (Wd - Xd) * 60, Zd = Math.floor(Yd), _d = Math.round((Yd - Zd) * 1e6);
if (_d >= 1e6) { _d -= 1e6; Zd++; } if (Zd >= 60) { Zd -= 60; Xd++; } if (Xd >= 60) { Xd -= 60; Vd++; }
return "(" + [Vd, Xd, Zd, _d].map(function ($d) { return String(Td * $d); }).join(",") + ")";
};
var ed = isFinite(Number($c.lat)) && $c.lat != null, fd = isFinite(Number($c.lon)) && $c.lon != null;
oa[Va - 1] = "#" + Va + "=IFCSITE(" + [za("site"), Ha, f(ga.terreno || "Terreno"), "$", "$", k(Ua), "$", $c.local ? f(String($c.local)) : "$", i("ELEMENT"),
ed ? dd(Number($c.lat)) : "$", fd ? dd(Number($c.lon)) : "$", isFinite(Number($c.elevacao)) && $c.elevacao != null ? g(Number($c.elevacao)) : "$", "$", "$"].join(",") + ");";
var gd = Number($c.anguloNorte) || 0;
if (ha && ed && fd) id(Number($c.lat), Number($c.lon), Number($c.elevacao) || 0, gd);
if (gd) {
var hd = xa("IFCDIRECTION", [j([g(-Math.sin(gd * Math.PI / 180)), g(Math.cos(gd * Math.PI / 180))])]);
oa[Oa - 1] = "#" + Oa + "=IFCGEOMETRICREPRESENTATIONCONTEXT(" + ["$", f("Model"), "3", "1.E-05", k(Ma), k(hd)].join(",") + ");";
}
}
}
function id(Sd, Td, Ud, Vd) {
var Wd = b("IcarGeo", "./icargeo.js");
if (!Wd || !Wd.utm || Math.abs(Sd) > 84 || Math.abs(Td) > 180) { qa.push("georreferenciamento: a implantação está fora da faixa do UTM (ou o conversor não carregou) — o IFC saiu só com latitude e longitude no terreno"); return; }
var Xd = Wd.utm(Sd, Td), Yd = Wd.utm(Sd + 0.0005, Td, Xd.fuso), Zd = Yd.e - Xd.e, _d = Yd.n - Xd.n, $d = Math.sqrt(Zd * Zd + _d * _d);
Zd /= $d; _d /= $d;
var ae = Sd > -34.5 && Sd < 6 && Td > -74.5 && Td < -28, be = ae && (Xd.sul ? Xd.fuso >= 18 && Xd.fuso <= 25 : Xd.fuso >= 17 && Xd.fuso <= 22);
var ce = be ? (Xd.sul ? 31960 : 31954) + Xd.fuso : (Xd.sul ? 32700 : 32600) + Xd.fuso, de = be ? "SIRGAS 2000" : "WGS 84", ee = Xd.fuso + (Xd.sul ? "S" : "N");
var fe = xa("IFCPROJECTEDCRS", [f("EPSG:" + ce), f(de + " / UTM " + ee), f(de), "$", f("UTM"), f(ee), k(Ra[0])]);
var ge = Vd * Math.PI / 180, he = Math.cos(ge) * _d - Math.sin(ge) * Zd, ie = -Math.cos(ge) * Zd - Math.sin(ge) * _d;
xa("IFCMAPCONVERSION", [k(Oa), k(fe), g(Xd.e), g(Xd.n), g(Ud), g(he), g(ie), "$"]);
ia = { epsg: ce, datum: de, fuso: ee, leste: Xd.e, norte: Xd.n, cota: Ud };
}
var jd = d(Db.cercas).some(function (Sd) { return Sd && Sd.ok; }) ? b("InfCerca", "./infcerca.js") : null;
[["contencoes", "seção(ões) de contenção ou talude"], ["pontes", "ponte(s)"], ["bueiros", "bueiro(s)"]].forEach(function (Sd) {
var Td = d(Db[Sd[0]]).length; if (Td) qa.push(Td + " " + Sd[1] + " do desenho ficaram de fora do IFC (ainda sem exportação)");
});
if (d(Db.cercas).length && !jd) qa.push("cerca: o motor js/infcerca.js não carregou — " + d(Db.cercas).length + " cerca(s) ficaram de fora do IFC");
if (jd) d(Db.cercas).forEach(function (Sd) {
if (!Sd || !Sd.ok || !Sd._g || !d(Sd._g.postes).length) { if (Sd && !Sd.ok) qa.push("cerca " + Sd.id + ": não pôde ser calculada — ficou de fora do IFC"); return; }
var Td = Sd.params || {}, Ud = jd.instancias(Sd), Vd = eb(Ua, [0, 0, 0]), Wd = [], Xd = [], Yd, Zd;
d(Sd._g.arame).forEach(function (ce) {
var de = ce.seg || [], ee = [];
for (Zd = 0; Zd + 5 < de.length; Zd += 6) { if (!ee.length) ee.push(r([de[Zd], de[Zd + 1], de[Zd + 2]])); ee.push(r([de[Zd + 3], de[Zd + 4], de[Zd + 5]])); }
var fe = [ee[0]];
for (Zd = 1; Zd + 1 < ee.length; Zd++) {
var ge = fe[fe.length - 1], he = ee[Zd], ie = ee[Zd + 1], je = ie[0] - ge[0], ke = ie[1] - ge[1], le = ie[2] - ge[2], me = he[0] - ge[0], ne = he[1] - ge[1], oe = he[2] - ge[2];
var pe = je * je + ke * ke + le * le, qe = pe > 0 ? Math.max(0, Math.min(1, (me * je + ne * ke + oe * le) / pe)) : 0, re = me - qe * je, se = ne - qe * ke, te = oe - qe * le;
if (Math.sqrt(re * re + se * se + te * te) >= 0.0005) fe.push(he);
}
if (ee.length > 1) fe.push(ee[ee.length - 1]);
ee = fe;
if (ee.length < 2) return;
var ue = xa("IFCPOLYLINE", [j(ee.map(function (we) { return k(cb(we)); }))]), ve = xa("IFCSWEPTDISKSOLID", [k(ue), g(0.00125), "$", "$", "$"]);
kb(ve, "Arame farpado", 0x8c9399); Xd.push(ve);
});
var _d = String(Sd.nome || "Cerca"), $d = zb(Sd.id, "IFCBUILDINGELEMENTPROXY", _d, Sd.rotuloPlanta || "Cerca de arame farpado", Vd, Xd.length ? rb(Xd, "AdvancedSweptSolid") : null, [i("NOTDEFINED")], 0, Ya[0], { mapa: "generico" });
Wc($d); Ab($d, "Arame farpado");
var ae = jd.medidas(Sd);
ub($d, "OrcaPRO_Cerca", [["Tipo", "IFCLABEL", "Cerca rural de arame farpado e mourão de eucalipto roliço"], ["ValoresIniciais", "IFCLABEL", Sd.padrao || null],
["EspacamentoM", "IFCLENGTHMEASURE", Td.espacamento], ["ComprimentoMouraoM", "IFCLENGTHMEASURE", Td.comprimento], ["EnterradoM", "IFCLENGTHMEASURE", Td.enterrado], ["DiametroMouraoM", "IFCLENGTHMEASURE", Td.diametro],
["DiametroEsticadorM", "IFCLENGTHMEASURE", Td.esticDiametro], ["EsticadorACadaM", "IFCLENGTHMEASURE", Td.esticCadaM], ["Escora", "IFCBOOLEAN", !!Td.escora],
["Fiadas", "IFCINTEGER", Td.fiadas], ["FiadaBaixoM", "IFCLENGTHMEASURE", Td.fiadaBaixo], ["FiadaTopoM", "IFCLENGTHMEASURE", Td.fiadaTopo], ["AlturaLivreM", "IFCLENGTHMEASURE", Sd.alturaLivre],
["AlturasDasFiadasM", "IFCLABEL", d(Sd.alturas).join("; ")], ["PerdaArame", "IFCRATIOMEASURE", Td.perdaArame], ["GrampoPorMouraoEFiada", "IFCINTEGER", Td.grampos],
["FechadaSobreDivisa", "IFCBOOLEAN", !!Sd.fechada], ["Terreno", "IFCLABEL", Sd.fonteTerreno || null], ["MouroesForaDoTerreno", "IFCINTEGER", Sd.mouroesForaDoTerreno || 0],
["Mouroes", "IFCINTEGER", Sd.nMouroes], ["Esticadores", "IFCINTEGER", Sd.nEsticadores], ["Escoras", "IFCINTEGER", Sd.nEscoras || 0], ["ComprimentoPlantaM", "IFCLENGTHMEASURE", Sd.comprimentoPlanta],
["ComprimentoRealM", "IFCLENGTHMEASURE", Sd.comprimentoReal], ["ArameBaseM", "IFCLENGTHMEASURE", Sd.arameBase], ["ArameComPerdaM", "IFCLENGTHMEASURE", Sd.arame], ["GramposEstimados", "IFCINTEGER", Sd.grampos],
["VolumeMadeiraM3", "IFCVOLUMEMEASURE", Sd.volumeMadeira], ["Observacao", "IFCTEXT", "Os valores iniciais são o padrão do projetista (RA), editáveis; nada aqui cita norma. O fio é desenhado com Ø 2,5 mm só para a visualização; o volume de madeira está nas peças (IfcMember), não neste conjunto."]]
.concat(d(Sd.avisos).map(function (ce, de) { return ["Aviso" + (de + 1), "IFCTEXT", ce]; })));
wb($d, "Qto_BuildingElementProxyQuantities", [["Length", "L", Sd.comprimentoReal]]);
Cb($d, [["Modelador", "IFCLABEL", "Infra"]]);
$d.comprimento = ae.comprimento;
function be(ce, de, ee, fe, ge, he, ie, je, ke, le) {
var me = qb(Nb(je / 2), le || Ob([0, 0, 0]), ie);
kb(me, "Eucalipto roliço", 0xa28060);
var ne = zb(Sd.id + ":" + ce, "IFCMEMBER", de, ee, le ? Vd : eb(Vd, ke), rb([me], "SweptSolid"), [i(ge)], 0, Ya[0], { parte: Sd.id, mapa: "membroCerca" });
Ab(ne, "Eucalipto roliço");
var oe = Math.PI * je * je / 4;
wb(ne, "Qto_MemberBaseQuantities", [["Length", "L", ie], ["CrossSectionArea", "A", oe], ["NetVolume", "V", oe * ie]]);
ub(ne, "OrcaPRO_PecaCerca", [["Papel", "IFCLABEL", he], ["DiametroM", "IFCLENGTHMEASURE", je], ["ComprimentoM", "IFCLENGTHMEASURE", ie], ["EnterradoM", "IFCLENGTHMEASURE", he === "Escora" ? null : Td.enterrado],
["Cerca", "IFCIDENTIFIER", String(Sd.id)], ["Observacao", "IFCTEXT", "Peça da cerca, parte do conjunto: o volume NÃO se soma ao do conjunto"]]);
ne.volume = e(oe * ie); ne.comprimento = e(ie); Wd.push(ne.ent);
return ne;
}
Ud.comuns.concat(Ud.esticadores).forEach(function (ce) {
var de = Ud.esticadores.indexOf(ce) >= 0;
be("m" + ce.i, (de ? "Mourão esticador " : "Mourão ") + (ce.i + 1) + " da cerca " + _d, de ? "Mourão esticador de eucalipto" : "Mourão de eucalipto", ce, "POST", de ? "Mourão esticador" : "Mourão comum", ce.h, ce.d, r([ce.x, ce.yc - ce.h / 2, ce.z]));
});
d(Ud.escoras).forEach(function (ce, de) {
var ee = [ce.x + ce.dx * ce.comp / 2, ce.y + ce.dy * ce.comp / 2, ce.z + ce.dz * ce.comp / 2];
be("e" + de, "Escora " + (de + 1) + " da cerca " + _d, "Escora de eucalipto", ce, "BRACE", "Escora", ce.comp, ce.d, null, Ob(r(ee), r([-ce.dx, -ce.dy, -ce.dz])));
});
if (Wd.length) xa("IFCRELAGGREGATES", [za("rel:cerca:" + Sd.id), Ha, "$", "$", k($d.ent), j(Wd.map(k))]);
$d.partesCerca = Wd.length;
});
var kd = d(Db.telhados).length + d(Db.bordas).length + d(Db.fundacoes).length + d(Db.platibandas).filter(function (Sd) { return Sd && Sd.ok; }).length, ld = kd ? b("IfcP3", "./ifcp3.js") : null;
if (kd && ld && ld.escrever) ld.escrever({ w: xa, ref: k, S: f, E: i, L: j, R: g, G: za, OH: Ha, dep: b, peca: zb, placement: eb, pos3: Ob, extrudado: qb, perfilPoli: Mb,
circulo: Nb, retangulo: ob, forma: rb, brepFaces: Pb, pintar: kb, ligarMaterial: Ab, ligarCodigos: Bb, origemPset: Cb,
pset: ub, qto: wb, nivelDaPeca: _a, avisos: qa }, Db);
else if (kd) qa.push("telhado/borda/fundação: o escritor js/ifcp3.js não carregou — " + kd + " peça(s) ficaram de fora do IFC");
var md = null;
var nd = d(Db.eixos).filter(function (Sd) { return Sd && [Sd.x0, Sd.z0, Sd.x1, Sd.z1].every(function (Td) { return isFinite(Number(Td)); }); });
if (nd.length) {
var od = Za(0), pd = eb(od.pl, [0, 0, 0]), qd = [], rd = [], sd = [], td = true, ud = [], vd = [];
nd.forEach(function (Sd) {
var Td = [Number(Sd.x0), -Number(Sd.z0)], Ud = [Number(Sd.x1), -Number(Sd.z1)];
var Vd = xa("IFCPOLYLINE", [j([k(Kb(Td)), k(Kb(Ud))])]); sd.push(Vd);
var Wd = xa("IFCGRIDAXIS", [f(Sd.nome || "?"), k(Vd), ".T."]);
if (Math.abs(Ud[0] - Td[0]) >= Math.abs(Ud[1] - Td[1])) { qd.push(Wd); ud.push(String(Sd.nome)); } else { rd.push(Wd); vd.push(String(Sd.nome)); }
if (Math.abs(Ud[0] - Td[0]) > 1e-6 && Math.abs(Ud[1] - Td[1]) > 1e-6) td = false;
});
if (!qd.length || !rd.length) {
qa.push("eixos: só há eixos numa direção (" + (qd.length ? "letras" : "números") + ") — o IFC4 pede eixos U e V; a outra lista repete o 1º eixo (o Revit cria um eixo só)");
if (ha) (qd.length ? rd : qd).push(xa("IFCGRIDAXIS", [f(qd.length ? ud[0] : vd[0]), k(sd[0]), ".T."]));
else { if (!qd.length) qd.push(rd[0]); else rd.push(qd[0]); }
}
var wd = xa("IFCGEOMETRICREPRESENTATIONSUBCONTEXT", [f("FootPrint"), f("Model"), "*", "*", "*", "*", k(Oa), "$", i("PLAN_VIEW"), "$"]);
var xd = xa("IFCSHAPEREPRESENTATION", [k(wd), f("FootPrint"), f("GeometricCurveSet"), j([k(xa("IFCGEOMETRICCURVESET", [j(sd.map(k))]))])]);
var yd = xa("IFCGRID", [za("el:eixos"), Ha, f("Eixos"), "$", f("Grade de eixos do OrçaPRO"), k(pd), k(xa("IFCPRODUCTDEFINITIONSHAPE", ["$", "$", j([k(xd)])])),
j(qd.map(k)), j(rd.map(k)), "$", i(td && qd.length && rd.length ? "RECTANGULAR" : "IRREGULAR")]);
od.contidos.push(yd);
ra.IFCGRID = (ra.IFCGRID || 0) + 1;
md = { guid: p(ya + "|el:eixos"), nivel: od.nome, u: ud, v: vd, mapa: "eixos", revit: R.eixos.revit };
}
var zd = [], Ad = Db.instalacoes || {}, Bd = null;
if (d(Ad.trechos).length || d(Ad.pecas).length || d(Ad.acessorios).length) {
if (!ma || !ma.rede) qa.push("instalações: o motor js/biminst.js não carregou — " + d(Ad.trechos).length + " trecho(s) e " + d(Ad.pecas).length + " peça(s) ficaram de fora");
else Cd();
}
function Cd() {
var Sd = ma.rede(Db, Eb), Td = {}, Ud = {}, Vd = [];
try { ma.servicosOrc(Db, Eb).forEach(function (ye) { if (ye && ye.codigo && Td[ye.id] == null) Td[ye.id] = String(ye.codigo); }); }
catch (ye) { qa.push("instalações: a tabela SINAPI não respondeu (" + (ye && ye.message) + ") — tubos e peças foram sem código"); }
function Wd(ye, ze) { if (!Ud[ye]) { Ud[ye] = []; Vd.push(ye); } Ud[ye].push(ze.ent); ze.sistema = ye; }
function Xd(ye, ze, Ae, Be) {
var Ce = ma.SISTEMAS[ze] || {}, De = ma.MATERIAIS[Ae];
ub(ye, "OrcaPRO_Instalacao", [["Sistema", "IFCLABEL", Ce.nome], ["SistemaCodigo", "IFCIDENTIFIER", ze], ["Material", "IFCLABEL", De ? De.nome : Ae], ["Norma", "IFCLABEL", De ? De.norma : null]].concat(Be || []));
}
var Yd = {}; Sd.trechos.forEach(function (ye) { Yd[ye.id] = ye; });
var Zd = {}, _d = {}, $d = {}, ae = {};
var be = ga.semFormaConexao ? null : b("HidGeo", "./biminstgeo.js"), ce = {}, de = {}, ee = {};
var fe = ga.lodConexao || ((Sd.trechos.length + Sd.conexoes.length) > 700 ? "longe" : "perto");
if (be && be.no) {
var ge = {}, he = [];
Sd.conexoes.forEach(function (ye) { var ze = ye.x + "," + ye.y + "," + ye.z + "|" + ye.sistema; if (!ge[ze]) { ge[ze] = []; he.push(ze); } ge[ze].push(ye); });
he.forEach(function (ye) {
var ze = ge[ye], Ae = ma.MATERIAIS[ze[0].material] || {}, Be = null;
if (Ae.secao) return;
try { Be = be.no(ze, Yd, { lod: fe, tol: ma.TOL }); } catch (Ee) { Be = null; }
if (!Be) return;
Be.pecas.forEach(function (Ee) { ce[Ee.id] = Ee; });
var Ce = {}, De = true;
try {
ze.forEach(function (Ee) {
var Fe = ma.SISTEMAS[Ee.sistema] || {}, Ge = ma.MATERIAIS[Ee.material] || {};
var He = ce[Ee.id] ? ie(ce[Ee.id], [c(Ee.x, 0), c(Ee.y, 0), c(Ee.z, 0)], Ge.nome || Ee.material, parseInt(String(Fe.cor).slice(1), 16)) : [];
if (He.length) Ce[Ee.id] = He; else De = false;
});
} catch (Ee) { De = false; qa.push("conexão " + ze.map(function (Fe) { return Fe.id; }).join("+") + ": a forma de catálogo não pôde ser montada (" + (Ee && Ee.message) + ") — foi no formato simplificado"); }
if (De) Object.keys(Ce).forEach(function (Ee) { ee[Ee] = Ce[Ee]; });
if (De) Object.keys(Be.recuos || {}).forEach(function (Ee) { de[Ee] = Math.max(de[Ee] || 0, Be.recuos[Ee]); });
});
}
Sd.trechos.forEach(function (ye) {
var ze = ma.SISTEMAS[ye.sistema], Ae = ma.MATERIAIS[ye.material] || {}, Be = ze.grupo, Ce = Ae.secao === "retangular";
var De = Be === "eletrica" ? "eletroduto" : (Be === "bandeja" ? "bandeja" : (Be === "ar" ? (Ae.flexivel ? "dutoFlexivel" : "duto") : (Ae.flexivel ? "tuboFlexivel" : "tubo")));
var Ee = R[De].ifc, Fe = R[De].tipo || "RIGIDSEGMENT";
var Ge = [ye.p1.x, ye.p1.y, ye.p1.z], He = [ye.p2.x, ye.p2.y, ye.p2.z], Ie = Za(Math.min(Ge[1], He[1]));
var Je = x(s(He, Ge)), Ke = Math.abs(Je[1]) > 0.99 ? [1, 0, 0] : x(w([0, 1, 0], Je)), Le = z(s(He, Ge));
var Me = eb(Ie.pl, $a(Ge, Ie), r(Je), r(Ke));
var Ne = Math.max(c(ye.dn, 0) / 2000, 0.008);
var Oe = Ce ? 0 : Math.max(0, de[ye.id + ":0"] || 0), Pe = Ce ? 0 : Math.max(0, de[ye.id + ":1"] || 0);
if (Oe + Pe > Le - 0.002) { var Qe = Math.max(0, (Le - 0.002) / Math.max(1e-9, Oe + Pe)); Oe *= Qe; Pe *= Qe; }
var Re = Le - Oe - Pe;
var Se = qb(Ce ? ob(ye.larg, ye.alt) : Nb(Ne), Ob([0, 0, Oe]), Re);
var Te = Ae.nome || ye.material; kb(Se, Te, parseInt(String(ze.cor).slice(1), 16));
var Ue = Ce ? Math.round(ye.larg * 100) + "×" + Math.round(ye.alt * 100) + " cm" : "DN " + ye.dn;
var Ve = zb(ye.id, Ee, ze.nome + " · " + Ue + " (" + ye.id + ")", Te + " " + Ue, Me, rb([Se], "SweptSolid"), [i(Fe)], Math.min(Ge[1], He[1]), Ie, { mapa: De });
Ab(Ve, Te);
if (De === "eletroduto") Tb(Ee, Te + " " + Ue, Fe, Ve);
if (De === "bandeja") Tb(Ee, Te + " " + Ue, Fe, Ve);
Zd[ye.id] = { el: Ve, pl: Me, L: Le, t: ye };
var We = ma.quantidadeTrecho(ye), Xe = Ce ? ye.larg * ye.alt : Math.PI * Ne * Ne, Ye = Ce ? 2 * (ye.larg + ye.alt) : 2 * Math.PI * Ne;
var Ze = Ee === "IFCPIPESEGMENT" ? "Qto_PipeSegmentBaseQuantities" : (Ee === "IFCDUCTSEGMENT" ? "Qto_DuctSegmentBaseQuantities" : "Qto_CableCarrierSegmentBaseQuantities");
wb(Ve, Ze, [["Length", "L", ye.comprimento], ["GrossCrossSectionArea", "A", Xe], ["OuterSurfaceArea", "A", Ce ? We.quantidade : Ye * ye.comprimento]]);
Xd(Ve, ye.sistema, ye.material, [["DN", "IFCLABEL", Ce ? null : String(ye.dn)], ["Largura", "IFCPOSITIVELENGTHMEASURE", Ce ? ye.larg : null], ["Altura", "IFCPOSITIVELENGTHMEASURE", Ce ? ye.alt : null],
["Aplicacao", "IFCLABEL", ye.aplicacao], ["Inclinacao", "IFCREAL", ye.inclinacao], ["Desnivel", "IFCLENGTHMEASURE", ye.desnivel], ["ComprimentoPlanta", "IFCLENGTHMEASURE", ye.comprimentoH],
["PN", "IFCLABEL", ye.pn], ["Classe", "IFCLABEL", ye.classe], ["Isolamento", "IFCLABEL", ye.iso], ["Bitola", "IFCLABEL", ye.bitola]]);
if (!Ce) ub(Ve, Ee === "IFCPIPESEGMENT" ? "Pset_PipeSegmentTypeCommon" : (Ee === "IFCDUCTSEGMENT" ? "Pset_DuctSegmentTypeCommon" : "Pset_CableCarrierSegmentTypeConduitSegment"), [["NominalDiameter", "IFCPOSITIVELENGTHMEASURE", ye.dn / 1000]]);
if (Ee === "IFCPIPESEGMENT" && ye.inclinacao > 0) ub(Ve, "Pset_PipeSegmentOccurrence", [["Gradient", "IFCPOSITIVERATIOMEASURE", ye.inclinacao / 100]]);
ub(Ve, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", We.unidade], ["Quantidade", "IFCREAL", We.quantidade], ["CodigoOrcamento", "IFCIDENTIFIER", Td[ye.id] || null]]);
if (Td[ye.id]) Bb(Ve, [Td[ye.id]], "SINAPI");
Cb(Ve, [["Modelador", "IFCLABEL", "B5"]]);
Ve.comprimento = ye.comprimento; Ve.inclinacao = ye.inclinacao; Ve.volumeGeometria = e(Xe * Re);
Wd(ye.sistema, Ve);
});
function ie(ye, ze, Ae, Be) {
var Ce = [];
d(ye.partes).forEach(function (De) {
var Ee = De && De.malha; if (!Ee || !Ee.pos || !Ee.idx) return;
if (De.decal || De.papel === "marca") return;
var Fe = d(Ee.cascas).length ? Ee.cascas : [[0, Ee.idx.length]];
var Ge = be.aparencia ? be.aparencia(null, null, De.papel) : null, He = De.papel && De.papel !== "corpo" && Ge && Ge.chave === De.papel;
Fe.forEach(function (Ie) {
var Je = [], Ke = [], Le = {}, Me;
for (Me = Ie[0]; Me < Ie[1]; Me++) {
var Ne = Ee.idx[Me], Oe = Ee.pos[3 * Ne] - ze[0], Pe = Ee.pos[3 * Ne + 1] - ze[1], Qe = Ee.pos[3 * Ne + 2] - ze[2];
var Re = Math.round(Oe * 1e7) + "," + Math.round(Pe * 1e7) + "," + Math.round(Qe * 1e7);
if (Le[Re] == null) { Le[Re] = Je.length / 3; Je.push(Oe * 1000, Pe * 1000, Qe * 1000); }
Ke.push(Le[Re]);
}
var Se = [];
for (Me = 0; Me < Ke.length; Me += 3) if (Ke[Me] !== Ke[Me + 1] && Ke[Me + 1] !== Ke[Me + 2] && Ke[Me] !== Ke[Me + 2]) Se.push(Ke[Me], Ke[Me + 1], Ke[Me + 2]);
if (Se.length < 12) return;
var Te = Gc({ v: Je, f: Se }, 0); if (!Te) return;
if (He) kb(Te, Ge.nome.charAt(0).toUpperCase() + Ge.nome.slice(1), parseInt(String(Ge.cor).slice(1), 16));
else kb(Te, Ae, Be);
Ce.push(Te);
});
});
return Ce;
}
var je = null;
function ke(ye) {
var ze = xa("IFCREPRESENTATIONMAP", [k(Ma), k(xa("IFCSHAPEREPRESENTATION", [k(Pa), f("Body"), f("Brep"), j(ye.map(k))]))]);
if (!je) je = xa("IFCCARTESIANTRANSFORMATIONOPERATOR3D", ["$", "$", k(Ia), g(0.001), "$"]);
return [xa("IFCMAPPEDITEM", [k(ze), k(je)])];
}
Sd.conexoes.forEach(function (ye) {
var ze = ma.SISTEMAS[ye.sistema] || {}, Ae = ze.grupo, Be = ma.MATERIAIS[ye.material] || {};
var Ce = Ae === "eletrica" ? "conexaoEletroduto" : (Ae === "bandeja" ? "conexaoBandeja" : (Ae === "ar" ? "conexaoDuto" : "conexaoTubo")), De = R[Ce].ifc;
var Ee = Ae === "eletrica" || Ae === "bandeja";
var Fe = (Ee ? M : L)[ye.tipo];
if (!Fe) { Fe = "USERDEFINED"; if (ye.tipo !== "luva") qa.push("conexão " + ye.id + " (" + ye.tipo + "): sem PredefinedType IFC — foi como USERDEFINED"); }
var Ge = Za(ye.y), He = $a([ye.x, ye.y, ye.z], Ge), Ie = X(ye);
var Je = Be.nome || ye.material, Ke = parseInt(String(ze.cor).slice(1), 16);
var Le = ee[ye.id] ? ee[ye.id].slice() : [], Me = Le.length ? "MappedRepresentation" : "SweptSolid";
if (Le.length) Le = ke(Le);
if (!Le.length) Le = Y(ye, Yd).map(function (Re) {
var Se = r(Re), Te = Math.abs(Se[2]) < 0.9 ? x(w([0, 0, 1], Se)) : [1, 0, 0];
var Ue = qb(Nb(Ie), Ob(u(Se, -Ie), Se, Te), Ie + W * Ie);
kb(Ue, Je, Ke); return Ue;
});
var Ne = (ye.nome || ye.tipo) + " DN " + ye.dn + (ye.dn2 ? " × " + ye.dn2 : "");
var Oe = "cx:" + ye.sistema + "@" + g(ye.x) + "," + g(ye.y) + "," + g(ye.z) + ":" + ye.tipo + ":" + ye.dn + ":" + (ye.dn2 || 0);
var Pe = eb(Ge.pl, He);
var Qe = zb(ye.id, De, Ne + " (conexão automática)", Ne, Pe, rb(Le, Me), [i(Fe)], ye.y, Ge, { semente: Oe, mapa: Ce });
Qe._pl = Pe;
Ab(Qe, Je);
Tb(De, Ne, Fe, Qe);
Xd(Qe, ye.sistema, ye.material, [["Conexao", "IFCLABEL", ye.nome], ["Tipo", "IFCIDENTIFIER", ye.tipo], ["DN", "IFCLABEL", String(ye.dn)], ["DN2", "IFCLABEL", ye.dn2 ? String(ye.dn2) : null],
["Aplicacao", "IFCLABEL", ye.aplicacao], ["Trechos", "IFCLABEL", d(ye.ramos).join(", ")], ["Deduzida", "IFCBOOLEAN", true]]);
ub(Qe, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Td[ye.id] || null]]);
if (Td[ye.id]) Bb(Qe, [Td[ye.id]], "SINAPI");
Cb(Qe, [["Modelador", "IFCLABEL", "B5"]]);
Qe.tipoConexao = ye.tipo;
_d[ye.id] = { el: Qe, pl: Qe._pl };
Wd(ye.sistema, Qe);
});
Sd.pecas.forEach(function (ye) {
var ze = ma.PECAS[ye.peca], Ae = ma.SISTEMAS[ye.sistema] || {};
if (!ze) { qa.push("peça " + ye.id + " (" + ye.peca + ") sem mapeamento IFC — ficou de fora"); return; }
var Be = T[ye.peca] || (ze.sistemas[0] === "eletrica" ? "caixaEletrica" : "pecaHidro"), Ce = R[Be].ifc;
var De = (Be === "pecaHidro" && R[Be].tipo) || J[ye.peca] || "NOTDEFINED", Ee = ze.sistemas[0] === "eletrica";
var Fe = Ce === "IFCFLOWTERMINAL" ? [] : [i(De)];
var Ge = Za(ye.y), He = c(ye.rotY, 0), Ie, Je;
if (ze.forma === "caixa") { Je = $a([ye.x, ye.y - ze.hh / 2, ye.z], Ge); Ie = qb(ob(ze.w, ze.d), Ob([0, 0, 0]), ze.hh); }
else { Je = $a([ye.x, ye.y - ze.h, ye.z], Ge); Ie = qb(Nb(ze.r), Ob([0, 0, 0]), ze.h); }
var Ke = Ee ? (ye.material === "metalica" ? "Aço galvanizado (caixa elétrica)" : "PVC (caixa elétrica)") : "PVC";
kb(Ie, Ke, parseInt(String(Ee ? ma.COR_CAIXA_ELETRICA : Ae.cor).slice(1), 16));
var Le = ze.nome + (ye.dn && ye.dn !== "-" ? " " + String(ye.dn).replace(/x/g, "×") : "");
var Me = eb(Ge.pl, Je, [0, 0, 1], [Math.cos(He), Math.sin(He), 0]);
var Ne = zb(ye.id, Ce, Le + " (" + ye.id + ")", Le, Me, rb([Ie], "SweptSolid"), Fe, ye.y, Ge, { mapa: Be });
$d[ye.id] = { el: Ne, pl: Me };
Ab(Ne, Ke);
if (Be === "pecaHidro" && Ce !== "IFCFLOWTERMINAL") Tb(Ce, Le, De, Ne);
var Oe = ze.ifc ? ({ IFCWASTETERMINAL: "IfcWasteTerminal", IFCJUNCTIONBOX: "IfcJunctionBox", IFCSANITARYTERMINAL: "IfcSanitaryTerminal" }[ze.ifc] || String(ze.ifc)) : null;
Xd(Ne, ye.sistema, ye.material, [["Peca", "IFCLABEL", ze.nome], ["ClasseIFC4", "IFCLABEL", Oe ? Oe + (J[ye.peca] ? "." + J[ye.peca] : "") : null],
["DN", "IFCLABEL", ye.dn && ye.dn !== "-" ? String(ye.dn) : null], ["Aplicacao", "IFCLABEL", ye.aplicacao],
["AlturaDoPiso", "IFCLENGTHMEASURE", ye.alturaPiso], ["TubosLigados", "IFCINTEGER", (Sd.ligacoesPeca || {})[ye.id] || 0]]);
ub(Ne, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Td[ye.id] || null]]);
if (Td[ye.id]) Bb(Ne, [Td[ye.id]], "SINAPI");
Cb(Ne, [["Modelador", "IFCLABEL", "B5"]]);
Wd(ye.sistema, Ne);
});
d(Sd.acessorios).forEach(function (ye) {
var ze = ma.ACESSORIOS[ye.acessorio], Ae = ma.SISTEMAS[ye.sistema] || {}, Be = ze.variantes[ye.variante] || {};
var Ce = [ye.a.x, ye.a.y, ye.a.z], De = x([ye.dir.x, ye.dir.y, ye.dir.z]), Ee = Math.abs(De[1]) > 0.99 ? [1, 0, 0] : x(w([0, 1, 0], De)), Fe = Za(ye.centro.y);
var Ge = eb(Fe.pl, $a(Ce, Fe), r(De), r(Ee));
var He = Math.max(c(ye.dn, 25) / 2000 * 1.7, 0.012), Ie = qb(Nb(He), Ob([0, 0, 0]), ye.comprimento);
var Je = Be.material === "latao" ? "Latão" : (Be.material === "bronze" ? "Bronze" : "PVC"); kb(Ie, Je, parseInt(String(Ae.cor).slice(1), 16));
var Ke = ze.nome + " DN " + ye.dn;
var Le = zb(ye.id, R.acessorioTubo.ifc, Ke + " (" + ye.id + ")", Ke + " — " + Be.rot, Ge, rb([Ie], "SweptSolid"), [i(ze.pre)], ye.centro.y, Fe, { mapa: "acessorioTubo" });
Ab(Le, Je);
Tb("IFCVALVE", ze.nome + " — " + Be.rot, ze.pre, Le);
Xd(Le, ye.sistema, ye.material, [["Acessorio", "IFCLABEL", ze.nome], ["Variante", "IFCLABEL", Be.rot], ["DN", "IFCLABEL", String(ye.dn)], ["FaceAFace", "IFCPOSITIVELENGTHMEASURE", ye.comprimento],
["Trechos", "IFCLABEL", [ye.trecho, ye.novoId].filter(function (Me) { return Me != null; }).join(", ")]]);
ub(Le, "OrcaPRO_Quantitativo", [["Unidade", "IFCLABEL", "un"], ["Quantidade", "IFCREAL", 1], ["CodigoOrcamento", "IFCIDENTIFIER", Td[ye.id] || null]]);
if (Td[ye.id]) Bb(Le, [Td[ye.id]], "SINAPI");
Cb(Le, [["Modelador", "IFCLABEL", "P12"]]);
ae[ye.id] = { el: Le, pl: Ge, L: ye.comprimento };
Wd(ye.sistema, Le);
});
var le = {}, me = {}, ne = {}, oe = 0, pe = 0;
function qe(ye) { var ze = (ma.SISTEMAS[ye] || {}).grupo; return ze === "eletrica" || ze === "bandeja" ? "CABLECARRIER" : (ze === "ar" ? "DUCT" : "PIPE"); }
function re(ye, ze, Ae, Be) {
if (!ye || !ye.pl) return null;
var Ce = le[ye.el.chave] || (le[ye.el.chave] = { el: ye.el, lista: [] }), De = Ce.lista.length;
var Ee = p(ya + "|porta:" + ye.el.chave + ":" + (Be || De));
var Fe = xa("IFCDISTRIBUTIONPORT", [f(Ee), Ha, f("Port_" + ye.el.chave + "_" + De), f("Flow"), "$", k(eb(ye.pl, ze)), "$", i("SOURCEANDSINK"), i(qe(Ae)), i(I[Ae] || "NOTDEFINED")]);
var Ge = { ent: Fe, guid: Ee }; Ce.lista.push(Ge); oe++;
return Ge;
}
function se(ye, ze) {
if (!ye || !ze) return;
var Ae = ye.guid < ze.guid ? ye.guid + "|" + ze.guid : ze.guid + "|" + ye.guid; if (me[Ae]) return;
if (ne[ye.guid] || ne[ze.guid]) return; me[Ae] = 1; ne[ye.guid] = ne[ze.guid] = 1;
xa("IFCRELCONNECTSPORTS", [za("ligaporta:" + Ae), Ha, f(Ae), f("Flow"), k(ye.ent), k(ze.ent), "$"]); pe++;
}
var te = {};
function ue(ye, ze) {
var Ae = ye + ":" + ze; if (te[Ae]) return te[Ae];
var Be = Zd[ye]; if (!Be) return null;
return (te[Ae] = re(Be, ze ? [0, 0, Be.L] : [0, 0, 0], Be.t.sistema, ze ? "fim" : "inicio"));
}
function ve(ye, ze) {
var Ae = Zd[ye]; if (!Ae) return null;
var Be = Math.hypot(Ae.t.p1.x - ze.x, Ae.t.p1.y - ze.y, Ae.t.p1.z - ze.z), Ce = Math.hypot(Ae.t.p2.x - ze.x, Ae.t.p2.y - ze.y, Ae.t.p2.z - ze.z);
if (Math.min(Be, Ce) > 0.035) return null;
return Be <= Ce ? 0 : 1;
}
var we = {};
Sd.conexoes.forEach(function (ye) {
var ze = _d[ye.id]; if (!ze) return;
d(ye.ramos).forEach(function (Ae) { var Be = ve(Ae, ye); if (Be == null) return; we[Ae + ":" + Be] = 1; se(ue(Ae, Be), re(ze, [0, 0, 0], ye.sistema, Ae)); });
});
Sd.ligacoes.forEach(function (ye) {
var ze = ve(ye.trecho, ye); if (ze == null) return;
var Ae = null, Be = (Zd[ye.trecho] || {}).t ? Zd[ye.trecho].t.sistema : null;
if (ye.tipo === "peca") Ae = $d[ye.alvo] ? re($d[ye.alvo], [0, 0, 0], Be, ye.trecho) : null;
else if (ye.tipo === "acessorio") { var Ce = ae[ye.famInst]; if (Ce) Ae = re(Ce, /:s$/.test(ye.alvo) ? [0, 0, Ce.L] : [0, 0, 0], Be, ye.alvo); }
else if (ye.tipo === "aparelho") {
var De = va[ye.famInst], Ee = String(ye.alvo).split(":").slice(1).join(":");
var Fe = De && d(De.av.conectores).filter(function (Ge) { return Ge.id === Ee; })[0];
if (De && Fe) Ae = re(De, [Fe.x, -Fe.z, Fe.y], Be, ye.alvo);
}
if (Ae) { we[ye.trecho + ":" + ze] = 1; se(ue(ye.trecho, ze), Ae); }
});
var xe = [];
Sd.trechos.forEach(function (ye) { [0, 1].forEach(function (ze) { if (!we[ye.id + ":" + ze]) xe.push({ t: ye, lado: ze, p: ze ? ye.p2 : ye.p1 }); }); });
xe.forEach(function (ye, ze) {
for (var Ae = ze + 1; Ae < xe.length; Ae++) {
var Be = xe[Ae]; if (Be.t.id === ye.t.id || Be.t.sistema !== ye.t.sistema) continue;
if (Math.hypot(ye.p.x - Be.p.x, ye.p.y - Be.p.y, ye.p.z - Be.p.z) <= 0.02) se(ue(ye.t.id, ye.lado), ue(Be.t.id, Be.lado));
}
});
Sd.pontasLivres.forEach(function (ye) { var ze = ve(ye.trecho, ye); if (ze != null) ue(ye.trecho, ze); });
Object.keys(le).forEach(function (ye) {
var ze = le[ye];
xa("IFCRELNESTS", [za("ninhoportas:" + ye), Ha, f("NestedPorts"), f("Flow"), k(ze.el.ent), j(ze.lista.map(function (Ae) { return k(Ae.ent); }))]);
});
Bd = { portas: oe, ligacoes: pe, pecas: Object.keys(le).length };
Vd.forEach(function (ye) {
var ze = ma.SISTEMAS[ye] || { nome: ye, abrev: ye };
var Ae = xa("IFCDISTRIBUTIONSYSTEM", [za("sistema:" + ye), Ha, f(ze.nome), "$", f("Sistema " + ze.abrev + " do OrçaPRO"), f(ze.abrev), i(I[ye] || "NOTDEFINED")]);
xa("IFCRELASSIGNSTOGROUP", [za("grupo:" + ye), Ha, "$", "$", j(Ud[ye].map(k)), "$", k(Ae)]);
xa("IFCRELSERVICESBUILDINGS", [za("serve:" + ye), Ha, "$", "$", k(Ae), j([k(Xa)])]);
zd.push({ sistema: ye, nome: ze.nome, n: Ud[ye].length, guid: p(ya + "|sistema:" + ye) });
});
}
if (d(Db.anotacoes).length) qa.push(d(Db.anotacoes).length + " anotação(ões) do editor não vão no IFC (são notas da tela, não peças)");
if (d(Db.cotas).length) qa.push(d(Db.cotas).length + " cota(s) do modelador não vão no IFC (são desenho da tela; refaça as cotas no programa que abrir o IFC)");
var Dd = { "Pset_WallCommon.IsExternal": "IFCBOOLEAN", "OrcaPRO_Quantitativo.CodigoOrcamento": "IFCIDENTIFIER", "Pset_RailingCommon.Height": "IFCPOSITIVELENGTHMEASURE",
"Pset_StairCommon.NumberOfRiser": "IFCCOUNTMEASURE", "Pset_StairCommon.NumberOfTreads": "IFCCOUNTMEASURE", "Pset_StairCommon.RiserHeight": "IFCPOSITIVELENGTHMEASURE", "Pset_StairCommon.TreadLength": "IFCPOSITIVELENGTHMEASURE",
"Pset_StairFlightCommon.NumberOfRiser": "IFCCOUNTMEASURE", "Pset_StairFlightCommon.NumberOfTreads": "IFCCOUNTMEASURE", "Pset_StairFlightCommon.RiserHeight": "IFCPOSITIVELENGTHMEASURE", "Pset_StairFlightCommon.TreadLength": "IFCPOSITIVELENGTHMEASURE" };
var Ed = { comprimento: "IFCLENGTHMEASURE", area: "IFCAREAMEASURE", volume: "IFCVOLUMEMEASURE", massa: "IFCMASSMEASURE", inteiro: "IFCINTEGER", numero: "IFCREAL",
angulo: "IFCPLANEANGLEMEASURE", inclinacao: "IFCREAL", secao: "IFCREAL", simnao: "IFCBOOLEAN" };
var Fd = { comprimento: "L", area: "A", volume: "V", massa: "W", inteiro: "C", secao: "A" };
var Gd = { "cm²": 1e-4, "cm³": 1e-6, "cm⁴": 1e-8, "cm⁶": 1e-12 };
function Hd(Sd, Td) {
if (typeof Td === "boolean" || Td == null || Td === "") return null;
var Ud = Number(Td); if (!isFinite(Ud)) return null;
if (Gd[Sd.un]) Ud *= Gd[Sd.un];
if (Sd.dado === "angulo") Ud *= Math.PI / 180;
return Ud;
}
function Id(Sd, Td, Ud, Vd, Wd) {
var Xd = Dd[Ud + "." + Vd] || Wd || Ed[Sd.dado] || "IFCLABEL";
if (Xd === "IFCBOOLEAN") return { tipo: Xd, valor: typeof Td === "string" ? (Td === "Exterior" || Td === "Sim") : !!Td };
if (/MEASURE|IFCREAL|IFCINTEGER/.test(Xd)) { var Yd = Hd(Sd, Td); return Yd == null ? null : { tipo: Xd, valor: Yd }; }
return { tipo: Xd, valor: String(Td) };
}
var Jd = { IFCWALLTYPE: "STANDARD", IFCCOLUMNTYPE: "COLUMN", IFCBEAMTYPE: "BEAM", IFCRAILINGTYPE: "GUARDRAIL", IFCDOORTYPE: "DOOR", IFCWINDOWTYPE: "WINDOW", IFCSTAIRFLIGHTTYPE: "STRAIGHT" };
function Kd(Sd) { if (Sd.classe === "IFCCOVERINGTYPE" && Q.tipo) return Q.tipo; if (Jd[Sd.classe]) return Jd[Sd.classe]; var Td = Object.keys(Sd.pres); return Td.length === 1 ? Td[0] : "NOTDEFINED"; }
var Ld = {}, Md = [], Nd = [];
ta.forEach(function (Sd) {
var Td = Sd.reg; if (!Td) return;
var Ud = null;
if (Td.tipoId != null && Td.tipoId !== "" && !(Sd.entidade === "IFCCOVERING" && !Q.tipo)) {
var Vd = Td.categoria + ":" + Td.tipoId;
Ud = Ld[Vd];
if (!Ud) {
var Wd = Td.porId.ELEM_FAMILY_PARAM ? Td.porId.ELEM_FAMILY_PARAM.valor : null;
Ud = Ld[Vd] = { chave: Vd, classe: Sd.entidade + "TYPE", categoria: Td.categoria, tipoId: String(Td.tipoId), nome: (Wd ? Wd + ":" : "") + (Td.tipoNome || Td.tipoId), els: [], pres: {}, primeiro: Sd };
Md.push(Vd);
}
if (Ud.classe !== Sd.entidade + "TYPE") { qa.push(Sd.chave + ": o tipo " + Ud.nome + " já é " + Ud.classe + " e a peça é " + Sd.entidade + " — foi sem tipo"); Ud = null; }
else { Ud.els.push(Sd.ent); Ud.pres[Sd.pre || "NOTDEFINED"] = 1; Sd.tipoIfc = Ud.classe; Sd.tipoGuid = p(ya + "|tipo:" + Vd); Sd.tipoNome = Ud.nome; }
}
Td.params.forEach(function (Xd) {
var Yd = Xd.def, Zd = Xd.valor;
if (Zd == null || Zd === "" || (Yd.ifc && Yd.ifc.atributo)) return;
if (Yd.ifc && Yd.ifc.omitir != null && Zd === Yd.ifc.omitir) return;
var _d = Yd.ifc && Yd.ifc.pset ? Yd.ifc.pset : (Xd.usuario ? (Yd.fonte === "projeto" ? "Pset_OrcaPRO_Projeto" : "Pset_OrcaPRO") : null);
if (!_d) return;
var $d = Yd.ifc && Yd.ifc.prop ? Yd.ifc.prop : Yd.nome;
if (/^Qto_/.test(_d)) {
var ae = Hd(Yd, Zd), be = Fd[Yd.dado];
if (ae != null && be) tb(sb(Sd, _d, true), $d, be, ae, Yd.id);
return;
}
var ce = Sd.conj && Sd.conj.por[_d], de = ce ? ce.props[$d] : null;
var ee = Id(Yd, Zd, _d, $d, de ? de.tipo : null); if (!ee) return;
if (Yd.lado === "tipo" && Ud) {
if (Ud.primeiro === Sd) tb(sb(Ud, _d, false), $d, ee.tipo, ee.valor, Yd.id);
if (de) tb(ce, $d, ee.tipo, ee.valor, Yd.id);
} else tb(sb(Sd, _d, false), $d, ee.tipo, ee.valor, Yd.id);
});
});
ec();
Md.forEach(function (Sd) {
var Td = Ld[Sd], Ud = yb(Td, "tipo:" + Sd, false);
var Vd = Kd(Td);
var Wd = [za("tipo:" + Sd), Ha, f(Td.nome), "$", "$", Ud.length ? j(Ud.map(k)) : "$", "$", f(Td.tipoId), Vd === "USERDEFINED" ? f(Td.nome) : "$", i(Vd)];
if (Td.classe === "IFCDOORTYPE" || Td.classe === "IFCWINDOWTYPE") Wd.push(i("NOTDEFINED"), "$", "$");
if (Td.classe === "IFCFURNITURETYPE") Wd.splice(9, 0, i("NOTDEFINED"));
Td.ent = xa(Td.classe, Wd);
xa("IFCRELDEFINESBYTYPE", [za("rdtipo:" + Sd), Ha, "$", "$", j(Td.els.map(k)), k(Td.ent)]);
Nd.push({ chave: Sd, classe: Td.classe, nome: Td.nome, categoria: Td.categoria, tipoId: Td.tipoId, guid: p(ya + "|tipo:" + Sd), n: Td.els.length, predefinido: Kd(Td),
propriedades: d(Td.conj && Td.conj.ordem).map(function (Xd) { return Xd + ":" + Td.conj.por[Xd].ordem.join(","); }) });
});
ta.forEach(function (Sd) { yb(Sd, Sd.chave, true); });
Sb.forEach(function (Sd) {
var Td = Rb[Sd]; xa("IFCRELDEFINESBYTYPE", [za("rdt:" + Sd), Ha, "$", "$", j(Td.els.map(k)), k(Td.t)]);
});
Ya.forEach(function (Sd) {
if (Sd.contidos.length) xa("IFCRELCONTAINEDINSPATIALSTRUCTURE", [za("cont:" + Sd.ent), Ha, "$", "$", j(Sd.contidos.map(k)), k(Sd.ent)]);
if (d(Sd.espacos).length) xa("IFCRELAGGREGATES", [za("espacos:" + (Sd.id != null ? Sd.id : Sd.nome + "@" + Sd.elevacao)), Ha, "$", "$", k(Sd.ent), j(Sd.espacos.map(k))]);
});
if (Vc.length) xa("IFCRELCONTAINEDINSPATIALSTRUCTURE", [za("cont:site"), Ha, "$", "$", j(Vc.map(k)), k(Va)]);
Object.keys(fb).forEach(function (Sd) {
var Td = fb[Sd]; if (Td.elementos.length) xa("IFCRELASSOCIATESMATERIAL", [za("mat:" + Sd), Ha, "$", "$", j(Td.elementos.map(k)), k(Td.m)]);
});
Object.keys(hc).forEach(function (Sd) {
var Td = hc[Sd]; if (Td.elementos.length) xa("IFCRELASSOCIATESMATERIAL", [za("camadas:" + Sd), Ha, "$", "$", j(Td.elementos.map(k)), k(Td.u)]);
});
Object.keys(mb).forEach(function (Sd) {
var Td = mb[Sd]; if (Td.elementos.length) xa("IFCRELASSOCIATESCLASSIFICATION", [za("cls:" + Sd), Ha, "$", "$", j(Td.elementos.map(k)), k(Td.r)]);
});
var Od = String(ga.arquivo || "modelo-orcapro.ifc");
var Pd = Aa.toISOString().slice(0, 19);
var Qd = [
"ISO-10303-21;", "HEADER;",
"FILE_DESCRIPTION(('ViewDefinition [DesignTransferView]'),'2;1');",
"FILE_NAME(" + f(Od) + "," + f(Pd) + ",(" + f(ga.autor || "Usuário OrçaPRO") + "),(" + f(ga.empresa || "OrçaPRO") + ")," + f("OrçaPRO IfcSaida 1.0") + "," + f("OrçaPRO " + (ga.versaoApp || "")) + ",'');",
"FILE_SCHEMA(('" + (ha ? "IFC4X3_ADD2" : "IFC4") + "'));", "ENDSEC;", "DATA;"
];
var Rd = Qd.concat(oa).concat(["ENDSEC;", "END-ISO-10303-21;", ""]).join("\n");
return { texto: Rd, resumo: { porEntidade: ra, elementos: sa, niveis: Ya.map(function (Sd) { return { nome: Sd.nome, elevacao: Sd.elevacao, n: Sd.contidos.length }; }), avisos: qa, linhas: pa,
eixos: md, sistemas: zd, tipos: Nd, portas: Bd, geo: ia } };
}
function ca(fa) {
var ga = Math.min(fa.length, 65536), ha = "";
for (var ia = 0; ia < ga; ia++) ha += String.fromCharCode(fa[ia]);
var ja = /FILE_SCHEMA\s*\(\s*\(\s*('IFC4X3_(?:ADD\d+|TC\d+|RC4)')/i.exec(ha);
if (!ja) return fa;
var ka = ja.index + ja[0].length - ja[1].length, la = "'IFC4X3'", ma = new Uint8Array(fa);
while (la.length < ja[1].length) la += " ";
for (var na = 0; na < la.length; na++) ma[ka + na] = la.charCodeAt(na);
return ma;
}
function da(fa) {
function ga(ia) { return ia && typeof ia === "object" ? ia.value : ia; }
if (!fa) return { tipo: null, prefixo: null };
var ha = ga(fa.Dimensions);
if (typeof ha === "string" && /UNIT$/.test(ha)) return { tipo: ha, prefixo: ga(fa.UnitType) || null };
return { tipo: ga(fa.UnitType) || null, prefixo: ga(fa.Prefix) || null };
}
var ea = { gerar: ba, paraLeitor: ca, unidadeSI: da, PADRAO43: _, guid: p, guidValido: q, texto: f, real: g, cena2ifc: r, ENTIDADE_CAT: E, MAT_EDITOR: G,
MAPA_REVIT: R, PECA_MAPA: T, RALO_IFC: O, RALO_IFC_CANDIDATOS: N, FORRO_IFC: Q, FORRO_IFC_VARIANTES: P, poligonoSimples: U, autointersecta: V, bolsasConexao: Y, raioConexao: X, BOLSA: W };
a.IfcSaida = ea;
if (typeof module !== "undefined" && module.exports) module.exports = ea;
})(typeof window !== "undefined" ? window : (typeof global !== "undefined" ? global : this));
